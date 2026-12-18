window.__ModuleLoader__.load({
  id: '@local/dsh-compact-navigation',
  factory(require) {
    const { createElement: h, useState, useRef, useSyncExternalStore } = require('react');
    const id = 'local-compact-navigation';
    const options = {"sidebarWidth":[240,240,300,1,"左栏基准宽度","Base sidebar width"],"railWidth":[56,44,72,1,"收起后的宽度","Icon rail width"],"sidePadding":[10,6,14,1,"左右内边距","Side padding"],"navFont":[13,11,16,0.5,"导航字号","Navigation text"],"sessionFont":[12.5,11,16,0.5,"工作区与会话字号","Workspace and session text"],"timeFont":[9.5,9,13,0.5,"列表时间字号","Time label text"],"sectionFont":[11.5,10,15,0.5,"分区标题字号","Section text"],"brandFont":[15,13,18,1,"品牌字号","Brand text"],"newHeight":[34,30,44,1,"新会话按钮高度","New session height"],"navHeight":[32,28,44,1,"导航行高","Navigation height"],"workspaceHeight":[30,28,42,1,"工作区行高","Workspace height"],"sessionHeight":[28,26,42,1,"会话行高","Session height"]};
    const css = "/* v5 · Windows Desktop. The native grid keeps both tracks and pointer capture.\n   Both columns share one signed adjustment, even when the right panel changes. */\n/* Guard the whole set with the same frame contract. Grid items stretch to the\n   space left after their margins. No rewritten grid or painted fake gutter. */\nhtml[data-windows-titlebar] [data-slot=\"root\"] > [style*=\"--dsh-windows-sidebar-width\"]:not([data-sidebar-drawer]):has(> [class*=\"_sidebarCol\"] > [data-slot=\"sidebar\"] > div):has(> [class*=\"_centerCol\"]) {\n  --cn-native: var(--dsh-windows-sidebar-width);\n  --cn-width: max(240px, calc(var(--cn-sidebarWidth, 240px) + var(--cn-native) - 280px));\n  --cn-delta: calc(var(--cn-native) - var(--cn-width));\n  &[data-sidebar-collapsed] {\n    --cn-width: 0px;\n    &:has([data-slot=\"sidebar\"] nav) { --cn-width: var(--cn-railWidth, 56px); }\n  }\n  & > [class*=\"_sidebarCol\"] { margin-right: var(--cn-delta) !important; }\n  & > [class*=\"_centerCol\"] { margin-left: calc(-1 * var(--cn-delta)) !important; }\n  & > [data-side=\"sidebar\"] { left: var(--cn-width) !important; }\n  & > [class*=\"_sidebarCol\"] > [data-slot=\"sidebar\"] > div {\n    width: 100% !important;\n    min-width: 0;\n    box-sizing: border-box;\n    --dsh-sidebar-inline-padding: var(--cn-sidePadding, 10px);\n    font-size: var(--cn-navFont, 13px);\n  }\n  /* Match the frame's easing only during a discrete toggle. */\n  @media (prefers-reduced-motion: no-preference) {\n    &[data-animating]:not([data-dragging], [data-rightbar-instant], [data-rightbar-fullscreen]) > :is([class*=\"_sidebarCol\"], [class*=\"_centerCol\"]) {\n      transition: margin var(--ds-transition-duration-slow) var(--ds-ease-in-out);\n    }\n  }\n  &[data-sidebar-collapsed] [data-slot=\"sidebar\"] > div {\n    padding: 8px 0 10px;\n    & [class*=\"_newSessionRow\"] { margin: 0; }\n    & [class*=\"_scrollArea\"] { overflow-y: auto; overflow-x: hidden; scrollbar-width: none; }\n    & nav { display: flex !important; flex-direction: column; align-items: center; margin: 0; gap: 4px; }\n    & nav button[class*=\"_panelRow\"] { width: 36px; height: 36px; padding: 0; margin: 0; justify-content: center; }\n  }\n}\n\nhtml[data-windows-titlebar] [data-slot=\"sidebar\"] > div:not([class*=\"_collapsed\"]) {\n  & [class*=\"_brandName\"] { font-size: var(--cn-brandFont, 15px); }\n  & button[class*=\"_newSession\"] {\n    height: var(--cn-newHeight, 34px); padding: 4px 8px;\n    font-size: calc(var(--cn-navFont, 13px) - .5px);\n  }\n  & nav { gap: 3px; margin-bottom: 6px; }\n  & nav button[class*=\"_panelRow\"] {\n    min-height: var(--cn-navHeight, 32px); padding-block: 4px;\n    font-size: var(--cn-navFont, 13px); line-height: 20px;\n  }\n  & [data-slot=\"sidebar.workspaces\"] > div { --workspace-toolbar-height: 30px; --workspace-toolbar-gap: 2px; }\n  & [class*=\"_sectionLabel\"] { font-size: var(--cn-sectionFont, 11.5px); line-height: 18px; }\n  & [data-row-key^=\"workspace:\"] { height: var(--cn-workspaceHeight, 30px); }\n  & [data-row-key^=\"session:\"] { height: var(--cn-sessionHeight, 28px); min-width: 0; }\n  & :is([data-row-key^=\"session:\"], [data-row-key^=\"workspace:\"]) [class*=\"_title\"] {\n    font-size: var(--cn-sessionFont, 12.5px); line-height: 18px; min-width: 0;\n  }\n  & [data-row-key^=\"session:\"] > [class*=\"_title\"] { flex: 1 1 0%; margin-right: 6px; }\n  & [data-row-key^=\"session:\"] > [class*=\"_rowResting\"] { flex: none; margin-left: auto; white-space: nowrap; }\n  & [data-row-key^=\"session:\"] [class*=\"_time\"] { font-size: var(--cn-timeFont, 9.5px); line-height: 16px; }\n  & [class*=\"_footArea\"] button[class*=\"_trigger\"] { height: 36px; font-size: var(--cn-navFont, 13px); }\n}\n\n/* Move the native virtualized turn ruler, not the messages. Auto margin is\n   needed for sticky flex items; right:0 alone only works for absolute ones. */\nhtml[data-windows-titlebar] [data-conversation-variant=\"main\"] div:has(+ [data-chat-aside]):has(> nav[aria-label]) {\n  left: auto !important;\n  right: 0 !important;\n  margin-left: auto;\n  align-self: flex-end;\n  & > nav {\n    left: auto !important;\n    right: 12px !important;\n    & button[data-index]::before, & button[data-index]:focus-visible::after {\n      left: auto; right: 0; transform-origin: right center;\n    }\n    & > [role=\"tooltip\"] { left: auto !important; right: calc(100% + 10px); }\n  }\n  /* Docked summary reserves the outer gutter. Follow its end inset, and\n     keep the native narrow-container visibility thresholds and hit areas. */\n  &:has(+ [data-chat-aside] [data-session-panel=\"docked\"]) {\n    --dsh-chat-end-inset: inherit;\n    margin-inline-end: calc(-1 * var(--dsh-chat-end-inset, 0px));\n    z-index: 10;\n  }\n  &:has(+ [data-chat-aside] [data-session-panel=\"overlay\"]) { visibility: hidden; }\n}\nhtml[data-windows-titlebar] [data-conversation-variant=\"main\"] div:has(> nav[aria-label]) + [data-chat-aside] [data-session-panel=\"docked\"] {\n  --panel-edge: 46px;\n  min-width: 0;\n  max-width: calc(var(--dsh-chat-aside-gutter, 100%) - 86px);\n}\n\n.cn-prefs { padding: 14px 0; font-size: 14px; color: var(--dsw-alias-label-primary); }\n.cn-prefs summary { cursor: pointer; line-height: 22px; }\n.cn-prefs :is(p,span) { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-secondary); }\n.cn-fields { display: grid; grid-template-columns: repeat(auto-fit,minmax(min(100%,204px),1fr)); gap: 10px 20px; margin: 14px 0; }\n.cn-fields label { display: flex; align-items: center; gap: 8px; justify-content: space-between; font-size: 13px; }\n.cn-fields small { display: block; font-size: 11px; color: var(--dsw-alias-label-secondary); }\n.cn-prefs :is(input,button) { border-radius: var(--dsw-radius-sm); border: 1px solid var(--dsw-alias-border-l3); background: var(--dsw-alias-bg-base); color: inherit; padding: 5px 8px; font: inherit; }\n.cn-fields input { width: 74px; box-sizing: border-box; }\n.cn-prefs button { cursor: pointer; margin-right: 12px; }\n.cn-prefs button:hover { background: var(--dsw-alias-interactive-bg-hover); }\n.cn-prefs :disabled { opacity: .55; cursor: default; }\n";
    const keys = Object.keys(options);
    const texts = {
      zh: { title: '紧凑侧栏与轮次导航', hint: '单位为像素。回车或移出输入框保存，Esc 取消。拖动左栏边缘可调宽，收起再展开回到基准值。', reset: '恢复默认', error: '未能保存，请检查数值或稍后重试。', saving: '正在保存…', saved: '已保存', readonly: '当前无法修改这些设置。' },
      en: { title: 'Compact sidebar and turn navigation', hint: 'Pixels. Enter or leave a field to save, Esc to cancel. Drag to resize; collapse and reopen to return to the base width.', reset: 'Reset', error: 'Could not save. Check the value or try again.', saving: 'Saving…', saved: 'Saved', readonly: 'Settings are currently read-only.' }
    };
    for (const [key, spec] of Object.entries(options)) {
      texts.zh[key] = spec[4];
      texts.en[key] = spec[5];
    }
    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        const slot = (scope, name, Component, extra = {}) => scope.slots.inject(name, () =>
          scope.slots.register({ name, id, ...extra }, Component));
        for (const [lang, dict] of Object.entries(texts)) {
          ctx.effect(() => ctx.locale.register(id, lang, dict));
        }
        // CSS stays mounted across session changes, even before the settings form is ready.
        let form;
        const listeners = new Set();
        const refresh = () => { for (const listener of listeners) listener(); };
        const subscribe = fn => { listeners.add(fn); return () => listeners.delete(fn); };
        const snapshot = () => form?.getSnapshot();
        const usePrefs = () => useSyncExternalStore(subscribe, snapshot, snapshot);
        const valueOf = (prefs, key) => {
          const [fallback, min, max] = options[key];
          const value = prefs?.value?.[key];
          return Number.isFinite(value) && value >= min && value <= max ? value : fallback;
        };
        function Sheet() {
          const prefs = usePrefs();
          const values = keys.map(key => `--cn-${key}:${valueOf(prefs,key)}px;`).join('');
          return h('style', { 'data-compact-navigation': 'v5' }, `html[data-windows-titlebar]{${values}}\n${css}`);
        }
        slot(ctx, 'shell.overlay', Sheet);
        ctx.inject(['configForms'], scope => {
          scope.effect(() => {
            form = scope.configForms.get(id);
            const off = form.subscribe(refresh);
            refresh();
            return () => { off(); form = undefined; refresh(); };
          });
          function Preferences({ t }) {
            const prefs = usePrefs();
            const [notice, setNotice] = useState('');
            const sequence = useRef(0);
            const disabled = prefs?.status !== 'ready' || !prefs.writable;
            async function save(ops) {
              if (disabled || !form) return;
              const request = ++sequence.current;
              setNotice('saving');
              // ConfigForms owns the per-entry queue and the latest revision.
              let accepted = false;
              try { accepted = await form.mutate(ops); } catch { /* Report below. */ }
              if (request === sequence.current) setNotice(accepted ? 'saved' : 'error');
            }
            return h('details', { className: 'cn-prefs' },
              h('summary', null, t('title')),
              h('p', null, t('hint')),
              h('div', { className: 'cn-fields' }, keys.map(key => {
                const [,min,max,step] = options[key];
                const value = valueOf(prefs,key);
                return h('label', { key }, h('div', null, t(key), h('small', null, `${min}–${max} px`)), h('input', {
                  type: 'number', key: value, defaultValue: value, min, max, step, disabled, required: true,
                  onKeyDown(e) {
                    if (e.key === 'Enter') { e.preventDefault(); e.currentTarget.blur(); }
                    if (e.key === 'Escape') { e.stopPropagation(); e.currentTarget.value = String(value); e.currentTarget.blur(); }
                  },
                  onBlur(e) {
                    const field = e.currentTarget;
                    const next = field.valueAsNumber;
                    if (!field.validity.valid || !Number.isFinite(next)) {
                      field.value = String(value); ++sequence.current; setNotice('error'); return;
                    }
                    if (next !== value) {
                      field.value = String(value);
                      save([{op:'set',path:[key],value:next}]);
                    }
                  }
                }));
              })),
              h('button', { type:'button', disabled, onClick: () => save(keys.map(key => ({op:'unset',path:[key]}))) }, t('reset')),
              h('span', { role:'status' }, !prefs?.writable ? t('readonly') : notice && t(notice)));
          }
          slot(scope, 'settings.general.group.display.item', Preferences, { locale: id, order: 40 });
        });
      }
    };
  }
});
