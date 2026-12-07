module.exports=["[project]/app/data.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {
"use strict";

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
}),"[project]/app/demo/[kind]/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Demo,
    "dynamicParams",
    ()=>dynamicParams,
    "generateStaticParams",
    ()=>generateStaticParams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/data.ts [app-rsc] (ecmascript)");
;
;
;
;
function generateStaticParams() {
    return __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["demos"].map((d)=>({
            kind: d.kind
        }));
}
const dynamicParams = false;
async function Demo({ params }) {
    const { kind } = await params;
    const d = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["demos"].find((x)=>x.kind === kind);
    if (!d) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                className: "nav",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                        href: "/",
                        className: "brand",
                        "aria-label": "Tumakuru360 home",
                        children: [
                            "Tumakuru",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                children: "360"
                            }, void 0, false, {
                                fileName: "[project]/app/demo/[kind]/page.tsx",
                                lineNumber: 6,
                                columnNumber: 259
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/demo/[kind]/page.tsx",
                        lineNumber: 6,
                        columnNumber: 191
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        href: "/directory/",
                        children: "← Directory"
                    }, void 0, false, {
                        fileName: "[project]/app/demo/[kind]/page.tsx",
                        lineNumber: 6,
                        columnNumber: 279
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/demo/[kind]/page.tsx",
                lineNumber: 6,
                columnNumber: 167
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "demo",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: `demohero ${d.theme}`,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "wrap",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "eyebrow",
                                    children: "FICTIONAL BUSINESS • WEBSITE DEMO"
                                }, void 0, false, {
                                    fileName: "[project]/app/demo/[kind]/page.tsx",
                                    lineNumber: 6,
                                    columnNumber: 419
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "demoicon",
                                    "aria-hidden": "true",
                                    children: d.icon
                                }, void 0, false, {
                                    fileName: "[project]/app/demo/[kind]/page.tsx",
                                    lineNumber: 6,
                                    columnNumber: 479
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    lang: "kn",
                                    children: d.kannada
                                }, void 0, false, {
                                    fileName: "[project]/app/demo/[kind]/page.tsx",
                                    lineNumber: 6,
                                    columnNumber: 540
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                    children: d.name
                                }, void 0, false, {
                                    fileName: "[project]/app/demo/[kind]/page.tsx",
                                    lineNumber: 6,
                                    columnNumber: 568
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    children: d.tag
                                }, void 0, false, {
                                    fileName: "[project]/app/demo/[kind]/page.tsx",
                                    lineNumber: 6,
                                    columnNumber: 585
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    children: d.description
                                }, void 0, false, {
                                    fileName: "[project]/app/demo/[kind]/page.tsx",
                                    lineNumber: 6,
                                    columnNumber: 601
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    className: "cta",
                                    href: "#enquiry",
                                    children: d.cta
                                }, void 0, false, {
                                    fileName: "[project]/app/demo/[kind]/page.tsx",
                                    lineNumber: 6,
                                    columnNumber: 623
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/demo/[kind]/page.tsx",
                            lineNumber: 6,
                            columnNumber: 397
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/demo/[kind]/page.tsx",
                        lineNumber: 6,
                        columnNumber: 354
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "wrap section",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "eyebrow",
                                children: "DISCOVER"
                            }, void 0, false, {
                                fileName: "[project]/app/demo/[kind]/page.tsx",
                                lineNumber: 6,
                                columnNumber: 719
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: d.kind === 'restaurant' ? 'Sample menu' : d.kind === 'clinic' ? 'Sample services' : 'Sample facilities'
                            }, void 0, false, {
                                fileName: "[project]/app/demo/[kind]/page.tsx",
                                lineNumber: 6,
                                columnNumber: 754
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cards",
                                children: d.items.map(([title, desc])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                        className: "info",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                children: title
                                            }, void 0, false, {
                                                fileName: "[project]/app/demo/[kind]/page.tsx",
                                                lineNumber: 6,
                                                columnNumber: 946
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: desc
                                            }, void 0, false, {
                                                fileName: "[project]/app/demo/[kind]/page.tsx",
                                                lineNumber: 6,
                                                columnNumber: 962
                                            }, this)
                                        ]
                                    }, title, true, {
                                        fileName: "[project]/app/demo/[kind]/page.tsx",
                                        lineNumber: 6,
                                        columnNumber: 908
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/demo/[kind]/page.tsx",
                                lineNumber: 6,
                                columnNumber: 856
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/demo/[kind]/page.tsx",
                        lineNumber: 6,
                        columnNumber: 685
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "wrap section",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: "Business information"
                            }, void 0, false, {
                                fileName: "[project]/app/demo/[kind]/page.tsx",
                                lineNumber: 6,
                                columnNumber: 1037
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "cards",
                                children: d.details.map(([title, desc])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("article", {
                                        className: "info",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                children: title
                                            }, void 0, false, {
                                                fileName: "[project]/app/demo/[kind]/page.tsx",
                                                lineNumber: 6,
                                                columnNumber: 1158
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                children: desc
                                            }, void 0, false, {
                                                fileName: "[project]/app/demo/[kind]/page.tsx",
                                                lineNumber: 6,
                                                columnNumber: 1174
                                            }, this)
                                        ]
                                    }, title, true, {
                                        fileName: "[project]/app/demo/[kind]/page.tsx",
                                        lineNumber: 6,
                                        columnNumber: 1120
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/app/demo/[kind]/page.tsx",
                                lineNumber: 6,
                                columnNumber: 1066
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/demo/[kind]/page.tsx",
                        lineNumber: 6,
                        columnNumber: 1003
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        id: "enquiry",
                        className: "wrap callout",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                children: d.cta
                            }, void 0, false, {
                                fileName: "[project]/app/demo/[kind]/page.tsx",
                                lineNumber: 6,
                                columnNumber: 1262
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: "This is a demonstration only. Real contact details, bookings and payments will be added after a customer agrees to use the template. No information is collected."
                            }, void 0, false, {
                                fileName: "[project]/app/demo/[kind]/page.tsx",
                                lineNumber: 6,
                                columnNumber: 1278
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                href: "/directory/",
                                children: "Return to directory →"
                            }, void 0, false, {
                                fileName: "[project]/app/demo/[kind]/page.tsx",
                                lineNumber: 6,
                                columnNumber: 1446
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/demo/[kind]/page.tsx",
                        lineNumber: 6,
                        columnNumber: 1215
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/demo/[kind]/page.tsx",
                lineNumber: 6,
                columnNumber: 331
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                children: "Sample website · Not an operating business · Tumakuru360"
            }, void 0, false, {
                fileName: "[project]/app/demo/[kind]/page.tsx",
                lineNumber: 6,
                columnNumber: 1516
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/demo/[kind]/page.tsx",
        lineNumber: 6,
        columnNumber: 165
    }, this);
}
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/app/demo/[kind]/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/demo/[kind]/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0xr_qcc9g_zud._.js.map