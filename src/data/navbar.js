export const navbarData = [
    {
        name: "Start",
        path: "/",
        submenu: null,
    },
    {
        name: "O nas",
        path: "/o-nas",
        submenu: [
            {
                name: "O Teatrze",
                path: "/o-nas",
                description: "Poznaj historię i misję CTM Movimento",
            },
            {
                name: "Dołącz do nas",
                path: "/o-nas/dolacz",
                description: "Zapisz się do naszej szkoły tańca",
            },
        ],
    },
    {
        name: "Instruktorzy",
        path: "/instruktorzy",
        submenu: null,
    },
    {
        name: "Kalendarz",
        path: "/kalendarz",
        submenu: [
            {
                name: "Wszystkie",
                path: "/kalendarz",
                description: "Pełny kalendarz wydarzeń",
            },
            {
                name: "Aktualne",
                path: "/kalendarz/aktualne",
                description: "Nadchodzące wydarzenia",
            },
            {
                name: "Archiwalne",
                path: "/kalendarz/archiwalne",
                description: "Wcześniejsze wydarzenia",
            },
        ],
    },
    {
        name: "Spektakle",
        path: "/spektakle",
        submenu: null,
    },
    {
        name: "Galeria",
        path: "/galeria",
        submenu: null,
    },
];
