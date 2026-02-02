import thumb_1 from "./thumb_1.jpg";
import thumb_2 from "./thumb_2.jpg";
import thumb_3 from "./thumb_3.jpg";
import thumb_4 from "./thumb_4.jpg";
import thumb_5 from "./thumb_5.jpg";
import thumb_6 from "./thumb_6.jpg";
import thumb_7 from "./thumb_7.jpg";
import logo from "./logo.svg";
import hero_img from "./hero_img.png";

export { logo, hero_img };

export const aspectRatios = ["16:9", "1:1", "9:16"];

export const thumbnailStyles = ["Bold & Graphic", "Minimalist", "Photorealistic", "Illustrated", "Tech/Futuristic"];

export const colorSchemes = [
    { id: "vibrant", name: "Vibrant", colors: ["#FF6B6B", "#4ECDC4", "#45B7D1"] },
    { id: "sunset", name: "Sunset", colors: ["#FF8C42", "#FF3C38", "#A23B72"] },
    { id: "ocean", name: "Ocean", colors: ["#0077B6", "#00B4D8", "#90E0EF"] },
    { id: "forest", name: "Forest", colors: ["#2D6A4F", "#40916C", "#95D5B2"] },
    { id: "purple", name: "Purple Dream", colors: ["#7B2CBF", "#9D4EDD", "#C77DFF"] },
    { id: "monochrome", name: "Monochrome", colors: ["#212529", "#495057", "#ADB5BD"] },
    { id: "neon", name: "Neon", colors: ["#FF00FF", "#00FFFF", "#FFFF00"] },
    { id: "pastel", name: "Pastel", colors: ["#FFB5A7", "#FCD5CE", "#F8EDEB"] },
];

export const dummyThumbnails = [
    {
        _id: "69451ff3c9ea67e4c930f6a6",
        title: "Top smartwatch under 1499",
        style: "Bold & Graphic",
        aspect_ratio: "16:9",
        color_scheme: "vibrant",
        text_overlay: true,
        image_url: thumb_1,
        user_prompt: "add multiple smartwatches",
        isGenerating: false,
        createdAt: "2025-12-19T09:50:43.727Z",
    },
    {
        _id: "69451d5bc9ea67e4c930f698",
        title: "Learn How to make 100k in 10 days",
        style: "Bold & Graphic",
        aspect_ratio: "16:9",
        color_scheme: "vibrant",
        text_overlay: true,
        image_url: thumb_2,
        user_prompt: "add cash images graph and etc",
        isGenerating: false,
        createdAt: "2025-12-19T09:39:39.971Z",
    },
    {
        _id: "6943fb409fa048268a04f105",
        title: "Learn NextJS 16 with a Project",
        style: "Bold & Graphic",
        aspect_ratio: "16:9",
        color_scheme: "vibrant",
        text_overlay: true,
        image_url: thumb_3,
        user_prompt: "add human with laptop",
        isGenerating: false,
        createdAt: "2025-12-18T13:01:52.205Z",
    },
    {
        _id: "6943e8c763d3d5ec3e4f5c8c",
        title: "Learn how to use Photoshop",
        style: "Bold & Graphic",
        aspect_ratio: "16:9",
        color_scheme: "vibrant",
        text_overlay: true,
        image_url: thumb_4,
        user_prompt: "",
        isGenerating: false,
        createdAt: "2025-12-18T11:43:03.281Z",
    },
    {
        _id: "6943e2220611d25b40e529b3",
        title: "Make Burger in 30 min",
        style: "Photorealistic",
        aspect_ratio: "1:1",
        color_scheme: "vibrant",
        text_overlay: true,
        image_url: thumb_5,
        isGenerating: false,
        createdAt: "2025-12-18T11:14:42.466Z",
    },
    {
        _id: "6943e04c0611d25b40e529ac",
        title: "Learn Full Stack Development",
        style: "Bold & Graphic",
        aspect_ratio: "16:9",
        color_scheme: "vibrant",
        text_overlay: true,
        image_url: thumb_6,
        isGenerating: false,
        createdAt: "2025-12-18T11:06:52.555Z",
    },
    {
        _id: "6943d68d5b9fed7040154a0f",
        title: "Learn ReactJS in 2 hours",
        style: "Bold & Graphic",
        aspect_ratio: "16:9",
        color_scheme: "ocean",
        text_overlay: true,
        image_url: thumb_7,
        isGenerating: false,
        createdAt: "2025-12-18T10:25:17.135Z",
    },
];
export const yt_html = `
    <!DOCTYPE html>
    <html lang="en">
        <head>
            <meta charset="UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0" />
            <title>YouTube - Clone</title>
            <script src="https://cdn.tailwindcss.com"></script>
            <script>
                tailwind.config = { darkMode: 'class', theme: { extend: { colors: { yt: '#0f0f0f', yt2: '#181818', ytBorder: '#303030', }, }, }, };
            </script>
            <script src="https://unpkg.com/lucide@latest"></script>
        </head>
        <body class="dark bg-yt text-white font-sans">
            <header class="fixed top-0 left-0 right-0 z-50 bg-yt flex items-center justify-between px-4 h-14">
                <div class="flex items-center gap-4">
                    <i data-lucide="menu"></i>
                    <div class="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" width="93" height="20" viewBox="0 0 93 20">
                            <g> <path d="M14.4848 20C14.4848 20 23.5695 20 25.8229 19.4C27.0917 19.06 28.0459 18.08 28.3808 16.87C29 14.65 29 9.98 29 9.98C29 9.98 29 5.34 28.3808 3.14C28.0459 1.9 27.0917 0.94 25.8229 0.61C23.5695 0 14.4848 0 14.4848 0C14.4848 0 5.42037 0 3.17711 0.61C1.9286 0.94 0.954148 1.9 0.59888 3.14C0 5.34 0 9.98 0 9.98C0 9.98 0 14.65 0.59888 16.87C0.954148 18.08 1.9286 19.06 3.17711 19.4C5.42037 20 14.4848 20 14.4848 20Z" fill="#FF0033"></path> <path d="M19 10L11.5 5.75V14.25L19 10Z" fill="white"></path> </g>
                        </svg>
                    </div>
                </div>
                <div class="flex items-center w-[45%] max-sm:hidden">
                    <input type="text" placeholder="Search" class="w-full px-4 py-2 bg-yt2 border border-ytBorder rounded-l-full focus:outline-none" />
                    <button class="px-5 py-2 bg-yt2 border border-ytBorder rounded-r-full">
                        <i data-lucide="search"></i>
                    </button>
                </div>
                <div class="flex items-center gap-4">
                    <i data-lucide="bell"></i>
                    <img src="https://i.pravatar.cc/40" class="size-8 rounded-full" />
                </div>
            </header>
            <div class="flex pt-14">
                <aside class="fixed left-0 top-14 bottom-0 w-60 bg-yt px-3 py-4 overflow-y-auto hidden lg:block">
                    <nav class="space-y-2 text-sm">
                        <a class="flex items-center gap-4 px-3 py-2 rounded-lg bg-yt2"><i data-lucide="home"></i> Home</a>
                        <a class="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-yt2"><i data-lucide="play-square"></i> Shorts</a>
                        <a class="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-yt2"><i data-lucide="rss"></i> Subscriptions</a>
                        <hr class="border-ytBorder" />
                        <a class="flex items-center gap-4 px-3 py-2 rounded-lg hover:bg-yt2"><i data-lucide="library"></i> Library</a>
                    </nav>
                </aside>
                <main class="lg:ml-60 w-full px-6 py-6">
                    <section class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                         <article>
                            <div class="relative aspect-video">
                                <img src="%%THUMBNAIL_URL%%" class="rounded-xl w-full h-full object-cover" />
                            </div>
                            <div class="flex gap-3 mt-3">
                                <img src="https://i.pravatar.cc/36?4" class="rounded-full h-9 w-9" />
                                <div>
                                    <h3 class="font-semibold line-clamp-2">%%TITLE%%</h3>
                                    <p class="text-sm text-gray-400">GreatStack</p>
                                    <p class="text-sm text-gray-400">2.1M views • 2 hours ago</p>
                                </div>
                            </div>
                        </article>
                        <article>
                            <img src="https://picsum.photos/600/340?1" class="rounded-xl" />
                            <div class="flex gap-3 mt-3">
                                <img src="https://i.pravatar.cc/36?1" class="rounded-full h-9 w-9" />
                                <div>
                                    <h3 class="font-semibold line-clamp-2">React Tutorial for Beginners</h3>
                                    <p class="text-sm text-gray-400">Code Master</p>
                                    <p class="text-sm text-gray-400">12K views • 23 hours ago</p>
                                </div>
                            </div>
                        </article>
                    </section>
                </main>
            </div>
            <script>
                lucide.createIcons();
            </script>
        </body>
    </html>
`;
