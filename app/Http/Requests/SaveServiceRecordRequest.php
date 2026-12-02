<?php

namespace App\Http\Requests;

use App\Support\PondOccupancy;
use App\Support\ServiceCatalog;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

class SaveServiceRecordRequest extends FormRequest
{
    protected function prepareForValidation(): void
    {
        if ($this->route('module') === 'waste-collections') {
            $typeId = $this->input('waste_type_id');
            $hazardous = is_scalar($typeId) && filter_var($typeId, FILTER_VALIDATE_INT) !== false
                && DB::table('waste_types')->where('id', $typeId)->where('code', 'WASTE-004')->exists();
            $this->merge(['hazardous_waste_name' => $hazardous ? $this->input('hazardous_waste_name') : null]);
        }
    }

    public function authorize(): bool
    {
        $module = (string) $this->route('module');
        ServiceCatalog::activity($module);

        return (bool) $this->user()?->can($module.'.'.($this->isMethod('post') ? 'create' : 'update'));
    }

    /**
     * Septic pumping: a pit holding sludge takes no new fill until it is released
     * (see PondOccupancy). Editing a record without changing its pit or date is always allowed,
     * so records saved before this rule stay editable.
     */
    public function after(): array
    {
        return [function (Validator $validator) {
            if ($this->route('module') !== 'septic-pumpings' || $validator->errors()->hasAny(['pond_id', 'service_date'])) {
                return;
            }
            $pondId = $this->input('pond_id');
            $date = (string) $this->input('service_date');
            if (! $pondId) {
                return;
            }
            $record = $this->route('record')
                ? DB::table('septic_pumpings')->whereNull('deleted_at')->find((int) $this->route('record'))
                : null;
            if ($record && (string) $record->pond_id === (string) $pondId && (string) $record->service_date === $date) {
                return;
            }
            $conflict = PondOccupancy::conflict((int) $pondId, $date, $record?->id, $record ? (string) $record->created_at : null);
            if ($conflict) {
                $name = (string) DB::table('fermentation_ponds')->where('id', $pondId)->value('name');
                $validator->errors()->add('pond_id', PondOccupancy::message($name, $conflict));
            }
        }];
    }

    public function rules(): array
    {
        $module = (string) $this->route('module');
        $rules = ServiceCatalog::activityRules($module);
        if ($module === 'waste-collections') {
            $rules['hazardous_waste_name'] = ['nullable', 'string', 'max:255'];
        }
        if (! $this->route('record')) {
            return $rules;
        }

        $definition = ServiceCatalog::activity($module);
        $record = DB::table($definition['table'])->whereNull('deleted_at')->find((int) $this->route('record'));
        if (! $record) {
            return $rules;
        }
        foreach ($definition['fields'] as $column => $table) {
            if (in_array($table, ['locations', 'communities', 'cleaning_zones', 'waste_types', 'drain_work_types', 'measurement_units'], true)
                && (string) $this->input($column) === (string) $record->{$column}) {
                $rules[$column] = ['required', 'integer', Rule::exists($table, 'id')];
            }
        }

        return $rules;
    }
}
