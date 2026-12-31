/* p12-wild-bundle.js — WT-v7 Wild Roguelike & Bond Runtime */
;
(function(){
;
var tag=document.currentScript;if(tag&&tag.dataset.p12Release&&tag.dataset.p12Release!==window.__p12CloudRelease)return;
;
if(window.__p12WildLoaded)return;
;
window.P12_WILD_CSS="/* ==========================================================================\r\n   hook/wild/wild.css — S4-B 晴空冰瓷白星轨测绘野外沙盘 & 双轨安抚观测仪\r\n   与 S4-B 手环及战斗台统一视觉母版（晴空冰瓷白玻璃 × 天青 #2FB5EC × 深海蓝字 #0F1E36 × 香槟金 #D9B36C）\r\n   零斜线假雨丝、零黑底大块、全容器流体自适应\r\n   ========================================================================== */\r\n.p12-wild-root {\r\n  --surface: rgba(248, 252, 255, 0.92);\r\n  --surface-solid: #ffffff;\r\n  --surface-soft: rgba(235, 245, 255, 0.92);\r\n  --ink: #0f1e36;\r\n  --ink-2: #475d7a;\r\n  --border: rgba(47, 181, 236, 0.36);\r\n  --border-strong: rgba(23, 105, 194, 0.50);\r\n  --sky: #1769c2;\r\n  --cyan: #2fb5ec;\r\n  --cyan-ice: #bae6fd;\r\n  --mint: #10b981;\r\n  --gold: #d9b36c;\r\n  --gold-bright: #f2d594;\r\n  --coral: #e11d48;\r\n  --hot: #e11d48;\r\n  --cta-grad: linear-gradient(100deg, #2fb5ec 0%, #5ac8f5 46%, #e8c57b 100%);\r\n  --shadow: 0 8px 22px rgba(23, 105, 194, 0.16), inset 0 1px 0 #ffffff;\r\n  --mono: \"DIN Alternate\", \"Bahnschrift\", \"JetBrains Mono\", Consolas, monospace;\r\n  --sans: \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei UI\", \"Noto Sans SC\", system-ui, sans-serif;\r\n  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);\r\n\r\n  position: relative;\r\n  width: 100%;\r\n  max-width: 1180px;\r\n  aspect-ratio: 16 / 9;\r\n  min-height: 500px;\r\n  max-height: 700px;\r\n  margin: 12px auto;\r\n  border-radius: 16px;\r\n  overflow: hidden;\r\n  overflow: clip;\r\n  border: 1.5px solid rgba(47, 181, 236, 0.45);\r\n  background: #eaf4ff;\r\n  color: var(--ink);\r\n  font-family: var(--sans);\r\n  box-shadow: 0 18px 42px rgba(23, 105, 194, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.85);\r\n  container-type: size;\r\n  isolation: isolate;\r\n  user-select: none;\r\n  box-sizing: border-box;\r\n}\r\n/* 野外沙盘一键全屏承载层（挂于 body，免疫聊天框祖先 transform/clip 裁切） */\r\n.p12-wild-fs-wrap {\r\n  position: fixed;\r\n  inset: 0;\r\n  z-index: 2147483640;\r\n  padding: 12px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  background: rgba(14, 34, 68, 0.42);\r\n  backdrop-filter: blur(8px);\r\n  -webkit-backdrop-filter: blur(8px);\r\n  box-sizing: border-box;\r\n}\r\n.p12-wild-root.is-fullscreen {\r\n  width: 100%;\r\n  height: 100%;\r\n  max-width: min(1600px, 100%);\r\n  max-height: min(940px, 100%);\r\n  aspect-ratio: auto;\r\n  min-height: 0;\r\n  margin: 0;\r\n}\r\n.p12-wild-fs-placeholder {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  padding: 12px 16px;\r\n  margin: 10px 0;\r\n  border-radius: 14px;\r\n  border: 1.5px solid rgba(47, 181, 236, 0.45);\r\n  background: linear-gradient(100deg, rgba(240, 249, 255, 0.96), rgba(254, 249, 231, 0.94));\r\n  color: #0f1e36;\r\n  font: 800 13px/1.3 \"PingFang SC\", \"Microsoft YaHei UI\", system-ui, sans-serif;\r\n  box-shadow: 0 8px 20px rgba(23, 105, 194, 0.12);\r\n}\r\n.p12-wild-fs-placeholder button {\r\n  padding: 6px 14px;\r\n  border-radius: 999px;\r\n  border: 1px solid #d9b36c;\r\n  background: linear-gradient(100deg, #2fb5ec 0%, #5ac8f5 46%, #e8c57b 100%);\r\n  color: #0f1e36;\r\n  font: 900 12px/1.2 \"PingFang SC\", \"Microsoft YaHei UI\", system-ui, sans-serif;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n}\r\n@media (max-width: 640px) {\r\n  .p12-wild-fs-wrap { padding: 6px; }\r\n  .p12-wild-root.is-fullscreen {\r\n    height: 100% !important;\r\n    max-height: 100% !important;\r\n    border-radius: 12px;\r\n  }\r\n}\r\n.p12-wild-root *, .p12-wild-root *::before, .p12-wild-root *::after {\r\n  box-sizing: border-box;\r\n}\r\n\r\n/* 1. 实景测绘底图 + 细等高测绘网格（彻底移除斜线假雨丝） */\r\n.p12-wild-bg {\r\n  position: absolute;\r\n  inset: -6px;\r\n  width: calc(100% + 12px);\r\n  height: calc(100% + 12px);\r\n  object-fit: cover;\r\n  z-index: 0;\r\n  pointer-events: none;\r\n  transition: transform 0.42s var(--ease-out), filter 0.45s ease;\r\n}\r\n.p12-wild-root.drawer-open .p12-wild-bg {\r\n  transform: translateX(-14px) scale(1.02);\r\n}\r\n.p12-wild-root.rainy .p12-wild-bg {\r\n  filter: brightness(0.94) saturate(1.08) hue-rotate(4deg);\r\n}\r\n.p12-wild-grid {\r\n  position: absolute;\r\n  inset: 0;\r\n  z-index: 1;\r\n  pointer-events: none;\r\n  opacity: 0.10;\r\n  background-image:\r\n    linear-gradient(to right, #1769c2 1px, transparent 1px),\r\n    linear-gradient(to bottom, #1769c2 1px, transparent 1px);\r\n  background-size: 56px 56px;\r\n}\r\n.p12-wild-rain {\r\n  display: none;\r\n}\r\n\r\n/* 2. 顶部 S4-B 晴空冰瓷白玻璃导航条 */\r\n.p12-wild-top {\r\n  position: absolute;\r\n  top: 0;\r\n  left: 0;\r\n  right: 0;\r\n  z-index: 25;\r\n  padding: 10px 16px 0;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  pointer-events: none;\r\n}\r\n.p12-wild-top > * {\r\n  pointer-events: auto;\r\n}\r\n.p12-w-grp {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  min-width: 0;\r\n}\r\n.p12-w-btn {\r\n  min-height: 36px;\r\n  padding: 0 13px;\r\n  background: var(--surface);\r\n  backdrop-filter: blur(12px);\r\n  -webkit-backdrop-filter: blur(12px);\r\n  border: 1px solid var(--border-strong);\r\n  border-radius: 10px;\r\n  color: var(--ink);\r\n  cursor: pointer;\r\n  font: 800 12px/1 var(--sans);\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  white-space: nowrap;\r\n  box-shadow: var(--shadow);\r\n  transition: border-color 0.16s, background-color 0.16s, transform 0.14s;\r\n}\r\n.p12-w-btn:hover {\r\n  border-color: var(--cyan);\r\n  background: #ffffff;\r\n  transform: translateY(-1px);\r\n}\r\n.p12-w-btn.sun {\r\n  background: var(--cta-grad);\r\n  border-color: var(--gold);\r\n  color: var(--ink);\r\n}\r\n\r\n.p12-w-zone {\r\n  padding: 5px 18px 6px;\r\n  background: var(--surface);\r\n  backdrop-filter: blur(12px);\r\n  -webkit-backdrop-filter: blur(12px);\r\n  border: 1px solid var(--gold);\r\n  border-bottom: 2.5px solid var(--cyan);\r\n  border-radius: 999px;\r\n  text-align: center;\r\n  flex: 0 1 auto;\r\n  min-width: 0;\r\n  max-width: clamp(160px, 28cqw, 260px);\r\n  box-shadow: var(--shadow);\r\n}\r\n.p12-w-zone b {\r\n  display: block;\r\n  font-size: clamp(13.5px, 1.55cqw, 17px);\r\n  font-weight: 900;\r\n  color: var(--ink);\r\n  letter-spacing: 0.04em;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n.p12-w-zone small {\r\n  display: block;\r\n  font: 700 10.5px/1.1 var(--mono);\r\n  color: var(--sky);\r\n  margin-top: 2px;\r\n  letter-spacing: 0.04em;\r\n}\r\n\r\n.p12-w-mut {\r\n  min-height: 36px;\r\n  padding: 3px 12px;\r\n  border-radius: 999px;\r\n  background: rgba(254, 249, 231, 0.95);\r\n  border: 1.5px solid var(--gold);\r\n  display: flex;\r\n  flex-direction: column;\r\n  justify-content: center;\r\n  cursor: pointer;\r\n  max-width: clamp(112px, 17cqw, 190px);\r\n  box-shadow: var(--shadow);\r\n  transition: transform 0.14s, border-color 0.16s;\r\n}\r\n.p12-w-mut:hover {\r\n  transform: translateY(-1px);\r\n}\r\n.p12-w-mut b {\r\n  font-size: 11px;\r\n  color: #854d0e;\r\n  font-weight: 900;\r\n  line-height: 1.15;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n.p12-w-mut span {\r\n  font-size: 10px;\r\n  color: #92400e;\r\n  font-weight: 700;\r\n  line-height: 1.15;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n.p12-wild-root.rainy .p12-w-mut {\r\n  background: rgba(224, 242, 254, 0.96);\r\n  border-color: var(--cyan);\r\n}\r\n.p12-wild-root.rainy .p12-w-mut b,\r\n.p12-wild-root.rainy .p12-w-mut span {\r\n  color: #075985;\r\n}\r\n\r\n/* 3. 顶栏清爽行动力胶囊（彻底不悬在地图上挡节点、绝不爆框） */\r\n.p12-w-ap-pill {\r\n  min-height: 36px;\r\n  padding: 0 12px;\r\n  border-radius: 999px;\r\n  background: rgba(250, 253, 255, 0.96);\r\n  border: 1.5px solid var(--cyan);\r\n  box-shadow: var(--shadow);\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  white-space: nowrap;\r\n}\r\n.p12-w-ap-pill .ap-l {\r\n  font-size: 11px;\r\n  font-weight: 800;\r\n  color: var(--sky);\r\n}\r\n.p12-w-ap-pill .ap-n {\r\n  font: 900 17px/1 var(--mono);\r\n  color: var(--ink);\r\n}\r\n.p12-w-ap-pill .ap-n.low {\r\n  color: var(--hot);\r\n}\r\n\r\n/* 顶部状态提示胶囊（清晰留白，绝不压地图节点） */\r\n.p12-w-toast {\r\n  position: absolute;\r\n  top: 56px;\r\n  left: 50%;\r\n  transform: translateX(-50%);\r\n  z-index: 22;\r\n  background: rgba(248, 252, 255, 0.92);\r\n  backdrop-filter: blur(10px);\r\n  -webkit-backdrop-filter: blur(10px);\r\n  color: var(--ink-2);\r\n  border: 1px solid var(--border);\r\n  border-radius: 999px;\r\n  padding: 4px 14px;\r\n  font-size: 11px;\r\n  font-weight: 800;\r\n  max-width: 72%;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  pointer-events: none;\r\n  box-shadow: 0 4px 12px rgba(23, 105, 194, 0.12);\r\n}\r\n\r\n/* 4. 中央星轨测绘路网 + 充裕留白安全区（top: 90px 绝不撞顶栏/提示条，支持 Pan & Zoom 零漂移） */\r\n.p12-w-viewport {\r\n  position: absolute;\r\n  top: 90px;\r\n  bottom: 62px;\r\n  left: 22px;\r\n  right: 22px;\r\n  z-index: 12;\r\n  overflow: hidden;\r\n  cursor: grab;\r\n  touch-action: pan-y;\r\n  transition: right 0.34s var(--ease-out), left 0.34s var(--ease-out);\r\n}\r\n.p12-w-viewport.is-dragging {\r\n  cursor: grabbing;\r\n  touch-action: none;\r\n}\r\n.p12-wild-root.is-fullscreen .p12-w-viewport {\r\n  touch-action: none;\r\n}\r\n.p12-wild-root.drawer-open .p12-w-viewport {\r\n  right: calc(min(344px, 33cqw) + 26px);\r\n}\r\n.p12-w-board {\r\n  position: absolute;\r\n  top: 0;\r\n  left: 0;\r\n  width: 100%;\r\n  height: 100%;\r\n  transform-origin: 0 0;\r\n  will-change: transform;\r\n}\r\n.p12-w-svg {\r\n  position: absolute;\r\n  inset: 0;\r\n  width: 100%;\r\n  height: 100%;\r\n  pointer-events: none;\r\n  overflow: visible;\r\n}\r\n.p12-w-svg path.w-route-flow {\r\n  animation: p12RouteDash 1.8s linear infinite;\r\n}\r\n@keyframes p12RouteDash {\r\n  to { stroke-dashoffset: -36; }\r\n}\r\n\r\n.p12-w-dot {\r\n  position: absolute;\r\n  transform: translate(-50%, -50%);\r\n  width: clamp(18px, 2.1cqw, 23px);\r\n  height: clamp(18px, 2.1cqw, 23px);\r\n  border-radius: 50%;\r\n  background: rgba(255, 255, 255, 0.96);\r\n  border: 2px solid var(--sky);\r\n  display: grid;\r\n  place-items: center;\r\n  cursor: pointer;\r\n  z-index: 14;\r\n  box-shadow: 0 4px 10px rgba(23, 105, 194, 0.24);\r\n  transition: transform 0.18s, border-color 0.18s, box-shadow 0.18s;\r\n}\r\n.p12-w-dot::after {\r\n  content: \"\";\r\n  width: 6px;\r\n  height: 6px;\r\n  border-radius: 50%;\r\n  background: var(--sky);\r\n}\r\n.p12-w-dot.reachable {\r\n  border-color: var(--gold);\r\n  background: #ffffff;\r\n  box-shadow: 0 0 0 4px rgba(47, 181, 236, 0.34), 0 0 14px rgba(242, 213, 148, 0.78);\r\n  transform: translate(-50%, -50%) scale(1.18);\r\n}\r\n.p12-w-dot.visited {\r\n  border-color: var(--cyan);\r\n  background: #e0f2fe;\r\n}\r\n\r\n.p12-w-node {\r\n  position: absolute;\r\n  transform: translate(-50%, -50%);\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  gap: 4px;\r\n  cursor: pointer;\r\n  z-index: 15;\r\n  transition: left 0.4s ease, top 0.4s ease, transform 0.18s var(--ease-out);\r\n}\r\n.p12-w-node:hover {\r\n  transform: translate(-50%, -54%) scale(1.07);\r\n}\r\n.p12-w-node.locked {\r\n  opacity: 0.88;\r\n  filter: saturate(0.75);\r\n}\r\n.p12-w-node.done .p12-w-orb {\r\n  filter: saturate(0.58) brightness(0.95);\r\n}\r\n\r\n.p12-w-orb {\r\n  position: relative;\r\n  width: clamp(44px, 5.2cqw, 60px);\r\n  height: clamp(44px, 5.2cqw, 60px);\r\n  border-radius: 50%;\r\n  padding: 3px;\r\n  background: rgba(255, 255, 255, 0.96);\r\n  border: 2px solid rgba(47, 181, 236, 0.72);\r\n  display: grid;\r\n  place-items: center;\r\n  box-shadow: 0 8px 20px rgba(23, 105, 194, 0.24);\r\n  transition: transform 0.18s var(--ease-out), border-color 0.18s, box-shadow 0.18s;\r\n}\r\n.p12-w-node.type-boss .p12-w-orb {\r\n  width: clamp(52px, 6.2cqw, 70px);\r\n  height: clamp(52px, 6.2cqw, 70px);\r\n  border-color: var(--gold);\r\n  border-width: 2.5px;\r\n}\r\n.p12-w-orb img {\r\n  width: 100%;\r\n  height: 100%;\r\n  object-fit: cover;\r\n  border-radius: 50%;\r\n  display: block;\r\n}\r\n.p12-w-node.reachable .p12-w-orb,\r\n.p12-w-node.current .p12-w-orb {\r\n  border-color: var(--gold);\r\n  background: #ffffff;\r\n  animation: p12NodePulse 1.8s ease-in-out infinite;\r\n}\r\n@keyframes p12NodePulse {\r\n  0%, 100% {\r\n    box-shadow: 0 0 0 3px rgba(47, 181, 236, 0.45), 0 0 18px rgba(242, 213, 148, 0.75), 0 8px 20px rgba(23, 105, 194, 0.26);\r\n  }\r\n  50% {\r\n    box-shadow: 0 0 0 8px rgba(47, 181, 236, 0.18), 0 0 28px rgba(242, 213, 148, 0.95), 0 8px 20px rgba(23, 105, 194, 0.26);\r\n  }\r\n}\r\n.p12-w-node.selected .p12-w-orb {\r\n  border-color: var(--sky);\r\n  box-shadow: 0 0 0 4px rgba(47, 181, 236, 0.44), 0 10px 24px rgba(23, 105, 194, 0.30);\r\n  transform: scale(1.08);\r\n}\r\n\r\n.p12-w-chk {\r\n  position: absolute;\r\n  bottom: -2px;\r\n  right: -2px;\r\n  width: 20px;\r\n  height: 20px;\r\n  border-radius: 50%;\r\n  background: var(--mint);\r\n  color: #ffffff;\r\n  font-size: 11px;\r\n  font-weight: 900;\r\n  display: grid;\r\n  place-items: center;\r\n  border: 2px solid #ffffff;\r\n}\r\n.p12-w-clue {\r\n  position: absolute;\r\n  top: -4px;\r\n  right: -4px;\r\n  width: 20px;\r\n  height: 20px;\r\n  border-radius: 50%;\r\n  background: var(--gold-bright);\r\n  color: var(--ink);\r\n  font-size: 11px;\r\n  font-weight: 900;\r\n  display: grid;\r\n  place-items: center;\r\n  border: 1.5px solid #ffffff;\r\n}\r\n.p12-w-cap {\r\n  padding: 2px 9px;\r\n  border-radius: 999px;\r\n  background: rgba(250, 253, 255, 0.95);\r\n  border: 1px solid var(--border-strong);\r\n  color: var(--ink);\r\n  font-size: clamp(10px, 1.1cqw, 11.5px);\r\n  font-weight: 800;\r\n  white-space: nowrap;\r\n  box-shadow: 0 4px 10px rgba(23, 105, 194, 0.18);\r\n}\r\n.p12-w-node.selected .p12-w-cap,\r\n.p12-w-node.current .p12-w-cap {\r\n  background: var(--cta-grad);\r\n  border-color: var(--gold);\r\n  color: var(--ink);\r\n}\r\n\r\n.p12-w-pin {\r\n  position: absolute;\r\n  transform: translate(16px, -50%);\r\n  z-index: 22;\r\n  pointer-events: none;\r\n  transition: left 0.36s var(--ease-out), top 0.36s var(--ease-out);\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 3px;\r\n  animation: p12PinBob 1.8s ease-in-out infinite;\r\n}\r\n.p12-w-pin:not(.is-dot) {\r\n  transform: translate(34px, -50%);\r\n}\r\n.p12-w-pin.flip-left {\r\n  transform: translate(calc(-100% - 16px), -50%);\r\n}\r\n.p12-w-pin.flip-left:not(.is-dot) {\r\n  transform: translate(calc(-100% - 34px), -50%);\r\n}\r\n@keyframes p12PinBob {\r\n  0%, 100% { margin-top: 0; }\r\n  50% { margin-top: -3px; }\r\n}\r\n.p12-w-pin span {\r\n  display: inline-block;\r\n  padding: 2px 8px;\r\n  border-radius: 999px;\r\n  background: var(--cta-grad);\r\n  border: 1.5px solid #ffffff;\r\n  color: var(--ink);\r\n  font: 900 10px/1.2 var(--mono);\r\n  letter-spacing: 0.06em;\r\n  white-space: nowrap;\r\n  box-shadow: 0 4px 12px rgba(23, 105, 194, 0.32);\r\n}\r\n.p12-w-pin svg {\r\n  order: -1;\r\n  width: 12px;\r\n  height: 12px;\r\n  transform: rotate(90deg);\r\n  filter: drop-shadow(0 2px 4px rgba(23, 105, 194, 0.36));\r\n}\r\n.p12-w-pin.flip-left svg {\r\n  order: 1;\r\n  transform: rotate(-90deg);\r\n}\r\n\r\n/* 5. 底部 S4-B 晴空冰瓷白玻璃收获与先导小队栏 */\r\n.p12-wild-bot {\r\n  position: absolute;\r\n  left: 0;\r\n  right: 0;\r\n  bottom: 0;\r\n  min-height: 54px;\r\n  z-index: 26;\r\n  background: rgba(248, 252, 255, 0.94);\r\n  backdrop-filter: blur(12px);\r\n  -webkit-backdrop-filter: blur(12px);\r\n  border-top: 1.5px solid var(--border);\r\n  padding: 7px 16px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  color: var(--ink);\r\n  box-shadow: 0 -4px 16px rgba(23, 105, 194, 0.10);\r\n}\r\n.p12-w-bsec {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  min-width: 0;\r\n}\r\n.p12-w-meta {\r\n  display: inline-flex;\r\n  align-items: baseline;\r\n  gap: 4px;\r\n  padding-right: 10px;\r\n  border-right: 1px solid rgba(23, 105, 194, 0.20);\r\n  flex-shrink: 0;\r\n  white-space: nowrap;\r\n}\r\n.p12-w-meta span {\r\n  font-size: 12px;\r\n  color: var(--ink-2);\r\n  font-weight: 800;\r\n}\r\n.p12-w-meta b {\r\n  font: 900 15px/1 var(--mono);\r\n  color: var(--sky);\r\n}\r\n\r\n.p12-w-loot {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  overflow-x: auto;\r\n  max-width: 46cqw;\r\n  scrollbar-width: none;\r\n}\r\n.p12-w-loot::-webkit-scrollbar { display: none; }\r\n.p12-w-slot {\r\n  min-height: 32px;\r\n  padding: 0 11px;\r\n  border-radius: 999px;\r\n  background: var(--surface-soft);\r\n  border: 1px solid var(--border);\r\n  color: var(--ink);\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  font-size: 11.5px;\r\n  font-weight: 800;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n  flex-shrink: 0;\r\n  transition: border-color 0.15s, background-color 0.15s;\r\n}\r\n.p12-w-slot:hover {\r\n  border-color: var(--cyan);\r\n  background: #ffffff;\r\n}\r\n.p12-w-slot.relic {\r\n  background: #fef3c7;\r\n  border-color: var(--gold);\r\n  color: #854d0e;\r\n}\r\n.p12-w-slot.craft {\r\n  background: var(--cta-grad);\r\n  color: var(--ink);\r\n  border-color: var(--gold);\r\n  font-weight: 900;\r\n}\r\n\r\n.p12-w-squad {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n  overflow-x: auto;\r\n  scrollbar-width: none;\r\n}\r\n.p12-w-squad::-webkit-scrollbar { display: none; }\r\n.p12-w-sq {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n  padding: 4px 10px 4px 7px;\r\n  background: #ffffff;\r\n  border: 1px solid var(--border);\r\n  border-radius: 10px;\r\n  color: var(--ink);\r\n  cursor: pointer;\r\n  min-width: 84px;\r\n  flex-shrink: 0;\r\n  transition: border-color 0.15s, background-color 0.15s, box-shadow 0.15s;\r\n}\r\n.p12-w-sq.lead {\r\n  border-color: var(--cyan);\r\n  background: #eaf6ff;\r\n  box-shadow: 0 0 0 2px rgba(242, 213, 148, 0.72);\r\n}\r\n.p12-w-sq img.sq-ico {\r\n  width: 30px;\r\n  height: 30px;\r\n  border-radius: 6px;\r\n  object-fit: contain;\r\n  background: #f0f8ff;\r\n  flex: none;\r\n}\r\n.p12-w-sq .sq-info {\r\n  min-width: 58px;\r\n  flex: 1;\r\n}\r\n.p12-w-sq .st {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: baseline;\r\n  font-size: 11px;\r\n  font-weight: 800;\r\n  gap: 5px;\r\n  white-space: nowrap;\r\n  color: var(--ink);\r\n}\r\n.p12-w-sq .st em {\r\n  font: 700 10px/1 var(--mono);\r\n  font-style: normal;\r\n  color: var(--sky);\r\n}\r\n.p12-w-sq.lead .st em {\r\n  color: #854d0e;\r\n}\r\n.p12-w-sq .sh {\r\n  height: 4px;\r\n  background: rgba(15, 30, 54, 0.12);\r\n  border-radius: 99px;\r\n  overflow: hidden;\r\n  margin-top: 3px;\r\n}\r\n.p12-w-sq .sh i {\r\n  display: block;\r\n  height: 100%;\r\n  background: var(--mint);\r\n  border-radius: 99px;\r\n  transition: width 0.25s;\r\n}\r\n.p12-w-sq .sh i.low {\r\n  background: var(--hot);\r\n}\r\n\r\n/* 6. 右侧悬浮圆角 S4-B 晴空冰瓷白详情抽屉 */\r\n.p12-w-drawer {\r\n  position: absolute;\r\n  top: 64px;\r\n  right: 16px;\r\n  bottom: 66px;\r\n  width: min(344px, 33cqw);\r\n  min-width: 278px;\r\n  z-index: 30;\r\n  pointer-events: none;\r\n  padding: 16px 18px;\r\n  border-radius: 16px;\r\n  background: linear-gradient(155deg, rgba(251, 254, 255, 0.96), rgba(235, 246, 255, 0.94));\r\n  backdrop-filter: blur(14px);\r\n  -webkit-backdrop-filter: blur(14px);\r\n  border: 1.5px solid var(--gold);\r\n  box-shadow: 0 18px 40px rgba(23, 105, 194, 0.22), inset 0 1px 0 #ffffff;\r\n  color: var(--ink);\r\n  transform: translateX(14px);\r\n  opacity: 0;\r\n  visibility: hidden;\r\n  transition: transform 0.28s var(--ease-out), opacity 0.22s ease, visibility 0.22s ease;\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n.p12-w-drawer.open {\r\n  transform: translateX(0);\r\n  opacity: 1;\r\n  visibility: visible;\r\n  pointer-events: auto;\r\n}\r\n.p12-w-drhd {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 11px;\r\n}\r\n.p12-w-drico {\r\n  width: 46px;\r\n  height: 46px;\r\n  border-radius: 50%;\r\n  border: 2px solid var(--gold);\r\n  background: #eaf4ff;\r\n  object-fit: cover;\r\n  flex-shrink: 0;\r\n}\r\n.p12-w-drtitles {\r\n  min-width: 0;\r\n  flex: 1;\r\n}\r\n.p12-w-drk {\r\n  font: 800 10.5px/1 var(--mono);\r\n  letter-spacing: 0.08em;\r\n  color: var(--sky);\r\n  margin-bottom: 4px;\r\n}\r\n.p12-w-drt {\r\n  margin: 0;\r\n  font-size: 16.5px;\r\n  font-weight: 900;\r\n  line-height: 1.25;\r\n  color: var(--ink);\r\n}\r\n.p12-w-drx {\r\n  margin-left: auto;\r\n  width: 30px;\r\n  height: 30px;\r\n  border-radius: 8px;\r\n  background: #ffffff;\r\n  border: 1px solid var(--border-strong);\r\n  color: var(--ink);\r\n  cursor: pointer;\r\n  font-weight: 900;\r\n  flex-shrink: 0;\r\n  transition: border-color 0.15s, background-color 0.15s;\r\n}\r\n.p12-w-drx:hover {\r\n  border-color: var(--coral);\r\n  background: #ffe4e6;\r\n  color: #9f1239;\r\n}\r\n.p12-w-drln {\r\n  height: 1px;\r\n  margin: 11px 0;\r\n  background: linear-gradient(90deg, rgba(217, 179, 108, 0.72), rgba(47, 181, 236, 0.36) 55%, transparent);\r\n}\r\n.p12-w-drbd {\r\n  flex: 1;\r\n  overflow-y: auto;\r\n  padding-right: 2px;\r\n}\r\n.p12-w-drdesc {\r\n  font-size: 12.5px;\r\n  line-height: 1.62;\r\n  color: var(--ink-2);\r\n  font-weight: 600;\r\n  margin: 0 0 11px;\r\n}\r\n.p12-w-pills {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n  margin: 0 0 12px;\r\n}\r\n.p12-w-pill {\r\n  padding: 3px 10px;\r\n  border-radius: 999px;\r\n  background: #e0f2fe;\r\n  border: 1px solid var(--border);\r\n  font-size: 11px;\r\n  font-weight: 800;\r\n  color: #075985;\r\n}\r\n\r\n.p12-w-btns {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n}\r\n.p12-w-act {\r\n  width: 100%;\r\n  min-height: 43px;\r\n  text-align: left;\r\n  padding: 8px 12px;\r\n  border-radius: 10px;\r\n  cursor: pointer;\r\n  background: #ffffff;\r\n  border: 1px solid var(--border-strong);\r\n  color: var(--ink);\r\n  font-family: var(--sans);\r\n  box-shadow: 0 2px 8px rgba(23, 105, 194, 0.08);\r\n  transition: border-color 0.15s, background-color 0.15s, transform 0.12s;\r\n}\r\n.p12-w-act:hover:not(:disabled) {\r\n  background: #f0f9ff;\r\n  border-color: var(--cyan);\r\n  transform: translateY(-1px);\r\n}\r\n.p12-w-act.pri {\r\n  background: var(--cta-grad);\r\n  border: 1.5px solid var(--gold);\r\n  color: var(--ink);\r\n  text-align: center;\r\n  font-weight: 900;\r\n  font-size: 13px;\r\n  box-shadow: 0 6px 16px rgba(23, 105, 194, 0.20);\r\n}\r\n.p12-w-act:disabled {\r\n  opacity: 0.48;\r\n  cursor: not-allowed;\r\n  transform: none;\r\n}\r\n.p12-w-act strong {\r\n  display: block;\r\n  font-size: 12.5px;\r\n  font-weight: 900;\r\n  color: var(--ink);\r\n}\r\n.p12-w-act span {\r\n  display: block;\r\n  font-size: 11px;\r\n  color: var(--ink-2);\r\n  font-weight: 600;\r\n  margin-top: 2px;\r\n}\r\n\r\n.p12-w-meters {\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 8px;\r\n  margin-bottom: 10px;\r\n}\r\n.p12-w-meter {\r\n  background: #ffffff;\r\n  border: 1px solid var(--border);\r\n  border-radius: 10px;\r\n  padding: 7px 9px;\r\n}\r\n.p12-w-mhd {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  font-size: 11px;\r\n  font-weight: 800;\r\n  color: var(--ink);\r\n  margin-bottom: 5px;\r\n}\r\n.p12-w-mtr {\r\n  height: 6px;\r\n  border-radius: 99px;\r\n  background: rgba(15, 30, 54, 0.10);\r\n  overflow: hidden;\r\n}\r\n.p12-w-mtr i {\r\n  display: block;\r\n  height: 100%;\r\n  border-radius: 99px;\r\n  transition: width 0.25s;\r\n}\r\n.p12-w-quote {\r\n  padding: 8px 11px;\r\n  border-radius: 9px;\r\n  background: #eef6ff;\r\n  border: 1px solid var(--border);\r\n  display: flex;\r\n  justify-content: space-between;\r\n  align-items: center;\r\n  gap: 8px;\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n  line-height: 1.55;\r\n  color: var(--ink);\r\n  margin-bottom: 10px;\r\n}\r\n.p12-w-json {\r\n  background: #f4f9ff;\r\n  border: 1px solid var(--border);\r\n  border-radius: 10px;\r\n  color: #075985;\r\n  padding: 10px;\r\n  font: 600 10.5px/1.45 var(--mono);\r\n  overflow: auto;\r\n  max-height: 150px;\r\n  user-select: text;\r\n}\r\n\r\n/* 7. 手机竖屏 / 窄容器（≤700px）紧凑适配，0 横向溢出 */\r\n@container (max-width: 700px) {\r\n  .p12-wild-top {\r\n    flex-wrap: wrap;\r\n    padding: 7px 8px 0;\r\n    justify-content: space-between;\r\n    gap: 5px;\r\n  }\r\n  .p12-w-zone {\r\n    order: -1;\r\n    width: 100%;\r\n    max-width: none;\r\n    padding: 5px 14px 6px;\r\n  }\r\n  .p12-w-mut {\r\n    max-width: 155px;\r\n    min-height: 32px;\r\n    padding: 2px 10px;\r\n  }\r\n  .p12-w-btn {\r\n    min-height: 32px;\r\n    padding: 0 9px;\r\n    font-size: 11px;\r\n  }\r\n  .p12-w-toast {\r\n    top: 86px;\r\n    left: 10px;\r\n    right: 10px;\r\n    transform: none;\r\n    max-width: none;\r\n    font-size: 10.5px;\r\n    padding: 4px 10px;\r\n    text-align: center;\r\n  }\r\n  .p12-w-ap-pill {\r\n    min-height: 32px;\r\n    padding: 0 9px;\r\n    gap: 4px;\r\n  }\r\n  .p12-w-ap-pill .ap-l { font-size: 10.5px; }\r\n  .p12-w-ap-pill .ap-n { font-size: 15px; }\r\n  .p12-wild-root.drawer-open .p12-w-viewport { right: 6px; }\r\n  .p12-w-viewport {\r\n    top: 118px;\r\n    bottom: 54px;\r\n    left: 6px;\r\n    right: 6px;\r\n  }\r\n  .p12-w-orb { width: 42px; height: 42px; }\r\n  .p12-w-node.type-boss .p12-w-orb { width: 48px; height: 48px; }\r\n  .p12-w-cap { font-size: 9.5px; padding: 1px 6px; }\r\n  .p12-wild-bot { min-height: 50px; padding: 6px 8px; gap: 6px; }\r\n  .p12-w-meta { display: none; }\r\n  .p12-w-loot { max-width: 48cqw; }\r\n  .p12-w-sq { min-width: 70px; padding: 3px 8px 3px 6px; }\r\n  .p12-w-sq img.sq-ico { width: 22px; height: 22px; }\r\n  .p12-w-drawer {\r\n    top: auto;\r\n    left: 8px;\r\n    right: 8px;\r\n    bottom: 56px;\r\n    width: auto;\r\n    min-width: 0;\r\n    max-height: 66%;\r\n    transform: translateY(calc(100% + 20px));\r\n    padding: 14px;\r\n  }\r\n  .p12-w-drawer.open { transform: translateY(0); }\r\n}\r\n\r\n/* 超窄手机气泡（≤460px，如 390px 手机内 270~350px 聊天气泡）：紧凑双排顶栏 + 精巧节点，0 溢出 0 撞字 0 截字 */\r\n@container (max-width: 460px) {\r\n  .p12-wild-top {\r\n    padding: 6px 6px 0;\r\n    gap: 4px;\r\n    justify-content: center;\r\n  }\r\n  .p12-w-zone {\r\n    padding: 4px 10px 5px;\r\n  }\r\n  .p12-wild-root .p12-w-zone b { font-size: 12.5px !important; line-height: 1.2 !important; }\r\n  .p12-wild-root .p12-w-zone small { font-size: 9px !important; }\r\n  .p12-w-grp {\r\n    display: contents;\r\n  }\r\n  .p12-wild-root .p12-w-btn {\r\n    min-height: 26px;\r\n    padding: 0 7px;\r\n    font-size: 10.5px !important;\r\n    border-radius: 8px;\r\n  }\r\n  .p12-wild-root .p12-w-mut {\r\n    min-height: 26px;\r\n    padding: 2px 7px;\r\n    max-width: 112px;\r\n  }\r\n  .p12-wild-root .p12-w-mut b { font-size: 10px !important; line-height: 1.1 !important; }\r\n  .p12-wild-root .p12-w-mut span { font-size: 9px !important; line-height: 1.1 !important; }\r\n  .p12-wild-root .p12-w-ap-pill {\r\n    min-height: 26px;\r\n    padding: 0 8px;\r\n    gap: 3px;\r\n  }\r\n  .p12-wild-root .p12-w-ap-pill .ap-l { font-size: 10px !important; }\r\n  .p12-wild-root .p12-w-ap-pill .ap-n { font-size: 13px !important; }\r\n  .p12-w-toast {\r\n    display: none;\r\n  }\r\n  .p12-w-viewport {\r\n    top: 106px;\r\n    bottom: 50px;\r\n    left: 4px;\r\n    right: 4px;\r\n  }\r\n  .p12-w-board {\r\n    width: 96%;\r\n    height: 90%;\r\n  }\r\n  .p12-w-dot { width: 14px; height: 14px; }\r\n  .p12-w-dot::after { width: 5px; height: 5px; }\r\n  .p12-w-orb {\r\n    width: 30px;\r\n    height: 30px;\r\n    padding: 2px;\r\n    border-width: 1.5px;\r\n  }\r\n  .p12-w-node.type-boss .p12-w-orb {\r\n    width: 36px;\r\n    height: 36px;\r\n  }\r\n  .p12-wild-root .p12-w-clue, .p12-wild-root .p12-w-chk {\r\n    width: 14px;\r\n    height: 14px;\r\n    font-size: 9px !important;\r\n  }\r\n  .p12-wild-root .p12-w-node .p12-w-cap {\r\n    font-size: 9px !important;\r\n    line-height: 1.15 !important;\r\n    padding: 1px 4px;\r\n    max-width: none;\r\n  }\r\n  .p12-w-pin {\r\n    transform: translate(11px, -50%);\r\n  }\r\n  .p12-w-pin:not(.is-dot) {\r\n    transform: translate(21px, -50%);\r\n  }\r\n  .p12-w-pin.flip-left {\r\n    transform: translate(calc(-100% - 11px), -50%);\r\n  }\r\n  .p12-w-pin.flip-left:not(.is-dot) {\r\n    transform: translate(calc(-100% - 21px), -50%);\r\n  }\r\n  .p12-wild-root .p12-w-pin span {\r\n    font-size: 8.5px !important;\r\n    padding: 1px 5px;\r\n  }\r\n  .p12-w-pin svg {\r\n    width: 9px;\r\n    height: 9px;\r\n  }\r\n  .p12-wild-root .p12-w-slot, .p12-wild-root .p12-w-sq .st { font-size: 10px !important; }\r\n  .p12-wild-root .p12-w-sq .st em { font-size: 9px !important; }\r\n}\r\n\r\n@media (max-width: 640px) {\r\n  .p12-wild-root {\r\n    aspect-ratio: auto;\r\n    height: clamp(530px, 78vh, 660px);\r\n    max-height: none;\r\n  }\r\n}\r\n\r\n@media (max-height: 460px) {\r\n  .p12-wild-root {\r\n    aspect-ratio: auto;\r\n    min-height: 300px;\r\n    height: calc(100vh - 20px);\r\n    max-height: 420px;\r\n  }\r\n  .p12-w-toast {\r\n    top: 48px;\r\n  }\r\n  .p12-w-viewport {\r\n    top: 76px;\r\n    bottom: 48px;\r\n  }\r\n  .p12-wild-bot {\r\n    min-height: 44px;\r\n    padding: 4px 10px;\r\n  }\r\n}\r\n\r\n/* ==========================================================================\r\n   8. 独立 [安抚建立] S4-B 晴空冰瓷白双轨安抚观测仪（左晴空棱镜舱 × 右冰瓷仪表台）\r\n   ========================================================================== */\r\n.p12-tame-host {\r\n  container-type: inline-size;\r\n  margin: 12px 0;\r\n}\r\n.p12-tame-shell {\r\n  max-width: 960px;\r\n  margin: 0 auto;\r\n  display: grid;\r\n  grid-template-columns: 0.92fr 1.08fr;\r\n  border-radius: 18px;\r\n  overflow: hidden;\r\n  border: 1.5px solid rgba(47, 181, 236, 0.45);\r\n  box-shadow: 0 18px 40px rgba(23, 105, 194, 0.16), inset 0 1px 0 #ffffff;\r\n  background: rgba(248, 252, 255, 0.96);\r\n  color: #0f1e36;\r\n  font-family: \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei UI\", \"Noto Sans SC\", system-ui, sans-serif;\r\n}\r\n.p12-tame-holo {\r\n  position: relative;\r\n  min-height: 360px;\r\n  background: radial-gradient(ellipse 80% 70% at 50% 42%, #ffffff 0%, #dff2ff 58%, #c4e6fd 100%);\r\n  border-right: 1px solid rgba(47, 181, 236, 0.28);\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 24px 18px;\r\n  color: #0f1e36;\r\n  overflow: hidden;\r\n}\r\n.p12-tame-spr {\r\n  position: relative;\r\n  z-index: 3;\r\n  max-height: 205px;\r\n  max-width: 82%;\r\n  object-fit: contain;\r\n  filter: drop-shadow(0 10px 18px rgba(23, 105, 194, 0.26));\r\n  animation: p12TameFloat 2.8s ease-in-out infinite;\r\n}\r\n@keyframes p12TameFloat {\r\n  0%, 100% { transform: translateY(0); }\r\n  50% { transform: translateY(-8px); }\r\n}\r\n.p12-tame-orbit {\r\n  position: relative;\r\n  z-index: 2;\r\n  width: min(210px, 78%);\r\n  height: 32px;\r\n  margin-top: -10px;\r\n  border-radius: 50%;\r\n  border: 1.5px solid rgba(47, 181, 236, 0.68);\r\n  box-shadow: 0 0 22px rgba(47, 181, 236, 0.34), inset 0 0 14px rgba(242, 213, 148, 0.45);\r\n}\r\n.p12-tame-sp {\r\n  margin-top: 16px;\r\n  font-size: 19px;\r\n  font-weight: 900;\r\n  letter-spacing: 0.04em;\r\n  color: #0f1e36;\r\n}\r\n.p12-tame-sub {\r\n  margin-top: 5px;\r\n  font-size: 12px;\r\n  color: #1769c2;\r\n  font-weight: 700;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n}\r\n.p12-tame-sub img.tame-type-ico {\r\n  width: 17px;\r\n  height: 17px;\r\n  object-fit: contain;\r\n}\r\n\r\n.p12-tame-panel {\r\n  padding: 20px 22px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 12px;\r\n  background: linear-gradient(155deg, rgba(251, 254, 255, 0.98), rgba(237, 247, 255, 0.96));\r\n}\r\n.p12-tame-hd {\r\n  display: flex;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  flex-wrap: wrap;\r\n}\r\n.p12-tame-kicker {\r\n  display: block;\r\n  font-size: 10.5px;\r\n  font-weight: 800;\r\n  letter-spacing: 0.08em;\r\n  color: #0284c7;\r\n}\r\n.p12-tame-title {\r\n  margin: 2px 0 0;\r\n  font-size: clamp(16px, 2.6cqi, 19px);\r\n  font-weight: 900;\r\n  color: #0f1e36;\r\n}\r\n.p12-tame-round {\r\n  padding: 3px 10px;\r\n  border-radius: 999px;\r\n  font-size: 11.5px;\r\n  font-weight: 800;\r\n  background: #e0f2fe;\r\n  color: #1769c2;\r\n  border: 1px solid rgba(47, 181, 236, 0.36);\r\n  white-space: nowrap;\r\n}\r\n.p12-tame-toast {\r\n  padding: 7px 11px;\r\n  border-radius: 9px;\r\n  background: #e0f2fe;\r\n  border: 1px solid rgba(47, 181, 236, 0.42);\r\n  color: #075985;\r\n  font-size: 12px;\r\n  font-weight: 800;\r\n}\r\n.p12-tame-meter {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 5px;\r\n}\r\n.p12-tame-mhd {\r\n  display: flex;\r\n  justify-content: space-between;\r\n  font-size: 12.5px;\r\n  font-weight: 800;\r\n}\r\n.p12-tame-mhd .tm-trust { color: #059669; }\r\n.p12-tame-mhd .tm-alert { color: #d97706; }\r\n.p12-tame-mhd .tm-num {\r\n  font-family: \"DIN Alternate\", \"Bahnschrift\", Consolas, monospace;\r\n  color: #0f1e36;\r\n}\r\n.p12-tame-track {\r\n  height: 10px;\r\n  border-radius: 99px;\r\n  background: #e6f0fb;\r\n  border: 1px solid rgba(23, 105, 194, 0.18);\r\n  overflow: hidden;\r\n}\r\n.p12-tame-track i {\r\n  display: block;\r\n  height: 100%;\r\n  border-radius: 99px;\r\n  transition: width 0.25s cubic-bezier(0.22, 1, 0.36, 1);\r\n}\r\n.p12-tame-quote {\r\n  padding: 10px 13px;\r\n  border-radius: 10px;\r\n  background: #ffffff;\r\n  border: 1px solid rgba(47, 181, 236, 0.32);\r\n  font-size: 12.5px;\r\n  color: #1e3a5f;\r\n  line-height: 1.6;\r\n  font-weight: 600;\r\n}\r\n.p12-tame-logs {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 5px 11px;\r\n  font-size: 11.5px;\r\n  color: #475d7a;\r\n}\r\n.p12-tame-btns {\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 8px;\r\n}\r\n.p12-tame-act {\r\n  min-height: 44px;\r\n  padding: 7px 11px;\r\n  border-radius: 10px;\r\n  border: 1px solid rgba(23, 105, 194, 0.28);\r\n  background: #ffffff;\r\n  color: #0f1e36;\r\n  text-align: left;\r\n  cursor: pointer;\r\n  transition: border-color 0.15s, background-color 0.15s, transform 0.12s;\r\n}\r\n.p12-tame-act:hover:not(:disabled) {\r\n  border-color: #2fb5ec;\r\n  background: #f0f9ff;\r\n  transform: translateY(-1px);\r\n}\r\n.p12-tame-act:disabled {\r\n  opacity: 0.45;\r\n  cursor: not-allowed;\r\n}\r\n.p12-tame-act strong {\r\n  display: block;\r\n  font-size: 12.5px;\r\n  font-weight: 800;\r\n}\r\n.p12-tame-act small {\r\n  display: block;\r\n  font-size: 10.5px;\r\n  color: #526884;\r\n  margin-top: 1px;\r\n}\r\n.p12-tame-act.span2 {\r\n  grid-column: 1 / -1;\r\n  text-align: center;\r\n  background: linear-gradient(100deg, #2fb5ec 0%, #5ac8f5 46%, #e8c57b 100%);\r\n  border: 1.5px solid #d9b36c;\r\n  color: #0f1e36;\r\n  font-size: 13px;\r\n  font-weight: 900;\r\n  box-shadow: 0 6px 16px rgba(23, 105, 194, 0.18);\r\n}\r\n.p12-tame-over {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n}\r\n\r\n@container (max-width: 640px) {\r\n  .p12-tame-shell { grid-template-columns: 1fr; }\r\n  .p12-tame-holo { min-height: 230px; padding: 18px 14px; border-right: 0; border-bottom: 1px solid rgba(47, 181, 236, 0.28); }\r\n  .p12-tame-spr { max-height: 145px; }\r\n  .p12-tame-panel { padding: 16px; }\r\n  .p12-tame-btns { grid-template-columns: 1fr; }\r\n}\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  .p12-wild-root *, .p12-tame-shell * {\r\n    animation: none !important;\r\n    transition: none !important;\r\n  }\r\n}\r\n\r\n/* ==========================================================================\r\n   9. 地图缩放控制条、暂挂遭遇恢复条、野外安抚立绘舱、队员整备与行前勘察卡\r\n   ========================================================================== */\r\n.p12-w-zoombar {\r\n  position: absolute;\r\n  right: 16px;\r\n  bottom: 66px;\r\n  z-index: 24;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  padding: 4px;\r\n  border-radius: 999px;\r\n  background: rgba(248, 252, 255, 0.94);\r\n  backdrop-filter: blur(10px);\r\n  -webkit-backdrop-filter: blur(10px);\r\n  border: 1px solid var(--border-strong);\r\n  box-shadow: var(--shadow);\r\n  transition: right 0.34s var(--ease-out);\r\n}\r\n.p12-wild-root.drawer-open .p12-w-zoombar {\r\n  right: calc(min(344px, 33cqw) + 28px);\r\n}\r\n.p12-w-zbtn {\r\n  min-width: 28px;\r\n  height: 28px;\r\n  padding: 0 8px;\r\n  border-radius: 999px;\r\n  border: 1px solid rgba(47, 181, 236, 0.34);\r\n  background: #ffffff;\r\n  color: var(--ink);\r\n  font: 800 11.5px/1 var(--mono);\r\n  cursor: pointer;\r\n  transition: background-color 0.14s, border-color 0.14s;\r\n}\r\n.p12-w-zbtn:hover { background: #e0f2fe; border-color: var(--cyan); }\r\n.p12-w-zbtn.is-pct { min-width: 46px; color: var(--sky); }\r\n\r\n.p12-wild-root .p12-w-resume-bar {\r\n  position: absolute;\r\n  left: 14px;\r\n  bottom: 66px;\r\n  top: auto;\r\n  transform: none;\r\n  z-index: 24;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  max-width: calc(100% - 210px);\r\n  padding: 5px 10px 5px 12px;\r\n  border-radius: 999px;\r\n  background: linear-gradient(100deg, rgba(254, 249, 231, 0.98), rgba(224, 242, 254, 0.98));\r\n  border: 1.5px solid var(--gold);\r\n  box-shadow: 0 8px 20px rgba(23, 105, 194, 0.22);\r\n  font-size: 11.5px !important;\r\n  font-weight: 800;\r\n  color: var(--ink);\r\n}\r\n.p12-wild-root .p12-w-resume-bar > span {\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n  white-space: nowrap;\r\n}\r\n.p12-wild-root .p12-w-resume-bar button {\r\n  padding: 3px 10px;\r\n  border-radius: 999px;\r\n  border: 1px solid var(--gold);\r\n  background: var(--cta-grad);\r\n  color: var(--ink);\r\n  font: 900 11px/1.2 var(--sans) !important;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n  flex: none;\r\n}\r\n\r\n.p12-w-slot.is-usable {\r\n  background: #ecfdf5;\r\n  border-color: rgba(16, 185, 129, 0.45);\r\n  color: #065f46;\r\n}\r\n.p12-w-pill-btn {\r\n  padding: 3px 9px;\r\n  border-radius: 999px;\r\n  border: 1px solid var(--border);\r\n  background: #ffffff;\r\n  color: var(--ink);\r\n  font: 800 11px/1.2 var(--sans);\r\n  cursor: pointer;\r\n}\r\n.p12-w-pill-btn.on {\r\n  background: var(--cta-grad);\r\n  border-color: var(--gold);\r\n}\r\n.p12-w-tame-preview {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 11px;\r\n  padding: 9px 11px;\r\n  margin-bottom: 10px;\r\n  border-radius: 12px;\r\n  background: radial-gradient(ellipse 90% 90% at 24% 50%, #ffffff 0%, #e0f2fe 65%, #cdeafe 100%);\r\n  border: 1px solid rgba(47, 181, 236, 0.42);\r\n}\r\n.p12-w-tame-spr {\r\n  width: 66px;\r\n  height: 66px;\r\n  object-fit: contain;\r\n  flex-shrink: 0;\r\n  filter: drop-shadow(0 6px 10px rgba(23, 105, 194, 0.24));\r\n}\r\n.p12-w-tame-meta {\r\n  min-width: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 3px;\r\n}\r\n.p12-w-tame-meta b { font-size: 13.5px; color: var(--ink); font-weight: 900; }\r\n.p12-w-tame-meta small { font-size: 11px; color: var(--ink-2); font-weight: 700; line-height: 1.35; }\r\n.p12-w-legend-list {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n  font-size: 12px;\r\n  line-height: 1.55;\r\n  color: var(--ink);\r\n}\r\n.p12-w-legend-list > div {\r\n  padding: 7px 10px;\r\n  border-radius: 9px;\r\n  background: #f4f9ff;\r\n  border: 1px solid var(--border);\r\n}\r\n\r\n/* 独立安抚搭话伙伴切换条 */\r\n.p12-tame-partners {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n}\r\n.p12-tp-chip {\r\n  padding: 4px 10px;\r\n  border-radius: 999px;\r\n  border: 1px solid rgba(47, 181, 236, 0.36);\r\n  background: #ffffff;\r\n  color: #0f1e36;\r\n  font-size: 11.5px;\r\n  font-weight: 800;\r\n  cursor: pointer;\r\n}\r\n.p12-tp-chip.is-same { border-color: #10b981; color: #065f46; background: #ecfdf5; }\r\n.p12-tp-chip.on {\r\n  background: linear-gradient(100deg, #2fb5ec 0%, #5ac8f5 46%, #e8c57b 100%);\r\n  border-color: #d9b36c;\r\n  color: #0f1e36;\r\n}\r\n\r\n/* 🧭 S4-B 通用行前勘察 / 战前情报确认卡（野外与战斗统一视觉母版，严防宿主字号穿透） */\r\n.p12-brief-card {\r\n  position: relative;\r\n  width: 100%;\r\n  max-width: 1020px;\r\n  margin: 12px auto;\r\n  padding: 16px 18px;\r\n  border-radius: 16px;\r\n  border: 1.5px solid rgba(47, 181, 236, 0.48);\r\n  background: linear-gradient(155deg, rgba(252, 254, 255, 0.98) 0%, rgba(238, 247, 255, 0.96) 100%);\r\n  box-shadow: 0 14px 34px rgba(23, 105, 194, 0.14), inset 0 1px 0 #ffffff;\r\n  color: #0f1e36;\r\n  font-family: \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei UI\", system-ui, sans-serif;\r\n  box-sizing: border-box;\r\n  container-type: inline-size;\r\n}\r\n.p12-brief-card *, .p12-brief-card *::before, .p12-brief-card *::after { box-sizing: border-box; }\r\n.p12-brief-hd {\r\n  display: flex;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  gap: 10px;\r\n  flex-wrap: wrap;\r\n  padding-bottom: 10px;\r\n  border-bottom: 1px solid rgba(47, 181, 236, 0.24);\r\n}\r\n.p12-brief-kicker {\r\n  display: block;\r\n  font-size: 10.5px !important;\r\n  font-weight: 900;\r\n  letter-spacing: 0.08em;\r\n  color: #0284c7;\r\n}\r\n.p12-brief-title {\r\n  margin: 2px 0 0 !important;\r\n  font-size: 17px !important;\r\n  font-weight: 900;\r\n  color: #0f1e36;\r\n  line-height: 1.25 !important;\r\n}\r\n.p12-brief-meta {\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n}\r\n.p12-brief-pill {\r\n  padding: 4px 10px;\r\n  border-radius: 999px;\r\n  background: #e0f2fe;\r\n  border: 1px solid rgba(47, 181, 236, 0.36);\r\n  color: #075985;\r\n  font-size: 11.5px !important;\r\n  font-weight: 800;\r\n}\r\n.p12-brief-pill.is-ap {\r\n  background: #fef9c3;\r\n  border-color: #d9b36c;\r\n  color: #854d0e;\r\n}\r\n.p12-wb-mutbar {\r\n  margin-top: 10px;\r\n  padding: 8px 12px;\r\n  border-radius: 10px;\r\n  background: rgba(254, 249, 231, 0.92);\r\n  border: 1px solid rgba(217, 179, 108, 0.65);\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 6px 12px;\r\n}\r\n.p12-wb-mutbar b { font-size: 12.5px !important; color: #854d0e; font-weight: 900; }\r\n.p12-wb-mutbar span { font-size: 11.5px !important; color: #92400e; font-weight: 700; }\r\n.p12-brief-cols {\r\n  margin-top: 12px;\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 12px;\r\n}\r\n.p12-brief-sec {\r\n  padding: 11px 12px;\r\n  border-radius: 12px;\r\n  background: rgba(255, 255, 255, 0.88);\r\n  border: 1px solid rgba(47, 181, 236, 0.28);\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n}\r\n.p12-brief-label {\r\n  font-size: 11.5px !important;\r\n  font-weight: 900;\r\n  color: #1769c2;\r\n}\r\n.p12-wb-mons, .p12-wb-squad {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fill, minmax(132px, 1fr));\r\n  gap: 7px;\r\n}\r\n.p12-wb-mon, .p12-wb-sq {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n  padding: 6px 8px;\r\n  border-radius: 10px;\r\n  background: #f6fbff;\r\n  border: 1px solid rgba(47, 181, 236, 0.28);\r\n  text-align: left;\r\n}\r\n.p12-wb-sq { cursor: pointer; transition: border-color 0.14s, transform 0.12s; }\r\n.p12-wb-sq:hover { border-color: #2fb5ec; transform: translateY(-1px); }\r\n.p12-wb-sq.is-lead {\r\n  background: linear-gradient(120deg, #e0f4ff 0%, #fff8e6 100%);\r\n  border-color: #d9b36c;\r\n  box-shadow: 0 0 0 1.5px rgba(217, 179, 108, 0.45);\r\n}\r\n.p12-wb-mimg, .p12-wb-sq img, .p12-wb-sq .sq-dot {\r\n  width: 34px;\r\n  height: 34px;\r\n  border-radius: 8px;\r\n  object-fit: contain;\r\n  background: #ffffff;\r\n  border: 1px solid rgba(47, 181, 236, 0.24);\r\n  display: grid;\r\n  place-items: center;\r\n  flex-shrink: 0;\r\n}\r\n.p12-wb-mimg img { width: 100%; height: 100%; object-fit: contain; }\r\n.p12-wb-minfo, .p12-wb-sq .sq-t { min-width: 0; display: flex; flex-direction: column; gap: 2px; }\r\n.p12-wb-minfo b, .p12-wb-sq .sq-t b {\r\n  font-size: 12px !important;\r\n  font-weight: 900;\r\n  color: #0f1e36;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n.p12-wb-minfo small, .p12-wb-sq .sq-t small {\r\n  font-size: 10.5px !important;\r\n  color: #475d7a;\r\n  font-weight: 700;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n.p12-wb-chips { display: flex; flex-wrap: wrap; gap: 5px; }\r\n.p12-wb-chip {\r\n  padding: 2px 8px;\r\n  border-radius: 999px;\r\n  background: #ecfdf5;\r\n  border: 1px solid rgba(16, 185, 129, 0.35);\r\n  color: #065f46;\r\n  font-size: 11px !important;\r\n  font-weight: 800;\r\n}\r\n.p12-wb-empty { font-size: 12px !important; color: #526884; }\r\n.p12-brief-actions {\r\n  margin-top: 12px;\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 8px;\r\n}\r\n.p12-brief-btn {\r\n  min-height: 38px;\r\n  padding: 0 16px;\r\n  border-radius: 10px;\r\n  border: 1px solid rgba(23, 105, 194, 0.36);\r\n  background: #ffffff;\r\n  color: #0f1e36;\r\n  font-size: 12.5px !important;\r\n  font-weight: 900;\r\n  cursor: pointer;\r\n  transition: transform 0.12s, border-color 0.14s, background-color 0.14s;\r\n}\r\n.p12-brief-btn:hover:not(:disabled) { transform: translateY(-1px); border-color: #2fb5ec; background: #f0f9ff; }\r\n.p12-brief-btn:disabled { opacity: 0.45; cursor: not-allowed; }\r\n.p12-brief-btn.is-primary {\r\n  background: linear-gradient(100deg, #2fb5ec 0%, #5ac8f5 46%, #e8c57b 100%);\r\n  border: 1.5px solid #d9b36c;\r\n  color: #0f1e36;\r\n  box-shadow: 0 6px 16px rgba(23, 105, 194, 0.22);\r\n}\r\n.p12-brief-btn.is-ghost {\r\n  margin-left: auto;\r\n  color: #475d7a;\r\n  background: rgba(241, 245, 249, 0.85);\r\n}\r\n@container (max-width: 600px) {\r\n  .p12-brief-cols { grid-template-columns: 1fr; }\r\n  .p12-brief-card { padding: 12px 12px; }\r\n  .p12-brief-btn.is-ghost { margin-left: 0; }\r\n}\r\n@container (max-width: 460px) {\r\n  .p12-w-zoombar { right: 8px; bottom: 56px; padding: 3px; gap: 3px; }\r\n  .p12-wild-root.drawer-open .p12-w-zoombar { right: 8px; }\r\n  .p12-wild-root .p12-w-zbtn { min-width: 24px; height: 24px; padding: 0 6px; font-size: 10px !important; }\r\n  .p12-wild-root .p12-w-zbtn.is-pct { min-width: 38px; }\r\n  .p12-wild-root .p12-w-resume-bar {\r\n    left: 8px;\r\n    right: 8px;\r\n    bottom: 92px;\r\n    max-width: none;\r\n    justify-content: space-between;\r\n    padding: 4px 8px 4px 10px;\r\n    gap: 6px;\r\n    font-size: 10px !important;\r\n  }\r\n  .p12-wild-root .p12-w-resume-bar button {\r\n    padding: 3px 8px;\r\n    font-size: 10px !important;\r\n  }\r\n}\r\n";
;
// hook/wild/engine.js — WT-v7 野外微肉鸽（随机正交路网 × 4玩法词条）与双轨安抚结契纯函数引擎
(function (root) {
  'use strict';

  var COL_X = [100, 260, 420, 580, 740, 900];
  var ROW_Y = [85, 200, 315, 430];

  var MUTATORS = [
    {
      id: 'track', icon: '🐾', name: '生态追踪',
      short: '集齐 2 枚脚印 → 锁定霸主并大幅降警戒',
      detail: '地图藏有 2 枚发光生态脚印。探索带🐾标记的节点收集脚印，集齐 2 枚后全图霸主自动显形，安抚时初始信任 +25%、警戒 -20%。'
    },
    {
      id: 'rain', icon: '🌧️', name: '晴雨骤变',
      short: '每 2 步切换晴/雨 · 雨天采集 ×2 敌攻 +25%',
      detail: '区域天气多变，每消耗 2 点行动力在「晴朗 ↔ 骤雨」间切换。雨天采集收获翻倍、安抚更易亲近，但遭遇战敌方攻势提升 25%。'
    },
    {
      id: 'greed', icon: '💎', name: '秘宝负重',
      short: '采集额外 +1 珍稀 · 背包 ≥7 件触发警觉博弈',
      detail: '资源异常丰饶，采集与奇遇额外多掉 1 件素材！背包总数 ≥7 件时气味会引来警觉（战斗更猛），安全撤离获得「满载而归」高评价。'
    },
    {
      id: 'migrate', icon: '🦌', name: '兽群迁徙',
      short: '每次移动，野生异兽沿正交路网动态游走！',
      detail: '野生异兽十分活跃：每次消耗行动力移动，未清理的野生偶遇或领地守卫都会沿相邻过道迁徙 1 格，预判路线去围堵它们吧！'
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
        id: 't_' + i, level: m.level ?? m.Lv, exp: m.exp, growth: m.growth, injury: m.injury,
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

    var poolRaw = Array.isArray(spec['候选'] || spec.pool) && (spec['候选'] || spec.pool).length
      ? (spec['候选'] || spec.pool).map(normSpecies)
      : DEFAULT_WILD.slice();
    var rarePool = poolRaw.filter(function (x) { return x.rarity === '罕见' || x.rarity === '少见'; });
    var bossMon = rarePool.length ? pick(rarePool, rnd) : pick(poolRaw, rnd);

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
        title: '背风石坡营地', desc: '干爽隐蔽的临时落脚点，可生火休整全队血量并恢复 2 点行动力！',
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
        events.push(run.rainy ? '骤雨降临：采集 ×2，野生攻势 +25%' : '雨过天晴，视野恢复晴朗');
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
        note = '集齐 2 枚脚印！深处霸主已自动显形，安抚获大幅加成！';
      } else {
        note = '收集到发光脚印（' + run.clues + '/2）';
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

  function wildLvFor(m, isBoss, seedHint) {
    if (Number.isFinite(Number(m && m.lv)) && Number(m.lv) > 0) return Math.round(Number(m.lv));
    var range = STAGE_LV_RANGE[m && m.stage] || [10, 16];
    var span = Math.max(1, range[1] - range[0] + 1);
    var offset = Math.abs(Math.floor(Number(seedHint) || 0)) % span;
    return clamp(range[0] + offset + (isBoss ? 4 : 0), 1, 100);
  }

  function wildMovesFor(m, isBoss) {
    if (m && Array.isArray(m.moves) && m.moves.length) return m.moves.slice(0, 4);
    var t0 = (m && Array.isArray(m.types) && m.types[0]) || '一般';
    var t1 = (m && Array.isArray(m.types) && m.types[1]) || t0;
    var p0 = TYPE_MOVES[t0] || TYPE_MOVES['一般'];
    var p1 = TYPE_MOVES[t1] || p0;
    var out = [
      { '名': p0[0][0], '属性': p0[0][1], '档': p0[0][2] },
      { '名': p0[1][0], '属性': p0[1][1], '档': p0[1][2] },
      { '名': p1[isBoss ? 2 : 3][0], '属性': p1[isBoss ? 2 : 3][1], '档': p1[isBoss ? 2 : 3][2] }
    ];
    if (isBoss) out.push({ '名': p0[3][0], '属性': p0[3][1], '档': p0[3][2] });
    return out;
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
    return Object.assign({ 阶段:'成长期', Lv:1, 成长:0, 羁绊:0, 来源:b.方式, 方式:b.来源 }, b, {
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


  // Snapshot items are cumulative. Only charge the unseen suffix, even across reloads.
  function recordBattleItems(run, nodeId, items) {
    if (run.over || !byId(run, nodeId) || !Array.isArray(items)) return false;
    var ledger = run.battleSpent || (run.battleSpent = {});
    var paid = ledger[nodeId] || [];
    if (paid.some(function (name, i) { return items[i] !== name; })) return false;
    var due = items.slice(paid.length), counts = new Map();
    for (var name of due) {
      var n = (counts.get(name) || 0) + 1;
      if (!(run.bag[name] >= n)) return false;
      counts.set(name, n);
    }
    counts.forEach(function (count, item) { addLoot(run, item, -count); });
    ledger[nodeId] = items.slice();
    return true;
  }

  function applyBattleResult(run, nodeId, result) {
    var n = byId(run, nodeId);
    if (!n || run.over) return { ok: false, reason: '本次探险已结束' };
    if (isCleared(run, nodeId)) return { ok: false, duplicate: true, reason: '此节点战果已结算' };
    if (!result) return { ok: false };
    var items = result.usedItems || (run.battleSpent && run.battleSpent[nodeId]) || [];
    if (result.captured && !items.some(function (name) {
      return result.captured.球 ? name === result.captured.球 : /契约球/.test(name);
    })) return { ok: false, reason: '背包对应道具或契约球库存不足' };
    if (!recordBattleItems(run, nodeId, items)) return { ok: false, reason: '背包对应道具或契约球库存不足' };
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
      var captured = Object.assign({ 来源:'契约球', 方式:'投球' }, result.captured);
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
        tame.mood = '它轻轻向前一步，把额头抵上了你的掌心——契约共鸣成立！';
        tame.log.push('伸手邀约缔结契约：成功');
        if (run && !bondedRecords(run).includes(tame.species)) {
          run.bonded.push(partnerRecord({ 物种:tame.species, 阶段:tame.stage, 属性:tame.types,
            Lv:tame.lv, 招式:tame.moves, 来源:tame.outcome, 方式:tame.outcome }));
          run.highlights.push('通过' + tame.outcome + '与「' + tame.species + '」结契');
        }
        return { ok: true, bonded: true, outcome: tame.outcome };
      } else {

        tame.mood = '它被你的指尖惊了一跳，敏捷地向后跳开半步，戒备心陡增！';
        tame.log.push('贸然伸手试探：被避开');
      }
    } else if (act === 'calm') {

      tame.mood = '你放慢呼吸蹲低身子，它紧绷的脊背明显放松了些许。';
      tame.log.push('蹲低收声降温');
    } else if (act === 'partner') {
      var sameType = lead && lead.types.some(function (t) { return tame.types.indexOf(t) >= 0; });

      tame.mood = (lead ? lead.nick : '搭档') + '上前轻声低鸣示好，' + tame.species + (sameType ? '感应到同系气息，好奇地凑近了！' : '歪着头观察起来。');
      tame.log.push('派' + (lead ? lead.nick : '搭档') + '上前搭话');
    } else if (act === 'food') {

      tame.mood = '它嗅了嗅抛过去的干粮，三口两口吃下，尾巴轻轻摇了起来。';
      tame.log.push('投喂随身干粮');
    } else if (act === 'bait') {

      tame.mood = '✨ 夜光甜果饵散发奇异甜香！它彻底卸下防备，哒哒小跑过来靠近你的掌心！';
      tame.log.push('投喂特制夜光甜果饵');
    } else if (act === 'care') {

      tame.mood = '你轻柔地递出草药安抚照料，它眼神柔和了下来。';
      tame.log.push('轻声照料安抚');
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
      tame.mood = mod.runaway ? '警戒爆表！它发出一声短促尖叫，瞬间钻入地形深处消失不见。' : '警戒爆表！它彻底翻脸低吼着扑了上来！';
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
      '队伍残余': run.team.map(function (m) { return { '昵称': m.nick, '体力': m.hp, '疲劳': m.fatigue }; }),
      '高光': run.highlights.slice(-3)
    };
    if (run.tamerHurt && run.tamerHurt !== '无') payload['驯兽师挂彩'] = run.tamerHurt;
    return { payload: payload, capsule: '[野外结算]' + JSON.stringify(payload) + '[/野外结算]' };
  }

  function buildTameSummary(tame) {
    if (!tame.tameId) tame.tameId = newTameId();
    var payload = {
      '结算ID': 'tame-' + tame.tameId, Lv:tame.lv, '招式':tame.moves || [],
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
    recordBattleItems: recordBattleItems,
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
// hook/wild/view.js — S4-B 晴空星轨测绘野外沙盘（行前勘察卡 × Pan&Zoom 缩放平移 × 多事件/营地/现场吃药 × 断点续战）与双轨安抚全息观测仪
(function (root) {
  'use strict';

  var DEFAULT_CDN_BASE = 'https://fastly.jsdelivr.net/gh/qq1049323397/world-tamer-assets@main/v1';

  // S4-B 晴空冰瓷白星轨迷雾球内联 SVG（与晴空等高线测绘底图和谐融合，并作为节点图标 onerror 兜底）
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

  // 双轨安抚观测舱在未命中图鉴透明立绘时的星轨异兽全息投影 SVG
  var HOLO_BEAST_FALLBACK_URI = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">' +
      '<defs>' +
        '<radialGradient id="hb" cx="50%" cy="45%" r="52%">' +
          '<stop offset="0%" stop-color="#7DEAFF" stop-opacity="0.92"/>' +
          '<stop offset="55%" stop-color="#38BDF8" stop-opacity="0.36"/>' +
          '<stop offset="100%" stop-color="#0A1D3D" stop-opacity="0"/>' +
        '</radialGradient>' +
      '</defs>' +
      '<circle cx="100" cy="96" r="76" fill="url(#hb)"/>' +
      '<circle cx="100" cy="96" r="56" fill="none" stroke="#7DEAFF" stroke-opacity="0.65" stroke-width="2" stroke-dasharray="8 6"/>' +
      '<path d="M100 44 L114 80 L152 84 L122 108 L131 145 L100 124 L69 145 L78 108 L48 84 L86 80 Z" fill="#F2D594" fill-opacity="0.88" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>' +
    '</svg>'
  );

  var VALID_WILD_ICONS = { battle: 1, boss: 1, camp: 1, event: 1, gather: 1, merchant: 1, tame: 1 };

  var ICON_KEY = {
    '一般': 'type-normal', '草': 'type-grass', '火': 'type-fire', '水': 'type-water', '电': 'type-electric',
    '冰': 'type-ice', '格斗': 'type-fighting', '毒': 'type-poison', '地面': 'type-ground', '飞行': 'type-flying',
    '超能力': 'type-psychic', '虫': 'type-bug', '岩石': 'type-rock', '幽灵': 'type-ghost', '龙': 'type-dragon',
    '恶': 'type-dark', '钢': 'type-steel', '妖精': 'type-fairy', '机械': 'type-machine', '侵蚀': 'type-erosion',
    '噬血': 'type-blood'
  };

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

  function typeIconUrl(t) {
    var clean = String(t || '').trim().replace(/属性$/, '');
    var icons = root.P12_UI_ICONS || {};
    var k = ICON_KEY[clean];
    return (k && icons[k]) ? String(icons[k]) : '';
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
        mutatorId: opts.mutatorId, realBag: opts.realBag
      });
      if (saveKey) {
        try { localStorage.setItem(saveKey, JSON.stringify(run)); } catch (e) {}
      }
    }
    return run;
  }

  // ---------- 🧭 野外行前勘察确认卡（仿《晓之夜歌》叙事呼吸感，共享同一份 run） ----------
  function mountWildBriefing(hostEl, spec, opts) {
    ensureStyle();
    opts = opts || {};
    var E = root.P12WildEngine;
    if (!E) return null;
    var run = loadOrCreateRun(E, spec, opts);
    var saveKey = opts.saveKey || null;
    var persist = function () {
      if (!saveKey) return;
      try { localStorage.setItem(saveKey, JSON.stringify(run)); } catch (e) {}
    };

    var rawPool = Array.isArray(spec && (spec['候选'] || spec.pool)) && (spec['候选'] || spec.pool).length
      ? (spec['候选'] || spec.pool).map(function (x) { return typeof E.normSpecies === 'function' ? E.normSpecies(x) : x; })
      : [];

    var disposed = false;
    function renderBrief() {
      if (disposed) return;
      var monsHtml = rawPool.slice(0, 6).map(function (m) {
        var sp = m.species || m['物种'] || '未知异兽';
        var u = lookupSpriteUrl(sp);
        var types = Array.isArray(m.types) ? m.types : ['一般'];
        return '<div class="p12-wb-mon">' +
          '<div class="p12-wb-mimg">' + (u ? '<img src="' + esc(u) + '" alt="' + esc(sp) + '" />' : '<span>🐾</span>') + '</div>' +
          '<div class="p12-wb-minfo"><b>' + esc(sp) + '</b><small>' + esc(types.join('/')) + ' · ' + esc(m.rarity || '常见') + '</small></div>' +
        '</div>';
      }).join('') || '<div class="p12-wb-empty">前方生态信号尚未探明，踏入后逐步揭晓。</div>';

      var squadHtml = (run.team || []).map(function (m) {
        var isLead = m.id === run.leadId;
        var spr = lookupSpriteUrl(m.species || m.nick);
        return '<button type="button" class="p12-wb-sq' + (isLead ? ' is-lead' : '') + '" data-wb-lead="' + esc(m.id) + '">' +
          (spr ? '<img src="' + esc(spr) + '" alt="" />' : '<span class="sq-dot">🐾</span>') +
          '<div class="sq-t"><b>' + (isLead ? '★ ' : '') + esc(m.nick) + '</b><small>' + esc(m.tag || '') + ' · HP ' + m.hp + '%</small></div>' +
        '</button>';
      }).join('');

      var specsTags = (run.specialties || []).map(function (sp) {
        return '<span class="p12-wb-chip">🌿 ' + esc(sp) + '</span>';
      }).join('');

      hostEl.innerHTML =
        '<div class="p12-brief-card is-wild">' +
          '<div class="p12-brief-hd">' +
            '<div class="p12-brief-title-grp">' +
              '<span class="p12-brief-kicker">EXPEDITION // 野外行前勘察</span>' +
              '<h3 class="p12-brief-title">' + esc(run.zone) + '</h3>' +
            '</div>' +
            '<div class="p12-brief-meta">' +
              '<span class="p12-brief-pill">' + esc(String(run.terrain || 'FIELD').toUpperCase()) + ' · ' + esc(run.slot || '白天') + '</span>' +
              '<span class="p12-brief-pill is-ap">✦ 行动力 ' + esc(run.ap) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="p12-wb-mutbar">' +
            '<b>' + esc(run.mutator.icon + ' 本局玩法：' + run.mutator.name) + '</b>' +
            '<span>' + esc(run.mutator.short) + '</span>' +
          '</div>' +
          '<div class="p12-brief-cols">' +
            '<div class="p12-brief-sec">' +
              '<div class="p12-brief-label">栖息异兽线索与本区特产</div>' +
              '<div class="p12-wb-mons">' + monsHtml + '</div>' +
              (specsTags ? '<div class="p12-wb-chips">' + specsTags + '</div>' : '') +
            '</div>' +
            '<div class="p12-brief-sec">' +
              '<div class="p12-brief-label">我方先导小队（点选切换带路先导）</div>' +
              '<div class="p12-wb-squad">' + squadHtml + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="p12-brief-actions">' +
            '<button type="button" class="p12-brief-btn is-primary" data-wb-act="enter">🗺️ 确认出发探索</button>' +
            '<button type="button" class="p12-brief-btn" data-wb-act="enter-fs">⛶ 全屏出发</button>' +
            '<button type="button" class="p12-brief-btn is-ghost" data-wb-act="dismiss">⏸ 暂不深入</button>' +
          '</div>' +
        '</div>';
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

  // ---------- 🗺️ 正式野外微肉鸽测绘沙盘（含 Pan & Zoom、AP 路线预估、现场吃药、断点续战） ----------
  function mountWild(hostEl, spec, opts) {
    ensureStyle();
    opts = opts || {};
    var E = root.P12WildEngine;
    if (!E) {
      hostEl.innerHTML = '<div style="padding:14px;border-radius:12px;border:1.5px solid rgba(56,189,248,.45);background:#0a1a36;color:#f4f9ff;">野外引擎未就绪</div>';
      return null;
    }

    var saveKey = opts.saveKey || null;
    var run = opts.run && Array.isArray(opts.run.nodes) ? opts.run : loadOrCreateRun(E, spec, opts);

    function persist() {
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
        '<div class="p12-wild-grid" aria-hidden="true"></div>' +
        '<div class="p12-wild-rain" aria-hidden="true"></div>' +
        '<div class="p12-wild-top">' +
          '<div class="p12-w-grp">' +
            '<button type="button" class="p12-w-btn" data-w-exit>⎋ 撤离结算</button>' +
            (opts.allowReroll ? '<button type="button" class="p12-w-btn sun" data-w-reroll>🎲 换新局</button>' : '') +
          '</div>' +
          '<div class="p12-w-zone"><b data-w-zname></b><small data-w-zsub></small></div>' +
          '<div class="p12-w-grp">' +
            '<div class="p12-w-mut" data-w-mut><b data-w-mt></b><span data-w-ms></span></div>' +
            '<div class="p12-w-ap-pill" aria-label="行动力" title="探索新节点耗 1 点，折返已探明节点 0 消耗">' +
              '<span class="ap-l">✦ 行动力</span><strong class="ap-n" data-w-ap>6</strong>' +
            '</div>' +
            '<button type="button" class="p12-w-btn" data-w-craft>🧪 调配</button>' +
            '<button type="button" class="p12-w-btn" data-w-fs aria-pressed="false" title="切换全屏">⛶ 全屏</button>' +
          '</div>' +
        '</div>' +
        '<div class="p12-w-toast" data-w-toast>点击相连发光节点自由探索 · 拖拽可平移 · 折返 0 耗</div>' +
        '<div class="p12-w-resume-bar" data-w-resume-bar style="display:none"></div>' +
        '<div class="p12-w-viewport" data-w-vp>' +
          '<div class="p12-w-board" data-w-board>' +
            '<svg class="p12-w-svg" data-w-svg viewBox="0 0 1000 500" preserveAspectRatio="none"></svg>' +
            '<div data-w-nodes></div>' +
            '<div class="p12-w-pin" data-w-pin><span>TAMER</span>' +
              '<svg viewBox="0 0 24 20" aria-hidden="true"><polygon points="12,19 2,2 22,2" fill="#7DEAFF" stroke="#0D2042" stroke-width="2"/></svg>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="p12-w-zoombar" data-w-zoombar>' +
          '<button type="button" class="p12-w-zbtn" data-w-zoom="in" title="放大地图">＋</button>' +
          '<button type="button" class="p12-w-zbtn is-pct" data-w-zoom="reset" data-w-zpct title="复位地图视角">100%</button>' +
          '<button type="button" class="p12-w-zbtn" data-w-zoom="out" title="缩小地图">－</button>' +
          '<button type="button" class="p12-w-zbtn" data-w-legend="1" title="查看地图图例与玩法说明">图例</button>' +
        '</div>' +
        '<div class="p12-wild-bot">' +
          '<div class="p12-w-bsec"><div class="p12-w-meta"><span>收获</span><b data-w-bcnt>0</b></div><div class="p12-w-loot" data-w-loot></div></div>' +
          '<div class="p12-w-bsec"><div class="p12-w-squad" data-w-squad></div></div>' +
        '</div>' +
        '<aside class="p12-w-drawer" data-w-dr>' +
          '<div class="p12-w-drhd">' +
            '<img class="p12-w-drico" data-w-drico src="' + esc(iconSrc('gather')) + '" alt="" />' +
            '<div class="p12-w-drtitles"><div class="p12-w-drk" data-w-drk></div><h3 class="p12-w-drt" data-w-drt></h3></div>' +
            '<button type="button" class="p12-w-drx" data-w-drx aria-label="关闭详情">✕</button>' +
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
          wildFsPlaceholder.innerHTML = '<span>🗺️ 野外沙盘全屏探索中</span><button type="button">退出全屏回到聊天框</button>';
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
        fsBtn.textContent = wildFs ? '🗗 退出' : '⛶ 全屏';
        fsBtn.setAttribute('aria-pressed', String(wildFs));
        fsBtn.title = wildFs ? '退出全屏回到聊天框' : '全屏展开野外沙盘';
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
      q('[data-w-dr]').classList.add('open');
      box.classList.add('drawer-open');
      setTimeout(scheduleCam, 60);
    }

    function closeDrawer() {
      selId = null; routeIds = [];
      // 注意：若存在进行中的遭遇（野战暂停或待继续安抚），不销毁 pendingEncounter，允许随时点击顶栏恢复！
      activeBattle = null;
      q('[data-w-dr]').classList.remove('open');
      box.classList.remove('drawer-open');
      renderResumeBar();
      renderMap();
      setTimeout(scheduleCam, 60);
    }

    function renderResumeBar() {
      var bar = q('[data-w-resume-bar]');
      if (!bar) return;
      var pe = run.pendingEncounter;
      if (!pe || !pe.nodeId || run.over || (pe.kind !== 'tame' && run.cleared.indexOf(pe.nodeId) >= 0)) {
        bar.style.display = 'none';
        bar.innerHTML = '';
        return;
      }
      var n = E.byId(run, pe.nodeId);
      if (!n) { bar.style.display = 'none'; return; }
      var lbl = pe.kind === 'tame' ? ('✨ 有未完成的定心安抚：' + (pe.tame && pe.tame.species || n.title))
        : ('⚔️ 有暂停中的遭遇战：' + (n.mon && n.mon.species || n.title));
      bar.style.display = 'flex';
      bar.innerHTML = '<span>' + esc(lbl) + '</span><button type="button" data-w-resume-enc="1">继续处理 ›</button>';
    }

    function renderHud() {
      box.classList.toggle('rainy', !!run.rainy);
      q('[data-w-zname]').textContent = run.zone;
      q('[data-w-zsub]').textContent = String(run.terrain || 'FIELD').toUpperCase() + ' · ' + (run.slot || '观测区');
      q('[data-w-mt]').textContent = run.mutator.icon + ' ' + run.mutator.name;
      if (run.mutator.id === 'track') q('[data-w-ms]').textContent = run.bossTracked ? '✓ 已锁定霸主' : ('脚印 ' + run.clues + '/2');
      else if (run.mutator.id === 'rain') q('[data-w-ms]').textContent = run.rainy ? '骤雨 · 采集×2' : '晴朗观测';
      else if (run.mutator.id === 'greed') q('[data-w-ms]').textContent = '背包 ' + E.bagTotal(run) + '/7';
      else q('[data-w-ms]').textContent = run.mutator.short;

      var apEl = q('[data-w-ap]');
      apEl.textContent = run.ap;
      apEl.classList.toggle('low', run.ap <= 2);

      var lootHtml = '';
      if (E.canCraftBait(run)) lootHtml += '<div class="p12-w-slot craft" data-w-craft>✨ 可合甜果饵</div>';
      run.relics.forEach(function (r) { lootHtml += '<div class="p12-w-slot relic">🏅 ' + esc(r) + '</div>'; });
      Object.keys(run.bag).forEach(function (k) {
        if (run.bag[k] > 0) {
          var isHealItem = /回复喷雾|随身干粮|状态清解剂/.test(k);
          lootHtml += '<div class="p12-w-slot' + (isHealItem ? ' is-usable' : '') + '" ' + (isHealItem ? ('data-w-bagitem="' + esc(k) + '" title="点击可现场给队员使用"') : 'data-w-craft') + '>' + esc(k) + ' ×' + run.bag[k] + '</div>';
        }
      });
      q('[data-w-loot]').innerHTML = lootHtml;
      q('[data-w-bcnt]').textContent = E.bagTotal(run);

      q('[data-w-squad]').innerHTML = run.team.map(function (m) {
        var isLead = m.id === run.leadId;
        var spr = lookupSpriteUrl(m.species || m.nick);
        return '<div class="p12-w-sq ' + (isLead ? 'lead' : '') + '" data-w-member="' + esc(m.id) + '" title="点击查看队员状态、切换先导或现场补给">' +
          (spr ? '<img class="sq-ico" src="' + esc(spr) + '" alt="' + esc(m.nick) + '" />' : '') +
          '<div class="sq-info">' +
            '<div class="st"><span>' + esc((isLead ? '先导 · ' : '') + m.nick) + '</span><em>' + m.hp + '%</em></div>' +
            '<div class="sh"><i class="' + (m.hp < 45 ? 'low' : '') + '" style="width:' + m.hp + '%"></i></div>' +
          '</div>' +
        '</div>';
      }).join('');
      var sqImgs = box.querySelectorAll('.p12-w-sq img.sq-ico');
      for (var i = 0; i < sqImgs.length; i++) {
        (function (im) {
          im.addEventListener('error', function () { im.style.display = 'none'; });
        })(sqImgs[i]);
      }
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
        svg += '<path d="' + dAttr + '" fill="none" stroke="' + (inPreview ? 'rgba(47,181,236,0.52)' : 'rgba(23,105,194,0.28)') + '" stroke-width="' + (inPreview ? 8 : (near || lit ? 7 : 4.5)) + '" stroke-linecap="round" />';
        var col = inPreview ? '#0EA5E9' : (lit ? '#D97706' : (near ? '#0284C7' : 'rgba(71,93,122,0.58)'));
        var cls = (near || inPreview) ? ' class="w-route-flow"' : '';
        var dash = (lit && !inPreview) ? '' : 'stroke-dasharray="9 7"';
        svg += '<path' + cls + ' d="' + dAttr + '" fill="none" stroke="' + col + '" stroke-width="' + (inPreview ? 4 : (near || lit ? 3.2 : 2)) + '" ' + dash + ' stroke-linecap="round" />';
      });
      q('[data-w-svg]').innerHTML = svg;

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
          html += '<div class="p12-w-dot ' + (isReach ? 'reachable ' : '') + (isVis ? 'visited' : '') + '" style="left:' + left + ';top:' + top + '" data-w-nid="' + esc(n.id) + '"></div>';
        } else {
          var ik = n.revealed ? n.type : 'unknown';
          var cap = n.revealed ? n.label : '未探明';
          var cls = 'p12-w-node type-' + esc(n.type) + (isReach ? ' reachable' : (!isVis ? ' locked' : '')) + (isCur ? ' current' : '') + (isDone ? ' done' : '') + (isSel ? ' selected' : '');
          html += '<div class="' + cls + '" style="left:' + left + ';top:' + top + '" data-w-nid="' + esc(n.id) + '">' +
            '<div class="p12-w-orb"><img src="' + esc(iconSrc(ik)) + '" alt="' + esc(cap) + '" />' +
              (n.clue && !isDone ? '<span class="p12-w-clue">!</span>' : '') +
              (isDone ? '<span class="p12-w-chk">✓</span>' : '') +
            '</div><div class="p12-w-cap">' + esc(cap) + '</div></div>';
        }
      });
      q('[data-w-nodes]').innerHTML = html;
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
      setToast('行动力耗尽，正在汇总本次探险收获…');
      clearTimeout(autoEndTimer);
      autoEndTimer = setTimeout(function () {
        if (destroyed || run.over || run.ap > 0) return;
        if (run.pendingEncounter && run.pendingEncounter.nodeId) return;
        openSummary();
      }, 380);
    }

    // ---------- 队员整备与野外现场吃药抽屉 ----------
    function openSquadCareDrawer(memberId, highlightItem) {
      var m = (run.team || []).find(function (x) { return x.id === memberId; }) || run.team[0];
      if (!m) return;
      var isLead = m.id === run.leadId;
      var spr = lookupSpriteUrl(m.species || m.nick);
      var usable = ['回复喷雾', '高效回复喷雾', '随身干粮', '状态清解剂'].filter(function (k) { return (run.bag[k] || 0) > 0; });
      var memberTabs = run.team.map(function (tm) {
        return '<button type="button" class="p12-w-pill-btn' + (tm.id === m.id ? ' on' : '') + '" data-w-member="' + esc(tm.id) + '">' + esc(tm.nick) + ' ' + tm.hp + '%</button>';
      }).join('');
      var itemBtns = usable.length ? usable.map(function (it) {
        var desc = it === '回复喷雾' ? 'HP +35% · 疲劳 -10'
          : (it === '高效回复喷雾' ? 'HP +65% · 疲劳 -20'
          : (it === '状态清解剂' ? '解除轻伤 · 疲劳 -15' : 'HP +15% · 疲劳 -15 · 羁绊 +1'));
        var canUse = typeof E.useWildItem === 'function';
        return '<button type="button" class="p12-w-act' + (highlightItem === it ? ' pri' : '') + '" ' + (canUse ? '' : 'disabled') + ' data-w-useitem="' + esc(it) + ':' + esc(m.id) + '">' +
          '<strong>💊 使用「' + esc(it) + '」（剩 ' + (run.bag[it] || 0) + '）</strong><span>' + esc(desc) + '</span></button>';
      }).join('') : '<div class="p12-w-quote">背包暂无可用回复品，可在采集点、事件或营地补充。</div>';

      openDrawer('camp', 'SQUAD // 队员整备与现场补给', m.nick + ' · ' + m.stage,
        '<div class="p12-w-pills" style="margin-bottom:8px">' + memberTabs + '</div>' +
        '<div class="p12-w-tame-preview">' +
          (spr ? '<img class="p12-w-tame-spr" src="' + esc(spr) + '" alt="' + esc(m.nick) + '" />' : '') +
          '<div class="p12-w-tame-meta">' +
            '<b>' + esc(m.nick) + (isLead ? '（当前先导）' : '') + '</b>' +
            '<small>被动：' + esc(m.tag || '平衡协作') + ' ｜ 伤势：' + esc(m.injury || '无') + '</small>' +
            '<small>HP ' + m.hp + '% ｜ 疲劳 ' + (m.fatigue || 0) + '% ｜ 羁绊 ' + (m.bond || 0) + '</small>' +
          '</div>' +
        '</div>' +
        '<div class="p12-w-btns">' +
          (!isLead ? '<button type="button" class="p12-w-act pri" data-w-setlead="' + esc(m.id) + '"><strong>★ 设为当前先导搭档</strong><span>激活野外被动：' + esc(m.tag || '探索支援') + '</span></button>' : '') +
          itemBtns +
        '</div>');
    }

    function openLegendDrawer() {
      openDrawer('event', 'GUIDE // 星轨测绘说明', '野外微肉鸽图例与操作',
        '<div class="p12-w-legend-list">' +
          '<div><b>🔍 缩放与拖拽</b>：按住地图拖拽平移；全屏或按住 Ctrl 滚轮缩放，手机支持双指捏合，右下角可一键复位。</div>' +
          '<div><b>✦ 行动力</b>：踏入未探明新格耗 1 点 AP；已探明节点免费折返（0 耗）。</div>' +
          '<div><b>🌿 生态采集</b>：收获当地特产，两份不同特产可在顶栏「🧪 调配」合成夜光甜果饵。</div>' +
          '<div><b>🐾 野生偶遇 / ⚔️ 领地守卫</b>：和平安抚结契，或原地拉起真对战台；打服后可顺势结契，中途点收起仅暂停绝不认输！</div>' +
          '<div><b>⛺ 安全营地</b>：提供生火休整 / 实战特训 / 高处侦察三选一抉择。</div>' +
          '<div><b>👑 深处霸主</b>：盘踞最深处的强敌；「生态追踪」集齐 2 枚脚印后可解锁战前和平安抚路线！</div>' +
        '</div>');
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
        ? ('<div class="p12-w-quote"><span>🧭 最短路线预估（含已探明 0 耗）</span><b>共需 ' + route.cost + ' AP' + (route.cost <= run.ap ? ' ✓ 可达' : ' · 行动力不足') + '</b></div>')
        : '';

      if (!n.revealed) {
        openDrawer('unknown', 'SIGNAL // UNCHARTED', '雾海未探明区',
          '<p class="p12-w-drdesc">前方被地形水雾遮蔽，推进至相邻航线节点时将自动显形。</p>' +
          routeNote +
          '<div class="p12-w-pills"><span class="p12-w-pill">消耗 ' + cost + ' AP</span><span class="p12-w-pill">随机生态信号</span></div>' +
          '<div class="p12-w-btns">' +
            (isReach
              ? '<button type="button" class="p12-w-act pri" ' + (run.ap >= cost ? '' : 'disabled') + ' data-w-go="' + esc(n.id) + '">✦ 消耗 ' + cost + ' 行动力踏入探明</button>'
              : '<button type="button" class="p12-w-act" disabled><strong>尚未抵达相邻路径</strong><span>请沿蓝色高亮预估航迹推进</span></button>') +
          '</div>');
        return;
      }

      var curPending = (n.id === run.curId && !isDone && n.kind === 'icon');
      var pills = '<div class="p12-w-pills">' +
        (n.mon && n.mon.stage ? '<span class="p12-w-pill">' + esc(n.mon.stage) + '</span>' : '') +
        (n.mon && Array.isArray(n.mon.types) ? '<span class="p12-w-pill">' + esc(n.mon.types.join('/')) + '</span>' : '') +
        '<span class="p12-w-pill">' + (isDone ? '已完成 · 折返 0 AP' : ('消耗 ' + cost + ' AP')) + '</span>' +
      '</div>';
      openDrawer(n.type, 'NODE // ' + String(n.type || '').toUpperCase(), n.title || n.label,
        '<p class="p12-w-drdesc">' + esc(n.desc || '') + '</p>' +
        (n.clue && !isDone ? '<div class="p12-w-quote"><span>🐾 发现发光脚印 · 生态追踪</span><b>' + (run.clues || 0) + '/2</b></div>' : '') +
        routeNote +
        pills +
        '<div class="p12-w-btns">' +
          (curPending
            ? '<button type="button" class="p12-w-act pri" data-w-trigger="' + esc(n.id) + '">✦ 继续处理当前节点</button>'
            : (isReach
              ? (isDone
                  ? '<button type="button" class="p12-w-act" data-w-go="' + esc(n.id) + '"><strong>👣 免费折返（0 行动力）</strong><span>已探明区域可自由折返</span></button>'
                  : '<button type="button" class="p12-w-act pri" ' + (run.ap >= cost ? '' : 'disabled') + ' data-w-go="' + esc(n.id) + '">' + (run.ap >= cost ? '✦ 前往并探索（耗 ' + cost + ' 行动力）' : '行动力不足 · 请撤离结算') + '</button>')
              : '<button type="button" class="p12-w-act" disabled><strong>' + (n.id === run.curId ? '当前正位于此节点' : '未直接相连') + '</strong><span>点击相邻发光节点沿高亮路线推进</span></button>')) +
        '</div>');
    }

    function previewHint(t, act, lead) {
      if (typeof E.previewTameAction !== 'function') return '';
      var pv = E.previewTameAction(t, act, run);
      if (!pv) return '';
      var td = pv.trustDelta >= 0 ? ('+' + pv.trustDelta) : String(pv.trustDelta);
      var ad = pv.alertDelta > 0 ? ('+' + pv.alertDelta) : String(pv.alertDelta);
      return '预计信任 ' + td + ' · 警戒 ' + ad + (pv.decayed ? '（连续重复已衰减）' : '');
    }

    function drawTameDrawer(nodeId) {
      var t = activeTame;
      if (!t) return;
      run.pendingEncounter = { nodeId: nodeId, kind: 'tame', tame: t };
      persist();
      renderResumeBar();
      var lead = run.team.find(function (m) { return m.id === run.leadId; });
      var foodN = run.bag['随身干粮'] || 0, baitN = run.bag['夜光甜果饵'] || 0;
      var sprUrl = lookupSpriteUrl(t.species) || HOLO_BEAST_FALLBACK_URI;
      var remRounds = Math.max(0, (t.maxRounds || 6) - (t.round || 1) + 1);
      var canEscalate = t.over && t.outcome === '激怒转战';

      openDrawer('tame', 'BOND // ' + t.trait + ' · 剩余 ' + remRounds + ' 轮', t.species + ' · ' + t.stage,
        '<div class="p12-w-tame-preview">' +
          '<img class="p12-w-tame-spr" src="' + esc(sprUrl) + '" alt="' + esc(t.species) + '" />' +
          '<div class="p12-w-tame-meta">' +
            '<b>' + esc(t.species) + (t.lv ? (' · Lv.' + t.lv) : '') + '</b>' +
            '<small>' + esc((t.types || ['一般']).join(' / ')) + ' · ' + esc(t.trait) + '</small>' +
            '<small>当前先导：' + esc(lead ? lead.nick : '搭档') + '</small>' +
          '</div>' +
        '</div>' +
        '<div class="p12-w-meters">' +
          '<div class="p12-w-meter"><div class="p12-w-mhd"><span style="color:#059669">✦ 信任（≥70% 结契）</span><span>' + t.trust + '%</span></div><div class="p12-w-mtr"><i style="width:' + t.trust + '%;background:linear-gradient(90deg,#10b981,#38bdf8)"></i></div></div>' +
          '<div class="p12-w-meter"><div class="p12-w-mhd"><span style="color:#e11d48">⚠ 警戒（100% 逃/战）</span><span>' + t.alert + '%</span></div><div class="p12-w-mtr"><i style="width:' + t.alert + '%;background:linear-gradient(90deg,#f59e0b,#f43f5e)"></i></div></div>' +
        '</div>' +
        '<div class="p12-w-quote">' + esc(t.mood) + '</div>' +
        (t.over
          ? '<div class="p12-w-btns">' +
              (canEscalate ? '<button type="button" class="p12-w-act pri" data-w-tame-fight="' + esc(nodeId) + '">⚔️ 它已激怒扑来！立刻迎战</button>' : '') +
              '<button type="button" class="p12-w-act' + (canEscalate ? '' : ' pri') + '" data-w-tame-done="' + esc(nodeId) + '">✓ 确认结果（' + esc(t.outcome) + '）</button>' +
            '</div>'
          : '<div class="p12-w-btns">' +
              '<button type="button" class="p12-w-act" data-w-tact="calm"><strong>🧎 蹲低收声</strong><span>' + esc(previewHint(t, 'calm', lead) || '降低警戒、温和拉近距离') + '</span></button>' +
              '<button type="button" class="p12-w-act" data-w-tact="partner"><strong>🐾 派先导「' + esc(lead ? lead.nick : '搭档') + '」搭话</strong><span>' + esc(previewHint(t, 'partner', lead) || '同属性搭档额外加分') + '</span></button>' +
              '<button type="button" class="p12-w-act" ' + (foodN > 0 ? '' : 'disabled') + ' data-w-tact="food"><strong>🍖 投喂随身干粮（剩 ' + foodN + '）</strong><span>' + esc(previewHint(t, 'food', lead) || '稳定拉升信任') + '</span></button>' +
              '<button type="button" class="p12-w-act" ' + (baitN > 0 ? '' : 'disabled') + ' data-w-tact="bait"><strong>✨ 投喂「夜光甜果饵」（剩 ' + baitN + '）</strong><span>' + esc(previewHint(t, 'bait', lead) || '大幅增信降警') + '</span></button>' +
              '<button type="button" class="p12-w-act" data-w-tact="care"><strong>🩹 轻声照料安抚</strong><span>' + esc(previewHint(t, 'care', lead) || '温和缓解戒备，对「受伤戒备」奇效') + '</span></button>' +
              '<button type="button" class="p12-w-act pri" ' + (t.trust >= 70 ? '' : 'disabled') + ' data-w-tact="bond">' + (t.trust >= 70 ? '✦ 伸手邀约缔结契约！' : '✦ 信任达 70% 解锁伸手结契') + '</button>' +
            '</div>'));
    }

    function drawFallbackBattle(node) {
      var b = activeBattle;
      var lead = run.team.find(function (m) { return m.id === run.leadId; });
      var pct = Math.max(0, Math.round(b.hp / b.max * 100));
      openDrawer(node.type, 'COMBAT // 野外交锋', b.name,
        '<div class="p12-w-meters">' +
          '<div class="p12-w-meter"><div class="p12-w-mhd"><span>敌方</span><span>' + b.hp + '/' + b.max + '</span></div><div class="p12-w-mtr"><i style="width:' + pct + '%;background:#fb7185"></i></div></div>' +
          '<div class="p12-w-meter"><div class="p12-w-mhd"><span>' + esc(lead.nick) + '</span><span>' + lead.hp + '/100</span></div><div class="p12-w-mtr"><i style="width:' + lead.hp + '%;background:#10b981"></i></div></div>' +
        '</div>' +
        '<div class="p12-w-quote">⚔️ ' + esc(b.msg) + '</div>' +
        '<div class="p12-w-btns">' +
          '<button type="button" class="p12-w-act" data-w-bact="heavy"><strong>⚡ 强攻压制</strong><span>高伤害，承受反击</span></button>' +
          '<button type="button" class="p12-w-act" data-w-bact="safe"><strong>🛡️ 稳守牵制</strong><span>中伤害，轻反击</span></button>' +
          (b.hp <= b.max * 0.45 ? '<button type="button" class="p12-w-act pri" data-w-btotame="' + esc(node.id) + '">🤝 敌方已露怯！顺势伸手缔结契约</button>' : '') +
        '</div>');
    }

    function saveCombat(n, snap) {
      if (!snap || !E.recordBattleItems(run, n.id, snap.items || [])) return false;
      run.pendingEncounter = { nodeId: n.id, kind: 'battle', battleState: snap };
      persist();
      return true;
    }

    function launchWildCombat(n, savedBattleState) {
      var pending = run.pendingEncounter;
      if (pending && pending.nodeId !== n.id) return;
      if (pending && pending.kind === 'battle') savedBattleState = pending.battleState;
      if (savedBattleState && !saveCombat(n, savedBattleState)) return setToast('背包对应道具或契约球库存不足，操作未生效');
      var launch = opts.onBattle || opts.launchBattle;
      if (typeof launch === 'function') {
        var bSpec = E.buildBattleSetup(run, n);
        run.pendingEncounter = { nodeId: n.id, kind: 'battle', battleState: savedBattleState || null };
        persist();
        renderResumeBar();
        setToast('⚔️ 正在拉起 S4-B 全息对战台…');
        launch(bSpec, function (res) {
          // 若是玩家中途点「收起」暂停，保留战斗进度，绝不判负也不清节点！
          if (res && res.paused) {
            if (!saveCombat(n, res.battleState)) return setToast('背包对应道具或契约球库存不足，操作未生效');
            closeDrawer();
            renderHud();
            setToast('⏸ 遭遇战已暂停，可随时点击下方恢复继续交锋');
            return;
          }
          var ar = E.applyBattleResult(run, n.id, res);
          if (!ar.ok) { setToast(ar.reason || '探索结算同步失败，请稍后重试'); return false; }
          run.pendingEncounter = null;
          persist();
          renderHud();
          renderMap();
          if (ar.captured) {
            playSfx('bondOk');
            var capName = (res && res.captured && (res.captured['物种'] || res.captured['异兽'])) || (n.mon ? n.mon.species : n.title);
            openDrawer(n.type, 'CAPTURED // 契约球收服成功', capName + ' 已收入契约球',
              '<p class="p12-w-drdesc">✦ 契约球闪烁定格！你已在战斗中成功收服「' + esc(capName) + '」，战利品「' + esc(ar.loot) + '」也已同步入袋。</p>' +
              '<div class="p12-w-btns">' +
                '<button type="button" class="p12-w-act pri" data-w-clear="' + esc(n.id) + '"><strong>✦ 收好新伙伴与战利品，继续探索</strong></button>' +
              '</div>');
          } else if (ar.won) {
            playSfx('gather');
            openDrawer(n.type, 'VICTORY // 战果同步', (n.mon ? n.mon.species : n.title) + ' 被打服',
              '<p class="p12-w-drdesc">战斗胜利！战利品「' + esc(ar.loot) + '」已实时入袋。现在可顺势伸手缔结契约，或继续推进地图。</p>' +
              '<div class="p12-w-btns">' +
                '<button type="button" class="p12-w-act pri" data-w-btotame="' + esc(n.id) + '">✦ 趁它被打服，进入定心结契</button>' +
                '<button type="button" class="p12-w-act" data-w-clear="' + esc(n.id) + '"><strong>➡️ 收好战利品，继续探索</strong></button>' +
              '</div>');
          } else {
            playSfx('tameBad');
            openDrawer(n.type, 'AFTER // 遭遇收尾', (n.mon ? n.mon.species : n.title) + ' 脱身离去',
              '<p class="p12-w-drdesc">本次交锋已按战果同步我方损耗与经验（' + esc((res && res.result) || '撤退') + '）。可点底栏队员及时使用回复喷雾休整。</p>' +
              '<div class="p12-w-btns">' +
                '<button type="button" class="p12-w-act pri" data-w-clear="' + esc(n.id) + '"><strong>➡️ 整备队伍，继续探索</strong></button>' +
              '</div>');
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
        activeBattle = { node: n, name: n.title, hp: isBoss ? 110 : 80, max: isBoss ? 110 : 80, msg: '敌方摆出迎战架势！' };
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
        openDrawer('gather', 'GATHER // 采集', n.title,
          '<p class="p12-w-drdesc">' + esc(n.desc) + '</p>' +
          '<div class="p12-w-btns"><button type="button" class="p12-w-act pri" data-w-gather="' + esc(n.id) + '">✦ 采摘并收入即时背包</button></div>');
      } else if (n.type === 'event') {
        var choices = Array.isArray(n.eventChoices) && n.eventChoices.length ? n.eventChoices : [
          { key: 'lamp', title: '🔦 带走「荧光驱虫灯」（藏品）', desc: '本趟生效：后续安抚初始警戒 -15%' },
          { key: 'box', title: '🎒 翻找补给箱', desc: '即时获得当地特产与回复喷雾' }
        ];
        openDrawer('event', 'ENCOUNTER // 奇遇抉择', n.title,
          '<p class="p12-w-drdesc">' + esc(n.desc) + '</p>' +
          '<div class="p12-w-btns">' +
            choices.map(function (c) {
              return '<button type="button" class="p12-w-act" data-w-ev="' + esc(c.key) + ':' + esc(n.id) + '"><strong>' + esc(c.title) + '</strong><span>' + esc(c.desc || '') + '</span></button>';
            }).join('') +
          '</div>');
      } else if (n.type === 'merchant') {
        var offers = Array.isArray(n.shopOffers) && n.shopOffers.length ? n.shopOffers : [
          { idx: 0, costItem: run.specialties[0], costQty: 1, giveItem: '夜光甜果饵', giveQty: 1, desc: '现场难得的特制诱饵' }
        ];
        var offerBtns = offers.map(function (of, oi) {
          var have = run.bag[of.costItem] || 0;
          var ok = have >= (of.costQty || 1);
          var giveTxt = of.giveRelic ? ('藏品「' + of.giveRelic + '」') : ('「' + of.giveItem + '」×' + (of.giveQty || 1));
          return '<button type="button" class="p12-w-act pri" ' + (ok ? '' : 'disabled') + ' data-w-shop="' + oi + ':' + esc(n.id) + '">' +
            '<strong>' + (ok ? ('✦ ' + esc(of.costItem) + ' ×' + (of.costQty || 1) + ' → 换' + esc(giveTxt)) : ('缺少 ' + esc(of.costItem) + '（现有 ' + have + '）')) + '</strong>' +
            '<span>' + esc(of.desc || '') + '</span></button>';
        }).join('');
        openDrawer('merchant', 'MERCHANT // 野外货郎', n.title,
          '<p class="p12-w-drdesc">' + esc(n.desc) + '</p>' +
          '<div class="p12-w-btns">' +
            offerBtns +
            '<button type="button" class="p12-w-act" data-w-shop="skip:' + esc(n.id) + '"><strong>➡️ 谢绝离开</strong><span>继续探索</span></button>' +
          '</div>');
      } else if (n.type === 'camp') {
        openDrawer('camp', 'CAMP // 营地三选一', n.title,
          '<p class="p12-w-drdesc">' + esc(n.desc) + '</p>' +
          '<div class="p12-w-btns">' +
            '<button type="button" class="p12-w-act pri" data-w-camp="rest:' + esc(n.id) + '"><strong>🔥 生火休整</strong><span>全队 HP +30 · 疲劳 -12 · 行动力 +2</span></button>' +
            '<button type="button" class="p12-w-act" data-w-camp="train:' + esc(n.id) + '"><strong>⚔️ 实战特训</strong><span>全队成长 +2 · 先导羁绊 +3 · 行动力 +1</span></button>' +
            '<button type="button" class="p12-w-act" data-w-camp="scout:' + esc(n.id) + '"><strong>🔭 高处侦察</strong><span>揭开全图 3 格迷雾 · 行动力 +2</span></button>' +
          '</div>');
      } else if (n.type === 'tame') {
        activeTame = E.createTame(Object.assign({ isBoss: false }, n.mon || {}), run);
        drawTameDrawer(n.id);
      } else if (n.type === 'boss' && run.bossTracked) {
        // 生态追踪集齐 2 枚脚印后，霸主节点解锁战前和平靠近安抚分支！
        var bSpr = lookupSpriteUrl(n.mon && n.mon.species) || HOLO_BEAST_FALLBACK_URI;
        openDrawer('boss', 'TRACKED BOSS // 霸主已锁定', n.title,
          '<div class="p12-w-tame-preview">' +
            '<img class="p12-w-tame-spr" src="' + esc(bSpr) + '" alt="' + esc(n.title) + '" />' +
            '<div class="p12-w-tame-meta"><b>' + esc(n.title) + '</b><small>🐾 已集齐 2 枚脚印：可选择直接交锋，或凭线索和平靠近（初始信任 +25% / 警戒 -20%）！</small></div>' +
          '</div>' +
          '<div class="p12-w-btns">' +
            '<button type="button" class="p12-w-act pri" data-w-boss-tame="' + esc(n.id) + '"><strong>✨ 凭脚印线索和平靠近安抚</strong><span>享受生态追踪高额信任加成，免战结契</span></button>' +
            '<button type="button" class="p12-w-act" data-w-boss-fight="' + esc(n.id) + '"><strong>⚔️ 正面迎战深处霸主</strong><span>拉起 S4-B 全息对战台</span></button>' +
          '</div>');
      } else if (n.type === 'battle' || n.type === 'boss') {
        launchWildCombat(n);
      }
    }

    function openSummary() {
      var sum = E.buildWildSummary(run);
      openDrawer('boss', 'SUMMARY // 仅耗 1 轮 AI', '野外探索结算',
        '<p class="p12-w-drdesc">点击下方按钮即可把整趟探险结果填入聊天框，AI 将立刻续写高光回程剧情：</p>' +
        '<pre class="p12-w-json">' + esc(sum.capsule) + '</pre>' +
        '<div class="p12-w-btns" style="margin-top:10px">' +
          '<button type="button" class="p12-w-act pri" data-w-send ' + (run.over ? 'disabled' : '') + '>' + (run.over ? '✓ 已填入输入框' : '✦ 填入输入框并结束探险') + '</button>' +
        '</div>');
    }

    box.addEventListener('click', function (ev) {
      if (suppressNextClick) { suppressNextClick = false; return; }
      var el = ev.target.closest('[data-w-nid],[data-w-go],[data-w-trigger],[data-w-member],[data-w-setlead],[data-w-useitem],[data-w-bagitem],[data-w-exit],[data-w-reroll],[data-w-mut],[data-w-craft],[data-w-fs],[data-w-zoom],[data-w-legend],[data-w-resume-enc],[data-w-boss-tame],[data-w-boss-fight],[data-w-tame-fight],[data-w-drx],[data-w-gather],[data-w-ev],[data-w-shop],[data-w-camp],[data-w-tact],[data-w-tame-done],[data-w-bact],[data-w-btotame],[data-w-clear],[data-w-send],[data-w-docraft]');
      if (!el) {
        if (ev.target.closest('[data-w-vp]') && !ev.target.closest('[data-w-nid]')) closeDrawer();
        return;
      }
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
        if (run.over) { setToast('本次探险已结算，无需重复发送'); return; }
        var s = E.buildWildSummary(run);
        var okSend = typeof opts.onFinish === 'function' ? opts.onFinish(s.capsule, s.payload) : true;
        if (okSend === false) return;
        run.over = true;
        run.pendingEncounter = null;
        persist();
        renderHud();
        renderMap();
        playSfx('bondOk');
        setToast('✓ 结算胶囊已填入输入框！');
        closeDrawer();
        if (wildFs) setWildFs(false);
        return;
      }
      if (el.hasAttribute('data-w-reroll')) {
        if (run.over || run.pendingEncounter || Object.values(run.realDelta || {}).some(function (n) { return n < 0; })) return;
        run = E.createRun(spec, opts.team || [], { season: opts.season, slot: opts.slot, avoidMutator: run.mutator.id, realBag: opts.realBag });
        closeDrawer(); resetCamera(); renderHud(); renderMap();
        setToast('🎲 已重新生成随机路网与玩法：【' + run.mutator.name + '】');
        return;
      }
      if (el.hasAttribute('data-w-mut')) {
        openDrawer('event', 'MUTATOR // 本局规则', run.mutator.icon + ' ' + run.mutator.name,
          '<p class="p12-w-drdesc">' + esc(run.mutator.detail) + '</p>');
        return;
      }
      if (run.over) {
        setToast('本次探险已结算结束，可点击「撤离结算」再次查看结果');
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
          setToast('切换先导：' + rl.lead.nick + '（' + rl.lead.tag + '）');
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
            setToast('💊 ' + ur.note);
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
        openDrawer('gather', 'CRAFT // 野外调配', '现场合成诱饵',
          '<div class="p12-w-quote"><span>🧪 ' + esc(sp[0]) + ' ×1 + ' + esc(sp[1]) + ' ×1 → 夜光甜果饵</span></div>' +
          '<div class="p12-w-btns"><button type="button" class="p12-w-act pri" ' + (ok ? '' : 'disabled') + ' data-w-docraft>' + (ok ? '✦ 立即合成「夜光甜果饵」' : '材料不足') + '</button></div>');
        return;
      }
      if (el.hasAttribute('data-w-docraft')) {
        if (E.craftBait(run).ok) { playSfx('craft'); setToast('✨ 合成成功！「夜光甜果饵」已实时入袋！'); renderHud(); closeDrawer(); }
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
        setToast(gr.note || ('🌿 收获 ' + gr.items.join('、') + ' 各×' + gr.qty));
        renderHud(); closeDrawer(); checkAutoEnd();
        return;
      }
      if (el.hasAttribute('data-w-ev')) {
        var parts = el.getAttribute('data-w-ev').split(':');
        var er = E.resolveEvent(run, parts[1], parts[0]);
        playSfx(er.note && /脚印/.test(er.note) ? 'clue' : 'gather');
        setToast(er.note || '✨ 奇遇收获已入账');
        renderHud(); closeDrawer(); checkAutoEnd();
        return;
      }
      if (el.hasAttribute('data-w-shop')) {
        var sp2 = el.getAttribute('data-w-shop').split(':');
        var arg = sp2[0] === 'skip' ? false : Number(sp2[0]);
        var mr = E.resolveMerchant(run, sp2[1], arg);
        playSfx(arg === false ? 'move' : 'craft');
        setToast((mr && mr.note) || (arg === false ? '已离开货郎摊' : '✨ 交易完成！'));
        renderHud(); closeDrawer(); checkAutoEnd();
        return;
      }
      if (el.hasAttribute('data-w-camp')) {
        var cp = el.getAttribute('data-w-camp').split(':');
        var mode = cp.length >= 2 ? cp[0] : 'rest';
        var cid = cp.length >= 2 ? cp[1] : cp[0];
        var cr = E.resolveCamp(run, cid, mode);
        playSfx(mode === 'scout' ? 'reveal' : 'heal');
        setToast((cr && cr.note) || (mode === 'train' ? '⚔️ 实战特训完成！' : (mode === 'scout' ? '🔭 高处侦察揭开了附近迷雾！' : '⛺ 休整完成：全队回血 +30，行动力 +2！')));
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
          openDrawer(activeBattle.node.type, 'VICTORY // 战利品入袋', activeBattle.name + ' 认输',
            '<p class="p12-w-drdesc">战斗收尾！获得「' + esc(ar.loot) + '」。你可以趁它被打服顺势缔结契约，或继续探索。</p>' +
            '<div class="p12-w-btns">' +
              '<button type="button" class="p12-w-act pri" data-w-btotame="' + esc(activeBattle.node.id) + '">✦ 趁它被打服，进入定心结契</button>' +
              '<button type="button" class="p12-w-act" data-w-clear="' + esc(activeBattle.node.id) + '"><strong>➡️ 收好战利品，继续探索</strong></button>' +
            '</div>');
        } else {
          activeBattle.msg = lead.nick + '打出 ' + dmg + ' 伤害，受反击 ' + taken + '。';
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
        var tr = E.stepTame(activeTame, el.getAttribute('data-w-tact'), run);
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

  // ---------- ✨ 独立 [安抚建立] S4-B 双轨观测仪（支持切换搭话伙伴 + 行动预测 + 激怒转战联动） ----------
  function mountTame(hostEl, spec, opts) {
    ensureStyle();
    opts = opts || {};
    var E = root.P12WildEngine;
    if (!E) {
      hostEl.innerHTML = '<div style="padding:14px;border-radius:12px;border:1.5px solid rgba(56,189,248,.45);background:#0a1a36;color:#f4f9ff;">安抚引擎未就绪</div>';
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
      ? E.normTeam(opts.team)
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
      leadId: team[0] ? team[0].id : '',
      bag: fakeBag,
      relics: [],
      bonded: [],
      highlights: [],
      rainy: /雨/.test(String(spec['天气'] || spec.weather || ''))
    };
    var saveKey = opts.saveKey || null;
    var tame = null;
    if (saveKey) {
      try {
        var raw = localStorage.getItem(saveKey);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && parsed.tame && parsed.tame.species) {
            tame = parsed.tame;
            if (parsed.bag) fakeRun.bag = parsed.bag;
            if (parsed.leadId) fakeRun.leadId = parsed.leadId;
          }
        }
      } catch (e) {}
    }
    if (!tame) {
      tame = E.createTame(normSpec, fakeRun);
      if (typeof target.trust === 'number' && Number.isFinite(target.trust)) tame.trust = Math.max(0, Math.min(100, target.trust));
      if (typeof target.alert === 'number' && Number.isFinite(target.alert)) tame.alert = Math.max(0, Math.min(100, target.alert));
      if (target.mood && !spec.hint) tame.mood = String(target.mood);
    }
    var toastMsg = '';
    var toastTimer = null;

    function persist() {
      if (!saveKey) return;
      try { localStorage.setItem(saveKey, JSON.stringify({ tame: tame, bag: fakeRun.bag, leadId: fakeRun.leadId })); } catch (e) {}
    }
    function showToast(msg) {
      toastMsg = msg;
      render();
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toastMsg = ''; render(); }, 2200);
    }
    function tameHint(act) {
      if (typeof E.previewTameAction !== 'function') return '';
      var pv = E.previewTameAction(tame, act, fakeRun);
      if (!pv) return '';
      var td = pv.trustDelta >= 0 ? ('+' + pv.trustDelta) : String(pv.trustDelta);
      var ad = pv.alertDelta > 0 ? ('+' + pv.alertDelta) : String(pv.alertDelta);
      return '信任 ' + td + ' · 警戒 ' + ad + (pv.decayed ? '（重复衰减）' : '');
    }

    function render() {
      var lead = team.find(function (m) { return m.id === fakeRun.leadId; }) || team[0] || { nick: '先导搭档', types: [] };
      var foodN = fakeRun.bag['随身干粮'] || 0;
      var baitN = fakeRun.bag['夜光甜果饵'] || 0;
      var sum = E.buildTameSummary(tame);
      var sprUrl = lookupSpriteUrl(tame.species) || HOLO_BEAST_FALLBACK_URI;
      var typeIconsHtml = (tame.types || []).map(function (tp) {
        var u = typeIconUrl(tp);
        return u ? '<img class="tame-type-ico" src="' + esc(u) + '" alt="' + esc(tp) + '" />' : '';
      }).join('');
      var rem = Math.max(0, (tame.maxRounds || 6) - (tame.round || 1) + 1);
      var statusText = tame.over ? (tame.outcome || '已结束') : (tame.trust >= 70 ? ('可结契 · 剩 ' + rem + ' 轮') : ('第 ' + tame.round + '/' + (tame.maxRounds || 6) + ' 回合'));
      var partnerPicker = team.length > 1 ? '<div class="p12-tame-partners">' + team.map(function (m) {
        var same = (m.types || []).some(function (tp) { return (tame.types || []).indexOf(tp) >= 0; });
        return '<button type="button" class="p12-tp-chip' + (m.id === lead.id ? ' on' : '') + (same ? ' is-same' : '') + '" data-tame-lead="' + esc(m.id) + '">' + esc(m.nick) + (same ? ' · 同系+10' : '') + '</button>';
      }).join('') + '</div>' : '';
      var canEscalate = !tame.submitted && tame.over && tame.outcome === '激怒转战' && typeof opts.onEscalationBattle === 'function';

      hostEl.innerHTML =
        '<div class="p12-tame-shell p12-tame-card">' +
          '<div class="p12-tame-holo">' +
            '<img class="p12-tame-spr" src="' + esc(sprUrl) + '" alt="' + esc(tame.species) + '" />' +
            '<div class="p12-tame-orbit" aria-hidden="true"></div>' +
            '<strong class="p12-tame-sp">' + esc(tame.species) + (tame.lv ? (' · Lv.' + esc(tame.lv)) : '') + '</strong>' +
            '<div class="p12-tame-sub">' +
              typeIconsHtml +
              '<span>' + esc((tame.types || ['一般']).join(' / ')) + ' · ' + esc(tame.stage) + ' · ' + esc(tame.trait) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="p12-tame-panel">' +
            '<div class="p12-tame-hd">' +
              '<div><span class="p12-tame-kicker">BOND // 定心结契 · 双轨观测</span>' +
              '<h4 class="p12-tame-title">' + esc(tame.species) + ' · ' + esc(tame.stage) + '</h4></div>' +
              '<span class="p12-tame-round">' + esc(statusText) + '</span>' +
            '</div>' +
            (toastMsg ? '<div class="p12-tame-toast">' + esc(toastMsg) + '</div>' : '') +
            '<div class="p12-tame-meter">' +
              '<div class="p12-tame-mhd"><span class="tm-trust">信任度（≥70% 解锁缔结）</span><b class="tm-num">' + tame.trust + '%</b></div>' +
              '<div class="p12-tame-track"><i style="width:' + tame.trust + '%;background:linear-gradient(90deg,#10B981,#38BDF8)"></i></div>' +
            '</div>' +
            '<div class="p12-tame-meter">' +
              '<div class="p12-tame-mhd"><span class="tm-alert">警戒值（100% 逃/战）</span><b class="tm-num">' + tame.alert + '%</b></div>' +
              '<div class="p12-tame-track"><i style="width:' + tame.alert + '%;background:linear-gradient(90deg,#F59E0B,#F43F5E)"></i></div>' +
            '</div>' +
            '<div class="p12-tame-quote">' + esc(tame.mood) + '</div>' +
            partnerPicker +
            (tame.log.length ? '<div class="p12-tame-logs">' + tame.log.slice(-3).map(function (l) { return '<span>• ' + esc(l) + '</span>'; }).join('') + '</div>' : '') +
            (tame.over
              ? '<div class="p12-tame-over">' +
                  '<strong>结果：' + esc(tame.outcome) + '</strong>' +
                  (canEscalate ? '<button type="button" class="p12-tame-act span2" data-tame-escalate>⚔️ 它已激怒扑来！立刻进入战斗台</button>' : '') +
                  '<button type="button" class="p12-tame-act span2" data-tame-send ' + (tame.submitted || tame.battleState ? 'disabled' : '') + '>' + (tame.submitted ? '✓ 结算已填入待发区域' : '✦ 写入安抚结算胶囊') + '</button>' +
                '</div>'
              : '<div class="p12-tame-btns p12-tame-acts">' +
                  '<button type="button" class="p12-tame-act" data-tame-act="calm"><strong>蹲低收声</strong><small>' + esc(tameHint('calm') || '放缓动作降温降警') + '</small></button>' +
                  '<button type="button" class="p12-tame-act" data-tame-act="partner"><strong>派「' + esc(lead.nick) + '」搭话</strong><small>' + esc(tameHint('partner') || '同属性亲和额外加分') + '</small></button>' +
                  '<button type="button" class="p12-tame-act" ' + (foodN > 0 ? '' : 'disabled') + ' data-tame-act="food"><strong>随身干粮（剩 ' + foodN + '）</strong><small>' + esc(tameHint('food') || '稳步提升信任') + '</small></button>' +
                  '<button type="button" class="p12-tame-act" ' + (baitN > 0 ? '' : 'disabled') + ' data-tame-act="bait"><strong>夜光甜果饵（剩 ' + baitN + '）</strong><small>' + esc(tameHint('bait') || '大幅增信降警') + '</small></button>' +
                  '<button type="button" class="p12-tame-act" data-tame-act="care"><strong>轻声照料安抚</strong><small>' + esc(tameHint('care') || '温和缓解戒备') + '</small></button>' +
                  '<button type="button" class="p12-tame-act" data-tame-send><strong>结束并写入胶囊</strong><small>当前：' + esc(sum.payload['结果']) + '</small></button>' +
                  '<button type="button" class="p12-tame-act span2" ' + (tame.trust >= 70 ? '' : 'disabled') + ' data-tame-act="bond">' + (tame.trust >= 70 ? '✦ 伸手邀约缔结契约！' : '伸手邀约缔结契约（需信任 ≥70%）') + '</button>' +
                '</div>') +
          '</div>' +
        '</div>';

      var holoImg = hostEl.querySelector('.p12-tame-spr');
      if (holoImg) {
        holoImg.addEventListener('error', function () {
          if (holoImg.src !== HOLO_BEAST_FALLBACK_URI) holoImg.src = HOLO_BEAST_FALLBACK_URI;
        });
      }
    }

    var onTameClick = function (ev) {
      var leadChip = ev.target.closest('[data-tame-lead]');
      if (leadChip) {
        fakeRun.leadId = leadChip.getAttribute('data-tame-lead');
        persist();
        playSfx('move');
        render();
        return;
      }
      var actBtn = ev.target.closest('[data-tame-act]');
      if (actBtn) {
        var r = E.stepTame(tame, actBtn.getAttribute('data-tame-act'), fakeRun);
        persist();
        if (r && !r.ok && r.reason) showToast(r.reason);
        else {
          if (r && r.bonded) playSfx('bondOk');
          else if (r && r.ended) playSfx('tameBad');
          else playSfx('tameGood');
          render();
        }
        return;
      }
      if (ev.target.closest('[data-tame-escalate]') && typeof opts.onEscalationBattle === 'function') {
        if (tame.submitted || tame.outcome !== '激怒转战') return;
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
        if (tame.battleState) return;
        if (tame.submitted) { showToast('安抚结算已填入，无需重复发送'); return; }
        var preview = Object.assign({}, tame, { over: true, outcome: tame.outcome || '主动结束安抚' });
        var s = E.buildTameSummary(preview);
        var ok = typeof opts.onFinish === 'function' ? opts.onFinish(s.capsule, s.payload) : true;
        if (ok === false) return;
        tame.over = true;
        tame.submitted = true;
        tame.outcome = preview.outcome;
        persist();
        playSfx('bondOk');
        render();
        showToast('✓ 安抚结算已加入待发区域');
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