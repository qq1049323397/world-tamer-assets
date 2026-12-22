/* p12-wild-bundle.js — WT-v7 Wild Roguelike & Bond Runtime */
;
(function(){
;
if(window.__p12WildLoaded)return;
;
window.P12_WILD_CSS="/* ==========================================================================\n   hook/wild/wild.css — S4-B 晴空星轨测绘野外沙盘 & 双轨安抚全息观测仪\n   1:1 对齐定稿预览工坊（深海星蓝毛玻璃 × 冰青 #7DEAFF × 香槟金 #F2D594 × 自转星轨罗盘 × 零溢出流体自适应）\n   ========================================================================== */\n.p12-wild-root {\n  --navy: #0d2042;\n  --navy-deep: #071329;\n  --navy-glass: rgba(10, 26, 54, 0.90);\n  --sky: #1769c2;\n  --cyan: #38bdf8;\n  --cyan-ice: #7deaff;\n  --mint: #10b981;\n  --gold: #d9b36c;\n  --gold-bright: #f2d594;\n  --coral: #fb7185;\n  --hot: #f43f5e;\n  --cta-grad: linear-gradient(100deg, #1769c2 0%, #0ea5e9 52%, #d9b36c 100%);\n  --mono: \"DIN Alternate\", \"Bahnschrift\", \"JetBrains Mono\", Consolas, monospace;\n  --sans: \"HarmonyOS Sans SC\", \"Source Han Sans SC\", \"Noto Sans SC\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif;\n  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);\n\n  position: relative;\n  width: 100%;\n  max-width: 1180px;\n  aspect-ratio: 16 / 9;\n  min-height: 500px;\n  max-height: 700px;\n  margin: 12px auto;\n  border-radius: 16px;\n  overflow: hidden;\n  border: 1.5px solid rgba(56, 189, 248, 0.48);\n  background: #dcecf8;\n  color: #f4f9ff;\n  font-family: var(--sans);\n  box-shadow: 0 20px 48px rgba(7, 19, 41, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.36);\n  container-type: size;\n  isolation: isolate;\n  user-select: none;\n  box-sizing: border-box;\n}\n.p12-wild-root *, .p12-wild-root *::before, .p12-wild-root *::after {\n  box-sizing: border-box;\n}\n\n/* 1. 实景测绘底图 + 细等高测绘网格 + 骤雨动画层 */\n.p12-wild-bg {\n  position: absolute;\n  inset: -6px;\n  width: calc(100% + 12px);\n  height: calc(100% + 12px);\n  object-fit: cover;\n  z-index: 0;\n  pointer-events: none;\n  transition: transform 0.42s var(--ease-out), filter 0.5s ease;\n}\n.p12-wild-root.drawer-open .p12-wild-bg {\n  transform: translateX(-14px) scale(1.02);\n}\n.p12-wild-root.rainy .p12-wild-bg {\n  filter: brightness(0.86) saturate(1.12) hue-rotate(6deg);\n}\n.p12-wild-grid {\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n  pointer-events: none;\n  opacity: 0.16;\n  background-image:\n    linear-gradient(to right, #0d2042 1px, transparent 1px),\n    linear-gradient(to bottom, #0d2042 1px, transparent 1px);\n  background-size: 56px 56px;\n}\n.p12-wild-rain {\n  position: absolute;\n  inset: -40px;\n  z-index: 2;\n  pointer-events: none;\n  opacity: 0;\n  background: repeating-linear-gradient(112deg, rgba(56, 189, 248, 0.30) 0 1.5px, transparent 1.5px 24px);\n  transition: opacity 0.35s ease;\n  animation: p12WildRainFall 0.48s linear infinite;\n}\n@keyframes p12WildRainFall {\n  from { transform: translate(0, -28px); }\n  to { transform: translate(-12px, 28px); }\n}\n.p12-wild-root.rainy .p12-wild-rain {\n  opacity: 1;\n}\n\n/* 2. 顶部 S4-B 深海星蓝毛玻璃导航条 */\n.p12-wild-top {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  z-index: 25;\n  padding: 10px 16px 0;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  pointer-events: none;\n}\n.p12-wild-top > * {\n  pointer-events: auto;\n}\n.p12-w-grp {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  min-width: 0;\n}\n.p12-w-btn {\n  min-height: 36px;\n  padding: 0 13px;\n  background: rgba(10, 26, 54, 0.88);\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  border: 1px solid rgba(125, 211, 252, 0.42);\n  color: #f4f9ff;\n  cursor: pointer;\n  font: 700 12px/1 var(--sans);\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  clip-path: polygon(7px 0, 100% 0, calc(100% - 7px) 100%, 0 100%);\n  white-space: nowrap;\n  box-shadow: 0 6px 16px rgba(4, 12, 28, 0.24);\n  transition: border-color 0.16s, background 0.16s, transform 0.14s;\n}\n.p12-w-btn:hover {\n  border-color: var(--gold-bright);\n  background: rgba(17, 43, 86, 0.96);\n  transform: translateY(-1px);\n}\n.p12-w-btn.sun {\n  background: linear-gradient(135deg, rgba(23, 105, 194, 0.94), rgba(14, 116, 178, 0.92));\n  border-color: var(--gold-bright);\n  color: #ffffff;\n}\n\n.p12-w-zone {\n  padding: 6px 24px 8px;\n  background: linear-gradient(180deg, rgba(10, 26, 54, 0.93), rgba(16, 40, 82, 0.89));\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  border: 1px solid rgba(125, 211, 252, 0.45);\n  border-bottom: 2.5px solid var(--cyan);\n  clip-path: polygon(0 0, 100% 0, calc(100% - 14px) 100%, 14px 100%);\n  text-align: center;\n  min-width: 0;\n  box-shadow: 0 8px 22px rgba(7, 19, 41, 0.30);\n}\n.p12-w-zone b {\n  display: block;\n  font-size: clamp(13.5px, 1.55cqw, 17.5px);\n  font-weight: 900;\n  color: #ffffff;\n  letter-spacing: 0.06em;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.p12-w-zone small {\n  display: block;\n  font: 700 10.5px/1.1 var(--mono);\n  color: var(--cyan-ice);\n  margin-top: 2px;\n  letter-spacing: 0.05em;\n}\n\n.p12-w-mut {\n  min-height: 36px;\n  padding: 3px 14px;\n  border-radius: 999px;\n  background: rgba(254, 243, 199, 0.94);\n  border: 1.5px solid #d97706;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  cursor: pointer;\n  max-width: 220px;\n  box-shadow: 0 6px 14px rgba(7, 19, 41, 0.16);\n  transition: transform 0.14s, border-color 0.16s;\n}\n.p12-w-mut:hover {\n  transform: translateY(-1px);\n}\n.p12-w-mut b {\n  font-size: 11px;\n  color: #78350f;\n  font-weight: 900;\n  line-height: 1.15;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.p12-w-mut span {\n  font-size: 10px;\n  color: #92400e;\n  font-weight: 700;\n  line-height: 1.15;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.p12-wild-root.rainy .p12-w-mut {\n  background: rgba(14, 116, 144, 0.93);\n  border-color: var(--cyan-ice);\n}\n.p12-wild-root.rainy .p12-w-mut b,\n.p12-wild-root.rainy .p12-w-mut span {\n  color: #f0f9ff;\n}\n\n/* 3. 右上角 SVG 自转星轨刻度行动力罗盘 */\n.p12-w-ap {\n  position: absolute;\n  top: 64px;\n  right: 18px;\n  z-index: 24;\n  width: clamp(78px, 8.6cqw, 102px);\n  height: clamp(78px, 8.6cqw, 102px);\n  display: grid;\n  place-items: center;\n  text-align: center;\n  pointer-events: none;\n  filter: drop-shadow(0 10px 22px rgba(7, 19, 41, 0.28));\n  transition: right 0.34s var(--ease-out);\n}\n.p12-wild-root.drawer-open .p12-w-ap {\n  right: min(370px, 34cqw);\n}\n.p12-w-ap svg {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n}\n.p12-w-ap .ap-bg {\n  fill: rgba(244, 249, 255, 0.92);\n  stroke: #38bdf8;\n  stroke-width: 2.2;\n}\n.p12-w-ap .ap-dash {\n  stroke: #0d2042;\n  stroke-opacity: 0.30;\n  transform-origin: 60px 60px;\n  animation: p12CompassSpin 26s linear infinite;\n}\n@keyframes p12CompassSpin {\n  to { transform: rotate(360deg); }\n}\n.p12-w-ap .ap-tick {\n  fill: #0d2042;\n  fill-opacity: 0.72;\n}\n.p12-w-ap .w-ap-inner {\n  position: relative;\n  z-index: 2;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n}\n.p12-w-ap .ap-l {\n  display: block;\n  font-size: 10px;\n  font-weight: 800;\n  color: #0d2042;\n  line-height: 1.1;\n}\n.p12-w-ap .ap-n {\n  display: block;\n  font: 900 clamp(24px, 2.7cqw, 32px)/1 var(--mono);\n  color: #071329;\n}\n.p12-w-ap .ap-n.low {\n  color: #e11d48;\n}\n.p12-w-ap .ap-s {\n  display: inline-block;\n  margin-top: 2px;\n  padding: 1px 6px;\n  border-radius: 99px;\n  background: rgba(10, 26, 54, 0.88);\n  color: var(--gold-bright);\n  font-size: 9.5px;\n  font-weight: 800;\n  white-space: nowrap;\n}\n\n/* 顶部状态提示胶囊 */\n.p12-w-toast {\n  position: absolute;\n  top: 58px;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 22;\n  background: rgba(10, 26, 54, 0.86);\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  color: #eaf4ff;\n  border: 1px solid rgba(125, 211, 252, 0.42);\n  border-radius: 999px;\n  padding: 5px 15px;\n  font-size: 11.5px;\n  font-weight: 700;\n  max-width: 64%;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  pointer-events: none;\n  box-shadow: 0 8px 18px rgba(4, 12, 28, 0.28);\n}\n\n/* 4. 中央星轨测绘路网 + 呼吸脉冲圆节点 + 冰青 TAMER 全息信标 */\n.p12-w-viewport {\n  position: absolute;\n  top: 58px;\n  bottom: 58px;\n  left: 16px;\n  right: 16px;\n  z-index: 12;\n  display: grid;\n  place-items: center;\n  transition: right 0.34s var(--ease-out), left 0.34s var(--ease-out);\n}\n.p12-wild-root.drawer-open .p12-w-viewport {\n  right: calc(min(344px, 33cqw) + 26px);\n}\n.p12-w-board {\n  position: relative;\n  width: 96%;\n  height: 94%;\n}\n.p12-w-svg {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  pointer-events: none;\n  overflow: visible;\n}\n.p12-w-svg path.w-route-flow {\n  animation: p12RouteDash 1.8s linear infinite;\n}\n@keyframes p12RouteDash {\n  to { stroke-dashoffset: -36; }\n}\n\n.p12-w-dot {\n  position: absolute;\n  transform: translate(-50%, -50%);\n  width: clamp(18px, 2.1cqw, 23px);\n  height: clamp(18px, 2.1cqw, 23px);\n  border-radius: 50%;\n  background: rgba(244, 249, 255, 0.94);\n  border: 2px solid #0d2042;\n  display: grid;\n  place-items: center;\n  cursor: pointer;\n  z-index: 14;\n  box-shadow: 0 4px 10px rgba(7, 19, 41, 0.28);\n  transition: transform 0.18s, border-color 0.18s, box-shadow 0.18s;\n}\n.p12-w-dot::after {\n  content: \"\";\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: #0d2042;\n}\n.p12-w-dot.reachable {\n  border-color: var(--gold-bright);\n  background: #ffffff;\n  box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.36), 0 0 14px rgba(242, 213, 148, 0.72);\n  transform: translate(-50%, -50%) scale(1.18);\n}\n.p12-w-dot.reachable::after {\n  background: var(--sky);\n}\n.p12-w-dot.visited {\n  border-color: var(--cyan);\n  background: #e0f2fe;\n}\n.p12-w-dot.visited::after {\n  background: var(--sky);\n}\n\n.p12-w-node {\n  position: absolute;\n  transform: translate(-50%, -50%);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  cursor: pointer;\n  z-index: 15;\n  transition: left 0.4s ease, top 0.4s ease, transform 0.18s var(--ease-out);\n}\n.p12-w-node:hover {\n  transform: translate(-50%, -54%) scale(1.07);\n}\n.p12-w-node.locked {\n  opacity: 0.86;\n  filter: saturate(0.75);\n}\n.p12-w-node.done .p12-w-orb {\n  filter: saturate(0.58) brightness(0.95);\n}\n\n.p12-w-orb {\n  position: relative;\n  width: clamp(50px, 6.2cqw, 72px);\n  height: clamp(50px, 6.2cqw, 72px);\n  border-radius: 50%;\n  padding: 3px;\n  background: rgba(255, 255, 255, 0.94);\n  border: 2px solid rgba(56, 189, 248, 0.65);\n  display: grid;\n  place-items: center;\n  box-shadow: 0 8px 22px rgba(7, 19, 41, 0.34);\n  transition: transform 0.18s var(--ease-out), border-color 0.18s, box-shadow 0.18s;\n}\n.p12-w-node.type-boss .p12-w-orb {\n  width: clamp(60px, 7.2cqw, 82px);\n  height: clamp(60px, 7.2cqw, 82px);\n  border-color: var(--gold-bright);\n  border-width: 2.5px;\n}\n.p12-w-orb img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  border-radius: 50%;\n  display: block;\n}\n.p12-w-node.reachable .p12-w-orb,\n.p12-w-node.current .p12-w-orb {\n  border-color: var(--gold-bright);\n  background: #ffffff;\n  animation: p12NodePulse 1.8s ease-in-out infinite;\n}\n@keyframes p12NodePulse {\n  0%, 100% {\n    box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.52), 0 0 22px rgba(242, 213, 148, 0.72), 0 8px 22px rgba(7, 19, 41, 0.40);\n  }\n  50% {\n    box-shadow: 0 0 0 8px rgba(56, 189, 248, 0.20), 0 0 32px rgba(242, 213, 148, 0.96), 0 8px 22px rgba(7, 19, 41, 0.40);\n  }\n}\n.p12-w-node.selected .p12-w-orb {\n  border-color: var(--cyan-ice);\n  box-shadow: 0 0 0 4px rgba(125, 234, 255, 0.48), 0 10px 26px rgba(7, 19, 41, 0.44);\n  transform: scale(1.08);\n}\n\n.p12-w-chk {\n  position: absolute;\n  bottom: -2px;\n  right: -2px;\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  background: var(--mint);\n  color: #ffffff;\n  font-size: 11px;\n  font-weight: 900;\n  display: grid;\n  place-items: center;\n  border: 2px solid #ffffff;\n}\n.p12-w-clue {\n  position: absolute;\n  top: -4px;\n  right: -4px;\n  width: 20px;\n  height: 20px;\n  border-radius: 50%;\n  background: var(--gold-bright);\n  color: #071329;\n  font-size: 11px;\n  font-weight: 900;\n  display: grid;\n  place-items: center;\n  border: 1.5px solid #ffffff;\n}\n.p12-w-cap {\n  padding: 2px 9px;\n  border-radius: 999px;\n  background: rgba(9, 23, 48, 0.90);\n  border: 1px solid rgba(125, 211, 252, 0.38);\n  color: #ffffff;\n  font-size: clamp(10px, 1.1cqw, 11.5px);\n  font-weight: 800;\n  white-space: nowrap;\n  box-shadow: 0 4px 10px rgba(4, 12, 28, 0.28);\n}\n.p12-w-node.selected .p12-w-cap,\n.p12-w-node.current .p12-w-cap {\n  background: var(--sky);\n  border-color: var(--gold-bright);\n}\n\n.p12-w-pin {\n  position: absolute;\n  transform: translate(-50%, -88%);\n  z-index: 22;\n  pointer-events: none;\n  transition: left 0.36s var(--ease-out), top 0.36s var(--ease-out);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  animation: p12PinBob 1.6s ease-in-out infinite;\n}\n@keyframes p12PinBob {\n  0%, 100% { margin-top: 0; }\n  50% { margin-top: -5px; }\n}\n.p12-w-pin span {\n  display: block;\n  padding: 1px 6px;\n  border-radius: 4px;\n  background: rgba(9, 23, 48, 0.92);\n  border: 1px solid rgba(125, 234, 255, 0.45);\n  color: var(--gold-bright);\n  font: 900 10px/1.2 var(--mono);\n  letter-spacing: 0.08em;\n  margin-bottom: 2px;\n}\n.p12-w-pin svg {\n  width: 22px;\n  height: 18px;\n  filter: drop-shadow(0 3px 6px rgba(7, 19, 41, 0.55));\n}\n\n/* 5. 底部 S4-B 深海星蓝毛玻璃收获与先导小队栏 */\n.p12-wild-bot {\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  min-height: 54px;\n  z-index: 26;\n  background: rgba(8, 22, 46, 0.90);\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  border-top: 1.5px solid rgba(56, 189, 248, 0.40);\n  padding: 7px 16px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  color: #f4f9ff;\n}\n.p12-w-bsec {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n}\n.p12-w-meta {\n  display: inline-flex;\n  align-items: baseline;\n  gap: 4px;\n  padding-right: 10px;\n  border-right: 1px solid rgba(255, 255, 255, 0.22);\n  flex-shrink: 0;\n  white-space: nowrap;\n}\n.p12-w-meta span {\n  font-size: 12px;\n  color: rgba(203, 224, 255, 0.92);\n  font-weight: 800;\n}\n.p12-w-meta b {\n  font: 900 15px/1 var(--mono);\n  color: var(--gold-bright);\n}\n\n.p12-w-loot {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  overflow-x: auto;\n  max-width: 46cqw;\n  scrollbar-width: none;\n}\n.p12-w-loot::-webkit-scrollbar {\n  display: none;\n}\n.p12-w-slot {\n  min-height: 32px;\n  padding: 0 11px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.10);\n  border: 1px solid rgba(125, 211, 252, 0.36);\n  color: #eaf4ff;\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11.5px;\n  font-weight: 700;\n  cursor: pointer;\n  white-space: nowrap;\n  flex-shrink: 0;\n  transition: border-color 0.15s, background 0.15s;\n}\n.p12-w-slot:hover {\n  border-color: var(--cyan-ice);\n  background: rgba(56, 189, 248, 0.20);\n}\n.p12-w-slot.relic {\n  background: rgba(242, 213, 148, 0.16);\n  border-color: var(--gold-bright);\n  color: var(--gold-bright);\n}\n.p12-w-slot.craft {\n  background: linear-gradient(100deg, #b47818, #f2d594);\n  color: #071329;\n  border-color: #ffffff;\n  font-weight: 900;\n}\n\n.p12-w-squad {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  overflow-x: auto;\n  scrollbar-width: none;\n}\n.p12-w-squad::-webkit-scrollbar {\n  display: none;\n}\n.p12-w-sq {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  padding: 4px 11px 4px 7px;\n  background: rgba(20, 44, 86, 0.84);\n  border: 1px solid rgba(125, 211, 252, 0.32);\n  clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);\n  color: #ffffff;\n  cursor: pointer;\n  min-width: 84px;\n  flex-shrink: 0;\n  transition: border-color 0.15s, background 0.15s;\n}\n.p12-w-sq.lead {\n  border-color: var(--gold-bright);\n  background: rgba(20, 56, 108, 0.95);\n}\n.p12-w-sq img.sq-ico {\n  width: 30px;\n  height: 30px;\n  border-radius: 6px;\n  object-fit: contain;\n  background: rgba(255, 255, 255, 0.12);\n  flex: none;\n}\n.p12-w-sq .sq-info {\n  min-width: 58px;\n  flex: 1;\n}\n.p12-w-sq .st {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  font-size: 11px;\n  font-weight: 800;\n  gap: 5px;\n  white-space: nowrap;\n}\n.p12-w-sq .st em {\n  font: 700 10px/1 var(--mono);\n  font-style: normal;\n  color: var(--cyan-ice);\n}\n.p12-w-sq.lead .st em {\n  color: var(--gold-bright);\n}\n.p12-w-sq .sh {\n  height: 4px;\n  background: rgba(255, 255, 255, 0.18);\n  border-radius: 99px;\n  overflow: hidden;\n  margin-top: 3px;\n}\n.p12-w-sq .sh i {\n  display: block;\n  height: 100%;\n  background: var(--mint);\n  border-radius: 99px;\n  transition: width 0.25s;\n}\n.p12-w-sq .sh i.low {\n  background: var(--hot);\n}\n\n/* 6. 右侧悬浮圆角深海星蓝毛玻璃详情抽屉（1:1 预览工坊 S4-B 样式） */\n.p12-w-drawer {\n  position: absolute;\n  top: 64px;\n  right: 16px;\n  bottom: 66px;\n  width: min(344px, 33cqw);\n  min-width: 278px;\n  z-index: 30;\n  pointer-events: none;\n  padding: 16px 18px;\n  border-radius: 16px;\n  background: linear-gradient(155deg, rgba(10, 26, 54, 0.93), rgba(17, 39, 76, 0.89));\n  backdrop-filter: blur(14px);\n  -webkit-backdrop-filter: blur(14px);\n  border: 1.5px solid rgba(242, 213, 148, 0.50);\n  box-shadow: 0 20px 46px rgba(4, 12, 28, 0.50);\n  color: #f4f9ff;\n  transform: translateX(calc(100% + 24px));\n  opacity: 0;\n  transition: transform 0.32s var(--ease-out), opacity 0.22s ease;\n  display: flex;\n  flex-direction: column;\n}\n.p12-w-drawer.open {\n  transform: translateX(0);\n  opacity: 1;\n  pointer-events: auto;\n}\n.p12-w-drhd {\n  display: flex;\n  align-items: center;\n  gap: 11px;\n}\n.p12-w-drico {\n  width: 46px;\n  height: 46px;\n  border-radius: 50%;\n  border: 2px solid rgba(242, 213, 148, 0.65);\n  background: #0d2042;\n  object-fit: cover;\n  flex-shrink: 0;\n}\n.p12-w-drtitles {\n  min-width: 0;\n  flex: 1;\n}\n.p12-w-drk {\n  font: 800 10.5px/1 var(--mono);\n  letter-spacing: 0.08em;\n  color: var(--cyan-ice);\n  margin-bottom: 4px;\n}\n.p12-w-drt {\n  margin: 0;\n  font-size: 16.5px;\n  font-weight: 900;\n  line-height: 1.25;\n  color: #ffffff;\n}\n.p12-w-drx {\n  margin-left: auto;\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  background: rgba(255, 255, 255, 0.08);\n  border: 1px solid rgba(125, 211, 252, 0.35);\n  color: #eaf4ff;\n  cursor: pointer;\n  font-weight: 900;\n  flex-shrink: 0;\n  transition: border-color 0.15s, background 0.15s;\n}\n.p12-w-drx:hover {\n  border-color: var(--gold-bright);\n  background: rgba(244, 63, 94, 0.30);\n  color: #ffffff;\n}\n.p12-w-drln {\n  height: 1px;\n  margin: 11px 0;\n  background: linear-gradient(90deg, rgba(242, 213, 148, 0.65), rgba(125, 234, 255, 0.35) 55%, transparent);\n}\n.p12-w-drbd {\n  flex: 1;\n  overflow-y: auto;\n  padding-right: 2px;\n}\n.p12-w-drdesc {\n  font-size: 12.5px;\n  line-height: 1.62;\n  color: rgba(226, 240, 255, 0.92);\n  font-weight: 500;\n  margin: 0 0 11px;\n}\n.p12-w-pills {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin: 0 0 12px;\n}\n.p12-w-pill {\n  padding: 3px 10px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.10);\n  border: 1px solid rgba(255, 255, 255, 0.24);\n  font-size: 11px;\n  font-weight: 700;\n  color: #eaf4ff;\n}\n\n.p12-w-btns {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n.p12-w-act {\n  width: 100%;\n  min-height: 43px;\n  text-align: left;\n  padding: 8px 12px;\n  border-radius: 10px;\n  cursor: pointer;\n  background: rgba(20, 46, 90, 0.78);\n  border: 1px solid rgba(125, 211, 252, 0.36);\n  color: #f4f9ff;\n  font-family: var(--sans);\n  transition: border-color 0.15s, background 0.15s, transform 0.12s;\n}\n.p12-w-act:hover:not(:disabled) {\n  background: rgba(28, 64, 122, 0.92);\n  border-color: var(--cyan-ice);\n  transform: translateY(-1px);\n}\n.p12-w-act.pri {\n  background: var(--cta-grad);\n  border: 1.5px solid var(--gold-bright);\n  color: #ffffff;\n  text-align: center;\n  font-weight: 900;\n  font-size: 13px;\n  box-shadow: 0 8px 20px rgba(7, 19, 41, 0.36);\n}\n.p12-w-act:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n  transform: none;\n}\n.p12-w-act strong {\n  display: block;\n  font-size: 12.5px;\n  font-weight: 800;\n  color: #ffffff;\n}\n.p12-w-act span {\n  display: block;\n  font-size: 11px;\n  color: rgba(196, 224, 255, 0.84);\n  font-weight: 600;\n  margin-top: 2px;\n}\n\n.p12-w-meters {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n  margin-bottom: 10px;\n}\n.p12-w-meter {\n  background: rgba(8, 20, 44, 0.68);\n  border: 1px solid rgba(125, 211, 252, 0.30);\n  border-radius: 10px;\n  padding: 7px 9px;\n}\n.p12-w-mhd {\n  display: flex;\n  justify-content: space-between;\n  font-size: 11px;\n  font-weight: 800;\n  color: #eaf4ff;\n  margin-bottom: 5px;\n}\n.p12-w-mtr {\n  height: 6px;\n  border-radius: 99px;\n  background: rgba(255, 255, 255, 0.14);\n  overflow: hidden;\n}\n.p12-w-mtr i {\n  display: block;\n  height: 100%;\n  border-radius: 99px;\n  transition: width 0.25s;\n}\n.p12-w-quote {\n  padding: 8px 11px;\n  border-radius: 9px;\n  background: rgba(56, 189, 248, 0.14);\n  border: 1px solid rgba(125, 211, 252, 0.40);\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  font-size: 12px;\n  font-weight: 700;\n  line-height: 1.55;\n  color: #e0f7ff;\n  margin-bottom: 10px;\n}\n.p12-w-json {\n  background: rgba(5, 13, 30, 0.88);\n  border: 1px solid rgba(125, 211, 252, 0.32);\n  border-radius: 10px;\n  color: var(--cyan-ice);\n  padding: 10px;\n  font: 600 10.5px/1.45 var(--mono);\n  overflow: auto;\n  max-height: 150px;\n  user-select: text;\n}\n\n/* 7. 手机竖屏 / 窄容器（≤640px）自动折紧凑布局 + 底部上滑圆角毛玻璃抽屉，0 横向溢出 */\n@container (max-width: 640px) {\n  .p12-wild-top {\n    flex-wrap: wrap;\n    padding: 7px 8px 0;\n    justify-content: space-between;\n    gap: 5px;\n  }\n  .p12-w-zone {\n    order: -1;\n    width: 100%;\n    padding: 5px 14px 6px;\n  }\n  .p12-w-mut {\n    max-width: 155px;\n    min-height: 32px;\n    padding: 2px 10px;\n  }\n  .p12-w-btn {\n    min-height: 32px;\n    padding: 0 9px;\n    font-size: 11px;\n  }\n  .p12-w-toast {\n    top: 86px;\n    left: 10px;\n    right: 78px;\n    transform: none;\n    max-width: none;\n    font-size: 10.5px;\n    padding: 4px 10px;\n  }\n  .p12-w-ap {\n    top: 82px;\n    right: 8px;\n    width: 64px;\n    height: 64px;\n  }\n  .p12-w-ap .ap-n {\n    font-size: 20px;\n  }\n  .p12-w-ap .ap-s {\n    display: none;\n  }\n  .p12-wild-root.drawer-open .p12-w-ap {\n    right: 8px;\n  }\n  .p12-wild-root.drawer-open .p12-w-viewport {\n    right: 6px;\n  }\n  .p12-w-viewport {\n    top: 116px;\n    bottom: 54px;\n    left: 6px;\n    right: 6px;\n  }\n  .p12-w-orb {\n    width: 42px;\n    height: 42px;\n  }\n  .p12-w-node.type-boss .p12-w-orb {\n    width: 48px;\n    height: 48px;\n  }\n  .p12-w-cap {\n    font-size: 9.5px;\n    padding: 1px 6px;\n  }\n  .p12-wild-bot {\n    min-height: 50px;\n    padding: 6px 8px;\n    gap: 6px;\n  }\n  .p12-w-meta {\n    display: none;\n  }\n  .p12-w-loot {\n    max-width: 48cqw;\n  }\n  .p12-w-sq {\n    min-width: 70px;\n    padding: 3px 8px 3px 6px;\n  }\n  .p12-w-sq img.sq-ico {\n    width: 22px;\n    height: 22px;\n  }\n  .p12-w-drawer {\n    top: auto;\n    left: 8px;\n    right: 8px;\n    bottom: 56px;\n    width: auto;\n    min-width: 0;\n    max-height: 66%;\n    transform: translateY(calc(100% + 20px));\n    padding: 14px;\n  }\n  .p12-w-drawer.open {\n    transform: translateY(0);\n  }\n}\n\n@media (max-width: 640px) {\n  .p12-wild-root {\n    aspect-ratio: auto;\n    height: clamp(530px, 78vh, 660px);\n    max-height: none;\n  }\n}\n\n/* ==========================================================================\n   8. 独立 [安抚建立] S4-B 双轨安抚全息观测仪（左深海全息舱 × 右冰瓷仪表台）\n   ========================================================================== */\n.p12-tame-host {\n  container-type: inline-size;\n  margin: 12px 0;\n}\n.p12-tame-shell {\n  max-width: 960px;\n  margin: 0 auto;\n  display: grid;\n  grid-template-columns: 0.92fr 1.08fr;\n  border-radius: 18px;\n  overflow: hidden;\n  border: 1.5px solid rgba(56, 189, 248, 0.45);\n  box-shadow: 0 18px 42px rgba(7, 19, 41, 0.16);\n  background: rgba(247, 251, 255, 0.96);\n  color: #0d2042;\n  font-family: \"HarmonyOS Sans SC\", \"Source Han Sans SC\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif;\n}\n.p12-tame-holo {\n  position: relative;\n  min-height: 360px;\n  background: radial-gradient(ellipse 75% 65% at 50% 42%, #1c4480 0%, #0a1d3d 70%, #061229 100%);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 24px 18px;\n  color: #f4f9ff;\n  overflow: hidden;\n}\n.p12-tame-spr {\n  position: relative;\n  z-index: 3;\n  max-height: 205px;\n  max-width: 82%;\n  object-fit: contain;\n  filter: drop-shadow(0 0 22px rgba(125, 211, 252, 0.55));\n  animation: p12TameFloat 2.8s ease-in-out infinite;\n}\n@keyframes p12TameFloat {\n  0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(-8px); }\n}\n.p12-tame-orbit {\n  position: relative;\n  z-index: 2;\n  width: min(210px, 78%);\n  height: 32px;\n  margin-top: -10px;\n  border-radius: 50%;\n  border: 1.5px solid rgba(125, 211, 252, 0.68);\n  box-shadow: 0 0 26px rgba(56, 189, 248, 0.46);\n}\n.p12-tame-sp {\n  margin-top: 16px;\n  font-size: 19px;\n  font-weight: 900;\n  letter-spacing: 0.04em;\n  color: #ffffff;\n}\n.p12-tame-sub {\n  margin-top: 5px;\n  font-size: 12px;\n  color: #bae6fd;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n.p12-tame-sub img.tame-type-ico {\n  width: 17px;\n  height: 17px;\n  object-fit: contain;\n}\n\n.p12-tame-panel {\n  padding: 20px 22px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  background: linear-gradient(155deg, rgba(248, 252, 255, 0.98), rgba(236, 246, 255, 0.95));\n}\n.p12-tame-hd {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.p12-tame-kicker {\n  display: block;\n  font-size: 10.5px;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n  color: #0284c7;\n}\n.p12-tame-title {\n  margin: 2px 0 0;\n  font-size: clamp(16px, 2.6cqi, 19px);\n  font-weight: 900;\n  color: #0d2042;\n}\n.p12-tame-round {\n  padding: 3px 10px;\n  border-radius: 999px;\n  font-size: 11.5px;\n  font-weight: 800;\n  background: rgba(23, 105, 194, 0.12);\n  color: #1769c2;\n  border: 1px solid rgba(23, 105, 194, 0.30);\n  white-space: nowrap;\n}\n.p12-tame-toast {\n  padding: 7px 11px;\n  border-radius: 9px;\n  background: #0d2042;\n  color: #f4f9ff;\n  font-size: 12px;\n  font-weight: 700;\n}\n.p12-tame-meter {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n}\n.p12-tame-mhd {\n  display: flex;\n  justify-content: space-between;\n  font-size: 12.5px;\n  font-weight: 800;\n}\n.p12-tame-mhd .tm-trust {\n  color: #059669;\n}\n.p12-tame-mhd .tm-alert {\n  color: #d97706;\n}\n.p12-tame-mhd .tm-num {\n  font-family: \"DIN Alternate\", \"Bahnschrift\", Consolas, monospace;\n  color: #0d2042;\n}\n.p12-tame-track {\n  height: 10px;\n  border-radius: 99px;\n  background: #e6f0fb;\n  border: 1px solid rgba(23, 105, 194, 0.18);\n  overflow: hidden;\n}\n.p12-tame-track i {\n  display: block;\n  height: 100%;\n  border-radius: 99px;\n  transition: width 0.25s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.p12-tame-quote {\n  padding: 10px 13px;\n  border-radius: 10px;\n  background: #eef6ff;\n  border: 1px solid rgba(56, 145, 218, 0.26);\n  font-size: 12.5px;\n  color: #1e3a5f;\n  line-height: 1.6;\n  font-weight: 600;\n}\n.p12-tame-logs {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 5px 11px;\n  font-size: 11.5px;\n  color: #475d7a;\n}\n.p12-tame-btns {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 8px;\n}\n.p12-tame-act {\n  min-height: 44px;\n  padding: 7px 11px;\n  border-radius: 10px;\n  border: 1px solid rgba(23, 105, 194, 0.28);\n  background: #ffffff;\n  color: #0d2042;\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 0.15s, background 0.15s, transform 0.12s;\n}\n.p12-tame-act:hover:not(:disabled) {\n  border-color: #0ea5e9;\n  background: #f0f9ff;\n  transform: translateY(-1px);\n}\n.p12-tame-act:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n.p12-tame-act strong {\n  display: block;\n  font-size: 12.5px;\n  font-weight: 800;\n}\n.p12-tame-act small {\n  display: block;\n  font-size: 10.5px;\n  color: #526884;\n  margin-top: 1px;\n}\n.p12-tame-act.span2 {\n  grid-column: 1 / -1;\n  text-align: center;\n  background: linear-gradient(100deg, #1769c2 0%, #0ea5e9 52%, #d9b36c 100%);\n  border: 1.5px solid #f2d594;\n  color: #ffffff;\n  font-size: 13px;\n  font-weight: 900;\n  box-shadow: 0 6px 16px rgba(23, 105, 194, 0.24);\n}\n.p12-tame-over {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n@container (max-width: 640px) {\n  .p12-tame-shell {\n    grid-template-columns: 1fr;\n  }\n  .p12-tame-holo {\n    min-height: 230px;\n    padding: 18px 14px;\n  }\n  .p12-tame-spr {\n    max-height: 145px;\n  }\n  .p12-tame-panel {\n    padding: 16px;\n  }\n  .p12-tame-btns {\n    grid-template-columns: 1fr;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .p12-wild-root *, .p12-tame-shell * {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n";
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
    '警惕胆小': { calm: [14, -26], partner: [14, -6], food: [22, -12], bait: [45, -25], care: [18, -14], runaway: true },
    '馋嘴亲人': { calm: [10, -18], partner: [20, -8], food: [32, -14], bait: [52, -25], care: [16, -10], runaway: true },
    '傲娇好胜': { calm: [6, -12],  partner: [30, -12], food: [18, -8],  bait: [38, -16], care: [14, -8],  runaway: false },
    '暴躁护领地': { calm: [12, -24], partner: [16, -4], food: [20, -10], bait: [42, -22], care: [14, -10], runaway: false },
    '受伤戒备': { calm: [12, -20], partner: [16, -8], food: [24, -12], bait: [44, -20], care: [36, -24], runaway: true },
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

  function normTeam(team) {
    var list = Array.isArray(team) && team.length ? team : [
      { nick: '搭档异兽', species: '墨竹熊', stage: '成长期', types: ['草', '格斗'], hp: 100, fatigue: 0, bond: 40 }
    ];
    return list.slice(0, 6).map(function (m, i) {
      var types = Array.isArray(m.types) && m.types.length ? m.types : ['一般'];
      var p = passiveOf(types);
      return {
        id: 't_' + i, level: m.level, growth: m.growth, injury: m.injury,
        nick: String(m.nick || m['昵称'] || m.species || m['物种'] || ('伙伴' + (i + 1))),
        species: String(m.species || m['物种'] || m.nick || '异兽'),
        stage: String(m.stage || m['阶段'] || '成长期'),
        types: types,
        hp: clamp(Number(m.hp != null ? m.hp : 100), 1, 100),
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

  // 创建一局全新全随机野外微肉鸽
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

    var roleDeck = shuffle(['gather', 'gather', 'tame', 'tame', 'battle', 'battle', 'event', 'merchant', 'camp', 'dot', 'dot', 'dot', 'dot'], rnd);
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

    if (mut.id === 'track') {
      var cluePool = shuffle(nodes.filter(function (n) { return n.id !== 'n_start' && n.type !== 'boss' && n.kind === 'icon'; }), rnd);
      cluePool.slice(0, 2).forEach(function (n) { n.clue = true; });
    }

    var nTeam = normTeam(team);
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
      ap: clamp(Number(spec['行动力'] || spec['步数'] || 6), 4, 10),
      moves: 0,
      rainy: false,
      clues: 0,
      bossTracked: false,
      team: nTeam,
      leadId: nTeam[0].id,
      bag: { '随身干粮': 2, '回复喷雾': 1 },
      lootDelta: {},
      expGains: [],
      captured: [],
      relics: [],
      bonded: [],
      highlights: [],
      visited: ['n_start'],
      cleared: ['n_start'],
      over: false
    };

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

  function addLoot(run, name, qty) {
    var n = Number(qty || 0);
    if (!name || !n) return;
    var nextQ = Math.max(0, (run.bag[name] || 0) + n);
    if (nextQ === 0) delete run.bag[name];
    else run.bag[name] = nextQ;
    run.lootDelta = run.lootDelta || {};
    var nextD = (run.lootDelta[name] || 0) + n;
    if (nextD === 0) delete run.lootDelta[name];
    else run.lootDelta[name] = nextD;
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
    if (choice === 'lamp') {
      if (run.relics.indexOf('荧光驱虫灯') < 0) run.relics.push('荧光驱虫灯');
      run.highlights.push('拾得生态藏品「荧光驱虫灯」');
    } else {
      var a = run.specialties[0], b = run.specialties[1];
      addLoot(run, a, 1);
      addLoot(run, b, 1);
      addLoot(run, '回复喷雾', 1);
    }
    return { ok: true, note: markCleared(run, nodeId) };
  }

  function resolveMerchant(run, nodeId, trade) {
    if (run.over) return { ok: false, qty: 0, items: [], note: '本次探险已结束' };
    if (isCleared(run, nodeId)) return { ok: false, duplicate: true, qty: 0, items: [], note: '已与货郎交易过' };
    var a = run.specialties[0];
    if (trade && (run.bag[a] || 0) >= 1) {
      addLoot(run, a, -1);
      addLoot(run, '夜光甜果饵', 1);
      run.highlights.push('向游走货郎换得「夜光甜果饵」');
    }
    return { ok: true, note: markCleared(run, nodeId) };
  }

  function resolveCamp(run, nodeId) {
    if (run.over) return { ok: false, qty: 0, items: [], note: '本次探险已结束' };
    if (isCleared(run, nodeId)) return { ok: false, duplicate: true, qty: 0, items: [], note: '此营地已休整过' };
    run.team.forEach(function (m) {
      m.hp = clamp(m.hp + 30, 1, 100);
      m.fatigue = clamp(m.fatigue - 12, 0, 100);
    });
    run.ap += 2;
    run.highlights.push('在背风营地休整全队并重整补给');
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
    '幼年期Ⅰ': [2, 4], '幼年期Ⅱ': [5, 8], '成长期': [10, 16],
    '成熟期': [22, 30], '完全体': [38, 46], '究极体': [55, 65]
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
    var baseMoves = wildMovesFor(m, isBoss);
    return {
      '名称': run.zone + ' · ' + (isBoss ? '霸主遭遇战' : '野外遭遇战'),
      '场合': '野外',
      '野生': true,
      '性质': '野外',
      '场地': { '名': run.zone, '地形': run.terrain, '标签': m.types.slice(0, 1), '可借': ['湿滑地面', '高大草丛'] },
      '对方': [{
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

  function applyBattleResult(run, nodeId, result) {
    var n = byId(run, nodeId);
    if (!n || run.over) return { ok: false, reason: '本次探险已结束' };
    if (isCleared(run, nodeId)) return { ok: false, duplicate: true, reason: '此节点战果已结算' };
    if (result && Array.isArray(result.teamHp)) {
      result.teamHp.forEach(function (h, i) {
        if (run.team[i]) run.team[i].hp = clamp(Number(h), 1, 100);
      });
    }
    if (result && Array.isArray(result.teamFatigue)) {
      result.teamFatigue.forEach(function (f, i) {
        if (run.team[i] && Number.isFinite(Number(f))) run.team[i].fatigue = clamp(Number(f), 0, 100);
      });
    }
    if (result && Array.isArray(result.usedItems)) {
      result.usedItems.forEach(function (itemName) {
        if (!itemName || !run.bag) return;
        addLoot(run, itemName, -1);
      });
    }
    // 汇总真实对战产出的经验/成长/羁绊/捕获
    if (result && Array.isArray(result.teamProgress) && result.teamProgress.length) {
      run.expGains = Array.isArray(run.expGains) ? run.expGains : [];
      result.teamProgress.forEach(function (p) { if (p) run.expGains.push(p); });
    }
    if (result && result.captured && result.captured['物种']) {
      run.bonded = Array.isArray(run.bonded) ? run.bonded : [];
      run.bonded.push(result.captured);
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
    var fromBattle = !!(spec && (spec.fromBattle || spec['来源'] === '打服'));
    var trait = fromBattle ? '打服敬畏' : (TRAIT_MODS[m.trait] ? m.trait : '警惕胆小');
    var hasLamp = run && run.relics && run.relics.indexOf('荧光驱虫灯') >= 0;
    var tracked = run && run.bossTracked && spec && spec.isBoss;
    var trust = clamp((fromBattle ? 55 : 22) + (tracked ? 25 : 0), 0, 95);
    var alert = clamp((fromBattle ? 30 : 24) - (hasLamp ? 15 : 0) - (tracked ? 20 : 0), 5, 90);
    return {
      species: m.species,
      stage: m.stage,
      types: m.types,
      trait: trait,
      fromBattle: fromBattle,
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

  function stepTame(tame, act, run) {
    if (tame.over) return { ok: false };
    var mod = TRAIT_MODS[tame.trait] || TRAIT_MODS['警惕胆小'];
    var lead = run && run.team ? run.team.find(function (x) { return x.id === run.leadId; }) : null;
    var calmBonus = lead && lead.passiveCode === 'calm' ? 6 : 0;
    var rainBonus = run && run.mutator && run.mutator.id === 'rain' && run.rainy ? 6 : 0;

    if (act === 'bond') {
      if (tame.trust < 70) return { ok: false, reason: '信任未满 70%' };
      var success = tame.trust >= 85 || (tame.trust - tame.alert * 0.35) >= 55;
      if (success) {
        tame.over = true;
        tame.outcome = tame.fromBattle ? '打服结契' : '自愿结契';
        tame.mood = '它轻轻向前一步，把额头抵上了你的掌心——契约共鸣成立！';
        tame.log.push('伸手邀约缔结契约：成功');
        if (run && run.bonded.indexOf(tame.species) < 0) {
          run.bonded.push(tame.species);
          run.highlights.push('通过' + tame.outcome + '与「' + tame.species + '」结契');
        }
        return { ok: true, bonded: true, outcome: tame.outcome };
      } else {
        tame.alert = clamp(tame.alert + 22, 0, 100);
        tame.mood = '它被你的指尖惊了一跳，敏捷地向后跳开半步，戒备心陡增！';
        tame.log.push('贸然伸手试探：被避开');
      }
    } else if (act === 'calm') {
      tame.trust = clamp(tame.trust + mod.calm[0] + calmBonus, 0, 100);
      tame.alert = clamp(tame.alert + mod.calm[1], 0, 100);
      tame.mood = '你放慢呼吸蹲低身子，它紧绷的脊背明显放松了些许。';
      tame.log.push('蹲低收声降温');
    } else if (act === 'partner') {
      var sameType = lead && lead.types.some(function (t) { return tame.types.indexOf(t) >= 0; });
      var dt = mod.partner[0] + (sameType ? 10 : 0);
      tame.trust = clamp(tame.trust + dt, 0, 100);
      tame.alert = clamp(tame.alert + mod.partner[1], 0, 100);
      tame.mood = (lead ? lead.nick : '搭档') + '上前轻声低鸣示好，' + tame.species + (sameType ? '感应到同系气息，好奇地凑近了！' : '歪着头观察起来。');
      tame.log.push('派' + (lead ? lead.nick : '搭档') + '上前搭话');
    } else if (act === 'food') {
      if (run && (run.bag['随身干粮'] || 0) <= 0) return { ok: false, reason: '干粮不足' };
      if (run) run.bag['随身干粮']--;
      tame.usedItems.push('随身干粮');
      tame.trust = clamp(tame.trust + mod.food[0] + rainBonus, 0, 100);
      tame.alert = clamp(tame.alert + mod.food[1], 0, 100);
      tame.mood = '它嗅了嗅抛过去的干粮，三口两口吃下，尾巴轻轻摇了起来。';
      tame.log.push('投喂随身干粮');
    } else if (act === 'bait') {
      if (run && (run.bag['夜光甜果饵'] || 0) <= 0) return { ok: false, reason: '缺少夜光甜果饵' };
      if (run) run.bag['夜光甜果饵']--;
      tame.usedItems.push('夜光甜果饵');
      tame.trust = clamp(tame.trust + mod.bait[0], 0, 100);
      tame.alert = clamp(tame.alert + mod.bait[1], 0, 100);
      tame.mood = '✨ 夜光甜果饵散发奇异甜香！它彻底卸下防备，哒哒小跑过来靠近你的掌心！';
      tame.log.push('投喂特制夜光甜果饵');
    } else if (act === 'care') {
      tame.trust = clamp(tame.trust + mod.care[0], 0, 100);
      tame.alert = clamp(tame.alert + mod.care[1], 0, 100);
      tame.mood = '你轻柔地递出草药安抚照料，它眼神柔和了下来。';
      tame.log.push('轻声照料安抚');
    }

    tame.round++;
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
      '新结契': run.bonded.slice(),
      '背包变动': Object.assign({}, run.lootDelta || {}),
      '战斗成长': Array.isArray(run.expGains) ? run.expGains.slice() : [],
      '生态藏品': run.relics.slice(),
      '队伍残余': run.team.map(function (m) { return { '昵称': m.nick, '体力': m.hp, '疲劳': m.fatigue }; }),
      '高光': run.highlights.slice(-3)
    };
    return { payload: payload, capsule: '[野外结算]' + JSON.stringify(payload) + '[/野外结算]' };
  }

  function buildTameSummary(tame) {
    var payload = {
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
    normTeam: normTeam,
    normSpecies: normSpecies,
    setLead: setLead,
    moveTo: moveTo,
    markCleared: markCleared,
    resolveGather: resolveGather,
    resolveEvent: resolveEvent,
    resolveMerchant: resolveMerchant,
    resolveCamp: resolveCamp,
    craftBait: craftBait,
    canCraftBait: canCraftBait,
    bagTotal: bagTotal,
    byId: byId,
    neighbors: neighbors,
    buildBattleSetup: buildBattleSetup,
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
// hook/wild/view.js — S4-B 晴空星轨测绘野外沙盘与双轨安抚全息观测仪（流体自适应 × 零破图容灾 × S4-B 真对战台联动）
(function (root) {
  'use strict';

  var DEFAULT_CDN_BASE = 'https://fastly.jsdelivr.net/gh/qq1049323397/world-tamer-assets@main/v1';

  // S4-B 深海星蓝迷雾雷达内联 SVG（彻底消除云端无 unknown.png 导致的破图，并作为所有节点图标 onerror 兜底）
  var UNKNOWN_SVG_URI = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">' +
      '<defs>' +
        '<radialGradient id="g" cx="50%" cy="38%" r="62%">' +
          '<stop offset="0%" stop-color="#1E4B8F"/>' +
          '<stop offset="68%" stop-color="#0D2042"/>' +
          '<stop offset="100%" stop-color="#071329"/>' +
        '</radialGradient>' +
      '</defs>' +
      '<circle cx="48" cy="48" r="46" fill="url(#g)" stroke="#7DEAFF" stroke-width="2.5"/>' +
      '<circle cx="48" cy="48" r="35" fill="none" stroke="#38BDF8" stroke-opacity="0.55" stroke-width="1.6" stroke-dasharray="6 5"/>' +
      '<ellipse cx="48" cy="48" rx="40" ry="15" transform="rotate(-24 48 48)" fill="none" stroke="#F2D594" stroke-opacity="0.65" stroke-width="1.4"/>' +
      '<text x="48" y="59" text-anchor="middle" font-family="Bahnschrift,Arial,sans-serif" font-weight="900" font-size="33" fill="#F2D594">?</text>' +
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

  function mountWild(hostEl, spec, opts) {
    ensureStyle();
    opts = opts || {};
    var E = root.P12WildEngine;
    if (!E) {
      hostEl.innerHTML = '<div style="padding:14px;border-radius:12px;border:1.5px solid rgba(56,189,248,.45);background:#0a1a36;color:#f4f9ff;">野外引擎未就绪</div>';
      return null;
    }

    var saveKey = opts.saveKey || null;
    var run = null;
    if (saveKey) {
      try {
        var raw = localStorage.getItem(saveKey);
        if (raw) run = JSON.parse(raw);
      } catch (e) {}
    }
    if (!run || !Array.isArray(run.nodes)) {
      run = E.createRun(spec, opts.team || [], { season: opts.season, slot: opts.slot, seed: opts.seed, mutatorId: opts.mutatorId });
    }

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
    var activeTame = null;
    var activeBattle = null;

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
            '<button type="button" class="p12-w-btn" data-w-craft>🧪 调配</button>' +
          '</div>' +
        '</div>' +
        '<div class="p12-w-ap" aria-label="行动力星轨罗盘">' +
          '<svg viewBox="0 0 120 120" aria-hidden="true">' +
            '<circle class="ap-bg" cx="60" cy="60" r="52"/>' +
            '<circle class="ap-dash" cx="60" cy="60" r="44" fill="none" stroke-width="1.5" stroke-dasharray="6 5"/>' +
            '<ellipse cx="60" cy="60" rx="56" ry="20" transform="rotate(-26 60 60)" fill="none" stroke="#38BDF8" stroke-opacity="0.72" stroke-width="1.3"/>' +
            '<path class="ap-tick" d="M60 2 L63 14 L57 14 Z M60 118 L63 106 L57 106 Z M2 60 L14 57 L14 63 Z M118 60 L106 57 L106 63 Z"/>' +
          '</svg>' +
          '<div class="w-ap-inner"><span class="ap-l">行动力</span><strong class="ap-n" data-w-ap>6</strong><span class="ap-s">折返0耗</span></div>' +
        '</div>' +
        '<div class="p12-w-toast" data-w-toast>点击相连发光节点自由探索 · 靠近自动显形</div>' +
        '<div class="p12-w-viewport" data-w-vp>' +
          '<div class="p12-w-board" data-w-board>' +
            '<svg class="p12-w-svg" data-w-svg viewBox="0 0 1000 500" preserveAspectRatio="none"></svg>' +
            '<div data-w-nodes></div>' +
            '<div class="p12-w-pin" data-w-pin><span>TAMER</span>' +
              '<svg viewBox="0 0 24 20" aria-hidden="true"><polygon points="12,19 2,2 22,2" fill="#7DEAFF" stroke="#0D2042" stroke-width="2"/></svg>' +
            '</div>' +
          '</div>' +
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

    // 背景与抽屉图标加载失败时无缝回退，彻底杜绝破图白板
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
    }

    function closeDrawer() {
      selId = null; activeTame = null; activeBattle = null;
      q('[data-w-dr]').classList.remove('open');
      box.classList.remove('drawer-open');
      renderMap();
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
        if (run.bag[k] > 0) lootHtml += '<div class="p12-w-slot" data-w-craft>' + esc(k) + ' ×' + run.bag[k] + '</div>';
      });
      q('[data-w-loot]').innerHTML = lootHtml;
      q('[data-w-bcnt]').textContent = E.bagTotal(run);

      q('[data-w-squad]').innerHTML = run.team.map(function (m) {
        var isLead = m.id === run.leadId;
        var spr = lookupSpriteUrl(m.species || m.nick);
        return '<div class="p12-w-sq ' + (isLead ? 'lead' : '') + '" data-w-lead="' + esc(m.id) + '">' +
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
      persist();
    }

    function renderMap() {
      var adj = E.neighbors(run, run.curId);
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
        var dAttr = 'M' + x1 + ',' + y1 + ' Q' + mxOff + ',' + my + ' ' + x2 + ',' + y2;
        svg += '<path d="' + dAttr + '" fill="none" stroke="rgba(10,24,52,0.62)" stroke-width="' + (near || lit ? 8 : 5) + '" stroke-linecap="round" />';
        var col = lit ? '#F2D594' : (near ? '#7DEAFF' : 'rgba(255,255,255,0.82)');
        var cls = near ? ' class="w-route-flow"' : '';
        var dash = lit ? '' : 'stroke-dasharray="10 8"';
        svg += '<path' + cls + ' d="' + dAttr + '" fill="none" stroke="' + col + '" stroke-width="' + (near || lit ? 3.5 : 2.2) + '" ' + dash + ' stroke-linecap="round" />';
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
        pin.style.left = (E.COL_X[cur.c] / 1000 * 100).toFixed(2) + '%';
        pin.style.top = ((E.ROW_Y[cur.r] - (cur.kind === 'icon' ? 44 : 24)) / 500 * 100).toFixed(2) + '%';
      }
    }

    var autoEndTimer = null;
    function checkAutoEnd() {
      if (run.ap <= 0 && !run.over) {
        setToast('行动力耗尽，正在汇总本次探险收获…');
        clearTimeout(autoEndTimer);
        autoEndTimer = setTimeout(openSummary, 350);
      }
    }

    function openPreview(n) {
      var isReach = E.neighbors(run, run.curId).indexOf(n.id) >= 0;
      var isVis = run.visited.indexOf(n.id) >= 0;
      var isDone = run.cleared.indexOf(n.id) >= 0;
      var cost = isVis ? 0 : 1;
      if (!n.revealed) {
        openDrawer('unknown', 'SIGNAL // UNCHARTED', '雾海未探明区',
          '<p class="p12-w-drdesc">前方被地形水雾遮蔽，推进至相邻航线节点时将自动显形。</p>' +
          '<div class="p12-w-pills"><span class="p12-w-pill">消耗 ' + cost + ' AP</span><span class="p12-w-pill">随机生态信号</span></div>' +
          '<div class="p12-w-btns">' +
            (isReach
              ? '<button type="button" class="p12-w-act pri" ' + (run.ap >= cost ? '' : 'disabled') + ' data-w-go="' + esc(n.id) + '">✦ 消耗 ' + cost + ' 行动力踏入探明</button>'
              : '<button type="button" class="p12-w-act" disabled><strong>尚未抵达相邻路径</strong><span>请先沿发光航迹推进</span></button>') +
          '</div>');
        return;
      }
      var pills = '<div class="p12-w-pills">' +
        (n.mon && n.mon.stage ? '<span class="p12-w-pill">' + esc(n.mon.stage) + '</span>' : '') +
        '<span class="p12-w-pill">' + (isDone ? '已完成 · 折返 0 AP' : ('消耗 ' + cost + ' AP')) + '</span>' +
      '</div>';
      openDrawer(n.type, 'NODE // ' + String(n.type || '').toUpperCase(), n.title || n.label,
        '<p class="p12-w-drdesc">' + esc(n.desc || '') + '</p>' +
        (n.clue && !isDone ? '<div class="p12-w-quote"><span>🐾 发现发光脚印 · 生态追踪</span><b>' + (run.clues || 0) + '/2</b></div>' : '') +
        pills +
        '<div class="p12-w-btns">' +
          (isReach
            ? (isDone
                ? '<button type="button" class="p12-w-act" data-w-go="' + esc(n.id) + '"><strong>👣 免费折返（0 行动力）</strong><span>已探明区域可自由折返</span></button>'
                : '<button type="button" class="p12-w-act pri" ' + (run.ap >= cost ? '' : 'disabled') + ' data-w-go="' + esc(n.id) + '">' + (run.ap >= cost ? '✦ 前往并探索（耗 ' + cost + ' 行动力）' : '行动力不足 · 请撤离结算') + '</button>')
            : '<button type="button" class="p12-w-act" disabled><strong>' + (n.id === run.curId ? '当前正位于此节点' : '未直接相连') + '</strong><span>点击相邻发光节点推进</span></button>') +
        '</div>');
    }

    function drawTameDrawer(nodeId) {
      var t = activeTame;
      var lead = run.team.find(function (m) { return m.id === run.leadId; });
      var foodN = run.bag['随身干粮'] || 0, baitN = run.bag['夜光甜果饵'] || 0;
      openDrawer('tame', 'BOND // ' + t.trait, t.species + ' · ' + t.stage,
        '<div class="p12-w-meters">' +
          '<div class="p12-w-meter"><div class="p12-w-mhd"><span style="color:#34d399">✦ 信任</span><span>' + t.trust + '%</span></div><div class="p12-w-mtr"><i style="width:' + t.trust + '%;background:linear-gradient(90deg,#10b981,#38bdf8)"></i></div></div>' +
          '<div class="p12-w-meter"><div class="p12-w-mhd"><span style="color:#fb7185">⚠ 警戒</span><span>' + t.alert + '%</span></div><div class="p12-w-mtr"><i style="width:' + t.alert + '%;background:linear-gradient(90deg,#f59e0b,#f43f5e)"></i></div></div>' +
        '</div>' +
        '<div class="p12-w-quote">' + esc(t.mood) + '</div>' +
        (t.over
          ? '<div class="p12-w-btns"><button type="button" class="p12-w-act pri" data-w-tame-done="' + esc(nodeId) + '">✓ 确认结果（' + esc(t.outcome) + '）</button></div>'
          : '<div class="p12-w-btns">' +
              '<button type="button" class="p12-w-act" data-w-tact="calm"><strong>🧎 蹲低收声</strong><span>降低警戒、温和拉近距离</span></button>' +
              '<button type="button" class="p12-w-act" data-w-tact="partner"><strong>🐾 派先导「' + esc(lead ? lead.nick : '搭档') + '」搭话</strong><span>同属性搭档额外加分</span></button>' +
              '<button type="button" class="p12-w-act" ' + (foodN > 0 ? '' : 'disabled') + ' data-w-tact="food"><strong>🍖 投喂随身干粮（剩 ' + foodN + '）</strong><span>稳定拉升信任</span></button>' +
              '<button type="button" class="p12-w-act" ' + (baitN > 0 ? '' : 'disabled') + ' data-w-tact="bait"><strong>✨ 投喂「夜光甜果饵」（剩 ' + baitN + '）</strong><span>现场调配奇效：大幅增信降警</span></button>' +
              '<button type="button" class="p12-w-act" data-w-tact="care"><strong>🩹 轻声照料安抚</strong><span>温和缓解戒备，对「受伤戒备」奇效</span></button>' +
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

    function triggerNode(n) {
      if (n.type === 'gather') {
        openDrawer('gather', 'GATHER // 采集', n.title,
          '<p class="p12-w-drdesc">' + esc(n.desc) + '</p>' +
          '<div class="p12-w-btns"><button type="button" class="p12-w-act pri" data-w-gather="' + esc(n.id) + '">✦ 采摘并收入即时背包</button></div>');
      } else if (n.type === 'event') {
        openDrawer('event', 'ENCOUNTER // 抉择', n.title,
          '<p class="p12-w-drdesc">' + esc(n.desc) + '</p>' +
          '<div class="p12-w-btns">' +
            '<button type="button" class="p12-w-act" data-w-ev="lamp:' + esc(n.id) + '"><strong>🔦 带走「荧光驱虫灯」（藏品）</strong><span>本趟生效：后续安抚初始警戒 -15%</span></button>' +
            '<button type="button" class="p12-w-act" data-w-ev="box:' + esc(n.id) + '"><strong>🎒 翻找补给箱</strong><span>即时获得当地特产与回复喷雾</span></button>' +
          '</div>');
      } else if (n.type === 'merchant') {
        var sp0 = run.specialties[0];
        var ok = (run.bag[sp0] || 0) >= 1;
        openDrawer('merchant', 'MERCHANT // 货郎', n.title,
          '<p class="p12-w-drdesc">' + esc(n.desc) + '</p>' +
          '<div class="p12-w-btns">' +
            '<button type="button" class="p12-w-act pri" ' + (ok ? '' : 'disabled') + ' data-w-shop="1:' + esc(n.id) + '">' + (ok ? '✦ ' + esc(sp0) + ' ×1 → 换「夜光甜果饵」' : '缺少 ' + esc(sp0)) + '</button>' +
            '<button type="button" class="p12-w-act" data-w-shop="0:' + esc(n.id) + '"><strong>➡️ 谢绝离开</strong><span>继续探索</span></button>' +
          '</div>');
      } else if (n.type === 'camp') {
        openDrawer('camp', 'CAMP // 休整', n.title,
          '<p class="p12-w-drdesc">' + esc(n.desc) + '</p>' +
          '<div class="p12-w-btns"><button type="button" class="p12-w-act pri" data-w-camp="' + esc(n.id) + '">✦ 全队 HP +30 · 行动力 +2</button></div>');
      } else if (n.type === 'tame') {
        activeTame = E.createTame(Object.assign({ isBoss: false }, n.mon || {}), run);
        drawTameDrawer(n.id);
      } else if (n.type === 'battle' || n.type === 'boss') {
        var launch = opts.onBattle || opts.launchBattle;
        if (typeof launch === 'function') {
          var bSpec = E.buildBattleSetup(run, n);
          setToast('⚔️ 正在拉起 S4-B 全息对战台…');
          launch(bSpec, function (res) {
            var ar = E.applyBattleResult(run, n.id, res);
            renderHud();
            if (ar.captured) {
              var capName = (res && res.captured && (res.captured['物种'] || res.captured['异兽'])) || (n.mon ? n.mon.species : n.title);
              openDrawer(n.type, 'CAPTURED // 契约球收服成功', capName + ' 已收入契约球',
                '<p class="p12-w-drdesc">✦ 契约球闪烁定格！你已在战斗中成功收服「' + esc(capName) + '」，战利品「' + esc(ar.loot) + '」也已同步入袋。</p>' +
                '<div class="p12-w-btns">' +
                  '<button type="button" class="p12-w-act pri" data-w-clear="' + esc(n.id) + '"><strong>✦ 收好新伙伴与战利品，继续探索</strong></button>' +
                '</div>');
            } else if (ar.won) {
              openDrawer(n.type, 'VICTORY // 战果同步', (n.mon ? n.mon.species : n.title) + ' 被打服',
                '<p class="p12-w-drdesc">战斗胜利！战利品「' + esc(ar.loot) + '」已实时入袋。现在可顺势伸手缔结契约，或继续推进地图。</p>' +
                '<div class="p12-w-btns">' +
                  '<button type="button" class="p12-w-act pri" data-w-btotame="' + esc(n.id) + '">✦ 趁它被打服，进入定心结契</button>' +
                  '<button type="button" class="p12-w-act" data-w-clear="' + esc(n.id) + '"><strong>➡️ 收好战利品，继续探索</strong></button>' +
                '</div>');
            } else {
              E.markCleared(run, n.id);
              renderHud(); closeDrawer(); checkAutoEnd();
            }
          }, run.team, run.bag);
        } else {
          var isBoss = n.type === 'boss';
          activeBattle = { node: n, name: n.title, hp: isBoss ? 110 : 80, max: isBoss ? 110 : 80, msg: '敌方摆出迎战架势！' };
          drawFallbackBattle(n);
        }
      }
    }

    function openSummary() {
      var sum = E.buildWildSummary(run);
      openDrawer('boss', 'SUMMARY // 仅耗 1 轮 AI', '野外探索结算',
        '<p class="p12-w-drdesc">点击下方按钮即可把整趟探险结果填入聊天框，AI 将立刻续写高光回程剧情：</p>' +
        '<pre class="p12-w-json">' + esc(sum.capsule) + '</pre>' +
        '<div class="p12-w-btns" style="margin-top:10px">' +
          '<button type="button" class="p12-w-act pri" data-w-send>✦ 填入输入框并结束探险</button>' +
        '</div>');
    }

    box.addEventListener('click', function (ev) {
      var el = ev.target.closest('[data-w-nid],[data-w-go],[data-w-lead],[data-w-exit],[data-w-reroll],[data-w-mut],[data-w-craft],[data-w-drx],[data-w-gather],[data-w-ev],[data-w-shop],[data-w-camp],[data-w-tact],[data-w-tame-done],[data-w-bact],[data-w-btotame],[data-w-clear],[data-w-send],[data-w-docraft]');
      if (!el) {
        if (ev.target.closest('[data-w-vp]') && !ev.target.closest('[data-w-nid]')) closeDrawer();
        return;
      }
      if (el.hasAttribute('data-w-drx')) { closeDrawer(); return; }
      if (el.hasAttribute('data-w-exit')) { openSummary(); return; }
      if (el.hasAttribute('data-w-send')) {
        var s = E.buildWildSummary(run);
        var okSend = typeof opts.onFinish === 'function' ? opts.onFinish(s.capsule, s.payload) : true;
        if (okSend === false) return;
        run.over = true;
        persist();
        renderHud();
        renderMap();
        setToast('✓ 结算胶囊已填入输入框！');
        closeDrawer();
        return;
      }
      if (el.hasAttribute('data-w-reroll')) {
        run = E.createRun(spec, opts.team || [], { season: opts.season, slot: opts.slot, avoidMutator: run.mutator.id });
        closeDrawer(); renderHud(); renderMap();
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
      if (el.hasAttribute('data-w-craft')) {
        var sp = run.specialties;
        var ok = E.canCraftBait(run);
        openDrawer('gather', 'CRAFT // 野外调配', '现场合成诱饵',
          '<div class="p12-w-quote"><span>🧪 ' + esc(sp[0]) + ' ×1 + ' + esc(sp[1]) + ' ×1 → 夜光甜果饵</span></div>' +
          '<div class="p12-w-btns"><button type="button" class="p12-w-act pri" ' + (ok ? '' : 'disabled') + ' data-w-docraft>' + (ok ? '✦ 立即合成「夜光甜果饵」' : '材料不足') + '</button></div>');
        return;
      }
      if (el.hasAttribute('data-w-docraft')) {
        if (E.craftBait(run).ok) { setToast('✨ 合成成功！「夜光甜果饵」已实时入袋！'); renderHud(); closeDrawer(); }
        return;
      }
      if (el.hasAttribute('data-w-lead')) {
        var r = E.setLead(run, el.getAttribute('data-w-lead'));
        if (r.ok) { setToast('切换先导：' + r.lead.nick + '（' + r.lead.tag + '）'); renderHud(); renderMap(); }
        return;
      }
      if (el.hasAttribute('data-w-nid')) {
        var n = E.byId(run, el.getAttribute('data-w-nid'));
        if (!n) return;
        if (n.kind === 'dot') {
          var mv = E.moveTo(run, n.id);
          if (!mv.ok) { setToast(mv.reason); return; }
          if (mv.events.length) setToast(mv.events[0]);
          renderHud(); renderMap(); closeDrawer(); checkAutoEnd();
          return;
        }
        selId = n.id; renderMap(); openPreview(n);
        return;
      }
      if (el.hasAttribute('data-w-go')) {
        var nid = el.getAttribute('data-w-go');
        var mv2 = E.moveTo(run, nid);
        if (!mv2.ok) { setToast(mv2.reason); return; }
        if (mv2.events.length) setToast(mv2.events[0]);
        renderHud(); renderMap();
        if (mv2.shouldTrigger) triggerNode(mv2.node);
        else { closeDrawer(); checkAutoEnd(); }
        return;
      }
      if (el.hasAttribute('data-w-gather')) {
        var gr = E.resolveGather(run, el.getAttribute('data-w-gather'));
        setToast(gr.note || ('🌿 收获 ' + gr.items.join('、') + ' 各×' + gr.qty));
        renderHud(); closeDrawer(); checkAutoEnd();
        return;
      }
      if (el.hasAttribute('data-w-ev')) {
        var parts = el.getAttribute('data-w-ev').split(':');
        var er = E.resolveEvent(run, parts[1], parts[0]);
        setToast(er.note || (parts[0] === 'lamp' ? '🏅 获得生态藏品「荧光驱虫灯」' : '🎒 补给已入账'));
        renderHud(); closeDrawer(); checkAutoEnd();
        return;
      }
      if (el.hasAttribute('data-w-shop')) {
        var sp2 = el.getAttribute('data-w-shop').split(':');
        E.resolveMerchant(run, sp2[1], sp2[0] === '1');
        setToast(sp2[0] === '1' ? '✨ 换得「夜光甜果饵」！' : '已离开水客摊');
        renderHud(); closeDrawer(); checkAutoEnd();
        return;
      }
      if (el.hasAttribute('data-w-camp')) {
        E.resolveCamp(run, el.getAttribute('data-w-camp'));
        setToast('⛺ 休整完成：全队回血 +30，行动力 +2！');
        renderHud(); closeDrawer();
        return;
      }
      if (el.hasAttribute('data-w-bact') && activeBattle) {
        var mode = el.getAttribute('data-w-bact');
        var lead = run.team.find(function (m) { return m.id === run.leadId; });
        var dmg = mode === 'heavy' ? 42 : 26;
        var taken = Math.round((mode === 'heavy' ? 18 : 9) * (lead.passiveCode === 'guard' ? 0.75 : 1) * (run.rainy ? 1.25 : 1));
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
        var cn = E.markCleared(run, el.getAttribute('data-w-clear'));
        if (cn) setToast(cn);
        renderHud(); closeDrawer(); checkAutoEnd();
        return;
      }
      if (el.hasAttribute('data-w-tact') && activeTame) {
        var curN = E.byId(run, run.curId);
        E.stepTame(activeTame, el.getAttribute('data-w-tact'), run);
        renderHud();
        drawTameDrawer(curN ? curN.id : run.curId);
        return;
      }
      if (el.hasAttribute('data-w-tame-done')) {
        var tn = E.markCleared(run, el.getAttribute('data-w-tame-done'));
        if (tn) setToast(tn);
        renderHud(); closeDrawer(); checkAutoEnd();
        return;
      }
    });

    renderHud(); renderMap();
    return { getRun: function () { return run; }, close: closeDrawer };
  }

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
      species: target['物种'] || target.species || target.name || '野生异兽',
      stage: target['阶段'] || target.stage || '幼年期二',
      types: Array.isArray(target['属性'] || target.types)
        ? (target['属性'] || target.types)
        : String(target['属性'] || target.type || '一般').split(/[\/、,，\s]+/).filter(Boolean),
      trait: target['性情'] || target['特性'] || target.trait || '警惕胆小',
      fromBattle: !!(target.fromBattle || target['来源'] === '打服'),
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
      opts.bag.forEach(function (it) { if (it && it.name && (it.qty == null || Number(it.qty) > 0)) fakeBag[it.name] = it.qty == null ? 1 : Number(it.qty); });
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
      try { localStorage.setItem(saveKey, JSON.stringify({ tame: tame, bag: fakeRun.bag })); } catch (e) {}
    }
    function showToast(msg) {
      toastMsg = msg;
      render();
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { toastMsg = ''; render(); }, 2200);
    }

    function render() {
      var lead = team[0] || { nick: '先导搭档' };
      var foodN = fakeRun.bag['随身干粮'] || 0;
      var baitN = fakeRun.bag['夜光甜果饵'] || 0;
      var sum = E.buildTameSummary(tame);
      var sprUrl = lookupSpriteUrl(tame.species) || HOLO_BEAST_FALLBACK_URI;
      var typeIconsHtml = (tame.types || []).map(function (tp) {
        var u = typeIconUrl(tp);
        return u ? '<img class="tame-type-ico" src="' + esc(u) + '" alt="' + esc(tp) + '" />' : '';
      }).join('');
      var statusText = tame.over ? (tame.outcome || '已结束') : (tame.trust >= 70 ? '可结契' : ('第 ' + tame.round + ' 回合 · 观察中'));

      hostEl.innerHTML =
        '<div class="p12-tame-shell p12-tame-card">' +
          '<div class="p12-tame-holo">' +
            '<img class="p12-tame-spr" src="' + esc(sprUrl) + '" alt="' + esc(tame.species) + '" />' +
            '<div class="p12-tame-orbit" aria-hidden="true"></div>' +
            '<strong class="p12-tame-sp">' + esc(tame.species) + '</strong>' +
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
              '<div class="p12-tame-mhd"><span class="tm-alert">警戒值（100% 受惊逃脱）</span><b class="tm-num">' + tame.alert + '%</b></div>' +
              '<div class="p12-tame-track"><i style="width:' + tame.alert + '%;background:linear-gradient(90deg,#F59E0B,#F43F5E)"></i></div>' +
            '</div>' +
            '<div class="p12-tame-quote">' + esc(tame.mood) + '</div>' +
            (tame.log.length ? '<div class="p12-tame-logs">' + tame.log.slice(-3).map(function (l) { return '<span>• ' + esc(l) + '</span>'; }).join('') + '</div>' : '') +
            (tame.over
              ? '<div class="p12-tame-over">' +
                  '<strong>结果：' + esc(tame.outcome) + '</strong>' +
                  '<button type="button" class="p12-tame-act span2" data-tame-send>✦ 写入安抚结算胶囊</button>' +
                '</div>'
              : '<div class="p12-tame-btns p12-tame-acts">' +
                  '<button type="button" class="p12-tame-act" data-tame-act="calm"><strong>蹲低收声</strong><small>放缓动作降温降警</small></button>' +
                  '<button type="button" class="p12-tame-act" data-tame-act="partner"><strong>派「' + esc(lead.nick) + '」搭话</strong><small>同属性亲和额外加分</small></button>' +
                  '<button type="button" class="p12-tame-act" ' + (foodN > 0 ? '' : 'disabled') + ' data-tame-act="food"><strong>随身干粮（剩 ' + foodN + '）</strong><small>稳步提升信任</small></button>' +
                  '<button type="button" class="p12-tame-act" ' + (baitN > 0 ? '' : 'disabled') + ' data-tame-act="bait"><strong>夜光甜果饵（剩 ' + baitN + '）</strong><small>大幅增信并降低警戒</small></button>' +
                  '<button type="button" class="p12-tame-act" data-tame-act="care"><strong>轻声照料安抚</strong><small>温和缓解戒备</small></button>' +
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

    hostEl.addEventListener('click', function (ev) {
      var actBtn = ev.target.closest('[data-tame-act]');
      if (actBtn) {
        var r = E.stepTame(tame, actBtn.getAttribute('data-tame-act'), fakeRun);
        persist();
        if (r && !r.ok && r.reason) showToast(r.reason);
        else render();
        return;
      }
      if (ev.target.closest('[data-tame-send]')) {
        var preview = Object.assign({}, tame, { over: true, outcome: tame.outcome || '主动结束安抚' });
        var s = E.buildTameSummary(preview);
        var ok = typeof opts.onFinish === 'function' ? opts.onFinish(s.capsule, s.payload) : true;
        if (ok === false) return;
        tame.over = true;
        tame.outcome = preview.outcome;
        persist();
        render();
        showToast('✓ 安抚结算已加入待发区域');
      }
    });

    render();
    return { getTame: function () { return tame; } };
  }

  root.P12WildView = { mountWild: mountWild, mountTame: mountTame };
})(typeof window !== 'undefined' ? window : globalThis);

;
window.__p12WildLoaded=true;
;
})();