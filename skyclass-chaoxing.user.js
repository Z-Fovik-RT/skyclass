// ==UserScript==
// @name         🌌SkyClass 学习通｜智慧树网课助手
// @namespace    https://github.com/Z-Fovik-RT/skyclass
// @updateURL    https://raw.githubusercontent.com/Z-Fovik-RT/skyclass/main/skyclass-chaoxing.user.js
// @downloadURL  https://raw.githubusercontent.com/Z-Fovik-RT/skyclass/main/skyclass-chaoxing.user.js
// @version      4.10.7
// @author       oolikeABC
// @description  学习通｜智慧树｜自动刷课；支持 icodef、N1、大学搜题酱与自定义 AI 接口；视频音频倍速、文档阅读、章节自动切换。
// @license      Proprietary
// @icon         http://pan-yz.chaoxing.com/favicon.ico
// @match        *://*.chaoxing.com/*
// @match        *://*.neauce.com/*
// @match        *://*.zhihuishu.com/*
// @match        *://*.polymas.com/*
// @match        *://*.edu.cn/*
// @require      https://lib.baomitu.com/vue/3.5.22/vue.global.prod.js
// @require      data:application/javascript,window.Vue%3DVue%3B
// @require      https://lib.baomitu.com/pinia/3.0.3/pinia.iife.prod.js
// @require      https://lib.baomitu.com/dayjs/1.11.10/dayjs.min.js
// @require      https://lib.baomitu.com/dompurify/3.1.6/purify.min.js
// @require      https://lib.baomitu.com/dayjs/1.11.10/plugin/customParseFormat.js
// @require      https://lib.baomitu.com/dayjs/1.11.10/plugin/weekday.js
// @require      https://lib.baomitu.com/dayjs/1.11.10/plugin/localeData.js
// @require      https://lib.baomitu.com/dayjs/1.11.10/plugin/weekOfYear.js
// @require      https://lib.baomitu.com/dayjs/1.11.10/plugin/weekYear.js
// @require      https://lib.baomitu.com/dayjs/1.11.10/plugin/advancedFormat.js
// @require      https://lib.baomitu.com/dayjs/1.11.10/plugin/quarterOfYear.js
// @require      https://lib.baomitu.com/ant-design-vue/4.2.6/antd.min.js
// @require      https://lib.baomitu.com/marked/16.1.1/lib/marked.umd.min.js
// @resource     ttf   https://www.forestpolice.org/ttf/2.0/table.json
// @resource     ttf2  https://cs.dkjdda.top/table.json
// @connect      10.0.189.77
// @connect      bytecdntp.com
// @connect      jpush.cn
// @connect      www.e-campus.top
// @connect      gaoxiaobang.com
// @connect      toyaml.com
// @connect      ahjxjy.cn
// @connect      aigcfun.com
// @connect      168wangxiao.com
// @connect      shou.org.cn
// @connect      sswpdd.xyz
// @connect      coxpan.com
// @connect      node2.sswpdd.xyz
// @connect      dkjdda.top
// @connect      metost.com
// @connect      unipus.cn
// @connect      chaoxing.com
// @connect      *
// @grant        GM_addValueChangeListener
// @grant        GM_getResourceText
// @grant        GM_getTab
// @grant        GM_getValue
// @grant        GM_info
// @grant        GM_removeValueChangeListener
// @grant        GM_saveTab
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @run-at       document-start
// @antifeature  none
// @tag          自动刷课
// @tag          AI答题
// @tag          每日更新
// ==/UserScript==

(e=>{document.__abcHelperCSS=e})(' .log-wrap{font:14px Menlo,Monaco,Consolas,Courier New,monospace}.log-wrap .console{height:300px;overflow-y:scroll;scroll-behavior:smooth;background-color:#292929;padding:12px 6px;color:#ececec;font-size:12px}.log-wrap .console div{padding:3px 0}.log-wrap .console div span{margin:0 2px}.log-wrap .console div span .module{background-color:#ececec;color:#292929}.log-wrap .console .log{background-color:#9e9e9ec4}.log-wrap .console .warning{background-color:#ffc107db}.log-wrap .console .alert{background-color:#ff4d4f;color:#fff}.log-wrap .console .alert-icon{margin-right:2px}.log-wrap .console .alert-line,.log-wrap .console .alert-text{color:#ff4d4f}.home-wrap[data-v-d92f2724]{font:14px Menlo,Monaco,Consolas,Courier New,monospace}.home-wrap a[data-v-d92f2724]{color:red}.home-wrap ol li[data-v-d92f2724]{line-height:26px;list-style-type:decimal;list-style-position:inside}.home-wrap .tips ul li span[data-v-d92f2724]{color:red}.home-wrap .tips ul li.feedback .qq-icon[data-v-d92f2724]{color:#12b7f5;margin-right:2px}.home-wrap .tips ul li.feedback a[data-v-d92f2724]{color:#12b7f5;font-weight:700}.answer-wrap .search-info{-webkit-user-select:none!important;user-select:none!important;box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:25px;height:25px;border-radius:3px;border:1px solid #b6b6b6;margin-right:5px;font-weight:500}.answer-wrap .search-info.default{box-shadow:none}.answer-wrap .search-info.searching{box-shadow:0 0 2px 1px #63b4ffcc}.answer-wrap .search-info.success{color:#fff;border:0;background-color:#09b4ffcc;box-shadow:0 0 2px 1px #63b4ffcc}.answer-wrap .search-info.ai-success{color:#fff;border:0;background-color:#21d181cc;box-shadow:0 0 2px 1px #21d181cc}.answer-wrap .search-info.warning{color:#ff4d4f;border:0;box-shadow:0 0 3px 1px #e44b17cc}.answer-wrap .answer-tips{font-size:13px;color:gray}.answer-wrap .answer-tips span{margin-right:5px}.answer-wrap .answer-tips .box-tips{display:flex;align-items:center}.answer-wrap .answer-tips .box-tips div{margin:0 5px 0 0!important}.answer-wrap .answer-tips .box-tips span{margin-right:10px}.answer-wrap .answer-group{margin-top:6px}.answer-wrap .answer-group .answer-group-title{margin-bottom:6px;font-size:13px;font-weight:600;color:#333}.answer-wrap .answer-group .answer-group-title .answer-group-range{font-weight:400;color:gray}.answer-wrap .answer-list{flex-wrap:wrap;color:#636363;display:flex}.answer-wrap .answer-list .search-info{cursor:pointer!important}.answer-wrap .answer-list div{margin:0 10px 10px 0!important;cursor:pointer!important}.answer-wrap .answer-detail{position:relative;max-height:200px;overflow-y:scroll;scroll-behavior:smooth}.answer-wrap .answer-detail .answer-item{margin-bottom:10px}.answer-wrap .answer-detail .answer-content{margin-top:5px;padding:10px;border-radius:5px;background-color:#f4f4f4;font-weight:600}.answer-wrap .answer-detail .answer-content .module{padding:2px;border-radius:5px;color:gray;border:1px solid #dcdcdc}.assist-tile-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}.assist-tile{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:6px;margin:0;padding:10px;border:1px solid #eef2f7;border-radius:12px;background:#f8fafc;font:inherit;font-size:13px;letter-spacing:0;text-align:left;cursor:pointer;outline:none;overflow:hidden;transition:transform .2s ease,box-shadow .25s ease,border-color .2s ease,background .25s ease}.assist-tile .tile-icon{width:30px;height:30px;display:flex;align-items:center;justify-content:center;border-radius:9px;background:#fff;color:#64748b;font-size:16px;box-shadow:0 1px 3px #0f172a14;transition:background .25s ease,color .25s ease}.assist-tile .tile-label{font-weight:600;color:#1e293b;transition:color .25s ease}.assist-tile .tile-text{display:flex;flex-direction:column;gap:6px}.assist-tile .tile-status{display:inline-flex;align-items:center;gap:4px;font-size:11px;color:#94a3b8;transition:color .25s ease}.assist-tile .tile-status .status-dot{width:6px;height:6px;border-radius:50%;background:#cbd5e1;transition:background .25s ease,box-shadow .25s ease}.assist-tile .tile-check{position:absolute;top:8px;right:8px;width:16px;height:16px;display:flex;align-items:center;justify-content:center;border-radius:50%;background:#fffffff2;font-size:9px;opacity:0;transform:scale(.4);transition:opacity .2s ease,transform .25s cubic-bezier(.34,1.56,.64,1)}.assist-tile:hover{transform:translateY(-1px);box-shadow:0 6px 16px -10px #0f172a59}.assist-tile:active{transform:scale(.97)}.assist-tile:not(.active):hover{background:#fff}.assist-tile.video:not(.active):hover{border-color:#3b82f659}.assist-tile.video:not(.active):hover .tile-icon{color:#3b82f6}.assist-tile.answer:not(.active):hover{border-color:#8b5cf659}.assist-tile.answer:not(.active):hover .tile-icon{color:#8b5cf6}.assist-tile.active{border-color:transparent}.assist-tile.active .tile-icon{background:#ffffff38;color:#fff;box-shadow:none}.assist-tile.active .tile-label{color:#fff}.assist-tile.active .tile-status{color:#ffffffd9}.assist-tile.active .tile-status .status-dot{background:#4ade80;box-shadow:0 0 0 3px #4ade804d;animation:assist-tile-pulse 1.8s ease-in-out infinite}.assist-tile.active .tile-check{opacity:1;transform:scale(1)}.assist-tile.video.active{background:linear-gradient(135deg,#3b82f6,#06b6d4);box-shadow:0 8px 20px -8px #3b82f6b3}.assist-tile.video.active .tile-check{color:#3b82f6}.assist-tile.answer.active{background:linear-gradient(135deg,#8b5cf6,#6366f1);box-shadow:0 8px 20px -8px #8b5cf6b3}.assist-tile.answer.active .tile-check{color:#8b5cf6}.assist-tile-grid.compact{gap:6px}.assist-tile-grid.compact .assist-tile{flex-direction:row;align-items:center;gap:8px;padding:6px 8px;border-radius:8px;font-size:12px}.assist-tile-grid.compact .assist-tile:hover{transform:none}.assist-tile-grid.compact .assist-tile.active{box-shadow:0 4px 10px -6px #0f172a66}.assist-tile-grid.compact .tile-icon{width:24px;height:24px;flex-shrink:0;border-radius:6px;font-size:13px}.assist-tile-grid.compact .tile-text{gap:1px;line-height:1.3}.assist-tile-grid.compact .tile-status{font-size:10px}.assist-tile-grid.compact .tile-status .status-dot{width:5px;height:5px}.assist-tile-grid.compact .tile-check{top:50%;right:8px;width:14px;height:14px;margin-top:-7px;font-size:8px}@keyframes assist-tile-pulse{0%,to{box-shadow:0 0 0 2px #4ade8059}50%{box-shadow:0 0 0 4px #4ade801a}}.ant-tooltip,.ant-select-dropdown{z-index:99999!important}.config-wrap{min-width:470px;max-width:500px;max-height:640px;overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none;padding-right:2px;color:#636363;font-size:13px}.config-wrap::-webkit-scrollbar{display:none}.config-wrap .buy-btn{background-color:#1677ff;padding:5px 7px;border-radius:5px;height:24px;color:#fff;cursor:pointer}.config-wrap .buy-btn a{color:#fff}.config-wrap .config-collapse{border-radius:8px;background:#fff}.config-wrap .config-collapse .ant-collapse-item{border-bottom:1px solid #f0f0f0}.config-wrap .config-collapse .ant-collapse-header{align-items:center;padding:7px 0!important}.config-wrap .config-collapse .ant-collapse-content-box{padding:2px 0 8px!important}.config-wrap .section-title{font-weight:600}.config-wrap .section-count{margin-left:6px;color:#999;font-size:12px}.config-wrap .config-list{display:grid;gap:6px}.config-wrap .config{min-height:30px;padding:4px 8px;display:flex;justify-content:space-between;align-items:center;background:#fafafa;border-radius:6px}.config-wrap .config .config-name{display:flex;align-items:center;flex:1;min-width:170px;white-space:nowrap}.config-wrap .config .config-input{flex-shrink:0;text-align:right;width:220px}.config-wrap .switch-config{min-height:28px}.config-wrap .config-inactive{opacity:.5}.config-wrap .assist-tag{flex-shrink:0;margin-left:6px;padding:0 5px;border-radius:4px;font-size:11px;line-height:16px}.config-wrap .assist-tag.video{color:#2563eb;background:#eff6ff}.config-wrap .assist-tag.answer{color:#7c3aed;background:#f5f3ff}.config-wrap .assist-mode-section{margin:8px 0 4px}.config-wrap .assist-mode-header{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:6px}.config-wrap .assist-mode-header .assist-mode-title{font-weight:600}.config-wrap .assist-mode-header .assist-mode-hint{font-size:12px;color:#999}.ant-message{z-index:999999!important}.online-search-wrap{color:#636363}.online-search-wrap .config{padding:10px 10px 5px;display:flex}.online-search-wrap .config .config-name{width:160px}.online-search-wrap .config .config-input{display:flex;justify-content:right;flex:1}.online-search-wrap .searth-input-wrap{padding:10px 10px 5px;display:flex}.online-search-wrap .searth-input-wrap .title{padding-top:5px}.online-search-wrap .searth-input-wrap .searth-input{margin-left:20px;flex:1}.online-search-wrap .search-btn{padding-right:10px;display:flex;justify-content:right}.online-search-wrap .result-list{margin-top:10px;padding:2px 10px 6px;max-height:320px;overflow:auto;scrollbar-width:thin}.online-search-wrap .sr-summary{margin-bottom:8px;font-size:12px;color:#8c8c8c}.online-search-wrap .sr-summary b{color:#722ed1;font-weight:600}.online-search-wrap .sr-state{display:flex;flex-direction:column;align-items:center;gap:6px;padding:22px 12px;border-radius:12px;background:#fafafa;color:#8c8c8c;font-size:12px;text-align:center}.online-search-wrap .sr-state .sr-state-icon{font-size:22px;color:#722ed1}.online-search-wrap .sr-state.is-error{margin-bottom:8px;background:#fff7f6;color:#cf1322}.online-search-wrap .sr-state.is-error .sr-state-icon{color:#ff4d4f}.online-search-wrap .sr-state.is-empty .sr-state-icon{color:#bfbfbf}.online-search-wrap .sr-card{margin-bottom:10px;padding:12px;border:1px solid #f0f0f0;border-radius:12px;background:#fff;box-shadow:0 1px 2px #0f172a0a;transition:border-color .2s,box-shadow .2s}.online-search-wrap .sr-card:hover{border-color:#e4d6f7;box-shadow:0 4px 14px -6px #722ed140}.online-search-wrap .sr-card-head{display:flex;align-items:center;gap:6px;margin-bottom:6px}.online-search-wrap .sr-index{min-width:20px;height:20px;padding:0 6px;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border-radius:6px;background:#722ed1;color:#fff;font-size:12px;font-weight:600}.online-search-wrap .sr-type{padding:1px 8px;border-radius:999px;background:#f9f0ff;color:#722ed1;font-size:12px;line-height:18px}.online-search-wrap .sr-title{color:#262626;font-size:13px;line-height:1.65;word-break:break-word}.online-search-wrap .sr-title em{font-style:normal;font-weight:600;color:#d4380d;background:#fff2e8;border-radius:3px;padding:0 2px}.online-search-wrap .sr-title img{max-width:100%}.online-search-wrap .sr-options{display:flex;flex-direction:column;gap:4px;margin-top:8px}.online-search-wrap .sr-option{display:flex;align-items:flex-start;gap:8px;padding:5px 8px;border-radius:8px;background:#fafafa;color:#595959;font-size:12px;line-height:1.6}.online-search-wrap .sr-option .sr-option-letter{flex:none;width:18px;height:18px;margin-top:1px;display:inline-flex;align-items:center;justify-content:center;border-radius:50%;background:#fff;border:1px solid #e8e8e8;color:#8c8c8c;font-size:11px;font-weight:600}.online-search-wrap .sr-option .sr-option-text{flex:1;word-break:break-word}.online-search-wrap .sr-option .sr-option-check{flex:none;margin-top:4px;color:#52c41a}.online-search-wrap .sr-option.is-correct{background:#f6ffed;color:#237804}.online-search-wrap .sr-option.is-correct .sr-option-letter{background:#52c41a;border-color:#52c41a;color:#fff}.online-search-wrap .sr-answer{margin-top:10px;padding:8px 10px;border-radius:10px;background:#f6ffed;border:1px solid #d9f7be}.online-search-wrap .sr-answer-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:2px}.online-search-wrap .sr-answer-label{display:inline-flex;align-items:center;gap:4px;color:#52c41a;font-size:12px;font-weight:600}.online-search-wrap .sr-copy{width:22px;height:22px;padding:0;display:inline-flex;align-items:center;justify-content:center;border:none;border-radius:6px;background:transparent;color:#8c8c8c;cursor:pointer;transition:all .2s}.online-search-wrap .sr-copy:hover{background:#d9f7be;color:#389e0d}.online-search-wrap .sr-answer-text{color:#135200;font-size:13px;font-weight:600;line-height:1.6;word-break:break-word}div{margin:0}.ai-wrapper{width:500px;display:flex;flex-direction:column;font-size:13px;color:#262626}.ai-message-list{height:440px;overflow-y:auto;display:flex;flex-direction:column;gap:14px;padding:4px 4px 12px;scroll-behavior:smooth}.ai-message-list::-webkit-scrollbar{width:4px}.ai-message-list::-webkit-scrollbar-thumb{border-radius:2px;background:#d9d9d9}.ai-message-row{display:flex;align-items:flex-start;gap:8px}.ai-message-row.is-user{justify-content:flex-end}.ai-avatar{flex:none;width:28px;height:28px;border-radius:9px;display:flex;align-items:center;justify-content:center;color:#4d6bfe;background:#eef1ff;border:1px solid #dfe5ff}.ai-bubble-wrap{max-width:82%;min-width:0;display:flex;flex-direction:column}.ai-bubble-wrap:hover .ai-bubble-actions{opacity:1}.ai-bubble{padding:8px 12px;line-height:1.65;word-break:break-word;-webkit-user-select:text;user-select:text}.is-ai .ai-bubble{border-radius:4px 14px 14px;background:#f6f7f9;border:1px solid #eef0f3}.is-user .ai-bubble{border-radius:14px 4px 14px 14px;color:#fff;background:linear-gradient(135deg,#4096ff,#1677ff);box-shadow:0 2px 8px #1677ff40}.ai-user-text{white-space:pre-wrap}.ai-markdown>*:first-child{margin-top:0}.ai-markdown>*:last-child{margin-bottom:0}.ai-markdown p{margin:0 0 6px}.ai-markdown ul,.ai-markdown ol{margin:4px 0 6px;padding-inline-start:18px}.ai-markdown h1,.ai-markdown h2,.ai-markdown h3,.ai-markdown h4{margin:8px 0 4px;font-size:14px;font-weight:600}.ai-markdown code{padding:1px 5px;border-radius:4px;font-size:12px;background:#0000000f}.ai-markdown pre{margin:6px 0;padding:10px 12px;border-radius:8px;white-space:pre-wrap;background:#1f2029;color:#e6e6e6}.ai-markdown pre code{padding:0;background:none;color:inherit}.ai-markdown blockquote{margin:6px 0;padding-left:10px;border-left:3px solid #d9d9d9;color:#8c8c8c}.ai-markdown table{border-collapse:collapse;margin:6px 0}.ai-markdown table th,.ai-markdown table td{padding:4px 8px;border:1px solid #e8ebf0}.ai-bubble-actions{display:flex;gap:2px;margin-top:2px;opacity:0;transition:opacity .2s}.ai-bubble-actions button{padding:2px 6px;border:none;border-radius:6px;background:transparent;color:#8c8c8c;font-size:12px;cursor:pointer}.ai-bubble-actions button:hover{color:#262626;background:#f0f0f0}.ai-typing{display:flex;align-items:center;gap:4px;height:21px}.ai-typing i{width:6px;height:6px;border-radius:50%;background:#bfbfbf;animation:ai-typing-bounce 1.2s infinite ease-in-out}.ai-typing i:nth-child(2){animation-delay:.15s}.ai-typing i:nth-child(3){animation-delay:.3s}@keyframes ai-typing-bounce{0%,60%,to{transform:translateY(0);opacity:.5}30%{transform:translateY(-4px);opacity:1}}.ai-suggestions{display:flex;flex-wrap:wrap;gap:6px;padding-left:36px}.ai-suggestions button{padding:5px 12px;border:1px solid #dfe5ff;border-radius:999px;background:#fff;color:#4d6bfe;font-size:12px;cursor:pointer;transition:all .2s}.ai-suggestions button:hover{border-color:#4d6bfe;background:#eef1ff}.ai-composer{margin-top:8px;padding:10px 10px 8px 12px;border-radius:16px;border:1px solid #e8ebf0;background:#fff;box-shadow:0 2px 10px -4px #0f172a1f;transition:border-color .2s,box-shadow .2s}.ai-composer.is-focused{border-color:#91caff;box-shadow:0 0 0 3px #1677ff1a,0 2px 10px -4px #0f172a1f}.ai-composer textarea{display:block;width:100%;min-height:22px;max-height:120px;padding:0;border:none;outline:none;resize:none;background:transparent;font:inherit;font-size:13px;line-height:22px;color:#262626;-webkit-user-select:text;user-select:text}.ai-composer textarea::placeholder{color:#bfbfbf}.ai-composer-bar{display:flex;align-items:center;gap:8px;margin-top:6px}.ai-composer-bar button{cursor:pointer}.ai-tool-btn{width:28px;height:28px;display:flex;align-items:center;justify-content:center;border:1px solid #e8ebf0;border-radius:50%;background:#fff;color:#595959;transition:all .2s}.ai-tool-btn:hover:not(:disabled){color:#1677ff;border-color:#91caff}.ai-tool-btn:disabled{cursor:not-allowed!important;color:#d9d9d9}.ai-counter{margin-left:auto;font-size:11px;color:#bfbfbf;font-variant-numeric:tabular-nums}.ai-send-btn{width:32px;height:32px;display:flex;align-items:center;justify-content:center;border:none;border-radius:50%;color:#fff;font-size:15px;background:linear-gradient(135deg,#4096ff,#1677ff);box-shadow:0 2px 8px #1677ff59;transition:transform .15s,opacity .2s,box-shadow .2s}.ai-send-btn:hover:not(:disabled){transform:translateY(-1px)}.ai-send-btn:disabled{cursor:not-allowed!important;background:#e6e8eb;color:#fff;box-shadow:none}.ai-send-btn.is-stop{background:#262626;box-shadow:0 2px 8px #00000040}.ai-stop-icon{width:10px;height:10px;border-radius:2px;background:#fff}.record-wrap{padding-bottom:8px}.record-tip{display:flex;align-items:center;justify-content:space-between;padding:0 8px 8px;color:#999;font-size:12px}.record-filter{display:flex;gap:8px;padding:0 8px 10px;flex-wrap:wrap}.filter-btn{padding:4px 10px;color:#667085;background:#fff;border:1px solid #d9dee8;border-radius:999px;cursor:pointer;transition:all .2s ease}.filter-btn:hover{color:#2f6feb;border-color:#c7d2e3;background:#f8fbff}.filter-btn.active{color:#2f6feb;border-color:#c7d2e3;background:#eef4ff}.record-list{display:flex;flex-direction:column;gap:10px;padding:0 8px 8px;max-height:520px;overflow-y:auto}.clear-btn{color:#5f6b7a;border-color:#d9dee8;background:linear-gradient(180deg,#fff,#f7f9fc);border-radius:999px;box-shadow:0 1px 3px #0f172a14}.clear-btn:hover,.clear-btn:focus{color:#2f6feb;border-color:#c7d2e3;background:linear-gradient(180deg,#fff,#eef4ff);box-shadow:0 2px 6px #1677ff1f}.record-item{padding:10px 12px;border:1px solid #e5e5e5;border-radius:8px;background:#fafafa}.record-row{display:flex;align-items:flex-start;line-height:22px}.record-label{width:72px;flex-shrink:0;color:#1677ff}.record-value{flex:1;color:#333;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cq{font-size:13px;color:#262626}.cq .cq-muted{color:#8c8c8c}.cq .cq-cover{position:relative;flex:none;width:64px;height:36px;border-radius:6px;overflow:hidden;background:linear-gradient(135deg,#e6f0ff,#f3e8ff);display:flex;align-items:center;justify-content:center;color:#5b6b8c;font-weight:600}.cq .cq-cover img{width:100%;height:100%;object-fit:cover;display:block}.cq .cq-cover--sm{width:48px;height:27px;border-radius:4px;font-size:12px}.cq .cq-cover--lg{width:96px;height:54px;border-radius:8px;font-size:18px}.cq .cq-toolbar{display:flex;align-items:center;gap:8px}.cq .cq-sources{display:flex;gap:6px;margin-top:8px}.cq .cq-source{border:1px solid #eef0f3;background:#fff;border-radius:14px;padding:2px 10px;font-size:12px;line-height:20px;color:#595959;cursor:pointer}.cq .cq-source--on{color:#1677ff;border-color:#91caff;background:#e6f4ff}.cq .cq-back{display:flex;align-items:center;gap:8px;margin:0 2px 8px;min-width:0;font-size:12px}.cq .cq-back-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#595959}.cq .cq-search{flex:1;border-radius:14px}.cq .cq-icon-btn{color:#595959}.cq .cq-hint{display:flex;align-items:center;gap:6px;margin:8px 2px;font-size:12px;color:#8c8c8c}.cq .cq-banner{margin-bottom:8px;padding:6px 10px;border-radius:6px;font-size:12px;color:#ad6800;background:#fffbe6}.cq .cq-banner--error{color:#cf1322;background:#fff1f0}.cq .cq-error-link{color:inherit;text-decoration:underline;text-underline-offset:2px;cursor:pointer}.cq .cq-error-link:hover{color:#a8071a}.cq .cq-empty{display:flex;flex-direction:column;align-items:center;gap:10px;padding:36px 0;color:#8c8c8c}.cq .cq-list{max-height:250px;overflow-y:auto;padding-right:2px}.cq .cq-list::-webkit-scrollbar{width:4px}.cq .cq-list::-webkit-scrollbar-thumb{border-radius:2px;background:#d9d9d9}.cq .cq-list--select{display:flex;flex-direction:column;gap:6px}.cq .cq-row{display:flex;align-items:center;gap:10px;padding:6px 8px;border-radius:8px;border:1px solid transparent;transition:background .15s,border-color .15s}.cq .cq-row--selectable{cursor:pointer;border-color:#eef0f3;-webkit-user-select:none;user-select:none}.cq .cq-row--selectable:hover{border-color:#c9dcff;background:#fafcff}.cq .cq-row--selected,.cq .cq-row--selected:hover{border-color:#1677ff;background:#f0f6ff}.cq .cq-row--active{background:#f0f6ff}.cq .cq-row--pending:hover,.cq .cq-row--pending:focus-within{background:#f7f8fa}.cq .cq-row-body{flex:1;min-width:0}.cq .cq-row-name,.cq .cq-row-desc{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cq .cq-row-name{font-weight:500}.cq .cq-row-desc{margin-top:2px;font-size:12px;color:#8c8c8c}.cq .cq-order{flex:none;width:20px;height:20px;border-radius:50%;border:1.5px solid #d9d9d9;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;color:#fff;transition:all .15s}.cq .cq-order--on{border-color:#1677ff;background:#1677ff}.cq .cq-footer{display:flex;align-items:center;justify-content:space-between;margin-top:10px;padding-top:10px;border-top:1px solid #eef0f3}.cq .cq-footer-info{display:flex;align-items:center;gap:10px;color:#8c8c8c}.cq .cq-footer-info b{color:#1677ff}.cq .cq-link{color:#1677ff;cursor:pointer}.cq .cq-hero{display:flex;align-items:center;gap:12px;padding:12px;border-radius:10px;background:linear-gradient(135deg,#f5f9ff,#f9f5ff);border:1px solid #e8eefb}.cq .cq-hero-body{flex:1;min-width:0}.cq .cq-hero-label{display:flex;align-items:center;gap:6px;font-size:12px;color:#8c8c8c}.cq .cq-hero-name{margin:2px 0 8px;font-size:14px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cq .cq-hero-actions{display:flex;align-items:center;gap:6px}.cq .cq-glyph-fill{fill:currentColor}.cq .cq-glyph-line{fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}.cq .cq-ctrl{flex:none;width:32px;height:32px;padding:0;display:flex;align-items:center;justify-content:center;border-radius:50%;border:1px solid #dfe3ea;background:#fff;color:#2f3540;cursor:pointer;transition:background-color .2s,border-color .2s,color .2s,box-shadow .2s,transform .1s}.cq .cq-ctrl svg{width:18px;height:18px}.cq .cq-ctrl:hover{border-color:#c5ccd8;background:#f6f7f9}.cq .cq-ctrl:active{transform:scale(.94)}.cq .cq-ctrl:focus-visible{outline:2px solid #1677ff;outline-offset:2px}.cq .cq-ctrl--primary{border-color:transparent;background:#1677ff;color:#fff;box-shadow:0 0 0 4px #1677ff1f,0 4px 10px -4px #1677ff99}.cq .cq-ctrl--primary:hover{border-color:transparent;background:#3b8bff}.cq .cq-ctrl--ghost{border-color:transparent;background:transparent;color:#8c8c8c}.cq .cq-ctrl--ghost:hover{border-color:transparent;background:#1677ff14;color:#1677ff}.cq .cq-ctrl--danger:hover{background:#e5484d1a;color:#e5484d}.cq .cq-dot{width:6px;height:6px;border-radius:50%;background:#bfbfbf}.cq .cq-dot--running{background:#52c41a;box-shadow:0 0 0 3px #52c41a33}.cq .cq-dot--paused{background:#faad14}.cq .cq-dot--finished{background:#1677ff}.cq .cq-progress{display:flex;align-items:center;gap:8px}.cq .cq-progress-bar{flex:1;height:6px;border-radius:3px;background:#e6ebf2;overflow:hidden}.cq .cq-progress-inner{height:100%;border-radius:3px;background:linear-gradient(90deg,#4096ff,#1677ff);transition:width .3s}.cq .cq-progress-text{font-size:12px;color:#8c8c8c}.cq .cq-section-title{margin:12px 2px 6px;font-size:12px;color:#8c8c8c}.cq .cq-state{flex:none;width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-variant-numeric:tabular-nums;color:#a3a7ae;box-shadow:inset 0 0 0 1px #e4e6ea}.cq .cq-state svg{width:20px;height:20px}.cq .cq-state .cq-glyph-line{stroke-width:1.8}.cq .cq-state--running,.cq .cq-state--done,.cq .cq-state--skipped,.cq .cq-state--failed{box-shadow:none}.cq .cq-state--hold{color:#d48806;background:#fff4dc}.cq .cq-state--hold .cq-glyph-line{stroke-width:2}.cq .cq-state--done{color:#2f8a3a;background:#e6f4e4}.cq .cq-state--done .cq-glyph-line{stroke-width:2}.cq .cq-state--skipped{color:#9a9a9a;background:#f1f1f1}.cq .cq-state--failed{color:#d63c3c;background:#fdeaea}.cq .cq-check{stroke-dasharray:14;animation:cq-draw .45s ease-out both}.cq .cq-spinner{animation:cq-rotate .9s linear infinite}.cq .cq-spinner circle{fill:none;stroke-width:2}.cq .cq-spinner-track{stroke:#dbe7ff}.cq .cq-spinner-arc{stroke:#1677ff;stroke-linecap:round;stroke-dasharray:14 40}@keyframes cq-draw{0%{stroke-dashoffset:14}to{stroke-dashoffset:0}}@keyframes cq-rotate{to{transform:rotate(360deg)}}@media (prefers-reduced-motion: reduce){.cq .cq-check,.cq .cq-spinner{animation:none}}.cq .cq-row-tail{position:relative;flex:none;display:flex;justify-content:flex-end}.cq .cq-row-tail .cq-status-text{transition:opacity .15s}.cq .cq-row-remove{position:absolute;top:50%;right:-4px;display:flex;align-items:center;gap:2px;padding:2px 8px 2px 5px;border:none;border-radius:999px;background:transparent;font:inherit;font-size:12px;white-space:nowrap;color:#8c8c8c;cursor:pointer;opacity:0;pointer-events:none;transform:translateY(-50%);transition:opacity .15s,background-color .15s,color .15s}.cq .cq-row-remove svg{width:14px;height:14px}.cq .cq-row-remove:hover{background:#e5484d1a;color:#e5484d}.cq .cq-row-remove:focus-visible{outline:2px solid #1677ff;outline-offset:1px}.cq .cq-row:hover .cq-row-tail .cq-status-text,.cq .cq-row:focus-within .cq-row-tail .cq-status-text{opacity:0}.cq .cq-row:hover .cq-row-remove,.cq .cq-row:focus-within .cq-row-remove{opacity:1;pointer-events:auto}.cq .cq-status-text{flex:none;font-size:12px;color:#8c8c8c}.cq .cq-status-text--running{color:#1677ff}.cq .cq-status-text--done,.cq .cq-status-text--skipped{color:#8c8c8c}.cq .cq-status-text--hold{color:#d48806}.cq .cq-status-text--failed{color:#cf1322}.tab-content{min-width:500px;max-width:520px}.ant-tabs-nav-operations{display:none!important}.ant-tabs-nav-list{margin:0!important}.main-tabs>.ant-tabs-nav{margin-bottom:12px}.main-tabs>.ant-tabs-nav .ant-tabs-nav-list{flex:1;justify-content:space-between}.main-tabs>.ant-tabs-nav .ant-tabs-tab{padding:8px 6px;font-size:13px;color:#8c8c8c;transition:color .2s}.main-tabs>.ant-tabs-nav .ant-tabs-tab:hover{color:#262626}.main-tabs>.ant-tabs-nav .ant-tabs-tab-active .ant-tabs-tab-btn{font-weight:500;color:#262626}.main-tabs>.ant-tabs-nav .ant-tabs-ink-bar{display:none}.main-tab-label{display:inline-flex;align-items:center;gap:6px}.main-tab-icon{width:22px;height:22px;border-radius:7px;display:inline-flex;align-items:center;justify-content:center;color:var(--tab-color);background:var(--tab-bg);transition:all .2s}.main-tab-icon .anticon{margin:0!important;font-size:13px}.ant-tabs-tab:hover .main-tab-icon{transform:translateY(-1px)}.ant-tabs-tab-active .main-tab-icon{color:#fff;background:var(--tab-color);box-shadow:0 2px 6px var(--tab-shadow)}.box-content{min-width:300px;width:fit-content}.separator{display:flex;align-items:center;text-align:center;padding:4px 0 8px}.separator:after,.separator:before{content:"";flex:1;border-bottom:1px solid #63636346}.tips{padding:0 8px;background:#0099ff0e;border-left:4px solid #0099ff65;width:-webkit-fill-available;margin:0 8px;line-height:26px;letter-spacing:1px}.backend-dropdown-overlay{z-index:100001!important}.main-wrap{position:fixed;top:0;z-index:99999!important;user-select:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;pointer-events:auto;overscroll-behavior:contain}.main-wrap.mini{top:auto;z-index:2147483647!important}.mini-dock{position:relative;width:60px;height:60px;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,PingFang SC,Microsoft YaHei,sans-serif}.mini-logo-button{width:60px;height:60px;padding:0;display:flex;align-items:center;justify-content:center;border:none;border-radius:50%;background:#fff;box-shadow:0 0 0 1px #0f172a0f,0 6px 18px -6px #3f3f3f8c;cursor:pointer;overflow:hidden;touch-action:none;transition:transform .2s ease,box-shadow .2s ease}.mini-logo-button:hover,.mini-logo-button.menu-open{transform:scale(1.06);box-shadow:0 0 0 4px #6366f11f,0 8px 20px -8px #3f3f3f99}.mini-logo{width:40px;height:40px;border-radius:0;object-fit:contain;pointer-events:none}.mini-mode-dots{position:absolute;right:-2px;bottom:-2px;display:flex;gap:2px;padding:2px;border-radius:8px;background:#fff;box-shadow:0 1px 4px #0000002e;pointer-events:none}.mini-mode-dots .mode-dot{width:10px;height:10px;border-radius:50%}.mini-mode-dots .mode-dot.video{background:linear-gradient(135deg,#3b82f6,#06b6d4)}.mini-mode-dots .mode-dot.answer{background:linear-gradient(135deg,#8b5cf6,#6366f1)}.mini-queue-ring{position:absolute;top:-4px;right:-4px;bottom:-4px;left:-4px;width:68px;height:68px;transform:rotate(-90deg);pointer-events:none}.mini-queue-ring circle{fill:none;stroke-width:3}.mini-queue-ring .ring-track{stroke:#fa8c1626}.mini-queue-ring .ring-bar{stroke:#fa8c16;stroke-linecap:round;transition:stroke-dashoffset .4s ease}.mini-queue-ring.is-paused .ring-bar{stroke:#bfbfbf}.mini-queue-ring.is-finished .ring-bar{stroke:#52c41a}.mini-queue-card{display:flex;align-items:center;gap:10px;padding:8px;border-radius:12px;border:1px solid #fde7cf;background:linear-gradient(135deg,#fff8f0,#fffdf9);cursor:pointer;transition:border-color .2s ease,box-shadow .2s ease}.mini-queue-card:hover{border-color:#fbcf9f;box-shadow:0 4px 12px -6px #fa8c1659}.mini-queue-cover{width:44px;height:44px;flex-shrink:0;border-radius:10px;overflow:hidden;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#ffe7ba,#ffd591);color:#ad4e00;font-weight:600}.mini-queue-cover img{width:100%;height:100%;object-fit:cover}.mini-queue-body{flex:1;min-width:0}.mini-queue-name{font-weight:600;color:#1e293b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mini-queue-meta{display:flex;align-items:center;gap:5px;margin:2px 0 6px;font-size:11px;color:#94a3b8}.mini-queue-dot{width:6px;height:6px;border-radius:50%;background:#cbd5e1}.mini-queue-dot.is-running{background:#52c41a;box-shadow:0 0 0 3px #52c41a2e}.mini-queue-dot.is-paused{background:#faad14}.mini-queue-dot.is-finished{background:#1677ff}.mini-queue-bar{height:4px;border-radius:2px;background:#fde7cf;overflow:hidden}.mini-queue-bar-inner{height:100%;border-radius:2px;background:linear-gradient(90deg,#ffa940,#fa8c16);transition:width .4s ease}.mini-queue-action{width:28px;height:28px;flex-shrink:0;display:flex;align-items:center;justify-content:center;border:1px solid #fde7cf;border-radius:50%;background:#fff;color:#ad4e00;font-size:12px;transition:all .2s ease}.mini-queue-action:hover{border-color:#fa8c16;color:#fa8c16}.mini-queue-action.is-primary{border-color:#fa8c16;background:#fa8c16;color:#fff}.mini-menu{position:absolute;width:232px;padding:8px;box-sizing:border-box;border-radius:16px;background:#fffffff5;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border:1px solid rgba(15,23,42,.06);box-shadow:0 16px 40px -12px #0f172a47,0 4px 12px -6px #0f172a1f;color:#1f2937;font-size:13px;letter-spacing:0}.mini-menu:before{content:"";position:absolute;left:0;right:0;height:12px}.mini-menu.dir-up{bottom:calc(100% + 10px);transform-origin:bottom}.mini-menu.dir-up:before{top:100%}.mini-menu.dir-down{top:calc(100% + 10px);transform-origin:top}.mini-menu.dir-down:before{bottom:100%}.mini-menu.align-right{right:0}.mini-menu.align-left{left:0}.mini-menu.dir-up.align-right{transform-origin:bottom right}.mini-menu.dir-up.align-left{transform-origin:bottom left}.mini-menu.dir-down.align-right{transform-origin:top right}.mini-menu.dir-down.align-left{transform-origin:top left}.mini-menu button{font:inherit;color:inherit;margin:0;cursor:pointer;outline:none}.mini-menu-expand{width:100%;display:flex;align-items:center;gap:10px;padding:8px 10px;border:none;border-radius:12px;background:transparent;text-align:left;transition:background-color .2s ease}.mini-menu-expand .expand-icon{width:32px;height:32px;flex-shrink:0;display:flex;align-items:center;justify-content:center;border-radius:10px;background:#f1f5f9;color:#334155;font-size:15px;transition:background-color .2s ease,color .2s ease}.mini-menu-expand .expand-text{flex:1;display:flex;flex-direction:column;line-height:1.3}.mini-menu-expand .expand-title{font-weight:600;color:#0f172a}.mini-menu-expand .expand-desc{font-size:11px;color:#94a3b8}.mini-menu-expand .expand-arrow{font-size:11px;color:#cbd5e1;transition:transform .2s ease,color .2s ease}.mini-menu-expand:hover{background:#f8fafc}.mini-menu-expand:hover .expand-icon{background:#0f172a;color:#fff}.mini-menu-expand:hover .expand-arrow{color:#64748b;transform:translate(2px)}.mini-menu-caption{display:flex;align-items:center;justify-content:space-between;margin:6px 4px 8px;padding-top:8px;border-top:1px dashed #e2e8f0;font-size:11px;color:#94a3b8;letter-spacing:1px}.mini-menu-caption .caption-count{font-variant-numeric:tabular-nums;letter-spacing:0}.mini-mode-grid{margin-bottom:16px}.mini-menu-option{width:100%;display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #eef2f7;border-radius:12px;background:#f8fafc;text-align:left;transition:background-color .2s ease,border-color .2s ease}.mini-menu-option .option-icon{width:26px;height:26px;flex-shrink:0;display:flex;align-items:center;justify-content:center;border-radius:8px;background:#fff;color:#64748b;font-size:14px;box-shadow:0 1px 3px #0f172a14;transition:color .2s ease}.mini-menu-option .option-label{flex:1;font-weight:600;color:#1e293b}.mini-menu-option .option-state{padding:2px 8px;border-radius:999px;background:#e2e8f0;color:#64748b;font-size:11px;transition:background-color .2s ease,color .2s ease}.mini-menu-option:hover{background:#fff;border-color:#e2e8f0}.mini-menu-option:active{transform:scale(.98)}.mini-menu-option .queue-icon{color:#fa8c16}.mini-menu-option .option-arrow{font-size:11px;color:#cbd5e1}.mini-menu-option.active .option-icon{color:#16a34a}.mini-menu-option.active .option-state{background:#dcfce7;color:#16a34a}.mini-menu-enter-active,.mini-menu-leave-active{transition:opacity .18s ease,transform .22s cubic-bezier(.34,1.3,.64,1)}.mini-menu-enter-from,.mini-menu-leave-to{opacity:0;transform:scale(.9)}.message-container{margin-bottom:4px;position:absolute;bottom:100%;left:50%;width:100%;transform:translate(-50%);min-width:300px}.main-box{padding:5px 10px;font:14px Menlo,Monaco,Consolas,Courier New,monospace;color:#636363;background-color:#fff;box-shadow:0 0 24px -12px #3f3f3f;border-radius:8px;letter-spacing:.5px;overscroll-behavior:contain}.main-box .box-header{display:flex;justify-content:space-between;align-items:center;gap:10px;height:30px;cursor:move}.main-box .box-header div{margin:0}.main-box .box-header .header-left{display:flex;align-items:center;gap:10px}.main-box .box-header .header-links{display:flex;align-items:center;gap:2px}.main-box .box-header .script-info{display:inline-flex;align-items:center;gap:4px;white-space:nowrap;-webkit-user-select:none!important;user-select:none!important}.main-box .box-header .script-info .script-logo{width:auto;height:16px;border-radius:0;object-fit:contain;flex-shrink:0}.main-box .box-header .box-size-toggle{cursor:pointer;flex-shrink:0}.main-box .box-header .backend-entry{text-decoration:underline;color:#636363;padding:2px 8px;border-radius:4px;cursor:pointer;-webkit-user-select:none!important;user-select:none!important;transition:background-color .2s ease,color .2s ease}.main-box .box-header .backend-entry.active,.main-box .box-header .backend-entry:hover{color:#1677ff;background-color:#f0f7ff}.main-box .box-content{display:block} ');

(function (vue, Antd, pinia, marked, DOMPurify) {
  'use strict';

  var __defProp = Object.defineProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
  function bound01(n, max) {
    if (isOnePointZero(n)) {
      n = "100%";
    }
    var isPercent = isPercentage(n);
    n = max === 360 ? n : Math.min(max, Math.max(0, parseFloat(n)));
    if (isPercent) {
      n = parseInt(String(n * max), 10) / 100;
    }
    if (Math.abs(n - max) < 1e-6) {
      return 1;
    }
    if (max === 360) {
      n = (n < 0 ? n % max + max : n % max) / parseFloat(String(max));
    } else {
      n = n % max / parseFloat(String(max));
    }
    return n;
  }
  function isOnePointZero(n) {
    return typeof n === "string" && n.indexOf(".") !== -1 && parseFloat(n) === 1;
  }
  function isPercentage(n) {
    return typeof n === "string" && n.indexOf("%") !== -1;
  }
  function boundAlpha(a) {
    a = parseFloat(a);
    if (isNaN(a) || a < 0 || a > 1) {
      a = 1;
    }
    return a;
  }
  function convertToPercentage(n) {
    if (n <= 1) {
      return "".concat(Number(n) * 100, "%");
    }
    return n;
  }
  function pad2(c) {
    return c.length === 1 ? "0" + c : String(c);
  }
  function rgbToRgb(r, g, b) {
    return {
      r: bound01(r, 255) * 255,
      g: bound01(g, 255) * 255,
      b: bound01(b, 255) * 255
    };
  }
  function hue2rgb(p, q, t) {
    if (t < 0) {
      t += 1;
    }
    if (t > 1) {
      t -= 1;
    }
    if (t < 1 / 6) {
      return p + (q - p) * (6 * t);
    }
    if (t < 1 / 2) {
      return q;
    }
    if (t < 2 / 3) {
      return p + (q - p) * (2 / 3 - t) * 6;
    }
    return p;
  }
  function hslToRgb(h2, s, l) {
    var r;
    var g;
    var b;
    h2 = bound01(h2, 360);
    s = bound01(s, 100);
    l = bound01(l, 100);
    if (s === 0) {
      g = l;
      b = l;
      r = l;
    } else {
      var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
      var p = 2 * l - q;
      r = hue2rgb(p, q, h2 + 1 / 3);
      g = hue2rgb(p, q, h2);
      b = hue2rgb(p, q, h2 - 1 / 3);
    }
    return { r: r * 255, g: g * 255, b: b * 255 };
  }
  function rgbToHsv(r, g, b) {
    r = bound01(r, 255);
    g = bound01(g, 255);
    b = bound01(b, 255);
    var max = Math.max(r, g, b);
    var min = Math.min(r, g, b);
    var h2 = 0;
    var v = max;
    var d = max - min;
    var s = max === 0 ? 0 : d / max;
    if (max === min) {
      h2 = 0;
    } else {
      switch (max) {
        case r:
          h2 = (g - b) / d + (g < b ? 6 : 0);
          break;
        case g:
          h2 = (b - r) / d + 2;
          break;
        case b:
          h2 = (r - g) / d + 4;
          break;
      }
      h2 /= 6;
    }
    return { h: h2, s, v };
  }
  function hsvToRgb(h2, s, v) {
    h2 = bound01(h2, 360) * 6;
    s = bound01(s, 100);
    v = bound01(v, 100);
    var i = Math.floor(h2);
    var f = h2 - i;
    var p = v * (1 - s);
    var q = v * (1 - f * s);
    var t = v * (1 - (1 - f) * s);
    var mod = i % 6;
    var r = [v, q, p, p, t, v][mod];
    var g = [t, v, v, q, p, p][mod];
    var b = [p, p, t, v, v, q][mod];
    return { r: r * 255, g: g * 255, b: b * 255 };
  }
  function rgbToHex(r, g, b, allow3Char) {
    var hex = [
      pad2(Math.round(r).toString(16)),
      pad2(Math.round(g).toString(16)),
      pad2(Math.round(b).toString(16))
    ];
    return hex.join("");
  }
  function convertHexToDecimal(h2) {
    return parseIntFromHex(h2) / 255;
  }
  function parseIntFromHex(val) {
    return parseInt(val, 16);
  }
  var names = {
    aliceblue: "#f0f8ff",
    antiquewhite: "#faebd7",
    aqua: "#00ffff",
    aquamarine: "#7fffd4",
    azure: "#f0ffff",
    beige: "#f5f5dc",
    bisque: "#ffe4c4",
    black: "#000000",
    blanchedalmond: "#ffebcd",
    blue: "#0000ff",
    blueviolet: "#8a2be2",
    brown: "#a52a2a",
    burlywood: "#deb887",
    cadetblue: "#5f9ea0",
    chartreuse: "#7fff00",
    chocolate: "#d2691e",
    coral: "#ff7f50",
    cornflowerblue: "#6495ed",
    cornsilk: "#fff8dc",
    crimson: "#dc143c",
    cyan: "#00ffff",
    darkblue: "#00008b",
    darkcyan: "#008b8b",
    darkgoldenrod: "#b8860b",
    darkgray: "#a9a9a9",
    darkgreen: "#006400",
    darkgrey: "#a9a9a9",
    darkkhaki: "#bdb76b",
    darkmagenta: "#8b008b",
    darkolivegreen: "#556b2f",
    darkorange: "#ff8c00",
    darkorchid: "#9932cc",
    darkred: "#8b0000",
    darksalmon: "#e9967a",
    darkseagreen: "#8fbc8f",
    darkslateblue: "#483d8b",
    darkslategray: "#2f4f4f",
    darkslategrey: "#2f4f4f",
    darkturquoise: "#00ced1",
    darkviolet: "#9400d3",
    deeppink: "#ff1493",
    deepskyblue: "#00bfff",
    dimgray: "#696969",
    dimgrey: "#696969",
    dodgerblue: "#1e90ff",
    firebrick: "#b22222",
    floralwhite: "#fffaf0",
    forestgreen: "#228b22",
    fuchsia: "#ff00ff",
    gainsboro: "#dcdcdc",
    ghostwhite: "#f8f8ff",
    goldenrod: "#daa520",
    gold: "#ffd700",
    gray: "#808080",
    green: "#008000",
    greenyellow: "#adff2f",
    grey: "#808080",
    honeydew: "#f0fff0",
    hotpink: "#ff69b4",
    indianred: "#cd5c5c",
    indigo: "#4b0082",
    ivory: "#fffff0",
    khaki: "#f0e68c",
    lavenderblush: "#fff0f5",
    lavender: "#e6e6fa",
    lawngreen: "#7cfc00",
    lemonchiffon: "#fffacd",
    lightblue: "#add8e6",
    lightcoral: "#f08080",
    lightcyan: "#e0ffff",
    lightgoldenrodyellow: "#fafad2",
    lightgray: "#d3d3d3",
    lightgreen: "#90ee90",
    lightgrey: "#d3d3d3",
    lightpink: "#ffb6c1",
    lightsalmon: "#ffa07a",
    lightseagreen: "#20b2aa",
    lightskyblue: "#87cefa",
    lightslategray: "#778899",
    lightslategrey: "#778899",
    lightsteelblue: "#b0c4de",
    lightyellow: "#ffffe0",
    lime: "#00ff00",
    limegreen: "#32cd32",
    linen: "#faf0e6",
    magenta: "#ff00ff",
    maroon: "#800000",
    mediumaquamarine: "#66cdaa",
    mediumblue: "#0000cd",
    mediumorchid: "#ba55d3",
    mediumpurple: "#9370db",
    mediumseagreen: "#3cb371",
    mediumslateblue: "#7b68ee",
    mediumspringgreen: "#00fa9a",
    mediumturquoise: "#48d1cc",
    mediumvioletred: "#c71585",
    midnightblue: "#191970",
    mintcream: "#f5fffa",
    mistyrose: "#ffe4e1",
    moccasin: "#ffe4b5",
    navajowhite: "#ffdead",
    navy: "#000080",
    oldlace: "#fdf5e6",
    olive: "#808000",
    olivedrab: "#6b8e23",
    orange: "#ffa500",
    orangered: "#ff4500",
    orchid: "#da70d6",
    palegoldenrod: "#eee8aa",
    palegreen: "#98fb98",
    paleturquoise: "#afeeee",
    palevioletred: "#db7093",
    papayawhip: "#ffefd5",
    peachpuff: "#ffdab9",
    peru: "#cd853f",
    pink: "#ffc0cb",
    plum: "#dda0dd",
    powderblue: "#b0e0e6",
    purple: "#800080",
    rebeccapurple: "#663399",
    red: "#ff0000",
    rosybrown: "#bc8f8f",
    royalblue: "#4169e1",
    saddlebrown: "#8b4513",
    salmon: "#fa8072",
    sandybrown: "#f4a460",
    seagreen: "#2e8b57",
    seashell: "#fff5ee",
    sienna: "#a0522d",
    silver: "#c0c0c0",
    skyblue: "#87ceeb",
    slateblue: "#6a5acd",
    slategray: "#708090",
    slategrey: "#708090",
    snow: "#fffafa",
    springgreen: "#00ff7f",
    steelblue: "#4682b4",
    tan: "#d2b48c",
    teal: "#008080",
    thistle: "#d8bfd8",
    tomato: "#ff6347",
    turquoise: "#40e0d0",
    violet: "#ee82ee",
    wheat: "#f5deb3",
    white: "#ffffff",
    whitesmoke: "#f5f5f5",
    yellow: "#ffff00",
    yellowgreen: "#9acd32"
  };
  function inputToRGB(color) {
    var rgb = { r: 0, g: 0, b: 0 };
    var a = 1;
    var s = null;
    var v = null;
    var l = null;
    var ok = false;
    var format = false;
    if (typeof color === "string") {
      color = stringInputToObject(color);
    }
    if (typeof color === "object") {
      if (isValidCSSUnit(color.r) && isValidCSSUnit(color.g) && isValidCSSUnit(color.b)) {
        rgb = rgbToRgb(color.r, color.g, color.b);
        ok = true;
        format = String(color.r).substr(-1) === "%" ? "prgb" : "rgb";
      } else if (isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.v)) {
        s = convertToPercentage(color.s);
        v = convertToPercentage(color.v);
        rgb = hsvToRgb(color.h, s, v);
        ok = true;
        format = "hsv";
      } else if (isValidCSSUnit(color.h) && isValidCSSUnit(color.s) && isValidCSSUnit(color.l)) {
        s = convertToPercentage(color.s);
        l = convertToPercentage(color.l);
        rgb = hslToRgb(color.h, s, l);
        ok = true;
        format = "hsl";
      }
      if (Object.prototype.hasOwnProperty.call(color, "a")) {
        a = color.a;
      }
    }
    a = boundAlpha(a);
    return {
      ok,
      format: color.format || format,
      r: Math.min(255, Math.max(rgb.r, 0)),
      g: Math.min(255, Math.max(rgb.g, 0)),
      b: Math.min(255, Math.max(rgb.b, 0)),
      a
    };
  }
  var CSS_INTEGER = "[-\\+]?\\d+%?";
  var CSS_NUMBER = "[-\\+]?\\d*\\.\\d+%?";
  var CSS_UNIT = "(?:".concat(CSS_NUMBER, ")|(?:").concat(CSS_INTEGER, ")");
  var PERMISSIVE_MATCH3 = "[\\s|\\(]+(".concat(CSS_UNIT, ")[,|\\s]+(").concat(CSS_UNIT, ")[,|\\s]+(").concat(CSS_UNIT, ")\\s*\\)?");
  var PERMISSIVE_MATCH4 = "[\\s|\\(]+(".concat(CSS_UNIT, ")[,|\\s]+(").concat(CSS_UNIT, ")[,|\\s]+(").concat(CSS_UNIT, ")[,|\\s]+(").concat(CSS_UNIT, ")\\s*\\)?");
  var matchers = {
    CSS_UNIT: new RegExp(CSS_UNIT),
    rgb: new RegExp("rgb" + PERMISSIVE_MATCH3),
    rgba: new RegExp("rgba" + PERMISSIVE_MATCH4),
    hsl: new RegExp("hsl" + PERMISSIVE_MATCH3),
    hsla: new RegExp("hsla" + PERMISSIVE_MATCH4),
    hsv: new RegExp("hsv" + PERMISSIVE_MATCH3),
    hsva: new RegExp("hsva" + PERMISSIVE_MATCH4),
    hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
    hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
    hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
    hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
  };
  function stringInputToObject(color) {
    color = color.trim().toLowerCase();
    if (color.length === 0) {
      return false;
    }
    var named = false;
    if (names[color]) {
      color = names[color];
      named = true;
    } else if (color === "transparent") {
      return { r: 0, g: 0, b: 0, a: 0, format: "name" };
    }
    var match = matchers.rgb.exec(color);
    if (match) {
      return { r: match[1], g: match[2], b: match[3] };
    }
    match = matchers.rgba.exec(color);
    if (match) {
      return { r: match[1], g: match[2], b: match[3], a: match[4] };
    }
    match = matchers.hsl.exec(color);
    if (match) {
      return { h: match[1], s: match[2], l: match[3] };
    }
    match = matchers.hsla.exec(color);
    if (match) {
      return { h: match[1], s: match[2], l: match[3], a: match[4] };
    }
    match = matchers.hsv.exec(color);
    if (match) {
      return { h: match[1], s: match[2], v: match[3] };
    }
    match = matchers.hsva.exec(color);
    if (match) {
      return { h: match[1], s: match[2], v: match[3], a: match[4] };
    }
    match = matchers.hex8.exec(color);
    if (match) {
      return {
        r: parseIntFromHex(match[1]),
        g: parseIntFromHex(match[2]),
        b: parseIntFromHex(match[3]),
        a: convertHexToDecimal(match[4]),
        format: named ? "name" : "hex8"
      };
    }
    match = matchers.hex6.exec(color);
    if (match) {
      return {
        r: parseIntFromHex(match[1]),
        g: parseIntFromHex(match[2]),
        b: parseIntFromHex(match[3]),
        format: named ? "name" : "hex"
      };
    }
    match = matchers.hex4.exec(color);
    if (match) {
      return {
        r: parseIntFromHex(match[1] + match[1]),
        g: parseIntFromHex(match[2] + match[2]),
        b: parseIntFromHex(match[3] + match[3]),
        a: convertHexToDecimal(match[4] + match[4]),
        format: named ? "name" : "hex8"
      };
    }
    match = matchers.hex3.exec(color);
    if (match) {
      return {
        r: parseIntFromHex(match[1] + match[1]),
        g: parseIntFromHex(match[2] + match[2]),
        b: parseIntFromHex(match[3] + match[3]),
        format: named ? "name" : "hex"
      };
    }
    return false;
  }
  function isValidCSSUnit(color) {
    return Boolean(matchers.CSS_UNIT.exec(String(color)));
  }
  var hueStep = 2;
  var saturationStep = 0.16;
  var saturationStep2 = 0.05;
  var brightnessStep1 = 0.05;
  var brightnessStep2 = 0.15;
  var lightColorCount = 5;
  var darkColorCount = 4;
  var darkColorMap = [{
    index: 7,
    opacity: 0.15
  }, {
    index: 6,
    opacity: 0.25
  }, {
    index: 5,
    opacity: 0.3
  }, {
    index: 5,
    opacity: 0.45
  }, {
    index: 5,
    opacity: 0.65
  }, {
    index: 5,
    opacity: 0.85
  }, {
    index: 4,
    opacity: 0.9
  }, {
    index: 3,
    opacity: 0.95
  }, {
    index: 2,
    opacity: 0.97
  }, {
    index: 1,
    opacity: 0.98
  }];
  function toHsv(_ref) {
    var r = _ref.r, g = _ref.g, b = _ref.b;
    var hsv = rgbToHsv(r, g, b);
    return {
      h: hsv.h * 360,
      s: hsv.s,
      v: hsv.v
    };
  }
  function toHex(_ref2) {
    var r = _ref2.r, g = _ref2.g, b = _ref2.b;
    return "#".concat(rgbToHex(r, g, b));
  }
  function mix(rgb1, rgb2, amount) {
    var p = amount / 100;
    var rgb = {
      r: (rgb2.r - rgb1.r) * p + rgb1.r,
      g: (rgb2.g - rgb1.g) * p + rgb1.g,
      b: (rgb2.b - rgb1.b) * p + rgb1.b
    };
    return rgb;
  }
  function getHue(hsv, i, light) {
    var hue;
    if (Math.round(hsv.h) >= 60 && Math.round(hsv.h) <= 240) {
      hue = light ? Math.round(hsv.h) - hueStep * i : Math.round(hsv.h) + hueStep * i;
    } else {
      hue = light ? Math.round(hsv.h) + hueStep * i : Math.round(hsv.h) - hueStep * i;
    }
    if (hue < 0) {
      hue += 360;
    } else if (hue >= 360) {
      hue -= 360;
    }
    return hue;
  }
  function getSaturation(hsv, i, light) {
    if (hsv.h === 0 && hsv.s === 0) {
      return hsv.s;
    }
    var saturation;
    if (light) {
      saturation = hsv.s - saturationStep * i;
    } else if (i === darkColorCount) {
      saturation = hsv.s + saturationStep;
    } else {
      saturation = hsv.s + saturationStep2 * i;
    }
    if (saturation > 1) {
      saturation = 1;
    }
    if (light && i === lightColorCount && saturation > 0.1) {
      saturation = 0.1;
    }
    if (saturation < 0.06) {
      saturation = 0.06;
    }
    return Number(saturation.toFixed(2));
  }
  function getValue(hsv, i, light) {
    var value;
    if (light) {
      value = hsv.v + brightnessStep1 * i;
    } else {
      value = hsv.v - brightnessStep2 * i;
    }
    if (value > 1) {
      value = 1;
    }
    return Number(value.toFixed(2));
  }
  function generate$1(color) {
    var opts = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    var patterns = [];
    var pColor = inputToRGB(color);
    for (var i = lightColorCount; i > 0; i -= 1) {
      var hsv = toHsv(pColor);
      var colorString = toHex(inputToRGB({
        h: getHue(hsv, i, true),
        s: getSaturation(hsv, i, true),
        v: getValue(hsv, i, true)
      }));
      patterns.push(colorString);
    }
    patterns.push(toHex(pColor));
    for (var _i = 1; _i <= darkColorCount; _i += 1) {
      var _hsv = toHsv(pColor);
      var _colorString = toHex(inputToRGB({
        h: getHue(_hsv, _i),
        s: getSaturation(_hsv, _i),
        v: getValue(_hsv, _i)
      }));
      patterns.push(_colorString);
    }
    if (opts.theme === "dark") {
      return darkColorMap.map(function(_ref3) {
        var index = _ref3.index, opacity = _ref3.opacity;
        var darkColorString = toHex(mix(inputToRGB(opts.backgroundColor || "#141414"), inputToRGB(patterns[index]), opacity * 100));
        return darkColorString;
      });
    }
    return patterns;
  }
  var presetPrimaryColors = {
    red: "#F5222D",
    volcano: "#FA541C",
    orange: "#FA8C16",
    gold: "#FAAD14",
    yellow: "#FADB14",
    lime: "#A0D911",
    green: "#52C41A",
    cyan: "#13C2C2",
    blue: "#1890FF",
    geekblue: "#2F54EB",
    purple: "#722ED1",
    magenta: "#EB2F96",
    grey: "#666666"
  };
  var presetPalettes = {};
  var presetDarkPalettes = {};
  Object.keys(presetPrimaryColors).forEach(function(key) {
    presetPalettes[key] = generate$1(presetPrimaryColors[key]);
    presetPalettes[key].primary = presetPalettes[key][5];
    presetDarkPalettes[key] = generate$1(presetPrimaryColors[key], {
      theme: "dark",
      backgroundColor: "#141414"
    });
    presetDarkPalettes[key].primary = presetDarkPalettes[key][5];
  });
  var blue = presetPalettes.blue;
  var contextKey = Symbol("iconContext");
  var useInjectIconContext = function useInjectIconContext2() {
    return vue.inject(contextKey, {
      prefixCls: vue.ref("anticon"),
      rootClassName: vue.ref(""),
      csp: vue.ref()
    });
  };
  function canUseDom() {
    return !!(typeof window !== "undefined" && window.document && window.document.createElement);
  }
  function contains(root, n) {
    if (!root) {
      return false;
    }
    if (root.contains) {
      return root.contains(n);
    }
    return false;
  }
  var APPEND_ORDER = "data-vc-order";
  var MARK_KEY = "vc-icon-key";
  var containerCache = /* @__PURE__ */ new Map();
  function getMark() {
    var _ref = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, mark = _ref.mark;
    if (mark) {
      return mark.startsWith("data-") ? mark : "data-".concat(mark);
    }
    return MARK_KEY;
  }
  function getContainer(option) {
    if (option.attachTo) {
      return option.attachTo;
    }
    var head = document.querySelector("head");
    return head || document.body;
  }
  function getOrder(prepend) {
    if (prepend === "queue") {
      return "prependQueue";
    }
    return prepend ? "prepend" : "append";
  }
  function findStyles(container) {
    return Array.from((containerCache.get(container) || container).children).filter(function(node) {
      return node.tagName === "STYLE";
    });
  }
  function injectCSS(css) {
    var option = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    if (!canUseDom()) {
      return null;
    }
    var csp = option.csp, prepend = option.prepend;
    var styleNode = document.createElement("style");
    styleNode.setAttribute(APPEND_ORDER, getOrder(prepend));
    if (csp && csp.nonce) {
      styleNode.nonce = csp.nonce;
    }
    styleNode.innerHTML = css;
    var container = getContainer(option);
    var firstChild = container.firstChild;
    if (prepend) {
      if (prepend === "queue") {
        var existStyle = findStyles(container).filter(function(node) {
          return ["prepend", "prependQueue"].includes(node.getAttribute(APPEND_ORDER));
        });
        if (existStyle.length) {
          container.insertBefore(styleNode, existStyle[existStyle.length - 1].nextSibling);
          return styleNode;
        }
      }
      container.insertBefore(styleNode, firstChild);
    } else {
      container.appendChild(styleNode);
    }
    return styleNode;
  }
  function findExistNode(key) {
    var option = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    var container = getContainer(option);
    return findStyles(container).find(function(node) {
      return node.getAttribute(getMark(option)) === key;
    });
  }
  function syncRealContainer(container, option) {
    var cachedRealContainer = containerCache.get(container);
    if (!cachedRealContainer || !contains(document, cachedRealContainer)) {
      var placeholderStyle = injectCSS("", option);
      var parentNode = placeholderStyle.parentNode;
      containerCache.set(container, parentNode);
      container.removeChild(placeholderStyle);
    }
  }
  function updateCSS(css, key) {
    var option = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    var container = getContainer(option);
    syncRealContainer(container, option);
    var existNode = findExistNode(key, option);
    if (existNode) {
      if (option.csp && option.csp.nonce && existNode.nonce !== option.csp.nonce) {
        existNode.nonce = option.csp.nonce;
      }
      if (existNode.innerHTML !== css) {
        existNode.innerHTML = css;
      }
      return existNode;
    }
    var newNode = injectCSS(css, option);
    newNode.setAttribute(getMark(option), key);
    return newNode;
  }
  function _objectSpread$t(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$t(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$t(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  function warning(valid, message2) {
  }
  function isIconDefinition(target) {
    return typeof target === "object" && typeof target.name === "string" && typeof target.theme === "string" && (typeof target.icon === "object" || typeof target.icon === "function");
  }
  function generate(node, key, rootProps) {
    if (!rootProps) {
      return vue.h(node.tag, _objectSpread$t({
        key
      }, node.attrs), (node.children || []).map(function(child, index) {
        return generate(child, "".concat(key, "-").concat(node.tag, "-").concat(index));
      }));
    }
    return vue.h(node.tag, _objectSpread$t({
      key
    }, rootProps, node.attrs), (node.children || []).map(function(child, index) {
      return generate(child, "".concat(key, "-").concat(node.tag, "-").concat(index));
    }));
  }
  function getSecondaryColor(primaryColor) {
    return generate$1(primaryColor)[0];
  }
  function normalizeTwoToneColors(twoToneColor) {
    if (!twoToneColor) {
      return [];
    }
    return Array.isArray(twoToneColor) ? twoToneColor : [twoToneColor];
  }
  var iconStyles = "\n.anticon {\n  display: inline-block;\n  color: inherit;\n  font-style: normal;\n  line-height: 0;\n  text-align: center;\n  text-transform: none;\n  vertical-align: -0.125em;\n  text-rendering: optimizeLegibility;\n  -webkit-font-smoothing: antialiased;\n  -moz-osx-font-smoothing: grayscale;\n}\n\n.anticon > * {\n  line-height: 1;\n}\n\n.anticon svg {\n  display: inline-block;\n}\n\n.anticon::before {\n  display: none;\n}\n\n.anticon .anticon-icon {\n  display: block;\n}\n\n.anticon[tabindex] {\n  cursor: pointer;\n}\n\n.anticon-spin::before,\n.anticon-spin {\n  display: inline-block;\n  -webkit-animation: loadingCircle 1s infinite linear;\n  animation: loadingCircle 1s infinite linear;\n}\n\n@-webkit-keyframes loadingCircle {\n  100% {\n    -webkit-transform: rotate(360deg);\n    transform: rotate(360deg);\n  }\n}\n\n@keyframes loadingCircle {\n  100% {\n    -webkit-transform: rotate(360deg);\n    transform: rotate(360deg);\n  }\n}\n";
  function getRoot(ele) {
    return ele && ele.getRootNode && ele.getRootNode();
  }
  function inShadow(ele) {
    if (!canUseDom()) {
      return false;
    }
    return getRoot(ele) instanceof ShadowRoot;
  }
  function getShadowRoot(ele) {
    return inShadow(ele) ? getRoot(ele) : null;
  }
  var useInsertStyles = function useInsertStyles2() {
    var _useInjectIconContext = useInjectIconContext(), prefixCls = _useInjectIconContext.prefixCls, csp = _useInjectIconContext.csp;
    var instance = vue.getCurrentInstance();
    var mergedStyleStr = iconStyles;
    if (prefixCls) {
      mergedStyleStr = mergedStyleStr.replace(/anticon/g, prefixCls.value);
    }
    vue.nextTick(function() {
      if (!canUseDom()) {
        return;
      }
      var ele = instance.vnode.el;
      var shadowRoot = getShadowRoot(ele);
      updateCSS(mergedStyleStr, "@ant-design-vue-icons", {
        prepend: true,
        csp: csp.value,
        attachTo: shadowRoot
      });
    });
  };
  var _excluded$1 = ["icon", "primaryColor", "secondaryColor"];
  function _objectWithoutProperties$1(source, excluded) {
    if (source == null) return {};
    var target = _objectWithoutPropertiesLoose$1(source, excluded);
    var key, i;
    if (Object.getOwnPropertySymbols) {
      var sourceSymbolKeys = Object.getOwnPropertySymbols(source);
      for (i = 0; i < sourceSymbolKeys.length; i++) {
        key = sourceSymbolKeys[i];
        if (excluded.indexOf(key) >= 0) continue;
        if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
        target[key] = source[key];
      }
    }
    return target;
  }
  function _objectWithoutPropertiesLoose$1(source, excluded) {
    if (source == null) return {};
    var target = {};
    var sourceKeys = Object.keys(source);
    var key, i;
    for (i = 0; i < sourceKeys.length; i++) {
      key = sourceKeys[i];
      if (excluded.indexOf(key) >= 0) continue;
      target[key] = source[key];
    }
    return target;
  }
  function _objectSpread$s(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$s(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$s(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var twoToneColorPalette = vue.reactive({
    primaryColor: "#333",
    secondaryColor: "#E6E6E6",
    calculated: false
  });
  function setTwoToneColors(_ref) {
    var primaryColor = _ref.primaryColor, secondaryColor = _ref.secondaryColor;
    twoToneColorPalette.primaryColor = primaryColor;
    twoToneColorPalette.secondaryColor = secondaryColor || getSecondaryColor(primaryColor);
    twoToneColorPalette.calculated = !!secondaryColor;
  }
  function getTwoToneColors() {
    return _objectSpread$s({}, twoToneColorPalette);
  }
  var IconBase = function IconBase2(props, context) {
    var _props$context$attrs = _objectSpread$s({}, props, context.attrs), icon = _props$context$attrs.icon, primaryColor = _props$context$attrs.primaryColor, secondaryColor = _props$context$attrs.secondaryColor, restProps = _objectWithoutProperties$1(_props$context$attrs, _excluded$1);
    var colors = twoToneColorPalette;
    if (primaryColor) {
      colors = {
        primaryColor,
        secondaryColor: secondaryColor || getSecondaryColor(primaryColor)
      };
    }
    warning(isIconDefinition(icon));
    if (!isIconDefinition(icon)) {
      return null;
    }
    var target = icon;
    if (target && typeof target.icon === "function") {
      target = _objectSpread$s({}, target, {
        icon: target.icon(colors.primaryColor, colors.secondaryColor)
      });
    }
    return generate(target.icon, "svg-".concat(target.name), _objectSpread$s({}, restProps, {
      "data-icon": target.name,
      width: "1em",
      height: "1em",
      fill: "currentColor",
      "aria-hidden": "true"
    }));
  };
  IconBase.props = {
    icon: Object,
    primaryColor: String,
    secondaryColor: String,
    focusable: String
  };
  IconBase.inheritAttrs = false;
  IconBase.displayName = "IconBase";
  IconBase.getTwoToneColors = getTwoToneColors;
  IconBase.setTwoToneColors = setTwoToneColors;
  function _slicedToArray$1(arr, i) {
    return _arrayWithHoles$1(arr) || _iterableToArrayLimit$1(arr, i) || _unsupportedIterableToArray$1(arr, i) || _nonIterableRest$1();
  }
  function _nonIterableRest$1() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _unsupportedIterableToArray$1(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _arrayLikeToArray$1(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(o);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray$1(o, minLen);
  }
  function _arrayLikeToArray$1(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for (var i = 0, arr2 = new Array(len); i < len; i++) {
      arr2[i] = arr[i];
    }
    return arr2;
  }
  function _iterableToArrayLimit$1(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
      for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) {
        _arr.push(_s.value);
        if (i && _arr.length === i) break;
      }
    } catch (err) {
      _d = true;
      _e = err;
    } finally {
      try {
        if (!_n && _i["return"] != null) _i["return"]();
      } finally {
        if (_d) throw _e;
      }
    }
    return _arr;
  }
  function _arrayWithHoles$1(arr) {
    if (Array.isArray(arr)) return arr;
  }
  function setTwoToneColor(twoToneColor) {
    var _normalizeTwoToneColo = normalizeTwoToneColors(twoToneColor), _normalizeTwoToneColo2 = _slicedToArray$1(_normalizeTwoToneColo, 2), primaryColor = _normalizeTwoToneColo2[0], secondaryColor = _normalizeTwoToneColo2[1];
    return IconBase.setTwoToneColors({
      primaryColor,
      secondaryColor
    });
  }
  function getTwoToneColor() {
    var colors = IconBase.getTwoToneColors();
    if (!colors.calculated) {
      return colors.primaryColor;
    }
    return [colors.primaryColor, colors.secondaryColor];
  }
  var InsertStyles = vue.defineComponent({
    name: "InsertStyles",
    setup: function setup() {
      useInsertStyles();
      return function() {
        return null;
      };
    }
  });
  var _excluded = ["class", "icon", "spin", "rotate", "tabindex", "twoToneColor", "onClick"];
  function _slicedToArray(arr, i) {
    return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest();
  }
  function _nonIterableRest() {
    throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  function _unsupportedIterableToArray(o, minLen) {
    if (!o) return;
    if (typeof o === "string") return _arrayLikeToArray(o, minLen);
    var n = Object.prototype.toString.call(o).slice(8, -1);
    if (n === "Object" && o.constructor) n = o.constructor.name;
    if (n === "Map" || n === "Set") return Array.from(o);
    if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
  }
  function _arrayLikeToArray(arr, len) {
    if (len == null || len > arr.length) len = arr.length;
    for (var i = 0, arr2 = new Array(len); i < len; i++) {
      arr2[i] = arr[i];
    }
    return arr2;
  }
  function _iterableToArrayLimit(arr, i) {
    var _i = arr == null ? null : typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"];
    if (_i == null) return;
    var _arr = [];
    var _n = true;
    var _d = false;
    var _s, _e;
    try {
      for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) {
        _arr.push(_s.value);
        if (i && _arr.length === i) break;
      }
    } catch (err) {
      _d = true;
      _e = err;
    } finally {
      try {
        if (!_n && _i["return"] != null) _i["return"]();
      } finally {
        if (_d) throw _e;
      }
    }
    return _arr;
  }
  function _arrayWithHoles(arr) {
    if (Array.isArray(arr)) return arr;
  }
  function _objectSpread$r(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$r(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$r(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  function _objectWithoutProperties(source, excluded) {
    if (source == null) return {};
    var target = _objectWithoutPropertiesLoose(source, excluded);
    var key, i;
    if (Object.getOwnPropertySymbols) {
      var sourceSymbolKeys = Object.getOwnPropertySymbols(source);
      for (i = 0; i < sourceSymbolKeys.length; i++) {
        key = sourceSymbolKeys[i];
        if (excluded.indexOf(key) >= 0) continue;
        if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue;
        target[key] = source[key];
      }
    }
    return target;
  }
  function _objectWithoutPropertiesLoose(source, excluded) {
    if (source == null) return {};
    var target = {};
    var sourceKeys = Object.keys(source);
    var key, i;
    for (i = 0; i < sourceKeys.length; i++) {
      key = sourceKeys[i];
      if (excluded.indexOf(key) >= 0) continue;
      target[key] = source[key];
    }
    return target;
  }
  setTwoToneColor(blue.primary);
  var Icon = function Icon2(props, context) {
    var _classObj;
    var _props$context$attrs = _objectSpread$r({}, props, context.attrs), cls = _props$context$attrs["class"], icon = _props$context$attrs.icon, spin = _props$context$attrs.spin, rotate = _props$context$attrs.rotate, tabindex = _props$context$attrs.tabindex, twoToneColor = _props$context$attrs.twoToneColor, onClick = _props$context$attrs.onClick, restProps = _objectWithoutProperties(_props$context$attrs, _excluded);
    var _useInjectIconContext = useInjectIconContext(), prefixCls = _useInjectIconContext.prefixCls, rootClassName = _useInjectIconContext.rootClassName;
    var classObj = (_classObj = {}, _defineProperty$r(_classObj, rootClassName.value, !!rootClassName.value), _defineProperty$r(_classObj, prefixCls.value, true), _defineProperty$r(_classObj, "".concat(prefixCls.value, "-").concat(icon.name), Boolean(icon.name)), _defineProperty$r(_classObj, "".concat(prefixCls.value, "-spin"), !!spin || icon.name === "loading"), _classObj);
    var iconTabIndex = tabindex;
    if (iconTabIndex === void 0 && onClick) {
      iconTabIndex = -1;
    }
    var svgStyle = rotate ? {
      msTransform: "rotate(".concat(rotate, "deg)"),
      transform: "rotate(".concat(rotate, "deg)")
    } : void 0;
    var _normalizeTwoToneColo = normalizeTwoToneColors(twoToneColor), _normalizeTwoToneColo2 = _slicedToArray(_normalizeTwoToneColo, 2), primaryColor = _normalizeTwoToneColo2[0], secondaryColor = _normalizeTwoToneColo2[1];
    return vue.createVNode("span", _objectSpread$r({
      "role": "img",
      "aria-label": icon.name
    }, restProps, {
      "onClick": onClick,
      "class": [classObj, cls],
      "tabindex": iconTabIndex
    }), [vue.createVNode(IconBase, {
      "icon": icon,
      "primaryColor": primaryColor,
      "secondaryColor": secondaryColor,
      "style": svgStyle
    }, null), vue.createVNode(InsertStyles, null, null)]);
  };
  Icon.props = {
    spin: Boolean,
    rotate: Number,
    icon: Object,
    twoToneColor: [String, Array]
  };
  Icon.displayName = "AntdIcon";
  Icon.inheritAttrs = false;
  Icon.getTwoToneColor = getTwoToneColor;
  Icon.setTwoToneColor = setTwoToneColor;
  var ArrowUpOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M868 545.5L536.1 163a31.96 31.96 0 00-48.3 0L156 545.5a7.97 7.97 0 006 13.2h81c4.6 0 9-2 12.1-5.5L474 300.9V864c0 4.4 3.6 8 8 8h60c4.4 0 8-3.6 8-8V300.9l218.9 252.3c3 3.5 7.4 5.5 12.1 5.5h81c6.8 0 10.5-8 6-13.2z" } }] }, "name": "arrow-up", "theme": "outlined" };
  function _objectSpread$q(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$q(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$q(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var ArrowUpOutlined = function ArrowUpOutlined2(props, context) {
    var p = _objectSpread$q({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$q({}, p, {
      "icon": ArrowUpOutlined$1
    }), null);
  };
  ArrowUpOutlined.displayName = "ArrowUpOutlined";
  ArrowUpOutlined.inheritAttrs = false;
  var BulbOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M632 888H392c-4.4 0-8 3.6-8 8v32c0 17.7 14.3 32 32 32h192c17.7 0 32-14.3 32-32v-32c0-4.4-3.6-8-8-8zM512 64c-181.1 0-328 146.9-328 328 0 121.4 66 227.4 164 284.1V792c0 17.7 14.3 32 32 32h264c17.7 0 32-14.3 32-32V676.1c98-56.7 164-162.7 164-284.1 0-181.1-146.9-328-328-328zm127.9 549.8L604 634.6V752H420V634.6l-35.9-20.8C305.4 568.3 256 484.5 256 392c0-141.4 114.6-256 256-256s256 114.6 256 256c0 92.5-49.4 176.3-128.1 221.8z" } }] }, "name": "bulb", "theme": "outlined" };
  function _objectSpread$p(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$p(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$p(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var BulbOutlined = function BulbOutlined2(props, context) {
    var p = _objectSpread$p({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$p({}, p, {
      "icon": BulbOutlined$1
    }), null);
  };
  BulbOutlined.displayName = "BulbOutlined";
  BulbOutlined.inheritAttrs = false;
  var CaretRightOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "0 0 1024 1024", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M715.8 493.5L335 165.1c-14.2-12.2-35-1.2-35 18.5v656.8c0 19.7 20.8 30.7 35 18.5l380.8-328.4c10.9-9.4 10.9-27.6 0-37z" } }] }, "name": "caret-right", "theme": "outlined" };
  function _objectSpread$o(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$o(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$o(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var CaretRightOutlined = function CaretRightOutlined2(props, context) {
    var p = _objectSpread$o({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$o({}, p, {
      "icon": CaretRightOutlined$1
    }), null);
  };
  CaretRightOutlined.displayName = "CaretRightOutlined";
  CaretRightOutlined.inheritAttrs = false;
  var CheckCircleFilled$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm193.5 301.7l-210.6 292a31.8 31.8 0 01-51.7 0L318.5 484.9c-3.8-5.3 0-12.7 6.5-12.7h46.9c10.2 0 19.9 4.9 25.9 13.3l71.2 98.8 157.2-218c6-8.3 15.6-13.3 25.9-13.3H699c6.5 0 10.3 7.4 6.5 12.7z" } }] }, "name": "check-circle", "theme": "filled" };
  function _objectSpread$n(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$n(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$n(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var CheckCircleFilled = function CheckCircleFilled2(props, context) {
    var p = _objectSpread$n({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$n({}, p, {
      "icon": CheckCircleFilled$1
    }), null);
  };
  CheckCircleFilled.displayName = "CheckCircleFilled";
  CheckCircleFilled.inheritAttrs = false;
  var CheckOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M912 190h-69.9c-9.8 0-19.1 4.5-25.1 12.2L404.7 724.5 207 474a32 32 0 00-25.1-12.2H112c-6.7 0-10.4 7.7-6.3 12.9l273.9 347c12.8 16.2 37.4 16.2 50.3 0l488.4-618.9c4.1-5.1.4-12.8-6.3-12.8z" } }] }, "name": "check", "theme": "outlined" };
  function _objectSpread$m(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$m(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$m(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var CheckOutlined = function CheckOutlined2(props, context) {
    var p = _objectSpread$m({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$m({}, p, {
      "icon": CheckOutlined$1
    }), null);
  };
  CheckOutlined.displayName = "CheckOutlined";
  CheckOutlined.inheritAttrs = false;
  var CopyOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M832 64H296c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h496v688c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8V96c0-17.7-14.3-32-32-32zM704 192H192c-17.7 0-32 14.3-32 32v530.7c0 8.5 3.4 16.6 9.4 22.6l173.3 173.3c2.2 2.2 4.7 4 7.4 5.5v1.9h4.2c3.5 1.3 7.2 2 11 2H704c17.7 0 32-14.3 32-32V224c0-17.7-14.3-32-32-32zM350 856.2L263.9 770H350v86.2zM664 888H414V746c0-22.1-17.9-40-40-40H232V264h432v624z" } }] }, "name": "copy", "theme": "outlined" };
  function _objectSpread$l(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$l(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$l(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var CopyOutlined = function CopyOutlined2(props, context) {
    var p = _objectSpread$l({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$l({}, p, {
      "icon": CopyOutlined$1
    }), null);
  };
  CopyOutlined.displayName = "CopyOutlined";
  CopyOutlined.inheritAttrs = false;
  var ExclamationCircleOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" } }, { "tag": "path", "attrs": { "d": "M464 688a48 48 0 1096 0 48 48 0 10-96 0zm24-112h48c4.4 0 8-3.6 8-8V296c0-4.4-3.6-8-8-8h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8z" } }] }, "name": "exclamation-circle", "theme": "outlined" };
  function _objectSpread$k(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$k(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$k(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var ExclamationCircleOutlined = function ExclamationCircleOutlined2(props, context) {
    var p = _objectSpread$k({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$k({}, p, {
      "icon": ExclamationCircleOutlined$1
    }), null);
  };
  ExclamationCircleOutlined.displayName = "ExclamationCircleOutlined";
  ExclamationCircleOutlined.inheritAttrs = false;
  var ExpandAltOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M855 160.1l-189.2 23.5c-6.6.8-9.3 8.8-4.7 13.5l54.7 54.7-153.5 153.5a8.03 8.03 0 000 11.3l45.1 45.1c3.1 3.1 8.2 3.1 11.3 0l153.6-153.6 54.7 54.7a7.94 7.94 0 0013.5-4.7L863.9 169a7.9 7.9 0 00-8.9-8.9zM416.6 562.3a8.03 8.03 0 00-11.3 0L251.8 715.9l-54.7-54.7a7.94 7.94 0 00-13.5 4.7L160.1 855c-.6 5.2 3.7 9.5 8.9 8.9l189.2-23.5c6.6-.8 9.3-8.8 4.7-13.5l-54.7-54.7 153.6-153.6c3.1-3.1 3.1-8.2 0-11.3l-45.2-45z" } }] }, "name": "expand-alt", "theme": "outlined" };
  function _objectSpread$j(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$j(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$j(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var ExpandAltOutlined = function ExpandAltOutlined2(props, context) {
    var p = _objectSpread$j({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$j({}, p, {
      "icon": ExpandAltOutlined$1
    }), null);
  };
  ExpandAltOutlined.displayName = "ExpandAltOutlined";
  ExpandAltOutlined.inheritAttrs = false;
  var FileSearchOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M688 312v-48c0-4.4-3.6-8-8-8H296c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h384c4.4 0 8-3.6 8-8zm-392 88c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h184c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8H296zm144 452H208V148h560v344c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8V108c0-17.7-14.3-32-32-32H168c-17.7 0-32 14.3-32 32v784c0 17.7 14.3 32 32 32h272c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm445.7 51.5l-93.3-93.3C814.7 780.7 828 743.9 828 704c0-97.2-78.8-176-176-176s-176 78.8-176 176 78.8 176 176 176c35.8 0 69-10.7 96.8-29l94.7 94.7c1.6 1.6 3.6 2.3 5.6 2.3s4.1-.8 5.6-2.3l31-31a7.9 7.9 0 000-11.2zM652 816c-61.9 0-112-50.1-112-112s50.1-112 112-112 112 50.1 112 112-50.1 112-112 112z" } }] }, "name": "file-search", "theme": "outlined" };
  function _objectSpread$i(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$i(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$i(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var FileSearchOutlined = function FileSearchOutlined2(props, context) {
    var p = _objectSpread$i({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$i({}, p, {
      "icon": FileSearchOutlined$1
    }), null);
  };
  FileSearchOutlined.displayName = "FileSearchOutlined";
  FileSearchOutlined.inheritAttrs = false;
  var FileTextOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M854.6 288.6L639.4 73.4c-6-6-14.1-9.4-22.6-9.4H192c-17.7 0-32 14.3-32 32v832c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V311.3c0-8.5-3.4-16.7-9.4-22.7zM790.2 326H602V137.8L790.2 326zm1.8 562H232V136h302v216a42 42 0 0042 42h216v494zM504 618H320c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h184c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8zM312 490v48c0 4.4 3.6 8 8 8h384c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8H320c-4.4 0-8 3.6-8 8z" } }] }, "name": "file-text", "theme": "outlined" };
  function _objectSpread$h(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$h(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$h(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var FileTextOutlined = function FileTextOutlined2(props, context) {
    var p = _objectSpread$h({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$h({}, p, {
      "icon": FileTextOutlined$1
    }), null);
  };
  FileTextOutlined.displayName = "FileTextOutlined";
  FileTextOutlined.inheritAttrs = false;
  var FormOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M904 512h-56c-4.4 0-8 3.6-8 8v320H184V184h320c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V520c0-4.4-3.6-8-8-8z" } }, { "tag": "path", "attrs": { "d": "M355.9 534.9L354 653.8c-.1 8.9 7.1 16.2 16 16.2h.4l118-2.9c2-.1 4-.9 5.4-2.3l415.9-415c3.1-3.1 3.1-8.2 0-11.3L785.4 114.3c-1.6-1.6-3.6-2.3-5.7-2.3s-4.1.8-5.7 2.3l-415.8 415a8.3 8.3 0 00-2.3 5.6zm63.5 23.6L779.7 199l45.2 45.1-360.5 359.7-45.7 1.1.7-46.4z" } }] }, "name": "form", "theme": "outlined" };
  function _objectSpread$g(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$g(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$g(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var FormOutlined = function FormOutlined2(props, context) {
    var p = _objectSpread$g({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$g({}, p, {
      "icon": FormOutlined$1
    }), null);
  };
  FormOutlined.displayName = "FormOutlined";
  FormOutlined.inheritAttrs = false;
  var HomeOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M946.5 505L560.1 118.8l-25.9-25.9a31.5 31.5 0 00-44.4 0L77.5 505a63.9 63.9 0 00-18.8 46c.4 35.2 29.7 63.3 64.9 63.3h42.5V940h691.8V614.3h43.4c17.1 0 33.2-6.7 45.3-18.8a63.6 63.6 0 0018.7-45.3c0-17-6.7-33.1-18.8-45.2zM568 868H456V664h112v204zm217.9-325.7V868H632V640c0-22.1-17.9-40-40-40H432c-22.1 0-40 17.9-40 40v228H238.1V542.3h-96l370-369.7 23.1 23.1L882 542.3h-96.1z" } }] }, "name": "home", "theme": "outlined" };
  function _objectSpread$f(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$f(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$f(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var HomeOutlined = function HomeOutlined2(props, context) {
    var p = _objectSpread$f({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$f({}, p, {
      "icon": HomeOutlined$1
    }), null);
  };
  HomeOutlined.displayName = "HomeOutlined";
  HomeOutlined.inheritAttrs = false;
  var InfoCircleOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" } }, { "tag": "path", "attrs": { "d": "M464 336a48 48 0 1096 0 48 48 0 10-96 0zm72 112h-48c-4.4 0-8 3.6-8 8v272c0 4.4 3.6 8 8 8h48c4.4 0 8-3.6 8-8V456c0-4.4-3.6-8-8-8z" } }] }, "name": "info-circle", "theme": "outlined" };
  function _objectSpread$e(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$e(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$e(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var InfoCircleOutlined = function InfoCircleOutlined2(props, context) {
    var p = _objectSpread$e({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$e({}, p, {
      "icon": InfoCircleOutlined$1
    }), null);
  };
  InfoCircleOutlined.displayName = "InfoCircleOutlined";
  InfoCircleOutlined.inheritAttrs = false;
  var LoadingOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "0 0 1024 1024", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M988 548c-19.9 0-36-16.1-36-36 0-59.4-11.6-117-34.6-171.3a440.45 440.45 0 00-94.3-139.9 437.71 437.71 0 00-139.9-94.3C629 83.6 571.4 72 512 72c-19.9 0-36-16.1-36-36s16.1-36 36-36c69.1 0 136.2 13.5 199.3 40.3C772.3 66 827 103 874 150c47 47 83.9 101.8 109.7 162.7 26.7 63.1 40.2 130.2 40.2 199.3.1 19.9-16 36-35.9 36z" } }] }, "name": "loading", "theme": "outlined" };
  function _objectSpread$d(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$d(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$d(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var LoadingOutlined = function LoadingOutlined2(props, context) {
    var p = _objectSpread$d({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$d({}, p, {
      "icon": LoadingOutlined$1
    }), null);
  };
  LoadingOutlined.displayName = "LoadingOutlined";
  LoadingOutlined.inheritAttrs = false;
  var NodeIndexOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "defs", "attrs": {}, "children": [{ "tag": "style", "attrs": {} }] }, { "tag": "path", "attrs": { "d": "M843.5 737.4c-12.4-75.2-79.2-129.1-155.3-125.4S550.9 676 546 752c-153.5-4.8-208-40.7-199.1-113.7 3.3-27.3 19.8-41.9 50.1-49 18.4-4.3 38.8-4.9 57.3-3.2 1.7.2 3.5.3 5.2.5 11.3 2.7 22.8 5 34.3 6.8 34.1 5.6 68.8 8.4 101.8 6.6 92.8-5 156-45.9 159.2-132.7 3.1-84.1-54.7-143.7-147.9-183.6-29.9-12.8-61.6-22.7-93.3-30.2-14.3-3.4-26.3-5.7-35.2-7.2-7.9-75.9-71.5-133.8-147.8-134.4-76.3-.6-140.9 56.1-150.1 131.9s40 146.3 114.2 163.9c74.2 17.6 149.9-23.3 175.7-95.1 9.4 1.7 18.7 3.6 28 5.8 28.2 6.6 56.4 15.4 82.4 26.6 70.7 30.2 109.3 70.1 107.5 119.9-1.6 44.6-33.6 65.2-96.2 68.6-27.5 1.5-57.6-.9-87.3-5.8-8.3-1.4-15.9-2.8-22.6-4.3-3.9-.8-6.6-1.5-7.8-1.8l-3.1-.6c-2.2-.3-5.9-.8-10.7-1.3-25-2.3-52.1-1.5-78.5 4.6-55.2 12.9-93.9 47.2-101.1 105.8-15.7 126.2 78.6 184.7 276 188.9 29.1 70.4 106.4 107.9 179.6 87 73.3-20.9 119.3-93.4 106.9-168.6zM329.1 345.2a83.3 83.3 0 11.01-166.61 83.3 83.3 0 01-.01 166.61zM695.6 845a83.3 83.3 0 11.01-166.61A83.3 83.3 0 01695.6 845z" } }] }, "name": "node-index", "theme": "outlined" };
  function _objectSpread$c(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$c(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$c(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var NodeIndexOutlined = function NodeIndexOutlined2(props, context) {
    var p = _objectSpread$c({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$c({}, p, {
      "icon": NodeIndexOutlined$1
    }), null);
  };
  NodeIndexOutlined.displayName = "NodeIndexOutlined";
  NodeIndexOutlined.inheritAttrs = false;
  var OrderedListOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M920 760H336c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h584c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm0-568H336c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h584c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm0 284H336c-4.4 0-8 3.6-8 8v56c0 4.4 3.6 8 8 8h584c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zM216 712H100c-2.2 0-4 1.8-4 4v34c0 2.2 1.8 4 4 4h72.4v20.5h-35.7c-2.2 0-4 1.8-4 4v34c0 2.2 1.8 4 4 4h35.7V838H100c-2.2 0-4 1.8-4 4v34c0 2.2 1.8 4 4 4h116c2.2 0 4-1.8 4-4V716c0-2.2-1.8-4-4-4zM100 188h38v120c0 2.2 1.8 4 4 4h40c2.2 0 4-1.8 4-4V152c0-4.4-3.6-8-8-8h-78c-2.2 0-4 1.8-4 4v36c0 2.2 1.8 4 4 4zm116 240H100c-2.2 0-4 1.8-4 4v36c0 2.2 1.8 4 4 4h68.4l-70.3 77.7a8.3 8.3 0 00-2.1 5.4V592c0 2.2 1.8 4 4 4h116c2.2 0 4-1.8 4-4v-36c0-2.2-1.8-4-4-4h-68.4l70.3-77.7a8.3 8.3 0 002.1-5.4V432c0-2.2-1.8-4-4-4z" } }] }, "name": "ordered-list", "theme": "outlined" };
  function _objectSpread$b(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$b(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$b(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var OrderedListOutlined = function OrderedListOutlined2(props, context) {
    var p = _objectSpread$b({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$b({}, p, {
      "icon": OrderedListOutlined$1
    }), null);
  };
  OrderedListOutlined.displayName = "OrderedListOutlined";
  OrderedListOutlined.inheritAttrs = false;
  var PauseOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M304 176h80v672h-80zm408 0h-64c-4.4 0-8 3.6-8 8v656c0 4.4 3.6 8 8 8h64c4.4 0 8-3.6 8-8V184c0-4.4-3.6-8-8-8z" } }] }, "name": "pause", "theme": "outlined" };
  function _objectSpread$a(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$a(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$a(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var PauseOutlined = function PauseOutlined2(props, context) {
    var p = _objectSpread$a({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$a({}, p, {
      "icon": PauseOutlined$1
    }), null);
  };
  PauseOutlined.displayName = "PauseOutlined";
  PauseOutlined.inheritAttrs = false;
  var PlayCircleOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z" } }, { "tag": "path", "attrs": { "d": "M719.4 499.1l-296.1-215A15.9 15.9 0 00398 297v430c0 13.1 14.8 20.5 25.3 12.9l296.1-215a15.9 15.9 0 000-25.8zm-257.6 134V390.9L628.5 512 461.8 633.1z" } }] }, "name": "play-circle", "theme": "outlined" };
  function _objectSpread$9(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$9(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$9(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var PlayCircleOutlined = function PlayCircleOutlined2(props, context) {
    var p = _objectSpread$9({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$9({}, p, {
      "icon": PlayCircleOutlined$1
    }), null);
  };
  PlayCircleOutlined.displayName = "PlayCircleOutlined";
  PlayCircleOutlined.inheritAttrs = false;
  var PlusOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8z" } }, { "tag": "path", "attrs": { "d": "M192 474h672q8 0 8 8v60q0 8-8 8H160q-8 0-8-8v-60q0-8 8-8z" } }] }, "name": "plus", "theme": "outlined" };
  function _objectSpread$8(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$8(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$8(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var PlusOutlined = function PlusOutlined2(props, context) {
    var p = _objectSpread$8({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$8({}, p, {
      "icon": PlusOutlined$1
    }), null);
  };
  PlusOutlined.displayName = "PlusOutlined";
  PlusOutlined.inheritAttrs = false;
  var QqOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M824.8 613.2c-16-51.4-34.4-94.6-62.7-165.3C766.5 262.2 689.3 112 511.5 112 331.7 112 256.2 265.2 261 447.9c-28.4 70.8-46.7 113.7-62.7 165.3-34 109.5-23 154.8-14.6 155.8 18 2.2 70.1-82.4 70.1-82.4 0 49 25.2 112.9 79.8 159-26.4 8.1-85.7 29.9-71.6 53.8 11.4 19.3 196.2 12.3 249.5 6.3 53.3 6 238.1 13 249.5-6.3 14.1-23.8-45.3-45.7-71.6-53.8 54.6-46.2 79.8-110.1 79.8-159 0 0 52.1 84.6 70.1 82.4 8.5-1.1 19.5-46.4-14.5-155.8z" } }] }, "name": "qq", "theme": "outlined" };
  function _objectSpread$7(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$7(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$7(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var QqOutlined = function QqOutlined2(props, context) {
    var p = _objectSpread$7({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$7({}, p, {
      "icon": QqOutlined$1
    }), null);
  };
  QqOutlined.displayName = "QqOutlined";
  QqOutlined.inheritAttrs = false;
  var ReloadOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M909.1 209.3l-56.4 44.1C775.8 155.1 656.2 92 521.9 92 290 92 102.3 279.5 102 511.5 101.7 743.7 289.8 932 521.9 932c181.3 0 335.8-115 394.6-276.1 1.5-4.2-.7-8.9-4.9-10.3l-56.7-19.5a8 8 0 00-10.1 4.8c-1.8 5-3.8 10-5.9 14.9-17.3 41-42.1 77.8-73.7 109.4A344.77 344.77 0 01655.9 829c-42.3 17.9-87.4 27-133.8 27-46.5 0-91.5-9.1-133.8-27A341.5 341.5 0 01279 755.2a342.16 342.16 0 01-73.7-109.4c-17.9-42.4-27-87.4-27-133.9s9.1-91.5 27-133.9c17.3-41 42.1-77.8 73.7-109.4 31.6-31.6 68.4-56.4 109.3-73.8 42.3-17.9 87.4-27 133.8-27 46.5 0 91.5 9.1 133.8 27a341.5 341.5 0 01109.3 73.8c9.9 9.9 19.2 20.4 27.8 31.4l-60.2 47a8 8 0 003 14.1l175.6 43c5 1.2 9.9-2.6 9.9-7.7l.8-180.9c-.1-6.6-7.8-10.3-13-6.2z" } }] }, "name": "reload", "theme": "outlined" };
  function _objectSpread$6(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$6(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$6(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var ReloadOutlined = function ReloadOutlined2(props, context) {
    var p = _objectSpread$6({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$6({}, p, {
      "icon": ReloadOutlined$1
    }), null);
  };
  ReloadOutlined.displayName = "ReloadOutlined";
  ReloadOutlined.inheritAttrs = false;
  var RightOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M765.7 486.8L314.9 134.7A7.97 7.97 0 00302 141v77.3c0 4.9 2.3 9.6 6.1 12.6l360 281.1-360 281.1c-3.9 3-6.1 7.7-6.1 12.6V883c0 6.7 7.7 10.4 12.9 6.3l450.8-352.1a31.96 31.96 0 000-50.4z" } }] }, "name": "right", "theme": "outlined" };
  function _objectSpread$5(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$5(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$5(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var RightOutlined = function RightOutlined2(props, context) {
    var p = _objectSpread$5({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$5({}, p, {
      "icon": RightOutlined$1
    }), null);
  };
  RightOutlined.displayName = "RightOutlined";
  RightOutlined.inheritAttrs = false;
  var RobotOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M300 328a60 60 0 10120 0 60 60 0 10-120 0zM852 64H172c-17.7 0-32 14.3-32 32v660c0 17.7 14.3 32 32 32h680c17.7 0 32-14.3 32-32V96c0-17.7-14.3-32-32-32zm-32 660H204V128h616v596zM604 328a60 60 0 10120 0 60 60 0 10-120 0zm250.2 556H169.8c-16.5 0-29.8 14.3-29.8 32v36c0 4.4 3.3 8 7.4 8h729.1c4.1 0 7.4-3.6 7.4-8v-36c.1-17.7-13.2-32-29.7-32zM664 508H360c-4.4 0-8 3.6-8 8v60c0 4.4 3.6 8 8 8h304c4.4 0 8-3.6 8-8v-60c0-4.4-3.6-8-8-8z" } }] }, "name": "robot", "theme": "outlined" };
  function _objectSpread$4(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$4(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$4(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var RobotOutlined = function RobotOutlined2(props, context) {
    var p = _objectSpread$4({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$4({}, p, {
      "icon": RobotOutlined$1
    }), null);
  };
  RobotOutlined.displayName = "RobotOutlined";
  RobotOutlined.inheritAttrs = false;
  var SearchOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M909.6 854.5L649.9 594.8C690.2 542.7 712 479 712 412c0-80.2-31.3-155.4-87.9-212.1-56.6-56.7-132-87.9-212.1-87.9s-155.5 31.3-212.1 87.9C143.2 256.5 112 331.8 112 412c0 80.1 31.3 155.5 87.9 212.1C256.5 680.8 331.8 712 412 712c67 0 130.6-21.8 182.7-62l259.7 259.6a8.2 8.2 0 0011.6 0l43.6-43.5a8.2 8.2 0 000-11.6zM570.4 570.4C528 612.7 471.8 636 412 636s-116-23.3-158.4-65.6C211.3 528 188 471.8 188 412s23.3-116.1 65.6-158.4C296 211.3 352.2 188 412 188s116.1 23.2 158.4 65.6S636 352.2 636 412s-23.3 116.1-65.6 158.4z" } }] }, "name": "search", "theme": "outlined" };
  function _objectSpread$3(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$3(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$3(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var SearchOutlined = function SearchOutlined2(props, context) {
    var p = _objectSpread$3({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$3({}, p, {
      "icon": SearchOutlined$1
    }), null);
  };
  SearchOutlined.displayName = "SearchOutlined";
  SearchOutlined.inheritAttrs = false;
  var SettingOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M924.8 625.7l-65.5-56c3.1-19 4.7-38.4 4.7-57.8s-1.6-38.8-4.7-57.8l65.5-56a32.03 32.03 0 009.3-35.2l-.9-2.6a443.74 443.74 0 00-79.7-137.9l-1.8-2.1a32.12 32.12 0 00-35.1-9.5l-81.3 28.9c-30-24.6-63.5-44-99.7-57.6l-15.7-85a32.05 32.05 0 00-25.8-25.7l-2.7-.5c-52.1-9.4-106.9-9.4-159 0l-2.7.5a32.05 32.05 0 00-25.8 25.7l-15.8 85.4a351.86 351.86 0 00-99 57.4l-81.9-29.1a32 32 0 00-35.1 9.5l-1.8 2.1a446.02 446.02 0 00-79.7 137.9l-.9 2.6c-4.5 12.5-.8 26.5 9.3 35.2l66.3 56.6c-3.1 18.8-4.6 38-4.6 57.1 0 19.2 1.5 38.4 4.6 57.1L99 625.5a32.03 32.03 0 00-9.3 35.2l.9 2.6c18.1 50.4 44.9 96.9 79.7 137.9l1.8 2.1a32.12 32.12 0 0035.1 9.5l81.9-29.1c29.8 24.5 63.1 43.9 99 57.4l15.8 85.4a32.05 32.05 0 0025.8 25.7l2.7.5a449.4 449.4 0 00159 0l2.7-.5a32.05 32.05 0 0025.8-25.7l15.7-85a350 350 0 0099.7-57.6l81.3 28.9a32 32 0 0035.1-9.5l1.8-2.1c34.8-41.1 61.6-87.5 79.7-137.9l.9-2.6c4.5-12.3.8-26.3-9.3-35zM788.3 465.9c2.5 15.1 3.8 30.6 3.8 46.1s-1.3 31-3.8 46.1l-6.6 40.1 74.7 63.9a370.03 370.03 0 01-42.6 73.6L721 702.8l-31.4 25.8c-23.9 19.6-50.5 35-79.3 45.8l-38.1 14.3-17.9 97a377.5 377.5 0 01-85 0l-17.9-97.2-37.8-14.5c-28.5-10.8-55-26.2-78.7-45.7l-31.4-25.9-93.4 33.2c-17-22.9-31.2-47.6-42.6-73.6l75.5-64.5-6.5-40c-2.4-14.9-3.7-30.3-3.7-45.5 0-15.3 1.2-30.6 3.7-45.5l6.5-40-75.5-64.5c11.3-26.1 25.6-50.7 42.6-73.6l93.4 33.2 31.4-25.9c23.7-19.5 50.2-34.9 78.7-45.7l37.9-14.3 17.9-97.2c28.1-3.2 56.8-3.2 85 0l17.9 97 38.1 14.3c28.7 10.8 55.4 26.2 79.3 45.8l31.4 25.8 92.8-32.9c17 22.9 31.2 47.6 42.6 73.6L781.8 426l6.5 39.9zM512 326c-97.2 0-176 78.8-176 176s78.8 176 176 176 176-78.8 176-176-78.8-176-176-176zm79.2 255.2A111.6 111.6 0 01512 614c-29.9 0-58-11.7-79.2-32.8A111.6 111.6 0 01400 502c0-29.9 11.7-58 32.8-79.2C454 401.6 482.1 390 512 390c29.9 0 58 11.6 79.2 32.8A111.6 111.6 0 01624 502c0 29.9-11.7 58-32.8 79.2z" } }] }, "name": "setting", "theme": "outlined" };
  function _objectSpread$2(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$2(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$2(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var SettingOutlined = function SettingOutlined2(props, context) {
    var p = _objectSpread$2({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$2({}, p, {
      "icon": SettingOutlined$1
    }), null);
  };
  SettingOutlined.displayName = "SettingOutlined";
  SettingOutlined.inheritAttrs = false;
  var ShrinkOutlined$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M881.7 187.4l-45.1-45.1a8.03 8.03 0 00-11.3 0L667.8 299.9l-54.7-54.7a7.94 7.94 0 00-13.5 4.7L576.1 439c-.6 5.2 3.7 9.5 8.9 8.9l189.2-23.5c6.6-.8 9.3-8.8 4.7-13.5l-54.7-54.7 157.6-157.6c3-3 3-8.1-.1-11.2zM439 576.1l-189.2 23.5c-6.6.8-9.3 8.9-4.7 13.5l54.7 54.7-157.5 157.5a8.03 8.03 0 000 11.3l45.1 45.1c3.1 3.1 8.2 3.1 11.3 0l157.6-157.6 54.7 54.7a7.94 7.94 0 0013.5-4.7L447.9 585a7.9 7.9 0 00-8.9-8.9z" } }] }, "name": "shrink", "theme": "outlined" };
  function _objectSpread$1(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty$1(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty$1(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var ShrinkOutlined = function ShrinkOutlined2(props, context) {
    var p = _objectSpread$1({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread$1({}, p, {
      "icon": ShrinkOutlined$1
    }), null);
  };
  ShrinkOutlined.displayName = "ShrinkOutlined";
  ShrinkOutlined.inheritAttrs = false;
  var WarningFilled$1 = { "icon": { "tag": "svg", "attrs": { "viewBox": "64 64 896 896", "focusable": "false" }, "children": [{ "tag": "path", "attrs": { "d": "M955.7 856l-416-720c-6.2-10.7-16.9-16-27.7-16s-21.6 5.3-27.7 16l-416 720C56 877.4 71.4 904 96 904h832c24.6 0 40-26.6 27.7-48zM480 416c0-4.4 3.6-8 8-8h48c4.4 0 8 3.6 8 8v184c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8V416zm32 352a48.01 48.01 0 010-96 48.01 48.01 0 010 96z" } }] }, "name": "warning", "theme": "filled" };
  function _objectSpread(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i] != null ? Object(arguments[i]) : {};
      var ownKeys = Object.keys(source);
      if (typeof Object.getOwnPropertySymbols === "function") {
        ownKeys = ownKeys.concat(Object.getOwnPropertySymbols(source).filter(function(sym) {
          return Object.getOwnPropertyDescriptor(source, sym).enumerable;
        }));
      }
      ownKeys.forEach(function(key) {
        _defineProperty(target, key, source[key]);
      });
    }
    return target;
  }
  function _defineProperty(obj, key, value) {
    if (key in obj) {
      Object.defineProperty(obj, key, { value, enumerable: true, configurable: true, writable: true });
    } else {
      obj[key] = value;
    }
    return obj;
  }
  var WarningFilled = function WarningFilled2(props, context) {
    var p = _objectSpread({}, props, context.attrs);
    return vue.createVNode(Icon, _objectSpread({}, p, {
      "icon": WarningFilled$1
    }), null);
  };
  WarningFilled.displayName = "WarningFilled";
  WarningFilled.inheritAttrs = false;
  const sleep = (ms) => {
    return new Promise((resolve) => setTimeout(resolve, ms * 1e3));
  };
  var _GM_addValueChangeListener = /* @__PURE__ */ (() => typeof GM_addValueChangeListener != "undefined" ? GM_addValueChangeListener : void 0)();
  var _GM_getResourceText = /* @__PURE__ */ (() => typeof GM_getResourceText != "undefined" ? GM_getResourceText : void 0)();
  var _GM_getTab = /* @__PURE__ */ (() => typeof GM_getTab != "undefined" ? GM_getTab : void 0)();
  var _GM_getValue = /* @__PURE__ */ (() => typeof GM_getValue != "undefined" ? GM_getValue : void 0)();
  var _GM_info = /* @__PURE__ */ (() => typeof GM_info != "undefined" ? GM_info : void 0)();
  var _GM_removeValueChangeListener = /* @__PURE__ */ (() => typeof GM_removeValueChangeListener != "undefined" ? GM_removeValueChangeListener : void 0)();
  var _GM_saveTab = /* @__PURE__ */ (() => typeof GM_saveTab != "undefined" ? GM_saveTab : void 0)();
  var _GM_setValue = /* @__PURE__ */ (() => typeof GM_setValue != "undefined" ? GM_setValue : void 0)();
  var _GM_xmlhttpRequest = /* @__PURE__ */ (() => typeof GM_xmlhttpRequest != "undefined" ? GM_xmlhttpRequest : void 0)();
  var _unsafeWindow = /* @__PURE__ */ (() => typeof unsafeWindow != "undefined" ? unsafeWindow : void 0)();
  const getStorageKey = (platform) => `courseQueue:${platform}`;
  const createEmptyQueueState = () => ({
    status: "idle",
    items: [],
    currentKey: null,
    ownerId: null,
    heartbeat: 0,
    structureFailures: 0,
    updatedAt: 0
  });
  const parseQueueState = (raw) => {
    const empty = createEmptyQueueState();
    if (!raw) return empty;
    try {
      const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
      if (!parsed || typeof parsed !== "object") return empty;
      return {
        ...empty,
        ...parsed,
        items: Array.isArray(parsed.items) ? parsed.items : []
      };
    } catch (error) {
      console.warn("[courseQueue] 队列数据解析失败，已重置", error);
      return empty;
    }
  };
  const loadQueueState = (platform) => parseQueueState(_GM_getValue(getStorageKey(platform), ""));
  const saveQueueState = (platform, state) => {
    _GM_setValue(getStorageKey(platform), JSON.stringify(state));
  };
  const watchQueueState = (platform, callback) => {
    if (typeof _GM_addValueChangeListener !== "function") return () => {
    };
    const listenerId = _GM_addValueChangeListener(
      getStorageKey(platform),
      (_name, _oldValue, newValue, remote) => {
        if (remote) callback(parseQueueState(newValue));
      }
    );
    return () => {
      if (typeof _GM_removeValueChangeListener === "function") {
        _GM_removeValueChangeListener(listenerId);
      }
    };
  };
  const HEARTBEAT_INTERVAL = 5;
  const LOCK_STALE_SECONDS = 30;
  const WATCHDOG_INTERVAL = 30;
  const IDLE_TIMEOUT_SECONDS = 30 * 60;
  const SWITCH_DELAY_SECONDS = 3;
  const ORPHAN_CHECK_SECONDS = 20;
  const STRUCTURE_FAILURE_LIMIT = 2;
  const PROGRESS_SAVE_THROTTLE = 10;
  const RESULT_STATUS = {
    done: "done",
    stuck: "skipped",
    locked: "skipped",
    error: "failed"
  };
  const createPageId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  class CourseQueueEngine {
    constructor(adapter, options) {
      this.pageId = createPageId();
      this.heartbeatTimer = null;
      this.watchdogTimer = null;
      this.lastProgressSavedAt = 0;
      this.navigating = false;
      this.spaWatching = false;
      this.adapter = adapter;
      this.logger = options.logger;
      this.onChange = options.onChange;
      this.state = loadQueueState(adapter.platform);
      watchQueueState(adapter.platform, (state) => {
        this.state = state;
        if (!this.isOwner()) this.stopTimers();
        this.onChange(this.snapshot());
      });
      window.addEventListener("beforeunload", () => this.releaseOwnership());
    }
    getState() {
      return this.snapshot();
    }
    isOwner() {
      return this.state.ownerId === this.pageId;
    }
    isRunningHere() {
      if (this.state.status !== "running") return false;
      const current = this.getCurrentItem();
      return Boolean(current) && this.adapter.getCourseKeyFromUrl(location.href) === current.key;
    }
    isOwnedByOtherPage() {
      const { ownerId, heartbeat } = this.state;
      return Boolean(ownerId) && ownerId !== this.pageId && !this.isLockStale(heartbeat);
    }
    getCurrentItem() {
      const { currentKey, items } = this.state;
      return items.find((item) => item.key === currentKey) || null;
    }
    // 每次页面加载时调用，按页面角色决定队列下一步
    async onPageLoad() {
      this.state = loadQueueState(this.adapter.platform);
      this.onChange(this.snapshot());
      if (this.adapter.isSpa) this.watchSpaNavigation();
      if (this.state.status !== "running") return;
      const url2 = location.href;
      const role = this.adapter.resolvePageRole(url2);
      const current = this.getCurrentItem();
      if (this.isOwnedByOtherPage()) {
        this.logger("课程队列正在其他页面运行中");
        return;
      }
      if (!current) {
        this.claimOwnership();
        await this.advance();
        return;
      }
      const isQueuePage = (role === "courseHome" || role === "study") && this.adapter.getCourseKeyFromUrl(url2) === current.key;
      if (isQueuePage) {
        this.claimOwnership();
        await this.handleQueuePage(role, current);
        return;
      }
      this.scheduleOrphanCheck();
    }
    canStart() {
      const blockers = this.adapter.getStartBlockers();
      blockers.forEach((blocker) => this.logger(blocker.message, "warning"));
      return blockers.length === 0;
    }
    // blockersChecked：调用方已经提示过前置条件，避免换地址之后再提示一次
    start(candidates, blockersChecked = false) {
      if (!blockersChecked && !this.canStart()) return false;
      if (!candidates.length) {
        this.logger("请先勾选要加入队列的课程", "warning");
        return false;
      }
      const failedCount = candidates.filter((candidate) => candidate.presetStatus === "failed").length;
      this.update((state) => {
        Object.assign(state, createEmptyQueueState(), {
          status: "running",
          items: candidates.map((candidate) => ({
            ...candidate,
            status: candidate.presetStatus ?? "pending",
            reason: candidate.presetReason ?? "",
            startedAt: 0,
            lastProgressAt: 0
          }))
        });
      });
      this.claimOwnership();
      const failedText = failedCount ? `，其中 ${failedCount} 门未能获取学习地址` : "";
      this.logger(`课程队列已开始，共 ${candidates.length} 门课程${failedText}`);
      void this.advance();
      return true;
    }
    pause(reason = "课程队列已暂停", type = null) {
      this.stopTimers();
      this.update((state) => {
        state.status = "paused";
        state.ownerId = null;
      });
      this.logger(reason, type);
    }
    resume() {
      if (this.state.status !== "paused") return false;
      if (!this.canStart()) return false;
      this.update((state) => {
        state.status = "running";
        state.structureFailures = 0;
      });
      this.claimOwnership();
      this.logger("课程队列已继续");
      const current = this.getCurrentItem();
      if (!current) {
        void this.advance();
        return true;
      }
      const url2 = location.href;
      const role = this.adapter.resolvePageRole(url2);
      if (this.adapter.getCourseKeyFromUrl(url2) === current.key && role !== "other") {
        void this.handleQueuePage(role, current);
      } else {
        void this.navigateTo(current.entryUrl);
      }
      return true;
    }
    // 只允许移除尚未开始的课程，正在学习或已有结论的课程需保留以免打断流程
    removeItem(key) {
      const target = this.state.items.find((item) => item.key === key);
      if (!target || target.status !== "pending") return false;
      let removed = false;
      this.update((state) => {
        const index = state.items.findIndex((item) => item.key === key && item.status === "pending");
        if (index === -1) return;
        state.items.splice(index, 1);
        removed = true;
        if (!state.items.length) Object.assign(state, createEmptyQueueState());
      });
      if (removed) this.logger(`已将「${target.name}」移出课程队列`);
      return removed;
    }
    clear() {
      this.stopTimers();
      this.update((state) => {
        Object.assign(state, createEmptyQueueState());
      });
      this.logger("课程队列已清空");
    }
    // 学习逻辑上报当前课程的结论，只在当前页面就是队列课程时生效
    report(result, reason = "") {
      if (!this.isOwner() || this.state.status !== "running") return;
      const current = this.getCurrentItem();
      if (!current) return;
      if (this.adapter.getCourseKeyFromUrl(location.href) !== current.key) return;
      void this.finishCurrent(RESULT_STATUS[result], reason);
    }
    recheck(reason = "") {
      if (!this.isOwner() || this.state.status !== "running") return;
      const current = this.getCurrentItem();
      if (!current) return;
      if (this.adapter.getCourseKeyFromUrl(location.href) !== current.key) return;
      this.update((state) => {
        const item = state.items.find((course) => course.key === current.key);
        if (item) item.rechecking = true;
      });
      this.logger(`${reason ? `${reason}，` : ""}返回课程主页复查完成情况..`);
      void this.navigateTo(current.entryUrl);
    }
    reportProgress() {
      if (!this.isOwner() || this.state.status !== "running") return;
      const now = Date.now();
      if (now - this.lastProgressSavedAt < PROGRESS_SAVE_THROTTLE * 1e3) return;
      this.lastProgressSavedAt = now;
      this.update((state) => {
        const item = state.items.find((course) => course.key === state.currentKey);
        if (item) item.lastProgressAt = now;
      });
    }
    async handleQueuePage(role, current) {
      if (role === "study") {
        this.startWatchdog();
        return;
      }
      if (role !== "courseHome") return;
      let result;
      try {
        result = await this.adapter.enterStudy(current);
      } catch (error) {
        console.warn("[courseQueue] 进入学习页异常", error);
        result = { type: "failed", reason: "进入学习页时出现异常" };
      }
      if (!this.isOwner() || this.state.status !== "running") return;
      if (current.rechecking) {
        this.update((state) => {
          const item = state.items.find((course) => course.key === current.key);
          if (item) item.rechecking = false;
        });
        if (result.type === "navigate" && !result.retryable) {
          await this.finishCurrent("failed", "学习页显示已全部完成，但课程主页仍有未完成的知识点");
          return;
        }
      }
      if (result.type === "navigate") {
        this.logger(
          result.label ? `进入未完成章节：${result.label}` : "正在进入学习页面.."
        );
        await this.navigateTo(result.url);
      } else if (result.type === "finished") {
        await this.finishCurrent("done", result.reason);
      } else {
        await this.finishCurrent("failed", result.reason, Boolean(result.structural));
      }
    }
    async finishCurrent(status, reason = "", structural = false) {
      const current = this.getCurrentItem();
      if (!current) return;
      let structureFailures = 0;
      this.update((state) => {
        const item = state.items.find((course) => course.key === current.key);
        if (item) {
          item.status = status;
          item.reason = reason;
        }
        state.structureFailures = structural ? state.structureFailures + 1 : 0;
        structureFailures = state.structureFailures;
      });
      try {
        this.adapter.onCourseFinished(current);
      } catch (error) {
        console.warn("[courseQueue] 课程结束回调异常", error);
      }
      const statusText = { done: "已完成", skipped: "已跳过", failed: "处理失败" }[status];
      this.logger(
        `队列课程「${current.name}」${statusText}${reason ? `：${reason}` : ""}`,
        status === "done" ? null : "warning"
      );
      if (structureFailures >= STRUCTURE_FAILURE_LIMIT) {
        this.pause(
          "连续多门课程无法读取页面数据，平台页面或接口可能已更新，队列已暂停，请检查脚本更新",
          "warning"
        );
        return;
      }
      await this.advance();
    }
    async advance() {
      if (!this.isOwner() || this.state.status !== "running") return;
      const next = this.state.items.find((item) => item.status === "pending");
      if (!next) {
        this.stopTimers();
        const summary = this.summarize();
        this.update((state) => {
          state.status = "finished";
          state.currentKey = null;
          state.ownerId = null;
        });
        this.logger(`课程队列已全部处理完毕。${summary}`);
        return;
      }
      const now = Date.now();
      this.update((state) => {
        const item = state.items.find((course) => course.key === next.key);
        if (!item) return;
        item.status = "running";
        item.startedAt = now;
        item.lastProgressAt = now;
        state.currentKey = item.key;
      });
      const index = this.state.items.findIndex((item) => item.key === next.key) + 1;
      this.logger(`即将开始队列课程（${index}/${this.state.items.length}）：${next.name}`);
      await this.navigateTo(next.entryUrl);
    }
    async navigateTo(url2) {
      if (this.navigating) return;
      this.navigating = true;
      await sleep(SWITCH_DELAY_SECONDS);
      if (!this.isOwner() || this.state.status !== "running") {
        this.navigating = false;
        return;
      }
      this.stopTimers();
      this.releaseOwnership();
      this.adapter.navigate(url2);
    }
    startWatchdog() {
      if (this.watchdogTimer) return;
      this.watchdogTimer = setInterval(() => {
        if (!this.isOwner() || this.state.status !== "running") {
          this.stopTimers();
          return;
        }
        if (this.adapter.isActivelyStudying()) {
          this.reportProgress();
          return;
        }
        const current = this.getCurrentItem();
        if (!current) return;
        if (Date.now() - current.lastProgressAt > IDLE_TIMEOUT_SECONDS * 1e3) {
          void this.finishCurrent(
            "skipped",
            `超过 ${IDLE_TIMEOUT_SECONDS / 60} 分钟没有学习进度`
          );
        }
      }, WATCHDOG_INTERVAL * 1e3);
    }
    claimOwnership() {
      this.update((state) => {
        state.ownerId = this.pageId;
        state.heartbeat = Date.now();
      });
      if (this.heartbeatTimer) return;
      this.heartbeatTimer = setInterval(() => {
        if (!this.isOwner()) {
          this.stopTimers();
          return;
        }
        this.update((state) => {
          state.heartbeat = Date.now();
        });
      }, HEARTBEAT_INTERVAL * 1e3);
    }
    releaseOwnership() {
      if (!this.isOwner()) return;
      this.update((state) => {
        state.ownerId = null;
      });
    }
    scheduleOrphanCheck() {
      setTimeout(() => {
        this.state = loadQueueState(this.adapter.platform);
        if (this.state.status !== "running") return;
        if (this.state.ownerId && !this.isLockStale(this.state.heartbeat)) return;
        this.pause(
          "检测到已离开队列中的课程页面，队列已暂停，可在「课程队列」中点击继续",
          "warning"
        );
      }, ORPHAN_CHECK_SECONDS * 1e3);
    }
    watchSpaNavigation() {
      if (this.spaWatching) return;
      this.spaWatching = true;
      let lastUrl = location.href;
      setInterval(() => {
        if (location.href === lastUrl) return;
        lastUrl = location.href;
        this.stopTimers();
        void this.onPageLoad();
      }, 1e3);
    }
    summarize() {
      const count = (status) => this.state.items.filter((item) => item.status === status).length;
      const parts = [`完成 ${count("done")} 门`];
      if (count("skipped")) parts.push(`跳过 ${count("skipped")} 门`);
      if (count("failed")) parts.push(`失败 ${count("failed")} 门`);
      return parts.join("，");
    }
    isLockStale(heartbeat) {
      return Date.now() - heartbeat > LOCK_STALE_SECONDS * 1e3;
    }
    stopTimers() {
      if (this.heartbeatTimer) clearInterval(this.heartbeatTimer);
      if (this.watchdogTimer) clearInterval(this.watchdogTimer);
      this.heartbeatTimer = null;
      this.watchdogTimer = null;
    }
    // 其他页面可能刚写入过队列，修改前先读取最新数据，避免覆盖
    update(mutator) {
      const latest = loadQueueState(this.adapter.platform);
      mutator(latest);
      latest.updatedAt = Date.now();
      this.state = latest;
      saveQueueState(this.adapter.platform, latest);
      this.onChange(this.snapshot());
    }
    snapshot() {
      return JSON.parse(JSON.stringify(this.state));
    }
  }
  let activeEngine = null;
  const setActiveCourseQueueEngine = (engine2) => {
    activeEngine = engine2;
  };
  const reportCourseResult = (result, reason = "") => {
    activeEngine == null ? void 0 : activeEngine.report(result, reason);
  };
  const requestCourseRecheck = (reason = "") => {
    activeEngine == null ? void 0 : activeEngine.recheck(reason);
  };
  const isCourseQueueRunningHere = () => (activeEngine == null ? void 0 : activeEngine.isRunningHere()) ?? false;
  const reportCourseProgress = () => {
    activeEngine == null ? void 0 : activeEngine.reportProgress();
  };
  class QueueSetupError extends Error {
  }
  class BasicCourseQueueAdapter {
    constructor() {
      this.isSpa = false;
    }
    // 开始或继续队列前的前置条件，enable 供弹窗里一键开启
    getStartBlockers() {
      return [];
    }
    // 学习页是否仍在正常推进（如媒体播放中），用于避免长视频被误判为无进度
    isActivelyStudying() {
      return false;
    }
    navigate(url2) {
      const topWindow = _unsafeWindow.top ?? _unsafeWindow;
      topWindow.location.href = url2;
    }
    // 个人空间里研修中心嵌在 iframe 中，只有超星适配器会返回结果
    findTrainingContext() {
      return null;
    }
    fetchTrainingPlans(_origin, _refresh = false) {
      return Promise.resolve({ plans: [], error: "当前页面没有研修任务" });
    }
    fetchTrainingCourses(_plan) {
      return Promise.resolve({ courses: [], error: "当前页面没有研修课程" });
    }
    resolveTrainingEntry(_course) {
      return Promise.reject(new Error("未能获取学习地址"));
    }
    // 课程得出结论时调用，此时通常在学习页，平台需要的后续同步只能先记下来
    onCourseFinished(_item) {
    }
    readParam(url2, ...names2) {
      try {
        const params = new URL(url2, location.href).searchParams;
        const lowerNames = names2.map((name) => name.toLowerCase());
        for (const [key, value] of params) {
          if (lowerNames.includes(key.toLowerCase()) && value) return value;
        }
      } catch (error) {
      }
      return "";
    }
  }
  const formatDateTime = (dt) => {
    dt.getFullYear();
    dt.getMonth() + 1;
    dt.getDate();
    let hours = dt.getHours();
    let minutes = dt.getMinutes();
    let seconds = dt.getSeconds();
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  };
  const pad = (n) => {
    return n < 10 ? "0" + n : n.toString();
  };
  const getDateTime = () => {
    let now = /* @__PURE__ */ new Date();
    return formatDateTime(now);
  };
  const getScriptInfo = () => {
    return {
      name: _GM_info.script.name,
      author: _GM_info.script.author,
      namespace: _GM_info.script.namespace,
      version: _GM_info.script.version,
      description: _GM_info.script.description
    };
  };
  const isPlainObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  function deepMerge(target, source) {
    const result = { ...target };
    for (const key of Object.keys(target)) {
      if (!(key in source)) continue;
      const tVal = target[key];
      const sVal = source[key];
      result[key] = isPlainObject(tVal) && isPlainObject(sVal) ? deepMerge(tVal, sVal) : sVal;
    }
    return result;
  }
  const buildDefaultSetting = () => {
    const scriptInfo = getScriptInfo();
    const defaultTop = typeof window !== "undefined" ? `${Math.round(window.innerHeight * 0.2)}px` : "120px";
    return {
      tabIndex: "0",
      miniMode: false,
      version: scriptInfo.version,
      position: {
        right: "0px",
        top: defaultTop
      },
      assistMode: {
        video: true,
        answer: true
      },
      latestVersion: "",
      chatWebUrl: "",
      feedbackUrl: "",
      officialUrl: "",
      config: {
        cxConfig: {
          showCustomEditor: {
            text: "编辑时显示自定义编辑框",
            value: true,
            type: "switch",
            tips: "开启后，编辑时会显示自定义编辑框"
          },
          faceRecognitionNotify: {
            text: "出现人脸识别时通知我",
            value: true,
            type: "switch",
            tips: "开启后，出现人脸识别时会发送通知"
          }
        },
        zhsConfig: {
          autoMastery: {
            text: "自动学习掌握度",
            value: true,
            type: "switch",
            tips: "开启后，知识点掌握度未达标时自动进入掌握度练习并答题提交；关闭后不再自动进入，手动进入练习时仍会自动答题"
          }
        },
        basicConfig: {
          answerMode: {
            text: "答题模式",
            value: "questionBankAndAI",
            type: "select",
            tips: "纯题库：只查已启用的本地题库；纯AI：只用当前自定义AI；题库+AI：题库优先，无命中再用当前AI",
            options: [
              { value: "questionBank", label: "纯题库" },
              { value: "ai", label: "纯AI" },
              { value: "questionBankAndAI", label: "题库+AI" }
            ]
          },
          strictMatch: {
            text: "严格匹配选项",
            value: true,
            type: "switch",
            tips: "开启：答案必须与某个选项完整一致，或明确为选项字母；对不上就继续下一个题库/AI。关闭：允许题库模糊匹配。"
          },
          forcePlayrate: {
            text: "强制倍速",
            value: false,
            type: "switch",
            tips: "默认关闭。开启后可选择 1、1.5、2、4、8、16 倍速。高倍速可能导致学习进度被清空，请谨慎使用。智慧树始终最高 1.5 倍速，不受此开关影响"
          },
          videoPlayrate: {
            text: "视频倍速",
            value: 2,
            type: "select",
            tips: "❗❗❗视频观看倍速，高倍速可能面临进度清空风险，请慎重选择，建议（1-2倍速）",
            options: [
              { value: 1, label: "1 x" },
              { value: 1.5, label: "1.5 x" },
              { value: 2, label: "2 x" }
            ]
          },
          reqIntervalTime: {
            text: "搜题间隔（秒）",
            value: 2,
            type: "input-number",
            min: 1,
            max: 3,
            tips: "每题搜题间隔，不建议太低，避免服务器压力过大"
          },
          accuracy: {
            text: "正确率",
            value: 80,
            type: "slider",
            tips: "作业、测验满足设定的正确率才会提交，不满足自动保存,建议80%。考试不会自动交卷"
          },
          autoSubmit: {
            text: "章节、作业自动提交",
            value: true,
            type: "switch",
            tips: "（建议开启）开启后，满足正确率则自动提交作业、章节，手动答题时建议关闭此功能"
          },
          autoChangeChapter: {
            text: "自动切换章节",
            value: true,
            type: "switch",
            tips: "（建议开启）开启后，自动切换章节，手动答题时，建议关闭"
          },
          skipFinishedChapter: {
            text: "跳过已完成章节",
            value: true,
            type: "switch",
            tips: "（建议开启）开启后，自动切换章节时优先跳转到未完成章节"
          },
          autoAnswer: {
            text: "自动答题",
            value: true,
            type: "switch",
            tips: "手动答题时，建议关闭，刷课时，建议开始"
          },
          autoRefresh: {
            text: "定时刷新（防卡死）",
            value: false,
            type: "switch",
            tips: "默认关闭。开启后每30分钟刷新页面。已暂存的章节测验会在刷新后重新作答"
          }
        },
        examConfig: {
          autoNextQuestion: {
            value: true,
            text: "自动切换下一题",
            type: "switch",
            tips: "仅对超星不允许整卷预览、只能逐题作答的考试生效。开启后答完当前题自动进入下一题；关闭后只作答当前页面的题目，需手动切换。可整卷预览的考试不受影响。"
          }
        },
        searchConfig: {
          searchBySelectedText: {
            value: false,
            text: "划词搜题"
          }
        }
      },
      userInfo: {
        remainCount: "尚未配置本地接口"
      }
    };
  };
  const useSettingStore = pinia.defineStore("setting", {
    state: () => {
      const defaultSetting = buildDefaultSetting();
      const raw = _GM_getValue("setting", "");
      if (typeof raw !== "string" || !raw) return defaultSetting;
      try {
        const localStore = JSON.parse(raw);
        if (isPlainObject(localStore)) {
          const basicConfig = localStore.config && localStore.config.basicConfig;
          if (isPlainObject(basicConfig)) {
            const hadLegacyCredential = Object.prototype.hasOwnProperty.call(basicConfig, "token") || Object.prototype.hasOwnProperty.call(basicConfig, "serverNode");
            delete basicConfig.token;
            delete basicConfig.serverNode;
            if (hadLegacyCredential) {
              try { _GM_setValue("setting", JSON.stringify(localStore)); } catch (error) { console.warn("[SkyClass] 清理旧密钥配置失败", error); }
            }
          }
          const merged = deepMerge(defaultSetting, localStore);
          merged.version = defaultSetting.version;
          return merged;
        }
      } catch (error) {
        console.log("localStore error:", error);
      }
      return defaultSetting;
    }
  });
  const FORCE_RATE_REMINDER = "遇到进度清空，请关闭强制倍速。";
  const useLogStore = pinia.defineStore("log", {
    state: () => ({
      logList: []
    }),
    actions: {
      insertLog(text, type = null, tabIndex = null) {
        let content = text;
        if (content.includes("倍速") && !content.includes(FORCE_RATE_REMINDER) && !location.hostname.includes("zhihuishu.com")) {
          try {
            const setting = useSettingStore();
            if (setting.config.basicConfig.forcePlayrate.value) {
              content = `${content} ${FORCE_RATE_REMINDER}`;
            }
          } catch {
          }
        }
        this.logList.push({
          text: content,
          time: getDateTime(),
          type,
          tabIndex
        });
      }
    }
  });
  let engine = null;
  const isCourse = (course) => Boolean(course);
  const useCourseQueueStore = pinia.defineStore("courseQueue", {
    state: () => ({
      enabled: false,
      platformName: "",
      status: "idle",
      items: [],
      currentKey: null,
      runningElsewhere: false,
      candidates: [],
      selectedKeys: [],
      loadingCandidates: false,
      candidateError: "",
      candidateErrorUrl: "",
      candidateSource: "",
      candidateView: "courses",
      trainingAvailable: false,
      trainingPlans: [],
      activeTrainingPlan: null,
      starting: false
    }),
    getters: {
      currentItem: (state) => state.items.find((item) => item.key === state.currentKey) || null,
      finishedCount: (state) => state.items.filter((item) => item.status !== "pending" && item.status !== "running").length,
      hasQueue: (state) => state.items.length > 0
    },
    actions: {
      init(adapter) {
        if (engine) return;
        const log = useLogStore();
        engine = new CourseQueueEngine(adapter, {
          logger: (text, type = null) => log.insertLog(text, type),
          onChange: (queueState) => this.applyState(queueState)
        });
        setActiveCourseQueueEngine(engine);
        this.enabled = true;
        this.platformName = adapter.platformName;
        void engine.onPageLoad();
      },
      applyState(queueState) {
        this.status = queueState.status;
        this.items = queueState.items;
        this.currentKey = queueState.currentKey;
        this.runningElsewhere = Boolean(engine == null ? void 0 : engine.isOwnedByOtherPage());
      },
      // 个人空间切换菜单只换内容区 iframe，面板不会重新挂载，每次读取前都要重新判断
      detectTraining() {
        const context = (engine == null ? void 0 : engine.adapter.findTrainingContext()) ?? null;
        this.trainingAvailable = Boolean(context);
        return context;
      },
      async prepareCandidates() {
        const context = this.detectTraining();
        if (!context) {
          this.candidateView = "courses";
          await this.loadCandidates();
          return;
        }
        this.candidateView = "training";
        if (context.planId) {
          await this.openTrainingById(context.origin, context.planId);
          return;
        }
        await this.loadTrainingPlans();
      },
      async showCourseSource() {
        this.candidateView = "courses";
        this.activeTrainingPlan = null;
        this.detectTraining();
        await this.loadCandidates();
      },
      async showTrainingSource() {
        this.candidateView = "training";
        const context = this.detectTraining();
        if (context == null ? void 0 : context.planId) {
          await this.openTrainingById(context.origin, context.planId);
          return;
        }
        await this.loadTrainingPlans();
      },
      async reloadCandidates() {
        if (this.candidateView === "training") {
          if (this.activeTrainingPlan) {
            await this.openTrainingPlan(this.activeTrainingPlan, true);
            return;
          }
          await this.loadTrainingPlans(true);
          return;
        }
        this.detectTraining();
        await this.loadCandidates();
      },
      async loadCandidates() {
        if (!engine || this.loadingCandidates) return;
        this.loadingCandidates = true;
        this.candidateError = "";
        this.candidateErrorUrl = "";
        try {
          const { courses, error, errorUrl, source } = await engine.adapter.fetchCourseList();
          this.candidates = courses;
          this.candidateSource = source || "";
          this.candidateError = error || "";
          this.candidateErrorUrl = errorUrl || "";
          this.selectedKeys = this.selectedKeys.filter((key) => courses.some((course) => course.key === key));
        } finally {
          this.loadingCandidates = false;
        }
      },
      async loadTrainingPlans(refresh = false) {
        if (!engine || this.loadingCandidates) return;
        const context = this.detectTraining();
        if (!context) {
          this.trainingPlans = [];
          this.candidateError = "没有检测到研修中心，请先打开研修页面";
          return;
        }
        this.loadingCandidates = true;
        this.candidateError = "";
        this.candidateErrorUrl = "";
        this.activeTrainingPlan = null;
        this.candidates = [];
        this.selectedKeys = [];
        try {
          const { plans, error } = await engine.adapter.fetchTrainingPlans(context.origin, refresh);
          this.trainingPlans = plans.filter((plan) => plan.open);
          this.candidateError = error || "";
        } finally {
          this.loadingCandidates = false;
        }
      },
      async openTrainingById(origin, planId) {
        if (!engine || this.loadingCandidates) return;
        this.loadingCandidates = true;
        this.candidateError = "";
        try {
          const { plans, error } = await engine.adapter.fetchTrainingPlans(origin, true);
          this.trainingPlans = plans.filter((plan2) => plan2.open);
          const plan = plans.find((item) => item.id === planId) ?? {
            id: planId,
            name: "当前研修",
            desc: "",
            origin,
            open: true
          };
          if (error && !plans.length) {
            this.candidateError = error;
            this.loadingCandidates = false;
            return;
          }
          this.loadingCandidates = false;
          await this.openTrainingPlan(plan);
        } catch (error) {
          this.candidateError = error instanceof Error ? error.message : "未能读取研修任务";
          this.loadingCandidates = false;
        }
      },
      async openTrainingPlan(plan, refresh = false) {
        if (!engine || this.loadingCandidates) return;
        this.loadingCandidates = true;
        this.candidateError = "";
        this.candidateErrorUrl = "";
        this.activeTrainingPlan = plan;
        try {
          const { courses, error, source } = await engine.adapter.fetchTrainingCourses(plan);
          this.candidates = courses;
          this.candidateSource = source || "";
          this.candidateError = error || "";
          this.selectedKeys = refresh ? this.selectedKeys.filter((key) => courses.some((course) => course.key === key)) : courses.filter((course) => course.meta.pending === "1").map((course) => course.key);
        } finally {
          this.loadingCandidates = false;
        }
      },
      backToTrainingPlans() {
        this.activeTrainingPlan = null;
        this.candidates = [];
        this.selectedKeys = [];
        this.candidateError = "";
        this.candidateErrorUrl = "";
      },
      // 选中顺序即队列顺序
      toggleCandidate(key) {
        this.selectedKeys = this.selectedKeys.includes(key) ? this.selectedKeys.filter((item) => item !== key) : [...this.selectedKeys, key];
      },
      selectCandidates(keys) {
        this.selectedKeys = [...this.selectedKeys, ...keys.filter((key) => !this.selectedKeys.includes(key))];
      },
      clearSelection() {
        this.selectedKeys = [];
      },
      getStartBlockers() {
        return (engine == null ? void 0 : engine.adapter.getStartBlockers()) ?? [];
      },
      async start() {
        if (!engine || this.starting) return false;
        const selected = this.selectedKeys.map((key) => this.candidates.find((course) => course.key === key)).filter(isCourse);
        if (!engine.canStart()) return false;
        let prepared = selected;
        if (selected.some((course) => course.meta.source === "training")) {
          this.starting = true;
          this.candidateError = "";
          this.candidateErrorUrl = "";
          try {
            prepared = await this.resolveTrainingCourses(selected);
          } catch (error) {
            this.candidateError = error instanceof Error ? error.message : "未能获取学习地址";
            return false;
          } finally {
            this.starting = false;
          }
        }
        const firstFailed = prepared.find((course) => course.presetStatus === "failed");
        if (prepared.length && prepared.every((course) => course.presetStatus === "failed")) {
          this.candidateError = `所选课程都未能获取学习地址：${(firstFailed == null ? void 0 : firstFailed.presetReason) || "未知原因"}`;
          return false;
        }
        return engine.start(prepared, true);
      },
      async resolveTrainingCourses(selected) {
        if (!engine) return selected;
        const log = useLogStore();
        const prepared = [];
        const seen = /* @__PURE__ */ new Set();
        for (const course of selected) {
          let next = course;
          if (course.meta.source === "training") {
            try {
              next = await engine.adapter.resolveTrainingEntry(course);
            } catch (error) {
              if (error instanceof QueueSetupError) throw error;
              next = {
                ...course,
                presetStatus: "failed",
                presetReason: error instanceof Error ? error.message : "未能获取学习地址"
              };
            }
          }
          if (!next.entryUrl && next.presetStatus !== "failed") {
            next = { ...next, presetStatus: "failed", presetReason: "未能获取学习地址" };
          }
          if (seen.has(next.key)) {
            log.insertLog(`「${next.name}」与已选课程重复，已合并`, "warning");
            continue;
          }
          seen.add(next.key);
          prepared.push(next);
        }
        return prepared;
      },
      pause() {
        engine == null ? void 0 : engine.pause();
      },
      resume() {
        return (engine == null ? void 0 : engine.resume()) ?? false;
      },
      removeItem(key) {
        return (engine == null ? void 0 : engine.removeItem(key)) ?? false;
      },
      clear() {
        engine == null ? void 0 : engine.clear();
      }
    }
  });
  const _hoisted_1$a = { class: "log-wrap" };
  const _hoisted_2$a = ["innerHTML"];
  const _hoisted_3$9 = { key: 0 };
  const _sfc_main$b = {
    __name: "UserLog",
    setup(__props) {
      const log = useLogStore();
      const logList = vue.ref(log.logList);
      const logDom = vue.ref(null);
      const logBadgeClass = (item) => {
        if (item.type === "alert") return "alert";
        if (item.type == null) return "log";
        return "warning";
      };
      vue.watch(
        () => log.logList,
        () => {
          vue.nextTick(() => {
            logDom.value.scrollTop = logDom.value.scrollHeight;
          });
        },
        { deep: true }
      );
      return (_ctx, _cache) => {
        return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$a, [
          vue.createElementVNode("div", {
            class: "console",
            ref_key: "logDom",
            ref: logDom
          }, [
            (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(logList.value, (item, index) => {
              return vue.openBlock(), vue.createElementBlock("div", {
                key: index,
                class: vue.normalizeClass({ "alert-line": item.type === "alert" })
              }, [
                vue.createElementVNode("span", null, vue.toDisplayString(item.time), 1),
                vue.createElementVNode("span", {
                  class: vue.normalizeClass(logBadgeClass(item))
                }, [
                  item.type === "alert" ? (vue.openBlock(), vue.createBlock(vue.unref(WarningFilled), {
                    key: 0,
                    class: "alert-icon"
                  })) : vue.createCommentVNode("", true),
                  vue.createTextVNode(" [" + vue.toDisplayString(item.type == null ? "日志" : "警告") + "] ", 1)
                ], 2),
                vue.createElementVNode("span", {
                  class: vue.normalizeClass({ "alert-text": item.type === "alert" }),
                  innerHTML: item.text
                }, null, 10, _hoisted_2$a)
              ], 2);
            }), 128)),
            logList.value.length == 0 ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_3$9, [..._cache[0] || (_cache[0] = [
              vue.createElementVNode("span", { class: "log" }, "[日志]", -1),
              vue.createElementVNode("span", null, "等待用户进入正确页面..", -1)
            ])])) : vue.createCommentVNode("", true)
          ], 512)
        ]);
      };
    }
  };
  const _export_sfc = (sfc, props) => {
    const target = sfc.__vccOpts || sfc;
    for (const [key, val] of props) {
      target[key] = val;
    }
    return target;
  };
  const _hoisted_1$9 = { class: "home-wrap" };
  const _hoisted_2$9 = { class: "tips" };
  const _hoisted_3$8 = { key: 0 };
  const _hoisted_4$8 = {
    key: 1,
    class: "feedback"
  };
  const _hoisted_5$8 = ["href"];
  const _hoisted_6$8 = ["innerHTML"];
  const _sfc_main$a = {
    __name: "ScriptHome",
    setup(__props) {
      const scriptInfo = getScriptInfo();
      const setting = useSettingStore();
      const { latestVersion, chatWebUrl, feedbackUrl } = pinia.storeToRefs(setting);
      return (_ctx, _cache) => {
        return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$9, [
          _cache[6] || (_cache[6] = vue.createElementVNode("div", { class: "separator" }, "💡 使用提示", -1)),
          vue.createElementVNode("div", _hoisted_2$9, [
            vue.createElementVNode("ul", null, [
              vue.unref(scriptInfo).version !== vue.unref(latestVersion) ? (vue.openBlock(), vue.createElementBlock("li", _hoisted_3$8, [..._cache[0] || (_cache[0] = [
                vue.createTextVNode("检测到脚本非最新版本，", -1),
                vue.createElementVNode("a", {
                  href: "https://github.com/Z-Fovik-RT/skyclass/raw/main/skyclass-chaoxing.user.js",
                  target: "_blank"
                }, "点我更新", -1)
              ])])) : vue.createCommentVNode("", true),
              _cache[3] || (_cache[3] = vue.createElementVNode("li", null, "请手动进入视频、作业、考试页面，脚本会自动运行。", -1)),
              _cache[4] || (_cache[4] = vue.createElementVNode("li", null, [
                vue.createTextVNode("如脚本无法正常运行，请使用 "),
                vue.createElementVNode("a", {
                  target: "_blank",
                  href: "https://www.google.com/intl/zh-CN/chrome/"
                }, "Chrome"),
                vue.createTextVNode(" 、 "),
                vue.createElementVNode("a", {
                  target: "_blank",
                  href: "https://www.firefox.com/"
                }, "火狐浏览器")
              ], -1)),
              _cache[5] || (_cache[5] = vue.createElementVNode("li", null, "题库与 AI 可在「设置 → 题库与 AI」中配置。", -1)),
              vue.unref(feedbackUrl) ? (vue.openBlock(), vue.createElementBlock("li", _hoisted_4$8, [
                _cache[2] || (_cache[2] = vue.createTextVNode(" 使用遇到问题或有功能建议？欢迎 ", -1)),
                vue.createElementVNode("a", {
                  href: vue.unref(feedbackUrl),
                  target: "_blank"
                }, [
                  vue.createVNode(vue.unref(QqOutlined), { class: "qq-icon" }),
                  _cache[1] || (_cache[1] = vue.createTextVNode("加入ABC交流群", -1))
                ], 8, _hoisted_5$8)
              ])) : vue.createCommentVNode("", true),
              vue.unref(chatWebUrl) ? (vue.openBlock(), vue.createElementBlock("li", {
                key: 2,
                innerHTML: vue.unref(chatWebUrl)
              }, null, 8, _hoisted_6$8)) : vue.createCommentVNode("", true)
            ])
          ]),
          _cache[7] || (_cache[7] = vue.createElementVNode("div", { class: "separator" }, "📖 使用教程", -1)),
          _cache[8] || (_cache[8] = vue.createElementVNode("ol", null, [
            vue.createElementVNode("li", null, "打开任意网课平台，等待脚本加载。"),
            vue.createElementVNode("li", null, "如果自动答题搜索不到，可尝试在线搜索，答案基本都有。"),
            vue.createElementVNode("li", null, "如果不支持当前网课，则不会有相应的提示以及设置面板。"),
            vue.createElementVNode("li", null, [
              vue.createElementVNode("span", null, "最后温馨提示: "),
              vue.createElementVNode("div", null, "- 禁止与其他脚本一起使用，否则出现答案选不上或者页面卡死，无限刷新，等问题一律后果自负。"),
              vue.createElementVNode("div", null, "- 请将浏览器页面保持最大化，或者缩小窗口，不能最小化，否则可能导致脚本卡死！")
            ])
          ], -1))
        ]);
      };
    }
  };
  const ScriptHome = /* @__PURE__ */ _export_sfc(_sfc_main$a, [["__scopeId", "data-v-d92f2724"]]);
  const useQuestionStore = pinia.defineStore("questionStore", {
    state: () => ({
      questionList: [],
      currentQuestionIndex: 0,
      accuracy: -1,
      searchText: "",
      fuzzySearchResult: []
    }),
    actions: {
      clearQuestion() {
        this.questionList = [];
      },
      clearFuzzySearchResult() {
        this.fuzzySearchResult = [];
      }
    }
  });
  const _hoisted_1$8 = { class: "answer-wrap" };
  const _hoisted_2$8 = { class: "tips" };
  const _hoisted_3$7 = { class: "answer-tips" };
  const _hoisted_4$7 = { style: { "margin-bottom": "10px" } };
  const _hoisted_5$7 = { key: 0 };
  const _hoisted_6$7 = { key: 1 };
  const _hoisted_7$6 = { key: 2 };
  const _hoisted_8$6 = {
    key: 0,
    style: { "text-align": "center" }
  };
  const _hoisted_9$6 = { key: 1 };
  const _hoisted_10$6 = { class: "answer-group-title" };
  const _hoisted_11$6 = { class: "answer-group-range" };
  const _hoisted_12$6 = { class: "answer-list" };
  const _hoisted_13$5 = ["onClick"];
  const _hoisted_14$5 = { key: 0 };
  const _hoisted_15$4 = ["innerHTML"];
  const _hoisted_16$4 = { class: "answer-content" };
  const _hoisted_17$3 = ["innerHTML"];
  const _hoisted_18$3 = {
    key: 0,
    style: { "color": "#f94f17" }
  };
  const _hoisted_19$3 = {
    key: 1,
    style: { "color": "#f94f17" }
  };
  const _sfc_main$9 = {
    __name: "AutoAnswer",
    emits: ["changeTab"],
    setup(__props, { emit: __emit }) {
      const codeMap = {
        1: "success",
        "-1": "default",
        2: "ai-success"
      };
      const questionStore = useQuestionStore();
      const selectedIndex = vue.ref(0);
      const answerDom = vue.ref(null);
      const setting = useSettingStore();
      const {
        questionList,
        currentQuestionIndex: currentIndex,
        accuracy
      } = pinia.storeToRefs(questionStore);
      const {
        userInfo
      } = pinia.storeToRefs(setting);
      const questionTypeLabelMap = {
        0: "单选题",
        1: "多选题",
        2: "填空题",
        3: "判断题",
        4: "简答题",
        5: "名词解释",
        6: "论述题",
        7: "计算题",
        11: "连线题",
        14: "完形填空",
        15: "阅读理解",
        999: "其他题型"
      };
      const getTypeLabel = (question) => {
        var _a;
        const type = (question == null ? void 0 : question.type) ?? ((_a = question == null ? void 0 : question.questionType) == null ? void 0 : _a.name);
        if (type === void 0 || type === null || type === "") return "其他题型";
        return questionTypeLabelMap[type] || String(type);
      };
      const questionGroups = vue.computed(() => {
        const groups = [];
        questionList.value.forEach((question, index) => {
          const label = getTypeLabel(question);
          const lastGroup = groups[groups.length - 1];
          if (lastGroup && lastGroup.label === label) {
            lastGroup.items.push({ question, index });
          } else {
            groups.push({ label, start: index, items: [{ question, index }] });
          }
        });
        return groups;
      });
      const emit = __emit;
      const goSetting = () => {
        emit("changeTab", "4");
      };
      const checkAnswer = (index) => {
        if (index > currentIndex.value) return;
        const dom = answerDom.value.getElementsByClassName("answer-item")[index];
        answerDom.value.scrollTo({ top: dom.offsetTop });
        selectedIndex.value = index;
      };
      return (_ctx, _cache) => {
        const _component_a_button = vue.resolveComponent("a-button");
        return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$8, [
          vue.createElementVNode("div", _hoisted_2$8, [
            vue.createElementVNode("ul", null, [
              vue.createElementVNode("li", null, [
                _cache[1] || (_cache[1] = vue.createTextVNode(" 使用自动答题功能，请先 ", -1)),
                vue.createVNode(_component_a_button, {
                  onClick: goSetting,
                  size: "small",
                  type: "primary"
                }, {
                  icon: vue.withCtx(() => [
                    vue.createVNode(vue.unref(SettingOutlined))
                  ]),
                  default: vue.withCtx(() => [
                    _cache[0] || (_cache[0] = vue.createTextVNode("配置题库 ", -1))
                  ]),
                  _: 1
                })
              ]),
              _cache[2] || (_cache[2] = vue.createElementVNode("li", null, "如需手动答题，建议关闭自动切换功能", -1)),
              _cache[3] || (_cache[3] = vue.createElementVNode("li", null, "每次自动答题开始前，都会清空上一次的搜索结果", -1))
            ])
          ]),
          _cache[10] || (_cache[10] = vue.createElementVNode("div", {
            class: "separator",
            style: { "margin": "5px 0" }
          }, null, -1)),
          vue.createElementVNode("div", _hoisted_3$7, [
            vue.createElementVNode("div", _hoisted_4$7, [
              vue.createElementVNode("span", null, "答题进度：" + vue.toDisplayString(vue.unref(currentIndex)) + " / " + vue.toDisplayString(vue.unref(questionList).length), 1),
              _cache[5] || (_cache[5] = vue.createElementVNode("span", null, "｜", -1)),
              vue.createElementVNode("span", null, [
                _cache[4] || (_cache[4] = vue.createTextVNode(" 准确率： ", -1)),
                vue.unref(questionList).length == 0 ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_5$7, "未答题")) : vue.unref(accuracy) != -1 ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_6$7, vue.toDisplayString(vue.unref(accuracy)) + "%", 1)) : (vue.openBlock(), vue.createElementBlock("span", _hoisted_7$6, "作业中.."))
              ]),
              _cache[6] || (_cache[6] = vue.createElementVNode("span", null, "｜", -1)),
              vue.createElementVNode("span", null, "来源：题库 / AI")
            ]),
            _cache[7] || (_cache[7] = vue.createStaticVNode('<div class="box-tips"><div class="search-info searching"></div><span>搜索中</span><div class="search-info success"></div><span>题库答案</span><div class="search-info ai-success"></div><span>AI答案</span><div class="search-info warning"></div><span>异常</span></div>', 1))
          ]),
          _cache[11] || (_cache[11] = vue.createElementVNode("div", {
            class: "separator",
            style: { "margin": "5px 0" }
          }, null, -1)),
          vue.unref(questionList).length == 0 ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_8$6, " ❗️ 未检测到试题 ")) : (vue.openBlock(), vue.createElementBlock("div", _hoisted_9$6, [
            (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(questionGroups.value, (group) => {
              return vue.openBlock(), vue.createElementBlock("div", {
                class: "answer-group",
                key: group.start
              }, [
                vue.createElementVNode("div", _hoisted_10$6, [
                  vue.createTextVNode(vue.toDisplayString(group.label) + " ", 1),
                  vue.createElementVNode("span", _hoisted_11$6, " （" + vue.toDisplayString(group.start + 1) + vue.toDisplayString(group.items.length > 1 ? ` - ${group.start + group.items.length}` : "") + "，共 " + vue.toDisplayString(group.items.length) + " 题） ", 1)
                ]),
                vue.createElementVNode("div", _hoisted_12$6, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(group.items, ({ question, index }) => {
                    var _a;
                    return vue.openBlock(), vue.createElementBlock("div", {
                      onClick: ($event) => checkAnswer(index),
                      class: vue.normalizeClass(`search-info ${index === vue.unref(currentIndex) ? "searching" : ""} ${codeMap[(_a = question.answer) == null ? void 0 : _a.code] || "warning"}`),
                      key: index
                    }, vue.toDisplayString(index + 1), 11, _hoisted_13$5);
                  }), 128))
                ])
              ]);
            }), 128)),
            _cache[9] || (_cache[9] = vue.createElementVNode("div", {
              class: "separator",
              style: { "margin": "5px 0" }
            }, null, -1)),
            vue.unref(questionList).length != 0 ? (vue.openBlock(), vue.createElementBlock("div", {
              key: 0,
              ref_key: "answerDom",
              ref: answerDom,
              class: "answer-detail"
            }, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(vue.unref(currentIndex), (index) => {
                var _a, _b, _c, _d;
                return vue.openBlock(), vue.createElementBlock("div", {
                  class: "answer-item",
                  key: index
                }, [
                  index <= vue.unref(questionList).length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_14$5, [
                    vue.createElementVNode("div", null, [
                      vue.createElementVNode("span", null, vue.toDisplayString(index) + ".", 1),
                      vue.createElementVNode("div", {
                        style: { "display": "inline-block" },
                        innerHTML: vue.unref(questionList)[index - 1].title
                      }, null, 8, _hoisted_15$4)
                    ]),
                    vue.createElementVNode("div", _hoisted_16$4, [
                      _cache[8] || (_cache[8] = vue.createElementVNode("span", null, "答案：", -1)),
                      vue.createElementVNode("div", {
                        innerHTML: (_b = (_a = vue.unref(questionList)[index - 1].answer) == null ? void 0 : _a.answer) == null ? void 0 : _b.join()
                      }, null, 8, _hoisted_17$3),
                      ((_c = vue.unref(questionList)[index - 1].answer) == null ? void 0 : _c.manualHint) ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_18$3, vue.toDisplayString(vue.unref(questionList)[index - 1].answer.manualHint), 1)) : ((_d = vue.unref(questionList)[index - 1].answer) == null ? void 0 : _d.code) === 0 ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_19$3, "答案无法与选项匹配，已改用其他来源")) : vue.createCommentVNode("", true)
                    ])
                  ])) : vue.createCommentVNode("", true)
                ]);
              }), 128))
            ], 512)) : vue.createCommentVNode("", true)
          ]))
        ]);
      };
    }
  };
  const ASSIST_MODE_LABELS = {
    video: "视频助手",
    answer: "答题助手"
  };
  const isAssistEnabled = (kind) => {
    var _a;
    const setting = useSettingStore();
    return Boolean((_a = setting.assistMode) == null ? void 0 : _a[kind]);
  };
  const isAnyAssistEnabled = () => isAssistEnabled("video") || isAssistEnabled("answer");
  const watchAssistMode = (kind, callback) => vue.watch(() => isAssistEnabled(kind), callback);
  const waitForAssistMode = (kind) => {
    if (isAssistEnabled(kind)) return Promise.resolve();
    return new Promise((resolve) => {
      const stop = watchAssistMode(kind, (enabled) => {
        if (!enabled) return;
        stop();
        resolve();
      });
    });
  };
  const runWithAssistMode = async (kind, logic, { reloadOnDisable = false } = {}) => {
    const log = useLogStore();
    const label = ASSIST_MODE_LABELS[kind];
    if (!isAssistEnabled(kind)) {
      log.insertLog(`${label}未开启，开启后将自动开始当前页面的任务`, "warning", 4);
      await waitForAssistMode(kind);
      log.insertLog(`${label}已开启，开始执行当前页面的任务`);
    }
    logic();
    watchAssistMode(kind, (enabled) => {
      if (enabled) return;
      if (reloadOnDisable) {
        log.insertLog(`${label}已关闭，正在停止当前页面的任务..`, "warning");
        document.querySelectorAll("video, audio").forEach((media) => {
          media.pause();
        });
        setTimeout(() => window.location.reload(), 800);
        return;
      }
      log.insertLog(`${label}已关闭，当前页面不会再开始新的任务`, "warning");
    });
  };
  const _hoisted_1$7 = ["aria-pressed", "title", "onClick"];
  const _hoisted_2$7 = { class: "tile-check" };
  const _hoisted_3$6 = { class: "tile-icon" };
  const _hoisted_4$6 = { class: "tile-text" };
  const _hoisted_5$6 = { class: "tile-label" };
  const _hoisted_6$6 = { class: "tile-status" };
  const _sfc_main$8 = {
    __name: "AssistModeTiles",
    props: {
      compact: {
        type: Boolean,
        default: false
      }
    },
    setup(__props) {
      const setting = useSettingStore();
      const assistModes = [
        { key: "video", label: ASSIST_MODE_LABELS.video, desc: "视频、音频、文档", icon: PlayCircleOutlined },
        { key: "answer", label: ASSIST_MODE_LABELS.answer, desc: "测验、作业、考试", icon: FormOutlined }
      ];
      return (_ctx, _cache) => {
        return vue.openBlock(), vue.createElementBlock("div", {
          class: vue.normalizeClass(["assist-tile-grid", { compact: __props.compact }])
        }, [
          (vue.openBlock(), vue.createElementBlock(vue.Fragment, null, vue.renderList(assistModes, (mode) => {
            return vue.createElementVNode("button", {
              key: mode.key,
              type: "button",
              class: vue.normalizeClass(["assist-tile", mode.key, { active: vue.unref(setting).assistMode[mode.key] }]),
              "aria-pressed": vue.unref(setting).assistMode[mode.key],
              title: __props.compact ? `负责${mode.desc}` : void 0,
              onClick: ($event) => vue.unref(setting).assistMode[mode.key] = !vue.unref(setting).assistMode[mode.key]
            }, [
              vue.createElementVNode("span", _hoisted_2$7, [
                vue.createVNode(vue.unref(CheckOutlined))
              ]),
              vue.createElementVNode("span", _hoisted_3$6, [
                (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(mode.icon)))
              ]),
              vue.createElementVNode("span", _hoisted_4$6, [
                vue.createElementVNode("span", _hoisted_5$6, vue.toDisplayString(mode.label), 1),
                vue.createElementVNode("span", _hoisted_6$6, [
                  _cache[0] || (_cache[0] = vue.createElementVNode("i", { class: "status-dot" }, null, -1)),
                  vue.createTextVNode(" " + vue.toDisplayString(vue.unref(setting).assistMode[mode.key] ? "已激活" : "点击激活"), 1)
                ])
              ])
            ], 10, _hoisted_1$7);
          }), 64))
        ], 2);
      };
    }
  };
  const _hoisted_1$6 = { class: "tips" };
  const _hoisted_2$6 = { class: "buy-btn" };
  const _hoisted_3$5 = ["href"];
  const _hoisted_4$5 = { class: "assist-mode-section" };
  const _hoisted_5$5 = { class: "section-title" };
  const _hoisted_6$5 = { class: "section-count" };
  const _hoisted_7$5 = { class: "config-list" };
  const _hoisted_8$5 = {
    key: 0,
    class: "config"
  };
  const _hoisted_9$5 = { class: "config-input" };
  const _hoisted_10$5 = { class: "config-name" };
  const _hoisted_11$5 = { class: "config-input" };
  const _hoisted_12$5 = { key: 5 };
  const _sfc_main$7 = /* @__PURE__ */ vue.defineComponent({
    __name: "UserConfig",
    emits: ["autoRefreshPage"],
    setup(__props, { emit: __emit }) {
      const setting = useSettingStore();
      const shadowRoot = vue.inject("shadowRoot", null);
      const emit = __emit;
      const activeConfigSections = vue.ref(["基本设置"]);
      const ZHS_DOMAINS = ["zhihuishu.com", "polymas.com"];
      const isZhsPage = ZHS_DOMAINS.some(
        (domain) => location.hostname === domain || location.hostname.endsWith(`.${domain}`)
      );
      const configSections = vue.computed(() => [
        { key: "basic", label: "基本设置", configs: setting.config.basicConfig, showRemainCount: true },
        { key: "providers", label: "题库与 AI", configs: {
          customBanks: {
            text: "题库配置",
            value: getConfiguredBankCount() ? getConfiguredBankCount() + " 个已启用" : "未配置",
            type: "action",
            tips: "icodef、N1、大学搜题酱，按开关启用",
            action: openBuiltinBanksEditor,
            actionText: "题库设置"
          },
          customAI: {
            text: "AI 接口与模型",
            value: getConfiguredAICount() ? getConfiguredAICount() + " 个已保存" : "未配置",
            type: "action",
            tips: "按接口和模型选择，答题只使用当前选中的模型",
            action: openCustomAIEditor,
            actionText: "编辑 AI"
          }
        } },
        { key: "exam", label: "考试设置", configs: setting.config.examConfig },
        isZhsPage ? { key: "zhs", label: "智慧树设置", configs: setting.config.zhsConfig } : { key: "cx", label: "超星设置", configs: setting.config.cxConfig }
      ]);
      const CONFIG_ASSIST_KIND = {
        basic: {
          forcePlayrate: "video",
          videoPlayrate: "video",
          answerMode: "answer",
          reqIntervalTime: "answer",
          accuracy: "answer",
          autoSubmit: "answer",
          autoAnswer: "answer"
        },
        exam: {
          autoNextQuestion: "answer"
        },
        zhs: {
          autoMastery: "answer"
        }
      };
      const getConfigAssistKind = (section, configKey) => {
        var _a;
        return ((_a = CONFIG_ASSIST_KIND[section.key]) == null ? void 0 : _a[configKey]) ?? null;
      };
      const isConfigInactive = (section, configKey) => {
        const kind = getConfigAssistKind(section, configKey);
        return Boolean(kind && !setting.assistMode[kind]);
      };
      const normalRateOptions = [
        { value: 1, label: "1 x" },
        { value: 1.5, label: "1.5 x" },
        { value: 2, label: "2 x" }
      ];
      const forceRateOptions = [
        { value: 1, label: "1 x" },
        { value: 1.5, label: "1.5 x" },
        { value: 2, label: "2 x" },
        { value: 4, label: "4 x" },
        { value: 8, label: "8 x" },
        { value: 16, label: "16 x" }
      ];
      const getSelectOptions = (configKey, config) => {
        if (configKey !== "videoPlayrate") return config.options;
        return setting.config.basicConfig.forcePlayrate.value ? forceRateOptions : normalRateOptions;
      };
      const getConfigTips = (configKey, config, section) => {
        const tips = configKey === "videoPlayrate" && setting.config.basicConfig.forcePlayrate.value ? "已开启强制倍速，可选 1、1.5、2、4、8、16 倍。高倍速可能导致学习进度被清空。" : config.tips;
        const kind = getConfigAssistKind(section, configKey);
        if (!kind || !isConfigInactive(section, configKey)) return tips;
        return `${ASSIST_MODE_LABELS[kind]}未开启，此项暂不生效。${tips ?? ""}`;
      };
      vue.watch(
        () => setting.config.basicConfig.videoPlayrate,
        () => {
          window.location.reload();
        },
        {
          deep: true
        }
      );
      vue.watch(
        () => setting.config.basicConfig.forcePlayrate.value,
        (enabled) => {
          const rateConfig = setting.config.basicConfig.videoPlayrate;
          const current = Number(rateConfig.value);
          const nextRate = enabled ? forceRateOptions.some((item) => item.value === current) ? current : 2 : current > 2 ? 2 : current;
          if (nextRate !== current) {
            rateConfig.value = nextRate;
            return;
          }
          window.location.reload();
        }
      );
      vue.watch(
        () => setting.config.basicConfig.autoRefresh,
        () => {
          emit("autoRefreshPage");
        },
        {
          deep: true
        }
      );
      const formatter = (value) => {
        return `${value}%`;
      };
      const getSettingModalContainer = () => {
        if (!(shadowRoot == null ? void 0 : shadowRoot.appendChild)) return document.body;
        const existed = shadowRoot.querySelector("#abc-setting-modal");
        if (existed instanceof HTMLElement) return existed;
        const container = document.createElement("div");
        container.id = "abc-setting-modal";
        shadowRoot.appendChild(container);
        return container;
      };
      const confirmEnableSwitch = (title, content, config) => {
        Antd.Modal.warning({
          title,
          content,
          okText: "确认开启",
          cancelText: "取消",
          okCancel: true,
          centered: true,
          zIndex: 100010,
          getContainer: getSettingModalContainer,
          onOk: () => {
            config.value = true;
          }
        });
      };
      const handleSwitchChange = (configKey, config, checked) => {
        if (configKey === "forcePlayrate" && checked) {
          confirmEnableSwitch(
            "确认开启强制倍速？",
            "开启后可选择 1、1.5、2、4、8、16 倍速。高倍速可能导致学习进度被清空，确认后才会开启。智慧树始终最高 1.5 倍速，不受此开关影响。",
            config
          );
          return;
        }
        if (configKey === "autoRefresh" && checked) {
          confirmEnableSwitch(
            "确认开启定时刷新？",
            "开启后每 30 分钟刷新一次页面。没达到正确率、只暂存的章节测验可能会被重复作答，浪费搜题次数。确认后才会开启。",
            config
          );
          return;
        }
        config.value = checked;
      };
      const closeAllAuto = () => {
        const hasAnyEnabled = setting.assistMode.video || setting.assistMode.answer || setting.config.basicConfig.autoSubmit.value || setting.config.basicConfig.autoChangeChapter.value || setting.config.basicConfig.skipFinishedChapter.value || setting.config.basicConfig.autoAnswer.value;
        const newState = !hasAnyEnabled;
        setting.assistMode.video = newState;
        setting.assistMode.answer = newState;
        setting.config.basicConfig.autoSubmit.value = newState;
        setting.config.basicConfig.autoChangeChapter.value = newState;
        setting.config.basicConfig.skipFinishedChapter.value = newState;
        setting.config.basicConfig.autoAnswer.value = newState;
      };
      return (_ctx, _cache) => {
        const _component_a_tooltip = vue.resolveComponent("a-tooltip");
        const _component_a_slider = vue.resolveComponent("a-slider");
        const _component_a_input_number = vue.resolveComponent("a-input-number");
        const _component_a_switch = vue.resolveComponent("a-switch");
        const _component_a_input = vue.resolveComponent("a-input");
        const _component_a_select = vue.resolveComponent("a-select");
        const _component_a_collapse_panel = vue.resolveComponent("a-collapse-panel");
        const _component_a_collapse = vue.resolveComponent("a-collapse");
        return vue.openBlock(), vue.createElementBlock("div", {
          class: "config-wrap",
          onWheel: _cache[1] || (_cache[1] = vue.withModifiers(() => {
          }, ["stop"])),
          onTouchmove: _cache[2] || (_cache[2] = vue.withModifiers(() => {
          }, ["stop"]))
        }, [
          vue.createElementVNode("div", _hoisted_1$6, [
            vue.createElementVNode("ul", null, [
              _cache[3] || (_cache[3] = vue.createElementVNode("li", null, "题库和 AI 在「题库与 AI」中配置。", -1)),
              _cache[9] || (_cache[9] = vue.createElementVNode("li", null, "视频助手负责视频、音频、文档等学习任务，答题助手负责章节测验、作业、考试，可单独开启", -1)),
              vue.createElementVNode("li", null, [
                _cache[4] || (_cache[4] = vue.createTextVNode("使用", -1)),
                _cache[5] || (_cache[5] = vue.createElementVNode("span", { style: { "color": "#ff4d4f" } }, "AI、在线搜题", -1)),
                _cache[6] || (_cache[6] = vue.createTextVNode("，", -1)),
                _cache[7] || (_cache[7] = vue.createElementVNode("span", { style: { "color": "#ff4d4f" } }, "关闭所有自动操作", -1)),
                _cache[8] || (_cache[8] = vue.createTextVNode("，防止冲突。 ", -1)),
                vue.createVNode(_component_a_tooltip, { title: "开启/关闭所有自动操作" }, {
                  default: vue.withCtx(() => [
                    vue.createElementVNode("span", {
                      onClick: closeAllAuto,
                      class: "buy-btn"
                    }, "一键关闭/开启")
                  ]),
                  _: 1
                })
              ])
            ])
          ]),
          vue.createElementVNode("div", _hoisted_4$5, [
            _cache[10] || (_cache[10] = vue.createElementVNode("div", { class: "assist-mode-header" }, [
              vue.createElementVNode("span", { class: "assist-mode-title" }, "助手模式"),
              vue.createElementVNode("span", { class: "assist-mode-hint" }, "点击卡片开启或关闭")
            ], -1)),
            vue.createVNode(_sfc_main$8, { compact: "" })
          ]),
          vue.createVNode(_component_a_collapse, {
            activeKey: activeConfigSections.value,
            "onUpdate:activeKey": _cache[0] || (_cache[0] = ($event) => activeConfigSections.value = $event),
            class: "config-collapse",
            ghost: ""
          }, {
            default: vue.withCtx(() => [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(configSections.value, (section) => {
                return vue.openBlock(), vue.createBlock(_component_a_collapse_panel, {
                  key: section.label
                }, {
                  header: vue.withCtx(() => [
                    vue.createElementVNode("span", _hoisted_5$5, vue.toDisplayString(section.label), 1),
                    vue.createElementVNode("span", _hoisted_6$5, vue.toDisplayString(Object.keys(section.configs).length) + " 项", 1)
                  ]),
                  default: vue.withCtx(() => [
                    vue.createElementVNode("div", _hoisted_7$5, [
                      section.showRemainCount ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_8$5, [
                        _cache[11] || (_cache[11] = vue.createElementVNode("div", { class: "config-name" }, "本地接口：", -1)),
                        vue.createElementVNode("div", _hoisted_9$5, vue.toDisplayString(vue.unref(setting).userInfo.remainCount), 1)
                      ])) : vue.createCommentVNode("", true),
                      (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(section.configs, (config, configKey) => {
                        return vue.openBlock(), vue.createElementBlock("div", {
                          key: config.text
                        }, [
                          vue.createVNode(_component_a_tooltip, {
                            class: vue.normalizeClass([
                              "config",
                              {
                                "switch-config": config.type === "switch",
                                "config-inactive": isConfigInactive(section, configKey)
                              }
                            ]),
                            placement: "topRight",
                            zIndex: 9999,
                            title: getConfigTips(configKey, config, section)
                          }, {
                            default: vue.withCtx(() => [
                              vue.createElementVNode("div", _hoisted_10$5, [
                                vue.createTextVNode(vue.toDisplayString(config.text) + " ", 1),
                                getConfigAssistKind(section, configKey) ? (vue.openBlock(), vue.createElementBlock("span", {
                                  key: 0,
                                  class: vue.normalizeClass(["assist-tag", getConfigAssistKind(section, configKey)])
                                }, vue.toDisplayString(getConfigAssistKind(section, configKey) === "video" ? "视频" : "答题"), 3)) : vue.createCommentVNode("", true)
                              ]),
                              vue.createElementVNode("div", _hoisted_11$5, [
                                config.type === "slider" ? (vue.openBlock(), vue.createBlock(_component_a_slider, {
                                  key: 0,
                                  value: config.value,
                                  "onUpdate:value": ($event) => config.value = $event,
                                  "tip-formatter": formatter
                                }, null, 8, ["value", "onUpdate:value"])) : config.type === "input-number" ? (vue.openBlock(), vue.createBlock(_component_a_input_number, {
                                  key: 1,
                                  precision: 0,
                                  value: config.value,
                                  "onUpdate:value": ($event) => config.value = $event,
                                  min: config.min,
                                  max: config.max
                                }, null, 8, ["value", "onUpdate:value", "min", "max"])) : config.type === "switch" ? (vue.openBlock(), vue.createBlock(_component_a_switch, {
                                  key: 2,
                                  size: "small",
                                  checked: config.value,
                                  onChange: (checked) => handleSwitchChange(configKey, config, checked)
                                }, null, 8, ["checked", "onChange"])) : config.type === "input" ? (vue.openBlock(), vue.createBlock(_component_a_input, {
                                  key: 3,
                                  value: config.value,
                                  "onUpdate:value": ($event) => config.value = $event,
                                  valueModifiers: { lazy: true, trim: true },
                                  placeholder: config.placeholder
                                }, null, 8, ["value", "onUpdate:value", "placeholder"])) : config.type === "select" ? (vue.openBlock(), vue.createBlock(_component_a_select, {
                                  key: 4,
                                  style: { "width": "120px" },
                                  ref_for: true,
                                  ref: "select",
                                  value: config.value,
                                  "onUpdate:value": ($event) => config.value = $event,
                                  options: getSelectOptions(configKey, config)
                                }, null, 8, ["value", "onUpdate:value", "options"])) : (vue.openBlock(), vue.createElementBlock("span", _hoisted_12$5, vue.toDisplayString(config.value), 1))
                              ]),
                              config.type === "action" ? (vue.openBlock(), vue.createElementBlock("button", {
                                key: 6,
                                type: "button",
                                class: "buy-btn",
                                onClick: () => config.action && config.action()
                              }, vue.toDisplayString(config.actionText || "编辑"), 8, ["onClick"])) : vue.createCommentVNode("", true)
                            ]),
                            _: 2
                          }, 1032, ["class", "title"])
                        ]);
                      }), 128))
                    ])
                  ]),
                  _: 2
                }, 1024);
              }), 128))
            ]),
            _: 1
          }, 8, ["activeKey"])
        ], 32);
      };
    }
  });
  const STORAGE_KEY$3 = "answerRecords";
  const MAX_RECORDS = 200;
  const normalizeText$1 = (value = "") => String(value).replace(/\s+/g, " ").trim();
  const normalizeOptions = (options = []) => [...Array.isArray(options) ? options : []].map((item) => normalizeText$1(item)).filter(Boolean).sort();
  const formatRequestTime = (timestamp) => {
    const date = new Date(timestamp);
    const pad3 = (value) => String(value).padStart(2, "0");
    return `${date.getFullYear()}-${pad3(date.getMonth() + 1)}-${pad3(date.getDate())} ${pad3(date.getHours())}:${pad3(date.getMinutes())}:${pad3(date.getSeconds())}`;
  };
  const createAnswerRecordCacheKey = (question) => JSON.stringify({
    title: normalizeText$1(question == null ? void 0 : question.title),
    type: normalizeText$1(question == null ? void 0 : question.type),
    optionsText: normalizeOptions(question == null ? void 0 : question.optionsText)
  });
  const loadRecords$1 = () => {
    try {
      const records = JSON.parse(_GM_getValue(STORAGE_KEY$3) || "[]");
      return Array.isArray(records) ? records : [];
    } catch (error) {
      console.log("load answer records error:", error);
      return [];
    }
  };
  const useAnswerRecordStore = pinia.defineStore("answerRecord", {
    state: () => ({
      records: loadRecords$1()
    }),
    getters: {
      displayRecords: (state) => state.records
    },
    actions: {
      persistRecords() {
        _GM_setValue(STORAGE_KEY$3, JSON.stringify(this.records));
      },
      insertRecord({ question, answer, token, source }) {
        const timestamp = Date.now();
        const record = {
          cacheKey: createAnswerRecordCacheKey(question),
          token: token || "",
          title: (question == null ? void 0 : question.title) || "",
          requestTime: formatRequestTime(timestamp),
          timestamp,
          answer: Array.isArray(answer) ? answer : [],
          type: (question == null ? void 0 : question.type) || "",
          optionsText: Array.isArray(question == null ? void 0 : question.optionsText) ? question.optionsText : [],
          workType: (question == null ? void 0 : question.workType) || "",
          refer: (question == null ? void 0 : question.refer) || "",
          source: source || "accurate"
        };
        this.records.unshift(record);
        this.records = this.records.slice(0, MAX_RECORDS);
        this.persistRecords();
        return record;
      },
      clearRecords() {
        this.records = [];
        this.persistRecords();
      }
    }
  });
  // ═══════════════════════════════════════════════════════════════════════════
  //  自定义题库 / 自定义 AI（本地配置，不依赖作者后端密钥）
  // ═══════════════════════════════════════════════════════════════════════════
  const CUSTOM_BANKS_KEY = "customQuestionBanks";
  const CUSTOM_AI_KEY = "customAIProviders";
  const CUSTOM_AI_ACTIVE_KEY = "customAIActiveProvider";
  const CUSTOM_AI_MODEL_KEY = "customAIActiveModel";
  const CUSTOM_BANK_TIMEOUT = 15000;
  const CUSTOM_AI_TIMEOUT = 60000;
  const BUILTIN_BANKS_KEY = "customBuiltinBankSettings";

  const readJsonSetting = (key, fallback) => {
    try {
      const raw = _GM_getValue(key, "");
      if (!raw) return fallback;
      const value = JSON.parse(raw);
      return value;
    } catch (error) {
      return fallback;
    }
  };
  const writeJsonSetting = (key, value) => {
    try { _GM_setValue(key, JSON.stringify(value)); } catch (error) {
      console.warn("[SkyClass] 保存配置失败", key, error);
    }
  };

  const getBuiltinBankSettings = () => {
    const value = readJsonSetting(BUILTIN_BANKS_KEY, {});
    return {
      icodefEnabled: value.icodefEnabled !== false,
      n1Enabled: value.n1Enabled !== false,
      n1ApiKey: String(value.n1ApiKey || ""),
      dxsEnabled: value.dxsEnabled !== false,
      dxsCookie: String(value.dxsCookie || "")
    };
  };
  const saveBuiltinBankSettings = (patch) => {
    const next = { ...getBuiltinBankSettings(), ...patch };
    writeJsonSetting(BUILTIN_BANKS_KEY, next);
    return next;
  };

  const getCustomQuestionBanks = () => {
    const list = readJsonSetting(CUSTOM_BANKS_KEY, []);
    return Array.isArray(list) ? list.filter((bank) => bank && typeof bank.url === "string" && bank.url.trim()) : [];
  };
  const saveCustomQuestionBanks = (list) => {
    writeJsonSetting(CUSTOM_BANKS_KEY, Array.isArray(list) ? list : []);
  };
  const getCustomAIProviders = () => {
    const list = readJsonSetting(CUSTOM_AI_KEY, []);
    return Array.isArray(list) ? list.filter((provider) => provider && typeof provider.endpoint === "string" && provider.endpoint.trim()).map((provider) => ({
      ...provider,
      models: Array.isArray(provider.models) ? provider.models.map(String).filter(Boolean) : (provider.model ? [String(provider.model)] : [])
    })) : [];
  };
  const saveCustomAIProviders = (list) => {
    writeJsonSetting(CUSTOM_AI_KEY, Array.isArray(list) ? list : []);
  };
  const getCustomAIActive = () => {
    const providers = getCustomAIProviders();
    const active = _GM_getValue(CUSTOM_AI_ACTIVE_KEY, "");
    return providers.find((provider) => provider.id === active) || providers[0] || null;
  };
  const setCustomAIActive = (id) => {
    try { _GM_setValue(CUSTOM_AI_ACTIVE_KEY, String(id || "")); } catch (error) { /* ignore */ }
  };
  const getCustomAIActiveModel = (provider = getCustomAIActive()) => {
    if (!provider) return "";
    const models = Array.isArray(provider.models) ? provider.models.map(String).filter(Boolean) : [];
    const saved = String(_GM_getValue(CUSTOM_AI_MODEL_KEY, "") || "");
    if (saved && models.includes(saved)) return saved;
    if (provider.model && models.includes(String(provider.model))) return String(provider.model);
    return models[0] || "";
  };
  const setCustomAIActiveModel = (model) => {
    try { _GM_setValue(CUSTOM_AI_MODEL_KEY, String(model || "")); } catch (error) { /* ignore */ }
  };
  const customId = () => "p_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);

  const customNormalizeEndpoint = (endpoint) => {
    let value = String(endpoint || "").trim().replace(/\/+$/, "");
    if (!value) return "";
    if (/\/chat\/completions$/i.test(value) || /\/completions$/i.test(value)) return value;
    if (/\/v1(\/|$)/i.test(value)) return value + "/chat/completions";
    return value + "/v1/chat/completions";
  };
  const customApplyTemplate = (template, values) => String(template || "").replace(/\{\{(\w+)\}\}/g, (whole, key) => {
    return values[key] == null ? "" : (typeof values[key] === "object" ? JSON.stringify(values[key]) : String(values[key]));
  });
  const customEscapeJsonString = (value) => JSON.stringify(String(value == null ? "" : value)).slice(1, -1);
  const customRenderJsonTemplate = (template, values) => {
    const source = String(template || "");
    let output = "", last = 0, inString = false;
    const pattern = /\{\{(\w+)\}\}/g;
    let match;
    while ((match = pattern.exec(source))) {
      const chunk = source.slice(last, match.index);
      for (let index = 0; index < chunk.length; index++) {
        const char = chunk[index];
        if (char === "\\") { index++; continue; }
        if (char === '"') inString = !inString;
      }
      output += chunk;
      const value = values[match[1]];
      const objectValue = value != null && typeof value === "object";
      if (inString) {
        const text = value == null ? "" : (objectValue ? JSON.stringify(value) : String(value));
        output += customEscapeJsonString(text);
      } else {
        output += value == null ? "null" : (objectValue ? JSON.stringify(value) : JSON.stringify(String(value)));
      }
      last = match.index + match[0].length;
    }
    return output + source.slice(last);
  };
  const customBuildHeaders = (provider, values) => {
    const headers = { "Content-Type": "application/json" };
    const template = String(provider.headers || "").trim();
    if (template) {
      try {
        const parsed = JSON.parse(customApplyTemplate(template, values));
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) Object.assign(headers, parsed);
      } catch (error) {
        console.warn("[SkyClass] 自定义请求头不是合法 JSON，已忽略", error);
      }
    }
    if (provider.apiKey) {
      const header = String(provider.apiKeyHeader || "Authorization").trim() || "Authorization";
      const prefix = provider.apiKeyPrefix == null ? "Bearer " : String(provider.apiKeyPrefix);
      headers[header] = prefix + String(provider.apiKey);
    }
    return headers;
  };

  const customParseAnswerPayload = (raw, source) => {
    if (raw == null) return null;
    if (typeof raw === "string") {
      const text = raw.trim();
      return text ? { code: 1, msg: "", answer: [text], remainCount: null, source } : null;
    }
    if (Array.isArray(raw)) {
      const answers = raw.map((item) => typeof item === "string" ? item : item && (item.answer || item.content || item.value)).filter(Boolean).map(String);
      return answers.length ? { code: 1, msg: "", answer: answers, remainCount: null, source } : null;
    }
    if (typeof raw !== "object") return null;
    const data = raw.data && typeof raw.data === "object" ? raw.data : raw;
    let answers = data.answer ?? data.answers ?? data.result ?? data.data ?? raw.answer;
    if (answers && typeof answers === "object" && !Array.isArray(answers)) {
      answers = answers.answer ?? answers.answers ?? answers.result ?? answers.content;
    }
    if (typeof answers === "string") {
      const text = answers.trim();
      if (!text || /^(?:暂无答案|无答案|未找到|抱歉无答案)$/.test(text)) return null;
      return { code: 1, msg: "", answer: [text], remainCount: null, source };
    }
    if (!Array.isArray(answers) || !answers.length) return null;
    const list = answers.map((item) => typeof item === "string" ? item : item && (item.answer || item.content || item.value || item.text)).filter(Boolean).map(String);
    return list.length ? { code: 1, msg: "", answer: list, remainCount: null, source } : null;
  };

  const customQuestionValues = (question) => {
    const typeMap = { "0": "单选题", "1": "多选题", "2": "填空题", "3": "判断题", "4": "简答题", "5": "名词解释", "6": "论述题", "7": "计算题", 单选题: "单选题", 多选题: "多选题", 填空题: "填空题", 判断题: "判断题" };
    const title = String(question && question.title || "");
    return {
      question: title,
      title,
      index: String(question && question.index != null ? question.index : ""),
      questionId: String(question && question.id != null ? question.id : ""),
      options: JSON.stringify(Array.isArray(question && question.optionsText) ? question.optionsText : []),
      type: String(question && question.type || ""),
      typeText: typeMap[String(question && question.type || "")] || String(question && question.type || ""),
      token: "",
      refer: String(question && question.refer || ""),
      url: String(location.href)
    };
  };

  const queryCustomQuestionBank = (bank, question, values) => new Promise((resolve) => {
    let finished = false;
    const finish = (result) => {
      if (finished) return;
      finished = true;
      resolve(result);
    };
    let url = customApplyTemplate(bank.url, values);
    const method = String(bank.method || "POST").toUpperCase();
    const headers = customBuildHeaders(bank, values);
    let data;
    if (method !== "GET" && method !== "HEAD") {
      const template = String(bank.body || "").trim() || '{"question":"{{question}}","options":{{options}},"type":"{{typeText}}"}';
      data = customRenderJsonTemplate(template, values);
    }
    if (method === "GET" || method === "HEAD") {
      try {
        const target = new URL(url, location.href);
        const valuesForQuery = { question: values.question, options: values.options, type: values.type, typeText: values.typeText, token: values.token, index: values.index, questionId: values.questionId };
        for (const key of ["question", "options", "type", "typeText", "token", "index", "questionId"]) {
          if (!target.searchParams.has(key)) target.searchParams.set(key, valuesForQuery[key]);
        }
        url = target.href;
      } catch (error) { /* keep original */ }
    }
    const request = {
      method, url, headers, timeout: Math.max(1000, Number(bank.timeout) || CUSTOM_BANK_TIMEOUT),
      onload: (response) => {
        if (response.status < 200 || response.status >= 300) return finish(null);
        let raw;
        try { raw = JSON.parse(response.responseText); } catch (error) { return finish(null); }
        const parsed = customParseAnswerPayload(raw, bank.name || bank.url);
        if (parsed) {
          const payload = raw && raw.data && typeof raw.data === "object" ? raw.data : raw;
          parsed.questionTitle = String(payload && (payload.question || payload.title || payload.questionTitle || payload.stem) || "");
        }
        finish(parsed);
      },
      onerror: () => finish(null),
      ontimeout: () => finish(null)
    };
    if (data != null) request.data = data;
    try { _GM_xmlhttpRequest(request); } catch (error) { finish(null); }
  });

  const requestBankJson = (request) => new Promise((resolve) => {
    let done = false;
    const finish = (value) => { if (!done) { done = true; resolve(value); } };
    try {
      _GM_xmlhttpRequest({
        ...request,
        onload: (response) => {
          if (response.status < 200 || response.status >= 300) return finish(null);
          try { finish(JSON.parse(response.responseText)); } catch (error) { finish(null); }
        },
        onerror: () => finish(null),
        ontimeout: () => finish(null),
        onabort: () => finish(null)
      });
    } catch (error) { finish(null); }
  });

  const parseN1Payload = (raw) => {
    if (!raw || (raw.code !== 1 && raw.code != 400)) return null;
    let data = raw.data;
    if (Array.isArray(data) && data.length) {
      if (typeof data[0] === "string") data = data;
      else if (data[0] && data[0].answer) data = data[0].answer;
      else if (data[0] && data[0].question && data[0].question !== "抱歉无答案") data = data[0].question;
      else data = null;
    } else if (data && typeof data === "object" && !Array.isArray(data)) data = data.answer || null;
    if (Array.isArray(data)) data = data.join("#");
    const text = String(data || "").trim();
    if (!text || text === "抱歉无答案" || text.includes("无答案")) return null;
    const questionTitle = raw && raw.data && !Array.isArray(raw.data) ? raw.data.question || raw.data.title || raw.data.questionTitle || "" : "";
    return { code: 1, msg: "", answer: [text], remainCount: null, source: "N1搜题", questionTitle: String(questionTitle || "") };
  };

  const queryN1Bank = async (question, settings) => {
    const apiKey = String(settings.n1ApiKey || "").trim();
    if (!settings.n1Enabled || !apiKey) return null;
    const types = { "0": "单选题", "1": "多选题", "2": "填空题", "3": "判断题", "4": "简答题" };
    const form = new URLSearchParams();
    form.set("question", String(question && question.title || ""));
    form.set("key", apiKey);
    form.set("type", types[String(question && question.type || "")] || "单选题");
    if (Array.isArray(question && question.optionsText) && question.optionsText.length) form.set("options", JSON.stringify(question.optionsText));
    const servers = ["https://soti.ucuc.net/api/search.php", "https://tk.n1t.cn/api/search.php", "http://tk.n1t.cn/api/search.php"];
    for (const url of servers) {
      const raw = await requestBankJson({ method: "POST", url, headers: { "Content-Type": "application/x-www-form-urlencoded" }, data: form.toString(), timeout: CUSTOM_BANK_TIMEOUT });
      const parsed = parseN1Payload(raw);
      if (parsed) return parsed;
    }
    return null;
  };

  const queryIcodefBank = async (question, settings) => {
    if (!settings.icodefEnabled) return null;
    const typeMap = { "0": "0", "1": "1", "2": "2", "3": "3" };
    const type = typeMap[String(question && question.type || "")];
    if (type == null) return null;
    const body = new URLSearchParams({ question: String(question && question.title || ""), type }).toString();
    const raw = await requestBankJson({
      method: "POST", url: "https://cx.icodef.com/wyn-nb?v=4",
      headers: { "Content-Type": "application/x-www-form-urlencoded" }, data: body, timeout: 8000
    });
    let answer = null;
    if (raw && typeof raw.data === "string" && raw.data.trim()) answer = raw.data.trim();
    else if (raw && typeof raw.answer === "string" && raw.answer.trim()) answer = raw.answer.trim();
    else if (raw && Array.isArray(raw.result) && raw.result.length) answer = raw.result;
    else if (Array.isArray(raw) && raw.length) answer = raw;
    const parsed = customParseAnswerPayload(answer, "icodef.com");
    if (parsed) parsed.questionTitle = String(raw && (raw.question || raw.title || raw.questionTitle || raw.data && raw.data.question) || "");
    return parsed;
  };

  const queryDxsBank = async (question, settings) => {
    const cookie = String(settings.dxsCookie || "").trim();
    if (!settings.dxsEnabled || !cookie || typeof FormData === "undefined") return null;
    const base = { appId: "collegepcpi", vcname: "1.16.6", os: navigator.platform || "win", t: Date.now(), vc: 1166 };
    const types = { "0": "1", "1": "2", "3": "3", "2": "4", "4": "5" };
    const form = new FormData();
    const fields = { ...base, questionText: String(question && question.title || ""), options: JSON.stringify(Array.isArray(question && question.optionsText) ? question.optionsText : []), questionType: types[String(question && question.type || "")] || "1", questionFrom: "chaoxing", historyResult: "", question: String(question && question.title || "") };
    Object.entries(fields).forEach(([key, value]) => form.append(key, String(value)));
    const headers = { Cookie: cookie, Accept: "application/json, text/plain, */*", Origin: "https://www.daxuesoutijiang.com", Referer: "https://www.daxuesoutijiang.com/", "X-Requested-With": "XMLHttpRequest" };
    const request = async (url, data) => {
      const response = await new Promise((resolve) => {
        let settled = false;
        const finish = (value) => { if (!settled) { settled = true; resolve(value); } };
        try {
          _GM_xmlhttpRequest({ method: "POST", url, headers, data, timeout: CUSTOM_BANK_TIMEOUT,
            onload: (xhr) => {
              try {
                const raw = JSON.parse(xhr.responseText);
                if (raw.errNo !== 0 || !raw.data) return finish(null);
                finish(raw.data);
              } catch (error) { finish(null); }
            }, onerror: () => finish(null), ontimeout: () => finish(null), onabort: () => finish(null) });
        } catch (error) { finish(null); }
      });
      if (!response) return null;
      const answer = response.option || response.answer || (() => {
        try { const history = JSON.parse(response.historyResult || "[]"); return history[0] && (history[0].fullAnswer || history[0].answer); } catch (error) { return ""; }
      })();
      const parsed = customParseAnswerPayload(answer, "大学搜题酱");
      if (parsed) parsed.questionTitle = String(response.question || response.title || response.questionText || "");
      return parsed;
    };
    const solved = await request("https://www.daxuesoutijiang.com/dxai/submit/exercise/solve", form);
    if (solved) return solved;
    const textForm = new FormData();
    Object.entries({ ...base, questionText: String(question && question.title || ""), questionFrom: "chaoxing" }).forEach(([key, value]) => textForm.append(key, String(value)));
    return request("https://www.daxuesoutijiang.com/dxtools/pc/wholesearch", textForm);
  };

  const choiceLabels = (question, result) => {
    const type = String(question && question.type || "0");
    if (type !== "0" && type !== "1") return true;
    const options = Array.isArray(question && question.optionsText) ? question.optionsText.map((item) => String(item == null ? "" : item).trim()).filter(Boolean) : [];
    if (!options.length) return false;
    const helper = getCustomQuestionMatcher();
    const answers = Array.isArray(question && question.answer) ? question.answer : Array.isArray(result && result.answer) ? result.answer : [];
    return answers.length > 0 && answers.every((answer) => {
      const matched = helper.findMatchedOptionIndexes(String(answer == null ? "" : answer), options);
      return type === "0" ? matched.length === 1 : matched.length > 0;
    });
  };
  const getCustomQuestionMatcher = () => {
    const helper = new BasicQuestionHandler();
    helper.removeHtml = (value) => String(value == null ? "" : value).replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    return helper;
  };
  const queryBuiltinQuestionBanks = async (question, answerCheck) => {
    const settings = getBuiltinBankSettings();
    const chain = [
      () => queryIcodefBank(question, settings),
      () => queryN1Bank(question, settings),
      () => queryDxsBank(question, settings)
    ];
    for (const query of chain) {
      let result = null;
      try { result = await query(); } catch (error) { console.warn("[SkyClass] 内置题库请求异常，继续下一个", error); }
      if (result && result.answer && result.answer.length) {
        if (!answerCheck || answerCheck(question, result)) return result;
        console.warn("[SkyClass] 题库答案未通过校验，继续下一个题库");
      }
    }
    return null;
  };

  const queryAllCustomBanks = async (question, answerCheck) => {
    const banks = getCustomQuestionBanks().filter((bank) => bank.enabled !== false);
    const builtin = getBuiltinBankSettings();
    const hasBuiltin = builtin.icodefEnabled || (builtin.n1Enabled && builtin.n1ApiKey.trim()) || (builtin.dxsEnabled && builtin.dxsCookie.trim());
    if (hasBuiltin) {
      const result = await queryBuiltinQuestionBanks(question, answerCheck);
      if (result) return result;
    }
    if (!banks.length) return null;
    const values = { ...customQuestionValues(question), options: Array.isArray(question && question.optionsText) ? question.optionsText.slice() : [] };
    for (const bank of banks) {
      const result = await queryCustomQuestionBank(bank, question, values);
      if (result && result.answer.length) {
        if (!answerCheck || answerCheck(question, result)) return result;
        console.warn("[SkyClass] 自定义题库答案未通过校验，继续下一个题库");
      }
    }
    return null;
  };

  const customAIAnswerText = (raw) => {
    if (!raw || typeof raw !== "object") return "";
    const choices = raw.choices;
    if (Array.isArray(choices) && choices.length) {
      const message = choices[0] && (choices[0].message || choices[0].delta);
      if (message) {
        if (typeof message.content === "string") return message.content;
        if (Array.isArray(message.content)) return message.content.map((part) => typeof part === "string" ? part : part && part.text || "").join("");
      }
      if (typeof choices[0].text === "string") return choices[0].text;
    }
    const candidates = [raw.output_text, raw.response, raw.answer, raw.content, raw.result, raw.data];
    for (const candidate of candidates) {
      if (typeof candidate === "string") return candidate;
      if (candidate && typeof candidate === "object") {
        const nested = customAIAnswerText(candidate);
        if (nested) return nested;
      }
    }
    return "";
  };

  const parseCustomAIAnswer = (text, question) => {
    let answer = String(text || "").trim();
    if (!answer) return null;
    answer = answer.replace(/^```(?:json)?\s*/i, "").replace(/```$/i, "").trim();
    const type = String(question && question.type || "");
    const options = Array.isArray(question && question.optionsText) ? question.optionsText : [];
    let values;
    try {
      const parsed = JSON.parse(answer);
      if (Array.isArray(parsed)) values = parsed.map(String);
      else if (parsed && typeof parsed === "object" && Array.isArray(parsed.answer)) values = parsed.answer.map(String);
      else if (parsed && typeof parsed === "object" && typeof parsed.answer === "string") values = [parsed.answer];
    } catch (error) { /* plain text */ }
    if (!values) {
      const match = answer.match(/答案\s*[:：]\s*([^\n]+)/);
      if (match) answer = match[1].trim();
      if (type === "0" || type === "1") {
        const letters = answer.match(/[A-H]/gi);
        if (letters && letters.length) values = [letters.map((letter) => letter.toUpperCase()).join("")];
      }
      if (!values) values = answer.split(/\s*\|\s*|\s*#\s*|\n+/).map((item) => item.trim()).filter(Boolean);
    }
    if (!values || !values.length) return null;
    if ((type === "0" || type === "1") && options.length) {
      if (values.length === 1) {
        const exact = options.map((option) => String(option).trim()).indexOf(String(values[0]).trim());
        if (exact >= 0) return [options[exact]];
      }
      const normalizedOptions = options.map((option) => String(option).replace(/^[A-H][.、．:：\s]*/i, "").replace(/\s+/g, "").toUpperCase());
      const resolved = [];
      for (const value of values) {
        const compact = String(value).replace(/^[A-H][.、．:：\s]*/i, "").replace(/\s+/g, "").toUpperCase();
        const letter = String(value).trim().toUpperCase();
        if (/^[A-H]+$/.test(letter)) {
          for (const ch of letter) {
            const index = ch.charCodeAt(0) - 65;
            if (index >= 0 && index < options.length) resolved.push(options[index]);
          }
        } else {
          const index = normalizedOptions.indexOf(compact);
          if (index >= 0) resolved.push(options[index]);
        }
      }
      if (resolved.length) return type === "0" ? [resolved[0]] : Array.from(new Set(resolved));
      return null;
    }
    if (type === "0" && options.length) return null;
    return type === "0" ? [values[0]] : values;
  };

  const queryCustomAI = async (question) => {
    const provider = getCustomAIActive();
    if (!provider) return null;
    const model = getCustomAIActiveModel(provider);
    if (!model) return null;
    const values = { ...customQuestionValues(question), options: Array.isArray(question && question.optionsText) ? question.optionsText.slice() : [] };
    const systemPrompt = "你是答题助手。只输出答案，不要解释。单选题只输出选项字母；多选题输出多个字母，用 | 分隔；填空题按空顺序输出 JSON 字符串数组；判断题输出“正确”或“错误”。";
    const defaultBody = JSON.stringify({
      model: "{{model}}",
      messages: [
        { role: "system", content: "{{system}}" },
        { role: "user", content: "{{userPrompt}}" }
      ],
      temperature: 0.1
    });
    const item = provider;
    const template = String(item.body || "").trim() || defaultBody;
    const userPrompt = "题目：" + values.question + "\n选项：" + JSON.stringify(values.options) + "\n题型：" + values.typeText + "\n请直接作答。";
    const data = customRenderJsonTemplate(template, { ...values, model, system: systemPrompt, userPrompt });
    const url = customNormalizeEndpoint(customApplyTemplate(item.endpoint, { ...values, model }));
    const result = await new Promise((resolve) => {
        let finished = false;
        const finish = (result) => {
          if (finished) return;
          finished = true;
          resolve(result);
        };
        try {
          _GM_xmlhttpRequest({
            method: "POST",
            url,
            headers: customBuildHeaders(item, { ...values, model }),
            data,
            timeout: Math.max(1000, Number(item.timeout) || CUSTOM_AI_TIMEOUT),
            onload: (response) => {
              if (response.status < 200 || response.status >= 300) return finish(null);
              let raw;
              try { raw = JSON.parse(response.responseText); } catch (error) { return finish(null); }
              const text = customAIAnswerText(raw);
              const answers = parseCustomAIAnswer(text, question);
              finish(answers && answers.length ? { code: 1, msg: "", answer: answers, remainCount: null, source: item.name || "AI" } : null);
            },
            onerror: () => finish(null),
            ontimeout: () => finish(null)
          });
        } catch (error) { finish(null); }
      });
    return result;
  };

  const getConfiguredBankCount = () => {
    const settings = getBuiltinBankSettings();
    return getCustomQuestionBanks().filter((bank) => bank.enabled !== false).length
      + Number(settings.icodefEnabled) + Number(settings.n1Enabled && !!settings.n1ApiKey.trim()) + Number(settings.dxsEnabled && !!settings.dxsCookie.trim());
  };
  const getConfiguredAICount = () => getCustomAIProviders().length;
  const hasCustomAnswerProvider = () => getConfiguredBankCount() > 0 || getConfiguredAICount() > 0 || _GM_getValue(BUILTIN_BANKS_KEY, null) !== null;
  const customAnswerModeAllowsBank = () => {
    const mode = useSettingStore().config.basicConfig.answerMode.value;
    return mode !== "ai";
  };
  const customAnswerModeAllowsAI = () => {
    const mode = useSettingStore().config.basicConfig.answerMode.value;
    return mode !== "questionBank";
  };

  const customOpenConfigModal = (title, bodyHtml, onMount) => {
    const overlay = document.createElement("div");
    overlay.style.cssText = "position:fixed;inset:0;z-index:100020;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;";
    overlay.innerHTML = '<div style="width:min(720px,94vw);max-height:88vh;overflow:auto;background:#fff;color:#333;border-radius:12px;padding:18px;box-shadow:0 20px 60px rgba(0,0,0,.3);font:13px/1.6 -apple-system,BlinkMacSystemFont,Segoe UI,PingFang SC,Microsoft YaHei,sans-serif;">'
      + '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">'
      + '<b style="font-size:16px;">' + title + '</b>'
      + '<button type="button" data-close="1" style="border:0;background:transparent;font-size:22px;line-height:1;cursor:pointer;color:#888;">×</button>'
      + '</div><div data-custom-modal-message="1" style="display:none;margin-bottom:8px;padding:6px 8px;border-radius:6px;background:#fff2f0;color:#cf1322;font-size:12px;"></div>' + bodyHtml + '</div>';
    document.body.appendChild(overlay);
    const notify = (message) => {
      const node = overlay.querySelector('[data-custom-modal-message="1"]');
      if (!node) return;
      node.textContent = message;
      node.style.display = message ? "block" : "none";
    };
    const close = () => overlay.remove();
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay || event.target.closest('[data-close="1"]')) close();
    });
    if (typeof onMount === "function") onMount(overlay, close, notify);
    return overlay;
  };

  const customInputStyle = "width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid #d9d9d9;border-radius:6px;font:12px/1.5 inherit;background:#fff;color:#333;";
  const customLabel = (text, hint) => '<label style="display:block;margin:10px 0 4px;font-weight:600;">' + text + (hint ? ' <span style="font-weight:400;color:#999;">' + hint + '</span>' : '') + '</label>';
  const customEscapeHtml = (value) => String(value == null ? "" : value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const customNormalizeModelsEndpoint = (endpoint) => {
    let value = String(endpoint || "").trim().replace(/\/+$/, "");
    if (/\/models$/i.test(value)) return value;
    if (/\/chat\/completions$/i.test(value)) return value.replace(/\/chat\/completions$/i, "/models");
    if (/\/v1$/i.test(value)) return value + "/models";
    return value + "/v1/models";
  };
  const parseCustomModelList = (raw) => {
    const list = Array.isArray(raw) ? raw : raw && (raw.data || raw.models || raw.result);
    if (!Array.isArray(list)) return [];
    return list.map((item) => typeof item === "string" ? item : item && (item.id || item.name || item.model)).filter(Boolean).map(String);
  };
  const requestCustomModelList = (provider, callback) => {
    const endpoint = customNormalizeModelsEndpoint(provider.endpoint);
    _GM_xmlhttpRequest({ method: "GET", url: endpoint, headers: customBuildHeaders(provider, {}), timeout: 20000,
      onload: (response) => {
        if (response.status < 200 || response.status >= 300) return callback(new Error("HTTP " + response.status));
        try {
          const models = parseCustomModelList(JSON.parse(response.responseText));
          callback(models.length ? null : new Error("响应中没有模型列表"), models);
        } catch (error) { callback(new Error("响应不是合法 JSON")); }
      }, onerror: () => callback(new Error("网络请求失败")), ontimeout: () => callback(new Error("请求超时"))
    });
  };
  const testCustomAIProvider = (provider, callback) => {
    const model = String(provider.model || (provider.models && provider.models[0]) || "").trim();
    if (!model) return callback(new Error("请先填写模型名称"));
    _GM_xmlhttpRequest({
      method: "POST", url: customNormalizeEndpoint(provider.endpoint), headers: customBuildHeaders(provider, {}),
      data: JSON.stringify({ model, messages: [{ role: "user", content: "Reply with OK" }], max_tokens: 8, temperature: 0 }), timeout: 30000,
      onload: (response) => {
        if (response.status < 200 || response.status >= 300) return callback(new Error("HTTP " + response.status));
        try { callback(customAIAnswerText(JSON.parse(response.responseText)) ? null : new Error("响应中没有模型文本")); }
        catch (error) { callback(new Error("响应不是合法 JSON")); }
      }, onerror: () => callback(new Error("网络请求失败")), ontimeout: () => callback(new Error("请求超时"))
    });
  };

  const buildDxsSignedForm = (extra = {}) => {
    const params = { ...extra, appId: "collegepcpi", vcname: "1.16.6", os: navigator.platform || "win", ftime: Math.floor(Date.now() / 1000) };
    const keys = Object.keys(params).sort((a, b) => new Intl.Collator().compare(a, b));
    params.fkey = md5(keys.map((key) => String(params[key])).join("") + "MI#!01LVXHG2de!A");
    return new URLSearchParams(Object.entries(params).map(([key, value]) => [key, String(value)])).toString();
  };

  const startDxsQrLogin = (overlay, notify) => {
    const button = overlay.querySelector("#abc-dxs-login");
    const status = overlay.querySelector("#abc-dxs-status");
    const image = overlay.querySelector("#abc-dxs-qr");
    const qrArea = overlay.querySelector("#abc-dxs-qr-area");
    if (!button || !status || !image || !qrArea) return;
    button.disabled = true;
    button.textContent = "正在获取二维码…";
    const send = (url, data, onload) => {
      try {
        _GM_xmlhttpRequest({ method: "POST", url, headers: { "Content-Type": "application/x-www-form-urlencoded" }, data, timeout: 12000,
          onload, onerror: () => { status.textContent = "网络请求失败，请稍后重试"; button.disabled = false; button.textContent = "重新扫码登录"; },
          ontimeout: () => { status.textContent = "请求超时，请稍后重试"; button.disabled = false; button.textContent = "重新扫码登录"; } });
      } catch (error) { status.textContent = "请求无法发送：" + (error.message || "未知错误"); button.disabled = false; button.textContent = "重新扫码登录"; }
    };
    send("https://passport.daxuesoutijiang.com/session/pc/qrlogingenid", buildDxsSignedForm(), (response) => {
      let uuid;
      try {
        const raw = JSON.parse(response.responseText);
        if (raw.errNo !== 0 || !raw.data || !raw.data.uuid) throw new Error(raw.errstr || "获取二维码失败");
        uuid = raw.data.uuid;
      } catch (error) {
        status.textContent = error.message || "二维码响应解析失败";
        button.disabled = false; button.textContent = "重新扫码登录"; return;
      }
      const qrData = "https://www.daxuesoutijiang.com/session/pc/qrlogin?uuid=" + encodeURIComponent(uuid);
      image.src = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" + encodeURIComponent(qrData);
      qrArea.style.display = "block";
      status.textContent = "请用大学搜题酱 APP 扫码";
      button.textContent = "等待扫码…";
      let attempts = 0;
      const poll = () => {
        if (attempts++ >= 60) { status.textContent = "二维码已超时，请重新扫码"; button.disabled = false; button.textContent = "重新扫码登录"; return; }
        send("https://passport.daxuesoutijiang.com/session/pc/qrlogin", buildDxsSignedForm({ uuid }), (result) => {
          let raw;
          try { raw = JSON.parse(result.responseText); } catch (error) { raw = null; }
          if (raw && raw.errNo === 0) {
            const cookies = String(result.responseHeaders || "").split(/\r?\n/).filter((line) => /^set-cookie:/i.test(line)).map((line) => line.split(":").slice(1).join(":").split(";")[0].trim()).filter(Boolean);
            if (cookies.length) {
              saveBuiltinBankSettings({ dxsCookie: cookies.join("; ") });
              status.textContent = "大学搜题酱登录成功，登录状态已保存在本脚本";
              button.textContent = "已登录（点击重新扫码）";
              notify("大学搜题酱登录状态已保存");
            } else {
              status.textContent = "扫码已确认，但响应未提供可保存的登录 Cookie；请检查账号登录状态";
              button.disabled = false; button.textContent = "重新扫码登录";
            }
            return;
          }
          if (raw && raw.errNo !== 860019) {
            status.textContent = raw.errstr || "登录失败（errNo=" + raw.errNo + ")";
            button.disabled = false; button.textContent = "重新扫码登录"; return;
          }
          status.textContent = "等待扫码…（" + attempts + "/60）";
          window.setTimeout(poll, 2000);
        });
      };
      window.setTimeout(poll, 2000);
    });
  };

  const importOriginalScriptSettings = () => {
    let oldStorage;
    try { oldStorage = (_unsafeWindow || window).localStorage; } catch (error) { return { importedBanks: 0, importedAI: 0, unavailable: true, found: false }; }
    if (!oldStorage) return { importedBanks: 0, importedAI: 0, unavailable: true, found: false };
    const old = (key) => { try { return oldStorage.getItem("cxaiSetting." + key); } catch (error) { return null; } };
    const knownKeys = ["icodefEnabled", "n1Enabled", "n1ApiKey", "bzmApiKey", "dxsEnabled", "dxsCookie", "customProviders", "apiKeys"];
    const found = knownKeys.some((key) => {
      const value = old(key);
      return value !== null && value !== "" && value !== "[]" && value !== "{}";
    });
    const current = getBuiltinBankSettings();
    const imported = {
      icodefEnabled: old("icodefEnabled") === null ? current.icodefEnabled : old("icodefEnabled") === "true",
      n1Enabled: old("n1Enabled") === null ? current.n1Enabled : old("n1Enabled") === "true",
      n1ApiKey: old("n1ApiKey") || old("bzmApiKey") || current.n1ApiKey,
      dxsEnabled: old("dxsEnabled") === null ? current.dxsEnabled : old("dxsEnabled") === "true",
      dxsCookie: old("dxsCookie") || current.dxsCookie
    };
    saveBuiltinBankSettings(imported);
    let oldProviders = [];
    try { oldProviders = JSON.parse(old("customProviders") || "[]"); } catch (error) { oldProviders = []; }
    let oldApiKeys = {};
    try { oldApiKeys = JSON.parse(old("apiKeys") || "{}"); } catch (error) { oldApiKeys = {}; }
    const providers = getCustomAIProviders();
    let importedAI = 0;
    let changedAI = false;
    if (Array.isArray(oldProviders)) {
      for (const oldProvider of oldProviders) {
        if (!oldProvider || !oldProvider.endpoint) continue;
        const models = Array.isArray(oldProvider.models) ? oldProvider.models.map(String).filter(Boolean) : [];
        const exists = providers.find((provider) => provider.endpoint === oldProvider.endpoint && provider.name === oldProvider.name);
        if (exists) {
          if (!exists.apiKey && (oldProvider.apiKey || oldApiKeys[oldProvider.id])) { exists.apiKey = String(oldProvider.apiKey || oldApiKeys[oldProvider.id]); changedAI = true; }
          if ((!exists.models || !exists.models.length) && models.length) { exists.models = models; exists.model = models[0]; changedAI = true; }
          continue;
        }
        providers.push({
          id: String(oldProvider.id || customId()), name: String(oldProvider.name || "导入的 AI"),
          endpoint: String(oldProvider.endpoint), apiKey: String(oldProvider.apiKey || oldApiKeys[oldProvider.id] || ""),
          model: models[0] || "", models, enabled: true
        });
        importedAI++;
        changedAI = true;
      }
    }
    if (changedAI) {
      saveCustomAIProviders(providers);
      const activeOldId = old("provider");
      const active = providers.find((provider) => provider.id === activeOldId) || providers.find((provider) => provider.name === (oldProviders.find((item) => item.id === activeOldId) || {}).name);
      if (active) {
        setCustomAIActive(active.id);
        const oldModel = old("model");
        setCustomAIActiveModel(oldModel && active.models && active.models.includes(oldModel) ? oldModel : active.models && active.models[0] || "");
      }
    }
    return { importedBanks: Number(!!imported.n1ApiKey) + Number(!!imported.dxsCookie), importedAI, found, unavailable: false };
  };

  // 原脚本和 SkyClass 同时安装时，自动把已有题库 Key、登录态和 AI 配置带入；不会覆盖 SkyClass 已填写的内容。
  try { importOriginalScriptSettings(); } catch (error) { console.warn("[SkyClass] 原脚本配置自动导入失败", error); }

  const openBuiltinBanksEditor = () => {
    const settings = getBuiltinBankSettings();
    const checkbox = (id, label, enabled) => '<label style="display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid #eee;"><input type="checkbox" id="' + id + '"' + (enabled ? ' checked' : '') + '> <span>' + label + '</span></label>';
    const body = '<div style="color:#666;margin-bottom:8px;">开关按你原脚本的用法独立控制；题库按 icodef → N1 → 大学搜题酱 顺序查找。</div>'
      + checkbox("abc-icodef-enabled", "icodef.com（无需 Key）", settings.icodefEnabled)
      + checkbox("abc-n1-enabled", "N1 搜题", settings.n1Enabled)
      + '<div id="abc-n1-config" style="padding:8px 0 10px 25px;' + (settings.n1Enabled ? '' : 'display:none;') + '"><label style="display:block;margin:0 0 4px;font-weight:600;">N1 API Key</label><input id="abc-n1-key" type="password" autocomplete="new-password" value="' + customEscapeHtml(settings.n1ApiKey) + '" style="' + customInputStyle + '" placeholder="粘贴 N1 API Key"><button type="button" id="abc-open-n1" style="margin-top:6px;padding:5px 9px;border:1px solid #1677ff;border-radius:6px;background:#fff;color:#1677ff;cursor:pointer;">获取 N1 Key</button></div>'
      + checkbox("abc-dxs-enabled", "大学搜题酱（需扫码登录）", settings.dxsEnabled)
      + '<div id="abc-dxs-config" style="margin:8px 0 8px 25px;' + (settings.dxsEnabled ? '' : 'display:none;') + '"><div style="padding:10px;border:1px solid #eee;border-radius:8px;"><div id="abc-dxs-status" style="font-size:12px;color:#666;margin-bottom:7px;">' + (settings.dxsCookie ? "已保存大学搜题酱登录状态" : "尚未登录大学搜题酱") + '</div><div id="abc-dxs-qr-area" style="display:none;text-align:center;margin:8px 0;"><img id="abc-dxs-qr" alt="大学搜题酱登录二维码" style="width:180px;height:180px;background:#fff;padding:4px;border-radius:6px;"></div><div style="display:flex;gap:8px;"><button type="button" id="abc-dxs-login" style="flex:1;padding:7px;border:0;border-radius:6px;background:#1677ff;color:#fff;cursor:pointer;">' + (settings.dxsCookie ? "重新扫码登录" : "扫码登录") + '</button><button type="button" id="abc-dxs-logout" style="padding:7px;border:1px solid #ddd;border-radius:6px;background:#fff;cursor:pointer;">退出登录</button></div></div></div>'
      + '<div style="font-size:11px;color:#999;margin-top:8px;">原脚本已有的 N1 Key、大学搜题酱登录状态会自动读取并保存到本脚本。</div>';
    customOpenConfigModal("题库设置", body, (overlay, close, notify) => {
      const saveInputs = () => saveBuiltinBankSettings({
        icodefEnabled: overlay.querySelector("#abc-icodef-enabled").checked,
        n1Enabled: overlay.querySelector("#abc-n1-enabled").checked,
        n1ApiKey: overlay.querySelector("#abc-n1-key").value,
        dxsEnabled: overlay.querySelector("#abc-dxs-enabled").checked
      });
      ["#abc-icodef-enabled", "#abc-n1-enabled", "#abc-dxs-enabled", "#abc-n1-key"].forEach((selector) => {
        const node = overlay.querySelector(selector);
        node.addEventListener("change", saveInputs);
        node.addEventListener("input", saveInputs);
      });
      overlay.querySelector("#abc-n1-enabled").addEventListener("change", (event) => { overlay.querySelector("#abc-n1-config").style.display = event.target.checked ? "" : "none"; });
      overlay.querySelector("#abc-dxs-enabled").addEventListener("change", (event) => { overlay.querySelector("#abc-dxs-config").style.display = event.target.checked ? "" : "none"; });
      overlay.querySelector("#abc-dxs-login").addEventListener("click", () => { saveInputs(); startDxsQrLogin(overlay, notify); });
      overlay.querySelector("#abc-open-n1").addEventListener("click", () => { window.open("https://tk.n1t.cn/user.php", "_blank", "noopener"); });
      overlay.querySelector("#abc-dxs-logout").addEventListener("click", () => {
        saveBuiltinBankSettings({ dxsCookie: "" });
        overlay.querySelector("#abc-dxs-status").textContent = "已退出大学搜题酱";
        overlay.querySelector("#abc-dxs-qr-area").style.display = "none";
      });
    });
  };

  const openCustomBanksEditor = () => {
    const banks = getCustomQuestionBanks();
    const listHtml = banks.length ? banks.map((bank, index) => '<div style="border:1px solid #eee;border-radius:8px;padding:10px;margin-bottom:8px;">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">'
      + '<b>' + customEscapeHtml(bank.name || ("题库 " + (index + 1))) + '</b>'
      + '<span><button type="button" data-action="up" data-index="' + index + '">↑</button> <button type="button" data-action="down" data-index="' + index + '">↓</button> <button type="button" data-action="delete" data-index="' + index + '" style="color:#e5484d;">删除</button></span>'
      + '</div>'
      + '<div style="color:#666;font-size:12px;word-break:break-all;">' + customEscapeHtml((bank.method || "POST") + " " + bank.url) + '</div>'
      + '</div>').join("") : '<div style="color:#999;padding:12px 0;">还没有自定义题库。</div>';
    const body = '<div style="color:#666;margin-bottom:8px;">按列表顺序查询，前一个无答案或无法匹配时继续下一个；全部未命中才按答题模式决定是否走 AI。</div>'
      + '<div id="abc-custom-bank-list">' + listHtml + '</div>'
      + '<div style="border-top:1px dashed #ddd;margin-top:12px;padding-top:6px;">'
      + customLabel("名称") + '<input id="abc-bank-name" style="' + customInputStyle + '" placeholder="例如：我的题库">'
      + customLabel("请求地址", "支持 {{question}} {{options}} {{typeText}} 占位符") + '<input id="abc-bank-url" style="' + customInputStyle + '" placeholder="https://example.com/api/search">'
      + customLabel("请求方式") + '<select id="abc-bank-method" style="' + customInputStyle + '"><option>POST</option><option>GET</option></select>'
      + customLabel("请求头 JSON", "可选；API Key 可写 Authorization") + '<textarea id="abc-bank-headers" rows="2" style="' + customInputStyle + '" placeholder=\'{"Content-Type":"application/json"}\'></textarea>'
      + customLabel("请求体模板", "仅 POST；支持 {{question}} {{options}} {{type}} {{typeText}} {{token}}") + '<textarea id="abc-bank-body" rows="4" style="' + customInputStyle + '" placeholder=\'{"question":"{{question}}","options":{{options}},"type":"{{typeText}}"}\'></textarea>'
      + '<button type="button" id="abc-bank-add" style="margin-top:10px;padding:7px 14px;border:0;border-radius:6px;background:#1677ff;color:#fff;cursor:pointer;">添加到列表</button>'
      + '</div>';
    customOpenConfigModal("自定义题库", body, (overlay, close, notify) => {
      const refresh = () => { close(); openCustomBanksEditor(); };
      overlay.querySelectorAll('[data-action]').forEach((button) => {
        button.addEventListener("click", () => {
          const index = Number(button.getAttribute("data-index"));
          const list = getCustomQuestionBanks();
          const action = button.getAttribute("data-action");
          if (action === "delete") list.splice(index, 1);
          if (action === "up" && index > 0) [list[index - 1], list[index]] = [list[index], list[index - 1]];
          if (action === "down" && index < list.length - 1) [list[index + 1], list[index]] = [list[index], list[index + 1]];
          saveCustomQuestionBanks(list);
          refresh();
        });
      });
      overlay.querySelector("#abc-bank-add").addEventListener("click", () => {
        const value = (id) => overlay.querySelector("#" + id).value.trim();
        const url = value("abc-bank-url");
        if (!url) { notify("请填写请求地址"); return; }
        const list = getCustomQuestionBanks();
        list.push({
          id: customId(),
          name: value("abc-bank-name") || ("题库 " + (list.length + 1)),
          url,
          method: value("abc-bank-method") || "POST",
          headers: value("abc-bank-headers"),
          body: value("abc-bank-body"),
          enabled: true
        });
        saveCustomQuestionBanks(list);
        refresh();
      });
    });
  };

  const openCustomAIEditor = () => {
    const providers = getCustomAIProviders();
    const active = getCustomAIActive();
    const activeId = active && active.id || "";
    const activeModel = getCustomAIActiveModel(active);
    const providerOptions = providers.length
      ? providers.map((provider) => '<option value="' + customEscapeHtml(provider.id) + '"' + (provider.id === activeId ? ' selected' : '') + '>' + customEscapeHtml(provider.name || provider.id) + '</option>').join("")
      : '<option value="">暂无接口，请先添加</option>';
    const modelOptions = active && active.models && active.models.length
      ? active.models.map((model) => '<option value="' + customEscapeHtml(model) + '"' + (model === activeModel ? ' selected' : '') + '>' + customEscapeHtml(model) + '</option>').join("")
      : '<option value="">暂无模型</option>';
    const listHtml = providers.length ? providers.map((provider, index) => '<div style="display:flex;align-items:center;gap:8px;border:1px solid #eee;border-radius:8px;padding:9px 10px;margin-bottom:7px;' + (provider.id === activeId ? 'background:#f0f7ff;border-color:#91caff;' : '') + '">' +
      '<div style="width:22px;text-align:center;color:#999;font-size:11px;">' + (index + 1) + '</div>' +
      '<div style="flex:1;min-width:0;"><div style="font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + customEscapeHtml(provider.name || ("AI " + (index + 1))) + '</div><div style="color:#888;font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + customEscapeHtml(provider.endpoint) + ' · ' + customEscapeHtml((provider.models || []).join(", ") || "未填模型") + '</div></div>' +
      '<button type="button" data-action="use" data-index="' + index + '">选择</button> <button type="button" data-action="edit" data-index="' + index + '">编辑</button> <button type="button" data-action="delete" data-index="' + index + '" style="color:#e5484d;">删除</button>' +
      '</div>').join("") : '<div style="color:#999;padding:8px 0;">还没有接口配置。</div>';
    const body = '<div style="color:#666;margin-bottom:10px;">先添加接口，再在上方选择当前接口和模型。答题时只使用当前选中的模型。</div>' +
      '<label style="display:block;margin:6px 0 4px;font-weight:600;">当前接口</label><select id="abc-ai-active-provider" style="' + customInputStyle + '">' + providerOptions + '</select>' +
      '<label style="display:block;margin:9px 0 4px;font-weight:600;">当前模型</label><select id="abc-ai-active-model" style="' + customInputStyle + '">' + modelOptions + '</select>' +
      '<div style="margin:12px 0 8px;border-top:1px solid #eee;padding-top:10px;font-weight:600;">已保存接口</div><div id="abc-custom-ai-list">' + listHtml + '</div>' +
      '<div style="border-top:1px dashed #ddd;margin-top:12px;padding-top:6px;">' +
      '<input type="hidden" id="abc-ai-edit-id" value="">' +
      customLabel("接口名称") + '<input id="abc-ai-name" style="' + customInputStyle + '" placeholder="例如：DeepSeek">' +
      customLabel("接口地址", "可填 /v1 或完整 /chat/completions 地址") + '<input id="abc-ai-endpoint" style="' + customInputStyle + '" placeholder="https://api.example.com/v1/chat/completions">' +
      customLabel("API Key") + '<input id="abc-ai-key" type="password" autocomplete="new-password" style="' + customInputStyle + '" placeholder="sk-...">' +
      customLabel("模型名称", "多个模型用逗号、空格或换行分隔") + '<div style="display:flex;gap:6px;"><input id="abc-ai-models" style="' + customInputStyle + '" placeholder="deepseek-chat, deepseek-reasoner"><button type="button" id="abc-ai-fetch-models" style="white-space:nowrap;">获取模型</button></div>' +
      '<div id="abc-ai-model-picker" style="display:flex;flex-wrap:wrap;gap:5px;margin-top:5px;"></div>' +
      '<div style="display:flex;gap:8px;margin-top:10px;"><button type="button" id="abc-ai-test" style="flex:1;padding:7px;border:1px solid #1677ff;border-radius:6px;background:#fff;color:#1677ff;cursor:pointer;">检测接口</button><button type="button" id="abc-ai-add" style="flex:1;padding:7px;border:0;border-radius:6px;background:#1677ff;color:#fff;cursor:pointer;">保存接口</button></div>' +
      '<div id="abc-ai-message" style="display:none;margin-top:7px;padding:6px 8px;border-radius:6px;font-size:12px;"></div></div>';
    customOpenConfigModal("AI 接口设置", body, (overlay, close, notify) => {
      const providerSelect = overlay.querySelector("#abc-ai-active-provider");
      const modelSelect = overlay.querySelector("#abc-ai-active-model");
      const refreshModelSelect = () => {
        const provider = getCustomAIProviders().find((item) => item.id === providerSelect.value);
        const models = provider && Array.isArray(provider.models) ? provider.models : [];
        const selected = getCustomAIActiveModel(provider);
        modelSelect.innerHTML = models.length ? models.map((model) => '<option value="' + customEscapeHtml(model) + '">' + customEscapeHtml(model) + '</option>').join("") : '<option value="">暂无模型</option>';
        if (selected && models.includes(selected)) modelSelect.value = selected;
        if (provider && selected) setCustomAIActiveModel(selected);
      };
      providerSelect.addEventListener("change", () => {
        setCustomAIActive(providerSelect.value);
        const provider = getCustomAIProviders().find((item) => item.id === providerSelect.value);
        setCustomAIActiveModel(provider && provider.models && provider.models[0] || "");
        refreshModelSelect();
      });
      modelSelect.addEventListener("change", () => setCustomAIActiveModel(modelSelect.value));
      refreshModelSelect();
      const refresh = () => { close(); openCustomAIEditor(); };
      overlay.querySelectorAll('[data-action]').forEach((button) => button.addEventListener("click", () => {
        const index = Number(button.getAttribute("data-index"));
        const list = getCustomAIProviders();
        const provider = list[index];
        const action = button.getAttribute("data-action");
        if (!provider) return;
        if (action === "delete") {
          list.splice(index, 1);
          saveCustomAIProviders(list);
          if (provider.id === getCustomAIActive()?.id) {
            setCustomAIActive(list[0]?.id || "");
            setCustomAIActiveModel(list[0]?.models?.[0] || "");
          }
          return refresh();
        }
        if (action === "use") {
          setCustomAIActive(provider.id);
          setCustomAIActiveModel(provider.models?.[0] || "");
          return refresh();
        }
        if (action === "edit") {
          overlay.querySelector("#abc-ai-edit-id").value = provider.id || "";
          overlay.querySelector("#abc-ai-name").value = provider.name || "";
          overlay.querySelector("#abc-ai-endpoint").value = provider.endpoint || "";
          overlay.querySelector("#abc-ai-key").value = provider.apiKey || "";
          overlay.querySelector("#abc-ai-models").value = (provider.models || (provider.model ? [provider.model] : [])).join(", ");
          overlay.querySelector("#abc-ai-add").textContent = "保存修改";
          overlay.querySelector("#abc-ai-name").scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }));
      const readForm = () => {
        const value = (id) => overlay.querySelector("#" + id).value.trim();
        const models = value("abc-ai-models").split(/[,，;；、\s]+/).map((model) => model.trim()).filter(Boolean);
        return { id: value("abc-ai-edit-id"), name: value("abc-ai-name"), endpoint: value("abc-ai-endpoint"), apiKey: value("abc-ai-key"), models, model: models[0] || "", enabled: true };
      };
      const showMessage = (text, good) => {
        const node = overlay.querySelector("#abc-ai-message");
        node.textContent = text;
        node.style.display = text ? "block" : "none";
        node.style.color = good ? "#237804" : "#cf1322";
        node.style.background = good ? "#f6ffed" : "#fff2f0";
      };
      overlay.querySelector("#abc-ai-fetch-models").addEventListener("click", () => {
        const form = readForm();
        if (!form.endpoint) return showMessage("请先填写接口地址", false);
        showMessage("正在获取模型列表…", true);
        requestCustomModelList(form, (error, models) => {
          if (error) return showMessage("获取失败：" + error.message, false);
          const picker = overlay.querySelector("#abc-ai-model-picker");
          picker.innerHTML = models.map((model) => '<button type="button" data-model="' + customEscapeHtml(model) + '" style="padding:3px 7px;border:1px solid #ddd;border-radius:12px;background:#fafafa;cursor:pointer;">' + customEscapeHtml(model) + '</button>').join("");
          picker.querySelectorAll("[data-model]").forEach((modelButton) => modelButton.addEventListener("click", () => {
            const input = overlay.querySelector("#abc-ai-models");
            const current = input.value.split(/[,，;；、\s]+/).map((item) => item.trim()).filter(Boolean);
            const model = modelButton.getAttribute("data-model");
            if (!current.includes(model)) current.push(model);
            input.value = current.join(", ");
          }));
          showMessage("获取到 " + models.length + " 个模型，点击模型名加入", true);
        });
      });
      overlay.querySelector("#abc-ai-test").addEventListener("click", () => {
        const form = readForm();
        if (!form.endpoint || !form.models.length) return showMessage("请填写接口地址和模型名称", false);
        showMessage("正在检测当前填写的第一个模型…", true);
        testCustomAIProvider(form, (error) => showMessage(error ? "检测失败：" + error.message : "接口连接成功", !error));
      });
      overlay.querySelector("#abc-ai-add").addEventListener("click", () => {
        const form = readForm();
        if (!form.endpoint) return notify("请填写接口地址");
        if (!form.models.length) return notify("请至少填写一个模型名称");
        const list = getCustomAIProviders();
        const id = form.id || customId();
        const old = list.find((item) => item.id === id) || {};
        const provider = { ...old, ...form, id, name: form.name || ("AI " + (list.length + 1)), models: form.models, model: form.models.includes(getCustomAIActiveModel(old)) ? getCustomAIActiveModel(old) : form.models[0] };
        const index = list.findIndex((item) => item.id === id);
        if (index >= 0) list[index] = provider; else list.push(provider);
        saveCustomAIProviders(list);
        if (!getCustomAIActive()) setCustomAIActive(id);
        if (getCustomAIActive()?.id === id) setCustomAIActiveModel(provider.model);
        refresh();
      });
    });
  };

  const openCustomProvidersQuickEditor = () => {
    const body = '<div style="color:#666;line-height:1.8;margin-bottom:12px;">'
      + '题库使用原脚本的三个开关；AI 在接口列表中选择一个接口，再选择一个模型。'
      + '<br>答题时只请求当前选中的模型，不自动改用其他模型。'
      + '</div>'
      + '<div style="display:flex;gap:10px;">'
      + '<button type="button" id="abc-quick-banks" style="flex:1;padding:10px;border:1px solid #1677ff;border-radius:8px;background:#f0f7ff;color:#1677ff;cursor:pointer;">题库设置（' + getConfiguredBankCount() + '）</button>'
      + '<button type="button" id="abc-quick-ai" style="flex:1;padding:10px;border:1px solid #7c3aed;border-radius:8px;background:#f5f3ff;color:#7c3aed;cursor:pointer;">AI 接口与模型（' + getConfiguredAICount() + '）</button>'
      + '</div>';
    customOpenConfigModal("题库与 AI 接口", body, (overlay, close) => {
      overlay.querySelector("#abc-quick-banks").addEventListener("click", () => { close(); openBuiltinBanksEditor(); });
      overlay.querySelector("#abc-quick-ai").addEventListener("click", () => { close(); openCustomAIEditor(); });
    });
  };
  const JUDGEMENT_QUESTION_TYPES = ["3", "判断题", "是非题"];
  const SUBJECTIVE_QUESTION_TYPES = [
    "2",
    "4",
    "5",
    "6",
    "7",
    "填空题",
    "简答题",
    "名词解释",
    "论述题",
    "计算题"
  ];
  const getCookieValue = (name) => {
    const pageWindow = _unsafeWindow || window;
    if (typeof pageWindow.getCookie === "function") {
      return pageWindow.getCookie(name) || "";
    }
    const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
    return match ? decodeURIComponent(match[1]) : "";
  };
  const saveAnswerRecord = ({ question, answer, source = "accurate" }) => {
    const setting = useSettingStore();
    const answerRecordStore = useAnswerRecordStore();
    return answerRecordStore.insertRecord({
      question,
      answer,
      token: "本地配置",
      source
    });
  };
  const CUSTOM_BANK_NO_ANSWER = "暂无答案";
  const getAccurateAnswer = async (question) => {
    if (getConfiguredBankCount() && customAnswerModeAllowsBank()) {
      const custom = await queryAllCustomBanks(question, choiceLabels);
      if (custom && custom.answer.length) {
        const options = Array.isArray(question && question.optionsText) ? question.optionsText : [];
        const helper = getCustomQuestionMatcher();
        const indexes = [];
        custom.answer.forEach((answer) => helper.findMatchedOptionIndexes(answer, options).forEach((index) => { if (!indexes.includes(index)) indexes.push(index); }));
        if (question && (String(question.type) === "0" || String(question.type) === "1") && !indexes.length) {
          return { code: -1004, data: { answer: [], remainCount: "本地题库" }, msg: "题库答案无法与选项匹配" };
        }
        const normalizedQuestion = String(question && question.title || "").replace(/\s+/g, "");
        const sourceQuestion = String(custom.questionTitle || "").replace(/\s+/g, "");
        if (normalizedQuestion && sourceQuestion && normalizedQuestion.length > 8 && sourceQuestion.length > 8) {
          const similar = helper.findMatchedOptionIndexes(sourceQuestion, [normalizedQuestion]).length > 0 || normalizedQuestion.includes(sourceQuestion) || sourceQuestion.includes(normalizedQuestion);
          if (!similar) {
            return { code: -1004, data: { answer: [], remainCount: "本地题库" }, msg: "题库返回的题目与当前题目不一致" };
          }
        }
        return { code: 1, data: { answer: custom.answer, remainCount: "本地题库", source: custom.source }, msg: "" };
      }
      return { code: -1004, data: { answer: [], remainCount: "本地题库" }, msg: CUSTOM_BANK_NO_ANSWER };
    }
    return { code: -1004, data: { answer: [], remainCount: "本地配置" }, msg: CUSTOM_BANK_NO_ANSWER };
  };
  const fetchFuzzySearch = async (keyword) => {
    const text = String(keyword || "").trim();
    if (!text) return { code: -1004, data: { items: [] }, msg: "请输入题目" };
    const sources = [];
    if (getConfiguredBankCount() && customAnswerModeAllowsBank()) {
      const question = { title: text, type: "4", optionsText: [], refer: location.href };
      const bankResult = await queryAllCustomBanks(question, () => true);
      if (bankResult && bankResult.answer.length) {
        return { code: 1, data: { items: [{ title: text, answer: JSON.stringify(bankResult.answer), type: "4", options: "[]" }] }, msg: "" };
      }
      sources.push("题库");
    }
    if (getConfiguredAICount() && customAnswerModeAllowsAI()) {
      const result = await queryCustomAI({ title: text, type: "4", optionsText: [] });
      if (result && result.answer.length) {
        return { code: 1, data: { items: [{ title: text, answer: JSON.stringify(result.answer), type: "4", options: "[]" }] }, msg: "" };
      }
      sources.push("AI");
    }
    const detail = sources.length ? `${sources.join(" 和 ")}未返回答案` : "题库与 AI 均未启用";
    return { code: -1004, data: { items: [] }, msg: `${detail}，请检查「设置 → 题库与 AI」配置` };
  };
  const getAIAnswer = async (question) => {
    if (getConfiguredAICount() && customAnswerModeAllowsAI()) {
      const custom = await queryCustomAI(question);
      if (custom && custom.answer.length) return { code: 1, data: { answer: custom.answer, remainCount: "本地配置" }, msg: "" };
    }
    return { code: -1004, data: { answer: [], remainCount: "本地配置" }, msg: "暂无答案" };
  };
  const _hoisted_1$5 = { class: "online-search-wrap" };
  const _hoisted_2$5 = { class: "tips" };
  const _hoisted_3$4 = { class: "config" };
  const _hoisted_4$4 = { class: "config-input" };
  const _hoisted_5$4 = { class: "searth-input-wrap" };
  const _hoisted_6$4 = { class: "searth-input" };
  const _hoisted_7$4 = { class: "search-btn" };
  const _hoisted_8$4 = { class: "result-list" };
  const _hoisted_9$4 = {
    key: 0,
    class: "sr-state is-error"
  };
  const _hoisted_10$4 = ["innerHTML"];
  const _hoisted_11$4 = {
    key: 1,
    class: "sr-state"
  };
  const _hoisted_12$4 = {
    key: 2,
    class: "sr-summary"
  };
  const _hoisted_13$4 = { class: "sr-card-head" };
  const _hoisted_14$4 = { class: "sr-index" };
  const _hoisted_15$3 = {
    key: 0,
    class: "sr-type"
  };
  const _hoisted_16$3 = ["innerHTML"];
  const _hoisted_17$2 = {
    key: 0,
    class: "sr-options"
  };
  const _hoisted_18$2 = { class: "sr-option-letter" };
  const _hoisted_19$2 = { class: "sr-option-text" };
  const _hoisted_20$2 = { class: "sr-answer" };
  const _hoisted_21$2 = { class: "sr-answer-head" };
  const _hoisted_22$2 = { class: "sr-answer-label" };
  const _hoisted_23$2 = ["onClick"];
  const _hoisted_24$2 = ["innerHTML"];
  const _hoisted_25$2 = {
    key: 3,
    class: "sr-state is-empty"
  };
  const _sfc_main$6 = {
    __name: "OnlineSearch",
    emits: ["changeTab"],
    setup(__props, { emit: __emit }) {
      const [messageApi, contextHolder] = Antd.message.useMessage();
      const setting = useSettingStore();
      const questionStore = useQuestionStore();
      const { searchText } = pinia.storeToRefs(questionStore);
      const errInfo = vue.ref("");
      const isLoading = vue.ref(false);
      const isComposing = vue.ref(false);
      const emit = __emit;
      const goSetting = () => {
        emit("changeTab", "4");
      };
      const typeMap = {
        单选题: "0",
        多选题: "1",
        填空题: "2",
        判断题: "3",
        简答题: "4",
        问答题: "4",
        名词解释: "5",
        论述题: "6",
        计算题: "7",
        分录题: "9",
        资料题: "10",
        连线题: "11",
        匹配题: "11",
        排序题: "13",
        完型填空: "14",
        完形填空题: "14",
        阅读理解: "15",
        程序题: "17",
        口语题: "18",
        听力题: "19",
        共用选项题: "20",
        测评题: "21",
        钟表题: "23",
        选词填空: "24",
        选做题: "25",
        其它: "8"
      };
      const getTypeByCode = vue.computed(() => {
        return function(type) {
          let key = Object.keys(typeMap).find((key2) => typeMap[key2] === String(type));
          return key || "";
        };
      });
      const answerJoin = vue.computed(() => {
        return function(answerList) {
          try {
            return JSON.parse(answerList).join(";");
          } catch {
            return answerList;
          }
        };
      });
      const parseList = (raw) => {
        if (Array.isArray(raw)) return raw;
        try {
          const list = JSON.parse(raw);
          return Array.isArray(list) ? list : [];
        } catch {
          return [];
        }
      };
      const parseOptions = (raw) => parseList(raw).map((item) => String(item ?? ""));
      const normalizeText2 = (text) => String(text ?? "").replace(/<[^>]+>/g, "").replace(/\s+/g, "").replace(/^[A-Z][.、．:：\s]/, "");
      const isCorrectOption = (result, option, optIndex) => {
        const answers = parseList(result.answer).map(normalizeText2).filter(Boolean);
        if (!answers.length) return false;
        const letter = String.fromCharCode(65 + optIndex);
        const optionText = normalizeText2(option);
        return answers.some(
          (ans) => optionText && ans === optionText || /^[A-H]+$/.test(ans) && ans.includes(letter)
        );
      };
      const copyAnswer = async (raw) => {
        const list = parseList(raw);
        const text = (list.length ? list.join("；") : String(raw ?? "")).replace(/<[^>]+>/g, "");
        try {
          await navigator.clipboard.writeText(text);
          messageApi.success("答案已复制");
        } catch {
          messageApi.error("复制失败，请手动选择文本");
        }
      };
      const { fuzzySearchResult } = pinia.storeToRefs(questionStore);
      const fuzzySearch = async (e) => {
        e.preventDefault();
        if (!hasCustomAnswerProvider()) {
          messageApi.info("请先在「题库与 AI」中配置题库或 AI。");
          return;
        }
        if (!searchText.value || isComposing.value) return;
        if (searchText.value) {
          errInfo.value = "";
          questionStore.clearFuzzySearchResult();
          isLoading.value = true;
          const res = await fetchFuzzySearch(searchText.value);
          isLoading.value = false;
          if (res.code === 1) {
            const {
              data: { items }
            } = res;
            questionStore.fuzzySearchResult = items || [];
            if (!(items == null ? void 0 : items.length)) errInfo.value = "未找到相似题目，换个关键词试试";
          } else {
            errInfo.value = res.msg;
          }
        } else {
          messageApi.info("请输入题目..");
        }
      };
      return (_ctx, _cache) => {
        const _component_a_button = vue.resolveComponent("a-button");
        const _component_a_switch = vue.resolveComponent("a-switch");
        const _component_a_textarea = vue.resolveComponent("a-textarea");
        const _component_a_tooltip = vue.resolveComponent("a-tooltip");
        return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$5, [
          vue.createVNode(vue.unref(contextHolder)),
          vue.createElementVNode("div", _hoisted_2$5, [
            vue.createElementVNode("ul", null, [
              vue.createElementVNode("li", null, [
                _cache[5] || (_cache[5] = vue.createTextVNode(" 使用题库搜索前，请先前往 ", -1)),
                vue.createVNode(_component_a_button, {
                  onClick: goSetting,
                  size: "small",
                  type: "primary"
                }, {
                  icon: vue.withCtx(() => [
                    vue.createVNode(vue.unref(SettingOutlined))
                  ]),
                  default: vue.withCtx(() => [
                    _cache[4] || (_cache[4] = vue.createTextVNode("配置题库 ", -1))
                  ]),
                  _: 1
                })
              ]),
              _cache[6] || (_cache[6] = vue.createElementVNode("li", null, "如需手动答题，建议关闭自动切换功能，防止操作冲突", -1))
            ])
          ]),
          vue.createElementVNode("div", _hoisted_3$4, [
            _cache[7] || (_cache[7] = vue.createElementVNode("div", { class: "config-name" }, "划词搜题", -1)),
            vue.createElementVNode("div", _hoisted_4$4, [
              vue.createVNode(_component_a_switch, {
                size: "small",
                checked: vue.unref(setting).config.searchConfig.searchBySelectedText.value,
                "onUpdate:checked": _cache[0] || (_cache[0] = ($event) => vue.unref(setting).config.searchConfig.searchBySelectedText.value = $event)
              }, null, 8, ["checked"])
            ])
          ]),
          vue.createElementVNode("div", _hoisted_5$4, [
            _cache[8] || (_cache[8] = vue.createElementVNode("div", { class: "title" }, "搜索题目", -1)),
            vue.createElementVNode("div", _hoisted_6$4, [
              vue.createVNode(_component_a_textarea, {
                onKeydown: vue.withKeys(vue.withModifiers(fuzzySearch, ["exact"]), ["enter"]),
                onCompositionstart: _cache[1] || (_cache[1] = ($event) => isComposing.value = true),
                onCompositionend: _cache[2] || (_cache[2] = ($event) => isComposing.value = false),
                value: vue.unref(searchText),
                "onUpdate:value": _cache[3] || (_cache[3] = ($event) => vue.isRef(searchText) ? searchText.value = $event : null),
                placeholder: "请输入题目",
                rows: 4
              }, null, 8, ["onKeydown", "value"])
            ])
          ]),
          vue.createElementVNode("div", _hoisted_7$4, [
            vue.createVNode(_component_a_button, {
              onClick: fuzzySearch,
              style: { "width": "120px" },
              type: "primary",
              size: "small"
            }, {
              default: vue.withCtx(() => [..._cache[9] || (_cache[9] = [
                vue.createTextVNode("搜索", -1)
              ])]),
              _: 1
            })
          ]),
          vue.createElementVNode("div", _hoisted_8$4, [
            errInfo.value ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_9$4, [
              vue.createVNode(vue.unref(ExclamationCircleOutlined), { class: "sr-state-icon" }),
              vue.createElementVNode("div", { innerHTML: errInfo.value }, null, 8, _hoisted_10$4)
            ])) : vue.createCommentVNode("", true),
            isLoading.value ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_11$4, [
              vue.createVNode(vue.unref(LoadingOutlined), { class: "sr-state-icon" }),
              _cache[10] || (_cache[10] = vue.createElementVNode("div", null, "正在搜索题库…", -1))
            ])) : vue.createCommentVNode("", true),
            vue.unref(fuzzySearchResult).length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_12$4, [
              _cache[11] || (_cache[11] = vue.createTextVNode(" 共找到 ", -1)),
              vue.createElementVNode("b", null, vue.toDisplayString(vue.unref(fuzzySearchResult).length), 1),
              _cache[12] || (_cache[12] = vue.createTextVNode(" 条相似题目 ", -1))
            ])) : vue.createCommentVNode("", true),
            (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(vue.unref(fuzzySearchResult), (result, index) => {
              return vue.openBlock(), vue.createElementBlock("div", {
                class: "sr-card",
                key: index
              }, [
                vue.createElementVNode("div", _hoisted_13$4, [
                  vue.createElementVNode("span", _hoisted_14$4, vue.toDisplayString(index + 1), 1),
                  getTypeByCode.value(result.type) ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_15$3, vue.toDisplayString(getTypeByCode.value(result.type)), 1)) : vue.createCommentVNode("", true)
                ]),
                vue.createElementVNode("div", {
                  class: "sr-title",
                  innerHTML: result.title
                }, null, 8, _hoisted_16$3),
                parseOptions(result.options).length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_17$2, [
                  (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(parseOptions(result.options), (option, optIndex) => {
                    return vue.openBlock(), vue.createElementBlock("div", {
                      key: optIndex,
                      class: vue.normalizeClass(["sr-option", { "is-correct": isCorrectOption(result, option, optIndex) }])
                    }, [
                      vue.createElementVNode("span", _hoisted_18$2, vue.toDisplayString(String.fromCharCode(65 + optIndex)), 1),
                      vue.createElementVNode("span", _hoisted_19$2, vue.toDisplayString(option), 1),
                      isCorrectOption(result, option, optIndex) ? (vue.openBlock(), vue.createBlock(vue.unref(CheckOutlined), {
                        key: 0,
                        class: "sr-option-check"
                      })) : vue.createCommentVNode("", true)
                    ], 2);
                  }), 128))
                ])) : vue.createCommentVNode("", true),
                vue.createElementVNode("div", _hoisted_20$2, [
                  vue.createElementVNode("div", _hoisted_21$2, [
                    vue.createElementVNode("span", _hoisted_22$2, [
                      vue.createVNode(vue.unref(CheckCircleFilled)),
                      _cache[13] || (_cache[13] = vue.createTextVNode(" 参考答案", -1))
                    ]),
                    vue.createVNode(_component_a_tooltip, {
                      title: "复制答案",
                      "z-index": 100010
                    }, {
                      default: vue.withCtx(() => [
                        vue.createElementVNode("button", {
                          type: "button",
                          class: "sr-copy",
                          onClick: ($event) => copyAnswer(result.answer)
                        }, [
                          vue.createVNode(vue.unref(CopyOutlined))
                        ], 8, _hoisted_23$2)
                      ]),
                      _: 2
                    }, 1024)
                  ]),
                  vue.createElementVNode("div", {
                    class: "sr-answer-text",
                    innerHTML: answerJoin.value(result.answer)
                  }, null, 8, _hoisted_24$2)
                ])
              ]);
            }), 128)),
            !isLoading.value && !errInfo.value && !vue.unref(fuzzySearchResult).length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_25$2, [
              vue.createVNode(vue.unref(FileSearchOutlined), { class: "sr-state-icon" }),
              _cache[14] || (_cache[14] = vue.createElementVNode("div", null, "输入题目后按回车或点击「搜索」", -1))
            ])) : vue.createCommentVNode("", true)
          ])
        ]);
      };
    }
  };
  const _hoisted_1$4 = { class: "ai-wrapper" };
  const _hoisted_2$4 = {
    key: 0,
    class: "ai-avatar",
    title: "DeepSeek"
  };
  const _hoisted_3$3 = { class: "ai-bubble-wrap" };
  const _hoisted_4$3 = { class: "ai-bubble" };
  const _hoisted_5$3 = {
    key: 0,
    class: "ai-typing"
  };
  const _hoisted_6$3 = {
    key: 1,
    class: "ai-user-text"
  };
  const _hoisted_7$3 = ["innerHTML"];
  const _hoisted_8$3 = {
    key: 0,
    class: "ai-bubble-actions"
  };
  const _hoisted_9$3 = ["onClick"];
  const _hoisted_10$3 = {
    key: 0,
    class: "ai-suggestions"
  };
  const _hoisted_11$3 = ["onClick"];
  const _hoisted_12$3 = ["onKeydown"];
  const _hoisted_13$3 = { class: "ai-composer-bar" };
  const _hoisted_14$3 = ["disabled"];
  const _hoisted_15$2 = { class: "ai-counter" };
  const _hoisted_16$2 = ["disabled"];
  const THINKING = "思考中";
  const POPUP_Z_INDEX$1 = 100010;
  const GREETING = "你好，有什么可以帮你的吗？";
  const TEXTAREA_MAX_HEIGHT = 120;
  const _sfc_main$5 = {
    __name: "AiHome",
    setup(__props) {
      const [messageApi, contextHolder] = Antd.message.useMessage();
      const setting = useSettingStore();
      const currentAbortController = vue.ref(null);
      const isLoading = vue.ref(false);
      const messages = vue.ref([{ role: "system", content: GREETING }]);
      const input = vue.ref("");
      const messageContainer = vue.ref(null);
      const textareaRef = vue.ref(null);
      const isComposing = vue.ref(false);
      const isFocused = vue.ref(false);
      const suggestions = ["帮我解释一下这道题的考点", "总结这一章的核心知识点", "用通俗的话解释一个概念"];
      const scrollToBottom = () => {
        vue.nextTick(() => {
          if (messageContainer.value) {
            messageContainer.value.scrollTop = messageContainer.value.scrollHeight;
          }
        });
        setTimeout(() => {
          if (messageContainer.value) {
            messageContainer.value.scrollTop = messageContainer.value.scrollHeight;
          }
        }, 100);
      };
      const resizeTextarea = () => {
        const textarea = textareaRef.value;
        if (!textarea) return;
        textarea.style.height = "auto";
        textarea.style.height = `${Math.min(textarea.scrollHeight, TEXTAREA_MAX_HEIGHT)}px`;
      };
      const formatMessage = (content) => {
        return marked.marked(content);
      };
      const useSuggestion = (text) => {
        input.value = text;
        vue.nextTick(() => {
          var _a;
          resizeTextarea();
          (_a = textareaRef.value) == null ? void 0 : _a.focus();
        });
      };
      const copyMessage = async (content) => {
        try {
          await navigator.clipboard.writeText(content);
          messageApi.success("已复制");
        } catch (error) {
          messageApi.error("复制失败，请手动选择文本复制");
        }
      };
      const resetConversation = () => {
        messages.value = [{ role: "system", content: GREETING }];
      };
      const stopGenerating = () => {
        var _a;
        (_a = currentAbortController.value) == null ? void 0 : _a.abort();
        currentAbortController.value = null;
        isLoading.value = false;
        const lastMessage = messages.value[messages.value.length - 1];
        if ((lastMessage == null ? void 0 : lastMessage.content) === THINKING) lastMessage.content = "已停止生成";
      };
      const triggerAi = async (event) => {
        if ((event == null ? void 0 : event.isComposing) || isComposing.value) return;
        event == null ? void 0 : event.preventDefault();
        if (isLoading.value) return;
        if (!input.value.trim()) return;
        if (!hasCustomAnswerProvider()) {
          messageApi.info("请先在「题库与 AI」中配置题库或 AI。");
          return;
        }
        const inputValue = input.value;
        input.value = "";
        vue.nextTick(resizeTextarea);
        messages.value.push({
          role: "user",
          content: inputValue
        });
        messages.value.push({
          role: "system",
          content: THINKING
        });
        scrollToBottom();
        try {
          const controller = new AbortController();
          const signal = controller.signal;
          currentAbortController.value = controller;
          isLoading.value = true;
          const customAI = getCustomAIActive();
          if (customAI) {
            const values = { question: inputValue, options: "[]", type: "", typeText: "问答", token: "", refer: location.href, url: location.href, model: getCustomAIActiveModel(customAI), system: customAI.systemPrompt || "" };
            const template = String(customAI.chatBody || "").trim() || JSON.stringify({ model: "{{model}}", messages: [{ role: "user", content: "{{question}}" }], temperature: 0.5 });
            const raw = await new Promise((resolve, reject) => {
              _GM_xmlhttpRequest({
                method: "POST",
                url: customNormalizeEndpoint(customApplyTemplate(customAI.endpoint, values)),
                headers: customBuildHeaders(customAI, values),
                data: customApplyTemplate(template, values),
                timeout: Math.max(1000, Number(customAI.timeout) || CUSTOM_AI_TIMEOUT),
                onload: (response) => {
                  if (response.status < 200 || response.status >= 300) return reject(new Error("HTTP " + response.status));
                  try { resolve(JSON.parse(response.responseText)); } catch (error) { reject(new Error("响应不是合法 JSON")); }
                },
                onerror: () => reject(new Error("网络请求失败")),
                ontimeout: () => reject(new Error("请求超时"))
              });
            });
            messages.value[messages.value.length - 1].content = customAIAnswerText(raw) || "接口未返回内容";
            currentAbortController.value = null;
            isLoading.value = false;
            scrollToBottom();
            return;
          }
          throw new Error("请先在「题库与 AI」中配置 AI");
        } catch (error) {
          if (error.name !== "AbortError") {
            console.error("发送消息错误:", error);
            messages.value[messages.value.length - 1].content = "发送消息失败，请重试";
          }
          currentAbortController.value = null;
          isLoading.value = false;
        }
      };
      return (_ctx, _cache) => {
        const _component_a_tooltip = vue.resolveComponent("a-tooltip");
        return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$4, [
          vue.createVNode(vue.unref(contextHolder)),
          vue.createElementVNode("div", {
            class: "ai-message-list",
            ref_key: "messageContainer",
            ref: messageContainer
          }, [
            (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(messages.value, (m, index) => {
              return vue.openBlock(), vue.createElementBlock("div", {
                key: index,
                class: vue.normalizeClass(["ai-message-row", m.role === "user" ? "is-user" : "is-ai"])
              }, [
                m.role !== "user" ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_2$4, [..._cache[5] || (_cache[5] = [
                  vue.createElementVNode("svg", {
                    viewBox: "0 0 24 24",
                    width: "18",
                    height: "18",
                    xmlns: "http://www.w3.org/2000/svg"
                  }, [
                    vue.createElementVNode("path", {
                      fill: "currentColor",
                      d: "M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z"
                    })
                  ], -1)
                ])])) : vue.createCommentVNode("", true),
                vue.createElementVNode("div", _hoisted_3$3, [
                  vue.createElementVNode("div", _hoisted_4$3, [
                    m.content === THINKING ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_5$3, [..._cache[6] || (_cache[6] = [
                      vue.createElementVNode("i", null, null, -1),
                      vue.createElementVNode("i", null, null, -1),
                      vue.createElementVNode("i", null, null, -1)
                    ])])) : m.role === "user" ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_6$3, vue.toDisplayString(m.content), 1)) : (vue.openBlock(), vue.createElementBlock("div", {
                      key: 2,
                      class: "ai-markdown",
                      innerHTML: formatMessage(m.content)
                    }, null, 8, _hoisted_7$3))
                  ]),
                  m.role !== "user" && index > 0 && m.content !== THINKING ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_8$3, [
                    vue.createVNode(_component_a_tooltip, {
                      title: "复制",
                      "z-index": POPUP_Z_INDEX$1
                    }, {
                      default: vue.withCtx(() => [
                        vue.createElementVNode("button", {
                          type: "button",
                          onClick: ($event) => copyMessage(m.content)
                        }, [
                          vue.createVNode(vue.unref(CopyOutlined))
                        ], 8, _hoisted_9$3)
                      ]),
                      _: 2
                    }, 1024)
                  ])) : vue.createCommentVNode("", true)
                ])
              ], 2);
            }), 128)),
            messages.value.length === 1 ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_10$3, [
              (vue.openBlock(), vue.createElementBlock(vue.Fragment, null, vue.renderList(suggestions, (text) => {
                return vue.createElementVNode("button", {
                  key: text,
                  type: "button",
                  onClick: ($event) => useSuggestion(text)
                }, vue.toDisplayString(text), 9, _hoisted_11$3);
              }), 64))
            ])) : vue.createCommentVNode("", true)
          ], 512),
          vue.createElementVNode("div", {
            class: vue.normalizeClass(["ai-composer", { "is-focused": isFocused.value }])
          }, [
            vue.withDirectives(vue.createElementVNode("textarea", {
              ref_key: "textareaRef",
              ref: textareaRef,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => input.value = $event),
              rows: "1",
              maxlength: "500",
              placeholder: "输入你的问题，Enter 发送，Shift + Enter 换行",
              onInput: resizeTextarea,
              onKeydown: vue.withKeys(vue.withModifiers(triggerAi, ["exact"]), ["enter"]),
              onFocus: _cache[1] || (_cache[1] = ($event) => isFocused.value = true),
              onBlur: _cache[2] || (_cache[2] = ($event) => isFocused.value = false),
              onCompositionstart: _cache[3] || (_cache[3] = ($event) => isComposing.value = true),
              onCompositionend: _cache[4] || (_cache[4] = ($event) => isComposing.value = false)
            }, null, 40, _hoisted_12$3), [
              [vue.vModelText, input.value]
            ]),
            vue.createElementVNode("div", _hoisted_13$3, [
              vue.createVNode(_component_a_tooltip, {
                title: "新对话",
                "z-index": POPUP_Z_INDEX$1
              }, {
                default: vue.withCtx(() => [
                  vue.createElementVNode("button", {
                    type: "button",
                    class: "ai-tool-btn",
                    disabled: messages.value.length === 1 || isLoading.value,
                    onClick: resetConversation
                  }, [
                    vue.createVNode(vue.unref(PlusOutlined))
                  ], 8, _hoisted_14$3)
                ]),
                _: 1
              }),
              vue.createElementVNode("span", _hoisted_15$2, vue.toDisplayString(input.value.length) + "/500", 1),
              isLoading.value ? (vue.openBlock(), vue.createElementBlock("button", {
                key: 0,
                type: "button",
                class: "ai-send-btn is-stop",
                title: "停止生成",
                onClick: stopGenerating
              }, [..._cache[7] || (_cache[7] = [
                vue.createElementVNode("span", { class: "ai-stop-icon" }, null, -1)
              ])])) : (vue.openBlock(), vue.createElementBlock("button", {
                key: 1,
                type: "button",
                class: "ai-send-btn",
                disabled: !input.value.trim(),
                title: "发送",
                onClick: triggerAi
              }, [
                vue.createVNode(vue.unref(ArrowUpOutlined))
              ], 8, _hoisted_16$2))
            ])
          ], 2)
        ]);
      };
    }
  };
  const _hoisted_1$3 = { class: "record-wrap" };
  const _hoisted_2$3 = { class: "record-tip" };
  const _hoisted_3$2 = { class: "record-filter" };
  const _hoisted_4$2 = ["onClick"];
  const _hoisted_5$2 = {
    key: 0,
    class: "record-list"
  };
  const _hoisted_6$2 = { class: "record-row" };
  const _hoisted_7$2 = ["title"];
  const _hoisted_8$2 = { class: "record-row" };
  const _hoisted_9$2 = ["title"];
  const _hoisted_10$2 = { class: "record-row" };
  const _hoisted_11$2 = ["title"];
  const _hoisted_12$2 = { class: "record-row" };
  const _hoisted_13$2 = ["title"];
  const _hoisted_14$2 = {
    key: 1,
    class: "tips"
  };
  const _sfc_main$4 = {
    __name: "AnswerRecord",
    setup(__props) {
      const answerRecordStore = useAnswerRecordStore();
      const { displayRecords } = pinia.storeToRefs(answerRecordStore);
      const activeFilter = vue.ref("all");
      const filterOptions = [
        { label: "所有", value: "all" },
        { label: "今天", value: "today" },
        { label: "昨天", value: "yesterday" },
        { label: "近一周", value: "week" },
        { label: "近一月", value: "month" }
      ];
      const getDayStart = (date = /* @__PURE__ */ new Date()) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
      const filteredRecords = vue.computed(() => {
        const now = Date.now();
        const todayStart = getDayStart();
        const yesterdayStart = todayStart - 24 * 60 * 60 * 1e3;
        return displayRecords.value.filter((record) => {
          const timestamp = record.timestamp || 0;
          if (activeFilter.value === "all") {
            return true;
          }
          if (activeFilter.value === "today") {
            return timestamp >= todayStart;
          }
          if (activeFilter.value === "yesterday") {
            return timestamp >= yesterdayStart && timestamp < todayStart;
          }
          if (activeFilter.value === "week") {
            return timestamp >= now - 7 * 24 * 60 * 60 * 1e3;
          }
          if (activeFilter.value === "month") {
            return timestamp >= now - 30 * 24 * 60 * 60 * 1e3;
          }
          return true;
        });
      });
      const clearRecords = () => {
        answerRecordStore.clearRecords();
      };
      const formatAnswer = (answer) => {
        if (!Array.isArray(answer) || answer.length === 0) return "-";
        return answer.join("；");
      };
      return (_ctx, _cache) => {
        const _component_a_button = vue.resolveComponent("a-button");
        return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$3, [
          _cache[5] || (_cache[5] = vue.createElementVNode("div", { class: "separator" }, "📝 答题记录", -1)),
          vue.createElementVNode("div", _hoisted_2$3, [
            vue.createElementVNode("span", null, "最多保留 200 条答题记录，当前 " + vue.toDisplayString(filteredRecords.value.length) + " 条", 1),
            vue.createVNode(_component_a_button, {
              class: "clear-btn",
              size: "small",
              onClick: clearRecords
            }, {
              default: vue.withCtx(() => [..._cache[0] || (_cache[0] = [
                vue.createTextVNode("清空记录", -1)
              ])]),
              _: 1
            })
          ]),
          vue.createElementVNode("div", _hoisted_3$2, [
            (vue.openBlock(), vue.createElementBlock(vue.Fragment, null, vue.renderList(filterOptions, (item) => {
              return vue.createElementVNode("button", {
                key: item.value,
                class: vue.normalizeClass(["filter-btn", { active: activeFilter.value === item.value }]),
                onClick: ($event) => activeFilter.value = item.value
              }, vue.toDisplayString(item.label), 11, _hoisted_4$2);
            }), 64))
          ]),
          filteredRecords.value.length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_5$2, [
            (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(filteredRecords.value, (record) => {
              return vue.openBlock(), vue.createElementBlock("div", {
                key: `${record.cacheKey}-${record.timestamp}`,
                class: "record-item"
              }, [
                vue.createElementVNode("div", _hoisted_6$2, [
                  _cache[1] || (_cache[1] = vue.createElementVNode("span", { class: "record-label" }, "来源", -1)),
                  vue.createElementVNode("span", {
                    class: "record-value",
                    title: record.token || "未配置"
                  }, vue.toDisplayString(record.token || "未配置"), 9, _hoisted_7$2)
                ]),
                vue.createElementVNode("div", _hoisted_8$2, [
                  _cache[2] || (_cache[2] = vue.createElementVNode("span", { class: "record-label" }, "题目", -1)),
                  vue.createElementVNode("span", {
                    class: "record-value",
                    title: record.title
                  }, vue.toDisplayString(record.title), 9, _hoisted_9$2)
                ]),
                vue.createElementVNode("div", _hoisted_10$2, [
                  _cache[3] || (_cache[3] = vue.createElementVNode("span", { class: "record-label" }, "答案", -1)),
                  vue.createElementVNode("span", {
                    class: "record-value",
                    title: formatAnswer(record.answer)
                  }, vue.toDisplayString(formatAnswer(record.answer)), 9, _hoisted_11$2)
                ]),
                vue.createElementVNode("div", _hoisted_12$2, [
                  _cache[4] || (_cache[4] = vue.createElementVNode("span", { class: "record-label" }, "请求时间", -1)),
                  vue.createElementVNode("span", {
                    class: "record-value",
                    title: record.requestTime
                  }, vue.toDisplayString(record.requestTime), 9, _hoisted_13$2)
                ])
              ]);
            }), 128))
          ])) : (vue.openBlock(), vue.createElementBlock("div", _hoisted_14$2, " 当前筛选条件下暂无答题记录。"))
        ]);
      };
    }
  };
  const _hoisted_1$2 = { class: "cq" };
  const _hoisted_2$2 = { class: "cq-hero" };
  const _hoisted_3$1 = { class: "cq-cover cq-cover--lg" };
  const _hoisted_4$1 = ["src"];
  const _hoisted_5$1 = { key: 1 };
  const _hoisted_6$1 = { class: "cq-hero-body" };
  const _hoisted_7$1 = { class: "cq-hero-label" };
  const _hoisted_8$1 = { class: "cq-hero-name" };
  const _hoisted_9$1 = { class: "cq-progress" };
  const _hoisted_10$1 = { class: "cq-progress-bar" };
  const _hoisted_11$1 = { class: "cq-progress-text" };
  const _hoisted_12$1 = { class: "cq-hero-actions" };
  const _hoisted_13$1 = ["title", "aria-label"];
  const _hoisted_14$1 = {
    key: 0,
    viewBox: "0 0 20 20",
    class: "cq-glyph-line"
  };
  const _hoisted_15$1 = {
    key: 1,
    viewBox: "0 0 20 20",
    class: "cq-glyph-line"
  };
  const _hoisted_16$1 = {
    key: 0,
    class: "cq-banner"
  };
  const _hoisted_17$1 = { class: "cq-section-title" };
  const _hoisted_18$1 = { class: "cq-list" };
  const _hoisted_19$1 = {
    key: 0,
    viewBox: "0 0 20 20",
    class: "cq-spinner"
  };
  const _hoisted_20$1 = {
    key: 1,
    viewBox: "0 0 20 20",
    class: "cq-glyph-line"
  };
  const _hoisted_21$1 = {
    key: 2,
    viewBox: "0 0 20 20",
    class: "cq-glyph-line"
  };
  const _hoisted_22$1 = {
    key: 3,
    viewBox: "0 0 20 20",
    class: "cq-glyph-line"
  };
  const _hoisted_23$1 = {
    key: 4,
    viewBox: "0 0 20 20",
    class: "cq-glyph-line"
  };
  const _hoisted_24$1 = { key: 5 };
  const _hoisted_25$1 = { class: "cq-cover cq-cover--sm" };
  const _hoisted_26 = ["src", "onError"];
  const _hoisted_27 = { key: 1 };
  const _hoisted_28 = { class: "cq-row-body" };
  const _hoisted_29 = { class: "cq-row-name" };
  const _hoisted_30 = ["title"];
  const _hoisted_31 = {
    key: 0,
    class: "cq-status-text cq-status-text--hold"
  };
  const _hoisted_32 = {
    key: 1,
    class: "cq-row-tail"
  };
  const _hoisted_33 = ["aria-label", "onClick"];
  const _hoisted_34 = { class: "cq-toolbar" };
  const _hoisted_35 = {
    key: 0,
    class: "cq-sources"
  };
  const _hoisted_36 = { class: "cq-hint" };
  const _hoisted_37 = {
    key: 1,
    class: "cq-back"
  };
  const _hoisted_38 = { class: "cq-back-name" };
  const _hoisted_39 = {
    key: 2,
    class: "cq-banner cq-banner--error"
  };
  const _hoisted_40 = ["href"];
  const _hoisted_41 = {
    key: 0,
    class: "cq-empty"
  };
  const _hoisted_42 = {
    key: 1,
    class: "cq-empty"
  };
  const _hoisted_43 = {
    key: 2,
    class: "cq-empty"
  };
  const _hoisted_44 = {
    key: 3,
    class: "cq-list cq-list--select"
  };
  const _hoisted_45 = ["onClick"];
  const _hoisted_46 = { class: "cq-cover" };
  const _hoisted_47 = { class: "cq-row-body" };
  const _hoisted_48 = { class: "cq-row-name" };
  const _hoisted_49 = {
    key: 0,
    class: "cq-row-desc"
  };
  const _hoisted_50 = {
    key: 0,
    class: "cq-empty"
  };
  const _hoisted_51 = {
    key: 1,
    class: "cq-empty"
  };
  const _hoisted_52 = {
    key: 2,
    class: "cq-empty"
  };
  const _hoisted_53 = {
    key: 3,
    class: "cq-list cq-list--select"
  };
  const _hoisted_54 = ["onClick"];
  const _hoisted_55 = { class: "cq-cover" };
  const _hoisted_56 = ["src", "onError"];
  const _hoisted_57 = { key: 1 };
  const _hoisted_58 = { class: "cq-row-body" };
  const _hoisted_59 = { class: "cq-row-name" };
  const _hoisted_60 = {
    key: 0,
    class: "cq-row-desc"
  };
  const _hoisted_61 = {
    key: 4,
    class: "cq-footer"
  };
  const _hoisted_62 = { class: "cq-footer-info" };
  const POPUP_Z_INDEX = 100010;
  const _sfc_main$3 = /* @__PURE__ */ vue.defineComponent({
    __name: "CourseQueue",
    setup(__props) {
      const queueStore = useCourseQueueStore();
      const {
        status,
        items,
        currentItem,
        finishedCount,
        hasQueue,
        runningElsewhere,
        candidates,
        selectedKeys,
        loadingCandidates,
        candidateError,
        candidateErrorUrl,
        candidateView,
        trainingAvailable,
        trainingPlans,
        activeTrainingPlan,
        starting
      } = pinia.storeToRefs(queueStore);
      const keyword = vue.ref("");
      const brokenCovers = vue.reactive({});
      const markBroken = (key) => {
        brokenCovers[key] = true;
      };
      const itemStatusText = {
        pending: "等待中",
        running: "学习中",
        done: "已完成",
        skipped: "已跳过",
        failed: "失败"
      };
      const showingPlanList = vue.computed(() => candidateView.value === "training" && !activeTrainingPlan.value);
      const filteredCandidates = vue.computed(() => {
        const text = keyword.value.trim();
        if (!text) return candidates.value;
        return candidates.value.filter((course) => course.name.includes(text) || (course.desc || "").includes(text));
      });
      const filteredPlans = vue.computed(() => {
        const text = keyword.value.trim();
        if (!text) return trainingPlans.value;
        return trainingPlans.value.filter((plan) => plan.name.includes(text) || plan.desc.includes(text));
      });
      const searchPlaceholder = vue.computed(() => showingPlanList.value ? "搜索研修" : "搜索课程");
      const reloadTitle = vue.computed(() => candidateView.value === "training" ? "重新读取研修" : "重新读取课程");
      const hintText = vue.computed(() => {
        if (starting.value) return "正在获取课程学习地址，请稍候";
        if (activeTrainingPlan.value) return "已勾选还没学完的课程，可按需要调整。学习期间请保持页面在前台";
        if (candidateView.value === "training") return "选择一条研修，查看其中的课程后再加入队列";
        return "按点选顺序加入队列，学习期间请保持页面在前台";
      });
      const orderOf = (key) => selectedKeys.value.indexOf(key) + 1;
      const shadowRoot = vue.inject("shadowRoot", null);
      const getModalContainer = () => {
        if (!(shadowRoot == null ? void 0 : shadowRoot.appendChild)) return document.body;
        const existed = shadowRoot.querySelector("#abc-queue-modal");
        if (existed instanceof HTMLElement) return existed;
        const container = document.createElement("div");
        container.id = "abc-queue-modal";
        shadowRoot.appendChild(container);
        return container;
      };
      const runWithBlockersResolved = (actionText, run) => {
        const blockers = queueStore.getStartBlockers();
        if (!blockers.length) {
          run();
          return;
        }
        Antd.Modal.confirm({
          title: "还差几项设置",
          content: vue.h(
            "div",
            blockers.map((blocker) => vue.h("div", blocker.message))
          ),
          okText: `一键开启并${actionText}`,
          cancelText: "取消",
          centered: true,
          zIndex: POPUP_Z_INDEX,
          getContainer: getModalContainer,
          onOk: () => {
            blockers.forEach((blocker) => blocker.enable());
            run();
          }
        });
      };
      const handleStart = () => {
        runWithBlockersResolved("开始", () => {
          void queueStore.start();
        });
      };
      const handleResume = () => {
        runWithBlockersResolved("继续", () => {
          queueStore.resume();
        });
      };
      const selectVisible = () => {
        queueStore.selectCandidates(filteredCandidates.value.map((course) => course.key));
      };
      const showCourses = () => {
        keyword.value = "";
        void queueStore.showCourseSource();
      };
      const showTraining = () => {
        keyword.value = "";
        void queueStore.showTrainingSource();
      };
      const reloadCurrent = () => {
        void queueStore.reloadCandidates();
      };
      const openPlan = (plan) => {
        keyword.value = "";
        void queueStore.openTrainingPlan(plan);
      };
      const backToPlans = () => {
        keyword.value = "";
        queueStore.backToTrainingPlans();
      };
      const heroCourse = vue.computed(() => {
        if (currentItem.value) return currentItem.value;
        if (status.value === "finished") return null;
        return items.value.find((item) => item.status === "pending") || null;
      });
      const heroLabel = vue.computed(() => {
        if (status.value === "finished") return "队列已结束";
        if (status.value === "paused") return "已暂停";
        return "正在学习";
      });
      const progressPercent = vue.computed(
        () => items.value.length ? Math.round(finishedCount.value / items.value.length * 100) : 0
      );
      const summaryText = vue.computed(() => {
        const count = (state) => items.value.filter((item) => item.status === state).length;
        const parts = [`完成 ${count("done")} 门`];
        if (count("skipped")) parts.push(`跳过 ${count("skipped")} 门`);
        if (count("failed")) parts.push(`失败 ${count("failed")} 门`);
        return parts.join(" · ");
      });
      const prepareIfEmpty = () => {
        if (hasQueue.value || candidates.value.length || trainingPlans.value.length) return;
        void queueStore.prepareCandidates();
      };
      vue.onMounted(prepareIfEmpty);
      vue.watch(hasQueue, (value) => {
        if (!value) prepareIfEmpty();
      });
      return (_ctx, _cache) => {
        var _a, _b, _c, _d;
        const _component_a_popconfirm = vue.resolveComponent("a-popconfirm");
        const _component_a_input = vue.resolveComponent("a-input");
        const _component_a_button = vue.resolveComponent("a-button");
        const _component_a_tooltip = vue.resolveComponent("a-tooltip");
        return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$2, [
          vue.unref(hasQueue) ? (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 0 }, [
            vue.createElementVNode("div", _hoisted_2$2, [
              vue.createElementVNode("div", _hoisted_3$1, [
                ((_a = heroCourse.value) == null ? void 0 : _a.cover) && !brokenCovers[heroCourse.value.key] ? (vue.openBlock(), vue.createElementBlock("img", {
                  key: 0,
                  referrerpolicy: "no-referrer",
                  src: heroCourse.value.cover,
                  onError: _cache[0] || (_cache[0] = ($event) => markBroken(heroCourse.value.key))
                }, null, 40, _hoisted_4$1)) : (vue.openBlock(), vue.createElementBlock("span", _hoisted_5$1, vue.toDisplayString(vue.unref(status) === "finished" ? "✓" : (_c = (_b = heroCourse.value) == null ? void 0 : _b.name) == null ? void 0 : _c.slice(0, 1)), 1))
              ]),
              vue.createElementVNode("div", _hoisted_6$1, [
                vue.createElementVNode("div", _hoisted_7$1, [
                  vue.createElementVNode("span", {
                    class: vue.normalizeClass(["cq-dot", `cq-dot--${vue.unref(status)}`])
                  }, null, 2),
                  vue.createTextVNode(" " + vue.toDisplayString(heroLabel.value), 1)
                ]),
                vue.createElementVNode("div", _hoisted_8$1, vue.toDisplayString(vue.unref(status) === "finished" ? summaryText.value : (_d = heroCourse.value) == null ? void 0 : _d.name), 1),
                vue.createElementVNode("div", _hoisted_9$1, [
                  vue.createElementVNode("div", _hoisted_10$1, [
                    vue.createElementVNode("div", {
                      class: "cq-progress-inner",
                      style: vue.normalizeStyle({ width: `${progressPercent.value}%` })
                    }, null, 4)
                  ]),
                  vue.createElementVNode("span", _hoisted_11$1, vue.toDisplayString(vue.unref(finishedCount)) + " / " + vue.toDisplayString(vue.unref(items).length), 1)
                ])
              ]),
              vue.createElementVNode("div", _hoisted_12$1, [
                vue.unref(status) === "running" ? (vue.openBlock(), vue.createElementBlock("button", {
                  key: 0,
                  type: "button",
                  class: "cq-ctrl",
                  title: "暂停队列",
                  "aria-label": "暂停队列",
                  onClick: _cache[1] || (_cache[1] = ($event) => vue.unref(queueStore).pause())
                }, [..._cache[6] || (_cache[6] = [
                  vue.createElementVNode("svg", {
                    viewBox: "0 0 20 20",
                    class: "cq-glyph-fill"
                  }, [
                    vue.createElementVNode("rect", {
                      x: "5.8",
                      y: "5",
                      width: "2.8",
                      height: "10",
                      rx: "1.2"
                    }),
                    vue.createElementVNode("rect", {
                      x: "11.4",
                      y: "5",
                      width: "2.8",
                      height: "10",
                      rx: "1.2"
                    })
                  ], -1)
                ])])) : vue.unref(status) === "paused" ? (vue.openBlock(), vue.createElementBlock("button", {
                  key: 1,
                  type: "button",
                  class: "cq-ctrl cq-ctrl--primary",
                  title: "继续队列",
                  "aria-label": "继续队列",
                  onClick: handleResume
                }, [..._cache[7] || (_cache[7] = [
                  vue.createElementVNode("svg", {
                    viewBox: "0 0 20 20",
                    class: "cq-glyph-fill"
                  }, [
                    vue.createElementVNode("path", { d: "M7.2 5.9v8.2c0 .8.9 1.3 1.6.9l6.6-4.1c.6-.4.6-1.3 0-1.7L8.8 5c-.7-.4-1.6.1-1.6.9z" })
                  ], -1)
                ])])) : vue.createCommentVNode("", true),
                vue.createVNode(_component_a_popconfirm, {
                  title: vue.unref(status) === "finished" ? "清空记录并重新选择课程？" : "确定清空当前队列吗？",
                  placement: "bottomRight",
                  "z-index": POPUP_Z_INDEX,
                  "ok-text": "确定",
                  "cancel-text": "取消",
                  onConfirm: _cache[2] || (_cache[2] = ($event) => vue.unref(queueStore).clear())
                }, {
                  default: vue.withCtx(() => [
                    vue.createElementVNode("button", {
                      type: "button",
                      class: vue.normalizeClass(["cq-ctrl", "cq-ctrl--ghost", { "cq-ctrl--danger": vue.unref(status) !== "finished" }]),
                      title: vue.unref(status) === "finished" ? "重新选择" : "清空队列",
                      "aria-label": vue.unref(status) === "finished" ? "重新选择" : "清空队列"
                    }, [
                      vue.unref(status) === "finished" ? (vue.openBlock(), vue.createElementBlock("svg", _hoisted_14$1, [..._cache[8] || (_cache[8] = [
                        vue.createElementVNode("path", { d: "M15.2 10a5.2 5.2 0 1 1-1.6-3.8" }, null, -1),
                        vue.createElementVNode("path", { d: "M14.2 3.6v3h-3" }, null, -1)
                      ])])) : (vue.openBlock(), vue.createElementBlock("svg", _hoisted_15$1, [..._cache[9] || (_cache[9] = [
                        vue.createElementVNode("path", { d: "M4.5 6.2h11" }, null, -1),
                        vue.createElementVNode("path", { d: "M8 6.2V4.9c0-.5.4-.9.9-.9h2.2c.5 0 .9.4.9.9v1.3" }, null, -1),
                        vue.createElementVNode("path", { d: "M6.1 6.2l.6 8.9c0 .5.5.9 1 .9h4.6c.5 0 1-.4 1-.9l.6-8.9" }, null, -1),
                        vue.createElementVNode("path", { d: "M8.8 9v4M11.2 9v4" }, null, -1)
                      ])]))
                    ], 10, _hoisted_13$1)
                  ]),
                  _: 1
                }, 8, ["title"])
              ])
            ]),
            vue.unref(runningElsewhere) ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_16$1, "队列正在其他页面运行，这里只展示进度")) : vue.createCommentVNode("", true),
            vue.createElementVNode("div", _hoisted_17$1, "队列课程 · " + vue.toDisplayString(vue.unref(items).length) + " 门", 1),
            vue.createElementVNode("div", _hoisted_18$1, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(vue.unref(items), (item, index) => {
                return vue.openBlock(), vue.createElementBlock("div", {
                  key: item.key,
                  class: vue.normalizeClass(["cq-row", {
                    "cq-row--active": item.status === "running" && vue.unref(status) !== "finished",
                    "cq-row--pending": item.status === "pending"
                  }])
                }, [
                  vue.createElementVNode("div", {
                    class: vue.normalizeClass(["cq-state", `cq-state--${item.status}`, { "cq-state--hold": item.status === "running" && vue.unref(status) !== "running" }])
                  }, [
                    item.status === "running" && vue.unref(status) === "running" ? (vue.openBlock(), vue.createElementBlock("svg", _hoisted_19$1, [..._cache[10] || (_cache[10] = [
                      vue.createElementVNode("circle", {
                        class: "cq-spinner-track",
                        cx: "10",
                        cy: "10",
                        r: "8"
                      }, null, -1),
                      vue.createElementVNode("circle", {
                        class: "cq-spinner-arc",
                        cx: "10",
                        cy: "10",
                        r: "8"
                      }, null, -1)
                    ])])) : item.status === "running" ? (vue.openBlock(), vue.createElementBlock("svg", _hoisted_20$1, [..._cache[11] || (_cache[11] = [
                      vue.createElementVNode("path", { d: "M8 6.6v6.8M12 6.6v6.8" }, null, -1)
                    ])])) : item.status === "done" ? (vue.openBlock(), vue.createElementBlock("svg", _hoisted_21$1, [..._cache[12] || (_cache[12] = [
                      vue.createElementVNode("path", {
                        class: "cq-check",
                        d: "M5.9 10.2l2.8 2.8 5.4-5.6"
                      }, null, -1)
                    ])])) : item.status === "skipped" ? (vue.openBlock(), vue.createElementBlock("svg", _hoisted_22$1, [..._cache[13] || (_cache[13] = [
                      vue.createElementVNode("path", { d: "M6.4 10h7.2" }, null, -1)
                    ])])) : item.status === "failed" ? (vue.openBlock(), vue.createElementBlock("svg", _hoisted_23$1, [..._cache[14] || (_cache[14] = [
                      vue.createElementVNode("path", { d: "M7 7l6 6M13 7l-6 6" }, null, -1)
                    ])])) : (vue.openBlock(), vue.createElementBlock("span", _hoisted_24$1, vue.toDisplayString(index + 1), 1))
                  ], 2),
                  vue.createElementVNode("div", _hoisted_25$1, [
                    item.cover && !brokenCovers[item.key] ? (vue.openBlock(), vue.createElementBlock("img", {
                      key: 0,
                      referrerpolicy: "no-referrer",
                      src: item.cover,
                      onError: ($event) => markBroken(item.key)
                    }, null, 40, _hoisted_26)) : (vue.openBlock(), vue.createElementBlock("span", _hoisted_27, vue.toDisplayString(item.name.slice(0, 1)), 1))
                  ]),
                  vue.createElementVNode("div", _hoisted_28, [
                    vue.createElementVNode("div", _hoisted_29, vue.toDisplayString(item.name), 1),
                    item.reason ? (vue.openBlock(), vue.createElementBlock("div", {
                      key: 0,
                      class: "cq-row-desc",
                      title: item.reason
                    }, vue.toDisplayString(item.reason), 9, _hoisted_30)) : vue.createCommentVNode("", true)
                  ]),
                  item.status === "running" && vue.unref(status) !== "running" ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_31, "已暂停")) : item.status === "pending" ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_32, [
                    _cache[16] || (_cache[16] = vue.createElementVNode("span", { class: "cq-status-text cq-status-text--pending" }, "等待中", -1)),
                    vue.createElementVNode("button", {
                      type: "button",
                      class: "cq-row-remove",
                      title: "移出队列",
                      "aria-label": `将「${item.name}」移出队列`,
                      onClick: ($event) => vue.unref(queueStore).removeItem(item.key)
                    }, [..._cache[15] || (_cache[15] = [
                      vue.createElementVNode("svg", {
                        viewBox: "0 0 20 20",
                        class: "cq-glyph-line"
                      }, [
                        vue.createElementVNode("path", { d: "M7 7l6 6M13 7l-6 6" })
                      ], -1),
                      vue.createTextVNode(" 移出 ", -1)
                    ])], 8, _hoisted_33)
                  ])) : (vue.openBlock(), vue.createElementBlock("span", {
                    key: 2,
                    class: vue.normalizeClass(["cq-status-text", `cq-status-text--${item.status}`])
                  }, vue.toDisplayString(itemStatusText[item.status]), 3))
                ], 2);
              }), 128))
            ])
          ], 64)) : (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 1 }, [
            vue.createElementVNode("div", _hoisted_34, [
              vue.createVNode(_component_a_input, {
                value: keyword.value,
                "onUpdate:value": _cache[3] || (_cache[3] = ($event) => keyword.value = $event),
                size: "small",
                "allow-clear": "",
                placeholder: searchPlaceholder.value,
                class: "cq-search"
              }, {
                prefix: vue.withCtx(() => [
                  vue.createVNode(vue.unref(SearchOutlined), { class: "cq-muted" })
                ]),
                _: 1
              }, 8, ["value", "placeholder"]),
              vue.createVNode(_component_a_tooltip, {
                title: reloadTitle.value,
                "z-index": POPUP_Z_INDEX
              }, {
                default: vue.withCtx(() => [
                  vue.createVNode(_component_a_button, {
                    size: "small",
                    shape: "circle",
                    class: "cq-icon-btn",
                    loading: vue.unref(loadingCandidates),
                    onClick: reloadCurrent
                  }, {
                    icon: vue.withCtx(() => [
                      vue.createVNode(vue.unref(ReloadOutlined))
                    ]),
                    _: 1
                  }, 8, ["loading"])
                ]),
                _: 1
              }, 8, ["title"])
            ]),
            vue.unref(trainingAvailable) ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_35, [
              vue.createElementVNode("button", {
                type: "button",
                class: vue.normalizeClass(["cq-source", { "cq-source--on": vue.unref(candidateView) === "courses" }]),
                onClick: showCourses
              }, "我的课程", 2),
              vue.createElementVNode("button", {
                type: "button",
                class: vue.normalizeClass(["cq-source", { "cq-source--on": vue.unref(candidateView) === "training" }]),
                onClick: showTraining
              }, "研修任务", 2)
            ])) : vue.createCommentVNode("", true),
            vue.createElementVNode("div", _hoisted_36, [
              vue.createVNode(vue.unref(InfoCircleOutlined)),
              vue.createTextVNode(" " + vue.toDisplayString(hintText.value), 1)
            ]),
            vue.unref(activeTrainingPlan) ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_37, [
              vue.createElementVNode("a", {
                class: "cq-link",
                onClick: backToPlans
              }, "返回"),
              vue.createElementVNode("span", _hoisted_38, vue.toDisplayString(vue.unref(activeTrainingPlan).name), 1)
            ])) : vue.createCommentVNode("", true),
            vue.unref(candidateError) ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_39, [
              vue.unref(candidateErrorUrl) ? (vue.openBlock(), vue.createElementBlock("a", {
                key: 0,
                class: "cq-error-link",
                href: vue.unref(candidateErrorUrl),
                target: "_blank",
                rel: "noopener noreferrer"
              }, vue.toDisplayString(vue.unref(candidateError)), 9, _hoisted_40)) : (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 1 }, [
                vue.createTextVNode(vue.toDisplayString(vue.unref(candidateError)), 1)
              ], 64))
            ])) : vue.createCommentVNode("", true),
            showingPlanList.value ? (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 3 }, [
              vue.unref(loadingCandidates) && !vue.unref(trainingPlans).length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_41, [
                vue.createVNode(vue.unref(LoadingOutlined)),
                _cache[17] || (_cache[17] = vue.createTextVNode(" 正在读取研修任务.. ", -1))
              ])) : !vue.unref(trainingPlans).length && !vue.unref(candidateError) ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_42, "没有未完成的线上课程研修")) : vue.unref(trainingPlans).length && !filteredPlans.value.length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_43, "没有匹配「" + vue.toDisplayString(keyword.value) + "」的研修", 1)) : (vue.openBlock(), vue.createElementBlock("div", _hoisted_44, [
                (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(filteredPlans.value, (plan) => {
                  return vue.openBlock(), vue.createElementBlock("div", {
                    key: plan.id,
                    class: "cq-row cq-row--selectable",
                    onClick: ($event) => openPlan(plan)
                  }, [
                    vue.createElementVNode("div", _hoisted_46, [
                      vue.createElementVNode("span", null, vue.toDisplayString(plan.desc.slice(0, 1) || "研"), 1)
                    ]),
                    vue.createElementVNode("div", _hoisted_47, [
                      vue.createElementVNode("div", _hoisted_48, vue.toDisplayString(plan.name), 1),
                      plan.desc ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_49, vue.toDisplayString(plan.desc), 1)) : vue.createCommentVNode("", true)
                    ]),
                    _cache[18] || (_cache[18] = vue.createElementVNode("span", { class: "cq-link" }, "查看", -1))
                  ], 8, _hoisted_45);
                }), 128))
              ]))
            ], 64)) : (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 4 }, [
              vue.unref(loadingCandidates) && !vue.unref(candidates).length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_50, [
                vue.createVNode(vue.unref(LoadingOutlined)),
                _cache[19] || (_cache[19] = vue.createTextVNode(" 正在读取课程.. ", -1))
              ])) : !vue.unref(candidates).length && !vue.unref(candidateError) ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_51, [
                vue.createElementVNode("div", null, vue.toDisplayString(vue.unref(activeTrainingPlan) ? "这条研修下没有可加入队列的课程" : "还没有读取课程"), 1),
                !vue.unref(activeTrainingPlan) ? (vue.openBlock(), vue.createBlock(_component_a_button, {
                  key: 0,
                  type: "primary",
                  size: "small",
                  shape: "round",
                  onClick: _cache[4] || (_cache[4] = ($event) => vue.unref(queueStore).loadCandidates())
                }, {
                  default: vue.withCtx(() => [..._cache[20] || (_cache[20] = [
                    vue.createTextVNode("读取课程列表", -1)
                  ])]),
                  _: 1
                })) : vue.createCommentVNode("", true)
              ])) : vue.unref(candidates).length && !filteredCandidates.value.length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_52, "没有匹配「" + vue.toDisplayString(keyword.value) + "」的课程", 1)) : (vue.openBlock(), vue.createElementBlock("div", _hoisted_53, [
                (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(filteredCandidates.value, (course) => {
                  return vue.openBlock(), vue.createElementBlock("div", {
                    key: course.key,
                    class: vue.normalizeClass(["cq-row", "cq-row--selectable", { "cq-row--selected": orderOf(course.key) }]),
                    onClick: ($event) => vue.unref(queueStore).toggleCandidate(course.key)
                  }, [
                    vue.createElementVNode("div", _hoisted_55, [
                      course.cover && !brokenCovers[course.key] ? (vue.openBlock(), vue.createElementBlock("img", {
                        key: 0,
                        referrerpolicy: "no-referrer",
                        src: course.cover,
                        onError: ($event) => markBroken(course.key)
                      }, null, 40, _hoisted_56)) : (vue.openBlock(), vue.createElementBlock("span", _hoisted_57, vue.toDisplayString(course.name.slice(0, 1)), 1))
                    ]),
                    vue.createElementVNode("div", _hoisted_58, [
                      vue.createElementVNode("div", _hoisted_59, vue.toDisplayString(course.name), 1),
                      course.desc ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_60, vue.toDisplayString(course.desc), 1)) : vue.createCommentVNode("", true)
                    ]),
                    vue.createElementVNode("div", {
                      class: vue.normalizeClass(["cq-order", { "cq-order--on": orderOf(course.key) }])
                    }, vue.toDisplayString(orderOf(course.key) || ""), 3)
                  ], 10, _hoisted_54);
                }), 128))
              ])),
              vue.unref(candidates).length ? (vue.openBlock(), vue.createElementBlock("div", _hoisted_61, [
                vue.createElementVNode("div", _hoisted_62, [
                  vue.createElementVNode("span", null, [
                    _cache[21] || (_cache[21] = vue.createTextVNode("已选 ", -1)),
                    vue.createElementVNode("b", null, vue.toDisplayString(vue.unref(selectedKeys).length), 1),
                    vue.createTextVNode(" / " + vue.toDisplayString(vue.unref(candidates).length), 1)
                  ]),
                  vue.createElementVNode("a", {
                    class: "cq-link",
                    onClick: selectVisible
                  }, "全选" + vue.toDisplayString(keyword.value ? "结果" : ""), 1),
                  vue.unref(selectedKeys).length ? (vue.openBlock(), vue.createElementBlock("a", {
                    key: 0,
                    class: "cq-link",
                    onClick: _cache[5] || (_cache[5] = ($event) => vue.unref(queueStore).clearSelection())
                  }, "清空")) : vue.createCommentVNode("", true)
                ]),
                vue.createVNode(_component_a_button, {
                  type: "primary",
                  shape: "round",
                  loading: vue.unref(starting),
                  disabled: !vue.unref(selectedKeys).length || vue.unref(starting),
                  onClick: handleStart
                }, {
                  icon: vue.withCtx(() => [
                    vue.createVNode(vue.unref(CaretRightOutlined))
                  ]),
                  default: vue.withCtx(() => [
                    _cache[22] || (_cache[22] = vue.createTextVNode(" 开始学习 ", -1))
                  ]),
                  _: 1
                }, 8, ["loading", "disabled"])
              ])) : vue.createCommentVNode("", true)
            ], 64))
          ], 64))
        ]);
      };
    }
  });
  const CX_QUEUE_CONFIG = {
    courseList: {
      defaultOrigin: "https://mooc1-1.chaoxing.com",
      apiPath: "/mooc-ans/visit/courselistdata",
      // 仅在 mooc 接口不存在时使用
      mooc2ApiPath: "/mooc2-ans/visit/courselistdata",
      apiBody: {
        courseType: "1",
        courseFolderId: "0",
        baseEducation: "0",
        superstarClass: "",
        courseFolderSize: "0"
      },
      pagePath: "/visit/interaction",
      entryPath: "/mooc-ans/visit/stucoursemiddle",
      containerIframeSelector: "iframe#frame_content",
      // 个人空间左侧菜单上的课程入口，首页等页的 iframe 不是课程域名
      portalUrlSelector: "[dataurl]",
      itemSelector: "div.course, li.course",
      nameSelector: ".course-name",
      descSelector: ".course-info p",
      coverSelector: ".course-cover img",
      entryLinkSelector: 'a[href*="stucoursemiddle"]'
    },
    courseHome: {
      // 旧版 /mycourse/stu 与新版 Vue 课程主页 /fanyav3/stu
      pagePattern: /\/(mycourse|fanyav3)\/stu\?/i,
      // 新版主页没有 enc 隐藏字段，缺失的参数从地址栏读取
      urlParams: {
        courseId: ["courseid"],
        clazzId: ["clazzid", "classid"],
        cpi: ["cpi"],
        enc: ["enc", "stuenc"]
      },
      fields: {
        courseId: "#courseid",
        clazzId: "#clazzid",
        cpi: "#cpi",
        enc: "#enc",
        oldEnc: "#oldenc"
      },
      catalogPath: "/mooc2-ans/mycourse/studentcourse",
      catalogNavSelector: '[data-url*="studentcourse"]',
      catalogIframeKeyword: "studentcourse",
      chapterSelector: '.chapter_item[onclick*="toOld"]',
      finishedSelector: ".icon_yiwanc",
      pendingCountSelector: "input.knowledgeJobCount",
      pointsTextSelector: ".catalog_points_yi"
    },
    study: {
      defaultMooc1Domain: "https://mooc1.chaoxing.com",
      transferPath: "/mycourse/transfer",
      studyPath: "/mycourse/studentstudy"
    },
    training: {
      planListPath: "/plan/mytask/data",
      taskListPrefix: "/api/online/",
      studyPrefix: "/taskuser/resource/",
      // 研修页面的「刷新已学进度」，参数是任务列表里每门课的 id
      completePrefix: "/taskuser/complete/",
      pageSize: 50,
      maxPages: 20
    },
    timeout: 15e3
  };
  const COURSE_PLAN_TYPES = /* @__PURE__ */ new Set([1, 5]);
  const CLOSED_PLAN_STATUS = /* @__PURE__ */ new Set([3, -2, -1]);
  const isRecord$8 = (value) => typeof value === "object" && value !== null;
  const readString = (value) => {
    if (typeof value === "string") return value.trim();
    if (typeof value === "number" && Number.isFinite(value)) return String(value);
    return "";
  };
  const readNumber = (value) => {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim() && Number.isFinite(Number(value))) return Number(value);
    return null;
  };
  const formatHour = (value) => Number.isInteger(value) ? String(value) : String(Math.round(value * 10) / 10);
  const readQuery$1 = (url2, ...names2) => {
    const lowerNames = names2.map((name) => name.toLowerCase());
    for (const [key, value] of url2.searchParams) {
      if (lowerNames.includes(key.toLowerCase()) && value) return value;
    }
    return "";
  };
  const matchTrainingLocation = (href) => {
    let url2;
    try {
      url2 = new URL(href, location.href);
    } catch {
      return null;
    }
    const detail = url2.pathname.match(/^\/plan\/(\d+)\/train\/detail\/?$/);
    const planId = detail == null ? void 0 : detail[1];
    if (planId) return { origin: url2.origin, planId };
    const path = url2.pathname.replace(/\/$/, "") || "/";
    if (path === "/plan" || path === "/plan/online") return { origin: url2.origin, planId: null };
    return null;
  };
  const pickTrainingContext = (hrefs) => {
    const matched = hrefs.map((href) => matchTrainingLocation(href)).filter((item) => item !== null);
    const detail = matched.find((item) => item.planId);
    if (detail == null ? void 0 : detail.planId) return { origin: detail.origin, planId: detail.planId };
    const list = matched.find((item) => !item.planId);
    if (list) return { origin: list.origin, planId: null };
    return null;
  };
  const readPlanSeed = (value) => {
    if (!isRecord$8(value)) return null;
    const id = readString(value.id);
    const type = readNumber(value.type);
    if (!id || type === null) return null;
    return {
      id,
      subject: readString(value.subject),
      packageName: readString(value.planPackageSubject),
      type,
      hour: readNumber(value.hour) ?? 0,
      completeHour: readNumber(value.completeHour) ?? 0,
      completeStatus: readNumber(value.completeStatus) ?? 0,
      offlineFlag: readNumber(value.offlineFlag) ?? 0
    };
  };
  const parsePlanPage = (data) => {
    if (!isRecord$8(data) || data.code !== 1 || !isRecord$8(data.data)) return null;
    const plans = data.data.plans;
    if (!isRecord$8(plans) || !Array.isArray(plans.list)) return null;
    const list = plans.list.map((item) => readPlanSeed(item)).filter((item) => item !== null);
    return { list, total: readNumber(plans.total) ?? list.length };
  };
  const readApiError = (data) => {
    if (!isRecord$8(data)) return "研修数据格式不正确";
    return readString(data.message) || readString(data.msg) || "未能读取研修数据";
  };
  const planTypeName = (type) => type === 5 ? "选修课程" : "必修课程";
  const isOpenCoursePlan = (plan) => COURSE_PLAN_TYPES.has(plan.type) && plan.offlineFlag === 0 && !CLOSED_PLAN_STATUS.has(plan.completeStatus);
  const toTrainingPlan = (seed, origin) => {
    if (!COURSE_PLAN_TYPES.has(seed.type) || seed.offlineFlag !== 0) return null;
    const typeName = planTypeName(seed.type);
    const subjectText = seed.subject && seed.subject !== typeName && seed.subject.length <= 18 ? `${seed.subject} · ` : "";
    return {
      id: seed.id,
      name: seed.packageName || seed.subject || `研修 ${seed.id}`,
      desc: `${subjectText}${typeName} · ${formatHour(seed.completeHour)}/${formatHour(seed.hour)} 学时`,
      origin,
      open: isOpenCoursePlan(seed)
    };
  };
  const studyStateText = (check, complete) => {
    if (check === 3) return "已完成";
    if (complete >= 100) return "已学完";
    if (complete <= 0) return "未学习";
    return "学习中";
  };
  const scheduleText = (flag, check, status) => {
    if (flag !== 1 || check === 3 || status === null) return "";
    if (status === 0) return "未到开始时间";
    if (status < 0) return "已过截止时间";
    return "";
  };
  const readTask = (value) => {
    if (!isRecord$8(value)) return null;
    if (readNumber(value.type) !== 1) return null;
    const id = readString(value.id);
    const courseId = readString(value.typeId) || readString(value.courseId);
    const classId = readString(value.classId);
    if (!id || !courseId || !classId) return null;
    const check = readNumber(value.check);
    const complete = readNumber(value.complete) ?? 0;
    const hour = readNumber(value.hour) ?? 0;
    const schedule = scheduleText(readNumber(value.flag), check, readNumber(value.status));
    return {
      id,
      courseId,
      classId,
      name: readString(value.name) || readString(value.taskName) || `课程 ${courseId}`,
      cover: readString(value.cover),
      hour,
      earned: check === 3,
      pending: check !== 3 && complete < 100 && !schedule,
      stateText: schedule || studyStateText(check, complete)
    };
  };
  const parseTrainingTasks = (data) => {
    if (!isRecord$8(data) || data.code !== 1 || !isRecord$8(data.data) || !Array.isArray(data.data.tasks)) {
      return null;
    }
    return data.data.tasks.map((item) => readTask(item)).filter((item) => item !== null);
  };
  const absoluteCover = (cover) => {
    if (!cover) return "";
    if (cover.startsWith("//")) return `https:${cover}`;
    return cover;
  };
  const toTrainingCourse = (task, plan) => ({
    key: `train:${plan.id}:${task.id}`,
    name: task.name,
    desc: `${formatHour(task.hour)} 学时 · ${task.stateText}`,
    cover: absoluteCover(task.cover),
    entryUrl: "",
    meta: {
      source: "training",
      origin: plan.origin,
      planId: plan.id,
      taskId: task.id,
      courseId: task.courseId,
      classId: task.classId,
      earned: task.earned ? "1" : "0",
      pending: task.pending ? "1" : "0"
    }
  });
  const orderTrainingCourses = (courses) => {
    const pending = courses.filter((course) => course.meta.earned !== "1");
    const done = courses.filter((course) => course.meta.earned === "1");
    return [...pending, ...done];
  };
  const parseTrainingSyncEntries = (raw) => {
    if (!Array.isArray(raw)) return [];
    return raw.flatMap((item) => {
      if (!isRecord$8(item)) return [];
      const origin = readString(item.origin);
      const taskId = readString(item.taskId);
      return origin && taskId ? [{ origin, taskId }] : [];
    });
  };
  const readStudyTarget = (text) => {
    const trimmed = text.trim();
    if (!/^https?:\/\//i.test(trimmed)) {
      let message2 = "";
      try {
        const parsed = JSON.parse(trimmed);
        if (isRecord$8(parsed)) message2 = readString(parsed.message) || readString(parsed.msg);
      } catch {
        message2 = "";
      }
      throw new Error(message2 || "未能获取学习地址");
    }
    let url2;
    try {
      url2 = new URL(trimmed);
    } catch {
      throw new Error("学习地址无效");
    }
    const courseId = readQuery$1(url2, "courseid");
    const clazzId = readQuery$1(url2, "clazzid", "classid");
    const cpi = readQuery$1(url2, "cpi");
    if (!courseId || !clazzId) throw new Error("学习地址缺少课程参数");
    return { url: url2.href, courseId, clazzId, cpi };
  };
  const TRAINING_SYNC_KEY = "courseQueue:cxTrainingSync";
  const { courseList: LIST$1, courseHome: HOME, study: STUDY$1, training: TRAIN } = CX_QUEUE_CONFIG;
  const requestText = ({
    url: url2,
    method = "GET",
    data
  }) => new Promise((resolve, reject) => {
    _GM_xmlhttpRequest({
      url: url2,
      method,
      data,
      headers: data ? { "Content-Type": "application/x-www-form-urlencoded" } : void 0,
      timeout: CX_QUEUE_CONFIG.timeout,
      onload: (response) => {
        if (response.status < 200 || response.status >= 300) {
          reject(new Error(`请求失败（${response.status}）`));
          return;
        }
        resolve({ text: response.responseText || "", finalUrl: response.finalUrl || url2 });
      },
      onerror: () => reject(new Error("网络请求失败")),
      ontimeout: () => reject(new Error("请求超时"))
    });
  });
  const isLoginPage = (finalUrl, text) => finalUrl.includes("passport") || /<title>\s*用户登录/.test(text);
  const hasServerHost = (value) => "ServerHost" in value;
  const readServerHost = (win) => {
    if (!hasServerHost(win)) return "";
    const host = win.ServerHost;
    if (typeof host !== "object" || host === null || !("mooc1Domain" in host)) return "";
    const domain = host.mooc1Domain;
    return typeof domain === "string" ? domain : "";
  };
  const hasPlayingMedia = (doc) => {
    try {
      const mediaPlaying = Array.from(doc.querySelectorAll("video, audio")).some((media) => {
        if (!(media instanceof HTMLMediaElement)) return false;
        return !media.paused && !media.ended;
      });
      if (mediaPlaying) return true;
      return Array.from(doc.querySelectorAll("iframe")).some((iframe) => {
        if (!(iframe instanceof HTMLIFrameElement)) return false;
        try {
          const child = iframe.contentDocument;
          if (!child) return false;
          return hasPlayingMedia(child);
        } catch {
          return false;
        }
      });
    } catch {
      return false;
    }
  };
  class CxCourseQueueAdapter extends BasicCourseQueueAdapter {
    constructor() {
      super(...arguments);
      this.platform = "cx";
      this.platformName = "超星学习通";
      this.trainingPlanCache = null;
    }
    resolvePageRole(url2) {
      if (url2.includes(STUDY$1.studyPath)) return "study";
      if (HOME.pagePattern.test(url2)) return "courseHome";
      if (url2.includes("/base") || url2.includes(LIST$1.pagePath)) return "courseList";
      return "other";
    }
    getCourseKeyFromUrl(url2) {
      const courseId = this.readParam(url2, "courseid");
      const clazzId = this.readParam(url2, "clazzid", "classid");
      return courseId && clazzId ? `${courseId}_${clazzId}` : null;
    }
    getStartBlockers() {
      const setting = useSettingStore();
      const blockers = [];
      if (!isAnyAssistEnabled()) {
        blockers.push({
          message: "课程队列需要至少开启视频助手或答题助手（一键开启会同时开启两者）",
          enable: () => {
            setting.assistMode.video = true;
            setting.assistMode.answer = true;
          }
        });
      }
      if (!setting.config.basicConfig.autoChangeChapter.value) {
        blockers.push({
          message: "课程队列需要开启「自动切换章节」",
          enable: () => {
            setting.config.basicConfig.autoChangeChapter.value = true;
          }
        });
      }
      return blockers;
    }
    isActivelyStudying() {
      const topDocument = (_unsafeWindow.top ?? _unsafeWindow).document;
      return hasPlayingMedia(topDocument);
    }
    // 接口优先；接口变化或不可用时退回读取课程列表页本身，两者共用同一套解析
    async fetchCourseList() {
      const origin = this.getMooc1Origin();
      const sources = [
        {
          name: "接口",
          request: () => this.requestCourseListApi(origin)
        },
        {
          name: "课程列表页",
          request: () => requestText({ url: this.getCourseListPageUrl(origin) })
        }
      ];
      let lastError = "";
      for (const source of sources) {
        try {
          const { text, finalUrl } = await source.request();
          if (isLoginPage(finalUrl, text)) {
            return { courses: [], error: "登录状态已失效，请重新登录后再读取课程" };
          }
          const courses = this.parseCourseList(text, finalUrl);
          if (courses.length) return { courses, source: source.name };
          lastError = `${source.name}未解析到课程`;
        } catch (error) {
          const message2 = error instanceof Error ? error.message : "请求失败";
          lastError = `${source.name}读取失败：${message2}`;
        }
        console.warn("[courseQueue] 课程列表读取失败", source.name, lastError);
      }
      return { courses: [], error: `未能读取课程列表（${lastError}），平台页面可能已更新` };
    }
    async enterStudy(item) {
      const context = await this.readCourseHomeContext();
      if (!context) {
        return { type: "failed", reason: "未读取到课程参数", structural: true };
      }
      let catalog = null;
      try {
        catalog = await this.fetchCatalog(context);
      } catch (error) {
        console.warn("[courseQueue] 章节目录接口读取失败", error);
      }
      if (!(catalog == null ? void 0 : catalog.chapters.length)) {
        catalog = await this.readCatalogFromPage();
      }
      if (!(catalog == null ? void 0 : catalog.chapters.length)) {
        return { type: "failed", reason: "未能读取章节目录", structural: true };
      }
      const target = catalog.chapters.find((chapter) => chapter.state === "pending") || catalog.chapters.find((chapter) => chapter.state === "unknown");
      if (!target) {
        return { type: "finished", reason: "章节任务点均已完成" };
      }
      const url2 = this.buildStudyUrl({
        courseId: context.courseId || item.meta.courseId || "",
        clazzId: context.clazzId || item.meta.clazzId || "",
        cpi: catalog.cpi || context.cpi || item.meta.cpi || "",
        enc: catalog.oldEnc || context.oldEnc,
        chapterId: target.chapterId
      });
      if (!url2) {
        return { type: "failed", reason: "未能生成学习页面地址", structural: true };
      }
      return { type: "navigate", url: url2, label: target.title };
    }
    findTrainingContext() {
      return pickTrainingContext(this.collectFrameHrefs());
    }
    async fetchTrainingPlans(origin, refresh = false) {
      var _a;
      const synced = await this.flushTrainingSync(origin);
      if (!refresh && !synced && ((_a = this.trainingPlanCache) == null ? void 0 : _a.origin) === origin) {
        return { plans: this.trainingPlanCache.plans };
      }
      try {
        const plans = await this.loadTrainingPlans(origin);
        this.trainingPlanCache = { origin, plans };
        return { plans };
      } catch (error) {
        const message2 = error instanceof Error ? error.message : "未能读取研修任务";
        return { plans: [], error: message2 };
      }
    }
    async fetchTrainingCourses(plan) {
      await this.flushTrainingSync(plan.origin);
      try {
        const { text, finalUrl } = await this.requestTraining(
          plan.origin,
          `${plan.origin}${TRAIN.taskListPrefix}${plan.id}/task/list`
        );
        if (isLoginPage(finalUrl, text)) {
          return { courses: [], error: "登录状态已失效，请重新登录后再读取研修课程" };
        }
        const payload = JSON.parse(text);
        const tasks = parseTrainingTasks(payload);
        if (!tasks) return { courses: [], error: readApiError(payload) };
        if (!tasks.length) {
          return { courses: [], error: "这条研修下还没有可学习的课程。选修需要先在研修页面选课" };
        }
        return { courses: orderTrainingCourses(tasks.map((task) => toTrainingCourse(task, plan))), source: "研修" };
      } catch (error) {
        const message2 = error instanceof Error ? error.message : "未能读取研修课程";
        return { courses: [], error: message2 };
      }
    }
    // 任务列表里的 classId 不是课程主页地址上的 clazzid，必须用平台换地址接口拿到真正的入口
    async resolveTrainingEntry(course) {
      const { origin, courseId, classId, taskId } = course.meta;
      if (!origin || !courseId || !classId) throw new Error("研修课程参数不完整");
      if (taskId) await this.refreshTrainingComplete(origin, taskId).catch(() => false);
      const { text, finalUrl } = await this.requestTraining(
        origin,
        `${origin}${TRAIN.studyPrefix}${courseId}/${classId}/study`,
        "POST"
      );
      if (isLoginPage(finalUrl, text)) throw new QueueSetupError("登录状态已失效，请重新登录后再开始学习");
      const target = readStudyTarget(text);
      return {
        ...course,
        key: `${target.courseId}_${target.clazzId}`,
        entryUrl: target.url,
        meta: {
          ...course.meta,
          courseId: target.courseId,
          clazzId: target.clazzId,
          cpi: target.cpi
        }
      };
    }
    onCourseFinished(item) {
      const { source, origin, taskId } = item.meta;
      if (source !== "training" || !origin || !taskId) return;
      const entries = this.readTrainingSync();
      if (entries.some((entry) => entry.origin === origin && entry.taskId === taskId)) return;
      _GM_setValue(TRAINING_SYNC_KEY, JSON.stringify([...entries, { origin, taskId }]));
    }
    parseCourseList(html, baseUrl) {
      const doc = new DOMParser().parseFromString(html, "text/html");
      const courses = [];
      const seen = /* @__PURE__ */ new Set();
      const push = ({ courseId, clazzId, cpi, name, desc, cover, entryUrl }) => {
        if (!courseId || !clazzId || !cpi) return;
        const key = `${courseId}_${clazzId}`;
        if (seen.has(key)) return;
        seen.add(key);
        courses.push({
          key,
          name: name || `课程 ${courseId}`,
          desc,
          cover,
          entryUrl: entryUrl || this.buildEntryUrl(baseUrl, { courseId, clazzId, cpi }),
          meta: { courseId, clazzId, cpi }
        });
      };
      doc.querySelectorAll(LIST$1.itemSelector).forEach((element) => {
        var _a, _b;
        const href = ((_a = element.querySelector(LIST$1.entryLinkSelector)) == null ? void 0 : _a.getAttribute("href")) || "";
        const entryUrl = href ? new URL(href, baseUrl).href : "";
        const nameElement = element.querySelector(LIST$1.nameSelector);
        const descTexts = Array.from(element.querySelectorAll(LIST$1.descSelector)).map((node) => {
          var _a2;
          return ((_a2 = node.textContent) == null ? void 0 : _a2.trim()) || "";
        }).filter(Boolean);
        const coverSrc = ((_b = element.querySelector(LIST$1.coverSelector)) == null ? void 0 : _b.getAttribute("src")) || "";
        push({
          courseId: element.getAttribute("courseid") || this.readParam(entryUrl, "courseid"),
          clazzId: element.getAttribute("clazzid") || this.readParam(entryUrl, "clazzid"),
          cpi: element.getAttribute("personid") || this.readParam(entryUrl, "cpi"),
          name: ((nameElement == null ? void 0 : nameElement.getAttribute("title")) || (nameElement == null ? void 0 : nameElement.textContent) || "").trim(),
          desc: descTexts.slice(0, 2).join(" · "),
          cover: coverSrc ? new URL(coverSrc, baseUrl).href : "",
          entryUrl
        });
      });
      if (!courses.length) {
        doc.querySelectorAll(LIST$1.entryLinkSelector).forEach((link) => {
          const href = link.getAttribute("href");
          if (!href) return;
          const entryUrl = new URL(href, baseUrl).href;
          push({
            courseId: this.readParam(entryUrl, "courseid"),
            clazzId: this.readParam(entryUrl, "clazzid"),
            cpi: this.readParam(entryUrl, "cpi"),
            name: (link.getAttribute("title") || link.textContent || "").trim(),
            entryUrl
          });
        });
      }
      return courses;
    }
    async readCourseHomeContext() {
      for (let i = 0; i < 20; i++) {
        const context = {
          courseId: this.readField(HOME.fields.courseId, HOME.urlParams.courseId),
          clazzId: this.readField(HOME.fields.clazzId, HOME.urlParams.clazzId),
          cpi: this.readField(HOME.fields.cpi, HOME.urlParams.cpi),
          enc: this.readField(HOME.fields.enc, HOME.urlParams.enc),
          oldEnc: this.readField(HOME.fields.oldEnc, [])
        };
        if (context.courseId && context.clazzId && context.enc) return context;
        await sleep(0.5);
      }
      return null;
    }
    async fetchCatalog(context) {
      const params = new URLSearchParams({
        courseid: context.courseId,
        clazzid: context.clazzId,
        cpi: context.cpi,
        ut: "s",
        t: String(Date.now()),
        stuenc: context.enc
      });
      const response = await fetch(`${HOME.catalogPath}?${params}`, { credentials: "include" });
      if (!response.ok) throw new Error(`章节目录请求失败（${response.status}）`);
      const html = await response.text();
      return this.parseCatalog(new DOMParser().parseFromString(html, "text/html"), html);
    }
    // 接口不可用时打开页面上的章节栏目，从平台自己加载的目录中读取
    async readCatalogFromPage() {
      var _a;
      const findCatalogIframe = () => Array.from(document.querySelectorAll("iframe")).find(
        (iframe) => iframe instanceof HTMLIFrameElement && (iframe.getAttribute("src") || iframe.src || "").includes(HOME.catalogIframeKeyword)
      ) ?? null;
      if (!findCatalogIframe()) {
        const nav = document.querySelector(HOME.catalogNavSelector);
        if (nav instanceof HTMLElement) nav.click();
      }
      for (let i = 0; i < 20; i++) {
        await sleep(0.5);
        try {
          const doc = (_a = findCatalogIframe()) == null ? void 0 : _a.contentDocument;
          if (doc == null ? void 0 : doc.querySelector(HOME.chapterSelector)) {
            return this.parseCatalog(doc, doc.documentElement.innerHTML);
          }
        } catch {
          return null;
        }
      }
      return null;
    }
    parseCatalog(doc, html) {
      var _a, _b;
      const chapters = Array.from(doc.querySelectorAll(HOME.chapterSelector)).map((element) => {
        var _a2, _b2, _c, _d;
        const args = (_b2 = (_a2 = (element.getAttribute("onclick") || "").match(/toOld\(([^)]*)\)/)) == null ? void 0 : _a2[1]) == null ? void 0 : _b2.split(",").map((arg) => arg.trim().replace(/^['"]|['"]$/g, ""));
        const countNode = element.querySelector(HOME.pendingCountSelector);
        const countRaw = countNode instanceof HTMLInputElement ? countNode.value : "";
        const countValue = Number.parseInt(countRaw, 10);
        const pointsText = (_d = (_c = element.querySelector(HOME.pointsTextSelector)) == null ? void 0 : _c.textContent) == null ? void 0 : _d.trim();
        let state = "unknown";
        if (element.querySelector(HOME.finishedSelector)) state = "finished";
        else if (Number.isFinite(countValue)) state = countValue > 0 ? "pending" : "finished";
        else if (pointsText === "0") state = "finished";
        return {
          chapterId: (args == null ? void 0 : args[1]) || "",
          title: (element.getAttribute("title") || element.textContent || "").trim(),
          state
        };
      }).filter((chapter) => chapter.chapterId);
      return {
        chapters,
        oldEnc: ((_a = html.match(/var\s+enc\s*=\s*["'](\w+)["']/)) == null ? void 0 : _a[1]) || "",
        cpi: ((_b = html.match(/var\s+cpi\s*=\s*["']?(\d+)/)) == null ? void 0 : _b[1]) || ""
      };
    }
    buildStudyUrl({
      courseId,
      clazzId,
      cpi,
      enc,
      chapterId
    }) {
      if (!courseId || !clazzId || !cpi || !enc || !chapterId) return "";
      const host = readServerHost(_unsafeWindow);
      const mooc1Domain = (host || STUDY$1.defaultMooc1Domain).replace(/\/$/, "");
      const studyParams = new URLSearchParams({
        chapterId,
        courseId,
        clazzid: clazzId,
        cpi,
        enc,
        mooc2: "1",
        hidetype: "0",
        fanyaVersion: "0"
      });
      const transferParams = new URLSearchParams({
        moocId: courseId,
        clazzid: clazzId,
        linkTime: String(Date.now()),
        ut: "s",
        refer: `${mooc1Domain}${STUDY$1.studyPath}?${studyParams}`
      });
      return `${mooc1Domain}${STUDY$1.transferPath}?${transferParams}`;
    }
    buildEntryUrl(baseUrl, { courseId, clazzId, cpi }) {
      const origin = (() => {
        try {
          return new URL(baseUrl).origin;
        } catch {
          return LIST$1.defaultOrigin;
        }
      })();
      const params = new URLSearchParams({
        courseid: courseId,
        clazzid: clazzId,
        vc: "1",
        cpi,
        ismooc2: "1",
        v: "2"
      });
      return `${origin}${LIST$1.entryPath}?${params}`;
    }
    readField(selector, urlNames) {
      const node = document.querySelector(selector);
      if (node instanceof HTMLInputElement || node instanceof HTMLTextAreaElement) {
        const value = node.value.trim();
        if (value) return value;
      }
      return this.readParam(location.href, ...urlNames);
    }
    // 油猴直接请求研修域名时带不上页面里的登录状态，平台会返回「登录用户信息异常」或「您在该机构下没有账号」。
    // 请求必须发生在研修页面自己的环境里，和页面上的请求一致。
    async requestTraining(origin, url2, method = "GET") {
      const doc = this.findTrainingDocument(origin);
      if (!doc) throw new QueueSetupError("没有找到研修页面，请先打开研修中心");
      const id = `abc-train-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
      const holder = doc.createElement("div");
      holder.id = id;
      holder.hidden = true;
      doc.documentElement.appendChild(holder);
      const script = doc.createElement("script");
      script.textContent = `
      fetch(${JSON.stringify(url2)}, { method: ${JSON.stringify(method)}, credentials: "include" })
        .then((response) => response.text().then((text) => ({
          ok: response.ok,
          status: response.status,
          url: response.url,
          text
        })))
        .then((data) => {
          const node = document.getElementById(${JSON.stringify(id)});
          if (node) node.textContent = JSON.stringify(data);
        })
        .catch((error) => {
          const node = document.getElementById(${JSON.stringify(id)});
          if (node) node.textContent = JSON.stringify({ error: String(error && error.message ? error.message : error) });
        });
    `;
      doc.documentElement.appendChild(script);
      script.remove();
      try {
        for (let i = 0; i < 150; i += 1) {
          const raw = holder.textContent ?? "";
          if (raw) return this.readTrainingPayload(raw, url2);
          await sleep(0.1);
        }
        throw new Error("研修页面请求超时");
      } finally {
        holder.remove();
      }
    }
    readTrainingPayload(raw, url2) {
      let data;
      try {
        data = JSON.parse(raw);
      } catch {
        throw new Error("研修数据读取失败");
      }
      if (typeof data !== "object" || data === null) throw new Error("研修数据读取失败");
      if ("error" in data && typeof data.error === "string" && data.error) {
        throw new Error(data.error || "网络请求失败");
      }
      if (!("ok" in data) || data.ok !== true) {
        const status = "status" in data && typeof data.status === "number" ? data.status : 0;
        throw new Error(`请求失败（${status}）`);
      }
      return {
        text: "text" in data && typeof data.text === "string" ? data.text : "",
        finalUrl: "url" in data && typeof data.url === "string" ? data.url : url2
      };
    }
    async refreshTrainingComplete(origin, taskId) {
      const { text, finalUrl } = await this.requestTraining(origin, `${origin}${TRAIN.completePrefix}${taskId}`, "POST");
      return !isLoginPage(finalUrl, text);
    }
    readTrainingSync() {
      const raw = _GM_getValue(TRAINING_SYNC_KEY, "[]");
      if (typeof raw !== "string") return [];
      try {
        return parseTrainingSyncEntries(JSON.parse(raw));
      } catch {
        return [];
      }
    }
    // 返回本次同步成功的课程数；研修页面不在或请求失败的条目留到下次
    async flushTrainingSync(origin) {
      const entries = this.readTrainingSync();
      const targets = entries.filter((entry) => entry.origin === origin);
      if (!targets.length || !this.findTrainingDocument(origin)) return 0;
      const synced = /* @__PURE__ */ new Set();
      for (const entry of targets) {
        const ok = await this.refreshTrainingComplete(origin, entry.taskId).catch(() => false);
        if (ok) synced.add(entry.taskId);
      }
      if (!synced.size) return 0;
      const rest = this.readTrainingSync().filter((entry) => entry.origin !== origin || !synced.has(entry.taskId));
      _GM_setValue(TRAINING_SYNC_KEY, JSON.stringify(rest));
      useLogStore().insertLog(`已向研修中心同步 ${synced.size} 门课程的学习进度`);
      return synced.size;
    }
    findTrainingDocument(origin) {
      const matches = (target) => {
        try {
          return target.location.origin === origin;
        } catch {
          return false;
        }
      };
      if (matches(document)) return document;
      const walk = (current) => {
        for (const node of current.querySelectorAll("iframe, frame")) {
          if (!(node instanceof HTMLIFrameElement) && !(node instanceof HTMLFrameElement)) continue;
          try {
            const child = node.contentDocument;
            if (!child) continue;
            if (matches(child)) return child;
            const nested = walk(child);
            if (nested) return nested;
          } catch {
          }
        }
        return null;
      };
      return walk(document);
    }
    collectFrameHrefs() {
      const read = () => {
        const hrefs2 = [location.href];
        const visit = (doc) => {
          doc.querySelectorAll("iframe, frame").forEach((node) => {
            if (!(node instanceof HTMLIFrameElement) && !(node instanceof HTMLFrameElement)) return;
            const src = node.getAttribute("src") || "";
            if (src) {
              try {
                hrefs2.push(new URL(src, location.href).href);
              } catch {
              }
            }
            try {
              const child = node.contentDocument;
              if (!child) return;
              hrefs2.push(child.location.href);
              visit(child);
            } catch {
            }
          });
        };
        visit(document);
        return hrefs2;
      };
      const hrefs = read();
      if (pickTrainingContext(hrefs)) return hrefs;
      const pending = hrefs.some((href) => /teacher\d*\.chaoxing\.com|\/wfw\/space\/redirectUrl/.test(href));
      if (!pending) return hrefs;
      try {
        if (document.domain.endsWith("chaoxing.com")) document.domain = "chaoxing.com";
      } catch {
        return hrefs;
      }
      return read();
    }
    async loadTrainingPlans(origin) {
      const plans = [];
      const seen = /* @__PURE__ */ new Set();
      let fetched = 0;
      let total = Number.POSITIVE_INFINITY;
      for (let page = 1; page <= TRAIN.maxPages && fetched < total; page += 1) {
        const params = new URLSearchParams({
          page: String(page),
          pageSize: String(TRAIN.pageSize),
          type: "",
          modality: "",
          startDate: "",
          endDate: "",
          planPackageId: "",
          level: "",
          archived: "false",
          status: ""
        });
        const { text, finalUrl } = await this.requestTraining(origin, `${origin}${TRAIN.planListPath}?${params}`);
        if (isLoginPage(finalUrl, text)) throw new Error("登录状态已失效，请重新登录后再读取研修任务");
        const payload = JSON.parse(text);
        const parsed = parsePlanPage(payload);
        if (!parsed) throw new Error(readApiError(payload));
        total = parsed.total;
        fetched += parsed.list.length;
        if (!parsed.list.length) break;
        parsed.list.forEach((seed) => {
          const plan = toTrainingPlan(seed, origin);
          if (!plan || seen.has(plan.id)) return;
          seen.add(plan.id);
          plans.push(plan);
        });
      }
      return plans;
    }
    isMoocHost(url2) {
      try {
        return /^mooc/i.test(new URL(url2, location.href).hostname);
      } catch {
        return false;
      }
    }
    // 首页 iframe 是课表等其他站点，课程域名在左侧菜单的课程入口上
    getCoursePortalUrl() {
      const urls = [];
      const iframe = document.querySelector(LIST$1.containerIframeSelector);
      const iframeSrc = iframe instanceof HTMLIFrameElement ? iframe.src : "";
      if (iframeSrc) urls.push(iframeSrc);
      document.querySelectorAll(LIST$1.portalUrlSelector).forEach((element) => {
        const url2 = element.getAttribute("dataurl");
        if (url2) urls.push(url2);
      });
      return urls.find((url2) => this.isMoocHost(url2) && url2.includes(LIST$1.pagePath)) || urls.find((url2) => this.isMoocHost(url2)) || "";
    }
    getMooc1Origin() {
      const portalUrl = this.getCoursePortalUrl();
      if (portalUrl) {
        try {
          return new URL(portalUrl, location.href).origin;
        } catch {
        }
      }
      if (/^mooc/.test(location.hostname)) return location.origin;
      return LIST$1.defaultOrigin;
    }
    getCourseListPageUrl(origin) {
      const portalUrl = this.getCoursePortalUrl();
      if (portalUrl.includes(LIST$1.pagePath)) {
        try {
          return new URL(portalUrl, location.href).href;
        } catch {
        }
      }
      return origin + LIST$1.pagePath;
    }
    // 先走 mooc 接口；请求失败（接口不存在）时再尝试 mooc2
    async requestCourseListApi(origin) {
      const data = new URLSearchParams(LIST$1.apiBody).toString();
      const paths = [LIST$1.apiPath, LIST$1.mooc2ApiPath];
      let lastError = new Error("接口无可用地址");
      for (const path of paths) {
        try {
          return await requestText({
            url: origin + path,
            method: "POST",
            data
          });
        } catch (error) {
          lastError = error instanceof Error ? error : new Error("请求失败");
        }
      }
      throw lastError;
    }
  }
  const cxCourseQueueAdapter = new CxCourseQueueAdapter();
  const AI_CENTER_TYPES = {
    shareCourse: "share",
    mapCourse: "smart",
    hikeAiCourse: "hike"
  };
  const AI_CENTER_TYPE_LABELS = {
    shareCourse: "共享课",
    mapCourse: "智慧课程",
    hikeAiCourse: "AI智课"
  };
  const ZHS_QUEUE_CONFIG = {
    courseList: {
      host: "onlineweb.zhihuishu.com",
      pagePath: "/onlinestuh5",
      pageUrl: "https://onlineweb.zhihuishu.com/onlinestuh5",
      componentName: "courseList",
      pageSize: 50,
      maxPages: 10,
      // 进行中的共享课
      shareStatus: 0,
      // 「智慧课程」板块的「进行中」标签
      smartStatus: 3
    },
    // 部分学校的在线学堂会被强制跳转到 polymas 新版「AI智慧课程中心」，课程列表改由该页面读取
    aiCenter: {
      host: "hike-teaching-center.polymas.com",
      pagePath: "/stu-hike/agent-course-hike/ai-course-center",
      apiBase: "https://cloudapi.polymas.com",
      identityPath: "/oauth/token/getIdentity",
      coursePath: "/student-course/student/index/queryStudentCourse",
      tokenCookie: "ai-poly",
      // 「我学的课」默认展示的进行中课程
      courseStatus: 2,
      types: AI_CENTER_TYPES,
      typeLabels: AI_CENTER_TYPE_LABELS
    },
    // AI智课：课程主页 /{应用前缀}/agent-course-full/{courseId}/stu/course-home，学习页结构见 hikeStudyConfig
    hike: {
      host: "hike-teaching-center.polymas.com",
      courseType: "hikeAiCourse",
      // 在线学堂「AI智课」列表的进行中课程
      listStatus: 2,
      // 与其他课程的 courseId 区分开，避免队列中出现重复的课程标识
      keyPrefix: "hike:"
    },
    study: {
      courseParam: "recruitAndCourseId",
      // 无法读取平台跳转地址时使用的通用共享课学习页
      fallbackUrl: "https://studyvideoh5.zhihuishu.com/stuStudy?recruitAndCourseId="
    },
    // 智慧课程（新形态课程）：主页 /singleCourse/{模块}/{courseId}/{classId}，学习页 /learnPage/{courseId}/{nodeUid}/{classId}
    smart: {
      hosts: ["ai-smart-course-student-pro.zhihuishu.com", "smartcoursestudent.zhihuishu.com"],
      homePrefix: "/singleCourse/",
      studyPrefix: "/learnPage/",
      knowledgeItem: ".item-content",
      knowledgeIdAttr: "knowledgeid",
      knowledgeProgress: ".progress-num",
      knowledgeTitle: ".item-title",
      knowledgeMastery: ".item-top-right .el-progress",
      // 掌握度达到该值才视为该知识点完成
      masteryThreshold: 80
    },
    // 掌握度练习链路：学习页「去提升」→ 掌握度历史页「去提升」→ 作业页提交 → 结果页 /point/{courseId}/...
    mastery: {
      learnPercent: ".simplified-mastery__percent",
      learnImprove: ".simplified-mastery__action",
      historyPrefix: "/masteryHistory/",
      historyImprove: ".improve-btn",
      resultPrefix: "/point/",
      resultPercent: ".charts-label-rate",
      examHost: "studentexamcomh5.zhihuishu.com",
      // 每次练习的题目相同，错题答案不变时重复练习无法提升，限制次数避免来回跳转
      maxAttempts: 3,
      recordHours: 12,
      // 超过该时长仍未回到结果页，视为本次练习已中断
      taskTimeoutMinutes: 30
    },
    // 翻转课（校内课）：资源列表页 wenda.../studyResource?courseId=，点击资源后新开 sourceLearning 学习页
    flip: {
      homeHost: "wenda.zhihuishu.com",
      homePath: "/stu/courseInfo/studyResource",
      homeUrl: "https://wenda.zhihuishu.com/stu/courseInfo/studyResource?courseId=",
      studyHost: "hike.zhihuishu.com",
      studyPath: "/aidedteaching/sourceLearning",
      courseParam: "courseId",
      // 与智慧课程的 courseId 区分开，避免队列中出现重复的课程标识
      keyPrefix: "flip:",
      fileItem: ".file-item",
      fileName: ".file-name",
      fileDone: ".file-rate .zhihuishu-wancheng"
    },
    // 读取单门课程跳转地址的等待时长（秒）
    resolveTimeout: 6,
    // 智慧课程主页加载知识点列表、点击后进入学习页的等待时长（秒）
    smartHomeTimeout: 20
  };
  const LOGIN_COOKIE = "CASLOGC";
  const readCookie$1 = (name) => {
    const prefix = `${name}=`;
    const item = document.cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith(prefix));
    return item ? item.slice(prefix.length) : "";
  };
  const getZhsUserId = () => {
    const raw = readCookie$1(LOGIN_COOKIE);
    if (!raw) return "";
    try {
      const parsed = JSON.parse(decodeURIComponent(raw));
      if (typeof parsed !== "object" || parsed === null || !("userId" in parsed)) return "";
      const { userId } = parsed;
      return typeof userId === "number" || typeof userId === "string" ? String(userId) : "";
    } catch {
      return "";
    }
  };
  const { smart: SMART$3, mastery: MASTERY$4 } = ZHS_QUEUE_CONFIG;
  const STORAGE_KEY$2 = "zhsMasteryTask";
  const isObject$1 = (value) => typeof value === "object" && value !== null;
  const isImproveTask = (value) => isObject$1(value) && typeof value.courseId === "string" && typeof value.knowledgeId === "string" && typeof value.name === "string" && typeof value.returnUrl === "string" && typeof value.startedAt === "number";
  const isImproveRecord$1 = (value) => isObject$1(value) && typeof value.count === "number" && typeof value.before === "number" && typeof value.at === "number";
  const isScanMode = (value) => value === "page" || value === "";
  const isMasteryScan = (value) => isObject$1(value) && typeof value.courseId === "string" && isScanMode(value.mode) && Array.isArray(value.picked) && value.picked.every((id) => typeof id === "string") && typeof value.startedAt === "number";
  const load = () => {
    const state = { active: null, scan: null, records: {} };
    const raw = _GM_getValue(STORAGE_KEY$2, "");
    if (typeof raw !== "string" || !raw) return state;
    try {
      const parsed = JSON.parse(raw);
      if (!isObject$1(parsed)) return state;
      if (isImproveTask(parsed.active)) state.active = parsed.active;
      if (isMasteryScan(parsed.scan)) state.scan = parsed.scan;
      if (isObject$1(parsed.records)) {
        for (const [id, record] of Object.entries(parsed.records)) {
          if (isImproveRecord$1(record)) state.records[id] = record;
        }
      }
    } catch {
    }
    return state;
  };
  const isFresh = (startedAt) => Date.now() - startedAt <= MASTERY$4.taskTimeoutMinutes * 60 * 1e3;
  const save = (state) => {
    const expireAt = Date.now() - MASTERY$4.recordHours * 3600 * 1e3;
    for (const [id, record] of Object.entries(state.records)) {
      if (record.at < expireAt) delete state.records[id];
    }
    _GM_setValue(STORAGE_KEY$2, JSON.stringify(state));
  };
  const parsePercent$1 = (text) => {
    const value = parseInt(String(text ?? "").replace(/[^\d]/g, ""), 10);
    return Number.isNaN(value) ? null : value;
  };
  const getImproveBlocker = () => {
    const setting = useSettingStore();
    const { autoAnswer, autoSubmit } = setting.config.basicConfig;
    if (!setting.config.zhsConfig.autoMastery.value) return "已在智慧树设置中关闭";
    if (!isAssistEnabled("answer")) return "需要开启答题助手";
    if (!autoAnswer.value) return "需要开启「自动答题」";
    if (!autoSubmit.value) return "需要开启「自动提交」";
    return "";
  };
  const recordKey = (knowledgeId) => `${getZhsUserId()}:${knowledgeId}`;
  const canImprove$1 = (knowledgeId, mastery) => {
    if (!knowledgeId || mastery === null) return false;
    const record = load().records[recordKey(knowledgeId)];
    if (!record) return true;
    return record.count < MASTERY$4.maxAttempts && mastery > record.before;
  };
  const beginImprove = ({ courseId, knowledgeId, name, mastery, returnUrl }) => {
    const state = load();
    const key = recordKey(knowledgeId);
    const record = state.records[key];
    const count = ((record == null ? void 0 : record.count) || 0) + 1;
    state.records[key] = { count, before: mastery, at: Date.now() };
    state.active = { courseId, knowledgeId, name, returnUrl, startedAt: Date.now() };
    if (state.scan) state.scan.picked = state.scan.picked.filter((id) => id !== knowledgeId);
    save(state);
    return count;
  };
  const getActiveImprove = () => {
    const { active: active2 } = load();
    return active2 && isFresh(active2.startedAt) ? active2 : null;
  };
  const readKnowledgeCards = () => Array.from(document.querySelectorAll(SMART$3.knowledgeItem)).filter((el) => el instanceof HTMLElement).map((el) => {
    var _a, _b, _c;
    const ring = el.querySelector(SMART$3.knowledgeMastery);
    return {
      el,
      id: el.getAttribute(SMART$3.knowledgeIdAttr) || "",
      name: ((_b = (_a = el.querySelector(SMART$3.knowledgeTitle)) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim()) || el.innerText.split("\n")[0].trim(),
      progress: parsePercent$1((_c = el.querySelector(SMART$3.knowledgeProgress)) == null ? void 0 : _c.textContent),
      mastery: ring ? parsePercent$1(ring.getAttribute("aria-valuenow") ?? ring.textContent) : null
    };
  });
  const isLowMastery$1 = (card) => card.mastery !== null && card.mastery < SMART$3.masteryThreshold;
  const startScan = (courseId, mode) => {
    const state = load();
    const scan = state.scan;
    if (scan && scan.courseId === courseId && scan.mode === mode && isFresh(scan.startedAt)) return;
    state.scan = { courseId, mode, picked: [], startedAt: Date.now() };
    save(state);
  };
  const getScan = (courseId) => {
    const { scan } = load();
    return scan && scan.courseId === courseId && isFresh(scan.startedAt) ? scan : null;
  };
  const endScan = () => {
    const state = load();
    state.scan = null;
    save(state);
  };
  const pickImproveTarget = (courseId, cards) => {
    var _a;
    const state = load();
    const scan = ((_a = state.scan) == null ? void 0 : _a.courseId) === courseId && isFresh(state.scan.startedAt) ? state.scan : { courseId, mode: "", picked: [], startedAt: Date.now() };
    const target = cards.find(
      (card) => isLowMastery$1(card) && !scan.picked.includes(card.id) && canImprove$1(card.id, card.mastery)
    );
    if (target) {
      scan.picked.push(target.id);
      state.scan = scan;
      save(state);
    }
    return target || null;
  };
  const finishImprove = () => {
    const state = load();
    const active2 = state.active;
    state.active = null;
    save(state);
    return active2;
  };
  const HIKE_STUDY = {
    apiBase: "https://cloudapi.polymas.com",
    tokenCookie: "ai-poly",
    // 学校定制域下前缀是 /custom-stu-hike/，通用入口是 /stu-hike/，两者后面的路径相同
    courseMarker: "agent-course-full",
    detailPath: "/stu/study/resource-detail",
    previewPath: "/resource/online/preview",
    previewIframe: "#previewIframe",
    treeNode: ".el-tree-node",
    treeNodeTitle: ".file-name",
    treeNodeLock: ".aloha-icon-resource-lock",
    // 播放器在页面隐藏时会自行暂停，倍速被直接改写后也会改回自己的值，两者都要持续纠正
    maxRate: 1.5,
    maxReplayTimes: 3,
    // 播放中查询完成状态的间隔（秒）
    progressCheckSeconds: 30,
    // 非音视频资源打开后等待平台记录的时长（秒）
    documentWaitSeconds: 15,
    // 等待视频页脚本就绪的时长（秒）
    previewReadyTimeout: 60,
    mediaSuffixes: ["mp4", "mov", "m4v", "flv", "avi", "wmv", "mkv", "webm", "mp3", "m4a", "wav", "aac", "ogg"]
  };
  const HIKE_MESSAGE_SOURCE = {
    preview: "abc-hike-preview",
    study: "abc-hike-study"
  };
  const isRecord$7 = (value) => typeof value === "object" && value !== null;
  const PREVIEW_EVENTS = ["ready", "ended"];
  const STUDY_COMMANDS = ["start", "replay", "stop"];
  const isPreviewMessage = (data) => isRecord$7(data) && data.source === HIKE_MESSAGE_SOURCE.preview && typeof data.event === "string" && PREVIEW_EVENTS.includes(data.event) && typeof data.fileId === "string" && typeof data.duration === "number" && typeof data.currentTime === "number";
  const isStudyMessage = (data) => isRecord$7(data) && data.source === HIKE_MESSAGE_SOURCE.study && typeof data.command === "string" && STUDY_COMMANDS.includes(data.command) && typeof data.fileId === "string" && typeof data.rate === "number";
  const isPolymasOrigin = (origin) => {
    try {
      const { hostname, protocol } = new URL(origin);
      return protocol === "https:" && (hostname === "polymas.com" || hostname.endsWith(".polymas.com"));
    } catch {
      return false;
    }
  };
  const isHikePreviewUrl = (url2) => {
    try {
      const parsed = new URL(url2);
      return isPolymasOrigin(parsed.origin) && parsed.pathname.startsWith(HIKE_STUDY.previewPath);
    } catch {
      return false;
    }
  };
  const isRecord$6 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
  const toText$2 = (value) => typeof value === "string" ? value : typeof value === "number" ? String(value) : "";
  const toRecords$2 = (value) => Array.isArray(value) ? value.filter(isRecord$6) : [];
  const readToken$1 = () => {
    const match = document.cookie.match(new RegExp(`(?:^|; )${HIKE_STUDY.tokenCookie}=([^;]*)`));
    return match ? decodeURIComponent(match[1]) : "";
  };
  const request = async (path, body) => {
    const token = readToken$1();
    if (!token) throw new Error("未读取到登录信息，请刷新页面后重试");
    const response = await fetch(HIKE_STUDY.apiBase + path, {
      method: body ? "POST" : "GET",
      headers: {
        Accept: "application/json, text/plain, */*",
        Authorization: token,
        ...body ? { "Content-Type": "application/json; charset=utf-8" } : {}
      },
      body: body ? JSON.stringify(body) : void 0
    });
    if (!response.ok) throw new Error(`接口返回异常（HTTP ${response.status}）`);
    const json = await response.json();
    if (!isRecord$6(json) || Number(json.code) !== 200) {
      const msg = isRecord$6(json) ? toText$2(json.msg) : "";
      throw new Error(msg || "接口返回数据格式不正确");
    }
    return json.data;
  };
  const readCurrentTerm = async (courseId) => {
    const terms = toRecords$2(await request("/student-course/student/term/list", { courseId }));
    const term = terms.find((item) => Number(item.isCurrent) === 1) ?? terms[0];
    const value = term ? toText$2(term.term) : "";
    if (!value) throw new Error("未读取到课程学期");
    return value;
  };
  const readClassId = async (courseId, term) => {
    const classes = toRecords$2(await request("/student-course/student/classList", { courseId, term: Number(term) }));
    const classId = classes[0] ? toText$2(classes[0].classId) : "";
    if (!classId) throw new Error("未读取到所在班级");
    return classId;
  };
  const readLibraryFolderId = async (courseId, term) => {
    const params = new URLSearchParams({ courseId, term });
    const id = toText$2(await request(`/teacher-course/library/course/findStudyLibraryByCourseId?${params}`));
    if (!id) throw new Error("未读取到课程学习资源目录");
    return id;
  };
  const readHikeUrlIds = (url2) => {
    let segments;
    try {
      segments = new URL(url2).pathname.split("/").filter(Boolean);
    } catch {
      return null;
    }
    const index = segments.indexOf(HIKE_STUDY.courseMarker);
    const courseId = index >= 0 ? segments[index + 1] ?? "" : "";
    if (!courseId) return null;
    const rest = segments.slice(index + 2);
    const stuIndex = rest.indexOf("stu");
    const ids = stuIndex === 3 ? rest.slice(0, 3) : [];
    return {
      courseId,
      libraryFolderId: ids[0] ?? "",
      resourceId: ids[1] ?? "",
      classId: ids[2] ?? ""
    };
  };
  const loadHikeStudyContext = async (ids) => {
    const term = await readCurrentTerm(ids.courseId);
    const [classId, libraryFolderId] = await Promise.all([
      ids.classId || readClassId(ids.courseId, term),
      ids.libraryFolderId || readLibraryFolderId(ids.courseId, term)
    ]);
    return { courseId: ids.courseId, term, classId, libraryFolderId };
  };
  const readResource = (node) => {
    const detail = isRecord$6(node.detail) ? node.detail : {};
    const percent = Number(node.completePercentage);
    return {
      id: toText$2(node.nodeId),
      title: toText$2(detail.title) || "未命名资源",
      suffix: toText$2(detail.bizSuffix).toLowerCase(),
      finished: node.isFinished === true,
      locked: node.lock === true,
      required: node.isRequire === true,
      percent: node.completePercentage == null || Number.isNaN(percent) ? null : percent
    };
  };
  const fetchHikeResources = async (context) => {
    const data = await request("/student-course/study/student/resource/queryTree", {
      libraryFolderId: context.libraryFolderId,
      classId: context.classId,
      courseId: context.courseId,
      term: Number(context.term)
    });
    const resources = [];
    const walk = (nodes) => {
      for (const node of nodes) {
        if (Number(node.type) === 2) resources.push(readResource(node));
        walk(toRecords$2(node.children));
      }
    };
    walk(toRecords$2(data));
    return resources.filter((item) => item.id);
  };
  const isMediaResource = (resource) => HIKE_STUDY.mediaSuffixes.includes(resource.suffix);
  const getStudyTargets = (resources) => {
    const required = resources.filter((item) => item.required);
    return required.length ? required : resources;
  };
  const buildHikeDetailUrl = (baseUrl, context, resourceId) => {
    const parsed = new URL(baseUrl);
    const segments = parsed.pathname.split("/").filter(Boolean);
    const index = segments.indexOf(HIKE_STUDY.courseMarker);
    const prefix = index >= 0 ? segments.slice(0, index + 1) : [HIKE_STUDY.courseMarker];
    const path = [...prefix, context.courseId, context.libraryFolderId, resourceId, context.classId].join("/");
    return `${parsed.origin}/${path}${HIKE_STUDY.detailPath}`;
  };
  const {
    courseList: LIST,
    aiCenter: AI_CENTER,
    hike: HIKE,
    study: STUDY,
    smart: SMART$2,
    mastery: MASTERY$3,
    flip: FLIP
  } = ZHS_QUEUE_CONFIG;
  const isRecord$5 = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
  const isCallable = (value) => typeof value === "function";
  const toText$1 = (value) => typeof value === "string" ? value : typeof value === "number" ? String(value) : "";
  const toRecords$1 = (value) => Array.isArray(value) ? value.filter(isRecord$5) : [];
  const errorText = (error) => error instanceof Error ? error.message : String(error);
  const responseMessage = (response, codeKey) => {
    if (!isRecord$5(response)) return "接口返回异常（无响应）";
    return toText$1(response.message) || toText$1(response.msg) || `接口返回异常（${toText$1(response[codeKey]) || "无响应"}）`;
  };
  const getVm = (el) => {
    const vm = el.__vue__;
    return isRecord$5(vm) ? vm : null;
  };
  const findComponent = (match) => {
    for (const el of _unsafeWindow.document.querySelectorAll("*")) {
      const vm = getVm(el);
      if (vm && match(vm)) return vm;
    }
    return null;
  };
  const getComponentName = (vm) => {
    const options = vm.$options;
    return isRecord$5(options) ? toText$1(options.name) : "";
  };
  const hasApi = (vm, name) => isRecord$5(vm.$api) && isCallable(vm.$api[name]);
  const callApi = async (vm, name, params) => {
    const api = vm.$api;
    const method = isRecord$5(api) ? api[name] : void 0;
    if (!isRecord$5(api) || !isCallable(method)) throw new Error("平台接口已变更");
    return await method.call(api, params);
  };
  const parseUrl = (url2) => {
    try {
      return new URL(url2, location.href);
    } catch {
      return null;
    }
  };
  const isSmartUrl = (parsed) => Boolean(parsed) && SMART$2.hosts.includes((parsed == null ? void 0 : parsed.hostname) ?? "");
  const isMasteryExamUrl = (parsed) => (parsed == null ? void 0 : parsed.hostname) === MASTERY$3.examHost;
  const isAiCenterUrl = (parsed) => (parsed == null ? void 0 : parsed.hostname) === AI_CENTER.host && parsed.pathname.startsWith(AI_CENTER.pagePath);
  const isHikeCourseUrl = (parsed) => (parsed == null ? void 0 : parsed.hostname) === HIKE.host && parsed.pathname.split("/").includes(HIKE_STUDY.courseMarker);
  const readCookie = (name) => {
    for (const part of _unsafeWindow.document.cookie.split(";")) {
      const index = part.indexOf("=");
      if (index > -1 && part.slice(0, index).trim() === name) {
        return decodeURIComponent(part.slice(index + 1).trim());
      }
    }
    return "";
  };
  const isFlipHomeUrl = (parsed) => (parsed == null ? void 0 : parsed.hostname) === FLIP.homeHost && parsed.pathname.startsWith(FLIP.homePath);
  const isFlipStudyUrl = (parsed) => (parsed == null ? void 0 : parsed.hostname) === FLIP.studyHost && parsed.pathname.startsWith(FLIP.studyPath);
  const parsePercent = (text) => {
    const value = parseInt(String(text ?? "").replace(/[^\d]/g, ""), 10);
    return Number.isNaN(value) ? null : value;
  };
  const isNavigationLike = (value) => isRecord$5(value) && isCallable(value.addEventListener) && isCallable(value.removeEventListener);
  const joinDesc = (parts) => parts.filter(Boolean).join(" · ");
  class ZhsCourseQueueAdapter extends BasicCourseQueueAdapter {
    constructor() {
      super(...arguments);
      this.platform = "zhs";
      this.platformName = "智慧树";
      this.isSpa = true;
    }
    // 共享课从课程列表直接进入学习页；智慧课程需要先进入课程主页挑选未完成的知识点
    resolvePageRole(url2) {
      const parsed = parseUrl(url2);
      if (!parsed) return "other";
      if (parsed.hostname === LIST.host && parsed.pathname.startsWith(LIST.pagePath)) {
        return "courseList";
      }
      if (isAiCenterUrl(parsed)) return "courseList";
      if (isHikeCourseUrl(parsed)) {
        if (!this.getCourseKeyFromUrl(url2)) return "other";
        return parsed.pathname.includes(HIKE_STUDY.detailPath) ? "study" : "courseHome";
      }
      if (isSmartUrl(parsed)) {
        if (!this.getCourseKeyFromUrl(url2)) return "other";
        if (parsed.pathname.startsWith(SMART$2.homePrefix)) return "courseHome";
        return "study";
      }
      if (isMasteryExamUrl(parsed)) {
        return this.getCourseKeyFromUrl(url2) ? "study" : "other";
      }
      if (isFlipHomeUrl(parsed)) {
        return this.getCourseKeyFromUrl(url2) ? "courseHome" : "other";
      }
      return this.getCourseKeyFromUrl(url2) ? "study" : "other";
    }
    getCourseKeyFromUrl(url2) {
      var _a;
      const parsed = parseUrl(url2);
      if (!parsed) return null;
      if (isHikeCourseUrl(parsed)) {
        const courseId = (_a = readHikeUrlIds(parsed.href)) == null ? void 0 : _a.courseId;
        return courseId ? HIKE.keyPrefix + courseId : null;
      }
      if (isFlipHomeUrl(parsed) || isFlipStudyUrl(parsed)) {
        const courseId = this.readParam(url2, FLIP.courseParam);
        return courseId ? FLIP.keyPrefix + courseId : null;
      }
      if (isSmartUrl(parsed)) {
        const segments = parsed.pathname.split("/").filter(Boolean);
        const prefix = `/${segments[0]}/`;
        if (prefix === SMART$2.homePrefix) return segments[2] || null;
        if ([SMART$2.studyPrefix, MASTERY$3.historyPrefix, MASTERY$3.resultPrefix].includes(prefix)) {
          return segments[1] || null;
        }
        return null;
      }
      if (isMasteryExamUrl(parsed)) {
        const task = getActiveImprove();
        return task && parsed.pathname.split("/").includes(task.courseId) ? task.courseId : null;
      }
      return this.readParam(url2, STUDY.courseParam) || null;
    }
    getStartBlockers() {
      const setting = useSettingStore();
      const blockers = [];
      if (!isAssistEnabled("video")) {
        blockers.push({
          message: "智慧树课程队列需要开启视频助手",
          enable: () => {
            setting.assistMode.video = true;
          }
        });
      }
      if (!setting.config.basicConfig.autoChangeChapter.value) {
        blockers.push({
          message: "课程队列需要开启「自动切换章节」",
          enable: () => {
            setting.config.basicConfig.autoChangeChapter.value = true;
          }
        });
      }
      return blockers;
    }
    isActivelyStudying() {
      return Array.from(document.querySelectorAll("video, audio")).some(
        (media) => !media.paused && !media.ended
      );
    }
    async fetchCourseList() {
      if (isAiCenterUrl(parseUrl(location.href))) {
        try {
          const courses2 = await this.loadAiCenterCourses();
          if (!courses2.length) return { courses: [], error: "AI智慧课程中心没有进行中的课程" };
          return { courses: courses2, source: "AI智慧课程中心" };
        } catch (error) {
          return { courses: [], error: `AI智慧课程中心课程读取失败：${errorText(error)}` };
        }
      }
      if (this.resolvePageRole(location.href) !== "courseList") {
        return {
          courses: [],
          error: "请前往智慧树「在线学堂」学生首页读取课程列表",
          errorUrl: LIST.pageUrl
        };
      }
      const vm = await this.waitForCourseListComponent();
      if (!vm || !isRecord$5(vm.$api)) {
        return { courses: [], error: "未找到课程列表组件，平台页面可能已更新" };
      }
      const sources = [
        { name: "共享课", load: () => this.loadShareCourses(vm) },
        { name: "智慧课程", load: () => this.loadSmartCourses(vm) },
        { name: "翻转课", load: () => this.loadFlipCourses(vm) },
        { name: "AI智课", load: () => this.loadAgentCourses(vm) }
      ];
      const courses = [];
      const loadedSources = [];
      const errors = [];
      const seen = /* @__PURE__ */ new Set();
      for (const source of sources) {
        let list;
        try {
          list = await source.load();
        } catch (error) {
          errors.push(`${source.name}读取失败：${errorText(error)}`);
          continue;
        }
        if (list.length) loadedSources.push(source.name);
        for (const course of list) {
          if (seen.has(course.key)) continue;
          seen.add(course.key);
          courses.push(course);
        }
      }
      if (!courses.length) {
        return { courses: [], error: errors.join("；") || "没有进行中的共享课、智慧课程、翻转课或 AI智课" };
      }
      return { courses, source: loadedSources.join("、") };
    }
    async enterStudy(item) {
      const parsed = parseUrl(item.entryUrl);
      if (isHikeCourseUrl(parsed)) return this.enterHikeStudy();
      if (isFlipHomeUrl(parsed)) return this.enterFlipStudy();
      if (!isSmartUrl(parsed)) {
        return { type: "navigate", url: item.entryUrl };
      }
      return this.enterSmartStudy();
    }
    // 课程主页和资源树页都不直接列出完成状态，按资源树接口挑第一个可学的资源，直接进入它的学习页
    async enterHikeStudy() {
      const ids = readHikeUrlIds(location.href);
      if (!ids) return { type: "failed", reason: "未能从课程地址中读取课程信息", structural: true };
      const context = await loadHikeStudyContext(ids);
      const targets = getStudyTargets(await fetchHikeResources(context));
      if (!targets.length) {
        return { type: "failed", reason: "未读取到课程学习资源", structural: true };
      }
      const target = targets.find((resource) => !resource.finished && !resource.locked);
      if (target) {
        return { type: "navigate", url: buildHikeDetailUrl(location.href, context, target.id), label: target.title };
      }
      const unfinished = targets.filter((resource) => !resource.finished).length;
      if (!unfinished) return { type: "finished", reason: "全部学习资源已完成" };
      return { type: "failed", reason: `仍有 ${unfinished} 个学习资源尚未解锁` };
    }
    // 资源条目点击后由平台 window.open 新开学习页，拦下这次调用改为在当前页跳转，保证队列执行权不丢失
    async enterFlipStudy() {
      var _a, _b;
      const timeout = ZHS_QUEUE_CONFIG.smartHomeTimeout;
      let items = [];
      for (let i = 0; i < timeout * 2; i++) {
        items = Array.from(document.querySelectorAll(FLIP.fileItem));
        if (items.length) break;
        await sleep(0.5);
      }
      if (!items.length) {
        return { type: "failed", reason: "未读取到课程学习资源列表", structural: true };
      }
      const target = items.find((item) => !item.querySelector(FLIP.fileDone));
      if (!target) {
        return { type: "finished", reason: "全部学习资源已完成" };
      }
      const label = ((_b = (_a = target.querySelector(FLIP.fileName)) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim()) || "";
      const url2 = await new Promise((resolve) => {
        const originalOpen = _unsafeWindow.open;
        let timer;
        const finish = (value) => {
          window.clearTimeout(timer);
          _unsafeWindow.open = originalOpen;
          resolve(value);
        };
        _unsafeWindow.open = (openUrl) => {
          finish(openUrl ? new URL(String(openUrl), location.href).href : "");
          return null;
        };
        timer = window.setTimeout(() => finish(""), ZHS_QUEUE_CONFIG.resolveTimeout * 1e3);
        target.click();
      });
      if (!url2) {
        return { type: "failed", reason: "点击学习资源后未读取到学习页地址" };
      }
      return { type: "navigate", url: url2, label };
    }
    // 知识点卡片不带跳转地址，只能点击后由平台路由切到学习页
    async enterSmartStudy() {
      const timeout = ZHS_QUEUE_CONFIG.smartHomeTimeout;
      let items = [];
      for (let i = 0; i < timeout * 2; i++) {
        items = Array.from(document.querySelectorAll(SMART$2.knowledgeItem));
        if (items.length) break;
        await sleep(0.5);
      }
      if (!items.length) {
        return { type: "failed", reason: "未读取到课程知识点列表", structural: true };
      }
      const target = items.find((item) => {
        var _a;
        const percent = parsePercent((_a = item.querySelector(SMART$2.knowledgeProgress)) == null ? void 0 : _a.textContent);
        return percent === null || percent < 100;
      });
      if (target) {
        return this.openKnowledge(target, target.innerText.split("\n")[0].trim());
      }
      const cards = readKnowledgeCards();
      const lowMastery = cards.filter(isLowMastery$1);
      const courseId = this.getCourseKeyFromUrl(location.href) ?? "";
      if (!lowMastery.length) {
        endScan();
        return { type: "finished", reason: `全部知识点学习进度已达 100%，掌握度均不低于 ${SMART$2.masteryThreshold}%` };
      }
      const blocker = getImproveBlocker();
      const improvable = blocker ? null : pickImproveTarget(courseId, cards);
      if (improvable) {
        return this.openKnowledge(improvable.el, `${improvable.name}（掌握度 ${improvable.mastery}%）`, true);
      }
      endScan();
      const names2 = lowMastery.slice(0, 3).map((card) => `${card.name}（${card.mastery}%）`).join("、");
      return {
        type: "failed",
        reason: `学习进度已达 100%，但有 ${lowMastery.length} 个知识点掌握度低于 ${SMART$2.masteryThreshold}%：${names2}${lowMastery.length > 3 ? " 等" : ""}` + (blocker ? `，自动练习${blocker}` : "，重复练习未能提升")
      };
    }
    async openKnowledge(item, label, retryable = false) {
      item.click();
      for (let i = 0; i < ZHS_QUEUE_CONFIG.smartHomeTimeout * 2; i++) {
        if (location.pathname.startsWith(SMART$2.studyPrefix)) {
          return { type: "navigate", url: location.href, label, retryable };
        }
        await sleep(0.5);
      }
      return { type: "failed", reason: "点击知识点后未进入学习页" };
    }
    // 新版课程中心的接口不加密，带上登录 cookie 中的 token 即可直接请求
    async requestAiCenter(path, body) {
      const token = readCookie(AI_CENTER.tokenCookie);
      if (!token) throw new Error("未读取到登录信息，请刷新页面后重试");
      const response = await fetch(AI_CENTER.apiBase + path, {
        method: body ? "POST" : "GET",
        headers: {
          Accept: "application/json, text/plain, */*",
          Authorization: token,
          ...body ? { "Content-Type": "application/json; charset=utf-8" } : {}
        },
        body: body ? JSON.stringify(body) : void 0
      });
      if (!response.ok) throw new Error(`接口返回异常（HTTP ${response.status}）`);
      const json = await response.json();
      if (!isRecord$5(json) || json.success !== true && Number(json.code) !== 200) {
        throw new Error(responseMessage(json, "code"));
      }
      return json.data;
    }
    async getAiCenterSchoolId() {
      try {
        const identity = await this.requestAiCenter(AI_CENTER.identityPath);
        if (isRecord$5(identity) && toText$1(identity.schoolNid)) return toText$1(identity.schoolNid);
      } catch (error) {
        console.warn("[courseQueue] 读取学校信息失败", error);
      }
      try {
        const theme = JSON.parse(_unsafeWindow.localStorage.getItem("themeVariables") || "{}");
        return isRecord$5(theme) ? toText$1(theme.schoolNid) : "";
      } catch {
        return "";
      }
    }
    async loadAiCenterCourses() {
      const schoolId = await this.getAiCenterSchoolId();
      if (!schoolId) throw new Error("未读取到学校信息");
      const rawCourses = [];
      for (let page = 1; page <= LIST.maxPages; page++) {
        const data = await this.requestAiCenter(AI_CENTER.coursePath, {
          keyword: "",
          term: "",
          schoolId,
          status: AI_CENTER.courseStatus,
          page,
          size: LIST.pageSize
        });
        const list = isRecord$5(data) ? toRecords$1(data.list) : [];
        rawCourses.push(...list);
        const total = isRecord$5(data) ? Number(data.total) || 0 : 0;
        if (!list.length || rawCourses.length >= total) break;
      }
      const courses = [];
      const seen = /* @__PURE__ */ new Set();
      for (const course of rawCourses) {
        const origin = isRecord$5(course.origenParam) ? course.origenParam : {};
        const entryUrl = toText$1(course.linkUrl) || toText$1(origin.url);
        const key = entryUrl ? this.getCourseKeyFromUrl(entryUrl) : null;
        if (!key || seen.has(key)) continue;
        seen.add(key);
        const courseType = toText$1(course.courseType);
        const progress = toText$1(origin.progress);
        courses.push({
          key,
          name: toText$1(course.courseName) || `课程 ${toText$1(course.courseId)}`,
          desc: joinDesc([
            AI_CENTER.typeLabels[courseType],
            toRecords$1(course.teachers).map((teacher) => toText$1(teacher.teacherName)).filter(Boolean).join("、"),
            toText$1(origin.schoolName),
            progress && `进度 ${progress}`
          ]),
          cover: toText$1(course.coverImage) || toText$1(origin.courseImg),
          entryUrl,
          meta: {
            type: AI_CENTER.types[courseType] || courseType,
            courseId: toText$1(course.courseId),
            recruitId: toText$1(course.recruitId),
            classId: toText$1(course.classId)
          }
        });
      }
      return courses;
    }
    async waitForCourseListComponent() {
      for (let i = 0; i < 20; i++) {
        const vm = findComponent((item) => getComponentName(item) === LIST.componentName);
        if (vm) return vm;
        await sleep(0.5);
      }
      return null;
    }
    async loadShareCourses(vm) {
      if (!hasApi(vm, "queryShareCourseInfo")) throw new Error("平台接口已变更");
      const rawCourses = await this.fetchShareCourses(vm);
      const courses = [];
      for (const course of rawCourses) {
        const secret = toText$1(course.secret);
        if (!secret) continue;
        const resolvedUrl = await this.resolveEntryUrl(vm, course);
        const entryUrl = resolvedUrl || STUDY.fallbackUrl + secret;
        const progress = toText$1(course.progress);
        courses.push({
          key: this.getCourseKeyFromUrl(entryUrl) || secret,
          name: toText$1(course.courseName) || `课程 ${toText$1(course.courseId)}`,
          desc: joinDesc([toText$1(course.teacherName), toText$1(course.schoolName), progress && `进度 ${progress}`]),
          cover: toText$1(course.courseImg),
          entryUrl,
          meta: {
            type: "share",
            courseId: toText$1(course.courseId),
            recruitId: toText$1(course.recruitId)
          }
        });
      }
      return courses;
    }
    async fetchShareCourses(vm) {
      const courses = [];
      for (let pageNo = 1; pageNo <= LIST.maxPages; pageNo++) {
        const response = await callApi(vm, "queryShareCourseInfo", {
          status: LIST.shareStatus,
          pageNo,
          pageSize: LIST.pageSize
        });
        if (!isRecord$5(response) || response.code !== 200) {
          throw new Error(responseMessage(response, "code"));
        }
        const result = isRecord$5(response.result) ? response.result : {};
        const list = toRecords$1(result.courseOpenDtos);
        courses.push(...list);
        const total = Number(result.totalCount) || 0;
        if (!list.length || courses.length >= total) break;
      }
      return courses;
    }
    async loadSmartCourses(vm) {
      if (!hasApi(vm, "getAiCourseList")) throw new Error("平台接口已变更");
      const response = await callApi(vm, "getAiCourseList", { status: LIST.smartStatus });
      if (!isRecord$5(response) || Number(response.status) !== 200) {
        throw new Error(responseMessage(response, "status"));
      }
      const courses = [];
      for (const course of toRecords$1(response.rt)) {
        const entryUrl = toText$1(course.linkUrl);
        const key = entryUrl ? this.getCourseKeyFromUrl(entryUrl) : null;
        if (!key) continue;
        const schedule = toText$1(course.schedule);
        courses.push({
          key,
          name: toText$1(course.courseName) || `课程 ${toText$1(course.courseId)}`,
          desc: joinDesc([
            "智慧课程",
            toText$1(course.teacherUserName),
            toText$1(course.schoolName),
            schedule && `进度 ${schedule}%`
          ]),
          cover: toText$1(course.imgUrl),
          entryUrl,
          meta: {
            type: "smart",
            courseId: toText$1(course.courseId),
            classId: toText$1(course.classId)
          }
        });
      }
      return courses;
    }
    async loadFlipCourses(vm) {
      if (!hasApi(vm, "getFilpCourseListApi")) throw new Error("平台接口已变更");
      const rawCourses = [];
      for (let pageNum = 1; pageNum <= LIST.maxPages; pageNum++) {
        const response = await callApi(vm, "getFilpCourseListApi", { pageNum, pageSize: LIST.pageSize });
        if (!isRecord$5(response) || Number(response.status) !== 200 || !isRecord$5(response.rt)) {
          throw new Error(responseMessage(response, "status"));
        }
        const list = toRecords$1(response.rt.pageList);
        rawCourses.push(...list);
        const total = Number(response.rt.totalCount) || 0;
        if (!list.length || rawCourses.length >= total) break;
      }
      const courses = [];
      for (const course of rawCourses) {
        const courseId = toText$1(course.courseId);
        if (!courseId) continue;
        const entryUrl = FLIP.homeUrl + courseId;
        const studyRate = toText$1(course.studyRate);
        courses.push({
          key: this.getCourseKeyFromUrl(entryUrl) || FLIP.keyPrefix + courseId,
          name: toText$1(course.courseName) || `课程 ${courseId}`,
          desc: joinDesc(["翻转课", toText$1(course.teacherName), studyRate && `进度 ${studyRate}%`]),
          cover: toText$1(course.courseImg),
          entryUrl,
          meta: {
            type: "flip",
            courseId
          }
        });
      }
      return courses;
    }
    // AI智课的列表数据没有学习地址，平台点击课程时才按学校配置换取跳转地址，这里调用同一个接口
    async loadAgentCourses(vm) {
      if (!hasApi(vm, "getAgentCourseListApi")) throw new Error("平台接口已变更");
      const rawCourses = [];
      for (let page = 1; page <= LIST.maxPages; page++) {
        const response = await callApi(vm, "getAgentCourseListApi", {
          term: "",
          status: HIKE.listStatus,
          keyword: "",
          crateCourseType: "",
          page,
          size: LIST.pageSize,
          allCourse: false
        });
        if (!isRecord$5(response) || Number(response.code) !== 200) {
          throw new Error(responseMessage(response, "code"));
        }
        const data = isRecord$5(response.data) ? response.data : {};
        const list = toRecords$1(data.list);
        rawCourses.push(...list);
        const total = Number(data.total) || 0;
        if (!list.length || rawCourses.length >= total) break;
      }
      if (!rawCourses.length) return [];
      const schoolId = this.readSchoolId(vm);
      const courses = [];
      for (const course of rawCourses) {
        const courseId = toText$1(course.courseId);
        if (!courseId) continue;
        const courseType = toText$1(course.courseType) || HIKE.courseType;
        const entryUrl = toText$1(course.linkUrl) || await this.resolveAgentEntryUrl(vm, schoolId, courseId, courseType);
        const key = entryUrl && this.getCourseKeyFromUrl(entryUrl) || HIKE.keyPrefix + courseId;
        courses.push({
          key,
          name: toText$1(course.courseName) || `课程 ${courseId}`,
          desc: joinDesc([
            "AI智课",
            toRecords$1(course.teachers).map((teacher) => toText$1(teacher.teacherName)).filter(Boolean).join("、"),
            toText$1(course.termName)
          ]),
          cover: toText$1(course.coverImage),
          entryUrl,
          meta: {
            type: "hike",
            courseId
          },
          ...entryUrl ? {} : { presetStatus: "failed", presetReason: "未能获取学习地址" }
        });
      }
      return courses;
    }
    // 换取地址的接口要求 schoolId 为数字，传字符串会返回 500，这里保留平台原始类型
    readSchoolId(vm) {
      const fromVm = (item) => {
        const value = isRecord$5(item.authMsg) ? item.authMsg.schoolId : null;
        return typeof value === "number" || typeof value === "string" && value ? value : null;
      };
      const direct = fromVm(vm);
      if (direct !== null) return direct;
      const owner = findComponent((item) => fromVm(item) !== null);
      return owner ? fromVm(owner) : null;
    }
    async resolveAgentEntryUrl(vm, schoolId, courseId, courseType) {
      if (schoolId === null || !hasApi(vm, "querySchoolCustomizationConfig")) return "";
      try {
        const response = await callApi(vm, "querySchoolCustomizationConfig", {
          schoolId,
          courseId,
          courseType,
          clientType: "STUDENT",
          configType: "REDIRECT"
        });
        const data = isRecord$5(response) && isRecord$5(response.data) ? response.data : {};
        const value = isRecord$5(data.value) ? data.value : {};
        const url2 = toText$1(value.url);
        return url2 && parseUrl(url2) ? url2 : "";
      } catch (error) {
        console.warn("[courseQueue] 读取 AI智课学习地址失败", courseId, error);
        return "";
      }
    }
    // 不同类型课程的学习页地址由平台按课程状态动态决定，借用平台自身的跳转方法并拦下这次跳转来读取地址
    resolveEntryUrl(vm, course) {
      const navigation = Reflect.get(_unsafeWindow, "navigation");
      const goCourse = vm.goCourse;
      if (!isNavigationLike(navigation) || !isCallable(goCourse)) {
        return Promise.resolve("");
      }
      return new Promise((resolve) => {
        let timer;
        const finish = (url2) => {
          window.clearTimeout(timer);
          navigation.removeEventListener("navigate", onNavigate);
          resolve(url2);
        };
        const onNavigate = (event) => {
          var _a;
          if (!event.cancelable) return;
          event.preventDefault();
          finish(((_a = event.destination) == null ? void 0 : _a.url) || "");
        };
        navigation.addEventListener("navigate", onNavigate);
        timer = window.setTimeout(() => finish(""), ZHS_QUEUE_CONFIG.resolveTimeout * 1e3);
        try {
          goCourse.call(vm, course, 1);
        } catch (error) {
          console.warn("[courseQueue] 读取课程跳转地址失败", course.courseName, error);
          finish("");
        }
      });
    }
  }
  const zhsCourseQueueAdapter = new ZhsCourseQueueAdapter();
  const useMessageStore = pinia.defineStore("messageStore", {
    state: () => ({
      messageList: []
    }),
    actions: {
      insertMessage(text, type = "success") {
        const message2 = {
          text,
          type
        };
        this.messageList.push(message2);
      },
      clearMessage() {
        this.messageList = [];
      }
    }
  });
  const selectTextSearchLogic = async (iframeDocument, iframeWindow) => {
    const questionStore = useQuestionStore();
    const setting = useSettingStore();
    _unsafeWindow.document.getSelection = function() {
      return {
        removeAllRanges: function() {
        }
      };
    };
    _unsafeWindow.document.onselectstart = true;
    _unsafeWindow.document.oncontextmenu = true;
    _unsafeWindow.document.oncut = true;
    _unsafeWindow.document.oncopy = true;
    _unsafeWindow.document.onpaste = true;
    const getSelectedText = () => {
      if (!setting.config.searchConfig.searchBySelectedText.value) return;
      let selectedText = "";
      if (iframeWindow.getSelection) {
        selectedText = iframeWindow.getSelection().toString();
      } else if (iframeDocument.selection) {
        selectedText = iframeDocument.selection.createRange().text;
      }
      if (selectedText != "") {
        questionStore.searchText = selectedText;
        setting.tabIndex = "3";
      }
    };
    iframeDocument.addEventListener("mouseup", getSelectedText);
  };
  var commonjsGlobal = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
  function getDefaultExportFromCjs(x) {
    return x && x.__esModule && Object.prototype.hasOwnProperty.call(x, "default") ? x["default"] : x;
  }
  var Typr$1 = {};
  var Typr = {};
  Typr.parse = function(buff) {
    var bin = Typr._bin;
    var data = new Uint8Array(buff);
    var tag = bin.readASCII(data, 0, 4);
    if (tag == "ttcf") {
      var offset = 4;
      bin.readUshort(data, offset);
      offset += 2;
      bin.readUshort(data, offset);
      offset += 2;
      var numF = bin.readUint(data, offset);
      offset += 4;
      var fnts = [];
      for (var i = 0; i < numF; i++) {
        var foff = bin.readUint(data, offset);
        offset += 4;
        fnts.push(Typr._readFont(data, foff));
      }
      return fnts;
    } else
      return [Typr._readFont(data, 0)];
  };
  Typr._readFont = function(data, offset) {
    var bin = Typr._bin;
    var ooff = offset;
    bin.readFixed(data, offset);
    offset += 4;
    var numTables = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    var tags = [
      "cmap",
      "head",
      "hhea",
      "maxp",
      "hmtx",
      "name",
      "OS/2",
      "post",
      //"cvt",
      //"fpgm",
      "loca",
      "glyf",
      "kern",
      //"prep"
      //"gasp"
      "CFF ",
      "GPOS",
      "GSUB",
      "SVG "
      //"VORG",
    ];
    var obj = { _data: data, _offset: ooff };
    var tabs = {};
    for (var i = 0; i < numTables; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      bin.readUint(data, offset);
      offset += 4;
      var toffset = bin.readUint(data, offset);
      offset += 4;
      var length = bin.readUint(data, offset);
      offset += 4;
      tabs[tag] = { offset: toffset, length };
    }
    for (var i = 0; i < tags.length; i++) {
      var t = tags[i];
      if (tabs[t])
        obj[t.trim()] = Typr[t.trim()].parse(data, tabs[t].offset, tabs[t].length, obj);
    }
    return obj;
  };
  Typr._tabOffset = function(data, tab, foff) {
    var bin = Typr._bin;
    var numTables = bin.readUshort(data, foff + 4);
    var offset = foff + 12;
    for (var i = 0; i < numTables; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      bin.readUint(data, offset);
      offset += 4;
      var toffset = bin.readUint(data, offset);
      offset += 4;
      bin.readUint(data, offset);
      offset += 4;
      if (tag == tab)
        return toffset;
    }
    return 0;
  };
  Typr._bin = {
    readFixed: function(data, o) {
      return (data[o] << 8 | data[o + 1]) + (data[o + 2] << 8 | data[o + 3]) / (256 * 256 + 4);
    },
    readF2dot14: function(data, o) {
      var num = Typr._bin.readShort(data, o);
      return num / 16384;
    },
    readInt: function(buff, p) {
      return Typr._bin._view(buff).getInt32(p);
    },
    readInt8: function(buff, p) {
      return Typr._bin._view(buff).getInt8(p);
    },
    readShort: function(buff, p) {
      return Typr._bin._view(buff).getInt16(p);
    },
    readUshort: function(buff, p) {
      return Typr._bin._view(buff).getUint16(p);
    },
    readUshorts: function(buff, p, len) {
      var arr = [];
      for (var i = 0; i < len; i++)
        arr.push(Typr._bin.readUshort(buff, p + i * 2));
      return arr;
    },
    readUint: function(buff, p) {
      return Typr._bin._view(buff).getUint32(p);
    },
    readUint64: function(buff, p) {
      return Typr._bin.readUint(buff, p) * (4294967295 + 1) + Typr._bin.readUint(buff, p + 4);
    },
    readASCII: function(buff, p, l) {
      var s = "";
      for (var i = 0; i < l; i++)
        s += String.fromCharCode(buff[p + i]);
      return s;
    },
    readUnicode: function(buff, p, l) {
      var s = "";
      for (var i = 0; i < l; i++) {
        var c = buff[p++] << 8 | buff[p++];
        s += String.fromCharCode(c);
      }
      return s;
    },
    _tdec: typeof window !== "undefined" && window["TextDecoder"] ? new window["TextDecoder"]() : null,
    readUTF8: function(buff, p, l) {
      var tdec = Typr._bin._tdec;
      if (tdec && p == 0 && l == buff.length)
        return tdec["decode"](buff);
      return Typr._bin.readASCII(buff, p, l);
    },
    readBytes: function(buff, p, l) {
      var arr = [];
      for (var i = 0; i < l; i++)
        arr.push(buff[p + i]);
      return arr;
    },
    readASCIIArray: function(buff, p, l) {
      var s = [];
      for (var i = 0; i < l; i++)
        s.push(String.fromCharCode(buff[p + i]));
      return s;
    },
    _view: function(buff) {
      return buff._dataView || (buff._dataView = buff.buffer ? new DataView(buff.buffer, buff.byteOffset, buff.byteLength) : new DataView(new Uint8Array(buff).buffer));
    }
  };
  Typr._lctf = {};
  Typr._lctf.parse = function(data, offset, length, font, subt) {
    var bin = Typr._bin;
    var obj = {};
    var offset0 = offset;
    bin.readFixed(data, offset);
    offset += 4;
    var offScriptList = bin.readUshort(data, offset);
    offset += 2;
    var offFeatureList = bin.readUshort(data, offset);
    offset += 2;
    var offLookupList = bin.readUshort(data, offset);
    offset += 2;
    obj.scriptList = Typr._lctf.readScriptList(data, offset0 + offScriptList);
    obj.featureList = Typr._lctf.readFeatureList(data, offset0 + offFeatureList);
    obj.lookupList = Typr._lctf.readLookupList(data, offset0 + offLookupList, subt);
    return obj;
  };
  Typr._lctf.readLookupList = function(data, offset, subt) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = [];
    var count = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < count; i++) {
      var noff = bin.readUshort(data, offset);
      offset += 2;
      var lut = Typr._lctf.readLookupTable(data, offset0 + noff, subt);
      obj.push(lut);
    }
    return obj;
  };
  Typr._lctf.readLookupTable = function(data, offset, subt) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = { tabs: [] };
    obj.ltype = bin.readUshort(data, offset);
    offset += 2;
    obj.flag = bin.readUshort(data, offset);
    offset += 2;
    var cnt = bin.readUshort(data, offset);
    offset += 2;
    var ltype = obj.ltype;
    for (var i = 0; i < cnt; i++) {
      var noff = bin.readUshort(data, offset);
      offset += 2;
      var tab = subt(data, ltype, offset0 + noff, obj);
      obj.tabs.push(tab);
    }
    return obj;
  };
  Typr._lctf.numOfOnes = function(n) {
    var num = 0;
    for (var i = 0; i < 32; i++)
      if ((n >>> i & 1) != 0)
        num++;
    return num;
  };
  Typr._lctf.readClassDef = function(data, offset) {
    var bin = Typr._bin;
    var obj = [];
    var format = bin.readUshort(data, offset);
    offset += 2;
    if (format == 1) {
      var startGlyph = bin.readUshort(data, offset);
      offset += 2;
      var glyphCount = bin.readUshort(data, offset);
      offset += 2;
      for (var i = 0; i < glyphCount; i++) {
        obj.push(startGlyph + i);
        obj.push(startGlyph + i);
        obj.push(bin.readUshort(data, offset));
        offset += 2;
      }
    }
    if (format == 2) {
      var count = bin.readUshort(data, offset);
      offset += 2;
      for (var i = 0; i < count; i++) {
        obj.push(bin.readUshort(data, offset));
        offset += 2;
        obj.push(bin.readUshort(data, offset));
        offset += 2;
        obj.push(bin.readUshort(data, offset));
        offset += 2;
      }
    }
    return obj;
  };
  Typr._lctf.getInterval = function(tab, val) {
    for (var i = 0; i < tab.length; i += 3) {
      var start2 = tab[i], end = tab[i + 1];
      tab[i + 2];
      if (start2 <= val && val <= end)
        return i;
    }
    return -1;
  };
  Typr._lctf.readCoverage = function(data, offset) {
    var bin = Typr._bin;
    var cvg = {};
    cvg.fmt = bin.readUshort(data, offset);
    offset += 2;
    var count = bin.readUshort(data, offset);
    offset += 2;
    if (cvg.fmt == 1)
      cvg.tab = bin.readUshorts(data, offset, count);
    if (cvg.fmt == 2)
      cvg.tab = bin.readUshorts(data, offset, count * 3);
    return cvg;
  };
  Typr._lctf.coverageIndex = function(cvg, val) {
    var tab = cvg.tab;
    if (cvg.fmt == 1)
      return tab.indexOf(val);
    if (cvg.fmt == 2) {
      var ind = Typr._lctf.getInterval(tab, val);
      if (ind != -1)
        return tab[ind + 2] + (val - tab[ind]);
    }
    return -1;
  };
  Typr._lctf.readFeatureList = function(data, offset) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = [];
    var count = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < count; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      var noff = bin.readUshort(data, offset);
      offset += 2;
      var feat = Typr._lctf.readFeatureTable(data, offset0 + noff);
      feat.tag = tag.trim();
      obj.push(feat);
    }
    return obj;
  };
  Typr._lctf.readFeatureTable = function(data, offset) {
    var bin = Typr._bin;
    var offset0 = offset;
    var feat = {};
    var featureParams = bin.readUshort(data, offset);
    offset += 2;
    if (featureParams > 0) {
      feat.featureParams = offset0 + featureParams;
    }
    var lookupCount = bin.readUshort(data, offset);
    offset += 2;
    feat.tab = [];
    for (var i = 0; i < lookupCount; i++)
      feat.tab.push(bin.readUshort(data, offset + 2 * i));
    return feat;
  };
  Typr._lctf.readScriptList = function(data, offset) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = {};
    var count = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < count; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      var noff = bin.readUshort(data, offset);
      offset += 2;
      obj[tag.trim()] = Typr._lctf.readScriptTable(data, offset0 + noff);
    }
    return obj;
  };
  Typr._lctf.readScriptTable = function(data, offset) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = {};
    var defLangSysOff = bin.readUshort(data, offset);
    offset += 2;
    if (defLangSysOff > 0) {
      obj["default"] = Typr._lctf.readLangSysTable(data, offset0 + defLangSysOff);
    }
    var langSysCount = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < langSysCount; i++) {
      var tag = bin.readASCII(data, offset, 4);
      offset += 4;
      var langSysOff = bin.readUshort(data, offset);
      offset += 2;
      obj[tag.trim()] = Typr._lctf.readLangSysTable(data, offset0 + langSysOff);
    }
    return obj;
  };
  Typr._lctf.readLangSysTable = function(data, offset) {
    var bin = Typr._bin;
    var obj = {};
    bin.readUshort(data, offset);
    offset += 2;
    obj.reqFeature = bin.readUshort(data, offset);
    offset += 2;
    var featureCount = bin.readUshort(data, offset);
    offset += 2;
    obj.features = bin.readUshorts(data, offset, featureCount);
    return obj;
  };
  Typr.CFF = {};
  Typr.CFF.parse = function(data, offset, length) {
    var bin = Typr._bin;
    data = new Uint8Array(data.buffer, offset, length);
    offset = 0;
    data[offset];
    offset++;
    data[offset];
    offset++;
    data[offset];
    offset++;
    data[offset];
    offset++;
    var ninds = [];
    offset = Typr.CFF.readIndex(data, offset, ninds);
    var names2 = [];
    for (var i = 0; i < ninds.length - 1; i++)
      names2.push(bin.readASCII(data, offset + ninds[i], ninds[i + 1] - ninds[i]));
    offset += ninds[ninds.length - 1];
    var tdinds = [];
    offset = Typr.CFF.readIndex(data, offset, tdinds);
    var topDicts = [];
    for (var i = 0; i < tdinds.length - 1; i++)
      topDicts.push(Typr.CFF.readDict(data, offset + tdinds[i], offset + tdinds[i + 1]));
    offset += tdinds[tdinds.length - 1];
    var topdict = topDicts[0];
    var sinds = [];
    offset = Typr.CFF.readIndex(data, offset, sinds);
    var strings = [];
    for (var i = 0; i < sinds.length - 1; i++)
      strings.push(bin.readASCII(data, offset + sinds[i], sinds[i + 1] - sinds[i]));
    offset += sinds[sinds.length - 1];
    Typr.CFF.readSubrs(data, offset, topdict);
    if (topdict.CharStrings) {
      offset = topdict.CharStrings;
      var sinds = [];
      offset = Typr.CFF.readIndex(data, offset, sinds);
      var cstr = [];
      for (var i = 0; i < sinds.length - 1; i++)
        cstr.push(bin.readBytes(data, offset + sinds[i], sinds[i + 1] - sinds[i]));
      topdict.CharStrings = cstr;
    }
    if (topdict.ROS) {
      offset = topdict.FDArray;
      var fdind = [];
      offset = Typr.CFF.readIndex(data, offset, fdind);
      topdict.FDArray = [];
      for (var i = 0; i < fdind.length - 1; i++) {
        var dict = Typr.CFF.readDict(data, offset + fdind[i], offset + fdind[i + 1]);
        Typr.CFF._readFDict(data, dict, strings);
        topdict.FDArray.push(dict);
      }
      offset += fdind[fdind.length - 1];
      offset = topdict.FDSelect;
      topdict.FDSelect = [];
      var fmt = data[offset];
      offset++;
      if (fmt == 3) {
        var rns = bin.readUshort(data, offset);
        offset += 2;
        for (var i = 0; i < rns + 1; i++) {
          topdict.FDSelect.push(bin.readUshort(data, offset), data[offset + 2]);
          offset += 3;
        }
      } else
        throw fmt;
    }
    if (topdict.Encoding)
      topdict.Encoding = Typr.CFF.readEncoding(data, topdict.Encoding, topdict.CharStrings.length);
    if (topdict.charset)
      topdict.charset = Typr.CFF.readCharset(data, topdict.charset, topdict.CharStrings.length);
    Typr.CFF._readFDict(data, topdict, strings);
    return topdict;
  };
  Typr.CFF._readFDict = function(data, dict, ss) {
    var offset;
    if (dict.Private) {
      offset = dict.Private[1];
      dict.Private = Typr.CFF.readDict(data, offset, offset + dict.Private[0]);
      if (dict.Private.Subrs)
        Typr.CFF.readSubrs(data, offset + dict.Private.Subrs, dict.Private);
    }
    for (var p in dict)
      if (["FamilyName", "FontName", "FullName", "Notice", "version", "Copyright"].indexOf(p) != -1)
        dict[p] = ss[dict[p] - 426 + 35];
  };
  Typr.CFF.readSubrs = function(data, offset, obj) {
    var bin = Typr._bin;
    var gsubinds = [];
    offset = Typr.CFF.readIndex(data, offset, gsubinds);
    var bias, nSubrs = gsubinds.length;
    if (nSubrs < 1240)
      bias = 107;
    else if (nSubrs < 33900)
      bias = 1131;
    else
      bias = 32768;
    obj.Bias = bias;
    obj.Subrs = [];
    for (var i = 0; i < gsubinds.length - 1; i++)
      obj.Subrs.push(bin.readBytes(data, offset + gsubinds[i], gsubinds[i + 1] - gsubinds[i]));
  };
  Typr.CFF.tableSE = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20,
    21,
    22,
    23,
    24,
    25,
    26,
    27,
    28,
    29,
    30,
    31,
    32,
    33,
    34,
    35,
    36,
    37,
    38,
    39,
    40,
    41,
    42,
    43,
    44,
    45,
    46,
    47,
    48,
    49,
    50,
    51,
    52,
    53,
    54,
    55,
    56,
    57,
    58,
    59,
    60,
    61,
    62,
    63,
    64,
    65,
    66,
    67,
    68,
    69,
    70,
    71,
    72,
    73,
    74,
    75,
    76,
    77,
    78,
    79,
    80,
    81,
    82,
    83,
    84,
    85,
    86,
    87,
    88,
    89,
    90,
    91,
    92,
    93,
    94,
    95,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    96,
    97,
    98,
    99,
    100,
    101,
    102,
    103,
    104,
    105,
    106,
    107,
    108,
    109,
    110,
    0,
    111,
    112,
    113,
    114,
    0,
    115,
    116,
    117,
    118,
    119,
    120,
    121,
    122,
    0,
    123,
    0,
    124,
    125,
    126,
    127,
    128,
    129,
    130,
    131,
    0,
    132,
    133,
    0,
    134,
    135,
    136,
    137,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    138,
    0,
    139,
    0,
    0,
    0,
    0,
    140,
    141,
    142,
    143,
    0,
    0,
    0,
    0,
    0,
    144,
    0,
    0,
    0,
    145,
    0,
    0,
    146,
    147,
    148,
    149,
    0,
    0,
    0,
    0
  ];
  Typr.CFF.glyphByUnicode = function(cff, code) {
    for (var i = 0; i < cff.charset.length; i++)
      if (cff.charset[i] == code)
        return i;
    return -1;
  };
  Typr.CFF.glyphBySE = function(cff, charcode) {
    if (charcode < 0 || charcode > 255)
      return -1;
    return Typr.CFF.glyphByUnicode(cff, Typr.CFF.tableSE[charcode]);
  };
  Typr.CFF.readEncoding = function(data, offset, num) {
    Typr._bin;
    var array = [".notdef"];
    var format = data[offset];
    offset++;
    if (format == 0) {
      var nCodes = data[offset];
      offset++;
      for (var i = 0; i < nCodes; i++)
        array.push(data[offset + i]);
    } else
      throw "error: unknown encoding format: " + format;
    return array;
  };
  Typr.CFF.readCharset = function(data, offset, num) {
    var bin = Typr._bin;
    var charset = [".notdef"];
    var format = data[offset];
    offset++;
    if (format == 0) {
      for (var i = 0; i < num; i++) {
        var first = bin.readUshort(data, offset);
        offset += 2;
        charset.push(first);
      }
    } else if (format == 1 || format == 2) {
      while (charset.length < num) {
        var first = bin.readUshort(data, offset);
        offset += 2;
        var nLeft = 0;
        if (format == 1) {
          nLeft = data[offset];
          offset++;
        } else {
          nLeft = bin.readUshort(data, offset);
          offset += 2;
        }
        for (var i = 0; i <= nLeft; i++) {
          charset.push(first);
          first++;
        }
      }
    } else
      throw "error: format: " + format;
    return charset;
  };
  Typr.CFF.readIndex = function(data, offset, inds) {
    var bin = Typr._bin;
    var count = bin.readUshort(data, offset) + 1;
    offset += 2;
    var offsize = data[offset];
    offset++;
    if (offsize == 1)
      for (var i = 0; i < count; i++)
        inds.push(data[offset + i]);
    else if (offsize == 2)
      for (var i = 0; i < count; i++)
        inds.push(bin.readUshort(data, offset + i * 2));
    else if (offsize == 3)
      for (var i = 0; i < count; i++)
        inds.push(bin.readUint(data, offset + i * 3 - 1) & 16777215);
    else if (count != 1)
      throw "unsupported offset size: " + offsize + ", count: " + count;
    offset += count * offsize;
    return offset - 1;
  };
  Typr.CFF.getCharString = function(data, offset, o) {
    var bin = Typr._bin;
    var b0 = data[offset], b1 = data[offset + 1];
    data[offset + 2];
    data[offset + 3];
    data[offset + 4];
    var vs = 1;
    var op = null, val = null;
    if (b0 <= 20) {
      op = b0;
      vs = 1;
    }
    if (b0 == 12) {
      op = b0 * 100 + b1;
      vs = 2;
    }
    if (21 <= b0 && b0 <= 27) {
      op = b0;
      vs = 1;
    }
    if (b0 == 28) {
      val = bin.readShort(data, offset + 1);
      vs = 3;
    }
    if (29 <= b0 && b0 <= 31) {
      op = b0;
      vs = 1;
    }
    if (32 <= b0 && b0 <= 246) {
      val = b0 - 139;
      vs = 1;
    }
    if (247 <= b0 && b0 <= 250) {
      val = (b0 - 247) * 256 + b1 + 108;
      vs = 2;
    }
    if (251 <= b0 && b0 <= 254) {
      val = -(b0 - 251) * 256 - b1 - 108;
      vs = 2;
    }
    if (b0 == 255) {
      val = bin.readInt(data, offset + 1) / 65535;
      vs = 5;
    }
    o.val = val != null ? val : "o" + op;
    o.size = vs;
  };
  Typr.CFF.readCharString = function(data, offset, length) {
    var end = offset + length;
    var bin = Typr._bin;
    var arr = [];
    while (offset < end) {
      var b0 = data[offset], b1 = data[offset + 1];
      data[offset + 2];
      data[offset + 3];
      data[offset + 4];
      var vs = 1;
      var op = null, val = null;
      if (b0 <= 20) {
        op = b0;
        vs = 1;
      }
      if (b0 == 12) {
        op = b0 * 100 + b1;
        vs = 2;
      }
      if (b0 == 19 || b0 == 20) {
        op = b0;
        vs = 2;
      }
      if (21 <= b0 && b0 <= 27) {
        op = b0;
        vs = 1;
      }
      if (b0 == 28) {
        val = bin.readShort(data, offset + 1);
        vs = 3;
      }
      if (29 <= b0 && b0 <= 31) {
        op = b0;
        vs = 1;
      }
      if (32 <= b0 && b0 <= 246) {
        val = b0 - 139;
        vs = 1;
      }
      if (247 <= b0 && b0 <= 250) {
        val = (b0 - 247) * 256 + b1 + 108;
        vs = 2;
      }
      if (251 <= b0 && b0 <= 254) {
        val = -(b0 - 251) * 256 - b1 - 108;
        vs = 2;
      }
      if (b0 == 255) {
        val = bin.readInt(data, offset + 1) / 65535;
        vs = 5;
      }
      arr.push(val != null ? val : "o" + op);
      offset += vs;
    }
    return arr;
  };
  Typr.CFF.readDict = function(data, offset, end) {
    var bin = Typr._bin;
    var dict = {};
    var carr = [];
    while (offset < end) {
      var b0 = data[offset], b1 = data[offset + 1];
      data[offset + 2];
      data[offset + 3];
      data[offset + 4];
      var vs = 1;
      var key = null, val = null;
      if (b0 == 28) {
        val = bin.readShort(data, offset + 1);
        vs = 3;
      }
      if (b0 == 29) {
        val = bin.readInt(data, offset + 1);
        vs = 5;
      }
      if (32 <= b0 && b0 <= 246) {
        val = b0 - 139;
        vs = 1;
      }
      if (247 <= b0 && b0 <= 250) {
        val = (b0 - 247) * 256 + b1 + 108;
        vs = 2;
      }
      if (251 <= b0 && b0 <= 254) {
        val = -(b0 - 251) * 256 - b1 - 108;
        vs = 2;
      }
      if (b0 == 255) {
        val = bin.readInt(data, offset + 1) / 65535;
        vs = 5;
        throw "unknown number";
      }
      if (b0 == 30) {
        var nibs = [];
        vs = 1;
        while (true) {
          var b = data[offset + vs];
          vs++;
          var nib0 = b >> 4, nib1 = b & 15;
          if (nib0 != 15)
            nibs.push(nib0);
          if (nib1 != 15)
            nibs.push(nib1);
          if (nib1 == 15)
            break;
        }
        var s = "";
        var chars = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, ".", "e", "e-", "reserved", "-", "endOfNumber"];
        for (var i = 0; i < nibs.length; i++)
          s += chars[nibs[i]];
        val = parseFloat(s);
      }
      if (b0 <= 21) {
        var keys = [
          "version",
          "Notice",
          "FullName",
          "FamilyName",
          "Weight",
          "FontBBox",
          "BlueValues",
          "OtherBlues",
          "FamilyBlues",
          "FamilyOtherBlues",
          "StdHW",
          "StdVW",
          "escape",
          "UniqueID",
          "XUID",
          "charset",
          "Encoding",
          "CharStrings",
          "Private",
          "Subrs",
          "defaultWidthX",
          "nominalWidthX"
        ];
        key = keys[b0];
        vs = 1;
        if (b0 == 12) {
          var keys = [
            "Copyright",
            "isFixedPitch",
            "ItalicAngle",
            "UnderlinePosition",
            "UnderlineThickness",
            "PaintType",
            "CharstringType",
            "FontMatrix",
            "StrokeWidth",
            "BlueScale",
            "BlueShift",
            "BlueFuzz",
            "StemSnapH",
            "StemSnapV",
            "ForceBold",
            0,
            0,
            "LanguageGroup",
            "ExpansionFactor",
            "initialRandomSeed",
            "SyntheticBase",
            "PostScript",
            "BaseFontName",
            "BaseFontBlend",
            0,
            0,
            0,
            0,
            0,
            0,
            "ROS",
            "CIDFontVersion",
            "CIDFontRevision",
            "CIDFontType",
            "CIDCount",
            "UIDBase",
            "FDArray",
            "FDSelect",
            "FontName"
          ];
          key = keys[b1];
          vs = 2;
        }
      }
      if (key != null) {
        dict[key] = carr.length == 1 ? carr[0] : carr;
        carr = [];
      } else
        carr.push(val);
      offset += vs;
    }
    return dict;
  };
  Typr.cmap = {};
  Typr.cmap.parse = function(data, offset, length) {
    data = new Uint8Array(data.buffer, offset, length);
    offset = 0;
    var bin = Typr._bin;
    var obj = {};
    bin.readUshort(data, offset);
    offset += 2;
    var numTables = bin.readUshort(data, offset);
    offset += 2;
    var offs = [];
    obj.tables = [];
    for (var i = 0; i < numTables; i++) {
      var platformID = bin.readUshort(data, offset);
      offset += 2;
      var encodingID = bin.readUshort(data, offset);
      offset += 2;
      var noffset = bin.readUint(data, offset);
      offset += 4;
      var id = "p" + platformID + "e" + encodingID;
      var tind = offs.indexOf(noffset);
      if (tind == -1) {
        tind = obj.tables.length;
        var subt;
        offs.push(noffset);
        var format = bin.readUshort(data, noffset);
        if (format == 0)
          subt = Typr.cmap.parse0(data, noffset);
        else if (format == 4)
          subt = Typr.cmap.parse4(data, noffset);
        else if (format == 6)
          subt = Typr.cmap.parse6(data, noffset);
        else if (format == 12)
          subt = Typr.cmap.parse12(data, noffset);
        else
          console.warn("unknown format: " + format, platformID, encodingID, noffset);
        obj.tables.push(subt);
      }
      if (obj[id] != null)
        throw "multiple tables for one platform+encoding";
      obj[id] = tind;
    }
    return obj;
  };
  Typr.cmap.parse0 = function(data, offset) {
    var bin = Typr._bin;
    var obj = {};
    obj.format = bin.readUshort(data, offset);
    offset += 2;
    var len = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    obj.map = [];
    for (var i = 0; i < len - 6; i++)
      obj.map.push(data[offset + i]);
    return obj;
  };
  Typr.cmap.parse4 = function(data, offset) {
    var bin = Typr._bin;
    var offset0 = offset;
    var obj = {};
    obj.format = bin.readUshort(data, offset);
    offset += 2;
    var length = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    var segCountX2 = bin.readUshort(data, offset);
    offset += 2;
    var segCount = segCountX2 / 2;
    obj.searchRange = bin.readUshort(data, offset);
    offset += 2;
    obj.entrySelector = bin.readUshort(data, offset);
    offset += 2;
    obj.rangeShift = bin.readUshort(data, offset);
    offset += 2;
    obj.endCount = bin.readUshorts(data, offset, segCount);
    offset += segCount * 2;
    offset += 2;
    obj.startCount = bin.readUshorts(data, offset, segCount);
    offset += segCount * 2;
    obj.idDelta = [];
    for (var i = 0; i < segCount; i++) {
      obj.idDelta.push(bin.readShort(data, offset));
      offset += 2;
    }
    obj.idRangeOffset = bin.readUshorts(data, offset, segCount);
    offset += segCount * 2;
    obj.glyphIdArray = [];
    while (offset < offset0 + length) {
      obj.glyphIdArray.push(bin.readUshort(data, offset));
      offset += 2;
    }
    return obj;
  };
  Typr.cmap.parse6 = function(data, offset) {
    var bin = Typr._bin;
    var obj = {};
    obj.format = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    obj.firstCode = bin.readUshort(data, offset);
    offset += 2;
    var entryCount = bin.readUshort(data, offset);
    offset += 2;
    obj.glyphIdArray = [];
    for (var i = 0; i < entryCount; i++) {
      obj.glyphIdArray.push(bin.readUshort(data, offset));
      offset += 2;
    }
    return obj;
  };
  Typr.cmap.parse12 = function(data, offset) {
    var bin = Typr._bin;
    var obj = {};
    obj.format = bin.readUshort(data, offset);
    offset += 2;
    offset += 2;
    bin.readUint(data, offset);
    offset += 4;
    bin.readUint(data, offset);
    offset += 4;
    var nGroups = bin.readUint(data, offset);
    offset += 4;
    obj.groups = [];
    for (var i = 0; i < nGroups; i++) {
      var off = offset + i * 12;
      var startCharCode = bin.readUint(data, off + 0);
      var endCharCode = bin.readUint(data, off + 4);
      var startGlyphID = bin.readUint(data, off + 8);
      obj.groups.push([startCharCode, endCharCode, startGlyphID]);
    }
    return obj;
  };
  Typr.glyf = {};
  Typr.glyf.parse = function(data, offset, length, font) {
    var obj = [];
    for (var g = 0; g < font.maxp.numGlyphs; g++)
      obj.push(null);
    return obj;
  };
  Typr.glyf._parseGlyf = function(font, g) {
    var bin = Typr._bin;
    var data = font._data;
    var offset = Typr._tabOffset(data, "glyf", font._offset) + font.loca[g];
    if (font.loca[g] == font.loca[g + 1])
      return null;
    var gl = {};
    gl.noc = bin.readShort(data, offset);
    offset += 2;
    gl.xMin = bin.readShort(data, offset);
    offset += 2;
    gl.yMin = bin.readShort(data, offset);
    offset += 2;
    gl.xMax = bin.readShort(data, offset);
    offset += 2;
    gl.yMax = bin.readShort(data, offset);
    offset += 2;
    if (gl.xMin >= gl.xMax || gl.yMin >= gl.yMax)
      return null;
    if (gl.noc > 0) {
      gl.endPts = [];
      for (var i = 0; i < gl.noc; i++) {
        gl.endPts.push(bin.readUshort(data, offset));
        offset += 2;
      }
      var instructionLength = bin.readUshort(data, offset);
      offset += 2;
      if (data.length - offset < instructionLength)
        return null;
      gl.instructions = bin.readBytes(data, offset, instructionLength);
      offset += instructionLength;
      var crdnum = gl.endPts[gl.noc - 1] + 1;
      gl.flags = [];
      for (var i = 0; i < crdnum; i++) {
        var flag = data[offset];
        offset++;
        gl.flags.push(flag);
        if ((flag & 8) != 0) {
          var rep = data[offset];
          offset++;
          for (var j = 0; j < rep; j++) {
            gl.flags.push(flag);
            i++;
          }
        }
      }
      gl.xs = [];
      for (var i = 0; i < crdnum; i++) {
        var i8 = (gl.flags[i] & 2) != 0, same = (gl.flags[i] & 16) != 0;
        if (i8) {
          gl.xs.push(same ? data[offset] : -data[offset]);
          offset++;
        } else {
          if (same)
            gl.xs.push(0);
          else {
            gl.xs.push(bin.readShort(data, offset));
            offset += 2;
          }
        }
      }
      gl.ys = [];
      for (var i = 0; i < crdnum; i++) {
        var i8 = (gl.flags[i] & 4) != 0, same = (gl.flags[i] & 32) != 0;
        if (i8) {
          gl.ys.push(same ? data[offset] : -data[offset]);
          offset++;
        } else {
          if (same)
            gl.ys.push(0);
          else {
            gl.ys.push(bin.readShort(data, offset));
            offset += 2;
          }
        }
      }
      var x = 0, y = 0;
      for (var i = 0; i < crdnum; i++) {
        x += gl.xs[i];
        y += gl.ys[i];
        gl.xs[i] = x;
        gl.ys[i] = y;
      }
    } else {
      var ARG_1_AND_2_ARE_WORDS = 1 << 0;
      var ARGS_ARE_XY_VALUES = 1 << 1;
      var WE_HAVE_A_SCALE = 1 << 3;
      var MORE_COMPONENTS = 1 << 5;
      var WE_HAVE_AN_X_AND_Y_SCALE = 1 << 6;
      var WE_HAVE_A_TWO_BY_TWO = 1 << 7;
      var WE_HAVE_INSTRUCTIONS = 1 << 8;
      gl.parts = [];
      var flags;
      do {
        flags = bin.readUshort(data, offset);
        offset += 2;
        var part = { m: { a: 1, b: 0, c: 0, d: 1, tx: 0, ty: 0 }, p1: -1, p2: -1 };
        gl.parts.push(part);
        part.glyphIndex = bin.readUshort(data, offset);
        offset += 2;
        if (flags & ARG_1_AND_2_ARE_WORDS) {
          var arg1 = bin.readShort(data, offset);
          offset += 2;
          var arg2 = bin.readShort(data, offset);
          offset += 2;
        } else {
          var arg1 = bin.readInt8(data, offset);
          offset++;
          var arg2 = bin.readInt8(data, offset);
          offset++;
        }
        if (flags & ARGS_ARE_XY_VALUES) {
          part.m.tx = arg1;
          part.m.ty = arg2;
        } else {
          part.p1 = arg1;
          part.p2 = arg2;
        }
        if (flags & WE_HAVE_A_SCALE) {
          part.m.a = part.m.d = bin.readF2dot14(data, offset);
          offset += 2;
        } else if (flags & WE_HAVE_AN_X_AND_Y_SCALE) {
          part.m.a = bin.readF2dot14(data, offset);
          offset += 2;
          part.m.d = bin.readF2dot14(data, offset);
          offset += 2;
        } else if (flags & WE_HAVE_A_TWO_BY_TWO) {
          part.m.a = bin.readF2dot14(data, offset);
          offset += 2;
          part.m.b = bin.readF2dot14(data, offset);
          offset += 2;
          part.m.c = bin.readF2dot14(data, offset);
          offset += 2;
          part.m.d = bin.readF2dot14(data, offset);
          offset += 2;
        }
      } while (flags & MORE_COMPONENTS);
      if (flags & WE_HAVE_INSTRUCTIONS) {
        var numInstr = bin.readUshort(data, offset);
        offset += 2;
        gl.instr = [];
        for (var i = 0; i < numInstr; i++) {
          gl.instr.push(data[offset]);
          offset++;
        }
      }
    }
    return gl;
  };
  Typr.GPOS = {};
  Typr.GPOS.parse = function(data, offset, length, font) {
    return Typr._lctf.parse(data, offset, length, font, Typr.GPOS.subt);
  };
  Typr.GPOS.subt = function(data, ltype, offset, ltable) {
    var bin = Typr._bin, offset0 = offset, tab = {};
    tab.fmt = bin.readUshort(data, offset);
    offset += 2;
    if (ltype == 1 || ltype == 2 || ltype == 3 || ltype == 7 || ltype == 8 && tab.fmt <= 2) {
      var covOff = bin.readUshort(data, offset);
      offset += 2;
      tab.coverage = Typr._lctf.readCoverage(data, covOff + offset0);
    }
    if (ltype == 1 && tab.fmt == 1) {
      var valFmt1 = bin.readUshort(data, offset);
      offset += 2;
      var ones1 = Typr._lctf.numOfOnes(valFmt1);
      if (valFmt1 != 0)
        tab.pos = Typr.GPOS.readValueRecord(data, offset, valFmt1);
    } else if (ltype == 2 && tab.fmt >= 1 && tab.fmt <= 2) {
      var valFmt1 = bin.readUshort(data, offset);
      offset += 2;
      var valFmt2 = bin.readUshort(data, offset);
      offset += 2;
      var ones1 = Typr._lctf.numOfOnes(valFmt1);
      var ones2 = Typr._lctf.numOfOnes(valFmt2);
      if (tab.fmt == 1) {
        tab.pairsets = [];
        var psc = bin.readUshort(data, offset);
        offset += 2;
        for (var i = 0; i < psc; i++) {
          var psoff = offset0 + bin.readUshort(data, offset);
          offset += 2;
          var pvc = bin.readUshort(data, psoff);
          psoff += 2;
          var arr = [];
          for (var j = 0; j < pvc; j++) {
            var gid2 = bin.readUshort(data, psoff);
            psoff += 2;
            var value1, value2;
            if (valFmt1 != 0) {
              value1 = Typr.GPOS.readValueRecord(data, psoff, valFmt1);
              psoff += ones1 * 2;
            }
            if (valFmt2 != 0) {
              value2 = Typr.GPOS.readValueRecord(data, psoff, valFmt2);
              psoff += ones2 * 2;
            }
            arr.push({ gid2, val1: value1, val2: value2 });
          }
          tab.pairsets.push(arr);
        }
      }
      if (tab.fmt == 2) {
        var classDef1 = bin.readUshort(data, offset);
        offset += 2;
        var classDef2 = bin.readUshort(data, offset);
        offset += 2;
        var class1Count = bin.readUshort(data, offset);
        offset += 2;
        var class2Count = bin.readUshort(data, offset);
        offset += 2;
        tab.classDef1 = Typr._lctf.readClassDef(data, offset0 + classDef1);
        tab.classDef2 = Typr._lctf.readClassDef(data, offset0 + classDef2);
        tab.matrix = [];
        for (var i = 0; i < class1Count; i++) {
          var row = [];
          for (var j = 0; j < class2Count; j++) {
            var value1 = null, value2 = null;
            if (valFmt1 != 0) {
              value1 = Typr.GPOS.readValueRecord(data, offset, valFmt1);
              offset += ones1 * 2;
            }
            if (valFmt2 != 0) {
              value2 = Typr.GPOS.readValueRecord(data, offset, valFmt2);
              offset += ones2 * 2;
            }
            row.push({ val1: value1, val2: value2 });
          }
          tab.matrix.push(row);
        }
      }
    } else if (ltype == 9 && tab.fmt == 1) {
      var extType = bin.readUshort(data, offset);
      offset += 2;
      var extOffset = bin.readUint(data, offset);
      offset += 4;
      if (ltable.ltype == 9) {
        ltable.ltype = extType;
      } else if (ltable.ltype != extType) {
        throw "invalid extension substitution";
      }
      return Typr.GPOS.subt(data, ltable.ltype, offset0 + extOffset);
    } else
      console.warn("unsupported GPOS table LookupType", ltype, "format", tab.fmt);
    return tab;
  };
  Typr.GPOS.readValueRecord = function(data, offset, valFmt) {
    var bin = Typr._bin;
    var arr = [];
    arr.push(valFmt & 1 ? bin.readShort(data, offset) : 0);
    offset += valFmt & 1 ? 2 : 0;
    arr.push(valFmt & 2 ? bin.readShort(data, offset) : 0);
    offset += valFmt & 2 ? 2 : 0;
    arr.push(valFmt & 4 ? bin.readShort(data, offset) : 0);
    offset += valFmt & 4 ? 2 : 0;
    arr.push(valFmt & 8 ? bin.readShort(data, offset) : 0);
    offset += valFmt & 8 ? 2 : 0;
    return arr;
  };
  Typr.GSUB = {};
  Typr.GSUB.parse = function(data, offset, length, font) {
    return Typr._lctf.parse(data, offset, length, font, Typr.GSUB.subt);
  };
  Typr.GSUB.subt = function(data, ltype, offset, ltable) {
    var bin = Typr._bin, offset0 = offset, tab = {};
    tab.fmt = bin.readUshort(data, offset);
    offset += 2;
    if (ltype != 1 && ltype != 4 && ltype != 5 && ltype != 6)
      return null;
    if (ltype == 1 || ltype == 4 || ltype == 5 && tab.fmt <= 2 || ltype == 6 && tab.fmt <= 2) {
      var covOff = bin.readUshort(data, offset);
      offset += 2;
      tab.coverage = Typr._lctf.readCoverage(data, offset0 + covOff);
    }
    if (ltype == 1 && tab.fmt >= 1 && tab.fmt <= 2) {
      if (tab.fmt == 1) {
        tab.delta = bin.readShort(data, offset);
        offset += 2;
      } else if (tab.fmt == 2) {
        var cnt = bin.readUshort(data, offset);
        offset += 2;
        tab.newg = bin.readUshorts(data, offset, cnt);
        offset += tab.newg.length * 2;
      }
    } else if (ltype == 4) {
      tab.vals = [];
      var cnt = bin.readUshort(data, offset);
      offset += 2;
      for (var i = 0; i < cnt; i++) {
        var loff = bin.readUshort(data, offset);
        offset += 2;
        tab.vals.push(Typr.GSUB.readLigatureSet(data, offset0 + loff));
      }
    } else if (ltype == 5 && tab.fmt == 2) {
      if (tab.fmt == 2) {
        var cDefOffset = bin.readUshort(data, offset);
        offset += 2;
        tab.cDef = Typr._lctf.readClassDef(data, offset0 + cDefOffset);
        tab.scset = [];
        var subClassSetCount = bin.readUshort(data, offset);
        offset += 2;
        for (var i = 0; i < subClassSetCount; i++) {
          var scsOff = bin.readUshort(data, offset);
          offset += 2;
          tab.scset.push(scsOff == 0 ? null : Typr.GSUB.readSubClassSet(data, offset0 + scsOff));
        }
      }
    } else if (ltype == 6 && tab.fmt == 3) {
      if (tab.fmt == 3) {
        for (var i = 0; i < 3; i++) {
          var cnt = bin.readUshort(data, offset);
          offset += 2;
          var cvgs = [];
          for (var j = 0; j < cnt; j++)
            cvgs.push(Typr._lctf.readCoverage(data, offset0 + bin.readUshort(data, offset + j * 2)));
          offset += cnt * 2;
          if (i == 0)
            tab.backCvg = cvgs;
          if (i == 1)
            tab.inptCvg = cvgs;
          if (i == 2)
            tab.ahedCvg = cvgs;
        }
        var cnt = bin.readUshort(data, offset);
        offset += 2;
        tab.lookupRec = Typr.GSUB.readSubstLookupRecords(data, offset, cnt);
      }
    } else if (ltype == 7 && tab.fmt == 1) {
      var extType = bin.readUshort(data, offset);
      offset += 2;
      var extOffset = bin.readUint(data, offset);
      offset += 4;
      if (ltable.ltype == 9) {
        ltable.ltype = extType;
      } else if (ltable.ltype != extType) {
        throw "invalid extension substitution";
      }
      return Typr.GSUB.subt(data, ltable.ltype, offset0 + extOffset);
    } else
      console.warn("unsupported GSUB table LookupType", ltype, "format", tab.fmt);
    return tab;
  };
  Typr.GSUB.readSubClassSet = function(data, offset) {
    var rUs = Typr._bin.readUshort, offset0 = offset, lset = [];
    var cnt = rUs(data, offset);
    offset += 2;
    for (var i = 0; i < cnt; i++) {
      var loff = rUs(data, offset);
      offset += 2;
      lset.push(Typr.GSUB.readSubClassRule(data, offset0 + loff));
    }
    return lset;
  };
  Typr.GSUB.readSubClassRule = function(data, offset) {
    var rUs = Typr._bin.readUshort, rule = {};
    var gcount = rUs(data, offset);
    offset += 2;
    var scount = rUs(data, offset);
    offset += 2;
    rule.input = [];
    for (var i = 0; i < gcount - 1; i++) {
      rule.input.push(rUs(data, offset));
      offset += 2;
    }
    rule.substLookupRecords = Typr.GSUB.readSubstLookupRecords(data, offset, scount);
    return rule;
  };
  Typr.GSUB.readSubstLookupRecords = function(data, offset, cnt) {
    var rUs = Typr._bin.readUshort;
    var out = [];
    for (var i = 0; i < cnt; i++) {
      out.push(rUs(data, offset), rUs(data, offset + 2));
      offset += 4;
    }
    return out;
  };
  Typr.GSUB.readChainSubClassSet = function(data, offset) {
    var bin = Typr._bin, offset0 = offset, lset = [];
    var cnt = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < cnt; i++) {
      var loff = bin.readUshort(data, offset);
      offset += 2;
      lset.push(Typr.GSUB.readChainSubClassRule(data, offset0 + loff));
    }
    return lset;
  };
  Typr.GSUB.readChainSubClassRule = function(data, offset) {
    var bin = Typr._bin, rule = {};
    var pps = ["backtrack", "input", "lookahead"];
    for (var pi = 0; pi < pps.length; pi++) {
      var cnt = bin.readUshort(data, offset);
      offset += 2;
      if (pi == 1)
        cnt--;
      rule[pps[pi]] = bin.readUshorts(data, offset, cnt);
      offset += rule[pps[pi]].length * 2;
    }
    var cnt = bin.readUshort(data, offset);
    offset += 2;
    rule.subst = bin.readUshorts(data, offset, cnt * 2);
    offset += rule.subst.length * 2;
    return rule;
  };
  Typr.GSUB.readLigatureSet = function(data, offset) {
    var bin = Typr._bin, offset0 = offset, lset = [];
    var lcnt = bin.readUshort(data, offset);
    offset += 2;
    for (var j = 0; j < lcnt; j++) {
      var loff = bin.readUshort(data, offset);
      offset += 2;
      lset.push(Typr.GSUB.readLigature(data, offset0 + loff));
    }
    return lset;
  };
  Typr.GSUB.readLigature = function(data, offset) {
    var bin = Typr._bin, lig = { chain: [] };
    lig.nglyph = bin.readUshort(data, offset);
    offset += 2;
    var ccnt = bin.readUshort(data, offset);
    offset += 2;
    for (var k = 0; k < ccnt - 1; k++) {
      lig.chain.push(bin.readUshort(data, offset));
      offset += 2;
    }
    return lig;
  };
  Typr.head = {};
  Typr.head.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = {};
    bin.readFixed(data, offset);
    offset += 4;
    obj.fontRevision = bin.readFixed(data, offset);
    offset += 4;
    bin.readUint(data, offset);
    offset += 4;
    bin.readUint(data, offset);
    offset += 4;
    obj.flags = bin.readUshort(data, offset);
    offset += 2;
    obj.unitsPerEm = bin.readUshort(data, offset);
    offset += 2;
    obj.created = bin.readUint64(data, offset);
    offset += 8;
    obj.modified = bin.readUint64(data, offset);
    offset += 8;
    obj.xMin = bin.readShort(data, offset);
    offset += 2;
    obj.yMin = bin.readShort(data, offset);
    offset += 2;
    obj.xMax = bin.readShort(data, offset);
    offset += 2;
    obj.yMax = bin.readShort(data, offset);
    offset += 2;
    obj.macStyle = bin.readUshort(data, offset);
    offset += 2;
    obj.lowestRecPPEM = bin.readUshort(data, offset);
    offset += 2;
    obj.fontDirectionHint = bin.readShort(data, offset);
    offset += 2;
    obj.indexToLocFormat = bin.readShort(data, offset);
    offset += 2;
    obj.glyphDataFormat = bin.readShort(data, offset);
    offset += 2;
    return obj;
  };
  Typr.hhea = {};
  Typr.hhea.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = {};
    bin.readFixed(data, offset);
    offset += 4;
    obj.ascender = bin.readShort(data, offset);
    offset += 2;
    obj.descender = bin.readShort(data, offset);
    offset += 2;
    obj.lineGap = bin.readShort(data, offset);
    offset += 2;
    obj.advanceWidthMax = bin.readUshort(data, offset);
    offset += 2;
    obj.minLeftSideBearing = bin.readShort(data, offset);
    offset += 2;
    obj.minRightSideBearing = bin.readShort(data, offset);
    offset += 2;
    obj.xMaxExtent = bin.readShort(data, offset);
    offset += 2;
    obj.caretSlopeRise = bin.readShort(data, offset);
    offset += 2;
    obj.caretSlopeRun = bin.readShort(data, offset);
    offset += 2;
    obj.caretOffset = bin.readShort(data, offset);
    offset += 2;
    offset += 4 * 2;
    obj.metricDataFormat = bin.readShort(data, offset);
    offset += 2;
    obj.numberOfHMetrics = bin.readUshort(data, offset);
    offset += 2;
    return obj;
  };
  Typr.hmtx = {};
  Typr.hmtx.parse = function(data, offset, length, font) {
    var bin = Typr._bin;
    var obj = {};
    obj.aWidth = [];
    obj.lsBearing = [];
    var aw = 0, lsb = 0;
    for (var i = 0; i < font.maxp.numGlyphs; i++) {
      if (i < font.hhea.numberOfHMetrics) {
        aw = bin.readUshort(data, offset);
        offset += 2;
        lsb = bin.readShort(data, offset);
        offset += 2;
      }
      obj.aWidth.push(aw);
      obj.lsBearing.push(lsb);
    }
    return obj;
  };
  Typr.kern = {};
  Typr.kern.parse = function(data, offset, length, font) {
    var bin = Typr._bin;
    var version = bin.readUshort(data, offset);
    offset += 2;
    if (version == 1)
      return Typr.kern.parseV1(data, offset - 2, length, font);
    var nTables = bin.readUshort(data, offset);
    offset += 2;
    var map = { glyph1: [], rval: [] };
    for (var i = 0; i < nTables; i++) {
      offset += 2;
      var length = bin.readUshort(data, offset);
      offset += 2;
      var coverage = bin.readUshort(data, offset);
      offset += 2;
      var format = coverage >>> 8;
      format &= 15;
      if (format == 0)
        offset = Typr.kern.readFormat0(data, offset, map);
      else
        throw "unknown kern table format: " + format;
    }
    return map;
  };
  Typr.kern.parseV1 = function(data, offset, length, font) {
    var bin = Typr._bin;
    bin.readFixed(data, offset);
    offset += 4;
    var nTables = bin.readUint(data, offset);
    offset += 4;
    var map = { glyph1: [], rval: [] };
    for (var i = 0; i < nTables; i++) {
      bin.readUint(data, offset);
      offset += 4;
      var coverage = bin.readUshort(data, offset);
      offset += 2;
      bin.readUshort(data, offset);
      offset += 2;
      var format = coverage >>> 8;
      format &= 15;
      if (format == 0)
        offset = Typr.kern.readFormat0(data, offset, map);
      else
        throw "unknown kern table format: " + format;
    }
    return map;
  };
  Typr.kern.readFormat0 = function(data, offset, map) {
    var bin = Typr._bin;
    var pleft = -1;
    var nPairs = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    for (var j = 0; j < nPairs; j++) {
      var left = bin.readUshort(data, offset);
      offset += 2;
      var right = bin.readUshort(data, offset);
      offset += 2;
      var value = bin.readShort(data, offset);
      offset += 2;
      if (left != pleft) {
        map.glyph1.push(left);
        map.rval.push({ glyph2: [], vals: [] });
      }
      var rval = map.rval[map.rval.length - 1];
      rval.glyph2.push(right);
      rval.vals.push(value);
      pleft = left;
    }
    return offset;
  };
  Typr.loca = {};
  Typr.loca.parse = function(data, offset, length, font) {
    var bin = Typr._bin;
    var obj = [];
    var ver = font.head.indexToLocFormat;
    var len = font.maxp.numGlyphs + 1;
    if (ver == 0)
      for (var i = 0; i < len; i++)
        obj.push(bin.readUshort(data, offset + (i << 1)) << 1);
    if (ver == 1)
      for (var i = 0; i < len; i++)
        obj.push(bin.readUint(data, offset + (i << 2)));
    return obj;
  };
  Typr.maxp = {};
  Typr.maxp.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = {};
    var ver = bin.readUint(data, offset);
    offset += 4;
    obj.numGlyphs = bin.readUshort(data, offset);
    offset += 2;
    if (ver == 65536) {
      obj.maxPoints = bin.readUshort(data, offset);
      offset += 2;
      obj.maxContours = bin.readUshort(data, offset);
      offset += 2;
      obj.maxCompositePoints = bin.readUshort(data, offset);
      offset += 2;
      obj.maxCompositeContours = bin.readUshort(data, offset);
      offset += 2;
      obj.maxZones = bin.readUshort(data, offset);
      offset += 2;
      obj.maxTwilightPoints = bin.readUshort(data, offset);
      offset += 2;
      obj.maxStorage = bin.readUshort(data, offset);
      offset += 2;
      obj.maxFunctionDefs = bin.readUshort(data, offset);
      offset += 2;
      obj.maxInstructionDefs = bin.readUshort(data, offset);
      offset += 2;
      obj.maxStackElements = bin.readUshort(data, offset);
      offset += 2;
      obj.maxSizeOfInstructions = bin.readUshort(data, offset);
      offset += 2;
      obj.maxComponentElements = bin.readUshort(data, offset);
      offset += 2;
      obj.maxComponentDepth = bin.readUshort(data, offset);
      offset += 2;
    }
    return obj;
  };
  Typr.name = {};
  Typr.name.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = {};
    bin.readUshort(data, offset);
    offset += 2;
    var count = bin.readUshort(data, offset);
    offset += 2;
    bin.readUshort(data, offset);
    offset += 2;
    var names2 = [
      "copyright",
      "fontFamily",
      "fontSubfamily",
      "ID",
      "fullName",
      "version",
      "postScriptName",
      "trademark",
      "manufacturer",
      "designer",
      "description",
      "urlVendor",
      "urlDesigner",
      "licence",
      "licenceURL",
      "---",
      "typoFamilyName",
      "typoSubfamilyName",
      "compatibleFull",
      "sampleText",
      "postScriptCID",
      "wwsFamilyName",
      "wwsSubfamilyName",
      "lightPalette",
      "darkPalette"
    ];
    var offset0 = offset;
    for (var i = 0; i < count; i++) {
      var platformID = bin.readUshort(data, offset);
      offset += 2;
      var encodingID = bin.readUshort(data, offset);
      offset += 2;
      var languageID = bin.readUshort(data, offset);
      offset += 2;
      var nameID = bin.readUshort(data, offset);
      offset += 2;
      var slen = bin.readUshort(data, offset);
      offset += 2;
      var noffset = bin.readUshort(data, offset);
      offset += 2;
      var cname = names2[nameID];
      var soff = offset0 + count * 12 + noffset;
      var str;
      if (platformID == 0)
        str = bin.readUnicode(data, soff, slen / 2);
      else if (platformID == 3 && encodingID == 0)
        str = bin.readUnicode(data, soff, slen / 2);
      else if (encodingID == 0)
        str = bin.readASCII(data, soff, slen);
      else if (encodingID == 1)
        str = bin.readUnicode(data, soff, slen / 2);
      else if (encodingID == 3)
        str = bin.readUnicode(data, soff, slen / 2);
      else if (platformID == 1) {
        str = bin.readASCII(data, soff, slen);
        console.warn("reading unknown MAC encoding " + encodingID + " as ASCII");
      } else
        throw "unknown encoding " + encodingID + ", platformID: " + platformID;
      var tid = "p" + platformID + "," + languageID.toString(16);
      if (obj[tid] == null)
        obj[tid] = {};
      obj[tid][cname !== void 0 ? cname : nameID] = str;
      obj[tid]._lang = languageID;
    }
    for (var p in obj)
      if (obj[p].postScriptName != null && obj[p]._lang == 1033)
        return obj[p];
    for (var p in obj)
      if (obj[p].postScriptName != null && obj[p]._lang == 0)
        return obj[p];
    for (var p in obj)
      if (obj[p].postScriptName != null && obj[p]._lang == 3084)
        return obj[p];
    for (var p in obj)
      if (obj[p].postScriptName != null)
        return obj[p];
    var tname;
    for (var p in obj) {
      tname = p;
      break;
    }
    console.warn("returning name table with languageID " + obj[tname]._lang);
    return obj[tname];
  };
  Typr["OS/2"] = {};
  Typr["OS/2"].parse = function(data, offset, length) {
    var bin = Typr._bin;
    var ver = bin.readUshort(data, offset);
    offset += 2;
    var obj = {};
    if (ver == 0)
      Typr["OS/2"].version0(data, offset, obj);
    else if (ver == 1)
      Typr["OS/2"].version1(data, offset, obj);
    else if (ver == 2 || ver == 3 || ver == 4)
      Typr["OS/2"].version2(data, offset, obj);
    else if (ver == 5)
      Typr["OS/2"].version5(data, offset, obj);
    else
      throw "unknown OS/2 table version: " + ver;
    return obj;
  };
  Typr["OS/2"].version0 = function(data, offset, obj) {
    var bin = Typr._bin;
    obj.xAvgCharWidth = bin.readShort(data, offset);
    offset += 2;
    obj.usWeightClass = bin.readUshort(data, offset);
    offset += 2;
    obj.usWidthClass = bin.readUshort(data, offset);
    offset += 2;
    obj.fsType = bin.readUshort(data, offset);
    offset += 2;
    obj.ySubscriptXSize = bin.readShort(data, offset);
    offset += 2;
    obj.ySubscriptYSize = bin.readShort(data, offset);
    offset += 2;
    obj.ySubscriptXOffset = bin.readShort(data, offset);
    offset += 2;
    obj.ySubscriptYOffset = bin.readShort(data, offset);
    offset += 2;
    obj.ySuperscriptXSize = bin.readShort(data, offset);
    offset += 2;
    obj.ySuperscriptYSize = bin.readShort(data, offset);
    offset += 2;
    obj.ySuperscriptXOffset = bin.readShort(data, offset);
    offset += 2;
    obj.ySuperscriptYOffset = bin.readShort(data, offset);
    offset += 2;
    obj.yStrikeoutSize = bin.readShort(data, offset);
    offset += 2;
    obj.yStrikeoutPosition = bin.readShort(data, offset);
    offset += 2;
    obj.sFamilyClass = bin.readShort(data, offset);
    offset += 2;
    obj.panose = bin.readBytes(data, offset, 10);
    offset += 10;
    obj.ulUnicodeRange1 = bin.readUint(data, offset);
    offset += 4;
    obj.ulUnicodeRange2 = bin.readUint(data, offset);
    offset += 4;
    obj.ulUnicodeRange3 = bin.readUint(data, offset);
    offset += 4;
    obj.ulUnicodeRange4 = bin.readUint(data, offset);
    offset += 4;
    obj.achVendID = [bin.readInt8(data, offset), bin.readInt8(data, offset + 1), bin.readInt8(data, offset + 2), bin.readInt8(data, offset + 3)];
    offset += 4;
    obj.fsSelection = bin.readUshort(data, offset);
    offset += 2;
    obj.usFirstCharIndex = bin.readUshort(data, offset);
    offset += 2;
    obj.usLastCharIndex = bin.readUshort(data, offset);
    offset += 2;
    obj.sTypoAscender = bin.readShort(data, offset);
    offset += 2;
    obj.sTypoDescender = bin.readShort(data, offset);
    offset += 2;
    obj.sTypoLineGap = bin.readShort(data, offset);
    offset += 2;
    obj.usWinAscent = bin.readUshort(data, offset);
    offset += 2;
    obj.usWinDescent = bin.readUshort(data, offset);
    offset += 2;
    return offset;
  };
  Typr["OS/2"].version1 = function(data, offset, obj) {
    var bin = Typr._bin;
    offset = Typr["OS/2"].version0(data, offset, obj);
    obj.ulCodePageRange1 = bin.readUint(data, offset);
    offset += 4;
    obj.ulCodePageRange2 = bin.readUint(data, offset);
    offset += 4;
    return offset;
  };
  Typr["OS/2"].version2 = function(data, offset, obj) {
    var bin = Typr._bin;
    offset = Typr["OS/2"].version1(data, offset, obj);
    obj.sxHeight = bin.readShort(data, offset);
    offset += 2;
    obj.sCapHeight = bin.readShort(data, offset);
    offset += 2;
    obj.usDefault = bin.readUshort(data, offset);
    offset += 2;
    obj.usBreak = bin.readUshort(data, offset);
    offset += 2;
    obj.usMaxContext = bin.readUshort(data, offset);
    offset += 2;
    return offset;
  };
  Typr["OS/2"].version5 = function(data, offset, obj) {
    var bin = Typr._bin;
    offset = Typr["OS/2"].version2(data, offset, obj);
    obj.usLowerOpticalPointSize = bin.readUshort(data, offset);
    offset += 2;
    obj.usUpperOpticalPointSize = bin.readUshort(data, offset);
    offset += 2;
    return offset;
  };
  Typr.post = {};
  Typr.post.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = {};
    obj.version = bin.readFixed(data, offset);
    offset += 4;
    obj.italicAngle = bin.readFixed(data, offset);
    offset += 4;
    obj.underlinePosition = bin.readShort(data, offset);
    offset += 2;
    obj.underlineThickness = bin.readShort(data, offset);
    offset += 2;
    return obj;
  };
  Typr.SVG = {};
  Typr.SVG.parse = function(data, offset, length) {
    var bin = Typr._bin;
    var obj = { entries: [] };
    var offset0 = offset;
    bin.readUshort(data, offset);
    offset += 2;
    var svgDocIndexOffset = bin.readUint(data, offset);
    offset += 4;
    bin.readUint(data, offset);
    offset += 4;
    offset = svgDocIndexOffset + offset0;
    var numEntries = bin.readUshort(data, offset);
    offset += 2;
    for (var i = 0; i < numEntries; i++) {
      var startGlyphID = bin.readUshort(data, offset);
      offset += 2;
      var endGlyphID = bin.readUshort(data, offset);
      offset += 2;
      var svgDocOffset = bin.readUint(data, offset);
      offset += 4;
      var svgDocLength = bin.readUint(data, offset);
      offset += 4;
      var sbuf = new Uint8Array(data.buffer, offset0 + svgDocOffset + svgDocIndexOffset, svgDocLength);
      var svg = bin.readUTF8(sbuf, 0, sbuf.length);
      for (var f = startGlyphID; f <= endGlyphID; f++) {
        obj.entries[f] = svg;
      }
    }
    return obj;
  };
  Typr.SVG.toPath = function(str) {
    var pth = { cmds: [], crds: [] };
    if (str == null)
      return pth;
    var prsr = new DOMParser();
    var doc = prsr["parseFromString"](str, "image/svg+xml");
    var svg = doc.firstChild;
    while (svg.tagName != "svg")
      svg = svg.nextSibling;
    var vb = svg.getAttribute("viewBox");
    if (vb)
      vb = vb.trim().split(" ").map(parseFloat);
    else
      vb = [0, 0, 1e3, 1e3];
    Typr.SVG._toPath(svg.children, pth);
    for (var i = 0; i < pth.crds.length; i += 2) {
      var x = pth.crds[i], y = pth.crds[i + 1];
      x -= vb[0];
      y -= vb[1];
      y = -y;
      pth.crds[i] = x;
      pth.crds[i + 1] = y;
    }
    return pth;
  };
  Typr.SVG._toPath = function(nds, pth, fill) {
    for (var ni = 0; ni < nds.length; ni++) {
      var nd = nds[ni], tn = nd.tagName;
      var cfl = nd.getAttribute("fill");
      if (cfl == null)
        cfl = fill;
      if (tn == "g")
        Typr.SVG._toPath(nd.children, pth, cfl);
      else if (tn == "path") {
        pth.cmds.push(cfl ? cfl : "#000000");
        var d = nd.getAttribute("d");
        var toks = Typr.SVG._tokens(d);
        Typr.SVG._toksToPath(toks, pth);
        pth.cmds.push("X");
      } else if (tn == "defs") ;
      else
        console.warn(tn, nd);
    }
  };
  Typr.SVG._tokens = function(d) {
    var ts = [], off = 0, rn = false, cn = "";
    while (off < d.length) {
      var cc = d.charCodeAt(off), ch = d.charAt(off);
      off++;
      var isNum = 48 <= cc && cc <= 57 || ch == "." || ch == "-";
      if (rn) {
        if (ch == "-") {
          ts.push(parseFloat(cn));
          cn = ch;
        } else if (isNum)
          cn += ch;
        else {
          ts.push(parseFloat(cn));
          if (ch != "," && ch != " ")
            ts.push(ch);
          rn = false;
        }
      } else {
        if (isNum) {
          cn = ch;
          rn = true;
        } else if (ch != "," && ch != " ")
          ts.push(ch);
      }
    }
    if (rn)
      ts.push(parseFloat(cn));
    return ts;
  };
  Typr.SVG._toksToPath = function(ts, pth) {
    var i = 0, x = 0, y = 0, ox = 0, oy = 0;
    var pc = { "M": 2, "L": 2, "H": 1, "V": 1, "S": 4, "C": 6 };
    var cmds = pth.cmds, crds = pth.crds;
    while (i < ts.length) {
      var cmd = ts[i];
      i++;
      if (cmd == "z") {
        cmds.push("Z");
        x = ox;
        y = oy;
      } else {
        var cmu = cmd.toUpperCase();
        var ps = pc[cmu], reps = Typr.SVG._reps(ts, i, ps);
        for (var j = 0; j < reps; j++) {
          var xi = 0, yi = 0;
          if (cmd != cmu) {
            xi = x;
            yi = y;
          }
          if (cmu == "M") {
            x = xi + ts[i++];
            y = yi + ts[i++];
            cmds.push("M");
            crds.push(x, y);
            ox = x;
            oy = y;
          } else if (cmu == "L") {
            x = xi + ts[i++];
            y = yi + ts[i++];
            cmds.push("L");
            crds.push(x, y);
          } else if (cmu == "H") {
            x = xi + ts[i++];
            cmds.push("L");
            crds.push(x, y);
          } else if (cmu == "V") {
            y = yi + ts[i++];
            cmds.push("L");
            crds.push(x, y);
          } else if (cmu == "C") {
            var x1 = xi + ts[i++], y1 = yi + ts[i++], x2 = xi + ts[i++], y2 = yi + ts[i++], x3 = xi + ts[i++], y3 = yi + ts[i++];
            cmds.push("C");
            crds.push(x1, y1, x2, y2, x3, y3);
            x = x3;
            y = y3;
          } else if (cmu == "S") {
            var co = Math.max(crds.length - 4, 0);
            var x1 = x + x - crds[co], y1 = y + y - crds[co + 1];
            var x2 = xi + ts[i++], y2 = yi + ts[i++], x3 = xi + ts[i++], y3 = yi + ts[i++];
            cmds.push("C");
            crds.push(x1, y1, x2, y2, x3, y3);
            x = x3;
            y = y3;
          } else
            console.warn("Unknown SVG command " + cmd);
        }
      }
    }
  };
  Typr.SVG._reps = function(ts, off, ps) {
    var i = off;
    while (i < ts.length) {
      if (typeof ts[i] == "string")
        break;
      i += ps;
    }
    return (i - off) / ps;
  };
  if (Typr == null)
    Typr = {};
  if (Typr.U == null)
    Typr.U = {};
  Typr.U.codeToGlyph = function(font, code) {
    var cmap = font.cmap;
    for (var _i = 0, _a = [cmap.p0e4, cmap.p3e1, cmap.p3e10, cmap.p0e3, cmap.p1e0]; _i < _a.length; _i++) {
      var tind = _a[_i];
      if (tind == null)
        continue;
      var tab = cmap.tables[tind];
      if (tab.format == 0) {
        if (code >= tab.map.length)
          continue;
        return tab.map[code];
      } else if (tab.format == 4) {
        var sind = -1;
        for (var i = 0; i < tab.endCount.length; i++) {
          if (code <= tab.endCount[i]) {
            sind = i;
            break;
          }
        }
        if (sind == -1)
          continue;
        if (tab.startCount[sind] > code)
          continue;
        var gli = 0;
        if (tab.idRangeOffset[sind] != 0) {
          gli = tab.glyphIdArray[code - tab.startCount[sind] + (tab.idRangeOffset[sind] >> 1) - (tab.idRangeOffset.length - sind)];
        } else {
          gli = code + tab.idDelta[sind];
        }
        return gli & 65535;
      } else if (tab.format == 12) {
        if (code > tab.groups[tab.groups.length - 1][1])
          continue;
        for (var i = 0; i < tab.groups.length; i++) {
          var grp = tab.groups[i];
          if (grp[0] <= code && code <= grp[1])
            return grp[2] + (code - grp[0]);
        }
        continue;
      } else {
        throw "unknown cmap table format " + tab.format;
      }
    }
    return 0;
  };
  Typr.U.glyphToPath = function(font, gid) {
    var path = { cmds: [], crds: [] };
    if (font.SVG && font.SVG.entries[gid]) {
      var p = font.SVG.entries[gid];
      if (p == null)
        return path;
      if (typeof p == "string") {
        p = Typr.SVG.toPath(p);
        font.SVG.entries[gid] = p;
      }
      return p;
    } else if (font.CFF) {
      var state = { x: 0, y: 0, stack: [], nStems: 0, haveWidth: false, width: font.CFF.Private ? font.CFF.Private.defaultWidthX : 0, open: false };
      var cff = font.CFF, pdct = font.CFF.Private;
      if (cff.ROS) {
        var gi = 0;
        while (cff.FDSelect[gi + 2] <= gid)
          gi += 2;
        pdct = cff.FDArray[cff.FDSelect[gi + 1]].Private;
      }
      Typr.U._drawCFF(font.CFF.CharStrings[gid], state, cff, pdct, path);
    } else if (font.glyf) {
      Typr.U._drawGlyf(gid, font, path);
    }
    return path;
  };
  Typr.U._drawGlyf = function(gid, font, path) {
    var gl = font.glyf[gid];
    if (gl == null)
      gl = font.glyf[gid] = Typr.glyf._parseGlyf(font, gid);
    if (gl != null) {
      if (gl.noc > -1) {
        Typr.U._simpleGlyph(gl, path);
      } else {
        Typr.U._compoGlyph(gl, font, path);
      }
    }
  };
  Typr.U._simpleGlyph = function(gl, p) {
    for (var c = 0; c < gl.noc; c++) {
      var i0 = c == 0 ? 0 : gl.endPts[c - 1] + 1;
      var il = gl.endPts[c];
      for (var i = i0; i <= il; i++) {
        var pr = i == i0 ? il : i - 1;
        var nx = i == il ? i0 : i + 1;
        var onCurve = gl.flags[i] & 1;
        var prOnCurve = gl.flags[pr] & 1;
        var nxOnCurve = gl.flags[nx] & 1;
        var x = gl.xs[i], y = gl.ys[i];
        if (i == i0) {
          if (onCurve) {
            if (prOnCurve) {
              Typr.U.P.moveTo(p, gl.xs[pr], gl.ys[pr]);
            } else {
              Typr.U.P.moveTo(p, x, y);
              continue;
            }
          } else {
            if (prOnCurve) {
              Typr.U.P.moveTo(p, gl.xs[pr], gl.ys[pr]);
            } else {
              Typr.U.P.moveTo(p, (gl.xs[pr] + x) / 2, (gl.ys[pr] + y) / 2);
            }
          }
        }
        if (onCurve) {
          if (prOnCurve)
            Typr.U.P.lineTo(p, x, y);
        } else {
          if (nxOnCurve) {
            Typr.U.P.qcurveTo(p, x, y, gl.xs[nx], gl.ys[nx]);
          } else {
            Typr.U.P.qcurveTo(p, x, y, (x + gl.xs[nx]) / 2, (y + gl.ys[nx]) / 2);
          }
        }
      }
      Typr.U.P.closePath(p);
    }
  };
  Typr.U._compoGlyph = function(gl, font, p) {
    for (var j = 0; j < gl.parts.length; j++) {
      var path = { cmds: [], crds: [] };
      var prt = gl.parts[j];
      Typr.U._drawGlyf(prt.glyphIndex, font, path);
      var m = prt.m;
      for (var i = 0; i < path.crds.length; i += 2) {
        var x = path.crds[i], y = path.crds[i + 1];
        p.crds.push(x * m.a + y * m.b + m.tx);
        p.crds.push(x * m.c + y * m.d + m.ty);
      }
      for (var i = 0; i < path.cmds.length; i++) {
        p.cmds.push(path.cmds[i]);
      }
    }
  };
  Typr.U._getGlyphClass = function(g, cd) {
    var intr = Typr._lctf.getInterval(cd, g);
    return intr == -1 ? 0 : cd[intr + 2];
  };
  Typr.U.getPairAdjustment = function(font, g1, g2) {
    var hasGPOSkern = false;
    if (font.GPOS) {
      var gpos = font["GPOS"];
      var llist = gpos.lookupList, flist = gpos.featureList;
      var tused = [];
      for (var i = 0; i < flist.length; i++) {
        var fl = flist[i];
        if (fl.tag != "kern")
          continue;
        hasGPOSkern = true;
        for (var ti = 0; ti < fl.tab.length; ti++) {
          if (tused[fl.tab[ti]])
            continue;
          tused[fl.tab[ti]] = true;
          var tab = llist[fl.tab[ti]];
          for (var j = 0; j < tab.tabs.length; j++) {
            if (tab.tabs[j] == null)
              continue;
            var ltab = tab.tabs[j], ind;
            if (ltab.coverage) {
              ind = Typr._lctf.coverageIndex(ltab.coverage, g1);
              if (ind == -1)
                continue;
            }
            if (tab.ltype == 1) ;
            else if (tab.ltype == 2) {
              var adj = null;
              if (ltab.fmt == 1) {
                var right = ltab.pairsets[ind];
                for (var i = 0; i < right.length; i++) {
                  if (right[i].gid2 == g2)
                    adj = right[i];
                }
              } else if (ltab.fmt == 2) {
                var c1 = Typr.U._getGlyphClass(g1, ltab.classDef1);
                var c2 = Typr.U._getGlyphClass(g2, ltab.classDef2);
                adj = ltab.matrix[c1][c2];
              }
              if (adj) {
                var offset = 0;
                if (adj.val1 && adj.val1[2])
                  offset += adj.val1[2];
                if (adj.val2 && adj.val2[0])
                  offset += adj.val2[0];
                return offset;
              }
            }
          }
        }
      }
    }
    if (font.kern && !hasGPOSkern) {
      var ind1 = font.kern.glyph1.indexOf(g1);
      if (ind1 != -1) {
        var ind2 = font.kern.rval[ind1].glyph2.indexOf(g2);
        if (ind2 != -1)
          return font.kern.rval[ind1].vals[ind2];
      }
    }
    return 0;
  };
  Typr.U.stringToGlyphs = function(font, str) {
    var gls = [];
    for (var i = 0; i < str.length; i++) {
      var cc = str.codePointAt(i);
      if (cc > 65535)
        i++;
      gls.push(Typr.U.codeToGlyph(font, cc));
    }
    for (var i = 0; i < str.length; i++) {
      var cc = str.codePointAt(i);
      if (cc == 2367) {
        var t = gls[i - 1];
        gls[i - 1] = gls[i];
        gls[i] = t;
      }
      if (cc > 65535)
        i++;
    }
    var gsub = font["GSUB"];
    if (gsub == null)
      return gls;
    var llist = gsub.lookupList, flist = gsub.featureList;
    var cligs = [
      "rlig",
      "liga",
      "mset",
      "isol",
      "init",
      "fina",
      "medi",
      "half",
      "pres",
      "blws"
      /* Tibetan fonts like Himalaya.ttf */
    ];
    var tused = [];
    for (var fi = 0; fi < flist.length; fi++) {
      var fl = flist[fi];
      if (cligs.indexOf(fl.tag) == -1)
        continue;
      for (var ti = 0; ti < fl.tab.length; ti++) {
        if (tused[fl.tab[ti]])
          continue;
        tused[fl.tab[ti]] = true;
        var tab = llist[fl.tab[ti]];
        for (var ci = 0; ci < gls.length; ci++) {
          var feat = Typr.U._getWPfeature(str, ci);
          if ("isol,init,fina,medi".indexOf(fl.tag) != -1 && fl.tag != feat)
            continue;
          Typr.U._applySubs(gls, ci, tab, llist);
        }
      }
    }
    return gls;
  };
  Typr.U._getWPfeature = function(str, ci) {
    var wsep = '\n	" ,.:;!?()  ،';
    var R = "آأؤإاةدذرزوٱٲٳٵٶٷڈډڊڋڌڍڎڏڐڑڒړڔڕږڗژڙۀۃۄۅۆۇۈۉۊۋۍۏےۓەۮۯܐܕܖܗܘܙܞܨܪܬܯݍݙݚݛݫݬݱݳݴݸݹࡀࡆࡇࡉࡔࡧࡩࡪࢪࢫࢬࢮࢱࢲࢹૅેૉ૊૎૏ૐ૑૒૝ૡ૤૯஁ஃ஄அஉ஌எஏ஑னப஫஬";
    var L = "ꡲ્૗";
    var slft = ci == 0 || wsep.indexOf(str[ci - 1]) != -1;
    var srgt = ci == str.length - 1 || wsep.indexOf(str[ci + 1]) != -1;
    if (!slft && R.indexOf(str[ci - 1]) != -1)
      slft = true;
    if (!srgt && R.indexOf(str[ci]) != -1)
      srgt = true;
    if (!srgt && L.indexOf(str[ci + 1]) != -1)
      srgt = true;
    if (!slft && L.indexOf(str[ci]) != -1)
      slft = true;
    var feat = null;
    if (slft) {
      feat = srgt ? "isol" : "init";
    } else {
      feat = srgt ? "fina" : "medi";
    }
    return feat;
  };
  Typr.U._applySubs = function(gls, ci, tab, llist) {
    var rlim = gls.length - ci - 1;
    for (var j = 0; j < tab.tabs.length; j++) {
      if (tab.tabs[j] == null)
        continue;
      var ltab = tab.tabs[j], ind;
      if (ltab.coverage) {
        ind = Typr._lctf.coverageIndex(ltab.coverage, gls[ci]);
        if (ind == -1)
          continue;
      }
      if (tab.ltype == 1) {
        gls[ci];
        if (ltab.fmt == 1)
          gls[ci] = gls[ci] + ltab.delta;
        else
          gls[ci] = ltab.newg[ind];
      } else if (tab.ltype == 4) {
        var vals = ltab.vals[ind];
        for (var k = 0; k < vals.length; k++) {
          var lig = vals[k], rl = lig.chain.length;
          if (rl > rlim)
            continue;
          var good = true, em1 = 0;
          for (var l = 0; l < rl; l++) {
            while (gls[ci + em1 + (1 + l)] == -1)
              em1++;
            if (lig.chain[l] != gls[ci + em1 + (1 + l)])
              good = false;
          }
          if (!good)
            continue;
          gls[ci] = lig.nglyph;
          for (var l = 0; l < rl + em1; l++)
            gls[ci + l + 1] = -1;
          break;
        }
      } else if (tab.ltype == 5 && ltab.fmt == 2) {
        var cind = Typr._lctf.getInterval(ltab.cDef, gls[ci]);
        var cls = ltab.cDef[cind + 2], scs = ltab.scset[cls];
        for (var i = 0; i < scs.length; i++) {
          var sc = scs[i], inp = sc.input;
          if (inp.length > rlim)
            continue;
          var good = true;
          for (var l = 0; l < inp.length; l++) {
            var cind2 = Typr._lctf.getInterval(ltab.cDef, gls[ci + 1 + l]);
            if (cind == -1 && ltab.cDef[cind2 + 2] != inp[l]) {
              good = false;
              break;
            }
          }
          if (!good)
            continue;
          var lrs = sc.substLookupRecords;
          for (var k = 0; k < lrs.length; k += 2) {
            lrs[k];
            lrs[k + 1];
          }
        }
      } else if (tab.ltype == 6 && ltab.fmt == 3) {
        if (!Typr.U._glsCovered(gls, ltab.backCvg, ci - ltab.backCvg.length))
          continue;
        if (!Typr.U._glsCovered(gls, ltab.inptCvg, ci))
          continue;
        if (!Typr.U._glsCovered(gls, ltab.ahedCvg, ci + ltab.inptCvg.length))
          continue;
        var lr = ltab.lookupRec;
        for (var i = 0; i < lr.length; i += 2) {
          var cind = lr[i], tab2 = llist[lr[i + 1]];
          Typr.U._applySubs(gls, ci + cind, tab2, llist);
        }
      }
    }
  };
  Typr.U._glsCovered = function(gls, cvgs, ci) {
    for (var i = 0; i < cvgs.length; i++) {
      var ind = Typr._lctf.coverageIndex(cvgs[i], gls[ci + i]);
      if (ind == -1)
        return false;
    }
    return true;
  };
  Typr.U.glyphsToPath = function(font, gls, clr) {
    var tpath = { cmds: [], crds: [] };
    var x = 0;
    for (var i = 0; i < gls.length; i++) {
      var gid = gls[i];
      if (gid == -1)
        continue;
      var gid2 = i < gls.length - 1 && gls[i + 1] != -1 ? gls[i + 1] : 0;
      var path = Typr.U.glyphToPath(font, gid);
      for (var j = 0; j < path.crds.length; j += 2) {
        tpath.crds.push(path.crds[j] + x);
        tpath.crds.push(path.crds[j + 1]);
      }
      if (clr)
        tpath.cmds.push(clr);
      for (var j = 0; j < path.cmds.length; j++)
        tpath.cmds.push(path.cmds[j]);
      if (clr)
        tpath.cmds.push("X");
      x += font.hmtx.aWidth[gid];
      if (i < gls.length - 1)
        x += Typr.U.getPairAdjustment(font, gid, gid2);
    }
    return tpath;
  };
  Typr.U.pathToSVG = function(path, prec) {
    if (prec == null)
      prec = 5;
    var out = [], co = 0, lmap = { "M": 2, "L": 2, "Q": 4, "C": 6 };
    for (var i = 0; i < path.cmds.length; i++) {
      var cmd = path.cmds[i], cn = co + (lmap[cmd] ? lmap[cmd] : 0);
      out.push(cmd);
      while (co < cn) {
        var c = path.crds[co++];
        out.push(parseFloat(c.toFixed(prec)) + (co == cn ? "" : " "));
      }
    }
    return out.join("");
  };
  Typr.U.pathToContext = function(path, ctx) {
    var c = 0, crds = path.crds;
    for (var j = 0; j < path.cmds.length; j++) {
      var cmd = path.cmds[j];
      if (cmd == "M") {
        ctx.moveTo(crds[c], crds[c + 1]);
        c += 2;
      } else if (cmd == "L") {
        ctx.lineTo(crds[c], crds[c + 1]);
        c += 2;
      } else if (cmd == "C") {
        ctx.bezierCurveTo(crds[c], crds[c + 1], crds[c + 2], crds[c + 3], crds[c + 4], crds[c + 5]);
        c += 6;
      } else if (cmd == "Q") {
        ctx.quadraticCurveTo(crds[c], crds[c + 1], crds[c + 2], crds[c + 3]);
        c += 4;
      } else if (cmd.charAt(0) == "#") {
        ctx.beginPath();
        ctx.fillStyle = cmd;
      } else if (cmd == "Z") {
        ctx.closePath();
      } else if (cmd == "X") {
        ctx.fill();
      }
    }
  };
  Typr.U.P = {};
  Typr.U.P.moveTo = function(p, x, y) {
    p.cmds.push("M");
    p.crds.push(x, y);
  };
  Typr.U.P.lineTo = function(p, x, y) {
    p.cmds.push("L");
    p.crds.push(x, y);
  };
  Typr.U.P.curveTo = function(p, a, b, c, d, e, f) {
    p.cmds.push("C");
    p.crds.push(a, b, c, d, e, f);
  };
  Typr.U.P.qcurveTo = function(p, a, b, c, d) {
    p.cmds.push("Q");
    p.crds.push(a, b, c, d);
  };
  Typr.U.P.closePath = function(p) {
    p.cmds.push("Z");
  };
  Typr.U._drawCFF = function(cmds, state, font, pdct, p) {
    var stack = state.stack;
    var nStems = state.nStems, haveWidth = state.haveWidth, width = state.width, open = state.open;
    var i = 0;
    var x = state.x, y = state.y, c1x = 0, c1y = 0, c2x = 0, c2y = 0, c3x = 0, c3y = 0, c4x = 0, c4y = 0, jpx = 0, jpy = 0;
    var o = { val: 0, size: 0 };
    while (i < cmds.length) {
      Typr.CFF.getCharString(cmds, i, o);
      var v = o.val;
      i += o.size;
      if (v == "o1" || v == "o18") {
        var hasWidthArg;
        hasWidthArg = stack.length % 2 !== 0;
        if (hasWidthArg && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
        }
        nStems += stack.length >> 1;
        stack.length = 0;
        haveWidth = true;
      } else if (v == "o3" || v == "o23") {
        var hasWidthArg;
        hasWidthArg = stack.length % 2 !== 0;
        if (hasWidthArg && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
        }
        nStems += stack.length >> 1;
        stack.length = 0;
        haveWidth = true;
      } else if (v == "o4") {
        if (stack.length > 1 && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
          haveWidth = true;
        }
        if (open)
          Typr.U.P.closePath(p);
        y += stack.pop();
        Typr.U.P.moveTo(p, x, y);
        open = true;
      } else if (v == "o5") {
        while (stack.length > 0) {
          x += stack.shift();
          y += stack.shift();
          Typr.U.P.lineTo(p, x, y);
        }
      } else if (v == "o6" || v == "o7") {
        var count = stack.length;
        var isX = v == "o6";
        for (var j = 0; j < count; j++) {
          var sval = stack.shift();
          if (isX) {
            x += sval;
          } else {
            y += sval;
          }
          isX = !isX;
          Typr.U.P.lineTo(p, x, y);
        }
      } else if (v == "o8" || v == "o24") {
        var count = stack.length;
        var index = 0;
        while (index + 6 <= count) {
          c1x = x + stack.shift();
          c1y = y + stack.shift();
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          x = c2x + stack.shift();
          y = c2y + stack.shift();
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
          index += 6;
        }
        if (v == "o24") {
          x += stack.shift();
          y += stack.shift();
          Typr.U.P.lineTo(p, x, y);
        }
      } else if (v == "o11") {
        break;
      } else if (v == "o1234" || v == "o1235" || v == "o1236" || v == "o1237") {
        if (v == "o1234") {
          c1x = x + stack.shift();
          c1y = y;
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          jpx = c2x + stack.shift();
          jpy = c2y;
          c3x = jpx + stack.shift();
          c3y = c2y;
          c4x = c3x + stack.shift();
          c4y = y;
          x = c4x + stack.shift();
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, jpx, jpy);
          Typr.U.P.curveTo(p, c3x, c3y, c4x, c4y, x, y);
        }
        if (v == "o1235") {
          c1x = x + stack.shift();
          c1y = y + stack.shift();
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          jpx = c2x + stack.shift();
          jpy = c2y + stack.shift();
          c3x = jpx + stack.shift();
          c3y = jpy + stack.shift();
          c4x = c3x + stack.shift();
          c4y = c3y + stack.shift();
          x = c4x + stack.shift();
          y = c4y + stack.shift();
          stack.shift();
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, jpx, jpy);
          Typr.U.P.curveTo(p, c3x, c3y, c4x, c4y, x, y);
        }
        if (v == "o1236") {
          c1x = x + stack.shift();
          c1y = y + stack.shift();
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          jpx = c2x + stack.shift();
          jpy = c2y;
          c3x = jpx + stack.shift();
          c3y = c2y;
          c4x = c3x + stack.shift();
          c4y = c3y + stack.shift();
          x = c4x + stack.shift();
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, jpx, jpy);
          Typr.U.P.curveTo(p, c3x, c3y, c4x, c4y, x, y);
        }
        if (v == "o1237") {
          c1x = x + stack.shift();
          c1y = y + stack.shift();
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          jpx = c2x + stack.shift();
          jpy = c2y + stack.shift();
          c3x = jpx + stack.shift();
          c3y = jpy + stack.shift();
          c4x = c3x + stack.shift();
          c4y = c3y + stack.shift();
          if (Math.abs(c4x - x) > Math.abs(c4y - y)) {
            x = c4x + stack.shift();
          } else {
            y = c4y + stack.shift();
          }
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, jpx, jpy);
          Typr.U.P.curveTo(p, c3x, c3y, c4x, c4y, x, y);
        }
      } else if (v == "o14") {
        if (stack.length > 0 && !haveWidth) {
          width = stack.shift() + font.nominalWidthX;
          haveWidth = true;
        }
        if (stack.length == 4) {
          var adx = stack.shift();
          var ady = stack.shift();
          var bchar = stack.shift();
          var achar = stack.shift();
          var bind = Typr.CFF.glyphBySE(font, bchar);
          var aind = Typr.CFF.glyphBySE(font, achar);
          Typr.U._drawCFF(font.CharStrings[bind], state, font, pdct, p);
          state.x = adx;
          state.y = ady;
          Typr.U._drawCFF(font.CharStrings[aind], state, font, pdct, p);
        }
        if (open) {
          Typr.U.P.closePath(p);
          open = false;
        }
      } else if (v == "o19" || v == "o20") {
        var hasWidthArg;
        hasWidthArg = stack.length % 2 !== 0;
        if (hasWidthArg && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
        }
        nStems += stack.length >> 1;
        stack.length = 0;
        haveWidth = true;
        i += nStems + 7 >> 3;
      } else if (v == "o21") {
        if (stack.length > 2 && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
          haveWidth = true;
        }
        y += stack.pop();
        x += stack.pop();
        if (open)
          Typr.U.P.closePath(p);
        Typr.U.P.moveTo(p, x, y);
        open = true;
      } else if (v == "o22") {
        if (stack.length > 1 && !haveWidth) {
          width = stack.shift() + pdct.nominalWidthX;
          haveWidth = true;
        }
        x += stack.pop();
        if (open)
          Typr.U.P.closePath(p);
        Typr.U.P.moveTo(p, x, y);
        open = true;
      } else if (v == "o25") {
        while (stack.length > 6) {
          x += stack.shift();
          y += stack.shift();
          Typr.U.P.lineTo(p, x, y);
        }
        c1x = x + stack.shift();
        c1y = y + stack.shift();
        c2x = c1x + stack.shift();
        c2y = c1y + stack.shift();
        x = c2x + stack.shift();
        y = c2y + stack.shift();
        Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
      } else if (v == "o26") {
        if (stack.length % 2) {
          x += stack.shift();
        }
        while (stack.length > 0) {
          c1x = x;
          c1y = y + stack.shift();
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          x = c2x;
          y = c2y + stack.shift();
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
        }
      } else if (v == "o27") {
        if (stack.length % 2) {
          y += stack.shift();
        }
        while (stack.length > 0) {
          c1x = x + stack.shift();
          c1y = y;
          c2x = c1x + stack.shift();
          c2y = c1y + stack.shift();
          x = c2x + stack.shift();
          y = c2y;
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
        }
      } else if (v == "o10" || v == "o29") {
        var obj = v == "o10" ? pdct : font;
        if (stack.length == 0) {
          console.warn("error: empty stack");
        } else {
          var ind = stack.pop();
          var subr = obj.Subrs[ind + obj.Bias];
          state.x = x;
          state.y = y;
          state.nStems = nStems;
          state.haveWidth = haveWidth;
          state.width = width;
          state.open = open;
          Typr.U._drawCFF(subr, state, font, pdct, p);
          x = state.x;
          y = state.y;
          nStems = state.nStems;
          haveWidth = state.haveWidth;
          width = state.width;
          open = state.open;
        }
      } else if (v == "o30" || v == "o31") {
        var count, count1 = stack.length;
        var index = 0;
        var alternate = v == "o31";
        count = count1 & ~2;
        index += count1 - count;
        while (index < count) {
          if (alternate) {
            c1x = x + stack.shift();
            c1y = y;
            c2x = c1x + stack.shift();
            c2y = c1y + stack.shift();
            y = c2y + stack.shift();
            if (count - index == 5) {
              x = c2x + stack.shift();
              index++;
            } else {
              x = c2x;
            }
            alternate = false;
          } else {
            c1x = x;
            c1y = y + stack.shift();
            c2x = c1x + stack.shift();
            c2y = c1y + stack.shift();
            x = c2x + stack.shift();
            if (count - index == 5) {
              y = c2y + stack.shift();
              index++;
            } else {
              y = c2y;
            }
            alternate = true;
          }
          Typr.U.P.curveTo(p, c1x, c1y, c2x, c2y, x, y);
          index += 4;
        }
      } else if ((v + "").charAt(0) == "o") {
        console.warn("Unknown operation: " + v, cmds);
        throw v;
      } else
        stack.push(v);
    }
    state.x = x;
    state.y = y;
    state.nStems = nStems;
    state.haveWidth = haveWidth;
    state.width = width;
    state.open = open;
  };
  Typr$1.Typr = Typr;
  var Typr_js_1 = Typr$1;
  var friendlyTags = { "aalt": "Access All Alternates", "abvf": "Above-base Forms", "abvm": "Above - base Mark Positioning", "abvs": "Above - base Substitutions", "afrc": "Alternative Fractions", "akhn": "Akhands", "blwf": "Below - base Forms", "blwm": "Below - base Mark Positioning", "blws": "Below - base Substitutions", "calt": "Contextual Alternates", "case": "Case - Sensitive Forms", "ccmp": "Glyph Composition / Decomposition", "cfar": "Conjunct Form After Ro", "cjct": "Conjunct Forms", "clig": "Contextual Ligatures", "cpct": "Centered CJK Punctuation", "cpsp": "Capital Spacing", "cswh": "Contextual Swash", "curs": "Cursive Positioning", "c2pc": "Petite Capitals From Capitals", "c2sc": "Small Capitals From Capitals", "dist": "Distances", "dlig": "Discretionary Ligatures", "dnom": "Denominators", "dtls": "Dotless Forms", "expt": "Expert Forms", "falt": "Final Glyph on Line Alternates", "fin2": "Terminal Forms #2", "fin3": "Terminal Forms #3", "fina": "Terminal Forms", "flac": "Flattened accent forms", "frac": "Fractions", "fwid": "Full Widths", "half": "Half Forms", "haln": "Halant Forms", "halt": "Alternate Half Widths", "hist": "Historical Forms", "hkna": "Horizontal Kana Alternates", "hlig": "Historical Ligatures", "hngl": "Hangul", "hojo": "Hojo Kanji Forms(JIS X 0212 - 1990 Kanji Forms)", "hwid": "Half Widths", "init": "Initial Forms", "isol": "Isolated Forms", "ital": "Italics", "jalt": "Justification Alternates", "jp78": "JIS78 Forms", "jp83": "JIS83 Forms", "jp90": "JIS90 Forms", "jp04": "JIS2004 Forms", "kern": "Kerning", "lfbd": "Left Bounds", "liga": "Standard Ligatures", "ljmo": "Leading Jamo Forms", "lnum": "Lining Figures", "locl": "Localized Forms", "ltra": "Left - to - right alternates", "ltrm": "Left - to - right mirrored forms", "mark": "Mark Positioning", "med2": "Medial Forms #2", "medi": "Medial Forms", "mgrk": "Mathematical Greek", "mkmk": "Mark to Mark Positioning", "mset": "Mark Positioning via Substitution", "nalt": "Alternate Annotation Forms", "nlck": "NLC Kanji Forms", "nukt": "Nukta Forms", "numr": "Numerators", "onum": "Oldstyle Figures", "opbd": "Optical Bounds", "ordn": "Ordinals", "ornm": "Ornaments", "palt": "Proportional Alternate Widths", "pcap": "Petite Capitals", "pkna": "Proportional Kana", "pnum": "Proportional Figures", "pref": "Pre - Base Forms", "pres": "Pre - base Substitutions", "pstf": "Post - base Forms", "psts": "Post - base Substitutions", "pwid": "Proportional Widths", "qwid": "Quarter Widths", "rand": "Randomize", "rclt": "Required Contextual Alternates", "rkrf": "Rakar Forms", "rlig": "Required Ligatures", "rphf": "Reph Forms", "rtbd": "Right Bounds", "rtla": "Right - to - left alternates", "rtlm": "Right - to - left mirrored forms", "ruby": "Ruby Notation Forms", "rvrn": "Required Variation Alternates", "salt": "Stylistic Alternates", "sinf": "Scientific Inferiors", "size": "Optical size", "smcp": "Small Capitals", "smpl": "Simplified Forms", "ssty": "Math script style alternates", "stch": "Stretching Glyph Decomposition", "subs": "Subscript", "sups": "Superscript", "swsh": "Swash", "titl": "Titling", "tjmo": "Trailing Jamo Forms", "tnam": "Traditional Name Forms", "tnum": "Tabular Figures", "trad": "Traditional Forms", "twid": "Third Widths", "unic": "Unicase", "valt": "Alternate Vertical Metrics", "vatu": "Vattu Variants", "vert": "Vertical Writing", "vhal": "Alternate Vertical Half Metrics", "vjmo": "Vowel Jamo Forms", "vkna": "Vertical Kana Alternates", "vkrn": "Vertical Kerning", "vpal": "Proportional Alternate Vertical Metrics", "vrt2": "Vertical Alternates and Rotation", "vrtr": "Vertical Alternates for Rotation", "zero": "Slashed Zero" };
  var Font = (
    /** @class */
    function() {
      function Font2(data) {
        var obj = Typr_js_1.Typr.parse(data);
        if (!obj.length || typeof obj[0] !== "object" || typeof obj[0].hasOwnProperty !== "function") {
          throw "unable to parse font";
        }
        for (var n in obj[0]) {
          this[n] = obj[0][n];
        }
        this.enabledGSUB = {};
      }
      Font2.prototype.getFamilyName = function() {
        return this.name && (this.name.typoFamilyName || this.name.fontFamily) || "";
      };
      Font2.prototype.getSubFamilyName = function() {
        return this.name && (this.name.typoSubfamilyName || this.name.fontSubfamily) || "";
      };
      Font2.prototype.glyphToPath = function(gid) {
        return Typr_js_1.Typr.U.glyphToPath(this, gid);
      };
      Font2.prototype.getPairAdjustment = function(gid1, gid2) {
        return Typr_js_1.Typr.U.getPairAdjustment(this, gid1, gid2);
      };
      Font2.prototype.stringToGlyphs = function(str) {
        return Typr_js_1.Typr.U.stringToGlyphs(this, str);
      };
      Font2.prototype.glyphsToPath = function(gls) {
        return Typr_js_1.Typr.U.glyphsToPath(this, gls);
      };
      Font2.prototype.pathToSVG = function(path, prec) {
        return Typr_js_1.Typr.U.pathToSVG(path, prec);
      };
      Font2.prototype.pathToContext = function(path, ctx) {
        return Typr_js_1.Typr.U.pathToContext(path, ctx);
      };
      Font2.prototype.lookupFriendlyName = function(table, feature) {
        if (this[table] !== void 0) {
          var tbl = this[table];
          var feat = tbl.featureList[feature];
          return this.featureFriendlyName(feat);
        }
        return "";
      };
      Font2.prototype.featureFriendlyName = function(feature) {
        if (friendlyTags[feature.tag]) {
          return friendlyTags[feature.tag];
        }
        if (feature.tag.match(/ss[0-2][0-9]/)) {
          var name_1 = "Stylistic Set " + Number(feature.tag.substr(2, 2)).toString();
          if (feature.featureParams) {
            var version = Typr_js_1.Typr._bin.readUshort(this._data, feature.featureParams);
            if (version === 0) {
              var nameID = Typr_js_1.Typr._bin.readUshort(this._data, feature.featureParams + 2);
              if (this.name && this.name[nameID] !== void 0) {
                return name_1 + " - " + this.name[nameID];
              }
            }
          }
          return name_1;
        }
        if (feature.tag.match(/cv[0-9][0-9]/)) {
          return "Character Variant " + Number(feature.tag.substr(2, 2)).toString();
        }
        return "";
      };
      Font2.prototype.enableGSUB = function(featureNumber) {
        if (this.GSUB) {
          var feature = this.GSUB.featureList[featureNumber];
          if (feature) {
            for (var i = 0; i < feature.tab.length; ++i) {
              this.enabledGSUB[feature.tab[i]] = (this.enabledGSUB[feature.tab[i]] || 0) + 1;
            }
          }
        }
      };
      Font2.prototype.disableGSUB = function(featureNumber) {
        if (this.GSUB) {
          var feature = this.GSUB.featureList[featureNumber];
          if (feature) {
            for (var i = 0; i < feature.tab.length; ++i) {
              if (this.enabledGSUB[feature.tab[i]] > 1) {
                --this.enabledGSUB[feature.tab[i]];
              } else {
                delete this.enabledGSUB[feature.tab[i]];
              }
            }
          }
        }
      };
      Font2.prototype.codeToGlyph = function(code) {
        var g = Typr_js_1.Typr.U.codeToGlyph(this, code);
        if (this.GSUB) {
          var gls = [g];
          for (var n in this.enabledGSUB) {
            var l = this.GSUB.lookupList[n];
            Typr_js_1.Typr.U._applySubs(gls, 0, l, this.GSUB.lookupList);
          }
          if (gls.length === 1)
            return gls[0];
        }
        return g;
      };
      return Font2;
    }()
  );
  var Font_1 = Font;
  var md5$1 = { exports: {} };
  (function(module) {
    (function($) {
      function safeAdd(x, y) {
        var lsw = (x & 65535) + (y & 65535);
        var msw = (x >> 16) + (y >> 16) + (lsw >> 16);
        return msw << 16 | lsw & 65535;
      }
      function bitRotateLeft(num, cnt) {
        return num << cnt | num >>> 32 - cnt;
      }
      function md5cmn(q, a, b, x, s, t) {
        return safeAdd(bitRotateLeft(safeAdd(safeAdd(a, q), safeAdd(x, t)), s), b);
      }
      function md5ff(a, b, c, d, x, s, t) {
        return md5cmn(b & c | ~b & d, a, b, x, s, t);
      }
      function md5gg(a, b, c, d, x, s, t) {
        return md5cmn(b & d | c & ~d, a, b, x, s, t);
      }
      function md5hh(a, b, c, d, x, s, t) {
        return md5cmn(b ^ c ^ d, a, b, x, s, t);
      }
      function md5ii(a, b, c, d, x, s, t) {
        return md5cmn(c ^ (b | ~d), a, b, x, s, t);
      }
      function binlMD5(x, len) {
        x[len >> 5] |= 128 << len % 32;
        x[(len + 64 >>> 9 << 4) + 14] = len;
        var i;
        var olda;
        var oldb;
        var oldc;
        var oldd;
        var a = 1732584193;
        var b = -271733879;
        var c = -1732584194;
        var d = 271733878;
        for (i = 0; i < x.length; i += 16) {
          olda = a;
          oldb = b;
          oldc = c;
          oldd = d;
          a = md5ff(a, b, c, d, x[i], 7, -680876936);
          d = md5ff(d, a, b, c, x[i + 1], 12, -389564586);
          c = md5ff(c, d, a, b, x[i + 2], 17, 606105819);
          b = md5ff(b, c, d, a, x[i + 3], 22, -1044525330);
          a = md5ff(a, b, c, d, x[i + 4], 7, -176418897);
          d = md5ff(d, a, b, c, x[i + 5], 12, 1200080426);
          c = md5ff(c, d, a, b, x[i + 6], 17, -1473231341);
          b = md5ff(b, c, d, a, x[i + 7], 22, -45705983);
          a = md5ff(a, b, c, d, x[i + 8], 7, 1770035416);
          d = md5ff(d, a, b, c, x[i + 9], 12, -1958414417);
          c = md5ff(c, d, a, b, x[i + 10], 17, -42063);
          b = md5ff(b, c, d, a, x[i + 11], 22, -1990404162);
          a = md5ff(a, b, c, d, x[i + 12], 7, 1804603682);
          d = md5ff(d, a, b, c, x[i + 13], 12, -40341101);
          c = md5ff(c, d, a, b, x[i + 14], 17, -1502002290);
          b = md5ff(b, c, d, a, x[i + 15], 22, 1236535329);
          a = md5gg(a, b, c, d, x[i + 1], 5, -165796510);
          d = md5gg(d, a, b, c, x[i + 6], 9, -1069501632);
          c = md5gg(c, d, a, b, x[i + 11], 14, 643717713);
          b = md5gg(b, c, d, a, x[i], 20, -373897302);
          a = md5gg(a, b, c, d, x[i + 5], 5, -701558691);
          d = md5gg(d, a, b, c, x[i + 10], 9, 38016083);
          c = md5gg(c, d, a, b, x[i + 15], 14, -660478335);
          b = md5gg(b, c, d, a, x[i + 4], 20, -405537848);
          a = md5gg(a, b, c, d, x[i + 9], 5, 568446438);
          d = md5gg(d, a, b, c, x[i + 14], 9, -1019803690);
          c = md5gg(c, d, a, b, x[i + 3], 14, -187363961);
          b = md5gg(b, c, d, a, x[i + 8], 20, 1163531501);
          a = md5gg(a, b, c, d, x[i + 13], 5, -1444681467);
          d = md5gg(d, a, b, c, x[i + 2], 9, -51403784);
          c = md5gg(c, d, a, b, x[i + 7], 14, 1735328473);
          b = md5gg(b, c, d, a, x[i + 12], 20, -1926607734);
          a = md5hh(a, b, c, d, x[i + 5], 4, -378558);
          d = md5hh(d, a, b, c, x[i + 8], 11, -2022574463);
          c = md5hh(c, d, a, b, x[i + 11], 16, 1839030562);
          b = md5hh(b, c, d, a, x[i + 14], 23, -35309556);
          a = md5hh(a, b, c, d, x[i + 1], 4, -1530992060);
          d = md5hh(d, a, b, c, x[i + 4], 11, 1272893353);
          c = md5hh(c, d, a, b, x[i + 7], 16, -155497632);
          b = md5hh(b, c, d, a, x[i + 10], 23, -1094730640);
          a = md5hh(a, b, c, d, x[i + 13], 4, 681279174);
          d = md5hh(d, a, b, c, x[i], 11, -358537222);
          c = md5hh(c, d, a, b, x[i + 3], 16, -722521979);
          b = md5hh(b, c, d, a, x[i + 6], 23, 76029189);
          a = md5hh(a, b, c, d, x[i + 9], 4, -640364487);
          d = md5hh(d, a, b, c, x[i + 12], 11, -421815835);
          c = md5hh(c, d, a, b, x[i + 15], 16, 530742520);
          b = md5hh(b, c, d, a, x[i + 2], 23, -995338651);
          a = md5ii(a, b, c, d, x[i], 6, -198630844);
          d = md5ii(d, a, b, c, x[i + 7], 10, 1126891415);
          c = md5ii(c, d, a, b, x[i + 14], 15, -1416354905);
          b = md5ii(b, c, d, a, x[i + 5], 21, -57434055);
          a = md5ii(a, b, c, d, x[i + 12], 6, 1700485571);
          d = md5ii(d, a, b, c, x[i + 3], 10, -1894986606);
          c = md5ii(c, d, a, b, x[i + 10], 15, -1051523);
          b = md5ii(b, c, d, a, x[i + 1], 21, -2054922799);
          a = md5ii(a, b, c, d, x[i + 8], 6, 1873313359);
          d = md5ii(d, a, b, c, x[i + 15], 10, -30611744);
          c = md5ii(c, d, a, b, x[i + 6], 15, -1560198380);
          b = md5ii(b, c, d, a, x[i + 13], 21, 1309151649);
          a = md5ii(a, b, c, d, x[i + 4], 6, -145523070);
          d = md5ii(d, a, b, c, x[i + 11], 10, -1120210379);
          c = md5ii(c, d, a, b, x[i + 2], 15, 718787259);
          b = md5ii(b, c, d, a, x[i + 9], 21, -343485551);
          a = safeAdd(a, olda);
          b = safeAdd(b, oldb);
          c = safeAdd(c, oldc);
          d = safeAdd(d, oldd);
        }
        return [a, b, c, d];
      }
      function binl2rstr(input) {
        var i;
        var output = "";
        var length32 = input.length * 32;
        for (i = 0; i < length32; i += 8) {
          output += String.fromCharCode(input[i >> 5] >>> i % 32 & 255);
        }
        return output;
      }
      function rstr2binl(input) {
        var i;
        var output = [];
        output[(input.length >> 2) - 1] = void 0;
        for (i = 0; i < output.length; i += 1) {
          output[i] = 0;
        }
        var length8 = input.length * 8;
        for (i = 0; i < length8; i += 8) {
          output[i >> 5] |= (input.charCodeAt(i / 8) & 255) << i % 32;
        }
        return output;
      }
      function rstrMD5(s) {
        return binl2rstr(binlMD5(rstr2binl(s), s.length * 8));
      }
      function rstrHMACMD5(key, data) {
        var i;
        var bkey = rstr2binl(key);
        var ipad = [];
        var opad = [];
        var hash;
        ipad[15] = opad[15] = void 0;
        if (bkey.length > 16) {
          bkey = binlMD5(bkey, key.length * 8);
        }
        for (i = 0; i < 16; i += 1) {
          ipad[i] = bkey[i] ^ 909522486;
          opad[i] = bkey[i] ^ 1549556828;
        }
        hash = binlMD5(ipad.concat(rstr2binl(data)), 512 + data.length * 8);
        return binl2rstr(binlMD5(opad.concat(hash), 512 + 128));
      }
      function rstr2hex(input) {
        var hexTab = "0123456789abcdef";
        var output = "";
        var x;
        var i;
        for (i = 0; i < input.length; i += 1) {
          x = input.charCodeAt(i);
          output += hexTab.charAt(x >>> 4 & 15) + hexTab.charAt(x & 15);
        }
        return output;
      }
      function str2rstrUTF8(input) {
        return unescape(encodeURIComponent(input));
      }
      function rawMD5(s) {
        return rstrMD5(str2rstrUTF8(s));
      }
      function hexMD5(s) {
        return rstr2hex(rawMD5(s));
      }
      function rawHMACMD5(k, d) {
        return rstrHMACMD5(str2rstrUTF8(k), str2rstrUTF8(d));
      }
      function hexHMACMD5(k, d) {
        return rstr2hex(rawHMACMD5(k, d));
      }
      function md52(string, key, raw) {
        if (!key) {
          if (!raw) {
            return hexMD5(string);
          }
          return rawMD5(string);
        }
        if (!raw) {
          return hexHMACMD5(key, string);
        }
        return rawHMACMD5(key, string);
      }
      if (module.exports) {
        module.exports = md52;
      } else {
        $.md5 = md52;
      }
    })(commonjsGlobal);
  })(md5$1);
  var md5Exports = md5$1.exports;
  const md5 = /* @__PURE__ */ getDefaultExportFromCjs(md5Exports);
  const ENCRYPTED_SELECTOR = ".font-cxsecret";
  const ENCRYPTED_CLASS = "font-cxsecret";
  const CHINESE_CHAR_START = 19968;
  const CHINESE_CHAR_END = 40870;
  const CHINESE_CHAR_PATTERN = /[\u4e00-\u9fa5]/g;
  const base64ToArrayBuffer = (base64) => {
    const data = window.atob(base64);
    const buffer = new Uint8Array(data.length);
    for (let i = 0; i < data.length; i++) {
      buffer[i] = data.charCodeAt(i);
    }
    return buffer.buffer;
  };
  const toLookupTable = (value) => {
    if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
    const table = {};
    let count = 0;
    Object.entries(value).forEach(([hash, code]) => {
      if (typeof code !== "number") return;
      table[hash] = code;
      count++;
    });
    return count ? table : null;
  };
  const parseResourceText = (resourceName) => {
    try {
      return toLookupTable(JSON.parse(_GM_getResourceText(resourceName)));
    } catch (e) {
      console.log("parseResourceText error:", e);
      return null;
    }
  };
  let lookupTableCache;
  const getLookupTable = () => {
    if (lookupTableCache === void 0) {
      lookupTableCache = parseResourceText("ttf") || parseResourceText("ttf2");
    }
    return lookupTableCache;
  };
  const findEncryptedFontData = (doc) => {
    var _a, _b;
    const style = Array.from(doc.querySelectorAll("style")).find(
      (item) => {
        var _a2;
        return (_a2 = item.textContent) == null ? void 0 : _a2.includes(ENCRYPTED_CLASS);
      }
    );
    return ((_b = (_a = style == null ? void 0 : style.textContent) == null ? void 0 : _a.match(/base64,([\w\W]+?)'/)) == null ? void 0 : _b[1]) || null;
  };
  let decryptionMapCache = null;
  const buildDecryptionMap = (fontData, lookupTable) => {
    if ((decryptionMapCache == null ? void 0 : decryptionMapCache.fontData) === fontData) return decryptionMapCache.map;
    const font = new Font_1(base64ToArrayBuffer(fontData));
    const map = /* @__PURE__ */ new Map();
    for (let charCode = CHINESE_CHAR_START; charCode < CHINESE_CHAR_END; charCode++) {
      const glyph = font.codeToGlyph(charCode);
      if (!glyph) continue;
      const hash = md5(JSON.stringify(font.glyphToPath(glyph))).slice(24);
      const decodedCode = lookupTable[hash];
      if (typeof decodedCode !== "number") continue;
      map.set(String.fromCharCode(charCode), String.fromCharCode(decodedCode));
    }
    decryptionMapCache = { fontData, map };
    return map;
  };
  const decodeText = (text, map) => text.replace(CHINESE_CHAR_PATTERN, (char) => map.get(char) ?? char);
  const replaceEncryptedText = (elements, map) => {
    elements.forEach((element) => {
      const walker = element.ownerDocument.createTreeWalker(element, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.nodeValue || "";
        const decoded = decodeText(text, map);
        if (decoded !== text) node.nodeValue = decoded;
      }
      element.querySelectorAll("*").forEach((child) => {
        Array.from(child.attributes).forEach((attr) => {
          const decoded = decodeText(attr.value, map);
          if (decoded !== attr.value) attr.value = decoded;
        });
      });
      element.classList.remove(ENCRYPTED_CLASS);
    });
  };
  function decrypt(doc) {
    const elements = Array.from(doc.querySelectorAll(ENCRYPTED_SELECTOR));
    if (!elements.length) return "none";
    const fontData = findEncryptedFontData(doc);
    if (!fontData) return "none";
    const lookupTable = getLookupTable();
    if (!lookupTable) return "failed";
    try {
      replaceEncryptedText(elements, buildDecryptionMap(fontData, lookupTable));
    } catch (e) {
      console.log("decrypt error:", e);
      return "failed";
    }
    return "decrypted";
  }
  const FORMULA_IMAGE_CLASSES = ["ans-latex-moudle", "ans-edrawmath-moudle"];
  const BLOCK_TAGS = /* @__PURE__ */ new Set(["P", "DIV", "LI", "TR", "H1", "H2", "H3", "H4", "H5", "H6"]);
  const IGNORED_TAGS = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "INPUT", "TEXTAREA", "BUTTON", "SELECT"]);
  const IMAGE_PLACEHOLDER = "[图片]";
  const decodeFormulaSource = (raw) => {
    let source = raw;
    try {
      source = decodeURIComponent(raw);
    } catch (e) {
    }
    try {
      const parsed = JSON.parse(source);
      if (typeof parsed === "string") source = parsed;
    } catch (e) {
      source = source.replace(/^"|"$/g, "");
    }
    return source.trim().replace(/^\\\[|\\\]$/g, "").replace(/^\\\(|\\\)$/g, "").trim();
  };
  const LATEX_SYMBOLS = {
    in: "∈",
    notin: "∉",
    ni: "∋",
    infty: "∞",
    to: "→",
    rightarrow: "→",
    leftarrow: "←",
    Rightarrow: "⇒",
    Leftarrow: "⇐",
    Leftrightarrow: "⇔",
    leftrightarrow: "↔",
    implies: "⇒",
    iff: "⇔",
    le: "≤",
    leq: "≤",
    ge: "≥",
    geq: "≥",
    ne: "≠",
    neq: "≠",
    approx: "≈",
    sim: "∼",
    equiv: "≡",
    pm: "±",
    mp: "∓",
    times: "×",
    cdot: "·",
    div: "÷",
    ast: "*",
    int: "∫",
    iint: "∬",
    iiint: "∭",
    oint: "∮",
    sum: "∑",
    prod: "∏",
    partial: "∂",
    nabla: "∇",
    forall: "∀",
    exists: "∃",
    neg: "¬",
    land: "∧",
    lor: "∨",
    subset: "⊂",
    subseteq: "⊆",
    supset: "⊃",
    supseteq: "⊇",
    cup: "∪",
    cap: "∩",
    emptyset: "∅",
    varnothing: "∅",
    angle: "∠",
    perp: "⊥",
    parallel: "∥",
    circ: "∘",
    degree: "°",
    triangle: "△",
    ldots: "…",
    cdots: "⋯",
    dots: "…",
    vdots: "⋮",
    alpha: "α",
    beta: "β",
    gamma: "γ",
    delta: "δ",
    epsilon: "ε",
    varepsilon: "ε",
    zeta: "ζ",
    eta: "η",
    theta: "θ",
    vartheta: "θ",
    iota: "ι",
    kappa: "κ",
    lambda: "λ",
    mu: "μ",
    nu: "ν",
    xi: "ξ",
    pi: "π",
    rho: "ρ",
    sigma: "σ",
    tau: "τ",
    upsilon: "υ",
    phi: "φ",
    varphi: "φ",
    chi: "χ",
    psi: "ψ",
    omega: "ω",
    Gamma: "Γ",
    Delta: "Δ",
    Theta: "Θ",
    Lambda: "Λ",
    Xi: "Ξ",
    Pi: "Π",
    Sigma: "Σ",
    Phi: "Φ",
    Psi: "Ψ",
    Omega: "Ω",
    left: "",
    right: "",
    limits: "",
    nolimits: "",
    displaystyle: "",
    textstyle: "",
    mathop: "",
    big: "",
    Big: "",
    bigg: "",
    Bigg: "",
    quad: " ",
    qquad: " "
  };
  const LATEX_FUNCTIONS = [
    "sin",
    "cos",
    "tan",
    "cot",
    "sec",
    "csc",
    "arcsin",
    "arccos",
    "arctan",
    "sinh",
    "cosh",
    "tanh",
    "ln",
    "log",
    "lg",
    "exp",
    "lim",
    "max",
    "min",
    "sup",
    "inf",
    "det",
    "deg",
    "gcd"
  ];
  const LATEX_WRAPPERS = ["mathrm", "text", "mathbf", "mathit", "mathbb", "mathcal", "operatorname", "boldsymbol"];
  const readBraceGroup = (source, start2) => {
    let index = start2;
    while (source[index] === " ") index += 1;
    if (source[index] !== "{") {
      const match = source.slice(index).match(/^\\?[A-Za-z0-9]/);
      return match ? [match[0], index + match[0].length] : null;
    }
    let depth = 0;
    for (let cursor = index; cursor < source.length; cursor += 1) {
      if (source[cursor] === "{") depth += 1;
      if (source[cursor] === "}") depth -= 1;
      if (depth === 0) return [source.slice(index + 1, cursor), cursor + 1];
    }
    return null;
  };
  const removeGroupingBraces = (source) => {
    const dropped = /* @__PURE__ */ new Set();
    const stack = [];
    for (let index = 0; index < source.length; index += 1) {
      if (source[index - 1] === "\\") continue;
      if (source[index] === "{") {
        const before = source.slice(0, index);
        const keep = /[_^]\s*$/.test(before) || /\\[A-Za-z]+\s*$/.test(before);
        stack.push({ index, drop: !keep });
      } else if (source[index] === "}") {
        const open = stack.pop();
        if (open == null ? void 0 : open.drop) {
          dropped.add(open.index);
          dropped.add(index);
        }
      }
    }
    return [...source].filter((_, index) => !dropped.has(index)).join("");
  };
  const wrapIfComplex = (value) => {
    const plain = removeGroupingBraces(value).trim();
    return /^[\w.∞π]+$/.test(plain) ? plain : `(${plain})`;
  };
  const replaceStructures = (source) => {
    let result = "";
    let index = 0;
    while (index < source.length) {
      const match = source.slice(index).match(/^\\(d?t?frac|sqrt)\b/);
      if (!match) {
        result += source[index];
        index += 1;
        continue;
      }
      let cursor = index + match[0].length;
      if (match[1] === "sqrt") {
        let degree = "";
        if (source[cursor] === "[") {
          const end = source.indexOf("]", cursor);
          degree = end > cursor ? source.slice(cursor + 1, end) : "";
          cursor = end > cursor ? end + 1 : cursor;
        }
        const radicand = readBraceGroup(source, cursor);
        if (!radicand) {
          result += match[0];
          index = cursor;
          continue;
        }
        const inner = replaceStructures(radicand[0]);
        result += degree ? `${wrapIfComplex(inner)}^(1/${degree})` : `√${wrapIfComplex(inner)}`;
        index = radicand[1];
        continue;
      }
      const numerator = readBraceGroup(source, cursor);
      const denominator = numerator && readBraceGroup(source, numerator[1]);
      if (!numerator || !denominator) {
        result += match[0];
        index = cursor;
        continue;
      }
      const fraction = `${wrapIfComplex(replaceStructures(numerator[0]))}/${wrapIfComplex(replaceStructures(denominator[0]))}`;
      const touchesOperand = /[\w)]$/.test(result) || /^[\w(\\]/.test(source.slice(denominator[1]));
      result += touchesOperand ? `(${fraction})` : fraction;
      index = denominator[1];
    }
    return result;
  };
  const latexToPlainMath = (latex) => {
    let text = replaceStructures(latex);
    LATEX_WRAPPERS.forEach((name) => {
      text = text.replace(new RegExp(`\\\\${name}\\s*\\{([^{}]*)\\}`, "g"), "$1");
    });
    text = text.replace(/\^\s*\{?\\circ\}?/g, "°").replace(/\\([A-Za-z]+)/g, (whole, name) => {
      if (name in LATEX_SYMBOLS) return LATEX_SYMBOLS[name];
      if (LATEX_FUNCTIONS.includes(name)) return name;
      return whole;
    }).replace(/\\[,;:! ]/g, " ").replace(/\\([|%$#&_])/g, "$1");
    return removeGroupingBraces(text).replace(/([_^])\{([^{}\s])\}/g, "$1$2").replace(/\\([{}])/g, "$1").replace(/ {2,}/g, " ").trim();
  };
  const readFormulaLatex = (img) => {
    if (!FORMULA_IMAGE_CLASSES.some((className) => img.classList.contains(className))) return "";
    const raw = img.getAttribute("data");
    return raw ? latexToPlainMath(decodeFormulaSource(raw)) : "";
  };
  const resolveImageSrc = (img) => {
    var _a;
    const src = img.getAttribute("data-original") || img.getAttribute("_src") || img.getAttribute("src") || "";
    if (!src) return "";
    if (src.startsWith("data:image/")) return src;
    try {
      return new URL(src, ((_a = img.ownerDocument) == null ? void 0 : _a.baseURI) || location.href).href;
    } catch (e) {
      return "";
    }
  };
  const normalizeText = (text) => text.replace(/[\t\r\xa0\u2000-\u200a]/g, " ").replace(/ *\n */g, "\n").replace(/ {2,}/g, " ").replace(/ +([，。、；：？！）】」,.;:?!)\]])/g, "$1").replace(/([，。、；：？！（【「(\[]) +/g, "$1").replace(/\n{2,}/g, "\n").trim();
  const parseContentBlocks = (root, options = {}) => {
    if (!root) return [];
    const blocks = [];
    let buffer = "";
    const skipSelectors = options.skipSelectors || [];
    let started = !options.startAfterSelector;
    const startNode = options.startAfterSelector ? root.querySelector(options.startAfterSelector) : null;
    if (options.startAfterSelector && !startNode) started = true;
    const flushText = () => {
      const value = normalizeText(buffer);
      if (value) blocks.push({ kind: "text", value });
      buffer = "";
    };
    const walk = (node) => {
      if (node === startNode) {
        started = true;
        return;
      }
      if (node.nodeType === Node.TEXT_NODE) {
        if (started) buffer += node.textContent || "";
        return;
      }
      if (node.nodeType !== Node.ELEMENT_NODE) return;
      const element = node;
      if (IGNORED_TAGS.has(element.tagName)) return;
      if (skipSelectors.some((selector) => element.matches(selector))) return;
      if (element.tagName === "IMG") {
        if (!started) return;
        const latex = readFormulaLatex(element);
        if (latex) {
          buffer += ` ${latex} `;
          return;
        }
        const src = resolveImageSrc(element);
        if (!src) return;
        flushText();
        blocks.push({ kind: "image", value: src });
        return;
      }
      if (element.tagName === "BR") {
        if (started) buffer += "\n";
        return;
      }
      const isBlock = BLOCK_TAGS.has(element.tagName);
      if (isBlock && started) buffer += "\n";
      element.childNodes.forEach(walk);
      if (isBlock && started) buffer += "\n";
    };
    root.childNodes.forEach(walk);
    flushText();
    return blocks;
  };
  const trimStemDecorations = (blocks) => {
    const result = blocks.map((block) => ({ ...block }));
    const first = result[0];
    if ((first == null ? void 0 : first.kind) === "text") first.value = first.value.replace(/^【.*?】\s*/, "").trim();
    const last = result[result.length - 1];
    if ((last == null ? void 0 : last.kind) === "text") last.value = last.value.replace(/\s*[（(]\d+(?:\.\d+)?分[）)]$/, "").trim();
    return result.filter((block) => block.kind !== "text" || block.value);
  };
  const countImageBlocks = (content) => [content.stem, ...content.options].reduce(
    (sum, blocks) => sum + blocks.filter((block) => block.kind === "image").length,
    0
  );
  const blocksToText = (blocks) => blocks.map((block) => block.kind === "text" ? block.value : IMAGE_PLACEHOLDER).join(" ").replace(/ {2,}/g, " ").trim();
  const MAX_WIDTH = 1200;
  const MAX_IMAGE_HEIGHT = 600;
  const FONT_SIZE = 28;
  const LINE_HEIGHT = 40;
  const PADDING = 16;
  const LINE_GAP = 8;
  const FONT = `${FONT_SIZE}px "PingFang SC", "Microsoft YaHei", sans-serif`;
  const loadImage = (src) => new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("图片解码失败"));
    image.src = src;
  });
  const toLayoutItems = async (blocks, context) => {
    const items = [];
    const contentWidth = MAX_WIDTH - PADDING * 2;
    for (const block of blocks) {
      if (block.kind === "image") {
        const image = await loadImage(block.value);
        const scale = Math.min(1, contentWidth / image.naturalWidth, MAX_IMAGE_HEIGHT / image.naturalHeight);
        items.push({
          kind: "image",
          image,
          width: Math.max(1, Math.round(image.naturalWidth * scale)),
          height: Math.max(1, Math.round(image.naturalHeight * scale))
        });
        continue;
      }
      for (const char of Array.from(block.value)) {
        if (char === "\n") {
          items.push({ kind: "break" });
          continue;
        }
        items.push({ kind: "text", value: char, width: context.measureText(char).width });
      }
    }
    return items;
  };
  const layoutLines = (items) => {
    const contentWidth = MAX_WIDTH - PADDING * 2;
    const lines = [];
    let current = { items: [], height: LINE_HEIGHT };
    let currentWidth = 0;
    const pushLine = () => {
      lines.push(current);
      current = { items: [], height: LINE_HEIGHT };
      currentWidth = 0;
    };
    for (const item of items) {
      if (item.kind === "break") {
        pushLine();
        continue;
      }
      if (currentWidth + item.width > contentWidth && current.items.length) pushLine();
      current.items.push(item);
      currentWidth += item.width;
      if (item.kind === "image") current.height = Math.max(current.height, item.height);
    }
    if (current.items.length) pushLine();
    return lines;
  };
  const drawLines = (lines, canvas, context) => {
    const width = Math.max(
      ...lines.map((line) => line.items.reduce((sum, item) => sum + item.width, 0)),
      1
    );
    canvas.width = Math.ceil(width + PADDING * 2);
    canvas.height = Math.ceil(lines.reduce((sum, line) => sum + line.height + LINE_GAP, 0) - LINE_GAP + PADDING * 2);
    context.fillStyle = "#fff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.font = FONT;
    context.fillStyle = "#000";
    context.textBaseline = "middle";
    let y = PADDING;
    for (const line of lines) {
      let x = PADDING;
      const centerY = y + line.height / 2;
      for (const item of line.items) {
        if (item.kind === "image") {
          context.drawImage(item.image, x, centerY - item.height / 2, item.width, item.height);
        } else {
          context.fillText(item.value, x, centerY);
        }
        x += item.width;
      }
      y += line.height + LINE_GAP;
    }
  };
  const renderBlocksToImage = async (blocks, doc, { maxChars }) => {
    const canvas = doc.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) throw new Error("canvas 不可用");
    context.font = FONT;
    const lines = layoutLines(await toLayoutItems(blocks, context));
    if (!lines.length) throw new Error("没有可绘制的内容");
    drawLines(lines, canvas, context);
    for (const quality of [0.9, 0.75, 0.6]) {
      const dataUrl = canvas.toDataURL("image/jpeg", quality);
      if (dataUrl.length <= maxChars) return dataUrl;
    }
    throw new Error("合并后的图片太大");
  };
  const TEXT_ANSWER_TIMEOUT = 35e3;
  const IMAGE_ANSWER_TIMEOUT = 5e4;
  const CHOICE_TYPES$1 = ["0", "1"];
  const SUBJECTIVE_TYPES = ["2", "4", "5", "6", "7"];
  const BLANK_TYPE = "2";
  const BLANK_COUNT_RANGE = { min: 2, max: 30 };
  const CALCULATION_HTML_TYPE = 8;
  const IMAGE_LIMITS = {
    maxImages: 9,
    maxStemBlocks: 10,
    minOptions: 2,
    maxOptions: 8,
    maxOptionBlocks: 4,
    maxTextBlockLength: 1e3,
    maxTotalTextLength: 4e3,
    maxImageChars: 15e5,
    maxTotalImageChars: 6e6
  };
  const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/jpg", "image/webp", "image/gif"];
  const COMPRESS_MAX_EDGE = 1600;
  const failure = (msg, code = -1) => ({ code, msg, answer: [] });
  const requestTextAnswer = async (question) => {
    const optionTexts = question.options.map(blocksToText);
    const active = getCustomAIActive();
    const answer = await queryCustomAI({
      title: blocksToText(question.stem),
      optionsText: optionTexts,
      type: String(question.type),
      refer: location.href
    });
    if (!answer || !answer.answer.length) return failure("暂无答案", -1004);
    return {
      code: 1,
      answer: answer.answer,
      remainCount: "本地配置",
      source: "ai",
      optionIndexes: CHOICE_TYPES$1.includes(String(question.type)) ? answer.answer.map((text) => optionTexts.indexOf(text)).filter((index) => index >= 0) : void 0
    };
  };
  const requestImageAnswer = async () => failure("图片题需要自定义AI视觉接口，当前未配置", -1004);
  const requestAIAnswer = async (question) => requestTextAnswer(question);
  const isAIAnswerSupportedType = (type) => CHOICE_TYPES$1.includes(type) || type === "3" || SUBJECTIVE_TYPES.includes(type);
  const JUDGE_WORDS = {
    true: ["正确", "正确的", "对", "对的", "是", "是的", "确定", "√", "✓", "✔", "t", "true", "right", "ri", "yes", "1"],
    false: ["错误", "错误的", "错", "错的", "否", "非", "不对", "不正确", "不正确的", "不是", "不是的", "×", "x", "✗", "✘", "f", "false", "wrong", "wr", "no", "0"]
  };
  class BasicQuestionHandler {
    constructor() {
      this._document = document;
      this._window = _unsafeWindow;
      this.questions = [];
      this.correctNum = 0;
      this.setting = useSettingStore();
      this.log = useLogStore();
      this.questionStore = useQuestionStore();
      this.parseHtml = () => {
        throw new Error("请使用继承类的重写方法");
      };
      this.fillQuestion = (question) => {
        throw new Error("请使用继承类的重写方法");
      };
      this.questionType = {
        "A1型选择题": "0",
        "X型选择题": "0",
        "单选题": "0",
        "单项选择题": "0",
        "单项选择": "0",
        "A1型题": "0",
        "多选题": "1",
        "多项选择题": "1",
        "多项选择": "1",
        "X型题": "1",
        "填空题": "2",
        "判断题": "3",
        "是非题": "3",
        "简答题": "4",
        "名词解释": "5",
        "论述题": "6",
        "计算题": "7",
        "连线题": "11",
        "匹配题": "11",
        "完型填空": "14",
        "完形填空题": "14",
        "阅读理解": "15",
        "单选": "0",
        "A1型": "0",
        "多选": "1",
        "填空": "2",
        "判断": "3",
        "简答": "4",
        "论述": "6",
        "计算": "7",
        "思政元素": "2"
      };
      this.questionTypeKeywordRules = [
        {
          keywords: ["单项选择", "单选"],
          type: "0"
        },
        {
          keywords: ["多项选择", "多选"],
          type: "1"
        },
        {
          keywords: ["填空", "思政元素"],
          type: "2"
        },
        {
          keywords: ["判断", "是非"],
          type: "3"
        },
        {
          keywords: ["简答"],
          type: "4"
        },
        {
          keywords: ["名词解释"],
          type: "5"
        },
        {
          keywords: ["论述"],
          type: "6"
        },
        {
          keywords: ["计算"],
          type: "7"
        },
        {
          keywords: ["连线", "匹配"],
          type: "11"
        },
        {
          keywords: ["完型填空", "完形填空"],
          type: "14"
        },
        {
          keywords: ["阅读理解"],
          type: "15"
        }
      ];
      this.removeHtml = (htmlStr, replacen = true) => {
        const textArea = document.createElement("textarea");
        textArea.innerHTML = htmlStr;
        htmlStr = textArea.value;
        htmlStr = htmlStr.replace(/[\t\r\xa0]/g, " ");
        htmlStr = htmlStr.replace(/[\u2000-\u200a]/g, " ");
        htmlStr = htmlStr.replace(/<br\s*\/?>/g, "\n");
        if (replacen) {
          htmlStr = htmlStr.replace(/<(\/)?(p|div).*?>/g, "\n");
        }
        htmlStr = htmlStr.replace(/ {2,}/g, " ");
        htmlStr = htmlStr.replace(/\n{2,}/g, "\n");
        htmlStr = htmlStr.replace(/<xmp.*?>/g, "<pre>");
        htmlStr = htmlStr.replace(/<\/xmp>/g, "</pre>");
        htmlStr = DOMPurify.sanitize(htmlStr, { ALLOWED_TAGS: ["img", "br", "sub", "sup"], ALLOWED_ATTR: ["src", "href"], ALLOW_DATA_ATTR: false, KEEP_CONTENT: true });
        htmlStr = htmlStr.replace(/<((?!img|sub|sup|br)[^>]+)>/g, "").replace(/<br\s*\/?>/g, "\n");
        let imgReg = /<img.*?src="(.*?)".*?>/g;
        let imgArr = htmlStr.match(imgReg);
        if (imgArr) {
          htmlStr = htmlStr.replace(new RegExp("<img([^>]*)(?<!\\/)>", "g"), "<img$1/>");
          imgArr.forEach((item) => {
            let src = item.match(/src="(.*?)"/);
            if (src) {
              if (src[1].indexOf("http") == -1 && !src[1].includes("data:image")) {
                if (src[1].startsWith("/")) {
                  htmlStr = htmlStr.replace(src[1], location.origin + src[1]);
                } else {
                  const fullURL = new URL(src[1], document.baseURI).href;
                  htmlStr = htmlStr.replace(src[1], fullURL);
                }
              }
            }
          });
        }
        return htmlStr.trim();
      };
      this.removeAllTags = (htmlStr) => {
        htmlStr = DOMPurify.sanitize(htmlStr, { ALLOWED_TAGS: ["img"], ALLOWED_ATTR: ["src", "href"], ALLOW_DATA_ATTR: false, KEEP_CONTENT: true });
        let imgReg = /<img.*?src="(.*?)".*?>/g;
        let imgArr = htmlStr.match(imgReg);
        if (imgArr) {
          htmlStr = htmlStr.replace(new RegExp("<img([^>]*)(?<!\\/)>", "g"), "<img$1/>");
          imgArr.forEach((item) => {
            let src = item.match(/src="(.*?)"/);
            if (src) {
              if (src[1].indexOf("http") == -1 && !src[1].includes("data:image")) {
                if (src[1].startsWith("/")) {
                  htmlStr = htmlStr.replace(src[1], location.origin + src[1]);
                } else {
                  const fullURL = new URL(src[1], document.baseURI).href;
                  htmlStr = htmlStr.replace(src[1], fullURL);
                }
              }
            }
          });
        } else {
          htmlStr = htmlStr.replace(/[\p{P}\s]/gu, "").toLowerCase();
        }
        htmlStr = htmlStr.replace(/&nbsp;|nbsp/g, "");
        return htmlStr.trim();
      };
      this.removeOptionPrefix = (text = "") => {
        return String(text || "").trim().replace(/^[A-Z][\s.．、,，:：)）-]+(?=\S)/i, "").replace(/^[A-Z](?=[\u2E80-\u9FFF])/i, "").trim();
      };
      this.toPlainMatchText = (text = "") => {
        return this.removeHtml(String(text || ""), false).normalize("NFKC").trim();
      };
      this.normalizePlainForMatch = (plainText) => {
        return this.clearMark(plainText).replace(/\s+/g, "").toLowerCase();
      };
      this.normalizeSignedPlainForMatch = (plainText) => {
        return this.clearMarkKeepSign(plainText).replace(/\s+/g, "").toLowerCase();
      };
      this.getAnswerMatchForms = (answer = "") => {
        const plainText = this.toPlainMatchText(answer);
        const forms = [];
        const add = (form) => {
          const trimmed = form.trim();
          if (trimmed && !forms.includes(trimmed)) forms.push(trimmed);
        };
        add(plainText.replace(/^(?:[A-Z]\s*[.．、,，:：)）][\s.．、,，:：)）]*|[a-z][.．、)）][\s.．、)）]*)(?=\S)/, ""));
        add(plainText);
        add(plainText.replace(/^[A-Z](?=[\u2E80-\u9FFF])/, ""));
        add(plainText.replace(/^[A-Z][\s.．、,，:：)）-]+(?=\S)/i, ""));
        return forms;
      };
      this.readOptionLabel = (text) => {
        const punctuated = text.match(/^([A-Z])\s*[.．、,，:：)）][\s.．、,，:：)）]*(?=\S)/) || text.match(/^([a-z])[.．、)）][\s.．、)）]*(?=\S)/);
        if (punctuated) return { letter: punctuated[1].toUpperCase(), rest: text.slice(punctuated[0].length), explicit: true };
        const spaced = text.match(/^([A-Z])\s+(?=\S)/) || text.match(/^([A-Z])(?=[\u2E80-\u9FFF])/);
        if (spaced) return { letter: spaced[1], rest: text.slice(spaced[0].length), explicit: false };
        return null;
      };
      this.getOptionMatchVariants = (texts) => {
        const plainTexts = texts.map((text) => this.toPlainMatchText(text));
        const stripped = this.stripOptionLetters(plainTexts);
        if (!stripped) return [plainTexts];
        return stripped.explicit ? [stripped.texts, plainTexts] : [plainTexts, stripped.texts];
      };
      this.stripOptionLetters = (plainTexts) => {
        var _a;
        if (!plainTexts.length) return null;
        const labels = plainTexts.map((text) => this.readOptionLabel(text));
        const ascending = labels.every((label, index) => {
          const previous = labels[index - 1];
          return label !== null && (index === 0 || previous !== null && label.letter > previous.letter);
        });
        const firstCode = plainTexts[0].charCodeAt(0);
        const consecutive = plainTexts.length > 1 && firstCode >= 65 && firstCode <= 90 && plainTexts.every(
          (text, index) => text.length > 1 && text.charCodeAt(0) === firstCode + index
        );
        const singleExplicit = plainTexts.length > 1 || ((_a = labels[0]) == null ? void 0 : _a.explicit) === true;
        let stripped;
        let explicit = false;
        if (ascending && singleExplicit) {
          stripped = labels.map((label, index) => label ? label.rest.trim() : plainTexts[index]);
          explicit = labels.every((label) => (label == null ? void 0 : label.explicit) === true);
        } else if (consecutive) {
          stripped = plainTexts.map((text) => text.slice(1).replace(/^[\s.．、,，:：)）]+/, "").trim());
        } else {
          return null;
        }
        const compact2 = stripped.map((text) => text.replace(/\s+/g, ""));
        const distinct = compact2.every(Boolean) && new Set(compact2).size === compact2.length;
        return distinct ? { texts: stripped, explicit } : null;
      };
      this.narrowCandidates = (answer, candidates, getText) => {
        const normalizers = [
          (text) => this.normalizeSignedPlainForMatch(text),
          (text) => text.replace(/\s+/g, "").toLowerCase(),
          (text) => text.replace(/\s+/g, "")
        ];
        for (const normalize of normalizers) {
          if (candidates.length <= 1) return candidates;
          const target = normalize(answer);
          const strict = candidates.filter((item) => normalize(getText(item)) === target);
          if (strict.length > 0 && strict.length < candidates.length) return strict;
        }
        return candidates;
      };
      this.resolvePlainChoiceLetters = (answer = "") => {
        const resolved = String(answer || "").normalize("NFKC").replace(/[,，.。．、#\s]/g, "").trim();
        if (!/^[A-Z]+$/.test(resolved)) return [];
        const letters = resolved.split("");
        return letters.every((letter, index) => index === 0 || letter > letters[index - 1]) ? letters : [];
      };
      this.getOptionMatchLevel = (normalizedAnswer, normalizedOption) => {
        if (!normalizedAnswer || !normalizedOption) return 0;
        if (normalizedAnswer === normalizedOption) return 3;
        if (this.setting.config.basicConfig.strictMatch?.value === false && normalizedAnswer.includes(normalizedOption)) return 2;
        return 0;
      };
      this.pickBestOptionMatches = (matches) => {
        if (!matches.length) return [];
        const maxLevel = Math.max(...matches.map((match) => match.level));
        const sameLevelMatches = matches.filter((match) => match.level === maxLevel);
        return sameLevelMatches.filter((match) => !sameLevelMatches.some(
          (other) => other.normalized.length > match.normalized.length && other.normalized.includes(match.normalized)
        )).sort((a, b) => b.normalized.length - a.normalized.length).map((match) => match.item);
      };
      this.resolveChoiceLetterIndexes = (answer = "", optionCount = 0) => {
        const indexes = this.resolvePlainChoiceLetters(answer).map((letter) => letter.charCodeAt(0) - 65);
        return indexes.length && indexes.every((index) => index < optionCount) ? indexes : [];
      };
      this.findExactOptionIndexes = (answerForms, optionTexts) => {
        for (const options of this.getOptionMatchVariants(optionTexts)) {
          for (const form of answerForms) {
            const indexes = options.map((text, index) => text.trim() === form ? index : -1).filter((index) => index >= 0);
            if (indexes.length) return indexes;
          }
        }
        return [];
      };
      this.findMatchedOptionIndexes = (answer, optionTexts) => {
        const answerForms = this.getAnswerMatchForms(answer);
        const exact = this.findExactOptionIndexes(answerForms, optionTexts);
        if (exact.length) return exact;
        for (const options2 of this.getOptionMatchVariants(optionTexts)) {
          const normalizedOptions = options2.map((text) => this.normalizePlainForMatch(text));
          for (const form2 of answerForms) {
            const normalizedAnswer = this.normalizePlainForMatch(form2);
            const indexes = normalizedOptions.map((normalized, item) => this.getOptionMatchLevel(normalizedAnswer, normalized) ? item : -1).filter((index) => index >= 0);
            if (indexes.length) return indexes;
          }
        }
        return this.resolveChoiceLetterIndexes(answer, optionTexts.length);
      };
      this.validateChoiceAnswer = (question, answers) => {
        const optionTexts = Array.isArray(question && question.optionsText) && question.optionsText.length
          ? question.optionsText
          : Array.isArray(question && question.optionEls) ? question.optionEls.map(optionTextOf) : [];
        if (!optionTexts.length || !Array.isArray(answers) || !answers.length) return false;
        question.optionsText = optionTexts;
        const questionText = String(question.title || "").replace(/<[^>]+>/g, "").replace(/[\s\u3000]/g, "");
        if (questionText && answers.some((answer) => {
          const text = String(answer || "").replace(/<[^>]+>/g, "").replace(/[\s\u3000]/g, "");
          return text.length > 4 && questionText === text;
        })) return false;
        const indexes = [];
        for (const answer of answers) {
          const matched = this.findMatchedOptionIndexes(answer, optionTexts);
          if (!matched.length) return false;
          if (question.type !== "1" && matched.length !== 1) return false;
          matched.forEach((index) => { if (!indexes.includes(index)) indexes.push(index); });
        }
        return question.type === "1" ? indexes.length > 0 : indexes.length === 1;
      };
      this.findMatchedOptionKeys = (answer = "", options = {}) => {
        const optionKeys = Object.keys(options);
        return this.findMatchedOptionIndexes(answer, optionKeys).map((index) => optionKeys[index]);
      };
      this.findMatchedOptionElements = (answer = "", optionElements = [], getText = (element) => element.textContent || "") => {
        return this.findMatchedOptionIndexes(answer, optionElements.map(getText)).map((index) => optionElements[index]);
      };
      this.readJudgeText = (text = "") => {
        const plain = this.removeOptionPrefix(this.toPlainMatchText(text));
        const read = (segment) => {
          const word = segment.replace(/[\s。.!！]/g, "").toLowerCase();
          if (JUDGE_WORDS.true.includes(word)) return "true";
          if (JUDGE_WORDS.false.includes(word)) return "false";
          return null;
        };
        const whole = read(plain);
        if (whole) return whole;
        for (const segment of plain.split(/[,，]/)) {
          const judge = read(segment);
          if (judge) return judge;
        }
        return null;
      };
      this.clean = (str) => {
        return str.replace(/^【.*?】\s*/, "").replace(/\s*（\d+\.\d+分）$/, "");
      };
      this.normalizeQuestionTypeText = (text = "") => {
        let normalizedText = String(text).normalize("NFKC").trim();
        normalizedText = normalizedText.replace(/<[^>]+>/g, "").replace(/[【】\[\]（）()]/g, "").replace(/[:：]/g, "").replace(/\s+/g, "").replace(/第\s*\d+\s*题/g, "").replace(/共\s*\d+(?:\.\d+)?\s*分/g, "").replace(/本题/g, "").replace(/题型/g, "").trim();
        const canonicalQuestionTypeMap = {
          "单项选择题": "单项选择",
          "单项选择": "单项选择",
          "单选题": "单项选择",
          "单选": "单项选择",
          "多项选择题": "多项选择",
          "多项选择": "多项选择",
          "多选题": "多项选择",
          "多选": "多项选择",
          "判断题": "判断",
          "判断": "判断",
          "是非题": "判断",
          "是非": "判断",
          "填空题": "填空",
          "填空": "填空",
          "简答题": "简答",
          "简答": "简答",
          "论述题": "论述",
          "论述": "论述",
          "计算题": "计算",
          "计算": "计算",
          "连线题": "连线",
          "连线": "连线",
          "匹配题": "匹配",
          "匹配": "匹配",
          "完型填空": "完形填空",
          "完形填空题": "完形填空",
          "完形填空": "完形填空",
          "阅读理解": "阅读理解"
        };
        return canonicalQuestionTypeMap[normalizedText] || normalizedText;
      };
      this.resolveQuestionType = (text = "") => {
        const normalizedText = this.normalizeQuestionTypeText(text);
        const exactQuestionTypeMap = Object.entries(this.questionType).reduce((result, [key, value]) => {
          result[this.normalizeQuestionTypeText(key)] = value;
          return result;
        }, {});
        if (exactQuestionTypeMap[normalizedText]) {
          return exactQuestionTypeMap[normalizedText];
        }
        const matchedRule = this.questionTypeKeywordRules.find(
          (rule) => rule.keywords.some((keyword) => normalizedText.includes(keyword))
        );
        return (matchedRule == null ? void 0 : matchedRule.type) || "999";
      };
      this.similarCharMap = {
        "ɑ": "α",
        // 国际音标 ɑ (U+0251) → 希腊字母 α (U+03B1)
        "Α": "A",
        // 希腊大写 Α → 拉丁大写 A
        "Β": "B",
        // 希腊大写 Β → 拉丁大写 B
        "Ε": "E",
        // 希腊大写 Ε → 拉丁大写 E
        "Ζ": "Z",
        // 希腊大写 Ζ → 拉丁大写 Z
        "Η": "H",
        // 希腊大写 Η → 拉丁大写 H
        "Ι": "I",
        // 希腊大写 Ι → 拉丁大写 I
        "Κ": "K",
        // 希腊大写 Κ → 拉丁大写 K
        "Μ": "M",
        // 希腊大写 Μ → 拉丁大写 M
        "Ν": "N",
        // 希腊大写 Ν → 拉丁大写 N
        "Ο": "O",
        // 希腊大写 Ο → 拉丁大写 O
        "Ρ": "P",
        // 希腊大写 Ρ → 拉丁大写 P
        "Τ": "T",
        // 希腊大写 Τ → 拉丁大写 T
        "Υ": "Y",
        // 希腊大写 Υ → 拉丁大写 Y
        "Χ": "X",
        // 希腊大写 Χ → 拉丁大写 X
        "ο": "o",
        // 希腊小写 ο → 拉丁小写 o
        "ν": "v"
        // 希腊小写 ν → 拉丁小写 v (有时相似)
      };
      this.replaceSimilarChars = (str) => {
        let result = str;
        for (const [similar, standard] of Object.entries(this.similarCharMap)) {
          result = result.replace(new RegExp(similar, "g"), standard);
        }
        return result;
      };
      this.clearMark = (str) => {
        return this.replaceSimilarChars(str).replace(/[\p{P}\p{S}]/gu, "");
      };
      this.clearMarkKeepSign = (str) => {
        return this.replaceSimilarChars(str).replace(/[−–—]/g, "-").replace(/(?![+\-±])[\p{P}\p{S}]/gu, "");
      };
    }
  }
  const isRecord$4 = (value) => typeof value === "object" && value !== null;
  const toStringList = (value) => Array.isArray(value) ? value.filter((item) => typeof item === "string") : [];
  const readAccurateAnswer = (response) => {
    if (!isRecord$4(response)) {
      return { code: 0, msg: "题库返回数据格式不正确", answer: [], remainCount: void 0 };
    }
    const data = isRecord$4(response.data) ? response.data : {};
    return {
      code: typeof response.code === "number" ? response.code : 0,
      msg: typeof response.msg === "string" ? response.msg : "",
      answer: toStringList(data.answer),
      remainCount: data.remainCount
    };
  };
  const isClickable$2 = (element) => "click" in element;
  const clickElement = (element) => {
    if (element && isClickable$2(element)) element.click();
  };
  const isSelectElement = (element) => element.tagName === "SELECT";
  let QuestionHandler$1 = class QuestionHandler extends BasicQuestionHandler {
    constructor(type, iframe) {
      super();
      this.answerSeparators = ["===", "#", "---", "###", "|", ";", "；"];
      this.history = [];
      this.init = async () => {
        if (this._document && decrypt(this._document) === "failed") {
          this.log.insertLog("题目文字解密失败，可能无法搜到答案，请刷新页面重试", "warning");
        }
        this.parseHtml();
        if (this.questions.length) {
          this.log.insertLog(
            `成功解析到${this.questions.length}个题目，开始答题..`
          );
          setTimeout(() => {
            this.setting.tabIndex = "2";
          }, 1e3);
          const { answerMode } = this.setting.config.basicConfig;
          const mode = answerMode.value;
          for (const [index, question] of this.questions.entries()) {
            this.questionStore.currentQuestionIndex = this.history.length + index;
            if (mode !== "ai") {
              const answerData = readAccurateAnswer(await getAccurateAnswer(question));
              const bankAccepted = answerData.code === 1 && (!["0", "1"].includes(question.type) || this.validateChoiceAnswer(question, answerData.answer));
              if (answerData.code === 1 && !bankAccepted) {
                this.log.insertLog("题库答案无法与当前选项匹配，继续查询 AI", "warning");
              }
              if (bankAccepted) {
                question.answer = {
                  code: 1,
                  answer: answerData.answer
                };
                this.setting.userInfo.remainCount = answerData.remainCount;
                saveAnswerRecord({
                  question,
                  answer: answerData.answer,
                  source: "accurate"
                });
                const fillSuccess = (!["0", "1"].includes(question.type) || this.validateChoiceAnswer(question, answerData.answer)) && this.fillQuestion(question);
                if (!fillSuccess) {
                  question.answer = { code: -1004, answer: ["题库答案无法与当前选项匹配"] };
                } else {
                  this.correctNum += 1;
                  continue;
                }
              }
              if (mode === "questionBank") {
                question.answer = {
                  code: answerData.code,
                  answer: [answerData.code === 1 ? "题库答案无法与选项匹配" : answerData.msg]
                };
                continue;
              }
            }
            if (isAIAnswerSupportedType(question.type)) {
              const answerData = await requestAIAnswer(
                { type: question.type, ...question.aiContent, blankCount: this.countBlanks(question) },
                this._window || window
              );
              if (answerData.manual && answerData.answer.length) {
                question.answer = {
                  code: 0,
                  answer: answerData.answer,
                  manualHint: answerData.msg || "答案数与空数不符，请手动处理"
                };
                this.setting.userInfo.remainCount = answerData.remainCount;
                const questionNo = index + 1;
                this.log.insertLog(`第${questionNo}题答案数与空数不符，未填写，请手动处理`, "warning");
                continue;
              }
              if (answerData.code === 1 && (!["0", "1"].includes(question.type) || this.validateChoiceAnswer(question, answerData.answer))) {
                const { optionIndexes } = answerData;
                const answer = optionIndexes ? optionIndexes.map((optionIndex) => question.optionsText[optionIndex]) : answerData.answer;
                question.answer = { code: 2, answer };
                this.setting.userInfo.remainCount = answerData.remainCount;
                saveAnswerRecord({ question, answer, source: "ai" });
                const fillSuccess = optionIndexes ? this.fillChoiceByIndexes(question, optionIndexes) : (this.validateChoiceAnswer(question, answer) && this.fillQuestion(question));
                if (!fillSuccess) {
                  question.answer.code = 0;
                  continue;
                }
                this.correctNum += 1;
              } else if (answerData.code === 1) {
                question.answer = { code: -1004, answer: ["AI 答案无法与当前选项匹配"] };
              } else {
                question.answer = {
                  code: answerData.code,
                  answer: [answerData.msg || ""]
                };
              }
            } else {
              question.answer = {
                code: -1,
                answer: ["该题型不支持AI答题"]
              };
            }
          }
          this.questionStore.currentQuestionIndex += 1;
        } else
          this.log.insertLog(
            "没有解析到题目，请检查是否进入正确页面...",
            "warning"
          );
        setTimeout(() => {
          this.setting.tabIndex = "1";
        }, 2e3);
        if (this.questions.length === 0) return "0";
        return (this.correctNum / this.questions.length * 100).toFixed(1);
      };
      this.parseHtml = () => {
        this.questionStore.currentQuestionIndex = this.history.length;
        if (!this._document) return;
        if (this.type === "zj") {
          this.addQuestions(this._document.querySelectorAll(".TiMu"));
        } else if (this.type === "zy" || this.type === "ks") {
          this.addQuestions(this._document.querySelectorAll(".questionLi"));
        } else if (this.type === "lx") {
          this.addQuestions(this._document.querySelectorAll(".question-item"));
        }
        this.questionStore.questionList = this.history.length ? [...this.history, ...this.questions] : this.questions;
      };
      this.getChoiceOptionContainer = (optionElement) => {
        if (!optionElement) return null;
        if (this.type === "ks") {
          return optionElement.closest(".answerBg") || optionElement;
        }
        return optionElement;
      };
      this.getCxQuestionTypeFromCode = (code) => {
        if (Number.isNaN(code)) return "";
        if (code === 0) return "0";
        if (code === 1) return "1";
        if (code === 3) return "3";
        if ([4, 5, 6, 7].includes(code)) return String(code);
        if ([2, 8, 9, 10].includes(code)) return "2";
        if (code === 11) return "11";
        if (code === 14) return "14";
        if (code === 15) return "15";
        return "";
      };
      this.getCxQuestionTypeInput = (element) => {
        if (!element) return null;
        if (this.type === "ks") {
          return [...element.querySelectorAll('input[name^="type"]')].find(
            (input) => /^type\d+$/.test(input.name)
          ) || null;
        }
        return element.querySelector('input[id^="answertype"]');
      };
      this.resolveCxQuestionType = (element, questionTypeText) => {
        const typeInput = this.getCxQuestionTypeInput(element);
        const typeFromCode = this.getCxQuestionTypeFromCode(
          Number.parseInt((typeInput == null ? void 0 : typeInput.value) || "", 10)
        );
        if (typeFromCode) return typeFromCode;
        return this.resolveQuestionType(questionTypeText);
      };
      this.fillEditorContent = (textareaElement, content) => {
        var _a, _b;
        const ueditor = (_b = (_a = this._window) == null ? void 0 : _a.UE) == null ? void 0 : _b.getEditor(textareaElement.name);
        if (!ueditor) throw new Error("未找到富文本编辑器");
        ueditor.setContent(content);
      };
      this.isChoiceOptionSelected = (optionElement) => {
        const optionContainer = this.getChoiceOptionContainer(optionElement);
        if (!optionContainer) return false;
        if (this.type === "zj" || this.type === "zy") {
          return optionContainer.getAttribute("aria-checked") === "true";
        }
        if (this.type === "ks") {
          return Boolean(
            optionContainer.querySelector(".check_answer, .check_answer_dx")
          );
        }
        if (this.type === "lx") {
          return optionContainer.classList.contains("active");
        }
        return false;
      };
      this.selectChoiceOption = (optionElement) => {
        const optionContainer = this.getChoiceOptionContainer(optionElement);
        if (!optionContainer) return false;
        if (this.isChoiceOptionSelected(optionContainer)) return true;
        clickElement(optionContainer);
        return true;
      };
      this.applyChoiceSelection = (question, targetElements) => {
        if (!targetElements.length) return false;
        if (question.type === "1") {
          const targetContainers = targetElements.map(this.getChoiceOptionContainer);
          question.optionElements.forEach((optionElement) => {
            const optionContainer = this.getChoiceOptionContainer(optionElement);
            if (targetContainers.includes(optionContainer)) return;
            if (this.isChoiceOptionSelected(optionContainer)) clickElement(optionContainer);
          });
        }
        let filled = false;
        targetElements.forEach((targetElement) => {
          if (this.selectChoiceOption(targetElement)) filled = true;
        });
        return filled;
      };
      this.fillChoiceByIndexes = (question, optionIndexes) => {
        const indexes = question.type === "0" ? optionIndexes.slice(0, 1) : optionIndexes;
        const targetElements = indexes.map((index) => question.optionElements[index]).filter((element) => Boolean(element));
        return this.applyChoiceSelection(question, targetElements);
      };
      this.findMatchedChoiceElements = (question, answer) => {
        const { optionElements, optionsText } = question;
        if (optionElements.length && optionElements.length === optionsText.length) {
          return this.findMatchedOptionIndexes(answer, optionsText).map((index) => optionElements[index]).filter((element) => Boolean(element));
        }
        return this.findMatchedOptionKeys(answer, question.options).map((key) => question.options[key]).filter((element) => Boolean(element));
      };
      this.splitAnswer = (answer = "") => {
        const normalizedAnswer = String(answer || "").trim();
        if (!normalizedAnswer) return [];
        for (const separator of this.answerSeparators) {
          if (normalizedAnswer.includes(separator)) {
            return normalizedAnswer.split(separator).map((item) => item.trim()).filter(Boolean);
          }
        }
        return [normalizedAnswer];
      };
      this.buildAnswerGroups = (answers = []) => {
        if (!Array.isArray(answers)) return [this.splitAnswer(answers)];
        if (answers.length === 1) return [this.splitAnswer(answers[0])];
        const normalizedAnswers = answers.map((answer) => String(answer || "").trim()).filter(Boolean);
        const groups = [normalizedAnswers];
        normalizedAnswers.forEach((answer) => {
          const splitAnswers = this.splitAnswer(answer);
          if (splitAnswers.length > 1) groups.push(splitAnswers);
        });
        return groups;
      };
      this.findElementByAttr = (root, selector, attrName, attrValue) => {
        return [...root.querySelectorAll(selector)].find(
          (element) => element.getAttribute(attrName) === attrValue
        );
      };
      this.fillLineQuestion = (question) => {
        const answerGroups = this.buildAnswerGroups(question.answer.answer);
        const selectBoxes = question.element.querySelectorAll(
          ".line_answer_ct .selectBox, .thirdUlList .dept_select"
        );
        const answerInputs = question.element.querySelectorAll(
          ".line_answer input[name^='answer']"
        );
        if (!selectBoxes.length) return false;
        for (const answers of answerGroups) {
          if (!answers.length) continue;
          if (answerInputs.length && answers.length !== selectBoxes.length) continue;
          if (!answerInputs.length && answers.length !== selectBoxes.length) continue;
          let filledCount = 0;
          selectBoxes.forEach((box, index) => {
            var _a, _b;
            const answer = answers[index];
            if (!answer) return;
            const optionItem = this.findElementByAttr(box, "li[data]", "data", answer);
            const optionLink = optionItem == null ? void 0 : optionItem.querySelector("a");
            if (optionLink) {
              optionLink.click();
              filledCount += 1;
              return;
            }
            const selectOption = this.findElementByAttr(
              box,
              "option[value]",
              "value",
              answer
            );
            if (!selectOption) return;
            (_a = box.querySelector("option[selected]")) == null ? void 0 : _a.removeAttribute("selected");
            selectOption.setAttribute("selected", "");
            if (isSelectElement(box)) box.value = answer;
            const selectedText = (_b = box.parentElement) == null ? void 0 : _b.querySelector(".chosen-single span");
            if (selectedText) selectedText.textContent = answer;
            filledCount += 1;
          });
          if (filledCount === selectBoxes.length) return true;
        }
        return false;
      };
      this.fillCompositeChoiceQuestion = (question, containerSelector) => {
        const answerGroups = this.buildAnswerGroups(question.answer.answer);
        const containers = question.element.querySelectorAll(containerSelector);
        if (!containers.length) return false;
        for (const answers of answerGroups) {
          if (!answers.length) continue;
          let filledCount = 0;
          answers.forEach((answer, index) => {
            const container = containers[index];
            if (!container || !answer) return;
            const option = this.findElementByAttr(
              container,
              "span.saveSingleSelect[data]",
              "data",
              answer
            );
            if (!option) return;
            clickElement(option);
            filledCount += 1;
          });
          if (filledCount > 0) return true;
        }
        return false;
      };
      this.getPracticeQuestionType = (element, optionCount) => {
        if (element.classList.contains("single-choice")) return "0";
        if (element.classList.contains("multiple-choice")) return "1";
        if (optionCount === 2) return "3";
        return "2";
      };
      this.countBlanks = (question) => {
        if (question.type !== "2") return 0;
        if (this.type === "lx") return Object.keys(question.options).length;
        return question.element.querySelectorAll("textarea").length;
      };
      this.pickBlankAnswers = (question, blankCount) => {
        const answerGroups = this.buildAnswerGroups(question.answer.answer);
        const matched = answerGroups.find((group) => group.length === blankCount);
        if (matched) return matched;
        if (blankCount === 1) return answerGroups[0] || [];
        const questionNo = this.questions.indexOf(question) + 1;
        const label = questionNo > 0 ? `第${questionNo}题` : "本题";
        question.answer.manualHint = "答案数与空数不符，请手动处理";
        this.log.insertLog(`${label}答案数与空数不符，未填写，请手动处理`, "warning");
        return null;
      };
      this.fillPracticeCompletion = (question) => {
        const blanks = Object.values(question.options);
        if (!blanks.length) return false;
        const answers = this.pickBlankAnswers(question, blanks.length);
        if (!answers) return false;
        let filled = false;
        blanks.forEach((blank, index) => {
          var _a;
          const answer = answers[index];
          if (!answer) return;
          const textarea = blank.querySelector("textarea");
          const editorFrame = blank.querySelector("iframe");
          if (textarea) {
            textarea.value = answer;
            textarea.dispatchEvent(new Event("input", { bubbles: true }));
            filled = true;
          }
          if ((_a = editorFrame == null ? void 0 : editorFrame.contentDocument) == null ? void 0 : _a.body) {
            editorFrame.contentDocument.body.innerHTML = answer;
            filled = true;
          }
        });
        if (filled) {
          question.element.querySelectorAll("[onclick*='saveQuestion']").forEach((saveBtn) => clickElement(saveBtn));
        }
        return filled;
      };
      this.findJudgeLikeOption = (question) => {
        const { optionElements, optionsText } = question;
        if (optionElements.length !== 2 || optionsText.length !== 2) return [];
        const optionKinds = optionsText.map((text) => this.readJudgeText(text));
        if (!optionKinds.includes("true") || !optionKinds.includes("false")) return [];
        for (const answer of question.answer.answer) {
          const judge = this.readJudgeText(answer);
          if (!judge) continue;
          const element = optionElements[optionKinds.indexOf(judge)];
          return element ? [element] : [];
        }
        return [];
      };
      this.fillQuestion = (question) => {
        var _a;
        if (!this._window) return false;
        let filled = false;
        if (question.type === "0" || question.type === "1") {
          const targetElements = question.type === "0" ? this.findJudgeLikeOption(question) : [];
          if (!targetElements.length) {
            question.answer.answer.forEach((answer) => {
              const matchedElements = this.findMatchedChoiceElements(question, answer);
              const elementsToSelect = question.type === "0" ? matchedElements.slice(0, 1) : matchedElements;
              elementsToSelect.forEach((optionElement) => {
                if (!targetElements.includes(optionElement)) targetElements.push(optionElement);
              });
            });
          }
          filled = this.applyChoiceSelection(question, targetElements);
        } else if (question.type === "2" && this.type === "lx") {
          filled = this.fillPracticeCompletion(question);
        } else if (question.type === "2") {
          const textareaElements = question.element.querySelectorAll("textarea");
          if (textareaElements.length === 0) return false;
          const answers = textareaElements.length === 1 ? [question.answer.answer.join("，")] : this.pickBlankAnswers(question, textareaElements.length);
          if (!answers) return false;
          textareaElements.forEach((textareaElement, index) => {
            try {
              this.fillEditorContent(textareaElement, answers[index]);
              filled = true;
            } catch (e) {
              textareaElement.value = "";
            }
          });
        } else if (question.type === "3") {
          const answer = this.readJudgeText(question.answer.answer[0] || "") || "true";
          const trueOrFalse = {
            true: "对",
            false: "错"
          };
          for (const key in question.options) {
            const optionElement = question.options[key];
            if (this.type === "zj" || this.type === "zy") {
              if ((_a = optionElement.getAttribute("aria-label")) == null ? void 0 : _a.includes(`${trueOrFalse[answer]}选择`)) {
                filled = this.selectChoiceOption(optionElement);
                break;
              }
            } else if (this.type === "ks") {
              const judgeElement = optionElement.querySelector(`span[data='${answer}']`) || (this.readJudgeText(key) === answer ? optionElement : null);
              if (!judgeElement) continue;
              filled = this.selectChoiceOption(judgeElement);
              break;
            } else if (this.type === "lx") {
              if (this.readJudgeText(key) !== answer) continue;
              filled = this.selectChoiceOption(optionElement);
              break;
            }
          }
        } else if (["4", "5", "6", "7"].includes(question.type)) {
          const textareaElement = question.element.querySelector("textarea");
          if (!textareaElement) return false;
          try {
            this.fillEditorContent(
              textareaElement,
              question.answer.answer.join("，")
            );
            filled = true;
          } catch (e) {
            return false;
          }
        } else if (question.type === "11") {
          filled = this.fillLineQuestion(question);
        } else if (question.type === "14") {
          filled = this.fillCompositeChoiceQuestion(question, ".filling_answer");
        } else if (question.type === "15") {
          filled = this.fillCompositeChoiceQuestion(question, ".reading_answer");
        } else {
          this.log.insertLog(
            `异常题型:type:${question.type}，请联系客服..`,
            "warning"
          );
          this.setting.tabIndex = "1";
          return false;
        }
        return filled;
      };
      this.addQuestions = (questionElements) => {
        questionElements.forEach((element) => {
          var _a, _b, _c, _d, _e, _f;
          let questionTitle = "";
          let questionTypeText = "";
          let optionElements = null;
          let optionsObject = {};
          let optionTexts = [];
          let practiceQuestionType = "";
          let stemRoot = null;
          let stemParseOptions = {};
          let optionContentSelector = "";
          if (this.type === "zj") {
            stemRoot = element.querySelector(".fontLabel");
            stemParseOptions = { skipSelectors: [".newZy_TItle"] };
            optionContentSelector = ".fl.after";
            questionTitle = this.removeHtml(
              ((_a = element.querySelector(".fontLabel")) == null ? void 0 : _a.innerHTML) || ""
            );
            questionTypeText = this.removeHtml(
              ((_b = element.querySelector(".newZy_TItle")) == null ? void 0 : _b.innerHTML) || ""
            );
            optionElements = element.querySelectorAll('[class*="before-after"]');
            [optionsObject, optionTexts] = this.extractOptions(
              optionElements,
              ".fl.after"
            );
          } else if (this.type === "zy" || this.type === "ks") {
            stemRoot = element.querySelector("h3");
            stemParseOptions = { startAfterSelector: ".colorShallow" };
            optionContentSelector = ".answer_p";
            const titleElement = ((_c = element.querySelector("h3")) == null ? void 0 : _c.innerHTML) || "";
            const colorShallowElement = ((_d = element.querySelector(".colorShallow")) == null ? void 0 : _d.outerHTML) || "";
            if (this.type === "zy") {
              questionTypeText = element.getAttribute("typename") || "";
            } else {
              questionTypeText = this.removeHtml(colorShallowElement).slice(1, 4) || "";
            }
            questionTitle = this.removeHtml(
              titleElement.split(colorShallowElement || "")[1] || ""
            );
            optionElements = element.querySelectorAll(".answerBg");
            [optionsObject, optionTexts] = this.extractOptions(
              optionElements,
              ".answer_p"
            );
          } else if (this.type === "lx") {
            stemRoot = element.querySelector(".question-name .html-content-box");
            questionTitle = this.removeHtml(
              ((_e = element.querySelector(".question-name .html-content-box")) == null ? void 0 : _e.innerHTML) || ""
            );
            optionElements = element.querySelectorAll(".option-result");
            practiceQuestionType = this.getPracticeQuestionType(
              element,
              optionElements.length
            );
            if (practiceQuestionType === "2") {
              optionElements.forEach((optionElement, index) => {
                optionsObject[`blank${index}`] = optionElement;
              });
            } else {
              [optionsObject, optionTexts] = this.extractOptions(optionElements);
            }
          }
          const resolvedQuestionType = practiceQuestionType || this.resolveCxQuestionType(element, questionTypeText);
          if (["14", "15"].includes(resolvedQuestionType)) {
            [optionsObject, optionTexts] = this.extractCompositeChoiceOptions(
              element,
              resolvedQuestionType
            );
          }
          if (resolvedQuestionType === "999") {
            this.log.insertLog(
              `未识别题型：${questionTypeText || "空题型"}，请反馈给开发者补充规则..`,
              "warning"
            );
          }
          const hasChoiceOptions = !["14", "15"].includes(resolvedQuestionType) && practiceQuestionType !== "2";
          const orderedOptionElements = hasChoiceOptions ? Array.from(optionElements || []) : [];
          const aiContent = {
            stem: trimStemDecorations(parseContentBlocks(stemRoot, stemParseOptions)),
            options: orderedOptionElements.map(
              (optionElement) => parseContentBlocks(
                optionContentSelector ? optionElement.querySelector(optionContentSelector) : optionElement
              )
            )
          };
          this.questions.push({
            element,
            type: resolvedQuestionType,
            title: this.clean(questionTitle),
            optionsText: optionTexts,
            options: optionsObject,
            optionElements: orderedOptionElements,
            aiContent,
            answer: { code: -1, answer: [] },
            workType: this.type,
            refer: ((_f = this._window) == null ? void 0 : _f.location.href) || ""
          });
        });
      };
      this.type = type;
      if (iframe) {
        this._document = iframe.contentDocument;
        this._window = iframe.contentWindow;
      }
    }
    extractOptions(optionElements, optionSelector) {
      const optionsObject = {};
      const optionTexts = [];
      optionElements.forEach((optionElement) => {
        const textElement = optionSelector ? optionElement.querySelector(optionSelector) : optionElement;
        const optionTextContent = this.removeHtml((textElement == null ? void 0 : textElement.innerHTML) || "");
        optionsObject[optionTextContent] = optionElement;
        optionTexts.push(optionTextContent);
      });
      return [optionsObject, optionTexts];
    }
    extractCompositeChoiceOptions(element, questionType) {
      const optionsObject = {};
      const optionTexts = [];
      const containerSelector = questionType === "14" ? ".filling_answer" : ".reading_answer";
      const optionElements = element.querySelectorAll(
        `${containerSelector} span.saveSingleSelect`
      );
      optionElements.forEach((optionElement) => {
        const optionTextContent = this.removeHtml(optionElement.innerHTML || "");
        if (!optionTextContent) return;
        optionsObject[optionTextContent] = optionElement;
        optionTexts.push(optionTextContent);
      });
      return [optionsObject, optionTexts];
    }
  };
  const hookVedio = (video, playbackRate = 2) => {
    const log = useLogStore();
    function applyHookToVideo(video2) {
      try {
        video2.playbackRate = playbackRate;
      } catch (e) {
        log.insertLog(`[hook] 设置播放速度失败: ${e.message}`);
      }
      try {
        Object.defineProperty(video2, "playbackRate", {
          configurable: true,
          get: () => playbackRate,
          set: () => {
          }
          // 阻止外部修改
        });
      } catch (e) {
        log.insertLog(`[hook] 无法锁定 playbackRate: ${e.message}`);
      }
    }
    applyHookToVideo(video);
  };
  const FORCE_PLAYBACK_RATES = [1, 1.5, 2, 4, 8, 16];
  const isForcePlaybackRateEnabled = (setting) => {
    var _a, _b, _c;
    return !!((_c = (_b = (_a = setting == null ? void 0 : setting.config) == null ? void 0 : _a.basicConfig) == null ? void 0 : _b.forcePlayrate) == null ? void 0 : _c.value);
  };
  const getPlaybackRate = (setting, maxWithoutForce = 2) => {
    var _a, _b, _c;
    const rate = Number((_c = (_b = (_a = setting == null ? void 0 : setting.config) == null ? void 0 : _a.basicConfig) == null ? void 0 : _b.videoPlayrate) == null ? void 0 : _c.value) || 1;
    if (isForcePlaybackRateEnabled(setting)) {
      return FORCE_PLAYBACK_RATES.includes(rate) ? rate : 2;
    }
    return Math.min(rate, maxWithoutForce);
  };
  const FACE_CHECK_INTERVAL_SECONDS = 3;
  let activeWaitPromise = null;
  const getTopDocument = () => {
    var _a, _b;
    try {
      return ((_a = window.top) == null ? void 0 : _a.document) || document;
    } catch {
      try {
        if (typeof unsafeWindow !== "undefined") {
          return ((_b = unsafeWindow.top) == null ? void 0 : _b.document) || document;
        }
      } catch {
        return document;
      }
    }
    return document;
  };
  const isVisible$4 = (element) => {
    var _a;
    if (!element) return false;
    const style = (_a = element.ownerDocument.defaultView) == null ? void 0 : _a.getComputedStyle(element);
    if (style && (style.display === "none" || style.visibility === "hidden")) {
      return false;
    }
    return element.offsetParent !== null || element.getClientRects().length > 0;
  };
  const getSearchDocuments = (extraDocuments = []) => {
    const docs = [];
    const queue = [getTopDocument(), document, ...extraDocuments].filter(Boolean);
    const seen = /* @__PURE__ */ new Set();
    while (queue.length) {
      const doc = queue.shift();
      if (!doc || seen.has(doc)) continue;
      seen.add(doc);
      docs.push(doc);
      try {
        Array.from(doc.querySelectorAll("iframe")).forEach((iframe) => {
          if (iframe.contentDocument) queue.push(iframe.contentDocument);
        });
      } catch {
      }
    }
    return docs;
  };
  const hasLegacyFaceRecognition = (doc) => {
    return Array.from(doc.querySelectorAll("#fcqrimg")).some((element) => {
      return Boolean(element.getAttribute("src")) && isVisible$4(element);
    });
  };
  const hasNewFaceRecognition = (doc) => {
    return Array.from(doc.querySelectorAll(".chapterVideoFaceMaskDiv")).some(isVisible$4);
  };
  const hasCxFaceRecognition = (extraDocuments = []) => {
    return getSearchDocuments(extraDocuments).some((doc) => {
      return hasLegacyFaceRecognition(doc) || hasNewFaceRecognition(doc);
    });
  };
  const waitForCxFaceRecognition = async ({
    log,
    setting,
    messageStore,
    extraDocuments = []
  } = {}) => {
    if (!hasCxFaceRecognition(extraDocuments)) return;
    if (activeWaitPromise) return activeWaitPromise;
    activeWaitPromise = (async () => {
      var _a, _b, _c;
      const message2 = "检测到人脸识别，请手动完成后脚本会继续运行。";
      log == null ? void 0 : log.insertLog(message2, "warning", 4);
      if ((_c = (_b = (_a = setting == null ? void 0 : setting.config) == null ? void 0 : _a.cxConfig) == null ? void 0 : _b.faceRecognitionNotify) == null ? void 0 : _c.value) {
        messageStore == null ? void 0 : messageStore.insertMessage(message2, "warning");
      }
      while (hasCxFaceRecognition(extraDocuments)) {
        await sleep(FACE_CHECK_INTERVAL_SECONDS);
      }
      log == null ? void 0 : log.insertLog("人脸识别已完成，继续处理当前任务。");
    })();
    try {
      return await activeWaitPromise;
    } finally {
      activeWaitPromise = null;
    }
  };
  const TASK_RESULT = {
    finished: "finished",
    unconfirmed: "unconfirmed",
    skipped: "skipped",
    stopped: "stopped",
    // 音视频重播次数用完仍未完成：不阻断切章，但不能算作已完成。
    exhausted: "exhausted"
  };
  const VIDEO_MODULE_TYPES = ["ppt", "doc", "pptx", "docx", "pdf", "innerbook"];
  const MEDIA_LABELS = { video: "视频", audio: "音频" };
  const getTaskAssistKind = (iframeSrc) => {
    if (iframeSrc.includes("api/work") || iframeSrc.includes("modules/work")) {
      return "answer";
    }
    if (iframeSrc.includes("video") || iframeSrc.includes("audio") || VIDEO_MODULE_TYPES.some((type) => iframeSrc.includes("modules/" + type))) {
      return "video";
    }
    return null;
  };
  const JOB_CONFIRM_TIMEOUT = 20;
  const IFRAME_LOAD_TIMEOUT = 30;
  const BOOK_READ_EXTRA_SECONDS = 8;
  const BOOK_READ_MAX_ROUNDS = 4;
  const PLAYBACK_WATCHDOG_INTERVAL = 5;
  const PLAY_FAIL_HINT_THRESHOLD = 3;
  const MEDIA_ENDED_CONFIRM_TIMEOUT = 15;
  const MEDIA_MAX_REPLAY_TIMES = 2;
  const parseJobReport = (responseText) => {
    try {
      const data = JSON.parse(responseText);
      return (data == null ? void 0 : data.status) === true || (data == null ? void 0 : data.status) === "true";
    } catch (error) {
      return String(responseText || "").includes("success");
    }
  };
  const watchJobReport = (iframeWindow) => {
    var _a;
    const prototype = (_a = iframeWindow.XMLHttpRequest) == null ? void 0 : _a.prototype;
    if (!prototype) {
      return { result: new Promise(() => {
      }), restore: () => {
      } };
    }
    const originalOpen = prototype.open;
    const originalSend = prototype.send;
    let reportSettled = null;
    const result = new Promise((resolve) => {
      reportSettled = resolve;
    });
    prototype.open = function(method, url2, ...rest) {
      this.__cxRequestUrl = typeof url2 === "string" ? url2 : "";
      return originalOpen.call(this, method, url2, ...rest);
    };
    prototype.send = function(...args) {
      if (String(this.__cxRequestUrl || "").includes("/ananas/job")) {
        this.addEventListener("load", () => {
          console.info("[cx] 任务点上报响应", this.__cxRequestUrl, this.responseText);
          reportSettled(parseJobReport(this.responseText));
        });
        this.addEventListener("error", () => reportSettled(false));
      }
      return originalSend.apply(this, args);
    };
    return {
      result,
      restore: () => {
        prototype.open = originalOpen;
        prototype.send = originalSend;
      }
    };
  };
  const waitJobIconFinished = async (iframe, timeout) => {
    const parentElement = iframe == null ? void 0 : iframe.parentElement;
    if (!parentElement) return false;
    const deadline = Date.now() + timeout * 1e3;
    while (Date.now() < deadline) {
      if (parentElement.classList.contains("ans-job-finished")) return true;
      await sleep(0.5);
    }
    return false;
  };
  const confirmJobFinished = (iframe, reportResult, timeout = JOB_CONFIRM_TIMEOUT) => {
    return new Promise((resolve) => {
      const signals = [reportResult, waitJobIconFinished(iframe, timeout)];
      let pending = signals.length;
      let settled = false;
      const finish = (value) => {
        if (settled) return;
        settled = true;
        resolve(value);
      };
      signals.forEach((signal) => {
        Promise.resolve(signal).then((confirmed) => {
          if (confirmed) finish(true);
          else if (--pending === 0) finish(false);
        }).catch(() => {
          if (--pending === 0) finish(false);
        });
      });
      sleep(timeout).then(() => finish(false));
    });
  };
  const cxChapterLogic = () => {
    const log = useLogStore();
    const init = () => {
      const currentUrl = window.location.href;
      if (!currentUrl.includes("&mooc2=1")) {
        window.location.href = currentUrl + "&mooc2=1";
      }
    };
    log.insertLog("进入学习页面，脚本开始工作中..");
    const setting = useSettingStore();
    const questionStore = useQuestionStore();
    const messageStore = useMessageStore();
    const setupFaceRecognitionWatcher = () => {
      setInterval(async () => {
        await waitForCxFaceRecognition({
          log,
          setting,
          messageStore
        });
      }, 3e3);
    };
    let visibilityWarned = false;
    const setupVisibilityWatcher = () => {
      setInterval(() => {
        if (document.visibilityState === "hidden" && !visibilityWarned) {
          visibilityWarned = true;
          log.insertLog("页面未保持前台，学习流程可能无法正常推进..", "alert");
        } else if (document.visibilityState === "visible") {
          visibilityWarned = false;
        }
      }, 1e3);
    };
    let firstChapterChecked = false;
    const processIframeTask = async () => {
      var _a;
      const documentElement = document.documentElement;
      if (isAnyAssistEnabled() && setting.config.basicConfig.autoChangeChapter.value && ((_a = setting.config.basicConfig.skipFinishedChapter) == null ? void 0 : _a.value) && !documentElement.querySelector("#iframe")) {
        const moved = await changeToNextUnfinishedChapter();
        if (moved) return;
      }
      const iframe = documentElement.querySelector("#iframe");
      if (!iframe) {
        console.warn("No iframe found.");
        return;
      }
      if (!firstChapterChecked) {
        firstChapterChecked = true;
        if (await jumpToFirstUnfinishedChapter()) return;
      }
      if (isAnyAssistEnabled() && setting.config.basicConfig.autoChangeChapter.value && ((_a = setting.config.basicConfig.skipFinishedChapter) == null ? void 0 : _a.value) && isCurrentChapterFinishedByCatalog() && await changeToNextUnfinishedChapter()) {
        return;
      }
      watchIframe(documentElement);
      if (!watchedIframes.has(iframe)) {
        watchedIframes.add(iframe);
        iframe.addEventListener("load", function() {
          watchIframe(documentElement);
        });
      }
    };
    const isIframeLoaded = (iframe) => {
      var _a;
      const iframeDocument = iframe.contentDocument;
      if (!iframeDocument || iframeDocument.readyState !== "complete") return false;
      const rawSrc = ((_a = iframe.getAttribute("src")) == null ? void 0 : _a.trim()) || "";
      const willNavigate = rawSrc && !/^(about|javascript):/i.test(rawSrc);
      return !willNavigate || iframeDocument.URL !== "about:blank";
    };
    const waitIframeLoad = async (iframe, { timeout = Infinity, isCancelled = () => false } = {}) => {
      const deadline = Date.now() + timeout * 1e3;
      while (iframe.isConnected && !isCancelled() && Date.now() < deadline) {
        if (isIframeLoaded(iframe)) return true;
        await sleep(0.5);
      }
      return false;
    };
    const collectLoadedIframes = (root) => {
      return Array.from(root.querySelectorAll("iframe")).flatMap((iframe) => {
        const iframeDocument = iframe.contentDocument;
        if (!iframeDocument) return [];
        return [iframe, ...collectLoadedIframes(iframeDocument)];
      });
    };
    const hasUnscannedTaskIframes = (documentElement, scannedIframes) => {
      return collectLoadedIframes(documentElement).some(
        (iframe) => !scannedIframes.has(iframe) && getTaskAssistKind(iframe.src)
      );
    };
    const hideCxWorkConfirmPopup = () => {
      var _a, _b, _c;
      try {
        const topWindow = typeof unsafeWindow !== "undefined" ? unsafeWindow.top : window.top;
        const topDocument = (topWindow == null ? void 0 : topWindow.document) || document;
        (_c = (_b = (_a = topWindow == null ? void 0 : topWindow.$) == null ? void 0 : _a.call(topWindow, "#workpop")) == null ? void 0 : _b.hide) == null ? void 0 : _c.call(_b);
        const workPopup = topDocument.querySelector("#workpop");
        if (workPopup) {
          workPopup.style.display = "none";
        }
      } catch (error) {
        console.warn("hide work popup failed.", error);
      }
    };
    const PLATFORM_FUNCTION_FALLBACKS = {
      checkUnsave: () => false,
      closeDeleteWindow: () => {
      },
      renderingMarkData: () => {
      },
      openlockshow: () => {
      },
      getClazzNote: () => {
      },
      getUserKnowledgeLabel: () => {
      },
      setVideoNoteTime: () => {
      },
      playFirstVideo: () => {
      }
    };
    const ensurePlatformFunctions = (topWindow) => {
      if (!topWindow) return;
      const missing = Object.keys(PLATFORM_FUNCTION_FALLBACKS).filter(
        (name) => typeof topWindow[name] !== "function"
      );
      if (missing.length === 0) return;
      missing.forEach((name) => {
        topWindow[name] = PLATFORM_FUNCTION_FALLBACKS[name];
      });
      console.warn("[cx] 平台页面脚本加载不完整，已补齐切章依赖：", missing.join(", "));
    };
    let leavePendingReview = false;
    const isElementVisible = (element, topWindow) => {
      if (!element || element.getClientRects().length === 0) return false;
      const style = topWindow.getComputedStyle(element);
      return style.display !== "none" && style.visibility !== "hidden";
    };
    const confirmUnfinishedTaskDialog = async () => {
      const { topWindow, topDocument } = getTopLearningContext();
      const isPendingReview = leavePendingReview;
      leavePendingReview = false;
      for (let attempt = 0; attempt < 8; attempt += 1) {
        const dialog = Array.from(topDocument.querySelectorAll(".jobFinishTip, .maskDiv")).find(
          (element) => {
            var _a;
            return ((_a = element.textContent) == null ? void 0 : _a.includes("当前章节还有任务点未完成")) && isElementVisible(element, topWindow);
          }
        );
        const nextBtn = Array.from((dialog == null ? void 0 : dialog.querySelectorAll("a, button")) || []).find(
          (element) => element.textContent.trim() === "下一节" && isElementVisible(element, topWindow)
        );
        if (nextBtn) {
          log.insertLog(
            isPendingReview ? "测验待批阅中，已自动进入下一节" : "当前章节还有未完成的任务点，已按自动切换章节设置进入下一节"
          );
          nextBtn.click();
          return;
        }
        await sleep(0.4);
      }
    };
    const getUnsavedNoteContent = (topWindow) => {
      var _a, _b;
      try {
        return ((_b = (_a = topWindow.MultiEditor) == null ? void 0 : _a.getRichText("editor1")) == null ? void 0 : _b.rtf_content) || "";
      } catch (error) {
        return "";
      }
    };
    const saveUnsavedChapterNote = async () => {
      const { topWindow, topDocument } = getTopLearningContext();
      const saveTips = topDocument.querySelector("#saveTips");
      const saveBtn = saveTips == null ? void 0 : saveTips.querySelector('[onclick^="saveOr(1)"]');
      if (saveBtn && isElementVisible(saveTips, topWindow)) {
        saveBtn.click();
      } else if (getUnsavedNoteContent(topWindow) && typeof topWindow.addOrUpdateClazzNote === "function") {
        topWindow.addOrUpdateClazzNote();
      } else {
        return true;
      }
      log.insertLog("检测到未保存的章节笔记，已自动保存");
      for (let attempt = 0; attempt < 20; attempt += 1) {
        if (!getUnsavedNoteContent(topWindow)) return true;
        await sleep(0.5);
      }
      return false;
    };
    const waitPendingReviewAfterSubmit = async (iframe) => {
      var _a, _b, _c;
      for (let attempt = 0; attempt < 16; attempt += 1) {
        const text = ((_b = (_a = iframe.contentDocument) == null ? void 0 : _a.documentElement) == null ? void 0 : _b.innerText) || "";
        if (text.includes("待批阅")) return true;
        if (text.includes("已完成") || ((_c = iframe.parentElement) == null ? void 0 : _c.classList.contains("ans-job-finished"))) {
          return false;
        }
        await sleep(0.5);
      }
      return false;
    };
    const processWork = async (iframe, iframeDocument, iframeWindow) => {
      var _a;
      const workName = ((_a = iframeDocument.documentElement.querySelector(
        "#RightCon > div.radiusBG > div > div.ceyan_name>h3"
      )) == null ? void 0 : _a.innerText) || "未知测验";
      log.insertLog(`发现测验：${workName}，正在解析..`);
      return new Promise(async (resolve) => {
        if (!iframeDocument) return resolve();
        const workText = iframeDocument.documentElement.innerText;
        if (workText.includes("待批阅")) {
          leavePendingReview = true;
          return resolve();
        }
        if (workText.includes("已完成")) {
          log.insertLog("测验已经完成，跳转中..");
          return resolve();
        }
        decrypt(iframeDocument);
        if (!setting.config.basicConfig.autoAnswer.value) {
          log.insertLog(
            `自动答题已关闭，请前往<span class='module'>设置</span>模块中更改`
          );
          return resolve();
        }
        questionStore.accuracy = -1;
        const accuracy = await new QuestionHandler$1("zj", iframe).init();
        questionStore.accuracy = accuracy;
        iframeWindow.alert = () => {
        };
        if (!isAssistEnabled("answer")) {
          log.insertLog("答题助手已关闭，本次测验已暂存，未提交", "warning", 4);
          await iframeWindow.noSubmit();
          return resolve();
        }
        if (setting.config.basicConfig.autoSubmit.value) {
          if (accuracy < Number(setting.config.basicConfig.accuracy.value)) {
            log.insertLog(
              `正确率小于${setting.config.basicConfig.accuracy.value}%，暂存，如需调整正确率请前往<span class='module'>设置</span>模块中更改`,
              "warning",
              4
            );
            await iframeWindow.noSubmit();
          } else {
            await iframeWindow.btnBlueSubmit();
            await sleep(setting.config.basicConfig.reqIntervalTime.value / 2);
            await iframeWindow.submitCheckTimes();
            hideCxWorkConfirmPopup();
            log.insertLog(
              `正确率大于${setting.config.basicConfig.accuracy.value}%，提交成功`
            );
            if (await waitPendingReviewAfterSubmit(iframe)) {
              leavePendingReview = true;
            }
          }
        } else {
          log.insertLog(
            "自动提交未开启，已暂存，可前往<span class='module'>设置</span>模块中更改",
            "warning",
            4
          );
          await iframeWindow.noSubmit();
        }
        return resolve();
      });
    };
    const setupInterceptor = () => {
      let currentUrl = window.location.href;
      setInterval(() => {
        if (currentUrl !== window.location.href) {
          currentUrl = window.location.href;
          processIframeTask();
        }
      }, 2e3);
    };
    const getTopLearningContext = () => {
      const topWindow = (unsafeWindow == null ? void 0 : unsafeWindow.top) || window.top;
      const topDocument = (topWindow == null ? void 0 : topWindow.document) || document;
      return { topWindow, topDocument };
    };
    const getChapterIdFromTeacherAjax = (element) => {
      var _a, _b;
      return ((_b = (_a = element == null ? void 0 : element.getAttribute("onclick")) == null ? void 0 : _a.match(/\('(.*)','(.*)','(.*)'\)/)) == null ? void 0 : _b[3]) || "";
    };
    const getChapterName = (chapterInfo) => {
      var _a, _b, _c, _d, _e, _f, _g;
      return ((_d = (_c = (_b = (_a = chapterInfo == null ? void 0 : chapterInfo.element) == null ? void 0 : _a.parentElement) == null ? void 0 : _b.querySelector(".posCatalog_name")) == null ? void 0 : _c.textContent) == null ? void 0 : _d.trim()) || ((_g = (_f = (_e = chapterInfo == null ? void 0 : chapterInfo.element) == null ? void 0 : _e.parentElement) == null ? void 0 : _f.textContent) == null ? void 0 : _g.trim()) || "未知章节";
    };
    const parseUnfinishCount = (container) => {
      const element = container == null ? void 0 : container.querySelector(".jobUnfinishCount");
      if (!element) return null;
      const count = Number.parseInt(String(element.value ?? "").trim(), 10);
      return Number.isFinite(count) ? count : null;
    };
    const resolveChapterFinished = (container) => {
      var _a, _b;
      if (!container) return null;
      if (container.querySelector(".icon_Completed")) return true;
      const count = parseUnfinishCount(container);
      if (count !== null) return count === 0;
      const pointsText = (_b = (_a = container.querySelector(".catalog_points_yi .orangeNew")) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim();
      return pointsText === "0" ? true : null;
    };
    const isChapterFinished = (chapter) => chapter.finished === true;
    const isChapterPending = (chapter) => chapter.finished === false;
    const isCurrentChapterFinishedByCatalog = () => {
      const { topDocument } = getTopLearningContext();
      const activeChapter = topDocument.querySelector(".posCatalog_active");
      if (!activeChapter) return false;
      return resolveChapterFinished(activeChapter) === true;
    };
    const isInFinalTab = () => {
      const { topDocument } = getTopLearningContext();
      const tabs = Array.from(topDocument.querySelectorAll("#prev_tab .prev_ul li"));
      if (tabs.length === 0) return true;
      return tabs[tabs.length - 1].classList.contains("active");
    };
    const isInFinalChapter = () => {
      const { topDocument } = getTopLearningContext();
      const chapterNodes = Array.from(
        topDocument.querySelectorAll(".posCatalog_select:not(.firstLayer)")
      );
      if (chapterNodes.length === 0) return false;
      return chapterNodes[chapterNodes.length - 1].classList.contains("posCatalog_active");
    };
    const hasLockedChapters = () => {
      const { topDocument } = getTopLearningContext();
      return topDocument.querySelectorAll(".catalog_points_sa, .catalog_points_er").length > 0;
    };
    const chapterEnterCounter = /* @__PURE__ */ new Map();
    const REPEAT_ENTER_MAX = 3;
    const isStuckOnSameChapter = () => {
      var _a;
      if (!hasLockedChapters()) return false;
      const { topDocument } = getTopLearningContext();
      const chapterId = (_a = topDocument.querySelector(".posCatalog_active")) == null ? void 0 : _a.getAttribute("id");
      if (!chapterId) return false;
      const count = (chapterEnterCounter.get(chapterId) || 0) + 1;
      if (count >= REPEAT_ENTER_MAX) {
        chapterEnterCounter.set(chapterId, 0);
        return true;
      }
      chapterEnterCounter.set(chapterId, count);
      return false;
    };
    const getChapterInfos = (topDocument) => {
      return Array.from(topDocument.querySelectorAll('[onclick^="getTeacherAjax"]')).map((element) => ({
        element,
        chapterId: getChapterIdFromTeacherAjax(element),
        finished: resolveChapterFinished(element.parentElement)
      })).filter((chapter) => chapter.chapterId);
    };
    const waitForChapterInfos = async (timeout = 10) => {
      const { topDocument } = getTopLearningContext();
      const deadline = Date.now() + timeout * 1e3;
      let lastCount = -1;
      while (Date.now() < deadline) {
        const chapters = getChapterInfos(topDocument);
        if (chapters.length > 0 && chapters.length === lastCount) {
          return { chapters, stable: true };
        }
        lastCount = chapters.length;
        await sleep(1);
      }
      return { chapters: getChapterInfos(topDocument), stable: false };
    };
    const findNextUnfinishedChapter = async () => {
      var _a;
      const { topDocument } = getTopLearningContext();
      const { chapters, stable } = await waitForChapterInfos();
      if (!chapters.length) return { hasCatalog: false, chapter: null, allFinished: false };
      const currentChapterId = ((_a = topDocument.querySelector("#curChapterId")) == null ? void 0 : _a.value) || "";
      const currentIndex = chapters.findIndex((chapter) => chapter.chapterId === currentChapterId);
      const orderedChapters = currentIndex < 0 ? chapters : chapters.slice(currentIndex + 1);
      return {
        hasCatalog: true,
        // 只跳向确定未完成的章节，状态读不到的章节不主动进入，避免逐个空跳。
        chapter: orderedChapters.find(isChapterPending) || null,
        // 未解锁章节不在统计范围内，此时「已解锁章节全部完成」不等于课程完成。
        allFinished: stable && !hasLockedChapters() && chapters.every(isChapterFinished),
        restFinished: stable && orderedChapters.every(isChapterFinished)
      };
    };
    const concludeCourse = (allFinished) => {
      if (allFinished) {
        log.insertLog("全部章节任务点已完成");
        reportCourseResult("done", "全部章节任务点已完成");
      } else if (!isAssistEnabled("video")) {
        log.insertLog(
          "后续章节已处理完。答题助手只处理章节测验，视频、文档等任务点需开启视频助手后完成",
          "warning",
          4
        );
        reportCourseResult("done", "章节测验已处理完（未开启视频助手）");
      } else if (hasLockedChapters()) {
        log.insertLog(
          "仍有未解锁的章节，请完成当前章节的任务点后继续",
          "warning",
          4
        );
        reportCourseResult("locked", "仍有未解锁的章节");
      } else {
        const reason = isInFinalChapter() ? "已到最后一章，但仍有章节未完成" : "后续章节均已完成，但前面仍有章节未完成";
        log.insertLog(`${reason}，请手动切换到未完成的章节`, "warning", 4);
        reportCourseResult("stuck", reason);
      }
    };
    let sequentialHintLogged = false;
    const jumpToChapter = async (chapterInfo) => {
      var _a, _b, _c;
      if (!chapterInfo) return false;
      const { topWindow, topDocument } = getTopLearningContext();
      const chapterId = chapterInfo.chapterId;
      const courseId = (_a = topDocument.querySelector("#curCourseId")) == null ? void 0 : _a.value;
      const classId = (_b = topDocument.querySelector("#curClazzId")) == null ? void 0 : _b.value;
      log.insertLog(`跳转到未完成章节：${getChapterName(chapterInfo)}`);
      ensurePlatformFunctions(topWindow);
      if ((topWindow == null ? void 0 : topWindow.getTeacherAjax) && courseId && classId && chapterId) {
        topWindow.getTeacherAjax(courseId, classId, chapterId);
      } else {
        chapterInfo.element.click();
      }
      await sleep(1);
      (_c = topDocument.querySelector(".posCatalog_active")) == null ? void 0 : _c.scrollIntoView({ behavior: "smooth", block: "center" });
      return true;
    };
    const changeToNextUnfinishedChapter = async () => {
      var _a;
      if (!((_a = setting.config.basicConfig.skipFinishedChapter) == null ? void 0 : _a.value)) return false;
      const { hasCatalog, chapter, allFinished, restFinished } = await findNextUnfinishedChapter();
      if (!hasCatalog) {
        log.insertLog("未读取到章节任务点数据，已改用普通章节切换", "warning");
        return false;
      }
      if (allFinished || !chapter && restFinished && !hasLockedChapters()) {
        concludeCourse(allFinished);
        return true;
      }
      if (!chapter) {
        if (!sequentialHintLogged) {
          sequentialHintLogged = true;
          log.insertLog(
            hasLockedChapters() ? "后续章节尚未解锁，按顺序推进中" : "后续没有可直接跳转的未完成章节，按顺序推进中"
          );
        }
        return false;
      }
      sequentialHintLogged = false;
      return jumpToChapter(chapter);
    };
    const jumpToFirstUnfinishedChapter = async () => {
      var _a, _b;
      if (!isAssistEnabled("video") || !setting.config.basicConfig.autoChangeChapter.value || !((_a = setting.config.basicConfig.skipFinishedChapter) == null ? void 0 : _a.value)) {
        return false;
      }
      const { topDocument } = getTopLearningContext();
      const { chapters } = await waitForChapterInfos();
      const firstChapter = chapters.find(isChapterPending);
      const currentChapterId = ((_b = topDocument.querySelector("#curChapterId")) == null ? void 0 : _b.value) || "";
      if (!firstChapter || firstChapter.chapterId === currentChapterId) return false;
      return jumpToChapter(firstChapter);
    };
    const changeToNextChapter = async (documentElement) => {
      var _a, _b;
      if (isInFinalTab() && isStuckOnSameChapter()) {
        log.insertLog(
          isAssistEnabled("video") ? "已多次重复进入当前章节，可能存在需要手动完成的章节测试，请手动完成后再继续。" : "已多次重复进入当前章节，后续章节可能需要先完成视频等任务点才能解锁，请开启视频助手后继续。",
          "warning",
          4
        );
        reportCourseResult("stuck", "多次重复进入同一章节，可能存在需要手动完成的任务点");
        return;
      }
      if (isInFinalTab() && isCurrentChapterFinishedByCatalog() && await changeToNextUnfinishedChapter()) {
        return;
      }
      if (isInFinalTab() && isInFinalChapter()) {
        const { hasCatalog, allFinished } = await findNextUnfinishedChapter();
        if (hasCatalog) {
          concludeCourse(allFinished);
          return;
        }
      }
      await sleep(setting.config.basicConfig.reqIntervalTime.value);
      if (!await saveUnsavedChapterNote()) {
        log.insertLog("章节笔记自动保存失败，请手动保存或清空笔记后继续", "warning", 4);
        reportCourseResult("stuck", "章节笔记未保存，无法切换章节");
        return;
      }
      const topWindow = (unsafeWindow == null ? void 0 : unsafeWindow.top) || window.top;
      const topDocument = (topWindow == null ? void 0 : topWindow.document) || document;
      ensurePlatformFunctions(topWindow);
      try {
        const curCourseId = topDocument.querySelector("#curCourseId");
        const curChapterId = topDocument.querySelector("#curChapterId");
        const curClazzId = topDocument.querySelector("#curClazzId");
        const taskTabs = topDocument.querySelectorAll("#prev_tab .prev_ul li");
        if (((_a = topWindow == null ? void 0 : topWindow.PCount) == null ? void 0 : _a.next) && (curCourseId == null ? void 0 : curCourseId.value) && (curChapterId == null ? void 0 : curChapterId.value) && (curClazzId == null ? void 0 : curClazzId.value)) {
          topWindow._preChapterId = curChapterId.value;
          (_b = topDocument.querySelector(".posCatalog_active")) == null ? void 0 : _b.scrollIntoView({ behavior: "smooth", block: "center" });
          await sleep(0.2);
          topWindow.PCount.next(
            taskTabs.length.toString(),
            curChapterId.value,
            curCourseId.value,
            curClazzId.value,
            "",
            true
          );
          await confirmUnfinishedTaskDialog();
          return;
        }
      } catch (error) {
        console.warn("PCount.next failed, fallback to nextChapter button.", error);
      }
      const isVisibleButton = (button) => button && button.style.display !== "none";
      const nextBtn = documentElement.querySelector("#prevNextFocusNext");
      const nextChapterBtn = topDocument.querySelector(
        ".jb_btn.jb_btn_92.fr.fs14.nextChapter"
      );
      const candidateNextBtn = [nextBtn, nextChapterBtn].find(isVisibleButton);
      if (candidateNextBtn) {
        candidateNextBtn.click();
        await confirmUnfinishedTaskDialog();
      } else {
        log.insertLog(`未找到下一章节按钮，请尝试手动切换`, "warning", 4);
        reportCourseResult("stuck", "未找到下一章节按钮");
      }
    };
    const watchedIframes = /* @__PURE__ */ new WeakSet();
    let currentWatchIframeTaskId = 0;
    const watchIframe = async (documentElement) => {
      var _a, _b, _c;
      const thisTaskId = ++currentWatchIframeTaskId;
      const isSuperseded = () => thisTaskId !== currentWatchIframeTaskId;
      const cardIframe = documentElement.querySelector("#iframe");
      const cardSrc = (cardIframe == null ? void 0 : cardIframe.src) || "";
      if (cardIframe && !await waitIframeLoad(cardIframe, { isCancelled: isSuperseded })) {
        return;
      }
      const isCardChanged = () => documentElement.querySelector("#iframe") !== cardIframe || ((cardIframe == null ? void 0 : cardIframe.src) || "") !== cardSrc;
      const allIframes = collectLoadedIframes(documentElement);
      const taskResults = [];
      const scannedIframes = new Set(allIframes);
      try {
        for (const iframe of allIframes) {
          const result = await processIframe(iframe).catch((error) => {
            console.warn("[cx] 任务点处理异常。", error);
            log.insertLog("当前任务点处理异常", "warning");
            return TASK_RESULT.unconfirmed;
          });
          taskResults.push(result);
        }
      } catch (error) {
        console.warn("[cx] 任务链异常终止。", error);
        log.insertLog("任务链处理异常，请尝试刷新页面", "warning", 4);
        return;
      }
      const chapterName = ((_a = documentElement.querySelector(
        ".posCatalog_select.posCatalog_active>.posCatalog_name"
      )) == null ? void 0 : _a.innerText) || "未知章节";
      const currentTaskName = ((_b = document.querySelector(".prev_ul > li.active .spanText")) == null ? void 0 : _b.textContent.trim()) || "";
      if (thisTaskId !== currentWatchIframeTaskId) return;
      if (!isAnyAssistEnabled()) {
        log.insertLog(
          "视频助手和答题助手均未开启，已暂停章节任务，开启任一助手后自动继续",
          "warning",
          4
        );
        return;
      }
      if (taskResults.includes(TASK_RESULT.stopped)) {
        log.insertLog("当前任务点已暂停，开启对应助手后将自动继续", "warning");
        return;
      }
      if (taskResults.includes(TASK_RESULT.unconfirmed)) {
        log.insertLog(
          `任务点 ${chapterName}-${currentTaskName} 未确认完成，已停止自动跳转，请手动确认后继续`,
          "warning",
          4
        );
        reportCourseResult("stuck", `任务点 ${chapterName}-${currentTaskName} 未确认完成`);
        return;
      }
      if (isCardChanged()) return;
      if (hasUnscannedTaskIframes(documentElement, scannedIframes)) {
        log.insertLog("检测到新加载的任务点，重新检查当前章节");
        watchIframe(documentElement);
        return;
      }
      reportCourseProgress();
      const exhaustedContainers = new Set(
        allIframes.filter((_, index) => taskResults[index] === TASK_RESULT.exhausted).map((iframe) => iframe.parentElement)
      );
      const hasUnsupportedJobs = Array.from(
        ((_c = cardIframe == null ? void 0 : cardIframe.contentDocument) == null ? void 0 : _c.querySelectorAll(".ans-job-icon")) || []
      ).some(
        (icon) => {
          var _a2;
          return !((_a2 = icon.parentElement) == null ? void 0 : _a2.classList.contains("ans-job-finished")) && !exhaustedContainers.has(icon.parentElement);
        }
      );
      const skippedReasons = [
        exhaustedContainers.size > 0 && "有音视频重播后仍未完成",
        hasUnsupportedJobs && "含暂不支持自动完成的任务点"
      ].filter(Boolean);
      log.insertLog(
        skippedReasons.length ? `任务点 ${chapterName}-${currentTaskName} ${skippedReasons.join("，")}，已跳过，即将跳转` : `任务点 ${chapterName}-${currentTaskName} 已完成，即将跳转`
      );
      if (setting.config.basicConfig.autoChangeChapter.value) {
        await changeToNextChapter(documentElement);
      } else {
        log.insertLog(
          `自动切换章节未开启，前往<span class='module'>设置</span>模块中更改`,
          "warning",
          4
        );
      }
    };
    const logDocumentDiagnostics = (iframeWindow) => {
      var _a;
      try {
        const moduleDocument = iframeWindow.document;
        console.info("[cx] 文档模块结构未识别", {
          url: (_a = iframeWindow.location) == null ? void 0 : _a.href,
          innerIframes: Array.from(moduleDocument.querySelectorAll("iframe")).map(
            (element) => element.src
          ),
          scrollable: Array.from(moduleDocument.querySelectorAll("*")).filter((element) => element.scrollHeight > element.clientHeight + 5).slice(0, 10).map((element) => `${element.tagName}#${element.id}.${element.className}`),
          windowFunctions: Object.keys(iframeWindow).filter(
            (key) => typeof iframeWindow[key] === "function"
          )
        });
      } catch (error) {
        console.warn("[cx] 收集文档模块结构失败。", error);
      }
    };
    const readSlides = async (iframeWindow) => {
      const moduleDocument = iframeWindow.document;
      moduleDocument.querySelectorAll("audio").forEach((audio) => {
        audio.muted = true;
        audio.addEventListener("play", () => {
          audio.muted = true;
        });
      });
      if (typeof iframeWindow.swiperNext !== "function") {
        return false;
      }
      const slideCount = moduleDocument.querySelectorAll(
        ".swiper-container .swiper-slide"
      ).length;
      for (let index = 0; index < slideCount; index += 1) {
        iframeWindow.swiperNext();
        await sleep(1);
      }
      return true;
    };
    const runDocumentTask = async (iframeWindow) => {
      const moduleDocument = iframeWindow.document;
      const hasFinishEntry = typeof iframeWindow.finishJob === "function";
      const isImageViewer = Boolean(moduleDocument.querySelector("#img.imglook"));
      const hasSlides = Boolean(moduleDocument.querySelector(".swiper-container"));
      if (hasFinishEntry && (isImageViewer || !hasSlides)) {
        iframeWindow.finishJob();
        return true;
      }
      if (hasSlides) {
        return readSlides(iframeWindow);
      }
      return false;
    };
    const processDocument = async (iframeWindow, iframe) => {
      log.insertLog("发现一个文档任务点，正在处理...");
      const reporter = watchJobReport(iframeWindow);
      try {
        const started = await runDocumentTask(iframeWindow);
        if (!started) {
          logDocumentDiagnostics(iframeWindow);
          log.insertLog(
            "该文档任务点缺少可用的完成入口，请手动完成后继续",
            "warning",
            4
          );
          return TASK_RESULT.unconfirmed;
        }
        const confirmed = await confirmJobFinished(iframe, reporter.result);
        if (!confirmed) {
          log.insertLog("文档任务点未确认完成，请手动确认", "warning", 4);
          return TASK_RESULT.unconfirmed;
        }
        log.insertLog("文档任务点已完成");
        return TASK_RESULT.finished;
      } finally {
        reporter.restore();
      }
    };
    const getBookRequiredSeconds = (iframeWindow) => {
      var _a;
      const readerSrc = ((_a = iframeWindow.document.querySelector('iframe[name="bookifame"]')) == null ? void 0 : _a.getAttribute("src")) || "";
      if (!readerSrc.includes("timing")) return 0;
      try {
        const timing = new URL(readerSrc, iframeWindow.location.href).searchParams.get(
          "timing"
        );
        const seconds = Number.parseInt(timing || "0", 10);
        return Number.isFinite(seconds) && seconds > 0 ? seconds : 0;
      } catch (error) {
        console.warn("[cx] 解析阅读时长失败。", error);
        return 0;
      }
    };
    const keepReading = async (requiredSeconds, iframe, reportResult) => {
      for (let round = 1; round <= BOOK_READ_MAX_ROUNDS; round += 1) {
        const confirmed = await confirmJobFinished(
          iframe,
          reportResult,
          requiredSeconds + BOOK_READ_EXTRA_SECONDS
        );
        if (confirmed) return true;
        if (round < BOOK_READ_MAX_ROUNDS) {
          log.insertLog(`阅读时长尚未达标，继续保持第 ${round + 1} 轮阅读`);
        }
      }
      return false;
    };
    const processBook = async (iframeWindow, iframe) => {
      const requiredSeconds = getBookRequiredSeconds(iframeWindow);
      const reporter = watchJobReport(iframeWindow);
      try {
        if (requiredSeconds > 0) {
          log.insertLog(
            `发现一个计时阅读任务点，需保持约 ${requiredSeconds} 秒，请勿切换页面`
          );
          if (await keepReading(requiredSeconds, iframe, reporter.result)) {
            log.insertLog("计时阅读任务点已完成");
            return TASK_RESULT.finished;
          }
          log.insertLog("计时阅读任务点未确认完成，请手动确认", "warning", 4);
          return TASK_RESULT.unconfirmed;
        }
        log.insertLog("发现一个电子书任务点，正在处理...");
        const topWindow = (unsafeWindow == null ? void 0 : unsafeWindow.top) || window.top;
        if (typeof (topWindow == null ? void 0 : topWindow.onchangepage) !== "function" || typeof iframeWindow.getFrameAttr !== "function") {
          log.insertLog(
            "该电子书任务点缺少可用的翻页入口，请手动完成后继续",
            "warning",
            4
          );
          return TASK_RESULT.unconfirmed;
        }
        topWindow.onchangepage(iframeWindow.getFrameAttr("end"));
        if (await confirmJobFinished(iframe, reporter.result)) {
          log.insertLog("电子书任务点已完成");
          return TASK_RESULT.finished;
        }
        log.insertLog("电子书任务点未确认完成，请手动确认", "warning", 4);
        return TASK_RESULT.unconfirmed;
      } finally {
        reporter.restore();
      }
    };
    const setupVideoQuizHandler = (iframeDocument) => {
      const intervalId = setInterval(() => {
        const quizContainer = iframeDocument.querySelector(".ans-timelineobjects");
        if (!quizContainer || quizContainer.offsetParent === null) return;
        const submitBtn = iframeDocument.querySelector("#videoquiz-submit");
        if (!submitBtn || submitBtn.style.display === "none" || submitBtn.offsetParent === null) return;
        quizContainer.style.display = "none";
        const quizBg = iframeDocument.querySelector(".ans-timelineobjectsbg");
        if (quizBg) quizBg.style.display = "none";
        log.insertLog("检测到视频弹题，已跳过。");
        const video = iframeDocument.querySelector("video");
        if (video) video.play();
      }, 2e3);
      return intervalId;
    };
    const isVideoPlaybackRateDisabled = (iframeDocument) => {
      const menuItems = iframeDocument.querySelectorAll(
        ".vjs-playback-rate .vjs-menu-content .vjs-menu-item"
      );
      return menuItems.length === 0;
    };
    const processMedia = async (mediaType, iframeDocument, iframe) => {
      const mediaLabel = MEDIA_LABELS[mediaType] || mediaType;
      return new Promise((resolve) => {
        const forcePlayrate = isForcePlaybackRateEnabled(setting);
        const userRate = getPlaybackRate(setting, 2);
        const isRateDisabled = mediaType === "video" && isVideoPlaybackRateDisabled(iframeDocument);
        const finalRate = isRateDisabled && !forcePlayrate ? 1 : userRate;
        let isExecuted = false;
        let isSpeedRestored = false;
        let hasPlaybackEnded = false;
        let isResolved = false;
        let observer = null;
        let quizHandlerId = null;
        let watchdogId = null;
        let isResuming = false;
        let pausedChecks = 0;
        let replayCount = 0;
        let activeMedia = null;
        let cleanupMedia = null;
        log.insertLog(`发现一个${mediaLabel}，开始播放，倍速 ${finalRate}x`);
        if (isRateDisabled && !forcePlayrate && userRate > 1) {
          log.insertLog(
            "视频禁止倍速，已临时调整为1倍速，强制倍速会导致任务点无法完成。"
          );
        }
        const intervalId = setInterval(async () => {
          const mediaElement = iframeDocument.documentElement.querySelector(mediaType);
          if (mediaElement && !isExecuted) {
            isExecuted = true;
            clearInterval(intervalId);
            await waitForCxFaceRecognition({
              log,
              setting,
              messageStore,
              extraDocuments: [iframeDocument]
            });
            if (isResolved) return;
            activeMedia = mediaElement;
            mediaElement.muted = true;
            if (mediaType === "video") {
              quizHandlerId = setupVideoQuizHandler(iframeDocument);
            }
            const applyPlaybackRate = (rate) => {
              delete mediaElement.playbackRate;
              hookVedio(mediaElement, rate);
            };
            const tryPlay = () => {
              var _a, _b;
              mediaElement.muted = true;
              (_b = (_a = mediaElement.play()) == null ? void 0 : _a.catch) == null ? void 0 : _b.call(_a, (error) => {
                console.warn("[cx] 起播失败，稍后重试。", error);
              });
            };
            const resumePlayback = async () => {
              if (hasPlaybackEnded || isResolved || isResuming) return;
              isResuming = true;
              try {
                await waitForCxFaceRecognition({
                  log,
                  setting,
                  messageStore,
                  extraDocuments: [iframeDocument]
                });
                await sleep(1);
                if (hasPlaybackEnded || isResolved) return;
                tryPlay();
              } finally {
                isResuming = false;
              }
            };
            const playingHandler = () => {
              pausedChecks = 0;
              applyPlaybackRate(isSpeedRestored ? 1 : finalRate);
            };
            mediaElement.addEventListener("playing", playingHandler);
            mediaElement.addEventListener("pause", resumePlayback);
            watchdogId = setInterval(() => {
              if (!mediaElement.paused || hasPlaybackEnded || isResolved) return;
              pausedChecks += 1;
              if (pausedChecks === PLAY_FAIL_HINT_THRESHOLD) {
                log.insertLog(
                  `${mediaLabel}尚未开始播放，可能是资源加载缓慢，仍在重试中`,
                  "warning",
                  4
                );
              }
              resumePlayback();
            }, PLAYBACK_WATCHDOG_INTERVAL * 1e3);
            const timeUpdateHandler = () => {
              if (!isSpeedRestored && mediaElement.duration - mediaElement.currentTime < 10) {
                isSpeedRestored = true;
                applyPlaybackRate(1);
              }
            };
            if (finalRate > 1) {
              mediaElement.addEventListener("timeupdate", timeUpdateHandler);
            }
            const cleanup = () => {
              mediaElement.removeEventListener("playing", playingHandler);
              mediaElement.removeEventListener("pause", resumePlayback);
              mediaElement.removeEventListener("timeupdate", timeUpdateHandler);
              mediaElement.removeEventListener("ended", endedHandler);
              if (quizHandlerId) {
                clearInterval(quizHandlerId);
                quizHandlerId = null;
              }
              if (watchdogId) {
                clearInterval(watchdogId);
                watchdogId = null;
              }
              if (observer) {
                observer.disconnect();
                observer = null;
              }
            };
            cleanupMedia = cleanup;
            const finishTask = (result = TASK_RESULT.finished) => {
              if (isResolved) return;
              isResolved = true;
              activeMediaStops.delete(stopByAssist);
              cleanup();
              resolve(result);
            };
            const endedHandler = async () => {
              hasPlaybackEnded = true;
              if (isResolved || !(iframe == null ? void 0 : iframe.parentElement)) return;
              const confirmed = await waitJobIconFinished(iframe, MEDIA_ENDED_CONFIRM_TIMEOUT);
              if (confirmed || isResolved) return;
              if (replayCount >= MEDIA_MAX_REPLAY_TIMES) {
                log.insertLog(
                  `${mediaLabel}已重新播放 ${replayCount} 次，任务点仍未完成，请手动处理${finalRate > 1 ? "或调整倍速" : ""}`,
                  "warning",
                  4
                );
                finishTask(TASK_RESULT.exhausted);
                return;
              }
              replayCount += 1;
              log.insertLog(
                `${mediaLabel}已播放完毕但任务点未完成，第 ${replayCount} 次重新播放`,
                "warning"
              );
              isSpeedRestored = false;
              hasPlaybackEnded = false;
              pausedChecks = 0;
              mediaElement.currentTime = 0;
              tryPlay();
            };
            mediaElement.addEventListener("ended", endedHandler);
            if (iframe && iframe.parentElement) {
              observer = new MutationObserver(() => {
                const parentElement = iframe.parentElement;
                if (parentElement.classList.contains("ans-job-finished")) {
                  log.insertLog(`${mediaLabel}任务点已完成，停止播放`);
                  mediaElement.pause();
                  finishTask();
                }
              });
              observer.observe(iframe.parentElement, {
                attributes: true,
                attributeFilter: ["class"],
                subtree: true
              });
              if (iframe.parentElement.classList.contains("ans-job-finished")) {
                log.insertLog(`${mediaLabel}任务点已完成，停止播放`);
                mediaElement.pause();
                finishTask();
              }
            }
            if (!isResolved) {
              if (mediaElement.paused) tryPlay();
              else playingHandler();
            }
          }
        }, 2500);
        const stopByAssist = () => {
          clearInterval(intervalId);
          activeMediaStops.delete(stopByAssist);
          if (isResolved) return;
          isResolved = true;
          cleanupMedia == null ? void 0 : cleanupMedia();
          activeMedia == null ? void 0 : activeMedia.pause();
          log.insertLog(`视频助手已关闭，已暂停当前${mediaLabel}`, "warning");
          resolve(TASK_RESULT.stopped);
        };
        activeMediaStops.add(stopByAssist);
      });
    };
    const activeMediaStops = /* @__PURE__ */ new Set();
    const stopActiveMedia = () => {
      Array.from(activeMediaStops).forEach((stop) => stop());
    };
    const rescanCurrentChapter = (kind) => {
      log.insertLog(`${ASSIST_MODE_LABELS[kind]}已开启，重新检查当前章节任务点`);
      watchIframe(document.documentElement);
    };
    const setupAssistModeWatcher = () => {
      watchAssistMode("video", (enabled) => {
        if (enabled) {
          rescanCurrentChapter("video");
          return;
        }
        stopActiveMedia();
      });
      watchAssistMode("answer", (enabled) => {
        if (enabled) {
          rescanCurrentChapter("answer");
          return;
        }
        log.insertLog("答题助手已关闭，章节测验将不再自动作答", "warning");
      });
    };
    const inFlightTasks = /* @__PURE__ */ new WeakMap();
    const skipLoggedIframes = /* @__PURE__ */ new WeakMap();
    const processIframe = (iframe) => {
      const cached = inFlightTasks.get(iframe);
      if (cached && cached.src === iframe.src && iframe.isConnected) {
        return cached.task;
      }
      const task = runIframeTask(iframe).finally(() => {
        var _a;
        if (((_a = inFlightTasks.get(iframe)) == null ? void 0 : _a.task) === task) {
          inFlightTasks.delete(iframe);
        }
      });
      inFlightTasks.set(iframe, { src: iframe.src, task });
      return task;
    };
    const runIframeTask = async (iframe) => {
      var _a, _b;
      const iframeSrc = iframe.src;
      if (!iframe.contentDocument || !iframe.contentWindow) return TASK_RESULT.skipped;
      if (iframeSrc.includes("javascript:")) return TASK_RESULT.skipped;
      if (!await waitIframeLoad(iframe, { timeout: IFRAME_LOAD_TIMEOUT })) {
        if (!iframe.isConnected || !getTaskAssistKind(iframeSrc)) return TASK_RESULT.skipped;
        log.insertLog("任务点页面加载超时，已停止自动跳转，请刷新页面后重试", "warning", 4);
        return TASK_RESULT.unconfirmed;
      }
      const iframeDocument = iframe.contentDocument;
      const iframeWindow = iframe.contentWindow;
      if (!iframeDocument || !iframeWindow) return TASK_RESULT.skipped;
      const parentClass = ((_a = iframe.parentElement) == null ? void 0 : _a.className) || "";
      if (parentClass.includes("ans-job-finished")) ;
      else {
        const ansJobIcon = (_b = iframe.parentElement) == null ? void 0 : _b.querySelector(".ans-job-icon");
        const assistKind = getTaskAssistKind(iframeSrc);
        if (assistKind && !isAssistEnabled(assistKind)) {
          const isTask = assistKind === "answer" ? iframeSrc.includes("api/work") : ansJobIcon;
          if (isTask && skipLoggedIframes.get(iframe) !== iframeSrc) {
            skipLoggedIframes.set(iframe, iframeSrc);
            log.insertLog(`${ASSIST_MODE_LABELS[assistKind]}未开启，已跳过当前任务点`);
          }
          return TASK_RESULT.skipped;
        }
        if (iframeSrc.includes("api/work")) {
          selectTextSearchLogic(iframeDocument, iframeWindow);
          await processWork(iframe, iframeDocument, iframeWindow);
          return TASK_RESULT.finished;
        }
        if (ansJobIcon) {
          if (iframeSrc.includes("video")) {
            return processMedia("video", iframeDocument, iframe);
          } else if (iframeSrc.includes("audio")) {
            return processMedia("audio", iframeDocument, iframe);
          } else if (["ppt", "doc", "pptx", "docx", "pdf"].some(
            (type) => iframeSrc.includes("modules/" + type)
          )) {
            return processDocument(iframeWindow, iframe);
          } else if (["innerbook"].some((type) => iframeSrc.includes("modules/" + type))) {
            return processBook(iframeWindow, iframe);
          }
        }
      }
      return TASK_RESULT.skipped;
    };
    init();
    setupFaceRecognitionWatcher();
    setupVisibilityWatcher();
    setupAssistModeWatcher();
    processIframeTask();
    setupInterceptor();
  };
  const cxHomeworkLogic = async () => {
    const log = useLogStore();
    const questionStore = useQuestionStore();
    const setting = useSettingStore();
    log.insertLog(`进入新版作业页面，开始准备答题..`);
    if (!setting.config.basicConfig.autoAnswer.value) {
      log.insertLog(
        `自动答题已关闭，请前往<span class='module'>设置</span>模块中更改`
      );
      return;
    }
    questionStore.accuracy = -1;
    const accuracy = await new QuestionHandler$1("zy").init();
    questionStore.accuracy = accuracy;
    log.insertLog(
      `答题完毕,正确率为${accuracy}%,详情请前往<span class='module'>答题</span>模块查看..`
    );
  };
  const STORAGE_KEY$1 = "cxSingleExamHistory";
  const isRecord$3 = (value) => typeof value === "object" && value !== null;
  const isQuestionAnswer = (value) => isRecord$3(value) && typeof value.code === "number" && Array.isArray(value.answer) && value.answer.every((item) => typeof item === "string") && (value.manualHint === void 0 || typeof value.manualHint === "string");
  const isExamQuestionRecord = (value) => isRecord$3(value) && typeof value.questionId === "string" && typeof value.type === "string" && typeof value.title === "string" && isQuestionAnswer(value.answer);
  const readQuestionId = (element, title) => {
    if (!(element instanceof Element)) return title;
    const idInput = element.querySelector('input[name="questionId"]');
    if (idInput == null ? void 0 : idInput.value) return idInput.value;
    const typeInput = [...element.querySelectorAll('input[name^="type"]')].find(
      (input) => /^type\d+$/.test(input.name)
    );
    return typeInput ? typeInput.name.slice("type".length) : title;
  };
  const getExamKey = () => {
    const relationInput = document.querySelector("#testUserRelationId");
    if (relationInput == null ? void 0 : relationInput.value) return relationInput.value;
    return new URLSearchParams(location.search).get("id") || "";
  };
  const getPageQuestionIds = () => [...document.querySelectorAll(".questionLi")].map((element) => readQuestionId(element, "")).filter(Boolean);
  const toExamQuestionRecords = (questions) => {
    if (!Array.isArray(questions)) return [];
    return questions.flatMap((question) => {
      if (!isRecord$3(question)) return [];
      const { type, title, answer, element, questionId } = question;
      if (typeof type !== "string" || typeof title !== "string" || !isQuestionAnswer(answer)) return [];
      const id = typeof questionId === "string" ? questionId : readQuestionId(element, title);
      return [{ questionId: id, type, title, answer }];
    });
  };
  const readTab$1 = () => new Promise((resolve) => {
    _GM_getTab((tab) => resolve(isRecord$3(tab) ? tab : {}));
  });
  const readExamSession = async (examKey) => {
    const raw = (await readTab$1())[STORAGE_KEY$1];
    if (!isRecord$3(raw) || raw.examKey !== examKey || !Array.isArray(raw.records)) return null;
    return { records: raw.records.filter(isExamQuestionRecord), finished: raw.finished === true };
  };
  const saveExamSession = async (examKey, session2) => {
    const stored = { examKey, ...session2 };
    _GM_saveTab({ ...await readTab$1(), [STORAGE_KEY$1]: stored });
  };
  const mergeExamHistory = async (examKey, current) => {
    const session2 = await readExamSession(examKey) || { records: [], finished: false };
    const records = session2.records;
    current.forEach((record) => {
      const index = records.findIndex((item) => item.questionId === record.questionId);
      if (index >= 0) records[index] = record;
      else records.push(record);
    });
    await saveExamSession(examKey, { records, finished: session2.finished });
    return records;
  };
  const getExamAccuracy = (records) => {
    if (!records.length) return "0";
    const correct = records.filter(({ answer }) => answer.code === 1 || answer.code === 2).length;
    return (correct / records.length * 100).toFixed(1);
  };
  const isPreviewDisabled = () => {
    var _a;
    const markText = ((_a = document.querySelector(".mark_info")) == null ? void 0 : _a.textContent) || "";
    return markText.includes("不允许整卷预览") || markText.includes("只能顺序作答");
  };
  const isVisible$3 = (element) => {
    if (!(element instanceof HTMLElement)) return false;
    const style = window.getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0;
  };
  const getVisibleElement = (selector) => [...document.querySelectorAll(selector)].find(isVisible$3);
  const getNextQuestionBtn = () => getVisibleElement('[onclick="getTheNextQuestion(1)"]');
  const isSubmitLink = (link) => link.classList.contains("completeBtn") || /submit/i.test(link.getAttribute("onclick") || "") || (link.textContent || "").includes("提交");
  const getPreviewBtn = () => {
    const links = [...document.querySelectorAll("div.sub-button a")].filter(
      (link) => link instanceof HTMLElement && !isSubmitLink(link)
    );
    return links.find((link) => (link.textContent || "").includes("预览")) || links[0];
  };
  const getPageTopreview = () => {
    const pageWindow = _unsafeWindow;
    const { topreview } = pageWindow;
    if (typeof topreview !== "function") return null;
    return () => {
      topreview.call(pageWindow);
    };
  };
  const notifyExamFinished = (log) => {
    log.insertLog("考试题目已全部作答完成，请检查答案后手动交卷", "success", 4);
  };
  const answerCurrentExamPage = async () => {
    var _a;
    const handler = new QuestionHandler$1("ks");
    const examKey = getExamKey();
    if (!examKey) {
      await handler.init();
      return;
    }
    const questionStore = useQuestionStore();
    const pageQuestionIds = getPageQuestionIds();
    const history = (((_a = await readExamSession(examKey)) == null ? void 0 : _a.records) || []).filter(
      (record) => !pageQuestionIds.includes(record.questionId)
    );
    questionStore.questionList = history;
    questionStore.currentQuestionIndex = history.length;
    handler.history = history;
    await handler.init();
    const records = await mergeExamHistory(examKey, toExamQuestionRecords(questionStore.questionList));
    questionStore.questionList = records;
    questionStore.currentQuestionIndex = records.length;
    questionStore.accuracy = getExamAccuracy(records);
  };
  const isSequentialOnly = () => {
    var _a;
    return (((_a = document.querySelector(".mark_info")) == null ? void 0 : _a.textContent) || "").includes("只能顺序作答");
  };
  const isOnFirstQuestion = () => {
    var _a;
    const start2 = (_a = document.querySelector("#start")) == null ? void 0 : _a.value;
    return !start2 || start2 === "0";
  };
  const getFirstQuestionLink = () => {
    const link = document.querySelector(".topicNumber_list li[onclick*='getTheQuestionByStart']");
    return link instanceof HTMLElement ? link : null;
  };
  const showExamSession = (session2) => {
    const questionStore = useQuestionStore();
    questionStore.questionList = session2.records;
    questionStore.currentQuestionIndex = session2.records.length;
    questionStore.accuracy = getExamAccuracy(session2.records);
  };
  const jumpToFirstQuestion = async (log) => {
    const firstLink = getFirstQuestionLink();
    if (isOnFirstQuestion() || isSequentialOnly() || !firstLink) return;
    log.insertLog("将从第一题开始作答，正在跳转..");
    firstLink.click();
    await sleep(5);
    log.insertLog("未能跳转到第一题，从当前题继续作答", "warning", 4);
  };
  const runSingleQuestionExamLogic = async (log, setting) => {
    var _a;
    const examKey = getExamKey();
    const session2 = examKey ? await readExamSession(examKey) : null;
    if (session2 == null ? void 0 : session2.finished) {
      showExamSession(session2);
      log.insertLog(
        "当前标签页已答完本场考试的全部题目，翻看题目时不再重新作答。如需重新作答，请关闭标签页后重新进入考试",
        "warning",
        4
      );
      return;
    }
    const autoNext = setting.config.examConfig.autoNextQuestion.value;
    if (examKey && !session2) {
      await saveExamSession(examKey, { records: [], finished: false });
      if (autoNext) await jumpToFirstQuestion(log);
    }
    if (!autoNext) {
      log.insertLog(
        "自动切换下一题已关闭，只作答当前题目，请手动切换题目，可前往<span class='module'>设置</span>模块中更改",
        "warning",
        4
      );
      if (isAssistEnabled("answer")) await answerCurrentExamPage();
      return;
    }
    log.insertLog(
      "当前考试不允许整卷预览，将按单题页面顺序处理，请勿手动切换题目",
      "warning",
      4
    );
    let reachedLastQuestion = false;
    while (isAssistEnabled("answer")) {
      await answerCurrentExamPage();
      const nextBtn = getNextQuestionBtn();
      if (!nextBtn) {
        reachedLastQuestion = true;
        break;
      }
      nextBtn.click();
      log.insertLog("已切换到下一题，继续处理..");
      await sleep(1);
    }
    if (!reachedLastQuestion) return;
    if (examKey) {
      const records = ((_a = await readExamSession(examKey)) == null ? void 0 : _a.records) || [];
      await saveExamSession(examKey, { records, finished: true });
    }
    notifyExamFinished(log);
  };
  const enterCxExamPreviewLogic = async () => {
    const log = useLogStore();
    const setting = useSettingStore();
    if (!setting.config.basicConfig.autoAnswer.value) {
      log.insertLog(
        `自动答题已关闭，请前往<span class='module'>设置</span>模块中更改`
      );
      return;
    }
    if (isPreviewDisabled()) {
      await runSingleQuestionExamLogic(log, setting);
      return;
    }
    log.insertLog("进入考试开始页，正在切换到整卷预览..");
    for (let i = 0; i < 10; i++) {
      const topreview = getPageTopreview();
      if (topreview) {
        topreview();
        log.insertLog("已切换整卷预览，正在进入答题页面..");
        return;
      }
      const previewBtn = getPreviewBtn();
      if (previewBtn) {
        previewBtn.click();
        log.insertLog("已点击整卷预览，正在进入答题页面..");
        return;
      }
      await sleep(0.5);
    }
    if (getNextQuestionBtn()) {
      await runSingleQuestionExamLogic(log, setting);
      return;
    }
    log.insertLog("未找到整卷预览按钮，请手动点击", "warning", 4);
  };
  const cxExamLogic = async () => {
    const log = useLogStore();
    const setting = useSettingStore();
    log.insertLog(`进入新版考试页面，开始准备答题..`);
    if (!setting.config.basicConfig.autoAnswer.value) {
      log.insertLog(
        `自动答题已关闭，请前往<span class='module'>设置</span>模块中更改`
      );
      return;
    }
    await new QuestionHandler$1("ks").init();
    if (isAssistEnabled("answer")) notifyExamFinished(log);
  };
  const PRACTICE_PAGE_KEYWORD = "/page/quiz/stu/answerQuestion2";
  const QUESTION_LIST_SELECTOR = ".left-question-list";
  const waitForQuestionList = async (timeoutSeconds = 15) => {
    for (let i = 0; i < timeoutSeconds * 2; i++) {
      if (document.querySelector(QUESTION_LIST_SELECTOR)) return true;
      await sleep(0.5);
    }
    return false;
  };
  const normalizeIframeUrl = (iframeSrc) => {
    try {
      return new URL(iframeSrc, window.location.href).href;
    } catch (error) {
      return iframeSrc;
    }
  };
  const findPracticeIframeUrl = () => [...document.querySelectorAll("iframe")].map((iframe) => iframe.getAttribute("src") || iframe.src || "").filter((src) => src.includes(PRACTICE_PAGE_KEYWORD)).map(normalizeIframeUrl)[0];
  const cxPracticeLogic = async () => {
    const log = useLogStore();
    const setting = useSettingStore();
    const questionStore = useQuestionStore();
    log.insertLog("进入随堂练习页面，开始准备答题..");
    if (!setting.config.basicConfig.autoAnswer.value) {
      log.insertLog(
        `自动答题已关闭，请前往<span class='module'>设置</span>模块中更改`
      );
      return;
    }
    if (!await waitForQuestionList()) {
      log.insertLog("未检测到随堂练习题目列表，请刷新页面后重试", "warning", 4);
      return;
    }
    await sleep(1);
    questionStore.accuracy = -1;
    const accuracy = await new QuestionHandler$1("lx").init();
    questionStore.accuracy = accuracy;
    log.insertLog(
      `随堂练习答题完毕,正确率为${accuracy}%,请自行检查后再提交，详情请前往<span class='module'>答题</span>模块查看..`
    );
  };
  const cxPracticeIframeWatcher = () => {
    const log = useLogStore();
    setInterval(() => {
      const practiceUrl = findPracticeIframeUrl();
      if (!practiceUrl) return;
      const storageKey = `abc-opened-practice-iframe:${practiceUrl}`;
      if (sessionStorage.getItem(storageKey)) return;
      sessionStorage.setItem(storageKey, "1");
      window.open(practiceUrl, "_blank");
      log.insertLog("检测到随堂练习已嵌入 iframe，已尝试在新窗口打开..");
    }, 1e3);
  };
  const cxRoutes = {
    match: [
      { keyword: "/base", tab: "0" },
      { keyword: "/space/index", tab: "0" },
      // 积分课程
      { keyword: "/plaza/?courseId", tab: "0" },
      { keyword: "mycourse/stu?courseid", tab: "0", logic: cxPracticeIframeWatcher },
      { keyword: "/mycourse/studentstudy", tab: "1", logic: cxChapterLogic },
      { keyword: "/mooc2/work/dowork", tab: "1", logic: cxHomeworkLogic, assist: "answer" },
      { keyword: "/examcode/examnotes", tab: "0", log: "等待用户进入答题页面中.." },
      { keyword: "exam-ans/exam/test/reVersionTestStartNew", tab: "1", logic: enterCxExamPreviewLogic, assist: "answer" },
      { keyword: "mooc-ans/exam/test/reVersionTestStartNew", tab: "1", logic: enterCxExamPreviewLogic, assist: "answer" },
      { keyword: "/exam/test/reVersionTestStartNew", tab: "1", logic: enterCxExamPreviewLogic, assist: "answer" },
      { keyword: "/mooc2/exam/preview", tab: "1", logic: cxExamLogic, assist: "answer" },
      { keyword: "exam/preview", tab: "1", logic: cxExamLogic, assist: "answer" },
      // 任务列表 / 随堂练习
      { keyword: "/page/quiz/stu/answerQuestion2", tab: "1", logic: cxPracticeLogic, assist: "answer" },
      { keyword: "/page/active/stuActiveList", tab: "0", logic: cxPracticeIframeWatcher }
    ],
    defaultRoute: {
      show: true,
      tab: "0"
    }
  };
  class QuestionHandler2 extends BasicQuestionHandler {
    constructor(type, iframe) {
      super();
      __publicField(this, "type");
      __publicField(this, "AI_ALLOW_QUESTION_TYPE", ["单选题", "多选题", "判断题"]);
      __publicField(this, "init", async () => {
        var _that = this;
        this.questions = [];
        this.parseHtml();
        if (this.questions.length) {
          this.log.insertLog(
            `成功解析到${this.questions.length}个题目，开始答题..`
          );
          setTimeout(() => {
            _that.setting.tabIndex = "2";
          }, 1e3);
          const { answerMode } = this.setting.config.basicConfig;
          const mode = answerMode.value;
          for (const [index, question] of this.questions.entries()) {
            this.questionStore.currentQuestionIndex = index;
            let fillFailed = false;
            let handled = false;
            if (mode !== "ai") {
              const answerData = await getAccurateAnswer(question);
              const bankAccepted = answerData.code === 1 && (["判断题"].includes(question.type) || !["单选题", "多选题"].includes(question.type) || this.validateChoiceAnswer(question, answerData.data.answer));
              if (bankAccepted) {
                question.answer = {
                  code: 1,
                  answer: answerData.data.answer
                };
                this.setting.userInfo.remainCount = answerData.data.remainCount;
                saveAnswerRecord({
                  question,
                  answer: answerData.data.answer,
                  source: "accurate"
                });
                const errorStatus = !await this.fillQuestion(question, index);
                if (errorStatus) {
                  question.answer.code = 0;
                  fillFailed = true;
                } else {
                  this.correctNum += 1;
                }
                handled = true;
              } else if (answerData.code === 1) {
                this.log.insertLog("题库答案无法与当前选项匹配，继续查询 AI", "warning");
              }
              if (!bankAccepted && mode === "questionBank") {
                question.answer = {
                  code: answerData.code,
                  answer: [answerData.code === 1 ? "题库答案无法与当前选项匹配" : answerData.msg]
                };
                handled = true;
              }
            }
            if (!handled) {
              if (this.AI_ALLOW_QUESTION_TYPE.includes(question.type)) {
                const aiQuestion = {
                  ...question,
                  type: this.questionType[question.type] || question.type
                };
                const aiAnswerData = await getAIAnswer(aiQuestion);
                if (aiAnswerData.code === 1 && (["判断题"].includes(question.type) || !["单选题", "多选题"].includes(question.type) || this.validateChoiceAnswer(question, aiAnswerData.data.answer))) {
                  question.answer = {
                    code: 2,
                    answer: aiAnswerData.data.answer
                  };
                  this.setting.userInfo.remainCount = aiAnswerData.data.remainCount;
                  saveAnswerRecord({
                    question,
                    answer: aiAnswerData.data.answer,
                    source: "ai"
                  });
                  const errorStatus = !await this.fillQuestion(question, index);
                  if (errorStatus) {
                    question.answer.code = 0;
                    fillFailed = true;
                  } else {
                    this.correctNum += 1;
                  }
                } else {
                  question.answer = {
                    code: aiAnswerData.code,
                    answer: [aiAnswerData.msg]
                  };
                }
              } else {
                question.answer = {
                  code: -1,
                  answer: ["该题型不支持AI答题"]
                };
              }
            }
            if (!fillFailed && this.type == "zy") {
              const nextBtn = this._document.querySelectorAll(
                "div.switch-btn-box > button:nth-child(2) > span"
              )[0];
              if (nextBtn.innerText === "下一题") {
                nextBtn.click();
              }
            }
          }
          this.questionStore.currentQuestionIndex += 1;
        } else
          this.log.insertLog(
            "没有解析到题目，请检查是否进入正确页面...",
            "warning"
          );
        setTimeout(() => {
          _that.setting.tabIndex = "1";
        }, 2e3);
        return Promise.resolve(
          (this.correctNum / this.questions.length * 100).toFixed(1)
        );
      });
      __publicField(this, "parseHtml", () => {
        this.questionStore.currentQuestionIndex = 0;
        if (!this._document) return [];
        this.addQuestions(this.questionStore.questionList);
        this.questionStore.questionList = this.questions;
      });
      __publicField(this, "fillQuestion", async (question, index) => {
        let isSelected = false;
        if (!this._window) return;
        const optionsDOM = document.querySelectorAll(".subject_node")[index].querySelectorAll(".node_detail");
        if (question.type === "单选题" || question.type === "多选题") {
          const optionTexts = Array.from(optionsDOM).map((optionDOM) => this.removeHtml(optionDOM.innerHTML));
          const validated = question.answer.answer.every((answer) => {
            const matched = this.findMatchedOptionIndexes(answer, optionTexts);
            return question.type === "单选题" ? matched.length === 1 : matched.length > 0;
          });
          if (!validated) {
            if (this.setting.config.basicConfig.answerMode.value !== "questionBank" && typeof getAIAnswer === "function") {
              const title = String(question.title || "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
              return getAIAnswer({ title, optionsText, type: question.type === "多选题" ? "1" : "0", refer: location.href }).then((ai) => {
                if (!ai || ai.code !== 1 || !Array.isArray(ai.data.answer) || !ai.data.answer.length) {
                  this.log.insertLog("题库答案无法匹配，AI 也未返回可用答案，已跳过填写", "warning");
                  return false;
                }
                const aiValidated = ai.data.answer.every((answer) => {
                  const matched = this.findMatchedOptionIndexes(answer, optionTexts);
                  return question.type === "单选题" ? matched.length === 1 : matched.length > 0;
                });
                if (!aiValidated) {
                  this.log.insertLog("AI 答案无法与当前选项精确匹配，已跳过填写", "warning");
                  return false;
                }
                question.answer = { code: 2, answer: ai.data.answer };
                this.log.insertLog("题库未匹配，已采用 AI 答案", "green");
                ai.data.answer.forEach((answer) => {
                  this.findMatchedOptionElements(answer, Array.from(optionsDOM), (optionDOM) => this.removeHtml(optionDOM.innerHTML)).slice(0, question.type === "单选题" ? 1 : void 0).forEach((optionDOM) => {
                    isSelected = true;
                    optionDOM.click();
                  });
                });
                return isSelected;
              });
            }
            this.log.insertLog("答案无法与当前选项精确匹配，已跳过填写", "warning");
            return false;
          }
          question.answer.answer.forEach((answer) => {
            const matchedOptions = this.findMatchedOptionElements(
              answer,
              Array.from(optionsDOM),
              (optionDOM) => this.removeHtml(optionDOM.innerHTML)
            );
            const optionsToSelect = question.type === "单选题" ? matchedOptions.slice(0, 1) : matchedOptions;
            optionsToSelect.forEach((optionDOM) => {
              isSelected = true;
              optionDOM.click();
            });
          });
        } else if (question.type === "判断题") {
          let answer = "对";
          if (question.answer.answer[0].match(
            /(^|,)(正确|是|对|√|T|ri|right|true)(,|$)/
          )) {
            answer = "对";
          } else if (question.answer.answer[0].match(
            /(^|,)(错误|否|错|×|F|wr|wrong|false)(,|$)/
          )) {
            answer = "错";
          }
          optionsDOM.forEach((optionDOM) => {
            if (answer == this.removeHtml(optionDOM.innerHTML)) {
              isSelected = true;
              optionDOM.click();
            }
          });
        } else ;
        return isSelected;
      });
      __publicField(this, "extractOptions", (questionOptions, questionType) => {
        const optionsObject = {};
        const optionTexts = [];
        if (!questionOptions) return [optionsObject, optionTexts];
        questionOptions.forEach((questionOption) => {
          const optionTextContent = this.removeHtml(questionOption.content);
          optionsObject[optionTextContent] = questionOption.content;
          if (questionType !== "判断题") optionTexts.push(optionTextContent);
        });
        return [optionsObject, optionTexts];
      });
      __publicField(this, "addQuestions", (questions) => {
        questions.forEach((question) => {
          const questionTitle = this.removeHtml(question.name);
          const questionType = question.questionType.name;
          const [optionsObject, optionTexts] = this.extractOptions(
            question.questionOptions,
            questionType
          );
          this.questions.push({
            element: JSON.stringify(questions),
            type: questionType,
            title: questionTitle,
            optionsText: optionTexts,
            options: optionsObject,
            answer: { code: -1, answer: [] },
            workType: "zhs",
            refer: this._window.location.href,
            id: "zhs"
          });
        });
      });
      this.type = type;
      if (iframe) {
        this._document = iframe.contentDocument;
        this._window = iframe.contentWindow;
      }
    }
  }
  const ANSWER_SHEET_EVENT = "ABC_ZHS_ANSWER_SHEET";
  const ANSWER_SHEET_URL = "getAnswerSheetInformation";
  const saveAnswerSheetPayload = (payload) => {
    const pageWindow = _unsafeWindow || window;
    pageWindow.__ABC_ZHS_ANSWER_SHEET__ = payload;
    pageWindow.dispatchEvent(new CustomEvent(ANSWER_SHEET_EVENT, { detail: payload }));
  };
  const parseResponseText = (text) => {
    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  };
  const getRequestUrl = (input) => {
    if (typeof input === "string") return input;
    if (input == null ? void 0 : input.url) return input.url;
    return input ? String(input) : "";
  };
  const installAnswerSheetHook = () => {
    const pageWindow = _unsafeWindow || window;
    if (pageWindow.__ABC_ZHS_ANSWER_SHEET_HOOKED__) return;
    pageWindow.__ABC_ZHS_ANSWER_SHEET_HOOKED__ = true;
    const originalFetch = pageWindow.fetch;
    if (typeof originalFetch === "function") {
      pageWindow.fetch = async function(...args) {
        const response = await originalFetch.apply(this, args);
        const requestUrl = getRequestUrl(args[0]);
        if (requestUrl.includes(ANSWER_SHEET_URL)) {
          response.clone().text().then((text) => {
            console.info("[SkyClass] 捕获智慧树考试接口(fetch):", requestUrl);
            saveAnswerSheetPayload(parseResponseText(text));
          }).catch(() => {
          });
        }
        return response;
      };
    }
    const OriginalXHR = pageWindow.XMLHttpRequest;
    if (typeof OriginalXHR === "function" && !OriginalXHR.__ABC_ZHS_ANSWER_SHEET_HOOKED__) {
      const originalOpen = OriginalXHR.prototype.open;
      const originalSend = OriginalXHR.prototype.send;
      OriginalXHR.__ABC_ZHS_ANSWER_SHEET_HOOKED__ = true;
      OriginalXHR.prototype.open = function(method, url2, ...rest) {
        this.__abcRequestUrl = url2 || "";
        return originalOpen.call(this, method, url2, ...rest);
      };
      OriginalXHR.prototype.send = function(...args) {
        this.addEventListener("load", function() {
          const requestUrl = getRequestUrl(this.responseURL || this.__abcRequestUrl);
          if (requestUrl.includes(ANSWER_SHEET_URL)) {
            console.info("[SkyClass] 捕获智慧树考试接口(xhr):", requestUrl);
            saveAnswerSheetPayload(parseResponseText(this.responseText));
          }
        });
        return originalSend.apply(this, args);
      };
    }
  };
  const fetchHook = (url2, callback) => {
    const questionStore = useQuestionStore();
    function addXMLRequestCallback(callback2) {
      var oldSend, i;
      if (XMLHttpRequest.callbacks) {
        XMLHttpRequest.callbacks.push(callback2);
      } else {
        XMLHttpRequest.callbacks = [callback2];
        oldSend = XMLHttpRequest.prototype.send;
        XMLHttpRequest.prototype.send = function() {
          for (i = 0; i < XMLHttpRequest.callbacks.length; i++) {
            XMLHttpRequest.callbacks[i](this);
          }
          oldSend.apply(this, arguments);
        };
      }
    }
    addXMLRequestCallback(function(xhr) {
      xhr.addEventListener("load", function() {
        if (xhr.readyState == 4 && xhr.status == 200) {
          if (xhr.responseURL.includes(url2)) {
            const keywords = ["doExam", "doHomework"];
            if (keywords.some((keyword) => xhr.responseURL.includes(keyword))) {
              let questions = [];
              const questionsParts = JSON.parse(xhr.response).rt.examBase.workExamParts;
              questionsParts.forEach((part) => {
                console.log("part", part.questionDtos);
                questions = questions.concat(part.questionDtos);
              });
              questionStore.questionList = questions;
            }
            callback();
          }
        }
      });
    });
  };
  const autoAnswerLogic = async () => {
    const log = useLogStore();
    const setting = useSettingStore();
    const questionStore = useQuestionStore();
    log.insertLog("进入作业页面，脚本开始工作中..");
    questionStore.accuracy = -1;
    const handleFetchHook = async () => {
      if (!isAssistEnabled("answer")) {
        log.insertLog("答题助手未开启，已跳过本次答题，开启后刷新页面即可重新答题", "warning");
        return;
      }
      if (!setting.config.basicConfig.autoAnswer.value) {
        log.insertLog(
          `自动答题已关闭，请前往<span class='module'>设置</span>模块中更改`
        );
        return;
      }
      const accuracy = await new QuestionHandler2("zy").init();
      questionStore.accuracy = accuracy;
      log.insertLog(`答题完毕,正确率为${accuracy}%,详情请前往<span class='module'>答题</span>模块查看..`);
    };
    ["doHomework", "doExam"].forEach((type) => {
      fetchHook(type, () => handleFetchHook());
    });
  };
  const ZHS_MAX_RATE = 1.5;
  const lockRate = (videoEl, rate) => {
    try {
      delete videoEl.playbackRate;
    } catch {
    }
    hookVedio(videoEl, rate);
  };
  const assignRate = (videoEl, rate) => {
    try {
      delete videoEl.playbackRate;
    } catch {
    }
    videoEl.playbackRate = rate;
  };
  const applyZhsPlaybackRate = (videoEl, setting, log) => {
    var _a;
    if (!videoEl) return 1;
    const requested = getPlaybackRate(setting);
    const rate = Math.min(requested, ZHS_MAX_RATE);
    const isVideoJs = !!(((_a = videoEl.closest) == null ? void 0 : _a.call(videoEl, ".video-js")) || document.querySelector("#vjs_container_html5_api"));
    if (isVideoJs) {
      lockRate(videoEl, rate);
    } else {
      assignRate(videoEl, rate);
    }
    if (log) {
      if (rate < requested) {
        log.insertLog(`智慧树最高支持 ${ZHS_MAX_RATE}x，已按 ${rate}x 播放`, "warning");
      } else {
        log.insertLog(`已设置播放倍速: ${rate}x`);
      }
    }
    return rate;
  };
  const waitForYidun = async (log) => {
    if (!document.querySelector(".yidun_popup")) return true;
    log.insertLog("检测到验证码，请完成验证后继续..", "warning");
    const startTime = Date.now();
    while (document.querySelector(".yidun_popup")) {
      if (Date.now() - startTime > 5 * 60 * 1e3) {
        log.insertLog("等待验证码完成超时，请手动刷新页面后继续..", "warning");
        return false;
      }
      await sleep(1);
    }
    log.insertLog("验证码已完成，继续学习..");
    return true;
  };
  const getTopicVm = () => {
    var _a, _b;
    const dialog = _unsafeWindow.document.querySelector("#playTopic-dialog");
    return ((_b = (_a = dialog == null ? void 0 : dialog.__vue__) == null ? void 0 : _a.$parent) == null ? void 0 : _b.$parent) || null;
  };
  const hasPlayTopicVmDialog = () => {
    var _a;
    return Boolean((_a = getTopicVm()) == null ? void 0 : _a.testDialog);
  };
  const answerPlayTopicByVm = async (log) => {
    const vm = getTopicVm();
    if (!(vm == null ? void 0 : vm.testDialog)) return false;
    const questions = vm.topicInfo && Array.isArray(vm.topicInfo.lessonTestQuestionUseInterfaceDtos) ? vm.topicInfo.lessonTestQuestionUseInterfaceDtos : [];
    const question = questions[0];
    const options = question && question.testQuestion && Array.isArray(question.testQuestion.questionOptions) ? question.testQuestion.questionOptions : [];
    const title = String(question && (question.question || question.title || question.stem || question.testQuestion && (question.testQuestion.question || question.testQuestion.title)) || "").replace(/<[^>]+>/g, "").trim();
    const optionTexts = options.map((option) => String(option && (option.option || option.content || option.optionContent || option.name || "")).replace(/<[^>]+>/g, "").trim());
    log.insertLog("检测到弹题测验，查询本地题库/AI..");
    const captchaPassed = await waitForYidun(log);
    if (!captchaPassed) return false;
    let answerData = null;
    if (title && optionTexts.length) {
      answerData = await getAccurateAnswer({ title, optionsText: optionTexts, type: "0", refer: location.href });
      if (!answerData || answerData.code !== 1 || !answerData.data.answer.length) {
        answerData = await getAIAnswer({ title, optionsText: optionTexts, type: "0", refer: location.href });
      }
    }
    let indexes = [];
    if (answerData && answerData.code === 1) {
      const helper = getCustomQuestionMatcher();
      indexes = Array.from(new Set(answerData.data.answer.flatMap((answer) => helper.findMatchedOptionIndexes(answer, optionTexts))));
    }
    if (indexes.length !== 1) {
      log.insertLog("弹题没有可靠答案，保留弹窗供手动作答", "warning");
      return false;
    }
    const option = options[indexes[0]];
    if (option && typeof vm.topicClickQot === "function") {
      await sleep(0.5);
      vm.topicClickQot(option);
      await sleep(1.5);
      vm.testDialog = false;
      log.insertLog("弹题已按本地答案作答，继续播放视频");
      return true;
    }
    log.insertLog("弹题答案匹配成功，但页面点击接口不可用，请手动作答", "warning");
    return false;
  };
  const handlePlayTopicDialog = async (log) => {
    const dialog = document.querySelector("#playTopic-dialog");
    if (!dialog) return false;
    const pages = Array.from(dialog.querySelectorAll(".el-pager .number"));
    if (!pages.length) return false;
    const captchaPassed = await waitForYidun(log);
    if (!captchaPassed) return false;
    let answered = 0;
    for (const page of pages) {
      if (!page.isConnected) continue;
      if (!page.classList.contains("active")) {
        page.click();
        await sleep(0.5);
      }
      const questionRoot = dialog.querySelector(".topic");
      if (!questionRoot) continue;
      const title = String(questionRoot.textContent || "").replace(/\s+/g, " ").trim();
      const options = Array.from(questionRoot.querySelectorAll(".radio ul > li"));
      const optionTexts = options.map((option) => String(option.textContent || "").replace(/\s+/g, " ").trim());
      if (!optionTexts.length) continue;
      let answerData = await getAccurateAnswer({ title, optionsText: optionTexts, type: "0", refer: location.href });
      if (!answerData || answerData.code !== 1 || !answerData.data.answer.length) {
        answerData = await getAIAnswer({ title, optionsText: optionTexts, type: "0", refer: location.href });
      }
      const helper = getCustomQuestionMatcher();
      const indexes = answerData && answerData.code === 1 ? Array.from(new Set(answerData.data.answer.flatMap((answer) => helper.findMatchedOptionIndexes(answer, optionTexts)))) : [];
      if (indexes.length !== 1) {
        log.insertLog("弹题没有可靠答案，保留弹窗供手动作答", "warning");
        return false;
      }
      await sleep(0.5);
      await clickEl(options[indexes[0]]);
      answered++;
      await sleep(0.5);
    }
    if (!answered) {
      log.insertLog("弹题未读取到题目，保留弹窗供手动作答", "warning");
      return false;
    }
    const closeBtn = dialog.querySelector(".close-btn");
    if (closeBtn) await clickEl(closeBtn);
    log.insertLog(`弹题已按本地答案作答（${answered} 题）`);
    return true;
  };
  const videoStudyLogic = () => {
    const log = useLogStore();
    const setting = useSettingStore();
    let videoEl = null;
    let pollIntervalId = null;
    let quizTimer = null;
    let isAnsweringQuiz = false;
    const clearOverlays = () => {
      var _a, _b;
      (_a = document.querySelector(".v-modal")) == null ? void 0 : _a.remove();
      (_b = document.querySelector(".brush-warning")) == null ? void 0 : _b.remove();
    };
    const isChapterCompleted = (el) => !!(el == null ? void 0 : el.querySelector(".time_icofinish"));
    const waitForVideo2 = (timeout = 15e3) => {
      return new Promise((resolve, reject) => {
        const startTime = Date.now();
        const check = setInterval(() => {
          const video = document.querySelector("video");
          if (video) {
            clearInterval(check);
            resolve(video);
            return;
          }
          if (Date.now() - startTime > timeout) {
            clearInterval(check);
            reject(new Error("等待视频元素超时"));
          }
        }, 500);
      });
    };
    const clickEl = (el) => {
      if (el) {
        el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      }
    };
    const getCurrentChapterTitle = () => {
      var _a, _b;
      return ((_b = (_a = document.querySelector("li.video.current_play .catalogue_title")) == null ? void 0 : _a.innerText) == null ? void 0 : _b.trim()) || "未知小节";
    };
    const getChapterLabel = (chapterEl) => {
      var _a, _b, _c, _d;
      const title = ((_b = (_a = chapterEl.querySelector(".catalogue_title")) == null ? void 0 : _a.innerText) == null ? void 0 : _b.trim()) || "";
      const num = ((_d = (_c = chapterEl.querySelector(".hour")) == null ? void 0 : _c.textContent) == null ? void 0 : _d.trim()) || "";
      return num ? `${num} ${title}` : title;
    };
    const playVideo = () => {
      clearOverlays();
      videoEl = document.querySelector("#vjs_container_html5_api");
      if (!videoEl) return;
      videoEl.muted = true;
      videoEl.play().catch(() => {
      });
    };
    const startVideo = () => {
      playVideo();
      if (!videoEl) return;
      videoEl.addEventListener("play", () => {
        const title = getCurrentChapterTitle();
        log.insertLog(`${title} - 视频开始播放`);
        applyZhsPlaybackRate(videoEl, setting, log);
      }, { once: true });
      videoEl.addEventListener("playing", () => {
        clearOverlays();
      });
      videoEl.addEventListener("pause", () => {
        if (videoEl.ended || isAnsweringQuiz) return;
        const dialog = document.querySelector("#playTopic-dialog");
        if (!dialog) {
          log.insertLog("视频被暂停，将在下次轮询中恢复..");
        }
      });
      videoEl.addEventListener("ended", () => {
        log.insertLog("当前视频播放完毕");
        nextTask();
      });
    };
    const watchPopupQuiz = () => {
      if (quizTimer) return;
      quizTimer = setInterval(async () => {
        if (isAnsweringQuiz) return;
        if (!hasPlayTopicVmDialog()) return;
        isAnsweringQuiz = true;
        try {
          const closed = await answerPlayTopicByVm(log);
          if (closed) {
            await sleep(1);
            playVideo();
          }
        } finally {
          isAnsweringQuiz = false;
        }
      }, 3e3);
    };
    const handleMidwayDialogs = () => {
      const dialogs = document.querySelectorAll(".el-dialog");
      const visibleDialog = Array.from(dialogs).find(
        (d) => {
          var _a;
          return ((_a = d == null ? void 0 : d.parentElement) == null ? void 0 : _a.style.display) !== "none";
        }
      );
      if (!visibleDialog) {
        clearOverlays();
        return;
      }
      if (visibleDialog.ariaLabel === "温馨提示") {
        const btn = visibleDialog.querySelector(".el-button.btn");
        if ((btn == null ? void 0 : btn.textContent) === "我知道了") {
          clickEl(btn);
          log.insertLog("已关闭「温馨提示」弹窗");
          setTimeout(playVideo, 500);
        }
      }
    };
    const findNextChapter = () => {
      const allChapters = Array.from(document.querySelectorAll("li.video"));
      const currentChapter = document.querySelector("li.video.current_play");
      if (!currentChapter || allChapters.length === 0) return null;
      const currentIndex = allChapters.indexOf(currentChapter);
      const ordered = [
        ...allChapters.slice(currentIndex + 1),
        ...allChapters.slice(0, currentIndex)
      ];
      return ordered.find((el) => !isChapterCompleted(el));
    };
    const nextTask = async () => {
      var _a;
      if (!setting.config.basicConfig.autoChangeChapter.value) {
        log.insertLog(
          "自动切换章节未开启，前往<span class='module'>设置</span>模块中更改",
          "warning"
        );
        return;
      }
      const currentTitle = ((_a = document.querySelector("li.video.current_play .catalogue_title")) == null ? void 0 : _a.innerText) || "当前章节";
      log.insertLog(`「${currentTitle}」已完成`);
      const next = findNextChapter();
      if (next) {
        reportCourseProgress();
        const nextLabel = getChapterLabel(next);
        log.insertLog(`跳转到: ${nextLabel}`);
        clickEl(next);
        await sleep(5);
        initVideoTask();
      } else if (document.querySelector("li.video.current_play")) {
        log.insertLog("所有章节视频已完成！");
        clearPollInterval();
        reportCourseResult("done", "所有章节视频已完成");
      } else {
        log.insertLog("未读取到章节目录，请刷新页面后重试", "warning");
        clearPollInterval();
        reportCourseResult("stuck", "未读取到章节目录");
      }
    };
    const startPolling = () => {
      let lastHour = null;
      pollIntervalId = setInterval(() => {
        var _a;
        const currentEl = document.querySelector(".video.current_play");
        if (!currentEl) return;
        const hour = (_a = currentEl.querySelector(".hour")) == null ? void 0 : _a.textContent;
        if (hour && lastHour !== null && hour !== lastHour) {
          lastHour = hour;
          setTimeout(startVideo, 3e3);
        }
        if (hour) lastHour = hour;
        if (isChapterCompleted(currentEl)) {
          nextTask();
          return;
        }
        const video = document.querySelector("#vjs_container_html5_api");
        if ((video == null ? void 0 : video.paused) && !video.ended && !isAnsweringQuiz) {
          handleMidwayDialogs();
        }
      }, 2e3);
    };
    const clearPollInterval = () => {
      if (pollIntervalId) {
        clearInterval(pollIntervalId);
        pollIntervalId = null;
      }
      if (quizTimer) {
        clearInterval(quizTimer);
        quizTimer = null;
      }
    };
    const initVideoTask = async () => {
      try {
        await waitForVideo2();
        startVideo();
      } catch (e) {
        log.insertLog(`${e.message}，尝试跳转下一节..`, "warning");
        nextTask();
      }
    };
    const start2 = async () => {
      var _a;
      log.insertLog("进入智慧树视频学习页面，脚本开始工作..");
      setting.tabIndex = "1";
      watchPopupQuiz();
      await sleep(5);
      const noteClose = document.querySelector(".dialog-read .iconguanbi");
      if (noteClose) {
        const parent = (_a = noteClose.closest) == null ? void 0 : _a.call(noteClose, ".dialog-read");
        if (parent && getComputedStyle(parent).display !== "none") {
          clickEl(noteClose);
          log.insertLog("已关闭阅读提示弹窗");
        }
      }
      handleMidwayDialogs();
      startPolling();
      initVideoTask();
    };
    start2();
  };
  const learnPageLogic = () => {
    const log = useLogStore();
    const setting = useSettingStore();
    let videoEl = null;
    let currentResourceIndex = 0;
    let resourceItems = [];
    const waitFor2 = (selector, timeout = 1e4) => {
      return new Promise((resolve, reject) => {
        const startTime = Date.now();
        const check = setInterval(() => {
          const el = document.querySelector(selector);
          if (el) {
            clearInterval(check);
            resolve(el);
            return;
          }
          if (Date.now() - startTime > timeout) {
            clearInterval(check);
            reject(new Error(`等待元素 ${selector} 超时`));
          }
        }, 300);
      });
    };
    const clickEl = (el) => {
      if (el) el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    };
    const RESOURCE_TYPES = { VIDEO: "video", BOOK: "book", PPT: "other" };
    const getResourceType = (resourceEl) => {
      const iconBox = resourceEl == null ? void 0 : resourceEl.querySelector(".icon-box");
      if (!iconBox) return "unknown";
      const classes = iconBox.className;
      if (classes.includes("video")) return RESOURCE_TYPES.VIDEO;
      if (classes.includes("book")) return RESOURCE_TYPES.BOOK;
      if (classes.includes("other") || classes.includes("ppt")) return RESOURCE_TYPES.PPT;
      return "unknown";
    };
    const getAllResourceEls = () => Array.from(document.querySelectorAll(".resources-list .resources-item"));
    const getCurrentResourceEl = () => {
      const items = getAllResourceEls();
      const idx = resourceItems[currentResourceIndex];
      return items[idx] ?? null;
    };
    const detectCurrentResourceType = () => {
      const el = getCurrentResourceEl();
      el ? getResourceType(el) : "unknown";
    };
    const onResourceComplete = async () => {
      currentResourceIndex++;
      detectCurrentResourceType();
      await processNextResource();
    };
    const processVideo = async () => {
      log.insertLog("发现视频资源，正在播放..");
      try {
        await sleep(5);
        videoEl = document.querySelector(".preview-section .video-player-wrapper video") || document.querySelector(".preview-section video");
        if (!videoEl) {
          log.insertLog("未找到视频元素，跳过..", "warning");
          onResourceComplete();
          return;
        }
        videoEl.muted = true;
        videoEl.play().catch(() => {
        });
        applyZhsPlaybackRate(videoEl, setting, log);
        videoEl.addEventListener("pause", () => {
          if (videoEl.ended) return;
          if (videoEl.duration > 0 && videoEl.duration - videoEl.currentTime <= 1) {
            log.insertLog("视频播放完毕");
            onResourceComplete();
            return;
          }
          setTimeout(() => {
            if (videoEl && !videoEl.ended && videoEl.paused) {
              videoEl.play().catch(() => {
              });
            }
          }, 2e3);
        });
        videoEl.addEventListener("ended", () => {
          log.insertLog("视频播放完毕");
          onResourceComplete();
        }, { once: true });
      } catch (e) {
        log.insertLog(`视频处理出错: ${e.message}`, "warning");
        onResourceComplete();
      }
    };
    const processPpt = async () => {
      var _a;
      log.insertLog("发现PPT资源，正在自动翻页..");
      try {
        await sleep(2);
        const totalText = (_a = document.querySelector(
          ".preview-section .ppt-preview-container .page-total"
        )) == null ? void 0 : _a.innerText;
        const totalPages = parseInt(totalText, 10) || 0;
        if (!totalPages) {
          log.insertLog("无法获取PPT页数，跳过..", "warning");
          onResourceComplete();
          return;
        }
        const containers = document.querySelectorAll(
          ".catalogue-container .div-img-container"
        );
        let currentPage = Array.from(containers).findIndex((c) => c.classList.contains("choose")) + 1 || 1;
        log.insertLog(`PPT共 ${totalPages} 页，从第 ${currentPage} 页开始`);
        const flipPage = async (page) => {
          if (page >= totalPages) {
            log.insertLog("PPT翻页完成");
            onResourceComplete();
            return;
          }
          const nextBtn = document.querySelector(
            ".preview-section .ppt-preview-container .next-page-btn"
          );
          clickEl(nextBtn);
          await sleep(5);
          flipPage(page + 1);
        };
        flipPage(currentPage);
      } catch (e) {
        log.insertLog(`PPT处理出错: ${e.message}`, "warning");
        onResourceComplete();
      }
    };
    const processBook = async () => {
      log.insertLog("发现电子书资源，正在自动阅读..");
      try {
        await waitFor2(".preview-section .book-mark .book-content");
        await waitFor2(".preview-section .book-mark .canvas-wrapper");
        const pages = document.querySelectorAll(
          ".preview-section .book-mark .canvas-wrapper"
        );
        if (!pages.length) {
          log.insertLog("未找到电子书页面，跳过..", "warning");
          onResourceComplete();
          return;
        }
        const firstRect = pages[0].getBoundingClientRect();
        const marginTop = parseInt(getComputedStyle(pages[0]).marginTop, 10) || 0;
        const pageHeight = Math.max(firstRect.height + marginTop, 100);
        const container = document.querySelector(
          ".preview-section .book-mark .book-container"
        );
        if (!container) {
          log.insertLog("未找到电子书滚动容器，跳过..", "warning");
          onResourceComplete();
          return;
        }
        const scrollStep = async () => {
          const target = Math.min(
            container.scrollTop + pageHeight,
            container.scrollHeight - container.clientHeight
          );
          container.scrollTo({ top: target, behavior: "smooth" });
          await sleep(1.5);
          if (container.scrollTop + container.clientHeight >= container.scrollHeight - 2) {
            log.insertLog("电子书阅读完成");
            onResourceComplete();
          } else {
            scrollStep();
          }
        };
        scrollStep();
      } catch (e) {
        log.insertLog(`电子书处理出错: ${e.message}`, "warning");
        onResourceComplete();
      }
    };
    const processNextResource = async () => {
      if (currentResourceIndex >= resourceItems.length) {
        log.insertLog("当前小节所有资源已完成");
        nextSection();
        return;
      }
      const el = getCurrentResourceEl();
      if (!el) {
        log.insertLog("未找到资源元素，跳过..", "warning");
        onResourceComplete();
        return;
      }
      if (currentResourceIndex > 0) {
        const clickTarget = el.querySelector(".basic-info-video-card-container");
        clickEl(clickTarget || el);
        await sleep(3);
      }
      const type = getResourceType(el);
      log.insertLog(
        `处理资源 [${currentResourceIndex + 1}/${resourceItems.length}] 类型: ${type}`
      );
      switch (type) {
        case RESOURCE_TYPES.VIDEO:
          processVideo();
          break;
        case RESOURCE_TYPES.BOOK:
          processBook();
          break;
        case RESOURCE_TYPES.PPT:
          processPpt();
          break;
        default:
          log.insertLog(`不支持的资源类型 (${type})，跳过`);
          onResourceComplete();
      }
    };
    const nextSection = async () => {
      var _a, _b, _c, _d;
      if (!setting.config.basicConfig.autoChangeChapter.value) {
        log.insertLog(
          "自动切换章节未开启，前往<span class='module'>设置</span>模块中更改",
          "warning"
        );
        return;
      }
      const sections = document.querySelectorAll(".section-item-collapse-info");
      const active2 = document.querySelector(".section-item-collapse-info.active");
      if (!active2) {
        log.insertLog("未找到当前活跃章节");
        return;
      }
      const currentTitle = ((_b = (_a = active2.querySelector(".section-item-collapse-title")) == null ? void 0 : _a.innerText) == null ? void 0 : _b.trim()) || "当前章节";
      log.insertLog(`「${currentTitle}」所有资源已完成`);
      const arr = Array.from(sections);
      const nextIdx = arr.indexOf(active2) + 1;
      if (nextIdx < arr.length) {
        const next = arr[nextIdx];
        const nextTitle = ((_d = (_c = next.querySelector(".section-item-collapse-title")) == null ? void 0 : _c.innerText) == null ? void 0 : _d.trim()) || "下一节";
        log.insertLog(`跳转到: ${nextTitle}`);
        clickEl(next);
        await sleep(5);
        initResources();
      } else {
        log.insertLog("所有章节已完成！");
      }
    };
    const initResources = async () => {
      currentResourceIndex = 0;
      resourceItems = [];
      videoEl = null;
      try {
        await waitFor2(".resources-detail-card .resources-list .resources-item", 15e3);
        const items = getAllResourceEls();
        if (!items.length) {
          log.insertLog("未找到学习资源，尝试跳转下一节..", "warning");
          nextSection();
          return;
        }
        resourceItems = items.map((_, i) => i);
        log.insertLog(`发现 ${resourceItems.length} 个学习资源`);
        detectCurrentResourceType();
        await processNextResource();
      } catch (e) {
        log.insertLog(`初始化资源列表失败: ${e.message}`, "warning");
        nextSection();
      }
    };
    const watchUrlChange2 = () => {
      let prevUrl = location.href;
      setInterval(() => {
        if (location.href === prevUrl) return;
        const wasLearnPage = prevUrl.includes("/learnPage");
        prevUrl = location.href;
        if (location.href.includes("/learnPage") && !wasLearnPage) {
          log.insertLog("检测到页面切换，重新初始化..");
          setTimeout(initResources, 3e3);
        }
      }, 1500);
    };
    const start2 = async () => {
      log.insertLog("进入智慧树新版学习页面，脚本开始工作..");
      setting.tabIndex = "1";
      await sleep(6);
      const noteDialog = document.querySelector(".read-note-dialog");
      if (noteDialog && getComputedStyle(noteDialog).display !== "none") {
        const btn = noteDialog.querySelector("button");
        if (btn) {
          clickEl(btn);
          log.insertLog("已关闭阅读提示弹窗");
        }
      }
      try {
        await waitFor2(".preview-content", 15e3);
      } catch {
        log.insertLog("等待页面内容加载超时..", "warning");
      }
      watchUrlChange2();
      initResources();
    };
    start2();
  };
  const aiSmartLogic = () => {
    const log = useLogStore();
    const setting = useSettingStore();
    let videoEl = null;
    let currentResourceIndex = 0;
    let resourceItems = [];
    let currentResourceType = "";
    let isStopped = false;
    let chapterObserver = null;
    let resourceObserver = null;
    let quizTimer = null;
    let isAnsweringQuiz = false;
    const waitFor2 = (selector, timeout = 1e4) => {
      return new Promise((resolve, reject) => {
        const startTime = Date.now();
        const check = setInterval(() => {
          const el = document.querySelector(selector);
          if (el) {
            clearInterval(check);
            resolve(el);
            return;
          }
          if (Date.now() - startTime > timeout) {
            clearInterval(check);
            reject(new Error(`等待元素 ${selector} 超时`));
          }
        }, 300);
      });
    };
    const waitForHeight = (selector, timeout = 15e3) => {
      return new Promise((resolve, reject) => {
        const startTime = Date.now();
        const check = () => {
          const el = document.querySelector(selector);
          if (el && el.offsetHeight > 0) {
            resolve(el);
            return;
          }
          if (Date.now() - startTime > timeout) {
            reject(new Error("等待元素高度超时"));
            return;
          }
          setTimeout(check, 100);
        };
        check();
      });
    };
    const clickEl = (el) => {
      if (el) el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    };
    const RESOURCE_TYPES = { VIDEO: "video", PPT: "ppt" };
    const getResourceType = (resourceEl) => {
      var _a;
      const fileType = resourceEl == null ? void 0 : resourceEl.querySelector(".file-type");
      if (!fileType) return "unknown";
      const secondClass = fileType.classList[1];
      if (!secondClass) return "unknown";
      const type = (_a = secondClass.split("-")) == null ? void 0 : _a[1];
      if (type === "video") return RESOURCE_TYPES.VIDEO;
      if (type === "ppt" || type === "other") return RESOURCE_TYPES.PPT;
      return type || "unknown";
    };
    const getAllResourceEls = () => Array.from(document.querySelectorAll(".resources-list .resources-item"));
    const getCurrentResourceEl = () => {
      const items = getAllResourceEls();
      const idx = resourceItems[currentResourceIndex];
      return items[idx] ?? null;
    };
    const detectCurrentResourceType = () => {
      const el = getCurrentResourceEl();
      currentResourceType = el ? getResourceType(el) : "unknown";
    };
    const findVideoElement = async (retries = 3, interval = 500) => {
      for (let i = 0; i < retries; i++) {
        const video = document.querySelector("#container #vjs_container video");
        if (video) return video;
        await new Promise((r) => setTimeout(r, interval));
      }
      return null;
    };
    const cleanupVideo = () => {
      if (videoEl) {
        videoEl.removeEventListener("ended", onVideoEnded);
        videoEl.removeEventListener("playing", onVideoPlaying);
        videoEl.removeEventListener("pause", onVideoPause);
        videoEl = null;
      }
    };
    const onVideoPlaying = () => {
      log.insertLog("视频正在播放中..");
    };
    const onVideoEnded = () => {
      log.insertLog("视频播放完毕");
      currentResourceIndex++;
      detectCurrentResourceType();
      processNextResource();
    };
    const onVideoPause = () => {
      if (!videoEl || videoEl.ended || isAnsweringQuiz) return;
      if (document.querySelector("#playTopic-dialog .el-pager .number")) return;
      log.insertLog("视频被暂停，尝试恢复..");
      setTimeout(() => {
        if (!videoEl || videoEl.ended || isAnsweringQuiz || !videoEl.paused) return;
        if (document.querySelector("#playTopic-dialog .el-pager .number")) return;
        videoEl.play().catch(() => {
        });
      }, 2e3);
    };
    const watchPopupQuiz = () => {
      if (quizTimer) return;
      quizTimer = setInterval(async () => {
        if (isAnsweringQuiz) return;
        const useVm = hasPlayTopicVmDialog();
        if (!useVm && !document.querySelector("#playTopic-dialog .el-pager .number")) return;
        isAnsweringQuiz = true;
        try {
          const closed = useVm ? await answerPlayTopicByVm(log) : await handlePlayTopicDialog(log);
          if (closed && videoEl && !videoEl.ended) {
            await sleep(1);
            videoEl.play().catch(() => {
            });
          }
        } finally {
          isAnsweringQuiz = false;
        }
      }, 3e3);
    };
    const processVideo = async () => {
      var _a, _b;
      log.insertLog("发现视频资源，正在播放..");
      try {
        cleanupVideo();
        videoEl = await findVideoElement();
        if (!videoEl) {
          log.insertLog("未找到视频元素，跳过..", "warning");
          currentResourceIndex++;
          detectCurrentResourceType();
          processNextResource();
          return;
        }
        videoEl.muted = true;
        const muteHandler = () => {
          if (videoEl) videoEl.muted = false;
        };
        (_a = document.body) == null ? void 0 : _a.addEventListener("click", muteHandler, { once: true });
        (_b = document.querySelector("#container")) == null ? void 0 : _b.addEventListener("click", muteHandler, { once: true });
        applyZhsPlaybackRate(videoEl, setting, log);
        videoEl.play().catch(() => {
          videoEl.muted = true;
          videoEl.play().catch(() => {
          });
        });
        videoEl.addEventListener("playing", onVideoPlaying, { once: true });
        videoEl.addEventListener("pause", onVideoPause);
        videoEl.addEventListener("ended", onVideoEnded, { once: true });
      } catch (e) {
        log.insertLog(`视频处理出错: ${e.message}`, "warning");
        currentResourceIndex++;
        detectCurrentResourceType();
        processNextResource();
      }
    };
    const getPptPageInfo = () => {
      var _a, _b;
      const container = document.querySelector(".ppt-btn-container");
      if (!container) return [];
      const current = parseInt(
        (_a = container.querySelector(".page-content .page-current")) == null ? void 0 : _a.innerText,
        10
      ) || 0;
      const total = parseInt(
        (_b = container.querySelector(".page-content .page-total")) == null ? void 0 : _b.innerText,
        10
      ) || 0;
      return current && total ? [current, total] : [];
    };
    const processPpt = async () => {
      log.insertLog("发现PPT资源，正在自动翻页..");
      try {
        const pptContainer = document.querySelector(
          ".ppt-box .ppt-preview-container"
        );
        if (!pptContainer) {
          log.insertLog("未找到PPT容器，跳过..", "warning");
          currentResourceIndex++;
          detectCurrentResourceType();
          processNextResource();
          return;
        }
        let [currentPage, totalPages] = getPptPageInfo();
        if (!currentPage || !totalPages) {
          log.insertLog("无法获取PPT页数，跳过..", "warning");
          currentResourceIndex++;
          detectCurrentResourceType();
          processNextResource();
          return;
        }
        if (currentPage >= totalPages) {
          log.insertLog("PPT已翻到最后一页");
          await sleep(2);
          currentResourceIndex++;
          detectCurrentResourceType();
          processNextResource();
          return;
        }
        log.insertLog(`PPT共 ${totalPages} 页，从第 ${currentPage} 页开始`);
        while (currentPage < totalPages) {
          if (isStopped) break;
          const nextBtn = pptContainer.querySelector(".next-page-btn");
          clickEl(nextBtn);
          await sleep(4);
          const [newCurrent, newTotal] = getPptPageInfo();
          currentPage = newCurrent;
          totalPages = newTotal;
          if (currentPage >= totalPages) {
            log.insertLog("PPT翻页完成");
            await sleep(2);
            currentResourceIndex++;
            detectCurrentResourceType();
            processNextResource();
            return;
          }
        }
      } catch (e) {
        log.insertLog(`PPT处理出错: ${e.message}`, "warning");
        currentResourceIndex++;
        detectCurrentResourceType();
        processNextResource();
      }
    };
    const processNextResource = async () => {
      if (currentResourceIndex >= resourceItems.length) {
        log.insertLog("当前小节所有资源已完成");
        nextSection();
        return;
      }
      const el = getCurrentResourceEl();
      if (!el) {
        log.insertLog("未找到资源元素，跳过..", "warning");
        currentResourceIndex++;
        detectCurrentResourceType();
        processNextResource();
        return;
      }
      if (currentResourceIndex > 0) {
        const type = getResourceType(el);
        if (!["video", "ppt"].includes(type)) {
          log.insertLog(`不支持的资源类型 (${type})，跳过`);
          currentResourceIndex++;
          detectCurrentResourceType();
          processNextResource();
          return;
        }
        const clickTarget = el.querySelector(".basic-info-video-card-container");
        clickEl(clickTarget || el);
        await sleep(3);
      }
      detectCurrentResourceType();
      log.insertLog(
        `处理资源 [${currentResourceIndex + 1}/${resourceItems.length}] 类型: ${currentResourceType}`
      );
      switch (currentResourceType) {
        case RESOURCE_TYPES.VIDEO:
          processVideo();
          break;
        case RESOURCE_TYPES.PPT:
          processPpt();
          break;
        default:
          log.insertLog(`不支持的资源类型 (${currentResourceType})，跳过`);
          currentResourceIndex++;
          detectCurrentResourceType();
          processNextResource();
      }
    };
    const getAllChapters = () => Array.from(document.querySelectorAll(".inner-li li.clearfix")).filter(
      (el) => !el.classList.contains("child-chapter") && !el.classList.contains("forbidClick")
    );
    const nextSection = async () => {
      var _a, _b, _c, _d;
      if (!setting.config.basicConfig.autoChangeChapter.value) {
        log.insertLog(
          "自动切换章节未开启，前往<span class='module'>设置</span>模块中更改",
          "warning"
        );
        return;
      }
      const chapters = getAllChapters();
      const active2 = document.querySelector(".clearfix.video.activeNode");
      if (!active2) {
        log.insertLog("未找到当前活跃章节");
        return;
      }
      const currentTitle = ((_b = (_a = active2.querySelector(".title")) == null ? void 0 : _a.innerText) == null ? void 0 : _b.trim()) || "当前章节";
      log.insertLog(`「${currentTitle}」所有资源已完成`);
      const currentIdx = chapters.indexOf(active2);
      const next = chapters[currentIdx + 1];
      if (next) {
        const nextTitle = ((_d = (_c = next.querySelector(".title")) == null ? void 0 : _c.innerText) == null ? void 0 : _d.trim()) || "下一节";
        log.insertLog(`跳转到: ${nextTitle}`);
        next.click();
        next.scrollIntoView({ behavior: "smooth" });
      } else {
        log.insertLog("所有章节已完成！");
      }
    };
    const observeChapterList = () => {
      const listEl = document.querySelector(".chapterList-box .list");
      if (!listEl) return;
      chapterObserver = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          if (mutation.type !== "attributes" || mutation.attributeName !== "class")
            continue;
          const target = mutation.target;
          const isActive = target.classList.contains("activeNode") || target.classList.contains("active");
          if (isActive) {
            onChapterChange();
          }
        }
      });
      chapterObserver.observe(listEl, {
        attributes: true,
        attributeFilter: ["class"],
        subtree: true,
        childList: false
      });
    };
    const observeResourceList = () => {
      const resourceListEl = document.querySelector(
        ".resource-warp .resources-list"
      );
      if (!resourceListEl) return;
      resourceObserver = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
          if (mutation.type !== "attributes" || mutation.attributeName !== "class")
            continue;
          const target = mutation.target;
          const isActive = target.classList.contains("active");
          if (isActive) {
            onChapterChange();
          }
        }
      });
      resourceObserver.observe(resourceListEl, {
        attributes: true,
        attributeFilter: ["class"],
        subtree: true,
        childList: false
      });
    };
    const onChapterChange = async (isActive) => {
      {
        await sleep(5);
        isStopped = false;
        await initResourcesFromDom();
      }
    };
    const initResourcesFromDom = async () => {
      if (resourceObserver) resourceObserver.disconnect();
      try {
        await waitFor2(".resource-warp .resources-list .resources-item", 15e3);
        const items = getAllResourceEls();
        if (!items.length) {
          log.insertLog("未找到学习资源，尝试跳转下一节..", "warning");
          nextSection();
          return;
        }
        const activeIdx = Array.from(items).findIndex(
          (el) => el.classList.contains("active")
        );
        currentResourceIndex = activeIdx >= 0 ? activeIdx : 0;
        resourceItems = items.map((_, i) => i);
        log.insertLog(`发现 ${resourceItems.length} 个学习资源`);
        observeResourceList();
        detectCurrentResourceType();
        await processNextResource();
      } catch (e) {
        log.insertLog(`初始化资源列表失败: ${e.message}`, "warning");
        nextSection();
      }
    };
    const dismissPopups = () => {
      const popup = document.querySelector(".courseRemind.khfaPop");
      const closeBtn = popup == null ? void 0 : popup.querySelector(
        ".header-slot-box .el-icon-error"
      );
      if (closeBtn) {
        closeBtn.click();
        log.insertLog("已关闭课程提醒弹窗");
      }
    };
    const watchUrlChange2 = () => {
      let prevUrl = location.href;
      setInterval(() => {
        if (location.href === prevUrl) return;
        prevUrl = location.href;
        if (location.href.includes("ai-smart-course-student-pro.zhihuishu.com") || location.href.includes("fusioncourseh5.zhihuishu.com") || location.href.includes("smartcoursestudent.zhihuishu.com")) {
          log.insertLog("检测到页面切换，重新初始化..");
          setTimeout(() => initAll(), 3e3);
        }
      }, 1500);
    };
    const initAll = async () => {
      try {
        await waitForHeight(".preview-warp");
      } catch {
        log.insertLog("等待页面内容加载超时..", "warning");
      }
      dismissPopups();
      observeChapterList();
      await sleep(5);
      await initResourcesFromDom();
    };
    const start2 = async () => {
      log.insertLog("进入智慧树AI智慧课学习页面，脚本开始工作..");
      setting.tabIndex = "1";
      await sleep(6);
      watchPopupQuiz();
      watchUrlChange2();
      await initAll();
    };
    start2();
  };
  const { smart: SMART$1, mastery: MASTERY$2 } = ZHS_QUEUE_CONFIG;
  const smartStudyLogic = () => {
    const log = useLogStore();
    const setting = useSettingStore();
    const RESOURCE_TYPES = {
      VIDEO: "video",
      BOOK: "book",
      PPT: "ppt",
      TEXT: "text",
      LINK: "link",
      UNKNOWN: "unknown"
    };
    let currentRunId = 0;
    let videoEl = null;
    let urlWatcher = null;
    const waitFor2 = (selector, timeout = 1e4) => {
      return new Promise((resolve, reject) => {
        const startTime = Date.now();
        const check = setInterval(() => {
          const el = document.querySelector(selector);
          if (el) {
            clearInterval(check);
            resolve(el);
            return;
          }
          if (Date.now() - startTime > timeout) {
            clearInterval(check);
            reject(new Error(`等待元素 ${selector} 超时`));
          }
        }, 300);
      });
    };
    const waitForMedia = (timeout = 5e3) => {
      return new Promise((resolve, reject) => {
        const startTime = Date.now();
        const check = setInterval(() => {
          const media = document.querySelector("video,audio");
          if (media && media.src) {
            clearInterval(check);
            resolve(media);
            return;
          }
          if (Date.now() - startTime > timeout) {
            clearInterval(check);
            reject(new Error("未找到音视频元素"));
          }
        }, 200);
      });
    };
    const clickEl = (el) => {
      if (!el) return;
      if (typeof el.click === "function") {
        el.click();
        return;
      }
      el.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    };
    const getResourceCards = () => Array.from(document.querySelectorAll('[class*="card-container"]'));
    const getActiveCard = () => getResourceCards().find((card) => card.classList.contains("active")) || null;
    const getCardTitleEl = (card) => (card == null ? void 0 : card.querySelector(".common-text")) || (card == null ? void 0 : card.querySelector(".video-title")) || (card == null ? void 0 : card.querySelector(".basic-info-video-card-container")) || card;
    const getResourceType = (card) => {
      const iconBox = card == null ? void 0 : card.querySelector(".icon-box");
      const classes = (iconBox == null ? void 0 : iconBox.className) || "";
      if (classes.includes("video")) return RESOURCE_TYPES.VIDEO;
      if (classes.includes("book")) return RESOURCE_TYPES.BOOK;
      if (classes.includes("ppt") || classes.includes("other")) return RESOURCE_TYPES.PPT;
      if (classes.includes("text")) return RESOURCE_TYPES.TEXT;
      if (classes.includes("link")) return RESOURCE_TYPES.LINK;
      return RESOURCE_TYPES.UNKNOWN;
    };
    const isCardFinished = (card) => {
      var _a;
      const finishedIcon = card == null ? void 0 : card.querySelector(".finished-icon");
      if (!finishedIcon) return false;
      const text = ((_a = finishedIcon.textContent) == null ? void 0 : _a.trim()) || "";
      return !text || text.includes("已完成");
    };
    const getCurrentChapterName = () => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j;
      const sectionTitle = ((_b = (_a = document.querySelector(".point-title-text")) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim()) || ((_d = (_c = document.querySelector(".section-item-collapse-info.active .section-item-collapse-title")) == null ? void 0 : _c.textContent) == null ? void 0 : _d.trim()) || "未知章节";
      const cardTitle = ((_g = (_f = (_e = getActiveCard()) == null ? void 0 : _e.querySelector(".video-title")) == null ? void 0 : _f.textContent) == null ? void 0 : _g.trim()) || ((_j = (_i = (_h = getActiveCard()) == null ? void 0 : _h.querySelector(".common-text")) == null ? void 0 : _i.textContent) == null ? void 0 : _j.trim()) || "未知小节";
      return `${sectionTitle}-${cardTitle}`;
    };
    const getNextCard = () => {
      const cards = getResourceCards();
      if (!cards.length) return null;
      const activeIndex = cards.findIndex((card) => card.classList.contains("active"));
      const startIndex = activeIndex >= 0 ? activeIndex + 1 : 0;
      for (let index = startIndex; index < cards.length; index++) {
        const card = cards[index];
        if (!isCardFinished(card)) return card;
      }
      return null;
    };
    const parseRequiredProgress = (section) => {
      var _a;
      const text = ((_a = section == null ? void 0 : section.querySelector(".collapse-info-progress .progress-text")) == null ? void 0 : _a.textContent) || "";
      const match = text.replace(/\s/g, "").match(/(\d+)\/(\d+)/);
      if (!match) return null;
      const progress = parseInt(match[1], 10);
      const total = parseInt(match[2], 10);
      if (Number.isNaN(progress) || Number.isNaN(total)) return null;
      return { progress, total };
    };
    const getNextSection = () => {
      var _a;
      const sections = Array.from(
        document.querySelectorAll(".section-item-collapse-info")
      );
      const active2 = sections.find((section) => section.classList.contains("active"));
      const unfinishedSections = sections.map((section) => ({ section, progress: parseRequiredProgress(section) })).filter(({ progress }) => progress && progress.progress < progress.total);
      if (!unfinishedSections.length) return null;
      const activeIndex = unfinishedSections.findIndex(
        ({ section }) => section === active2
      );
      if (activeIndex >= 0) {
        return ((_a = unfinishedSections[activeIndex + 1]) == null ? void 0 : _a.section) || null;
      }
      return unfinishedSections[0].section;
    };
    const setCardActive = (card) => {
      getResourceCards().forEach((item) => item.classList.remove("active"));
      card == null ? void 0 : card.classList.add("active");
    };
    const clickResourceCard = async (card) => {
      const type = getResourceType(card);
      const target = getCardTitleEl(card);
      if (type !== RESOURCE_TYPES.UNKNOWN) {
        clickEl(target);
        return;
      }
      setCardActive(card);
      const pageWindow = globalThis.unsafeWindow || window;
      const originalOpen = pageWindow.open;
      try {
        pageWindow.open = () => null;
        clickEl(target);
        await sleep(3);
      } finally {
        pageWindow.open = originalOpen;
      }
    };
    const cleanupVideo = () => {
      if (!videoEl) return;
      videoEl.onpause = null;
      videoEl.onended = null;
      videoEl = null;
    };
    const processNext = async (runId) => {
      var _a, _b, _c, _d;
      if (runId !== currentRunId) return;
      reportCourseProgress();
      const nextCard = getNextCard();
      if (nextCard) {
        const title = ((_b = (_a = nextCard.querySelector(".common-text")) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim()) || ((_d = (_c = nextCard.querySelector(".video-title")) == null ? void 0 : _c.textContent) == null ? void 0 : _d.trim()) || "下一资源";
        log.insertLog(`跳转到资源: ${title}`);
        await clickResourceCard(nextCard);
        await sleep(3);
        await doWork();
        return;
      }
      await nextSection(runId);
    };
    const processVideo = async (runId) => {
      try {
        const wrapper = document.querySelector(".video-player-wrapper");
        if (!wrapper || wrapper.style.display === "none") {
          throw new Error("视频未加载");
        }
        videoEl = await waitForMedia();
        if (runId !== currentRunId) return;
        videoEl.currentTime = Math.max(videoEl.currentTime, 1);
        videoEl.volume = 0;
        videoEl.muted = true;
        applyZhsPlaybackRate(videoEl, setting, log);
        videoEl.play().catch(() => {
          videoEl.muted = true;
          videoEl.play().catch(() => {
          });
        });
        log.insertLog(`正在学习: ${getCurrentChapterName()}`);
        videoEl.onpause = async () => {
          if (runId !== currentRunId || !videoEl || videoEl.ended) return;
          await sleep(1);
          videoEl == null ? void 0 : videoEl.play().catch(() => {
          });
        };
        videoEl.onended = async () => {
          if (runId !== currentRunId) return;
          log.insertLog("视频播放完毕，即将跳转下一资源");
          await sleep(3);
          await processNext(runId);
        };
      } catch (e) {
        log.insertLog(`未找到学习视频，即将跳转下一资源: ${e.message}`, "warning");
        await sleep(3);
        await processNext(runId);
      }
    };
    const processPpt = async (runId) => {
      try {
        const container = document.querySelector(".preview-section .ppt-preview-container");
        if (!container) {
          await processPassiveResource(runId, "PPT资源");
          return;
        }
        const getPageInfo = () => {
          var _a, _b;
          const current2 = parseInt((_a = container.querySelector(".page-current")) == null ? void 0 : _a.textContent, 10) || 0;
          const total2 = parseInt((_b = container.querySelector(".page-total")) == null ? void 0 : _b.textContent, 10) || 0;
          return [current2, total2];
        };
        let [current, total] = getPageInfo();
        if (!current || !total) {
          await processPassiveResource(runId, "PPT资源");
          return;
        }
        log.insertLog(`PPT共 ${total} 页，从第 ${current} 页开始`);
        while (runId === currentRunId && current < total) {
          clickEl(container.querySelector(".next-page-btn"));
          await sleep(4);
          [current, total] = getPageInfo();
        }
        log.insertLog("PPT翻页完成");
        await processNext(runId);
      } catch (e) {
        log.insertLog(`PPT处理出错: ${e.message}`, "warning");
        await processNext(runId);
      }
    };
    const processBook = async (runId) => {
      try {
        await waitFor2(".preview-section .book-mark .book-container", 5e3);
        const container = document.querySelector(
          ".preview-section .book-mark .book-container"
        );
        if (!container) {
          await processPassiveResource(runId, "电子书资源");
          return;
        }
        log.insertLog("发现电子书资源，正在阅读..");
        while (runId === currentRunId && container.scrollTop + container.clientHeight < container.scrollHeight - 2) {
          container.scrollTo({
            top: Math.min(
              container.scrollTop + Math.max(container.clientHeight * 0.8, 200),
              container.scrollHeight
            ),
            behavior: "smooth"
          });
          await sleep(1.5);
        }
        log.insertLog("电子书阅读完成");
        await processNext(runId);
      } catch {
        await processPassiveResource(runId, "电子书资源");
      }
    };
    const processPassiveResource = async (runId, label) => {
      if (runId !== currentRunId) return;
      log.insertLog(`${label}已处理，即将跳转下一资源`);
      await sleep(3);
      await processNext(runId);
    };
    async function doWork() {
      const runId = ++currentRunId;
      cleanupVideo();
      await sleep(5);
      if (runId !== currentRunId) return;
      let card = getActiveCard();
      if (card && isCardFinished(card)) {
        log.insertLog("当前资源已完成，跳过..");
        card = getNextCard();
        if (!card) {
          await nextSection(runId);
          return;
        }
        await clickResourceCard(card);
        await sleep(3);
        card = getActiveCard() || card;
      }
      if (!card) {
        card = getNextCard();
        if (!card && getResourceCards().length) {
          await nextSection(runId);
          return;
        }
        if (card) {
          await clickResourceCard(card);
          await sleep(3);
          card = getActiveCard() || card;
        }
      }
      if (!card) {
        log.insertLog("未找到学习资源，尝试跳转下一章节..", "warning");
        await nextSection(runId);
        return;
      }
      const type = getResourceType(card);
      log.insertLog(`处理资源类型: ${type}`);
      switch (type) {
        case RESOURCE_TYPES.VIDEO:
          await processVideo(runId);
          break;
        case RESOURCE_TYPES.BOOK:
          await processBook(runId);
          break;
        case RESOURCE_TYPES.PPT:
          await processPpt(runId);
          break;
        case RESOURCE_TYPES.TEXT:
          await processPassiveResource(runId, "文本资源");
          break;
        case RESOURCE_TYPES.LINK:
        case RESOURCE_TYPES.UNKNOWN:
        default:
          await processPassiveResource(runId, "当前资源");
      }
    }
    async function nextSection(runId) {
      var _a, _b;
      if (runId !== currentRunId) return;
      const next = getNextSection();
      if (!next) {
        if (await improveCurrentPoint()) return;
        if (runId !== currentRunId) return;
        if (isCourseQueueRunningHere()) {
          log.insertLog("所有必学章节已完成！");
          requestCourseRecheck("所有必学章节已完成");
          return;
        }
        if (getImproveBlocker()) {
          log.insertLog("所有必学章节已完成！");
          return;
        }
        startScan(getPathSegment(1), "page");
        log.insertLog("所有必学章节已完成，返回课程主页检查各知识点掌握度..");
        await sleep(2);
        location.href = getHomeUrl();
        return;
      }
      const title = ((_b = (_a = next.querySelector(".section-item-collapse-title")) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim()) || "下一章节";
      log.insertLog(`跳转到: ${title}`);
      clickEl(next);
      await sleep(5);
      await doWork();
    }
    const getPathSegment = (index) => location.pathname.split("/").filter(Boolean)[index] || "";
    const startImprove = async ({ knowledgeId, name, mastery }) => {
      const button = document.querySelector(MASTERY$2.learnImprove);
      if (!button) return false;
      const attempt = beginImprove({
        courseId: getPathSegment(1),
        knowledgeId,
        name,
        mastery,
        returnUrl: location.href
      });
      log.insertLog(
        `「${name}」掌握度 ${mastery}%，低于 ${SMART$1.masteryThreshold}%，开始第 ${attempt} 次掌握度练习..`
      );
      clickEl(button);
      for (let i = 0; i < 30 && !location.pathname.startsWith(MASTERY$2.historyPrefix); i++) {
        await sleep(0.5);
      }
      if (!location.pathname.startsWith(MASTERY$2.historyPrefix)) {
        finishImprove();
        log.insertLog("点击「去提升」后未进入掌握度页面，跳过该知识点", "warning");
        return false;
      }
      const improveButton = await waitFor2(MASTERY$2.historyImprove, 15e3).catch(() => null);
      if (!improveButton) {
        finishImprove();
        log.insertLog("未找到掌握度页面的「去提升」按钮，请手动完成练习", "warning");
        return true;
      }
      clickEl(improveButton);
      return true;
    };
    const improveCurrentPoint = async () => {
      var _a, _b, _c;
      const mastery = parsePercent$1((_a = document.querySelector(MASTERY$2.learnPercent)) == null ? void 0 : _a.textContent);
      if (mastery === null || mastery >= SMART$1.masteryThreshold) return false;
      const name = ((_c = (_b = document.querySelector(".point-title-text")) == null ? void 0 : _b.textContent) == null ? void 0 : _c.trim()) || "当前知识点";
      const blocker = getImproveBlocker();
      if (blocker) {
        log.insertLog(
          `「${name}」掌握度 ${mastery}%，低于 ${SMART$1.masteryThreshold}%，自动练习${blocker}`,
          "warning"
        );
        return false;
      }
      const knowledgeId = getPathSegment(2);
      if (!canImprove$1(knowledgeId, mastery)) return false;
      return startImprove({ knowledgeId, name, mastery });
    };
    const getHomeUrl = () => `${location.origin}${SMART$1.homePrefix}knowledgeStudy/${getPathSegment(1)}/${getPathSegment(3)}`;
    const getLearnUrl = (knowledgeId) => `${location.origin}${SMART$1.studyPrefix}${getPathSegment(2)}/${knowledgeId}/${getPathSegment(3)}`;
    const continueMasteryScan = async () => {
      const courseId = getPathSegment(2);
      const scan = getScan(courseId);
      if (!scan || scan.mode !== "page" || isCourseQueueRunningHere()) return false;
      let cards = [];
      for (let i = 0; i < 40 && !cards.length; i++) {
        cards = readKnowledgeCards();
        if (!cards.length) await sleep(0.5);
      }
      if (!cards.length) {
        endScan();
        log.insertLog("未读取到课程知识点列表，掌握度检查已取消", "warning");
        return true;
      }
      const target = pickImproveTarget(courseId, cards);
      if (target) {
        log.insertLog(`「${target.name}」掌握度 ${target.mastery}%，即将进入学习页进行掌握度练习..`);
        await sleep(2);
        location.href = getLearnUrl(target.id);
        return true;
      }
      endScan();
      const low = cards.filter(isLowMastery$1);
      if (low.length) {
        const names2 = low.slice(0, 5).map((card) => `${card.name}（${card.mastery}%）`).join("、");
        log.insertLog(
          `所有必学章节已完成，但 ${low.length} 个知识点掌握度仍低于 ${SMART$1.masteryThreshold}%：${names2}${low.length > 5 ? " 等" : ""}。重复练习未能提升，请查看作答解析后手动练习`,
          "warning"
        );
      } else {
        log.insertLog(`所有必学章节已完成，全部知识点掌握度均不低于 ${SMART$1.masteryThreshold}%！`);
      }
      return true;
    };
    const dismissPopups = () => {
      const noteDialog = document.querySelector(".read-note-dialog");
      if (noteDialog && getComputedStyle(noteDialog).display !== "none") {
        const btn = noteDialog.querySelector("button");
        if (btn) {
          clickEl(btn);
          log.insertLog("已关闭阅读提示弹窗");
        }
      }
    };
    const watchUrlChange2 = () => {
      if (urlWatcher) clearInterval(urlWatcher);
      let prevUrl = location.href;
      urlWatcher = setInterval(() => {
        if (location.href === prevUrl) return;
        prevUrl = location.href;
        if (location.href.includes("/learnPage")) {
          log.insertLog("检测到页面切换，重新初始化..");
          doWork();
        }
      }, 1500);
    };
    const start2 = async () => {
      log.insertLog("进入智慧树新形态课程学习页面，脚本开始工作..");
      setting.tabIndex = "1";
      if (location.href.includes("/singleCourse")) {
        if (await continueMasteryScan()) return;
        log.insertLog("请点击任意章节开始学习，进入学习页后将自动处理..", "warning");
        await new Promise((resolve) => {
          const timer = setInterval(() => {
            if (!location.href.includes("/learnPage")) return;
            clearInterval(timer);
            resolve();
          }, 1e3);
        });
        log.insertLog("已进入学习页，开始自动学习..");
      }
      await sleep(6);
      dismissPopups();
      try {
        await waitFor2(".section-item-collapse-info", 15e3);
      } catch {
        log.insertLog("等待章节列表加载超时..", "warning");
      }
      watchUrlChange2();
      await doWork();
    };
    start2();
  };
  const studyPlusLogic = () => {
    const log = useLogStore();
    const setting = useSettingStore();
    let videoEl = null;
    let quizTimer = null;
    let finishTimer = null;
    let visibilityTimer = null;
    let isSwitching = false;
    let isAllFinished = false;
    let isHandlingQuiz = false;
    let visibilityWarned = false;
    const waitFor2 = (target, timeout = 1e4, interval = 300) => {
      return new Promise((resolve, reject) => {
        const startTime = Date.now();
        const check = setInterval(() => {
          const result = typeof target === "function" ? target() : document.querySelector(target);
          if (result) {
            clearInterval(check);
            resolve(result);
            return;
          }
          if (Date.now() - startTime > timeout) {
            clearInterval(check);
            reject(new Error("等待页面内容加载超时"));
          }
        }, interval);
      });
    };
    const clickEl = async (el) => {
      var _a, _b, _c;
      if (!el) return false;
      (_a = el.scrollIntoView) == null ? void 0 : _a.call(el, { behavior: "smooth", block: "center" });
      await sleep(0.2);
      (_b = el.click) == null ? void 0 : _b.call(el);
      (_c = el.dispatchEvent) == null ? void 0 : _c.call(el, new MouseEvent("click", { bubbles: true }));
      return true;
    };
    const getCourseName = () => {
      var _a, _b;
      const text = (_b = (_a = document.querySelector(".top-back-box > span:nth-child(2), .course-name")) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim();
      return (text == null ? void 0 : text.replace(/^课程名称[:：]\s*/, "")) || "未知课程";
    };
    const getChapterItems = () => Array.from(document.querySelectorAll(".child-main")).filter(
      (el) => {
        var _a;
        return (_a = el.parentElement) == null ? void 0 : _a.querySelector(".child-time");
      }
    );
    const getCurrentChapter = () => getChapterItems().find((el) => el.classList.contains("current"));
    const getChapterName = (item) => {
      var _a, _b;
      return ((_b = (_a = item == null ? void 0 : item.parentElement) == null ? void 0 : _a.textContent) == null ? void 0 : _b.replace(/\s+/g, " ").trim()) || "未知章节";
    };
    const isChapterFinished = (item) => {
      var _a;
      return !!((_a = item == null ? void 0 : item.parentElement) == null ? void 0 : _a.querySelector(".finish-icon"));
    };
    const getNextChapter = () => {
      const items = getChapterItems().filter((item) => !isChapterFinished(item));
      if (!items.length) return null;
      const current = getCurrentChapter();
      const currentIndex = items.indexOf(current);
      return currentIndex >= 0 ? items[currentIndex + 1] : items[0];
    };
    const cleanupVideo = () => {
      if (!videoEl) return;
      videoEl.onpause = null;
      videoEl.onended = null;
      videoEl = null;
    };
    const handleQuizDialog = async () => {
      if (isHandlingQuiz) return;
      const dialog = document.querySelector(".ai-test-question-wrapper");
      if (!dialog) return;
      isHandlingQuiz = true;
      try {
        const done = dialog.querySelector(".done");
        const closeBtn = dialog.querySelector(".close-box");
        if (done) {
          await clickEl(closeBtn);
          return;
        }
        log.insertLog("检测到随堂练习弹窗，查询本地答案..");
        const options = Array.from(dialog.querySelectorAll(".options .option"));
        if (options.length) {
          const captchaPassed = await waitForYidun(log);
          if (!captchaPassed) return;
          const titleEl = dialog.querySelector(".question-name, .title, .question-title, .stem");
          const title = String(titleEl && titleEl.textContent || "").replace(/\s+/g, " ").trim();
          const optionTexts = options.map((option) => String(option.textContent || "").replace(/\s+/g, " ").trim());
          let answerData = await getAccurateAnswer({ title, optionsText: optionTexts, type: "0", refer: location.href });
          if (!answerData || answerData.code !== 1 || !answerData.data.answer.length) {
            answerData = await getAIAnswer({ title, optionsText: optionTexts, type: "0", refer: location.href });
          }
          const helper = getCustomQuestionMatcher();
          const indexes = answerData && answerData.code === 1 ? Array.from(new Set(answerData.data.answer.flatMap((answer) => helper.findMatchedOptionIndexes(answer, optionTexts)))) : [];
          if (indexes.length !== 1) {
            log.insertLog("随堂练习没有可靠答案，保留弹窗供手动作答", "warning");
            return;
          }
          await sleep(1);
          await clickEl(options[indexes[0]]);
          await sleep(1);
        }
        await sleep(1);
        await clickEl(document.querySelector(".submit-btn .submits"));
        await sleep(1);
        await clickEl(closeBtn);
        log.insertLog("随堂练习弹窗已按本地答案处理");
      } finally {
        await sleep(1);
        isHandlingQuiz = false;
      }
    };
    const fixControls = () => {
      const bar = document.querySelector(".controlsBar");
      if (!bar) return;
      bar.style.display = "block";
      bar.style.zIndex = "2";
    };
    const playVideo = async () => {
      cleanupVideo();
      try {
        fixControls();
        videoEl = await waitFor2(() => {
          const media = document.querySelector("video, audio");
          return (media == null ? void 0 : media.src) ? media : null;
        }, 15e3);
        videoEl.currentTime = Math.max(videoEl.currentTime, 1);
        videoEl.volume = 0;
        videoEl.muted = true;
        applyZhsPlaybackRate(videoEl, setting, log);
        log.insertLog(`正在学习：${getChapterName(getCurrentChapter())}`);
        videoEl.play().catch(() => {
        });
        videoEl.onpause = () => {
          if (!videoEl || videoEl.ended || isSwitching || isHandlingQuiz) return;
          if (document.querySelector(".ai-test-question-wrapper")) return;
          setTimeout(() => {
            var _a;
            return (_a = videoEl == null ? void 0 : videoEl.play) == null ? void 0 : _a.call(videoEl).catch(() => {
            });
          }, 1e3);
        };
        videoEl.onended = async () => {
          if (isSwitching) return;
          await sleep(2);
          await nextChapter();
        };
      } catch (error) {
        log.insertLog(`${error.message || "视频加载失败"}，尝试切换下一节..`, "warning");
        await sleep(2);
        await nextChapter();
      }
    };
    const nextChapter = async () => {
      if (isSwitching || isAllFinished) return;
      if (!setting.config.basicConfig.autoChangeChapter.value) {
        log.insertLog(
          "自动切换章节未开启，前往<span class='module'>设置</span>模块中更改",
          "warning"
        );
        return;
      }
      isSwitching = true;
      cleanupVideo();
      const next = getNextChapter();
      if (!next) {
        isAllFinished = true;
        clearInterval(finishTimer);
        finishTimer = null;
        log.insertLog("所有章节视频已完成！");
        isSwitching = false;
        return;
      }
      log.insertLog(`跳转到: ${getChapterName(next)}`);
      await clickEl(next);
      await sleep(5);
      isSwitching = false;
      playVideo();
    };
    const startPolling = () => {
      quizTimer = setInterval(handleQuizDialog, 3e3);
      finishTimer = setInterval(() => {
        if (isSwitching) return;
        const current = getCurrentChapter();
        if (current && isChapterFinished(current)) nextChapter();
      }, 2e3);
      visibilityTimer = setInterval(() => {
        if (document.visibilityState === "hidden" && !visibilityWarned) {
          visibilityWarned = true;
          log.insertLog("页面未保持前台，学习流程可能无法正常推进..", "alert");
        } else if (document.visibilityState === "visible") {
          visibilityWarned = false;
        }
      }, 1e3);
    };
    const start2 = async () => {
      log.insertLog(`进入智慧树新共享课学习页面（${getCourseName()}），脚本开始工作..`);
      setting.tabIndex = "1";
      await sleep(5);
      try {
        await waitFor2(".child-main", 2e4);
      } catch {
        log.insertLog("等待章节列表加载超时，尝试继续处理..", "warning");
      }
      document.querySelectorAll(".el-overlay,.el-dialog").forEach((dialog) => {
        dialog.style.display = "none";
      });
      startPolling();
      playVideo();
    };
    start2();
    return () => {
      cleanupVideo();
      if (quizTimer) clearInterval(quizTimer);
      if (finishTimer) clearInterval(finishTimer);
      if (visibilityTimer) clearInterval(visibilityTimer);
    };
  };
  class OptionMatcher extends BasicQuestionHandler {
    constructor() {
      super(...arguments);
      this.match = (answer, optionTexts) => this.findMatchedOptionIndexes(answer, optionTexts);
      this.judge = (text) => this.readJudgeText(text);
    }
  }
  const TYPE_TEXT_MAP = [
    { keywords: ["多选", "多项"], type: "多选题" },
    { keywords: ["判断", "是非"], type: "判断题" },
    { keywords: ["填空"], type: "填空题" },
    { keywords: ["简答"], type: "简答题" },
    { keywords: ["论述"], type: "论述题" },
    { keywords: ["计算"], type: "计算题" },
    { keywords: ["单选", "单项"], type: "单选题" }
  ];
  const QUESTION_TYPE_CODE_MAP = {
    单选题: "0",
    单项选择题: "0",
    单选: "0",
    多选题: "1",
    多项选择题: "1",
    多选: "1",
    填空题: "2",
    填空: "2",
    判断题: "3",
    判断: "3",
    是非题: "3",
    简答题: "4",
    简答: "4",
    名词解释: "5",
    论述题: "6",
    论述: "6",
    计算题: "7",
    计算: "7"
  };
  const isRecord$2 = (value) => typeof value === "object" && value !== null;
  const isUnknownArray = (value) => Array.isArray(value);
  const isClickable$1 = (element) => !!element && typeof Reflect.get(element, "click") === "function";
  const readMasteryNumber = () => {
    var _a;
    return parseInt(((_a = document.querySelector(".questionContent .letterSortNum")) == null ? void 0 : _a.textContent) || "", 10);
  };
  const waitStableMasteryNumber = async () => {
    const startTime = Date.now();
    let last = readMasteryNumber();
    let since = Date.now();
    while (Date.now() - startTime < 1e4) {
      await sleep(0.1);
      const current = readMasteryNumber();
      if (!Object.is(current, last)) {
        last = current;
        since = Date.now();
      } else if (!Number.isNaN(current) && Date.now() - since >= 1e3) {
        return current;
      }
    }
    return last;
  };
  const readId = (value) => typeof value === "string" || typeof value === "number" ? value : void 0;
  const isPageRequest = (value) => typeof value === "function";
  const readAnswerResponse = (response) => {
    if (!isRecord$2(response)) return { code: 0, msg: "接口返回数据格式不正确", answer: [], remainCount: null };
    const data = isRecord$2(response.data) ? response.data : {};
    const remain = data.remainCount;
    return {
      code: typeof response.code === "number" ? response.code : 0,
      msg: typeof response.msg === "string" ? response.msg : "",
      answer: isUnknownArray(data.answer) ? data.answer.filter((item) => typeof item === "string") : [],
      remainCount: typeof remain === "number" || typeof remain === "string" ? remain : null
    };
  };
  const PROFILES = [
    {
      name: "新形态正式考试",
      root: ".question-area-content",
      type: [
        "div.flex.items-center.mb-\\[16px\\]",
        "[class*='question-type']",
        "[class*='mb-[16px]']"
      ],
      title: [
        "div.flex-1 .mb-\\[32px\\] .text-mainText.font-medium",
        ".text-mainText.font-medium",
        "[class*='text-mainText'][class*='font-medium']",
        "[class*='question'][class*='title']"
      ],
      options: [
        "label.user-select.group",
        "label[class*='user-select']",
        "label.group",
        "[role='radio']",
        "[role='checkbox']"
      ],
      beforeParse: async () => {
        var _a;
        const firstButton = document.querySelector(".grid.grid-cols-7 > button") || Array.from(document.querySelectorAll("button")).find(
          (button) => {
            var _a2;
            return ((_a2 = button.textContent) == null ? void 0 : _a2.trim()) === "1";
          }
        );
        if (isClickable$1(firstButton)) {
          firstButton.click();
        }
        const startTime = Date.now();
        while (Date.now() - startTime < 1e4) {
          const root = document.querySelector(".question-area-content");
          if ((_a = root == null ? void 0 : root.textContent) == null ? void 0 : _a.trim()) return;
          await sleep(0.3);
        }
      },
      nextButton: () => Array.from(document.querySelectorAll("button")).find(
        (button) => {
          var _a;
          return (_a = button.textContent) == null ? void 0 : _a.includes("下一题");
        }
      ),
      useAnswerSheet: true
    },
    {
      name: "新形态作业考试",
      root: ".questionBox",
      type: ".questionTit",
      title: ".questionContent",
      options: ".optionUl label",
      nextButton: "span.Topicswitchingbtn:nth-child(2)"
    },
    {
      name: "新形态掌握度",
      root: ".questionContent",
      // 题型只写在题号上。.questionName 还包着题干，「计算机」会先命中「计算」
      type: ".letterSortNum",
      title: ".questionName .centent-pre",
      options: ".radio-view li.clearfix, .checkbox-views label.el-checkbox, .fillAnswer",
      // 最后一题时按钮仍在，只是多了 noNext 类
      nextButton: () => {
        const button = document.querySelector(".pre-next .next-topic");
        return button && !button.classList.contains("noNext") ? button : null;
      },
      submitButton: ".reviewDone",
      // 平台接口偶发超时，点击提交后页面不跳转，需要重新点击
      retrySubmit: 3,
      useExamPageApi: true,
      // 停在上次浏览的题目时要翻回第一题，否则前面的题目会漏答
      beforeAnswer: async () => {
        if (await waitStableMasteryNumber() === 1) return;
        const firstSheetNode = Array.from(
          document.querySelectorAll(".sheet-box .el-tree-node__children .el-tree-node__content")
        ).find((node) => {
          var _a, _b;
          return ((_b = (_a = node.querySelector(".font-sec-style-node")) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim()) === "1";
        });
        if (firstSheetNode instanceof HTMLElement) {
          firstSheetNode.click();
          if (await waitStableMasteryNumber() === 1) return;
        }
        for (let i = 0; i < 200; i++) {
          const current = readMasteryNumber();
          const prevButton = document.querySelector(".pre-next .pre-topic");
          if (current === 1 || !isClickable$1(prevButton)) return;
          prevButton.click();
          for (let j = 0; j < 30 && readMasteryNumber() === current; j++) {
            await sleep(0.1);
          }
          if (readMasteryNumber() === current) return;
        }
      },
      // 选中选项只更新页面数据，平台在切换题目时才保存上一题。最后一题后面没有下一题，不翻走就一直是未作答，提交会被拒绝
      afterAnswer: async () => {
        const prevButton = document.querySelector(".pre-next .pre-topic");
        if (!isClickable$1(prevButton) || /nopre/i.test(prevButton.className)) return;
        const current = readMasteryNumber();
        prevButton.click();
        for (let i = 0; i < 30 && readMasteryNumber() === current; i++) {
          await sleep(0.1);
        }
      }
    },
    {
      name: "AI掌握度",
      root: ".exam-item",
      type: ".quest-type",
      title: ".quest-title .option-name",
      options: "label",
      submitButton: ".header .submit"
    }
  ];
  const smartAnswerLogic = async () => {
    var _a, _b, _c;
    const log = useLogStore();
    const setting = useSettingStore();
    const questionStore = useQuestionStore();
    const optionMatcher = new OptionMatcher();
    if (!setting.config.basicConfig.autoAnswer.value) {
      log.insertLog(
        `自动答题已关闭，请前往<span class='module'>设置</span>模块中更改`
      );
      return;
    }
    const cleanText = (text = "") => String(text ?? "").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
    const normalize = (text = "") => cleanText(text).replace(/^[A-Z][.、．]\s*/i, "").replace(/[^\p{L}\p{N}√×]/gu, "").toLowerCase();
    const htmlOf = (el) => (el == null ? void 0 : el.innerHTML) || (el == null ? void 0 : el.textContent) || "";
    const imageTagOf = (img) => {
      const src = img.getAttribute("src");
      if (!src) return "";
      try {
        return `<img src="${new URL(src, location.href).href}"/>`;
      } catch {
        return "";
      }
    };
    const richTextOf = (root) => {
      const clone = root.cloneNode(true);
      if (!(clone instanceof Element)) return cleanText(root.textContent);
      clone.querySelectorAll("img").forEach((img) => img.replaceWith(imageTagOf(img)));
      return (clone.textContent || "").replace(/\s+/g, " ").trim();
    };
    const richTextOfHtml = (html) => richTextOf(new DOMParser().parseFromString(String(html ?? ""), "text/html").body);
    const hasOptionContent = (option) => !!cleanText(option.textContent) || !!option.querySelector("img");
    const optionTextOf = (option) => {
      var _a2;
      const text = richTextOf(option);
      const letter = cleanText((_a2 = option.querySelector(".letterSort")) == null ? void 0 : _a2.textContent);
      return letter && text.startsWith(letter) ? text.slice(letter.length).trim() : text;
    };
    const getByKeys = (obj, keys) => {
      if (!isRecord$2(obj)) return "";
      const key = keys.find((item) => obj[item] != null && obj[item] !== "");
      return key ? obj[key] : "";
    };
    const parseJsonLike = (value) => {
      if (typeof value !== "string") return value;
      const text = value.trim();
      if (!/^[\[{]/.test(text)) return value;
      try {
        const parsed = JSON.parse(text);
        return parsed;
      } catch {
        return value;
      }
    };
    const normalizePayload = (payload) => {
      const visited = /* @__PURE__ */ new WeakSet();
      const normalizeNode = (node) => {
        const parsed = parseJsonLike(node);
        if (!isRecord$2(parsed)) return parsed;
        if (visited.has(parsed)) return parsed;
        visited.add(parsed);
        if (isUnknownArray(parsed)) return parsed.map(normalizeNode);
        Object.keys(parsed).forEach((key) => {
          parsed[key] = normalizeNode(parsed[key]);
        });
        return parsed;
      };
      return normalizeNode(payload);
    };
    const normalizeOption = (option) => ({
      text: cleanText(
        getByKeys(option, [
          "option",
          "content",
          "optionContent",
          "optionText",
          "optionName",
          "optionTitle",
          "answer",
          "answerContent",
          "answerText",
          "name",
          "text",
          "title",
          "label",
          "value"
        ])
      ),
      html: String(
        getByKeys(option, ["content", "optionContent", "optionName", "name", "text"]) || ""
      )
    });
    const extractOptionList = (obj) => {
      const optionList = getByKeys(obj, [
        "questionOptions",
        "questionOption",
        "options",
        "optionList",
        "questionOptionList",
        "questionOptionDTOList",
        "questionOptionsList",
        "optionContentList",
        "answerOptions",
        "answerOptionList",
        "answerList",
        "answerDtos",
        "answerDTOList",
        "answers",
        "optionVos",
        "optionVOList",
        "items"
      ]);
      if (!isUnknownArray(optionList)) return [];
      return optionList.map(normalizeOption).filter((option) => option.text);
    };
    const normalizeApiType = (typeText) => {
      const text = String(typeText || "");
      const matched = TYPE_TEXT_MAP.find(
        ({ keywords }) => keywords.some((keyword) => text.includes(keyword))
      );
      if (matched) return matched.type;
      if (QUESTION_TYPE_CODE_MAP[text]) return text;
      const codeMap = {
        1: "单选题",
        2: "多选题",
        3: "判断题",
        4: "填空题",
        5: "简答题",
        14: "判断题"
      };
      return codeMap[text] || "单选题";
    };
    const collectAnswerSheetMetaQuestions = (payload) => {
      const normalizedPayload = normalizePayload(payload);
      const data = isRecord$2(normalizedPayload) ? normalizedPayload.data : null;
      const parts = isRecord$2(data) ? data.partSheetVos : null;
      if (!isUnknownArray(parts)) return [];
      return parts.filter(isRecord$2).flatMap(
        (part) => (isUnknownArray(part.questionSheetVos) ? part.questionSheetVos : []).filter(isRecord$2).map((question) => ({
          type: normalizeApiType(question.questionType || part.name),
          sort: Number(question.sort) || 0,
          questionId: readId(question.questionId),
          version: question.version,
          partName: part.name
        }))
      ).sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));
    };
    const collectAnswerSheetQuestions = (payload) => {
      const metaQuestions = collectAnswerSheetMetaQuestions(payload);
      if (metaQuestions.length) return metaQuestions;
      const questions2 = [];
      const visited = /* @__PURE__ */ new WeakSet();
      const normalizedPayload = normalizePayload(payload);
      const titleKeys = [
        "questionName",
        "questionTitle",
        "questionContent",
        "questionContentText",
        "questionText",
        "questionStem",
        "questionStemContent",
        "questionStemRich",
        "questionStemRichText",
        "questionDescribe",
        "questionDesc",
        "questionBody",
        "stemContent",
        "stemText",
        "stem",
        "title",
        "name",
        "content",
        "contentText",
        "topicContent",
        "topicName"
      ];
      const typeKeys = [
        "questionTypeName",
        "questionType",
        "questionTypeStr",
        "questionTypeText",
        "questionTypeCode",
        "questionTypeId",
        "questionTypeDto",
        "questionTypeDTO",
        "typeName",
        "type"
      ];
      const walk = (node) => {
        if (!isRecord$2(node)) return;
        if (visited.has(node)) return;
        visited.add(node);
        if (isUnknownArray(node)) {
          node.forEach(walk);
          return;
        }
        const rawTitle = getByKeys(node, titleKeys);
        const title = cleanText(
          typeof rawTitle === "object" ? getByKeys(rawTitle, ["name", "title", "content", "text", "value"]) : rawTitle
        );
        const options = extractOptionList(node);
        if (title && (options.length || title.length > 6)) {
          const optionsObject = {};
          options.forEach((option) => {
            optionsObject[option.text] = option.html || option.text;
          });
          const typeValue = getByKeys(node, typeKeys);
          questions2.push({
            type: normalizeApiType(
              typeof typeValue === "object" ? getByKeys(typeValue, ["name", "title", "text", "value", "code", "id"]) : typeValue
            ),
            title,
            optionsText: options.map((option) => option.text),
            options: optionsObject
          });
        }
        Object.values(node).forEach(walk);
      };
      walk(normalizedPayload);
      const seen = /* @__PURE__ */ new Set();
      return questions2.filter((question) => {
        const key = `${question.title}|${(question.optionsText ?? []).join("|")}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    };
    const pageWindow = _unsafeWindow || window;
    const readAnswerSheetPayload = () => Reflect.get(pageWindow, "__ABC_ZHS_ANSWER_SHEET__");
    const findExamPageVm = () => {
      let node = pageWindow.document.querySelector(".questionContent");
      while (node) {
        const vm = Reflect.get(node, "__vue__");
        if (isRecord$2(vm) && isRecord$2(vm.sheetData) && isRecord$2(vm.$api)) {
          const route = vm.$route;
          return {
            sheetData: vm.sheetData,
            baseInfor: isRecord$2(vm.baseInfor) ? vm.baseInfor : {},
            routeQuery: isRecord$2(route) && isRecord$2(route.query) ? route.query : {},
            api: vm.$api
          };
        }
        node = node.parentElement;
      }
      return null;
    };
    const readSheetItems = (vm) => {
      const parts = isUnknownArray(vm.sheetData.partSheetVos) ? vm.sheetData.partSheetVos.filter(isRecord$2) : [];
      return parts.flatMap(
        (part) => isUnknownArray(part.questionSheetVos) ? part.questionSheetVos.filter(isRecord$2) : []
      );
    };
    const waitForExamPageVm = async () => {
      const startTime = Date.now();
      while (Date.now() - startTime < 1e4) {
        const vm = findExamPageVm();
        if (vm && readSheetItems(vm).length) return vm;
        await sleep(0.3);
      }
      return null;
    };
    const loadExamPageQuestions = async () => {
      const vm = await waitForExamPageVm();
      const request2 = vm == null ? void 0 : vm.api.getExamQuestionInfo;
      if (!vm || !isPageRequest(request2)) return [];
      const examTestId = vm.baseInfor.examTestId ?? vm.routeQuery.examTestId;
      const examPaperId = vm.baseInfor.examPaperId ?? vm.routeQuery.examPaperId;
      const sheetItems = readSheetItems(vm);
      const result = [];
      for (const item of sheetItems) {
        const params = pageWindow.JSON.parse(
          JSON.stringify({ examTestId, examPaperId, questionId: item.questionId, version: item.version })
        );
        let response = null;
        try {
          response = await request2.call(vm.api, params);
        } catch {
          response = null;
        }
        const data = isRecord$2(response) && response.code === 0 && isRecord$2(response.data) ? response.data : null;
        if (!data) return [];
        const options = (isUnknownArray(data.optionVos) ? data.optionVos.filter(isRecord$2) : []).sort((a, b) => Number(a.sort) - Number(b.sort)).map((option) => ({ text: richTextOfHtml(option.content), html: String(option.content ?? "") })).filter((option) => option.text);
        const optionsObject = {};
        options.forEach((option) => {
          optionsObject[option.text] = option.html || option.text;
        });
        result.push({
          type: normalizeApiType(data.questionTypeName || data.questionType),
          title: cleanText(data.content),
          optionsText: options.map((option) => option.text),
          options: optionsObject,
          questionId: readId(item.questionId)
        });
        await sleep(0.2);
      }
      return result;
    };
    const waitForAnswerSheetQuestions = async () => {
      const cached = readAnswerSheetPayload();
      if (cached) {
        return collectAnswerSheetQuestions(cached);
      }
      return new Promise((resolve) => {
        const timer = setTimeout(() => resolve([]), 1e4);
        pageWindow.addEventListener(
          "ABC_ZHS_ANSWER_SHEET",
          (event) => {
            clearTimeout(timer);
            resolve(collectAnswerSheetQuestions(Reflect.get(event, "detail")));
          },
          { once: true }
        );
      });
    };
    const describePayloadShape = (payload) => {
      const normalizedPayload = normalizePayload(payload);
      const topKeys = isRecord$2(normalizedPayload) ? Object.keys(normalizedPayload).slice(0, 12) : [];
      const candidateKeys = [];
      const visited = /* @__PURE__ */ new WeakSet();
      const walk = (node) => {
        if (!isRecord$2(node) || candidateKeys.length >= 5) return;
        if (visited.has(node)) return;
        visited.add(node);
        if (isUnknownArray(node)) {
          node.slice(0, 5).forEach(walk);
          return;
        }
        const keys = Object.keys(node);
        if (keys.some((key) => /question|option|answer|stem|title|content/i.test(key))) {
          candidateKeys.push(keys.slice(0, 16).join(","));
        }
        Object.values(node).forEach(walk);
      };
      walk(normalizedPayload);
      return {
        topKeys,
        candidateKeys
      };
    };
    const toSelectorList = (selectors) => typeof selectors === "string" ? [selectors].filter(Boolean) : selectors;
    const queryAllSafe = (root, selectors) => {
      const results = [];
      toSelectorList(selectors).forEach((selector) => {
        try {
          results.push(...root.querySelectorAll(selector));
        } catch {
        }
      });
      return Array.from(new Set(results));
    };
    const queryOneSafe = (root, selectors) => queryAllSafe(root, selectors)[0] || null;
    const EXPLICIT_TYPE_RE = /(单选题|多选题|判断题|是非题|填空题|简答题|论述题|计算题|名词解释)/;
    const resolveType = (root, profile2) => {
      var _a2;
      const rawText = ((_a2 = queryOneSafe(root, profile2.type)) == null ? void 0 : _a2.textContent) || root.textContent || "";
      const explicit = rawText.match(EXPLICIT_TYPE_RE);
      if (explicit) return explicit[1] === "是非题" ? "判断题" : explicit[1];
      const matched = TYPE_TEXT_MAP.find(
        ({ keywords }) => keywords.some((keyword) => rawText.includes(keyword))
      );
      return (matched == null ? void 0 : matched.type) || "单选题";
    };
    const toApiQuestion = (question) => ({
      ...question,
      type: QUESTION_TYPE_CODE_MAP[question.type] || question.type || "999"
    });
    const getActiveProfile = async () => {
      const startTime = Date.now();
      while (Date.now() - startTime < 2e4) {
        const profile2 = PROFILES.find((item) => document.querySelector(item.root));
        if (profile2) return profile2;
        await sleep(0.3);
      }
      return null;
    };
    const waitForQuestionTitle = async (profile2, timeout = 1e4) => {
      var _a2;
      const startTime = Date.now();
      while (Date.now() - startTime < timeout) {
        const root = document.querySelector(profile2.root);
        if (root && cleanText((_a2 = queryOneSafe(root, profile2.title)) == null ? void 0 : _a2.textContent)) return;
        await sleep(0.3);
      }
    };
    const parseQuestions = (profile2) => {
      const roots = Array.from(document.querySelectorAll(profile2.root));
      return roots.map((root) => {
        const optionEls = queryAllSafe(root, profile2.options).filter(hasOptionContent);
        const optionsText = optionEls.map(optionTextOf);
        const options = {};
        optionEls.forEach((option, index) => {
          options[optionsText[index]] = htmlOf(option);
        });
        const titleEl = queryOneSafe(root, profile2.title);
        let title = cleanText(htmlOf(titleEl));
        if (!title) {
          const optionTextSet = new Set(optionsText.map((option) => normalize(option)));
          title = queryAllSafe(root, "div, p, span").filter((el) => el.getClientRects().length > 0).map((el) => cleanText(el.textContent)).filter((text) => text.length > 4).filter((text) => !optionTextSet.has(normalize(text))).filter(
            (text) => !TYPE_TEXT_MAP.some(
              ({ keywords }) => keywords.some((keyword) => text === keyword || text === `${keyword}题`)
            )
          ).sort((a, b) => b.length - a.length)[0] || "";
        }
        return {
          element: root,
          type: resolveType(root, profile2),
          title,
          optionsText,
          options,
          optionEls,
          answer: { code: -1, answer: [] },
          workType: "zhs",
          refer: location.href,
          id: "zhs"
        };
      });
    };
    const isChoiceType = (type) => ["单选题", "多选题", "判断题"].includes(type);
    const isTextInput = (el) => el instanceof HTMLTextAreaElement || el instanceof HTMLInputElement && ["text", ""].includes(el.getAttribute("type") ?? "");
    const findTextInputs = (question) => question.element === document ? [] : Array.from(question.element.querySelectorAll("input, textarea")).filter(isTextInput);
    const fillBlank = (question, answers) => {
      const inputs = findTextInputs(question);
      if (!inputs.length) return false;
      inputs.forEach((input, index) => {
        const value = answers[index] || answers[0] || "";
        input.value = value;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
        input.dispatchEvent(new KeyboardEvent("keyup", { bubbles: true }));
      });
      return true;
    };
    const isOptionChecked = (option) => {
      var _a2;
      return option.classList.contains("is-checked") || option.getAttribute("aria-checked") === "true" || ((_a2 = option.querySelector("input")) == null ? void 0 : _a2.checked) === true || !!option.querySelector(".el-checkbox__input.is-checked, .el-radio__input.is-checked");
    };
    const getOptionEls = (question) => {
      var _a2;
      return ((_a2 = question.optionEls) == null ? void 0 : _a2.length) ? question.optionEls : Array.from(
        question.element.querySelectorAll(
          ".optionUl label, label.user-select.group, .radio-view li.clearfix, .checkbox-views label.el-checkbox, label, [role='radio'], [role='checkbox']"
        )
      ).filter(hasOptionContent);
    };
    const matchOptionIndexes = (optionTexts, answers) => Array.from(new Set(answers.flatMap((answer) => optionMatcher.match(answer, optionTexts))));
    const findChoiceTargets = (question, optionEls, answers) => {
      const optionTexts = optionEls.map(optionTextOf);
      if (question.type === "判断题") {
        const judgement = answers.length ? optionMatcher.judge(answers[0]) : null;
        const matched = judgement ? optionEls.filter((_, index) => optionMatcher.judge(optionTexts[index]) === judgement) : [];
        if (matched.length === 1) return matched;
      }
      const indexes = matchOptionIndexes(optionTexts, answers);
      if (question.type !== "多选题" && indexes.length !== 1) return [];
      return indexes.map((index) => optionEls[index]);
    };
    const isAnswerTypeMismatch = (question, answers) => {
      const optionEls = getOptionEls(question);
      const hitCount = matchOptionIndexes(optionEls.map(optionTextOf), answers).length;
      if (question.type === "多选题") return hitCount === 1;
      if (question.type !== "单选题" && question.type !== "判断题") return false;
      if (findChoiceTargets(question, optionEls, answers).length) return false;
      return hitCount > 1;
    };
    const fillChoice = async (question, answers) => {
      const optionEls = getOptionEls(question);
      const targets = findChoiceTargets(question, optionEls, answers);
      for (const option of targets) {
        if (isOptionChecked(option)) continue;
        const clickTarget = option.querySelector(".el-checkbox__input, .el-radio__input") || option;
        if (isClickable$1(clickTarget)) clickTarget.click();
        await sleep(0.2);
      }
      return targets.length > 0;
    };
    const fillQuestion = async (question) => {
      var _a2;
      const answers = ((_a2 = question.answer) == null ? void 0 : _a2.answer) || [];
      if (!answers.length) return false;
      if (isChoiceType(question.type)) return fillChoice(question, answers);
      return fillBlank(question, answers);
    };
    const searchAndFill = async (question) => {
      const { answerMode } = setting.config.basicConfig;
      const mode = answerMode.value;
      let handled = false;
      const apiQuestion = toApiQuestion(question);
      if (mode !== "ai") {
        const answerData = readAnswerResponse(await getAccurateAnswer(apiQuestion));
        if (answerData.remainCount !== null) setting.userInfo.remainCount = answerData.remainCount;
        if (answerData.code === 1) {
          if (!isChoiceType(question.type) || findChoiceTargets(question, getOptionEls(question), answerData.answer).length > 0) {
            question.answer = { code: 1, answer: answerData.answer };
            saveAnswerRecord({
              question: apiQuestion,
              answer: answerData.answer,
              source: "accurate"
            });
            handled = true;
          }
        } else if (mode === "questionBank") {
          question.answer = { code: answerData.code, answer: [answerData.msg] };
          handled = true;
        }
      }
      if (!handled) {
        if (isChoiceType(question.type) || findTextInputs(question).length) {
          const aiAnswerData = readAnswerResponse(await getAIAnswer(apiQuestion));
          if (aiAnswerData.code === 1) {
            if (isChoiceType(question.type) && !findChoiceTargets(question, getOptionEls(question), aiAnswerData.answer).length) {
              question.answer = { code: -1004, answer: ["AI 答案无法与当前选项匹配"] };
              return false;
            }
            question.answer = { code: 2, answer: aiAnswerData.answer };
            if (aiAnswerData.remainCount !== null) setting.userInfo.remainCount = aiAnswerData.remainCount;
            saveAnswerRecord({
              question: apiQuestion,
              answer: aiAnswerData.answer,
              source: "ai"
            });
          } else {
            question.answer = { code: aiAnswerData.code, answer: [aiAnswerData.msg] };
          }
        } else {
          question.answer = { code: -1, answer: ["该题型不支持AI答题"] };
        }
      }
      if ([1, 2].includes(question.answer.code)) {
        const filled = await fillQuestion(question);
        if (!filled) question.answer.code = 0;
        return filled;
      }
      return false;
    };
    const isVisible2 = (el) => !!el && el.getClientRects().length > 0;
    const clickSubmitConfirm = async () => {
      const startTime = Date.now();
      while (Date.now() - startTime < 3e3) {
        const dialogs = Array.from(
          document.querySelectorAll(".el-message-box, .el-dialog, .el-popconfirm, [role='dialog']")
        ).filter(isVisible2);
        const confirmButton = dialogs.flatMap((dialog) => Array.from(dialog.querySelectorAll("button"))).filter(isVisible2).find(
          (button) => ["确定", "确认", "提交", "确认提交", "确定提交"].includes(cleanText(button.textContent))
        );
        if (confirmButton) {
          confirmButton.click();
          return true;
        }
        await sleep(0.3);
      }
      return false;
    };
    const skipQueueMastery = async (reason) => {
      if (!isCourseQueueRunningHere()) return false;
      const task = getActiveImprove();
      if (!task) return false;
      finishImprove();
      log.insertLog(
        `${reason}，暂时跳过「${task.name}」的掌握度练习，即将返回学习页继续..`,
        "warning"
      );
      await sleep(3);
      location.href = task.returnUrl;
      return true;
    };
    const readUnansweredNumbers = async () => {
      let unanswered = [];
      for (let i = 0; i < 10; i++) {
        const vm = findExamPageVm();
        if (!vm) return [];
        unanswered = readSheetItems(vm).map((item, index) => ({ sort: Number(item.sort) || index + 1, state: item.answerState })).filter((item) => item.state === 1).map((item) => item.sort);
        if (!unanswered.length) return [];
        await sleep(0.3);
      }
      return unanswered;
    };
    const submitIfAllowed = async (profile2) => {
      const { autoSubmit, accuracy } = setting.config.basicConfig;
      const submitButton = profile2.submitButton ? document.querySelector(profile2.submitButton) : null;
      if (!isClickable$1(submitButton)) {
        log.insertLog("已完成全部题目作答，请检查答案后手动提交作业", "warning");
        return;
      }
      if (!autoSubmit.value) {
        log.insertLog(
          "自动提交未开启，请检查答案后手动提交，可前往<span class='module'>设置</span>模块中更改",
          "warning"
        );
        return;
      }
      const unanswered = profile2.useExamPageApi ? await readUnansweredNumbers() : [];
      if (unanswered.length) {
        const reason2 = `第${unanswered.join("、")}题未作答，平台不允许提交`;
        if (await skipQueueMastery(reason2)) return;
        log.insertLog(`${reason2}，请手动作答后提交`, "warning");
        return;
      }
      if (Number(questionStore.accuracy) < Number(accuracy.value)) {
        if (await skipQueueMastery(`正确率小于${String(accuracy.value)}%`)) return;
        log.insertLog(
          `正确率小于${accuracy.value}%，未自动提交，请检查答案后手动提交，如需调整正确率请前往<span class='module'>设置</span>模块中更改`,
          "warning"
        );
        return;
      }
      submitButton.click();
      await sleep(1);
      await clickSubmitConfirm();
      log.insertLog(`正确率大于${accuracy.value}%，已自动提交`);
      if (!profile2.retrySubmit) return;
      const startUrl = location.href;
      for (let attempt = 1; ; attempt++) {
        await sleep(8);
        if (location.href !== startUrl) return;
        const button = profile2.submitButton ? document.querySelector(profile2.submitButton) : null;
        if (!isClickable$1(button)) return;
        if (attempt >= profile2.retrySubmit) break;
        log.insertLog("提交后页面未跳转，正在重新提交..", "warning");
        button.click();
        await sleep(1);
        await clickSubmitConfirm();
      }
      const reason = `已提交${profile2.retrySubmit}次，页面仍未跳转`;
      if (await skipQueueMastery(reason)) return;
      log.insertLog(`${reason}，请查看页面提示后手动提交`, "warning");
    };
    const profile = await getActiveProfile();
    if (!profile) {
      log.insertLog("未识别到支持的题目区域，请确认页面已加载完成..", "warning");
      return;
    }
    log.insertLog(`进入${profile.name}页面，脚本开始工作..`);
    setting.tabIndex = "1";
    questionStore.accuracy = -1;
    await ((_a = profile.beforeParse) == null ? void 0 : _a.call(profile));
    const answerSheetQuestions = profile.useAnswerSheet ? await waitForAnswerSheetQuestions() : profile.useExamPageApi ? await loadExamPageQuestions() : [];
    if (answerSheetQuestions.length) {
      log.insertLog(
        profile.useExamPageApi ? `已读取到全部${answerSheetQuestions.length}道题目..` : `已从接口读取到${answerSheetQuestions.length}个题目元信息..`
      );
    } else if (profile.useAnswerSheet) {
      const answerSheetPayload = readAnswerSheetPayload();
      const { topKeys, candidateKeys } = answerSheetPayload ? describePayloadShape(answerSheetPayload) : { topKeys: [], candidateKeys: [] };
      log.insertLog(
        answerSheetPayload ? `已捕获考试接口但未提取到题目，顶层字段：${topKeys.join(",") || "无"}；候选字段：${candidateKeys.join(" | ") || "无"}` : "未捕获到考试题目信息接口，将回退到页面 DOM 解析..",
        "warning"
      );
    }
    const questions = [];
    let correctNum = 0;
    const publishQuestions = () => {
      const pending = answerSheetQuestions.slice(questions.length).filter((question) => question.title).map((question) => ({
        type: question.type,
        title: question.title || "",
        answer: { code: -1, answer: [] }
      }));
      questionStore.questionList = [...questions, ...pending];
    };
    publishQuestions();
    await ((_b = profile.beforeAnswer) == null ? void 0 : _b.call(profile));
    const handleCurrentPage = async () => {
      var _a2;
      await waitForQuestionTitle(profile);
      let rawQuestions = parseQuestions(profile);
      if (answerSheetQuestions.length) {
        const apiQuestion = answerSheetQuestions[questions.length];
        const domQuestion = rawQuestions[0];
        const apiOptions = (apiQuestion == null ? void 0 : apiQuestion.options) ?? {};
        rawQuestions = apiQuestion ? [
          {
            ...domQuestion,
            ...apiQuestion,
            title: apiQuestion.title || (domQuestion == null ? void 0 : domQuestion.title) || "",
            optionsText: ((_a2 = apiQuestion.optionsText) == null ? void 0 : _a2.length) ? apiQuestion.optionsText : (domQuestion == null ? void 0 : domQuestion.optionsText) || [],
            options: Object.keys(apiOptions).length ? apiOptions : (domQuestion == null ? void 0 : domQuestion.options) || {},
            element: (domQuestion == null ? void 0 : domQuestion.element) || document,
            optionEls: (domQuestion == null ? void 0 : domQuestion.optionEls) || [],
            answer: { code: -1, answer: [] },
            workType: "zhs",
            refer: location.href,
            id: apiQuestion.questionId || "zhs"
          }
        ] : [];
      }
      const pageQuestions = rawQuestions.filter((question) => question.title);
      if (!pageQuestions.length) {
        const rootTexts = Array.from(document.querySelectorAll(profile.root)).map(
          (root) => {
            var _a3;
            return (_a3 = root.textContent) == null ? void 0 : _a3.replace(/\s+/g, " ").trim().slice(0, 80);
          }
        );
        const buttons = Array.from(document.querySelectorAll("button")).map((button) => {
          var _a3;
          return (_a3 = button.textContent) == null ? void 0 : _a3.replace(/\s+/g, " ").trim();
        }).filter(Boolean).slice(0, 20);
        log.insertLog(
          `题目区域数量：${rawQuestions.length}，选项数量：${rawQuestions.reduce(
          (sum, question) => sum + question.optionsText.length,
          0
        )}，题目区域文本：${rootTexts.join(" | ") || "空"}，按钮：${buttons.join(" / ") || "无"}`,
          "warning"
        );
      }
      if (!pageQuestions.length) return false;
      questions.push(...pageQuestions);
      publishQuestions();
      log.insertLog(`当前页面解析到${pageQuestions.length}个题目..`);
      for (const question of pageQuestions) {
        const questionIndex = questions.indexOf(question);
        questionStore.currentQuestionIndex = questionIndex;
        publishQuestions();
        const filled = await searchAndFill(question);
        if (filled) correctNum += 1;
        questionStore.currentQuestionIndex = questionIndex + 1;
        publishQuestions();
        await sleep(0.5);
      }
      return true;
    };
    setting.tabIndex = "2";
    const questionKey = (question) => (question == null ? void 0 : question.element) && question.element !== document && cleanText(question.element.textContent) || (question == null ? void 0 : question.title) || "";
    let previousTitle = "";
    while (true) {
      const parsed = await handleCurrentPage();
      if (!parsed) break;
      if (!profile.nextButton) break;
      const nextButton = typeof profile.nextButton === "function" ? profile.nextButton() : document.querySelector(profile.nextButton);
      if (!isClickable$1(nextButton) || nextButton.classList.contains("disabled")) break;
      const currentTitle = questionKey(questions[questions.length - 1]);
      if (currentTitle && currentTitle === previousTitle) break;
      previousTitle = currentTitle;
      nextButton.click();
      await sleep(1);
    }
    if (!questions.length) {
      log.insertLog("没有解析到题目，请检查是否进入正确页面...", "warning");
      return;
    }
    await ((_c = profile.afterAnswer) == null ? void 0 : _c.call(profile));
    questionStore.currentQuestionIndex = questions.length;
    questionStore.accuracy = (correctNum / questions.length * 100).toFixed(1);
    log.insertLog(
      `答题完毕,正确率为${questionStore.accuracy}%,详情请前往<span class='module'>答题</span>模块查看..`
    );
    await submitIfAllowed(profile);
    setTimeout(() => {
      setting.tabIndex = "1";
    }, 2e3);
  };
  const { mastery: MASTERY$1 } = ZHS_QUEUE_CONFIG;
  const waitFor = async (selector, timeout = 15) => {
    for (let i = 0; i < timeout * 2; i++) {
      const el = document.querySelector(selector);
      if (el) return el;
      await sleep(0.5);
    }
    return null;
  };
  const smartMasteryLogic = async () => {
    var _a;
    const log = useLogStore();
    const setting = useSettingStore();
    setting.tabIndex = "1";
    const task = getActiveImprove();
    if (!task) {
      log.insertLog("进入知识点掌握度页面，在学习页中学完全部章节后会自动进行掌握度练习");
      return;
    }
    if (location.pathname.startsWith(MASTERY$1.historyPrefix)) {
      const button = await waitFor(MASTERY$1.historyImprove);
      if (!button) {
        finishImprove();
        log.insertLog("未找到「去提升」按钮，掌握度练习已取消，请手动完成", "warning");
        return;
      }
      log.insertLog(`正在进入「${task.name}」的掌握度练习..`);
      button.click();
      return;
    }
    if (location.pathname.startsWith(MASTERY$1.resultPrefix)) {
      await waitFor(MASTERY$1.resultPercent, 10);
      await sleep(1);
      const mastery = parsePercent$1((_a = document.querySelector(MASTERY$1.resultPercent)) == null ? void 0 : _a.textContent);
      finishImprove();
      log.insertLog(
        `「${task.name}」掌握度练习已提交${mastery === null ? "" : `，本次掌握度 ${mastery}%`}，即将返回学习页继续..`
      );
      await sleep(3);
      location.href = task.returnUrl;
    }
  };
  const specialStudyLogic = () => {
    const log = useLogStore();
    const setting = useSettingStore();
    let videoEl = null;
    let finishTimer = null;
    let visibilityTimer = null;
    let isSwitching = false;
    let isAllFinished = false;
    let visibilityWarned = false;
    let replayCount = 0;
    const MAX_REPLAY_TIMES = 3;
    const pageProfiles = [
      {
        name: "校内课",
        list: ".file-item",
        current: ".file-item.active",
        title: "#sourceTit",
        done: ".icon-finish",
        media: "#mediaPlayer, video, audio",
        needsStudy: (item) => !item.querySelector(".icon-finish"),
        // 平台按实际观看时长累计进度，倍速播完一遍可能不足完成标准；右侧节点百分比会实时刷新
        replayUntilDone: true,
        progress: (item) => {
          var _a, _b;
          return ((_b = (_a = item.querySelector(".rate")) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim()) || "";
        }
      },
      {
        name: "教学空间AI智慧课程",
        list: ".source-icon",
        current: ".active-file",
        title: ".active-file",
        done: "i.select",
        media: "video, audio",
        mapItem: (icon) => {
          var _a;
          return (_a = icon.parentElement) == null ? void 0 : _a.parentElement;
        },
        needsStudy: (item) => !item.querySelector("i.select")
      },
      {
        name: "教学空间AI智慧课程",
        list: ".el-tree-node",
        current: ".el-tree-node.is-current",
        title: ".file-name",
        done: "label.success",
        media: "video, audio",
        filter: (item) => {
          var _a;
          return !((_a = item.querySelector(".el-tree-node__children")) == null ? void 0 : _a.children.length);
        },
        needsStudy: (item) => !item.querySelector("label.success")
      }
    ];
    const waitFor2 = (target, timeout = 1e4, interval = 300) => {
      return new Promise((resolve, reject) => {
        const startTime = Date.now();
        const check = setInterval(() => {
          const result = typeof target === "function" ? target() : document.querySelector(target);
          if (result) {
            clearInterval(check);
            resolve(result);
            return;
          }
          if (Date.now() - startTime > timeout) {
            clearInterval(check);
            reject(new Error("等待页面内容加载超时"));
          }
        }, interval);
      });
    };
    const clickEl = async (el) => {
      var _a, _b, _c;
      if (!el) return false;
      (_a = el.scrollIntoView) == null ? void 0 : _a.call(el, { behavior: "smooth", block: "center" });
      await sleep(0.2);
      (_b = el.click) == null ? void 0 : _b.call(el);
      (_c = el.dispatchEvent) == null ? void 0 : _c.call(el, new MouseEvent("click", { bubbles: true }));
      return true;
    };
    const getProfile = () => pageProfiles.find((profile) => document.querySelector(profile.list));
    const getItems = (profile) => Array.from(document.querySelectorAll(profile.list)).map((item) => {
      var _a;
      return ((_a = profile.mapItem) == null ? void 0 : _a.call(profile, item)) || item;
    }).filter(Boolean).filter((item) => !profile.filter || profile.filter(item));
    const getCurrentItem = (profile) => {
      var _a;
      return ((_a = document.querySelector(profile.current)) == null ? void 0 : _a.closest(profile.list)) || getItems(profile).find((item) => {
        var _a2;
        return (_a2 = item.matches) == null ? void 0 : _a2.call(item, profile.current);
      }) || null;
    };
    const getTitle = (item, profile) => {
      var _a, _b, _c, _d, _e;
      return ((_b = (_a = item == null ? void 0 : item.querySelector(profile.title)) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim()) || ((_d = (_c = document.querySelector(profile.title)) == null ? void 0 : _c.textContent) == null ? void 0 : _d.trim()) || ((_e = item == null ? void 0 : item.textContent) == null ? void 0 : _e.trim()) || "未知章节";
    };
    const getReadableDocuments = () => {
      const docs = [document];
      Array.from(document.querySelectorAll("iframe")).forEach((iframe) => {
        try {
          if (iframe.contentDocument) docs.push(iframe.contentDocument);
        } catch {
        }
      });
      return docs;
    };
    const isMediaElement = (el) => ["VIDEO", "AUDIO"].includes(el == null ? void 0 : el.tagName);
    const hasPlayableSource = (media) => {
      var _a;
      return Boolean(
        (media == null ? void 0 : media.currentSrc) || (media == null ? void 0 : media.src) || ((_a = media == null ? void 0 : media.querySelector) == null ? void 0 : _a.call(media, "source")) || (media == null ? void 0 : media.readyState) > 0
      );
    };
    const findMediaElement = (selector) => {
      var _a;
      for (const doc of getReadableDocuments()) {
        const candidates = Array.from(doc.querySelectorAll(selector));
        for (const candidate of candidates) {
          const media = isMediaElement(candidate) ? candidate : (_a = candidate.querySelector) == null ? void 0 : _a.call(candidate, "video, audio");
          if (media && (hasPlayableSource(media) || isMediaElement(media))) {
            return media;
          }
        }
        const fallback = doc.querySelector("video, audio");
        if (fallback && (hasPlayableSource(fallback) || isMediaElement(fallback))) {
          return fallback;
        }
      }
      return null;
    };
    const getNextItem = (profile) => {
      const items = getItems(profile).filter((item) => profile.needsStudy(item));
      if (!items.length) return null;
      const current = getCurrentItem(profile);
      const currentIndex = items.indexOf(current);
      return currentIndex >= 0 ? items[currentIndex + 1] : items[0];
    };
    const cleanupVideo = () => {
      if (!videoEl) return;
      videoEl.onpause = null;
      videoEl.onended = null;
      videoEl = null;
    };
    const playMedia = async (profile) => {
      var _a;
      cleanupVideo();
      try {
        videoEl = await waitFor2(() => {
          return findMediaElement(profile.media);
        }, 15e3);
        videoEl.volume = 0;
        videoEl.muted = true;
        applyZhsPlaybackRate(videoEl, setting, log);
        log.insertLog(`正在学习：${getTitle(getCurrentItem(profile), profile)}`);
        (_a = videoEl.play) == null ? void 0 : _a.call(videoEl).catch(() => {
        });
        videoEl.onpause = () => {
          if (!videoEl || videoEl.ended || isSwitching) return;
          setTimeout(() => {
            var _a2;
            return (_a2 = videoEl == null ? void 0 : videoEl.play) == null ? void 0 : _a2.call(videoEl).catch(() => {
            });
          }, 1e3);
        };
        videoEl.onended = async () => {
          await sleep(3);
          if (replayIfUnfinished(profile)) return;
          await nextItem(profile);
        };
      } catch (error) {
        log.insertLog(`${error.message || "未找到音视频"}，尝试切换下一节..`, "warning");
        await sleep(3);
        await nextItem(profile);
      }
    };
    const replayIfUnfinished = (profile) => {
      var _a, _b;
      if (!profile.replayUntilDone || !videoEl || isSwitching) return false;
      const current = getCurrentItem(profile);
      if (!current || !profile.needsStudy(current)) return false;
      const title = getTitle(current, profile);
      const progress = (_a = profile.progress) == null ? void 0 : _a.call(profile, current);
      const progressText = progress ? `（当前进度 ${progress}）` : "";
      if (replayCount >= MAX_REPLAY_TIMES) {
        log.insertLog(
          `「${title}」已重新播放 ${MAX_REPLAY_TIMES} 次仍未完成${progressText}，跳过该视频，可降低倍速后手动补学`,
          "warning"
        );
        return false;
      }
      replayCount++;
      log.insertLog(
        `「${title}」播放结束但未达到完成标准${progressText}，第 ${replayCount} 次重新播放..`,
        "warning"
      );
      videoEl.currentTime = 0;
      (_b = videoEl.play) == null ? void 0 : _b.call(videoEl).catch(() => {
      });
      reportCourseProgress();
      return true;
    };
    const nextItem = async (profile) => {
      if (isSwitching || isAllFinished) return;
      if (!setting.config.basicConfig.autoChangeChapter.value) {
        log.insertLog(
          "自动切换章节未开启，前往<span class='module'>设置</span>模块中更改",
          "warning"
        );
        return;
      }
      isSwitching = true;
      cleanupVideo();
      const next = getNextItem(profile);
      if (!next) {
        isAllFinished = true;
        clearInterval(finishTimer);
        finishTimer = null;
        log.insertLog("所有章节视频已完成！");
        isSwitching = false;
        const remaining = getItems(profile).filter((item) => profile.needsStudy(item)).length;
        if (remaining) {
          reportCourseResult("stuck", `仍有 ${remaining} 个学习资源未完成`);
        } else {
          reportCourseResult("done", "全部学习资源已完成");
        }
        return;
      }
      replayCount = 0;
      reportCourseProgress();
      log.insertLog(`跳转到: ${getTitle(next, profile)}`);
      await clickEl(next);
      await sleep(5);
      isSwitching = false;
      await playMedia(profile);
    };
    const startPolling = (profile) => {
      finishTimer = setInterval(() => {
        if (isSwitching) return;
        const current = getCurrentItem(profile);
        if (current && !profile.needsStudy(current)) nextItem(profile);
      }, 2e3);
      visibilityTimer = setInterval(() => {
        if (document.visibilityState === "hidden" && !visibilityWarned) {
          visibilityWarned = true;
          log.insertLog("页面未保持前台，学习流程可能无法正常推进..", "alert");
        } else if (document.visibilityState === "visible") {
          visibilityWarned = false;
        }
      }, 1e3);
    };
    const start2 = async () => {
      setting.tabIndex = "1";
      if (location.href.includes("ai-course-center") || !location.href.includes("resource") && location.href.includes("tools-hike")) {
        log.insertLog("请手动进入具体学习资源页面，进入后将自动处理..", "warning");
        return;
      }
      await sleep(5);
      const profile = getProfile();
      if (!profile) {
        log.insertLog("未识别到支持的章节列表，请确认页面已加载完成..", "warning");
        return;
      }
      log.insertLog(`进入智慧树${profile.name}学习页面，脚本开始工作..`);
      startPolling(profile);
      await playMedia(profile);
    };
    start2();
    return () => {
      cleanupVideo();
      if (finishTimer) clearInterval(finishTimer);
      if (visibilityTimer) clearInterval(visibilityTimer);
    };
  };
  const wisdomStudyLogic = () => {
    const log = useLogStore();
    const setting = useSettingStore();
    let videoEl = null;
    let videoCheckTimer = null;
    let quizCheckTimer = null;
    let progressBarTimer = null;
    let visibilityTimer = null;
    let finishMonitorTimer = null;
    let lastReplayAt = 0;
    let visibilityWarned = false;
    let isSwitching = false;
    let isHandlingQuiz = false;
    let isStoppedByStudyTimeWarn = false;
    let isAllFinished = false;
    let hasLoggedPlaybackRate = false;
    const RELOAD_COUNT_KEY = "abc-zhs-wisdom-study-reload-count";
    const waitFor2 = (target, timeout = 1e4, interval = 300) => {
      return new Promise((resolve, reject) => {
        const startTime = Date.now();
        const check = setInterval(() => {
          const result = typeof target === "function" ? target() : document.querySelector(target);
          if (result) {
            clearInterval(check);
            resolve(result);
            return;
          }
          if (Date.now() - startTime > timeout) {
            clearInterval(check);
            reject(new Error("等待页面内容加载超时"));
          }
        }, interval);
      });
    };
    const clickEl = async (el) => {
      var _a;
      if (!el) return false;
      (_a = el.scrollIntoView) == null ? void 0 : _a.call(el, { behavior: "smooth", block: "center" });
      await sleep(0.2);
      const rect = el.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const target = document.elementFromPoint(x, y) || el;
      const eventOptions = {
        bubbles: true,
        cancelable: true,
        clientX: x,
        clientY: y,
        button: 0,
        buttons: 1
      };
      target.dispatchEvent(new MouseEvent("mousemove", eventOptions));
      target.dispatchEvent(new MouseEvent("mousedown", eventOptions));
      target.dispatchEvent(new MouseEvent("mouseup", { ...eventOptions, buttons: 0 }));
      target.dispatchEvent(new MouseEvent("click", { ...eventOptions, buttons: 0 }));
      return true;
    };
    const isElementVisible = (el) => {
      if (!(el == null ? void 0 : el.isConnected)) return false;
      const style = getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") return false;
      const overlay = el.closest(".el-overlay, .el-dialog__wrapper");
      if (overlay) {
        const overlayStyle = getComputedStyle(overlay);
        if (overlayStyle.display === "none" || overlayStyle.visibility === "hidden") return false;
      }
      return el.getClientRects().length > 0;
    };
    const getVisibleQuizDialog = () => Array.from(document.querySelectorAll(".ai-class-exercise-dialog")).find(isElementVisible) || null;
    const clickInside = async (el) => {
      var _a, _b;
      if (!el) return false;
      (_a = el.scrollIntoView) == null ? void 0 : _a.call(el, { block: "center", inline: "center" });
      await sleep(0.3);
      const rect = el.getBoundingClientRect();
      const x = Math.min(window.innerWidth - 1, Math.max(0, rect.left + rect.width / 2));
      const y = Math.min(window.innerHeight - 1, Math.max(0, rect.top + rect.height / 2));
      const target = document.elementsFromPoint(x, y).find((node) => el.contains(node)) || el;
      (_b = target.click) == null ? void 0 : _b.call(target);
      return true;
    };
    const getReloadCount = () => Number(sessionStorage.getItem(RELOAD_COUNT_KEY) || 0);
    const setReloadCount = (count) => {
      sessionStorage.setItem(RELOAD_COUNT_KEY, String(count));
    };
    const fixProcessBar = () => {
      const bar = document.querySelector(".controlsBar");
      if (!bar) return;
      bar.style.display = "block";
      bar.style.zIndex = "2";
      bar.style.overflow = "";
    };
    const waitForCaptcha = async () => {
      if (!document.querySelector(".yidun_popup")) return true;
      log.insertLog("检测到验证码，请完成验证后继续..", "warning");
      try {
        await waitFor2(() => !document.querySelector(".yidun_popup"), 5 * 60 * 1e3, 1e3);
        log.insertLog("验证码已完成，继续学习..");
        return true;
      } catch {
        log.insertLog("等待验证码完成超时，请手动刷新页面后继续..", "warning");
        return false;
      }
    };
    const getCourseName = () => {
      const text = Array.from(document.querySelectorAll(".course-name")).map((el) => {
        var _a;
        return (_a = el.textContent) == null ? void 0 : _a.trim();
      }).find(Boolean);
      return (text == null ? void 0 : text.replace(/^课程名称[:：]\s*/, "")) || "未知课程";
    };
    const getChapterName = (item) => {
      var _a;
      return ((_a = item == null ? void 0 : item.textContent) == null ? void 0 : _a.trim()) || "未知章节";
    };
    const getChapterItems = () => {
      let items = Array.from(document.querySelectorAll(".chapter-content .chapter-item"));
      items = items.map((el) => {
        const children = el.querySelectorAll(".chapter-content-second");
        return children.length ? Array.from(children) : [el];
      }).flat();
      return items.filter((el) => !el.querySelector(".finish-icon"));
    };
    const getCurrentChapter = () => document.querySelector(".chapter-content-second.current, .chapter-item.current");
    const getNextChapter = () => {
      const items = getChapterItems();
      if (!items.length) return null;
      const current = getCurrentChapter();
      const currentIndex = items.indexOf(current);
      return currentIndex >= 0 ? items[currentIndex + 1] : items[0];
    };
    const closeMasteryDialog = async () => {
      const dialog = document.querySelector(".masterylevel-body");
      if (!dialog) return false;
      await clickEl(document.querySelector(".header-box .close-box"));
      try {
        await waitFor2(() => !document.querySelector(".masterylevel-body"), 1e4, 200);
      } catch {
        log.insertLog("等待掌握度弹窗关闭超时，尝试继续切换..", "warning");
      }
      return true;
    };
    const hasStudyTimeWarnDialog = () => Array.from(document.querySelectorAll(".el-overlay .content")).some(
      (el) => {
        var _a;
        return (_a = el.textContent) == null ? void 0 : _a.includes("保持良好的学习习惯");
      }
    );
    const handleStudyTimeWarnDialog = () => {
      if (!hasStudyTimeWarnDialog()) return false;
      isStoppedByStudyTimeWarn = true;
      log.insertLog(
        "检测到学习习惯提示弹窗，已暂停自动切换，请手动处理后刷新页面继续..",
        "warning"
      );
      reportCourseResult("stuck", "出现学习习惯提示弹窗，需手动处理");
      return true;
    };
    const handleQuizDialog = async () => {
      var _a, _b;
      if (isHandlingQuiz) return;
      const dialog = getVisibleQuizDialog();
      if (!dialog) return;
      isHandlingQuiz = true;
      try {
        log.insertLog("检测到随堂练习弹窗，正在处理..");
        const captchaPassed = await waitForCaptcha();
        if (!captchaPassed) return;
        const items = Array.from(dialog.querySelectorAll(".ques-list .item")).filter(isElementVisible);
        for (const item of items) {
          const options = Array.from(item.querySelectorAll(".option")).filter(isElementVisible);
          if (!options.length) continue;
          const title = String((item.querySelector(".question-name, .title, .stem") || {}).textContent || item.textContent || "").replace(/\s+/g, " ").trim();
          const optionTexts = options.map((option) => String(option.textContent || "").replace(/\s+/g, " ").trim());
          let answerData = await getAccurateAnswer({ title, optionsText: optionTexts, type: "0", refer: location.href });
          if (!answerData || answerData.code !== 1 || !answerData.data.answer.length) {
            answerData = await getAIAnswer({ title, optionsText: optionTexts, type: "0", refer: location.href });
          }
          const helper = getCustomQuestionMatcher();
          const indexes = answerData && answerData.code === 1 ? Array.from(new Set(answerData.data.answer.flatMap((answer) => helper.findMatchedOptionIndexes(answer, optionTexts)))) : [];
          if (indexes.length !== 1) {
            log.insertLog("随堂练习没有可靠答案，保留弹窗供手动作答", "warning");
            return;
          }
          await sleep(1);
          await clickInside(options[indexes[0]]);
          await sleep(1);
        }
        await sleep(1);
        const submitBtn = (_a = getVisibleQuizDialog()) == null ? void 0 : _a.querySelector(".el-dialog__footer .el-button.btn");
        if (submitBtn) await clickInside(submitBtn);
        await sleep(1);
        const closeBtn = (_b = getVisibleQuizDialog()) == null ? void 0 : _b.querySelector(".header-icon");
        if (closeBtn) await clickInside(closeBtn);
        try {
          await waitFor2(() => !getVisibleQuizDialog(), 3e3, 200);
          log.insertLog("随堂练习弹窗已关闭");
        } catch {
          log.insertLog("随堂练习弹窗仍未关闭，稍后重试..", "warning");
        }
      } catch (error) {
        log.insertLog(`随堂练习弹窗处理失败: ${error.message || "未知错误"}`, "warning");
      } finally {
        await sleep(1);
        isHandlingQuiz = false;
      }
    };
    const switchPlaybackRate = async () => {
      if (!videoEl) return;
      applyZhsPlaybackRate(videoEl, setting, hasLoggedPlaybackRate ? null : log);
      hasLoggedPlaybackRate = true;
    };
    const switchDefinition = async () => {
      const controlsBar = document.querySelector(".controlsBar");
      if (controlsBar) controlsBar.style.display = "block";
    };
    const cleanupVideo = () => {
      if (videoCheckTimer) {
        clearInterval(videoCheckTimer);
        videoCheckTimer = null;
      }
      if (videoEl) {
        videoEl.onpause = null;
        videoEl.onended = null;
        videoEl = null;
      }
    };
    const replayCurrentVideo = async () => {
      if (!(videoEl == null ? void 0 : videoEl.isConnected) || !videoEl.ended) return;
      const now = Date.now();
      if (now - lastReplayAt < 8e3) return;
      lastReplayAt = now;
      try {
        videoEl.currentTime = 1;
        await switchPlaybackRate();
        await videoEl.play();
        log.insertLog("当前节点尚未出现完成标记，已重新播放当前视频..", "warning");
      } catch {
        log.insertLog("重新播放当前视频失败，等待下次检查..", "warning");
      }
    };
    const handleLoadFailure = async (error) => {
      log.insertLog(`${error.message || "视频加载失败"}，即将刷新页面重试..`, "warning");
      const reloadCount = getReloadCount();
      if (reloadCount >= 3) {
        setReloadCount(0);
        log.insertLog("视频加载多次失败，请检查网络或手动刷新页面..", "warning");
        return;
      }
      setReloadCount(reloadCount + 1);
      setTimeout(() => {
        location.reload();
      }, 3e3);
    };
    const playVideo = async () => {
      if (isStoppedByStudyTimeWarn) return;
      const captchaPassed = await waitForCaptcha();
      if (!captchaPassed) return;
      cleanupVideo();
      try {
        fixProcessBar();
        await switchDefinition();
        await sleep(1);
        videoEl = await waitFor2(() => {
          const media = document.querySelector("video, audio");
          return (media == null ? void 0 : media.src) ? media : null;
        }, 15e3, 300);
        setReloadCount(0);
        lastReplayAt = 0;
        videoEl.currentTime = Math.max(videoEl.currentTime, 1);
        videoEl.volume = 0;
        videoEl.muted = true;
        await switchPlaybackRate();
        const current = getCurrentChapter();
        log.insertLog(`正在学习：${getChapterName(current)}`);
        videoEl.play().catch(() => {
        });
        videoCheckTimer = setInterval(() => {
          if (!(videoEl == null ? void 0 : videoEl.isConnected)) {
            cleanupVideo();
            setTimeout(playVideo, 1500);
          }
        }, 3e3);
        videoEl.onpause = () => {
          if (!videoEl || videoEl.ended || isSwitching || isHandlingQuiz) return;
          if (getVisibleQuizDialog()) return;
          setTimeout(() => {
            var _a;
            if (!videoEl || videoEl.ended || isHandlingQuiz || getVisibleQuizDialog()) return;
            (_a = videoEl.play) == null ? void 0 : _a.call(videoEl).catch(() => {
            });
          }, 1e3);
        };
        videoEl.onended = async () => {
          if (isSwitching) return;
          log.insertLog("当前视频播放完毕，等待平台标记完成..");
        };
      } catch (error) {
        await handleLoadFailure(error);
      }
    };
    const nextChapter = async () => {
      if (isSwitching || isStoppedByStudyTimeWarn || isAllFinished) return;
      if (!setting.config.basicConfig.autoChangeChapter.value) {
        log.insertLog(
          "自动切换章节未开启，前往<span class='module'>设置</span>模块中更改",
          "warning"
        );
        return;
      }
      isSwitching = true;
      cleanupVideo();
      const hidden = document.querySelector(".chapter-wrapper.hidden");
      if (hidden) await clickEl(document.querySelector(".collapse-box") || hidden);
      document.querySelectorAll(".el-collapse-item__wrap").forEach((el) => {
        el.style.display = "";
      });
      await sleep(0.2);
      if (handleStudyTimeWarnDialog()) {
        isSwitching = false;
        return;
      }
      await closeMasteryDialog();
      const next = getNextChapter();
      if (!next) {
        isAllFinished = true;
        clearInterval(finishMonitorTimer);
        finishMonitorTimer = null;
        log.insertLog("所有章节视频已完成！");
        isSwitching = false;
        reportCourseResult("done", "所有章节视频已完成");
        return;
      }
      reportCourseProgress();
      await clickEl(next);
      next.scrollIntoView({ behavior: "smooth", block: "center" });
      await sleep(5);
      isSwitching = false;
      playVideo();
    };
    const startPolling = () => {
      quizCheckTimer = setInterval(async () => {
        await closeMasteryDialog();
        await handleQuizDialog();
      }, 3e3);
      progressBarTimer = setInterval(fixProcessBar, 1e3);
      finishMonitorTimer = setInterval(() => {
        if (isSwitching || isStoppedByStudyTimeWarn) return;
        const current = getCurrentChapter();
        if (!(current == null ? void 0 : current.querySelector(".finish-icon"))) {
          replayCurrentVideo();
          return;
        }
        nextChapter();
      }, 2e3);
      visibilityTimer = setInterval(() => {
        if (document.visibilityState === "hidden" && !visibilityWarned) {
          visibilityWarned = true;
          log.insertLog("页面未保持前台，学习流程可能无法正常推进..", "alert");
        } else if (document.visibilityState === "visible") {
          visibilityWarned = false;
        }
      }, 1e3);
    };
    const start2 = async () => {
      setting.tabIndex = "1";
      try {
        await waitFor2(() => getCourseName() !== "未知课程", 1e4, 300);
      } catch {
      }
      log.insertLog(`进入智慧树新智慧学习页面（${getCourseName()}），脚本开始工作..`);
      await sleep(5);
      try {
        await waitFor2(".video-play", 2e4);
      } catch {
        log.insertLog("等待视频区域加载超时，尝试继续处理..", "warning");
      }
      document.querySelectorAll(".el-overlay,.el-dialog").forEach((dialog) => {
        dialog.style.display = "none";
      });
      startPolling();
      playVideo();
    };
    start2();
    return () => {
      cleanupVideo();
      if (quizCheckTimer) clearInterval(quizCheckTimer);
      if (progressBarTimer) clearInterval(progressBarTimer);
      if (finishMonitorTimer) clearInterval(finishMonitorTimer);
      if (visibilityTimer) clearInterval(visibilityTimer);
    };
  };
  const watchUrlChange = (onChange, interval = 1e3) => {
    let lastHref = window.location.href;
    const timer = window.setInterval(() => {
      const href = window.location.href;
      if (href === lastHref) return;
      lastHref = href;
      onChange(href);
    }, interval);
    return () => window.clearInterval(timer);
  };
  const { smart: SMART, mastery: MASTERY } = ZHS_QUEUE_CONFIG;
  const SELECTORS = {
    card: "li.item-box",
    exemptClass: "blue",
    popover: ".mastery-box-custom-popover",
    popoverName: ".name",
    popoverPercent: ".text span",
    popoverButton: "button",
    examPath: "/exam",
    resultPath: "/pointOfMastery/",
    unansweredDialog: ".custom-exam-dialog",
    confirmSubmitText: "确认提交"
  };
  const STORAGE_KEY = "zhsWisdomMasteryRecords";
  const isImproveRecord = (value) => isObject(value) && typeof value.count === "number" && typeof value.before === "number" && typeof value.at === "number";
  const isObject = (value) => typeof value === "object" && value !== null;
  const readTab = () => new Promise((resolve) => {
    _GM_getTab((tab) => resolve(isObject(tab) ? tab : {}));
  });
  const loadRecords = async () => {
    const raw = (await readTab())[STORAGE_KEY];
    if (!isObject(raw)) return {};
    const records = {};
    for (const [key, value] of Object.entries(raw)) {
      if (isImproveRecord(value)) records[key] = value;
    }
    return records;
  };
  const saveRecords = async (records) => {
    _GM_saveTab({ ...await readTab(), [STORAGE_KEY]: records });
  };
  const canImprove = (records, card) => {
    if (card.mastery === null) return false;
    const record = records[card.key];
    if (!record) return true;
    return record.count < MASTERY.maxAttempts && card.mastery > record.before;
  };
  const isLowMastery = (card) => !card.exempt && card.mastery !== null && card.mastery < SMART.masteryThreshold;
  const textOf = (root, selector) => {
    var _a, _b;
    return ((_b = (_a = root == null ? void 0 : root.querySelector(selector)) == null ? void 0 : _a.textContent) == null ? void 0 : _b.trim()) ?? "";
  };
  const readCards = (courseKey) => {
    const cards = Array.from(document.querySelectorAll(SELECTORS.card));
    const popovers = Array.from(document.querySelectorAll(SELECTORS.popover));
    return cards.map((card, index) => {
      var _a;
      const name = ((_a = card.textContent) == null ? void 0 : _a.trim()) ?? "";
      const popover = popovers[index] ?? null;
      const matched = textOf(popover, SELECTORS.popoverName) === name;
      const button = matched ? popover == null ? void 0 : popover.querySelector(SELECTORS.popoverButton) : null;
      return {
        key: `${courseKey}:${name}`,
        name,
        mastery: matched ? parsePercent$1(textOf(popover, SELECTORS.popoverPercent)) : null,
        exempt: card.classList.contains(SELECTORS.exemptClass) || !button,
        button: button instanceof HTMLElement ? button : null
      };
    });
  };
  const waitForCards$1 = async (timeoutSeconds = 20) => {
    for (let i = 0; i < timeoutSeconds * 2; i++) {
      const cardCount = document.querySelectorAll(SELECTORS.card).length;
      const popoverCount = document.querySelectorAll(SELECTORS.popover).length;
      if (cardCount > 0 && popoverCount >= cardCount) return true;
      await sleep(0.5);
    }
    return false;
  };
  const waitForPath = async (path, timeoutSeconds) => {
    for (let i = 0; i < timeoutSeconds * 2; i++) {
      if (location.pathname.startsWith(path)) return true;
      await sleep(0.5);
    }
    return false;
  };
  const isVisible$2 = (el) => el.getClientRects().length > 0;
  const confirmUnansweredSubmit = () => {
    const dialog = Array.from(document.querySelectorAll(SELECTORS.unansweredDialog)).find(isVisible$2);
    if (!dialog) return false;
    const confirm = Array.from(dialog.querySelectorAll(".btn")).find(
      (el) => {
        var _a;
        return ((_a = el.textContent) == null ? void 0 : _a.trim()) === SELECTORS.confirmSubmitText;
      }
    );
    if (!(confirm instanceof HTMLElement)) return false;
    confirm.click();
    return true;
  };
  const followManualExam = () => {
    let inExam = false;
    watchUrlChange(() => {
      const entered = location.pathname.startsWith(SELECTORS.examPath);
      if (entered && !inExam) void smartAnswerLogic();
      inExam = entered;
    });
  };
  const wisdomMasteryLogic = async () => {
    var _a;
    const log = useLogStore();
    const setting = useSettingStore();
    setting.tabIndex = "1";
    const masteryUrl = location.href;
    const courseKey = `${getZhsUserId()}:${new URLSearchParams(location.search).get("recruitAndCourseId") ?? ""}`;
    if (!await waitForCards$1()) {
      log.insertLog("未读取到掌握度热力图，请刷新页面后重试", "warning");
      followManualExam();
      return;
    }
    const cards = readCards(courseKey);
    const lowCards = cards.filter(isLowMastery);
    const exemptCount = cards.filter((card) => card.exempt).length;
    if (!lowCards.length) {
      log.insertLog(
        `全部知识点掌握度均不低于 ${SMART.masteryThreshold}%（另有 ${exemptCount} 个免考知识点不计入掌握度）`
      );
      followManualExam();
      return;
    }
    const blocker = getImproveBlocker();
    if (blocker) {
      log.insertLog(
        `有 ${lowCards.length} 个知识点掌握度低于 ${SMART.masteryThreshold}%，自动练习${blocker}；手动进入练习时仍会自动答题`,
        "warning"
      );
      followManualExam();
      return;
    }
    const records = await loadRecords();
    const target = lowCards.find((card) => canImprove(records, card));
    if (!target || !target.button || target.mastery === null) {
      const names2 = lowCards.slice(0, 5).map((card) => `${card.name}（${card.mastery}%）`).join("、");
      log.insertLog(
        `${lowCards.length} 个知识点掌握度仍低于 ${SMART.masteryThreshold}%：${names2}${lowCards.length > 5 ? " 等" : ""}。重复练习未能提升，请查看作答解析后手动练习`,
        "warning"
      );
      followManualExam();
      return;
    }
    const count = (((_a = records[target.key]) == null ? void 0 : _a.count) ?? 0) + 1;
    records[target.key] = { count, before: target.mastery, at: Date.now() };
    await saveRecords(records);
    log.insertLog(
      `「${target.name}」掌握度 ${target.mastery}%，低于 ${SMART.masteryThreshold}%，开始第 ${count} 次掌握度练习（剩余 ${lowCards.length} 个待提升）..`
    );
    target.button.click();
    if (!await waitForPath(SELECTORS.examPath, 15)) {
      log.insertLog("未能进入掌握度练习页面，请刷新后重试", "warning");
      return;
    }
    await smartAnswerLogic();
    for (let i = 0; i < 30 && !location.pathname.startsWith(SELECTORS.resultPath); i++) {
      if (confirmUnansweredSubmit()) log.insertLog("部分题目未作答，已确认提交", "warning");
      await sleep(0.5);
    }
    if (!await waitForPath(SELECTORS.resultPath, 10)) {
      log.insertLog("练习未提交，自动练习已暂停，请检查答案后手动提交", "warning");
      return;
    }
    log.insertLog(`「${target.name}」掌握度练习已提交，即将返回掌握度页面继续..`);
    await sleep(3);
    location.href = masteryUrl;
  };
  const CARD = {
    item: ".question-item",
    scored: ".stu-score-show",
    type: ".title-box .title, .combination-title",
    title: ".qeustion-content .markdown-latex-container, .combination-content",
    option: ".option-list .option-item",
    optionLabel: ".option-order",
    optionText: ".option-content",
    editableOptions: ".option-list.stu-edit",
    chosenClass: "is-choose",
    editor: ".ProseMirror",
    submitOne: ".sumbit-btn button"
  };
  const LEGACY = {
    item: ".q_main",
    type: ".question_score",
    title: ".question-topic",
    option: "label",
    input: ".el-radio__input, .el-checkbox__input",
    checkedClass: "is-checked"
  };
  const PLATFORM_TYPE_CODES = {
    1: "0",
    2: "1",
    3: "2",
    15: "2",
    14: "3",
    4: "4"
  };
  const CHOICE_TYPES = ["0", "1", "3"];
  const TEXT_TYPES = ["2", "4", "5", "6", "7"];
  const ANSWER_SEPARATORS = ["===", "###", "---", "#", "|", ";", "；"];
  const isRecord$1 = (value) => typeof value === "object" && value !== null;
  const isTiptapEditor = (value) => isRecord$1(value) && isRecord$1(value.commands) && typeof value.commands.setContent === "function";
  const readSearchResponse = (response) => {
    if (!isRecord$1(response)) return { code: 0, msg: "题库返回数据格式不正确", answer: [], remainCount: null };
    const data = isRecord$1(response.data) ? response.data : {};
    const remain = data.remainCount;
    return {
      code: typeof response.code === "number" ? response.code : 0,
      msg: typeof response.msg === "string" ? response.msg : "",
      answer: Array.isArray(data.answer) ? data.answer.filter((item) => typeof item === "string") : [],
      remainCount: typeof remain === "number" || typeof remain === "string" ? remain : null
    };
  };
  const isClickable = (element) => element instanceof HTMLElement;
  const isVisible$1 = (element) => element.getClientRects().length > 0;
  const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const toEditorHtml = (text) => text.split(/\n+/).map((line) => `<p>${escapeHtml(line.trim())}</p>`).join("");
  const compact = (text) => text.replace(/\s+/g, "");
  class HikeQuestionHandler extends BasicQuestionHandler {
    constructor(layout) {
      super();
      this.processedNum = 0;
      this.parseHtml = () => {
        this.questions = this.parseCards();
      };
      this.fromPlatform = (list) => {
        const cards = Array.from(document.querySelectorAll(CARD.item));
        return list.flatMap((item, index) => {
          const element = document.getElementById(item.questionId) ?? cards[index];
          if (!element) return [];
          const optionElements = Array.from(element.querySelectorAll(CARD.option));
          const optionsText = item.options.length && optionElements.length ? item.options.map((option) => this.removeHtml(option.content)) : optionElements.map((option) => this.readCardOptionText(option));
          return [this.createQuestion({
            element,
            id: item.questionId,
            type: PLATFORM_TYPE_CODES[item.typeId] ?? this.resolveQuestionType(item.typeName),
            title: this.removeHtml(item.content),
            optionsText,
            optionElements,
            platform: item
          })];
        });
      };
      this.parseCards = () => Array.from(document.querySelectorAll(CARD.item)).filter((element) => !element.querySelector(CARD.scored)).map((element, index) => {
        var _a;
        const optionElements = Array.from(element.querySelectorAll(CARD.option));
        const titleElement = element.querySelector(CARD.title);
        return this.createQuestion({
          element,
          id: element.id || `card-${index}`,
          type: this.resolveQuestionType(this.stripOrder(((_a = element.querySelector(CARD.type)) == null ? void 0 : _a.textContent) ?? "")),
          title: this.removeHtml((titleElement == null ? void 0 : titleElement.innerHTML) ?? ""),
          optionsText: optionElements.map((option) => this.readCardOptionText(option)),
          optionElements,
          platform: null
        });
      }).filter((question) => question.title);
      this.parseLegacyCurrent = () => {
        var _a, _b;
        const element = document.querySelector(LEGACY.item);
        if (!element) return null;
        const optionElements = Array.from(element.querySelectorAll(LEGACY.option));
        const title = this.removeHtml(((_a = element.querySelector(LEGACY.title)) == null ? void 0 : _a.innerHTML) ?? "");
        if (!title) return null;
        return this.createQuestion({
          element,
          id: `legacy-${title.slice(0, 20)}`,
          type: this.resolveQuestionType(((_b = element.querySelector(LEGACY.type)) == null ? void 0 : _b.textContent) ?? ""),
          title,
          optionsText: optionElements.map((option) => this.removeOptionPrefix(this.removeHtml(option.innerHTML))),
          optionElements,
          platform: null
        });
      };
      this.solve = async (questions, options) => {
        this.questions = [...questions];
        this.processedNum = 0;
        this.correctNum = 0;
        this.questionStore.questionList = [...this.questions];
        for (const question of questions) {
          if (!options.isActive()) break;
          await this.solveOne(question, options);
        }
      };
      this.prepareSlots = (cards) => {
        this.questions = cards.map(
          (card, index) => this.createQuestion({
            element: card,
            id: `legacy-slot-${index}`,
            type: "999",
            title: `第${index + 1}题（等待读取）`,
            optionsText: [],
            optionElements: [],
            platform: null
          })
        );
        this.processedNum = 0;
        this.correctNum = 0;
        this.questionStore.questionList = [...this.questions];
      };
      this.solveAt = async (index, question, options) => {
        if (index >= 0 && index < this.questions.length) this.questions[index] = question;
        await this.solveOne(question, options);
      };
      this.solveOne = async (question, options) => {
        let position = this.questions.indexOf(question);
        if (position === -1) {
          this.questions.push(question);
          position = this.questions.length - 1;
        }
        this.processedNum += 1;
        this.questionStore.questionList = [...this.questions];
        this.questionStore.currentQuestionIndex = position;
        if (!this.isEditable(question)) {
          question.answer = { code: -1, answer: ["该题已作答或不可修改，已跳过"] };
        } else {
          const hasAnswer = options.usePlatformAnswer ? this.usePlatformAnswer(question) : await this.search(question);
          if (hasAnswer && options.isActive()) {
            if (await this.applyAnswer(question)) {
              this.correctNum += 1;
              if (options.submitEach) await this.submitSingle(question);
            } else {
              question.answer.code = 0;
            }
          }
        }
        this.questionStore.questionList = [...this.questions];
        this.questionStore.currentQuestionIndex = position + 1;
        await sleep(0.3);
      };
      this.createQuestion = (fields) => {
        const options = {};
        fields.optionsText.forEach((text, index) => {
          const element = fields.optionElements[index];
          if (element) options[text] = element;
        });
        return {
          ...fields,
          options,
          answer: { code: -1, answer: [] },
          workType: "zhs",
          refer: location.href
        };
      };
      this.stripOrder = (text) => text.replace(/^\s*\d+\s*[、.．]\s*/, "").trim();
      this.readCardOptionText = (option) => {
        var _a;
        return this.removeHtml(((_a = option.querySelector(CARD.optionText)) == null ? void 0 : _a.innerHTML) ?? option.innerHTML);
      };
      this.isEditable = (question) => {
        if (this.layout === "legacy") return true;
        if (CHOICE_TYPES.includes(question.type)) return Boolean(question.element.querySelector(CARD.editableOptions));
        return Array.from(question.element.querySelectorAll(CARD.editor)).some(
          (editor) => editor.getAttribute("contenteditable") === "true"
        );
      };
      this.usePlatformAnswer = (question) => {
        const platform = question.platform;
        if (!platform) return false;
        let answer = [];
        if (CHOICE_TYPES.includes(question.type) || TEXT_TYPES.includes(question.type) && platform.typeId !== 4) {
          answer = platform.options.filter((option) => option.isCorrect).map((option) => this.removeHtml(option.content));
        }
        if (!answer.length && platform.referenceAnswer && !/^[\d,]+$/.test(platform.referenceAnswer)) {
          answer = [this.removeHtml(platform.referenceAnswer)];
        }
        question.answer = answer.length ? { code: 1, answer } : { code: -1, answer: ["练习数据中没有该题答案"] };
        return answer.length > 0;
      };
      this.search = async (question) => {
        if (question.type === "999") {
          question.answer = { code: -1, answer: ["暂不支持该题型"] };
          return false;
        }
        const mode = this.setting.config.basicConfig.answerMode.value;
        if (mode !== "ai") {
          const result2 = readSearchResponse(await getAccurateAnswer(question));
          if (result2.code === 1) {
            if (CHOICE_TYPES.includes(question.type) && !this.validateChoiceAnswer(question, result2.answer)) {
              this.log.insertLog("题库答案无法与当前选项匹配，继续查询 AI", "warning");
            } else {
              this.acceptAnswer(question, result2, 1, "accurate");
              return true;
            }
          }
          if (mode === "questionBank" && result2.code !== 1) {
            question.answer = { code: result2.code, answer: [result2.msg] };
            return false;
          }
        }
        const canFill = CHOICE_TYPES.includes(question.type) || this.layout === "card" && TEXT_TYPES.includes(question.type);
        if (!canFill) {
          question.answer = { code: -1, answer: ["该题型不支持AI答题"] };
          return false;
        }
        const aiResult = await requestAIAnswer(
          {
            type: question.type,
            stem: [{ kind: "text", value: question.title }],
            options: question.optionsText.map((text) => [{ kind: "text", value: text }]),
            blankCount: question.type === "2" ? question.element.querySelectorAll(CARD.editor).length : 0
          },
          _unsafeWindow
        );
        if (aiResult.manual && aiResult.answer.length) {
          question.answer = {
            code: 0,
            answer: aiResult.answer,
            manualHint: aiResult.msg || "答案数与空数不符，请手动处理"
          };
          if (typeof aiResult.remainCount === "number") this.setting.userInfo.remainCount = aiResult.remainCount;
          const questionNo = this.questions.indexOf(question) + 1;
          const label = questionNo > 0 ? `第${questionNo}题` : "本题";
          this.log.insertLog(`${label}答案数与空数不符，未填写，请手动处理`, "warning");
          return false;
        }
        if (aiResult.code !== 1) {
          question.answer = { code: aiResult.code, answer: [aiResult.msg ?? "暂无答案"] };
          return false;
        }
        if (CHOICE_TYPES.includes(question.type) && !this.validateChoiceAnswer(question, aiResult.answer)) {
          question.answer = { code: -1004, answer: ["AI答案无法与选项匹配"] };
          return false;
        }
        const result = {
          code: aiResult.code,
          msg: aiResult.msg ?? "",
          answer: aiResult.answer,
          remainCount: aiResult.remainCount ?? null
        };
        this.acceptAnswer(question, result, 2, "ai");
        return true;
      };
      this.acceptAnswer = (question, result, code, source) => {
        question.answer = { code, answer: result.answer };
        if (result.remainCount !== null) this.setting.userInfo.remainCount = result.remainCount;
        saveAnswerRecord({ question, answer: result.answer, source });
      };
      this.applyAnswer = async (question) => {
        if (CHOICE_TYPES.includes(question.type)) {
          const indexes = this.resolveChoiceIndexes(question);
          return indexes.length > 0 && this.selectOptions(question, indexes);
        }
        if (this.layout === "card" && TEXT_TYPES.includes(question.type)) return this.fillEditors(question);
        return false;
      };
      this.resolveChoiceIndexes = (question) => {
        const platform = question.platform;
        if (question.answer.code === 1 && platform && platform.options.some((option) => option.isCorrect)) {
          return this.platformOptionIndexes(question, platform);
        }
        const answers = question.answer.answer;
        if (question.type === "3") {
          const judged = this.resolveJudgeIndex(question, answers[0] ?? "");
          if (judged >= 0) return [judged];
        }
        const candidates = question.type === "1" && answers.length === 1 ? this.splitAnswer(answers[0]) : answers;
        const indexes = /* @__PURE__ */ new Set();
        for (const answer of candidates) {
          this.findMatchedOptionIndexes(answer, question.optionsText).forEach((index) => indexes.add(index));
          if (question.type !== "1" && indexes.size) break;
        }
        const resolved = Array.from(indexes).sort((a, b) => a - b);
        return question.type === "1" ? resolved : resolved.slice(0, 1);
      };
      this.platformOptionIndexes = (question, platform) => {
        const domLabels = question.optionElements.map(
          (element) => {
            var _a, _b;
            return ((_b = (_a = element.querySelector(CARD.optionLabel)) == null ? void 0 : _a.textContent) == null ? void 0 : _b.replace(/[.．、\s]/g, "")) ?? "";
          }
        );
        return platform.options.flatMap((option, index) => {
          if (!option.isCorrect) return [];
          const byLabel = domLabels.indexOf(option.label);
          return [byLabel >= 0 ? byLabel : index];
        });
      };
      this.resolveJudgeIndex = (question, answer) => {
        const judge = this.readJudgeText(answer);
        if (!judge) return -1;
        return question.optionsText.findIndex((option) => this.readJudgeText(option) === judge);
      };
      this.splitAnswer = (answer) => {
        const separator = ANSWER_SEPARATORS.find((item) => answer.includes(item));
        return separator ? answer.split(separator).map((item) => item.trim()).filter(Boolean) : [answer];
      };
      this.isOptionSelected = (option) => {
        if (this.layout === "legacy") return Boolean(option.querySelector(`.${LEGACY.checkedClass}`));
        return option.classList.contains(CARD.chosenClass) || Boolean(option.querySelector("[class*='xuanzhong']"));
      };
      this.clickOption = (option) => {
        const target = this.layout === "legacy" ? option.querySelector(LEGACY.input) ?? option : option;
        if (isClickable(target)) target.click();
      };
      this.selectOptions = async (question, indexes) => {
        const wanted = new Set(indexes);
        const multiple = question.type === "1";
        for (const [index, option] of question.optionElements.entries()) {
          const selected = this.isOptionSelected(option);
          const shouldSelect = wanted.has(index);
          if (shouldSelect === selected || !multiple && !shouldSelect) continue;
          this.clickOption(option);
          await sleep(0.3);
        }
        return indexes.every((index) => {
          const option = question.optionElements[index];
          return option ? this.isOptionSelected(option) : false;
        });
      };
      this.fillEditors = async (question) => {
        const editors = Array.from(question.element.querySelectorAll(CARD.editor));
        if (!editors.length) return false;
        const answers = question.answer.answer;
        const values = answers.length === 1 && editors.length > 1 ? this.splitAnswer(answers[0]) : answers;
        if (editors.length > 1 && values.length !== editors.length) {
          const questionNo = this.questions.indexOf(question) + 1;
          const label = questionNo > 0 ? `第${questionNo}题` : "本题";
          question.answer.manualHint = "答案数与空数不符，请手动处理";
          this.log.insertLog(`${label}答案数与空数不符，未填写，请手动处理`, "warning");
          return false;
        }
        let filled = 0;
        for (const [index, editor] of editors.entries()) {
          const value = values[index] ?? (editors.length === 1 ? values.join("\n") : "");
          if (!value) continue;
          if (await this.writeEditor(editor, value)) filled += 1;
        }
        return filled > 0;
      };
      this.findEditor = (element) => {
        const direct = Reflect.get(element, "editor");
        if (isTiptapEditor(direct)) return direct;
        const index = Array.from(document.querySelectorAll(CARD.editor)).indexOf(element);
        const pageElement = _unsafeWindow.document.querySelectorAll(CARD.editor)[index];
        const fromPage = pageElement ? Reflect.get(pageElement, "editor") : null;
        return isTiptapEditor(fromPage) ? fromPage : null;
      };
      this.writeEditor = async (element, value) => {
        const editor = this.findEditor(element);
        if (editor) {
          editor.commands.setContent(toEditorHtml(value), true);
        } else if (element instanceof HTMLElement) {
          element.focus();
          document.execCommand("selectAll", false);
          document.execCommand("insertText", false, value);
        }
        await sleep(0.2);
        const expected = compact(value).slice(0, 12);
        return compact(element.textContent ?? "").includes(expected);
      };
      this.submitSingle = async (question) => {
        const button = question.element.querySelector(CARD.submitOne);
        if (!isClickable(button) || !isVisible$1(button) || button.hasAttribute("disabled")) return;
        button.click();
        await sleep(0.8);
      };
      this.layout = layout;
      this.questionType = { ...this.questionType, 问答题: "4", 问答: "4" };
      this.questionTypeKeywordRules = [...this.questionTypeKeywordRules, { keywords: ["问答"], type: "4" }];
    }
    get answeredCount() {
      return this.processedNum;
    }
    get accuracy() {
      return this.processedNum ? this.correctNum / this.processedNum * 100 : 0;
    }
  }
  const { apiBase: API_BASE, tokenCookie: TOKEN_COOKIE } = ZHS_QUEUE_CONFIG.aiCenter;
  const PATHS = {
    homeworkPaper: "/student-homework/homeworkStudentExam/queryExamInfo",
    trainingPaper: "/question-training/api/student/practiceQuestions/exercise"
  };
  const isRecord = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
  const toText = (value) => typeof value === "string" ? value : typeof value === "number" ? String(value) : "";
  const toRecords = (value) => Array.isArray(value) ? value.filter(isRecord) : [];
  const readToken = () => {
    const match = document.cookie.match(new RegExp(`(?:^|; )${TOKEN_COOKIE}=([^;]*)`));
    return match ? decodeURIComponent(match[1]) : "";
  };
  const postJson = async (path, body) => {
    const token = readToken();
    if (!token) throw new Error("未读取到登录信息，请刷新页面后重试");
    const response = await fetch(API_BASE + path, {
      method: "POST",
      headers: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": "application/json; charset=utf-8",
        Authorization: token
      },
      body: JSON.stringify(body)
    });
    if (!response.ok) throw new Error(`题目接口返回异常（HTTP ${response.status}）`);
    const json = await response.json();
    if (!isRecord(json) || Number(json.code) !== 200 || !isRecord(json.data)) {
      const msg = isRecord(json) ? toText(json.msg) : "";
      throw new Error(msg || "题目接口返回数据格式不正确");
    }
    return json.data;
  };
  const readOption = (raw) => ({
    optionId: toText(raw.optionId),
    label: toText(raw.orderNo),
    content: toText(raw.content),
    isCorrect: Number(raw.isCorrect) === 1
  });
  const readQuestions = (groupList, answerList) => {
    const answers = /* @__PURE__ */ new Map();
    toRecords(answerList).forEach((item) => {
      answers.set(toText(item.questionId), toText(item.answer));
    });
    return toRecords(groupList).flatMap((group) => toRecords(group.questList)).map((raw) => {
      const questionId = toText(raw.questionId);
      return {
        questionId,
        typeId: Number(raw.questionTypeId),
        typeName: toText(raw.questionTypeName),
        content: toText(raw.content),
        options: toRecords(raw.optionList).map(readOption),
        referenceAnswer: answers.get(questionId) ?? ""
      };
    }).filter((question) => question.questionId);
  };
  const fetchHomeworkPaper = async (params) => {
    const data = await postJson(PATHS.homeworkPaper, { ...params });
    const paper = isRecord(data.paperContent) ? data.paperContent : {};
    return readQuestions(paper.groupList, null);
  };
  const fetchTrainingPaper = async (params) => {
    const data = await postJson(PATHS.trainingPaper, { ...params, onlyPreviewError: "" });
    return readQuestions(data.groupList, data.questionAnswerList);
  };
  const HIKE_PAGE_RULES = [
    { page: "homework", path: "/stu/answer-homework", label: "AI教学中心题目作业" },
    { page: "training", path: "/stu/answer-training", label: "AI教学中心随堂练习" },
    { page: "exam", path: "/stu-exam/answer-exam", label: "AI教学中心考试" },
    { page: "legacy", path: "/stu-hike/stuHomeworkDo", label: "AI教学中心作业任务" }
  ];
  const BUTTON_SELECTOR = "button, .base-button-component, .pl-button, .el-button";
  const DIALOG_SELECTOR = ".el-message-box, .el-dialog, [role='dialog'], [class*='dialog'], [class*='confirm'], [class*='modal']";
  const CONFIRM_TEXTS = ["确定", "确认", "确认提交", "确定提交", "提交", "结束练习", "确认结束"];
  const LEGACY_CARDS = ".card_ul .card_li";
  const LEGACY_NEXT = ".check_btn:not(.is-disabled)";
  const CARD_SELECTOR = ".question-item";
  let currentRun = null;
  let watching = false;
  const runKey = () => location.pathname + location.search;
  const detectPage = () => HIKE_PAGE_RULES.find((rule) => location.pathname.includes(rule.path)) ?? null;
  const isVisible = (element) => element.getClientRects().length > 0;
  const findButton = (texts, root = document) => Array.from(root.querySelectorAll(BUTTON_SELECTOR)).filter(isVisible).find((button) => {
    var _a;
    return texts.includes(((_a = button.textContent) == null ? void 0 : _a.trim()) ?? "");
  }) ?? null;
  const clickConfirm = async (trigger) => {
    for (let i = 0; i < 10; i++) {
      await sleep(0.3);
      for (const dialog of Array.from(document.querySelectorAll(DIALOG_SELECTOR)).filter(isVisible)) {
        const button = findButton(CONFIRM_TEXTS, dialog);
        if (button && button !== trigger) {
          button.click();
          return true;
        }
      }
    }
    return false;
  };
  const readCourseId = () => {
    const parts = location.pathname.split("/");
    const index = parts.indexOf("exam-hub");
    return index >= 0 ? parts[index + 1] ?? "" : "";
  };
  const readQuery = (name) => new URLSearchParams(location.search).get(name) ?? "";
  const waitForCards = async (expected, timeoutSeconds = 20) => {
    for (let i = 0; i < timeoutSeconds * 2; i++) {
      const count = document.querySelectorAll(CARD_SELECTOR).length;
      if (count > 0 && count >= expected) return true;
      await sleep(0.5);
    }
    return document.querySelectorAll(CARD_SELECTOR).length > 0;
  };
  const waitForStableCards = async (timeoutSeconds = 60) => {
    let lastCount = -1;
    for (let i = 0; i < timeoutSeconds; i++) {
      const cards = Array.from(document.querySelectorAll(CARD_SELECTOR));
      const loading = cards.some((card) => {
        var _a;
        return (_a = card.textContent) == null ? void 0 : _a.includes("公式加载中");
      });
      if (cards.length && cards.length === lastCount && !loading) return true;
      lastCount = cards.length;
      await sleep(1);
    }
    return document.querySelectorAll(CARD_SELECTOR).length > 0;
  };
  const loadPlatformQuestions = async (page) => {
    const courseId = readCourseId();
    if (page === "homework") {
      return fetchHomeworkPaper({
        courseId,
        homeworkId: readQuery("homeworkId"),
        paperId: readQuery("paperId"),
        examId: readQuery("examId")
      });
    }
    return fetchTrainingPaper({
      courseId,
      trainingBankId: readQuery("trainingBankId"),
      practiceQuestionsMainId: readQuery("practiceQuestionsMainId")
    });
  };
  const hasValidToken = async (log) => {
    if (hasCustomAnswerProvider()) return true;
    log.insertLog("请先在「题库与 AI」中配置题库或 AI", "warning");
    return false;
  };
  const collectCardQuestions = async (page, handler, log) => {
    if (page === "exam") {
      await waitForStableCards();
      return handler.parseCards();
    }
    try {
      const list = await loadPlatformQuestions(page);
      await waitForCards(list.length);
      const questions = handler.fromPlatform(list);
      log.insertLog(`已读取到 ${list.length} 道题目，页面匹配到 ${questions.length} 道`);
      return questions;
    } catch (error) {
      if (page === "training") throw error;
      const reason = error instanceof Error ? error.message : String(error);
      log.insertLog(`读取题目接口失败（${reason}），改为从页面读取题目..`, "warning");
      await waitForStableCards();
      return handler.parseCards();
    }
  };
  const waitLegacyQuestion = async (handler, previousTitle) => {
    for (let i = 0; i < 20; i++) {
      const question = handler.parseLegacyCurrent();
      if (question && question.title !== previousTitle) return question;
      await sleep(0.3);
    }
    return null;
  };
  const solveLegacy = async (handler, options, log) => {
    const cards = Array.from(document.querySelectorAll(LEGACY_CARDS));
    if (cards.length) handler.prepareSlots(cards);
    const first = cards[0];
    if (first instanceof HTMLElement) {
      first.click();
      await sleep(3);
    }
    let previousTitle = "";
    for (let index = 0; options.isActive(); index++) {
      const question = await waitLegacyQuestion(handler, previousTitle);
      if (!question) break;
      previousTitle = question.title;
      await handler.solveAt(index, question, options);
      const next = document.querySelector(LEGACY_NEXT);
      if (!(next instanceof HTMLElement)) break;
      next.click();
      await sleep(1.5);
    }
    if (options.isActive() && cards.length && handler.answeredCount < cards.length) {
      log.insertLog(`共${cards.length}题，只读取到${handler.answeredCount}题，剩余题目请手动检查..`, "warning");
    }
  };
  const passesSubmitRule = (log, accuracy) => {
    const { autoSubmit, accuracy: threshold } = useSettingStore().config.basicConfig;
    if (!autoSubmit.value) {
      log.insertLog("自动提交未开启，请检查答案后手动提交，可前往<span class='module'>设置</span>模块中更改", "warning");
      return false;
    }
    if (accuracy < Number(threshold.value)) {
      log.insertLog(`正确率小于${threshold.value}%，未自动提交，请检查答案后手动提交`, "warning");
      return false;
    }
    return true;
  };
  const submitBy = async (log, buttonText, run) => {
    const button = findButton([buttonText]);
    if (!button) {
      log.insertLog(`未找到「${buttonText}」按钮，请手动提交`, "warning");
      return;
    }
    button.click();
    await clickConfirm(button);
    for (let i = 0; i < 30; i++) {
      await sleep(0.5);
      if (runKey() !== run.key) {
        log.insertLog(`已自动${buttonText}`);
        return;
      }
    }
    log.insertLog(`已点击「${buttonText}」，请确认页面是否提交成功`, "warning");
  };
  const finishPage = async (page, log, accuracy, run) => {
    if (page === "exam") {
      log.insertLog("考试页面不会自动交卷，请检查答案后手动提交", "warning");
      return;
    }
    if (page === "legacy") {
      log.insertLog("作业任务页面已作答完毕，请检查答案后手动提交", "warning");
      return;
    }
    if (!passesSubmitRule(log, accuracy)) return;
    if (page === "homework") {
      await sleep(3);
      await submitBy(log, "提交作业", run);
      return;
    }
    await submitBy(log, "结束练习", run);
  };
  const execute = async (rule, run) => {
    const log = useLogStore();
    const setting = useSettingStore();
    const questionStore = useQuestionStore();
    const isActive = () => !run.stopped && currentRun === run && runKey() === run.key;
    setting.tabIndex = "1";
    if (!setting.config.basicConfig.autoAnswer.value) {
      log.insertLog("自动答题已关闭，请前往<span class='module'>设置</span>模块中更改");
      return;
    }
    if (rule.page === "training" && !await hasValidToken(log)) return;
    log.insertLog(`进入${rule.label}页面，脚本开始工作..`);
    questionStore.accuracy = -1;
    questionStore.questionList = [];
    const handler = new HikeQuestionHandler(rule.page === "legacy" ? "legacy" : "card");
    const options = {
      usePlatformAnswer: rule.page === "training",
      submitEach: rule.page === "training",
      isActive
    };
    if (rule.page === "legacy") {
      setting.tabIndex = "2";
      await solveLegacy(handler, options, log);
    } else {
      const questions = await collectCardQuestions(rule.page, handler, log);
      if (!questions.length) {
        log.insertLog("没有解析到题目，请确认页面已加载完成..", "warning");
        return;
      }
      setting.tabIndex = "2";
      await handler.solve(questions, options);
    }
    if (!isActive()) {
      log.insertLog("页面已切换，停止当前答题", "warning");
      return;
    }
    if (!handler.answeredCount) {
      log.insertLog("没有解析到题目，请确认页面已加载完成..", "warning");
      return;
    }
    questionStore.accuracy = Number(handler.accuracy.toFixed(1));
    log.insertLog(`答题完毕，正确率为${questionStore.accuracy}%，详情请前往<span class='module'>答题</span>模块查看..`);
    setTimeout(() => {
      setting.tabIndex = "1";
    }, 2e3);
    await finishPage(rule.page, log, handler.accuracy, run);
  };
  const start = async () => {
    const rule = detectPage();
    if (!rule) return;
    const key = runKey();
    if (currentRun && currentRun.key === key && !currentRun.stopped) return;
    if (currentRun) currentRun.stopped = true;
    const run = { key, stopped: false };
    currentRun = run;
    try {
      await execute(rule, run);
    } catch (error) {
      const reason = error instanceof Error ? error.message : String(error);
      const log = useLogStore();
      log.insertLog(`答题出错：${reason}`, "warning");
    }
  };
  const watchPage = () => {
    if (watching) return;
    watching = true;
    watchUrlChange(() => {
      if (currentRun && runKey() !== currentRun.key) currentRun.stopped = true;
      if (detectPage() && isAssistEnabled("answer")) void start();
    });
  };
  const hikeExamLogic = () => {
    watchPage();
    void start();
  };
  let active = false;
  let session = null;
  let cachedContext = null;
  const skipped = /* @__PURE__ */ new Set();
  const previewListeners = /* @__PURE__ */ new Set();
  const getLog = () => useLogStore();
  const percentText = (resource) => (resource == null ? void 0 : resource.percent) != null ? `（当前进度 ${resource.percent}%）` : "";
  const waitSeconds = async (current, seconds) => {
    for (let i = 0; i < seconds * 2; i++) {
      if (current.cancelled) return false;
      await sleep(0.5);
    }
    return !current.cancelled;
  };
  const waitPreview = (current, accept, timeoutSeconds) => new Promise((resolve) => {
    const listener = (message2) => {
      if (message2.fileId === current.resourceId && accept(message2)) finish(message2);
    };
    const timer = window.setTimeout(() => finish(null), timeoutSeconds * 1e3);
    const cancelTimer = window.setInterval(() => {
      if (current.cancelled) finish(null);
    }, 500);
    function finish(value) {
      window.clearTimeout(timer);
      window.clearInterval(cancelTimer);
      previewListeners.delete(listener);
      resolve(value);
    }
    previewListeners.add(listener);
  });
  const sendCommand = (fileId, command, rate) => {
    const iframe = document.querySelector(HIKE_STUDY.previewIframe);
    if (!(iframe == null ? void 0 : iframe.contentWindow) || !iframe.src) return;
    let origin;
    try {
      origin = new URL(iframe.src, location.href).origin;
    } catch {
      return;
    }
    const message2 = { source: HIKE_MESSAGE_SOURCE.study, command, fileId, rate };
    iframe.contentWindow.postMessage(message2, origin);
  };
  const getContext = async (ids) => {
    if ((cachedContext == null ? void 0 : cachedContext.courseId) === ids.courseId) return cachedContext;
    cachedContext = await loadHikeStudyContext(ids);
    return cachedContext;
  };
  const getRate = () => {
    const setting = useSettingStore();
    return Math.min(getPlaybackRate(setting), HIKE_STUDY.maxRate);
  };
  const playOnce = async (current, command, rate, checkFinished) => {
    let duration = 0;
    let position = 0;
    let ended = false;
    const helper = (message2) => {
      if (message2.fileId !== current.resourceId) return;
      duration = message2.duration || duration;
      position = message2.currentTime;
      if (message2.event === "ready") sendCommand(current.resourceId, "start", rate);
      if (message2.event === "ended") ended = true;
    };
    previewListeners.add(helper);
    try {
      if (command === "start") {
        const ready = await waitPreview(current, (message2) => message2.event === "ready", HIKE_STUDY.previewReadyTimeout);
        if (current.cancelled) return "cancelled";
        if (!ready) return "noPreview";
      } else {
        sendCommand(current.resourceId, "replay", rate);
      }
      const remaining = Math.max(duration - (command === "replay" ? 0 : position), 60);
      const deadline = Date.now() + (remaining / rate * 2 + 120) * 1e3;
      let nextCheck = Date.now() + HIKE_STUDY.progressCheckSeconds * 1e3;
      while (!ended) {
        if (current.cancelled) return "cancelled";
        if (Date.now() > deadline) return "timeout";
        if (Date.now() >= nextCheck) {
          nextCheck = Date.now() + HIKE_STUDY.progressCheckSeconds * 1e3;
          if (await checkFinished()) return current.cancelled ? "cancelled" : "finished";
        }
        await sleep(0.5);
      }
      return current.cancelled ? "cancelled" : "ended";
    } finally {
      previewListeners.delete(helper);
    }
  };
  const findResource = async (context, id) => (await fetchHikeResources(context)).find((item) => item.id === id);
  const studyMedia = async (current, resource, context) => {
    const log = getLog();
    const rate = getRate();
    let latest = resource;
    const checkFinished = async () => {
      const before = (latest == null ? void 0 : latest.percent) ?? null;
      try {
        latest = await findResource(context, resource.id) ?? latest;
      } catch {
        return false;
      }
      const after = (latest == null ? void 0 : latest.percent) ?? null;
      if (after !== null && (before === null || after > before)) reportCourseProgress();
      return (latest == null ? void 0 : latest.finished) === true;
    };
    log.insertLog(`正在学习：${resource.title}，播放倍速 ${rate}x`);
    for (let attempt = 0; attempt <= HIKE_STUDY.maxReplayTimes; attempt++) {
      const result = await playOnce(current, attempt === 0 ? "start" : "replay", rate, checkFinished);
      if (result === "cancelled") return;
      if (result === "noPreview") {
        skipped.add(resource.id);
        log.insertLog(`「${resource.title}」未检测到视频播放器，已跳过，请刷新页面后重试`, "warning");
        return;
      }
      if (result === "finished") {
        sendCommand(resource.id, "stop", rate);
        log.insertLog(`「${resource.title}」已完成${percentText(latest)}`);
        return;
      }
      if (result === "timeout") log.insertLog(`「${resource.title}」长时间未播放结束，重新检查学习进度..`, "warning");
      if (!await waitSeconds(current, 3)) return;
      const finished = await checkFinished();
      if (current.cancelled) return;
      if (finished) {
        log.insertLog(`「${resource.title}」已完成${percentText(latest)}`);
        return;
      }
      if (attempt === HIKE_STUDY.maxReplayTimes) {
        skipped.add(resource.id);
        log.insertLog(
          `「${resource.title}」已重新播放 ${HIKE_STUDY.maxReplayTimes} 次仍未完成${percentText(latest)}，跳过该视频，请手动补学`,
          "warning"
        );
        return;
      }
      log.insertLog(
        `「${resource.title}」播放结束但未达到完成标准${percentText(latest)}，第 ${attempt + 1} 次重新播放..`,
        "warning"
      );
    }
  };
  const studyDocument = async (current, resource, context) => {
    const log = getLog();
    log.insertLog(`正在学习：${resource.title}，等待平台记录进度..`);
    if (!await waitSeconds(current, HIKE_STUDY.documentWaitSeconds)) return;
    const latest = await findResource(context, resource.id);
    if (current.cancelled) return;
    if (latest == null ? void 0 : latest.finished) {
      log.insertLog(`「${resource.title}」已完成`);
      return;
    }
    skipped.add(resource.id);
    log.insertLog(`「${resource.title}」暂不支持自动完成${percentText(latest)}，已跳过，请手动学习`, "warning");
  };
  const readPreviewFileId = () => {
    const iframe = document.querySelector(HIKE_STUDY.previewIframe);
    if (!(iframe == null ? void 0 : iframe.src)) return "";
    try {
      return new URL(iframe.src, location.href).searchParams.get("fileId") ?? "";
    } catch {
      return "";
    }
  };
  const readCurrentResourceId = (ids) => readPreviewFileId() || ids.resourceId;
  const openResource = async (current, context, resource) => {
    var _a;
    const node = document.querySelector(
      `${HIKE_STUDY.treeNode}[data-key="${CSS.escape(resource.id)}"] ${HIKE_STUDY.treeNodeTitle}`
    );
    const clickable = node && !((_a = node.closest(HIKE_STUDY.treeNode)) == null ? void 0 : _a.querySelector(HIKE_STUDY.treeNodeLock));
    if (!clickable) {
      location.assign(buildHikeDetailUrl(location.href, context, resource.id));
      return;
    }
    node.click();
    for (let i = 0; i < 16; i++) {
      if (current.cancelled || readPreviewFileId() === resource.id) return;
      await sleep(0.5);
    }
    if (current.cancelled || readPreviewFileId() === resource.id) return;
    location.assign(buildHikeDetailUrl(location.href, context, resource.id));
  };
  const goNext = async (current, context) => {
    const log = getLog();
    const setting = useSettingStore();
    if (!setting.config.basicConfig.autoChangeChapter.value) {
      log.insertLog("自动切换章节未开启，前往<span class='module'>设置</span>模块中更改", "warning");
      return;
    }
    const targets = getStudyTargets(await fetchHikeResources(context));
    if (current.cancelled) return;
    const next = targets.find(
      (item) => !item.finished && !item.locked && !skipped.has(item.id) && item.id !== current.resourceId
    );
    if (next) {
      reportCourseProgress();
      log.insertLog(`跳转到：${next.title}`);
      await openResource(current, context, next);
      return;
    }
    const unfinished = targets.filter((item) => !item.finished);
    if (!unfinished.length) {
      log.insertLog("所有学习资源已完成！");
      reportCourseResult("done", "全部学习资源已完成");
      return;
    }
    const locked = unfinished.filter((item) => item.locked).length;
    const detail = [
      unfinished.length - locked ? `${unfinished.length - locked} 个无法自动完成` : "",
      locked ? `${locked} 个尚未解锁` : ""
    ].filter(Boolean).join("，");
    log.insertLog(`仍有 ${unfinished.length} 个学习资源未完成（${detail}），请手动处理`, "warning");
    reportCourseResult("stuck", `仍有 ${unfinished.length} 个学习资源未完成`);
  };
  const runResource = async (current, ids) => {
    const log = getLog();
    const context = await getContext(ids);
    const resource = await findResource(context, current.resourceId);
    if (current.cancelled) return;
    if (!resource) {
      log.insertLog("未在课程资源列表中找到当前资源，请刷新页面后重试", "warning");
      return;
    }
    if (resource.locked) {
      log.insertLog(`「${resource.title}」尚未解锁，需按顺序完成前面的资源..`, "warning");
    } else if (resource.finished) {
      log.insertLog(`「${resource.title}」已完成，即将跳转..`);
    } else if (isMediaResource(resource)) {
      await studyMedia(current, resource, context);
    } else {
      await studyDocument(current, resource, context);
    }
    if (current.cancelled) return;
    if (!await waitSeconds(current, 2)) return;
    await goNext(current, context);
  };
  const syncWithPage = () => {
    const ids = location.pathname.includes(HIKE_STUDY.detailPath) ? readHikeUrlIds(location.href) : null;
    const resourceId = ids ? readCurrentResourceId(ids) : "";
    if (session && session.resourceId === resourceId) return;
    if (session) session.cancelled = true;
    session = null;
    if (!ids || !resourceId) return;
    const current = { resourceId, cancelled: false };
    session = current;
    runResource(current, { ...ids }).catch((error) => {
      const reason = error instanceof Error ? error.message : String(error);
      getLog().insertLog(`AI智课学习出错：${reason}`, "warning");
    });
  };
  const watchVisibility = () => {
    let warned = false;
    window.setInterval(() => {
      if (document.visibilityState === "hidden" && !warned) {
        warned = true;
        getLog().insertLog("页面未保持前台，学习流程可能无法正常推进..", "alert");
      } else if (document.visibilityState === "visible") {
        warned = false;
      }
    }, 1e3);
  };
  const hikeStudyLogic = () => {
    if (active) return;
    active = true;
    useSettingStore().tabIndex = "1";
    getLog().insertLog("进入智慧树AI智课学习页面，脚本开始工作..");
    window.addEventListener("message", (event) => {
      if (!isPolymasOrigin(event.origin) || !isPreviewMessage(event.data)) return;
      const message2 = event.data;
      previewListeners.forEach((listener) => listener(message2));
    });
    watchUrlChange(syncWithPage);
    window.setInterval(syncWithPage, 1e3);
    watchVisibility();
    syncWithPage();
  };
  const zhsRoutes = {
    match: [
      { keyword: "/studyvideoh5.zhihuishu.com", tab: "1", logic: videoStudyLogic, assist: "video" },
      { keyword: "ai-smart-course-student-pro.zhihuishu.com/learnPage", tab: "1", logic: smartStudyLogic, assist: "video" },
      { keyword: "ai-smart-course-student-pro.zhihuishu.com/singleCourse", tab: "1", logic: smartStudyLogic, assist: "video" },
      { keyword: "smartcoursestudent.zhihuishu.com/learnPage", tab: "1", logic: smartStudyLogic, assist: "video" },
      { keyword: "smartcoursestudent.zhihuishu.com/singleCourse", tab: "1", logic: smartStudyLogic, assist: "video" },
      { keyword: "ai-smart-course-student-pro.zhihuishu.com/masteryHistory/", tab: "1", logic: smartMasteryLogic, assist: "answer" },
      { keyword: "ai-smart-course-student-pro.zhihuishu.com/point/", tab: "1", logic: smartMasteryLogic, assist: "answer" },
      { keyword: "smartcoursestudent.zhihuishu.com/masteryHistory/", tab: "1", logic: smartMasteryLogic, assist: "answer" },
      { keyword: "smartcoursestudent.zhihuishu.com/point/", tab: "1", logic: smartMasteryLogic, assist: "answer" },
      { keyword: "studyplush5.zhihuishu.com", tab: "1", logic: studyPlusLogic, assist: "video" },
      { keyword: "studywisdomh5.zhihuishu.com/study/index", tab: "1", logic: studyPlusLogic, assist: "video" },
      { keyword: "studywisdomh5.zhihuishu.com/study/mastery", tab: "1", logic: wisdomMasteryLogic, assist: "answer" },
      { keyword: "smartcourseexam.zhihuishu.com/ReviewExam", tab: "1", logic: smartAnswerLogic, assist: "answer" },
      { keyword: "studentexamcomh5.zhihuishu.com/studentReviewTestOrExam", tab: "1", logic: smartAnswerLogic, assist: "answer" },
      { keyword: "fusioncourseh5.zhihuishu.com/exam", tab: "1", logic: smartAnswerLogic, assist: "answer" },
      { keyword: "studywisdomh5.zhihuishu.com/exam", tab: "1", logic: smartAnswerLogic, assist: "answer" },
      { keyword: "wisdom-mooc.zhihuishu.com/exam", tab: "1", logic: smartAnswerLogic, assist: "answer" },
      { keyword: "examloop.zhihuishu.com/exam", tab: "1", logic: smartAnswerLogic, assist: "answer" },
      { keyword: "zhihuishu.com/atHomeworkExam/stu/homeworkQ/exerciseList", tab: "1", logic: smartAnswerLogic, assist: "answer" },
      { keyword: "zhihuishu.com/atHomeworkExam/stu/examQ/examexercise", tab: "1", logic: smartAnswerLogic, assist: "answer" },
      { keyword: "zhihuishu.com/aidedteaching/sourceLearning", tab: "1", logic: specialStudyLogic, assist: "video" },
      { keyword: "hike-teaching-center.polymas.com/stu-hike/agent-course-hike/ai-course-center", tab: "1", logic: specialStudyLogic, assist: "video" },
      { keyword: "tools-hike/studentStudyResource", tab: "1", logic: specialStudyLogic, assist: "video" },
      // 只注册学习页：课程主页、资源树页不带路由逻辑，才能在单页内跳到作业等页面时由路由分发接管
      { keyword: HIKE_STUDY.detailPath, tab: "1", logic: hikeStudyLogic, assist: "video" },
      ...HIKE_PAGE_RULES.map((rule) => ({ keyword: rule.path, tab: "1", logic: hikeExamLogic, assist: "answer" })),
      { keyword: "fusioncourseh5.zhihuishu.com", tab: "1", logic: aiSmartLogic, assist: "video" },
      { keyword: "zhihuishu.com/learnPage", tab: "1", logic: learnPageLogic, assist: "video" },
      { keyword: "wisdom-mooc.zhihuishu.com/study/index", tab: "1", logic: wisdomStudyLogic, assist: "video" },
      { keyword: "/webExamList?", tab: "0" },
      { keyword: "/stuExamWeb.html", tab: "1", logic: autoAnswerLogic }
    ],
    defaultRoute: {
      show: true,
      tab: "0"
    }
  };
  const _hoisted_1$1 = { class: "box-content" };
  const _hoisted_2$1 = { class: "main-tab-icon" };
  const _sfc_main$2 = {
    __name: "index",
    emits: ["customEvent"],
    setup(__props, { emit: __emit }) {
      const isShow = vue.ref(false);
      const log = useLogStore();
      const setting = useSettingStore();
      const emit = __emit;
      const url2 = window.location.href;
      const hostname = window.location.hostname;
      const messageStore = useMessageStore();
      const platformConfigs = [
        {
          key: "cx",
          name: "超星学习通",
          domains: [
            "chaoxing.com",
            "edu.cn",
            "org.cn",
            "xueyinonline.com",
            "hnsyu.net",
            "qutjxjy.cn",
            "ynny.cn",
            "hnvist.cn",
            "fjlecb.cn",
            "gdhkmooc.com",
            "cugbonline.cn",
            "zjelib.cn",
            "cqrspx.cn",
            "neauce.com",
            "zhihui-yun.com",
            "cqie.cn",
            "ccqmxx.com",
            "jxgmxy.com",
            "sslibrary.com"
          ],
          routes: cxRoutes,
          queueAdapter: cxCourseQueueAdapter
        },
        {
          key: "zhs",
          name: "智慧树",
          domains: ["zhihuishu.com", "polymas.com"],
          routes: zhsRoutes,
          queueAdapter: zhsCourseQueueAdapter
        }
      ];
      const currentPlatform = platformConfigs.find(
        (item) => item.domains.some((domain) => hostname === domain || hostname.endsWith("." + domain))
      ) ?? null;
      const contentMap = [
        {
          key: "0",
          tab: "首页",
          icon: HomeOutlined,
          color: "#1677ff",
          component: ScriptHome
        },
        ...(currentPlatform == null ? void 0 : currentPlatform.queueAdapter) ? [{
          key: "queue",
          tab: "队列",
          icon: OrderedListOutlined,
          color: "#fa8c16",
          component: _sfc_main$3
        }] : [],
        {
          key: "1",
          tab: "日志",
          icon: FileTextOutlined,
          color: "#13c2c2",
          component: _sfc_main$b
        },
        {
          key: "2",
          tab: "答题",
          icon: FormOutlined,
          color: "#52c41a",
          component: _sfc_main$9
        },
        {
          key: "3",
          tab: "搜题",
          icon: SearchOutlined,
          color: "#722ed1",
          component: _sfc_main$6
        },
        {
          key: "4",
          tab: "设置",
          icon: SettingOutlined,
          color: "#faad14",
          component: _sfc_main$7
        },
        {
          key: "record",
          component: _sfc_main$4,
          hidden: true
        }
      ];
      const availableKeys = contentMap.map((item) => item.key);
      const normalizeTabKey = (tabKey) => availableKeys.includes(tabKey) ? tabKey : "0";
      const activeKey = vue.ref(normalizeTabKey(setting.tabIndex));
      const visibleContentMap = vue.computed(() => contentMap.filter((item) => !item.hidden));
      const currentContent = vue.computed(() => contentMap.find((item) => item.key === activeKey.value));
      const refreshTimer = vue.ref(null);
      const examIframeTimer = vue.ref(null);
      const examIframeKeywords = [
        "/examcode/examnotes",
        "/exam/test/examcode",
        "/exam/test/reVersionTestStartNew",
        "exam-ans/exam/test/reVersionTestStartNew",
        "mooc-ans/exam/test/reVersionTestStartNew",
        "/mooc2/exam/preview",
        "exam/preview"
      ];
      const normalizeIframeUrl2 = (iframeSrc) => {
        if (!iframeSrc) return "";
        try {
          return new URL(iframeSrc, window.location.href).href;
        } catch (error) {
          return iframeSrc;
        }
      };
      const tryOpenExamIframe = () => {
        if (!url2.includes("/base")) return false;
        const examIframeUrl = Array.from(document.querySelectorAll("iframe")).map((iframe) => normalizeIframeUrl2(iframe.getAttribute("src") || iframe.src)).find(
          (iframeUrl) => examIframeKeywords.some((keyword) => iframeUrl.includes(keyword))
        );
        if (!examIframeUrl) return false;
        const storageKey = `abc-opened-exam-iframe:${examIframeUrl}`;
        if (sessionStorage.getItem(storageKey)) return true;
        sessionStorage.setItem(storageKey, "1");
        window.open(examIframeUrl, "_blank");
        log.insertLog("检测到考试页面已嵌入 iframe，已尝试在新窗口打开..");
        return true;
      };
      const startExamIframeWatcher = () => {
        if (!url2.includes("/base") || examIframeTimer.value) return;
        tryOpenExamIframe();
        examIframeTimer.value = setInterval(() => {
          tryOpenExamIframe();
        }, 1e3);
      };
      const chooseLogicByUrl = () => {
        var _a;
        const platformRoutes = currentPlatform == null ? void 0 : currentPlatform.routes;
        if (!platformRoutes) {
          isShow.value = false;
          return;
        }
        const route = platformRoutes.match.find((item) => url2.includes(item.keyword));
        const shouldShow = route || ((_a = platformRoutes.defaultRoute) == null ? void 0 : _a.show);
        if (!shouldShow) {
          isShow.value = false;
          return;
        }
        if (currentPlatform.queueAdapter) {
          useCourseQueueStore().init(currentPlatform.queueAdapter);
        }
        updateTokenInfo();
        startExamIframeWatcher();
        if (route) {
          runRouteLogic(route);
          if (setting.config.searchConfig.searchBySelectedText.value) {
            log.insertLog("划词搜题已开启..");
          }
          autoRefreshPage();
          selectTextSearchLogic(document, window);
        } else {
          setting.tabIndex = platformRoutes.defaultRoute.tab;
        }
        if (!(route == null ? void 0 : route.logic)) watchSpaRoute(platformRoutes);
        isShow.value = true;
      };
      const runRouteLogic = (route) => {
        if (!hasCustomAnswerProvider()) {
          messageStore.insertMessage(
            "请先在「题库与 AI」中配置题库或 AI",
            "warning"
          );
        }
        setting.tabIndex = route.tab;
        if (route.log) log.insertLog(route.log);
        if (!route.logic) return;
        if (route.assist) {
          runWithAssistMode(route.assist, route.logic, {
            reloadOnDisable: route.assist === "video"
          });
        } else {
          route.logic();
        }
      };
      const watchSpaRoute = (platformRoutes) => {
        let lastHasLogic = false;
        watchUrlChange((href) => {
          const route = platformRoutes.match.find((item) => href.includes(item.keyword));
          const hasLogic = Boolean(route == null ? void 0 : route.logic);
          if (hasLogic && !lastHasLogic) runRouteLogic(route);
          lastHasLogic = hasLogic;
        });
      };
      const updateTokenInfo = () => {
        setting.userInfo.remainCount = "题库 " + getConfiguredBankCount() + " 个 / AI " + getConfiguredAICount() + " 个";
      };
      const changeTabIndex = (newActiveKey) => {
        const nextTabKey = newActiveKey === "5" ? "4" : normalizeTabKey(newActiveKey);
        activeKey.value = nextTabKey;
        setting.tabIndex = nextTabKey;
      };
      vue.watch(
        () => setting.tabIndex,
        (newVal) => {
          const nextTabKey = normalizeTabKey(newVal);
          activeKey.value = nextTabKey;
          if (nextTabKey === "4") {
            updateTokenInfo();
          }
        }
      );
      const getPageContexts = () => {
        const contexts = [{ document, window }];
        const collectIframeContexts = (rootDocument) => {
          const iframes = Array.from(rootDocument.querySelectorAll("iframe"));
          for (const iframe of iframes) {
            try {
              if (iframe.contentDocument && iframe.contentWindow) {
                contexts.push({
                  document: iframe.contentDocument,
                  window: iframe.contentWindow
                });
                collectIframeContexts(iframe.contentDocument);
              }
            } catch (error) {
              console.warn("读取页面框架失败", error);
            }
          }
        };
        collectIframeContexts(document);
        return contexts;
      };
      const tryChangeNewVersion = () => {
        var _a;
        for (const pageContext of getPageContexts()) {
          const changeBtn = pageContext.document.querySelector("a.experience");
          if (!changeBtn) continue;
          const onclickText = changeBtn.getAttribute("onclick") || "";
          const isNewVersionBtn = ((_a = changeBtn.textContent) == null ? void 0 : _a.trim().includes("体验新版")) || onclickText.includes("toNewFyCourseList");
          if (!isNewVersionBtn) continue;
          const pageWindow = pageContext.window;
          if (typeof pageWindow.toNewFyCourseList === "function") {
            pageWindow.toNewFyCourseList();
          } else if (typeof changeBtn.onclick === "function") {
            changeBtn.onclick.call(changeBtn);
          } else {
            changeBtn.click();
          }
          return true;
        }
        return false;
      };
      const changeNewVersion = async () => {
        for (let i = 0; i < 10; i++) {
          if (tryChangeNewVersion()) return;
          await sleep(0.5);
        }
      };
      const autoRefreshPage = () => {
        const timerStatus = setting.config.basicConfig.autoRefresh.value;
        if (timerStatus) {
          refreshTimer.value = setInterval(() => {
            window.location.reload();
          }, 18e5);
        } else {
          clearInterval(refreshTimer.value);
        }
      };
      changeNewVersion();
      chooseLogicByUrl();
      emit("customEvent", isShow.value);
      return (_ctx, _cache) => {
        const _component_a_tab_pane = vue.resolveComponent("a-tab-pane");
        const _component_a_tabs = vue.resolveComponent("a-tabs");
        return vue.openBlock(), vue.createElementBlock("div", _hoisted_1$1, [
          vue.createVNode(_component_a_tabs, {
            class: "main-tabs",
            activeKey: activeKey.value,
            "onUpdate:activeKey": _cache[0] || (_cache[0] = ($event) => activeKey.value = $event),
            tabBarGutter: 0,
            onChange: changeTabIndex
          }, {
            default: vue.withCtx(() => [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(visibleContentMap.value, (item) => {
                return vue.openBlock(), vue.createBlock(_component_a_tab_pane, {
                  key: item.key
                }, {
                  tab: vue.withCtx(() => [
                    vue.createElementVNode("span", {
                      class: "main-tab-label",
                      style: vue.normalizeStyle({ "--tab-color": item.color, "--tab-bg": `${item.color}1f`, "--tab-shadow": `${item.color}59` })
                    }, [
                      vue.createElementVNode("span", _hoisted_2$1, [
                        (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(item.icon)))
                      ]),
                      vue.createTextVNode(" " + vue.toDisplayString(item.tab), 1)
                    ], 4)
                  ]),
                  _: 2
                }, 1024);
              }), 128))
            ]),
            _: 1
          }, 8, ["activeKey"]),
          currentContent.value ? (vue.openBlock(), vue.createBlock(vue.resolveDynamicComponent(currentContent.value.component), {
            key: 0,
            class: "tab-content",
            onAutoRefreshPage: autoRefreshPage,
            onChangeTab: changeTabIndex
          }, null, 32)) : vue.createCommentVNode("", true)
        ]);
      };
    }
  };
  const logoUrl = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQEAAAEACAYAAACzsMNYAAAgAElEQVR4Xu2dCbx+U7nHNd1baUDzfFQqShIqQocGoq55qKQjqVTCjdJ8CJXSrQxRuEcSEhpIaDiaNEg06oaOEg1IpFnd3/e139M77Xmtvdbe7/N8PuvzP//33etZz/Pb+332Gp7hDisYhUbgoRLgy2r7q30qtDA2fmcQeII0eZ7aD9XOztLqDp1Rub2KzEj0n6v9UW09tcvbq4pJHgkCT5Ic31G7cyLPi/Xvx9JkMyMQ/q6tIxEuTsTAYu+jdmV4sUyCliKwtuT+kNpTB+R/g/4+zIxAvHd0A4n29QHxjtDfe6v9K16RTbJIEeDNf7TaHiPyvV3/P8iMQKR3TWJtovalEfH21f/fH6/IJlmkCLxGcvESGaVD9cGbzQhEetck1uZq546It6T/syz4dLxim2SRIfCMZBawxgS53qfPXmdGILI7NiDOVvp70qkAJwYYgu/HK7pJFgkCKycGYOcUeY7S58wSJpJtDIa/iztIhE+kiHFCYghuCS+mSRAxAm+SbIdkyHe8vnuZGYF47+AuEu2kDPHequ8Ojld8kywwAvgCsBn4sAw5OB7kmNBmAoFvVtrwu+uL4zJkuz6ZDZwcqfwmVjgEHq6hOQ7cIkeET+p7ZpxmBMLdq8yRX6VvWbNl0bcTQ3BRpDqYWGEQeKeGPaDA0PifPN+MQAGkAl3CcSC7t3l0WmIIfp13oX0/FQi8QFqyDFipgLYX6JrnmBEogFSgS7DkWPQi9C5d9MYiF9o1nUbg8dKOZcBGBbX8qq7b2IxAQbQCXIY313zBcf+czAY+XPB6u6ybCBwptV5dQjWWk4NuxENd7YiwBJKeLsWbq8zb/ceJIWCKZzR9CLw8mQXcsYTq+JqsZTOBEog1fOnhGu+/S455TmIIrijZzy5vNwLrS3z2AYgSLEM/1cWPMyNQBrJmry07tetLh484HoX/bFZcGy0QAismBmDXCuNfrT4zZgQqINdQl49onFRvrhwZmEH8T0Ny2jBhEcD3/70VReBE6UFmBCqi10C3EzVGFeuOaFh4ZgOWkaiBGxVwCI73WAY8qqIMN6kf8QUTyTYGK6LqsNup4rVTDX6LiSG4rAYP6xovAg9MDMA2NUT8i/rezYxADQQ9dz1L/LeuOcb/Jobg5pp8rHt8CBwokd5WUywS1NxV7W+T+NhMoCa6Drp/Tjye64APD8o7HPAxFvEgsF0yC7i/A5HuJR4To1HNCDhAtyaLL6r/pjV50P0GNdKSWaCRAzAjYLGaZMAr8JmOZMGQ/M5mAo7QdMzma+L3dEc8yTDLRuE3HPEzNuEQIJ6EuBJXRKjxNWYEXMHplg8/3HUdsiRBCYbgOoc8jVWzCMwlswDW8a6ImcVE5zJbDriCuDofXDrXrN59Ys9369MiIaaOhzV2DhB4cmIAnuKA1yALnjEKkYyRGQHHSFdgh0vnYyr0y+rCkRCzgWMd8zV2fhG4i9jjD1DVeSxLOmab3zUj4PcGVuVO9aGZqp0z+v0kMQTne+BtLP0gsJfYftAP6xU2FN/B+hbLw9hMwBPiJdheq2tTXTpL8Jl0KcePnBhYoFFNIBvoPpvMAlb3NBanDKP1LXpDmRHwhHgJthztrVLi+rKXEqDE0uC2sh3t+sYQ4P6zDKjjOZon7Ja6gJfCGJkRyIPO//cUIiVCzCcRfFIkhZlPGYx3OgJUB/KdUXpbjYF3qhmByJ7EO0keNvH61WN9ifcLMWY2MPEh8DWo8S2EAAlAmQVQot4nvVDMTzEj4BPiarzvrm63VutauteFiSG4tHRP6+ALgUeIMV6BLtzG82TcTRcsmBHIg6n57wnvvLHBYXkImBH8ocExbah0BEgcS9nwJmhPDXKMGYEmoC43BmGiTXv2ZZapLie+XV0DAabnzAII7GmCUitd28ZgE/Cnj8F0cKlhETiNYDZAaSqjMAg8ITEAnN03RXiQ4kk6RmYEmroFk8fBn/v/AohwcWIIJjqPBJBn2oak4hSVp5qkeQ1GbgIzAk2iXmAs3gg/KHCdj0tOTwwBzkpGzSHwCg3FMqDpFzAFbqhebEaguXtdaKR1dBVv5VB0mAZuamMqlI4xjbuBhOE4MLUGgEdhSUg7MbV909bIo46tZM1DEXJK/tdkNjBx17iViMYr9D0SA5BaItyz6BifiVWLzAh4Rj6H/Sb6fqI/d4NiXZ4YgvMaHHMah9pfSjPzCkUnaODdJw1uRiDULbl93M3Vzg0rQm90fMo5MfhZBLJ0UYTNklnAIwMqR9q5XcwIBLwDKUNvpc9jqRnAjjWG4B/xwdRqiYgQZSOQex2SztDg25sRCHkLJo+9oz4+LSKx9pMs1EY0cofAQWL1VnfsKnM6Wz2JUxgjWw5UxtRJx1lx+bITTm6YMAug6GXIEws3msTBhSPgi9TYFAxNJLTdyIxA6NswPj5ppKhFGBNdImGoYUDlY6PqCPyXunI2v0Z1Fk57flXcNjYj4BRTJ8zmxIXqQbERBSwpe/XN2ARriTxPk5wnqT06InmXJMuqZgQiuiOJKLEaAcRjafB+NfYIMApG+QiQE4AELq9R850jIl+a4SvMCJRFrKHrYzYCfQgwBpxg4NRE8YrrG8KmLcPcV4LyxqeADEe+sf34+ziaEYj0iZqXXIT2GhkCvhEguxRRq2NkpwO+oc/mf6i+fmNYEWz0KUHgN9KT/BVmBCK74ay3JwZ1RCanidN+BMgmtZIZgfhuJOnAJwZ1xCeqSdRyBAgWm1jb0JYDYe8sPgI+Sk6F1cpGjxUBjADGYIjMCIS9XR/V8KFCS8NqbqOHQODeGvRmMwIhoE8fk7gB4geMDIEmEHiABvmtGYEmoC4+BufvoaPLiktrV7YdAY4IOSq05UBEd5JcAjiYGBkCTSDwGA0yljPC9gSagD59DLIKkV3IyBBoAoEnapCxxLZmBJqAPn0MXHHJM2hkCDSBwHoaZCxM3IxAE9Cnj8ENIeOwkSHQBALkEyCvwBCZEWgC+vQxvq+v1gwrgo0+RQg8S7p+0YxAXHf8pxKHzRojQ6AJBJ6nQcaSxdhMoAno08dY0lcTI7vCimWjdxSB7aTXmTYTiOvuUpF4YmRXXGKaNB1B4EXS4+NmBOK6mzdKnJXjEsmk6TACL5VuY+nsbDkQ9o7fquHvHlYEG32KEKASMjUQhsiMQLgngDRUf1G7UzgRbOQpQ4DcFRQmNSMQyY1fUXL8MRJZTIzpQIAsVu8yIxDPzV5FotwQjzgmyRQgcKB0nDcjEM+d5lSA0wEjQ6ApBJgFjOW0tD2BpuAfHwf/gKVww9vIU4gAdST2tZlAPHceT0E8Bo0MgaYQ4GSAE4IhsplAU/CPjzOjj34ebvjUkZmdXJ7MUn6lfyk4MkoU3Hi8GgU3H6cWQ8HNEFBeoUFpYHa12qRKTSz71kpwAquJyT4bEv6TGmeH0bHMCDSE/oRhYjECnFB8Xo3Aki8kD3VZVJ6kDrik7qwWU/29snrkXU/1JTDqY8WPvyxtmGC1vf6lbFmTtKjBxvJXmBFo8hYMjxXaCPAGO0rtODWXR5UYhL3VdlGLtSRX2bvOzOgDagtq+Ha4IgzC7g1iZUbA1Z1zxIcfy/cc8SrD5lJdzFHR2WrUGfRFzAje3OAD7kMPqjIfkmDlg3+fZ1NYmRHweRcr8J5Vny9X6Fe1C28wHmiOiXz++Efl4wHHS40w1rYQMyMMJbvpTWNFLQqeDR+EUVt/lLEtB3xAXYxnk0aAbDJ7qDGtDUWU636nWuybiIuScTe1pUBAsYTaR+0daq43EdFpVTMCge7shGGbMgILiQFo8o2WhjKzglPU1o3nNgxJ8l79D2eaGLBiuUjEH/+6IjMCrpB0xGdX8TnREa9JbDjeO0ztgx7HqMJ6NXV6q1pMlZd+InkwACdUUchjH1LPgdXYsV7FMX+ofmPp7Gw5UBFNB93mEkvvgNUYC95kTGk/5oO5A54sCXjLcUwWmlj/b6PG0V+MBFbUp+AkoS7h8/GwUSZmBOrCWr2/TyOwv8TizRYzsfY9XW3rwEK+QOOfGliGvOFdGoKx37wZgTz4/X1PbPfhHti/XTwP8sDXB8vVxZTz92f7YJ7Dk+q8GMsjAoxdZcgnJ1jVmRFQh5B6hENkRqDK7XDTZ05sxlI91WTNlPa5ajFsbBVVBdfji9SaPjVgqRTTvkQRvNhQBas6Tlg2EyiCdEPXcAw0luWlxtg3qS+bPpN8/WuwbaQr3oUnNTLS7YOAEbMQl56STYn/Sg00liKsxOC5RgBLQxBEGx+kEjhEcem8pGDq7orwA8AFuK3UZHFWNgKpCN1W+qoEr7oswE9gaVDxvlXgx89NIDoMwq+c4yumTEMd2opahHLPSyZXRmBRvNpe2JQIO4pl1pnqFrnNEyPpinSM6Bp+r9+pKM9EI4BXEuWK0yKaeMBOVmMHtY3Tp4pYee/m0ghw9o7hbjuxSYdnoS/CdRqsujDTZT9prgJQE41A0TUGADKFOlYNw2BUDwFXRoB7wvS2C7SSlPilmq9NwgXxxn+iC0SeArAqO3OaaATOEqOyZ7XsQnO8QkSaUTUEqlry0dFYBvg0yjxk/Vkim480n0QAzcs8DbC252d2ECtyD/ieOeNnUdbhaqwyMXsCHDk8rQLot6gPywTaWLnjCvymrctpUnjHmkpTUorSUq6JJSIzRBKFjG5AYQQIQ+a+k4zENfFQ83C7JozLy10zFT9mLZz0gNWonz+GoI+VD4/EOfEve8xMliOqYS8TRqDurizLhHer4aHm2/J5uIfBWLqYCewp6Y9xrAGlql6h9pQCfNHhw2qEqLokfPnZKHRJrj0D+e2AE8aSH1YW/SvBiaW0yxwSzDxIUVcmQ9HYzBFFqFl+gQO0OVokk2nsLpgOVHXCwoUR4KzbVXjwGskDzYP9HyU0vGzgAb+tRL+sS9+iLwmldUkPErNJOQCrjMEbnx8/WJUhdvQxBMeX6ZRzLeHZB5TgN9EI0B9DQBaY2RLM0i49Ul9gDNrkteZA7dIsquzFDA6ypP+MxYaXluL2DvzocUBhFlCF+PHzg3D1cPMcuky4wt4V+wEuiM1LsCKfYhVitgxWY9WBqzBTH/bzeJaKEl6SQ4Flo95DWDj8uGkYhqpuxZzFkpXl60Ulm8LrwGaDGnpPLCRRkd9r1Q8f/jrEW46H28V0l7wD8HF1SjCx/FZFZd+gfmOlvEryulDXM5NwMYvDuF1SYvzn61r2KZYp60fOZuFL1Nio6TsRlRirN/ViHbZYptMUXcubbraGvq48BDeWDOwrsLSoS0x1ebhdUNUN60ljE4/Pi6kubS4GzAJm6jJSf1zGCSJzQWX2UDgiXRgctMibnp1i8sNhEMrmiWNJgBWOPazVxY0oy6OuEWC25mLH2bWDDgFMLk4N+JGw6+6CXB0NkhWp6jJgkh5jx3UVlSXugviLIlTJCAwy5rgIS0jkVxmaWP6oDIMOXlvH/xs4SA5R1/ONaTfGqMzuct6tYE9or7yLCnw/r2tcuVXfU7zqnlyxVAYr9gRckaslXZnNwbGlUZGZwKjCK+uDuaQ9sQQaCMqu7z9L9OnypVdLuYdXVBAXYdxf6xJLPqbdLgk/Ap6RusSON89MXWK9vE5dJurvw3+BPQEXy7AyRuDVGvPoQTyqGIF+f9wW36NWdBpCP/KlHezghnSBBee7MxUVWVI/FycD1KWjAIlL4o37ELWbazJ1FV7sCiveoIfW1Gm0+7UJVnXZzolBUaehA3XtvCsj0OdTdonA8SHLg2mnGIxAmYenzP0a808v0zm5dlb/ujgmdGUE+OG4Wp4MwuFiWVfmPnoxAihEmW2m+kV8vnE3ZkZQ90iqwnMVVZc/SZq7VZQIA/LIin0Hu7F2d52N+M/iyUzg9zXlczVLceUj4MOBiRM09mPqOlmVmaV4MwLcb1wY2T0tEtDAqQHHNm1O7FDzGV8BY1jnHLzOUq4vuytv0UEscCOvatwG+eyn/7DcrEtLYuBi6eRqeTKoD0YAT8a6NC8GRWcpC7p2KJLSxYM0qACGgBtX5Ginzemw6t40+uNPXof4odUtjkl58S+p3b+OICN9yW6ED0NdcnVEyB4FpwN16akJVnevy2igv6tTszIu6N6NAPrxcDJ1elMBsCj2gHPJ3wtc26VLVpEyN9RUyNXZd1335VE1XDkxnSPGW9TEiO6cRnGScpUDXnWD7UZFcBXURBTv0wvqh2MYgWfL5Hom0Gd8x8QQEI+QF4xCJhnXO9QF8Qh2GVNAdobrkCsvuOdICB4MF1Nm/OFxHa57Jg8uuA27KsGFp995dcBO+m6lf/GKHEvbXYE3MyZegHX3Axj6SrWie0QLutbrcmAUiyKbKdO4LGDZVHf248rRhHvmwh+eM28MwFcq/CAmdfmdPqzirj6Jl8tiLGysva2mjvguYACq5gkcHJ5niU3YovtLi7qWSMJl8jUT6A+AgHjG5SUtIaCBwIZpoRkpyg5/HXKJGc49zAbqJDlxefRbJ5HmJExd1hh4sAZgNlDWhX5QLgwAPFxQ2c3dxo0ASpIcgqkdMQhZNObT7AKhSHm4MAJsCt5PzcXUG5hw/uJ0Z7YCZq7Dx8klwCzSFZHhhyWYq/B23K3x1897uY3Kz/hsBrqsfFx2AzWIEQCIIi6g39J1JMy8ztWdj5jPepLt2w7kI5iFNGWuiF103lK0ImvMz+g6MguxieeK2Fhm9ujC1XdQJt7cLuVkqdLPLFQk9oIoRt7+LoK++nrxEgCrx5YAn9OgZw5e73s50B+LoAummzvlCDvm11xCuTZdipclN68uEcyFU41rYvbG25gNtUlrTQKXmGIfouZqJtLXgejI810rJH6UaWfvwzWxeQlWTMsnzXaXBrCqe6Q7KjsvzTNLKkQei6G8kU0ZAeScUWNZkBWFRWAMARWupm0l8WnscldrXn6AuJ36ygDMQ42svOn4m3F4qH1mmcbHxGV5tv5NxTGHExDXP8Q+/1GsWIKA1Q89PlVFNt5Hh0emoZOgJo0Awsyp5QU6uDr68oh9bdaz4uDCLx5BxtxAa0sXjgE/JBJkzHgSweXmpScRC7PlZUrRoLInKMGNALvQZ6gNHVGMqI3zyraFoWjnhWXzwmVp+V19yTKLs+K2E8eePqbsfVxYgnEC4irhaEi8ifmokrdhLAy96ZkAoOEclFcTHiNQJnliyJtRZWw29NiJd0V4Z7qIvXclTxU+ZNmhlgHLG5+0t5i7DpryKe8k3pslWN2nwsDs5wxhHMII4DvAlI9jljRiB5UNoq5S2bPdPBy64HBFzAlBQ76JWQD7Tr72UXzLD/8ysQKT5Bn63YcwAgjFEVRejXWOP9hc6SLNJTfSpW5tNpy8EKhInOdL4gqvNlcm5jQCT0NeplUpCiNAjkIKnuCgkkYv1Bcup8xVAfPRr8iSqMq4Lt1jq4xfpQ+BLySiLet4U2WswT5tjFlhBglWeRWPsrD5m77EF2M5zV+omQBC5mVIXdA1Q4EOde96RP3nJEveKUkVcTn+Wl/N5xFeFbnS+vA2+6wa/ghNE8era6otNT1wxfHAihOloTP+iryGMj+FNAKkMOeHnkZ41PFAdzExKRt5ONr4oG+IKZmb8AyLmYjL5602FNbasMBgBFZgFjOxAcieiauXIqd0y3siIY0Alg0X4axzTtxrL4757lSUzVXWnLThlxIDGvNR2Jxk9DEbKntLiH7kyDpmrFw/L9HMBLhZeQktupqdeF66F00HVfah7l8f88ONpxv619ncqorLpH5gxRFljBvRroOp0D8qI0BJ89dn3E3q1NcJb3X5oLjkVTbyq+rYLKlI6Oqq+GVVOfr9yIb0OrUX1WXkoT+ORGCFM1sMxFKYMmVFcnaWlXeomnXI5QCCE9nFxlAaEUNwl7IatuD6ecnoeybQhwEMYygFx0kQ95pYhFiJjVVciwl2C0kcmTJLLlvpq6jMLH8W+xeHNgLsB5BBJou66C/gY4qX9wBQHxA3U9xGmySm/GTqxaMx60i4SZnyxjpVF2A4l/IudPw9WJG2n+ejbExAGVGiMgL/KcmJssryHiQj7o/LaNiCa/OOR32p8BsxJgSY8S/zNUjCl2Sq+HrQmNq2jX6ZYAVevp8/chb2sWpipvQMjbecBi70TIAHI29z0FWV25gewrpun3V1YQPs8OQhx5fcNfEgc6Q165pxAH6cGvSx8nGCAEa8+V2c/xeFZyiLVwxGIC8m2lUK66IANXFdaCPQ15H9ApYJJ6qRs7BOrD0ef1uqERyVNbNrAl8fY4AVxXLAChftOljxg99OjT2xEFhFZwTyNge7FC/ffzhjMQKDPxYeajwNyWFP9hn+5rPRtx/r+sFGGjBCo4uk2PLx4wzBE1zwXwEr0uKlYQUmrO37eOEizfMeem8kOiMwI1CyMu+6qmgT4mFJG5Nd8jrZapvWBe8yGvfKKBsBlloYiZiNYuuMANNV9gW6RPiAz3ZJIdOlVQgMOeHFsCdAReOlDAjbHPaZphbZgJ7cqsfGhO0SAkMRlDEYAXKlZZWx5syWmm1dIo5FOfo0MgRCIEAsAicePYrBCFC38A9qaWWUXFaPCQH4pDFJEBliVzgW/U2OsAhQI/TQmIwAsvxKjfJOk2hBH7oKoQwL/b9Hv1p/PjwWYUyOqUMAv4TleooxzAS4A+QcpODFJOri6QDHbi4q207d02sKO0FgqBBLLEaAs9anpKjnq8qOEzQrMmEPJKsIS0W21s0QKIQA2ZbJutyjWIxA1pHZguTs2nIAv4iZQrfLLjIE3CMw9JuKxQjgfZVWgJLYe+Kqu0KERv81IgPcFVxNj+II4Po8F9tMIGu3nECUrMQjxVWP40pOQW6JQxSTYkoRGDp2j2UmQE6BtPhp4tBJzNkVImlkjGmsuoKv6ZGPAIFQVDTuUQxGYEXJwUZZWgahoeOMfP2iv4KjUI5EjQyBUAgMueLHYATyfhRD3k2hUHM4Lkker3LIz1gZAmURYCN+05hmAmtImB9laPFifYfXYFcIfwj8IowMgVAIXKSBN4jJCJB6Kqv4AxVYzw+FlodxKSHVlgpBHtQ3lhEgcIlkWD6Ni2E5QJjw5zKAIU11l340OEXhHGVkCIRCgJyJywFsMRiBvMxCrKGXQqHlYdwZ8cxKouJhSGNpCAwhwOkUWbx7FIMRyEq/jbD42HepHuEzpQ856owMgVAIcDq1nPkoBiNwsgQi3fIkYsPQVwGGUDdgCw18TqjBbVxDQAhENxNgUzAtL/3QUUZHbh9OGmd2RBdTo50IUJb9nn3RQ88EKE99pVpa9tXT9B0prLtE6HNKlxQyXVqHAOnT76p2G5KHNgLsUJJqK42GQh5bB/VkgV+ijxc6ooup0V4E8NT9UwxGIO9kgMIkh7QX54mSv1yfHtsxnUyd9iFADMuNMRiB10oIykGn0a76grp5XSKKgjLDMTIEQiKAu/51MRiBeQmRVaJ7E32/GBIpD2PPiScViIwMgZAIrK7BL4/BCOApmFZY5AZ99xi13pSlQ0Sm14M7pI+p0k4EojACrEm+r5aWZfib+q6NJa3zHomDdAEVYIwMgZAILLvjhzwdIJTxixkofFTfsZPeNXq3FOpSpqSu3Z9p0Ycq0r0YlpBGYB+NT/7ANBqql9ahO4PO6G5kCIREYFaDXxjaCJwgAbKyCO+k7z8REiVPYx8tvnt64m1sDYGiCCyH6IecCWRlGEYRCnZ+r6hGLbrueMn60hbJa6J2E4GtpNZnQs4E2Jm8TC0tr+C1+u6xavg4d43IkvSirill+rQOgR0l8ekhjQBTfdIepxFrldnWwVpMYIDfvtildpUh4A2BZUe8UMuBA6QaqcTT6Gx98Xxv6odljKPQXFgRbHRDYIUDhcF8yJnABRr8WRk3AtfaIzt6o86TXs/pqG6mVnsQWP6NhZgJrCacvq2WVZATJyGchbpIi1LqGV1UzHRqFQL7S9r3hpoJvEADfzwDLjYM11Uj5rmLRLpnHDWMDIGQCCxH6IaYCbxPmu+boT1HaC8LiY7nsUn3jMumkSEQEgHiV3ru6yGMwFc07kYZ2uNIc0xIdDyPTRKV5XTPnscy9oZAGgLLhX6bNgIkDf2OGqmN0oi8/FzTVcqqwNxVnU2v+BA4QiKRz6PxmQBuwrgLpxFTZfYD/hUfZs4k+oU4PcwZN2NkCFRD4CPqRparxo0AvgH4CKRRl/0D+jpTeGSm2n2zXoaAMwSWKxM3uRxgCfB1NWIC0gjLhIXqMt0k5e7dZQVNt1YgsJzJu0kjMCtoqCOQRqQ/Xk+ti0FDgzr/Wf/J2hNpxRNkQrYegU9Lg63RokkjwLFf1lueN+TKrYc2XwEzAvkY2RX+EVjUEOTwbNQIELaYFQ9wuL7fz7/uQUeg6svNQSWwwQ2B2xFo3AjgKky5sftm3IFt9d1ZHb9D6P+7juto6rUDgeUcnk0tBwhbPDEDG87ON1T7bTvwqyzlQ9Tzmsq9raMh4A4B9t56m/RNGYEPaaxXZsi/oO+yUo25Uz0sp1U1/FVhRbDRDYEeAj9RW6NJI/ADDZZVYpxYgvdPwc2ZkY74CRgZAqERWN6Ib2ImUOTBZ8/gitCoNDB+ESwaEMOGMAR6CPR+/00YAcqMzWeAzqkBSQ+ngYiL6OV6NzIEAiNAha/eRn0TRiAvk84bJMdhgQFpaniiJ4miNDIEQiNwqwS4RxNGgEE4EsvykOOH8bXQiDQ0PslESCpiZAjEgAB+K3/0PRMgvz5JQtKIH39WboEYgHIpw5ZiRpCUkSEQAwK8pG/1bQTyjgapy5cVVRgDUC5lwCHqDJcMjZchUAMB9gRu8G0E8vLp7SAhPllDibZ1nZXAWUFUbdPH5G03AvitLPk0AkQEklU4jUiuwTVd9xIc1H9O/6HugJEhEAMCj5IQV/k0Aq/SAEdlaMq0eNoq8ZAv4dgY7r7JYAgIAXJd/tinEcgrwf0uCfDGKbsVNhOYshseubqEEtmUBgMAAAgFSURBVC/6NAIkCyVfYBo9W198IXKQXItHqDRZXo0MgRgQ2EBCXOTLCJBIkwCFFVM0vTIxEPgvTxO9WcqS793IEIgBAa8zAWrt4SmYRlQkphLRtNFBUrhX8MHIEIgAgedKhs/7mgmQz/wDGUoyLSaT0LQRfhGvnzalTd9oESDH4Kd9GYE8J6Fp3A/gSSBceu9oHwkTbNoQ2FkKn+bLCJwr5ptnINpzUpg2xKXvvBpRlUaGQAwI7CEhjvNlBNj4e2SKltTiWzMGBALIQPWlacigFABaG7ICAr06Hz6MwIPE+Gq1u6QIdaY+366CwF3ocrKUeGEXFDEdOoEAe3dH+DACeYkzpi1oaPBpIU5iWg1gJ341HVOCTer3+DACuAKfngEWRUiywos7hvOQOp/V/57XZQVNt1YhwHH1wT6MwC5ifFIGFL2zyVZB5U5Ygofm3LEzToZALQQW1Hs3H0Ygr9zY/TTw9bVEb2/nCyT6s9orvkneMQS8GQECg8gbOIkowTXNFXnz8it07BkzdSJH4EjJt5ePmQCMX52i/K/1OacH00qXSPG1p1V50zs6BI6TRHv4MAJMMV6Soi6FN9L8B6JDyINAPxLPXtUXI0MgAgTYu9vVhxHI2vxa0qB4C04r5YVXTysupncYBBY17CY+jECWQww/AvwIppV+KcUfOq3Km97RIdAr/OPDCHxEjDkhmEQX6sPZ6KBoTiDyKXI6YmQIxIDA+RJiMx9G4INivFeKhgQWbRGD9oFk+IPGvVegsW1YQ2AUgd5L2YcRmBfjtEi5RX1HNpNpJTZGZ6ZVedM7OgSWJNGqPozAPmJMktFJdLk+XD06KJoT6O8a6s7NDWcjGQKZCHgzAlkeg9McRkzdN5yljAyBWBAgD+gaPmYCxAZ8LkXLa/X5Q2JBoGE5KPlEcVYjQyAWBHp+Oz6MwFpifGmKln/R5/dR+1MsKDQoB8bvmgbHs6EMgTwErtMFD/ZhBBg4a+1LViGWBdNGVIC9ZdqUNn2jR+AOvozAD6T6E1LU7+U1ix4a9wLOiCXTLyNDICYEvBmBLK9BMu7uGxMKDcnyJI3zvYbGsmEMgSII3KaL7uZrJkAoMSHFk4jS3JsWkbBj1zxV+nyzYzqZOu1H4J6+jABegeek4HOjPuetiB/9NNHGUhYPLSNDICYE7ufLCBAkc5naKina7q7PSb89TURGITILGRkCMSHwUF9GACWZ9s+maLuoz6fNfRgswMTIEIgJgbV9GoF5aZoWQ/B7fbeZGqHF00LbStEzpkVZ07M1CDzepxGgDBlRg2nUS3fcGqjqC0oV5o/XZ2McDAGnCKzj0wggaVYSDfINkmUIL8JpIOoNUHfAyBCICQEvmYUGFcyrvcdR4mExIeJRlleI9zEe+RtrQ6AKApv6ngnkvf1uktSEFjMr6DrNSUHyLxoZAjEh4KX4yKCCpBcnohC/gDR6j76gJlrXaX8pOC2znq7fyy7pt43vmQBgzaulnRLw/T/UyMXf9aAimwl06afTHV28zwSAaiM1TglWzMDtPH1HRiIyD3WV3iHF3tJV5Uyv1iLQiBEAnbPUts6BibLdO7QWynzB82ZE+RzsCkPAPQIHNrEcQGwcgz6mRnadLOrVS3evZxQcPyApXhuFJCaEIfBvBPZuyggw5BFqr8lBn/0BZgOf6uBdsplAB29qB1RqbCYAVlQeIs/Ao3OA+4W+P0jt+A4APKhCVnm2jqlq6rQIgbc3ORMAl73VSCqSR7/SBQeqUc2oK5SVaKUrOpoe7UPgkKaNABAVfSOyNNhNjb2ELlBRvbugq+nQHgQWQhiB1YQPpcoIMMoj0h8dpXak2s/yLo78e+IG8KA0MgRiQuCoEEYAAB6nRmz9AwuigSMRUXhtdiiymUDBm22XNYpAkJlAX8N1E0NAKu4iRLQh4cfMCtoYeZiVZKWI/naNIeADgcVQM4G+MjvrD3IKPKqEdiQiOVXtNDU2ENtCWWHVbdHB5OweAqeHNgJAOqt2ulqeI9Eo/Ffog0MSgxD7zMBKkHXvx9MVjYLPBPpAkpj0FLUNKyB7vfosqOFXEGvsQVaR1goqWxdDwBkC0RgBNLq/Gn4EuNYW3ScYReLz+oBgJP6NxSDgJHWsWlY4tbM7aowMgZIIfCWG5cCozAQasZO+UkllBi8nWQn7BswOLq7Bx0XXIu7SLsYxHoZAFQSWYjQCKDKbzAi2qaLVSJ+f6v9U/vlW8m+TpcD21JhHO9DBWBgCvhC4LFYjgMJ3VTtAjSVCnVnBKHgYhP6SgVkCnok+aHsx/ZBa2Q1PH7IYT0MgDYFoZwKDAmMAXqe2X2IYXN5Olg2XquGExIyBf2lsNlYlfvT8+DECRoZA7Ai0wgj0QcS7kOzEr/RgDEZvFEagbxBu0N9LyQXX6F9mDv1/SZDK/2fU8ILcMvnx29s/9kff5Osj0Coj0BeafIQ7qe2oRt0CI0PAEKiOwJEx7wnkqYVvwZzadmp2/JaHln1vCExGoLEcg75vAHEIFDjtNzYVjQwBQyAbAWpj7tHmmUCaeusPGINZ/X1nexIMAUNgDAHibvZQO7eLRmBQW6obsVRYK/mXvx9gD4QhYAj0Uvj16oF03QiM3mtOGDAE/YZxYFffyBCYFgQ47SIcn9Y7Cp82IzDpRs/ow8H2iJH/T8vDYXp2H4FvJD9+gvWWyYxA9o0nMzKnEDSCmphJsJzAgYm/8Qfgb743MgRiRIAwe8LuSeNPLM3SqJD/D5B6yEN/dcyQAAAAAElFTkSuQmCC";
  const _hoisted_1 = ["src"];
  const _hoisted_2 = ["stroke-dashoffset"];
  const _hoisted_3 = {
    key: 1,
    class: "mini-mode-dots"
  };
  const _hoisted_4 = { class: "expand-icon" };
  const _hoisted_5 = { class: "mini-menu-caption" };
  const _hoisted_6 = {
    key: 0,
    class: "caption-count"
  };
  const _hoisted_7 = { class: "mini-queue-cover" };
  const _hoisted_8 = ["src"];
  const _hoisted_9 = { key: 1 };
  const _hoisted_10 = { class: "mini-queue-body" };
  const _hoisted_11 = { class: "mini-queue-name" };
  const _hoisted_12 = { class: "mini-queue-meta" };
  const _hoisted_13 = { class: "mini-queue-bar" };
  const _hoisted_14 = { class: "option-icon queue-icon" };
  const _hoisted_15 = { class: "mini-menu-caption" };
  const _hoisted_16 = { class: "caption-count" };
  const _hoisted_17 = ["aria-pressed", "title"];
  const _hoisted_18 = { class: "option-icon" };
  const _hoisted_19 = { class: "option-label" };
  const _hoisted_20 = { class: "option-state" };
  const _hoisted_21 = { class: "message-container" };
  const _hoisted_22 = { class: "script-info" };
  const _hoisted_23 = ["src"];
  const _hoisted_24 = { class: "header-links" };
  const _hoisted_25 = ["href"];
  const miniMenuCloseDelay = 220;
  const miniButtonSize = 60;
  const miniDragDelay = 180;
  const _sfc_main$1 = {
    __name: "index",
    setup(__props) {
      const scriptInfo = getScriptInfo();
      const setting = useSettingStore();
      const { officialUrl } = pinia.storeToRefs(setting);
      const isMini = vue.ref(Boolean(setting.miniMode));
      const mainWrapRef = vue.ref(null);
      const headerLeftRef = vue.ref(null);
      const boxSize = vue.ref({ width: 400, height: 700 });
      const isShow = vue.ref(true);
      const messageStore = useMessageStore();
      const messageList = vue.ref(messageStore.messageList);
      const backendTabKeys = ["1", "record"];
      const isBackendActive = vue.computed(() => backendTabKeys.includes(setting.tabIndex));
      const assistModes = [{ key: "video" }, { key: "answer" }];
      const activeModes = vue.computed(() => assistModes.filter((mode) => setting.assistMode[mode.key]));
      const hasActiveMode = vue.computed(() => activeModes.value.length > 0);
      const autoChangeChapterConfig = vue.computed(() => setting.config.basicConfig.autoChangeChapter);
      const toggleAutoChangeChapter = () => {
        autoChangeChapterConfig.value.value = !autoChangeChapterConfig.value.value;
      };
      const queueStore = useCourseQueueStore();
      const ringCircumference = 2 * Math.PI * 26;
      const queueCoverBroken = vue.ref(false);
      const queuePercent = vue.computed(
        () => queueStore.items.length ? Math.round(queueStore.finishedCount / queueStore.items.length * 100) : 0
      );
      const queueHero = vue.computed(() => {
        if (queueStore.currentItem) return queueStore.currentItem;
        if (queueStore.status === "finished") return null;
        return queueStore.items.find((item) => item.status === "pending") || null;
      });
      const queueStatusText = vue.computed(() => {
        if (queueStore.status === "running") return "学习中";
        if (queueStore.status === "paused") return "已暂停";
        const done = queueStore.items.filter((item) => item.status === "done").length;
        return `完成 ${done} 门`;
      });
      vue.watch(() => {
        var _a;
        return (_a = queueHero.value) == null ? void 0 : _a.key;
      }, () => {
        queueCoverBroken.value = false;
      });
      const isMiniMenuOpen = vue.ref(false);
      const miniMenuPlacement = vue.ref({ vertical: "up", horizontal: "right" });
      let miniMenuCloseTimer = null;
      const updateMiniMenuPlacement = () => {
        var _a;
        const rect = (_a = mainWrapRef.value) == null ? void 0 : _a.getBoundingClientRect();
        if (!rect) return;
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        miniMenuPlacement.value = {
          vertical: centerY > window.innerHeight / 2 ? "up" : "down",
          horizontal: centerX > window.innerWidth / 2 ? "right" : "left"
        };
      };
      const openMiniMenu = () => {
        clearTimeout(miniMenuCloseTimer);
        if (isMiniPressing.value || isMiniDragging.value) return;
        updateMiniMenuPlacement();
        isMiniMenuOpen.value = true;
      };
      const scheduleCloseMiniMenu = () => {
        clearTimeout(miniMenuCloseTimer);
        miniMenuCloseTimer = window.setTimeout(() => {
          isMiniMenuOpen.value = false;
        }, miniMenuCloseDelay);
      };
      const closeMiniMenu = () => {
        clearTimeout(miniMenuCloseTimer);
        isMiniMenuOpen.value = false;
      };
      const expandFromMenu = () => {
        closeMiniMenu();
        changeBoxSize();
      };
      const openQueuePanel = () => {
        setting.tabIndex = "queue";
        expandFromMenu();
      };
      vue.onBeforeUnmount(() => {
        clearTimeout(miniMenuCloseTimer);
      });
      const getPopupContainer = () => {
        return headerLeftRef.value || mainWrapRef.value || document.body;
      };
      const openProviderSettings = () => {
        closeMiniMenu();
        setting.tabIndex = "4";
        if (isMini.value) changeBoxSize();
        setTimeout(openCustomProvidersQuickEditor, 250);
      };
      const handleBackendMenuClick = ({ key }) => {
        if (key === "providers") {
          openProviderSettings();
          return;
        }
        if (key === "log") {
          setting.tabIndex = "1";
          return;
        }
        if (key === "record") {
          setting.tabIndex = "record";
        }
      };
      vue.watch(
        setting,
        () => {
          GM_setValue("setting", JSON.stringify(setting.$state));
        },
        { deep: true }
      );
      const position = vue.ref({
        right: setting.position.right || "0px",
        top: setting.position.top || "0px"
      });
      const miniPosition = vue.ref({
        right: setting.position.miniRight || "16px",
        bottom: setting.position.miniBottom || "16px"
      });
      const displayPosition = vue.computed(() => {
        if (isMini.value) {
          return miniPosition.value;
        }
        return position.value;
      });
      const isDragging = vue.ref(false);
      const dragOffset = vue.ref({ x: 0, y: 0 });
      const isMiniPressing = vue.ref(false);
      const isMiniDragging = vue.ref(false);
      const miniDragOffset = vue.ref({ x: 0, y: 0 });
      const miniDragTimer = vue.ref(null);
      const miniDragStartPoint = vue.ref({ x: 0, y: 0 });
      const persistPosition = () => {
        setting.position.right = position.value.right;
        setting.position.top = position.value.top;
      };
      const persistMiniPosition = () => {
        setting.position.miniRight = miniPosition.value.right;
        setting.position.miniBottom = miniPosition.value.bottom;
      };
      const syncPositionWithRect = () => {
        if (!mainWrapRef.value) return;
        const rect = mainWrapRef.value.getBoundingClientRect();
        position.value = {
          right: Math.max(0, window.innerWidth - rect.right) + "px",
          top: Math.max(0, rect.top) + "px"
        };
      };
      const changeBoxSize = () => {
        isMini.value = !isMini.value;
        setting.miniMode = isMini.value;
        if (!isMini.value) {
          vue.nextTick(() => {
            updateBoxSize();
            checkAndFixPosition();
          });
        }
      };
      const startMiniDrag = (event) => {
        var _a;
        event.preventDefault();
        closeMiniMenu();
        isMiniPressing.value = true;
        isMiniDragging.value = false;
        miniDragStartPoint.value = { x: event.clientX, y: event.clientY };
        const rect = (_a = mainWrapRef.value) == null ? void 0 : _a.getBoundingClientRect();
        miniDragOffset.value = {
          x: rect ? event.clientX - rect.left : miniButtonSize / 2,
          y: rect ? event.clientY - rect.top : miniButtonSize / 2
        };
        miniDragTimer.value = window.setTimeout(() => {
          if (isMiniPressing.value) {
            isMiniDragging.value = true;
          }
        }, miniDragDelay);
        document.addEventListener("pointermove", dragMini);
        document.addEventListener("pointerup", endMiniDrag);
      };
      const dragMini = (event) => {
        if (!isMiniPressing.value) return;
        const movedDistance = Math.hypot(
          event.clientX - miniDragStartPoint.value.x,
          event.clientY - miniDragStartPoint.value.y
        );
        if (!isMiniDragging.value && movedDistance < 4) return;
        if (!isMiniDragging.value) {
          clearTimeout(miniDragTimer.value);
          isMiniDragging.value = true;
        }
        const newLeft = Math.min(
          Math.max(0, event.clientX - miniDragOffset.value.x),
          window.innerWidth - miniButtonSize
        );
        const newTop = Math.min(
          Math.max(0, event.clientY - miniDragOffset.value.y),
          window.innerHeight - miniButtonSize
        );
        miniPosition.value = {
          right: window.innerWidth - newLeft - miniButtonSize + "px",
          bottom: window.innerHeight - newTop - miniButtonSize + "px"
        };
      };
      const endMiniDrag = () => {
        clearTimeout(miniDragTimer.value);
        const shouldExpand = isMiniPressing.value && !isMiniDragging.value;
        isMiniPressing.value = false;
        document.removeEventListener("pointermove", dragMini);
        document.removeEventListener("pointerup", endMiniDrag);
        if (shouldExpand) {
          changeBoxSize();
          return;
        }
        persistMiniPosition();
        isMiniDragging.value = false;
      };
      const startDrag = (event) => {
        event.preventDefault();
        if (!mainWrapRef.value) return;
        const rect = mainWrapRef.value.getBoundingClientRect();
        isDragging.value = true;
        dragOffset.value = {
          x: rect.right - event.clientX,
          y: event.clientY - rect.top
        };
        document.addEventListener("mousemove", drag);
        document.addEventListener("mouseup", endDrag);
      };
      const drag = (e) => {
        if (!isDragging.value) return;
        let newRight = window.innerWidth - e.clientX - dragOffset.value.x;
        let newY = e.clientY - dragOffset.value.y;
        if (newRight < 0) {
          newRight = 0;
        }
        if (newRight + boxSize.value.width > window.innerWidth) {
          newRight = window.innerWidth - boxSize.value.width;
        }
        if (newY < 0) {
          newY = 0;
        }
        if (newY + boxSize.value.height > window.innerHeight) {
          newY = window.innerHeight - boxSize.value.height;
        }
        position.value = {
          right: newRight + "px",
          top: newY + "px"
        };
      };
      const endDrag = () => {
        isDragging.value = false;
        persistPosition();
        document.removeEventListener("mousemove", drag);
        document.removeEventListener("mouseup", endDrag);
      };
      const updateBoxSize = () => {
        if (isMini.value) return;
        if (mainWrapRef.value) {
          const rect = mainWrapRef.value.getBoundingClientRect();
          boxSize.value = {
            width: rect.width,
            height: rect.height
          };
        }
      };
      const checkAndFixPosition = () => {
        if (isMini.value) return;
        if (!mainWrapRef.value) return;
        const rect = mainWrapRef.value.getBoundingClientRect();
        const currentRight = parseInt(position.value.right) || 0;
        const currentTop = parseInt(position.value.top) || 0;
        let needFix = false;
        let newRight = currentRight;
        let newTop = currentTop;
        if (currentRight + rect.width > window.innerWidth) {
          newRight = Math.max(0, window.innerWidth - rect.width);
          needFix = true;
        }
        if (currentRight < 0) {
          newRight = 0;
          needFix = true;
        }
        if (currentTop < 0) {
          newTop = 0;
          needFix = true;
        }
        if (currentTop + rect.height > window.innerHeight) {
          newTop = Math.max(0, window.innerHeight - rect.height);
          needFix = true;
        }
        if (needFix) {
          position.value = {
            right: newRight + "px",
            top: newTop + "px"
          };
          persistPosition();
          console.log("位置已修正，防止超出屏幕边界");
        }
      };
      vue.onMounted(async () => {
        await vue.nextTick();
        if (!isMini.value) {
          updateBoxSize();
          syncPositionWithRect();
          persistPosition();
          checkAndFixPosition();
        }
        if (window.ResizeObserver) {
          const resizeObserver = new ResizeObserver(() => {
            if (isMini.value) return;
            updateBoxSize();
            checkAndFixPosition();
          });
          if (mainWrapRef.value) {
            resizeObserver.observe(mainWrapRef.value);
          }
        }
      });
      return (_ctx, _cache) => {
        const _component_a_alert = vue.resolveComponent("a-alert");
        const _component_a_menu_item = vue.resolveComponent("a-menu-item");
        const _component_a_menu = vue.resolveComponent("a-menu");
        const _component_a_dropdown = vue.resolveComponent("a-dropdown");
        return isShow.value ? (vue.openBlock(), vue.createElementBlock("div", {
          key: 0,
          class: vue.normalizeClass(["main-wrap", { mini: isMini.value }]),
          style: vue.normalizeStyle(displayPosition.value),
          ref_key: "mainWrapRef",
          ref: mainWrapRef
        }, [
          isMini.value ? (vue.openBlock(), vue.createElementBlock("div", {
            key: 0,
            class: "mini-dock",
            onMouseenter: openMiniMenu,
            onMouseleave: scheduleCloseMiniMenu
          }, [
            vue.createElementVNode("button", {
              class: vue.normalizeClass(["mini-logo-button", { "menu-open": isMiniMenuOpen.value }]),
              type: "button",
              title: "展开 SkyClass 助手",
              onPointerdown: vue.withModifiers(startMiniDrag, ["stop"]),
              onDragstart: _cache[0] || (_cache[0] = vue.withModifiers(() => {
              }, ["prevent"]))
            }, [
              vue.createElementVNode("img", {
                class: "mini-logo",
                src: vue.unref(logoUrl),
                alt: "SkyClass"
              }, null, 8, _hoisted_1)
            ], 34),
            vue.unref(queueStore).hasQueue ? (vue.openBlock(), vue.createElementBlock("svg", {
              key: 0,
              class: vue.normalizeClass(["mini-queue-ring", `is-${vue.unref(queueStore).status}`]),
              viewBox: "0 0 56 56"
            }, [
              _cache[14] || (_cache[14] = vue.createElementVNode("circle", {
                class: "ring-track",
                cx: "28",
                cy: "28",
                r: "26"
              }, null, -1)),
              vue.createElementVNode("circle", {
                class: "ring-bar",
                cx: "28",
                cy: "28",
                r: "26",
                "stroke-dasharray": ringCircumference,
                "stroke-dashoffset": ringCircumference * (1 - queuePercent.value / 100)
              }, null, 8, _hoisted_2)
            ], 2)) : vue.createCommentVNode("", true),
            hasActiveMode.value ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_3, [
              (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(activeModes.value, (mode) => {
                return vue.openBlock(), vue.createElementBlock("i", {
                  key: mode.key,
                  class: vue.normalizeClass(["mode-dot", mode.key])
                }, null, 2);
              }), 128))
            ])) : vue.createCommentVNode("", true),
            vue.createVNode(vue.Transition, { name: "mini-menu" }, {
              default: vue.withCtx(() => {
                var _a, _b, _c, _d;
                return [
                  isMiniMenuOpen.value ? (vue.openBlock(), vue.createElementBlock("div", {
                    key: 0,
                    class: vue.normalizeClass(["mini-menu", `dir-${miniMenuPlacement.value.vertical}`, `align-${miniMenuPlacement.value.horizontal}`]),
                    onPointerdown: _cache[5] || (_cache[5] = vue.withModifiers(() => {
                    }, ["stop"]))
                  }, [
                    vue.createElementVNode("button", {
                      class: "mini-menu-expand",
                      type: "button",
                      onClick: expandFromMenu
                    }, [
                      vue.createElementVNode("span", _hoisted_4, [
                        vue.createVNode(vue.unref(ExpandAltOutlined))
                      ]),
                      _cache[15] || (_cache[15] = vue.createElementVNode("span", { class: "expand-text" }, [
                        vue.createElementVNode("span", { class: "expand-title" }, "展开窗口"),
                        vue.createElementVNode("span", { class: "expand-desc" }, "恢复完整面板")
                      ], -1)),
                      vue.createVNode(vue.unref(RightOutlined), { class: "expand-arrow" })
                    ]),
                    vue.unref(queueStore).enabled ? (vue.openBlock(), vue.createElementBlock(vue.Fragment, { key: 0 }, [
                      vue.createElementVNode("div", _hoisted_5, [
                        _cache[16] || (_cache[16] = vue.createElementVNode("span", null, "课程队列", -1)),
                        vue.unref(queueStore).hasQueue ? (vue.openBlock(), vue.createElementBlock("span", _hoisted_6, vue.toDisplayString(vue.unref(queueStore).finishedCount) + "/" + vue.toDisplayString(vue.unref(queueStore).items.length), 1)) : vue.createCommentVNode("", true)
                      ]),
                      vue.unref(queueStore).hasQueue ? (vue.openBlock(), vue.createElementBlock("div", {
                        key: 0,
                        class: "mini-queue-card",
                        title: "查看课程队列",
                        onClick: openQueuePanel
                      }, [
                        vue.createElementVNode("div", _hoisted_7, [
                          ((_a = queueHero.value) == null ? void 0 : _a.cover) && !queueCoverBroken.value ? (vue.openBlock(), vue.createElementBlock("img", {
                            key: 0,
                            referrerpolicy: "no-referrer",
                            src: queueHero.value.cover,
                            onError: _cache[1] || (_cache[1] = ($event) => queueCoverBroken.value = true)
                          }, null, 40, _hoisted_8)) : (vue.openBlock(), vue.createElementBlock("span", _hoisted_9, vue.toDisplayString(vue.unref(queueStore).status === "finished" ? "✓" : (_c = (_b = queueHero.value) == null ? void 0 : _b.name) == null ? void 0 : _c.slice(0, 1)), 1))
                        ]),
                        vue.createElementVNode("div", _hoisted_10, [
                          vue.createElementVNode("div", _hoisted_11, vue.toDisplayString(vue.unref(queueStore).status === "finished" ? "队列已结束" : (_d = queueHero.value) == null ? void 0 : _d.name), 1),
                          vue.createElementVNode("div", _hoisted_12, [
                            vue.createElementVNode("i", {
                              class: vue.normalizeClass(["mini-queue-dot", `is-${vue.unref(queueStore).status}`])
                            }, null, 2),
                            vue.createTextVNode(" " + vue.toDisplayString(queueStatusText.value), 1)
                          ]),
                          vue.createElementVNode("div", _hoisted_13, [
                            vue.createElementVNode("div", {
                              class: "mini-queue-bar-inner",
                              style: vue.normalizeStyle({ width: `${queuePercent.value}%` })
                            }, null, 4)
                          ])
                        ]),
                        vue.unref(queueStore).status === "running" ? (vue.openBlock(), vue.createElementBlock("button", {
                          key: 0,
                          class: "mini-queue-action",
                          type: "button",
                          title: "暂停队列",
                          onClick: _cache[2] || (_cache[2] = vue.withModifiers(($event) => vue.unref(queueStore).pause(), ["stop"]))
                        }, [
                          vue.createVNode(vue.unref(PauseOutlined))
                        ])) : vue.unref(queueStore).status === "paused" ? (vue.openBlock(), vue.createElementBlock("button", {
                          key: 1,
                          class: "mini-queue-action is-primary",
                          type: "button",
                          title: "继续队列",
                          onClick: _cache[3] || (_cache[3] = vue.withModifiers(($event) => vue.unref(queueStore).resume(), ["stop"]))
                        }, [
                          vue.createVNode(vue.unref(CaretRightOutlined))
                        ])) : vue.createCommentVNode("", true)
                      ])) : (vue.openBlock(), vue.createElementBlock("button", {
                        key: 1,
                        class: "mini-menu-option",
                        type: "button",
                        onClick: openQueuePanel
                      }, [
                        vue.createElementVNode("span", _hoisted_14, [
                          vue.createVNode(vue.unref(OrderedListOutlined))
                        ]),
                        _cache[17] || (_cache[17] = vue.createElementVNode("span", { class: "option-label" }, "选择课程加入队列", -1)),
                        vue.createVNode(vue.unref(RightOutlined), { class: "option-arrow" })
                      ]))
                    ], 64)) : vue.createCommentVNode("", true),
                    vue.createElementVNode("div", _hoisted_15, [
                      _cache[18] || (_cache[18] = vue.createElementVNode("span", null, "辅助模式", -1)),
                      vue.createElementVNode("span", _hoisted_16, vue.toDisplayString(activeModes.value.length) + "/" + vue.toDisplayString(assistModes.length), 1)
                    ]),
                    vue.createVNode(_sfc_main$8, { class: "mini-mode-grid" }),
                    vue.createElementVNode("button", {
                      type: "button",
                      class: vue.normalizeClass(["mini-menu-option", { active: autoChangeChapterConfig.value.value }]),
                      "aria-pressed": autoChangeChapterConfig.value.value,
                      title: autoChangeChapterConfig.value.tips,
                      onClick: _cache[4] || (_cache[4] = ($event) => toggleAutoChangeChapter())
                    }, [
                      vue.createElementVNode("span", _hoisted_18, [
                        vue.createVNode(vue.unref(NodeIndexOutlined))
                      ]),
                      vue.createElementVNode("span", _hoisted_19, vue.toDisplayString(autoChangeChapterConfig.value.text), 1),
                      vue.createElementVNode("span", _hoisted_20, vue.toDisplayString(autoChangeChapterConfig.value.value ? "已开启" : "已关闭"), 1)
                    ], 10, _hoisted_17)
                  ], 34)) : vue.createCommentVNode("", true)
                ];
              }),
              _: 1
            })
          ], 32)) : vue.createCommentVNode("", true),
          vue.withDirectives(vue.createElementVNode("div", null, [
            vue.createElementVNode("div", null, [
              vue.createElementVNode("div", _hoisted_21, [
                (vue.openBlock(true), vue.createElementBlock(vue.Fragment, null, vue.renderList(messageList.value, (message2) => {
                  return vue.openBlock(), vue.createBlock(_component_a_alert, {
                    key: message2,
                    style: { "margin-top": "5px" },
                    message: message2.text,
                    type: message2.type,
                    closable: ""
                  }, null, 8, ["message", "type"]);
                }), 128))
              ])
            ]),
            vue.createElementVNode("div", {
              class: "main-box",
              onWheel: _cache[12] || (_cache[12] = vue.withModifiers(() => {
              }, ["stop"])),
              onTouchmove: _cache[13] || (_cache[13] = vue.withModifiers(() => {
              }, ["stop"]))
            }, [
              vue.createElementVNode("div", {
                class: "box-header",
                onMousedown: startDrag
              }, [
                vue.createElementVNode("div", {
                  class: "header-left",
                  ref_key: "headerLeftRef",
                  ref: headerLeftRef
                }, [
                  vue.createElementVNode("span", _hoisted_22, [
                    vue.createElementVNode("img", {
                      class: "script-logo",
                      src: vue.unref(logoUrl),
                      alt: "SkyClass"
                    }, null, 8, _hoisted_23),
                    vue.createTextVNode(" SkyClass-" + vue.toDisplayString(vue.unref(scriptInfo).version), 1)
                  ]),
                  vue.createElementVNode("div", _hoisted_24, [
                    vue.unref(officialUrl) ? (vue.openBlock(), vue.createElementBlock("a", {
                      key: 0,
                      class: "backend-entry",
                      href: vue.unref(officialUrl),
                      target: "_blank",
                      rel: "noopener noreferrer",
                      onClick: _cache[6] || (_cache[6] = vue.withModifiers(() => {
                      }, ["stop"])),
                      onMousedown: _cache[7] || (_cache[7] = vue.withModifiers(() => {
                      }, ["stop"]))
                    }, "官网", 40, _hoisted_25)) : vue.createCommentVNode("", true),
                    vue.createVNode(_component_a_dropdown, {
                      placement: "bottomLeft",
                      trigger: ["hover"],
                      overlayClassName: "backend-dropdown-overlay",
                      getPopupContainer
                    }, {
                      overlay: vue.withCtx(() => [
                        vue.createVNode(_component_a_menu, { onClick: handleBackendMenuClick }, {
                          default: vue.withCtx(() => [
                            vue.createVNode(_component_a_menu_item, { key: "providers" }, {
                              default: vue.withCtx(() => [
                                vue.createTextVNode("🔌 题库与 AI 接口")
                              ]),
                              _: 1
                            }),
                            vue.createVNode(_component_a_menu_item, { key: "log" }, {
                              default: vue.withCtx(() => [..._cache[19] || (_cache[19] = [
                                vue.createTextVNode("📄 日志输出", -1)
                              ])]),
                              _: 1
                            }),
                            vue.createVNode(_component_a_menu_item, { key: "record" }, {
                              default: vue.withCtx(() => [..._cache[20] || (_cache[20] = [
                                vue.createTextVNode("📝 答题记录", -1)
                              ])]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      default: vue.withCtx(() => [
                        vue.createElementVNode("span", {
                          class: vue.normalizeClass(["backend-entry", { active: isBackendActive.value }]),
                          onClick: _cache[8] || (_cache[8] = vue.withModifiers(() => {
                          }, ["stop"])),
                          onMousedown: _cache[9] || (_cache[9] = vue.withModifiers(() => {
                          }, ["stop"]))
                        }, " 后台 ", 34)
                      ]),
                      _: 1
                    })
                  ])
                ], 512),
                vue.createElementVNode("div", {
                  class: "box-size-toggle",
                  onClick: vue.withModifiers(changeBoxSize, ["stop"]),
                  onMousedown: _cache[10] || (_cache[10] = vue.withModifiers(() => {
                  }, ["stop"]))
                }, [
                  vue.createVNode(vue.unref(ShrinkOutlined))
                ], 32)
              ], 32),
              vue.createVNode(_sfc_main$2, {
                class: "box-content",
                onCustomEvent: _cache[11] || (_cache[11] = (newValue) => isShow.value = newValue)
              })
            ], 32)
          ], 512), [
            [vue.vShow, !isMini.value]
          ])
        ], 6)) : vue.createCommentVNode("", true);
      };
    }
  };
  const _sfc_main = /* @__PURE__ */ vue.defineComponent({
    __name: "App",
    setup(__props) {
      const shadowRoot = vue.inject("shadowRoot");
      const getPopupContainer = () => {
        var _a;
        return ((_a = shadowRoot == null ? void 0 : shadowRoot.querySelector) == null ? void 0 : _a.call(shadowRoot, "#abc-helper-app")) ?? document.body;
      };
      return (_ctx, _cache) => {
        const _component_a_style_provider = vue.resolveComponent("a-style-provider");
        const _component_a_config_provider = vue.resolveComponent("a-config-provider");
        return vue.openBlock(), vue.createBlock(_component_a_config_provider, { getPopupContainer }, {
          default: vue.withCtx(() => [
            vue.createVNode(_component_a_style_provider, { container: vue.unref(shadowRoot) }, {
              default: vue.withCtx(() => [
                vue.createVNode(_sfc_main$1)
              ]),
              _: 1
            }, 8, ["container"])
          ]),
          _: 1
        });
      };
    }
  });
  const hookError = () => {
    console.log("hookError");
    const oldset = _unsafeWindow.setInterval;
    const oldout = _unsafeWindow.setTimeout;
    _unsafeWindow.setInterval = function(...args) {
      const err = new Error("");
      if (err.stack && err.stack.indexOf("checkoutNotTrustScript") !== -1) {
        return -1;
      }
      return oldset.call(this, ...args);
    };
    _unsafeWindow.setTimeout = function(...args) {
      const err = new Error("");
      if (err.stack && err.stack.indexOf("checkoutNotTrustScript") !== -1) {
        return -1;
      }
      return oldout.call(this, ...args);
    };
  };
  const VIDEO_SELECTOR = "video.media-preview__video, video";
  const READY_INTERVAL = 2;
  const WAIT_VIDEO_TIMEOUT = 30;
  const RATE_FIX_WINDOW_MS = 1e3;
  const RATE_FIX_LIMIT = 10;
  const rateDescriptor = Object.getOwnPropertyDescriptor(HTMLMediaElement.prototype, "playbackRate");
  const readNativeRate = (video) => (rateDescriptor == null ? void 0 : rateDescriptor.get) ? Number(rateDescriptor.get.call(video)) : video.playbackRate;
  const writeNativeRate = (video, rate) => {
    if (rateDescriptor == null ? void 0 : rateDescriptor.set) rateDescriptor.set.call(video, rate);
    else video.playbackRate = rate;
  };
  const waitForVideo = async () => {
    for (let i = 0; i < WAIT_VIDEO_TIMEOUT * 2; i++) {
      const video = document.querySelector(VIDEO_SELECTOR);
      if (video) return video;
      await sleep(0.5);
    }
    return null;
  };
  const startHikePreviewAgent = async () => {
    const fileId = new URLSearchParams(location.search).get("fileId") ?? "";
    if (!fileId || window.parent === window) return;
    const video = await waitForVideo();
    if (!video) return;
    let started = false;
    let stopped = false;
    let targetRate = 1;
    let fixWindowStart = 0;
    let fixCount = 0;
    let resumeTimer = null;
    let parentOrigin = "*";
    const post = (event) => {
      window.parent.postMessage(
        {
          source: HIKE_MESSAGE_SOURCE.preview,
          event,
          fileId,
          duration: Number.isFinite(video.duration) ? video.duration : 0,
          currentTime: video.currentTime
        },
        parentOrigin
      );
    };
    const keepRate = () => {
      if (!started || stopped || readNativeRate(video) === targetRate) return;
      const now = Date.now();
      if (now - fixWindowStart > RATE_FIX_WINDOW_MS) {
        fixWindowStart = now;
        fixCount = 0;
      }
      if (fixCount >= RATE_FIX_LIMIT) return;
      fixCount++;
      writeNativeRate(video, targetRate);
    };
    const play = () => {
      if (stopped || video.ended) return;
      video.muted = true;
      writeNativeRate(video, targetRate);
      video.play().catch(() => {
      });
    };
    const scheduleResume = () => {
      if (!started || stopped || video.ended || resumeTimer !== null) return;
      resumeTimer = window.setTimeout(() => {
        resumeTimer = null;
        play();
      }, 1e3);
    };
    const handleCommand = (message2) => {
      if (message2.fileId !== fileId) return;
      if (message2.command === "stop") {
        stopped = true;
        video.pause();
        return;
      }
      targetRate = message2.rate > 0 ? message2.rate : 1;
      stopped = false;
      if (message2.command === "replay") video.currentTime = 0;
      started = true;
      play();
    };
    window.addEventListener("message", (event) => {
      if (!isPolymasOrigin(event.origin) || !isStudyMessage(event.data)) return;
      parentOrigin = event.origin;
      handleCommand(event.data);
    });
    video.addEventListener("ratechange", keepRate);
    video.addEventListener("pause", scheduleResume);
    video.addEventListener("ended", () => {
      if (started && !stopped) post("ended");
    });
    while (!started) {
      post("ready");
      await sleep(READY_INTERVAL);
    }
  };
  const url = _unsafeWindow.location.href;
  const isTopWindow = _unsafeWindow.self === _unsafeWindow.top;
  if (_unsafeWindow.__abcHelperLoaded) ;
  else {
    let injectCSSIntoShadow = function(shadow) {
      const pendingCSS = document.__abcHelperCSS;
      if (pendingCSS) {
        const style = document.createElement("style");
        style.textContent = pendingCSS;
        shadow.appendChild(style);
        delete document.__abcHelperCSS;
      }
    }, observeHeadStyles = function(shadow) {
      const clonedMap = /* @__PURE__ */ new WeakMap();
      const cloneStyle = (node) => {
        if (!(node instanceof HTMLStyleElement)) return;
        if (node.dataset.abcIgnore) return;
        if (clonedMap.has(node)) return;
        const clone = node.cloneNode(true);
        if (!(clone instanceof HTMLStyleElement)) return;
        clone.dataset.abcIgnore = "true";
        shadow.appendChild(clone);
        clonedMap.set(node, clone);
        new MutationObserver(() => {
          clone.textContent = node.textContent;
        }).observe(node, { childList: true, characterData: true, subtree: true });
      };
      new MutationObserver((mutations) => {
        for (const m of mutations) {
          m.addedNodes.forEach(cloneStyle);
        }
      }).observe(document.head, { childList: true });
    };
    _unsafeWindow.__abcHelperLoaded = true;
    if (url.includes("zhihuishu.com") && isTopWindow) {
      hookError();
      installAnswerSheetHook();
    }
    if (!isTopWindow && isHikePreviewUrl(url)) {
      void startHikePreviewAgent();
    }
    const timer = setInterval(() => {
      if (document.readyState === "complete") {
        clearInterval(timer);
        if (!isTopWindow) return;
        if (document.getElementById("abc-helper-root")) return;
        const container = document.createElement("div");
        container.id = "abc-helper-root";
        container.style.cssText = "all:initial!important;position:static!important;display:block!important;width:0!important;height:0!important;overflow:visible!important;opacity:1!important;visibility:visible!important;transform:none!important;filter:none!important;pointer-events:none!important";
        document.body.appendChild(container);
        const shadow = container.attachShadow({ mode: "open" });
        const resetStyle = document.createElement("style");
        resetStyle.textContent = [
          ":host{all:initial!important;display:block!important}",
          ".no-select{-webkit-user-select:none!important;-moz-user-select:none!important;user-select:none!important}",
          "input{outline:none;border:none}",
          "div{box-sizing:border-box}",
          "ul,ol{padding-inline-start:20px}"
        ].join("\n");
        shadow.appendChild(resetStyle);
        injectCSSIntoShadow(shadow);
        observeHeadStyles(shadow);
        const appDiv = document.createElement("div");
        appDiv.id = "abc-helper-app";
        shadow.appendChild(appDiv);
        const app = vue.createApp(_sfc_main);
        const pinia$1 = pinia.createPinia();
        app.provide("shadowRoot", shadow);
        app.use(pinia$1);
        app.use(Antd);
        app.mount(appDiv);
      }
    }, 100);
  }

})(Vue, antd, Pinia, marked, DOMPurify);
