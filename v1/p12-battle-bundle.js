/* p12-battle-bundle.js — WT-v7 Battle Runtime */
;
(function(){
;
if(window.__p12BattleLoaded)return;
;
window.P12_TYPE_CHART={"version":2,"source":"build/type-chart.mjs (Gen9 18 types) + worldbook/2050000-world-attributes.json (机械/侵蚀/噬血)","note":"攻方对守方的倍率：2 拔群 / 1 一般 / 0.5 不疼 / 0 无效。双属性相乘。已修正「怕谁」方向 BUG。","types":["一般","火","水","草","电","冰","格斗","毒","地面","飞行","超能力","虫","岩石","幽灵","龙","恶","钢","妖精","机械","侵蚀","噬血"],"chart":{"一般":{"一般":1,"火":1,"水":1,"草":1,"电":1,"冰":1,"格斗":1,"毒":1,"地面":1,"飞行":1,"超能力":1,"虫":1,"岩石":0.5,"幽灵":0,"龙":1,"恶":1,"钢":0.5,"妖精":1,"机械":1,"侵蚀":1,"噬血":1},"火":{"一般":1,"火":0.5,"水":0.5,"草":2,"电":1,"冰":2,"格斗":1,"毒":1,"地面":1,"飞行":1,"超能力":1,"虫":2,"岩石":0.5,"幽灵":1,"龙":0.5,"恶":1,"钢":2,"妖精":1,"机械":2,"侵蚀":2,"噬血":2},"水":{"一般":1,"火":2,"水":0.5,"草":0.5,"电":1,"冰":1,"格斗":1,"毒":1,"地面":2,"飞行":1,"超能力":1,"虫":1,"岩石":2,"幽灵":1,"龙":0.5,"恶":1,"钢":1,"妖精":1,"机械":1,"侵蚀":1,"噬血":1},"草":{"一般":1,"火":0.5,"水":2,"草":0.5,"电":1,"冰":1,"格斗":1,"毒":0.5,"地面":2,"飞行":0.5,"超能力":1,"虫":0.5,"岩石":2,"幽灵":1,"龙":0.5,"恶":1,"钢":0.5,"妖精":1,"机械":1,"侵蚀":1,"噬血":1},"电":{"一般":1,"火":1,"水":2,"草":0.5,"电":0.5,"冰":1,"格斗":1,"毒":1,"地面":0,"飞行":2,"超能力":1,"虫":1,"岩石":1,"幽灵":1,"龙":0.5,"恶":1,"钢":1,"妖精":1,"机械":2,"侵蚀":1,"噬血":1},"冰":{"一般":1,"火":0.5,"水":0.5,"草":2,"电":1,"冰":0.5,"格斗":1,"毒":1,"地面":2,"飞行":2,"超能力":1,"虫":1,"岩石":1,"幽灵":1,"龙":2,"恶":1,"钢":0.5,"妖精":1,"机械":1,"侵蚀":1,"噬血":1},"格斗":{"一般":2,"火":1,"水":1,"草":1,"电":1,"冰":2,"格斗":1,"毒":0.5,"地面":1,"飞行":0.5,"超能力":0.5,"虫":0.5,"岩石":2,"幽灵":0,"龙":1,"恶":2,"钢":2,"妖精":0.5,"机械":1,"侵蚀":1,"噬血":1},"毒":{"一般":1,"火":1,"水":1,"草":2,"电":1,"冰":1,"格斗":1,"毒":0.5,"地面":0.5,"飞行":1,"超能力":1,"虫":1,"岩石":0.5,"幽灵":0.5,"龙":1,"恶":1,"钢":0,"妖精":2,"机械":1,"侵蚀":1,"噬血":1},"地面":{"一般":1,"火":2,"水":1,"草":0.5,"电":2,"冰":1,"格斗":1,"毒":2,"地面":1,"飞行":0,"超能力":1,"虫":0.5,"岩石":2,"幽灵":1,"龙":1,"恶":1,"钢":2,"妖精":1,"机械":2,"侵蚀":1,"噬血":1},"飞行":{"一般":1,"火":1,"水":1,"草":2,"电":0.5,"冰":1,"格斗":2,"毒":1,"地面":1,"飞行":1,"超能力":1,"虫":2,"岩石":0.5,"幽灵":1,"龙":1,"恶":1,"钢":0.5,"妖精":1,"机械":1,"侵蚀":1,"噬血":1},"超能力":{"一般":1,"火":1,"水":1,"草":1,"电":1,"冰":1,"格斗":2,"毒":2,"地面":1,"飞行":1,"超能力":0.5,"虫":1,"岩石":1,"幽灵":1,"龙":1,"恶":0,"钢":0.5,"妖精":1,"机械":1,"侵蚀":1,"噬血":2},"虫":{"一般":1,"火":0.5,"水":1,"草":2,"电":1,"冰":1,"格斗":0.5,"毒":0.5,"地面":1,"飞行":0.5,"超能力":2,"虫":1,"岩石":1,"幽灵":0.5,"龙":1,"恶":2,"钢":0.5,"妖精":0.5,"机械":1,"侵蚀":1,"噬血":1},"岩石":{"一般":1,"火":2,"水":1,"草":1,"电":1,"冰":2,"格斗":0.5,"毒":1,"地面":0.5,"飞行":2,"超能力":1,"虫":2,"岩石":1,"幽灵":1,"龙":1,"恶":1,"钢":0.5,"妖精":1,"机械":1,"侵蚀":1,"噬血":1},"幽灵":{"一般":0,"火":1,"水":1,"草":1,"电":1,"冰":1,"格斗":1,"毒":1,"地面":1,"飞行":1,"超能力":2,"虫":1,"岩石":1,"幽灵":2,"龙":1,"恶":0.5,"钢":1,"妖精":1,"机械":1,"侵蚀":1,"噬血":1},"龙":{"一般":1,"火":1,"水":1,"草":1,"电":1,"冰":1,"格斗":1,"毒":1,"地面":1,"飞行":1,"超能力":1,"虫":1,"岩石":1,"幽灵":1,"龙":2,"恶":1,"钢":0.5,"妖精":0,"机械":1,"侵蚀":1,"噬血":1},"恶":{"一般":1,"火":1,"水":1,"草":1,"电":1,"冰":1,"格斗":0.5,"毒":1,"地面":1,"飞行":1,"超能力":2,"虫":1,"岩石":1,"幽灵":2,"龙":1,"恶":0.5,"钢":1,"妖精":0.5,"机械":1,"侵蚀":1,"噬血":1},"钢":{"一般":1,"火":0.5,"水":0.5,"草":1,"电":0.5,"冰":2,"格斗":1,"毒":1,"地面":1,"飞行":1,"超能力":1,"虫":1,"岩石":2,"幽灵":1,"龙":1,"恶":1,"钢":0.5,"妖精":2,"机械":1,"侵蚀":2,"噬血":1},"妖精":{"一般":1,"火":0.5,"水":1,"草":1,"电":1,"冰":1,"格斗":2,"毒":0.5,"地面":1,"飞行":1,"超能力":1,"虫":1,"岩石":1,"幽灵":1,"龙":2,"恶":2,"钢":0.5,"妖精":1,"机械":1,"侵蚀":2,"噬血":2},"机械":{"一般":1,"火":1,"水":1,"草":1,"电":1,"冰":2,"格斗":1,"毒":1,"地面":1,"飞行":1,"超能力":1,"虫":1,"岩石":2,"幽灵":1,"龙":1,"恶":1,"钢":1,"妖精":2,"机械":1,"侵蚀":1,"噬血":1},"侵蚀":{"一般":2,"火":1,"水":1,"草":2,"电":1,"冰":1,"格斗":1,"毒":1,"地面":1,"飞行":1,"超能力":2,"虫":1,"岩石":1,"幽灵":1,"龙":1,"恶":1,"钢":1,"妖精":1,"机械":1,"侵蚀":1,"噬血":1},"噬血":{"一般":2,"火":1,"水":1,"草":1,"电":1,"冰":1,"格斗":2,"毒":1,"地面":1,"飞行":1,"超能力":1,"虫":2,"岩石":1,"幽灵":1,"龙":1,"恶":1,"钢":1,"妖精":1,"机械":1,"侵蚀":1,"噬血":1}},"gaps":["机械 克 冰，但 冰 的「怕谁」没写 机械","机械 克 岩石，但 岩石 的「怕谁」没写 机械","机械 克 妖精，但 妖精 的「怕谁」没写 机械","侵蚀 克 一般，但 一般 的「怕谁」没写 侵蚀","侵蚀 克 草，但 草 的「怕谁」没写 侵蚀","侵蚀 克 超能力，但 超能力 的「怕谁」没写 侵蚀","噬血 克 一般，但 一般 的「怕谁」没写 噬血","噬血 克 格斗，但 格斗 的「怕谁」没写 噬血","噬血 克 虫，但 虫 的「怕谁」没写 噬血"],"generatedAt":"2026-12-21T04:36:48.157Z"};
;
window.P12_BATTLE_CSS="/* ==========================================================================\n   S4-B · 晴空星海二游动态对战舞台 & 绝境燃魂弹幕 QTE & 定格结算海报\n   1:1 对齐定稿预览工坊（深海星蓝毛玻璃 × 冰青 #7DEAFF × 香槟金 #F2D594 × 双环自转 SVG 全息光盘）\n   全程采用 container-type: size + 三层响应式 CSS Grid + clamp() 流体自适应。\n   ========================================================================== */\n#p12battle {\n  --navy: #0d2042;\n  --navy-deep: #071329;\n  --navy-glass: rgba(10, 26, 54, 0.88);\n  --navy-glass-2: rgba(18, 43, 84, 0.82);\n  --ice-surface: rgba(244, 249, 255, 0.94);\n  --sky: #1769c2;\n  --cyan: #38bdf8;\n  --cyan-ice: #7deaff;\n  --mint: #10b981;\n  --gold: #d9b36c;\n  --gold-bright: #f2d594;\n  --coral: #fb7185;\n  --hot: #f43f5e;\n  --cta-grad: linear-gradient(100deg, #1769c2 0%, #0ea5e9 50%, #d9b36c 100%);\n  --grit-grad: linear-gradient(90deg, #0ea5e9 0%, #7deaff 52%, #f2d594 100%);\n  --ink: #0d2042;\n  --ink2: #475d7a;\n  --sans: \"HarmonyOS Sans SC\", \"Source Han Sans SC\", \"Noto Sans SC\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif;\n  --mono: \"DIN Alternate\", \"Bahnschrift\", \"JetBrains Mono\", Consolas, monospace;\n  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);\n\n  position: fixed;\n  inset: 0;\n  z-index: 99990;\n  display: none;\n  padding: clamp(8px, 1.6vmin, 20px);\n  box-sizing: border-box;\n  background: rgba(6, 16, 34, 0.62);\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  color: #f4f9ff;\n  font-family: var(--sans);\n  -webkit-font-smoothing: antialiased;\n}\n#p12battle.on {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n#p12battle *, #p12battle *::before, #p12battle *::after {\n  box-sizing: border-box;\n}\n\n/* S4-B 圆角发光深海舞台容器 */\n#p12battle .b-stage {\n  position: relative;\n  width: 100%;\n  height: 100%;\n  max-width: min(1600px, 100%);\n  max-height: min(940px, 100%);\n  container-type: size;\n  border-radius: 16px;\n  background: #0a1b3a;\n  border: 1.5px solid rgba(56, 189, 248, 0.48);\n  overflow: hidden;\n  isolation: isolate;\n  box-shadow: 0 26px 64px rgba(4, 12, 28, 0.56), inset 0 1px 0 rgba(255, 255, 255, 0.26);\n}\n#p12battle .b-scene-wrap {\n  position: relative;\n  width: 100%;\n  height: 100%;\n  display: flex;\n  flex-direction: column;\n  z-index: 2;\n}\n#p12battle canvas.p12-vfx-canvas {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  pointer-events: none;\n  z-index: 18;\n}\n\n/* 右上角收起胶囊钮 */\n#p12battle .b-close {\n  position: absolute;\n  right: clamp(12px, 1.8cqw, 22px);\n  top: clamp(10px, 1.6cqh, 16px);\n  z-index: 44;\n  min-height: 32px;\n  padding: 0 14px;\n  border-radius: 8px;\n  border: 1px solid rgba(125, 211, 252, 0.45);\n  background: rgba(9, 23, 48, 0.84);\n  backdrop-filter: blur(10px);\n  color: #eaf4ff;\n  font: 800 12px/1 var(--sans);\n  cursor: pointer;\n  letter-spacing: 0.05em;\n  box-shadow: 0 6px 16px rgba(4, 12, 28, 0.34);\n  transition: border-color 0.16s, background 0.16s, transform 0.14s;\n}\n#p12battle .b-close:hover {\n  border-color: var(--gold-bright);\n  background: rgba(16, 40, 82, 0.94);\n  color: #fff;\n  transform: translateY(-1px);\n}\n\n#p12battle .scene {\n  position: absolute;\n  inset: 0;\n  display: none;\n}\n#p12battle .scene.b-fight.on {\n  display: grid;\n  grid-template-rows: auto minmax(0, 1fr) auto;\n  gap: clamp(6px, 0.9cqh, 10px);\n  padding: clamp(11px, 1.7cqh, 18px) clamp(14px, 2.2cqw, 26px) clamp(10px, 1.4cqh, 15px);\n}\n#p12battle .scene.b-report.on {\n  display: block;\n}\n\n/* ==========================================================================\n   1. 地形背景微呼吸与电影暗角层\n   ========================================================================== */\n#p12battle .battle-background {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center 50%;\n  filter: saturate(1.06) brightness(1.02);\n  z-index: 0;\n  pointer-events: none;\n  animation: p12BgBreath 26s ease-in-out infinite alternate;\n}\n@keyframes p12BgBreath {\n  from { transform: scale(1); }\n  to { transform: scale(1.042); }\n}\n#p12battle .terrain-shade {\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n  pointer-events: none;\n  background: linear-gradient(180deg, rgba(7, 19, 41, 0.28) 0%, transparent 20%, transparent 70%, rgba(7, 19, 41, 0.52) 100%);\n}\n#p12battle .default-sky-decor {\n  position: absolute;\n  inset: 0;\n  z-index: 0;\n  pointer-events: none;\n  background:\n    radial-gradient(ellipse at 70% 24%, rgba(125, 234, 255, 0.34) 0%, rgba(56, 189, 248, 0.14) 45%, transparent 72%),\n    linear-gradient(180deg, #1b4b8a 0%, #5ea4dc 48%, #a6cef0 53%, #789ec6 100%);\n}\n#p12battle .has-background .default-sky-decor {\n  display: none;\n}\n\n/* ==========================================================================\n   2. 顶部 S4-B 星海毛玻璃导航条（回合胶囊 + 车轮战胶囊 + 冰瓷地形铭牌）\n   ========================================================================== */\n#p12battle .v7-bs-topbar {\n  position: relative;\n  z-index: 18;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 8px 10px;\n  padding-right: 78px;\n}\n#p12battle .battlehead {\n  display: inline-flex;\n  align-items: center;\n  gap: 10px;\n  padding: 6px 18px 6px 13px;\n  background: rgba(9, 23, 48, 0.84);\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  border: 1px solid rgba(125, 211, 252, 0.38);\n  border-bottom: 2px solid var(--gold);\n  clip-path: polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%);\n  box-shadow: 0 8px 20px rgba(4, 12, 28, 0.34);\n  color: #ffffff;\n  font-size: clamp(12.5px, 1.2cqw, 14.5px);\n  font-weight: 800;\n}\n#p12battle .battlehead em {\n  color: var(--gold-bright);\n  font: 900 clamp(11px, 1.05cqw, 12.5px)/1 var(--mono);\n  font-style: normal;\n  letter-spacing: 0.08em;\n  white-space: nowrap;\n}\n#p12battle .v7-brawl-pill {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 12px;\n  border-radius: 999px;\n  background: rgba(14, 38, 76, 0.88);\n  border: 1px solid var(--gold-bright);\n  color: var(--gold-bright);\n  font: 800 11.5px/1.1 var(--sans);\n  box-shadow: 0 0 16px rgba(242, 213, 148, 0.25);\n}\n\n#p12battle .battle-teams {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 3px;\n  margin: 0 auto;\n}\n#p12battle .battle-teams-row {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 6px 10px;\n}\n#p12battle .strip {\n  display: inline-flex;\n  gap: 5px;\n  flex-wrap: wrap;\n  align-items: center;\n  padding: 3px 8px;\n  border-radius: 999px;\n  background: rgba(9, 23, 48, 0.68);\n  backdrop-filter: blur(8px);\n  border: 1px solid rgba(255, 255, 255, 0.24);\n}\n#p12battle .chip {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 2px 9px;\n  border-radius: 999px;\n  border: 1px solid rgba(125, 211, 252, 0.28);\n  background: rgba(15, 36, 72, 0.78);\n  color: #e2f1ff;\n  font: 700 11px/1.45 var(--sans);\n  transition: transform 0.12s, border-color 0.14s, background 0.14s;\n}\n#p12battle .chip.on {\n  border-color: var(--gold-bright);\n  background: linear-gradient(135deg, rgba(23, 105, 194, 0.85), rgba(14, 62, 122, 0.85));\n  color: #ffffff;\n  box-shadow: 0 0 12px rgba(56, 189, 248, 0.35);\n}\n#p12battle .chip.down {\n  background: rgba(15, 23, 42, 0.55);\n  border-color: rgba(148, 163, 184, 0.22);\n  color: #94a3b8;\n  text-decoration: line-through;\n}\n#p12battle .chip[draggable=\"true\"] {\n  cursor: grab;\n}\n#p12battle .chip small {\n  color: rgba(196, 224, 255, 0.82);\n  font: 700 10.5px/1 var(--mono);\n}\n#p12battle .chip em {\n  font: 800 10.5px/1 var(--mono);\n  font-style: normal;\n  color: var(--cyan-ice);\n}\n#p12battle .chip em.low {\n  color: var(--coral);\n}\n#p12battle .drag-hint {\n  font: 700 10.5px/1.4 var(--sans);\n  color: #eaf4ff;\n  background: rgba(9, 23, 48, 0.78);\n  border: 1px solid rgba(125, 211, 252, 0.34);\n  padding: 1px 10px;\n  border-radius: 999px;\n}\n\n#p12battle .field.terrain-plate {\n  display: inline-flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n  padding: 5px 15px;\n  background: rgba(244, 249, 255, 0.90);\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  border: 1px solid rgba(56, 189, 248, 0.48);\n  clip-path: polygon(10px 0, 100% 0, calc(100% - 10px) 100%, 0 100%);\n  font-size: clamp(11px, 1.05cqw, 12.5px);\n  font-weight: 800;\n  color: var(--navy);\n  box-shadow: 0 6px 16px rgba(4, 12, 28, 0.22);\n}\n#p12battle .field.terrain-plate span.hl {\n  color: var(--navy);\n}\n#p12battle .field.terrain-plate span:not(.hl) {\n  background: rgba(23, 105, 194, 0.14);\n  border: 1px solid rgba(23, 105, 194, 0.32);\n  border-radius: 4px;\n  color: #0c4a6e;\n  padding: 1px 6px;\n  font-size: 11px;\n}\n\n/* ==========================================================================\n   3. 中央对角战场网格 + S4-B 深海星蓝毛玻璃 HUD 状态牌\n   ========================================================================== */\n#p12battle .v7-arena-grid {\n  position: relative;\n  z-index: 6;\n  min-height: 0;\n  display: grid;\n  grid-template-columns: minmax(260px, 1.04fr) minmax(300px, 1fr);\n  gap: clamp(10px, 1.8cqw, 24px);\n  align-items: stretch;\n}\n#p12battle .v7-col-left,\n#p12battle .v7-col-right {\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  gap: clamp(6px, 1cqh, 12px);\n}\n\n#p12battle .v7-hud-foe {\n  width: min(100%, clamp(290px, 33cqw, 420px));\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  z-index: 18;\n}\n#p12battle .plate {\n  position: relative;\n  padding: clamp(8px, 1.2cqh, 11px) clamp(12px, 1.4cqw, 16px);\n  background: linear-gradient(135deg, rgba(10, 26, 54, 0.88) 0%, rgba(18, 43, 84, 0.81) 100%);\n  backdrop-filter: blur(12px);\n  -webkit-backdrop-filter: blur(12px);\n  border: 1px solid rgba(125, 211, 252, 0.36);\n  border-top: 2px solid rgba(251, 113, 133, 0.75);\n  border-radius: 10px;\n  clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 0 100%);\n  box-shadow: 0 12px 28px rgba(4, 12, 28, 0.40);\n  color: #f4f9ff;\n}\n#p12battle .me .plate,\n#p12battle .plate.is-me {\n  border-top: 2px solid rgba(242, 213, 148, 0.85);\n}\n#p12battle .v7-tp-row1 {\n  display: flex;\n  align-items: center;\n  gap: 7px;\n  flex-wrap: nowrap;\n}\n#p12battle .v7-type-icons {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  flex: none;\n}\n#p12battle .v7-type-ico {\n  width: clamp(19px, 1.9cqw, 23px);\n  height: clamp(19px, 1.9cqw, 23px);\n  object-fit: contain;\n  flex: none;\n}\n#p12battle .plate .nm {\n  font-size: clamp(14px, 1.48cqw, 18px);\n  font-weight: 900;\n  color: #ffffff;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  min-width: 0;\n}\n#p12battle .v7-tp-lv {\n  font: 700 12px/1 var(--mono);\n  color: rgba(203, 224, 255, 0.92);\n  white-space: nowrap;\n  flex: none;\n}\n#p12battle .v7-tp-stg {\n  padding: 1px 6px;\n  border-radius: 4px;\n  background: rgba(255, 255, 255, 0.14);\n  border: 1px solid rgba(255, 255, 255, 0.22);\n  font-size: 11px;\n  font-weight: 700;\n  color: #e8f3ff;\n  white-space: nowrap;\n  flex: none;\n}\n#p12battle .v7-type-pill {\n  margin-left: auto;\n  padding: 2px 8px;\n  border-radius: 4px;\n  background: rgba(14, 165, 233, 0.30);\n  border: 1px solid rgba(125, 211, 252, 0.65);\n  font-size: 11px;\n  font-weight: 800;\n  color: #e0f7ff;\n  white-space: nowrap;\n  flex: none;\n}\n#p12battle .v7-type-pill.dra,\n#p12battle .v7-type-pill.fire,\n#p12battle .v7-type-pill.fgt,\n#p12battle .v7-type-pill.san {\n  background: rgba(244, 63, 94, 0.26);\n  border-color: rgba(251, 113, 133, 0.66);\n  color: #ffe4e6;\n}\n#p12battle .v7-type-pill.ele,\n#p12battle .v7-type-pill.gnd,\n#p12battle .v7-type-pill.roc {\n  background: rgba(245, 158, 11, 0.24);\n  border-color: rgba(252, 211, 77, 0.62);\n  color: #fef3c7;\n}\n#p12battle .v7-type-pill.gra,\n#p12battle .v7-type-pill.bug,\n#p12battle .v7-type-pill.ero {\n  background: rgba(16, 185, 129, 0.25);\n  border-color: rgba(110, 231, 183, 0.62);\n  color: #d1fae5;\n}\n#p12battle .v7-type-pill.psy,\n#p12battle .v7-type-pill.poi,\n#p12battle .v7-type-pill.gho,\n#p12battle .v7-type-pill.fai {\n  background: rgba(168, 85, 247, 0.26);\n  border-color: rgba(216, 180, 254, 0.62);\n  color: #f3e8ff;\n}\n\n/* 14 段斜切发光体力槽 + 百分比 */\n#p12battle .v7-hp-row {\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  margin: 7px 0 5px;\n}\n#p12battle .v7-tp-hpwrap {\n  flex: 1;\n  display: grid;\n  grid-template-columns: repeat(14, 1fr);\n  gap: 3px;\n  height: clamp(8px, 1.15cqh, 11px);\n}\n#p12battle .v7-tp-hpwrap i {\n  display: block;\n  transform: skewX(-18deg);\n  background: rgba(255, 255, 255, 0.16);\n  border-radius: 1px;\n  transition: background 0.24s ease;\n}\n#p12battle .v7-tp-hpwrap i.full {\n  background: linear-gradient(180deg, #6ee7b7 0%, #10b981 55%, #059669 100%);\n  box-shadow: 0 0 6px rgba(16, 185, 129, 0.45);\n}\n#p12battle .v7-tp-hpwrap.cyan i.full {\n  background: linear-gradient(180deg, #7deaff 0%, #38bdf8 58%, #0284c7 100%);\n  box-shadow: 0 0 6px rgba(56, 189, 248, 0.48);\n}\n#p12battle .v7-tp-hpwrap.warn i.full {\n  background: linear-gradient(180deg, #fde68a 0%, #f59e0b 100%);\n  box-shadow: 0 0 6px rgba(245, 158, 11, 0.45);\n}\n#p12battle .v7-tp-hpwrap.low i.full {\n  background: linear-gradient(180deg, #fda4af 0%, #f43f5e 100%);\n  box-shadow: 0 0 6px rgba(244, 63, 94, 0.48);\n}\n#p12battle .v7-hp-pct {\n  font: 900 13px/1 var(--mono);\n  color: #ffffff;\n  min-width: 36px;\n  text-align: right;\n}\n#p12battle .v7-tp-foot {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  font-size: 11px;\n  font-weight: 600;\n  color: rgba(203, 224, 255, 0.9);\n}\n#p12battle .v7-balls {\n  display: inline-flex;\n  gap: 5px;\n  align-items: center;\n}\n#p12battle .v7-balls s {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.22);\n  border: 1px solid rgba(255, 255, 255, 0.42);\n  display: inline-block;\n  text-decoration: none;\n}\n#p12battle .v7-balls s.alive {\n  background: var(--cyan-ice);\n  border-color: #ffffff;\n  box-shadow: 0 0 7px var(--cyan);\n}\n#p12battle .foe .v7-balls s.alive {\n  background: var(--gold-bright);\n  box-shadow: 0 0 7px var(--gold);\n}\n#p12battle .v7-overdrive-tag {\n  color: var(--gold-bright);\n  font-weight: 900;\n}\n\n/* S4-B 深海星蓝战况播报浮条 */\n#p12battle .battle-log {\n  padding: 7px 12px;\n  background: rgba(9, 23, 48, 0.76);\n  backdrop-filter: blur(8px);\n  -webkit-backdrop-filter: blur(8px);\n  border: 1px solid rgba(125, 211, 252, 0.28);\n  border-radius: 8px;\n  font: 600 clamp(11.5px, 1.08cqw, 12.5px)/1.55 var(--sans);\n  color: #eaf4ff;\n  box-shadow: 0 8px 20px rgba(4, 12, 28, 0.28);\n  max-height: clamp(60px, 11cqh, 100px);\n  overflow-y: auto;\n}\n#p12battle .terrain-mark {\n  display: inline-block;\n  font: 800 10.5px/1.3 var(--sans);\n  padding: 0 5px;\n  border-radius: 4px;\n  background: rgba(16, 185, 129, 0.26);\n  border: 1px solid rgba(110, 231, 183, 0.5);\n  color: #a7f3d0;\n}\n#p12battle .terrain-mark.is-weaken {\n  background: rgba(244, 63, 94, 0.24);\n  border-color: rgba(251, 113, 133, 0.5);\n  color: #fecdd3;\n}\n\n/* ==========================================================================\n   4. 双环反向自转 SVG 全息刻度光盘 + 真人兽体型比例 + 智能朝向\n   ========================================================================== */\n#p12battle .pn {\n  position: relative;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n  min-height: 0;\n  overflow: visible;\n}\n#p12battle .pn.foe.v7-pos-foe {\n  flex: 1 1 auto;\n  align-self: center;\n  align-items: flex-end;\n  width: min(100%, clamp(260px, 36cqw, 460px));\n  min-height: clamp(150px, 28cqh, 290px);\n  padding-bottom: clamp(10px, 1.8cqh, 22px);\n}\n#p12battle .pn.me.v7-pos-me {\n  flex: 1 1 auto;\n  align-self: center;\n  align-items: flex-end;\n  width: min(100%, clamp(300px, 42cqw, 530px));\n  min-height: clamp(175px, 34cqh, 365px);\n  padding-bottom: clamp(4px, 0.8cqh, 10px);\n}\n\n#p12battle .v7-disc {\n  position: absolute;\n  bottom: clamp(2px, 0.7cqh, 8px);\n  left: 50%;\n  transform: translateX(-50%);\n  pointer-events: none;\n  z-index: 1;\n}\n#p12battle .v7-disc svg {\n  width: 100%;\n  height: 100%;\n  display: block;\n  overflow: visible;\n}\n#p12battle .disc-ring-spin {\n  transform-origin: 200px 65px;\n  animation: p12SpinRing 16s linear infinite;\n}\n#p12battle .disc-ring-spin-rev {\n  transform-origin: 200px 65px;\n  animation: p12SpinRing 24s linear infinite reverse;\n}\n@keyframes p12SpinRing {\n  to { transform: rotate(360deg); }\n}\n#p12battle .v7-disc.me-disc {\n  width: clamp(310px, 40cqw, 510px);\n  height: clamp(84px, 13.2cqh, 136px);\n  filter: drop-shadow(0 8px 24px rgba(56, 189, 248, 0.48));\n}\n#p12battle .v7-disc.foe-disc {\n  bottom: clamp(8px, 1.6cqh, 18px);\n  width: clamp(265px, 34cqw, 435px);\n  height: clamp(72px, 11.2cqh, 116px);\n  filter: drop-shadow(0 8px 22px rgba(244, 63, 94, 0.42));\n}\n#p12battle .v7-disc.me-disc.disc-duo {\n  width: clamp(355px, 45cqw, 560px);\n  height: clamp(94px, 14.6cqh, 148px);\n  filter: drop-shadow(0 10px 30px rgba(242, 213, 148, 0.52));\n}\n#p12battle .v7-disc.foe-disc.disc-duo {\n  width: clamp(305px, 38cqw, 480px);\n  height: clamp(82px, 12.6cqh, 128px);\n}\n#p12battle .v7-disc.disc-overdrive {\n  width: clamp(340px, 43cqw, 540px);\n  height: clamp(90px, 14cqh, 142px);\n  filter: drop-shadow(0 0 32px #7deaff) drop-shadow(0 0 42px #f2d594);\n}\n\n/* 异兽与驯兽师同盘舞台容器 */\n#p12battle .pn .stage-pair {\n  position: relative;\n  z-index: 4;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n  margin-bottom: clamp(12px, 2.2cqh, 24px);\n}\n#p12battle .pn.foe .stage-pair {\n  margin-bottom: clamp(18px, 3.2cqh, 34px);\n}\n#p12battle .pn.foe .beast {\n  width: clamp(200px, 27cqw, 355px);\n  height: clamp(195px, 42cqh, 365px);\n  animation: p12sway 3.0s ease-in-out infinite;\n}\n#p12battle .pn.me .beast {\n  width: clamp(230px, 31cqw, 410px);\n  height: clamp(220px, 48cqh, 415px);\n  animation: p12sway 3.1s ease-in-out infinite;\n}\n@keyframes p12sway {\n  0%, 100% { transform: translateY(0); }\n  50% { transform: translateY(-6px); }\n}\n#p12battle .beast {\n  position: relative;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n}\n#p12battle .beast.is-emblem-fallback {\n  width: clamp(96px, 12cqw, 132px) !important;\n  height: clamp(96px, 12cqw, 132px) !important;\n  border-radius: 50%;\n  border: 2px solid var(--cyan-ice);\n  background: radial-gradient(circle at 35% 30%, #1c4480, #0a1d3d);\n  box-shadow: 0 10px 24px rgba(4, 12, 28, 0.45);\n  align-items: center;\n}\n#p12battle .beast.is-emblem-fallback::after {\n  content: attr(data-emblem-label);\n  font: 900 22px/1 var(--sans);\n  color: var(--gold-bright);\n}\n#p12battle .portrait-image {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n  object-position: center bottom;\n  filter: drop-shadow(0 14px 18px rgba(7, 19, 41, 0.46));\n  transition: transform 0.18s ease;\n}\n#p12battle .portrait-image.is-flipped {\n  transform: scaleX(-1);\n}\n#p12battle .portrait-image.is-overdrive {\n  filter: drop-shadow(0 0 18px #7deaff) drop-shadow(0 0 32px #f2d594);\n}\n#p12battle .portrait-image.is-card {\n  background: rgba(10, 26, 54, 0.9);\n  outline: 2px solid var(--cyan-ice);\n  border-radius: 10px;\n  box-shadow: 0 10px 24px rgba(4, 12, 28, 0.45);\n}\n\n#p12battle .flip-btn {\n  position: absolute;\n  right: 4px;\n  bottom: 4px;\n  z-index: 9;\n  opacity: 0;\n  border: 1px solid rgba(125, 211, 252, 0.5);\n  background: rgba(9, 23, 48, 0.86);\n  color: var(--cyan-ice);\n  font: 900 11px/1 var(--mono);\n  padding: 4px 7px;\n  border-radius: 6px;\n  cursor: pointer;\n  transition: opacity 0.15s;\n}\n#p12battle .pn:hover .flip-btn { opacity: 0.9; }\n#p12battle .flip-btn:hover { opacity: 1 !important; border-color: var(--gold-bright); color: var(--gold-bright); }\n\n/* 驯兽师全身同盘（合理人高站巨兽肩腹旁） */\n#p12battle .tamer-full-spr {\n  position: relative;\n  z-index: 3;\n  width: auto;\n  object-fit: contain;\n  object-position: center bottom;\n  filter: drop-shadow(0 12px 14px rgba(7, 19, 41, 0.5));\n}\n#p12battle .pn.me .tamer-full-spr {\n  height: clamp(128px, 25cqh, 202px);\n  max-width: clamp(94px, 13cqw, 154px);\n  margin-right: clamp(-42px, -3.2cqw, -18px);\n}\n#p12battle .pn.foe .tamer-full-spr {\n  height: clamp(112px, 21.5cqh, 174px);\n  max-width: clamp(82px, 11cqw, 132px);\n  margin-right: clamp(-32px, -2.5cqw, -14px);\n}\n#p12battle .pn.me .stage-pair[data-stage-scale=\"xs\"] .beast { width: clamp(104px, 13.5cqw, 154px); height: clamp(98px, 16cqh, 148px); }\n#p12battle .pn.me .stage-pair[data-stage-scale=\"sm\"] .beast { width: clamp(142px, 18.5cqw, 216px); height: clamp(136px, 23cqh, 206px); }\n#p12battle .pn.me .stage-pair[data-stage-scale=\"md\"] .beast { width: clamp(182px, 24cqw, 290px); height: clamp(174px, 33cqh, 286px); }\n#p12battle .pn.me .stage-pair[data-stage-scale=\"lg\"] .beast { width: clamp(230px, 31cqw, 410px); height: clamp(220px, 48cqh, 415px); }\n#p12battle .pn.foe .stage-pair[data-stage-scale=\"xs\"] .beast { width: clamp(86px, 11cqw, 128px); height: clamp(82px, 13.5cqh, 122px); }\n#p12battle .pn.foe .stage-pair[data-stage-scale=\"sm\"] .beast { width: clamp(118px, 15.5cqw, 180px); height: clamp(112px, 19cqh, 172px); }\n#p12battle .pn.foe .stage-pair[data-stage-scale=\"md\"] .beast { width: clamp(154px, 20.5cqw, 246px); height: clamp(146px, 28cqh, 242px); }\n#p12battle .pn.foe .stage-pair[data-stage-scale=\"lg\"] .beast { width: clamp(200px, 27cqw, 355px); height: clamp(195px, 42cqh, 365px); }\n\n#p12battle .tamer-assist-cutin {\n  position: absolute;\n  top: 4px;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 8;\n  display: inline-flex;\n  align-items: center;\n  gap: 7px;\n  background: rgba(8, 22, 46, 0.90);\n  border: 1px solid var(--gold);\n  border-radius: 999px;\n  color: #fff;\n  padding: 3px 12px 3px 5px;\n  white-space: nowrap;\n  box-shadow: 0 6px 16px rgba(4, 12, 28, 0.4);\n}\n#p12battle .tamer-assist-cutin img {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  border: 1.5px solid var(--gold-bright);\n  object-fit: cover;\n}\n#p12battle .tamer-assist-cutin span {\n  font: 800 11px/1.1 var(--sans);\n  color: var(--gold-bright);\n}\n#p12battle .bond-link-tag {\n  position: absolute;\n  bottom: 0px;\n  left: 50%;\n  transform: translateX(-50%);\n  z-index: 9;\n  background: rgba(8, 22, 46, 0.90);\n  border: 1px solid var(--gold);\n  color: var(--gold-bright);\n  padding: 2.5px 12px;\n  font: 800 10.5px/1.2 var(--sans);\n  white-space: nowrap;\n  clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);\n}\n\n/* 浮空伤害与受击不常驻发光动画 */\n#p12battle .p12-dmg-float {\n  position: absolute;\n  transform: translate(-50%, 0);\n  pointer-events: none;\n  z-index: 24;\n  font: italic 900 clamp(24px, 3.2cqw, 38px)/1 var(--mono);\n  color: #fef08a;\n  text-shadow: -2px -2px 0 #071329, 2px -2px 0 #071329, 0 4px 16px rgba(245, 158, 11, 0.85);\n  white-space: nowrap;\n  animation: p12DmgBurst 820ms var(--ease-out) forwards;\n}\n#p12battle .p12-dmg-float.tone-crit { color: #ff6b81; text-shadow: -2px -2px 0 #071329, 2px -2px 0 #071329, 0 4px 18px rgba(244, 63, 94, 0.9); }\n#p12battle .p12-dmg-float.tone-super { color: #7deaff; text-shadow: -2px -2px 0 #071329, 2px -2px 0 #071329, 0 4px 18px rgba(56, 189, 248, 0.9); }\n#p12battle .p12-dmg-float.tone-gold { color: #f2d594; text-shadow: -2px -2px 0 #071329, 2px -2px 0 #071329, 0 4px 18px rgba(242, 213, 148, 0.95); }\n@keyframes p12DmgBurst {\n  0% { opacity: 0; transform: translate(-50%, 10px) scale(0.65); }\n  18% { opacity: 1; transform: translate(-50%, -18px) scale(1.18); }\n  68% { opacity: 1; transform: translate(-50%, -32px) scale(1); }\n  100% { opacity: 0; transform: translate(-50%, -52px) scale(0.92); }\n}\n#p12battle .beast.anim-lunge-me { animation: p12LungeMe 420ms var(--ease-out) !important; }\n#p12battle .beast.anim-lunge-foe { animation: p12LungeFoe 420ms var(--ease-out) !important; }\n#p12battle .beast.anim-hit { animation: p12HitRecoil 320ms var(--ease-out) !important; }\n@keyframes p12LungeMe {\n  0%, 100% { transform: translate(0, 0) scale(1); }\n  32% { transform: translate(42px, -16px) scale(1.06); }\n}\n@keyframes p12LungeFoe {\n  0%, 100% { transform: translate(0, 0) scale(1); }\n  32% { transform: translate(-42px, 14px) scale(1.06); }\n}\n@keyframes p12HitRecoil {\n  0%, 100% { transform: translateX(0) scale(1); filter: none; }\n  22% { transform: translateX(16px) rotate(2.5deg) scale(0.95); filter: brightness(1.75) drop-shadow(0 0 22px #7deaff); }\n  58% { transform: translateX(-9px) rotate(-1.5deg) scale(0.98); filter: brightness(1.18); }\n}\n#p12battle .b-stage.fx-shake-sm { animation: p12ShakeSm 240ms ease; }\n#p12battle .b-stage.fx-shake-lg { animation: p12ShakeLg 420ms ease; }\n@keyframes p12ShakeSm {\n  0%, 100% { transform: translate(0, 0); }\n  25% { transform: translate(-5px, 3px); }\n  55% { transform: translate(5px, -3px); }\n  80% { transform: translate(-2px, 1px); }\n}\n@keyframes p12ShakeLg {\n  0%, 100% { transform: translate(0, 0); }\n  15% { transform: translate(-10px, 6px); }\n  35% { transform: translate(9px, -5px); }\n  55% { transform: translate(-7px, 4px); }\n  75% { transform: translate(5px, -3px); }\n}\n\n/* ==========================================================================\n   5. 右下操控栈（我方深海毛玻璃 HUD + S4-B 圆角毛玻璃 2x2 招式卡 & 蓝金共斗面板）\n   ========================================================================== */\n#p12battle .v7-bs-rightstack {\n  position: relative;\n  z-index: 18;\n  width: min(100%, clamp(310px, 36cqw, 465px));\n  margin-left: auto;\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n}\n#p12battle .cmd {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 7px;\n}\n#p12battle .mvb {\n  position: relative;\n  min-height: 54px;\n  padding: 7px 11px;\n  border-radius: 9px;\n  background: linear-gradient(135deg, rgba(11, 28, 58, 0.90), rgba(19, 46, 90, 0.84));\n  backdrop-filter: blur(10px);\n  -webkit-backdrop-filter: blur(10px);\n  border: 1px solid rgba(125, 211, 252, 0.36);\n  border-left: 3.5px solid var(--mc, var(--cyan-ice));\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: #f4f9ff;\n  text-align: left;\n  box-shadow: 0 8px 18px rgba(4, 12, 28, 0.34);\n  cursor: pointer;\n  min-width: 0;\n  transition: transform 0.14s var(--ease-out), border-color 0.15s, box-shadow 0.15s, background 0.15s;\n}\n#p12battle .mvb:hover {\n  border-color: var(--cyan-ice);\n  background: linear-gradient(135deg, rgba(14, 72, 138, 0.94), rgba(18, 52, 100, 0.90));\n  box-shadow: 0 0 0 1px rgba(125, 234, 255, 0.5), 0 0 20px rgba(56, 189, 248, 0.34);\n  transform: translateY(-2px);\n}\n#p12battle .mvb.eff {\n  border-color: rgba(242, 213, 148, 0.72);\n  background: linear-gradient(135deg, rgba(14, 62, 124, 0.93), rgba(20, 48, 94, 0.88));\n}\n#p12battle .mvb .mv-main {\n  flex: 1;\n  min-width: 0;\n}\n#p12battle .mvb b {\n  display: block;\n  font-size: clamp(13px, 1.3cqw, 14.5px);\n  font-weight: 800;\n  color: #ffffff;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n#p12battle .mvb small {\n  display: block;\n  margin-top: 2px;\n  font: 600 11px/1.2 var(--sans);\n  color: rgba(196, 224, 255, 0.88);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n#p12battle .mvb .eff-chip {\n  margin-left: auto;\n  background: rgba(16, 185, 129, 0.22);\n  border: 1px solid rgba(110, 231, 183, 0.65);\n  border-radius: 4px;\n  color: #6ee7b7;\n  padding: 2px 5px;\n  font: 800 10px/1 var(--sans);\n  font-style: normal;\n  white-space: nowrap;\n}\n\n/* 驯兽师共斗双步面板 */\n#p12battle .tamer-step-head,\n#p12battle .tamer-armed-bar {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  background: rgba(9, 23, 48, 0.88);\n  backdrop-filter: blur(8px);\n  border: 1px solid rgba(242, 213, 148, 0.48);\n  border-radius: 8px;\n  padding: 5px 11px;\n  font: 800 11.5px/1.25 var(--sans);\n  color: var(--gold-bright);\n}\n#p12battle .tamer-step-head button,\n#p12battle .tamer-armed-bar button {\n  border: 1px solid rgba(125, 211, 252, 0.45);\n  border-radius: 6px;\n  background: rgba(23, 105, 194, 0.35);\n  color: #ffffff;\n  font: 800 11px/1 var(--sans);\n  padding: 4px 9px;\n  cursor: pointer;\n  white-space: nowrap;\n}\n#p12battle .coop-grid {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 7px;\n}\n#p12battle .coop-card {\n  background: linear-gradient(135deg, rgba(11, 28, 58, 0.90), rgba(19, 46, 90, 0.84));\n  backdrop-filter: blur(10px);\n  border: 1px solid rgba(125, 211, 252, 0.36);\n  border-radius: 9px;\n  padding: 8px 11px;\n  box-shadow: 0 8px 18px rgba(4, 12, 28, 0.32);\n  text-align: left;\n  color: #f4f9ff;\n  cursor: pointer;\n  transition: transform 0.14s var(--ease-out), border-color 0.15s;\n}\n#p12battle .coop-card:hover:not(.locked) {\n  border-color: var(--cyan-ice);\n  transform: translateY(-2px);\n}\n#p12battle .coop-card.ult {\n  grid-column: 1 / -1;\n  background: var(--cta-grad);\n  border: 1.5px solid var(--gold-bright);\n  box-shadow: 0 0 24px rgba(56, 189, 248, 0.38);\n}\n#p12battle .coop-card.locked {\n  background: linear-gradient(135deg, rgba(15, 28, 52, 0.78), rgba(24, 38, 66, 0.74));\n  border-color: rgba(148, 163, 184, 0.34);\n  opacity: 0.68;\n  box-shadow: none;\n  cursor: not-allowed;\n}\n#p12battle .coop-card b {\n  font-size: 13px;\n  font-weight: 900;\n  color: #ffffff;\n  display: block;\n}\n#p12battle .coop-card small {\n  font-size: 11px;\n  font-weight: 600;\n  color: rgba(214, 234, 255, 0.9);\n  display: block;\n  margin-top: 2px;\n}\n#p12battle .coop-card.ult small {\n  color: rgba(255, 255, 255, 0.95);\n}\n\n/* ==========================================================================\n   6. 底部工具栏 + S4-B 圆角胶囊 GRIT 气势槽 + 毛玻璃弹出子菜单\n   ========================================================================== */\n#p12battle .v7-bottom-bar {\n  position: relative;\n  z-index: 18;\n  display: flex;\n  align-items: center;\n  gap: clamp(8px, 1.2cqw, 14px);\n  flex-wrap: wrap;\n}\n#p12battle .side {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 7px;\n}\n#p12battle .side > div,\n#p12battle .side > button {\n  min-height: 36px;\n  padding: 0 13px;\n  border: 1px solid rgba(56, 189, 248, 0.44);\n  background: rgba(244, 249, 255, 0.93);\n  color: var(--navy);\n  font: 800 12.5px/1 var(--sans);\n  clip-path: polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%);\n  box-shadow: 0 6px 14px rgba(4, 12, 28, 0.25);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: transform 0.13s, border-color 0.14s, background 0.14s;\n}\n#p12battle .side > div:hover,\n#p12battle .side > button:hover {\n  transform: translateY(-1px);\n  border-color: var(--cyan);\n  background: #ffffff;\n}\n#p12battle .side > div.sync,\n#p12battle .side > button[data-p12side=\"ball\"] {\n  background: var(--cta-grad);\n  border-color: var(--gold-bright);\n  color: #ffffff;\n  text-shadow: 0 1px 4px rgba(7, 19, 41, 0.48);\n}\n#p12battle .side > div.sync.used {\n  background: rgba(15, 28, 52, 0.72);\n  border-color: rgba(148, 163, 184, 0.3);\n  color: #94a3b8;\n  text-shadow: none;\n}\n#p12battle .side > button.tamer-join-btn {\n  background: rgba(16, 36, 70, 0.94);\n  border-color: rgba(242, 213, 148, 0.78);\n  color: var(--gold-bright);\n}\n#p12battle .side > button.tamer-join-btn.active {\n  background: linear-gradient(135deg, #1769c2, #0d2042);\n  border-color: var(--gold-bright);\n  color: var(--gold-bright);\n  box-shadow: 0 0 16px rgba(242, 213, 148, 0.32);\n}\n#p12battle .v7-formal-lock {\n  display: inline-flex;\n  align-items: center;\n  min-height: 34px;\n  padding: 0 11px;\n  border-radius: 999px;\n  border: 1px dashed rgba(148, 163, 184, 0.48);\n  background: rgba(9, 23, 48, 0.72);\n  color: #cbd5e1;\n  font: 700 11px/1 var(--sans);\n}\n\n#p12battle .bottom-grit-bar {\n  flex: 1 1 280px;\n  min-height: 34px;\n  padding: 5px 15px;\n  border-radius: 999px;\n  background: rgba(8, 22, 46, 0.86);\n  backdrop-filter: blur(8px);\n  -webkit-backdrop-filter: blur(8px);\n  border: 1px solid rgba(125, 211, 252, 0.34);\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  box-shadow: 0 8px 18px rgba(4, 12, 28, 0.28);\n}\n#p12battle .bottom-grit-bar b {\n  font: 900 11.5px/1 var(--mono);\n  color: var(--cyan-ice);\n  letter-spacing: 0.1em;\n  white-space: nowrap;\n}\n#p12battle .grit-track {\n  flex: 1;\n  min-width: 60px;\n  height: 8px;\n  border-radius: 99px;\n  background: rgba(255, 255, 255, 0.14);\n  overflow: hidden;\n}\n#p12battle .grit-track i {\n  display: block;\n  height: 100%;\n  border-radius: 99px;\n  background: var(--grit-grad);\n  box-shadow: 0 0 14px rgba(56, 189, 248, 0.62);\n  transition: width 0.24s var(--ease-out);\n}\n#p12battle .bottom-grit-bar span {\n  font: 800 11.5px/1 var(--mono);\n  color: var(--gold-bright);\n  white-space: nowrap;\n}\n\n/* S4-B 深海星蓝毛玻璃子浮层 */\n#p12battle .p12b-sub {\n  position: absolute;\n  left: clamp(14px, 2cqw, 28px);\n  bottom: clamp(58px, 9cqh, 76px);\n  z-index: 34;\n  background: linear-gradient(155deg, rgba(10, 26, 54, 0.95), rgba(16, 40, 80, 0.93));\n  backdrop-filter: blur(14px);\n  -webkit-backdrop-filter: blur(14px);\n  border: 1.5px solid rgba(242, 213, 148, 0.52);\n  border-radius: 14px;\n  box-shadow: 0 20px 46px rgba(4, 12, 28, 0.55);\n  padding: 14px 16px;\n  font: 700 13px/1.7 var(--sans);\n  color: #f4f9ff;\n  min-width: 280px;\n  max-width: min(440px, calc(100% - 28px));\n  max-height: 68%;\n  overflow-y: auto;\n}\n#p12battle .p12b-sub .sub-ttl {\n  display: block;\n  font-size: 13.5px;\n  font-weight: 900;\n  color: var(--gold-bright);\n  margin-bottom: 6px;\n  padding-right: 56px;\n}\n#p12battle .p12b-sub .sub-row { margin-top: 7px; }\n#p12battle .p12b-sub .sub-lbl { color: #cbe6ff; font-weight: 800; }\n#p12battle .p12b-sub .sub-chip {\n  display: inline-block;\n  border: 1px solid rgba(125, 211, 252, 0.45);\n  border-radius: 6px;\n  background: rgba(23, 105, 194, 0.28);\n  color: #ffffff;\n  padding: 2px 10px;\n  margin-right: 6px;\n  cursor: pointer;\n  transition: border-color 0.14s, background 0.14s;\n}\n#p12battle .p12b-sub .sub-chip:hover { border-color: var(--gold-bright); background: rgba(23, 105, 194, 0.55); }\n#p12battle .p12b-sub .sub-item {\n  margin-top: 6px;\n  padding: 6px 10px;\n  border-radius: 8px;\n  border: 1px solid rgba(125, 211, 252, 0.3);\n  background: rgba(255, 255, 255, 0.06);\n  color: #f4f9ff;\n  cursor: pointer;\n  transition: border-color 0.14s, background 0.14s;\n}\n#p12battle .p12b-sub .sub-item:hover:not(.is-cur):not(.is-down) {\n  border-color: var(--cyan-ice);\n  background: rgba(56, 189, 248, 0.18);\n}\n#p12battle .p12b-sub .sub-item.is-cur { opacity: 0.55; cursor: default; }\n#p12battle .p12b-sub .sub-item.is-down { opacity: 0.42; text-decoration: line-through; cursor: not-allowed; }\n#p12battle .p12b-sub .sub-muted { color: #94a3b8; font-size: 12px; margin-top: 4px; }\n#p12battle .b-sub-close {\n  float: right;\n  margin-left: 10px;\n  border: 1px solid rgba(125, 211, 252, 0.45);\n  border-radius: 6px;\n  background: rgba(255, 255, 255, 0.1);\n  color: #ffffff;\n  font: 800 11px/1 var(--sans);\n  padding: 5px 10px;\n  cursor: pointer;\n}\n#p12battle .b-sub-close:hover { border-color: var(--gold-bright); color: var(--gold-bright); }\n\n/* 属性回退胶囊 */\n#p12battle .t {\n  display: inline-block;\n  font-size: 11px;\n  font-weight: 800;\n  color: #fff;\n  padding: 2px 7px;\n  border-radius: 4px;\n  background: rgba(100, 116, 139, 0.55);\n  border: 1px solid rgba(255, 255, 255, 0.3);\n}\n#p12battle .t > i { font-style: normal; }\n\n/* ==========================================================================\n   7. S4-B 绝境燃魂应援 QTE（星海蓝金超载 × 9 轨飞掠弹幕 × 650ms 缩圈）\n   ========================================================================== */\n#p12battle .v7-qte-overlay {\n  position: absolute;\n  inset: 0;\n  z-index: 38;\n  overflow: hidden;\n  cursor: pointer;\n  user-select: none;\n}\n#p12battle .v7-qte-overlay.pulse {\n  animation: p12ShakeSm 0.16s ease;\n}\n#p12battle .overdrive-flare {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  background:\n    radial-gradient(circle at 26% 62%, rgba(255, 255, 255, 0.44) 0%, rgba(56, 189, 248, 0.34) 20%, rgba(217, 179, 108, 0.24) 40%, rgba(7, 19, 41, 0.66) 76%),\n    linear-gradient(180deg, rgba(7, 19, 41, 0.62) 0%, rgba(7, 19, 41, 0.22) 32%, rgba(7, 19, 41, 0.35) 75%, rgba(7, 19, 41, 0.74) 100%);\n}\n#p12battle .manga-speedlines {\n  position: absolute;\n  inset: -35%;\n  width: 170%;\n  height: 170%;\n  pointer-events: none;\n  background:\n    repeating-conic-gradient(from 4deg at 27% 63%, rgba(255, 255, 255, 0.42) 0deg 0.55deg, transparent 0.55deg 4.6deg),\n    repeating-conic-gradient(from 0deg at 27% 63%, rgba(242, 213, 148, 0.38) 0deg 0.45deg, transparent 0.45deg 6.4deg);\n  mask-image: radial-gradient(circle at 27% 63%, transparent 0 18%, rgba(0, 0, 0, 0.45) 32%, #000 58%);\n  -webkit-mask-image: radial-gradient(circle at 27% 63%, transparent 0 18%, rgba(0, 0, 0, 0.45) 32%, #000 58%);\n  animation: p12SpinRing 20s linear infinite;\n}\n#p12battle .pillar-outer {\n  position: absolute;\n  left: clamp(8%, 12cqw, 16%);\n  top: 0;\n  bottom: 112px;\n  width: clamp(190px, 24cqw, 300px);\n  background: linear-gradient(90deg, transparent 0%, rgba(56, 189, 248, 0.38) 25%, rgba(255, 255, 255, 0.82) 50%, rgba(242, 213, 148, 0.55) 75%, transparent 100%);\n  filter: blur(8px);\n  pointer-events: none;\n}\n#p12battle .lightning-svg {\n  position: absolute;\n  left: clamp(6%, 10cqw, 14%);\n  top: 0;\n  width: clamp(220px, 30cqw, 370px);\n  height: 82%;\n  pointer-events: none;\n  filter: drop-shadow(0 0 12px #7deaff) drop-shadow(0 0 22px #f2d594);\n}\n#p12battle .tamer-cutin {\n  position: absolute;\n  left: -6px;\n  top: clamp(12px, 2.2cqh, 22px);\n  max-width: 88%;\n  z-index: 6;\n  background: linear-gradient(95deg, rgba(7, 19, 41, 0.95) 0%, rgba(23, 105, 194, 0.92) 64%, rgba(217, 179, 108, 0.94) 100%);\n  border-top: 2px solid #ffffff;\n  border-bottom: 2px solid var(--gold-bright);\n  transform: rotate(-1.5deg);\n  clip-path: polygon(0 0, 100% 0, calc(100% - 24px) 100%, 0 100%);\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 8px 28px 8px 18px;\n  box-shadow: 0 14px 32px rgba(4, 12, 28, 0.52);\n}\n#p12battle .tamer-cutin img {\n  width: 58px;\n  height: 58px;\n  border-radius: 8px;\n  border: 2px solid var(--gold-bright);\n  background: #0d2042;\n  object-fit: cover;\n  object-position: top center;\n  flex: none;\n}\n#p12battle .tamer-cutin-txt small {\n  display: inline-block;\n  background: var(--gold-bright);\n  color: #071329;\n  font: 900 10.5px/1 var(--mono);\n  padding: 2px 7px;\n  letter-spacing: 0.08em;\n}\n#p12battle .tamer-cutin-txt b {\n  display: block;\n  margin-top: 4px;\n  font-size: clamp(14px, 1.8cqw, 20px);\n  font-weight: 900;\n  font-style: italic;\n  color: #ffffff;\n  text-shadow: 0 2px 8px rgba(7, 19, 41, 0.75);\n}\n#p12battle .combo-explosion {\n  position: absolute;\n  left: clamp(16px, 2.6cqw, 30px);\n  top: clamp(104px, 17cqh, 150px);\n  z-index: 6;\n  transform: rotate(-5deg);\n  pointer-events: none;\n}\n#p12battle .combo-num {\n  font: italic 900 clamp(40px, 5.8cqw, 68px)/0.9 var(--mono);\n  color: var(--gold-bright);\n  text-shadow: -3px -3px 0 #071329, 3px 3px 0 #1769c2, 0 0 24px #38bdf8;\n}\n#p12battle .combo-num small {\n  font-size: clamp(16px, 2cqw, 24px);\n  color: #ffffff;\n  margin-left: 4px;\n}\n#p12battle .combo-sync {\n  margin-top: 5px;\n  display: inline-block;\n  background: linear-gradient(90deg, #1769c2, #d9b36c);\n  border: 1.5px solid #ffffff;\n  color: #ffffff;\n  padding: 3px 10px;\n  font: 900 11.5px/1.1 var(--mono);\n}\n\n#p12battle .danmaku-layer {\n  position: absolute;\n  inset: 0 0 114px 0;\n  z-index: 8;\n  pointer-events: none;\n  overflow: hidden;\n}\n#p12battle .dm {\n  position: absolute;\n  left: 100%;\n  white-space: nowrap;\n  font-weight: 900;\n  font-style: italic;\n  animation: p12danmakuFly var(--dm-dur, 2.6s) linear forwards;\n}\n@keyframes p12danmakuFly {\n  from { transform: translateX(0) rotate(-1.2deg); }\n  to { transform: translateX(calc(-100cqw - 150%)) rotate(-1.2deg); }\n}\n#p12battle .dm::after {\n  content: \"\";\n  position: absolute;\n  left: 100%;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 110px;\n  height: 2.5px;\n  background: linear-gradient(90deg, currentColor, transparent);\n  opacity: 0.65;\n}\n#p12battle .dm.live {\n  font-size: clamp(12px, 1.2cqw, 14px);\n  font-style: normal;\n  color: #ffffff;\n  background: rgba(8, 22, 46, 0.84);\n  border: 1px solid rgba(125, 211, 252, 0.58);\n  padding: 3px 12px;\n  border-radius: 999px;\n}\n#p12battle .dm.live em {\n  font-style: normal;\n  color: var(--gold-bright);\n  font-family: var(--mono);\n  margin-right: 5px;\n}\n#p12battle .dm.memory {\n  font-size: clamp(14.5px, 1.55cqw, 18px);\n  color: #e0f7ff;\n  text-shadow: -2px -2px 0 #071329, 2px 2px 0 #071329, 0 0 14px #38bdf8;\n}\n#p12battle .dm.roar {\n  font-size: clamp(19px, 2.3cqw, 28px);\n  color: #fffbeb;\n  text-shadow: -2.5px -2.5px 0 #071329, 2.5px 2.5px 0 #071329, 4px 4px 0 #1769c2, 0 0 20px #38bdf8;\n}\n#p12battle .dm.roar-xl {\n  font-size: clamp(23px, 2.9cqw, 34px);\n  color: var(--gold-bright);\n  text-shadow: -3px -3px 0 #071329, 3px 3px 0 #071329, 5px 5px 0 #1769c2, 0 0 28px #f2d594;\n}\n\n#p12battle .qte-bottom-rig {\n  position: absolute;\n  left: clamp(10px, 1.4cqw, 18px);\n  right: clamp(10px, 1.4cqw, 18px);\n  bottom: clamp(10px, 1.4cqh, 14px);\n  min-height: 102px;\n  z-index: 12;\n  background: linear-gradient(95deg, rgba(7, 19, 41, 0.96), rgba(16, 40, 82, 0.95));\n  border: 2px solid var(--gold-bright);\n  clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));\n  box-shadow: 0 0 36px rgba(56, 189, 248, 0.52);\n  display: grid;\n  grid-template-columns: minmax(135px, 195px) minmax(0, 1fr) 110px;\n  align-items: center;\n  gap: 14px;\n  padding: 10px 18px;\n}\n#p12battle .qte-timer-box {\n  border-right: 1px dashed rgba(242, 213, 148, 0.42);\n  padding-right: 14px;\n}\n#p12battle .qte-danger-tag {\n  display: block;\n  font: 800 11px/1.2 var(--sans);\n  color: #fca5a5;\n  margin-bottom: 3px;\n}\n#p12battle .qte-clock {\n  font: 900 clamp(26px, 3.4cqw, 40px)/1 var(--mono);\n  color: var(--gold-bright);\n  text-shadow: 0 0 18px rgba(242, 213, 148, 0.55);\n}\n#p12battle .qte-clock small {\n  font-size: 14px;\n  color: #ffffff;\n  margin-left: 2px;\n}\n#p12battle .qte-decay-note {\n  font-size: 10.5px;\n  font-weight: 700;\n  color: #93c5fd;\n  margin-top: 3px;\n}\n#p12battle .qte-bar-zone {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  min-width: 0;\n}\n#p12battle .qte-bar-head {\n  display: flex;\n  justify-content: space-between;\n  align-items: baseline;\n  gap: 8px;\n}\n#p12battle .qte-bar-head b {\n  font-size: clamp(12px, 1.25cqw, 14.5px);\n  font-weight: 800;\n  color: #ffffff;\n}\n#p12battle .qte-bar-head span {\n  font: italic 900 clamp(18px, 2.1cqw, 24px)/1 var(--mono);\n  color: var(--gold-bright);\n}\n#p12battle .qte-mega-track {\n  position: relative;\n  height: 18px;\n  border-radius: 3px;\n  background: rgba(255, 255, 255, 0.12);\n  border: 1.5px solid #ffffff;\n  transform: skewX(-16deg);\n  overflow: hidden;\n}\n#p12battle .qte-mega-fill {\n  height: 100%;\n  background: repeating-linear-gradient(115deg, #38bdf8 0 12px, #7deaff 12px 18px, #f2d594 18px 26px);\n  transition: width 0.06s linear;\n}\n#p12battle .qte-sub-hint {\n  font-size: 11px;\n  font-weight: 700;\n  color: #7dd3fc;\n}\n#p12battle .qte-ring-btn {\n  position: relative;\n  width: 92px;\n  height: 92px;\n  display: grid;\n  place-items: center;\n  margin: 0 auto;\n}\n#p12battle .ring-shrinking {\n  position: absolute;\n  width: 88px;\n  height: 88px;\n  border-radius: 50%;\n  border: 3px dashed var(--gold-bright);\n  pointer-events: none;\n}\n#p12battle .ring-sweetspot {\n  position: absolute;\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  border: 3.5px solid #7deaff;\n  box-shadow: 0 0 14px #38bdf8;\n  pointer-events: none;\n}\n#p12battle .ring-core {\n  position: relative;\n  z-index: 2;\n  width: 52px;\n  height: 52px;\n  border-radius: 50%;\n  background: radial-gradient(circle at 32% 28%, #fffbeb, #f2d594 55%, #c98a2e 100%);\n  border: 2.5px solid #ffffff;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  color: #071329;\n  font-weight: 900;\n  box-shadow: 0 0 22px rgba(242, 213, 148, 0.82);\n}\n#p12battle .ring-core b { font-size: 12px; line-height: 1.05; }\n#p12battle .ring-core small { font-size: 8.5px; font-family: var(--mono); }\n#p12battle .perfect-pop {\n  position: absolute;\n  right: -6px;\n  top: -6px;\n  z-index: 5;\n  background: var(--gold-bright);\n  color: #071329;\n  font: 900 10px/1.1 var(--mono);\n  padding: 2px 6px;\n  border-radius: 4px;\n  transform: rotate(8deg);\n  opacity: 0;\n  transition: opacity 0.12s;\n  white-space: nowrap;\n}\n#p12battle .perfect-pop.on { opacity: 1; }\n\n/* ==========================================================================\n   8. S4-B 赛后定格结算海报（左冰瓷晴空 × 右深海星蓝分栏）\n   ========================================================================== */\n#p12battle .v7-victory-poster {\n  position: relative;\n  width: 100%;\n  height: 100%;\n  background: #0b1a36;\n  color: var(--navy);\n  overflow: hidden;\n  display: grid;\n  grid-template-columns: 1.15fr 0.85fr;\n}\n#p12battle .v7-vp-bg {\n  position: absolute;\n  right: 0;\n  top: 0;\n  width: 55%;\n  height: 100%;\n  object-fit: cover;\n  opacity: 0.28;\n  filter: saturate(1.1);\n  pointer-events: none;\n  z-index: 0;\n}\n#p12battle .v7-vp-slash {\n  position: absolute;\n  inset: 0;\n  z-index: 1;\n  pointer-events: none;\n  background: linear-gradient(112deg, rgba(244, 249, 255, 0.98) 0%, rgba(235, 245, 255, 0.96) 54%, rgba(242, 213, 148, 0.9) 54.1%, rgba(242, 213, 148, 0.9) 54.5%, rgba(11, 26, 54, 0.92) 54.6%, rgba(9, 22, 46, 0.96) 100%);\n}\n#p12battle .v7-vp-watermark {\n  position: absolute;\n  left: -6px;\n  top: 20px;\n  z-index: 2;\n  font: 900 clamp(68px, 9.5cqw, 124px)/0.85 var(--mono);\n  color: rgba(23, 105, 194, 0.07);\n  pointer-events: none;\n  user-select: none;\n  white-space: nowrap;\n}\n#p12battle .v7-vp-left {\n  position: relative;\n  z-index: 5;\n  padding: clamp(22px, 4cqh, 40px) clamp(22px, 3cqw, 40px);\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  gap: clamp(12px, 2cqh, 18px);\n  overflow-y: auto;\n  min-height: 0;\n}\n#p12battle .v7-vp-kicker {\n  display: inline-flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n  font: 900 11.5px/1 var(--mono);\n  letter-spacing: 0.1em;\n  color: var(--sky);\n}\n#p12battle .v7-vp-kicker span {\n  background: var(--navy);\n  color: var(--gold-bright);\n  padding: 4px 10px;\n  clip-path: polygon(6px 0, 100% 0, calc(100% - 6px) 100%, 0 100%);\n}\n#p12battle .win {\n  display: flex;\n  align-items: baseline;\n  flex-wrap: wrap;\n  gap: 14px;\n  margin-top: 6px;\n}\n#p12battle .win .ttl {\n  font-size: clamp(40px, 5.4cqw, 64px);\n  font-weight: 900;\n  line-height: 1;\n  color: var(--navy);\n}\n#p12battle .v7-vp-rounds {\n  border-left: 3px solid var(--gold);\n  padding-left: 12px;\n}\n#p12battle .v7-vp-rounds b {\n  display: block;\n  font: 900 clamp(16px, 1.9cqw, 20px)/1.1 var(--mono);\n  color: var(--sky);\n}\n#p12battle .v7-vp-rounds small {\n  font-size: 12px;\n  font-weight: 700;\n  color: var(--ink2);\n}\n#p12battle .v7-highlight-strip {\n  background: var(--navy);\n  color: #f4f9ff;\n  border-left: 4px solid var(--gold-bright);\n  padding: 12px 16px;\n  clip-path: polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%);\n  box-shadow: 0 10px 24px rgba(13, 32, 66, 0.16);\n}\n#p12battle .v7-highlight-strip small {\n  display: block;\n  font: 900 10px/1 var(--mono);\n  letter-spacing: 0.14em;\n  color: var(--gold-bright);\n  margin-bottom: 4px;\n}\n#p12battle .v7-highlight-strip b {\n  font-size: clamp(13px, 1.25cqw, 14.5px);\n  font-weight: 700;\n  line-height: 1.45;\n  display: block;\n}\n#p12battle .v7-armor-hud,\n#p12battle .settle.v7-levelup-rig {\n  background: #ffffff;\n  border: 1.5px solid rgba(13, 32, 66, 0.14);\n  border-radius: 12px;\n  padding: 12px 16px;\n  box-shadow: 0 10px 24px rgba(13, 32, 66, 0.08);\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n#p12battle .v7-armor-top {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n#p12battle .v7-armor-top strong {\n  font-size: clamp(15px, 1.6cqw, 18px);\n  font-weight: 900;\n  color: var(--navy);\n}\n#p12battle .v7-chip-sync {\n  margin-left: auto;\n  background: rgba(23, 105, 194, 0.1);\n  border: 1px solid rgba(23, 105, 194, 0.35);\n  border-radius: 999px;\n  color: var(--sky);\n  padding: 2px 9px;\n  font: 800 11px/1.2 var(--sans);\n}\n#p12battle .v7-seg-bar {\n  display: grid;\n  grid-template-columns: repeat(12, 1fr);\n  gap: 4px;\n  height: 11px;\n}\n#p12battle .v7-seg-bar i {\n  display: block;\n  transform: skewX(-18deg);\n  background: #e2ecf9;\n  border-radius: 1px;\n}\n#p12battle .v7-seg-bar i.on { background: linear-gradient(180deg, #38bdf8, #0284c7); }\n#p12battle .v7-seg-bar i.lost { background: #ffe4e6; }\n\n#p12battle .v7-settle-kicker {\n  display: flex;\n  justify-content: space-between;\n  font: 900 10.5px/1 var(--mono);\n  color: var(--ink2);\n  letter-spacing: 0.08em;\n}\n#p12battle .v7-rig-main {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n#p12battle .v7-lv-jump {\n  display: flex;\n  align-items: baseline;\n  gap: 7px;\n  padding-right: 14px;\n  border-right: 1.5px dashed rgba(13, 32, 66, 0.16);\n}\n#p12battle .v7-lv-upbadge {\n  background: var(--gold-bright);\n  color: #071329;\n  font: 900 10px/1 var(--mono);\n  padding: 3px 6px;\n  border-radius: 4px;\n}\n#p12battle .v7-lv-jump b {\n  font: 900 clamp(24px, 3cqw, 34px)/0.95 var(--mono);\n  color: var(--navy);\n}\n#p12battle .v7-gauges { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; }\n#p12battle .v7-ring-gauge { display: flex; align-items: center; gap: 8px; }\n#p12battle .v7-ring-gauge svg { width: 44px; height: 44px; transform: rotate(-90deg); flex: none; }\n#p12battle .v7-ring-meta b { display: block; font: 900 13.5px/1.1 var(--mono); color: var(--navy); }\n#p12battle .v7-ring-meta span { font-size: 10.5px; font-weight: 700; color: var(--ink2); }\n#p12battle .v7-sub-settle { display: flex; flex-wrap: wrap; gap: 6px; padding-top: 6px; border-top: 1px dashed rgba(13, 32, 66, 0.14); }\n#p12battle .v7-sub-pill { background: #f1f6fd; border: 1px solid #d5e4f7; border-radius: 6px; padding: 3px 8px; font: 700 11px/1.3 var(--sans); color: var(--navy); }\n\n#p12battle .v7-vp-right {\n  position: relative;\n  z-index: 5;\n  padding: clamp(44px, 5.5cqh, 54px) clamp(18px, 2.5cqw, 28px) clamp(18px, 2.8cqh, 26px);\n  display: flex;\n  flex-direction: column;\n  justify-content: space-between;\n  align-items: center;\n  color: #f4f9ff;\n  min-height: 0;\n}\n#p12battle .v7-foe-defeated {\n  align-self: flex-end;\n  position: relative;\n  width: clamp(132px, 15cqw, 162px);\n  padding: 8px;\n  border-radius: 12px;\n  background: rgba(255, 255, 255, 0.12);\n  border: 1px solid rgba(255, 255, 255, 0.28);\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n}\n#p12battle .v7-foe-defeated .beast {\n  width: 88px;\n  height: 88px;\n  filter: grayscale(0.75) opacity(0.75);\n}\n#p12battle .v7-ko-stamp {\n  position: absolute;\n  top: 38%;\n  transform: rotate(-12deg);\n  background: var(--hot);\n  border: 1.5px solid #ffffff;\n  color: #ffffff;\n  font: 900 11px/1 var(--mono);\n  letter-spacing: 0.1em;\n  padding: 3px 9px;\n}\n#p12battle .v7-foe-cap {\n  margin-top: 4px;\n  font: 700 11px/1.2 var(--sans);\n  color: #cbd5e1;\n}\n#p12battle .v7-mvp-stage {\n  position: relative;\n  width: clamp(200px, 28cqw, 330px);\n  flex: 1 1 auto;\n  min-height: 130px;\n  display: flex;\n  align-items: flex-end;\n  justify-content: center;\n}\n#p12battle .v7-mvp-disc {\n  position: absolute;\n  bottom: 6px;\n  width: clamp(190px, 26cqw, 290px);\n  height: clamp(48px, 7.6cqh, 76px);\n  border-radius: 50%;\n  border: 2px solid var(--cyan-ice);\n  background: radial-gradient(ellipse at 50% 50%, rgba(125, 234, 255, 0.45) 0%, rgba(56, 189, 248, 0.15) 60%, transparent 75%);\n  box-shadow: 0 0 28px rgba(56, 189, 248, 0.45);\n}\n#p12battle .v7-mvp-stage .beast {\n  position: relative;\n  z-index: 2;\n  width: clamp(160px, 22cqw, 260px);\n  height: clamp(160px, 34cqh, 270px);\n  filter: drop-shadow(0 0 22px rgba(56, 189, 248, 0.55));\n}\n#p12battle .sendcap {\n  width: 100%;\n  min-height: 46px;\n  padding: 0 18px;\n  border-radius: 10px;\n  background: var(--cta-grad);\n  border: 1.5px solid var(--gold-bright);\n  color: #ffffff;\n  font: 900 14px/1.2 var(--sans);\n  cursor: pointer;\n  box-shadow: 0 0 24px rgba(56, 189, 248, 0.38);\n  transition: transform 0.14s;\n}\n#p12battle .sendcap:hover { transform: translateY(-2px); }\n#p12battle .report-action-mobile { display: none; }\n\n@media (prefers-reduced-motion: reduce) {\n  #p12battle *, #p12battle *::before, #p12battle *::after {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n\n/* ==========================================================================\n   9. 窄屏 / 手机竖屏自适应（<= 760px 自动切竖向对战流，一屏装下零溢出）\n   ========================================================================== */\n@media (max-width: 760px) {\n  #p12battle { padding: 0; }\n  #p12battle .b-stage {\n    border: 0;\n    border-radius: 0;\n    max-width: none;\n    max-height: none;\n  }\n  #p12battle .scene.b-fight.on {\n    display: flex;\n    flex-direction: column;\n    overflow-y: auto;\n    padding: 6px 9px 8px;\n    gap: 5px;\n  }\n  #p12battle .v7-bs-topbar { padding-right: 58px; gap: 4px; }\n  #p12battle .battle-log { padding: 5px 9px; font-size: 11px; line-height: 1.4; max-height: 44px; }\n  #p12battle .v7-arena-grid {\n    display: flex;\n    flex-direction: column;\n    gap: 4px;\n    flex: 0 0 auto;\n  }\n  #p12battle .v7-col-left,\n  #p12battle .v7-col-right { display: contents; }\n  #p12battle .v7-hud-foe { order: 1; width: 100%; gap: 4px; }\n  #p12battle .pn.foe.v7-pos-foe {\n    order: 2;\n    align-self: flex-end;\n    align-items: flex-end;\n    margin-right: 4px;\n    min-height: 104px;\n    width: 68%;\n    padding-bottom: 2px;\n  }\n  #p12battle .pn.foe.v7-pos-foe .v7-disc,\n  #p12battle .pn.foe.v7-pos-foe .v7-disc.disc-duo {\n    width: 196px;\n    height: 44px;\n    bottom: 0;\n  }\n  #p12battle .pn.me.v7-pos-me {\n    order: 3;\n    align-self: flex-start;\n    margin-left: 4px;\n    margin-top: -12px;\n    min-height: 114px;\n    width: 72%;\n    padding-bottom: 2px;\n  }\n  #p12battle .pn.me.v7-pos-me .v7-disc,\n  #p12battle .pn.me.v7-pos-me .v7-disc.disc-duo {\n    width: 216px;\n    height: 48px;\n    bottom: 0;\n  }\n  #p12battle .pn.foe .beast,\n  #p12battle .pn.foe .stage-pair[data-stage-scale=\"lg\"] .beast { width: 128px; height: 118px; }\n  #p12battle .pn.foe .stage-pair[data-stage-scale=\"md\"] .beast { width: 108px; height: 100px; }\n  #p12battle .pn.foe .stage-pair[data-stage-scale=\"sm\"] .beast { width: 88px; height: 82px; }\n  #p12battle .pn.foe .tamer-full-spr { height: 76px; max-width: 56px; margin-right: -10px; }\n  #p12battle .pn.me .beast,\n  #p12battle .pn.me .stage-pair[data-stage-scale=\"lg\"] .beast { width: 142px; height: 130px; }\n  #p12battle .pn.me .stage-pair[data-stage-scale=\"md\"] .beast { width: 120px; height: 110px; }\n  #p12battle .pn.me .stage-pair[data-stage-scale=\"sm\"] .beast { width: 96px; height: 90px; }\n  #p12battle .pn.me .tamer-full-spr { height: 84px; max-width: 62px; margin-right: -12px; }\n  #p12battle .pn .stage-pair { margin-bottom: 8px; }\n  #p12battle .v7-bs-rightstack { order: 4; width: 100%; margin: 0; gap: 5px; }\n  #p12battle .mvb { min-height: 42px; padding: 5px 9px; }\n  #p12battle .v7-bottom-bar { flex-direction: column; align-items: stretch; gap: 4px; }\n  #p12battle .bottom-grit-bar { flex: none; padding: 3px 10px; }\n  #p12battle .side {\n    display: grid;\n    grid-template-columns: repeat(5, minmax(0, 1fr));\n    gap: 4px;\n  }\n  #p12battle .side > div,\n  #p12battle .side > button { min-height: 32px; padding: 2px 4px; font-size: 11px; }\n  #p12battle .qte-bottom-rig { grid-template-columns: 1fr auto; padding: 10px 12px; }\n  #p12battle .qte-timer-box {\n    grid-column: 1 / -1;\n    border-right: 0;\n    border-bottom: 1px dashed rgba(242, 213, 148, 0.35);\n    padding: 0 0 6px;\n    display: flex;\n    align-items: baseline;\n    justify-content: space-between;\n    gap: 8px;\n  }\n  #p12battle .qte-decay-note { display: none; }\n  #p12battle .v7-victory-poster { display: flex; flex-direction: column; overflow-y: auto; }\n  #p12battle .v7-vp-slash {\n    background: linear-gradient(180deg, rgba(244, 249, 255, 0.97) 0%, rgba(235, 245, 255, 0.95) 60%, rgba(11, 26, 54, 0.94) 60.3%, rgba(9, 22, 46, 0.98) 100%);\n  }\n  #p12battle .v7-vp-bg { width: 100%; opacity: 0.2; }\n  #p12battle .v7-vp-left { padding: 16px 14px 10px; overflow: visible; }\n  #p12battle .v7-vp-right { padding: 10px 14px 18px; align-items: stretch; gap: 12px; }\n  #p12battle .v7-foe-defeated { display: none; }\n  #p12battle .v7-mvp-stage { min-height: 150px; align-self: center; }\n  #p12battle .report-action-desktop { display: none; }\n  #p12battle .report-action-mobile { display: inline; }\n}\n";
;
// 对战块的读与写：从 AI 回复里取 [对战建立]{json}[/对战建立]，把战报包成 [对战结算]。
// 只做解析和规整，不结算、不碰 DOM。
(function (root) {
  'use strict';
  var OPEN = '[对战建立]', CLOSE = '[/对战建立]';
  var ROPEN = '[对战结算]', RCLOSE = '[/对战结算]';

  var grab = function (text, open, close) {
    var s = String(text == null ? '' : text);
    // 宿主保存的分析块可提及协议标签；只在分析以外定位，偏移和原文字节保持不变。
    var visible = s.replace(/<(cot|think)\b[^>]*>[\s\S]*?(?:<\/\1\s*>|$)/gi, function (part) { return part.replace(/[^\r\n]/g, ' '); });
    var i = visible.indexOf(open);
    if (i < 0) return null;
    var j = visible.indexOf(close, i + open.length);
    var body = j < 0 ? s.slice(i + open.length) : s.slice(i + open.length, j);
    return { body: body.trim(), start: i, end: j < 0 ? s.length : j + close.length, closed: j >= 0 };
  };

  // 有的模型会把 json 包在 ```json … ``` 里，或者前后带说明文字
  var jsonOf = function (body) {
    var t = String(body || '').trim();
    var f = t.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (f) t = f[1].trim();
    var a = t.indexOf('{'), b = t.lastIndexOf('}');
    if (a < 0 || b <= a) return null;
    try { return JSON.parse(t.slice(a, b + 1)); } catch (e) { return null; }
  };

  // 建局块的规整：缺的补默认值，属性去掉「属性」二字，招式补属性/档
  var normBuild = function (o, engine) {
    if (!o || typeof o !== 'object') return null;
    var E = engine || (root.P12BattleEngine);
    var pick = function () { for (var i = 0; i < arguments.length; i++) { var v = arguments[i]; if (v != null && v !== '') return v; } return null; };
    var arr = function (x) { return Array.isArray(x) ? x : (x == null ? [] : [x]); };
    var field = o['场地'] || {};
    var foes = arr(o['对方']).filter(Boolean).map(function (f) {
      return {
        '驯兽师': String(f['驯兽师'] || '对手'),
        '昵称': String(f['昵称'] || ''),
        '物种': String(f['物种'] || ''),
        '阶段': String(f['阶段'] || '成长期'),
        'Lv': f['Lv'] == null ? null : +f['Lv'],
        '经验': f['经验'] == null ? 0 : +f['经验'],
        '成长': f['成长'] == null ? 0 : +f['成长'],
        '羁绊': f['羁绊'] == null ? null : +f['羁绊'],
        '疲劳': f['疲劳'] == null ? 0 : +f['疲劳'],
        '伤势': String(f['伤势'] || '无'), '暴走': f['暴走'] === true,
        '属性': arr(f['属性']).map(function (t) { return String(t).replace(/属性$/, ''); }),
        '体力': f['体力'] == null ? 100 : +f['体力'],
        '招式': arr(f['招式']).map(function (m) { return E ? E.normMove(m) : m; }),
        '打法': pick(f['打法'], '稳守')
      };
    });
    return {
      '名称': String(pick(o['名称'], '对战')),
      '场合': pick(o['场合'], '切磋'),
      '性质': pick(o['性质'], '比试'),
      '野生': o['野生'] === true,
      '场地': {
        '名': String(pick(field['名'], '空地')),
        '地形': E && E.terrainOf ? E.terrainOf(field) : String(field['地形'] || ''),
        '标签': arr(field['标签']).map(function (t) { return String(t).replace(/属性$/, ''); }),
        '可借': arr(field['可借']).map(function (x) { return String(x); }),
        '变化': arr(field['变化']).filter(Boolean).map(function (c) {
          return { '回合': +c['回合'] || 1, '事件': String(c['事件'] || '变化'), '效果': String(c['效果'] || '') };
        })
      },
      '对方': foes.length ? foes : [{ '驯兽师': '对手', '物种': '野生异兽', '阶段': '成长期', '属性': [], '体力': 100, '招式': ['冲撞'], '打法': '稳守' }],
      '规则': Object.assign({ '换兽': true, '道具': true, '对方只数': 1 }, o['规则'] || {})
    };
  };

  // 从一条消息里找建局块；返回 {spec, raw, id, closed} 或 null
  var parseBuild = function (text, engine) {
    var g = grab(text, OPEN, CLOSE);
    if (!g) return null;
    var j = jsonOf(g.body);
    if (!j) return null;
    var spec = normBuild(j, engine);
    if (!spec) return null;
    return { spec: spec, raw: g.body, id: null, closed: g.closed };
  };

  var parseReport = function (text) {
    var g = grab(text, ROPEN, RCLOSE);
    if (!g) return null;
    return jsonOf(g.body);
  };

  var toReport = function (obj) { return ROPEN + JSON.stringify(obj) + RCLOSE; };

  // 对局身份：同一条回复里的块只算一次；同时拼入内容短哈希，防止同消息 ID 重Roll 后继续沿用旧战局
  var keyOf = function (msgLike) {
    if (!msgLike) return null;
    var c = String(msgLike.content || '');
    var g = grab(c, OPEN, CLOSE);
    var src = g ? g.body : c;
    var h = 5381;
    for (var i = 0; i < src.length; i++) h = ((h << 5) + h + src.charCodeAt(i)) | 0;
    var sig = ((h >>> 0).toString(36)) + ':' + src.length;
    if (msgLike.id) return 'm:' + msgLike.id + ':' + sig;
    return 'h:' + sig;
  };

  root.P12BattleParse = {
    OPEN: OPEN, CLOSE: CLOSE, ROPEN: ROPEN, RCLOSE: RCLOSE,
    grab: grab, jsonOf: jsonOf, normBuild: normBuild,
    parseBuild: parseBuild, parseReport: parseReport, toReport: toReport, keyOf: keyOf
  };
  if (typeof module === 'object' && module.exports) module.exports = root.P12BattleParse;
})(typeof window !== 'undefined' ? window : globalThis);

;
// 对战引擎（纯函数，不碰 DOM、不读 localStorage）。规则见 review/美化/对战设计稿-v1.md。
// 用法：window.P12BattleEngine = 这套；测试用 node 直接读文件跑。
(function (root) {
  'use strict';

  var PHASE = { '幼年期': 0.6, '成长期': 1.0, '成熟期': 1.5, '完全体': 2.2, '究极体': 3.2 };
  var POWER = { '轻': 7, '中': 12, '重': 18, '绝': 26, '状态': 0, '防守': 0 };
  var COST = { '轻': 5, '中': 9, '重': 14, '绝': 22, '状态': 5, '防守': 6 };
  var MOVES = ['轻', '中', '重', '绝', '状态', '防守'];

  var clamp = function (v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); };
  var int = function (v) { return Math.round(v); };

  // 通用地形 v1（总监2026-11-14）；效果只作用招式属性，不改变体力消耗/命中事件。
  var TERRAIN = {
    arena: { id: 'arena', name: '室内道馆', boost: [], weaken: [] },
    street: { id: 'street', name: '城市街道', boost: ['钢', '机械'], weaken: [] },
    grass: { id: 'grass', name: '草地原野', boost: ['草', '地面'], weaken: [] },
    forest: { id: 'forest', name: '森林', boost: ['草', '虫'], weaken: ['飞行'] },
    lake: { id: 'lake', name: '湖岸河边', boost: ['水', '电'], weaken: ['火'] },
    beach: { id: 'beach', name: '海边沙滩', boost: ['水', '地面'], weaken: ['火'] },
    snow: { id: 'snow', name: '雪原', boost: ['冰'], weaken: ['草', '火'] },
    rock: { id: 'rock', name: '山岩峡谷', boost: ['岩石', '地面'], weaken: [] },
    desert: { id: 'desert', name: '沙漠戈壁', boost: ['地面', '火'], weaken: ['水', '冰'] },
    volcano: { id: 'volcano', name: '火山高温地', boost: ['火'], weaken: ['冰', '草'] },
    night: { id: 'night', name: '夜晚空地', boost: ['恶', '幽灵'], weaken: ['妖精'] },
    underground: { id: 'underground', name: '地下擂台', boost: ['噬血', '格斗'], weaken: [] },
    ruins: { id: 'ruins', name: '废墟工地', boost: ['钢', '机械', '岩石'], weaken: [] },
    sky: { id: 'sky', name: '屋顶高处', boost: ['飞行', '电'], weaken: ['地面'] }
  };
  Object.keys(TERRAIN).forEach(function (id) {
    Object.freeze(TERRAIN[id].boost); Object.freeze(TERRAIN[id].weaken); Object.freeze(TERRAIN[id]);
  });
  Object.freeze(TERRAIN);
  var terrainOf = function (field) {
    var f = field && typeof field === 'object' ? field : {};
    var id = typeof field === 'string' ? field.trim() : String(f.terrain || f['地形'] || '').trim();
    if (Object.prototype.hasOwnProperty.call(TERRAIN, id)) return id;
    var tags = f.types || f['标签'] || f['属性'] || [];
    if (!Array.isArray(tags)) tags = [tags];
    var infer = { '水': 'lake', '草': 'grass', '地面': 'rock', '岩石': 'rock', '冰': 'snow', '火': 'volcano', '夜': 'night', '暗': 'night', '地下': 'underground' };
    // 多标签冲突沿输入顺序选第一个能推断的标签；不凭地点专名另加规则。
    for (var i = 0; i < tags.length; i++) {
      var t = String(tags[i]).trim().replace(/属性$/, '');
      if (Object.prototype.hasOwnProperty.call(infer, t)) return infer[t];
    }
    return 'arena';
  };
  var terrainFactor = function (field, moveType) {
    var t = TERRAIN[terrainOf(field)], type = String(moveType || '').trim().replace(/属性$/, '');
    return t.boost.indexOf(type) >= 0 ? 1.2 : t.weaken.indexOf(type) >= 0 ? 0.8 : 1;
  };
  var terrainLabel = function (field) {
    var t = TERRAIN[terrainOf(field)], effects = [];
    if (t.boost.length) effects.push(t.boost.join('、') + ' +20%');
    if (t.weaken.length) effects.push(t.weaken.join('、') + ' −20%');
    return t.name + '｜' + (effects.join('　') || '标准场地 · 无属性增减');
  };

  // BEGIN GENERATED MOVE INDEX (tools/build-battle-moves.mjs)
  var MOVE_INDEX = Object.freeze({
    "甩尾": {"type":"一般","tier":"轻"},
    "前扑": {"type":"一般","tier":"轻"},
    "亮爪": {"type":"一般","tier":"轻"},
    "咬扯": {"type":"一般","tier":"轻"},
    "乱抓": {"type":"一般","tier":"轻"},
    "蛮力撞": {"type":"一般","tier":"中"},
    "死咬不放": {"type":"一般","tier":"中"},
    "重跺": {"type":"一般","tier":"中"},
    "头槌猛击": {"type":"一般","tier":"中"},
    "回旋扫退": {"type":"一般","tier":"中"},
    "锁喉缠绞": {"type":"一般","tier":"中"},
    "劈面掌": {"type":"一般","tier":"中"},
    "侧撞摔": {"type":"一般","tier":"中"},
    "破空裂爪": {"type":"一般","tier":"中"},
    "连环蹬击": {"type":"一般","tier":"中"},
    "破阵硬冲": {"type":"一般","tier":"重"},
    "暴怒狂踏": {"type":"一般","tier":"重"},
    "裂骨狂撕": {"type":"一般","tier":"重"},
    "舍身巨槌": {"type":"一般","tier":"重"},
    "天崩贯地": {"type":"一般","tier":"重"},
    "佯死闭气": {"type":"一般","tier":"状态"},
    "长嚎": {"type":"一般","tier":"状态"},
    "疾跃": {"type":"一般","tier":"状态"},
    "护卫挡身": {"type":"一般","tier":"状态"},
    "闭目打盹": {"type":"一般","tier":"状态"},
    "舍身决绝击": {"type":"一般","tier":"绝"},
    "火星子": {"type":"火","tier":"轻"},
    "吐火苗": {"type":"火","tier":"轻"},
    "热风拂": {"type":"火","tier":"轻"},
    "灼爪": {"type":"火","tier":"轻"},
    "火星迸溅": {"type":"火","tier":"轻"},
    "火舌": {"type":"火","tier":"中"},
    "烈炎弹": {"type":"火","tier":"中"},
    "焦土踏": {"type":"火","tier":"中"},
    "焰流冲": {"type":"火","tier":"中"},
    "灼齿撕咬": {"type":"火","tier":"中"},
    "连吐火球": {"type":"火","tier":"中"},
    "炽热横扫": {"type":"火","tier":"中"},
    "沸腾热气": {"type":"火","tier":"中"},
    "熔火飞溅": {"type":"火","tier":"中"},
    "怒焰重击": {"type":"火","tier":"中"},
    "烈焰燎原": {"type":"火","tier":"重"},
    "爆裂燃击": {"type":"火","tier":"重"},
    "熔岩踏碎": {"type":"火","tier":"重"},
    "火翼回旋斩": {"type":"火","tier":"重"},
    "炼狱狂炎": {"type":"火","tier":"重"},
    "遮日黑烟": {"type":"火","tier":"状态"},
    "热炉升温": {"type":"火","tier":"状态"},
    "火环护周": {"type":"火","tier":"状态"},
    "蓄火待发": {"type":"火","tier":"状态"},
    "炽热场地": {"type":"火","tier":"状态"},
    "焚天烈烬": {"type":"火","tier":"绝"},
    "水碎弹": {"type":"水","tier":"轻"},
    "水沫黏足": {"type":"水","tier":"轻"},
    "泼水扰眼": {"type":"水","tier":"轻"},
    "湿滑抓": {"type":"水","tier":"轻"},
    "清泉拂面": {"type":"水","tier":"轻"},
    "奔涌激流": {"type":"水","tier":"中"},
    "涡流裹足": {"type":"水","tier":"中"},
    "高压水斩": {"type":"水","tier":"中"},
    "冰冷暗潮": {"type":"水","tier":"中"},
    "连环浪打": {"type":"水","tier":"中"},
    "覆面水牢": {"type":"水","tier":"中"},
    "破浪冲撞": {"type":"水","tier":"中"},
    "水鞭抽打": {"type":"水","tier":"中"},
    "喷水破障": {"type":"水","tier":"中"},
    "回旋潮打": {"type":"水","tier":"中"},
    "惊涛骇浪": {"type":"水","tier":"重"},
    "潮汐连打": {"type":"水","tier":"重"},
    "深渊重涡": {"type":"水","tier":"重"},
    "断流巨刃": {"type":"水","tier":"重"},
    "洪流狂涌": {"type":"水","tier":"重"},
    "水幕遮身": {"type":"水","tier":"状态"},
    "唤雨落空": {"type":"水","tier":"状态"},
    "深潜匿迹": {"type":"水","tier":"状态"},
    "清流洗涤": {"type":"水","tier":"状态"},
    "水雾漫天": {"type":"水","tier":"状态"},
    "翻江倒海啸": {"type":"水","tier":"绝"},
    "飞旋硬叶": {"type":"草","tier":"轻"},
    "寄生草籽": {"type":"草","tier":"轻"},
    "刺藤拂": {"type":"草","tier":"轻"},
    "落花迷乱": {"type":"草","tier":"轻"},
    "硬根挑击": {"type":"草","tier":"轻"},
    "青藤长鞭": {"type":"草","tier":"中"},
    "木桩冲角": {"type":"草","tier":"中"},
    "散乱麻痹粉": {"type":"草","tier":"中"},
    "昏沉孢子云": {"type":"草","tier":"中"},
    "飞叶旋刃": {"type":"草","tier":"中"},
    "破土根穿": {"type":"草","tier":"中"},
    "坚藤绞身": {"type":"草","tier":"中"},
    "吸元蔓藤": {"type":"草","tier":"中"},
    "坚木重锤": {"type":"草","tier":"中"},
    "落英旋风": {"type":"草","tier":"中"},
    "万森狂怒": {"type":"草","tier":"重"},
    "巨藤崩挞": {"type":"草","tier":"重"},
    "枯萎剥离": {"type":"草","tier":"重"},
    "重桩震山": {"type":"草","tier":"重"},
    "狂野荆棘海": {"type":"草","tier":"重"},
    "根须深扎": {"type":"草","tier":"状态"},
    "盘根缠缚": {"type":"草","tier":"状态"},
    "荆棘护身甲": {"type":"草","tier":"状态"},
    "借日舒华": {"type":"草","tier":"状态"},
    "清香抚郁": {"type":"草","tier":"状态"},
    "万木繁生破": {"type":"草","tier":"绝"},
    "碎电打": {"type":"电","tier":"轻"},
    "电花窜跃": {"type":"电","tier":"轻"},
    "带电轻触": {"type":"电","tier":"轻"},
    "刺芒闪": {"type":"电","tier":"轻"},
    "噼啪尾抽": {"type":"电","tier":"轻"},
    "怒电弧": {"type":"电","tier":"中"},
    "奔雷急袭": {"type":"电","tier":"中"},
    "狂乱放电": {"type":"电","tier":"中"},
    "雷鸣爪击": {"type":"电","tier":"中"},
    "电殛撕咬": {"type":"电","tier":"中"},
    "轰雷掌": {"type":"电","tier":"中"},
    "跳跃雷光": {"type":"电","tier":"中"},
    "磁暴冲击": {"type":"电","tier":"中"},
    "雷矢破空": {"type":"电","tier":"中"},
    "疾电连踏": {"type":"电","tier":"中"},
    "万钧落顶": {"type":"电","tier":"重"},
    "暴走超载": {"type":"电","tier":"重"},
    "千雷贯顶": {"type":"电","tier":"重"},
    "雷铠巨冲": {"type":"电","tier":"重"},
    "地脉磁裂": {"type":"电","tier":"重"},
    "蓄势充能": {"type":"电","tier":"状态"},
    "磁场枷锁": {"type":"电","tier":"状态"},
    "震颤麻痹波": {"type":"电","tier":"状态"},
    "唤聚雷云": {"type":"电","tier":"状态"},
    "静电覆身": {"type":"电","tier":"状态"},
    "九天苍雷劫": {"type":"电","tier":"绝"},
    "碎冰屑": {"type":"冰","tier":"轻"},
    "霜寒触": {"type":"冰","tier":"轻"},
    "吐冰棱": {"type":"冰","tier":"轻"},
    "滑冰疾步": {"type":"冰","tier":"轻"},
    "飞霜拂面": {"type":"冰","tier":"轻"},
    "凌空冰锥": {"type":"冰","tier":"中"},
    "刺骨寒气": {"type":"冰","tier":"中"},
    "极霜噬咬": {"type":"冰","tier":"中"},
    "裂冰扫": {"type":"冰","tier":"中"},
    "寒冰突刺": {"type":"冰","tier":"中"},
    "冰环爆裂": {"type":"冰","tier":"中"},
    "极地冰旋": {"type":"冰","tier":"中"},
    "急冻冷风": {"type":"冰","tier":"中"},
    "坚冰重拳": {"type":"冰","tier":"中"},
    "冰雾遮身": {"type":"冰","tier":"中"},
    "狂暴风雪": {"type":"冰","tier":"重"},
    "绝壁雪崩": {"type":"冰","tier":"重"},
    "玄冰重封": {"type":"冰","tier":"重"},
    "巨型冰岩坠": {"type":"冰","tier":"重"},
    "霜牙怒断": {"type":"冰","tier":"重"},
    "凝水成镜": {"type":"冰","tier":"状态"},
    "霜铠覆体": {"type":"冰","tier":"状态"},
    "极寒领域": {"type":"冰","tier":"状态"},
    "滑步冰面": {"type":"冰","tier":"状态"},
    "休眠冰封": {"type":"冰","tier":"状态"},
    "九幽极寒界": {"type":"冰","tier":"绝"},
    "短刺拳": {"type":"格斗","tier":"轻"},
    "低扫腿": {"type":"格斗","tier":"轻"},
    "推掌打": {"type":"格斗","tier":"轻"},
    "截击肘": {"type":"格斗","tier":"轻"},
    "垫步踹": {"type":"格斗","tier":"轻"},
    "借力过肩摔": {"type":"格斗","tier":"中"},
    "连环重踢": {"type":"格斗","tier":"中"},
    "锁喉抱摔": {"type":"格斗","tier":"中"},
    "破防重掌": {"type":"格斗","tier":"中"},
    "引力借势还": {"type":"格斗","tier":"中"},
    "贴身短打": {"type":"格斗","tier":"中"},
    "缠臂反关节": {"type":"格斗","tier":"中"},
    "飞膝迎面击": {"type":"格斗","tier":"中"},
    "沉腰马步冲": {"type":"格斗","tier":"中"},
    "跃空砸肘": {"type":"格斗","tier":"中"},
    "崩山裂石拳": {"type":"格斗","tier":"重"},
    "升龙贯天击": {"type":"格斗","tier":"重"},
    "破甲通背劲": {"type":"格斗","tier":"重"},
    "断角狂摔": {"type":"格斗","tier":"重"},
    "暴风连击踢": {"type":"格斗","tier":"重"},
    "沉稳架势": {"type":"格斗","tier":"状态"},
    "凝神聚气": {"type":"格斗","tier":"状态"},
    "战意爆鸣": {"type":"格斗","tier":"状态"},
    "不动如山": {"type":"格斗","tier":"状态"},
    "以静制动": {"type":"格斗","tier":"状态"},
    "千峰百裂破": {"type":"格斗","tier":"绝"},
    "毒针雨": {"type":"毒","tier":"轻"},
    "腥沫吐": {"type":"毒","tier":"轻"},
    "淬毒尾扫": {"type":"毒","tier":"轻"},
    "紫腺斑": {"type":"毒","tier":"轻"},
    "腐血爪": {"type":"毒","tier":"轻"},
    "浓浊雾": {"type":"毒","tier":"中"},
    "溶甲酸液": {"type":"毒","tier":"中"},
    "蚀骨深噬": {"type":"毒","tier":"中"},
    "污沼伏": {"type":"毒","tier":"中"},
    "秽风扑": {"type":"毒","tier":"中"},
    "化肉利爪": {"type":"毒","tier":"中"},
    "暗绿苔斑": {"type":"毒","tier":"中"},
    "毒腺喷弹": {"type":"毒","tier":"中"},
    "腐质藤绊": {"type":"毒","tier":"中"},
    "刺骨毒针": {"type":"毒","tier":"中"},
    "万毒蚀骨": {"type":"毒","tier":"重"},
    "积毒反噬": {"type":"毒","tier":"重"},
    "毒浪狂涌": {"type":"毒","tier":"重"},
    "黑沼沉沦": {"type":"毒","tier":"重"},
    "腐心重凿": {"type":"毒","tier":"重"},
    "毒沼阵": {"type":"毒","tier":"状态"},
    "枯萎烟": {"type":"毒","tier":"状态"},
    "麻痹剧汁": {"type":"毒","tier":"状态"},
    "毒棘护体": {"type":"毒","tier":"状态"},
    "潜息匿迹": {"type":"毒","tier":"状态"},
    "万毒归元": {"type":"毒","tier":"绝"},
    "掷碎泥": {"type":"地面","tier":"轻"},
    "泥泞溅": {"type":"地面","tier":"轻"},
    "沉重顶": {"type":"地面","tier":"轻"},
    "扫土腿": {"type":"地面","tier":"轻"},
    "石砾甩": {"type":"地面","tier":"轻"},
    "裂土掌": {"type":"地面","tier":"中"},
    "回旋泥沙": {"type":"地面","tier":"中"},
    "地脉突刺": {"type":"地面","tier":"中"},
    "重踏震": {"type":"地面","tier":"中"},
    "翻土倾浪": {"type":"地面","tier":"中"},
    "尘沙卷": {"type":"地面","tier":"中"},
    "崩泥甩击": {"type":"地面","tier":"中"},
    "破土暗袭": {"type":"地面","tier":"中"},
    "震荡波纹": {"type":"地面","tier":"中"},
    "厚土撞": {"type":"地面","tier":"中"},
    "裂谷崩": {"type":"地面","tier":"重"},
    "地脉暴动": {"type":"地面","tier":"重"},
    "崩崖倾轧": {"type":"地面","tier":"重"},
    "碎原践踏": {"type":"地面","tier":"重"},
    "千钧重压": {"type":"地面","tier":"重"},
    "掘地伏击": {"type":"地面","tier":"状态"},
    "陷足泥潭": {"type":"地面","tier":"状态"},
    "漫天风沙": {"type":"地面","tier":"状态"},
    "厚土外甲": {"type":"地面","tier":"状态"},
    "稳固扎根": {"type":"地面","tier":"状态"},
    "崩山绝陆": {"type":"地面","tier":"绝"},
    "尖喙疾点": {"type":"飞行","tier":"轻"},
    "回旋飞掠": {"type":"飞行","tier":"轻"},
    "羽翼刮": {"type":"飞行","tier":"轻"},
    "劲风扑面": {"type":"飞行","tier":"轻"},
    "风爪点": {"type":"飞行","tier":"轻"},
    "强风翼击": {"type":"飞行","tier":"中"},
    "凌空俯冲": {"type":"飞行","tier":"中"},
    "风刃旋舞": {"type":"飞行","tier":"中"},
    "倒卷风": {"type":"飞行","tier":"中"},
    "翎羽齐射": {"type":"飞行","tier":"中"},
    "裂风钩爪": {"type":"飞行","tier":"中"},
    "回旋风兜": {"type":"飞行","tier":"中"},
    "疾速穿云": {"type":"飞行","tier":"中"},
    "狂风扑袭": {"type":"飞行","tier":"中"},
    "落羽飘踪": {"type":"飞行","tier":"中"},
    "气流断空": {"type":"飞行","tier":"重"},
    "飓风暴卷": {"type":"飞行","tier":"重"},
    "苍穹绝掠": {"type":"飞行","tier":"重"},
    "烈风狂啸": {"type":"飞行","tier":"重"},
    "绝顶扑杀": {"type":"飞行","tier":"重"},
    "扶摇直上": {"type":"飞行","tier":"状态"},
    "浩荡顺风": {"type":"飞行","tier":"状态"},
    "长空尖啼": {"type":"飞行","tier":"状态"},
    "风息屏障": {"type":"飞行","tier":"状态"},
    "借风盘旋": {"type":"飞行","tier":"状态"},
    "九霄崩坠": {"type":"飞行","tier":"绝"},
    "念芒刺": {"type":"超能力","tier":"轻"},
    "隔空推": {"type":"超能力","tier":"轻"},
    "扰思微光": {"type":"超能力","tier":"轻"},
    "浮石掷": {"type":"超能力","tier":"轻"},
    "念力虚扼": {"type":"超能力","tier":"轻"},
    "意念重锤": {"type":"超能力","tier":"中"},
    "念力悬空": {"type":"超能力","tier":"中"},
    "精神震波": {"type":"超能力","tier":"中"},
    "念刃飞旋": {"type":"超能力","tier":"中"},
    "意念投掷": {"type":"超能力","tier":"中"},
    "心念牵绊": {"type":"超能力","tier":"中"},
    "思绪绞痛": {"type":"超能力","tier":"中"},
    "念压阻隔": {"type":"超能力","tier":"中"},
    "错觉惑目": {"type":"超能力","tier":"中"},
    "碎心念震": {"type":"超能力","tier":"中"},
    "念潮崩解": {"type":"超能力","tier":"重"},
    "意念狂潮": {"type":"超能力","tier":"重"},
    "心智撕裂": {"type":"超能力","tier":"重"},
    "念力拔山": {"type":"超能力","tier":"重"},
    "湮灭念爆": {"type":"超能力","tier":"重"},
    "心念看破": {"type":"超能力","tier":"状态"},
    "预见灵光": {"type":"超能力","tier":"状态"},
    "安魂幽眠": {"type":"超能力","tier":"状态"},
    "无形晶障": {"type":"超能力","tier":"状态"},
    "颠倒错乱": {"type":"超能力","tier":"状态"},
    "心魂破灭": {"type":"超能力","tier":"绝"},
    "螯牙夹": {"type":"虫","tier":"轻"},
    "毒毛刺": {"type":"虫","tier":"轻"},
    "飞翼擦": {"type":"虫","tier":"轻"},
    "喷吐黏丝": {"type":"虫","tier":"轻"},
    "硬尾蜇": {"type":"虫","tier":"轻"},
    "群螯咬啮": {"type":"虫","tier":"中"},
    "连环毒芒": {"type":"虫","tier":"中"},
    "甲壳铁钳": {"type":"虫","tier":"中"},
    "尖锐振翅": {"type":"虫","tier":"中"},
    "磷粉弥漫": {"type":"虫","tier":"中"},
    "狂暴撕扯": {"type":"虫","tier":"中"},
    "毒刺连钉": {"type":"虫","tier":"中"},
    "酸涎泼洒": {"type":"虫","tier":"中"},
    "蛛网缠裹": {"type":"虫","tier":"中"},
    "粗角突顶": {"type":"虫","tier":"中"},
    "百虫潮涌": {"type":"虫","tier":"重"},
    "双螯绝杀": {"type":"虫","tier":"重"},
    "硬刺暴射": {"type":"虫","tier":"重"},
    "重甲冲撞": {"type":"虫","tier":"重"},
    "旋角穿刺": {"type":"虫","tier":"重"},
    "金蝉蜕壳": {"type":"虫","tier":"状态"},
    "吐丝结茧": {"type":"虫","tier":"状态"},
    "天罗密网": {"type":"虫","tier":"状态"},
    "甲壳硬化": {"type":"虫","tier":"状态"},
    "迷幻微尘": {"type":"虫","tier":"状态"},
    "万虫噬天": {"type":"虫","tier":"绝"},
    "飞石掷": {"type":"岩石","tier":"轻"},
    "碎砾扬": {"type":"岩石","tier":"轻"},
    "石拳轻击": {"type":"岩石","tier":"轻"},
    "坚石抵": {"type":"岩石","tier":"轻"},
    "飞石擦掠": {"type":"岩石","tier":"轻"},
    "乱石崩坠": {"type":"岩石","tier":"中"},
    "凿地成垒": {"type":"岩石","tier":"中"},
    "尖石突顶": {"type":"岩石","tier":"中"},
    "重岩飞投": {"type":"岩石","tier":"中"},
    "砾石风暴": {"type":"岩石","tier":"中"},
    "岩壳冲撞": {"type":"岩石","tier":"中"},
    "裂石重掌": {"type":"岩石","tier":"中"},
    "石矛穿膛": {"type":"岩石","tier":"中"},
    "滚岩追碾": {"type":"岩石","tier":"中"},
    "沙石飞溅": {"type":"岩石","tier":"中"},
    "天外飞陨": {"type":"岩石","tier":"重"},
    "千仞石壁": {"type":"岩石","tier":"重"},
    "碎岳重轰": {"type":"岩石","tier":"重"},
    "巨石狂滚": {"type":"岩石","tier":"重"},
    "地脉穿刺": {"type":"岩石","tier":"重"},
    "坚若磐石": {"type":"岩石","tier":"状态"},
    "岩牢死锁": {"type":"岩石","tier":"状态"},
    "结晶加固": {"type":"岩石","tier":"状态"},
    "飞尘遮蔽": {"type":"岩石","tier":"状态"},
    "重岩壁垒": {"type":"岩石","tier":"状态"},
    "万岳齐崩": {"type":"岩石","tier":"绝"},
    "幽冷烛火": {"type":"幽灵","tier":"轻"},
    "刺骨阴风": {"type":"幽灵","tier":"轻"},
    "虚爪探": {"type":"幽灵","tier":"轻"},
    "森冷逼视": {"type":"幽灵","tier":"轻"},
    "影缝潜蹑": {"type":"幽灵","tier":"轻"},
    "阴魂利爪": {"type":"幽灵","tier":"中"},
    "怨煞还击": {"type":"幽灵","tier":"中"},
    "暗影飞袭": {"type":"幽灵","tier":"中"},
    "惊魂尖啸": {"type":"幽灵","tier":"中"},
    "死气侵染": {"type":"幽灵","tier":"中"},
    "幽冥爪痕": {"type":"幽灵","tier":"中"},
    "附骨阴寒": {"type":"幽灵","tier":"中"},
    "虚妄重影": {"type":"幽灵","tier":"中"},
    "黑煞吸髓": {"type":"幽灵","tier":"中"},
    "冷魂拍击": {"type":"幽灵","tier":"中"},
    "幽冥炼狱": {"type":"幽灵","tier":"重"},
    "噬魂重攫": {"type":"幽灵","tier":"重"},
    "百鬼夜巡": {"type":"幽灵","tier":"重"},
    "深渊影缚": {"type":"幽灵","tier":"重"},
    "阴灵裂帛": {"type":"幽灵","tier":"重"},
    "虚化遁行": {"type":"幽灵","tier":"状态"},
    "刻骨咒言": {"type":"幽灵","tier":"状态"},
    "摄魂附身": {"type":"幽灵","tier":"状态"},
    "绝命同归": {"type":"幽灵","tier":"状态"},
    "冷影匿迹": {"type":"幽灵","tier":"状态"},
    "万魂祭灭": {"type":"幽灵","tier":"绝"},
    "探爪击": {"type":"龙","tier":"轻"},
    "龙牙磕": {"type":"龙","tier":"轻"},
    "甩长尾": {"type":"龙","tier":"轻"},
    "龙须拂": {"type":"龙","tier":"轻"},
    "昂首撞": {"type":"龙","tier":"轻"},
    "裂鳞爪": {"type":"龙","tier":"中"},
    "龙息吐": {"type":"龙","tier":"中"},
    "断骨咬": {"type":"龙","tier":"中"},
    "摆尾抽": {"type":"龙","tier":"中"},
    "踏浪行": {"type":"龙","tier":"中"},
    "鳞角顶": {"type":"龙","tier":"中"},
    "裂空吼": {"type":"龙","tier":"中"},
    "横扫撞": {"type":"龙","tier":"中"},
    "怒爪裂": {"type":"龙","tier":"中"},
    "龙气卷": {"type":"龙","tier":"中"},
    "逆鳞暴": {"type":"龙","tier":"重"},
    "重峦崩": {"type":"龙","tier":"重"},
    "翔龙贯": {"type":"龙","tier":"重"},
    "龙渊怒": {"type":"龙","tier":"重"},
    "轰顶踏": {"type":"龙","tier":"重"},
    "龙威慑": {"type":"龙","tier":"状态"},
    "升腾舞": {"type":"龙","tier":"状态"},
    "坚龙甲": {"type":"龙","tier":"状态"},
    "古龙鸣": {"type":"龙","tier":"状态"},
    "息战凝": {"type":"龙","tier":"状态"},
    "天龙降": {"type":"龙","tier":"绝"},
    "暗影袭": {"type":"恶","tier":"轻"},
    "沙尘扬": {"type":"恶","tier":"轻"},
    "阴险刺": {"type":"恶","tier":"轻"},
    "扫后踵": {"type":"恶","tier":"轻"},
    "假动作": {"type":"恶","tier":"轻"},
    "啮碎咬": {"type":"恶","tier":"中"},
    "暗伏击": {"type":"恶","tier":"中"},
    "趁隙打": {"type":"恶","tier":"中"},
    "暗刃挑": {"type":"恶","tier":"中"},
    "追魂抓": {"type":"恶","tier":"中"},
    "黑雾袭": {"type":"恶","tier":"中"},
    "折指扭": {"type":"恶","tier":"中"},
    "暗咬回": {"type":"恶","tier":"中"},
    "断筋爪": {"type":"恶","tier":"中"},
    "冷眼瞅": {"type":"恶","tier":"中"},
    "影中伏": {"type":"恶","tier":"重"},
    "暗夜突": {"type":"恶","tier":"重"},
    "绝户踢": {"type":"恶","tier":"重"},
    "绞心勒": {"type":"恶","tier":"重"},
    "背身刺": {"type":"恶","tier":"重"},
    "恶言挑": {"type":"恶","tier":"状态"},
    "巧取诈": {"type":"恶","tier":"状态"},
    "阴影匿": {"type":"恶","tier":"状态"},
    "狞笑慑": {"type":"恶","tier":"状态"},
    "布暗阱": {"type":"恶","tier":"状态"},
    "沉渊堕": {"type":"恶","tier":"绝"},
    "刃片刮": {"type":"钢","tier":"轻"},
    "铁肘拐": {"type":"钢","tier":"轻"},
    "金属敲": {"type":"钢","tier":"轻"},
    "铁指弹": {"type":"钢","tier":"轻"},
    "硬骨磕": {"type":"钢","tier":"轻"},
    "铸铁顶": {"type":"钢","tier":"中"},
    "钢刃劈": {"type":"钢","tier":"中"},
    "铁爪抓": {"type":"钢","tier":"中"},
    "旋钢斩": {"type":"钢","tier":"中"},
    "铁脊撞": {"type":"钢","tier":"中"},
    "金钩挂": {"type":"钢","tier":"中"},
    "刺桩扎": {"type":"钢","tier":"中"},
    "精钢盾": {"type":"钢","tier":"中"},
    "链锤甩": {"type":"钢","tier":"中"},
    "钢尾鞭": {"type":"钢","tier":"中"},
    "重钢锤": {"type":"钢","tier":"重"},
    "钢甲冲": {"type":"钢","tier":"重"},
    "断刃斩": {"type":"钢","tier":"重"},
    "巨砧砸": {"type":"钢","tier":"重"},
    "破阵贯": {"type":"钢","tier":"重"},
    "固若壁": {"type":"钢","tier":"状态"},
    "刺耳鸣": {"type":"钢","tier":"状态"},
    "浮游磁": {"type":"钢","tier":"状态"},
    "调齿轮": {"type":"钢","tier":"状态"},
    "映辉镜": {"type":"钢","tier":"状态"},
    "铸心志": {"type":"钢","tier":"绝"},
    "荧粉点": {"type":"妖精","tier":"轻"},
    "轻灵拍": {"type":"妖精","tier":"轻"},
    "柔风抚": {"type":"妖精","tier":"轻"},
    "微光刺": {"type":"妖精","tier":"轻"},
    "戏嬉撞": {"type":"妖精","tier":"轻"},
    "落樱旋": {"type":"妖精","tier":"中"},
    "妖灵风": {"type":"妖精","tier":"中"},
    "幻波闪": {"type":"妖精","tier":"中"},
    "流萤扑": {"type":"妖精","tier":"中"},
    "星芒点": {"type":"妖精","tier":"中"},
    "花蔓缠": {"type":"妖精","tier":"中"},
    "月辉引": {"type":"妖精","tier":"中"},
    "晶莹弹": {"type":"妖精","tier":"中"},
    "仙歌绕": {"type":"妖精","tier":"中"},
    "灵华拂": {"type":"妖精","tier":"中"},
    "月华瀑": {"type":"妖精","tier":"重"},
    "狂澜炫": {"type":"妖精","tier":"重"},
    "幻境破": {"type":"妖精","tier":"重"},
    "星坠击": {"type":"妖精","tier":"重"},
    "极光裁": {"type":"妖精","tier":"重"},
    "沐月华": {"type":"妖精","tier":"状态"},
    "惑心目": {"type":"妖精","tier":"状态"},
    "清灵祝": {"type":"妖精","tier":"状态"},
    "幽馨散": {"type":"妖精","tier":"状态"},
    "幻佑屏": {"type":"妖精","tier":"状态"},
    "如梦令": {"type":"妖精","tier":"绝"},
    "伺服点": {"type":"机械","tier":"轻"},
    "高压喷": {"type":"机械","tier":"轻"},
    "铜缆抽": {"type":"机械","tier":"轻"},
    "焊焰炙": {"type":"机械","tier":"轻"},
    "冲压跺": {"type":"机械","tier":"轻"},
    "液压拳": {"type":"机械","tier":"中"},
    "高能束": {"type":"机械","tier":"中"},
    "过热排": {"type":"机械","tier":"中"},
    "合金钻": {"type":"机械","tier":"中"},
    "电磁击": {"type":"机械","tier":"中"},
    "破甲钉": {"type":"机械","tier":"中"},
    "链带扫": {"type":"机械","tier":"中"},
    "冷硬撞": {"type":"机械","tier":"中"},
    "磁轨弹": {"type":"机械","tier":"中"},
    "气压推": {"type":"机械","tier":"中"},
    "集群导": {"type":"机械","tier":"重"},
    "超限荷": {"type":"机械","tier":"重"},
    "重力夯": {"type":"机械","tier":"重"},
    "涡轮碾": {"type":"机械","tier":"重"},
    "电容倾": {"type":"机械","tier":"重"},
    "准星锁": {"type":"机械","tier":"状态"},
    "磁障壁": {"type":"机械","tier":"状态"},
    "自检修": {"type":"机械","tier":"状态"},
    "超频动": {"type":"机械","tier":"状态"},
    "阻断绝": {"type":"机械","tier":"状态"},
    "总线崩": {"type":"机械","tier":"绝"},
    "残灰沾": {"type":"侵蚀","tier":"轻"},
    "灼热触": {"type":"侵蚀","tier":"轻"},
    "滞涩视": {"type":"侵蚀","tier":"轻"},
    "腐皮剥": {"type":"侵蚀","tier":"轻"},
    "焦泥掷": {"type":"侵蚀","tier":"轻"},
    "焦斑印": {"type":"侵蚀","tier":"中"},
    "衰朽触": {"type":"侵蚀","tier":"中"},
    "废墟尘": {"type":"侵蚀","tier":"中"},
    "灼痕裂": {"type":"侵蚀","tier":"中"},
    "辐光扫": {"type":"侵蚀","tier":"中"},
    "枯木摧": {"type":"侵蚀","tier":"中"},
    "空洞陷": {"type":"侵蚀","tier":"中"},
    "悲鸣振": {"type":"侵蚀","tier":"中"},
    "黑斑蚀": {"type":"侵蚀","tier":"中"},
    "余热炙": {"type":"侵蚀","tier":"中"},
    "大衰败": {"type":"侵蚀","tier":"重"},
    "电离芒": {"type":"侵蚀","tier":"重"},
    "焦土劫": {"type":"侵蚀","tier":"重"},
    "残响爆": {"type":"侵蚀","tier":"重"},
    "死地囚": {"type":"侵蚀","tier":"重"},
    "灾殃场": {"type":"侵蚀","tier":"状态"},
    "噩梦缠": {"type":"侵蚀","tier":"状态"},
    "回音仿": {"type":"侵蚀","tier":"状态"},
    "废土息": {"type":"侵蚀","tier":"状态"},
    "生机绝": {"type":"侵蚀","tier":"状态"},
    "余烬落": {"type":"侵蚀","tier":"绝"},
    "吮血刺": {"type":"噬血","tier":"轻"},
    "抓血痕": {"type":"噬血","tier":"轻"},
    "舔腥唇": {"type":"噬血","tier":"轻"},
    "扑颈截": {"type":"噬血","tier":"轻"},
    "撕创角": {"type":"噬血","tier":"轻"},
    "裂创撕": {"type":"噬血","tier":"中"},
    "嗜血扑": {"type":"噬血","tier":"中"},
    "饮生机": {"type":"噬血","tier":"中"},
    "血爪掠": {"type":"噬血","tier":"中"},
    "绞喉吮": {"type":"噬血","tier":"中"},
    "剔骨抠": {"type":"噬血","tier":"中"},
    "逆血撞": {"type":"噬血","tier":"中"},
    "腥风扫": {"type":"噬血","tier":"中"},
    "夺命衔": {"type":"噬血","tier":"中"},
    "红瞳视": {"type":"噬血","tier":"中"},
    "鲸吞噬": {"type":"噬血","tier":"重"},
    "暴戮宴": {"type":"噬血","tier":"重"},
    "剖心裂": {"type":"噬血","tier":"重"},
    "断喉绝": {"type":"噬血","tier":"重"},
    "渴血冲": {"type":"噬血","tier":"重"},
    "血狂怒": {"type":"噬血","tier":"状态"},
    "燃血契": {"type":"噬血","tier":"状态"},
    "血雾障": {"type":"噬血","tier":"状态"},
    "闻腥燥": {"type":"噬血","tier":"状态"},
    "凝血痂": {"type":"噬血","tier":"状态"},
    "血月屠": {"type":"噬血","tier":"绝"}
  });
  // END GENERATED MOVE INDEX

  var STAGES = ['幼年期', '成长期', '成熟期', '完全体', '究极体'];
  var phaseRank = function (stage) {
    var s = String(stage || '').trim();
    if (/^幼年期(?:Ⅰ|Ⅱ|I|II|1|2|一|二)?$/.test(s)) return 0;
    var rank = STAGES.indexOf(s);
    return rank < 0 ? null : rank;
  };
  var phaseCoef = function (stage) {
    var rank = phaseRank(stage);
    return rank == null ? 1.0 : PHASE[STAGES[rank]];
  };

  var moveName = function (name) {
    return String(name || '').trim().normalize('NFC')
      .replace(/[（(][^()（）]*[·・][^()（）]*[）)]$/, '')
      .replace(/[（(](?:轻|中|重|绝技|绝|状态|防守)(?:[·・]\d+)?[）)]$/, '').trim();
  };
  var validType = function (type) {
    var t = String(type || '').trim().replace(/属性$/, '');
    return Object.prototype.hasOwnProperty.call(TYPE_HINTS_MAP, t) ? t : null;
  };
  var validTier = function (tier) {
    var t = String(tier || '').trim(); if (t === '绝技') t = '绝';
    return MOVES.indexOf(t) >= 0 ? t : null;
  };
  var bracketMove = function (raw) {
    var m = String(raw || '').match(/[（(]\s*([^()（）·・]+?)\s*[·・]\s*([^()（）]+?)\s*[）)]\s*$/);
    if (!m) return null;
    var type = validType(m[1]), tier = validTier(m[2]);
    return type && tier ? { type: type, tier: tier } : null;
  };
  var lookupMove = function (name) {
    var n = moveName(name), hit = Object.prototype.hasOwnProperty.call(MOVE_INDEX, n) && MOVE_INDEX[n];
    return hit ? { name: n, type: hit.type, tier: hit.tier } : null;
  };
  // D3：只在招式谱缺项时按批准字表和原招式栏顺序补值。
  var TYPE_HINTS = [
    ['火', '火焰炎焚烧灼烬'], ['水', '水浪潮涌泡流湍'], ['草', '草叶藤根花木森'],
    ['电', '电雷闪霆'], ['冰', '冰霜雪寒冻凛'], ['格斗', '拳掌踢摔肘膝'],
    ['毒', '毒瘴腐'], ['地面', '地沙土泥掘震'], ['飞行', '翼羽风翔空'],
    ['超能力', '念心神幻'], ['虫', '虫丝蛰'], ['岩石', '岩石崩砾'],
    ['幽灵', '影魂幽鬼'], ['龙', '龙'], ['恶', '暗恶袭'], ['钢', '钢铁金'],
    ['妖精', '星梦甜'], ['机械', '械齿轮炮'], ['侵蚀', '蚀'], ['噬血', '血']
  ];
  var TYPE_HINTS_MAP = { '一般': true };
  TYPE_HINTS.forEach(function (row) { TYPE_HINTS_MAP[row[0]] = true; });
  var inferMoveType = function (name, types) {
    var own = (types || []).map(function (t) { return String(t).replace(/属性$/, ''); });
    var hits = [];
    TYPE_HINTS.forEach(function (row) {
      var at = -1;
      row[1].split('').forEach(function (ch) { var i = name.indexOf(ch); if (i >= 0 && (at < 0 || i < at)) at = i; });
      if (at >= 0) hits.push({ type: row[0], at: at });
    });
    hits.sort(function (a, b) { return a.at - b.at; });
    var mine = hits.filter(function (h) { return own.indexOf(h.type) >= 0; });
    return (mine[0] || hits[0] || {}).type || own[0] || '一般';
  };
  // 名称优先补谱；对手JSON显式给出的属性和档位仍保留。
  // index/types由建局显式传入；缺槽位默认中，缺属性及字表线索才退一般。
  var normMove = function (m, index, types) {
    var rawName = typeof m === 'string' ? m : m && (m.name || m['名']);
    var name = moveName(rawName) || '撞击', annotated = bracketMove(rawName);
    var hit = lookupMove(name);
    var fallbackTier = ['轻', '中', '中', '重'][index] || '中';
    var fallbackType = inferMoveType(name, types);
    var explicitType = typeof m === 'object' && m ? validType(m.type || m['属性']) : null;
    var explicitTier = typeof m === 'object' && m ? validTier(m.tier || m['档']) : null;
    return {
      name: name,
      type: (annotated && annotated.type) || explicitType || (hit && hit.type) || fallbackType,
      tier: (annotated && annotated.tier) || explicitTier || (hit && hit.tier) || fallbackTier
    };
  };

  var noteOnce = function (st, text) {
    if (!Array.isArray(st.notes)) st.notes = [];
    if (st.notes.indexOf(text) < 0) st.notes.push(text);
  };
  var LEVEL_CAPS = [15, 35, 60, 85, 100], EVOLVE_MIN = [10, 20, 40, 65];
  var levelCap = function (stage) { var r = phaseRank(stage); return r == null ? 100 : LEVEL_CAPS[r]; };
  var levelOf = function (v) { return clamp(Math.floor(+v || 1), 1, 100); };
  // 当前等级内经验；瓶颈时继续保留。调用返回副本，不重复改变战斗数据。
  var advanceLevel = function (beast, gain) {
    var cap = levelCap(beast.stage), level = Math.min(levelOf(beast.level == null ? beast.Lv : beast.level), cap);
    var exp = Math.max(0, Math.floor(+beast.exp || 0)) + Math.max(0, Math.floor(+gain || 0));
    while (level < cap && exp >= level * 15) { exp -= level * 15; level++; }
    return { level: level, exp: exp, expNeed: level * 15, bottleneck: level >= cap && level < 100 };
  };
  var evolutionReady = function (beast, conditionMet) {
    var rank = phaseRank(beast.stage);
    return rank != null && EVOLVE_MIN[rank] != null && +beast.growth >= 100 && levelOf(beast.level) >= EVOLVE_MIN[rank] && conditionMet === true;
  };
  var afterEvolution = function (beast, nextStage) {
    var out = Object.assign({}, beast, { stage: nextStage, growth: 0 });
    return Object.assign(out, advanceLevel(out, 0));
  };
  var ensureTeams = function (st) {
    // 旧版存档只有me/foe；JSON持久化后重新绑定当前引用。
    if (!st.meTeam) st.meTeam = [st.me];
    if (!st.foeTeam) st.foeTeam = [st.foe];
    st.meIndex = +st.meIndex || 0; st.foeIndex = +st.foeIndex || 0;
    st.me = st.meTeam[st.meIndex]; st.foe = st.foeTeam[st.foeIndex];
    [st.meTeam, st.foeTeam].forEach(function (team) { team.forEach(function (b) {
      b.level = Math.min(levelOf(b.level), levelCap(b.stage));
      b.exp = Math.max(0, +b.exp || 0); b.growth = clamp(+b.growth || 0, 0, 100);
      if (b.startHp == null) b.startHp = b.hp;
      if (b.startFatigue == null) b.startFatigue = +b.fatigue || 0;
      if (b.startLevel == null) b.startLevel = b.level;
      if (b.startExp == null) b.startExp = b.exp;
      if (b.startGrowth == null) b.startGrowth = b.growth;
      if (!b.faced) b.faced = [];
      if (!b.defeated) b.defeated = [];
    }); });
    if (!st.bag) st.bag = [];
  };
  var markEntered = function (st) {
    st.me.entered = true; st.foe.entered = true;
    if (st.me.faced.indexOf(st.foeIndex) < 0) st.me.faced.push(st.foeIndex);
    if (st.foe.faced.indexOf(st.meIndex) < 0) st.foe.faced.push(st.meIndex);
  };
  var enforceRules = function (st) {
    ensureTeams(st);
    if (st.grit == null) st.grit = 20;
    // 老存档首次继续对战时迁移地形，已有明确ID优先。
    st.field = st.field || { name: '空地', types: st.fieldTypes || [], lend: [], changes: [] };
    st.field.terrain = terrainOf(st.field);
    var rules = st.rules || {};
    var item = rules.item == null ? rules['道具'] !== false : rules.item !== false;
    st.rules = Object.assign({}, rules, { '换兽': true, '道具': item, item: item, '对方只数': st.foeTeam.length });
    var me = phaseRank(st.me.stage), foe = phaseRank(st.foe.stage);
    st.phaseLocked = me != null && foe != null && foe - me >= 2;
    if (st.phaseLocked && !st.foe.down) {
      st.foe.hp = Math.max(1, st.foe.hp);
      noteOnce(st, '当前我方低两阶或以上：对手体力下限为1。');
    }
  };
  var hpFloor = function (st, side) { return side === 'foe' && st.phaseLocked ? 1 : 0; };

  // 克制倍率：双属性相乘后限制0.5～2；免疫仍0，未知属性按1。
  var normTypeAlias = function (t) {
    var s = String(t || '').replace(/属性$/, '').trim();
    if (s === '普通') return '一般';
    if (s === '超能') return '超能力';
    return s;
  };
  var effOf = function (chart, moveType, defTypes) {
    var mt = normTypeAlias(moveType);
    if (!chart || !chart[mt]) return 1;
    var row = chart[mt], out = 1;
    (defTypes || []).forEach(function (t) { var v = row[normTypeAlias(t)]; if (typeof v === 'number') out *= v; });
    return out === 0 ? 0 : clamp(out, 0.5, 2);
  };

  var effWord = function (e) {
    if (e === 0) return '没效果';
    if (e >= 2) return '效果拔群';
    if (e > 1) return '有效';
    if (e < 1 && e > 0) return '效果不好';
    return '';
  };

  // 单次伤害：威力 × 攻/守系数 × clamp(克制×地形,0.5,2) × 本属性1.2 × 随机；免疫仍0。
  var damageOf = function (o) {
    var mv = normMove(o.move);
    var power = POWER[mv.tier] || 0;
    var terrain = terrainOf(o.field || { terrain: o.terrain, types: o.fieldTypes || [] });
    if (!power) return { dmg: 0, eff: 0, power: 0, type: mv.type, tier: mv.tier, name: mv.name, terrain: terrain, terrainFactor: 1, terrainApplied: false };
    var base = power * (phaseCoef(o.attackerStage) / phaseCoef(o.defenderStage));
    base *= clamp(1 + (levelOf(o.attackerLevel) - levelOf(o.defenderLevel)) / 100, 0.6, 1.4);
    if (phaseRank(o.attackerStage) != null && phaseRank(o.attackerStage) === phaseRank(o.defenderStage)) base *= 1 + clamp(+o.attackerGrowth || 0, 0, 100) / 500;
    var typeEff = effOf(o.chart, mv.type, o.defenderTypes);
    var terrainMult = terrainFactor(terrain, mv.type);
    var eff = typeEff === 0 ? 0 : clamp(typeEff * terrainMult, 0.5, 2);
    var own = (o.attackerTypes || []).some(function (t) { return String(t).replace(/属性$/, '') === mv.type; }) ? 1.2 : 1;
    var rnd = typeof o.rnd === 'number' ? o.rnd : 0.925;
    var dmg = base * eff * own * (0.85 + 0.15 * clamp(rnd, 0, 1));
    if (o.crit) dmg *= 1.5;
    if (o.guard) dmg *= 0.5;
    if (o.boost) dmg *= o.boost;
    return { dmg: Math.max(eff === 0 ? 0 : 1, int(dmg)), eff: eff, typeEff: typeEff, power: power, type: mv.type, tier: mv.tier, name: mv.name,
      terrain: terrain, terrainFactor: terrainMult, terrainApplied: typeEff !== eff && terrainMult !== 1 };

  };

  // 命中率：基础 95，疲劳 >60 再 -10，场地事件可改（如 "命中-15"），口令干扰 -40
  var hitRate = function (o) {
    var r = 95;
    if ((o.fatigue || 0) > 60) r -= 10;
    if (o.hitMod) r += o.hitMod;
    return clamp(r, 5, 100);
  };

  var misfits = function (bond) {
    var b = +bond || 0;
    if (b < 20) return 0.15;
    if (b < 40) return 0.08;
    return 0.02;
  };

  // 口令成功率：40 + 羁绊/2 + 15（借的东西和自身属性沾边），封顶 90
  var cmdRate = function (bond, sameType) {
    return clamp(40 + (+bond || 0) / 2 + (sameType ? 15 : 0), 0, 90);
  };

  // ---------- 建局 ----------
  // spec：AI 输出的对战建立块（已解析成对象）；myTeam：UI 状态里的 team[]（体力、疲劳、羁绊、招式、属性、阶段）
  var fighter = function (raw, enemy, index) {
    var b = raw || {}, types = enemy ? b['属性'] : b.types;
    types = (types || []).map(function (t) { return String(t).replace(/属性$/, ''); });
    var stage = (enemy ? b['阶段'] : b.stage) || '成长期';
    var hp = enemy ? b['体力'] : b.hp, moves = enemy ? b['招式'] : b.moves;
    var lv = enemy ? b['Lv'] : (b.level == null ? b.Lv : b.level);
    var f = {
      nick: (enemy ? b['昵称'] || b['物种'] : b.nick || b.species) || '搭档',
      species: (enemy ? b['物种'] : b.species || b.nick) || '',
      trainer: enemy ? b['驯兽师'] || '对手' : '', stage: stage, types: types,
      level: Math.min(levelOf(lv), levelCap(stage)), exp: Math.max(0, +(enemy ? b['经验'] : b.exp) || 0),
      growth: clamp(+(enemy ? b['成长'] : b.growth) || 0, 0, 100),
      hp: hp == null ? 100 : clamp(+hp, 0, 100), maxHp: 100,
      injury: (enemy ? b['伤势'] : b.injury) || '无',
      fatigue: clamp(+(enemy ? b['疲劳'] : b.fatigue) || 0, 0, 100),
      bond: enemy && b['羁绊'] == null ? null : clamp(+(enemy ? b['羁绊'] : b.bond) || 0, 0, 100), bondTier: b.bondTier || '',
      moves: (moves && moves.length ? moves : ['撞击', '硬撞', '防守']).map(function (m, i) { return normMove(m, i, types); }),
      storage: (b.storage || []).map(function (m, i) { return normMove(m, i, types); }),
      style: b['打法'] || '稳守', rampaging: !!b['暴走'],
      guard: false, boost: null, sureHit: false, syncHit: false, gritBoost: false, tamerCrit: false,
      reviveCount: 0, lastOverkill: 0, bondBonus: 0, order: 0,
      down: hp != null && +hp <= 0, sourceIndex: index, entered: false, faced: [], defeated: []
    };
    f.startHp = f.hp; f.startFatigue = f.fatigue; f.startLevel = f.level; f.startExp = f.exp; f.startGrowth = f.growth;
    return f;
  };
  var battleSerial = 0;
  var init = function (spec, myTeam, opts) {
    var o = opts || {}, rawFoes = spec['对方'] || [];
    if (!myTeam || !myTeam.length) throw new Error('我方没有可出战的异兽');
    var meTeam = myTeam.slice(0, 3).map(function (b, i) { return fighter(b, false, i); });
    var foeTeam = (rawFoes.length ? rawFoes : [{}]).slice(0, 3).map(function (b, i) { return fighter(b, true, i); });
    var mi = meTeam.findIndex(function (b) { return b.hp > 0; }), fi = foeTeam.findIndex(function (b) { return b.hp > 0; });
    if (mi < 0 || fi < 0) throw new Error('没有体力可用的出战异兽');
    var field = spec['场地'] || {};
    var st = {
      v: 2, name: spec['名称'] || '对战', kind: spec['场合'] || '切磋', mode: spec['性质'] || '比试',
      field: { name: field['名'] || '空地', terrain: terrainOf(field), types: (field['标签'] || []).map(String), lend: field['可借'] || [], changes: field['变化'] || [] },
      rules: Object.assign({}, spec['规则'] || {}), round: 1, over: false, result: null,
      effectiveTurns: 0,
      settlementId: ['bat', spec['名称'], meTeam[mi].nick, foeTeam[fi].nick, Date.now(), ++battleSerial].join('-'),
      syncUsed: false, cmdLeft: 3, items: [], key: [], log: [],
      grit: 20, gritRevives: 0, gritPending: null, enableGritQte: !!o.enableGritQte,
      tamerIn: false, foeTamerIn: false, tamerStep: 'move', tamerBuff: null, tamerHurt: '无',
      meTeam: meTeam, foeTeam: foeTeam, meIndex: mi, foeIndex: fi, me: meTeam[mi], foe: foeTeam[fi],
      teamSize: myTeam.length,
      wild: spec['野生'] === true || foeTeam.every(function (b) { return b.trainer === '野生'; }),
      bag: (o.bag || []).map(function (b) { return { name: String(b.name || ''), qty: b.qty == null ? null : Math.max(0, Math.floor(+b.qty || 0)) }; }),
      hitMod: { me: 0, foe: 0 }, nextFirst: null, rnd: o.rnd || Math.random
    };
    st.fieldTypes = st.field.types;
    enforceRules(st); markEntered(st);
    if (myTeam.length > 3 || rawFoes.length > 3) noteOnce(st, '本场双方最多三只，按顺序取前三只。');
    return st;
  };

  // 赛前排序，不耗回合；交手后顺序固定，主动换兽走act。
  var reorderTeam = function (st, order) {
    if (st.over || st.log.length || !Array.isArray(order) || order.length !== st.meTeam.length || new Set(order).size !== order.length || order.some(function (i) { return !Number.isInteger(i) || i < 0 || i >= st.meTeam.length; })) return false;
    st.meTeam.forEach(function (b) { b.entered = false; b.faced = []; });
    st.foeTeam.forEach(function (b) { b.entered = false; b.faced = []; });
    st.meTeam = order.map(function (i) { return st.meTeam[i]; });
    st.meIndex = st.meTeam.findIndex(function (b) { return b.hp > 0; });
    enforceRules(st); markEntered(st); return true;
  };

  var captureRate = function (o) {
    var name = String(o.ball || ''), base;
    if (!/球/.test(name) || /夺契|长眠/.test(name)) return 0;
    if (/大型/.test(name)) base = 0.7;
    else if (/环境/.test(name)) base = o.environmentMatch ? 0.9 : 0.4;
    else if (/维生/.test(name)) base = o.seriousInjury ? 0.9 : 0.5;
    else if (/镇压/.test(name)) base = o.rampaging ? 0.9 : 0.5;
    else if (/高级/.test(name)) base = 0.75;
    else if (/普通|契约球/.test(name)) base = 0.5;
    else return 0;
    var lv = clamp(1 - (levelOf(o.foeLevel) - levelOf(o.myLevel)) / 50, 0.3, 1.2);
    return clamp(base * (1 - clamp(+o.hp || 0, 0, 100) / 100) * lv * (+o.fatigue >= 50 ? 1.2 : 1), 0, 0.95);
  };

  var recoveryEffect = function (name) {
    if (/满血药|全复药|全回复|秘制回复/.test(name)) return { hp: 100, fatigue: 40, cure: true };
    if (/高效回复喷雾|强效回复喷雾|高级伤药|好伤药|高级回复/.test(name)) return { hp: 60, fatigue: 20 };
    if (/基础回复喷雾|回复喷雾|普通伤药|伤药/.test(name)) return { hp: 30, fatigue: 10 };
    if (/状态清解剂|清解剂|解毒药|万能药|活力碎片/.test(name)) return { hp: 10, fatigue: 15, cure: true };
    if (/急救包|绷带|医疗包|止血/.test(name)) return { hp: 25, fatigue: 0, cure: true };
    return null;
  };
  var consume = function (st, item) {
    item.qty = item.qty == null ? 0 : item.qty - 1;
    st.items.push(item.name);
  };

  var settleTeams = function (st) {
    var living = function (team) { return team.findIndex(function (b) { return b.hp > 0; }); };
    var mi = living(st.meTeam), fi = living(st.foeTeam);
    if (mi < 0 && fi < 0) { st.over = true; st.result = '平局'; return; }
    if (mi < 0 || fi < 0) { st.over = true; st.result = mi < 0 ? '负' : '胜'; return; }
    if (st.me.hp <= 0) { st.meIndex = mi; st.me = st.meTeam[mi]; st.log.push({ round: st.round, kind: 'switch', text: '我方换上 ' + st.me.nick }); }
    if (st.foe.hp <= 0) { st.foeIndex = fi; st.foe = st.foeTeam[fi]; st.log.push({ round: st.round, kind: 'switch', text: '对方换上 ' + st.foe.nick }); }
    enforceRules(st); markEntered(st);
  };

  // ---------- 场地变化（按回合去重触发） ----------
  var applyFieldChange = function (st) {
    st.appliedFieldRounds = st.appliedFieldRounds || {};
    if (st.appliedFieldRounds[st.round]) return;
    var applied = false;
    (st.field.changes || []).forEach(function (c) {
      if (+c['回合'] !== st.round) return;
      applied = true;
      var eff = String(c['效果'] || '');
      var m = eff.match(/命中\s*([+-]\d+)/);
      if (m) { st.hitMod.me += +m[1]; st.hitMod.foe += +m[1]; }
      st.log.push({ round: st.round, kind: 'field', text: '场地：' + (c['事件'] || '变化') + (eff ? '（' + eff + '）' : '') });
    });
    if (applied) st.appliedFieldRounds[st.round] = true;
  };

  var keyOf = function (st, text) { if (st.key.length < 12) st.key.push({ round: st.round, text: text }); };

  // ---------- WT-v7：绝境燃魂应援 QTE 与 非正规局驯兽师辅助共斗 ----------
  var canTamerJoin = function (st) {
    if (!st) return false;
    return st.kind !== '道馆' && st.kind !== '联赛' && st.mode !== '正式';
  };
  var canGritQte = function (st) {
    if (!st || !st.me) return false;
    return st.me.hp <= 0 && (+st.me.bond || 0) >= 35 && (st.me.reviveCount || 0) < 3;
  };
  var gritSpec = function (st) {
    var me = (st && st.me) || {};
    var rev = me.reviveCount || 0;
    var ovk = clamp(me.lastOverkill || 0, 0, 80);
    var sec = Number(clamp(3.2 - rev * 0.72 - ovk * 0.02, 0.95, 3.2).toFixed(2));
    var tap = Number(clamp(7.8 - rev * 1.6 - ovk * 0.035, 3.6, 8.0).toFixed(2));
    return {
      durationMs: Math.round(sec * 1000),
      durationSec: sec,
      startGauge: clamp(Math.round(((st && st.grit) || 0) * 0.35), 0, 35),
      tapGain: tap,
      perfectGain: Number((tap * 1.9).toFixed(2)),
      reviveCount: rev + 1,
      overkill: ovk,
      speedMult: Number((3.2 / sec).toFixed(1))
    };
  };
  var gritRevive = function (st) {
    if (!st || !st.me || st.over) return st;
    st.gritPending = null;
    st.me.reviveCount = (st.me.reviveCount || 0) + 1;
    var lockHp = [25, 15, 5][st.me.reviveCount - 1] || 5;
    st.me.hp = lockHp;
    st.me.down = false;
    var di = (st.foe && st.foe.defeated) ? st.foe.defeated.indexOf(st.meIndex) : -1;
    if (di >= 0) st.foe.defeated.splice(di, 1);
    st.me.gritBoost = true;
    st.me.sureHit = true;
    st.me.lastOverkill = 0;
    st.me.bondBonus = (st.me.bondBonus || 0) + 2;
    st.gritRevives = (st.gritRevives || 0) + 1;
    st.grit = 35;
    if (st.tamerIn) st.tamerStep = 'buff';
    st.log.push({ round: st.round, kind: 'grit', text: '🔥 绝境燃魂再起！' + st.me.nick + ' 听见怒吼硬撑站起（体力锁回 ' + lockHp + '%，下一击必中且威力×1.5！）' });
    keyOf(st, '第' + st.round + '回合 绝境燃魂再起（' + st.me.nick + ' 濒死撑住反击）');
    st.round++;
    return st;
  };
  var gritFail = function (st) {
    if (!st || st.over) return st;
    st.gritPending = null;
    settleTeams(st);
    if (!st.over) {
      if (st.tamerIn) st.tamerStep = 'buff';
      st.round++;
    } else {
      if (!st.result) st.result = st.foe.hp <= 0 ? '胜' : '负';
      st.log.push({ round: st.round, kind: 'end', text: '对战结束：' + st.result });
    }
    return st;
  };

  // ---------- 一回合 ----------
  // action：{kind:'move', move:index} | {kind:'guard'} | {kind:'command', cmd:'借地形|遮挡|干扰|佯攻', lend:'松沙', note:'…'} | {kind:'sync'} | {kind:'switch', index} | {kind:'item', name} | {kind:'flee'} | {kind:'tamer_join'} | {kind:'tamer_buff', buff} | {kind:'grit_revive'} | {kind:'grit_fail'}
  var act = function (st, action, rndFn) {
    if (st.over) return st;
    var rnd = rndFn || st.rnd || Math.random;
    var a = action || { kind: 'move', move: 0 };
    enforceRules(st);
    if (a.kind === 'grit_revive') return gritRevive(st);
    if (a.kind === 'grit_fail') return gritFail(st);
    if (st.gritPending && a.kind !== 'surrender') return st;
    if (a.kind === 'surrender' || (a.kind === 'flee' && st.phaseLocked)) {
      st.gritPending = null;
      st.over = true; st.result = '负（认输）';
      st.log.push({ round: st.round, kind: 'end', text: '对战结束：负（认输）' });
      return st;
    }
    if (a.kind === 'tamer_join') {
      if (!canTamerJoin(st)) {
        st.log.push({ round: st.round, kind: 'warn', text: '正规赛事规则严禁驯兽师踏入战圈' });
        return st;
      }
      if (st.tamerIn) return st;
      st.tamerIn = true;
      st.tamerStep = 'buff';
      st.tamerBuff = null;
      if (!st.wild && st.foe.trainer && st.foe.trainer !== '野生' && (st.kind === '地下' || st.mode === '死斗' || st.foe.style === '抢攻' || st.foe.style === '控场')) {
        st.foeTamerIn = true;
      }
      st.log.push({ round: st.round, kind: 'tamer', text: '👊 你翻身踏入战圈站到 ' + st.me.nick + ' 身侧！（每回合先选辅助/捣乱，再选异兽招式）' + (st.foeTamerIn ? ' 对方 ' + st.foe.trainer + ' 也同步压步入场协战！' : '') });
      keyOf(st, '第' + st.round + '回合 驯兽师亲自入场并肩协战');
      return st;
    }
    if (a.kind === 'tamer_buff') {
      if (!st.tamerIn) return st;
      if (a.buff === 'skip') { st.tamerBuff = null; st.tamerStep = 'move'; return st; }
      if (a.buff === 'guard') {
        st.tamerBuff = 'guard'; st.tamerStep = 'move';
        st.grit = clamp((st.grit || 0) + 12, 0, 100);
        st.log.push({ round: st.round, kind: 'tamer', text: '🛡️ 驯兽师辅助：你侧身护在 ' + st.me.nick + ' 前方卸力替挡（本轮受伤减半）' });
        return st;
      }
      if (a.buff === 'disrupt') {
        st.tamerBuff = 'disrupt'; st.tamerStep = 'move'; st.me.tamerCrit = true;
        st.log.push({ round: st.round, kind: 'tamer', text: '👊 驯兽师捣乱：你欺身扬尘掣肘打乱敌势！（敌方降命中破防，' + st.me.nick + ' 本轮必出会心）' });
        keyOf(st, '第' + st.round + '回合 驯兽师近身捣乱制造破绽');
        return st;
      }
      if (a.buff === 'surge') {
        if ((st.grit || 0) < 80) {
          st.log.push({ round: st.round, kind: 'warn', text: '气势不足 80%，暂时无法发动燃魂共鸣' });
          return st;
        }
        st.grit = clamp((st.grit || 0) - 80, 0, 100);
        st.tamerBuff = 'surge'; st.tamerStep = 'move';
        st.me.sureHit = true;
        if (!st.surgeBondGranted) { st.surgeBondGranted = true; st.me.bondBonus = (st.me.bondBonus || 0) + 3; }
        st.log.push({ round: st.round, kind: 'tamer', text: '🔥 羁绊燃魂鼓舞！气势全开加持，' + st.me.nick + ' 本轮招式必中且威力×1.5！' });
        keyOf(st, '第' + st.round + '回合 人兽燃魂共鸣强袭');
        return st;
      }
      return st;
    }
    if (a.kind === 'item') {
      var item = st.bag.find(function (b) { return b.name === a.name && (b.qty == null || b.qty > 0); });
      var effect = item && recoveryEffect(item.name);
      if (!st.rules || st.rules.item === false || !effect) {
        st.log.push({ round: st.round, kind: 'warn', text: '背包里没有战中可用回复药品' }); return st;
      }
      st.me.hp = clamp(st.me.hp + effect.hp, 0, 100);
      st.me.fatigue = clamp(st.me.fatigue - effect.fatigue, 0, 100);
      if (effect.cure) st.me.injury = '无';
      consume(st, item);
      st.log.push({ round: st.round, kind: 'item', text: item.name });
    }
    if (a.kind === 'switch') {
      var index = +a.index, next = st.meTeam[index];
      if (!Number.isInteger(index) || !next || next.hp <= 0 || index === st.meIndex) {
        st.log.push({ round: st.round, kind: 'warn', text: '请选择另一只仍能出战的异兽' }); return st;
      }
      st.meIndex = index; st.me = next; enforceRules(st); markEntered(st);
      st.log.push({ round: st.round, kind: 'switch', text: '我方主动换上 ' + next.nick });
    }
    if (a.kind === 'ball') {
      var ball = st.bag.find(function (b) { return b.name === a.name && (b.qty == null || b.qty > 0); });
      if (!st.wild || !ball || !/球/.test(ball.name) || /夺契|长眠/.test(ball.name) || !/普通|高级|契约球|大型|环境|维生|镇压/.test(ball.name)) {
        st.log.push({ round: st.round, kind: 'warn', text: '本场无法使用这枚球' }); return st;
      }
      var match = [['水','水'],['火','火'],['寒','冰'],['沙','地面']].some(function (p) { return ball.name.indexOf(p[0]) >= 0 && st.fieldTypes.indexOf(p[1]) >= 0; });
      var rate = captureRate({ ball: ball.name, hp: st.foe.hp, myLevel: st.me.level, foeLevel: st.foe.level, fatigue: st.foe.fatigue, seriousInjury: /重伤|濒死/.test(st.foe.injury) || st.foe.hp < 30, rampaging: st.foe.rampaging, environmentMatch: match });
      consume(st, ball);
      var success = rnd() < rate;
      st.log.push({ round: st.round, kind: 'ball', text: ball.name + (success ? '：结契成功' : '：对方挣脱，球已损毁') });
      if (success) {
        st.me.fatigue = clamp(st.me.fatigue + 3, 0, 100);
        st.over = true; st.result = '胜（结契）';
        st.capture = { '异兽': st.foe.nick, '物种': st.foe.species, '阶段': st.foe.stage, '属性': (st.foe.types || []).slice(), '招式': (st.foe.moves || []).map(function (m) { return m.name ? (m.name + '（' + (m.type || '一般') + '·' + (m.tier || '中') + '）') : String(m); }), 'Lv': st.foe.level, '成长': 0, '羁绊': 20, '方式': '投球', '球': ball.name, '去向': st.teamSize >= 6 ? '仓库' : '队伍' };
        st.log.push({ round: st.round, kind: 'end', text: '对战结束：结契成功' }); return st;
      }
    }
    applyFieldChange(st);

    // 同调：只挂状态，下一条指令生效
    if (a.kind === 'sync') {
      if (st.syncUsed) { st.log.push({ round: st.round, kind: 'warn', text: '同调一场只能用一次' }); return st; }
      st.syncUsed = true; st.me.syncHit = true; st.me.sureHit = true;
      st.grit = clamp((st.grit || 0) + 25, 0, 100);
      st.me.fatigue = clamp(st.me.fatigue + 30, 0, 100);
      st.log.push({ round: st.round, kind: 'sync', text: '同调：下一招必中、伤害翻倍（' + st.me.nick + ' 疲劳 +30，驯兽师头痛脱力）' });
      keyOf(st, '同调 · 下一招必中翻倍');
      return st;
    }
    if (a.kind === 'flee') {
      st.over = true; st.result = '逃脱';
      st.log.push({ round: st.round, kind: 'end', text: '你带着 ' + st.me.nick + ' 撤了' });
      return st;
    }

    // 口令
    var cmdPending = null;
    if (a.kind === 'command') {
      if (st.me.bond < 15) { st.log.push({ round: st.round, kind: 'warn', text: '羁绊不到 15，口令使不动' }); return st; }
      if (st.cmdLeft <= 0) { st.log.push({ round: st.round, kind: 'warn', text: '这场的口令用完了' }); return st; }
      st.cmdLeft--;
      var lendInfo = (st.field.lend || []).map(function (x) { return String(x); }).find(function (x) { return x.indexOf(a.lend || '') === 0; }) || '';
      var sameType = st.me.types.some(function (t) { return lendInfo.indexOf(t) >= 0; });
      var rate = cmdRate(st.me.bond, sameType);
      if (rnd() * 100 < rate) {
        cmdPending = a.cmd;
        st.grit = clamp((st.grit || 0) + 15, 0, 100);
        st.log.push({ round: st.round, kind: 'cmd', text: '口令 · ' + a.cmd + ' · ' + (a.lend || '') + ' 成功' + (a.note ? '（' + a.note + '）' : '') });
        keyOf(st, '第' + st.round + '回合 口令·' + a.cmd + '·' + (a.lend || '') + ' 成功');
      } else {
        st.log.push({ round: st.round, kind: 'cmd', text: '口令失败：' + st.me.nick + ' 回头看了你一眼，没动' });
        // 口令失败且双方均未出手，不计一个交手回合。
        st.me.fatigue = clamp(st.me.fatigue + 3, 0, 100);
        return st;
      }
      if (a.cmd === '借地形') st.me.boost = 1.5;
      if (a.cmd === '佯攻') st.nextFirst = 'me';
      if (a.cmd === '遮挡' || a.cmd === '干扰') st.cmdPending = cmdPending;
      if (a.cmd === '遮挡') st.pendingDodge = true;
      if (a.cmd === '干扰') st.hitMod.foe -= 40;
    }

    // 我方这一手
    var myMove = null;
    if (a.kind === 'move' || a.kind === 'guard') {
      myMove = a.kind === 'guard' ? { name: '防守', type: '一般', tier: '防守' } : (st.me.moves[+a.move || 0] || st.me.moves[0]);
      if (myMove.tier === '绝' && st.me.hp < 40 && !st.me.gritBoost && st.tamerBuff !== 'surge') {
        st.log.push({ round: st.round, kind: 'warn', text: '体力不到 40%，用不出绝招，改成了普通出手' });
        myMove = { name: myMove.name, type: myMove.type, tier: '中' };
      }
    }

    // 对手这一手（AI 选招）
    var foeMove = pickFoeMove(st, rnd);

    // 出手顺序：阶段高先，同阶随机；佯攻/下回合先手可翻转
    var meFirst;
    if (st.nextFirst === 'me') { meFirst = true; st.nextFirst = null; }
    else {
      var pm = phaseCoef(st.me.stage), pf = phaseCoef(st.foe.stage);
      meFirst = pm > pf ? true : (pm < pf ? false : rnd() < 0.5);
    }
    var order = meFirst ? ['me', 'foe'] : ['foe', 'me'];
    st.me.guard = !!(myMove && myMove.tier === '防守');
    st.foe.guard = st.tamerBuff === 'disrupt' ? false : !!(foeMove && foeMove.tier === '防守');

    var acted = { me: false, foe: false };
    for (var i = 0; i < order.length && !st.over; i++) {
      var who = order[i];
      if (who === 'me' && myMove) { doSide(st, 'me', myMove, rnd); acted.me = true; }
      if (who === 'me' && !myMove && a.kind === 'command') { // 口令成功但没接招式
        st.log.push({ round: st.round, kind: 'cmd', text: st.me.nick + ' 按口令动了一下' });
      }
      if (who === 'foe') {
        if (st.pendingDodge) {
          st.pendingDodge = false;
          st.log.push({ round: st.round, kind: 'dodge', text: st.foe.nick + ' 这一下被挡住了，落空' });
        } else doSide(st, 'foe', foeMove, rnd);
        acted.foe = true;
      }
      checkDown(st);
      // 倒下的一方本回合不再反击；下一只在回合收尾上场。
      if (st.me.hp <= 0 || st.foe.hp <= 0) break;
    }

    // 收尾：先完成本回合清理，再判终局；只有继续交手才进入下一回合。
    if (!st.over) {
      st.me.fatigue = clamp(st.me.fatigue + 3, 0, 100);
      st.me.guard = false; st.foe.guard = false;
      st.me.sureHit = false; st.me.tamerCrit = false; st.me.gritBoost = false;
      if (st.me.syncHit) st.me.syncHit = false;
    }
    st.tamerBuff = null;
    if (st.me) st.me.tamerCrit = false;
    if (acted.foe) st.foe.fatigue = clamp(st.foe.fatigue + 3, 0, 100);
    checkDown(st);
    var foeAllDown = st.foeTeam.every(function (b) { return b.hp <= 0; });
    if (!st.over && !foeAllDown && st.enableGritQte && st.me.hp <= 0 && canGritQte(st)) {
      st.gritPending = gritSpec(st);
      return st;
    }
    if (!st.over) settleTeams(st);
    if (!st.over && st.tamerIn) st.tamerStep = 'buff';
    if (!st.over && (acted.me || acted.foe || a.kind === 'switch' || a.kind === 'ball')) st.round++;
    if (st.over && !st.result) {
      var draw = st.meTeam.every(function (b) { return b.hp <= 0; }) && st.foeTeam.every(function (b) { return b.hp <= 0; });
      st.result = draw ? '平局' : (st.foe.hp <= 0 ? '胜' : '负');
    }
    if (st.over) st.log.push({ round: st.round, kind: 'end', text: '对战结束：' + st.result });
    return st;
  };

  var checkDown = function (st) {
    if (st.phaseLocked) { st.foe.hp = Math.max(1, st.foe.hp); st.foe.down = false; }
    if (st.me.hp <= 0 && !st.me.down) {
      st.me.down = true;
      if (st.foe.defeated.indexOf(st.meIndex) < 0) st.foe.defeated.push(st.meIndex);
      st.log.push({ round: st.round, kind: 'down', text: st.me.nick + ' 倒下了' });
    }
    if (st.foe.hp <= 0 && !st.foe.down) {
      st.foe.down = true;
      if (st.me.defeated.indexOf(st.foeIndex) < 0) st.me.defeated.push(st.foeIndex);
      st.log.push({ round: st.round, kind: 'down', text: st.foe.nick + ' 倒下了' });
    }
  };

  // 一侧出手：命中判定 → 伤害 → 状态
  var doSide = function (st, who, mv, rnd) {
    var atk = who === 'me' ? st.me : st.foe;
    var def = who === 'me' ? st.foe : st.me;
    var guardOther = (who === 'me' ? st.foe : st.me).guard;
    var mayDisobey = who === 'me' || (canTamerJoin(st) && atk.bond != null && atk.bond < 40);
    if (mayDisobey && rnd() < misfits(atk.bond)) {
      var roll = rnd();
      if (roll < 0.34) {
        var strong = atk.moves.slice().sort(function (x, y) { return (POWER[y.tier] || 0) - (POWER[x.tier] || 0); })[0];
        st.log.push({ round: st.round, kind: 'disobey', text: '违令：' + atk.nick + ' 没听，自己扑上去用 ' + strong.name });
        keyOf(st, '第' + st.round + '回合 违令：' + atk.nick + ' 自己扑上去用 ' + strong.name);
        mv = strong;
      } else if (roll < 0.67) {
        st.log.push({ round: st.round, kind: 'disobey', text: '违令：' + atk.nick + ' 站在原地没动' });
        keyOf(st, '第' + st.round + '回合 违令：' + atk.nick + ' 原地不动');
        return;
      } else {
        st.log.push({ round: st.round, kind: 'disobey', text: '违令：' + atk.nick + ' 后退了半步' });
        keyOf(st, '第' + st.round + '回合 违令：' + atk.nick + ' 后退半步');
        return;
      }
    }

    if (atk.hp <= 0) return;
    var cost = (who === 'me' && atk.gritBoost) ? 0 : (COST[mv.tier] || 5);
    atk.hp = clamp(atk.hp - cost, hpFloor(st, who), 100);

    var hitMod = who === 'me' ? st.hitMod.me : (st.hitMod.foe + (st.tamerBuff === 'disrupt' ? -25 : 0));
    var sure = (who === 'me' && atk.sureHit);
    var rate = sure ? 100 : hitRate({ fatigue: atk.fatigue, hitMod: hitMod });
    if (!(sure || rnd() * 100 < rate)) {
      st.log.push({ round: st.round, kind: 'miss', text: atk.nick + ' 的 ' + mv.name + ' 落空' });
      if (who === 'me') { atk.sureHit = false; atk.gritBoost = false; atk.tamerCrit = false; }
      return;
    }
    if (st.lastExchange !== st.round) {
      st.lastExchange = st.round;
      st.effectiveTurns = (st.effectiveTurns || 0) + 1;
    }

    var critRoll = rnd();
    var crit = critRoll < 0.06 || (who === 'me' && !!atk.tamerCrit);
    var boost = (who === 'me' && atk.syncHit) ? 2 : (atk.boost || 1);
    if (who === 'me' && atk.gritBoost) boost *= 1.5;
    if (who === 'me' && st.tamerBuff === 'surge') boost *= 1.5;
    if (who === 'me' && st.foeTamerIn && st.round % 2 === 0) boost *= 0.85;
    if (who === 'foe' && st.foeTamerIn && st.round % 2 === 1) boost *= 1.15;
    if (who === 'foe' && st.tamerBuff === 'guard') boost *= 0.5;
    var r = damageOf({
      move: mv, attackerStage: atk.stage, defenderStage: def.stage,
      attackerLevel: atk.level, defenderLevel: def.level, attackerGrowth: atk.growth,
      attackerTypes: atk.types, defenderTypes: def.types, chart: st.chart || (root.P12BattleEngine && root.P12BattleEngine.chart),
      field: st.field, fieldTypes: st.fieldTypes, crit: crit, guard: guardOther, boost: boost, rnd: rnd()
    });
    var beforeHp = def.hp;
    if (beforeHp - r.dmg <= 0) def.lastOverkill = Math.max(0, r.dmg - beforeHp);
    def.hp = clamp(def.hp - r.dmg, hpFloor(st, who === 'me' ? 'foe' : 'me'), 100);
    r.dmg = beforeHp - def.hp;
    if (who === 'me' && r.dmg > 0) st.grit = clamp((st.grit || 0) + 10 + Math.round(r.dmg * 0.2), 0, 100);
    if (who === 'foe' && r.dmg > 0) {
      st.grit = clamp((st.grit || 0) + 14 + Math.round(r.dmg * 0.45), 0, 100);
      if (st.tamerBuff === 'guard' && (!st.tamerHurt || st.tamerHurt === '无')) {
        st.tamerHurt = '轻伤';
        st.log.push({ round: st.round, kind: 'tamer', text: '你替 ' + st.me.nick + ' 卸去大半冲击，手臂擦伤挂彩！' });
        keyOf(st, '第' + st.round + '回合 驯兽师肉身替挡挂彩');
      }
    }
    if (who === 'me' && atk.boost) atk.boost = null; // 借地形的加成只管下一招，用掉就没了
    if (who === 'me' && atk.syncHit) atk.syncHit = false;
    if (who === 'me') { atk.sureHit = false; atk.gritBoost = false; atk.tamerCrit = false; }
    var terrainTag = r.dmg > 0 && r.terrainApplied ? (r.terrainFactor > 1 ? '地形+' : '地形−') : '';
    var damageText = atk.nick + ' 的 ' + mv.name + '：' + def.nick + ' −' + r.dmg + '%';
    var suffix = (crit ? '（会心）' : '') + (r.typeEff >= 2 ? '（' + effWord(r.typeEff) + '）' : (r.typeEff < 1 ? '（' + effWord(r.typeEff) + '）' : ''));
    var txt = damageText + (terrainTag ? '（' + terrainTag + '）' : '') + suffix;
    st.log.push({ round: st.round, kind: 'hit', text: txt, damageText: damageText, suffix: suffix,
      side: who, damage: r.dmg, terrain: r.terrain, terrainFactor: r.terrainFactor, terrainTag: terrainTag,
      moveType: mv.type || '一般', moveTier: mv.tier || '中', moveName: mv.name || '', crit: !!crit, typeEff: r.typeEff });
    if (terrainTag && !st.terrainEvent) {
      st.terrainEvent = { round: st.round, terrain: r.terrain, text: '第' + st.round + '回合 ' + mv.name + ' 受' + TERRAIN[r.terrain].name + (r.terrainFactor > 1 ? '加强' : '削弱') };
      keyOf(st, st.terrainEvent.text);
    }
    if (crit) keyOf(st, '第' + st.round + '回合 ' + mv.name + ' 会心');
    if (r.typeEff >= 2) keyOf(st, '第' + st.round + '回合 ' + mv.name + ' 效果拔群');
    if (def.hp <= 0) keyOf(st, '第' + st.round + '回合 ' + mv.name + ' 收尾');
    if (mv.tier === '绝') atk.fatigue += 8;
  };

  // 对手选招：按打法加权，克制招 70% 优先，血少考虑换兽
  var pickFoeMove = function (st, rnd) {
    var foe = st.foe;
    var scored = foe.moves.map(function (m) {
      var eff = effOf(st.chart || (root.P12BattleEngine && root.P12BattleEngine.chart), m.type, st.me.types);
      var w = 1;
      if (foe.style === '抢攻') w = ({ '轻': 2, '中': 3, '重': 4, '绝': 3, '状态': 1, '防守': 1 })[m.tier] || 1;
      else if (foe.style === '稳守') w = ({ '轻': 2, '中': 2, '重': 2, '绝': 1, '状态': 2, '防守': 5 })[m.tier] || 1;
      else if (foe.style === '消耗') w = ({ '轻': 2, '中': 2, '重': 1, '绝': 1, '状态': 6, '防守': 2 })[m.tier] || 1;
      else if (foe.style === '控场') w = ({ '轻': 2, '中': 2, '重': 1, '绝': 1, '状态': 5, '防守': 3 })[m.tier] || 1;
      if (eff >= 2) w *= 3;
      if (eff === 0) w *= 0.05;
      return { m: m, w: w, eff: eff };
    });
    var best = scored.slice().sort(function (x, y) { return y.eff - x.eff; })[0];
    if (best && best.eff >= 2 && rnd() < 0.7) return best.m;
    var total = scored.reduce(function (s, x) { return s + x.w; }, 0);
    var roll = rnd() * total;
    for (var i = 0; i < scored.length; i++) { roll -= scored[i].w; if (roll <= 0) return scored[i].m; }
    return scored[0].m;
  };

  // ---------- 战报胶囊 ----------
  var report = function (st, before) {
    var prior = before || {}, my = st.meTeam || [st.me], foes = st.foeTeam || [st.foe];
    var key = st.key.slice(-3).map(function (k) { return k.text; });
    if (!key.length) key = st.log.filter(function (x) { return x.kind === 'hit'; }).slice(-1).map(function (x) { return '第' + x.round + '回合 ' + x.text; });
    // 首次地形效果必须出现在战报，仍保持最多3条关键。
    if (st.terrainEvent) key = [st.terrainEvent.text].concat(key.filter(function (x) { return x !== st.terrainEvent.text; }).slice(-2));
    var won = /^胜/.test(st.result || ''), surrendered = /认输/.test(st.result || '');
    var rewarded = st.over && st.result !== '逃脱' && !surrendered && (st.effectiveTurns || 0) >= 1;
    function account(b, i, enemy) {
      var entered = b.entered == null ? i === 0 : b.entered, opponents = enemy ? my : foes;
      var victory = st.result !== '平局' && (enemy ? !won : won);
      var factor = victory ? 15 : (surrendered && !enemy ? 2 : 5);
      var exp = 0, ranks = phaseRank(b.stage), faced = b.faced || [0], defeated = b.defeated || [];
      if (entered && rewarded) faced.forEach(function (index) {
        var foe = opponents[index]; if (!foe) return;
        var higher = phaseRank(foe.stage), multiplier = ranks != null && higher === ranks + 1 ? 1.5 : 1;
        exp += (levelOf(foe.startLevel == null ? foe.level : foe.startLevel) * factor + (defeated.indexOf(index) >= 0 ? levelOf(foe.startLevel == null ? foe.level : foe.startLevel) * 5 : 0)) * multiplier;
      });
      exp = Math.floor(exp);
      var growth = entered && rewarded ? (victory ? 4 : 2) : 0;
      var startGrowth = b.startGrowth == null ? +b.growth || 0 : b.startGrowth;
      var growthEnd = clamp(startGrowth + growth, 0, 100);
      var startLevel = b.startLevel == null ? levelOf(b.level) : b.startLevel;
      var progression = advanceLevel({ stage: b.stage, level: startLevel, exp: b.startExp == null ? b.exp : b.startExp }, exp);
      var hpStart = b.startHp == null ? (enemy ? prior.foeHp : prior.meHp) : b.startHp;
      if (hpStart == null) hpStart = b.maxHp;
      var fatigueStart = b.startFatigue == null ? (!enemy && prior.fatigue != null ? prior.fatigue : 0) : b.startFatigue;
      var injury = !entered ? (b.injury || '无') : b.hp < 30 ? '重伤' : (b.hp < 70 ? '轻伤' : '无');
      var injuries = ['无','轻伤','重伤','濒死'];
      if (injuries.indexOf(b.injury) > injuries.indexOf(injury)) injury = b.injury;
      var bond = entered && rewarded ? (victory ? 2 : 1) + (enemy ? 0 : (+b.bondBonus || 0)) : 0;
      return {
        '队伍位置': b.sourceIndex == null ? i : b.sourceIndex, '昵称': b.nick, '物种': b.species || b.nick, '阶段': b.stage, '出场': entered,
        '体力': hpStart + '→' + b.hp, '伤势': injury, '疲劳': '+' + Math.max(0, b.fatigue - fatigueStart), '疲劳终值': b.fatigue,
        '经验': '+' + exp, '经验增量': exp, '经验当前': progression.exp, '升级所需': progression.expNeed,
        'Lv': progression.level, '战前Lv': startLevel, '瓶颈': progression.bottleneck,
        '成长': '+' + (growthEnd - startGrowth), '成长终值': growthEnd,
        '羁绊': '+' + bond, '羁绊终值': clamp((+b.bond || 0) + bond, 0, 100), '倒下': b.hp <= 0
      };
    }
    var accounts = my.map(function (b, i) { return account(b, i, false); });
    var upgrades = accounts.filter(function (b) { return b['Lv'] > b['战前Lv']; }).map(function (b) { return { '异兽': b['昵称'], '从': b['战前Lv'], '到': b['Lv'] }; });
    var out = {
      '结算ID': st.settlementId, '名称': st.name, '结果': st.result || '负', '回合': Math.max(1, st.round - (st.over ? 0 : 1)), '关键': key, '地形': terrainOf(st.field),
      '我方': accounts, '对方': foes.map(function (b, i) { return account(b, i, true); }),
      '同调': !!st.syncUsed, '道具': st.items.slice(), '背包': (st.bag || []).map(function (b) { return { name: b.name, qty: b.qty == null ? null : b.qty }; }),
      '升级': upgrades, '升级块': upgrades.map(function (b) { return '[升级]' + JSON.stringify(b) + '[/升级]'; }),
      '结契': st.capture ? '成功' : '无', '新异兽': st.capture ? Object.assign({}, st.capture) : null,
      '备注': (st.notes || []).slice()
    };
    if (st.gritRevives > 0) out['燃魂再起'] = st.gritRevives;
    if (st.tamerIn) out['驯兽师参战'] = { '我方下场': true, '对方下场': !!st.foeTamerIn, '驯兽师挂彩': st.tamerHurt || '无' };
    return out;
  };

  var toBlock = function (obj) { return '[对战结算]' + JSON.stringify(obj) + '[/对战结算]'; };

  var api = {
    PHASE: PHASE, POWER: POWER, COST: COST, MOVES: MOVES,
    TERRAIN: TERRAIN, terrainOf: terrainOf, terrainFactor: terrainFactor, terrainLabel: terrainLabel,
    phaseRank: phaseRank, phaseCoef: phaseCoef, lookupMove: lookupMove, normMove: normMove, effOf: effOf, effWord: effWord,
    damageOf: damageOf, hitRate: hitRate, misfits: misfits, cmdRate: cmdRate,
    init: init, act: act, report: report, toBlock: toBlock,
    canTamerJoin: canTamerJoin, canGritQte: canGritQte, gritSpec: gritSpec, gritRevive: gritRevive, gritFail: gritFail,
    levelCap: levelCap, advanceLevel: advanceLevel, evolutionReady: evolutionReady, afterEvolution: afterEvolution,
    recoveryEffect: recoveryEffect, captureRate: captureRate, reorderTeam: reorderTeam,
    chart: null, // 由装载方塞 type-chart
    setChart: function (c) { api.chart = c; }
  };
  root.P12BattleEngine = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

;
// hook/battle/vfx.js — 60fps Canvas 21 属性独立专属特效引擎（P12BattleVFX × 6 档招式）
// 兼容纯 Node 单测环境（无 DOM / 无 Canvas 2D / 无 rAF 时自动安全降级 no-op）。
(function (root) {
  'use strict';

  var ALL_21_TYPES = [
    { type: '一般', move: '动能冲撞', palette: ['#FFFFFF', '#E2E8F0', '#F2D594'], accent: '#E2E8F0' },
    { type: '火', move: '螺旋爆焰', palette: ['#FEF08A', '#FB923C', '#EF4444'], accent: '#FB923C' },
    { type: '水', move: '潮汐水龙柱', palette: ['#E0F7FF', '#38BDF8', '#0284C7'], accent: '#38BDF8' },
    { type: '草', move: '旋风飞叶刃', palette: ['#DCFCE7', '#4ADE80', '#16A34A'], accent: '#4ADE80' },
    { type: '电', move: '九霄落雷', palette: ['#FFFFFF', '#FEF08A', '#FACC15'], accent: '#FACC15' },
    { type: '冰', move: '霜刃极裂', palette: ['#FFFFFF', '#7DEAFF', '#38BDF8'], accent: '#7DEAFF' },
    { type: '格斗', move: '赤阳裂拳', palette: ['#FEE2E2', '#F97316', '#DC2626'], accent: '#EF4444' },
    { type: '毒', move: '腐雾毒泡弹', palette: ['#F3E8FF', '#C084FC', '#7E22CE'], accent: '#A855F7' },
    { type: '地面', move: '震岳地裂', palette: ['#FEF3C7', '#D97706', '#92400E'], accent: '#D97706' },
    { type: '飞行', move: '双镰疾风刃', palette: ['#FFFFFF', '#BAE6FD', '#67E8F9'], accent: '#67E8F9' },
    { type: '超能力', move: '星环念力波', palette: ['#FCE7F3', '#E879F9', '#9333EA'], accent: '#E879F9' },
    { type: '虫', move: '蜂群针雨', palette: ['#ECFCCB', '#A3E635', '#4D7C0F'], accent: '#A3E635' },
    { type: '岩石', move: '陨岩崩落', palette: ['#F5F5F4', '#A8A29E', '#78716C'], accent: '#A8A29E' },
    { type: '幽灵', move: '鬼火噬影', palette: ['#E0E7FF', '#818CF8', '#312E81'], accent: '#818CF8' },
    { type: '龙', move: '双螺旋龙息', palette: ['#7DEAFF', '#6366F1', '#F2D594'], accent: '#38BDF8' },
    { type: '恶', move: '暗影裂爪', palette: ['#FCA5A5', '#991B1B', '#1E1B4B'], accent: '#F43F5E' },
    { type: '钢', move: '十字合金斩', palette: ['#FFFFFF', '#CBD5E1', '#64748B'], accent: '#CBD5E1' },
    { type: '妖精', move: '星瀑幻光', palette: ['#FFFFFF', '#FBCFE8', '#F472B6'], accent: '#F472B6' },
    { type: '机械', move: '锁定聚焦激光', palette: ['#FFFFFF', '#22D3EE', '#F43F5E'], accent: '#22D3EE' },
    { type: '侵蚀', move: '故障裂隙波', palette: ['#99F6E4', '#14B8A6', '#0F172A'], accent: '#2DD4BF' },
    { type: '噬血', move: '血月回流斩', palette: ['#FFE4E6', '#F43F5E', '#881337'], accent: '#E11D48' }
  ];
  var TYPE_FX_MAP = {};
  for (var ti = 0; ti < ALL_21_TYPES.length; ti++) TYPE_FX_MAP[ALL_21_TYPES[ti].type] = ALL_21_TYPES[ti];

  var TIER_CFG = {
    '轻': { scale: 0.72, count: 0.7, width: 0.75, rings: 1, shake: 'none' },
    '中': { scale: 0.95, count: 1.0, width: 1.0, rings: 1, shake: 'sm' },
    '重': { scale: 1.18, count: 1.35, width: 1.28, rings: 2, shake: 'sm' },
    '绝': { scale: 1.52, count: 2.0, width: 1.65, rings: 3, shake: 'lg' },
    '防守': { scale: 1.0, count: 1.0, width: 1.0, rings: 1, shake: 'none' },
    '状态': { scale: 1.0, count: 1.0, width: 1.0, rings: 2, shake: 'none' }
  };

  var stage = null;
  var cv = null;
  var ctx = null;
  var ro = null;
  var rafId = 0;
  var W = 1, H = 1, dpr = 1;
  var lastBurstAt = 0;
  var ambient = [];
  var particles = [];
  var rings = [];
  var beams = [];
  var slashes = [];
  var crescents = [];
  var bolts = [];
  var projectiles = [];
  var reticles = [];
  var cracks = [];
  var shields = [];
  var flashes = [];
  var speedlines = [];
  var pendingTimers = [];
  var animTimers = typeof WeakMap === 'function' ? new WeakMap() : null;

  var nowMs = function () {
    return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  };
  var hasDom = function () {
    return typeof document !== 'undefined' && typeof requestAnimationFrame === 'function';
  };
  var normType = function (t) {
    return String(t || '一般').trim().replace(/属性$/, '') || '一般';
  };

  function later(fn, ms) {
    var id = setTimeout(function () {
      var idx = pendingTimers.indexOf(id);
      if (idx >= 0) pendingTimers.splice(idx, 1);
      try { fn(); } catch (e) {}
    }, ms);
    pendingTimers.push(id);
    return id;
  }

  function clearTimers() {
    while (pendingTimers.length) clearTimeout(pendingTimers.pop());
  }

  function spriteElOf(side) {
    if (!stage || !stage.querySelector) return null;
    if (side && typeof side === 'object' && side.classList) return side;
    var s = side === 'foe' ? 'foe' : 'me';
    return stage.querySelector('.pn.' + s + ' .beast') || null;
  }

  function triggerAnim(el, cls, clearList, ms) {
    if (!el || !el.classList) return;
    if (animTimers) {
      var prev = animTimers.get(el);
      if (prev) clearTimeout(prev);
    }
    for (var i = 0; i < clearList.length; i++) el.classList.remove(clearList[i]);
    void el.offsetWidth;
    el.classList.add(cls);
    var tid = setTimeout(function () {
      try { el.classList.remove(cls); } catch (e) {}
      if (animTimers && animTimers.get(el) === tid) animTimers.delete(el);
    }, ms);
    if (animTimers) animTimers.set(el, tid);
  }

  function clearSpriteAnims() {
    if (!stage || !stage.querySelectorAll) return;
    stage.querySelectorAll('.anim-hit, .anim-lunge-me, .anim-lunge-foe').forEach(function (el) {
      if (animTimers) {
        var prev = animTimers.get(el);
        if (prev) { clearTimeout(prev); animTimers.delete(el); }
      }
      el.classList.remove('anim-hit', 'anim-lunge-me', 'anim-lunge-foe');
    });
    stage.classList.remove('fx-shake-sm', 'fx-shake-lg');
  }

  function resize() {
    if (!stage || !cv || !ctx) return;
    var r = stage.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return;
    dpr = Math.min((typeof window !== 'undefined' && window.devicePixelRatio) || 1, 2);
    W = r.width; H = r.height;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initAmbient() {
    if (ambient.length) return;
    for (var i = 0; i < 34; i++) {
      ambient.push({
        x: Math.random(), y: Math.random(),
        r: 1.1 + Math.random() * 2.2,
        vx: -0.012 - Math.random() * 0.018,
        vy: 0.022 + Math.random() * 0.035,
        a: 0.22 + Math.random() * 0.45
      });
    }
  }

  function centerOf(sideOrEl) {
    var el = spriteElOf(sideOrEl);
    if (!stage || !el || !el.getBoundingClientRect) {
      return sideOrEl === 'foe' ? { x: W * 0.72, y: H * 0.38 } : { x: W * 0.28, y: H * 0.62 };
    }
    var sr = stage.getBoundingClientRect();
    var r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) {
      return sideOrEl === 'foe' ? { x: W * 0.72, y: H * 0.38 } : { x: W * 0.28, y: H * 0.62 };
    }
    return { x: r.left - sr.left + r.width * 0.5, y: r.top - sr.top + r.height * 0.48 };
  }

  function shake(mode) {
    if (!stage || !mode || mode === 'none') return;
    var big = mode === 'lg' || mode === true;
    stage.classList.remove('fx-shake-sm', 'fx-shake-lg');
    void stage.offsetWidth;
    stage.classList.add(big ? 'fx-shake-lg' : 'fx-shake-sm');
    later(function () { if (stage) stage.classList.remove('fx-shake-sm', 'fx-shake-lg'); }, big ? 440 : 260);
  }

  function addRing(x, y, c, maxR, ryRatio, lw) {
    rings.push({ x: x, y: y, r: 10, maxR: maxR, c: c, ryRatio: ryRatio == null ? 0.56 : ryRatio, lw: lw || 4, life: 1 });
  }
  function addFlash(c, alpha) {
    flashes.push({ c: c, alpha: alpha == null ? 0.22 : alpha, life: 1 });
  }

  function burst(x, y, colors, count, speed, opts) {
    lastBurstAt = nowMs();
    var o = opts || {};
    var shape = o.shape || 'dot';
    var grav = o.grav == null ? 0.12 : o.grav;
    var decayBase = o.decay == null ? 0.018 : o.decay;
    for (var i = 0; i < count; i++) {
      var ang = o.angle != null ? (o.angle + (Math.random() - 0.5) * (o.spread || 1.2)) : Math.random() * Math.PI * 2;
      var spd = (0.32 + Math.random() * 0.88) * speed;
      particles.push({
        x: x + (Math.random() - 0.5) * (o.jitter || 10),
        y: y + (Math.random() - 0.5) * (o.jitter || 10),
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd + (o.vyBias == null ? -0.5 : o.vyBias),
        r: (o.rMin || 2.4) + Math.random() * (o.rSpan || 4.8),
        life: 1,
        decay: decayBase + Math.random() * 0.016,
        c: colors[i % colors.length],
        shape: o.shapes ? o.shapes[i % o.shapes.length] : (shape === 'mixed' ? (i % 3 === 0 ? 'shard' : 'dot') : shape),
        grav: grav,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.24,
        homing: o.homing || null
      });
    }
  }

  function makeBolt(x1, y1, x2, y2, c, width, jagged, depth) {
    var d = depth || 0, j = jagged || 34;
    var segs = d === 0 ? 11 : 6;
    var pts = [{ x: x1, y: y1 }];
    for (var i = 1; i < segs; i++) {
      var t = i / segs;
      pts.push({
        x: x1 + (x2 - x1) * t + (Math.random() - 0.5) * j * (1 - Math.abs(t - 0.5) * 0.4),
        y: y1 + (y2 - y1) * t + (Math.random() - 0.5) * (j * 0.35)
      });
    }
    pts.push({ x: x2, y: y2 });
    bolts.push({ pts: pts, c: c, width: width, life: 1 });
    if (d === 0) {
      for (var k = 2; k < segs - 2; k += 2) {
        var p = pts[k];
        var ang = Math.PI * 0.5 + (Math.random() > 0.5 ? 0.55 : -0.55) + (Math.random() - 0.5) * 0.3;
        var len = 46 + Math.random() * 72;
        makeBolt(p.x, p.y, p.x + Math.cos(ang) * len, p.y + Math.sin(ang) * len, c, width * 0.48, 22, 1);
      }
    }
  }

  function makeCracks(x, y, c1, c2, branches, radius, glitch) {
    var lines = [];
    for (var i = 0; i < branches; i++) {
      var ang = (i / branches) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
      var pts = [{ x: x, y: y }];
      var cx = x, cy = y;
      var steps = glitch ? 6 : 5;
      for (var s = 1; s <= steps; s++) {
        var stepLen = (radius / steps) * (0.8 + Math.random() * 0.5);
        var jitter = glitch ? (Math.random() - 0.5) * 0.9 : (Math.random() - 0.5) * 0.48;
        cx += Math.cos(ang + jitter) * stepLen;
        cy += Math.sin(ang + jitter) * stepLen * (glitch ? 0.85 : 0.48);
        pts.push({ x: cx, y: cy });
      }
      lines.push(pts);
    }
    cracks.push({ lines: lines, c1: c1, c2: c2, glitch: !!glitch, life: 1 });
  }

  function hitTarget(dstSide, dst, cfg, cols, ringR) {
    var el = spriteElOf(dstSide);
    if (el) triggerAnim(el, 'anim-hit', ['anim-hit', 'anim-lunge-me', 'anim-lunge-foe'], 340);
    for (var i = 0; i < cfg.rings; i++) {
      (function (idx) {
        later(function () { addRing(dst.x, dst.y, cols[idx % cols.length], (ringR || 128) * cfg.scale * (0.78 + idx * 0.28)); }, idx * 55);
      })(i);
    }
    shake(cfg.shake);
  }

  function spawnFloatDmg(sideOrEl, text, tone) {
    if (!stage || typeof document === 'undefined' || !text) return;
    var p = centerOf(sideOrEl);
    var div = document.createElement('div');
    div.className = 'p12-dmg-float' + (tone ? ' tone-' + tone : '');
    div.textContent = String(text);
    div.style.left = Math.round(p.x) + 'px';
    div.style.top = Math.round(Math.max(24, p.y - 44)) + 'px';
    stage.appendChild(div);
    setTimeout(function () { if (div.parentNode) div.remove(); }, 860);
  }

  function playCaptureArc(success) {
    if (!ctx) return;
    resize();
    var src = centerOf('me'), dst = centerOf('foe');
    lastBurstAt = nowMs();
    projectiles.push({ kind: 'ball', x: src.x, y: src.y, sx: src.x, sy: src.y - 16, tx: dst.x, ty: dst.y, t: 0, dur: 0.42, r: 16, cols: ['#FF4D4F', '#FFFFFF', '#7DEAFF'], arc: -115 });
    later(function () {
      if (success) {
        addRing(dst.x, dst.y, '#F2D594', 155, 0.72, 5);
        burst(dst.x, dst.y, ['#F2D594', '#7DEAFF', '#FFFFFF'], 44, 6.8, { shape: 'star', grav: -0.02, rMin: 4, rSpan: 6 });
        spawnFloatDmg('foe', '★ 结契成功!', 'gold');
      } else {
        addRing(dst.x, dst.y, '#FB7185', 110, 0.7, 4);
        burst(dst.x, dst.y, ['#FB7185', '#FFFFFF'], 24, 5.5, { shape: 'shard' });
        spawnFloatDmg('foe', '挣脱!', 'crit');
      }
    }, 410);
  }

  function playTypeSkill(type, tier, fromMe) {
    var normT = normType(type);
    var spec = TYPE_FX_MAP[normT] || TYPE_FX_MAP['一般'];
    var tKey = tier && TIER_CFG[tier] ? tier : '中';
    var cfg = TIER_CFG[tKey];
    lastBurstAt = nowMs();
    if (!ctx || !stage) return spec;

    resize();
    var cols = spec.palette;
    var srcSide = fromMe === false ? 'foe' : 'me';
    var dstSide = fromMe === false ? 'me' : 'foe';
    var srcEl = spriteElOf(srcSide);
    var src = centerOf(srcSide);
    var dst = centerOf(dstSide);
    var dir = fromMe === false ? -1 : 1;
    var n = function (base) { return Math.max(4, Math.round(base * cfg.count)); };

    if (tKey === '防守') {
      shields.push({ x: src.x, y: src.y + 6, r: Math.min(W, H) * 0.18, c: cols[1], cCore: cols[0], kind: 'hex', life: 1 });
      burst(src.x, src.y + 42, cols, 22, 3.6, { shape: 'shard', angle: -Math.PI / 2, spread: 1.5, grav: -0.05, vyBias: -1.4 });
      addRing(src.x, src.y + 52, cols[0], 115, 0.36, 3.5);
      return spec;
    }
    if (tKey === '状态') {
      shields.push({ x: src.x, y: src.y + 10, r: Math.min(W, H) * 0.16, c: cols[1], cCore: cols[0], kind: 'buff', life: 1 });
      addRing(src.x, src.y + 58, cols[1], 130, 0.34, 4);
      later(function () { addRing(src.x, src.y + 20, cols[0], 110, 0.32, 3); }, 120);
      later(function () { addRing(src.x, src.y - 22, cols[2], 95, 0.30, 2.5); }, 240);
      burst(src.x, src.y + 50, cols, 26, 3.8, { shape: 'star', angle: -Math.PI / 2, spread: 1.8, grav: -0.08, vyBias: -2.0, decay: 0.015 });
      return spec;
    }

    if (srcEl) {
      triggerAnim(srcEl, fromMe === false ? 'anim-lunge-foe' : 'anim-lunge-me', ['anim-lunge-me', 'anim-lunge-foe', 'anim-hit'], 430);
    }
    if (tKey === '绝') {
      addFlash(cols[1], 0.24);
      addRing(src.x, src.y, cols[0], 140 * cfg.scale, 0.85, 5);
    }

    switch (normT) {
      case '一般': {
        for (var i = 0; i < 6 + (tKey === '绝' ? 5 : 0); i++) {
          speedlines.push({ x: src.x + (Math.random() - 0.5) * 40, y: src.y + (Math.random() - 0.5) * 90, tx: dst.x + dir * 24, ty: dst.y + (Math.random() - 0.5) * 70, c: i % 2 ? '#FFFFFF' : '#F2D594', w: (2.5 + Math.random() * 3) * cfg.width, life: 1 });
        }
        projectiles.push({ kind: 'tackle', x: src.x, y: src.y, sx: src.x, sy: src.y, tx: dst.x, ty: dst.y, t: 0, dur: 0.22, r: 24 * cfg.scale, cols: cols, arc: -18 });
        later(function () { hitTarget(dstSide, dst, cfg, cols, 130); burst(dst.x, dst.y, cols, n(26), 7.2 * cfg.scale, { shape: 'spark' }); addRing(dst.x, dst.y, '#FFFFFF', 95 * cfg.scale, 0.9, 5); }, 160);
        break;
      }
      case '火': {
        var orbs = tKey === '绝' ? 4 : (tKey === '重' ? 3 : (tKey === '中' ? 2 : 1));
        for (var fi = 0; fi < orbs; fi++) {
          (function (idx) {
            later(function () { projectiles.push({ kind: 'fireball', x: src.x, y: src.y, sx: src.x, sy: src.y - 10, tx: dst.x + (Math.random() - 0.5) * 26, ty: dst.y + (Math.random() - 0.5) * 26, t: 0, dur: 0.28, r: (16 + idx * 3) * cfg.scale, cols: cols, arc: -42 + idx * 28, trail: [] }); }, idx * 65);
          })(fi);
        }
        later(function () { hitTarget(dstSide, dst, cfg, cols, 145); addRing(dst.x, dst.y, '#FB923C', 115 * cfg.scale, 0.65, 6); burst(dst.x, dst.y, ['#FEF08A', '#FB923C', '#EF4444', '#FFFFFF'], n(34), 6.8 * cfg.scale, { shape: 'dot', grav: -0.06, vyBias: -1.8, rMin: 3.5, rSpan: 6.5 }); burst(dst.x, dst.y, ['#FEF08A', '#FB923C'], n(16), 8.2 * cfg.scale, { shape: 'spark', grav: 0.08 }); }, 210);
        break;
      }
      case '水': {
        beams.push({ style: 'wave', x1: src.x, y1: src.y, x2: dst.x, y2: dst.y, w: 30 * cfg.width, c: '#0284C7', c2: '#E0F7FF', life: 1.05 });
        later(function () { hitTarget(dstSide, dst, cfg, cols, 140); burst(dst.x, dst.y, ['#E0F7FF', '#38BDF8', '#0284C7'], n(30), 6.5 * cfg.scale, { shape: 'bubble', grav: 0.14, vyBias: -2.6, rMin: 4, rSpan: 8 }); burst(dst.x, dst.y, ['#FFFFFF', '#7DEAFF'], n(20), 7.0 * cfg.scale, { shape: 'dot', grav: 0.2 }); }, 145);
        break;
      }
      case '草': {
        var lcnt = tKey === '绝' ? 12 : (tKey === '重' ? 8 : (tKey === '中' ? 6 : 4));
        for (var li = 0; li < lcnt; li++) {
          (function (idx) {
            later(function () { projectiles.push({ kind: 'leaf', x: src.x, y: src.y, sx: src.x, sy: src.y + (Math.random() - 0.5) * 40, tx: dst.x + (Math.random() - 0.5) * 38, ty: dst.y + (Math.random() - 0.5) * 38, t: 0, dur: 0.28 + Math.random() * 0.08, r: 12 * cfg.scale, cols: cols, arc: (idx % 2 ? -1 : 1) * (48 + Math.random() * 34), rot: Math.random() * 6 }); }, idx * 32);
          })(li);
        }
        later(function () { hitTarget(dstSide, dst, cfg, cols, 125); burst(dst.x, dst.y, ['#DCFCE7', '#4ADE80', '#16A34A', '#FDE68A'], n(26), 5.6 * cfg.scale, { shape: 'leaf', grav: 0.05, rMin: 5, rSpan: 5 }); }, 190);
        break;
      }
      case '电': {
        var strikes = tKey === '绝' ? 3 : (tKey === '重' ? 2 : 1);
        for (var ei = 0; ei < strikes; ei++) {
          (function (idx) {
            later(function () {
              var ox = (idx - (strikes - 1) / 2) * 38;
              makeBolt(dst.x + ox * 0.7 + (Math.random() - 0.5) * 60, 0, dst.x + ox, dst.y + 18, '#FEF08A', 7.5 * cfg.width, 38, 0);
              if (idx === 0) addFlash('#FEF08A', tKey === '绝' ? 0.26 : 0.14);
              burst(dst.x + ox, dst.y, ['#FFFFFF', '#FEF08A', '#FACC15'], n(16), 8.2 * cfg.scale, { shape: 'spark', grav: 0.06 });
            }, idx * 75);
          })(ei);
        }
        later(function () { hitTarget(dstSide, dst, cfg, cols, 138); addRing(dst.x, dst.y + 38, '#FACC15', 145 * cfg.scale, 0.32, 4.5); }, 105);
        break;
      }
      case '冰': {
        var scnt = tKey === '绝' ? 5 : (tKey === '重' ? 3 : 2);
        for (var ii = 0; ii < scnt; ii++) {
          (function (idx) {
            var off = (idx - (scnt - 1) / 2) * 28;
            later(function () { slashes.push({ x1: dst.x - 102 * cfg.scale + off, y1: dst.y - 96 * cfg.scale, x2: dst.x + 98 * cfg.scale + off, y2: dst.y + 92 * cfg.scale, c: cols[idx % cols.length], w: 11 * cfg.width, life: 1 }); burst(dst.x + off * 0.4, dst.y, cols, n(12), 6.2 * cfg.scale, { shape: 'shard' }); }, idx * 58);
          })(ii);
        }
        later(function () { hitTarget(dstSide, dst, cfg, cols, 140); }, 130);
        break;
      }
      case '格斗': {
        var punches = tKey === '绝' ? 4 : (tKey === '重' ? 3 : 2);
        for (var pi = 0; pi < punches; pi++) {
          (function (idx) {
            later(function () {
              var px = dst.x + (Math.random() - 0.5) * 44, py = dst.y + (Math.random() - 0.5) * 34;
              addRing(px, py, idx % 2 ? '#F97316' : '#FFFFFF', 95 * cfg.scale, 0.9, 6);
              slashes.push({ x1: px - 58 * cfg.scale, y1: py, x2: px + 58 * cfg.scale, y2: py, c: '#FEF08A', w: 9 * cfg.width, life: 0.9 });
              slashes.push({ x1: px, y1: py - 58 * cfg.scale, x2: px, y2: py + 58 * cfg.scale, c: '#EF4444', w: 9 * cfg.width, life: 0.9 });
              burst(px, py, ['#FFFFFF', '#FDE68A', '#EF4444'], n(14), 8.6 * cfg.scale, { shape: 'spark' });
            }, idx * 85);
          })(pi);
        }
        later(function () { hitTarget(dstSide, dst, cfg, cols, 148); }, 120);
        break;
      }
      case '毒': {
        var shots = tKey === '绝' ? 5 : 3;
        for (var pdi = 0; pdi < shots; pdi++) {
          (function (idx) {
            later(function () { projectiles.push({ kind: 'poison', x: src.x, y: src.y, sx: src.x, sy: src.y, tx: dst.x + (Math.random() - 0.5) * 36, ty: dst.y + (Math.random() - 0.5) * 30, t: 0, dur: 0.28, r: 12 * cfg.scale, cols: cols, arc: -60 - idx * 10 }); }, idx * 60);
          })(pdi);
        }
        later(function () { hitTarget(dstSide, dst, cfg, cols, 128); burst(dst.x, dst.y + 12, ['#F3E8FF', '#C084FC', '#7E22CE', '#22C55E'], n(26), 3.6 * cfg.scale, { shape: 'bubble', grav: -0.09, vyBias: -1.8, rMin: 5, rSpan: 11, decay: 0.012 }); }, 200);
        break;
      }
      case '地面': {
        makeCracks(dst.x, dst.y + 58, '#FEF3C7', '#92400E', tKey === '绝' ? 10 : 7, 130 * cfg.scale, false);
        hitTarget(dstSide, dst, cfg, cols, 155);
        burst(dst.x, dst.y + 52, ['#D97706', '#92400E', '#B45309', '#FDE68A'], n(26), 7.8 * cfg.scale, { shape: 'rock', angle: -Math.PI / 2, spread: 1.5, grav: 0.28, vyBias: -3.2, rMin: 6, rSpan: 9 });
        addRing(dst.x, dst.y + 58, '#D97706', 165 * cfg.scale, 0.28, 6);
        break;
      }
      case '飞行': {
        crescents.push({ x: dst.x, y: dst.y, r: 95 * cfg.scale, ang: -0.65, arc: 2.3, w: 18 * cfg.width, c1: '#FFFFFF', c2: '#67E8F9', life: 1, spin: 0.08 });
        later(function () { crescents.push({ x: dst.x, y: dst.y, r: 108 * cfg.scale, ang: 2.4, arc: 2.3, w: 16 * cfg.width, c1: '#E0F7FF', c2: '#38BDF8', life: 1, spin: -0.08 }); }, 75);
        later(function () { hitTarget(dstSide, dst, cfg, cols, 135); burst(dst.x, dst.y, ['#FFFFFF', '#BAE6FD', '#67E8F9'], n(22), 5.8 * cfg.scale, { shape: 'feather', grav: 0.02, rMin: 5, rSpan: 6, decay: 0.013 }); }, 120);
        break;
      }
      case '超能力': {
        for (var psi = 0; psi < (tKey === '绝' ? 4 : 3); psi++) {
          (function (idx) {
            later(function () { projectiles.push({ kind: 'psyring', x: src.x, y: src.y, sx: src.x, sy: src.y, tx: dst.x, ty: dst.y, t: 0, dur: 0.34, r: (18 + idx * 7) * cfg.scale, cols: cols, arc: 0 }); }, idx * 75);
          })(psi);
        }
        later(function () { hitTarget(dstSide, dst, cfg, cols, 148); addRing(dst.x, dst.y, '#E879F9', 150 * cfg.scale, 0.9, 5); addRing(dst.x, dst.y, '#9333EA', 112 * cfg.scale, 0.45, 3.5); burst(dst.x, dst.y, ['#FCE7F3', '#E879F9', '#9333EA'], n(24), 5.2 * cfg.scale, { shape: 'star', grav: -0.02, rMin: 4, rSpan: 5 }); }, 210);
        break;
      }
      case '虫': {
        var needles = tKey === '绝' ? 16 : (tKey === '重' ? 12 : 8);
        for (var bi = 0; bi < needles; bi++) {
          (function (idx) {
            later(function () {
              var lane = (Math.random() - 0.5) * 90;
              projectiles.push({ kind: 'needle', x: src.x, y: src.y + lane * 0.4, sx: src.x, sy: src.y + lane * 0.5, tx: dst.x + (Math.random() - 0.5) * 38, ty: dst.y + (Math.random() - 0.5) * 44, t: 0, dur: 0.2, r: 10 * cfg.scale, cols: cols, arc: lane * 0.8 });
            }, idx * 24);
          })(bi);
        }
        later(function () { hitTarget(dstSide, dst, cfg, cols, 120); burst(dst.x, dst.y, ['#ECFCCB', '#A3E635', '#4D7C0F'], n(22), 6.2 * cfg.scale, { shape: 'dot', grav: 0.03 }); }, 170);
        break;
      }
      case '岩石': {
        var rocks = tKey === '绝' ? 5 : (tKey === '重' ? 3 : 2);
        for (var ri = 0; ri < rocks; ri++) {
          (function (idx) {
            later(function () {
              var ox = (Math.random() - 0.5) * 62;
              projectiles.push({ kind: 'rock', x: dst.x + ox - 90 * dir, y: -40, sx: dst.x + ox - 110 * dir, sy: -40, tx: dst.x + ox, ty: dst.y + 30, t: 0, dur: 0.26, r: (22 + Math.random() * 10) * cfg.scale, cols: cols, arc: 0, rot: Math.random() * 6 });
            }, idx * 75);
          })(ri);
        }
        later(function () { hitTarget(dstSide, dst, cfg, cols, 152); makeCracks(dst.x, dst.y + 52, '#E7E5E4', '#57534E', 6, 105 * cfg.scale, false); burst(dst.x, dst.y + 30, ['#F5F5F4', '#A8A29E', '#78716C'], n(28), 7.6 * cfg.scale, { shape: 'rock', grav: 0.25, vyBias: -2.4, rMin: 5, rSpan: 8 }); }, 220);
        break;
      }
      case '幽灵': {
        var wisps = tKey === '绝' ? 7 : 5;
        for (var gi = 0; gi < wisps; gi++) {
          var ang = (gi / wisps) * Math.PI * 2;
          projectiles.push({ kind: 'wisp', x: dst.x + Math.cos(ang) * 140, y: dst.y + Math.sin(ang) * 95, sx: dst.x + Math.cos(ang) * 140, sy: dst.y + Math.sin(ang) * 95, tx: dst.x, ty: dst.y, t: 0, dur: 0.34, r: 12 * cfg.scale, cols: cols, arc: 28 * (gi % 2 ? 1 : -1) });
        }
        later(function () { hitTarget(dstSide, dst, cfg, cols, 136); slashes.push({ x1: dst.x - 56, y1: dst.y - 68, x2: dst.x + 62, y2: dst.y + 62, c: '#312E81', w: 13 * cfg.width, life: 1 }); slashes.push({ x1: dst.x - 36, y1: dst.y - 78, x2: dst.x + 76, y2: dst.y + 44, c: '#818CF8', w: 7 * cfg.width, life: 1 }); burst(dst.x, dst.y, ['#E0E7FF', '#818CF8', '#312E81'], n(28), 5.0 * cfg.scale, { shape: 'dot', grav: -0.05 }); }, 260);
        break;
      }
      case '龙': {
        beams.push({ style: 'helix', x1: src.x, y1: src.y - 8, x2: dst.x, y2: dst.y, w: 38 * cfg.width, c: '#38BDF8', c2: '#F2D594', life: 1.2 });
        later(function () { hitTarget(dstSide, dst, cfg, cols, 165); addRing(dst.x, dst.y, '#F2D594', 175 * cfg.scale, 0.72, 5.5); burst(dst.x, dst.y, ['#7DEAFF', '#6366F1', '#F2D594', '#FFFFFF'], n(40), 8.2 * cfg.scale, { shape: 'mixed' }); }, 150);
        break;
      }
      case '恶': {
        slashes.push({ x1: dst.x - 95 * cfg.scale, y1: dst.y - 88 * cfg.scale, x2: dst.x + 95 * cfg.scale, y2: dst.y + 88 * cfg.scale, c: '#1E1B4B', w: 22 * cfg.width, life: 1.05 });
        slashes.push({ x1: dst.x - 95 * cfg.scale, y1: dst.y - 88 * cfg.scale, x2: dst.x + 95 * cfg.scale, y2: dst.y + 88 * cfg.scale, c: '#F43F5E', w: 6 * cfg.width, life: 1 });
        later(function () { slashes.push({ x1: dst.x + 95 * cfg.scale, y1: dst.y - 88 * cfg.scale, x2: dst.x - 95 * cfg.scale, y2: dst.y + 88 * cfg.scale, c: '#1E1B4B', w: 22 * cfg.width, life: 1.05 }); slashes.push({ x1: dst.x + 95 * cfg.scale, y1: dst.y - 88 * cfg.scale, x2: dst.x - 95 * cfg.scale, y2: dst.y + 88 * cfg.scale, c: '#FCA5A5', w: 6 * cfg.width, life: 1 }); hitTarget(dstSide, dst, cfg, cols, 140); burst(dst.x, dst.y, ['#FCA5A5', '#991B1B', '#1E1B4B'], n(30), 7.2 * cfg.scale, { shape: 'shard' }); }, 90);
        break;
      }
      case '钢': {
        slashes.push({ x1: dst.x - 108 * cfg.scale, y1: dst.y, x2: dst.x + 108 * cfg.scale, y2: dst.y, c: '#CBD5E1', w: 12 * cfg.width, life: 1 });
        slashes.push({ x1: dst.x, y1: dst.y - 108 * cfg.scale, x2: dst.x, y2: dst.y + 108 * cfg.scale, c: '#FFFFFF', w: 10 * cfg.width, life: 1 });
        later(function () { hitTarget(dstSide, dst, cfg, cols, 134); burst(dst.x, dst.y, ['#FFFFFF', '#E2E8F0', '#FDE68A', '#64748B'], n(32), 9.4 * cfg.scale, { shape: 'spark', grav: 0.16 }); }, 105);
        break;
      }
      case '妖精': {
        var stars = tKey === '绝' ? 14 : 9;
        for (var yi = 0; yi < stars; yi++) {
          (function (idx) {
            later(function () { projectiles.push({ kind: 'star', x: src.x, y: src.y, sx: src.x + (Math.random() - 0.5) * 40, sy: src.y - 60 + (Math.random() - 0.5) * 40, tx: dst.x + (Math.random() - 0.5) * 48, ty: dst.y + (Math.random() - 0.5) * 42, t: 0, dur: 0.34, r: (10 + Math.random() * 6) * cfg.scale, cols: cols, arc: -85 - Math.random() * 45, rot: Math.random() * 6 }); }, idx * 32);
          })(yi);
        }
        later(function () { hitTarget(dstSide, dst, cfg, cols, 145); addRing(dst.x, dst.y, '#FBCFE8', 150 * cfg.scale, 0.86, 4); burst(dst.x, dst.y, ['#FFFFFF', '#FBCFE8', '#F472B6', '#FDE68A'], n(30), 5.6 * cfg.scale, { shape: 'star', grav: 0.02, rMin: 4, rSpan: 6, decay: 0.015 }); }, 190);
        break;
      }
      case '机械': {
        reticles.push({ x: dst.x, y: dst.y, r: 96 * cfg.scale, life: 1.0 });
        later(function () { beams.push({ style: 'laser', x1: src.x, y1: src.y - 6, x2: dst.x, y2: dst.y, w: 22 * cfg.width, c: '#22D3EE', c2: '#FFFFFF', life: 0.95 }); hitTarget(dstSide, dst, cfg, cols, 128); burst(dst.x, dst.y, ['#FFFFFF', '#22D3EE', '#F43F5E', '#FDE68A'], n(28), 8.8 * cfg.scale, { shape: 'spark' }); }, 160);
        break;
      }
      case '侵蚀': {
        makeCracks(dst.x, dst.y, '#99F6E4', '#0F172A', tKey === '绝' ? 10 : 7, 138 * cfg.scale, true);
        later(function () { hitTarget(dstSide, dst, cfg, cols, 142); burst(dst.x, dst.y, ['#99F6E4', '#14B8A6', '#0F172A', '#38BDF8'], n(34), 6.2 * cfg.scale, { shape: 'pixel', grav: 0.02, rMin: 5, rSpan: 8, decay: 0.015 }); addRing(dst.x, dst.y, '#14B8A6', 142 * cfg.scale, 0.72, 4.5); }, 90);
        break;
      }
      case '噬血': {
        crescents.push({ x: dst.x, y: dst.y, r: 102 * cfg.scale, ang: -0.9, arc: 2.8, w: 20 * cfg.width, c1: '#FFE4E6', c2: '#E11D48', life: 1.05, spin: 0.14 });
        later(function () { hitTarget(dstSide, dst, cfg, cols, 138); burst(dst.x, dst.y, ['#FFE4E6', '#F43F5E', '#881337'], n(22), 6.8 * cfg.scale, { shape: 'shard' }); burst(dst.x, dst.y, ['#F43F5E', '#FFE4E6', '#FB7185'], n(18), 4.8, { shape: 'dot', grav: 0, decay: 0.008, homing: { x: src.x, y: src.y } }); }, 115);
        break;
      }
    }
    return spec;
  }

  function burstAt(sideOrEl, colorList, count) {
    lastBurstAt = nowMs();
    if (!ctx || !stage) return;
    resize();
    var p = centerOf(sideOrEl);
    burst(p.x, p.y, colorList || ['#7DEAFF', '#F2D594', '#FFFFFF'], count || 28, 6.5, { shape: 'mixed' });
    addRing(p.x, p.y, (colorList && colorList[0]) || '#7DEAFF', 135);
  }

  function drawStar(c, x, y, r) {
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = (i * Math.PI) / 5 - Math.PI / 2;
      var rad = i % 2 === 0 ? r : r * 0.44;
      var px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
  }

  function loop() {
    if (!ctx || !stage || !cv || !cv.isConnected) { rafId = 0; return; }
    ctx.clearRect(0, 0, W, H);
    var now = nowMs();

    for (var ai = 0; ai < ambient.length; ai++) {
      var a = ambient[ai];
      a.x += a.vx * 0.008; a.y += a.vy * 0.008;
      if (a.y > 1.05) { a.y = -0.05; a.x = Math.random(); }
      if (a.x < -0.05) a.x = 1.05;
      ctx.beginPath();
      ctx.fillStyle = 'rgba(255,255,255,' + a.a + ')';
      ctx.arc(a.x * W, a.y * H, a.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (var fi = flashes.length - 1; fi >= 0; fi--) {
      var fl = flashes[fi]; fl.life -= 0.065;
      if (fl.life <= 0) { flashes.splice(fi, 1); continue; }
      ctx.save(); ctx.globalAlpha = fl.alpha * fl.life;
      var fg = ctx.createRadialGradient(W * 0.5, H * 0.5, Math.min(W, H) * 0.22, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
      fg.addColorStop(0, 'transparent'); fg.addColorStop(1, fl.c);
      ctx.fillStyle = fg; ctx.fillRect(0, 0, W, H); ctx.restore();
    }

    for (var sli = speedlines.length - 1; sli >= 0; sli--) {
      var sl = speedlines[sli]; sl.life -= 0.09;
      if (sl.life <= 0) { speedlines.splice(sli, 1); continue; }
      ctx.save(); ctx.globalAlpha = sl.life * 0.85; ctx.strokeStyle = sl.c; ctx.lineWidth = sl.w * sl.life; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(sl.x, sl.y); ctx.lineTo(sl.tx, sl.ty); ctx.stroke(); ctx.restore();
    }

    for (var bi = beams.length - 1; bi >= 0; bi--) {
      var b = beams[bi]; b.life -= 0.04;
      if (b.life <= 0) { beams.splice(bi, 1); continue; }
      var alpha = Math.min(1, b.life);
      var dx = b.x2 - b.x1, dy = b.y2 - b.y1;
      var len = Math.hypot(dx, dy) || 1;
      var nx = -dy / len, ny = dx / len;
      ctx.save(); ctx.globalAlpha = alpha; ctx.lineCap = 'round';
      if (b.style === 'wave' || b.style === 'helix') {
        var steps = 26, amp = b.style === 'helix' ? 24 : 15;
        var drawStrand = function (phase, col, lw) {
          ctx.strokeStyle = col; ctx.lineWidth = lw * alpha; ctx.shadowColor = col; ctx.shadowBlur = 22;
          ctx.beginPath();
          for (var s = 0; s <= steps; s++) {
            var t = s / steps, env = Math.sin(t * Math.PI);
            var off = Math.sin(t * 11 - now * 0.018 + phase) * amp * env;
            var px = b.x1 + dx * t + nx * off, py = b.y1 + dy * t + ny * off;
            if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
        };
        drawStrand(0, b.c, b.w * 0.72);
        drawStrand(Math.PI, b.c2, b.w * (b.style === 'helix' ? 0.56 : 0.34));
      } else {
        ctx.strokeStyle = b.c; ctx.lineWidth = b.w * alpha; ctx.shadowColor = b.c; ctx.shadowBlur = 24;
        ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke();
        ctx.strokeStyle = b.c2; ctx.lineWidth = b.w * 0.4 * alpha;
        ctx.beginPath(); ctx.moveTo(b.x1, b.y1); ctx.lineTo(b.x2, b.y2); ctx.stroke();
      }
      ctx.restore();
    }

    for (var ci = cracks.length - 1; ci >= 0; ci--) {
      var ck = cracks[ci]; ck.life -= 0.022;
      if (ck.life <= 0) { cracks.splice(ci, 1); continue; }
      ctx.save(); ctx.globalAlpha = Math.min(1, ck.life * 1.2); ctx.lineJoin = 'miter';
      for (var cli = 0; cli < ck.lines.length; cli++) {
        var pts = ck.lines[cli];
        ctx.strokeStyle = ck.c2; ctx.lineWidth = ck.glitch ? 7 : 6;
        ctx.beginPath(); pts.forEach(function (p, idx) { if (idx === 0) ctx.moveTo(p.x + (ck.glitch ? (Math.random() - 0.5) * 4 : 0), p.y); else ctx.lineTo(p.x, p.y); }); ctx.stroke();
        ctx.strokeStyle = ck.c1; ctx.lineWidth = 2.4;
        ctx.beginPath(); pts.forEach(function (p, idx) { if (idx === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); }); ctx.stroke();
      }
      ctx.restore();
    }

    for (var bti = bolts.length - 1; bti >= 0; bti--) {
      var bt = bolts[bti]; bt.life -= 0.065;
      if (bt.life <= 0) { bolts.splice(bti, 1); continue; }
      ctx.save(); ctx.globalAlpha = bt.life; ctx.lineCap = 'round'; ctx.lineJoin = 'miter';
      ctx.strokeStyle = '#FACC15'; ctx.lineWidth = bt.width * 1.5 * bt.life; ctx.shadowColor = '#FEF08A'; ctx.shadowBlur = 24;
      ctx.beginPath(); bt.pts.forEach(function (p, idx) { if (idx === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); }); ctx.stroke();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = bt.width * 0.55 * bt.life;
      ctx.beginPath(); bt.pts.forEach(function (p, idx) { if (idx === 0) ctx.moveTo(p.x, p.y); else ctx.lineTo(p.x, p.y); }); ctx.stroke();
      ctx.restore();
    }

    for (var pi = projectiles.length - 1; pi >= 0; pi--) {
      var p = projectiles[pi]; p.t += 0.016 / p.dur;
      if (p.t >= 1) { projectiles.splice(pi, 1); continue; }
      var u = p.t;
      var px = p.sx + (p.tx - p.sx) * u;
      var py = p.sy + (p.ty - p.sy) * u + Math.sin(u * Math.PI) * p.arc;
      p.x = px; p.y = py;
      ctx.save();
      if (p.kind === 'ball') {
        ctx.translate(px, py); ctx.rotate(u * 14);
        ctx.beginPath(); ctx.arc(0, 0, p.r, Math.PI, 0); ctx.fillStyle = '#FF4D4F'; ctx.fill();
        ctx.beginPath(); ctx.arc(0, 0, p.r, 0, Math.PI); ctx.fillStyle = '#FFFFFF'; ctx.fill();
        ctx.strokeStyle = '#0D2042'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-p.r, 0); ctx.lineTo(p.r, 0); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, p.r * 0.34, 0, Math.PI * 2); ctx.fillStyle = '#7DEAFF'; ctx.fill(); ctx.stroke();
      } else if (p.kind === 'fireball') {
        p.trail.push({ x: px, y: py }); if (p.trail.length > 8) p.trail.shift();
        for (var trI = 0; trI < p.trail.length; trI++) {
          ctx.fillStyle = trI > 4 ? '#FEF08A' : '#FB923C';
          ctx.globalAlpha = (trI + 1) / p.trail.length * 0.72;
          ctx.beginPath(); ctx.arc(p.trail[trI].x, p.trail[trI].y, p.r * ((trI + 1) / p.trail.length), 0, Math.PI * 2); ctx.fill();
        }
        ctx.globalAlpha = 1; ctx.shadowColor = '#EF4444'; ctx.shadowBlur = 24;
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px, py, p.r * 0.65, 0, Math.PI * 2); ctx.fill();
      } else if (p.kind === 'leaf') {
        ctx.translate(px, py); ctx.rotate((p.rot || 0) + u * 12);
        ctx.fillStyle = p.cols[1]; ctx.strokeStyle = p.cols[0]; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(0, 0, p.r * 1.3, p.r * 0.45, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else if (p.kind === 'needle') {
        ctx.translate(px, py); ctx.rotate(Math.atan2(p.ty - p.sy, p.tx - p.sx));
        ctx.shadowColor = '#A3E635'; ctx.shadowBlur = 12;
        ctx.beginPath(); ctx.moveTo(-p.r * 1.2, 0); ctx.lineTo(p.r * 1.8, 0); ctx.lineWidth = 3.5; ctx.strokeStyle = '#A3E635'; ctx.stroke();
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, -1.5, p.r * 1.4, 3);
      } else if (p.kind === 'rock') {
        ctx.translate(px, py); ctx.rotate((p.rot || 0) + u * 5);
        ctx.fillStyle = '#78716C'; ctx.strokeStyle = '#E7E5E4'; ctx.lineWidth = 2;
        ctx.beginPath();
        for (var k = 0; k < 6; k++) {
          var ang = (k / 6) * Math.PI * 2, rr = p.r * (k % 2 ? 0.78 : 1.05);
          if (k === 0) ctx.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr); else ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if (p.kind === 'poison') {
        ctx.fillStyle = '#A855F7'; ctx.shadowColor = '#C084FC'; ctx.shadowBlur = 14;
        ctx.beginPath(); ctx.arc(px, py, p.r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#F3E8FF'; ctx.beginPath(); ctx.arc(px - p.r * 0.28, py - p.r * 0.28, p.r * 0.32, 0, Math.PI * 2); ctx.fill();
      } else if (p.kind === 'wisp') {
        ctx.fillStyle = '#818CF8'; ctx.shadowColor = '#6366F1'; ctx.shadowBlur = 22;
        ctx.beginPath(); ctx.arc(px, py, p.r, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#E0E7FF'; ctx.beginPath(); ctx.arc(px, py, p.r * 0.45, 0, Math.PI * 2); ctx.fill();
      } else if (p.kind === 'psyring') {
        ctx.strokeStyle = '#E879F9'; ctx.lineWidth = 4; ctx.shadowColor = '#9333EA'; ctx.shadowBlur = 18;
        ctx.beginPath(); ctx.ellipse(px, py, p.r * 0.7, p.r * 1.15, 0, 0, Math.PI * 2); ctx.stroke();
      } else if (p.kind === 'star') {
        ctx.translate(px, py); ctx.rotate(u * 8); ctx.fillStyle = p.cols[1]; ctx.shadowColor = '#F472B6'; ctx.shadowBlur = 14;
        drawStar(ctx, 0, 0, p.r);
      } else if (p.kind === 'tackle') {
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.shadowColor = '#F2D594'; ctx.shadowBlur = 20;
        ctx.beginPath(); ctx.arc(px, py, p.r, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    }

    for (var rti = reticles.length - 1; rti >= 0; rti--) {
      var rt = reticles[rti]; rt.life -= 0.028;
      if (rt.life <= 0) { reticles.splice(rti, 1); continue; }
      var lockP = Math.min(1, (1 - rt.life) * 3.2);
      var sz = rt.r * (1.28 - 0.56 * lockP);
      var col = lockP > 0.72 ? '#F43F5E' : '#22D3EE';
      ctx.save(); ctx.translate(rt.x, rt.y); ctx.rotate((1 - lockP) * 0.65); ctx.globalAlpha = Math.min(1, rt.life * 1.4);
      ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.shadowColor = col; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.arc(0, 0, sz * 0.74, 0, Math.PI * 2); ctx.stroke();
      var br = sz * 0.34;
      [[-1,-1],[1,-1],[1,1],[-1,1]].forEach(function (pair) {
        var sx = pair[0], sy = pair[1];
        ctx.beginPath(); ctx.moveTo(sx * sz, sy * (sz - br)); ctx.lineTo(sx * sz, sy * sz); ctx.lineTo(sx * (sz - br), sy * sz); ctx.stroke();
      });
      ctx.restore();
    }

    for (var si = slashes.length - 1; si >= 0; si--) {
      var s = slashes[si]; s.life -= 0.055;
      if (s.life <= 0) { slashes.splice(si, 1); continue; }
      ctx.save(); ctx.globalAlpha = Math.min(1, s.life); ctx.lineCap = 'round';
      ctx.strokeStyle = s.c; ctx.lineWidth = (s.w || 10) * Math.min(1, s.life); ctx.shadowColor = s.c; ctx.shadowBlur = 18;
      ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = Math.max(2, (s.w || 10) * 0.32 * Math.min(1, s.life));
      ctx.beginPath(); ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.stroke();
      ctx.restore();
    }

    for (var cri = crescents.length - 1; cri >= 0; cri--) {
      var cr = crescents[cri]; cr.life -= 0.045; cr.ang += cr.spin || 0;
      if (cr.life <= 0) { crescents.splice(cri, 1); continue; }
      ctx.save(); ctx.globalAlpha = Math.min(1, cr.life); ctx.lineCap = 'round';
      ctx.strokeStyle = cr.c2; ctx.lineWidth = cr.w * Math.min(1, cr.life); ctx.shadowColor = cr.c2; ctx.shadowBlur = 22;
      ctx.beginPath(); ctx.arc(cr.x, cr.y, cr.r, cr.ang, cr.ang + cr.arc); ctx.stroke();
      ctx.strokeStyle = cr.c1; ctx.lineWidth = cr.w * 0.34 * Math.min(1, cr.life);
      ctx.beginPath(); ctx.arc(cr.x, cr.y, cr.r, cr.ang + 0.12, cr.ang + cr.arc - 0.12); ctx.stroke();
      ctx.restore();
    }

    for (var rgi = rings.length - 1; rgi >= 0; rgi--) {
      var r = rings[rgi]; r.life -= 0.038; r.r += (r.maxR - r.r) * 0.16;
      if (r.life <= 0) { rings.splice(rgi, 1); continue; }
      ctx.save(); ctx.globalAlpha = r.life; ctx.strokeStyle = r.c; ctx.lineWidth = (r.lw || 4) * r.life;
      ctx.beginPath(); ctx.ellipse(r.x, r.y, r.r, r.r * (r.ryRatio || 0.56), 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }

    for (var shi = shields.length - 1; shi >= 0; shi--) {
      var sh = shields[shi]; sh.life -= 0.017;
      if (sh.life <= 0) { shields.splice(shi, 1); continue; }
      ctx.save(); ctx.globalAlpha = sh.life * 0.88;
      if (sh.kind === 'hex') {
        ctx.strokeStyle = sh.cCore; ctx.fillStyle = sh.c + '2E'; ctx.lineWidth = 3.2; ctx.shadowColor = sh.c; ctx.shadowBlur = 18;
        ctx.beginPath();
        for (var hk = 0; hk < 6; hk++) {
          var hang = hk * Math.PI / 3 - Math.PI / 6;
          var hx = sh.x + Math.cos(hang) * sh.r, hy = sh.y + Math.sin(hang) * sh.r * 0.92;
          if (hk === 0) ctx.moveTo(hx, hy); else ctx.lineTo(hx, hy);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        var yOff = (1 - sh.life) * -90;
        ctx.strokeStyle = sh.c; ctx.lineWidth = 3.5; ctx.shadowColor = sh.c; ctx.shadowBlur = 16;
        ctx.beginPath(); ctx.ellipse(sh.x, sh.y + 42 + yOff, sh.r * 0.95, sh.r * 0.28, 0, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    }

    for (var pti = particles.length - 1; pti >= 0; pti--) {
      var pt = particles[pti];
      if (pt.homing) {
        var hx2 = pt.homing.x - pt.x, hy2 = pt.homing.y - pt.y;
        var dist = Math.hypot(hx2, hy2) || 1;
        pt.vx += (hx2 / dist) * 0.62; pt.vy += (hy2 / dist) * 0.62;
        pt.vx *= 0.92; pt.vy *= 0.92;
        if (dist < 22) { particles.splice(pti, 1); continue; }
      } else {
        pt.vy += pt.grav;
      }
      pt.x += pt.vx; pt.y += pt.vy; pt.rot += pt.vrot; pt.life -= pt.decay;
      if (pt.life <= 0) { particles.splice(pti, 1); continue; }
      ctx.save(); ctx.globalAlpha = Math.min(1, pt.life); ctx.fillStyle = pt.c; ctx.strokeStyle = pt.c;
      if (pt.shape === 'shard') {
        ctx.translate(pt.x, pt.y); ctx.rotate(Math.atan2(pt.vy, pt.vx));
        ctx.beginPath(); ctx.moveTo(-pt.r, 0); ctx.lineTo(0, -pt.r * 0.5); ctx.lineTo(pt.r * 1.7, 0); ctx.lineTo(0, pt.r * 0.5); ctx.closePath(); ctx.fill();
      } else if (pt.shape === 'spark') {
        ctx.lineWidth = Math.max(1.5, pt.r * 0.35);
        ctx.beginPath(); ctx.moveTo(pt.x, pt.y); ctx.lineTo(pt.x - pt.vx * 2.4, pt.y - pt.vy * 2.4); ctx.stroke();
      } else if (pt.shape === 'leaf' || pt.shape === 'feather') {
        ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot);
        ctx.beginPath(); ctx.ellipse(0, 0, pt.r * 1.25, pt.r * 0.42, 0, 0, Math.PI * 2); ctx.fill();
      } else if (pt.shape === 'star') {
        ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot); drawStar(ctx, 0, 0, pt.r);
      } else if (pt.shape === 'bubble') {
        ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(pt.x, pt.y, pt.r * (1.2 - pt.life * 0.25), 0, Math.PI * 2); ctx.stroke();
        ctx.globalAlpha = pt.life * 0.28; ctx.fill();
      } else if (pt.shape === 'pixel') {
        var szp = pt.r * 1.3; ctx.fillRect(pt.x - szp * 0.5, pt.y - szp * 0.5, szp, szp);
      } else if (pt.shape === 'rock') {
        ctx.translate(pt.x, pt.y); ctx.rotate(pt.rot); ctx.fillRect(-pt.r * 0.55, -pt.r * 0.45, pt.r * 1.1, pt.r * 0.9);
      } else {
        ctx.beginPath(); ctx.arc(pt.x, pt.y, Math.max(0.8, pt.r * pt.life), 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    rafId = requestAnimationFrame(loop);
  }

  function attach(stageEl) {
    if (!hasDom() || !stageEl) return;
    if (stage === stageEl && cv && cv.isConnected && ctx) { resize(); if (!rafId) rafId = requestAnimationFrame(loop); return; }
    detach();
    stage = stageEl;
    cv = stage.querySelector('canvas.p12-vfx-canvas');
    if (!cv) {
      cv = document.createElement('canvas');
      cv.className = 'p12-vfx-canvas';
      stage.appendChild(cv);
    }
    try { ctx = cv.getContext && cv.getContext('2d'); } catch (e) { ctx = null; }
    if (!ctx) return;
    initAmbient();
    resize();
    if (typeof ResizeObserver === 'function') {
      ro = new ResizeObserver(resize);
      ro.observe(stage);
    }
    rafId = requestAnimationFrame(loop);
  }

  function detach() {
    clearTimers();
    clearSpriteAnims();
    if (rafId && typeof cancelAnimationFrame === 'function') cancelAnimationFrame(rafId);
    rafId = 0;
    if (ro) { try { ro.disconnect(); } catch (e) {} ro = null; }
    stage = null; cv = null; ctx = null;
  }

  var api = {
    ALL_21_TYPES: ALL_21_TYPES,
    attach: attach,
    detach: detach,
    resize: resize,
    playTypeSkill: playTypeSkill,
    playCaptureArc: playCaptureArc,
    burstAt: burstAt,
    spawnFloatDmg: spawnFloatDmg,
    clearSpriteAnims: clearSpriteAnims,
    getLastBurstAt: function () { return lastBurstAt; },
    particleCount: function () { return particles.length; }
  };
  root.P12BattleVFX = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

;
// WT-v7 明亮少年漫机能对战台 & 燃魂弹幕 QTE & 驯兽师辅助共斗 & 定格结算海报（纯 DOM 视图层，计算全在 engine）。
(function (root) {
  'use strict';

  var CLS = {
    '一般': '', '草': 'gra', '火': 'fire', '水': 'wat', '电': 'ele', '冰': 'ice', '格斗': 'fgt', '毒': 'poi',
    '地面': 'gnd', '飞行': 'fly', '超能力': 'psy', '虫': 'bug', '岩石': 'roc', '幽灵': 'gho', '龙': 'dra',
    '恶': 'dar', '钢': 'ste', '妖精': 'fai', '机械': 'mec', '侵蚀': 'ero', '噬血': 'san'
  };
  var TYPE_COLOR = {
    '一般': '#94a3b8', '草': '#16a34a', '火': '#ff6b2b', '水': '#1da1f2', '电': '#f59e0b', '冰': '#00c2ff',
    '格斗': '#e11d48', '毒': '#9333ea', '地面': '#d97706', '飞行': '#6366f1', '超能力': '#ec4899', '虫': '#65a30d',
    '岩石': '#a16207', '幽灵': '#4f46e5', '龙': '#4338ca', '恶': '#334155', '钢': '#64748b', '妖精': '#f472b6',
    '机械': '#0284c7', '侵蚀': '#4d7c0f', '噬血': '#be123c'
  };
  var ICON_KEY = {
    '一般': 'type-normal', '草': 'type-grass', '火': 'type-fire', '水': 'type-water', '电': 'type-electric',
    '冰': 'type-ice', '格斗': 'type-fighting', '毒': 'type-poison', '地面': 'type-ground', '飞行': 'type-flying',
    '超能力': 'type-psychic', '虫': 'type-bug', '岩石': 'type-rock', '幽灵': 'type-ghost', '龙': 'type-dragon',
    '恶': 'type-dark', '钢': 'type-steel', '妖精': 'type-fairy', '机械': 'type-machine', '侵蚀': 'type-erosion',
    '噬血': 'type-blood'
  };

  var ROARS = [
    '「别小看我们的羁绊啊混蛋！！！」',
    '「站起来啊——把那家伙统统撞碎！！」',
    '「给我撑住啊啊啊啊啊！！！」',
    '「这一击，是我们两个人的全力一击！！」',
    '「只要我还没倒下，你也绝不会输！！」',
    '「把极限给我撕碎啊啊啊——！！」'
  ];
  var MEMORIES = [
    '「第一次结契那天……就发过誓要一起走下去吧！！」',
    '「说好要一起去全国大赛看最高处的风景啊——！！」',
    '「听见了……绝不会在这里倒下！！」',
    '「后背交给你了，老伙计！！」'
  ];
  var LIVES = [
    ['[LIVE 9999+]', '卧槽 0 血硬扛下来没倒？！！'],
    ['[场边沸腾]', '快看地面！！它的脚爪死死扣住场地站起来了！！'],
    ['[弹幕助威]', '点爆屏幕啊啊啊！！给我冲！！！'],
    ['[全场起立]', '裁判还没落旗！！气势槽直接爆表了！！'],
    ['[热搜第一]', '燃起来了！！这就是契约之城的羁绊吗！！']
  ];

  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
    });
  };
  var normType = function (t) { return String(t || '').trim().replace(/属性$/, ''); };
  var iconUrlOf = function (t) {
    var icons = root.P12_UI_ICONS || {};
    var k = ICON_KEY[normType(t)];
    return (k && icons[k]) || '';
  };
  var tag = function (t) {
    var n = normType(t), u = iconUrlOf(n);
    if (u) return '<img class="v7-type-ico" src="' + esc(u) + '" alt="' + esc(n) + '" title="' + esc(n) + '">';
    return '<span class="t ' + (CLS[n] || '') + '"><i>' + esc(n || '一般') + '</i></span>';
  };

  var host = null; // {el, doc, cbs}
  var st = null;
  var opts = { spriteOf: null, artOf: null, tamerArtOf: null, flipOf: null, onFlipToggle: null, bg: null, team: [] };
  var localFlips = {}; // fallback flip map when host doesn't supply flipOf
  var domImgCache = {}; // { key: HTMLImageElement } 跨回合复用已解码立绘，彻底根除闪烁
  var qteRuntime = null; // { raf, startAt, spec, gauge, hits, perfects, trackCursor, done }
  var vfxTrack = { sid: '', logLen: 0 };
  var vfxTimers = [];
  var clearVfxTimers = function () {
    while (vfxTimers.length) clearTimeout(vfxTimers.pop());
  };

  var stopQte = function () {
    if (qteRuntime) {
      if (qteRuntime.raf) cancelAnimationFrame(qteRuntime.raf);
      if (qteRuntime.popTimer) clearTimeout(qteRuntime.popTimer);
      if (qteRuntime.reviveTimer) clearTimeout(qteRuntime.reviveTimer);
    }
    qteRuntime = null;
  };
  var boundDocs = typeof WeakSet === 'function' ? new WeakSet() : null;
  var trimDomImgCache = function () {
    var ks = Object.keys(domImgCache);
    if (ks.length > 20) {
      ks.slice(0, ks.length - 20).forEach(function (k) { delete domImgCache[k]; });
    }
  };

  var ensure = function (doc) {
    if (host && host.el && host.el.isConnected) {
      if (!host.el.querySelector('.b-scene-wrap')) {
        var stOld = host.el.querySelector('.b-stage');
        if (stOld) stOld.innerHTML = '<div class="b-scene-wrap"></div><canvas class="p12-vfx-canvas"></canvas>';
      }
      return host.el;
    }
    var el = doc.createElement('div');
    el.id = 'p12battle';
    el.innerHTML = '<style></style><div class="b-stage"><div class="b-scene-wrap"></div><canvas class="p12-vfx-canvas"></canvas></div>';
    var stl = el.querySelector('style');
    if (stl && root.P12_BATTLE_CSS) stl.textContent = root.P12_BATTLE_CSS;
    doc.body.appendChild(el);
    host = { el: el, doc: doc, cbs: host ? host.cbs : null };
    return el;
  };

  // ---------- 朝向智能校准（左下我方朝右 R，右上敌方朝左 L，对称/正面 N 不翻） ----------
  var userFlipOf = function (species, beast) {
    var key = String((beast && (beast.species || beast.nick)) || species || '').trim();
    if (!key) return false;
    if (opts.flipOf) {
      try { return !!opts.flipOf(key, beast); } catch (e) {}
    }
    return !!localFlips[key];
  };
  var nativeDirOf = function (species, imgEl) {
    var dirs = root.P12_SPRITE_DIRS || {};
    var artKind = imgEl && imgEl.getAttribute ? (imgEl.getAttribute('data-p12-art-kind') || '') : '';
    if (artKind === 'silhouette') {
      var tid = imgEl.getAttribute('data-p12-type-id') || 'normal';
      return dirs['__sil:' + tid] || 'N';
    }
    if (artKind === 'generated' || artKind === 'override') return 'N';
    var k = String(species || '').trim();
    return dirs[k] || 'N';
  };
  var applyFacing = function (imgEl, side, species, beast) {
    if (!imgEl || !imgEl.classList) return;
    if (side !== 'me' && side !== 'foe') {
      imgEl.classList.toggle('is-flipped', userFlipOf(species, beast));
      return;
    }
    var dir = nativeDirOf(species, imgEl);
    var autoFlip = false;
    if (dir === 'L' || dir === 'R') {
      autoFlip = (side === 'me' && dir === 'L') || (side === 'foe' && dir === 'R');
    }
    var manual = userFlipOf(species, beast);
    imgEl.classList.toggle('is-flipped', manual ? !autoFlip : autoFlip);
  };

  // ---------- 立绘生成与跨回合无闪烁缓存键 ----------
  var cacheKeyOf = function (side, beast, name) {
    return side + '::' + String((beast && (beast.species || beast.nick)) || name || '') + '::' + String(beast && beast.sourceIndex != null ? beast.sourceIndex : 0);
  };
  var artOf = function (name, side, beast) {
    var a = null;
    try { a = opts.artOf ? opts.artOf(name, side, beast) : null; } catch (e) {}
    if (!a || !a.url) {
      try {
        var u = opts.spriteOf && opts.spriteOf(name);
        if (u) a = { url: u, mode: 'transparent' };
      } catch (e) {}
    }
    if (!a || !a.url) return '';
    var sp = String((beast && (beast.species || beast.nick)) || name || '');
    var ckey = cacheKeyOf(side, beast, sp);
    var extraCls = (a.mode === 'card' ? ' is-card' : '') + (side === 'me' && beast && beast.gritBoost ? ' is-overdrive' : '');
    return '<img class="portrait-image' + extraCls + '"' +
      (a.candidates && a.candidates.length ? '' : ' src="' + esc(a.url) + '"') +
      ' alt="' + esc((beast && (beast.nick || beast.species)) || name) + '"' +
      ' data-p12-ckey="' + esc(ckey) + '"' +
      ' data-p12-side="' + esc(side) + '"' +
      ' data-p12-species="' + esc(sp) + '"' +
      ' data-creature-chain="' + esc(JSON.stringify(a.candidates || [])) + '"' +
      ' data-portrait-mode="' + (a.mode === 'card' ? 'card' : 'transparent') + '">';
  };

  // 驯兽师参战视觉（铁律：只有 100% 完整全身立绘才允许踩上圆盘；否则走斜切头像横幅，绝不用半身截断图！）
  var tamerVisualHtml = function (side) {
    var joined = side === 'me' ? !!st.tamerIn : !!st.foeTamerIn;
    if (!joined) return { fullImg: '', badge: '' };
    var trainerName = side === 'me' ? (opts.playerName || '我方驯兽师') : (st.foe.trainer || '对方驯兽师');
    var info = null;
    try { info = opts.tamerArtOf ? opts.tamerArtOf(side, trainerName) : null; } catch (e) {}
    var fullUrl = info && info.fullUrl ? String(info.fullUrl) : '';
    var headUrl = info && info.headUrl ? String(info.headUrl) : '';
    if (fullUrl) {
      return {
        fullImg: '<img class="tamer-full-spr" src="' + esc(fullUrl) + '" alt="' + esc(trainerName) + '">',
        badge: side === 'me'
          ? '<span class="bond-link-tag">★ 驯兽师 ＆ ' + esc(st.me.nick) + ' 同盘协战中</span>'
          : '<span class="bond-link-tag">⚠ 敌方驯兽师同盘干扰</span>'
      };
    }
    return {
      fullImg: '',
      badge: '<div class="tamer-assist-cutin">' +
        (headUrl ? '<img src="' + esc(headUrl) + '" alt="">' : '') +
        '<span>' + (side === 'me' ? '★ 驯兽师场内协战掩护中' : '⚠ ' + esc(trainerName) + ' 场内压迫干扰') + '</span></div>'
    };
  };

  // 14 段斜切装甲体力槽（我方冰青流光，敌方翡翠青绿，半血琥珀，残血珊瑚）
  var hpSegsHtml = function (hp, side) {
    var pct = Math.max(0, Math.min(100, Math.round(+hp || 0)));
    var lit = pct <= 0 ? 0 : Math.max(1, Math.round(pct / 100 * 14));
    var cls = pct < 30 ? ' low' : (pct < 55 ? ' warn' : (side === 'me' ? ' cyan' : ''));
    var s = '';
    for (var i = 0; i < 14; i++) s += '<i' + (i < lit ? ' class="full"' : '') + '></i>';
    return '<div class="v7-hp-row"><div class="v7-tp-hpwrap' + cls + '">' + s + '</div><span class="v7-hp-pct">' + pct + '%</span></div>';
  };
  var holoDiscSvg = function (side, isDuo, isOverdrive) {
    if (side === 'me') {
      var ring1 = isOverdrive ? '#F2D594' : '#7DEAFF';
      var ring2 = isOverdrive ? '#7DEAFF' : '#F2D594';
      var coreStop = isDuo || isOverdrive ? '#F2D594' : '#38BDF8';
      return '<svg viewBox="0 0 400 130" aria-hidden="true">' +
        '<defs><radialGradient id="p12gMeDisc" cx="50%" cy="50%" r="50%">' +
          '<stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.72"/>' +
          '<stop offset="55%" stop-color="' + coreStop + '" stop-opacity="0.34"/>' +
          '<stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>' +
        '</radialGradient></defs>' +
        '<ellipse cx="200" cy="65" rx="190" ry="56" fill="url(#p12gMeDisc)"/>' +
        '<ellipse cx="200" cy="65" rx="172" ry="48" fill="none" stroke="' + ring1 + '" stroke-width="2.5"/>' +
        '<ellipse class="disc-ring-spin" cx="200" cy="65" rx="146" ry="39" fill="none" stroke="' + ring2 + '" stroke-width="1.7" stroke-dasharray="14 8"/>' +
        '<ellipse class="disc-ring-spin-rev" cx="200" cy="65" rx="112" ry="29" fill="none" stroke="#FFFFFF" stroke-opacity="0.82" stroke-width="1.4" stroke-dasharray="28 12"/>' +
      '</svg>';
    }
    return '<svg viewBox="0 0 400 130" aria-hidden="true">' +
      '<defs><radialGradient id="p12gFoeDisc" cx="50%" cy="50%" r="50%">' +
        '<stop offset="0%" stop-color="#FFE4E6" stop-opacity="0.58"/>' +
        '<stop offset="55%" stop-color="#F43F5E" stop-opacity="0.30"/>' +
        '<stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>' +
      '</radialGradient></defs>' +
      '<ellipse cx="200" cy="65" rx="188" ry="54" fill="url(#p12gFoeDisc)"/>' +
      '<ellipse cx="200" cy="65" rx="168" ry="46" fill="none" stroke="#FB7185" stroke-width="2.4"/>' +
      '<ellipse class="disc-ring-spin-rev" cx="200" cy="65" rx="138" ry="36" fill="none" stroke="' + (isDuo ? '#F2D594' : '#7DEAFF') + '" stroke-width="1.6" stroke-dasharray="12 8"/>' +
      '<ellipse cx="200" cy="65" rx="98" ry="25" fill="none" stroke="#FFFFFF" stroke-opacity="0.72" stroke-width="1.2"/>' +
    '</svg>';
  };
  var ballsHtml = function (team) {
    var list = team && team.length ? team : [{}];
    var dots = '';
    for (var i = 0; i < Math.max(3, list.length); i++) {
      var b = list[i];
      var alive = b && (+b.hp > 0 || b.hp == null);
      dots += '<s' + (b && alive ? ' class="alive"' : '') + '></s>';
    }
    return '<span class="v7-balls">' + dots + '</span>';
  };

  var plate = function (side, x) {
    var hp = Math.max(0, Math.round(x.hp == null ? 100 : x.hp));
    var team = side === 'me' ? st.meTeam : st.foeTeam;
    var tamerPrefix = (side === 'me' && st.tamerIn)
      ? '我方驯兽师' + (st.tamerHurt && st.tamerHurt !== '无' ? '（' + st.tamerHurt + '）' : '') + ' ＆ '
      : (side === 'foe' && st.foeTamerIn ? (x.trainer || '对手') + ' ＆ ' : '');
    var typeLabel = (x.types && x.types.length) ? x.types.map(normType).join('/') : '一般';
    var rightFoot = side === 'me'
      ? (x.gritBoost ? '<b class="v7-overdrive-tag">✦ 燃魂×1.5必中</b> · ' : '') + '羁绊 ' + esc(x.bondTier || x.bond || '—') + ' · 疲劳 ' + (x.fatigue || 0)
      : '疲劳 ' + (x.fatigue || 0) + (side === 'foe' && st.foeTamerIn ? ' · ⚠ 敌方协战' : '');
    return '<div class="plate v7-ceramic-plate is-' + side + '">' +
      '<div class="v7-tp-row1">' +
        '<span class="v7-type-icons">' + (x.types || []).map(tag).join('') + '</span>' +
        '<div class="nm">' + esc(tamerPrefix + (x.nick || x.species || '对手')) + '</div>' +
        (x.level == null ? '' : '<small class="v7-tp-lv">Lv ' + esc(x.level) + '</small>') +
        (x.stage ? '<span class="v7-tp-stg">' + esc(x.stage) + '</span>' : '') +
        '<span class="v7-type-pill ' + (CLS[normType((x.types || [])[0])] || '') + '">' + esc(typeLabel) + '</span>' +
      '</div>' +
      hpSegsHtml(hp, side) +
      '<div class="v7-tp-foot">' + ballsHtml(team) + '<span>' + rightFoot + '</span></div>' +
    '</div>';
  };

  // 车轮战队伍小牌（保持开战前可拖拽排顺序）
  var orderable = function () {
    return !!(st && st.meTeam && st.meTeam.length > 1 && (!st.log || !st.log.length) && (st.round || 1) <= 1);
  };
  var strip = function (side, team, idx) {
    if (!team || team.length <= 1) return '';
    var canDrag = side === 'me' && orderable();
    return '<div class="strip" data-p12strip="' + side + '">' +
      team.map(function (b, i) {
        var hp = Math.max(0, Math.round(b.hp == null ? 100 : b.hp));
        var on = i === idx, down = hp <= 0;
        return '<span class="chip' + (on ? ' on' : '') + (down ? ' down' : '') + '" data-p12chip="' + i + '"' +
          (canDrag ? ' draggable="true"' : '') + '>' +
          esc(b.nick || b.species || '未名') +
          '<small>Lv ' + (b.level == null ? '—' : esc(b.level)) + '</small>' +
          '<em' + (hp < 30 ? ' class="low"' : '') + '>' + hp + '%</em>' +
        '</span>';
      }).join('') + '</div>';
  };

  // 右下指令区：当驯兽师在场且处于 buff 步时先显示 3 项辅助/捣乱芯片，选完立刻无缝切回异兽 4 招！
  var rightCommandHtml = function () {
    var E = root.P12BattleEngine;
    if (st.tamerIn && st.tamerStep === 'buff') {
      var canSurge = (+st.grit || 0) >= 80;
      return '<div class="tamer-step-head"><span>👊 第 1 步：选择本回合驯兽师辅助 / 捣乱（不耗回合，选完异兽出招）</span>' +
        '<button type="button" data-p12tbuff="skip">直接选招 ›</button></div>' +
        '<div class="coop-grid">' +
          '<button type="button" class="coop-card" data-p12tbuff="guard">' +
            '<b>🛡️ 肉身冲前替挡</b>' +
            '<small>' + esc(st.me.nick) + ' 本轮减伤 50% · 气势 +12 · 驯兽师可能擦伤挂彩</small>' +
          '</button>' +
          '<button type="button" class="coop-card" data-p12tbuff="disrupt">' +
            '<b>👊 近身捣乱破防</b>' +
            '<small>破除敌方防守并降命中 25 · ' + esc(st.me.nick) + ' 本轮必出会心！</small>' +
          '</button>' +
          '<button type="button" class="coop-card ult' + (canSurge ? '' : ' locked') + '" data-p12tbuff="surge">' +
            '<b>🔥 羁绊燃魂鼓舞（需 80% 气势 · 当前 ' + Math.round(+st.grit || 0) + '%）</b>' +
            '<small>倾注 80% 气势共鸣！' + esc(st.me.nick) + ' 本轮必中、威力×1.5、无视绝技血线且赛后羁绊大涨！</small>' +
          '</button>' +
        '</div>';
    }
    var armedNote = '';
    if (st.tamerIn) {
      var buffNames = { guard: '🛡️ 肉身冲前替挡（减伤50%）', disrupt: '👊 近身捣乱破防（必出会心）', surge: '🔥 羁绊燃魂鼓舞（必中×1.5）' };
      armedNote = '<div class="tamer-armed-bar"><span>' +
        (st.tamerBuff ? '★ 已就绪：' + buffNames[st.tamerBuff] + ' ▸ 请点选异兽招式' : '★ 第 2 步：指挥 ' + esc(st.me.nick) + ' 施展招式') +
        '</span>' + (!st.tamerBuff ? '<button type="button" data-p12tstep="buff">‹ 返回选辅助</button>' : '') + '</div>';
    }
    var moves = (st.me.moves || []).slice(0, 4);
    var cmd = moves.map(function (m, i) {
      var eff = E ? E.effOf(E.chart, m.type, st.foe.types) : 1;
      var mc = TYPE_COLOR[normType(m.type)] || '#00c2ff';
      var cost = st.me.gritBoost ? 0 : ((E && E.COST[m.tier]) || 5);
      return '<div class="mvb v7-mv-blade' + (eff >= 2 ? ' eff' : '') + '" data-p12mv="' + i + '" style="--mc:' + mc + '">' +
        tag(m.type) +
        '<div class="mv-main"><b>' + esc(m.name) + '</b>' +
        '<small>' + esc(m.tier) + ' · 体力 −' + cost + '</small></div>' +
        (eff >= 2 ? '<em class="eff-chip">▲ 克制!</em>' : '') +
      '</div>';
    }).join('');
    return armedNote + '<div class="cmd">' + cmd + '</div>';
  };

  var normQteSpec = function (raw) {
    var s = raw || {};
    var durSec = Number.isFinite(+s.durationSec) && +s.durationSec > 0
      ? +s.durationSec
      : (Number.isFinite(+s.durationMs) && +s.durationMs > 0 ? +s.durationMs / 1000 : 5.5);
    var durMs = Number.isFinite(+s.durationMs) && +s.durationMs > 0 ? +s.durationMs : Math.round(durSec * 1000);
    var startG = Number.isFinite(+s.startGauge) ? Math.max(0, Math.min(100, Math.round(+s.startGauge))) : 28;
    return {
      reviveCount: +s.reviveCount || 1,
      overkill: +s.overkill || 0,
      speedMult: Number.isFinite(+s.speedMult) && +s.speedMult > 0 ? +s.speedMult : 1,
      durationSec: durSec,
      durationMs: durMs,
      startGauge: startG,
      tapGain: Number.isFinite(+s.tapGain) && +s.tapGain > 0 ? +s.tapGain : 9,
      perfectGain: Number.isFinite(+s.perfectGain) && +s.perfectGain > 0 ? +s.perfectGain : 18
    };
  };

  // 绝境燃魂应援 QTE 满屏三层弹幕叠层 HTML
  var qteOverlayHtml = function () {
    if (!st.gritPending) return '';
    var spec = normQteSpec(st.gritPending);
    var info = null;
    try { info = opts.tamerArtOf ? opts.tamerArtOf('me', opts.playerName || '') : null; } catch (e) {}
    var headUrl = info && info.headUrl ? String(info.headUrl) : '';
    var dangerTxt = '⚠ ' + (spec.reviveCount > 1 ? spec.reviveCount + '次濒死 · ' : '绝境濒死 · ') +
      (spec.overkill >= 15 ? '重创流速 ×' + spec.speedMult : '倒计时 ' + spec.durationSec.toFixed(2) + 's');
    return '<div class="v7-qte-overlay" data-p12qte-tap="1">' +
      '<div class="overdrive-flare"></div>' +
      '<div class="manga-speedlines"></div>' +
      '<div class="pillar-outer"></div>' +
      '<svg class="lightning-svg" viewBox="0 0 390 540" fill="none">' +
        '<path d="M185 0 L145 145 L208 162 L132 325 L196 334 L152 485" stroke="#F2D594" stroke-width="8" stroke-linejoin="miter"/>' +
        '<path d="M185 0 L145 145 L208 162 L132 325 L196 334 L152 485" stroke="#FFFFFF" stroke-width="3.5"/>' +
        '<path d="M258 20 L216 178 L266 196 L208 370 L248 470" stroke="#7DEAFF" stroke-width="5.5"/>' +
        '<path d="M98 90 L134 220 L88 248 L142 420" stroke="#38BDF8" stroke-width="4.5"/>' +
      '</svg>' +
      '<div class="tamer-cutin">' +
        (headUrl ? '<img src="' + esc(headUrl) + '" alt="" onerror="this.style.display=\'none\'">' : '') +
        '<div class="tamer-cutin-txt">' +
          '<small>⚡ BOND OVERDRIVE // 极限同频嘶吼</small>' +
          '<b data-qte-shout="1">别小看我们的羁绊啊混蛋——站起来啊 ' + esc(st.me.nick) + '！！</b>' +
        '</div>' +
      '</div>' +
      '<div class="combo-explosion">' +
        '<div class="combo-num"><span data-qte-hits="1">1</span><small>HITS!!</small></div>' +
        '<div class="combo-sync" data-qte-sync="1">🔥 羁绊同步率 120%!!</div>' +
      '</div>' +
      '<div class="danmaku-layer" data-qte-dm="1"></div>' +
      '<div class="qte-bottom-rig">' +
        '<div class="qte-timer-box">' +
          '<span class="qte-danger-tag">' + esc(dangerTxt) + '</span>' +
          '<div class="qte-clock"><span data-qte-sec="1">' + spec.durationSec.toFixed(2) + '</span><small>s</small></div>' +
          '<div class="qte-decay-note">倒得越惨流速越快！狂点屏幕或按空格炸出弹幕！</div>' +
        '</div>' +
        '<div class="qte-bar-zone">' +
          '<div class="qte-bar-head">' +
            '<b>🔥 疯狂连击屏幕怒吼充能！满槽锁血再起＋下击威力 ×1.5 必中！</b>' +
            '<span data-qte-pct="1">' + spec.startGauge + '%</span>' +
          '</div>' +
          '<div class="qte-mega-track"><div class="qte-mega-fill" data-qte-fill="1" style="width:' + spec.startGauge + '%"></div></div>' +
          '<div class="qte-sub-hint" data-qte-hint="1">⚡ 踩中青色缩圈甜区触发【PERFECT 暴击双倍充能】！</div>' +
        '</div>' +
        '<div class="qte-ring-btn">' +
          '<span class="perfect-pop" data-qte-pop="1">PERFECT!!</span>' +
          '<div class="ring-shrinking" data-qte-ring="1"></div>' +
          '<div class="ring-sweetspot"></div>' +
          '<div class="ring-core"><b>狂点!</b><small>BURST</small></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  };

  var fightHtml = function () {
    var me = st.me, foe = st.foe;
    var E = root.P12BattleEngine;
    var terrainId = E && E.terrainOf ? E.terrainOf(st.field) : 'arena';
    var terrainText = E && E.terrainLabel ? E.terrainLabel(st.field) : '室内道馆｜标准场地 · 无属性增减';
    var canJoin = E && E.canTamerJoin ? E.canTamerJoin(st) : false;
    var rStr = st.round < 10 ? '0' + st.round : String(st.round);

    var head = '<div class="battlehead"><em>ROUND ' + rStr + '</em><span>' + esc(st.name) + ' · 第 ' + st.round + ' 回合</span></div>' +
      (st.tamerIn ? '<span class="v7-brawl-pill">👊 驯兽师已入场共斗</span>' : '');

    var strips = '';
    if ((st.foeTeam && st.foeTeam.length > 1) || (st.meTeam && st.meTeam.length > 1)) {
      var sFoe = strip('foe', st.foeTeam, st.foeIndex);
      var sMe = strip('me', st.meTeam, st.meIndex);
      var hint = orderable() ? '<div class="drag-hint">开战前可拖动我方小牌排出战顺序（不耗回合）</div>' : '';
      strips = '<div class="battle-teams"><div class="battle-teams-row">' + sFoe + sMe + '</div>' + hint + '</div>';
    }

    var field = '<div class="field terrain-plate" data-terrain="' + esc(terrainId) + '">' +
      '<span class="hl">' + esc(terrainText) + '</span>' +
      (st.cmdLeft < 3 ? '<span>口令剩 ' + st.cmdLeft + '</span>' : '') +
      (st.phaseLocked ? '<span>低两阶或以上 · 对手体力最低1 · 可认输</span>' : '') +
    '</div>';

    var last = st.log.slice(-3).map(function (x) {
      if (x.kind === 'hit' && x.terrainTag && x.damageText) {
        return '<div class="terrain-hit">' + esc(x.damageText) +
          ' <small class="terrain-mark ' + (x.terrainFactor > 1 ? 'is-boost' : 'is-weaken') + '" data-terrain-effect="' + (x.terrainFactor > 1 ? 'boost' : 'weaken') + '">' + esc(x.terrainTag) + '</small>' +
          esc(x.suffix || '') + '</div>';
      }
      return '<div>' + esc(x.text) + '</div>';
    }).join('');

    var tMe = tamerVisualHtml('me');
    var tFoe = tamerVisualHtml('foe');
    var meDiscCls = st.me.gritBoost ? 'me-disc disc-overdrive' : (st.tamerIn ? 'me-disc disc-duo' : 'me-disc');
    var foeDiscCls = st.foeTamerIn ? 'foe-disc disc-duo' : 'foe-disc';
    var stageScaleOf = function (stg) {
      var s = String(stg || '');
      if (/幼年/.test(s)) return 'xs';
      if (/成长/.test(s)) return 'sm';
      if (/成熟/.test(s)) return 'md';
      return 'lg';
    };

    var gritVal = Math.max(0, Math.min(100, Math.round(+st.grit || 0)));
    var gritNote = gritVal >= 80
      ? gritVal + '% · 气势充沛！濒死可触发弹幕QTE' + (st.tamerIn ? '｜可放燃魂鼓舞' : '')
      : gritVal + '% · 交锋蓄势中（羁绊≥35濒死触发满屏弹幕应援QTE）';

    var bg = opts.bg
      ? '<img class="battle-background" data-p12-bg="' + esc(opts.bg) + '" src="' + esc(opts.bg) + '" alt=""><div class="terrain-shade" aria-hidden="true"></div>'
      : '<div class="default-sky-decor" aria-hidden="true"></div>';

    return bg +
      '<header class="v7-bs-topbar">' + head + strips + field + '</header>' +
      '<div class="v7-arena-grid">' +
        '<div class="v7-col-left">' +
          '<div class="foe v7-hud-foe">' +
            plate('foe', foe) +
            '<div class="battle-log">' + (last || '第一回合，看你的。') + '</div>' +
          '</div>' +
          '<div class="pn me v7-pos-me' + (tMe.fullImg ? ' is-duo' : '') + '">' +
            tMe.badge +
            '<div class="v7-disc ' + meDiscCls + '">' + holoDiscSvg('me', !!st.tamerIn, !!st.me.gritBoost) + '</div>' +
            '<div class="stage-pair' + (tMe.fullImg ? ' has-tamer' : '') + '" data-stage-scale="' + stageScaleOf(me.stage) + '">' +
              tMe.fullImg +
              '<div class="beast" data-emblem-label="' + esc((me.nick || me.species || '我').slice(0, 1)) + '">' + artOf(me.species || me.nick, 'me', me) + '</div>' +
            '</div>' +
            '<button type="button" class="flip-btn" data-p12flip="me" title="左右翻转校准立绘朝向">⇄</button>' +
          '</div>' +
        '</div>' +
        '<div class="v7-col-right">' +
          '<div class="pn foe v7-pos-foe' + (tFoe.fullImg ? ' is-duo' : '') + '">' +
            tFoe.badge +
            '<div class="v7-disc ' + foeDiscCls + '">' + holoDiscSvg('foe', !!st.foeTamerIn, false) + '</div>' +
            '<div class="stage-pair' + (tFoe.fullImg ? ' has-tamer' : '') + '" data-stage-scale="' + stageScaleOf(foe.stage) + '">' +
              tFoe.fullImg +
              '<div class="beast" data-emblem-label="' + esc((foe.species || foe.nick || '敌').slice(0, 1)) + '">' + artOf(foe.species || foe.nick, 'foe', foe) + '</div>' +
            '</div>' +
            '<button type="button" class="flip-btn" data-p12flip="foe" title="左右翻转校准立绘朝向">⇄</button>' +
          '</div>' +
          '<div class="me v7-bs-rightstack">' +
            plate('me', me) +
            rightCommandHtml() +
          '</div>' +
        '</div>' +
      '</div>' +
      '<footer class="v7-bottom-bar">' +
        '<div class="side">' +
          '<div data-p12side="cmd">口令 · ' + st.cmdLeft + '</div>' +
          '<div class="sync' + (st.syncUsed ? ' used' : '') + '" data-p12side="sync">同调 ×' + (st.syncUsed ? 0 : 1) + '</div>' +
          (canJoin
            ? '<button type="button" class="tamer-join-btn' + (st.tamerIn ? ' active' : '') + '" data-p12tamer="join">' + (st.tamerIn ? '★ 共斗中' : '👊 驯兽师上阵') + '</button>'
            : '<span class="v7-formal-lock" title="道馆与联赛等正规赛事严禁驯兽师踏入战圈">⚖ 正规赛禁入场</span>') +
          ((st.meTeam && st.meTeam.length > 1) ? '<button type="button" data-p12side="switch">换兽</button>' : '') +
          (st.rules && st.rules.item !== false ? '<button type="button" data-p12side="item">道具</button>' : '') +
          (st.wild ? '<button type="button" data-p12side="ball">投球</button>' : '') +
          '<button type="button" data-p12side="surrender">认输</button>' +
        '</div>' +
        '<div class="bottom-grit-bar">' +
          '<b>GRIT</b>' +
          '<div class="grit-track"><i style="width:' + gritVal + '%"></i></div>' +
          '<span>' + esc(gritNote) + '</span>' +
        '</div>' +
      '</footer>' +
      qteOverlayHtml();
  };

  // ---------- 赛后战报：明亮晴空定格结算海报（无表格 + 12段装甲血槽 + 双 SVG 环） ----------
  var ringGaugeHtml = function (pct, stroke, valText, subText) {
    var r = 17, c = 2 * Math.PI * r;
    var offset = Number((c * (1 - Math.max(0, Math.min(1, pct)))).toFixed(1));
    return '<div class="v7-ring-gauge">' +
      '<svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="17" fill="none" stroke="#e2ecf9" stroke-width="5"/>' +
      '<circle cx="21" cy="21" r="17" fill="none" stroke="' + stroke + '" stroke-width="5" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + offset + '" stroke-linecap="round"/></svg>' +
      '<div class="v7-ring-meta"><b>' + esc(valText) + '</b><span>' + esc(subText) + '</span></div>' +
    '</div>';
  };
  var armorBar12 = function (hpTransition) {
    var parts = String(hpTransition || '100→100').split('→');
    var start = Math.max(0, Math.min(100, +parts[0] || 100));
    var end = Math.max(0, Math.min(100, +(parts[1] != null ? parts[1] : start)));
    var onCnt = end <= 0 ? 0 : Math.max(1, Math.round(end / 100 * 12));
    var startCnt = Math.max(onCnt, Math.round(start / 100 * 12));
    var s = '';
    for (var i = 0; i < 12; i++) {
      var cls = i < onCnt ? 'on' : (i < startCnt ? 'lost' : '');
      s += '<i' + (cls ? ' class="' + cls + '"' : '') + '></i>';
    }
    return '<div class="v7-seg-bar">' + s + '</div>';
  };

  var reportHtml = function () {
    var r = st.report || { '结果': st.result || '负', '回合': st.round };
    var res = String(r['结果'] || '');
    var win = /^胜/.test(res);
    var ttl = res === '平局' ? '平局' : win ? '胜！' : (res === '负（认输）' ? '认输' : (res === '逃脱' ? '撤了' : '负'));
    var keys = (r['关键'] && r['关键'].length) ? r['关键'] : ['完成本场交锋'];
    var rows = (r['我方'] && r['我方'].length) ? r['我方'] : [{}];
    var me0 = rows[0] || {}, foe0 = ((r['对方'] && r['对方'][0]) || {});
    var lvNow = me0['Lv'] == null ? (st.me.level || 1) : me0['Lv'];
    var lvPre = me0['战前Lv'] == null ? lvNow : me0['战前Lv'];
    var leveled = +lvNow > +lvPre;
    var expCur = +me0['经验当前'] || 0, expNeed = Math.max(1, +me0['升级所需'] || (lvNow * 15));
    var growthEnd = +me0['成长终值'] || 0;

    var extraBadges = [];
    if (r['同调']) extraBadges.push('已用同调');
    if (r['燃魂再起']) extraBadges.push('🔥 燃魂再起 ×' + r['燃魂再起']);
    if (r['驯兽师参战']) extraBadges.push('👊 驯兽师共斗' + (r['驯兽师参战']['驯兽师挂彩'] && r['驯兽师参战']['驯兽师挂彩'] !== '无' ? '·' + r['驯兽师参战']['驯兽师挂彩'] : ''));
    if (r['结契'] === '成功') extraBadges.push('★ 结契成功');

    var subRows = rows.slice(1).map(function (b) {
      var up = (b['Lv'] != null && b['战前Lv'] != null && +b['Lv'] > +b['战前Lv']) ? ' · 升级 Lv ' + b['战前Lv'] + '→' + b['Lv'] : ' · Lv ' + (b['Lv'] == null ? '—' : b['Lv']);
      return '<span class="v7-sub-pill"><b>' + esc(b['昵称'] || '') + '</b> 经验 ' + esc(b['经验'] || '+0') + ' ｜ 成长 ' + esc(b['成长'] || '+0') + esc(up) + '</span>';
    }).join('');

    var bgImg = opts.bg ? '<img class="v7-vp-bg" src="' + esc(opts.bg) + '" alt="">' : '';

    return '<div class="v7-victory-poster">' +
      bgImg +
      '<div class="v7-vp-slash"></div>' +
      '<div class="v7-vp-watermark">' + (win ? 'VICTORY' : 'RESULT') + '</div>' +
      '<div class="v7-vp-left">' +
        '<div>' +
          '<div class="v7-vp-kicker"><span>' + (win ? 'MATCH CLEAR' : 'BATTLE REPORT') + '</span>' + esc((st.field && st.field.name) || '对战舞台') + '</div>' +
          '<div class="win">' +
            '<div class="ttl">' + esc(ttl) + '</div>' +
            '<div class="v7-vp-rounds"><b>ROUND ' + esc(r['回合'] || 1) + '</b><small>' +
              esc((me0['昵称'] || '我方') + ' ' + (res === '平局' ? '平局' : win ? '胜' : '对') + ' ' + (foe0['物种'] || '对手') + ' · ' + (r['名称'] || st.name || '对战')) +
            '</small></div>' +
          '</div>' +
        '</div>' +
        '<div class="v7-highlight-strip">' +
          '<small>HIGHLIGHT // 关键一手</small>' +
          '<b>' + esc(keys.join(' ｜ ')) + '</b>' +
        '</div>' +
        '<div class="v7-armor-hud">' +
          '<div class="v7-armor-top">' +
            '<strong>' + esc(me0['昵称'] || st.me.nick || '主力搭档') + '</strong>' +
            '<span style="font:800 12px/1 var(--mono);color:var(--ink2)">体力 ' + esc(me0['体力'] || '—') + ' · 疲劳 ' + esc(me0['疲劳'] || '+0') + '</span>' +
            (extraBadges.length ? '<span class="v7-chip-sync">' + esc(extraBadges.join(' · ')) + '</span>' : '') +
          '</div>' +
          armorBar12(me0['体力']) +
        '</div>' +
        '<div class="settle v7-levelup-rig">' +
          '<div class="v7-settle-kicker"><span>战后结算 · EXP &amp; GROWTH</span><span>' + (me0['瓶颈'] ? '⚠ 阶段等级瓶颈' : '羁绊 ' + esc(me0['羁绊'] || '+0')) + '</span></div>' +
          '<div class="v7-rig-main">' +
            '<div class="v7-lv-jump">' +
              (leveled ? '<span class="v7-lv-upbadge">LEVEL UP!</span><b>Lv ' + esc(lvPre) + '→' + esc(lvNow) + '</b>' : '<b>Lv ' + esc(lvNow) + '</b>') +
            '</div>' +
            '<div class="v7-gauges">' +
              ringGaugeHtml(expCur / expNeed, '#1da1f2', '经验 ' + (me0['经验'] || '+0'), expCur + ' / ' + expNeed) +
              ringGaugeHtml(growthEnd / 100, '#ff6b2b', '成长 ' + (me0['成长'] || '+0'), growthEnd + ' / 100') +
            '</div>' +
          '</div>' +
          (subRows ? '<div class="v7-sub-settle">' + subRows + '</div>' : '') +
        '</div>' +
      '</div>' +
      '<div class="v7-vp-right">' +
        '<div class="v7-foe-defeated">' +
          '<div class="beast" data-emblem-label="' + esc((foe0['物种'] || '敌').slice(0, 1)) + '">' + artOf(st.foe.species || st.foe.nick, 'report-foe', st.foe) + '</div>' +
          '<span class="v7-ko-stamp">' + (win ? 'DEFEATED' : 'OPPONENT') + '</span>' +
          '<div class="v7-foe-cap">' + esc((foe0['物种'] || st.foe.species || '对手') + ' · 体力 ' + (foe0['体力'] || '—')) + '</div>' +
        '</div>' +
        '<div class="v7-mvp-stage">' +
          '<div class="v7-mvp-disc"></div>' +
          '<div class="beast" data-emblem-label="' + esc((st.me.nick || st.me.species || '我').slice(0, 1)) + '">' + artOf(st.me.species || st.me.nick, 'mvp', st.me) + '</div>' +
        '</div>' +
        '<button type="button" class="sendcap" data-p12send="1">' +
          '<span class="report-action-desktop">战报放进输入框 · 按发送继续剧情 ›</span>' +
          '<span class="report-action-mobile">继续 · 放入战报 ›</span>' +
        '</button>' +
      '</div>' +
    '</div>';
  };

  var subPanel = function (kind) {
    var doc = host.doc;
    var old = host.el.querySelector('.p12b-sub');
    if (old) old.remove();
    if (!kind || (kind === 'item' && (!st.rules || st.rules.item === false))) return;
    var box = doc.createElement('div');
    box.className = 'p12b-sub';
    var html = '';
    if (kind === 'cmd') {
      var lends = (st.field.lend || []).slice(0, 4);
      html = '<b class="sub-ttl">口令（羁绊 ' + st.me.bond + ' · 剩 ' + st.cmdLeft + ' 次）</b>' +
        ['借地形', '遮挡', '干扰', '佯攻'].map(function (c) {
          return '<div class="sub-row"><span class="sub-lbl">' + c + '：</span>' + (lends.length ? lends.map(function (l) {
            return '<span class="sub-chip" data-p12cmd="' + c + '|' + esc(l) + '">' + esc(l) + '</span>';
          }).join('') : '<span class="sub-muted">场地未注明可借之物</span>') + '</div>';
        }).join('');
    } else if (kind === 'switch') {
      var team = st.meTeam || [st.me];
      var rows = team.map(function (b, i) {
        var hp = Math.max(0, Math.round(b.hp == null ? 100 : b.hp));
        if (i === st.meIndex) return '<div class="sub-item is-cur">' + esc(b.nick || b.species) + '（正在场上）</div>';
        return '<div class="sub-item' + (hp <= 0 ? ' is-down' : '') + '" data-p12sw="' + i + '">' +
          esc(b.nick || b.species) + '（体力 ' + hp + '%' + (hp <= 0 ? ' · 倒下' : '') + '）</div>';
      }).join('');
      html = '<b class="sub-ttl">换谁上场（主动换兽占一回合）</b>' + (rows || '<div class="sub-muted">没有替补</div>');
    } else if (kind === 'ball' || kind === 'item') {
      var throwing = kind === 'ball';
      var choices = (st.bag || []).filter(function (x) {
        if (!x || !x.name || !(x.qty == null || x.qty > 0)) return false;
        return throwing ? /球/.test(x.name) && !/夺契|长眠/.test(x.name) && /普通|高级|契约球|大型|环境|维生|镇压/.test(x.name)
          : !!root.P12BattleEngine.recoveryEffect(x.name);
      });
      var empty = throwing ? '背包里没有可用的契约球' : '背包里没有战中可用回复药品';
      html = (throwing ? '<b class="sub-ttl">投契约球（占一回合 · 对方越虚弱越容易）</b>' : '<b class="sub-ttl">战中道具</b>') + (choices.length ? choices.map(function (x) {
        return '<div class="sub-item" data-p12' + kind + '="' + esc(x.name) + '">' + esc(x.name) + (x.qty == null ? '' : ' ×' + x.qty) + '</div>';
      }).join('') : '<div class="sub-muted">' + empty + '</div>');
    }
    box.innerHTML = '<button type="button" class="b-sub-close" data-p12subclose="1">返回</button>' + html;
    (host.el.querySelector('.b-scene-wrap') || host.el.querySelector('.b-stage')).appendChild(box);
  };

  // ---------- 燃魂弹幕 QTE 实时动画引擎 ----------
  var spawnDanmaku = function (layer, kind, customHtml, forcedTrack, startOffsetVw) {
    if (!layer || !host) return;
    var tracks = [8, 18, 28, 38, 48, 58, 68, 78, 86];
    var idx = forcedTrack != null ? (forcedTrack % tracks.length) : (qteRuntime ? (qteRuntime.trackCursor++ % tracks.length) : Math.floor(Math.random() * tracks.length));
    var d = host.doc.createElement('div');
    var cls = kind || 'roar';
    var body = customHtml || '';
    if (!body) {
      var r = Math.random();
      if (r < 0.42) {
        cls = r < 0.14 ? 'roar-xl' : 'roar';
        body = esc(ROARS[Math.floor(Math.random() * ROARS.length)]);
      } else if (r < 0.7) {
        cls = 'memory';
        body = esc(MEMORIES[Math.floor(Math.random() * MEMORIES.length)]);
      } else {
        cls = 'live';
        var lv = LIVES[Math.floor(Math.random() * LIVES.length)];
        body = '<em>' + esc(lv[0]) + '</em> ' + esc(lv[1]);
      }
    }
    d.className = 'dm ' + cls;
    d.style.top = tracks[idx] + '%';
    if (startOffsetVw != null) d.style.left = startOffsetVw + '%';
    d.style.setProperty('--dm-dur', (2.0 + Math.random() * 1.0).toFixed(2) + 's');
    d.innerHTML = body;
    layer.appendChild(d);
    setTimeout(function () { if (d.parentNode) d.remove(); }, 3200);
  };

  var bootQteIfNeeded = function () {
    if (!st || !st.gritPending || !host) { stopQte(); return; }
    var overlay = host.el.querySelector('.v7-qte-overlay');
    if (!overlay) return;
    stopQte();
    var spec = normQteSpec(st.gritPending);
    var layer = overlay.querySelector('[data-qte-dm]');
    var secEl = overlay.querySelector('[data-qte-sec]');
    var pctEl = overlay.querySelector('[data-qte-pct]');
    var fillEl = overlay.querySelector('[data-qte-fill]');
    var hitsEl = overlay.querySelector('[data-qte-hits]');
    var syncEl = overlay.querySelector('[data-qte-sync]');
    var ringEl = overlay.querySelector('[data-qte-ring]');
    var popEl = overlay.querySelector('[data-qte-pop]');
    var hintEl = overlay.querySelector('[data-qte-hint]');

    qteRuntime = {
      spec: spec,
      startAt: performance.now(),
      gauge: spec.startGauge,
      hits: 0,
      perfects: 0,
      trackCursor: 0,
      ringPhase: 0,
      done: false,
      raf: 0,
      tap: function () {
        if (!qteRuntime || qteRuntime.done) return;
        qteRuntime.hits++;
        // 缩圈相位 0.52..0.80 落在青色甜区环上 -> PERFECT 双倍暴击充能！
        var sweet = qteRuntime.ringPhase >= 0.50 && qteRuntime.ringPhase <= 0.82;
        if (sweet) qteRuntime.perfects++;
        var gain = sweet ? spec.perfectGain : spec.tapGain;
        qteRuntime.gauge = Math.min(100, Number((qteRuntime.gauge + gain).toFixed(1)));
        if (hitsEl) hitsEl.textContent = String(qteRuntime.hits);
        if (syncEl) syncEl.textContent = '🔥 羁绊同步率 ' + (120 + qteRuntime.hits * 8 + qteRuntime.perfects * 15) + '%!!';
        if (pctEl) pctEl.textContent = Math.round(qteRuntime.gauge) + '%';
        if (fillEl) fillEl.style.width = qteRuntime.gauge + '%';
        if (popEl) {
          popEl.textContent = sweet ? ('PERFECT ×' + qteRuntime.perfects + '!!') : 'BURST!';
          popEl.classList.add('on');
          clearTimeout(qteRuntime.popTimer);
          qteRuntime.popTimer = setTimeout(function () { if (popEl) popEl.classList.remove('on'); }, 260);
        }
        if (sweet && hintEl) hintEl.textContent = '⚡ 踩中缩圈甜区！【PERFECT ×' + qteRuntime.perfects + '】双倍燃魂充能爆发！！';
        overlay.classList.remove('pulse');
        void overlay.offsetWidth;
        overlay.classList.add('pulse');
        spawnDanmaku(layer);
        if (sweet) spawnDanmaku(layer, 'roar-xl');

        if (qteRuntime.gauge >= 100) {
          qteRuntime.done = true;
          if (hintEl) hintEl.textContent = '★ 羁绊突破极限！！锁血燃魂觉醒！！';
          spawnDanmaku(layer, 'roar-xl', '「听见了——我们绝不会在这里倒下！！！」');
          qteRuntime.reviveTimer = setTimeout(function () {
            var cbs = host && host.cbs;
            stopQte();
            if (cbs && cbs.onAct) cbs.onAct({ kind: 'grit_revive' });
            else if (opts.onAct) opts.onAct({ kind: 'grit_revive' });
          }, 260);
        }
      }
    };

    // 开场即齐射 4 条错轨首发咆哮与直播沸腾弹幕！
    qteRuntime.trackCursor = 4;
    spawnDanmaku(layer, 'roar-xl', esc('「别小看我们的羁绊啊混蛋！！！」'), 2, 68);
    spawnDanmaku(layer, 'live', '<em>[LIVE 9999+]</em> 0 血硬撑还没倒？！！快狂点屏幕应援啊！！', 0, 80);
    spawnDanmaku(layer, 'memory', esc('「说好要一起去全国大赛看最高处的风景啊——！！」'), 5, 74);
    spawnDanmaku(layer, 'roar', esc('「站起来啊 ' + (st.me.nick || '搭档') + '——！！」'), 7, 84);

    var tick = function (now) {
      if (!qteRuntime || qteRuntime.done) return;
      var elapsed = now - qteRuntime.startAt;
      var remainMs = Math.max(0, spec.durationMs - elapsed);
      if (secEl) secEl.textContent = (remainMs / 1000).toFixed(2);
      // 650ms 一周期的动态缩圈环
      qteRuntime.ringPhase = (elapsed % 650) / 650;
      var scale = 1.35 - 0.65 * qteRuntime.ringPhase;
      if (ringEl) ringEl.style.transform = 'scale(' + scale.toFixed(3) + ')';
      if (remainMs <= 0) {
        qteRuntime.done = true;
        var cbs = host && host.cbs;
        stopQte();
        if (cbs && cbs.onAct) cbs.onAct({ kind: 'grit_fail' });
        else if (opts.onAct) opts.onAct({ kind: 'grit_fail' });
        return;
      }
      qteRuntime.raf = requestAnimationFrame(tick);
    };
    qteRuntime.raf = requestAnimationFrame(tick);
  };

  // ---------- 渲染主入口（含已解码立绘 DOM 复用，零闪烁） ----------
  var stashLoadedImages = function (stage) {
    if (!stage) return;
    stage.querySelectorAll('img.portrait-image[data-p12-ckey]').forEach(function (img) {
      if (img.complete && img.naturalWidth > 0 && img.getAttribute('data-p12-art-kind') !== 'silhouette') {
        domImgCache[img.getAttribute('data-p12-ckey')] = img;
      }
    });
    stage.querySelectorAll('img.battle-background[data-p12-bg]').forEach(function (img) {
      if (img.complete && img.naturalWidth > 0) {
        domImgCache['bg::' + img.getAttribute('data-p12-bg')] = img;
      }
    });
    trimDomImgCache();
  };

  var triggerLogVfx = function (stage, isReport) {
    var V = root.P12BattleVFX;
    if (!V || !st || isReport) return;
    if (typeof V.attach === 'function') V.attach(stage);
    var sid = String(st.settlementId || st.name || 'battle');
    var logs = Array.isArray(st.log) ? st.log : [];
    if (vfxTrack.sid !== sid || logs.length < vfxTrack.logLen) {
      vfxTrack = { sid: sid, logLen: logs.length };
      return;
    }
    if (logs.length === vfxTrack.logLen) return;
    var added = logs.slice(vfxTrack.logLen);
    vfxTrack.logLen = logs.length;
    var delay = 0;
    added.forEach(function (ev) {
      if (!ev || !ev.kind) return;
      if (ev.kind === 'hit') {
        var d = delay;
        delay += 220;
        var tid = setTimeout(function () {
          try {
            var fromMe = ev.side !== 'foe';
            V.playTypeSkill(ev.moveType || '一般', ev.moveTier || '中', fromMe);
            if (ev.damage > 0) {
              var tone = ev.crit ? 'crit' : ((ev.typeEff || 1) >= 2 ? 'super' : '');
              V.spawnFloatDmg(fromMe ? 'foe' : 'me', '-' + ev.damage + (ev.crit ? '!' : ''), tone);
            }
          } catch (e) {}
        }, d);
        vfxTimers.push(tid);
      } else if (ev.kind === 'ball') {
        var ok = /成功/.test(String(ev.text || ''));
        var tid2 = setTimeout(function () { try { V.playCaptureArc(ok); } catch (e) {} }, delay);
        vfxTimers.push(tid2);
        delay += 180;
      } else if (ev.kind === 'sync' || ev.kind === 'grit' || ev.kind === 'tamer') {
        var tid3 = setTimeout(function () { try { V.burstAt('me', ['#F2D594', '#7DEAFF', '#FFFFFF'], 28); } catch (e) {} }, delay);
        vfxTimers.push(tid3);
      }
    });
  };

  var render = function () {
    if (!host || !st) return;
    var stage = host.el.querySelector('.b-stage');
    var wrap = stage.querySelector('.b-scene-wrap');
    if (!wrap) {
      stage.innerHTML = '<div class="b-scene-wrap"></div><canvas class="p12-vfx-canvas"></canvas>';
      wrap = stage.querySelector('.b-scene-wrap');
    }
    var stl = host.el.querySelector('style');
    if (stl && root.P12_BATTLE_CSS && !stl.textContent) stl.textContent = root.P12_BATTLE_CSS;

    stashLoadedImages(wrap);
    var showReport = st.over && st.report;
    if (showReport) {
      stopQte();
      clearVfxTimers();
      if (root.P12BattleVFX && typeof root.P12BattleVFX.clearSpriteAnims === 'function') root.P12BattleVFX.clearSpriteAnims();
    }

    wrap.innerHTML = '<button type="button" class="b-close" data-p12close="1">收起</button>' +
      '<section class="scene b-fight' + (showReport ? '' : ' on') + '">' + (showReport ? '' : fightHtml()) + '</section>' +
      '<section class="scene b-report' + (showReport ? ' on' : '') + '">' + (showReport ? reportHtml() : '') + '</section>';

    // 1) 优先同步复用已解码的背景图与异兽立绘（0ms 零闪烁！）
    stage.querySelectorAll('img.battle-background[data-p12-bg]').forEach(function (bgImg) {
      var bkey = 'bg::' + bgImg.getAttribute('data-p12-bg');
      var cachedBg = domImgCache[bkey];
      var fightSec = stage.querySelector('.b-fight');
      if (cachedBg && cachedBg !== bgImg) {
        bgImg.replaceWith(cachedBg);
        if (fightSec) fightSec.classList.add('has-background');
        return;
      }
      var onBg = function () {
        if (!bgImg.isConnected || !bgImg.naturalWidth) return;
        domImgCache[bkey] = bgImg;
        if (fightSec) fightSec.classList.add('has-background');
      };
      bgImg.addEventListener('load', onBg, { once: true });
      bgImg.addEventListener('error', function () { bgImg.remove(); }, { once: true });
      if (bgImg.complete && bgImg.naturalWidth) onBg();
    });

    stage.querySelectorAll('img.portrait-image').forEach(function (img) {
      var ckey = img.getAttribute('data-p12-ckey') || '';
      var side = img.getAttribute('data-p12-side') || '';
      var sp = img.getAttribute('data-p12-species') || '';
      var beastObj = side === 'me' || side === 'mvp' ? st.me : st.foe;
      var cached = ckey ? domImgCache[ckey] : null;
      if (cached && cached !== img && cached.complete && cached.naturalWidth > 0) {
        cached.className = img.className;
        img.replaceWith(cached);
        if (cached.parentElement) cached.parentElement.classList.add('has-portrait');
        applyFacing(cached, side, sp, beastObj);
        return;
      }
      var chain = [];
      try { chain = JSON.parse(img.getAttribute('data-creature-chain') || '[]'); } catch (e) {}
      if (chain.length && root.P12CreatureArt) {
        root.P12CreatureArt.bind(img, chain, {
          letter: (img.alt || '?').slice(0, 1),
          onAccepted: function () {
            if (ckey) domImgCache[ckey] = img;
            applyFacing(img, side, sp, beastObj);
          }
        });
        applyFacing(img, side, sp, beastObj);
        return;
      }
      var accept = function () {
        if (!img.isConnected || !img.naturalWidth) return;
        if (ckey) domImgCache[ckey] = img;
        if (img.parentElement) img.parentElement.classList.add('has-portrait');
        applyFacing(img, side, sp, beastObj);
      };
      img.addEventListener('load', accept, { once: true });
      img.addEventListener('error', function () {
        var p = img.parentElement;
        img.remove();
        if (p) p.classList.add('is-emblem-fallback');
      }, { once: true });
      applyFacing(img, side, sp, beastObj);
      if (img.complete && img.naturalWidth) accept();
    });

    host.el.classList.add('on');
    bootQteIfNeeded();
    triggerLogVfx(stage, showReport);
  };

  var api = {
    open: function (doc, state, o) {
      ensure(doc);
      clearVfxTimers();
      st = state;
      vfxTrack = { sid: String((state && (state.settlementId || state.name)) || 'battle'), logLen: (state && Array.isArray(state.log) ? state.log.length : 0) };
      opts = Object.assign({ spriteOf: null, artOf: null, tamerArtOf: null, flipOf: null, onFlipToggle: null, playerName: '', bg: null, team: [] }, o || {});
      if (opts.enableGritQte && st) st.enableGritQte = true;
      render();
      return host;
    },
    close: function () {
      stopQte();
      clearVfxTimers();
      if (root.P12BattleVFX && typeof root.P12BattleVFX.detach === 'function') root.P12BattleVFX.detach();
      if (host && host.el) host.el.classList.remove('on');
    },
    isOpen: function () { return !!(host && host.el && host.el.classList.contains('on')); },
    rerender: function (s) { if (s) st = s; render(); },
    state: function () { return st; },
    bind: function (doc, callbacks) {
      var el = ensure(doc);
      host.cbs = callbacks || {};
      if (el.dataset.bound === '1') return;
      el.dataset.bound = '1';

      el.addEventListener('pointerdown', function (ev) {
        var qteTap = ev.target && ev.target.closest && ev.target.closest('[data-p12qte-tap]');
        if (qteTap && qteRuntime && !qteRuntime.done) {
          ev.preventDefault();
          qteRuntime.tap();
        }
      });

      el.addEventListener('click', function (ev) {
        var cbs = host.cbs || {};
        var t = ev.target;
        if (!t || !t.closest) return;
        if (t.closest('[data-p12qte-tap]')) return;

        var flip = t.closest('[data-p12flip]');
        if (flip) {
          var fSide = flip.getAttribute('data-p12flip');
          var bObj = fSide === 'me' ? st.me : st.foe;
          var key = String((bObj && (bObj.species || bObj.nick)) || '').trim();
          if (key) {
            if (opts.onFlipToggle) opts.onFlipToggle(key, bObj);
            else localFlips[key] = !localFlips[key];
            var curImg = flip.parentElement && flip.parentElement.querySelector('img.portrait-image');
            if (curImg) applyFacing(curImg, fSide, key, bObj);
          }
          return;
        }

        var subclose = t.closest('[data-p12subclose]');
        if (subclose) { var menu = host.el.querySelector('.p12b-sub'); if (menu) menu.remove(); return; }
        var close = t.closest('[data-p12close]');
        if (close) { api.close(); cbs.onClose && cbs.onClose(st); return; }
        var send = t.closest('[data-p12send]');
        if (send) { cbs.onSend && cbs.onSend(st.report, st); return; }

        var tamerBtn = t.closest('[data-p12tamer]');
        if (tamerBtn) {
          cbs.onAct && cbs.onAct({ kind: 'tamer_join' });
          return;
        }
        var tbuff = t.closest('[data-p12tbuff]');
        if (tbuff) {
          var bf = tbuff.getAttribute('data-p12tbuff');
          if (tbuff.classList.contains('locked')) return;
          cbs.onAct && cbs.onAct({ kind: 'tamer_buff', buff: bf });
          return;
        }
        var tstep = t.closest('[data-p12tstep]');
        if (tstep && st && st.tamerIn) {
          st.tamerStep = 'buff';
          render();
          return;
        }

        var side = t.closest('[data-p12side]');
        if (side) {
          var kind = side.getAttribute('data-p12side');
          if (kind === 'surrender' || kind === 'sync') { cbs.onAct && cbs.onAct({ kind: kind }); return; }
          subPanel(kind);
          return;
        }
        var cmd = t.closest('[data-p12cmd]');
        if (cmd) {
          var p = cmd.getAttribute('data-p12cmd').split('|');
          var box = host.el.querySelector('.p12b-sub'); if (box) box.remove();
          cbs.onAct && cbs.onAct({ kind: 'command', cmd: p[0], lend: p[1] });
          return;
        }
        var sw = t.closest('[data-p12sw]');
        if (sw) {
          var box2 = host.el.querySelector('.p12b-sub'); if (box2) box2.remove();
          cbs.onAct && cbs.onAct({ kind: 'switch', index: +sw.getAttribute('data-p12sw'), team: opts.team || [] });
          return;
        }
        var item = t.closest('[data-p12item]');
        if (item) {
          var box3 = host.el.querySelector('.p12b-sub'); if (box3) box3.remove();
          cbs.onAct && cbs.onAct({ kind: 'item', name: item.getAttribute('data-p12item') });
          return;
        }
        var ball = t.closest('[data-p12ball]');
        if (ball) {
          var box4 = host.el.querySelector('.p12b-sub'); if (box4) box4.remove();
          cbs.onAct && cbs.onAct({ kind: 'ball', name: ball.getAttribute('data-p12ball') });
          return;
        }
        var mv = t.closest('[data-p12mv]');
        if (mv) { cbs.onAct && cbs.onAct({ kind: 'move', move: +mv.getAttribute('data-p12mv') }); return; }
      });

      // QTE 期间按空格或回车也能狂飙弹幕充能（WeakSet 防重复绑定）
      if (!boundDocs || !boundDocs.has(doc)) {
        if (boundDocs) boundDocs.add(doc);
        doc.addEventListener('keydown', function (ev) {
          if (!api.isOpen() || !qteRuntime || qteRuntime.done) return;
          if (ev.code === 'Space' || ev.key === ' ' || ev.key === 'Enter') {
            ev.preventDefault();
            qteRuntime.tap();
          }
        });
      }

      // 开战前拖动排我方出战顺序
      var dragFrom = null;
      el.addEventListener('dragstart', function (ev) {
        var chip = ev.target.closest && ev.target.closest('[data-p12chip]');
        if (!chip || !orderable()) return;
        dragFrom = +chip.getAttribute('data-p12chip');
        try { ev.dataTransfer.setData('text/plain', String(dragFrom)); ev.dataTransfer.effectAllowed = 'move'; } catch (e) {}
      });
      el.addEventListener('dragover', function (ev) {
        if (dragFrom == null) return;
        var chip = ev.target.closest && ev.target.closest('[data-p12chip]');
        if (!chip || !chip.closest('[data-p12strip="me"]')) return;
        ev.preventDefault();
        try { ev.dataTransfer.dropEffect = 'move'; } catch (e) {}
      });
      el.addEventListener('drop', function (ev) {
        if (dragFrom == null) return;
        var chip = ev.target.closest && ev.target.closest('[data-p12chip]');
        if (!chip || !chip.closest('[data-p12strip="me"]')) { dragFrom = null; return; }
        ev.preventDefault();
        var to = +chip.getAttribute('data-p12chip');
        var cbs = host.cbs || {};
        if (to !== dragFrom) cbs.onOrder && cbs.onOrder(dragFrom, to);
        dragFrom = null;
      });
    }
  };
  root.P12BattleView = api;
})(typeof window !== 'undefined' ? window : globalThis);

;
window.__p12BattleLoaded=true;
;
})();