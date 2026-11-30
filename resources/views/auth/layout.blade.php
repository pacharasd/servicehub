<!doctype html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <meta name="theme-color" content="#F3F4F1">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>@yield('title', 'เข้าสู่ระบบ') — เทศบาลนครนนทบุรี</title>
    <link rel="icon" type="image/x-icon" href="{{ asset('favicon.ico') }}">
    <link rel="icon" type="image/png" sizes="32x32" href="{{ asset('images/favicon-32x32.png') }}">
    <link rel="icon" type="image/png" href="{{ asset('images/nonthaburi-logo.png') }}">
    <link rel="apple-touch-icon" href="{{ asset('images/favicon-192x192.png') }}">
    <link rel="preload" as="font" type="font/woff2" crossorigin href="{{ \Illuminate\Support\Facades\Vite::asset('src/assets/fonts/ibm-plex-sans-thai-thai-400-normal.woff2', 'dist') }}">
    @vite('src/auth.css', 'dist')
</head>
<body class="flex min-h-screen flex-col bg-[#F3F4F1] text-[#1B2B27]">
<header class="border-b-[3px] border-[#A8873A] bg-[#0A2A25] text-white">
    <div class="mx-auto flex max-w-[1100px] items-center gap-3.5 px-4 py-3.5 sm:px-8">
        <img src="{{ asset('images/nonthaburi-logo.png') }}" alt="ตราเทศบาลนครนนทบุรี" class="h-12 w-12 shrink-0 rounded-full bg-white p-0.5">
        <div class="min-w-0">
            <div class="text-lg font-bold leading-snug">เทศบาลนครนนทบุรี</div>
            <div class="text-xs leading-snug text-[#C9D8D2] sm:text-sm">สำนักสาธารณสุขและสิ่งแวดล้อม · ระบบฐานข้อมูลงานบริการ</div>
        </div>
    </div>
</header>
<main class="flex flex-1 items-start justify-center px-4 py-10 sm:items-center sm:px-8 sm:py-14">
    <section class="w-full max-w-[460px] rounded-md border border-[#D8DDD8] border-t-2 border-t-[#0B4D45] bg-white px-6 py-8 sm:px-10 sm:py-10">
        @yield('content')
    </section>
</main>
<footer class="border-t border-[#D8DDD8] bg-white">
    <div class="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-4 text-xs text-[#55645F] sm:px-8">
        <span>ระบบฐานข้อมูลงานบริการ สำนักสาธารณสุขและสิ่งแวดล้อม เทศบาลนครนนทบุรี</span>
        <span>© 2569 เทศบาลนครนนทบุรี</span>
    </div>
</footer>
@yield('scripts')
</body>
</html>
