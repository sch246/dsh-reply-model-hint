/**
 * Plugin-owned stylesheet (injected as one tagged <style> by the client
 * apply; removed on unload). Matches the shipped TurnUsagePanel pill geometry
 * so the model name sits in the same cluster as 用量 / 用时 / 时间.
 */
export const HINT_CSS = `
/* Include padding in the same 28px hit height as the stock stat buttons. */
.dsh-reply-model-hint{box-sizing:border-box;display:inline-flex;align-items:center;gap:4px;min-width:0;height:calc(28px + var(--dsh-content-font-delta, 0px));padding:6px 8px;border:none;border-radius:28px;background:transparent;color:var(--dsw-alias-label-tertiary,inherit);font-size:var(--dsh-content-font-size-secondary,13px);font-variant-numeric:tabular-nums;line-height:calc(24px + var(--dsh-content-font-delta, 0px));white-space:nowrap;}
.dsh-reply-model-hint::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-brand-primary,currentColor);opacity:.7;flex:none;}
.dsh-reply-model-hint:hover{background:var(--dsw-alias-interactive-bg-hover,transparent);color:var(--dsw-alias-label-secondary,inherit);}
/* Match the stock adjacent-stat spacing; narrow layouts retain the row gap. */
.dsh-reply-model-hint + *{margin-left:-6px;}
@media (max-width:480px){.dsh-reply-model-hint + *{margin-left:0;}}
`
