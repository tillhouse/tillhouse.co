/*! Ship It! (c) 2026 Tillhouse Ventures (Jeremy Tillman). All rights reserved. Proprietary: copying, redistribution or resale is prohibited. https://tillhouse.co */
const Ve={passive:"live",balanced:"beta",assertive:"prototype"},ve="We're running research on this site. Explore as usual and we'll ask a few quick questions. Tap the leaf any time to tell us what you think.",Pt=200,zt={prototype:{mode:"prototype",autoOpenDelayMs:0,bubbleStyle:"pulse",intro:{enabled:!0,scope:"session",delayMs:3e3,noActionMs:1e4,text:ve}},beta:{mode:"beta",autoOpenDelayMs:3e3,bubbleStyle:"subtle_pulse",intro:{enabled:!0,scope:"user",delayMs:3e3,noActionMs:1e4,text:ve}},live:{mode:"live",autoOpenDelayMs:null,bubbleStyle:"static",intro:{enabled:!1,scope:"user",delayMs:3e3,noActionMs:1e4,text:ve}}},Dt="live";function Lt(s){return s==="prototype"||s==="beta"||s==="live"}function qt(s){return Lt(s)?s:typeof s=="string"&&Object.hasOwn(Ve,s)?Ve[s]:null}function Fe({introText:s,mode:e,showIntro:t}={}){const n=zt[qt(e)??Dt],i=s?.trim().slice(0,Pt);return{...n,intro:{...n.intro,enabled:typeof t=="boolean"?t:n.intro.enabled,text:i||n.intro.text}}}function gt(s){try{const e=typeof window<"u"?window:globalThis;return s==="session"?e.sessionStorage:e.localStorage}catch{return null}}function yt(s){return`verdancy:${s}:intro`}function Bt(s,e){try{return gt(e)?.getItem(yt(s))!==null}catch{return!1}}function Ut(s,e){try{gt(e)?.setItem(yt(s),new Date().toISOString())}catch{}}const Kt="q_";function Wt(s,e){for(const t of s.hypotheses){const n=t.questions.find(i=>i.id===e);if(n)return{hypothesis:t,question:n}}return null}function Ht(s,e,t){const n=s.hypotheses.find(r=>r.slug===e);if(!n)return null;const i=n.questions.find(r=>r.slug===t);return i?{hypothesis:n,question:i}:null}function Jt(s,e){const t=[];for(const n of s.hypotheses)for(const i of n.questions)i.slug===e&&t.push({hypothesis:n,question:i});return t.length===1?t[0]??null:(t.length>1&&t.map(n=>`${n.hypothesis.slug??n.hypothesis.id}/${e}`).join(", "),null)}function Pe(s,e){if(!e)return null;if(e.startsWith(Kt))return Wt(s,e);const t=e.indexOf("/");if(t>0&&t<e.length-1){const i=e.slice(0,t),r=e.slice(t+1);return Ht(s,i,r)}return Jt(s,e)}const bt=3;class Qt{capacity;#t=[];constructor(e=bt){if(!Number.isInteger(e)||e<1)throw new Error("Queue capacity must be a positive integer.");this.capacity=e}get size(){return this.#t.length}get pending(){return this.#t.length}enqueue(e){for(this.#t.push(e);this.#t.length>this.capacity;)this.#t.shift();return this.size}enqueueMany(e){for(const t of e)this.enqueue(t);return this.size}dequeue(){return this.#t.shift()??null}peek(){return this.#t[0]??null}clear(){this.#t=[]}items(){return[...this.#t]}}var v;(function(s){s.assertEqual=i=>{};function e(i){}s.assertIs=e;function t(i){throw new Error}s.assertNever=t,s.arrayToEnum=i=>{const r={};for(const a of i)r[a]=a;return r},s.getValidEnumValues=i=>{const r=s.objectKeys(i).filter(o=>typeof i[i[o]]!="number"),a={};for(const o of r)a[o]=i[o];return s.objectValues(a)},s.objectValues=i=>s.objectKeys(i).map(function(r){return i[r]}),s.objectKeys=typeof Object.keys=="function"?i=>Object.keys(i):i=>{const r=[];for(const a in i)Object.prototype.hasOwnProperty.call(i,a)&&r.push(a);return r},s.find=(i,r)=>{for(const a of i)if(r(a))return a},s.isInteger=typeof Number.isInteger=="function"?i=>Number.isInteger(i):i=>typeof i=="number"&&Number.isFinite(i)&&Math.floor(i)===i;function n(i,r=" | "){return i.map(a=>typeof a=="string"?`'${a}'`:a).join(r)}s.joinValues=n,s.jsonStringifyReplacer=(i,r)=>typeof r=="bigint"?r.toString():r})(v||(v={}));var ze;(function(s){s.mergeShapes=(e,t)=>({...e,...t})})(ze||(ze={}));const u=v.arrayToEnum(["string","nan","number","integer","float","boolean","date","bigint","symbol","function","undefined","null","array","object","unknown","promise","void","never","map","set"]),N=s=>{switch(typeof s){case"undefined":return u.undefined;case"string":return u.string;case"number":return Number.isNaN(s)?u.nan:u.number;case"boolean":return u.boolean;case"function":return u.function;case"bigint":return u.bigint;case"symbol":return u.symbol;case"object":return Array.isArray(s)?u.array:s===null?u.null:s.then&&typeof s.then=="function"&&s.catch&&typeof s.catch=="function"?u.promise:typeof Map<"u"&&s instanceof Map?u.map:typeof Set<"u"&&s instanceof Set?u.set:typeof Date<"u"&&s instanceof Date?u.date:u.object;default:return u.unknown}},c=v.arrayToEnum(["invalid_type","invalid_literal","custom","invalid_union","invalid_union_discriminator","invalid_enum_value","unrecognized_keys","invalid_arguments","invalid_return_type","invalid_date","invalid_string","too_small","too_big","invalid_intersection_types","not_multiple_of","not_finite"]);class C extends Error{get errors(){return this.issues}constructor(e){super(),this.issues=[],this.addIssue=n=>{this.issues=[...this.issues,n]},this.addIssues=(n=[])=>{this.issues=[...this.issues,...n]};const t=new.target.prototype;Object.setPrototypeOf?Object.setPrototypeOf(this,t):this.__proto__=t,this.name="ZodError",this.issues=e}format(e){const t=e||function(r){return r.message},n={_errors:[]},i=r=>{for(const a of r.issues)if(a.code==="invalid_union")a.unionErrors.map(i);else if(a.code==="invalid_return_type")i(a.returnTypeError);else if(a.code==="invalid_arguments")i(a.argumentsError);else if(a.path.length===0)n._errors.push(t(a));else{let o=n,l=0;for(;l<a.path.length;){const h=a.path[l];l===a.path.length-1?(o[h]=o[h]||{_errors:[]},o[h]._errors.push(t(a))):o[h]=o[h]||{_errors:[]},o=o[h],l++}}};return i(this),n}static assert(e){if(!(e instanceof C))throw new Error(`Not a ZodError: ${e}`)}toString(){return this.message}get message(){return JSON.stringify(this.issues,v.jsonStringifyReplacer,2)}get isEmpty(){return this.issues.length===0}flatten(e=t=>t.message){const t={},n=[];for(const i of this.issues)if(i.path.length>0){const r=i.path[0];t[r]=t[r]||[],t[r].push(e(i))}else n.push(e(i));return{formErrors:n,fieldErrors:t}}get formErrors(){return this.flatten()}}C.create=s=>new C(s);const Te=(s,e)=>{let t;switch(s.code){case c.invalid_type:s.received===u.undefined?t="Required":t=`Expected ${s.expected}, received ${s.received}`;break;case c.invalid_literal:t=`Invalid literal value, expected ${JSON.stringify(s.expected,v.jsonStringifyReplacer)}`;break;case c.unrecognized_keys:t=`Unrecognized key(s) in object: ${v.joinValues(s.keys,", ")}`;break;case c.invalid_union:t="Invalid input";break;case c.invalid_union_discriminator:t=`Invalid discriminator value. Expected ${v.joinValues(s.options)}`;break;case c.invalid_enum_value:t=`Invalid enum value. Expected ${v.joinValues(s.options)}, received '${s.received}'`;break;case c.invalid_arguments:t="Invalid function arguments";break;case c.invalid_return_type:t="Invalid function return type";break;case c.invalid_date:t="Invalid date";break;case c.invalid_string:typeof s.validation=="object"?"includes"in s.validation?(t=`Invalid input: must include "${s.validation.includes}"`,typeof s.validation.position=="number"&&(t=`${t} at one or more positions greater than or equal to ${s.validation.position}`)):"startsWith"in s.validation?t=`Invalid input: must start with "${s.validation.startsWith}"`:"endsWith"in s.validation?t=`Invalid input: must end with "${s.validation.endsWith}"`:v.assertNever(s.validation):s.validation!=="regex"?t=`Invalid ${s.validation}`:t="Invalid";break;case c.too_small:s.type==="array"?t=`Array must contain ${s.exact?"exactly":s.inclusive?"at least":"more than"} ${s.minimum} element(s)`:s.type==="string"?t=`String must contain ${s.exact?"exactly":s.inclusive?"at least":"over"} ${s.minimum} character(s)`:s.type==="number"?t=`Number must be ${s.exact?"exactly equal to ":s.inclusive?"greater than or equal to ":"greater than "}${s.minimum}`:s.type==="bigint"?t=`Number must be ${s.exact?"exactly equal to ":s.inclusive?"greater than or equal to ":"greater than "}${s.minimum}`:s.type==="date"?t=`Date must be ${s.exact?"exactly equal to ":s.inclusive?"greater than or equal to ":"greater than "}${new Date(Number(s.minimum))}`:t="Invalid input";break;case c.too_big:s.type==="array"?t=`Array must contain ${s.exact?"exactly":s.inclusive?"at most":"less than"} ${s.maximum} element(s)`:s.type==="string"?t=`String must contain ${s.exact?"exactly":s.inclusive?"at most":"under"} ${s.maximum} character(s)`:s.type==="number"?t=`Number must be ${s.exact?"exactly":s.inclusive?"less than or equal to":"less than"} ${s.maximum}`:s.type==="bigint"?t=`BigInt must be ${s.exact?"exactly":s.inclusive?"less than or equal to":"less than"} ${s.maximum}`:s.type==="date"?t=`Date must be ${s.exact?"exactly":s.inclusive?"smaller than or equal to":"smaller than"} ${new Date(Number(s.maximum))}`:t="Invalid input";break;case c.custom:t="Invalid input";break;case c.invalid_intersection_types:t="Intersection results could not be merged";break;case c.not_multiple_of:t=`Number must be a multiple of ${s.multipleOf}`;break;case c.not_finite:t="Number must be finite";break;default:t=e.defaultError,v.assertNever(s)}return{message:t}};let Gt=Te;function Yt(){return Gt}const Xt=s=>{const{data:e,path:t,errorMaps:n,issueData:i}=s,r=[...t,...i.path||[]],a={...i,path:r};if(i.message!==void 0)return{...i,path:r,message:i.message};let o="";const l=n.filter(h=>!!h).slice().reverse();for(const h of l)o=h(a,{data:e,defaultError:o}).message;return{...i,path:r,message:o}};function d(s,e){const t=Yt(),n=Xt({issueData:e,data:s.data,path:s.path,errorMaps:[s.common.contextualErrorMap,s.schemaErrorMap,t,t===Te?void 0:Te].filter(i=>!!i)});s.common.issues.push(n)}class w{constructor(){this.value="valid"}dirty(){this.value==="valid"&&(this.value="dirty")}abort(){this.value!=="aborted"&&(this.value="aborted")}static mergeArray(e,t){const n=[];for(const i of t){if(i.status==="aborted")return p;i.status==="dirty"&&e.dirty(),n.push(i.value)}return{status:e.value,value:n}}static async mergeObjectAsync(e,t){const n=[];for(const i of t){const r=await i.key,a=await i.value;n.push({key:r,value:a})}return w.mergeObjectSync(e,n)}static mergeObjectSync(e,t){const n={};for(const i of t){const{key:r,value:a}=i;if(r.status==="aborted"||a.status==="aborted")return p;r.status==="dirty"&&e.dirty(),a.status==="dirty"&&e.dirty(),r.value!=="__proto__"&&(typeof a.value<"u"||i.alwaysSet)&&(n[r.value]=a.value)}return{status:e.value,value:n}}}const p=Object.freeze({status:"aborted"}),ee=s=>({status:"dirty",value:s}),S=s=>({status:"valid",value:s}),De=s=>s.status==="aborted",Le=s=>s.status==="dirty",B=s=>s.status==="valid",ae=s=>typeof Promise<"u"&&s instanceof Promise;var f;(function(s){s.errToObj=e=>typeof e=="string"?{message:e}:e||{},s.toString=e=>typeof e=="string"?e:e?.message})(f||(f={}));class j{constructor(e,t,n,i){this._cachedPath=[],this.parent=e,this.data=t,this._path=n,this._key=i}get path(){return this._cachedPath.length||(Array.isArray(this._key)?this._cachedPath.push(...this._path,...this._key):this._cachedPath.push(...this._path,this._key)),this._cachedPath}}const qe=(s,e)=>{if(B(e))return{success:!0,data:e.value};if(!s.common.issues.length)throw new Error("Validation failed but no issues detected.");return{success:!1,get error(){if(this._error)return this._error;const t=new C(s.common.issues);return this._error=t,this._error}}};function g(s){if(!s)return{};const{errorMap:e,invalid_type_error:t,required_error:n,description:i}=s;if(e&&(t||n))throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);return e?{errorMap:e,description:i}:{errorMap:(a,o)=>{const{message:l}=s;return a.code==="invalid_enum_value"?{message:l??o.defaultError}:typeof o.data>"u"?{message:l??n??o.defaultError}:a.code!=="invalid_type"?{message:o.defaultError}:{message:l??t??o.defaultError}},description:i}}class b{get description(){return this._def.description}_getType(e){return N(e.data)}_getOrReturnCtx(e,t){return t||{common:e.parent.common,data:e.data,parsedType:N(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}_processInputParams(e){return{status:new w,ctx:{common:e.parent.common,data:e.data,parsedType:N(e.data),schemaErrorMap:this._def.errorMap,path:e.path,parent:e.parent}}}_parseSync(e){const t=this._parse(e);if(ae(t))throw new Error("Synchronous parse encountered promise.");return t}_parseAsync(e){const t=this._parse(e);return Promise.resolve(t)}parse(e,t){const n=this.safeParse(e,t);if(n.success)return n.data;throw n.error}safeParse(e,t){const n={common:{issues:[],async:t?.async??!1,contextualErrorMap:t?.errorMap},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:N(e)},i=this._parseSync({data:e,path:n.path,parent:n});return qe(n,i)}"~validate"(e){const t={common:{issues:[],async:!!this["~standard"].async},path:[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:N(e)};if(!this["~standard"].async)try{const n=this._parseSync({data:e,path:[],parent:t});return B(n)?{value:n.value}:{issues:t.common.issues}}catch(n){n?.message?.toLowerCase()?.includes("encountered")&&(this["~standard"].async=!0),t.common={issues:[],async:!0}}return this._parseAsync({data:e,path:[],parent:t}).then(n=>B(n)?{value:n.value}:{issues:t.common.issues})}async parseAsync(e,t){const n=await this.safeParseAsync(e,t);if(n.success)return n.data;throw n.error}async safeParseAsync(e,t){const n={common:{issues:[],contextualErrorMap:t?.errorMap,async:!0},path:t?.path||[],schemaErrorMap:this._def.errorMap,parent:null,data:e,parsedType:N(e)},i=this._parse({data:e,path:n.path,parent:n}),r=await(ae(i)?i:Promise.resolve(i));return qe(n,r)}refine(e,t){const n=i=>typeof t=="string"||typeof t>"u"?{message:t}:typeof t=="function"?t(i):t;return this._refinement((i,r)=>{const a=e(i),o=()=>r.addIssue({code:c.custom,...n(i)});return typeof Promise<"u"&&a instanceof Promise?a.then(l=>l?!0:(o(),!1)):a?!0:(o(),!1)})}refinement(e,t){return this._refinement((n,i)=>e(n)?!0:(i.addIssue(typeof t=="function"?t(n,i):t),!1))}_refinement(e){return new W({schema:this,typeName:m.ZodEffects,effect:{type:"refinement",refinement:e}})}superRefine(e){return this._refinement(e)}constructor(e){this.spa=this.safeParseAsync,this._def=e,this.parse=this.parse.bind(this),this.safeParse=this.safeParse.bind(this),this.parseAsync=this.parseAsync.bind(this),this.safeParseAsync=this.safeParseAsync.bind(this),this.spa=this.spa.bind(this),this.refine=this.refine.bind(this),this.refinement=this.refinement.bind(this),this.superRefine=this.superRefine.bind(this),this.optional=this.optional.bind(this),this.nullable=this.nullable.bind(this),this.nullish=this.nullish.bind(this),this.array=this.array.bind(this),this.promise=this.promise.bind(this),this.or=this.or.bind(this),this.and=this.and.bind(this),this.transform=this.transform.bind(this),this.brand=this.brand.bind(this),this.default=this.default.bind(this),this.catch=this.catch.bind(this),this.describe=this.describe.bind(this),this.pipe=this.pipe.bind(this),this.readonly=this.readonly.bind(this),this.isNullable=this.isNullable.bind(this),this.isOptional=this.isOptional.bind(this),this["~standard"]={version:1,vendor:"zod",validate:t=>this["~validate"](t)}}optional(){return E.create(this,this._def)}nullable(){return H.create(this,this._def)}nullish(){return this.nullable().optional()}array(){return T.create(this)}promise(){return le.create(this,this._def)}or(e){return ce.create([this,e],this._def)}and(e){return de.create(this,e,this._def)}transform(e){return new W({...g(this._def),schema:this,typeName:m.ZodEffects,effect:{type:"transform",transform:e}})}default(e){const t=typeof e=="function"?e:()=>e;return new Ce({...g(this._def),innerType:this,defaultValue:t,typeName:m.ZodDefault})}brand(){return new ks({typeName:m.ZodBranded,type:this,...g(this._def)})}catch(e){const t=typeof e=="function"?e:()=>e;return new $e({...g(this._def),innerType:this,catchValue:t,typeName:m.ZodCatch})}describe(e){const t=this.constructor;return new t({...this._def,description:e})}pipe(e){return Re.create(this,e)}readonly(){return Ne.create(this)}isOptional(){return this.safeParse(void 0).success}isNullable(){return this.safeParse(null).success}}const es=/^c[^\s-]{8,}$/i,ts=/^[0-9a-z]+$/,ss=/^[0-9A-HJKMNP-TV-Z]{26}$/i,ns=/^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i,is=/^[a-z0-9_-]{21}$/i,rs=/^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/,as=/^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,os=/^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i,cs="^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";let _e;const ds=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,ls=/^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/,us=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/,hs=/^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,fs=/^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/,ps=/^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/,vt="((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))",ms=new RegExp(`^${vt}$`);function _t(s){let e="[0-5]\\d";s.precision?e=`${e}\\.\\d{${s.precision}}`:s.precision==null&&(e=`${e}(\\.\\d+)?`);const t=s.precision?"+":"?";return`([01]\\d|2[0-3]):[0-5]\\d(:${e})${t}`}function gs(s){return new RegExp(`^${_t(s)}$`)}function ys(s){let e=`${vt}T${_t(s)}`;const t=[];return t.push(s.local?"Z?":"Z"),s.offset&&t.push("([+-]\\d{2}:?\\d{2})"),e=`${e}(${t.join("|")})`,new RegExp(`^${e}$`)}function bs(s,e){return!!((e==="v4"||!e)&&ds.test(s)||(e==="v6"||!e)&&us.test(s))}function vs(s,e){if(!rs.test(s))return!1;try{const[t]=s.split(".");if(!t)return!1;const n=t.replace(/-/g,"+").replace(/_/g,"/").padEnd(t.length+(4-t.length%4)%4,"="),i=JSON.parse(atob(n));return!(typeof i!="object"||i===null||"typ"in i&&i?.typ!=="JWT"||!i.alg||e&&i.alg!==e)}catch{return!1}}function _s(s,e){return!!((e==="v4"||!e)&&ls.test(s)||(e==="v6"||!e)&&hs.test(s))}class O extends b{_parse(e){if(this._def.coerce&&(e.data=String(e.data)),this._getType(e)!==u.string){const r=this._getOrReturnCtx(e);return d(r,{code:c.invalid_type,expected:u.string,received:r.parsedType}),p}const n=new w;let i;for(const r of this._def.checks)if(r.kind==="min")e.data.length<r.value&&(i=this._getOrReturnCtx(e,i),d(i,{code:c.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),n.dirty());else if(r.kind==="max")e.data.length>r.value&&(i=this._getOrReturnCtx(e,i),d(i,{code:c.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!1,message:r.message}),n.dirty());else if(r.kind==="length"){const a=e.data.length>r.value,o=e.data.length<r.value;(a||o)&&(i=this._getOrReturnCtx(e,i),a?d(i,{code:c.too_big,maximum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}):o&&d(i,{code:c.too_small,minimum:r.value,type:"string",inclusive:!0,exact:!0,message:r.message}),n.dirty())}else if(r.kind==="email")os.test(e.data)||(i=this._getOrReturnCtx(e,i),d(i,{validation:"email",code:c.invalid_string,message:r.message}),n.dirty());else if(r.kind==="emoji")_e||(_e=new RegExp(cs,"u")),_e.test(e.data)||(i=this._getOrReturnCtx(e,i),d(i,{validation:"emoji",code:c.invalid_string,message:r.message}),n.dirty());else if(r.kind==="uuid")ns.test(e.data)||(i=this._getOrReturnCtx(e,i),d(i,{validation:"uuid",code:c.invalid_string,message:r.message}),n.dirty());else if(r.kind==="nanoid")is.test(e.data)||(i=this._getOrReturnCtx(e,i),d(i,{validation:"nanoid",code:c.invalid_string,message:r.message}),n.dirty());else if(r.kind==="cuid")es.test(e.data)||(i=this._getOrReturnCtx(e,i),d(i,{validation:"cuid",code:c.invalid_string,message:r.message}),n.dirty());else if(r.kind==="cuid2")ts.test(e.data)||(i=this._getOrReturnCtx(e,i),d(i,{validation:"cuid2",code:c.invalid_string,message:r.message}),n.dirty());else if(r.kind==="ulid")ss.test(e.data)||(i=this._getOrReturnCtx(e,i),d(i,{validation:"ulid",code:c.invalid_string,message:r.message}),n.dirty());else if(r.kind==="url")try{new URL(e.data)}catch{i=this._getOrReturnCtx(e,i),d(i,{validation:"url",code:c.invalid_string,message:r.message}),n.dirty()}else r.kind==="regex"?(r.regex.lastIndex=0,r.regex.test(e.data)||(i=this._getOrReturnCtx(e,i),d(i,{validation:"regex",code:c.invalid_string,message:r.message}),n.dirty())):r.kind==="trim"?e.data=e.data.trim():r.kind==="includes"?e.data.includes(r.value,r.position)||(i=this._getOrReturnCtx(e,i),d(i,{code:c.invalid_string,validation:{includes:r.value,position:r.position},message:r.message}),n.dirty()):r.kind==="toLowerCase"?e.data=e.data.toLowerCase():r.kind==="toUpperCase"?e.data=e.data.toUpperCase():r.kind==="startsWith"?e.data.startsWith(r.value)||(i=this._getOrReturnCtx(e,i),d(i,{code:c.invalid_string,validation:{startsWith:r.value},message:r.message}),n.dirty()):r.kind==="endsWith"?e.data.endsWith(r.value)||(i=this._getOrReturnCtx(e,i),d(i,{code:c.invalid_string,validation:{endsWith:r.value},message:r.message}),n.dirty()):r.kind==="datetime"?ys(r).test(e.data)||(i=this._getOrReturnCtx(e,i),d(i,{code:c.invalid_string,validation:"datetime",message:r.message}),n.dirty()):r.kind==="date"?ms.test(e.data)||(i=this._getOrReturnCtx(e,i),d(i,{code:c.invalid_string,validation:"date",message:r.message}),n.dirty()):r.kind==="time"?gs(r).test(e.data)||(i=this._getOrReturnCtx(e,i),d(i,{code:c.invalid_string,validation:"time",message:r.message}),n.dirty()):r.kind==="duration"?as.test(e.data)||(i=this._getOrReturnCtx(e,i),d(i,{validation:"duration",code:c.invalid_string,message:r.message}),n.dirty()):r.kind==="ip"?bs(e.data,r.version)||(i=this._getOrReturnCtx(e,i),d(i,{validation:"ip",code:c.invalid_string,message:r.message}),n.dirty()):r.kind==="jwt"?vs(e.data,r.alg)||(i=this._getOrReturnCtx(e,i),d(i,{validation:"jwt",code:c.invalid_string,message:r.message}),n.dirty()):r.kind==="cidr"?_s(e.data,r.version)||(i=this._getOrReturnCtx(e,i),d(i,{validation:"cidr",code:c.invalid_string,message:r.message}),n.dirty()):r.kind==="base64"?fs.test(e.data)||(i=this._getOrReturnCtx(e,i),d(i,{validation:"base64",code:c.invalid_string,message:r.message}),n.dirty()):r.kind==="base64url"?ps.test(e.data)||(i=this._getOrReturnCtx(e,i),d(i,{validation:"base64url",code:c.invalid_string,message:r.message}),n.dirty()):v.assertNever(r);return{status:n.value,value:e.data}}_regex(e,t,n){return this.refinement(i=>e.test(i),{validation:t,code:c.invalid_string,...f.errToObj(n)})}_addCheck(e){return new O({...this._def,checks:[...this._def.checks,e]})}email(e){return this._addCheck({kind:"email",...f.errToObj(e)})}url(e){return this._addCheck({kind:"url",...f.errToObj(e)})}emoji(e){return this._addCheck({kind:"emoji",...f.errToObj(e)})}uuid(e){return this._addCheck({kind:"uuid",...f.errToObj(e)})}nanoid(e){return this._addCheck({kind:"nanoid",...f.errToObj(e)})}cuid(e){return this._addCheck({kind:"cuid",...f.errToObj(e)})}cuid2(e){return this._addCheck({kind:"cuid2",...f.errToObj(e)})}ulid(e){return this._addCheck({kind:"ulid",...f.errToObj(e)})}base64(e){return this._addCheck({kind:"base64",...f.errToObj(e)})}base64url(e){return this._addCheck({kind:"base64url",...f.errToObj(e)})}jwt(e){return this._addCheck({kind:"jwt",...f.errToObj(e)})}ip(e){return this._addCheck({kind:"ip",...f.errToObj(e)})}cidr(e){return this._addCheck({kind:"cidr",...f.errToObj(e)})}datetime(e){return typeof e=="string"?this._addCheck({kind:"datetime",precision:null,offset:!1,local:!1,message:e}):this._addCheck({kind:"datetime",precision:typeof e?.precision>"u"?null:e?.precision,offset:e?.offset??!1,local:e?.local??!1,...f.errToObj(e?.message)})}date(e){return this._addCheck({kind:"date",message:e})}time(e){return typeof e=="string"?this._addCheck({kind:"time",precision:null,message:e}):this._addCheck({kind:"time",precision:typeof e?.precision>"u"?null:e?.precision,...f.errToObj(e?.message)})}duration(e){return this._addCheck({kind:"duration",...f.errToObj(e)})}regex(e,t){return this._addCheck({kind:"regex",regex:e,...f.errToObj(t)})}includes(e,t){return this._addCheck({kind:"includes",value:e,position:t?.position,...f.errToObj(t?.message)})}startsWith(e,t){return this._addCheck({kind:"startsWith",value:e,...f.errToObj(t)})}endsWith(e,t){return this._addCheck({kind:"endsWith",value:e,...f.errToObj(t)})}min(e,t){return this._addCheck({kind:"min",value:e,...f.errToObj(t)})}max(e,t){return this._addCheck({kind:"max",value:e,...f.errToObj(t)})}length(e,t){return this._addCheck({kind:"length",value:e,...f.errToObj(t)})}nonempty(e){return this.min(1,f.errToObj(e))}trim(){return new O({...this._def,checks:[...this._def.checks,{kind:"trim"}]})}toLowerCase(){return new O({...this._def,checks:[...this._def.checks,{kind:"toLowerCase"}]})}toUpperCase(){return new O({...this._def,checks:[...this._def.checks,{kind:"toUpperCase"}]})}get isDatetime(){return!!this._def.checks.find(e=>e.kind==="datetime")}get isDate(){return!!this._def.checks.find(e=>e.kind==="date")}get isTime(){return!!this._def.checks.find(e=>e.kind==="time")}get isDuration(){return!!this._def.checks.find(e=>e.kind==="duration")}get isEmail(){return!!this._def.checks.find(e=>e.kind==="email")}get isURL(){return!!this._def.checks.find(e=>e.kind==="url")}get isEmoji(){return!!this._def.checks.find(e=>e.kind==="emoji")}get isUUID(){return!!this._def.checks.find(e=>e.kind==="uuid")}get isNANOID(){return!!this._def.checks.find(e=>e.kind==="nanoid")}get isCUID(){return!!this._def.checks.find(e=>e.kind==="cuid")}get isCUID2(){return!!this._def.checks.find(e=>e.kind==="cuid2")}get isULID(){return!!this._def.checks.find(e=>e.kind==="ulid")}get isIP(){return!!this._def.checks.find(e=>e.kind==="ip")}get isCIDR(){return!!this._def.checks.find(e=>e.kind==="cidr")}get isBase64(){return!!this._def.checks.find(e=>e.kind==="base64")}get isBase64url(){return!!this._def.checks.find(e=>e.kind==="base64url")}get minLength(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxLength(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}O.create=s=>new O({checks:[],typeName:m.ZodString,coerce:s?.coerce??!1,...g(s)});function xs(s,e){const t=(s.toString().split(".")[1]||"").length,n=(e.toString().split(".")[1]||"").length,i=t>n?t:n,r=Number.parseInt(s.toFixed(i).replace(".","")),a=Number.parseInt(e.toFixed(i).replace(".",""));return r%a/10**i}class M extends b{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte,this.step=this.multipleOf}_parse(e){if(this._def.coerce&&(e.data=Number(e.data)),this._getType(e)!==u.number){const r=this._getOrReturnCtx(e);return d(r,{code:c.invalid_type,expected:u.number,received:r.parsedType}),p}let n;const i=new w;for(const r of this._def.checks)r.kind==="int"?v.isInteger(e.data)||(n=this._getOrReturnCtx(e,n),d(n,{code:c.invalid_type,expected:"integer",received:"float",message:r.message}),i.dirty()):r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(n=this._getOrReturnCtx(e,n),d(n,{code:c.too_small,minimum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),i.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(n=this._getOrReturnCtx(e,n),d(n,{code:c.too_big,maximum:r.value,type:"number",inclusive:r.inclusive,exact:!1,message:r.message}),i.dirty()):r.kind==="multipleOf"?xs(e.data,r.value)!==0&&(n=this._getOrReturnCtx(e,n),d(n,{code:c.not_multiple_of,multipleOf:r.value,message:r.message}),i.dirty()):r.kind==="finite"?Number.isFinite(e.data)||(n=this._getOrReturnCtx(e,n),d(n,{code:c.not_finite,message:r.message}),i.dirty()):v.assertNever(r);return{status:i.value,value:e.data}}gte(e,t){return this.setLimit("min",e,!0,f.toString(t))}gt(e,t){return this.setLimit("min",e,!1,f.toString(t))}lte(e,t){return this.setLimit("max",e,!0,f.toString(t))}lt(e,t){return this.setLimit("max",e,!1,f.toString(t))}setLimit(e,t,n,i){return new M({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:f.toString(i)}]})}_addCheck(e){return new M({...this._def,checks:[...this._def.checks,e]})}int(e){return this._addCheck({kind:"int",message:f.toString(e)})}positive(e){return this._addCheck({kind:"min",value:0,inclusive:!1,message:f.toString(e)})}negative(e){return this._addCheck({kind:"max",value:0,inclusive:!1,message:f.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:0,inclusive:!0,message:f.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:0,inclusive:!0,message:f.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:f.toString(t)})}finite(e){return this._addCheck({kind:"finite",message:f.toString(e)})}safe(e){return this._addCheck({kind:"min",inclusive:!0,value:Number.MIN_SAFE_INTEGER,message:f.toString(e)})._addCheck({kind:"max",inclusive:!0,value:Number.MAX_SAFE_INTEGER,message:f.toString(e)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}get isInt(){return!!this._def.checks.find(e=>e.kind==="int"||e.kind==="multipleOf"&&v.isInteger(e.value))}get isFinite(){let e=null,t=null;for(const n of this._def.checks){if(n.kind==="finite"||n.kind==="int"||n.kind==="multipleOf")return!0;n.kind==="min"?(t===null||n.value>t)&&(t=n.value):n.kind==="max"&&(e===null||n.value<e)&&(e=n.value)}return Number.isFinite(t)&&Number.isFinite(e)}}M.create=s=>new M({checks:[],typeName:m.ZodNumber,coerce:s?.coerce||!1,...g(s)});class V extends b{constructor(){super(...arguments),this.min=this.gte,this.max=this.lte}_parse(e){if(this._def.coerce)try{e.data=BigInt(e.data)}catch{return this._getInvalidInput(e)}if(this._getType(e)!==u.bigint)return this._getInvalidInput(e);let n;const i=new w;for(const r of this._def.checks)r.kind==="min"?(r.inclusive?e.data<r.value:e.data<=r.value)&&(n=this._getOrReturnCtx(e,n),d(n,{code:c.too_small,type:"bigint",minimum:r.value,inclusive:r.inclusive,message:r.message}),i.dirty()):r.kind==="max"?(r.inclusive?e.data>r.value:e.data>=r.value)&&(n=this._getOrReturnCtx(e,n),d(n,{code:c.too_big,type:"bigint",maximum:r.value,inclusive:r.inclusive,message:r.message}),i.dirty()):r.kind==="multipleOf"?e.data%r.value!==BigInt(0)&&(n=this._getOrReturnCtx(e,n),d(n,{code:c.not_multiple_of,multipleOf:r.value,message:r.message}),i.dirty()):v.assertNever(r);return{status:i.value,value:e.data}}_getInvalidInput(e){const t=this._getOrReturnCtx(e);return d(t,{code:c.invalid_type,expected:u.bigint,received:t.parsedType}),p}gte(e,t){return this.setLimit("min",e,!0,f.toString(t))}gt(e,t){return this.setLimit("min",e,!1,f.toString(t))}lte(e,t){return this.setLimit("max",e,!0,f.toString(t))}lt(e,t){return this.setLimit("max",e,!1,f.toString(t))}setLimit(e,t,n,i){return new V({...this._def,checks:[...this._def.checks,{kind:e,value:t,inclusive:n,message:f.toString(i)}]})}_addCheck(e){return new V({...this._def,checks:[...this._def.checks,e]})}positive(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!1,message:f.toString(e)})}negative(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!1,message:f.toString(e)})}nonpositive(e){return this._addCheck({kind:"max",value:BigInt(0),inclusive:!0,message:f.toString(e)})}nonnegative(e){return this._addCheck({kind:"min",value:BigInt(0),inclusive:!0,message:f.toString(e)})}multipleOf(e,t){return this._addCheck({kind:"multipleOf",value:e,message:f.toString(t)})}get minValue(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e}get maxValue(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e}}V.create=s=>new V({checks:[],typeName:m.ZodBigInt,coerce:s?.coerce??!1,...g(s)});class oe extends b{_parse(e){if(this._def.coerce&&(e.data=!!e.data),this._getType(e)!==u.boolean){const n=this._getOrReturnCtx(e);return d(n,{code:c.invalid_type,expected:u.boolean,received:n.parsedType}),p}return S(e.data)}}oe.create=s=>new oe({typeName:m.ZodBoolean,coerce:s?.coerce||!1,...g(s)});class U extends b{_parse(e){if(this._def.coerce&&(e.data=new Date(e.data)),this._getType(e)!==u.date){const r=this._getOrReturnCtx(e);return d(r,{code:c.invalid_type,expected:u.date,received:r.parsedType}),p}if(Number.isNaN(e.data.getTime())){const r=this._getOrReturnCtx(e);return d(r,{code:c.invalid_date}),p}const n=new w;let i;for(const r of this._def.checks)r.kind==="min"?e.data.getTime()<r.value&&(i=this._getOrReturnCtx(e,i),d(i,{code:c.too_small,message:r.message,inclusive:!0,exact:!1,minimum:r.value,type:"date"}),n.dirty()):r.kind==="max"?e.data.getTime()>r.value&&(i=this._getOrReturnCtx(e,i),d(i,{code:c.too_big,message:r.message,inclusive:!0,exact:!1,maximum:r.value,type:"date"}),n.dirty()):v.assertNever(r);return{status:n.value,value:new Date(e.data.getTime())}}_addCheck(e){return new U({...this._def,checks:[...this._def.checks,e]})}min(e,t){return this._addCheck({kind:"min",value:e.getTime(),message:f.toString(t)})}max(e,t){return this._addCheck({kind:"max",value:e.getTime(),message:f.toString(t)})}get minDate(){let e=null;for(const t of this._def.checks)t.kind==="min"&&(e===null||t.value>e)&&(e=t.value);return e!=null?new Date(e):null}get maxDate(){let e=null;for(const t of this._def.checks)t.kind==="max"&&(e===null||t.value<e)&&(e=t.value);return e!=null?new Date(e):null}}U.create=s=>new U({checks:[],coerce:s?.coerce||!1,typeName:m.ZodDate,...g(s)});class Be extends b{_parse(e){if(this._getType(e)!==u.symbol){const n=this._getOrReturnCtx(e);return d(n,{code:c.invalid_type,expected:u.symbol,received:n.parsedType}),p}return S(e.data)}}Be.create=s=>new Be({typeName:m.ZodSymbol,...g(s)});class Ue extends b{_parse(e){if(this._getType(e)!==u.undefined){const n=this._getOrReturnCtx(e);return d(n,{code:c.invalid_type,expected:u.undefined,received:n.parsedType}),p}return S(e.data)}}Ue.create=s=>new Ue({typeName:m.ZodUndefined,...g(s)});class Ke extends b{_parse(e){if(this._getType(e)!==u.null){const n=this._getOrReturnCtx(e);return d(n,{code:c.invalid_type,expected:u.null,received:n.parsedType}),p}return S(e.data)}}Ke.create=s=>new Ke({typeName:m.ZodNull,...g(s)});class We extends b{constructor(){super(...arguments),this._any=!0}_parse(e){return S(e.data)}}We.create=s=>new We({typeName:m.ZodAny,...g(s)});class Ae extends b{constructor(){super(...arguments),this._unknown=!0}_parse(e){return S(e.data)}}Ae.create=s=>new Ae({typeName:m.ZodUnknown,...g(s)});class Z extends b{_parse(e){const t=this._getOrReturnCtx(e);return d(t,{code:c.invalid_type,expected:u.never,received:t.parsedType}),p}}Z.create=s=>new Z({typeName:m.ZodNever,...g(s)});class He extends b{_parse(e){if(this._getType(e)!==u.undefined){const n=this._getOrReturnCtx(e);return d(n,{code:c.invalid_type,expected:u.void,received:n.parsedType}),p}return S(e.data)}}He.create=s=>new He({typeName:m.ZodVoid,...g(s)});class T extends b{_parse(e){const{ctx:t,status:n}=this._processInputParams(e),i=this._def;if(t.parsedType!==u.array)return d(t,{code:c.invalid_type,expected:u.array,received:t.parsedType}),p;if(i.exactLength!==null){const a=t.data.length>i.exactLength.value,o=t.data.length<i.exactLength.value;(a||o)&&(d(t,{code:a?c.too_big:c.too_small,minimum:o?i.exactLength.value:void 0,maximum:a?i.exactLength.value:void 0,type:"array",inclusive:!0,exact:!0,message:i.exactLength.message}),n.dirty())}if(i.minLength!==null&&t.data.length<i.minLength.value&&(d(t,{code:c.too_small,minimum:i.minLength.value,type:"array",inclusive:!0,exact:!1,message:i.minLength.message}),n.dirty()),i.maxLength!==null&&t.data.length>i.maxLength.value&&(d(t,{code:c.too_big,maximum:i.maxLength.value,type:"array",inclusive:!0,exact:!1,message:i.maxLength.message}),n.dirty()),t.common.async)return Promise.all([...t.data].map((a,o)=>i.type._parseAsync(new j(t,a,t.path,o)))).then(a=>w.mergeArray(n,a));const r=[...t.data].map((a,o)=>i.type._parseSync(new j(t,a,t.path,o)));return w.mergeArray(n,r)}get element(){return this._def.type}min(e,t){return new T({...this._def,minLength:{value:e,message:f.toString(t)}})}max(e,t){return new T({...this._def,maxLength:{value:e,message:f.toString(t)}})}length(e,t){return new T({...this._def,exactLength:{value:e,message:f.toString(t)}})}nonempty(e){return this.min(1,e)}}T.create=(s,e)=>new T({type:s,minLength:null,maxLength:null,exactLength:null,typeName:m.ZodArray,...g(e)});function q(s){if(s instanceof x){const e={};for(const t in s.shape){const n=s.shape[t];e[t]=E.create(q(n))}return new x({...s._def,shape:()=>e})}else return s instanceof T?new T({...s._def,type:q(s.element)}):s instanceof E?E.create(q(s.unwrap())):s instanceof H?H.create(q(s.unwrap())):s instanceof F?F.create(s.items.map(e=>q(e))):s}class x extends b{constructor(){super(...arguments),this._cached=null,this.nonstrict=this.passthrough,this.augment=this.extend}_getCached(){if(this._cached!==null)return this._cached;const e=this._def.shape(),t=v.objectKeys(e);return this._cached={shape:e,keys:t},this._cached}_parse(e){if(this._getType(e)!==u.object){const h=this._getOrReturnCtx(e);return d(h,{code:c.invalid_type,expected:u.object,received:h.parsedType}),p}const{status:n,ctx:i}=this._processInputParams(e),{shape:r,keys:a}=this._getCached(),o=[];if(!(this._def.catchall instanceof Z&&this._def.unknownKeys==="strip"))for(const h in i.data)a.includes(h)||o.push(h);const l=[];for(const h of a){const y=r[h],$=i.data[h];l.push({key:{status:"valid",value:h},value:y._parse(new j(i,$,i.path,h)),alwaysSet:h in i.data})}if(this._def.catchall instanceof Z){const h=this._def.unknownKeys;if(h==="passthrough")for(const y of o)l.push({key:{status:"valid",value:y},value:{status:"valid",value:i.data[y]}});else if(h==="strict")o.length>0&&(d(i,{code:c.unrecognized_keys,keys:o}),n.dirty());else if(h!=="strip")throw new Error("Internal ZodObject error: invalid unknownKeys value.")}else{const h=this._def.catchall;for(const y of o){const $=i.data[y];l.push({key:{status:"valid",value:y},value:h._parse(new j(i,$,i.path,y)),alwaysSet:y in i.data})}}return i.common.async?Promise.resolve().then(async()=>{const h=[];for(const y of l){const $=await y.key,ye=await y.value;h.push({key:$,value:ye,alwaysSet:y.alwaysSet})}return h}).then(h=>w.mergeObjectSync(n,h)):w.mergeObjectSync(n,l)}get shape(){return this._def.shape()}strict(e){return f.errToObj,new x({...this._def,unknownKeys:"strict",...e!==void 0?{errorMap:(t,n)=>{const i=this._def.errorMap?.(t,n).message??n.defaultError;return t.code==="unrecognized_keys"?{message:f.errToObj(e).message??i}:{message:i}}}:{}})}strip(){return new x({...this._def,unknownKeys:"strip"})}passthrough(){return new x({...this._def,unknownKeys:"passthrough"})}extend(e){return new x({...this._def,shape:()=>({...this._def.shape(),...e})})}merge(e){return new x({unknownKeys:e._def.unknownKeys,catchall:e._def.catchall,shape:()=>({...this._def.shape(),...e._def.shape()}),typeName:m.ZodObject})}setKey(e,t){return this.augment({[e]:t})}catchall(e){return new x({...this._def,catchall:e})}pick(e){const t={};for(const n of v.objectKeys(e))e[n]&&this.shape[n]&&(t[n]=this.shape[n]);return new x({...this._def,shape:()=>t})}omit(e){const t={};for(const n of v.objectKeys(this.shape))e[n]||(t[n]=this.shape[n]);return new x({...this._def,shape:()=>t})}deepPartial(){return q(this)}partial(e){const t={};for(const n of v.objectKeys(this.shape)){const i=this.shape[n];e&&!e[n]?t[n]=i:t[n]=i.optional()}return new x({...this._def,shape:()=>t})}required(e){const t={};for(const n of v.objectKeys(this.shape))if(e&&!e[n])t[n]=this.shape[n];else{let r=this.shape[n];for(;r instanceof E;)r=r._def.innerType;t[n]=r}return new x({...this._def,shape:()=>t})}keyof(){return xt(v.objectKeys(this.shape))}}x.create=(s,e)=>new x({shape:()=>s,unknownKeys:"strip",catchall:Z.create(),typeName:m.ZodObject,...g(e)});x.strictCreate=(s,e)=>new x({shape:()=>s,unknownKeys:"strict",catchall:Z.create(),typeName:m.ZodObject,...g(e)});x.lazycreate=(s,e)=>new x({shape:s,unknownKeys:"strip",catchall:Z.create(),typeName:m.ZodObject,...g(e)});class ce extends b{_parse(e){const{ctx:t}=this._processInputParams(e),n=this._def.options;function i(r){for(const o of r)if(o.result.status==="valid")return o.result;for(const o of r)if(o.result.status==="dirty")return t.common.issues.push(...o.ctx.common.issues),o.result;const a=r.map(o=>new C(o.ctx.common.issues));return d(t,{code:c.invalid_union,unionErrors:a}),p}if(t.common.async)return Promise.all(n.map(async r=>{const a={...t,common:{...t.common,issues:[]},parent:null};return{result:await r._parseAsync({data:t.data,path:t.path,parent:a}),ctx:a}})).then(i);{let r;const a=[];for(const l of n){const h={...t,common:{...t.common,issues:[]},parent:null},y=l._parseSync({data:t.data,path:t.path,parent:h});if(y.status==="valid")return y;y.status==="dirty"&&!r&&(r={result:y,ctx:h}),h.common.issues.length&&a.push(h.common.issues)}if(r)return t.common.issues.push(...r.ctx.common.issues),r.result;const o=a.map(l=>new C(l));return d(t,{code:c.invalid_union,unionErrors:o}),p}}get options(){return this._def.options}}ce.create=(s,e)=>new ce({options:s,typeName:m.ZodUnion,...g(e)});function Ie(s,e){const t=N(s),n=N(e);if(s===e)return{valid:!0,data:s};if(t===u.object&&n===u.object){const i=v.objectKeys(e),r=v.objectKeys(s).filter(o=>i.indexOf(o)!==-1),a={...s,...e};for(const o of r){const l=Ie(s[o],e[o]);if(!l.valid)return{valid:!1};a[o]=l.data}return{valid:!0,data:a}}else if(t===u.array&&n===u.array){if(s.length!==e.length)return{valid:!1};const i=[];for(let r=0;r<s.length;r++){const a=s[r],o=e[r],l=Ie(a,o);if(!l.valid)return{valid:!1};i.push(l.data)}return{valid:!0,data:i}}else return t===u.date&&n===u.date&&+s==+e?{valid:!0,data:s}:{valid:!1}}class de extends b{_parse(e){const{status:t,ctx:n}=this._processInputParams(e),i=(r,a)=>{if(De(r)||De(a))return p;const o=Ie(r.value,a.value);return o.valid?((Le(r)||Le(a))&&t.dirty(),{status:t.value,value:o.data}):(d(n,{code:c.invalid_intersection_types}),p)};return n.common.async?Promise.all([this._def.left._parseAsync({data:n.data,path:n.path,parent:n}),this._def.right._parseAsync({data:n.data,path:n.path,parent:n})]).then(([r,a])=>i(r,a)):i(this._def.left._parseSync({data:n.data,path:n.path,parent:n}),this._def.right._parseSync({data:n.data,path:n.path,parent:n}))}}de.create=(s,e,t)=>new de({left:s,right:e,typeName:m.ZodIntersection,...g(t)});class F extends b{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==u.array)return d(n,{code:c.invalid_type,expected:u.array,received:n.parsedType}),p;if(n.data.length<this._def.items.length)return d(n,{code:c.too_small,minimum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),p;!this._def.rest&&n.data.length>this._def.items.length&&(d(n,{code:c.too_big,maximum:this._def.items.length,inclusive:!0,exact:!1,type:"array"}),t.dirty());const r=[...n.data].map((a,o)=>{const l=this._def.items[o]||this._def.rest;return l?l._parse(new j(n,a,n.path,o)):null}).filter(a=>!!a);return n.common.async?Promise.all(r).then(a=>w.mergeArray(t,a)):w.mergeArray(t,r)}get items(){return this._def.items}rest(e){return new F({...this._def,rest:e})}}F.create=(s,e)=>{if(!Array.isArray(s))throw new Error("You must pass an array of schemas to z.tuple([ ... ])");return new F({items:s,typeName:m.ZodTuple,rest:null,...g(e)})};class Je extends b{get keySchema(){return this._def.keyType}get valueSchema(){return this._def.valueType}_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==u.map)return d(n,{code:c.invalid_type,expected:u.map,received:n.parsedType}),p;const i=this._def.keyType,r=this._def.valueType,a=[...n.data.entries()].map(([o,l],h)=>({key:i._parse(new j(n,o,n.path,[h,"key"])),value:r._parse(new j(n,l,n.path,[h,"value"]))}));if(n.common.async){const o=new Map;return Promise.resolve().then(async()=>{for(const l of a){const h=await l.key,y=await l.value;if(h.status==="aborted"||y.status==="aborted")return p;(h.status==="dirty"||y.status==="dirty")&&t.dirty(),o.set(h.value,y.value)}return{status:t.value,value:o}})}else{const o=new Map;for(const l of a){const h=l.key,y=l.value;if(h.status==="aborted"||y.status==="aborted")return p;(h.status==="dirty"||y.status==="dirty")&&t.dirty(),o.set(h.value,y.value)}return{status:t.value,value:o}}}}Je.create=(s,e,t)=>new Je({valueType:e,keyType:s,typeName:m.ZodMap,...g(t)});class te extends b{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.parsedType!==u.set)return d(n,{code:c.invalid_type,expected:u.set,received:n.parsedType}),p;const i=this._def;i.minSize!==null&&n.data.size<i.minSize.value&&(d(n,{code:c.too_small,minimum:i.minSize.value,type:"set",inclusive:!0,exact:!1,message:i.minSize.message}),t.dirty()),i.maxSize!==null&&n.data.size>i.maxSize.value&&(d(n,{code:c.too_big,maximum:i.maxSize.value,type:"set",inclusive:!0,exact:!1,message:i.maxSize.message}),t.dirty());const r=this._def.valueType;function a(l){const h=new Set;for(const y of l){if(y.status==="aborted")return p;y.status==="dirty"&&t.dirty(),h.add(y.value)}return{status:t.value,value:h}}const o=[...n.data.values()].map((l,h)=>r._parse(new j(n,l,n.path,h)));return n.common.async?Promise.all(o).then(l=>a(l)):a(o)}min(e,t){return new te({...this._def,minSize:{value:e,message:f.toString(t)}})}max(e,t){return new te({...this._def,maxSize:{value:e,message:f.toString(t)}})}size(e,t){return this.min(e,t).max(e,t)}nonempty(e){return this.min(1,e)}}te.create=(s,e)=>new te({valueType:s,minSize:null,maxSize:null,typeName:m.ZodSet,...g(e)});class Qe extends b{get schema(){return this._def.getter()}_parse(e){const{ctx:t}=this._processInputParams(e);return this._def.getter()._parse({data:t.data,path:t.path,parent:t})}}Qe.create=(s,e)=>new Qe({getter:s,typeName:m.ZodLazy,...g(e)});class Oe extends b{_parse(e){if(e.data!==this._def.value){const t=this._getOrReturnCtx(e);return d(t,{received:t.data,code:c.invalid_literal,expected:this._def.value}),p}return{status:"valid",value:e.data}}get value(){return this._def.value}}Oe.create=(s,e)=>new Oe({value:s,typeName:m.ZodLiteral,...g(e)});function xt(s,e){return new K({values:s,typeName:m.ZodEnum,...g(e)})}class K extends b{_parse(e){if(typeof e.data!="string"){const t=this._getOrReturnCtx(e),n=this._def.values;return d(t,{expected:v.joinValues(n),received:t.parsedType,code:c.invalid_type}),p}if(this._cache||(this._cache=new Set(this._def.values)),!this._cache.has(e.data)){const t=this._getOrReturnCtx(e),n=this._def.values;return d(t,{received:t.data,code:c.invalid_enum_value,options:n}),p}return S(e.data)}get options(){return this._def.values}get enum(){const e={};for(const t of this._def.values)e[t]=t;return e}get Values(){const e={};for(const t of this._def.values)e[t]=t;return e}get Enum(){const e={};for(const t of this._def.values)e[t]=t;return e}extract(e,t=this._def){return K.create(e,{...this._def,...t})}exclude(e,t=this._def){return K.create(this.options.filter(n=>!e.includes(n)),{...this._def,...t})}}K.create=xt;class Ge extends b{_parse(e){const t=v.getValidEnumValues(this._def.values),n=this._getOrReturnCtx(e);if(n.parsedType!==u.string&&n.parsedType!==u.number){const i=v.objectValues(t);return d(n,{expected:v.joinValues(i),received:n.parsedType,code:c.invalid_type}),p}if(this._cache||(this._cache=new Set(v.getValidEnumValues(this._def.values))),!this._cache.has(e.data)){const i=v.objectValues(t);return d(n,{received:n.data,code:c.invalid_enum_value,options:i}),p}return S(e.data)}get enum(){return this._def.values}}Ge.create=(s,e)=>new Ge({values:s,typeName:m.ZodNativeEnum,...g(e)});class le extends b{unwrap(){return this._def.type}_parse(e){const{ctx:t}=this._processInputParams(e);if(t.parsedType!==u.promise&&t.common.async===!1)return d(t,{code:c.invalid_type,expected:u.promise,received:t.parsedType}),p;const n=t.parsedType===u.promise?t.data:Promise.resolve(t.data);return S(n.then(i=>this._def.type.parseAsync(i,{path:t.path,errorMap:t.common.contextualErrorMap})))}}le.create=(s,e)=>new le({type:s,typeName:m.ZodPromise,...g(e)});class W extends b{innerType(){return this._def.schema}sourceType(){return this._def.schema._def.typeName===m.ZodEffects?this._def.schema.sourceType():this._def.schema}_parse(e){const{status:t,ctx:n}=this._processInputParams(e),i=this._def.effect||null,r={addIssue:a=>{d(n,a),a.fatal?t.abort():t.dirty()},get path(){return n.path}};if(r.addIssue=r.addIssue.bind(r),i.type==="preprocess"){const a=i.transform(n.data,r);if(n.common.async)return Promise.resolve(a).then(async o=>{if(t.value==="aborted")return p;const l=await this._def.schema._parseAsync({data:o,path:n.path,parent:n});return l.status==="aborted"?p:l.status==="dirty"||t.value==="dirty"?ee(l.value):l});{if(t.value==="aborted")return p;const o=this._def.schema._parseSync({data:a,path:n.path,parent:n});return o.status==="aborted"?p:o.status==="dirty"||t.value==="dirty"?ee(o.value):o}}if(i.type==="refinement"){const a=o=>{const l=i.refinement(o,r);if(n.common.async)return Promise.resolve(l);if(l instanceof Promise)throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");return o};if(n.common.async===!1){const o=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});return o.status==="aborted"?p:(o.status==="dirty"&&t.dirty(),a(o.value),{status:t.value,value:o.value})}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(o=>o.status==="aborted"?p:(o.status==="dirty"&&t.dirty(),a(o.value).then(()=>({status:t.value,value:o.value}))))}if(i.type==="transform")if(n.common.async===!1){const a=this._def.schema._parseSync({data:n.data,path:n.path,parent:n});if(!B(a))return p;const o=i.transform(a.value,r);if(o instanceof Promise)throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");return{status:t.value,value:o}}else return this._def.schema._parseAsync({data:n.data,path:n.path,parent:n}).then(a=>B(a)?Promise.resolve(i.transform(a.value,r)).then(o=>({status:t.value,value:o})):p);v.assertNever(i)}}W.create=(s,e,t)=>new W({schema:s,typeName:m.ZodEffects,effect:e,...g(t)});W.createWithPreprocess=(s,e,t)=>new W({schema:e,effect:{type:"preprocess",transform:s},typeName:m.ZodEffects,...g(t)});class E extends b{_parse(e){return this._getType(e)===u.undefined?S(void 0):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}E.create=(s,e)=>new E({innerType:s,typeName:m.ZodOptional,...g(e)});class H extends b{_parse(e){return this._getType(e)===u.null?S(null):this._def.innerType._parse(e)}unwrap(){return this._def.innerType}}H.create=(s,e)=>new H({innerType:s,typeName:m.ZodNullable,...g(e)});class Ce extends b{_parse(e){const{ctx:t}=this._processInputParams(e);let n=t.data;return t.parsedType===u.undefined&&(n=this._def.defaultValue()),this._def.innerType._parse({data:n,path:t.path,parent:t})}removeDefault(){return this._def.innerType}}Ce.create=(s,e)=>new Ce({innerType:s,typeName:m.ZodDefault,defaultValue:typeof e.default=="function"?e.default:()=>e.default,...g(e)});class $e extends b{_parse(e){const{ctx:t}=this._processInputParams(e),n={...t,common:{...t.common,issues:[]}},i=this._def.innerType._parse({data:n.data,path:n.path,parent:{...n}});return ae(i)?i.then(r=>({status:"valid",value:r.status==="valid"?r.value:this._def.catchValue({get error(){return new C(n.common.issues)},input:n.data})})):{status:"valid",value:i.status==="valid"?i.value:this._def.catchValue({get error(){return new C(n.common.issues)},input:n.data})}}removeCatch(){return this._def.innerType}}$e.create=(s,e)=>new $e({innerType:s,typeName:m.ZodCatch,catchValue:typeof e.catch=="function"?e.catch:()=>e.catch,...g(e)});class Ye extends b{_parse(e){if(this._getType(e)!==u.nan){const n=this._getOrReturnCtx(e);return d(n,{code:c.invalid_type,expected:u.nan,received:n.parsedType}),p}return{status:"valid",value:e.data}}}Ye.create=s=>new Ye({typeName:m.ZodNaN,...g(s)});class ks extends b{_parse(e){const{ctx:t}=this._processInputParams(e),n=t.data;return this._def.type._parse({data:n,path:t.path,parent:t})}unwrap(){return this._def.type}}class Re extends b{_parse(e){const{status:t,ctx:n}=this._processInputParams(e);if(n.common.async)return(async()=>{const r=await this._def.in._parseAsync({data:n.data,path:n.path,parent:n});return r.status==="aborted"?p:r.status==="dirty"?(t.dirty(),ee(r.value)):this._def.out._parseAsync({data:r.value,path:n.path,parent:n})})();{const i=this._def.in._parseSync({data:n.data,path:n.path,parent:n});return i.status==="aborted"?p:i.status==="dirty"?(t.dirty(),{status:"dirty",value:i.value}):this._def.out._parseSync({data:i.value,path:n.path,parent:n})}}static create(e,t){return new Re({in:e,out:t,typeName:m.ZodPipeline})}}class Ne extends b{_parse(e){const t=this._def.innerType._parse(e),n=i=>(B(i)&&(i.value=Object.freeze(i.value)),i);return ae(t)?t.then(i=>n(i)):n(t)}unwrap(){return this._def.innerType}}Ne.create=(s,e)=>new Ne({innerType:s,typeName:m.ZodReadonly,...g(e)});var m;(function(s){s.ZodString="ZodString",s.ZodNumber="ZodNumber",s.ZodNaN="ZodNaN",s.ZodBigInt="ZodBigInt",s.ZodBoolean="ZodBoolean",s.ZodDate="ZodDate",s.ZodSymbol="ZodSymbol",s.ZodUndefined="ZodUndefined",s.ZodNull="ZodNull",s.ZodAny="ZodAny",s.ZodUnknown="ZodUnknown",s.ZodNever="ZodNever",s.ZodVoid="ZodVoid",s.ZodArray="ZodArray",s.ZodObject="ZodObject",s.ZodUnion="ZodUnion",s.ZodDiscriminatedUnion="ZodDiscriminatedUnion",s.ZodIntersection="ZodIntersection",s.ZodTuple="ZodTuple",s.ZodRecord="ZodRecord",s.ZodMap="ZodMap",s.ZodSet="ZodSet",s.ZodFunction="ZodFunction",s.ZodLazy="ZodLazy",s.ZodLiteral="ZodLiteral",s.ZodEnum="ZodEnum",s.ZodEffects="ZodEffects",s.ZodNativeEnum="ZodNativeEnum",s.ZodOptional="ZodOptional",s.ZodNullable="ZodNullable",s.ZodDefault="ZodDefault",s.ZodCatch="ZodCatch",s.ZodPromise="ZodPromise",s.ZodBranded="ZodBranded",s.ZodPipeline="ZodPipeline",s.ZodReadonly="ZodReadonly"})(m||(m={}));const k=O.create,Ee=M.create;V.create;const R=oe.create,ws=U.create,Ss=Ae.create;Z.create;const J=T.create,_=x.create,Ts=ce.create;de.create;F.create;const re=Oe.create,pe=K.create;le.create;E.create;H.create;const je={string:(s=>O.create({...s,coerce:!0})),number:(s=>M.create({...s,coerce:!0})),boolean:(s=>oe.create({...s,coerce:!0})),bigint:(s=>V.create({...s,coerce:!0})),date:(s=>U.create({...s,coerce:!0}))},Ze=/^#[0-9a-fA-F]{6}$/,As=4.5,Xe="#0F1B14",et="#FFFFFF";function tt(s){const[e,t,n]=[1,3,5].map(i=>{const r=Number.parseInt(s.slice(i,i+2),16)/255;return r<=.04045?r/12.92:((r+.055)/1.055)**2.4});return .2126*e+.7152*t+.0722*n}function st(s,e){const[t,n]=[tt(s),tt(e)].sort((i,r)=>r-i);return(t+.05)/(n+.05)}function kt(s){const e=st(s,Xe),t=st(s,et);return e>=t?{contrast:e,ink:Xe}:{contrast:t,ink:et}}function Is(s){return Ze.test(s)&&kt(s).contrast>=As}const se=s=>k().regex(new RegExp(`^${s}_[A-Za-z0-9]+$`)),wt=se("proj").brand(),ne=se("hyp").brand(),me=se("q").brand(),Os=se("ans").brand(),Cs=se("gf").brand(),St=Ee().int().min(1),$s=pe(["free_text","single_choice","multi_choice","rating"]),Ns=/^[a-z][a-z0-9_-]{0,63}$/,G=k().regex(Ns,"Invalid slug format"),Tt=_({id:me,hypothesisId:ne,prompt:k().min(1).max(2e3),responseShape:$s,choices:J(k().min(1).max(200)).nullable(),slug:G.nullable()}),At=_({id:ne,content:k().min(1).max(8e3),version:St,questions:J(Tt),slug:G.nullable()}),Y=pe(["prototype","beta","live"]),It=k().regex(Ze,"Use a hex color like #C6F26D").refine(Is,"Pick a lighter or darker color so the button text stays readable"),nt=_({generatedAt:ws(),projectId:wt,refreshAfterSeconds:Ee().int().min(30).max(86400),hypotheses:J(At),behavior:_({mode:Y.optional()}).optional(),appearance:_({customizable:R().optional(),accent:It.optional(),hideBranding:R().optional()}).optional(),paused:R().optional(),events:_({tracked:J(G),paused:R().optional()}).optional()});function xe(s){return J(Ss()).transform(e=>e.flatMap(t=>{const n=s.safeParse(t);return n.success?[n.data]:[]}))}const Rs=nt.extend({generatedAt:je.date(),refreshAfterSeconds:nt.shape.refreshAfterSeconds.catch(300),behavior:_({mode:Y.optional().catch(void 0)}).optional().catch(void 0),appearance:_({customizable:R().optional().catch(void 0),accent:It.optional().catch(void 0),hideBranding:R().optional().catch(void 0)}).optional().catch(void 0),paused:R().optional().catch(void 0),events:_({tracked:xe(G),paused:R().optional().catch(void 0)}).optional().catch(void 0),hypotheses:xe(At.extend({content:k().catch(""),version:St.catch(1),questions:xe(Tt)}))}),Es=/^vpk_[A-Za-z0-9_-]{32,}$/,js=k().regex(Es,"Invalid publishable key format"),Ot=Ts([_({kind:re("free_text"),text:k().max(8e3)}),_({kind:re("single_choice"),choice:k().max(200)}),_({kind:re("multi_choice"),choices:J(k().max(200)).min(1).max(20)}),_({kind:re("rating"),value:Ee().int().min(1).max(10)})]),X=k().min(8).max(64).regex(/^[A-Za-z0-9_-]+$/),Ct=k().min(8).max(64).regex(/^[A-Za-z0-9_-]+$/),Zs=_({questionId:me,hypothesisId:ne,payload:Ot,respondentSessionId:X,submissionId:Ct.optional(),mode:Y.optional()}),Ms=_({questionId:me,hypothesisId:ne,mode:Y}),Vs=pe(["close","skip","not_now","hide"]),Fs=_({action:Vs,mode:Y}),Ps=_({event:G}),zs=_({answer:_({id:Os,questionId:me,hypothesisId:ne,payload:Ot,respondentSessionId:X,origin:k().min(1).max(255),submittedAt:je.date()})}),$t=pe(["happy","neutral","sad"]),Ds=k().max(2e3).regex(/^\/[^?#]*$/),Ls=_({message:k().trim().min(1).max(8e3).optional(),sentiment:$t.optional(),pagePath:Ds.optional(),mode:Y.optional(),respondentSessionId:X,submissionId:Ct.optional()}).refine(s=>s.message!==void 0||s.sentiment!==void 0,{message:"Send a message, a sentiment, or both"}),qs=_({feedback:_({id:Cs,projectId:wt,message:k().min(1).max(8e3).nullable(),sentiment:$t.nullable().optional(),pagePath:k().max(2e3).nullable().optional(),respondentSessionId:X,origin:k().min(1).max(255),submittedAt:je.date()})}),Bs="0.0.10",Nt=1440*60*1e3,Rt="verdancy",Et="verdancy:off",jt="verdancy:test",ue={local:new Map,session:new Map};function Zt(s){try{const e=typeof window<"u"?window:globalThis;return(s==="session"?e.sessionStorage:e.localStorage)??null}catch{return null}}function ie(s,e){if(ue[s].has(e))return ue[s].get(e)??null;try{return Zt(s)?.getItem(e)??null}catch{return null}}function Q(s,e,t){try{const n=Zt(s);if(n){t===null?n.removeItem(e):n.setItem(e,t),ue[s].delete(e);return}}catch{}ue[s].set(e,t)}function P(s,e){return`verdancy:${s}:${e}`}function Us(s){return ie("session",P(s,"closed"))!==null}function Ks(s){Q("session",P(s,"closed"),new Date().toISOString())}function it(s,e=Date.now()){const t=ie("local",P(s,"not-now"));if(!t)return null;const n=new Date(t);return Number.isNaN(n.getTime())||n.getTime()<=e||n.getTime()-e>Nt?(Q("local",P(s,"not-now"),null),null):n}function Ws(s,e=Date.now()){const t=new Date(e+Nt);return Q("local",P(s,"not-now"),t.toISOString()),t}function ke(s){return ie("session",P(s,"hidden"))!==null}function rt(s,e){Q("session",P(s,"hidden"),e?new Date().toISOString():null)}function Mt(){return ie("local",Et)!==null}function ge(){return ie("local",jt)!==null}function Hs(){return Mt()?"off":ge()?"test":"on"}function Js(){let s=null;try{s=new URLSearchParams(globalThis.location?.search??"").get(Rt)?.toLowerCase()??null}catch{return null}if(s!=="off"&&s!=="test"&&s!=="on"||(Qs(),s===Hs()))return null;const e=new Date().toISOString();return Q("local",Et,s==="off"?e:null),Q("local",jt,s==="test"?e:null),s}function Qs(){try{const{hash:s,pathname:e,search:t}=globalThis.location,n=t.slice(1).split("&").filter(r=>{if(!r)return!1;const a=r.split("=")[0]??"";try{return decodeURIComponent(a.replaceAll("+"," "))!==Rt}catch{return!0}}),i=n.length>0?`?${n.join("&")}`:"";globalThis.history.replaceState(globalThis.history.state,"",`${e}${i}${s}`)}catch{}}const Gs="https://collect.verdancy.ai";class A extends Error{status;body;constructor(e,t){super(`Verdancy collector request failed with status ${e}`),this.status=e,this.body=t}}function z(s,e){const t=new URL(s??Gs);return t.pathname=`${t.pathname.replace(/\/$/,"")}/collect/${e.replace(/^\//,"")}`,t}async function D(s){try{return await s.json()}catch{return null}}function L(s){return{"X-Verdancy-Key":js.parse(s),"X-Verdancy-SDK":Bs,...ge()?{"X-Verdancy-Test":"1"}:{}}}async function Ys({collectOrigin:s,fetcher:e=fetch,mode:t,publicKey:n,signal:i}){const r=z(s,"/config");t&&r.searchParams.set("mode",t);const a=await e(r,{headers:L(n),method:"GET",signal:i}),o=await D(a);if(!a.ok)throw new A(a.status,o);return Rs.parse(o)}async function Xs({collectOrigin:s,fetcher:e=fetch,input:t,publicKey:n,signal:i}){const r=await e(z(s,"/answers"),{body:JSON.stringify(Zs.parse(t)),headers:{...L(n),"Content-Type":"application/json"},method:"POST",signal:i}),a=await D(r);if(!r.ok)throw new A(r.status,a);return zs.parse(a)}async function en({collectOrigin:s,fetcher:e=fetch,input:t,publicKey:n,signal:i}){const r=await e(z(s,"/events"),{body:JSON.stringify(Ps.parse(t)),headers:{...L(n),"Content-Type":"application/json"},keepalive:!0,method:"POST",signal:i});if(!r.ok)throw new A(r.status,await D(r))}async function tn({collectOrigin:s,fetcher:e=fetch,input:t,publicKey:n,signal:i}){const r=await e(z(s,"/step-back"),{body:JSON.stringify(Fs.parse(t)),headers:{...L(n),"Content-Type":"application/json"},keepalive:!0,method:"POST",signal:i});if(!r.ok)throw new A(r.status,await D(r))}async function sn({collectOrigin:s,fetcher:e=fetch,publicKey:t,signal:n}){const i=await e(z(s,"/badge-tap"),{headers:L(t),keepalive:!0,method:"POST",signal:n});if(!i.ok)throw new A(i.status,await D(i))}async function nn({collectOrigin:s,fetcher:e=fetch,input:t,publicKey:n,signal:i}){const r=await e(z(s,"/shown"),{body:JSON.stringify(Ms.parse(t)),headers:{...L(n),"Content-Type":"application/json"},method:"POST",signal:i});if(!r.ok)throw new A(r.status,await D(r))}async function rn({collectOrigin:s,fetcher:e=fetch,input:t,publicKey:n,signal:i}){const r=await e(z(s,"/feedback"),{body:JSON.stringify(Ls.parse(t)),headers:{...L(n),"Content-Type":"application/json"},method:"POST",signal:i}),a=await D(r);if(!r.ok)throw new A(r.status,a);return qs.parse(a)}class an{respondentSessionId;#t;#s=null;#i=null;#a;#d=!1;#x=new Set;#o;#h;#k=new Set;#g;#y=null;#e=[];#r=[];#S=!1;#C=!1;#l=new Set;#f=new Set;#b=new Map;#T=null;constructor({collectOrigin:e,fetcher:t,mode:n,publicKey:i,queueCapacity:r=bt,respondentSessionId:a}){this.#t=e,this.#a=t,this.#o=n,this.#h=i,this.#g=new Qt(r),this.respondentSessionId=X.parse(a??dn())}get config(){return this.#s}get current(){return this.#i}get isOpen(){return this.#d}get pending(){return this.#g.pending+(this.#i?1:0)}snapshot(){return{config:this.#s,current:this.#i,isOpen:this.#d,pending:this.pending}}onLateArrival(e){return this.#f.add(e),()=>{this.#f.delete(e)}}subscribe(e){return this.#x.add(e),e(this.snapshot()),()=>{this.#x.delete(e)}}setConfig(e){this.#s=e,this.#C=!1;const t=this.#e.splice(0).flatMap(n=>{const i=Pe(e,n);return!i||we(e.projectId,i)?[]:(this.#g.enqueue(i),this.#m(),[i])});this.#p();for(const n of t)for(const i of this.#f)i(n);for(const n of this.#r.splice(0))this.track(n);return e}refreshConfig(e={}){const t=()=>Ys({collectOrigin:this.#t,fetcher:this.#a,mode:this.#o,publicKey:this.#h,signal:e.signal}).then(n=>this.setConfig(n));return e.signal?t():(this.#y??=t().finally(()=>{this.#y=null}),this.#y)}askQuestion(e){if(!this.#s)return this.#e.includes(e)||this.#e.push(e),null;const t=Pe(this.#s,e);return!t||we(this.#s.projectId,t)?null:(this.#g.enqueue(t),this.#m(),this.#p(),t)}open(){return this.#d?this.snapshot():(this.#d=!0,this.#m(),this.#p(),this.snapshot())}close(){return this.#d?(this.#d=!1,this.#p(),this.snapshot()):this.snapshot()}dismiss(){const e=this.#i;return e?(this.#s&&dt(this.#s.projectId,e),this.#i=null,this.#m(),this.#i||(this.#d=!1),this.#p(),e):null}reportShown(e){const t=this.#i;if(!t)return;const n=he(t);this.#k.has(n)||(this.#k.add(n),nn({collectOrigin:this.#t,fetcher:this.#a,input:{hypothesisId:t.hypothesis.id,mode:e,questionId:t.question.id},publicKey:this.#h}).catch(()=>{}))}reportStepBack(e,t){this.#s&&tn({collectOrigin:this.#t,fetcher:this.#a,input:{action:e,mode:t},publicKey:this.#h}).catch(()=>{})}reportBadgeTap(){this.#s&&sn({collectOrigin:this.#t,fetcher:this.#a,publicKey:this.#h}).catch(()=>{})}track(e){if(!G.safeParse(e).success)return;const t=this.#s;if(!t){this.#r.includes(e)||this.#r.push(e),this.#S||(this.#S=!0,this.refreshConfig().catch(()=>{}));return}const n=t.events;if(!n||n.paused||this.#C||!n.tracked.includes(e))return;const i=ge();!i&&!this.#c(t.projectId,e)||en({collectOrigin:this.#t,fetcher:this.#a,input:{event:e},publicKey:this.#h}).catch(r=>{if(r instanceof A&&r.status===402){this.#C=!0;return}i||this.#$(t.projectId,e)})}#$(e,t){const n=new Date().toISOString().slice(0,10);this.#l.delete(`${n}:${t}`);try{const i=fe();if(!i)return;const r=ct(e),a=JSON.parse(i.getItem(r)??"null");if(!a||typeof a!="object"||a.day!==n||!Array.isArray(a.events))return;const o=a.events.filter(l=>l!==t);i.setItem(r,JSON.stringify({day:n,events:o}))}catch{}}#c(e,t){const n=new Date().toISOString().slice(0,10),i=`${n}:${t}`;if(this.#l.has(i))return!1;this.#l.add(i);try{const r=fe();if(!r)return!0;const a=ct(e),o=JSON.parse(r.getItem(a)??"null"),l=o&&typeof o=="object"&&o.day===n&&Array.isArray(o.events)?o.events.filter(h=>typeof h=="string"):[];if(l.includes(t))return!1;l.push(t),r.setItem(a,JSON.stringify({day:n,events:l.slice(-cn)}))}catch{}return!0}answer(e,t={}){const n=this.#i;if(!n)return Promise.resolve(null);if(this.#T?.question!==n){const i=this.#A(n,e,t).finally(()=>{this.#T?.request===i&&(this.#T=null)});this.#T={question:n,request:i}}return this.#T.request}async#A(e,t,n){const i=await Xs({collectOrigin:this.#t,fetcher:this.#a,input:{hypothesisId:e.hypothesis.id,mode:n.mode,payload:t,questionId:e.question.id,respondentSessionId:this.respondentSessionId,submissionId:this.#w(e)},publicKey:this.#h});return this.#b.delete(e),this.#s&&dt(this.#s.projectId,e),this.#i!==e||(this.#i=null,this.#m(),this.#i||(this.#d=!1),this.#p()),i}async submitFeedback(e){const t=typeof e=="string"?{message:e}:e,n=t.submissionId?null:t.message??"",i=t.submissionId??this.#w(n??""),r=await rn({collectOrigin:this.#t,fetcher:this.#a,input:{message:t.message,mode:t.mode,pagePath:t.pagePath,respondentSessionId:this.respondentSessionId,sentiment:t.sentiment,submissionId:i},publicKey:this.#h});return n!==null&&this.#b.delete(n),r}#w(e){let t=this.#b.get(e);return t||(t=`sub_${crypto.randomUUID().replaceAll("-","")}`,this.#b.set(e,t)),t}#m(){for(;!this.#i;){const e=this.#g.dequeue();if(!e)return;(!this.#s||!we(this.#s.projectId,e))&&(this.#i=e)}}#p(){const e=this.snapshot();for(const t of this.#x)t(e)}}const at="verdancy:respondent";function ot(){return`respondent_${crypto.randomUUID().replaceAll("-","")}`}const on=200;function Vt(s){return`verdancy:${s}:done`}const cn=200;function ct(s){return`verdancy:${s}:tracked`}function he(s){return`${s.question.id}@${s.hypothesis.version}`}function fe(){return typeof window<"u"?window.localStorage:null}function Ft(s){try{const e=JSON.parse(fe()?.getItem(Vt(s))??"[]");return Array.isArray(e)?e.filter(t=>typeof t=="string"):[]}catch{return[]}}function we(s,e){return Ft(s).includes(he(e))}function dt(s,e){try{const t=Ft(s).filter(n=>n!==he(e));t.push(he(e)),fe()?.setItem(Vt(s),JSON.stringify(t.slice(-on)))}catch{}}function dn(){try{const s=typeof window<"u"?window.localStorage:null,e=s?.getItem(at);if(e&&X.safeParse(e).success)return e;const t=ot();return s?.setItem(at,t),t}catch{return ot()}}const ln=4e3,un=100,lt="verdancy-widget",hn=globalThis.HTMLElement??class{};class fn extends hn{static observedAttributes=["allow-hide","auto-refresh","collect-origin","exclude","intro-text","mode","offset-x","offset-y","position","public-key","show-intro","silent"];#t=null;#s=null;#i=!1;#a=null;#d=null;#x=0;#o=!1;#h=null;#k=null;#g=null;#y=null;#e=null;#r=null;#S=null;#C={};#l=null;#f=null;#b=!1;#T=!1;#$=!1;#c=!1;#A=!1;#w=null;#m=null;#p=null;#N=null;#v=null;constructor(){super(),this.attachShadow({mode:"open"})}get publicKey(){return this.getAttribute("public-key")??""}set publicKey(e){this.setAttribute("public-key",e)}get collectOrigin(){return this.getAttribute("collect-origin")??void 0}set collectOrigin(e){e?this.setAttribute("collect-origin",e):this.removeAttribute("collect-origin")}get position(){const e=this.getAttribute("position");return mn(e)?e:"bottom-right"}set position(e){this.setAttribute("position",e)}get offset(){return{x:ut(this,"offset-x",24),y:ut(this,"offset-y",24)}}set offset(e){e.x!==void 0&&this.setAttribute("offset-x",String(e.x)),e.y!==void 0&&this.setAttribute("offset-y",String(e.y))}get silent(){return this.hasAttribute("silent")}set silent(e){e?this.setAttribute("silent",""):this.removeAttribute("silent")}get mode(){return this.behavior.mode}set mode(e){e?this.setAttribute("mode",e):this.removeAttribute("mode")}get introText(){return this.getAttribute("intro-text")??void 0}set introText(e){e?this.setAttribute("intro-text",e):this.removeAttribute("intro-text")}get showIntro(){const e=this.getAttribute("show-intro");if(e!==null)return e!=="false"}set showIntro(e){e===void 0?this.removeAttribute("show-intro"):this.setAttribute("show-intro",e?"true":"false")}get behavior(){return Fe({introText:this.introText,mode:this.#r?.config?.behavior?.mode??this.getAttribute("mode"),showIntro:this.showIntro})}get introOpen(){return this.#o}get theme(){return this.#C}set theme(e){this.#C=e,this.#n()}get autoRefresh(){return this.getAttribute("auto-refresh")!=="false"}get exclude(){return this.hasAttribute("exclude")&&this.getAttribute("exclude")!=="false"}set exclude(e){e?this.setAttribute("exclude",""):this.removeAttribute("exclude")}get allowHide(){return this.getAttribute("allow-hide")!=="false"}set allowHide(e){e?this.removeAttribute("allow-hide"):this.setAttribute("allow-hide","false")}get off(){return this.exclude||Mt()}get hiddenForVisit(){return!!this.publicKey&&ke(this.publicKey)}get notNowUntil(){return this.publicKey?it(this.publicKey):null}connectedCallback(){this.#T||(this.shadowRoot?.addEventListener("keydown",e=>{if(e.key==="Escape"){if(this.#c){this.#c=!1,this.#n(),this.#I("[data-action='options']");return}if(this.#A){this.#A=!1,this.#n(),this.#I("[data-action='about']");return}this.#q()}}),this.#T=!0),this.#U(),this.#X(),this.#O(),this.#n(),this.#L()}#X(){const e=Js();e==="off"?(console.info("[verdancy] Off in this browser (?verdancy=off): nothing is shown or sent. Visit with ?verdancy=on to turn it back on."),this.#j("Verdancy is off in this browser for this site. Add ?verdancy=on to the address to turn it back on.")):e==="test"?(console.info("[verdancy] Test mode in this browser (?verdancy=test): the widget works, but nothing it sends is saved. Visit with ?verdancy=on to leave it."),this.#j("Test mode: try anything, nothing you send is saved. Add ?verdancy=on to the address to leave it.")):e==="on"&&(console.info("[verdancy] Back on in this browser (?verdancy=on)."),this.#j("Verdancy is back on in this browser."))}disconnectedCallback(){this.#K(),this.#F(),this.#l=null,this.#f=null,this.#S?.(),this.#S=null,this.#e=null}attributeChangedCallback(e){this.isConnected&&((e==="collect-origin"||e==="public-key"||e==="exclude")&&(this.#ne(),this.#L()),this.#n())}#L(){!this.autoRefresh||!this.publicKey||this.refreshConfig().catch(()=>{})}async refreshConfig(){this.#O();const e=this.#e;try{const t=await e?.refreshConfig()??null;return t?.paused&&e===this.#e&&console.warn("[verdancy] This organization reached its plan's response limit, so the widget is hidden. Upgrade in the Verdancy dashboard under Plan & usage."),this.#b&&e===this.#e&&(this.#b=!1,this.#n()),t}catch(t){throw e===this.#e&&this.#ee(t),t}}#ee(e){const t=e instanceof A?e.status:null;if(t===401)console.error("[verdancy] This publishable key isn't valid or was revoked. Copy an active key from the Verdancy dashboard (Settings → Keys).");else if(t===403)console.error(`[verdancy] ${globalThis.location?.origin??"This site"} isn't in the project's allowed URLs, so the widget is hidden. Add it in the Verdancy dashboard under Settings → Active URLs.`);else if(t===410)console.error("[verdancy] This Verdancy project is archived, so the widget is hidden.");else{console.warn("[verdancy] Could not reach Verdancy to load the widget config (offline, or blocked by an ad blocker or network policy).",e);return}this.#b=!0,this.#n()}async#M(e,t){const n=e==="answer"?this.#r?.current:"feedback";if(!n||this.#f===n)return;const i=this.#e,r=this.#x;this.#f=n,this.#l=null,this.#n();try{e==="answer"?await this.answer():e==="reaction"&&t?await this.#te(t):await this.submitFeedback()}catch(a){if(i===this.#e&&(n!=="feedback"||r===this.#x)){const o=e==="reaction"?"tap the face again":void 0;this.#l={for:n,text:gn(a,o)}}}finally{i===this.#e&&(this.#f===n&&(this.#f=null),this.#n())}}snapshot(){return this.#r??{config:null,current:null,isOpen:!1,pending:0}}openIntro(){this.#u("intro"),this.#o=!0,this.#R({render:!1}),this.#n(),this.#_("verdancy:intro",{text:this.behavior.intro.text}),this.#u("introNoAction"),this.#g=setTimeout(()=>{this.#E({markSeen:!1})},this.behavior.intro.noActionMs)}closeIntro(){this.#E({markSeen:!0})}track(e){this.#O(),this.#e?.track(e)}askQuestion(e){this.#O();const t=this.#e?.askQuestion(e)??null;return t&&this.#_("verdancy:arrive",t),t}open(){return this.#O(),this.#u("autoOpen"),this.#o&&this.#E({markSeen:!0,render:!1}),this.snapshot().pending>0&&this.#R({render:!1}),this.#e?.open()??this.snapshot()}#q(){this.snapshot().isOpen&&this.snapshot().current&&this.publicKey&&(Ks(this.publicKey),this.#e?.reportStepBack("close",this.mode)),this.close()}close(){this.#c=!1,this.#l=null,this.#u("autoOpen"),this.#R({render:!1}),this.#o&&this.#E({markSeen:!0,render:!1});const e=this.#e?.close()??this.snapshot();return this.#n(),e}reportShown(){this.#e?.reportShown(this.mode)}async answer(e){const t=e??this.#le();if(!t)return null;const n=await this.#e?.answer(t,{mode:this.mode});return n&&(this.#R({render:!1}),this.#_("verdancy:answer",n)),n??null}async submitFeedback(e){const t=e===void 0,n=typeof e=="object"?e:{message:e},i=(t?this.#s?.value:n.message)?.trim()||void 0,r=t?this.#a??void 0:n.sentiment;if(!i&&!r)return null;this.#O();const a=await this.#e?.submitFeedback({message:i,mode:this.mode,pagePath:mt(),sentiment:r,submissionId:t?this.#d??void 0:void 0});return a&&(t&&this.#R({render:!1}),this.#_("verdancy:feedback",a),this.#n()),a??null}async#te(e){this.#O();const t=this.#d??bn();this.#d=t;const n=this.#a,i=this.#x;this.#a=e;try{const r=await this.#e?.submitFeedback({mode:this.mode,pagePath:mt(),sentiment:e,submissionId:t});r&&this.#_("verdancy:feedback",r)}catch(r){throw i===this.#x&&(this.#a=n),r}}#R({render:e=!0}={}){const t=this.#i;this.#i=!1,this.#x+=1,this.#a=null,this.#d=null,this.#s&&(this.#s.value=""),e&&this.#n(),t&&this.snapshot().pending>0&&!this.snapshot().isOpen&&this.#Z()}dismiss(){this.#c=!1;const e=this.#e?.dismiss()??null;return e&&this.#_("verdancy:dismiss",e),e}notNow(){if(!this.publicKey)return null;const e=Ws(this.publicKey);return this.#B(),this.#j("Got it. We won't ask again today. Tap the leaf any time to share a thought."),this.#_("verdancy:not-now",{until:e.toISOString()}),e}hide(){return!this.publicKey||!this.allowHide?!1:(rt(this.publicKey,!0),this.#B(),this.#j("Hidden for this visit. Tap the tab on the edge to bring it back."),this.#_("verdancy:hide",{}),!0)}show(){!this.publicKey||!ke(this.publicKey)||(rt(this.publicKey,!1),this.#F(),this.#n())}#B(){this.#c=!1,this.#l=null,this.#u("autoOpen"),this.#u("intro"),this.#R({render:!1}),this.#o&&this.#E({markSeen:!0,render:!1}),this.#e?.close()}#V(){return this.publicKey?it(this.publicKey)!==null||ke(this.publicKey):!1}#j(e){this.#F(),this.#w=e,this.#n(),this.#p=setTimeout(()=>{this.#p=null,this.#v&&(this.#v.textContent=e)},un),this.#m=setTimeout(()=>{this.#m=null,this.#w=null,this.#v&&(this.#v.textContent=""),this.#n()},ln)}#F(){this.#m&&clearTimeout(this.#m),this.#p&&clearTimeout(this.#p),this.#m=null,this.#p=null,this.#w=null,this.#v&&(this.#v.textContent="")}#U(){return!this.shadowRoot||this.#N?this.#N:(this.#N=document.createElement("div"),this.#N.style.display="contents",this.#v=document.createElement("div"),this.#v.setAttribute("role","status"),this.#v.setAttribute("style","position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0;"),this.shadowRoot.replaceChildren(this.#N,this.#v),this.#N)}#I(e){this.shadowRoot?.querySelector(e)?.focus()}#O(){if(this.#e||!this.publicKey||this.off)return;const e={collectOrigin:this.collectOrigin,mode:Fe({mode:this.getAttribute("mode")}).mode,publicKey:this.publicKey};this.#e=new an(e);const t=this.#e.onLateArrival(i=>{this.#_("verdancy:arrive",i)}),n=this.#e.subscribe(i=>{const r=this.#r?.current,a=this.mode;this.#r=i;const o=!!(i.current&&i.current!==r);o&&!r&&(this.#$=!0),i.isOpen&&(this.#$=!1),this.mode!==a&&this.#se(),this.#n(),this.#_("verdancy:change",i),!this.silent&&o&&!this.#V()&&this.#ue(),o&&!i.isOpen&&this.#Z(),i.config&&this.#ie(i.config.projectId)});this.#S=()=>{t(),n()}}#se(){this.#u("autoOpen"),this.#u("intro"),this.#h=null,this.#o&&!this.behavior.intro.enabled&&this.#E({markSeen:!1,render:!1}),this.snapshot().pending>0&&!this.snapshot().isOpen&&this.#Z()}#ne(){this.#K(),this.#b=!1,this.#l=null,this.#f=null,this.#s&&(this.#s.value=""),this.#t&&(this.#t.value=""),this.#a=null,this.#d=null,this.#o=!1,this.#h=null,this.#$=!1,this.#S?.(),this.#S=null,this.#e=null,this.#r=null,this.#O()}#ie(e){if(this.#r?.config?.paused||this.#h===e)return;this.#h=e;const{intro:t}=this.behavior;!t.enabled||Bt(e,t.scope)||this.#V()||(this.#k=setTimeout(()=>{this.#k=null,!(this.snapshot().isOpen||this.#i)&&this.openIntro()},t.delayMs))}#Z(){const e=this.behavior.autoOpenDelayMs,t=()=>this.#V()||!this.#$&&!!this.publicKey&&Us(this.publicKey);e===null||this.#y||t()||(this.#y=setTimeout(()=>{if(this.#y=null,!t()&&!(this.#o||this.#i)){if(this.#k){this.#u("intro"),this.openIntro();return}this.snapshot().pending>0&&!this.snapshot().isOpen&&this.open()}},e))}#E({markSeen:e,render:t=!0}){if(this.#u("intro"),this.#u("introNoAction"),!this.#o)return;this.#o=!1;const n=this.#r?.config?.projectId;e&&n&&Ut(n,this.behavior.intro.scope),t&&this.#n(),this.snapshot().pending>0&&!this.snapshot().isOpen&&this.#Z()}#u(e){e==="autoOpen"&&this.#y&&(clearTimeout(this.#y),this.#y=null),e==="intro"&&this.#k&&(clearTimeout(this.#k),this.#k=null),e==="introNoAction"&&this.#g&&(clearTimeout(this.#g),this.#g=null)}#K(){this.#u("autoOpen"),this.#u("intro"),this.#u("introNoAction")}#n(){const e=this.#U();if(!e)return;if(this.off){e.innerHTML=this.#w?`<style>${this.#D()}</style><div class="shell">${this.#P()}</div>`:"";return}if(this.#b||this.#r?.config?.paused){e.innerHTML="";return}if(this.hiddenForVisit){e.innerHTML=`
        <style>${this.#D()}</style>
        <div class="shell">${this.#P()}</div>
        <button class="edge-tab" type="button" data-action="unhide" aria-label="Show Verdancy" title="Show Verdancy"></button>
      `,this.#W();return}const t=this.#re(),n=this.#r,i=n?.current??null,r=n?.pending??0,a=!!(n?.isOpen&&i),o=this.#o&&!a,l=this.#i&&!a&&!o,h=a||l||o,y=this.behavior,$=this.notNowUntil!==null,ye=$?"static":y.bubbleStyle;!a&&!l&&(this.#c=!1),h||(this.#A=!1);const Me=this.#A,be=Me?" hidden":"";e.innerHTML=`
      <style>${this.#D()}</style>
      <div class="shell" data-open="${h?"true":"false"}" data-pending="${r>0?"true":"false"}" data-bubble="${ye}">
        ${o?`<section class="dialog" role="dialog" aria-label="Verdancy" data-intro aria-live="polite"${be}>
                <div class="dialog-head">
                  <span>Verdancy</span>
                  <button class="icon-btn" type="button" data-action="close" aria-label="Close">×</button>
                </div>
                <p class="prompt">${I(y.intro.text)}</p>
                <div class="actions">
                  <button class="btn" type="button" data-action="intro-ok">Got it</button>
                </div>
                ${this.#z()}
              </section>`:""}
        ${a&&i?`<section class="dialog" role="dialog" aria-label="Verdancy feedback" aria-live="polite"${be}>
                ${this.#G()}
                ${this.#c?this.#Y({forQuestion:!0}):""}
                <p class="prompt">${I(i.question.prompt)}</p>
                ${this.#de(i)}
                ${this.#J(i)}
                <div class="actions">
                  <button class="btn btn-subtle" type="button" data-action="dismiss">Skip</button>
                  ${this.#Q("answer",i)}
                </div>
                ${this.#z()}
              </section>`:""}
        ${l?`<section class="dialog" role="dialog" aria-label="Verdancy feedback" aria-live="polite"${be}>
                ${this.#G()}
                ${this.#c?this.#Y({forQuestion:!1}):""}
                ${this.#oe()}
                ${this.#z()}
              </section>`:""}
        ${Me?this.#ce():""}
        ${this.#P()}
        <button class="bubble" type="button" data-action="open" aria-label="Open Verdancy feedback">
          <svg class="sprout" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <path d="M24 40 V24" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"></path>
            <path d="M24 24 C21.5 17 15 13 8 11 C8.5 19.5 13.5 25.5 22 26 Z" fill="currentColor"></path>
            <path d="M24 24 C26.5 17 33 13 40 11 C39.5 19.5 34.5 25.5 26 26 Z" fill="currentColor"></path>
          </svg>
          ${r>0&&!$?`<span class="badge">${r}</span>`:""}
          ${ge()?'<span class="test-mark" title="Test mode: nothing sent is saved">Test</span>':""}
        </button>
      </div>
    `,this.#t=e.querySelector("[data-answer-input]"),this.#s=e.querySelector("[data-feedback-input]"),this.#ae(t,i),a&&this.#e?.reportShown(y.mode),this.#W()}#W(){this.shadowRoot?.querySelectorAll("[data-action]").forEach(e=>{e.addEventListener("click",()=>{const t=e.dataset.action;if(t==="options"&&(this.#c=!this.#c,this.#n(),this.#I(this.#c?"[data-action='not-now']":"[data-action='options']")),t==="not-now"&&(this.notNow()&&this.#e?.reportStepBack("not_now",this.mode),this.#I(".bubble")),t==="hide"&&this.hide()&&(this.#e?.reportStepBack("hide",this.mode),this.#I(".edge-tab")),t==="unhide"&&(this.show(),this.#I(".bubble")),t==="feedback-instead"&&(this.close(),this.#l=null,this.#i=!0,this.#n()),t==="open"&&(this.snapshot().isOpen||this.#i||this.#o?this.close():this.snapshot().pending>0?this.open():(this.#l=null,this.#i=!0,this.#n())),t==="about"&&(this.#A=!0,this.#e?.reportBadgeTap(),this.#n(),this.#I("[data-action='about-back']")),t==="about-back"&&(this.#A=!1,this.#n(),this.#I("[data-action='about']")),t==="close"&&this.#q(),t==="intro-ok"&&this.closeIntro(),t==="dismiss"&&this.dismiss()&&this.#e?.reportStepBack("skip",this.mode),t==="answer"&&this.#M("answer"),t==="feedback"&&this.#M("feedback"),t==="face"){const n=e.dataset.sentiment;pt(n)&&this.#M("reaction",n)}})})}#re(){const e=this.shadowRoot;if(!e)return null;const t=e.activeElement;return{answer:this.#t?.value??"",checked:[...e.querySelectorAll("[data-choice-input]:checked, [data-rating-input]:checked")].map(n=>n.value),feedback:this.#s?.value??"",face:t instanceof HTMLElement&&pt(t.dataset.sentiment)?t.dataset.sentiment:null,focus:t===this.#t?"answer":t===this.#s?"feedback":null,question:this.#H}}#H=null;#ae(e,t){const n=e!==null&&e.question===t;if(this.#H=t,!!e){if(this.#s&&e.feedback&&(this.#s.value=e.feedback),n){this.#t&&e.answer&&(this.#t.value=e.answer);for(const i of this.shadowRoot?.querySelectorAll("[data-choice-input], [data-rating-input]")??[])e.checked.includes(i.value)&&(i.checked=!0)}e.focus==="answer"&&n&&this.#t?.focus(),e.focus==="feedback"&&this.#s?.focus(),e.face&&this.shadowRoot?.querySelector(`[data-sentiment="${e.face}"]`)?.focus()}}#oe(){const e=this.#a,t=this.#f==="feedback",n=ft.map(o=>`<button class="face" type="button" data-action="face" data-sentiment="${o.value}" aria-pressed="${e===o.value?"true":"false"}"${t?' aria-disabled="true"':""}>
          ${o.icon}<span>${o.label}</span>
        </button>`).join(""),i=ft.find(o=>o.value===e),r=i?`<label class="note-prompt" for="verdancy-feedback-note">${i.followUp} <span>(optional)</span></label>
        <textarea class="answer note" id="verdancy-feedback-note" data-feedback-input rows="3"></textarea>`:"",a=i?`<div class="actions">
          <button class="btn btn-subtle" type="button" data-action="close">Done</button>
          ${this.#Q("feedback","feedback")}
        </div>`:"";return`<p class="prompt">How is your experience on this page?</p>
      <div class="faces" role="group" aria-label="How is your experience on this page?">${n}</div>
      ${r}
      ${this.#J("feedback")}
      ${a}`}#J(e){return this.#l?.for===e?`<p class="notice" role="alert">${I(this.#l.text)}</p>`:""}#Q(e,t){const n=this.#f===t;return`<button class="btn" type="button" data-action="${e}"${n?" disabled":""}>${n?"Sending…":"Send"}</button>`}#G(){return`<div class="dialog-head">
      <span>Verdancy</span>
      <span class="head-actions">
        <button class="icon-btn options-btn" type="button" data-action="options" aria-label="Options" title="Options" aria-expanded="${this.#c?"true":"false"}"${this.#c?' aria-controls="verdancy-options"':""}>⋯</button>
        <button class="icon-btn" type="button" data-action="close" aria-label="Close">×</button>
      </span>
    </div>`}#Y({forQuestion:e}){return`<div class="options" id="verdancy-options">
      <button class="option" type="button" data-action="not-now">Not now, ask me tomorrow</button>
      ${this.allowHide?'<button class="option" type="button" data-action="hide">Hide Verdancy for this visit</button>':""}
      ${e?'<button class="option" type="button" data-action="feedback-instead">Send feedback instead</button>':""}
    </div>`}#P(){return this.#w?`<p class="toast" aria-hidden="true">${I(this.#w)}</p>`:""}#z(){return this.#r?.config?.appearance?.hideBranding?"":`<button class="branding" type="button" data-action="about" aria-label="Powered by Verdancy: what is this?">
      Powered by <span class="branding-name">Verdancy</span>
    </button>`}#ce(){const e=typeof location>"u"?"":location.hostname.replace(/^www\./,""),t=e?I(e):"This site";return`<section class="dialog" role="dialog" aria-label="About Verdancy" data-about>
      <div class="dialog-head">
        <span>About Verdancy</span>
      </div>
      <p class="prompt">${t} uses Verdancy to ask visitors a few short questions, so its team knows what to build next.</p>
      <p class="about-note">Verdancy collects and stores your answers for ${e?t:"this site"}'s team. It sets no cookies and doesn't follow you to other sites.</p>
      <div class="actions">
        <button class="btn btn-subtle" type="button" data-action="about-back">Back</button>
        <a class="btn" href="https://verdancy.ai?ref=widget" target="_blank" rel="noopener">Learn more</a>
      </div>
    </section>`}#de(e){const t=e.question;return t.responseShape==="free_text"?'<textarea class="answer" data-answer-input rows="4" placeholder="Write a quick note"></textarea>':t.responseShape==="single_choice"?`<div class="choice-list" role="radiogroup">
        ${ht(t.choices).map(n=>`<label class="choice">
              <input type="radio" name="verdancy-choice" value="${I(n)}" data-choice-input>
              <span>${I(n)}</span>
            </label>`).join("")}
      </div>`:t.responseShape==="multi_choice"?`<div class="choice-list">
        ${ht(t.choices).map(n=>`<label class="choice">
              <input type="checkbox" value="${I(n)}" data-choice-input>
              <span>${I(n)}</span>
            </label>`).join("")}
      </div>`:`<div class="rating-scale" role="radiogroup" aria-label="Rating">
      ${Array.from({length:10},(n,i)=>i+1).map(n=>`<label class="rating-option">
            <input type="radio" name="verdancy-rating" value="${n}" data-rating-input>
            <span>${n}</span>
          </label>`).join("")}
    </div>`}#le(){const e=this.#r?.current;if(!e)return null;if(e.question.responseShape==="free_text"){const t=this.#t?.value.trim()??"";return t.length>0?{kind:"free_text",text:t}:null}if(e.question.responseShape==="single_choice"){const t=this.shadowRoot?.querySelector("[data-choice-input]:checked");return t?{choice:t.value,kind:"single_choice"}:null}if(e.question.responseShape==="multi_choice"){const t=[...this.shadowRoot?.querySelectorAll("[data-choice-input]:checked")??[]].map(n=>n.value);return t.length>0?{choices:t,kind:"multi_choice"}:null}if(e.question.responseShape==="rating"){const t=this.shadowRoot?.querySelector("[data-rating-input]:checked"),n=Number(t?.value);return Number.isInteger(n)?{kind:"rating",value:n}:null}return null}#ue(){const e=this.shadowRoot?.querySelector(".bubble");!e||!("animate"in e)||e.animate([{transform:"scale(1)"},{transform:"scale(1.08)"},{transform:"scale(1)"}],{duration:420,easing:"cubic-bezier(.2,.8,.2,1)"})}#_(e,t){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0,detail:t}))}#D(){const e=this.offset,t=this.position,n=t.startsWith("top")?"top":"bottom",i=t.endsWith("left")?"left":"right",r=this.#r?.config?.appearance,a=r?.customizable?this.#C:{},o=r?.accent??a.accent??"#C6F26D",l=a.background??"#F6F5F2",h=a.text??"#1A1A1A";return`
      :host {
        --verdancy-accent: ${o};
        --verdancy-accent-ink: ${Ze.test(o)?kt(o).ink:"#0F1B14"};
        --verdancy-bg: ${l};
        --verdancy-text: ${h};
        /* Dark hairline inside a light halo, so the widget reads as its own
           element on light, cream, dark, and brand-colored pages alike. */
        --verdancy-ring: 0 0 0 1px rgb(15 27 20 / 45%), 0 0 0 4px rgb(255 255 255 / 72%);
        all: initial;
        font-family: "Manrope", ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif;
      }

      .shell {
        position: fixed;
        ${n}: ${e.y}px;
        ${i}: ${e.x}px;
        z-index: 2147483000;
        display: grid;
        justify-items: ${i==="left"?"start":"end"};
        gap: 12px;
        color: var(--verdancy-text);
      }

      .bubble {
        position: relative;
        display: grid;
        width: 56px;
        height: 56px;
        place-items: center;
        border: 0;
        border-radius: 999px;
        background: var(--verdancy-accent);
        box-shadow: var(--verdancy-ring), 0 18px 42px rgb(15 27 20 / 28%);
        color: var(--verdancy-accent-ink);
        cursor: pointer;
      }

      .shell[data-bubble="pulse"]:not([data-open="true"]) .bubble,
      .shell[data-bubble="subtle_pulse"][data-pending="true"]:not([data-open="true"]) .bubble {
        animation: verdancy-pulse 2400ms ease-in-out infinite;
      }

      @keyframes verdancy-pulse {
        0%,
        100% {
          box-shadow:
            var(--verdancy-ring),
            0 18px 42px rgb(15 27 20 / 28%),
            0 0 0 4px color-mix(in oklab, var(--verdancy-accent) 60%, transparent);
        }
        50% {
          box-shadow:
            var(--verdancy-ring),
            0 18px 42px rgb(15 27 20 / 28%),
            0 0 0 18px color-mix(in oklab, var(--verdancy-accent) 0%, transparent);
        }
      }

      .sprout {
        display: block;
        width: 26px;
        height: 26px;
      }

      .badge {
        position: absolute;
        top: -4px;
        right: -4px;
        display: grid;
        min-width: 20px;
        height: 20px;
        place-items: center;
        border-radius: 999px;
        background: #0F1B14;
        color: #F6F5F2;
        font: 500 11px / 1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      }

      .test-mark {
        position: absolute;
        bottom: -6px;
        left: 50%;
        transform: translateX(-50%);
        padding: 1px 5px;
        border-radius: 4px;
        background: #FFD166;
        color: #0F1B14;
        font: 600 9px / 1.3 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        pointer-events: none;
      }

      .dialog {
        box-sizing: border-box;
        width: min(360px, calc(100vw - 32px));
        max-height: calc(100dvh - 120px);
        overflow-y: auto;
        padding: 18px;
        border-radius: 18px;
        background: var(--verdancy-bg);
        box-shadow: var(--verdancy-ring), 0 24px 70px rgb(15 27 20 / 28%);
      }

      .dialog-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        color: rgb(15 27 20 / 68%);
        font: 500 11px / 1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        letter-spacing: .16em;
        text-transform: uppercase;
      }

      .prompt {
        margin: 16px 0 14px;
        color: var(--verdancy-text);
        font-size: 16px;
        line-height: 1.45;
      }

      .answer {
        box-sizing: border-box;
        width: 100%;
        min-height: 104px;
        padding: 12px 13px;
        border: 1px solid rgb(15 27 20 / 20%);
        border-radius: 12px;
        outline: none;
        resize: vertical;
        background: rgb(255 255 255 / 38%);
        color: var(--verdancy-text);
        font-family: inherit;
        font-size: 14px;
        font-weight: 400;
        line-height: 1.5;
      }

      /* Under 16px, iOS zooms the page when the field is focused. */
      @media (pointer: coarse) {
        .answer {
          font-size: 16px;
        }
      }

      .answer:focus {
        border-color: var(--verdancy-accent);
        box-shadow: 0 0 0 3px color-mix(in oklab, var(--verdancy-accent) 26%, transparent);
      }

      .choice-list {
        display: grid;
        gap: 8px;
      }

      .choice {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        gap: 10px;
        align-items: center;
        min-height: 42px;
        padding: 10px 12px;
        border: 1px solid rgb(15 27 20 / 16%);
        border-radius: 12px;
        background: rgb(255 255 255 / 28%);
        color: var(--verdancy-text);
        cursor: pointer;
        font-size: 14px;
        line-height: 1.35;
      }

      .choice input,
      .rating-option input {
        accent-color: var(--verdancy-accent);
      }

      .choice:has(input:checked),
      .rating-option:has(input:checked) span {
        border-color: var(--verdancy-accent);
        background: color-mix(in oklab, var(--verdancy-accent) 24%, transparent);
      }

      .rating-scale {
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 8px;
      }

      .rating-option {
        display: grid;
        cursor: pointer;
      }

      .rating-option input {
        position: absolute;
        opacity: 0;
        pointer-events: none;
      }

      .rating-option span {
        display: grid;
        min-height: 40px;
        place-items: center;
        border: 1px solid rgb(15 27 20 / 16%);
        border-radius: 999px;
        background: rgb(255 255 255 / 28%);
        color: var(--verdancy-text);
        font: 500 13px / 1 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      }

      .faces {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
      }

      .face {
        display: grid;
        justify-items: center;
        gap: 4px;
        padding: 10px 4px 8px;
        border: 1px solid rgb(15 27 20 / 16%);
        border-radius: 12px;
        background: rgb(255 255 255 / 28%);
        color: var(--verdancy-text);
        font-family: inherit;
        font-size: 12px;
        font-weight: 500;
        line-height: 1.2;
        cursor: pointer;
      }

      .face svg {
        width: 26px;
        height: 26px;
      }

      .face:hover {
        border-color: rgb(15 27 20 / 32%);
      }

      .face[aria-pressed="true"] {
        border-color: var(--verdancy-accent);
        background: color-mix(in oklab, var(--verdancy-accent) 24%, transparent);
      }

      .face:focus-visible {
        outline: 2px solid var(--verdancy-accent);
        outline-offset: 2px;
      }

      .face[aria-disabled="true"] {
        cursor: default;
        opacity: 0.6;
      }

      .note-prompt {
        display: block;
        margin: 14px 0 8px;
        color: var(--verdancy-text);
        font-size: 14px;
        line-height: 1.4;
      }

      .note-prompt span {
        color: rgb(15 27 20 / 55%);
      }

      .answer.note {
        min-height: 76px;
      }

      .actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 12px;
      }

      .notice {
        margin: 0 0 10px;
        padding: 8px 10px;
        border-radius: 8px;
        background: rgb(180 35 24 / 10%);
        color: #8A1C12;
        font-size: 13px;
        line-height: 1.4;
      }

      .btn:disabled {
        cursor: default;
        opacity: 0.6;
      }

      .branding {
        display: block;
        width: 100%;
        margin-top: 12px;
        padding: 0;
        border: 0;
        background: none;
        font-family: inherit;
        cursor: pointer;
        color: rgb(15 27 20 / 48%);
        font-size: 11px;
        line-height: 1;
        letter-spacing: .02em;
        text-align: center;
        text-decoration: none;
        transition: color 120ms ease;
      }

      .branding:hover,
      .branding:focus-visible {
        color: var(--verdancy-text);
      }

      .branding-name {
        font-weight: 600;
      }

      .dialog[hidden] {
        display: none;
      }

      .about-note {
        margin: 0 0 14px;
        color: var(--verdancy-text);
        opacity: .72;
        font-size: 12px;
        line-height: 1.45;
      }

      a.btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        text-decoration: none;
      }

      .btn,
      .icon-btn {
        border: 0;
        font-family: inherit;
        font-size: 14px;
        font-weight: 500;
        line-height: 1;
        cursor: pointer;
      }

      .btn {
        min-height: 38px;
        padding: 10px 15px;
        border-radius: 999px;
        background: var(--verdancy-accent);
        color: var(--verdancy-accent-ink);
      }

      .btn-subtle {
        border: 1px solid rgb(15 27 20 / 14%);
        background: transparent;
        color: rgb(15 27 20 / 72%);
      }

      .icon-btn {
        display: grid;
        width: 28px;
        height: 28px;
        place-items: center;
        border-radius: 999px;
        background: transparent;
        color: rgb(15 27 20 / 68%);
        font-size: 22px;
      }

      .head-actions {
        display: flex;
        align-items: center;
        gap: 2px;
      }

      .options-btn {
        font-size: 18px;
        letter-spacing: 0;
      }

      .options-btn[aria-expanded="true"] {
        background: rgb(15 27 20 / 8%);
      }

      .options {
        display: grid;
        gap: 2px;
        margin-top: 12px;
        padding: 6px;
        border: 1px solid rgb(15 27 20 / 14%);
        border-radius: 12px;
        background: rgb(255 255 255 / 55%);
      }

      .option {
        min-height: 40px;
        padding: 0 10px;
        border: 0;
        border-radius: 8px;
        background: transparent;
        color: var(--verdancy-text);
        font-family: inherit;
        font-size: 14px;
        text-align: left;
        cursor: pointer;
      }

      .option:hover,
      .option:focus-visible {
        background: rgb(15 27 20 / 7%);
      }

      .toast {
        box-sizing: border-box;
        max-width: min(300px, calc(100vw - 32px));
        margin: 0;
        padding: 10px 12px;
        border-radius: 12px;
        background: #0F1B14;
        color: #F6F5F2;
        font-size: 13px;
        line-height: 1.4;
        box-shadow: 0 12px 30px rgb(15 27 20 / 24%);
      }

      /* Hidden for the visit: a slim tab on the edge, padded to a 44px target. */
      .edge-tab {
        position: fixed;
        ${n}: ${e.y}px;
        ${i}: 0;
        z-index: 2147483000;
        width: 14px;
        height: 56px;
        padding: 0;
        border: 0;
        border-radius: ${i==="right"?"10px 0 0 10px":"0 10px 10px 0"};
        background: var(--verdancy-accent);
        box-shadow: var(--verdancy-ring);
        cursor: pointer;
      }

      .edge-tab::before {
        content: "";
        position: absolute;
        inset: -6px ${i==="right"?"0 -6px -30px":"-30px -6px 0"};
      }

      .shell:has(+ .edge-tab) {
        ${i}: ${(e.x??24)+14}px;
      }

      @media (prefers-reduced-motion: reduce) {
        .bubble {
          animation: none !important;
          transition: none;
        }
      }
    `}}function pn(){globalThis.customElements?.get(lt)||globalThis.customElements?.define(lt,fn)}pn();function mn(s){return s==="bottom-right"||s==="bottom-left"||s==="top-right"||s==="top-left"}function ut(s,e,t){const n=s.getAttribute(e);if(n===null)return t;const i=Number(n);return Number.isFinite(i)?i:t}function gn(s,e="press Send again"){const t=s instanceof A?s.status:null;return t===429?`That was a lot at once. Wait a minute and ${e}.`:t===401||t===402||t===403||t===410?"Feedback is paused on this site right now. Thanks for trying!":`Couldn't send. Check your connection and ${e}.`}function ht(s){return s??[]}const yn='<circle cx="9" cy="10" r="1" fill="currentColor"></circle><circle cx="15" cy="10" r="1" fill="currentColor"></circle>';function Se(s){return`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle>${yn}<path d="${s}"></path></svg>`}const ft=[{value:"happy",label:"Happy",followUp:"What did you enjoy or find useful?",icon:Se("M8 14.5c1.2 1.6 2.4 2.2 4 2.2s2.8-.6 4-2.2")},{value:"neutral",label:"Neutral",followUp:"What was missing or could be better?",icon:Se("M8.5 15.5h7")},{value:"sad",label:"Sad",followUp:"What frustrated you or didn't work?",icon:Se("M8 16.5c1.2-1.6 2.4-2.2 4-2.2s2.8.6 4 2.2")}];function pt(s){return s==="happy"||s==="neutral"||s==="sad"}function mt(){const s=globalThis.location?.pathname;return s?.startsWith("/")?s.slice(0,2e3):void 0}function bn(){return`sub_${crypto.randomUUID().replaceAll("-","")}`}function I(s){return s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;")}export{Gs as DEFAULT_COLLECT_ORIGIN,ve as DEFAULT_INTRO_TEXT,bt as DEFAULT_QUEUE_CAPACITY,A as VerdancyCollectorError,Qt as VerdancyQuestionQueue,an as VerdancySession,fn as VerdancyWidgetElement,pn as defineVerdancyWidget,Ys as fetchProviderConfig,Lt as isVerdancyMode,qt as normalizeVerdancyMode,Pe as questionForId,sn as reportBadgeTap,nn as reportShown,tn as reportStepBack,Fe as resolveBehavior,Xs as submitAnswer,rn as submitGeneralFeedback,en as trackEvent};
