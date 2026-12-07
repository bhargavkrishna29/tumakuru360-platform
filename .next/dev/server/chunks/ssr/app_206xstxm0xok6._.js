(()=>{"use strict";module.exports=["[project]/app/data.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "demos",
    ()=>demos
]);
const demos = [
    {
        kind: 'clinic',
        label: 'Healthcare',
        icon: '✚',
        name: 'Sri Health Clinic',
        kannada: 'ಆರೋಗ್ಯ ಸೇವೆಗಳು',
        theme: 'clinic',
        tag: 'Care for your whole family.',
        description: 'A clear, friendly website for local clinics and healthcare practices.',
        items: [
            [
                'General consultation',
                'Routine visits and health guidance'
            ],
            [
                'Child health',
                'Family-focused care'
            ],
            [
                'Preventive care',
                'Health check-up enquiries'
            ]
        ],
        details: [
            [
                'Opening hours',
                'Mon–Sat · sample hours 9 AM–1 PM'
            ],
            [
                'Location',
                'Tumakuru · sample location'
            ]
        ],
        cta: 'Appointment enquiry'
    },
    {
        kind: 'restaurant',
        label: 'Restaurants',
        icon: '✳',
        name: 'Namma Ruchi',
        kannada: 'ನಮ್ಮ ರುಚಿ',
        theme: 'restaurant',
        tag: 'The taste of Karnataka.',
        description: 'A mobile-first menu and restaurant website for local food businesses.',
        items: [
            [
                'Masala dosa',
                '₹70 · sample price'
            ],
            [
                'South Indian meals',
                '₹140 · sample price'
            ],
            [
                'Idli vada',
                '₹60 · sample price'
            ]
        ],
        details: [
            [
                'Cuisine',
                'South Indian vegetarian'
            ],
            [
                'Opening hours',
                'Daily · sample hours 8 AM–9 PM'
            ]
        ],
        cta: 'Food order enquiry'
    },
    {
        kind: 'marriage-hall',
        label: 'Marriage halls',
        icon: '◇',
        name: 'Sri Lakshmi Convention Hall',
        kannada: 'ಕಲ್ಯಾಣ ಮಂಟಪ',
        theme: 'hall',
        tag: 'A beautiful beginning.',
        description: 'An elegant venue showcase for weddings and celebrations.',
        items: [
            [
                'Main hall',
                'Sample capacity: 500 guests'
            ],
            [
                'Dining area',
                'Sample capacity: 200 guests'
            ],
            [
                'Guest rooms',
                'Sample facility: 8 rooms'
            ]
        ],
        details: [
            [
                'Events',
                'Weddings and family celebrations'
            ],
            [
                'Location',
                'Tumakuru · sample location'
            ]
        ],
        cta: 'Venue booking enquiry'
    }
];
}),"[project]/app/directory/page.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Directory
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/data.ts [app-ssr] (ecmascript)");
'use client';
;
;
;
;
const categoryFromUrl = {
    healthcare: 'Healthcare',
    restaurants: 'Restaurants',
    'marriage-halls': 'Marriage halls'
};
function Directory() {
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [category, setCategory] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('All');
    const [kn, setKn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const key = new URLSearchParams(location.search).get('category');
        if (key && Object.prototype.hasOwnProperty.call(categoryFromUrl, key)) setCategory(categoryFromUrl[key]);
    }, []);
    const shown = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["demos"].filter((d)=>(category === 'All' || d.label === category) && [
            d.name,
            d.label,
            d.description,
            d.kannada
        ].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "nav",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "/",
                        className: "brand",
                        "aria-label": "Tumakuru360 home",
                        children: [
                            "Tumakuru",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "360"
                            }, void 0, false, {
                                fileName: "[project]/app/directory/page.tsx",
                                lineNumber: 6,
                                columnNumber: 607
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/directory/page.tsx",
                        lineNumber: 6,
                        columnNumber: 539
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        className: "language",
                        onClick: ()=>setKn(!kn),
                        "aria-pressed": kn,
                        children: kn ? 'English' : 'ಕನ್ನಡ'
                    }, void 0, false, {
                        fileName: "[project]/app/directory/page.tsx",
                        lineNumber: 6,
                        columnNumber: 627
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/directory/page.tsx",
                lineNumber: 6,
                columnNumber: 515
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "hero",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "wrap",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "eyebrow",
                                    children: "TUMAKURU • KARNATAKA • INDIA"
                                }, void 0, false, {
                                    fileName: "[project]/app/directory/page.tsx",
                                    lineNumber: 6,
                                    columnNumber: 793
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "kannada",
                                    lang: "kn",
                                    children: "ನಮ್ಮ ಊರು. ನಮ್ಮ ಹೆಮ್ಮೆ."
                                }, void 0, false, {
                                    fileName: "[project]/app/directory/page.tsx",
                                    lineNumber: 6,
                                    columnNumber: 848
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    children: kn ? 'ನಮ್ಮ ತುಮಕೂರನ್ನು ಅನ್ವೇಷಿಸಿ' : 'Your city. Everything connected.'
                                }, void 0, false, {
                                    fileName: "[project]/app/directory/page.tsx",
                                    lineNumber: 6,
                                    columnNumber: 907
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: kn ? 'ಸ್ಥಳೀಯ ವ್ಯಾಪಾರ ಮತ್ತು ಸೇವೆಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.' : 'Discover local businesses, services and opportunities — all in one place.'
                                }, void 0, false, {
                                    fileName: "[project]/app/directory/page.tsx",
                                    lineNumber: 6,
                                    columnNumber: 983
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "search",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            "aria-hidden": "true",
                                            children: "⌕"
                                        }, void 0, false, {
                                            fileName: "[project]/app/directory/page.tsx",
                                            lineNumber: 6,
                                            columnNumber: 1141
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            "aria-label": "Search sample businesses",
                                            placeholder: kn ? 'ವ್ಯಾಪಾರಗಳನ್ನು ಹುಡುಕಿ' : 'Search clinics, restaurants, venues…',
                                            value: query,
                                            onChange: (e)=>setQuery(e.target.value)
                                        }, void 0, false, {
                                            fileName: "[project]/app/directory/page.tsx",
                                            lineNumber: 6,
                                            columnNumber: 1174
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/directory/page.tsx",
                                    lineNumber: 6,
                                    columnNumber: 1115
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "small",
                                    children: "Development preview · fictional demo businesses"
                                }, void 0, false, {
                                    fileName: "[project]/app/directory/page.tsx",
                                    lineNumber: 6,
                                    columnNumber: 1360
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/directory/page.tsx",
                            lineNumber: 6,
                            columnNumber: 771
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/directory/page.tsx",
                        lineNumber: 6,
                        columnNumber: 745
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "wrap section",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "sectionhead",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "eyebrow",
                                                children: "EXPLORE"
                                            }, void 0, false, {
                                                fileName: "[project]/app/directory/page.tsx",
                                                lineNumber: 6,
                                                columnNumber: 1516
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                children: kn ? 'ಸ್ಥಳೀಯ ವ್ಯಾಪಾರಗಳು' : 'Discover local businesses'
                                            }, void 0, false, {
                                                fileName: "[project]/app/directory/page.tsx",
                                                lineNumber: 6,
                                                columnNumber: 1550
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/directory/page.tsx",
                                        lineNumber: 6,
                                        columnNumber: 1511
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "small",
                                        children: [
                                            shown.length,
                                            " demo listings"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/directory/page.tsx",
                                        lineNumber: 6,
                                        columnNumber: 1617
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/directory/page.tsx",
                                lineNumber: 6,
                                columnNumber: 1482
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "filters",
                                "aria-label": "Categories",
                                children: [
                                    'All',
                                    ...__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["demos"].map((d)=>d.label)
                                ].map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: category === c ? 'active' : '',
                                        onClick: ()=>setCategory(c),
                                        "aria-pressed": category === c,
                                        children: c
                                    }, c, false, {
                                        fileName: "[project]/app/directory/page.tsx",
                                        lineNumber: 6,
                                        columnNumber: 1772
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/directory/page.tsx",
                                lineNumber: 6,
                                columnNumber: 1682
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cards",
                                children: shown.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        className: "listing",
                                        href: `/demo/${d.kind}/`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `art ${d.theme}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        "aria-hidden": "true",
                                                        children: d.icon
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/directory/page.tsx",
                                                        lineNumber: 6,
                                                        columnNumber: 2038
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("small", {
                                                        children: d.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/directory/page.tsx",
                                                        lineNumber: 6,
                                                        columnNumber: 2078
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/directory/page.tsx",
                                                lineNumber: 6,
                                                columnNumber: 2004
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "listingbody",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "small",
                                                        children: [
                                                            "DEMO · ",
                                                            d.label
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/app/directory/page.tsx",
                                                        lineNumber: 6,
                                                        columnNumber: 2137
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        children: d.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/directory/page.tsx",
                                                        lineNumber: 6,
                                                        columnNumber: 2178
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        children: d.description
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/directory/page.tsx",
                                                        lineNumber: 6,
                                                        columnNumber: 2195
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: "Explore sample website →"
                                                    }, void 0, false, {
                                                        fileName: "[project]/app/directory/page.tsx",
                                                        lineNumber: 6,
                                                        columnNumber: 2217
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/app/directory/page.tsx",
                                                lineNumber: 6,
                                                columnNumber: 2108
                                            }, this)
                                        ]
                                    }, d.kind, true, {
                                        fileName: "[project]/app/directory/page.tsx",
                                        lineNumber: 6,
                                        columnNumber: 1939
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/directory/page.tsx",
                                lineNumber: 6,
                                columnNumber: 1902
                            }, this),
                            !shown.length && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                role: "status",
                                children: "No matching demo listings. Try a different search."
                            }, void 0, false, {
                                fileName: "[project]/app/directory/page.tsx",
                                lineNumber: 6,
                                columnNumber: 2295
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/directory/page.tsx",
                        lineNumber: 6,
                        columnNumber: 1448
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "wrap callout",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "eyebrow",
                                children: "FOR LOCAL BUSINESSES"
                            }, void 0, false, {
                                fileName: "[project]/app/directory/page.tsx",
                                lineNumber: 6,
                                columnNumber: 2411
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Grow with Tumakuru360."
                            }, void 0, false, {
                                fileName: "[project]/app/directory/page.tsx",
                                lineNumber: 6,
                                columnNumber: 2458
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "Professional websites, digital menus and simple booking tools. More features are on the way."
                            }, void 0, false, {
                                fileName: "[project]/app/directory/page.tsx",
                                lineNumber: 6,
                                columnNumber: 2489
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/directory/page.tsx",
                        lineNumber: 6,
                        columnNumber: 2377
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/directory/page.tsx",
                lineNumber: 6,
                columnNumber: 739
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                children: "© 2026 Tumakuru360 · Powered by Bhargav Engineering · Development preview"
            }, void 0, false, {
                fileName: "[project]/app/directory/page.tsx",
                lineNumber: 6,
                columnNumber: 2605
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/directory/page.tsx",
        lineNumber: 6,
        columnNumber: 513
    }, this);
}
})];})()

//# sourceMappingURL=app_206xstxm0xok6._.js.map