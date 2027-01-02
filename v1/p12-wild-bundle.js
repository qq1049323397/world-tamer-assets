/* p12-wild-bundle.js — WT-v7 Wild Roguelike & Bond Runtime */
;
(function(){
;
var tag=document.currentScript;if(tag&&tag.dataset.p12Release&&tag.dataset.p12Release!==window.__p12CloudRelease)return;
;
if(window.__p12WildLoaded)return;
;
window.P12_WILD_CSS=".p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild{--ice: rgba(250, 253, 255, .95);--soft: #E6F3FD;--white: #fff;--navy: #101827;--navy2: #1B2740;--ink: #0F1E36;--ink2: #475D7A;--blue: #1769C2;--cyan: #2FB5EC;--gold: #D9B36C;--gold2: #FFE9AE;--line: rgba(47, 181, 236, .4);--red: #E5484D;--ok: #10B981;--go: linear-gradient(100deg, #FFE9B4, #F2C14E);--dark: #101827;--edge: rgba(226, 236, 250, .22);--plate: linear-gradient(100deg, rgba(11, 16, 28, .94), rgba(20, 29, 48, .9));--big: var(--pact-big, \"YouSheBiaoTiHei\", \"Smiley Sans Oblique\", \"PingFang SC\", sans-serif);--lab: var(--pact-lab, \"Smiley Sans Oblique\", \"PingFang SC\", sans-serif);--sans: \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei UI\", \"Noto Sans SC\", system-ui, sans-serif;font-synthesis: none;color: var(--ink);font: 500 14px/1.55 var(--sans) !important;text-align: left;box-sizing: border-box}.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root *,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card *,.p12-brief-card.is-wild.is-wild.is-wild *{box-sizing: border-box}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) :is(p, h3, h4, ul, ol, dl, dd, figure){margin: 0;padding: 0;list-style: none;border: 0;background: none}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) button{margin: 0;font: inherit !important;color: inherit;cursor: pointer;border-radius: 0;transition: background-color .14s, border-color .14s, translate .14s, filter .14s}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .is-letter{display: grid;place-items: center;font: 900 2em/1 var(--big) !important;color: var(--ink2)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wt-type{display: inline-flex;align-items: center;gap: 3px;white-space: nowrap}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wt-type i{display: inline-flex;font-size: 16px !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wt-img{display: block;width: 100%;height: 100%;max-width: none;margin: 0;border-radius: 0;object-fit: contain}.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root{position: relative;width: 100%;max-width: 1180px;aspect-ratio: 16 / 9;min-height: 500px;max-height: 700px;margin: 12px auto;border-radius: 14px;overflow: hidden;overflow: clip;background: #E0F2FE;container-type: size;isolation: isolate;box-shadow: 0 10px 28px rgba(23, 105, 194, .2), 0 0 0 1px rgba(47, 181, 236, .45)}.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.is-fullscreen{width: 100%;height: 100%;max-width: min(1600px, 100%);max-height: min(940px, 100%);aspect-ratio: auto;min-height: 0;margin: 0;border-radius: 0}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-wild-bg{position: absolute;inset: -6px;width: calc(100% + 12px);height: calc(100% + 12px);max-width: none;margin: 0;object-fit: cover;z-index: 0;pointer-events: none;transition: transform .42s ease, filter .45s ease}.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.drawer-open .p12-wild-bg{transform: translateX(-14px) scale(1.02)}.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.rainy .p12-wild-bg{filter: brightness(.88) saturate(.9) hue-rotate(6deg)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-wild-top{position: absolute;inset: 0 0 auto;z-index: 25;padding: 12px 18px 0;display: grid;grid-template-columns: 1fr auto 1fr;align-items: start;gap: 8px;pointer-events: none}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-wild-top > *{pointer-events: auto}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-grp{display: flex;align-items: center;gap: 8px;min-width: 0}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-grp:last-child{justify-content: flex-end}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-btn,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-mut,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-ap-pill,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-zone,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-zoombar,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-resume-bar{transform: skewX(-10deg);border: 1.5px solid var(--line);background: var(--ice);box-shadow: 0 4px 12px rgba(23, 105, 194, .18)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-btn{min-height: 38px;padding: 0 17px;border-bottom: 3px solid var(--cyan);font: 700 16px/1 var(--lab) !important;white-space: nowrap}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-zone{padding: 6px 28px 6px;text-align: center;max-width: 36cqw;min-width: 0;border: 0;background: var(--plate);box-shadow: inset 0 -2px 0 #E7BD66, 0 4px 12px rgba(8, 14, 28, .3);color: #fff}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-zone b{display: block;letter-spacing: .04em;font: 400 clamp(17px, 2cqw, 25px)/1.25 var(--big) !important;white-space: nowrap;overflow: hidden;text-overflow: ellipsis}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-zone small{display: block;font: 400 13px/1.3 var(--lab) !important;color: #A9B8CC}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-mut{min-height: 38px;padding: 3px 14px;display: grid;align-content: center;text-align: left;border-color: var(--gold);background: #FFF6DC}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-mut b{font: 700 14px/1.25 var(--lab) !important;color: #7A4A05;white-space: nowrap}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-mut span{font: 700 12px/1.25 var(--lab) !important;color: #95610E;white-space: nowrap}.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.rainy .p12-w-mut{background: #E0F2FE;border-color: var(--cyan)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-ap-pill{min-height: 38px;padding: 0 15px;display: inline-flex;align-items: center;gap: 8px;white-space: nowrap}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-ap-pill .ap-l{font: 700 14px/1 var(--lab) !important;color: var(--blue)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-ap-pill .ap-n{font: 700 25px/1 var(--lab) !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-ap-pill .ap-n.low{color: var(--red)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-toast{position: absolute;top: 70px;left: 50%;transform: translateX(-50%);z-index: 22;max-width: 72%;padding: 4px 16px;border-radius: 99px;background: var(--ice);font: 500 12.5px/1.5 var(--sans) !important;color: var(--ink2);text-align: center;pointer-events: none;box-shadow: 0 3px 10px rgba(23, 105, 194, .14)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-viewport{position: absolute;inset: 104px 22px 76px;z-index: 12;overflow: hidden;cursor: grab;touch-action: pan-y;transition: right .28s ease}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-viewport.is-dragging{cursor: grabbing}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-viewport.is-zoomed{touch-action: none}.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.is-fullscreen .p12-w-viewport{touch-action: none}.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.drawer-open .p12-w-viewport{right: calc(min(368px, 38cqw) + 28px)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-board{position: absolute;inset: 0 auto auto 0;width: 100%;height: 100%;transform-origin: 0 0}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-svg{position: absolute;inset: 0;width: 100%;height: 100%;max-width: none;pointer-events: none;overflow: visible}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-dot{position: absolute;transform: translate(-50%, -50%);width: 21px;height: 21px;border-radius: 50%;border: 2px solid var(--blue);background: #fff;cursor: pointer;z-index: 14;box-shadow: 0 3px 9px rgba(23, 105, 194, .26)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-dot::before{content: \"\";position: absolute;inset: 5px;border-radius: 50%;background: var(--blue)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-dot::after{content: \"\";position: absolute;inset: -12px;border-radius: 50%}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-dot.visited{background: #E0F2FE;border-color: var(--cyan)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-dot.reachable{border-color: var(--gold);box-shadow: 0 0 0 5px rgba(47, 181, 236, .36), 0 0 14px rgba(242, 213, 148, .8)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-node{position: absolute;transform: translate(-50%, -50%);display: grid;justify-items: center;gap: 4px;cursor: pointer;z-index: 15;transition: left .4s ease, top .4s ease, scale .16s}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-orb{position: relative;width: clamp(48px, 5.6cqw, 66px);aspect-ratio: 1;padding: 3px;border-radius: 50%;border: 2px solid rgba(47, 181, 236, .75);background: #fff;box-shadow: 0 7px 17px rgba(23, 105, 194, .26);transition: scale .16s, box-shadow .16s}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-orb img{display: block;width: 100%;height: 100%;max-width: none;margin: 0;border-radius: 50%;object-fit: cover}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-node.type-boss .p12-w-orb{width: clamp(56px, 6.8cqw, 80px);border: 3px solid var(--gold)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-node.locked .p12-w-orb{opacity: .86}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-node.done .p12-w-orb img{filter: saturate(.45) opacity(.8)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-node.reachable .p12-w-orb{border-color: var(--gold);box-shadow: 0 0 0 5px rgba(47, 181, 236, .38), 0 7px 17px rgba(23, 105, 194, .28);animation: pw-beat 1.5s ease-in-out 5}@keyframes pw-beat{ 50% { box-shadow: 0 0 0 9px rgba(47, 181, 236, .14), 0 7px 17px rgba(23, 105, 194, .28); } }:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-node.current .p12-w-orb{border-color: var(--gold)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-node.selected .p12-w-orb{box-shadow: 0 0 0 5px rgba(23, 105, 194, .5);scale: 1.08}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-cap{padding: 0 10px;transform: skewX(-10deg);background: var(--ice);font: 700 13.5px/1.6 var(--lab) !important;white-space: nowrap;box-shadow: 0 2px 7px rgba(23, 105, 194, .2)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-node.reachable .p12-w-cap{background: var(--blue);color: #fff}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-node.selected .p12-w-cap{background: var(--navy);color: #fff}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-chk{position: absolute;right: -3px;bottom: -3px;width: 21px;height: 21px;border-radius: 50%;background: var(--ok);border: 2px solid #fff;fill: none;stroke: #fff;stroke-width: 2.8;stroke-linecap: round;stroke-linejoin: round}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-clue{position: absolute;right: -4px;top: -4px;display: grid;place-items: center;width: 22px;height: 22px;border-radius: 50%;border: 2px solid #fff;background: #F2B61C;color: #5A3600;font: 700 14px/1 var(--lab) !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-pin{position: absolute;z-index: 22;transform: translate(-50%, -50%);pointer-events: none;transition: left .36s ease, top .36s ease}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-pin:not(.is-dot){transform: translate(calc(-100% - 20px), -50%)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wp-face{display: block;position: relative;width: clamp(48px, 5.6cqw, 66px);aspect-ratio: 1;border-radius: 50%;background: linear-gradient(180deg, #33507E, #101827);box-shadow: 0 5px 14px rgba(8, 14, 28, .45)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wp-face .pact-seal,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .sq-ico .pact-seal{position: absolute;inset: 0}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wp-face > span{position: absolute;inset: 14%;border-radius: 50%;overflow: hidden}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-wild-bot{position: absolute;inset: auto 0 0;min-height: 66px;z-index: 26;padding: 7px 16px;display: flex;align-items: center;justify-content: space-between;gap: 14px;border-top: 2px solid rgba(231, 189, 102, .8);background: linear-gradient(100deg, rgba(11, 16, 28, .97), rgba(22, 31, 50, .96));color: #fff}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-bsec{display: flex;align-items: center;gap: 10px;min-width: 0}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-meta{flex: none;font: 700 14px/1 var(--lab) !important;color: #BFE0FF}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-meta b{margin-left: 6px;font: 700 22px/1 var(--lab) !important;color: #fff}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-loot,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-squad{display: flex;align-items: center;gap: 8px;overflow-x: auto;scrollbar-width: none;padding: 2px 5px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-loot{max-width: 46cqw}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-loot::-webkit-scrollbar,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-squad::-webkit-scrollbar{display: none}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-slot{flex: none;padding: 5px 14px;transform: skewX(-10deg);background: rgba(255, 255, 255, .14);border: 1px solid rgba(255, 255, 255, .26);font: 700 14px/1.45 var(--lab) !important;white-space: nowrap;cursor: pointer}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-slot[aria-disabled=\"true\"]{cursor: default}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-slot.is-usable{border-color: #4FE6D6}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-slot.relic{border-color: var(--gold);color: #FFE6A6}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-slot.craft{background: var(--go);border-color: var(--gold2);color: var(--dark)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-sq{flex: none;display: flex;align-items: center;gap: 8px;min-width: 124px;padding: 3px 13px 3px 5px;border: 1px solid transparent;background: rgba(255, 255, 255, .07);color: #fff;text-align: left;transform: skewX(-10deg)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-sq.lead{border-color: #4FE6D6;background: rgba(79, 230, 214, .16)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .sq-ico{position: relative;flex: none;width: 46px;height: 46px;transform: skewX(10deg)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .sq-ico > span{position: absolute;inset: 1px;overflow: hidden}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-sq.lead .sq-ico > span{inset: 6px;border-radius: 50%}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .sq-info{flex: 1;min-width: 62px;display: grid;gap: 5px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .sq-info .st{display: flex;align-items: baseline;justify-content: space-between;gap: 8px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .sq-info .st b{font: 700 15.5px/1.1 var(--lab) !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .sq-info .st em{font: 700 13px/1 var(--lab) !important;color: #BFE0FF;font-style: normal}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .sq-info .sh{display: block;height: 6px;background: rgba(255, 255, 255, .17);overflow: hidden}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .sq-info .sh i{display: block;height: 100%;background: linear-gradient(90deg, #1FB6E8, #4FE6D6);transition: width .25s}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .sq-info .sh i.warn{background: #FFC84A}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .sq-info .sh i.low{background: #FF5B5B}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-zoombar{position: absolute;right: 18px;bottom: 80px;z-index: 24;display: inline-flex;transition: right .28s ease}.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.drawer-open .p12-w-zoombar{right: calc(min(368px, 38cqw) + 28px)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-zbtn{min-width: 36px;height: 34px;padding: 0 9px;border: 0;border-left: 1px solid var(--line);background: none;font: 700 15px/1 var(--lab) !important;color: var(--blue)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-zbtn:first-child{border-left: 0}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-zbtn.is-pct{min-width: 56px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-resume-bar{position: absolute;left: 18px;bottom: 80px;z-index: 24;display: flex;align-items: center;gap: 12px;max-width: calc(100% - 240px);padding: 5px 8px 5px 16px;border-left: 5px solid var(--red);font: 700 15px/1.4 var(--lab) !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-resume-bar span{overflow: hidden;text-overflow: ellipsis;white-space: nowrap}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-resume-bar button{flex: none;min-height: 34px;padding: 0 16px;border: 0;background: var(--go);color: var(--dark);font: 400 15px/1 var(--lab) !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer{position: absolute;top: 70px;right: 18px;bottom: 80px;width: min(368px, 38cqw);min-width: 300px;z-index: 30;display: flex;flex-direction: column;padding: 15px 18px 17px;border-radius: 14px;border: 1.5px solid var(--gold);background: linear-gradient(160deg, rgba(251, 254, 255, .98), rgba(231, 244, 255, .97));box-shadow: 0 16px 36px rgba(13, 50, 100, .3);transform: translateX(22px);opacity: 0;visibility: hidden;pointer-events: none;transition: transform .28s cubic-bezier(.16, 1, .3, 1), opacity .18s, visibility .18s}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.open{transform: none;opacity: 1;visibility: visible;pointer-events: auto}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drhd{display: flex;align-items: center;gap: 12px;padding-bottom: 10px;border-bottom: 1.5px solid var(--line)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drico{width: 46px;height: 46px;margin: 0;border-radius: 50%;object-fit: cover;flex: none;box-shadow: 0 3px 9px rgba(23, 105, 194, .3)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drtitles{flex: 1;min-width: 0}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drk{font: 700 13.5px/1.35 var(--lab) !important;color: var(--blue)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drt{margin: 0;font: 900 23px/1.25 var(--big) !important;color: var(--ink)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drx{flex: none;align-self: flex-start;min-width: 52px;min-height: 34px;padding: 0 12px;border: 0;background: #DCE9F5;transform: skewX(-10deg);font: 700 14.5px/1 var(--lab) !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drln{display: none}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drbd{flex: 1;min-height: 0;margin-top: 12px;overflow-y: auto;overscroll-behavior: contain;scrollbar-width: thin;scrollbar-color: rgba(47, 181, 236, .5) transparent}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drdesc{margin: 0 0 12px;font: 500 14px/1.7 var(--sans) !important;color: #2C405E}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-quote{margin: 0 0 12px;padding: 7px 13px;border-left: 4px solid var(--cyan);background: #E4F2FD;font: 500 13.5px/1.55 var(--sans) !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-btns{display: grid;gap: 8px;padding: 0 3px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-act{width: 100%;min-height: 48px;padding: 7px 18px;transform: skewX(-6deg);border: 1.5px solid var(--line);border-bottom: 3px solid var(--cyan);background: #fff;text-align: left}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-act strong{display: block;font: 700 17px/1.3 var(--lab) !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-act span{display: block;font: 500 12.5px/1.45 var(--sans) !important;color: var(--ink2)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-act:is(.pri, .is-bond){background: var(--go);border-color: #D9A63A;color: var(--dark)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-act:is(.pri, .is-bond) span{color: #4A3A14}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-act:disabled{background: #EAF1F8;border-color: #C9DAE9;color: #6B8099;text-shadow: none;cursor: not-allowed}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-act:disabled span{color: #6B8099}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-pills{display: flex;flex-wrap: wrap;gap: 7px;margin-bottom: 12px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-pill-btn{min-height: 36px;padding: 0 14px;transform: skewX(-10deg);border: 1.5px solid var(--line);background: #fff;font: 700 14.5px/1.3 var(--lab) !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-pill-btn.on{border-color: var(--navy);background: var(--navy);color: #fff}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wd-who{display: grid;grid-template-columns: 108px minmax(0, 1fr);align-items: center;gap: 14px;margin-bottom: 11px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-art{position: relative;aspect-ratio: 1;border-radius: 50%;background: linear-gradient(180deg, #2B72BE, #0D2347)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-art .pact-seal{position: absolute;inset: 0}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-art > span{position: absolute;inset: 13%}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-bond{font: 700 18px/1.5 var(--lab) !important;color: #B26B12}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-voice{font: 500 14px/1.65 var(--sans) !important;color: var(--ink2)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wd-facts{display: grid;grid-template-columns: repeat(auto-fit, minmax(76px, 1fr));gap: 8px 14px;margin-bottom: 12px;padding: 10px 0;border-block: 1px solid var(--line)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wd-facts dt{font: 700 13px/1.4 var(--lab) !important;color: var(--ink2)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wd-facts dd{font: 700 20px/1.3 var(--lab) !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wd-guide{display: grid;gap: 9px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wd-guide div{display: grid;grid-template-columns: 5em minmax(0, 1fr);gap: 8px;padding-top: 9px;border-top: 1px solid var(--line)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wd-guide div:first-child{border: 0;padding: 0}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wd-guide dt{font: 700 16px/1.5 var(--lab) !important;color: var(--blue)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wd-guide dd{font: 500 13.5px/1.6 var(--sans) !important;color: #2C405E}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wd-mon{display: grid;grid-template-columns: 116px minmax(0, 1fr);align-items: center;gap: 14px;margin-bottom: 10px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wd-mon .wt-img{height: 116px;filter: drop-shadow(0 6px 6px rgba(13, 50, 100, .25))}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wd-mon p{display: flex;flex-wrap: wrap;gap: 3px 10px;font: 700 15px/1.5 var(--lab) !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wd-log{margin: 10px 0 0;font: 500 13px/1.7 var(--sans) !important;color: var(--ink2)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wd-log li{padding: 3px 0;border-top: 1px dotted var(--line)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wd-raw{margin: 8px 0 12px;font: 500 13px/1.6 var(--sans) !important;color: var(--ink2)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wd-raw summary{cursor: pointer}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-json{max-height: 150px;margin: 6px 0 0;padding: 9px;overflow: auto;border-radius: 8px;background: #E4F0FA;font: 500 11.5px/1.5 ui-monospace, Menlo, monospace !important;white-space: pre-wrap;word-break: break-all;user-select: text;-webkit-user-select: text}.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card{container-type: inline-size;width: 100%;max-width: 1100px;margin: 14px auto;border-radius: 12px;overflow: hidden;background: linear-gradient(170deg, #141C2E, #0A0F1B);color: #fff;box-shadow: 0 10px 28px rgba(6, 12, 26, .32), 0 0 0 1px rgba(226, 236, 250, .18)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-stage{--t: 1cqi;position: relative;width: 100%;aspect-ratio: 16 / 8.4;overflow: hidden;isolation: isolate;color: #fff;background: #0B101C;text-shadow: 0 1px 3px rgba(4, 8, 18, .55)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-bg{position: absolute;inset: -3%;width: 106%;height: 106%;max-width: none;margin: 0;object-fit: cover;filter: brightness(.8) saturate(.96)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-stage.is-lost .tm-bg{filter: saturate(.5) brightness(.56)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-glow{position: absolute;inset: 0;background: radial-gradient(42% 62% at 58% 46%, rgba(210, 255, 246, .42), rgba(210, 255, 246, .14) 52%, transparent 76%), linear-gradient(180deg, rgba(8, 13, 26, .6), transparent 26% 54%, rgba(8, 13, 26, .9))}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-stage:is(.is-tense, .is-rage) .tm-glow{background: radial-gradient(80% 90% at 56% 50%, transparent 46%, rgba(190, 30, 24, .5)), linear-gradient(180deg, rgba(8, 13, 26, .6), transparent 26% 54%, rgba(8, 13, 26, .9))}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-beast{position: absolute;left: 58%;bottom: 13%;width: calc(var(--t) * 33);height: calc(var(--t) * 33);margin-left: calc(var(--t) * -16.5);z-index: 2;filter: drop-shadow(0 calc(var(--t) * .8) calc(var(--t) * .9) rgba(6, 20, 48, .36));transform-origin: 50% 100%;translate: calc((1 - var(--tr, 1)) * 30%) calc((1 - var(--tr, 1)) * -13%);scale: calc(.76 + .26 * var(--tr, 1));transition: translate .9s cubic-bezier(.16, 1, .3, 1), opacity .7s, scale .9s cubic-bezier(.16, 1, .3, 1)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-stage.is-gone .tm-beast{translate: 130% 6%;opacity: 0}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-stage.is-rage .tm-beast{scale: 1.2;translate: -6% 3%}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-stage:is(.is-lost, .is-rage) .pact-closing .light{opacity: 0}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-ring{position: absolute;left: 54%;bottom: 13%;width: calc(var(--t) * 60);height: calc(var(--t) * 28);margin-left: calc(var(--t) * -30);z-index: 1;pointer-events: none;transform-origin: 50% 90%;translate: calc((1 - var(--tr, 1)) * 16%) calc((1 - var(--tr, 1)) * -15%);scale: calc(.8 + .22 * var(--tr, 1));transition: translate .9s cubic-bezier(.16, 1, .3, 1), scale .9s cubic-bezier(.16, 1, .3, 1)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-ring.is-front{z-index: 4}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-ring .pact-orbit{inset: 0;width: 100%;height: 100%;rotate: -5deg}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-man{position: absolute;left: 0;top: 3%;height: min(158%, calc(var(--t) * 83));z-index: 3;animation: tm-in .5s cubic-bezier(.16, 1, .3, 1)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-man img{display: block;height: 100%;width: auto;max-width: none;margin: 0;border-radius: 0;filter: drop-shadow(0 8px 16px rgba(4, 8, 18, .5))}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-man.is-turn img{transform: scaleX(-1)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-stage::after{content: \"\";position: absolute;inset: auto 0 0;height: 17%;z-index: 3;pointer-events: none;background: linear-gradient(rgba(13, 19, 35, 0), rgba(13, 19, 35, .42) 46%, #0D1323)}@keyframes tm-in{ from { translate: -70% 0; opacity: 0; } }:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-side{position: absolute;right: 2.4%;top: 4%;z-index: 5;display: grid;justify-items: end;gap: 7px;max-width: 70%}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-head{position: absolute;top: 4%;z-index: 5}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-head{padding-left: 14px;box-shadow: inset 3px 0 0 #E7BD66}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-head{left: 2.4%;display: flex;align-items: baseline;gap: 12px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-head b{font: 400 clamp(19px, calc(var(--t) * 2.6), 32px)/1.3 var(--big) !important;letter-spacing: .06em}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-head span{font: 400 clamp(14px, calc(var(--t) * 1.6), 19px)/1.4 var(--lab) !important;color: #FFDB94}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-plate{text-align: right}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-plate b{display: block;font: 400 clamp(21px, calc(var(--t) * 3), 36px)/1.2 var(--big) !important;letter-spacing: .04em}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-plate p{display: flex;flex-wrap: wrap;justify-content: flex-end;gap: 0 10px;font: 400 clamp(13px, calc(var(--t) * 1.45), 17px)/1.5 var(--lab) !important;color: #DCE7F6}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-plate .wt-type i{filter: brightness(1.35)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-nums{display: grid;gap: 6px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-nums > div{position: relative;display: grid;grid-template-columns: auto auto 1fr;align-items: baseline;gap: 4px 10px;width: calc(var(--t) * 28);min-width: 224px;padding: .35em .9em .6em 1.3em;background: linear-gradient(270deg, rgba(11, 16, 28, .88) 52%, rgba(11, 16, 28, .5) 86%, rgba(11, 16, 28, .1));box-shadow: inset -2px 0 0 #4FE6D6}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-nums > div.is-red{box-shadow: inset -2px 0 0 #FF7A5C}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-nums dt{font: 700 clamp(14px, calc(var(--t) * 1.5), 18px)/1.3 var(--lab) !important;color: #A9F5EC}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-nums .is-red dt{color: #FFB8A4}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-nums dd{font: 700 clamp(22px, calc(var(--t) * 2.8), 34px)/1.05 var(--lab) !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-nums small{justify-self: end;font: 700 clamp(12.5px, calc(var(--t) * 1.3), 16px)/1.3 var(--lab) !important;color: #CFD9E8;white-space: nowrap}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-bar{grid-column: 1 / -1;grid-row: 2;position: relative;display: block;height: 6px;background: rgba(226, 236, 250, .18);transform: skewX(-24deg)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-bar u{display: block;height: 100%;background: linear-gradient(90deg, #2FC9C0, #A9F5EC);transition: width .7s cubic-bezier(.16, 1, .3, 1);text-decoration: none}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .is-red .tm-bar u{background: linear-gradient(90deg, #E5573F, #FFB08A)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-bar b{position: absolute;left: 70%;top: 50%;width: 9px;height: 13px;translate: -50% -50%;background: linear-gradient(115deg, #FFFDF0 50%, #F2B93B 50%);clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-d{position: absolute;right: calc(100% + 8px);top: 0;padding: .05em .55em;background: #4FE6D6;color: #101827;text-shadow: none;font: 400 clamp(19px, calc(var(--t) * 2.3), 28px)/1.3 var(--lab) !important;font-style: normal;white-space: nowrap}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-d.is-bad{background: #FF5B3A;color: #fff}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-fx{position: absolute;z-index: 5;pointer-events: none}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-toss{width: calc(var(--t) * 6);height: calc(var(--t) * 6);margin: calc(var(--t) * -3) 0 0 calc(var(--t) * -3);display: grid;place-items: center;border-radius: 50%;background: radial-gradient(circle at 40% 34%, #FFF3CF, #F2B93B);box-shadow: 0 4px 10px rgba(5, 18, 44, .4)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-toss.is-bait{background: radial-gradient(circle at 40% 34%, #FFE3EC, #FF7FA8)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-toss svg{width: 64%;height: 64%;fill: none;stroke: #5A3600;stroke-width: 2;stroke-linecap: round;stroke-linejoin: round}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-toss.is-bait svg{stroke: #7A1238}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-root .tm-mate,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-mate{left: 2%;bottom: 6%;width: calc(var(--t) * 27);height: calc(var(--t) * 27);max-width: none;margin: 0;object-fit: contain;object-position: 50% 100%;filter: drop-shadow(0 6px 8px rgba(6, 20, 48, .4));z-index: 4}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-cure{width: calc(var(--t) * 2.6);height: calc(var(--t) * 2.6);margin-left: calc(var(--t) * -1.3);background: #8CF2C4;clip-path: polygon(36% 0, 64% 0, 64% 36%, 100% 36%, 100% 64%, 64% 64%, 64% 100%, 36% 100%, 36% 64%, 0 64%, 0 36%, 36% 36%);filter: drop-shadow(0 0 5px #2FC48D)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-ripple{aspect-ratio: 1;border-radius: 50%;border: 5px solid #A8F5EE;z-index: 1}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-emo{width: calc(var(--t) * 7);height: calc(var(--t) * 7);display: grid;place-items: center;border-radius: 50% 50% 8% 50%;background: #fff;box-shadow: 0 5px 12px rgba(5, 18, 44, .36);transform-origin: 100% 100%}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-emo svg{width: 58%;height: 58%;fill: #FF6F91}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-emo.is-bad svg{fill: #E4452F}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-shard{width: calc(var(--t) * 3.4);height: calc(var(--t) * .9);background: #4FE6D6;border-radius: 9px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-cap{position: absolute;left: 2.4%;right: 2.4%;bottom: 4%;z-index: 5}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-mood{display: inline-block;max-width: 100%;padding: .4em 2.6em .4em 1em;background: linear-gradient(90deg, rgba(11, 16, 28, .82) 62%, transparent);box-shadow: inset 2px 0 0 #4FE6D6;color: #E6EEF9;font: 500 clamp(13.5px, calc(var(--t) * 1.5), 17px)/1.6 var(--sans) !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-stage.is-tense .tm-mood{box-shadow: inset 2px 0 0 #FF7A5C}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-toast{display: inline-block;margin-left: 8px;padding: .35em 1.2em;background: var(--go);color: var(--dark);text-shadow: none;font: 400 15px/1.5 var(--lab) !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-title{display: block;width: max-content;margin-bottom: 10px;padding-bottom: .12em;font: 400 clamp(36px, calc(var(--t) * 8.4), 98px)/1.08 var(--big) !important;letter-spacing: .08em;white-space: nowrap;color: #FFF3D2;text-shadow: 0 2px 6px rgba(4, 8, 18, .6), 0 0 calc(var(--t) * 2.4) rgba(4, 8, 18, .6);border-bottom: 2px solid transparent;border-image: linear-gradient(90deg, #FFD98A, transparent) 1}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-body{padding: 14px 18px 18px;display: grid;gap: 12px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-acts{display: grid;grid-template-columns: repeat(3, minmax(0, 1fr));gap: 10px 14px;padding: 0 8px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-acts.is-over{grid-template-columns: repeat(auto-fit, minmax(200px, 360px));justify-content: center}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-acts.is-over .p12-w-act{text-align: center}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-acts .p12-w-act{min-height: 64px}.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card .p12-w-act,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .p12-w-act{transform: none;border: 0;background: rgba(226, 236, 250, .08);box-shadow: inset 0 0 0 1px var(--edge);color: #fff}.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card .p12-w-act strong,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .p12-w-act strong{font-weight: 400}.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card .p12-w-act span,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .p12-w-act span{color: #A9B8CC}.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card .p12-w-act:is(.pri, .is-bond):not(:disabled),:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .p12-w-act:is(.pri, .is-bond):not(:disabled){background: var(--go);box-shadow: none;color: var(--dark)}.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card .p12-w-act:is(.pri, .is-bond):not(:disabled) span,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .p12-w-act:is(.pri, .is-bond):not(:disabled) span{color: #4A3A14}.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card .p12-w-act:disabled,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .p12-w-act:disabled{background: rgba(226, 236, 250, .04);color: #7F8EA4}.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card .p12-w-act:disabled span,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .p12-w-act:disabled span{color: #7F8EA4}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act{transition: translate .18s cubic-bezier(.16, 1, .3, 1), box-shadow .18s}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act:active:not(:disabled){translate: 0 3px}@media (hover: hover){:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act:hover:not(:disabled){translate: 0 -4px;box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .7)}}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act{display: grid;grid-template-columns: 34px minmax(0, 1fr);align-content: center;column-gap: 12px;padding: 7px 16px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act svg{grid-row: 1 / span 2;align-self: center;width: 34px;height: 34px;fill: none;stroke: #A9F5EC;stroke-width: 1.7;stroke-linecap: round;stroke-linejoin: round}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act.is-bond:not(:disabled){animation: tm-ready 1s ease-in-out 4}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act.is-bond:not(:disabled) svg{stroke: var(--dark)}@keyframes tm-ready{ 50% { filter: brightness(1.18); } }:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act span{display: flex;flex-wrap: wrap;align-items: center;gap: 3px 6px;margin-top: 2px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-chip{padding: 0 .6em;background: rgba(79, 230, 214, .2);color: #A9F5EC;line-height: 1.55}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-chip.is-bad{background: rgba(255, 107, 87, .24);color: #FFC2AE}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-chip.is-zero{background: rgba(226, 236, 250, .12);color: #A9B8CC}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act :is(em, i){font-style: normal;white-space: nowrap}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act:disabled svg{stroke: #5F6D82}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-quit{justify-self: center;min-height: 36px;padding: 0 20px;border: 0;background: none;color: #A9B8CC;font: 400 15px/1 var(--lab) !important;text-decoration: underline;text-underline-offset: 4px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-tame-partners{display: flex;flex-wrap: wrap;align-items: center;gap: 8px;padding: 0 8px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-tame-partners > span{margin-right: 4px;font: 400 15px/1.4 var(--lab) !important;color: #A9B8CC}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-tame-partners .p12-w-pill-btn{transform: none;border-width: 1px;background: rgba(226, 236, 250, .08);border-color: var(--edge)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-tame-partners .p12-w-pill-btn.on{background: rgba(79, 230, 214, .24);border-color: #4FE6D6}.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card .wd-log{margin: 0;color: #A9B8CC}.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card .wd-log li{border-color: rgba(226, 236, 250, .18)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wt-next{margin: 0;font: 400 16px/1.6 var(--lab) !important;color: #FFDB94;text-align: center}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene{inset: 10px;width: auto;min-width: 0;padding: 0;overflow: hidden;background: linear-gradient(170deg, #141C2E, #0A0F1B);color: #fff}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .p12-w-drhd{position: absolute;right: 12px;bottom: 12px;z-index: 8;padding: 0;border: 0}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .p12-w-drtitles{display: none}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .p12-w-drx{background: rgba(255, 255, 255, .16);color: #fff}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .p12-w-drbd{margin: 0;display: flex;flex-direction: column;overflow: hidden auto}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .tm-stage{--t: min(1cqw, 1.62cqh);flex: 1 1 0;min-height: 190px;aspect-ratio: auto}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .tm-beast{left: 53%}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .tm-ring{left: 49.500%}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .tm-acts{flex: none;padding: 11px 24px 13px;padding-right: 92px;gap: 8px 14px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .tm-acts .p12-w-act{min-height: 50px;padding-block: 5px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .wt-next{padding-top: 10px}.p12-brief-card.is-wild.is-wild.is-wild{container-type: inline-size;width: 100%;max-width: 1100px;margin: 14px auto;border-radius: 12px;overflow: hidden;color: #fff;box-shadow: 0 10px 28px rgba(6, 12, 26, .32), 0 0 0 1px rgba(226, 236, 250, .18)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-paper{position: relative;display: grid;gap: 16px;padding: clamp(14px, 2.4cqi, 24px) 3%;background: linear-gradient(170deg, #141C2E, #0A0F1B);overflow: hidden}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-bg{position: absolute;inset: 0 0 auto;width: 100%;height: clamp(250px, 47cqi, 470px);max-width: none;margin: 0;object-fit: cover;filter: brightness(.74) saturate(.94);-webkit-mask: linear-gradient(#000 52%, transparent);mask: linear-gradient(#000 52%, transparent)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-paper > :not(.wf-bg){position: relative}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-head{display: flex;align-items: flex-start;justify-content: space-between;flex-wrap: wrap;gap: 8px 18px;text-shadow: 0 1px 4px rgba(4, 8, 18, .8)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-head h3{margin: 0;padding-left: 14px;box-shadow: inset 3px 0 0 #E7BD66;font: 400 clamp(21px, 3.3cqi, 34px)/1.25 var(--big) !important;letter-spacing: .05em;color: #fff}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-head span{display: flex;flex-wrap: wrap;gap: 4px 18px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-head i{font: 400 clamp(14px, 1.7cqi, 17px)/1.6 var(--lab) !important;font-style: normal;letter-spacing: .06em;white-space: nowrap;color: #FFDB94}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-mons:only-child{grid-column: 1 / -1}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-main{display: grid;grid-template-columns: minmax(0, 1.12fr) minmax(0, 1fr);gap: clamp(14px, 2.6cqi, 30px);align-items: end}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-lead{display: grid;grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);align-items: end;gap: 12px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-stand{position: relative;aspect-ratio: 1;margin: 0 0 4px 8px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-stand .wt-img{position: absolute;inset: 0;filter: drop-shadow(0 8px 12px rgba(4, 8, 18, .5))}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-stand .pact-orbit{left: -9%;bottom: 7%;width: 118%;height: 59%;max-width: none;rotate: -10deg}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-lead > div:last-child{padding: 12px 0 4px 16px;box-shadow: inset 2px 0 0 #4FE6D6;text-shadow: 0 1px 4px rgba(4, 8, 18, .8)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-paper h4{margin: 0 0 7px;font: 400 15px/1.4 var(--lab) !important;letter-spacing: .08em;color: #A9B8CC}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-lead h4{color: #A9F5EC}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-name{display: block;font: 400 clamp(24px, 3.8cqi, 38px)/1.15 var(--big) !important;letter-spacing: .03em}.p12-brief-card.is-wild.is-wild.is-wild .wf-bond{font-weight: 400;color: #FFDB94}.p12-brief-card.is-wild.is-wild.is-wild .wf-voice{color: #E6EEF9}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-tag{margin-top: 5px;font: 400 14.5px/1.5 var(--lab) !important;color: #A9F5EC}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-mons{padding: 13px 18px 15px;background: linear-gradient(170deg, rgba(24, 34, 55, .9), rgba(10, 15, 27, .92));box-shadow: inset 0 2px 0 #E7BD66, inset 0 0 0 1px var(--edge)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-mons ul{display: grid;grid-template-columns: repeat(auto-fill, minmax(148px, 1fr));gap: 8px 12px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-mons li,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-chip{display: grid;grid-template-columns: 54px minmax(0, 1fr);align-items: center;gap: 10px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-mini{display: block;width: 54px;height: 54px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-nm b{display: block;font: 400 17px/1.25 var(--lab) !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-nm small{display: block;font: 500 12.5px/1.45 var(--sans) !important;color: #A9B8CC}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-spec{margin-top: 10px;font: 400 15px/1.5 var(--lab) !important;color: #FFDB94}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-team > div{display: flex;flex-wrap: wrap;gap: 7px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-chip{min-height: 60px;padding: 3px 18px 3px 9px;border: 0;background: rgba(226, 236, 250, .08);box-shadow: inset 0 0 0 1px var(--edge);color: #fff;text-align: left}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-chip.is-lead{background: linear-gradient(100deg, rgba(242, 193, 78, .34), rgba(242, 193, 78, .08));box-shadow: inset 3px 0 0 #F2C14E, inset 0 0 0 1px rgba(242, 193, 78, .6)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-rule{padding: 4px 0 4px 14px;box-shadow: inset 2px 0 0 #E7BD66;font: 500 14px/1.6 var(--sans) !important;color: #DCE7F6}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-rule b{margin-right: 12px;font: 400 17px/1.5 var(--lab) !important;color: #FFDB94}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-acts{display: flex;flex-wrap: wrap;gap: 10px;padding: 2px 6px 0}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-brief-btn{min-height: 44px;padding: 0 26px;transform: skewX(-12deg);border: 0;background: linear-gradient(180deg, #2A3A5C, #18223A);box-shadow: inset 0 0 0 1px var(--edge);color: #EAF1FB;font: 400 17px/1.2 var(--lab) !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-brief-btn.is-primary{padding: 0 60px;background: var(--go);box-shadow: none;color: var(--dark);font: 400 20px/1.2 var(--lab) !important;letter-spacing: .12em}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-brief-btn.is-ghost{margin-left: auto;background: none;color: #A9B8CC}@media (hover: hover) and (pointer: fine){:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-btn:hover,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-mut:hover,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-act:not(:disabled):hover,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-brief-btn:hover,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-pill-btn:hover{translate: 0 -2px;filter: brightness(1.05)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-node:hover{scale: 1.06}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-sq:hover{border-color: #fff}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-chip:not(.is-lead):hover{box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .7)}}@container (max-width: 700px){:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-wild-top{grid-template-columns: auto minmax(0, 1fr);padding: 8px 12px 0;gap: 7px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-zone{grid-column: 1 / -1;grid-row: 1;max-width: none;padding: 4px 16px 5px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-zone small{display: inline;margin-left: 9px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-zone b{display: inline}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-btn,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-mut,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-ap-pill{min-height: 36px;padding-inline: 11px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-btn{font-size: 15px !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-grp{gap: 6px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-toast{top: 100px;width: max-content;max-width: 90%;padding: 3px 12px;font-size: 12px !important;line-height: 1.3;display: -webkit-box;-webkit-line-clamp: 2;-webkit-box-orient: vertical;overflow: hidden;pointer-events: none;z-index: 31}.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.is-taming .p12-w-toast{z-index: 22}.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.is-fullscreen .p12-w-zone{margin-right: 94px}.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.is-fullscreen [data-w-fs]{position: absolute;top: 8px;right: 12px;display: block;pointer-events: auto}.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.is-fullscreen .p12-wild-top{z-index: 32}.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.is-fullscreen.is-taming .p12-wild-top{visibility: hidden}.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.is-fullscreen.is-taming [data-w-fs]{visibility: visible}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-viewport,.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.drawer-open .p12-w-viewport{inset: 134px 6px 72px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-orb{width: 44px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-node.type-boss .p12-w-orb{width: 52px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-cap{font-size: 12.5px !important;padding: 0 6px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wp-face{width: 46px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-bsec:first-child{flex: 1;gap: 4px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-bsec:last-child{max-width: 46%}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-meta{font-size: 12px !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-meta b{margin-left: 3px;font-size: 16px !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-slot{padding: 5px 9px;font-size: 12px !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-wild-bot{min-height: 62px;padding: 5px 10px;gap: 8px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-loot{min-width: 0;max-width: none;gap: 5px;overscroll-behavior-x: contain}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-sq{min-width: 110px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-zoombar,.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.drawer-open .p12-w-zoombar{right: 12px;bottom: 70px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-resume-bar{left: 12px;right: 12px;bottom: 112px;max-width: none;justify-content: space-between}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer{inset: auto 8px 68px;width: auto;min-width: 0;max-height: 74%;padding: 13px 15px 15px;transform: translateY(18px)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-main,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-lead{grid-template-columns: minmax(0, 1fr)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-lead{grid-template-columns: minmax(0, 1fr) minmax(0, 1fr)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-bg{height: 300px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-acts{grid-template-columns: 1fr 1fr;gap: 8px 12px;padding: 0 6px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act{grid-template-columns: 26px minmax(0, 1fr);column-gap: 9px;padding: 6px 11px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act svg{width: 26px;height: 26px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-act strong{font-size: 16px !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-body{padding: 12px 10px 16px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene{inset: 6px;max-height: none;padding: 0}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .tm-stage{--t: 1.45cqw;min-height: 260px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .tm-beast{left: 56%}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .tm-ring{left: 52%}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .tm-stage.is-done{--t: 1.8cqw}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .tm-acts{padding: 10px 14px 46px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-drawer.is-scene .p12-w-drhd{bottom: 7px}}@container (max-width: 560px){:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-stage{--t: 1.5cqi;aspect-ratio: 1 / 1.08}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-beast{left: 57%;bottom: 17%}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-ring{left: 52%;bottom: 17%}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .is-done .tm-plate p{display: none}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-man{left: -12%;top: 19%;height: min(112%, calc(var(--t) * 78))}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-side{left: 2.4%;gap: 6px;max-width: none}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-plate{max-width: 74%}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-plate p{flex-wrap: nowrap;white-space: nowrap}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-plate p > span:last-child{overflow: hidden;text-overflow: ellipsis}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-nums{grid-template-columns: 1fr 1fr;gap: 9px;justify-self: stretch;margin: 0 3px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act{grid-template-columns: 22px minmax(0, 1fr);column-gap: 7px;padding-inline: 9px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act svg{width: 22px;height: 22px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act span{gap: 3px 5px;font-size: 12px !important;letter-spacing: -.02em}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act span i{display: none}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-nums small{display: none}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-nums > div{width: auto;min-width: 0;grid-template-columns: auto 1fr;padding: .05em .9em .4em}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-nums dd{justify-self: end}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-bar{height: 6px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-d{right: 2.9em;top: 3px;padding-inline: .4em;font-size: 16px !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-emo{width: 42px;height: 42px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-toss{width: 34px;height: 34px;margin: -17px 0 0 -17px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-mate{width: 38cqi;height: 38cqi}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-cure{width: 14px;height: 14px;margin-left: -7px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-plate{padding-inline: 1em}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-plate p{gap: 0 7px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-plate .wt-type i{font-size: 14px !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-head span{display: none}}@container (max-width: 460px){:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-mut span,.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root:not(.is-fullscreen) [data-w-fs]{display: none}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-zone{white-space: nowrap;overflow: hidden;text-overflow: ellipsis;padding-inline: 8px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-btn,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-mut,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-ap-pill{padding-inline: clamp(4px, 1.7cqw, 8px)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-mut{min-width: 0}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-mut b{overflow: hidden;text-overflow: ellipsis}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-grp,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-ap-pill{gap: 4px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-toast{top: 94px;font-size: 11.5px !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-viewport,.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.drawer-open .p12-w-viewport{inset: 132px 4px 68px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-orb{width: 36px;padding: 2px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-node.type-boss .p12-w-orb{width: 42px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-cap{font-size: 11.5px !important;padding: 0 4px;line-height: 1.4}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-node{gap: 2px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-dot{width: 16px;height: 16px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-chk,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-clue{width: 17px;height: 17px;font-size: 11px !important}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wp-face{width: 38px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-pin:not(.is-dot){transform: translate(calc(-50% - 17px), calc(-50% - 19px)) scale(.8)}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-squad{width: 100%}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-sq{flex: 1 0 auto}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-team > div{display: grid;grid-template-columns: 1fr 1fr;gap: 7px 9px;padding: 0 5px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-chip{grid-template-columns: 40px minmax(0, 1fr);gap: 7px;padding: 3px 8px;min-height: 54px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-chip .wf-mini{width: 40px;height: 40px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .wf-paper{padding: 12px 11px 16px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-brief-btn{flex: 1 1 40%;padding: 0 12px}:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-brief-btn.is-primary{flex: 1 1 100%}}@container wild-host (max-width: 600px){.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root:not(.is-fullscreen){min-height: min(620px, 82vh)}.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root.is-taming:not(.is-fullscreen){min-height: 624px}}@media (prefers-reduced-motion: reduce){:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .p12-w-node.reachable .p12-w-orb,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-man,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-title,:is(.p12-wild-root.p12-wild-root.p12-wild-root.p12-wild-root,.p12-tame-card.p12-tame-card.p12-tame-card.p12-tame-card,.p12-brief-card.is-wild.is-wild.is-wild) .tm-act{animation: none}}.p12-wild-host.p12-wild-host.p12-wild-host{container: wild-host / inline-size}.p12-tame-host.p12-tame-host.p12-tame-host{container: tame-host / inline-size}.p12-wild-fs-wrap.p12-wild-fs-wrap.p12-wild-fs-wrap{position: fixed;inset: 0;z-index: 2147483640;padding: 12px;display: flex;align-items: center;justify-content: center;background: rgba(8, 20, 44, .86);box-sizing: border-box}.p12-wild-fs-placeholder.p12-wild-fs-placeholder.p12-wild-fs-placeholder,.p12-wild-off.p12-wild-off.p12-wild-off,.p12-wild-reopen.p12-wild-reopen.p12-wild-reopen{display: flex;align-items: center;justify-content: space-between;flex-wrap: wrap;gap: 8px 14px;margin: 10px 0;padding: 11px 20px;border: 1.5px solid #E7BD66;background: linear-gradient(100deg, #0D2347, #163A70);color: #EAF4FF;font: 600 14px/1.5 \"PingFang SC\", \"Microsoft YaHei UI\", system-ui, sans-serif !important}.p12-wild-fs-placeholder.p12-wild-fs-placeholder.p12-wild-fs-placeholder button,.p12-wild-reopen.p12-wild-reopen.p12-wild-reopen button{min-height: 38px;padding: 0 20px;border: 0;background: linear-gradient(100deg, #2F8FE6, #56BFF2 62%, #F3CF80);color: #fff;font: 600 14px/1.2 \"PingFang SC\", \"Microsoft YaHei UI\", system-ui, sans-serif !important;cursor: pointer;white-space: nowrap}@media (max-width: 640px){.p12-wild-fs-wrap.p12-wild-fs-wrap.p12-wild-fs-wrap{padding: 6px}.p12-wild-root.p12-wild-root.p12-wild-root.is-fullscreen{height: 100%;max-height: 100%}}";
;
// hook/wild/engine.js — WT-v7 野外微肉鸽（随机正交路网 × 4玩法词条）与双轨安抚结契纯函数引擎
(function (root) {
  'use strict';

  var COL_X = [100, 260, 420, 580, 740, 900];
  var ROW_Y = [85, 200, 315, 430];

  var MUTATORS = [
    {
      id: 'track', icon: '', name: '生态追踪',
      short: '集齐 2 枚脚印后显示霸主位置，并降低安抚难度',
      detail: '区域内留有 2 枚脚印，以感叹号标示。集齐后显示霸主位置，安抚霸主时初始信任 +25%，警戒 -20%。'
    },
    {
      id: 'rain', icon: '', name: '晴雨骤变',
      short: '每移动 2 步切换天气。雨天采集量翻倍，敌方攻势增强',
      detail: '每消耗 2 点行动力，天气在晴与雨之间切换。雨天采集量翻倍，投喂提升的信任增加，遭遇战中敌方攻势 +25%。'
    },
    {
      id: 'greed', icon: '', name: '秘宝负重',
      short: '采集额外获得 1 件。背包达到 7 件时异兽警觉上升',
      detail: '该区域物产丰富，采集与奇遇额外获得 1 件。背包达到 7 件及以上时，野生异兽警觉上升，战斗难度提高；携带物资成功撤离时，评价为「满载而归」。'
    },
    {
      id: 'migrate', icon: '', name: '兽群迁徙',
      short: '每移动 1 步，野生异兽随之移动 1 格',
      detail: '野生异兽活动频繁。每次消耗行动力移动时，尚未处理的偶遇与领地守卫会沿相邻路线移动 1 格，可据此规划拦截路线。'
    }
  ];

  var DEFAULT_WILD = [
    { species: '西溪红爪獭', stage: '成长期', types: ['水'], rarity: '常见', trait: '馋嘴亲人', habit: '抱着青螺歪头打量你，对甜味毫无抵抗力' },
    { species: '泥沼刺豚', stage: '成长期', types: ['水', '毒'], rarity: '常见', trait: '暴躁护领地', habit: '鼓起水刺挡在浅滩中央，警惕地低吼' },
    { species: '素纹水游蛇', stage: '成熟期', types: ['水'], rarity: '少见', trait: '警惕胆小', habit: '鳞片折射微光，一有风吹草动便缩回苇丛' },
    { species: '铁钳河蟹', stage: '成长期', types: ['水', '岩石'], rarity: '常见', trait: '傲娇好胜', habit: '挥舞一对硕大螯钳咔嗒作响' },
    { species: '幼年水灵狐', stage: '幼年期', types: ['水', '妖精'], rarity: '罕见', trait: '受伤戒备', habit: '后爪沾着泥草微微发抖，警戒地盯着你的手' }
  ];

  var DEFAULT_LOOT = ['甜水菱角', '荧光芦苇穗', '潮汐石屑'];

  var TRAIT_MODS = {
    '警惕胆小': { calm: [14, -26], partner: [2, 24], food: [22, -12], bait: [45, -25], care: [5, 12], runaway: true },
    '馋嘴亲人': { calm: [3, 16], partner: [20, -8], food: [32, -14], bait: [52, -25], care: [4, 15], runaway: true },
    '傲娇好胜': { calm: [2, 24],  partner: [30, -12], food: [18, -8],  bait: [38, -16], care: [3, 22],  runaway: false },
    '暴躁护领地': { calm: [12, -24], partner: [1, 28], food: [20, -10], bait: [42, -22], care: [2, 25], runaway: false },
    '受伤戒备': { calm: [12, -20], partner: [2, 20], food: [24, -12], bait: [44, -20], care: [36, -24], runaway: true },
    '打服敬畏': { calm: [16, -22], partner: [22, -10], food: [26, -12], bait: [48, -24], care: [24, -16], runaway: false }
  };

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function mkRng(seed) {
    var hasSeed = seed !== undefined && seed !== null && seed !== '' && Number.isFinite(Number(seed));
    var s = (hasSeed ? Number(seed) : (Date.now() ^ (Math.random() * 0x7fffffff))) >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function shuffle(arr, rnd) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function pick(arr, rnd) { return arr[Math.floor(rnd() * arr.length)]; }

  function normTypes(val) {
    var list = Array.isArray(val)
      ? val
      : (typeof val === 'string' && val.trim() ? val.split(/[\/／、,，|｜·\s]+/) : []);
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var s = String(list[i] || '').trim().replace(/(?:属性|系)$/g, '');
      if (s === '超能') s = '超能力';
      if (s && out.indexOf(s) < 0) out.push(s);
      if (out.length >= 2) break;
    }
    return out.length ? out : ['一般'];
  }

  function normTrait(val) {
    var s = String(val || '').trim();
    if (!s) return '警惕胆小';
    if (TRAIT_MODS[s]) return s;
    if (/打服|敬畏|屈服/.test(s)) return '打服敬畏';
    if (/受伤|负伤|创伤|戒备|虚弱/.test(s)) return '受伤戒备';
    if (/馋|亲人|温顺|温和|好奇|贪吃|亲近|粘人|活泼/.test(s)) return '馋嘴亲人';
    if (/傲娇|好胜|骄傲|高傲|不服|好战|倔强/.test(s)) return '傲娇好胜';
    if (/暴躁|护领地|凶悍|凶猛|护巢|护穴|狂躁|攻击|霸道|领地/.test(s)) return '暴躁护领地';
    if (/警惕|胆小|害羞|怯生|警觉|谨慎|敏感|怕生|怯/.test(s)) return '警惕胆小';
    return '警惕胆小';
  }

  function normSpecies(raw) {
    if (!raw || typeof raw !== 'object') return DEFAULT_WILD[0];
    return {
      species: String(raw['物种'] || raw.species || raw['名称'] || '野生异兽'),
      stage: String(raw['阶段'] || raw.stage || '成长期'),
      lv: raw.Lv ?? raw.lv ?? raw.level,
      types: normTypes(raw['属性'] || raw.types || raw.type),
      rarity: String(raw['稀有'] || raw.rarity || '常见'),
      trait: normTrait(raw['性情'] || raw['特性'] || raw.trait),
      habit: String(raw['习性'] || raw.habit || '正警觉地打量四周动静'),
      status: String(raw['状态'] || raw.status || '健康'),
      moves: Array.isArray(raw['招式'] || raw.moves) ? (raw['招式'] || raw.moves) : null
    };
  }

  function passiveOf(types) {
    var t = Array.isArray(types) ? types.join('/') : String(types || '');
    if (/草|虫|水/.test(t)) return { code: 'gather', tag: '采集 ×2' };
    if (/飞行|超能|电/.test(t)) return { code: 'scout', tag: '视野 +1' };
    if (/岩石|钢|地面|火|格斗|龙/.test(t)) return { code: 'guard', tag: '承伤 -25%' };
    return { code: 'calm', tag: '安抚 +10%' };
  }

  function normTeam(team, opts) {
    var list = Array.isArray(team) && (team.length || (opts && opts.allowEmptyTeam)) ? team : [
      { nick: '搭档异兽', species: '墨竹熊', stage: '成长期', types: ['草', '格斗'], hp: 100, fatigue: 0, bond: 40 }
    ];
    return list.slice(0, 6).map(function (m, i) {
      var types = Array.isArray(m.types) && m.types.length ? m.types : ['一般'];
      var p = passiveOf(types);
      return {
        id: 't_' + i, entityId: m.entityId ?? m.uuid ?? m.id, level: m.level ?? m.Lv, exp: m.exp, growth: m.growth, injury: m.injury,
        arch: m.arch, form: m.form, tags: m.tags, style: m.style,
        nick: String(m.nick || m['昵称'] || m.species || m['物种'] || ('伙伴' + (i + 1))),
        species: String(m.species || m['物种'] || m.nick || '异兽'),
        stage: String(m.stage || m['阶段'] || '成长期'),
        types: types,
        hp: clamp(Number(m.hp != null ? m.hp : 100), 0, 100),
        fatigue: clamp(Number(m.fatigue != null ? m.fatigue : 0), 0, 100),
        bond: clamp(Number(m.bond != null ? m.bond : 35), 0, 100),
        moves: Array.isArray(m.moves) ? m.moves.slice(0, 4) : [],
        passiveCode: p.code,
        tag: p.tag
      };
    });
  }

  function byId(run, id) {
    for (var i = 0; i < run.nodes.length; i++) if (run.nodes[i].id === id) return run.nodes[i];
    return null;
  }

  function neighbors(run, id) {
    var out = [];
    for (var i = 0; i < run.edges.length; i++) {
      var e = run.edges[i];
      if (e[0] === id) out.push(e[1]);
      else if (e[1] === id) out.push(e[0]);
    }
    return out;
  }

  function revealAround(run, id) {
    var lead = run.team.find(function (m) { return m.id === run.leadId; });
    var wide = lead && lead.passiveCode === 'scout';
    neighbors(run, id).forEach(function (nid) {
      var nb = byId(run, nid);
      if (nb) nb.revealed = true;
      if (wide) {
        neighbors(run, nid).forEach(function (nn) {
          var n2 = byId(run, nn);
          if (n2) n2.revealed = true;
        });
      }
    });
  }

  function bagTotal(run) {
    var s = (run.relics || []).length;
    Object.keys(run.bag || {}).forEach(function (k) { s += Number(run.bag[k] || 0); });
    return s;
  }

  function canCraftBait(run) {
    var a = run.specialties[0], b = run.specialties[1];
    return (run.bag[a] || 0) >= 1 && (run.bag[b] || 0) >= 1;
  }

  // 0-1 BFS. Costs count first visits, including the destination but not the origin.
  function routesFrom(run) {
    var visited = new Set(run.visited), dist = new Map([[run.curId, 0]]);
    var prev = new Map(), queue = [run.curId], adj = new Map();
    run.nodes.forEach(function (n) { adj.set(n.id, []); });
    run.edges.forEach(function (e) {
      adj.get(e[0]).push(e[1]);
      adj.get(e[1]).push(e[0]);
    });
    while (queue.length) {
      var id = queue.shift();
      adj.get(id).forEach(function (next) {
        var step = visited.has(next) ? 0 : 1, cost = dist.get(id) + step;
        if (dist.has(next) && dist.get(next) <= cost) return;
        dist.set(next, cost);
        prev.set(next, id);
        if (step) queue.push(next);
        else queue.unshift(next);
      });
    }
    return { dist:dist, prev:prev };
  }

  function previewRoute(run, targetId) {
    var routes = routesFrom(run), cost = routes.dist.get(targetId), path = [];
    if (cost == null) return { reachable:false, cost:Infinity, path:path };
    for (var id = targetId; id != null; id = routes.prev.get(id)) path.unshift(id);
    return { reachable:cost <= run.ap, cost:cost, path:path };
  }

  // A visited region is connected and free to traverse. Its bit mask (<=15 cells)
  // fully determines both the frontier and budget, even on branching routes.
  function exploreRegions(run, validate, table) {
    var bits = new Map(), adj = [], start = 0, camp = 0, clues = 0, boss = 0;
    run.nodes.forEach(function (n, i) {
      var bit = 1 << i;
      bits.set(n.id, bit);
      adj.push(0);
      if (run.visited.includes(n.id) || n.id === run.curId) start |= bit;
      if (n.type === 'camp' && !isCleared(run,n.id)) camp = bit;
      if (n.clue) clues |= bit;
      if (n.type === 'boss') boss = bit;
    });
    if (validate && run.mutator.id === 'track' && (!clues || !(clues & (clues - 1)))) return false;
    function index(bit) { return 31 - Math.clz32(bit); }
    run.edges.forEach(function (e) {
      var a = bits.get(e[0]), b = bits.get(e[1]);
      adj[index(a)] |= b;
      adj[index(b)] |= a;
    });
    var seen = new Set([start]), queue = [start], cost = 0;
    while (queue.length) {
      var next = [];
      for (var j = 0; j < queue.length; j++) {
        var mask = queue[j], frontier = 0;
        if (cost >= run.ap + ((mask & camp) ? 2 : 0)) continue;
        for (var m = mask; m; m &= m - 1) frontier |= adj[index(m & -m)];
        for (var rest = frontier & ~mask; rest; rest &= rest - 1) {
          var bit = rest & -rest, expanded = mask | bit;
          if (validate && bit === boss) {
            if ((mask & clues) === clues) return true;
            continue; // never transit through the boss to reach a clue
          }
          if (table && (mask & camp)) {
            var row = table[run.nodes[index(bit)].id];
            if (!row.direct && !row.reachable) {
              row.reachable = row.viaCamp = true;
              row.campCost = cost + 1;
            }
          }
          if (!seen.has(expanded)) { seen.add(expanded); next.push(expanded); }
        }
      }
      cost++;
      queue = next;
    }
    return false;
  }

  function computeReachableMap(run) {
    var dist = routesFrom(run).dist, table = Object.create(null);
    run.nodes.forEach(function (n) {
      var cost = dist.get(n.id) ?? Infinity, direct = cost <= run.ap;
      table[n.id] = { cost:cost, direct:direct, reachable:direct, viaCamp:false, campCost:null };
    });
    if (run.nodes.some(function (n) {
      return n.type === 'camp' && table[n.id].direct && !isCleared(run,n.id);
    })) exploreRegions(run, false, table);
    return table;
  }

  function swapRoles(a, b) {
    if (a === b) return;
    var keep = ['id','c','r','revealed'];
    var keys = new Set(Object.keys(a).concat(Object.keys(b)));
    keys.forEach(function (key) {
      if (keep.includes(key)) return;
      var value = a[key];
      if (key in b) a[key] = b[key]; else delete a[key];
      if (value !== undefined) b[key] = value; else delete b[key];
    });
  }

  function ensureRoute(run) {
    var boss = run.nodes.find(function (n) { return n.type === 'boss'; });
    var route = previewRoute(run, boss.id);
    if (run.mutator.id !== 'track' && route.reachable) return;
    if (exploreRegions(run, true)) return;

    var path = route.path.map(function (id) { return byId(run,id); });
    // Extreme paths longer than the hard budget need a closer boss.
    if (route.cost > 12) { swapRoles(boss, path[11]); path.length = 12; }
    var trunk = path.slice(1,-1), steps = path.length - 1;
    if (steps > run.ap) {
      var camp = run.nodes.find(function (n) { return n.type === 'camp'; });
      if (!trunk.slice(0,run.ap - 1).includes(camp)) swapRoles(camp, trunk[1]);
      if (steps > run.ap + 2) run.ap = Math.min(10, steps - 2 + 1);
    }
    if (run.mutator.id === 'track') {
      run.nodes.forEach(function (n) { n.clue = false; });
      var icons = trunk.filter(function (n) { return n.kind === 'icon'; });
      while (icons.length < 2) {
        var dot = trunk.find(function (n) { return n.kind === 'dot'; });
        var donor = run.nodes.find(function (n) { return n.kind === 'icon' && !path.includes(n); });
        swapRoles(dot, donor);
        icons.push(dot);
      }
      icons[0].clue = icons[1].clue = true;
    }
  }

  // 创建一局全新全随机野外微肉鸽
  var EVENTS = [
    { id:'shed', title:'前人勘测棚', choices:[
      { key:'lamp', title:'拾得「荧光驱虫灯」', desc:'安抚初始警戒 -15%' },
      { key:'supply', title:'打开补给箱', desc:'特产 + 回复喷雾' }
    ] },
    { id:'berry', title:'野生浆果丛', choices:[
      { key:'pick', title:'细心采摘', desc:'随身干粮 ×2 + 特产 ×1' },
      { key:'bait_craft', title:'就地捣汁', desc:'直接获「夜光甜果饵」×1' }
    ] },
    { id:'relic_box', title:'古旧观测匣', choices:[
      { key:'charm', title:'拾得「星纹风铃」', desc:'全队安抚信任 +8%' },
      { key:'spray', title:'翻出应急箱', desc:'回复喷雾 ×2' }
    ] },
    { id:'spring', title:'林间清泉', choices:[
      { key:'drink', title:'全队喝泉水', desc:'HP +20、疲劳 -15' },
      { key:'bottle', title:'灌装泉水', desc:'回复喷雾 ×1 + 特产 ×1' }
    ] }
  ];

  function shopPool(items) {
    return [
      { costItem:items[0], costQty:1, giveItem:'夜光甜果饵', giveQty:1 },
      { costItem:items[1], costQty:1, giveItem:'回复喷雾', giveQty:1 },
      { costItem:'随身干粮', costQty:1, giveRelic:'荧光驱虫灯' }
    ];
  }

  var runSerial = 0;
  function createRun(spec, team, opts) {
    spec = spec && typeof spec === 'object' ? spec : {};
    opts = opts && typeof opts === 'object' ? opts : {};
    var rnd = mkRng(opts.seed);
    var cols = 6, rows = 4;
    var targetCount = 13 + Math.floor(rnd() * 3); // 13~15 格
    var startC = 1 + Math.floor(rnd() * 4);
    var startR = 3;
    var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    var key = function (c, r) { return c + ',' + r; };

    var used = {};
    var usedList = [];
    var edgeMap = {};
    var addEdge = function (a, b) {
      var k = a < b ? a + '|' + b : b + '|' + a;
      edgeMap[k] = [a, b];
    };

    var startCell = { id: 'n_start', c: startC, r: startR };
    used[key(startC, startR)] = startCell;
    usedList.push(startCell);
    var frontier = [startCell];
    var idx = 1;

    while (usedList.length < targetCount && frontier.length > 0) {
      var fi = Math.floor(rnd() * frontier.length);
      var cur = frontier[fi];
      var cands = shuffle(dirs, rnd).map(function (d) { return [cur.c + d[0], cur.r + d[1]]; })
        .filter(function (p) { return p[0] >= 0 && p[0] < cols && p[1] >= 0 && p[1] < rows && !used[key(p[0], p[1])]; });
      if (!cands.length) { frontier.splice(fi, 1); continue; }
      var nc = cands[0][0], nr = cands[0][1];
      var cell = { id: 'n_' + (idx++), c: nc, r: nr };
      used[key(nc, nr)] = cell;
      usedList.push(cell);
      addEdge(cur.id, cell.id);
      frontier.push(cell);
    }

    // 补 2 条正交环路（依然 0 斜线交叉）
    var extra = 0;
    var shufCells = shuffle(usedList, rnd);
    for (var ci = 0; ci < shufCells.length && extra < 2; ci++) {
      var a = shufCells[ci];
      var sd = shuffle(dirs, rnd);
      for (var di = 0; di < sd.length; di++) {
        var b = used[key(a.c + sd[di][0], a.r + sd[di][1])];
        if (b) {
          var ek = a.id < b.id ? a.id + '|' + b.id : b.id + '|' + a.id;
          if (!edgeMap[ek]) { edgeMap[ek] = [a.id, b.id]; extra++; break; }
        }
      }
    }

    var edges = Object.keys(edgeMap).map(function (k) { return edgeMap[k]; });

    // BFS 算距离，最远点放区域霸主
    var dist = { n_start: 0 };
    var q = ['n_start'];
    while (q.length) {
      var u = q.shift();
      edges.forEach(function (e) {
        var v = e[0] === u ? e[1] : (e[1] === u ? e[0] : null);
        if (v && dist[v] == null) { dist[v] = dist[u] + 1; q.push(v); }
      });
    }
    var sorted = usedList.filter(function (x) { return x.id !== 'n_start'; })
      .sort(function (x, y) { return (dist[y.id] || 0) - (dist[x.id] || 0); });
    var bossCell = sorted[0];

    var candidates = [spec['野生池'], spec['候选'], spec.pool].find(function (p) { return Array.isArray(p) && p.length; });
    var wildSpecies = function (x) { return normSpecies(typeof x === 'string' ? { species: x.trim() } : x); };
    var poolRaw = candidates ? candidates.map(wildSpecies) : DEFAULT_WILD.slice();
    var rarePool = poolRaw.filter(function (x) { return x.rarity === '罕见' || x.rarity === '少见'; });
    var boss = spec['霸主'] || spec.boss;
    var bossMon = boss ? wildSpecies(boss) : (rarePool.length ? pick(rarePool, rnd) : pick(poolRaw, rnd));

    var specsRaw = Array.isArray(spec['特产'] || spec.specialties) && (spec['特产'] || spec.specialties).length >= 2
      ? (spec['特产'] || spec.specialties).slice(0, 3)
      : DEFAULT_LOOT.slice();

    var mutPool = MUTATORS.filter(function (m) { return m.id !== opts.avoidMutator; });
    var mut = opts.mutatorId
      ? (MUTATORS.find(function (m) { return m.id === opts.mutatorId; }) || pick(mutPool, rnd))
      : pick(mutPool, rnd);

    var roleDeck = shuffle(['gather', 'gather', 'tame', 'tame', 'battle', 'battle', 'event', 'merchant', 'camp', 'dot', 'dot', 'dot', 'dot'].slice(0, targetCount - 2), rnd);
    var nodes = usedList.map(function (cell) {
      if (cell.id === 'n_start') {
        return { id: cell.id, c: cell.c, r: cell.r, kind: 'dot', label: '入口营标', revealed: true, clue: false };
      }
      if (cell.id === bossCell.id) {
        return {
          id: cell.id, c: cell.c, r: cell.r, kind: 'icon', type: 'boss', label: '深处霸主',
          title: bossMon.species + '（霸主）',
          desc: '盘踞区域最深处的强悍个体：' + bossMon.habit + '。可硬碰硬打服，也可凭线索安抚结契！',
          mon: bossMon, loot: specsRaw[2] || '霸主稀材', revealed: false, clue: false
        };
      }
      var role = roleDeck.pop() || 'dot';
      var rev = (dist[cell.id] || 1) <= 1;
      if (role === 'dot') return { id: cell.id, c: cell.c, r: cell.r, kind: 'dot', label: '林间小径', revealed: rev, clue: false };
      if (role === 'gather') {
        return {
          id: cell.id, c: cell.c, r: cell.r, kind: 'icon', type: 'gather', label: '生态采集',
          title: '野生资源采集点',
          desc: '发现新鲜的「' + specsRaw[0] + '」与「' + specsRaw[1] + '」，可立刻收入底栏背包并现场调配特制诱饵。',
          revealed: rev, clue: false
        };
      }
      if (role === 'tame') {
        var w = pick(poolRaw, rnd);
        return {
          id: cell.id, c: cell.c, r: cell.r, kind: 'icon', type: 'tame', label: '野生偶遇',
          title: '偶遇 · ' + w.species, desc: w.habit, mon: w, revealed: rev, clue: false
        };
      }
      if (role === 'battle') {
        var f = pick(poolRaw, rnd);
        return {
          id: cell.id, c: cell.c, r: cell.r, kind: 'icon', type: 'battle', label: '领地守卫',
          title: '领地冲突 · ' + f.species, desc: f.habit + '。击败或打服它即可收获素材并顺势结契！',
          mon: f, loot: specsRaw[2] || '野生角鳞', revealed: rev, clue: false
        };
      }
      if (role === 'event') {
        return {
          id: cell.id, c: cell.c, r: cell.r, kind: 'icon', type: 'event', label: '隐蔽林棚',
          title: '前人遗留勘测棚', desc: '角落留着还能亮起的「荧光驱虫灯」与一只补给箱，选一样带走吧。',
          revealed: rev, clue: false
        };
      }
      if (role === 'merchant') {
        return {
          id: cell.id, c: cell.c, r: cell.r, kind: 'icon', type: 'merchant', label: '游走水客',
          title: '野外游走货郎', desc: '戴着斗笠的野外货郎愿意用 1 份「夜光甜果饵」换取你刚采集的「' + specsRaw[0] + '」。',
          revealed: rev, clue: false
        };
      }
      return {
        id: cell.id, c: cell.c, r: cell.r, kind: 'icon', type: 'camp', label: '安全营地',
        title: '背风石坡营地', desc: '干爽隐蔽的落脚点，可以生火休息，全队恢复体力，行动力 +2。',
        revealed: rev, clue: false
      };
    });

    nodes.forEach(function (n) {
      if (n.type === 'event') {
        var event = pick(EVENTS, rnd);
        n.eventId = event.id;
        n.title = n.label = event.title;
        if (event.id !== 'shed') n.desc = '';
        n.eventChoices = event.choices.map(function (c) { return Object.assign({},c); });
      } else if (n.type === 'merchant') {
        n.shopOffers = shuffle(shopPool(specsRaw),rnd).slice(0,2);
        if (!n.shopOffers.some(function (o) { return o.giveItem === '夜光甜果饵'; })) n.desc = '';
      }
    });

    if (mut.id === 'track') {
      var cluePool = shuffle(nodes.filter(function (n) { return n.id !== 'n_start' && n.type !== 'boss' && n.kind === 'icon'; }), rnd);
      cluePool.slice(0, 2).forEach(function (n) { n.clue = true; });
    }

    var nTeam = normTeam(team, opts);
    var run = {
      version: 1,
      wildPool: poolRaw,
      runId: Date.now().toString(36) + '-' + (++runSerial).toString(36),
      seed: opts.seed, season: opts.season || spec['季节'] || spec.season || null,
      zone: String(spec['区域'] || spec.zone || '野外生态区'),
      terrain: String(spec['地形'] || spec.terrain || 'lake'),
      slot: String(opts.slot || spec['时段'] || spec.slot || '白天'),
      specialties: specsRaw,
      mutator: mut,
      nodes: nodes,
      edges: edges,
      curId: 'n_start',
      difficulty: opts.difficulty || spec.难度 || spec.difficulty || '标准',
      ap: clamp(Number(spec['行动力'] || spec['步数'] || 6) || 6, 4, 10),
      moves: 0,
      rainy: false,
      clues: 0,
      bossTracked: false,
      team: nTeam,
      leadId: nTeam.length ? nTeam[0].id : null,
      bag: { '回复喷雾': 1 },
      freeBag: { '回复喷雾': 1 },
      realBag: [], realDelta: {}, tamerHurt: '无',
      expGains: [],
      captured: [],
      relics: [],
      bonded: [],
      highlights: [],
      visited: ['n_start'],
      cleared: ['n_start'],
      over: false
    };
    run.lootDelta = run.realDelta;
    if (Array.isArray(opts.realBag)) opts.realBag.forEach(function (it) {
      if (!it || !it.name) return;
      var qty = it.qty == null ? 1 : Math.floor(Number(it.qty));
      if (!Number.isSafeInteger(qty) || qty <= 0) return;
      var name = String(it.name);
      run.realBag.push({ name:name, qty:qty });
      changeQty(run.bag, name, qty);
    });
    run.hasRealBag = Array.isArray(opts.realBag);
    ensureRoute(run);
    revealAround(run, 'n_start');
    return run;
  }

  function setLead(run, teamId) {
    if (run.over) return { ok: false, reason: '本次探险已结束' };
    var found = run.team.find(function (m) { return m.id === teamId; });
    if (!found) return { ok: false };
    run.leadId = found.id;
    if (found.passiveCode === 'scout') revealAround(run, run.curId);
    return { ok: true, lead: found };
  }

  function runMigration(run, rnd) {
    if (run.mutator.id !== 'migrate') return null;
    var movers = shuffle(run.nodes.filter(function (n) {
      return run.cleared.indexOf(n.id) < 0 && (n.type === 'tame' || n.type === 'battle') && n.id !== run.curId;
    }), rnd);
    for (var i = 0; i < movers.length; i++) {
      var m = movers[i];
      var dots = neighbors(run, m.id).map(function (id) { return byId(run, id); })
        .filter(function (x) { return x && x.kind === 'dot' && x.id !== run.curId && x.id !== 'n_start'; });
      if (dots.length) {
        var dst = pick(dots, rnd);
        var snap = { kind: m.kind, type: m.type, label: m.label, title: m.title, desc: m.desc, mon: m.mon, loot: m.loot };
        m.kind = 'dot'; delete m.type; m.label = '林间小径'; delete m.title; delete m.desc; delete m.mon; delete m.loot;
        Object.assign(dst, snap);
        dst.revealed = true;
        return snap.title;
      }
    }
    return null;
  }

  function moveTo(run, nodeId, seed) {
    if (run.over) return { ok: false, reason: '本次探险已结束' };
    var target = byId(run, nodeId);
    if (!target) return { ok: false, reason: '节点不存在' };
    if (neighbors(run, run.curId).indexOf(nodeId) < 0) return { ok: false, reason: '未与当前位置相连' };
    var isNew = run.visited.indexOf(nodeId) < 0;
    var cost = isNew ? 1 : 0;
    if (run.ap < cost) return { ok: false, reason: '行动力不足' };

    run.ap -= cost;
    run.curId = nodeId;
    var events = [];
    if (isNew) {
      run.visited.push(nodeId);
      run.moves++;
      if (run.mutator.id === 'rain' && run.moves % 2 === 0) {
        run.rainy = !run.rainy;
        events.push(run.rainy ? '天气变为雨天：采集量翻倍，敌方攻势增强' : '天气转晴');
      }
      var mig = runMigration(run, mkRng(seed));
      if (mig) events.push('兽群迁徙：「' + mig + '」移动到了相邻路径');
    }
    target.revealed = true;
    revealAround(run, nodeId);
    var shouldTrigger = target.kind === 'icon' && run.cleared.indexOf(nodeId) < 0;
    return { ok: true, isNew: isNew, cost: cost, node: target, shouldTrigger: shouldTrigger, events: events };
  }

  function markCleared(run, nodeId) {
    var n = byId(run, nodeId);
    if (run.cleared.indexOf(nodeId) < 0) run.cleared.push(nodeId);
    var note = '';
    if (n && run.mutator.id === 'track' && n.clue) {
      n.clue = false;
      run.clues++;
      if (run.clues >= 2 && !run.bossTracked) {
        run.bossTracked = true;
        var boss = run.nodes.find(function (x) { return x.type === 'boss'; });
        if (boss) boss.revealed = true;
        note = '脚印已集齐，霸主位置已标示，安抚难度降低';
      } else {
        note = '发现脚印（' + run.clues + '/2）';
      }
    }
    return note;
  }

  function changeQty(bag, name, delta) {
    var count = (Object.hasOwn(bag,name) ? bag[name] : 0) + delta;
    if (!count) delete bag[name];
    else Object.defineProperty(bag,name,{ value:count, enumerable:true, configurable:true, writable:true });
  }

  // bag is the playable total. Consume free supplies, earned stock, then carried
  // inventory. Only the latter two affect the persistent balance.
  function addLoot(run, name, qty) {
    if (!name || !Number.isSafeInteger(qty) || !qty) return false;
    var have = Object.hasOwn(run.bag,name) ? run.bag[name] : 0;
    if (have + qty < 0) return false;
    var delta = run.realDelta || run.lootDelta || {};
    run.realDelta = run.lootDelta = delta;
    var free = Math.min(Math.max(0,-qty), (run.freeBag && run.freeBag[name]) || 0);
    if (free) changeQty(run.freeBag,name,-free);
    if (qty < 0 && Array.isArray(run.realBag)) {
      var remaining = have + qty;
      run.realBag.forEach(function (it) {
        if (it.name !== name) return;
        it.qty = Math.min(it.qty,remaining);
        remaining -= it.qty;
      });
    }
    changeQty(run.bag,name,qty);
    changeQty(delta,name,qty + free);
    return true;
  }

  var wildItems = {
    '回复喷雾': { hp:35, fatigue:10 },
    '高效回复喷雾': { hp:65, fatigue:20 },
    '随身干粮': { hp:15, fatigue:15, bond:1 },
    '状态清解剂': { hp:0, fatigue:15, cure:true }
  };
  function recordProgress(run, member, fields) {
    var row = { sourceIndex:run.team.indexOf(member), nick:member.nick };
    fields.forEach(function (key) { row[key] = member[key]; });
    run.expGains.push(row);
  }
  function useWildItem(run, itemName, teamId) {
    if (run.over) return { ok:false, reason:'本次探险已结束' };
    if (run.pendingEncounter && run.pendingEncounter.kind === 'battle') return { ok:false, reason:'遭遇战尚未结束，请在战斗中使用道具' };
    var member = run.team.find(function (m) { return m.id === teamId; });
    var effect = wildItems[itemName];
    if (!member || !Object.hasOwn(wildItems,itemName) || !(run.bag[itemName] > 0)) return { ok:false };
    var healed = Math.min(100 - member.hp, effect.hp);
    var fatigueDrop = Math.min(member.fatigue, effect.fatigue);
    var cure = effect.cure && member.injury === '轻伤';
    if (!healed && !fatigueDrop && !cure) return { ok:false };
    if (!addLoot(run,itemName,-1)) return { ok:false };
    member.hp += healed;
    member.fatigue -= fatigueDrop;
    if (cure) { member.injury = '无'; recordProgress(run,member,['injury']); }
    if (effect.bond) {
      member.bond = clamp(member.bond + effect.bond,0,100);
      recordProgress(run,member,['bond']);
    }
    var note = member.nick + ' · ' + itemName;
    run.highlights.push(note);
    return { ok:true, member:member, healed:healed, fatigueDrop:fatigueDrop, note:note };
  }

  function isCleared(run, nodeId) {
    return !!(nodeId && Array.isArray(run.cleared) && run.cleared.indexOf(nodeId) >= 0);
  }

  function resolveGather(run, nodeId) {
    if (run.over) return { ok: false, qty: 0, items: [], note: '本次探险已结束' };
    if (isCleared(run, nodeId)) return { ok: false, duplicate: true, qty: 0, items: [], note: '此处已采集过' };
    var lead = run.team.find(function (m) { return m.id === run.leadId; });
    var mult = (lead && lead.passiveCode === 'gather' ? 2 : 1) * (run.mutator.id === 'rain' && run.rainy ? 2 : 1);
    var bonus = run.mutator.id === 'greed' ? 1 : 0;
    var qty = mult + bonus;
    var a = run.specialties[0], b = run.specialties[1];
    addLoot(run, a, qty);
    addLoot(run, b, qty);
    run.highlights.push('在野外采集到' + a + '与' + b + '各×' + qty);
    var note = markCleared(run, nodeId);
    return { ok: true, qty: qty, items: [a, b], note: note };
  }

  function resolveEvent(run, nodeId, choice) {
    if (run.over) return { ok: false, qty: 0, items: [], note: '本次探险已结束' };
    if (isCleared(run, nodeId)) return { ok: false, duplicate: true, qty: 0, items: [], note: '此事件已处理过' };
    var node = byId(run,nodeId);
    if (choice === 'box') choice = 'supply';
    if (!node || (node.eventChoices && !node.eventChoices.some(function (c) { return c.key === choice; }))) return { ok:false };
    var a = run.specialties[0], b = run.specialties[1];
    var bonus = run.mutator.id === 'greed' ? 1 : 0;
    switch (choice) {
      case 'lamp':
      case 'charm': {
        var relic = choice === 'lamp' ? '荧光驱虫灯' : '星纹风铃';
        if (!run.relics.includes(relic)) run.relics.push(relic);
        run.highlights.push(choice === 'lamp' ? '拾得生态藏品「荧光驱虫灯」' : '拾得「星纹风铃」');
        break;
      }
      case 'supply':
        addLoot(run,a,1 + bonus);
        addLoot(run,b,1 + bonus);
        addLoot(run,'回复喷雾',1);
        break;
      case 'pick':
        addLoot(run,'随身干粮',2);
        addLoot(run,a,1 + bonus);
        break;
      case 'bait_craft': addLoot(run,'夜光甜果饵',1 + bonus); break;
      case 'spray': addLoot(run,'回复喷雾',2 + bonus); break;
      case 'drink':
        run.team.forEach(function (m) {
          m.hp = Math.min(100,m.hp + 20);
          m.fatigue = Math.max(0,m.fatigue - 15);
        });
        break;
      case 'bottle':
        addLoot(run,'回复喷雾',1);
        addLoot(run,a,1 + bonus);
        break;
      default: return { ok:false };
    }
    return { ok: true, note: markCleared(run, nodeId) };
  }

  function resolveMerchant(run, nodeId, trade) {
    if (run.over) return { ok: false, qty: 0, items: [], note: '本次探险已结束' };
    if (isCleared(run, nodeId)) return { ok: false, duplicate: true, qty: 0, items: [], note: '已与货郎交易过' };
    var node = byId(run,nodeId);
    if (!node) return { ok:false };
    if (trade !== false) {
      var offers = node.shopOffers || shopPool(run.specialties);
      var offer = trade === true ? shopPool(run.specialties)[0] :
        (Number.isInteger(trade) && trade >= 0 && trade < 2 && offers[trade]);
      if (!offer || !addLoot(run,offer.costItem,-offer.costQty)) return { ok:false };
      if (offer.giveRelic) {
        if (!run.relics.includes(offer.giveRelic)) run.relics.push(offer.giveRelic);
      } else addLoot(run,offer.giveItem,offer.giveQty);
      if (offer.giveItem === '夜光甜果饵') run.highlights.push('向游走货郎换得「夜光甜果饵」');
    }
    return { ok: true, note: markCleared(run, nodeId) };
  }

  function resolveCamp(run, nodeId, mode) {
    if (run.over) return { ok: false, qty: 0, items: [], note: '本次探险已结束' };
    if (isCleared(run, nodeId)) return { ok: false, duplicate: true, qty: 0, items: [], note: '此营地已休整过' };
    if (mode == null || mode === 'rest') {
      run.team.forEach(function (m) {
        m.hp = clamp(m.hp + 30, 1, 100);
        m.fatigue = clamp(m.fatigue - 12, 0, 100);
      });
      run.ap += 2;
      run.highlights.push('在背风营地休整全队并重整补给');
    } else if (mode === 'train') {
      run.team.forEach(function (m) {
        m.growth = clamp((Number(m.growth) || 0) + 2,0,100);
        if (m.id === run.leadId) m.bond = Math.min(100,m.bond + 3);
        recordProgress(run,m,m.id === run.leadId ? ['growth','bond'] : ['growth']);
      });
      run.ap++;
    } else if (mode === 'scout') {
      run.nodes.filter(function (n) { return !n.revealed; }).slice(0,3).forEach(function (n) { n.revealed = true; });
      run.ap += 2;
    } else return { ok:false };
    return { ok: true, note: markCleared(run, nodeId) };
  }

  function craftBait(run) {
    if (run.over) return { ok: false, reason: '本次探险已结束' };
    if (!canCraftBait(run)) return { ok: false };
    addLoot(run, run.specialties[0], -1);
    addLoot(run, run.specialties[1], -1);
    addLoot(run, '夜光甜果饵', 1);
    run.highlights.push('野外现场调配出「夜光甜果饵」');
    return { ok: true };
  }

  var STAGE_LV_RANGE = {
    '幼年期': [2, 8],
    '幼年期Ⅰ': [2, 4], '幼年期Ⅱ': [5, 8], '成长期': [10, 16],
    '成熟期': [22, 30], '完全体': [40, 52], '究极体': [65, 78]
  };
  var TYPE_MOVES = {
    '水': [['水枪', '水', '轻'], ['潮汐冲击', '水', '中'], ['浪涌拍击', '水', '重'], ['凝露回稳', '水', '状态']],
    '火': [['火星弹', '火', '轻'], ['炽焰咬', '火', '中'], ['爆燃冲撞', '火', '重'], ['昂扬吐息', '火', '状态']],
    '草': [['飞叶斩', '草', '轻'], ['藤鞭绞缠', '草', '中'], ['木灵压境', '草', '重'], ['光合蓄势', '草', '状态']],
    '电': [['电光扑', '电', '轻'], ['弧电爪', '电', '中'], ['雷霆俯冲', '电', '重'], ['蓄电待发', '电', '状态']],
    '冰': [['霜刃', '冰', '轻'], ['冻雾吐息', '冰', '中'], ['冰柱坠击', '冰', '重'], ['寒甲护体', '冰', '防守']],
    '飞行': [['翼击', '飞行', '轻'], ['疾风俯冲', '飞行', '中'], ['旋风骤袭', '飞行', '重'], ['振翅拉升', '飞行', '状态']],
    '岩石': [['碎石掷', '岩石', '轻'], ['岩甲顶撞', '岩石', '中'], ['塌山重击', '岩石', '重'], ['盘石固守', '岩石', '防守']],
    '地面': [['扬沙扑', '地面', '轻'], ['地裂猛撞', '地面', '中'], ['震地踏击', '地面', '重'], ['伏地蓄力', '地面', '状态']],
    '幽灵': [['影爪', '幽灵', '轻'], ['幽风惊扰', '幽灵', '中'], ['暗影穿透', '幽灵', '重'], ['隐雾潜形', '幽灵', '状态']],
    '恶': [['暗咬', '恶', '轻'], ['狡袭绊击', '恶', '中'], ['夜煞重扑', '恶', '重'], ['威压低吼', '恶', '状态']],
    '钢': [['铁爪', '钢', '轻'], ['钢翼横斩', '钢', '中'], ['重锤冲锋', '钢', '重'], ['铁壁收势', '钢', '防守']],
    '格斗': [['寸劲拍', '格斗', '轻'], ['回旋踢', '格斗', '中'], ['裂空崩拳', '格斗', '重'], ['架势聚气', '格斗', '防守']],
    '毒': [['毒刺', '毒', '轻'], ['酸液喷溅', '毒', '中'], ['剧毒扑咬', '毒', '重'], ['毒雾盘旋', '毒', '状态']],
    '虫': [['丝缠', '虫', '轻'], ['疾螯切', '虫', '中'], ['群翅撞击', '虫', '重'], ['结壳护身', '虫', '防守']],
    '超能力': [['念波弹', '超能力', '轻'], ['精神震荡', '超能力', '中'], ['念力压顶', '超能力', '重'], ['澄明定神', '超能力', '状态']],
    '妖精': [['微光粉', '妖精', '轻'], ['星纱拂击', '妖精', '中'], ['月华冲击', '妖精', '重'], ['轻灵闪耀', '妖精', '状态']],
    '龙': [['龙尾扫', '龙', '轻'], ['逆鳞爪', '龙', '中'], ['破云俯冲', '龙', '重'], ['龙吟震慑', '龙', '状态']],
    '机械': [['齿轮弹', '机械', '轻'], ['液压冲拳', '机械', '中'], ['过载撞锤', '机械', '重'], ['校准护板', '机械', '防守']],
    '侵蚀': [['锈蚀喷雾', '侵蚀', '轻'], ['蚀骨爪', '侵蚀', '中'], ['腐潮重压', '侵蚀', '重'], ['浊雾侵染', '侵蚀', '状态']],
    '噬血': [['吸血扑', '噬血', '轻'], ['猩红利牙', '噬血', '中'], ['嗜血狂袭', '噬血', '重'], ['饮血凝神', '噬血', '状态']],
    '一般': [['撞击', '一般', '轻'], ['猛扑', '一般', '中'], ['舍身冲撞', '一般', '重'], ['警惕蓄势', '一般', '状态']]
  };

  // 「幼年期二」「究极」「完全体·中期」都归到标准写法
  function stageKey(stage) {
    var s = String(stage || '');
    if (/幼/.test(s)) return /Ⅱ|II|二|2/.test(s) ? '幼年期Ⅱ' : /Ⅰ|I|一|1/.test(s) ? '幼年期Ⅰ' : '幼年期';
    return /究极|神话/.test(s) ? '究极体' : /完全/.test(s) ? '完全体' : /成熟/.test(s) ? '成熟期' : '成长期';
  }
  function tierCap(stage) { return { 成长期: 1, 成熟期: 2, 完全体: 3, 究极体: 3 }[stageKey(stage)] || 0; }

  function wildLvFor(m, isBoss, seedHint) {
    var lv = m && m.lv != null ? Number((String(m.lv).match(/\d+(?:\.\d+)?/) || [])[0]) : NaN;
    if (Number.isFinite(lv) && lv > 0) return Math.round(lv);
    var range = STAGE_LV_RANGE[stageKey(m && m.stage)] || [10, 16];
    var span = Math.max(1, range[1] - range[0] + 1);
    var offset = Math.abs(Math.floor(Number(seedHint) || 0)) % span;
    return clamp(range[0] + offset + (isBoss ? 4 : 0), 1, 100);
  }

  // 招式按阶段封顶：幼年期只有轻、状态、防守，成长期到中，成熟期到重
  function wildMovesFor(m, isBoss) {
    var cap = tierCap(m && m.stage), order = ['轻', '中', '重', '绝'];
    if (m && Array.isArray(m.moves) && m.moves.length) return m.moves.slice(0, 4).map(function (x) {
      var low = function (t) { t = String(t).replace('绝技', '绝'); return order.indexOf(t) > cap ? order[cap] : t; };
      if (x && typeof x === 'object') return x['档'] == null ? x : Object.assign({}, x, { '档': low(x['档']) });
      return String(x).replace(/([·・]\s*)(绝技|轻|中|重|绝)(?=\s*[）)]\s*$)/, function (_, dot, t) { return dot + low(t); });
    });
    var t0 = (m && Array.isArray(m.types) && m.types[0]) || '一般';
    var t1 = (m && Array.isArray(m.types) && m.types[1]) || t0;
    var p0 = TYPE_MOVES[t0] || TYPE_MOVES['一般'];
    var p1 = TYPE_MOVES[t1] || p0;
    var picks = cap < 1 ? (p1 === p0 ? [p0[0], p0[3]] : [p0[0], p1[0], p0[3]])
      : isBoss ? [p0[0], p0[1], p1[Math.min(2, cap)], p0[3]] : [p0[0], p0[1], p1[3]];
    return picks.filter(function (x, i) { return picks.findIndex(function (y) { return y[0] === x[0]; }) === i; })
      .map(function (x) { return { '名': x[0], '属性': x[1], '档': x[2] }; });
  }

  // 把肉鸽节点转成 UI-1 真对战台可消费的标准 [对战建立] JSON
  function buildBattleSetup(run, node) {
    var m = node.mon || DEFAULT_WILD[0];
    var isBoss = node.type === 'boss';
    var lv = wildLvFor(m, isBoss, (run.seed || 0) + (node.r || 0) * 7 + (node.c || 0) * 13);
    var catalog = root.P12BattleCatalog;
    if (!catalog && typeof require === 'function' && typeof module === 'object') catalog = require('../battle/catalog-runtime.js');
    var baseMoves = catalog ? catalog.generateMovesFor(m.types, m.stage, isBoss, m.species) : wildMovesFor(m, isBoss);
    var rain = run.mutator && run.mutator.id === 'rain' && run.rainy;
    var greed = run.mutator && run.mutator.id === 'greed' && bagTotal(run) >= 7;
    return {
      '名称': run.zone + ' · ' + (isBoss ? '霸主遭遇战' : '野外遭遇战'),
      '场合': '野外',
      '野生': true,
      BOSS: isBoss, isBoss: isBoss, '天气': rain ? '雨天' : '晴朗', '难度': run.difficulty,

      wildModifiers: { rainFoeBoost: rain ? 1.25 : 1, greedAlertBoost: greed ? 1.15 : 1,
        leadGuardMult: run.team.some(function (b) { return b.id === run.leadId && b.passiveCode === 'guard'; }) ? 0.75 : 1 },
      '性质': '野外',
      '场地': { '名': run.zone, '地形': run.terrain, '标签': m.types.slice(0, 1), '可借': ['湿滑地面', '高大草丛'] },
      '对方': [{
        BOSS: isBoss, isBoss: isBoss,
        '驯兽师': '野生',
        '昵称': isBoss ? (m.species + '（霸主）') : m.species,
        '物种': m.species,
        '阶段': m.stage,
        '属性': m.types,
        'Lv': lv,
        '体力': isBoss ? 100 : 85,
        '招式': baseMoves,
        '打法': isBoss ? '抢攻' : '稳守'
      }],
      '规则': { '换兽': true, '道具': true, '对方只数': 1 }
    };
  }

  function partnerRecord(b) {
    var nick = b.昵称 || b.异兽 || b.物种;
    return Object.assign({ 阶段:'成长期', Lv:1, 成长:0, 羁绊:20, 来源:b.方式, 方式:b.来源 }, b, {
      昵称:nick, 异兽:b.异兽 || nick,
      属性:Array.isArray(b.属性) ? b.属性.slice() : normTypes(b.属性),
      招式:Array.isArray(b.招式) ? b.招式.map(function (m) {
        return m && typeof m === 'object' ? Object.assign({},m) : m;
      }) : []
    });
  }

  function bondedRecords(run) {
    var records = Array.isArray(run.bonded) ? run.bonded : [];
    run.bonded = records.map(function (b) {
      return typeof b === 'string' ? { '物种': b, '异兽': b } : b;
    });
    // Older callers use includes(species); keep that lookup without serializing duplicate rows.
    Object.defineProperty(run.bonded, 'includes', { value: function (value, from) {
      if (typeof value !== 'string') return Array.prototype.includes.call(this, value, from);
      return this.map(function (b) { return b.物种; }).includes(value, from);
    } });
    return run.bonded;
  }


  // 收起还没打完的遭遇战就撤离时，已经受的伤照算。状态取自最后一次存下的战局
  function pausedLoss(run) {
    var pe = run && run.pendingEncounter, st = pe && pe.kind === 'battle' && pe.battleState;
    if (!st || !Array.isArray(st.meTeam)) return null;
    var out = { species: (st.foe && (st.foe.species || st.foe.nick)) || (byId(run, pe.nodeId) || {}).title || '野生异兽', tamerHurt: st.tamerHurt || '无', rows: [] };
    st.meTeam.forEach(function (b, i) {
      if (!b || b.entered === false) return;
      var hp = clamp(Math.round(Number(b.hp) || 0), 0, 100), level = ['无', '轻伤', '重伤', '濒死'];
      var hurt = hp < 30 ? '重伤' : hp < 70 ? '轻伤' : '无';
      if (hurt === '重伤' && st.diffCfg && st.diffCfg.severeInjuryDownstep) hurt = '轻伤';
      if (level.indexOf(b.injury) > level.indexOf(hurt)) hurt = b.injury;
      out.rows.push({ index: Number.isInteger(b.sourceIndex) ? b.sourceIndex : i, hp: hp, fatigue: clamp(Math.round(Number(b.fatigue) || 0), 0, 100), injury: hurt });
    });
    return out;
  }
  // 界面和结算共用：把没打完那场的伤叠到队伍上看，不改动探险本身
  function currentTeam(run) {
    var loss = pausedLoss(run);
    return run.team.map(function (m, i) {
      var hit = loss && loss.rows.find(function (r) { return r.index === i; });
      return hit ? Object.assign({}, m, { hp: hit.hp, fatigue: hit.fatigue, injury: hit.injury, inFight: true }) : m;
    });
  }

  // Snapshot items are cumulative. Only charge the unseen suffix, even across reloads.
  function recordBattleItems(run, nodeId, items) {
    var result = { ok: false, deducted: [], missing: [] };
    if (run.over || !byId(run, nodeId) || !Array.isArray(items)) return result;
    var paid = (run.battleSpent && run.battleSpent[nodeId]) || [];
    if (paid.some(function (name, i) { return items[i] !== name; })) return result;
    var due = items.slice(paid.length), counts = new Map();
    for (var name of due) {
      var n = (counts.get(name) || 0) + 1;
      if (!Number.isSafeInteger(run.bag[name]) || run.bag[name] < n) result.missing.push(name);
      counts.set(name, n);
    }
    if (result.missing.length) return result;
    counts.forEach(function (count, item) { addLoot(run, item, -count); });
    if (!run.battleSpent) run.battleSpent = {};
    run.battleSpent[nodeId] = items.slice();
    return { ok: true, deducted: due, missing: [] };
  }

  function applyBattleResult(run, nodeId, result) {
    var n = byId(run, nodeId);
    if (!n || run.over) return { ok: false, reason: '本次探险已结束' };
    if (isCleared(run, nodeId)) return { ok: false, duplicate: true, reason: '此节点战果已结算' };
    if (!result) return { ok: false };
    var items = result.usedItems || (run.battleSpent && run.battleSpent[nodeId]) || [];
    if ((result.captured && (!Array.isArray(items) || !items.some(function (name) {
      return /球/.test(name) && !/夺契|长眠/.test(name) && (!result.captured.球 || result.captured.球 === name);
    }))) || !recordBattleItems(run, nodeId, items).ok) {
      return { ok: false, reason: '所需道具或契约球库存不足，已取消本次关联发放' };
    }
    markCleared(run, nodeId);
    bondedRecords(run);
    if (result.tamerHurt && result.tamerHurt !== '无') run.tamerHurt = result.tamerHurt;
    if (result && Array.isArray(result.teamHp)) {
      result.teamHp.forEach(function (h, i) {
        if (run.team[i] && h != null && Number.isFinite(+h)) run.team[i].hp = clamp(+h, 0, 100);
      });
    }
    if (result && Array.isArray(result.teamFatigue)) {
      result.teamFatigue.forEach(function (f, i) {
        if (run.team[i] && Number.isFinite(Number(f))) run.team[i].fatigue = clamp(Number(f), 0, 100);
      });
    }

    // 汇总真实对战产出的经验/成长/羁绊/捕获
    if (result && Array.isArray(result.teamProgress) && result.teamProgress.length) {
      run.expGains = Array.isArray(run.expGains) ? run.expGains : [];
      result.teamProgress.forEach(function (p, i) {
        if (!p) return;
        var index = p.sourceIndex ?? p.index ?? p['队伍位置'];
        var member = index != null ? run.team[index] :
          (p.nick && run.team.find(function (b) { return b.nick === p.nick; })) || run.team[i];
        if (!member) return;
        run.expGains.push(Object.assign({}, p));
        ['level','exp','growth','bond'].forEach(function (k) {
          if (p[k] != null && Number.isFinite(+p[k])) member[k] = clamp(Math.floor(+p[k]), k === 'level' ? 1 : 0, k === 'exp' ? Number.MAX_SAFE_INTEGER : 100);
        });
        if (p.injury != null) member.injury = String(p.injury);
      });
    }
    if (result && result.captured && result.captured['物种']) {
      var captured = Object.assign({ 来源:'契约球', 方式:'投球', 结契编号:run.runId + ':' + nodeId }, result.captured);
      run.bonded.push(partnerRecord(captured));
      run.highlights.push('在对战中用契约球收服了「' + result.captured['物种'] + '」');
    }
    var won = result && (result.result === '胜' || result.won);
    if (won) {
      var loot = n.loot || run.specialties[2] || '野生素材';
      addLoot(run, loot, 1);
      run.highlights.push('在野外击退了「' + (n.mon ? n.mon.species : n.title) + '」');
    }
    return { ok: true, won: !!won, loot: n.loot || run.specialties[2] || '野生素材', captured: !!(result && result.captured) };
  }

  // 双轨安抚结契引擎（既可在肉鸽内调用，也可由正文 [安抚建立] 独立启动）
  function createTame(spec, run) {
    var m = normSpecies(spec);
    var fromBattle = !!(spec && (spec.fromBattle || spec.status === '打服' || spec.状态 === '打服' || spec['来源'] === '打服'));
    var trait = fromBattle ? '打服敬畏' : (TRAIT_MODS[m.trait] ? m.trait : '警惕胆小');
    var hasLamp = run && run.relics && run.relics.indexOf('荧光驱虫灯') >= 0;
    var tracked = run && run.bossTracked && spec && spec.isBoss;
    var charm = run && run.relics && run.relics.includes('星纹风铃');
    var trust = clamp((fromBattle ? 55 : 22) + (tracked ? 25 : 0) + (charm ? 8 : 0), 0, 95);
    var alert = clamp((fromBattle ? 30 : 24) - (hasLamp ? 15 : 0) - (tracked ? 20 : 0), 5, 90);
    var diff = String((spec && (spec.difficulty || spec.难度)) || (run && run.difficulty) || '标准');
    var axis = diff.match(/战斗[:：]\s*(宽松|标准|严酷)/);
    if (axis) diff = axis[1];
    return {
      maxRounds: diff === '宽松' ? 8 : diff === '严酷' ? 5 : 6,
      tameId: newTameId(), lv: wildLvFor(m, spec && spec.isBoss, run && run.seed),
      moves: wildMovesFor(m, spec && spec.isBoss), lastAct: null, repeatCount: 0,
      species: m.species,
      stage: m.stage,
      types: m.types,
      trait: trait,
      fromBattle: fromBattle, isBoss: !!(spec && spec.isBoss), recentActs: [],
      status: m.status,
      trust: trust,
      alert: alert,
      round: 1,
      over: false,
      outcome: null,
      usedItems: [],
      log: [],
      mood: fromBattle
        ? '它甩了甩身上的水珠，带着被打服后的敬畏打量你伸出的手。'
        : m.habit
    };
  }

  function newTameId() {
    return Date.now().toString(36) + '-' + (++runSerial).toString(36);
  }

  function previewTameAction(tame, act, run) {
    var count = act === tame.lastAct ? tame.repeatCount + 1 : 1;
    var item = act === 'food' ? '随身干粮' : act === 'bait' ? '夜光甜果饵' : null;
    var out = { allowed:false, reason:null, trustDelta:0, alertDelta:0,
      repeats:count, decayed:false, costItem:item };
    if (tame.over || (run && run.over)) return out;
    if (item && !(run && run.bag && run.bag[item] > 0)) {
      out.reason = act === 'food' ? '干粮不足' : '缺少夜光甜果饵';
      return out;
    }
    var mod = TRAIT_MODS[tame.trait] || TRAIT_MODS['警惕胆小'];
    var lead = run && run.team && run.team.find(function (x) { return x.id === run.leadId; });
    var trust = 0, alert = 0;
    if (act === 'bond') {
      if (tame.trust < 70) { out.reason = '信任未满 70%'; return out; }
      if (tame.trust < 85 && tame.trust - tame.alert * 0.35 < 55) alert = 22;
    } else {
      if (!Array.isArray(mod[act])) return out;
      trust = mod[act][0];
      alert = mod[act][1];
      if (act === 'calm' && lead && lead.passiveCode === 'calm') trust += 6;
      if (act === 'partner' && lead && lead.types.some(function (t) { return tame.types.includes(t); })) trust += 10;
      if (act === 'food' && run.mutator && run.mutator.id === 'rain' && run.rainy) trust += 6;
      if (!item) {
        var healthy = act === 'care' && !/受伤|轻伤|重伤|濒死|负伤/.test(tame.status);
        var recent = tame.recentActs || [];
        var repeats = recent.filter(function (x) { return x === act; }).length;
        var factor = repeats >= 2 ? 0.15 : repeats ? 0.5 : 1;
        out.decayed = factor < 1;
        if (alert > 0) trust = Math.min(trust, 3);
        trust = Math.round(trust * factor * (healthy ? 0.6 : 1));
        alert = alert > 0 ? alert + repeats * 5 : repeats >= 2 ? 12 : healthy ? 4 : Math.round(alert * factor);
        if (tame.isBoss && !tame.fromBattle && !tame.usedItems.length) {
          trust = Math.min(trust, Math.max(0, 69 - tame.trust));
        }
      }
    }
    out.allowed = true;
    out.trustDelta = clamp(tame.trust + trust,0,100) - tame.trust;
    out.alertDelta = clamp(tame.alert + alert,0,100) - tame.alert;
    return out;
  }

  function stepTame(tame, act, run) {
    var plan = previewTameAction(tame,act,run);
    if (!plan.allowed) return { ok:false, reason:plan.reason };
    var mod = TRAIT_MODS[tame.trait] || TRAIT_MODS['警惕胆小'];
    var lead = run && run.team && run.team.find(function (x) { return x.id === run.leadId; });
    if (plan.costItem) {
      if (!addLoot(run,plan.costItem,-1)) return { ok:false };
      tame.usedItems.push(plan.costItem);
    }
    var success = tame.trust >= 85 || tame.trust - tame.alert * 0.35 >= 55;
    tame.trust += plan.trustDelta;
    tame.alert += plan.alertDelta;
    if (act === 'bond') {
      if (success) {
        tame.over = true;
        tame.outcome = tame.fromBattle ? '打服结契' : '自愿结契';
        tame.mood = '它往前走了一步，把额头抵在你的掌心。契约成立。';
        tame.log.push('伸手结契，它答应了');
        // 按每次结契的编号去重：同一种异兽可以结契多只，同一次结契只记一只
        if (!tame.tameId) tame.tameId = newTameId();
        if (run && !bondedRecords(run).some(function (b) { return b.结契编号 === tame.tameId; })) {
          run.bonded.push(partnerRecord({ 结契编号:tame.tameId, 物种:tame.species, 阶段:tame.stage, 属性:tame.types,
            Lv:tame.lv, 招式:tame.moves, 来源:tame.outcome, 方式:tame.outcome }));
          run.highlights.push('通过' + tame.outcome + '与「' + tame.species + '」结契');
        }
        return { ok: true, bonded: true, outcome: tame.outcome };
      } else {

        tame.mood = '时机尚早，它受惊后退半步，戒备更重。';
        tame.log.push('伸手太早，被它躲开');
      }
    } else if (act === 'calm') {

      tame.mood = '你放慢呼吸蹲低身子，它紧绷的脊背明显放松了些许。';
      tame.log.push('蹲低身子，放轻声音');
    } else if (act === 'partner') {
      var sameType = lead && lead.types.some(function (t) { return tame.types.indexOf(t) >= 0; });

      tame.mood = (lead ? lead.nick : '搭档') + '上前轻声低鸣示好，' + tame.species + (sameType ? '感应到同系气息，好奇地凑近了！' : '歪着头观察起来。');
      tame.log.push('派' + (lead ? lead.nick : '搭档') + '上前搭话');
    } else if (act === 'food') {

      tame.mood = '它嗅了嗅抛过去的干粮，三口两口吃下，尾巴轻轻摇了起来。';
      tame.log.push('喂了随身干粮');
    } else if (act === 'bait') {

      tame.mood = '夜光甜果饵的甜香散开，它放下防备，小跑着凑到你的掌心边。';
      tame.log.push('喂了夜光甜果饵');
    } else if (act === 'care') {

      tame.mood = '你轻柔地递出草药安抚照料，它眼神柔和了下来。';
      tame.log.push('替它处理伤口');
    } else return { ok: false };

    tame.recentActs = (tame.recentActs || []).concat(act).slice(-4);
    tame.lastAct = act;
    tame.repeatCount = plan.repeats;
    tame.round++;
    if (tame.round > (tame.maxRounds || 6)) {
      tame.over = true;
      tame.mood = tame.outcome = '失去耐心离开';
      return { ok: true, ended: true, outcome: tame.outcome };
    }
    if (tame.alert >= 100) {
      tame.over = true;
      tame.outcome = mod.runaway ? '受惊逃脱' : '激怒转战';
      tame.mood = mod.runaway ? '它再也忍不住，短促地叫了一声，钻进深处不见了。' : '它彻底被激怒，低吼着扑了上来！';
      return { ok: true, ended: true, outcome: tame.outcome };
    }
    return { ok: true, ended: false };
  }

  function buildWildSummary(run) {
    if (!run.runId) run.runId = ['legacy', run.zone || 'wild', run.seed || 0].join('-');
    var payload = {
      '结算ID': 'wild-' + run.runId,
      '区域': run.zone,
      '地形': run.terrain,
      '本局玩法': run.mutator.name,
      '剩余行动力': run.ap,
      '已探格数': run.visited.length,
      '评价': (run.mutator.id === 'greed' && bagTotal(run) >= 7) ? '满载而归' : (run.bonded.length ? '满心羁绊' : '顺利勘测'),
      '新结契': bondedRecords(run).map(partnerRecord),
      '新结契物种': run.bonded.map(function (b) { return b.物种; }),
      '背包变动': Object.assign({}, run.realDelta || run.lootDelta || {}),
      '战斗成长': Array.isArray(run.expGains) ? run.expGains.slice() : [],
      '生态藏品': run.relics.slice(),
      '队伍残余': currentTeam(run).map(function (m) {
        var row = { '昵称': m.nick, '体力': m.hp, '疲劳': m.fatigue };
        if (m.inFight) row['伤势'] = m.injury;
        return row;
      }),
      '高光': run.highlights.slice(-3)
    };
    var loss = pausedLoss(run);
    if (loss) payload['中途撤离'] = '与「' + loss.species + '」的交手没有打完就撤离，伤势按撤离时计算';
    var hurt = loss && loss.tamerHurt !== '无' ? loss.tamerHurt : run.tamerHurt;
    if (hurt && hurt !== '无') payload['驯兽师挂彩'] = hurt;
    return { payload: payload, capsule: '[野外结算]' + JSON.stringify(payload) + '[/野外结算]' };
  }

  function buildTameSummary(tame) {
    if (!tame.tameId) tame.tameId = newTameId();
    var payload = {
      '结算ID': 'tame-' + tame.tameId, '结契编号': tame.tameId, Lv:tame.lv, '招式':tame.moves || [],
      '物种': tame.species,
      '阶段': tame.stage,
      '属性': tame.types,
      '结果': tame.outcome || '主动放弃',
      '最终信任': tame.trust,
      '最终警戒': tame.alert,
      '消耗物品': tame.usedItems.slice(),
      '关键经过': tame.log.slice(-3)
    };
    return { payload: payload, capsule: '[安抚结算]' + JSON.stringify(payload) + '[/安抚结算]' };
  }

  var api = {
    COL_X: COL_X,
    ROW_Y: ROW_Y,
    MUTATORS: MUTATORS,
    createRun: createRun,
    previewRoute: previewRoute,
    computeReachableMap: computeReachableMap,
    normTeam: normTeam,
    normSpecies: normSpecies,
    setLead: setLead,
    moveTo: moveTo,
    markCleared: markCleared,
    resolveGather: resolveGather,
    resolveEvent: resolveEvent,
    resolveMerchant: resolveMerchant,
    resolveCamp: resolveCamp,
    useWildItem: useWildItem,
    craftBait: craftBait,
    canCraftBait: canCraftBait,
    bagTotal: bagTotal,
    byId: byId,
    neighbors: neighbors,
    buildBattleSetup: buildBattleSetup,
    previewTameAction: previewTameAction,
    recordBattleItems: recordBattleItems, currentTeam: currentTeam, pausedLoss: pausedLoss, wildMovesFor: wildMovesFor,
    applyBattleResult: applyBattleResult,
    createTame: createTame,
    stepTame: stepTame,
    buildWildSummary: buildWildSummary,
    buildTameSummary: buildTameSummary
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.P12WildEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);

;
// hook/wild/view.js — 野外：出发前的一页、可缩放的路线图、事件和营地、安抚结契。
// 安抚就是一道正在合拢的光环：信任让光从你这边往前合，外圈的红线是警戒，红线合拢它就会跑掉或者扑上来。
(function (root) {
  'use strict';

  var DEFAULT_CDN_BASE = 'https://fastly.jsdelivr.net/gh/qq1049323397/world-tamer-assets@main/v1';

  // 还没走到的地方；节点图标打不开时也用它
  var UNKNOWN_SVG_URI = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">' +
      '<defs>' +
        '<radialGradient id="g" cx="45%" cy="35%" r="65%">' +
          '<stop offset="0%" stop-color="#FFFFFF"/>' +
          '<stop offset="62%" stop-color="#E0F2FE"/>' +
          '<stop offset="100%" stop-color="#BAE6FD"/>' +
        '</radialGradient>' +
      '</defs>' +
      '<circle cx="48" cy="48" r="45" fill="url(#g)" stroke="#2FB5EC" stroke-width="2.5"/>' +
      '<circle cx="48" cy="48" r="35" fill="none" stroke="#1769C2" stroke-opacity="0.35" stroke-width="1.5" stroke-dasharray="6 5"/>' +
      '<ellipse cx="48" cy="48" rx="39" ry="14" transform="rotate(-24 48 48)" fill="none" stroke="#D9B36C" stroke-opacity="0.82" stroke-width="1.5"/>' +
      '<text x="48" y="59" text-anchor="middle" font-family="Bahnschrift,Arial,sans-serif" font-weight="900" font-size="33" fill="#1769C2">?</text>' +
    '</svg>'
  );

  var VALID_WILD_ICONS = { battle: 1, boss: 1, camp: 1, event: 1, gather: 1, merchant: 1, tame: 1 };

  // 时段徽章和正文、手环用同一套
  var dayOf = function (slot) { var P = root.P12Pact; return P && P.dayIcon ? P.dayIcon(P.daypart('', slot)) : ''; };
  var TERRAIN_NAME = { arena: '室内', street: '城市街道', grass: '草地原野', forest: '森林', lake: '湖岸河边', beach: '海边沙滩', snow: '雪原', rock: '山岩峡谷',
    desert: '沙漠戈壁', volcano: '火山高温地', night: '夜晚空地', underground: '地下', ruins: '废墟工地', sky: '屋顶高处' };
  var KIND = { gather: '采集', tame: '偶遇', battle: '守卫', event: '发现', merchant: '货郎', camp: '营地', boss: '霸主' };
  var RULE_NOTE = '选择已点亮的地点前进，返回已探索地点不消耗行动力';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function playSfx(kind) {
    try {
      var A = root.P12BattleAudio;
      if (A && typeof A.playWildSfx === 'function') A.playWildSfx(kind);
      else if (A && typeof A.playSfx === 'function') A.playSfx(kind === 'bondOk' ? 'victory' : (kind === 'heal' ? 'heal' : 'ui'));
    } catch (e) {}
  }

  function ensureStyle() {
    var existing = document.getElementById('p12-wild-style');
    var css = root.P12_WILD_CSS || '';
    if (!css) return;
    if (existing) {
      if (existing.textContent !== css) existing.textContent = css;
      return;
    }
    var st = document.createElement('style');
    st.id = 'p12-wild-style';
    st.textContent = css;
    document.head.appendChild(st);
  }

  function resolveCloudBase() {
    return String(root.__P12_CLOUD_BASE__ || root.__P12_CLOUD_FALLBACK_BASE__ || DEFAULT_CDN_BASE).replace(/\/$/, '');
  }

  function assetUrl(rel, base) {
    var b = base || root.__P12_WILD_ASSETS__ || (resolveCloudBase() + '/assets-wild');
    return String(b).replace(/\/$/, '') + '/' + rel;
  }

  function lookupSpriteUrl(speciesOrNick) {
    var name = String(speciesOrNick || '').trim();
    if (!name) return '';
    try {
      var hk = root.__p12hook;
      if (hk && hk.sprites && typeof hk.sprites.get === 'function') {
        var hit = hk.sprites.get(name);
        if (typeof hit === 'string' && hit) return hit;
        if (hit && typeof hit === 'object' && (hit.full || hit.url || hit.head)) return String(hit.full || hit.url || hit.head);
      }
      var ca = root.P12CreatureArt;
      if (ca && typeof ca.resolve === 'function') {
        var res = ca.resolve(name);
        if (res && res.url) return String(res.url);
      }
    } catch (e) {}
    return '';
  }

  // ---------- 立绘：和对战共用一套取图，先找物种立绘，没有就按属性和阶段给剪影 ----------
  var artFn = null;
  function artChain(b, side) {
    var a = null;
    try { a = artFn ? artFn(b.species || b.nick, side || 'me', b) : null; } catch (e) {}
    if (a && Array.isArray(a.candidates) && a.candidates.length) return a.candidates.map(function (c) { return c.url || c; });
    var u = (a && a.url) || lookupSpriteUrl(b.species || b.nick);
    return u ? [u] : [];
  }
  function artImg(b, cls, side) {
    var list = artChain(b, side), letter = String(b.nick || b.species || '?').slice(0, 1);
    return list.length ? '<img class="' + cls + '" src="' + esc(list[0]) + '" data-w-chain="' + esc(JSON.stringify(list.slice(0, 6))) + '" data-w-letter="' + esc(letter) + '" alt="' + esc(b.nick || b.species || '') + '">' : '<span class="' + cls + ' is-letter">' + esc(letter) + '</span>';
  }
  function bindArt(scope) {
    scope.querySelectorAll('img[data-w-chain]').forEach(function (img) {
      if (img.__p12w) return; img.__p12w = 1;
      var list = JSON.parse(img.getAttribute('data-w-chain')), i = 0;
      img.addEventListener('error', function () {
        if (++i < list.length) { img.src = list[i]; return; }
        var t = img.ownerDocument.createElement('span'); t.className = img.className + ' is-letter'; t.textContent = img.getAttribute('data-w-letter'); img.replaceWith(t);
      });
    });
  }
  // 只改变了的地方：地图上的点、队伍、安抚画面都走这里
  function put(host, html) { var P = root.P12Pact; if (P && P.morph) P.morph(host, html); else host.innerHTML = html; }
  // 立绘按看得见的部分放大居中，脚踩在地上
  function fit(scope, sel) {
    var P = root.P12Pact; if (!P || !P.artBox) return;
    scope.querySelectorAll(sel).forEach(function (img) {
      var src = img.currentSrc || img.src; if (!src || img.__fit === src) return;
      P.artBox(src, function (b) { if (!img.isConnected || (img.currentSrc || img.src) !== src) return; img.__fit = src; var w = b.r - b.l, h = b.b - b.t, k = Math.max(0.8, Math.min(1.75, Math.min(0.97 / h, 1.16 / w)));
        img.style.transformOrigin = '50% 100%'; img.style.transform = 'translate(' + ((0.5 - (b.l + b.r) / 2) * k * 100).toFixed(1) + '%,' + ((1 - b.b) * k * 100).toFixed(1) + '%) scale(' + k.toFixed(3) + ')'; });
    });
  }
  function glyphs(types) {
    var P = root.P12Pact;
    return (types || ['一般']).map(function (t) { t = String(t).replace(/属性$/, ''); return '<span class="wt-type">' + (P ? '<i style="color:' + P.COLOR[P.typeOf(t)] + '">' + P.glyph(t) + '</i>' : '') + esc(t) + '</span>'; }).join('');
  }
  function sealSvg(b) { var P = root.P12Pact; return P ? P.seal({ types: b.types, bond: b.bond, icon: false }) : ''; }
  function tierName(b) { var P = root.P12Pact; return P ? P.tierName(b.bond) : ''; }
  function voiceLine(b) {
    var P = root.P12Pact; if (!P) return '';
    return P.line(b.nick, b.bond, b.injury && b.injury !== '无' ? 'restHurt' : (b.hp < 35 ? 'restLow' : 'rest'), 1);
  }

  // ---------- 安抚的画面：它站在那里，光环一点点往前合 ----------
  var bigWord = function (w) { return '<h3 class="tm-title">' + w + '</h3>'; };
  function tameScene(t, o) {
    var P = root.P12Pact, done = !!(t.over && /结契/.test(t.outcome || '')), C = P && P.closing ? P.closing({ trust: t.trust, alert: t.alert, done: done, lost: t.over && !done }) : { back: '', front: '' };
    var near = t.trust >= 70 || done, lost = t.over && !done, need = Math.max(0, 70 - t.trust), turn = /hero-(?:m07|f08)/i.test(o.man || '') ? ' is-turn' : '';
    if (P && P.fonts) P.fonts();
    return '<div class="tm-stage' + (done ? ' is-done' : '') + (lost ? (/激怒/.test(t.outcome || '') ? ' is-rage' : ' is-lost' + (/主动|结束/.test(t.outcome || '') ? '' : ' is-gone')) : '') + (t.alert >= 70 && !t.over ? ' is-tense' : '') + '" style="--tr:' + (done ? 1 : Math.min(100, t.trust) / 100).toFixed(2) + '">' +
      (o.bg ? '<img class="tm-bg" src="' + esc(o.bg) + '" alt="">' : '') + '<span class="tm-glow"></span>' +
      '<span class="tm-ring">' + C.back + '</span>' +
      (o.man && near && !lost ? '<span class="tm-man' + turn + '"><img src="' + esc(o.man) + '" alt=""></span>' : '') +
      '<figure class="tm-beast">' + artImg(t, 'wt-img', 'foe') + '</figure>' +
      '<span class="tm-ring is-front">' + C.front + '</span>' +
      '<header class="tm-head"><b>' + (done ? '结契' : '安抚') + '</b><span>' + esc(t.over ? (done ? '结契成功' : t.outcome || '已结束') : '剩余 ' + o.left + ' 次') + '</span></header>' +
      '<div class="tm-side"><div class="tm-plate"><b>' + esc(t.species) + '</b><p>' + glyphs(t.types) + '<span>' + esc([t.stage, t.lv ? 'Lv.' + t.lv : '', t.trait].filter(Boolean).join('　')) + '</span></p></div>' +
      (t.over ? '' : '<dl class="tm-nums"><div><dt>信任</dt><dd>' + t.trust + '</dd><i class="tm-bar"><u style="width:' + Math.min(100, t.trust) + '%"></u><b></b></i><small>' + (need ? '距可结契还需 ' + need : '已满足结契条件') + '</small></div><div class="is-red"><dt>警戒</dt><dd>' + t.alert + '</dd><i class="tm-bar"><u style="width:' + Math.min(100, t.alert) + '%"></u></i><small>达到 100 时' + (t.fromBattle || t.isBoss ? '发起攻击' : '离去') + '</small></div></dl>') + '</div>' +
      '<div class="tm-cap">' + (done ? bigWord('契约成立') : '') + '<p class="tm-mood">' + esc(t.mood) + '</p>' + (o.toast ? '<p class="tm-toast">' + esc(o.toast) + '</p>' : '') + '</div>' +
    '</div>';
  }
  // 做完一个动作：先看得见你做了什么，再看它怎么反应。信任涨了往你这边挪，警戒涨了往后缩；成了就走一遍契约仪式
  var EMO = { good: 'M12 20.500C6 16.500 3 13 3 9a4.700 4.700 0 0 1 9-2.200A4.700 4.700 0 0 1 21 9c0 4-3 7.500-9 11.500z', note: 'M9 18a3 2.400 0 1 1-2-2.300V5l11-2v11.500A3 2.400 0 1 1 16 12.200V6.500L9 7.800z', bad: 'M10.200 3h3.600l-.6 11.500h-2.400zM12 17a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400z' };
  function tameMove(scope, was, t, key, lead) {
    var st = scope.querySelector('.tm-stage'), b = st && st.querySelector('.tm-beast'), P = root.P12Pact;
    if (!b || !was || !b.animate) return;
    var ease = 'cubic-bezier(.16,1,.3,1)', W = st.offsetWidth, H = st.offsetHeight, add = function (html) { var d = document.createElement('div'); d.innerHTML = html; var e = d.firstElementChild; e.classList.add('tm-fx'); e.setAttribute('aria-hidden', 'true'); st.appendChild(e); setTimeout(function () { e.remove(); }, 1500); return e; };
    var R = st.getBoundingClientRect(), k = R.width / W || 1, r = b.getBoundingClientRect(), x = (r.left - R.left + r.width / 2) / k, y = (r.top - R.top) / k, bw = r.width / k, bh = r.height / k;
    if (t.over) {
      if (/结契/.test(t.outcome || '') && P && P.rite) {
        var ok = P.rite(st, { beast: '.tm-beast', man: '.tm-man img', color: '#4FE6D6' }), T = st.querySelector('.tm-title'), M = st.querySelector('.tm-mood');
        if (ok && T) T.animate([{ scale: '1.14', opacity: 0, letterSpacing: '.42em', transformOrigin: '0 50%' }, { scale: '1', opacity: 1, letterSpacing: '.08em', transformOrigin: '0 50%' }], { duration: 720, delay: P.FLASH + 90, easing: ease, fill: 'backwards' });
        if (ok && M) M.animate([{ opacity: 0, translate: '-24px 0' }, { opacity: 1, translate: '0 0' }], { duration: 320, delay: P.FLASH + 420, fill: 'backwards' });
        if (ok) setTimeout(function () { st.animate([{ translate: '0 0' }, { translate: '6px -4px' }, { translate: '-5px 3px' }, { translate: '3px 1px' }, { translate: '0 0' }], { duration: 260 }); }, P.FLASH + 150);
      } else for (var i = 0; i < 12; i++) { var a = i / 12 * 6.283; add('<i class="tm-shard" style="left:' + x + 'px;top:' + (y + bh * .7) + 'px"></i>').animate([{ transform: 'translate(' + Math.cos(a) * bw * .7 + 'px,' + Math.sin(a) * bw * .22 + 'px) rotate(0)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * bw * 1.25 + 'px,' + (Math.sin(a) * bw * .4 + H * .24) + 'px) rotate(240deg)', opacity: 0 }], { duration: 760, easing: 'cubic-bezier(.2,.6,.6,1)', fill: 'both' }); }
      return;
    }
    var bad = t.alert > was.alert + 4 || t.trust < was.trust, late = { food: 380, bait: 380, partner: 320, care: 200, calm: 160 }[key] || 0;
    if (key === 'food' || key === 'bait') {
      var f = add('<span class="tm-toss is-' + key + '"><svg viewBox="0 0 24 24">' + ACT_ICO[key] + '</svg></span>'), x0 = W * .1, y0 = H * .86;
      f.style.left = x0 + 'px'; f.style.top = y0 + 'px';
      f.animate([{ transform: 'translate(0,0) rotate(0)' }, { transform: 'translate(' + (x - x0) * .5 + 'px,' + (-H * .5) + 'px) rotate(240deg)', offset: .5, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: 'translate(' + (x - x0) + 'px,' + (y + bh * .55 - y0) + 'px) rotate(430deg) scale(.7)', opacity: 1, offset: .96 }, { transform: 'translate(' + (x - x0) + 'px,' + (y + bh * .55 - y0) + 'px) scale(.2)', opacity: 0 }], { duration: 430, easing: 'cubic-bezier(.2,.7,.5,1)', fill: 'both' });
    } else if (key === 'partner' && lead && lead.art) {
      var p = add('<img class="tm-mate" src="' + esc(lead.art) + '" alt="">');
      p.animate([{ transform: 'translateX(-70%)', opacity: 0 }, { transform: 'translateX(8%) translateY(0)', opacity: 1, offset: .24 }, { transform: 'translateX(12%) translateY(-9%)', offset: .38 }, { transform: 'translateX(14%) translateY(0)', offset: .5 }, { transform: 'translateX(14%) translateY(-6%)', offset: .62 }, { transform: 'translateX(12%) translateY(0)', opacity: 1, offset: .76 }, { transform: 'translateX(-70%)', opacity: 0 }], { duration: 1350, easing: 'ease-out', fill: 'both' });
    } else if (key === 'care') {
      for (var c = 0; c < 7; c++) add('<i class="tm-cure" style="left:' + (x + (c / 6 - .5) * bw * .9) + 'px;top:' + (y + bh * (.5 + .3 * Math.abs(Math.sin(c * 2.3)))) + 'px"></i>').animate([{ transform: 'translateY(0) scale(0)', opacity: 1 }, { transform: 'translateY(-' + bh * .2 + 'px) scale(1)', opacity: 1, offset: .4 }, { transform: 'translateY(-' + bh * .46 + 'px) scale(.5)', opacity: 0 }], { duration: 820, delay: c * 55, fill: 'both', easing: 'ease-out' });
    } else if (key === 'calm') [0, 150].forEach(function (d) { add('<i class="tm-ripple" style="left:' + W * .2 + 'px;top:' + H * .84 + 'px;width:' + W * .9 + 'px"></i>').animate([{ transform: 'translate(-50%,-50%) scale(.05,.02)', opacity: .9 }, { transform: 'translate(-50%,-50%) scale(1,.3)', opacity: 0 }], { duration: 900, delay: d, easing: 'ease-out', fill: 'both' }); });
    b.animate(bad ? [{ translate: '0 0' }, { translate: '5% 0', rotate: '2deg', offset: 0.3 }, { translate: '2.5% 0', offset: 0.5 }, { translate: '4% 0', offset: 0.7 }, { translate: '0 0' }]
      : [{ translate: '0 0' }, { translate: '-2% -7%', scale: '.98 1.04', offset: 0.3 }, { translate: '-2% 0', scale: '1.04 .95', offset: 0.5 }, { translate: '-1% -3%', offset: 0.68 }, { translate: '0 0' }], { duration: 620, delay: late, easing: 'ease-out', composite: 'add' });
    add('<span class="tm-emo' + (bad ? ' is-bad' : '') + '" style="left:' + (x - bw * .34) + 'px;top:' + Math.max(y + bh * .16, Math.max(W * .07, 42) * 1.12 + 4) + 'px"><svg viewBox="0 0 24 24"><path d="' + EMO[bad ? 'bad' : t.trust - was.trust >= 12 ? 'good' : 'note'] + '"/></svg></span>').animate([{ transform: 'translate(-50%,-60%) scale(0) rotate(-16deg)', opacity: 0 }, { transform: 'translate(-50%,-100%) scale(1.15) rotate(5deg)', opacity: 1, offset: .2 }, { transform: 'translate(-50%,-100%) scale(1)', opacity: 1, offset: .32 }, { transform: 'translate(-50%,-104%) scale(1)', opacity: 1, offset: .82 }, { transform: 'translate(-50%,-130%) scale(.7)', opacity: 0 }], { duration: 1250, delay: late + 60, easing: 'ease-out', fill: 'both' });
    // 读数旁边跳一下变了多少
    Array.prototype.forEach.call(st.querySelectorAll('.tm-nums > div'), function (row, n) {
      var d = n ? t.alert - was.alert : t.trust - was.trust; if (!d) return;
      var e = document.createElement('em'); e.className = 'tm-d' + ((n ? d > 0 : d < 0) ? ' is-bad' : ''); e.textContent = (d > 0 ? '+' : '−') + Math.abs(d); row.appendChild(e);
      e.animate([{ transform: 'translateY(60%)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1, offset: .2 }, { transform: 'translateY(0)', opacity: 1, offset: .75 }, { transform: 'translateY(-70%)', opacity: 0 }], { duration: 1200, delay: late, easing: 'ease-out', fill: 'both' }); setTimeout(function () { e.remove(); }, 1700);
    });
  }
  // 去打招呼的那只，用它自己的立绘露个脸
  function mateOf(m) { var a = null; try { a = m && artFn ? artFn(m.species || m.nick, 'me', m) : null; } catch (e) {} return a && a.url ? { art: a.url } : null; }
  // 刚结契：羁绊从 20 开始，下一段能换来什么
  function tameNext(t) {
    var P = root.P12Pact, next = P && /结契/.test(t.outcome || '') ? P.nextStep(20) : null;
    return next ? '<p class="wt-next">初始羁绊 20。达到 ' + next.at + ' 后' + esc(next.text) + '。</p>' : '';
  }
  // 信任往上、警戒往下是好事，用青色；反过来用红色
  function tameChips(E, t, key, run) {
    var txt = esc(tameEffect(E, t, key, run)), weak = /（.*）/.test(txt);
    return txt.replace(/（.*）/, '').split('　').map(function (x) {
      var n = parseInt((/[+-]?\d+$/.exec(x) || ['0'])[0], 10), good = /信任/.test(x) ? n > 0 : n < 0;
      return '<em class="tm-chip' + (n === 0 ? ' is-zero' : good ? '' : ' is-bad') + '">' + x.replace('-', '−') + '</em>';
    }).join('') + (weak ? '<i>重复行动，效果降低</i>' : '');
  }
  function tameEffect(E, t, act, run) {
    var pv = typeof E.previewTameAction === 'function' ? E.previewTameAction(t, act, run) : null;
    if (!pv) return '';
    var sign = function (n) { return (n > 0 ? '+' : '') + n; };
    return '信任 ' + sign(pv.trustDelta) + '　警戒 ' + sign(pv.alertDelta) + (pv.decayed ? '（重复行动，效果降低）' : '');
  }
  var ACT_ICO = {
    calm: '<path d="M7 20h10M9 20v-5l3-3 3 3v5M12 8.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z"/>', partner: '<path d="M7.500 11a2 2.300 0 1 0 0-4.600 2 2.300 0 0 0 0 4.600zM16.500 11a2 2.300 0 1 0 0-4.600 2 2.300 0 0 0 0 4.600zM12 20c-3.500 0-5.500-1.600-5.500-3.800 0-2 2.700-4.200 5.500-4.200s5.500 2.200 5.500 4.200c0 2.200-2 3.800-5.500 3.800z"/>',
    food: '<path d="M12 4a8 8 0 1 0 8 8c-1.600.5-3-.4-3.200-2-1.700.3-3.200-1-2.900-2.800C12.500 7 11.500 5.600 12 4zM9 11h.01M9.500 15.500h.01M14 15h.01"/>', bait: '<path d="M12 8c-4-2.500-7 .5-7 4.500S8 20.500 12 20.500s7-4 7-8-3-7-7-4.500zM12 8c0-2 1-4 3.500-4.500"/>',
    care: '<path d="M8.500 4.500l11 11a3.300 3.300 0 0 1-4.600 4.600l-11-11a3.300 3.300 0 0 1 4.600-4.600zM10 14l4-4"/>', bond: '<path d="M6 12V7.500a1.500 1.500 0 0 1 3 0V11V5.500a1.500 1.500 0 0 1 3 0V11V6a1.500 1.500 0 0 1 3 0v6.500l1.300-2a1.600 1.600 0 0 1 2.700 1.700L16 18.500c-.9 1.600-2.400 2.500-4.500 2.500C8 21 6 18.800 6 15.500z"/>'
  };
  // attr 是按钮上的属性名，地图里和单独的安抚共用这一组动作
  function tameActs(E, t, run, lead, attr, cls) {
    var food = run.bag['随身干粮'] || 0, bait = run.bag['夜光甜果饵'] || 0;
    var act = function (key, title, off, note) { return '<button type="button" class="' + cls + ' tm-act' + (key === 'bond' ? ' is-bond' : '') + '"' + (off ? ' disabled' : '') + ' ' + attr + '="' + key + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + ACT_ICO[key] + '</svg><strong>' + title + '</strong><span>' + (off && key === 'partner' ? '' : note || off ? '<em>' + esc(note || '数量不足') + '</em>' : tameChips(E, t, key, run)) + '</span></button>'; };
    return act('calm', '放低姿态') + act('partner', esc(lead ? lead.nick : '伙伴') + '上前交流', !lead) + act('care', '处理伤势') + act('food', '投喂干粮×' + food, !food) + act('bait', '投喂甜果饵×' + bait, !bait) +
      act('bond', '结契', t.trust < 70, t.trust >= 85 ? '必定成功' : (t.trust >= 70 ? (t.trust - t.alert * 0.35 >= 55 ? '成功率高' : '警戒偏高，存在风险') : '需信任 70'));
  }

  function validateLead(run) {
    if (!Array.isArray(run.team)) run.team = [];
    if (run.leadId == null || !run.team.some(function (m) { return m.id === run.leadId; })) {
      run.leadId = run.team[0]?.id || null;
    }
    return run;
  }

  function loadOrCreateRun(E, spec, opts) {
    var saveKey = opts.saveKey || null;
    var run = null;
    if (saveKey) {
      try {
        var raw = localStorage.getItem(saveKey);
        if (raw) run = JSON.parse(raw);
      } catch (e) {}
    }
    if (!run || !Array.isArray(run.nodes)) {
      run = E.createRun(spec, opts.team || [], {
        season: opts.season, slot: opts.slot, seed: opts.seed,
        mutatorId: opts.mutatorId, realBag: opts.realBag, allowEmptyTeam: opts.allowEmptyTeam
      });
      if (saveKey) {
        try { localStorage.setItem(saveKey, JSON.stringify(run)); } catch (e) {}
      }
    }
    return validateLead(run);
  }

  // ---------- 出发之前（和地图共用同一份存档） ----------
  function mountWildBriefing(hostEl, spec, opts) {
    ensureStyle();
    opts = opts || {}; artFn = opts.artOf || artFn;
    var E = root.P12WildEngine;
    if (!E) return null;
    var run = loadOrCreateRun(E, spec, opts);
    var saveKey = opts.saveKey || null;
    var persist = function () {
      if (!saveKey) return;
      try { localStorage.setItem(saveKey, JSON.stringify(run)); } catch (e) {}
    };

    var rawPool = Array.isArray(run.wildPool) ? run.wildPool : Array.isArray(spec && (spec['候选'] || spec.pool)) && (spec['候选'] || spec.pool).length
      ? (spec['候选'] || spec.pool).map(function (x) { return typeof E.normSpecies === 'function' ? E.normSpecies(x) : x; })
      : [];

    var disposed = false;
    function renderBrief() {
      if (disposed) return;
      var P = root.P12Pact, team = run.team, lead = team.find(function (m) { return m.id === run.leadId; });
      var mons = rawPool.slice(0, 6).map(function (m) {
        var b = { species: m.species || m['物种'] || '未知异兽', types: Array.isArray(m.types) ? m.types : ['一般'], stage: m.stage || m['阶段'] };
        return '<li><span class="wf-mini">' + artImg(b, 'wt-img', 'foe') + '</span><span class="wf-nm"><b>' + esc(b.species) + '</b><small>' + esc([b.types.join('、'), m.rarity || '常见'].join('　')) + '</small></span></li>';
      }).join('');
      hostEl.innerHTML =
        '<div class="p12-brief-card is-wild"><div class="wf-paper">' + ((root.P12_TERRAIN_ASSETS || {})[run.terrain] ? '<img class="wf-bg" src="' + esc(root.P12_TERRAIN_ASSETS[run.terrain]) + '" alt="">' : '') +
          '<header class="wf-head"><h3>' + esc(run.zone) + '</h3><span><i>' + esc(TERRAIN_NAME[run.terrain] || '野外') + '</i><i>' + dayOf(run.slot) + esc(run.slot || '白天') + '</i><i>行动力 ' + esc(run.ap) + '</i></span></header>' +
          '<div class="wf-main">' +
            (lead ? '<section class="wf-lead"><div class="wf-stand">' + (P && P.orbit ? P.orbit({ bond: lead.bond }).back : '') + artImg(lead, 'wt-img') + (P && P.orbit ? P.orbit({ bond: lead.bond }).front : '') + '</div>' +
              '<div><h4>先导伙伴</h4><b class="wf-name">' + esc(lead.nick) + '</b><p class="wf-bond">羁绊 ' + Math.round(lead.bond || 0) + '　' + esc(tierName(lead)) + '</p><p class="wf-voice">' + esc(voiceLine(lead)) + '</p>' +
              (lead.tag ? '<p class="wf-tag">先导效果：' + esc(lead.tag) + '</p>' : '') + '</div></section>' : '') +
            '<section class="wf-mons"><h4>可能遭遇</h4>' + (mons ? '<ul>' + mons + '</ul>' : '<p>暂无该区域的异兽情报。</p>') +
              ((run.specialties || []).length ? '<p class="wf-spec">特产：' + esc(run.specialties.join('、')) + '</p>' : '') + '</section>' +
          '</div>' +
          (team.length > 1 ? '<div class="wf-team"><h4>更换先导</h4><div>' + team.map(function (m) {
            var on = m.id === lead.id;
            return '<button type="button" class="wf-chip' + (on ? ' is-lead' : '') + '" data-wb-lead="' + esc(m.id) + '" aria-pressed="' + on + '"><span class="wf-mini">' + artImg(m, 'wt-img') + '</span><span class="wf-nm"><b>' + esc(m.nick) + '</b><small>体力 ' + m.hp + '%' + (m.tag ? '　' + esc(m.tag) : '') + '</small></span></button>';
          }).join('') + '</div></div>' : '') +
          '<p class="wf-rule"><b>' + esc(run.mutator.name) + '</b>' + esc(run.mutator.short) + '</p>' +
          '<div class="wf-acts">' +
            '<button type="button" class="p12-brief-btn is-primary" data-wb-act="enter">出发</button>' +
            '<button type="button" class="p12-brief-btn" data-wb-act="enter-fs">全屏出发</button>' +
            '<button type="button" class="p12-brief-btn is-ghost" data-wb-act="dismiss">暂不进入</button>' +
          '</div>' +
        '</div></div>';
      if (root.P12Pact && root.P12Pact.fonts) root.P12Pact.fonts();
      bindArt(hostEl);
    }

    var onClick = function (ev) {
      var leadBtn = ev.target && ev.target.closest && ev.target.closest('[data-wb-lead]');
      if (leadBtn) {
        var r = E.setLead(run, leadBtn.getAttribute('data-wb-lead'));
        if (r && r.ok) {
          persist();
          playSfx('move');
          renderBrief();
        }
        return;
      }
      var actBtn = ev.target && ev.target.closest && ev.target.closest('[data-wb-act]');
      if (!actBtn) return;
      var act = actBtn.getAttribute('data-wb-act');
      playSfx(act === 'dismiss' ? 'tameBad' : 'reveal');
      if (act === 'enter' || act === 'enter-fs') {
        disposed = true; hostEl.removeEventListener('click', onClick);
        if (typeof opts.onEnter === 'function') opts.onEnter(run, { fullscreen: act === 'enter-fs' });
      } else if (act === 'dismiss') {
        disposed = true; hostEl.removeEventListener('click', onClick);
        if (typeof opts.onDismiss === 'function') opts.onDismiss(run);
      }
    };

    hostEl.addEventListener('click', onClick);
    renderBrief();
    return {
      getRun: function () { return run; },
      refreshArtwork: renderBrief,
      destroy: function () { disposed = true; hostEl.removeEventListener('click', onClick); }
    };
  }

  // ---------- 路线图 ----------
  function mountWild(hostEl, spec, opts) {
    ensureStyle();
    opts = opts || {}; artFn = opts.artOf || artFn;
    var E = root.P12WildEngine;
    if (!E) {
      hostEl.innerHTML = '<div class="p12-wild-off">野外模块未载入，请刷新页面后重试</div>';
      return null;
    }

    var saveKey = opts.saveKey || null;
    var run = opts.run && Array.isArray(opts.run.nodes) ? validateLead(opts.run) : loadOrCreateRun(E, spec, opts);

    function persist() {
      if (opts.saveSession) return opts.saveSession(run);
      if (!saveKey) return;
      try { localStorage.setItem(saveKey, JSON.stringify(run)); } catch (e) {}
    }

    var assetsBase = opts.assetsBase || null;
    var terrainMap = root.P12_TERRAIN_ASSETS || {};
    var terrainFallback = terrainMap[run.terrain] || terrainMap.grass || terrainMap.lake || '';
    var bgSrc = assetUrl('map-bg.jpg', assetsBase);
    var iconSrc = function (k) {
      var key = String(k || '').trim();
      if (!key || key === 'unknown' || !VALID_WILD_ICONS[key]) return UNKNOWN_SVG_URI;
      return assetUrl(key + '.png', assetsBase);
    };

    var selId = null;
    var routeIds = [];
    var activeTame = null;
    var activeBattle = null;
    var destroyed = false;
    var autoEndTimer = null;

    // 独立地图相机状态（仅变换 .p12-w-board，零坐标漂移）
    var cam = { zoom: 1, x: 0, y: 0, min: 1, max: 2.4, raf: 0 };
    var suppressNextClick = false;

    hostEl.innerHTML =
      '<div class="p12-wild-root">' +
        '<img class="p12-wild-bg" src="' + esc(bgSrc) + '" alt="野外测绘地形" />' +
        '<div class="p12-wild-top">' +
          '<div class="p12-w-grp">' +
            '<button type="button" class="p12-w-btn" data-w-exit>撤离</button>' +
            (opts.allowReroll ? '<button type="button" class="p12-w-btn sun" data-w-reroll>重新生成</button>' : '') +
          '</div>' +
          '<div class="p12-w-zone"><b data-w-zname></b><small data-w-zsub></small></div>' +
          '<div class="p12-w-grp">' +
            '<button type="button" class="p12-w-mut" data-w-mut><b data-w-mt></b><span data-w-ms></span></button>' +
            '<div class="p12-w-ap-pill" title="前往新地点消耗 1 点，返回已探索地点不消耗"><span class="ap-l">行动力</span><strong class="ap-n" data-w-ap>6</strong></div>' +
            '<button type="button" class="p12-w-btn" data-w-craft>调配</button>' +
            '<button type="button" class="p12-w-btn" data-w-fs aria-pressed="false">全屏</button>' +
          '</div>' +
        '</div>' +
        '<div class="p12-w-toast" data-w-toast>' + RULE_NOTE + '</div>' +
        '<div class="p12-w-resume-bar" data-w-resume-bar style="display:none"></div>' +
        '<div class="p12-w-viewport" data-w-vp>' +
          '<div class="p12-w-board" data-w-board>' +
            '<svg class="p12-w-svg" data-w-svg viewBox="0 0 1000 500" preserveAspectRatio="none"></svg>' +
            '<div data-w-nodes></div>' +
            '<div class="p12-w-pin" data-w-pin><span class="wp-face" data-w-face></span></div>' +
          '</div>' +
        '</div>' +
        '<div class="p12-w-zoombar" data-w-zoombar>' +
          '<button type="button" class="p12-w-zbtn" data-w-zoom="in" title="放大地图">＋</button>' +
          '<button type="button" class="p12-w-zbtn is-pct" data-w-zoom="reset" data-w-zpct title="重置地图视角">100%</button>' +
          '<button type="button" class="p12-w-zbtn" data-w-zoom="out" title="缩小地图">－</button>' +
          '<button type="button" class="p12-w-zbtn" data-w-legend="1" title="玩法说明">说明</button>' +
        '</div>' +
        '<div class="p12-wild-bot">' +
          '<div class="p12-w-bsec"><div class="p12-w-meta"><span>收获</span><b data-w-bcnt>0</b></div><div class="p12-w-loot" data-w-loot></div></div>' +
          '<div class="p12-w-bsec"><div class="p12-w-squad" data-w-squad></div></div>' +
        '</div>' +
        '<aside class="p12-w-drawer" data-w-dr>' +
          '<div class="p12-w-drhd">' +
            '<img class="p12-w-drico" data-w-drico src="' + esc(iconSrc('gather')) + '" alt="" />' +
            '<div class="p12-w-drtitles"><div class="p12-w-drk" data-w-drk></div><h3 class="p12-w-drt" data-w-drt></h3></div>' +
            '<button type="button" class="p12-w-drx" data-w-drx>关闭</button>' +
          '</div>' +
          '<div class="p12-w-drln"></div>' +
          '<div class="p12-w-drbd" data-w-drbd></div>' +
        '</aside>' +
      '</div>';

    var box = hostEl.querySelector('.p12-wild-root');
    var q = function (s) { return box.querySelector(s); };
    var vpEl = q('[data-w-vp]');
    var boardEl = q('[data-w-board]');
    var wildFs = false;
    var wildFsWrap = null;
    var wildFsPlaceholder = null;
    var ro = null;

    // ---------- 地图相机 Pan & Zoom（零漂移核心） ----------
    function clampCam() {
      if (!vpEl || !boardEl) return;
      var vw = vpEl.clientWidth || 1;
      var vh = vpEl.clientHeight || 1;
      var bw = boardEl.offsetWidth || vw;
      var bh = boardEl.offsetHeight || vh;
      cam.zoom = Math.max(cam.min, Math.min(cam.max, Number(cam.zoom) || 1));
      var sw = bw * cam.zoom;
      var sh = bh * cam.zoom;
      if (sw <= vw) {
        cam.x = (vw - sw) / 2;
      } else {
        var padX = 28;
        cam.x = Math.max(vw - sw - padX, Math.min(padX, cam.x));
      }
      if (sh <= vh) {
        cam.y = (vh - sh) / 2;
      } else {
        var padY = 24;
        cam.y = Math.max(vh - sh - padY, Math.min(padY, cam.y));
      }
    }

    function commitCam() {
      cam.raf = 0;
      if (!boardEl || destroyed) return;
      clampCam();
      vpEl.classList.toggle('is-zoomed', cam.zoom > cam.min);
      boardEl.style.transform = 'translate3d(' + cam.x.toFixed(1) + 'px,' + cam.y.toFixed(1) + 'px,0) scale(' + cam.zoom.toFixed(3) + ')';
      var pctEl = q('[data-w-zpct]');
      if (pctEl) pctEl.textContent = Math.round(cam.zoom * 100) + '%';
    }

    function scheduleCam() {
      if (cam.raf) return;
      if (typeof requestAnimationFrame === 'function') cam.raf = requestAnimationFrame(commitCam);
      else commitCam();
    }

    function resetCamera() {
      cam.zoom = 1;
      cam.x = 0;
      cam.y = 0;
      clampCam();
      commitCam();
    }

    function zoomAt(nextZoom, clientX, clientY) {
      if (!vpEl || !boardEl) return;
      var oldZoom = cam.zoom;
      var nz = Math.max(cam.min, Math.min(cam.max, nextZoom));
      if (Math.abs(nz - oldZoom) < 0.005) return;
      var vpRect = vpEl.getBoundingClientRect();
      var px = clientX != null ? (clientX - vpRect.left) : (vpRect.width / 2);
      var py = clientY != null ? (clientY - vpRect.top) : (vpRect.height / 2);
      var wx = (px - cam.x) / oldZoom;
      var wy = (py - cam.y) / oldZoom;
      cam.zoom = nz;
      cam.x = px - wx * nz;
      cam.y = py - wy * nz;
      scheduleCam();
    }

    function focusNode(n) {
      if (!n || !vpEl || !boardEl || cam.zoom <= 1.02) return;
      var vw = vpEl.clientWidth || 1;
      var vh = vpEl.clientHeight || 1;
      var bw = boardEl.offsetWidth || vw;
      var bh = boardEl.offsetHeight || vh;
      var nx = (E.COL_X[n.c] / 1000) * bw;
      var ny = (E.ROW_Y[n.r] / 500) * bh;
      cam.x = vw / 2 - nx * cam.zoom;
      cam.y = vh / 2 - ny * cam.zoom;
      scheduleCam();
    }

    // 绑定稳定的视口手势（单指/鼠标拖拽平移 + 双指捏合缩放 + 全屏/Ctrl 滚轮缩放）
    var pointers = new Map();
    var dragState = null;
    var pinchState = null;

    var onVpPointerDown = function (ev) {
      if (ev.button && ev.button !== 0) return;
      pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (pointers.size === 1) {
        dragState = {
          id: ev.pointerId,
          startX: ev.clientX, startY: ev.clientY,
          originX: cam.x, originY: cam.y,
          moved: false,
          thresh: ev.pointerType === 'touch' ? 9 : 5
        };
      } else if (pointers.size === 2) {
        dragState = null;
        var pts = Array.from(pointers.values());
        var dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        pinchState = {
          dist: dist,
          zoom: cam.zoom,
          midX: (pts[0].x + pts[1].x) / 2,
          midY: (pts[0].y + pts[1].y) / 2
        };
      }
    };

    var onVpPointerMove = function (ev) {
      if (!pointers.has(ev.pointerId)) return;
      pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
      if (pointers.size === 2 && pinchState) {
        ev.preventDefault();
        var pts = Array.from(pointers.values());
        var d = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        var mx = (pts[0].x + pts[1].x) / 2;
        var my = (pts[0].y + pts[1].y) / 2;
        var factor = d / pinchState.dist;
        zoomAt(pinchState.zoom * factor, mx, my);
        suppressNextClick = true;
        return;
      }
      if (dragState && dragState.id === ev.pointerId) {
        if (ev.pointerType === 'touch' && !wildFs && cam.zoom <= cam.min) return;
        var dx = ev.clientX - dragState.startX;
        var dy = ev.clientY - dragState.startY;
        if (!dragState.moved && Math.hypot(dx, dy) >= dragState.thresh) {
          dragState.moved = true;
          vpEl.classList.add('is-dragging');
          try { vpEl.setPointerCapture(ev.pointerId); } catch (e) {}
        }
        if (dragState.moved) {
          ev.preventDefault();
          cam.x = dragState.originX + dx;
          cam.y = dragState.originY + dy;
          scheduleCam();
        }
      }
    };

    var onVpPointerUp = function (ev) {
      if (dragState && dragState.id === ev.pointerId) {
        if (dragState.moved) {
          suppressNextClick = true;
          setTimeout(function () { suppressNextClick = false; }, 120);
        }
        dragState = null;
        vpEl.classList.remove('is-dragging');
      }
      pointers.delete(ev.pointerId);
      if (pointers.size < 2 && pinchState) {
        pinchState = null;
        suppressNextClick = false;
      }
    };

    var onVpWheel = function (ev) {
      // 全屏状态、已放大状态或按住 Ctrl 时拦截滚轮直接缩放，平时内嵌 100% 留给聊天框自由上下滚动
      if (!wildFs && !ev.ctrlKey && cam.zoom <= 1.01) return;
      ev.preventDefault();
      var step = ev.deltaY < 0 ? 1.18 : (1 / 1.18);
      zoomAt(cam.zoom * step, ev.clientX, ev.clientY);
    };

    if (vpEl) {
      vpEl.addEventListener('pointerdown', onVpPointerDown);
      vpEl.addEventListener('pointermove', onVpPointerMove);
      vpEl.addEventListener('pointerup', onVpPointerUp);
      vpEl.addEventListener('pointercancel', onVpPointerUp);
      vpEl.addEventListener('wheel', onVpWheel, { passive: false });
    }

    if (typeof ResizeObserver === 'function' && vpEl) {
      ro = new ResizeObserver(function () { scheduleCam(); });
      ro.observe(vpEl);
    }

    function setWildFs(next) {
      var target = !!next;
      if (wildFs === target) return wildFs;
      var doc = hostEl.ownerDocument || document;
      var fsBtn = q('[data-w-fs]');
      if (target) {
        if (!wildFsWrap) {
          wildFsWrap = doc.createElement('div');
          wildFsWrap.className = 'p12-wild-fs-wrap';
          doc.body.appendChild(wildFsWrap);
        }
        if (!wildFsPlaceholder) {
          wildFsPlaceholder = doc.createElement('div');
          wildFsPlaceholder.className = 'p12-wild-fs-placeholder';
          wildFsPlaceholder.innerHTML = '<span>野外探索正在全屏进行</span><button type="button">退出全屏</button>';
          wildFsPlaceholder.querySelector('button').addEventListener('click', function () { setWildFs(false); });
        }
        wildFsWrap.appendChild(box);
        if (hostEl.isConnected && wildFsPlaceholder.parentNode !== hostEl) hostEl.appendChild(wildFsPlaceholder);
        box.classList.add('is-fullscreen');
        wildFs = true;
      } else {
        box.classList.remove('is-fullscreen');
        if (wildFsPlaceholder) { try { wildFsPlaceholder.remove(); } catch (e) {} wildFsPlaceholder = null; }
        if (hostEl.isConnected) hostEl.appendChild(box);
        if (wildFsWrap) { try { wildFsWrap.remove(); } catch (e) {} wildFsWrap = null; }
        wildFs = false;
      }
      if (fsBtn) {
        fsBtn.textContent = wildFs ? '退出全屏' : '全屏';
        fsBtn.setAttribute('aria-label', fsBtn.textContent);
        fsBtn.setAttribute('aria-pressed', String(wildFs));
        fsBtn.title = wildFs ? '退出全屏' : '全屏展开';
      }
      setTimeout(resetCamera, 40);
      return wildFs;
    }

    var onWildKeydown = function (ev) {
      if (ev.key !== 'Escape' || !wildFs) return;
      if (destroyed || !box.isConnected) {
        (hostEl.ownerDocument || document).removeEventListener('keydown', onWildKeydown);
        return;
      }
      if (root.P12BattleView && typeof root.P12BattleView.isOpen === 'function' && root.P12BattleView.isOpen()) return;
      var dr = q('[data-w-dr]');
      if (dr && dr.classList.contains('open')) { closeDrawer(); return; }
      setWildFs(false);
    };
    (hostEl.ownerDocument || document).addEventListener('keydown', onWildKeydown);

    // 背景与抽屉图标加载失败时无缝回退
    var bgImg = q('.p12-wild-bg');
    if (bgImg && terrainFallback) {
      bgImg.addEventListener('error', function onBgErr() {
        bgImg.removeEventListener('error', onBgErr);
        bgImg.src = terrainFallback;
      });
    }
    var drIco = q('[data-w-drico]');
    if (drIco) {
      drIco.addEventListener('error', function () {
        if (drIco.src !== UNKNOWN_SVG_URI) drIco.src = UNKNOWN_SVG_URI;
      });
    }

    function bindNodeImgFallbacks() {
      var imgs = box.querySelectorAll('[data-w-nodes] img');
      for (var i = 0; i < imgs.length; i++) {
        (function (img) {
          if (img.__p12fb) return; img.__p12fb = 1;
          img.addEventListener('error', function () {
            if (img.src !== UNKNOWN_SVG_URI) img.src = UNKNOWN_SVG_URI;
          });
        })(imgs[i]);
      }
    }

    function setToast(m) { q('[data-w-toast]').textContent = m; }

    function openDrawer(ico, kicker, title, html) {
      var img = q('[data-w-drico]');
      if (ico) { img.src = iconSrc(ico); img.style.display = 'block'; } else { img.style.display = 'none'; }
      q('[data-w-drk]').textContent = kicker;
      q('[data-w-drt]').textContent = title;
      q('[data-w-drbd]').innerHTML = html;
      q('[data-w-dr]').classList.remove('is-scene'); box.classList.remove('is-taming');
      bindArt(q('[data-w-drbd]'));
      q('[data-w-drbd]').scrollTop = 0;
      q('[data-w-dr]').classList.add('open');
      box.classList.add('drawer-open');
      setTimeout(scheduleCam, 60);
    }

    function closeDrawer() {
      selId = null; routeIds = [];
      // 注意：若存在进行中的遭遇（野战暂停或待继续安抚），不销毁 pendingEncounter，允许随时点击顶栏恢复！
      activeBattle = null;
      q('[data-w-dr]').classList.remove('open');
      box.classList.remove('drawer-open', 'is-taming');
      renderResumeBar();
      renderMap();
      setTimeout(scheduleCam, 60);
    }

    function renderResumeBar() {
      var bar = q('[data-w-resume-bar]');
      if (!bar) return;
      var pe = run.pendingEncounter;
      if (!pe || !pe.nodeId || run.over || run.settledPendingDelivery || (pe.kind !== 'tame' && run.cleared.indexOf(pe.nodeId) >= 0)) {
        bar.style.display = 'none';
        bar.innerHTML = '';
        return;
      }
      var n = E.byId(run, pe.nodeId);
      if (!n) { bar.style.display = 'none'; return; }
      var lbl = pe.kind === 'tame' ? ((pe.tame && pe.tame.species || n.title) + ' 等待继续')
        : ('和 ' + (n.mon && n.mon.species || n.title) + ' 的战斗已暂停');
      bar.style.display = 'flex';
      bar.innerHTML = '<span>' + esc(lbl) + '</span><button type="button" data-w-resume-enc="1"' + (pe.kind === 'battle' && !run.team.length ? ' disabled' : '') + '>继续</button>';
    }

    function renderHud() {
      box.classList.toggle('rainy', !!run.rainy);
      q('[data-w-zname]').textContent = run.zone;
      q('[data-w-zsub]').innerHTML = esc(TERRAIN_NAME[run.terrain] || '野外') + (run.slot ? '　' + dayOf(run.slot) + esc(run.slot) : '');
      q('[data-w-mt]').textContent = run.mutator.name;
      if (run.mutator.id === 'track') q('[data-w-ms]').textContent = run.bossTracked ? '霸主位置已确认' : ('脚印 ' + run.clues + '/2');
      else if (run.mutator.id === 'rain') q('[data-w-ms]').textContent = run.rainy ? '雨天：采集量翻倍' : '晴';
      else if (run.mutator.id === 'greed') q('[data-w-ms]').textContent = '背包 ' + E.bagTotal(run) + '/7';
      else q('[data-w-ms]').textContent = '异兽会移动';

      var apEl = q('[data-w-ap]');
      apEl.textContent = run.ap;
      apEl.classList.toggle('low', run.ap <= 2);

      var lootHtml = '';
      if (E.canCraftBait(run)) lootHtml += '<div class="p12-w-slot craft" data-w-craft>可调配甜果饵</div>';
      run.relics.forEach(function (r) { lootHtml += '<div class="p12-w-slot relic">' + esc(r) + '</div>'; });
      Object.keys(run.bag).forEach(function (k) {
        if (run.bag[k] > 0) {
          var isHealItem = /回复喷雾|随身干粮|状态清解剂/.test(k);
          var usable = isHealItem && run.team.length > 0;
          var action = usable ? 'data-w-bagitem="' + esc(k) + '" title="对伙伴使用"' : isHealItem ? 'aria-disabled="true"' : 'data-w-craft';
          lootHtml += '<div class="p12-w-slot' + (usable ? ' is-usable' : '') + '" ' + action + '>' + esc(k) + ' ×' + run.bag[k] + '</div>';
        }
      });
      put(q('[data-w-loot]'), lootHtml);
      q('[data-w-bcnt]').textContent = E.bagTotal(run);

      var squad = E.currentTeam(run);
      put(q('[data-w-squad]'), squad.map(function (m) {
        var isLead = m.id === run.leadId;
        return '<button type="button" class="p12-w-sq' + (isLead ? ' lead' : '') + '" data-key="' + esc(m.id) + '" data-w-member="' + esc(m.id) + '" title="查看状态、使用道具，或设为先导">' +
          '<span class="sq-ico">' + (isLead ? sealSvg(m) : '') + '<span>' + artImg(m, 'wt-img') + '</span></span>' +
          '<span class="sq-info"><span class="st"><b>' + esc(m.nick) + '</b><em>' + m.hp + '%</em></span><span class="sh"><i class="' + (m.hp < 35 ? 'low' : (m.hp < 60 ? 'warn' : '')) + '" style="width:' + m.hp + '%"></i></span></span>' +
        '</button>';
      }).join(''));
      var leadNow = squad.find(function (m) { return m.id === run.leadId; }), face = q('[data-w-face]');
      if (!leadNow) { face.removeAttribute('data-k'); face.innerHTML = ''; }
      if (leadNow && face.getAttribute('data-k') !== leadNow.id) { face.setAttribute('data-k', leadNow.id); face.innerHTML = sealSvg(leadNow) + '<span>' + artImg(leadNow, 'wt-img') + '</span>'; }
      bindArt(box);
      renderResumeBar();
      persist();
    }

    function renderMap() {
      var adj = E.neighbors(run, run.curId);
      var routeEdgeSet = {};
      for (var ri = 0; ri < routeIds.length - 1; ri++) {
        var ra = routeIds[ri], rb = routeIds[ri + 1];
        routeEdgeSet[ra < rb ? (ra + '|' + rb) : (rb + '|' + ra)] = 1;
      }
      var svg = '';
      run.edges.forEach(function (e) {
        var a = E.byId(run, e[0]), b = E.byId(run, e[1]);
        if (!a || !b) return;
        var x1 = E.COL_X[a.c], y1 = E.ROW_Y[a.r], x2 = E.COL_X[b.c], y2 = E.ROW_Y[b.r];
        var mx = (x1 + x2) / 2;
        var my = (y1 + y2) / 2 - (Math.abs(x1 - x2) > 10 ? 16 : 0);
        var mxOff = Math.abs(y1 - y2) > 10 && Math.abs(x1 - x2) <= 10 ? mx + 14 : mx;
        var lit = run.visited.indexOf(e[0]) >= 0 && run.visited.indexOf(e[1]) >= 0;
        var near = e[0] === run.curId || e[1] === run.curId;
        var ek = e[0] < e[1] ? (e[0] + '|' + e[1]) : (e[1] + '|' + e[0]);
        var inPreview = !!routeEdgeSet[ek];
        var dAttr = 'M' + x1 + ',' + y1 + ' Q' + mxOff + ',' + my + ' ' + x2 + ',' + y2;
        svg += '<path d="' + dAttr + '" fill="none" stroke="' + (inPreview ? 'rgba(255,255,255,.95)' : 'rgba(255,255,255,.72)') + '" stroke-width="' + (inPreview ? 8 : (near || lit ? 7 : 4.5)) + '" stroke-linecap="round" />';
        var col = inPreview ? '#0EA5E9' : (lit ? '#D98A06' : (near ? '#0284C7' : 'rgba(71,93,122,0.58)'));
        var dash = (lit && !inPreview) ? '' : 'stroke-dasharray="9 7"';
        svg += '<path d="' + dAttr + '" fill="none" stroke="' + col + '" stroke-width="' + (inPreview ? 4 : (near || lit ? 3.2 : 2)) + '" ' + dash + ' stroke-linecap="round" />';
      });
      put(q('[data-w-svg]'), svg);

      var html = '';
      run.nodes.forEach(function (n) {
        var left = (E.COL_X[n.c] / 1000 * 100).toFixed(2) + '%';
        var top = (E.ROW_Y[n.r] / 500 * 100).toFixed(2) + '%';
        var isReach = adj.indexOf(n.id) >= 0;
        var isVis = run.visited.indexOf(n.id) >= 0;
        var isDone = run.cleared.indexOf(n.id) >= 0;
        var isSel = selId === n.id;
        var isCur = run.curId === n.id;

        if (n.kind === 'dot') {
          html += '<div class="p12-w-dot ' + (isReach ? 'reachable ' : '') + (isVis ? 'visited' : '') + '" style="left:' + left + ';top:' + top + '" data-key="' + esc(n.id) + '" data-w-nid="' + esc(n.id) + '"></div>';
        } else {
          var ik = n.revealed ? n.type : 'unknown';
          var cap = n.revealed ? (KIND[n.type] || n.label) : '';
          var cls = 'p12-w-node type-' + esc(n.type) + (isReach ? ' reachable' : (!isVis ? ' locked' : '')) + (isCur ? ' current' : '') + (isDone ? ' done' : '') + (isSel ? ' selected' : '');
          html += '<div class="' + cls + '" style="left:' + left + ';top:' + top + '" data-key="' + esc(n.id) + '" data-w-nid="' + esc(n.id) + '">' +
            '<div class="p12-w-orb"><img src="' + esc(iconSrc(ik)) + '" alt="' + esc(cap || '未探索') + '" />' +
              (n.clue && !isDone ? '<span class="p12-w-clue">!</span>' : '') +
              (isDone ? '<svg class="p12-w-chk" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10.500 8.500 15 16 6"/></svg>' : '') +
            '</div>' + (cap ? '<div class="p12-w-cap">' + esc(cap) + '</div>' : '') + '</div>';
        }
      });
      put(q('[data-w-nodes]'), html);
      bindNodeImgFallbacks();

      var cur = E.byId(run, run.curId);
      if (cur) {
        var pin = q('[data-w-pin]');
        pin.classList.toggle('is-dot', cur.kind === 'dot');
        pin.classList.toggle('flip-left', E.COL_X[cur.c] >= 660);
        pin.style.left = (E.COL_X[cur.c] / 1000 * 100).toFixed(2) + '%';
        pin.style.top = (E.ROW_Y[cur.r] / 500 * 100).toFixed(2) + '%';
      }
    }

    function checkAutoEnd() {
      if (destroyed || run.over || run.ap > 0) return;
      if (run.pendingEncounter && run.pendingEncounter.nodeId) return;
      setToast('行动力已用尽，请选择撤离');
      clearTimeout(autoEndTimer);
      autoEndTimer = setTimeout(function () {
        if (destroyed || run.over || run.ap > 0) return;
        if (run.pendingEncounter && run.pendingEncounter.nodeId) return;
        openSummary();
      }, 380);
    }

    // ---------- 看伙伴的状况、用药、换谁带路 ----------
    function openSquadCareDrawer(memberId, highlightItem) {
      var squad = E.currentTeam(run), m = squad.find(function (x) { return x.id === memberId; }) || squad[0];
      if (!m) return;
      var isLead = m.id === run.leadId;
      var usable = ['回复喷雾', '高效回复喷雾', '随身干粮', '状态清解剂'].filter(function (k) { return (run.bag[k] || 0) > 0; });
      var items = usable.length ? usable.map(function (it) {
        var desc = it === '回复喷雾' ? '体力 +35%，疲劳 -10' : (it === '高效回复喷雾' ? '体力 +65%，疲劳 -20' : (it === '状态清解剂' ? '治疗轻伤，疲劳 -15' : '体力 +15%，疲劳 -15，羁绊 +1'));
        return '<button type="button" class="p12-w-act' + (highlightItem === it ? ' pri' : '') + '"' + (typeof E.useWildItem === 'function' ? '' : ' disabled') + ' data-w-useitem="' + esc(it) + ':' + esc(m.id) + '"><strong>用' + esc(it) + '（' + (run.bag[it] || 0) + '）</strong><span>' + esc(desc) + '</span></button>';
      }).join('') : '<p class="p12-w-drdesc">背包中没有可用的药品，可在采集点与营地补充。</p>';
      openDrawer('', '伙伴', m.nick,
        (squad.length > 1 ? '<div class="p12-w-pills">' + squad.map(function (tm) { return '<button type="button" class="p12-w-pill-btn' + (tm.id === m.id ? ' on' : '') + '" data-w-member="' + esc(tm.id) + '">' + esc(tm.nick) + ' ' + tm.hp + '%</button>'; }).join('') + '</div>' : '') +
        '<div class="wd-who"><div class="wf-art">' + sealSvg(m) + '<span>' + artImg(m, 'wt-img') + '</span></div><div><p class="wf-bond">羁绊 ' + Math.round(m.bond || 0) + '　' + esc(tierName(m)) + '</p><p class="wf-voice">' + esc(voiceLine(m)) + '</p></div></div>' +
        '<dl class="wd-facts"><div><dt>体力</dt><dd>' + m.hp + '%</dd></div><div><dt>疲劳</dt><dd>' + (m.fatigue || 0) + '</dd></div><div><dt>伤势</dt><dd>' + esc(m.injury || '无') + '</dd></div>' + (m.tag ? '<div><dt>先导效果</dt><dd>' + esc(m.tag) + '</dd></div>' : '') + '</dl>' +
        '<div class="p12-w-btns">' + (!isLead ? '<button type="button" class="p12-w-act pri" data-w-setlead="' + esc(m.id) + '"><strong>让' + esc(m.nick) + '带路</strong></button>' : '') + items + '</div>');
    }

    function openLegendDrawer() {
      var row = function (k, t) { return '<div><dt>' + k + '</dt><dd>' + t + '</dd></div>'; };
      openDrawer('', '说明', '野外探索说明', '<dl class="wd-guide">' +
        row('移动', '前往新地点消耗 1 点行动力，返回已探索地点不消耗。行动力用尽后需撤离。') +
        row('看地图', '拖动以平移，双指或滚轮缩放，点击百分比恢复默认大小。') +
        row('采集', '获得当地特产。两种特产各 1 份，可通过「调配」制成夜光甜果饵。') +
        row('偶遇', '通过安抚提升信任。信任达到 70 可结契，警戒达到 100 时异兽会离去或发起攻击。') +
        row('领地守卫', '触发战斗。获胜后守卫信服，更易结契。中途收起战斗界面仅为暂停，不计为认输。') +
        row('营地', '可选择休息、训练或侦察其中一项。') +
        row('霸主', '位于区域最深处。「生态追踪」集齐 2 枚脚印后，可选择直接接近，不触发战斗。') + '</dl>');
    }

    function requiresTeam(n) {
      return !run.team.length && run.cleared.indexOf(n.id) < 0 &&
        (n.type === 'battle' || (n.type === 'boss' && !run.bossTracked));
    }

    function openPreview(n) {
      var isReach = E.neighbors(run, run.curId).indexOf(n.id) >= 0;
      var isVis = run.visited.indexOf(n.id) >= 0;
      var isDone = run.cleared.indexOf(n.id) >= 0;
      var cost = isVis ? 0 : 1;
      var route = (typeof E.previewRoute === 'function') ? E.previewRoute(run, n.id) : null;
      routeIds = (route && Array.isArray(route.path)) ? route.path : [];
      renderMap();
      focusNode(n);

      var routeNote = (route && route.reachable && !isReach && n.id !== run.curId)
        ? '<p class="p12-w-quote">前往该处至少需要 ' + route.cost + ' 点行动力' + (route.cost <= run.ap ? '，行动力充足' : '，行动力不足') + '</p>' : '';

      if (!n.revealed) {
        openDrawer('unknown', '未探索', '前方未知',
          '<p class="p12-w-drdesc">抵达后可查看该地点内容。</p>' + routeNote +
          '<div class="p12-w-btns">' + (isReach
            ? '<button type="button" class="p12-w-act pri"' + (run.ap >= cost && !requiresTeam(n) ? '' : ' disabled') + ' data-w-go="' + esc(n.id) + '"><strong>' + (run.ap >= cost ? '前往查看' : '行动力不足') + '</strong><span>消耗 ' + cost + ' 点行动力</span></button>'
            : '<button type="button" class="p12-w-act" disabled><strong>暂不可达</strong><span>需沿已连通的路线逐步前进</span></button>') + '</div>');
        return;
      }

      var curPending = (n.id === run.curId && !isDone && n.kind === 'icon');
      openDrawer(n.type, isDone ? '已探索' : (KIND[n.type] || '这里'), n.title || n.label,
        (n.mon ? '<div class="wd-mon">' + artImg(n.mon, 'wt-img', 'foe') + '<p>' + glyphs(n.mon.types) + '<span>' + esc(n.mon.stage || '') + '</span></p></div>' : '') +
        '<p class="p12-w-drdesc">' + esc(n.desc || '') + '</p>' +
        (n.clue && !isDone ? '<p class="p12-w-quote">此处留有脚印（已收集 ' + (run.clues || 0) + '/2）</p>' : '') + routeNote +
        '<div class="p12-w-btns">' +
          (curPending ? '<button type="button" class="p12-w-act pri" data-w-trigger="' + esc(n.id) + '"' + (requiresTeam(n) ? ' disabled' : '') + '><strong>继续</strong></button>'
            : (isReach
              ? '<button type="button" class="p12-w-act' + (isDone ? '' : ' pri') + '"' + (run.ap >= cost && !requiresTeam(n) ? '' : ' disabled') + ' data-w-go="' + esc(n.id) + '"><strong>' + (isDone ? '返回' : (run.ap >= cost ? '前往' : '行动力不足')) + '</strong><span>' + (cost ? '消耗 ' + cost + ' 点行动力' : '不消耗行动力') + '</span></button>'
              : '<button type="button" class="p12-w-act" disabled><strong>' + (n.id === run.curId ? '当前位置' : '暂不可达') + '</strong>' + (n.id === run.curId ? '' : '<span>需沿已连通的路线逐步前进</span>') + '</button>')) +
        '</div>');
    }

    var tameSeen = {}, lastTact = '';
    function drawTameDrawer(nodeId) {
      var t = activeTame;
      if (!t) return;
      run.pendingEncounter = { nodeId: nodeId, kind: 'tame', tame: t };
      persist();
      renderResumeBar();
      var lead = run.team.find(function (m) { return m.id === run.leadId; });
      var left = Math.max(0, (t.maxRounds || 6) - (t.round || 1) + 1);
      var canEscalate = run.team.length && t.over && t.outcome === '激怒转战';
      var was = t === tameSeen.t ? tameSeen.v : null, done = /结契/.test(t.outcome || '');
      var html = tameScene(t, { bg: opts.bg || (root.P12_TERRAIN_ASSETS || {})[run.terrain], man: opts.heroArt, left: left }) +
        (t.over ? tameNext(t) : '') +
        '<div class="tm-acts' + (t.over ? ' is-over' : '') + '">' + (t.over
          ? (canEscalate ? '<button type="button" class="p12-w-act pri" data-w-tame-fight="' + esc(nodeId) + '"><strong>迎战</strong></button>' : '') + '<button type="button" class="p12-w-act' + (canEscalate ? '' : ' pri') + '" data-w-tame-done="' + esc(nodeId) + '"><strong>' + (done ? '与它同行' : '继续前进') + '</strong></button>'
          : tameActs(E, t, run, lead, 'data-w-tact', 'p12-w-act')) + '</div>';
      if (was && q('[data-w-dr]').classList.contains('is-scene')) { put(q('[data-w-drbd]'), html); bindArt(q('[data-w-drbd]')); }
      else openDrawer('', '', '', html);
      q('[data-w-dr]').classList.add('is-scene'); box.classList.add('is-taming');
      fit(q('[data-w-drbd]'), '.tm-beast img');
      tameMove(q('[data-w-drbd]'), was, t, lastTact, mateOf(lead));
      lastTact = '';
      tameSeen = { t: t, v: { trust: t.trust, alert: t.alert } };
    }

    function drawFallbackBattle(node) {
      var b = activeBattle;
      var lead = run.team.find(function (m) { return m.id === run.leadId; });
      var pct = Math.max(0, Math.round(b.hp / b.max * 100));
      openDrawer(node.type, '对战', b.name,
        '<p class="p12-w-drdesc">' + esc(b.msg) + '</p>' +
        '<dl class="wd-facts"><div><dt>对方</dt><dd>' + pct + '%</dd></div><div><dt>' + esc(lead.nick) + '</dt><dd>' + lead.hp + '%</dd></div></dl>' +
        '<div class="p12-w-btns">' +
          '<button type="button" class="p12-w-act" data-w-bact="heavy"><strong>猛攻</strong><span>伤害较高，承受的反击较重</span></button>' +
          '<button type="button" class="p12-w-act" data-w-bact="safe"><strong>稳守</strong><span>伤害中等，承受的反击较轻</span></button>' +
          (b.hp <= b.max * 0.45 ? '<button type="button" class="p12-w-act pri" data-w-btotame="' + esc(node.id) + '"><strong>目标动摇，尝试结契</strong></button>' : '') +
        '</div>');
    }

    function saveCombat(n, snap) {
      if (!snap || destroyed || run.over || run.settledPendingDelivery) return false;
      E.recordBattleItems(run, n.id, snap.items || []);
      run.pendingEncounter = { nodeId: n.id, kind: 'battle', battleState: snap };
      persist();
      return true;
    }

    function launchWildCombat(n, savedBattleState) {
      if (destroyed || run.over || run.settledPendingDelivery || !run.team.length) return;
      var pending = run.pendingEncounter;
      if (pending && pending.nodeId !== n.id) return;
      if (pending && pending.kind === 'battle') savedBattleState = pending.battleState;
      if (savedBattleState) saveCombat(n, savedBattleState);
      var launch = opts.onBattle || opts.launchBattle;
      if (typeof launch === 'function') {
        var bSpec = E.buildBattleSetup(run, n);
        run.pendingEncounter = { nodeId: n.id, kind: 'battle', battleState: savedBattleState || null };
        persist();
        renderResumeBar();
        setToast('目标进入战斗姿态');
        launch(bSpec, function (res) {
          if (destroyed || run.over || run.settledPendingDelivery) return false;
          // 若是玩家中途点「收起」暂停，保留战斗进度，绝不判负也不清节点！
          if (res && res.paused) {
            saveCombat(n, res.battleState);
            closeDrawer();
            renderHud();
            setToast('战斗已暂停，可随时继续');
            return;
          }
          var ar = E.applyBattleResult(run, n.id, res);
          if (!ar.ok) { setToast(ar.reason || '战果记录失败，请重试'); return false; }
          run.pendingEncounter = null;
          persist();
          renderHud();
          renderMap();
          if (ar.captured) {
            playSfx('bondOk');
            var capName = (res && res.captured && (res.captured['物种'] || res.captured['异兽'])) || (n.mon ? n.mon.species : n.title);
            openDrawer('', '新的伙伴', capName,
              '<p class="p12-w-drdesc">结契成功，' + esc(capName) + ' 成为你的伙伴。同时获得「' + esc(ar.loot) + '」。</p>' +
              '<div class="p12-w-btns"><button type="button" class="p12-w-act pri" data-w-clear="' + esc(n.id) + '"><strong>与它同行</strong></button></div>');
          } else if (ar.won) {
            playSfx('gather');
            openDrawer(n.type, '战斗胜利', (n.mon ? n.mon.species : n.title) + ' 已信服',
              '<p class="p12-w-drdesc">目标没有逃离，仍在注视着你。获得「' + esc(ar.loot) + '」。</p>' +
              '<div class="p12-w-btns">' +
                '<button type="button" class="p12-w-act pri" data-w-btotame="' + esc(n.id) + '"><strong>接近并尝试结契</strong></button>' +
                '<button type="button" class="p12-w-act" data-w-clear="' + esc(n.id) + '"><strong>放归，继续前进</strong></button>' +
              '</div>');
          } else {
            playSfx('tameBad');
            openDrawer(n.type, '对战结束', (n.mon ? n.mon.species : n.title) + ' 已离去',
              '<p class="p12-w-drdesc">结果：' + esc((res && res.result) || '撤退') + '。伤势与经验已记录，可在下方选择伙伴使用药品。</p>' +
              '<div class="p12-w-btns"><button type="button" class="p12-w-act pri" data-w-clear="' + esc(n.id) + '"><strong>继续前进</strong></button></div>');
          }
        }, run.team, run.bag, {
          hostEl: hostEl,
          isFullscreen: function () { return wildFs; },
          setFullscreen: setWildFs,
          savedState: savedBattleState || null,
          realBag: run.realBag || null,
          onStateTick: function (stSnap) {
            if (run.pendingEncounter && run.pendingEncounter.nodeId === n.id) {
              return saveCombat(n, stSnap);
            }
          }
        });
      } else {
        var isBoss = n.type === 'boss';
        activeBattle = { node: n, name: n.title, hp: isBoss ? 110 : 80, max: isBoss ? 110 : 80, msg: '目标进入战斗姿态。' };
        drawFallbackBattle(n);
      }
    }

    function triggerNode(n) {
      var pending = run.pendingEncounter;
      if (pending) {
        if (pending.nodeId !== n.id) return renderResumeBar();
        if (pending.kind === 'battle') return launchWildCombat(n, pending.battleState);
        if (pending.tame) { activeTame = pending.tame; return drawTameDrawer(n.id); }
      }
      if (n.type === 'gather') {
        openDrawer('gather', '采集', n.title,
          '<p class="p12-w-drdesc">' + esc(n.desc) + '</p>' +
          '<div class="p12-w-btns"><button type="button" class="p12-w-act pri" data-w-gather="' + esc(n.id) + '"><strong>收入背包</strong></button></div>');
      } else if (n.type === 'event') {
        var choices = Array.isArray(n.eventChoices) && n.eventChoices.length ? n.eventChoices : [
          { key: 'lamp', title: '带走「荧光驱虫灯」', desc: '本次探索中，安抚的初始警戒 -15%' },
          { key: 'box', title: '打开补给箱', desc: '获得特产与回复喷雾' }
        ];
        openDrawer('event', '发现', n.title,
          '<p class="p12-w-drdesc">' + esc(n.desc) + '</p>' +
          '<div class="p12-w-btns">' +
            choices.map(function (c) {
              return '<button type="button" class="p12-w-act" data-w-ev="' + esc(c.key) + ':' + esc(n.id) + '"><strong>' + esc(c.title) + '</strong><span>' + esc(c.desc || '') + '</span></button>';
            }).join('') +
          '</div>');
      } else if (n.type === 'merchant') {
        var offers = Array.isArray(n.shopOffers) && n.shopOffers.length ? n.shopOffers : [
          { idx: 0, costItem: run.specialties[0], costQty: 1, giveItem: '夜光甜果饵', giveQty: 1, desc: '稀有的特制诱饵' }
        ];
        var offerBtns = offers.map(function (of, oi) {
          var have = run.bag[of.costItem] || 0;
          var ok = have >= (of.costQty || 1);
          var giveTxt = of.giveRelic ? ('藏品「' + of.giveRelic + '」') : ('「' + of.giveItem + '」×' + (of.giveQty || 1));
          return '<button type="button" class="p12-w-act pri" ' + (ok ? '' : 'disabled') + ' data-w-shop="' + oi + ':' + esc(n.id) + '">' +
            '<strong>' + (ok ? (esc(of.costItem) + ' ×' + (of.costQty || 1) + ' 换 ' + esc(giveTxt)) : (esc(of.costItem) + '数量不足（持有  ' + have + '）')) + '</strong>' +
            '<span>' + esc(of.desc || '') + '</span></button>';
        }).join('');
        openDrawer('merchant', '货郎', n.title,
          '<p class="p12-w-drdesc">' + esc(n.desc) + '</p>' +
          '<div class="p12-w-btns">' +
            offerBtns +
            '<button type="button" class="p12-w-act" data-w-shop="skip:' + esc(n.id) + '"><strong>结束交易</strong></button>' +
          '</div>');
      } else if (n.type === 'camp') {
        openDrawer('camp', '营地　选择一项', n.title,
          '<p class="p12-w-drdesc">' + esc(n.desc) + '</p>' +
          '<div class="p12-w-btns">' +
            '<button type="button" class="p12-w-act pri" data-w-camp="rest:' + esc(n.id) + '"><strong>生火休息</strong><span>全队体力 +30，疲劳 -12，行动力 +2</span></button>' +
            '<button type="button" class="p12-w-act" data-w-camp="train:' + esc(n.id) + '"' + (run.team.length ? '' : ' disabled') + '><strong>一起训练</strong><span>全队成长 +2，带路的伙伴羁绊 +3，行动力 +1</span></button>' +
            '<button type="button" class="p12-w-act" data-w-camp="scout:' + esc(n.id) + '"><strong>登高侦察</strong><span>揭示 3 处未探索地点，行动力 +2</span></button>' +
          '</div>');
      } else if (n.type === 'tame') {
        activeTame = E.createTame(Object.assign({ isBoss: false }, n.mon || {}), run);
        drawTameDrawer(n.id);
      } else if (n.type === 'boss' && run.bossTracked) {
        // 生态追踪集齐 2 枚脚印后，霸主节点解锁战前和平靠近安抚分支！
        openDrawer('', '霸主', n.title,
          (n.mon ? '<div class="wd-mon">' + artImg(n.mon, 'wt-img', 'foe') + '<p>' + glyphs(n.mon.types) + '<span>' + esc(n.mon.stage || '') + '</span></p></div>' : '') +
          '<p class="p12-w-drdesc">你们循着脚印抵达此处，霸主尚未显露敌意。</p>' +
          '<div class="p12-w-btns">' +
            '<button type="button" class="p12-w-act pri" data-w-boss-tame="' + esc(n.id) + '"><strong>悄然接近</strong><span>初始信任 +25%，警戒 -20%</span></button>' +
            '<button type="button" class="p12-w-act" data-w-boss-fight="' + esc(n.id) + '"' + (run.team.length ? '' : ' disabled') + '><strong>正面迎战</strong></button>' +
          '</div>');
      } else if (n.type === 'battle' || n.type === 'boss') {
        launchWildCombat(n);
      }
    }

    function lockDelivery() {
      clearTimeout(autoEndTimer);
      renderResumeBar();
      box.querySelectorAll('[data-w-nodes],[data-w-loot],[data-w-squad],[data-w-craft],[data-w-reroll]').forEach(function (el) {
        el.inert = true;
      });
    }

    function openSummary() {
      var sum = run.settledPendingDelivery || E.buildWildSummary(run);
      openDrawer('', '撤离', '结束本次探索',
        '<p class="p12-w-drdesc">以下内容将写入输入框，发送后继续推进返程剧情。</p>' +
        '<dl class="wd-facts"><div><dt>走过</dt><dd>' + run.visited.length + ' 处</dd></div><div><dt>收获</dt><dd>' + E.bagTotal(run) + ' 件</dd></div><div><dt>新伙伴</dt><dd>' + (run.bonded || []).length + '</dd></div></dl>' +
        ((run.highlights || []).length ? '<ul class="wd-log">' + run.highlights.slice(-6).map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') + '</ul>' : '') +
        '<details class="wd-raw"><summary>查看写入内容</summary><pre class="p12-w-json">' + esc(sum.capsule) + '</pre></details>' +
        '<div class="p12-w-btns"><button type="button" class="p12-w-act pri" data-w-send' + (run.over ? ' disabled' : '') + '><strong>' + (run.over ? '已写入输入框' : '写入输入框并返回') + '</strong></button></div>');
    }

    box.addEventListener('click', function (ev) {
      if (destroyed) return;
      if (suppressNextClick) { suppressNextClick = false; return; }
      var el = ev.target.closest('[data-w-nid],[data-w-go],[data-w-trigger],[data-w-member],[data-w-setlead],[data-w-useitem],[data-w-bagitem],[data-w-exit],[data-w-reroll],[data-w-mut],[data-w-craft],[data-w-fs],[data-w-zoom],[data-w-legend],[data-w-resume-enc],[data-w-boss-tame],[data-w-boss-fight],[data-w-tame-fight],[data-w-drx],[data-w-gather],[data-w-ev],[data-w-shop],[data-w-camp],[data-w-tact],[data-w-tame-done],[data-w-bact],[data-w-btotame],[data-w-clear],[data-w-send],[data-w-docraft]');
      if (!el) {
        if (ev.target.closest('[data-w-vp]') && !ev.target.closest('[data-w-nid]')) closeDrawer();
        return;
      }
      if (el.disabled) return;
      if (el.hasAttribute('data-w-drx')) { closeDrawer(); return; }
      if (el.hasAttribute('data-w-fs')) { setWildFs(!wildFs); return; }
      if (el.hasAttribute('data-w-zoom')) {
        var zAct = el.getAttribute('data-w-zoom');
        if (zAct === 'in') zoomAt(cam.zoom * 1.25);
        else if (zAct === 'out') zoomAt(cam.zoom / 1.25);
        else resetCamera();
        return;
      }
      if (el.hasAttribute('data-w-legend')) { openLegendDrawer(); return; }
      if (el.hasAttribute('data-w-exit')) { openSummary(); return; }
      if (el.hasAttribute('data-w-send')) {
        if (run.over) { setToast('本次探索已写入'); return; }
        var s = run.settledPendingDelivery || E.buildWildSummary(run);
        var okSend = typeof opts.onFinish === 'function' ? opts.onFinish(s.capsule, s.payload, run, function () {
          persist();
          lockDelivery();
        }) : true;
        if (okSend === false) return;
        delete run.settledPendingDelivery;
        run.over = true;
        run.pendingEncounter = null;
        persist();
        renderHud();
        renderMap();
        playSfx('bondOk');
        setToast('已写入输入框');
        closeDrawer();
        if (wildFs) setWildFs(false);
        return;
      }
      if (run.settledPendingDelivery) return;
      if (el.hasAttribute('data-w-reroll')) {
        if (run.over || run.pendingEncounter || Object.values(run.realDelta || {}).some(function (n) { return n < 0; })) return;
        run = E.createRun(spec, opts.team || [], { season: opts.season, slot: opts.slot, avoidMutator: run.mutator.id, realBag: opts.realBag, allowEmptyTeam: opts.allowEmptyTeam });
        closeDrawer(); resetCamera(); renderHud(); renderMap();
        setToast('已重新生成区域：' + run.mutator.name);
        return;
      }
      if (el.hasAttribute('data-w-mut')) {
        openDrawer('', '本次探索规则', run.mutator.name,
          '<p class="p12-w-drdesc">' + esc(run.mutator.detail) + '</p>');
        return;
      }
      if (run.over) {
        setToast('本次探索已结束，点击「撤离」可再次查看结算');
        return;
      }
      if (el.hasAttribute('data-w-resume-enc')) {
        var pe = run.pendingEncounter;
        var pn = pe && E.byId(run, pe.nodeId);
        if (!pn) { run.pendingEncounter = null; renderResumeBar(); return; }
        if (pe.kind === 'tame' && pe.tame) { activeTame = pe.tame; drawTameDrawer(pn.id); }
        else launchWildCombat(pn, pe.battleState || null);
        return;
      }
      if (el.hasAttribute('data-w-member')) {
        openSquadCareDrawer(el.getAttribute('data-w-member'));
        return;
      }
      if (el.hasAttribute('data-w-bagitem')) {
        openSquadCareDrawer(run.leadId, el.getAttribute('data-w-bagitem'));
        return;
      }
      if (el.hasAttribute('data-w-setlead')) {
        var rl = E.setLead(run, el.getAttribute('data-w-setlead'));
        if (rl.ok) {
          playSfx('move');
          setToast('现在由' + rl.lead.nick + '带路' + (rl.lead.tag ? '：' + rl.lead.tag : ''));
          renderHud(); renderMap();
          openSquadCareDrawer(rl.lead.id);
        }
        return;
      }
      if (el.hasAttribute('data-w-useitem')) {
        var uiParts = el.getAttribute('data-w-useitem').split(':');
        if (typeof E.useWildItem === 'function') {
          var ur = E.useWildItem(run, uiParts[0], uiParts[1]);
          if (ur && ur.ok) {
            playSfx('heal');
            setToast(ur.note);
            renderHud();
            openSquadCareDrawer(uiParts[1]);
          } else {
            setToast((ur && ur.reason) || '当前无需使用');
          }
        }
        return;
      }
      if (el.hasAttribute('data-w-craft')) {
        var sp = run.specialties;
        var ok = E.canCraftBait(run);
        openDrawer('gather', '调配', '夜光甜果饵',
          '<p class="p12-w-drdesc">要 ' + esc(sp[0]) + ' 和 ' + esc(sp[1]) + ' 各 1 份。投喂野生异兽，信任提升幅度最大。</p>' +
          '<div class="p12-w-btns"><button type="button" class="p12-w-act pri" ' + (ok ? '' : 'disabled') + ' data-w-docraft><strong>' + (ok ? '制作 1 份' : '材料不够') + '</strong></button></div>');
        return;
      }
      if (el.hasAttribute('data-w-docraft')) {
        if (E.craftBait(run).ok) { playSfx('craft'); setToast('已制成夜光甜果饵 ×1'); renderHud(); closeDrawer(); }
        return;
      }
      if (el.hasAttribute('data-w-nid')) {
        var n = E.byId(run, el.getAttribute('data-w-nid'));
        if (!n) return;
        if (n.kind === 'dot') {
          var mv = E.moveTo(run, n.id);
          if (!mv.ok) { setToast(mv.reason); return; }
          playSfx('move');
          if (mv.events.length) setToast(mv.events[0]);
          routeIds = [];
          renderHud(); renderMap(); closeDrawer(); checkAutoEnd();
          return;
        }
        selId = n.id; openPreview(n);
        return;
      }
      if (el.hasAttribute('data-w-trigger')) {
        var tn0 = E.byId(run, el.getAttribute('data-w-trigger'));
        if (tn0) triggerNode(tn0);
        return;
      }
      if (el.hasAttribute('data-w-go')) {
        var nid = el.getAttribute('data-w-go');
        var mv2 = E.moveTo(run, nid);
        if (!mv2.ok) { setToast(mv2.reason); return; }
        playSfx(mv2.isNew ? 'reveal' : 'move');
        if (mv2.events.length) setToast(mv2.events[0]);
        routeIds = [];
        renderHud(); renderMap();
        if (mv2.shouldTrigger) triggerNode(mv2.node);
        else { closeDrawer(); checkAutoEnd(); }
        return;
      }
      if (el.hasAttribute('data-w-boss-tame')) {
        var bnT = E.byId(run, el.getAttribute('data-w-boss-tame'));
        if (bnT) {
          activeTame = E.createTame(Object.assign({ isBoss: true }, bnT.mon || {}), run);
          drawTameDrawer(bnT.id);
        }
        return;
      }
      if (el.hasAttribute('data-w-boss-fight')) {
        var bnF = E.byId(run, el.getAttribute('data-w-boss-fight'));
        if (bnF) launchWildCombat(bnF);
        return;
      }
      if (el.hasAttribute('data-w-tame-fight')) {
        var tnF = E.byId(run, el.getAttribute('data-w-tame-fight'));
        activeTame = null;
        if (tnF) launchWildCombat(tnF);
        return;
      }
      if (el.hasAttribute('data-w-gather')) {
        var gr = E.resolveGather(run, el.getAttribute('data-w-gather'));
        playSfx(gr.note && /脚印/.test(gr.note) ? 'clue' : 'gather');
        setToast(gr.note || ('获得 ' + gr.items.join('、') + '，各 ' + gr.qty + ' 份'));
        renderHud(); closeDrawer(); checkAutoEnd();
        return;
      }
      if (el.hasAttribute('data-w-ev')) {
        var parts = el.getAttribute('data-w-ev').split(':');
        var er = E.resolveEvent(run, parts[1], parts[0]);
        playSfx(er.note && /脚印/.test(er.note) ? 'clue' : 'gather');
        setToast(er.note || '已获得');
        renderHud(); closeDrawer(); checkAutoEnd();
        return;
      }
      if (el.hasAttribute('data-w-shop')) {
        var sp2 = el.getAttribute('data-w-shop').split(':');
        var arg = sp2[0] === 'skip' ? false : Number(sp2[0]);
        var mr = E.resolveMerchant(run, sp2[1], arg);
        playSfx(arg === false ? 'move' : 'craft');
        setToast((mr && mr.note) || (arg === false ? '交易结束' : '兑换完成'));
        renderHud(); closeDrawer(); checkAutoEnd();
        return;
      }
      if (el.hasAttribute('data-w-camp')) {
        var cp = el.getAttribute('data-w-camp').split(':');
        var mode = cp.length >= 2 ? cp[0] : 'rest';
        var cid = cp.length >= 2 ? cp[1] : cp[0];
        var cr = E.resolveCamp(run, cid, mode);
        playSfx(mode === 'scout' ? 'reveal' : 'heal');
        setToast((cr && cr.note) || (mode === 'train' ? '训练完成' : (mode === 'scout' ? '已揭示附近地点' : '休息完成，全队体力 +30，行动力 +2')));
        renderHud(); renderMap(); closeDrawer();
        return;
      }
      if (el.hasAttribute('data-w-bact') && activeBattle) {
        var bmode = el.getAttribute('data-w-bact');
        var lead = run.team.find(function (m) { return m.id === run.leadId; });
        var dmg = bmode === 'heavy' ? 42 : 26;
        var taken = Math.round((bmode === 'heavy' ? 18 : 9) * (lead.passiveCode === 'guard' ? 0.75 : 1) * (run.rainy ? 1.25 : 1));
        activeBattle.hp = Math.max(0, activeBattle.hp - dmg);
        lead.hp = Math.max(10, lead.hp - taken);
        renderHud();
        if (activeBattle.hp <= 0) {
          var ar = E.applyBattleResult(run, activeBattle.node.id, { won: true });
          renderHud();
          openDrawer(activeBattle.node.type, '战斗胜利', activeBattle.name + ' 已信服',
            '<p class="p12-w-drdesc">目标没有逃离，仍在注视着你。获得「' + esc(ar.loot) + '」。</p>' +
            '<div class="p12-w-btns">' +
              '<button type="button" class="p12-w-act pri" data-w-btotame="' + esc(activeBattle.node.id) + '"><strong>接近并尝试结契</strong></button>' +
              '<button type="button" class="p12-w-act" data-w-clear="' + esc(activeBattle.node.id) + '"><strong>放归，继续前进</strong></button>' +
            '</div>');
        } else {
          activeBattle.msg = lead.nick + '打出 ' + dmg + ' 点伤害，承受 ' + taken + ' 点。';
          drawFallbackBattle(activeBattle.node);
        }
        return;
      }
      if (el.hasAttribute('data-w-btotame')) {
        var bn = E.byId(run, el.getAttribute('data-w-btotame'));
        activeTame = E.createTame(Object.assign({ fromBattle: true, isBoss: bn.type === 'boss' }, bn.mon || {}), run);
        drawTameDrawer(bn.id);
        return;
      }
      if (el.hasAttribute('data-w-clear')) {
        run.pendingEncounter = null;
        var cn = E.markCleared(run, el.getAttribute('data-w-clear'));
        if (cn) { playSfx('clue'); setToast(cn); }
        renderHud(); closeDrawer(); checkAutoEnd();
        return;
      }
      if (el.hasAttribute('data-w-tact') && activeTame) {
        var curN = E.byId(run, (run.pendingEncounter && run.pendingEncounter.nodeId) || run.curId);
        lastTact = el.getAttribute('data-w-tact');
        var tr = E.stepTame(activeTame, lastTact, run);
        if (tr && tr.bonded) playSfx('bondOk');
        else if (tr && tr.ended) playSfx('tameBad');
        else playSfx('tameGood');
        renderHud();
        drawTameDrawer(curN ? curN.id : run.curId);
        return;
      }
      if (el.hasAttribute('data-w-tame-done')) {
        run.pendingEncounter = null;
        activeTame = null;
        var tn = E.markCleared(run, el.getAttribute('data-w-tame-done'));
        if (tn) { playSfx('clue'); setToast(tn); }
        renderHud(); closeDrawer(); checkAutoEnd();
        return;
      }
    });

    function destroy() {
      destroyed = true;
      clearTimeout(autoEndTimer);
      if (cam.raf && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(cam.raf);
      if (ro) { try { ro.disconnect(); } catch (e) {} ro = null; }
      try { (hostEl.ownerDocument || document).removeEventListener('keydown', onWildKeydown); } catch (e) {}
      if (wildFsWrap) { try { wildFsWrap.remove(); } catch (e) {} wildFsWrap = null; }
      if (wildFsPlaceholder) { try { wildFsPlaceholder.remove(); } catch (e) {} wildFsPlaceholder = null; }
    }

    renderHud(); renderMap(); resetCamera();
    if (run.settledPendingDelivery) { lockDelivery(); openSummary(); }
    if (opts.fullscreen) setWildFs(true);
    return {
      getRun: function () { return run; },
      close: closeDrawer,
      destroy: destroy,
      refreshArtwork: renderHud,
      isFullscreen: function () { return wildFs; },
      setFullscreen: setWildFs,
      setZoom: function (z) { zoomAt(z); return cam.zoom; },
      getZoom: function () { return cam.zoom; },
      resetCamera: resetCamera
    };
  }

  // ---------- 正文里单独出现的安抚 ----------
  function mountTame(hostEl, spec, opts) {
    ensureStyle();
    opts = opts || {}; artFn = opts.artOf || artFn;
    var E = root.P12WildEngine;
    if (!E) {
      hostEl.innerHTML = '<div class="p12-wild-off">安抚模块未载入，请刷新页面后重试</div>';
      return null;
    }
    spec = spec && typeof spec === 'object' ? spec : {};
    var target = (spec['目标'] && typeof spec['目标'] === 'object')
      ? spec['目标']
      : ((spec.target && typeof spec.target === 'object') ? spec.target : spec);
    var normSpec = {
      species: target['物种'] || target.species || target.name || (typeof spec.目标 === 'string' && spec.目标) || '野生异兽',
      isBoss: !!(target.isBoss || target.BOSS),
      stage: target['阶段'] || target.stage || '幼年期Ⅱ',
      lv: target.Lv ?? target.lv ?? target.level ?? target.等级,
      types: Array.isArray(target['属性'] || target.types)
        ? (target['属性'] || target.types)
        : String(target['属性'] || target.type || '一般').split(/[\/、,，\s]+/).filter(Boolean),
      trait: target['性情'] || target['特性'] || target.trait || '警惕胆小',
      fromBattle: !!(target.fromBattle || target['来源'] === '打服' || target['状态'] === '打服' || target.status === '打服'),
      status: target['状态'] || target.status || '',
      habit: target['习性'] || target.habit || target.hint || spec.hint || '它正谨慎地打量你的动作。'
    };
    var team = typeof E.normTeam === 'function'
      ? E.normTeam(opts.team || [], { allowEmptyTeam: opts.allowEmptyTeam })
      : (Array.isArray(opts.team) ? opts.team : []).map(function (b, i) {
          var nick = (b && (b.nick || b['昵称'] || b.species || b['物种'] || b.name)) || ('搭档' + (i + 1));
          var types = Array.isArray(b && b.types) ? b.types : (Array.isArray(b && b['属性']) ? b['属性'] : ['一般']);
          return { id: String((b && b.id) || ('m' + i)), nick: nick, types: types, passiveCode: b && b.passiveCode || '' };
        });
    var fakeBag = {};
    if (Array.isArray(opts.bag)) {
      opts.bag.forEach(function (it) { if (it && it.name && (it.qty == null || Number(it.qty) > 0)) fakeBag[it.name] = (fakeBag[it.name] || 0) + (it.qty == null ? 1 : Number(it.qty)); });
    } else if (opts.bag && typeof opts.bag === 'object') {
      Object.keys(opts.bag).forEach(function (k) { if (Number(opts.bag[k] || 0) > 0) fakeBag[k] = Number(opts.bag[k]); });
    }
    var fakeRun = {
      team: team,
      leadId: team[0]?.id || null,
      bag: fakeBag,
      relics: [],
      bonded: [],
      highlights: [],
      rainy: /雨/.test(String(spec['天气'] || spec.weather || ''))
    };
    var saveKey = opts.saveKey || null;
    var tame = null;
    var parsed = opts.savedSession;
    if (parsed === undefined && saveKey) {
      try { parsed = JSON.parse(localStorage.getItem(saveKey)); } catch (e) {}
    }
    if (parsed && parsed.tame && parsed.tame.species) {
      tame = parsed.tame;
      if (parsed.bag) fakeRun.bag = parsed.bag;
      if (parsed.leadId) fakeRun.leadId = parsed.leadId;
    }
    validateLead(fakeRun);
    if (!tame) {
      tame = E.createTame(normSpec, fakeRun);
      if (typeof target.trust === 'number' && Number.isFinite(target.trust)) tame.trust = Math.max(0, Math.min(100, target.trust));
      if (typeof target.alert === 'number' && Number.isFinite(target.alert)) tame.alert = Math.max(0, Math.min(100, target.alert));
      if (target.mood && !spec.hint) tame.mood = String(target.mood);
    }
    var toastMsg = '';
    var toastTimer = null;
    if (opts.heroArt) new root.Image().src = opts.heroArt;

    function persist() {
      var snapshot = { tame: tame, bag: fakeRun.bag, leadId: fakeRun.leadId };
      if (opts.saveSession) return opts.saveSession(snapshot);
      if (!saveKey) return;
      try { localStorage.setItem(saveKey, JSON.stringify(snapshot)); } catch (e) {}
    }
    function showToast(msg) {
      toastMsg = msg;
      render();
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toastMsg = ''; render(); }, 2200);
    }
    function render() {
      var lead = team.find(function (m) { return m.id === fakeRun.leadId; });
      var left = Math.max(0, (tame.maxRounds || 6) - (tame.round || 1) + 1);
      var canEscalate = team.length && !tame.submitted && !tame.settledPendingDelivery && tame.over && tame.outcome === '激怒转战' && typeof opts.onEscalationBattle === 'function';
      put(hostEl,
        '<div class="p12-tame-card">' + tameScene(tame, { bg: opts.bg, man: opts.heroArt, left: left, toast: toastMsg }) +
          '<div class="tm-body">' +
            (tame.over ? tameNext(tame) : '') +
            (!tame.over && team.length > 1 ? '<div class="p12-tame-partners"><span>派出伙伴</span>' + team.map(function (m) {
              var same = (m.types || []).some(function (tp) { return (tame.types || []).indexOf(tp) >= 0; });
              return '<button type="button" class="p12-w-pill-btn' + (m.id === lead.id ? ' on' : '') + '" data-tame-lead="' + esc(m.id) + '">' + esc(m.nick) + (same ? '（属性一致，信任额外 +10）' : '') + '</button>';
            }).join('') + '</div>' : '') +
            (tame.over
              ? '<div class="tm-acts is-over">' + (canEscalate ? '<button type="button" class="p12-w-act pri" data-tame-escalate><strong>迎战</strong></button>' : '') +
                  '<button type="button" class="p12-w-act' + (canEscalate ? '' : ' pri') + '" data-tame-send' + (tame.submitted || (tame.battleState && !tame.settledPendingDelivery) ? ' disabled' : '') + '><strong>' + (tame.submitted ? '已写入输入框' : '写入输入框，继续剧情') + '</strong></button></div>'
              : '<div class="tm-acts">' + tameActs(E, tame, fakeRun, lead, 'data-tame-act', 'p12-w-act') + '</div><button type="button" class="tm-quit" data-tame-send>结束安抚</button>') +
            (tame.log.length ? '<ol class="wd-log">' + tame.log.slice(-3).map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ol>' : '') +
          '</div></div>');
      bindArt(hostEl);
      fit(hostEl, '.tm-beast img');
    }

    var onTameClick = function (ev) {
      if ((tame.settledPendingDelivery || tame.submitted) && !ev.target.closest('[data-tame-send]')) return;
      var leadChip = ev.target.closest('[data-tame-lead]');
      if (leadChip) {
        fakeRun.leadId = leadChip.getAttribute('data-tame-lead');
        validateLead(fakeRun);
        persist();
        playSfx('move');
        render();
        return;
      }
      var actBtn = ev.target.closest('[data-tame-act]');
      if (actBtn) {
        if (actBtn.disabled) return;
        var was = { trust: tame.trust, alert: tame.alert }, r = E.stepTame(tame, actBtn.getAttribute('data-tame-act'), fakeRun);
        persist();
        if (r && !r.ok && r.reason) showToast(r.reason);
        else {
          if (r && r.bonded) playSfx('bondOk');
          else if (r && r.ended) playSfx('tameBad');
          else playSfx('tameGood');
          render();
          tameMove(hostEl, was, tame, actBtn.getAttribute('data-tame-act'), mateOf(team.find(function (m) { return m.id === fakeRun.leadId; })));
        }
        return;
      }
      if (ev.target.closest('[data-tame-escalate]') && typeof opts.onEscalationBattle === 'function') {
        if (!team.length || tame.submitted || tame.outcome !== '激怒转战') return;
        var field = spec.场地 || spec.field || {};
        var foe = {
          物种: tame.species, 昵称: target.昵称 || target.nick || tame.species,
          阶段: tame.stage, 属性: tame.types, Lv: tame.lv, 体力: target.体力 ?? target.hp ?? 100,
          招式: target.招式 || target.moves || tame.moves, BOSS: !!tame.isBoss, 驯兽师: '野生'
        };
        opts.onEscalationBattle({
          对方: [foe], 场地: typeof field === 'string' ? { 名: field } : field, 性质: '野生', 野生: true
        }, tame, function () { persist(); if (tame.submitted) render(); });
        return;
      }
      if (ev.target.closest('[data-tame-send]')) {
        if (tame.battleState && !tame.settledPendingDelivery) return;
        if (tame.submitted) { showToast('已写入'); return; }
        var preview = Object.assign({}, tame, { over: true, outcome: tame.outcome || '主动结束安抚' });
        var s = tame.settledPendingDelivery || E.buildTameSummary(preview);
        var ok = typeof opts.onFinish === 'function' ? opts.onFinish(s.capsule, s.payload, tame, function () {
          tame.over = true;
          tame.outcome = preview.outcome;
          persist();
          render();
        }) : true;
        if (ok === false) return;
        delete tame.settledPendingDelivery;
        delete tame.battleState;
        tame.over = true;
        tame.submitted = true;
        tame.outcome = preview.outcome;
        persist();
        playSfx('bondOk');
        render();
        showToast('已写入输入框');
      }
    };

    hostEl.addEventListener('click', onTameClick);
    render();
    return {
      getTame: function () { return tame; },
      refreshArtwork: render,
      destroy: function () {
        clearTimeout(toastTimer);
        hostEl.removeEventListener('click', onTameClick);
      }
    };
  }

  root.P12WildView = { mountWild: mountWild, mountWildBriefing: mountWildBriefing, mountTame: mountTame };
})(typeof window !== 'undefined' ? window : globalThis);

;
window.__p12WildLoaded=true;
;
})();