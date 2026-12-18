window.__ModuleLoader__.load({
  id: '@local/dsh-compact-navigation',
  factory(require) {
    const { createElement: h, useState, useRef, useSyncExternalStore } = require('react');
    const id = 'local-compact-navigation';
    const options = /* OPTIONS */ {};
    const css = /* SHEET */ '';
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
