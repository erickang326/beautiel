<!-- Landing Page (Home) -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MyeongdongMart - Your Personal K-Beauty Curator</title>
<!-- Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#f4258c",
                        "background-light": "#f8f5f7",
                        "background-dark": "#221019",
                        "text-main": "#1c0d14",
                        "text-muted": "#9c4973",
                        "border-subtle": "#e8cedb",
                        "surface-highlight": "#f4e7ed",
                    },
                    fontFamily: {
                        "display": ["Plus Jakarta Sans", "sans-serif"]
                    },
                    borderRadius: {"DEFAULT": "1rem", "lg": "1.5rem", "xl": "2rem", "2xl": "3rem", "full": "9999px"},
                },
            },
        }
    </script>
<style>
        /* Smooth scrolling for the whole page */
        html {
            scroll-behavior: smooth;
        }
        
        /* Custom scrollbar for horizontal scrolling elements */
        .hide-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark font-display text-text-main antialiased selection:bg-primary/20 selection:text-primary">
<div class="relative flex min-h-screen w-full flex-col overflow-x-hidden">
<!-- Navigation -->
<header class="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-border-subtle bg-background-light/80 backdrop-blur-md px-6 py-4 lg:px-10 dark:bg-background-dark/80">
<div class="flex items-center gap-3 text-text-main dark:text-white">
<div class="flex size-8 items-center justify-center rounded-full bg-primary text-white">
<span class="material-symbols-outlined text-xl">spa</span>
</div>
<h2 class="text-xl font-bold leading-tight tracking-tight">MyeongdongMart</h2>
</div>
<!-- Desktop Nav -->
<div class="hidden md:flex flex-1 justify-center gap-8">
<a class="text-sm font-medium hover:text-primary transition-colors dark:text-gray-200" href="#">Shop</a>
<a class="text-sm font-medium hover:text-primary transition-colors dark:text-gray-200" href="#">Consult KOCO</a>
<a class="text-sm font-medium hover:text-primary transition-colors dark:text-gray-200" href="#">About Us</a>
<a class="text-sm font-medium hover:text-primary transition-colors dark:text-gray-200" href="#">Blog</a>
</div>
<div class="flex items-center justify-end gap-3">
<button class="flex size-10 items-center justify-center rounded-full bg-surface-highlight hover:bg-primary/10 transition-colors text-text-main dark:bg-white/10 dark:text-white">
<span class="material-symbols-outlined text-[20px]">search</span>
</button>
<button class="flex size-10 items-center justify-center rounded-full bg-surface-highlight hover:bg-primary/10 transition-colors text-text-main dark:bg-white/10 dark:text-white">
<span class="material-symbols-outlined text-[20px]">shopping_cart</span>
</button>
<button class="flex size-10 items-center justify-center rounded-full bg-surface-highlight hover:bg-primary/10 transition-colors text-text-main dark:bg-white/10 dark:text-white">
<span class="material-symbols-outlined text-[20px]">person</span>
</button>
</div>
</header>
<!-- Hero Section -->
<div class="relative flex flex-col items-center justify-center px-4 py-12 lg:py-20">
<div class="w-full max-w-[1080px]">
<div class="@container">
<div class="flex min-h-[560px] flex-col gap-8 rounded-2xl bg-cover bg-center bg-no-repeat p-8 shadow-xl items-center justify-center relative overflow-hidden" data-alt="Close up of a korean woman with glass skin glowing complexion holding a flower" style='background-image: linear-gradient(rgba(34, 16, 25, 0.4) 0%, rgba(34, 16, 25, 0.6) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCOxPKgXm-T4xvhpyby3D1kOoLY0h1uvi8mZb0_Ub8hP2Dt6kJCcXqidA4bmRK9EzFlpaBHs23mKnau0nu-t2GugC-_alymy7pmXdo_n9xWdCTcGIu773u3ghBzxdI4bcadalX7kJuVjRJokuGt4ugHxCD2ZuPn_seMHf_8gZQLcreN3C3z3bLJXyNoAbgcmI4YZTi8Wkks8PZ7saeQW-4JLhCZamJuRW52TR1-Psc0MjMJwMg6b64qhLUCmz5xwIvQtAbMNpCddA");'>
<!-- Decorative Abstract Shapes -->
<div class="absolute top-[-20%] right-[-10%] w-[300px] h-[300px] bg-primary/20 blur-[80px] rounded-full pointer-events-none"></div>
<div class="absolute bottom-[-10%] left-[-10%] w-[250px] h-[250px] bg-pink-300/20 blur-[80px] rounded-full pointer-events-none"></div>
<div class="relative z-10 flex flex-col gap-4 text-center max-w-[700px]">
<div class="inline-flex items-center justify-center gap-2 self-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 backdrop-blur-sm mb-2">
<span class="material-symbols-outlined text-sm text-primary">auto_awesome</span>
<span class="text-xs font-bold uppercase tracking-wide text-white">Powered by AI KOCO</span>
</div>
<h1 class="text-white text-5xl md:text-6xl font-black leading-tight tracking-tight drop-shadow-sm">
                                Your Personal <br/>
<span class="text-transparent bg-clip-text bg-gradient-to-r from-pink-200 to-primary">K-Beauty Curator.</span>
</h1>
<h2 class="text-gray-100 text-lg md:text-xl font-light leading-relaxed max-w-[500px] mx-auto">
                                Confused by the 10-step routine? Ask KOCO to build your perfect regimen instantly.
                            </h2>
</div>
<!-- Chat Input -->
<label class="relative z-10 flex w-full max-w-[600px] flex-col mt-4 group">
<div class="flex w-full items-center rounded-full bg-white/95 p-2 shadow-2xl transition-all duration-300 focus-within:ring-4 focus-within:ring-primary/20 dark:bg-background-dark/95 border border-white/20">
<div class="pl-4 text-text-muted flex items-center justify-center">
<span class="material-symbols-outlined">spark</span>
</div>
<input class="flex h-12 w-full min-w-0 flex-1 bg-transparent px-4 text-base font-medium text-text-main placeholder:text-text-muted/70 focus:outline-none dark:text-white dark:placeholder:text-gray-400" placeholder="Ask about acne, hydration, or glass skin..."/>
<button class="flex h-10 md:h-12 items-center justify-center rounded-full bg-primary px-6 md:px-8 text-sm md:text-base font-bold text-white transition-transform active:scale-95 hover:bg-primary/90">
                                    Ask KOCO
                                </button>
</div>
</label>
<!-- Suggestion Chips -->
<div class="relative z-10 flex flex-wrap justify-center gap-3 mt-2 px-4">
<button class="flex h-8 items-center gap-2 rounded-full bg-white/10 backdrop-blur-md px-4 text-xs font-medium text-white transition-colors hover:bg-white/20 border border-white/10">
<span class="material-symbols-outlined text-[16px]">water_drop</span>
                                Best routine for dry skin
                            </button>
<button class="flex h-8 items-center gap-2 rounded-full bg-white/10 backdrop-blur-md px-4 text-xs font-medium text-white transition-colors hover:bg-white/20 border border-white/10">
<span class="material-symbols-outlined text-[16px]">favorite</span>
                                Trending lip tints
                            </button>
<button class="flex h-8 items-center gap-2 rounded-full bg-white/10 backdrop-blur-md px-4 text-xs font-medium text-white transition-colors hover:bg-white/20 border border-white/10">
<span class="material-symbols-outlined text-[16px]">face</span>
                                10 step glass skin guide
                            </button>
</div>
</div>
</div>
</div>
</div>
<!-- Trust Signals -->
<div class="w-full bg-white py-12 dark:bg-white/5 border-y border-border-subtle/30">
<div class="mx-auto max-w-[1080px] px-6 lg:px-10">
<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
<div class="flex items-start gap-4 p-4 rounded-xl hover:bg-surface-highlight/30 transition-colors">
<div class="flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-highlight text-primary">
<span class="material-symbols-outlined">public</span>
</div>
<div class="flex flex-col gap-1">
<h3 class="text-lg font-bold text-text-main dark:text-white">Global Shipping</h3>
<p class="text-sm text-text-muted dark:text-gray-400">Direct from Seoul to over 50 countries worldwide with tracked delivery.</p>
</div>
</div>
<div class="flex items-start gap-4 p-4 rounded-xl hover:bg-surface-highlight/30 transition-colors">
<div class="flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-highlight text-primary">
<span class="material-symbols-outlined">verified_user</span>
</div>
<div class="flex flex-col gap-1">
<h3 class="text-lg font-bold text-text-main dark:text-white">100% Authentic</h3>
<p class="text-sm text-text-muted dark:text-gray-400">Sourced directly from official brand headquarters. No fakes, ever.</p>
</div>
</div>
<div class="flex items-start gap-4 p-4 rounded-xl hover:bg-surface-highlight/30 transition-colors">
<div class="flex size-12 shrink-0 items-center justify-center rounded-full bg-surface-highlight text-primary">
<span class="material-symbols-outlined">pets</span>
</div>
<div class="flex flex-col gap-1">
<h3 class="text-lg font-bold text-text-main dark:text-white">Cruelty-Free Options</h3>
<p class="text-sm text-text-muted dark:text-gray-400">Ethical beauty choices for everyone. Filter by vegan and clean beauty.</p>
</div>
</div>
</div>
</div>
</div>
<!-- Shopping Section -->
<div class="flex flex-col items-center py-16 lg:py-24 px-4">
<div class="w-full max-w-[1080px] flex flex-col gap-10">
<!-- Section Header & Filter -->
<div class="flex flex-col md:flex-row md:items-end justify-between gap-6 px-4">
<div class="flex flex-col gap-2">
<h2 class="text-3xl md:text-4xl font-bold tracking-tight text-text-main dark:text-white">Trending Now</h2>
<p class="text-text-muted dark:text-gray-400">The most viral products in Gangnam this week.</p>
</div>
<!-- Category Filters -->
<div class="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
<button class="whitespace-nowrap rounded-full bg-text-main px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary dark:bg-white dark:text-background-dark">
                            All
                        </button>
<button class="whitespace-nowrap rounded-full bg-surface-highlight px-6 py-2.5 text-sm font-semibold text-text-main transition-colors hover:bg-primary/10 dark:bg-white/10 dark:text-white">
                            Skincare
                        </button>
<button class="whitespace-nowrap rounded-full bg-surface-highlight px-6 py-2.5 text-sm font-semibold text-text-main transition-colors hover:bg-primary/10 dark:bg-white/10 dark:text-white">
                            Makeup
                        </button>
<button class="whitespace-nowrap rounded-full bg-surface-highlight px-6 py-2.5 text-sm font-semibold text-text-main transition-colors hover:bg-primary/10 dark:bg-white/10 dark:text-white">
                            Masks
                        </button>
<button class="whitespace-nowrap rounded-full bg-surface-highlight px-6 py-2.5 text-sm font-semibold text-text-main transition-colors hover:bg-primary/10 dark:bg-white/10 dark:text-white">
                            Sun Care
                        </button>
</div>
</div>
<!-- Product Grid -->
<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 px-4">
<!-- Product 1 -->
<div class="group flex flex-col gap-4 cursor-pointer">
<div class="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-white dark:bg-white/5 shadow-sm border border-border-subtle/50">
<div class="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-105" data-alt="Cosrx Snail Mucin essence bottle on minimal beige background" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAnlUkRMIph1TyF05l-nWAorzEupEFibFbqgvqb1_CYJWw9J_2Aadd1Eg7btHBIFOmCr0lPmPxYqeOoX4qt79oqmvIdVPJihXy70YEZX5oBiq7RhH-GACTBVrNdqowTyXurn6T6jvG6le4CuM7Ht7ifGdd9I1fDuk2CTioy7pPweChtGOg_Z9vFdpXFfgNFH2Nme7jqu5EkBruVqbINCOIpa3gAkC40DPXcQIukXMWL2l89QctmwgLZNe4b0E0K48uO64NwLcllng');">
</div>
<div class="absolute top-3 left-3">
<span class="bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider">Best Seller</span>
</div>
<div class="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
<button class="flex size-10 items-center justify-center rounded-full bg-white text-text-main shadow-lg hover:bg-primary hover:text-white dark:bg-background-dark dark:text-white">
<span class="material-symbols-outlined text-[20px]">add_shopping_cart</span>
</button>
</div>
</div>
<div class="flex flex-col gap-1">
<span class="text-xs font-bold uppercase tracking-wider text-text-muted">COSRX</span>
<h3 class="text-base font-medium leading-snug text-text-main group-hover:text-primary transition-colors dark:text-white line-clamp-2">
                                Advanced Snail 96 Mucin Power Essence
                            </h3>
<div class="mt-1 flex items-center justify-between">
<span class="text-lg font-bold text-primary">$21.00</span>
<div class="flex items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-amber-400 fill-current">star</span>
<span class="text-xs font-medium text-text-muted dark:text-gray-400">4.9 (12k)</span>
</div>
</div>
</div>
</div>
<!-- Product 2 -->
<div class="group flex flex-col gap-4 cursor-pointer">
<div class="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-white dark:bg-white/5 shadow-sm border border-border-subtle/50">
<div class="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-105" data-alt="Beauty of Joseon sunscreen tube on white surface with rice grains" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDxodjipFqM-mOVfsxbkdV4tzAj9ICNDq8EFToFOkAAzYPsyBrvM_cvf3UCn1ME0WXvaIZ8WZYCsyPDdm626pN2J4QzX3ykS6xQPXD--CHuH7nBUA27IbVjzF8fCD230USGigG9QHpefcDUefG4mqioKvecMucMBRkEeF1aHoYyjH6dKP1s8AfAvbiOeJL8pdRwQyvuNjWBwaYBVF0uPVZk7ZGldU8yybfSMkWXhv_nBUhIxzr2Hl0MGUP75WqJj-YNeymFlWI6OA');">
</div>
<div class="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
<button class="flex size-10 items-center justify-center rounded-full bg-white text-text-main shadow-lg hover:bg-primary hover:text-white dark:bg-background-dark dark:text-white">
<span class="material-symbols-outlined text-[20px]">add_shopping_cart</span>
</button>
</div>
</div>
<div class="flex flex-col gap-1">
<span class="text-xs font-bold uppercase tracking-wider text-text-muted">Beauty of Joseon</span>
<h3 class="text-base font-medium leading-snug text-text-main group-hover:text-primary transition-colors dark:text-white line-clamp-2">
                                Relief Sun: Rice + Probiotics (SPF50+ PA++++)
                            </h3>
<div class="mt-1 flex items-center justify-between">
<span class="text-lg font-bold text-primary">$18.00</span>
<div class="flex items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-amber-400 fill-current">star</span>
<span class="text-xs font-medium text-text-muted dark:text-gray-400">4.8 (8.5k)</span>
</div>
</div>
</div>
</div>
<!-- Product 3 -->
<div class="group flex flex-col gap-4 cursor-pointer">
<div class="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-white dark:bg-white/5 shadow-sm border border-border-subtle/50">
<div class="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-105" data-alt="Laneige Lip Sleeping Mask pink jar open" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAwNIU4gbrcq2m8Su0BFk8TUf5q_Jy5Acc9NMuCzHcPLNqRJ0Hzdoc1_2ikTb3BZhPycxZPn0sDlLZMXg6LKNgY_sjmjVYRGmq03te9-I7Gc0IBQaSF-yHVL-1qmS4DXTIzXtyfhz5tONzmf8gpl1NPacp_IEUvGvvUlpc7YwRTRR3i3ZxQ49QJmF3mKbn0_QG7P8jWuuYhS_mHKNP924_Sqv3VBlokOIGyokB0ZeLBdi9R8z_Y-rOSqce9eYxCKOhocOc56wnh-w');">
</div>
<div class="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
<button class="flex size-10 items-center justify-center rounded-full bg-white text-text-main shadow-lg hover:bg-primary hover:text-white dark:bg-background-dark dark:text-white">
<span class="material-symbols-outlined text-[20px]">add_shopping_cart</span>
</button>
</div>
</div>
<div class="flex flex-col gap-1">
<span class="text-xs font-bold uppercase tracking-wider text-text-muted">Laneige</span>
<h3 class="text-base font-medium leading-snug text-text-main group-hover:text-primary transition-colors dark:text-white line-clamp-2">
                                Lip Sleeping Mask - Berry
                            </h3>
<div class="mt-1 flex items-center justify-between">
<span class="text-lg font-bold text-primary">$24.00</span>
<div class="flex items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-amber-400 fill-current">star</span>
<span class="text-xs font-medium text-text-muted dark:text-gray-400">4.9 (20k)</span>
</div>
</div>
</div>
</div>
<!-- Product 4 -->
<div class="group flex flex-col gap-4 cursor-pointer">
<div class="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-white dark:bg-white/5 shadow-sm border border-border-subtle/50">
<div class="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-105" data-alt="Innisfree green tea serum bottle with fresh leaves" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuA5FAB-weA4AfCU99FZZeb3F4PDXZII9k9yHQFMLj_xyqYkQh7Uy4BMBl0CGcjdE2fRaDpi7GxoO-2-_-1Zs4zDSLxmCNiANI525kYNpyHGaIvQ3DBEovDUN2Mj9Uat5CXASlxBROK_stlYrJ-MUo8ROV2KGkT6rmkF4ncjE_3fiPkxhIDrtoT5Qxdz6o3e4T6rduFB_tnJZ6FoDaDrnjOpvfBBSdVvayYUQCrNYcom8pda2kH9hv7vODHEqWg6eUa6E-QJPDlRjA');">
</div>
<div class="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
<button class="flex size-10 items-center justify-center rounded-full bg-white text-text-main shadow-lg hover:bg-primary hover:text-white dark:bg-background-dark dark:text-white">
<span class="material-symbols-outlined text-[20px]">add_shopping_cart</span>
</button>
</div>
</div>
<div class="flex flex-col gap-1">
<span class="text-xs font-bold uppercase tracking-wider text-text-muted">Innisfree</span>
<h3 class="text-base font-medium leading-snug text-text-main group-hover:text-primary transition-colors dark:text-white line-clamp-2">
                                Green Tea Seed Hyaluronic Serum
                            </h3>
<div class="mt-1 flex items-center justify-between">
<span class="text-lg font-bold text-primary">$29.00</span>
<div class="flex items-center gap-1">
<span class="material-symbols-outlined text-[16px] text-amber-400 fill-current">star</span>
<span class="text-xs font-medium text-text-muted dark:text-gray-400">4.7 (5k)</span>
</div>
</div>
</div>
</div>
</div>
<!-- View All Button -->
<div class="flex justify-center mt-6">
<button class="flex items-center gap-2 px-8 py-3 rounded-full border border-border-subtle bg-transparent text-sm font-bold text-text-main hover:border-primary hover:text-primary transition-colors dark:text-white dark:border-white/20 dark:hover:border-primary">
                        View All Collections
                        <span class="material-symbols-outlined text-sm">arrow_forward</span>
</button>
</div>
</div>
</div>
<!-- AI Promo Section -->
<div class="px-4 py-20 bg-surface-highlight/30 dark:bg-white/5">
<div class="mx-auto max-w-[1080px] rounded-3xl bg-background-dark overflow-hidden relative" data-alt="Abstract soft creamy texture background" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAWGdFJ8BOikekWfq-Bcop2IAg87ZylTz_jQmX7ATlYuBktslLD2Q6OsRJYrN5czY-iJIs40MqQQ_EkNiDb8GRJNFHG2iZ-xGzqnNPJ10jg-8_t3V4_AEvEuB4KMENnUz8W3dGvKibp5x10sIr01R2Uba3KRPZcBUhI1fsZ2xpllFKOgc84mCO4BSPmH6gxExR7gMb-mu4nPHMZtVlcwEs5KfRv8xd6TV7Yfww7mJKHxwqsJLvLuHOjQCPNFjLU5LoK7m76dmtdPw');">
<div class="absolute inset-0 bg-background-dark/80"></div>
<div class="relative z-10 flex flex-col md:flex-row items-center gap-10 p-8 md:p-16">
<div class="flex-1 flex flex-col gap-6 text-center md:text-left">
<div class="inline-flex self-center md:self-start items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-primary backdrop-blur-sm border border-white/10">
<span class="material-symbols-outlined text-sm">smart_toy</span>
                            MEET KOCO
                        </div>
<h2 class="text-3xl md:text-5xl font-black text-white leading-tight">
                             Not sure what your skin needs?
                         </h2>
<p class="text-gray-300 text-lg leading-relaxed max-w-md">
                             Upload a selfie or describe your skin concerns. Our AI dermatologist, KOCO, will analyze your skin barrier and recommend a personalized routine.
                         </p>
<button class="mt-2 self-center md:self-start bg-white text-text-main px-8 py-4 rounded-full font-bold hover:bg-primary hover:text-white transition-colors">
                             Start Free Analysis
                         </button>
</div>
<div class="flex-1 flex justify-center items-center">
<div class="relative w-64 h-64 md:w-80 md:h-80 bg-gradient-to-tr from-primary to-pink-300 rounded-full flex items-center justify-center animate-pulse">
<div class="absolute inset-1 bg-background-dark rounded-full flex items-center justify-center overflow-hidden">
<img alt="Portrait of a woman with healthy skin" class="w-full h-full object-cover opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBOTFETuPefGiyZpIo0MCF-KGxy0DREcSzhG8IawPPlDewkTh2mEVt7VQH9K7pHY0iY4K7Yd7wdj-dMcoWMX9QHNGFjVTKh0Ntchh_xPzpqk8CvUkbpMOGgUQgBzxvQWcoUYJL9lRnA79enjsO94AfPmsGZg3mElSpfAwv9S3_5uNUDz41-2pJvr_l0-gkwnz4c9JW_hEPG8VXUt5bgHKLtQeqTIMSZ2X3lCYZph1EsiyQ-V-T90-YXIKQLYYhFt_s7PjSxEFLbDA"/>
</div>
</div>
</div>
</div>
</div>
</div>
<!-- Footer -->
<footer class="bg-white px-6 py-12 dark:bg-background-dark border-t border-border-subtle/30">
<div class="mx-auto max-w-[1080px] flex flex-col gap-12">
<div class="flex flex-col md:flex-row justify-between gap-10">
<div class="flex flex-col gap-4 max-w-sm">
<div class="flex items-center gap-2 text-text-main dark:text-white">
<span class="material-symbols-outlined text-primary text-2xl">spa</span>
<span class="text-xl font-bold">MyeongdongMart</span>
</div>
<p class="text-text-muted text-sm leading-relaxed dark:text-gray-400">
                            Bringing the best of Seoul's skincare innovations directly to your doorstep. Authentic, curated, and personalized for you.
                        </p>
</div>
<div class="flex gap-12 flex-wrap">
<div class="flex flex-col gap-4">
<h4 class="text-sm font-bold uppercase tracking-wider text-text-main dark:text-white">Shop</h4>
<a class="text-sm text-text-muted hover:text-primary dark:text-gray-400" href="#">Best Sellers</a>
<a class="text-sm text-text-muted hover:text-primary dark:text-gray-400" href="#">New Arrivals</a>
<a class="text-sm text-text-muted hover:text-primary dark:text-gray-400" href="#">Brands</a>
<a class="text-sm text-text-muted hover:text-primary dark:text-gray-400" href="#">Sale</a>
</div>
<div class="flex flex-col gap-4">
<h4 class="text-sm font-bold uppercase tracking-wider text-text-main dark:text-white">Help</h4>
<a class="text-sm text-text-muted hover:text-primary dark:text-gray-400" href="#">Shipping</a>
<a class="text-sm text-text-muted hover:text-primary dark:text-gray-400" href="#">Returns</a>
<a class="text-sm text-text-muted hover:text-primary dark:text-gray-400" href="#">FAQ</a>
<a class="text-sm text-text-muted hover:text-primary dark:text-gray-400" href="#">Contact Us</a>
</div>
<div class="flex flex-col gap-4">
<h4 class="text-sm font-bold uppercase tracking-wider text-text-main dark:text-white">Legal</h4>
<a class="text-sm text-text-muted hover:text-primary dark:text-gray-400" href="#">Privacy Policy</a>
<a class="text-sm text-text-muted hover:text-primary dark:text-gray-400" href="#">Terms of Service</a>
</div>
</div>
</div>
<div class="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-border-subtle/30">
<p class="text-xs text-text-muted dark:text-gray-500">© 2024 MyeongdongMart. All rights reserved.</p>
<div class="flex gap-4">
<a class="text-text-muted hover:text-primary dark:text-gray-400" href="#"><span class="material-symbols-outlined text-[20px]">send</span></a> <!-- Using icon as placeholder for social -->
<a class="text-text-muted hover:text-primary dark:text-gray-400" href="#"><span class="material-symbols-outlined text-[20px]">photo_camera</span></a>
</div>
</div>
</div>
</footer>
<!-- Floating Action Button for KOCO -->
<button class="fixed bottom-6 right-6 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-white shadow-2xl shadow-primary/40 transition-transform hover:scale-110 active:scale-95 animate-bounce-slow">
<span class="material-symbols-outlined text-3xl">smart_toy</span>
</button>
</div>
</body></html>

<!-- AI Chat Page -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MyeongdongMart - AI Beauty Consultant</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#2b7cee",
                        "background-light": "#fdfbf7", // Warm cream/off-white for natural K-Beauty feel
                        "background-dark": "#101822",
                        "stone": {
                            50: '#fafaf9',
                            100: '#f5f5f4',
                            200: '#e7e5e4',
                            800: '#292524', // Dark brown tone for text
                            900: '#1c1917',
                        }
                    },
                    fontFamily: {
                        "display": ["Inter", "sans-serif"]
                    },
                    borderRadius: { "DEFAULT": "0.375rem", "lg": "0.5rem", "xl": "0.75rem", "2xl": "1rem", "full": "9999px" },
                },
            },
        }
    </script>
<style>
        body {
            font-family: 'Inter', sans-serif;
        }
        /* Hide scrollbar for Chrome, Safari and Opera */
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        /* Hide scrollbar for IE, Edge and Firefox */
        .no-scrollbar {
            -ms-overflow-style: none;  /* IE and Edge */
            scrollbar-width: none;  /* Firefox */
        }
        .typing-dot {
            animation: typing 1.4s infinite ease-in-out both;
        }
        .typing-dot:nth-child(1) { animation-delay: -0.32s; }
        .typing-dot:nth-child(2) { animation-delay: -0.16s; }
        @keyframes typing {
            0%, 80%, 100% { transform: scale(0); }
            40% { transform: scale(1); }
        }
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark text-stone-800 dark:text-white h-screen flex overflow-hidden">
<!-- Sidebar -->
<aside class="w-80 border-r border-stone-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex flex-col z-20 hidden md:flex shrink-0">
<!-- Brand Header -->
<div class="p-6 pb-4">
<div class="flex items-center gap-3 mb-6">
<div class="bg-primary/10 p-2 rounded-full">
<span class="material-symbols-outlined text-primary text-2xl">spa</span>
</div>
<div>
<h1 class="text-stone-900 dark:text-white text-lg font-semibold tracking-tight">MyeongdongMart</h1>
<p class="text-stone-500 dark:text-gray-400 text-xs font-medium">AI Beauty Consultant</p>
</div>
</div>
<!-- New Chat Button -->
<button class="w-full flex items-center justify-center gap-2 border border-stone-200 dark:border-gray-700 rounded-lg p-3 hover:bg-stone-50 dark:hover:bg-gray-800 transition-colors group mb-4">
<span class="material-symbols-outlined text-stone-600 dark:text-gray-300 group-hover:text-primary transition-colors text-xl">add</span>
<span class="text-stone-700 dark:text-gray-200 text-sm font-medium">Start New Chat</span>
</button>
<!-- Search -->
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 text-lg">search</span>
<input class="w-full pl-9 pr-4 py-2.5 bg-stone-50 dark:bg-gray-800 border border-transparent focus:bg-white focus:border-stone-200 dark:focus:border-gray-700 rounded-lg text-sm outline-none transition-all placeholder:text-stone-400 text-stone-800 dark:text-gray-200" placeholder="Search conversations..." type="text"/>
</div>
</div>
<!-- History List -->
<div class="flex-1 overflow-y-auto px-4 no-scrollbar">
<div class="mb-6">
<h3 class="text-stone-400 dark:text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3 px-2">Today</h3>
<div class="flex flex-col gap-1">
<button class="flex items-center gap-3 p-2.5 rounded-lg bg-primary/5 border border-primary/10 text-left w-full group">
<span class="material-symbols-outlined text-primary text-lg shrink-0">chat_bubble</span>
<div class="overflow-hidden">
<p class="text-stone-900 dark:text-white text-sm font-medium truncate">Winter Skincare Routine</p>
<p class="text-stone-500 dark:text-gray-400 text-xs truncate">Helping with dry skin concerns...</p>
</div>
</button>
<button class="flex items-center gap-3 p-2.5 rounded-lg hover:bg-stone-50 dark:hover:bg-gray-800 text-left w-full group transition-colors">
<span class="material-symbols-outlined text-stone-400 group-hover:text-stone-600 text-lg shrink-0">chat_bubble_outline</span>
<div class="overflow-hidden">
<p class="text-stone-700 dark:text-gray-300 text-sm font-medium truncate">Gift for Mom</p>
<p class="text-stone-400 dark:text-gray-500 text-xs truncate">Looking for anti-aging cream...</p>
</div>
</button>
</div>
</div>
<div class="mb-6">
<h3 class="text-stone-400 dark:text-gray-500 text-xs font-semibold uppercase tracking-wider mb-3 px-2">Previous 7 Days</h3>
<div class="flex flex-col gap-1">
<button class="flex items-center gap-3 p-2.5 rounded-lg hover:bg-stone-50 dark:hover:bg-gray-800 text-left w-full group transition-colors">
<span class="material-symbols-outlined text-stone-400 group-hover:text-stone-600 text-lg shrink-0">chat_bubble_outline</span>
<div class="overflow-hidden">
<p class="text-stone-700 dark:text-gray-300 text-sm font-medium truncate">Acne Spot Treatment</p>
<p class="text-stone-400 dark:text-gray-500 text-xs truncate">Recommendations for patches...</p>
</div>
</button>
<button class="flex items-center gap-3 p-2.5 rounded-lg hover:bg-stone-50 dark:hover:bg-gray-800 text-left w-full group transition-colors">
<span class="material-symbols-outlined text-stone-400 group-hover:text-stone-600 text-lg shrink-0">chat_bubble_outline</span>
<div class="overflow-hidden">
<p class="text-stone-700 dark:text-gray-300 text-sm font-medium truncate">Sunscreen Comparisons</p>
<p class="text-stone-400 dark:text-gray-500 text-xs truncate">Mineral vs Chemical options...</p>
</div>
</button>
</div>
</div>
</div>
<!-- User Profile -->
<div class="p-4 border-t border-stone-200 dark:border-gray-800 bg-stone-50/50 dark:bg-gray-900/50">
<div class="flex items-center justify-between">
<div class="flex items-center gap-3">
<div class="w-9 h-9 rounded-full bg-cover bg-center border border-stone-200" data-alt="User profile avatar placeholder showing an abstract pattern" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCR-TQqKGd_3gSODdizFtCuSHjwN85_KG5oz5uBtYtJiM4mC1hrSAidKCIKurpjcW4p3UOnxRDTVh8_S22Rkoh2l8N9T1iZrOLBGCHTJ6VIfDytF4spDKw1-BOTASnp2jxDRjroSOyPuXx8puVFpmA3BWn0NEqr-1bajdP_fA8jtw5-HUtrDcHlhX-B05GYiwpoxlV_GdSTM0lXn2AaMdkEjjH936FoRKOhYZe7W9XpV-Gj-MFUQDM80CT9kmvBHYAbyr_RVRdY0w');"></div>
<div class="flex flex-col">
<span class="text-sm font-medium text-stone-900 dark:text-white">Ji-min Park</span>
<span class="text-xs text-stone-500 dark:text-gray-400">Premium Member</span>
</div>
</div>
<button class="text-stone-400 hover:text-stone-600 dark:hover:text-gray-300 transition-colors">
<span class="material-symbols-outlined">settings</span>
</button>
</div>
</div>
</aside>
<!-- Main Content Area -->
<main class="flex-1 flex flex-col h-full relative">
<!-- Header -->
<header class="h-16 border-b border-stone-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md flex items-center justify-between px-6 shrink-0 z-10 sticky top-0">
<div class="flex items-center gap-3">
<div class="relative">
<div class="w-10 h-10 rounded-full bg-cover bg-center border border-stone-100 shadow-sm" data-alt="KOCO AI beauty consultant avatar showing a minimalist floral or beauty related icon" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuD-SYmQU1rhN2umcQK8wtEi9xjLYXGgokZe0xg1nWijvykaSFSnYh3m5inhl9BjgMmiJpmEgOLNutjIcw7OSDWYoljxzmveYO2GAUmWmzzqAvgo53zgPz0PHFdah8JgakIMKczWWn4VTBeZ05ITYIWBmUHwyCCP1zR6TiA2-2v6s0VHdr4qJSZWim0eTKFtCSMpd2DoETfXVTHBkw1Kxn7GbnAvJ6700cdKEaYCWHs7hICWfgjr9GHqybsTZ46wGEO5y-TA9Bq4Kg');"></div>
<span class="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
</div>
<div>
<h2 class="text-stone-900 dark:text-white font-semibold text-sm leading-tight">KOCO</h2>
<p class="text-stone-500 dark:text-gray-400 text-xs">Your Personal Beauty Consultant</p>
</div>
</div>
<div class="flex items-center gap-3">
<button class="relative p-2 text-stone-500 hover:bg-stone-100 dark:hover:bg-gray-800 rounded-lg transition-colors">
<span class="material-symbols-outlined">shopping_bag</span>
<span class="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
</button>
<button class="hidden md:flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary px-4 py-2 rounded-lg text-sm font-medium transition-colors">
<span>View Cart</span>
<span class="font-bold">$85.00</span>
</button>
</div>
</header>
<!-- Chat Stream -->
<div class="flex-1 overflow-y-auto p-4 md:p-8 space-y-8 scroll-smooth" id="chat-stream">
<!-- AI Initial Message -->
<div class="flex gap-4 max-w-3xl mx-auto w-full">
<div class="w-8 h-8 rounded-full shrink-0 bg-cover bg-center mt-1" data-alt="Small KOCO avatar" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuB7hRb2od4_PlSDXNoUQGTjV-A4EU5s4JQTNBSyapWsqea4Bz_kM04pEA55qEFvWBjTBf-oxpRnAsoHi4wnLDv4QoaneQyEwTdosXNyivWskcU_yG0h6pBjGAUF0bh5xGcae68utukOHy5nTl5VUQPVT4Q48-Bu7WXeEvjhqEZNLZtzUm_rvbaUBNT7hi9Ptf-dp3HsvPVHhMS8fF-Dw4Oi0E92MSI5brbHddLUnbvoI-T6bf6LEEW-HbxzUMFhE2akvdeO65-ZBQ');"></div>
<div class="flex flex-col gap-2">
<div class="bg-white dark:bg-gray-800 border border-stone-100 dark:border-gray-700 p-4 rounded-2xl rounded-tl-none shadow-sm text-stone-800 dark:text-gray-200 text-[15px] leading-relaxed">
                        Hello! I'm KOCO. How is your skin feeling today? I can help with routine planning or specific product concerns.
                    </div>
<span class="text-xs text-stone-400 dark:text-gray-500 ml-1">09:41 AM</span>
</div>
</div>
<!-- User Message -->
<div class="flex flex-row-reverse gap-4 max-w-3xl mx-auto w-full">
<div class="flex flex-col gap-2 items-end">
<div class="bg-primary text-white p-4 rounded-2xl rounded-tr-none shadow-md text-[15px] leading-relaxed max-w-[90%] md:max-w-lg">
                        I have dry skin and need a winter moisturizer. My skin feels really tight lately.
                    </div>
<span class="text-xs text-stone-400 dark:text-gray-500 mr-1">09:42 AM</span>
</div>
</div>
<!-- AI Response + Product Card -->
<div class="flex gap-4 max-w-3xl mx-auto w-full">
<div class="w-8 h-8 rounded-full shrink-0 bg-cover bg-center mt-1" data-alt="Small KOCO avatar" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCZqmYAVpFPxq6pK8QKZoNjNtNhgcjpVLHgdOfhbOAFXB16gHMw3XXxZm8svhB4fM9MdckyNXVaB7OT1WDSsH6JmS9IXh5xC58-ihKI2nER_9eX94ksM0vtuTraUbt63dK0G6V8TeNUpASy8jX_GzhsZSql_EgXMZGCnlSh6Jgx0bU836Du25m65AURygF7MeLeBsY36YlL3UjPOkz8bIcSTF67QY-Ji_0KejpO-HZZig8H5zQ-P_2jt3XDMVwPwKp0kfZq8uRiMg');"></div>
<div class="flex flex-col gap-3 max-w-[90%] md:max-w-lg">
<div class="bg-white dark:bg-gray-800 border border-stone-100 dark:border-gray-700 p-4 rounded-2xl rounded-tl-none shadow-sm text-stone-800 dark:text-gray-200 text-[15px] leading-relaxed">
                        For dry, tight skin in winter, focusing on barrier repair is key. I recommend looking for ingredients like Ceramides and Hyaluronic Acid to lock in moisture. <br/><br/>Here is a top-rated suggestion that our customers love for deep hydration:
                    </div>
<!-- Inline Product Card -->
<div class="bg-white dark:bg-gray-800 border border-stone-200 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row">
<div class="w-full sm:w-32 h-32 sm:h-auto bg-stone-50 dark:bg-gray-900 shrink-0 relative">
<div class="w-full h-full bg-cover bg-center" data-alt="Laneige Water Bank Blue Hyaluronic Cream product jar on a minimal background" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAJkFESczOUpOlsfpLsxZtdbUl9CU3Z7dzDtnNxHgRH3dVAWeteST3LGST7lG4OZ0nOgrH60LJzhjtgOyAPhtTVYI9g4UhcjCgHXMe7wkK-W7Co4cyAPZRdHPAc-uEkytGD7LVs3AJ9eDWeVlY1vhWjWNW9OFfKU87jsUtlvAwwhZvZbE3gRfiMmOLh7Pv07b6qBp02R-hv0coFWzGHWFmYmkdzbCm9aR0lher-oa7lTXZ3ewL-cdPji9GqByvde-3mypAYMvtR5w');"></div>
</div>
<div class="p-4 flex flex-col justify-between flex-1">
<div>
<div class="flex justify-between items-start">
<h4 class="font-semibold text-stone-900 dark:text-white text-base">Water Bank Blue Hyaluronic Cream</h4>
<span class="bg-stone-100 dark:bg-gray-700 text-stone-600 dark:text-gray-300 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">Best Seller</span>
</div>
<div class="flex items-center gap-1 mt-1">
<span class="material-symbols-outlined text-yellow-400 text-sm fill-current">star</span>
<span class="text-xs text-stone-600 dark:text-gray-400 font-medium">4.8 (1,240 reviews)</span>
</div>
<p class="text-sm text-stone-500 dark:text-gray-400 mt-1 line-clamp-2">Intensive moisturizer that strengthens the skin barrier and replenishes moisture.</p>
</div>
<div class="flex items-center justify-between mt-4">
<span class="text-lg font-bold text-stone-900 dark:text-white">$40.00</span>
<button class="bg-primary hover:bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-1">
<span class="material-symbols-outlined text-sm">shopping_cart</span>
                                    Add
                                </button>
</div>
</div>
</div>
<span class="text-xs text-stone-400 dark:text-gray-500 ml-1">09:43 AM</span>
</div>
</div>
<!-- User Message 2 -->
<div class="flex flex-row-reverse gap-4 max-w-3xl mx-auto w-full">
<div class="flex flex-col gap-2 items-end">
<div class="bg-primary text-white p-4 rounded-2xl rounded-tr-none shadow-md text-[15px] leading-relaxed max-w-[90%] md:max-w-lg">
                        That sounds great. I also feel like my skin is looking a bit dull. Can you suggest a full routine?
                    </div>
<span class="text-xs text-stone-400 dark:text-gray-500 mr-1">09:44 AM</span>
</div>
</div>
<!-- AI Response + Routine Card -->
<div class="flex gap-4 max-w-3xl mx-auto w-full">
<div class="w-8 h-8 rounded-full shrink-0 bg-cover bg-center mt-1" data-alt="Small KOCO avatar" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDbiZTJ4go6z5nrZADBiy33yd0SGMXiflnGn_IN9zmpTrZWC7b2SX7gPXRlL92ZwPXPeTnMTcwGLEBbaiPZBHtfqxdJT3E6HtzOP73hAbPsrMFHVRohCgSfEcAn5aHNW2Ndun9DMnLXdLKG0Eao-ckfrhxOwvFdTKtnAovuAZYX9JYIdaXNp3KUGnFrOKCh3W8tnBybTfL2KBNvMjx8rmNXios_vL9ymI09CiYujUVWvs9_CR0fFMNxN3zU5lusJDXwT1c78O-bEw');"></div>
<div class="flex flex-col gap-3 max-w-full md:max-w-2xl">
<div class="bg-white dark:bg-gray-800 border border-stone-100 dark:border-gray-700 p-4 rounded-2xl rounded-tl-none shadow-sm text-stone-800 dark:text-gray-200 text-[15px] leading-relaxed">
                        Absolutely! To combat dullness while keeping hydration in mind, I've curated this "Winter Glow" 3-step routine for you. It includes a gentle brightening toner, a vitamin C serum, and the moisturizer we discussed.
                    </div>
<!-- Complex Routine Card -->
<div class="bg-stone-50 dark:bg-gray-900/50 border border-stone-200 dark:border-gray-700 rounded-xl p-5 shadow-sm">
<div class="flex items-center justify-between mb-4">
<div>
<h3 class="font-bold text-stone-800 dark:text-white text-lg">Winter Glow Routine</h3>
<p class="text-xs text-stone-500 dark:text-gray-400">Target: Hydration &amp; Brightening</p>
</div>
<span class="bg-primary/10 text-primary text-xs px-2.5 py-1 rounded-md font-semibold">3 Steps</span>
</div>
<div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
<!-- Step 1 -->
<div class="bg-white dark:bg-gray-800 rounded-lg p-3 border border-stone-100 dark:border-gray-700 flex flex-col items-center text-center">
<span class="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2">Step 1</span>
<div class="w-16 h-16 bg-stone-50 rounded-md mb-2 bg-cover bg-center" data-alt="Toner bottle" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAfVfs31VKXljIx17y2BvsXpVWvZbamfV6WVvG6_Vp5uaslBdv2z27dh4NVi5bYNokFwwkFRv4KOQz-tn7SlCjSXdgfCdVdNp73BNlI4BjJb3NVMm9gNNaz9OD8wXyhGXMPV_PATxiuXP7er4TzbtR3UbPuB8_YvXhQUI3k2CgtnVW9mh5zmNYx91jajeHqAKnucQd1-LaPjJMEgH7Iq2z_QS7ZsI0KUehcyhTUb0OMnxNIFvt1bXpQsIxq3aneK_YjcnGiT9we3Q');"></div>
<p class="text-xs font-semibold text-stone-800 dark:text-white line-clamp-1">Rice Toner</p>
<p class="text-[10px] text-stone-500">$22.00</p>
</div>
<!-- Step 2 -->
<div class="bg-white dark:bg-gray-800 rounded-lg p-3 border border-stone-100 dark:border-gray-700 flex flex-col items-center text-center relative overflow-hidden">
<div class="absolute top-0 right-0 bg-yellow-100 text-yellow-700 text-[9px] px-1.5 py-0.5 rounded-bl-md font-bold">KEY</div>
<span class="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2">Step 2</span>
<div class="w-16 h-16 bg-stone-50 rounded-md mb-2 bg-cover bg-center" data-alt="Serum bottle with dropper" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBTf969WYL_ARYvhvCkU43MwPgc7n2hJXyVZNPVAVd1B4WU_X6zcUw-nTELyo2S7tidi0z3dLcOnpz6ZEbyvbELLdxSsbWqrNDn0VkmCBo2aZq70QQjjI0K2lTUtzlde3q574BVS7q-YIhsxbCiIBtfC8Bz3PqUWrKBxOEwHq-NcAkBc_xnPxmuLPDL0W8r6CttdP3TDL6gvi6VEVTruSsTvAJLM-Pr4Fg4_RkKKfi2iLnOQM-7NOirKxoHE72z8gxrhdblHeAWdQ');"></div>
<p class="text-xs font-semibold text-stone-800 dark:text-white line-clamp-1">Vit C Serum</p>
<p class="text-[10px] text-stone-500">$28.00</p>
</div>
<!-- Step 3 -->
<div class="bg-white dark:bg-gray-800 rounded-lg p-3 border border-stone-100 dark:border-gray-700 flex flex-col items-center text-center">
<span class="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-2">Step 3</span>
<div class="w-16 h-16 bg-stone-50 rounded-md mb-2 bg-cover bg-center" data-alt="Cream jar" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAdPhtlFgZMPymJltcEbkaMK66L_V0xzDWhHkGtGB35BWvl5TFvOqcpyHpsYsFeuspUZ6SsvclTvF_Hk9WGFLCkh50MFD-uU9EY6qPNS8-X95AWYxJEve6ouxY118LB72DrVJut_Z1wrawMXw84P6AVVgHoLLSqiRcmik9KlX63dhACyP6svaTCHlg0ni37bFWq4M6v-fMkUCrrlJPaOeFfX_avInGRKjp42vzC6qF594RMmNJ5mjw6JNdlo2oIzt8G6DCCCcHBdg');"></div>
<p class="text-xs font-semibold text-stone-800 dark:text-white line-clamp-1">Water Bank Cream</p>
<p class="text-[10px] text-stone-500">$40.00</p>
</div>
</div>
<button class="w-full bg-stone-900 dark:bg-white text-white dark:text-stone-900 hover:opacity-90 py-3 rounded-lg font-medium text-sm transition-opacity flex items-center justify-center gap-2">
<span>Add Routine to Cart</span>
<span class="w-1 h-1 bg-current rounded-full mx-1 opacity-50"></span>
<span>$85.00</span> <!-- Bundled price discount implied -->
</button>
</div>
<span class="text-xs text-stone-400 dark:text-gray-500 ml-1">09:45 AM</span>
</div>
</div>
<!-- Typing Indicator -->
<div class="flex gap-4 max-w-3xl mx-auto w-full">
<div class="w-8 h-8 rounded-full shrink-0 bg-cover bg-center mt-1" data-alt="Small KOCO avatar" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuC8x3GutBdxwBHGvy6okzd1PDXrrvgS8e7MGx_SKb5jMk1dM2RbML-gYcFamSWwi_GrnGixv9IUv9k858r04WeBgq6wVOeLOfDBLNdzmX31fuqcW_K-YQVGzTyr6e6xS_O2W0UuehVe2AsFvihPgNzqi0slAHXgAnySAQYw048PD-_w64-B4JpGnEY4fUZKg8ZvWlngyfPTxqdiLRLLlol-IA544mG2-qwa4hZXXfDWeReYFgWGYjJB0OftvfiOAJqv30nCTSaqDA');"></div>
<div class="flex flex-col gap-1">
<div class="bg-white dark:bg-gray-800 border border-stone-100 dark:border-gray-700 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm inline-flex items-center gap-1 w-fit">
<div class="w-1.5 h-1.5 bg-stone-400 rounded-full typing-dot"></div>
<div class="w-1.5 h-1.5 bg-stone-400 rounded-full typing-dot"></div>
<div class="w-1.5 h-1.5 bg-stone-400 rounded-full typing-dot"></div>
</div>
</div>
</div>
<!-- Spacer for fixed input -->
<div class="h-20"></div>
</div>
<!-- Input Area -->
<div class="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background-light dark:from-background-dark via-background-light dark:via-background-dark to-transparent pt-10">
<div class="max-w-3xl mx-auto bg-white dark:bg-gray-800 border border-stone-200 dark:border-gray-700 shadow-lg rounded-2xl p-2 flex items-end gap-2 transition-colors">
<button class="p-2.5 text-stone-400 hover:text-stone-600 dark:hover:text-gray-300 hover:bg-stone-50 dark:hover:bg-gray-700 rounded-xl transition-colors shrink-0" title="Upload Image">
<span class="material-symbols-outlined text-[22px]">image</span>
</button>
<div class="flex-1 py-2.5">
<textarea class="w-full bg-transparent border-0 focus:ring-0 p-0 text-stone-800 dark:text-white placeholder:text-stone-400 resize-none max-h-32 text-[15px] leading-relaxed" placeholder="Ask KOCO about skincare products or routines..." rows="1"></textarea>
</div>
<div class="flex items-center gap-1 shrink-0 pb-0.5">
<button class="p-2.5 text-stone-400 hover:text-stone-600 dark:hover:text-gray-300 hover:bg-stone-50 dark:hover:bg-gray-700 rounded-xl transition-colors" title="Voice Input">
<span class="material-symbols-outlined text-[22px]">mic</span>
</button>
<button class="p-2.5 bg-primary hover:bg-blue-600 text-white rounded-xl shadow-sm transition-colors group">
<span class="material-symbols-outlined text-[22px] group-hover:translate-x-0.5 transition-transform">arrow_upward</span>
</button>
</div>
</div>
<div class="text-center mt-2">
<p class="text-[10px] text-stone-400 dark:text-gray-500">KOCO can make mistakes. Consider checking important information.</p>
</div>
</div>
</main>
</body></html>

<!-- Product List Page -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MyeongdongMart - K-Beauty Product List</title>
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap" rel="stylesheet"/>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#2b7cee",
                        "background-light": "#f6f7f8",
                        "background-dark": "#101822",
                    },
                    fontFamily: {
                        "display": ["Inter", "sans-serif"]
                    },
                    borderRadius: {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                },
            },
        }
    </script>
<style>
        /* Custom scrollbar for sidebar */
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display antialiased overflow-x-hidden">
<!-- Header -->
<header class="sticky top-0 z-50 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
<div class="px-6 lg:px-10 py-4 flex items-center justify-between gap-8 max-w-[1440px] mx-auto w-full">
<!-- Logo -->
<div class="flex items-center gap-4">
<a class="flex items-center gap-2 group" href="#">
<div class="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
<span class="material-symbols-outlined">auto_awesome</span>
</div>
<h2 class="text-xl font-bold tracking-tight text-slate-900 dark:text-white">MyeongdongMart</h2>
</a>
</div>
<!-- Navigation (Desktop) -->
<nav class="hidden lg:flex items-center gap-8">
<a class="text-slate-700 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors" href="#">Skincare</a>
<a class="text-slate-700 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors" href="#">Makeup</a>
<a class="text-slate-700 dark:text-slate-300 text-sm font-medium hover:text-primary transition-colors" href="#">Brands</a>
<a class="text-primary text-sm font-medium hover:text-primary/80 transition-colors flex items-center gap-1" href="#">
<span class="material-symbols-outlined text-[18px]">psychology</span>
                    AI Analysis
                </a>
<a class="text-red-500 text-sm font-medium hover:text-red-600 transition-colors" href="#">Sale</a>
</nav>
<!-- Search & Actions -->
<div class="flex items-center gap-4 flex-1 justify-end max-w-xl">
<!-- Search Bar -->
<div class="hidden md:flex w-full max-w-sm relative">
<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
<span class="material-symbols-outlined text-slate-400">search</span>
</div>
<input class="block w-full pl-10 pr-3 py-2 border-none rounded-lg bg-slate-100 dark:bg-slate-800 text-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow" placeholder="Search by brand, product..." type="text"/>
</div>
<!-- Icons -->
<div class="flex items-center gap-3">
<button class="relative p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors">
<span class="material-symbols-outlined">shopping_cart</span>
<span class="absolute top-1 right-1 size-2 bg-red-500 rounded-full"></span>
</button>
<button class="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors">
<span class="material-symbols-outlined">account_circle</span>
</button>
<!-- Mobile Menu Toggle -->
<button class="lg:hidden p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors">
<span class="material-symbols-outlined">menu</span>
</button>
</div>
</div>
</div>
</header>
<!-- Main Layout -->
<div class="max-w-[1440px] mx-auto flex min-h-screen">
<!-- Left Sidebar Filter (Desktop) -->
<aside class="hidden lg:block w-64 shrink-0 px-6 py-8 border-r border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark sticky top-[73px] h-[calc(100vh-73px)] overflow-y-auto no-scrollbar">
<div class="flex items-center justify-between mb-6">
<h3 class="text-lg font-bold text-slate-900 dark:text-white">Filters</h3>
<button class="text-xs font-medium text-primary hover:underline">Clear All</button>
</div>
<!-- Categories -->
<div class="mb-8">
<h4 class="text-sm font-semibold text-slate-900 dark:text-white mb-3 uppercase tracking-wider">Category</h4>
<div class="space-y-2">
<label class="flex items-center gap-3 group cursor-pointer">
<input checked="" class="rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer" type="checkbox"/>
<span class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Serums &amp; Essences</span>
</label>
<label class="flex items-center gap-3 group cursor-pointer">
<input class="rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer" type="checkbox"/>
<span class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Moisturizers</span>
</label>
<label class="flex items-center gap-3 group cursor-pointer">
<input class="rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer" type="checkbox"/>
<span class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Toners</span>
</label>
<label class="flex items-center gap-3 group cursor-pointer">
<input class="rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer" type="checkbox"/>
<span class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Masks</span>
</label>
</div>
</div>
<!-- Price Range -->
<div class="mb-8 border-t border-slate-200 dark:border-slate-800 pt-6">
<h4 class="text-sm font-semibold text-slate-900 dark:text-white mb-3 uppercase tracking-wider">Price</h4>
<div class="space-y-2">
<label class="flex items-center gap-3 group cursor-pointer">
<input checked="" class="rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer" type="checkbox"/>
<span class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Under $25</span>
</label>
<label class="flex items-center gap-3 group cursor-pointer">
<input class="rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer" type="checkbox"/>
<span class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">$25 - $50</span>
</label>
<label class="flex items-center gap-3 group cursor-pointer">
<input class="rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer" type="checkbox"/>
<span class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">$50 - $100</span>
</label>
</div>
</div>
<!-- Skin Concern -->
<div class="mb-8 border-t border-slate-200 dark:border-slate-800 pt-6">
<h4 class="text-sm font-semibold text-slate-900 dark:text-white mb-3 uppercase tracking-wider">Skin Concern</h4>
<div class="space-y-2">
<label class="flex items-center gap-3 group cursor-pointer">
<input checked="" class="rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer" type="checkbox"/>
<span class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Dryness</span>
</label>
<label class="flex items-center gap-3 group cursor-pointer">
<input class="rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer" type="checkbox"/>
<span class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Acne &amp; Blemishes</span>
</label>
<label class="flex items-center gap-3 group cursor-pointer">
<input class="rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer" type="checkbox"/>
<span class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Anti-Aging</span>
</label>
<label class="flex items-center gap-3 group cursor-pointer">
<input class="rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer" type="checkbox"/>
<span class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Sensitivity</span>
</label>
</div>
</div>
<!-- Ingredients -->
<div class="mb-8 border-t border-slate-200 dark:border-slate-800 pt-6">
<h4 class="text-sm font-semibold text-slate-900 dark:text-white mb-3 uppercase tracking-wider">Key Ingredients</h4>
<div class="space-y-2">
<label class="flex items-center gap-3 group cursor-pointer">
<input checked="" class="rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer" type="checkbox"/>
<span class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Centella Asiatica</span>
</label>
<label class="flex items-center gap-3 group cursor-pointer">
<input class="rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer" type="checkbox"/>
<span class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Snail Mucin</span>
</label>
<label class="flex items-center gap-3 group cursor-pointer">
<input class="rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer" type="checkbox"/>
<span class="text-sm text-slate-600 dark:text-slate-400 group-hover:text-primary transition-colors">Hyaluronic Acid</span>
</label>
</div>
</div>
</aside>
<!-- Main Content -->
<main class="flex-1 px-4 lg:px-10 py-8 w-full max-w-[1200px] mx-auto">
<!-- Breadcrumbs -->
<nav aria-label="Breadcrumb" class="flex mb-4">
<ol class="inline-flex items-center space-x-1 md:space-x-3 text-sm">
<li class="inline-flex items-center">
<a class="text-slate-500 dark:text-slate-400 hover:text-primary" href="#">Home</a>
</li>
<li>
<div class="flex items-center">
<span class="material-symbols-outlined text-slate-400 text-lg">chevron_right</span>
<a class="ml-1 text-slate-500 dark:text-slate-400 hover:text-primary md:ml-2" href="#">Skincare</a>
</div>
</li>
<li aria-current="page">
<div class="flex items-center">
<span class="material-symbols-outlined text-slate-400 text-lg">chevron_right</span>
<span class="ml-1 text-slate-900 dark:text-white font-medium md:ml-2">Serums &amp; Essences</span>
</div>
</li>
</ol>
</nav>
<!-- Headline -->
<div class="mb-6 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
<div>
<h1 class="text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">Serums &amp; Essences</h1>
<p class="text-slate-500 dark:text-slate-400">Discover potent formulas for targeted skin concerns.</p>
</div>
<div class="text-sm text-slate-500 dark:text-slate-400">
                    Showing <span class="font-medium text-slate-900 dark:text-white">124</span> products
                </div>
</div>
<!-- Toolbar & Chips -->
<div class="flex flex-col gap-4 mb-8">
<!-- Toolbar Controls -->
<div class="flex items-center justify-between p-3 bg-white dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-800 shadow-sm">
<div class="flex items-center gap-2 lg:hidden">
<button class="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 rounded-md">
<span class="material-symbols-outlined text-[18px]">filter_list</span>
                            Filters
                        </button>
</div>
<div class="hidden lg:block">
<!-- Spacer for desktop alignment if needed -->
</div>
<div class="flex items-center gap-4 w-full lg:w-auto justify-between lg:justify-end">
<div class="flex items-center gap-2">
<label class="text-sm font-medium text-slate-600 dark:text-slate-400 hidden sm:block" for="sort">Sort by:</label>
<select class="form-select text-sm border-none bg-transparent focus:ring-0 text-slate-900 dark:text-white font-medium pr-8 cursor-pointer" id="sort">
<option>Recommended</option>
<option>New Arrivals</option>
<option>Price: Low to High</option>
<option>Popularity</option>
</select>
</div>
<div class="w-px h-4 bg-slate-300 dark:bg-slate-700 hidden sm:block"></div>
<div class="flex items-center gap-1 bg-slate-100 dark:bg-slate-700 p-1 rounded-md">
<button class="p-1 rounded bg-white dark:bg-slate-600 shadow-sm text-primary">
<span class="material-symbols-outlined text-[20px]">grid_view</span>
</button>
<button class="p-1 rounded hover:bg-white/50 dark:hover:bg-slate-600/50 text-slate-500 dark:text-slate-400">
<span class="material-symbols-outlined text-[20px]">view_list</span>
</button>
</div>
</div>
</div>
<!-- Active Filters Chips -->
<div class="flex flex-wrap gap-2">
<div class="flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full border border-primary/20">
                        Dry Skin
                        <button class="hover:bg-primary/20 rounded-full p-0.5"><span class="material-symbols-outlined text-[14px]">close</span></button>
</div>
<div class="flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full border border-primary/20">
                        Under $50
                        <button class="hover:bg-primary/20 rounded-full p-0.5"><span class="material-symbols-outlined text-[14px]">close</span></button>
</div>
<div class="flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full border border-primary/20">
                        Centella Asiatica
                        <button class="hover:bg-primary/20 rounded-full p-0.5"><span class="material-symbols-outlined text-[14px]">close</span></button>
</div>
<button class="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 underline px-2">Clear All</button>
</div>
</div>
<!-- Product Grid -->
<div class="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
<!-- Product Card 1 -->
<div class="group flex flex-col">
<div class="relative w-full aspect-[4/5] bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden mb-3">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Clear glass dropper bottle with golden serum" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDy47iAaYygfavs5NO6w9oUG7XqiPhU66wbJf07I8V86wOgoerCOIJsjOdVvHpISDZxZE6tIEhBBnuBFix56NKZLDY7VKvgS3JaeWweWp4ZauPcH7t1tW4PmDQYlpr-8ofSeb0bKYFEJViezFz98MARE-U9SE84ye6H7JAFWwrzAbdebrImPPWQWftl4uKA3HWninh5uwAg9Bc3A1Va9qznFR9CSBIsNqA7Mue46pmWGRDpBEoqMSOF-6hDME_StSUn4i36Art4uA"/>
<!-- Badges -->
<div class="absolute top-2 left-2 flex flex-col gap-1">
<span class="px-2 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wide rounded">Best Seller</span>
</div>
<!-- AI Match Badge -->
<div class="absolute top-2 right-2">
<div class="px-2 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-primary text-[10px] font-bold rounded-full flex items-center gap-1 shadow-sm border border-primary/20">
<span class="material-symbols-outlined text-[12px]">auto_awesome</span>
                                98% Match
                            </div>
</div>
<!-- Hover Actions -->
<div class="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out bg-white/30 dark:bg-slate-900/30 backdrop-blur-md flex gap-2">
<button class="flex-1 bg-primary text-white text-xs font-bold py-2.5 rounded hover:bg-primary/90 transition-colors">Quick Add</button>
<button class="bg-white dark:bg-slate-800 text-slate-900 dark:text-white p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
<span class="material-symbols-outlined text-[20px]">favorite</span>
</button>
</div>
</div>
<div>
<p class="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1">COSRX</p>
<h3 class="text-sm font-semibold text-slate-900 dark:text-white leading-tight mb-1 group-hover:text-primary transition-colors">Advanced Snail 96 Mucin Power Essence</h3>
<div class="flex items-center gap-1 mb-2">
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star_half</span>
<span class="text-[10px] text-slate-400 ml-1">(2.4k)</span>
</div>
<div class="flex items-baseline gap-2">
<span class="text-base font-bold text-slate-900 dark:text-white">$21.00</span>
<span class="text-xs text-slate-400 line-through">$25.00</span>
</div>
</div>
</div>
<!-- Product Card 2 -->
<div class="group flex flex-col">
<div class="relative w-full aspect-[4/5] bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden mb-3">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Minimalist white cream jar on beige background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqo2n6MWOGjPrKSbGAQVJfZcToqrS0IMZ_saeIVzgnbt9br9v_v-h0zsNg7YfLtKUpRoYiUnp48FRfCoLrUDxM3Hli_QN3chxyBCWsGLjZrESlLMitOyfg1od_eHriLKgEYDS7OsVTkB2zb68iO4i0lokiBT0esx21bxKokf_EgBU8S0ohTgdsfsS2ZC7GUzy7j5C6YrWt8074Su7M4kbRXjyABeyWdr4rWWuOEgErUWIigJ4Zb1DqH2-vyPXfj1Q68FtLH7O6pQ"/>
<!-- Badges -->
<div class="absolute top-2 left-2 flex flex-col gap-1">
<span class="px-2 py-1 bg-primary text-white text-[10px] font-bold uppercase tracking-wide rounded">New</span>
</div>
<!-- AI Match Badge -->
<div class="absolute top-2 right-2">
<div class="px-2 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-primary text-[10px] font-bold rounded-full flex items-center gap-1 shadow-sm border border-primary/20">
<span class="material-symbols-outlined text-[12px]">auto_awesome</span>
                                92% Match
                            </div>
</div>
<div class="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out bg-white/30 dark:bg-slate-900/30 backdrop-blur-md flex gap-2">
<button class="flex-1 bg-primary text-white text-xs font-bold py-2.5 rounded hover:bg-primary/90 transition-colors">Quick Add</button>
<button class="bg-white dark:bg-slate-800 text-slate-900 dark:text-white p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
<span class="material-symbols-outlined text-[20px]">favorite</span>
</button>
</div>
</div>
<div>
<p class="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1">Beauty of Joseon</p>
<h3 class="text-sm font-semibold text-slate-900 dark:text-white leading-tight mb-1 group-hover:text-primary transition-colors">Dynasty Cream</h3>
<div class="flex items-center gap-1 mb-2">
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="text-[10px] text-slate-400 ml-1">(850)</span>
</div>
<div class="flex items-baseline gap-2">
<span class="text-base font-bold text-slate-900 dark:text-white">$24.00</span>
</div>
</div>
</div>
<!-- Product Card 3 -->
<div class="group flex flex-col">
<div class="relative w-full aspect-[4/5] bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden mb-3">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Green tea toner bottle with fresh leaves" src="https://lh3.googleusercontent.com/aida-public/AB6AXuClbVK4_oBDbmdfZCwzEuohdE0paJFZy2iWJJW-ikQAs4T6_CxF__RwyV56VJGN5aulDANyJFg_8qQ_zTEmICzkDFrlX2mjtXHKoeZLB9_lVgLcZIcNPUwUcZ8J_ExwAJt-5SRgT57ui-cyOBPJerDMoCMLPYJTZ6Zv2Wz2loNxaODXmvgog6NIpK1HxKhtGYgP2tVpd39wsDmuTBaKRz2ASTShgObe0WzHZLsVLxZUTpW0_gCJcjBeZJY-GK8P8MeSJ36FLMwMpw"/>
<!-- AI Match Badge -->
<div class="absolute top-2 right-2">
<div class="px-2 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-slate-500 dark:text-slate-400 text-[10px] font-bold rounded-full flex items-center gap-1 shadow-sm border border-slate-200 dark:border-slate-700">
                                75% Match
                            </div>
</div>
<div class="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out bg-white/30 dark:bg-slate-900/30 backdrop-blur-md flex gap-2">
<button class="flex-1 bg-primary text-white text-xs font-bold py-2.5 rounded hover:bg-primary/90 transition-colors">Quick Add</button>
<button class="bg-white dark:bg-slate-800 text-slate-900 dark:text-white p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
<span class="material-symbols-outlined text-[20px]">favorite</span>
</button>
</div>
</div>
<div>
<p class="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1">Isntree</p>
<h3 class="text-sm font-semibold text-slate-900 dark:text-white leading-tight mb-1 group-hover:text-primary transition-colors">Green Tea Fresh Toner</h3>
<div class="flex items-center gap-1 mb-2">
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-slate-300 text-[14px]">star</span>
<span class="text-[10px] text-slate-400 ml-1">(1.2k)</span>
</div>
<div class="flex items-baseline gap-2">
<span class="text-base font-bold text-slate-900 dark:text-white">$19.50</span>
</div>
</div>
</div>
<!-- Product Card 4 -->
<div class="group flex flex-col">
<div class="relative w-full aspect-[4/5] bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden mb-3">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Pink serum bottle on pink pastel background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjwNn75xkSBCNiKhHt90x9MCJ3bPZyFbzIvhT5Fp_7fSm5JkpRd9SYzpvXp12-1FpwRk2lzLw3sbHP-lZfOD7n4GZOsoEMH-R-81FKmbpMZgM-_gByhFMSsR9TzptRnEOdfCtWPMicaq-ef2-FTEjpdYPsu9ccifnUD42ywr53FCerw5dY6JV7IfWjhgNZctyHrruagFZBYuzWPGeS6vQCAGtYRU6R1AXbXHeDenCJ68HUAD3oKCxJN16_oxfEnCHrVzP4lNJTKw"/>
<!-- AI Match Badge -->
<div class="absolute top-2 right-2">
<div class="px-2 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-primary text-[10px] font-bold rounded-full flex items-center gap-1 shadow-sm border border-primary/20">
<span class="material-symbols-outlined text-[12px]">auto_awesome</span>
                                95% Match
                            </div>
</div>
<div class="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out bg-white/30 dark:bg-slate-900/30 backdrop-blur-md flex gap-2">
<button class="flex-1 bg-primary text-white text-xs font-bold py-2.5 rounded hover:bg-primary/90 transition-colors">Quick Add</button>
<button class="bg-white dark:bg-slate-800 text-slate-900 dark:text-white p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
<span class="material-symbols-outlined text-[20px]">favorite</span>
</button>
</div>
</div>
<div>
<p class="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1">SKIN1004</p>
<h3 class="text-sm font-semibold text-slate-900 dark:text-white leading-tight mb-1 group-hover:text-primary transition-colors">Madagascar Centella Ampoule</h3>
<div class="flex items-center gap-1 mb-2">
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="text-[10px] text-slate-400 ml-1">(5.6k)</span>
</div>
<div class="flex items-baseline gap-2">
<span class="text-base font-bold text-slate-900 dark:text-white">$14.00</span>
<span class="text-xs text-slate-400 line-through">$19.00</span>
</div>
</div>
</div>
<!-- Product Card 5 -->
<div class="group flex flex-col">
<div class="relative w-full aspect-[4/5] bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden mb-3">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Amber glass bottle with white label product photography" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAi3v7I0nM5sKZabYW1OSdxvXuAUeDgd1sQ411fM6RcFBQ064h_kbeBUV-zGxF6N8mfdgekmYdnprqqR2fXhaRqUUT5ayWQg61YETR1-x7Y9qvWv_feIQP6zvoq4DxFnP0Z_cUPpwKcFbMXG6TUrq5qIKgCi7Z4HMlX2E7GXlo7SymJGtPWmQG-yS38h-FoioFdn0Hcq8O12fNK-Qy0HVNKqvX3SSC-p_QWOZjw4ww7faj0AXONVEE38MdZMWURBqdY8SnRnAxcTg"/>
<div class="absolute top-2 right-2">
<div class="px-2 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-slate-500 dark:text-slate-400 text-[10px] font-bold rounded-full flex items-center gap-1 shadow-sm border border-slate-200 dark:border-slate-700">
                                60% Match
                            </div>
</div>
<div class="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out bg-white/30 dark:bg-slate-900/30 backdrop-blur-md flex gap-2">
<button class="flex-1 bg-primary text-white text-xs font-bold py-2.5 rounded hover:bg-primary/90 transition-colors">Quick Add</button>
<button class="bg-white dark:bg-slate-800 text-slate-900 dark:text-white p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
<span class="material-symbols-outlined text-[20px]">favorite</span>
</button>
</div>
</div>
<div>
<p class="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1">Klairs</p>
<h3 class="text-sm font-semibold text-slate-900 dark:text-white leading-tight mb-1 group-hover:text-primary transition-colors">Supple Preparation Facial Toner</h3>
<div class="flex items-center gap-1 mb-2">
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star_half</span>
<span class="text-[10px] text-slate-400 ml-1">(3.1k)</span>
</div>
<div class="flex items-baseline gap-2">
<span class="text-base font-bold text-slate-900 dark:text-white">$22.00</span>
</div>
</div>
</div>
<!-- Product Card 6 -->
<div class="group flex flex-col">
<div class="relative w-full aspect-[4/5] bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden mb-3">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Light blue cosmetic tube product shot" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlj601DpGL-PgqgsGKKvH-6_EtAhG8fT4MyEPWR1Az_Hzmoxr-9ZSiwWb0Q8xop7qnUU3TUwzKcA_9JVjP7WwUp3mhnxRdc6UQIUVnAnTzQ6fbeqb3MiCk49nS-gMkBeDgNHC8UQPixrd_Z6H2C5xOE3Ke1s9Bfw-RUMawLbT5GXpmtpgvjRcKY1EWASyXjVFw-qvBp-8rSXyp5iT0FubKBpcabb1TPAl5w8GDbtvT_wOtPy2Q2k5EoJlqlQPdJaA1CTBBCp-4iQ"/>
<div class="absolute top-2 right-2">
<div class="px-2 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-primary text-[10px] font-bold rounded-full flex items-center gap-1 shadow-sm border border-primary/20">
<span class="material-symbols-outlined text-[12px]">auto_awesome</span>
                                89% Match
                            </div>
</div>
<div class="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out bg-white/30 dark:bg-slate-900/30 backdrop-blur-md flex gap-2">
<button class="flex-1 bg-primary text-white text-xs font-bold py-2.5 rounded hover:bg-primary/90 transition-colors">Quick Add</button>
<button class="bg-white dark:bg-slate-800 text-slate-900 dark:text-white p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
<span class="material-symbols-outlined text-[20px]">favorite</span>
</button>
</div>
</div>
<div>
<p class="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1">Round Lab</p>
<h3 class="text-sm font-semibold text-slate-900 dark:text-white leading-tight mb-1 group-hover:text-primary transition-colors">Birch Juice Moisturizing Cream</h3>
<div class="flex items-center gap-1 mb-2">
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="text-[10px] text-slate-400 ml-1">(900)</span>
</div>
<div class="flex items-baseline gap-2">
<span class="text-base font-bold text-slate-900 dark:text-white">$28.00</span>
</div>
</div>
</div>
<!-- Product Card 7 -->
<div class="group flex flex-col">
<div class="relative w-full aspect-[4/5] bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden mb-3">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Two white cosmetic tubes on white background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZWt90UxKeLhmg6vEqJ_Ct9oIBqQtpHDuDrHq4wDoHpRkqOYEZuh0SqXjDsSJZIOpU8Z_a9g0KiLuzECDyUeBtmslhM8L631OxrzD_fBAMIDV7AiV85fia-w_Xuy06w4S346LV1QOEnXncHNKhNt1ZvqOQy49eY5TfQwxmbQ2dGG8j-WJJ9qoiZ550gUkHFsReRxZUcgHBTkEDkEr68N0n5s59VpN-OnfEPn9i7WEzFp_zWKvk4bwh4kWFHiWcZEafOIAx10HY7g"/>
<div class="absolute top-2 right-2">
<div class="px-2 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-primary text-[10px] font-bold rounded-full flex items-center gap-1 shadow-sm border border-primary/20">
<span class="material-symbols-outlined text-[12px]">auto_awesome</span>
                                99% Match
                            </div>
</div>
<div class="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out bg-white/30 dark:bg-slate-900/30 backdrop-blur-md flex gap-2">
<button class="flex-1 bg-primary text-white text-xs font-bold py-2.5 rounded hover:bg-primary/90 transition-colors">Quick Add</button>
<button class="bg-white dark:bg-slate-800 text-slate-900 dark:text-white p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
<span class="material-symbols-outlined text-[20px]">favorite</span>
</button>
</div>
</div>
<div>
<p class="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1">Laneige</p>
<h3 class="text-sm font-semibold text-slate-900 dark:text-white leading-tight mb-1 group-hover:text-primary transition-colors">Water Bank Blue Hyaluronic</h3>
<div class="flex items-center gap-1 mb-2">
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star_half</span>
<span class="text-[10px] text-slate-400 ml-1">(4.8k)</span>
</div>
<div class="flex items-baseline gap-2">
<span class="text-base font-bold text-slate-900 dark:text-white">$40.00</span>
</div>
</div>
</div>
<!-- Product Card 8 -->
<div class="group flex flex-col">
<div class="relative w-full aspect-[4/5] bg-slate-100 dark:bg-slate-800 rounded-lg overflow-hidden mb-3">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Yellow oil serum bottle on a textured stone" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCu50huNZxFZ19Oet0cI5lXan8Y8WKkiOTaO0JN3b33Arx5gWuH7R4R783KloQKDl7VHmCfJY1ieAOUu0yYVSq2hiNBADxedRG-TOdfuBl2yC6orAit5FFI69GTKYwG6WzXo9wkOcdpq4bcijGPRz84hppi1seRJF4NBUOct9IX6c8FnrWwEV6KR1DVi5zcWap5cMEFv1dAKJAQkmPupig4o55ws03DWhmB_4n35CsbZ2rq7CJhuzuOSFUpPb2eFF_VSrg1I_9E-Q"/>
<div class="absolute top-2 left-2 flex flex-col gap-1">
<span class="px-2 py-1 bg-red-500 text-white text-[10px] font-bold uppercase tracking-wide rounded">Sale</span>
</div>
<div class="absolute top-2 right-2">
<div class="px-2 py-1 bg-white/90 dark:bg-slate-900/90 backdrop-blur text-primary text-[10px] font-bold rounded-full flex items-center gap-1 shadow-sm border border-primary/20">
<span class="material-symbols-outlined text-[12px]">auto_awesome</span>
                                91% Match
                            </div>
</div>
<div class="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out bg-white/30 dark:bg-slate-900/30 backdrop-blur-md flex gap-2">
<button class="flex-1 bg-primary text-white text-xs font-bold py-2.5 rounded hover:bg-primary/90 transition-colors">Quick Add</button>
<button class="bg-white dark:bg-slate-800 text-slate-900 dark:text-white p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
<span class="material-symbols-outlined text-[20px]">favorite</span>
</button>
</div>
</div>
<div>
<p class="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 tracking-wider mb-1">Sulwhasoo</p>
<h3 class="text-sm font-semibold text-slate-900 dark:text-white leading-tight mb-1 group-hover:text-primary transition-colors">First Care Activating Serum</h3>
<div class="flex items-center gap-1 mb-2">
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="material-symbols-outlined text-yellow-400 text-[14px]">star</span>
<span class="text-[10px] text-slate-400 ml-1">(6.2k)</span>
</div>
<div class="flex items-baseline gap-2">
<span class="text-base font-bold text-red-500">$75.00</span>
<span class="text-xs text-slate-400 line-through">$89.00</span>
</div>
</div>
</div>
</div>
<!-- Pagination -->
<div class="mt-16 flex justify-center">
<button class="px-6 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-bold rounded-lg hover:opacity-90 transition-opacity">
                    Load More Products
                </button>
</div>
<!-- Spacing for bottom -->
<div class="h-24"></div>
</main>
</div>
<!-- Simple Footer for Context -->
<footer class="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12">
<div class="max-w-[1440px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row justify-between items-center gap-6">
<div class="flex items-center gap-2">
<div class="size-6 bg-primary rounded-md flex items-center justify-center text-white">
<span class="material-symbols-outlined text-[16px]">auto_awesome</span>
</div>
<span class="font-bold text-lg text-slate-900 dark:text-white">MyeongdongMart</span>
</div>
<div class="text-slate-500 dark:text-slate-400 text-sm">
                © 2024 MyeongdongMart. All rights reserved.
            </div>
</div>
</footer>
</body></html>

<!-- Product Detail Page -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Concentrated Ginseng Renewing Serum EX - MyeongdongMart</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#2b7cee",
                        "background-light": "#f6f7f8",
                        "background-dark": "#101822",
                    },
                    fontFamily: {
                        "display": ["Inter", "sans-serif"]
                    },
                    borderRadius: { "DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px" },
                },
            },
        }
    </script>
<style>
        /* Custom scrollbar hiding for clean UI */
        .scrollbar-hide::-webkit-scrollbar {
            display: none;
        }
        .scrollbar-hide {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 antialiased overflow-x-hidden transition-colors duration-200">
<!-- Top Navigation Bar -->
<header class="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-background-dark/90 backdrop-blur-md">
<div class="px-4 md:px-8 xl:px-40 flex h-16 items-center justify-between gap-4">
<!-- Logo & Main Nav -->
<div class="flex items-center gap-8 md:gap-12">
<a class="flex items-center gap-2 group" href="#">
<div class="flex items-center justify-center size-8 bg-primary rounded-lg text-white">
<span class="material-symbols-outlined text-[20px]">spa</span>
</div>
<h2 class="text-slate-900 dark:text-white text-lg font-bold tracking-tight group-hover:text-primary transition-colors">MyeongdongMart</h2>
</a>
<nav class="hidden lg:flex items-center gap-8">
<a class="text-slate-600 dark:text-slate-400 text-sm font-medium hover:text-primary transition-colors" href="#">Skincare</a>
<a class="text-slate-600 dark:text-slate-400 text-sm font-medium hover:text-primary transition-colors" href="#">Makeup</a>
<a class="text-slate-600 dark:text-slate-400 text-sm font-medium hover:text-primary transition-colors" href="#">Brands</a>
<a class="flex items-center gap-1 text-primary text-sm font-medium hover:text-blue-600 transition-colors" href="#">
<span class="material-symbols-outlined text-[16px] animate-pulse">auto_awesome</span>
                        AI Analysis
                    </a>
</nav>
</div>
<!-- Search & Actions -->
<div class="flex items-center justify-end gap-4 flex-1">
<!-- Search Bar -->
<div class="hidden md:flex flex-1 max-w-sm relative">
<span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
<span class="material-symbols-outlined text-[20px]">search</span>
</span>
<input class="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-lg py-2 pl-10 pr-4 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-primary/50" placeholder="Search brands, products..." type="text"/>
</div>
<!-- Icons -->
<div class="flex items-center gap-2">
<button class="flex items-center justify-center size-10 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors relative">
<span class="material-symbols-outlined">shopping_cart</span>
<span class="absolute top-2 right-2 size-2 bg-red-500 rounded-full border border-white dark:border-background-dark"></span>
</button>
<button class="flex items-center justify-center size-10 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors">
<span class="material-symbols-outlined">account_circle</span>
</button>
<!-- Mobile Menu Toggle -->
<button class="lg:hidden flex items-center justify-center size-10 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-colors">
<span class="material-symbols-outlined">menu</span>
</button>
</div>
</div>
</div>
</header>
<main class="w-full min-h-screen pb-20">
<!-- Breadcrumbs -->
<div class="px-4 md:px-8 xl:px-40 py-4">
<div class="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
<a class="hover:text-primary transition-colors" href="#">Home</a>
<span class="material-symbols-outlined text-[12px]">chevron_right</span>
<a class="hover:text-primary transition-colors" href="#">Skincare</a>
<span class="material-symbols-outlined text-[12px]">chevron_right</span>
<a class="hover:text-primary transition-colors" href="#">Serums &amp; Essences</a>
<span class="material-symbols-outlined text-[12px]">chevron_right</span>
<span class="text-slate-900 dark:text-white font-medium">Concentrated Ginseng Serum</span>
</div>
</div>
<!-- Main Product Section -->
<div class="px-4 md:px-8 xl:px-40 py-6">
<div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
<!-- Left Column: Gallery -->
<div class="flex flex-col gap-4">
<!-- Main Image -->
<div class="relative w-full aspect-[4/5] bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm group">
<div class="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105" data-alt="Premium ginseng serum bottle on a beige stone platform with soft lighting" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuA6JH0LZ5msgPk2Ndug-Rkpoe8EkXf3sxATw_-c14fsqBP_IC7FyUXX74mtBl86YgfvYwKgrye1at-v8hlEvnmA-tt6P2yF0lKwNqHAteCzT_Atej9sUe5wZ-z1w5rtfHLqFEWkIOObkj7Za5-CUTPXQ9vreRONx9JZg9QXSyo2OqIM43riwxF7ZY-GdkWDEnuTAPP8eU1R_GWT_AQdNIEqjgcjedzO6kY7H_Peycz6KqjApxBYgfKbO6q0WzbFH_vvq12xzXFHpQ');">
</div>
<div class="absolute top-4 left-4 bg-white/90 dark:bg-black/80 backdrop-blur px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white shadow-sm">
                            Best Seller
                        </div>
<!-- Zoom Icon hint -->
<div class="absolute bottom-4 right-4 bg-white/80 dark:bg-black/60 p-2 rounded-full text-slate-700 dark:text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
<span class="material-symbols-outlined">zoom_in</span>
</div>
</div>
<!-- Thumbnails -->
<div class="flex gap-4 overflow-x-auto scrollbar-hide pb-2">
<button class="relative w-20 aspect-square rounded-lg overflow-hidden ring-2 ring-primary ring-offset-2 ring-offset-background-light dark:ring-offset-background-dark">
<div class="w-full h-full bg-cover bg-center" data-alt="Main product shot thumbnail" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBhcZmio07F8RLwN2-_Eb5QixiDGCrRDddDgO-aJh7Q05JGxqCZs0sXA5Xcn8M8eWGZ3QYq2Qr5n793b7LEvDD2QPi1XjHCakm2Wf1W32iIUonCO_7anCFBWJJl3QVx_j-GpCWpkbyH4QAHEG9IHsPGs8GBNQGn670IpzVhBufXgSVKWYs2Rjffvf6cEu4HduBqya5ttIvuGP4DAFnz69Z0SltsK81oJbRV9LSGhVs_NKsKFfCtJy5DzCwuhnDwlKGHhmmVL9Db_g');"></div>
</button>
<button class="relative w-20 aspect-square rounded-lg overflow-hidden hover:opacity-80 transition-opacity border border-slate-200 dark:border-slate-700">
<div class="w-full h-full bg-cover bg-center" data-alt="Serum texture smear on glass" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAhWrvXneJLRaSCyVyJ8LE5JgO1bAPZXlZW86c8g5S1h7g33dLlrm6-qltWGu-4OVwlVojUli9LDQCrv3RgkW2YUgBfdi2xpgZ8eIZK1Tvw-YUq-P8YenqyJES4GSDfI6hqdgsjx-YXnO6TiXIrZ7ec-f9-9ZchTaH1aoA6Q7TZ6tBrN-8si4jy6KnRPdTaQ2_JVmeL54gMUUX5QhzeYVMRfSkGOzjakxzi_5tAny2zn664or7RC4VGZb05axvmzaP2E4hdtTbifg');"></div>
</button>
<button class="relative w-20 aspect-square rounded-lg overflow-hidden hover:opacity-80 transition-opacity border border-slate-200 dark:border-slate-700">
<div class="w-full h-full bg-cover bg-center" data-alt="Model applying serum to cheek" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCVAG4O-zgxEfURMtlhLJ-agiUGEqDSeCeimDBjpI80-6VwPqDb-02UwuLy6cVQA5AD6O9aQ_zZ9w4JiENf6lP4TWxDtYMUWOxuZ2CxaaKN7pL0-qtqlT3470QrsaZMZPyUQXKcgBBWMwh8Fvt9JJ-HADp8_z_ESHohYP_kXHNYg5rVpxT2rtaLsQQ8UU03CiLcgUr3vrYtNwIvtM5uHzV4B1P-cDntipH5xkhRTg8zH4z_uL7ZhzmpTRXR9sdG3wRBrR6fJ4pL0Q');"></div>
</button>
<button class="relative w-20 aspect-square rounded-lg overflow-hidden hover:opacity-80 transition-opacity border border-slate-200 dark:border-slate-700 flex items-center justify-center bg-slate-100 dark:bg-slate-800">
<span class="material-symbols-outlined text-3xl text-slate-400">play_circle</span>
<div class="absolute inset-0 bg-cover bg-center opacity-30" data-alt="Video thumbnail of product application" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDzGA-vQmeuYs3nI6gnAmcZwyxJohTdt_OktLfJGFSXLyMB4LiG4l-7dbVm3seBnTqJNoavEYQaLQeaffyU54LdljmLZ1qY3BY8wyfsaVXxnU3rP87I-XAxb47l3UVTboiJCE-b3ZbaHpoTIcLWVOI_XkgClbenR-IgiEGIdhHK62uVww1kGZWGCXSnsBg3rtcvNr4ODueSrRAh4nTOrszsJ5A4iWBaP3lVRAXGUyotTmdok6O1zajqzCuLkc4ZOw3JG9iT3Lydrg');"></div>
</button>
</div>
</div>
<!-- Right Column: Product Info -->
<div class="flex flex-col h-full">
<!-- Header Info -->
<div class="mb-6">
<div class="flex items-center justify-between mb-2">
<a class="text-sm font-semibold tracking-widest uppercase text-slate-500 hover:text-primary transition-colors" href="#">Sulwhasoo</a>
<!-- AI Badge -->
<div class="flex items-center gap-1.5 px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
<span class="material-symbols-outlined text-primary text-[16px]">verified</span>
<span class="text-xs font-semibold text-primary">89% Match for Oily Skin</span>
</div>
</div>
<h1 class="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white leading-tight mb-3">
                            Concentrated Ginseng Renewing Serum EX
                        </h1>
<div class="flex items-center gap-2 mb-6">
<div class="flex text-yellow-500">
<span class="material-symbols-outlined text-[20px] fill-current">star</span>
<span class="material-symbols-outlined text-[20px] fill-current">star</span>
<span class="material-symbols-outlined text-[20px] fill-current">star</span>
<span class="material-symbols-outlined text-[20px] fill-current">star</span>
<span class="material-symbols-outlined text-[20px] fill-current">star_half</span>
</div>
<span class="text-sm font-medium text-slate-600 dark:text-slate-400 underline decoration-slate-300 underline-offset-4 cursor-pointer hover:text-primary">4.8 (450 Reviews)</span>
</div>
<div class="flex items-end gap-3 mb-6">
<span class="text-3xl font-bold text-slate-900 dark:text-white">$120.00</span>
<span class="text-lg text-slate-400 line-through mb-1">$150.00</span>
<span class="text-sm font-bold text-red-500 bg-red-50 dark:bg-red-900/20 px-2 py-0.5 rounded mb-1.5">-20%</span>
</div>
<p class="text-slate-600 dark:text-slate-300 leading-relaxed text-base mb-6">
                            A fast-acting, triple resilience-boosting serum with 100,000 Ginsenomics™ capsules that replenishes, supports, and strengthens skin for a younger-looking complexion.
                        </p>
</div>
<hr class="border-slate-200 dark:border-slate-800 mb-8"/>
<!-- Selectors -->
<div class="space-y-6 mb-8">
<!-- Size -->
<div>
<span class="block text-sm font-medium text-slate-900 dark:text-white mb-3">Size</span>
<div class="flex flex-wrap gap-3">
<button class="px-4 py-2 rounded border-2 border-primary bg-primary/5 text-primary font-medium text-sm transition-all">30ml</button>
<button class="px-4 py-2 rounded border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-600 font-medium text-sm transition-all">50ml</button>
</div>
</div>
<!-- Quantity & Actions -->
<div class="flex flex-wrap items-center gap-4">
<!-- Quantity -->
<div class="flex items-center h-12 border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800">
<button class="px-4 h-full text-slate-500 hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]">remove</span>
</button>
<input class="w-10 h-full text-center border-none bg-transparent text-slate-900 dark:text-white font-medium focus:ring-0" readonly="" type="text" value="1"/>
<button class="px-4 h-full text-slate-500 hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]">add</span>
</button>
</div>
<!-- Cart Button -->
<button class="flex-1 h-12 bg-primary hover:bg-blue-600 text-white font-bold rounded-lg shadow-lg shadow-primary/20 flex items-center justify-center gap-2 transition-all transform active:scale-[0.98]">
<span class="material-symbols-outlined">shopping_bag</span>
                                Add to Cart
                            </button>
<!-- Wishlist -->
<button class="size-12 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-400 hover:text-red-500 hover:border-red-200 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors">
<span class="material-symbols-outlined">favorite_border</span>
</button>
</div>
</div>
<!-- Benefits / Trust -->
<div class="grid grid-cols-2 gap-4 mt-auto">
<div class="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
<span class="material-symbols-outlined text-slate-400">local_shipping</span>
<div class="flex flex-col">
<span class="text-xs font-bold text-slate-900 dark:text-white">Free Shipping</span>
<span class="text-[10px] text-slate-500">On orders over $50</span>
</div>
</div>
<div class="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50">
<span class="material-symbols-outlined text-slate-400">verified_user</span>
<div class="flex flex-col">
<span class="text-xs font-bold text-slate-900 dark:text-white">Authentic Guarantee</span>
<span class="text-[10px] text-slate-500">Sourced directly from Korea</span>
</div>
</div>
</div>
</div>
</div>
</div>
<!-- Product Tabs Section -->
<div class="mt-16 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark">
<div class="px-4 md:px-8 xl:px-40">
<!-- Tab Headers -->
<div class="flex gap-8 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
<button class="py-4 border-b-2 border-primary text-primary font-semibold text-sm whitespace-nowrap">Description</button>
<button class="py-4 border-b-2 border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 font-medium text-sm whitespace-nowrap transition-colors">How to Use</button>
<button class="py-4 border-b-2 border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 font-medium text-sm whitespace-nowrap transition-colors">Ingredients</button>
<button class="py-4 border-b-2 border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 font-medium text-sm whitespace-nowrap transition-colors">Reviews (450)</button>
</div>
<!-- Tab Content -->
<div class="py-12 max-w-4xl">
<h3 class="text-2xl font-bold text-slate-900 dark:text-white mb-4">The Secret of Ginseng</h3>
<p class="text-slate-600 dark:text-slate-300 leading-7 mb-6">
                        Experience the power of Ginsenomics™, a precious anti-aging ingredient derived from the most active ginseng saponins. This concentrate helps to improve skin resilience and vitality while protecting it from external aggressors.
                    </p>
<div class="grid md:grid-cols-2 gap-8 mb-8">
<img alt="Abstract ginseng texture background pattern" class="rounded-xl w-full h-64 object-cover" data-alt="Close up of ginseng root texture artistic representation" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAChYXBc-ftV7dA58E_QtTIJFwxMHnvVxPyCrp2DO2Gk6_beevGSIVuYR3YA_ElR4iBcR-ar7Jm-gRxdsLLfbNzZCEzUyKo_K5Xuw2O3Tol-7Rw0Qit9QmtNqqubIfqFVnnja_U1cGb-1g8sPXzxLS4Dv4ISSt2Cz_06NcpKlX0IHZCoWDKKy3lRcXSBuvtAAGOM328yf4Ik4Vrh8RmR9lmDgFgGvFmxtnI-28bKCosV9Vkqof6HW-Nl3XH9TZSB3Oj1F7LODo1Vg"/>
<div class="flex flex-col justify-center">
<ul class="space-y-4">
<li class="flex items-start gap-3">
<span class="material-symbols-outlined text-primary mt-0.5">check_circle</span>
<span class="text-slate-700 dark:text-slate-200">Improves skin density and elasticity</span>
</li>
<li class="flex items-start gap-3">
<span class="material-symbols-outlined text-primary mt-0.5">check_circle</span>
<span class="text-slate-700 dark:text-slate-200">Visibly reduces fine lines and wrinkles</span>
</li>
<li class="flex items-start gap-3">
<span class="material-symbols-outlined text-primary mt-0.5">check_circle</span>
<span class="text-slate-700 dark:text-slate-200">Lightweight texture absorbs instantly</span>
</li>
</ul>
</div>
</div>
</div>
</div>
</div>
<!-- Cross-Sell / Complete Routine -->
<div class="px-4 md:px-8 xl:px-40 py-16 bg-slate-50 dark:bg-slate-900/50">
<div class="flex items-center justify-between mb-8">
<h3 class="text-2xl font-bold text-slate-900 dark:text-white">Complete Your Routine</h3>
<div class="flex gap-2">
<button class="size-8 rounded-full border border-slate-300 dark:border-slate-600 flex items-center justify-center hover:bg-white dark:hover:bg-slate-800 transition-colors">
<span class="material-symbols-outlined text-sm">arrow_back</span>
</button>
<button class="size-8 rounded-full border border-slate-300 dark:border-slate-600 flex items-center justify-center hover:bg-white dark:hover:bg-slate-800 transition-colors">
<span class="material-symbols-outlined text-sm">arrow_forward</span>
</button>
</div>
</div>
<div class="grid grid-cols-2 md:grid-cols-4 gap-6">
<!-- Card 1 -->
<div class="group flex flex-col gap-3">
<div class="relative aspect-[3/4] bg-white dark:bg-slate-800 rounded-lg overflow-hidden">
<div class="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" data-alt="Facial toner bottle on clean background" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCOb1lFnMKXJY3ugIiUuxlPQDn3P0e5aww2zQ0mP0G2TPcbB1rwU3uc3O71MA4xC3Gt1dq2rSdJihla3qOT9lVMQYCLzRjW7i46jWRa0XJuhgq0Bnht7SY54koHK2LCF35pv1BQQfW6HTs_MbvkwmUmS6h9ByNFlZLbRJIFJfZGZbo5Dxb_t1_7fJS14Qzu9_Pg7KajkWj3uaCyJws7IPLPDGTFlf7my8blUn6zecxWZjxTJBVlel9BUZkv6vdSPKh4Vtiu-rd-Qg');">
</div>
<button class="absolute top-3 right-3 size-8 bg-white/90 rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity text-slate-900 hover:text-primary">
<span class="material-symbols-outlined text-[18px]">shopping_bag</span>
</button>
</div>
<div>
<p class="text-xs text-slate-500 mb-1">COSRX</p>
<h4 class="text-sm font-semibold text-slate-900 dark:text-white leading-tight mb-2 group-hover:text-primary transition-colors">Advanced Snail 96 Mucin Essence</h4>
<p class="text-sm font-bold text-slate-900 dark:text-white">$25.00</p>
</div>
</div>
<!-- Card 2 -->
<div class="group flex flex-col gap-3">
<div class="relative aspect-[3/4] bg-white dark:bg-slate-800 rounded-lg overflow-hidden">
<div class="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" data-alt="Face cream jar on marble surface" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCg17TSDCIKRwpkpfgHyzgI7w8EUCEPI0z-r4HOf_pR-ubxvnEok4Qe-lw95j1E4YjUi7dwJzwnLIevDtTu4Mdrvpw7xT6iDr8AWjddUlzW_r_n9xq5IUdm_0ZM8aQAXTQkiwj1C-p-lwY1j6CnbLTvcXf9u831ifi-uiV1cdp2rKZCu2M7b_aWSxpD5SCy_yr5oBxrNjAyWlgsDNuZGs--mWZb7pRTMJzoc7HC8bBJM1VR21UKVJiUBgYca3BqAzEFQPvB1aGRRA');">
</div>
<button class="absolute top-3 right-3 size-8 bg-white/90 rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity text-slate-900 hover:text-primary">
<span class="material-symbols-outlined text-[18px]">shopping_bag</span>
</button>
</div>
<div>
<p class="text-xs text-slate-500 mb-1">LANEIGE</p>
<h4 class="text-sm font-semibold text-slate-900 dark:text-white leading-tight mb-2 group-hover:text-primary transition-colors">Water Bank Blue Hyaluronic Cream</h4>
<p class="text-sm font-bold text-slate-900 dark:text-white">$40.00</p>
</div>
</div>
<!-- Card 3 -->
<div class="group flex flex-col gap-3">
<div class="relative aspect-[3/4] bg-white dark:bg-slate-800 rounded-lg overflow-hidden">
<div class="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" data-alt="Sunscreen tube upright on beach sand" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAoK8ZyvFHcEJnSypROwMcAwaICYTpr-VTbBXOs1a_lej5gn99UHYyCBPvsrGQeCeAkc5VGRuBbvtebHIZzf7rJCs_YC0Y7DSvRUjtHwyTUNitwp4_kjGZTV7AQc7x6X0GftadCVy535rcqICLJtSkFp9FkZMXss3EzsmQAmVA0J7hzR5JuarWjHrlMwNTj1O06xOyrLnbKbQnnnmOoAEWNcBtd2xm1EkP0tCxY20B7LI4EsnxsnNN-QiSxWnC1oOexRITOnUh6xg');">
</div>
<button class="absolute top-3 right-3 size-8 bg-white/90 rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity text-slate-900 hover:text-primary">
<span class="material-symbols-outlined text-[18px]">shopping_bag</span>
</button>
</div>
<div>
<p class="text-xs text-slate-500 mb-1">Beauty of Joseon</p>
<h4 class="text-sm font-semibold text-slate-900 dark:text-white leading-tight mb-2 group-hover:text-primary transition-colors">Relief Sun : Rice + Probiotics</h4>
<p class="text-sm font-bold text-slate-900 dark:text-white">$18.00</p>
</div>
</div>
<!-- Card 4 -->
<div class="group flex flex-col gap-3">
<div class="relative aspect-[3/4] bg-white dark:bg-slate-800 rounded-lg overflow-hidden">
<div class="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" data-alt="Sheet mask packaging flat lay" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuB7ocYHJxTqIjTfwc1En1YVZ1f6wTM_575J1Ck4yFIU2Rpy7yY0MIR-EtZbiPMP04QgCt0n7VYFf5355tlnEO5fuMTFZ0-8FyC8CqWCV5q3ninUx6GNHgA6QzDbl8szEsSNf0fpPKB3-BV3m921osqNaW3pyfxgWD4bL0o1mHG_VY7LyAo1Q2Pgc6-o4JIR7swq2hdQWXr3lOqvhe0IIj5G2dvVEg65Iz9z-Q1NhR6jQ7ofCU3S_RSV8h_8dPeqkOH6sTaydGzk8Q');">
</div>
<button class="absolute top-3 right-3 size-8 bg-white/90 rounded-full flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity text-slate-900 hover:text-primary">
<span class="material-symbols-outlined text-[18px]">shopping_bag</span>
</button>
</div>
<div>
<p class="text-xs text-slate-500 mb-1">Dr.Jart+</p>
<h4 class="text-sm font-semibold text-slate-900 dark:text-white leading-tight mb-2 group-hover:text-primary transition-colors">Cicapair™ Tiger Grass Sleepair</h4>
<p class="text-sm font-bold text-slate-900 dark:text-white">$42.00</p>
</div>
</div>
</div>
</div>
</main>
<!-- Footer -->
<footer class="bg-white dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 pt-16 pb-8">
<div class="px-4 md:px-8 xl:px-40">
<div class="flex flex-col md:flex-row justify-between gap-12 mb-16">
<div class="flex flex-col gap-4 max-w-sm">
<div class="flex items-center gap-2">
<div class="flex items-center justify-center size-8 bg-slate-900 dark:bg-white rounded-lg text-white dark:text-slate-900">
<span class="material-symbols-outlined text-[20px]">spa</span>
</div>
<h2 class="text-slate-900 dark:text-white text-lg font-bold tracking-tight">MyeongdongMart</h2>
</div>
<p class="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
                        Your premier destination for authentic K-Beauty, powered by AI to find the perfect match for your unique skin needs. From Seoul to your doorstep.
                    </p>
</div>
<div class="flex gap-16 flex-wrap">
<div class="flex flex-col gap-4">
<h4 class="font-bold text-slate-900 dark:text-white">Shop</h4>
<a class="text-sm text-slate-500 hover:text-primary" href="#">New Arrivals</a>
<a class="text-sm text-slate-500 hover:text-primary" href="#">Best Sellers</a>
<a class="text-sm text-slate-500 hover:text-primary" href="#">Brands</a>
<a class="text-sm text-slate-500 hover:text-primary" href="#">Sale</a>
</div>
<div class="flex flex-col gap-4">
<h4 class="font-bold text-slate-900 dark:text-white">Support</h4>
<a class="text-sm text-slate-500 hover:text-primary" href="#">Help Center</a>
<a class="text-sm text-slate-500 hover:text-primary" href="#">Shipping &amp; Returns</a>
<a class="text-sm text-slate-500 hover:text-primary" href="#">Order Status</a>
<a class="text-sm text-slate-500 hover:text-primary" href="#">Contact Us</a>
</div>
</div>
</div>
<div class="border-t border-slate-100 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
<p class="text-xs text-slate-400">© 2023 MyeongdongMart. All rights reserved.</p>
<div class="flex gap-4">
<span class="material-symbols-outlined text-slate-400 text-lg cursor-pointer hover:text-primary">public</span>
<span class="material-symbols-outlined text-slate-400 text-lg cursor-pointer hover:text-primary">photo_camera</span>
<span class="material-symbols-outlined text-slate-400 text-lg cursor-pointer hover:text-primary">play_arrow</span>
</div>
</div>
</div>
</footer>
</body></html>

<!-- Cart Drawer -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MyeongdongMart - Shopping Bag</title>
<!-- Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@200..800&amp;display=swap" rel="stylesheet"/>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Tailwind Config -->
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#ee2b8c",
                        "background-light": "#f8f6f7", // Warm cream/off-white
                        "background-dark": "#221019", // Dark brown
                        "stone-dark": "#3d2e36", // Muted dark brown for text
                        "stone-light": "#d6c0cd", // Muted decorative
                    },
                    fontFamily: {
                        "display": ["Plus Jakarta Sans", "sans-serif"]
                    },
                    borderRadius: {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                },
            },
        }
    </script>
<style>
        /* Hide scrollbar for Chrome, Safari and Opera */
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        /* Hide scrollbar for IE, Edge and Firefox */
        .no-scrollbar {
            -ms-overflow-style: none;  /* IE and Edge */
            scrollbar-width: none;  /* Firefox */
        }
    </style>
</head>
<body class="bg-gray-100 font-display text-background-dark dark:text-background-light overflow-hidden">
<!-- Mock Content Behind Drawer (To simulate overlay context) -->
<div class="h-screen w-full flex items-center justify-center p-10 opacity-50 pointer-events-none" data-alt="Abstract soft focus skincare background" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuB1IayxBV52oRHwS4G-ukg_JtrmAwQb2RDxhQBaKUTIG-ByAqaGVL9cVcfjSa3KzNIsi5LuYKWatU5JV7Hp6BRoBmk_9RafqfOn6_Gf-Xa12LErn3yNxz6I_or1xYsCWXznmH_ERZG_BnEv06wtpwjtruybsW5qC-uENFBGtkUgVE_BfBe2o7UCSGjchioMDwJbDRhV7jSCxW4HfrPEF6At9wJRVu52z3vau9gj108-zs0Fse5pTWQVmj3UWOW_5xFRJRa8uLALZg'); background-size: cover; background-position: center;">
</div>
<!-- Drawer Overlay -->
<div class="fixed inset-0 bg-background-dark/30 backdrop-blur-[2px] z-40 transition-opacity"></div>
<!-- Drawer Container -->
<div class="fixed inset-y-0 right-0 z-50 flex w-full max-w-[480px] flex-col bg-background-light dark:bg-background-dark shadow-2xl transition-transform duration-300 ease-in-out transform translate-x-0">
<!-- Header Section -->
<div class="flex items-center justify-between px-6 py-5 border-b border-stone-200 dark:border-stone-700 bg-white/50 dark:bg-black/20 backdrop-blur-md sticky top-0 z-10">
<h2 class="text-xl font-bold tracking-tight text-background-dark dark:text-white">
                Shopping Bag <span class="text-primary font-medium text-lg ml-1">(3)</span>
</h2>
<button class="group p-2 rounded-full hover:bg-stone-100 dark:hover:bg-white/10 transition-colors">
<span class="material-symbols-outlined text-stone-500 group-hover:text-primary transition-colors">close</span>
</button>
</div>
<!-- Scrollable Content -->
<div class="flex-1 overflow-y-auto no-scrollbar">
<!-- Free Shipping Progress -->
<div class="px-6 pt-6 pb-2">
<div class="flex flex-col gap-3">
<div class="flex gap-6 justify-between items-end">
<p class="text-stone-dark dark:text-stone-300 text-sm font-medium">You are <span class="text-primary font-bold">$12</span> away from free shipping!</p>
<p class="text-stone-500 text-xs font-medium">76%</p>
</div>
<div class="rounded-full bg-stone-200 dark:bg-stone-700 overflow-hidden h-1.5">
<div class="h-full rounded-full bg-primary transition-all duration-500 ease-out" style="width: 76%;"></div>
</div>
</div>
</div>
<!-- Cart Items List -->
<div class="px-6 py-4 flex flex-col gap-6">
<!-- Item 1 -->
<div class="flex gap-4 group/item">
<div class="relative shrink-0 overflow-hidden rounded-lg border border-stone-100 dark:border-stone-700">
<div class="bg-center bg-no-repeat aspect-[3/4] bg-cover w-20 h-24 transition-transform duration-500 group-hover/item:scale-105" data-alt="COSRX Snail Mucin bottle on minimal background" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuBfpTdbbVar7j0B5NiAz8-xerYRoK-904-ejP1ntkO7nN25JzpTFvjr5NtaLbWBcMvKkcI_PO3WaR8RYbZCfWqIKe1yxZ0eewvcRmbpQ8Wkfv2uCd7ahLGyKy-KkBOaUJIgoI3ceT8PwiANWyg6Z2LszRCUFmEVPw7_otRk84fo1Anp-iN4sdeXOw-gzwRNB4yAZsyu4yG-gGpbj69lV-KxxjxHcYL3wCdxnucwiv7GgX_WnjdHSK9LomNtFC_qz6zAI7DhYr-jqw");'>
</div>
</div>
<div class="flex flex-1 flex-col justify-between py-0.5">
<div>
<div class="flex justify-between items-start">
<p class="text-stone-500 text-xs font-bold uppercase tracking-wide mb-1">COSRX</p>
<button class="text-stone-400 hover:text-primary transition-colors" title="Remove item">
<span class="material-symbols-outlined text-[20px]">delete</span>
</button>
</div>
<h3 class="text-background-dark dark:text-white text-sm font-semibold leading-snug">Advanced Snail 96 Mucin Power Essence</h3>
<p class="text-stone-500 text-xs mt-1">100ml</p>
</div>
<div class="flex items-end justify-between mt-2">
<div class="flex items-center bg-white dark:bg-white/5 border border-stone-200 dark:border-stone-700 rounded-md h-8">
<button class="w-8 h-full flex items-center justify-center text-stone-500 hover:bg-stone-50 dark:hover:bg-white/10 rounded-l-md transition-colors text-lg">-</button>
<input class="w-8 p-0 text-center text-sm bg-transparent border-none focus:ring-0 text-background-dark dark:text-white font-medium" readonly="" type="number" value="1"/>
<button class="w-8 h-full flex items-center justify-center text-stone-500 hover:bg-stone-50 dark:hover:bg-white/10 rounded-r-md transition-colors text-lg">+</button>
</div>
<p class="text-background-dark dark:text-white text-sm font-bold">$25.00</p>
</div>
</div>
</div>
<!-- Item 2 -->
<div class="flex gap-4 group/item">
<div class="relative shrink-0 overflow-hidden rounded-lg border border-stone-100 dark:border-stone-700">
<div class="bg-center bg-no-repeat aspect-[3/4] bg-cover w-20 h-24 transition-transform duration-500 group-hover/item:scale-105" data-alt="Rom&amp;nd lip tint tube glossy texture" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuCfMXLPwRAToJujnybtnLHrAy7bHQn-BIif0SONvp-5tlus_aXeVAkCC3LcpcmFOatFTtOozEHRAFMfWObf83lqQbBnmy_lEiFhh5y-tts8DAiztqMgWea91xcly7RrLtIHN1sDXTMgWzHkms5e0pROl0Cg8iICo2L0YbwdyYd78r0MLUZL2tIM9Uq99-q-aSfTZB5Ihh5jlzACVw8ONpEB2vgbJB3ik5s8UsDALS9pBsWToBhWgTxQQYknV6zJuBGqlFVfBuZRNw");'>
</div>
</div>
<div class="flex flex-1 flex-col justify-between py-0.5">
<div>
<div class="flex justify-between items-start">
<p class="text-stone-500 text-xs font-bold uppercase tracking-wide mb-1">ROM&amp;ND</p>
<button class="text-stone-400 hover:text-primary transition-colors" title="Remove item">
<span class="material-symbols-outlined text-[20px]">delete</span>
</button>
</div>
<h3 class="text-background-dark dark:text-white text-sm font-semibold leading-snug">Juicy Lasting Tint</h3>
<p class="text-stone-500 text-xs mt-1">#06 Figfig</p>
</div>
<div class="flex items-end justify-between mt-2">
<div class="flex items-center bg-white dark:bg-white/5 border border-stone-200 dark:border-stone-700 rounded-md h-8">
<button class="w-8 h-full flex items-center justify-center text-stone-500 hover:bg-stone-50 dark:hover:bg-white/10 rounded-l-md transition-colors text-lg">-</button>
<input class="w-8 p-0 text-center text-sm bg-transparent border-none focus:ring-0 text-background-dark dark:text-white font-medium" readonly="" type="number" value="1"/>
<button class="w-8 h-full flex items-center justify-center text-stone-500 hover:bg-stone-50 dark:hover:bg-white/10 rounded-r-md transition-colors text-lg">+</button>
</div>
<p class="text-background-dark dark:text-white text-sm font-bold">$13.00</p>
</div>
</div>
</div>
<!-- Item 3 -->
<div class="flex gap-4 group/item">
<div class="relative shrink-0 overflow-hidden rounded-lg border border-stone-100 dark:border-stone-700">
<div class="bg-center bg-no-repeat aspect-[3/4] bg-cover w-20 h-24 transition-transform duration-500 group-hover/item:scale-105" data-alt="Beauty of Joseon sunscreen tube minimalist packaging" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuBOWA8pCfC98GGun4674gwDzX4aCh_fd2u2ujXFxJ2M9nJ5qSJeiXnNAr06ll1kDArCFPS97oCDa6ywQDzLp2wNnEW_ZYWiqWFwcZL_it2or727Bs7pl_bfe1RkTqH6p4UuoCgSD9rwk7ygWoyqRo4MKTs3NxsRt7tm89o7iICAGPZb487ax6DR3njmh4manPeu1CqF1FCIOaoagsXy_PTFxdg_WLjYW18v_Ixn66OngBrY_6JiEdw8QakfGpscbGJn6yLfYqqJMw");'>
</div>
</div>
<div class="flex flex-1 flex-col justify-between py-0.5">
<div>
<div class="flex justify-between items-start">
<p class="text-stone-500 text-xs font-bold uppercase tracking-wide mb-1">Beauty of Joseon</p>
<button class="text-stone-400 hover:text-primary transition-colors" title="Remove item">
<span class="material-symbols-outlined text-[20px]">delete</span>
</button>
</div>
<h3 class="text-background-dark dark:text-white text-sm font-semibold leading-snug">Relief Sun: Rice + Probiotics</h3>
<p class="text-stone-500 text-xs mt-1">50ml</p>
</div>
<div class="flex items-end justify-between mt-2">
<div class="flex items-center bg-white dark:bg-white/5 border border-stone-200 dark:border-stone-700 rounded-md h-8">
<button class="w-8 h-full flex items-center justify-center text-stone-500 hover:bg-stone-50 dark:hover:bg-white/10 rounded-l-md transition-colors text-lg">-</button>
<input class="w-8 p-0 text-center text-sm bg-transparent border-none focus:ring-0 text-background-dark dark:text-white font-medium" readonly="" type="number" value="1"/>
<button class="w-8 h-full flex items-center justify-center text-stone-500 hover:bg-stone-50 dark:hover:bg-white/10 rounded-r-md transition-colors text-lg">+</button>
</div>
<p class="text-background-dark dark:text-white text-sm font-bold">$18.00</p>
</div>
</div>
</div>
</div>
<!-- AI Recommendation Section -->
<div class="px-6 py-2 mb-6">
<div class="bg-primary/5 dark:bg-primary/10 border border-primary/20 rounded-xl p-4">
<div class="flex items-center gap-2 mb-3">
<span class="material-symbols-outlined text-primary text-sm">auto_awesome</span>
<h4 class="text-xs font-bold text-background-dark dark:text-white uppercase tracking-wider">Perfect match for your routine</h4>
</div>
<div class="flex gap-4">
<div class="bg-white dark:bg-stone-800 rounded-md size-16 shrink-0 bg-center bg-cover border border-stone-100 dark:border-stone-700" data-alt="Sheet mask packaging close up" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuC44HGeGv0THErHHs7YgFfODrCqHObHMVsGANOcVNyyHsK5OfAiI_3s4MqX9HjMs5QxygQcK5_Xh8yXbFe-rCoNl_OWOfJjCL4yJc0Y2cFx_wcvyDlzMbTsBl7FWr-NJ4SgCvf8M5D0FUmHL_miX5j9Rmup8rdAM6Nanjg4WNrkEvvUZvahBll5iVxl4S0zmhKd4Lo4sVqdL26bqAI8_cPGcCZyGWP3Vt0K2gKLI2oHgwAscmWFIm1L8KFJkNA9hqNnb75IUzwPGQ");'>
</div>
<div class="flex-1">
<p class="text-xs font-bold text-background-dark dark:text-white line-clamp-1">Mediheal Teatree Care Solution Mask</p>
<p class="text-stone-500 text-xs mt-0.5 mb-2">Essential Mask EX</p>
<div class="flex items-center justify-between">
<span class="text-xs font-bold text-primary">$2.50</span>
<button class="text-xs bg-white border border-stone-300 hover:border-primary hover:text-primary text-stone-600 px-3 py-1 rounded-full transition-all">
                                    + Add
                                </button>
</div>
</div>
</div>
</div>
</div>
</div>
<!-- Footer / Checkout Section -->
<div class="border-t border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1a0c13] px-6 py-6 space-y-4">
<!-- Promo Code -->
<div class="relative">
<input class="w-full text-sm bg-transparent border-0 border-b border-stone-300 focus:border-primary focus:ring-0 px-0 py-2 placeholder-stone-400 transition-colors" placeholder="Promo code" type="text"/>
<button class="absolute right-0 top-2 text-sm font-medium text-stone-500 hover:text-primary transition-colors">Apply</button>
</div>
<!-- Summary -->
<div class="space-y-2 pt-2">
<div class="flex justify-between items-center text-sm">
<span class="text-stone-500">Subtotal</span>
<span class="font-medium text-background-dark dark:text-white">$56.00</span>
</div>
<div class="flex justify-between items-center text-sm">
<span class="text-stone-500">Shipping</span>
<span class="text-stone-500">Calculated at next step</span>
</div>
</div>
<!-- Checkout Button -->
<button class="w-full bg-primary hover:bg-[#d41b7b] text-white py-4 rounded-md font-bold text-base shadow-lg shadow-primary/20 flex justify-between px-6 items-center group transition-all transform active:scale-[0.99]">
<span>Checkout</span>
<span class="opacity-90 group-hover:opacity-100">$56.00</span>
</button>
<!-- Continue Shopping -->
<div class="text-center">
<a class="text-sm text-stone-500 hover:text-background-dark dark:hover:text-white border-b border-transparent hover:border-stone-400 transition-all inline-block pb-0.5" href="#">
                    Continue Shopping
                </a>
</div>
</div>
</div>
</body></html>

<!-- Checkout Page -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MyeongdongMart Checkout</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script>
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#2b7cee",
                        "background-light": "#f6f7f8",
                        "background-dark": "#101822",
                    },
                    fontFamily: {
                        "display": ["Inter", "sans-serif"]
                    },
                    borderRadius: {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                },
            },
        }
    </script>
<style>
        /* Custom scrollbar for better aesthetics */
        ::-webkit-scrollbar {
            width: 8px;
        }
        ::-webkit-scrollbar-track {
            background: transparent;
        }
        ::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
        }
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen flex flex-col">
<!-- Top Navigation -->
<header class="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div class="flex items-center justify-between h-16">
<!-- Logo -->
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-primary text-3xl">spa</span>
<h1 class="text-xl font-bold tracking-tight text-slate-900 dark:text-white">MyeongdongMart</h1>
</div>
<!-- Secure Badge -->
<div class="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-medium">
<span class="material-symbols-outlined text-primary text-xl">lock</span>
<span class="hidden sm:inline">Secure Checkout</span>
</div>
</div>
</div>
</header>
<!-- Main Content -->
<main class="flex-grow">
<div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-64px)]">
<!-- LEFT COLUMN: Forms -->
<div class="lg:col-span-7 px-4 sm:px-8 py-8 lg:py-12 lg:border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark">
<!-- Breadcrumbs / Steps -->
<nav class="flex items-center text-sm font-medium mb-8 overflow-x-auto whitespace-nowrap pb-2">
<a class="text-primary hover:text-blue-600 transition-colors" href="#">Cart</a>
<span class="material-symbols-outlined mx-2 text-slate-400 text-sm">chevron_right</span>
<span class="text-slate-900 dark:text-white">Information</span>
<span class="material-symbols-outlined mx-2 text-slate-400 text-sm">chevron_right</span>
<span class="text-slate-400 dark:text-slate-500">Shipping</span>
<span class="material-symbols-outlined mx-2 text-slate-400 text-sm">chevron_right</span>
<span class="text-slate-400 dark:text-slate-500">Payment</span>
</nav>
<!-- Express Checkout -->
<div class="mb-10">
<h2 class="text-sm uppercase tracking-wider text-slate-500 font-semibold mb-4 text-center">Express Checkout</h2>
<div class="grid grid-cols-2 gap-3 max-w-lg mx-auto">
<button class="flex items-center justify-center bg-[#FFC439] hover:bg-[#F4BB29] h-11 rounded-lg transition-colors">
<span class="sr-only">PayPal</span>
<svg aria-label="PayPal Logo" class="h-6" fill="none" role="img" viewbox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
<path d="M20.05 4.54a5.3 5.3 0 00-5.18-3.79H6.18a.75.75 0 00-.74.63L2.6 19.3a.5.5 0 00.5.58h4.48l1.3-8.24h.02a4.48 4.48 0 014.36-3.7c2.14 0 3.82 1.43 3.82 4.14 0 .34-.03.68-.1 1.02l-.56 3.55a.6.6 0 01-.6.5h-2.58l.58-3.67c.02-.13.13-.23.27-.23.63 0 1.25-.76 1.25-1.92 0-1.63-1.04-2.5-2.65-2.5-1.6 0-2.8 1.1-3.23 2.6l-1.9 12.03a.5.5 0 00.5.58h3.4a.75.75 0 00.74-.63l.5-3.15.02-.1a3.52 3.52 0 003.5-2.67c.92-3.8 3.52-5.73 3.73-8.8.03-.43.05-.85.05-1.27 0-.4-.02-.8-.06-1.2z" fill="#003087"></path>
</svg>
</button>
<button class="flex items-center justify-center bg-black hover:bg-slate-800 text-white h-11 rounded-lg transition-colors">
<span class="flex items-center gap-1.5 font-medium">
<svg aria-hidden="true" class="h-4 w-4" data-icon="google" data-prefix="fab" focusable="false" role="img" viewbox="0 0 488 512" xmlns="http://www.w3.org/2000/svg"><path d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z" fill="currentColor"></path></svg>
                                Pay
                            </span>
</button>
</div>
</div>
<div class="relative flex items-center mb-10">
<div class="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
<span class="flex-shrink-0 mx-4 text-slate-400 text-sm">OR</span>
<div class="flex-grow border-t border-slate-200 dark:border-slate-700"></div>
</div>
<!-- Contact Information -->
<section class="mb-10">
<div class="flex justify-between items-end mb-4">
<h2 class="text-xl font-bold text-slate-900 dark:text-white">Contact Information</h2>
<div class="text-sm">
<span class="text-slate-500">Already have an account?</span>
<a class="text-primary font-medium hover:underline ml-1" href="#">Log in</a>
</div>
</div>
<div class="space-y-4">
<div>
<label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" for="email">Email address</label>
<input class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-primary focus:border-primary shadow-sm" id="email" placeholder="you@example.com" type="email"/>
</div>
<div class="flex items-center">
<input class="h-4 w-4 text-primary focus:ring-primary border-slate-300 rounded" id="newsletter" type="checkbox"/>
<label class="ml-2 block text-sm text-slate-600 dark:text-slate-400" for="newsletter">
                                Email me with news and offers regarding K-Beauty trends.
                            </label>
</div>
</div>
</section>
<!-- Shipping Address -->
<section class="mb-10">
<h2 class="text-xl font-bold text-slate-900 dark:text-white mb-4">Shipping Address</h2>
<div class="grid grid-cols-1 gap-y-4 gap-x-4 sm:grid-cols-2">
<div>
<label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" for="country">Country/Region</label>
<select class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-primary focus:border-primary shadow-sm" id="country">
<option>United States</option>
<option>Canada</option>
<option>United Kingdom</option>
<option>South Korea</option>
<option>Japan</option>
</select>
</div>
<div class="sm:col-span-2 flex gap-4">
<div class="w-1/2">
<label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" for="first-name">First name</label>
<input class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-primary focus:border-primary shadow-sm" id="first-name" type="text"/>
</div>
<div class="w-1/2">
<label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" for="last-name">Last name</label>
<input class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-primary focus:border-primary shadow-sm" id="last-name" type="text"/>
</div>
</div>
<div class="sm:col-span-2">
<label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" for="address">Address</label>
<input class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-primary focus:border-primary shadow-sm" id="address" placeholder="123 K-Beauty Blvd" type="text"/>
</div>
<div class="sm:col-span-2">
<label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" for="apartment">Apartment, suite, etc. (optional)</label>
<input class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-primary focus:border-primary shadow-sm" id="apartment" type="text"/>
</div>
<div>
<label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" for="city">City</label>
<input class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-primary focus:border-primary shadow-sm" id="city" type="text"/>
</div>
<div>
<label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" for="postal-code">Postal code</label>
<input class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-primary focus:border-primary shadow-sm" id="postal-code" type="text"/>
</div>
<div class="sm:col-span-2">
<label class="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1" for="phone">Phone</label>
<div class="relative">
<input class="w-full rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-primary focus:border-primary shadow-sm pl-10" id="phone" type="tel"/>
<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
<span class="material-symbols-outlined text-slate-400 text-sm">call</span>
</div>
<div class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
<span class="text-xs text-slate-400" data-tooltip="For shipping updates">?</span>
</div>
</div>
</div>
</div>
</section>
<!-- Shipping Method -->
<section class="mb-10">
<h2 class="text-xl font-bold text-slate-900 dark:text-white mb-4">Shipping Method</h2>
<div class="space-y-3">
<label class="relative flex cursor-pointer rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-sm focus:outline-none ring-1 ring-primary/50">
<input checked="" class="mt-0.5 h-4 w-4 text-primary border-slate-300 focus:ring-primary" name="shipping-method" type="radio" value="standard"/>
<div class="ml-3 flex flex-1 flex-col">
<span class="block text-sm font-medium text-slate-900 dark:text-white">Standard International Shipping</span>
<span class="block text-sm text-slate-500">7-14 Business Days</span>
</div>
<span class="text-sm font-medium text-slate-900 dark:text-white">Free</span>
</label>
<label class="relative flex cursor-pointer rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-4 shadow-sm focus:outline-none hover:bg-slate-50 dark:hover:bg-slate-700/50">
<input class="mt-0.5 h-4 w-4 text-primary border-slate-300 focus:ring-primary" name="shipping-method" type="radio" value="express"/>
<div class="ml-3 flex flex-1 flex-col">
<span class="block text-sm font-medium text-slate-900 dark:text-white">Express DHL</span>
<span class="block text-sm text-slate-500">2-4 Business Days</span>
</div>
<span class="text-sm font-medium text-slate-900 dark:text-white">$15.00</span>
</label>
</div>
</section>
<!-- Submit Button -->
<div class="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-4 mt-8">
<a class="flex items-center justify-center text-primary text-sm font-medium hover:text-blue-700 transition-colors py-3" href="#">
<span class="material-symbols-outlined text-sm mr-1">chevron_left</span>
                        Return to cart
                    </a>
<button class="w-full sm:w-auto bg-primary hover:bg-blue-600 text-white font-semibold py-3.5 px-8 rounded-lg shadow-md transition-all transform active:scale-95 text-sm uppercase tracking-wide">
                        Continue to Shipping
                    </button>
</div>
<footer class="mt-16 border-t border-slate-200 dark:border-slate-800 pt-6">
<p class="text-xs text-slate-400 text-center">All rights reserved MyeongdongMart © 2023</p>
<div class="flex justify-center gap-4 mt-2 text-xs text-primary underline">
<a href="#">Refund policy</a>
<a href="#">Shipping policy</a>
<a href="#">Privacy policy</a>
<a href="#">Terms of service</a>
</div>
</footer>
</div>
<!-- RIGHT COLUMN: Order Summary -->
<div class="lg:col-span-5 bg-slate-50 dark:bg-slate-900/50 px-4 sm:px-8 py-8 lg:py-12 border-t lg:border-t-0 border-slate-200 dark:border-slate-800 lg:sticky lg:top-16 h-fit">
<!-- Product List -->
<div class="space-y-6 mb-8">
<!-- Item 1 -->
<div class="flex items-center gap-4">
<div class="relative h-20 w-20 flex-shrink-0 rounded-lg border border-slate-200 dark:border-slate-700 bg-white p-1">
<span class="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-slate-500 text-xs font-medium text-white shadow ring-2 ring-white dark:ring-slate-900">1</span>
<img alt="Glass bottle of snail mucin essence with water droplets" class="h-full w-full object-cover rounded-md" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBz1H3u3867B9HKCP2anbDZv3rA6uAp2GxaqRCX0Y83k3t2702I_98Fx3Ujc8yRPp5HE_JDJxTWZJTndeXJCfr_XQvWat59CD5wo9BI1owjEYUswfq8fX6lb6zwqIQB1lyudupj76IPFxsBJDmF_fot4NmAoOrSrqQXImB7s8uC1jNCs6Fo6PArtWKSy6uHi2l3xFCk-uzZBfLe3phQ0eYrc4On4qgaka0k2RFr_nvWHzjCQGaga8Pbb6tQ10FCoZQ0zIfBi7dLsw"/>
</div>
<div class="flex-1">
<h3 class="text-sm font-medium text-slate-900 dark:text-white">Advanced Snail 96 Mucin Power Essence</h3>
<p class="text-xs text-slate-500">100ml / Original</p>
</div>
<p class="text-sm font-medium text-slate-900 dark:text-white">$25.00</p>
</div>
<!-- Item 2 -->
<div class="flex items-center gap-4">
<div class="relative h-20 w-20 flex-shrink-0 rounded-lg border border-slate-200 dark:border-slate-700 bg-white p-1">
<span class="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-slate-500 text-xs font-medium text-white shadow ring-2 ring-white dark:ring-slate-900">2</span>
<img alt="Amber glass dropper bottle of ginseng serum on stone" class="h-full w-full object-cover rounded-md" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA91cGdqpapSHxqHXeNnsy3hxtGYoSkxNuYDgEszuzRVaBYlHMbIrmcM5BnTShzBHoL3l1i0J9aOKxUsDZDh8omkbr-l7w0EtSTA-w5DRPlZc9rS4fKqlVnbLCdjYOkV2wJItyTqzq-tGhcRHSP1nJjFnit8roTDtKQ9YFSeoz4dqGWq4mzcvW-oTMq9I8x8KJqdASsuCbQO3XptodJvaDMXLpbxmVLcmH28NZAWJ-dg99MD9Oo_pNtPvzFD4NeTZ5B8nnQDD9eFA"/>
</div>
<div class="flex-1">
<h3 class="text-sm font-medium text-slate-900 dark:text-white">Sulwhasoo Concentrated Ginseng Serum</h3>
<p class="text-xs text-slate-500">30ml / Travel Size</p>
</div>
<p class="text-sm font-medium text-slate-900 dark:text-white">$60.00</p>
</div>
</div>
<!-- Promo Code -->
<div class="flex gap-2 mb-8 border-b border-slate-200 dark:border-slate-700 pb-8">
<input class="flex-1 rounded-lg border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-sm focus:ring-primary focus:border-primary" placeholder="Discount code or gift card" type="text"/>
<button class="bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600 font-medium px-4 rounded-lg transition-colors text-sm">Apply</button>
</div>
<!-- Cost Breakdown -->
<div class="space-y-3 border-b border-slate-200 dark:border-slate-700 pb-6 mb-6 text-sm">
<div class="flex justify-between text-slate-600 dark:text-slate-400">
<span>Subtotal</span>
<span class="font-medium text-slate-900 dark:text-white">$85.00</span>
</div>
<div class="flex justify-between text-slate-600 dark:text-slate-400">
<span class="flex items-center gap-1">Shipping <span class="material-symbols-outlined text-xs cursor-help" title="Calculated at next step">help</span></span>
<span class="text-xs italic">Calculated at next step</span>
</div>
<div class="flex justify-between text-slate-600 dark:text-slate-400">
<span>Estimated Tax</span>
<span class="font-medium text-slate-900 dark:text-white">$7.50</span>
</div>
</div>
<!-- Total -->
<div class="flex justify-between items-center mb-8">
<span class="text-lg font-bold text-slate-900 dark:text-white">Total</span>
<div class="flex items-end gap-2">
<span class="text-xs text-slate-500 mb-1">USD</span>
<span class="text-2xl font-bold text-slate-900 dark:text-white">$92.50</span>
</div>
</div>
<!-- Trust Badges -->
<div class="grid grid-cols-4 gap-2 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
<!-- Using generic placeholders for payment icons to avoid external dependencies issues -->
<div aria-label="Visa" class="h-8 bg-white dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-600 flex items-center justify-center">
<span class="text-[10px] font-bold text-blue-800 tracking-tighter italic">VISA</span>
</div>
<div aria-label="Mastercard" class="h-8 bg-white dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-600 flex items-center justify-center">
<div class="flex -space-x-1">
<div class="w-3 h-3 rounded-full bg-red-500/80"></div>
<div class="w-3 h-3 rounded-full bg-yellow-500/80"></div>
</div>
</div>
<div aria-label="Amex" class="h-8 bg-white dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-600 flex items-center justify-center">
<span class="text-[8px] font-bold text-blue-500 tracking-tight">AMEX</span>
</div>
<div aria-label="Discover" class="h-8 bg-white dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-600 flex items-center justify-center">
<span class="text-[8px] font-bold text-orange-500 tracking-tight">DISCOVER</span>
</div>
</div>
<!-- Security Note -->
<div class="mt-6 flex items-start gap-3 bg-white dark:bg-slate-800 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
<span class="material-symbols-outlined text-green-600 text-lg mt-0.5">verified_user</span>
<p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                        Your payment information is processed securely. We do not store credit card details nor have access to your credit card information.
                    </p>
</div>
</div>
</div>
</main>
</body></html>

<!-- Login Page -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Login - MyeongdongMart</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&amp;family=Noto+Sans:wght@400;500;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#ee2b6c",
                        "background-light": "#f8f6f6",
                        "background-dark": "#221016",
                        "stone": {
                            50: '#fafaf9',
                            100: '#f5f5f4',
                            200: '#e7e5e4',
                            300: '#d6d3d1',
                            400: '#a8a29e',
                            500: '#78716c',
                            600: '#57534e',
                            700: '#44403c',
                            800: '#292524',
                            900: '#1c1917',
                        }
                    },
                    fontFamily: {
                        "display": ["Plus Jakarta Sans", "sans-serif"],
                        "body": ["Noto Sans", "sans-serif"]
                    },
                    borderRadius: {"DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px"},
                },
            },
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        /* Custom scrollbar hiding */
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
</head>
<body class="font-display bg-background-light dark:bg-background-dark text-stone-900 dark:text-stone-100 antialiased selection:bg-primary/20 selection:text-primary">
<div class="flex min-h-screen w-full flex-row overflow-hidden">
<!-- Left Panel: Visual & Brand Immersion -->
<div class="relative hidden lg:flex lg:w-1/2 xl:w-5/12 flex-col justify-between p-12 bg-stone-200">
<!-- Background Image -->
<div class="absolute inset-0 z-0">
<div class="h-full w-full bg-cover bg-center" data-alt="Minimalist skincare bottles on a natural beige stone surface with soft lighting" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCtzdpKaGmwPAfPFn7qZaA_gLTRKHqdFNEU_veLJqygyu-uijXf1F36ii1N2lPGBmYx6jBc6RGjiDXGiQuKZ8HW1e8Mnn5yDeJbWmtJLXvy003MLefXP1LNAq_WLHbUhWO3_VpnQ0HPOqQxVX5nUowHHEzdnsFIC7s_SRO81v-x-s6jUl8GdGxfoqmbCuVtSh9USsJkLTlWKO_DWHc8Yjy_VFy8CJCIxeEJCgFM8nSTrQCKm211o6rq23OeVa5KwpYjnyh-o2JLxw');">
</div>
<!-- Gradient Overlay for readability -->
<div class="absolute inset-0 bg-gradient-to-b from-stone-900/40 via-stone-800/20 to-stone-900/60 mix-blend-multiply"></div>
<div class="absolute inset-0 bg-[#2c1a1a]/20"></div>
</div>
<!-- Header Content (Left) -->
<div class="relative z-10 flex flex-col gap-8">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-white text-3xl">spa</span>
<span class="text-white font-bold text-2xl tracking-tight">MyeongdongMart</span>
</div>
<!-- Feature Badges -->
<div class="flex flex-col gap-4 mt-8">
<div class="flex items-center gap-3 text-white/90 backdrop-blur-sm bg-white/10 px-4 py-2 rounded-full w-fit border border-white/10">
<span class="material-symbols-outlined text-[20px]">auto_awesome</span>
<span class="text-sm font-medium">AI-Powered Skin Analysis</span>
</div>
<div class="flex items-center gap-3 text-white/90 backdrop-blur-sm bg-white/10 px-4 py-2 rounded-full w-fit border border-white/10">
<span class="material-symbols-outlined text-[20px]">local_shipping</span>
<span class="text-sm font-medium">Free Global Shipping over $50</span>
</div>
</div>
</div>
<!-- Review Carousel (Simplified Card) -->
<div class="relative z-10 mt-auto">
<div class="bg-white/15 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-xl">
<div class="flex gap-1 text-yellow-300 mb-3">
<span class="material-symbols-outlined text-[20px] fill-1">star</span>
<span class="material-symbols-outlined text-[20px] fill-1">star</span>
<span class="material-symbols-outlined text-[20px] fill-1">star</span>
<span class="material-symbols-outlined text-[20px] fill-1">star</span>
<span class="material-symbols-outlined text-[20px] fill-1">star</span>
</div>
<p class="text-white text-lg font-medium leading-relaxed mb-4">"The AI skin analysis found the exact toner I needed! My skin barrier has never felt this healthy."</p>
<div class="flex items-center gap-3">
<div class="h-10 w-10 rounded-full bg-cover bg-center border-2 border-white/30" data-alt="Portrait of a smiling young woman with clear skin" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCsP4G9XrX-Dfy4JK3-ihXjDXS0jlA-0M0gKuqCbXekAc_oW6qgtGW14D6ue-kV73OLCYtPhtq9tAsBbW8-Z-yDBnDYewugDonOcRsy884IH63RYU9yqPgkHcJn3-8A8U8jp68760eeTh0x53tf39vKieqZwxDVvcYenTq9hNV1QNf_FkFXOzW2qMdPsRFWeZXbOOlOUZBlMxNDzO_DhmSIGBTYwmSOSE1NYtsNyuvfX9ilLYaycjbo5pXckyfcLGVZBScmz5JJ-g');">
</div>
<div>
<p class="text-white font-semibold text-sm">Sarah J.</p>
<p class="text-white/70 text-xs">Verified Buyer • Seoul</p>
</div>
</div>
</div>
</div>
</div>
<!-- Right Panel: Login Form -->
<div class="flex w-full lg:w-1/2 xl:w-7/12 flex-col justify-center items-center p-6 md:p-12 lg:p-20 overflow-y-auto">
<div class="w-full max-w-[440px] flex flex-col gap-8 animate-fade-in-up">
<!-- Heading Group -->
<div class="flex flex-col gap-2 text-center lg:text-left">
<h1 class="text-stone-900 dark:text-white text-3xl md:text-4xl font-black leading-tight tracking-tight">
                        Welcome to <span class="whitespace-nowrap">MyeongdongMart</span>
</h1>
<p class="text-stone-500 dark:text-stone-400 text-base md:text-lg font-normal leading-relaxed">
                        Your personalized K-Beauty journey starts here.
                    </p>
</div>
<!-- Main Content Area -->
<div class="flex flex-col gap-6">
<!-- Google Button (Primary Social) -->
<button class="group relative flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-full border border-stone-200 bg-white py-3.5 px-5 text-stone-700 transition-all hover:bg-stone-50 hover:shadow-sm dark:bg-stone-800 dark:border-stone-700 dark:text-white dark:hover:bg-stone-700">
<div class="absolute inset-y-0 left-4 flex items-center">
<!-- Google Icon SVG -->
<svg class="h-5 w-5" height="24" viewbox="0 0 24 24" width="24" xmlns="http://www.w3.org/2000/svg">
<g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
<path d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.225 -9.429 56.472 -10.689 57.251 L -10.689 60.15 L -6.824 60.15 C -4.561 58.07 -3.264 55.009 -3.264 51.509 Z" fill="#4285F4"></path>
<path d="M -14.754 63.239 C -11.519 63.239 -8.804 62.157 -6.824 60.15 L -10.689 57.251 C -11.764 57.958 -13.139 58.389 -14.754 58.389 C -17.889 58.389 -20.534 56.264 -21.484 53.374 L -25.469 53.374 L -25.469 56.459 C -23.499 60.465 -19.414 63.239 -14.754 63.239 Z" fill="#34A853"></path>
<path d="M -21.484 53.374 C -21.734 52.624 -21.854 51.829 -21.854 51.014 C -21.854 50.199 -21.734 49.404 -21.484 48.654 L -21.484 45.569 L -25.469 45.569 C -26.269 47.169 -26.709 48.979 -26.709 51.014 C -26.709 53.049 -26.269 54.859 -25.469 56.459 L -21.484 53.374 Z" fill="#FBBC05"></path>
<path d="M -14.754 43.639 C -12.989 43.639 -11.414 44.249 -10.169 45.439 L -6.744 42.014 C -8.804 40.095 -11.519 38.989 -14.754 38.989 C -19.414 38.989 -23.499 41.764 -25.469 45.774 L -21.484 48.864 C -20.534 45.974 -17.889 43.639 -14.754 43.639 Z" fill="#EA4335"></path>
</g>
</svg>
</div>
<span class="text-base font-bold">Continue with Google</span>
</button>
<!-- Divider -->
<div class="relative flex py-2 items-center justify-center">
<div aria-hidden="true" class="absolute inset-0 flex items-center">
<div class="w-full border-t border-stone-200 dark:border-stone-700"></div>
</div>
<div class="relative bg-background-light dark:bg-background-dark px-4">
<span class="text-sm font-medium text-stone-400">or continue with email</span>
</div>
</div>
<!-- Email Form -->
<form class="flex flex-col gap-5">
<div class="space-y-4">
<!-- Email Input -->
<div class="relative">
<label class="sr-only" for="email">Email address</label>
<input class="peer block w-full rounded-full border-2 border-stone-200 bg-transparent px-5 py-3.5 text-stone-900 placeholder-transparent focus:border-primary focus:outline-none focus:ring-0 dark:border-stone-700 dark:text-white" id="email" name="email" placeholder="name@example.com" type="email"/>
<label class="pointer-events-none absolute left-5 -top-2.5 bg-background-light px-1 text-xs font-medium text-stone-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-stone-400 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-primary dark:bg-background-dark dark:text-stone-400 peer-focus:dark:text-primary" for="email">
                                    Email address
                                </label>
</div>
<!-- Password Input -->
<div class="relative">
<label class="sr-only" for="password">Password</label>
<input class="peer block w-full rounded-full border-2 border-stone-200 bg-transparent px-5 py-3.5 text-stone-900 placeholder-transparent focus:border-primary focus:outline-none focus:ring-0 dark:border-stone-700 dark:text-white" id="password" name="password" placeholder="Password" type="password"/>
<label class="pointer-events-none absolute left-5 -top-2.5 bg-background-light px-1 text-xs font-medium text-stone-500 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-stone-400 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-primary dark:bg-background-dark dark:text-stone-400 peer-focus:dark:text-primary" for="password">
                                    Password
                                </label>
</div>
</div>
<!-- Actions Row -->
<div class="flex items-center justify-between px-1">
<div class="flex items-center gap-2">
<input class="h-4 w-4 rounded border-stone-300 text-primary focus:ring-primary dark:border-stone-600 dark:bg-stone-800" id="remember" type="checkbox"/>
<label class="text-sm font-medium text-stone-600 dark:text-stone-400" for="remember">Remember me</label>
</div>
<a class="text-sm font-semibold text-primary hover:text-primary/80 hover:underline" href="#">Forgot password?</a>
</div>
<!-- Submit Button -->
<button class="mt-2 flex w-full items-center justify-center rounded-full bg-primary py-4 px-8 text-base font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90 hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 active:shadow-none" type="button">
                            Log In
                        </button>
</form>
<!-- Continue as Guest -->
<div class="mt-4 text-center">
<a class="inline-flex items-center gap-2 text-stone-500 hover:text-stone-900 font-medium transition-colors dark:text-stone-400 dark:hover:text-white" href="#">
<span>Continue as Guest</span>
<span class="material-symbols-outlined text-[18px]">arrow_forward</span>
</a>
</div>
</div>
<!-- Footer Terms -->
<div class="mt-4 text-center">
<p class="text-xs leading-relaxed text-stone-400 dark:text-stone-500">
                        By continuing, you agree to MyeongdongMart's 
                        <a class="underline hover:text-stone-600 dark:hover:text-stone-300" href="#">Terms of Service</a> and 
                        <a class="underline hover:text-stone-600 dark:hover:text-stone-300" href="#">Privacy Policy</a>.
                    </p>
</div>
</div>
</div>
</div>
</body></html>

<!-- Sign Up Page -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MyeongdongMart - Sign Up</title>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#2bdeee",
                        "background-light": "#F9F7F2", /* Modified to Warm Cream as requested */
                        "background-dark": "#1d1918", /* Dark brown-black for dark mode */
                        "text-main": "#2D2422",
                        "text-muted": "#796B65",
                        "warm-white": "#FFFFFF",
                        "warm-border": "#E6E2DA",
                    },
                    fontFamily: {
                        "display": ["Inter", "sans-serif"]
                    },
                    borderRadius: { "DEFAULT": "1rem", "lg": "2rem", "xl": "3rem", "full": "9999px" },
                },
            },
        }
    </script>
<style>
        body {
            font-family: 'Inter', sans-serif;
        }
        /* Custom scrollbar for clean look */
        ::-webkit-scrollbar {
            width: 8px;
        }
        ::-webkit-scrollbar-track {
            background: #F9F7F2;
        }
        ::-webkit-scrollbar-thumb {
            background: #E6E2DA;
            border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #D1CCC0;
        }
    </style>
</head>
<body class="bg-background-light text-text-main antialiased selection:bg-primary selection:text-text-main">
<!-- Navigation -->
<nav class="sticky top-0 z-50 w-full border-b border-warm-border bg-background-light/95 backdrop-blur-sm">
<div class="px-6 lg:px-12 py-4 flex items-center justify-between max-w-[1440px] mx-auto">
<div class="flex items-center gap-3 text-text-main">
<div class="size-8 flex items-center justify-center bg-text-main text-primary rounded-full">
<span class="material-symbols-outlined text-[20px]">spa</span>
</div>
<h2 class="text-text-main text-lg font-bold tracking-tight">MyeongdongMart</h2>
</div>
<div class="flex items-center gap-4 sm:gap-6">
<span class="hidden sm:inline text-text-muted text-sm font-medium">Already a member?</span>
<a class="text-text-main text-sm font-bold hover:text-primary transition-colors" href="#">Sign In</a>
</div>
</div>
</nav>
<main class="min-h-screen flex flex-col items-center">
<!-- Split Hero Section -->
<div class="w-full max-w-[1440px] flex flex-col lg:flex-row min-h-[calc(100vh-80px)]">
<!-- Left Column: Visual & Value Prop -->
<div class="w-full lg:w-1/2 p-4 lg:p-6 lg:pr-0 flex flex-col">
<div class="relative h-64 lg:h-full w-full rounded-2xl lg:rounded-3xl overflow-hidden group">
<!-- Background Image -->
<div class="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="Minimalist skincare bottle with soft shadows on beige background" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuBhYN-NwKy2Vdvl5qAvTIE80nwIgPo-nBLZDOU7yCIfjyXP8z0U_22b1CVSG2D_OVlaLqmUTK0F3A9CIu7yywYvJSC1Iit5LlDLarOEl2PKwOSOYz2Khesoxzgb-jwbIo1bevyZA6FOpo-4JB0A4nKGsBzjgb0GCXO3m_zuLjdFVf1GyNfzpZudevDaK9yr-zEx0-FK0eQ-hzbhK019bjG0D_3AG-XfpmseOwcm2s5Qjncr8OfLi114xayj11JVgJCE9pj6eE3l1A');">
</div>
<!-- Overlay Gradient -->
<div class="absolute inset-0 bg-gradient-to-t from-text-main/80 via-text-main/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-transparent"></div>
<div class="absolute bottom-0 left-0 p-8 lg:p-12 text-white lg:text-text-main lg:relative lg:h-full lg:flex lg:flex-col lg:justify-center lg:bg-background-light/0 lg:bg-none">
<div class="hidden lg:block absolute inset-0 bg-black/30 lg:hidden"></div> <!-- Mobile scrim -->
<div class="relative z-10 lg:bg-white/80 lg:backdrop-blur-md lg:p-10 lg:rounded-3xl lg:shadow-sm lg:max-w-md lg:mx-auto">
<div class="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 backdrop-blur-sm">
<span class="material-symbols-outlined text-sm text-text-main" style="font-size: 16px;">auto_awesome</span>
<span class="text-xs font-bold uppercase tracking-wider text-text-main">AI-Powered Analysis</span>
</div>
<h1 class="text-3xl lg:text-5xl font-display font-black leading-tight tracking-tight mb-4 text-white lg:text-text-main">
                                Unlock Your <br/>
<span class="text-primary italic">Best Skin</span>
</h1>
<p class="text-white/90 lg:text-text-muted text-base lg:text-lg font-normal leading-relaxed mb-6">
                                Join MyeongdongMart for personalized K-Beauty curation. We analyze over 50 skin factors to find your perfect match.
                            </p>
<!-- Testimonial Pill -->
<div class="hidden lg:flex items-center gap-3 mt-4">
<div class="flex -space-x-2">
<img alt="User portrait" class="w-8 h-8 rounded-full border-2 border-white object-cover" data-alt="Portrait of a woman" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZ44jVR3uy9lbIC_FT7V538PBHT3yls_RP02djkfVTkb2uBgmOL7xNs_fdOpwMbPNfEeCCaWlyIxhfFsY4C9kkMnbW75oZWJFt25CmU7zPIgkpd6h1uMdrdhBTyQg65iwiVPc_g3Lnb-zUDfjQoUiOo3cfpPWrECxZPueDjOvyT_xDC68glsFmD3bqIm4f9nvYzACDNwQrH0X1uk4sGYTbtbNTwYViXGbmo_idcFehu6MWcZ9OsOl14sQE5LdIYGOVMzbXR1mnZw"/>
<img alt="User portrait" class="w-8 h-8 rounded-full border-2 border-white object-cover" data-alt="Portrait of a woman" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAo5I1KDzYkmaIVO3NeW0JaQ2qlgNapCZH5QXmYJuhCyYwxLA6CmX2fSQoxMQRfHrI-k80vAfrjAsNYw865kIkklT535bQhSwAFFcrBXBTGjlNgv4u2ppj9mkVoTpnHCk2s38Z7b2lBP50VcYPolAkJUza6s1fX4aCoTbu_uHt_o2JUnR4zyvVyTHXWczA9YKuMYK-YIugIqCI4Qtv__l3oQyfrhF8ZrxPgo28ZNopIkwgOMjPsfw6FRXlBnjTlNicpmyFJVfiEXQ"/>
<img alt="User portrait" class="w-8 h-8 rounded-full border-2 border-white object-cover" data-alt="Portrait of a man" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtV4X07IQ82iJJjYYoEUE1WLKj0FUA-MAGlwfOYtG_IqMqPeko5p2cDUnJqFeI4AtWGTmDYqIbYrvAU2mRapkT-d0F_kqd0JxLfQd5P7_743CU96TryEBnE0sCyRycBlZul_HS6lUnG0HOVLRVqjdaeI2Tmj6z59eetcyHLT04YwaRNVBjAjzL3Rcgx6982sjeeyKwA3thJraJzS56LZvJ3apNQl5nKm66RgxP5GanqYWyULoG_4r7ZEEOG9TVmNZAV1XVmbtzOw"/>
</div>
<p class="text-sm font-medium text-text-muted">Trusted by 10k+ beauty lovers</p>
</div>
</div>
</div>
</div>
</div>
<!-- Right Column: Form -->
<div class="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 bg-background-light">
<div class="w-full max-w-md flex flex-col gap-8">
<div class="flex flex-col gap-2">
<h2 class="text-3xl font-bold text-text-main tracking-tight">Create Account</h2>
<p class="text-text-muted">Start your journey to glass skin today.</p>
</div>
<!-- Social Auth -->
<div class="grid grid-cols-2 gap-4">
<button class="flex items-center justify-center gap-2 h-12 rounded-full border border-warm-border bg-white hover:bg-gray-50 transition-colors text-text-main font-semibold text-sm">
<img alt="Google Logo" class="w-5 h-5" data-alt="Google G logo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKaYsIHOPTtbvvAAffAHNpZroyGK8ji-kUrxvoDqOqsul53xX6OO1IOLVJ3qIZDnnOTLK3NrCUAmOcvnfvRBO_RaVt4_rvn9ClVR9OKKEAFbgIhfOBp1ZNwCBN3WUj432uUD0Hd4g8qtvE-j3p0GBWmt107BYNM2rD1x_cEghqu6pqyBBZUgxscNiXr8W7t1XyDqQJHKmToi1XM55TuQrUZ5p3vZO3VxTVdrqtoDm7DxZ7Bhqd9cbImsrxJ9GUgWpb9Rs53buhlA"/>
                            Google
                        </button>
<button class="flex items-center justify-center gap-2 h-12 rounded-full border border-warm-border bg-white hover:bg-gray-50 transition-colors text-text-main font-semibold text-sm">
<span class="material-symbols-outlined text-[22px]">ios</span>
                            Apple
                        </button>
</div>
<div class="relative flex py-2 items-center">
<div class="flex-grow border-t border-warm-border"></div>
<span class="flex-shrink-0 mx-4 text-text-muted text-xs uppercase tracking-widest font-medium">Or with email</span>
<div class="flex-grow border-t border-warm-border"></div>
</div>
<!-- Form -->
<form class="flex flex-col gap-5">
<!-- Name Field -->
<div class="flex flex-col gap-1.5">
<label class="text-sm font-medium text-text-main ml-2">Full Name</label>
<div class="relative">
<input class="w-full h-12 pl-5 pr-4 bg-white border border-warm-border rounded-full text-text-main placeholder-text-muted/60 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm shadow-sm hover:border-text-muted/40" placeholder="e.g. Ji-Soo Kim" type="text"/>
</div>
</div>
<!-- Email Field -->
<div class="flex flex-col gap-1.5">
<label class="text-sm font-medium text-text-main ml-2">Email Address</label>
<div class="relative">
<input class="w-full h-12 pl-5 pr-4 bg-white border border-warm-border rounded-full text-text-main placeholder-text-muted/60 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm shadow-sm hover:border-text-muted/40" placeholder="hello@example.com" type="email"/>
<span class="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-text-muted text-[18px]">mail</span>
</div>
</div>
<!-- Password Field -->
<div class="flex flex-col gap-1.5">
<label class="text-sm font-medium text-text-main ml-2">Password</label>
<div class="relative">
<input class="w-full h-12 pl-5 pr-10 bg-white border border-warm-border rounded-full text-text-main placeholder-text-muted/60 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-sm shadow-sm hover:border-text-muted/40" placeholder="Create a strong password" type="password"/>
<button class="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-main" type="button">
<span class="material-symbols-outlined text-[20px]">visibility_off</span>
</button>
</div>
<!-- Strength Meter -->
<div class="flex items-center gap-2 mt-1 px-2">
<div class="flex-1 h-1.5 bg-warm-border rounded-full overflow-hidden">
<div class="h-full w-1/3 bg-primary rounded-full"></div>
</div>
<span class="text-xs font-medium text-text-muted">Weak</span>
</div>
</div>
<!-- Checkboxes -->
<div class="flex flex-col gap-3 mt-1">
<label class="flex items-start gap-3 cursor-pointer group">
<div class="relative flex items-center">
<input class="peer h-5 w-5 cursor-pointer appearance-none rounded border border-warm-border bg-white checked:border-primary checked:bg-primary transition-all" type="checkbox"/>
<span class="material-symbols-outlined absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[16px] text-text-main opacity-0 peer-checked:opacity-100 pointer-events-none">check</span>
</div>
<span class="text-sm text-text-muted group-hover:text-text-main transition-colors leading-tight pt-0.5">
                                    I agree to the <a class="text-text-main underline decoration-primary/50 hover:decoration-primary" href="#">Terms of Service</a> and <a class="text-text-main underline decoration-primary/50 hover:decoration-primary" href="#">Privacy Policy</a>.
                                </span>
</label>
<label class="flex items-start gap-3 cursor-pointer group">
<div class="relative flex items-center">
<input checked="" class="peer h-5 w-5 cursor-pointer appearance-none rounded border border-warm-border bg-white checked:border-primary checked:bg-primary transition-all" type="checkbox"/>
<span class="material-symbols-outlined absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[16px] text-text-main opacity-0 peer-checked:opacity-100 pointer-events-none">check</span>
</div>
<span class="text-sm text-text-muted group-hover:text-text-main transition-colors leading-tight pt-0.5">
                                    Send me K-Beauty trends &amp; exclusive offers.
                                </span>
</label>
</div>
<!-- Submit -->
<button class="mt-4 w-full h-12 bg-primary hover:bg-[#25cddc] text-text-main font-bold rounded-full shadow-lg shadow-primary/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 text-base" type="submit">
                            Create Account
                        </button>
</form>
<div class="flex items-center justify-center gap-2 text-text-muted text-xs">
<span class="material-symbols-outlined text-[14px]">lock</span>
<span>Secure SSL Encryption</span>
</div>
</div>
</div>
</div>
<!-- Onboarding Preview / Context Section -->
<section class="w-full bg-[#f4f2eb] border-t border-warm-border py-20 px-6">
<div class="max-w-[1000px] mx-auto">
<div class="text-center mb-16">
<span class="text-primary font-bold tracking-wider text-xs uppercase mb-2 block">How it works</span>
<h3 class="text-3xl lg:text-4xl font-display font-bold text-text-main mb-4">Personalization in 3 Steps</h3>
<p class="text-text-muted max-w-lg mx-auto">After signing up, you'll complete a quick profile so our AI can curate a regimen just for you.</p>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-8">
<!-- Step 1 Card: Skin Type -->
<div class="bg-white p-8 rounded-[2rem] shadow-sm border border-warm-border/50 relative overflow-hidden group hover:shadow-md transition-all">
<div class="absolute -top-10 -right-10 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors"></div>
<div class="flex items-center gap-3 mb-6">
<div class="w-8 h-8 rounded-full bg-text-main text-white flex items-center justify-center text-sm font-bold">1</div>
<h4 class="font-bold text-text-main">Skin Type</h4>
</div>
<div class="space-y-3">
<div class="flex items-center justify-between p-3 rounded-2xl border border-primary bg-primary/5 cursor-pointer">
<span class="text-sm font-medium text-text-main">Combination</span>
<span class="material-symbols-outlined text-primary text-[20px]">check_circle</span>
</div>
<div class="flex items-center justify-between p-3 rounded-2xl border border-warm-border bg-background-light opacity-60">
<span class="text-sm font-medium text-text-muted">Dry</span>
<div class="w-5 h-5 rounded-full border border-warm-border"></div>
</div>
<div class="flex items-center justify-between p-3 rounded-2xl border border-warm-border bg-background-light opacity-60">
<span class="text-sm font-medium text-text-muted">Oily</span>
<div class="w-5 h-5 rounded-full border border-warm-border"></div>
</div>
</div>
</div>
<!-- Step 2 Card: Concerns -->
<div class="bg-white p-8 rounded-[2rem] shadow-sm border border-warm-border/50 relative overflow-hidden group hover:shadow-md transition-all">
<div class="absolute -top-10 -right-10 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors"></div>
<div class="flex items-center gap-3 mb-6">
<div class="w-8 h-8 rounded-full bg-warm-border text-text-main flex items-center justify-center text-sm font-bold">2</div>
<h4 class="font-bold text-text-main">Concerns</h4>
</div>
<div class="flex flex-wrap gap-2">
<span class="px-4 py-2 rounded-full text-xs font-bold bg-text-main text-white shadow-sm cursor-pointer">Acne</span>
<span class="px-4 py-2 rounded-full text-xs font-medium bg-background-light border border-warm-border text-text-muted hover:border-text-muted cursor-pointer transition-colors">Wrinkles</span>
<span class="px-4 py-2 rounded-full text-xs font-bold bg-text-main text-white shadow-sm cursor-pointer">Redness</span>
<span class="px-4 py-2 rounded-full text-xs font-medium bg-background-light border border-warm-border text-text-muted hover:border-text-muted cursor-pointer transition-colors">Dullness</span>
<span class="px-4 py-2 rounded-full text-xs font-medium bg-background-light border border-warm-border text-text-muted hover:border-text-muted cursor-pointer transition-colors">Pores</span>
</div>
</div>
<!-- Step 3 Card: AI Analysis -->
<div class="bg-text-main p-8 rounded-[2rem] shadow-lg border border-text-main relative overflow-hidden text-white flex flex-col justify-between">
<div class="flex items-center gap-3 mb-6 relative z-10">
<div class="w-8 h-8 rounded-full bg-white/20 text-white flex items-center justify-center text-sm font-bold backdrop-blur-md">3</div>
<h4 class="font-bold text-white">AI Analysis</h4>
</div>
<div class="relative z-10 flex flex-col items-center justify-center py-4">
<div class="relative w-16 h-16 mb-4">
<div class="absolute inset-0 rounded-full border-4 border-white/10"></div>
<div class="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
<span class="material-symbols-outlined absolute inset-0 flex items-center justify-center text-primary animate-pulse" style="font-size: 28px;">auto_awesome</span>
</div>
<p class="text-sm font-medium text-white/90">Curating your routine...</p>
</div>
<!-- Decorative bg -->
<div class="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent"></div>
</div>
</div>
</div>
</section>
</main>
<footer class="bg-white border-t border-warm-border py-8">
<div class="max-w-[1440px] mx-auto px-6 text-center text-text-muted text-sm">
<p>© 2024 MyeongdongMart. All rights reserved.</p>
</div>
</footer>
</body></html>

<!-- My Page -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MyeongdongMart - My Page</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#2b7cee",
                        "background-light": "#F9F7F2", 
                        "background-dark": "#101822",
                        "text-main": "#3E332B", 
                        "text-muted": "#8C8177",
                        "border-warm": "#E6E2D6",
                        "surface-white": "#FFFFFF",
                        "surface-hover": "#F2EFE9",
                    },
                    fontFamily: {
                        "display": ["Inter", "sans-serif"]
                    },
                    borderRadius: { "DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px" },
                },
            },
        }
    </script>
<style>
        body { font-family: 'Inter', sans-serif; }
        .material-symbols-outlined { font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
        .material-symbols-outlined.filled { font-variation-settings: 'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24; }
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark text-text-main min-h-screen flex flex-col font-display selection:bg-primary/20">
<!-- Top Navigation -->
<header class="sticky top-0 z-50 bg-surface-white/90 backdrop-blur-md border-b border-border-warm w-full">
<div class="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
<div class="flex items-center justify-between h-16 gap-8">
<!-- Logo -->
<div class="flex items-center gap-2 cursor-pointer flex-shrink-0">
<span class="material-symbols-outlined text-primary text-3xl filled">spa</span>
<h1 class="text-text-main text-lg font-bold tracking-tight">MyeongdongMart</h1>
</div>
<!-- Nav Links (Hidden on mobile) -->
<nav class="hidden md:flex items-center gap-8">
<a class="text-text-main text-sm font-medium hover:text-primary transition-colors" href="#">Shop</a>
<a class="text-text-main text-sm font-medium hover:text-primary transition-colors" href="#">Best Sellers</a>
<a class="text-text-main text-sm font-medium hover:text-primary transition-colors" href="#">K-Beauty Trends</a>
<a class="text-text-main text-sm font-medium hover:text-primary transition-colors" href="#">About Us</a>
</nav>
<!-- Right Actions -->
<div class="flex items-center gap-4 flex-1 justify-end md:flex-none">
<!-- Search -->
<div class="hidden sm:flex relative w-full max-w-[240px]">
<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
<span class="material-symbols-outlined text-text-muted text-[20px]">search</span>
</div>
<input class="block w-full pl-10 pr-3 py-2 border-none rounded-lg bg-surface-hover text-sm placeholder-text-muted focus:ring-1 focus:ring-primary focus:bg-white transition-all" placeholder="Search products..." type="text"/>
</div>
<!-- Cart -->
<button class="relative p-2 text-text-main hover:bg-surface-hover rounded-full transition-colors">
<span class="material-symbols-outlined">shopping_bag</span>
<span class="absolute top-1 right-1 flex h-2 w-2">
<span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
<span class="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
</span>
</button>
<!-- Avatar -->
<div class="h-9 w-9 rounded-full bg-cover bg-center border border-border-warm cursor-pointer" data-alt="User profile picture thumbnail" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuDHD9JFTE97h6mHCupiN2AKfIy5emUicVh5e798x68zoYDwGvBVd5cNXjdgo4eI4oqH424RF763lJPKdlCmIfTnkJDwKeei52BIMePdgaDRWzRwajeuKz-sgoSduglh6g-Bb-BfnEy4OZMf-fhxZjX4bbU3qv9tqNIOdTvnHNWFoOpXzcU33uERADsFT34q1jl6Xht_AWg84rdlyuQ1uJ8FnFuX51iiRkXdE1poaOFcq1RIqrBLCuawIBM-sOGFh6n-Nb021kOuGg");'></div>
</div>
</div>
</div>
</header>
<!-- Main Layout Container -->
<div class="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-grow">
<div class="flex flex-col lg:flex-row gap-8">
<!-- Left Sidebar Navigation -->
<aside class="w-full lg:w-64 flex-shrink-0 lg:sticky lg:top-24 h-fit">
<div class="bg-surface-white rounded-xl shadow-sm border border-border-warm overflow-hidden">
<!-- Mini Profile in Sidebar -->
<div class="p-6 border-b border-border-warm flex flex-col items-center text-center bg-[#FCFAF8]">
<div class="h-20 w-20 rounded-full bg-cover bg-center mb-3 shadow-inner" data-alt="User profile picture enlarged" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuCzpsNnUu2BK9F3g9gRlzy7-mu7hi4HMilmH3hwcQkW5Bz4dbYX0kPudH9ZiXCXAornAI6oiEnwssEE01C_Z89QvfewbDhpjwLbLiru6Sdr_3Pjf-y_TNSl80MM8rsAUSSAfUbuvgz-np7CC1nvNACRDlFlOTJHpWGqqb9U_CEEwJ9N0PRZh5f1ouIKKmamS6vIuYg_nw2T27auivxjdl8hN92glizOA0jNfsuyfWQOHeU3vJraVsfEY1Y5weCgBzbY_yWp_sgxjA");'></div>
<h2 class="text-text-main font-semibold text-base">Ji-u Kim</h2>
<p class="text-text-muted text-xs">jiu.kim@example.com</p>
<div class="mt-3 inline-flex items-center px-2 py-1 bg-primary/10 rounded text-primary text-[10px] font-bold tracking-wider uppercase">
                            VIP Member
                        </div>
</div>
<!-- Navigation Menu -->
<nav class="p-3 flex flex-col gap-1">
<a class="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary/5 text-primary font-medium transition-colors" href="#">
<span class="material-symbols-outlined filled">person</span>
<span class="text-sm">Profile</span>
</a>
<a class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-main hover:bg-surface-hover transition-colors group" href="#">
<span class="material-symbols-outlined text-text-muted group-hover:text-text-main transition-colors">package_2</span>
<span class="text-sm font-medium">Orders</span>
</a>
<a class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-main hover:bg-surface-hover transition-colors group" href="#">
<span class="material-symbols-outlined text-text-muted group-hover:text-text-main transition-colors">chat_bubble</span>
<span class="text-sm font-medium">Chat History</span>
</a>
<a class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-main hover:bg-surface-hover transition-colors group" href="#">
<span class="material-symbols-outlined text-text-muted group-hover:text-text-main transition-colors">favorite</span>
<span class="text-sm font-medium">Wishlist</span>
</a>
<a class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-main hover:bg-surface-hover transition-colors group" href="#">
<span class="material-symbols-outlined text-text-muted group-hover:text-text-main transition-colors">location_on</span>
<span class="text-sm font-medium">Addresses</span>
</a>
<a class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-main hover:bg-surface-hover transition-colors group" href="#">
<span class="material-symbols-outlined text-text-muted group-hover:text-text-main transition-colors">settings</span>
<span class="text-sm font-medium">Settings</span>
</a>
</nav>
<div class="p-3 mt-2 border-t border-border-warm">
<a class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-text-muted hover:text-red-500 hover:bg-red-50 transition-colors" href="#">
<span class="material-symbols-outlined">logout</span>
<span class="text-sm font-medium">Sign Out</span>
</a>
</div>
</div>
</aside>
<!-- Main Content Area -->
<main class="flex-1 min-w-0 space-y-8">
<!-- Welcome & Profile Header -->
<div class="bg-surface-white rounded-xl p-6 shadow-sm border border-border-warm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
<div>
<h1 class="text-2xl font-bold text-text-main mb-1">Hello, Ji-u</h1>
<p class="text-text-muted">Welcome back to your personalized K-Beauty journey.</p>
</div>
<button class="flex items-center justify-center gap-2 px-5 py-2.5 border border-border-warm rounded-lg text-text-main text-sm font-medium hover:bg-surface-hover transition-colors w-full md:w-auto bg-transparent">
<span class="material-symbols-outlined text-[18px]">edit</span>
                        Edit Profile
                    </button>
</div>
<!-- Dashboard Grid -->
<div class="grid grid-cols-1 xl:grid-cols-3 gap-8">
<!-- Left Column (Skin Profile & Orders) -->
<div class="xl:col-span-2 space-y-8">
<!-- Skin Profile Section -->
<section class="bg-surface-white rounded-xl shadow-sm border border-border-warm overflow-hidden">
<div class="px-6 py-4 border-b border-border-warm flex justify-between items-center bg-[#FCFAF8]">
<h3 class="text-text-main font-semibold flex items-center gap-2">
<span class="material-symbols-outlined text-primary text-[20px]">face</span>
                                    Skin Profile
                                </h3>
<button class="text-primary text-xs font-semibold hover:underline">UPDATE</button>
</div>
<div class="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
<div>
<p class="text-xs uppercase tracking-wider text-text-muted mb-1">Skin Type</p>
<p class="text-text-main font-medium">Combination / Sensitive</p>
</div>
<div>
<p class="text-xs uppercase tracking-wider text-text-muted mb-1">Main Concerns</p>
<div class="flex flex-wrap gap-2">
<span class="inline-flex items-center px-2 py-1 rounded bg-background-light border border-border-warm text-xs text-text-main">Dehydration</span>
<span class="inline-flex items-center px-2 py-1 rounded bg-background-light border border-border-warm text-xs text-text-main">Redness</span>
</div>
</div>
<div>
<p class="text-xs uppercase tracking-wider text-text-muted mb-1">Skin Tone</p>
<p class="text-text-main font-medium">Fair / Cool Undertone</p>
</div>
<div>
<p class="text-xs uppercase tracking-wider text-text-muted mb-1">Favorite Ingredients</p>
<p class="text-text-main font-medium truncate">Centella Asiatica, Hyaluronic Acid</p>
</div>
</div>
</section>
<!-- Recent Orders -->
<section>
<div class="flex items-center justify-between mb-4">
<h3 class="text-lg font-bold text-text-main">Recent Orders</h3>
<a class="text-sm text-primary font-medium hover:underline" href="#">View All</a>
</div>
<!-- Order Card -->
<div class="bg-surface-white rounded-xl shadow-sm border border-border-warm p-5 flex flex-col md:flex-row gap-5 hover:shadow-md transition-shadow">
<div class="w-full md:w-32 aspect-square rounded-lg bg-cover bg-center flex-shrink-0" data-alt="Bottle of serum on a minimalist background" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuAfmXkVgroai7KEGuGiKMGXW0mwUDcIMksgEe7PC9kN1XHmpTm9OA-fav2nvDXUK8UPKj0pC8zKuIjkQFwgHaansL8b3GpEhWn_tOBmdYRVHpOrZ_OUtmLj7ggagKlXl7ms9fhztM38WKSuxea8HU3KdIl8N9URx69oi-ZI6b1HZx7UiPAEqKFP0_hddVR7Usk4AWm4F0Zj36YPcvGA0BI3VKk2ItOagtcwO4iQso1tdTLlhWGHq9FFYXaUYCXS6JtKEI4jF7Z8yg");'></div>
<div class="flex-1 flex flex-col justify-between">
<div>
<div class="flex justify-between items-start mb-1">
<h4 class="font-bold text-text-main">Order #KR-8821</h4>
<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                Shipped
                                            </span>
</div>
<p class="text-text-muted text-sm mb-3">Placed on Oct 20, 2023</p>
<p class="text-text-main text-sm line-clamp-1">Innisfree Green Tea Seed Serum (x2), Laneige Lip Sleeping Mask (x1)</p>
</div>
<div class="mt-4 flex flex-wrap gap-3">
<button class="flex items-center gap-1.5 text-xs font-bold text-text-main bg-surface-hover px-3 py-2 rounded hover:bg-[#EAE6DF] transition-colors">
<span class="material-symbols-outlined text-[16px]">local_shipping</span>
                                            Track Order
                                        </button>
<button class="flex items-center gap-1.5 text-xs font-bold text-primary px-3 py-2 rounded hover:bg-primary/5 transition-colors">
                                            View Details
                                        </button>
</div>
</div>
</div>
</section>
<!-- Wishlist Preview -->
<section>
<div class="flex items-center justify-between mb-4">
<h3 class="text-lg font-bold text-text-main">My Wishlist</h3>
<a class="text-sm text-primary font-medium hover:underline" href="#">See All (12)</a>
</div>
<div class="grid grid-cols-2 sm:grid-cols-3 gap-4">
<!-- Wishlist Item 1 -->
<div class="group relative bg-surface-white border border-border-warm rounded-lg p-3 hover:shadow-md transition-all">
<div class="absolute top-2 right-2 z-10 cursor-pointer text-gray-300 hover:text-red-400">
<span class="material-symbols-outlined filled text-[20px]">favorite</span>
</div>
<div class="aspect-[4/5] bg-gray-100 rounded mb-3 bg-cover bg-center group-hover:scale-[1.02] transition-transform duration-300" data-alt="Minimalist packaging of facial toner" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuC58KCtuZcWAYb6lFRQj9n_OZjW0Tw4biQyw58tthUXrCEn_uTTfQBQ2xGvHnF3bh1BIplEeLlSIYOUx6g07dD92OO4IWv5Lnv993Im0K9uVl8xSWpskNcsf0dCA2o2gnZHy9xw3jkObTZ4GFdmwNXwV-Dc6DIknYfEGIW2o3h_AvE55c9sPf6n9im8BvXS8vQEha5kKNghrGj21KuGlz7XdfTWrLZ3pWWnSahuYzIdHVfavaMPWL2tlpokPeCTv_R7Vz5DQKJERw");'></div>
<h4 class="text-text-main text-sm font-medium line-clamp-1">Mugwort Essence</h4>
<p class="text-text-muted text-xs mb-3">Calming &amp; Soothing</p>
<div class="flex items-center justify-between mt-auto">
<span class="text-text-main font-bold text-sm">$32.00</span>
<button class="h-8 w-8 flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors">
<span class="material-symbols-outlined text-[18px]">add_shopping_cart</span>
</button>
</div>
</div>
<!-- Wishlist Item 2 -->
<div class="group relative bg-surface-white border border-border-warm rounded-lg p-3 hover:shadow-md transition-all">
<div class="absolute top-2 right-2 z-10 cursor-pointer text-gray-300 hover:text-red-400">
<span class="material-symbols-outlined filled text-[20px]">favorite</span>
</div>
<div class="aspect-[4/5] bg-gray-100 rounded mb-3 bg-cover bg-center group-hover:scale-[1.02] transition-transform duration-300" data-alt="Jar of face cream with spatula" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuBS3BGw7jiVnMqU6Ed1aLoQfHm0V4se_ZSmbBZXKXPfM7XCsQBisbq8E5p4SMCdkQHP1OvuieMm8A9r_LbamSSG51Yc3oFlpbxLkWsZnmEMlauFBmOqrit9wDADn5LZjmr47vpQIG0UVQX3JQdjCWwiOyfIOtcWwyd4c4NE9UdtCD0winT46rpe89JfMmDf2sIQtgCGlVpBRS8lEMF9Vsn8h6exKp4Qs_-0PO_7-pFypABgfAEbkVflMvxjvA9keimZgKLc9Y1zgg");'></div>
<h4 class="text-text-main text-sm font-medium line-clamp-1">Dynasty Cream</h4>
<p class="text-text-muted text-xs mb-3">Anti-aging</p>
<div class="flex items-center justify-between mt-auto">
<span class="text-text-main font-bold text-sm">$24.50</span>
<button class="h-8 w-8 flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors">
<span class="material-symbols-outlined text-[18px]">add_shopping_cart</span>
</button>
</div>
</div>
<!-- Wishlist Item 3 (Hidden on mobile if needed, but 3 cols is fine) -->
<div class="group relative bg-surface-white border border-border-warm rounded-lg p-3 hover:shadow-md transition-all hidden sm:block">
<div class="absolute top-2 right-2 z-10 cursor-pointer text-gray-300 hover:text-red-400">
<span class="material-symbols-outlined filled text-[20px]">favorite</span>
</div>
<div class="aspect-[4/5] bg-gray-100 rounded mb-3 bg-cover bg-center group-hover:scale-[1.02] transition-transform duration-300" data-alt="Sunscreen tube on sand" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuCUcoOddSAUqKZu0CNYiqEEAKl_ZbDyaM61Xzmbmk4bD80FXahHg6hHgQ3nyqutJ1tW8kXLfcYHo9z_MjS4ejtsQxRBQzG3c4gu1TDedNVTWbZAAilp9WFn1wdd2NeTAnOCnhqhDSoDl88T0j7y7b-EHBhh2LL0LyTSuv-67U7nuFToUwbmhkseqLGZYscEWbSS5TcJMrxs585hUh_hw1lz_pNukUxPBSioOdSwjlh-qa5-ek-pUM7sAGoEpV9KM9WvdxBEGypZFA");'></div>
<h4 class="text-text-main text-sm font-medium line-clamp-1">Birch Juice Sunscreen</h4>
<p class="text-text-muted text-xs mb-3">SPF 50+ PA++++</p>
<div class="flex items-center justify-between mt-auto">
<span class="text-text-main font-bold text-sm">$19.00</span>
<button class="h-8 w-8 flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors">
<span class="material-symbols-outlined text-[18px]">add_shopping_cart</span>
</button>
</div>
</div>
</div>
</section>
</div>
<!-- Right Column (Chat & Address) -->
<div class="space-y-8">
<!-- AI Chat Widget -->
<section class="bg-surface-white rounded-xl shadow-sm border border-border-warm flex flex-col h-fit">
<div class="p-4 border-b border-border-warm bg-[#FCFAF8] flex justify-between items-center">
<h3 class="text-text-main font-semibold flex items-center gap-2">
<span class="material-symbols-outlined text-primary">smart_toy</span>
                                    AI Consultant
                                </h3>
</div>
<div class="p-4 flex flex-col gap-4">
<div class="bg-blue-50/50 p-3 rounded-lg border border-blue-100">
<div class="flex items-center gap-2 mb-2">
<div class="h-6 w-6 rounded-full bg-primary flex items-center justify-center text-white text-[10px]">AI</div>
<span class="text-xs text-text-muted">Today, 10:30 AM</span>
</div>
<p class="text-sm text-text-main leading-relaxed">Based on your recent concern about redness, I recommend trying products with Mugwort or Cica. Here are some top picks!</p>
</div>
<button class="w-full py-2.5 rounded-lg border border-primary text-primary hover:bg-primary hover:text-white transition-all text-sm font-medium flex items-center justify-center gap-2">
<span class="material-symbols-outlined text-[18px]">chat</span>
                                    Continue Chat
                                </button>
</div>
</section>
<!-- Default Address -->
<section class="bg-surface-white rounded-xl shadow-sm border border-border-warm">
<div class="p-4 border-b border-border-warm flex justify-between items-center">
<h3 class="text-text-main font-bold">Default Address</h3>
<a class="text-primary text-xs font-semibold hover:underline" href="#">MANAGE</a>
</div>
<div class="p-5">
<div class="flex items-start gap-3">
<span class="material-symbols-outlined text-text-muted mt-0.5">home</span>
<div>
<p class="text-text-main font-medium">Home</p>
<p class="text-text-muted text-sm mt-1 leading-relaxed">
                                            123 Gangnam-daero<br/>
                                            Gangnam-gu, Seoul<br/>
                                            South Korea, 06000
                                        </p>
</div>
</div>
</div>
</section>
<!-- Promo Banner -->
<div class="relative rounded-xl overflow-hidden aspect-[4/3] group cursor-pointer">
<div class="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors z-10"></div>
<div class="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" data-alt="Abstract minimalist beige cosmetic texture smear" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuAlR7lxqky0D2ujcH13pMQoKsjMI6AzQ-Y8LB75G5f3NWCmPuAXHlcog8DnWC9GQpwP8Zkh1qLcRzZTT1Pw0mMKymBRWYaimNhPLZEUT4QYkdvifZgpG568y7Q4CHob2s_dWX0RsOmrIgWwTI7cbCj9JjIc1nlSvifk3ulIMcF5PdI4S4VAFMyBP-9DOp-wURX9pY4FcVC3woi-xfZcJTZCr2AbpowvgYMk6pVN1_OMSa16FvHQ7AJi-lHiHG6ffdn6LfblX0j-lg");'></div>
<div class="absolute bottom-0 left-0 right-0 p-6 z-20 text-white">
<p class="text-xs font-bold uppercase tracking-wider mb-1 opacity-90">New Arrivals</p>
<h3 class="text-xl font-bold mb-2">Autumn Hydration Set</h3>
<div class="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4">
                                    Shop Now
                                    <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
</div>
</div>
</div>
</div>
</div>
</main>
</div>
</div>
<!-- Footer Simplified -->
<footer class="mt-auto border-t border-border-warm py-8 bg-surface-white">
<div class="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
<p class="text-text-muted text-sm">© 2023 MyeongdongMart. All rights reserved.</p>
<div class="flex gap-6">
<a class="text-text-muted hover:text-primary text-sm" href="#">Privacy Policy</a>
<a class="text-text-muted hover:text-primary text-sm" href="#">Terms of Service</a>
</div>
</div>
</footer>
</body></html>

<!-- Brand Story Page -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MyeongdongMart - Brand Story</title>
<!-- Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&amp;family=Noto+Sans:wght@300..700&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Tailwind Configuration -->
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#19e65e",
                        "primary-content": "#0e1b12",
                        "background-light": "#f8fcf9",
                        "background-alt": "#eff5f1",
                        "background-dark": "#112116",
                        "text-main": "#0e1b12",
                        "text-muted": "#4e9767",
                    },
                    fontFamily: {
                        "display": ["Manrope", "sans-serif"],
                        "body": ["Noto Sans", "sans-serif"],
                    },
                    borderRadius: {"DEFAULT": "0.5rem", "lg": "1rem", "xl": "1.5rem", "full": "9999px"},
                },
            },
        }
    </script>
</head>
<body class="bg-background-light text-text-main font-display antialiased">
<div class="relative flex min-h-screen w-full flex-col overflow-x-hidden">
<!-- TopNavBar -->
<header class="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#e7f3eb] bg-[#f8fcf9]/95 px-10 py-3 backdrop-blur-md">
<div class="flex items-center gap-8">
<div class="flex items-center gap-4 text-[#0e1b12]">
<div class="size-8 text-primary">
<span class="material-symbols-outlined text-[32px]">temp_preferences_custom</span>
</div>
<h2 class="text-[#0e1b12] text-xl font-bold leading-tight tracking-[-0.015em]">MyeongdongMart</h2>
</div>
<div class="hidden lg:flex items-center gap-9">
<a class="text-[#0e1b12] text-sm font-medium hover:text-primary transition-colors" href="#">Shop</a>
<a class="text-[#0e1b12] text-sm font-bold text-primary" href="#">Brand Story</a>
<a class="text-[#0e1b12] text-sm font-medium hover:text-primary transition-colors" href="#">Best Sellers</a>
<a class="text-[#0e1b12] text-sm font-medium hover:text-primary transition-colors" href="#">Skin Analysis</a>
<a class="text-[#0e1b12] text-sm font-medium hover:text-primary transition-colors" href="#">Community</a>
</div>
</div>
<div class="flex flex-1 justify-end gap-8">
<label class="hidden md:flex flex-col min-w-40 !h-10 max-w-64">
<div class="flex w-full flex-1 items-stretch rounded-xl h-full shadow-sm">
<div class="text-[#4e9767] flex border-none bg-white items-center justify-center pl-4 rounded-l-xl border-r-0">
<span class="material-symbols-outlined">search</span>
</div>
<input class="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-xl text-[#0e1b12] focus:outline-0 focus:ring-0 border-none bg-white focus:border-none h-full placeholder:text-[#4e9767] px-4 rounded-l-none border-l-0 pl-2 text-base font-normal leading-normal" placeholder="Search brands..." value=""/>
</div>
</label>
<div class="flex gap-2">
<button class="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 bg-white hover:bg-[#e7f3eb] transition-colors text-[#0e1b12] gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5 shadow-sm">
<span class="material-symbols-outlined">shopping_cart</span>
</button>
<button class="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-10 bg-white hover:bg-[#e7f3eb] transition-colors text-[#0e1b12] gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5 shadow-sm">
<span class="material-symbols-outlined">account_circle</span>
</button>
</div>
</div>
</header>
<!-- HeroSection -->
<div class="w-full">
<div class="@container">
<div class="p-4 lg:p-6">
<div class="flex min-h-[600px] flex-col gap-6 bg-cover bg-center bg-no-repeat rounded-xl items-center justify-center p-8 relative overflow-hidden" data-alt="Abstract close-up of clear water ripples on skin texture, conveying freshness and purity" style='background-image: linear-gradient(rgba(17, 33, 22, 0.3) 0%, rgba(17, 33, 22, 0.5) 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAVvifDGj_Qcrtr47ZpGPSSjAns2cE-wngi-tlE9BJOFyKeyJnn5a_0kZDgTfS1ytQ51MxfevrFBwC9gtUh12ebvL2oVtNAXemLiY6FCZhUDn7tvAH3itvonsB5Lp-Ei3Zm1ilBxsDrRNZO-yYdxV55Au9SER4AvXRkw7YXjXCKrX5Favzk1eyaz9bWSYk7hfJeHvoTgXu5o-1z8E8DHXmi0C3UEawTeEA-OmTjqbCWalXcctzUWM4UdJwpN6ASADNDHFmDfjTrEw");'>
<div class="flex flex-col gap-4 text-center max-w-[800px] z-10">
<span class="text-primary font-bold tracking-widest text-sm uppercase">EST. 1995 SEOUL</span>
<h1 class="text-white text-5xl md:text-7xl font-black leading-tight tracking-[-0.033em]">
                            The Heart of K-Beauty,<br/>Powered by Intelligence
                        </h1>
<h2 class="text-white/90 text-lg md:text-xl font-medium leading-relaxed mt-2 max-w-2xl mx-auto">
                            Where centuries of skincare tradition meet the precision of modern AI. Welcome to the new era of MyeongdongMart.
                        </h2>
</div>
<button class="mt-8 flex min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-8 bg-primary hover:bg-[#15c550] transition-colors text-[#0e1b12] text-lg font-bold leading-normal tracking-[0.015em] shadow-lg shadow-primary/20 z-10">
<span class="truncate">Explore Our Origins</span>
</button>
</div>
</div>
</div>
</div>
<!-- Section Header: Philosophy -->
<div class="flex justify-center py-10">
<div class="flex flex-col max-w-[960px] w-full px-4 text-center">
<h2 class="text-[#0e1b12] text-3xl md:text-4xl font-bold leading-tight tracking-[-0.015em] pb-3">Our Core Philosophy</h2>
<p class="text-text-muted text-lg">Guided by nature, validated by science.</p>
</div>
</div>
<!-- Philosophy Cards -->
<div class="flex justify-center pb-20 px-4 md:px-10">
<div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1080px] w-full">
<!-- Card 1 -->
<div class="flex flex-col items-center text-center p-8 rounded-2xl bg-white shadow-sm border border-[#e7f3eb] hover:shadow-md transition-shadow">
<div class="size-16 rounded-full bg-[#e7f3eb] flex items-center justify-center text-primary mb-6">
<span class="material-symbols-outlined text-3xl">spa</span>
</div>
<h3 class="text-xl font-bold text-[#0e1b12] mb-3">Nature First</h3>
<p class="text-text-muted leading-relaxed">
                    We source ingredients that have been trusted for generations. From Jeju green tea to Gangwon ginseng, purity is our priority.
                </p>
</div>
<!-- Card 2 -->
<div class="flex flex-col items-center text-center p-8 rounded-2xl bg-white shadow-sm border border-[#e7f3eb] hover:shadow-md transition-shadow">
<div class="size-16 rounded-full bg-[#e7f3eb] flex items-center justify-center text-primary mb-6">
<span class="material-symbols-outlined text-3xl">auto_awesome</span>
</div>
<h3 class="text-xl font-bold text-[#0e1b12] mb-3">AI Curation</h3>
<p class="text-text-muted leading-relaxed">
                    Our proprietary AI analyzes 50+ skin factors to recommend products that actually work for your unique biological profile.
                </p>
</div>
<!-- Card 3 -->
<div class="flex flex-col items-center text-center p-8 rounded-2xl bg-white shadow-sm border border-[#e7f3eb] hover:shadow-md transition-shadow">
<div class="size-16 rounded-full bg-[#e7f3eb] flex items-center justify-center text-primary mb-6">
<span class="material-symbols-outlined text-3xl">verified_user</span>
</div>
<h3 class="text-xl font-bold text-[#0e1b12] mb-3">Authenticity</h3>
<p class="text-text-muted leading-relaxed">
                    Zero fakes. 100% direct from Seoul. We maintain direct relationships with brand HQs to guarantee provenance.
                </p>
</div>
</div>
</div>
<!-- Split Section 1: Origins -->
<div class="bg-background-alt w-full py-20 px-4 md:px-10">
<div class="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
<div class="relative order-2 lg:order-1 h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-xl" data-alt="Traditional Korean hanok village street with soft sunlight">
<img alt="Korean Architecture" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYfS36VrmyKWLfMleTQU6XixxXIHF2zo7GhSDl-n0emRCQZP2lmiK-klZKFq3BZvEuL7-E450dHF_RmOAm341PJTvyMpWTHm26zOH7GqsvhZdhUS7TV0k-EPUbaqxvJc91X88mLzX_io0OUrSlN91j-lXYWXpoi71VwFddTmFWQlfHtG8GsP6XtPSlubnSqN3i0HMi9-BY2xTWUQEoG5N9RscJ1GXPM17gOD-AT1dE4mUDvOZasWs---HVA53WP47hFnMNBbqpQA"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
</div>
<div class="order-1 lg:order-2 flex flex-col gap-6">
<div class="flex items-center gap-2">
<div class="w-12 h-[2px] bg-primary"></div>
<span class="text-text-muted font-bold tracking-wider uppercase text-sm">The Beginning</span>
</div>
<h2 class="text-3xl md:text-4xl font-bold text-[#0e1b12]">Bridging Myeongdong to the World</h2>
<p class="text-lg text-text-muted leading-relaxed">
                    It started in 1995 on the bustling streets of Myeongdong, the epicenter of global beauty trends. What began as a small family-owned boutique dedicated to artisanal soaps has evolved into a digital gateway.
                </p>
<p class="text-lg text-text-muted leading-relaxed">
                    We realized that while the world loved K-Beauty, finding the <i>right</i> product was overwhelming. We set out to change that by combining our deep roots in Korean heritage with cutting-edge accessibility.
                </p>
</div>
</div>
</div>
<!-- Split Section 2: Technology -->
<div class="w-full py-20 px-4 md:px-10 bg-[#f8fcf9]">
<div class="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
<div class="flex flex-col gap-6 order-1">
<div class="flex items-center gap-2">
<div class="w-12 h-[2px] bg-primary"></div>
<span class="text-text-muted font-bold tracking-wider uppercase text-sm">The Innovation</span>
</div>
<h2 class="text-3xl md:text-4xl font-bold text-[#0e1b12]">Science of Personalization</h2>
<p class="text-lg text-text-muted leading-relaxed">
                    Skincare isn't one-size-fits-all. Our "Skin-Intel" algorithm processes thousands of data points—from humidity levels in your city to your skin's pH balance—to curate a regimen that evolves with you.
                </p>
<ul class="flex flex-col gap-3 mt-2">
<li class="flex items-center gap-3 text-text-main font-medium">
<span class="material-symbols-outlined text-primary">check_circle</span>
                        98% Match Accuracy
                    </li>
<li class="flex items-center gap-3 text-text-main font-medium">
<span class="material-symbols-outlined text-primary">check_circle</span>
                        Climate-Adaptive Recommendations
                    </li>
<li class="flex items-center gap-3 text-text-main font-medium">
<span class="material-symbols-outlined text-primary">check_circle</span>
                        Ingredient-Level Filtering
                    </li>
</ul>
</div>
<div class="relative order-2 h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-xl" data-alt="Clean minimal laboratory setting with glass dropper and green liquid">
<img alt="Skincare Lab" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiIXbobl-gBDqkdYGr5A-KItZj3xajTmU8a3E5ytEAAtt0vK597UK50EFhmqNLPgW_TwyiU-b6q-tDhsImm_f8gAw0f48yDnmWSGIuaL_OAAqCACl1oeoYjtkx-kIElCT_H2x3y9VUmAHcaIngRR4qcbTOa3oD7cshIASfei5Sd3AmyAWeL4gRzI8TAZkEgGjLS9Krv_6KTb0dD0MZS93DYlAS1qpUXtsunGuyBrY_AZvTLsQyOTao82DdUD85j2Nk-6JkWI5uQQ"/>
</div>
</div>
</div>
<!-- Timeline Header -->
<div class="flex justify-center pt-10">
<div class="flex flex-col max-w-[960px] w-full px-4 text-center">
<h2 class="text-[#0e1b12] text-3xl md:text-4xl font-bold leading-tight tracking-[-0.015em]">Our Journey</h2>
</div>
</div>
<!-- Timeline Component -->
<div class="flex justify-center py-10 px-4">
<div class="layout-content-container flex flex-col max-w-[800px] flex-1">
<div class="grid grid-cols-[60px_1fr] gap-x-6 px-4">
<!-- Item 1 -->
<div class="flex flex-col items-center gap-1 pt-3">
<div class="bg-center bg-no-repeat bg-cover rounded-full size-12 shadow-md border-2 border-white z-10" data-alt="Vintage photo of a street market" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuC9_15FexvdPchTfBnQb0uOKtWkazk-yYU4Ubyh5vOfBtWyZSIzP59EdSpwXWDrhfTuWGqsPmXEpXdS3DgFD8iILyWbBRopPPWkbNnGwaN7pzd7IHwcb0KtnWS8tUYAhzznDanL-_9D2hCnpVDvXiDFVWnkLF23SgE3MzgyXIMoJhNzhkyEbyuqUPNv02Gpe7GjMv97d_nKUEZxtjKdSIyWMuh9QYv-oTJYhDC3FJUJsUyQoXIUftgTltZVZG90jTc2ou00xRJxbw");'></div>
<div class="w-[2px] bg-[#d0e7d7] h-full grow my-2"></div>
</div>
<div class="flex flex-1 flex-col py-3 pb-12">
<p class="text-primary text-sm font-bold tracking-wider mb-1">1995</p>
<p class="text-[#0e1b12] text-xl font-bold leading-normal mb-2">The Streets of Myeongdong</p>
<p class="text-text-muted text-base">Founded as a small herbal apothecary sourcing local ingredients for tourists and locals alike.</p>
</div>
<!-- Item 2 -->
<div class="flex flex-col items-center gap-1">
<div class="w-[2px] bg-[#d0e7d7] h-8 mb-2"></div>
<div class="bg-center bg-no-repeat bg-cover rounded-full size-12 shadow-md border-2 border-white z-10" data-alt="Computer screen showing early website" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuCC-USfxt7SaRpJ_MeggkvBWxIqNjIGKgJd9wjmDr0zNZCze79CjhhMMwiYo0TK0U8B6THX2AatcyXWaNrnCnfH4mkl230gseJr9jupsKhk8rb4YGUx1Gqhc1A2rttw90sJc339wXyZiaOtlCknUh2oiyybyCOoTCtkYyaTG_EtS-exwslxmaVEA6qIr8V2KqX4Djb86Icf3iWGzoPY2kbF209lyWI9Yi_WHZdlbh-0VyrXDA6Elc9cyQZgXVodkYFmz5E7TEhxkQ");'></div>
<div class="w-[2px] bg-[#d0e7d7] h-full grow my-2"></div>
</div>
<div class="flex flex-1 flex-col py-3 pb-12">
<p class="text-primary text-sm font-bold tracking-wider mb-1">2010</p>
<p class="text-[#0e1b12] text-xl font-bold leading-normal mb-2">Digital Awakening</p>
<p class="text-text-muted text-base">Launched our first online store, bringing K-Beauty to the broader Asian market.</p>
</div>
<!-- Item 3 -->
<div class="flex flex-col items-center gap-1">
<div class="w-[2px] bg-[#d0e7d7] h-8 mb-2"></div>
<div class="bg-center bg-no-repeat bg-cover rounded-full size-12 shadow-md border-2 border-white z-10" data-alt="Server room or data visualization" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuC-YYY4BCThyjg0cRaQCR0wYucO6LSRNevdlnlV164pUo8Qa6buSRxnkyF6wwbAvN5-thRD3l3R_1bxoywH-ziOq76fkV6IpJd4ciyORvtngPLx8b-hZnxqGmx3LlnNKGCjDIpGyx7hcJYPM_EGSuNGCbyb8JoYu4UU-8HNATzi_bQ4j93XPg8zYp2nVb1azdU4VnNWG57xkOkTtHA08CZ3HGXAWaML9EZeYnERH80nfZuubGARoC8UCn_-GzAzaf58JfDs2xuSVA");'></div>
<div class="w-[2px] bg-[#d0e7d7] h-full grow my-2"></div>
</div>
<div class="flex flex-1 flex-col py-3 pb-12">
<p class="text-primary text-sm font-bold tracking-wider mb-1">2018</p>
<p class="text-[#0e1b12] text-xl font-bold leading-normal mb-2">AI Integration</p>
<p class="text-text-muted text-base">Partnered with dermatologists and data scientists to build the Skin-Intel algorithm.</p>
</div>
<!-- Item 4 -->
<div class="flex flex-col items-center gap-1 pb-3">
<div class="w-[2px] bg-[#d0e7d7] h-8 mb-2"></div>
<div class="bg-center bg-no-repeat bg-cover rounded-full size-12 shadow-md border-2 border-white z-10" data-alt="Globe or world map" style='background-image: url("https://lh3.googleusercontent.com/aida-public/AB6AXuAkERBw2Al34QJmF3z_8Z7nErxo3rBeniS6K9XJXMNs5Zn6LQA4W3HaHXPSpL0RJ8RBPfSS14X281TdgeQ2HvOiinAj-QgiiWTH7xG-YTFasDDUFn_ETSO63sLJQBStAcD3tFdcmV3-aMA_RsPYbl5bKPF3tF8lUmkGaJ0jtylSfaCKSVxDusg2nldgV_1ZeM9HzxzNR4aIQeCyJ_FvJDoWrnu3s_HPPlPzIuWzCCMys3rWDYrmQqL662GhfZupkIoCNZHuONnShQ");'></div>
</div>
<div class="flex flex-1 flex-col py-3">
<p class="text-primary text-sm font-bold tracking-wider mb-1">2024</p>
<p class="text-[#0e1b12] text-xl font-bold leading-normal mb-2">Global Expansion</p>
<p class="text-text-muted text-base">Now serving 50+ countries with localized support and sustainable shipping.</p>
</div>
</div>
</div>
</div>
<!-- Founder Quote -->
<div class="w-full bg-[#112116] py-24 px-4 relative overflow-hidden">
<!-- Abstract Decoration -->
<div class="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
<div class="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
<div class="max-w-[960px] mx-auto text-center relative z-10">
<span class="material-symbols-outlined text-primary text-6xl mb-6 opacity-50">format_quote</span>
<blockquote class="text-white text-2xl md:text-4xl font-medium leading-normal italic font-display mb-8">
                "We don't just sell products; we translate the language of your skin. Technology is the bridge, but nature is the destination."
            </blockquote>
<div class="flex flex-col items-center gap-2">
<div class="w-16 h-[2px] bg-primary mb-2"></div>
<cite class="text-white font-bold text-lg not-italic">Jiwon Park</cite>
<span class="text-white/60 text-sm uppercase tracking-widest">Founder &amp; CEO</span>
</div>
</div>
</div>
<!-- Trust Bar -->
<div class="w-full border-b border-[#e7f3eb] bg-white py-8">
<div class="max-w-[1200px] mx-auto px-10 flex flex-wrap justify-center gap-12 md:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-3xl">cruelty_free</span>
<span class="font-bold text-sm">Cruelty Free</span>
</div>
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-3xl">eco</span>
<span class="font-bold text-sm">Eco Packaging</span>
</div>
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-3xl">science</span>
<span class="font-bold text-sm">Lab Tested</span>
</div>
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-3xl">local_shipping</span>
<span class="font-bold text-sm">Global Shipping</span>
</div>
</div>
</div>
<!-- Footer CTA -->
<div class="w-full py-24 bg-[#f8fcf9] text-center px-4">
<h2 class="text-4xl font-bold text-[#0e1b12] mb-4">Ready to start your journey?</h2>
<p class="text-text-muted max-w-xl mx-auto mb-10 text-lg">Join thousands of others discovering their perfect K-Beauty routine through the power of AI.</p>
<button class="flex min-w-[200px] cursor-pointer items-center justify-center overflow-hidden rounded-xl h-14 px-8 bg-primary hover:bg-[#15c550] transition-colors text-[#0e1b12] text-lg font-bold leading-normal tracking-[0.015em] mx-auto shadow-lg shadow-primary/20">
<span class="mr-2">Take Skin Analysis</span>
<span class="material-symbols-outlined text-xl">arrow_forward</span>
</button>
</div>
</div>
</body></html>

<!-- Customer Support/FAQ -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Customer Support - MyeongdongMart</title>
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#2b7cee",
                        "background-light": "#f6f7f8",
                        "background-dark": "#101822",
                    },
                    fontFamily: {
                        "display": ["Inter", "sans-serif"]
                    },
                    borderRadius: {"DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px"},
                },
            },
        }
    </script>
<style>
        /* Custom scrollbar for webkit */
        ::-webkit-scrollbar {
            width: 8px;
        }
        ::-webkit-scrollbar-track {
            background: transparent;
        }
        ::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
        }
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark font-display antialiased text-slate-900 dark:text-white">
<div class="flex min-h-screen flex-col">
<!-- Top Navigation -->
<header class="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-[#101822]/90">
<div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
<div class="flex items-center gap-4 text-slate-900 dark:text-white">
<a class="flex items-center gap-2" href="#">
<div class="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
<span class="material-symbols-outlined text-2xl">spa</span>
</div>
<h2 class="text-lg font-bold tracking-tight">MyeongdongMart</h2>
</a>
</div>
<nav class="hidden md:flex flex-1 items-center justify-end gap-8">
<a class="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Shop</a>
<a class="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Brands</a>
<a class="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Best Sellers</a>
<a class="text-sm font-medium text-primary dark:text-primary transition-colors" href="#">Support</a>
</nav>
<div class="ml-8 flex items-center gap-3">
<button class="flex size-10 items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors">
<span class="material-symbols-outlined">shopping_bag</span>
</button>
<button class="flex size-10 items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors">
<span class="material-symbols-outlined">person</span>
</button>
</div>
</div>
</header>
<!-- Breadcrumbs -->
<div class="w-full bg-white border-b border-slate-100 dark:bg-background-dark dark:border-slate-800">
<div class="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
<nav class="flex text-sm text-slate-500 dark:text-slate-400">
<a class="hover:text-primary transition-colors" href="#">Home</a>
<span class="mx-2">/</span>
<span class="text-slate-900 font-medium dark:text-slate-100">Customer Support</span>
</nav>
</div>
</div>
<!-- Hero Section -->
<section class="relative">
<!-- Background Image -->
<div class="absolute inset-0 z-0 h-full w-full overflow-hidden">
<div class="absolute inset-0 bg-gradient-to-b from-slate-900/60 to-slate-900/40 z-10"></div>
<img alt="Background" class="h-full w-full object-cover object-center" data-alt="Creamy skincare texture background abstract" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWrVxpGCrKo3iH6Xh_nkMga5JiQIejNFSRzJZ4SJQI4PDn7EEkKv50sXm1sf8jmrF-jvq692DusSXAr8rWyIcstztynCzk5w-LaD-jkPqo0CIgm0JWPkpAw-bb5k4NRYkpSGlYa3dn35Ibj5p6nkUSUa_bGaaz1bpi8ZB2Xi46-7aER1vU6fr5oLIPReR3dOxx_xdzrRSvUDCxETLmwQ7SeDrlCjM4a3FpN7GiQSuPHQ1EP6qQ59ajJzPdMqcFE1-JvkLlzh8oCA"/>
</div>
<div class="relative z-10 mx-auto flex min-h-[400px] max-w-7xl flex-col items-center justify-center px-4 py-20 sm:px-6 lg:px-8 text-center">
<h1 class="mb-4 text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl">
                    How can we help you?
                </h1>
<p class="mb-8 max-w-2xl text-lg text-slate-200">
                    Find answers about your K-Beauty orders, international shipping, and skincare routines.
                </p>
<!-- Search Bar -->
<div class="w-full max-w-xl">
<label class="relative flex h-14 w-full items-center overflow-hidden rounded-xl bg-white shadow-lg ring-1 ring-slate-900/5 focus-within:ring-2 focus-within:ring-primary">
<div class="flex h-full items-center justify-center pl-4 text-slate-400">
<span class="material-symbols-outlined">search</span>
</div>
<input class="h-full flex-1 border-none bg-transparent px-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-0 text-base" placeholder="Search for help (e.g. 'tracking', 'returns')" type="text"/>
<div class="pr-2">
<button class="rounded-lg bg-primary px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-primary/90">
                                Search
                            </button>
</div>
</label>
</div>
</div>
</section>
<!-- Main Content Container -->
<main class="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
<!-- Category Grid -->
<div class="mb-16">
<h2 class="mb-8 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Browse by Topic</h2>
<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
<!-- Card 1 -->
<a class="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-primary hover:shadow-md dark:border-slate-700 dark:bg-[#1a2634] dark:hover:border-primary" href="#">
<div class="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
<span class="material-symbols-outlined">package_2</span>
</div>
<div>
<h3 class="font-bold text-slate-900 dark:text-white">Orders &amp; Tracking</h3>
<p class="text-sm text-slate-500 dark:text-slate-400 mt-1">Track, change, or cancel orders</p>
</div>
</a>
<!-- Card 2 -->
<a class="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-primary hover:shadow-md dark:border-slate-700 dark:bg-[#1a2634] dark:hover:border-primary" href="#">
<div class="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
<span class="material-symbols-outlined">local_shipping</span>
</div>
<div>
<h3 class="font-bold text-slate-900 dark:text-white">Shipping &amp; Delivery</h3>
<p class="text-sm text-slate-500 dark:text-slate-400 mt-1">Rates, times, and destinations</p>
</div>
</a>
<!-- Card 3 -->
<a class="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-primary hover:shadow-md dark:border-slate-700 dark:bg-[#1a2634] dark:hover:border-primary" href="#">
<div class="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
<span class="material-symbols-outlined">assignment_return</span>
</div>
<div>
<h3 class="font-bold text-slate-900 dark:text-white">Returns &amp; Refunds</h3>
<p class="text-sm text-slate-500 dark:text-slate-400 mt-1">Policy, process, and status</p>
</div>
</a>
<!-- Card 4 -->
<a class="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-primary hover:shadow-md dark:border-slate-700 dark:bg-[#1a2634] dark:hover:border-primary" href="#">
<div class="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
<span class="material-symbols-outlined">person</span>
</div>
<div>
<h3 class="font-bold text-slate-900 dark:text-white">Account &amp; Rewards</h3>
<p class="text-sm text-slate-500 dark:text-slate-400 mt-1">Login issues, points, profile</p>
</div>
</a>
<!-- Card 5 -->
<a class="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-primary hover:shadow-md dark:border-slate-700 dark:bg-[#1a2634] dark:hover:border-primary" href="#">
<div class="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
<span class="material-symbols-outlined">spa</span>
</div>
<div>
<h3 class="font-bold text-slate-900 dark:text-white">Product Guide</h3>
<p class="text-sm text-slate-500 dark:text-slate-400 mt-1">Ingredients, usage, authenticity</p>
</div>
</a>
<!-- Card 6 -->
<a class="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:border-primary hover:shadow-md dark:border-slate-700 dark:bg-[#1a2634] dark:hover:border-primary" href="#">
<div class="flex size-12 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
<span class="material-symbols-outlined">credit_card</span>
</div>
<div>
<h3 class="font-bold text-slate-900 dark:text-white">Payments &amp; Promos</h3>
<p class="text-sm text-slate-500 dark:text-slate-400 mt-1">Methods, coupons, billing</p>
</div>
</a>
</div>
</div>
<!-- Two Column Layout: Featured FAQs & Contact -->
<div class="grid grid-cols-1 gap-12 lg:grid-cols-3">
<!-- Left: FAQs -->
<div class="lg:col-span-2">
<h2 class="mb-6 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Popular Questions</h2>
<div class="space-y-4">
<!-- FAQ Item 1 -->
<div class="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-[#1a2634]">
<details class="group">
<summary class="flex cursor-pointer items-center justify-between p-5 font-medium text-slate-900 dark:text-white transition-colors hover:bg-slate-50 dark:hover:bg-slate-800">
<span>Where is my order?</span>
<span class="transition-transform duration-300 group-open:rotate-180">
<span class="material-symbols-outlined">expand_more</span>
</span>
</summary>
<div class="bg-slate-50 px-5 pb-5 pt-0 text-slate-600 dark:bg-[#1a2634] dark:text-slate-300">
<p class="pt-4 border-t border-slate-100 dark:border-slate-700 leading-relaxed">
                                        You can track your order by logging into your account and visiting the "My Orders" section. Alternatively, use the tracking number sent to your email to check the status on our courier's website. International shipping typically takes 7-14 business days.
                                    </p>
</div>
</details>
</div>
<!-- FAQ Item 2 -->
<div class="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-[#1a2634]">
<details class="group">
<summary class="flex cursor-pointer items-center justify-between p-5 font-medium text-slate-900 dark:text-white transition-colors hover:bg-slate-50 dark:hover:bg-slate-800">
<span>What is your return policy?</span>
<span class="transition-transform duration-300 group-open:rotate-180">
<span class="material-symbols-outlined">expand_more</span>
</span>
</summary>
<div class="bg-slate-50 px-5 pb-5 pt-0 text-slate-600 dark:bg-[#1a2634] dark:text-slate-300">
<p class="pt-4 border-t border-slate-100 dark:border-slate-700 leading-relaxed">
                                        We accept returns within 30 days of purchase for unopened and unused items in their original packaging. Please note that return shipping fees are the responsibility of the customer unless the item arrived damaged.
                                    </p>
</div>
</details>
</div>
<!-- FAQ Item 3 -->
<div class="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-[#1a2634]">
<details class="group">
<summary class="flex cursor-pointer items-center justify-between p-5 font-medium text-slate-900 dark:text-white transition-colors hover:bg-slate-50 dark:hover:bg-slate-800">
<span>Do you ship internationally?</span>
<span class="transition-transform duration-300 group-open:rotate-180">
<span class="material-symbols-outlined">expand_more</span>
</span>
</summary>
<div class="bg-slate-50 px-5 pb-5 pt-0 text-slate-600 dark:bg-[#1a2634] dark:text-slate-300">
<p class="pt-4 border-t border-slate-100 dark:border-slate-700 leading-relaxed">
                                        Yes, MyeongdongMart ships K-Beauty products globally to over 50 countries. Shipping rates and estimated delivery times are calculated at checkout based on your location and the weight of your package.
                                    </p>
</div>
</details>
</div>
<!-- FAQ Item 4 -->
<div class="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-700 dark:bg-[#1a2634]">
<details class="group">
<summary class="flex cursor-pointer items-center justify-between p-5 font-medium text-slate-900 dark:text-white transition-colors hover:bg-slate-50 dark:hover:bg-slate-800">
<span>Are your products authentic?</span>
<span class="transition-transform duration-300 group-open:rotate-180">
<span class="material-symbols-outlined">expand_more</span>
</span>
</summary>
<div class="bg-slate-50 px-5 pb-5 pt-0 text-slate-600 dark:bg-[#1a2634] dark:text-slate-300">
<p class="pt-4 border-t border-slate-100 dark:border-slate-700 leading-relaxed">
                                        Absolutely. We source all products directly from the official brand manufacturers in South Korea. Every item is 100% authentic and fresh.
                                    </p>
</div>
</details>
</div>
</div>
</div>
<!-- Right: Contact Card -->
<div class="lg:col-span-1">
<div class="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-[#1a2634]">
<div class="mb-6 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
<span class="material-symbols-outlined text-3xl">support_agent</span>
</div>
<h3 class="mb-2 text-xl font-bold text-slate-900 dark:text-white">Still need help?</h3>
<p class="mb-6 text-slate-600 dark:text-slate-400">
                            Our team is available Mon-Fri, 9am - 6pm KST to assist you with any questions.
                        </p>
<div class="space-y-3">
<button class="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 font-bold text-white transition-all hover:bg-primary/90 hover:shadow-md">
<span class="material-symbols-outlined text-[20px]">chat</span>
                                Start Live Chat
                            </button>
<button class="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 font-bold text-slate-700 transition-all hover:border-slate-300 hover:bg-slate-50 dark:border-slate-600 dark:bg-transparent dark:text-slate-200 dark:hover:bg-slate-800">
<span class="material-symbols-outlined text-[20px]">mail</span>
                                Email Support
                            </button>
</div>
<div class="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
<span class="material-symbols-outlined text-[16px]">bolt</span>
<span>Typically replies in under 5 minutes</span>
</div>
</div>
</div>
</div>
</main>
<!-- Footer -->
<footer class="mt-auto border-t border-slate-200 bg-white py-12 dark:border-slate-800 dark:bg-[#101822]">
<div class="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
<div class="mb-8 flex justify-center gap-6">
<a class="text-slate-400 hover:text-slate-500 dark:hover:text-slate-300" href="#">
<span class="sr-only">Facebook</span>
<svg aria-hidden="true" class="h-6 w-6" fill="currentColor" viewbox="0 0 24 24"><path clip-rule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" fill-rule="evenodd"></path></svg>
</a>
<a class="text-slate-400 hover:text-slate-500 dark:hover:text-slate-300" href="#">
<span class="sr-only">Instagram</span>
<svg aria-hidden="true" class="h-6 w-6" fill="currentColor" viewbox="0 0 24 24"><path clip-rule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.468 2.373c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" fill-rule="evenodd"></path></svg>
</a>
</div>
<p class="text-sm text-slate-500 dark:text-slate-400">
                    © 2024 MyeongdongMart. All rights reserved.
                </p>
<div class="mt-4 flex justify-center gap-6">
<a class="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary" href="#">Privacy Policy</a>
<a class="text-sm text-slate-500 hover:text-primary dark:text-slate-400 dark:hover:text-primary" href="#">Terms of Service</a>
</div>
</div>
</footer>
</div>
</body></html>

<!-- Journal/Blog Page -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MyeongdongMart Journal</title>
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Theme Config -->
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#2b7cee",
                        "background-light": "#f6f7f8",
                        "background-dark": "#101822",
                        "warm-text": "#4A4238", // Custom warm dark brown for text
                        "warm-accent": "#8C7E6D", // Custom muted brown
                    },
                    fontFamily: {
                        "display": ["Inter", "sans-serif"]
                    },
                    borderRadius: {"DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px"},
                },
            },
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        /* Custom scrollbar for a cleaner look */
        ::-webkit-scrollbar {
            width: 8px;
        }
        ::-webkit-scrollbar-track {
            background: transparent;
        }
        ::-webkit-scrollbar-thumb {
            background: #cbd5e1;
            border-radius: 4px;
        }
        ::-webkit-scrollbar-thumb:hover {
            background: #94a3b8;
        }
    </style>
</head>
<body class="bg-background-light dark:bg-background-dark font-display text-slate-800 antialiased min-h-screen flex flex-col">
<!-- TopNavBar -->
<header class="sticky top-0 z-50 w-full bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-[#e7ecf3] dark:border-slate-800">
<div class="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
<div class="flex h-16 items-center justify-between gap-4">
<!-- Logo -->
<div class="flex items-center gap-2">
<div class="size-8 text-primary flex items-center justify-center rounded-lg bg-primary/10">
<span class="material-symbols-outlined">spa</span>
</div>
<h2 class="text-slate-900 dark:text-white text-lg font-bold tracking-tight">MyeongdongMart</h2>
</div>
<!-- Desktop Nav -->
<nav class="hidden md:flex items-center gap-8">
<a class="text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary text-sm font-medium transition-colors" href="#">Shop</a>
<a class="text-primary text-sm font-bold border-b-2 border-primary pb-0.5" href="#">Journal</a>
<a class="text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-primary text-sm font-medium transition-colors" href="#">About</a>
</nav>
<!-- Actions -->
<div class="flex items-center gap-4">
<div class="hidden sm:flex relative items-center">
<span class="material-symbols-outlined absolute left-3 text-slate-400 text-[20px]">search</span>
<input class="h-9 w-48 rounded-full border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary dark:bg-slate-800 dark:border-slate-700 dark:text-white" placeholder="Search..."/>
</div>
<div class="flex items-center gap-2 text-slate-600 dark:text-slate-300">
<button class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
<span class="material-symbols-outlined text-[24px]">shopping_bag</span>
</button>
<button class="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
<span class="material-symbols-outlined text-[24px]">person</span>
</button>
</div>
</div>
</div>
</div>
</header>
<main class="flex-grow flex flex-col">
<!-- Hero Section -->
<section class="w-full bg-white dark:bg-background-dark py-12 lg:py-16 border-b border-slate-100 dark:border-slate-800">
<div class="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
<div class="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
<!-- Text Content -->
<div class="flex-1 flex flex-col gap-6 text-center lg:text-left order-2 lg:order-1">
<div class="flex items-center justify-center lg:justify-start gap-2 text-primary font-semibold text-sm tracking-wide uppercase">
<span class="w-8 h-[1px] bg-primary"></span>
                            Featured Story
                        </div>
<h1 class="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white leading-[1.1] tracking-tight">
                            The 10 Step Routine: <br class="hidden lg:block"/>Is it Dead?
                        </h1>
<p class="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                            We're revisiting the famous Korean skincare regimen in 2024. Has "Skip-Care" taken over, or is maximalism making a comeback?
                        </p>
<div class="pt-4 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
<button class="bg-primary hover:bg-blue-600 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2">
                                Read Article
                                <span class="material-symbols-outlined text-[20px]">arrow_forward</span>
</button>
<div class="flex items-center gap-3 px-4 py-2 bg-slate-50 dark:bg-slate-800 rounded-full border border-slate-100 dark:border-slate-700">
<div class="size-8 rounded-full bg-slate-200 overflow-hidden">
<img class="w-full h-full object-cover" data-alt="Author portrait of young woman" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD77wett-Y9xY9dWPkzBEKsv4kM0ZYREJ2vHgPdzzyeXAVKbq_TrcSghktsXuIQTv4vqHlOVtOU8_fmO-3QD2lfvtvfrQZ5QuBwtxvDrtg7BiyI77xNtIxoxDiB2q_pOFYUlka2mE2ZsL5bWQjorNnqdwEGbIVhP6mdjhYDJ_szJiONsa2UiNCN4UStpHBRN7qFmdOVc30GgMM0b74-W0XwAyBxxLFFZDZMQfs18CEmYpA8aBzSfjUSwog0Wfi3K1QOchdTj37OSQ"/>
</div>
<span class="text-sm font-medium text-slate-700 dark:text-slate-300">By Ji-oo Kim</span>
</div>
</div>
</div>
<!-- Hero Image -->
<div class="w-full lg:w-1/2 order-1 lg:order-2">
<div class="relative aspect-[4/3] w-full overflow-hidden rounded-2xl shadow-2xl">
<div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10"></div>
<img class="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" data-alt="Minimalist skincare bottles on a beige stone surface with soft lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRlfiPtQd3ZCgzv2WWJUVAQFxfaGGZ88R-nAF2vQQiJmHptkVrHZABF7xOqpL0fA1nFi1ztx1L1tt5CeQXAADj78tqFdNbpRY6naT1RjHSBm4fDlabP1aKyIfhbPfADejBpCeAJ_GgBIkDtSfdYuhO2i-VA98lVtYMAfffzGAHX-QDVFRTI78Wk7aCbUHB_DFLCc51M6LwkuA0X2i3RO8Lr3SRs8QxerhOXqwPAqEMc6npX5MfB_aLw_KYcaNemJyYsUfo76VeZQ"/>
</div>
</div>
</div>
</div>
</section>
<!-- Main Content Area -->
<div class="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">
<!-- Category Filter Chips -->
<div class="flex overflow-x-auto pb-8 gap-3 no-scrollbar">
<button class="whitespace-nowrap px-5 py-2 rounded-full bg-slate-900 text-white font-medium text-sm transition-transform hover:scale-105 shadow-md">All Posts</button>
<button class="whitespace-nowrap px-5 py-2 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium text-sm hover:border-primary hover:text-primary transition-all">Skincare Tips</button>
<button class="whitespace-nowrap px-5 py-2 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium text-sm hover:border-primary hover:text-primary transition-all">Ingredient Guide</button>
<button class="whitespace-nowrap px-5 py-2 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium text-sm hover:border-primary hover:text-primary transition-all">K-Beauty Trends</button>
<button class="whitespace-nowrap px-5 py-2 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium text-sm hover:border-primary hover:text-primary transition-all">Brand Spotlights</button>
<button class="whitespace-nowrap px-5 py-2 rounded-full bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-medium text-sm hover:border-primary hover:text-primary transition-all">Seoul Lifestyle</button>
</div>
<div class="flex flex-col lg:flex-row gap-12">
<!-- Left Column: Article Grid -->
<div class="flex-1">
<div class="flex items-center justify-between mb-8">
<h3 class="text-2xl font-bold text-slate-900 dark:text-white">Latest Journal Entries</h3>
<div class="flex gap-2">
<button class="size-8 flex items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-white transition-colors">
<span class="material-symbols-outlined text-[20px]">grid_view</span>
</button>
<button class="size-8 flex items-center justify-center rounded-full bg-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
<span class="material-symbols-outlined text-[20px]">view_list</span>
</button>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
<!-- Card 1 -->
<article class="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none transition-all duration-300">
<div class="relative aspect-[16/10] overflow-hidden bg-slate-100">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Clear gel texture of skincare product on glass surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0MTTvWw8A8XZkBTs6TEAKdksaYiNZiCbo8zdvrLxgjIq5rL4awsKRADPy8utexOIsUDdw2vE5U2i9YFhxAnPzPdBzmFFROQIOot-IhJ-PCFpRyQmYaozwV_L6kKLnLTbKZOo6Fy7gKyhnR2AJzmAIvUcyNCImee5Vy1gDiwnrGu0a8iTlnW28XLXUq_mB452T-5tTh0-cqusoYok01fceoGezdCLywg40wJTgHqqWLGzK_WmlG40R-M7gHsU6bCwu_AqXBRxaVw"/>
<div class="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wide shadow-sm">
                                    Ingredient Deep Dive
                                </div>
</div>
<div class="p-6">
<div class="flex items-center gap-2 text-xs text-slate-500 mb-3">
<span>May 12, 2024</span>
<span>•</span>
<span>5 min read</span>
</div>
<h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                                    Why Snail Mucin is Here to Stay
                                </h3>
<p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                                    Exploring the benefits of this hydration powerhouse and why it remains a staple in Seoul's dermatology clinics despite new trends.
                                </p>
<a class="inline-flex items-center text-sm font-bold text-primary hover:text-blue-600 group/link" href="#">
                                    Read Story
                                    <span class="material-symbols-outlined ml-1 text-[18px] group-hover/link:translate-x-1 transition-transform">arrow_right_alt</span>
</a>
</div>
</article>
<!-- Card 2 -->
<article class="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none transition-all duration-300">
<div class="relative aspect-[16/10] overflow-hidden bg-slate-100">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Soft cloud like cream texture on white background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAQ37qxufZ8G_R-TU6h6tjCtuarN5_C0HQHlHZmAKutvfv5I5M8-a0zDNcFAD-BgGwAwHIRYnoa08xvfcBo0YUhanJ0bh_kmiMwPqz-Bg4dFlGHPKnjVBE5MYtGO7SKpZ7eUFtYAojwkA5rtlmv68kReJ3N4lPQe1dhwGcw2u9XYRypuROKK_KNc11Z1Sg9bASShpZ97g3kU5XXyNwFw_JVWbzT_jpBGKpFqMp1Vr7PfHXQ11SUp6Ev-oTyvLGBJ0wtBrY-0GYtDA"/>
<div class="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wide shadow-sm">
                                    Trends
                                </div>
</div>
<div class="p-6">
<div class="flex items-center gap-2 text-xs text-slate-500 mb-3">
<span>May 10, 2024</span>
<span>•</span>
<span>4 min read</span>
</div>
<h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                                    Glass Skin vs. Cloud Skin
                                </h3>
<p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                                    The battle of textures. Do you prefer the high-shine reflective glow or the soft-focus matte finish? We break down the routine for both.
                                </p>
<a class="inline-flex items-center text-sm font-bold text-primary hover:text-blue-600 group/link" href="#">
                                    Read Story
                                    <span class="material-symbols-outlined ml-1 text-[18px] group-hover/link:translate-x-1 transition-transform">arrow_right_alt</span>
</a>
</div>
</article>
<!-- Card 3 -->
<article class="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none transition-all duration-300">
<div class="relative aspect-[16/10] overflow-hidden bg-slate-100">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Sunscreen bottles and summer vibes by a pool" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFqAIFwrgbe_Md8q55aDAU4ALCWkuTuEbEKkX_g7snD8KzaCYjiFhdxKjytJ3vWkPwOY8O0ErQ0c9BNWhcJSasmawSDsOYQsd-gcTyTxi2syItsMfI09ijBUDDy6C_iZPD-wTyVYVz1kV1JqJToe5Kz9PhJj2V-tfpNuylwiPLtzeNbY28Da0I1bs4_QCsiesCXgpdJPjtYlGGZitZsJaKLYQvgwoYqQbKrcIpzrg4DDuQKH7g0lDnYk8CEdJRVxxhMrxRCSBUtA"/>
<div class="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wide shadow-sm">
                                    Season Essentials
                                </div>
</div>
<div class="p-6">
<div class="flex items-center gap-2 text-xs text-slate-500 mb-3">
<span>May 08, 2024</span>
<span>•</span>
<span>7 min read</span>
</div>
<h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                                    Top Sunscreens for Summer 2024
                                </h3>
<p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                                    Korean sunscreens are world-famous for a reason. Here are the top 5 formulas that feel like moisturizer and leave no white cast.
                                </p>
<a class="inline-flex items-center text-sm font-bold text-primary hover:text-blue-600 group/link" href="#">
                                    Read Story
                                    <span class="material-symbols-outlined ml-1 text-[18px] group-hover/link:translate-x-1 transition-transform">arrow_right_alt</span>
</a>
</div>
</article>
<!-- Card 4 -->
<article class="group bg-white dark:bg-slate-800 rounded-xl overflow-hidden border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none transition-all duration-300">
<div class="relative aspect-[16/10] overflow-hidden bg-slate-100">
<img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Minimalist packaging of skincare products on silk" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOkEsN5yILRjdIEpIMQCpX2XIjXXv4r89pUfc9CA5MTsyfk27zvfenyXMeZwK5Oi8UzSAcho8Kar3onX7CHvYXUHvQJqv984wt1qIMyLcAGaYBVq1iuG7WkUCcvIOgRjfgPkK2I06P2ktSEXyZYDSiU4tZo7nWalYG6vIBq7y6UOFPb_q54Siv2UwBx6oitdRqPzl_u5v9G57iIvf_VXq2npB3qXM-o4_Xd6JWNtv9bw2GW4_GAPVVZNwDHkToZMvryxEU02Burw"/>
<div class="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wide shadow-sm">
                                    Brand Spotlight
                                </div>
</div>
<div class="p-6">
<div class="flex items-center gap-2 text-xs text-slate-500 mb-3">
<span>May 05, 2024</span>
<span>•</span>
<span>6 min read</span>
</div>
<h3 class="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                                    The Rise of Clean Beauty in Seoul
                                </h3>
<p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 line-clamp-3">
                                    How new indie brands are challenging the giants by focusing on vegan, cruelty-free, and sustainable packaging without compromising efficacy.
                                </p>
<a class="inline-flex items-center text-sm font-bold text-primary hover:text-blue-600 group/link" href="#">
                                    Read Story
                                    <span class="material-symbols-outlined ml-1 text-[18px] group-hover/link:translate-x-1 transition-transform">arrow_right_alt</span>
</a>
</div>
</article>
</div>
<!-- Pagination -->
<div class="mt-12 flex justify-center gap-2">
<button class="size-10 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-primary hover:text-primary transition-colors">
<span class="material-symbols-outlined">chevron_left</span>
</button>
<button class="size-10 flex items-center justify-center rounded-lg bg-primary text-white font-medium">1</button>
<button class="size-10 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-primary hover:text-primary transition-colors">2</button>
<button class="size-10 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-primary hover:text-primary transition-colors">3</button>
<span class="flex items-center justify-center w-8 text-slate-400">...</span>
<button class="size-10 flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-primary hover:text-primary transition-colors">
<span class="material-symbols-outlined">chevron_right</span>
</button>
</div>
</div>
<!-- Right Sidebar -->
<aside class="w-full lg:w-1/3 flex flex-col gap-10">
<!-- Search Widget (Mobile moved to top, this is redundant but good for layout) -->
<div class="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
<h4 class="font-bold text-lg mb-4 text-slate-900 dark:text-white">Find a Topic</h4>
<div class="relative">
<input class="w-full pl-10 pr-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-900 border-none ring-1 ring-slate-200 dark:ring-slate-700 focus:ring-primary dark:focus:ring-primary text-sm" placeholder="Search articles..." type="text"/>
<span class="material-symbols-outlined absolute left-3 top-3 text-slate-400">search</span>
</div>
</div>
<!-- Popular Posts -->
<div class="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
<div class="flex items-center justify-between mb-6">
<h4 class="font-bold text-lg text-slate-900 dark:text-white">Trending Now</h4>
<span class="material-symbols-outlined text-rose-500">trending_up</span>
</div>
<div class="flex flex-col gap-6">
<!-- Trending Item 1 -->
<a class="group flex gap-4 items-start" href="#">
<span class="text-3xl font-black text-slate-200 dark:text-slate-700 leading-none group-hover:text-primary transition-colors">01</span>
<div>
<h5 class="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary leading-snug transition-colors">7 Toner Pads That Will Transform Your Morning Routine</h5>
<p class="text-xs text-slate-500 mt-1">Apr 28 • 3k views</p>
</div>
</a>
<!-- Trending Item 2 -->
<a class="group flex gap-4 items-start" href="#">
<span class="text-3xl font-black text-slate-200 dark:text-slate-700 leading-none group-hover:text-primary transition-colors">02</span>
<div>
<h5 class="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary leading-snug transition-colors">What is "Slugging" and Should You Try It?</h5>
<p class="text-xs text-slate-500 mt-1">Apr 22 • 2.5k views</p>
</div>
</a>
<!-- Trending Item 3 -->
<a class="group flex gap-4 items-start" href="#">
<span class="text-3xl font-black text-slate-200 dark:text-slate-700 leading-none group-hover:text-primary transition-colors">03</span>
<div>
<h5 class="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary leading-snug transition-colors">Innisfree vs. Etude: A Comprehensive Comparison</h5>
<p class="text-xs text-slate-500 mt-1">May 01 • 1.8k views</p>
</div>
</a>
</div>
</div>
<!-- Editor's Pick -->
<div class="relative rounded-2xl overflow-hidden group">
<img class="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Abstract aesthetic shot of serum bottle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7Ve61jKTvJeNvAYdw1OVGKtGyvS26aAlGdMn_aZ-uXTh4W4rx7oi9mQsmmag7zrptvHEPnkhyZHIJ9MBkAuIs3tE62tcSJbliTiliwMTduq6WWXgEhpLyCScvSVHmlVTMbTHUo-q6FiHovyqjoSyPbj_jDcHq4Uqq6nRmtzLW5wxC6549k5BSzzZ9ULWcUSL-a5uAuqJwRQj36TJsY4PbaPaETzjtvgJF3y_eiB9LgVzmsdeMmTjzn9r8tRW41S4UXKhreW9Xnw"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
<span class="text-xs font-bold bg-primary px-2 py-1 rounded w-fit mb-2">Editor's Pick</span>
<h4 class="font-bold text-xl leading-tight mb-2">The Ultimate Guide to Centella Asiatica</h4>
<p class="text-sm text-slate-300 line-clamp-2">Why this soothing herb is the secret weapon for sensitive skin types.</p>
</div>
</div>
<!-- Tags Cloud -->
<div class="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm">
<h4 class="font-bold text-lg mb-4 text-slate-900 dark:text-white">Popular Topics</h4>
<div class="flex flex-wrap gap-2">
<a class="px-3 py-1 bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors" href="#">#AcneCare</a>
<a class="px-3 py-1 bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors" href="#">#Hydration</a>
<a class="px-3 py-1 bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors" href="#">#SunProtection</a>
<a class="px-3 py-1 bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors" href="#">#AntiAging</a>
<a class="px-3 py-1 bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors" href="#">#SheetMasks</a>
<a class="px-3 py-1 bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 rounded text-xs font-medium hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors" href="#">#Vegan</a>
</div>
</div>
</aside>
</div>
</div>
<!-- Shop The Look / Visual Break -->
<section class="bg-slate-900 text-white py-16 my-8">
<div class="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
<div class="flex items-center justify-between mb-8">
<div>
<h3 class="text-2xl font-bold">Shop The Articles</h3>
<p class="text-slate-400 mt-2">Curated products mentioned in our latest stories.</p>
</div>
<a class="text-sm font-bold text-white hover:text-primary transition-colors flex items-center gap-1" href="#">
                        View All
                        <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
</a>
</div>
<div class="grid grid-cols-2 md:grid-cols-4 gap-6">
<!-- Product 1 -->
<div class="group cursor-pointer">
<div class="aspect-square bg-white rounded-lg p-4 flex items-center justify-center relative overflow-hidden">
<img class="h-full object-contain group-hover:scale-110 transition-transform duration-300" data-alt="Cosrx Snail Mucin bottle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWf_Xk72P7UY4yLt9lK7EPm-w0rRt1sL04s7fx55is929c5hmXKJNxJadIflqiEwJSEveGqD-5eCPXTLOa7_Wf-1NbX9EXOJHBmkIFW2zfMHXejUm-Z8jdhwPxI5EPyOE2Ygxkanijm2_1NN4izZyjg3HFWbSx9WUlwx2eyjR7CIkjY_rF5RwAglhIdg2NeJQJ_RVsLjMZlWfWmDC9QhtltWMQ9RdNX7Vv3-o7DUi4WmQMNa8flHOhNlCXwsbp-7PEwGPFcxBWZg"/>
<button class="absolute bottom-4 right-4 size-10 bg-primary rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all shadow-lg">
<span class="material-symbols-outlined text-[20px]">add_shopping_cart</span>
</button>
</div>
<div class="mt-3">
<h4 class="text-sm font-medium truncate">Advanced Snail 96 Mucin</h4>
<p class="text-slate-400 text-xs">$25.00</p>
</div>
</div>
<!-- Product 2 -->
<div class="group cursor-pointer">
<div class="aspect-square bg-white rounded-lg p-4 flex items-center justify-center relative overflow-hidden">
<img class="h-full object-contain group-hover:scale-110 transition-transform duration-300" data-alt="Minimalist toner bottle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjnkS8XS64MwjevqlMchklmG81DjbziYnCXxiWin8hByoTGMf1kAuehKzpAGkbDPDSGNKfzRfA4UXo_rWEy5G_zasxRsjr_yvd37kevrY79R7wIDVchWp_Zp5hU_vT1AhgrCJiMIQrbhk_tdBHY1XI9Po_1OtPgfJQ0EGddujv4C9ppAKObJtPhX2IdfjhLsSdT97oLYcc0vozi-kdluwSRhRiKC8IhlEv6WPLwGz9ErgL-KNt_Ujn0W4RE23II6vo9z4nUCIPJw"/>
<button class="absolute bottom-4 right-4 size-10 bg-primary rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all shadow-lg">
<span class="material-symbols-outlined text-[20px]">add_shopping_cart</span>
</button>
</div>
<div class="mt-3">
<h4 class="text-sm font-medium truncate">Rice Probiotics Sunscreen</h4>
<p class="text-slate-400 text-xs">$18.00</p>
</div>
</div>
<!-- Product 3 -->
<div class="group cursor-pointer">
<div class="aspect-square bg-white rounded-lg p-4 flex items-center justify-center relative overflow-hidden">
<img class="h-full object-contain group-hover:scale-110 transition-transform duration-300" data-alt="Serum dropper bottle" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuk6Q521YhqJ6EUk62NA84uThoYuVjJG0eFKwkR36b9GDnS4JbUgkpp7Wd2TOEgayegPm5et_zjTuKrCebCaV42Wd7uPjCC8XxAI4u_L0NQJQFQ_wPgf4oQCBUfGvkodTuyXz6Lo7Ql3Smk0PzBsIxnM9TkTDH2_LG5HD5Fpzvd2deOlu0IOKiQ6E2oRCErTzA6iTa3FAPfPiv3CFf2uZW3YfhAGj1cSbeX4Msrpn28m2tg2BogmJFKglsvT_apxA0hzOq_iZmhA"/>
<button class="absolute bottom-4 right-4 size-10 bg-primary rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all shadow-lg">
<span class="material-symbols-outlined text-[20px]">add_shopping_cart</span>
</button>
</div>
<div class="mt-3">
<h4 class="text-sm font-medium truncate">Glow Serum Propolis</h4>
<p class="text-slate-400 text-xs">$22.50</p>
</div>
</div>
<!-- Product 4 -->
<div class="group cursor-pointer">
<div class="aspect-square bg-white rounded-lg p-4 flex items-center justify-center relative overflow-hidden">
<img class="h-full object-contain group-hover:scale-110 transition-transform duration-300" data-alt="Cream jar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDzMH4elQ2iTKWkFbEr4IDOYfopl2jievGksGDZga433WRT1uF7ykTdRxxBdqx4r_CelBRhdmyk-HvnlbV8KLn6rxUyL7UQYlGi8nF4r68iPxSiQfm1fV-50sahAt2065DfnDkIyZcLN3boKczZxfFONSlHJfFU130UdAcmTZRdIGp7_-gkJQ3wZcEYyWpINyAiBVpdBwyIei_a7qZl_qMJ1aAyI9cH89P2XcUA2PmC4E9MylAjyYxFupBsxtPmusX97J7vkffO9w"/>
<button class="absolute bottom-4 right-4 size-10 bg-primary rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all shadow-lg">
<span class="material-symbols-outlined text-[20px]">add_shopping_cart</span>
</button>
</div>
<div class="mt-3">
<h4 class="text-sm font-medium truncate">Dynasty Cream</h4>
<p class="text-slate-400 text-xs">$29.00</p>
</div>
</div>
</div>
</div>
</section>
<!-- Newsletter -->
<section class="max-w-[1280px] w-full mx-auto px-4 sm:px-6 lg:px-8 pb-16">
<div class="bg-primary/5 dark:bg-slate-800 rounded-3xl p-8 lg:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-primary/10">
<div class="flex-1 text-center md:text-left">
<h2 class="text-3xl font-bold text-slate-900 dark:text-white mb-3">Join the K-Beauty Community</h2>
<p class="text-slate-600 dark:text-slate-400 text-lg">Get the latest skincare trends, exclusive drops, and expert tips delivered weekly.</p>
</div>
<div class="w-full md:w-auto min-w-[320px]">
<div class="flex flex-col gap-3">
<div class="flex gap-2">
<input class="flex-1 px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Enter your email" type="email"/>
<button class="bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-bold transition-colors">Subscribe</button>
</div>
<p class="text-xs text-slate-400 text-center md:text-left">We care about your data in our <a class="underline" href="#">privacy policy</a>.</p>
</div>
</div>
</div>
</section>
</main>
<!-- Simple Footer -->
<footer class="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12">
<div class="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
<div class="flex flex-col md:flex-row justify-between items-center gap-6">
<div class="flex items-center gap-2">
<div class="size-6 text-primary">
<span class="material-symbols-outlined">spa</span>
</div>
<span class="font-bold text-slate-900 dark:text-white">MyeongdongMart</span>
</div>
<div class="flex gap-8 text-sm text-slate-500">
<a class="hover:text-primary" href="#">Shop</a>
<a class="hover:text-primary" href="#">Journal</a>
<a class="hover:text-primary" href="#">About Us</a>
<a class="hover:text-primary" href="#">Contact</a>
</div>
<div class="text-sm text-slate-400">
                    © 2024 MyeongdongMart. All rights reserved.
                </div>
</div>
</div>
</footer>
</body></html>

<!-- Privacy Policy Page -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>MyeongdongMart - Privacy Policy</title>
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;700;900&amp;family=Noto+Sans:wght@400;500;700&amp;display=swap" rel="stylesheet"/>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Theme Configuration -->
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#2b7cee",
                        "background-light": "#f6f7f8",
                        "background-dark": "#101822",
                    },
                    fontFamily: {
                        "display": ["Inter", "sans-serif"]
                    },
                    borderRadius: {"DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px"},
                },
            },
        }
    </script>
</head>
<body class="bg-background-light dark:bg-background-dark font-display text-[#0d131b] dark:text-white transition-colors duration-200">
<div class="relative flex h-auto min-h-screen w-full flex-col overflow-x-hidden">
<!-- Header / Navigation -->
<header class="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-b-[#e7ecf3] dark:border-slate-800 bg-white dark:bg-[#1a2634] px-4 lg:px-10 py-3 shadow-sm">
<div class="flex items-center gap-8">
<div class="flex items-center gap-4 text-[#0d131b] dark:text-white cursor-pointer">
<div class="size-8 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
<span class="material-symbols-outlined text-2xl">eco</span>
</div>
<h2 class="text-[#0d131b] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">MyeongdongMart</h2>
</div>
<div class="hidden lg:flex items-center gap-9">
<a class="text-[#0d131b] dark:text-slate-300 hover:text-primary text-sm font-medium leading-normal transition-colors" href="#">Shop</a>
<a class="text-[#0d131b] dark:text-slate-300 hover:text-primary text-sm font-medium leading-normal transition-colors" href="#">Brands</a>
<a class="text-[#0d131b] dark:text-slate-300 hover:text-primary text-sm font-medium leading-normal transition-colors" href="#">Skincare</a>
<a class="text-[#0d131b] dark:text-slate-300 hover:text-primary text-sm font-medium leading-normal transition-colors" href="#">Makeup</a>
</div>
</div>
<div class="flex flex-1 justify-end gap-4 lg:gap-8">
<label class="hidden md:flex flex-col min-w-40 !h-10 max-w-64 group">
<div class="flex w-full flex-1 items-stretch rounded-lg h-full border border-transparent focus-within:border-primary/50 transition-colors">
<div class="text-[#4c6c9a] flex border-none bg-[#e7ecf3] dark:bg-slate-700 items-center justify-center pl-4 rounded-l-lg border-r-0">
<span class="material-symbols-outlined text-[20px]">search</span>
</div>
<input class="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg rounded-l-none border-none bg-[#e7ecf3] dark:bg-slate-700 dark:text-white text-[#0d131b] focus:outline-0 focus:ring-0 placeholder:text-[#4c6c9a] px-4 pl-2 text-sm font-normal leading-normal" placeholder="Search brands..." value=""/>
</div>
</label>
<div class="flex gap-2">
<button class="flex items-center justify-center overflow-hidden rounded-lg h-10 w-10 bg-[#e7ecf3] dark:bg-slate-700 hover:bg-primary/10 hover:text-primary transition-colors text-[#0d131b] dark:text-white">
<span class="material-symbols-outlined text-[20px]">shopping_cart</span>
</button>
<button class="flex items-center justify-center overflow-hidden rounded-lg h-10 w-10 bg-[#e7ecf3] dark:bg-slate-700 hover:bg-primary/10 hover:text-primary transition-colors text-[#0d131b] dark:text-white">
<span class="material-symbols-outlined text-[20px]">account_circle</span>
</button>
<button class="flex lg:hidden items-center justify-center overflow-hidden rounded-lg h-10 w-10 bg-[#e7ecf3] dark:bg-slate-700 text-[#0d131b] dark:text-white">
<span class="material-symbols-outlined text-[20px]">menu</span>
</button>
</div>
</div>
</header>
<!-- Main Layout -->
<main class="layout-container flex h-full grow flex-col py-8 px-4 lg:px-20 xl:px-40">
<div class="flex flex-col lg:flex-row gap-10 max-w-[1280px] mx-auto w-full">
<!-- Sticky Sidebar Navigation -->
<aside class="hidden lg:block w-full lg:w-1/4 min-w-[280px]">
<div class="sticky top-24 flex flex-col gap-3">
<p class="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 px-2">Table of Contents</p>
<a class="group flex items-center gap-4 rounded-lg border border-solid border-primary bg-primary/5 p-4 transition-all" href="#intro">
<div class="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-white text-xs font-bold">1</div>
<div class="flex grow flex-col">
<p class="text-primary text-sm font-bold leading-normal">Introduction</p>
<p class="text-primary/70 text-xs font-normal leading-normal">Overview of our commitment</p>
</div>
</a>
<a class="group flex items-center gap-4 rounded-lg border border-solid border-transparent hover:border-[#cfd9e7] hover:bg-white dark:hover:bg-slate-800 p-4 transition-all" href="#data-collection">
<div class="flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-300 group-hover:bg-primary/20 group-hover:text-primary text-xs font-bold transition-colors">2</div>
<div class="flex grow flex-col">
<p class="text-[#0d131b] dark:text-slate-200 text-sm font-medium leading-normal group-hover:text-primary transition-colors">Data We Collect</p>
<p class="text-[#4c6c9a] text-xs font-normal leading-normal">Profile, payment, and history</p>
</div>
</a>
<a class="group flex items-center gap-4 rounded-lg border border-solid border-transparent hover:border-[#cfd9e7] hover:bg-white dark:hover:bg-slate-800 p-4 transition-all" href="#ai-personalization">
<div class="flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-300 group-hover:bg-primary/20 group-hover:text-primary text-xs font-bold transition-colors">3</div>
<div class="flex grow flex-col">
<p class="text-[#0d131b] dark:text-slate-200 text-sm font-medium leading-normal group-hover:text-primary transition-colors">AI &amp; Personalization</p>
<p class="text-[#4c6c9a] text-xs font-normal leading-normal">K-Beauty recommendations</p>
</div>
</a>
<a class="group flex items-center gap-4 rounded-lg border border-solid border-transparent hover:border-[#cfd9e7] hover:bg-white dark:hover:bg-slate-800 p-4 transition-all" href="#user-rights">
<div class="flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-300 group-hover:bg-primary/20 group-hover:text-primary text-xs font-bold transition-colors">4</div>
<div class="flex grow flex-col">
<p class="text-[#0d131b] dark:text-slate-200 text-sm font-medium leading-normal group-hover:text-primary transition-colors">Your Rights</p>
<p class="text-[#4c6c9a] text-xs font-normal leading-normal">GDPR and CCPA</p>
</div>
</a>
<a class="group flex items-center gap-4 rounded-lg border border-solid border-transparent hover:border-[#cfd9e7] hover:bg-white dark:hover:bg-slate-800 p-4 transition-all" href="#contact">
<div class="flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-300 group-hover:bg-primary/20 group-hover:text-primary text-xs font-bold transition-colors">5</div>
<div class="flex grow flex-col">
<p class="text-[#0d131b] dark:text-slate-200 text-sm font-medium leading-normal group-hover:text-primary transition-colors">Contact Us</p>
<p class="text-[#4c6c9a] text-xs font-normal leading-normal">Get in touch</p>
</div>
</a>
<div class="mt-6 p-4 rounded-xl bg-[#2b7cee]/10 border border-[#2b7cee]/20">
<p class="text-primary text-xs font-bold mb-1">Need Help?</p>
<p class="text-slate-600 dark:text-slate-400 text-xs mb-3">Our support team is available 24/7.</p>
<button class="w-full text-xs font-bold text-white bg-primary py-2 rounded-lg hover:bg-primary/90 transition-colors">Contact Support</button>
</div>
</div>
</aside>
<!-- Main Content Area -->
<div class="flex flex-col flex-1 max-w-[960px]">
<!-- Page Heading -->
<div class="mb-10 pb-6 border-b border-slate-200 dark:border-slate-800">
<div class="flex flex-col gap-3">
<div class="flex items-center gap-2 mb-2">
<span class="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-bold">Legal</span>
<span class="text-slate-400 text-xs font-medium">Last Updated: October 24, 2023</span>
</div>
<h1 class="text-[#0d131b] dark:text-white text-4xl lg:text-5xl font-black leading-tight tracking-[-0.033em]">Privacy Policy</h1>
<p class="text-[#4c6c9a] dark:text-slate-400 text-lg font-normal leading-relaxed max-w-2xl mt-2">
                                We believe in transparency. This policy outlines how MyeongdongMart collects, uses, and protects your personal data while providing you with the best K-Beauty experience.
                            </p>
</div>
</div>
<!-- Section 1: Introduction -->
<section class="mb-12 scroll-mt-28" id="intro">
<div class="flex items-center gap-3 mb-4">
<span class="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary font-bold">1</span>
<h2 class="text-[#0d131b] dark:text-white text-2xl font-bold leading-tight">Introduction</h2>
</div>
<div class="bg-white dark:bg-[#1a2634] p-6 lg:p-8 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
<p class="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-4">
                                At MyeongdongMart, we are committed to protecting your privacy while delivering the best K-Beauty experience. This policy outlines how we handle your data with transparency and care. By using our platform, you agree to the collection and use of information in accordance with this policy.
                            </p>
<p class="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                                We value your trust and strive to present this policy in clear, plain language so you can make informed decisions about your data.
                            </p>
</div>
</section>
<!-- Section 2: Data We Collect -->
<section class="mb-12 scroll-mt-28" id="data-collection">
<div class="flex items-center gap-3 mb-4">
<span class="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 font-bold">2</span>
<h2 class="text-[#0d131b] dark:text-white text-2xl font-bold leading-tight">Data We Collect</h2>
</div>
<div class="bg-white dark:bg-[#1a2634] p-6 lg:p-8 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
<p class="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-6">
                                To provide our services, we collect information that you provide directly to us, as well as data collected automatically through your use of our platform.
                            </p>
<div class="grid md:grid-cols-2 gap-4">
<div class="p-4 rounded-lg bg-background-light dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
<div class="flex items-center gap-2 mb-2 text-[#0d131b] dark:text-white font-bold">
<span class="material-symbols-outlined text-primary">person</span>
<h3>Account Information</h3>
</div>
<p class="text-sm text-slate-500 dark:text-slate-400">Name, email address, shipping address, phone number, and skin profile preferences (e.g., "Dry", "Oily").</p>
</div>
<div class="p-4 rounded-lg bg-background-light dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
<div class="flex items-center gap-2 mb-2 text-[#0d131b] dark:text-white font-bold">
<span class="material-symbols-outlined text-primary">credit_card</span>
<h3>Payment Data</h3>
</div>
<p class="text-sm text-slate-500 dark:text-slate-400">Credit card details, billing address, and transaction history. Payment data is processed securely by third-party providers.</p>
</div>
<div class="p-4 rounded-lg bg-background-light dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
<div class="flex items-center gap-2 mb-2 text-[#0d131b] dark:text-white font-bold">
<span class="material-symbols-outlined text-primary">history</span>
<h3>Usage Data</h3>
</div>
<p class="text-sm text-slate-500 dark:text-slate-400">Products viewed, search queries, interaction with AI recommendations, and device information (IP address, browser type).</p>
</div>
<div class="p-4 rounded-lg bg-background-light dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
<div class="flex items-center gap-2 mb-2 text-[#0d131b] dark:text-white font-bold">
<span class="material-symbols-outlined text-primary">cookie</span>
<h3>Cookies</h3>
</div>
<p class="text-sm text-slate-500 dark:text-slate-400">We use cookies to remember your login state, cart contents, and preferences. You can control these in your browser settings.</p>
</div>
</div>
</div>
</section>
<!-- Section 3: AI & Personalization -->
<section class="mb-12 scroll-mt-28" id="ai-personalization">
<div class="flex items-center gap-3 mb-4">
<span class="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 font-bold">3</span>
<h2 class="text-[#0d131b] dark:text-white text-2xl font-bold leading-tight">AI &amp; Personalization</h2>
</div>
<div class="relative overflow-hidden bg-white dark:bg-[#1a2634] p-6 lg:p-8 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
<!-- Abstract gradient background decoration -->
<div class="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
<div class="relative z-10">
<p class="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-6">
                                    MyeongdongMart uses advanced AI algorithms to curate a personalized K-Beauty journey for you. Here is how your data powers our technology:
                                </p>
<ul class="flex flex-col gap-4">
<li class="flex gap-4">
<div class="mt-1 min-w-[20px]">
<span class="material-symbols-outlined text-primary text-xl">auto_awesome</span>
</div>
<div>
<h4 class="font-bold text-[#0d131b] dark:text-white text-sm">Skin Analysis</h4>
<p class="text-slate-500 dark:text-slate-400 text-sm mt-1">If you upload a selfie for analysis, our AI detects skin concerns (e.g., redness, pores) to recommend targeted treatments. This image is processed instantly and is not stored permanently on our servers.</p>
</div>
</li>
<li class="flex gap-4">
<div class="mt-1 min-w-[20px]">
<span class="material-symbols-outlined text-primary text-xl">recommend</span>
</div>
<div>
<h4 class="font-bold text-[#0d131b] dark:text-white text-sm">Product Recommendations</h4>
<p class="text-slate-500 dark:text-slate-400 text-sm mt-1">We analyze your purchase history and product reviews to suggest items that match your skin type and aesthetic preferences.</p>
</div>
</li>
</ul>
<div class="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/10">
<p class="text-xs font-medium text-primary flex items-center gap-2">
<span class="material-symbols-outlined text-sm">info</span>
                                        You can opt-out of AI-based personalization in your account settings at any time.
                                    </p>
</div>
</div>
</div>
</section>
<!-- Section 4: Your Rights -->
<section class="mb-12 scroll-mt-28" id="user-rights">
<div class="flex items-center gap-3 mb-4">
<span class="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 font-bold">4</span>
<h2 class="text-[#0d131b] dark:text-white text-2xl font-bold leading-tight">Your Rights &amp; Choices</h2>
</div>
<div class="bg-white dark:bg-[#1a2634] p-6 lg:p-8 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
<p class="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-6">
                                Depending on your location, you may have specific rights regarding your personal information under laws such as GDPR (Europe) and CCPA (California).
                            </p>
<div class="flex flex-col gap-3">
<div class="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg bg-background-light dark:bg-slate-800">
<div class="mb-2 sm:mb-0">
<p class="font-bold text-[#0d131b] dark:text-white text-sm">Access &amp; Portability</p>
<p class="text-xs text-slate-500 dark:text-slate-400">Request a copy of the data we hold about you.</p>
</div>
<button class="text-sm font-medium text-primary hover:text-primary/80 whitespace-nowrap">Request Access</button>
</div>
<div class="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg bg-background-light dark:bg-slate-800">
<div class="mb-2 sm:mb-0">
<p class="font-bold text-[#0d131b] dark:text-white text-sm">Correction &amp; Deletion</p>
<p class="text-xs text-slate-500 dark:text-slate-400">Update inaccurate data or request deletion of your account.</p>
</div>
<button class="text-sm font-medium text-primary hover:text-primary/80 whitespace-nowrap">Manage Account</button>
</div>
<div class="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg bg-background-light dark:bg-slate-800">
<div class="mb-2 sm:mb-0">
<p class="font-bold text-[#0d131b] dark:text-white text-sm">Marketing Preferences</p>
<p class="text-xs text-slate-500 dark:text-slate-400">Opt-out of email newsletters and push notifications.</p>
</div>
<button class="text-sm font-medium text-primary hover:text-primary/80 whitespace-nowrap">Update Prefs</button>
</div>
</div>
</div>
</section>
<!-- Section 5: Contact -->
<section class="mb-20 scroll-mt-28" id="contact">
<div class="flex items-center gap-3 mb-4">
<span class="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 font-bold">5</span>
<h2 class="text-[#0d131b] dark:text-white text-2xl font-bold leading-tight">Contact Us</h2>
</div>
<div class="bg-white dark:bg-[#1a2634] overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row">
<div class="p-8 md:w-2/3">
<p class="text-slate-600 dark:text-slate-300 text-base leading-relaxed mb-6">
                                    If you have any questions about this Privacy Policy or wish to exercise your rights, please contact our Data Protection Officer.
                                </p>
<div class="space-y-4">
<div class="flex items-start gap-3">
<span class="material-symbols-outlined text-primary mt-1">mail</span>
<div>
<p class="text-sm font-bold text-[#0d131b] dark:text-white">Email</p>
<a class="text-sm text-slate-500 hover:text-primary transition-colors" href="mailto:privacy@myeongdongmart.com">privacy@myeongdongmart.com</a>
</div>
</div>
<div class="flex items-start gap-3">
<span class="material-symbols-outlined text-primary mt-1">location_on</span>
<div>
<p class="text-sm font-bold text-[#0d131b] dark:text-white">Office Address</p>
<p class="text-sm text-slate-500">123 Teheran-ro, Gangnam-gu<br/>Seoul, South Korea 06234</p>
</div>
</div>
</div>
</div>
<div class="relative md:w-1/3 bg-slate-100 dark:bg-slate-800 min-h-[200px]">
<!-- Placeholder for a map or abstract graphic -->
<div class="absolute inset-0 bg-cover bg-center opacity-80" data-alt="Map showing location in Seoul, South Korea with a soft focus" style="background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuDbwyUgsFHaGQJSQRG-o1Ry-ayDtWLR-smuJ92eUkDZzyGm-ZsAcygIF5yujPrN-1iMaeYtpmFgg0qHRy3TIBaCPbPT29WJ8Fj3zT2mfBmRHUqALr9dxI08bk0nbSz4Gh82wjEJfHbV_ftKi2p0sb-M4ZyiBAnC6eQPX5Vzh7MDrDBUyz9AZ3F42wuVniRWuoomFuGca6ZttGC-Sy1vlMPF4_l_iOXCvRJGSCEl9hgDuFLmiZAnGDA2R7WT0l6qFz8Ss1dhi9226A');"></div>
<div class="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
<div class="absolute bottom-4 left-4 text-white text-xs font-bold flex items-center gap-1">
<span class="material-symbols-outlined text-sm" data-location="Seoul">map</span> View on Map
                                </div>
</div>
</div>
</section>
</div>
</div>
</main>
<!-- Footer -->
<footer class="bg-white dark:bg-[#1a2634] border-t border-slate-200 dark:border-slate-800 py-10 px-4 lg:px-40">
<div class="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
<div class="text-center md:text-left">
<p class="text-sm text-slate-500 dark:text-slate-400">© 2023 MyeongdongMart. All rights reserved.</p>
</div>
<div class="flex gap-6">
<a class="text-sm text-slate-500 dark:text-slate-400 hover:text-primary transition-colors" href="#">Terms of Service</a>
<a class="text-sm text-slate-500 dark:text-slate-400 hover:text-primary transition-colors font-bold text-primary" href="#">Privacy Policy</a>
<a class="text-sm text-slate-500 dark:text-slate-400 hover:text-primary transition-colors" href="#">Cookie Policy</a>
</div>
</div>
</footer>
</div>
</body></html>

<!-- Terms of Service Page -->
<!DOCTYPE html>

<html class="light" lang="en"><head>
<meta charset="utf-8"/>
<meta content="width=device-width, initial-scale=1.0" name="viewport"/>
<title>Terms of Service - MyeongdongMart</title>
<!-- Fonts -->
<link href="https://fonts.googleapis.com" rel="preconnect"/>
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;900&amp;display=swap" rel="stylesheet"/>
<!-- Material Symbols -->
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet"/>
<!-- Tailwind CSS -->
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<!-- Theme Configuration -->
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    colors: {
                        "primary": "#2b7cee",
                        "background-light": "#f6f7f8",
                        "background-dark": "#101822",
                    },
                    fontFamily: {
                        "display": ["Inter", "sans-serif"]
                    },
                    borderRadius: {"DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "full": "9999px"},
                },
            },
        }
    </script>
<style>
        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }
        /* Custom scrollbar for sidebar if needed */
        .no-scrollbar::-webkit-scrollbar {
            display: none;
        }
        .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
        }
    </style>
</head>
<body class="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 overflow-x-hidden antialiased">
<!-- Top Navigation Bar -->
<header class="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-[#101822]/90 backdrop-blur-md px-4 py-3 lg:px-10">
<div class="flex items-center gap-4 lg:gap-8">
<div class="flex items-center gap-3 text-slate-900 dark:text-white">
<div class="size-8 text-primary flex items-center justify-center">
<span class="material-symbols-outlined text-3xl">spa</span>
</div>
<h2 class="text-lg font-bold leading-tight tracking-tight">MyeongdongMart</h2>
</div>
<nav class="hidden lg:flex items-center gap-8">
<a class="text-sm font-medium leading-normal text-slate-700 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Shop</a>
<a class="text-sm font-medium leading-normal text-slate-700 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Brands</a>
<a class="text-sm font-medium leading-normal text-slate-700 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Skincare AI</a>
<a class="text-sm font-medium leading-normal text-slate-700 hover:text-primary dark:text-slate-300 dark:hover:text-primary transition-colors" href="#">Community</a>
</nav>
</div>
<div class="flex flex-1 justify-end gap-4 lg:gap-8">
<label class="hidden md:flex flex-col min-w-40 h-10 w-full max-w-64">
<div class="flex w-full flex-1 items-stretch rounded-lg bg-slate-100 dark:bg-slate-800 border border-transparent focus-within:border-primary/50 transition-colors">
<div class="flex items-center justify-center pl-3 text-slate-400">
<span class="material-symbols-outlined text-[20px]">search</span>
</div>
<input class="flex w-full min-w-0 flex-1 bg-transparent px-3 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none" placeholder="Search products..."/>
</div>
</label>
<div class="flex gap-2">
<button class="flex size-10 items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white transition-colors">
<span class="material-symbols-outlined text-[20px]">shopping_bag</span>
</button>
<button class="flex size-10 items-center justify-center rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-900 dark:text-white transition-colors">
<span class="material-symbols-outlined text-[20px]">person</span>
</button>
</div>
</div>
</header>
<main class="flex-1">
<div class="mx-auto max-w-7xl px-4 py-8 lg:px-8">
<!-- Breadcrumbs -->
<div class="flex flex-wrap gap-2 pb-6 text-sm">
<a class="text-slate-500 hover:text-primary dark:text-slate-400 font-medium" href="#">Home</a>
<span class="text-slate-400">/</span>
<a class="text-slate-500 hover:text-primary dark:text-slate-400 font-medium" href="#">Legal</a>
<span class="text-slate-400">/</span>
<span class="text-slate-900 dark:text-white font-medium">Terms of Service</span>
</div>
<div class="flex flex-col lg:flex-row gap-12">
<!-- Sidebar Navigation (Sticky) -->
<aside class="hidden lg:block w-64 flex-shrink-0">
<div class="sticky top-24 flex flex-col gap-6">
<div class="flex flex-col gap-1">
<h3 class="text-base font-bold text-slate-900 dark:text-white">Table of Contents</h3>
<p class="text-xs text-slate-500 dark:text-slate-400">Quick Navigation</p>
</div>
<nav class="flex flex-col gap-1">
<a class="flex items-center gap-3 rounded-lg bg-primary/10 px-3 py-2 text-primary font-medium transition-colors" href="#introduction">
<span class="text-sm">1. Introduction</span>
</a>
<a class="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors" href="#definitions">
<span class="text-sm">2. Definitions</span>
</a>
<a class="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors" href="#user-conduct">
<span class="text-sm">3. User Conduct</span>
</a>
<a class="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors" href="#intellectual-property">
<span class="text-sm">4. Intellectual Property</span>
</a>
<a class="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors" href="#payments">
<span class="text-sm">5. Payments &amp; Billing</span>
</a>
<a class="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors" href="#ai-disclaimer">
<span class="text-sm">6. AI Disclaimers</span>
</a>
<a class="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors" href="#liability">
<span class="text-sm">7. Limitation of Liability</span>
</a>
<a class="flex items-center gap-3 rounded-lg px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white transition-colors" href="#contact">
<span class="text-sm">8. Contact Us</span>
</a>
</nav>
<!-- Mini Support Card -->
<div class="mt-4 rounded-xl bg-slate-100 dark:bg-slate-800 p-4">
<p class="text-sm font-semibold text-slate-900 dark:text-white mb-1">Need help?</p>
<p class="text-xs text-slate-500 dark:text-slate-400 mb-3">Our support team is available 24/7 for your questions.</p>
<button class="w-full rounded-lg bg-white dark:bg-slate-700 py-2 text-xs font-bold text-slate-900 dark:text-white shadow-sm hover:shadow transition-shadow border border-slate-200 dark:border-slate-600">
                                Contact Support
                            </button>
</div>
</div>
</aside>
<!-- Main Content -->
<div class="flex-1 min-w-0">
<!-- Page Header -->
<div class="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
<div class="flex flex-col gap-2">
<h1 class="text-4xl font-black tracking-tight text-slate-900 dark:text-white">Terms of Service</h1>
<p class="text-slate-500 dark:text-slate-400">Last updated: October 24, 2023</p>
</div>
<div class="flex items-center gap-3">
<button class="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-primary/20 hover:bg-primary/90 transition-all">
<span class="material-symbols-outlined text-[18px]">download</span>
<span>Download PDF</span>
</button>
<button class="flex size-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">
<span class="material-symbols-outlined text-[20px]">share</span>
</button>
</div>
</div>
<!-- In-page Search -->
<div class="mb-10">
<label class="relative flex w-full items-center">
<div class="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none text-slate-400">
<span class="material-symbols-outlined text-[22px]">search</span>
</div>
<input class="block w-full rounded-xl border-none bg-slate-100 dark:bg-slate-800 py-3.5 pl-12 pr-4 text-slate-900 dark:text-white placeholder:text-slate-500 focus:ring-2 focus:ring-primary/50 transition-all" placeholder="Search specific terms (e.g., 'refund', 'privacy')..." type="text"/>
</label>
</div>
<!-- Terms Content -->
<div class="space-y-12 text-slate-700 dark:text-slate-300 leading-relaxed">
<!-- Section 1 -->
<section class="scroll-mt-28" id="introduction">
<h2 class="mb-4 text-2xl font-bold text-slate-900 dark:text-white">1. Introduction</h2>
<div class="rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-[#151e2a] p-6 shadow-sm">
<p class="mb-4">
                                    Welcome to MyeongdongMart. These Terms of Service ("Terms") govern your use of our website, mobile application, and services (collectively, the "Service"). By accessing or using our Service, you agree to be bound by these Terms.
                                </p>
<p>
                                    MyeongdongMart is a global e-commerce platform specializing in K-Beauty products, utilizing advanced Artificial Intelligence to provide personalized skincare recommendations. Please read these terms carefully. If you do not agree to these terms, you must not use our services.
                                </p>
</div>
</section>
<!-- Section 2 -->
<section class="scroll-mt-28" id="definitions">
<h2 class="mb-4 text-2xl font-bold text-slate-900 dark:text-white">2. Definitions</h2>
<div class="prose prose-slate dark:prose-invert max-w-none">
<p class="mb-4">To ensure clarity, certain terms used in this document are defined as follows:</p>
<ul class="list-disc pl-5 space-y-2 marker:text-primary">
<li><strong>"Account"</strong> means a unique account created for you to access our Service or parts of our Service.</li>
<li><strong>"AI Skin Analysis"</strong> refers to the feature within our Service that uses computer vision and machine learning algorithms to analyze user-uploaded photos for skincare recommendations.</li>
<li><strong>"Products"</strong> refers to the beauty and skincare items available for sale on MyeongdongMart.</li>
<li><strong>"User Content"</strong> refers to photos, reviews, and comments generated by you on the platform.</li>
</ul>
</div>
</section>
<!-- Section 3 -->
<section class="scroll-mt-28" id="user-conduct">
<h2 class="mb-4 text-2xl font-bold text-slate-900 dark:text-white">3. User Conduct</h2>
<p class="mb-4">
                                You agree to use the Service only for lawful purposes and in accordance with these Terms. You agree not to:
                            </p>
<div class="grid gap-4 md:grid-cols-2">
<div class="rounded-lg bg-slate-50 dark:bg-slate-800/50 p-5 border border-slate-100 dark:border-slate-800">
<div class="mb-2 flex items-center gap-2 text-red-500">
<span class="material-symbols-outlined">block</span>
<span class="font-bold text-sm uppercase">Prohibited</span>
</div>
<p class="text-sm">Upload content that is offensive, illegal, or violates the rights of others, including intellectual property rights.</p>
</div>
<div class="rounded-lg bg-slate-50 dark:bg-slate-800/50 p-5 border border-slate-100 dark:border-slate-800">
<div class="mb-2 flex items-center gap-2 text-red-500">
<span class="material-symbols-outlined">gpp_bad</span>
<span class="font-bold text-sm uppercase">Security</span>
</div>
<p class="text-sm">Attempt to interfere with the proper working of the Service, including hacking, scraping, or transmitting viruses.</p>
</div>
</div>
</section>
<!-- Section 4 -->
<section class="scroll-mt-28" id="intellectual-property">
<h2 class="mb-4 text-2xl font-bold text-slate-900 dark:text-white">4. Intellectual Property</h2>
<p class="mb-4">
                                The Service and its original content (excluding Content provided by you or other users), features, and functionality are and will remain the exclusive property of MyeongdongMart and its licensors.
                            </p>
<p>
                                By uploading photos for <strong>Skin Analysis</strong>, you grant MyeongdongMart a non-exclusive license to process these images solely for the purpose of providing recommendations. We do not sell your biometric data to third parties. Please refer to our Privacy Policy for more details.
                            </p>
</section>
<!-- Section 5 -->
<section class="scroll-mt-28" id="payments">
<h2 class="mb-4 text-2xl font-bold text-slate-900 dark:text-white">5. Payments &amp; Billing</h2>
<p class="mb-4">
                                All prices posted on the Service are subject to change without notice. The price charged for a product or service will be the price in effect at the time the order is placed.
                            </p>
<div class="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
<table class="w-full text-left text-sm">
<thead class="bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white">
<tr>
<th class="px-6 py-3 font-semibold">Currency</th>
<th class="px-6 py-3 font-semibold">Payment Methods</th>
<th class="px-6 py-3 font-semibold">Taxes</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-200 dark:divide-slate-700 bg-white dark:bg-[#151e2a]">
<tr>
<td class="px-6 py-4">USD, KRW, EUR, JPY</td>
<td class="px-6 py-4">Credit Card, PayPal, Apple Pay</td>
<td class="px-6 py-4">Calculated at checkout</td>
</tr>
</tbody>
</table>
</div>
</section>
<!-- Section 6 -->
<section class="scroll-mt-28" id="ai-disclaimer">
<div class="rounded-xl border-l-4 border-primary bg-primary/5 p-6 dark:bg-primary/10">
<div class="mb-2 flex items-center gap-2 text-primary">
<span class="material-symbols-outlined">smart_toy</span>
<h2 class="text-xl font-bold text-slate-900 dark:text-white">6. AI Disclaimers</h2>
</div>
<p class="mb-3 font-medium text-slate-900 dark:text-white">
                                    Not Medical Advice
                                </p>
<p class="mb-4 text-sm">
                                    The "Skincare Analysis" and "Product Recommendations" provided by MyeongdongMart's AI are for informational purposes only. The AI analysis is not a medical diagnosis and should not be used as a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
                                </p>
<p class="text-sm">
                                    We strive for accuracy but cannot guarantee that AI recommendations will work for every skin type or condition. MyeongdongMart is not liable for adverse reactions to recommended products.
                                </p>
</div>
</section>
<!-- Section 7 -->
<section class="scroll-mt-28" id="liability">
<h2 class="mb-4 text-2xl font-bold text-slate-900 dark:text-white">7. Limitation of Liability</h2>
<p>
                                In no event shall MyeongdongMart, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from (i) your access to or use of or inability to access or use the Service; (ii) any conduct or content of any third party on the Service.
                            </p>
</section>
<!-- Section 8 -->
<section class="scroll-mt-28" id="contact">
<h2 class="mb-4 text-2xl font-bold text-slate-900 dark:text-white">8. Contact Us</h2>
<p class="mb-6">
                                If you have any questions about these Terms, please contact us.
                            </p>
<div class="flex flex-col sm:flex-row gap-4">
<div class="flex flex-1 items-start gap-3 rounded-lg bg-white dark:bg-[#151e2a] p-4 shadow-sm border border-slate-100 dark:border-slate-800">
<div class="rounded-full bg-slate-100 dark:bg-slate-800 p-2 text-slate-600 dark:text-slate-400">
<span class="material-symbols-outlined text-[20px]">mail</span>
</div>
<div>
<p class="font-bold text-slate-900 dark:text-white">Email</p>
<p class="text-sm text-slate-500">legal@myeongdongmart.com</p>
</div>
</div>
<div class="flex flex-1 items-start gap-3 rounded-lg bg-white dark:bg-[#151e2a] p-4 shadow-sm border border-slate-100 dark:border-slate-800">
<div class="rounded-full bg-slate-100 dark:bg-slate-800 p-2 text-slate-600 dark:text-slate-400">
<span class="material-symbols-outlined text-[20px]">location_on</span>
</div>
<div>
<p class="font-bold text-slate-900 dark:text-white">Headquarters</p>
<p class="text-sm text-slate-500">Seoul, South Korea</p>
</div>
</div>
</div>
</section>
</div>
<!-- Footer Area within content (for mobile visual completion) -->
<div class="mt-20 border-t border-slate-200 dark:border-slate-800 pt-8">
<div class="flex flex-col justify-between gap-4 md:flex-row md:items-center">
<p class="text-sm text-slate-500">© 2023 MyeongdongMart. All rights reserved.</p>
<div class="flex gap-6">
<a class="text-sm text-slate-500 hover:text-primary transition-colors" href="#">Privacy Policy</a>
<a class="text-sm text-slate-500 hover:text-primary transition-colors" href="#">Cookie Policy</a>
</div>
</div>
</div>
</div>
</div>
</div>
</main>
<!-- Global Footer -->
<footer class="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#101822] py-12">
<div class="mx-auto max-w-7xl px-4 lg:px-8">
<div class="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
<div class="flex flex-col gap-4">
<div class="flex items-center gap-2 text-slate-900 dark:text-white">
<span class="material-symbols-outlined text-primary">spa</span>
<span class="text-lg font-bold">MyeongdongMart</span>
</div>
<p class="text-sm text-slate-500 dark:text-slate-400">Bringing the best of K-Beauty to the world with AI-powered personalization.</p>
</div>
<div>
<h4 class="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">Shop</h4>
<ul class="space-y-2 text-sm text-slate-500 dark:text-slate-400">
<li><a class="hover:text-primary transition-colors" href="#">Skincare</a></li>
<li><a class="hover:text-primary transition-colors" href="#">Makeup</a></li>
<li><a class="hover:text-primary transition-colors" href="#">New Arrivals</a></li>
<li><a class="hover:text-primary transition-colors" href="#">Best Sellers</a></li>
</ul>
</div>
<div>
<h4 class="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">Support</h4>
<ul class="space-y-2 text-sm text-slate-500 dark:text-slate-400">
<li><a class="hover:text-primary transition-colors" href="#">Help Center</a></li>
<li><a class="hover:text-primary transition-colors" href="#">Shipping &amp; Returns</a></li>
<li><a class="hover:text-primary transition-colors" href="#">Track Order</a></li>
<li><a class="hover:text-primary transition-colors" href="#">Contact Us</a></li>
</ul>
</div>
<div>
<h4 class="mb-4 text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">Legal</h4>
<ul class="space-y-2 text-sm text-slate-500 dark:text-slate-400">
<li><a class="text-primary font-medium" href="#">Terms of Service</a></li>
<li><a class="hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
<li><a class="hover:text-primary transition-colors" href="#">Cookie Settings</a></li>
</ul>
</div>
</div>
</div>
</footer>
</body></html>