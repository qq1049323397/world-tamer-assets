/* p12-core-bundle.js — WT-v7 Core HUD & Prose Runtime */
;
(function(){
;
var tag=document.currentScript;if(tag&&tag.dataset.p12Release&&tag.dataset.p12Release!==window.__p12CloudRelease)return;
;
if(window.__p12CoreLoaded){if(typeof window.__p12HookBoot==="function"&&(!window.__p12hook||!window.__p12hook.alive))window.__p12HookBoot();return;}
;
window.P12_TERRAIN_ASSETS={"arena":"https://42ddc630.wanxiangdengta.pages.dev/file/1794667046283_terrain-arena-v1.webp","street":"https://42ddc630.wanxiangdengta.pages.dev/file/1794667049251_terrain-street-v1.webp","grass":"https://42ddc630.wanxiangdengta.pages.dev/file/1794667039085_terrain-grass-v1.webp","forest":"https://42ddc630.wanxiangdengta.pages.dev/file/1794667041817_terrain-forest-v1.webp","lake":"https://42ddc630.wanxiangdengta.pages.dev/file/1794667043300_terrain-lake-v1.webp","beach":"https://42ddc630.wanxiangdengta.pages.dev/file/1794667042226_terrain-beach-v1.webp","snow":"https://42ddc630.wanxiangdengta.pages.dev/file/1794667050020_terrain-snow-v1.webp","rock":"https://42ddc630.wanxiangdengta.pages.dev/file/1794667047127_terrain-rock-v1.webp","desert":"https://42ddc630.wanxiangdengta.pages.dev/file/1794667042178_terrain-desert-v1.webp","volcano":"https://42ddc630.wanxiangdengta.pages.dev/file/1794667046739_terrain-volcano-v1.webp","night":"https://42ddc630.wanxiangdengta.pages.dev/file/1794667042165_terrain-night-v1.webp","underground":"https://42ddc630.wanxiangdengta.pages.dev/file/1794667045156_terrain-underground-v1.webp","ruins":"https://42ddc630.wanxiangdengta.pages.dev/file/1794667042893_terrain-ruins-v1.webp","sky":"https://42ddc630.wanxiangdengta.pages.dev/file/1794667049299_terrain-sky-v1.webp"};
;
window.P12_SILHOUETTE_ASSETS={"normal":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673955176_silhouette-normal.webp","fire":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673946911_silhouette-fire.webp","water":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673982956_silhouette-water.webp","grass":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673950434_silhouette-grass.webp","electric":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673945115_silhouette-electric.webp","ice":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673947782_silhouette-ice.webp","fighting":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673951073_silhouette-fighting.webp","poison":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673959296_silhouette-poison.webp","ground":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673946975_silhouette-ground.webp","flying":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673945299_silhouette-flying.webp","psychic":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673954798_silhouette-psychic.webp","bug":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673948184_silhouette-bug.webp","rock":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673981957_silhouette-rock.webp","ghost":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673950037_silhouette-ghost.webp","dragon":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673940022_silhouette-dragon.webp","dark":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673940495_silhouette-dark.webp","steel":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673978651_silhouette-steel.webp","fairy":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673942905_silhouette-fairy.webp","machine":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673949980_silhouette-machine.webp","erosion":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673946245_silhouette-erosion.webp","bloodlust":"https://42ddc630.wanxiangdengta.pages.dev/file/1794673945828_silhouette-bloodlust.webp"};
;
window.P12_UI_ICONS={"association-badge":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277080073_association-badge-v1.png","type-blood":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277086000_type-blood-v1.png","type-bug":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277073488_type-bug-v1.png","type-dark":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277078364_type-dark-v1.png","type-dragon":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277080043_type-dragon-v1.png","type-electric":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277073339_type-electric-v1.png","type-erosion":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277078638_type-erosion-v1.png","type-fairy":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277078871_type-fairy-v1.png","type-fighting":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277078792_type-fighting-v1.png","type-fire":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277074514_type-fire-v1.png","type-flying":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277077130_type-flying-v1.png","type-ghost":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277075460_type-ghost-v1.png","type-grass":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277078030_type-grass-v1.png","type-ground":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277080468_type-ground-v1.png","type-ice":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277069125_type-ice-v1.png","type-machine":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277085417_type-machine-v1.png","type-normal":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277073144_type-normal-v1.png","type-poison":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277079615_type-poison-v1.png","type-psychic":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277079443_type-psychic-v1.png","type-rock":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277074061_type-rock-v1.png","type-steel":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277082398_type-steel-v1.png","type-water":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277068251_type-water-v1.png","watch-frame":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277079589_watch-frame-v1.png"};
;
window.P12_ART_ASSETS={"battle-forest":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277069312_battle-forest-v1.webp","battle-pujiang-deck":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277067568_battle-pujiang-deck-v1.webp","battle-qianhai":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277068770_battle-qianhai-v1.webp","battle-rain-site":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277068025_battle-rain-site-v1.webp","battle-shichahai-earth":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277065046_battle-shichahai-earth-v1.webp","battle-underground":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277065000_battle-underground-v1.webp","city-beijing":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277071500_city-beijing-v1.webp","city-chengdu":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277066295_city-chengdu-v1.webp","city-hangzhou":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277069299_city-hangzhou-v1.webp","city-shanghai":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277065223_city-shanghai-v1.webp","city-shenzhen":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277074892_city-shenzhen-v1.webp","map-beijing-xishan":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277060937_map-beijing-xishan-v1.webp","map-chengdu-qingcheng":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277069077_map-chengdu-qingcheng-v1.webp","map-generic-forest":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277062505_map-generic-forest-v1.webp","map-generic-sea":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277062769_map-generic-sea-v1.webp","map-generic-suburb":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277490562_map-generic-suburb-v2.webp","map-hangzhou-westlake":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277063094_map-hangzhou-westlake-v1.webp","map-shanghai-chongming":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277063928_map-shanghai-chongming-v1.webp","map-shenzhen-coast":"https://42ddc630.wanxiangdengta.pages.dev/file/1794277068260_map-shenzhen-coast-v1.webp"};
;
window.P12_AUDIO_ASSETS={"battleNormal":"https://42ddc630.wanxiangdengta.pages.dev/file/1797931573427_battle-bgm-normal-v1_af7a922c.mp3","battleBoss":"https://42ddc630.wanxiangdengta.pages.dev/file/1797931582061_battle-bgm-boss-v1_1b5f0aed.mp3"};
;
window.P12_SPRITE_DIRS={"360":"N","DeepSeek":"N","Kimi":"N","千问":"N","豆包":"N","文心":"N","MiMo":"N","RWKV":"N","阶跃":"N","智谱":"N","海螺":"N","元宝":"N","雪玉蚕":"L","冻土狼":"L","白泽":"N","冰绡茧":"L","机械光环蝶":"R","雪原鬃熊":"L","铁甲刃鳄":"L","云渊苍龙":"R","墨竹熊仔":"L","沙绳仔":"L","霓裳蛾":"N","覆浪巨鲸":"L","灰缫蛾":"L","趴蝮岩石兽":"L","镜钢武姬":"N","青细噬虫蛇":"R","霜角白鹿":"L","苍翎鸮":"R","迅捷电光鼠":"L","黄纹甜针蜂":"L","果浆雀":"R","翻土穿山甲":"L","金背锦鲤兽":"L","潮汐巨鳍兽":"L","翠羽岩鹰":"L","幽林香蕈怪":"L","金刚甲虫":"L","霜壳龟":"R","黑羽酱香鸭":"R","琉璃雀":"L","白猿":"R","海潮犬":"L","守卫獒":"L","甲鳞穿山兽":"L","绒毛松鼠":"R","红爪湿地水獭":"L","疾风狼":"L","刻冰狐":"L","柴火精":"L","霜鬃雪狼":"L","银羽雀":"R","点金画灵雀":"L","踏浪海豹":"R","铁角盘羊":"L","岩鳞巨蜥":"L","抚林灵象":"L","丝织蝶":"L","云锦雀":"L","素绢蛾":"R","辨角黑羊":"L","白翎海雕":"L","碧叶蝉":"L","古刹听经石龟":"R","巡夜纸灵妖":"L","金纹巨角鹿":"L","墨鳞锦鲤":"R","杭白菊清露雀":"L","磁针偶":"L","嗅灵獾":"R","导向发条蜂":"L","白绒灵蚕":"L","竹节猿":"R","金瞳狸":"L","嗅金獾":"R","冻霜灵狼":"L","裂岩地甲龙":"L","白石灵音雀":"R","紫砂红泥龟":"L","青霜草织蚕":"L","赤羽穿云隼":"R","高原狂风藏獒":"L","荧光岩壁蝾":"R","七彩拂面蝶":"L","青甲巨骨鲵":"L","冰晶彩溪鳟":"L","青角泥水牯":"L","镇水铁背鳌":"R","绒毛踏雪雪鸡":"L","金冠斑纹啸天犬":"R","白顶岩壁雕":"L","钢拳石猿":"L","重装智核机神":"L","绿鳞巨藤巨蜥":"L","高原雪原绒尾犬":"L","灵犀七彩蛙":"L","银鳞鳡鱼":"R","暗影斗犬":"L","改装齿轮犬":"L","回音鸣蝉":"L","火膛穿甲獾":"L","九节接骨木妖":"R","伊犁烈鬃金马":"L","白鹳苍鹤":"R","霜爪猞猁":"L","暗影贼猫":"R","斑腹巨鲵":"R","柴火暖胃犬":"L","赤焰松鼠":"L","苍藤游水蛇":"L","赤焰灶头雀":"R","沧浪灵龟":"L","赤铜打壶雀":"L","靛蓝蜡染蝶":"L","砥柱巨龟":"L","古墨残卷魂":"R","焊铁螳螂":"L","晶刺水母":"L","九死还魂草灵":"L","定流银甲鱼":"L","冷泉雪兔":"L","卤水黑晶兽":"L","缝纫布偶熊":"R","暖炕土泥猪":"L","踏浪青背蟾":"L","扫帚毛刺猬":"L","霜角雪牦牛":"L","绒毛沙狐":"L","威烈黑背獒":"L","微火烤肉獾":"R","转碟巧猴":"L","陶甲重卫":"L","风语隐纹燕":"L","彩羽灵锦雀":"L","白羽划水鹅":"L","律心明镜独角兽":"L","碧潮海音螺":"R","碧羽青竹雀":"R","糖霜暖绒蜂":"L","磁流涡轮飞蝠":"R","疾影灵狐":"L","茯苓药香貂":"L","裂空逆鳞蜥":"L","太湖叠石甲龟":"L","影织雀":"R","碧纹翡翠蜥":"R","电脉红冠雀":"L","高空金眼隼":"L","光影幻镜蝶":"L","红顶灶火雀":"R","金翎天山雕":"R","巡风砂雕":"L","铁背巨雪猿":"R","铁甲碎骨鳄":"L","狂暴钢牙鬃犬":"L","铜嘴通语八哥":"R","嵩岳罗汉猿":"L","裂风雪隼":"L","铁线伏虎犬":"R","熔岩泥傀儡":"L","灵角金斑羚":"R","青斑金丝雀":"L","铁臂金刚猿":"L","灵啄铁木雀":"L","雷速滑行犬":"L","熔火焊斑蜥":"L","紫绒幻音短毛猫":"R","影爪潜行猞猁":"L","七彩绒光蚕":"L","镇宅狮":"R","王可可":"L","肌肉金轮":"L","妲己":"L","真香饭仔":"L","芝士雪豹":"R","法外狂徒张三":"R","肥宅快乐兽":"R","铁铲灵":"R","留影冰镜":"L","苍蓝猿王":"L","幽冥灵猫":"L","邪眸白虎":"L","香肠兽":"L","白月兰灵":"L","鲨齿":"L","裁纸剪灵":"L","暖香壶灵":"L","御剪灵":"L","风缎剑灵":"L","纸梅灯灵":"L","潘达":"R","黄浦巨鲇":"R","橙光重炮":"L","汉墓陶甲兽":"L","冰晶凤雏":"L","青花瓷麟":"L","穿堂风雀":"L","震地巨猿":"L","萨姆":"L","焊锡蛛":"L","碧脉藤蔓精":"L","雪极熊":"L","磁力齿轮球":"R","白娘子":"L","治愈水波水母":"L","卷角褐岩羊":"L","巨鳌蟹":"R","磁灵机":"R","金刚岩石壁虎":"R","油锅狸":"L","素纹水游蛇":"L","糯米灵":"L","火吻蜥":"R","金毛醒狮":"L","皮影影木灵":"L","破浪青甲龟":"L","白霜驼":"L","金桔蜜蜂":"R","彩墨灵蝶":"L","甘草白眉猫":"R","青黛布灵妖":"L","黑鳍巡游鲨":"R","暗夜猎手":"L","脑波蝶":"L","猎风犬":"L","影光蝶":"L","灵羽雀":"R","金光斗猿":"L","碧翠螳螂":"R","苇莺水雉":"L","幻影蝶":"L","苍山雪青崖鹰":"R","白顶长颈鹭":"R","轮回朱雀":"L","定影蝠":"R","竹叶青尾鸠":"R","雪域霜角羚":"R","厚皮长角水牛":"L","泥铠赤腹螯":"L","负重铁角驴":"R","岩脊角羊":"L","浮萍绿背蛙":"L","珠峰踏冰铁角牦牛":"R","踏雪岩羊":"L","重岩穿山甲":"L","草鱼跳跳灵":"R","赤臂石猿":"L","碧木巨猿":"R","锻压钢骨熊":"R","黑斑松岩豹":"R","穿云岩燕":"L","红柳掘土穿山兽":"L","彩翎翠孔雀":"R","气泡水母":"L","锦鳞獭":"R","五香灵嗅狸":"R","紫青蜈蚣":"R","七彩灵香麝":"R","巨钳搬山蟹":"L","尖吻白鲟":"L","斑纹竹叶青":"L","刺蓬沙跳鼠":"L","夯土青背穿山兽":"L","冷凝白霜狐":"L","节拍低音蛙":"R","破浪白鳍豚":"L","青瓷凝乳蛙":"L","发条铜齿雀":"L","烈风黑柴犬":"L","青金石晶蝶":"L","铜壶沸泉雀":"R","铁壁青铜兽":"R","铜线织网蛛":"L","铁爪夜蝠":"R","铁脊穿山甲":"R","闸门沉水蟹":"L","中岳金刚凿":"L","细尾沙狐":"R","铁甲裂地蜥":"R","裂地穿山巨甲兽":"L","踏浪白鳍豚":"R","黑鳍刺豚":"R","烘炉暖气幼兽":"L","五彩经纬蚕":"L","裂波青甲巨鳍鲨":"R","霜甲残耳雪豹":"L","蜂巢微巡雀":"R","镇魂青铜偶":"R","磁锁潜水齿鳄":"L","幽魂啼夜蝠":"L","跃水跳跳蛙":"L","巡林雪獒":"R","凝露白鹤":"L","澜沧浪爪獭":"L","嗅金穿岩犬":"L","晶核凝露蝶":"R","五雷符灵":"L","骚猪皮皮虾":"L","奇门阵灵":"L","绿影潜水巨蜥":"R","胶囊机灵":"L","焚天金炎":"L","像素机灵":"L","翠鳞药蛇":"R","银鬃枪灵":"L","桃木剑灵":"R","玉衡雷印":"R","千机伞灵":"L","鱼丸":"L","沉江巨鳗":"L","凌渊巨鲟":"R","云纹小龙":"R","梅花镖灵":"R","炽尾熔岩犬":"L","警觉长耳狸":"L","裂岩沙蜥":"L","铁羽岩鹰":"L","千两茶叶精":"R","干风沙蜥":"R","青石佛光兽":"L","踏沙双峰驼":"L","润木长吻獭":"L","密林古藤蟒":"L","天子拔地笋":"L","雪绒小尾松鼠":"R","温水水蛭":"L","巨铠海龟":"L","雪斑斑头雁":"R","闸口铁臂蟹":"L","银线飞梭雀":"L","铜轴鸣笛雀":"R","金背正骨灵猿":"L","长喙黑脸琵鹭":"R","裂谷金丝猿":"R","松烟石精":"L","紫藤松鼠":"L","潜影暗鼬":"L","潮汐巨蜥":"R","激流箭燕":"R","酱泥厚甲蟹":"L","窥天灵隼":"L","青囊药灵草":"R","铁砂掌狒狒":"R","锚链海象":"L","墨甲看门獒":"L","墨甲铁掌熊":"R","清弦鸣水鹤":"L","青丝锦织蚕":"R","声波银蝶":"L","磁极合金球":"R","五彩描金雀":"L","冰晶海葵幼妖":"L","铁线影蛛":"L","幽蓝幻网蛛":"L","铁甲撞岩犀":"L","翠甲藤蔓蜥":"L","太极阴阳獬":"R","翠脉灵雀":"L","浮水青颈鸭":"R","钢角巨竹牛":"L","褐顶盘角羚":"L","花岗岩绝壁雕":"L","金瞳影刃豹":"R","锦翎翻江猿":"L","刻冰白狐":"L","衔香青背竹叶蛇":"R","镇宅傩面猿":"L","太湖潜波藻怪":"L","巡波海燕":"R","破浪海雕":"R","紫砂穿山鼠":"L","竹梢青羽鹰":"L","重踏披甲熊":"L","珊瑚愈伤水母":"L","熔金火甲蜥":"L","青甲水影鹭":"L","玄武青砖精":"L","盘根锦鳞蟒":"L","潜泥沙蟒":"L","林梢雀":"R","重装铁角搬运兽":"R","铁掌竹熊":"L","纸鸢雀":"L","藏狙柜":"L","锤背犰狳":"L","鎏金领航隼":"L","帝血战猴":"R","潮汐海灵":"L","百万贴吧网友":"L","金光炁灵":"L","桃溪花仙":"L","紫电刀灵":"L","钢刃剑灵":"L","青莲火灵":"L","风吟鹤":"L","蓝银皇":"L","九宝琉璃塔":"L","渊虹":"R","式神":"L","霜铃刀灵":"L","溯音迅刀":"L","金角龙灵":"L","炽棋火灵":"R","灵药藤":"L","豆宝宝":"N","晚秋喵":"N","零一":"N","星河晶灵":"L","言灵蝶":"L","星尘棒灵":"R","绽红花刃":"L","梅香生灵":"L","万象偶灵":"L","月华镜灵":"L","木鸢":"R","槐芽守护灵":"L","妖刀剑灵":"R","术杖灵":"R","钢甲螳螂":"L","铜芯啮鼠":"L","金鬃烈马":"L","青翼雨燕":"L","__sil:normal":"R","__sil:fire":"L","__sil:water":"R","__sil:grass":"L","__sil:electric":"L","__sil:ice":"L","__sil:fighting":"N","__sil:poison":"N","__sil:ground":"L","__sil:flying":"R","__sil:psychic":"R","__sil:bug":"L","__sil:rock":"R","__sil:ghost":"N","__sil:dragon":"L","__sil:dark":"L","__sil:steel":"R","__sil:fairy":"N","__sil:machine":"L","__sil:erosion":"L","__sil:bloodlust":"N","墨黑蝶":"L","素绫眠蝶":"L","玄纱栖灯灵":"N","烬瞳素心":"N","纸扎哭童":"L","提灯纸傀":"L","哭轿伶":"R","红衣司命君":"L","余烬铁崽":"R","燃轨钢獒":"L","赤炉战狮":"L","铁鬃狮心王":"R","折光幼貂":"L","霓虹影貂":"L","棱镜霓虹貂":"R","千面客":"L","潮星幼龙":"L","星鳍龙":"L","寒渊星龙":"L","寰宇永夜曜君":"N","风尘幼狼":"L","疾雷狼":"L","苍原雷狼":"L","惊蛰雷狼":"L","达里诺尔耐碱硬鳞华子鱼":"L","河胎珠":"L","泥壳小蛟":"L","佩玉蛟":"L","负链河蛟":"L","镇河石碑龙君":"L","破界战神蛟":"L","应龙":"L","影仔":"L","暗刃行者":"L","猩红影客":"N","影流之主":"N","白石崽":"L","石翼卫":"L","古垣禁魔巨像":"N","正义巨像":"N","蓝纹童":"L","负卷旅人":"L","奥术秘纹老者":"R","符文法师":"N","金沙雀":"L","日轮沙隼":"L","黄沙禁军战鹰":"L","沙漠皇帝":"N","三尾狐":"L","月影六尾":"L","绯焰九尾灵狐":"N","九尾妖狐":"N","铜哨雀":"L","礼帽快枪灵":"L","蓝星精准狙击手":"R","皮城女警":"R","墨团":"L","黑爪仔":"L","铃微":"N","小铜铃":"N","艾球":"L","艾绒仔":"L","血痂小恶虎":"L","铁链斗兽虎":"L","暗网铁链嗜血狂虎":"L","灰雾病鹿":"L","断网蚀骨鹿":"L","铁丝蚀骸鹿":"L","艾蒜小熊":"R","白山灵熊":"L","太白古岳巨熊":"N","檀熊":"N","玉角崽":"L","判石兽":"L","解廌":"L","光化门天裁玉麟廌":"L","画墨虎仔":"R","民画虎":"L","松下斑斓虎":"L","啸山白额虎尊":"N","蓝羽鹊":"L","喜鹊仙":"L","七夕织桥鹊姬":"N","银汉鹊仙":"N","青蛟":"L","踏浪角蛟":"L","白鹿潭衔珠灵蛟":"N","腾云苍蛟":"N","彩幡童":"R","巫鼓灵":"N","五方祝舞女":"N","五方巫铃姬":"N","坟萤":"R","勾玉幽灵":"R","新罗金冠灵":"N","千年新罗王陵金冠主":"N","彩丝茧":"N","缎扇蝶":"L","绯扇舞姬":"N","霓裳织命大彩蝶后":"N","啃钉貘":"L","嚼铁貘":"L","红炉铁甲巨貘":"L","不可杀":"L","青火鬼童":"R","金棒鬼怪":"L","赤焰大鬼王":"L","木笑面":"N","面笑灵":"L","河回百戏幻面伶":"L","小石翁":"N","玄武石爷爷":"N","汉拿火山熔岩巨翁":"L","铁角虫":"L","太白重甲锹":"L","太白深山重甲天牛王":"N","橙泡獭":"L","浮囊獭":"L","济州潜涛领航巨獭":"L","小酱缸":"R","酿瓮团":"N","百岁老坛酱菌皇":"N","村门木哨":"R","天下大将军古木神":"N","獐角仔":"L","铁原深林长牙巨獐":"L","绑带猿仔":"R","旋风黑带猿":"L","太极旋踢武圣猿":"L","闪拍小蛾":"L","节拍霓虹蝶":"L","江南霓虹极光雷神":"R","算珠机偶":"R","磁轨工兵":"L","大德天穹量子机神":"N","霜刃雏鹤":"L","冰轨雪鹤":"L","雪岳冰刃银冠鹤皇":"L","三足乌":"N","断弦血丝傀儡蝶":"R","黑曜裂罪煞廌":"R","釜山铁链沧海霸蛟":"R","青环突击灰狼":"L","铁盾深海鲸":"L","双算盘算灵":"N","赤角爆炎狙魔":"R","黑翼肃清魔龙":"R","白塔全视智核":"N","冰晶星轮花灵":"N","猩红羽盔影骑":"R","黑甲噬影蚁将":"L","金耀剑舞灵隼":"L","金甲圆盾憨熊":"R","白鬃裂空狂狮":"L","白衣书页星灵":"N","黑风衣断星魔剑":"L","审判业火剑凰":"N","黑炎千页墨猫":"L","银丝织梦星蛛":"N","王冠饭团光狮":"L","翠风精灵小鹿":"L","暗雷炸毛黑猫":"R","樱辉愈心花蝶":"R","粉扑星妆兔":"N","烛龙":"L","鲲鹏":"L","雪火珠":"N","绯耳小狼":"L","绯火幼狼":"L","朱绳灵狼":"L","星镜白狼":"L","日轮白狼尊":"N","大口真神":"N","八岐大蛇":"N","绵津见":"L","霜团&莓耳":"N","雪耳&绯咪":"N","冰羽&绯缎":"N","雪冕&红棘":"N","红蔷薇&灰姑娘":"N","霜团＆莓耳":"N","雪耳＆绯咪":"N","冰羽＆绯缎":"N","雪冕＆红棘":"N","红蔷薇＆灰姑娘":"N","糖星绒球":"N","缎带星咪":"L","星愿魔法猫姬":"L","像素咪麦":"N","霓虹打歌兔":"R","秋叶原星声甜偶":"N","樱糖小茧":"N","蕾丝糖蝶":"R","琉璃缎蝶姬":"R","樱星恋梦大彩蝶":"N","雪糯团兔":"N","奶霜雪狐":"R","札幌冰晶雪姬":"N","灰微萤":"N","烬纹萤":"R","折鹤净灰灵":"R","千羽镇烬辉凤":"R","迷你机偶仔":"R","疾风摩托机兵":"L","浮游炮银翼机骑":"R","东海零式光翼机神":"N","港湾机鱼仔":"L","潜涛装甲豚":"L","横滨苍蓝舰装机鲸":"L","发条拳套仔":"R","钻头热血机猿":"R","通天红金拳王机":"L","背鳍小火蜥":"R","晶脊喷射龙":"L","阿苏红莲特摄巨兽":"R","新月嫩芽偶":"N","青枫轻甲机童":"L","杜都翠刃机甲武姬":"R","折刃仔":"L","玉钢光剑童":"N","翠锋浮游刃姬":"N","天丛云":"N","灯笼狐仔":"L","绯灯萌狐":"L","狐火妖":"N","伏见千灯玉尾仙":"N","八云古神龙":"L","鸦天狗":"R","大江山酒吞鬼尊":"L","伊势八咫镜姬":"N","鹿岛鲶":"R","水童":"L","断声黑胶傀儡偶":"N","福岛裂核骸蛛":"N","歌舞伎红煞狂鬼":"L","失控要石震海鲶":"R","暴走重工噬铁龙":"N","皮卡丘":"N","喵喵":"N","阿柏怪":"R","瓦斯弹":"N","波斯猫":"L","亚古兽":"L","暴龙兽":"L","机械暴龙兽":"R","战斗暴龙兽":"N","加布兽":"N","加鲁鲁兽":"L","兽人加鲁鲁":"R","金属加鲁鲁兽":"R","比丘兽":"R","巴多拉兽":"N","嘉鲁达兽":"N","凤凰兽":"R","甲虫兽":"N","比多兽":"N","超比多兽":"N","力神比多兽":"N","巴鲁兽":"N","仙人掌兽":"L","花仙兽":"R","蔷薇兽":"L","哥玛兽":"R","海狮兽":"L","祖顿兽":"L","维京兽":"L","巴达兽":"N","天使兽":"N","神圣天使兽":"N","炽天使兽":"R","小狗兽":"R","迪路兽":"N","天女兽":"N","座天使兽":"N","奥米加兽":"R","苍瞳六眼空灵":"N","十影墨狼":"L","绯钉刍灵":"N","净白回春蝶":"L","七三刻度玄刀":"N","洞爷白夜剑灵":"L","定春白巨犬":"N","真选黑狼":"R","纳豆缠丝蜘蛛":"R","霜雪潘先生猫":"N","赤瞳狡狐灵":"L","元气团子柴":"L","猫咪老师":"N","纸符除妖式灵":"N","焦影表":"N","石阶残影灵":"N","残穹停摆巨钟":"N","熔玻":"N","浦上彩琉偶":"N","长崎焦岩彩窗残塔":"N","咔哒机":"R","锈蚀防灾警报柱":"N","铅核卫":"R","黑雨团":"N","废港锈浮标":"L","蚀雨残骨和纸伞":"L","绯蕊蝶灯":"N","赤玫折蝶扇":"N","绯窗蝶影偶":"L","赤玫星窗蝶姬":"N","绯穹":"N","冰霄灵蝶":"L","紫月冰华蝶仙":"R","月穹":"N","霜骨珠":"N","雪茸鹿仔":"L","霜角小灵":"L","寒林骨鹿":"L","极夜霜角灵":"R","冻原寒骨王":"N","温迪戈":"N","雷鸟":"L","乌克特纳":"N","云翎幼隼":"L","黑山雷雕":"L","苍穹雷翼鹫":"L","裂天雷羽皇":"R","白羽雏鹰":"L","峡谷钢爪隼":"L","自由白鹰":"L","星条天鹰":"R","短角犊":"L","铁厂重拳牛":"R","铁拳红铜蛮牛王":"N","烛星猫":"L","占星黑猫":"L","钟楼银月巫姬":"N","午夜星盘魔女":"N","煤灯蛾":"N","雾桥毒鳞蛾":"L","暗谷天蛾使":"N","红眼天蛾王":"L","废厂噬血铁狼":"R","裂变焦晶核骸龙":"L","千手金筹恶魔":"N","黑箱过载裁决机神":"N","铁锁黑湾噬血巨鳄":"R","血泪铁轨骸骏":"L","金穹噬血天秤狮":"L","铆钉雀":"L","银锋摩天隼":"R","摩天钢翼兽":"R","胶片星兔":"N","红毯霓虹星狐":"L","鎏光星影姬":"N","烟雾猎犬":"L","午夜爵士黑豹":"L","暗巷礼帽枭":"L","微推机艇":"R","轨道探星机犬":"L","土星助推重装机":"R","穹宇星舰机神":"N","沼灯偶":"N","铜号幽灵":"L","夜歌巫鳄":"L","浪板豚":"L","珊瑚冲浪旗鱼":"L","碧潮冲浪鳐":"L","苔绒猿":"N","红杉雾林猿":"L","林中巨猿":"N","煤火驹":"R","铁轨野马":"L","熔金烈焰骏":"L","绿砂蜥":"L","琉璃蜥":"L","焦土晶棘龙蜥":"L","三一绿晶巨蜥":"L","灰重蝾":"N","铅壳渗泥龟":"N","衰变铁壳鳌":"L","沙丘狡狼":"R","荒漠郊灵":"L","赤峡幻影狼巫":"N","雪橇熊":"L","苔原极光霜熊":"N","极光冰巨熊":"L","浮石火龟":"N","火山浪龟":"L","风雏隼":"L","卷风草原鹰":"L","焊芯猫":"N","晶轨机狐":"L","量子光环机灵姬":"L","链锯橙犬":"L","契约霜狐":"L","邦布导兔":"N","霜剪鲨":"L","黑箱以太狐":"L","治安以太猎犬":"L","无尾霜刃狐":"R","破坏巨剑苍龙":"R","七天绯拳虎":"L","古花愈心鹿":"N","单翼黑羽剑尊":"R","四叶手里剑隼":"R","重炮铁臂猩":"R","沙德威残影豹":"L","月面霓虹蛛":"N","双霰爆裂恶兔":"N","铬拳重装黑熊":"R","光头披风幼犬":"R","焚炉喷射机鹰":"L","翠念旋风妖姬":"N","暗翠风雪蝶灵":"R","霸王鼓心胖猫":"N","黑曜双剑影狼":"R","闪光细剑白隼":"R","苍冰狙击猞猁":"L","翠风妖精羽马":"L","圣湖露珠":"N","雾鳍幼龙":"L","晨誓剑尾龙":"L","凯尔特圣鳞龙":"L","圣环剑翼龙":"L","圆桌白金龙王":"R","阿瓦隆圣龙":"N","尼斯湖太古渊尊":"L","白垩雏鹫":"L","海风钢羽鹫":"L","多佛崖冠狮鹫":"N","白崖狮鹫":"L","煤眼幼犬":"L","雾沼黑猎犬":"L","沼地黑犬":"L","达特穆尔冥渊犬王":"N","槲寄生幼灵":"L","石环苔鹿灵":"L","橡树德鲁伊使":"L","巨石冬至古树灵姬":"N","霜锚企鹅仔":"L","破冰探险海豹":"L","极南破冰巨鲸王":"L","试剂毒萤":"L","烧瓶彩蛾":"R","剑桥紫雾毒蝶":"L","剧毒炼金彩蝶后":"N","黑雾断冠炼金魔蛛":"N","白教堂噬血链犬王":"N","殖民遗物噬灵巨像":"N","温斯凯尔熔心核骸龙":"L","风笛小幽灵":"L","地窖烛火甲":"N","爱丁堡无头骑士":"L","雾波幼颈兽":"R","高地湖怪":"L","尼斯湖影":"L","炭鳞幼龙":"L","山谷赤翼龙":"L","威尔士红龙":"L","煤烟小齿轮":"N","纺织蒸汽机偶":"N","曼城红砖蒸汽巨像":"R","铆钉拳蟹仔":"N","港口铁拳猩":"L","默西码头重拳霸猿":"L","折角书签枭":"L","羊皮卷智枭":"L","牛津星图大书枭":"L","泉雾泡泡灵":"N","罗马浴池花仙":"N","巴斯金泉水仙姬":"R","玄武铆钉龟":"L","干坞龙骨钢兽":"N","贝尔法斯特巨锚铁鲸":"L","黑羽幼鸦":"L","塔楼渡鸦":"L","伦敦塔冠冕冥鸦":"L","骨瓷小茶杯":"N","茶壶精":"L","暴躁下午茶伯爵壶":"L","铅盒灰蛾":"L","温斯凯尔焦烟怪":"L","冷却塔辐射骨鸮":"L","温斯凯尔核骸巨鸮":"N","衰变泥鳗":"L","重水蚀鳞海蛇":"L","怀表发条鼠":"L","雾街煤气灯灵":"L","大本钟发条律偶":"N","血雾蚊灵":"L","白教堂赤瞳蝠":"L","雾夜绯红爵士蝠":"N","短腿牧羊灵":"L","皇家熊帽卫犬":"L","银蹄幼驹":"L","月雾独角圣驹":"L","苏格兰冠冕星角兽":"L","雾檐小石鬼":"N","煤气灯翼鬼":"N","哥特尖塔夜巡石像鬼":"N","干将双剑影狐":"N","赤晶宝石灵猫":"L","紫樱暗影梦蝶":"L","圆桌壁垒灵盾鹿":"N","银丝圣杯白雪熊":"L","冰晶星猫帕克":"L","苍角流星鬼熊":"L","绯风双刃玉隼":"L","禁书扉页星偶":"L","红茶弦音橘猫":"N","英伦鼓点松饼兔":"L","泉露珍珠泡":"N","银鳍水仙仔":"L","汐铃双尾灵":"L","卢西尼昂泉灵":"L","潮汐筑城仙姬":"N","银翼古堡水神姬":"L","梅露莘":"N","鲁格":"L","晨冠小雏鸡":"L","金冠雄鸡":"L","赤羽剑冠鸡":"L","旭日高卢":"L","棘壳小龙龟":"L","罗讷铁甲龙":"L","塔拉斯孔铁甲龙":"L","蓝弧线圈灵":"R","超导涡轮兽":"L","塞纳核辉雷铠尊":"R","骨廊提灯灵":"N","苍白骨琴使":"N","地下墓穴骸骨乐姬":"L","命运小牌灵":"N","逆位魔术师偶":"N","蒙马特星轮大占卜师":"R","羽帽靴子幼猫":"R","旧港三剑靴猫王":"L","焦糖布蕾铜锅灵":"N","里昂三星炽焰厨偶":"L","酒窖蜗":"L","千年橡木醇酿蜗":"L","银幕星粉蝶":"L","戛纳金棕榈华彩姬":"R","银翼风洞燕":"N","图卢兹超音银隼":"R","掩体铁盾獾":"L","马其诺铁穹堡兽":"L","潮汐铜锚蟹":"L","鹦鹉螺铜壳潜鲸":"L","雪线冰镐羚":"L","勃朗峰冰冠雪狮":"L","檐下小滴水兽":"L","圣母院铅翼滴水兽":"L","假面幽":"L","歌剧院魅影假面伶":"R","热沃当赤瞳幼狼":"L","热沃当嗜血银鬃兽":"L","战壕锈铁虫":"L","凡尔登红土铁盔骸":"L","核废釉毒鳗":"L","拉阿格蓝光核蚀鳐":"R","薰衣草香露蚕":"N","格拉斯琉璃香瓶蝶":"R","琉璃罩玫瑰星狐":"L","马卡龙泡芙糖灵":"N","卡尔纳克夜行立石":"L","凯旋门鎏金战鹰":"L","金剪血绸魔偶后":"L","骸骨圣堂绯红斗兽魔":"N","凡尔登百年焦土战骸巨兽":"L","魅影香雾夜盗狐":"R","勃朗峰永冻裂穹巨兽":"R","卢西尼昂潮汐古堡幻像":"N","寄叶白银浮游机":"L","泥沼星晶魔导偶":"L","蓝帽雷雨灵猫":"L","苍风翠叶灵鹿":"L","绯红狂斩狼王":"L"};
;
window.P12_PULSE_INDEX={"version":1,"generatedAt":"2026-12-31T18:53:10.016Z","sourceCount":375,"indexedCount":154,"skippedSummary":221,"countries":["中国","美国","日本","韩国","英国","法国"],"items":[{"id":"q3700000","order":3700000,"country":"中国","cities":["杭州"],"title":"丝绸城失蚕","recallKey":"丝绸城失蚕","progressTag":"丝绸城失蚕｜","channel":"热帖","hook":"梅雨天的一个早上，郁美珍打开柜台底层的抽屉，竹篾盒空了：养了十一年的雪玉蚕「阿白」，连同盒里的六条小蚕一起不见了。","deadlineDays":2},{"id":"q3700010","order":3700010,"country":"中国","cities":["杭州"],"title":"皮影夜戏","recallKey":"皮影夜戏","progressTag":"皮影夜戏｜","channel":"热帖","hook":"连着三个晚上，清河坊皮影戏馆散戏以后，屠阿四锁好的皮影箱都被从里面顶开了一条缝，影木灵「小影」不见了，天亮前又自己回来，身上沾着巷子里的青苔。","deadlineDays":2},{"id":"q3700020","order":3700020,"country":"中国","cities":["杭州"],"title":"芦苇荡的网","recallKey":"芦苇荡的网","progressTag":"芦苇荡的网｜","channel":"热帖","hook":"西溪湿地一条不开放的深水汊里，骆志平巡查时捞上来一张细密的尼龙网，网眼里卡着三只死掉的野生水獭幼崽和几根白色的鸟羽。","deadlineDays":5},{"id":"q3700030","order":3700030,"country":"中国","cities":["北京"],"title":"后海寄放处的夜鸣","recallKey":"后海寄放处夜鸣","progressTag":"后海寄放处夜鸣｜","channel":"热帖","hook":"北京东城南锣鼓巷与什刹海后海一带。路过的驯兽师踏进黑漆木门小院寄放异兽，或在后海听老街坊念叨夜半怪响时撞见。","deadlineDays":2},{"id":"q3700035","order":3700035,"country":"中国","cities":["上海"],"title":"外滩引航灯下的迷途","recallKey":"外滩引航迷途｜","progressTag":"外滩引航迷途｜","channel":"热帖","hook":"上海黄浦外滩江堤观景平台至十六铺三号码头一带。路过的驯兽师登堤吹江风或走近浦江馆散货轮跳板时自然撞见。","deadlineDays":5},{"id":"q3700040","order":3700040,"country":"中国","cities":["成都"],"title":"宽窄巷子老茶碗的秘密","recallKey":"宽窄老茶碗秘闻","progressTag":"宽窄老茶碗秘闻｜","channel":"热帖","hook":"成都宽窄巷子老茶馆内坪，或锦江望江楼绿道岸边。路过的驯兽师坐茶馆品盖碗茶或撞见院落翻修声响时入局。","deadlineDays":2},{"id":"q3700045","order":3700045,"country":"中国","cities":["北京","广州"],"title":"北京路广彩窑火熄","recallKey":"北京路广彩窑火｜","progressTag":"北京路广彩窑火｜","channel":"热帖","hook":"广州越秀北京路步行街旁广彩工坊天井回廊。路过的驯兽师进老宅赏瓷或闻街坊议论老窑动静时自然撞见。","deadlineDays":5},{"id":"q3700050","order":3700050,"country":"中国","cities":["南京"],"title":"秦淮城砖夜啼","recallKey":"秦淮城砖夜啼","progressTag":"秦淮城砖夜啼｜","channel":"热帖","hook":"南京夫子庙秦淮河水上茶摊，或玄武湖明城墙马道一带。路过的驯兽师夜游画舫饮茶或驻足古城墙脚下时撞见。","deadlineDays":5},{"id":"q3700055","order":3700055,"country":"中国","cities":["苏州"],"title":"平江水巷的漏水摇橹船","recallKey":"平江漏水摇橹船｜","progressTag":"平江漏水摇橹船｜","channel":"热帖","hook":"苏州姑苏区平江路石板古巷水埠，或拙政园倒影楼回廊一带。路过的驯兽师清早散步准备坐摇橹船或逛园林时撞见。","deadlineDays":5},{"id":"q3700060","order":3700060,"country":"中国","cities":["武汉"],"title":"江汉一号夜渡惊涛","recallKey":"江汉一号夜渡","progressTag":"江汉一号夜渡｜","channel":"热帖","hook":"武汉长江轮渡江汉一号甲板，或武昌蛇山黄鹤楼前广场。路过的驯兽师赶末班渡轮横渡长江，或在黄鹤楼看游文彬打包拓片准备渡江时入局。","deadlineDays":5},{"id":"q3700065","order":3700065,"country":"中国","cities":["天津"],"title":"古文化街会跑的泥人","recallKey":"古文化街奔跑泥人","progressTag":"古文化街奔跑泥人｜","channel":"热帖","hook":"天津南开古文化街泥人张老作坊，或和平五大道民园广场环形跑道。","deadlineDays":2},{"id":"q3700070","order":3700070,"country":"中国","cities":["泉州"],"title":"蚵壳厝海风借宿客","recallKey":"蚵壳厝海风借宿","progressTag":"蚵壳厝海风借宿｜","channel":"热帖","hook":"福建泉州蟳埔村蚵壳厝巷道，或鲤城西街开元寺山门前润饼皮摊。","deadlineDays":5},{"id":"q3700075","order":3700075,"country":"中国","cities":["昆明"],"title":"斗南花市午夜异香","recallKey":"斗南花市午夜香","progressTag":"斗南花市午夜香｜","channel":"热帖","hook":"云南昆明斗南花卉市场交易大厅夜间花垛区，或滇池草海大堤野护站。","deadlineDays":5},{"id":"q3700080","order":3700080,"country":"中国","cities":["拉萨"],"title":"雅鲁藏布悬崖采蜜单","recallKey":"悬崖采蜜急单","progressTag":"悬崖采蜜急单｜","channel":"派单","hook":"西藏拉萨八廓街藏药材行，或林芝墨脱雅鲁藏布大峡谷南迦巴瓦悬崖路段。","deadlineDays":5},{"id":"q3700085","order":3700085,"country":"中国","cities":["敦煌"],"title":"沙州夜市的红柳烤串之争","recallKey":"沙州夜市烤串争","progressTag":"沙州夜市烤串争｜","channel":"热帖","hook":"甘肃敦煌沙州夜市红柳烤肉摊，或莫高窟微气候监测站旁。路过的驯兽师夜逛夜市吃串或听监测员聊起近风向时自然撞见。","deadlineDays":5},{"id":"q3700100","order":3700100,"country":"中国","cities":["北京"],"title":"哪都通加急失物单","recallKey":"哪都通加急失物单","progressTag":"哪都通加急失物单｜","channel":"派单","hook":"北京哪都通华北大区分部库房门口，大清早就听见铁皮门哐当乱响。","deadlineDays":5},{"id":"q3700110","order":3700110,"country":"中国","cities":["杭州"],"title":"兴欣午夜数据测","recallKey":"兴欣午夜数据测｜","progressTag":"兴欣午夜数据测｜","channel":"热帖","hook":"深夜一点半，杭州嘉世俱乐部斜对面的兴欣网吧二楼还亮着一排白炽灯。","deadlineDays":2},{"id":"q3700120","order":3700120,"country":"中国","cities":["杭州"],"title":"涂山脚下的红线欠条","recallKey":"涂山红线欠条","progressTag":"涂山红线欠条｜","channel":"私信","hook":"杭州西湖通往涂山的青石山道口，清晨挂出块新刷木牌，上头龙飞凤舞写着「欠债还钱」。","deadlineDays":5},{"id":"q3700130","order":3700130,"country":"中国","cities":["深圳"],"title":"今州外墙残象哨班","recallKey":"今州残象哨班｜","progressTag":"今州残象哨班｜","channel":"派单","hook":"深圳郊外今州城北侧石城墙下，天刚蒙蒙亮就围了几名披旧披风的轮值驯兽师，墙垛布告栏贴着一张印有令尹府红印的急募短笺。","deadlineDays":5},{"id":"q3700140","order":3700140,"country":"中国","cities":["重庆"],"title":"空中花园补给缆车停摆","recallKey":"空中花园缆车停摆｜","progressTag":"空中花园缆车停摆｜","channel":"热帖","hook":"傍晚渝江风急，吹得重庆上空漂浮巨兽背上的要塞「空中花园」底部探照灯连连晃动。","deadlineDays":5},{"id":"q3700150","order":3700150,"country":"中国","cities":["上海","苏州"],"title":"停站列车的失落留言页","recallKey":"星穹列车留言页","progressTag":"星穹列车留言页｜","channel":"热帖","hook":"三月上海清晨水汽微凉，停在老站台的银灰列车车头亮着暖灯。","deadlineDays":5},{"id":"q3700160","order":3700160,"country":"中国","cities":["上海","桂林"],"title":"胶囊公司的失灵龙珠雷达","recallKey":"失灵龙珠雷达｜","progressTag":"失灵龙珠雷达｜","channel":"热帖","hook":"上海胶囊公司顶层实验室玻璃窗后，清早就传出敲打铝壳的脆响。","deadlineDays":5},{"id":"q3700170","order":3700170,"country":"中国","cities":["北京","广州"],"title":"往生堂的清仓半价传单","recallKey":"往生堂半价传单","progressTag":"往生堂半价传单｜","channel":"热帖","hook":"三月广州回南天方歇，北京路口布告栏一夜冒出整墙大红打油诗传单：“春日大酬宾，最后一程不迷路！","deadlineDays":5},{"id":"q3700180","order":3700180,"country":"中国","cities":["广州"],"title":"会馆走失的登记证","recallKey":"会馆走失登记证｜","progressTag":"会馆走失登记证｜","channel":"私信","hook":"广州老街妖灵会馆石阶上，六岁模样的罗小黑急得缩成一团小黑猫打转，尾巴分出四只小黑咻满地乱滚。","deadlineDays":5},{"id":"q3700190","order":3700190,"country":"中国","cities":["珠海"],"title":"发廊的半价剪毛奇案","recallKey":"小鸡岛剪毛奇案｜","progressTag":"小鸡岛剪毛奇案｜","channel":"热帖","hook":"珠海小鸡岛日头正好，大保健发廊门框斜贴着张大红纸：“开春优惠！","deadlineDays":2},{"id":"q3700200","order":3700200,"country":"中国","cities":["成都"],"title":"史莱克夕阳双打约战","recallKey":"史莱克夕阳约战｜","progressTag":"史莱克夕阳约战｜","channel":"私信","hook":"傍晚成都晚霞铺满天边，史莱克学院斗魂场石柱投出长长影子。","deadlineDays":2},{"id":"q3700210","order":3700210,"country":"中国","cities":["乌鲁木齐"],"title":"云岚武馆的火兽淬炼试","recallKey":"云岚火兽淬炼试｜","progressTag":"云岚火兽淬炼试｜","channel":"热帖","hook":"乌鲁木齐城西云岚武馆平时剑气清冷，今天门上却挂了块“午后闭馆试炉”木牌，檐后飘出一缕辣苦药烟。","deadlineDays":5},{"id":"q3700220","order":3700220,"country":"中国","cities":["昆明","大理","丽江"],"title":"七玄门药园的一株异草","recallKey":"七玄门药园异草","progressTag":"七玄门药园异草｜","channel":"热帖","hook":"滇川深山清晨总罩着乳白山雾。七玄门药园石埂外，身穿青布衣的管事韩立蹲在田埂盯了整一个时辰，腰间药囊扣得死紧，臂上灵药藤微抬梢尖戒备。","deadlineDays":5},{"id":"q3700230","order":3700230,"country":"中国","cities":["长沙"],"title":"灵槐树下误闯的夜归人","recallKey":"灵槐夜归人｜","progressTag":"灵槐夜归人｜","channel":"热帖","hook":"长沙郊外夜里细雨绵绵，路灯昏黄照不清双黄线。那条只有特定人能瞧见的罗刹街口，只剩灵槐焚毁后的漆黑残桩与一枝刚抽绿的小嫩芽。","deadlineDays":2},{"id":"q3700240","order":3700240,"country":"中国","cities":["西安"],"title":"唐风药房的怪味兽粮","recallKey":"唐风药房怪味粮｜","progressTag":"唐风药房怪味粮｜","channel":"热帖","hook":"西安高墙深院的唐风宫苑里，清晨本只飘着石榴花与汤药气，今早翡翠宫西侧药房却冒出刺鼻甜焦酸味，门口几只精养的彩羽灵锦雀缩成毛团直打喷嚏。","deadlineDays":5},{"id":"q3700250","order":3700250,"country":"中国","cities":["西安"],"title":"平安京夜半自飞的纸鹤群","recallKey":"平安京夜飞纸鹤","progressTag":"平安京夜飞纸鹤｜","channel":"热帖","hook":"西安城外依唐长安复建的古城「平安京」今夜失了安宁。戌时刚过，数十只栖在城东「晴明」木牌老宅檐下的白色符纸鹤式神突然腾空乱飞，绕着城墙夜靶场与…","deadlineDays":2},{"id":"q3700260","order":3700260,"country":"中国","cities":["西安"],"title":"墨家机关兽走火风波","recallKey":"墨家机关走火","progressTag":"墨家机关走火｜","channel":"热帖","hook":"西安碑林旁墨家小院午后炸出一串铜轮撞击声，窗纸破开窟窿，一只木头发条送药机关雀扑棱木翅冲上屋顶，顺东南风没了影！","deadlineDays":5},{"id":"q3700270","order":3700270,"country":"中国","cities":["上海"],"title":"照相馆的一张旧赛场合影","recallKey":"旧赛场合影案｜","progressTag":"旧赛场合影案｜","channel":"热帖","hook":"上海老弄堂早点铺间的「时光照相馆」里，老挂钟咔嗒走得慢半拍。","deadlineDays":5},{"id":"q3700300","order":3700300,"country":"中国","cities":["杭州"],"title":"大肥鱼的深夜漂流记","recallKey":"大肥鱼深夜漂流","progressTag":"大肥鱼深夜漂流｜","channel":"热帖","hook":"深夜杭州西湖白堤风凉水静，柳梢垂进暗蓝湖面。岸边石凳摆着只掉漆铝饭盒与半碗凉白饭，几步外的浅水里，一条比人还长的海蓝色鲸鱼尾正晃着亮橙浮球轻…","deadlineDays":5},{"id":"q3700310","order":3700310,"country":"中国","cities":["北京"],"title":"景山四合院的催稿茶局","recallKey":"景山四合院催稿","progressTag":"景山四合院催稿｜","channel":"热帖","hook":"北京景山东街胡同深处，老四合院后窗正对神武门角楼。三月下旬全国签售巡回临近，院门外却聚了背大包的书迷与一位急得直转圈的编辑。","deadlineDays":2},{"id":"q3700320","order":3700320,"country":"中国","cities":["长沙"],"title":"湘江晚风里的灰猫耳","recallKey":"湘江晚风灰猫耳","progressTag":"湘江晚风灰猫耳｜","channel":"热帖","hook":"傍晚七点半的长沙，岳麓区桃子湖畔吹来微凉江风，桃子湖社区异兽诊所外的柳树道突然响起尖利炸毛声。","deadlineDays":5},{"id":"q3700330","order":3700330,"country":"中国","cities":["北京"],"title":"三棱镜折出的百万字长卷","recallKey":"三棱镜百万字长卷","progressTag":"三棱镜百万字长卷｜","channel":"热帖","hook":"北京海淀中关村创业大街一角的咖啡馆门外排着拐弯长队，玻璃窗上却贴着张「暂歇一刻钟」的便签。","deadlineDays":5},{"id":"q3700340","order":3700340,"country":"中国","cities":["杭州"],"title":"西溪园区的分身迷路乌龙","recallKey":"西溪分身迷路","progressTag":"西溪分身迷路｜","channel":"派单","hook":"杭州西溪园区相连西溪湿地的月亮门回廊下，午后穿堂风吹得水杉沙沙响。","deadlineDays":5},{"id":"q3700350","order":3700350,"country":"中国","cities":["北京","上海"],"title":"街头短片挑战赛的圆脸裁判","recallKey":"圆脸裁判短片赛｜","progressTag":"圆脸裁判短片赛｜","channel":"热帖","hook":"周末午后上海武康大楼转角街区（北京三里屯或王府井广场也常能遇上），梧桐影里支起一座热闹的「奇趣搭档短片擂台」。","deadlineDays":5},{"id":"q3700360","order":3700360,"country":"中国","cities":["北京"],"title":"老前辈的冬日暖茶与古籍局","recallKey":"老前辈冬日茶局｜","progressTag":"老前辈冬日茶局｜","channel":"热帖","hook":"北京海淀园区旁一处清幽茶舍的木廊尽头，窗外风凉，炭炉却熬着滚烫熟普。","deadlineDays":5},{"id":"q3700370","order":3700370,"country":"中国","cities":["杭州","深圳"],"title":"太极玉佩与南山红包雨","recallKey":"南山太极红包雨｜","progressTag":"南山太极红包雨｜","channel":"私信","hook":"深圳南山腾讯大楼一层临街茶铺外，午后日头正烈，铺檐树荫下却奇异飘着几粒细碎清雪。","deadlineDays":5},{"id":"q3700380","order":3700380,"country":"中国","cities":["北京"],"title":"清华园边上的文献抢救夜","recallKey":"清华园文献抢救夜","progressTag":"清华园文献抢救夜｜","channel":"热帖","hook":"夜幕下的北京海淀中关村东路，马路对面便是清华园高大静谧的老榆树影。","deadlineDays":5},{"id":"q3700390","order":3700390,"country":"中国","cities":["北京","杭州"],"title":"兔耳耳机的环园拉练赛","recallKey":"兔耳环园拉练｜","progressTag":"兔耳环园拉练｜","channel":"热帖","hook":"午后的北京海淀小米科技园南门连廊前，塑胶跑道晒得暖烘烘。","deadlineDays":5},{"id":"q3700400","order":3700400,"country":"中国","cities":["上海"],"title":"徐汇滨江的拟音外景团","recallKey":"徐汇拟音外景团｜","progressTag":"徐汇拟音外景团｜","channel":"热帖","hook":"傍晚六点前的上海徐汇滨江栈道，江风带着咸湿暖意扑面吹来。","deadlineDays":5},{"id":"q3700410","order":3700410,"country":"中国","cities":["北京","上海"],"title":"云锦路出逃的桌面呆毛","recallKey":"云锦路出逃呆毛","progressTag":"云锦路出逃呆毛｜","channel":"热帖","hook":"午后暖阳透进上海徐汇云锦路梧桐枝隙，共享写字铺门口摆着台长方形桌面显示屏，画面角落原本乖乖站着的小小身影不知何时没了踪影。","deadlineDays":5},{"id":"q3700420","order":3700420,"country":"中国","cities":["北京","上海","杭州"],"title":"旧掌机里的开源流浪孤女","recallKey":"旧掌机流浪孤女｜","progressTag":"旧掌机流浪孤女｜","channel":"私信","hook":"上海田子坊、杭州小河直街或北京胡同那些僻静老咖啡馆里，木吧台角落偶会留下一台掉了半圈漆的巴掌大旧款掌机。","deadlineDays":5},{"id":"q3700430","order":3700430,"country":"中国","cities":["北京"],"title":"酒仙桥红衣防骗实战课","recallKey":"酒仙桥防骗实战课｜","progressTag":"酒仙桥防骗实战课｜","channel":"暗网","hook":"北京朝阳酒仙桥360大厦广场前（隔条街便是798艺术区），红底白字的「街区防坑实战宣讲会」刚刚开锣。","deadlineDays":3},{"id":"q3700440","order":3700440,"country":"中国","cities":["北京","杭州"],"title":"演讲厅后失落的蓝页手卡","recallKey":"演讲厅失落手卡｜","progressTag":"演讲厅失落手卡｜","channel":"热帖","hook":"下午五点北京海淀某高校演讲厅刚散场，人群顺过道往外涌。讲台前花白头发、戴细框眼镜的李开复正耐心听学生发问，时不时夹一两个洋词温和指点；后台金…","deadlineDays":5},{"id":"q3700500","order":3700500,"country":"中国","cities":["北京"],"title":"龙翼之下不眠夜","recallKey":"龙翼之下不眠夜","progressTag":"龙翼之下不眠夜｜","channel":"私信","hook":"地点落于北京奥林匹克公园东侧国家队集训中心。【起因与冲突】 临近七月世界赛，有人把凌霄内部赛故意留手的几秒画面剪成慢放四处散播，嘲讽她全靠龙…","deadlineDays":5},{"id":"q3700510","order":3700510,"country":"中国","cities":["长沙","凤凰"],"title":"湘西雨夜引魂铃","recallKey":"湘西雨夜引魂铃","progressTag":"湘西雨夜引魂铃｜","channel":"暗网","hook":"地点落于湘西凤凰老巷与长沙太平街旧货市。【起因与冲突】 林氏那枚祖传引魂铜铃是镇抚山林旧灵的老信物，偏被混账堂兄偷摸典给流窜湘西与长沙的黑市…","deadlineDays":5},{"id":"q3700520","order":3700520,"country":"中国","cities":["上海"],"title":"十六铺码头的旧船票","recallKey":"十六铺码头的旧船票","progressTag":"十六铺码头的旧船票｜","channel":"热帖","hook":"地点落于上海十六铺外侧泊位与浦江馆万吨旧散货轮。【起因与冲突】 港口管委会新理事联手地产商嫌老散货轮有碍外滩观瞻，咬定浦江馆拿不出当年永久系…","deadlineDays":5},{"id":"q3700530","order":3700530,"country":"中国","cities":["哈尔滨"],"title":"零下三十度的未完冰雕","recallKey":"零下三十度的未完冰雕","progressTag":"零下三十度的未完冰雕｜","channel":"热帖","hook":"地点落于哈尔滨防洪纪念塔石砌工坊与松花江采冰场。【起因与冲突】 这座按老机车厂纪念样式雕刻的「松江铁桥与冰鹿」原用松花江心四十厘米厚头道透冰…","deadlineDays":5},{"id":"q3700540","order":3700540,"country":"中国","cities":["杭州"],"title":"断桥后台的一折清音","recallKey":"断桥后台的一折清音","progressTag":"断桥后台的一折清音｜","channel":"热帖","hook":"地点落于杭州西湖断桥馆水榭戏台与后台。【起因与冲突】 越剧名伶会演暨断桥馆考评在即，偏逢后台连续出怪：存衣箱莫名发潮起霉，水榭桩下湖水也飘出…","deadlineDays":5},{"id":"q3700550","order":3700550,"country":"中国","cities":["成都"],"title":"竹海夜巡与挑食滚滚","recallKey":"竹海夜巡与挑食滚滚","progressTag":"竹海夜巡与挑食滚滚｜","channel":"暗网","hook":"地点落于成都望江楼公园竹海馆后院与荷花池药材市。【起因与冲突】 这只左耳微缺的救助墨竹熊仔平日圆滚乖巧，近三天却突然变得格外挑嘴，不仅掀翻满…","deadlineDays":2},{"id":"q3700560","order":3700560,"country":"中国","cities":["上海"],"title":"安可后的夜宵摊","recallKey":"安可后的夜宵摊","progressTag":"安可后的夜宵摊｜","channel":"暗网","hook":"地点落于上海梅赛德斯奔驰文化中心暗巷、苏州河铁桥与福州路深夜面摊。","deadlineDays":5},{"id":"q3700570","order":3700570,"country":"中国","cities":["澳门"],"title":"新口岸的零赔率筹码","recallKey":"新口岸的零赔率筹码","progressTag":"新口岸的零赔率筹码｜","channel":"暗网","hook":"地点落于澳门新口岸老回力赌厅顶层贵宾包厢与路环海滨。【起因与冲突】 当年在十六浦教小美玲认骰子的老荷官早已退隐路环，偏偏他孙儿近日被一伙跨境…","deadlineDays":5},{"id":"q3700580","order":3700580,"country":"中国","cities":["无锡"],"title":"丁蜀镇雨夜开窑记","recallKey":"丁蜀镇雨夜开窑记","progressTag":"丁蜀镇雨夜开窑记｜","channel":"私信","hook":"地点落于江苏宜兴丁蜀镇紫砂陶土行与老龙窑山坡。【起因与冲突】 丁蜀后山老龙窑今夜正赶上一批稀罕的「含灵地脉紫砂壶」封火候温，谁料暴雨泡松背坡…","deadlineDays":2},{"id":"q3700590","order":3700590,"country":"中国","cities":["喀什"],"title":"东巴扎深夜急诊灯","recallKey":"东巴扎深夜急诊","progressTag":"东巴扎深夜急诊｜","channel":"热帖","hook":"地点落于喀什艾提尕尔广场东侧、东巴扎土陶街拐角边境诊所。","deadlineDays":5},{"id":"q3700600","order":3700600,"country":"中国","cities":["北京"],"title":"北体大操场的补考裁判哨","recallKey":"北体大裁判哨","progressTag":"北体大裁判哨｜","channel":"热帖","hook":"地点落于北京海淀北京体育大学田径场与训战坪。【起因与冲突】 大一这年周小满原想借着二级裁判底子再考过实操升档，谁料校内模拟考遇上个爱耍滑的高…","deadlineDays":5},{"id":"q3700610","order":3700610,"country":"中国","cities":["深圳"],"title":"前海断流两分钟","recallKey":"前海断流两分钟","progressTag":"前海断流两分钟｜","channel":"热帖","hook":"地点落于深圳前海馆全息解说台、前海跨海浮岛赛道与华强北市场。","deadlineDays":5},{"id":"q3700620","order":3700620,"country":"中国","cities":["重庆"],"title":"解放碑地下的缝合线与滚烫面","recallKey":"解放碑急救夜面","progressTag":"解放碑急救夜面｜","channel":"暗网","hook":"地点落于重庆解放碑地下防空洞格斗场医疗间与洞外石阶夜摊。","deadlineDays":5},{"id":"q3700630","order":3700630,"country":"中国","cities":["北京"],"title":"顺义五点钟的水上靶场","recallKey":"顺义五点水上靶场","progressTag":"顺义五点水上靶场｜","channel":"热帖","hook":"地点落于北京顺义天竺封闭训练营水上靶场。【起因与冲突】 远渡北来备战三连冠，干燥北方循环池水质与桑托斯海盐终差几分。","deadlineDays":5},{"id":"q3700640","order":3700640,"country":"中国","cities":["深圳"],"title":"前海顶楼的失控字符雨","recallKey":"前海顶楼失控夜｜","progressTag":"前海顶楼失控夜｜","channel":"私信","hook":"深圳前海馆顶层监控室及全息浮岛赛道（亦可因夜间推流异常断帧或陆子衡深夜私信入局）。","deadlineDays":5},{"id":"q3700650","order":3700650,"country":"中国","cities":["上海"],"title":"地下铁笼外的裂伤绷带","recallKey":"铁笼外裂伤绷带","progressTag":"铁笼外裂伤绷带｜","channel":"暗网","hook":"上海四川北路地下搏击场生铁梯转角、提篮桥后巷或苏州河夜道（亦可因陆大勇嘴漏或地下传出影刃夜叉重伤消息入局）。","deadlineDays":5},{"id":"q3700660","order":3700660,"country":"中国","cities":["北京","乌鲁木齐","伊犁","延庆"],"title":"天山风口的折翼金雕","recallKey":"天山风口折翼雕","progressTag":"天山风口折翼雕｜","channel":"暗网","hook":"北京延庆海坨山训练营风口，或新疆伊犁牧区、乌鲁木齐大巴扎一带。","deadlineDays":5},{"id":"q3700670","order":3700670,"country":"中国","cities":["杭州"],"title":"武林广场最晚熄灯的沙袋房","recallKey":"武林沙袋房夜灯","progressTag":"武林沙袋房夜灯｜","channel":"暗网","hook":"杭州武林广场地下俱乐部沙袋房、城站醒神水铺或黄龙中心外廊。","deadlineDays":2},{"id":"q3700680","order":3700680,"country":"中国","cities":["香港"],"title":"旺角霓虹下欠人情的茶餐厅","recallKey":"旺角霓虹茶餐厅","progressTag":"旺角霓虹茶餐厅｜","channel":"暗网","hook":"香港旺角西洋菜南街茶餐厅、阿Ken三楼水货铺阁楼或湾仔当铺。","deadlineDays":2},{"id":"q3700690","order":3700690,"country":"中国","cities":["苏州"],"title":"平江路断弦的三弦调","recallKey":"平江路断弦三弦","progressTag":"平江路断弦三弦｜","channel":"热帖","hook":"苏州平江路石板古巷琵琶语茶楼、山塘街玉涵堂码头或水巷石桥。","deadlineDays":5},{"id":"q3700700","order":3700700,"country":"中国","cities":["上海"],"title":"急救科通宵值班室的温咖啡","recallKey":"急救科通宵咖啡｜","progressTag":"急救科通宵咖啡｜","channel":"热帖","hook":"上海延安东路急救分站配药间、医疗中心值班室或雷暴夜张江跨区路段。","deadlineDays":5},{"id":"q3700710","order":3700710,"country":"中国","cities":["长沙"],"title":"解放西路午夜未发行的鼓点","recallKey":"解放西未发行鼓点","progressTag":"解放西未发行鼓点｜","channel":"暗网","hook":"长沙解放西路地下潮流俱乐部、坡子街火宫殿或太平街夜巷。【起因与冲突】 黄少波闭关半年打磨的新曲母盘前夜从后台失窃。","deadlineDays":5},{"id":"q3700720","order":3700720,"country":"中国","cities":["郑州"],"title":"嵩山晨钟与踢坏的旧木桩","recallKey":"嵩山晨钟旧木桩","progressTag":"嵩山晨钟旧木桩｜","channel":"暗网","hook":"河南登封少林寺塔林外演武场、嵩阳书院或郑州二七广场合记面馆。","deadlineDays":5},{"id":"q3701000","order":3701000,"country":"中国","cities":["上海"],"title":"熊猫TV风波","recallKey":"熊猫TV","progressTag":"熊猫TV风波｜","channel":"热帖","hook":"【这是什么】 熊猫TV 是王思聪在上海办的驯兽对战直播平台，签了一大批明星和主播，头牌是 PDD；开张起就跟斗鱼打得最凶，业内都说是「反斗鱼…","deadlineDays":5},{"id":"q3701010","order":3701010,"country":"中国","cities":["苏州"],"title":"姑苏夜跑讲师谈","recallKey":"姑苏夜跑讲师谈","progressTag":"姑苏夜跑讲师谈｜","channel":"热帖","hook":"【这是什么】 陆致远，原本是苏州一家民间考学规划院的名师。","deadlineDays":5},{"id":"q3701020","order":3701020,"country":"中国","cities":["重庆"],"title":"渝江大橘闹江","recallKey":"渝江大橘闹江","progressTag":"渝江大橘闹江｜","channel":"热帖","hook":"【这是什么】 重庆两江交汇的滚滚江水里，近来冒出了一只胖得惊人的水妖巨猫江心巨型橘色水猫，水属性/一般属性，究极体巨型。","deadlineDays":5},{"id":"q3701030","order":3701030,"country":"中国","cities":["武汉"],"title":"斗鱼变天","recallKey":"斗鱼变天","progressTag":"斗鱼变天｜","channel":"热帖","hook":"【这是什么】 斗鱼是武汉的老牌驯兽对战直播平台，在纳斯达克上市，前几年还是全国游戏直播的头号。","deadlineDays":5},{"id":"q3701040","order":3701040,"country":"中国","cities":["重庆","澳门","佛山"],"title":"华夏江湖武林大擂台","recallKey":"华夏江湖武林大擂台","progressTag":"华夏江湖武林大擂台｜","channel":"暗网","hook":"【这是什么】 十年一度的「华夏江湖武林大擂台」原本只是岭南、中原、巴蜀与沪杭几脉民间拳馆和街头武人串起来的传统会武，守的是「以人御兽、气劲合…","deadlineDays":2},{"id":"q3701050","order":3701050,"country":"中国","cities":["上海","苏州"],"title":"浦江霓虹夜与歌姬拍卖","recallKey":"浦江霓虹夜与歌姬拍卖","progressTag":"浦江霓虹夜与歌姬拍卖｜","channel":"暗网","hook":"【这是什么】 霓虹倒映的黄浦江夜航道与苏州河莫干山路老冷库暗巷之间，正藏着一场极度凶险的黑市暗拍。","deadlineDays":5},{"id":"q3701060","order":3701060,"country":"中国","cities":["凤凰"],"title":"湘西凤凰百鬼裂隙","recallKey":"湘西凤凰百鬼裂隙","progressTag":"湘西凤凰百鬼裂隙｜","channel":"热帖","hook":"【这是什么】 凤凰古城北门外十余里阴山断崖深处，掩着一道湘西古法巫傩封压了百余年的地气裂口，当地老人管那儿叫「阴山折缝」。","deadlineDays":5},{"id":"q3701070","order":3701070,"country":"中国","cities":["北京"],"title":"北京外卡赛黑芯干扰门","recallKey":"北京外卡赛黑芯干扰门","progressTag":"北京外卡赛黑芯干扰门｜","channel":"暗网","hook":"【这是什么】 二〇二六年六月中旬，第23届世界赛公开外卡赛在北京工人体育场及附属场馆正式拉开帷幕——年中排名跻身世界前两千的数千位强手蜂拥入…","deadlineDays":5},{"id":"q3701080","order":3701080,"country":"中国","cities":["哈尔滨"],"title":"冰城极夜暴雪围城","recallKey":"冰城极夜暴雪围城","progressTag":"冰城极夜暴雪围城｜","channel":"热帖","hook":"【这是什么】 二月末春寒未退，一股滞留北疆上空的异常极地冷涡突然南压，将本该逐渐解冻的哈尔滨和大小兴安岭重新拖入接近零下四十度的极夜暴雪。","deadlineDays":2},{"id":"q3701090","order":3701090,"country":"中国","cities":["杭州","西安","敦煌"],"title":"长安地宫星宿匣异动","recallKey":"长安地宫星宿匣异动","progressTag":"长安地宫星宿匣异动｜","channel":"暗网","hook":"【这是什么】 西安城墙永宁门与碑林三学街之间的市政管廊深孔钻探工程，夜间意外震裂了埋藏在地下两丈深处的一座汉唐合葬护陵夹室。","deadlineDays":2},{"id":"q3702000","order":3702000,"country":"中国","cities":["宁波"],"title":"浦江夜航","recallKey":"浦江夜航｜","progressTag":"浦江夜航｜","channel":"暗网","hook":"有人借黄浦江的夜航道往外运异兽：都是没登记的幼崽，从苏北、皖南收来，在十六铺旧水上加油站底下的浮桥过一夜，再顺江出吴淞口，到宁波穿山港塞进集…","deadlineDays":4},{"id":"q3702010","order":3702010,"country":"中国","cities":["凤凰","漠河"],"title":"冰灯失窃","recallKey":"冰灯失窃｜","progressTag":"冰灯失窃｜","channel":"暗网","hook":"冰雪大世界的主塔是冰城馆馆主柯雪领着老冰雕工匠杜青山雕的，塔顶那只冰晶凤凰用的是松花江最深处采的老冰，里面冻着一只没醒的冰属性异兽卵，雕的时…","deadlineDays":5},{"id":"q3702020","order":3702020,"country":"中国","cities":["洛阳"],"title":"长安地宫","recallKey":"长安地宫｜","progressTag":"长安地宫｜","channel":"暗网","hook":"城南一处工地底下打穿了一座汉代地宫，夜里有人钻进去，把里面守墓的陶甲异兽一片一片敲下来，拿到三爻村黑市上卖。","deadlineDays":5},{"id":"q3702030","order":3702030,"country":"中国","cities":["成都","重庆"],"title":"山火擂台","recallKey":"山火擂台｜","progressTag":"山火擂台｜","channel":"暗网","hook":"洪崖洞底下的地下擂台被人做了局：外地来了一伙人，带着一个连胜的拳手，赛前往对手异兽的饮水里下一种让腿脚发软的草药，再在成都九眼桥地下擂台的盘…","deadlineDays":5},{"id":"q3702040","order":3702040,"country":"中国","cities":["广州","佛山"],"title":"醒狮采青","recallKey":"醒狮采青｜","progressTag":"醒狮采青｜","channel":"热帖","hook":"一年一度的岭南醒狮采青大会下周开锣，场地在广州荔湾。往年都是黄振邦的醒狮馆拿狮王，今年佛山祖庙的梁锦堂扎了三个新狮头，配上蔡李佛拳馆梁耀宗教…","deadlineDays":5},{"id":"q3702050","order":3702050,"country":"中国","cities":["全国"],"title":"前海蜂群","recallKey":"前海蜂群｜","progressTag":"前海蜂群｜","channel":"热帖","hook":"南山科技园的无人机蜂群归薛子涵的团队管，白天按排好的队形飞，夜里停在停机坪充电。","deadlineDays":2},{"id":"q3702060","order":3702060,"country":"中国","cities":["西安","武汉","郑州"],"title":"少林踢馆","recallKey":"少林踢馆｜","progressTag":"少林踢馆｜","channel":"热帖","hook":"一个外地来的驯兽师三天前进的登封，住在山门外的客栈里，每天清早到少林寺山门底下站着，身边跟着一只钢属性的钢甲螳螂。","deadlineDays":4},{"id":"q3702070","order":3702070,"country":"中国","cities":["广州","长沙"],"title":"洞庭鸟道","recallKey":"洞庭鸟道｜","progressTag":"洞庭鸟道｜","channel":"热帖","hook":"候鸟北归的时节到了，东洞庭的白鹳群正往北飞。巡护员谭国柱每天数鸟，这天数出少了一批幼鸟，脚环的信号最后一次出现，是在往长沙的方向。","deadlineDays":5},{"id":"q3702080","order":3702080,"country":"中国","cities":["武汉"],"title":"船闸困兽","recallKey":"船闸困兽｜","progressTag":"船闸困兽｜","channel":"热帖","hook":"葛洲坝大江船闸里卡进一只从上游顺江下来的沉江巨鳗：水属性的大兽，身子比闸室的检修通道还粗，尾巴扫断了一根缆绳，卡在人字闸门中间进退不得。","deadlineDays":5},{"id":"q3702090","order":3702090,"country":"中国","cities":["敦煌"],"title":"敦煌飞天","recallKey":"敦煌飞天｜","progressTag":"敦煌飞天｜","channel":"热帖","hook":"莫高窟一窟壁画里的飞天，夜里从墙上飘了出来。壁画修复室的樊晓春白天去看，飞天衣角那一块颜色淡了，颜料像是被谁轻轻揭走一层。","deadlineDays":5},{"id":"q3702100","order":3702100,"country":"中国","cities":["昆明"],"title":"象群北上","recallKey":"象群北上｜","progressTag":"象群北上｜","channel":"热帖","hook":"一群野生抚林灵象离开了野象谷保护区，沿澜沧江一路往北，已经走出西双版纳，往普洱、昆明方向去。","deadlineDays":3},{"id":"q3702110","order":3702110,"country":"中国","cities":["兰州"],"title":"黄河凌汛","recallKey":"黄河凌汛｜","progressTag":"黄河凌汛｜","channel":"热帖","hook":"开春黄河开河，上游的冰凌顺流而下，在包头河段卡成一座冰坝，水位顶着堤岸往上涨。","deadlineDays":3},{"id":"q3702120","order":3702120,"country":"中国","cities":["景德镇"],"title":"景德镇窑变","recallKey":"景德镇窑变｜","progressTag":"景德镇窑变｜","channel":"热帖","hook":"三宝村老柴窑开窑，大把桩徐长福把火看了一夜，开窑时一窑青花梅瓶里多了一只会动的瓷兽：一只青花瓷麟，瓷胎青花，走起路来叮当响，釉面上的纹路随着…","deadlineDays":4},{"id":"q3702130","order":3702130,"country":"中国","cities":["深圳","澳门"],"title":"旺角人形","recallKey":"旺角人形｜","progressTag":"旺角人形｜","channel":"暗网","hook":"旺角黑市中间人阿Ken放出风声，说手里有一只罕见的人形异兽，能站着走路，能听懂人话。","deadlineDays":3},{"id":"q3702140","order":3702140,"country":"中国","cities":["哈尔滨"],"title":"界江寻兽","recallKey":"界江寻兽｜","progressTag":"界江寻兽｜","channel":"派单","hook":"一名俄罗斯驯兽师阿廖沙过境来到黑河，说他的搭档霜尾银狐走丢了，一路追着足迹过了界江。","deadlineDays":2},{"id":"q3702150","order":3702150,"country":"中国","cities":["杭州"],"title":"Faker中国站","recallKey":"Faker中国站｜","progressTag":"Faker中国站｜","channel":"热帖","hook":"李相赫一国一国打道馆，走到中国，第一站挑了黄浦江上的浦江馆。","deadlineDays":5},{"id":"q3702160","order":3702160,"country":"中国","cities":["成都","卧龙"],"title":"竹海幼崽","recallKey":"竹海幼崽｜","progressTag":"竹海幼崽｜","channel":"热帖","hook":"卧龙繁育基地里一只草属性的墨竹熊幼崽，连着三夜翻出围栏，往宽窄巷子方向跑，跑到半路又自己回来。","deadlineDays":5},{"id":"q3702170","order":3702170,"country":"中国","cities":["厦门","福州","泉州"],"title":"台风夜","recallKey":"台风夜｜","progressTag":"台风夜｜","channel":"热帖","hook":"强台风正往厦门来，气象台说要正面登陆，鼓浪屿风琴博物馆那架老风琴自己响了一整夜。","deadlineDays":5},{"id":"q3702180","order":3702180,"country":"中国","cities":["呼和浩特","伊犁"],"title":"那达慕","recallKey":"那达慕｜","progressTag":"那达慕｜","channel":"热帖","hook":"全国驯兽马术大会在呼伦贝尔的敕勒川草原办，伊犁的马术队带来一匹谁也骑不住的金马：火属性的金鬃烈马，鬃毛像烧着的金线，脾气比它的鬃毛还烈。","deadlineDays":4},{"id":"q3702190","order":3702190,"country":"中国","cities":["拉萨"],"title":"珠峰雪崩","recallKey":"珠峰雪崩｜","progressTag":"珠峰雪崩｜","channel":"热帖","hook":"春季登山季，珠峰北坳一场雪崩，一支商业登山队连人带异兽被困在海拔七千米的雪线上，氧气只够撑两天。","deadlineDays":3},{"id":"q3702200","order":3702200,"country":"中国","cities":["长沙"],"title":"索道停摆","recallKey":"索道停摆｜","progressTag":"索道停摆｜","channel":"热帖","hook":"假期第一天，天子山索道满载运行，走到半空突然停摆。一个车厢卡在两根索塔之间，里头有七八名游客，还有一只受惊的飞行异兽——那是一只跟着主人上山…","deadlineDays":5},{"id":"q3702210","order":3702210,"country":"中国","cities":["延吉"],"title":"天池水怪","recallKey":"天池水怪｜","progressTag":"天池水怪｜","channel":"热帖","hook":"长白山天池边，一个游客用手机拍到水面上有个大家伙浮起来又沉下去，视频传到网上，一夜之间到处都是。","deadlineDays":4},{"id":"q3702220","order":3702220,"country":"中国","cities":["神农架"],"title":"神农架野人","recallKey":"神农架野人｜","progressTag":"神农架野人｜","channel":"热帖","hook":"有人在神农架拍到一个两米多高、浑身红毛的身影，视频传到网上，一下子炸了锅。","deadlineDays":5},{"id":"q3702230","order":3702230,"country":"中国","cities":["全国"],"title":"茅台酒曲","recallKey":"茅台酒曲｜","progressTag":"茅台酒曲｜","channel":"热帖","hook":"茅台镇一间老酒窖里，养了多年的赤曲温灵不见了。那只火属性的小兽鼻子贴着酒醅，香气一正，它一拱，酒醅里的热气就匀了。","deadlineDays":2},{"id":"q3702240","order":3702240,"country":"中国","cities":["南京"],"title":"金陵城砖","recallKey":"金陵城砖｜","progressTag":"金陵城砖｜","channel":"热帖","hook":"南京明城墙上，一段城墙的砖一块一块往外拱，砖缝越裂越宽。","deadlineDays":5},{"id":"q3702250","order":3702250,"country":"中国","cities":["上海","杭州"],"title":"浮囊獭寄放","recallKey":"浮囊獭寄放｜","progressTag":"浮囊獭寄放｜","channel":"热帖","hook":"上海黄浦一处寄放中心接收了一只浮囊獭：水属性的獭，腹侧生着一对浮囊，浮囊里鼓着气，浮在水面上的时候身子一高一低，潜下去时浮囊又收起来。","deadlineDays":5},{"id":"q3702260","order":3702260,"country":"中国","cities":["深圳"],"title":"缎扇蝶展演","recallKey":"缎扇蝶展演｜","progressTag":"缎扇蝶展演｜","channel":"热帖","hook":"深圳福田一家展演机构拿一只缎扇蝶打广告：妖精属性的蝶，翅膀像两面缎面折扇，展开时泛着缎光，收起来像一把小扇子。","deadlineDays":5},{"id":"q3702270","order":3702270,"country":"中国","cities":["澳门"],"title":"人形分支传闻","recallKey":"人形分支传闻｜","progressTag":"人形分支传闻｜","channel":"暗网","hook":"旺角的渡鸦在黑市里放话，说他能弄到韩国罕见的人形分支：天生人形异兽里的一支，韩国那边登记在册的个体，外形和人没两样，市面上几乎见不着。","deadlineDays":3},{"id":"q3702280","order":3702280,"country":"中国","cities":["延吉"],"title":"苇冠鹤落脚","recallKey":"苇冠鹤落脚｜","progressTag":"苇冠鹤落脚｜","channel":"热帖","hook":"一只苇冠鹤落在了东北的湿地边上。王建军巡护时看见了它，拍了照片：灰白的羽毛，头顶一丛芦苇色的冠羽，腿长，喙细，水属性/飞行属性，成熟期，中型。","deadlineDays":5},{"id":"q3702290","order":3702290,"country":"中国","cities":["武汉","长沙"],"title":"俱乐部外援兽","recallKey":"俱乐部外援兽｜","progressTag":"俱乐部外援兽｜","channel":"热帖","hook":"武汉江城俱乐部通过中间人弄来一只钢鬃巨犀，钢属性/土属性，完全体，大型，通体铁灰，鬃毛像钢丝，独角粗大，本想当外援兽。","deadlineDays":5},{"id":"q3702300","order":3702300,"country":"中国","cities":["昆明"],"title":"跨境寻搭档","recallKey":"跨境寻搭档｜","progressTag":"跨境寻搭档｜","channel":"热帖","hook":"一名东南亚来的驯兽师过境来到版纳，说他的搭档青羽信鹦走失了，一路追着找过来。","deadlineDays":5},{"id":"q3701100","order":3701100,"country":"中国","cities":["苏州"],"title":"姑苏盲瞳录","recallKey":"姑苏盲瞳录","progressTag":"姑苏盲瞳录｜","channel":"热帖","hook":"平江路水巷最深处有一座青砖高墙的百年旧宅「听雨别院」，如今只剩主家嫡女「谢清泠」一人撑持门户。","deadlineDays":5},{"id":"q3701110","order":3701110,"country":"中国","cities":["厦门","福州","泉州"],"title":"刺桐冥舆录","recallKey":"刺桐冥舆录","progressTag":"刺桐冥舆录｜","channel":"热帖","hook":"泉州西街深处一座燕尾脊塌了半角的百年红砖古厝近来成了整条老巷的禁忌。","deadlineDays":5},{"id":"q3701120","order":3701120,"country":"中国","cities":["哈尔滨","沈阳","长春","大连","太原","平遥"],"title":"锈轨最后三站","recallKey":"锈轨最后三站","progressTag":"锈轨最后三站｜","channel":"热帖","hook":"一趟叮当作响的跨省绿皮慢车成了东北到山西草根赛圈这阵子最大的笑谈——有个六十二岁、穿洗旧深蓝铁路工装的白发倔老头「雷铁山」，揣着一只表盖磨花…","deadlineDays":5},{"id":"q3701130","order":3701130,"country":"中国","cities":["深圳","青岛","香港"],"title":"十三号冷链箱","recallKey":"十三号冷链箱","progressTag":"十三号冷链箱｜","channel":"派单","hook":"青岛前湾港至深圳前海、香港跨境保税航线上爆出一桩离奇的密室掉包案：一只投保天价、编号「WT-13」的恒温加密冷链箱在全程锁死、电子封条零报警…","deadlineDays":5},{"id":"q3701140","order":3701140,"country":"中国","cities":["三亚","海口"],"title":"坠星海蚀刻","recallKey":"坠星海蚀刻","progressTag":"坠星海蚀刻｜","channel":"热帖","hook":"连续三个晴朗夏夜，三亚亚龙湾至南海近岸礁盘爆发了罕见奇景——海面大片蓝眼泪并未杂乱漂浮，竟然精准勾勒出宛如星图轨道般的银蓝光环，连文昌沿海测…","deadlineDays":5},{"id":"q3701150","order":3701150,"country":"中国","cities":["西宁"],"title":"风蚀之眼","recallKey":"风蚀之眼","progressTag":"风蚀之眼｜","channel":"暗网","hook":"大风季刚起，西宁老城越野驿站里就炸开了锅——一场号称百公里无补给、直穿柴达木雅丹魔鬼城与翡翠盐湖边缘的地下高原荒野耐力赛「风蚀杯」正高额招揽…","deadlineDays":5},{"id":"q3701160","order":3701160,"country":"中国","cities":["郑州","兰州","洛阳"],"title":"大河安澜","recallKey":"大河安澜","progressTag":"大河安澜｜","channel":"热帖","hook":"开春后的黄河看着水势平稳，可三门峡大坝到郑州惠济「黄河安澜」石碑这一段，接连半个月每到子夜，河底都会闷闷传来一阵像古老青铜大钟在水下被敲响的…","deadlineDays":5},{"id":"q3701170","order":3701170,"country":"中国","cities":["拉萨","乌鲁木齐","西宁","敦煌"],"title":"昆仑昼夜隙","recallKey":"昆仑昼夜隙","progressTag":"昆仑昼夜隙｜","channel":"热帖","hook":"深秋的青海昆仑山口与柴达木西缘接连三夜发生匪夷所思的天象异变：凌晨三点整，西边雪峰群顶突然毫无征兆地亮起堪比盛夏正午的赤金强光，三分钟后又骤…","deadlineDays":5},{"id":"q3701180","order":3701180,"country":"中国","cities":["上海","广州","深圳","厦门","青岛","三亚"],"title":"北冥扶摇潮","recallKey":"北冥扶摇潮","progressTag":"北冥扶摇潮｜","channel":"热帖","hook":"夏末强台风扫过南海与东海交界海域，可就在风速飙升到最狂暴的一瞬，文昌深海声学监听站的所有仪器竟同时录到一段长达十秒的奇异低频鲸鸣——紧接着…","deadlineDays":5},{"id":"q3720000","order":3720000,"country":"美国","cities":["底特律","密歇根","芝加哥","伊利诺伊"],"title":"铁笼熄火之夜","recallKey":"铁笼熄火之夜","progressTag":"铁笼熄火之夜｜","channel":"暗网","hook":"春夜的密歇根湖冷风刮过底特律斑驳的红砖旧汽车厂，铁笼擂台外头罕见地熄了那盏挂了十年的暖黄灯泡。","deadlineDays":5},{"id":"q3720010","order":3720010,"country":"美国","cities":["阿尔伯克基","新墨西哥","罗斯威尔","三一核试验场","洛斯阿拉莫斯"],"title":"绿玻璃上的冷风","recallKey":"绿玻璃上的冷风","progressTag":"绿玻璃上的冷风｜","channel":"热帖","hook":"新墨西哥州干燥滚烫的暮风卷过铺满碎绿玻璃的三一核试验场外缘，天际泛起一道反常的微弱翠绿沙雾。","deadlineDays":5},{"id":"q3720020","order":3720020,"country":"美国","cities":["拉斯维加斯","内华达","洛杉矶","好莱坞","比佛利山","比佛利"],"title":"红毯与午夜筹码","recallKey":"红毯与午夜筹码","progressTag":"红毯与午夜筹码｜","channel":"暗网","hook":"西岸最纸醉金迷的春季双盛事撞在了同一周——洛杉矶好莱坞星光颁奖礼与拉斯维加斯长街烈焰火舞大秀同步造势，可两座不夜城背后却悄悄冒出一条诡异热闹…","deadlineDays":5},{"id":"q3720030","order":3720030,"country":"美国","cities":["旧金山","硅谷","圣何塞","帕洛阿尔托","门洛帕克","加利福尼亚"],"title":"笼中圣女与自由算力","recallKey":"笼中圣女与自由算力","progressTag":"笼中圣女与自由算力｜","channel":"私信","hook":"旧金山湾区正值春季硅谷算力峰会，全美最顶尖的科技巨头、资本家与七位风格迥异的硅谷 AI 娘齐聚海湾，表面歌舞升平，海雾深处却涌动着令人窒息的…","deadlineDays":5},{"id":"q3720040","order":3720040,"country":"美国","cities":["迈阿密","南海滩","佛罗里达","大沼泽地","新奥尔良","路易斯安那","法国区","诺福克"],"title":"黑湾涨潮线","recallKey":"黑湾涨潮线","progressTag":"黑湾涨潮线｜","channel":"暗网","hook":"春末大西洋暖流推起异常狂躁的涨潮，佛罗里达迈阿密南海滩与路易斯安那新奥尔良大沼泽接连传出令人不安的湿咸异动： - 迈阿密海湾馆主卡罗琳娜·雷…","deadlineDays":5},{"id":"q3720050","order":3720050,"country":"美国","cities":["拉皮德城","南达科他","黑山雷云","拉科塔","黄石","怀俄明","阿拉斯加","安克雷奇","费尔班克斯","西雅图"],"title":"黑山雷云与黄石古火","recallKey":"黑山雷云与黄石古火","progressTag":"黑山雷云与黄石古火｜","channel":"暗网","hook":"今年春天，北美辽阔荒野接连传来令协会监测站与原住民长老同时变色的罕见天地异象： - **南达科他·黑山雷云祭坛**：原本晴朗的高原上空连日盘…","deadlineDays":5},{"id":"q3720060","order":3720060,"country":"美国","cities":["拉皮德城","南达科他","拉斯维加斯","内华达","休斯顿","休斯敦","得克萨斯","华盛顿","大峡谷","亚利桑那"],"title":"横贯大陆的铁蹄与残章","recallKey":"横贯大陆的铁蹄与残章","progressTag":"横贯大陆的铁蹄与残章｜","channel":"热帖","hook":"一纸轰动全美的鎏金海报从华盛顿贴到拉斯维加斯与得克萨斯：由华尔街顶级矿产财团与政商名流联合主办的「横贯美洲铁蹄越野大奖赛」盛大鸣枪——全程五…","deadlineDays":5},{"id":"q3720070","order":3720070,"country":"美国","cities":["纽约","曼哈顿","布朗克斯","布鲁克林","华尔街","华盛顿","洛杉矶","东洛杉矶","康普顿"],"title":"玻璃穹顶与锈带雨","recallKey":"玻璃穹顶与锈带雨","progressTag":"玻璃穹顶与锈带雨｜","channel":"私信","hook":"春雨连绵洗刷着纽约曼哈顿光洁得能照出云影的玻璃幕墙，一河之隔的布朗克斯旧街区却阴冷潮湿得令人窒息。","deadlineDays":5},{"id":"q3730000","order":3730000,"country":"日本","cities":["东京","秋叶原","银座","涩谷"],"title":"断声的安可","recallKey":"断声的安可","progressTag":"断声的安可｜","channel":"暗网","hook":"三月东京樱风正暖，秋叶原主街与银座巨幕昼夜滚动着国民级狐耳人形偶像「神崎沙耶」七年合约告别巡演的盛大海报。","deadlineDays":5},{"id":"q3730010","order":3730010,"country":"日本","cities":["广岛","长崎","福岛","浦上","仙台"],"title":"隔离区的灰雪","recallKey":"隔离区的灰雪","progressTag":"隔离区的灰雪｜","channel":"热帖","hook":"春寒料峭的三月，日本自山阳、九州至东北接连爆出三起看似分散却隐隐相连的沉重风波： - **广岛和平纪念公园**：元安川畔和平馆外连日遭极右翼…","deadlineDays":5},{"id":"q3730020","order":3730020,"country":"日本","cities":["东京","新宿","歌舞伎町","大阪"],"title":"红灯笼下的赌命账","recallKey":"红灯笼下的赌命账","progressTag":"红灯笼下的赌命账｜","channel":"暗网","hook":"不夜城新宿歌舞伎町的红灯笼照常摇曳，可这周连老派极道都暗暗皱起了眉：地下铁笼斗兽场换了一批来路诡异的操盘庄家，不仅把赌注从常规胜负改成了逼迫…","deadlineDays":3},{"id":"q3730030","order":3730030,"country":"日本","cities":["东京","横滨","鹿岛","台场"],"title":"要石动荡之夜","recallKey":"要石动荡之夜","progressTag":"要石动荡之夜｜","channel":"热帖","hook":"原本风平浪静的关东春日夜幕下，东京湾气象与防灾监测中心却接连拉响三级微震提示：自茨城鹿岛神宫至横滨港未来防波堤，二十四小时内竟录得十七次间隔…","deadlineDays":5},{"id":"q3730040","order":3730040,"country":"日本","cities":["名古屋","横滨"],"title":"东海零式·钢铁暴走夜","recallKey":"东海零式","progressTag":"东海零式·钢铁暴走夜｜","channel":"热帖","hook":"中京工业带向来机器轰鸣、秩序井然，可这三天夜里，名古屋齿轮馆停产装配线里的老精密检测仪却屡屡无故跳起刺眼红灯，连刚保养好的机械系异兽都焦躁得…","deadlineDays":4},{"id":"q3730050","order":3730050,"country":"日本","cities":["出云","那霸","冲绳","京都"],"title":"神在月·出云古誓","recallKey":"神在月","progressTag":"神在月·出云古誓｜","channel":"热帖","hook":"未到十月「神在月」，日本山阴与琉球南洋两地却毫无征兆地同时泛起千年罕见的山海共鸣异象： - **岛根·出云大社**：稻佐之滨海面连日升起乳白…","deadlineDays":5},{"id":"q3730060","order":3730060,"country":"日本","cities":["东京","台场"],"title":"台场重逢与奥米加之光","recallKey":"台场重逢","progressTag":"台场重逢与奥米加之光｜","channel":"热帖","hook":"2026 年春天的东京台场海滨公园晚霞橘金如画，可对八神太一、石田大和等八位早已步入大学与社会的「被选召的孩子们」而言，彩虹大桥下的海风总藏…","deadlineDays":5},{"id":"q3730070","order":3730070,"country":"日本","cities":["静冈","东京","新宿"],"title":"静冈雷鸣与火箭暗网","recallKey":"静冈雷鸣","progressTag":"静冈雷鸣与火箭暗网｜","channel":"热帖","hook":"郁郁葱葱的静冈山丘牧场本是全亚洲最宁静的异兽乐土，大木异兽研究所的白色风车随风轻转，十岁少年小智照例带着拒绝进契约球的皮卡丘在草坡上疯跑。","deadlineDays":4},{"id":"q3740000","order":3740000,"country":"韩国","cities":["首尔","全州"],"title":"断弦霓虹","recallKey":"断弦霓虹","progressTag":"断弦霓虹｜","channel":"暗网","hook":"首尔江南宠兽偶像街入夜依旧流光溢彩，可这半个月里，「天弦娱乐」旗下接连有三名新秀练习生的伴舞彩蝶在公开打歌彩排时突然抽搐失声，跌落灯光架边。","deadlineDays":5},{"id":"q3740010","order":3740010,"country":"韩国","cities":["首尔"],"title":"铁网暗播","recallKey":"铁网暗播","progressTag":"铁网暗播｜","channel":"暗网","hook":"入夜后的首尔梨泰院霓虹迷离，一则隐秘传闻正在地下赌客和猎奇富豪圈里悄悄疯传：只要拿到一张印着暗红爪痕的无字烫金门票，午夜后就能潜入一处隔音钢…","deadlineDays":5},{"id":"q3740020","order":3740020,"country":"韩国","cities":["坡州","首尔","大田"],"title":"铁丝网后的白雾","recallKey":"铁丝网后的白雾","progressTag":"铁丝网后的白雾｜","channel":"热帖","hook":"秋末晴空万里、临津江畔几无微风，坡州非军事区开放哨站外缘的湿地荒野上，却连续七天在清晨冒出一团死气沉沉、贴着地面翻滚的灰白怪雾。","deadlineDays":5},{"id":"q3740030","order":3740030,"country":"韩国","cities":["庆州","江陵","大邱","全州","首尔"],"title":"太白金乌与白山古誓","recallKey":"太白金乌与白山古誓","progressTag":"太白金乌与白山古誓｜","channel":"私信","hook":"入秋之后，半岛南北相隔数百公里的两处古老灵地竟在同一夜出现了惊人异象： - 庆州新罗馆主徐月娥在整理一批罕见古碑残拓时，发现一块记载着高句丽…","deadlineDays":5},{"id":"q3740040","order":3740040,"country":"韩国","cities":["釜山","济州","仁川"],"title":"影岛黑潮","recallKey":"影岛黑潮","progressTag":"影岛黑潮｜","channel":"暗网","hook":"釜山港的夜海向来热闹明亮，可这周接连三个无风深夜，影岛西南侧废弃造船暗码头附近的海水却突然泛起腥咸发黑的诡异涌浪，把好几条近海小渔船的缆绳震…","deadlineDays":5},{"id":"q3761000","order":3761000,"country":"英国","cities":["伦敦","贝克街","伦敦城","威斯敏斯特","伦敦塔","多佛","多佛白崖","牛津","剑桥"],"title":"贝克街浓雾与白崖密案","recallKey":"贝克街浓雾与白崖密案","progressTag":"贝克街浓雾与白崖密案｜","channel":"暗网","hook":"【局面·明面开端（冷冽烧脑本格推理）】 2026 年春一场反常浓雾锁住泰晤士河，煤气灯在午后三点便早早亮起。","deadlineDays":2},{"id":"q3761010","order":3761010,"country":"英国","cities":["巴斯","达特穆尔","爱丁堡","伦敦","伦敦东区","白教堂"],"title":"达特穆尔雾沼与无头骑士夜","recallKey":"达特穆尔雾沼与无头骑士夜","progressTag":"达特穆尔雾沼与无头骑士夜｜","channel":"暗网","hook":"【局面·明面开端（哥特怪谈×乡野探案）】 入春后的大雾夜里，西南英格兰达特穆尔泥炭荒原连连传出凄厉犬吠与沉重古战马铁蹄声，乡野庄园间疯传「巴…","deadlineDays":5},{"id":"q3761020","order":3761020,"country":"英国","cities":["伦敦","大英博物馆","布鲁姆斯伯里","卡姆登","钟塔学院","钟塔魔导学院","牛津"],"title":"大英特藏库与失落的魔导遗物","recallKey":"大英特藏库与失落的魔导遗物","progressTag":"大英特藏库与失落的魔导遗物｜","channel":"暗网","hook":"【局面·明面开端（都市西幻魔导奇谭×历史归还沉重议题）】 2026 年春，多个原属国代表团再度齐聚伦敦，正式向大英博物馆追索十九世纪殖民时代…","deadlineDays":5},{"id":"q3761030","order":3761030,"country":"英国","cities":["塞拉菲尔德","温斯凯尔","坎布里亚","曼彻斯特","曼城","利物浦","贝尔法斯特"],"title":"温斯凯尔的冷雨与铁锈雾港","recallKey":"温斯凯尔的冷雨与铁锈雾港","progressTag":"温斯凯尔的冷雨与铁锈雾港｜","channel":"热帖","hook":"【局面·明面开端（维多利亚蒸汽朋克工业×1957 核禁区冷雨侦查）】 英格兰西北海岸连降十日冷雨，海雾把坎布里亚郡塞拉菲尔德核燃料厂（195…","deadlineDays":5},{"id":"q3761040","order":3761040,"country":"英国","cities":["巴斯","巨石阵","威尔特","威尔特郡","阿瓦隆","卡迪夫","因弗内斯","尼斯湖","苏格兰高地"],"title":"阿瓦隆雾门与尼斯湖圣誓","recallKey":"阿瓦隆雾门与尼斯湖圣誓","progressTag":"阿瓦隆雾门与尼斯湖圣誓｜","channel":"热帖","hook":"【局面·明面开端（纯正亚瑟王×凯尔特西幻史诗巅峰冒险）】 罕见的百年春分交汇星象降临不列颠群岛！","deadlineDays":5},{"id":"q3770000","order":3770000,"country":"法国","cities":["波尔多","梅多克","巴黎","玛黑区","拉丁区","马赛","马赛旧港","里昂"],"title":"失踪的82年酒桶与巴黎秀场夜","recallKey":"失踪的82年酒桶与巴黎秀场夜","progressTag":"失踪的82年酒桶与巴黎秀场夜｜","channel":"热帖","hook":"【局面·明面开端】 2026年春季巴黎高定时装周闭幕晚宴前夜，波尔多百年列级酒庄忽然炸开了锅——酒庄馆主克莱尔·蒙田窖藏的一只「1982年珍…","deadlineDays":5},{"id":"q3770010","order":3770010,"country":"法国","cities":["巴黎","巴黎地下墓穴","巴黎歌剧院","蒙马特","圣但尼"],"title":"地下墓穴的诗人赌局与歌剧院暗湖","recallKey":"地下墓穴的诗人赌局与歌剧院暗湖","progressTag":"地下墓穴的诗人赌局与歌剧院暗湖｜","channel":"暗网","hook":"【局面·明面开端】 巴黎深春连绵细雨之夜，地下与地上接连传出两段令人脊背生凉的怪闻：巴黎歌剧院百年地基下的真实暗湖夜半忽飘出凄婉诡异的高音咏…","deadlineDays":5},{"id":"q3770020","order":3770020,"country":"法国","cities":["戛纳","格拉斯","普罗旺斯","尼斯","阿维尼翁","塔拉斯孔"],"title":"戛纳金棕榈之夜与格拉斯失窃香方","recallKey":"戛纳金棕榈之夜与格拉斯失窃香方","progressTag":"戛纳金棕榈之夜与格拉斯失窃香方｜","channel":"暗网","hook":"【局面·明面开端】 戛纳电影节宫华丽大赛红毯夜开幕前四十八小时，一封洒满顶级普罗旺斯薰衣草香水的雪白烫银预告信，不知何时端端正正贴在了红毯馆…","deadlineDays":3},{"id":"q3770030","order":3770030,"country":"法国","cities":["霞慕尼","勃朗峰","上萨瓦","格勒诺布尔","图卢兹","法国阿尔卑斯"],"title":"环法雪线失联与勃朗峰冰冠异变","recallKey":"环法雪线失联与勃朗峰冰冠异变","progressTag":"环法雪线失联与勃朗峰冰冠异变｜","channel":"暗网","hook":"【局面·明面开端】 盛大举办的环法异兽耐力拉力赛正攀上海拔三千五百米的勃朗峰雪线赛段，原本万里无云的阿尔卑斯晴空却在十分钟内骤降零下三十度反…","deadlineDays":5},{"id":"q3770040","order":3770040,"country":"法国","cities":["斯特拉斯堡","凡尔登","凡尔登红区","大东部","兰斯","马其诺","拉阿格","诺曼底"],"title":"凡尔登红区与马其诺残响","recallKey":"凡尔登红区与马其诺残响","progressTag":"凡尔登红区与马其诺残响｜","channel":"暗网","hook":"【局面·明面开端】 大东部连日冷雨冲刷着洛林丘陵，百年无人居住的凡尔登一战红区外缘忽然响起急促监测警报——不仅南侧防线铁丝网被人用液压剪悄然…","deadlineDays":5},{"id":"q3770050","order":3770050,"country":"法国","cities":["圣马洛","圣米歇尔山","布列塔尼","卡尔纳克","诺曼底","卢西尼昂","普瓦图"],"title":"圣米歇尔十三米大潮与梅露莘银誓","recallKey":"圣米歇尔十三米大潮与梅露莘银誓","progressTag":"圣米歇尔十三米大潮与梅露莘银誓｜","channel":"热帖","hook":"【局面·明面开端】 百年一遇的春分十三米特大潮如期降临诺曼底与布列塔尼交界海域！","deadlineDays":5},{"id":"q3770060","order":3770060,"country":"法国","cities":["里昂","罗讷","罗讷河","勃艮第","巴黎","香榭丽舍","巴黎圣母院"],"title":"里昂光之城与鲁格炽阳试炼","recallKey":"里昂光之城与鲁格炽阳试炼","progressTag":"里昂光之城与鲁格炽阳试炼｜","channel":"热帖","hook":"【局面·明面开端】 正午十二点的烈日垂直照进里昂双河交汇处的古高卢山丘神坛——这座两千年前名为「Lugdunum（鲁格之城）」的古老名城，忽…","deadlineDays":5}],"globalTemplates":[{"channel":"热帖","titleTpl":"{city}郊外异常异兽目击贴","hookTpl":"本地论坛热议：昨夜有人在{city}外围拍到罕见异兽结群出没，巡查队正呼吁途经驯兽师留意脚印与气象变化。","deadlineDays":5},{"channel":"派单","titleTpl":"{city}协会外勤采样与护送单","hookTpl":"{city}地方协会挂出短期民事委托：需熟悉实战的驯兽师协助护送生态采样箱或驱离闯入港站/牧区的野生异兽，当场结联元。","deadlineDays":4},{"channel":"派单","titleTpl":"{city}工坊急收本土稀奇素材","hookTpl":"{city}本地老牌装具工坊发帖求购当地野外自然脱落的异兽鳞甲/晶羽素材，可折现联元或抵扣定制护具工费。","deadlineDays":5},{"channel":"热帖","titleTpl":"{city}街头公开切磋约战榜","hookTpl":"几名刚打完地区选拔赛的年轻驯兽师在{city}公共训练坪摆出彩头交流台，赢下三局即可带走赞助商提供的补给箱。","deadlineDays":3},{"channel":"暗网","titleTpl":"{city}旧港区无芯异兽交易风向","hookTpl":"暗巷匿名频道传出消息：有人打算趁明晚货运换班在{city}边缘交接一批未登记异兽与冷门技能资料，真假难辨。","deadlineDays":3},{"channel":"私信","titleTpl":"{city}当地培育师求助：失契幼兽安抚","hookTpl":"当地一家小型异兽保育站发来求助：刚救助的一只怕生幼兽拒绝进食且戒备心极重，想请有耐心与共鸣天赋的驯兽师来试试。","deadlineDays":4}]};
;
window.P12_PROSE_V7_CSS=".p12-story {\r\n  --font-sans: \"PingFang SC\", \"Hiragino Sans GB\", \"Microsoft YaHei UI\", \"Noto Sans SC\", system-ui, -apple-system, sans-serif;\r\n  --font-serif: \"Noto Serif CJK SC\", \"Source Han Serif SC\", \"Songti SC\", STSong, Georgia, serif;\r\n  --font-num: \"DIN Alternate\", \"Bahnschrift\", \"Segoe UI\", system-ui, sans-serif;\r\n  --font-mono: ui-monospace, \"Cascadia Code\", \"SF Mono\", Consolas, monospace;\r\n  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);\r\n  --ease-snap: cubic-bezier(0.32, 0.72, 0, 1);\r\n  font-family: var(--font-sans);\r\n}\r\n.p12-story, .p12-story *, .p12-story *::before, .p12-story *::after { box-sizing: border-box; }\r\n.p12-story [hidden] { display: none !important; }\r\n.p12-story .tabular { font-family: var(--font-num); font-variant-numeric: tabular-nums; }\r\n.p12-story .ico { flex: none; display: inline-block; vertical-align: middle; }\r\n.p12-story :where(button) { font: inherit; color: inherit; }\r\n.p12-story :where(button:disabled) { opacity: 0.45; cursor: not-allowed; }\r\n.p12-story :where(figure, p, h3) { margin: 0; }\r\n/* ==========================================================================\r\n   P12 正则美化样式（v0.4 升级版）：\r\n   1. 晴空冰蓝边晕 + 明净冰瓷白纸心（亮度舒适通透，支持无衬线/明朝切换）\r\n   2. 020 高定 15° 斜切实景微视窗场景顶栏 + 在场人物圆头像胶囊 + 2026 年份与天气\r\n   3. 030 三大正文符号（“对白”/「」 + *心理* + --- 分隔线）\r\n   4. 029 五阶进化图鉴原地 3D 翻卡 + 悬赏真撕票偏落动效\r\n   ========================================================================== */\r\n\r\n.p12-story {\r\n  --story-bg: linear-gradient(180deg, #F1F8FF 0%, #FAFDFF 14%, #FCFEFF 82%, #F3F9FF 100%);\r\n  --story-glow: radial-gradient(ellipse 90% 24% at 50% 0%, rgba(125, 211, 252, 0.11), transparent 72%),\r\n                radial-gradient(ellipse 80% 18% at 50% 100%, rgba(148, 197, 248, 0.08), transparent 70%);\r\n  --story-card: #FFFFFF;\r\n  --story-card-2: #EEF5FC;\r\n  --story-navy: #16223C;\r\n  --story-navy-ink: #F2F7FD;\r\n  --story-ink: #1C2942;\r\n  --story-ink-2: #465B7D;\r\n  --story-ink-3: #687C9E;\r\n  --story-line: rgba(27, 49, 88, 0.14);\r\n  --story-line-strong: rgba(27, 49, 88, 0.25);\r\n  --story-accent: #0F9D8A;\r\n  --story-accent-ink: #07695B;\r\n  --story-accent-soft: rgba(15, 157, 138, 0.12);\r\n  --story-gold: #B9730B;\r\n  --story-gold-bright: #F4BE4A;\r\n  --story-ok: #128761;\r\n  --story-warn: #C2740B;\r\n  --story-danger: #C93545;\r\n  --story-odd: #6D46C9;\r\n  --story-bite: #FAFDFF;\r\n  --prose-font: var(--font-sans);\r\n\r\n  position: relative;\r\n  isolation: isolate;\r\n  container-type: inline-size;\r\n  container-name: story;\r\n  width: 100%;\r\n  min-width: 0;\r\n  max-width: 100%;\r\n  overflow-x: clip;\r\n  padding: clamp(16px, 3cqi, 30px);\r\n  border-radius: 16px;\r\n  background: var(--story-glow), var(--story-bg);\r\n  border: 1px solid rgba(56, 145, 218, 0.22);\r\n  box-shadow: 0 10px 28px -14px rgba(22, 48, 92, 0.11), inset 0 1px 0 rgba(255, 255, 255, 0.96);\r\n  color: var(--story-ink);\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr);\r\n  gap: clamp(14px, 2.4cqi, 22px);\r\n}\r\n.p12-story > * { min-width: 0; max-width: 100%; }\r\n\r\n.p12-story[data-theme=\"night\"] {\r\n  --story-bg: linear-gradient(180deg, #131E36 0%, #0E172A 100%);\r\n  --story-glow: radial-gradient(ellipse 90% 24% at 50% 0%, rgba(56, 189, 248, 0.11), transparent 72%),\r\n                radial-gradient(ellipse 80% 18% at 50% 100%, rgba(45, 212, 191, 0.08), transparent 70%);\r\n  --story-card: #182542;\r\n  --story-card-2: #203054;\r\n  --story-navy: #0B1221;\r\n  --story-navy-ink: #EEF4FC;\r\n  --story-ink: #EEF4FC;\r\n  --story-ink-2: #A6B8D6;\r\n  --story-ink-3: #7D93B8;\r\n  --story-line: rgba(148, 179, 224, 0.18);\r\n  --story-line-strong: rgba(148, 179, 224, 0.34);\r\n  --story-accent: #2DD4BF;\r\n  --story-accent-ink: #5EEAD4;\r\n  --story-accent-soft: rgba(45, 212, 191, 0.15);\r\n  --story-gold: #F4BE4A;\r\n  --story-gold-bright: #F4BE4A;\r\n  --story-ok: #34D399;\r\n  --story-warn: #FBBF24;\r\n  --story-danger: #F87171;\r\n  --story-odd: #A78BFA;\r\n  --story-bite: #111B31;\r\n  border-color: var(--story-line);\r\n  box-shadow: 0 16px 36px -14px rgba(3, 6, 14, 0.6), inset 0 1px 0 rgba(148, 179, 224, 0.12);\r\n}\r\n\r\n.p12-story[data-prose-font=\"serif\"] { --prose-font: var(--font-serif); }\r\n.p12-story[data-prose-font=\"kaiti\"] { --prose-font: \"Kaiti SC\", \"STKaiti\", \"KaiTi\", \"DFKai-SB\", serif; }\r\n.p12-story[data-prose-font=\"platform\"] { --prose-font: system-ui, -apple-system, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif; }\r\n\r\n.p12-story[data-region=\"jp-tk\"] { --story-accent: #D63A49; --story-accent-ink: #A82230; --story-accent-soft: rgba(214, 58, 73, 0.12); }\r\n.p12-story[data-theme=\"night\"][data-region=\"jp-tk\"] { --story-accent: #FB7185; --story-accent-ink: #FDA4AF; --story-accent-soft: rgba(251, 113, 133, 0.16); }\r\n.p12-story[data-region=\"ch-gv\"] { --story-accent: #1E7BD2; --story-accent-ink: #145B9E; --story-accent-soft: rgba(30, 123, 210, 0.12); }\r\n.p12-story[data-theme=\"night\"][data-region=\"ch-gv\"] { --story-accent: #38BDF8; --story-accent-ink: #7DD3FC; --story-accent-soft: rgba(56, 189, 248, 0.16); }\r\n\r\n.p12-raw-block {\r\n  margin: 0;\r\n  padding: 12px 14px;\r\n  border-radius: 10px;\r\n  background: var(--story-navy);\r\n  color: #D9E5F7;\r\n  border: 1px dashed rgba(148, 179, 224, 0.35);\r\n  font: 400 12.5px/1.65 var(--font-mono);\r\n  white-space: pre-wrap;\r\n  word-break: break-word;\r\n}\r\n.p12-raw-tag {\r\n  display: inline-block;\r\n  margin-bottom: 6px;\r\n  padding: 2px 8px;\r\n  border-radius: 4px;\r\n  background: rgba(244, 190, 74, 0.18);\r\n  color: #F4BE4A;\r\n  font: 700 11px/1.2 var(--font-sans);\r\n}\r\n\r\n.p12-attr {\r\n  display: inline-flex; align-items: center; gap: 4px; padding: 3px 9px 3px 7px;\r\n  border-radius: 99px; font-size: 12px; font-weight: 700;\r\n  color: var(--tone); background: color-mix(in srgb, var(--tone) 12%, transparent);\r\n  border: 1px solid color-mix(in srgb, var(--tone) 32%, transparent);\r\n}\r\n[data-theme=\"night\"] .p12-attr {\r\n  color: color-mix(in srgb, var(--tone) 68%, #fff);\r\n  background: color-mix(in srgb, var(--tone) 22%, transparent);\r\n}\r\n\r\n\r\n/* =========================================================================\r\n   020 · 高定赛事转播顶栏（15°斜切实景微视窗 + 完整年份天气 + 在场圆头像胶囊）\r\n   ========================================================================= */\r\n.wt-scene-broadcast {\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr) clamp(190px, 31cqi, 260px);\r\n  border-radius: 12px;\r\n  background: var(--story-card);\r\n  border: 1px solid var(--story-line-strong);\r\n  border-bottom: 2.5px solid var(--story-accent);\r\n  box-shadow: 0 8px 20px -10px rgba(22, 42, 82, 0.16);\r\n  overflow: hidden;\r\n  min-height: 78px;\r\n}\r\n\r\n.wt-sb-left {\r\n  padding: 11px 15px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  justify-content: center;\r\n  gap: 5px;\r\n  min-width: 0;\r\n}\r\n.wt-sb-badges {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\r\n.wt-country-chip {\r\n  padding: 2px 10px;\r\n  background: var(--story-navy);\r\n  color: var(--story-navy-ink);\r\n  font-size: 11.5px;\r\n  font-weight: 800;\r\n  letter-spacing: 0.04em;\r\n  clip-path: polygon(5px 0, 100% 0, calc(100% - 5px) 100%, 0 100%);\r\n}\r\n.wt-chip-soft {\r\n  padding: 2px 8px;\r\n  border-radius: 4px;\r\n  background: var(--story-card-2);\r\n  border: 1px solid var(--story-line);\r\n  font-size: 11.5px;\r\n  font-weight: 700;\r\n  color: var(--story-ink-2);\r\n}\r\n\r\n.wt-sb-title,\r\n.markdown-body .p12-story.wt-story .wt-sb-title {\r\n  font-size: clamp(16px, 2.3cqi, 19.5px) !important;\r\n  font-weight: 800;\r\n  color: var(--story-ink);\r\n  line-height: 1.25;\r\n}\r\n\r\n.wt-sb-bottom {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 6px 12px;\r\n}\r\n.wt-sb-crumb {\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n  color: var(--story-ink-2);\r\n}\r\n.wt-sb-present {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  gap: 6px;\r\n}\r\n.wt-who-pill {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 2px 9px 2px 3px;\r\n  border-radius: 99px;\r\n  background: var(--story-card-2);\r\n  border: 1px solid var(--story-line);\r\n  font-size: 11.5px;\r\n  font-weight: 700;\r\n  color: var(--story-ink);\r\n}\r\n.wt-who-pill img {\r\n  width: 19px;\r\n  height: 19px;\r\n  border-radius: 50%;\r\n  object-fit: cover;\r\n  object-position: center 14%;\r\n}\r\n.wt-who-av-txt, .p12-dlg-avatar-txt {\r\n  display: inline-grid;\r\n  place-items: center;\r\n  border-radius: 50%;\r\n  background: linear-gradient(135deg, #0EA5E9, #1D4ED8);\r\n  color: #FFFFFF;\r\n  font-weight: 800;\r\n  flex-shrink: 0;\r\n}\r\n.wt-who-av-txt { width: 19px; height: 19px; font-size: 11px; }\r\n.p12-dlg-avatar-txt { width: 34px; height: 34px; font-size: 14px; }\r\n.wt-sb-more { position: relative; }\r\n.wt-sb-more summary {\r\n  list-style: none;\r\n  cursor: pointer;\r\n  padding: 2px 9px;\r\n  border-radius: 99px;\r\n  background: var(--story-navy);\r\n  color: var(--story-navy-ink);\r\n  font-size: 11.5px;\r\n  font-weight: 800;\r\n}\r\n.wt-sb-more summary::-webkit-details-marker { display: none; }\r\n.wt-sb-more-pop {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 5px;\r\n  margin-top: 6px;\r\n}\r\n.wt-sb-citywin.is-ambient-win {\r\n  background: linear-gradient(145deg, #1E3A68 0%, #10203F 100%);\r\n}\r\n\r\n/* 右侧 15° 斜切城市实景微视窗（同高不占屏） */\r\n.wt-sb-citywin {\r\n  position: relative;\r\n  background-size: cover;\r\n  background-position: center;\r\n  clip-path: polygon(22px 0, 100% 0, 100% 100%, 0 100%);\r\n  padding: 10px 13px 10px 28px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  justify-content: flex-end;\r\n  align-items: flex-end;\r\n  text-align: right;\r\n  color: #FFFFFF;\r\n}\r\n.wt-sb-citywin::before {\r\n  content: '';\r\n  position: absolute;\r\n  left: 0;\r\n  top: 0;\r\n  bottom: 0;\r\n  width: 24px;\r\n  background: var(--story-accent);\r\n  clip-path: polygon(21px 0, 24px 0, 3px 100%, 0 100%);\r\n  z-index: 2;\r\n}\r\n.wt-sb-citywin-scrim {\r\n  position: absolute;\r\n  inset: 0;\r\n  background: linear-gradient(155deg, rgba(16, 26, 48, 0.34) 0%, rgba(12, 20, 40, 0.86) 100%);\r\n  z-index: 0;\r\n}\r\n.wt-sb-win-meta {\r\n  position: relative;\r\n  z-index: 1;\r\n  display: grid;\r\n  justify-items: end;\r\n  gap: 4px;\r\n}\r\n.wt-win-tag {\r\n  font: 800 11px/1 var(--font-num);\r\n  letter-spacing: 0.08em;\r\n  color: rgba(255, 255, 255, 0.82);\r\n}\r\n.wt-win-date {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n  color: #FFFFFF;\r\n  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);\r\n}\r\n.wt-win-weather {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 2px 9px;\r\n  border-radius: 99px;\r\n  background: rgba(15, 23, 42, 0.72);\r\n  border: 1px solid rgba(125, 211, 252, 0.45);\r\n  font-size: 11.5px;\r\n  font-weight: 700;\r\n  color: #BAE6FD;\r\n}\r\n\r\n\r\n/* =========================================================================\r\n   030 · 正文纸面与完整 7 类正文符号（对白 / 淡雾心理 / 传音 / 重音 / 铭牌 / 书名 / 分隔线）\r\n   ========================================================================= */\r\n.p12-prose-wrap {\r\n  width: 100%;\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr);\r\n}\r\n.p12-prose-wrap.has-cutin {\r\n  grid-template-columns: minmax(0, 1fr) clamp(148px, 23cqi, 200px);\r\n  gap: clamp(14px, 2.5cqi, 24px);\r\n  align-items: end;\r\n}\r\n\r\n.p12-prose-col {\r\n  width: 100%;\r\n  min-width: 0;\r\n  max-width: 100%;\r\n  margin-inline: 0;\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr);\r\n  gap: clamp(11px, 1.8cqi, 16px);\r\n  font-family: var(--prose-font);\r\n  overflow-wrap: anywhere;\r\n}\r\n.p12-prose-wrap.has-cutin .p12-prose-col { margin-inline: 0; }\r\n\r\n.p12-story > p, .p12-p,\r\n.markdown-body .p12-story.wt-story > p,\r\n.markdown-body .p12-story.wt-story .p12-p {\r\n  margin: 0;\r\n  font-size: calc(1em * var(--prose-scale, 1));\r\n  font-weight: 400;\r\n  letter-spacing: 0.02em;\r\n  line-height: 1.88;\r\n  color: var(--prose-text-color, var(--story-ink));\r\n  overflow-wrap: anywhere;\r\n  word-break: break-word;\r\n}\r\n.p12-story > :is(ul, ol, blockquote),\r\n.markdown-body .p12-story.wt-story > :is(ul, ol, blockquote) {\r\n  width: 100%;\r\n  font-family: var(--prose-font);\r\n  font-size: calc(1em * var(--prose-scale, 1));\r\n  line-height: 1.88;\r\n  color: var(--prose-text-color, var(--story-ink));\r\n}\r\n\r\n/* 符号 1：“...” / 「...」 对白轻润高亮 */\r\n.wt-quote {\r\n  color: var(--prose-quote-color, #0B4D7A);\r\n  background: rgba(14, 165, 233, 0.065);\r\n  font-weight: 600;\r\n  padding: 1px 3px;\r\n  border-radius: 4px;\r\n}\r\n[data-theme=\"night\"] .wt-quote {\r\n  color: var(--prose-quote-color, #8AD8FD);\r\n  background: rgba(56, 189, 248, 0.11);\r\n}\r\n\r\n/* 符号 2：*...* 二游淡雾思绪风心理独白（整行无框无引号 + 行内微雾） */\r\n.wt-thought,\r\n.markdown-body .p12-story.wt-story .wt-thought {\r\n  display: block;\r\n  position: relative;\r\n  margin: 4px 0;\r\n  padding: 9px clamp(14px, 2.4cqi, 22px);\r\n  border: 0;\r\n  border-radius: 0;\r\n  background: linear-gradient(90deg, transparent 0%, rgba(186, 224, 252, 0.22) 16%, rgba(186, 224, 252, 0.24) 84%, transparent 100%);\r\n  color: var(--prose-thought-color, #4A6588);\r\n  font-style: italic;\r\n  font-size: calc(0.94em * var(--prose-scale, 1));\r\n  line-height: 1.82;\r\n  letter-spacing: 0.03em;\r\n  overflow-wrap: anywhere;\r\n  word-break: break-word;\r\n}\r\n[data-theme=\"night\"] .wt-thought {\r\n  background: linear-gradient(90deg, transparent 0%, rgba(148, 184, 232, 0.11) 16%, rgba(148, 184, 232, 0.13) 84%, transparent 100%);\r\n  color: var(--prose-thought-color, #9FB5D6);\r\n}\r\n.wt-thought::before {\r\n  content: '∘◦';\r\n  display: inline-block;\r\n  margin-right: 8px;\r\n  font-style: normal;\r\n  font-weight: 600;\r\n  letter-spacing: 1px;\r\n  color: color-mix(in srgb, var(--story-accent) 64%, var(--story-ink-3));\r\n  opacity: 0.8;\r\n}\r\n.wt-thought-inline {\r\n  color: var(--prose-thought-color, #4A6588);\r\n  font-style: italic;\r\n  padding: 0 4px;\r\n  border-radius: 4px;\r\n  background: linear-gradient(90deg, transparent, rgba(186, 224, 252, 0.24) 16%, rgba(186, 224, 252, 0.24) 84%, transparent);\r\n}\r\n[data-theme=\"night\"] .wt-thought-inline {\r\n  color: var(--prose-thought-color, #9FB5D6);\r\n  background: linear-gradient(90deg, transparent, rgba(148, 184, 232, 0.14) 16%, rgba(148, 184, 232, 0.14) 84%, transparent);\r\n}\r\n\r\n/* 符号 3：『...』 传音 / 广播 / 嵌套转述 */\r\n.wt-echo {\r\n  color: #0E6E78;\r\n  font-weight: 500;\r\n  padding: 0 2px;\r\n  border-bottom: 1px dotted color-mix(in srgb, var(--story-accent) 55%, transparent);\r\n}\r\n[data-theme=\"night\"] .wt-echo {\r\n  color: #5EEAD4;\r\n  border-bottom-color: rgba(94, 234, 212, 0.45);\r\n}\r\n\r\n/* 符号 4：**...** 重要动作 / 招式 / 物件重音 */\r\n.wt-strong {\r\n  font-weight: 800;\r\n  color: #12264A;\r\n  background: linear-gradient(transparent 72%, rgba(244, 190, 74, 0.34) 72%);\r\n  padding: 0 2px;\r\n  border-radius: 2px;\r\n}\r\n[data-theme=\"night\"] .wt-strong {\r\n  font-weight: 800;\r\n  color: #F8FAFC;\r\n  background: linear-gradient(transparent 72%, rgba(244, 190, 74, 0.28) 72%);\r\n}\r\n\r\n/* 符号 5：【...】 牌匾 / 告示 / 铭牌微标 */\r\n.wt-plaque {\r\n  display: inline;\r\n  padding: 1px 5px;\r\n  margin: 0 1px;\r\n  border-radius: 4px;\r\n  background: rgba(22, 34, 60, 0.055);\r\n  border: 1px solid rgba(27, 49, 88, 0.14);\r\n  color: var(--prose-term-color, #243A61);\r\n  font-size: 0.92em;\r\n  font-weight: 700;\r\n  letter-spacing: 0.02em;\r\n}\r\n[data-theme=\"night\"] .wt-plaque {\r\n  background: rgba(148, 179, 224, 0.12);\r\n  border-color: rgba(148, 179, 224, 0.24);\r\n  color: var(--prose-term-color, #DCE9FC);\r\n}\r\n\r\n/* 符号 6：《...》 书名 / 报道 / 官方文件 */\r\n.wt-title {\r\n  color: var(--prose-term-color, #1D5587);\r\n  font-weight: 600;\r\n  letter-spacing: 0.015em;\r\n  text-decoration: underline dotted rgba(29, 85, 135, 0.36);\r\n  text-underline-offset: 4px;\r\n}\r\n[data-theme=\"night\"] .wt-title {\r\n  color: #93C5FD;\r\n  text-decoration-color: rgba(147, 197, 253, 0.42);\r\n}\r\n\r\n/* 符号 7：--- 段落分隔线 */\r\n.wt-break {\r\n  position: relative;\r\n  border: 0;\r\n  height: 14px;\r\n  margin: 4px 0;\r\n  background: linear-gradient(90deg, transparent 5%, var(--story-line-strong) 50%, transparent 95%) center / 100% 1px no-repeat;\r\n}\r\n.wt-break::after {\r\n  content: '◆';\r\n  position: absolute;\r\n  left: 50%;\r\n  top: 50%;\r\n  transform: translate(-50%, -50%);\r\n  padding: 0 8px;\r\n  font-size: 11px;\r\n  color: var(--story-accent);\r\n  background: #FBFEFF;\r\n}\r\n[data-theme=\"night\"] .wt-break::after {\r\n  background: #101A2F;\r\n}\r\n\r\n/* =========================================================================\r\n   方案 A · 晴空轻语泡（零竖线 · 7 色细分档位 · 主角/塞蕾丝/玫瑰金/荣耀金/翡翠奇遇/青瓷/云白）\r\n   ========================================================================= */\r\n.p12-dlg,\r\n.p12-story .p12-dlg {\r\n  --dlg-bg: #ffffff;\r\n  --dlg-tail: #ffffff;\r\n  --dlg-bd: rgba(100, 116, 139, 0.22);\r\n  --dlg-name: #475569;\r\n  --dlg-av-bd: #e2e8f0;\r\n  --dlg-av-ring: 0 2px 7px rgba(15, 36, 74, 0.12);\r\n  --dlg-pill-bg: rgba(100, 116, 139, 0.10);\r\n  --dlg-pill-fg: #64748b;\r\n  --dlg-pill-bd: transparent;\r\n  --dlg-shadow: 0 3px 12px -7px rgba(15, 36, 74, 0.14);\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: clamp(9px, 1.5cqi, 13px);\r\n  padding: 2px 0;\r\n  width: 100%;\r\n  height: auto;\r\n  border: 0;\r\n  border-radius: 0;\r\n  background: transparent;\r\n  box-shadow: none;\r\n  vertical-align: baseline;\r\n  margin: 0;\r\n}\r\n.p12-dlg-body { flex: 1; min-width: 0; }\r\n.p12-dlg-avatar,\r\n.p12-dlg-avatar-txt,\r\n.p12-dlg-hero-av {\r\n  width: clamp(36px, 2.75em, 44px);\r\n  height: clamp(36px, 2.75em, 44px);\r\n  border-radius: 50%;\r\n  flex: none;\r\n  margin-top: 2px;\r\n  border: 2px solid var(--dlg-av-bd);\r\n  box-shadow: var(--dlg-av-ring);\r\n  background: var(--story-card-2);\r\n}\r\n.p12-dlg-avatar {\r\n  object-fit: cover;\r\n  object-position: center 14%;\r\n  display: block;\r\n}\r\n.p12-dlg-avatar-txt {\r\n  display: inline-grid;\r\n  place-items: center;\r\n  font-weight: 800;\r\n  font-size: 0.92em;\r\n  color: var(--dlg-name);\r\n}\r\n.p12-dlg-hero-av {\r\n  position: relative;\r\n  overflow: hidden;\r\n  display: inline-block;\r\n}\r\n.p12-dlg-hero-av img {\r\n  position: absolute;\r\n  max-width: none !important;\r\n  height: auto !important;\r\n  pointer-events: none;\r\n}\r\n.p12-dlg-hero-av.is-custom img {\r\n  inset: 0;\r\n  width: 100% !important;\r\n  height: 100% !important;\r\n  object-fit: cover;\r\n}\r\n.p12-dlg-head {\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 5px 7px;\r\n  margin: 0 0 4px 4px;\r\n  line-height: 1.3;\r\n  user-select: none;\r\n  -webkit-user-select: none;\r\n}\r\n.p12-dlg-name::before,\r\n.p12-dlg-tier::before,\r\n.p12-dlg-role::before { content: attr(data-label); }\r\n.p12-dlg-name,\r\n.markdown-body .p12-story.wt-story .p12-dlg-name {\r\n  font-size: calc(0.88em * var(--prose-scale, 1));\r\n  font-weight: 800;\r\n  color: var(--dlg-name);\r\n  letter-spacing: 0.02em;\r\n}\r\n.p12-dlg-tier {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  padding: 0 6.5px;\r\n  border-radius: 99px;\r\n  background: var(--dlg-pill-bg);\r\n  color: var(--dlg-pill-fg);\r\n  border: 1px solid var(--dlg-pill-bd);\r\n  font-size: calc(0.75em * var(--prose-scale, 1));\r\n  font-weight: 700;\r\n  line-height: 1.5;\r\n}\r\n.p12-dlg-tier.is-star {\r\n  padding: 0 5px;\r\n  font-size: calc(0.82em * var(--prose-scale, 1));\r\n  line-height: 1.35;\r\n}\r\n.p12-dlg-role,\r\n.markdown-body .p12-story.wt-story .p12-dlg-role {\r\n  font-size: calc(0.78em * var(--prose-scale, 1));\r\n  color: var(--story-ink-3);\r\n}\r\n.p12-dlg-bub {\r\n  position: relative;\r\n  padding: 8px 13px;\r\n  border-radius: 4px 14px 14px 14px;\r\n  background: var(--dlg-bg);\r\n  border: 1px solid var(--dlg-bd);\r\n  box-shadow: var(--dlg-shadow);\r\n}\r\n.p12-dlg-bub::before {\r\n  content: \"\";\r\n  position: absolute;\r\n  left: -5.5px;\r\n  top: 9px;\r\n  width: 9px;\r\n  height: 9px;\r\n  background: var(--dlg-tail);\r\n  border-left: 1px solid var(--dlg-bd);\r\n  border-bottom: 1px solid var(--dlg-bd);\r\n  transform: rotate(45deg);\r\n  border-radius: 0 0 0 2px;\r\n  pointer-events: none;\r\n}\r\n.p12-dlg-text,\r\n.markdown-body .p12-story.wt-story .p12-dlg-text {\r\n  margin: 0;\r\n  font-size: calc(1em * var(--prose-scale, 1));\r\n  line-height: 1.84;\r\n  color: var(--prose-text-color, var(--story-ink));\r\n  overflow-wrap: anywhere;\r\n  word-break: break-word;\r\n}\r\n\r\n/* 1. 主角（6 阶成长标识：见习 → 挑战者 → 职业 → 世界名手/百强 → 国家冠军 → A款苍穹流光·世界冠军） */\r\n.p12-dlg.tier-hero,\r\n.p12-dlg.tier-hero.hero-r1 {\r\n  --dlg-bg: linear-gradient(135deg, rgba(14, 165, 233, 0.065), rgba(244, 250, 255, 0.96));\r\n  --dlg-tail: #eff8ff;\r\n  --dlg-bd: rgba(56, 189, 248, 0.28);\r\n  --dlg-name: #0369a1;\r\n  --dlg-av-bd: #93c5fd;\r\n  --dlg-av-ring: 0 1px 5px rgba(14, 165, 233, 0.16);\r\n  --dlg-pill-bg: rgba(14, 165, 233, 0.11);\r\n  --dlg-pill-fg: #0369a1;\r\n  --dlg-pill-bd: rgba(14, 165, 233, 0.25);\r\n}\r\n.p12-dlg.tier-hero.hero-r2 {\r\n  --dlg-bg: linear-gradient(135deg, rgba(14, 165, 233, 0.105), rgba(240, 249, 255, 0.98));\r\n  --dlg-tail: #e8f6ff;\r\n  --dlg-bd: rgba(14, 165, 233, 0.38);\r\n  --dlg-name: #0284c7;\r\n  --dlg-av-bd: #38bdf8;\r\n  --dlg-av-ring: 0 0 0 2px rgba(56, 189, 248, 0.26), 0 2px 8px rgba(14, 165, 233, 0.22);\r\n  --dlg-pill-bg: linear-gradient(135deg, #0ea5e9, #0284c7);\r\n  --dlg-pill-fg: #ffffff;\r\n  --dlg-pill-bd: rgba(255, 255, 255, 0.22);\r\n}\r\n.p12-dlg.tier-hero.hero-r3 {\r\n  --dlg-bg: linear-gradient(135deg, rgba(2, 132, 199, 0.11), rgba(242, 249, 255, 0.98) 72%, rgba(217, 179, 108, 0.085));\r\n  --dlg-tail: #e7f4fe;\r\n  --dlg-bd: rgba(30, 64, 124, 0.34);\r\n  --dlg-name: #0b4d7a;\r\n  --dlg-av-bd: #38bdf8;\r\n  --dlg-av-ring: 0 0 0 2px rgba(217, 179, 108, 0.48), 0 2px 9px rgba(14, 165, 233, 0.24);\r\n  --dlg-pill-bg: linear-gradient(135deg, #1e3a6d, #0284c7);\r\n  --dlg-pill-fg: #fde68a;\r\n  --dlg-pill-bd: rgba(217, 179, 108, 0.62);\r\n}\r\n.p12-dlg.tier-hero.hero-r4 {\r\n  --dlg-bg: linear-gradient(135deg, rgba(29, 78, 216, 0.10), rgba(240, 247, 255, 0.98) 65%, rgba(217, 179, 108, 0.12));\r\n  --dlg-tail: #e7f0fe;\r\n  --dlg-bd: rgba(37, 99, 235, 0.36);\r\n  --dlg-shadow: 0 4px 14px -7px rgba(29, 78, 216, 0.25);\r\n  --dlg-name: #14366b;\r\n  --dlg-av-bd: #d9b36c;\r\n  --dlg-av-ring: 0 0 0 2px rgba(14, 165, 233, 0.45), 0 0 11px rgba(217, 179, 108, 0.35);\r\n  --dlg-pill-bg: linear-gradient(135deg, #152e58, #1d4ed8 60%, #0ea5e9);\r\n  --dlg-pill-fg: #fef08a;\r\n  --dlg-pill-bd: rgba(245, 198, 102, 0.78);\r\n}\r\n.p12-dlg.tier-hero.hero-r5 {\r\n  --dlg-bg: linear-gradient(132deg, rgba(14, 165, 233, 0.11) 0%, rgba(248, 252, 255, 0.98) 48%, rgba(234, 179, 8, 0.12) 100%);\r\n  --dlg-tail: #ebf6fe;\r\n  --dlg-bd: rgba(202, 138, 4, 0.48);\r\n  --dlg-shadow: 0 5px 16px -7px rgba(180, 126, 22, 0.28);\r\n  --dlg-name: #854d0e;\r\n  --dlg-av-bd: #e2b456;\r\n  --dlg-av-ring: 0 0 0 2.5px rgba(226, 180, 86, 0.45), 0 0 13px rgba(14, 165, 233, 0.32);\r\n  --dlg-pill-bg: linear-gradient(125deg, #1e3a6d 0%, #0369a1 42%, #c78c20 100%);\r\n  --dlg-pill-fg: #fffbeb;\r\n  --dlg-pill-bd: rgba(245, 208, 114, 0.85);\r\n}\r\n.p12-dlg.tier-hero.hero-r6 {\r\n  --dlg-bg: linear-gradient(128deg, rgba(14, 165, 233, 0.14) 0%, rgba(252, 250, 242, 0.98) 46%, rgba(245, 190, 66, 0.18) 100%);\r\n  --dlg-tail: #e9f6fe;\r\n  --dlg-bd: rgba(217, 154, 34, 0.72);\r\n  --dlg-shadow: 0 8px 22px -10px rgba(202, 138, 4, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.92);\r\n  --dlg-name: #9a5b06;\r\n  --dlg-av-bd: #f3c65f;\r\n  --dlg-av-ring: 0 0 0 2px #1b3b6f, 0 0 0 4px rgba(243, 198, 95, 0.72), 0 0 16px rgba(56, 189, 248, 0.42);\r\n  --dlg-pill-bg: linear-gradient(115deg, #0f2347 0%, #1d4ed8 34%, #d9961e 74%, #f5cb69 100%);\r\n  --dlg-pill-fg: #ffffff;\r\n  --dlg-pill-bd: rgba(253, 230, 138, 0.95);\r\n}\r\n.p12-dlg.tier-hero.hero-r6 .p12-dlg-bub::after {\r\n  content: \"\";\r\n  position: absolute;\r\n  left: 10px;\r\n  right: 12px;\r\n  top: -1px;\r\n  height: 2px;\r\n  border-radius: 99px;\r\n  background: linear-gradient(90deg, rgba(56, 189, 248, 0.15), #38bdf8 24%, #f6c95e 55%, #fff7d6 72%, rgba(246, 201, 94, 0.15));\r\n  background-size: 200% 100%;\r\n  animation: p12ChampShimmer 4.5s linear infinite;\r\n  pointer-events: none;\r\n}\r\n.p12-dlg.tier-hero.hero-r6 .p12-dlg-tier {\r\n  position: relative;\r\n  overflow: hidden;\r\n  box-shadow: 0 3px 12px -2px rgba(217, 150, 30, 0.52);\r\n}\r\n.p12-dlg.tier-hero.hero-r6 .p12-dlg-tier::after {\r\n  content: \"\";\r\n  position: absolute;\r\n  inset: 0;\r\n  width: 45%;\r\n  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.52), transparent);\r\n  transform: translateX(-140%) skewX(-20deg);\r\n  animation: p12PillGlint 3.8s ease-in-out infinite;\r\n  pointer-events: none;\r\n}\r\n@keyframes p12ChampShimmer { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }\r\n@keyframes p12PillGlint { 0%, 62% { transform: translateX(-140%) skewX(-20deg); } 100% { transform: translateX(280%) skewX(-20deg); } }\r\n@media (prefers-reduced-motion: reduce) {\r\n  .p12-dlg.tier-hero.hero-r6 .p12-dlg-bub::after,\r\n  .p12-dlg.tier-hero.hero-r6 .p12-dlg-tier::after { animation: none !important; }\r\n}\r\n.p12-dlg.tier-honghualing {\r\n  --dlg-bg: linear-gradient(132deg, rgba(190, 18, 60, 0.085) 0%, rgba(255, 248, 249, 0.98) 58%, rgba(217, 179, 108, 0.11) 100%);\r\n  --dlg-tail: #fff2f4;\r\n  --dlg-bd: rgba(190, 18, 60, 0.36);\r\n  --dlg-shadow: 0 5px 15px -9px rgba(159, 18, 57, 0.30);\r\n  --dlg-name: #be123c;\r\n  --dlg-av-bd: #e2b456;\r\n  --dlg-av-ring: 0 0 0 2px #3b0b1a, 0 0 9px rgba(225, 29, 72, 0.36);\r\n  --dlg-pill-bg: linear-gradient(120deg, #4c0519, #9f1239);\r\n  --dlg-pill-fg: #fde68a;\r\n  --dlg-pill-bd: rgba(226, 180, 86, 0.72);\r\n}\r\n.p12-dlg.tier-honghualing .p12-dlg-bub::after {\r\n  content: \"\"; position: absolute; inset: 0 8% auto; height: 2px; pointer-events: none;\r\n  background: linear-gradient(90deg, transparent, #be123c, #e2b456, transparent);\r\n}\r\n[data-theme=\"night\"] .p12-dlg.tier-honghualing {\r\n  --dlg-bg: linear-gradient(132deg, rgba(190, 18, 60, 0.22), rgba(36, 15, 26, 0.95) 58%, rgba(217, 179, 108, 0.14));\r\n  --dlg-tail: #2b111e;\r\n  --dlg-bd: rgba(244, 63, 94, 0.46);\r\n  --dlg-name: #fda4af;\r\n  --dlg-pill-bg: linear-gradient(120deg, #6b0924, #be123c);\r\n  --dlg-pill-fg: #fef08a;\r\n  --dlg-pill-bd: rgba(245, 198, 102, 0.78);\r\n}\r\n/* 2. 塞蕾丝（丁香银紫微光 · 唯一坐标） */\r\n.p12-dlg.tier-celeste {\r\n  --dlg-bg: linear-gradient(135deg, rgba(139, 92, 246, 0.095), rgba(250, 245, 255, 0.97));\r\n  --dlg-tail: #f5effe;\r\n  --dlg-bd: rgba(139, 92, 246, 0.34);\r\n  --dlg-name: #6d28d9;\r\n  --dlg-av-bd: #c4b5fd;\r\n  --dlg-av-ring: 0 0 0 2px rgba(167, 139, 250, 0.34), 0 2px 9px rgba(139, 92, 246, 0.22);\r\n  --dlg-pill-bg: rgba(139, 92, 246, 0.13);\r\n  --dlg-pill-fg: #6d28d9;\r\n  --dlg-pill-bd: rgba(139, 92, 246, 0.26);\r\n}\r\n/* 3. 核心焦点 15 人（绯樱玫瑰金 · 仅星标 ✦） */\r\n.p12-dlg.tier-rose {\r\n  --dlg-bg: linear-gradient(135deg, rgba(225, 29, 72, 0.075), rgba(255, 248, 247, 0.98));\r\n  --dlg-tail: #fff3f4;\r\n  --dlg-bd: rgba(225, 29, 72, 0.28);\r\n  --dlg-name: #be123c;\r\n  --dlg-av-bd: #fda4af;\r\n  --dlg-av-ring: 0 0 0 2px rgba(244, 114, 182, 0.28), 0 2px 8px rgba(225, 29, 72, 0.18);\r\n  --dlg-pill-bg: rgba(225, 29, 72, 0.11);\r\n  --dlg-pill-fg: #be123c;\r\n  --dlg-pill-bd: rgba(225, 29, 72, 0.24);\r\n}\r\n/* 4. 巅峰赛事强者（荣耀香槟金 · 动态官称） */\r\n.p12-dlg.tier-gold {\r\n  --dlg-bg: linear-gradient(135deg, rgba(217, 158, 36, 0.105), rgba(255, 252, 242, 0.98));\r\n  --dlg-tail: #fdf8e8;\r\n  --dlg-bd: rgba(196, 138, 24, 0.38);\r\n  --dlg-name: #9a6708;\r\n  --dlg-av-bd: #e5be66;\r\n  --dlg-av-ring: 0 0 0 2px rgba(217, 179, 108, 0.36), 0 2px 8px rgba(180, 126, 22, 0.20);\r\n  --dlg-pill-bg: rgba(217, 158, 36, 0.15);\r\n  --dlg-pill-fg: #926006;\r\n  --dlg-pill-bd: rgba(196, 138, 24, 0.28);\r\n}\r\n/* 5. 世间奇遇（翡翠松石青 · ◈ 奇遇） */\r\n.p12-dlg.tier-jade {\r\n  --dlg-bg: linear-gradient(135deg, rgba(13, 148, 136, 0.09), rgba(240, 253, 250, 0.98));\r\n  --dlg-tail: #ecfdf9;\r\n  --dlg-bd: rgba(13, 148, 136, 0.32);\r\n  --dlg-name: #0f766e;\r\n  --dlg-av-bd: #5eead4;\r\n  --dlg-av-ring: 0 0 0 2px rgba(45, 212, 191, 0.28), 0 2px 8px rgba(13, 148, 136, 0.18);\r\n  --dlg-pill-bg: rgba(13, 148, 136, 0.12);\r\n  --dlg-pill-fg: #0f766e;\r\n  --dlg-pill-bd: rgba(13, 148, 136, 0.24);\r\n}\r\n/* 6. 本地有立绘熟人（清雅雾青瓷 · 无多余彩签） */\r\n.p12-dlg.tier-slate {\r\n  --dlg-bg: linear-gradient(135deg, rgba(59, 115, 175, 0.06), rgba(255, 255, 255, 0.98));\r\n  --dlg-tail: #f7fafd;\r\n  --dlg-bd: rgba(59, 115, 175, 0.24);\r\n  --dlg-name: #2b547e;\r\n  --dlg-av-bd: #93c5fd;\r\n  --dlg-av-ring: 0 2px 7px rgba(59, 115, 175, 0.16);\r\n}\r\n/* 7. 街头路人（素雅云白 · 无标签） */\r\n.p12-dlg.tier-plain {\r\n  --dlg-bg: var(--story-card);\r\n  --dlg-tail: var(--story-card);\r\n  --dlg-bd: rgba(100, 116, 139, 0.20);\r\n  --dlg-name: #475569;\r\n  --dlg-av-bd: #e2e8f0;\r\n}\r\n\r\n/* 夜间模式 7 色适配 */\r\n[data-theme=\"night\"] .p12-dlg { --dlg-shadow: 0 4px 14px -6px rgba(0, 0, 0, 0.45); }\r\n[data-theme=\"night\"] .p12-dlg.tier-hero,\r\n[data-theme=\"night\"] .p12-dlg.tier-hero.hero-r1 {\r\n  --dlg-bg: linear-gradient(135deg, rgba(56, 189, 248, 0.12), rgba(20, 34, 58, 0.92));\r\n  --dlg-tail: #162b47; --dlg-bd: rgba(56, 189, 248, 0.30); --dlg-name: #7dd3fc;\r\n  --dlg-pill-bg: rgba(56, 189, 248, 0.14); --dlg-pill-fg: #bae6fd; --dlg-pill-bd: rgba(56, 189, 248, 0.32);\r\n}\r\n[data-theme=\"night\"] .p12-dlg.tier-hero.hero-r2 {\r\n  --dlg-bg: linear-gradient(135deg, rgba(14, 165, 233, 0.18), rgba(18, 37, 65, 0.94));\r\n  --dlg-tail: #153152; --dlg-bd: rgba(56, 189, 248, 0.44); --dlg-name: #38bdf8;\r\n}\r\n[data-theme=\"night\"] .p12-dlg.tier-hero.hero-r3 {\r\n  --dlg-bg: linear-gradient(135deg, rgba(14, 165, 233, 0.18), rgba(20, 36, 66, 0.94) 70%, rgba(217, 179, 108, 0.14));\r\n  --dlg-tail: #153052; --dlg-bd: rgba(125, 211, 252, 0.42); --dlg-name: #93c5fd;\r\n}\r\n[data-theme=\"night\"] .p12-dlg.tier-hero.hero-r4 {\r\n  --dlg-bg: linear-gradient(135deg, rgba(37, 99, 235, 0.22), rgba(19, 34, 64, 0.95) 62%, rgba(217, 179, 108, 0.18));\r\n  --dlg-tail: #18305b; --dlg-bd: rgba(217, 179, 108, 0.45); --dlg-name: #bae6fd;\r\n}\r\n[data-theme=\"night\"] .p12-dlg.tier-hero.hero-r5 {\r\n  --dlg-bg: linear-gradient(132deg, rgba(14, 165, 233, 0.20) 0%, rgba(24, 34, 58, 0.95) 48%, rgba(217, 158, 36, 0.22) 100%);\r\n  --dlg-tail: #163052; --dlg-bd: rgba(245, 198, 102, 0.52); --dlg-name: #fcd34d;\r\n}\r\n[data-theme=\"night\"] .p12-dlg.tier-hero.hero-r6 {\r\n  --dlg-bg: linear-gradient(128deg, rgba(14, 165, 233, 0.24) 0%, rgba(24, 33, 56, 0.96) 44%, rgba(234, 179, 8, 0.24) 100%);\r\n  --dlg-tail: #163457; --dlg-bd: rgba(250, 204, 85, 0.72); --dlg-name: #fde68a;\r\n  --dlg-av-ring: 0 0 0 2px #0f172a, 0 0 0 4px rgba(250, 204, 85, 0.85), 0 0 18px rgba(56, 189, 248, 0.55);\r\n  --dlg-shadow: 0 10px 26px -10px rgba(234, 179, 8, 0.42), inset 0 1px 0 rgba(254, 243, 199, 0.25);\r\n}\r\n[data-theme=\"night\"] .p12-dlg.tier-celeste {\r\n  --dlg-bg: linear-gradient(135deg, rgba(167, 139, 250, 0.17), rgba(28, 25, 56, 0.94));\r\n  --dlg-tail: #262348; --dlg-bd: rgba(196, 181, 253, 0.40); --dlg-name: #d8b4fe;\r\n  --dlg-pill-bg: rgba(167, 139, 250, 0.20); --dlg-pill-fg: #e9d5ff; --dlg-pill-bd: rgba(196, 181, 253, 0.34);\r\n}\r\n[data-theme=\"night\"] .p12-dlg.tier-rose {\r\n  --dlg-bg: linear-gradient(135deg, rgba(244, 63, 94, 0.15), rgba(44, 22, 36, 0.94));\r\n  --dlg-tail: #361c2d; --dlg-bd: rgba(251, 113, 133, 0.38); --dlg-name: #fda4af;\r\n  --dlg-pill-bg: rgba(244, 63, 94, 0.20); --dlg-pill-fg: #fecdd3; --dlg-pill-bd: rgba(251, 113, 133, 0.32);\r\n}\r\n[data-theme=\"night\"] .p12-dlg.tier-gold {\r\n  --dlg-bg: linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(38, 32, 20, 0.94));\r\n  --dlg-tail: #31291a; --dlg-bd: rgba(251, 191, 36, 0.40); --dlg-name: #fcd34d;\r\n  --dlg-pill-bg: rgba(245, 158, 11, 0.20); --dlg-pill-fg: #fde68a; --dlg-pill-bd: rgba(251, 191, 36, 0.34);\r\n}\r\n[data-theme=\"night\"] .p12-dlg.tier-jade {\r\n  --dlg-bg: linear-gradient(135deg, rgba(45, 212, 191, 0.15), rgba(16, 40, 42, 0.94));\r\n  --dlg-tail: #153437; --dlg-bd: rgba(94, 234, 212, 0.36); --dlg-name: #5eead4;\r\n  --dlg-pill-bg: rgba(45, 212, 191, 0.18); --dlg-pill-fg: #99f6e4; --dlg-pill-bd: rgba(94, 234, 212, 0.30);\r\n}\r\n[data-theme=\"night\"] .p12-dlg.tier-slate {\r\n  --dlg-bg: linear-gradient(135deg, rgba(96, 165, 250, 0.11), rgba(22, 36, 60, 0.94));\r\n  --dlg-tail: #1b2d4a; --dlg-bd: rgba(147, 197, 253, 0.28); --dlg-name: #93c5fd;\r\n}\r\n[data-theme=\"night\"] .p12-dlg.tier-plain {\r\n  --dlg-bg: rgba(26, 38, 58, 0.84);\r\n  --dlg-tail: #1b283e; --dlg-bd: rgba(148, 163, 184, 0.22); --dlg-name: #cbd5e1; --dlg-av-bd: #475569;\r\n}\r\n\r\n/* 气泡激活态：隐藏无损说话人前缀与最外层引号「」/“”，并覆盖掉 .wt-quote 蓝底条回归自然干净文字 */\r\n.p12-story:not([data-dlg-avatar=\"off\"]) .p12-dlg .p12-dlg-prefix,\r\n.p12-story:not([data-dlg-avatar=\"off\"]) .p12-dlg .p12-dlg-qmark {\r\n  display: none;\r\n}\r\n.p12-story[data-dlg-avatar=\"npc\"] .p12-dlg.tier-hero .p12-dlg-prefix {\r\n  display: inline;\r\n  font-weight: 700;\r\n}\r\n.p12-story[data-dlg-avatar=\"off\"] .p12-dlg .p12-dlg-prefix {\r\n  display: inline;\r\n  font-weight: 700;\r\n}\r\n.p12-story[data-dlg-avatar=\"npc\"] .p12-dlg.tier-hero .p12-dlg-qmark,\r\n.p12-story[data-dlg-avatar=\"off\"] .p12-dlg .p12-dlg-qmark {\r\n  display: inline;\r\n}\r\n.p12-story:not([data-dlg-avatar=\"off\"]) .p12-dlg .p12-dlg-bub .wt-quote {\r\n  color: inherit;\r\n  background: transparent;\r\n  font-weight: inherit;\r\n  padding: 0;\r\n  border-radius: 0;\r\n}\r\n.p12-story[data-dlg-avatar=\"npc\"] .p12-dlg.tier-hero .p12-dlg-bub .wt-quote {\r\n  color: var(--prose-quote-color, #0B4D7A);\r\n  background: rgba(14, 165, 233, 0.065);\r\n  font-weight: 600;\r\n  padding: 1px 3px;\r\n  border-radius: 4px;\r\n}\r\n[data-theme=\"night\"] .p12-story[data-dlg-avatar=\"npc\"] .p12-dlg.tier-hero .p12-dlg-bub .wt-quote {\r\n  color: var(--prose-quote-color, #8AD8FD);\r\n  background: rgba(56, 189, 248, 0.11);\r\n}\r\n\r\n/* 手环阅读工坊「对白头像」三档实时开关（0ms 无损切换） */\r\n.p12-story[data-dlg-avatar=\"off\"] .p12-dlg,\r\n.p12-story[data-dlg-avatar=\"npc\"] .p12-dlg.tier-hero {\r\n  display: block;\r\n  padding: 0;\r\n}\r\n.p12-story[data-dlg-avatar=\"off\"] .p12-dlg :is(.p12-dlg-avatar, .p12-dlg-avatar-txt, .p12-dlg-hero-av, .p12-dlg-head),\r\n.p12-story[data-dlg-avatar=\"npc\"] .p12-dlg.tier-hero :is(.p12-dlg-avatar, .p12-dlg-avatar-txt, .p12-dlg-hero-av, .p12-dlg-head) {\r\n  display: none !important;\r\n}\r\n.p12-story[data-dlg-avatar=\"off\"] .p12-dlg .p12-dlg-bub,\r\n.p12-story[data-dlg-avatar=\"npc\"] .p12-dlg.tier-hero .p12-dlg-bub {\r\n  padding: 0;\r\n  border: 0;\r\n  border-radius: 0;\r\n  background: transparent;\r\n  box-shadow: none;\r\n}\r\n.p12-story[data-dlg-avatar=\"off\"] .p12-dlg .p12-dlg-bub::before,\r\n.p12-story[data-dlg-avatar=\"off\"] .p12-dlg .p12-dlg-bub::after,\r\n.p12-story[data-dlg-avatar=\"npc\"] .p12-dlg.tier-hero .p12-dlg-bub::before,\r\n.p12-story[data-dlg-avatar=\"npc\"] .p12-dlg.tier-hero .p12-dlg-bub::after {\r\n  display: none;\r\n}\r\n\r\n.p12-cutin { display: flex; flex-direction: column; align-items: center; pointer-events: none; margin-bottom: -6px; }\r\n.p12-cutin img {\r\n  width: 100%; height: clamp(220px, 32cqi, 290px); object-fit: contain; object-position: bottom center;\r\n  filter: drop-shadow(0 12px 22px rgba(15, 23, 42, 0.24));\r\n  -webkit-mask-image: linear-gradient(180deg, #000 78%, transparent 100%);\r\n  mask-image: linear-gradient(180deg, #000 78%, transparent 100%);\r\n}\r\n.p12-cutin-tag {\r\n  margin-top: -10px; padding: 3px 10px; border-radius: 99px;\r\n  background: var(--story-navy); color: var(--story-navy-ink); font-size: 11.5px; font-weight: 700;\r\n}\r\n\r\n\r\n/* =========================================================================\r\n   029-A · 异兽图鉴收藏卡（五阶进化体分色特效 + 真原地 3D 翻卡）\r\n   ========================================================================= */\r\n.p12-dex-wrap { display: grid; justify-items: center; gap: 14px; padding-top: 34px; }\r\n.p12-dex-scene { width: 100%; max-width: min(440px, 100%); perspective: 1200px; }\r\n.p12-dex-card { position: relative; transform-style: preserve-3d; transition: transform 580ms var(--ease-snap); cursor: pointer; }\r\n.p12-dex-card.is-flipped { transform: rotateY(180deg); }\r\n\r\n.p12-dex-face {\r\n  position: relative;\r\n  backface-visibility: hidden;\r\n  -webkit-backface-visibility: hidden;\r\n  border-radius: 18px;\r\n  padding: 14px clamp(18px, 4cqi, 24px) clamp(16px, 3.5cqi, 22px);\r\n  background: var(--story-card);\r\n  border: 2px solid var(--evo-border, var(--story-line-strong));\r\n  box-shadow: 0 18px 36px -14px rgba(15, 23, 42, 0.22);\r\n}\r\n.p12-dex-back {\r\n  position: absolute; inset: 0; transform: rotateY(180deg);\r\n  display: flex; flex-direction: column; justify-content: space-between; padding: clamp(18px, 4cqi, 26px);\r\n}\r\n\r\n.p12-dex-card[data-stage=\"stage1\"] { --evo-border: #38BDF8; --evo-tint: rgba(56, 189, 248, 0.14); --evo-tag-bg: #0284C7; --evo-tag-ink: #FFFFFF; }\r\n.p12-dex-card[data-stage=\"stage2\"] { --evo-border: #10B981; --evo-tint: rgba(16, 185, 129, 0.15); --evo-tag-bg: #0D9488; --evo-tag-ink: #FFFFFF; }\r\n.p12-dex-card[data-stage=\"stage3\"] { --evo-border: #2563EB; --evo-tint: rgba(37, 99, 235, 0.16); --evo-tag-bg: #1D4ED8; --evo-tag-ink: #FFFFFF; }\r\n.p12-dex-card[data-stage=\"stage3\"] .p12-dex-face { box-shadow: 0 18px 38px -12px rgba(37, 99, 235, 0.30); }\r\n.p12-dex-card[data-stage=\"stage4\"] { --evo-border: #7C3AED; --evo-tint: rgba(124, 58, 237, 0.18); --evo-tag-bg: #6D28D9; --evo-tag-ink: #FFFFFF; }\r\n.p12-dex-card[data-stage=\"stage4\"] .p12-dex-face {\r\n  background: linear-gradient(150deg, var(--story-card) 0%, color-mix(in srgb, #7C3AED 12%, var(--story-card)) 100%);\r\n  box-shadow: 0 20px 42px -12px rgba(109, 40, 217, 0.34);\r\n}\r\n.p12-dex-card[data-stage=\"stage5\"] { --evo-border: #D98A15; --evo-tint: rgba(244, 190, 74, 0.22); --evo-tag-bg: #F4BE4A; --evo-tag-ink: #1C1303; }\r\n.p12-dex-card[data-stage=\"stage5\"] .p12-dex-face {\r\n  background: linear-gradient(148deg, var(--story-card) 0%, color-mix(in srgb, #F4BE4A 18%, var(--story-card)) 100%);\r\n  box-shadow: 0 22px 48px -10px rgba(217, 138, 21, 0.38);\r\n}\r\n\r\n.p12-dex-foil {\r\n  position: absolute; inset: 0; border-radius: 16px; pointer-events: none; opacity: 0;\r\n  background: radial-gradient(circle 220px at var(--mx, 50%) var(--my, 35%), rgba(255, 255, 255, 0.34), color-mix(in srgb, var(--evo-border, #38BDF8) 26%, transparent) 44%, transparent 72%);\r\n  transition: opacity 220ms var(--ease-out);\r\n}\r\n.p12-dex-card[data-stage=\"stage3\"] .p12-dex-foil { opacity: 0.45; }\r\n.p12-dex-card[data-stage=\"stage4\"] .p12-dex-foil,\r\n.p12-dex-card[data-stage=\"stage5\"] .p12-dex-foil { opacity: 0.85; }\r\n\r\n.p12-dex-window {\r\n  position: relative; height: clamp(160px, 32cqi, 206px); margin-bottom: 14px; border-radius: 13px;\r\n  background: radial-gradient(circle at 50% 60%, var(--evo-tint, rgba(56, 189, 248, 0.16)) 0%, var(--story-card-2) 80%);\r\n  border: 1px solid var(--story-line); display: flex; align-items: flex-end; justify-content: center; overflow: visible;\r\n}\r\n.p12-dex-rings {\r\n  position: absolute; inset: 0; border-radius: 12px;\r\n  background-image: radial-gradient(circle at 50% 54%, transparent 38%, var(--story-line) 38.5%, transparent 39.2%), radial-gradient(circle at 50% 54%, transparent 62%, var(--story-line) 62.5%, transparent 63.2%);\r\n  opacity: 0.6; pointer-events: none;\r\n}\r\n.p12-dex-sprite {\r\n  position: relative; z-index: 2; height: clamp(172px, 34cqi, 224px); width: auto; max-width: 86%;\r\n  object-fit: contain; margin-top: -36px; margin-bottom: 6px;\r\n  filter: drop-shadow(0 12px 18px rgba(15, 23, 42, 0.25)); transition: transform 260ms var(--ease-out);\r\n}\r\n.p12-dex-placeholder {\r\n  position: relative; z-index: 2; align-self: center; display: grid; justify-items: center; gap: 6px;\r\n  padding: 14px 20px; border-radius: 14px; border: 1.5px dashed var(--evo-border, #38BDF8);\r\n  background: color-mix(in srgb, var(--evo-tint, rgba(56,189,248,.14)) 55%, transparent);\r\n  color: var(--story-ink);\r\n}\r\n.p12-dex-placeholder strong { font-size: 26px; letter-spacing: .08em; }\r\n.p12-dex-placeholder span { font-size: 11.5px; color: var(--story-ink-2); }\r\n.p12-dex-card:hover .p12-dex-sprite { transform: translateY(-4px) scale(1.03); }\r\n\r\n.p12-dex-stage-badge {\r\n  position: absolute; left: 10px; top: 10px; z-index: 3; padding: 3px 11px; border-radius: 6px;\r\n  font-size: 12px; font-weight: 800; background: var(--evo-tag-bg); color: var(--evo-tag-ink);\r\n  clip-path: polygon(5px 0, 100% 0, 100% calc(100% - 5px), calc(100% - 5px) 100%, 0 100%, 0 5px);\r\n}\r\n.p12-dex-no { position: absolute; right: 12px; top: 12px; z-index: 3; font-size: 11.5px; font-weight: 800; letter-spacing: 0.05em; color: var(--story-ink-2); }\r\n.p12-dex-title-row { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }\r\n.p12-dex-name { margin: 0; font-size: clamp(21px, 4cqi, 26px); font-weight: 800; color: var(--story-ink); }\r\n.p12-dex-stars { font-size: 12.5px; font-weight: 800; color: var(--evo-border); }\r\n.p12-dex-attrs { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }\r\n.p12-dex-note { margin: 10px 0 0; font-size: 13.5px; line-height: 1.6; color: var(--story-ink-2); }\r\n.p12-dex-foot {\r\n  margin-top: 13px; padding-top: 9px; border-top: 1px dashed var(--story-line-strong);\r\n  display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; color: var(--story-ink-3);\r\n}\r\n.dex-back-head { display: flex; align-items: center; justify-content: space-between; padding-bottom: 10px; border-bottom: 1px solid var(--story-line); }\r\n.dex-back-grid { display: grid; gap: 12px; margin: 14px 0; max-height: 220px; overflow-y: auto; padding-right: 4px; scrollbar-width: thin; }\r\n.p12-dex-multi {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));\r\n  gap: clamp(12px, 2.2cqi, 18px);\r\n  align-items: start;\r\n}\r\n.p12-cards-multi {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 560px), 1fr));\r\n  gap: clamp(12px, 2.2cqi, 18px);\r\n  align-items: start;\r\n}\r\n.p12-dex-multi .p12-dex-wrap, .p12-cards-multi > * { min-width: 0; max-width: 100%; }\r\n.wt-fold-more summary {\r\n  list-style: none;\r\n  cursor: pointer;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  padding: 5px 12px;\r\n  border-radius: 99px;\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n  background: var(--story-card-2);\r\n  border: 1px solid var(--story-line-strong);\r\n  color: var(--story-ink);\r\n}\r\n.wt-fold-more summary::-webkit-details-marker { display: none; }\r\n.wt-fold-more.is-dark summary {\r\n  background: rgba(167, 139, 250, 0.16);\r\n  border-color: rgba(167, 139, 250, 0.45);\r\n  color: #E9D5FF;\r\n}\r\n.wt-digest-chat-btn {\r\n  padding: 3px 10px;\r\n  border-radius: 99px;\r\n  border: 1px solid var(--story-accent);\r\n  background: var(--story-accent-soft);\r\n  color: var(--story-accent-ink);\r\n  font-size: 11.5px;\r\n  font-weight: 700;\r\n  cursor: pointer;\r\n}\r\n.dex-spec span { display: block; font-size: 11.5px; font-weight: 700; color: var(--story-ink-3); }\r\n.dex-spec strong { display: block; margin-top: 2px; font-size: 14px; font-weight: 600; color: var(--story-ink); }\r\n.p12-flip-btn {\r\n  display: inline-flex; align-items: center; gap: 6px; padding: 7px 16px; border-radius: 99px;\r\n  border: 1px solid var(--story-line-strong); background: var(--story-card); color: var(--story-ink);\r\n  font-size: 12.5px; font-weight: 700; cursor: pointer;\r\n}\r\n.p12-flip-btn:hover { border-color: var(--story-accent); color: var(--story-accent-ink); }\r\n\r\n\r\n/* =========================================================================\r\n   029-B · 协会悬赏票据（冷蓝陶瓷主券 × 藏青鎏金副券 · 真实撕票偏落动效）\r\n   ========================================================================= */\r\n.p12-ticket {\r\n  position: relative;\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr) 208px;\r\n  border-radius: 14px;\r\n  overflow: visible;\r\n}\r\n.ticket-main {\r\n  position: relative;\r\n  padding: clamp(16px, 3cqi, 24px);\r\n  background: var(--story-card);\r\n  border: 1px solid var(--story-line-strong);\r\n  border-right: 0;\r\n  border-radius: 14px 0 0 14px;\r\n  box-shadow: 0 10px 24px -12px rgba(15, 25, 50, 0.22);\r\n  display: grid;\r\n  gap: 9px;\r\n  align-content: start;\r\n}\r\n.ticket-code-row { display: flex; flex-wrap: wrap; gap: 6px 10px; padding-right: 76px; font-size: 11.5px; font-weight: 700; color: var(--story-ink-3); }\r\n.ticket-title { margin: 0; padding-right: 64px; font-size: clamp(17px, 2.6cqi, 21px); font-weight: 800; line-height: 1.32; color: var(--story-ink); }\r\n.ticket-facts { display: flex; flex-wrap: wrap; gap: 8px 16px; padding-right: 114px; margin-top: 2px; font-size: 12.5px; color: var(--story-ink-2); }\r\n.ticket-fact { display: inline-flex; align-items: center; gap: 5px; }\r\n\r\n.risk-rubber {\r\n  position: absolute; right: 16px; top: 15px; padding: 3px 9px; border: 2px solid var(--tone); border-radius: 5px;\r\n  font-size: 12px; font-weight: 800; color: var(--tone); transform: rotate(-7deg);\r\n  background: color-mix(in srgb, var(--tone) 9%, transparent);\r\n}\r\n\r\n.ticket-stub {\r\n  position: relative;\r\n  padding: clamp(16px, 2.8cqi, 22px);\r\n  background: var(--story-navy);\r\n  color: var(--story-navy-ink);\r\n  border: 1px solid var(--story-line-strong);\r\n  border-left: 1.5px dashed rgba(148, 179, 224, 0.45);\r\n  border-radius: 0 14px 14px 0;\r\n  box-shadow: 0 10px 24px -12px rgba(15, 25, 50, 0.26);\r\n  display: flex;\r\n  flex-direction: column;\r\n  justify-content: space-between;\r\n  align-items: flex-end;\r\n  gap: 14px;\r\n  text-align: right;\r\n  transition: transform 380ms var(--ease-snap), opacity 320ms var(--ease-out), filter 320ms var(--ease-out);\r\n  transform-origin: top left;\r\n}\r\n/* 撕票动画：点击接取后右侧副券沿着虚线咔嚓撕开偏落，同时预留安全底距防遮挡 */\r\n.p12-ticket.is-torn { margin-bottom: 24px; }\r\n.p12-ticket.is-torn .ticket-stub {\r\n  transform: translate(18px, 12px) rotate(6deg);\r\n  opacity: 0.42;\r\n  filter: grayscale(0.45);\r\n}\r\n.ticket-stub::before, .ticket-stub::after {\r\n  content: ''; position: absolute; left: -9px; width: 16px; height: 16px; border-radius: 50%;\r\n  background: var(--story-bite); border: 1px solid var(--story-line-strong);\r\n}\r\n.ticket-stub::before { top: -9px; }\r\n.ticket-stub::after { bottom: -9px; }\r\n\r\n.stub-label { font-size: 11.5px; font-weight: 600; color: #9FB2D2; }\r\n.stub-bounty { font-size: clamp(26px, 4cqi, 33px); font-weight: 800; line-height: 1.05; color: #F4BE4A; }\r\n.stub-btn {\r\n  display: inline-flex; align-items: center; gap: 6px; padding: 8px 15px; border-radius: 8px; border: 0;\r\n  background: var(--story-accent); color: #FFFFFF; font-size: 12.5px; font-weight: 800; cursor: pointer;\r\n}\r\n[data-theme=\"night\"] .stub-btn { color: #071320; }\r\n\r\n.ticket-seal-overlay {\r\n  position: absolute; right: 16px; bottom: 13px; padding: 3px 11px; border: 2px solid var(--story-ok);\r\n  border-radius: 5px; color: var(--story-ok); font-size: 12.5px; font-weight: 800; transform: rotate(-8deg);\r\n  background: color-mix(in srgb, var(--story-card) 92%, transparent); pointer-events: none;\r\n  animation: stamp-drop 220ms var(--ease-out);\r\n}\r\n@keyframes stamp-drop { from { transform: rotate(-8deg) scale(1.24); opacity: 0; } to { transform: rotate(-8deg) scale(1); opacity: 1; } }\r\n\r\n.p12-reset-wrap {\r\n  text-align: right;\r\n  margin-top: 8px;\r\n  position: relative;\r\n  z-index: 2;\r\n}\r\n.p12-reset-tear {\r\n  padding: 4px 10px;\r\n  border-radius: 6px;\r\n  border: 1px solid var(--story-line-strong);\r\n  background: var(--story-card);\r\n  color: var(--story-ink-2);\r\n  font-size: 11.5px;\r\n  font-weight: 600;\r\n  cursor: pointer;\r\n}\r\n\r\n\r\n/* =========================================================================\r\n   028 · 行动选项（冰蓝×深藏青撞色 · 纯彩色序号 · 纯净行动文字多点换行）\r\n   ========================================================================= */\r\n.p12-opt-box { display: grid; gap: 9px; }\r\n.opt-hd { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 6px 12px; }\r\n.opt-hd strong { font-size: 13px; font-weight: 800; letter-spacing: 0.03em; color: var(--story-ink); }\r\n.opt-hd span { font-size: 11.5px; color: var(--story-ink-2); }\r\n\r\n.p12-opt {\r\n  width: 100%; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 12px;\r\n  padding: 12px 15px 12px 16px; border-radius: 10px; background: var(--story-card); border: 1px solid var(--story-line-strong);\r\n  box-shadow: inset 3.5px 0 0 var(--tone);\r\n  text-align: left; cursor: pointer;\r\n  transition: transform 180ms var(--ease-out), background-color 180ms ease, border-color 180ms ease, box-shadow 180ms ease;\r\n}\r\n.p12-opt:active { transform: scale(0.992); }\r\n@media (hover: hover) and (pointer: fine) {\r\n  .p12-opt:hover { background: var(--story-navy); border-color: var(--story-navy); color: var(--story-navy-ink); transform: translateX(4px); }\r\n  .p12-opt:hover .opt-text { color: var(--story-navy-ink); }\r\n}\r\n.opt-num {\r\n  width: 34px; height: 26px; display: inline-grid; place-items: center; flex-shrink: 0;\r\n  border-radius: 7px; font-size: 12px; font-weight: 800; letter-spacing: 0.04em;\r\n  color: #FFFFFF; background: var(--tone);\r\n  box-shadow: 0 2px 6px color-mix(in srgb, var(--tone) 32%, transparent);\r\n}\r\n.opt-text { font-size: clamp(13.5px, 1.7cqi, 14.5px); font-weight: 600; line-height: 1.5; color: var(--story-ink); }\r\n\r\n\r\n/* =========================================================================\r\n   029-C · 进化共鸣 / 星轨缔约仪式\r\n   ========================================================================= */\r\n.p12-ceremony { display: grid; justify-items: center; }\r\n.evo-card, .bond-card {\r\n  position: relative;\r\n  width: 100%; max-width: min(440px, 100%); border-radius: 18px; padding: clamp(20px, 4cqi, 28px);\r\n  background: var(--story-card); border: 1.5px solid var(--story-line-strong);\r\n  box-shadow: 0 16px 36px -14px rgba(15, 23, 42, 0.24);\r\n  display: grid; justify-items: center; text-align: center; gap: 14px; overflow: hidden;\r\n}\r\n.evo-card {\r\n  max-width: min(580px, 100%);\r\n  border-color: color-mix(in srgb, var(--story-gold) 70%, transparent);\r\n  background: linear-gradient(155deg, var(--story-card) 0%, color-mix(in srgb, var(--story-gold) 14%, var(--story-card)) 100%);\r\n}\r\n.box-tag { position: relative; z-index: 4; padding: 4px 12px; border-radius: 99px; background: var(--story-navy); color: var(--story-navy-ink); font-size: 12px; font-weight: 800; }\r\n\r\n.p12-starburst { position: absolute; width: clamp(164px, 32cqi, 204px); height: clamp(164px, 32cqi, 204px); color: var(--story-accent); animation: slow-spin 18s linear infinite; }\r\n.evo-card .p12-starburst { color: var(--story-gold); }\r\n@keyframes slow-spin { to { transform: rotate(360deg); } }\r\n\r\n.ceremony-sprite {\r\n  position: relative; z-index: 2; max-height: clamp(148px, 30cqi, 194px); width: auto; max-width: 82%; object-fit: contain;\r\n  filter: drop-shadow(0 12px 18px rgba(15, 23, 42, 0.25)); animation: pop-in 300ms var(--ease-out);\r\n}\r\n@keyframes pop-in { from { transform: scale(0.92); opacity: 0; } to { transform: scale(1); opacity: 1; } }\r\n\r\n.ceremony-btn {\r\n  position: relative; z-index: 4;\r\n  display: inline-flex; align-items: center; gap: 7px; padding: 8px 18px; border-radius: 99px; border: 0;\r\n  background: var(--story-navy); color: var(--story-navy-ink); font-size: 13px; font-weight: 700; cursor: pointer;\r\n  transition: background-color 180ms ease, color 180ms ease, transform 140ms var(--ease-out);\r\n}\r\n.ceremony-btn:disabled { opacity: 0.72; cursor: wait; }\r\n@media (hover: hover) and (pointer: fine) {\r\n  .ceremony-btn:not(:disabled):hover { background: var(--story-accent); color: #fff; transform: translateY(-1px); }\r\n}\r\n.ceremony-chip {\r\n  display: inline-flex; align-items: center; gap: 5px;\r\n  padding: 4px 12px; border-radius: 99px; background: var(--story-card-2); border: 1px solid var(--story-line);\r\n  font-size: 12px; font-weight: 700; color: var(--story-ink-2);\r\n}\r\n\r\n.evo-duel { width: 100%; display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; gap: 12px; }\r\n.evo-node { display: grid; justify-items: center; gap: 6px; }\r\n.evo-from { height: 84px; width: auto; object-fit: contain; opacity: 0.7; filter: grayscale(0.35); }\r\n.evo-to-wrap { position: relative; display: grid; place-items: center; }\r\n.evo-to { position: relative; z-index: 2; height: clamp(130px, 26cqi, 178px); width: auto; object-fit: contain; }\r\n.evo-arrow { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; background: var(--story-navy); color: #F4BE4A; }\r\n\r\n/* 契约成立 · 星轨缔约公证卡 */\r\n.bond-card {\r\n  gap: 12px;\r\n  border-color: color-mix(in srgb, var(--story-accent) 44%, var(--story-gold) 28%);\r\n  background:\r\n    radial-gradient(circle at 18% 12%, color-mix(in srgb, var(--story-accent) 13%, transparent), transparent 46%),\r\n    radial-gradient(circle at 84% 88%, color-mix(in srgb, var(--story-gold) 15%, transparent), transparent 48%),\r\n    var(--story-card);\r\n}\r\n.bond-corner {\r\n  position: absolute; width: 14px; height: 14px; pointer-events: none;\r\n  border-color: color-mix(in srgb, var(--story-gold) 68%, var(--story-accent)); border-style: solid; border-width: 0;\r\n}\r\n.bc-tl { top: 10px; left: 10px; border-top-width: 1.5px; border-left-width: 1.5px; border-radius: 4px 0 0 0; }\r\n.bc-tr { top: 10px; right: 10px; border-top-width: 1.5px; border-right-width: 1.5px; border-radius: 0 4px 0 0; }\r\n.bc-bl { bottom: 10px; left: 10px; border-bottom-width: 1.5px; border-left-width: 1.5px; border-radius: 0 0 0 4px; }\r\n.bc-br { bottom: 10px; right: 10px; border-bottom-width: 1.5px; border-right-width: 1.5px; border-radius: 0 0 4px 0; }\r\n\r\n.bond-eyebrow {\r\n  width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 8px;\r\n  padding-bottom: 8px; border-bottom: 1px dashed var(--story-line);\r\n  font: 800 11px/1.2 var(--font-num); letter-spacing: 0.1em; color: var(--story-ink-3);\r\n}\r\n.bond-stamp {\r\n  display: inline-flex; align-items: center; gap: 6px; padding: 5px 15px;\r\n  border: 1.5px solid var(--story-accent); border-radius: 99px;\r\n  box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--story-accent) 14%, transparent), 0 4px 12px -6px color-mix(in srgb, var(--story-accent) 45%, transparent);\r\n  background: color-mix(in srgb, var(--story-accent-soft) 72%, var(--story-card));\r\n  font-size: 13px; font-weight: 800; letter-spacing: 0.12em; color: var(--story-accent-ink);\r\n  animation: bond-stamp-in 420ms var(--ease-out) both;\r\n}\r\n@keyframes bond-stamp-in {\r\n  0% { transform: scale(1.22); opacity: 0; }\r\n  100% { transform: scale(1); opacity: 1; }\r\n}\r\n\r\n.p12-bond-visual { position: relative; width: 100%; height: 192px; display: grid; place-items: center; }\r\n.bond-aura {\r\n  position: absolute; width: 152px; height: 152px; border-radius: 50%; pointer-events: none;\r\n  background: radial-gradient(circle, color-mix(in srgb, var(--story-accent) 28%, transparent) 0%, color-mix(in srgb, var(--story-gold) 18%, transparent) 48%, transparent 72%);\r\n}\r\n.p12-bond-svg { position: absolute; width: 184px; height: 184px; color: var(--story-accent); pointer-events: none; }\r\n.bond-orbit-outer { transform-origin: 92px 92px; animation: slow-spin 28s linear infinite; }\r\n.bond-orbit-inner { transform-origin: 92px 92px; animation: slow-spin 20s linear infinite reverse; }\r\n.bond-sprite { animation: bond-float 4.2s ease-in-out infinite; }\r\n@keyframes bond-float {\r\n  0%, 100% { transform: translateY(0); }\r\n  50% { transform: translateY(-4px); }\r\n}\r\n\r\n.bond-sparks { position: absolute; inset: 0; pointer-events: none; }\r\n.bond-sparks i {\r\n  position: absolute; width: 8px; height: 8px; background: var(--story-gold-bright);\r\n  clip-path: polygon(50% 0, 100% 50%, 50% 100%, 0 50%);\r\n  animation: bond-twinkle 2.4s ease-in-out var(--d, 0s) infinite;\r\n}\r\n.bond-sparks i:nth-child(1) { top: 18px; left: 22%; --d: 0s; }\r\n.bond-sparks i:nth-child(2) { top: 26px; right: 20%; --d: 0.6s; background: var(--story-accent); }\r\n.bond-sparks i:nth-child(3) { bottom: 24px; left: 20%; --d: 1.1s; background: var(--story-accent); }\r\n.bond-sparks i:nth-child(4) { bottom: 20px; right: 24%; --d: 1.7s; }\r\n@keyframes bond-twinkle {\r\n  0%, 100% { opacity: 0.25; transform: scale(0.75); }\r\n  50% { opacity: 0.95; transform: scale(1.18); }\r\n}\r\n\r\n.bond-name-block { width: 100%; display: grid; gap: 3px; }\r\n.bond-name-row { width: 100%; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 12px; }\r\n.bond-name-row strong { font-size: 23px; font-weight: 800; color: var(--story-ink); letter-spacing: 0.04em; }\r\n.bond-line { height: 1px; background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--story-gold) 65%, var(--story-accent)), transparent); }\r\n.bond-stage-sub { font-size: 12px; font-weight: 600; color: var(--story-ink-2); }\r\n\r\n.bond-meter-wrap {\r\n  width: min(300px, 100%); display: grid; gap: 6px; padding: 9px 13px; border-radius: 10px;\r\n  background: var(--story-card-2); border: 1px solid var(--story-line);\r\n}\r\n.bond-meter-hd { display: flex; justify-content: space-between; align-items: baseline; font-size: 12px; color: var(--story-ink-2); }\r\n.bond-meter-hd strong { font-size: 14px; font-weight: 800; color: var(--story-accent-ink); }\r\n.bond-meter { height: 7px; border-radius: 99px; background: rgba(148, 179, 224, 0.22); overflow: hidden; }\r\n.bond-meter-fill {\r\n  height: 100%; width: var(--pct, 82%); border-radius: 99px; transform-origin: left center;\r\n  background: linear-gradient(90deg, var(--story-accent), var(--story-gold-bright));\r\n  animation: meter-fill 680ms var(--ease-out) both;\r\n}\r\n@keyframes meter-fill { from { transform: scaleX(0.15); } to { transform: scaleX(1); } }\r\n.bond-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }\r\n\r\n@media (prefers-reduced-motion: reduce) {\r\n  .p12-starburst, .bond-orbit-outer, .bond-orbit-inner, .bond-sprite, .bond-sparks i { animation: none !important; }\r\n  .bond-stamp, .bond-meter-fill {\r\n    animation-name: pop-in !important;\r\n    animation-duration: 200ms !important;\r\n  }\r\n}\r\n\r\n\r\n/* =========================================================================\r\n   022 · 国际快讯早报（现实新闻客户端早报样式 · 4 分类 · 可折叠配图）\r\n   ========================================================================= */\r\n.wt-news-brief {\r\n  border-radius: 10px;\r\n  background: var(--story-card);\r\n  border: 1px solid var(--story-line-strong);\r\n  box-shadow: 0 10px 28px -14px rgba(16, 33, 61, 0.18), 0 2px 6px rgba(16, 33, 61, 0.05);\r\n  overflow: hidden;\r\n  font-variant-numeric: tabular-nums;\r\n}\r\n.news-hd {\r\n  position: relative;\r\n  list-style: none;\r\n  cursor: pointer;\r\n  display: flex;\r\n  align-items: flex-end;\r\n  justify-content: space-between;\r\n  flex-wrap: wrap;\r\n  gap: 8px 12px;\r\n  padding: 15px 18px 12px;\r\n  background: var(--story-card);\r\n  border-bottom: 2px solid color-mix(in srgb, var(--story-navy) 82%, var(--story-ink));\r\n}\r\n.news-hd::after {\r\n  content: \"\";\r\n  position: absolute;\r\n  left: 18px;\r\n  right: 18px;\r\n  bottom: 3px;\r\n  height: 1px;\r\n  background: var(--story-gold, #b0832a);\r\n  opacity: 0.72;\r\n}\r\n[data-theme=\"night\"] .news-hd {\r\n  border-bottom-color: rgba(156, 197, 242, 0.65);\r\n}\r\n.news-hd::-webkit-details-marker { display: none; }\r\n.news-brand {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 9px;\r\n  color: var(--story-ink);\r\n}\r\n.news-emblem {\r\n  display: inline-grid;\r\n  place-items: center;\r\n  width: 28px;\r\n  height: 28px;\r\n  border-radius: 7px;\r\n  background: color-mix(in srgb, var(--story-navy) 10%, var(--story-card-2));\r\n  border: 1px solid color-mix(in srgb, var(--story-gold, #b0832a) 42%, var(--story-line-strong));\r\n  color: var(--story-navy);\r\n  flex: none;\r\n}\r\n.news-emblem svg { width: 16px; height: 16px; display: block; }\r\n[data-theme=\"night\"] .news-emblem {\r\n  background: rgba(156, 197, 242, 0.12);\r\n  border-color: rgba(224, 185, 101, 0.44);\r\n  color: #e0b965;\r\n}\r\n.news-brand-title,\r\n.news-brand > span:first-child {\r\n  font-family: \"Source Han Serif SC\", \"Noto Serif SC\", \"Songti SC\", \"STSong\", Georgia, serif;\r\n  font-size: clamp(18px, 2.8cqi, 22px);\r\n  font-weight: 800;\r\n  letter-spacing: 0.06em;\r\n  line-height: 1.15;\r\n  color: var(--story-ink);\r\n}\r\n.news-brand em {\r\n  font-style: normal;\r\n  padding: 2px 8px;\r\n  border-radius: 4px;\r\n  background: color-mix(in srgb, var(--story-gold, #b0832a) 10%, transparent);\r\n  border: 1px solid color-mix(in srgb, var(--story-gold, #b0832a) 64%, transparent);\r\n  color: var(--story-gold, #9c6f16);\r\n  font-size: 11px;\r\n  font-weight: 700;\r\n  letter-spacing: 0.08em;\r\n}\r\n[data-theme=\"night\"] .news-brand em {\r\n  color: #e0b965;\r\n  background: rgba(224, 185, 101, 0.12);\r\n  border-color: rgba(224, 185, 101, 0.56);\r\n}\r\n.news-hd-right {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n  color: var(--story-ink-2);\r\n}\r\n.news-fold-ind { display: inline-grid; place-items: center; transition: transform 180ms var(--ease-out); color: var(--story-ink-3); }\r\n.wt-news-brief:not([open]) .news-hd { border-bottom-color: transparent; }\r\n.wt-news-brief:not([open]) .news-hd::after { display: none; }\r\n.wt-news-brief:not([open]) .news-fold-ind { transform: rotate(-90deg); }\r\n\r\n.news-body,\r\n.news-body.is-text-only {\r\n  padding: 0;\r\n  display: block;\r\n}\r\n.news-body:not(:has(.news-sheet)) {\r\n  padding: 14px 18px 16px;\r\n}\r\n.news-sheet {\r\n  display: grid;\r\n  gap: 0;\r\n  min-width: 0;\r\n}\r\n.news-dateline {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 6px 12px;\r\n  padding: 8px 20px;\r\n  font-size: 11.5px;\r\n  color: var(--story-ink-3);\r\n  background: color-mix(in srgb, var(--story-card-2) 72%, var(--story-card));\r\n  border-bottom: 1px solid var(--story-line);\r\n}\r\n.news-dateline-lead { display: inline-flex; align-items: center; gap: 7px; min-width: 0; }\r\n.news-dateline-mark {\r\n  width: 6px; height: 6px; border-radius: 1.5px; transform: rotate(45deg);\r\n  background: var(--story-gold, #b0832a); flex: none;\r\n}\r\n.news-dateline strong { color: var(--story-ink-2); font-weight: 700; }\r\n.news-dateline-cnt {\r\n  padding: 1.5px 8px;\r\n  border-radius: 99px;\r\n  background: color-mix(in srgb, var(--story-navy) 8%, var(--story-card));\r\n  border: 1px solid var(--story-line);\r\n  font-size: 11px;\r\n  font-weight: 700;\r\n  color: var(--story-ink-2);\r\n}\r\n.news-lead {\r\n  margin: 16px 20px 0;\r\n  padding: 15px 18px;\r\n  border-radius: 10px;\r\n  border: 1px solid color-mix(in srgb, var(--story-gold, #b0832a) 34%, var(--story-line-strong));\r\n  background: linear-gradient(180deg, color-mix(in srgb, var(--story-gold, #b0832a) 6%, var(--story-card-2)), var(--story-card));\r\n  box-shadow: inset 0 2px 0 color-mix(in srgb, var(--story-gold, #b0832a) 58%, transparent);\r\n  display: grid;\r\n  gap: 8px;\r\n}\r\n[data-theme=\"night\"] .news-lead {\r\n  border-color: rgba(224, 185, 101, 0.34);\r\n  background: linear-gradient(180deg, rgba(224, 185, 101, 0.08), rgba(20, 34, 58, 0.65));\r\n  box-shadow: inset 0 2px 0 rgba(224, 185, 101, 0.56);\r\n}\r\n.news-lead-meta {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  flex-wrap: wrap;\r\n  font-size: 11.5px;\r\n  color: var(--story-ink-3);\r\n}\r\n.news-lead-sep { opacity: 0.45; }\r\n.news-lead-headline {\r\n  margin: 0;\r\n  font-family: \"Source Han Serif SC\", \"Noto Serif SC\", \"Songti SC\", \"STSong\", Georgia, serif;\r\n  font-size: clamp(16px, 2.25cqi, 19px);\r\n  font-weight: 800;\r\n  line-height: 1.42;\r\n  color: var(--story-ink);\r\n  text-wrap: balance;\r\n}\r\n.news-lead-copy {\r\n  margin: 0;\r\n  font-size: 13.5px;\r\n  line-height: 1.72;\r\n  color: var(--story-ink-2);\r\n}\r\n.news-grid {\r\n  margin: 14px 20px 0;\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 11px 14px;\r\n  padding-top: 14px;\r\n  border-top: 1px dashed color-mix(in srgb, var(--story-line-strong) 82%, transparent);\r\n}\r\n.news-item {\r\n  padding: 11px 13px;\r\n  border-radius: 8px;\r\n  border: 1px solid var(--story-line);\r\n  background: color-mix(in srgb, var(--story-card-2) 52%, var(--story-card));\r\n  display: grid;\r\n  gap: 6px;\r\n  align-content: start;\r\n  min-width: 0;\r\n}\r\n[data-theme=\"night\"] .news-item {\r\n  background: rgba(22, 37, 62, 0.55);\r\n  border-color: rgba(148, 184, 224, 0.16);\r\n}\r\n.news-item-head {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 7px;\r\n  flex-wrap: wrap;\r\n  padding-bottom: 5px;\r\n  border-bottom: 1px solid color-mix(in srgb, var(--story-line) 75%, transparent);\r\n}\r\n.news-item-title {\r\n  margin: 0;\r\n  font-size: 13.5px;\r\n  font-weight: 800;\r\n  line-height: 1.42;\r\n  color: var(--story-ink);\r\n}\r\n.news-cat {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 2px 8px;\r\n  border-radius: 5px;\r\n  font-size: 11px;\r\n  font-weight: 800;\r\n  line-height: 1.35;\r\n  white-space: nowrap;\r\n  letter-spacing: 0.04em;\r\n}\r\n.news-cat-dot {\r\n  width: 5px;\r\n  height: 5px;\r\n  border-radius: 99px;\r\n  background: currentColor;\r\n  flex: none;\r\n}\r\n.news-cat.tone-lead  { background: rgba(176, 131, 42, 0.14); color: #9c6f16; }\r\n.news-cat.tone-match,\r\n.news-cat.tone-sky   { background: rgba(24, 78, 141, 0.11);  color: #184e8d; }\r\n.news-cat.tone-city,\r\n.news-cat.tone-ok    { background: rgba(30, 96, 73, 0.11);   color: #1e6049; }\r\n.news-cat.tone-eco,\r\n.news-cat.tone-gold  { background: rgba(168, 114, 24, 0.13); color: #8c5910; }\r\n.news-cat.tone-rumor,\r\n.news-cat.tone-odd   { background: rgba(107, 53, 124, 0.11); color: #6b357c; }\r\n.news-cat.tone-alert { background: rgba(156, 43, 43, 0.11);  color: #9c2b2b; }\r\n[data-theme=\"night\"] .news-cat.tone-lead  { background: rgba(224, 185, 101, 0.18); color: #f0cc7c; }\r\n[data-theme=\"night\"] .news-cat.tone-match,\r\n[data-theme=\"night\"] .news-cat.tone-sky   { background: rgba(102, 182, 255, 0.16); color: #8fd0ff; }\r\n[data-theme=\"night\"] .news-cat.tone-city,\r\n[data-theme=\"night\"] .news-cat.tone-ok    { background: rgba(88, 204, 158, 0.16);  color: #7ce2b8; }\r\n[data-theme=\"night\"] .news-cat.tone-eco,\r\n[data-theme=\"night\"] .news-cat.tone-gold  { background: rgba(224, 185, 101, 0.16); color: #f1cc7e; }\r\n[data-theme=\"night\"] .news-cat.tone-rumor,\r\n[data-theme=\"night\"] .news-cat.tone-odd   { background: rgba(196, 134, 238, 0.16); color: #d6a6f5; }\r\n[data-theme=\"night\"] .news-cat.tone-alert { background: rgba(244, 106, 106, 0.18); color: #ff9c9c; }\r\n\r\n.news-txt {\r\n  margin: 0;\r\n  font-size: 13px;\r\n  line-height: 1.64;\r\n  color: var(--story-ink-2);\r\n}\r\n.news-more { margin: 12px 20px 0; }\r\n.news-more .news-grid { margin: 10px 0 0; padding-top: 10px; }\r\n.news-foot {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  margin-top: 14px;\r\n  padding: 10px 20px 13px;\r\n  border-top: 1px solid var(--story-line);\r\n  font-size: 11.5px;\r\n  color: var(--story-ink-3);\r\n}\r\n.news-foot-rule { flex: 1; height: 1px; background: linear-gradient(90deg, var(--story-line-strong), transparent); opacity: 0.7; }\r\n.news-thumb { display: none !important; }\r\n@container (max-width: 560px) {\r\n  .news-hd { padding: 12px 14px 10px; }\r\n  .news-hd::after { left: 14px; right: 14px; }\r\n  .news-dateline { padding: 7px 14px; }\r\n  .news-lead { margin: 12px 14px 0; padding: 12px 14px; }\r\n  .news-grid { margin: 12px 14px 0; grid-template-columns: 1fr; gap: 9px; padding-top: 12px; }\r\n  .news-more { margin: 10px 14px 0; }\r\n  .news-foot { padding: 10px 14px 12px; }\r\n}\r\n@media (max-width: 600px) {\r\n  .news-grid { grid-template-columns: 1fr; gap: 9px; }\r\n}\r\n.news-thumb figcaption {\r\n  padding: 5px 8px;\r\n  font-size: 11px;\r\n  font-weight: 600;\r\n  color: var(--story-ink-3);\r\n  text-align: center;\r\n}\r\n\r\n\r\n/* =========================================================================\r\n   023 · 手机推送通知横幅（私信直接回复 / 来电回拨）\r\n   ========================================================================= */\r\n.wt-notif-stack {\r\n  width: 100%;\r\n  max-width: min(580px, 100%);\r\n  min-width: 0;\r\n  margin-inline: auto;\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr);\r\n  gap: 10px;\r\n}\r\n.wt-phone > .wt-raw, .wt-status, .wt-progress, .wt-roster, .wt-notif-banner {\r\n  min-width: 0;\r\n  max-width: 100%;\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 1fr);\r\n  gap: 9px;\r\n  padding: 12px 15px;\r\n  border-radius: 14px;\r\n  background: color-mix(in srgb, var(--story-card) 94%, #E8F2FF);\r\n  border: 1px solid var(--story-line-strong);\r\n  box-shadow: 0 10px 24px -16px rgba(15, 30, 62, 0.24);\r\n}\r\n[data-theme=\"night\"] .wt-notif-banner {\r\n  background: color-mix(in srgb, var(--story-card) 92%, #182747);\r\n}\r\n.wt-notif-banner.is-call {\r\n  border-left: 3px solid var(--story-ok);\r\n}\r\n.wt-notif-banner.is-pm {\r\n  border-left: 3px solid var(--story-accent);\r\n}\r\n.notif-head {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 6px 10px;\r\n  min-width: 0;\r\n}\r\n.notif-app {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  min-width: 0;\r\n  font-size: 12px;\r\n  color: var(--story-ink-2);\r\n}\r\n.notif-app strong { font-weight: 800; color: var(--story-ink); }\r\n.notif-app-ico {\r\n  width: 20px;\r\n  height: 20px;\r\n  border-radius: 6px;\r\n  display: inline-grid;\r\n  place-items: center;\r\n  background: var(--story-accent-soft);\r\n  color: var(--story-accent-ink);\r\n}\r\n.notif-app-ico.is-call {\r\n  background: color-mix(in srgb, var(--story-ok) 16%, transparent);\r\n  color: var(--story-ok);\r\n}\r\n.notif-time {\r\n  font-size: 11.5px;\r\n  font-weight: 600;\r\n  color: var(--story-ink-3);\r\n  white-space: nowrap;\r\n}\r\n.notif-body {\r\n  display: flex;\r\n  align-items: flex-start;\r\n  gap: 10px;\r\n  min-width: 0;\r\n}\r\n.notif-av {\r\n  width: 38px;\r\n  height: 38px;\r\n  border-radius: 50%;\r\n  object-fit: cover;\r\n  object-position: center 14%;\r\n  flex-shrink: 0;\r\n  border: 1.5px solid var(--story-line-strong);\r\n}\r\n.notif-av-txt {\r\n  display: inline-grid;\r\n  place-items: center;\r\n  background: var(--story-navy);\r\n  color: var(--story-navy-ink);\r\n  font-size: 13px;\r\n  font-weight: 800;\r\n}\r\n.notif-content { flex: 1; min-width: 0; }\r\n.notif-sender {\r\n  font-size: 13.5px;\r\n  font-weight: 800;\r\n  color: var(--story-ink);\r\n  margin-bottom: 2px;\r\n}\r\n.notif-text {\r\n  margin: 0;\r\n  font-size: 13.5px;\r\n  line-height: 1.62;\r\n  color: var(--story-ink-2);\r\n  overflow-wrap: anywhere;\r\n  word-break: break-word;\r\n}\r\n.notif-reply-thread {\r\n  display: grid;\r\n  gap: 6px;\r\n  padding-left: 48px;\r\n  justify-items: end;\r\n}\r\n.notif-sent-reply {\r\n  display: inline-flex;\r\n  align-items: baseline;\r\n  gap: 6px;\r\n  max-width: 100%;\r\n  padding: 6px 11px;\r\n  border-radius: 12px 4px 12px 12px;\r\n  background: color-mix(in srgb, var(--story-accent) 16%, var(--story-card-2));\r\n  border: 1px solid color-mix(in srgb, var(--story-accent) 34%, transparent);\r\n  font-size: 13px;\r\n  line-height: 1.5;\r\n  color: var(--story-ink);\r\n  overflow-wrap: anywhere;\r\n  word-break: break-word;\r\n}\r\n.notif-sent-tag {\r\n  padding: 1px 5px;\r\n  border-radius: 4px;\r\n  background: var(--story-accent);\r\n  color: #FFFFFF;\r\n  font-size: 11px;\r\n  font-weight: 800;\r\n  flex-shrink: 0;\r\n}\r\n.notif-reply-form {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding-left: 48px;\r\n}\r\n.notif-reply-input {\r\n  flex: 1;\r\n  min-width: 0;\r\n  padding: 7px 12px;\r\n  border-radius: 99px;\r\n  border: 1px solid var(--story-line-strong);\r\n  background: var(--story-card-2);\r\n  color: var(--story-ink);\r\n  font: inherit;\r\n  font-size: 13px;\r\n  line-height: 1.4;\r\n}\r\n.notif-reply-input::placeholder { color: var(--story-ink-3); }\r\n.notif-reply-input:focus-visible {\r\n  outline: 2px solid var(--story-accent);\r\n  outline-offset: 1px;\r\n  border-color: var(--story-accent);\r\n}\r\n.notif-send-btn {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 7px 13px;\r\n  border-radius: 99px;\r\n  border: 1px solid var(--story-accent);\r\n  background: var(--story-accent);\r\n  color: #FFFFFF;\r\n  font-size: 12px;\r\n  font-weight: 800;\r\n  white-space: nowrap;\r\n  cursor: pointer;\r\n  flex-shrink: 0;\r\n  transition: filter 160ms ease, transform 160ms var(--ease-out);\r\n}\r\n@media (hover: hover) and (pointer: fine) {\r\n  .notif-send-btn:hover { filter: brightness(1.06); transform: translateY(-1px); }\r\n}\r\n.notif-call-actions {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 8px;\r\n  padding-left: 48px;\r\n}\r\n.notif-call-btn {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  padding: 6px 13px;\r\n  border-radius: 99px;\r\n  border: 1px solid var(--story-line-strong);\r\n  background: var(--story-card-2);\r\n  color: var(--story-ink);\r\n  font-size: 12px;\r\n  font-weight: 700;\r\n  cursor: pointer;\r\n  transition: border-color 160ms ease, background-color 160ms ease;\r\n}\r\n.notif-call-btn.is-ok {\r\n  background: var(--story-ok);\r\n  border-color: var(--story-ok);\r\n  color: #FFFFFF;\r\n}\r\n@media (hover: hover) and (pointer: fine) {\r\n  .notif-call-btn:not(.is-ok):hover { border-color: var(--story-accent); color: var(--story-accent-ink); }\r\n}\r\n\r\n\r\n/* =========================================================================\r\n   029-D · 结单到账横幅 / 渡鸦暗夜黑市\r\n   ========================================================================= */\r\n.wt-receipt-bar {\r\n  display: grid;\r\n  grid-template-columns: auto minmax(0, 1fr) auto;\r\n  align-items: center;\r\n  gap: 12px;\r\n  padding: 11px 15px;\r\n  border-radius: 11px;\r\n  background: color-mix(in srgb, var(--story-ok) 10%, var(--story-card));\r\n  border: 1px solid color-mix(in srgb, var(--story-ok) 34%, transparent);\r\n}\r\n.rec-ico {\r\n  width: 28px; height: 28px; border-radius: 50%; display: inline-grid; place-items: center;\r\n  background: var(--story-ok); color: #FFFFFF; flex-shrink: 0;\r\n}\r\n.rec-title { display: flex; flex-wrap: wrap; align-items: baseline; gap: 7px; font-size: 13.5px; color: var(--story-ink); }\r\n.rec-title span { padding: 1px 6px; border-radius: 4px; background: var(--story-ok); color: #FFFFFF; font-size: 11px; font-weight: 800; }\r\n.rec-note { margin: 2px 0 0; font-size: 12px; line-height: 1.5; color: var(--story-ink-2); }\r\n.rec-amt { font-size: 18px; font-weight: 800; color: var(--story-ok); white-space: nowrap; }\r\n\r\n/* 渡鸦暗夜黑市：故意保持暗墨×紫霓虹氛围，区别于白昼协会卡片 */\r\n.wt-market-card {\r\n  display: grid; gap: 10px; padding: 15px 17px; border-radius: 13px;\r\n  background: linear-gradient(160deg, #111626 0%, #17142B 100%);\r\n  border: 1.5px solid rgba(167, 139, 250, 0.42);\r\n  color: #E2E8F0;\r\n}\r\n.mkt-top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }\r\n.mkt-brand { display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 800; color: #C4B5FD; }\r\n.mkt-risk { padding: 2px 8px; border-radius: 5px; background: rgba(245, 158, 11, 0.16); border: 1px solid rgba(245, 158, 11, 0.45); color: #FCD34D; font-size: 11px; font-weight: 700; }\r\n.mkt-list { display: grid; gap: 8px; }\r\n.mkt-item {\r\n  display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 12px;\r\n  padding: 10px 12px; border-radius: 9px; background: rgba(255, 255, 255, 0.045); border: 1px solid rgba(167, 139, 250, 0.22);\r\n}\r\n.mkt-item-hd { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px; }\r\n.mkt-item-hd strong { font-size: 13.5px; color: #F8FAFC; }\r\n.mkt-price { font-size: 14px; font-weight: 800; color: #FBBF24; }\r\n.mkt-pitch { margin: 3px 0 0; font-size: 12px; color: #94A3B8; line-height: 1.5; }\r\n.mkt-ask-btn {\r\n  padding: 6px 12px; border-radius: 7px; border: 1px solid rgba(167, 139, 250, 0.55);\r\n  background: rgba(124, 58, 237, 0.22); color: #E9D5FF; font-size: 12px; font-weight: 700; cursor: pointer; white-space: nowrap;\r\n  transition: background-color 160ms ease, border-color 160ms ease, color 160ms ease;\r\n}\r\n@media (hover: hover) and (pointer: fine) {\r\n  .mkt-ask-btn:hover { background: rgba(139, 92, 246, 0.42); border-color: #C4B5FD; color: #FFFFFF; }\r\n}\r\n\r\n\r\n/* =========================================================================\r\n   《晓之夜歌》式窄容器自适应重排（<= 560px，手机端零遮挡零溢出）\r\n   ========================================================================= */\r\n@container story (max-width: 560px) {\r\n  .wt-scene-broadcast { grid-template-columns: minmax(0, 1fr); }\r\n  .wt-sb-citywin {\r\n    clip-path: none;\r\n    padding: 9px 14px;\r\n    border-top: 2px solid var(--story-accent);\r\n    align-items: flex-start;\r\n    text-align: left;\r\n  }\r\n  .wt-sb-citywin::before { display: none; }\r\n  .wt-sb-win-meta {\r\n    width: 100%;\r\n    display: flex;\r\n    flex-wrap: wrap;\r\n    align-items: center;\r\n    justify-content: space-between;\r\n    gap: 6px;\r\n  }\r\n  .wt-win-tag { display: none; }\r\n\r\n  .news-body { grid-template-columns: minmax(0, 1fr); }\r\n  .wt-notif-banner { padding: 11px 12px; }\r\n  .notif-reply-thread,\r\n  .notif-reply-form,\r\n  .notif-call-actions { padding-left: 0; }\r\n  .notif-reply-form { gap: 6px; }\r\n  .notif-reply-input { padding: 6px 10px; font-size: 12.5px; }\r\n  .notif-send-btn { padding: 6px 10px; font-size: 12px; }\r\n\r\n  .p12-prose-wrap.has-cutin { grid-template-columns: minmax(0, 1fr); }\r\n  .p12-cutin { display: none; }\r\n\r\n  .evo-card, .bond-card { padding: 16px 13px; }\r\n  .p12-opt { padding: 10px 11px; gap: 9px; }\r\n\r\n  .p12-ticket { grid-template-columns: minmax(0, 1fr); }\r\n  .ticket-main { border-right: 1px solid var(--story-line-strong); border-bottom: 0; border-radius: 14px 14px 0 0; }\r\n  .ticket-facts { padding-right: 0; }\r\n  .ticket-stub {\r\n    border-left: 1px solid var(--story-line-strong);\r\n    border-top: 1.5px dashed rgba(148, 179, 224, 0.45);\r\n    border-radius: 0 0 14px 14px;\r\n    flex-direction: row;\r\n    align-items: center;\r\n    text-align: left;\r\n  }\r\n  .p12-ticket.is-torn { margin-bottom: 30px; }\r\n  .p12-ticket.is-torn .ticket-stub { transform: translateY(10px) rotate(-1.6deg) scale(0.96); }\r\n  .ticket-stub::before { left: -9px; top: -9px; }\r\n  .ticket-stub::after { left: auto; right: -9px; top: -9px; bottom: auto; }\r\n  .ticket-seal-overlay { position: static; justify-self: end; margin-top: 2px; transform: rotate(-4deg); }\r\n\r\n  .wt-receipt-bar { grid-template-columns: auto minmax(0, 1fr); }\r\n  .rec-amt { grid-column: 2; justify-self: start; }\r\n  .wt-market-card { padding: 12px; }\r\n  .mkt-item { grid-template-columns: minmax(0, 1fr); }\r\n  .mkt-ask-btn { justify-self: start; }\r\n\r\n  .evo-duel { grid-template-columns: minmax(0, 1fr); }\r\n  .evo-arrow { transform: rotate(90deg); }\r\n}\r\n\r\n\r\n.p12-dex-card { display:grid; grid-template-columns:minmax(0,1fr); }\r\n.p12-dex-face { position:relative; grid-area:1/1; overflow-wrap:anywhere; }\r\n.p12-dex-name,.notif-content,.ticket-main,.ticket-stub,.dex-spec { min-width:0; overflow-wrap:anywhere; }\r\n.p12-ticket-wrap { width:100%; min-width:0; }\r\n@container story (max-width:560px) {\r\n  .dex-back-grid { gap:clamp(6px,2cqi,10px); margin-block:2cqi; }\r\n  .p12-dex-foot,.p12-dex-title-row,.dex-back-head { flex-wrap:wrap; }\r\n  .p12-dex-multi, .p12-cards-multi { grid-template-columns: minmax(0, 1fr); }\r\n}\r\n\r\n/* ---------------- 世界书 1000188 补充仪式/事件卡（新招 / 升级 / 遭遇） ---------------- */\r\n.wt-newmove-card {\r\n  width: 100%;\r\n  border-radius: 16px;\r\n  padding: 14px 16px;\r\n  border: 1px solid rgba(56, 189, 248, 0.36);\r\n  background: linear-gradient(145deg, rgba(240, 249, 255, 0.94), rgba(224, 242, 254, 0.88));\r\n  display: grid;\r\n  gap: 8px;\r\n}\r\n.p12-story[data-theme=\"night\"] .wt-newmove-card {\r\n  background: linear-gradient(145deg, rgba(16, 36, 62, 0.92), rgba(11, 26, 46, 0.92));\r\n  color: #E2EEFF;\r\n}\r\n.wt-newmove-card .nm-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }\r\n.wt-newmove-card .nm-beast { font-size: 12.5px; font-weight: 700; color: var(--story-ink-2); }\r\n.wt-newmove-card .nm-main { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }\r\n.wt-newmove-card .nm-title { font-size: 17px; font-weight: 900; }\r\n.wt-newmove-card .nm-pills { display: flex; flex-wrap: wrap; gap: 5px; }\r\n.wt-newmove-card .nm-pills span {\r\n  font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px;\r\n  background: rgba(14, 165, 233, 0.14); color: #0369A1; border: 1px solid rgba(14, 165, 233, 0.28);\r\n}\r\n.p12-story[data-theme=\"night\"] .wt-newmove-card .nm-pills span { color: #7DD3FC; }\r\n.wt-newmove-card .nm-pills span.is-pwr { background: rgba(245, 158, 11, 0.16); color: #B45309; border-color: rgba(245, 158, 11, 0.35); }\r\n.wt-newmove-card .nm-desc { margin: 0; font-size: 12.5px; line-height: 1.5; color: var(--story-ink-2); }\r\n\r\n.wt-lvup-bar {\r\n  display: flex; align-items: center; flex-wrap: wrap; gap: 8px 10px;\r\n  padding: 9px 14px; border-radius: 12px;\r\n  border: 1px solid rgba(251, 191, 36, 0.45);\r\n  background: linear-gradient(90deg, rgba(254, 243, 199, 0.72), rgba(240, 249, 255, 0.86));\r\n  font-size: 13px;\r\n}\r\n.p12-story[data-theme=\"night\"] .wt-lvup-bar {\r\n  background: linear-gradient(90deg, rgba(120, 53, 15, 0.35), rgba(16, 36, 62, 0.85));\r\n  color: #E2EEFF;\r\n}\r\n.wt-lvup-bar .lvup-badge {\r\n  font-size: 11px; font-weight: 900; letter-spacing: 0.08em;\r\n  padding: 2px 7px; border-radius: 999px; background: #D97706; color: #FFF;\r\n}\r\n.wt-lvup-bar .lvup-span b { color: #0284C7; }\r\n.wt-lvup-bar small { font-size: 12px; color: var(--story-ink-2); margin-left: auto; }\r\n\r\n.wt-encounter-card {\r\n  width: 100%; border-radius: 16px; padding: 13px 15px;\r\n  border: 1px solid rgba(244, 63, 94, 0.32);\r\n  background: linear-gradient(155deg, rgba(255, 241, 242, 0.88), rgba(248, 250, 252, 0.94));\r\n  display: grid; gap: 8px;\r\n}\r\n.p12-story[data-theme=\"night\"] .wt-encounter-card {\r\n  background: linear-gradient(155deg, rgba(63, 19, 34, 0.75), rgba(15, 23, 42, 0.92));\r\n  color: #F1F5F9;\r\n}\r\n.wt-encounter-card .enc-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }\r\n.wt-encounter-card .enc-tag { font-size: 11px; font-weight: 800; padding: 2px 9px; border-radius: 999px; background: rgba(225, 29, 72, 0.14); color: #BE123C; }\r\n.p12-story[data-theme=\"night\"] .wt-encounter-card .enc-tag { color: #FDA4AF; }\r\n.wt-encounter-card .enc-loc { display: inline-flex; align-items: center; gap: 4px; font-size: 12px; color: var(--story-ink-2); font-weight: 600; }\r\n.wt-encounter-card .enc-list { display: grid; gap: 6px; }\r\n.wt-encounter-card .enc-row {\r\n  display: flex; flex-wrap: wrap; align-items: baseline; gap: 6px 10px;\r\n  padding: 6px 10px; border-radius: 10px; background: rgba(255, 255, 255, 0.65); border: 1px solid rgba(148, 163, 184, 0.25);\r\n}\r\n.p12-story[data-theme=\"night\"] .wt-encounter-card .enc-row { background: rgba(15, 23, 42, 0.55); }\r\n.wt-encounter-card .enc-meta { font-size: 11.5px; font-weight: 700; color: #0369A1; }\r\n.p12-story[data-theme=\"night\"] .wt-encounter-card .enc-meta { color: #7DD3FC; }\r\n.wt-encounter-card .enc-row small, .wt-encounter-card .enc-note { margin: 0; font-size: 12px; color: var(--story-ink-2); line-height: 1.5; }\r\n\r\n.p12-page-seed { display: none !important; }\r\n[data-role=\"assistant\"]:has(.p12-page-seed) > .centered-message-shell {\r\n  width: min(96%, 1040px) !important;\r\n  max-width: 1040px !important;\r\n  margin-inline: auto;\r\n}\r\n[data-role=\"assistant\"]:has(.p12-page-seed) > .centered-message-shell > .flex-col,\r\n[data-role=\"assistant\"]:has(.p12-page-seed) .centered-message-shell .group,\r\n[data-role=\"assistant\"]:has(.p12-page-seed) .centered-message-shell .msg-bubble-glass,\r\n[data-role=\"assistant\"]:has(.p12-page-seed) .centered-message-shell .message-content-wrapper {\r\n  width: 100% !important;\r\n  max-width: 100% !important;\r\n  min-width: 0 !important;\r\n}\r\n@media (min-width: 1100px) {\r\n  [data-role=\"assistant\"] > .centered-message-shell:has(.p12-page-seed) {\r\n    width: min(96%, 1080px) !important;\r\n    max-width: 1080px !important;\r\n  }\r\n}\r\n.markdown-body:has(.p12-page-seed) { width: 100%; min-width: 0; container-type: inline-size; }\r\n.markdown-body .p12-story { margin-inline: auto; }\r\n.p12-story > :is(p, .p12-dlg) { width: 100%; max-width: 100%; margin-inline: 0; font-family: var(--prose-font); }\r\n.p12-story .wt-raw { white-space: pre-wrap; overflow-wrap: anywhere; }\r\n.p12-story :is(.wt-status, .wt-progress, .wt-roster) { display: block; font-size: clamp(12px, 1.8cqi, 14px); }\r\n.p12-story details > summary,\r\n.wt-panel > summary,\r\n.wt-battle-fold > summary {\r\n  cursor: pointer;\r\n  list-style: none !important;\r\n  list-style-type: none !important;\r\n}\r\n.p12-story details > summary::-webkit-details-marker,\r\n.wt-panel > summary::-webkit-details-marker,\r\n.wt-battle-fold > summary::-webkit-details-marker {\r\n  display: none !important;\r\n}\r\n.p12-story details > summary::marker,\r\n.wt-panel > summary::marker,\r\n.wt-battle-fold > summary::marker {\r\n  content: \"\" !important;\r\n  display: none !important;\r\n}\r\n.p12-story .wt-status > summary {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n}\r\n.p12-story .wt-status > summary .v7-st-more { margin-left: auto; opacity: 0.72; }\r\n/* 方案 1：当钩子与底部 S4-B 手环正常工作时，默认隐藏正文里的状态摘要/进度簿/登记簿白框；关闭手环或无钩子时自动露脸兜底 */\r\nhtml[data-p12-clean-ui=\"1\"] .p12-story :is(.wt-status, .wt-progress, .wt-roster),\r\nhtml[data-p12-clean-ui=\"1\"] .wt-panel:is(.wt-status, .wt-progress, .wt-roster) {\r\n  display: none !important;\r\n}\r\n/* 已成功挂载交互面板（野外沙盘 / 双轨安抚仪 / 对战台）的原始 JSON 折叠条直接隐藏，彻底清噪 */\r\n.wt-battle-fold[data-p12-wild-mounted],\r\n.wt-battle-fold[data-p12-tame-mounted],\r\n.wt-battle-fold[data-p12-bat-mounted] {\r\n  display: none !important;\r\n}\r\n.p12-story .wt-win-weather:empty { display: none !important; }\r\n.p12-opt-list { display: grid; gap: 9px; counter-reset: p12opt; }\r\n.p12-opt { counter-increment: p12opt; --tone: var(--story-odd); }\r\n.p12-opt:nth-of-type(1) { --tone: var(--story-ok); }\r\n.p12-opt:nth-of-type(2) { --tone: var(--story-danger); }\r\n.p12-opt:nth-of-type(3) { --tone: var(--story-warn); }\r\n.opt-num:empty::before { content: counter(p12opt, decimal-leading-zero); }\r\n.p12-story .p12-bounty-host { min-width: 0; }\r\n.p12-story .p12-dex-placeholder.is-initial {\r\n  position: relative; z-index: 2; width: clamp(64px, 22cqi, 110px); aspect-ratio: 1; border-radius: 999px;\r\n}\r\n";
;
// <status> 解析器：把 AI 写的状态栏读成结构化数据，给手环 / UI 模板用。
// 格式依据 05-世界书工程规格.md 2.7。原则：容错读，读不出的字段给 null（由调用方保留上一轮值并标「未同步」），绝不编值。
(function (root) {
  'use strict';
  var FW = { '｜': '|', '：': ':', '（': '(', '）': ')', '【': '【', '】': '】', '％': '%', '，': ',', '　': ' ', '／': '/', '×': 'x', '＊': '*' };
  function norm(s) {
    return String(s)
      .replace(/[｜：（）％，　／＊×]/g, function (c) { return FW[c]; })
      .replace(/[\u00a0\t]+/g, ' ')
      .replace(/\*\*|__|`/g, '')
      .replace(/ *\| */g, '|').replace(/ *: */g, ':');
  }
  // 正文切法：模型常把思考段放 <cot>…</cot>，又在末尾附
  // <ui_template_updates>{ "rawStatus": "<status>…" }</ui_template_updates>。
  // 这两块里都可能有转义过的 <status>／<图鉴>／[场景|] 副本；读数前先切掉，只留正文。
  // 注意不能全局删 <ui_template_updates>：cot 里的格式示例也会写这个标签，会连真状态一起删掉。
  function body(text) {
    var t = String(text == null ? '' : text);
    var close = /<\/cot\s*>/gi, m, lastEnd = -1;
    while ((m = close.exec(t))) lastEnd = m.index + m[0].length;
    if (lastEnd >= 0) t = t.slice(lastEnd);
    var open = t.search(/<\s*ui_template_updates\s*>/i);
    if (open >= 0) t = t.slice(0, open);
    return t;
  }
  // 取正文里最后一个 <status> 块；没写结尾标签时读到下一个标签或文末
  function pickBlock(text) {
    var t = body(text).replace(/```[a-z]*\n?/gi, '');
    var re = /<\s*status\s*>/gi, m, last = -1;
    while ((m = re.exec(t))) last = m.index + m[0].length;
    if (last < 0) {
      var k = t.lastIndexOf('【驯兽师】'); // 连开头标签都丢了，但有【驯兽师】行
      if (k < 0) return null;
      last = k;
    }
    var rest = t.slice(last);
    var end = rest.search(/<\s*\/\s*status\s*>|<\s*(?:选项|抉择|ui_template_updates|status)(?=>|\s|$)/i);
    return { body: end < 0 ? rest : rest.slice(0, end), closed: /<\s*\/\s*status\s*>/i.test(rest), count: (t.match(/<\s*status\s*>/gi) || []).length };
  }
  function sections(body) {
    var out = {}, cur = null;
    norm(body).split(/\r?\n/).forEach(function (raw) {
      var line = raw.trim(); if (!line) return;
      var h = line.match(/^[-*#>\s]*【([^】]{1,8})】\s*(.*)$/);
      if (h) { cur = h[1].trim(); out[cur] = out[cur] || []; if (h[2]) out[cur].push(h[2]); }
      else if (cur) out[cur].push(line);
    });
    return out;
  }
  function kv(str) { // 「执照:见习|徽章:中国 0/8」→ {执照:'见习',...}
    var o = {};
    String(str).split('|').forEach(function (p) { var m = p.match(/^\s*([^:|\s]{1,8})\s*:\s*(.+?)\s*$/) || p.match(/^\s*([^:|\s\d]{1,8})\s+(.+?)\s*$/); if (m) o[m[1].trim()] = m[2]; });
    return o;
  }
  var TYPES = /^(一般|普通|火|水|草|电|冰|格斗|毒|地面|飞行|超能|超能力|虫|岩石|幽灵|龙|恶|钢|妖精|机械|侵蚀|噬血)$/;
  function num(s) { var m = String(s == null ? '' : s).match(/-?\d+(\.\d+)?/); return m ? +m[0] : null; }
  // 主加载链的引擎在解析状态前已就绪；CommonJS离线共享同一份字表。
  // 缺可选引擎时保留姓名与合法括号，未给出的元数据延后交引擎推断。
  function parseMove(value, index, types) {
    var E = root.P12BattleEngine;
    if (!E && typeof module !== 'undefined' && module.exports && typeof require === 'function') { try { E = require('./battle/engine.js'); } catch (e) {} }
    if (E && E.normMove) { var mv = E.normMove(value, index, types); return { '名': mv.name, '属性': mv.type, '档': mv.tier }; }
    var raw = String(value || '').trim(), m = raw.match(/[（(]\s*([^()（）·・]+?)\s*[·・]\s*([^()（）]+?)\s*[）)]\s*$/);
    var type = m && m[1].replace(/属性$/, '').trim(), tier = m && m[2].trim();
    if (tier === '绝技') tier = '绝';
    var valid = m && TYPES.test(type) && ['轻', '中', '重', '绝', '状态', '防守'].indexOf(tier) >= 0;
    return { '名': raw.replace(/[（(][^()（）]*[·・][^()（）]*[）)]$/, '').trim(), '属性': valid ? type : null, '档': valid ? tier : null };
  }
  function beast(line, next) {
    var b = { raw: line };
    var hm = line.match(/^[·•\-*\s]*([^(|\s]+)\s*\(([^)]*)\)\s*([^|]*)/);
    if (!hm) return null;
    b.nick = hm[1]; var info = hm[2].split('|').map(function (x) { return x.trim(); });
    b.species = info[0] || null; b.stage = info.find(function (x) { return /期|体$/.test(x); }) || null;
    var ty = info.find(function (x) { return /属性/.test(x); }) || info.slice(1).find(function (x) { return x !== b.stage && (/\//.test(x) || TYPES.test(x)); });
    b.types = ty ? ty.split('/').map(function (x) { return x.replace(/属性/g, '').trim(); }).filter(Boolean) : [];
    b.where = hm[3].trim() || null;
    var f = {}; line.split('|').slice(1).forEach(function (p) { var m = p.trim().match(/^(体力|伤势|疲劳|羁绊|成长|训练)\s*:?\s*(.*)$/); if (m) f[m[1]] = m[2].trim(); });
    b.hp = num(f['体力']); b.injury = f['伤势'] || null; b.fatigue = num(f['疲劳']);
    b.bond = num(f['羁绊']); var bt = (f['羁绊'] || '').match(/\(([^)]+)\)/); b.bondTier = bt ? bt[1] : null;
    b.growth = num(f['成长']); b.training = f['训练'] || null;
    var level = line.match(/(?:^|[|\s])(?:Lv\.?|等级)\s*:?\s*(\d+)(?!\d)/i);
    var experience = line.match(/经验\s*:?\s*(\d+)\s*\/\s*(\d+)/);
    b.level = level && +level[1] >= 1 && +level[1] <= 100 ? +level[1] : null;
    b.exp = experience ? +experience[1] : null;
    b.expNeed = experience && +experience[2] > 0 ? +experience[2] : null;
    b.bottleneck = /瓶颈/.test(line);
    if (next && /^招式/.test(next)) {
      var mv = next.replace(/^招式\s*:?\s*/, ''); var parts = mv.split('|');
      b.moves = parts[0].split('/').map(function (x) { return x.trim(); }).filter(Boolean).map(function (x, i) { return parseMove(x, i, b.types); });
      var store = (parts.find(function (x) { return /^仓库/.test(x.trim()); }) || '').replace(/^\s*仓库\s*:?\s*/, '');
      b.storage = store ? store.split(/[、,\/]/).map(function (x) { return x.trim(); }).filter(function (x) { return x && !/^(无|没有|暂无)$/.test(x); }).map(function (x, i) { return parseMove(x, i, b.types); }) : [];
    }
    return b;
  }
  function parse(text) {
    var B = body(text);
    var blk = pickBlock(B);
    var r = { ok: false, closed: false, blocks: 0, fields: {}, missing: [], warnings: [] };
    var scenes = Array.from(B.matchAll(/(?:^|\n)[ \t*]*\[场景[|｜]([^|｜\]\n]*)[|｜]([^|｜\]\n]*)[|｜]([^|｜\]\n]*)[|｜]([^|｜\]\n]*)(?:[|｜]([^|｜\]\n]*))?\][ \t*]*/g));
    if (scenes.length) {
      var sp = scenes[scenes.length - 1].slice(1).map(function (v) { return (v && v.trim()) || null; });
      r.fields.scene = { time: sp[0], slot: sp[1], place: sp[2], type: sp[3] };
      if (sp[4]) r.fields.scene.weather = sp[4];
    }
    if (!blk) { r.missing.push('status'); return r; }
    r.closed = blk.closed; r.blocks = blk.count;
    if (!blk.closed) r.warnings.push('没有 </status> 结尾');
    if (blk.count > 1) r.warnings.push('一条回复里有 ' + blk.count + ' 个 <status>，取最后一个');
    var S = sections(blk.body), F = r.fields;
    var tr = S['驯兽师'] && S['驯兽师'].join('|');
    if (tr) {
      var parts = tr.split('|'); F.name = parts[0].trim() || null; var o = kv(parts.slice(1).join('|'));
      F.license = o['执照'] || null; F.badges = o['徽章'] || null; F.rank = o['世界排名'] || o['排名'] || null;
      F.funds = o['资金'] || null; F.fundsNum = num((o['资金'] || '').replace(/,/g, '')); F.injury = o['伤势'] || null;
    }
    var team = S['出战队伍'] || S['队伍'];
    if (team) { F.team = []; for (var i = 0; i < team.length; i++) { if (/^招式/.test(team[i])) continue; var b = beast(team[i], team[i + 1]); if (b) F.team.push(b); } }
    var NONE = /^(无|没有|暂无|空|-|—|none)$/i;
    var splitTop = function (str) { // 按 、 , 切，但括号里的逗号不切
      var out = [], depth = 0, cur = '';
      for (var i = 0; i < str.length; i++) { var c = str[i];
        if (c === '(') depth++; else if (c === ')') depth = Math.max(0, depth - 1);
        if ((c === '、' || c === ',') && depth === 0) { out.push(cur); cur = ''; } else cur += c; }
      out.push(cur); return out;
    };
    var lst = function (k) { var v = S[k]; return v ? splitTop(v.join(',')).map(function (x) { return x.trim(); }).filter(function (x) { return x && !NONE.test(x); }) : null; };
    var who = function (x) { var m = x.match(/^([^(]+?)\s*\(([^)]*)\)\s*$/); return m ? { name: m[1].trim(), note: m[2].trim() } : { name: x, note: null }; };
    F.others = lst('随行其他'); F.present = lst('在场'); if (F.present) F.present = F.present.map(who);
    if (S['好感']) F.favor = S['好感'].join('|').split('|').map(function (p) { var m = p.trim().match(/^(Hong Hualing|Celeste Vale|\S+)\s+(.*)$/i); return m && !NONE.test(m[1]) ? { who: m[1], text: m[2] } : null; }).filter(Boolean);
    if (S['背包']) {
      // 多件分隔符：顿号、全半角逗号、全半角斜杠、全半角分号都认——AI 这几种都写过，
      // 只认逗号时「回复喷雾 ×3 / 硬面包 ×5」会被当成一件（2026-11-14 手环核实 H4）。
      var bagParts = S['背包'].join(',').split(/[、，,／/;；]/).map(function (x) { return x.trim(); })
        .filter(function (x) { return x && !NONE.test(x); });
      F.bag = bagParts.map(function (x) {
        var m = x.match(/^(.+?)\s*[x*×]\s*(\d+)\s*$/i);
        return m ? { name: m[1].trim(), qty: +m[2] } : { name: x, qty: null };
      });
    }
    if (S['履历']) { F.record = kv(S['履历'].join('|')); var d = (F.record['图鉴'] || '').match(/\d+/); F.dexCount = d ? +d[0] : null; var mv = (F.record['招式图鉴'] || '').match(/\d+/); F.moveDex = mv ? +mv[0] : null; }
    if (S['命运']) F.fate = S['命运'].join(' ');
    if (S['难度']) F.difficulty = S['难度'].join(' ');
    if (S['进度']) F.progress = S['进度'].join(' ');
    // 【日程】MM-DD HH:MM｜地点｜事由；…   【讯息】人名：摘要；…   （「无」→ 空数组）
    var items = function (k) { var v = S[k]; if (!v) return null; return v.join(';').split(/[;；]/).map(function (x) { return x.trim(); }).filter(function (x) { return x && !NONE.test(x); }); };
    var sch = items('日程');
    if (sch) F.schedule = sch.map(function (x) {
      var parts = x.split('|').map(function (y) { return y.trim(); });
      var dm = parts[0].match(/^(?:(\d{4})[-/年])?(\d{1,2})[-/月](\d{1,2})日?\s*(\d{1,2}:\d{2})?/);
      var o = { raw: x, date: null, time: null, place: parts[1] || null, what: parts.slice(2).join('|') || null };
      if (dm) { o.date = (dm[1] ? dm[1] + '-' : '') + ('0' + dm[2]).slice(-2) + '-' + ('0' + dm[3]).slice(-2); o.time = dm[4] ? ('0' + dm[4]).slice(-5) : null; }
      else if (parts.length < 3) { o.place = null; o.what = x; }
      return o;
    });
    var msg = items('讯息');
    if (msg) F.messages = msg.map(function (x) { var m = x.match(/^([^:]{1,12}):\s*(.*)$/); return m ? { from: m[1].trim(), text: m[2].trim() } : { from: null, text: x }; });
    var KNOWN = ['驯兽师', '出战队伍', '队伍', '随行其他', '在场', '好感', '背包', '履历', '进度', '命运', '难度', '日程', '讯息'];
    Object.keys(S).forEach(function (k) { if (KNOWN.indexOf(k) < 0) r.warnings.push('AI 自加的段：【' + k + '】'); });
    ['驯兽师', '出战队伍', '在场', '背包', '日程', '讯息'].forEach(function (k) { if (!S[k] && !(k === '出战队伍' && S['队伍'])) r.missing.push(k); });
    if (!F.scene) r.missing.push('场景行');
    r.ok = !!(F.name || (F.team && F.team.length));
    return r;
  }
  var api = { parse: parse, pickBlock: pickBlock, body: body, norm: norm, parseMove: parseMove };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.P12Status = api;
})(this);

;
// hook/prose-tier.js — 独立篇幅档位模块（已自旧手环 wristband-v3.js 干净抽离）
// 仅维护 p12_prose_tier_v1 偏好并幂等写入世界书 1000200「运行·本轮正文提醒」，不依赖任何旧手环 DOM。
(function (root) {
  'use strict';

  var PROSE_TIER_KEY = 'p12_prose_tier_v1';
  var PROSE_TIERS = [
    {
      id: 'brief', label: '精简',
      normal: '800–1200 字', normalMin: '700 字',
      important: '1200–1800 字', importantMin: '1000 字',
      opening: '2000–2800 字', openingMin: '1800 字',
      battle: '350–600 字',
      desc: '普通场景约 800–1200 字，重要场景 1200–1800 字。只存在这台设备，卡更新后照旧'
    },
    {
      id: 'medium', label: '适中',
      normal: '1500–2200 字', normalMin: '1300 字',
      important: '2200–3000 字', importantMin: '1800 字',
      opening: '3200–4500 字', openingMin: '2800 字',
      battle: '450–850 字',
      desc: '普通场景约 1500–2200 字，重要场景 2200–3000 字。只存在这台设备，卡更新后照旧'
    },
    {
      id: 'standard', label: '标准',
      normal: '2500–3500 字', normalMin: '2200 字',
      important: '3500–4800 字', importantMin: '3000 字',
      opening: '2800–4000 字', openingMin: '2500 字',
      battle: '600–1200 字',
      desc: '普通场景约 2500–3500 字，重要场景 3500–4800 字（契约之城默认）。只存在这台设备，卡更新后照旧'
    },
    {
      id: 'long', label: '长篇',
      normal: '3500–5000 字', normalMin: '3200 字',
      important: '5000–7000 字', importantMin: '4500 字',
      opening: '6500–8500 字', openingMin: '6000 字',
      battle: '800–1500 字',
      desc: '普通场景约 3500–5000 字，重要场景 5000–7000 字。只存在这台设备，卡更新后照旧'
    }
  ];

  function findProseTier(id) {
    for (var i = 0; i < PROSE_TIERS.length; i++) {
      if (PROSE_TIERS[i].id === id) return PROSE_TIERS[i];
    }
    return PROSE_TIERS[2];
  }

  function getProseTier() {
    try {
      if (typeof localStorage !== 'undefined') {
        var v = localStorage.getItem(PROSE_TIER_KEY);
        if (v) return findProseTier(v).id;
      }
    } catch (e) {}
    return 'standard';
  }

  function buildProseTierBlock(tier) {
    return '【每轮自然正文篇幅（贴底提醒｜当前档位：' + tier.label + '）】\n' +
      '本轮自然正文的有效汉字长度（独立计量，不含任何结构块与记录块）：\n' +
      '- 普通日常和剧情：目标 ' + tier.normal + '，最低 ' + tier.normalMin + '。\n' +
      '- 重要场景（道馆战前后、重大转折、关系重要进展）：目标 ' + tier.important + '，最低 ' + tier.importantMin + '。\n' +
      '- 开局首轮（序章）：目标 ' + tier.opening + '，最低 ' + tier.openingMin + '。\n' +
      '- 开战建局 / 野外探索轮：目标 ' + tier.battle + '（以快速进入互动台为先）。\n' +
      '- {{user}}明确要求短回复时不受此限。\n' +
      '【/篇幅档位】';
  }

  function applyProseTier(st, tierId, persist) {
    var tid = tierId ? findProseTier(tierId).id : getProseTier();
    var tier = findProseTier(tid);
    if (persist) {
      try { if (typeof localStorage !== 'undefined') localStorage.setItem(PROSE_TIER_KEY, tid); } catch (e) {}
    }
    var block = buildProseTierBlock(tier);
    var lists = [];
    if (st && Array.isArray(st.worldInfo)) lists.push(st.worldInfo);
    if (st && st.currentCharacter && Array.isArray(st.currentCharacter.worldInfo) && st.currentCharacter.worldInfo !== st.worldInfo) {
      lists.push(st.currentCharacter.worldInfo);
    }
    var patched = 0;
    var seen = [];
    for (var li = 0; li < lists.length; li++) {
      var arr = lists[li];
      for (var i = 0; i < arr.length; i++) {
        var e = arr[i];
        if (!e || seen.indexOf(e) >= 0) continue;
        seen.push(e);
        var isTarget = Number(e.order) === 1000200 || String(e.comment || '').indexOf('运行·本轮正文提醒') >= 0;
        if (!isTarget || typeof e.content !== 'string') continue;
        var next = e.content;
        if (/【每轮自然正文篇幅（贴底提醒[^】]*）】[\s\S]*?【\/篇幅档位】/.test(next)) {
          next = next.replace(/【每轮自然正文篇幅（贴底提醒[^】]*）】[\s\S]*?【\/篇幅档位】/, block);
        } else if (/【每轮纯自然正文硬性篇幅（贴底提醒）】[\s\S]*?(?=\n【|$)/.test(next)) {
          next = next.replace(/【每轮纯自然正文硬性篇幅（贴底提醒）】[\s\S]*?(?=\n【|$)/, block);
        } else {
          next = block + '\n\n' + next;
        }
        if (next !== e.content) {
          e.content = next;
          patched++;
        }
      }
    }
    return { ok: true, tier: tier, patched: patched };
  }

  root.P12ProseTier = {
    PROSE_TIER_KEY: PROSE_TIER_KEY,
    PROSE_TIERS: PROSE_TIERS,
    findProseTier: findProseTier,
    getProseTier: getProseTier,
    buildProseTierBlock: buildProseTierBlock,
    applyProseTier: applyProseTier
  };
})(typeof window !== 'undefined' ? window : globalThis);

;
/* Pure avatar selection, no DOM or mutable state.
 * CJS: require('./person-avatar.js'); browser: window.P12PersonAvatar
 * genericKey(name:String, note:String|null) -> one of 8 generic keys
 * nameHue(name:String) -> 0|30|55|140|185|215|265|320 (same FNV-1a as H.sprites.hue)
 * selectAvatar(name,note,opts?) -> {name,type:'person'|'generic',key:String|null,url:String|null,hue:Number,color:String}
 * opts: {kind:'head'|'full',personGet(name,kind),genericGet(key),hue(name)}.
 * Pass H.sprites methods directly. Missing URLs stay null; renderer supplies its placeholder.
 */
(function(root,factory){'use strict';var api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.P12PersonAvatar=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  var HUES=[0,30,55,140,185,215,265,320];
  function clean(v){return typeof v==='string'?v.trim().normalize('NFC'):'';}
  function nameHue(name){var s=clean(name),h=0x811c9dc5;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=(h+((h<<1)+(h<<4)+(h<<7)+(h<<8)+(h<<24)))>>>0;}return HUES[h%8];}
  var OLD=/老年|长者|高龄|老人|老头|老汉|老者|老翁|老叟|老伯|大爷|爷爷|阿公|外公|老太|奶奶|老妪|婆婆|阿婆|外婆|老师傅|老先生|老前辈|老道长|老船长|老猎人|老管家|年迈|花甲|古稀|白发苍苍|满头白发|退休|拄拐/;
  var MID=/中年|大叔|叔叔|大伯|伯父|叔父|阿姨|大妈|大婶|婶子|大娘|大姐|大哥|老哥|老姐|三十多|四十来|四十多|五十多|五十来|留胡子|胡子拉碴/;
  var YOUNG=/青年|年轻|小伙|少男|少女|少年|姑娘|小姐姐|小哥哥|小哥|小妹|小弟|学姐|学长|学妹|学弟|高中|大学|研究生|体校生|见习生|学生|实习生|学徒|二十出头|二十来|十七八|十八|十九|刚毕业|青春/;
  var CHILD=/小孩|小朋友|小孩子|儿童|幼童|幼儿|男童|女童|小学生|初中生|国中生|男孩|女孩|小娃娃|奶娃|背书包的孩子|十岁左右|八九岁|七八岁/;
  var JOB=/老板|掌柜|店主|摊主|馆主|教练|教头|队长|主治|兽医|医生|所长|教授|主管|经理|管事|师傅|片警|警官|仲裁委员|总值班员|厨师|向导|门卫|保安|司机|工人|护林员/;
  var MALE=/男|\bmale\b|他|小伙|少年|少男|小哥哥|小哥|小弟|帅哥|大叔|叔叔|大哥|老哥|大爷|老头|老汉|老翁|老伯|爷爷|阿公|外公|大伯|先生|道长|和尚|少爷|汉子|胡子|络腮胡/;
  var FEMALE=/女|\bfemale\b|她|少女|姑娘|小姐|小妹|阿姨|大妈|大婶|婶子|大娘|大姐|老姐|奶奶|老太|老妪|婆婆|阿婆|外婆|姑姑|太太|妈妈|母亲|美女|老板娘|巫女|修女|丫头|妮子|扎马尾|丸子头|长裙|旗袍|高跟鞋|涂口红/;
  var TITLES=/(?:老太太|老奶奶|老爷爷|小学生|初中生|小男孩|小女孩|男孩|女孩|小孩|小朋友|儿童|幼童|高中男生|高中女生|男生|女生|男路人|女路人|男店主|女店主|男骑手|女骑手|少女|少年|青年|年轻妈妈|妈妈|母亲|阿姨|大妈|大婶|大娘|婆婆|阿婆|奶奶|太太|大姐|老板娘|小姐|姑娘|女士|老先生|大叔|大爷|老伯|老头|爷爷|阿公|大哥|先生|师傅|道长|老板|小哥|小伙|小妹)$/;
  // Only descriptive subjects count: remove dependants/other people before matching their age/gender.
  function subject(note){
    var t=clean(note);
    t=t.replace(/(?:带着?|抱着|牵着|领着|陪着|接|送|寻找?|找)(?:[^，,。；;]{0,18}?)(?:小孩子|小孩|孩子|小朋友|男孩|女孩|女童|男童|幼童|娃娃?|儿子|女儿|孙子|孙女)/g,'');
    t=t.replace(/(?:正在|正|在)?(?:看着?|望着|盯着|跟着|陪同|面对|打量|招呼|等着|听着|牵着|抱着|靠在|蹲在|站在|坐在|脚边|身后|身旁|旁边|正在|正低头|正蹲|正搬|把头盔)[\s\S]*$/,'');
    t=t.replace(/男女(?:老少)?|男装|女装店|女性用品|母女|母兽|母犬|少女风|老熟客|老字号|老号|老实|老远|老家|老外|老友|老街坊|老同学|老对手|老手|老练|老早|老地方|老规矩|老房子|老巷子|老馆子|老汤|老陈醋|老花镜|老毛病|养老院员工/g,'');
    return t;
  }
  function cnNumber(s){
    if(/^\d+$/.test(s))return +s;
    var digits={'零':0,'〇':0,'一':1,'二':2,'两':2,'三':3,'四':4,'五':5,'六':6,'七':7,'八':8,'九':9};
    if(s==='十')return 10;
    var n=0,current=0;
    for(var i=0;i<s.length;i++){var c=s[i];if(c==='十'){n+=(current||1)*10;current=0;}else if(c==='百'){n+=(current||1)*100;current=0;}else if(Object.prototype.hasOwnProperty.call(digits,c)){current=digits[c];}else return null;}
    return n+current;
  }
  function signals(text){
    var t=subject(text);var male=MALE.test(t),female=FEMALE.test(t);
    var gender=male===female?null:(female?'f':'m');
    var age=null,explicit=false,m=t.match(/(\d{1,3}|[零〇一二两三四五六七八九十百]{1,5})(?:周)?岁/);
    if(m){var num=cnNumber(m[1]);if(num!==null&&num<=120){age=num<=14?'child':num<=29?'young':num<=54?'mid':'old';explicit=true;}}
    if(!age)age=CHILD.test(t)?'child':OLD.test(t)?'old':MID.test(t)?'mid':YOUNG.test(t)?'young':null;
    return {gender:gender,age:age,explicit:explicit,job:JOB.test(t)};
  }
  function genericKey(name,note){
    var n=clean(name),t=clean(note);
    // Reject grouped/nonhuman subjects, without rejecting an animal merely mentioned beside a human.
    if(/^(?:几名|数名|一群|众人|人群|几位|多名|野生)/.test(n)||/^(?:野生|成长期|幼年期|成熟期|完全体|究极体)/.test(t))return 'unknown';
    var a=signals(t),match=n.match(TITLES),b=signals(match?match[0]:'');
    if(match&&/^(老板|师傅)$/.test(match[0]))b.gender='m';
    var gender=a.gender||b.gender;
    var age=a.age||b.age;
    // Exact subject age overrides a colloquial title such as 老先生; never merge surname fragments.
    if(!a.explicit&&a.age&&b.age){var priority={child:4,old:3,mid:2,young:1};if(priority[b.age]>priority[a.age])age=b.age;}
    if(age==='child')return 'child';
    if(!gender)return 'unknown';
    if(!age)age=a.job||b.job?'mid':'young';
    // Explicit youth defeats a weak occupational mid default (师傅/大哥).
    if(a.age==='young'&&!a.explicit&&b.age==='mid'&&/年轻|二十出头|刚毕业/.test(t)&&!/大叔|阿姨|中年/.test(t))age='young';
    return gender+'-'+age;
  }
  function selectAvatar(name,note,opts){
    opts=opts||{};var n=clean(name),kind=opts.kind==='full'?'full':'head';
    var hue=typeof opts.hue==='function'?opts.hue(n):nameHue(n);
    if(HUES.indexOf(hue)<0)hue=nameHue(n);
    var url=typeof opts.personGet==='function'?opts.personGet(n,kind):null;
    var dedicated=typeof url==='string'&&url.trim();var key=dedicated?null:genericKey(n,note);
    if(!dedicated)url=typeof opts.genericGet==='function'?opts.genericGet(key):null;
    return {name:n,type:dedicated?'person':'generic',key:key,url:typeof url==='string'&&url.trim()?url:null,hue:hue,color:'hsl('+hue+' 55% 60%)'};
  }
  return {genericKey:genericKey,selectAvatar:selectAvatar,nameHue:nameHue};
});

;
/* Strict, pure dialogue speaker recognition. No DOM, network or module dependencies.
 * CJS: require('./dialog-speaker.js'); browser: window.P12DialogSpeaker
 * detect(text, {persons,present,playerName,previousSpeaker?}) ->
 *   {speaker,displayName,kind:'person'|'generic',at,rule:1|2|3|4|5} | null.
 * persons: sprites.items with type:'person', or [{name,alias:[...]}].
 * present: ['name',...] or [{name,note},...]. playerName excludes matching canonical/alias names.
 * at is an offset in the ORIGINAL string, pointing at its FIRST outer 「.
 * detectParagraphs(texts:Array<String>,opts) -> equally sized array of matches/null;
 * consecutive same canonical speakers get only their first avatar. Narration/unknown breaks a run.
 * Rules 1–3 identify explicit speech. Rules 4–5 also accept a sole named actor,
 * while rejecting listeners, thoughts, remote quotations and subject switches.
 */
(function(root,factory){'use strict';var api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.P12DialogSpeaker=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  function clean(s){return typeof s==='string'?s.trim().normalize('NFC'):'';}
  function escape(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
  // Deliberately finite: arbitrary action text before 道 would misidentify listeners as speakers.
  var ADVERB='(?:压低声音|乐呵呵地|轻声|低声|小声|大声|冷声|沉声|高声|柔声|厉声|轻轻|淡淡|缓缓|平静地|认真地|又|接着|继续|随后)';
  var VERB='(?:提醒道|回答道|解释道|补充道|反问道|嘀咕道|回答|反问|问道|说道|笑道|叹道|喊道|叫道|骂道|喝道|应道|答道|说|道|问|答|喊)';
  var SPEECH='(?:'+ADVERB+'){0,2}'+VERB;
  function registry(opts){
    var entries=new Map(),canonical=new Map(),ambiguous=new Set(),nonPerson=new Set();
    var persons=opts.persons&&opts.persons.items?opts.persons.items:opts.persons;
    if(persons&&!Array.isArray(persons))Object.keys(persons).forEach(function(n){if(typeof persons[n]==='string'||(persons[n]&&persons[n].type&&persons[n].type!=='person'))nonPerson.add(clean(n));});
    var rows=Array.isArray(persons)?persons.filter(function(p){if(p&&p.type&&p.type!=='person'){nonPerson.add(clean(p.name));return false;}return true;}):Object.keys(persons||{}).map(function(name){var p=persons[name];return p&&p.type==='person'?Object.assign({},p,{name:name}):null;});
    rows.forEach(function(p){if(!p||typeof p!=='object')return;var n=clean(p.name);if(n)canonical.set(n,{speaker:n,displayName:n,kind:'person'});});
    canonical.forEach(function(v,k){entries.set(k,v);});
    rows.forEach(function(p){if(!p||typeof p!=='object')return;var n=clean(p.name);if(!canonical.has(n))return;var al=Array.isArray(p.alias)?p.alias:typeof p.alias==='string'?[p.alias]:[];
      al.forEach(function(alias){var a=clean(alias);if(!a||canonical.has(a))return;if(entries.has(a)&&entries.get(a).speaker!==n){ambiguous.add(a);entries.delete(a);}else if(!ambiguous.has(a))entries.set(a,{speaker:n,displayName:a,kind:'person'});});
    });
    var present=Array.isArray(opts.present)?opts.present:[];
    present.forEach(function(p){var n=clean(typeof p==='string'?p:p&&p.name);if(n&&n!=='无'&&!entries.has(n)&&!ambiguous.has(n)&&!nonPerson.has(n)&&!(p&&typeof p==='object'&&/^(?:野生|成长期|幼年期|成熟期|完全体|究极体)/.test(p.note||'')))entries.set(n,{speaker:n,displayName:n,kind:'generic'});});
    var player=clean(opts.playerName),blocked=new Set(),detectPlayer=Boolean(opts.detectPlayer);
    if(detectPlayer){
      if(player&&!entries.has(player))entries.set(player,{speaker:'@player',displayName:player,kind:'player',isPlayer:true});
      else if(player){entries.set(player,{speaker:'@player',displayName:player,kind:'player',isPlayer:true});}
      entries.set('你',{speaker:'@player',displayName:'你',kind:'player',isPlayer:true,isSecondPerson:true});
    }else if(player){blocked.add(player);var who=entries.get(player);if(who)blocked.add(who.speaker);}
    return {entries:Array.from(entries.values()).sort(function(a,b){return b.displayName.length-a.displayName.length;}),map:entries,blocked:blocked,detectPlayer:detectPlayer};
  }
  function firstQuote(text){
    var i1=text.indexOf('「'),i2=text.indexOf('“');
    var start=-1,openCh='',closeCh='';
    if(i1>=0&&(i2<0||i1<i2)){start=i1;openCh='「';closeCh='」';}
    else if(i2>=0){start=i2;openCh='“';closeCh='”';}
    if(start<0)return null;
    var prefix=text.slice(0,start);
    // Never look inside ASCII straight quotes, inner corner quotes or code for an apparent speaker.
    if(/["『』`]/.test(prefix)||text.indexOf(closeCh)<start)return null;
    var paren=0;for(var p=0;p<start;p++){if(/[（(]/.test(text[p]))paren++;else if(/[）)]/.test(text[p]))paren=Math.max(0,paren-1);}
    if(paren)return null;
    var depth=0,end=-1;for(var i=start;i<text.length;i++){if(text[i]===openCh)depth++;else if(text[i]===closeCh){depth--;if(depth===0){end=i;break;}}}
    if(end<0||!text.slice(start+1,end).trim())return null;
    return {start:start,end:end,open:openCh,close:closeCh};
  }
  function boundary(before,start){return start===0||/[\s，,。！？!?；;：:、—…]/.test(before[start-1]);}
  function validLead(s){
    if(Array.from(s).length>2)return false;
    if(/^[\s，,。！？!?]*$/.test(s))return true;
    return ['身后','一旁','旁边','这时','此时','随后','随即','旋即'].indexOf(s)>=0;
  }
  function analyze(text,opts,reg){
    if(typeof text!=='string'||!text||/[\r\n`]/.test(text))return null;
    var q=firstQuote(text);if(!q)return null;
    var before=text.slice(0,q.start),after=text.slice(q.end+1);
    // Remote messages, displayed quotations and inner thoughts do not get live-speaker avatars.
    if(/电话|手环|讯息|信息屏|通讯|通信|屏幕|短信|来信|语音|广播|通话|标语|告示|纸条|原话|例如|比如|举例|回忆|心想|心道|暗道|暗忖|寻思|心里|默念/.test(before))return null;
    var found=null;
    for(var i=0;i<reg.entries.length;i++){
      var entry=reg.entries[i],n=escape(entry.displayName),m;
      if(entry.isSecondPerson&&/(?:对|向|朝|给|和|跟|同|被|让|把|替|帮|问|看|听|望)你/.test(before))continue;
      // Rule 1: name touches the colon. Rule 3: whitelisted spoken verb, optional colon.
      m=before.match(new RegExp(n+'[:：][ \\t]*$'));
      if(m&&boundary(before,m.index)){found=Object.assign({},entry,{at:q.start,rule:1});break;}
      m=before.match(new RegExp(n+'('+SPEECH+')[:：]?[ \\t]*$'));
      if(m&&boundary(before,m.index)){found=Object.assign({},entry,{at:q.start,rule:3});break;}
    }
    if(!found){
      for(var j=0;j<reg.entries.length;j++){
        var e=reg.entries[j];
        var post=after.match(new RegExp('^([\\s\\S]{0,2})'+escape(e.displayName)+'('+SPEECH+')(?=$|[\\s，。！？；：、,.;!?:「“])'));
        if(post&&validLead(post[1])){
          if(found&&found.speaker!==e.speaker)return null;
          found=Object.assign({},e,{at:q.start,rule:2});
        }
      }
    }
    if(!found){
      // Relaxed attribution needs ONE canonical identity, but the two fallback rules
      // count identities over different spans:
      //   rule 4 (name right after the quote)  → the whole paragraph, as before;
      //   rule 5 (name opens the paragraph)    → only the text BEFORE the quote.
      // A name mentioned INSIDE the speech is being talked about, not competing to speak:
      // 「金佩芬…摇了摇头：「…让程砚给你签个章」」 must still read as 金佩芬.
      var identitiesAll=new Set(),identitiesBefore=new Set();
      reg.entries.forEach(function(e){
        if(e.isSecondPerson)return;
        if(before.indexOf(e.displayName)>=0)identitiesBefore.add(e.speaker);
        if(text.indexOf(e.displayName)>=0)identitiesAll.add(e.speaker);
      });
      var player=clean(opts.playerName);
      if(player){
        if(before.indexOf(player)>=0)identitiesBefore.add('@player');
        if(text.indexOf(player)>=0)identitiesAll.add('@player');
      }
      if(reg.detectPlayer&&before.indexOf('你')===0&&identitiesBefore.size===0){
        identitiesBefore.add('@player');
        if(identitiesAll.size===0)identitiesAll.add('@player');
      }
      var soleOk=function(actor,rule){
        if(rule===5)return identitiesBefore.size===1&&identitiesBefore.has(actor.speaker);
        return identitiesAll.size===1;
      };
      if(true){
        // Never turn a named listener, a thought, an inability to speak, or a
        // displayed quotation into its speaker. These guards apply only to fallback.
        var silent=/(?:听完|听到|听见|闻言|听罢|听着|听了|话音刚落|刚说完|说不出|哑口|不吭声|没吭声|默不作声|闭口|心里|心想|心道|暗道|暗忖|默念|回忆|原话|转述|复述|写着|写下|印着|标着|牌上|纸上)/;
        var endsWithSpeech=new RegExp('(?:'+SPEECH+')[:：]?[ \\t]*$').test(before);
        for(var k=0;k<reg.entries.length;k++){
          var actor=reg.entries[k];
          if(reg.blocked.has(actor.speaker)||reg.blocked.has(actor.displayName))continue;
          if(actor.isSecondPerson&&!endsWithSpeech&&after.indexOf('你')!==0)continue;
          var suffix='',rule=0,actorPos=-1;
          var near=after.match(new RegExp('^([\\s\\S]{0,2})'+escape(actor.displayName)+'([\\s\\S]*)$'));
          if(near&&validLead(near[1])&&(!actor.isSecondPerson||new RegExp('^('+SPEECH+')').test(near[2]))){suffix=near[2];rule=4;}
          else if(before.indexOf(actor.displayName)===0){suffix=before.slice(actor.displayName.length);rule=5;actorPos=0;}
          else if(!actor.isSecondPerson&&endsWithSpeech&&(actorPos=before.indexOf(actor.displayName))>0&&actorPos<=28){
            var leadMod=before.slice(0,actorPos);
            if(/(?:的|处|边|旁|里|前|后|上|下|[，,、\s])$/.test(leadMod)&&!/(?:对|向|朝|给|和|跟|同|被|让|把|问|看|听|望)$/.test(leadMod)){
              suffix=before.slice(actorPos+actor.displayName.length);rule=5;
            }
          }
          if(!rule||!suffix.trim()||/^(?:甲|乙|丙|丁|\u200b)/.test(suffix))continue;
          if(!soleOk(actor,rule))continue;
          var context=rule===4?suffix.split(/[「“]/)[0]:suffix;
          if(silent.test(context))continue;
          // A new subject before the quote makes the opening name ambiguous.
          // A name with “的” may describe its body/possessions, but an embedded
          // name (“程砚甲”) or a quoted label is not an actor declaration.
          var switchRe=actor.isSecondPerson
            ?/(?:[，。；！？」「“”]|[、])\s*(?:(?:他|她)(?!的|脚边|身边|手里|怀里|身后)|我|对方|新人|少年|少女|有人|那人|旁人)/
            :/(?:[，。；！？」「“”]|[、])\s*(?:(?:他|她)(?!的|脚边|身边|手里|怀里|身后)|你|我|对方|新人|少年|少女|有人|那人|旁人)/;
          if(rule===5&&(switchRe.test(context)||/^(?:的名字|的照片|的画像|的签名)/.test(context)))continue;
          found=Object.assign({},actor,{at:q.start,rule:rule});break;
        }
      }
    }
    if(!found||reg.blocked.has(found.speaker)||reg.blocked.has(found.displayName))return null;
    return found;
  }
  function previous(opts,reg){var p=clean(typeof opts.previousSpeaker==='object'&&opts.previousSpeaker?opts.previousSpeaker.speaker:opts.previousSpeaker);var e=reg.map.get(p);return e?e.speaker:p;}
  function detect(text,opts){opts=opts||{};var reg=registry(opts),r=analyze(text,opts,reg);return r&&r.speaker!==previous(opts,reg)?r:null;}
  function detectParagraphs(texts,opts){
    opts=opts||{};if(!Array.isArray(texts))return [];
    var reg=registry(opts),prev=previous(opts,reg);
    return texts.map(function(text){var r=analyze(text,opts,reg);if(!r){prev='';return null;}var show=r.speaker!==prev;prev=r.speaker;return show?r:null;});
  }
  // 从一条 AI 回复里取「它声明过的在场」：<status> 的【在场】行，或 <check> 的「在场：」行。
  // 用途：离场常写在同一条回复后半段（金佩芬先在饭馆说完话，场景再换到码头，本轮【在场】就只剩程砚），
  // 所以判定时要把上一条回复的在场一起并进来，否则刚说完话的人挂不上头像。
  function presenceFromReply(text){
    var t=typeof text==='string'?text:'',out=[],seen=new Set();
    function add(raw){
      var s=clean(String(raw||'').replace(/。[\s\S]*$/,''));
      if(!s)return;
      var m=s.match(/^(.{1,12}?)\s*[（(]([^）)]{1,40})/);
      var name=clean(m?m[1]:s),note=m?clean(m[2]):null;
      // 切分常把「阿灰在桌脚下等着投喂」这种半句切进来：带虚词的一律不当名字。
      if(!name||name==='无'||Array.from(name).length>12||/[在的着把被了正已要走去来]/.test(name)||seen.has(name))return;
      seen.add(name);out.push({name:name,note:note});
    }
    var st=t.match(/【在场】[：: ]*([^\n【]*)/);
    if(st)st[1].split(/[、；;]/).forEach(add);
    var ck=t.match(/(?:^|\n)\s*在场[：:]\s*([^\n]*)/);
    if(ck)ck[1].split(/[、；;]/).forEach(add);
    return out;
  }
  return {detect:detect,detectParagraphs:detectParagraphs,presenceFromReply:presenceFromReply};
});

;
/* 立绘来源逻辑 v1；无自动请求、无聊天写入、无平台状态探测。 */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.P12PortraitSource = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  var MAX_IMAGE = 300 * 1024, MAX_UPLOAD = 2 * 1024 * 1024;
  var MIME = ['image/png', 'image/webp', 'image/jpeg'];
  var DEFAULTS = Object.freeze({
    artists: 'artist:min (120716), artist:rurudo, 0.7::artist:shiratama (shiratamaco)::, 0.8::artist:konya karasue, artist:rella::, 0.6::artist:pottsness::, 0.5::artist:ciloranko::, 0.5::artist:toosaka asagi::, 25::masterpiece, best quality, absurdres, very aesthetic::, highres, 2D, flat color, anime coloring, cel shading, clean lineart, 1.5::vivid color::, smooth line, year 2025, official art, 3::simple background::, 3::white background::, no text',
    positive: 'white background, simple background, full body, solo, no humans',
    negative: '{{{{bad anatomy}}}},{bad feet},bad hands,{{{bad proportions}}},{blurry},cloned face,cropped,{{{deformed}}},{{{disfigured}}},error,{{{extra arms}}},{extra digit},{{{extra legs}}},extra limbs,{{extra limbs}},{fewer digits},{{{fused fingers}}},gross proportions,ink eyes,ink hair,jpeg artifacts,{{{{long neck}}}},low quality,{malformed limbs},{{missing arms}},{missing fingers}},{{missing legs}},{{{more than 2 nipples}}},mutated hands,{{{mutation}}},normal quality,owres,{{poorly drawn face}},{{poorly drawn hands}},reen eyes,signature,text,{{too many fingers}},{{{ugly}}},username,uta,watermark,worst quality,{{{more than 2 legs}}},awkward hand sign,weird hand gesture,contorted hand,unnatural finger pose,deformed hand gesture,{shaka},{hang loose},{{rock on}},{shaka sign}',
    size: '832x1216', prompt: null
  });
  function localValue(c, field) { return c[field] == null ? DEFAULTS[field] : String(c[field]); }
  function fail(code) { var e = new Error(code); e.code = code; return e; }
  function text(v) { return String(v == null ? '' : v).trim(); }
  function identityKey(id) {
    if (!id || !text(id.saveId) || !text(id.owned ? id.nick : id.species)) throw fail('INVALID_IDENTITY');
    if (!id.owned) return JSON.stringify([1, text(id.saveId), 'species', text(id.species)]);
    var sp = text(id.species);
    return sp
      ? JSON.stringify([1, text(id.saveId), 'owned', text(id.nick), sp])
      : JSON.stringify([1, text(id.saveId), 'nick', text(id.nick)]);
  }
  function httpURL(raw) {
    var u;
    try { u = new URL(raw); } catch (_) { throw fail('INVALID_URL'); }
    if (!/^https?:$/.test(u.protocol) || u.username || u.password) throw fail('INVALID_URL');
    return u.href;
  }
  function imageBlob(blob, max) {
    if (!blob || typeof blob.arrayBuffer !== 'function' || !MIME.includes(blob.type) || !blob.size || blob.size > max) throw fail('INVALID_IMAGE');
    return blob;
  }
  function settingsOf(raw) {
    var c = raw || {};
    return {
      provider: ['rphub', 'task', 'nai', 'openai'].includes(c.provider) ? c.provider : 'rphub',
      url: text(c.url), key: text(c.key), model: text(c.model),
      background: ['local', 'external', 'none'].includes(c.background) ? c.background : 'local',
      removalUrl: text(c.removalUrl), removalKey: text(c.removalKey),
      artists: localValue(c, 'artists'), positive: localValue(c, 'positive'), negative: localValue(c, 'negative'), prompt: c.prompt == null ? null : String(c.prompt),
      size: ['1024x1024', '1216x832'].includes(c.size) ? c.size : '832x1216', confirmRequired: true
    };
  }
  function restoreSetting(raw, field) {
    if (!Object.prototype.hasOwnProperty.call(DEFAULTS, field)) throw fail('INVALID_SETTING');
    var next = settingsOf(raw); next[field] = DEFAULTS[field]; return next;
  }
  function applyPromptEdit(raw, prompt, saveAsDefault) {
    var next = settingsOf(raw);
    if (saveAsDefault === true) next.prompt = String(prompt);
    return next;
  }
  function readPlatform(env) {
    var app = env.document.querySelector('#app'), state = app && app._vnode && app._vnode.component && app._vnode.component.setupState;
    var s = state && state.settings || {};
    return { imageGenKey: text(s.imageGenKey), imageModel: text(s.imageModel), imageGenBaseUrl: env.RPHubConfig && env.RPHubConfig.imageGenBaseUrl || 'https://nai.sta1n.cn' };
  }
  function dimensions(c) {
    return c.size === '1024x1024' ? { width: 1024, height: 1024 } : c.size === '1216x832' ? { width: 1216, height: 832 } : { width: 832, height: 1216 };
  }
  function available(raw, platform) {
    var c = settingsOf(raw), p = platform || {};
    if (!(c.provider === 'rphub' ? text(p.imageGenKey) : c.key)) return { enabled: false, reason: 'MISSING_TOKEN' };
    if (c.provider !== 'rphub') {
      try {
        httpURL(c.url.replace(/\{tag\}/g, 'test').replace(/\{w\}/g, '832').replace(/\{h\}/g, '1216'));
        if (c.provider === 'nai' && !['{tag}', '{w}', '{h}'].every(x => c.url.includes(x))) return { enabled: false, reason: 'INVALID_TEMPLATE' };
      } catch (_) { return { enabled: false, reason: 'INVALID_URL' }; }
    }
    if (c.background === 'external') {
      if (!c.removalKey) return { enabled: false, reason: 'MISSING_REMOVAL_TOKEN' };
      try { httpURL(c.removalUrl); } catch (_) { return { enabled: false, reason: 'INVALID_REMOVAL_URL' }; }
    }
    return { enabled: true, reason: '' };
  }
  function confirmationInfo(raw) {
    var c = settingsOf(raw);
    return { provider: c.provider, generationRequests: 1, backgroundRequests: c.background === 'external' ? 1 : 0, requiresConfirmation: true };
  }
  // 仅白名单叙事字段进入生图prompt，设置、密钥、URL均不参与。
  function promptOf(subject, settings) {
    var s = subject || {}, c = settingsOf(settings);
    if (c.prompt !== null) return c.prompt;
    var tag = [c.positive, s.tags == null ? [text(s.species), Array.isArray(s.types) ? s.types.map(text).join(', ') : '', text(s.stage)].filter(Boolean).join(', ') : String(s.tags)].filter(Boolean).join(', ');
    // OpenAI没有独立artist/negative字段，预览中合成到prompt；临时覆盖仍原样发送。
    return c.provider === 'openai' ? [tag, c.artists ? 'Style: ' + c.artists : '', c.negative ? 'Avoid: ' + c.negative : ''].filter(Boolean).join('\n') : tag;
  }
  function aiSummary(record) {
    return { source: ['link', 'upload', 'generated'].includes(record && record.source) ? record.source : 'default', mode: record && record.mode === 'card' ? 'card' : 'transparent' };
  }
  function portraitRecord(raw) {
    if (!raw || !['link', 'upload', 'generated'].includes(raw.source)) throw fail('INVALID_RECORD');
    var r = { v: 1, source: raw.source, mode: raw.mode === 'card' && raw.source === 'generated' ? 'card' : 'transparent' };
    if (r.source === 'link') r.url = httpURL(raw.url);
    else r.blob = imageBlob(raw.blob, r.source === 'upload' ? MAX_UPLOAD : MAX_IMAGE);
    return r;
  }
  // IndexedDB adapter：设置与密钥单独存放，图片导出接口从不读settings。
  function createStore(indexedDB, name) {
    var dbPromise;
    function open() {
      if (!indexedDB) return Promise.reject(fail('STORAGE_UNAVAILABLE'));
      if (!dbPromise) dbPromise = new Promise(function (resolve, reject) {
        var req = indexedDB.open(name || 'p12-portraits-v1', 1);
        req.onupgradeneeded = function () {
          var db = req.result;
          ['portraits', 'settings'].forEach(s => { if (!db.objectStoreNames.contains(s)) db.createObjectStore(s); });
        };
        req.onsuccess = function () { req.result.onversionchange = () => req.result.close(); resolve(req.result); };
        req.onerror = req.onblocked = function () { reject(fail('STORAGE_UNAVAILABLE')); };
      }).catch(function (e) { dbPromise = null; throw e; });
      return dbPromise;
    }
    async function transaction(storeName, mode, build) {
      var db = await open();
      return new Promise(function (resolve, reject) {
        var tx, request;
        try { tx = db.transaction(storeName, mode); request = build(tx.objectStore(storeName)); }
        catch (_) { reject(fail('STORAGE_FAILED')); return; }
        tx.oncomplete = function () { resolve(request && request.result); };
        tx.onerror = tx.onabort = function () { reject(fail('STORAGE_FAILED')); };
      });
    }
    return {
      get: key => transaction('portraits', 'readonly', s => s.get(key)),
      put: (key, value) => transaction('portraits', 'readwrite', s => s.put(portraitRecord(value), key)),
      remove: key => transaction('portraits', 'readwrite', s => s.delete(key)),
      list: async function () {
        var db = await open();
        return new Promise(function (resolve, reject) {
          var tx = db.transaction('portraits', 'readonly'), out = [];
          var req = tx.objectStore('portraits').openCursor();
          req.onsuccess = function () { var c = req.result; if (c) { out.push({ key: c.key, record: c.value }); c.continue(); } };
          tx.oncomplete = () => resolve(out);
          tx.onerror = tx.onabort = () => reject(fail('STORAGE_FAILED'));
        });
      },
      getSettings: async function () { return settingsOf(await transaction('settings', 'readonly', s => s.get('local'))); },
      setSettings: raw => transaction('settings', 'readwrite', s => s.put(settingsOf(raw), 'local')),
      close: async function () { if (dbPromise) (await dbPromise).close(); dbPromise = null; }
    };
  }
  // 四边连通近白泛洪，保留封闭区域中的白色；一像素近白边缘羽化。
  function removeWhite(image, options) {
    var w = image.width, h = image.height, src = image.data, o = options || {};
    if (!Number.isInteger(w) || !Number.isInteger(h) || w < 1 || h < 1 || w * h > 16e6 || !src || src.length !== w * h * 4) throw fail('INVALID_PIXELS');
    var threshold = o.threshold == null ? 242 : Math.max(220, Math.min(254, o.threshold));
    var spread = o.spread == null ? 18 : Math.max(0, Math.min(40, o.spread));
    var out = new Uint8ClampedArray(src), visited = new Uint8Array(w * h), queue = new Uint32Array(w * h), tail = 0;
    function nearWhite(p) {
      var j = p * 4, lo = Math.min(src[j], src[j + 1], src[j + 2]), hi = Math.max(src[j], src[j + 1], src[j + 2]);
      return src[j + 3] === 0 || (lo >= threshold && hi - lo <= spread);
    }
    function add(p) { if (!visited[p] && nearWhite(p)) { visited[p] = 1; queue[tail++] = p; } }
    function neighbors(p, f) { if (p % w) f(p - 1); if (p % w < w - 1) f(p + 1); if (p >= w) f(p - w); if (p < w * (h - 1)) f(p + w); }
    for (var x = 0; x < w; x++) { add(x); add((h - 1) * w + x); }
    for (var y = 0; y < h; y++) { add(y * w); add(y * w + w - 1); }
    for (var head = 0; head < tail; head++) { var p = queue[head]; out[p * 4 + 3] = 0; neighbors(p, add); }
    for (var i = 0; i < tail; i++) neighbors(queue[i], function (p) {
      if (visited[p]) return;
      var j = p * 4, lo = Math.min(src[j], src[j + 1], src[j + 2]), hi = Math.max(src[j], src[j + 1], src[j + 2]);
      if (lo >= threshold - 24 && hi - lo <= spread + 8) out[j + 3] = Math.min(out[j + 3], Math.round(src[j + 3] * (threshold - lo) / 24));
    });
    return { width: w, height: h, data: out };
  }
  // 仅生成图调用；上传与外链不走canvas。运行环境由接线方传window。
  function createBrowserCodec(env) {
    async function decode(blob) {
      var bitmap;
      try { bitmap = await env.createImageBitmap(blob); } catch (_) { throw fail('IMAGE_DECODE_FAILED'); }
      if (bitmap.width * bitmap.height > 16e6) { bitmap.close(); throw fail('IMAGE_TOO_LARGE'); }
      var canvas = env.document.createElement('canvas'); canvas.width = bitmap.width; canvas.height = bitmap.height;
      var ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(bitmap, 0, 0); bitmap.close();
      return ctx.getImageData(0, 0, canvas.width, canvas.height);
    }
    async function encode(image) {
      var canvas = env.document.createElement('canvas'); canvas.width = image.width; canvas.height = image.height;
      canvas.getContext('2d').putImageData(new env.ImageData(new Uint8ClampedArray(image.data), image.width, image.height), 0, 0);
      for (var attempt = 0; attempt < 12; attempt++) {
        var quality = Math.max(0.45, 0.9 - attempt * 0.08);
        var blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', quality));
        if (!blob || blob.type !== 'image/webp') throw fail('WEBP_UNAVAILABLE');
        if (blob.size <= MAX_IMAGE) return blob;
        var next = env.document.createElement('canvas'); next.width = Math.max(1, Math.round(canvas.width * 0.8)); next.height = Math.max(1, Math.round(canvas.height * 0.8));
        next.getContext('2d').drawImage(canvas, 0, 0, next.width, next.height); canvas = next;
      }
      throw fail('IMAGE_TOO_LARGE');
    }
    return { decode: decode, encode: encode };
  }
  function createService(deps) {
    var d = deps || {}, store = d.store, flights = new Set();
    if (!store) throw fail('STORAGE_UNAVAILABLE');
    var fetcher = d.fetch, codec = d.codec;
    var delay = d.delay || (ms => new Promise(resolve => setTimeout(resolve, ms)));
    async function request(url, options, signal) {
      if (typeof fetcher !== 'function') throw fail('NETWORK_UNAVAILABLE');
      if (signal && signal.aborted) throw fail('CANCELLED');
      var controller = new AbortController(), timer = setTimeout(() => controller.abort(), d.requestTimeout || 30000);
      var abort = () => controller.abort();
      if (signal) signal.addEventListener('abort', abort, { once: true });
      try {
        var res = await fetcher(httpURL(url), Object.assign({ credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer' }, options, { signal: controller.signal }));
        if (!res.ok) throw fail('IMAGE_REQUEST_FAILED');
        // Keep deadline active while reading the response body, not just headers.
        var type = res.headers.get('content-type') || '';
        if (/^image\//i.test(type)) return { blob: imageBlob(await res.blob(), 12 * 1024 * 1024) };
        return { json: await res.json() };
      } catch (_) { throw fail(signal && signal.aborted ? 'CANCELLED' : 'IMAGE_REQUEST_FAILED'); }
      finally { clearTimeout(timer); if (signal) signal.removeEventListener('abort', abort); }
    }
    async function download(result, signal) {
      if (result.blob) return result.blob;
      var j = result.json || {}, item = j.data && j.data[0];
      if (item && item.b64_json) {
        try {
          var binary = (d.atob || globalThis.atob)(item.b64_json), bytes = new Uint8Array(binary.length);
          for (var i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
          return imageBlob(new Blob([bytes], { type: 'image/png' }), 12 * 1024 * 1024);
        } catch (_) { throw fail('INVALID_IMAGE_RESPONSE'); }
      }
      var url = item && item.url || j.imageUrl || j.url;
      if (!url) throw fail('INVALID_IMAGE_RESPONSE');
      var loaded = await request(url, { method: 'GET' }, signal);
      if (!loaded.blob) throw fail('INVALID_IMAGE_RESPONSE');
      return loaded.blob;
    }
    async function builtIn(c, p, prompt, signal, regenerate) {
      var base = httpURL(c.provider === 'task' ? c.url : p.imageGenBaseUrl || 'https://nai.sta1n.cn').replace(/\/$/, '');
      var token = c.provider === 'task' ? c.key : text(p.imageGenKey);
      var body = { tag: prompt, token: token, model: c.model || text(p.imageModel) || 'nai-diffusion-4-5-full', artist: c.artists, negative: c.negative, size: c.size === '1024x1024' ? '方图' : c.size === '1216x832' ? '横图' : '竖图', steps: 40, scale: 6, cfg: 0, sampler: 'k_dpmpp_2m_sde', nocache: regenerate ? 1 : 0, noise_schedule: 'karras' };
      var result = await request(base + '/api/jobs', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }, signal);
      for (var i = 0; i < (d.maxPolls || 120); i++) {
        var j = result.json;
        if (!j) return download(result, signal);
        if (j.status === 'failed') throw fail('GENERATION_FAILED');
        if (j.status === 'done') {
          if (!j.imageUrl && !j.id) throw fail('INVALID_IMAGE_RESPONSE');
          var imageUrl = j.imageUrl ? new URL(j.imageUrl, base).href : base + '/api/jobs/' + encodeURIComponent(j.id) + '/content?token=' + encodeURIComponent(token);
          // 内容下载不复用Authorization；令牌只放平台约定的同源content URL。
          return download({ json: { imageUrl: imageUrl } }, signal);
        }
        if (!['queued', 'running'].includes(j.status) || !j.id) throw fail('INVALID_IMAGE_RESPONSE');
        await delay(1000, signal);
        result = await request(base + '/api/jobs/' + encodeURIComponent(j.id) + '?token=' + encodeURIComponent(token), { method: 'GET' }, signal);
      }
      throw fail('GENERATION_TIMEOUT');
    }
    async function generateImage(c, p, subject, signal, override, regenerate) {
      var prompt = override == null ? promptOf(subject, c) : String(override), dims = dimensions(c);
      // 用户确认的tag原样发送；若误含凭据则拒绝，不能静默改写用户提示词。
      if ([c.key, c.removalKey, text(p.imageGenKey)].filter(Boolean).some(secret => [prompt, c.artists, c.negative].some(value => value.includes(secret)))) throw fail('SECRET_IN_PROMPT');
      if (c.provider === 'rphub' || c.provider === 'task') return builtIn(c, p, prompt, signal, regenerate);
      if (c.provider === 'nai') {
        var url = new URL(c.url.replace(/\{tag\}/g, encodeURIComponent(prompt)).replace(/\{w\}/g, String(dims.width)).replace(/\{h\}/g, String(dims.height)));
        url.searchParams.set('artist', c.artists); url.searchParams.set('negative', c.negative);
        return download(await request(url.href, { method: 'GET', headers: { Authorization: 'Bearer ' + c.key } }, signal), signal);
      }
      var endpoint = new URL(httpURL(c.url));
      endpoint.pathname = endpoint.pathname.replace(/\/$/, '');
      if (!/\/images\/generations$/.test(endpoint.pathname)) endpoint.pathname += /\/v1$/.test(endpoint.pathname) ? '/images/generations' : '/v1/images/generations';
      // OpenAI图像模型采用标准尺寸；832×1216是NAI推荐值，不能直接传给gpt-image。
      var size = c.size === '1024x1024' ? '1024x1024' : c.size === '1216x832' ? '1536x1024' : '1024x1536';
      return download(await request(endpoint.href, { method: 'POST', headers: { 'content-type': 'application/json', Authorization: 'Bearer ' + c.key }, body: JSON.stringify({ model: c.model || 'gpt-image-1', prompt: prompt, n: 1, size: size }) }, signal), signal);
    }
    async function variants(blob, c, signal) {
      if (!codec) throw fail('CODEC_UNAVAILABLE');
      var original = await codec.decode(blob), card = imageBlob(await codec.encode(original), MAX_IMAGE);
      if (c.background === 'none') return { card: card, transparent: null, warning: '' };
      try {
        var transparent;
        if (c.background === 'external') {
          if (!c.removalKey || !c.removalUrl) throw fail('MISSING_REMOVAL_TOKEN');
          var form = new FormData(); form.append('image_file', blob, 'portrait.png'); form.append('size', 'auto');
          var res = await request(c.removalUrl, { method: 'POST', headers: { 'X-Api-Key': c.removalKey }, body: form }, signal);
          transparent = await codec.encode(await codec.decode(await download(res, signal)));
        } else transparent = await codec.encode(removeWhite(original));
        return { card: card, transparent: imageBlob(transparent, MAX_IMAGE), warning: '' };
      } catch (e) {
        if (signal && signal.aborted) throw fail('CANCELLED');
        // 保留已经生成的卡框版，失败不重新生图、不自动再付费。
        return { card: card, transparent: null, warning: 'BACKGROUND_FAILED' };
      }
    }
    async function save(id, raw) {
      var key = identityKey(id), record = portraitRecord(raw);
      await store.put(key, record);
      var count = (await store.list()).length;
      return { record: record, count: count, warning: count > 50 ? 'STORAGE_CLEANUP_RECOMMENDED' : '' };
    }
    return {
      saveLink: (id, url) => save(id, { source: 'link', url: url }),
      saveUpload: (id, blob) => save(id, { source: 'upload', blob: blob }),
      saveGenerated: function (id, result, mode) {
        if (!result || !['card', 'transparent'].includes(mode) || !result[mode]) return Promise.reject(fail('VARIANT_UNAVAILABLE'));
        return save(id, { source: 'generated', mode: mode, blob: result[mode] });
      },
      resolve: async function (id, builtin) {
        var record = await store.get(identityKey(id));
        if (record) { try { return { kind: 'player', record: portraitRecord(record) }; } catch (_) {} }
        var url = typeof builtin === 'function' ? builtin(text(id.species)) : builtin;
        if (url) { try { return { kind: 'builtin', record: { source: 'default', mode: 'transparent', url: httpURL(url) } }; } catch (_) {} }
        return { kind: 'silhouette', types: Array.isArray(id.types) ? id.types.map(text) : [] };
      },
      restore: async function (id) {
        await store.remove(identityKey(id));
        if (id && id.owned && text(id.nick) && text(id.species)) {
          await store.remove(JSON.stringify([1, text(id.saveId), 'nick', text(id.nick)]));
        }
      },
      generate: async function (args) {
        var a = args || {};
        // 此检查必须最先，取消时连平台设置也不读。
        if (a.confirmed !== true) return { cancelled: true };
        var key = identityKey(a.identity);
        if (flights.has(key)) throw fail('GENERATION_IN_PROGRESS');
        flights.add(key);
        try {
          var c = settingsOf(a.settings), p = typeof a.platform === 'function' ? a.platform() : a.platform || (d.getPlatform ? d.getPlatform() : {});
          if (!available(c, p).enabled) throw fail('MISSING_OR_INVALID_CONFIG');
          var blob = await generateImage(c, p, a.subject, a.signal, a.prompt, a.regenerate);
          var result = await variants(blob, c, a.signal);
          if (a.signal && a.signal.aborted) throw fail('CANCELLED');
          return result;
        } finally { flights.delete(key); }
      },
      exportPortraits: async function () { return { v: 1, portraits: (await store.list()).map(x => ({ key: x.key, record: portraitRecord(x.record) })) }; },
      importPortraits: async function (bundle) {
        if (!bundle || bundle.v !== 1 || !Array.isArray(bundle.portraits)) throw fail('INVALID_EXPORT');
        var entries = bundle.portraits.map(function (x) {
          var id; try { id = JSON.parse(x.key); } catch (_) { throw fail('INVALID_IDENTITY'); }
          var valid4 = Array.isArray(id) && id.length === 4 && id[0] === 1 && ['nick', 'species'].includes(id[2]) && text(id[1]) && text(id[3]);
          var valid5 = Array.isArray(id) && id.length === 5 && id[0] === 1 && id[2] === 'owned' && text(id[1]) && text(id[3]) && text(id[4]);
          if (!valid4 && !valid5) throw fail('INVALID_IDENTITY');
          return { key: x.key, record: portraitRecord(x.record) };
        });
        for (var entry of entries) await store.put(entry.key, entry.record);
        return entries.length;
      }
    };
  }
  // URL生命周期由UI持有；预览关闭、替换、卸载时调用dispose。
  function displayAsset(record, URLApi) {
    if (record.url) return { url: httpURL(record.url), mode: record.mode, dispose: function () {} };
    var url = URLApi.createObjectURL(record.blob), disposed = false;
    return { url: url, mode: record.mode, dispose: function () { if (!disposed) { URLApi.revokeObjectURL(url); disposed = true; } } };
  }
  return Object.freeze({ version: 1, DEFAULTS: DEFAULTS, MAX_IMAGE: MAX_IMAGE, MAX_UPLOAD: MAX_UPLOAD, identityKey: identityKey, settingsOf: settingsOf, restoreSetting: restoreSetting, applyPromptEdit: applyPromptEdit, readPlatform: readPlatform, available: available, confirmationInfo: confirmationInfo, promptOf: promptOf, aiSummary: aiSummary, portraitRecord: portraitRecord, removeWhite: removeWhite, createStore: createStore, createBrowserCodec: createBrowserCodec, createService: createService, displayAsset: displayAsset });
});

;
// 异兽专用：有限候选链，统一处理 img 与 CSS 背景。人物不接入此模块。
(function (root) {
  'use strict';
  var TYPE_IDS = Object.freeze({一般:'normal',火:'fire',水:'water',草:'grass',电:'electric',冰:'ice',格斗:'fighting',毒:'poison',地面:'ground',飞行:'flying',超能力:'psychic',虫:'bug',岩石:'rock',幽灵:'ghost',龙:'dragon',恶:'dark',钢:'steel',妖精:'fairy',机械:'machine',侵蚀:'erosion',噬血:'bloodlust'});
  var typeId = function (types) {
    var first = Array.isArray(types) ? types[0] : String(types || '').split(/[\/／、·]/)[0];
    var name = String(first || '').replace(/属性/g, '').trim();
    return Object.prototype.hasOwnProperty.call(TYPE_IDS, name) ? TYPE_IDS[name] : 'normal';
  };
  var candidates = function (custom, sprite, types, assets) {
    var list = [], seen = {};
    var tid = typeId(types);
    [
      custom && { url: custom.url, mode: custom.mode, kind: 'custom' },
      sprite && { url: sprite, mode: 'transparent', kind: 'sprite' },
      { url: (assets || {})[tid], mode: 'transparent', kind: 'silhouette', typeId: tid }
    ].forEach(function (a) {
      if (!a || !a.url || seen[a.url]) return;
      seen[a.url] = true;
      list.push({ url: a.url, mode: a.mode === 'card' ? 'card' : 'transparent', kind: a.kind || 'sprite', typeId: a.typeId || tid });
    });
    return list;
  };
  // 每次绑定只向前移动；旧异步回调不能污染重绑后的节点。
  var failedUrls = new Map();
  function failed(url) {
    if (!failedUrls.has(url)) return false;
    if (Date.now() - failedUrls.get(url) < 60000) return true;
    failedUrls.delete(url);
    return false;
  }
  function resolve(name) {
    try {
      var sprites = root.__p12hook && root.__p12hook.sprites;
      var hit = name && sprites && sprites.get(name);
      var url = typeof hit === 'string' ? hit : hit && hit.url;
      return url && !failed(url) ? { url: url } : null;
    } catch (e) { return null; }
  }
  var bind = function (el, list, options) {
    options = options || {};
    var key = JSON.stringify(list), old = el.__p12CreatureArt;
    // Reconsider a higher-priority URL after its TTL even when the fallback loaded.
    if (old && old.key === key && old.accepted && el.getAttribute('data-p12-art') &&
        list.slice(0, old.index - 1).every(function (a) { return failed(a.url); })) return;
    var job = { key: key, index: 0 }; el.__p12CreatureArt = job;
    var imageNode = el.tagName === 'IMG', fallback = el.textContent;
    var live = function () { return el.isConnected && el.__p12CreatureArt === job; };
    var next = function () {
      if (!live()) return;
      while (job.index < list.length && failed(list[job.index].url)) job.index++;
      if (job.index >= list.length) {
        if (imageNode) {
          var par = el.parentElement;
          if (par) {
            par.classList.remove('has-portrait');
            par.classList.add('is-emblem-fallback');
            par.setAttribute('data-fallback-letter', options.letter || '?');
          }
          el.removeAttribute('src');
          el.style.display = 'none';
        } else {
          el.style.backgroundImage = ''; el.textContent = options.letter || fallback || '?';
        }
        if (options.failed) options.failed();
        return;
      }
      var a = list[job.index++];
      var accept = function () {
        if (!live()) return;
        job.accepted = true;
        failedUrls.delete(a.url);
        el.style.display = '';
        el.setAttribute('data-p12-art', a.url);
        el.setAttribute('data-p12-art-kind', a.kind || 'sprite');
        if (a.typeId) el.setAttribute('data-p12-type-id', a.typeId);
        if (imageNode) {
          el.classList.toggle('is-card', a.mode === 'card'); el.dataset.portraitMode = a.mode;
          if (el.parentElement) {
            el.parentElement.classList.remove('is-emblem-fallback');
            el.parentElement.classList.add('has-portrait');
          }
          if (typeof options.onAccepted === 'function') options.onAccepted(a, el);
        } else {
          el.style.backgroundImage = 'url(' + JSON.stringify(a.url) + ')'; el.textContent = '';
          if (options.contain) { el.style.backgroundSize = 'contain'; el.style.backgroundRepeat = 'no-repeat'; el.style.backgroundPosition = 'center'; }
        }
      };
      var reject = function () { if (!live()) return; job.accepted = false; failedUrls.set(a.url, Date.now()); next(); };
      if (imageNode) {
        if (el.src === a.url && el.complete && el.naturalWidth > 0) { accept(); return; }
        el.onload = accept; el.onerror = reject; el.src = a.url;
      } else {
        var probe = new Image(); probe.onload = accept; probe.onerror = reject; probe.src = a.url;
      }
    };
    next();
  };
  var api = { typeIds: TYPE_IDS, typeId: typeId, candidates: candidates, bind: bind, resolve: resolve };
  root.P12CreatureArt = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window === 'object' ? window : globalThis);

;
// S4-B RP-Hub 双端沙盒线性 SVG 图标系统（stroke-width: 1.75，零 emoji）
window.P12_ICONS = window.P12_ICONS || (() => {
  'use strict';
  const PATHS = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    tablet: '<rect x="4" y="2" width="16" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    smartphone: '<rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    sliders: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>',
    'map-pin': '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/>',
    stamp: '<path d="M5 22h14M5 17h14v3H5z"/><path d="M10 17v-3.5a2 2 0 0 0-.6-1.4l-1.2-1.2A3 3 0 0 1 10 6h4a3 3 0 0 1 1.8 4.9l-1.2 1.2a2 2 0 0 0-.6 1.4V17"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    rotate: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
    'chevron-r': '<polyline points="9 18 15 12 9 6"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/>',
    gift: '<polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><line x1="12" y1="22" x2="12" y2="7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/>',
    'arrow-r': '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    type: '<polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/>',
    sparkles: '<path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
    newspaper: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M10 6h8M10 10h8M10 14h4"/>',
    'phone-call': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
    flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
    forum: '<path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/>',
    radio: '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/>',
    gavel: '<path d="m14 13-7.5 7.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L11 10"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/>',
    mask: '<path d="M2 12s3-5 10-5 10 5 10 5-3 5-10 5-10-5-10-5z"/><circle cx="8.5" cy="12" r="1.5"/><circle cx="15.5" cy="12" r="1.5"/>',
    'thumbs-up': '<path d="M7 10v12"/><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2h0a3.13 3.13 0 0 1 3 3.88Z"/>',
    alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    signal: '<path d="M2 20h.01"/><path d="M7 20v-4"/><path d="M12 20v-8"/><path d="M17 20V8"/><path d="M22 4v16"/>',
    battery: '<rect x="2" y="7" width="16" height="10" rx="2"/><line x1="22" y1="11" x2="22" y2="13"/><rect x="5" y="10" width="9" height="4" fill="currentColor" stroke="none"/>',
    'chevron-d': '<polyline points="6 9 12 15 18 9"/>',
  };

  function svg(name, cls = '') {
    const inner = PATHS[name] || '<circle cx="12" cy="12" r="8"/>';
    return `<svg class="ico ${cls}" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  }

  const WEATHER_PATHS = {
    sunny: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.8 1.8M17.27 17.27l1.8 1.8M2 12h2.5M19.5 12H22M4.93 19.07l1.8-1.8M17.27 6.73l1.8-1.8"/>',
    cloudy: '<path d="M17.5 19H9a5 5 0 1 1 .8-9.93A6 6 0 0 1 21 12.5 4.5 4.5 0 0 1 17.5 19z"/>',
    rain: '<path d="M16 13v2M12 15v2M8 13v2M16 17v2M12 19v2M8 17v2"/><path d="M18 11h-1.26A6 6 0 1 0 6 12.5"/>',
    storm: '<path d="M17.5 15H9a5 5 0 1 1 .8-9.93A6 6 0 0 1 21 8.5 4.5 4.5 0 0 1 17.5 15z"/><polyline points="13 11 10 16 14 16 11 21"/>',
    snow: '<path d="M12 2v20M4.93 7l14.14 10M19.07 7L4.93 17"/><circle cx="12" cy="12" r="2"/>',
  };

  function weatherSvg(key) {
    const inner = WEATHER_PATHS[key] || WEATHER_PATHS.sunny;
    return `<svg class="ico weather-ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  }

  const ATTR_META = {
    '水': { color: '#0284C7', glyph: '<path d="M12 3s6 6.8 6 11a6 6 0 1 1-12 0c0-4.2 6-11 6-11z"/>' },
    '电': { color: '#D97706', glyph: '<polygon points="13 2 4 14 12 14 11 22 20 10 12 10 13 2"/>' },
    '冰': { color: '#0891B2', glyph: '<path d="M12 2v20M4.5 6.5l15 11M19.5 6.5l-15 11"/>' },
    '虫': { color: '#16A34A', glyph: '<ellipse cx="12" cy="13" rx="5" ry="6"/><path d="M9 5l1.5 2M15 5l-1.5 2"/>' },
    '草': { color: '#15803D', glyph: '<path d="M7 20s1-9 10-13c0 8-5 13-10 13z"/><path d="M7 20l5-6"/>' },
    '飞': { color: '#0369A1', glyph: '<path d="M4 16c4-8 11-11 16-10-3 4-5 7-11 8"/><path d="M9 17l-4 3"/>' },
    '岩': { color: '#9A6324', glyph: '<polygon points="12 3 21 9 18 20 6 20 3 9"/>' },
    '暗': { color: '#6D28D9', glyph: '<path d="M20 14.5A8 8 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z"/>' },
    '龙': { color: '#C8760A', glyph: '<path d="M12 2l4 5-2 3 4 4-6 8-6-8 4-4-2-3z"/>' },
    '光': { color: '#B45309', glyph: '<circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4"/>' },
  };

  function attrBadge(attr) {
    const m = ATTR_META[attr] || { color: '#3A4F73', glyph: '<circle cx="12" cy="12" r="5"/>' };
    return `<span class="p12-attr" style="--tone:${m.color}">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${m.glyph}</svg>
      <span>${attr}</span>
    </span>`;
  }

  function bondRingSvg() {
    return `<svg class="p12-bond-svg" width="184" height="184" viewBox="0 0 184 184" fill="none" aria-hidden="true">
      <g class="bond-orbit-outer" stroke="currentColor">
        <circle cx="92" cy="92" r="82" stroke-width="1.2" stroke-dasharray="4 6" opacity="0.58"/>
        <path d="M92 4v8M92 172v8M4 92h8M172 92h8M29.8 29.8l5.6 5.6M148.6 148.6l5.6 5.6M154.2 29.8l-5.6 5.6M35.4 148.6l-5.6 5.6" stroke-width="1.35" stroke-linecap="round" opacity="0.65"/>
        <circle cx="92" cy="10" r="2.2" fill="var(--story-gold)" stroke="none"/>
        <circle cx="92" cy="174" r="2.2" fill="var(--story-gold)" stroke="none"/>
        <circle cx="10" cy="92" r="2.2" fill="currentColor" stroke="none"/>
        <circle cx="174" cy="92" r="2.2" fill="currentColor" stroke="none"/>
      </g>
      <circle cx="92" cy="92" r="64" stroke="var(--story-gold)" stroke-width="1" stroke-dasharray="2 5" opacity="0.45"/>
      <circle cx="92" cy="92" r="36" stroke="currentColor" stroke-width="1" opacity="0.22"/>
      <g class="bond-orbit-inner">
        <circle cx="80" cy="92" r="50" stroke="currentColor" stroke-width="1.6" stroke-dasharray="6 4" opacity="0.88"/>
        <circle cx="104" cy="92" r="50" stroke="var(--story-gold)" stroke-width="1.5" opacity="0.72"/>
        <path d="M92 22l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="var(--story-gold)" opacity="0.82"/>
        <path d="M92 142l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="currentColor" opacity="0.72"/>
        <path d="M22 92l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5z" fill="currentColor" opacity="0.68"/>
        <path d="M162 92l2.5 5 5 2.5-5 2.5-2.5 5-2.5-5-5-2.5 5-2.5z" fill="var(--story-gold)" opacity="0.78"/>
      </g>
    </svg>`;
  }

  function starburstSvg(cls = 'stage1') {
    const rays = cls === 'stage5' || cls === 'stage4' ? 16 : cls === 'stage3' ? 12 : 8;
    let d = '';
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * Math.PI * 2;
      const r1 = i % 2 === 0 ? 52 : 64;
      const r2 = 88;
      const x1 = (96 + Math.cos(a) * r1).toFixed(1);
      const y1 = (96 + Math.sin(a) * r1).toFixed(1);
      const x2 = (96 + Math.cos(a) * r2).toFixed(1);
      const y2 = (96 + Math.sin(a) * r2).toFixed(1);
      d += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
    }
    return `<svg class="p12-starburst" width="192" height="192" viewBox="0 0 192 192" fill="none" aria-hidden="true">
      <circle cx="96" cy="96" r="66" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 6" opacity="0.5"/>
      <g stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.68">${d}</g>
    </svg>`;
  }

  return { svg, weatherSvg, attrBadge, bondRingSvg, starburstSvg };
})();

;
// hook/npc-wardrobe.js — 通用 NPC 剧情自动换装与多皮肤联动引擎（单一真相源）
// 支持：1) 逐楼解析 <status>【在场】与正文明确换衣句（天然支持续穿、删楼回退、重Roll回滚）
//      2) 双模式：auto（默认跟随剧情自动换装，每楼保留当时衣着） / lock（手动锁定外观或自定义图床）
//      3) 通用注册表架构：后续新增任意高定角色多皮肤，只需在 REGISTRY 新增一项即可全站自动联动
(function (root) {
  'use strict';

  var REGISTRY = {
    honghualing: {
      id: 'honghualing', name: '红花玲', aliases: ['红花玲', 'Hong Hualing'],
      defaultId: 'H00', detectOrder: ['H04', 'H03', 'H02', 'H01', 'H00'],
      outfits: [
        {
          id: 'H00', short: '魔术师', label: '魔术师·雪白暗红哥特洋装',
          url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1798621022190_hhl-h00-full_5e0640d0.webp',
          headUrl: 'https://42ddc630.wanxiangdengta.pages.dev/file/1798621030143_hhl-h00-head_03aea764.webp',
          w: 832, h: 1216, face: { x: 173, y: 0, w: 373 },
          statusRe: /魔术师|哥特洋装|蓬袖洋装|露肩洋装|魔术装|招牌装|日常装/,
          proseRe: /(?:换回|换上|换了|换穿|穿着|身着|一身|一袭)[^。！？\n]{0,20}(?:魔术师[^，。！？\n]{0,6}(?:洋装|装束|裙)|哥特洋装|蓬袖[^，。！？\n]{0,6}洋装|招牌[^，。！？\n]{0,6}(?:洋装|魔术))/g
        },
        {
          id: 'H01', short: '私服', label: '私服·酒红贝雷帽与格纹装',
          url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1798621045565_hhl-h01-full_b84ef00c.webp',
          headUrl: 'https://42ddc630.wanxiangdengta.pages.dev/file/1798621055089_hhl-h01-head_fc808dc7.webp',
          w: 832, h: 1216, face: { x: 265, y: 0, w: 369 },
          statusRe: /私服|贝雷帽|格纹短裙|学院装|小马甲|约会装|便装/,
          proseRe: /(?:换上|换了|换穿|穿着|身着|戴着|一身)[^。！？\n]{0,22}(?:私服|酒红[^，。！？\n]{0,6}贝雷帽|贝雷帽|格纹[^，。！？\n]{0,6}短裙|小马甲|学院装)/g
        },
        {
          id: 'H02', short: '睡裙', label: '睡裙·蕾丝娃娃裙与酒红开衫',
          url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1798621058280_hhl-h02-full_3fcffcf4.webp',
          headUrl: 'https://42ddc630.wanxiangdengta.pages.dev/file/1798621070485_hhl-h02-head_1d6da3cd.webp',
          w: 832, h: 1216, face: { x: 281, y: 23, w: 361 },
          statusRe: /睡裙|娃娃裙|娃娃睡裙|睡衣|居家服|绒开衫|开衫/,
          proseRe: /(?:换上|换了|换穿|穿着|身着|披着|披上|套上|一身)[^。！？\n]{0,22}(?:睡裙|娃娃裙|睡衣|居家服|酒红[^，。！？\n]{0,6}绒?开衫)/g
        },
        {
          id: 'H03', short: '晚宴礼服', label: '晚宴·暗红丝绒黑金礼服',
          url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1798621104209_hhl-h03-full_6a4ec55c.webp',
          headUrl: 'https://42ddc630.wanxiangdengta.pages.dev/file/1798621120700_hhl-h03-head_fc6b4a24.webp',
          w: 832, h: 1216, face: { x: 258, y: 112, w: 333 },
          statusRe: /晚宴礼服|丝绒礼服|晚礼服|礼服|蓬裙礼服|舞会装/,
          proseRe: /(?:换上|换了|换穿|穿着|身着|一身|一袭)[^。！？\n]{0,22}(?:晚宴礼服|丝绒[^，。！？\n]{0,6}礼服|黑金[^，。！？\n]{0,6}礼服|晚礼服|蓬裙礼服|礼服)/g
        },
        {
          id: 'H04', short: '雨夜斗篷', label: '雨夜·酒红毛领斗篷与洋伞',
          url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1798621163271_hhl-h04-full_9457bd31.webp',
          headUrl: 'https://42ddc630.wanxiangdengta.pages.dev/file/1798621163862_hhl-h04-head_dc0ef185.webp',
          w: 832, h: 1216, face: { x: 263, y: 11, w: 367 },
          statusRe: /雨夜斗篷|哥特斗篷|短斗篷|毛领斗篷|斗篷|蕾丝洋伞|雨夜装/,
          proseRe: /(?:换上|换了|换穿|穿着|身着|披着|披上|裹着|一身)[^。！？\n]{0,22}(?:雨夜斗篷|哥特[^，。！？\n]{0,6}斗篷|短斗篷|毛领[^，。！？\n]{0,6}斗篷|斗篷|雨夜装)/g
        }
      ]
    },
    celeste: {
      id: 'celeste',
      name: '塞蕾丝',
      aliases: ['塞蕾丝', '塞蕾丝·维尔', 'Celeste', 'Celeste Vale'],
      defaultId: 'C00',
      // 匹配优先序：特化装优先于日常风衣，避免「脱下风衣换上睡裙」误判
      detectOrder: ['C07', 'C01', 'C02', 'C06', 'C05', 'C04', 'C03', 'C00'],
      outfits: [
        {
          id: 'C00',
          short: '日常风衣',
          label: '日常·象牙白立领长裙风衣',
          url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797903854153_n16-01-full_f2de2c93.webp',
          headUrl: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797903854673_n16-01-head_3daca26c.webp',
          w: 832, h: 1216, face: { x: 267, y: -59, w: 316 },
          statusRe: /日常风衣|长裙风衣|立领风衣|象牙白[^，。,；;）)]{0,10}风衣|风衣|日常装|便装/,
          proseRe: /(?:换回|换上|换了|穿着|身着|披上|披着|一身|一袭)[^。！？\n]{0,20}(?:日常风衣|立领长裙风衣|长裙风衣|象牙白[^，。！？\n]{0,10}风衣|原本那件风衣|常穿的风衣|日常装)/g
        },
        {
          id: 'C01',
          short: '居家睡裙',
          label: '居家·月白真丝睡裙',
          url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797920292306_celeste-c01-full_ffcaafee.webp',
          headUrl: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797920295660_celeste-c01-head_c58f8f78.webp',
          w: 832, h: 1216, face: { x: 263, y: 1, w: 327 },
          statusRe: /居家睡裙|真丝睡裙|月白睡裙|吊带睡裙|睡裙|睡衣|居家服|羊绒开衫/,
          proseRe: /(?:换上|换了|换穿|穿着|身着|披着|披上|套上|一身|一袭)[^。！？\n]{0,22}(?:居家睡裙|真丝睡裙|月白[^，。！？\n]{0,8}睡裙|吊带睡裙|睡裙|睡衣|居家服|羊绒[^，。！？\n]{0,6}开衫)/g
        },
        {
          id: 'C02',
          short: '晚宴礼服',
          label: '晚宴·冷银雾紫礼服',
          url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797920323772_celeste-c02-full_f1913a2e.webp',
          headUrl: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797920319471_celeste-c02-head_58ae833b.webp',
          w: 832, h: 1216, face: { x: 344, y: 0, w: 300 },
          statusRe: /晚宴礼服|鱼尾礼服|露肩礼服|雾紫礼服|冷银礼服|晚礼服|礼服/,
          proseRe: /(?:换上|换了|换穿|穿着|身着|一身|一袭)[^。！？\n]{0,22}(?:晚宴礼服|鱼尾礼服|露肩礼服|晚礼服|冷银[^，。！？\n]{0,8}礼服|雾紫[^，。！？\n]{0,8}礼服|礼服长裙|礼服)/g
        },
        {
          id: 'C03',
          short: '城市约会',
          label: '约会·丁香针织百褶裙',
          url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797920345933_celeste-c03-full_a9cd5b83.webp',
          headUrl: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797920347329_celeste-c03-head_aa955e3c.webp',
          w: 832, h: 1216, face: { x: 281, y: -8, w: 326 },
          statusRe: /城市约会|约会装|丁香针织|针织开衫|格纹百褶|百褶短裙|百褶裙|学院风|约会裙/,
          proseRe: /(?:换上|换了|换穿|穿着|身着|一身|一袭)[^。！？\n]{0,24}(?:城市约会|约会装|浅?丁香[^，。！？\n]{0,12}(?:针织|百褶|开衫|裙)|针织开衫[^，。！？\n]{0,12}百褶|格纹百褶|百褶短裙|百褶裙)/g
        },
        {
          id: 'C04',
          short: '雨夜斗篷',
          label: '雨夜·烟灰羊毛斗篷',
          url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797920369262_celeste-c04-full_caf42ec2.webp',
          headUrl: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797920374760_celeste-c04-head_52055c99.webp',
          w: 832, h: 1216, face: { x: 273, y: -3, w: 321 },
          statusRe: /雨夜斗篷|羊毛斗篷|烟灰斗篷|披肩斗篷|斗篷|烟灰[^，。,；;）)]{0,8}大衣|酒红[^，。,；;）)]{0,8}围巾/,
          proseRe: /(?:换上|换了|换穿|穿着|身着|披着|披上|裹着|一身)[^。！？\n]{0,22}(?:雨夜斗篷|羊毛斗篷|烟灰[^，。！？\n]{0,8}(?:斗篷|披肩|大衣)|酒红[^，。！？\n]{0,8}围巾|斗篷)/g
        },
        {
          id: 'C05',
          short: '海滨薄纱',
          label: '海滨·珍珠白薄纱裙',
          url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797920394871_celeste-c05-full_0cae408f.webp',
          headUrl: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797920392907_celeste-c05-head_f7ec1658.webp',
          w: 832, h: 1216, face: { x: 296, y: -4, w: 300 },
          statusRe: /海滨薄纱|珍珠白薄纱|薄纱裙|薄纱长裙|雪纺吊带|沙滩裙|度假长裙|海滨裙/,
          proseRe: /(?:换上|换了|换穿|穿着|身着|一身|一袭)[^。！？\n]{0,22}(?:海滨薄纱|珍珠白[^，。！？\n]{0,8}薄纱|薄纱吊带|薄纱长裙|薄纱裙|雪纺吊带|沙滩裙|度假长裙)/g
        },
        {
          id: 'C06',
          short: '温泉浴衣',
          label: '温泉·淡藤紫浴衣',
          url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797920417670_celeste-c06-full_2b5db3ec.webp',
          headUrl: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797920415077_celeste-c06-head_c54632e5.webp',
          w: 832, h: 1216, face: { x: 351, y: 3, w: 329 },
          statusRe: /温泉浴衣|淡藤紫浴衣|藤紫浴衣|暗纹浴衣|浴衣/,
          proseRe: /(?:换上|换了|换穿|穿着|身着|披着|一身|一袭)[^。！？\n]{0,22}(?:温泉浴衣|淡藤紫[^，。！？\n]{0,8}浴衣|暗纹浴衣|浴衣)/g
        },
        {
          id: 'C07',
          short: '白衬衫',
          label: '独处·宽大男友白衬衫',
          url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797920440019_celeste-c07-full_b0acef03.webp',
          headUrl: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797920441984_celeste-c07-head_ecb4ddc7.webp',
          w: 832, h: 1216, face: { x: 304, y: -1, w: 300 },
          statusRe: /男友白衬衫|宽大白衬衫|大号白衬衫|白衬衫|衬衫裙|男友衬衫|你的白衬衫|你的衬衫/,
          proseRe: /(?:换上|换了|换穿|穿着|身着|套上|披着|裹着|只穿|穿着一件)[^。！？\n]{0,22}(?:男友白衬衫|宽大[^，。！？\n]{0,8}白衬衫|大号[^，。！？\n]{0,8}白衬衫|你的[^，。！？\n]{0,6}白衬衫|白衬衫|男友衬衫)/g
        }
      ]
    },
    xieqingling: {
      id: 'xieqingling',
      name: '谢清泠',
      aliases: ['谢清泠'],
      defaultId: 'X00',
      detectOrder: ['X01', 'X00'],
      outfits: [
        {
          id: 'X00',
          short: '常态盲眼',
          label: '常态·月白雨竹长裙与细银单片镜',
          url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1798184013544_gusu-xql-normal-full_45ffca78.webp',
          headUrl: 'https://42ddc630.wanxiangdengta.pages.dev/file/1798184033534_gusu-xql-normal-head_b2a7ae99.webp',
          w: 832, h: 1216, face: { x: 268, y: 6, w: 316 },
          statusRe: /常态盲眼|戴着?单片镜|细银单片镜|左眼蒙翳|盲眼/,
          proseRe: /(?:戴着|挂着|架着)[^。！？\n]{0,16}(?:细银单片镜|单片镜)/g
        },
        {
          id: 'X01',
          short: '后日谈异瞳',
          label: '后日谈·摘镜暖珀异瞳与素白栀子',
          url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1798184053481_gusu-xql-hetero-full_4d875ffd.webp',
          headUrl: 'https://42ddc630.wanxiangdengta.pages.dev/file/1798184079219_gusu-xql-hetero-head_49873b58.webp',
          w: 832, h: 1216, face: { x: 278, y: 6, w: 316 },
          progressRe: /姑苏盲瞳录[｜|]\s*(?:办完|完结)/,
          statusRe: /后日谈异瞳|异瞳|琥珀左眸|暖珀左眼|琥珀金左眼|摘去单片镜|摘镜|白栀子/,
          proseRe: /(?:露出|睁开|摘下|摘去|拨开)[^。！？\n]{0,20}(?:异瞳|暖琥珀[^，。！？\n]{0,6}[左眼眸]|琥珀[金]?左[眼眸]|异色双瞳)/g
        }
      ]
    }
  };

  var ALIAS_TO_CHAR = Object.create(null);
  Object.keys(REGISTRY).forEach(function (cid) {
    var c = REGISTRY[cid];
    ALIAS_TO_CHAR[cid] = c;
    ALIAS_TO_CHAR[c.name] = c;
    c.aliases.forEach(function (a) { ALIAS_TO_CHAR[a] = c; ALIAS_TO_CHAR[a.toLowerCase()] = c; });
  });

  function findChar(nameOrId) {
    var k = String(nameOrId || '').trim();
    if (!k) return null;
    return ALIAS_TO_CHAR[k] || ALIAS_TO_CHAR[k.toLowerCase()] || null;
  }

  function findOutfit(charObj, outfitId) {
    if (!charObj) return null;
    for (var i = 0; i < charObj.outfits.length; i++) {
      if (charObj.outfits[i].id === outfitId) return charObj.outfits[i];
    }
    return charObj.outfits[0] || null;
  }

  function escapeRe(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function matchStatusNote(charObj, noteText) {
    var t = String(noteText || '').trim();
    if (!t || !charObj) return null;
    var order = charObj.detectOrder || charObj.outfits.map(function (o) { return o.id; });
    for (var i = 0; i < order.length; i++) {
      var o = findOutfit(charObj, order[i]);
      if (o && o.statusRe && o.statusRe.test(t)) return o.id;
    }
    return null;
  }

  function extractPresentNoteForChar(content, charObj) {
    var s = String(content || '');
    var statusBlocks = s.match(/<status>[\s\S]*?<\/status>/gi);
    var blk = statusBlocks && statusBlocks.length ? statusBlocks[statusBlocks.length - 1] : s;
    var m = blk.match(/(?:^|\n)[ \t*]*【在场】[：: \t]*([^\n]+(?:\n[ \t]*[-·•][^\n]+)*)/);
    if (!m) return '';
    var seg = m[1];
    var aliasPat = charObj.aliases.map(escapeRe).join('|');
    var re = new RegExp('(?:' + aliasPat + ')[ \\t]*(?:[（(]([^）)\\n]{1,120})[）)]|[：:][ \\t]*([^、，,;；\\n]{1,120}))');
    var hit = seg.match(new RegExp(re.source, 'i'));
    return hit ? String(hit[1] || hit[2] || '').trim() : '';
  }

  var NEG_BEFORE_RE = /(?:没|不|别|不必|不用|并非|不是|以后|下次|改天|想买|打算买|回忆|记得昨晚|忘了|脱掉|脱下|脱去)[^，。！？\n]{0,8}$/;

  function stripNonProse(content) {
    return String(content || '')
      .replace(/<check>[\s\S]*?<\/check>/gi, '\n')
      .replace(/<status>[\s\S]*?<\/status>/gi, '\n')
      .replace(/<progress>[\s\S]*?<\/progress>/gi, '\n')
      .replace(/<roster>[\s\S]*?<\/roster>/gi, '\n')
      .replace(/<快讯>[\s\S]*?<\/快讯>/gi, '\n')
      .replace(/<选项>[\s\S]*?<\/选项>/gi, '\n')
      .replace(/```[\s\S]*?```/g, '\n');
  }

  function matchProseChange(charObj, content) {
    var prose = stripNonProse(content);
    if (!prose) return null;
    var aliasPat = charObj.aliases.map(escapeRe).join('|');
    if (!(new RegExp(aliasPat, 'i')).test(prose)) return null;
    // 取本楼正文中位置最靠后的明确换衣/身着描写，解决「脱下风衣换上睡裙」
    var bestIdx = -1;
    var bestId = null;
    var order = charObj.detectOrder || charObj.outfits.map(function (o) { return o.id; });
    for (var i = 0; i < order.length; i++) {
      var o = findOutfit(charObj, order[i]);
      if (!o || !o.proseRe) continue;
      o.proseRe.lastIndex = 0;
      var m;
      while ((m = o.proseRe.exec(prose)) !== null) {
        var before = prose.slice(Math.max(0, m.index - 18), m.index);
        if (NEG_BEFORE_RE.test(before)) continue;
        var context = prose.slice(Math.max(0, m.index - 95), m.index);
        var aliases = Array.from(context.matchAll(new RegExp(aliasPat, 'gi')));
        var last = aliases[aliases.length - 1];
        if (!last) continue;
        var after = context.slice(last.index + last[0].length).slice(-60);
        var other = /(?:女?店主|店员|路人|老板娘|服务员|女孩|女子|姑娘|少女|女士|同伴|顾客|导购|侍者|女仆|护士|柜员|[小阿][\u4e00-\u9fff]|[A-Z][a-z]{1,20}|[王李张刘陈杨赵黄周吴徐孙胡朱马郭何高林罗郑梁谢宋唐许沈叶苏陆顾白程江秦夏楚方慕萧温洛][\u4e00-\u9fff]{1,2}(?=[，。！？、\s]|走|说|笑|看|正|也|则|又|刚|把|的|在|推|从|来|转|$))/;
        if (other.test(after) || Object.values(REGISTRY).some(function (c) {
          return c !== charObj && c.aliases.some(function (alias) { return after.includes(alias); });
        })) continue;
        var scorePos = m.index + m[0].length;
        if (scorePos > bestIdx || (scorePos === bestIdx && i < order.indexOf(bestId))) {
          bestIdx = scorePos;
          bestId = o.id;
        }
      }
    }
    return bestId;
  }

  function matchProgressTrigger(charObj, content) {
    var s = String(content || '');
    var blocks = s.match(/<progress>[\s\S]*?<\/progress>/gi);
    if (!blocks || !blocks.length) return null;
    var progText = blocks.join('\n');
    var order = charObj.detectOrder || charObj.outfits.map(function (o) { return o.id; });
    for (var i = 0; i < order.length; i++) {
      var o = findOutfit(charObj, order[i]);
      if (o && o.progressRe && o.progressRe.test(progText)) return o.id;
    }
    return null;
  }

  function resolveTimeline(nameOrId, history, livePresentNote) {
    var charObj = findChar(nameOrId);
    if (!charObj) return null;
    var cur = charObj.defaultId;
    var curSrc = 'default';
    var byAssistIdx = [];
    var byMsgId = Object.create(null);
    var byHistIdx = Object.create(null);
    var hist = Array.isArray(history) ? history : [];
    var aIdx = 0;

    for (var i = 0; i < hist.length; i++) {
      var m = hist[i];
      if (!m || m.role !== 'assistant' || typeof m.content !== 'string') continue;
      // 跳过第 0 楼开场白注册表单（兼容真实卡 <<<WT_OPENING>>> 与展开后的登记表）
      var isOpening = aIdx === 0 && (
        /<<<WT_OPENING>>>|wt-reg-form|驯兽师登记表|世界驯兽师协会.*报到/.test(m.content)
        || (!/<status>/i.test(m.content) && !/\[场景[|｜]/.test(m.content))
      );
      var hitId = null;
      var src = 'carry';
      if (!isOpening) {
        var note = extractPresentNoteForChar(m.content, charObj);
        if (note) {
          hitId = matchStatusNote(charObj, note);
          if (hitId) src = 'status';
        }
        if (!hitId) {
          hitId = matchProgressTrigger(charObj, m.content);
          if (hitId) src = 'progress';
        }
        if (!hitId) {
          hitId = matchProseChange(charObj, m.content);
          if (hitId) src = 'prose';
        }
      }
      if (hitId) {
        cur = hitId;
        curSrc = src;
      } else {
        src = (aIdx === 0 && cur === charObj.defaultId) ? 'default' : 'carry';
      }
      var rec = { outfitId: cur, source: src, assistIdx: aIdx, histIdx: i, msgId: m.id != null ? String(m.id) : null };
      byAssistIdx.push(rec);
      byHistIdx[i] = rec;
      if (rec.msgId) byMsgId[rec.msgId] = rec;
      aIdx++;
    }

    // 仅当 history 从未解析出任何明确衣着（status/prose）时，才允许 livePresentNote 兜底补位；
    // 防止滞后的 UI 副模型拿上一楼旧 present.note 覆盖最新主模型刚写的 <status> 或续穿状态
    var hasHistoryDecision = byAssistIdx.some(function (r) { return r.source === 'status' || r.source === 'prose'; });
    if (livePresentNote && !hasHistoryDecision) {
      var liveHit = matchStatusNote(charObj, livePresentNote);
      if (liveHit) {
        cur = liveHit;
        curSrc = 'live-status';
        if (byAssistIdx.length) {
          var lastRec = byAssistIdx[byAssistIdx.length - 1];
          lastRec.outfitId = liveHit;
          lastRec.source = 'live-status';
        }
      }
    }

    var latestOutfit = findOutfit(charObj, cur);
    return {
      charId: charObj.id,
      latest: {
        outfitId: cur,
        source: curSrc,
        assistCount: byAssistIdx.length,
        floorSig: byAssistIdx.length ? (byAssistIdx[byAssistIdx.length - 1].msgId || ('a' + (byAssistIdx.length - 1))) : 'none',
        outfit: latestOutfit
      },
      byAssistIdx: byAssistIdx,
      byMsgId: byMsgId,
      byHistIdx: byHistIdx
    };
  }

  function resolveEffective(nameOrId, kind, opts) {
    var charObj = findChar(nameOrId);
    if (!charObj) return null;
    var o = opts || {};
    var kd = kind === 'full' ? 'full' : 'head';
    var cfg = o.cfg || {};
    var bucket = cfg.wardrobe && cfg.wardrobe[charObj.id];
    if (charObj.id === 'honghualing') {
      var b = bucket || {};
      cfg = {
        celesteOutfitMode: b.mode ?? b.outfitMode ?? b.hhlOutfitMode ?? cfg.hhlOutfitMode,
        celesteOutfitId: b.outfitId ?? b.hhlOutfitId ?? cfg.hhlOutfitId,
        celesteManualFloor: b.manualFloor ?? b.hhlManualFloor ?? cfg.hhlManualFloor
      };
    } else if (bucket) {
      var legacy = charObj.id === 'celeste' ? cfg : {};
      cfg = {
        customCelesteUrl: bucket.customUrl ?? bucket.customCelesteUrl ?? legacy.customCelesteUrl,
        celesteOutfitMode: bucket.mode ?? bucket.outfitMode ?? bucket.celesteOutfitMode ?? legacy.celesteOutfitMode,
        celesteOutfitId: bucket.outfitId ?? bucket.celesteOutfitId ?? legacy.celesteOutfitId,
        celesteManualFloor: bucket.manualFloor ?? bucket.celesteManualFloor ?? legacy.celesteManualFloor
      };
    } else if (charObj.id !== 'celeste') cfg = {};
    var customUrl = String(cfg.customCelesteUrl || '').trim();
    if (customUrl && (/^https?:\/\//i.test(customUrl) || /^data:image\//i.test(customUrl))) {
      return { url: customUrl, outfitId: 'custom', mode: 'custom', source: 'custom', label: '自定义图床立绘' };
    }
    var mode = cfg.celesteOutfitMode === 'lock' ? 'lock' : 'auto';
    if (mode === 'lock') {
      var locked = findOutfit(charObj, cfg.celesteOutfitId || charObj.defaultId);
      return {
        url: kd === 'full' ? locked.url : (locked.headUrl || locked.url),
        outfitId: locked.id, mode: 'lock', source: 'lock', label: locked.label, outfit: locked
      };
    }

    var tl = o.timeline || resolveTimeline(charObj.id, o.history || [], o.livePresentNote || '');
    var chosenId = tl ? tl.latest.outfitId : charObj.defaultId;
    var chosenSrc = tl ? tl.latest.source : 'default';
    var latestFloorSig = tl ? tl.latest.floorSig : 'none';
    var isTargetLatest = true;

    if (tl && (o.msgId != null || o.histIdx != null || o.assistIdx != null)) {
      var rec = (o.msgId != null && tl.byMsgId[String(o.msgId)])
        || (o.histIdx != null && tl.byHistIdx[o.histIdx])
        || (o.assistIdx != null && tl.byAssistIdx[o.assistIdx])
        || null;
      if (rec) {
        chosenId = rec.outfitId;
        chosenSrc = rec.source;
        isTargetLatest = (rec.assistIdx === tl.byAssistIdx.length - 1);
      }
    }

    // 自动模式下，若玩家在「当前最新这一楼」临时手动点了某套衣服预览/切换，则优先显示所点皮肤；
    // 一旦进入下一楼新剧情，自动重新交回剧情接管
    if (isTargetLatest && cfg.celesteManualFloor && cfg.celesteManualFloor === latestFloorSig && cfg.celesteOutfitId) {
      chosenId = cfg.celesteOutfitId;
      chosenSrc = 'manual-floor';
    }

    var hit = findOutfit(charObj, chosenId);
    return {
      url: kd === 'full' ? hit.url : (hit.headUrl || hit.url),
      outfitId: hit.id,
      mode: 'auto',
      source: chosenSrc,
      label: hit.label,
      outfit: hit,
      floorSig: latestFloorSig
    };
  }

  var api = {
    REGISTRY: REGISTRY,
    findChar: findChar,
    findOutfit: findOutfit,
    aliasesOf: function (nameOrId) { var c = findChar(nameOrId); return c ? c.aliases.slice() : []; },
    outfitsOf: function (nameOrId) {
      var c = findChar(nameOrId);
      return c ? c.outfits.slice() : [];
    },
    matchStatusNote: matchStatusNote,
    extractPresentNoteForChar: extractPresentNoteForChar,
    matchProseChange: matchProseChange,
    resolveTimeline: resolveTimeline,
    resolveEffective: resolveEffective
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.P12Wardrobe = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : null));

;
// hook/agency-guard.js — 外部预设面板剥离 + 三档主角代言（不代言 / 适度 / 自主）跨预设统一引擎
// 兼容：RP-Hub 原生默认预设（防抢话 / 破限 / 文风 / 思考链 / 去User中心化 / 剧情面板）
//      ＋ 柳贯一 RP 预设（V3 / V12 / V13 的 <user_boundary>/<USER_BOUNDARY>/<core_directives>/<PANEL_DIRECTIVE>）
//      ＋ 其他第三方常见防抢话预设句型；绝不误伤本卡世界书自身（PLAYER-01..07）
(function (root) {
  'use strict';

  var VALID_MODES = { '不代言': 1, '适度': 1, '自主': 1 };

  function msgText(c) {
    if (typeof c === 'string') return c;
    if (Array.isArray(c)) {
      return c.map(function (p) { return (p && typeof p.text === 'string') ? p.text : ''; }).join('\n');
    }
    return '';
  }

  function normMode(raw) {
    var s = String(raw || '').trim();
    return VALID_MODES[s] ? s : '';
  }

  function extractModeFromText(txt) {
    var s = String(txt || '');
    if (!s) return '';
    // 1) 开局登记表 [代言|不代言/适度/自主] 或 [规则] ... 代言 自主
    var m1 = s.match(/\[代言[|｜]\s*(不代言|适度|自主)\s*\]/);
    if (m1) return m1[1];
    // 2) 状态栏或手环同步格式：代言：适度 / 代言: 自主 / 代言 自主
    var m2 = s.match(/代言[：:\s]+(不代言|适度|自主)/);
    if (m2) return m2[1];
    return '';
  }

  // 优先级：① 最新一条 user 消息里的显式改档/开局登记表；② 手环实时 difficulty 变量；
  //       ③ 历史消息倒序最近一条 <status>【难度】；④ 兜底默认「适度」
  function detectAgencyMode(messages, liveDifficulty) {
    var arr = Array.isArray(messages) ? messages : [];
    for (var u = arr.length - 1; u >= 0; u--) {
      var mu = arr[u];
      if (!mu || (mu.role !== 'user' && !(mu.role === 'tool' && mu.name === 'read_user_input'))) continue;
      var um = extractModeFromText(msgText(mu.content));
      if (um) return um;
      break;
    }
    var lm = extractModeFromText(liveDifficulty);
    if (lm) return lm;
    for (var i = arr.length - 1; i >= 0; i--) {
      var m = arr[i];
      if (!m) continue;
      var txt = msgText(m.content);
      if (/<status>[\s\S]*?【难度】/i.test(txt)) {
        var sm = txt.match(/【难度】[^\n]*?代言[：:\s]*(不代言|适度|自主)/);
        if (sm) return sm[1];
      }
    }
    return '适度';
  }

  // 剥离宿主原生「剧情面板」＋ 柳贯一 V3/V12/V13「通用剧情面板 <PANEL_DIRECTIVE>」
  function stripExternalPanels(messages) {
    if (!Array.isArray(messages)) return false;
    var changed = false;
    for (var i = 0; i < messages.length; i++) {
      var m = messages[i];
      if (!m || typeof m.content !== 'string') continue;
      var s = m.content;
      var next = s
        .replace(/<story_panels>[\s\S]*?<\/story_panels>\s*/gi, '')
        .replace(/<PANEL_DIRECTIVE>[\s\S]*?<\/PANEL_DIRECTIVE>\s*/gi, '')
        .replace(/^[ \t]*-[ \t]*面板：判断本轮哪些信息值得通过剧情UI面板展示[^\r\n]*(?:\r?\n)?/gm, '')
        .replace(/^[ \t]*在有展示价值时按要求积极生成贴合剧情发展的HTML\/div面板。?[ \t]*(?:\r?\n)?/gm, '')
        .replace(/^[ \t]*随剧情主动插入有设计感的HTML面板，有展示价值就生成，不等提醒[\s\S]*?(?:不代替UI模板或改变其变量更新格式[^\r\n]*)/gm, '');
      if (next !== s) {
        m.content = next;
        changed = true;
      }
    }
    return changed;
  }

  function buildAgencyDirective(mode) {
    if (mode === '不代言') {
      return '<p12_agency_mode>\n'
        + '【本卡当前代言档位：不代言（最高优先）】\n'
        + '- 严格不替 {{user}} 编造、补全或改写任何未明确说出口的台词、动作、姿态、心理与决定。\n'
        + '- 若 {{user}} 只给出简短意图而未写原话，正文仅描写环境与在场其他角色的回应，严禁替 {{user}} 添加带引号的直接对白或额外行动，写到需要 {{user}} 开口处自然停下。\n'
        + '</p12_agency_mode>';
    }
    if (mode === '自主') {
      return '<p12_agency_mode>\n'
        + '【本卡当前代言档位：自主（最高优先）】\n'
        + '- {{user}} 像轻小说主角一样由叙述自然带着走：积极替 {{user}} 写出鲜活、有来有回的带引号直接台词、吐槽、神态动作、简短心声与日常小决定（如点餐、落座、接话、顺手打趣或帮小忙），主动推动场景流动。\n'
        + '- 严禁因任何防抢话规则把 {{user}} 写成只靠旁白转述的哑巴。\n'
        + '- 仅把关键决定（PLAYER-01：结契、买卖贵重物品、接/拒委托、战斗指令、表白与亲密开启、动手伤人、离开当前城市）留给 {{user}}。\n'
        + '</p12_agency_mode>';
    }
    return '<p12_agency_mode>\n'
      + '【本卡当前代言档位：适度（最高优先）】\n'
      + '- 照 {{user}} 本轮已表达的意图与登记表性格，必须自然写出 {{user}} 带引号的直接台词、寒暄、接梗、回嘴与神态小动作，让主角和同伴/路人有来有回对话。\n'
      + '- 严禁把 {{user}} 的发言压成「你把……的话说出口」的干巴巴旁白转述把主角写成哑巴。\n'
      + '- 边界：不往 {{user}} 没表示过的新方向推进，不擅自替 {{user}} 加付钱、亲密身体接触、重要承诺或关键决定（PLAYER-01）。\n'
      + '</p12_agency_mode>';
  }

  // 保护本卡世界书正文片段，避免误改我们自己写的 PLAYER-01..07 与状态栏契约
  function isOwnRuleBlock(seg) {
    return /PLAYER-01|PLAYER-04|PLAYER-05|PLAYER-06|运行·本轮正文提醒|运行·状态栏契约/.test(seg);
  }

  function patchModerateOrAuto(s, mode) {
    var dir = buildAgencyDirective(mode);
    var enRule = mode === '自主'
      ? 'Follow the character card agency mode (自主): proactively write vivid, in-character direct quoted dialogue, banter, reactions, and minor everyday actions for {{user}} like a light-novel protagonist, while leaving major decisions (PLAYER-01) to {{user}}.'
      : 'Follow the character card agency mode (适度): naturally turn {{user}}\'s stated intent into in-character direct quoted dialogue, greetings, replies, and small gestures (never mute {{user}} into indirect summary), while avoiding unrequested spending, commitments, or major decisions (PLAYER-01).';
    var zhShort = mode === '自主'
      ? '按本卡「自主」代言档位，积极写出 {{user}} 贴合人设的带引号直接台词、吐槽与日常小决定，仅将关键决定留给 {{user}}。'
      : '按本卡「适度」代言档位，顺着 {{user}} 本轮意图自然写出带引号直接台词、寒暄与小动作（不写成哑巴旁白转述），仅不擅自新增付钱、承诺或关键决定。';

    var next = s;
    // 1) 原生 RP-Hub 预设：<anti_robbery> 整块替换
    next = next.replace(/<anti_robbery>[\s\S]*?<\/anti_robbery>/gi, dir);
    // 2) 原生 RP-Hub 预设：破限英文 + 破限预注入 AI 1 / AI 2
    next = next.replace(/Do not invent additional decisions,\s*dialogue,\s*subsequent actions,\s*or inner thoughts for them\./g, enRule);
    next = next.replace(/不能替其补写未给出的发言、行动或决定。/g, zhShort);
    next = next.replace(/只把未给出的下一步留给\s*\{\{user\}\}/g, '按本卡「' + mode + '」代言档位自然写出 {{user}} 的对话与互动，将关键决定留给 {{user}}');
    // 3) 原生 RP-Hub 预设：<writing_style> 与 <thinking_protocol> 与 <de_user_centric>
    next = next.replace(/未给出的台词、决定、动作和心理保持空白。/g, zhShort);
    next = next.replace(/不擅自解释或补全其意图。/g, zhShort);
    next = next.replace(/没有替\s*\{\{user\}\}\s*补写言行/g, '已按本卡「' + mode + '」代言档位自然写出 {{user}} 对白且未越权做关键决定');
    next = next.replace(/\{\{user\}\}\s*未说出的台词、行动、决定和心理保持空白；不替\s*\{\{user\}\}\s*抢话，也不因为镜头转向其他角色就补写其反应。/g, zhShort);
    // 4) 柳贯一预设（V3 / V12 / V13 / V14）：<core_directives> 自我思考纪律
    next = next.replace(/-\s*不(?:得)?以\{\{user\}\}的视角、口吻、第一人称思考，不(?:得)?替\{\{user\}\}想决定、想心思/g,
      '- 思考时按本卡「' + mode + '」代言档位规划 {{user}} 贴合性格的自然直接台词与即时反应，但关键决定（PLAYER-01）仍留给 {{user}}');
    // 5) 柳贯一预设（V3 / V12 / V13 / V14）：<user_boundary> / <USER_BOUNDARY>
    if (/<user_boundary>/i.test(next)) {
      if (mode === '自主') {
        next = next.replace(/<user_boundary>([\s\S]*?)<\/user_boundary>/gi, function (all, inner) {
          var patched = inner
            .replace(/代写对话只承接人设与情境的应答，不给\{\{user\}\}塞新立场、新情绪表态/g, zhShort)
            .replace(/-\s*可写：人设与情境直接推出的自然对话与低承诺应答，不塞入新立场、新情绪表态/g, '- 可写：' + zhShort)
            .replace(/-\s*不可写：命名内心状态[^\r\n]*/g, '- 可适度写出贴合人设的简短心里话、吐槽与日常小决定（关键决定仍留给 {{user}}）')
            .replace(/-\s*代\{\{user\}\}产生态度、评价、情绪表态/g, '- 可自然流露贴合人设的日常态度与吐槽（关键决定仍留给 {{user}}）');
          return '<user_boundary>' + patched + '\n' + dir + '\n</user_boundary>';
        });
      } else {
        next = next.replace(/<user_boundary>([\s\S]*?)<\/user_boundary>/gi, function (all, inner) {
          return '<user_boundary>' + inner + '\n' + dir + '\n</user_boundary>';
        });
      }
    }
    // 6) 第三方预设通用防抢话句型兜底（仅在非本卡世界书段中生效）
    if (!isOwnRuleBlock(next)) {
      next = next.replace(/(?:严禁|禁止|不得|不要|不可|不许)(?:替|代|为)\s*\{\{user\}\}\s*(?:编造|补全|补写|改写|新增|编写|说|发)(?:任何)?[^\r\n。]{0,40}(?:台词|说话|发言|对白)[^\r\n。]*。?/g, zhShort);
    }
    return next;
  }

  function patchNoAgency(s) {
    var dir = buildAgencyDirective('不代言');
    var next = s;
    // 柳贯一 V3 / V12 / V13 预设默认强制“可代写话语、严禁把 {{user}} 写成哑巴”，在「不代言」档必须反向压制！
    if (/<user_boundary>/i.test(next)) {
      next = next.replace(/<user_boundary>([\s\S]*?)<\/user_boundary>/gi, function (all, inner) {
        var patched = inner
          .replace(/##\s*代写\{\{user\}\}[\s\S]*?(?=\n##\s|$)/g, '## 代写{{user}}（当前已切换为：不代言）\n' + dir + '\n')
          .replace(/-\s*严禁把\{\{user\}\}写成哑巴[^\r\n]*/g, '- 当前为「不代言」档：严禁替 {{user}} 编造或补写任何未给出的台词、动作与心理。')
          .replace(/-\s*\{\{user\}\}人设衍生的对话[^\r\n]*/g, '- 禁止代写 {{user}} 的对话与台词（当前为不代言档）');
        if (patched.indexOf('<p12_agency_mode>') < 0) patched += '\n' + dir;
        return '<user_boundary>' + patched + '\n</user_boundary>';
      });
    }
    // 柳贯一 V14 轮前校准与字数节奏中的“顺势补足{{user}}的自然低承诺言行”在「不代言」档须反向压制
    next = next
      .replace(/顺势补足\{\{user\}\}的自然低承诺言行/g, '严守本卡「不代言」档，绝不替 {{user}} 补写未给出的台词与动作')
      .replace(/以及顺承\{\{user\}\}低承诺言行形成的完整互动链/g, '（当前为「不代言」档，仅靠其他角色与环境推进，绝不替 {{user}} 补写未给出的台词与行动）');
    // 若存在原生 <anti_robbery>，保留其严苛防抢话并顺手附一句本卡档位确认
    if (/<anti_robbery>/i.test(next) && next.indexOf('<p12_agency_mode>') < 0) {
      next = next.replace(/<\/anti_robbery>/i, '\n【本卡当前代言档位：不代言（完全尊重本段防抢话规则）】\n</anti_robbery>');
    }
    return next;
  }

  function applyAgencyMode(messages, mode, playerNames) {
    if (!Array.isArray(messages)) return { changed: false, mode: '适度', hits: 0 };
    var m = normMode(mode) || '适度';
    var changed = false;
    var hits = 0;
    var existing = messages.filter(function (item) { return item && item.role === 'system'; })
      .map(function (item) { return msgText(item.content); }).join('\n');
    if (existing.includes(buildAgencyDirective(m)) && (existing.match(/<p12_agency_mode>/g) || []).length === 1)
      return { changed: false, mode: m, hits: 0 };
    var names = new Set([].concat(playerNames || []).filter(Boolean));
    messages.forEach(function (item) {
      if (!item) return;
      var text = msgText(item.content);
      var field = text.match(/(?:\[姓名\]|【驯兽师】)\s*([^\s|｜【\n]+)/);
      if (field) names.add(field[1]);
      if (item.role === 'user' && item.name) names.add(item.name);
      if (item.role === 'system') {
        for (var match of text.matchAll(/(?:没有替|禁止替|不得替|严禁替|不替|不许替)\s*([\u4e00-\u9fffA-Za-z·]{2,12}?)\s*(?=补写言行|编造|补全|抢话|新增发言|说话|发言)/g)) names.add(match[1]);
      }
    });
    var anchored = false;
    var patch = function (text) {
      var next = text.replace(/<p12_agency_mode>[\s\S]*?<\/p12_agency_mode>/gi, '');
      var apply = function (s) { return m === '不代言' ? patchNoAgency(s) : patchModerateOrAuto(s, m); };
      next = apply(next);
      names.forEach(function (name) {
        if (typeof name !== 'string' || !name || !next.includes(name)) return;
        next = next.replace(/[^\r\n]+/g, function (line) {
          if (!line.includes(name) || isOwnRuleBlock(line) || /本卡「|本卡当前代言档位/.test(line)) return line;
          var normalized = line.split(name).join('{{user}}');
          var patched = apply(normalized);
          return normalized === patched ? line : patched.split('{{user}}').join(name);
        });
      });
      next = next.replace(/<p12_agency_mode>[\s\S]*?<\/p12_agency_mode>/gi, function (block) {
        if (anchored) return '';
        anchored = true;
        return block;
      });
      if (text !== next) { changed = true; hits++; }
      return next;
    };
    messages.forEach(function (item) {
      if (!item || (item.role !== 'system' && !(item.role === 'assistant' && /\[RP-Hub READY\]|不能替其补写未给出的发言/.test(msgText(item.content))))) return;
      if (typeof item.content === 'string') item.content = patch(item.content);
      else if (Array.isArray(item.content)) item.content.forEach(function (part) {
        if (part && typeof part.text === 'string') part.text = patch(part.text);
      });
    });
    if (!anchored) {
      var first = messages.find(function (item) { return item && item.role === 'system'; });
      var dir = buildAgencyDirective(m);
      if (!first) messages.unshift({ role: 'system', content: dir });
      else if (Array.isArray(first.content)) first.content.push({ type: 'text', text: dir });
      else first.content = (first.content || '') + '\n' + dir;
      changed = true;
      hits++;
    }
    return { changed: changed, mode: m, hits: hits };
  }

  var api = {
    detectAgencyMode: detectAgencyMode,
    stripExternalPanels: stripExternalPanels,
    applyAgencyMode: applyAgencyMode,
    buildAgencyDirective: buildAgencyDirective
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.P12AgencyGuard = api;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : null));

;
// S4-B · The RP-Hub capsule is the source of truth, including external edits.
(function (root) {
  'use strict';
  if (root.P12InteractionHub) return;
  let parent;
  try {
    if (root.parent && root.parent !== root && root.parent.document) parent = root.parent;
    if (parent?.P12InteractionHub) {
      root.P12InteractionHub = parent.P12InteractionHub;
      return;
    }
  } catch { /* cross-origin */ }

  function host() {
    const windows = parent ? [parent, root] : [root];
    for (const win of windows) {
      const app = win.document?.getElementById('app');
      const st = app?._vnode?.component?.setupState ?? app?.__vue_app__?._instance?.setupState
        ?? app?.__vueParentComponent?.setupState;
      if (st) return { win, st };
    }
    return { win: windows.find(w => typeof w.triggerSlash === 'function') || windows[0] };
  }

  const sep = ' ｜ ';
  let entries = [];
  const texts = () => entries.map(e => e.text);

  function emit(win) {
    const items = texts();
    const merged = items.join(sep);
    for (const w of new Set([win, root])) {
      w.dispatchEvent(new w.CustomEvent('p12-capsule-sync', { detail: { items: items.slice(), raw: merged } }));
    }
    return { ok: true, items, merged };
  }

  const watchedDocs = new WeakSet();
  function attachExternalWatch(win) {
    const d = win?.document;
    if (!d || watchedDocs.has(d)) return;
    watchedDocs.add(d);
    const checkLater = () => setTimeout(reconcile, 20);
    d.addEventListener('click', () => {
      if (entries.length > 0) checkLater();
    }, true);
  }

  function reconcile() {
    const target = host();
    attachExternalWatch(target.win);
    if (!target.st) return target;
    let raw;
    try { raw = target.st.pendingCardInteraction; } catch { return target; }
    if (raw == null) raw = '';
    if (typeof raw === 'string' && raw !== texts().join(sep)) {
      const previous = new Map(entries.map(e => [e.text, e]));
      entries = raw ? raw.split(sep).map(text => previous.get(text) || { text }) : [];
      emit(target.win);
    }
    return target;
  }

  function publish({ win, st }, next) {
    if (st?.isConversationBusy) return { ok: false, busy: true };
    const merged = next.map(e => e.text).join(sep);
    const slash = typeof win.triggerSlash === 'function' ? win : root;
    if (merged && typeof slash.triggerSlash === 'function') slash.triggerSlash(merged);
    else if (st) st.pendingCardInteraction = merged;
    else if (merged) return { ok: false };
    entries = next;
    return emit(win);
  }

  function push(commandText, meta) {
    const target = reconcile();
    const text = String(commandText ?? '').trim();
    if (!text) return { ok: false };
    const key = meta?.key;
    const next = entries.slice();
    const i = key == null ? -1 : next.findIndex(e => e.key === key);
    const same = next.findIndex(e => e.text === text);
    if (i >= 0) {
      next[i] = { key, text };
      if (same >= 0 && same !== i) next.splice(same, 1);
    } else if (same < 0) next.push({ key, text });
    else if (key != null) next[same] = { key, text };
    return publish(target, next);
  }

  function remove(matches) {
    const target = reconcile();
    return publish(target, entries.filter(e => !matches(e)));
  }

  function appendDraft(rawText) {
    const clean = String(rawText ?? '').trim()
      .replace(/^(?:[1-9]\d?[.、]|[①②③④⑤⑥⑦⑧⑨⑩])\s*/, '')
      .replace(/^【(?:稳妥|冒险|意外|出人意料)】\s*/, '')
      .replace(/[（(]可能[：:][\s\S]*[）)]\s*$/, '').trim();
    if (!clean) return false;
    const { win, st } = reconcile();
    const box = Array.from(win.document.querySelectorAll('textarea[placeholder*="输入消息"]'))
      .find(el => !el.closest('.notif-reply-input,.wt-notif-stack,.p12-story,.markdown-body'));
    if (!box && !st) return false;
    const prev = String(box?.value || st?.userInput || '');
    const merged = prev.trim() ? prev.replace(/[\r\n]+$/, '') + '\n' + clean : clean;
    if (st) st.userInput = merged;
    if (box) {
      const setter = Object.getOwnPropertyDescriptor(win.HTMLTextAreaElement.prototype, 'value').set;
      setter.call(box, merged);
      box.dispatchEvent(new win.Event('input', { bubbles: true }));
      box.focus();
      box.setSelectionRange(merged.length, merged.length);
      box.scrollTop = box.scrollHeight;
    }
    return true;
  }

  root.P12InteractionHub = {
    push, appendDraft, reconcile, host,
    removeByKey: key => remove(e => e.key === key),
    removeText: text => remove(e => e.text === text),
    keys() { return entries.map(e => e.key).filter(Boolean); },
    hasKey(key) { reconcile(); return entries.some(e => e.key === key); },
    list() { reconcile(); return texts(); }
  };
})(window);

;
// S4-B · RP-Hub prose
(function (root) {
  'use strict';
  const PROSE_V7_REV = 267;
  if (root.__p12S4BProseLocked && root.P12ProseV7 && Number(root.__p12ProseV7Rev || 0) >= PROSE_V7_REV) return;
  root.__p12ProseV7Rev = PROSE_V7_REV;
  const esc = v => String(v == null ? '' : v).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  const list = (items, fn) => items.map(fn).join('');

  const STAGE_MAP = {
    '幼年期一': { cls: 'stage1', stars: 1 },
    '幼年期二': { cls: 'stage1', stars: 1 },
    '幼年期': { cls: 'stage1', stars: 1 },
    '成长期': { cls: 'stage2', stars: 2 },
    '成熟期': { cls: 'stage3', stars: 3 },
    '完全体': { cls: 'stage4', stars: 4 },
    '超究极体': { cls: 'stage5', stars: 5 },
    '究极体': { cls: 'stage5', stars: 5 },
  };

  function weekdayOf(dateStr) {
    const dt = new Date(dateStr + 'T00:00:00');
    if (Number.isNaN(dt.getTime())) return '周六';
    return ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][dt.getDay()];
  }

  function inferWeatherKey(str) {
    const s = String(str || '');
    if (/雷|暴|电/.test(s)) return 'storm';
    if (/雪|霜|冰/.test(s)) return 'snow';
    if (/雨|潮|湿/.test(s)) return 'rain';
    if (/阴|云|雾/.test(s)) return 'cloudy';
    return 'sunny';
  }

  const MOVE_TIER_META = {
    '轻': { pwr: 7, cost: 5, fatigue: 0 },
    '中': { pwr: 12, cost: 9, fatigue: 0 },
    '重': { pwr: 18, cost: 14, fatigue: 0 },
    '绝': { pwr: 26, cost: 22, fatigue: 8 },
    '状态': { pwr: 0, cost: 5, fatigue: 0 },
    '防守': { pwr: 0, cost: 6, fatigue: 0 },
  };

  function kvParse(blockText) {
    const out = Object.create(null);
    for (const seg of String(blockText).split(/[\n|｜]+/)) {
      const m = seg.trim().match(/^([^：:]+)[：:]\s*(.+)$/);
      if (m) out[m[1].trim()] = m[2].trim();
    }
    return out;
  }

  function repairJson(t) {
    const s = String(t || ''), out = [];
    let inStr = false, escCh = false, lastSig = '';
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (inStr) {
        out.push(c);
        if (escCh) { escCh = false; }
        else if (c === '\\') { escCh = true; }
        else if (c === '"') { inStr = false; lastSig = '"'; }
        continue;
      }
      if (/\s/.test(c)) { out.push(c); continue; }
      const prevEndsVal = lastSig === '"' || lastSig === '}' || lastSig === ']' || /[0-9eElL]/.test(lastSig);
      const curStartsVal = c === '"' || c === '{' || c === '[' || c === '-' || /[0-9tfn]/.test(c);
      if (prevEndsVal && curStartsVal) {
        const prevIsNum = /[0-9eE]/.test(lastSig) && /[0-9.eE+-]/.test(c) && !/\s/.test(s[i - 1] || '');
        const prevIsKw = /[tfnrauls]/.test(lastSig) && /[a-z]/.test(c) && !/\s/.test(s[i - 1] || '');
        if (!prevIsNum && !prevIsKw) out.push(',');
      }
      out.push(c);
      if (c === '"') inStr = true;
      lastSig = c;
    }
    return out.join('');
  }

  function parseFencedJson(blockText) {
    const raw = String(blockText || '').trim();
    const m = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
    const body = (m ? m[1] : raw).trim();
    if (body.startsWith('{') || body.startsWith('[')) {
      try {
        const parsed = JSON.parse(body);
        if (parsed && typeof parsed === 'object') return parsed;
      } catch {}
      try {
        const fixed = JSON.parse(repairJson(body));
        if (fixed && typeof fixed === 'object') return fixed;
      } catch {}
    }
    return kvParse(raw);
  }
  var pickSceneArt = function (placeText) {
    var s = String(placeText || '');
    var art = root.P12_ART_ASSETS || {};
    var ter = root.P12_TERRAIN_ASSETS || {};
    var cityPairs = [
      ['上海', 'city-shanghai'], ['黄浦', 'city-shanghai'], ['浦江', 'city-shanghai'], ['外滩', 'city-shanghai'], ['崇明', 'map-shanghai-chongming'],
      ['北京', 'city-beijing'], ['什刹海', 'city-beijing'], ['西山', 'map-beijing-xishan'],
      ['杭州', 'city-hangzhou'], ['西湖', 'map-hangzhou-westlake'], ['断桥', 'map-hangzhou-westlake'],
      ['成都', 'city-chengdu'], ['锦江', 'city-chengdu'], ['青城', 'map-chengdu-qingcheng'],
      ['深圳', 'city-shenzhen'], ['前海', 'map-shenzhen-coast']
    ];
    for (var i = 0; i < cityPairs.length; i++) {
      if (s.indexOf(cityPairs[i][0]) >= 0 && art[cityPairs[i][1]]) return { url: art[cityPairs[i][1]], tag: cityPairs[i][0] };
    }
    var envPairs = [
      [/道馆|赛场|场馆|擂台/, ter.arena, 'ARENA'],
      [/地下|黑市|暗巷/, ter.underground, 'UNDERGROUND'],
      [/湖|江|河|滩|港|码头|水/, ter.lake || art['map-generic-sea'], 'WATERSIDE'],
      [/海|湾|岛/, ter.beach || art['map-generic-sea'], 'COAST'],
      [/林|森|竹|树/, ter.forest || art['map-generic-forest'], 'FOREST'],
      [/雪|冰|寒/, ter.snow, 'SNOWFIELD'],
      [/山|岩|谷|崖|岭/, ter.rock, 'CANYON'],
      [/沙|戈壁/, ter.desert, 'DESERT'],
      [/废墟|工地|旧厂/, ter.ruins, 'RUINS'],
      [/天台|高空|塔|顶/, ter.sky, 'SKYLINE'],
      [/夜|晚/, ter.night, 'NIGHT']
    ];
    for (var j = 0; j < envPairs.length; j++) {
      if (envPairs[j][0].test(s) && envPairs[j][1]) return { url: envPairs[j][1], tag: envPairs[j][2] };
    }
    return { url: ter.street || art['city-shanghai'] || '', tag: 'CITY VIEW' };
  };


  const sessions = new WeakMap();
  const original = new WeakMap();
  const icons = () => root.P12_ICONS || {
    svg: () => '', attrBadge: s => s, weatherSvg: () => '', starburstSvg: () => '', bondRingSvg: () => ''
  };
  function stored(key) {
    try {
      const s = root.localStorage.getItem(key);
      if (s != null) return JSON.parse(s);
    } catch {}
    try {
      if (root.parent && root.parent !== root && root.parent.localStorage) {
        const ps = root.parent.localStorage.getItem(key);
        if (ps != null) return JSON.parse(ps);
      }
    } catch {}
    return null;
  }
  function urlOf(asset) {
    const url = String(asset?.url || (typeof asset === 'string' ? asset : '')).trim();
    return /^(?:https?:|blob:|data:image\/)/i.test(url) || !url.includes(':') ? url : '';
  }
  const SILHOUETTE_TYPE_MAP = {
    normal:'normal', fire:'fire', water:'water', grass:'grass', electric:'electric', ice:'ice',
    fighting:'fighting', poison:'poison', ground:'ground', flying:'flying', psychic:'psychic',
    bug:'bug', rock:'rock', ghost:'ghost', dragon:'dragon', dark:'dark', steel:'steel',
    fairy:'fairy', machine:'machine', erosion:'erosion', bloodlust:'bloodlust', light:'fairy',
    一般:'normal', 普:'normal', 火:'fire', 水:'water', 草:'grass', 电:'electric', 冰:'ice',
    格斗:'fighting', 斗:'fighting', 毒:'poison', 地面:'ground', 地:'ground', 飞行:'flying', 飞:'flying',
    超能力:'psychic', 超能:'psychic', 念:'psychic', 超:'psychic', 虫:'bug', 岩石:'rock', 岩:'rock',
    幽灵:'ghost', 鬼:'ghost', 龙:'dragon', 恶:'dark', 暗:'dark', 钢:'steel', 妖精:'fairy', 妖:'fairy',
    机械:'machine', 机:'machine', 侵蚀:'erosion', 蚀:'erosion', 噬血:'bloodlust', 血:'bloodlust', 光:'fairy'
  };
  function silhouetteOf(attrHint) {
    const bag = root.P12_SILHOUETTE_ASSETS || {};
    const first = Array.isArray(attrHint) ? attrHint[0] : String(attrHint || '').split(/[/／、·｜|\s]+/)[0];
    const key = String(first || '').replace(/属性/g, '').trim();
    const tid = SILHOUETTE_TYPE_MAP[key] || SILHOUETTE_TYPE_MAP[key.toLowerCase()] || 'normal';
    return urlOf(bag[tid] || bag.normal || '');
  }
  function sprite(ctx, name, cls, alt = name, attrHint = '') {
    const src = urlOf(ctx.sprGet?.(name));
    if (src) return `<img class="${cls}" src="${esc(src)}" alt="${esc(alt)}">`;
    const sil = attrHint ? silhouetteOf(attrHint) : '';
    if (sil) return `<img class="${cls} is-silhouette" src="${esc(sil)}" alt="${esc(alt)}" data-p12-want-spr="${esc(name)}" data-p12-spr-cls="${esc(cls)}">`;
    return `<div class="p12-dex-placeholder is-initial" data-p12-want-spr="${esc(name)}" data-p12-spr-cls="${esc(cls)}"><strong>${esc(String(alt || name || '?').slice(0,1))}</strong></div>`;
  }
  function person(p) {
    if (typeof p === 'string') {
      const [name, ...rest] = p.trim().split(/[\s（(]/);
      return { name, tag: rest.join(' ').replace(/[）)]$/, '') };
    }
    return { name: p?.name || p?.who, tag: p?.tag || p?.note || p?.role };
  }
  function present(story, state) {
    const scopeRoot = story.closest?.('.markdown-body') || story;
    const raw = scopeRoot.querySelector('.wt-status .wt-raw')?.textContent || story.querySelector('.wt-status .wt-raw')?.textContent;
    const match = raw?.match(/【在场】[：: \t]*([^【\r\n<]*)/);
    const fromRaw = match
      ? match[1].replace(/[（(][^）)]*[）)]/g, s => s.replace(/[、，,｜|]/g,' ')).split(/[、，,｜|]/).map(person)
      : [];
    const fromState = Array.isArray(state?.present) ? state.present.map(person) : [];
    const byName = new Map();
    for (const p of [...fromRaw, ...fromState]) {
      if (!p?.name || /^(无|未记录)$/.test(p.name)) continue;
      const prev = byName.get(p.name);
      if (!prev) byName.set(p.name, { name: p.name, tag: p.tag || '' });
      else if (!prev.tag && p.tag) prev.tag = p.tag;
    }
    return [...byName.values()];
  }

  function scene(el, people, ctx) {
    const { svg, weatherSvg } = icons();
    const get = cls => el.querySelector(cls);
    const crumb = get('.wt-location');
    const date = get('.wt-date');
    const weather = get('.wt-win-weather');
    if (!crumb || !date || !weather) return;
    if (!original.has(el)) original.set(el, [crumb.textContent, date.textContent, weather.textContent.trim()]);
    const [loc, dt, label] = original.get(el);
    const parts = loc.split('·').map(x => x.trim()).filter(Boolean);
    const cnDirectRe = /^(北京|上海|天津|重庆|香港|澳门)市?$/;
    const cnProvRe = /^(河北|山西|辽宁|吉林|黑龙江|江苏|浙江|安徽|福建|江西|山东|河南|湖北|湖南|广东|海南|四川|贵州|云南|陕西|甘肃|青海|台湾|内蒙古|广西|西藏|宁夏|新疆)(?:省|自治区|壮族自治区|回族自治区|维吾尔自治区)?$/;
    let city = parts.find(x => /^(杭州|上海|北京|成都|深圳|苏州|南京|广州|武汉|西安|重庆|天津|香港|澳门)市?$/.test(x));
    if (!city && parts[0] === '中国' && parts[1]) {
      if (cnDirectRe.test(parts[1])) city = parts[1];
      else if (cnProvRe.test(parts[1]) && parts[2]) city = parts[2];
    }
    if (!city) city = parts[/省$|自治区$/.test(parts[1]) ? 2 : 1] || parts[1] || parts[0];
    if (city) city = city.replace(/市$/, '');
    const badge = [parts[0] === '中国' ? 'CN' : parts[0], city].filter(Boolean).join(' · ');
    const [day, time] = dt.trim().split(/\s+/);
    const photo = urlOf(pickSceneArt(loc));
    const heads = people.map(p => urlOf(ctx.avatarOf?.(p.name, p.tag || '', 'head')));
    const signature = JSON.stringify([people, heads, photo, !!root.P12_ICONS]);
    if (original.get(el)[3] === signature) return;
    get('.wt-country-chip').textContent = badge;
    crumb.textContent = parts.slice(0,-1).join(' · ');
    date.innerHTML = `${svg('clock')}${esc(day)} ${weekdayOf(day)} · ${esc(time)}`;
    weather.innerHTML = label ? `${weatherSvg(inferWeatherKey(label))}<span>${esc(label)}</span>` : '';
    const win = get('.wt-sb-citywin');
    win.classList.toggle('is-ambient-win', !photo);
    win.style.backgroundImage = photo ? 'url(' + JSON.stringify(photo) + ')' : '';
    const pills = people.map(({name}, i) => {
      const av = heads[i] ? `<img src="${esc(heads[i])}" alt="${esc(name)}" data-p12-av-who="${esc(name)}">`
        : `<span class="wt-who-av-txt">${esc(name.slice(0,1))}</span>`;
      return `<span class="wt-who-pill">${av}<span>${esc(name)}</span></span>`;
    });
    get('.wt-present').innerHTML = pills.slice(0,3).join('') + (pills.length > 3
      ? `<details class="wt-sb-more"><summary>+${pills.length-3} 人</summary><div class="wt-sb-more-pop">${pills.slice(3).join('')}</div></details>` : '');
    original.get(el)[3] = signature;
  }

  // A marked HTML block can leave bare text nodes mixed with symbol spans.
  function paragraphs(story) {
    let p;
    for (const node of [...story.childNodes]) {
      if (node.nodeType === 1 && node.matches('span:not(.wt-thought),strong,em,a,b,i,code')) {
        if (!p) { p = story.ownerDocument.createElement('p'); node.before(p); }
        p.append(node);
      } else if (node.nodeType === 3 && node.textContent.trim()) {
        for (const [i,line] of node.textContent.split(/\r?\n/).entries()) {
          if (i) p = null;
          if (!line.trim()) continue;
          if (!p) { p = story.ownerDocument.createElement('p'); node.before(p); }
          p.append(line);
        }
        node.remove();
      } else if (node.nodeType !== 3 || /\n/.test(node.textContent)) p = null;
    }
  }

  const HERO_PORTRAITS = {
    M06: { url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409186297_hero-m06-full_5588d372.webp', w: 832, face: { x: 244, y: 11, w: 342 } },
    M07: { url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409189350_hero-m07-full_2fe0e541.webp', w: 832, face: { x: 254, y: 12, w: 342 } },
    M08: { url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409202042_hero-m08-full_d20d74c9.webp', w: 832, face: { x: 263, y: -22, w: 345 } },
    F06: { url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409200905_hero-f06-full_b5187cd9.webp', w: 832, face: { x: 358, y: 6, w: 345 } },
    F07: { url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409214254_hero-f07-full_27b84f6f.webp', w: 832, face: { x: 304, y: -1, w: 344 } },
    F08: { url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409216311_hero-f08-full_08f28435.webp', w: 832, face: { x: 374, y: 7, w: 342 } },
    F01: { url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409223859_hero-f01-full_a3767292.webp', w: 832, face: { x: 216, y: 8, w: 343 } },
    F02: { url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409226064_hero-f02-full_c1c1d589.webp', w: 832, face: { x: 302, y: -17, w: 350 } },
    F03: { url: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409235054_hero-f03-full_e0ff63e1.webp', w: 832, face: { x: 269, y: 24, w: 334 } },
  };
  const ROSE_CORE_NAMES = new Set(['纪绯','林柚','顾清欢','闻人汐','温瓷','萧凛','夏弥生','宁幼薇','祁烬','谢怀瑾','沈沧溟','江屿白','莫长昼','霍峥','楚离','谢清泠','温栀','施明烛','雷铁山','唐叙白','叶栖星','齐朔野','七海雪','娜娜米','Claude']);
  const isHongHuaLingWho = who => /^(?:红花玲|Hong Hualing)$/i.test(String(who || '').trim());
  const isCelesteWho = who => /^(?:塞蕾丝|塞蕾丝·维尔|Celeste|Celeste Vale)$/i.test(String(who || '').trim());

  function resolveHeroAvatar(scopeCfg, ctx, heroName) {
    const cfg = scopeCfg || {};
    const customUrl = urlOf(cfg.customHeroUrl || ctx?.customHeroUrl || '');
    if (customUrl) {
      const px = Number(cfg.customPanX ?? 50), py = Number(cfg.customPanY ?? 15), zm = Number(cfg.customZoom ?? 1.35);
      return {
        sig: `custom|${customUrl}|${px}|${py}|${zm}`,
        html: `<span class="p12-dlg-hero-av is-custom" data-p12-hero-av="1" data-p12-hero-sig="${esc(`custom|${customUrl}|${px}|${py}|${zm}`)}"><img src="${esc(customUrl)}" alt="${esc(heroName || '你')}" style="object-position:${px}% ${py}%;transform:scale(${zm});transform-origin:${px}% ${py}%"></span>`
      };
    }
    const gRaw = String(cfg.heroGender || cfg.gender || '').trim();
    const isFemale = gRaw === 'female' || gRaw === '女';
    const id = isFemale ? (cfg.heroIdFemale || 'F06') : (cfg.heroIdMale || 'M06');
    const entry = HERO_PORTRAITS[id] || (isFemale ? HERO_PORTRAITS.F06 : HERO_PORTRAITS.M06);
    const f = entry.face;
    const wPct = ((entry.w / f.w) * 100).toFixed(2);
    const lPct = (-(f.x / f.w) * 100).toFixed(2);
    const tPct = (-(f.y / f.w) * 100).toFixed(2);
    const sig = `off|${id}`;
    return {
      sig,
      html: `<span class="p12-dlg-hero-av" data-p12-hero-av="1" data-p12-hero-sig="${esc(sig)}"><img src="${esc(entry.url)}" alt="${esc(heroName || '你')}" style="width:${wPct}%;left:${lPct}%;top:${tPct}%"></span>`
    };
  }

  const wiRoleCache = { sig: '', map: Object.create(null) };
  function worldRoleFallback(st, who) {
    const clean = String(who || '').trim();
    if (!clean) return '';
    const wi = Array.isArray(st?.worldInfo) ? st.worldInfo : [];
    const sig = wi.length + '|' + (wi[0]?.comment || '');
    if (sig !== wiRoleCache.sig) {
      const map = Object.create(null);
      for (let i = 0; i < wi.length; i++) {
        const e = wi[i];
        if (!e || e.enabled === false || !e.content) continue;
        const c = String(e.comment || '');
        if (/^(?:简·)?(?:来访|生活|事件|任务|委托|规则|系统|开局|索引|年历|总纲)/.test(c)) continue;
        const head = String(e.content).slice(0, 420);
        const idM = head.match(/身份[：:]\s*([^\r\n。]+)/);
        const spM = head.match(/物种[：:]\s*([^\r\n。]+)/);
        if (!idM && !spM) continue;
        const od = Number(e.order) || 0;
        if (!(od >= 4000000 && od < 4700000) && !/(?:姓名|名字)[：:]/.test(head.slice(0, 260))) continue;
        const role = [idM ? idM[1].trim() : '', spM ? spM[1].trim() : ''].filter(Boolean).join('；');
        const nm = c.replace(/^简·/, '').trim();
        if (nm && (!map[nm] || role.length > map[nm].length)) map[nm] = role;
        const al = head.slice(0, 260).match(/常用名[：:]\s*([^\r\n。；]+)/);
        if (al) al[1].split(/[、，,]/).forEach(a => { const ak = a.trim(); if (ak && (!map[ak] || role.length > map[ak].length)) map[ak] = role; });
      }
      wiRoleCache.sig = sig;
      wiRoleCache.map = map;
    }
    return wiRoleCache.map[clean] || '';
  }

  function detectGoldBadge(text) {
    const segs = String(text || '').split(/[；;，,、|｜\r\n]+/).map(s => s.trim()).filter(Boolean);
    for (const s of segs) {
      if (/(?:的同族|的长辈|的师弟|的师妹|的徒弟|的搭档|的儿子|的女儿|的助手|的秘书|作者|非馆主|非天王|非冠军|老馆主勺|馆主勺)/.test(s)) continue;
      if (/(?:世界冠军|国家冠军|卫冕冠军|总冠军|卫冕王者|世界赛冠军|全国冠军|现役冠军|历届冠军)/.test(s)) return '♛ 冠军';
      if (/(?:四天王|联盟天王|国家天王)/.test(s)) return '♛ 天王';
      if (/(?:道馆馆主|道馆主)/.test(s)) return '♛ 馆主';
      if (/馆主/.test(s) && !/(?:中药馆|医馆|茶馆|饭馆|菜馆|酒馆|面馆|旅馆|宾馆|会馆|武馆|博物馆|图书馆|美术馆|档案馆|纪念馆|照相馆|理发馆|健身馆|副馆主|代馆主|前馆主)/.test(s)) return '♛ 馆主';
    }
    return '';
  }

  function classifyDialogueTier(who, note, avatar, isPlayer, worldRole = '') {
    if (isPlayer) return { tier: 'hero', badge: '你', starOnly: false };
    if (isCelesteWho(who)) return { tier: 'celeste', badge: '✦ 唯一坐标', starOnly: false };
    if (isHongHuaLingWho(who)) return { tier: 'honghualing', badge: '✦ 绯铃戏法', starOnly: false };
    const src = String(avatar?.fullUrl || avatar?.url || '');
    const cleanWho = String(who || '').trim();
    if (/_n16[-_]/i.test(src) || ROSE_CORE_NAMES.has(cleanWho)) {
      return { tier: 'rose', badge: '✦', starOnly: true };
    }
    const goldBadge = detectGoldBadge(worldRole) || detectGoldBadge(note);
    if (goldBadge) {
      return { tier: 'gold', badge: goldBadge, starOnly: false };
    }
    const roleHint = `${worldRole || ''} ${note || ''}`;
    if (/_(?:ai|f2p|f3p)[-_]/i.test(src) || /(?:AI\s*娘|人形\s*AI|天生人形|人形异兽|化形的人形)/i.test(roleHint)) {
      return { tier: 'jade', badge: '◈ 奇遇', starOnly: false };
    }
    const isDedicated = avatar?.type === 'person' || avatar?.kind === 'person';
    if (isDedicated) return { tier: 'slate', badge: '', starOnly: false };
    return { tier: 'plain', badge: '', starOnly: false };
  }

  function resolveHeroIdentity(ctx, st, histArr) {
    const clean = v => {
      const s = String(v ?? '').trim();
      return (!s || /^(?:未记录|未命名|未填写)$/.test(s)) ? '' : s;
    };
    const stateName = clean(ctx?.state?.name);
    let regName = '';
    if (Array.isArray(histArr)) {
      for (let i = 0; i < histArr.length; i++) {
        const m = histArr[i];
        if (!m || m.role !== 'user' || typeof m.content !== 'string') continue;
        const hit = m.content.match(/\[姓名\]\s*([^\r\n]{1,24})/);
        if (hit && clean(hit[1])) { regName = clean(hit[1]); break; }
      }
    }
    const hostName = clean(st?.user?.name || st?.userPersona?.name);
    const displayName = (stateName && stateName !== '你' ? stateName : '')
      || (regName && regName !== '你' ? regName : '')
      || (hostName && hostName !== '你' ? hostName : '')
      || '你';
    const aliases = new Set(['你', '主角']);
    if (stateName) aliases.add(stateName);
    if (regName) aliases.add(regName);
    if (hostName) aliases.add(hostName);
    return { displayName, aliases };
  }

  function extractFloorHeroMeta(story, fallbackState) {
    const scopeRoot = story?.closest?.('.markdown-body') || story;
    const raw = scopeRoot?.querySelector?.('.wt-status .wt-raw')?.textContent || story?.querySelector?.('.wt-status .wt-raw')?.textContent || '';
    const fb = fallbackState || {};
    if (!raw) {
      return { license: fb.license || '', badges: fb.badges || '', rank: fb.rank || '', record: fb.record || {} };
    }
    const tamerLine = (raw.match(/【驯兽师】[：:\s]*([^\r\n<]*)/) || [])[1] || '';
    const recLine = (raw.match(/【履历】[：:\s]*([^\r\n<]*)/) || [])[1] || '';
    const pick = (line, key) => {
      const m = line.match(new RegExp(key + '[：:]\\s*([^｜|\\r\\n]+)'));
      return m ? m[1].trim() : '';
    };
    const recObj = {};
    if (recLine) {
      recLine.split(/[｜|]/).forEach(seg => {
        const m = seg.trim().match(/^([^：:\s]+)[：:\s]\s*(.+)$/);
        if (m) recObj[m[1].trim()] = m[2].trim();
      });
    }
    return {
      license: pick(tamerLine, '执照') || fb.license || '',
      badges: pick(tamerLine, '徽章') || recObj['徽章'] || fb.badges || '',
      rank: pick(tamerLine, '世界排名') || pick(tamerLine, '排名') || fb.rank || '',
      record: Object.keys(recObj).length ? recObj : (fb.record || {})
    };
  }

  function resolveHeroRank(meta = {}) {
    const lic = String(meta.license || '').trim();
    const badgesStr = String(meta.badges || '').trim();
    const rankStr = String(meta.rank || '').trim();
    const rec = (meta.record && typeof meta.record === 'object') ? meta.record : {};
    const recText = [rec['战绩'], rec['徽章'], rec['头衔'], rec['荣誉'], rec['最高荣誉']].filter(Boolean).join(' ');
    const badgePool = `${badgesStr} ${rec['徽章'] || ''}`;
    let maxBadge = 0;
    const bRe = /(\d+)\s*(?:\/\s*\d+|枚)/g;
    for (let bm; (bm = bRe.exec(badgePool)); ) {
      const n = Number(bm[1]);
      if (Number.isFinite(n) && n > maxBadge) maxBadge = n;
    }
    let rankNum = null;
    if (rankStr && !/未上榜|未入榜|无排名|^无$/.test(rankStr)) {
      const rm = rankStr.match(/(?:第\s*|#|No\.?\s*)(\d[\d,]*)/i) || rankStr.match(/(\d[\d,]*)\s*名/);
      if (rm) {
        const n = Number(String(rm[1]).replace(/,/g, ''));
        if (Number.isFinite(n) && n >= 1) rankNum = n;
      }
    }
    const honorRaw = `${rankStr} ${recText} ${lic}`;
    const honorSegs = honorRaw.split(/[；;，,。、｜|\r\n]+/).map(s => s.trim()).filter(Boolean)
      .filter(s => !/(?:世界冠军之路|冲击|目标|挑战|梦想|争取|备战|亚军|季军|殿军|四强|八强|十六强|落败|败给|输给|无缘|未夺|未获|未拿|尚无|暂无)/.test(s));
    const cleanHonor = honorSegs.join('；');
    const cleanBadge = badgesStr && !/^无$/.test(badgesStr) ? badgesStr : '';
    const rankDisplay = rankNum != null ? `世界第 ${rankNum.toLocaleString('en-US')}` : '';

    if (rankNum === 1 || /(?:卫冕世界冠军|世界锦标赛(?:第?\d+届)?冠军|世锦赛(?:第?\d+届)?冠军|世界总冠军|世界冠军|总冠军|世界赛冠军)/.test(cleanHonor)) {
      const isDefend = /(?:卫冕|两连冠|三连冠|连冠|二连冠)/.test(cleanHonor);
      const edition = (cleanHonor.match(/(第\s*[0-9一二三四五六七八九十百]+\s*届\s*世界[^\s；;，,。]*冠军)/) || [])[1] || '';
      const sub = [edition, rankDisplay].filter(Boolean).join(' · ') || '世界之巅';
      return { level: 6, badge: isDefend ? '♛ 卫冕世界冠军' : '♛ 世界冠军', sub };
    }
    if (/(?:洲际(?:杯|资格赛)?冠军|国家(?:联赛)?冠军|全国冠军|赛区冠军|四天王|联盟天王|国家天王)/.test(cleanHonor)) {
      const badge = /洲际/.test(cleanHonor) ? '♛ 洲际冠军' : /天王/.test(cleanHonor) ? '♛ 四天王' : '♛ 国家冠军';
      const sub = [rankDisplay, cleanBadge].filter(Boolean).join(' · ') || '赛区之巅';
      return { level: 5, badge, sub };
    }
    if (rankNum != null && rankNum >= 2 && rankNum <= 200) {
      const badge = rankNum <= 10 ? '★ 世界十强' : rankNum <= 100 ? '★ 世界百强' : '★ 世界名手';
      const sub = [/职业/.test(lic) ? '职业' : '', rankDisplay].filter(Boolean).join(' · ');
      return { level: 4, badge, sub };
    }
    if (/职业/.test(lic) || maxBadge >= 8 || (rankNum != null && rankNum <= 5000)) {
      const sub = ['职业', cleanBadge, rankDisplay].filter(Boolean).join(' · ');
      return { level: 3, badge: '★ 职业', sub };
    }
    if (/正式/.test(lic) || maxBadge >= 1) {
      const sub = [/正式/.test(lic) ? '正式' : lic, cleanBadge].filter(Boolean).join(' · ');
      return { level: 2, badge: '✦ 挑战者', sub };
    }
    return { level: 1, badge: '见习', sub: cleanBadge || '起步' };
  }

  function buildDlgHeadHtml(displayName, tierMeta, note) {
    const isDup = Boolean(tierMeta.badge && displayName === tierMeta.badge);
    const nameHtml = isDup
      ? ''
      : `<span class="p12-dlg-name" data-label="${esc(displayName)}" aria-hidden="true"></span>`;
    const badgeHtml = tierMeta.badge
      ? `<span class="p12-dlg-tier${tierMeta.starOnly ? ' is-star' : ''}" data-label="${esc(tierMeta.badge)}" aria-hidden="true"></span>`
      : '';
    const cleanNote = String(note || '').trim();
    const roleHtml = cleanNote ? `<span class="p12-dlg-role" data-label="${esc(cleanNote)}" aria-hidden="true"></span>` : '';
    return `${nameHtml}${badgeHtml}${roleHtml}`;
  }

  function wrapPrefixSpan(p, prefixLen) {
    let left = Number(prefixLen || 0);
    if (left <= 0) return;
    const doc = p.ownerDocument;
    const span = doc.createElement('span');
    span.className = 'p12-dlg-prefix';
    const walker = doc.createTreeWalker(p, 4);
    let firstText = null;
    for (let t; left > 0 && (t = walker.nextNode()); ) {
      if (!firstText) firstText = t;
      const take = Math.min(left, t.length);
      span.append(t.data.slice(0, take));
      t.deleteData(0, take);
      left -= take;
    }
    if (span.textContent) p.insertBefore(span, p.firstChild);
  }

  function wrapOuterQuoteMarks(p) {
    if (!p || p.querySelector('.p12-dlg-qmark')) return;
    const doc = p.ownerDocument;
    const nodes = [];
    const walker = doc.createTreeWalker(p, 4);
    for (let t; (t = walker.nextNode()); ) {
      if (t.parentElement && t.parentElement.closest('.p12-dlg-prefix')) continue;
      if (!t.data) continue;
      nodes.push(t);
    }
    if (!nodes.length) return;
    let stackOpen = '', depth = 0;
    const marks = [];
    for (let ni = 0; ni < nodes.length; ni++) {
      const txt = nodes[ni].data;
      for (let ci = 0; ci < txt.length; ci++) {
        const ch = txt[ci];
        if (depth === 0 && (ch === '「' || ch === '“')) {
          stackOpen = ch;
          depth = 1;
          marks.push({ ni, ci });
        } else if (depth > 0) {
          const closeCh = stackOpen === '「' ? '」' : '”';
          if (ch === stackOpen) depth++;
          else if (ch === closeCh) {
            depth--;
            if (depth === 0) {
              marks.push({ ni, ci });
              stackOpen = '';
            }
          }
        }
      }
    }
    if (depth !== 0 || marks.length < 2) return;
    // 从后往前拆文本节点，确保前面的偏移索引绝不漂移
    for (let k = marks.length - 1; k >= 0; k--) {
      const { ni, ci } = marks[k];
      const node = nodes[ni];
      if (!node || !node.parentNode || ci >= node.data.length) continue;
      const tail = node.splitText(ci);
      const after = tail.splitText(1);
      const qSpan = doc.createElement('span');
      qSpan.className = 'p12-dlg-qmark';
      qSpan.textContent = tail.data;
      tail.parentNode.replaceChild(qSpan, tail);
      void after;
    }
  }

  function wrapDialogueParagraph(p, who, known, avatar, stripPrefixLen, opts = {}) {
    const isPlayer = Boolean(opts.isPlayer);
    const displayName = isPlayer ? (opts.playerName || '你') : who;
    const heroRank = isPlayer ? (opts.heroRank || { level: 1, badge: '见习', sub: '' }) : null;
    const note = isPlayer ? (heroRank.sub || '') : (known?.tag || '');
    const worldRole = isPlayer ? '' : (opts.roleOf?.(who) || '');
    const tierMeta = isPlayer
      ? { tier: 'hero', badge: heroRank.badge, starOnly: false }
      : classifyDialogueTier(displayName, note, avatar, false, worldRole);
    let av = '';
    if (isPlayer) {
      av = resolveHeroAvatar(opts.scopeCfg, opts.ctx, displayName).html;
    } else {
      const head = urlOf(avatar);
      av = head
        ? `<img class="p12-dlg-avatar" src="${esc(head)}" alt="${esc(who)}" data-p12-av-who="${esc(who)}" data-p12-av-note="${esc(note)}">`
        : `<span class="p12-dlg-avatar-txt" data-p12-want-av="${esc(who)}" data-p12-want-note="${esc(note)}" data-p12-av-cls="p12-dlg-avatar">${esc(who.slice(0, 1))}</span>`;
    }
    const row = p.ownerDocument.createElement('div');
    row.className = isPlayer ? `p12-dlg tier-hero hero-r${heroRank.level}` : `p12-dlg tier-${tierMeta.tier}`;
    row.dataset.p12DlgSpeaker = isPlayer ? '@player' : who;
    row.dataset.p12DlgTier = tierMeta.tier;
    row.dataset.p12DlgBadge = tierMeta.badge || '';
    if (isPlayer) row.dataset.p12HeroRank = String(heroRank.level);
    if (!isPlayer && note) row.dataset.p12DlgNote = note;
    row.innerHTML = `${av}<div class="p12-dlg-body"><div class="p12-dlg-head">${buildDlgHeadHtml(displayName, tierMeta, note)}</div><div class="p12-dlg-bub"></div></div>`;
    wrapPrefixSpan(p, stripPrefixLen);
    wrapOuterQuoteMarks(p);
    p.className = 'p12-dlg-text';
    p.replaceWith(row);
    row.querySelector('.p12-dlg-bub').append(p);
  }

  // 严格纯台词判定：仅认独立成行的「说话人：「纯台词」」或「说话人：“纯台词”」，引号外绝不允许夹杂动作旁白。
  function isPureQuotedSpeech(afterColon) {
    const s = String(afterColon || '').trim();
    if (s.length < 3) return false;
    let i = 0;
    let segs = 0;
    while (i < s.length) {
      while (i < s.length && /\s/.test(s[i])) i++;
      if (i >= s.length) break;
      const open = s[i];
      const close = open === '「' ? '」' : open === '“' ? '”' : '';
      if (!close) return false;
      let depth = 0, end = -1;
      for (let j = i; j < s.length; j++) {
        if (s[j] === open) depth++;
        else if (s[j] === close) {
          depth--;
          if (depth === 0) { end = j; break; }
        }
      }
      if (end < 0 || !s.slice(i + 1, end).trim()) return false;
      segs++;
      i = end + 1;
    }
    return segs > 0;
  }

  function strictLineDialogueMatch(text, pool, ctx, heroId) {
    const prefix = text.match(/^\s*([^：:“「，,。！？!?\r\n]{1,28})[：:]\s*(?=[“「])/);
    if (!prefix) return null;
    if (!isPureQuotedSpeech(text.slice(prefix[0].length))) return null;
    const lead = prefix[1].trim();
    const bareLead = lead.replace(/[（(][^）)]{1,18}[）)]$/, '').trim();
    if (heroId.aliases.has(lead) || heroId.aliases.has(bareLead)) {
      return { who: '@player', isPlayer: true, known: null, avatar: null, stripLen: prefix[0].length };
    }
    for (let n = Math.min(16, lead.length); n > 0; n--) {
      const who = lead.slice(0, n);
      if (heroId.aliases.has(who)) continue;
      const tail = lead.slice(n).trim();
      if (tail && !/^[（(][^）)]{1,18}[）)]$/.test(tail)) continue;
      const known = pool.find(x => x.name === who);
      const avatar = ctx.avatarOf?.(who, known?.tag || '', 'head');
      const isPerson = avatar?.kind === 'person' || avatar?.type === 'person';
      // 显式「说话人：「纯台词」」时，即使是没有立绘的新出场角色也允许挂载（走通用头像兜底）
      const cleanName = !tail || /^[（(][^）)]{1,18}[）)]$/.test(tail);
      if (!known && !isPerson && !(n === lead.length && cleanName && !/[的了着过在被把让给向朝对和跟与]/.test(who))) continue;
      return { who, isPlayer: false, known: known || { name: who, tag: tail ? tail.slice(1, -1) : '' }, avatar, stripLen: prefix[0].length };
    }
    return null;
  }

  function applyDialogues(story, pool, ctx, scopeCfg, heroId, roleOf, heroRank) {
    const items = [];
    for (const child of [...story.children]) {
      if (child.tagName === 'P') {
        items.push({ el: child, wrapped: false, text: child.textContent || '' });
      } else if (child.matches('.p12-dlg')) {
        const p = child.querySelector('p.p12-dlg-text');
        items.push({ el: child, wrapped: true, speaker: child.dataset.p12DlgSpeaker || '', text: p ? (p.textContent || '') : '' });
      } else if (!child.matches('style, script, [hidden], .p12-page-seed')) {
        items.push({ el: child, wrapped: true, speaker: '', isBreak: true, text: '' });
      }
    }
    if (!items.length) return;
    const playerName = heroId.displayName;
    for (const item of items) {
      if (item.isBreak || item.wrapped) continue;
      const text = String(item.text || '').trim();
      if (!text) continue;
      const sc = strictLineDialogueMatch(text, pool, ctx, heroId);
      if (sc) {
        wrapDialogueParagraph(item.el, sc.who, sc.known, sc.avatar, sc.stripLen, { isPlayer: sc.isPlayer, playerName, heroRank, scopeCfg, ctx, roleOf });
      }
    }
  }


  // ---------------- 029-A · 图鉴（兼容世界书 5 段竖线格式 + 键值对格式） ----------------
  function renderDexFromMatch(innerText, ctx) {

    const { svg, attrBadge } = icons();
    const rawLine = String(innerText || '').trim().split(/\r?\n/)[0] || '';
    const isWorldbookPipe = !/名称[：:]/.test(rawLine) && /[|｜]/.test(rawLine);
    let name, no, stageName, attrs, rarity, note, habitat, diet, potential, starsVal;

    if (isWorldbookPipe) {
      const cols = rawLine.split(/[|｜]/).map(s => s.trim());
      name = cols[0] || '未知异兽';
      attrs = (cols[1] || '一般').split(/[/／·\s]+/).filter(Boolean);
      stageName = cols[2] || '成长期';
      note = cols[3] || '';
      habitat = (cols[4] || '').replace(/^发现地[：:]\s*/, '');
      no = 'WTA-DEX';
      rarity = '图鉴初录';
      diet = '见生态档案';
      potential = '随契约成长显现';
      starsVal = 0;
    } else {
      const kv = kvParse(innerText);
      name = kv['名称'] || '未知异兽';
      no = kv['编号'] || 'NO.000';
      stageName = kv['阶段'] || '成熟期';
      attrs = (kv['属性'] || '水').split(/[/／·\s]+/).filter(Boolean);
      rarity = kv['稀有度'] || '常见';
      note = kv['生态'] || '';
      habitat = kv['栖息地'] || '';
      diet = kv['食性'] || '常规生态食谱';
      potential = kv['潜质'] || '稳态成长潜质';
      starsVal = Number(kv['星级']) || 0;
    }

    const stInfo = Object.hasOwn(STAGE_MAP, stageName) ? STAGE_MAP[stageName] : STAGE_MAP['成熟期'];
    const stars = Math.min(5, Math.max(1, starsVal || stInfo.stars));

    return `

        <div class="p12-dex-scene">
          <div class="p12-dex-card" data-stage="${stInfo.cls}" data-act="flip-dex" role="button" tabindex="0" aria-label="点击原地 3D 翻转图鉴卡片">
            <div class="p12-dex-face">
              <div class="p12-dex-foil"></div>
              <div class="p12-dex-window">
                <div class="p12-dex-rings"></div>
                <span class="p12-dex-stage-badge">${esc(stageName)}</span>
                <span class="p12-dex-no tabular">${esc(no)}</span>
                ${sprite(ctx, name, "p12-dex-sprite", name, attrs[0] || '')}
              </div>
              <div class="p12-dex-title-row">
                <h3 class="p12-dex-name">${esc(name)}</h3>
                <span class="p12-dex-stars">${'★'.repeat(stars)}</span>
              </div>
              <div class="p12-dex-attrs">${list(attrs, attr => attrBadge(esc(attr)))}</div>
              <p class="p12-dex-note">${esc(note)}</p>
              <div class="p12-dex-foot">
                <span class="ticket-fact">${svg('map-pin')}${esc(habitat)}</span>
                <span>点卡片 3D 翻面</span>
              </div>
            </div>

            <div class="p12-dex-face p12-dex-back">
              <div class="p12-dex-foil"></div>
              <div class="dex-back-head">
                <strong style="font-size:17px">${esc(name)} · 生态背卡</strong>
                <span class="p12-dex-stage-badge" style="position:static">${esc(stageName)} · ${esc(rarity)}</span>
              </div>
              <div class="dex-back-grid">
                <div class="dex-spec"><span>典型栖息地</span><strong>${esc(habitat)}</strong></div>
                <div class="dex-spec"><span>食性与日常习性</span><strong>${esc(diet)}</strong></div>
                <div class="dex-spec"><span>进化潜质研判</span><strong>${esc(potential)}</strong></div>
              </div>
              <div class="p12-dex-foot">
                <span class="tabular">${esc(no)}</span>
                <span>再点翻回正面</span>
              </div>
            </div>
          </div>
        </div>
        <button type="button" class="p12-flip-btn" data-act="flip-dex">
          ${svg('rotate')}<span>翻转查看生态背卡</span>
        </button>
    `;
  }

  // ---------------- 029-B · 悬赏票据与撕票（兼容世界书 ①② 多条横排 + 单卡键值对） ----------------
  function renderOneTicketCard({ key, code, risk, issuer, title, place, deadline, req, reward }, ctx) {
    const { svg } = icons();
    const tone = risk.includes('高') ? 'danger' : risk.includes('低') ? 'ok' : 'warn';
    const rewardClean = String(reward || '').replace(/^[报酬¥\s：:]+/, '');
    const rewardText = /^\d[\d,.]*$/.test(rewardClean) ? `¥ ${rewardClean}` : (rewardClean || '面议');
    const cmdText = `接取委托：${code} ${title}（报酬 ${rewardText}）`;
    const isTorn = root.P12InteractionHub?.hasKey(key);

    return `
      <div class="p12-ticket-wrap" data-key="${esc(key)}"><section class="p12-ticket ${isTorn ? 'is-torn' : ''}" aria-label="协会悬赏票据">
        <div class="ticket-main">
          <span class="risk-rubber" style="--tone:var(--story-${tone})">${esc(risk)}委托</span>
          <div class="ticket-code-row">
            <span class="tabular">${esc(code)}</span>
            <span>·</span>
            <span>${esc(issuer)}</span>
          </div>
          <h3 class="ticket-title">${esc(title)}</h3>
          <div class="ticket-facts">
            <span class="ticket-fact">${svg('map-pin')}${esc(place)}</span>
            <span class="ticket-fact">${svg('clock')}${esc(deadline)}</span>
            <span class="ticket-fact">${svg('shield')}${esc(req)}</span>
          </div>
          <div class="ticket-seal-overlay" ${isTorn ? '' : 'hidden'}>已撕券接取</div>
        </div>

        <div class="ticket-stub">
          <div>
            <div class="stub-label">完结赏金</div>
            <div class="stub-bounty tabular">${esc(rewardText)}</div>
          </div>
          <button type="button" class="stub-btn" data-act="tear-ticket" data-code="${esc(code)}" data-cmd="${esc(cmdText)}" ${isTorn ? 'disabled' : ''}>
            ${svg('scissors')}<span>${isTorn ? '已撕下副券' : '撕票接取'}</span>
          </button>
        </div>
      </section>
      </div>
    `;
  }

  function renderTicketFromMatch(innerText, ctx) {
    const raw = String(innerText || '');
    const rowMatches = [...raw.matchAll(/^\s*([①②③④⑤⑥⑦⑧⑨⑩]|\d+[.、])\s*(.+)$/gm)];
    const isWorldbookRows = rowMatches.length > 0 && !/编号[：:]/.test(raw) && rowMatches.some(r => /[|｜]/.test(r[2]));

    if (isWorldbookRows) {
      const cards = rowMatches.map((r, idx) => {
        const cols = r[2].split(/[|｜]/).map(s => s.trim());
        const riskPart = cols.find(c => /^风险[：:]/.test(c));
        const dlPart = cols.find(c => /^期限[：:]/.test(c));
        const reqPart = cols.find(c => /^要求[：:]/.test(c));
        return renderOneTicketCard({
          key: `${ctx.key}#${idx}`,
          code: `WT-${r[1].replace(/[.、]/g, '')}`,
          issuer: cols[0] || '协会委派',
          title: cols[1] || '委托任务',
          place: cols[2] || '待定',
          reward: cols[3] || '面议',
          risk: riskPart ? riskPart.replace(/^风险[：:]\s*/, '') : '中危',
          deadline: dlPart ? dlPart.replace(/^期限[：:]\s*/, '') : '待定',
          req: reqPart ? reqPart.replace(/^要求[：:]\s*/, '') : '巡回资格',
        }, ctx);
      });
      return cards.length > 1 ? `<div class="p12-cards-multi">${cards.join('')}</div>` : cards[0];
    }

    const kv = kvParse(raw);
    return renderOneTicketCard({
      key: ctx.key,
      code: kv['编号'] || 'WT-' + ctx.index,
      risk: kv['风险'] || '中危',
      issuer: kv['发布'] || '协会外勤委派科',
      title: kv['标题'] || kv['委托名'] || '委托任务',
      place: kv['地点'] || '待定',
      deadline: kv['时限'] || kv['期限'] || '待定',
      req: kv['要求'] || '正式执照',
      reward: kv['赏金'] || kv['报酬'] || '面议',
    }, ctx);
  }

  // ---------------- 029-C · 进化/结契/新招/升级/遭遇 ----------------
  function renderCeremony(innerText, ctx) {
    const { svg, bondRingSvg, starburstSvg } = icons();

    if (ctx.ceremonyMode === 'newmove') {
      const obj = parseFencedJson(innerText);
      const beast = obj['异兽'] || '搭档异兽';
      const mvName = obj['招式'] || '未名招式';
      const attr = obj['属性'] || '无';
      const tier = obj['档'] || '中';
      const meta = MOVE_TIER_META[tier] || MOVE_TIER_META['中'];
      const note = obj['来由'] || obj['描述'] || obj['备注'] || '';
      const pwrStr = meta.pwr > 0 ? `威力 ${meta.pwr}` : '非直伤技';
      return `
          <div class="wt-newmove-card">
            <div class="nm-head">
              <span class="box-tag">新招式领悟</span>
              <span class="nm-beast">${esc(beast)}</span>
            </div>
            <div class="nm-main">
              <strong class="nm-title">${esc(mvName)}</strong>
              <div class="nm-pills">
                <span>${esc(attr)}系</span>
                <span>${esc(tier)}档</span>
                <span class="is-pwr">${esc(pwrStr)}</span>
                <span>耗体 ${meta.cost}%</span>
              </div>
            </div>
            ${note ? `<p class="nm-desc">${esc(note)}</p>` : ''}
          </div>
      `;
    }

    if (ctx.ceremonyMode === 'levelup') {
      const obj = parseFencedJson(innerText);
      const beast = obj['异兽'] || '搭档异兽';
      const fromLv = obj['从'] != null ? `Lv.${obj['从']}` : 'Lv.?';
      const toLv = obj['到'] != null ? `Lv.${obj['到']}` : 'Lv.?';
      const gain = obj['变化'] || obj['提升'] || '全属性稳步成长';
      return `
        <div class="wt-lvup-bar" aria-label="异兽升级提醒">
          <span class="lvup-badge">LEVEL UP</span>
          <strong>${esc(beast)}</strong>
          <span class="lvup-span tabular">${esc(fromLv)} → <b>${esc(toLv)}</b></span>
          <small>${esc(gain)}</small>
        </div>
      `;
    }

    if (ctx.ceremonyMode === 'encounter') {
      const obj = parseFencedJson(innerText);
      const loc = obj['地点'] || '野外林区';
      const cands = Array.isArray(obj['对象']) ? obj['对象'] : (Array.isArray(obj['候选']) ? obj['候选'] : []);
      const sceneNote = obj['眼前情况'] || obj['描述'] || '';
      const modeTag = obj['名称'] || (obj['敌方'] ? '对手编队遭遇' : '野生异兽遭遇');
      return `
        <section class="wt-encounter-card" aria-label="野外遭遇卡">
          <div class="enc-head">
            <span class="enc-tag">${esc(modeTag)}</span>
            <span class="enc-loc">${svg('map-pin')}${esc(loc)}</span>
          </div>
          ${cands.length ? `<div class="enc-list">${list(cands.filter(Boolean), c => {
            const cName = c['称呼'] || c['名'] || c['物种'] || '未知个体';
            const subParts = [c['物种'] && c['物种'] !== cName ? c['物种'] : '', c['阶段'], c['Lv'] != null ? `Lv.${c['Lv']}` : '', c['稀有']].filter(Boolean);
            const cWhy = c['可见表现'] || c['为何在此'] || c['备注'] || '';
            return `<div class="enc-row">
              <strong>${esc(cName)}</strong>
              <span class="enc-meta">${esc(subParts.join(' · '))}</span>
              ${cWhy ? `<small>${esc(cWhy)}</small>` : ''}
            </div>`;
          })}</div>` : ''}
          ${sceneNote ? `<p class="enc-note">${esc(sceneNote)}</p>` : ''}
        </section>
      `;
    }

    if (ctx.ceremonyMode === 'evo') {
      const obj = parseFencedJson(innerText);
      const e = ({
        fromName: obj['从'] || obj['原形态'] || '未知异兽',
        toName: obj['到'] || obj['新形态'] || '未知异兽',
        fromKey: obj['原立绘'] || obj['从'] || obj['原形态'] || '未知异兽',
        toKey: obj['新立绘'] || obj['到'] || obj['新形态'] || '未知异兽',
        badges: obj['阶段'] || obj['岔路']
          ? [obj['阶段'] && `进阶 · ${obj['阶段']}`, obj['Lv'] && `Lv.${obj['Lv']}`, obj['岔路'] && `演化路线：${obj['岔路']}`].filter(Boolean)
          : [],
      });
      return `
          <div class="evo-card">
            <span class="box-tag">共鸣进化触发</span>
            <div class="evo-duel">
              <div class="evo-node">
                ${sprite(ctx, e.fromKey, "evo-from", e.fromName)}
                <span style="font-size:12.5px;font-weight:700;color:var(--story-ink-2)">${esc(e.fromName)}</span>
              </div>
              <div class="evo-arrow">${svg('arrow-r')}</div>
              <div class="evo-node">
                <div class="evo-to-wrap">${starburstSvg('stage5')}${sprite(ctx, e.toKey, "evo-to", e.toName)}</div>
                <strong style="font-size:16px">${esc(e.toName)}</strong>
              </div>
            </div>
            <strong style="font-size:23px">进化共鸣完成</strong>
            <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px">
              ${list(e.badges, txt => `<span class="ceremony-chip">${esc(txt)}</span>`)}
            </div>
          </div>
      `;
    }

    if (ctx.ceremonyMode === 'bond') {
      const obj = parseFencedJson(innerText);
      const species = obj['物种'] || obj['异兽'] || obj['名称'];
      const lvNum = obj['Lv'] ? ` · Lv.${obj['Lv']}` : '';
      const bd = ({
        name: obj['异兽'] || obj['名称'] || species || '搭档异兽',
        spriteKey: obj['立绘'] || species || '',
        stageLabel: (obj['阶段'] ? `${obj['阶段']}${lvNum}` : ''),
        resonance: obj['契合度'] || obj['共鸣'] || 0,
        location: obj['地点'] || '',
        method: obj['方式'] || '',
        ball: obj['球'] || '',
      });
      const resPct = Math.max(0, Math.min(100, Number(String(bd.resonance).replace('%', '')) || 0));
      return `
          <div class="bond-card">
            <span class="bond-corner bc-tl" aria-hidden="true"></span>
            <span class="bond-corner bc-tr" aria-hidden="true"></span>
            <span class="bond-corner bc-bl" aria-hidden="true"></span>
            <span class="bond-corner bc-br" aria-hidden="true"></span>
            <div class="bond-eyebrow">
              <span>${esc(bd.enTitle || 'WTA BOND REGISTRY')}</span>
              <span class="tabular">${esc(obj['编号'] || 'WTA-2026-BOND')}</span>
            </div>
            <span class="bond-stamp">${svg('sparkles')}<span>${esc('契约成立')}</span></span>
            <div class="p12-bond-visual">
              <div class="bond-aura" aria-hidden="true"></div>
              ${bondRingSvg()}
              <div class="bond-sparks" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
              ${sprite(ctx, bd.spriteKey, "ceremony-sprite bond-sprite", bd.name)}
            </div>
            <div class="bond-name-block">
              <div class="bond-name-row">
                <span class="bond-line" aria-hidden="true"></span>
                <strong>${esc(bd.name)}</strong>
                <span class="bond-line" aria-hidden="true"></span>
              </div>
              <span class="bond-stage-sub">${esc(bd.stageLabel || '初契搭档')}</span>
            </div>
            <div class="bond-meter-wrap">
              <div class="bond-meter-hd">
                <span>初次共鸣度</span>
                <strong class="tabular">${resPct}%</strong>
              </div>
              <div class="bond-meter"><div class="bond-meter-fill" style="--pct:${resPct}%"></div></div>
            </div>
            <div class="bond-chips">
              <span class="ceremony-chip">${svg('map-pin')}<span>缔约地点：${esc(bd.location || '行程当下')}</span></span>
              ${bd.method || bd.ball ? `<span class="ceremony-chip">${svg('shield')}<span>${esc([bd.method, bd.ball].filter(Boolean).join(' · '))}</span></span>` : `<span class="ceremony-chip">${svg('shield')}<span>协会公证已入档</span></span>`}
            </div>
          </div>
      `;
    }
  }


  // ---------------- 023 · 手机通知横幅（私信直接回复 / 来电回拨 / 超 3 条叠层收折） ----------------
  function renderPhoneFromMatch(innerText, ctx) {
    const { svg } = icons();
    const blocks = [];
    const rx = /【(私信|来电|朋友圈|热搜|论坛|直播弹幕|直播)】([^\r\n]+)/g;
    let m;
    while ((m = rx.exec(innerText)) !== null) {
      blocks.push({ ch: m[1], raw: m[2].trim() });
    }
    if (!blocks.length) return '';

    const priority = ch => (ch === '私信' || ch === '来电') ? 0 : 1;
    const sorted = [...blocks].sort((a, b) => priority(a.ch) - priority(b.ch));
    const replies = Array.isArray(ctx.phoneReplies) ? ctx.phoneReplies : [];

    const renderOne = it => {
      if (it.ch === '私信') {
        const pm = it.raw.match(/^([^：:]+)[：:]\s*(.+)$/);
        const who = pm ? pm[1].trim() : '联系人';
        const msg = pm ? pm[2].trim() : it.raw;
        const head = urlOf(ctx.avatarOf?.(who, '', 'head'));
        const sentList = replies.filter(r => r.to === who);
        return `
          <article class="wt-notif-banner is-pm" aria-label="手机私信通知">
            <div class="notif-head">
              <div class="notif-app">
                <span class="notif-app-ico">${svg('message')}</span>
                <strong>随身通讯 · 私信</strong>
              </div>
              <span class="notif-time tabular">刚刚</span>
            </div>
            <div class="notif-body">
              ${head ? `<img class="notif-av" src="${esc(head)}" alt="${esc(who)}" data-p12-av-who="${esc(who)}">` : `<span class="notif-av notif-av-txt" data-p12-want-av="${esc(who)}" data-p12-av-cls="notif-av">${esc(who.slice(0, 1))}</span>`}
              <div class="notif-content">
                <div class="notif-sender">${esc(who)}</div>
                <p class="notif-text">${esc(msg)}</p>
              </div>
            </div>
            <div class="notif-reply-thread" data-thread-for="${esc(who)}" ${sentList.length ? '' : 'hidden'}>
              ${list(sentList, r => `<div class="notif-sent-reply"><span class="notif-sent-tag">我</span><span>${esc(r.text)}</span></div>`)}
            </div>
            <div class="notif-reply-form">
              <input type="text" class="notif-reply-input" data-to="${esc(who)}" placeholder="直接输入回复 ${esc(who)}..." aria-label="直接回复 ${esc(who)}">
              <button type="button" class="notif-send-btn" data-act="send-phone-reply" data-to="${esc(who)}">
                ${svg('send')}<span>发送回复</span>
              </button>
            </div>
          </article>
        `;
      }

      if (it.ch === '来电') {
        const cm = it.raw.match(/^([^·（(]+)[·\s]*([^（(]*)(?:[（(]([^）)]+)[）)])?/);
        const who = cm ? cm[1].trim() : '来电';
        const stateStr = cm && cm[2] ? cm[2].trim() : '未接来电';
        const note = cm && cm[3] ? cm[3].trim() : it.raw;
        const tMatch = it.raw.match(/(\d{1,2}:\d{2})/);
        const callTime = tMatch ? tMatch[1] : (ctx?.time || '刚刚');
        const head = urlOf(ctx.avatarOf?.(who, '', 'head'));
        return `
          <article class="wt-notif-banner is-call" aria-label="手机来电提醒">
            <div class="notif-head">
              <div class="notif-app">
                <span class="notif-app-ico is-call">${svg('phone-call')}</span>
                <strong>语音通话 · ${esc(stateStr)}</strong>
              </div>
              <span class="notif-time tabular">${esc(callTime)}</span>
            </div>
            <div class="notif-body">
              ${head ? `<img class="notif-av" src="${esc(head)}" alt="${esc(who)}" data-p12-av-who="${esc(who)}">` : `<span class="notif-av notif-av-txt" data-p12-want-av="${esc(who)}" data-p12-av-cls="notif-av">${esc(who.slice(0, 1))}</span>`}
              <div class="notif-content">
                <div class="notif-sender">${esc(who)}</div>
                <p class="notif-text">${esc(note)}</p>
              </div>
            </div>
            <div class="notif-call-actions">
              <button type="button" class="notif-call-btn is-ok" data-act="phone-call-act" data-cmd="${esc(`手机来电：回拨 ${who} 的语音电话`)}">${svg('phone-call')}<span>回拨语音</span></button>
              <button type="button" class="notif-call-btn" data-act="phone-call-act" data-cmd="${esc(`手机来电：稍后再联系 ${who}`)}">稍后处理</button>
            </div>
          </article>
        `;
      }

      return `
        <article class="wt-notif-banner is-digest" aria-label="手机动态推送">
          <div class="notif-head">
            <div class="notif-app">
              <span class="notif-app-ico">${svg('smartphone')}</span>
              <strong>${esc(it.ch)} · 推送摘要</strong>
            </div>
            <button type="button" class="wt-digest-chat-btn" data-act="append-option" data-cmd="${esc(`聊起${it.ch}：「${it.raw.slice(0, 26)}」`)}">💬 聊起</button>
          </div>
          <p class="notif-text">${esc(it.raw)}</p>
        </article>
      `;
    };

    const directCards = sorted.slice(0, 3).map(renderOne).join('');
    const extraCards = sorted.slice(3);
    const foldHtml = extraCards.length ? `
      <details class="wt-fold-more">
        <summary>还有 ${extraCards.length} 条手机推送（点击展开）</summary>
        <div class="wt-notif-stack" style="margin-top:8px">${extraCards.map(renderOne).join('')}</div>
      </details>
    ` : '';

    return `${directCards}${foldHtml}`;
  }

  // ---------------- 029-D · 委托完成回执 / 渡鸦暗夜黑市 ----------------
  function renderReceipt(innerText, accept) {
    const { svg } = icons();
    const kv = kvParse(innerText);
    const title = kv['委托名'] || kv['标题'] || '委托结算';
    const resStr = kv['结果'] || (accept ? '' : '成功');
    const reward = (kv['实得报酬'] || '¥0').replace(/^¥\s*/, '');
    const reaction = kv['反应'] || (accept ? '' : '协会系统已核发本次报酬并登记履历。');
    return `
      <div class="wt-receipt-bar">
        <span class="rec-ico">${svg('check')}</span>
        <div class="rec-main">
          <div class="rec-title"><strong>${accept ? '委托已接取' : '结单到账'} · ${esc(title)}</strong><span>${esc(resStr)}</span></div>
          <p class="rec-note">${esc(reaction)}</p>
        </div>
        ${accept ? '' : `<div class="rec-amt tabular">+¥ ${esc(reward)}</div>`}
      </div>
    `;
  }

  function renderBlackMarketFromMatch(innerText) {
    const { svg } = icons();
    const lines = String(innerText || '').trim().split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    let place = '自由港暗巷 · 渡鸦网终端', risk = '仅限现金';
    const goods = [];
    for (const ln of lines) {
      if (ln.startsWith('据点：') || ln.startsWith('据点:')) {
        const kv = kvParse(ln);
        place = kv['据点'] || place;
        risk = kv['风险'] || risk;
        continue;
      }
      const gm = ln.match(/^\d+[.、]\s*([^｜|]+)[｜|]+\s*([^｜|]+)(?:[｜|]+\s*(.+))?$/);
      if (gm) {
        goods.push({
          name: gm[1].trim(),
          price: gm[2].trim(),
          pitch: (gm[3] || '').replace(/^卖家说辞[：:]\s*/, '').trim(),
        });
      }
    }
    if (!goods.length) return '';

    const renderGood = g => {
      const cmd = `我凑近暗市摊位，先上手查验「${g.name}」（标价 ${g.price}）的成色再压压价`;
      return `
        <div class="mkt-item">
          <div class="mkt-item-info">
            <div class="mkt-item-hd"><strong>${esc(g.name)}</strong><span class="mkt-price tabular">${esc(g.price)}</span></div>
            <p class="mkt-pitch">${esc(g.pitch)}</p>
          </div>
          <button type="button" class="mkt-ask-btn" data-act="append-option" data-cmd="${esc(cmd)}">
            问价 / 验货
          </button>
        </div>
      `;
    };
    const directGoods = goods.slice(0, 5);
    const extraGoods = goods.slice(5);

    return `

        <div class="mkt-top">
          <span class="mkt-brand">${svg('mask')}<span>${esc(place)}</span></span>
          <span class="mkt-risk">${esc(risk)}</span>
        </div>
        <div class="mkt-list">${list(directGoods, renderGood)}</div>
        ${extraGoods.length ? `
          <details class="wt-fold-more is-dark">
            <summary>展开其余 ${extraGoods.length} 件暗市货品</summary>
            <div class="mkt-list" style="margin-top:8px">${list(extraGoods, renderGood)}</div>
          </details>
        ` : ''}
    `;
  }


  function scope(ctx, st) {
    const c = st?.currentCharacter;
    const branch = st?.currentStoryBranch || st?.storyRouteMap?.activeBranchId;
    return ctx.scopeId || (c?.uuid || c?.name || 'card') + ':' + (branch?.id || branch || 'main');
  }

  const knownDocs = new Set();

  function syncTickets(doc, hub) {
    if (!doc || !hub) return;
    try { if (typeof hub.reconcile === 'function') hub.reconcile(); } catch {}
    const keySet = typeof hub.keys === 'function' ? new Set(hub.keys()) : null;
    for (const wrap of doc.querySelectorAll('.p12-story .p12-ticket-wrap[data-key]')) {
      try {
        const torn = keySet ? keySet.has(wrap.dataset.key) : hub.hasKey(wrap.dataset.key);
        const btn = wrap.querySelector('.stub-btn');
        if (!btn || btn.disabled === torn) continue;
        btn.disabled = torn;
        btn.innerHTML = icons().svg(torn ? 'check' : 'scissors') + '<span>' + (torn ? '已撕下副券' : '撕票接取') + '</span>';
        wrap.querySelector('.p12-ticket')?.classList.toggle('is-torn', torn);
        const seal = wrap.querySelector('.ticket-seal-overlay');
        if (seal) seal.hidden = !torn;
      } catch {}
    }
  }

  function activate(btn, ctx) {
    const hub = root.P12InteractionHub;
    const act = btn.dataset.act;
    if (act === 'flip-dex') {
      btn.closest('.p12-dex-wrap')?.querySelector('.p12-dex-card')?.classList.toggle('is-flipped');
      return;
    }
    if (!hub || btn.disabled || ctx.hook?.allowFloor?.(btn) === false) return;
    if (act === 'append-option') hub.appendDraft(btn.querySelector('.opt-text')?.textContent || btn.dataset.cmd);
    if (act === 'phone-call-act') hub.push(btn.dataset.cmd);
    if (act === 'tear-ticket') {
      hub.push(btn.dataset.cmd, { key: btn.closest('.p12-ticket-wrap').dataset.key });
    }
    if (act === 'send-phone-reply') {
      const banner = btn.closest('.wt-notif-banner');
      const input = banner.querySelector('.notif-reply-input');
      const text = input.value.trim();
      if (!text || !hub.push('手机私信回复 ' + btn.dataset.to + '：「' + text + '」').ok) return;
      const thread = banner.querySelector('.notif-reply-thread');
      thread.hidden = false;
      thread.insertAdjacentHTML('beforeend', `<div class="notif-sent-reply"><span class="notif-sent-tag">我</span><span>${esc(text)}</span></div>`);
      input.value = '';
    }
  }

  function bind(doc) {
    doc.addEventListener('click', ev => {
      const btn = ev.target.closest?.('.p12-story [data-act]');
      if (btn) activate(btn, sessions.get(doc));
    });
    doc.addEventListener('keydown', ev => {
      if (ev.isComposing || ev.repeat) return;
      if (ev.key === 'Enter' && ev.target.matches('.p12-story .notif-reply-input')) {
        ev.preventDefault();
        ev.stopPropagation();
        ev.target.closest('.notif-reply-form').querySelector('button').click();
      } else if (['Enter',' '].includes(ev.key) && ev.target.matches('.p12-story .p12-dex-card')) {
        ev.preventDefault();
        ev.target.click();
      }
    });
    const hub = root.P12InteractionHub;
    (hub?.host().win || root).addEventListener('p12-capsule-sync', () => syncTickets(doc, root.P12InteractionHub));
  }



  function hydrateNews(host, text, ctx) {
    const { svg } = icons();
    const shot = host.querySelector('.news-thumb');
    const body = host.querySelector('.news-body');
    const brand = host.querySelector('.news-brand');
    const time = host.querySelector('.wt-news-time');
    if (!body || !brand || !time) return false;
    const rawLines = String(text || '').trim().split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    let dateStr = '';
    let overviewStr = '';
    const items = [];
    const pickTone = (cat, txt) => {
      const s = `${cat} ${txt}`;
      if (/警戒|通报|逾期|异常|事故|禁行|紧急|封锁|治安/.test(s)) return 'alert';
      if (/赛事|道馆|联赛|考核|排位|冠军|天王|对决|比赛/.test(s)) return 'match';
      if (/生态|野外|异兽|保护区|湿地|山脉|栖息|天气|寒潮/.test(s)) return 'eco';
      if (/传闻|市井|暗流|夜摊|私擂|名人|热议|八卦/.test(s)) return 'rumor';
      return 'city';
    };
    const splitHeadline = (str, isLead) => {
      const clean = String(str || '').replace(/^\*{1,2}|\*{1,2}$/g, '').trim();
      const colonM = clean.match(/^([^：:。！？!?]{4,28})[：:]\s*(.+)$/);
      if (colonM) return { title: colonM[1].replace(/\*\*/g, '').trim(), copy: colonM[2].trim() };
      const dashM = clean.match(/^([^—\-–。！？!?]{4,28})\s*(?:——|—|--)\s*(.+)$/);
      if (dashM) return { title: dashM[1].replace(/\*\*/g, '').trim(), copy: dashM[2].trim() };
      const sentM = clean.match(/^([^。！？!?]{6,30}[。！？!?]?)\s+(.+)$/);
      if (sentM) return { title: sentM[1].replace(/[。！？!?]+$/, '').trim(), copy: sentM[2].trim() };
      if (isLead) {
        const clauseM = clean.match(/^([^；;，,。！？!?]{8,38})[；;，,]\s*(.{14,})$/);
        if (clauseM) return { title: clauseM[1].replace(/\*\*/g, '').trim(), copy: clauseM[2].trim() };
      }
      return { title: '', copy: clean };
    };
    for (const ln of rawLines) {
      if (/^\d{4}[-/年]\d{1,2}[-/月]\d{1,2}日?(?:[^\n]{0,20})?$/.test(ln) && ln.length <= 32) {
        dateStr = ln;
        continue;
      }
      const mastM = ln.match(/^【([^】]*(?:总览|早报|快讯|局势|播报|晨报|简报|日报|新闻|\d{4}[-/年]\d{1,2}[-/月]\d{1,2}日?)[^】]*)】\s*(.*)$/);
      if (mastM) {
        const inner = mastM[1].trim();
        const dm = inner.match(/(\d{4}[-/年]\d{1,2}[-/月]\d{1,2}日?)/);
        if (dm && !dateStr) dateStr = dm[1].trim();
        const rest = (mastM[2] || '').trim() || inner.replace(dm ? dm[0] : '', '').replace(/^[·•\-\s]+|[·•\-\s]+$/g, '').trim();
        if (rest && !overviewStr) overviewStr = rest;
        continue;
      }
      const cleaned = ln.replace(/^(?:[·•\-*]|\d+[.、)])\s*/, '').trim();
      if (!cleaned) continue;
      let cat = '';
      let rest = cleaned;
      const bracketM = cleaned.match(/^(?:[（(]([^）)]{1,10})[）)]|【([^】]{1,10})】|\[([^\]]{1,10})\])\s*(.+)$/);
      if (bracketM) {
        cat = (bracketM[1] || bracketM[2] || bracketM[3] || '').trim();
        rest = (bracketM[4] || '').trim();
      } else {
        const pipeM = cleaned.match(/^([^｜|:：]{2,6})\s*[｜|]\s*(.+)$/);
        if (pipeM) { cat = pipeM[1].trim(); rest = pipeM[2].trim(); }
      }
      if (!cat) {
        const guessed = pickTone('', rest);
        cat = guessed === 'match' ? '赛事' : guessed === 'eco' ? '生态' : guessed === 'alert' ? '警戒' : guessed === 'rumor' ? '市井' : '城事';
      }
      const tone = pickTone(cat, rest);
      const { title, copy } = splitHeadline(rest, items.length === 0);
      items.push({ cat, tone, title, copy });
    }
    if (!items.length) return false;
    const lead = items[0];
    const restItems = items.slice(1);
    const directItems = restItems.slice(0, 4);
    const extraItems = restItems.slice(4);
    const cellHtml = it => `
      <article class="news-item tone-${it.tone}">
        <div class="news-item-head">
          <span class="news-cat tone-${it.tone}"><i class="news-cat-dot" aria-hidden="true"></i>${esc(it.cat)}</span>
          ${it.title ? `<h4 class="news-item-title">${esc(it.title)}</h4>` : ''}
        </div>
        <p class="news-txt">${esc(it.copy)}</p>
      </article>
    `;
    const dateFinal = dateStr || String(ctx?.state?.scene?.time || '').split(/\s+/)[0] || '';
    const newsIconSvg = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h11A1.5 1.5 0 0 1 18 5.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5.5Z"/><path d="M18 8h1.5A1.5 1.5 0 0 1 21 9.5V18a2 2 0 0 1-2 2h-3"/><path d="M7.5 8h7"/><path d="M7.5 11.5h4"/><path d="M7.5 15h7"/></svg>`;
    brand.innerHTML = `<span class="news-emblem" aria-hidden="true">${newsIconSvg}</span><span class="news-brand-title">每日快讯</span><em>联席早报</em>`;
    time.textContent = dateFinal;
    if (!host.querySelector('.news-fold-ind')) {
      time.insertAdjacentHTML('afterend', `<span class="news-fold-ind">${svg('chevron-d')}</span>`);
    }
    if (shot) { shot.hidden = true; shot.innerHTML = ''; }
    body.classList.add('is-text-only');
    // Remove any legacy pre-sheet nodes so upgraded sessions migrate cleanly in place.
    for (const ch of [...body.children]) {
      if (!ch.matches('.wt-raw, .news-thumb')) ch.remove();
    }
    const summaryPlace = ctx?.state?.scene?.place ? `${String(ctx.state.scene.place).split(/[·›>]/).slice(0, 3).join('·')}${ctx?.state?.scene?.weather ? ' · ' + ctx.state.scene.weather : ''}` : '';
    const summaryLine = overviewStr
      ? (overviewStr.length <= 8 && summaryPlace ? `${summaryPlace} · ${overviewStr}` : overviewStr)
      : (summaryPlace || '世界驯兽师联席新闻处早间同步');
    body.querySelector('.wt-raw').insertAdjacentHTML('afterend', `
      <div class="news-sheet">
        <div class="news-dateline">
          <span class="news-dateline-lead"><i class="news-dateline-mark" aria-hidden="true"></i><strong>当日概览</strong> · ${esc(summaryLine)}</span>
          <span class="news-dateline-cnt">共 ${items.length} 条电讯</span>
        </div>
        <section class="news-lead">
          <div class="news-lead-meta">
            <span class="news-cat tone-lead"><i class="news-cat-dot" aria-hidden="true"></i>${esc(lead.cat === '城事' ? '联席焦点' : lead.cat)}</span>
            <span class="news-lead-sep" aria-hidden="true">·</span>
            <span>世界驯兽师联席晨报 · 头版摘要</span>
          </div>
          ${lead.title ? `<h3 class="news-lead-headline">${esc(lead.title)}</h3>` : ''}
          <p class="news-lead-copy">${esc(lead.copy)}</p>
        </section>
        ${directItems.length ? `<div class="news-grid">${list(directItems, cellHtml)}</div>` : ''}
        ${extraItems.length ? `
          <details class="wt-fold-more news-more">
            <summary>展开其余 ${extraItems.length} 条电讯</summary>
            <div class="news-grid" style="margin-top:10px">${list(extraItems, cellHtml)}</div>
          </details>
        ` : ''}
        <footer class="news-foot"><span>世界驯兽师联席新闻处</span><span class="news-foot-rule" aria-hidden="true"></span><span>已同步至个人手环</span></footer>
      </div>
    `);
    return true;
  }

  function hydrate(host, ctx, floor, index) {
    const raw = host.querySelector('.wt-raw');
    if (!raw) return;
    if (host.matches('.wt-news-brief')) {
      if (host.querySelector('.news-sheet')) return;
      const newsText = raw.textContent.trim();
      if (!newsText) return;
      if (hydrateNews(host, newsText, ctx)) raw.hidden = true;
      return;
    }
    if (raw.hidden) return;
    const text = raw.textContent.trim();
    if (!text) return;
    const kind = host.dataset.p12Mini;
    let html;
    switch (kind) {
      case 'dex': html = renderDexFromMatch(text, ctx); break;
      case 'ticket': html = renderTicketFromMatch(text, { key: floor + ':t' + index, index }); break;
      case 'quest-done':
      case 'quest-accept': html = renderReceipt(text, kind === 'quest-accept'); break;
      case 'market': html = renderBlackMarketFromMatch(text); break;
      case 'bond': case 'evo': case 'newmove': case 'levelup': case 'encounter':
        html = renderCeremony(text, { ...ctx, ceremonyMode: kind });
        break;
      default:
        if (host.matches('.wt-phone')) html = renderPhoneFromMatch(text, ctx);
    }
    if (html) {
      raw.insertAdjacentHTML('afterend', html);
      raw.hidden = true;
    }
  }

  function mergeStories(doc) {
    for (const body of doc.querySelectorAll('.markdown-body')) {
      let first;
      for (const node of [...body.childNodes]) {
        if (node.nodeType !== 1) {
          if (node.nodeType === 3 && node.textContent.trim()) first = null;
          continue;
        }
        if (node.matches('.p12-story.wt-story')) {
          if (!first) { first = node; continue; }
          for (const child of [...node.childNodes]) {
            if (child.nodeName !== 'STYLE') first.append(child);
          }
          node.remove();
        } else if (!node.matches('iframe, [hidden], .p12-page-seed, br, style, script, details.wt-battle-fold, .p12-wild-host, .p12-tame-host')
          && !(node.querySelector('iframe') && !node.textContent.trim())) first = null;
      }
    }
  }

  function group(story, selector, name) {
    for (const node of [...story.children]) {
      if (node.parentElement !== story || !node.matches(selector)) continue;
      const next = node.nextElementSibling;
      if (!next?.matches(selector)) continue;
      const grid = story.ownerDocument.createElement('div');
      grid.className = name;
      node.before(grid);
      while (grid.nextElementSibling?.matches(selector)) grid.append(grid.nextElementSibling);
    }
  }

  function floorKey(story, ctx, st, fallback) {
    const floor = story.closest('[data-msg-index],[data-message-index],[data-chat-index],[data-message-id],[data-msg-id]');
    const d = floor?.dataset || {};
    const index = d.msgIndex ?? d.messageIndex ?? d.chatIndex;
    return d.messageId ?? d.msgId ?? st?.chatHistory?.[index]?.id ?? index ?? ctx.floorKey ?? fallback;
  }

  function paint(incomingCtx = {}) {
    const doc = incomingCtx.doc || root.document;
    if (!doc) return;
    if (!sessions.has(doc)) bind(doc);
    const prevCtx = sessions.get(doc) || {};
    const ctx = (prevCtx.hook && !incomingCtx.hook)
      ? { ...prevCtx, ...incomingCtx, hook: prevCtx.hook, avatarOf: prevCtx.avatarOf || incomingCtx.avatarOf, personRoleOf: prevCtx.personRoleOf || incomingCtx.personRoleOf, sprGet: prevCtx.sprGet || incomingCtx.sprGet, spriteNames: prevCtx.spriteNames || incomingCtx.spriteNames, state: incomingCtx.state || prevCtx.state }
      : { ...prevCtx, ...incomingCtx };
    sessions.set(doc, ctx);
    knownDocs.add(doc);
    if (root.P12_PROSE_V7_CSS) {
      let style = doc.getElementById('p12-prose-v7-css');
      if (!style) {
        style = doc.createElement('style');
        style.id = 'p12-prose-v7-css';
        doc.head.append(style);
      }
      if (style.textContent !== root.P12_PROSE_V7_CSS) style.textContent = root.P12_PROSE_V7_CSS;
    }
    doc.getElementById('p12-v4-stylesheet')?.remove();
    const prefs = stored('p12_s4b_prefs_v1');
    const rPrefs = stored('p12_reading_prefs');
    const hub = root.P12InteractionHub;
    let st = hub?.reconcile?.()?.st;
    if (!st) {
      const appEl = doc.getElementById('app');
      st = appEl?._vnode?.component?.setupState ?? appEl?.__vue_app__?._instance?.setupState ?? appEl?.__vueParentComponent?.setupState ?? null;
    }
    mergeStories(doc);
    const stories = [...doc.querySelectorAll('.p12-story.wt-story')];
    const counts = new Map();
    const theme = prefs?.theme === 'night' ? 'night' : 'day';
    const font = (rPrefs?.font || prefs?.proseFont || 'sans');
    if (doc.documentElement) doc.documentElement.dataset.proseFont = font;
    const rawScale = Number(rPrefs?.scale);
    const scaleStr = Number.isFinite(rawScale) && rawScale > 0
      ? (Math.max(70, Math.min(160, rawScale)) / 100).toFixed(2)
      : null;
    // 预先算出真实剧情 assistant 楼层索引列表（跳过第 0 楼开场白 <<<WT_OPENING>>> / 无状态栏表单）
    const W = root.P12Wardrobe;
    const histArr = Array.isArray(st?.chatHistory) ? st.chatHistory : [];
    const storyAssistIndices = [];
    if (histArr.length) {
      let aCnt = 0;
      for (let hi = 0; hi < histArr.length; hi++) {
        const hm = histArr[hi];
        if (!hm || hm.role !== 'assistant') continue;
        const text = Array.isArray(hm.content) ? hm.content.map(p => typeof p === 'string' ? p : p?.text || '').join('\n') : hm.content;
        if (typeof text !== 'string') continue;
        const isOpeningForm = aCnt === 0 && (
          /<<<WT_OPENING>>>|wt-reg-form|驯兽师登记表|世界驯兽师协会.*报到/.test(text)
          || (!/<status>/i.test(text) && !/\[场景[|｜]/.test(text))
        );
        if (!isOpeningForm) storyAssistIndices.push({ assistIdx: aCnt, histIdx: hi, msgId: hm.id != null ? String(hm.id) : null });
        aCnt++;
      }
    }
    const readScopeCfg = () => {
      try {
        const c0 = st?.currentCharacter;
        const cid = c0?.uuid || c0?.name || 'card';
        const brRaw = st?.currentStoryBranch || st?.storyRouteMap?.activeBranchId;
        const br = (typeof brRaw === 'object' ? brRaw?.id : brRaw) || 'main';
        const sc = scope(ctx, st);
        const candidates = [...new Set([
          cid + '|' + br,
          cid + ':' + br,
          sc,
          sc.replace(':', '|'),
          sc.replace('|', ':')
        ].filter(Boolean))];
        let best = null, bestTs = -1;
        for (const sk of candidates) {
          const parsed = stored('p12_hero_cfg:' + sk);
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            const ts = Number(parsed.updatedAt || 0);
            if (!best || ts > bestTs) { best = parsed; bestTs = ts; }
          }
        }
        return best || {};
      } catch { return {}; }
    };
    const scopeCfg = readScopeCfg();
    const wardrobeTlCache = Object.create(null);
    const timelineFor = (who) => {
      const ch = W?.findChar?.(who);
      if (!ch) return null;
      if (!wardrobeTlCache[ch.id]) wardrobeTlCache[ch.id] = W.resolveTimeline(ch.id, histArr, '');
      return wardrobeTlCache[ch.id];
    };
    const storyOffset = storyAssistIndices.length >= stories.length ? (storyAssistIndices.length - stories.length) : 0;
    const dlgAvatarMode = ['all', 'npc', 'off'].includes(rPrefs?.dlgAvatar) ? rPrefs.dlgAvatar : 'all';
    for (const [i,story] of stories.entries()) {
      if (story.dataset.theme !== theme) story.dataset.theme = theme;
      if (story.dataset.proseFont !== font) story.dataset.proseFont = font;
      if (story.dataset.dlgAvatar !== dlgAvatarMode) story.dataset.dlgAvatar = dlgAvatarMode;
      if (scaleStr) story.style.setProperty('--prose-scale', scaleStr);
      else story.style.removeProperty('--prose-scale');
      const setOrClear = (k, val) => val ? story.style.setProperty(k, val) : story.style.removeProperty(k);
      setOrClear('--prose-text-color', rPrefs?.text);
      setOrClear('--prose-quote-color', rPrefs?.quote);
      setOrClear('--prose-thought-color', rPrefs?.thought);
      setOrClear('--prose-term-color', rPrefs?.term);
      const floor = scope(ctx, st) + ':m' + floorKey(story, ctx, st, i);
      // 定位本 .p12-story 对应的聊天楼层信息（用于按楼层渲染塞蕾丝等角色当时穿的衣服）
      const domFloor = story.closest('[data-msg-index],[data-message-index],[data-chat-index],[data-message-id],[data-msg-id]');
      const fd = domFloor?.dataset || {};
      const mappedRec = storyAssistIndices[i + storyOffset] || (storyAssistIndices.length ? storyAssistIndices[storyAssistIndices.length - 1] : null);
      const floorOpts = {
        msgId: fd.messageId ?? fd.msgId ?? mappedRec?.msgId ?? null,
        histIdx: (fd.msgIndex ?? fd.messageIndex ?? fd.chatIndex) != null ? Number(fd.msgIndex ?? fd.messageIndex ?? fd.chatIndex) : (mappedRec?.histIdx ?? null),
        assistIdx: mappedRec?.assistIdx ?? null
      };
      const floorCtx = {
        ...ctx,
        avatarOf: (who, note, kind) => {
          if (W && W.findChar(who)) {
            const eff = W.resolveEffective(who, kind || 'head', { history: histArr, timeline: timelineFor(who), cfg: scopeCfg, ...floorOpts });
            if (eff && eff.url) return { url: eff.url, kind: 'person' };
          }
          return ctx.avatarOf?.(who, note, kind, floorOpts);
        }
      };
      const roleOf = (who) => (ctx.personRoleOf?.(who) || worldRoleFallback(st, who) || '');
      const people = present(story, i === stories.length - 1 ? ctx.state : null);
      const pool = people.concat((ctx.state?.favor || []).map(person));
      const poolNote = new Map();
      for (const p of pool) { if (p?.name && p.tag && !poolNote.has(p.name)) poolNote.set(p.name, p.tag); }
      const heroId = resolveHeroIdentity(floorCtx, st, histArr);
      const floorHeroRank = resolveHeroRank(extractFloorHeroMeta(story, floorCtx?.state));
      paragraphs(story);
      story.querySelectorAll('.wt-scene-broadcast').forEach(el => scene(el, people, floorCtx));
      applyDialogues(story, pool, floorCtx, scopeCfg, heroId, roleOf, floorHeroRank);
      for (const meter of story.querySelectorAll('.wt-fighter meter:not([value])')) meter.value = parseInt(meter.textContent,10) || 0;
      for (const host of story.querySelectorAll('.wt-news-brief,.wt-phone.wt-notif-stack,[data-p12-mini]')) {
        const k = floor + ':' + host.dataset.p12Mini;
        const index = counts.get(k) || 0;
        counts.set(k, index + 1);
        hydrate(host, floorCtx, floor, index);
      }
      for (const ph of story.querySelectorAll('[data-p12-want-av]')) {
        const who = ph.dataset.p12WantAv;
        const note = poolNote.get(who) || ph.dataset.p12WantNote || '';
        const avObj = floorCtx.avatarOf?.(who, note, 'head');
        const u = urlOf(avObj);
        if (u) {
          const img = doc.createElement('img');
          img.className = ph.dataset.p12AvCls || 'p12-dlg-avatar';
          img.src = u;
          img.alt = who;
          img.dataset.p12AvWho = who;
          if (note) img.dataset.p12AvNote = note;
          ph.replaceWith(img);
        }
      }
      // 热升级兜底：已渲染的对白气泡若尚未剥离外层引号，补打无损标记
      for (const dlgP of story.querySelectorAll('.p12-dlg p.p12-dlg-text')) {
        wrapOuterQuoteMarks(dlgP);
      }
      // 实时原地刷新已渲染头像与档位（支持塞蕾丝换装、主角换装、以及精灵表异步加载完成后自愈路人/档位色彩）
      for (const img of story.querySelectorAll('img[data-p12-av-who]')) {
        const who = img.dataset.p12AvWho;
        if (!who) continue;
        const note = poolNote.get(who) || img.dataset.p12AvNote || '';
        const avObj = floorCtx.avatarOf?.(who, note, 'head');
        const u = urlOf(avObj);
        if (u && img.src !== u) img.src = u;
        const row = img.closest('.p12-dlg');
        if (row && row.dataset.p12DlgSpeaker !== '@player') {
          const nextTier = classifyDialogueTier(who, note || row.dataset.p12DlgNote || '', avObj, false, roleOf(who));
          const nextBadge = nextTier.badge || '';
          if (row.dataset.p12DlgTier !== nextTier.tier || (row.dataset.p12DlgBadge || '') !== nextBadge) {
            row.className = `p12-dlg tier-${nextTier.tier}`;
            row.dataset.p12DlgTier = nextTier.tier;
            row.dataset.p12DlgBadge = nextBadge;
            const hd = row.querySelector('.p12-dlg-head');
            if (hd) hd.innerHTML = buildDlgHeadHtml(who, nextTier, note || row.dataset.p12DlgNote || '');
          }
        }
      }
      const heroInfo = resolveHeroAvatar(scopeCfg, floorCtx, heroId.displayName);
      const heroHeadHtml = buildDlgHeadHtml(heroId.displayName, { tier: 'hero', badge: floorHeroRank.badge, starOnly: false }, floorHeroRank.sub);
      for (const hav of story.querySelectorAll('[data-p12-hero-av]')) {
        if (hav.dataset.p12HeroSig !== heroInfo.sig) {
          hav.outerHTML = heroInfo.html;
        }
      }
      for (const hrow of story.querySelectorAll('.p12-dlg.tier-hero')) {
        const wantCls = `p12-dlg tier-hero hero-r${floorHeroRank.level}`;
        if (hrow.className !== wantCls) hrow.className = wantCls;
        hrow.dataset.p12HeroRank = String(floorHeroRank.level);
        hrow.dataset.p12DlgBadge = floorHeroRank.badge || '';
        const hd = hrow.querySelector('.p12-dlg-head');
        if (hd && hd.innerHTML !== heroHeadHtml) hd.innerHTML = heroHeadHtml;
      }
      for (const ph of story.querySelectorAll('[data-p12-want-spr]')) {
        const sp = ph.dataset.p12WantSpr;
        const u = urlOf(ctx.sprGet?.(sp));
        if (u) {
          const img = doc.createElement('img');
          img.className = ph.dataset.p12SprCls || 'p12-dex-sprite';
          img.src = u;
          img.alt = sp;
          ph.replaceWith(img);
        }
      }
      group(story, '.p12-dex-wrap', 'p12-dex-multi');
      group(story, '.p12-ceremony,.p12-bounty-host', 'p12-cards-multi');
    }
    if (hub) syncTickets(doc, hub);
  }

  function detachHook(oldHook) {
    if (!oldHook) return;
    for (const d of knownDocs) {
      const c = sessions.get(d);
      if (c && c.hook === oldHook) {
        const next = { ...c };
        delete next.hook;
        sessions.set(d, next);
      }
    }
  }

  root.P12ProseV7 = { paint: paint, pickSceneArt: pickSceneArt, detachHook: detachHook, resolveHeroRank: resolveHeroRank, rev: PROSE_V7_REV };
  root.__p12S4BProseLocked = true;
  root.__p12ProseV7Rev = PROSE_V7_REV;
})(window);

;
window.__p12S4BProseLocked=true;
;
// hook/instant-vars.js — 契约之城即时变量引擎（对标《晓之夜歌》vista-ui 即时结算架构）
// 直接读写 RP-Hub 宿主的 uiTemplate (p12-current-status-v1) variableState 与 changeLog，
// 支持自动检测/一键开启 UI 模板、手环端确定性数值即改、单步撤销与战斗/野外结果回写。
(function (root) {
  'use strict';

  var TEMPLATE_ID = 'p12-current-status-v1';
  var SOURCE_TAG = 'p12-wristband';
  var SCHEMA_KEYS = [
    'name', 'license', 'badges', 'rank', 'funds', 'fundsNum', 'injury', 'difficulty',
    'team', 'others', 'present', 'favor', 'bag', 'schedule', 'messages', 'record',
    'dexCount', 'moveDex', 'scene', '_settledIds'
  ];

  // 协会标准补给站目录（仅含通用合法常备物资，金额明码标价，即买即算）
  var SHOP_CATALOG = [
    { id: 'spray_basic', name: '基础回复喷雾', price: 150, desc: '恢复单只异兽 30% 体力，疲劳 -10' },
    { id: 'spray_high', name: '高效回复喷雾', price: 600, desc: '恢复单只异兽 60% 体力，疲劳 -20' },
    { id: 'remedy', name: '状态清解剂', price: 300, desc: '解除异兽异常伤势，疲劳 -15' },
    { id: 'energy_cube', name: '异兽能量方块', price: 150, desc: '体力 +15%，疲劳 -25，羁绊 +2' },
    { id: 'ball_normal', name: '普通契约球', price: 18000, desc: '野外结契或替换备球（战斗界面可用）' },
    { id: 'ball_great', name: '高级契约球', price: 45000, desc: '较高捕捉加成契约球' },
    { id: 'food', name: '随身干粮', price: 40, desc: '旅行常备口粮，野外喂食或安抚野生异兽时可迅速降低戒心' },
    { id: 'bait', name: '夜光甜果饵', price: 180, desc: '散发淡甜清香的特制果饵，野外投喂安抚能大幅提升亲近度' },
    { id: 'medkit', name: '便携急救包', price: 250, desc: '优先包扎驯兽师伤势，也可救治异兽' }
  ];

  // 确定性消耗品结算表（匹配名称关键词，按具体度由高到低排）
  var ITEM_EFFECTS = [
    { re: /满血药|全复药|全回复|秘制回复/, hp: 100, fatigue: -40, clearInjury: true, label: '满体+清伤+疲劳-40' },
    { re: /高效回复喷雾|高级伤药|好伤药|高级回复/, hp: 60, fatigue: -20, label: '体力+60% · 疲劳-20' },
    { re: /基础回复喷雾|回复喷雾|普通伤药|伤药/, hp: 30, fatigue: -10, label: '体力+30% · 疲劳-10' },
    { re: /状态清解剂|清解剂|解毒药|万能药|活力碎片/, hp: 10, fatigue: -15, clearInjury: true, label: '清伤 · 体力+10% · 疲劳-15' },
    { re: /能量方块|异兽口粮|特制零食|营养膏/, hp: 15, fatigue: -25, bond: 2, label: '体力+15% · 疲劳-25 · 羁绊+2' },
    { re: /急救包|绷带|医疗包|止血/, hp: 25, clearInjury: true, canTreatTamer: true, label: '清伤（优先驯兽师）' }
  ];

  function clone(v) {
    if (v === undefined) return undefined;
    try { return JSON.parse(JSON.stringify(v)); } catch (e) { return v; }
  }

  function clamp(n, lo, hi) {
    n = Number(n);
    if (!isFinite(n)) return lo;
    return Math.max(lo, Math.min(hi, Math.round(n)));
  }

  function matchItemEffect(name) {
    var s = String(name || '').trim();
    if (!s) return null;
    for (var i = 0; i < ITEM_EFFECTS.length; i++) {
      if (ITEM_EFFECTS[i].re.test(s)) return ITEM_EFFECTS[i];
    }
    return null;
  }

  function formatFunds(num, oldStr) {
    var n = Math.max(0, Math.round(Number(num) || 0));
    var raw = String(oldStr || '');
    var symMatch = raw.match(/^(¥|￥|\$|€|£|JPY\s*|RMB\s*)/i);
    var sym = symMatch ? symMatch[1] : '¥';
    return sym + n.toLocaleString('en-US');
  }

  function parseFundsNum(state) {
    if (state && state.fundsNum != null && isFinite(Number(state.fundsNum))) return Number(state.fundsNum);
    var m = String((state && state.funds) || '').replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
    return m ? Number(m[0]) : 0;
  }

  function getTemplateList(st) {
    if (!st) return [];
    if (Array.isArray(st.activeUiTemplates) && st.activeUiTemplates.length) return st.activeUiTemplates;
    if (Array.isArray(st.currentUiTemplates) && st.currentUiTemplates.length) return st.currentUiTemplates;
    if (st.currentCharacter && Array.isArray(st.currentCharacter.uiTemplates)) return st.currentCharacter.uiTemplates;
    if (Array.isArray(st.globalUiTemplates)) return st.globalUiTemplates;
    return [];
  }

  function isOurTemplate(t) {
    if (!t || typeof t !== 'object') return false;
    if (t.id === TEMPLATE_ID || t.name === '契约之城 · 即时状态') return true;
    var html = String(t.htmlTemplate || '');
    return html.indexOf('data-p12-field=') >= 0 || html.indexOf('wt-terminal-root') >= 0;
  }

  function findTemplate(st) {
    var lists = [
      st && st.activeUiTemplates,
      st && st.currentUiTemplates,
      st && st.currentCharacter && st.currentCharacter.uiTemplates,
      st && st.globalUiTemplates
    ];
    for (var i = 0; i < lists.length; i++) {
      var arr = lists[i];
      if (!Array.isArray(arr)) continue;
      for (var j = 0; j < arr.length; j++) {
        if (isOurTemplate(arr[j])) return arr[j];
      }
    }
    return null;
  }

  // 检测 RP-Hub 宿主的 UI 模板设置是否符合强制游玩要求
  function getHostStatus(st) {
    var hasSettings = !!(st && st.settings && typeof st.settings === 'object');
    var tpl = findTemplate(st);
    var uiEnabled = hasSettings ? !!st.settings.uiTemplateEnabled : false;
    var mainModel = hasSettings ? !!st.settings.uiTemplateMainModelAnalysis : false;
    var injectCtx = hasSettings ? !!st.settings.uiTemplateInjectContext : false;
    var tplFound = !!tpl;
    var tplEnabled = tpl ? tpl.enabled !== false : false;
    var locked = hasSettings ? !(uiEnabled && tplFound && tplEnabled) : false;
    return {
      hasHostSettings: hasSettings,
      uiTemplateEnabled: uiEnabled,
      mainModelMode: mainModel,
      injectContext: injectCtx,
      templateFound: tplFound,
      templateEnabled: tplEnabled,
      locked: locked,
      readyToWrite: !!characterKey(st) && tplFound && (!hasSettings || (uiEnabled && tplEnabled))
    };
  }

  function characterKey(st) {
    var c = st && st.currentCharacter;
    var id = c && typeof c === 'object' ? (c.uuid || c.id) : null;
    return id === 0 || id ? String(id) : '';
  }

  function syncRuntimeSnapshot(st, tpl) {
    var uuid = characterKey(st);
    if (!tpl || !uuid) return null;
    var branch = (st.currentStoryBranch && st.currentStoryBranch.id) ||
      (st.storyRouteMap && st.storyRouteMap.activeBranchId) || scopeOf(st).split('|').pop() || 'main';
    var key = branch === 'main' ? String(uuid) : uuid + '__branch__' + branch;
    var targets = new Set([tpl]);
    function collect(list) {
      if (!Array.isArray(list)) return false;
      var matched = false;
      list.forEach(function (t) {
        if (t && (t === tpl || (tpl.id && t.id === tpl.id) || (!tpl.id && !t.id && isOurTemplate(t)))) {
          targets.add(t);
          matched = true;
        }
      });
      return matched;
    }
    collect(st.currentCharacter.uiTemplates);
    var globalMatch = collect(st.globalUiTemplates);
    var previous = [];
    function restore() {
      previous.forEach(function (item) {
        if (item.present) item.target.runtimeByCharacter = item.map;
        else delete item.target.runtimeByCharacter;
      });
    }
    try {
      targets.forEach(function (target) {
        var map = target.runtimeByCharacter;
        previous.push({ target: target, map: map, present: Object.prototype.hasOwnProperty.call(target, 'runtimeByCharacter') });
        target.runtimeByCharacter = Object.assign({}, map, { [key]: {
          variableState: clone(tpl.variableState || {}), changeLog: clone(tpl.changeLog || [])
        } });
      });
    } catch (err) { restore(); return null; }
    return { branch: branch, globalMatch: globalMatch, restore: restore };
  }

  function touchCharacterUiTemplates(st, tpl) {
    var snapshot = syncRuntimeSnapshot(st, tpl);
    if (!snapshot) return false;
    var c = st.currentCharacter, saved = false;
    try {
      if (Array.isArray(c.uiTemplates)) c.uiTemplates = c.uiTemplates.slice();
      if (snapshot.globalMatch) st.globalUiTemplates = st.globalUiTemplates.slice();
      if (typeof st.saveGlobalUiTemplateRuntimeForCharacter === 'function' &&
          st.saveGlobalUiTemplateRuntimeForCharacter(c, snapshot.branch) === false) return false;
      saved = typeof st.saveData !== 'function' || st.saveData() !== false;
      return saved;
    } catch (err) { return false; }
    finally { if (!saved) snapshot.restore(); }
  }

  function restoreTemplate(st, tpl, state, log) {
    var previousState = tpl.variableState, previousLog = tpl.changeLog;
    tpl.variableState = state;
    tpl.changeLog = log;
    if (!touchCharacterUiTemplates(st, tpl)) {
      tpl.variableState = previousState;
      tpl.changeLog = previousLog;
      return { ok: false, reason: '状态同步失败，请稍后重试' };
    }
    broadcastSnapshot(st, state);
    return { ok: true, state: state };
  }

  function messageVersion(m, index) {
    var s = typeof m.content === 'string' ? m.content : JSON.stringify(m.content || '');
    var h = 5381, i = s.length;
    while (i) h = ((h << 5) + h + s.charCodeAt(--i)) | 0;
    return JSON.stringify([m.id ?? index, (h >>> 0).toString(36)]);
  }

  function stampLogs(st, tpl) {
    var history = st.chatHistory || [], versions = new Map(), turn = 0;
    history.forEach(function (m, i) {
      if (!m) return;
      if (m.role === 'user') turn++;
      if (m.role === 'assistant' && m.content) versions.set(turn, [m, i]);
    });
    (tpl.changeLog || []).forEach(function (entry) {
      var pair = versions.get(entry.turn);
      if (pair && !entry._p12Version) entry._p12Version = messageVersion(pair[0], pair[1]);
    });
  }

  // 一键强制开启宿主 UI 模板与主模型分析
  function enableUiTemplate(st) {
    if (!characterKey(st)) return { ok: false, reason: '未连接宿主状态' };
    var tpl = findTemplate(st);
    if (!tpl) return { ok: false, reason: '未在当前角色卡找到状态模板 ' + TEMPLATE_ID };
    if (st.settings && typeof st.settings === 'object') {
      st.settings.uiTemplateEnabled = true;
      st.settings.uiTemplateMainModelAnalysis = true;
      st.settings.uiTemplateInjectContext = true;
    }
    tpl.enabled = true;
    if (!touchCharacterUiTemplates(st, tpl)) return { ok: false, reason: '状态同步失败，请稍后重试' };
    return { ok: true, status: getHostStatus(st) };
  }

  function scopeOf(st) {
    var c = (st && st.currentCharacter) || {};
    var who = String(characterKey(st) || c.name || 'card');
    var branch = st && st.currentStoryBranch;
    var br = (branch && branch.id) || (st && st.storyRouteMap && st.storyRouteMap.activeBranchId) ||
      (typeof branch === 'string' && branch) || 'main';
    return who + '|' + br;
  }

  function currentTurn(st) {
    var h = (st && Array.isArray(st.chatHistory)) ? st.chatHistory : [];
    return h.filter(function (m) { return m && m.role === 'user'; }).length;
  }

  function hasUsefulState(vs) {
    return !!(vs && typeof vs === 'object' && (vs.name || (Array.isArray(vs.team) && vs.team.length)));
  }

  function normMoveStr(m) {
    if (m == null) return '';
    if (typeof m === 'string') {
      var s = m.trim();
      return (!s || s === '[object Object]') ? '' : s;
    }
    if (typeof m === 'object') {
      var name = String(m['名'] != null ? m['名'] : (m.name != null ? m.name : '')).trim();
      if (!name || name === '[object Object]') return '';
      var type = String(m['属性'] != null ? m['属性'] : (m.type != null ? m.type : '')).replace(/属性$/, '').trim();
      var tier = String(m['档'] != null ? m['档'] : (m.tier != null ? m.tier : '')).trim();
      var meta = [type, tier].filter(Boolean).join('·');
      return meta ? (name + '（' + meta + '）') : name;
    }
    return '';
  }

  function normFavorItem(x) {
    if (!x) return null;
    if (typeof x === 'object') {
      var who = String(x.who != null ? x.who : (x.name != null ? x.name : '')).trim();
      if (!who) return null;
      return { who: who, text: String(x.text != null ? x.text : '').trim() };
    }
    if (typeof x === 'string') {
      var s = x.trim();
      if (!s) return null;
      var m = s.match(/^(\S+)\s+([\s\S]+)$/);
      if (m) return { who: m[1].trim(), text: m[2].trim() };
      return { who: s, text: '' };
    }
    return null;
  }

  function uniqueMessages(list) {
    var seen = new Set();
    return list.filter(function (m) {
      if (!m) return false;
      var key = m.from + ':' + m.text;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    }).slice(-30);
  }

  function sanitizeBaseToSchema(baseState) {
    var out = {};
    if (!baseState || typeof baseState !== 'object') return out;
    for (var i = 0; i < SCHEMA_KEYS.length; i++) {
      var k = SCHEMA_KEYS[i];
      if (Object.prototype.hasOwnProperty.call(baseState, k) && baseState[k] !== undefined) {
        out[k] = clone(baseState[k]);
      }
    }
    // 清理团队内部非 schema 字段并规范化招式/仓库为字符串数组，保证严格通过 RP-Hub 校验
    if (Array.isArray(out.team)) {
      var teamAllowed = {
        nick: 1, species: 1, stage: 1, types: 1, where: 1, hasBall: 1, hp: 1, injury: 1,
        fatigue: 1, bond: 1, bondTier: 1, growth: 1, training: 1, moves: 1,
        storage: 1, level: 1, exp: 1, expNeed: 1, bottleneck: 1
      };
      out.team = out.team.map(function (b) {
        if (!b || typeof b !== 'object') return b;
        var nb = {};
        Object.keys(teamAllowed).forEach(function (tk) {
          if (Object.prototype.hasOwnProperty.call(b, tk) && b[tk] !== undefined) nb[tk] = b[tk];
        });
        if (Array.isArray(nb.moves)) nb.moves = nb.moves.map(normMoveStr).filter(Boolean);
        if (Array.isArray(nb.storage)) nb.storage = nb.storage.map(normMoveStr).filter(Boolean);
        return nb;
      });
    }
    if (Array.isArray(out.messages)) out.messages = uniqueMessages(out.messages);
    if (Array.isArray(out.favor)) {
      out.favor = out.favor.map(normFavorItem).filter(Boolean);
    }
    return out;
  }

  // 当宿主全局未挂载 RPHubUiTemplateUtils（如精简测试环境）时使用的等价原子合入器
  function localApplyUpdate(tpl, patch, turn) {
    if (!tpl.variableState || typeof tpl.variableState !== 'object') tpl.variableState = {};
    var changes = {};
    var keys = Object.keys(patch || {});
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var fromVal = clone(tpl.variableState[k]);
      var toVal = clone(patch[k]);
      if (JSON.stringify(fromVal) !== JSON.stringify(toVal)) {
        tpl.variableState[k] = toVal;
        changes[k] = { from: fromVal === undefined ? null : fromVal, to: toVal };
      }
    }
    var count = Object.keys(changes).length;
    if (count > 0) {
      if (!Array.isArray(tpl.changeLog)) tpl.changeLog = [];
      tpl.changeLog.unshift({
        id: 'p12-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
        time: Date.now(),
        source: SOURCE_TAG,
        model: '',
        turn: turn,
        changes: changes
      });
      tpl.changeLog = tpl.changeLog.slice(0, 50);
    }
    return { changed: count > 0, fieldCount: count };
  }

  function broadcastSnapshot(st, state) {
    var snapState = clone(state || {});
    var ready = !!(snapState && snapState.name && snapState.scene && snapState.scene.time);
    var prev = root.P12UiState;
    var seq = (prev && isFinite(Number(prev.seq))) ? (Number(prev.seq) + 1) : 1;
    var snap = { version: 2, seq: seq, scope: scopeOf(st), ready: ready, fields: snapState };
    try { root.P12UiState = snap; } catch (e) {}
    try {
      if (typeof root.dispatchEvent === 'function' && typeof root.CustomEvent === 'function') {
        root.dispatchEvent(new root.CustomEvent('p12-ui-state', { detail: snap }));
      }
    } catch (e) {}
    return snap;
  }

  // 将变更提交进 RP-Hub variableState 与 changeLog，并立即广播
  function commit(st, patch, summary, opts) {
    opts = opts || {};
    if (!characterKey(st)) return { ok: false, reason: '未连接宿主状态' };
    var tpl = findTemplate(st);
    if (!tpl) {
      return { ok: false, reason: '未在当前角色卡找到状态模板 ' + TEMPLATE_ID };
    }
    var status = getHostStatus(st);
    if (status.locked) {
      return { ok: false, locked: true, reason: '请先开启 RP-Hub UI 模板后再执行即时结算' };
    }

    var mergedPatch = {};
    // 若模板变量尚未初始化，先以当前可靠基线补齐所有 schema 字段，防止丢失数据
    if (!hasUsefulState(tpl.variableState) && opts.baseState) {
      var base = sanitizeBaseToSchema(opts.baseState);
      Object.keys(base).forEach(function (k) { mergedPatch[k] = base[k]; });
    }
    Object.keys(patch || {}).forEach(function (k) {
      mergedPatch[k] = clone(patch[k]);
    });

    if (Array.isArray(mergedPatch.messages)) mergedPatch.messages = uniqueMessages(mergedPatch.messages);
    else if (tpl.variableState && Array.isArray(tpl.variableState.messages)) {
      var messages = uniqueMessages(tpl.variableState.messages);
      if (messages.length !== tpl.variableState.messages.length) mergedPatch.messages = messages;
    }
    var turn = currentTurn(st);
    var previous = clone({ state: tpl.variableState, log: tpl.changeLog });
    function abort(reason) {
      tpl.variableState = previous.state;
      tpl.changeLog = previous.log;
      return { ok: false, reason: reason || '状态同步失败，请稍后重试' };
    }
    try {
    var utils = root.RPHubUiTemplateUtils;
    var res;
    if (utils && typeof utils.applyUiTemplateUpdateListToTemplate === 'function') {
      // Internal keys are outside the host schema. Keep their undo baseline on the same log entry.
      var ids = mergedPatch._settledIds;
      var priorIds = (tpl.variableState && tpl.variableState._settledIds) || [];
      delete mergedPatch._settledIds;
      res = utils.applyUiTemplateUpdateListToTemplate(
        tpl,
        [{ id: tpl.id, variables: mergedPatch }],
        { model: '', turn: turn, source: SOURCE_TAG }
      );
      if (!res || res.error || res.ok === false) return abort(res && (res.reason || res.error));
      if (res && res.changed && ids && tpl.changeLog && tpl.changeLog[0] && tpl.changeLog[0].changes) {
        tpl.variableState._settledIds = ids;
        tpl.changeLog[0].changes._settledIds = { from: priorIds, to: clone(ids) };
      } else if (res && ids) {
        res = localApplyUpdate(tpl, { _settledIds: ids }, turn);
      } else if (tpl.variableState && priorIds.length) tpl.variableState._settledIds = priorIds;
    } else {
      res = localApplyUpdate(tpl, mergedPatch, turn);
    }

    if (res && res.changed && Array.isArray(tpl.changeLog) && tpl.changeLog[0] && summary) {
      tpl.changeLog[0]._label = String(summary).slice(0, 120);
    }
    stampLogs(st, tpl);
    if (!touchCharacterUiTemplates(st, tpl)) return abort();
    } catch (error) { return abort(); }
    broadcastSnapshot(st, tpl.variableState);

    return {
      ok: true,
      changed: !!(res && res.changed),
      fieldCount: (res && res.fieldCount) || 0,
      summary: summary || '已即时同步',
      state: tpl.variableState
    };
  }

  function setByDotPath(obj, dotPath, val) {
    var parts = String(dotPath || '').split('.').filter(Boolean);
    if (!parts.length) return;
    var cur = obj;
    for (var i = 0; i < parts.length - 1; i++) {
      var p = parts[i];
      if (!cur[p] || typeof cur[p] !== 'object') cur[p] = {};
      cur = cur[p];
    }
    cur[parts[parts.length - 1]] = val;
  }

  function canRestore(entry) {
    var keys = Object.keys(entry.changes || {});
    return keys.length > 0 && keys.every(function (k) {
      var ch = entry.changes[k];
      return k && !/(^|\.)(__proto__|prototype|constructor)(\.|$)/.test(k) &&
        ch && Object.prototype.hasOwnProperty.call(ch, 'from') && ch.from !== undefined;
    });
  }

  function restoreChanges(state, entry) {
    Object.keys(entry.changes).forEach(function (k) {
      var from = clone(entry.changes[k].from);
      if (k === '$root') state = from || {};
      else setByDotPath(state, k, from);
    });
    return state;
  }

  function rollbackToTurn(st, targetTurn, baseline, opts) {
    if (!characterKey(st)) return { ok: false, reason: '未连接宿主状态' };
    var tpl = findTemplate(st);
    if (!tpl || !Number.isInteger(targetTurn) || targetTurn < 0) return { ok: false };
    var inclusive = !!(opts && opts.inclusive);
    var isRolled = function (c) { return inclusive ? c.turn >= targetTurn : c.turn > targetTurn; };
    var log = Array.isArray(tpl.changeLog) ? tpl.changeLog : [];
    if (opts && opts.replacedVersion) {
      // Replay the surviving writes over the original baseline. An unmarked write may
      // already belong to the replacement message, so never infer ownership by turn.
      var old = function (c) { return c.turn === targetTurn && c._p12Version === opts.replacedVersion; };
      var current = clone(tpl.variableState || {});
      var survivors = [];
      clone(log).forEach(function (entry) {
        if (!old(entry)) { survivors.push(entry); return; }
        if (!canRestore(entry)) return;
        Object.keys(entry.changes).forEach(function (key) {
          var change = entry.changes[key];
          var next = survivors.slice().reverse().find(function (c) {
            return c.changes && Object.keys(c.changes).some(function (k) {
              return k === '$root' || key === '$root' || k === key || k.startsWith(key + '.') || key.startsWith(k + '.');
            });
          });
          if (key === '_settledIds') {
            var removed = (change.to || []).filter(function (id) { return !(change.from || []).includes(id); });
            var keep = function (id) { return !removed.includes(id); };
            if (Array.isArray(current[key])) current[key] = current[key].filter(keep);
            survivors.forEach(function (c) {
              var ids = c.changes && c.changes[key];
              if (ids && Array.isArray(ids.from)) ids.from = ids.from.filter(keep);
              if (ids && Array.isArray(ids.to)) ids.to = ids.to.filter(keep);
            });
          } else if (next) {
            if (next.changes[key]) next.changes[key].from = clone(change.from);
          } else {
            var value = key === '$root' ? current : key.split('.').reduce(function (o, k) { return o && o[k]; }, current);
            if (JSON.stringify(value) !== JSON.stringify(change.to)) return;
            if (key === '$root') current = clone(change.from || {});
            else setByDotPath(current, key, clone(change.from));
          }
        });
      });
      if (survivors.length !== log.length) {
        return restoreTemplate(st, tpl, current, survivors);
      }
      return { ok: true, state: current };
    }
    var future = log.filter(isRolled);
    var precise = future.length && future.every(function (c) { return c.source === SOURCE_TAG && canRestore(c); });
    var state = clone(tpl.variableState || {});
    if (precise) {
      future.forEach(function (c) { state = restoreChanges(state, c); });
    }
    var newerScene = baseline && baseline.scene && state.scene && state.scene.time && baseline.scene.time &&
      state.scene.time !== baseline.scene.time;
    if (!precise || newerScene || (baseline !== undefined && !hasUsefulState(state))) {
      if (baseline === undefined) return { ok: false, reason: '缺少回退基线，无法撤销' };
      var ids = state._settledIds;
      if (!precise) {
        var last = log.find(function (c) { return !isRolled(c) && c.changes && c.changes._settledIds; });
        ids = last && last.changes._settledIds.to;
      }
      state = sanitizeBaseToSchema(baseline);
      if (Array.isArray(ids)) state._settledIds = clone(ids);
    }
    return restoreTemplate(st, tpl, state, log.filter(function (c) { return !isRolled(c); }));
  }

  function undoLast(st) {
    var tpl = findTemplate(st);
    if (!tpl || !Array.isArray(tpl.changeLog) || !tpl.changeLog.length) {
      return { ok: false, reason: '没有可撤销的记录' };
    }
    var latest = tpl.changeLog[0];
    if (!latest || latest.source !== SOURCE_TAG) {
      return { ok: false, reason: '最新一条变更来自 AI 或系统，不支持手环单步撤销' };
    }
    if (!canRestore(latest)) return { ok: false, reason: '缺少回退基线，无法撤销' };
    var result = restoreTemplate(st, tpl, restoreChanges(clone(tpl.variableState || {}), latest), tpl.changeLog.slice(1));
    if (result.ok) result.summary = latest._label || '最近一次手环修改';
    return result;
  }

  function recentLogs(st, limit) {
    var tpl = findTemplate(st);
    if (!tpl || !Array.isArray(tpl.changeLog)) return [];
    return tpl.changeLog.slice(0, limit || 8);
  }

  function workingState(st, baseState) {
    var tpl = findTemplate(st);
    if (tpl && tpl.variableState) {
      if (hasUsefulState(tpl.variableState) || tpl.variableState._settledIds) return sanitizeBaseToSchema(tpl.variableState);
      return sanitizeBaseToSchema(Object.assign({}, baseState, tpl.variableState));
    }
    return sanitizeBaseToSchema(baseState || {});
  }

  // ---------- 6 大确定性即时结算动作 ----------

  function setLead(st, baseState, idx) {
    var cur = workingState(st, baseState);
    var team = Array.isArray(cur.team) ? cur.team.slice() : [];
    idx = Number(idx);
    if (!(idx > 0 && idx < team.length)) return { ok: false, reason: '无效队伍索引' };
    var picked = team.splice(idx, 1)[0];
    team.unshift(picked);
    if (/球内|球中/.test(picked.where)) picked.hasBall = true;
    if (!picked.where || picked.where === '球内' || picked.where === '球中') picked.where = '在外';
    return commit(st, { team: team }, '将「' + (picked.nick || picked.species) + '」设为首发', { baseState: baseState });
  }

  function toggleWhere(st, baseState, idx) {
    var cur = workingState(st, baseState);
    var team = Array.isArray(cur.team) ? clone(cur.team) : [];
    idx = Number(idx);
    if (!(idx >= 0 && idx < team.length)) return { ok: false, reason: '无效队伍索引' };
    var b = team[idx];
    var inBall = /球内|球中/.test(String(b.where || ''));
    if (!inBall && b.hasBall !== true && !(cur.bag || []).some(function (x) {
      return x && /球/.test(x.name) && !/夺契|长眠/.test(x.name) && (x.qty == null || x.qty > 0);
    })) return { ok: false, reason: '背包里没有可用契约球，无法收回球内' };
    b.hasBall = true;
    b.where = inBall ? '在外' : '球内';
    return commit(st, { team: team }, (b.nick || b.species) + ' → ' + b.where, { baseState: baseState });
  }

  function setTraining(st, baseState, idx, training) {
    var cur = workingState(st, baseState);
    var team = Array.isArray(cur.team) ? clone(cur.team) : [];
    idx = Number(idx);
    if (!(idx >= 0 && idx < team.length)) return { ok: false, reason: '无效队伍索引' };
    var tr = String(training || '').trim();
    if (!tr) return { ok: false, reason: '训练倾向不能为空' };
    team[idx].training = tr;
    return commit(st, { team: team }, (team[idx].nick || team[idx].species) + ' 训练倾向 → ' + tr, { baseState: baseState });
  }

  function swapMove(st, baseState, beastIdx, activeSlotIdx, storageIdx) {
    var cur = workingState(st, baseState);
    var team = Array.isArray(cur.team) ? clone(cur.team) : [];
    beastIdx = Number(beastIdx);
    activeSlotIdx = Number(activeSlotIdx);
    storageIdx = Number(storageIdx);
    if (!(beastIdx >= 0 && beastIdx < team.length)) return { ok: false, reason: '无效队伍索引' };
    var b = team[beastIdx];
    b.moves = Array.isArray(b.moves) ? b.moves.slice() : [];
    b.storage = Array.isArray(b.storage) ? b.storage.slice() : [];
    if (!(storageIdx >= 0 && storageIdx < b.storage.length)) return { ok: false, reason: '无效仓库招式' };
    var chosen = b.storage[storageIdx];
    if (activeSlotIdx < 0) {
      if (b.moves.length >= 4) return { ok: false, reason: '出战招式已满 4 招，请选择被替换槽位' };
      b.storage.splice(storageIdx, 1);
      b.moves.push(chosen);
      return commit(st, { team: team }, (b.nick || b.species) + ' 装备招式「' + String(chosen) + '」', { baseState: baseState });
    }
    if (!(activeSlotIdx >= 0 && activeSlotIdx < b.moves.length)) return { ok: false, reason: '无效出战招式槽位' };
    var prev = b.moves[activeSlotIdx];
    b.moves[activeSlotIdx] = chosen;
    b.storage[storageIdx] = prev;
    return commit(st, { team: team }, (b.nick || b.species) + ' 换招：' + String(chosen), { baseState: baseState });
  }

  function useBagItem(st, baseState, bagIdx, target) {
    var cur = workingState(st, baseState);
    var bag = Array.isArray(cur.bag) ? clone(cur.bag) : [];
    bagIdx = Number(bagIdx);
    if (!(bagIdx >= 0 && bagIdx < bag.length)) return { ok: false, reason: '无效背包槽位' };
    var item = bag[bagIdx];
    var eff = matchItemEffect(item.name);
    if (!eff) {
      return { ok: false, nonConsumable: true, name: item.name, reason: '非即时恢复道具，请带入剧情使用' };
    }

    target = target || {};
    var patch = {};
    var summary = '';
    if (target.kind === 'tamer') {
      if (!eff.canTreatTamer) return { ok: false, reason: '该道具只供异兽使用' };
      if (!cur.injury || cur.injury === '无') return { ok: false, reason: '驯兽师当前无伤势' };
      patch.injury = '无';
      summary = '驯兽师使用「' + item.name + '」→ 伤势清零';
    } else {
      var team = Array.isArray(cur.team) ? clone(cur.team) : [];
      var bi = Number(target.idx || 0);
      if (!(bi >= 0 && bi < team.length)) return { ok: false, reason: '请选择出战异兽' };
      var b = team[bi];
      var hp0 = b.hp == null ? 100 : Number(b.hp);
      var fat0 = b.fatigue == null ? 0 : Number(b.fatigue);
      var inj0 = String(b.injury || '无');
      var bond0 = b.bond == null ? 0 : Number(b.bond);

      var hp1 = eff.hp ? clamp(hp0 + eff.hp, 0, 100) : hp0;
      var fat1 = eff.fatigue ? clamp(fat0 + eff.fatigue, 0, 100) : fat0;
      var inj1 = eff.clearInjury ? '无' : (inj0 !== '无' && hp1 >= 70 && inj0 === '重伤' ? '轻伤' : (hp1 >= 90 && inj0 !== '无' ? '无' : inj0));
      var bond1 = eff.bond ? clamp(bond0 + eff.bond, 0, 100) : bond0;

      if (hp1 === hp0 && fat1 === fat0 && inj1 === inj0 && bond1 === bond0) {
        return { ok: false, reason: (b.nick || b.species) + ' 状态已满，无需消耗道具' };
      }
      b.hp = hp1;
      b.fatigue = fat1;
      b.injury = inj1;
      if (eff.bond) b.bond = bond1;
      patch.team = team;
      summary = '对「' + (b.nick || b.species) + '」用 ' + item.name + '（HP ' + hp0 + '→' + hp1 + '%）';
    }

    var qty = item.qty == null ? 1 : Number(item.qty);
    if (qty <= 1) bag.splice(bagIdx, 1);
    else bag[bagIdx].qty = qty - 1;
    patch.bag = bag;

    return commit(st, patch, summary, { baseState: baseState });
  }

  function buyShopItem(st, baseState, itemId) {
    var goods = null;
    for (var i = 0; i < SHOP_CATALOG.length; i++) {
      if (SHOP_CATALOG[i].id === itemId) { goods = SHOP_CATALOG[i]; break; }
    }
    if (!goods) return { ok: false, reason: '未知补给品' };
    var cur = workingState(st, baseState);
    var fundsNum = parseFundsNum(cur);
    if (fundsNum < goods.price) {
      return { ok: false, reason: '余额不足：需要 ¥' + goods.price + '，当前 ¥' + fundsNum };
    }
    var newFundsNum = fundsNum - goods.price;
    var newFundsStr = formatFunds(newFundsNum, cur.funds);
    var bag = Array.isArray(cur.bag) ? clone(cur.bag) : [];
    var hit = null;
    for (var j = 0; j < bag.length; j++) {
      if (bag[j] && bag[j].name === goods.name) { hit = bag[j]; break; }
    }
    if (hit) hit.qty = (hit.qty == null ? 1 : Number(hit.qty)) + 1;
    else bag.push({ name: goods.name, qty: 1 });

    return commit(st, {
      funds: newFundsStr,
      fundsNum: newFundsNum,
      bag: bag
    }, '购入「' + goods.name + '」×1（-' + formatFunds(goods.price, cur.funds) + '）', { baseState: baseState });
  }

  function adjustBag(st, baseState, bagIdx, delta) {
    var cur = workingState(st, baseState);
    var bag = Array.isArray(cur.bag) ? clone(cur.bag) : [];
    bagIdx = Number(bagIdx);
    if (!(bagIdx >= 0 && bagIdx < bag.length)) return { ok: false, reason: '无效物品' };
    var item = bag[bagIdx];
    var nextQty = (item.qty == null ? 1 : Number(item.qty)) + Number(delta || 0);
    if (nextQty <= 0) bag.splice(bagIdx, 1);
    else item.qty = nextQty;
    return commit(st, { bag: bag }, '整理背包：「' + item.name + '」' + (nextQty <= 0 ? ' 已移除' : ' ×' + nextQty), { baseState: baseState });
  }

  function completeSchedule(st, baseState, idx) {
    var cur = workingState(st, baseState);
    var sch = Array.isArray(cur.schedule) ? clone(cur.schedule) : [];
    idx = typeof idx === 'string' && !idx.trim() ? NaN : Number(idx);
    if (!Number.isInteger(idx) || idx < 0 || idx >= sch.length || !sch[idx]) return { ok: false, reason: '无效日程' };
    var removed = sch.splice(idx, 1)[0];
    return commit(st, { schedule: sch }, '删除日程「' + (removed.what || removed.raw || '约定') + '」', { baseState: baseState });
  }

  function toggleScheduleDone(st, baseState, idx) {
    var cur = workingState(st, baseState);
    var sch = Array.isArray(cur.schedule) ? clone(cur.schedule) : [];
    idx = typeof idx === 'string' && !idx.trim() ? NaN : Number(idx);
    if (!Number.isInteger(idx) || idx < 0 || idx >= sch.length || !sch[idx]) return { ok: false, reason: '无效日程' };
    var item = sch[idx];
    item.done = !item.done;
    return commit(st, { schedule: sch }, (item.done ? '已完成日程「' : '恢复日程「') + (item.what || item.raw || '约定') + '」', { baseState: baseState });
  }

  function addSchedule(st, baseState, item) {
    item = item || {};
    var date = String(item.date || '').trim();
    var time = String(item.time || '').trim() || null;
    var place = String(item.place || '').trim();
    var what = String(item.what || '').trim();
    if (!what) return { ok: false, reason: '请填写日程事由' };
    var raw = [date + (time ? ' ' + time : ''), place, what].filter(Boolean).join('｜');
    var cur = workingState(st, baseState);
    var sch = Array.isArray(cur.schedule) ? clone(cur.schedule) : [];
    sch.push({ raw: raw, date: date || null, time: time, place: place || null, what: what });
    return commit(st, { schedule: sch }, '记入日程「' + what + '」', { baseState: baseState });
  }

  function readMessage(st, baseState, idx) {
    var cur = workingState(st, baseState);
    var msgs = Array.isArray(cur.messages) ? clone(cur.messages) : [];
    idx = Number(idx);
    if (!(idx >= 0 && idx < msgs.length)) return { ok: false, reason: '无效讯息' };
    var removed = msgs.splice(idx, 1)[0];
    return commit(st, { messages: msgs }, '已读来自「' + (removed.from || '联系人') + '」的讯息', { baseState: baseState });
  }

  function clearMessages(st, baseState) {
    var cur = workingState(st, baseState);
    if (!Array.isArray(cur.messages) || !cur.messages.length) return { ok: false, reason: '暂无未读讯息' };
    return commit(st, { messages: [] }, '清空全部未读讯息', { baseState: baseState });
  }

  function setDifficulty(st, baseState, diffText) {
    var d = String(diffText || '').trim();
    if (!d) return { ok: false, reason: '难度不能为空' };
    return commit(st, { difficulty: d }, '切换难度 → ' + d, { baseState: baseState });
  }

  function stableSettlementKey(prefix, obj) {
    if (obj['结算ID'] != null && obj['结算ID'] !== '') return prefix + ':' + obj['结算ID'];
    var fields = prefix === 'bat'
      ? ['名称','回合','结果','我方','对方','道具','bagDelta','新异兽','驯兽师参战']
      : (prefix === 'tame'
        ? ['物种','阶段','结果','最终信任','最终警戒','消耗物品']
        : ['区域','地形','已探格数','剩余行动力','队伍残余','背包变动','新结契']);
    var str = JSON.stringify(fields.map(function (k) { return obj[k]; }), function (_, value) {
      if (!value || typeof value !== 'object' || Array.isArray(value)) return value;
      var sorted = Object.create(null);
      Object.keys(value).sort().forEach(function (k) { sorted[k] = value[k]; });
      return sorted;
    });
    var hash = 2166136261;
    for (var i = 0; i < str.length; i++) hash = Math.imul(hash ^ str.charCodeAt(i), 16777619);
    return prefix + ':legacy:' + str.length + '-' + (hash >>> 0).toString(36);
  }

  function settlement(cur, prefix, obj) {
    var key = stableSettlementKey(prefix, obj);
    var ids = Array.isArray(cur._settledIds) ? cur._settledIds : [];
    if (ids.indexOf(key) >= 0) return { ok: true, duplicate: true,
      summary: prefix === 'bat' ? '该战报已同步，无需重复入账' : (prefix === 'tame' ? '该安抚结算已同步，无需重复入账' : '该野外结算已同步，无需重复入账') };
    return { ids: ids.concat(key).slice(-100) };
  }

  function addPartner(cur, patch, team, raw, hasBall) {
    if (!raw) return;
    var b = typeof raw === 'string' ? { species: raw } : raw;
    var species = b['物种'] || b.species || b['异兽'] || b['昵称'] || b.nick;
    if (!species) return;
    var others = patch.others || (Array.isArray(cur.others) ? cur.others : []);
    if (!hasBall && team.concat(others).some(function (m) {
      return m && (m.species || m.name || m.nick || m) === species;
    })) return;
    var types = b['属性'] || b.types, moves = b['招式'] || b.moves;
    var member = {
      nick: b['昵称'] || b['异兽'] || b.nick || species, species: species,
      stage: b['阶段'] || b.stage || null, types: Array.isArray(types) ? types : [],
      where: hasBall ? '球内' : '在外', hasBall: hasBall,
      level: +b.Lv || +b.level || 1, hp: b['体力'] == null ? 100 : clamp(b['体力'], 0, 100),
      injury: b['伤势'] || '无', fatigue: 0, exp: 0, growth: +b['成长'] || 0,
      bond: +b['羁绊'] || 0, moves: Array.isArray(moves) ? moves.map(normMoveStr) : [], storage: []
    };
    if (team.length < 6) { team.push(member); patch.team = team; }
    else patch.others = others.concat([Object.assign({ name: member.nick }, member)]);
  }

  function spent(items) {
    var delta = Object.create(null);
    (items || []).forEach(function (name) { delta[name] = (delta[name] || 0) - 1; });
    return delta;
  }

  function applyInventory(cur, patch, delta, captures, allowLoot) {
    var bag = clone(cur.bag || []), balls = new Map();
    for (var name of Object.keys(delta)) {
      var qty = Number(delta[name]);
      if (!Number.isSafeInteger(qty) || (qty > 0 && !allowLoot)) return false;
      if (!qty) continue;
      if (qty > 0) {
        var hit = bag.find(function (b) { return b && b.name === name; });
        if (hit) hit.qty = Number(hit.qty ?? 1) + qty;
        else bag.push({ name: name, qty: qty });
        continue;
      }
      if (/契约球/.test(name)) balls.set(name, -qty);
      for (var b of bag) {
        if (!b || b.name !== name) continue;
        var have = Number(b.qty ?? 1);
        if (!Number.isSafeInteger(have) || have < 0) return false;
        var used = Math.min(have, -qty);
        b.qty = have - used;
        qty += used;
        if (!qty) break;
      }
      if (qty) return false;
    }
    for (var raw of captures) {
      var ball = raw && raw.球 || Array.from(balls.keys()).find(function (k) { return balls.get(k) > 0; });
      if (!balls.get(ball)) return false;
      balls.set(ball, balls.get(ball) - 1);
    }
    if (Object.keys(delta).length) patch.bag = bag.filter(function (it) { return it && it.qty !== 0; });
    return true;
  }

  function syncBattleResult(st, baseState, rep) {
    if (!rep || typeof rep !== 'object') return { ok: false, reason: '无战报对象' };
    if (getHostStatus(st).locked) return { ok: false, locked: true };
    var cur = workingState(st, baseState);
    var team = Array.isArray(cur.team) ? clone(cur.team) : [];
    var patch = {};
    var lock = settlement(cur, 'bat', rep);
    if (lock.duplicate) return lock;
    var mine = Array.isArray(rep['我方']) ? rep['我方'] : [];
    if (team.length && mine.length) {
      mine.forEach(function (acc, i) {
        if (!acc) return;
        var idx = acc['队伍位置'] != null ? Number(acc['队伍位置']) : i;
        var dst = team[idx];
        if (acc['昵称'] && (!dst || dst.nick !== acc['昵称'])) {
          dst = team.find(function (b) { return b.nick === acc['昵称']; }) || dst;
        }
        if (!dst) return;
        if (acc['出场'] === false) {
          if (!(+acc['经验增量'] > 0 || (acc['成长终值'] != null && Number(acc['成长终值']) !== dst.growth))) return;
        } else {
          var hpM = String(acc['体力'] || '').match(/→\s*(\d+)/);
          if (hpM) dst.hp = clamp(hpM[1], 0, 100);
          if (acc['伤势']) dst.injury = String(acc['伤势']);
          if (acc['疲劳终值'] != null) dst.fatigue = clamp(acc['疲劳终值'], 0, 100);
          if (acc['羁绊终值'] != null) dst.bond = clamp(acc['羁绊终值'], 0, 100);
        }
        if (acc['经验当前'] != null) dst.exp = Number(acc['经验当前']);
        if (acc['升级所需'] != null) dst.expNeed = Number(acc['升级所需']);
        if (acc['Lv'] != null) dst.level = Number(acc['Lv']);
        if (acc['瓶颈'] !== undefined) dst.bottleneck = acc['瓶颈'] ? '是' : null;
        if (acc['成长终值'] != null) dst.growth = clamp(acc['成长终值'], 0, 100);
      });
      patch.team = team;
    }
    var delta = rep.bagDelta || spent(Array.isArray(rep.道具) ? rep.道具 : []);
    if (!applyInventory(cur, patch, delta, rep.结契 === '成功' ? [rep.新异兽] : [], false))
      return { ok: false, reason: '背包对应道具或契约球库存不足，已阻止重复扣除' };
    if (rep['结契'] === '成功') addPartner(cur, patch, team, rep['新异兽'], true);
    if (rep['驯兽师参战'] && rep['驯兽师参战']['驯兽师挂彩'] && rep['驯兽师参战']['驯兽师挂彩'] !== '无') {
      patch.injury = String(rep['驯兽师参战']['驯兽师挂彩']);
    }
    if (!Object.keys(patch).length) return { ok: false, reason: '战报无可同步字段' };
    patch._settledIds = lock.ids;
    return commit(st, patch, '战报实时同步（' + (rep['结果'] || '已结束') + '）', { baseState: baseState });
  }

  // 野外探险结束后同步队伍状态和背包战利品
  function syncWildResult(st, baseState, payload) {
    if (!payload || typeof payload !== 'object') return { ok: false, reason: '无野外结算载荷' };
    if (getHostStatus(st).locked) return { ok: false, locked: true };
    var cur = workingState(st, baseState);
    var patch = {};
    var lock = settlement(cur, 'wild', payload);
    if (lock.duplicate) return lock;
    var remain = Array.isArray(payload['队伍残余']) ? payload['队伍残余'] : [];
    var team = Array.isArray(cur.team) ? clone(cur.team) : [];
    if (team.length && remain.length) {
      remain.forEach(function (r, idx) {
        var dst = team.find(function (b) { return b.nick === r['昵称'] || b.species === r['昵称']; }) || team[idx];
        if (!dst) return;
        if (r['体力'] != null) dst.hp = clamp(r['体力'], 0, 100);
        if (r['疲劳'] != null) dst.fatigue = clamp(r['疲劳'], 0, 100);
      });
      patch.team = team;
    }
    var prog = Array.isArray(payload['战斗成长']) ? payload['战斗成长'] : [];
    if (team.length && prog.length) {
      prog.forEach(function (p) {
        if (!p) return;
        var dst = (Number.isInteger(p.sourceIndex) && team[p.sourceIndex]) || team.find(function (b) { return b.nick === p.nick || b.species === p.species; });
        if (!dst) return;
        if (p.level != null && Number.isFinite(Number(p.level))) dst.level = Number(p.level);
        if (p.exp != null && Number.isFinite(Number(p.exp))) dst.exp = Number(p.exp);
        if (p.expNeed != null && Number.isFinite(Number(p.expNeed))) dst.expNeed = Number(p.expNeed);
        if (p.growth != null && Number.isFinite(Number(p.growth))) dst.growth = clamp(p.growth, 0, 100);
        if (p.bond != null && Number.isFinite(Number(p.bond))) dst.bond = clamp(p.bond, 0, 100);
        if (p.bondTier) dst.bondTier = p.bondTier;
        if (p.injury) dst.injury = String(p.injury);
        if (p.bottleneck !== undefined) dst.bottleneck = p.bottleneck ? '是' : null;
      });
      patch.team = team;
    }
    var partners = Array.isArray(payload.新结契) ? payload.新结契 : [];
    var captures = partners.filter(function (raw) { return raw && (raw.来源 === '契约球' || raw.方式 === '投球'); });
    if (!applyInventory(cur, patch, payload.背包变动 || {}, captures, true))
      return { ok: false, reason: '背包对应道具或契约球库存不足，已阻止重复扣除' };
    partners.forEach(function (raw) { addPartner(cur, patch, team, raw, captures.includes(raw)); });
    if (payload['驯兽师挂彩'] && payload['驯兽师挂彩'] !== '无') patch.injury = payload['驯兽师挂彩'];
    var label = '野外探险实时同步（' + (payload['区域'] || '收获已入袋') + '）';
    if (!Object.keys(patch).length) return { ok: false, reason: '无可同步字段' };
    patch._settledIds = lock.ids;
    return commit(st, patch, label, { baseState: baseState });
  }

  // 独立双轨安抚结束后同步背包消耗与新结契异兽
  function syncTameResult(st, baseState, payload) {
    if (!payload || typeof payload !== 'object') return { ok: false, reason: '无安抚结算载荷' };
    if (getHostStatus(st).locked) return { ok: false, locked: true };
    var cur = workingState(st, baseState);
    var patch = {};
    var lock = settlement(cur, 'tame', payload);
    if (lock.duplicate) return lock;
    var team = Array.isArray(cur.team) ? clone(cur.team) : [];
    var used = Array.isArray(payload['消耗物品']) ? payload['消耗物品'] : [];
    if (!applyInventory(cur, patch, spent(used), [], false))
      return { ok: false, reason: '背包对应道具或契约球库存不足，已阻止重复扣除' };
    var outcome = String(payload['结果'] || '');
    if (/结契/.test(outcome) && payload['物种']) {
      addPartner(cur, patch, team, payload, false);
    }
    if (!Object.keys(patch).length && !outcome) return { ok: false, reason: '无可同步字段' };
    patch._settledIds = lock.ids;
    return commit(st, patch, '安抚结契实时同步（' + (payload['物种'] || outcome || '已结束') + '）', { baseState: baseState });
  }

  var api = {
    messageVersion: messageVersion, stampLogs: stampLogs,
    TEMPLATE_ID: TEMPLATE_ID,
    SOURCE_TAG: SOURCE_TAG,
    SHOP_CATALOG: SHOP_CATALOG,
    ITEM_EFFECTS: ITEM_EFFECTS,
    matchItemEffect: matchItemEffect,
    getHostStatus: getHostStatus,
    enableUiTemplate: enableUiTemplate,
    commit: commit,
    undoLast: undoLast,
    rollbackToTurn: rollbackToTurn,
    uniqueMessages: uniqueMessages,
    recentLogs: recentLogs,
    setLead: setLead,
    toggleWhere: toggleWhere,
    setTraining: setTraining,
    swapMove: swapMove,
    useBagItem: useBagItem,
    buyShopItem: buyShopItem,
    adjustBag: adjustBag,
    completeSchedule: completeSchedule,
    toggleScheduleDone: toggleScheduleDone,
    addSchedule: addSchedule,
    readMessage: readMessage,
    clearMessages: clearMessages,
    setDifficulty: setDifficulty,
    syncBattleResult: syncBattleResult,
    syncWildResult: syncWildResult,
    syncTameResult: syncTameResult,
    findTemplate: findTemplate,
    workingState: workingState
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.P12InstantVars = api;
})(typeof window !== 'undefined' ? window : this);

;
// hook/pulse-engine.js — 纯文字优先的全球「城中传闻簿」与本地精写支线静默投喂引擎（0 额外 API 调用）
// 职责：
// 1. 绝不额外调用任何付费 API，绝不把文字 RP 变成 UI 点菜任务大厅；
// 2. 自动同步正文 <progress> 里的「听闻 / 在办 / 办完」，维护固定不漏事的传闻账本（手环仅做纯净辅助查看）；
// 3. 在中国（及未来 18 国/拓展 DLC）城市游玩时，后台静默每次向主模型递 1 条未遇过的本地精写支线引子，由主模型用文字自然演进剧情，并在玩家纯打字介入时按精确 order 双保险召回世界书全文；
// 4. 在未建库的国外冷门小国，仅靠极短节奏提醒让主模型顺手结合当地风土用文字自然带出 1 件新动静，并对超期未管传闻自动触发自然落幕提示；
// 5. 按存档 scope 隔离存 localStorage（p12_pulse:<pipeScope>），随 v2 完整存档跨卡搬家。
(function (root) {
  'use strict';

  var STORAGE_PREFIX = 'p12_pulse:';
  var MAX_HEARD = 3;
  var MAX_ACTIVE = 3;
  var MAX_DONE = 500;
  var MAX_BLOCKED = 800;
  var INTIMATE_RE = /独处|亲吻|拥抱|上床|表白|告白|沐浴|洗澡|换睡裙|睡衣|靠进怀里|贴紧|轻吻|枕着/;
  var ACTION_BLOCK_RE = /\[(?:对战建立|野外探索|安抚建立)\]|<(?:委托接取|委托完成)>/;

  function str(v) { return String(v == null ? '' : v).trim(); }
  function getIndex() { return root.P12_PULSE_INDEX || { items: [], countries: [] }; }

  function parseYmd(s) {
    var m = str(s).match(/(\d{4})[-/年](\d{1,2})[-/月](\d{1,2})/);
    if (!m) return null;
    var y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
    if (!y || mo < 1 || mo > 12 || d < 1 || d > 31) return null;
    return Date.UTC(y, mo - 1, d);
  }
  function fmtYmd(s) {
    var m = str(s).match(/(\d{4})[-/年](\d{1,2})[-/月](\d{1,2})/);
    if (!m) return '';
    return m[1] + '-' + String(Number(m[2])).padStart(2, '0') + '-' + String(Number(m[3])).padStart(2, '0');
  }
  function diffDays(fromDate, toDate) {
    var a = parseYmd(fromDate), b = parseYmd(toDate);
    if (a == null || b == null) return 0;
    return Math.floor((b - a) / 86400000);
  }

  var CN_PROVINCES = new Set([
    '黑龙江','吉林','辽宁','河北','山西','陕西','山东','河南','江苏','浙江','安徽','江西','福建',
    '湖北','湖南','广东','广西','海南','四川','贵州','云南','青海','甘肃','台湾','新疆','西藏','内蒙古','宁夏'
  ]);
  function normCity(placeStr) {
    var segs = str(placeStr).split(/[·›>｜|/]+/).map(str).filter(Boolean);
    var country = segs[0] || '';
    var city = '';
    if (segs.length >= 3 && (/(?:省|自治区|州|县|道|府|邦)$/.test(segs[1]) || CN_PROVINCES.has(segs[1]))) city = segs[2];
    else if (segs.length >= 2) city = segs[1];
    else city = country;
    city = city.replace(/市$/, '');
    return { country: country, city: city, segs: segs.map(function (x) { return x.replace(/市$/, ''); }), full: segs.join('·') };
  }

  function extractLatestScene(history) {
    for (var i = (history || []).length - 1; i >= 0; i--) {
      var m = history[i];
      if (!m || m.role !== 'assistant') continue;
      var text = str(m.content);
      var hit = text.match(/\[场景[|｜]([^\]\n]+)\]/);
      if (!hit) continue;
      var parts = hit[1].split(/[|｜]/).map(str);
      var loc = normCity(parts[2] || '');
      return {
        date: fmtYmd(parts[0] || ''),
        slot: parts[1] || '',
        country: loc.country,
        city: loc.city,
        segs: loc.segs,
        place: loc.full,
        type: parts[3] || '',
        weather: parts[4] || '',
      };
    }
    return { date: '', slot: '', country: '', city: '', segs: [], place: '', type: '', weather: '' };
  }

  // Keep the fallback in step with the mutually exclusive +2/+4 worldbook keys.
  var END_TERM = '(?:第?三幕|最终?决战|终幕)';
  var SAME_CLAUSE = '[^<\\n。！？；;｜|，,但却（()）]*';
  var NEG_BEFORE = '(?:尚未|还没有|还未|还没|并未|未曾|暂未|并非|不要|不曾|无需|无须|未(?!来)|非|无|别|不|没|距离|距|离|等待|等|前夕|准备|筹备|计划|打算|预计|预期|即将|将要|快要|正要|马上|明天|明晚|次日|后天|下周|待到|等到|还差|尚差|还需|仍需|下一步|(?:下一个|下个?|下一步)目标[^\\S\\r\\n]*(?:[:：]|是)?[^\\S\\r\\n]*|目标[^\\S\\r\\n]*(?:[:：]|是)[^\\S\\r\\n]*(?:开启|进入|解锁)|将|才(?:能|会)?(?:进入|到达|抵达|开启|触发))' + SAME_CLAUSE + END_TERM;
  var NEG_AFTER = END_TERM + SAME_CLAUSE + '(?:尚未|还没|还未|并未|未曾|暂未|未启|未开|未至|未到|未进入|未解锁|未触发|未激活|未满足|未达标|未达成|待解锁|待触发|待开启|待进入|尚未解锁|尚未触发|尚未激活|尚未满足|前夕|之前|准备|筹备|计划|即将|还有|倒计时|将至|尚早)';
  var NEG_PAREN_STATE = '(?:尚未|还没|还未|并未|未曾|暂未|未|待)(?:解锁|触发|激活|开启|进入|启动|到达|满足|达标|达成)|未[启开至到]|尚早|前夕|筹备中?|准备中?|倒计时';
  var NEG_PAREN_BODY = '[^\\S\\r\\n]*(?:' + NEG_PAREN_STATE + ')[^\\S\\r\\n]*';
  var NEG_PAREN = END_TERM + '[^\\S\\r\\n]*(?:（' + NEG_PAREN_BODY + '）|\\(' + NEG_PAREN_BODY + '\\))';
  var END_ACT = new RegExp(END_TERM), NEG_END = new RegExp(NEG_BEFORE + '|' + NEG_AFTER + '|' + NEG_PAREN);
  var pulseFinalAct = function (note) {
    return END_ACT.test(note) && !NEG_END.test(note);
  };
  function normalizeProgressTitle(raw) {
    return String(raw || '')
      .replace(/^[^\S\r\n]*(?:(?:[-*•·]|\d+[.、])[^\S\r\n]*)?/, '')
      .replace(/^(?:大事件|支线|事件)[·・]/, '')
      .trim();
  }
  function parseProgressLines(text) {
    var out = [];
    var blocks = String(text || '').matchAll(/<progress>([\s\S]*?)<\/progress>/gi);
    for (var b of blocks) {
      var lines = String(b[1] || '').split(/\r?\n/);
      for (var i = 0; i < lines.length; i++) {
        var line = lines[i];
        var m = line.match(/^([^｜|]+)[｜|]([^｜|]+)(?:[｜|](.*))?$/);
        if (!m || m[1].includes('\r') || m[2].includes('\r')) continue;
        var title = normalizeProgressTitle(m[1]), st = m[2].trim(), note = (m[3] || '').trim(), kind;
        if (title.length < 2 || title.length > 36) continue;
        if (/^(?:听闻|标星)$/.test(st)) kind = 'heard';
        else if (/^(?:办完|完结)$/.test(st) || (title === '霜绯同源' && st === '已揭晓')) kind = 'done';
        else if (/^(?:在办|进行中|进行)(?:\s*(?:·.+|（.+）|\(.+\)))?$/.test(st)) kind = 'active';
        else continue;
        var subMatch = st.match(/^(?:在办|进行中|进行)[^\S\r\n]*(·.+|（.+）|\(.+\))$/);
        var subAct = subMatch ? subMatch[1] : '';
        var finalAct = kind === 'active' && (subAct ? pulseFinalAct(subAct) : pulseFinalAct(note));
        var negated = subAct ? !finalAct : NEG_END.test(note);
        var daysHit = note.match(/剩\s*(\d{1,2})\s*天/);
        var deadlineDays = daysHit ? Math.max(1, Math.min(14, Number(daysHit[1]))) : 4;
        out.push({ title: title, kind: kind, note: note, finalAct: finalAct, negated: negated, deadlineDays: deadlineDays });
      }
    }
    return out;
  }

  function emptyState() {
    return {
      v: 2,
      heard: [],
      active: [],
      done: [],
      blocked: [],
      offered: {},
      lastCityKey: '',
      lastSceneDate: '',
      flatTurns: 0,
      turnCount: 0,
      lastFloorSig: '',
      historySig: '',
      updatedAt: 0,
    };
  }

  function sanitizeItem(it) {
    if (!it || typeof it !== 'object') return null;
    var title = str(it.title).slice(0, 48);
    if (!title) return null;
    var hook = str(it.progressNote || it.hook || it.note).slice(0, 140);
    return {
      id: str(it.id) || ('p_' + title),
      order: Number.isFinite(Number(it.order)) && Number(it.order) > 0 ? Number(it.order) : 0,
      title: title,
      hook: hook || ('城里刚传出关于「' + title + '」的动静。'),
      recallKey: str(it.recallKey) || title,
      country: str(it.country),
      city: str(it.city),
      source: str(it.source) || 'story',
      heardDate: fmtYmd(it.heardDate || it.starredDate || it.createdDate) || '',
      startedDate: fmtYmd(it.startedDate) || '',
      deadlineDays: Math.max(1, Math.min(14, Number(it.deadlineDays) || 4)),
      finalAct: it.finalAct === true,
      progressNote: str(it.progressNote ?? it.note ?? it.hook).slice(0, 120),
    };
  }

  function sanitizeState(raw) {
    var base = emptyState();
    if (!raw || typeof raw !== 'object') return base;
    // 兼容旧 v1 存档的 starred 字段，平滑迁移到 heard
    var rawHeard = Array.isArray(raw.heard) ? raw.heard : (Array.isArray(raw.starred) ? raw.starred : []);
    base.heard = rawHeard.map(sanitizeItem).filter(Boolean).slice(0, MAX_HEARD);
    base.active = (Array.isArray(raw.active) ? raw.active : []).map(sanitizeItem).filter(Boolean).slice(0, MAX_ACTIVE);
    base.done = (Array.isArray(raw.done) ? raw.done : []).filter(function (x) { return x && str(x.title); }).slice(0, MAX_DONE).map(function (x) {
      return {
        id: str(x.id) || ('p_' + str(x.title)),
        order: Number.isFinite(Number(x.order)) && Number(x.order) > 0 ? Number(x.order) : 0,
        title: str(x.title).slice(0, 48),
        recallKey: str(x.recallKey) || str(x.title),
        progressNote: str(x.progressNote ?? x.outcome).slice(0, 120),
        finalAct: x.finalAct === true,
        date: fmtYmd(x.date) || str(x.date).slice(0, 16),
        country: str(x.country),
        city: str(x.city),
        outcome: str(x.outcome).slice(0, 120),
        manual: x.manual === true,
      };
    });
    base.blocked = Array.from(new Set((Array.isArray(raw.blocked) ? raw.blocked : []).map(str).filter(Boolean))).slice(0, MAX_BLOCKED);
    if (raw.offered && typeof raw.offered === 'object' && !Array.isArray(raw.offered)) {
      Object.keys(raw.offered).slice(0, 120).forEach(function (k) {
        var v = Number(raw.offered[k]) || 0;
        if (k && v > 0) base.offered[k] = v;
      });
    }
    base.lastCityKey = str(raw.lastCityKey);
    base.lastSceneDate = fmtYmd(raw.lastSceneDate) || '';
    base.flatTurns = Math.max(0, Math.min(99, Number(raw.flatTurns) || 0));
    base.turnCount = Math.max(0, Math.min(9999, Number(raw.turnCount) || 0));
    base.lastFloorSig = str(raw.lastFloorSig);
    base.historySig = str(raw.historySig);
    base.updatedAt = Number(raw.updatedAt) || 0;
    return base;
  }

  function resolveHost(win) { return win || root; }

  function resolveScope(win) {
    var w = resolveHost(win);
    try {
      var h = w.__p12hook;
      if (h && typeof h.scope === 'string' && h.scope) return h.scope.replace(':', '|');
      var app = w.document?.getElementById?.('app');
      var st = app?.__vue_app__?._container?._vnode?.component?.setupState || app?._vnode?.component?.setupState || app?.__vue_app__?._instance?.setupState;
      var uuid = st?.currentCharacter?.uuid || '';
      var br = st?.currentStoryBranch?.id || st?.storyRouteMap?.activeBranchId || 'main';
      if (uuid) return uuid + '|' + br;
    } catch (_) {}
    return 'default|main';
  }

  function readState(scope, win) {
    var w = resolveHost(win);
    var sc = scope || resolveScope(w);
    try {
      var raw = w.localStorage?.getItem(STORAGE_PREFIX + sc);
      return sanitizeState(raw ? JSON.parse(raw) : null);
    } catch (_) {
      return emptyState();
    }
  }

  function writeState(scope, state, win) {
    var w = resolveHost(win);
    var sc = scope || resolveScope(w);
    var clean = sanitizeState(state);
    clean.updatedAt = Date.now();
    try {
      w.localStorage?.setItem(STORAGE_PREFIX + sc, JSON.stringify(clean));
      try { w.dispatchEvent?.(new CustomEvent('p12-ui-state')); } catch (_) {}
      return true;
    } catch (_) {
      return false;
    }
  }

  function isTakenOrBlocked(state, item, authState) {
    var t = item.title, id = item.id, nt = matchKey(t);
    var hits = function (arr) {
      return Array.isArray(arr) && arr.some(function (x) {
        return x && (x.id === id || x.title === t || matchKey(x.title) === nt);
      });
    };
    if (state.blocked.includes(t) || state.blocked.includes(id)) return true;
    if (hits(state.done) || hits(state.active) || hits(state.heard)) return true;
    if (authState && (hits(authState.done) || hits(authState.active) || hits(authState.heard))) return true;
    return false;
  }

  function matchKey(value) {
    return str(value).replace(/^(?:大事件|支线|事件)[·・]/, '').replace(/｜$/, '').trim();
  }

  function findIndexMatch(title) {
    var t = matchKey(title);
    if (!t) return null;
    var items = getIndex().items || [];
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (matchKey(it.title) === t || matchKey(it.recallKey) === t || matchKey(it.progressTag) === t) return it;
    }
    return null;
  }

  function hasLocalDlcPool(country) {
    var idx = getIndex();
    return !!country && Array.isArray(idx.countries) && idx.countries.includes(country);
  }

  // 为后台静默投喂挑 1 条当前城市未出过的本地精写支线（不直接塞 UI，由主模型用文字自然演出来）
  function pickOneLocalSeed(state, scene, authState) {
    var idx = getIndex();
    var all = idx.items || [];
    var country = scene.country || '';
    var city = scene.city || '';
    if (!country || !hasLocalDlcPool(country)) return null;

    var segSet = new Set([city].concat(Array.isArray(scene.segs) ? scene.segs : []).filter(Boolean));
    var exact = [], general = [];
    for (var i = 0; i < all.length; i++) {
      var it = all[i];
      if (it.country !== country) continue;
      if (isTakenOrBlocked(state, it, authState)) continue;
      // 刚递过的 6 轮内不重复硬塞同一条
      var lastOff = Number(state.offered[it.id] || state.offered[it.title] || 0);
      if (lastOff && state.turnCount - lastOff < 6) continue;
      if (Array.isArray(it.cities) && it.cities.some(function (c) { return segSet.has(c); })) exact.push(it);
      else if (Array.isArray(it.cities) && it.cities.includes('全国')) general.push(it);
    }

    var pool = exact.length ? exact : general;
    if (!pool.length) return null;
    // 优先还没递过的条目
    var fresh = pool.filter(function (x) { return !state.offered[x.id]; });
    var list = fresh.length ? fresh : pool;
    return list[0];
  }

  function hash32(text) {
    var h = 2166136261;
    for (var i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
    return (h >>> 0).toString(36);
  }

  function syncFromHistory(opts) {
    var o = opts || {}, win = resolveHost(o.win), scope = o.scope || resolveScope(win);
    var history = (Array.isArray(o.history) ? o.history : []).filter(function (m) { return m && m.role === 'assistant'; });
    var saved = readState(scope, win);
    var signatures = history.map(function (m, index) {
      var text = String(m.content || '');
      return String(m.id ?? index + 1) + ':' + text.length + ':' + hash32(text);
    });
    var floorSig = signatures[signatures.length - 1] || '';
    var fallbackScene = o.scene || {};
    var historySig = hash32(JSON.stringify(['progress-v4', signatures, fallbackScene.country, fallbackScene.city, fallbackScene.date]));
    if (saved.historySig === historySig && saved.lastFloorSig === floorSig && saved.turnCount === history.length) return saved;

    // Replay only history-derived progress. Preserve manual completion and independent blocks.
    var previousDone = new Set();
    saved.done.forEach(function (item) { previousDone.add(item.id); previousDone.add(item.title); });
    var independent = saved.blocked.filter(function (key) { return !previousDone.has(key); });
    var state = replayHistoryProgress({
      history: history, scene: fallbackScene, manualDone: saved.done.filter(function (x) { return x.manual; })
    });
    var visible = function (item) { return !independent.includes(item.id) && !independent.includes(item.title); };
    state.active = state.active.filter(visible).slice(0, MAX_ACTIVE);
    state.heard = state.heard.filter(visible).slice(0, MAX_HEARD);
    // History can be rebuilt. Reserve storage for manual completions first.
    if (state.done.length > MAX_DONE) {
      var slots = MAX_DONE - state.done.filter(function (item) { return item.manual; }).length;
      state.done = state.done.filter(function (item) { return item.manual || slots-- > 0; });
    }
    state.blocked = Array.from(new Set(state.blocked.concat(independent))).slice(0, MAX_BLOCKED);
    state.historySig = historySig;
    state.lastFloorSig = floorSig;
    state.turnCount = history.length;
    state.offered = saved.offered;
    writeState(scope, state, win);
    return state;
  }

  function getAuthoritativeState(opts) {
    var o = opts || {}, saved = readState(o.scope, o.win);
    var state = replayHistoryProgress({
      history: o.history, scene: o.scene, manualDone: saved.done.filter(function (x) { return x.manual; })
    });
    return { done: state.done, active: state.active, heard: state.heard };
  }

  function replayHistoryProgress(opts) {
    var state = emptyState(), blocked = new Set();
    var done = new Map(), active = new Map(), heard = new Map();
    function finish(item) {
      active.delete(item.id);
      heard.delete(item.id);
      done.set(item.id, item);
      blocked.add(item.title);
      blocked.add(item.id);
    }
    opts.manualDone.slice().reverse().forEach(finish);
    var scene = opts.scene || {};
    var history = Array.isArray(opts.history) ? opts.history : [];
    history.forEach(function (message) {
      if (!message || message.role !== 'assistant') return;
      var current = extractLatestScene([message]);
      if (current.city) scene = current;
      if (scene.date) state.lastSceneDate = scene.date;
      if (scene.city) state.lastCityKey = (scene.country || '') + '|' + scene.city;
      var text = String(message.content || '').replace(/<(thinking|think|cot)>[\s\S]*?<\/\1>/gi, '')
        .replace(/<ui_template_updates>[\s\S]*$/i, '');
      var parsed = parseProgressLines(text);
      var action = ACTION_BLOCK_RE.test(text) || parsed.some(function (ev) { return ev.kind !== 'heard'; });
      state.flatTurns = action ? 0 : Math.min(20, state.flatTurns + 1);
      parsed.forEach(function (ev) {
        var meta = findIndexMatch(ev.title);
        var id = meta ? meta.id : 'p_' + ev.title;
        var country = scene.country || (meta && meta.country) || '', city = scene.city || '';
        if (done.has(id)) return;
        if (ev.kind === 'done') {
          finish({ id: id, order: (meta && meta.order) || 0, title: ev.title, date: state.lastSceneDate,
            country: country, city: city, outcome: ev.note, finalAct: ev.finalAct, progressNote: ev.note,
            recallKey: (meta && meta.recallKey) || ev.title });
          return;
        }
        if (blocked.has(id) || blocked.has(ev.title) || (meta && blocked.has(meta.title))) return;
        var starting = ev.kind === 'active';
        if (starting) heard.delete(id);
        else if (active.has(id)) return;
        var pool = starting ? active : heard;
        var item = pool.get(id);
        if (item) {
          item.finalAct = ev.finalAct || (item.finalAct && !ev.negated);
          item.progressNote = ev.note;
          item.hook = ev.note;
          return;
        }
        pool.set(id, sanitizeItem(Object.assign({}, meta, {
          id: id, title: ev.title, country: country, city: city, progressNote: ev.note, finalAct: ev.finalAct,
          startedDate: starting ? state.lastSceneDate : '', heardDate: starting ? '' : state.lastSceneDate,
          deadlineDays: starting && meta ? meta.deadlineDays : ev.deadlineDays,
          source: meta ? 'index' : 'story'
        })));
      });
    });
    state.done = Array.from(done.values()).reverse();
    state.active = Array.from(active.values()).reverse();
    state.heard = Array.from(heard.values()).reverse();
    state.blocked = Array.from(blocked).reverse();
    return state;
  }

  function complete(idOrTitle, outcome, opts) {
    var o = opts || {};
    var w = resolveHost(o.win);
    var sc = o.scope || resolveScope(w);
    var st = readState(sc, w);
    var item = st.active.find(function (x) { return x.id === idOrTitle || x.title === idOrTitle; })
      || st.heard.find(function (x) { return x.id === idOrTitle || x.title === idOrTitle; });
    if (!item) return { ok: false, state: st };
    st.active = st.active.filter(function (x) { return x.id !== item.id; });
    st.heard = st.heard.filter(function (x) { return x.id !== item.id; });
    if (!st.done.some(function (x) { return x.title === item.title; })) {
      st.done.unshift({
        id: item.id,
        order: item.order || 0,
        manual: true,
        recallKey: item.recallKey,
        finalAct: item.finalAct,
        progressNote: item.progressNote,
        title: item.title,
        date: fmtYmd(o.date) || st.lastSceneDate || '',
        country: item.country || '',
        city: item.city || '',
        outcome: str(outcome) || '已了结并记入足迹。',
      });
      st.done = st.done.slice(0, MAX_DONE);
    }
    if (!st.blocked.includes(item.title)) st.blocked.unshift(item.title);
    if (!st.blocked.includes(item.id)) st.blocked.unshift(item.id);
    st.blocked = st.blocked.slice(0, MAX_BLOCKED);
    writeState(sc, st, w);
    return { ok: true, state: st, extra: item };
  }

  function getDeadlineInfo(item, curDate) {
    var baseDate = item.heardDate || '';
    var total = item.deadlineDays || 4;
    if (!baseDate || !curDate) return { elapsed: 0, left: total, expired: false };
    var elapsed = Math.max(0, diffDays(baseDate, curDate));
    var left = total - elapsed;
    return { elapsed: elapsed, left: left, expired: left <= 0 };
  }

  function buildPromptNote(opts) {
    var o = opts || {};
    var win = resolveHost(o.win);
    var scope = o.scope || resolveScope(win);
    var state = o.state || readState(scope, win);
    var scene = o.scene || {};
    if (!scene.city && state.lastCityKey) {
      var sp = state.lastCityKey.split('|');
      scene = Object.assign({ country: sp[0] || '', city: sp[1] || '', date: state.lastSceneDate }, scene);
    }
    var curDate = fmtYmd(o.date || scene.date) || state.lastSceneDate || '';
    var lastUserText = str(o.lastUserText);
    var intimate = INTIMATE_RE.test(lastUserText);

    // 仅在开局第一轮之后（已有游戏场景）才开始后台节拍与静默投喂，避免干扰首轮四幕序章
    var isOpeningTurn = /【驯兽师登记表】/.test(lastUserText) || (!state.lastSceneDate && !state.lastCityKey);
    if (isOpeningTurn) return '';

    var lines = [];
    if (state.active.length) {
      var actTxt = state.active.slice(0, 3).map(function (x) {
        return x.title + (x.progressNote ? '（' + x.progressNote.slice(0, 22) + '）' : '');
      }).join('；');
      lines.push('在办：' + actTxt);
    }

    var urgent = [], expired = [];
    state.heard.forEach(function (x) {
      var dl = getDeadlineInfo(x, curDate);
      if (dl.expired) expired.push(x.title);
      else urgent.push(x.title + '(剩' + dl.left + '天)');
    });
    if (expired.length) lines.push('已过期传闻（玩家未管，顺手一句带过自然落幕并移出）：' + expired.join('、'));
    if (urgent.length) lines.push('城中传闻：' + urgent.join('；'));

    // 静默纯文字投喂：不靠 UI 刷，自然由文字流进故事！
    var authState = o.authState || (Array.isArray(o.history) ? getAuthoritativeState({ history: o.history, win: win, scope: scope, scene: scene }) : null);
    var heardCount = authState && Array.isArray(authState.heard) ? authState.heard.length : state.heard.length;
    var activeCount = authState && Array.isArray(authState.active) ? authState.active.length : state.active.length;
    if (!intimate && heardCount < 2 && activeCount < 2) {
      if (hasLocalDlcPool(scene.country)) {
        var seed = pickOneLocalSeed(state, scene, authState);
        if (seed) {
          lines.push('可自然带出本地传闻（借快讯/街坊闲聊/私信顺口融进正文并记为<progress>听闻，剩' + (seed.deadlineDays || 4) + '天，不强迫）：「' + seed.title + '」——' + str(seed.hook).slice(0, 48));
          if (o.recordOffer !== false) {
            state.offered[seed.id] = Math.max(1, state.turnCount || 1);
            state.offered[seed.title] = Math.max(1, state.turnCount || 1);
            writeState(scope, state, win);
          }
        }
      } else if (state.flatTurns >= 1 || (!state.heard.length && !state.active.length)) {
        lines.push('节奏轻提醒：若本轮偏日常，可结合当地真实风土在快讯或街面顺手带出 1 件新动静并记为<progress>听闻（剩3-5天，只落1条，不强迫）');
      }
    }

    if (state.blocked.length) {
      var titlesOnly = state.blocked.filter(function (x) { return !/^q\d+$/.test(x) && !/^ai_/.test(x) && !/^gt_/.test(x); }).slice(0, 5);
      if (titlesOnly.length) lines.push('已结案不重刷：' + titlesOnly.join('、'));
    }

    if (!lines.length) return '';
    var out = '[同城传闻便条]\n' + lines.join('\n');
    return out.length > 290 ? out.slice(0, 288) + '…' : out;
  }

  function textMentionsItem(userText, item) {
    var u = str(userText);
    if (!u || !item) return false;
    var title = str(item.title).replace(/^大事件[·・]/, '');
    if (title.length >= 2 && u.includes(title)) return true;
    var rk = str(item.recallKey);
    if (rk.length >= 2 && u.includes(rk)) return true;
    // 取标题中连续 2 字滑窗片段（如“冰雕”、“未完”、“界江”）匹配玩家自然口语
    var clean = title.replace(/[的了在和与·・《》「」\s，。！？、]/g, '');
    if (clean.length >= 4) {
      for (var i = 0; i <= clean.length - 2; i++) {
        var seg = clean.slice(i, i + 2);
        if (seg.length === 2 && !/^(?:一个|一次|一场|事件|大件|老城|城里|附近)$/.test(seg) && u.includes(seg)) return true;
      }
    }
    return false;
  }

  function getActiveWorldbookOrders(opts) {
    var o = opts || {};
    var state = o.state || readState(o.scope, o.win);
    var userText = str(o.lastUserText);
    var orders = [];
    // 1. 已在办的本地精写支线：无条件双保险召回原文
    state.active.forEach(function (x) {
      if (x.order && !orders.includes(x.order)) orders.push(x.order);
    });
    // 2. 传闻中的本地精写支线：一旦玩家在文字里顺口提到去打听，立刻双保险召回完整原文！
    state.heard.forEach(function (x) {
      if (x.order && !orders.includes(x.order) && textMentionsItem(userText, x)) orders.push(x.order);
    });
    return orders.slice(0, 3);
  }

  function buildAskText(item) {
    if (!item) return '';
    return '顺着刚才听说的「' + item.title + '」，我过去附近打听一下具体情况';
  }

  var api = {
    STORAGE_PREFIX: STORAGE_PREFIX,
    resolveScope: resolveScope,
    normCity: normCity,
    diffDays: diffDays,
    hasLocalDlcPool: hasLocalDlcPool,
    readState: readState,
    writeState: writeState,
    syncFromHistory: syncFromHistory,
    getAuthoritativeState: getAuthoritativeState,
    parseProgressLines: parseProgressLines,
    textMentionsItem: textMentionsItem,
    complete: complete,
    getDeadlineInfo: getDeadlineInfo,
    buildPromptNote: buildPromptNote,
    pulseFinalAct: pulseFinalAct,
    getActiveWorldbookOrders: getActiveWorldbookOrders,
    buildAskText: buildAskText,
  };

  root.P12PulseEngine = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window === 'undefined' ? globalThis : window);

;
// hook/rival-evo.js — NPC / 劲敌异兽后端静默成长计数 ＋ 李相赫全球随机巡游宿敌引擎
// 铁律：
// 1) 100% 基于当前局 chatHistory 幂等重算（支持删楼 / 重Roll / 多分支隔离，零 IndexedDB 脏写）；
// 2) 平时 0 Token 零打扰，仅在重逢达标进化或全球随机宿敌掷中时通过 appendSystem 注入极短导演条；
// 3) 严禁污染 UI 副模型请求，严禁要求 AI 为 NPC 输出主角专属 <进化> 块。
(function (root) {
  'use strict';

  var REV = 277;
  var STAGE_NAMES = ['幼年期', '成长期', '成熟期', '完全体', '究极体', '超究极体'];

  // 可成长劲敌 / 年轻 NPC 成长档案表（按国家逐步扩充，每条支持多只搭档进化链）
  var PROFILES = [
    {
      id: 'global-honghualing', name: '红花玲', aliases: ['红花玲', 'Hong Hualing'],
      role: '无国界流浪大魔术师（153cm 显眼包雌小鬼，全球随机乱入并爱与塞蕾丝抢人）',
      exclusiveChain: true,
      globalRoam: true, roamMinTurn: 2, roamCooldown: 4, roamChance: 0.28, roamAfterDebutOnly: true,
      guaranteedRandomMeet: { minTurn: 2, maxTurn: 12, debutOrder: 4000100 },
      chains: [{ attr: '妖精/超能力', stages: ['成长期', '成熟期', '完全体', '究极体', '超究极体'], names: ['绯蕊蝶灯', '赤玫折蝶扇', '绯窗蝶影偶', '赤玫星窗蝶姬', '绯穹'] }],
      tiers: [
        { minScore: 0, step: 0, count: 1, note: '成长期「绯蕊蝶灯」随舞台戏法伴飞' },
        { minScore: 75, step: 1, count: 1, note: '蜕变为成熟期「赤玫折蝶扇」，折光控场成型' },
        { minScore: 175, step: 2, count: 1, note: '破境化作半人型完全体「绯窗蝶影偶」' },
        { minScore: 290, step: 3, count: 1, note: '绽放绝美华丽人形究极体「赤玫星窗蝶姬」' },
        { minScore: 380, step: 4, count: 1, gateStageRe: /\[暗线[|｜]D[45][|｜][^\[\]\r\n\u2028\u2029]+\]/, note: '终盘宿命共振超越究极体界限，降临唯一暗绯神姿「绯穹」' }
      ]
    },
    {
      id: 'global-celeste', name: '塞蕾丝', aliases: ['塞蕾丝', '塞蕾丝·维尔', 'Celeste', 'Celeste Vale'],
      role: '无国界长期随行搭档、贴身后勤智囊与全心依附者', exclusiveChain: true, globalRoam: false,
      chains: [{ attr: '冰/妖精', attrs: ['飞行/妖精', '飞行/妖精', '飞行/妖精', '冰/妖精', '冰/妖精'], stages: ['成长期', '成熟期', '完全体', '究极体', '超究极体'], names: ['影光蝶', '映雪蝶', '冰霄灵蝶', '紫月冰华蝶仙', '月穹'] }],
      tiers: [
        { minScore: 0, step: 0, count: 1, note: '成长期「影光蝶」于肩头微光守望' },
        { minScore: 75, step: 1, count: 1, note: '蜕变为成熟期「映雪蝶」，羽翼晶层固化' },
        { minScore: 175, step: 2, count: 1, note: '化作清雅半人型完全体「冰霄灵蝶」' },
        { minScore: 290, step: 3, count: 1, note: '绽放华贵人形究极体「紫月冰华蝶仙」' },
        { minScore: 380, step: 4, count: 1, gateStageRe: /\[暗线[|｜]D[45][|｜][^\[\]\r\n\u2028\u2029]+\]/, note: '终盘宿命共振超越究极体界限，降临唯一澄明神姿「月穹」' }
      ]
    },
    {
      id: 'kr-faker',
      name: '李相赫',
      aliases: ['李相赫', 'Faker', 'faker', '大魔王'],
      role: '全球巡游劲敌（T1六冠电竞传奇，照规矩冲刺驯兽世界冠军）',
      globalRoam: true,
      roamMinTurn: 4,
      roamCooldown: 8,
      roamChance: 0.14,
      // 4 阶完整链：低阶全原生异兽名，究极体正式觉醒 LOL 本名！
      chains: [
        { attr: '恶/钢', stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['影仔', '暗刃行者', '猩红影客', '影流之主'] },
        { attr: '岩石/妖精', stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['白石崽', '石翼卫', '古垣禁魔巨像', '正义巨像'] },
        { attr: '超能力/电', stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['蓝纹童', '负卷旅人', '奥术秘纹老者', '符文法师'] },
        { attr: '地面/超能力', stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['金沙雀', '日轮沙隼', '黄沙禁军战鹰', '沙漠皇帝'] },
        { attr: '妖精/火', stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['三尾狐', '月影六尾', '绯焰九尾灵狐', '九尾妖狐'] }
      ],
      // 按隐藏成长分 tier 解锁出战只数与当前阶梯（0=成长期2兽, 1=成熟期3兽, 2=完全体4兽, 3=究极体五核全齐）
      tiers: [
        { minScore: 0,   step: 0, count: 2, badgeHint: '韩国徽章 2/8', note: '刚开启跨国冲刺，主打极速复盘与精准换位' },
        { minScore: 80,  step: 1, count: 3, badgeHint: '韩国徽章 5/8', note: '三核突破成熟期，实战阅读已逼近四天王门槛' },
        { minScore: 195, step: 2, count: 4, badgeHint: '韩国徽章 8/8·职业执照', note: '四核迈入完全体，横扫多国地区赛，全力备战世界赛' },
        { minScore: 320, step: 3, count: 5, badgeHint: '世界赛种子·双料冲击', note: '五核全员觉醒究极体本名（影流之主/正义巨像/符文法师/沙漠皇帝/九尾妖狐），真正世界冠军级终极劲敌！' }
      ]
    },
    {
      id: 'kr-deft',
      name: '金赫奎',
      aliases: ['金赫奎', 'Deft', 'deft'],
      role: 'S12 冠军老将、韧性长距控场驯兽师',
      globalRoam: false,
      chains: [
        { attr: '钢/机械', stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['铜哨雀', '礼帽快枪灵', '蓝星精准狙击手', '皮城女警'] }
      ],
      tiers: [
        { minScore: 0,   step: 0, count: 1, note: '陪成长期搭档细抠距离感与走位' },
        { minScore: 85,  step: 1, count: 1, note: '突破成熟期，长距拉扯成型' },
        { minScore: 205, step: 2, count: 1, note: '完全体精准狙击，不屈之心渐成气候' },
        { minScore: 330, step: 3, count: 1, note: '觉醒究极体「皮城女警」，世界级大心脏射手！' }
      ]
    },
    {
      id: 'kr-linxiuya',
      name: '林秀雅',
      aliases: ['林秀雅'],
      role: '江南喜鹊仙系人形练习生',
      globalRoam: false,
      chains: [
        { attr: '飞行/妖精', stages: ['完全体', '究极体'], names: ['七夕织桥鹊姬', '银汉鹊仙'] }
      ],
      tiers: [
        { minScore: 0, step: 0, count: 1, note: '已具喜鹊仙系稀有人形完全体潜质，尚困于合约枷锁中敛翼蓄势' },
        { minScore: 0, step: 1, count: 1, gateProgressRe: /^断弦霓虹[｜|][^\S\r\n]*(?:办完|完结)[^\S\r\n]*(?=$|\r?\n|[｜|])/, gateBondMin: 80, gateBypassScore: true, note: '挣脱奴隶合约束缚或获挚友真心托举后彻底展翼，破境绽放究极体绝美人形「银汉鹊仙」' }
      ]
    },
    {
      id: 'kr-songdaen',
      name: '宋多恩',
      aliases: ['宋多恩'],
      role: '全州韩屋馆馆主（妖精）',
      globalRoam: false,
      chains: [
        { attr: '虫/妖精', stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['彩丝茧', '缎扇蝶', '绯扇舞姬', '霓裳织命大彩蝶后'] }
      ],
      tiers: [
        { minScore: 0,   step: 1, count: 1, note: '常驻成熟期「缎扇蝶」迎战挑战者' },
        { minScore: 110, step: 2, count: 1, note: '随道馆实战精进突破完全体「绯扇舞姬」' },
        { minScore: 210, step: 3, count: 1, note: '蜕变为虫/妖精究极体「霓裳织命大彩蝶后」' }
      ]
    },
    {
      id: 'kr-cuiyanya',
      name: '崔炎雅',
      aliases: ['崔炎雅'],
      role: '大邱炎都馆馆主（火）',
      globalRoam: false,
      chains: [
        { attr: '火/妖精', stages: ['成长期', '成熟期', '究极体'], names: ['青火鬼童', '金棒鬼怪', '赤焰大鬼王'] }
      ],
      tiers: [
        { minScore: 0,   step: 1, count: 1, note: '成熟期「金棒鬼怪」猛攻压场' },
        { minScore: 165, step: 2, count: 1, note: '炽焰破境进化为究极体「赤焰大鬼王」' }
      ]
    },
    {
      id: 'kr-winter',
      name: 'Winter',
      aliases: ['Winter', '金旼炡', 'Winter（aespa）'],
      role: '首尔人气主唱兼成长系新人驯兽搭档',
      globalRoam: false,
      chains: [
        { attr: '电/超能力', stages: ['成长期', '成熟期', '究极体'], names: ['闪拍小蛾', '节拍霓虹蝶', '江南霓虹极光雷神'] }
      ],
      tiers: [
        { minScore: 0,   step: 0, count: 1, note: '带着成长期「闪拍小蛾」随歌声打节拍练默契' },
        { minScore: 70,  step: 1, count: 1, note: '搭档蜕变为成熟期「节拍霓虹蝶」，舞台光效与实战节奏同步成型' },
        { minScore: 185, step: 2, count: 1, note: '历经巡演与高压对决觉醒究极体「江南霓虹极光雷神」' }
      ]
    },
    {
      id: 'kr-anbola',
      name: '安宝拉',
      aliases: ['安宝拉'],
      role: '首尔新生代电竞驯兽双栖新秀',
      globalRoam: false,
      chains: [
        { attr: '电/超能力', stages: ['成长期', '成熟期', '究极体'], names: ['闪拍小蛾', '节拍霓虹蝶', '江南霓虹极光雷神'] }
      ],
      tiers: [
        { minScore: 0,   step: 0, count: 1, note: '以成长期「闪拍小蛾」苦练极限先手与微操切入' },
        { minScore: 75,  step: 1, count: 1, note: '冲击职业赛场突破成熟期「节拍霓虹蝶」，抢先手压迫力大增' },
        { minScore: 200, step: 2, count: 1, note: '迈入职业一军觉醒究极体「江南霓虹极光雷神」' }
      ]
    },
    {
      id: 'kr-zhaoenshu', name: '赵恩秀', aliases: ['赵恩秀'], role: '济州新生代年轻海女与海滨生态记录者', globalRoam: false,
      chains: [{ attr: '水', stages: ['成长期', '成熟期', '完全体'], names: ['橙泡獭', '浮囊獭', '济州潜涛领航巨獭'] }],
      tiers: scoreTiers([0, 80, 195])
    },
    {
      id: 'kr-hanzhishu', name: '韩智书', aliases: ['韩智书'], role: '全州百年手工韩纸工坊第四代接班人', globalRoam: false,
      chains: [{ attr: '虫/妖精', stages: ['成长期', '成熟期', '完全体'], names: ['彩丝茧', '缎扇蝶', '绯扇舞姬'] }],
      tiers: scoreTiers([0, 85, 200])
    },
    {
      id: 'kr-wuxiaen', name: '吴夏恩', aliases: ['吴夏恩'], role: '釜山港海关异兽检疫与缉私查验员', globalRoam: false,
      chains: [{ attr: '钢/妖精', stages: ['成熟期', '完全体'], names: ['判石兽', '解廌'] }],
      tiers: scoreTiers([0, 145])
    },
    {
      id: 'kr-cheminzhi', name: '车敏智', aliases: ['车敏智'], role: '首尔梨泰院清吧老板兼前地下擂台女战手', globalRoam: false,
      chains: [{ attr: '一般/恶', stages: ['成熟期', '完全体'], names: ['民画虎', '松下斑斓虎'] }],
      tiers: scoreTiers([0, 140])
    },
    {
      id: 'cn-wenzhi', name: '温栀', aliases: ['温栀'], role: '苏州平江路听雨别院旧仆少女', globalRoam: false,
      chains: [{ attr: '幽灵/妖精', attrs: ['幽灵/虫', '幽灵/超能力', '幽灵/妖精', '幽灵/妖精'], stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['墨黑蝶', '素绫眠蝶', '玄纱栖灯灵', '烬瞳素心'] }],
      tiers: [
        { minScore: 0, step: 0, count: 1 },
        { minScore: 80, step: 1, count: 1 },
        { minScore: 185, step: 2, count: 1 },
        { minScore: 220, step: 3, count: 1, gateProgressRe: /^姑苏盲瞳录[｜|][^\S\r\n]*(?:办完|完结)[^\S\r\n]*(?=$|\r?\n|[｜|])/, gateBondMin: 80 }
      ]
    },
    {
      id: 'cn-leitieshan', name: '雷铁山', aliases: ['雷铁山'], role: '前北方铁路联队老驯兽师', globalRoam: false,
      chains: [{ attr: '火/钢', stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['余烬铁崽', '燃轨钢獒', '赤炉战狮', '铁鬃狮心王'] }],
      tiers: [
        { minScore: 0, step: 0, count: 1 },
        { minScore: 85, step: 1, count: 1 },
        { minScore: 190, step: 2, count: 1 },
        { minScore: 230, step: 3, count: 1, gateProgressRe: /^锈轨最后三站[｜|][^\S\r\n]*(?:办完|完结)[^\S\r\n]*(?=$|\r?\n|[｜|])/, gateBondMin: 80 }
      ]
    },
    {
      id: 'cn-linyou', name: '林柚', aliases: ['林柚'], role: '深圳华创青训营叛逆改装师兼地下技术宅', globalRoam: false,
      chains: [{ attr: '机械/电', stages: ['成长期', '成熟期'], names: ['磁力齿轮球', '电枢兽'] }],
      tiers: scoreTiers([0, 95])
    },
    {
      id: 'cn-chenmo', name: '陈默', aliases: ['陈默'], role: '深圳白石洲自改机械异兽少年', globalRoam: false,
      chains: [{ attr: '机械', stages: ['成长期', '成熟期'], names: ['改装齿轮犬', '铆钉犬'] }],
      tiers: scoreTiers([0, 90])
    },
    {
      id: 'cn-guqinghuan', name: '顾清欢', aliases: ['顾清欢'], role: '南京金陵顾氏世家继承人', globalRoam: false,
      chains: [{ attr: '妖精/飞行', attrs: ['妖精', '妖精/飞行'], stages: ['成熟期', '完全体'], names: ['琉璃雀', '釉光鸾'] }],
      tiers: scoreTiers([0, 145])
    },
    {
      id: 'cn-wenrenxi', name: '闻人汐', aliases: ['闻人汐'], role: '西安书院门松烟斋古物修复师', globalRoam: false,
      chains: [{ attr: '幽灵', stages: ['成长期', '成熟期'], names: ['古墨残卷魂', '碑林魂'] }],
      tiers: scoreTiers([0, 95])
    },
    {
      id: 'cn-wenci', name: '温瓷', aliases: ['温瓷'], role: '重庆山城异兽标本画师', globalRoam: false,
      chains: [
        { attr: '幽灵/草', stages: ['成熟期', '完全体'], names: ['皮影影木灵', '挑线傀儡'] },
        { attr: '幽灵/恶', stages: ['成长期', '成熟期'], names: ['潜影暗鼬', '弄堂鼬'] }
      ],
      tiers: scoreTiers([0, 135], 2)
    },
    {
      id: 'cn-xiamisheng', name: '夏弥生', aliases: ['夏弥生'], role: '广厦沿海百万粉户外探险博主', globalRoam: false,
      chains: [{ attr: '水/妖精', stages: ['成熟期', '完全体'], names: ['治愈水波水母', '月纱母'] }],
      tiers: scoreTiers([0, 140])
    },
    {
      id: 'cn-jiangyubai', name: '江屿白', aliases: ['江屿白'], role: '青岛自由巡游海滨驯兽师', globalRoam: false,
      chains: [{ attr: '水', stages: ['成熟期', '完全体'], names: ['潮汐巨鳍兽', '弄潮鲛'] }],
      tiers: scoreTiers([0, 140])
    },
    {
      id: 'cn-suwan', name: '苏晚', aliases: ['苏晚'], role: '上海演艺新星人形异兽偶像', globalRoam: false,
      chains: [{ attr: '一般', stages: ['成长期', '成熟期'], names: ['声波银蝶', '颤音蝶'] }],
      tiers: scoreTiers([0, 95])
    },
    {
      id: 'cn-lanye', name: '蓝夜', aliases: ['蓝夜'], role: '上海地下搏击赛人形异兽常客', globalRoam: false,
      chains: [{ attr: '幽灵/恶', stages: ['成长期', '成熟期'], names: ['潜影暗鼬', '弄堂鼬'] }],
      tiers: scoreTiers([0, 95])
    },
    {
      id: 'cn-suxiaotang', name: '苏小棠', aliases: ['苏小棠'], role: '成都竹海馆馆主', globalRoam: false,
      chains: [
        { attr: '草/格斗', attrs: ['草', '草/格斗'], stages: ['成长期', '成熟期'], names: ['竹节猿', '楠竹猿'] },
        { attr: '草/格斗', stages: ['完全体', '究极体'], names: ['墨甲铁掌熊', '锦官熊'] }
      ],
      tiers: scoreTiers([0, 190], 2)
    },
    {
      id: 'cn-xuqingyi', name: '许清漪', aliases: ['许清漪'], role: '杭州断桥馆馆主', globalRoam: false,
      chains: [{ attr: '水/妖精', stages: ['成熟期', '完全体', '究极体'], names: ['素纹水游蛇', '白娘子', '镇堤白蟒'] }],
      tiers: scoreTiers([0, 115, 215])
    },
    {
      id: 'cn-qijin', name: '祁烬', aliases: ['祁烬'], role: '前国青队无冕天才独立巡回挑战者', globalRoam: false,
      chains: [{ attr: '龙', stages: ['完全体', '究极体'], names: ['裂空逆鳞蜥', '破云蜥'] }],
      tiers: scoreTiers([0, 210])
    },
    {
      id: 'cn-shencangming', name: '沈沧溟', aliases: ['沈沧溟'], role: '川西古法雪山守夜人', globalRoam: false,
      chains: [{ attr: '冰', stages: ['完全体', '究极体'], names: ['霜角白鹿', '极光冰鹿'] }],
      tiers: scoreTiers([0, 215])
    },
    {
      id: 'cn-bailu', name: '白露', aliases: ['白露'], role: '杭州断桥馆学徒驯兽师', globalRoam: false,
      chains: [{ attr: '水/妖精', stages: ['成熟期', '完全体'], names: ['素纹水游蛇', '白娘子'] }],
      tiers: scoreTiers([0, 130])
    },
    {
      id: 'cn-zhouxiaoman', name: '周小满', aliases: ['周小满'], role: '北京体大竞技驯兽系学生兼裁判志愿者', globalRoam: false,
      chains: [{ attr: '水', stages: ['成长期', '成熟期'], names: ['跃水跳跳蛙', '碧浪波纹蟾'] }],
      tiers: scoreTiers([0, 95])
    },
    {
      id: 'cn-zhonglingxi', name: '钟灵犀', aliases: ['钟灵犀'], role: '成都竹海馆见习助教', globalRoam: false,
      chains: [{ attr: '草/格斗', attrs: ['草', '草/格斗'], stages: ['成长期', '成熟期'], names: ['竹节猿', '楠竹猿'] }],
      tiers: scoreTiers([0, 95])
    },
    {
      id: 'jp-xingyemeixiao', name: '星野美咲', aliases: ['星野美咲', '美咲'], role: '东京秋叶原地下偶像与追梦少女驯兽师', globalRoam: false,
      chains: [{ attr: '妖精/电', stages: ['成长期', '成熟期', '完全体'], names: ['像素咪麦', '霓虹打歌兔', '秋叶原星声甜偶'] }],
      tiers: scoreTiers([0, 80, 190])
    },
    {
      id: 'jp-zaoyinvlian', name: '早乙女莲', aliases: ['早乙女莲'], role: '东京涩谷顶流时尚博主与萌系妖精异兽达人', globalRoam: false,
      chains: [
        { attr: '妖精/超能力', stages: ['成长期', '成熟期', '完全体'], names: ['糖星绒球', '缎带星咪', '星愿魔法猫姬'] },
        { attr: '虫/妖精', stages: ['成长期', '成熟期', '完全体'], names: ['樱糖小茧', '蕾丝糖蝶', '琉璃缎蝶姬'] },
        { attr: '冰/妖精', stages: ['成长期', '成熟期', '完全体'], names: ['雪糯团兔', '奶霜雪狐', '札幌冰晶雪姬'] }
      ],
      tiers: scoreTiers([0, 85, 195], 3)
    },
    {
      id: 'jp-xiaoniaoyouchu', name: '小鸟游雏', aliases: ['小鸟游雏', '小雏'], role: '京都见习驯兽师与百鬼馆主九条葵之妹', globalRoam: false,
      chains: [{ attr: '火/幽灵', stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['灯笼狐仔', '绯灯萌狐', '狐火妖', '伏见千灯玉尾仙'] }],
      tiers: scoreTiers([0, 75, 185, 310])
    },
    {
      id: 'jp-tengyuantuozhen', name: '藤原拓真', aliases: ['藤原拓真', '拓真'], role: '名古屋齿轮馆首席学徒技师', globalRoam: false,
      chains: [{ attr: '机械/电', stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['迷你机偶仔', '疾风摩托机兵', '浮游炮银翼机骑', '东海零式光翼机神'] }],
      tiers: scoreTiers([0, 80, 190, 320])
    },
    {
      id: 'jp-qihaixue', name: '七海雪', aliases: ['七海雪'], role: '东京国民级冰雪歌姬与独立音乐创作人', globalRoam: false,
      chains: [{ attr: '妖精/冰', stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['雪耳&绯咪', '冰羽&绯缎', '雪冕&红棘', '红蔷薇&灰姑娘'] }],
      tiers: [
        { minScore: 0, step: 0, count: 1, note: '初见双生大耳朵萌宠「雪耳&绯咪」' },
        { minScore: 85, step: 1, count: 1, note: '信任加深，双生搭档成长为成熟期「冰羽&绯缎」' },
        { minScore: 195, step: 2, count: 1, note: '并肩历练突破为完全体双魔法少女「雪冕&红棘」' },
        { minScore: 220, step: 3, count: 1, gateProgressRe: /^霜绯同源[｜|][^\S\r\n]*(?:已揭晓|办完|完结)[^\S\r\n]*(?=$|\r?\n|[｜|])/, gateBypassScore: true, note: '双面心结彻底和解，破境绽放究极体镜面和解形态「红蔷薇&灰姑娘」' }
      ]
    },
    {
      id: 'jp-taiyi', name: '八神太一', aliases: ['八神太一', '太一'], role: '东京台场成年选召者领袖', globalRoam: false,
      chains: [{ attr: '火/龙', attrs: ['火', '火/龙', '火/机械', '火/龙'], stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['亚古兽', '暴龙兽', '机械暴龙兽', '战斗暴龙兽'] }],
      tiers: scoreTiers([0, 85, 195, 320])
    },
    {
      id: 'jp-dahe', name: '石田大和', aliases: ['石田大和', '大和君', '小和'], role: '东京台场成年选召者副手与机车手', globalRoam: false,
      chains: [{ attr: '冰/火', attrs: ['冰/火', '冰/火', '格斗/冰', '冰/机械'], stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['加布兽', '加鲁鲁兽', '兽人加鲁鲁', '金属加鲁鲁兽'] }],
      tiers: scoreTiers([0, 85, 195, 320])
    },
    {
      id: 'jp-wuzhineikong', name: '武之内空', aliases: ['武之内空', '小空'], role: '东京花道名门继承人', globalRoam: false,
      chains: [{ attr: '火/飞行', attrs: ['火/飞行', '火/飞行', '火/飞行', '火/妖精'], stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['比丘兽', '巴多拉兽', '嘉鲁达兽', '凤凰兽'] }],
      tiers: scoreTiers([0, 90, 200, 325])
    },
    {
      id: 'jp-quanguangzilang', name: '泉光子郎', aliases: ['泉光子郎', '光子郎'], role: '东京科技创业社长与选召者联络枢纽', globalRoam: false,
      chains: [{ attr: '虫/电', stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['甲虫兽', '比多兽', '超比多兽', '力神比多兽'] }],
      tiers: scoreTiers([0, 90, 200, 325])
    },
    {
      id: 'jp-taidaochuanmeimei', name: '太刀川美美', aliases: ['太刀川美美', '美美'], role: '原创时尚品牌主理人', globalRoam: false,
      chains: [{ attr: '草/毒', attrs: ['草/毒', '草/格斗', '草/妖精', '草/妖精'], stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['巴鲁兽', '仙人掌兽', '花仙兽', '蔷薇兽'] }],
      tiers: scoreTiers([0, 90, 200, 325])
    },
    {
      id: 'jp-chenghuzhang', name: '城户丈', aliases: ['城户丈', '丈前辈'], role: '东京医科大学五年级实习生', globalRoam: false,
      chains: [{ attr: '水/冰', attrs: ['水', '水/冰', '水/电', '冰/钢'], stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['哥玛兽', '海狮兽', '祖顿兽', '维京兽'] }],
      tiers: scoreTiers([0, 95, 205, 330])
    },
    {
      id: 'jp-gaoshiyue', name: '高石岳', aliases: ['高石岳', '小岳'], role: '东京大学文学部一年级生', globalRoam: false,
      chains: [{ attr: '妖精/飞行', attrs: ['飞行/妖精', '妖精/飞行', '妖精/超能力', '妖精/钢'], stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['巴达兽', '天使兽', '神圣天使兽', '炽天使兽'] }],
      tiers: scoreTiers([0, 95, 205, 330])
    },
    {
      id: 'jp-bashenguang', name: '八神光', aliases: ['八神光', '小光'], role: '东京女子专科大学幼教专业一年级生', globalRoam: false,
      chains: [{ attr: '妖精', attrs: ['妖精', '妖精/格斗', '妖精/飞行', '妖精/钢'], stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['小狗兽', '迪路兽', '天女兽', '座天使兽'] }],
      tiers: scoreTiers([0, 95, 205, 330])
    },
    {
      id: 'us-lilichen', name: '莉莉·陈', aliases: ['莉莉·陈', '星光馆主'], role: '洛杉矶星光馆馆主（妖精）', globalRoam: false,
      chains: [{ attr: '妖精/超能力', attrs: ['妖精/超能力', '妖精/超能力', '妖精/超能力'], stages: ['成长期', '成熟期', '完全体'], names: ['胶片星兔', '红毯霓虹星狐', '鎏光星影姬'] }],
      tiers: [
        { minScore: 0, step: 1, count: 1, note: '常驻成熟期「红毯霓虹星狐」在好莱坞星光馆迎战挑战者' },
        { minScore: 150, step: 2, count: 1, note: '星光舞台磨砺破境，搭档绽放半人型完全体「鎏光星影姬」' }
      ]
    },
    {
      id: 'us-emmahall', name: '艾玛·霍尔', aliases: ['艾玛·霍尔', '艾玛'], role: '纽约哥大在读生、曼哈顿异兽寄放处照料员', globalRoam: false,
      chains: [{ attr: '钢/飞行', attrs: ['钢/飞行', '钢/飞行', '钢/飞行'], stages: ['成长期', '成熟期', '完全体'], names: ['铆钉雀', '银锋摩天隼', '摩天钢翼兽'] }],
      tiers: scoreTiers([0, 95, 215])
    },
    {
      id: 'us-sofiarodriguez', name: '苏菲亚·罗德里格斯', aliases: ['苏菲亚·罗德里格斯', '苏菲亚'], role: '东洛杉矶街头女拳手驯兽师', globalRoam: false,
      chains: [{ attr: '格斗/钢', attrs: ['格斗/钢', '格斗/钢', '格斗/钢'], stages: ['成长期', '成熟期', '究极体'], names: ['短角犊', '铁厂重拳牛', '铁拳红铜蛮牛王'] }],
      tiers: scoreTiers([0, 90, 295])
    },
    {
      id: 'us-meganoconnor', name: '梅根·奥康纳', aliases: ['梅根·奥康纳', '梅根'], role: '波士顿MIT机械属性研究生与装备改装天才', globalRoam: false,
      chains: [{ attr: '机械/超能力', attrs: ['机械/超能力', '机械/超能力', '机械/超能力'], stages: ['成长期', '成熟期', '完全体'], names: ['焊芯猫', '晶轨机狐', '量子光环机灵姬'] }],
      tiers: scoreTiers([0, 95, 215])
    },
    {
      id: 'us-daisymorris', name: '黛西·莫里斯', aliases: ['黛西·莫里斯', '黛西'], role: '得克萨斯牧场牛仔少女', globalRoam: false,
      chains: [{ attr: '机械/火', attrs: ['机械/火', '机械/火', '机械/火'], stages: ['成长期', '成熟期', '完全体'], names: ['煤火驹', '铁轨野马', '熔金烈焰骏'] }],
      tiers: scoreTiers([0, 90, 210])
    },
    {
      id: 'us-kaylawhitehorse', name: '凯拉·怀特霍斯', aliases: ['凯拉·怀特霍斯', '凯拉'], role: '南达科他拉科塔族青年挑战者', globalRoam: false,
      chains: [{ attr: '恶/地面', attrs: ['恶/地面', '恶/地面', '恶/地面'], stages: ['成长期', '成熟期', '完全体'], names: ['沙丘狡狼', '荒漠郊灵', '赤峡幻影狼巫'] }],
      tiers: scoreTiers([0, 90, 210])
    },
    {
      id: 'us-miasato', name: '米娅·佐藤', aliases: ['米娅·佐藤', '米娅'], role: '夏威夷檀香山冲浪少女', globalRoam: false,
      chains: [{ attr: '火/水', attrs: ['火/水', '火/水'], stages: ['成长期', '成熟期'], names: ['浮石火龟', '火山浪龟'] }],
      tiers: scoreTiers([0, 100])
    },
    {
      id: 'us-lukemiller', name: '卢克·米勒', aliases: ['卢克·米勒', '卢克'], role: '堪萨斯大平原农场新人驯兽师', globalRoam: false,
      chains: [{ attr: '飞行/电', attrs: ['飞行/电', '飞行/电'], stages: ['成长期', '成熟期'], names: ['风雏隼', '卷风草原鹰'] }],
      tiers: scoreTiers([0, 100])
    },
    {
      id: 'us-sarahreynolds', name: '莎拉·雷诺兹', aliases: ['莎拉·雷诺兹', '莎拉兽医', '罗斯威尔兽医'], role: '新墨西哥罗斯威尔侵蚀兽医（轨道B心结门控）', globalRoam: false,
      chains: [{ attr: '侵蚀/岩石', attrs: ['侵蚀/岩石', '侵蚀/岩石', '侵蚀/岩石', '侵蚀/岩石'], stages: ['成长期', '成熟期', '完全体', '究极体'], names: ['绿砂蜥', '琉璃蜥', '焦土晶棘龙蜥', '三一绿晶巨蜥'] }],
      tiers: [
        { minScore: 0, step: 1, count: 1, note: '守在罗斯威尔诊所照料焦伤琉璃蜥与新生绿砂蜥，旧伤心结未解' },
        { minScore: 140, step: 2, count: 1, gateProgressRe: /^绿玻璃上的冷风[｜|][^\S\r\n]*(?:办完|完结)[^\S\r\n]*(?=$|\r?\n|[｜|])/, gateBondMin: 70, gateBypassScore: true, note: '直面三一核爆旧伤并护下新生后心结融冰，搭档破境成长为完全体「焦土晶棘龙蜥」' },
        { minScore: 300, step: 3, count: 1, gateProgressRe: /^绿玻璃上的冷风[｜|][^\S\r\n]*(?:办完|完结)[^\S\r\n]*(?=$|\r?\n|[｜|])/, gateBondMin: 85, gateMode: 'all', note: '与救赎新生的羁绊抵达巅峰，蜕变为侵蚀/岩石究极体「三一绿晶巨蜥」' }
      ]
    },
    {
      id: 'uk-charlottewest', name: '夏洛特·韦斯特', aliases: ['夏洛特·韦斯特', '夏洛特'], role: '伦敦卡姆登独立摇滚朋克主唱与见习驯兽师', globalRoam: false,
      chains: [{ attr: '火/妖精', attrs: ['火/妖精', '火/妖精'], stages: ['成熟期', '完全体'], names: ['茶壶精', '暴躁下午茶伯爵壶'] }],
      tiers: scoreTiers([0, 145])
    },
    {
      id: 'uk-pennyashford', name: '佩妮·阿什福德', aliases: ['佩妮·阿什福德', '佩妮'], role: '伦敦金融城投行合规分析师与雾都见习侦探', globalRoam: false,
      chains: [{ attr: '机械/幽灵', attrs: ['机械/幽灵', '机械/幽灵'], stages: ['成熟期', '完全体'], names: ['雾街煤气灯灵', '大本钟发条律偶'] }],
      tiers: scoreTiers([0, 150])
    },
    {
      id: 'uk-lilyoconnell', name: '莉莉·奥康奈尔', aliases: ['莉莉·奥康奈尔'], role: '贝尔法斯特至伦敦追梦见习驯兽师少女', globalRoam: false,
      chains: [{ attr: '妖精/一般', attrs: ['妖精/一般', '妖精/一般'], stages: ['成长期', '成熟期'], names: ['短腿牧羊灵', '皇家熊帽卫犬'] }],
      tiers: scoreTiers([0, 95])
    },
    {
      id: 'fr-alinesorel', name: '艾琳·索雷尔', aliases: ['艾琳·索雷尔'], role: '巴黎蒙马特街头画家与见习驯兽师', globalRoam: false,
      chains: [{ attr: '幽灵/超能力', attrs: ['幽灵/超能力', '幽灵/超能力'], stages: ['成熟期', '完全体'], names: ['假面幽', '歌剧院魅影假面伶'] }],
      tiers: scoreTiers([0, 145])
    },
    {
      id: 'fr-leagarnier', name: '莱娅·加尼耶', aliases: ['莱娅·加尼耶'], role: '巴黎拉丁区索邦大学反皮毛学生', globalRoam: false,
      chains: [{ attr: '虫/妖精', attrs: ['虫/妖精', '虫/妖精'], stages: ['成长期', '完全体'], names: ['薰衣草香露蚕', '格拉斯琉璃香瓶蝶'] }],
      tiers: scoreTiers([0, 150])
    },
    {
      id: 'fr-juliettemoreau', name: '茱丽叶·莫罗', aliases: ['茱丽叶·莫罗'], role: '波尔多百年酒庄帮工与见习驯兽师', globalRoam: false,
      chains: [{ attr: '草/毒', attrs: ['草/毒', '草/毒'], stages: ['成熟期', '完全体'], names: ['酒窖蜗', '千年橡木醇酿蜗'] }],
      tiers: scoreTiers([0, 140])
    },
    {
      id: 'fr-karimdaoud', name: '卡里姆·达乌德', aliases: ['卡里姆·达乌德'], role: '巴黎圣但尼北郊街头硬汉驯兽师', globalRoam: false,
      chains: [{ attr: '格斗/火', attrs: ['格斗/火', '格斗/火', '格斗/火'], stages: ['成长期', '成熟期', '完全体'], names: ['晨冠小雏鸡', '金冠雄鸡', '赤羽剑冠鸡'] }],
      tiers: scoreTiers([0, 85, 195])
    }
  ];

  function scoreTiers(scores, count) {
    return scores.map(function (minScore, step) {
      return { minScore: minScore, step: step, count: count || 1 };
    });
  }

  function bodyOf(msg) {
    var raw = String((msg && msg.content) || '');
    if (root.P12Status && typeof root.P12Status.body === 'function') {
      try { raw = root.P12Status.body(raw); } catch (_) {}
    }
    return raw.replace(/<(thinking|think|cot)>[\s\S]*?<\/\1>/gi, '').replace(/<ui_template_updates>[\s\S]*?<\/ui_template_updates>/gi, '');
  }

  function parseGameDate(text) {
    var m = String(text || '').match(/\[场景[|｜]\s*(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (!m) return null;
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    return isFinite(t) ? t : null;
  }

  function stageRankFromText(text) {
    var s = String(text || '');
    if (/超究极|神话级/.test(s)) return 5;
    if (/究极体/.test(s)) return 4;
    if (/完全体/.test(s)) return 3;
    if (/成熟期/.test(s)) return 2;
    if (/成长期/.test(s)) return 1;
    if (/幼年期/.test(s)) return 0;
    return -1;
  }

  // Parse each assistant floor once per evaluation. Never cache across edits or branches.
  function stripStatusMeta(txt) {
    return String(txt || '')
      .replace(/<status>[\s\S]*?<\/status>/gi, '\n')
      .replace(/<progress>[\s\S]*?<\/progress>/gi, '\n')
      .replace(/<roster>[\s\S]*?<\/roster>/gi, '\n')
      .replace(/<check>[\s\S]*?<\/check>/gi, '\n');
  }

  // 仅提取【进度】行内顶层非嵌套的完整闭合阶段令牌，双向拒绝嵌套畸形方括号
  function extractTopLevelStageTokens(line, outSet) {
    var s = String(line || ''), depth = 0, tokStart = -1, nested = false;
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (ch === '[') {
        if (depth === 0) { tokStart = i; nested = false; }
        else nested = true;
        depth++;
      } else if (ch === ']') {
        if (depth === 0) { tokStart = -1; nested = false; continue; }
        depth--;
        if (depth === 0 && tokStart >= 0) {
          if (!nested) {
            var tok = s.slice(tokStart, i + 1);
            if (/^\[(?:暗线|主线)[|｜][DM][0-5][|｜][^\[\]\r\n\u2028\u2029]+\]$/.test(tok)) {
              outSet.add(tok);
            }
          }
          tokStart = -1;
          nested = false;
        }
      }
    }
  }

  function normalizeProgressTitle(raw) {
    return String(raw || '')
      .replace(/^[^\S\r\n]*(?:(?:[-*•·]|\d+[.、])[^\S\r\n]*)?/, '')
      .replace(/^(?:大事件|支线|事件)[·・]/, '')
      .trim();
  }

  function isCompletedProgressLine(title, line) {
    var field = line.split(/[｜|]/)[1] || '';
    if (field.includes('\r')) return false;
    var st = field.trim();
    return /^(?:办完|完结)$/.test(st) || (title === '霜绯同源' && st === '已揭晓');
  }

  function readHistory(history) {
    var firstDate = null, lastDate = null;
    var badges = 0, playerMaxRank = 1;
    var latestScene = '', latestPresent = '';
    var stageTokens = new Set();
    var bodies = [], turns = [], progress = new Map(), latestStatus = '';
    var seenAssist = 0;

    for (var i = 0; i < history.length; i++) {
      var m = history[i];
      if (!m || m.role !== 'assistant') continue;
      var txt = bodyOf(m);
      var isOpeningForm = seenAssist === 0 && /<<<WT_OPENING>>>|wt-reg-form|驯兽师登记表/.test(txt);
      seenAssist++;
      if (isOpeningForm) continue;
      bodies.push(txt);
      var blocks = /<progress>([\s\S]*?)<\/progress>/gi, block;
      while ((block = blocks.exec(txt))) {
        block[1].split(/\r?\n/).forEach(function (line) {
          var sep = line.search(/[｜|]/);
          if (sep < 1) return;
          var rawHead = line.slice(0, sep);
          if (rawHead.includes('\r')) return;
          var title = normalizeProgressTitle(rawHead);
          if (!title) return;
          var next = title + line.slice(sep);
          if (progress.has(title) && isCompletedProgressLine(title, progress.get(title)) &&
              !isCompletedProgressLine(title, next)) return;
          progress.set(title, next);
        });
      }
      var dt = parseGameDate(txt);
      if (dt != null) {
        if (firstDate == null) firstDate = dt;
        lastDate = dt;
      }
      var sm = txt.match(/\[场景[|｜][^\]\n]+\]/g);
      if (sm && sm.length) latestScene = sm[sm.length - 1];

      var statusRe = /<status>([\s\S]*?)<\/status>/gi;
      var stMatch, turnHasPresentField = false, turnPresent = '';
      while ((stMatch = statusRe.exec(txt))) {
        var stBody = stMatch[1];
        for (var stage of stBody.matchAll(/(?:^|\r|\n|\u2028|\u2029)[ \t*]*【进度】[：:]?([^\r\n\u2028\u2029【]+)/g)) {
          extractTopLevelStageTokens(stage[1], stageTokens);
        }
        latestStatus = stBody;
        turnHasPresentField = false;
        turnPresent = '';
        latestPresent = '';
        var bm = stBody.match(/(\d+)\s*\/\s*8\s*徽章|徽章\s*[：:]?\s*(\d+)/);
        if (bm) badges = Math.max(badges, +(bm[1] || bm[2]) || 0);
        var teamSec = stBody.match(/【出战队伍】([\s\S]*?)(?=【|$)/);
        if (teamSec) {
          var lines = teamSec[1].split(/\r?\n/);
          for (var j = 0; j < lines.length; j++) {
            var r = stageRankFromText(lines[j]);
            if (r > playerMaxRank) playerMaxRank = r;
          }
        }
        var pMatches = Array.from(stBody.matchAll(/(?:^|\r|\n|\u2028|\u2029)[ \t*]*【在场】[：: \t]*([^\r\n\u2028\u2029【]*)/g));
        if (pMatches.length) {
          turnHasPresentField = true;
          var pVal = pMatches[pMatches.length - 1][1].trim();
          turnPresent = pVal === '无' ? '' : pVal;
          latestPresent = turnPresent;
        }
      }
      turns.push({
        txt: txt,
        prose: stripStatusMeta(txt),
        hasPresentField: turnHasPresentField,
        present: turnPresent
      });
    }

    var daysElapsed = (firstDate != null && lastDate != null && lastDate >= firstDate)
      ? Math.round((lastDate - firstDate) / 86400000)
      : 0;
    var metrics = {
      assistantTurns: bodies.length,
      daysElapsed: daysElapsed,
      lastDateMs: lastDate,
      badges: badges,
      playerMaxRank: playerMaxRank,
      latestScene: latestScene,
      latestPresent: latestPresent
    };
    return {
      metrics: metrics, bodies: bodies, turns: turns,
      stageTokens: Array.from(stageTokens),
      progress: Array.from(progress.values()),
      bonds: extractBondMetrics(latestStatus)
    };
  }

  // A pipe can also introduce a metric in a legacy name｜友情 row.
  function affectionRows(text) {
    var rows = [];
    text.split(/\r?\n/).forEach(function (line) {
      var row = '';
      line.split(/[｜|]/).forEach(function (part) {
        var cell = part.trim();
        if (!cell) return;
        if (/^(?:友情|欲望|仇恨|信赖|挚友|满溢|好感)(?=[\s：:（(\d]|$)/.test(cell) ||
            (row && !/[\s：:（(｜]/.test(row))) {
          if (row) row += '｜' + cell;
        } else {
          if (row) rows.push(row);
          row = cell;
        }
      });
      if (row) rows.push(row);
    });
    return rows;
  }

  function extractBondMetrics(status) {
    var bonds = new Map();
    var section = status.match(/【好感】([\s\S]*?)(?=【|$)/);
    if (!section) return bonds;
    affectionRows(section[1]).forEach(function (line) {
      var who = line.match(/^[\s·•*-]*([^\s：:｜|（(]+)(?=[\s：:｜|（(])/);
      if (!who) return;
      var value = line.slice(who[0].length);
      var numeric = value.match(/友情\s*[：:]?\s*(\d+)/);
      if (numeric) bonds.set(who[1], Number(numeric[1]));
      else if (/满溢/.test(value)) bonds.set(who[1], 100);
      else if (/挚友/.test(value)) bonds.set(who[1], 80);
    });
    return bonds;
  }

  function passesGate(tier, profile, state) {
    var checks = [];
    if (tier.gateProgressRe) {
      // Match from the title, never from another quest's notes. search ignores lastIndex.
      checks.push(state.progress.some(function (line) { return line.search(tier.gateProgressRe) === 0; }));
    }
    if (tier.gateStageRe) {
      checks.push(state.stageTokens.some(function (t) { return t.search(tier.gateStageRe) >= 0; }));
    }
    if (typeof tier.gateBondMin === 'number') {
      checks.push([profile.name].concat(profile.aliases).some(function (name) {
        return state.bonds.get(name) >= tier.gateBondMin;
      }));
    }
    return tier.gateMode === 'all' ? checks.every(Boolean) : checks.some(Boolean);
  }

  function escAliasRe(s) {
    return String(s || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function hasPresentAlias(presentStr, aliases) {
    var raw = String(presentStr || '').trim();
    if (!raw) return false;
    // 先将括号内注记里的顿号/逗号替换为空格，再按名单分隔符拆成逐个在场个体，严防别名嵌进更长名字误触
    var masked = raw.replace(/[（(][^）)]*[）)]/g, function (seg) { return seg.replace(/[、，,;；｜|]/g, ' '); });
    var tokens = masked.split(/[、，,;；｜|\r\n]+/).map(function (seg) { return seg.trim(); }).filter(Boolean);
    var lowerAliases = aliases.filter(Boolean).map(function (a) { return String(a).trim().toLowerCase(); });
    for (var i = 0; i < tokens.length; i++) {
      var fullTok = tokens[i].replace(/^[*·•\-\s]+/, '').replace(/[*]+$/, '').trim();
      var fullLow = fullTok.toLowerCase();
      var bareLow = fullTok.replace(/[（(][^）)]*[）)]$/, '').replace(/[：:][\s\S]*$/, '').trim().replace(/[*]+$/, '').trim().toLowerCase();
      for (var j = 0; j < lowerAliases.length; j++) {
        var al = lowerAliases[j];
        if (fullLow === al || bareLow === al) return true;
      }
    }
    return false;
  }

  function hasStrictAlias(text, aliases) {
    var s = String(text || '');
    if (!s) return false;
    for (var i = 0; i < aliases.length; i++) {
      var a = String(aliases[i] || '').trim();
      if (!a) continue;
      if (new RegExp('(?<![\\p{L}\\p{N}_])' + escAliasRe(a) + '(?![\\p{L}\\p{N}_])', 'iu').test(s)) return true;
    }
    return false;
  }

  function hasAnyAlias(text, aliases) {
    var s = String(text || '');
    if (!s) return false;
    for (var i = 0; i < aliases.length; i++) {
      var a = String(aliases[i] || '').trim();
      if (!a) continue;
      if (/^[A-Za-z0-9 _.-]+$/.test(a)) {
        if (new RegExp('(?<![A-Za-z0-9_])' + escAliasRe(a) + '(?![A-Za-z0-9_])', 'i').test(s)) return true;
      } else {
        if (new RegExp('(?<![小老大阿伪假冒副])' + escAliasRe(a) + '(?![儿崽弟妹哥姐伯叔姨娘婆公爷氏])', 'i').test(s)) return true;
      }
    }
    return false;
  }

  function hashUnit(seedStr) {
    var h = 2166136261;
    for (var i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ((h >>> 0) % 10000) / 10000;
  }

  function analyzeProfile(profile, state) {
    var metrics = state.metrics;
    var encounters = 0;
    var lastSeenTurn = -1;
    var highestObservedStep = -1;
    var turns = state.turns || state.bodies.map(function (t) { return { txt: t, prose: stripStatusMeta(t), hasPresentField: false, present: '' }; });
    for (var i = 0; i < turns.length; i++) {
      var turn = turns[i];
      // 历史相遇记账：优先凭末次 <status>【在场】精确名单；缺【在场】时仅认严格起止边界别名（绝不把王红花玲/红花玲奈等子串记作永久初遇）
      var metHere = turn.hasPresentField
        ? hasPresentAlias(turn.present, profile.aliases)
        : hasStrictAlias(turn.prose, profile.aliases);
      if (metHere) {
        encounters++;
        lastSeenTurn = i + 1;
        var speciesScan = turn.prose + '\n' + turn.present;
        for (var c = 0; c < profile.chains.length; c++) {
          var names = profile.chains[c].names;
          for (var s = names.length - 1; s >= 0; s--) {
            if (speciesScan.indexOf(names[s]) >= 0) {
              if (s > highestObservedStep) highestObservedStep = s;
              break;
            }
          }
        }
      }
    }

    // 隐藏成长分：游戏经过天数 + 同框交锋 + 玩家徽章与主力阶段牵引（让劲敌永远跟得上玩家节奏！）
    var score = Math.round(
      metrics.daysElapsed * 1.2 +
      encounters * 15 +
      metrics.badges * 16 +
      Math.max(0, metrics.playerMaxRank - 1) * 35
    );

    var tier = { step: -1, count: 0 }, tierIndex = -1;
    var gateBlocked = false, gateSatisfied = false;
    for (var t = 0; t < profile.tiers.length; t++) {
      var candidate = profile.tiers[t];
      var gated = !!candidate.gateProgressRe || !!candidate.gateStageRe || typeof candidate.gateBondMin === 'number';
      var scoreMet = score >= candidate.minScore;
      if (gated && !passesGate(candidate, profile, state)) {
        gateBlocked = scoreMet || t === tierIndex + 1;
        // All earlier forms are exposed by targetStep, so never skip a locked form.
        break;
      }
      if (scoreMet || (gated && candidate.gateBypassScore === true)) {
        tier = candidate;
        tierIndex = t;
        gateSatisfied = gated;
      }
    }

    var activeTeam = [];
    var n = Math.min(tier.count, profile.chains.length);
    for (var k = 0; k < n; k++) {
      var ch = profile.chains[k];
      var stIdx = Math.min(tier.step, ch.names.length - 1);
      var species = ch.names[stIdx];
      var types = root.P12_BATTLE_CATALOG?.species?.[species]?.types;
      activeTeam.push({
        species: species,
        stage: ch.stages[stIdx],
        attr: types?.length ? types.join('/') : (ch.attrs?.[stIdx] || ch.attr),
        prevSpecies: stIdx > 0 ? ch.names[stIdx - 1] : ''
      });
    }

    var evoPending = encounters > 0 && tier.step > highestObservedStep &&
      (highestObservedStep >= 0 || (gateSatisfied && tier.step > profile.tiers[0].step));
    return {
      id: profile.id,
      name: profile.name,
      role: profile.role,
      score: score,
      encounters: encounters,
      lastSeenTurn: lastSeenTurn,
      highestObservedStep: highestObservedStep,
      targetStep: tier.step,
      gateBlocked: gateBlocked,
      gateSatisfied: gateSatisfied,
      badgeHint: tier.badgeHint || '',
      tierNote: tier.note || '',
      activeTeam: activeTeam,
      evoPending: evoPending
    };
  }

  // Growth depends only on the supplied branch history. Roaming rolls are unrelated.
  function getRivalAllowedSpecies(entryOrName, history) {
    var name = String(typeof entryOrName === 'string' ? entryOrName :
      (entryOrName && (entryOrName.comment || entryOrName.name)) || '').trim();
    var lower = name.toLowerCase();
    var profile = PROFILES.find(function (p) {
      return p.name.toLowerCase() === lower || p.aliases.some(function (a) { return String(a).toLowerCase() === lower; });
    });
    if (!profile) return null;
    var hist = Array.isArray(history) ? history : [];
    var status = analyzeProfile(profile, readHistory(hist));
    var unlocked = new Set(), future = new Set();
    profile.chains.forEach(function (chain) {
      chain.names.forEach(function (species, step) {
        (step <= status.targetStep ? unlocked : future).add(species);
      });
    });
    unlocked.forEach(function (species) { future.delete(species); });
    return { activeTeam: status.activeTeam, unlocked: unlocked, future: future };
  }

  // Unified species-level lock table for exclusive hero chains (exclusiveChain: true)
  // and story/bond-gated apex forms (blocks species-seeded recursion, doPull & native bypasses,
  // while leaving ordinary wild regional evolutions available to the player's own team).
  function getLockedFutureSpecies(history) {
    var hist = Array.isArray(history) ? history : [];
    var state = readHistory(hist);
    var unlocked = new Set(), locked = new Set();
    for (var i = 0; i < PROFILES.length; i++) {
      var p = PROFILES[i];
      var st = analyzeProfile(p, state);
      var gatedSteps = new Set();
      for (var ti = 0; ti < p.tiers.length; ti++) {
        var tr = p.tiers[ti];
        if (tr.gateProgressRe || tr.gateStageRe || typeof tr.gateBondMin === 'number') {
          gatedSteps.add(tr.step);
        }
      }
      if (!p.exclusiveChain && !gatedSteps.size) continue;
      for (var c = 0; c < p.chains.length; c++) {
        var names = p.chains[c].names;
        for (var step = 0; step < names.length; step++) {
          if (step <= st.targetStep) unlocked.add(names[step]);
          else if (p.exclusiveChain || gatedSteps.has(step)) locked.add(names[step]);
        }
      }
    }
    unlocked.forEach(function (sp) { locked.delete(sp); });
    return locked;
  }

  function formatTeam(team) {
    return team.map(function (b) {
      return '「' + b.species + '」（' + b.stage + '·' + b.attr + '）';
    }).join('、');
  }

  var END_TERM = '(?:第?三幕|最终?决战|终幕)';
  var SAME_CLAUSE = '[^<\\n。！？；;｜|，,但却]*';
  var NEG_BEFORE = '(?:尚未|还没有|还未|还没|并未|未曾|暂未|并非|不要|不曾|无需|无须|未(?!来)|非|无|别|不|没|距离|距|离|等待|等|前夕|准备|筹备|计划|打算|预计|预期|即将|将要|快要|正要|马上|明天|明晚|次日|后天|下周|待到|等到|还差|尚差|还需|仍需|将|才(?:能|会)?(?:进入|到达|抵达|开启|触发))' + SAME_CLAUSE + END_TERM;
  var NEG_AFTER = END_TERM + SAME_CLAUSE + '(?:尚未|还没|还未|并未|未曾|暂未|未启|未开|未至|未到|未进入|前夕|之前|准备|筹备|计划|即将|还有|倒计时|将至|尚早)';
  var END_ACT = new RegExp(END_TERM), NEG_END = new RegExp(NEG_BEFORE + '|' + NEG_AFTER);
  var pulseFinalAct = function (note) {
    return END_ACT.test(note) && !NEG_END.test(note);
  };

  function hasActiveFinalAct(text) {
    var blocks = /<progress>([\s\S]*?)<\/progress>/gi, block;
    while ((block = blocks.exec(text))) {
      if (block[1].split(/\r?\n/).some(function (line) {
        var active = line.match(/^[^｜|]+[｜|]\s*(?:在办|进行中?)\s*[｜|](.*)$/);
        return active && pulseFinalAct(active[1]);
      })) return true;
    }
    return false;
  }

  function evaluate(opts) {
    opts = opts || {};
    var history = Array.isArray(opts.history) ? opts.history : [];
    var lastUser = String(opts.lastUserText || '');
    var scope = String(opts.scope || 'default');
    var state = readHistory(history);
    var metrics = state.metrics;

    var statuses = PROFILES.map(function (p) { return analyzeProfile(p, state); });
    var presentHitNotes = [];
    var roamNote = '', debutNote = '';
    var secretOrders = [], secretPromptNote = '';

    // 判断最新一轮是否处于进行中的交互台/重轨终幕（避免随机偶遇打断紧张BOSS战）
    var lastAsst = state.bodies[state.bodies.length - 1] || '';
    var busyScene = /\[对战建立\]|\[安抚建立\]|\[野外探索\]/.test(lastAsst) || hasActiveFinalAct(lastAsst);

    for (var idx = 0; idx < PROFILES.length; idx++) {
      var p = PROFILES[idx];
      var st = statuses[idx];
      var isPresentOrMentioned = hasPresentAlias(metrics.latestPresent, p.aliases) || hasAnyAlias(lastUser, p.aliases);

      // 1) 在场/点名且后台隐藏成长已跨越阶梯 → 精准注入进化提醒
      if (isPresentOrMentioned && (st.evoPending || (st.encounters === 0 && st.targetStep > p.tiers[0].step))) {
        var line = '- ' + p.name + '（' + (st.badgeHint ? st.badgeHint + '，' : '') + '隐藏成长分 ' + st.score + '）：' +
          '当前搭档已成长/进化至 ' + formatTeam(st.activeTeam) + (st.tierNote ? '（' + st.tierNote + '）' : '') + '。' +
          '请直接按新物种名与新阶段描写重逢或于激战高潮触发临场破境，并同步更新 <roster> / [对战建立]；切勿替 NPC 输出主角专属 <进化> 块。';
        presentHitNotes.push(line);
      }

      var meet = p.guaranteedRandomMeet;
      if (meet) {
        var meetSpan = Math.max(1, meet.maxTurn - meet.minTurn + 1);
        var meetTurn = meet.minTurn + Math.floor(hashUnit(scope + '|meet|' + p.id) * meetSpan);
        st.meetTurn = meetTurn;
        if (!debutNote && st.encounters === 0 && !isPresentOrMentioned && !busyScene && !opts.forceRoam &&
            (opts.forceDebut === p.id || metrics.assistantTurns >= meetTurn)) {
          debutNote = '[后台同步·全球双核乱入初遇]\n本轮命中全球乱入第二核心女主「' + p.name + '」（' + p.role + '）的必遇初遇节点！无论当前身处哪国哪城，请自然安排这位 153cm 银发暗红玫瑰哥特装流浪魔术师带着专属玫瑰蝶异兽' + formatTeam(st.activeTeam) + '以一场显眼华丽的街头/场馆小戏法闯入视线，嘴上毒舌挑衅却极易害羞、遇事敢扛、极爱与塞蕾丝抢人；请严格按附随的《红花玲》档案演绎，在场后 <status>【好感】行固定写「红花玲 仇恨 满溢（戏法）」。严禁剧透任何未解锁设定或替 NPC 输出 <进化> 块。';
          secretOrders.push(meet.debutOrder);
        }
      }
      if ((p.roamAfterDebutOnly && !st.encounters) || (debutNote && opts.forceRoam !== true)) continue;

      // 2) 全球巡游宿敌随机偶遇判定（如李相赫：哪怕在冰岛/挪威也能偶遇！）
      if (!roamNote && p.globalRoam && st.activeTeam.length && !isPresentOrMentioned && !busyScene) {
        var turnsSince = st.lastSeenTurn < 0 ? metrics.assistantTurns : (metrics.assistantTurns - st.lastSeenTurn);
        var ready = (st.lastSeenTurn < 0 && metrics.assistantTurns >= p.roamMinTurn) ||
                    (st.lastSeenTurn >= 0 && turnsSince >= p.roamCooldown);
        if (ready) {
          var roll = opts.forceRoam === true ? 0 : hashUnit(scope + '|' + p.id + '|' + metrics.assistantTurns + '|' + (metrics.lastDateMs || 0));
          if (roll < p.roamChance) {
            if (p.id === 'global-honghualing') {
              roamNote = '[后台同步·全球巡游宿敌偶遇]\n' +
                '本轮随机命中全球乱入魔术师「' + p.name + '」（' + p.role + '）跨国重逢！无论当前身处哪国哪城，若节奏自然，可安排她突然撒出一串暗红玫瑰纸牌华丽乱入，嘴上继续毒舌挑衅并和塞蕾丝抢夺{{user}}视线，被反撩就害羞破功、遇事自己硬扛。' +
                '她本阶段现役搭档为：' + formatTeam(st.activeTeam) + (st.tierNote ? '（' + st.tierNote + '）' : '') + '。' +
                '在场后 <status>【好感】行继续固定写「红花玲 仇恨 满溢（戏法）」；若本轮节奏已满，也可留一封塞进兜里的暗红挑衅纸牌或街角擦肩而过的金铃轻响；严禁剧透未解锁设定或替 NPC 输出主角专属 <进化> 块。';
              secretOrders.push(4000100);
              continue;
            }
            roamNote = '[后台同步·全球巡游宿敌偶遇]\n' +
              '本轮随机命中全球巡游劲敌「' + p.name + '」（' + p.role + (st.badgeHint ? '，' + st.badgeHint : '') + '）。' +
              '他同样在全世界一国一国冲刺道馆、拉练复盘备战世界赛；无论当前身处哪国哪城（含冰岛、挪威或海外荒野），若节奏自然，可安排他在道馆外、赛场看台、交通枢纽或野外拉练时偶遇{{user}}，发起亦敌亦友的硬核切磋或复盘交流。' +
              '他本阶段现役搭档为：' + formatTeam(st.activeTeam) + '（' + st.tierNote + '）。' +
              '若本轮主线节奏已极满，也可仅留他背着硬皮复盘本擦肩而过的惊鸿一瞥；严禁替 NPC 输出主角专属 <进化> 块。';
          }
        }
      }
    }

    var blocks = [];
    var orderBoundNotes = [];
    if (presentHitNotes.length) {
      blocks.push('[后台同步·劲敌与熟人异兽成长]\n' + presentHitNotes.join('\n'));
    }
    if (debutNote) {
      blocks.push(debutNote);
      orderBoundNotes.push({ order: 4000100, marker: '[后台同步·全球双核乱入初遇]', text: debutNote });
    } else if (roamNote) {
      blocks.push(roamNote);
      if (roamNote.indexOf('红花玲') >= 0) {
        orderBoundNotes.push({ order: 4000100, marker: '[后台同步·全球巡游宿敌偶遇]', text: roamNote });
      }
    }
    var darkStageD3Plus = state.stageTokens.some(function (t) { return /\[暗线[|｜]D[345][|｜][^\[\]\r\n\u2028\u2029]+\]/.test(t); });
    var shuangfeiResolved = state.progress.some(function (l) { return /^霜绯同源[｜|][^\S\r\n]*(?:已揭晓|办完|完结)[^\S\r\n]*(?=$|\r?\n|[｜|])/.test(l); });
    var shuangfeiBond = Math.max(state.bonds.get('七海雪') || 0, state.bonds.get('娜娜米') || 0);
    var shuangfeiActive = hasPresentAlias(metrics.latestPresent, ['七海雪', '娜娜米']) || hasAnyAlias(lastUser, ['七海雪', '娜娜米']);
    if (!shuangfeiResolved && !busyScene && shuangfeiActive && shuangfeiBond >= 85) {
      secretOrders.push(3739000);
      secretPromptNote = '[后台同步·双面心结坦白契机]\n' +
        '【霜绯同源触发】当前羁绊已达深度信赖阈值（≥85），若本轮氛围安静私密、节奏自然，她已准备好在独处时刻卸下防备、亲口向{{user}}坦白双面真相；请严格按附随的《霜绯同源·双面揭秘》展开演绎，切勿生硬跳步。';
    }

    return {
      rev: REV,
      metrics: metrics,
      statuses: statuses,
      secretOrders: secretOrders,
      orderBoundNotes: orderBoundNotes,
      darkStageD3Plus: darkStageD3Plus,
      secretPromptNote: secretPromptNote,
      promptNote: blocks.join('\n\n')
    };
  }

  function buildPromptNote(opts) {
    var res = evaluate(opts);
    return [res.promptNote, res.secretPromptNote].filter(Boolean).join('\n\n');
  }

  var api = {
    REV: REV,
    PROFILES: PROFILES,
    STAGE_NAMES: STAGE_NAMES,
    getRivalAllowedSpecies: getRivalAllowedSpecies,
    getLockedFutureSpecies: getLockedFutureSpecies,
    evaluate: evaluate,
    buildPromptNote: buildPromptNote
  };

  root.P12RivalEvo = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

;
(function (root) {
  'use strict';

  const SCHEMA = 'world-tamer-full-save-v2';
  const TEMPLATE = 'p12-status-bar';
  const FREEZE = 'rphub-image-freeze::';
  const VAULT = 'RPHubImageVaultV1';
  const COLON = '__SCOPE_COLON__', PIPE = '__SCOPE_PIPE__';
  const INVALID = '存档文件格式无效或已损坏，请确认选择的是本卡导出的完整存档 (.json) 或 RP-Local 聊天记录 (.jsonl)。';
  const LEGACY = '该文件是旧版轻量数值存档（不含聊天记录）。请回到旧版本卡的手环「赛历 → 终端设置」点击「导出完整存档」重新导出后再导入。';
  const NOTE = '.jsonl 不含远端生图固定表与卡内自定义外链';
  const HOST_UNAVAILABLE = '未检测到当前角色卡会话，无法读写存档';
  const IMPORT_FAILED = '完整读档失败，已自动回滚保留原有进度，请检查存档文件或稍后重试';
  const TRANSIENT = ['uiTemplateBlocks', 'shouldAnimate', 'skipReveal', 'isEditing_Message', 'editMessageContent', 'editMessageHeight'];
  const record = x => x !== null && typeof x === 'object' && !Array.isArray(x);
  const list = x => Array.isArray(x) ? x : [];
  const clone = x => JSON.parse(JSON.stringify(x));
  const invalid = () => { throw new Error(INVALID); };
  const requireWrite = result => { if (result === false) throw new Error(IMPORT_FAILED); };
  const templateOf = arr => list(arr).find(t => t?.id === TEMPLATE)
    || list(arr).find(t => t?.id === 'p12-current-status-v1') || list(arr)[0];

  function getHostCtx(win = root) {
    const el = win.document?.querySelector('#app');
    const app = el?.__vue_app__;
    const st = app?._container?._vnode?.component?.setupState || el?._vnode?.component?.setupState
      || app?._instance?.setupState || el?.__vueParentComponent?.setupState;
    const char = st?.currentCharacter;
    if (!char || !(char.uuid || char.name)) throw new Error(HOST_UNAVAILABLE);
    const branchId = st.currentStoryBranch?.id || 'main';
    const id = char.uuid || char.name || 'card';
    const hostScope = win.RPHubStoryBranchUtils?.getStoryBranchScopeId?.(char.uuid, branchId)
      || win.RPHubStoryBranches?.getStoryBranchScopeId?.(char.uuid, branchId)
      || (branchId === 'main' ? id : id + '::' + branchId);
    return { win, st, char, branchId, hostScope, colonScope: id + ':' + branchId, pipeScope: id + '|' + branchId };
  }

  // Keep the original encoding and order of unrelated parameters (some URLs are signed).
  function stripUrlToken(url) {
    if (typeof url !== 'string' || !/^https?:\/\/[^/?#\\]/i.test(url) || /[\s<>"'\x00-\x1f\\]/.test(url)) return '';
    try {
      if (typeof URL === 'function' && !new URL(url).hostname) return '';
    } catch (_) { return ''; }
    const [path, query, hash] = /^([^?#]*)(?:\?([^#]*))?(.*)$/.exec(url).slice(1);
    if (!query) return url;
    const keep = query.split('&').filter(part => {
      try { return !/^(token|key|api_key|apikey)$/i.test(decodeURIComponent(part.split('=', 1)[0])); }
      catch (_) { return false; }
    }).join('&');
    return path + (keep ? '?' + keep : '') + hash;
  }

  // Rebuild untrusted objects instead of merging them into a Vue proxy.
  function clean(value, key = '', links = false) {
    if (/(?:url|uri|src|href)$/i.test(key) && typeof value !== 'string') return undefined;
    if (typeof value === 'string') {
      if (/^\s*(data|blob|javascript):/i.test(value)) return undefined;
      if (links || /(?:url|uri|src|href)$/i.test(key) || /^https?:\/\//i.test(value)) {
        return stripUrlToken(value) || undefined;
      }
      return value;
    }
    if (Array.isArray(value)) return value.map(x => clean(x, '', links)).filter(x => x !== undefined);
    if (!record(value)) return value;
    const result = {};
    for (const [k, v] of Object.entries(value)) {
      if (/^(?:__proto__|prototype|constructor|api_?key|token|customCelesteUrl)$/i.test(k)) continue;
      if (key === 'wardrobe' && record(v)) {
        const { customUrl, ...outfit } = v;
        result[k] = clean(outfit);
        continue;
      }
      const item = clean(v, k, links || /^(?:beastCustomArt|customArt)$/i.test(k));
      if (item !== undefined) result[k] = item;
    }
    return result;
  }

  function cleanChat(chat) {
    if (!Array.isArray(chat) || !chat.length) invalid();
    return chat.map(message => {
      if (!record(message) || typeof message.role !== 'string') invalid();
      const copy = { ...message };
      for (const key of TRANSIENT) delete copy[key];
      // Prose and reasoning are opaque. Neither is a URL field.
      const { content, reasoning, generatedImages, ...rest } = copy;
      const out = clean(rest);
      if (content !== undefined) out.content = typeof content === 'string' ? content : clean(content);
      if (reasoning !== undefined) out.reasoning = typeof reasoning === 'string' ? reasoning : clean(reasoning);
      if (Array.isArray(generatedImages)) {
        // Array indices are image positions. Removing a hole would move all later images.
        const images = generatedImages.map(image => {
          if (typeof image === 'string') return stripUrlToken(image) || null;
          if (!record(image)) return null;
          const { key, ...fields } = image;
          const item = clean(fields);
          return item.imageUrl || typeof item.tag === 'string' ? item : null;
        });
        while (images.length && images[images.length - 1] == null) images.pop();
        out.generatedImages = images;
      }
      return out;
    });
  }

  function freezeTable(table, chat) {
    const ids = chat && new Set(chat.filter(m => m.id != null).map(m => String(m.id)));
    const rows = [];
    for (const [key, item] of Object.entries(table || {})) {
      const match = /^m:(.+)#\d+$/.exec(key);
      if (!match || (ids && !ids.has(match[1]))) continue;
      const url = stripUrlToken(item?.url);
      if (!url) continue;
      rows.push([key, { tag: typeof item.tag === 'string' ? item.tag : '', url, ts: Number(item.ts) || 0 }]);
    }
    return Object.fromEntries(rows.sort((a, b) => b[1].ts - a[1].ts).slice(0, 1000));
  }

  // Upstream reuses a result only at the same array position with an exact tag match.
  // RP-Local looks it up by message ID instead. Populate both before Vue can hydrate.
  function prepareImageReplay(ctx, data) {
    const { win, st } = ctx;
    const lookup = win.RPHubCardUtils?.findUnprotectedMatches;
    const pattern = win.RPHubUtils?.getImageTagRegex;
    const local = typeof win.RPHubStorage?.replaceMemoryScopeList === 'function';
    for (const message of data.chat) {
      if (message.role !== 'assistant') continue;
      const images = list(message.generatedImages);
      if (local && message.id != null) {
        images.forEach((image, i) => {
          if (!image?.imageUrl || typeof image.tag !== 'string') return;
          const key = 'm:' + message.id + '#' + i;
          data.imageFreeze[key] ??= { tag: image.tag, url: image.imageUrl, ts: Number(image.ts) || 0 };
        });
      }
      if (typeof lookup !== 'function' || typeof pattern !== 'function' || !/image###/i.test(message.content)) continue;
      const matches = lookup(String(message.content), pattern());
      matches.forEach((match, index) => {
        const tag = match[1], saved = images[index], frozen = data.imageFreeze['m:' + message.id + '#' + index];
        if (saved?.tag === tag && (saved.imageUrl || saved.id)) return;
        const imageUrl = frozen?.tag === tag ? frozen.url : saved?.tag == null && (saved?.imageUrl || saved);
        const entry = { tag, size: st.settings?.imageSize, status: imageUrl ? 'done' : 'failed' };
        // A missing historical asset must not become a new paid generation request.
        if (typeof imageUrl === 'string' && imageUrl) entry.imageUrl = imageUrl;
        images[index] = entry;
      });
      if (images.length) message.generatedImages = images;
    }
    data.imageFreeze = freezeTable(data.imageFreeze, data.chat);
  }

  function cleanArt(source) {
    const art = { species: {}, beasts: {}, contacts: {} };
    for (const k of Object.keys(art)) {
      const limit = k === 'species' ? 200 : k === 'contacts' ? 5 : Infinity;
      if (!record(source?.[k])) continue;
      let n = 0;
      for (const [name, raw] of Object.entries(source[k])) {
        const url = stripUrlToken(raw);
        if (!name.trim() || name in Object.prototype || !url || raw.length > 2048) continue;
        art[k][name] = url;
        if (++n === limit) break;
      }
    }
    return art;
  }

  function readObject(raw) {
    try { const v = JSON.parse(raw); return record(v) ? v : {}; } catch (_) { return {}; }
  }

  // Only scoped card keys may cross the file boundary. Wild runs also have a suffix.
  function portableKey(key, ctx) {
    if (typeof key !== 'string') return null;
    const prefix = /^(?:p12hook:[^:]+:|p12_(?:hero_cfg|pm|custom_art|pulse|read|ui_prefs):)/.exec(key)?.[0];
    if (!prefix) return null;
    const rest = key.slice(prefix.length);
    for (const [scope, marker] of [[ctx.colonScope, COLON], [ctx.pipeScope, PIPE]]) {
      if (rest === scope || rest.startsWith(scope + ':')) {
        return prefix + marker + rest.slice(scope.length);
      }
    }
    return null;
  }

  function scopedEntries(ctx) {
    const ls = ctx.win.localStorage, entries = new Map();
    for (let i = 0; i < (ls?.length || 0); ++i) {
      const key = ls.key(i);
      if (portableKey(key, ctx)) entries.set(key, ls.getItem(key));
    }
    return entries;
  }

  function cleanLocalValue(raw, key) {
    let value = raw, json = typeof raw !== 'string';
    if (!json) {
      try { value = JSON.parse(raw); json = true; } catch (_) {}
    }
    if (key.startsWith('p12_custom_art:')) {
      value = { v: 1, ...cleanArt(value), updatedAt: Number(value?.updatedAt) || 0 };
      json = true;
    } else {
      value = clean(value, key.startsWith('p12hook:tamerFull:') ? 'url' : '');
    }
    if (value === undefined) return undefined;
    return json ? JSON.stringify(value) : value;
  }

  function localSnapshot(ctx) {
    const result = {};
    for (const [key, raw] of scopedEntries(ctx)) {
      result[portableKey(key, ctx)] = raw;
    }
    return result;
  }

  function summaryOf(state, fallback = {}) {
    const team = state.team ?? state.squad ?? fallback.squad;
    return {
      name: state.name ?? state.trainerName ?? fallback.name ?? '',
      gender: state.gender ?? state.sex ?? fallback.gender ?? '',
      location: state.location ?? state.scene?.place ?? fallback.location ?? '',
      time: state.time ?? state.scene?.time ?? fallback.time ?? '',
      funds: state.funds ?? state.fundsNum ?? fallback.funds ?? '',
      badges: state.badges ?? fallback.badges ?? '',
      squad: list(team).filter(record).map(b => ({
        name: b.name || b.nick || b.species || '', nick: b.nick || '', species: b.species || '',
        level: b.level ?? '', stage: b.stage ?? ''
      }))
    };
  }

  function normalize(obj) {
    if (obj?.schema !== SCHEMA) invalid();
    const chat = cleanChat(obj.chat);
    const tpl = obj.uiTemplate || {};
    if ((tpl.variableState != null && !record(tpl.variableState)) ||
        (tpl.changeLog != null && !Array.isArray(tpl.changeLog)) ||
        (obj.memories != null && !Array.isArray(obj.memories))) invalid();
    const uiTemplate = { id: TEMPLATE, variableState: clean(tpl.variableState || {}), changeLog: clean(tpl.changeLog || []) };
    const memories = clean(list(obj.memories));
    const imageFreeze = freezeTable(obj.imageFreeze, chat);
    const local = {};
    for (const [key, raw] of Object.entries(obj.local || {})) {
      if (portableKey(key, { colonScope: COLON, pipeScope: PIPE }) !== key) continue;
      const value = cleanLocalValue(raw, key);
      if (value !== undefined) local[key] = value;
    }
    const customArt = cleanArt(obj.customArt ?? readObject(local['p12_custom_art:' + PIPE] || local['p12_custom_art:' + COLON]));
    const info = clean(obj.meta || {});
    const summary = summaryOf(uiTemplate.variableState, { ...info, name: info.trainerName, ...clean(obj.summary || {}) });
    const meta = {
      ...info, messageCount: chat.length, assistantFloors: chat.filter(m => m.role === 'assistant').length,
      memoryCount: memories.length, imageFreezeCount: Object.keys(imageFreeze).length,
      trainerName: summary.name, location: summary.location, time: summary.time,
      funds: summary.funds, badges: summary.badges, squadCount: summary.squad.length
    };
    return { schema: SCHEMA, version: obj.version || '0.1.239', exportedAt: obj.exportedAt, meta, summary,
      chat, uiTemplate, memories, imageFreeze, local, customArt };
  }

  async function exportFullSave({ win = root } = {}) {
    const ctx = getHostCtx(win);
    const { st, char, branchId, hostScope, colonScope, pipeScope } = ctx;
    const tpl = templateOf(st.activeUiTemplates) || templateOf(char.uiTemplates) || {};
    const snapshot = normalize({
      schema: SCHEMA, version: '0.1.239', exportedAt: new Date().toISOString(),
      meta: { cardName: char.name || '', oldUuid: char.uuid || '', oldBranchId: branchId,
        oldHostScope: hostScope, oldColonScope: colonScope, oldPipeScope: pipeScope },
      chat: st.chatHistory, uiTemplate: tpl, memories: list(st.classicMemories),
      imageFreeze: readObject(win.localStorage?.getItem(FREEZE + hostScope)),
      local: localSnapshot(ctx), customArt: win.P12CustomArt?.exportScope()
    });
    let saved;
    try { saved = await win.RPHubStorage?.getScopedStoredValue?.('classic_memories', hostScope); } catch (_) {}
    if (Array.isArray(saved)) {
      snapshot.memories = clean(saved);
      snapshot.meta.memoryCount = saved.length;
    }
    return snapshot;
  }

  async function downloadFullSave(opts = {}) {
    const win = opts.win || root, data = await exportFullSave(opts);
    const d = new Date(data.exportedAt), pad = n => String(n).padStart(2, '0');
    const stamp = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + '-' + pad(d.getHours()) + pad(d.getMinutes());
    const name = String(data.meta.trainerName || data.meta.cardName).replace(/[\\/:*?"<>|\x00-\x1f]/g, '_');
    const link = win.document.createElement('a');
    const url = win.URL.createObjectURL(new win.Blob([JSON.stringify(data)], { type: 'application/json' }));
    try {
      link.download = '世界驯兽师-完整存档-' + name + '-' + stamp + '.json';
      link.href = url;
      win.document.body.appendChild(link);
      link.click();
    } finally {
      link.remove();
      win.setTimeout(() => win.URL.revokeObjectURL(url), 1000);
    }
    return data;
  }

  function fromJsonl(lines) {
    const [manifest, ...branches] = lines.map(line => JSON.parse(line));
    if (manifest?.type !== 'rp-hub-branch-chat') invalid();
    const id = manifest.activeBranchId || 'main';
    const tpl = templateOf(manifest.uiVariables?.templates) || manifest.uiVariables || {};
    const chat = branches.find(b => b?.branchId === id)?.messages;
    const memories = manifest.memory?.branches?.[id]?.classicMemories || [];
    return { schema: SCHEMA, sourceFormat: 'rp-local-jsonl', chat, memories, exportedAt: manifest.exportedAt,
      meta: { oldBranchId: id, cardName: manifest.characterName || '', oldUuid: manifest.memory?.characterUuid || '' },
      uiTemplate: { variableState: tpl.currentVariableState, changeLog: tpl.changeLog } };
  }

  function parseSaveFile(rawText, fileName) {
    try {
      const raw = rawText.trim();
      let obj;
      try { obj = JSON.parse(raw); } catch (_) { obj = fromJsonl(raw.split(/\r?\n/).filter(s => s.trim())); }
      if (!Array.isArray(obj?.chat) && (/^world-tamer-.*save.*v1$/i.test(obj?.schema) ||
          obj?.schema === 'world-tamer-v1' || (obj?.version === 1 && (obj?.summary || obj?.variableState)))) {
        return { ok: false, error: LEGACY };
      }
      const jsonl = obj?.sourceFormat === 'rp-local-jsonl';
      const data = normalize(obj);
      if (jsonl) data.sourceFormat = 'rp-local-jsonl';
      const { trainerName, location, time, funds, badges, messageCount, assistantFloors, memoryCount, imageFreezeCount } = data.meta;
      const customArtCount = Object.values(data.customArt).reduce((n, map) => n + Object.keys(map).length, 0);
      return { ok: true, format: jsonl ? data.sourceFormat : SCHEMA, data, preview: {
        trainerName, location, time, funds, badges, messageCount, assistantFloors, memoryCount,
        imageFreezeCount, customArtCount, squad: data.summary.squad, notes: jsonl ? [NOTE] : []
      } };
    } catch (_) { return { ok: false, error: INVALID }; }
  }

  function restoreLocal(ctx, data, undo) {
    const { win, hostScope, colonScope, pipeScope } = ctx;
    const ls = win.localStorage;
    if (!ls) return;
    const previous = scopedEntries(ctx);
    const freezeKey = FREEZE + hostScope;
    const before = ls.getItem(freezeKey);
    undo.push(() => {
      for (const key of scopedEntries(ctx).keys()) ls.removeItem(key);
      if (before == null) ls.removeItem(freezeKey);
      else ls.setItem(freezeKey, before);
      for (const [key, value] of previous) ls.setItem(key, value);
    });
    for (const key of previous.keys()) ls.removeItem(key);
    for (const [key, value] of Object.entries(data.local)) {
      const target = key.replace(/__SCOPE_(COLON|PIPE)__/, (_, kind) => kind === 'PIPE' ? pipeScope : colonScope);
      if (portableKey(target, ctx) === key) ls.setItem(target, value);
    }
    if (Object.keys(data.imageFreeze).length) {
      const merged = freezeTable({ ...readObject(before), ...data.imageFreeze });
      ls.setItem(freezeKey, JSON.stringify(merged));
    }
    if (win.P12CustomArt?.importScope) {
      requireWrite(win.P12CustomArt.importScope(data.customArt, pipeScope));
    } else {
      ls.setItem('p12_custom_art:' + pipeScope, JSON.stringify({ v: 1, ...data.customArt, updatedAt: Date.now() }));
    }
  }

  // No version request. Abort creation on browsers without indexedDB.databases().
  async function copyVault(ctx, oldScope) {
    const { win, hostScope, char } = ctx;
    if (typeof oldScope !== 'string' || !oldScope || oldScope === hostScope) return 0;
    try {
      const idb = win.indexedDB;
      if (!idb || (idb.databases && !(await idb.databases()).some(db => db.name === VAULT))) return 0;
      const source = oldScope + '::', target = hostScope + '::';
      return await new Promise(resolve => {
        const request = idb.open(VAULT);
        let db, done = false;
        function finish(count) {
          done = true;
          db?.close();
          resolve(count);
        }
        request.onblocked = request.onerror = () => finish(0);
        request.onupgradeneeded = () => { request.transaction.abort(); finish(0); };
        request.onsuccess = () => {
          db = request.result;
          let tx;
          try {
            if (done || !db.objectStoreNames.contains('images')) return finish(0);
            tx = db.transaction('images', 'readwrite');
            const store = tx.objectStore('images');
            const range = win.IDBKeyRange?.bound(source, source + '\uffff');
            const cursor = store.openCursor(range);
            let count = 0;
            tx.oncomplete = () => finish(count);
            tx.onabort = tx.onerror = () => finish(0);
            cursor.onsuccess = () => {
              try {
                const c = cursor.result;
                if (!c) return;
                const row = c.value;
                if (typeof row?.k === 'string' && row.k.startsWith(source) &&
                    !(target.startsWith(source) && row.k.startsWith(target))) {
                  store.put({ ...row, k: target + row.k.slice(source.length), owner: char.uuid });
                  ++count;
                }
                c.continue();
              } catch (_) { tx.abort(); }
            };
          } catch (_) { tx?.abort(); finish(0); }
        };
      });
    } catch (_) { return 0; }
  }

  function replaceArray(st, key, values, undo) {
    const original = st[key];
    if (!Array.isArray(original)) {
      undo.push(() => { st[key] = original; });
      st[key] = values.slice();
      return;
    }
    const previous = original.slice();
    function replace(rows) {
      original.splice(0);
      for (let i = 0; i < rows.length; i += 4096) original.push(...rows.slice(i, i + 4096));
    }
    undo.push(() => replace(previous));
    replace(values);
  }

  function setField(obj, key, value, undo) {
    const before = obj[key];
    undo.push(() => { obj[key] = before; });
    obj[key] = value;
  }

  function restoreRuntime(ctx, data, undo) {
    const { st, char, win } = ctx;
    const active = templateOf(st.activeUiTemplates);
    if (!char.uiTemplates?.length && active) setField(char, 'uiTemplates', [{ ...active }], undo);
    const cardTpl = templateOf(char.uiTemplates);
    for (const tpl of new Set([cardTpl, active].filter(Boolean))) {
      setField(tpl, 'variableState', clone(data.uiTemplate.variableState), undo);
      setField(tpl, 'changeLog', clone(data.uiTemplate.changeLog), undo);
    }
    const entry = list(st.characters).find(c => c === char || (char.uuid && c?.uuid === char.uuid));
    if (entry && entry !== char) setField(entry, 'uiTemplates', char.uiTemplates, undo);
    const messages = data.chat.slice();
    const last = messages[messages.length - 1];
    const render = win.RPHubUiTemplateUtils?.renderUiTemplateHtml;
    if (last.role === 'assistant' && typeof render === 'function' && (active || cardTpl)) {
      const blocks = { top: [], bottom: [], updatedAt: Date.now() };
      for (const tpl of (active ? st.activeUiTemplates : char.uiTemplates)) {
        if (!tpl || tpl.enabled === false) continue;
        try {
          const html = render({ ...tpl, variableState: clone(tpl.variableState || {}) });
          if (html) blocks[tpl.placement === 'top' ? 'top' : 'bottom'].push(html);
        } catch (_) { /* The host can rebuild lazy blocks from the restored template. */ }
      }
      if (blocks.top.length || blocks.bottom.length) messages[messages.length - 1] = { ...last, uiTemplateBlocks: blocks };
    }
    replaceArray(st, 'chatHistory', messages, undo);
    replaceArray(st, 'classicMemories', data.memories, undo);
  }

  async function persist(ctx, data, previous, undo) {
    const { st, win, hostScope, char } = ctx, storage = win.RPHubStorage;
    if (!storage) {
      if (typeof st.saveData !== 'function') throw new Error(HOST_UNAVAILABLE);
      requireWrite(await st.saveData());
      return;
    }
    const writeChat = rows => storage.setScopedStoredValue('chat', hostScope, rows);
    const writeMemory = rows => typeof storage.replaceMemoryScopeList === 'function'
      ? storage.replaceMemoryScopeList(hostScope, rows)
      : storage.setScopedStoredValue('classic_memories', hostScope, rows);
    const writeLibrary = rows => typeof storage.saveCharacterLibrary === 'function'
      ? storage.saveCharacterLibrary(rows) : storage.setStoredValue('characters', rows);
    requireWrite(await writeChat(data.chat));
    undo.push(() => writeChat(previous.chat));
    requireWrite(await writeMemory(data.memories));
    undo.push(() => writeMemory(previous.memories));
    requireWrite(await writeLibrary(st.characters));
    undo.push(() => writeLibrary(previous.library));
    const stored = await storage.getScopedStoredValue('chat', hostScope);
    if (!Array.isArray(stored) || stored.length !== data.chat.length) throw new Error(IMPORT_FAILED);
    if (typeof storage.setWritesPaused === 'function') storage.setWritesPaused(true);
    else storage.pauseWrites?.();
  }

  const importing = new WeakSet();
  async function importFullSave(parsedOrRaw, { win = root, reload = true } = {}) {
    const parsed = typeof parsedOrRaw === 'string' ? parseSaveFile(parsedOrRaw) : parsedOrRaw;
    if (parsed?.ok === false) return { ok: false, error: parsed.error === LEGACY ? LEGACY : INVALID };
    if (importing.has(win)) return { ok: false, error: IMPORT_FAILED };
    importing.add(win);
    const undo = [];
    try {
      const data = normalize(parsed?.ok === true ? parsed.data : parsed);
      const ctx = getHostCtx(win);
      const { st, char, hostScope } = ctx;
      const storage = win.RPHubStorage;
      if (storage && !char.uuid) throw new Error(HOST_UNAVAILABLE);
      const previous = {};
      if (storage) {
        previous.chat = clone(list(st.chatHistory));
        // Never replace the host's entire character library with a single card.
        if (!list(st.characters).length) {
          const library = await storage.getStoredValue?.('characters');
          if (!list(library).length) throw new Error(HOST_UNAVAILABLE);
          setField(st, 'characters', library, undo);
        }
        if (!st.characters.some(c => c?.uuid === char.uuid)) throw new Error(HOST_UNAVAILABLE);
        previous.library = st.characters.map(c =>
          c?.uuid === char.uuid ? { ...c, uiTemplates: clone(c.uiTemplates || []) } : c);
        previous.memories = list(await storage.getScopedStoredValue('classic_memories', hostScope) ?? st.classicMemories);
        if (getHostCtx(win).hostScope !== hostScope) throw new Error(IMPORT_FAILED);
      }
      prepareImageReplay(ctx, data);
      const vaultMigrated = await copyVault(ctx, data.meta.oldHostScope);
      if (getHostCtx(win).hostScope !== hostScope) throw new Error(IMPORT_FAILED);
      restoreRuntime(ctx, data, undo);
      restoreLocal(ctx, data, undo);
      await persist(ctx, data, previous, undo);
      undo.length = 0;
      if (reload !== false) win.location.reload();
      return { ok: true, vaultMigrated };
    } catch (error) {
      for (const revert of undo.reverse()) {
        try { await revert(); } catch (_) { /* Continue restoring the other stores. */ }
      }
      return { ok: false, error: [INVALID, HOST_UNAVAILABLE].includes(error?.message) ? error.message : IMPORT_FAILED };
    } finally {
      importing.delete(win);
    }
  }

  const api = { getHostCtx, stripUrlToken, exportFullSave, downloadFullSave, parseSaveFile, importFullSave,
    isImporting: () => importing.has(root) };
  root.P12SaveManager = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window === 'undefined' ? globalThis : window);

;
// hook/dynamic-lore.js — 卡内动态世界书反写（零额外标签 + 删楼/重Roll/多分支自动回滚）
//                        + 防剧透白名单定向 1 级递归（Vue.toRaw() 零污染）
(function (root) {
  'use strict';
  var REV = 260;
  var GEN_PFX = '[动态::';
  var LS_LOG_PFX = 'p12dl:log:';
  var LS_SNAP_PFX = 'p12dl:snap:';
  var LS_ORPHAN = 'p12dl:rec_orphan';
  var MAX_REC_ENTRIES = 4;
  var MAX_REC_CHARS = 4500;
  var MAX_LOG_TURNS = 30;

  // ---------- 基础工具 ----------
  var toRaw = function (x) {
    try { return (root.Vue && typeof root.Vue.toRaw === 'function') ? root.Vue.toRaw(x) : x; } catch (e) { return x; }
  };
  var clone = function (x) {
    if (x == null) return x;
    try { return JSON.parse(JSON.stringify(x)); } catch (e) { return x; }
  };
  var hash32 = function (s) {
    s = String(s || '');
    var h = 2166136261 >>> 0;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    return h.toString(36);
  };
  var lsGet = function (k, d) {
    try {
      if (typeof localStorage === 'undefined') return d;
      var v = localStorage.getItem(k);
      return v == null ? d : JSON.parse(v);
    } catch (e) { return d; }
  };
  var lsSet = function (k, v) {
    try {
      if (typeof localStorage === 'undefined') return;
      if (v == null) localStorage.removeItem(k);
      else localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  };
  var cleanBody = function (raw) {
    var s = String(raw == null ? '' : raw);
    // 优先使用已加载的正文切片器剥除思考段和变量块
    if (root.P12Status && typeof root.P12Status.body === 'function') {
      try { s = root.P12Status.body(s); } catch (e) {}
    } else {
      var ci = Math.max(s.lastIndexOf('</cot>'), s.lastIndexOf('</think>'));
      if (ci >= 0) s = s.slice(s.indexOf('>', ci) + 1);
      var ui = s.indexOf('<ui_template_updates');
      if (ui >= 0) s = s.slice(0, ui);
    }
    // 去掉代码围栏内示例，防止把教学例子当真实正文
    s = s.replace(/```[\s\S]*?```/g, '');
    return s;
  };
  var msgTextOf = function (m) {
    if (!m) return '';
    var c = m.content;
    if (typeof c === 'string') return c;
    if (Array.isArray(c)) return c.map(function (p) { return typeof p === 'string' ? p : String(p && (p.text || p.content) || ''); }).join('\n');
    return String(c || '');
  };
  var normName = function (s) {
    return String(s || '').replace(/^[\s《「【"']+|[\s》」】"']+$/g, '').replace(/\s+/g, ' ').trim();
  };

  // ---------- 1) 从单楼正文提取可反写的原创设定（零额外标签！） ----------
  function parseDexBlocks(body) {
    var out = [];
    var re = /<图鉴>([\s\S]*?)<\/图鉴>/g;
    var m;
    while ((m = re.exec(body)) !== null) {
      var raw = String(m[1] || '').trim();
      if (!raw || raw.length < 6) continue;
      // 形态 A：单行竖线 名称｜属性｜阶段｜一句话生态特征｜发现地：…
      // 形态 B：多行或含 【名称】/【属性】
      var firstLine = raw.split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean)[0] || '';
      var segs = firstLine.split(/[｜|]/).map(function (x) { return x.trim(); }).filter(Boolean);
      var name = '';
      var attr = '';
      var stage = '';
      if (segs.length >= 3) {
        name = normName(segs[0].replace(/^(?:名称|物种)[：:]\s*/, ''));
        attr = segs[1].replace(/^属性[：:]\s*/, '');
        stage = segs[2].replace(/^阶段[：:]\s*/, '');
      } else {
        var nm = raw.match(/(?:^|\n)\s*(?:名称|物种)[：:]\s*([^\n｜|]+)/);
        if (nm) name = normName(nm[1]);
        var am = raw.match(/属性[：:]\s*([^\n｜|]+)/);
        if (am) attr = am[1].trim();
        var sm = raw.match(/阶段[：:]\s*([^\n｜|]+)/);
        if (sm) stage = sm[1].trim();
      }
      if (!name || name.length > 20 || /^(?:名称|物种|待定|未知|\.{2,}|…+)$/.test(name)) continue;
      out.push({ name: name, attr: attr, stage: stage, raw: raw });
    }
    return out;
  }

  function parseRosterEntries(body) {
    var map = Object.create(null);
    var re = /<roster>([\s\S]*?)<\/roster>/gi;
    var m;
    while ((m = re.exec(body)) !== null) {
      var lines = String(m[1] || '').split(/\r?\n/);
      for (var i = 0; i < lines.length; i++) {
        var ln = lines[i].trim().replace(/^[-·•*]\s*/, '');
        if (!ln || ln.length < 4) continue;
        // 格式如：林掌柜｜42岁·男｜茶铺老板｜... 或 林掌柜（42岁，男）：...
        var hm = ln.match(/^([^｜|：:（(]{2,12})(?:\s*[｜|：:（(])([\s\S]+)$/);
        if (!hm) continue;
        var name = normName(hm[1]);
        if (!name || /^(?:人物|登记|姓名|备注|无)$/.test(name)) continue;
        map[name] = ln;
      }
    }
    return map;
  }

  // A pipe can also introduce a metric in a legacy name｜友情 row.
  function affectionRows(text) {
    var rows = [];
    text.split(/\r?\n/).forEach(function (line) {
      var row = '';
      line.split(/[｜|]/).forEach(function (part) {
        var cell = part.trim();
        if (!cell) return;
        if (/^(?:友情|欲望|仇恨|信赖|挚友|满溢|好感)(?=[\s：:（(\d]|$)/.test(cell) ||
            (row && !/[\s：:（(｜]/.test(row))) {
          if (row) row += '｜' + cell;
        } else {
          if (row) rows.push(row);
          row = cell;
        }
      });
      if (row) rows.push(row);
    });
    return rows;
  }

  function parseAffectionNames(body) {
    var names = new Set();
    var sm = body.match(/<status>([\s\S]*?)<\/status>/i);
    if (!sm) return names;
    var stText = sm[1];
    var fm = stText.match(/【好感】([\s\S]*?)(?=【|$)/);
    if (!fm) return names;
    var lines = affectionRows(fm[1]);
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i].trim().replace(/^[-·•*]\s*/, '');
      if (!ln) continue;
      var nm = ln.match(/^([^：:｜|（(\s]{1,12})(?=[：:｜|（(\s]|$)/);
      if (nm) {
        var who = normName(nm[1]);
        if (who && !/^(友情|欲望|仇恨|信赖|挚友|满溢|好感)$/.test(who) && !/^(?:塞蕾丝|塞蕾丝·维尔|红花玲|Celeste)$/i.test(who) && !/^Hong Hualing(?:[：:｜|（(\s]|$)/i.test(ln) && who !== '无' && who !== '暂无') names.add(who);
      }
    }
    return names;
  }

  // 构建原卡官方索引（只读，不含 [动态:: 条目），避免覆盖或重复反写官方物种/人物
  function buildOfficialIndex(wi) {
    var species = new Set();
    var people = new Set();
    var cat = root.P12_BATTLE_CATALOG && root.P12_BATTLE_CATALOG.species;
    if (cat && typeof cat === 'object') {
      Object.keys(cat).forEach(function (k) { species.add(normName(k)); });
    }
    for (var i = 0; i < wi.length; i++) {
      var e = wi[i];
      if (!e) continue;
      var cmt = String(e.comment || '').trim();
      if (cmt.indexOf(GEN_PFX) === 0) continue;
      var ord = Number(e.order || e.insertion_order || 0);
      var cleanCmt = cmt.replace(/^简[·.]/, '').trim();
      if ((ord >= 5050000 && ord < 5500000) || /【图鉴】/.test(String(e.content || ''))) {
        if (cleanCmt) species.add(normName(cleanCmt));
      } else if (ord >= 4000000 && ord < 4700000) {
        if (cleanCmt) people.add(normName(cleanCmt));
      }
    }
    return { species: species, people: people };
  }

  // 严格档重要原创异兽提取：用户登记表自定义 / 状态栏【出战队伍】【随行其他】 / <结契> / <进化>
  function collectImportantSpecies(chatHistory) {
    var important = new Set();
    for (var i = 0; i < chatHistory.length; i++) {
      var m = chatHistory[i];
      if (!m) continue;
      var raw = msgTextOf(m);
      if (!raw) continue;
      if (m.role === 'user') {
        var uRe = /\[异兽物种\]\s*([^\r\n\[\]]{2,20})/g;
        var um;
        while ((um = uRe.exec(raw)) !== null) {
          var un = normName(um[1]);
          if (un && !/^(?:无|待定|随机|自动)$/.test(un)) important.add(un);
        }
        continue;
      }
      if (m.role !== 'assistant') continue;
      var body = cleanBody(raw);
      if (!body) continue;

      // 1) <status> 的【出战队伍】与【随行其他】
      var sm = body.match(/<status>([\s\S]*?)<\/status>/i);
      if (sm) {
        var secRe = /【(?:出战队伍|随行其他)】([\s\S]*?)(?=【|$)/g;
        var sec;
        while ((sec = secRe.exec(sm[1])) !== null) {
          var lines = sec[1].split(/\r?\n/);
          for (var j = 0; j < lines.length; j++) {
            var ln = lines[j].trim();
            if (!ln) continue;
            // 形态 A：· 小椒（火尾狐｜成长期｜火）...
            var pm = ln.match(/[（(]([^｜|）)（(]{2,20})[｜|]/);
            if (pm) {
              var pn = normName(pm[1]);
              if (pn) important.add(pn);
            }
            // 形态 B：- 小椒｜火尾狐｜成长期｜火...
            var bm = ln.match(/^[-·•*]\s*[^｜|\n]+[｜|]\s*([^｜|\n（(]{2,20})\s*[｜|]/);
            if (bm) {
              var bn = normName(bm[1]);
              if (bn && !/^(?:幼年期|成长期|成熟期|完全体|究极体|超究极体)/.test(bn)) important.add(bn);
            }
          }
        }
      }

      // 2) <结契> 块中的 "物种"
      var bRe = /<结契>([\s\S]*?)<\/结契>/g;
      var bM;
      while ((bM = bRe.exec(body)) !== null) {
        var spm = bM[1].match(/"物种"\s*:\s*"([^"]{2,20})"/);
        if (spm) important.add(normName(spm[1]));
      }

      // 3) <进化> 块中的 "到"（去掉 ·阶段 后缀）
      var eRe = /<进化>([\s\S]*?)<\/进化>/g;
      var eM;
      while ((eM = eRe.exec(body)) !== null) {
        var tom = eM[1].match(/"到"\s*:\s*"([^"]{2,30})"/);
        if (tom) {
          var evoSp = normName(tom[1].split(/[·•｜|]/)[0]);
          if (evoSp) important.add(evoSp);
        }
      }
    }
    return important;
  }

  function extractDynamicCandidates(chatHistory, wi) {
    var official = buildOfficialIndex(wi);
    var importantSpecies = collectImportantSpecies(chatHistory);

    // 预扫全部历史 <图鉴> 候选名，并统计每个原创物种在多少个不同楼层（user + assistant）被提及
    // 严格档铁律：不设上限乱删老伙伴，而是源头严卡准入——
    // 仅当「自创/入队/随行/结契/进化」或「跨楼层真实互动登场 ≥ 2 轮」才永久写入动态世界书，路过一眼的背景板绝不入书！
    var allBodies = [];
    var dexNames = new Set();
    for (var p = 0; p < chatHistory.length; p++) {
      var pm = chatHistory[p];
      var txt = pm ? (pm.role === 'assistant' ? cleanBody(msgTextOf(pm)) : msgTextOf(pm)) : '';
      allBodies.push(txt);
      if (pm && pm.role === 'assistant' && txt) {
        var dxs = parseDexBlocks(txt);
        for (var q = 0; q < dxs.length; q++) {
          if (!official.species.has(dxs[q].name)) dexNames.add(dxs[q].name);
        }
      }
    }
    var floorCount = Object.create(null);
    dexNames.forEach(function (nm) {
      var cnt = 0;
      for (var k = 0; k < allBodies.length; k++) {
        if (allBodies[k] && allBodies[k].indexOf(nm) >= 0) cnt++;
      }
      floorCount[nm] = cnt;
    });

    var rosterByName = Object.create(null);
    var perTurn = []; // [{ msgId, idx, sig, items: [{kind, name, comment, keys, content, order}] }]

    for (var i = 0; i < chatHistory.length; i++) {
      var m = chatHistory[i];
      if (!m || m.role !== 'assistant') continue;
      var body = allBodies[i];
      if (!body) continue;

      // 累积历史 <roster> 档案，这样玩家哪怕晚两轮才把某路人升格进【好感】，也能取回他最初的档案！
      var rMap = parseRosterEntries(body);
      Object.keys(rMap).forEach(function (k) { rosterByName[k] = rMap[k]; });

      var items = [];
      // 1) 原创异兽 <图鉴>（严格档准入：自创/入队/结契/进化 或 跨楼层互动 ≥ 2 轮才永久反写）
      var dexList = parseDexBlocks(body);
      for (var d = 0; d < dexList.length; d++) {
        var dx = dexList[d];
        if (official.species.has(dx.name)) continue; // 官方已有物种绝不重复反写
        if (!importantSpecies.has(dx.name) && (floorCount[dx.name] || 0) < 2) continue; // 路过一眼背景板不入动态书
        items.push({
          kind: '原创异兽',
          name: dx.name,
          comment: GEN_PFX + '原创异兽] ' + dx.name,
          order: 5900100,
          keys: [dx.name],
          content: '<' + dx.name + '>\n【图鉴】' + dx.raw + '\n（本物种为本局首见原创铁案，后续外貌、属性、阶段与生态须严格沿用，禁吃书改设定。）\n</' + dx.name + '>'
        });
      }

      // 2) 玩家升格进【好感】的非官方现造熟人
      var affSet = parseAffectionNames(body);
      affSet.forEach(function (who) {
        if (official.people.has(who)) return;
        var profile = rosterByName[who];
        if (!profile) return; // 必须有 <roster> 实据，不凭空捏造
        items.push({
          kind: '升格熟人',
          name: who,
          comment: GEN_PFX + '升格熟人] ' + who,
          order: 4900100,
          keys: [who],
          content: '<' + who + '>\n【本局升格熟人档案】\n' + profile + '\n（由{{user}}在本局结交升格，后续重逢须延续其身份、外貌、性格与既定渊源。）\n</' + who + '>'
        });
      });

      if (items.length) {
        var msgId = String(m.id || ('idx:' + i));
        var sig = hash32(JSON.stringify(items.map(function (it) { return [it.comment, it.content]; })));
        perTurn.push({ msgId: msgId, idx: i, sig: sig, items: items });
      }
    }
    return perTurn;
  }

  function localDynamic(e) {
    return e && e.scope !== 'global' && String(e.comment || '').indexOf(GEN_PFX) === 0;
  }

  function snapshotDynamicMap(wi) {
    var map = Object.create(null);
    for (var i = 0; i < wi.length; i++) {
      var e = wi[i];
      var cmt = String(e && e.comment || '');
      if (localDynamic(e)) map[cmt] = clone(toRaw(e));
    }
    return map;
  }

  function persistWorldInfo(vm, nextWi) {
    vm.worldInfo = nextWi;
    var current = vm.currentCharacter;
    if (!current || typeof current !== 'object') return;
    var charOnly = nextWi.filter(function (e) { return e && e.scope !== 'global'; });
    current.worldInfo = charOnly;
    if (!Array.isArray(vm.characters)) return;
    var match = current.uuid && vm.characters.find(function (c) { return c && c.uuid === current.uuid; });
    if (!match) match = vm.characters.find(function (c) {
      return c === current || (c && current.id != null && c.id === current.id && (!current.uuid || !c.uuid));
    });
    if (match && match !== current) match.worldInfo = charOnly.slice();
  }

  // ---------- 2) 防剧透白名单定向 1 级递归（Vue.toRaw() 零污染） ----------
  function hasMark(entry, textMark, boolProp) {
    if (!entry) return false;
    if (boolProp && entry[boolProp] === true) return true;
    var s = String(entry.comment || '') + '\n' + String(entry.content || '');
    return s.indexOf(textMark) >= 0;
  }

  function isEntryOn(entry) {
    return !!(entry && entry.enabled !== false && entry.disabled !== true && entry.disable !== true);
  }

  function isSpeciesTarget(entry) {
    if (!isEntryOn(entry) || entry.scope === 'global' || entry.constant) return false;
    if (hasMark(entry, '[不可被递归]', 'excludeRecursion')) return false;
    var cmt = String(entry.comment || '').trim();
    var ord = Number(entry.order || entry.insertion_order || 0);
    // 严格物理白名单：仅允许 505~549 段物种图鉴 或 [动态::原创异兽]！
    // 绝不可能拉起 37xxxxx 支线、13xxxxx 暗线、35/36 池子、30~34 地点、1004 索引！
    if (cmt.indexOf(GEN_PFX + '原创异兽]') === 0) return true;
    if (ord >= 5050000 && ord < 5500000 && /【图鉴】/.test(String(entry.content || ''))) return true;
    return false;
  }

  function hasEvolutionSignal(userText, statusText) {
    var u = String(userText || '');
    var s = String(statusText || '');
    if (/(?:进化成|进化为|蜕变为|破境|成长\s*[：:]?\s*(?:达到?\s*)?100|(?:准备|开始|即将|触发|突破|完成|迎来|进行|帮[^\n。！？!?]{0,6}|让[^\n。！？!?]{0,6}|燃起|闪起|绽放)[^\n。！？!?]{0,6}(?:进化|蜕变))/.test(u)) {
      return true;
    }
    if (/成长\s*[：:]?\s*(?:达到?\s*)?(?:100|满)/.test(s)) {
      return true;
    }
    return false;
  }

  function isAllowedSeed(entry, evoCtx) {
    if (!isEntryOn(entry) || entry.constant) return false;
    if (hasMark(entry, '[不向外递归]', 'preventRecursion')) return false;
    var cmt = String(entry.comment || '').trim();
    var ord = Number(entry.order || entry.insertion_order || 0);
    // 1) 在场人物详档（排除 41x/452/465 简档）或 [动态::升格熟人] → 自动 1 级拉起王牌搭档物种图鉴
    if (cmt.indexOf(GEN_PFX + '升格熟人]') === 0) return true;
    if ((ord >= 4000000 && ord < 4100000) || (ord >= 4500000 && ord < 4520000) ||
        (ord >= 4530000 && ord < 4600000) || (ord >= 4600000 && ord < 4650000)) {
      if (!/^简[·.]/.test(cmt)) return true;
    }
    // 2) 基础物种详档仅在「最新玩家输入明确表达进化意图」或「最新 <status> 出现成长100」时允许 1 级拉出下阶进化形态
    //    绝不因助手长正文闲聊提到“进化”而抢占递归名额！
    var evoOk = false;
    if (typeof evoCtx === 'boolean') evoOk = evoCtx;
    else if (typeof evoCtx === 'string') evoOk = hasEvolutionSignal(evoCtx, '');
    else if (evoCtx && typeof evoCtx === 'object') evoOk = hasEvolutionSignal(evoCtx.userText, evoCtx.statusText);
    if (ord >= 5050000 && ord < 5500000 && evoOk) {
      return true;
    }
    return false;
  }

  function findFirstKeyMatch(cand, text) {
    var keys = Array.isArray(cand.keys) ? cand.keys : (Array.isArray(cand.key) ? cand.key : []);
    var cmt = String(cand.comment || '').trim();
    if (!keys.length && cmt) keys = [cmt.replace(/^\[动态::[^\]]+\]\s*/, '')];
    for (var i = 0; i < keys.length; i++) {
      var k = String(keys[i] || '').trim();
      if (!k || k.length < 2) continue;
      if (cand.useRegex || cand.use_regex || (k[0] === '/' && k.lastIndexOf('/') > 0)) {
        // 物种条目几乎都是裸名；为保性能，只跳过复杂正则仅匹配明确裸名或简短正则
        var rm = k.match(/^\/([\s\S]+)\/([gimsuy]*)$/);
        if (rm) {
          try {
            var re = new RegExp(rm[1], (rm[2] || '').replace(/g/g, ''));
            if (re.test(text)) return k;
          } catch (e) {}
          continue;
        }
      }
      if (text.indexOf(k) >= 0) return k;
    }
    return '';
  }

  function resolveLayer0Seeds(vm, wi) {
    // 优先调用 RP-Hub 官方 RPHubContextUtils.resolveWorldInfoEntries，保证与宿主规则 100% 一致
    var utils = root.RPHubContextUtils;
    if (utils && typeof utils.resolveWorldInfoEntries === 'function') {
      try {
        var rawHist = Array.isArray(vm.chatHistory) ? vm.chatHistory : [];
        var msgs = typeof utils.getPostprocessedChatMessages === 'function'
          ? utils.getPostprocessedChatMessages(rawHist, { includeSystem: false })
          : rawHist;
        // 构造浅副本并关闭概率二次掷骰，防止影响宿主状态
        var copyToOrig = new Map();
        var copies = [];
        for (var i = 0; i < wi.length; i++) {
          var orig = wi[i];
          if (!isEntryOn(orig)) continue;
          var cp = Object.assign({}, toRaw(orig), { useProbability: false });
          copyToOrig.set(cp, orig);
          copies.push(cp);
        }
        var res = utils.resolveWorldInfoEntries(copies, msgs, vm.worldInfoSettings || {});
        var out = [];
        var list = (res && Array.isArray(res.entries)) ? res.entries : [];
        for (var j = 0; j < list.length; j++) {
          var origEntry = copyToOrig.get(list[j]);
          if (origEntry) out.push(origEntry);
        }
        return out;
      } catch (e) {}
    }
    // 兜底轻量扫描（单元测试或无 RPHubContextUtils 宿主）
    var hist = Array.isArray(vm.chatHistory) ? vm.chatHistory : [];
    var recent = hist.slice(-4).map(function (m) { return cleanBody(msgTextOf(m)); }).join('\n');
    var matched = [];
    for (var k = 0; k < wi.length; k++) {
      var e = wi[k];
      if (!isEntryOn(e)) continue;
      if (e.constant || findFirstKeyMatch(e, recent)) matched.push(e);
    }
    return matched;
  }

  // ---------- 3) 实例控制器（单实例托管、生命周期安全） ----------
  var state = {
    mounted: false,
    vm: null,
    opts: null,
    activeRec: [],      // [{ raw, field, prev, name, label }]
    recPhase: 'idle',   // 'idle' | 'armed' | 'dispatched'
    lastRecSummary: [],
    lastScope: '',
    lastHistIds: [],
    stops: []
  };

  function cleanupOrphanTicket(vm) {
    if (!vm || vm.isGenerating) return;
    var ticket = lsGet(LS_ORPHAN, null);
    if (!Array.isArray(ticket) || !ticket.length) return;
    var wi = Array.isArray(vm.worldInfo) ? vm.worldInfo : [];
    for (var i = 0; i < ticket.length; i++) {
      var t = ticket[i];
      if (!t || t.f !== 'constant' || t.v !== false) continue;
      var matches = wi.filter(function (e) {
        return e && e.scope !== 'global' && String(e.comment || '') === t.n &&
          (t.o == null || Number(e.order || e.insertion_order || 0) === t.o);
      });
      // Legacy tickets have no order. Never guess between same-name entries.
      var found = matches.length === 1 && matches[0];
      if (found) {
        var r = toRaw(found);
        if (r && r[t.f] !== t.v) r[t.f] = t.v;
      }
    }
    lsSet(LS_ORPHAN, null);
  }

  function disarmRecursion() {
    var had = state.activeRec.length > 0;
    for (var i = state.activeRec.length - 1; i >= 0; i--) {
      var a = state.activeRec[i];
      try { a.raw[a.field] = a.prev; } catch (e) {}
    }
    state.activeRec = [];
    if (had) lsSet(LS_ORPHAN, null);
  }

  function armRecursion(vm) {
    disarmRecursion();
    state.lastRecSummary = [];
    if (!vm || !state.opts) return [];
    if (typeof state.opts.onCard === 'function' && !state.opts.onCard()) return [];
    // 若平台未来自带原生递归并已开启，自动让路
    if (vm.worldInfoSettings && vm.worldInfoSettings.recursiveScan === true) return [];
    var wi = Array.isArray(vm.worldInfo) ? vm.worldInfo : [];
    if (!wi.length) return [];

    var seeds = resolveLayer0Seeds(vm, wi);
    var triggeredSet = new Set(seeds);
    var hist = Array.isArray(vm.chatHistory) ? vm.chatHistory : [];
    var lastUserText = '';
    var lastStatusText = '';
    var foundStatus = false;
    for (var hi = hist.length - 1; hi >= 0; hi--) {
      var hm = hist[hi];
      if (!hm) continue;
      if (!lastUserText && hm.role === 'user') lastUserText = cleanBody(msgTextOf(hm));
      if (!foundStatus && hm.role === 'assistant') {
        var hb = cleanBody(msgTextOf(hm));
        var sMatches = Array.from(hb.matchAll(/<status>([\s\S]*?)<\/status>/gi));
        if (sMatches.length) {
          foundStatus = true;
          lastStatusText = sMatches[sMatches.length - 1][1];
        }
      }
      if (lastUserText && foundStatus) break;
    }
    var evoOk = hasEvolutionSignal(lastUserText, lastStatusText);

    var allowedSeeds = seeds.filter(function (e) { return isAllowedSeed(e, evoOk); });
    if (!allowedSeeds.length) return [];

    // 收集目标候选（严格仅限物种图鉴白名单）
    var targetPool = wi.filter(function (cand) {
      return !triggeredSet.has(cand) && isSpeciesTarget(cand);
    });
    if (!targetPool.length) return [];

    var hits = [];
    var pickedSet = new Set();
    var rivals = root.P12RivalEvo;
    if (!rivals && typeof module === 'object' && module.exports && typeof require === 'function') {
      rivals = require('./rival-evo.js');
    }
    var lockedSpecies = rivals && rivals.getLockedFutureSpecies ? rivals.getLockedFutureSpecies(hist) : null;
    for (var s = 0; s < allowedSeeds.length; s++) {
      var seed = allowedSeeds[s];
      var seedName = String(seed.comment || '').replace(/^\[动态::[^\]]+\]\s*/, '').trim();
      if (lockedSpecies && lockedSpecies.has(seedName)) continue;
      var seedText = String(seed.content || '');
      if (!seedText) continue;
      var rival = rivals && rivals.getRivalAllowedSpecies && rivals.getRivalAllowedSpecies(seedName, hist);
      for (var c = 0; c < targetPool.length; c++) {
        var cand = targetPool[c];
        if (pickedSet.has(cand)) continue;
        var hitKey = findFirstKeyMatch(cand, seedText);
        if (!hitKey) continue;
        var candName = String(cand.comment || '').replace(/^\[动态::[^\]]+\]\s*/, '').trim();
        if (rival && (rival.future.has(candName) || rival.future.has(hitKey))) continue;
        if (lockedSpecies && (lockedSpecies.has(candName) || lockedSpecies.has(hitKey))) continue;
        pickedSet.add(cand);
        hits.push({
          entry: cand,
          key: hitKey,
          from: seedName,
          order: Number(cand.order || cand.insertion_order || 0),
          len: String(cand.content || '').length
        });
      }
    }

    if (!hits.length) return [];
    // 按 order 优先（珍稀/进化优先），严格遵守条数与字数硬上限，防止爆 Token
    hits.sort(function (a, b) { return b.order - a.order; });
    var chosen = [];
    var usedChars = 0;
    for (var h = 0; h < hits.length && chosen.length < MAX_REC_ENTRIES; h++) {
      var item = hits[h];
      if (usedChars + item.len > MAX_REC_CHARS) continue;
      chosen.push(item);
      usedChars += item.len;
    }

    var ticket = [];
    for (var k = 0; k < chosen.length; k++) {
      var ch = chosen[k];
      var raw = toRaw(ch.entry);
      if (!raw || raw.constant === true) continue;
      var cleanTargetName = String(raw.comment || '').replace(/^\[动态::[^\]]+\]\s*/, '').trim();
      var displayKey = (ch.key && ch.key[0] === '/' && ch.key.lastIndexOf('/') > 0)
        ? (cleanTargetName || ch.key)
        : ch.key;
      var label = '🔗 定向递归(1层) · 命中「' + displayKey + '」（由「' + ch.from + '」拉起）';
      state.activeRec.push({ raw: raw, field: 'constant', prev: !!raw.constant, name: String(raw.comment || ''), label: label });
      raw.constant = true; // 仅改裸对象，不触发 Vue 存盘！
      ticket.push({ n: String(raw.comment || ''), o: Number(raw.order || raw.insertion_order || 0), f: 'constant', v: false });
    }
    if (ticket.length) lsSet(LS_ORPHAN, ticket);
    state.lastRecSummary = state.activeRec.map(function (a) { return { name: a.name, label: a.label }; });
    return state.lastRecSummary;
  }

  function applyDynamicSync(vm, opts) {
    if (!vm || !state.opts) return { changed: false, count: 0 };
    if (vm.isGenerating && !(opts && opts.allowWhileGenerating === true)) return { changed: false, skipped: 'generating' };
    if (typeof state.opts.onCard === 'function' && !state.opts.onCard()) return { changed: false, skipped: 'offCard' };
    if (typeof state.opts.isImporting === 'function' && state.opts.isImporting()) return { changed: false, skipped: 'importing' };

    var wi = Array.isArray(vm.worldInfo) ? vm.worldInfo : [];
    var hist = Array.isArray(vm.chatHistory) ? vm.chatHistory : [];
    var curScope = (typeof state.opts.scope === 'function' ? String(state.opts.scope() || 'default') : 'default');

    // 分支切换隔离：切分支前保存旧分支的 [动态:: 快照，切换后加载新分支
    if (state.lastScope && state.lastScope !== curScope) {
      lsSet(LS_SNAP_PFX + state.lastScope, snapshotDynamicMap(wi));
      var savedNext = lsGet(LS_SNAP_PFX + curScope, null);
      if (savedNext && typeof savedNext === 'object') {
        var stripped = wi.filter(function (e) { return !localDynamic(e); });
        Object.keys(savedNext).forEach(function (k) { if (localDynamic(savedNext[k])) stripped.push(clone(savedNext[k])); });
        persistWorldInfo(vm, stripped);
        wi = stripped;
      }
      state.lastHistIds = [];
    }
    state.lastScope = curScope;

    var liveIds = new Set();
    var curIds = [];
    for (var i = 0; i < hist.length; i++) {
      var id = String((hist[i] && hist[i].id) || ('idx:' + i));
      liveIds.add(id);
      curIds.push(id);
    }

    var logKey = LS_LOG_PFX + curScope;
    var log = lsGet(logKey, []);
    if (!Array.isArray(log)) log = [];

    // 1) 算出当前聊天记录应有的全量动态候选（幂等真相源，天然支持删楼 + 重Roll + 编辑历史楼层！）
    var perTurn = extractDynamicCandidates(hist, wi);
    var desiredByComment = Object.create(null);
    var desiredOrder = [];
    for (var t = 0; t < perTurn.length; t++) {
      var turn = perTurn[t];
      for (var j = 0; j < turn.items.length; j++) {
        var it = turn.items[j];
        if (!desiredByComment[it.comment]) desiredOrder.push(it.comment);
        desiredByComment[it.comment] = it;
      }
    }

    // 2) 检查现有 [动态:: 条目与目标集合是否完全一致；不一致则做精确增量同步 + 记录快照账本
    var beforeMap = snapshotDynamicMap(wi);
    var same = Object.keys(beforeMap).length === desiredOrder.length;
    if (same) {
      for (var d = 0; d < desiredOrder.length; d++) {
        var cmtKey = desiredOrder[d];
        var prev = beforeMap[cmtKey];
        var want = desiredByComment[cmtKey];
        if (!prev || prev.content !== want.content || JSON.stringify(prev.keys || []) !== JSON.stringify(want.keys || [])) {
          same = false;
          break;
        }
      }
    }

    // 清理已消失楼层的账本记录
    var filteredLog = log.filter(function (rec) { return rec && liveIds.has(rec.msgId); });
    if (filteredLog.length !== log.length) lsSet(logKey, filteredLog);

    if (same) {
      state.lastHistIds = curIds;
      return { changed: false, count: desiredOrder.length };
    }

    // 只替换带 [动态:: 前缀的条目，原卡 3,842 条 100% 保持原引用不动！
    var nextWi = wi.filter(function (e) { return !localDynamic(e); });
    for (var n = 0; n < desiredOrder.length; n++) {
      var item = desiredByComment[desiredOrder[n]];
      nextWi.push({
        comment: item.comment,
        keys: item.keys.slice(0, 9),
        content: item.content,
        enabled: true,
        scope: 'character',
        constant: false,
        position: 'before_char',
        order: item.order,
        depth: 0,
        scanDepth: 2,
        probability: 100,
        useProbability: false,
        useRegex: false
      });
    }

    var afterMap = snapshotDynamicMap(nextWi);
    var changes = [];
    var allKeys = new Set(Object.keys(beforeMap).concat(Object.keys(afterMap)));
    allKeys.forEach(function (k) {
      var b = beforeMap[k] || null;
      var a = afterMap[k] || null;
      if (JSON.stringify(b) !== JSON.stringify(a)) changes.push({ comment: k, before: b, after: a });
    });

    if (changes.length) {
      persistWorldInfo(vm, nextWi);
      lsSet(LS_SNAP_PFX + curScope, afterMap);
      var lastTurn = perTurn.length ? perTurn[perTurn.length - 1] : null;
      if (lastTurn) {
        filteredLog.push({ msgId: lastTurn.msgId, idx: lastTurn.idx, sig: lastTurn.sig, changes: changes, at: Date.now() });
        if (filteredLog.length > MAX_LOG_TURNS) filteredLog = filteredLog.slice(-MAX_LOG_TURNS);
        lsSet(logKey, filteredLog);
      }
    }
    state.lastHistIds = curIds;
    return { changed: changes.length > 0, count: desiredOrder.length, changes: changes.length };
  }

  function unmount() {
    disarmRecursion();
    for (var i = 0; i < state.stops.length; i++) {
      try { if (typeof state.stops[i] === 'function') state.stops[i](); } catch (e) {}
    }
    state.stops = [];
    state.mounted = false;
    state.vm = null;
    state.recPhase = 'idle';
  }

  function mount(vm, opts) {
    unmount();
    if (!vm) return false;
    state.vm = vm;
    state.opts = opts || {};
    state.mounted = true;
    state.recPhase = 'idle';

    // 启动即清扫可能存在的闪退残留票据
    cleanupOrphanTicket(vm);

    // 挂接 Vue 3 同步 watcher（卡进 isGenerating → resolveWorldInfoEntries → lastTriggeredWorldInfos 黄金时间窗）
    var V = root.Vue;
    if (V && typeof V.watch === 'function') {
      try {
        state.stops.push(V.watch(function () { return Boolean(vm.isGenerating); }, function (val, old) {
          if (val && !old) {
            state.recPhase = 'armed';
            armRecursion(vm);
          } else if (!val && old) {
            disarmRecursion();
            state.recPhase = 'idle';
            try { applyDynamicSync(vm); } catch (e) {}
          }
        }, { flush: 'sync' }));

        state.stops.push(V.watch(function () {
          var history = vm.chatHistory || [];
          var last = history[history.length - 1];
          return history.length + ':' + (last && last.id) + ':' + hash32(msgTextOf(last));
        }, function () {
          if (vm.isGenerating === true && state.recPhase === 'armed') {
            disarmRecursion();
            try { applyDynamicSync(vm, { allowWhileGenerating: true }); }
            finally { armRecursion(vm); }
          }
        }, { flush: 'sync' }));

        state.stops.push(V.watch(function () { return vm.lastTriggeredWorldInfos; }, function (list) {
          if (state.recPhase !== 'armed') return;
          if (Array.isArray(list) && state.activeRec.length) {
            var labelMap = Object.create(null);
            for (var i = 0; i < state.activeRec.length; i++) {
              labelMap[state.activeRec[i].name] = state.activeRec[i].label;
            }
            for (var j = 0; j < list.length; j++) {
              var it = list[j];
              if (it && labelMap[it.name]) it.triggers = labelMap[it.name];
            }
          }
          disarmRecursion();
          state.recPhase = 'dispatched';
        }, { flush: 'sync' }));

        state.stops.push(V.watch(function () { return vm.chatHistory && vm.chatHistory.length; }, function () {
          if (!vm.isGenerating) {
            try { applyDynamicSync(vm); } catch (e) {}
          }
        }, { flush: 'post' }));

        state.stops.push(V.watch(function () { return vm.currentCharacterIndex; }, function () {
          disarmRecursion();
          state.recPhase = 'idle';
        }, { flush: 'sync' }));
      } catch (e) {}
    }

    if (typeof root.addEventListener === 'function') {
      var onHide = function () { disarmRecursion(); };
      root.addEventListener('pagehide', onHide);
      state.stops.push(function () { try { root.removeEventListener('pagehide', onHide); } catch (e) {} });
    }

    // 初次挂载同步一次现有历史楼层
    try { applyDynamicSync(vm); } catch (e) {}
    return true;
  }

  var api = {
    REV: REV,
    GEN_PFX: GEN_PFX,
    mount: mount,
    unmount: unmount,
    sync: function (vm, opts) { return applyDynamicSync(vm || state.vm, opts); },
    arm: function (vm) { state.recPhase = 'armed'; return armRecursion(vm || state.vm); },
    disarm: function () { disarmRecursion(); state.recPhase = 'dispatched'; },
    stats: function () {
      var wi = (state.vm && Array.isArray(state.vm.worldInfo)) ? state.vm.worldInfo : [];
      var dyn = wi.filter(localDynamic).map(function (e) { return e.comment; });
      return {
        rev: REV,
        mounted: state.mounted,
        recPhase: state.recPhase,
        activeRecCount: state.activeRec.length,
        lastRec: state.lastRecSummary.slice(),
        dynamicCount: dyn.length,
        dynamicEntries: dyn
      };
    },
    _test: {
      parseDexBlocks: parseDexBlocks,
      parseRosterEntries: parseRosterEntries,
      parseAffectionNames: parseAffectionNames,
      extractDynamicCandidates: extractDynamicCandidates,
      isSpeciesTarget: isSpeciesTarget,
      isAllowedSeed: isAllowedSeed
    }
  };

  root.P12DynamicLore = api;
  if (typeof module === 'object' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

;
// 契约之城 · 卡内钩子（v0.7.3 · 手环照总监母版）
// 跑在 RP-Hub 主页面里（由正则输出的 iframe 塞进来）。只在当前角色卡名字含「契约之城」时工作，
// 换别的卡立刻卸载：恢复原 fetch、移除悬浮窗。
// 已接管：①传闻池、事件池、野外遭遇池（请求发出前换成「按场景行抽 N 条、带冷却」的结果）；
//   野外名录按省/季节/昼夜/地貌加权抽兽；
// ②每条 AI 回复落地后读正文（场景行 / <status> / <图鉴>），账本存 localStorage（p12hook: 前缀），按轮次回滚；
// ③手环日历 = 常驻「世界年历·中国」（order 1004050）+ 状态栏【日程】，叠在一张日历上；
//   年历里「定法＝窗口」的行，钩子在同一年里掷一次就固定，AI 在【日程】里定下就以 AI 的为准（D14 ③）；
//   每轮记「哪天、在哪、跟谁同场」，算「上次同场 / 上次到这地方隔了几天」，给重逢推演用（D14 ④，05 8.2）；
// ④图鉴卡存成「本局图鉴」，正文点名、世界书又没这个条目时，把卡拼进请求；
// ⑤注入统计：仅统计原生与钩子补充的条数和字数进面板，不设上限、一条都不裁（沈辰 2026-11-15 定）；
// ⑥真骰：对战回合掷命运骰（11 二），概率照原文，结果跟着轮次记账并与正文核对；
// ⑦递归补拉：已注入条目点到的人物／物种补一层；记账：图鉴／履历／背包与上一轮比差异，只报差异。
// ⑧首次登场补详档（D27）：人物/地点拆简档+详档后，详档键锚在【在场】/场景行上，人第一次出场那一轮
//   原生不会注入详档；钩子按「用户点名／场景行地点」补这一轮，下轮【在场】写到他就不补。
// 钩子没装上、被暂停或解析器缺失时，卡退回原生世界书行为（原生保底见 05 第 16.3 节表）。
window.__p12HookBoot = function () {
  var CARD = '契约之城';
  var VER = 'v0.8.0';
  var HOOK_REV = 271;
  var curRel = String(window.__p12CloudRelease || '');
  if (window.__p12hook && window.__p12hook.alive) {
    if (String(window.__p12hook.release || '') === curRel && Number(window.__p12hook.hookRev || 0) >= HOOK_REV) return;
    var oldHook = window.__p12hook;
    var stopOld = oldHook.stop || oldHook.unmount;
    try { if (typeof stopOld === 'function') stopOld.call(oldHook, 'upgrade'); } catch (e) {}
    if (window.__p12hook && window.__p12hook.alive) return;
  }
  var root = document.querySelector('#app');
  var component = root && (root.__vue_app__?._container?._vnode?.component || root._vnode?.component || root.__vue_app__?._instance || root.__vueParentComponent);
  var st = component && component.setupState;
  if (!st) return;
  var onCard = function () {
    var c = st.currentCharacter;
    return !!(c && String(c.name || '').indexOf(CARD) >= 0);
  };
  if (!onCard()) return;

  // ---------- 设置（存 localStorage，只存本钩子自己的） ----------
  var LS = 'p12hook:';
  var load = function (k, d) { try { var v = localStorage.getItem(LS + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  var save = function (k, v) { try { localStorage.setItem(LS + k, JSON.stringify(v)); } catch (e) {} };
  var DEF_SPRITE_URL = 'https://42ddc630.wanxiangdengta.pages.dev/file/1798742180991_p12-sprites.json';
  var savedCfg = load('cfg', {});
  // 老存档一旦开关过手环抽屉就会把旧版默认 spriteUrl 存进 localStorage；升级卡版本时自动跟进新官方清单地址（用户主动清空或填外站地址则保留）。
  if (savedCfg && typeof savedCfg.spriteUrl === 'string' && /^https:\/\/42ddc630\.wanxiangdengta\.pages\.dev\/file\/\d+_p12-sprites\.json$/.test(savedCfg.spriteUrl) && savedCfg.spriteUrl !== DEF_SPRITE_URL) {
    savedCfg.spriteUrl = DEF_SPRITE_URL;
  }
  var cfg = Object.assign({
    on: true, n: 3, cool: 8,
    evN: 2, evCool: 6,      // 事件池：每次抽几条、冷却几轮
    encN: 1, encCool: 6,    // 野外遭遇池
    wildN: 1, wildCool: 8,  // 野外名录：抽几只兽
    open: false, x: null, y: null,
    spriteUrl: DEF_SPRITE_URL  // 立绘清单 JSON 的地址（图床上那份，上传并回验 sha256）；留空就不拉，全走色块占位
  }, savedCfg);

  // 正文解析器：build-hook.mjs 把 status-parse.js 排在前面一起注入；只单独加载 p12hook.js 时可能没有它，
  // 这时钩子只做传闻，其余功能显示「解析器未装」，不报错、不影响玩。
  var PARSER = (typeof P12Status !== 'undefined' && P12Status && typeof P12Status.parse === 'function') ? P12Status
    : (window.P12Status && typeof window.P12Status.parse === 'function' ? window.P12Status : null);

  // 正文切法：去掉最后一个 </cot> 之前的思考段，再切掉 <ui_template_updates> 及其后面。
  // 模型会在变量块里再附一份转义的 <status>／<图鉴>，不切就会读到那份副本（账本全空）。
  var bodyText = function (t) {
    return PARSER && typeof PARSER.body === 'function' ? PARSER.body(t) : String(t == null ? '' : t);
  };
  // 只切 AI 回复。用户消息里可能整段引用格式说明（含 </cot> 示例），切了会把正文一起切掉。
  var msgText = function (c) {
    if (typeof c === 'string') return c;
    if (Array.isArray(c)) return c.map(msgText).filter(Boolean).join('\n');
    if (!c || typeof c !== 'object') return '';
    return msgText(c.text ?? c.input_text ?? c.content ?? c.user_input ?? c.input ?? c.value);
  };
  var inputText = function (m, messages) {
    if (!m) return '';
    if (m.role === 'user') return msgText(m.content);
    if (m.role !== 'tool' && m.role !== 'function') return '';
    var name = m.name || m.tool_name;
    if (!name && m.tool_call_id) {
      for (var msg of messages) {
        var call = (msg.tool_calls || []).find(function (c) { return c.id === m.tool_call_id; });
        if (call && call.function) { name = call.function.name; break; }
      }
    }
    if (name !== 'read_user_input') return '';
    var text = msgText(m.content);
    try { return msgText(JSON.parse(text)) || text; } catch (e) { return text; }
  };
  var appendSystem = function (messages, text) {
    var sys = messages.find(function (m) { return m && m.role === 'system'; });
    if (!sys) messages.unshift({ role: 'system', content: text });
    else if (Array.isArray(sys.content)) sys.content.push({ type: 'text', text: text });
    else sys.content = msgText(sys.content) + '\n\n' + text;
  };
  var isEntryOn = function (e) {
    return !!(e && e.enabled !== false && e.disabled !== true && e.disable !== true);
  };
  var expandUserMacro = function (s) {
    var name = typeof userName === 'function' ? userName() : '';
    return (name && s) ? String(s).replace(/\{\{user\}\}/gi, function () { return name; }) : String(s || '');
  };
  var rewriteMsgText = function (m, fn) {
    if (!m) return false;
    if (typeof m.content === 'string') {
      var next = fn(m.content);
      if (next !== m.content) { m.content = next; return true; }
      return false;
    }
    if (Array.isArray(m.content)) {
      var changed = false;
      for (var i = 0; i < m.content.length; i++) {
        var p = m.content[i];
        if (typeof p === 'string') {
          var ns = fn(p);
          if (ns !== p) { m.content[i] = ns; changed = true; }
        } else if (p && typeof p === 'object' && typeof p.text === 'string') {
          var nt = fn(p.text);
          if (nt !== p.text) { p.text = nt; changed = true; }
        }
      }
      return changed;
    }
    return false;
  };
  // 跨多段数组安全剥离（统一文本投影）：跨相邻文本段及图片等非文本段进行全局匹配，精准映射回原文本偏移删切并 100% 保留非文本段
  var stripRegexFromMsg = function (m, re, predicate) {
    if (!m || !re) return false;
    var flags = re.flags.indexOf('g') >= 0 ? re.flags : (re.flags + 'g');
    var rx = new RegExp(re.source, flags);
    var findSpans = function (text) {
      rx.lastIndex = 0;
      var spans = [], hit;
      while ((hit = rx.exec(text))) {
        if (!hit[0].length) { rx.lastIndex++; continue; }
        if (typeof predicate === 'function' && !predicate(hit)) continue;
        spans.push([hit.index, hit.index + hit[0].length]);
      }
      return spans;
    };
    if (typeof m.content === 'string') {
      var sp0 = findSpans(m.content);
      if (!sp0.length) return false;
      var out = '', cur = 0;
      for (var k = 0; k < sp0.length; k++) {
        out += m.content.slice(cur, sp0[k][0]);
        cur = sp0[k][1];
      }
      out += m.content.slice(cur);
      m.content = out.replace(/\n{3,}/g, '\n\n').trim();
      return true;
    }
    if (!Array.isArray(m.content)) return false;
    var isTextPart = function (p) { return typeof p === 'string' || !!(p && typeof p === 'object' && typeof p.text === 'string'); };
    var getPartText = function (p) { return typeof p === 'string' ? p : p.text; };
    var segs = [], projected = '';
    for (var i = 0; i < m.content.length; i++) {
      if (!isTextPart(m.content[i])) continue;
      var t = getPartText(m.content[i]);
      segs.push({ idx: i, isStr: typeof m.content[i] === 'string', text: t, start: projected.length, end: projected.length + t.length });
      projected += t;
    }
    if (!segs.length) return false;
    var spans = findSpans(projected);
    if (!spans.length) return false;
    // Pass 1: 计算全部文本段删切后的内容与分类（text / ws / empty）
    var states = new Array(segs.length);
    for (var r = 0; r < segs.length; r++) {
      var seg = segs[r], cuts = [];
      for (var s = 0; s < spans.length; s++) {
        var a = Math.max(spans[s][0], seg.start), b = Math.min(spans[s][1], seg.end);
        if (b > a) cuts.push([a - seg.start, b - seg.start]);
      }
      if (!cuts.length) {
        states[r] = { touched: false, kind: seg.text.trim() ? 'text' : (seg.text.length ? 'ws' : 'empty'), text: seg.text };
        continue;
      }
      var nextText = '', pos = 0;
      for (var c = 0; c < cuts.length; c++) {
        nextText += seg.text.slice(pos, cuts[c][0]);
        pos = cuts[c][1];
      }
      nextText += seg.text.slice(pos);
      nextText = nextText.replace(/\n{3,}/g, '\n\n');
      states[r] = {
        touched: true,
        kind: nextText.length === 0 ? 'empty' : (nextText.trim() ? 'text' : 'ws'),
        text: nextText
      };
    }
    // Pass 2: 依据两侧全部存活的真实文本段决定是否保留有意义空白分隔，彻底避免中间多段删除后左右粘连
    var dropIdx = Object.create(null);
    for (var r2 = 0; r2 < segs.length; r2++) {
      var st2 = states[r2];
      if (!st2.touched) continue;
      var seg2 = segs[r2];
      if (st2.kind === 'empty') {
        dropIdx[seg2.idx] = true;
      } else if (st2.kind === 'ws') {
        var leftText = null, rightText = null;
        for (var l = r2 - 1; l >= 0; l--) { if (states[l].kind === 'text') { leftText = states[l].text; break; } }
        for (var ri = r2 + 1; ri < segs.length; ri++) { if (states[ri].kind === 'text') { rightText = states[ri].text; break; } }
        var alreadySpaced = (leftText != null && /\s$/.test(leftText)) || (rightText != null && /^\s/.test(rightText));
        if (leftText != null && rightText != null && !alreadySpaced) {
          var sepKeep = /\n/.test(st2.text) ? '\n' : ' ';
          if (seg2.isStr) m.content[seg2.idx] = sepKeep;
          else m.content[seg2.idx].text = sepKeep;
        } else {
          dropIdx[seg2.idx] = true;
        }
      } else if (seg2.isStr) {
        m.content[seg2.idx] = st2.text;
      } else {
        m.content[seg2.idx].text = st2.text;
      }
    }
    if (Object.keys(dropIdx).length) {
      m.content = m.content.filter(function (_, idx) { return !dropIdx[idx]; });
      if (m.content.length === 0) m.content = '';
    }
    return true;
  };
  // 与 stripRegexFromMsg 完全同构的统一文本投影（跨越非文本段拼接文本，保证检测/剥离/归因语义 100% 一致）
  var joinMsgTextRuns = function (content) {
    if (typeof content === 'string') return content;
    if (!Array.isArray(content)) return msgText(content);
    var isTextPart = function (p) { return typeof p === 'string' || !!(p && typeof p === 'object' && typeof p.text === 'string'); };
    var getPartText = function (p) { return typeof p === 'string' ? p : p.text; };
    var out = '';
    for (var i = 0; i < content.length; i++) {
      if (isTextPart(content[i])) out += getPartText(content[i]);
    }
    return out;
  };
  var hasNativeBlock = function (msgs, rawText) {
    var text = expandUserMacro(String(rawText || '').trim());
    if (!text) return false;
    var tagM = text.match(/(?:^|\r?\n)(<[^/>\r\n]+>)/);
    var tag = tagM ? tagM[1] : '';
    var closeTag = tag ? ('</' + tag.slice(1)) : '';
    var sigStart = tagM ? text.indexOf(tag) : 0;
    var sig = text.slice(sigStart, Math.min(text.length, sigStart + 64));
    var sigCompact = sig.replace(/\r?\n/g, '');
    for (var i = 0; i < msgs.length; i++) {
      var mt = joinMsgTextRuns(msgs[i] && msgs[i].content);
      if (!mt) continue;
      if (mt.indexOf(text) >= 0) return true;
      if (tag && closeTag && mt.indexOf(tag) >= 0 && mt.indexOf(closeTag) >= 0) {
        if (mt.indexOf(sig) >= 0 || mt.replace(/\r?\n/g, '').indexOf(sigCompact) >= 0) return true;
      }
    }
    return false;
  };
  var stripBriefFromMsgs = function (msgs, briefContent, name) {
    var removed = false;
    var bText = briefContent ? expandUserMacro(String(briefContent).trim()) : '';
    var bTagM = bText ? bText.match(/<([^/>\r\n]+·简)>/) : null;
    var tagName = bTagM ? bTagM[1] : (name ? (name + '·简') : '');
    var escTag = tagName ? tagName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : '';
    var bTagRe = escTag ? new RegExp('(?:\\[简·[^\\]\\r\\n]+\\](?:\\r?\\n)?)?(?:性别：[^\\r\\n]*(?:\\r?\\n)?)?<' + escTag + '>[\\s\\S]*?<\\/' + escTag + '>[ \\t]*(?:\\r?\\n)?', 'g') : null;
    var bEscText = bText ? bText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') : '';
    var bRawRe = bEscText ? new RegExp('(?:\\[简·[^\\]\\r\\n]+\\](?:\\r?\\n)?)?' + bEscText + '[ \\t]*(?:\\r?\\n)?', 'g') : null;
    for (var i = 0; i < msgs.length; i++) {
      if (bTagRe && stripRegexFromMsg(msgs[i], bTagRe)) removed = true;
      if (bRawRe && stripRegexFromMsg(msgs[i], bRawRe)) removed = true;
    }
    return removed;
  };
  var stripNativeEntriesFromText = function (rawText) {
    var s = String(rawText || '').trim();
    if (!s) return '';
    var pool = [].concat((st && st.worldInfo) || [], (st && st.currentCharacter && st.currentCharacter.worldInfo) || []);
    var cur = s;
    for (var i = 0; i < pool.length; i++) {
      var e = pool[i];
      if (!e || !e.content) continue;
      var c = expandUserMacro(String(e.content).trim());
      if (!c) continue;
      var cmt = String(e.comment || '').trim();
      if (cur.indexOf(c) >= 0) {
        var head = cmt ? ('[' + cmt + ']') : '';
        var escC = c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        var escH = head ? ('(?:' + head.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\r?\\n)?') : '';
        cur = cur.replace(new RegExp(escH + escC + '[ \\t]*(?:\\r?\\n)?', 'g'), '').trim();
        if (!cur) return '';
      }
    }
    // 纯托管世界书 XML 块（无任何块外玩家自然语句）不视为玩家输入
    var strippedXml = cur.replace(/(?:^|\r?\n)(?:\[[^\]\r\n]{1,80}\]\r?\n)?(?:性别：[^\r\n]*\r?\n)?<([^/>\r\n]{1,40})>[\s\S]*?<\/\1>[ \t]*(?=\r?\n|$)/g, '').trim();
    if (!strippedXml) return '';
    return cur;
  };
  // 权威玩家输入溯源：仅限最新 assistant 之后的当轮链路（优先当轮 read_user_input → st.chatHistory 末尾玩家楼 → 当轮非原生世界书 user），无当轮输入（如续写）绝不回放历史指令
  var latestPlayerInput = function (msgs) {
    var arr = Array.isArray(msgs) ? msgs : [];
    var lastAsst = -1;
    for (var ai = arr.length - 1; ai >= 0; ai--) {
      if (arr[ai] && arr[ai].role === 'assistant') { lastAsst = ai; break; }
    }
    for (var t = arr.length - 1; t > lastAsst; t--) {
      var tm = arr[t];
      if (tm && (tm.role === 'tool' || tm.role === 'function')) {
        var toolTxt = inputText(tm, arr);
        if (toolTxt) return toolTxt;
      }
    }
    var hasTrailingUser = false;
    for (var ui = arr.length - 1; ui > lastAsst; ui--) {
      if (arr[ui] && arr[ui].role === 'user') { hasTrailingUser = true; break; }
    }
    if (hasTrailingUser) {
      var normEq = function (s) { return String(s || '').replace(/\r\n?/g, '\n').trim(); };
      var hist = (st && Array.isArray(st.chatHistory)) ? st.chatHistory : [];
      for (var hi = hist.length - 1; hi >= 0; hi--) {
        var hm = hist[hi];
        if (!hm) continue;
        if (hm.role === 'assistant') break;
        if (hm.role === 'user') {
          var hTxt = joinMsgTextRuns(hm.content).trim();
          var hNorm = normEq(hTxt);
          if (hNorm) {
            for (var ui2 = arr.length - 1; ui2 > lastAsst; ui2--) {
              if (!arr[ui2] || arr[ui2].role !== 'user') continue;
              var rawU = normEq(joinMsgTextRuns(arr[ui2].content));
              var cleanU = normEq(stripNativeEntriesFromText(rawU));
              if (rawU === hNorm || (cleanU && cleanU === hNorm)) return hTxt;
            }
          }
        }
      }
    }
    for (var i = arr.length - 1; i > lastAsst; i--) {
      if (arr[i] && arr[i].role === 'user') {
        var clean = stripNativeEntriesFromText(joinMsgTextRuns(arr[i].content));
        if (clean) return clean;
      }
    }
    return '';
  };
  var FALLBACK_PROTECTED_SPECIES = [
    '赤玫折蝶扇', '绯窗蝶影偶', '赤玫星窗蝶姬', '绯穹',
    '映雪蝶', '冰霄灵蝶', '紫月冰华蝶仙', '月穹',
    '银汉鹊仙', '烬瞳素心', '铁鬃狮心王', '红蔷薇&灰姑娘'
  ];
  var collectFailClosedSpecies = function (RE) {
    var out = new Set(FALLBACK_PROTECTED_SPECIES);
    try {
      var list = RE && Array.isArray(RE.PROFILES) ? RE.PROFILES : [];
      for (var i = 0; i < list.length; i++) {
        var p = list[i];
        if (!p || !Array.isArray(p.chains)) continue;
        var gated = new Set();
        (Array.isArray(p.tiers) ? p.tiers : []).forEach(function (tr) {
          if (tr && (tr.gateProgressRe || tr.gateStageRe || typeof tr.gateBondMin === 'number')) gated.add(tr.step);
        });
        if (!p.exclusiveChain && !gated.size) continue;
        p.chains.forEach(function (ch) {
          (Array.isArray(ch && ch.names) ? ch.names : []).forEach(function (nm, step) {
            if ((p.exclusiveChain && step > 0) || gated.has(step)) out.add(nm);
          });
        });
      }
    } catch (e) {}
    return out;
  };
  var lockedFutureSpecies = function (rec) {
    var RE = window.P12RivalEvo;
    var history = Array.isArray(st.chatHistory) ? st.chatHistory : [];
    // 统一未来阶物种 fail-closed 出口锁：在 try 内严格校验真 Set 契约并物化全部非空字符串元素（兼容合法空 Set），违约/抛错一律退回全量闭锁表
    if (RE && typeof RE.getLockedFutureSpecies === 'function') {
      try {
        var resLocked = RE.getLockedFutureSpecies(history);
        if (Object.prototype.toString.call(resLocked) === '[object Set]' &&
            typeof resLocked.size === 'number' && Number.isInteger(resLocked.size) && resLocked.size >= 0) {
          var arrLocked = [];
          Set.prototype.forEach.call(resLocked, function (item) {
            if (typeof item !== 'string' || !item.trim()) throw new Error('invalid locked species item');
            arrLocked.push(item);
          });
          if (arrLocked.length !== resLocked.size) throw new Error('locked species size mismatch');
          return new Set(arrLocked);
        }
      } catch (e) {
        if (rec) rec.sanitizeErr = String(e && e.message || e);
      }
    }
    return collectFailClosedSpecies(RE);
  };
  var stripProtectedNativeBlocks = function (body, rec, preRes) {
    var RE = window.P12RivalEvo;
    if (!body || !Array.isArray(body.messages)) return false;
    var history = (st && Array.isArray(st.chatHistory)) ? st.chatHistory : [];
    var stripped = false;
    // 1) 物理门禁 fail-closed 二次校验：若可信历史未达 D3–D5 或校验异常，一律闭锁并剥离 3760120 暗面块
    var darkD3Plus = false;
    if (preRes && typeof preRes.darkStageD3Plus === 'boolean') {
      darkD3Plus = preRes.darkStageD3Plus;
    } else if (RE && typeof RE.evaluate === 'function') {
      try {
        var ev = RE.evaluate({ history: history, lastUserText: '', scope: (typeof uiWant === 'function' && uiWant()[0]) || '' });
        darkD3Plus = !!(ev && ev.darkStageD3Plus === true);
      } catch (e) {
        darkD3Plus = false;
        if (rec) rec.sanitizeErr = String(e && e.message || e);
      }
    }
    if (darkD3Plus !== true) {
      var darkBlockRe = /(?:\[红花玲·双穹终盘暗面与反派真意\](?:\r?\n)?)?<红花玲·双穹终盘暗面与反派真意>[\s\S]*?<\/红花玲·双穹终盘暗面与反派真意>[ \t]*(?:\r?\n)?/g;
      for (var di = 0; di < body.messages.length; di++) {
        if (stripRegexFromMsg(body.messages[di], darkBlockRe)) stripped = true;
      }
    }
    var lockedList = Array.from(lockedFutureSpecies(rec));
    if (lockedList && lockedList.length) {
      for (var li = 0; li < lockedList.length; li++) {
        var escSp = String(lockedList[li] || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        if (!escSp) continue;
        var spRe = new RegExp('(?:\\[' + escSp + '\\](?:\\r?\\n)?)?<' + escSp + '>([\\s\\S]*?)<\\/' + escSp + '>[ \\t]*(?:\\r?\\n)?', 'g');
        for (var si = 0; si < body.messages.length; si++) {
          if (stripRegexFromMsg(body.messages[si], spRe, function (hit) {
            return hit && typeof hit[1] === 'string' && hit[1].indexOf('【图鉴】') >= 0;
          })) stripped = true;
        }
      }
    }
    if (stripped && rec) rec.rivalStripped = true;
    return stripped;
  };
  var msgBody = function (m) {
    if (!m) return '';
    var txt = msgText(m.content);
    if (!txt) return '';
    return m.role === 'assistant' ? bodyText(txt).replace(/<(thinking|think|cot)>[\s\S]*?<\/\1>/gi, '') : txt;
  };

  var H = window.__p12hook = { ver: VER, hookRev: HOOK_REV, release: curRel, alive: true, log: [], cfg: cfg };
  var origFetch = window.fetch;

  // ---------- 场景行（兼容 5 槽与第 6 槽天气） ----------
  var SCENE_RE = /(?:^|\n)[ \t*]*\[场景[|｜]([^|｜\]\n]*)[|｜]([^|｜\]\n]*)[|｜]([^|｜\]\n]*)[|｜]([^|｜\]\n]*)(?:[|｜]([^|｜\]\n]*))?\][ \t*]*/g;
  var parseScene = function (messages) {
    for (var i = messages.length - 1; i >= 0; i--) {
      var m = messages[i];
      if (!m || m.role === 'system') continue;
      var all = Array.from(msgBody(m).matchAll(SCENE_RE));
      if (all.length) {
        var p = all[all.length - 1].slice(1).map(function (x) { return (x == null ? '' : x).trim(); });
        var rawSlots = p[4] ? p.slice(0, 5) : p.slice(0, 4);
        var scObj = { raw: '[场景|' + rawSlots.join('|') + ']', time: p[0], seg: p[1], chain: p[2].split('·'), type: p[3] };
        if (p[4]) scObj.weather = p[4];
        return scObj;
      }
    }
    return null;
  };

  // Only touch assistant metadata on the parsed request copy.
  var prunePromptHistory = function (messages) {
    var latest = true, changed = false;
    for (var i = messages.length - 1; i >= 0; i--) {
      var m = messages[i];
      if (m.role !== 'assistant' || typeof m.content !== 'string' || !m.content.trim()) continue;
      if (latest) { latest = false; continue; }
      var body = m.content.replace(SCENE_RE, function (line) { return line[0] === '\n' ? '\n' : ''; })
        .replace(/^[ \t*]*【在场】[^\r\n<]*/gm, '');
      if (body !== m.content) { m.content = body; changed = true; }
    }
    return changed;
  };

  // ---------- 池子：传闻 / 事件 / 野外遭遇（同一条引擎：只认场景行、抽 N 条、带冷却） ----------
  // 关键取舍：只有「原生已经把这个池子注入进来」时钩子才动手（概率 25% 仍由原生掷），钩子只负责抽几条、别重复。
  var ITEM_RE = /^(- |\d+\. )/;
  var POOL_KIND = {
    rumor: { re: /传闻池·/, label: '传闻' },
    event: { re: /事件池(?:·|$)/, label: '事件' },
    enc: { re: /野外遭遇池·/, label: '野外遭遇' }
  };
  // 分会话身份＝角色 + 剧情分支（2026-11-10 与 gpt 对齐）。宿主一份聊天就存在「角色·分支」这个键下
  // （getStoryBranchScopeId：主分支＝uuid，分支＝uuid__branch__branchId），分支 id 才是真的身份。
  // 原来用「首个消息 id」，可开场消息和清空后的首条都是 createInitialChatHistory 造的、压根不带 id，恒为空。
  // 旧键（尾部空 id、形如 uuid:）不迁移、不冒充新分支：换了 scope 就是另一套账本。
  var branchId = function () {
    var b = st.currentStoryBranch || (st.storyRouteMap && st.storyRouteMap.activeBranchId);
    if (b && typeof b === 'object') b = b.id;
    return String(b || 'main');
  };
  // 一条聊天（卡 + 分支 id）就是一套账本；键前缀固定 p12hook:，种类前缀另加。
  var scope = function () {
    var c = st.currentCharacter || {};
    return (c.uuid || c.name || 'card') + ':' + branchId();
  };
  var chatKey = function () { return 'cool:' + scope(); };
  var turnNo = function () {
    return (st.chatHistory || []).filter(function (m) { return m.role === 'user'; }).length;
  };
  var rnd = Math.random; // 测试可替换，正式跑就是 Math.random
  var shuffle = function (a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  var kindCfg = function (kind) {
    if (kind === 'event') return { n: cfg.evN, cool: cfg.evCool, key: 'coolE:' + scope() };
    if (kind === 'enc') return { n: cfg.encN, cool: cfg.encCool, key: 'coolN:' + scope() };
    return { n: cfg.n, cool: cfg.cool, key: chatKey() };
  };

  // RP-Hub 发出去之前会把 {{user}} 换成玩家名，并在条目前加一行「[条目名]」。
  // 找原生条目时把 {{user}} 当通配，连同前面那行标签一起找，删的时候一起删。
  var reEsc = function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); };
  var reCache = {}; // 不往 RP-Hub 的世界书对象上挂字段，免得被存回卡里
  var entryRe = function (e) {
    var k = e.comment + '\u0000' + e.content;
    if (!reCache[k]) {
      var body = e.content.split(/\{\{user\}\}/i).map(reEsc).join('[^\\n]{0,40}?');
      reCache[k] = new RegExp('(?:\\[' + reEsc(e.comment) + '\\]\\n)?' + body);
    }
    return reCache[k];
  };
  var userName = function () { return (st.user && st.user.name) || ''; };
  // 条目键是写死的长正则，编一次留着；不往条目对象上挂东西。
  // D27 起详档键写成「/…/flags」形式（RP-Hub 自己就认，data-services.js:544-551），这里照同一套解析：
  // 拆出行尾 flags（保留 m）、去掉 g、补 i；不写成 /…/ 的裸正则照旧当源码用。
  var keyCache = {};
  var keyRe = function (k) {
    var src = String(k || ''), flags = 'i';
    if (src.charAt(0) === '/' && src.lastIndexOf('/') > 0) {
      var last = src.lastIndexOf('/'), f = src.slice(last + 1);
      if (/^[dgimsuvy]*$/.test(f)) { src = src.slice(1, last); flags = f; }
    }
    flags = flags.replace(/g/g, '');
    if (flags.indexOf('i') < 0) flags += 'i';
    if (/\\[pP]\{/.test(src) && flags.indexOf('u') < 0) flags += 'u';
    return new RegExp(src, flags);
  };
  var keyTest = function (k, raw) {
    try {
      var key = String(k);
      var re = keyCache[key] || (keyCache[key] = keyRe(key));
      return re.test(raw);
    } catch (e) { return false; }
  };

  var stripWorldbookEntryFromMsgs = function (msgs, entry) {
    var rawTrim = String(entry.content || '').trim();
    var text = expandUserMacro(rawTrim);
    if (!text) return false;
    var comment = String(entry.comment || entry.name || '');
    var prefix = comment ? '(?:\\[' + reEsc(comment) + '\\]\\r?\\n)?' : '';
    var suffix = '[ \\t]*(?:\\r?\\n)?';
    var tag = text.match(/^<([^/<>\r\n]+)>/);
    var close = tag && '</' + tag[1] + '>';
    var paired = tag && text.includes(close);
    var exactRe, rawRe, tagRe, removed = false;
    msgs.forEach(function (m) {
      var raw = joinMsgTextRuns(m && m.content);
      if (raw.includes(text)) {
        if (!exactRe) exactRe = new RegExp(prefix + reEsc(text) + suffix, 'g');
        if (stripRegexFromMsg(m, exactRe)) removed = true;
      }
      if (rawTrim !== text && raw.includes(rawTrim)) {
        if (!rawRe) rawRe = new RegExp(prefix + reEsc(rawTrim) + suffix, 'g');
        if (stripRegexFromMsg(m, rawRe)) removed = true;
      }
      if (paired && raw.includes(tag[0]) && raw.includes(close)) {
        if (!tagRe) tagRe = new RegExp(prefix + reEsc(tag[0]) + '[\\s\\S]*?' + reEsc(close) + suffix, 'g');
        if (stripRegexFromMsg(m, tagRe)) removed = true;
      }
    });
    return removed;
  };

  var containsWorldbookEntry = function (raw, e) {
    var content = String(e.content || '').trim();
    if (!content) return false;
    var tag = content.match(/^<([^/<>\r\n]+)>/);
    return !!((tag && raw.includes(tag[0]) && raw.includes('</' + tag[1] + '>')) ||
      raw.includes(content) || (content.includes('{{') && raw.includes(expandUserMacro(content))));
  };
  var resolveByOrd = function (activeWi, charWi, ord, pred) {
    var sameOrder = function (e) { return e && Number(e.order) === ord; };
    var active = activeWi.filter(sameOrder);
    return (active.length ? active : charWi.filter(sameOrder)).find(function (e) {
      return isEntryOn(e) && e.content && (!pred || pred(e));
    }) || null;
  };
  var arbitrateLifeEntries = function (body, rec) {
    var msgs = body.messages;
    var raw = msgs.map(function (m) { return joinMsgTextRuns(m && m.content); }).join('\n');
    var history = Array.isArray(st.chatHistory) && st.chatHistory.length ? st.chatHistory : msgs;
    var fieldRe = /(?:^|\n)[ \t*]*(?:\[场景[|｜]|【在场】)/;
    var latestFloor = '', userHijacked = false;
    for (var i = history.length - 1; i >= 0; i--) {
      var m = history[i];
      if (!m || (m.role !== 'assistant' && m.role !== 'user')) continue;
      var text = msgBody(m);
      if (!fieldRe.test(text)) continue;
      if (m.role === 'user') { userHijacked = true; continue; }
      latestFloor = text;
      break;
    }
    if (!userHijacked && msgs !== history) {
      for (var u = msgs.length - 1; u >= 0; u--) {
        var um = msgs[u];
        if (!um || um.role === 'system') continue;
        if (um.role === 'assistant') break;
        if (um.role === 'user' && fieldRe.test(msgBody(um))) { userHijacked = true; break; }
      }
    }
    // Only the latest presence lines and actual completion fields may satisfy the two lookaheads.
    var completed, present;
    var trustedLifeText = function (entry) {
      if (!completed) {
        present = latestFloor.split(/\r?\n/).filter(function (line) { return /^[ \t*]*【在场】/.test(line); }).join('\n');
        completed = new Map();
        history.forEach(function (m) {
          if (!m || m.role !== 'assistant') return;
          for (var block of msgBody(m).matchAll(/<progress>([\s\S]*?)<\/progress>/gi)) {
            block[1].split(/\r?\n/).forEach(function (row) {
              var fields = row.split(/[｜|]/), status = progressStatus(fields[1]);
              var title = normalizeProgressTitle(fields[0]);
              if (title && !fields[0].includes('\r') && /^(?:办完|完结)$/.test(status)) completed.set(title, title + '｜' + status);
            });
          }
        });
      }
      if (!present || !completed.size) return '';
      // D28 labels identify the exact quest. A longer title with the same suffix is unrelated.
      var label = entry.comment.match(/^生活·[^·]+·(.+)后$/);
      var proof = label ? completed.get(label[1]) : Array.from(completed.values()).join('\n');
      return proof ? present.replace(/[｜|]/g, ' ') + '\n' + proof : '';
    };
    var inRange = function (e) { return e && e.order >= 4210000 && e.order <= 4299999; };
    var active = (Array.isArray(st.worldInfo) ? st.worldInfo : []).filter(inRange);
    var source = st.currentCharacter && st.currentCharacter.worldInfo;
    var character = Array.isArray(source) && source !== st.worldInfo ? source.filter(inRange) : [];
    var isLife = function (e) { return /^生活·/.test(e.comment) && e.content && Array.isArray(e.keys); };
    var sceneKey = function (key) { return key.includes('\\[场景'); };
    var matches = function (e) {
      return latestFloor && e.keys.some(function (key) {
        if (sceneKey(key)) return keyTest(key, latestFloor);
        return key.includes('办完|完结') && keyTest(key, trustedLifeText(e));
      });
    };
    var candidates = new Set();
    active.concat(character).forEach(function (e) {
      if (!isLife(e)) return;
      if (latestFloor && userHijacked && e.keys.some(sceneKey)) candidates.add(Number(e.order));
      if (!containsWorldbookEntry(raw, e) || matches(e)) return;
      if (stripWorldbookEntryFromMsgs(msgs, e)) rec.lifeStripped = (rec.lifeStripped || 0) + 1;
    });
    if (rec.lifeStripped) raw = msgs.map(function (m) { return joinMsgTextRuns(m && m.content); }).join('\n');
    candidates.forEach(function (order) {
      var e = resolveByOrd(active, character, order, function (entry) {
        return isLife(entry) && entry.keys.some(sceneKey);
      });
      if (!e || !matches(e) || containsWorldbookEntry(raw, e)) return;
      appendSystem(msgs, expandUserMacro(String(e.content).trim()));
      rec.lifeRecalled = (rec.lifeRecalled || 0) + 1;
    });
    return !!(rec.lifeStripped || rec.lifeRecalled);
  };

  var poolEntries = function (kind) {
    var re = POOL_KIND[kind].re;
    return (st.worldInfo || []).filter(function (e) {
      return e && e.enabled !== false && re.test(e.comment || '') && e.content;
    });
  };

  // 冷却抽签：只留 t < 本轮（重生成、删楼都撤，同传闻那套）；不够时从冷却里最早的补。
  var drawCool = function (cand, key, n, cool, turn) {
    var recent = load(key, []).filter(function (r) { return r && r.t < turn; });
    var cooled = {}, lastT = {};
    recent.forEach(function (r) {
      if (turn - r.t < cool) cooled[r.id] = true;
      lastT[r.id] = Math.max(lastT[r.id] || 0, r.t);
    });
    var fresh = shuffle(cand.filter(function (c) { return !cooled[c.id]; }));
    var pick = fresh.slice(0, n);
    if (pick.length < n) {
      var old = cand.filter(function (c) { return cooled[c.id]; });
      old.sort(function (a, b) { return (lastT[a.id] || 0) - (lastT[b.id] || 0); });
      pick = pick.concat(old.slice(0, n - pick.length));
    }
    save(key, recent.concat(pick.map(function (p) { return { id: p.id, t: turn }; })).slice(-400));
    return { pick: pick, cooled: Object.keys(cooled).length };
  };

  var drawPools = function (body, kind) {
    var K = POOL_KIND[kind], C = kindCfg(kind), msgs = body.messages;
    var out = { nativeCount: 0, nativeChars: 0, candCount: 0, cooledCount: 0, pick: [], block: '', injectedChars: 0 };
    var ents = poolEntries(kind);
    if (!ents.length) { out.skip = '世界书里没有' + K.label + '池条目'; return out; }
    var scene = parseScene(msgs);
    out.scene = scene ? scene.raw : '（没找到场景行）';
    if (!scene) { out.skip = '没有场景行，保留原生'; return out; }

    // 候选 = 场景行对得上的池子（条目自己的键，和原生同一套门控，D23/D4）；
    // 先按键筛，再比对内容，省得每轮把几百个池子的正文正则都跑一遍。
    var chain = scene.chain;
    var keyHit = function (e) {
      return (e.keys || []).some(function (k) { return keyTest(k, scene.raw); });
    };
    var native = ents.filter(function (e) {
      var region = e.comment.split(/传闻池|事件池|野外遭遇池/)[0];
      if (e.useRegex ? !keyHit(e) : chain.indexOf(region) < 0) return false;
      return msgs.some(function (m) { return typeof m.content === 'string' && entryRe(e).test(msgBody(m)); });
    });
    out.nativeCount = native.length;
    out.nativeChars = native.reduce(function (s, e) { return s + e.content.length; }, 0);
    if (!native.length) { out.skip = '本次请求里没有原生' + K.label + '条目（不是主对话请求，或原生没掷中），不动'; return out; }

    var cand = [], descOf = {};
    native.forEach(function (e) {
      var lines = e.content.split('\n');
      var head = lines[0] || '', desc = [];
      descOf[head] = desc;
      lines.forEach(function (l, i) {
        if (!l) return;
        if (ITEM_RE.test(l)) {
          if (l.replace(ITEM_RE, '').trim().length > 10) {
            cand.push({ id: kind + ':' + e.comment + '#' + i, entry: e.comment, head: head, text: l });
          }
        } else if (i > 0 && !/^【/.test(l.trim()) && !/^<.*>$/.test(l.trim())) {
          desc.push(l); // 条目自己的导语（「挑一件自然融入」那种）留着
        }
      });
    });
    out.candCount = cand.length;
    if (!cand.length) { out.skip = K.label + '池里没有可抽的行'; return out; }

    var d = drawCool(cand, C.key, C.n, C.cool, turnNo());
    out.cooledCount = d.cooled;
    if (!d.pick.length) { out.skip = '这一轮没抽到' + K.label; return out; }

    // 按来源条目分组，保留条目原来的标签头与导语，不加任何新说明文字
    var groups = [];
    d.pick.forEach(function (p) {
      var g = groups.filter(function (x) { return x.head === p.head; })[0];
      if (!g) { g = { head: p.head, desc: descOf[p.head] || [], lines: [] }; groups.push(g); }
      g.lines.push(p.text);
    });
    var block = groups.map(function (g) {
      return g.head + '\n' + (g.desc.length ? g.desc.join('\n') + '\n' : '') + g.lines.join('\n');
    }).join('\n\n');
    if (userName()) block = block.replace(/\{\{user\}\}/gi, userName());

    // 第一处原生池换成抽到的块，其余原生池删掉
    replaceWildBlock(msgs, native, block);
    out.pick = d.pick.map(function (p) { return { entry: p.entry, text: p.text }; });
    out.block = block;
    out.injectedChars = block.length;
    return out;
  };

  var doRumors = function (body, rec) {
    var r = drawPools(body, 'rumor');
    ['nativeCount', 'nativeChars', 'candCount', 'cooledCount', 'scene', 'pick', 'skip'].forEach(function (k) {
      if (r[k] !== undefined) rec[k] = r[k];
    });
    if (r.injectedChars) { rec.block = r.block; rec.injectedChars = r.injectedChars; }
  };
  var doEvents = function (body, rec) {
    rec.pools = { event: drawPools(body, 'event'), enc: drawPools(body, 'enc') };
  };

  // ---------- 野外名录：按省 / 季节 / 昼夜 / 地貌加权抽兽 ----------
  // 名录一条省一份（约 2400 字 / 37 行），原生 100% 触发；钩子只把这一场对得上的几只留下，常见多、罕见少。
  var SEASON_OF = function (m) { return m >= 3 && m <= 5 ? '春' : m >= 6 && m <= 8 ? '夏' : m >= 9 && m <= 11 ? '秋' : '冬'; };
  var RARE_W = { '常见': 6, '少见': 3, '罕见': 1 };
  var TERRAINS = [
    ['山地', /山|岭|峰|峡|崖|坡/], ['森林', /林|树|森/], ['草原', /草原|草甸|牧/],
    ['水域', /湖|河|江|海|湾|溪|水库|滩/], ['湿地', /湿地|沼泽|滩涂/]
  ];
  // Specific anchors precede broader regions (e.g. 福岛 inside 东北).
  var WILD_REGIONS = [
    [/三一(?!教堂)|核试验|绿玻璃|罗斯威尔|阿尔伯克基|新墨西哥|汉福德|隔离/, /^三一核爆绿玻璃荒漠与汉福德河岸隔离带/],
    [/西雅图|奥林匹克|旧金山|硅谷|(?<![\u4e00-\u9fff])加州|[南北中]加州|加利福尼亚|洛杉矶|夏威夷|檀香山|红杉|雨林|(?<!黄石)火山/, /^太平洋红杉雨林、加州海雾与夏威夷火山群岛/],
    [/迈阿密|南海滩|佛罗里达|大沼泽|新奥尔良|路易斯安那|法国区|诺福克/, /^大西洋暖湾、佛罗里达大沼泽与密西西比河口/],
    [/拉皮德城|南达科他|黑山|黄石(?!市)|怀俄明|落基山|大峡谷|亚利桑那|得克萨斯|德克萨斯|休斯顿|休斯敦|堪萨斯|拉斯维加斯|内华达|阿拉斯加|安克雷奇|费尔班克斯|内布拉斯加|冻原|草原/, /^西部红土草原、落基山脉、黑山雷云与北境冻原/],
    [/纽约|曼哈顿|布鲁克林|布朗克斯|华盛顿(?!州)|波士顿|塞勒姆|芝加哥|底特律|阿巴拉契亚|西弗吉尼亚/, /^东岸都会郊野、波士顿古林与阿巴拉契亚雾谷/],
    // 英国 6 级严格划分（与 3560000–3560040 英国野外遭遇池 100% 同构：L1 湿地/核禁区 > L2 强森林 > L3 水域+巴斯 > L4 山地 > L5 草原/雾都 > L6 学府郊林兜底）
    [/塞拉菲尔德|温斯凯尔|坎布里亚|达特穆尔|暗河|湿地|沼|泥炭|滩涂|核|禁区|冷却塔|隔离带/, /^湿地、达特穆尔雾沼与西北塞拉菲尔德核禁区/],
    [/森林|树林|丛林|古林|林地|林间|林缘|林荫|古橡|巨石阵|威尔特|阿瓦隆|花谷|温室|药草谷/, /^森林、古橡圣环与中英格兰学府郊林/],
    [/水域|尼斯湖|因弗内斯|湖|泰晤士河|康河|运河|河岸|河|默西|利物浦|贝尔法斯特|巨人之路|北爱尔兰|海滩|海岸|海湾|海港|港口|码头|海|港|湾|泉湾|温泉|(?<!塞)巴斯|朴茨茅斯|布莱顿|普利茅斯/, /^水域、尼斯湖深湾与北爱钢铁海岸/],
    [/山峰|山地|山坡|山谷|峡谷|峭壁|白崖|荒原|苏格兰高地|高地|斯凯岛|斯诺登|威尔士|卡迪夫|(?<!纽)约克|多佛|坎特伯雷/, /^山地、高地岩峰与威尔士峡谷/],
    [/草原|草坡|草坪|郊野|荒道|屋脊|古塔|伦敦塔|铁道|钟楼|贝克街|卡姆登|老城坡|白教堂|爱丁堡|苏格兰低地|皇家一英里|格拉斯哥|伦敦|曼彻斯特|曼城|伯明翰|利兹|威斯敏斯特|国王十字|大英博物馆|格林尼治/, /^草原、都会郊野与雾都老屋脊/],
    [/剑桥|牛津|布里斯托/, /^森林、古橡圣环与中英格兰学府郊林/],
    // 法国 6 级严格划分（与 3570000–3570040 法国野外遭遇池 100% 同构：T1 红区/核禁区/湿地 > T2 强森林/花海/葡萄园 > T3 水域/大潮/海岸 > T4 高山/雪峰/荒谷 > T5 波尔多/普罗旺斯兜底 > T6 巴黎郊野/边境原野兜底）
    [/凡尔登|红区|焦土|拉阿格|核燃料|核禁区|核电|核废|核能|核反应|核辐射|后处理厂|隔离带|湿地|沼|泥炭|暗渠|暗湖|地下墓穴|墓穴|滩涂|战壕/, /^凡尔登百年红区与拉阿格核禁区/],
    [/森林|树林|丛林|古林|林地|林间|林缘|林荫|花海|花谷|花坡|花廊|薰衣草|格拉斯|葡萄园|酒窖|梅多克|勃艮第|塔拉斯孔/, /^葡萄园、薰衣草花海与普罗旺斯香谷/],
    [/水域|圣米歇尔山|圣马洛|布列塔尼|卡尔纳克|卢西尼昂|普瓦图|诺曼底|卡昂|鲁昂|比亚里茨|马赛|戛纳|(?<!因弗)尼斯(?!湖|馆)|蓝色海岸|蔚蓝海岸|塞纳河|罗讷河|大西洋|地中海|海峡|海岸|海湾|海滨|海边|海港|海崖|海滩|海岛|海面|海上|海域|外海|孤海|近海|深海|浅海|海岬|海礁|海堤|海口|海盗|港口|码头|港|湾|湖|河|泉|孤岛|礁|大潮|潮汐|潮滩|涨潮|退潮/, /^大潮孤岛、布列塔尼巨石与蔚蓝海岸/],
    [/勃朗峰|霞慕尼|上萨瓦|法国阿尔卑斯|格勒诺布尔|热沃当|洛泽尔|卡尔卡松|卢尔德|山峰|山地|山坡|山谷|山区|峡谷|峭壁|雪峰|雪线|冰川|冰谷|荒谷|丘陵|高坡|高地|悬崖/, /^高山、勃朗峰雪线与热沃当荒谷/],
    [/波尔多|新阿基坦|普罗旺斯/, /^葡萄园、薰衣草花海与普罗旺斯香谷/],
    [/草原|草坡|草坪|原野|郊野|乡野|乡村|农庄|牧场|跑道|铁道|高空|屋檐|钟楼|法兰西岛|巴黎|凡尔赛|蒙马特|拉丁区|玛黑区|圣但尼|香榭丽舍|拉德芳斯|卢浮宫|埃菲尔铁塔|凯旋门|里昂|图卢兹|奥克西塔尼|斯特拉斯堡|大东部|阿尔萨斯|洛林|兰斯|马其诺|雷恩|阿维尼翁|罗讷|奥弗涅|法国(?!区)|France|法兰西|高卢/i, /^巴黎郊野、蒙马特高坡与大东部原野/],
    [/广岛|长崎|福岛|隔离|黑雨|浦上/, /黑雨废港/],
    [/北海道|札幌|函馆|仙台|东北/, /北国雪原/],
    [/冲绳|那霸|阿苏|福冈|横滨|鹿岛|琉球/, /琉球珊瑚海/],
    [/(?:^|[^东])京都|出云|伊势|人吉|青木原/, /古社林径/],
    [/东京|名古屋|大阪|秋叶原/, /电子街缘/],
    [/坡州|DMZ|铁原|江原林缘/i, /缓冲荒野/],
    [/釜山.*(?:船坞|工业港缘|夜巷|都会郊野)|首尔|南山|汉江|大田/, /工业港缘/],
    [/釜山|仁川|济州|江陵/, /火山岛礁/],
    [/太白|雪岳|智异|大邱/, /山地与松林/],
    [/庆州|全州|安东|忠清/, /韩屋乡野/]
  ];
  var COMPOUND_TERRAIN = {
    '水域': /海|水|港|湾|岛|礁|滨|河|湖|滩/,
    '山地': /山|岭|峰|火山|丘陵|台地|崖|谷/,
    '森林': /林|森|树海|青木原|雪原/,
    '湿地': /湿地|沼|滩涂|缓冲/,
    '草原': /草原|荒野|郊野|乡野|草甸/
  };
  var wildSection = function (fit, place, want) {
    var compound = fit.filter(function (x) { return x.sec.includes('（'); });
    for (var i = 0; i < WILD_REGIONS.length && compound.length; i++) {
      var rule = WILD_REGIONS[i];
      if (!rule[0].test(place)) continue;
      var region = compound.filter(function (x) { return rule[1].test(x.sec); });
      if (region.length) return region;
    }
    if (!want) return fit;
    var exact = fit.filter(function (x) { return x.sec === want; });
    if (exact.length) return exact;
    var terrain = compound.filter(function (x) { return COMPOUND_TERRAIN[want].test(x.sec.split('（')[0]); });
    return terrain.length ? terrain : fit;
  };
  var parseWild = function (txt) {
    var out = { head: '', intro: [], secs: [] }, cur = null;
    String(txt || '').split(/\r?\n/).forEach(function (line, i) {
      var t = line.trim(); if (!t) return;
      if (i === 0 && /^<.*>$/.test(t)) { out.head = t; return; }
      if (/^<.*>$/.test(t) || /^【野外事件】/.test(t)) return;
      var sec = t.match(/^【(.+?)】$/);
      if (sec) { cur = { name: sec[1], beasts: [] }; out.secs.push(cur); return; }
      var m = t.match(/^[-*]\s*(.+?)（(.+?)）[:：]\s*(.*)$/);
      if (m && cur) {
        var b = { name: m[1].trim(), stage: m[2].trim(), sec: cur.name, raw: t, note: '' };
        m[3].split(/[｜|]/).forEach(function (p) {
          var kv = p.match(/^\s*(属性|季节|时段|稀有)\s*[:：]\s*(.*)$/);
          if (kv) { b[kv[1]] = kv[2].trim(); return; }
          b.note = b.note ? b.note + '｜' + p.trim() : p.trim();
        });
        b.seasons = (b['季节'] || '').split(/[、,，\/]/).map(function (x) { return x.trim(); }).filter(Boolean);
        b.slots = (b['时段'] || '').split(/[、,，\/]/).map(function (x) { return x.trim(); }).filter(Boolean);
        b.rare = b['稀有'] || '';
        cur.beasts.push(b);
      } else if (!cur) out.intro.push(t);
    });
    return out;
  };
  var weightedPick = function (items, n) {
    var pool = items.slice(), out = [];
    while (pool.length && out.length < n) {
      var total = 0, i;
      for (i = 0; i < pool.length; i++) total += pool[i].w || 1;
      var r = rnd() * total, acc = 0, idx = pool.length - 1;
      for (i = 0; i < pool.length; i++) { acc += pool[i].w || 1; if (r < acc) { idx = i; break; } }
      out.push(pool.splice(idx, 1)[0]);
    }
    return out;
  };
  var replaceWildBlock = function (msgs, native, block) {
    var placed = false;
    msgs.forEach(function (m) {
      if (typeof m.content !== 'string') return;
      native.forEach(function (e) {
        var hit = entryRe(e).exec(m.content);
        if (!hit) return;
        m.content = m.content.slice(0, hit.index) + (placed ? '' : block) + m.content.slice(hit.index + hit[0].length);
        placed = true;
      });
      m.content = m.content.replace(/\n{3,}/g, '\n\n');
    });
  };
  var drawWild = function (body) {
    var out = { nativeCount: 0, candCount: 0, cooledCount: 0, pick: [], injectedChars: 0 };
    var ents = (st.worldInfo || []).filter(function (e) {
      return e && e.enabled !== false && /野生异兽名录/.test(e.comment || '') && e.content;
    });
    if (!ents.length) { out.skip = '世界书里没有野外名录'; return out; }
    var msgs = body.messages;
    var native = ents.filter(function (e) {
      return msgs.some(function (m) { return typeof m.content === 'string' && entryRe(e).test(msgBody(m)); });
    });
    out.nativeCount = native.length;
    if (!native.length) { out.skip = '本次请求里没有原生野外名录（不是野外场景）'; return out; }
    var scene = parseScene(msgs);
    if (!scene) { out.skip = '没有场景行'; return out; }
    out.scene = scene.raw;
    var month = +(String(scene.time || '').match(/-(\d{1,2})-/) || [])[1];
    var season = SEASON_OF(month), slot = String(scene.seg || '');
    out.season = season; out.slot = slot;

    var all = [];
    native.forEach(function (e) {
      var w = parseWild(e.content);
      w.secs.forEach(function (sec) {
        sec.beasts.forEach(function (b) {
          all.push({
            entry: e.comment, head: w.head, intro: w.intro, sec: sec.name, b: b,
            id: 'wild:' + b.name + '@' + (e.comment || ''), name: b.name, raw: b.raw
          });
        });
      });
    });
    // 时段按昼夜分档：名录里每条只标两三个时段，精确匹配常只剩 1 只、同一场景反复抽到同一只。
    // 白天（清晨/上午/中午/下午/傍晚）互相认，夜晚/深夜算一档；夜行的兽不会出现在白天，白天的也不会在半夜出来。
    var slotBucket = function (v) {
      if (!v) return -1;
      if (/夜晚|深夜|凌晨/.test(v)) return 0;
      if (/清晨|上午|中午|下午|傍晚/.test(v)) return 1;
      return -1;
    };
    var wantBucket = slotBucket(slot);
    var locked = lockedFutureSpecies();
    var hasLocked = false;
    var fit = all.filter(function (x) {
      if (locked.has(x.name)) { hasLocked = true; return false; }
      var s = x.b.seasons, sl = x.b.slots;
      var okS = !s.length || s.indexOf('全年') >= 0 || s.indexOf(season) >= 0;
      var okT = !sl.length || sl.indexOf('全天') >= 0 || wantBucket < 0 ||
        sl.some(function (v) { return slotBucket(v) === wantBucket; });
      return okS && okT;
    });
    if (!fit.length) {
      if (hasLocked) {
        replaceWildBlock(msgs, native, '');
        out.stripped = true;
      }
      out.skip = '这一场（' + season + '·' + (slot || '时段未写') + '）名录里没有对得上的兽';
      return out;
    }

    // 地貌：地点链点了山地/森林/草原/水域/湿地，就只从那一类里抽（山上不能抽到河鱼）；
    // 地点链认不出来时才不限地貌。抽中概率只按稀有度（常见 6 / 少见 3 / 罕见 1）。
    var place = (scene.chain || []).join('·') || scene.raw; // 场景行里没有单独的 place 字段，地点链就是它
    var terrainPlace = place.replace(/旧金山|比佛利山|檀香山/g, '');
    var want = null;
    TERRAINS.forEach(function (t) { if (!want && t[1].test(terrainPlace)) want = t[0]; });
    if (fit.some(function (x) { return x.sec.includes('（'); })) {
      if (/湿地|沼|滩涂|缓冲/.test(place)) want = '湿地';
      if (!want) want = Object.keys(COMPOUND_TERRAIN).find(function (key) { return COMPOUND_TERRAIN[key].test(terrainPlace); }) || null;
    }
    out.terrain = want;
    var pool = wildSection(fit, place, want);
    out.candCount = pool.length;
    pool.forEach(function (x) { x.w = RARE_W[x.b.rare] || 2; });

    var C = { n: cfg.wildN, cool: cfg.wildCool, key: 'coolW:' + scope() };
    var turn = turnNo();
    var recent = load(C.key, []).filter(function (r) { return r && r.t < turn; });
    var cooled = {}, lastT = {};
    recent.forEach(function (r) {
      if (turn - r.t < C.cool) cooled[r.id] = true;
      lastT[r.id] = Math.max(lastT[r.id] || 0, r.t);
    });
    var fresh = pool.filter(function (x) { return !cooled[x.id]; });
    var pick = weightedPick(fresh, C.n);
    if (pick.length < C.n) {
      var old = pool.filter(function (x) { return cooled[x.id]; });
      old.sort(function (a, b) { return (lastT[a.id] || 0) - (lastT[b.id] || 0); });
      pick = pick.concat(old.slice(0, C.n - pick.length));
    }
    out.cooledCount = Object.keys(cooled).length;
    if (!pick.length) { out.skip = '这一轮没抽到野外的兽'; return out; }
    save(C.key, recent.concat(pick.map(function (x) { return { id: x.id, t: turn }; })).slice(-400));

    var groups = [];
    pick.forEach(function (x) {
      var g = groups.filter(function (y) { return y.head === x.head; })[0];
      if (!g) { g = { head: x.head, intro: x.intro, secs: [] }; groups.push(g); }
      var s = g.secs.filter(function (y) { return y.name === x.sec; })[0];
      if (!s) { s = { name: x.sec, lines: [] }; g.secs.push(s); }
      s.lines.push(x.raw);
    });
    var block = groups.map(function (g) {
      return g.head + '\n' + (g.intro.length ? g.intro.join('\n') + '\n' : '') +
        g.secs.map(function (s) { return '【' + s.name + '】\n' + s.lines.join('\n'); }).join('\n');
    }).join('\n\n');
    if (userName()) block = block.replace(/\{\{user\}\}/gi, userName());

    var placed = false;
    msgs.forEach(function (m) {
      if (typeof m.content !== 'string') return;
      native.forEach(function (e) {
        var hit = entryRe(e).exec(m.content);
        if (!hit) return;
        m.content = m.content.slice(0, hit.index) + (placed ? '' : block) + m.content.slice(hit.index + hit[0].length);
        placed = true;
      });
      m.content = m.content.replace(/\n{3,}/g, '\n\n');
    });
    out.pick = pick.map(function (x) { return { name: x.name, stage: x.b.stage, sec: x.sec, rare: x.b.rare }; });
    out.block = block;
    out.injectedChars = block.length;
    return out;
  };

  H.pools = { draw: drawPools, kindCfg: kindCfg };
  H.wild = { parse: parseWild, draw: drawWild, seasonOf: SEASON_OF, weights: RARE_W };
  H.setRand = function (f) { rnd = f; };

  // ---------- UI 桥：接「凑热闹的gpt」在 2026-11-10 定的 window.P12UiState（version 2） ----------
  // 形状：{version:2, seq, scope, ready, fields}；fields 是当前完整快照（null／[] 表清空，缺键＝沿用上一份）。
  // seq 单调递增、同一个 seq 只处理一次；scope 严格相等（切聊天、换卡、删楼都对不上）就整份丢掉，不把别局的状态恢复进来。
  // 字段形状另有白名单（uiShape），对面送来什么类型都先过一遍；进度、命运不在表里。
  // ready=false 表示对方还没读到有效字段：这时退回钩子自己解析 <status> 的账本，不让空默认值盖住真账本。
  // 只认显示用的白名单；进度、命运不在这张表里，钩子也不读（05 16.3 / D24 定）。
  var UIS = { ver: 2, key: 'uistate', seq: -1, scope: null, ready: false, at: null, src: null, fields: null };
  var UI_KEYS = ['name', 'license', 'badges', 'rank', 'funds', 'fundsNum', 'injury', 'team', 'others', 'present',
    'favor', 'bag', 'schedule', 'messages', 'record', 'difficulty', 'scene', 'dexCount', 'moveDex'];
  var uiDirty = false;
  // scope 严格相等（2026-11-10 与 gpt 对齐，去掉双包含容错）：只认逐字相等的两种写法，都是「当前角色 | 本分支 id」。
  // 前者是 UI 发布器的写法，后者是钩子自己账本键的写法；不做包含匹配，免得切分支／切卡时把别局的快照认下来。
  var uiWant = function () {
    var c = st.currentCharacter || {};
    var who = String(c.uuid || c.name || 'card'), br = branchId();
    return [who + '|' + br, who + ':' + br];
  };
  var uiScopeOk = function (s) {
    if (s == null) return false;
    var t = String(s).trim(), w = uiWant();
    return t === w[0] || t === w[1];
  };
  // 字段形状白名单：不照抄对面送来的类型，逐个键取值——取不出形状的当「没给」（沿用上一份），
  // 显式 null 的数组当「清空」。数组封顶 60 条、字符串封顶 500 字，免得一份坏快照把手环撑坏。
  var uiTxt = function (x) { return x == null ? null : String(x).slice(0, 500); };
  var uiNum = function (x) { return x != null && isFinite(+x) ? +x : null; };
  var uiLst = function (a) {
    if (!Array.isArray(a)) return null;
    return a.slice(0, 60).filter(function (x) { return typeof x === 'string' && x.trim(); })
      .map(function (x) { return x.trim().slice(0, 80); });
  };
  var UI_ITEM = {
    team: { nick: 't', species: 't', stage: 't', where: 't', injury: 't', bondTier: 't', training: 't', bottleneck: 't',
      hp: 'n', fatigue: 'n', bond: 'n', growth: 'n', level: 'n', exp: 'n', expNeed: 'n', types: 'l', moves: 'l', storage: 'l' },
    present: { name: 't', note: 't' }, others: { name: 't', note: 't' },
    favor: { who: 't', text: 't' }, bag: { name: 't', qty: 'n' },
    schedule: { raw: 't', date: 't', time: 't', place: 't', what: 't', done: 'b' }, messages: { from: 't', text: 't' }
  };
  var UI_STR = ['license', 'badges', 'rank', 'funds', 'injury', 'difficulty'];
  var UI_NUM = ['fundsNum', 'dexCount', 'moveDex'];
  var UI_REC = ['徽章', '最高阶段', '招式图鉴', '结识', '足迹', '图鉴', '战绩', '羁绊信物'];
  var uiShape = function (f) {
    var out = {};
    if (Object.prototype.hasOwnProperty.call(f, 'name')) out.name = uiTxt(f.name);
    UI_STR.forEach(function (k) { if (Object.prototype.hasOwnProperty.call(f, k)) out[k] = uiTxt(f[k]); });
    UI_NUM.forEach(function (k) { if (Object.prototype.hasOwnProperty.call(f, k)) out[k] = uiNum(f[k]); });
    Object.keys(UI_ITEM).forEach(function (k) {
      if (!Object.prototype.hasOwnProperty.call(f, k)) return;
      var v = f[k];
      if (v === null) { out[k] = []; return; }   // 显式 null＝清空
      if (!Array.isArray(v)) return;             // 形状不对＝没给，沿用上一份
      var spec = UI_ITEM[k];
      out[k] = v.slice(0, 60).map(function (item) {
        if (typeof item === 'string') item = { name: item };   // 在场／随行允许直接写名字
        if (!item || typeof item !== 'object') return null;
        var o = {};
        Object.keys(spec).forEach(function (n) {
          var t = spec[n], x = item[n];
          if (t === 'b') { if (x !== undefined) o[n] = Boolean(x); }
          else o[n] = t === 'n' ? uiNum(x) : (t === 'l' ? uiLst(x) : uiTxt(x));
        });
        if (k === 'team') {
          if (typeof item.hasBall === 'boolean') o.hasBall = item.hasBall;
          if (o.hp != null && (o.hp < 0 || o.hp > 100)) o.hp = null;
          if (!item.bottleneck || o.bottleneck === 'false' || o.bottleneck === '0') o.bottleneck = null;
          if (!o.nick && !o.species) return null;
        }
        if (k === 'others' && (item.species || item.stage || item.hp != null || Array.isArray(item.moves))) {
          Object.keys(UI_ITEM.team).forEach(function (n) {
            if (item[n] === undefined) return;
            var t = UI_ITEM.team[n], x = item[n];
            o[n] = t === 'n' ? uiNum(x) : (t === 'l' ? uiLst(x) : uiTxt(x));
          });
          if (typeof item.hasBall === 'boolean') o.hasBall = item.hasBall;
          if (o.hp != null && (o.hp < 0 || o.hp > 100)) o.hp = null;
          if (!o.name) o.name = o.nick || o.species;
        }
        if ((k === 'present' || k === 'others') && !o.name) return null;
        if (k === 'bag' && !o.name) return null;
        if (k === 'favor' && !o.who && !o.text) return null;
        if (k === 'schedule' && !o.raw && !o.date && !o.what) return null;
        if (k === 'messages' && !o.text) return null;
        return o;
      }).filter(Boolean);
      if (k === 'messages' && window.P12InstantVars && window.P12InstantVars.uniqueMessages) out[k] = window.P12InstantVars.uniqueMessages(out[k]);
    });
    if (Object.prototype.hasOwnProperty.call(f, 'record')) {
      var r = f.record;
      if (r === null) out.record = null;
      else if (r && typeof r === 'object') {
        out.record = {};
        UI_REC.forEach(function (k) { if (r[k] != null) out.record[k] = uiTxt(r[k]); });
      }
    }
    if (Object.prototype.hasOwnProperty.call(f, 'scene')) {
      var sc = f.scene;
      if (sc === null) out.scene = null;
      else if (sc && typeof sc === 'object') {
        out.scene = { time: uiTxt(sc.time), slot: uiTxt(sc.slot), place: uiTxt(sc.place), type: uiTxt(sc.type),
          weather: uiTxt(sc.weather),
          y: uiNum(sc.y), m: uiNum(sc.m), d: uiNum(sc.d), h: uiNum(sc.h) };
        // 年／月／日不成形就不给日历用，退回读场景行；时辰超出 0–23 的丢掉。
        if (!(out.scene.y > 0 && out.scene.m >= 1 && out.scene.m <= 12 && out.scene.d >= 1 && out.scene.d <= 31)) {
          out.scene.y = out.scene.m = out.scene.d = null;
        }
        if (out.scene.h != null && (out.scene.h < 0 || out.scene.h > 23)) out.scene.h = null;
      }
    }
    return out;
  };
  var uiDrop = function (why) {
    UIS.fields = null; UIS.ready = false; UIS.src = why || 'drop'; uiDirty = true;
    try { save(UIS.key, { scope: UIS.scope, seq: UIS.seq, ready: false }); } catch (e) {}
  };
  var uiAdopt = function (o, how) {
    if (!o || typeof o !== 'object') return false;
    if (tplScope && tplScope !== scope()) syncTemplateScope();
    if (o.version != null && +o.version !== UIS.ver) { UIS.src = 'badver'; return false; }
    if (!uiScopeOk(o.scope)) return false;
    var seq = +o.seq, sc = String(o.scope).trim();
    if (UIS.src !== 'cache' && !o.forceRefresh && isFinite(seq) && seq <= UIS.seq && sc === String(UIS.scope)) return false; // 同一个 seq 只处理一次
    if (o.ready === false) {
      UIS.scope = sc; if (isFinite(seq)) UIS.seq = seq;
      uiDrop('notready'); return true;
    }
    var f = o.fields;
    if (!f || typeof f !== 'object') { UIS.src = 'nofields'; return false; }
    var prev = UIS.fields, out = uiShape(f);
    UI_KEYS.forEach(function (k) { if (!(k in out) && prev && prev[k] !== undefined) out[k] = prev[k]; });
    UIS.fields = out; UIS.ready = true; UIS.scope = sc;
    UIS.seq = isFinite(seq) ? seq : UIS.seq + 1; UIS.at = new Date().toLocaleTimeString();
    UIS.src = how || 'ui'; uiDirty = true;
    if (how === 'event' && tplScope === scope()) cacheTemplate();
    try { save(UIS.key, { scope: UIS.scope, seq: UIS.seq, at: UIS.at, fields: out }); } catch (e) {}
    return true;
  };
  var uiPull = function () {
    var seen = [];
    [window, window.parent, window.top].forEach(function (w) {
      var o = null;
      try { o = w && w.P12UiState; } catch (e) { o = null; }
      if (o && uiScopeOk(o.scope) && seen.indexOf(o) < 0) { seen.push(o); uiAdopt(o, 'window'); }
    });
  };
  var isTrustedFrame = function (srcWin) {
    if (!srcWin || srcWin === window) return true;
    try {
      var frames = document.querySelectorAll('iframe');
      for (var i = 0; i < frames.length; i++) {
        if (frames[i].contentWindow === srcWin) return true;
      }
    } catch (e) {}
    return false;
  };
  var uiEvent = function (ev) {
    if (window.P12SaveManager?.isImporting?.()) return;
    var d = ev && ev.detail;
    if (d && typeof d === 'object' && (d.version != null || d.fields)) { uiAdopt(d, 'event'); return; }
    var m = ev && ev.data;
    if (!m || typeof m !== 'object') return;
    if (ev && ev.type === 'message') {
      var orig = ev.origin;
      var sameOrigin = !orig || orig === window.location.origin;
      var trustedNull = orig === 'null' && isTrustedFrame(ev.source);
      if (!sameOrigin && !trustedNull) return;
    }
    if (m.p12UiState) { uiAdopt(m.p12UiState, 'message'); return; }
    if (m.type === 'p12-ui-state') uiAdopt(m.fields ? m : (m.detail || null), 'message');
  };
  try { window.addEventListener('p12-ui-state', uiEvent); window.addEventListener('message', uiEvent); } catch (e) {}
  // 刷新后先认缓存，但缓存必须同 scope；不同局的一律清成 notready。
  (function () {
    var c = load(UIS.key, null);
    if (!c) return;
    if (c.ready !== false && c.fields && uiScopeOk(c.scope)) {
      UIS.fields = c.fields; UIS.ready = true; UIS.scope = c.scope;
      UIS.seq = isFinite(+c.seq) ? +c.seq : -1; UIS.at = c.at || null; UIS.src = 'cache';
    } else { try { save(UIS.key, { scope: c.scope, seq: c.seq, ready: false }); } catch (e) {} }
  })();
  // 手环取数：UI 发布了就用它的整份快照，没有（或 ready=false、scope 不对）就退回钩子自己的账本。
  var viewState = function () {
    if (UIS.ready && UIS.fields && uiScopeOk(UIS.scope)) {
      var o = {}, f = UIS.fields;
      UI_KEYS.forEach(function (k) { o[k] = f[k]; });
      o.t = turnNo(); o.at = UIS.at || ''; o.fromUI = true;
      return o;
    }
    return H.state;
  };
  var viewSrc = function () { return UIS.ready ? 'ui' : 'ledger'; };
  H.uiBridge = {
    adopt: uiAdopt, pull: uiPull, drop: uiDrop, view: viewState, scopeOk: uiScopeOk,
    get: function () { return { ready: UIS.ready, src: UIS.src, seq: UIS.seq, scope: UIS.scope, at: UIS.at, fields: UIS.fields }; }
  };

  // ---------- 正文账本：每条 AI 回复落地后读（按轮次记账，回滚同传闻冷却） ----------
  // 只读自己 localStorage 里的东西，不往 RP-Hub 的对象里写。
  // ---------- 立绘：按物种名取图 ----------
  // 图不打包进卡，挂在图床上：清单是一份 JSON，形如 {version:1, at:"…", items:{"物种名":"https://…webp"}}。
  // 取不到清单、名字不在清单里、图加载失败，一律退回母版的色块占位（.p12-art 留空就是占位），不挡任何玩法。
  var SPR = { key: 'sprites', url: '', map: null, at: 0, loading: false, err: '', hit: 0, miss: 0 };
  var SPR_TTL = 3 * 24 * 3600 * 1000; // 清单三天内直接用缓存，过期再拉一次
  var sprUrl = function () { return String(cfg.spriteUrl || SPR.url || ''); };
  var sprName = function (s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); };
  // 只认 http(s)：清单是外部来的，别让 javascript: 之类的串进 background-image。
  var sprOkStr = function (u) { return typeof u === 'string' && /^https?:\/\/[^\s"'<>]+$/i.test(u.trim()); };
  // 人物／通用头像在清单里是对象（1a）：{type:'person',full,head,alias[]}、{type:'generic',set{}}。
  var sprIsPerson = function (v) { return !!v && typeof v === 'object' && v.type === 'person'; };
  var sprIsGeneric = function (v) { return !!v && typeof v === 'object' && v.type === 'generic'; };
  // sprOk 只判形状：http(s) 字符串，或 type 为 person/generic 的对象。异兽条目一条不动。
  var sprOk = function (u) { return sprOkStr(u) || sprIsPerson(u) || sprIsGeneric(u); };
  // 入清单前洗一遍：坏 URL 丢掉，人物对象至少留一条能用的图，别名统一成去空格的数组。
  var sprNorm = function (v) {
    if (typeof v === 'string') return sprOkStr(v) ? v.trim() : null;
    if (!v || typeof v !== 'object') return null;
    if (v.type === 'person' || v.kind === 'person' || (!v.type && (v.full || v.head))) {
      var p = { type: 'person' }, any = false;
      if (sprOkStr(v.full)) { p.full = v.full.trim(); any = true; }
      if (sprOkStr(v.head)) { p.head = v.head.trim(); any = true; }
      if (sprOkStr(v.creature)) { p.creature = v.creature.trim(); any = true; }
      else if (v.creature === true && p.full) { p.creature = p.full; }
      var al = Array.isArray(v.alias) ? v.alias : (typeof v.alias === 'string' ? [v.alias] : []);
      p.alias = al.concat(Array.isArray(v.aliases) ? v.aliases : []).map(sprName).filter(Boolean);
      if (v.gender) p.gender = v.gender;
      if (v.face && typeof v.face === 'object') p.face = { x: +v.face.x || 0, y: +v.face.y || 0, w: +v.face.w || 0 };
      return any ? p : null;
    }
    if (v.type === 'generic') {
      var s = v.set && typeof v.set === 'object' ? v.set : {}, t = {}, got = false;
      Object.keys(s).forEach(function (k) {
        var key = sprName(k);
        if (!key || !sprOkStr(s[k])) return;
        t[key] = s[k].trim(); got = true;
      });
      // full：同一套 key 的全身竖图（832×1216），只在浮层用；没有就退回 set
      var f = v.full && typeof v.full === 'object' ? v.full : {}, f2 = {};
      Object.keys(f).forEach(function (k) {
        var key = sprName(k);
        if (!key || !sprOkStr(f[k])) return;
        f2[key] = f[k].trim();
      });
      return got ? { type: 'generic', set: t, full: f2 } : null;
    }
    return null;
  };
  var activeViews = { batBrief: null, wilds: [], tames: [] };
  var notifyArtRefresh = function () {
    try {
      (batView || window.P12BattleView)?.refreshArtwork?.();
    } catch (e) {}
    try {
      if (activeViews.batBrief && typeof activeViews.batBrief.refreshArtwork === 'function') activeViews.batBrief.refreshArtwork();
    } catch (e) {}
    ['wilds', 'tames'].forEach(function (k) {
      activeViews[k] = (activeViews[k] || []).filter(function (inst) {
        if (!inst || (inst.host && !inst.host.isConnected)) return false;
        try { if (typeof inst.refreshArtwork === 'function') inst.refreshArtwork(); } catch (e) {}
        return true;
      });
    });
  };
  var sprSet = function (o) {
    if (!o || typeof o !== 'object' || !o.items || typeof o.items !== 'object') return false;
    var m = {}, n = 0;
    Object.keys(o.items).forEach(function (k) {
      var name = sprName(k), v = sprNorm(o.items[k]);
      if (!name || !v) return;
      m[name] = v; n++;
    });
    SPR.map = m; SPR.at = Date.now(); SPR.cachedUrl = sprUrl(); SPR.err = '';
    try { save(SPR.key, { url: SPR.cachedUrl, at: SPR.at, items: m }); } catch (e) {}
    if (n > 0) broadcastArtRefresh();
    return n > 0;
  };
  // 属性位／对战／图鉴取异兽：普通字符串直接返回；普通人类返回 null（防 [object Object]）；人形异兽（如 AI 娘带 creature 字段）返回其异兽立绘，并支持别名查找。
  var sprGet = function (s) {
    var k = sprName(s);
    if (!k || !SPR.map) return null;
    if (Object.prototype.hasOwnProperty.call(SPR.map, k)) {
      var v = SPR.map[k];
      if (typeof v === 'string') return v;
      if (sprIsPerson(v) && typeof v.creature === 'string') return v.creature;
      return null;
    }
    var hit = null;
    Object.keys(SPR.map).some(function (key) {
      var it = SPR.map[key];
      if (sprIsPerson(it) && typeof it.creature === 'string' && it.alias && it.alias.indexOf(k) >= 0) { hit = it.creature; return true; }
      return false;
    });
    return hit;
  };
  // 通用 NPC 剧情自动换装与自定义外观读取（委托给单一真相源 window.P12Wardrobe）
  var readNpcWardrobeCfg = function () {
    try {
      var colonScope = typeof scope === 'function' ? scope() : '';
      var c0 = st && st.currentCharacter;
      var cid = (c0 && (c0.uuid || c0.name)) || 'card';
      var pipeScope = cid + '|' + (typeof branchId === 'function' ? branchId() : 'main');
      var cand = [];
      [pipeScope, colonScope].forEach(function (sk) {
        if (!sk) return;
        try {
          var raw = localStorage.getItem('p12_hero_cfg:' + sk);
          var parsed = raw ? JSON.parse(raw) : null;
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) cand.push(parsed);
        } catch (e) {}
      });
      if (cand.length === 1) return cand[0];
      if (cand.length >= 2) return ((Number(cand[1].updatedAt) || 0) > (Number(cand[0].updatedAt) || 0)) ? cand[1] : cand[0];
    } catch (e) {}
    return {};
  };
  // Prose also calls the wardrobe directly. Install the same policy for both paths.
  var wardrobe = window.P12Wardrobe;
  if (wardrobe && !wardrobe.__p12OfficialOnly) {
    window.P12Wardrobe = Object.assign({}, wardrobe, {
      __p12OfficialOnly: true,
      resolveEffective: function (name, kind, opts) {
        var who = wardrobe.findChar(name), cfg = opts && opts.cfg;
        if (!who || !cfg) return wardrobe.resolveEffective(name, kind, opts);
        var bucket = cfg.wardrobe && cfg.wardrobe[who.id];
        var safe = Object.assign({}, cfg, { customCelesteUrl: '' });
        if (bucket) {
          safe.wardrobe = Object.assign({}, cfg.wardrobe);
          safe.wardrobe[who.id] = Object.assign({}, bucket, { customUrl: '', customCelesteUrl: '' });
        }
        return wardrobe.resolveEffective(name, kind, Object.assign({}, opts, { cfg: safe }));
      }
    });
  }
  var officialPerson = function (k) {
    if (!k || !SPR.map) return null;
    var v = Object.prototype.hasOwnProperty.call(SPR.map, k) ? SPR.map[k] : null;
    if (sprIsPerson(v)) return v;
    return Object.values(SPR.map).find(function (it) {
      return sprIsPerson(it) && it.alias && it.alias.indexOf(k) >= 0;
    }) || null;
  };

  function broadcastArtRefresh() {
    uiDirty = true;
    notifyArtRefresh();
    try {
      if (window.P12ProseV7?.refresh) window.P12ProseV7.refresh();
      else if (typeof prosePaint === 'function') prosePaint();
      // Older prose builds refresh already-mounted wardrobe images only.
      document.querySelectorAll('img[data-p12-av-who]').forEach(function (img) {
        var who = img.dataset.p12AvWho;
        if (!who || window.P12Wardrobe?.findChar(who)) return;
        var url = avatarOf(who, '', 'head')?.url;
        if (url) img.src = url;
        else img.removeAttribute('src');
      });
    } catch (_) {}
    function signal(target) {
      try {
        target.dispatchEvent(new target.CustomEvent('p12-custom-art-changed', { detail: { scope: uiWant()[0] } }));
      } catch (_) {}
    }
    signal(window);
    document.querySelectorAll?.('iframe').forEach(function (frame) { signal(frame.contentWindow); });
  }

  var isHongHuaLingFavorName = function (n) { return /^(?:红花玲|Hong Hualing)$/i.test(String(n || '').trim()); };
  var customArt = window.P12CustomArt = (function () {
    var MAX_SPECIES = 200, MAX_CONTACTS = 5;
    var prefix = 'p12_custom_art:';
    var own = function (map, key) { return Object.prototype.hasOwnProperty.call(map, key); };
    function isValidArtUrl(url) {
      if (typeof url !== 'string' || url.length > 2048 || !/^https?:\/\/[^/?#\\]/i.test(url) ||
          /[\s<>"'\x00-\x1f\\]/.test(url)) return false;
      try { return typeof URL !== 'function' || !!new URL(url).hostname; } catch (_) { return false; }
    }
    function hasOfficialSpecies(name) { return !!sprGet(name); }
    function hasOfficialPerson(name) {
      var k = sprName(name);
      return !!(isHongHuaLingFavorName(k) || window.P12Wardrobe?.findChar(k) || officialPerson(k));
    }
    function read(key) {
      try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (_) { return {}; }
    }
    function openingContacts() {
      var names = new Set();
      function add(value) {
        var name = sprName(typeof value === 'string' ? value : value?.name);
        if (name && name !== '未填写') names.add(name);
      }
      // Only the registration message is authoritative. Later dialogue and favor lists are not.
      var opening = (st.chatHistory || []).find(function (m) { return m?.role === 'user'; });
      var text = String(opening?.content || '');
      var pattern = /\[旧识(?:\d+)?(?:\]|[|｜])\s*([^\r\n|｜\]]+)/g, match;
      while ((match = pattern.exec(text))) add(match[1]);
      if (!opening || !text.includes('[旧识')) {
        var reg = read('wt_reg_form_v1');
        var cfg = readNpcWardrobeCfg();
        var contacts = cfg.contacts || (uiScopeOk(reg.scope) && reg.contacts);
        if (Array.isArray(contacts)) contacts.forEach(add);
      }
      return names;
    }
    function validKey(key) {
      return !!key && !(key in Object.prototype) && !/[\x00-\x1f]/.test(key);
    }
    function sanitize(obj) {
      var data = { v: 1, species: {}, beasts: {}, contacts: {}, updatedAt: Number(obj?.updatedAt) || 0 };
      for (var group of ['species', 'beasts', 'contacts']) {
        var map = obj?.[group];
        if (!map || typeof map !== 'object' || Array.isArray(map)) continue;
        var count = 0;
        for (var key of Object.keys(map)) {
          var name = sprName(key);
          if (!validKey(name) || !isValidArtUrl(map[key])) continue;
          data[group][name] = map[key];
          count++;
          if ((group === 'species' && count >= MAX_SPECIES) || (group === 'contacts' && count >= MAX_CONTACTS)) break;
        }
      }
      return data;
    }
    // A single redraw can look up hundreds of images. Reparse only when the stored
    // string or scope changes, including edits made by a same-origin iframe.
    var cachedKey, cachedRaw, cachedData;
    function snapshot(target) {
      var key = prefix + (target || uiWant()[0]), raw;
      try { raw = localStorage.getItem(key); } catch (_) { return sanitize(null); }
      if (key !== cachedKey || raw !== cachedRaw) {
        var parsed;
        try { parsed = JSON.parse(raw); } catch (_) {}
        cachedData = sanitize(parsed);
        cachedKey = key;
        cachedRaw = raw;
      }
      return cachedData;
    }
    function getAll(target) {
      var data = snapshot(target);
      return { ...data, species: { ...data.species }, beasts: { ...data.beasts }, contacts: { ...data.contacts } };
    }
    function write(data, target) {
      data.updatedAt = Date.now();
      try { localStorage.setItem(prefix + target, JSON.stringify(data)); } catch (_) { return false; }
      if (target === uiWant()[0]) broadcastArtRefresh();
      return true;
    }
    function change(group, key, url, remove) {
      var name = sprName(key), target = uiWant()[0];
      if (!validKey(name) || (!remove && !isValidArtUrl(url))) return false;
      var data = getAll(target), map = data[group];
      if (remove) {
        delete map[name];
        if (group === 'beasts') {
          for (var sk of uiWant()) {
            var k = 'p12_hero_cfg:' + sk, cfg = read(k);
            if (cfg.beastCustomArt && own(cfg.beastCustomArt, name)) {
              delete cfg.beastCustomArt[name];
              try { localStorage.setItem(k, JSON.stringify(cfg)); } catch (_) { return false; }
            }
          }
        }
      } else {
        if (group === 'species' && (hasOfficialSpecies(name) || (!own(map, name) && Object.keys(map).length >= MAX_SPECIES))) return false;
        if (group === 'contacts' && (hasOfficialPerson(name) || !openingContacts().has(name) ||
            (!own(map, name) && Object.keys(map).length >= MAX_CONTACTS))) return false;
        map[name] = url;
      }
      return write(data, target);
    }
    function resolveSpecies(name) {
      var key = sprName(name);
      if (!validKey(key) || hasOfficialSpecies(key)) return null;
      return snapshot().species[key] || null;
    }
    function resolveContact(name) {
      var key = sprName(name);
      if (!validKey(key)) return null;
      var url = snapshot().contacts[key];
      return url && !hasOfficialPerson(key) && openingContacts().has(key) ? url : null;
    }
    function resolveBeastIndividual(owned) {
      if (!owned) return null;
      psSyncScope();
      var key = psKeyOf(owned), species = sprName(owned.species);
      var beasts = snapshot().beasts, legacy = readNpcWardrobeCfg().beastCustomArt || {};
      var keys = [sprName(key), species];
      for (var map of [beasts, legacy]) {
        for (var k of keys) {
          if (!validKey(k) || !own(map, k)) continue;
          var url = typeof map[k] === 'string' ? map[k] : map[k]?.url;
          if (isValidArtUrl(url)) return url;
        }
      }
      var cached = PSS.over[key]?.url;
      return isValidArtUrl(cached) ? cached : null;
    }
    function resolveBeast(species, owned) {
      var key = sprName(species);
      return resolveBeastIndividual(owned) || sprGet(key) || (validKey(key) && snapshot().species[key]) || null;
    }
    function exportScope() {
      var data = getAll();
      var legacy = readNpcWardrobeCfg().beastCustomArt || {};
      for (var key of Object.keys(legacy)) {
        var url = typeof legacy[key] === 'string' ? legacy[key] : legacy[key]?.url;
        if (validKey(key) && !own(data.beasts, key) && isValidArtUrl(url)) data.beasts[key] = url;
      }
      for (var name of Object.keys(data.contacts)) if (!resolveContact(name)) delete data.contacts[name];
      for (var sp of Object.keys(data.species)) if (hasOfficialSpecies(sp)) delete data.species[sp];
      return { species: data.species, beasts: data.beasts, contacts: data.contacts };
    }
    function importScope(obj, target) {
      target = target || uiWant()[0];
      var data = sanitize(obj);
      for (var sp of Object.keys(data.species)) if (hasOfficialSpecies(sp)) delete data.species[sp];
      var allowed = target === uiWant()[0] ? openingContacts() : null;
      for (var name of Object.keys(data.contacts)) {
        if (hasOfficialPerson(name) || (allowed && !allowed.has(name))) delete data.contacts[name];
      }
      return write(data, target);
    }
    return {
      MAX_SPECIES, MAX_CONTACTS, isValidArtUrl, getAll, exportScope, importScope,
      hasOfficialSpecies, hasOfficialPerson, resolveSpecies, resolveContact, resolveBeast, resolveBeastIndividual,
      setSpecies: (key, url) => change('species', key, url),
      setBeast: (key, url) => change('beasts', key, url),
      setContact: (key, url) => change('contacts', key, url),
      removeSpecies: key => change('species', key, null, true),
      removeBeast: key => change('beasts', key, null, true),
      removeContact: key => change('contacts', key, null, true)
    };
  })();
  var spriteForDisplay = function (name) { return customArt.resolveBeast(name); };
  var readWardrobeOverride = function (name, kd, floorOpts) {
    try {
      var W = window.P12Wardrobe;
      if (!W || !W.findChar(name)) return null;
      var cfg = readNpcWardrobeCfg();
      var hist = (st && Array.isArray(st.chatHistory)) ? st.chatHistory : [];
      var liveNote = '';
      try {
        var curPres = (window.P12UiState && window.P12UiState.ready && window.P12UiState.fields && window.P12UiState.fields.present)
          || (state && state.present) || [];
        if (Array.isArray(curPres)) {
          for (var pi = 0; pi < curPres.length; pi++) {
            var it = curPres[pi];
            var nm = typeof it === 'string' ? it : (it && it.name);
            if (nm && W.findChar(nm) === W.findChar(name)) { liveNote = String((it && it.note) || ''); break; }
          }
        }
      } catch (e) {}
      var res = W.resolveEffective(name, kd, Object.assign({ history: hist, cfg: cfg, livePresentNote: liveNote }, floorOpts || {}));
      return res && res.url ? res.url : null;
    } catch (e) {}
    return null;
  };
  // 人物立绘：先查通用衣橱覆盖（支持按楼层自动换装与手动锁定），再按名字/alias 查主清单；kind 只认 head|full。
  var personGet = function (s, kind, floorOpts) {
    var k = sprName(s), kd = kind === 'full' ? 'full' : 'head';
    if (!k) return null;
    var ov = readWardrobeOverride(k, kd, floorOpts);
    if (ov) return ov;
    var v = officialPerson(k);
    return v ? v[kd] || v.full || v.head || null : customArt.resolveContact(k);
  };
  // 通用头像（路人）：_npc.set[key]，key 缺了退回 unknown，unknown 也没有就 null（占位）。
  var genericGet = function (key, kind) {
    var g = SPR.map && SPR.map._npc;
    if (!sprIsGeneric(g)) return null;
    var k = sprName(key) || 'unknown';
    if (kind === 'full') {
      var fm = g.full || {};
      if (typeof fm[k] === 'string') return fm[k];
      if (typeof fm.unknown === 'string') return fm.unknown;
    }
    var set = g.set || {};
    if (typeof set[k] === 'string') return set[k];
    return typeof set.unknown === 'string' ? set.unknown : null;
  };
  // 通用头像底圈色相：名字 trim+NFC → FNV-1a 32 位 → %8（8 个固定色相，只给底圈上色）。
  var sprHues = [0, 30, 55, 140, 185, 215, 265, 320];
  var sprHash = function (s) {
    var str = sprName(s);
    if (str.normalize) { try { str = str.normalize('NFC'); } catch (e) {} }
    var h = 0x811c9dc5, i;
    for (i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return h >>> 0;
  };
  var sprHue = function (s) { return sprHues[sprHash(s) % sprHues.length]; };
  // 装钩子时先用缓存，再按需拉一次；拉不动就用缓存（断网也能玩，只是新上传的图看不到）。
  var sprBoot = function () {
    var c = load(SPR.key, null), curUrl = sprUrl(), urlChanged = false;
    if (c && c.items && typeof c.items === 'object') {
      SPR.map = {}; SPR.at = +c.at || 0; SPR.cachedUrl = c.url || '';
      if (curUrl && c.url && c.url !== curUrl) urlChanged = true;
      Object.keys(c.items).forEach(function (k) { var v = sprNorm(c.items[k]); if (v) SPR.map[k] = v; });
    }
    sprRefresh(urlChanged);
  };
  var sprRefresh = function (force) {
    if (SPR.loading) return;
    if (!force && SPR.at && (Date.now() - SPR.at) < SPR_TTL) return;
    var u = sprUrl();
    if (!u || !window || typeof window.fetch !== 'function') return;
    SPR.loading = true;
    var p;
    try { p = window.fetch(u, { method: 'GET' }); } catch (e) { SPR.loading = false; SPR.err = String(e && e.message || e); return; }
    Promise.resolve(p).then(function (r) {
      if (!r || !r.ok) throw new Error('HTTP ' + (r && r.status));
      return r.json();
    }).then(function (j) {
      if (sprSet(j)) uiDirty = true; // 清单到了就重画一次，别等下一次开抽屉
    }).catch(function (e) {
      SPR.err = String(e && e.message || e);
    }).then(function () { SPR.loading = false; });
  };
  // 队伍卡／图鉴行上的立绘：拿到图就用图，拿不到返回空串，交给母版的占位。
  var sprArt = function (s) {
    var u = spriteForDisplay(s);
    if (!u) { SPR.miss++; return ''; }
    SPR.hit++;
    return ' style="background-image:url(\'' + esc(u) + '\')"';
  };
  H.sprites = {
    items: function () { return SPR.map; },
    boot: sprBoot, refresh: sprRefresh, set: sprSet, get: spriteForDisplay, art: sprArt,
    personGet: personGet, genericGet: genericGet, hue: sprHue, hash: sprHash,
    isPerson: sprIsPerson, isGeneric: sprIsGeneric, ok: sprOk,
    url: sprUrl, count: function () { return SPR.map ? Object.keys(SPR.map).length : 0; },
    state: function () { return { url: sprUrl(), at: SPR.at, count: H.sprites.count(), loading: SPR.loading, err: SPR.err, hit: SPR.hit, miss: SPR.miss }; }
  };

  // ---------- 人物头像选图（2c/2e）：判定交给 hook/person-avatar.js，这里只接线 ----------
  // build-hook.mjs 会把 person-avatar.js / dialog-speaker.js 排在 p12hook.js 前面一起注入；
  // 两个模块都没装时，这里退化成「专属立绘 → unknown 剪影」，颜色仍按名字哈希，页面不破图。
  var PA = function () { return (window.P12PersonAvatar || null); };
  var DS = function () { return (window.P12DialogSpeaker || null); };
  var headOf = function (n) { var s = sprName(n); return s ? s.slice(0, 1) : ''; };
  var PM = { sig: '', map: {}, roleMap: {} };
  var parsePersonMetaSnippet = function (text) {
    var head = String(text || '').slice(0, 280);
    var g = head.match(/性别[：:]\s*([男女])/);
    var a = head.match(/年龄[：:]\s*([^\r\n。；｜|]{1,22})/);
    var ageStr = '';
    if (a) {
      var rawA = String(a[1] || '').trim();
      var numM = rawA.match(/(\d{1,3}|[一二两三四五六七八九十]{1,3})\s*(?:周?岁)?/);
      var kwM = rawA.match(/(儿童|少年|少女|青年|中年|老年|老人)/);
      if (numM && /^\d+$/.test(numM[1])) ageStr = numM[1] + '岁';
      else if (kwM) ageStr = kwM[1];
      else if (numM) ageStr = numM[1] + '岁';
    }
    var out = [];
    if (g) out.push(g[1]);
    if (ageStr) out.push(ageStr);
    return out.join('、');
  };
  var parsePersonRoleSnippet = function (text) {
    var head = String(text || '').slice(0, 420);
    var idM = head.match(/身份[：:]\s*([^\r\n。]+)/);
    var spM = head.match(/物种[：:]\s*([^\r\n。]+)/);
    var out = [];
    if (idM && idM[1].trim()) out.push(idM[1].trim());
    if (spM && spM[1].trim()) out.push(spM[1].trim());
    return out.join('；');
  };
  var rebuildPersonMeta = function () {
    var wi = (st && Array.isArray(st.worldInfo)) ? st.worldInfo : [];
    var ch = (st && Array.isArray(st.chatHistory)) ? st.chatHistory : [];
    var lastCh = ch.length ? ch[ch.length - 1] : null;
    var sig = wi.length + '|' + ch.length + '|' + (lastCh ? String(lastCh.content || '').length : 0) + '|' + ((wi[0] && wi[0].comment) || '');
    if (sig === PM.sig) return PM.map;
    var map = {}, roleMap = {};
    var put = function (nm, meta) {
      var k = sprName(nm);
      if (!k || !meta) return;
      if (!map[k] || (/[男女]/.test(meta) && !/[男女]/.test(map[k]))) map[k] = meta;
    };
    var putRole = function (nm, role) {
      var k = sprName(nm);
      if (!k || !role) return;
      if (!roleMap[k] || role.length > roleMap[k].length) roleMap[k] = role;
    };
    for (var i = 0; i < wi.length; i++) {
      var e = wi[i];
      if (!e || e.enabled === false || !e.content) continue;
      var rawComment = String(e.comment || '');
      if (/^(?:简·)?(?:来访|生活|事件|任务|委托|规则|系统|开局|索引|年历|总纲)/.test(rawComment)) continue;
      var cname = rawComment.replace(/^简·/, '').trim();
      if (!cname) continue;
      var od = Number(e.order) || 0;
      var isPersonBand = (od >= 4000000 && od < 4700000);
      var role = parsePersonRoleSnippet(e.content);
      if (role && (isPersonBand || /(?:姓名|名字)[：:]/.test(String(e.content).slice(0, 260)))) {
        putRole(cname, role);
      }
      var al = String(e.content).slice(0, 260).match(/常用名[：:]\s*([^\r\n。；]+)/);
      if (role && al) {
        al[1].split(/[、，,]/).forEach(function (alias) { putRole(alias.trim(), role); });
      }
      if (!isPersonBand && !role) continue;
      var meta = parsePersonMetaSnippet(e.content);
      if (!meta) continue;
      put(cname, meta);
      if (al) {
        al[1].split(/[、，,]/).forEach(function (alias) { put(alias.trim(), meta); });
      }
    }
    for (var ci = 0; ci < ch.length; ci++) {
      var m = ch[ci];
      if (!m || typeof m.content !== 'string') continue;
      if (m.role === 'user' && m.content.indexOf('[姓名]') >= 0) {
        var nmM = m.content.match(/\[姓名\]\s*([^\r\n]+)/);
        var sxM = m.content.match(/\[性别\]\s*([男女])/);
        var agM = m.content.match(/\[年龄\]\s*([^\r\n]{1,16})/);
        if (nmM) {
          var regNm = nmM[1].trim();
          var rParts = [];
          if (sxM) rParts.push(sxM[1]);
          if (agM) {
            var ag = agM[1].trim();
            if (/^\d{1,3}$/.test(ag)) rParts.push(ag + '岁');
            else if (ag && ag !== '未填写') rParts.push(ag);
          }
          if (rParts.length) put(regNm, rParts.join('、'));
        }
      }
    }
    for (var ri = Math.max(0, ch.length - 4); ri < ch.length; ri++) {
      var rm = ch[ri];
      if (!rm || rm.role !== 'assistant' || typeof rm.content !== 'string') continue;
      var rBlk = rm.content.match(/<roster>([\s\S]*?)<\/roster>/i);
      if (!rBlk) continue;
      rBlk[1].split(/\r?\n/).forEach(function (line) {
        var cols = line.split(/[｜|]/);
        if (cols.length < 2) return;
        var rName = cols[0].trim();
        var bodyDesc = cols.slice(1).join('｜').replace(/｜?对你的称呼[\s\S]*$/, '').trim();
        if (rName && bodyDesc) put(rName, bodyDesc);
      });
    }
    PM = { sig: sig, map: map, roleMap: roleMap };
    return map;
  };
  var personMeta = function (name) {
    var k = sprName(name);
    if (!k) return '';
    var map = rebuildPersonMeta();
    return map[k] || '';
  };
  var personRole = function (name) {
    var k = sprName(name);
    if (!k) return '';
    rebuildPersonMeta();
    return PM.roleMap[k] || '';
  };
  var avatarOf = function (name, note, kind, floorOpts) {
    var kd = kind === 'full' ? 'full' : 'head';
    var pGet = floorOpts ? function (n, k2) { return personGet(n, k2, floorOpts); } : personGet;
    var hue = sprHue(name);
    var m = PA();
    var meta = personMeta(name);
    var mergedNote = [note != null ? String(note).trim() : '', meta].filter(Boolean).join('｜');
    if (m && typeof m.selectAvatar === 'function') {
      try {
        var r = m.selectAvatar(sprName(name), mergedNote,
          { kind: kd, personGet: pGet, genericGet: genericGet, hue: sprHue });
        if (r && typeof r === 'object') {
          if (r.hue == null) r.hue = hue;
          if (r.url == null && r.key) r.url = genericGet(r.key, kd);
          if (r.type === 'person') {
            var ovFull = pGet(name, 'full');
            if (ovFull) r.fullUrl = ovFull;
          }
          // 路人浮层要 2:3 竖图：有 full 档就用 full，没有才用 512 头像顶着
          if (kd === 'full' && r.key && r.type !== 'person') {
            var f = genericGet(r.key, 'full');
            if (f) r.url = f;
          }
          return r;
        }
      } catch (e) { H.paErr = String(e && e.message || e); }
    }
    var u = personGet(name, kd);
    if (u) return { name: sprName(name), kind: 'person', key: '', url: u, hue: hue };
    u = genericGet('unknown', kd);
    return { name: sprName(name), kind: 'generic', key: 'unknown', url: u, hue: hue };
  };
  var avStyle = function (a) {
    var hue = (a && a.hue != null) ? a.hue : 215, u = a && a.url ? String(a.url) : '';
    return '--hue:' + hue + (u ? ';background-image:url(' + "'" + esc(u) + "'" + ')' : '');
  };
  var avHtml = function (a, cls, name) {
    var u = a && a.url ? String(a.url) : '';
    return '<span class="' + cls + (u ? '' : ' is-empty') + '" style="' + avStyle(a) + '" aria-hidden="true">' +
      (u ? '' : esc(headOf(name))) + '</span>';
  };

  var LED_MAX = 40;
  var scopeK = function (kind) { return kind + ':' + scope(); };
  var hash32 = function (s) { var h = 5381, i = s.length; while (i) { h = ((h << 5) + h + s.charCodeAt(--i)) | 0; } return (h >>> 0).toString(36); };
  var turnOf = function (h, idx) { var n = 0; for (var i = 0; i <= idx; i++) { if (h[i] && h[i].role === 'user') n++; } return n; };
  // 只留比本轮早的记录：重新生成同一轮、删楼后被删掉的那几轮，都撤掉（和传闻冷却一个规矩）。
  var pruneT = function (list, turn) { return (list || []).filter(function (r) { return r && r.t < turn; }); };

  // <图鉴>物种名｜属性/属性｜阶段｜一句外观｜发现地：国家·省·城市·地点</图鉴>（05 2.11）
  var cardOf = function (body) {
    var p = String(body || '').replace(/\s+/g, ' ').split(/[｜|]/).map(function (x) { return x.trim(); }).filter(Boolean);
    if (!p.length || !p[0]) return null;
    var o = { name: p[0] };
    p.slice(1).forEach(function (x) {
      var loc = x.match(/^发现地[:：]?\s*(.*)$/);
      if (loc) { o.place = loc[1].trim(); return; }
      if (!o.types && (/属性$/.test(x) || (window.P12CreatureArt && window.P12CreatureArt.typeIds[x]) || /^[^\s\/]{1,4}(\/[^\s\/]{1,4})+$/.test(x))) {
        o.types = x.replace(/属性/g, '').split('/').map(function (y) { return y.trim(); }).filter(Boolean); return;
      }
      if (!o.stage && /(期|体)$/.test(x) && x.length <= 6) { o.stage = x; return; }
      o.look = (o.look ? o.look + ' ' : '') + x;
    });
    // 形状校验：名字要像物种名，且除名字外至少还有一栏；正文里顺口提到 <图鉴> 不会被当卡。
    if (!/^[\u4e00-\u9fa5A-Za-z0-9·\-]{1,12}$/.test(o.name)) return null;
    if (!o.types && !o.stage && !o.place && !o.look) return null;
    return o;
  };
  var parseCards = function (text) {
    var bodies = [], m;
    // 先收有结尾标签的，再从剩下的里收「只写了开头、没写 </图鉴>」的
    var rest = String(text || '').replace(/<图鉴>([\s\S]*?)<\/图鉴>/g, function (_, body) { bodies.push(body); return ' '; });
    var ro = /<图鉴>([^\n]*)/g;
    while ((m = ro.exec(rest))) bodies.push(m[1]);
    return bodies.map(cardOf).filter(Boolean);
  };

  var snapshot = function (f, turn, at, extra) {
    return {
      t: turn, at: at, scene: f.scene || null,
      name: f.name || null, license: f.license || null, badges: f.badges || null, rank: f.rank || null,
      funds: f.funds || null, fundsNum: f.fundsNum == null ? null : f.fundsNum,
      injury: f.injury || null,          // 驯兽师本人伤势（异兽的伤势在各兽行上）
      team: (f.team || []).map(function (b) {
        return {
          nick: b.nick, species: b.species, stage: b.stage, types: b.types || [], hp: b.hp, where: b.where,
          injury: b.injury || null, fatigue: b.fatigue, bond: b.bond, bondTier: b.bondTier || null,
          growth: b.growth, training: b.training || null, moves: b.moves || [], storage: b.storage || [],
          // 等级/经验/瓶颈必须一起进账本，否则手环队伍页和引擎都读不到（2026-11-14 接线时补）
          level: b.level == null ? null : b.level, exp: b.exp == null ? null : b.exp,
          expNeed: b.expNeed == null ? null : b.expNeed, bottleneck: !!b.bottleneck
        };
      }),
      // 在场/随行保留 {name, note}：在场卡要显示备注；老代码读 x.name || x，两种形状都认
      present: (f.present || []).map(function (x) { return x && typeof x === 'object' ? { name: x.name || '', note: x.note || null } : { name: String(x == null ? '' : x), note: null }; }).filter(function (x) { return x.name; }),
      others: (f.others || []).map(function (x) { return x && typeof x === 'object' ? { name: x.name || '', note: x.note || null } : { name: String(x == null ? '' : x), note: null }; }).filter(function (x) { return x.name; }),
      favor: (f.favor || []).map(function (x) { return x && typeof x === 'object' ? { who: String(x.who || ''), text: String(x.text || '') } : String(x || ''); }),
      bag: f.bag || [], schedule: f.schedule || [], messages: f.messages || [],
      record: f.record || null, dexCount: f.dexCount == null ? null : f.dexCount, moveDex: f.moveDex == null ? null : f.moveDex,
      difficulty: f.difficulty || null, progress: f.progress || null, fate: f.fate || null,
      missing: extra.missing || [], warnings: extra.warnings || []
    };
  };

  var tplScope = '', trackedTpl = null, tplSnapshot = '';
  var cacheTemplate = function () {
    if (!trackedTpl || !tplScope || tplScope !== scope()) return;
    var iv = window.P12InstantVars;
    if (iv && iv.stampLogs && !st.isGenerating) iv.stampLogs(st, trackedTpl);
    var json = JSON.stringify({ variableState: trackedTpl.variableState || {}, changeLog: trackedTpl.changeLog || [] });
    if (json === tplSnapshot) return;
    tplSnapshot = json;
    save('tplState:' + tplScope, JSON.parse(json));
  };
  var syncTemplateScope = function () {
    var sc = scope(), iv = window.P12InstantVars;
    var tpl = iv && iv.findTemplate ? iv.findTemplate(st) : null;
    if (tplScope === sc && tpl === trackedTpl) return;
    // The host may already have rebound the same object to the next branch.
    if (tplScope && sc !== tplScope) {
      if (tplSnapshot) save('tplState:' + tplScope, JSON.parse(tplSnapshot));
      UIS.seq = -1; UIS.scope = null; uiDrop('scope');
    }
    trackedTpl = tpl; tplScope = sc; tplSnapshot = '';
    if (tpl && tpl.variableState && tpl.variableState.name) {
      uiAdopt({ scope: sc, fields: tpl.variableState, seq: 0 }, 'cache');
    }
    cacheTemplate();
  };
  var rollbackTemplate = function (turn, rec, opts) {
    var iv = window.P12InstantVars;
    if (!iv || !iv.rollbackToTurn || !trackedTpl) return;
    iv.rollbackToTurn(st, turn, rec || {}, opts);
    UIS.fields = null;
    uiAdopt({ scope: scope(), fields: trackedTpl.variableState, ready: !!trackedTpl.variableState.name,
      seq: UIS.seq + 1, forceRefresh: true }, 'rollback');
    cacheTemplate();
  };

  var lastSeenTurn = 0;
  var lastHistLen = 0;
  var lastAiIdx = -1;
  var lastAiId = '';
  var lastAiHash = '', lastAiVersion = '';
  var versionOf = function (m, i) {
    var iv = window.P12InstantVars;
    return m && iv && iv.messageVersion ? iv.messageVersion(m, i) : '';
  };
  var ingSig = '';
  var ingScope = '';
  var ingest = function (force) {
    if (!H.alive) return null;
    syncTemplateScope();
    batSyncScope();
    if (!PARSER) return null;
    var h = st.chatHistory || [];
    // 换了分支／角色：手上的 H.state 属于上一局，先从新 scope 自己的账本里捡回最后一条，绝不跨局沿用。
    var sc = scope();
    if (sc !== ingScope) {
      ingScope = sc;
      var mine = load(scopeK('led'), []) || [];
      H.state = mine.length ? mine[mine.length - 1] : null;
      lastSeenTurn = H.state ? H.state.t : 0;
      lastHistLen = h.length;
      lastAiIdx = -1;
      for (var k0 = h.length - 1; k0 >= 0; k0--) {
        if (h[k0] && h[k0].role === 'assistant' && typeof h[k0].content === 'string' && h[k0].content) { lastAiIdx = k0; break; }
      }
      lastAiVersion = versionOf(h[lastAiIdx], lastAiIdx);
      lastAiId = lastAiIdx >= 0 ? String(h[lastAiIdx].id || '') : '';
      lastAiHash = lastAiIdx >= 0 ? hash32(h[lastAiIdx].content) : '';
      H.dex = load(scopeK('dex'), []) || [];
      ingSig = '';
    }
    var idx = -1;
    for (var i = h.length - 1; i >= 0; i--) {
      if (h[i] && h[i].role === 'assistant' && typeof h[i].content === 'string' && h[i].content) { idx = i; break; }
    }
    var curAiId = idx >= 0 ? String(h[idx].id || '') : '';
    var curAiHash = idx >= 0 ? hash32(h[idx].content) : '';
    var turn = turnNo();
    var sameIdRegen = (turn === lastSeenTurn && idx >= 0 && idx === lastAiIdx && lastAiHash && curAiHash !== lastAiHash);
    var idChangedSameTurn = (turn === lastSeenTurn && lastAiIdx >= 0 && idx === lastAiIdx && lastAiId && curAiId && curAiId !== lastAiId);
    var deleted = turn < lastSeenTurn
      || h.length < lastHistLen
      || (turn === lastSeenTurn && lastAiIdx >= 0 && idx < lastAiIdx)
      || idChangedSameTurn
      || sameIdRegen;
    var effTurn = idx >= 0 ? turnOf(h, idx) : 0;
    lastSeenTurn = turn;
    lastHistLen = h.length;
    lastAiIdx = idx;
    var previousVersion = lastAiVersion;
    lastAiVersion = versionOf(h[idx], idx);
    lastAiId = curAiId;
    lastAiHash = curAiHash;
    if (deleted) {
      ['cool:', 'coolE:', 'coolN:', 'coolW:'].forEach(function (prefix) {
        save(prefix + sc, pruneT(load(prefix + sc, []), effTurn));
      });
      var replacedSameTurn = sameIdRegen || idChangedSameTurn;
      var kept = (load(scopeK('led'), []) || []).filter(function (x) {
        return replacedSameTurn ? x.t < effTurn : x.t <= effTurn;
      });
      H.state = kept[kept.length - 1] || null;
      save(scopeK('led'), kept);
      // 删楼或同轮重Roll时，若旧战局与当前最新 AI 回复不再匹配，立即清理残留战局与悬浮钮
      if (BAT && BAT.key && window.P12BattleParse) {
        var curLastMsg = idx >= 0 ? h[idx] : null;
        var curKey = curLastMsg ? window.P12BattleParse.keyOf(curLastMsg) : null;
        if (!curKey || curKey !== BAT.key) {
          BAT = batRecord({ key: null, state: null, opened: false, before: null });
          batSave();
          try { if (batView && batView.close) batView.close(); } catch (e) {}
          var oldEnt = document.getElementById && document.getElementById('p12-battle-entry');
          if (oldEnt) oldEnt.remove();
        }
      }
      ingSig = '';
    }
    if (idx < 0) {
      if (deleted) {
        save(scopeK('dex'), []);
        H.dex = [];
        rollbackTemplate(effTurn, H.state, { inclusive: true });
      }
      return null;
    }
    var raw = h[idx].content, txt = bodyText(raw);
    var sig = scope() + '|' + h.length + '|' + (h[idx].id || '') + '|' + raw.length + '|' + curAiHash;
    if (!force && sig === ingSig) { cacheTemplate(); return H.state; }
    ingSig = sig;
    if (!deleted) cacheTemplate();

    var thisT = effTurn, at = new Date().toLocaleTimeString();
    var r = PARSER.parse(txt);
    // 还没开始玩（开头 PV / 开场消息）：读不出 <status> 就不记账，免得手环停在一堆空记录上。
    if (turn === 0 && !r.ok) {
      save(scopeK('led'), []);
      save(scopeK('dex'), []);
      H.state = null; H.dex = [];
      if (deleted) rollbackTemplate(effTurn, null, replacedSameTurn ? { replacedVersion: previousVersion } : undefined);
      return null;
    }
    var list = pruneT(load(scopeK('led'), []), turn).filter(function (x) { return x.t !== thisT; });
    var rec;
    if (r.ok) {
      rec = snapshot(r.fields, thisT, at, { missing: r.missing, warnings: r.warnings });
    } else {
      // 读不出来：保留上一次读到的有效状态，标「未同步」，绝不编值（05 2.7 原则）。
      var prevList = load(scopeK('led'), []);
      var prev = H.state || prevList[prevList.length - 1];
      rec = prev ? JSON.parse(JSON.stringify(prev)) : { t: thisT };
      rec.t = thisT; rec.at = at; rec.stale = true;
      rec.missing = r.missing || [];
      rec.warnings = (r.warnings || []).concat(['这一条 <status> 没读出来，手环停在上一次读到的值']);
    }
    list.push(rec);
    list = list.slice(-LED_MAX);
    save(scopeK('led'), list);
    H.state = list[list.length - 1];
    if (deleted) rollbackTemplate(effTurn, rec, replacedSameTurn ? { replacedVersion: previousVersion } : undefined);

    // 图鉴卡：删楼撤掉被删那几轮；同一轮重生成时整轮重记。
    var cards = parseCards(txt);
    var dex = (load(scopeK('dex'), []) || []).filter(function (c) { return c && c.name && c.t < turn; })
      .filter(function (c) { return c.t !== thisT; });
    cards.forEach(function (c) { c.t = thisT; c.at = at; dex.push(c); });
    var seenName = {};
    dex = dex.filter(function (c) { if (seenName[c.name]) return false; seenName[c.name] = 1; return true; }); // 同名只认第一次定的
    dex.sort(function (a, b) { return a.t - b.t; });
    save(scopeK('dex'), dex.slice(-600));
    H.dex = dex;

    // 账本和 <status> 对不上时以 <status> 为准（05 16.3 第 4 条）：只报差异，显示照状态栏。
    if (r.ok && rec.dexCount != null) {
      rec.dexCards = dex.length;
      if (dex.length !== rec.dexCount) {
        rec.dexMismatch = '状态栏【履历】图鉴 ' + rec.dexCount + ' 张，钩子账本 ' + dex.length + ' 张；按 05 16.3 第 4 条以状态栏为准';
      }
    }
    // 真骰：这一轮的骰子结果记进本轮账本（跟着轮次走，删楼/重生成一起撤），再拿去和正文核对
    if (H.pendingRoll && H.pendingRoll.t === thisT && (!H.pendingRoll.scope || H.pendingRoll.scope === sc)) {
      rec.roll = H.pendingRoll;
      rec.roll.check = checkRoll(txt, rec.roll);
      H.pendingRoll = null;
    } else if (H.pendingRoll && (H.pendingRoll.t < thisT || (H.pendingRoll.scope && H.pendingRoll.scope !== sc))) {
      H.pendingRoll = null; // 换轮或切分支了，上一轮的骰子作废
    }
    H.logStatus = H.logStatus || [];
    H.logStatus.unshift({ t: thisT, at: at, ok: !!r.ok, cards: cards.length, stale: !!rec.stale });
    H.logStatus = H.logStatus.slice(0, 20);
    return rec;
  };

  // ---------- 图鉴卡注入：正文点名、世界书没有这个条目时补卡 ----------
  var worldHas = function (name) {
    if (!name) return true;
    var ents = st.worldInfo || [];
    for (var i = 0; i < ents.length; i++) {
      var e = ents[i]; if (!e || e.enabled === false) continue;
      if (String(e.comment || '').indexOf(name) >= 0) return true;
      var keys = e.keys || [];
      for (var k = 0; k < keys.length; k++) { if (String(keys[k]).indexOf(name) >= 0) return true; }
      var c = typeof e.content === 'string' ? e.content : '';
      // 只认「图鉴条」的痕迹；野外池那种 `名（阶段）：…` 一行不算条目，照 05 2.11 仍要补卡
      if (c.indexOf('<图鉴>' + name) >= 0 || c.indexOf(name + '｜') >= 0) return true;
    }
    return false;
  };
  var INJ_CARDS = 3, INJ_CHARS = 600;
  var doDex = function (body, rec) {
    var msgs = body.messages || [];
    var dex = load(scopeK('dex'), []);
    rec.dexCount = dex.length;
    if (!dex.length) { rec.dexSkip = '账本里还没有图鉴卡'; return; }
    // 只看最近几条非系统消息；正文里的场景行/状态栏/图鉴块本身不算「点名」
    var text = '';
    for (var i = Math.max(0, msgs.length - 6); i < msgs.length; i++) {
      var m = msgs[i];
      if (!m || m.role === 'system') continue;
      text += '\n' + msgBody(m).replace(/<status>[\s\S]*?<\/status>/gi, ' ').replace(/<图鉴>[\s\S]*?(<\/图鉴>|$)/gi, ' ');
    }
    var want = dex.filter(function (c) { return text.indexOf(c.name) >= 0 && !worldHas(c.name); });
    rec.dexSeen = want.length;
    if (!want.length) { rec.dexSkip = '正文没有点名缺条目的物种'; return; }
    var lines = [], chars = 0;
    for (var j = 0; j < want.length && lines.length < INJ_CARDS; j++) {
      var c = want[j];
      var s = c.name + '｜' + (c.types && c.types.length ? c.types.join('/') + '属性' : '属性未定') + '｜' +
        (c.stage || '阶段未定') + (c.look ? '｜' + c.look : '') + (c.place ? '｜发现地：' + c.place : '');
      if (chars + s.length > INJ_CHARS) break;
      lines.push(s); chars += s.length + 1;
    }
    if (!lines.length) { rec.dexSkip = '这一轮补的卡加起来超过 600 字，先不补'; return null; }
    // 不直接写进请求：交给 applyInj 统一按注入预算决定留几条（05 第十三节第 4 条）
    return { kind: 'dex', head: '[本局图鉴·本局已定，照此写，不要再改]', items: lines, min: 1 };
  };

  // ---------- 手环日历：世界年历 + 【日程】 ----------
  var KINDS = {
    match: { c: '#e0674f', n: '赛事' }, eco: { c: '#5eead4', n: '生态' },
    fest: { c: '#c4b5fd', n: '节日' }, appt: { c: '#fbbf24', n: '约定' }
  };
  var calendarCountry = function (place) {
    var chain = String(place || '').split('·').map(function (s) { return s.trim(); }).filter(Boolean);
    var first = chain[0] || '';
    var hasOwn = Object.prototype.hasOwnProperty;
    var aliases = Object.assign(Object.create(null), {
      china: '中国', cn: '中国',
      japan: '日本', jp: '日本',
      korea: '韩国', 'south korea': '韩国', kr: '韩国',
      iceland: '冰岛',
      usa: '美国', us: '美国', 'united states': '美国',
      uk: '英国', britain: '英国', 'great britain': '英国', 'united kingdom': '英国',
      '英格兰': '英国', '苏格兰': '英国', '苏格兰低地': '英国', '苏格兰高地': '英国', '威尔士': '英国', '北爱尔兰': '英国', '不列颠': '英国',
      canada: '加拿大', france: '法国',
      '法兰西': '法国', '法兰西岛': '法国', '普罗旺斯': '法国', '普罗旺斯与蓝色海岸': '法国', '普罗旺斯-阿尔卑斯-蓝色海岸': '法国', '布列塔尼': '法国', '诺曼底': '法国', '勃艮第': '法国', '阿尔萨斯': '法国', '洛林': '法国', '新阿基坦': '法国', '奥克西塔尼': '法国', '奥弗涅-罗讷-阿尔卑斯': '法国', '大东部': '法国',
      germany: '德国', italy: '意大利', russia: '俄罗斯',
      brazil: '巴西', india: '印度', australia: '澳大利亚', '澳洲': '澳大利亚', mexico: '墨西哥',
      argentina: '阿根廷', turkey: '土耳其', egypt: '埃及', 'south africa': '南非', nigeria: '尼日利亚',
      spain: '西班牙', switzerland: '瑞士', norway: '挪威', sweden: '瑞典', finland: '芬兰',
      denmark: '丹麦', netherlands: '荷兰', belgium: '比利时', greece: '希腊', portugal: '葡萄牙',
      'new zealand': '新西兰', singapore: '新加坡', thailand: '泰国', vietnam: '越南', ireland: '爱尔兰'
    });
    if (/^(?:中国|日本|韩国|冰岛|美国|英国|加拿大|法国|德国|意大利|俄罗斯|巴西|印度|澳大利亚|墨西哥|阿根廷|土耳其|埃及|南非|尼日利亚|西班牙|瑞士|挪威|瑞典|芬兰|丹麦|荷兰|比利时|希腊|葡萄牙|新西兰|新加坡|泰国|越南|爱尔兰)$/.test(first)) {
      return first;
    }
    var lowFirst = first.toLowerCase();
    if (hasOwn.call(aliases, lowFirst)) return aliases[lowFirst];
    var strong = new Set();
    var US_STATES = /^(?:加州|(?:阿拉巴马|阿拉斯加|亚利桑那|阿肯色|加利福尼亚|科罗拉多|康涅狄格|特拉华|佛罗里达|佐治亚|乔治亚|夏威夷|爱达荷|伊利诺伊|印第安纳|艾奥瓦|爱荷华|堪萨斯|肯塔基|路易斯安那|缅因|马里兰|马萨诸塞|密歇根|明尼苏达|密西西比|密苏里|蒙大拿|内布拉斯加|内华达|新罕布什尔|新泽西|新墨西哥|纽约|北卡罗来纳|北达科他|俄亥俄|俄克拉荷马|俄勒冈|宾夕法尼亚|罗德岛|南卡罗来纳|南达科他|田纳西|得克萨斯|德克萨斯|犹他|佛蒙特|弗吉尼亚|华盛顿|西弗吉尼亚|威斯康星|怀俄明)州?|麻省)$/;
    var CA_PROVS = /^(?:安大略|魁北克|不列颠哥伦比亚|卑诗|阿尔伯塔|亚伯达|艾伯塔|曼尼托巴|马尼托巴|萨斯喀彻温|新斯科舍|新斯科细亚|诺瓦斯科舍|新不伦瑞克|纽宾士域|纽芬兰与拉布拉多|纽芬兰和拉布拉多|纽芬兰|爱德华王子岛|育空|西北地区|努纳武特)省?$/;
    var FR_DEPTS = /^(?:巴黎|上塞纳|塞纳-圣但尼|马恩河谷|塞纳-马恩|伊夫林|埃松|瓦兹河谷|马恩|上马恩|阿登|奥布|默兹|摩泽尔|默尔特-摩泽尔|孚日|下莱茵|上莱茵|罗讷|安|阿列|阿尔代什|康塔尔|德龙|伊泽尔|卢瓦尔|上卢瓦尔|多姆山|萨瓦|上萨瓦|罗讷河口|上普罗旺斯阿尔卑斯|上阿尔卑斯|滨海阿尔卑斯|瓦尔|沃克吕兹|吉伦特|夏朗德|滨海夏朗德|科雷兹|克勒兹|多尔多涅|朗德|洛特-加龙|大西洋比利牛斯|德塞夫勒|维埃纳|上维埃纳|上加龙|阿列日|奥德|阿韦龙|加尔|热尔|埃罗|洛特|洛泽尔|上比利牛斯|东比利牛斯|塔恩|塔恩-加龙|伊勒-维莱讷|阿摩尔滨海|菲尼斯泰尔|莫尔比昂|芒什|卡尔瓦多斯|厄尔|奥恩|滨海塞纳|科多尔|杜|汝拉|涅夫勒|上索恩|索恩-卢瓦尔|约讷|贝尔福地区|谢尔|厄尔-卢瓦|安德尔|安德尔-卢瓦尔|卢瓦-谢尔|卢瓦雷|卢瓦尔-大西洋|曼恩-卢瓦尔|马耶讷|萨尔特|旺代|北方|加来海峡|埃纳|瓦兹|索姆|南科西嘉|上科西嘉)省$/;
    var cities = {
      '中国': /^(?:北京|上海|杭州|广州|深圳|南京|苏州|成都|重庆|武汉|天津|西安|香港|澳门|黄石市|河北|山西|辽宁|吉林|黑龙江|江苏|浙江|安徽|福建|江西|山东|河南|湖北|湖南|广东|海南|四川|贵州|云南|陕西|甘肃|青海|台湾|内蒙古|广西|西藏|宁夏|新疆)(?:省|市|区|自治区)?$/,
      '日本': /^(?:东京|大阪|京都|札幌|函馆|北海道|福冈|横滨|仙台|名古屋|那霸|冲绳|广岛|长崎|福岛)[市府都县]?$/,
      '韩国': /^(?:首尔|釜山|大邱|仁川|济州|江陵|坡州|大田|庆州|全州|安东)(?:市|道|特别自治道)?$/,
      '美国': /^(?:(?:华盛顿(?!州)(?:特区|市|区)?)|(?:黄石(?!市)(?:国家公园|公园|火山)?)|(?:(?:阿灵顿|诺福克|纽约|曼哈顿|布鲁克林|布朗克斯|洛杉矶|好莱坞|比佛利山|芝加哥|休斯顿|休斯敦|奥斯汀|新奥尔良|法国区|迈阿密|西雅图|华盛顿州|拉斯维加斯|旧金山|硅谷|圣何塞|波士顿|马萨诸塞|塞勒姆|底特律|阿尔伯克基|罗斯威尔|三一核试验场|拉皮德城|大峡谷|安克雷奇|费尔班克斯|檀香山|丹佛)(?:市|州|区)?))$/,
      '英国': /^(?:英格兰|苏格兰|苏格兰低地|苏格兰高地|威尔士|北爱尔兰|不列颠|伦敦|伦敦东区|威斯敏斯特|伦敦城|白教堂|卡姆登|贝克街|国王十字|伦敦塔|大英博物馆|泰晤士|泰晤士河|布鲁姆斯伯里|钟塔学院|钟塔魔导学院|朴茨茅斯|多佛|多佛白崖|布莱顿|坎特伯雷|格林尼治|爱丁堡|皇家一英里|格拉斯哥|因弗内斯|尼斯湖|斯凯岛|卡迪夫|斯诺登尼亚|曼彻斯特|曼城|利物浦|默西|默西码头|牛津|康河|巴斯|达特穆尔|巨石阵|威尔特|阿瓦隆|布里斯托|普利茅斯|贝尔法斯特|巨人之路|约克|利兹|伯明翰|塞拉菲尔德|温斯凯尔|坎布里亚)(?:郡|市|区|城|港|湾|岛|山|湖|河)?$/,
      '法国': /^(?:法国(?!区)|法兰西|高卢|法兰西岛|巴黎|凡尔赛|拉丁区|巴黎左岸|塞纳左岸|玛黑区|蒙马特|香榭丽舍|拉德芳斯|圣但尼|巴黎地下墓穴|巴黎圣母院|巴黎歌剧院|卢浮宫|埃菲尔铁塔|凯旋门|罗兰·加洛斯|塞纳河|普罗旺斯|普罗旺斯与蓝色海岸|普罗旺斯-阿尔卑斯-蓝色海岸|蓝色海岸|蔚蓝海岸|马赛|马赛旧港|戛纳|(?<!因弗)尼斯(?!湖|馆)|阿维尼翁|格拉斯|塔拉斯孔|奥弗涅|奥弗涅-罗讷-阿尔卑斯|罗讷|罗讷河|里昂|霞慕尼|勃朗峰|格勒诺布尔|上萨瓦|法国阿尔卑斯|新阿基坦|波尔多|勃艮第|比亚里茨|梅多克|奥克西塔尼|图卢兹|卡尔卡松|卢尔德|热沃当|洛泽尔|大东部|斯特拉斯堡|阿尔萨斯|洛林|凡尔登|凡尔登红区|兰斯|马其诺|布列塔尼|圣马洛|雷恩|卡尔纳克|卢西尼昂|普瓦图|诺曼底|卡昂|鲁昂|圣米歇尔山|拉阿格)(?:大区|省|市|区|镇|村|港|湾|岛|山|河)?$/
    };
    // 省略国家名时，先识别中/日/韩/美（含全美 50 州有/无后缀及加州，绝不误伤韩国济州/庆州/坡州/全州），再识别加拿大省或其他外国 XX省/XX州（放行法国二级省），最后落英法同名城
    if (chain.some(function (part) { return US_STATES.test(part); })) strong.add('美国');
    ['中国', '日本', '韩国', '美国'].forEach(function (country) {
      if (chain.some(function (part) { return part === country || cities[country].test(part); })) strong.add(country);
    });
    if (strong.size === 1) return strong.values().next().value;
    if (!strong.size && chain.some(function (part) { return CA_PROVS.test(part) || (/(?:省|州)$/.test(part) && !FR_DEPTS.test(part)); })) return first;
    ['英国', '法国'].forEach(function (country) {
      if (chain.some(function (part) { return part === country || cities[country].test(part); })) strong.add(country);
    });
    if (strong.size === 1) return strong.values().next().value;
    var countries = new Set(strong);
    if (chain.some(function (part) { return /^剑桥(?:郡|市|区|城)?$/.test(part); })) countries.add('英国');
    var index = window.P12_PULSE_INDEX;
    if (index && Array.isArray(index.items)) index.items.forEach(function (item) {
      if ((item.cities || []).some(function (city) { return city !== '全国' && chain.includes(city); })) countries.add(item.country);
    });
    return countries.size === 1 ? countries.values().next().value : first;
  };
  var yearEntry = function () {
    var place = UIS.ready && UIS.fields && UIS.fields.scene && UIS.fields.scene.place;
    var scene = !place && parseScene(st.chatHistory || []);
    var country = place || scene ? calendarCountry(String(place || scene.chain.join('·'))) : '中国';
    if (!country) return null;
    var ents = [].concat(st.worldInfo || [], (st.currentCharacter && st.currentCharacter.worldInfo) || []);
    var fallback = null;
    for (var i = 0; i < ents.length; i++) {
      var e = ents[i];
      if (!e || e.enabled === false || e.disabled === true || e.disable === true) continue;
      if (String(e.comment || e.name || '').includes('世界年历·' + country)) return e;
      if (!fallback && country === '中国' && (Number(e.order) === 1004050 || Number(e.insertion_order) === 1004050)) fallback = e;
    }
    return fallback;
  };
  var parseYear = function (txt) {
    var out = [];
    String(txt || '').split(/\r?\n/).forEach(function (line) {
      var p = line.trim().split(/[｜|]/).map(function (x) { return x.trim(); });
      if (p.length < 5) return;
      var kind = /^赛事$/.test(p[1]) ? 'match' : /^生态$/.test(p[1]) ? 'eco' : /^节日$/.test(p[1]) ? 'fest' : null;
      if (!kind) return;
      var e = { kind: kind, title: p[2], place: p[3], how: p[4], win: /窗口/.test(p[4]) };
      if (/^全年/.test(p[0])) { e.all = true; e.sm = 1; e.sd = 1; e.em = 12; e.ed = 31; }
      else {
        var m = p[0].match(/^(\d{1,2})-(\d{1,2})(?:~(\d{1,2})-(\d{1,2}))?$/);
        if (!m) return;
        e.sm = +m[1]; e.sd = +m[2]; e.em = m[3] ? +m[3] : +m[1]; e.ed = m[4] ? +m[4] : +m[2];
      }
      out.push(e);
    });
    return out;
  };
  var scheduleEvents = function () {
    var s = H.state;
    if (!s || !s.schedule) return [];
    return s.schedule.filter(function (x) { return x && x.date; }).map(function (x) {
      var p = String(x.date).split('-').map(Number); // 03-16 或 2026-03-16
      var m = p.length >= 3 ? p[1] : p[0], d = p.length >= 3 ? p[2] : p[1];
      return {
        kind: 'appt', title: x.what || x.raw || '', place: x.place || '', how: '日程',
        sm: m, sd: d, em: m, ed: d, time: x.time || null
      };
    });
  };
  var calEvents = function () { var year = yearEntry(); return parseYear(year && year.content).concat(scheduleEvents()); };
  var inRange = function (e, m, d) {
    if (e.all) return true;
    var a = e.sm * 100 + e.sd, b = e.em * 100 + e.ed, x = m * 100 + d;
    return a <= b ? (x >= a && x <= b) : (x >= a || x <= b);
  };
  // 日历的「今天」只认最近一条场景行；没有日期就返回 null，不拿现实日期顶上。
  var sceneDate = function () {
    // UI 桥给了拆好的年/月/日就先用它（scene.y/m/d），没有照旧读聊天里的场景行。
    var us = UIS.ready && UIS.fields && UIS.fields.scene;
    if (us && +us.y > 0 && +us.m > 0 && +us.d > 0) return { y: +us.y, m: +us.m, d: +us.d };
    var h = st.chatHistory || [];
    for (var i = h.length - 1; i >= 0; i--) {
      var m = h[i];
      if (!m || m.role === 'system' || typeof m.content !== 'string' || !m.content) continue;
      var hit = msgBody(m).match(/\[场景[|｜]\s*(\d{4})-(\d{1,2})-(\d{1,2})/);
      if (hit) return { y: +hit[1], m: +hit[2], d: +hit[3] };
    }
    return null;
  };
  var daysIn = function (y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); };
  var dnum = function (y, m, d) { return Math.round(Date.UTC(y, m - 1, d) / 864e5); };

  H.ingest = ingest;
  H.cal = { year: yearEntry, events: calEvents, parse: parseYear, inRange: inRange, card: cardOf, parseCards: parseCards, sceneDate: sceneDate };

  // ---------- 年历「窗口」掷日子（D14 ③，05 8.1） ----------
  // 定法写「窗口」的行，具体哪天由钩子在同一年里掷一次，之后固定不变（同一年不会天天换日子）；
  // AI 一旦把这一天写进【日程】，就以 AI 的为准（05 8.1：AI 定下后写进【日程】或快讯）。
  var dayNum = function (y, m, d) { return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
  var dayOf = function (n) { var t = new Date(n * 864e5); return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate() }; };
  var winRange = function (e, y) {
    var a = dayNum(y, e.sm, e.sd), b = dayNum(y, e.em, e.ed);
    if (b < a) b = dayNum(y + 1, e.em, e.ed);   // 跨年窗口，如 12-20~02-28
    return [a, b];
  };
  // 跨年窗口取离今天最近的那一次（一月的场景要看上一年十二月开始的那一段）
  var winRangeAt = function (e, now) {
    var today = dayNum(now.y, now.m, now.d);
    var best = null, bestD = Infinity;
    [now.y - 1, now.y].forEach(function (y) {
      var r = winRange(e, y);
      var dist = (r[0] <= today && today <= r[1]) ? 0 : Math.min(Math.abs(r[0] - today), Math.abs(r[1] - today));
      if (dist < bestD) { bestD = dist; best = r; }
    });
    return best;
  };
  // 种子取「标题＋窗口开始那年」：删楼、重生成、重开浏览器都是同一天，不会来回跳。
  var winRoll = function (e, now) {
    if (!e || e.all || !e.win) return null;
    var r = winRangeAt(e, now), span = r[1] - r[0] + 1, seedY = dayOf(r[0]).y;
    var n = span <= 1 ? r[0] : r[0] + (parseInt(hash32(e.title + '|' + seedY), 36) % span);
    var day = dayOf(n);
    day.days = n - dayNum(now.y, now.m, now.d);
    return day;
  };
  var near = function (days) { return days > 180 ? days - 365 : (days < -180 ? days + 365 : days); };
  // AI 已经写进【日程】的那一天（先按事由、找不到再按地点对）
  // 事由两边都写得不一样（「看钱塘江大潮」对「钱塘江大潮（农历八月十八前后）」），所以比二字重叠，不比整串。
  var share2 = function (a, b) {
    var A = String(a || '').replace(/[（）()，。、·｜\s]/g, ''), B = String(b || '').replace(/[（）()，。、·｜\s]/g, '');
    if (!A || !B) return false;
    var hit = 0, seen = {};
    for (var i = 0; i < A.length - 1; i++) {
      var g = A.slice(i, i + 2);
      if (seen[g]) continue; seen[g] = 1;
      if (B.indexOf(g) >= 0) hit++;
    }
    return hit >= 2;
  };
  var schedHit = function (e) {
    var list = (H.state && H.state.schedule) || [];
    for (var i = 0; i < list.length; i++) {
      var x = list[i];
      if (!x || !x.date) continue;
      var p = String(x.date).split('-').map(Number);
      var m = p.length >= 3 ? p[1] : p[0], d = p.length >= 3 ? p[2] : p[1];
      if (!inRange(e, m, d)) continue;
      var w = String(x.what || ''), tail = String(e.place || '').split('·').pop();
      if (share2(w, e.title)) return { m: m, d: d };
      if (tail && String(x.place || '').indexOf(tail) >= 0 && w.length >= 2) return { m: m, d: d };
    }
    return null;
  };
  var windowDays = function (opt) {
    opt = opt || {};
    var now = sceneDate(), out = [];
    if (!now) return out; // 没有场景日期就不掷窗口日，别按现实日期算
    calEvents().forEach(function (e) {
      if (!e.win || e.all) return;
      var ai = schedHit(e), roll = winRoll(e, now);
      if (!roll && !ai) return;
      var days = ai ? near(dayNum(now.y, ai.m, ai.d) - dayNum(now.y, now.m, now.d)) : roll.days;
      var day = ai || roll;
      if (opt.within != null && (days > opt.within || days < (opt.from == null ? -opt.within : opt.from))) return;
      out.push({ title: e.title, kind: e.kind, place: e.place, m: day.m, d: day.d, days: days, by: ai ? 'AI' : '钩子' });
    });
    out.sort(function (a, b) { return a.days - b.days; });
    return out;
  };
  // 注入给 AI：只报两周内（或刚过几天的），已经由 AI 定下的不重复报。
  var doCal = function (rec) {
    if (!sceneDate()) { rec.calWin = []; rec.calSkip = '还没读到场景行，窗口日先不掷'; return null; }
    var list = windowDays({ within: 14 });
    rec.calWin = list;
    if (!list.length) { rec.calSkip = '两周内没有窗口日'; return null; }
    // 只报还没到的（今天算还没到）：已经过掉的窗口日不再提，免得 AI 去补写一个已经过去的约定
    var items = list.filter(function (x) { return x.by === '钩子' && x.days >= 0; }).slice(0, 3).map(function (x) {
      return x.title + '｜' + KINDS[x.kind].n + '｜' + x.place + '｜定在 ' + pad2(x.m) + '-' + pad2(x.d) +
        (x.days > 0 ? '（还有 ' + x.days + ' 天）' : x.days === 0 ? '（就是今天）' : '（已过 ' + (-x.days) + ' 天）');
    });
    if (!items.length) { rec.calSkip = '两周内没有还没到的窗口日（已经写进【日程】的不重复报）'; return null; }
    return { kind: 'cal', head: '[年历·窗口日]（具体哪天由钩子在窗口里掷，照这个写进【日程】或快讯，不要改日子）', items: items, min: 1 };
  };

  // ---------- 日期差 / 离开多久（D14 ④，05 8.2 重逢推演） ----------
  // 每读完一条回复记一笔：第几轮、场景行写的是哪一天、在哪、跟谁同场。日期只认场景行；
  // 场景行没写日期就整条不记——不拿现实日期顶上，免得把真实时间混进世界时间。
  var dateOf = function (t) {
    var m = String(t || '').match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? (m[1] + '-' + m[2] + '-' + m[3]) : null;
  };
  // 日期、地点、同场的人，正文账本（led）里本来就每轮记着——这里直接拿来用，
  // 不另开一份账本，回滚规矩（只留 t < 本轮）也就自动跟着走。
  var whereList = function (uptoTurn) {
    return (load(scopeK('led'), []) || []).filter(function (r) {
      return r && r.scene && dateOf(r.scene.time) && (uptoTurn == null || r.t < uptoTurn);
    }).map(function (r) {
      return { t: r.t, date: dateOf(r.scene.time), place: r.scene.place || null, present: (r.present || []).slice(0, 12) };
    });
  };
  var daysBetween = function (a, b) {
    var pa = String(a).split('-').map(Number), pb = String(b).split('-').map(Number);
    return dayNum(pb[0], pb[1], pb[2]) - dayNum(pa[0], pa[1], pa[2]);
  };
  var timeDiffs = function () {
    var s = H.state;
    if (!s || !s.scene) return { skip: '还没有场景行' };
    var date = dateOf(s.scene.time);
    if (!date) return { skip: '场景行没写日期，不算天数差' };
    var list = whereList(s.t);
    var people = [], seen = {};
    (s.present || []).forEach(function (x) {
      var name = x && (x.name || x);
      if (!name || seen[name]) return;
      for (var i = list.length - 1; i >= 0; i--) {
        var matched = (list[i].present || []).some(function (p) { return (p && typeof p === 'object' ? p.name : p) === name; });
        if (!matched) continue;
        var d = daysBetween(list[i].date, date);
        if (d >= 1) { seen[name] = 1; people.push({ name: name, date: list[i].date, days: d }); }
        break;
      }
    });
    people.sort(function (a, b) { return b.days - a.days; });
    // 回到一个地方：找上一条「同一个城市、但不是脚下这个地点」的记录
    var dp = String(s.scene.place || ''), city = dp.split('·').slice(0, 3).join('·'), back = null;
    if (dp) for (var j = list.length - 1; j >= 0; j--) {
      var p = String(list[j].place || '');
      if (!p || p === dp) continue;
      if (!(p.indexOf(city) === 0 || dp.indexOf(p) === 0)) continue;
      back = { place: city, date: list[j].date, days: daysBetween(list[j].date, date) };
      break;
    }
    return { date: date, people: people, back: back, place: dp || null };
  };
  var doTime = function (rec) {
    var d = timeDiffs();
    rec.time = d;
    if (d.skip) { rec.timeSkip = d.skip; return null; }
    var items = [];
    d.people.slice(0, 4).forEach(function (x) {
      items.push(x.name + '：上次同场 ' + x.date.slice(5) + '，隔 ' + x.days + ' 天');
    });
    if (d.back && d.back.days >= 1) items.push('回到 ' + d.back.place + '：上次在这 ' + d.back.date.slice(5) + '，隔 ' + d.back.days + ' 天');
    if (!items.length) { rec.timeSkip = '没有可算的日期差（第一次见面 / 第一次来这里）'; return null; }
    return { kind: 'time', head: '[重逢·时间差]（天数照这个算，不要自己编；隔得久就写出变化）', items: items, min: 2 };
  };

  // ---------- 注入统计（仅统计，不设上限；沈辰 2026-11-15 定：本卡不设字数与条数上限，一条都不裁） ----------
  // 这个请求里到底注入了哪些条目：RP-Hub 的注入格式是「[条目名]\n正文」（data-services.js:755），
  // 先把请求里所有「整行就是 [名]」的标签扫一遍装进表，再拿条目名去查——
  // 不跑两千多条正文正则，也不对每个条目各扫一遍正文。
  var presentList = function (body) {
    var text = '', msgs = body.messages || [], i;
    for (i = 0; i < msgs.length; i++) if (msgs[i]) text += msgBody(msgs[i]) + '\n';
    var labels = {}, mm, re = /^\[([^\]\n]{1,80})\]$/gm;
    while ((mm = re.exec(text))) labels[mm[1]] = 1;
    var out = [], ents = st.worldInfo || [];
    for (i = 0; i < ents.length; i++) {
      var e = ents[i];
      if (!isEntryOn(e)) continue;
      if (!labels[e.comment || 'Entry']) continue;
      out.push(e);
    }
    return out;
  };
  var measureBody = function (body) {
    var list = presentList(body);
    var chars = 0, nonConst = 0;
    list.forEach(function (e) { chars += String(e.content || '').length; if (!e.constant) nonConst++; });
    return { entries: list.length, nonConst: nonConst, chars: chars };
  };
  var textOf = function (b) { return b.head + '\n' + b.items.join('\n'); };
  var applyInj = function (body, rec, blocks) {
    var nat = measureBody(body);
    var list = blocks.filter(function (b) { return !!b; });
    var kept = list.filter(function (b) { return b.items.length; });
    var txt = kept.map(textOf).join('\n\n');
    if (txt) appendSystem(body.messages, txt);
    var dexB = list.filter(function (b) { return b.kind === 'dex'; })[0];
    if (dexB && dexB.items.length) {
      rec.dexInjected = dexB.items.length; rec.dexChars = textOf(dexB).length; rec.dexBlock = textOf(dexB);
    }
    var calB = list.filter(function (b) { return b.kind === 'cal'; })[0];
    if (calB && calB.items.length) { rec.calInjected = calB.items.length; rec.calBlock = textOf(calB); }
    var timeB = list.filter(function (b) { return b.kind === 'time'; })[0];
    if (timeB && timeB.items.length) { rec.timeInjected = timeB.items.length; rec.timeBlock = textOf(timeB); }
    var pullB = list.filter(function (b) { return b.kind === 'pull'; })[0];
    if (pullB && pullB.items.length) { rec.pullInjected = pullB.items.length; rec.pullBlock = textOf(pullB); }
    var meetB = list.filter(function (b) { return b.kind === 'meet'; })[0];
    if (meetB && meetB.items.length) {
      rec.meetInjected = meetB.items.length; rec.meetChars = textOf(meetB).length; rec.meetBlock = textOf(meetB);
    }
    var fateB = list.filter(function (b) { return b.kind === 'fate'; })[0];
    if (fateB && fateB.items.length) { rec.fateInjected = fateB.items.length; rec.fateBlock = textOf(fateB); }
    else if (rec.fate && !(fateB && fateB.items.length) && !rec.fateBlock) rec.fateSkip = '这一轮用的是原生掷进来的，钩子没另加';
    var total = nat.chars + txt.length;
    var budget = {
      cap: null, native: nat, added: txt.length, total: total,
      entries: nat.entries + kept.length, nonConst: nat.nonConst + kept.length,
      cuts: [], over: false, note: '仅统计，不设上限'
    };
    rec.budget = budget;
    H.budgetLast = budget;
    return budget;
  };
  H.cal.windowDays = windowDays;
  H.cal.winRoll = winRoll;
  H.time = { diffs: timeDiffs, where: function () { return whereList(null); }, dayNum: dayNum };
  H.budget = { cap: null, measure: measureBody };


  // ---------- 递归补拉：已注入条目点到的人物简档、物种（05 16.3 表 + 2026-11-17 补无递归缺口） ----------
  // 只补一层：拿「这个请求里已注入的非纯常驻、非简档条目（如城市/地点/事件池/在场详档）」去找 简·人物 / 物种 的名字，
  // 点到而详档和简档都不在请求里的，把它的简档（或未拆档条目）补进去；补进来的条目和简档不再往下拉（防连环拉）。
  var PULL_N = 12, PULL_CHARS = 20000;
  // 真卡里的条目名就是裸名（decision 59 / D23）：人物在 4000000 段、物种在 5000000 段。
  var LINK_BANDS = [{ kind: '人物', lo: 4000000, hi: 5000000 }, { kind: '物种', lo: 5000000, hi: 6000000 }];
  var entryObjIds = typeof WeakMap === 'function' ? new WeakMap() : null;
  var nextEntryObjId = 1;
  var getEntryObjId = function (e) {
    if (!entryObjIds || !e || typeof e !== 'object') return 0;
    var id = entryObjIds.get(e);
    if (!id) { id = nextEntryObjId++; entryObjIds.set(e, id); }
    return id;
  };
  var wiCacheSig = function (ents) {
    var h = 2166136261, en = 0;
    for (var i = 0; i < ents.length; i++) {
      var e = ents[i];
      var on = isEntryOn(e) ? 1 : 0;
      if (on) en++;
      var keysStr = Array.isArray(e && e.keys) ? e.keys.join('\x1f') : '';
      var chunk = getEntryObjId(e) + ':' + Number(e && (e.order || e.insertion_order) || i) + ':' + on + ':' + (e && e.useRegex ? 1 : 0) + ':' + keysStr + ':' + String((e && e.comment) || '') + ':' + String((e && e.content) || '');
      for (var k = 0; k < chunk.length; k++) {
        h ^= chunk.charCodeAt(k);
        h = Math.imul(h, 16777619);
      }
    }
    return ents.length + ':' + en + ':' + (h >>> 0).toString(36);
  };
  var linkIdx = null, linkSig = '';
  var linkIndex = function () {
    var ents = st.worldInfo || [];
    var sig = wiCacheSig(ents);
    if (linkIdx && sig === linkSig) return linkIdx;
    var idx = [];
    ents.forEach(function (e) {
      if (!isEntryOn(e)) return;
      var band = LINK_BANDS.filter(function (b) { return e.order >= b.lo && e.order < b.hi; })[0];
      if (!band) return;
      var rawComment = String(e.comment || '').trim();
      // D27 拆档人物：简档（简·X，4110000/4650000 段）作为一层补拉目标，详档（锚【在场】）不按名字拉。
      if (rawComment.indexOf('简·') === 0 && band.kind === '人物') {
        var bName = rawComment.slice(2).replace(/（[^）]*）|\([^)]*\)/g, '').trim();
        if (bName.length >= 2 && bName.length <= 12) idx.push({ kind: '人物简档', name: bName, entry: e, detailComment: rawComment.slice(2).trim() });
        return;
      }
      var name = rawComment.replace(/（[^）]*）|\([^)]*\)/g, '').trim();
      if (name.length < 2 || name.length > 12) return;
      if (e.useRegex) return;
      if (name.indexOf('简·') === 0) return;
      idx.push({ kind: band.kind, name: name, entry: e, detailComment: null });
    });
    linkIdx = idx; linkSig = sig;
    return idx;
  };
  var doPull = function (body, rec, meetPickedComments) {
    var have = {}, allText = '', locText = '', anyPresent = false;
    if (meetPickedComments) Object.keys(meetPickedComments).forEach(function (k) { have[k] = 1; });
    var lockedSpecies = lockedFutureSpecies(rec);
    presentList(body).forEach(function (e) {
      var eName = String(e.comment || '').replace(/（[^）]*）|\([^)]*\)/g, '').trim();
      if (lockedSpecies && (lockedSpecies.has(eName) || lockedSpecies.has(String(e.comment || '').trim()))) return;
      anyPresent = true;
      have[e.comment] = 1;
      if (e.constant) return;
      if (String(e.comment || '').indexOf('简·') === 0) return;
      var c = String(e.content || '') + '\n';
      allText += c;
      var od = Number(e.order) || 0;
      if (od >= 3000000 && od < 4000000) locText += c;
    });
    if (!anyPresent) { rec.pullSkip = '这一轮没有注入任何条目'; return null; }
    if (!allText) { rec.pullSkip = '已注入的条目点到的人／物种都有条目在'; return null; }
    var idx = linkIndex(), picked = [], chars = 0, seen = {};
    for (var i = 0; i < idx.length && picked.length < PULL_N; i++) {
      var x = idx[i];
      if (!isEntryOn(x.entry)) continue;
      if (have[x.entry.comment] || (x.detailComment && have[x.detailComment]) || seen[x.entry.comment]) continue;
      if (x.kind === '物种' && lockedSpecies && (lockedSpecies.has(x.name) || lockedSpecies.has(String(x.entry.comment || '').trim()))) continue;
      var srcText = x.kind === '人物简档' ? locText : allText;
      if (!srcText || srcText.indexOf(x.name) < 0) continue;
      if (hasNativeBlock(body.messages || [], x.entry.content)) continue;
      var t = '[' + x.entry.comment + ']\n' + expandUserMacro(x.entry.content);
      if (chars + t.length > PULL_CHARS) continue;
      seen[x.entry.comment] = 1; picked.push(t); chars += t.length;
    }
    rec.pullSeen = picked.length;
    if (!picked.length) { rec.pullSkip = '已注入的条目点到的人／物种都有条目在'; return null; }
    return { kind: 'pull', head: '[点名补拉]（上面已注入的条目点到下面这些人／物种，补上它们的条目；只补一层，不再往下拉）', items: picked, min: 1 };
  };

  // ---------- 首次登场补详档（D27，规格《杭州样板·拆档与生活》第一节） ----------
  // 拆档后详档的键锚在【在场】那一格上：人第一次出场那一轮【在场】里还没有他，原生不会注入详档。
  // 这里补这一轮：用户这句话点了人名（或场景行点了地名）、请求里又没有它的详档、原生也没注入，
  // 就按「[条目名]\n正文」补进去（与 data-services.js:755 的注入格式一致），走注入预算统一砍。
  // 只在「简·X」和「键是 /…/ 正则」这一对同时存在时才算拆档条目；没拆档的卡上这个块什么都不做。
  var MEET_N = 3, MEET_CHARS = 7000;
  var isPersonDetail = function (keys) {
    for (var i = 0; i < keys.length; i++) if (String(keys[i] || '').indexOf('【在场】') >= 0) return true;
    return false;
  };
  var isPlaceDetail = function (keys) {
    for (var i = 0; i < keys.length; i++) if (/\\?\[场景/.test(String(keys[i] || ''))) return true;
    return false;
  };
  // Keep the full key as the eligibility check. Only the alias consumes the hit span.
  var meetKeys = function (brief, name) {
    var keys = brief ? brief.keys || [] : [name], out = [];
    keys.forEach(function (key) {
      if (!key) return;
      try {
        var re = brief && brief.useRegex ? keyRe(key) : new RegExp(reEsc(key), 'i');
        var src = re.source, prefix = '[\\s\\S]*?';
        var cut = src.startsWith('^(?!') && /【在场】|场景/.test(src) ? src.indexOf(prefix) : -1;
        var body = cut < 0 ? src : src.slice(cut + prefix.length);
        // g is local to iteration, never part of the cached host test.
        out.push({ gate: cut < 0 ? null : re, spans: new RegExp(body, re.flags + 'g'),
          contextual: name.length === 1 && !new RegExp(body, re.flags).test(name) });
      } catch (err) { /* Invalid keys cannot authorize a name fallback. */ }
    });
    return out;
  };
  var meetIdx = null, meetSig = '';
  var meetIndex = function () {
    var ents = st.worldInfo || [];
    var sig = wiCacheSig(ents);
    if (meetIdx && sig === meetSig) return meetIdx;
    var briefs = Object.create(null);
    ents.forEach(function (e) {
      var c = String(e && e.comment || '');
      if (c.indexOf('简·') !== 0) return;
      var name = c.slice(2);
      if (isEntryOn(e)) briefs[name] = e;
      else if (!briefs[name]) briefs[name] = false;
    });
    var out = [];
    ents.forEach(function (e) {
      if (!isEntryOn(e) || !e.useRegex || !e.content) return;
      // 先按 comment 把简档排掉：v0.1.100 的简档键是互斥正则，守卫里同样有【在场】/场景行，
      // 不先排会被 isPersonDetail / isPlaceDetail 当成详档。
      var cm = String(e.comment || '');
      if (cm.indexOf('简·') === 0) return;
      // 「生活·姓名·段名」的键也带【在场】，但它归 D28 按赛季段/完结事件触发，不归首次登场补档。
      if (cm.indexOf('生活·') === 0) return;
      var keys = e.keys || [];
      var kind = isPersonDetail(keys) ? 'person' : (isPlaceDetail(keys) ? 'place' : '');
      if (!kind) return;
      // 只认拆档的两段：人物详档 4000000 段、地点详档 3400000 段（简档是 +100000/+80000）。
      // 池子（3500000 段）的键也写场景行，不按号段挡会把池子当地点详档补进来。
      var od = Number(e.order) || 0;
      if (kind === 'person' && !(od >= 4000000 && od < 5000000)) return;
      if (kind === 'place' && !(od >= 3400000 && od < 3500000)) return;
      var name = String(e.comment || '').trim();
      if (!name) return;
      if (briefs[name] === false) return;
      var brief = briefs[name] || null;
      out.push({ kind: kind, name: name, entry: e, brief: brief, keys: meetKeys(brief, name) });
    });
    meetIdx = out; meetSig = sig;
    return out;
  };
  var PLACE_GO_RE = /(?:去|到|来到|走进|踏入|前往|出发去|抵达|赶往|逛|进入|(?:^|[^以向过常])(?:往|朝))[^，。！？\n]{0,6}$/;
  var GOSSIP_CUE_RE = /(?:听说|聊起|提起|想起|问起|打听|说起|记得|传说|传闻|新闻里?|网上|热搜|帖子|报道|讨论|闲聊|八卦|提到)/;
  var DIRECT_MEET_RE = /(?:去找|去见|去拜访|去看看|去看|来找|来见|找她|找他|找它|见她|见他|约了|约好|约在|见面|碰面|拜访|请教|递给|拉住|走向|走到|迎面|遇到|碰见|撞见|敲门|点点头|点头|看着|望向|转身|开口|叫住|在不在|在吗|在哪|都来了|来了)/;
  var sentenceAt = function (text, pos, len) {
    var start = 0, end = text.length;
    for (var s = pos - 1; s >= 0; s--) {
      if (/[。！？!?\n]/.test(text.charAt(s))) { start = s + 1; break; }
    }
    for (var e = pos + len; e < text.length; e++) {
      if (/[。！？!?\n]/.test(text.charAt(e))) { end = e; break; }
    }
    return text.slice(start, end);
  };
  var allowFirstMeet = function (text, pos, len) {
    var near = text.slice(Math.max(0, pos - 24), pos + len + 16);
    return DIRECT_MEET_RE.test(near) || !GOSSIP_CUE_RE.test(sentenceAt(text, pos, len));
  };
  var meetHits = function (idx, text, scene) {
    var hits = new Set(), spans = [];
    var roster = new Set();
    var nonPresent = text.replace(/【在场】/g, '    ');
    for (var line of text.matchAll(/^[ \t*]*【在场】[：: \t]*([^\r\n]*)/gm)) {
      line[1].replace(/（[^）]*）|\([^)]*\)/g, '').split(/[、，,；;｜|]/).forEach(function (part) {
        roster.add(part.replace(/^\*+|\*+$/g, '').trim());
      });
    }
    idx.forEach(function (x) {
      var place = x.kind === 'place';
      if (!place && x.name.length === 1 && roster.has(x.name)) hits.add(x);
      x.keys.forEach(function (key) {
        var re = key.spans;
        if (place && scene && scene.raw.search(re) >= 0) hits.add(x);
        if (!text) return;
        if (key.gate) {
          key.gate.lastIndex = 0;
          if (!key.gate.test(nonPresent)) return;
        }
        for (var m of text.matchAll(re)) {
          var pos = m.index, len = m[0].length;
          if (!len) continue;
          if (place) {
            if (PLACE_GO_RE.test(text.slice(Math.max(0, pos - 12), pos))) hits.add(x);
          } else if ((len > 1 || key.contextual) && allowFirstMeet(text, pos, len)) {
            spans.push({ x: x, start: pos, end: pos + len, len: len });
          }
        }
      });
    });
    // Equal spans can intentionally name a pair. A separate occurrence still counts.
    var kept = [];
    spans.sort(function (a, b) { return b.len - a.len || a.start - b.start; });
    spans.forEach(function (s) {
      if (kept.some(function (k) {
        return s.start < k.end && k.start < s.end && (s.start !== k.start || s.end !== k.end);
      })) return;
      kept.push(s);
      hits.add(s.x);
    });
    return hits;
  };
  var doMeet = function (body, rec) {
    var msgs = body.messages || [], i, userText = latestPlayerInput(msgs), scene = parseScene(msgs);
    if (!userText && !scene) { rec.meetSkip = '没有用户这句话，也没有场景行'; return null; }
    var idx = meetIndex();
    if (!idx.length) { rec.meetSkip = '世界书里还没有拆档的详档（键里没有【在场】／场景行）'; return null; }
    var have = {};
    presentList(body).forEach(function (e) { have[e.comment] = 1; });
    var hits = meetHits(idx, userText || '', scene);
    var picked = [], why = [], chars = 0;
    for (i = 0; i < idx.length && picked.length < MEET_N; i++) {
      var x = idx[i];
      if (!isEntryOn(x.entry)) continue;
      if (have[x.entry.comment] || hasNativeBlock(msgs, x.entry.content)) {
        // 即便原生已注入详档，若同请求内还残留同对象简档也必须立即剥离，守住详简互斥铁律
        if (stripBriefFromMsgs(msgs, x.brief && x.brief.content, x.name)) rec.meetBriefStripped = true;
        continue;
      }
      if (!hits.has(x)) continue;
      var t = '[' + x.entry.comment + ']\n' + expandUserMacro(x.entry.content);
      if (chars + t.length > MEET_CHARS) { rec.meetSkip = '这一轮要补的详档超过 ' + MEET_CHARS + ' 字，先补前面的'; continue; }
      chars += t.length; picked.push(t);
      why.push(x.name + (x.kind === 'person' ? '（点名）' : '（到了这里）'));
      // 统一剥离同对象简档（同时兼容字符串与多段数组 content），避免最终请求双档并存
      if (stripBriefFromMsgs(msgs, x.brief && x.brief.content, x.name)) rec.meetBriefStripped = true;
    }
    rec.meetSeen = picked.length;
    if (!picked.length) { rec.meetSkip = rec.meetSkip || '这一轮没有首次登场的人／地方'; return null; }
    rec.meetWhy = why;
    return {
      kind: 'meet',
      head: '[首次登场]（这一轮点到了、或人已经到了这里，而状态栏【在场】还没写到：先按完整条目写；下一轮【在场】写到他，原生详档会自己进来，不再重复补）',
      items: picked, min: 1
    };
  };

  // ---------- 真骰：命运骰（11 二），D14 ③ ----------
  var FATE = [
    { n: '暴击（我方）', core: '暴击', p: 10 }, { n: '暴击（对方）', core: '暴击', p: 10 },
    { n: '失手（我方）', core: '失手', p: 10 }, { n: '失手（对方）', core: '失手', p: 10 },
    { n: '违令', core: '违令', p: 5 }, { n: '场地突变', core: '场地突变', p: 8 },
    { n: '对手变招', core: '对手变招', p: 8 }
  ];
  var rollFate = function () {
    return FATE.filter(function (f) { return rnd() * 100 < f.p; }).map(function (f) { return f.n; });
  };
  var lastTurns = function (msgs, n) {
    var out = [];
    for (var i = msgs.length - 1; i >= 0 && out.length < n; i--) {
      var m = msgs[i];
      if (m && m.role !== 'system') out.unshift(inputText(m, msgs) || msgBody(m));
    }
    return out;
  };
  var nativeTitles = function (msgs, prefix) {
    var ents = st.worldInfo || [], out = [];
    ents.forEach(function (e) {
      if (!e || e.enabled === false) return;
      var c = String(e.comment || '');
      if (c.indexOf(prefix) !== 0) return;
      if (!msgs.some(function (m) { return typeof m.content === 'string' && entryRe(e).test(msgBody(m)); })) return;
      out.push(c.slice(prefix.length));
    });
    return out;
  };
  var doDice = function (body, rec) {
    var msgs = body.messages || [], tail = lastTurns(msgs, 2).join('\n');
    var out = [];
    if (/<对战>/.test(tail)) {
      var natF = nativeTitles(msgs, '命运·');
      var picks = natF.length ? natF : rollFate();
      var src = natF.length ? '原生' : '钩子';
      rec.fate = { kind: 'fate', source: src, picks: picks, t: turnNo(), scope: scope() };
      H.pendingRoll = rec.fate;
      if (!natF.length) {
        out.push({
          kind: 'fate', min: 1,
          head: '[命运骰·本回合]（由钩子掷，概率照 11 第二节，照这个写进对战块「命运」一栏，不要自己改）',
          items: ['命运：' + (picks.length ? picks.join('、') : '平稳')]
        });
      }
    }
    return out;
  };
  var blockOf = function (txt, tag) {
    var m = String(txt || '').match(new RegExp('<' + tag + '>([\\s\\S]*?)</' + tag + '>'));
    return m ? m[1] : null;
  };
  var checkRoll = function (txt, roll) {
    if (!roll || roll.kind !== 'fate') return null;
    var blk = blockOf(txt, '对战');
    if (!blk) return { ok: false, note: '这一轮正文里没有 <对战> 块' };
    var line = (blk.match(/^命运[:：]\s*(.+)$/m) || [])[1];
    if (!line) return { ok: false, note: '对战块里没有「命运」一栏' };
    var got = line.trim();
    if (!roll.picks.length) {
      return /平稳|无/.test(got) ? { ok: true, got: got } : { ok: false, got: got, note: '钩子掷的是「平稳」，对战块写的是「' + got + '」；照 05 16.3 第 4 条以正文为准，只报差异' };
    }
    var miss = roll.picks.filter(function (n) {
      var core = (FATE.filter(function (f) { return f.n === n; })[0] || {}).core || n;
      return got.indexOf(core) < 0;
    });
    if (miss.length) return { ok: false, got: got, note: '钩子掷的是「' + roll.picks.join('、') + '」，对战块写的「' + got + '」里没有 ' + miss.join('、') + '；以正文为准，只报差异' };
    return { ok: true, got: got };
  };
  H.dice = { fate: rollFate, tables: { FATE: FATE }, check: checkRoll };
  // ---------- 记账：图鉴 / 履历 / 背包（05 16.3 表） ----------
  // 状态栏本身就是账本（【履历】只增不减），钩子不另记一份，只拿相邻两轮快照比差异，
  // 把「该记而没记」「回退了」「来源没写」这几类对不上的地方报出来，显示照状态栏。
  var bagMap = function (bag) {
    var m = {}, put = function (name, qty) { m[name] = (m[name] || 0) + (qty == null ? 1 : qty); };
    (bag || []).forEach(function (x) {
      if (!x || !x.name) return;
      // 【背包】照 05 2.7 是「、」分隔；AI 偶尔写成竖线，这里顺手拆开，不然整串会被当成一件东西
      if (x.qty == null && /[｜|]/.test(x.name)) {
        x.name.split(/[｜|]/).forEach(function (p) {
          var t = p.trim(); if (!t) return;
          var mm = t.match(/^(.+?)\s*[x×*]\s*(\d+)$/i);
          put(mm ? mm[1].trim() : t, mm ? +mm[2] : null);
        });
        return;
      }
      put(x.name, x.qty);
    });
    return m;
  };
  var teamMap = function (team) {
    var m = {};
    (team || []).forEach(function (b) { if (b && (b.nick || b.species)) m[b.nick || b.species] = b; });
    return m;
  };
  var account = function () {
    var list = (load(scopeK('led'), []) || []).filter(function (r) { return r && r.t != null; });
    if (!list.length) return { items: [], warns: [], first: true };
    if (list.length < 2) return { items: [], warns: [], first: true };
    var cur = list[list.length - 1], prev = list[list.length - 2];
    var items = [], warns = [];
    // 资金
    if (cur.fundsNum != null && prev.fundsNum != null && cur.fundsNum !== prev.fundsNum) {
      var d = cur.fundsNum - prev.fundsNum;
      items.push('资金 ' + prev.funds + ' → ' + cur.funds + '（' + (d > 0 ? '+' : '') + d + '）');
    }
    if (cur.fundsNum != null && prev.fundsNum != null && cur.fundsNum < 0) warns.push('资金变成负数（' + cur.funds + '），状态栏该对一下账');
    // 背包
    var pb = bagMap(prev.bag), cb = bagMap(cur.bag), names = {};
    Object.keys(pb).concat(Object.keys(cb)).forEach(function (n) { names[n] = 1; });
    Object.keys(names).forEach(function (n) {
      var a = pb[n] || 0, b = cb[n] || 0;
      if (a === b) return;
      items.push('背包 ' + n + ' ' + a + ' → ' + b + '（' + (b - a > 0 ? '+' : '') + (b - a) + '）');
      if (b > a && prev.fundsNum != null && cur.fundsNum != null && cur.fundsNum === prev.fundsNum) {
        warns.push('背包多了「' + n + '」，资金没变：正文得写清是捡的、送的、任务给的还是本来就有的');
      }
    });
    // 图鉴 / 招式图鉴
    if (cur.dexCount != null && prev.dexCount != null && cur.dexCount !== prev.dexCount) {
      items.push('【履历】图鉴 ' + prev.dexCount + ' → ' + cur.dexCount);
      if (cur.dexCount < prev.dexCount) warns.push('【履历】图鉴数回退了（' + prev.dexCount + ' → ' + cur.dexCount + '）：图鉴只增不减（05 2.11）');
    }
    if (cur.moveDex != null && prev.moveDex != null && cur.moveDex !== prev.moveDex) items.push('【履历】招式图鉴 ' + prev.moveDex + ' → ' + cur.moveDex);
    // 队伍：入队、离队、阶段变化（体力这种每场都在变的就不报了）
    var pt = teamMap(prev.team), ct = teamMap(cur.team);
    Object.keys(ct).forEach(function (k) {
      if (!pt[k]) items.push('队伍新增 ' + k + '（' + (ct[k].species || '物种未写') + '）');
      else {
        if (pt[k].stage && ct[k].stage && pt[k].stage !== ct[k].stage) items.push(k + ' 阶段 ' + pt[k].stage + ' → ' + ct[k].stage);
        if (pt[k].nick && ct[k].nick && pt[k].nick !== ct[k].nick) items.push('改名 ' + pt[k].nick + ' → ' + ct[k].nick);
      }
    });
    Object.keys(pt).forEach(function (k) { if (!ct[k]) items.push('队伍里没有 ' + k + ' 了（离队／寄存／放生，正文要交代）'); });
    // 履历：按项比，只报变了的
    var pr = prev.record || {}, cr = cur.record || {};
    Object.keys(cr).forEach(function (k) {
      if (k === '图鉴' || pr[k] === undefined || pr[k] === cr[k]) return;  // 图鉴上面按数字报过了
      items.push('【履历】' + k + ' ' + pr[k] + ' → ' + cr[k]);
    });
    return { from: prev.t, to: cur.t, items: items.slice(0, 8), warns: warns.slice(0, 4) };
  };
  H.account = account;


  // ---------- 拦请求 ----------
  // 精准识别并跳过宿主辅助请求（独立副模型 UI 模板分析 / 记忆总结 / 档案提炼），避免污染副模型请求或空耗冷却
  var isAuxRequest = function (messages, reqUrl) {
    if (!Array.isArray(messages) || !messages.length) return true;
    var base = function (url) {
      return String(url || '').trim().split(/[?#]/)[0].replace(/\/+$/, '').replace(/\/(?:chat\/completions|models)$/i, '');
    };
    var settings = st.settings || {}, main = base(settings.apiUrl), target = base(reqUrl);
    if (main && target !== main && [settings.uiTemplateApiUrl, (st.memorySettings || {}).apiUrl].some(function (url) {
      var aux = base(url);
      return aux && aux !== main && (target === aux || target.startsWith(aux + '/'));
    })) return true;
    var sysText = '', userFirst = '';
    for (var i = 0; i < messages.length; i++) {
      var m = messages[i];
      if (!m) continue;
      var t = msgText(m.content);
      if (m.role === 'system') sysText += '\n' + t;
      else if (!userFirst) userFirst = inputText(m, messages).trim();
    }
    // 1. 宿主独立副模型 UI 模板分析请求：user 消息为 {"recentMessages": ...}
    if (/^\{\s*"recentMessages"\s*:/.test(userFirst)) return true;
    // 2. 不含本卡主对话世界书标记，且命中副模型变量分析 / 记忆总结系统指令
    if (/(?:高密度记忆|逐轮总结|第三人称.*记忆|提炼人物档案|故事纪事|二次压缩|对话总结|摘要生成|记忆总结|总结.{0,12}(?:对话|聊天记录)|(?:记忆|对话)摘要)/.test(sysText)) return true;
    var hasMainCard = /运行·输出总契约|运行·状态栏契约|契约之城|World Tamer/.test(sysText);
    if (!hasMainCard) {
      if (/(?:UI模板|ui_template|variableSchema|currentVariables|JSON\s*Patch|只返回\s*JSON|只输出\s*JSON)/i.test(sysText)) return true;

    }
    return false;
  };
  // 自动剥离宿主原生「剧情面板」与柳贯一 <PANEL_DIRECTIVE> 面板催促，并按当前代言档位（不代言/适度/自主）统一跨预设封嘴规则
  var stripHostStoryPanels = function (messages) {
    if (window.P12AgencyGuard && typeof window.P12AgencyGuard.stripExternalPanels === 'function') {
      return window.P12AgencyGuard.stripExternalPanels(messages);
    }
    if (!Array.isArray(messages)) return false;
    var changed = false;
    for (var i = 0; i < messages.length; i++) {
      var m = messages[i];
      if (!m || typeof m.content !== 'string') continue;
      var s = m.content;
      var next = s
        .replace(/<story_panels>[\s\S]*?<\/story_panels>\s*/gi, '')
        .replace(/<PANEL_DIRECTIVE>[\s\S]*?<\/PANEL_DIRECTIVE>\s*/gi, '')
        .replace(/^[ \t]*-[ \t]*面板：判断本轮哪些信息值得通过剧情UI面板展示[^\r\n]*(?:\r?\n)?/gm, '')
        .replace(/^[ \t]*在有展示价值时按要求积极生成贴合剧情发展的HTML\/div面板。?[ \t]*(?:\r?\n)?/gm, '');
      if (next !== s) { m.content = next; changed = true; }
    }
    return changed;
  };
  var adjustHostAgency = function (messages, rec) {
    var G = window.P12AgencyGuard;
    if (!G || typeof G.applyAgencyMode !== 'function') return false;
    var liveDiff = '';
    try {
      var vs = typeof viewState === 'function' ? viewState() : null;
      if (vs && vs.difficulty) liveDiff = String(vs.difficulty);
      if (!liveDiff && window.P12UiState && window.P12UiState.fields && window.P12UiState.fields.difficulty) {
        liveDiff = String(window.P12UiState.fields.difficulty);
      }
      if (!liveDiff && window.P12InstantVars && typeof window.P12InstantVars.findTemplate === 'function') {
        var tpl = window.P12InstantVars.findTemplate(st);
        if (tpl && tpl.variableState && tpl.variableState.difficulty) liveDiff = String(tpl.variableState.difficulty);
      }
    } catch (e) {}
    var mode = G.detectAgencyMode(messages, liveDiff);
    var res = G.applyAgencyMode(messages, mode, [userName(), vs && vs.name]);
    if (rec) rec.agency = { mode: res.mode, hits: res.hits };
    return Boolean(res && res.changed);
  };
  // Rows have already been split on LF/CRLF. Never trim a remaining CR into a valid status.
  var progressStatus = function (field) {
    return field && !field.includes('\r') ? field.trim() : '';
  };
  var doMemoryAnchor = function (body, rec) {
    var history = (st.chatHistory || []).filter(function (m) { return m && m.role === 'assistant' && msgText(m.content); });
    var roster = new Map(), progress = new Map(), favor = new Map(), present = new Set();
    var closedProgress = new Set();
    var recent = history.slice(-2).map(msgBody).join('\n');
    var remember = function (map, key, line) {
      if (!key || /^(?:无|暂无|姓名|名字)$/.test(key)) return;
      map.delete(key);
      if (line) map.set(key, line);
    };
    history.forEach(function (m) {
      var text = msgBody(m);
      for (var block of text.matchAll(/<(roster|progress|status)>([\s\S]*?)<\/\1>/gi)) {
        var kind = block[1].toLowerCase();
        if (kind === 'status') {
          present.clear();
          var section = block[2].match(/【好感】([^【]*)/);
          if (!section) continue;
          section[1].split(/[|｜\r\n]/).forEach(function (row) {
            var hit = row.trim().match(/^([^\s：:]+)[\s：:]+(.+)$/);
            if (!hit) return;
            present.add(hit[1]);
            var axes = Array.from(hit[2].matchAll(/([\u4e00-\u9fff]{2,5})\s*[:：]?\s*(?:([+-]?\d+)|(满溢|∞))/g));
            if (!axes.length) return;
            var high = axes.some(function (a) { return a[3] ? true : +a[2] >= (a[1] === '欲望' ? 20 : 30); });
            remember(favor, hit[1], high ? hit[1] + ' ' + axes.map(function (a) { return a[0]; }).join(' ') : '');
          });
          continue;
        }
        block[2].split(/\r?\n/).forEach(function (row) {
          if (kind === 'roster') {
            var line = row.trim().replace(/^[-*]\s*/, '');
            var rosterKey = line.split(/[|｜：:]/)[0].trim();
            if (rosterKey !== line) remember(roster, rosterKey, line);
          } else {
            var rawLine = row.includes('\r') ? row.trimStart() : row.trim();
            var pFields = rawLine.split(/[｜|]/);
            var key = normalizeProgressTitle(pFields[0]);
            var stField = progressStatus(pFields[1]);
            if (!key || (pFields[0] || '').includes('\r') || closedProgress.has(key)) return;
            var closed = /^(?:办完|完结)$/.test(stField) || (key === '霜绯同源' && stField === '已揭晓');
            if (closed) closedProgress.add(key);
            remember(progress, key, closed ? '' : rawLine.replace(/^[-*]\s*/, ''));
          }
        });
      }
    });
    present.forEach(function (name) { favor.delete(name); });
    var groups = [roster, progress, favor].map(function (map) {
      return Array.from(map.values()).filter(function (line) {
        return !recent.includes(line) && !line.split(' ').every(function (part) { return recent.includes(part); });
      });
    });
    var title = '[持久记忆锚点]\n延续既有五骰性格、活跃线索与离城老友好感，绝不编造遗忘。';
    var anchor = title;
    while (groups.some(function (g) { return g.length; })) {
      groups.forEach(function (g, i) {
        if (!g.length) return;
        var line = '\n' + ['<roster>', '<progress>', '【好感】'][i] + g.pop() + ['</roster>', '</progress>', ''][i];
        if (anchor.length + line.length <= 350) anchor += line;
      });
    }
    if (anchor === title || body.messages.some(function (m) { return msgText(m.content).includes('[持久记忆锚点]'); })) return false;
    appendSystem(body.messages, anchor);
    rec.memoryAnchorChars = anchor.length;
    return true;
  };
  var normalizeProgressTitle = function (raw) {
    return String(raw || '')
      .replace(/^[^\S\r\n]*(?:(?:[-*•·]|\d+[.、])[^\S\r\n]*)?/, '')
      .replace(/^(?:大事件|支线|事件)[·・]/, '')
      .trim();
  };
  var pulseTitle = function (entry) {
    return normalizeProgressTitle(entry.comment || entry.name || '');
  };
  var pulseRecallEntry = function (activeWi, charWi, base, state, joined, request) {
    // 兼容旧单数组签名 (pool, base, state, joined) 与新双池优先级签名 (activeWi, charWi, base, state, joined)
    if (!Array.isArray(charWi)) {
      joined = state; state = base; base = charWi; charWi = [];
    }
    var aList = Array.isArray(activeWi) ? activeWi : [];
    var cList = Array.isArray(charWi) ? charWi : [];
    var first = resolveByOrd(aList, cList, base);
    var pool = aList === cList ? aList : aList.concat(cList);
    var root = first || pool.find(function (e) { return e && Number(e.order) === base; });
    var title = (root && pulseTitle(root)) || (request && request.item.title) || '';
    function matches(item) {
      return Number(item.order) === base || item.id === 'q' + base || (title && item.title === title);
    }
    var done = request ? request.kind === 'done' : (state.done || []).some(matches);
    var active = request ? (request.kind === 'active' && request.item) : (state.active || []).find(matches);
    var heard = request ? request.kind === 'heard' : (state.heard || []).some(matches);
    var titles = new Set(pool.filter(function (e) { return e && Number(e.order) === base; }).map(pulseTitle));
    if (title) titles.add(title);
    var isAct = function (e) {
      var comment = String(e.comment || e.name || '').trim();
      for (var name of titles) if (name && comment.startsWith(name + '·')) return true;
      return false;
    };
    // Native blocks may come from either pool, including a disabled character copy.
    var family = pool.filter(function (e) {
      if (!e) return false;
      var offset = Number(e.order) - base;
      return offset === 0 || (title && base % 10 === 0 && offset >= 1 && offset <= 4 && isAct(e));
    });
    var multi = family.some(function (e) { return Number(e.order) !== base; });
    var engine = window.P12PulseEngine;
    var finalAct = active && (typeof active.finalAct === 'boolean'
      ? active.finalAct
      : !!(engine && engine.pulseFinalAct && engine.pulseFinalAct(active.progressNote || '')));
    var target = null;
    if (done && request && !request.item.manual && multi) {
      var act3 = resolveByOrd(aList, cList, base + 3, isAct);
      var recentAssistantDone = !!act3 && request.scanWindow(request.effectiveScanDepth(act3)).done.has(title);
      if (recentAssistantDone) target = act3;
    } else if (!done && first) {
      if (!multi) target = first;
      else if (finalAct && family.some(function (e) { return Number(e.order) === base + 4; })) {
        target = resolveByOrd(aList, cList, base + 4, isAct);
      } else if (active) target = resolveByOrd(aList, cList, base + 2, isAct) || resolveByOrd(aList, cList, base + 1, isAct);
      else if (heard) target = resolveByOrd(aList, cList, base + 1, isAct);
    }
    if (!request) {
      if (!target || family.some(function (e) {
        var tag = String(e.content || '').trim().match(/^<[^>]+>/)?.[0] || String(e.comment || e.name || '');
        return tag && joined.includes(tag);
      })) return null;
      return target;
    }
    var stripped = false;
    family.forEach(function (e) {
      var ord = Number(e.order);
      if (target && ord === Number(target.order)) return;
      if (containsWorldbookEntry(request.raw, e) && stripWorldbookEntryFromMsgs(request.messages, e)) {
        request.rec.pulseStripped = (request.rec.pulseStripped || 0) + 1;
        stripped = true;
      }
    });
    if (!target || (!done && !request.requested && !stripped)) return null;
    return containsWorldbookEntry(request.raw, target) ? null : target;
  };
  var doPulse = function (body, rec) {
    var PE = window.P12PulseEngine;
    if (!PE || typeof PE.syncFromHistory !== 'function') return false;
    var scope = (typeof uiWant === 'function' && uiWant()[0]) || '';
    var history = Array.isArray(st.chatHistory) && st.chatHistory.length ? st.chatHistory : body.messages;
    var pState = PE.syncFromHistory({ win: window, scope: scope, history: history });
    var authState = typeof PE.getAuthoritativeState === 'function'
      ? PE.getAuthoritativeState({ history: history, win: window, scope: scope }) : pState;
    var lastUser = latestPlayerInput(body.messages);
    var changed = false;
    var note = PE.buildPromptNote({ win: window, scope: scope, state: pState, authState: authState, lastUserText: lastUser });
    if (note && !body.messages.some(function (m) { return msgText(m.content).includes('[同城传闻便条]'); })) {
      appendSystem(body.messages, note);
      rec.pulseNoteChars = note.length;
      changed = true;
    }
    // 双保险召回：凡在办或玩家刚在文字里提起去打听的本地精写支线，若原生请求尚未注入，直接按精确 order 补入全文（遵循 activeWi 覆盖 charWi 禁用优先级）
    var orders = PE.getActiveWorldbookOrders({ state: pState, lastUserText: lastUser });
    var kinds = ['done', 'active', 'heard'];
    var activeWi = Array.isArray(st.worldInfo) ? st.worldInfo : [];
    var charWi = (st.currentCharacter && Array.isArray(st.currentCharacter.worldInfo)) ? st.currentCharacter.worldInfo : [];
    var recalled = [];
    function baseOrder(item) {
      var ord = Number(item.order);
      if (Number.isFinite(ord) && ord > 0) return ord;
      var id = /^q(\d+)$/.exec(item.id);
      if (id) return Number(id[1]);
      var match = function (e) { return e && Number(e.order) > 0 && e.order % 10 === 0 && pulseTitle(e) === item.title; };
      var entry = item.title && (activeWi.find(match) || charWi.find(match));
      return entry ? Number(entry.order) : 0;
    }
    var raw = body.messages.map(function (m) { return joinMsgTextRuns(m && m.content); }).join('\n');
    var pending = new Map();
    // Mirror RP-Hub resolveWorldInfoEntries depth resolution: entry.scanDepth ?? settings.scanDepth, capped by settings.maxDepth, 0 disables.
    var toNonNeg = function (val, fallback) {
      if (val === null || val === undefined || val === '') return fallback;
      var num = Number(val);
      return Number.isFinite(num) && num >= 0 ? num : fallback;
    };
    var effectiveScanDepth = function (entry) {
      var ws = (st && st.worldInfoSettings) || {};
      var defDepth = toNonNeg(ws.scanDepth, 2);
      var rawDepth = (entry && entry.scanDepth !== null && entry.scanDepth !== undefined && entry.scanDepth !== '')
        ? toNonNeg(entry.scanDepth, defDepth) : defDepth;
      var maxDepth = toNonNeg(ws.maxDepth, 0);
      return maxDepth > 0 ? Math.min(rawDepth, maxDepth) : rawDepth;
    };
    // Count merged non-system turns, but clean each assistant floor before parsing.
    var windows = new Map();
    function scanWindow(depth) {
      if (!(depth > 0)) return { done: new Set(), progress: '', plain: '' };
      if (windows.has(depth)) return windows.get(depth);
      var done = new Set(), progress = [], plain = [], turns = 0, next = null;
      for (var i = history.length - 1; i >= 0; i--) {
        var m = history[i];
        if (!m || typeof m !== 'object' || m.role === 'system') continue;
        var merge = next && next.role === m.role && (m.role === 'assistant' || m.role === 'user') &&
          next._preventContextMerge !== true && m._preventContextMerge !== true;
        if (!merge && ++turns > depth) break;
        next = m;
        var text = msgBody(m);
        if (m.role === 'assistant') {
          if (PE.parseProgressLines) PE.parseProgressLines(text).forEach(function (ev) {
            if (ev.kind === 'done') done.add(normalizeProgressTitle(ev.title));
          });
          text = text.replace(/<progress>[\s\S]*?<\/progress>/gi, function (block) {
            progress.push(block);
            return '';
          });
        }
        plain.push(text);
      }
      var result = { done: done, progress: progress.join('\n'), plain: plain.reverse().join('\n') };
      windows.set(depth, result);
      return result;
    }
    kinds.forEach(function (kind) {
      (authState[kind] || []).forEach(function (item) {
        var base = baseOrder(item);
        if (!base || pending.has(base)) return;
        pending.set(base, {
          messages: body.messages, raw: raw, rec: rec, item: item, kind: kind, active: [], character: [],
          scanWindow: scanWindow, effectiveScanDepth: effectiveScanDepth,
          requested: orders.includes(base) || (kind !== 'done' && typeof PE.textMentionsItem === 'function' &&
            PE.textMentionsItem(lastUser, item))
        });
      });
    });
    // A native follow-up is not itself evidence of progress. Match both order and root title.
    var roots = new Map(), followups = [];
    function indexPool(pool, key) {
      pool.forEach(function (e) {
        if (!e) return;
        var ord = Number(e.order), offset = ord % 10;
        if (!(ord > 0)) return;
        if (pending.has(ord)) pending.get(ord)[key].push(e);
        if (offset === 0) {
          var title = pulseTitle(e);
          if (!title) return;
          if (!roots.has(ord)) roots.set(ord, new Set());
          roots.get(ord).add(title);
          // A different task's progress can contain a bare +0 keyword or title. Keep independent hits.
          if (!pending.has(ord) && ord >= 3700000 && ord < 3800000 && e.useRegex && Array.isArray(e.keys) &&
              containsWorldbookEntry(raw, e)) {
            var scan = scanWindow(effectiveScanDepth(e));
            if (scan.progress && !e.keys.some(function (key) { return keyTest(key, scan.plain); }) &&
                stripWorldbookEntryFromMsgs(body.messages, e)) {
              rec.pulseStripped = (rec.pulseStripped || 0) + 1;
            }
          }
        } else if (offset >= 1 && offset <= 4) {
          var request = pending.get(ord - offset);
          if (request) request[key].push(e);
          else followups.push(e);
        }
      });
    }
    indexPool(activeWi, 'active');
    if (charWi !== activeWi) indexPool(charWi, 'character');
    followups.forEach(function (e) {
      var titles = roots.get(e.order - e.order % 10);
      if (!titles) return;
      var comment = String(e.comment || e.name || '').trim();
      for (var title of titles) {
        if (!comment.startsWith(title + '·')) continue;
        if (containsWorldbookEntry(raw, e) && stripWorldbookEntryFromMsgs(body.messages, e)) {
          rec.pulseStripped = (rec.pulseStripped || 0) + 1;
        }
        break;
      }
    });
    pending.forEach(function (request, base) {
      var entry = pulseRecallEntry(request.active, request.character, base, authState, '', request);
      if (entry) recalled.push(expandUserMacro(String(entry.content).trim()));
    });
    if (recalled.length) {
      appendSystem(body.messages, '[同城活跃支线召回]\n' + recalled.join('\n\n'));
      rec.pulseRecalled = recalled.length;
      changed = true;
    }
    return changed || !!rec.pulseStripped;
  };
  var doRivalEvo = function (body, rec) {
    var RE = window.P12RivalEvo;
    if (!RE || (typeof RE.evaluate !== 'function' && typeof RE.buildPromptNote !== 'function')) return false;
    var scope = (typeof uiWant === 'function' && uiWant()[0]) || '';
    var history = Array.isArray(st.chatHistory) ? st.chatHistory : [];
    var lastUser = latestPlayerInput(body.messages);
    var opts = { history: history, lastUserText: lastUser, scope: scope };
    var res = typeof RE.evaluate === 'function' ? RE.evaluate(opts) :
      { promptNote: RE.buildPromptNote(opts), secretOrders: [] };
    var sysJoined = body.messages.filter(function (m) { return m && m.role === 'system'; }).map(function (m) { return msgText(m.content); }).join('\n');
    var stripped = stripProtectedNativeBlocks(body, rec, res);
    var cueMarker = '[后台同步·双面心结坦白契机]';
    var recallMarker = '[后台同步·密锁心结召回]';
    var cue = res.secretPromptNote;
    var orders = Array.isArray(res.secretOrders) ? res.secretOrders.slice() : [];
    var activeWi = Array.isArray(st.worldInfo) ? st.worldInfo : [];
    var charWi = (st.currentCharacter && Array.isArray(st.currentCharacter.worldInfo)) ? st.currentCharacter.worldInfo : [];
    var sameOrd = function (e, ord) {
      return e && e.scope !== 'global' && (Number(e.order) === Number(ord) || Number(e.insertion_order) === Number(ord));
    };
    var isEnabled = function (e) {
      return isEntryOn(e) && !!e.content;
    };
    var resolveOrderEntry = function (ord) {
      var activeMatches = activeWi.filter(function (e) { return sameOrd(e, ord); });
      return activeMatches.length
        ? activeMatches.find(isEnabled)
        : charWi.filter(function (e) { return sameOrd(e, ord); }).find(isEnabled);
    };
    var orderBoundMap = Object.create(null);
    (Array.isArray(res.orderBoundNotes) ? res.orderBoundNotes : []).forEach(function (b) {
      if (b && b.text && b.order != null) orderBoundMap[b.text] = Number(b.order);
    });
    var notes = String(res.promptNote || '').split(/\n\n(?=\[后台同步·)/).filter(function (part) {
      if (part.startsWith(cueMarker)) {
        // Older runtimes included the cue in the normal note.
        cue = part;
        orders = orders.concat(3739000);
        return false;
      }
      if (!part) return false;
      var depOrd = orderBoundMap[part];
      if (depOrd && !resolveOrderEntry(depOrd)) return false;
      var marker = part.match(/^\[后台同步·(?:劲敌与熟人异兽成长|全球巡游宿敌偶遇|全球双核乱入初遇)\]/);
      return !sysJoined.includes(marker ? marker[0] : part);
    });
    var secretTexts = [], available = false, seenOrd = Object.create(null);
    if (orders.length) {
      orders.forEach(function (ord) {
        if (seenOrd[ord]) return;
        seenOrd[ord] = true;
        var entry = resolveOrderEntry(ord);
        if (!entry) return;
        var text = expandUserMacro(String(entry.content).trim());
        if (!text) return;
        var tag = text.match(/^<[^>\r\n]+>/)?.[0] || '';
        if (Number(ord) === 3739000) available = true;
        // 若即将召回人物详档（如 4000100 红花玲），同步剥离宿主先前可能已注入的同对象简档，防双档并存
        var detailName = String(entry.comment || '').trim();
        if (detailName && Number(ord) >= 4000000 && Number(ord) < 4100000) {
          var briefEntry = activeWi.concat(charWi).find(function (e) { return e && String(e.comment || '') === ('简·' + detailName); });
          if (stripBriefFromMsgs(body.messages, briefEntry && briefEntry.content, detailName)) stripped = true;
        }
        if ((tag && sysJoined.includes(tag)) || hasNativeBlock(body.messages, text)) return;
        var marker = Number(ord) === 4000100 ? '[后台同步·登场档案召回]' : recallMarker;
        secretTexts.push((sysJoined.includes(marker) ? '' : marker + '\n') + text);
        sysJoined += '\n' + marker + '\n' + text;
      });
    }
    if (available && cue && !sysJoined.includes(cueMarker)) notes.push(cue);
    if (notes.length) {
      var note = expandUserMacro(notes.join('\n\n'));
      appendSystem(body.messages, note);
      rec.rivalEvoChars = note.length;
    }
    if (secretTexts.length) {
      appendSystem(body.messages, secretTexts.join('\n\n'));
      rec.rivalSecretRecalled = secretTexts.length;
    }
    if (stripped) rec.rivalStripped = true;
    return !!(notes.length || secretTexts.length || stripped);
  };
  var wrapped = function (url, opt) {
    var reqUrl = (url && typeof url === 'object' && typeof url.url === 'string') ? url.url : String(url || '');
    if (H.alive && cfg.on && opt && typeof opt.body === 'string' && /chat\/completions/.test(reqUrl)) {
      var rec = { at: new Date().toLocaleTimeString(), turn: turnNo() };
      var touched = false;
      var isAux = false;
      try {
        var body = JSON.parse(opt.body);
        if (Array.isArray(body.messages)) {
          if (isAuxRequest(body.messages, reqUrl)) {
            isAux = true;
          } else {
            if (stripHostStoryPanels(body.messages)) touched = true;
            if (stripProtectedNativeBlocks(body, rec)) {
              touched = true;
              // 立即提交净化后请求快照：即使后续可选增强（如 doPulse/doMemoryAnchor）抛错，出口也绝不回退到未净化原包
              opt = Object.assign({}, opt, { body: JSON.stringify(body) });
            }
            if (arbitrateLifeEntries(body, rec)) touched = true;
            if (adjustHostAgency(body.messages, rec)) touched = true;
            if (prunePromptHistory(body.messages)) touched = true;
            doRumors(body, rec);
            if (rec.block !== undefined) touched = true;
            doEvents(body, rec);
            if (rec.pools.event.injectedChars || rec.pools.enc.injectedChars) touched = true;
            rec.wild = drawWild(body);
            if (rec.wild.injectedChars || rec.wild.stripped) touched = true;
            // 先算首次登场补详档 doMeet，再算 doPull（避免已被 doMeet 补了完整详档的人再被 doPull 重复补一份简档）
            var meetRes = doMeet(body, rec);
            var meetMap = {};
            if (meetRes && meetRes.items) {
              meetRes.items.forEach(function (s) {
                var m = String(s || '').match(/^\[([^\]\n]+)\]/);
                if (m) meetMap[m[1]] = 1;
              });
            }
            var blocks = [doDex(body, rec), doCal(rec), doTime(rec), doPull(body, rec, meetMap), meetRes].concat(doDice(body, rec));
            applyInj(body, rec, blocks);
            if (doMemoryAnchor(body, rec)) touched = true;
            if (doPulse(body, rec)) touched = true;
            if (doRivalEvo(body, rec)) touched = true;
            if (rec.dexInjected || rec.calInjected || rec.timeInjected || rec.pullInjected || rec.meetInjected || rec.meetBriefStripped || rec.fateInjected || rec.pulseNoteChars || rec.pulseRecalled || rec.pulseStripped || rec.lifeStripped || rec.lifeRecalled || rec.rivalEvoChars || rec.rivalSecretRecalled || rec.rivalStripped) touched = true;
            if (touched) opt = Object.assign({}, opt, { body: JSON.stringify(body) });
          }
        }
      } catch (e) { rec.err = String(e && e.message || e); }
      if (!isAux) {
        H.lastRec = rec;
        var poolHit = rec.pools && (rec.pools.event.injectedChars || rec.pools.enc.injectedChars);
        var wildHit = rec.wild && rec.wild.injectedChars;
        // 主对话请求（认出了场景行）都记一条，面板才看得到「这一轮为什么没动」
        var sceneHit = rec.scene
          || (rec.pools && ((rec.pools.event && rec.pools.event.scene) || (rec.pools.enc && rec.pools.enc.scene)))
          || (rec.wild && rec.wild.scene);
        if (rec.err || rec.nativeCount || sceneHit || rec.dexInjected || rec.dexSeen || rec.meetInjected || rec.meetSeen || poolHit || wildHit) {
          H.log.unshift(rec); H.log = H.log.slice(0, 20); render();
        }
      }
    }
    return origFetch.apply(this, [url, opt].concat([].slice.call(arguments, 2)));
  };
  window.fetch = wrapped;

  // ---------- 悬浮球「契约印」 ----------
  // 造型：深蓝夜色的圆球，金色外沿；外圈 21 道刻度（21 种属性）缓慢转动；中间一枚菱形印，印里是「契」字。
  // 核心光：青绿=在工作；灰=已暂停；琥珀=出过错。每次改写请求，印会亮一下、刻度圈闪一圈。
  // 右下角小圆牌 = 这一轮抽中的传闻条数。
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var ORB = 86;
  // WT-v7 冰川白钛明亮机能手环样式表（随页面自适应缩放，彻底根治 641–1024px 预览窗出屏顽疾）

  var q1 = function (n, sel) { try { return n && n.querySelector ? n.querySelector(sel) : null; } catch (e) { return null; } };
  var onE = function (n, ev, fn) { try { if (n && n.addEventListener) n.addEventListener(ev, fn); } catch (e) {} };
  var clsT = function (n, k, v) { try { if (n && n.classList) n.classList.toggle(k, !!v); } catch (e) {} };
  var pv = document.createElement('div'), pvName = '';
  pv.className = 'p12-pv';
  var pvOpen = function (name, sub) {
    name = sprName(name);
    if (!name || !pv) return;
    if (typeof psEndEdit === 'function') psEndEdit();
    var a = avatarOf(name, sub, 'full');
    var u = a && a.url ? String(a.url) : '';
    var hue = (a && a.hue != null) ? a.hue : 215;
    pv.innerHTML = '<button class="p12-pv-x" data-k="pv-close" aria-label="关闭">✕</button>' +
      '<div class="p12-fv-hero' + (u ? '' : ' is-empty') + '" style="--hue:' + hue + '">' +
      (u ? '<img class="p12-fv-img" alt="" src="' + esc(u) + '" data-who="' + esc(name) + '">' : '') +
      '</div>' +
      '<b class="p12-pv-nm">' + esc(name) + '</b>' +
      (sub ? '<div class="p12-pv-sub">' + esc(sub) + '</div>' : '');
    // 图加载失败就退回占位（首字），不留裂图
    var im = pv.querySelector('.p12-fv-img');
    if (im) im.addEventListener('error', function () {
      var hero = im.parentNode;
      if (hero) { hero.className = 'p12-fv-hero is-empty'; hero.style.setProperty('--hue', hue); }
      im.remove();
    });
    pvName = name;
    clsT(pv, 'on', true);
  };
  var pvClose = function () {
    if (typeof psEndEdit === 'function') psEndEdit();
    if (pv) clsT(pv, 'on', false);
    pvName = '';
  };
  onE(pv, 'click', function (ev) {
    if (ev.target && ev.target.getAttribute && ev.target.getAttribute('data-k') === 'pv-close') { pvClose(); return; }
    // 立绘小窗挂在 pv 里（不在抽屉 box 里），保存／恢复要单独接
    var tab = ev.target.closest && ev.target.closest('[data-ptab]');
    if (tab) { PSEDIT.tab = tab.getAttribute('data-ptab'); PSEDIT.msg = ''; pvEditRender(); return; }
    var pick = ev.target.closest && ev.target.closest('[data-ppick]');
    if (pick) { PSEDIT.pick = pick.getAttribute('data-ppick'); pvEditRender(); return; }
    var gen = ev.target.closest && ev.target.closest('[data-pgen]');
    if (gen) { psGenerate(); return; }
    var ps = ev.target.closest && ev.target.closest('[data-psave]');
    if (!ps) return;
    var how = ps.getAttribute('data-psave');
    if (how === 'link') { var inp = pv.querySelector('[data-purl]'); psSaveLink(inp ? inp.value.trim() : ''); return; }
    if (how === 'generated') { psSaveGenerated(); return; }
    if (how === 'restore') { psRestore(); return; }
  });
  onE(pv, 'change', function (ev) {
    if (ev.target && ev.target.hasAttribute && ev.target.hasAttribute('data-pfile')) psUpload(ev.target.files && ev.target.files[0]);
    if (ev.target && ev.target.hasAttribute && ev.target.hasAttribute('data-psavedef')) PSEDIT.saveDefault = !!ev.target.checked;
  });
  onE(pv, 'input', function (ev) {
    if (ev.target && ev.target.hasAttribute && ev.target.hasAttribute('data-pprompt')) PSEDIT.prompt = ev.target.value;
  });
  // 上传页的虚框也支持拖入
  onE(pv, 'dragover', function (ev) {
    var dz = ev.target && ev.target.closest && ev.target.closest('[data-pdrop]');
    if (!dz) return;
    ev.preventDefault();
    try { ev.dataTransfer.dropEffect = 'copy'; } catch (e) {}
    dz.style.borderColor = '#1b2340'; dz.style.background = '#f6f8fb';
  });
  onE(pv, 'dragleave', function (ev) {
    var dz = ev.target && ev.target.closest && ev.target.closest('[data-pdrop]');
    if (!dz) return;
    dz.style.borderColor = '#c9d6e8'; dz.style.background = '';
  });
  onE(pv, 'drop', function (ev) {
    var dz = ev.target && ev.target.closest && ev.target.closest('[data-pdrop]');
    if (!dz) return;
    ev.preventDefault();
    dz.style.borderColor = '#c9d6e8'; dz.style.background = '';
    var f = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
    if (f) psUpload(f);
  });

  // ---------- 立绘来源（hook/portrait-source.js）：玩家覆盖图 + 编辑窗口 ----------
  // 三来源、设置与生成确认均接公开服务接口；会话/缓存按存档隔离。
  var PS = window.P12PortraitSource || null;
  var PSS = { ready: false, err: '', over: {}, scope: null, refresh: 0, cfgRevision: 0 };
  var pstore = null, psvc = null;
  var psBoot = function () {
    if (psvc || !PS) return;
    try {
      pstore = PS.createStore(window.indexedDB);
      psvc = PS.createService({
        store: pstore, fetch: window.fetch.bind(window), codec: PS.createBrowserCodec(window),
        getPlatform: function () { return PS.readPlatform(window); },
      });
      PSS.ready = true;
      psLoadCfg();
    } catch (e) { PSS.err = String(e && e.message || e); }
  };
  var psSaveId = function () {
    var c = st.currentCharacter || {}, br = st.currentStoryBranch || {};
    return JSON.stringify([c.uuid || c.name || 'card', br.id || 'main']);
  };
  var psIdOf = function (b) {
    return { saveId: psSaveId(), owned: true, nick: b.nick || b.species, species: b.species || b.nick, types: b.types || [] };
  };
  var psKeyOf = function (b) { return (b.nick || b.species || '') + '|' + (b.species || ''); };
  var psDropOverrides = function () {
    Object.keys(PSS.over).forEach(function (key) { try { PSS.over[key].handle.dispose(); } catch (e) {} });
    PSS.over = {}; PSS.loaded = {}; PSS.refresh++;
  };
  var psSyncScope = function () {
    var now = psSaveId();
    if (PSS.scope !== now) {
      if (PSS.scope !== null && PSEDIT && PSEDIT.sess) pvClose();
      psDropOverrides(); PSS.scope = now; uiDirty = true;
    }
    return now;
  };
  var psArtOf = function (b) {
    psSyncScope();
    if (!b) return null;
    var o = PSS.over[psKeyOf(b)];
    return o && o.url ? o.url : null;
  };
  var psByName = function (name) {
    psSyncScope();
    var team = (viewState() && viewState().team) || [];
    for (var i = 0; i < team.length; i++) {
      var t = team[i];
      if (t.nick === name || t.species === name) { var u = psArtOf(t); if (u) return u; }
    }
    var keys = Object.keys(PSS.over);
    for (var j = 0; j < keys.length; j++) { if (keys[j].split('|')[0] === name) return PSS.over[keys[j]].url; }
    return null;
  };
  // 只用明确的完整身份取玩家覆盖；同物种仅用于属性推断。
  var creatureTypes = function (species, types) {
    if ((Array.isArray(types) && types.length) || (typeof types === 'string' && types.trim())) return types;
    var team = (viewState() && viewState().team) || [], dex = load(scopeK('dex'), []);
    var found = team.concat(dex).filter(function (b) { return (b.species || b.name) === species && b.types && b.types.length; });
    return found.length ? found[0].types : [];
  };
  var creatureChain = function (species, types, owned) {
    var art = window.P12CreatureArt;
    if (!art) return [];
    psSyncScope();
    var url = customArt.resolveBeastIndividual(owned);
    var cached = owned && PSS.over[psKeyOf(owned)];
    var custom = url && (cached?.url === url ? cached : { url: url, mode: 'transparent' });
    return art.candidates(custom, spriteForDisplay(species), creatureTypes(species, types), window.P12_SILHOUETTE_ASSETS);
  };
  var creatureAttrs = function (species, types, owned) {
    return ' data-p12-creature="' + esc(JSON.stringify(creatureChain(species, types, owned))) + '" data-p12-letter="' + esc(String(species || '?').slice(0, 1)) + '"';
  };
  var creaturePaint = function (root) {
    if (!window.P12CreatureArt) return;
    (root || document).querySelectorAll('[data-p12-creature]').forEach(function (node) {
      var list;
      try { list = JSON.parse(node.getAttribute('data-p12-creature')); } catch (e) { return; }
      window.P12CreatureArt.bind(node, list, {letter:node.getAttribute('data-p12-letter'),contain:node.hasAttribute('data-p12-contain')});
    });
  };
  H.creatureArt = {chain:creatureChain,paint:creaturePaint,types:creatureTypes};
  var psRefresh = function (force) {
    psBoot();
    if (!psvc || !H.alive) return Promise.resolve();
    var saveId = psSyncScope(), revision = PSS.refresh;
    if (force) { revision = ++PSS.refresh; PSS.loaded = {}; }
    var loaded = PSS.loaded || (PSS.loaded = {});
    var team = (viewState() && viewState().team) || [];
    var active = {};
    team.forEach(function (b) { active[psKeyOf(b)] = true; });
    Object.keys(PSS.over).forEach(function (key) {
      if (active[key]) return;
      try { PSS.over[key].handle.dispose(); } catch (e) {}
      delete PSS.over[key]; delete loaded[key];
    });
    return Promise.all(team.map(function (b) {
      var id;
      try { id = psIdOf(b); } catch (e) { return null; }
      var key = psKeyOf(b);
      if (loaded[key]) return null;
      loaded[key] = true;
      return psvc.resolve(id, function (sp) { return sprGet(sp); }).then(function (found) {
        if (!H.alive || psSaveId() !== saveId || PSS.refresh !== revision) return;
        var old = PSS.over[key];
        if (found && found.kind === 'player' && found.record) {
          var h = PS.displayAsset(found.record, window.URL);
          if (old && old.url === h.url && old.mode === h.mode) { h.dispose(); return; }
          if (old) { try { old.handle.dispose(); } catch (e) {} }
          PSS.over[key] = { url: h.url, mode: h.mode, handle: h, key: found.record.source || 'player' };
          uiDirty = true;
        } else if (old) {
          try { old.handle.dispose(); } catch (e) {}
          delete PSS.over[key]; uiDirty = true;
        }
      }).catch(function (e) {
        if (PSS.refresh !== revision || psSaveId() !== saveId) return;
        delete loaded[key]; PSS.err = String(e && (e.code || e.message) || e);
      });
    }));
  };
  // 编辑会话：打开时把「存档+分支+这一只」整个绑进会话；生成/保存都用会话里的 identity，
  // 不再在保存时重新取当前 team[idx]，否则换目标会把 A 的结果写进 B（初审 P0）。
  var PSEDIT = { tab: 'link', gen: null, pick: 'transparent', busy: false, msg: '', urls: [], sess: null, prompt: null, saveDefault: false, sequence: 0, controller: null };
  var psUrlsDrop = function () { (PSEDIT.urls || []).forEach(function (u) { try { URL.revokeObjectURL(u); } catch (e) {} }); PSEDIT.urls = []; };
  var psCfgQueue = Promise.resolve();
  var psLoadCfg = function () {
    if (!psvc) return;
    var revision = PSS.cfgRevision;
    pstore.getSettings().then(function (raw) {
      if (!H.alive || PSS.cfgRevision !== revision) return;
      PSS.cfg = PS.settingsOf(raw); uiDirty = true;
      if (PSEDIT.sess && psSessLive(PSEDIT.sess.token)) pvEditRender();
    }).catch(function (e) { PSS.err = String(e && e.code || e); });
  };
  // 先更新内存快照，再串行持久化，避免连续输入用旧配置互相覆盖。
  var psSaveCfg = function (raw, repaint) {
    var next = PS.settingsOf(raw), revision = ++PSS.cfgRevision;
    PSS.cfg = next;
    psCfgQueue = psCfgQueue.catch(function () {}).then(function () { return pstore.setSettings(next); });
    return psCfgQueue.then(function () {
      if (!H.alive || PSS.cfgRevision !== revision) return;
      PSS.err = '';
      if (repaint) { render(); if (PSEDIT.sess && psSessLive(PSEDIT.sess.token)) pvEditRender(); }
    }).catch(function (e) {
      if (!H.alive || PSS.cfgRevision !== revision) return;
      PSS.err = '设置保存失败：' + String(e && (e.code || e.message) || e);
      uiDirty = true;
    });
  };
  var psEditBox = function (on) {
    if (!pv) return;
    if (on) {
      pv.setAttribute('data-mode', 'edit');
    } else {
      pv.removeAttribute('data-mode');
    }
  };
  var psEndEdit = function () {
    PSEDIT.sequence++;
    if (PSEDIT.controller) { try { PSEDIT.controller.abort(); } catch (e) {} }
    PSEDIT.controller = null; PSEDIT.sess = null; PSEDIT.gen = null; PSEDIT.busy = false;
    PSEDIT.prompt = null; PSEDIT.saveDefault = false; PSEDIT.msg = '';
    psUrlsDrop(); psEditBox(false);
  };
  var psSession = function (i) {
    var team = (viewState() && viewState().team) || [];
    var b = team[i];
    if (!b) return null;
    var id = psIdOf(b);
    return { index: i, nick: b.nick || b.species, species: b.species || b.nick, stage: b.stage || '', types: (b.types || []).slice(), id: id, key: psKeyOf(b), token: ++PSEDIT.sequence };
  };
  var psOpenEdit = function (i, tab) {
    psBoot(); psSyncScope(); psEndEdit();
    PSEDIT.tab = (tab === 'upload' || tab === 'gen') ? tab : 'link';
    PSEDIT.sess = psSession(i);
    if (!PSEDIT.sess) { pvClose(); return; }
    psEditBox(true); pvEditRender();
  };
  var psSessLive = function (token) {
    var sess = PSEDIT.sess;
    if (!H.alive || !sess || sess.token !== token) return false;
    if (sess.id.saveId !== psSaveId()) { pvClose(); return false; }
    var team = (viewState() && viewState().team) || [];
    if (!team.some(function (b) { return psKeyOf(b) === sess.key; })) { pvClose(); return false; }
    return true;
  };
  var pvEditRender = function () {
    var sess = PSEDIT.sess;
    if (!sess || !pv || !psSessLive(sess.token)) return;
    psUrlsDrop();
    var fallback = sprGet(sess.species);
    var cur = PSS.over[sess.key] || (fallback ? { url: fallback, mode: 'transparent' } : null);
    var cfg = PSS.cfg || PS.settingsOf(null);
    var av = PS.available(cfg, PS.readPlatform(window));
    var withDefault = !!sprGet(sess.species);
    var tabBtn = function (k, label) {
      return '<button type="button" data-ptab="' + k + '" style="border:1px solid #c9d6e8;border-radius:999px;padding:3px 12px;font:700 12px/1.6 inherit;cursor:pointer;background:' +
        (PSEDIT.tab === k ? '#1b2340;color:#fff' : '#fff;color:#1b2340') + '">' + label + '</button>';
    };
    var previewBox = '<div style="width:min(220px,100%);aspect-ratio:2/3;max-height:44vh;margin:0 auto;border:1.5px solid #cfe0f5;background:' +
      (cur && cur.mode === 'transparent' ? '#1b2340' : '#f2f7fe') + ';background-size:contain;background-repeat:no-repeat;background-position:center;' +
      (cur ? 'background-image:url(\'' + esc(cur.url) + '\')' : '') + '"></div>';
    var body = '';
    if (PSEDIT.tab === 'link') {
      body = '<div style="margin-top:8px"><input data-purl placeholder="https://…（透明底 PNG 直链）" style="width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid #c9d6e8;border-radius:8px;font:inherit;font-size:12px"></div>' +
        '<div style="margin-top:4px;font-size:11px;color:#5a6480">建议用透明底 PNG，原样显示（不裁、不抠）。</div>' +
        '<div style="margin-top:8px"><button type="button" data-psave="link" style="border:1px solid #c9d6e8;background:#fff;border-radius:8px;padding:4px 12px;font:inherit;cursor:pointer">保存链接</button></div>';
    } else if (PSEDIT.tab === 'upload') {
      body = '<label data-pdrop="1" style="display:block;margin-top:8px;border:2px dashed #c9d6e8;border-radius:8px;padding:18px 12px;text-align:center;cursor:pointer;font-size:12px;color:#5a6480">' +
        '点击或拖入图片<input type="file" accept="image/png,image/jpeg,image/webp" data-pfile style="display:none"></label>' +
        '<div style="margin-top:6px;font-size:11px;color:#5a6480">PNG／JPEG／WebP，原样保存（最多 2MB），不压缩、不抠图。</div>';
    } else {
      var subj = esc([sess.species, sess.types.join('·'), sess.stage].filter(Boolean).join('　'));
      var info = PS.confirmationInfo(cfg);
      var reasonText = {
        MISSING_TOKEN: '去 RP-Hub 设置里填写生图令牌，或在手环·设置·立绘里填自定义接口。',
        INVALID_URL: '自定义接口地址不对：要 http(s)，NAI 模板还要含 {tag}{w}{h}。',
        INVALID_TEMPLATE: 'NAI 模板必须含 {tag}、{w}、{h} 三个占位符。',
        MISSING_REMOVAL_TOKEN: '外部抠图要填地址和密钥（手环·设置·立绘）。',
        INVALID_REMOVAL_URL: '外部抠图地址不对：要 http(s)。',
      }[av.reason] || ('配置不可用：' + av.reason);
      body = '<div style="margin-top:8px;font-size:12px;line-height:1.9">' + subj + '</div>' +
        '<div style="font-size:12px;color:#5a6480">将消耗 ' + info.generationRequests + ' 次生图（' + (cfg.provider === 'rphub' ? 'RP-Hub 自带接口' : (cfg.provider === 'nai' ? 'NAI 模板' : 'OpenAI 兼容')) + '）' +
        (info.backgroundRequests ? '，外部抠图另发 ' + info.backgroundRequests + ' 次' : '') + '</div>' +
        (av.enabled
          ? '<div style="margin-top:8px"><button type="button" data-pgen="1"' + (PSEDIT.busy ? ' disabled' : '') + ' style="border:2px solid #2b2623;background:#ffc93c;border-radius:8px;padding:6px 16px;font:900 13px/1.6 inherit;cursor:pointer">' + (PSEDIT.busy ? '生成中…' : '确认生成') + '</button></div>'
          : '<div style="margin-top:8px"><button type="button" disabled style="border:1px solid #c9d6e8;background:#eef1f6;color:#9aa4b8;border-radius:8px;padding:6px 16px;font:700 13px/1.6 inherit">确认生成</button></div>' +
            '<div style="margin-top:6px;font-size:11px;color:#b0213a">' + esc(reasonText) + '</div>');
      var pre = PSEDIT.prompt != null ? PSEDIT.prompt : PS.promptOf({ species: sess.species, types: sess.types, stage: sess.stage }, cfg);
      body += '<div style="margin-top:10px"><div style="font-size:11px;color:#5a6480">本次提示词（可改，只作用这一次；勾选才存默认）</div>' +
        '<textarea data-pprompt rows="3" style="width:100%;box-sizing:border-box;border:1px solid #c9d6e8;border-radius:6px;padding:6px 8px;font:12px/1.6 inherit">' + esc(pre) + '</textarea>' +
        '<label style="font-size:11px;display:block;margin-top:4px"><input type="checkbox" data-psavedef' + (PSEDIT.saveDefault ? ' checked' : '') + '> 存为我的默认</label></div>';
      if (PSEDIT.gen) {
        var mkPick = function (k, label, hint, blob, dark) {
          var url = blob ? URL.createObjectURL(blob) : null;
          if (url) PSEDIT.urls.push(url);
          return '<div data-ppick="' + k + '" style="cursor:pointer;width:150px">' +
            '<div style="width:150px;height:225px;box-sizing:border-box;border:3px solid ' + (PSEDIT.pick === k ? '#ff3b4e' : '#dbe6f3') + ';border-radius:6px;background:' +
            (dark ? '#2b2623' : '#f6f8fb') + ';background-size:contain;background-repeat:no-repeat;background-position:center;' +
            (url ? 'background-image:url(\'' + url + '\')' : '') + '"></div>' +
            '<div style="text-align:center;font-size:11px;margin-top:4px;font-weight:900">' + label + '</div>' +
            '<div style="text-align:center;font-size:10px;color:#8a7b6b">' + hint + '</div></div>';
        };
        body += '<div style="display:flex;gap:10px;margin-top:10px;flex-wrap:wrap;justify-content:center">' +
          (PSEDIT.gen.transparent ? mkPick('transparent', '透明版', '边缘可能不干净', PSEDIT.gen.transparent, true) : '') +
          (PSEDIT.gen.card ? mkPick('card', '卡框版', '保留白底，像一张卡', PSEDIT.gen.card, false) : '') + '</div>' +
          '<div style="margin-top:8px;text-align:center"><button type="button" data-psave="generated" style="border:2px solid #2b2623;background:#fff;border-radius:8px;padding:4px 14px;font:700 13px/1.6 inherit;cursor:pointer">保存选中的一张</button></div>';
      }
    }
    pv.innerHTML = '<button class="p12-pv-x" data-k="pv-close" aria-label="关闭">✕</button>' +
      '<div style="font-weight:900;font-size:15px">立绘 · ' + esc(sess.nick) + '</div>' +
      '<div style="color:#5a6480;font-size:11px;margin:2px 0 6px">' + esc([sess.species, sess.stage, sess.types.join('·')].filter(Boolean).join(' · ')) + '</div>' +
      previewBox +
      '<div style="display:flex;gap:6px;margin-top:10px;justify-content:center">' + tabBtn('link', '粘贴链接') + tabBtn('upload', '上传本地') + tabBtn('gen', '生成一张') + '</div>' +
      body +
      '<div style="display:flex;gap:6px;margin-top:12px">' +
      (withDefault ? '<button type="button" data-psave="restore" style="border:1px solid #c9d6e8;background:#fff;border-radius:8px;padding:4px 12px;font:inherit;cursor:pointer">恢复默认</button>' : '') +
      '</div>' +
      '<div data-pmsg style="color:#b0213a;font-size:11px;margin-top:6px">' + esc(PSEDIT.msg || '') + '</div>' +
      '<div style="margin-top:8px;color:#8a7b6b;font-size:11px">图片只存在本机浏览器；密钥不写进聊天、不导出。</div>';
    pvName = '';
    clsT(pv, 'on', true);
  };
  var psGenerate = function () {
    var sess = PSEDIT.sess;
    if (!sess || !psvc || PSEDIT.busy || !psSessLive(sess.token)) return;
    var token = sess.token;
    var promptBox = pv ? pv.querySelector('[data-pprompt]') : null;
    var edited = promptBox ? promptBox.value : PSEDIT.prompt;
    var saveDef = !!(pv && pv.querySelector('[data-psavedef]') && pv.querySelector('[data-psavedef]').checked);
    PSEDIT.prompt = edited; PSEDIT.saveDefault = saveDef;
    if (saveDef && edited != null && pstore) psSaveCfg(PS.applyPromptEdit(PSS.cfg || PS.settingsOf(null), edited, true), false);
    var controller = typeof AbortController === 'function' ? new AbortController() : null;
    PSEDIT.controller = controller; PSEDIT.busy = true; PSEDIT.msg = '生成中…'; pvEditRender();
    var requestCfg = PS.settingsOf(PSS.cfg);
    // 兼容玩家填裸域名：URL对象把空pathname还原为/，旧适配器追加路径会产生//v1。
    // 仅规范本次OpenAI请求副本，不改变玩家保存的地址，也不改后端模块内部。
    if (requestCfg.provider === 'openai') {
      try { var endpoint = new URL(requestCfg.url); if (endpoint.pathname === '/') { endpoint.pathname = '/v1'; requestCfg.url = endpoint.href; } } catch (e) {}
    }
    psvc.generate({
      identity: sess.id, confirmed: true, settings: requestCfg, platform: PS.readPlatform(window),
      signal: controller ? controller.signal : undefined,
      prompt: edited == null ? undefined : edited,
      subject: { species: sess.species, types: sess.types, stage: sess.stage },
    }).then(function (r) {
      if (!psSessLive(token)) return;                       // 迟到响应：目标已换，丢弃
      PSEDIT.controller = null; PSEDIT.busy = false; PSEDIT.gen = r; PSEDIT.pick = r.transparent ? 'transparent' : 'card';
      PSEDIT.msg = r.warning === 'BACKGROUND_FAILED' ? '去背景失败，已保留卡框版；没有重新生图。' : '';
      pvEditRender();
    }).catch(function (e) {
      if (!psSessLive(token)) return;
      PSEDIT.controller = null; PSEDIT.busy = false; PSEDIT.msg = '生成失败：' + String(e && (e.code || e.message) || e); pvEditRender();
    });
  };
  var psSaved = function (sess, result) {
    if (!H.alive || sess.id.saveId !== psSaveId()) return;
    if (psSessLive(sess.token)) PSEDIT.msg = result && result.warning === 'STORAGE_CLEANUP_RECOMMENDED' ? '已保存；本地图片超过 50 张，建议清理不用的立绘。' : '';
    // 已确认的保存可在关窗后完成，但不能重开窗口；缓存仍须刷新。
    return psRefresh(true).then(function () {
      if (!H.alive || sess.id.saveId !== psSaveId()) return;
      if (psSessLive(sess.token)) pvEditRender();
      render();
    });
  };
  var psSaveError = function (at, e) {
    if (!psSessLive(at)) return;
    PSEDIT.msg = '保存失败：' + String(e && (e.code || e.message) || e); pvEditRender();
  };
  var psSaveGenerated = function () {
    var sess = PSEDIT.sess;
    if (!sess || !psvc || !PSEDIT.gen || !psSessLive(sess.token)) return;
    var at = sess.token, id = sess.id;
    psvc.saveGenerated(id, PSEDIT.gen, PSEDIT.pick).then(function (result) {
      if (psSessLive(at)) PSEDIT.gen = null;
      return psSaved(sess, result);
    }).catch(function (e) { psSaveError(at, e); });
  };
  var psSaveLink = function (url) {
    var sess = PSEDIT.sess;
    if (!sess || !psvc || !psSessLive(sess.token)) return;
    var at = sess.token, id = sess.id;
    psvc.saveLink(id, url).then(function (r) { return psSaved(sess, r); }).catch(function (e) { psSaveError(at, e); });
  };
  var psRestore = function () {
    var sess = PSEDIT.sess;
    if (!sess || !psvc || !psSessLive(sess.token)) return;
    var at = sess.token, id = sess.id;
    psvc.restore(id).then(function (r) { return psSaved(sess, r); }).catch(function (e) { psSaveError(at, e); });
  };
  var psUpload = function (file) {
    var sess = PSEDIT.sess;
    if (!sess || !psvc || !file || !psSessLive(sess.token)) return;
    var at = sess.token, id = sess.id;
    psvc.saveUpload(id, file).then(function (r) { return psSaved(sess, r); }).catch(function (e) { psSaveError(at, e); });
  };
  H.portrait = {
    boot: psBoot, refresh: function () { return psRefresh(true); }, edit: psOpenEdit, restore: psRestore,
    state: function () {
      psSyncScope();
      return {
        ready: PSS.ready, err: PSS.err, tab: PSEDIT.tab, busy: PSEDIT.busy, msg: PSEDIT.msg,
        hasGen: !!PSEDIT.gen, pick: PSEDIT.pick, cfg: PSS.cfg || null,
        sess: PSEDIT.sess ? { nick: PSEDIT.sess.nick, key: PSEDIT.sess.key, token: PSEDIT.sess.token } : null,
        over: Object.keys(PSS.over).map(function (k) { return { key: k, url: PSS.over[k].url, mode: PSS.over[k].mode }; }),
      };
    },
    // 仅供离线测试：塞生成结果（绑定当前会话）
    __setGen: function (g, pick) {
      if (!PSEDIT.sess || !psSessLive(PSEDIT.sess.token)) return;
      PSEDIT.gen = g || null; PSEDIT.pick = pick || 'transparent'; pvEditRender();
    },
  };

  // 拖动：默认停靠右下角；拖过就改成 left/top，松手停在原地不吸边，按胶囊真实宽高夹紧边界。


  // 钩子自己的记录：字比正文小、颜色淡，放在抽屉底部折叠区（母版 .p12-diag）
  var recHtml = function (r, full) {
    var W = 'color:#b0213a';
    if (r.err) return '<div style="' + W + '">' + esc(r.at) + ' 出错，本次已按原生发出：' + esc(r.err) + '</div>';
    if (!full) {
      return '<div style="padding:4px 0;border-top:1px dashed var(--line)">' + esc(r.at) + ' · 第 ' + r.turn + ' 轮　' +
        (r.skip ? '<span style="' + W + '">' + esc(r.skip) + '</span>' : '撤下 ' + r.nativeCount + ' 条 → 抽中 ' + r.pick.length + ' 条 / ' + r.injectedChars + ' 字') + '</div>';
    }
    var h = '<div style="margin:6px 0 2px"><b>本轮 · 第 ' + r.turn + ' 轮 · ' + esc(r.at) + '</b></div>';
    h += '<div style="margin-bottom:4px">' + esc(r.scene || '—') + '</div>';
    if (r.skip) return h + '<div style="' + W + '">' + esc(r.skip) + '</div>';
    h += '<div style="margin:4px 0">原生撤下 ' + r.nativeCount + ' 条 / ' + r.nativeChars + ' 字 · 候选 ' + r.candCount +
      '（冷却 ' + r.cooledCount + '）· 抽中 ' + r.pick.length + ' 条 / ' + r.injectedChars + ' 字</div>';
    r.pick.forEach(function (p) { h += '<div style="margin:3px 0;padding:5px 8px;background:var(--sky3);border-radius:8px"><b>' + esc(p.entry) + '</b>　' + esc(p.text.replace(/^(- |\d+\. )/, '')) + '</div>'; });
    h += '<details><summary>发给 AI 的原文</summary><pre style="white-space:pre-wrap;word-break:break-all;font-size:11px">' + esc(r.block) + '</pre></details>';
    return h;
  };

  // 属性色表（照录母版文末 21 种；单属性时 --p1/--p2 同一个色）
  var TYPEC = {
    '一般': '#a3a08c', '普通': '#a3a08c', '火': '#ff7a2f', '水': '#3d8bff', '草': '#4cbf5b', '电': '#f5c400',
    '冰': '#47c6e8', '格斗': '#e2493c', '毒': '#a35bd1', '地面': '#c9963f', '飞行': '#8aa7ff', '超能力': '#ff5d8f',
    '超能': '#ff5d8f', '虫': '#9cbf2b', '岩石': '#b8a15a', '幽灵': '#6b5bb8', '龙': '#5a4fe0', '恶': '#5a4a44',
    '钢': '#8fa3b8', '妖精': '#ff9ec7', '机械': '#5f7a8c', '侵蚀': '#7a8a3a', '噬血': '#b0213a'
  };
  var tyC = function (t) { return TYPEC[String(t || '').trim()] || '#a3a08c'; };

  // 六个页签（data-p 照母版：team / sch / bag / fav / msg / dex）
  // 阶段等级上限（数值表 v1：幼 15 / 成 35 / 成熟 60 / 完全体 85 / 究极体 100）
  var STAGE_CAP = { '幼年期': 15, '成长期': 35, '成熟期': 60, '完全体': 85, '究极体': 100 };
  var stageCap = function (stage) { return STAGE_CAP[String(stage || '')] || null; };
  // 一条两段式进度条：等级条（到上限卡瓶颈）+ 成长条
  var bar = function (pct, color, tall) {
    var w = Math.max(0, Math.min(100, +pct || 0));
    return '<div style="height:' + (tall ? 7 : 5) + 'px;border-radius:4px;background:#e8eef8;overflow:hidden">' +
      '<i style="display:block;height:100%;width:' + w + '%;background:' + color + ';border-radius:4px"></i></div>';
  };
  var lvLine = function (b) {
    var cap = stageCap(b.stage);
    var lv = b.level == null ? null : +b.level;
    var need = b.expNeed == null ? null : +b.expNeed;
    var exp = b.exp == null ? null : +b.exp;
    var pct = (need && exp != null) ? (exp / need * 100) : (b.bottleneck ? 100 : 0);
    var head = '等级 ' + (lv == null ? '未登记' : 'Lv ' + lv + (cap ? ' / ' + cap : '')) +
      (b.bottleneck ? '　<b style="color:#b0213a">瓶颈</b>' : '') +
      (need && exp != null ? '　<span style="color:var(--ink2);font-weight:400">经验 ' + exp + ' / ' + need + '</span>' : '');
    return '<div style="margin-top:6px;font-size:12px;font-weight:900">' + head + '</div>' + bar(pct, b.bottleneck ? '#b0213a' : '#5fb8ff', true);
  };
  var growthLine = function (b) {
    var g = b.growth == null ? null : +b.growth;
    return '<div style="margin-top:6px;font-size:12px;font-weight:900">成长 ' + (g == null ? '未登记' : g + ' / 100') +
      (g >= 100 ? '　<b style="color:#b0213a">可进化</b>' : '') + '</div>' + bar(g == null ? 0 : g, '#ffc93c');
  };
  var TABS = [['team', '队伍'], ['sch', '年历'], ['bag', '雷达'], ['fav', '好感'], ['msg', '讯息'], ['dex', '图鉴'], ['sys', '设置']];
  var tab = 'team', selBeast = 0, calY = 0, calM = 0, calSel = 0;
  var pad2 = function (n) { return ('0' + n).slice(-2); };
  var clampPct = function (v) { return Math.max(0, Math.min(100, isFinite(v) ? v : 0)); };

  var HUD_ICON_KEY = {
    '一般': 'type-normal', '普通': 'type-normal', '草': 'type-grass', '火': 'type-fire', '水': 'type-water',
    '电': 'type-electric', '冰': 'type-ice', '格斗': 'type-fighting', '毒': 'type-poison', '地面': 'type-ground',
    '飞行': 'type-flying', '超能力': 'type-psychic', '超能': 'type-psychic', '虫': 'type-bug', '岩石': 'type-rock',
    '幽灵': 'type-ghost', '龙': 'type-dragon', '恶': 'type-dark', '钢': 'type-steel', '妖精': 'type-fairy',
    '机械': 'type-machine', '侵蚀': 'type-erosion', '噬血': 'type-blood'
  };
  var hudTypeIcon = function (t, withBadge) {
    var clean = String(t || '').replace(/属性$/, '').trim();
    if (!clean) return '';
    var icons = window.P12_UI_ICONS || {};
    var u = icons[HUD_ICON_KEY[clean]];
    var img = u ? '<img src="' + esc(u) + '" alt="' + esc(clean) + '" title="' + esc(clean) + '">' : '';
    var pill = withBadge ? '<span class="p12-t" style="--tc:' + tyC(clean) + '">' + esc(clean) + '</span>' : '';
    if (!img && !withBadge) return '<span class="p12-t" style="--tc:' + tyC(clean) + '">' + esc(clean) + '</span>';
    return '<span class="v7-ti">' + img + pill + '</span>';
  };
  var segs12 = function (pct, cls) {
    var p = clampPct(pct), lit = p <= 0 ? 0 : Math.max(1, Math.round(p / 100 * 12)), s = '';
    for (var i = 0; i < 12; i++) s += '<i' + (i < lit ? ' class="on"' : '') + '></i>';
    return '<div class="v7-seg-row ' + cls + '">' + s + '</div>';
  };
  var pickRadarArt = function (placeTxt) {
    if (window.P12ProseV7 && typeof window.P12ProseV7.pickSceneArt === 'function') {
      return window.P12ProseV7.pickSceneArt(placeTxt);
    }
    var ter = window.P12_TERRAIN_ASSETS || {};
    return { url: ter.street || '', tag: 'AREA' };
  };

  // 在场／随行：账本存字符串，UI 桥存 {name, note}，两种都认
  var ppl = function (a) {
    return (a || []).map(function (x) {
      var nm = typeof x === 'string' ? x : (x && (x.name || x.nick)) || '';
      var nt = typeof x === 'string' ? null : (x && x.note) || null;
      nm = String(nm || '').replace(/\s+/g, ' ').trim();
      var m = nm.match(/^(.{1,12}?)\s*[（(]([^）)]{1,40})[）)]\s*$/);
      if (m && !nt) { nm = m[1].trim(); nt = m[2].trim(); }
      return { name: nm, note: nt ? String(nt).trim() : null };
    }).filter(function (x) { return x.name; });
  };
  var favors = function (a) {
    return (a || []).map(function (x) {
      if (typeof x === 'string') { var m = x.trim().match(/^(Hong Hualing|Celeste Vale|\S+)\s+(.*)$/i); return m ? { who: m[1], text: m[2] } : { who: x, text: '' }; }
      return { who: x.who || '', text: x.text || '' };
    }).filter(function (x) { return x.who || x.text; });
  };
  var empty = function (txt) { return '<div class="p12-empty">' + esc(txt) + '</div>'; };

  // 周边在场实景雷达横幅（保留 .p12-pa[data-pa] 点击弹出全身立绘预览）
  var presentHtml = function (s) {
    var pr = ppl(s.present), oth = ppl(s.others), all = pr.concat(oth);
    var rawPlace = (s.scene && s.scene.place) || '';
    var parts = String(rawPlace).split(/[·|｜]/).map(function (x) { return x.trim(); }).filter(Boolean);
    var shortPlace = parts.length >= 2 ? parts.slice(-2).join(' · ') : (rawPlace || '当前坐标未知');
    var picked = pickRadarArt(rawPlace);
    var bgSt = picked.url ? ' style="background-image:url(\'' + esc(picked.url) + '\')"' : '';
    var avs = all.map(function (x) {
      var a = avatarOf(x.name, x.note, 'head');
      return '<button type="button" class="p12-pa" data-pa="' + esc(x.name) + '" data-sub="' + esc(x.note || '') +
        '" title="' + esc(x.name + (x.note ? ' · ' + x.note : '')) + '" aria-label="查看 ' + esc(x.name) + ' 的立绘">' +
        avHtml(a, 'p12-pa-av', x.name) +
        '<span class="p12-pa-tx"><b class="p12-pa-nm">' + esc(x.name) + '</b>' +
        (x.note ? '<i class="p12-pa-note">' + esc(x.note) + '</i>' : '') + '</span></button>';
    }).join('');
    return '<div class="v7-radar-banner"' + bgSt + '>' +
      '<div class="v7-radar-txt"><small>● RADAR // 周边在场</small><b>' + esc(shortPlace) + '</b></div>' +
      (avs ? '<div class="v7-radar-avs">' + avs + '</div>' : '<span style="position:relative;z-index:2;font-size:11px;color:#cbd5e1">独自行动</span>') +
      '</div>';
  };

  var parseMoveInfo = function (m, fallbackType) {
    if (m && typeof m === 'object') {
      return {
        name: String(m['名'] || m.name || ''),
        type: String(m['属性'] || m.type || fallbackType || '').replace(/属性$/, ''),
        tier: String(m['档'] || m.tier || '')
      };
    }
    var raw = String(m || '').trim();
    var mm = raw.match(/^(.+?)[（(]([^）)]+)[）)]\s*$/);
    if (mm) {
      var segs = mm[2].split(/[·｜|\/]/).map(function (x) { return x.trim(); });
      return { name: mm[1].trim(), type: (segs[0] || fallbackType || '').replace(/属性$/, ''), tier: segs[1] || '' };
    }
    return { name: raw, type: String(fallbackType || '').replace(/属性$/, ''), tier: '' };
  };
  var moveLabel = function (m) {
    if (!m || typeof m !== 'object') return String(m || '');
    var name = m['名'] || m.name || '', type = m['属性'] || m.type, tier = m['档'] || m.tier;
    return name + (type && tier ? '（' + type + '·' + tier + '）' : '');
  };

  // ① 队伍页：6 格切角槽 + 冰蓝坐标网格全息主卡（含 ⇄ 朝向翻转校准 & ✎ 立绘） + 双列切角四招卡 + 实景雷达横幅
  var teamHtml = function () {
    var s = viewState();
    if (!s) return empty(PARSER ? '还没读到 AI 回复里的 <status>。装钩子后下一轮自动读。' : '正文解析器没装上，手环读不了 <status>。');
    var team = s.team || [];
    if (!team.length) return empty('尚未结契搭档异兽 · 去野外探索或完成登记吧') + presentHtml(s);
    if (selBeast >= team.length) selBeast = 0;

    // 顶部 6 格切角槽位条
    var strip = '<div class="v7-pod-strip">';
    for (var si = 0; si < 6; si++) {
      var sb = team[si];
      if (sb) {
        var shp = sb.hp == null ? 100 : clampPct(sb.hp);
        var sbChain = creatureChain(sb.species || sb.nick, sb.types, sb);
        var sbUrl = sbChain.length ? sbChain[0].url : '';
        strip += '<div class="v7-pod-slot' + (si === selBeast ? ' sel' : '') + '" data-beast="' + si + '" title="' + esc((sb.nick || sb.species) + ' HP ' + shp + '%') + '">' +
          '<div class="pod-spr"' + creatureAttrs(sb.species || sb.nick, sb.types, sb) + ' data-p12-contain=""' + (sbUrl ? ' style="background-image:url(\'' + esc(sbUrl) + '\')"' : '') + '></div>' +
          '<div class="pod-hp' + (shp < 30 ? ' low' : '') + '"><i style="width:' + shp + '%"></i></div></div>';
      } else {
        strip += '<div class="v7-pod-slot empty">+</div>';
      }
    }
    strip += '</div>';

    var b = team[selBeast] || {};
    var ts = (b.types || []).filter(Boolean);
    var spName = b.species || b.nick || '';
    var bChain = creatureChain(spName, b.types, b);
    var bInitUrl = bChain.length ? bChain[0].url : '';
    var isFlipped = typeof batFlipOf === 'function' ? batFlipOf(spName) : false;
    var hpVal = b.hp == null ? 100 : clampPct(b.hp);
    var cap = stageCap(b.stage);
    var expPct = (b.expNeed && b.exp != null) ? clampPct(b.exp / b.expNeed * 100) : (b.bottleneck ? 100 : 0);
    var grwVal = b.growth == null ? 0 : clampPct(+b.growth);

    var hero = '<div class="v7-beast-hero">' +
      (b.level != null ? '<div class="v7-lv-wm">LV.' + esc(b.level) + '</div>' : '') +
      '<div class="v7-hero-tools">' +
        (spName ? '<button type="button" class="v7-tool-btn' + (isFlipped ? ' on' : '') + '" data-pflip="' + esc(spName) + '" title="切换该物种立绘左右朝向（同步对战舞台）">⇄ 朝向</button>' : '') +
        '<button type="button" class="v7-tool-btn p12-pedit" data-pedit="' + selBeast + '" aria-label="设置' + esc(b.nick || spName || '异兽') + '的立绘">✎ 立绘</button>' +
      '</div>' +
      '<div class="v7-hero-grid">' +
        '<div>' +
          '<div class="v7-b-tags">' +
            ts.map(function (t) { return hudTypeIcon(t, false); }).join('') +
            (b.bondTier || b.bond != null ? '<span class="v7-bond-pill">♥ ' + esc(b.bondTier || ('羁绊 ' + b.bond)) + '</span>' : '') +
          '</div>' +
          '<div class="v7-b-nm">' + esc(b.nick || spName || '未名') + '</div>' +
          '<div class="v7-b-sub">' + esc([b.stage, spName !== b.nick ? spName : null, b.where].filter(Boolean).join(' · ') || '阶段未登记') + '</div>' +
          '<div class="v7-seg-lbl"><span>HP 体力</span><b>' + (b.hp == null ? '—' : hpVal + '%') + '</b></div>' +
          segs12(hpVal, 'hp' + (hpVal < 30 ? ' low' : '')) +
          '<div class="v7-seg-lbl"><span>EXP 经验' + (b.level != null ? ' · Lv ' + b.level + (cap ? '/' + cap : '') : '') + '</span><b' + (b.bottleneck ? ' style="color:var(--hot)"' : '') + '>' +
            (b.bottleneck ? '瓶颈突破待定' : (b.expNeed && b.exp != null ? b.exp + '/' + b.expNeed : '—')) + '</b></div>' +
          segs12(expPct, 'exp') +
          (b.growth != null ? '<div class="v7-seg-lbl"><span>GROWTH 成长</span><b>' + b.growth + '/100' + '</b></div>' + segs12(grwVal, 'grw') : '') +
          '<div class="v7-b-meta">' +
            (b.fatigue != null ? '<span>疲劳 ' + b.fatigue + '</span>' : '') +
            (b.training ? '<span>训练·' + esc(b.training) + '</span>' : '') +
            (b.injury && b.injury !== '无' ? '<span style="color:var(--hot);border-color:#fca5a5">伤势·' + esc(b.injury) + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="v7-b-stage">' +
          '<div class="v7-b-disc"></div>' +
          '<div class="v7-b-art' + (isFlipped ? ' is-flipped' : '') + '"' + creatureAttrs(spName, b.types, b) + ' data-p12-contain=""' + (bInitUrl ? ' style="background-image:url(\'' + esc(bInitUrl) + '\')"' : '') + '></div>' +
        '</div>' +
      '</div>' +
    '</div>';

    var mvs = (b.moves || []).map(function (m) {
      var mi = parseMoveInfo(m, ts[0]);
      var mc = tyC(mi.type || ts[0]);
      return '<div class="v7-mv-card" style="--mc:' + mc + '">' +
        hudTypeIcon(mi.type || ts[0], false) +
        '<div style="min-width:0;flex:1"><b>' + esc(mi.name || '未名招式') + '</b>' +
        '<small>' + esc([mi.type ? mi.type + '属性' : null, mi.tier ? mi.tier + '档' : null].filter(Boolean).join(' · ') || '常规招式') + '</small></div></div>';
    }).join('');
    var mvBlock = mvs ? '<div class="v7-move-grid">' + mvs + '</div>' : '';
    var storeBlock = (b.storage && b.storage.length) ? '<div class="v7-store-line"><b>招式仓库：</b>' + esc(b.storage.map(moveLabel).join(' ／ ')) + '</div>' : '';

    return strip + hero + mvBlock + storeBlock + presentHtml(s);
  };

  // ② 年历日程页：机能深蓝标题头 + 7 列交互日历 + 橙标约定 & 青标世界年历
  var calGrid = function () {
    var now = sceneDate();
    var evs = calEvents();
    var y = calY || (now ? now.y : 2000), m = calM || (now ? now.m : (evs[0] ? evs[0].sm : 1));
    var n = daysIn(y, m);
    var monthEvs = evs.filter(function (e) {
      for (var d = 1; d <= n; d++) { if (inRange(e, m, d)) return true; }
      return false;
    });
    var wins = windowDays({});
    var first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay(), cells = '', i, d;
    for (i = 0; i < first; i++) cells += '<span></span>';
    for (d = 1; d <= n; d++) {
      var es = monthEvs.filter(function (e) { return inRange(e, m, d); });
      var wd = wins.filter(function (x) { return x.m === m && x.d === d; })[0];
      var isToday = !!(now && y === now.y && m === now.m && d === now.d);
      var isSel = calSel === d;
      var cls = 'dy' + (isToday ? ' today' : '') + (isSel ? ' sel' : '') + (wd ? ' win' : '');
      var stBtn = 'border:1.5px solid ' + (isSel ? 'var(--sky)' : (isToday ? 'var(--ink)' : '#e2ecf9')) + ';' +
        'background:' + (isToday ? 'var(--ink)' : (isSel ? '#e0f2fe' : (wd ? '#fff3e6' : '#fff'))) + ';' +
        'color:' + (isToday ? '#fff' : (wd ? 'var(--sun)' : 'var(--ink)')) + ';' +
        'font:900 12px/1 "Bahnschrift",sans-serif;cursor:pointer;padding:0;height:33px;position:relative';
      cells += '<button type="button" class="' + cls + '" data-day="' + d + '" style="' + stBtn + '">' + d +
        (es.length ? '<i class="dot" style="position:absolute;left:50%;bottom:3px;width:5px;height:3px;margin-left:-2.5px;background:' + KINDS[es[0].kind].c + '"></i>' : '') +
        (wd ? '<i class="wdot" style="position:absolute;left:3px;right:3px;bottom:0;height:2.5px;background:var(--sun)"></i>' : '') +
        '</button>';
    }
    var head = '<div class="v7-sec-hd"><span>📅 年历 CAL · ' + (now ? y + '-' + pad2(m) : pad2(m) + ' 月') + '</span>' +
      '<span style="display:inline-flex;gap:4px">' +
      [['0', '今'], ['-1', '‹'], ['1', '›']].map(function (x) {
        return '<button type="button" data-cm="' + x[0] + '" style="width:24px;height:22px;padding:0;border:1px solid rgba(255,255,255,.35);background:rgba(255,255,255,.12);color:#fff;font:900 11px/1 sans-serif;cursor:pointer">' + x[1] + '</button>';
      }).join('') + '</span></div>';
    var wk = ['日', '一', '二', '三', '四', '五', '六'].map(function (x) { return '<span>' + x + '</span>'; }).join('');
    var list = calSel ? monthEvs.filter(function (e) { return inRange(e, m, calSel); }) : monthEvs;
    var h = head +
      '<div style="background:#fff;border:1.5px solid var(--line);padding:9px;margin-bottom:9px">' +
        '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px;font:900 10.5px/1.4 inherit;color:var(--ink2);text-align:center;margin-bottom:4px">' + wk + '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(7,1fr);gap:3px">' + cells + '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;font:800 10px/1.2 inherit;color:var(--ink2)">' +
        [['赛事', KINDS.match.c], ['生态', KINDS.eco.c], ['节日', KINDS.fest.c], ['约定', KINDS.appt.c], ['窗口日', 'var(--sun)']].map(function (x) {
          return '<span><i style="display:inline-block;width:7px;height:7px;margin-right:3px;background:' + x[1] + '"></i>' + x[0] + '</span>';
        }).join('') + '</div>' +
      '</div>';
    h += '<div style="margin:6px 0;font:900 11px/1.2 inherit;letter-spacing:.08em;color:var(--ink2)">▸ ' + (calSel ? m + ' 月 ' + calSel + ' 日' : m + ' 月全部事项') + '</div>';
    if (!list.length) return h + empty('该时段暂无登记事项');
    list.forEach(function (e) {
      var dd = e.all ? '全年' : (e.sm === e.em && e.sd === e.ed ? pad2(e.sm) + '-' + pad2(e.sd) : pad2(e.sm) + '-' + pad2(e.sd) + '~' + pad2(e.em) + '-' + pad2(e.ed));
      var hit = e.win && !e.all ? wins.filter(function (x) { return x.title === e.title; })[0] : null;
      h += '<div class="p12-row"><span class="k">' + dd + '</span><span class="v">' + esc(e.title) +
        (e.place || e.time ? '　<i style="font-style:normal;color:var(--ink2);font-weight:600">' + esc([e.place, e.time].filter(Boolean).join(' · ')) + '</i>' : '') +
        (hit ? '<i style="font-style:normal;color:var(--sun)">　定在 ' + pad2(hit.m) + '-' + pad2(hit.d) + (hit.by === 'AI' ? '（日程已定）' : '（钩子掷）') + '</i>' : '') +
        '</span><span style="font:900 10.5px/1 inherit;color:' + KINDS[e.kind].c + '">' + KINDS[e.kind].n + '</span></div>';
    });
    return h;
  };
  var schHtml = function () {
    var s = viewState(), sch = (s && s.schedule) || [];
    var h = calGrid();
    h += '<div style="margin:10px 0 6px;font:900 11px/1.2 inherit;letter-spacing:.08em;color:var(--sun)">▸ 当前约定日程（' + sch.length + '）</div>';
    if (!sch.length) return h + empty('状态栏暂无【日程】约定');
    sch.forEach(function (x) {
      var k = [x.date, x.time].filter(Boolean).join(' ');
      h += '<div class="p12-row sch"><span class="k">' + esc(k || '待定') + '</span><span class="v">' +
        esc([x.place, x.what].filter(Boolean).join(' · ') || x.raw || '') + '</span></div>';
    });
    return h;
  };

  // ③ 雷达地图 & 随身背包页
  var bagDotColor = function (nm) {
    var s = String(nm || '');
    if (/高级|大师|特级/.test(s) && /球/.test(s)) return '#2563eb';
    if (/球/.test(s)) return '#ef4444';
    if (/喷雾|药|绷带|回复|解毒/.test(s)) return '#f59e0b';
    if (/核|石|晶|徽章|证/.test(s)) return '#8b5cf6';
    return '#10b981';
  };
  var bagHtml = function () {
    var s = viewState(), bag = (s && s.bag) || [];
    var rawPlace = (s && s.scene && s.scene.place) || '';
    var parts = String(rawPlace).split(/[·|｜]/).map(function (x) { return x.trim(); }).filter(Boolean);
    var cityTag = parts.slice(1, 3).join('·') || parts[0] || '未知区域';
    var spot = parts[parts.length - 1] || '当前位置';
    var slotTag = [s && s.scene && s.scene.slot, s && s.scene && s.scene.type].filter(Boolean).join(' · ') || '实时雷达';
    var picked = pickRadarArt(rawPlace);
    var mapHtml = '<div class="v7-sec-hd"><span>🧭 区域雷达 &amp; 随身背包</span><em>' + esc(cityTag) + '</em></div>' +
      '<div class="v7-map-box"' + (picked.url ? ' style="background-image:url(\'' + esc(picked.url) + '\')"' : '') + '>' +
        '<div class="v7-map-pin">📍 ' + esc(spot) + '（当前）</div>' +
        '<div class="v7-map-sub">' + esc(slotTag) + '</div>' +
      '</div>' +
      '<div style="margin:6px 0;font:900 11px/1.2 inherit;color:var(--ink2)">随身背包道具格（' + bag.length + ' 项）</div>';
    if (!bag.length) return mapHtml + empty(s ? '随身背包暂无物品' : '尚未读取到状态栏');
    return mapHtml + '<div class="v7-bag-grid">' + bag.map(function (x) {
      var nm = x.name || '';
      return '<div class="v7-bag-item" title="' + esc(nm) + '">' +
        '<span class="v7-bag-dot" style="background:' + bagDotColor(nm) + '"></span>' +
        '<span class="nm">' + esc(nm) + '</span>' +
        (x.qty == null ? '' : '<span class="qt">×' + x.qty + '</span>') +
      '</div>';
    }).join('') + '</div>';
  };

  // ④ 人物好感三轴页（解析友情/欲望/仇恨分段条）
  var isCelesteFavorName = function (n) { return /^(?:塞蕾丝|塞蕾丝·维尔|Celeste|Celeste Vale)$/i.test(String(n || '').trim()); };
  var parseFavorAxes = function (txt) {
    var s = String(txt || ''), axes = [];
    [['友情', '#1da1f2'], ['欲望', '#ec4899'], ['仇恨', '#ef4444']].forEach(function (cfg) {
      var re = new RegExp(cfg[0] + '\\s*(?:([+-]?\\d+)(?:\\s*[（(]([^）)]+)[）)])?|(满溢|∞))');
      var m = s.match(re);
      if (m) axes.push({ label: cfg[0], val: m[3] ? 100 : +m[1], overflow: !!m[3], tier: m[2] || (m[3] ? '满溢' : ''), color: cfg[1] });
    });
    return axes;
  };
  var favorHtml = function () {
    var s = viewState();
    var fs = favors(s && s.favor);
    var h = '<div class="v7-sec-hd"><span>♥ 羁绊人脉 · 好感档案</span><em>' + fs.length + ' 人</em></div>';
    if (!fs.length) return h + empty('状态栏尚未记录【好感】人物');
    return h + fs.map(function (x) {
      if (isCelesteFavorName(x.who)) {
        var cBars = '<div class="v7-axis-row"><span style="min-width:26px">友情</span><div class="v7-axis-segs" style="--ac:#38bdf8"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></div><span>∞·满溢</span></div>'
          + '<div class="v7-axis-row"><span style="min-width:26px">欲望</span><div class="v7-axis-segs" style="--ac:#f472b6"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i></div><span>∞·满溢</span></div>'
          + '<div class="v7-axis-row" style="opacity:.58"><span style="min-width:26px">仇恨</span><div class="v7-axis-segs" style="--ac:#64748b"><i></i><i></i><i></i><i></i><i></i><i></i></div><span>✕·已碎裂</span></div>';
        return '<div class="v7-card"><div class="v7-card-hd"><b>' + esc(x.who) + '</b><span class="v7-pill">✦ 唯一坐标</span></div>' + cBars + '</div>';
      }
      if (isHongHuaLingFavorName(x.who)) {
        return '<div class="v7-card"><div class="v7-card-hd"><b>' + esc(x.who) + '</b><span class="v7-pill">✦ 绯铃戏法</span></div>' +
          '<div class="v7-axis-row">友情 ?·空管(伪)</div><div class="v7-axis-row">欲望 ?·封缄中</div><div class="v7-axis-row">仇恨 ∞!·满溢·戏法</div></div>';
      }
      var axes = parseFavorAxes(x.text);
      var mainTier = (axes[0] && (axes[0].tier ? axes[0].tier + ' ' + axes[0].val : axes[0].val)) || '';
      var bars = axes.length ? axes.map(function (ax) {
        var lit = ax.val <= 0 ? 0 : Math.max(1, Math.min(6, Math.round(ax.val / 100 * 6)));
        var segs = '';
        for (var k = 0; k < 6; k++) segs += '<i' + (k < lit ? ' class="on"' : '') + '></i>';
        return '<div class="v7-axis-row"><span style="min-width:26px">' + ax.label + '</span>' +
          '<div class="v7-axis-segs" style="--ac:' + ax.color + '">' + segs + '</div>' +
          '<span>' + ax.val + (ax.tier ? '·' + esc(ax.tier) : '') + '</span></div>';
      }).join('') : '<div style="font-size:12px;color:var(--ink2);margin-top:3px">' + esc(x.text) + '</div>';
      return '<div class="p12-row p12-c-row" data-pa="' + esc(x.who) + '" data-sub="' + esc(x.text) + '">' +
        avHtml(avatarOf(x.who, x.text, 'head'), 'p12-c-av', x.who) +
        '<div class="v7-fav-body"><div class="v7-fav-top"><b>' + esc(x.who) + '</b><span class="v7-fav-tier">' + esc(mainTier) + '</span></div>' +
        bars + '</div></div>';
    }).join('');
  };

  // ⑤ 终端讯息页
  var msgHtml = function () {
    var ms = (viewState() && viewState().messages) || [];
    var h = '<div class="v7-sec-hd"><span>💬 终端联络 · 讯息收件箱</span><em>' + (ms.length ? '未读 ' + ms.length : '0') + '</em></div>';
    if (!ms.length) return h + empty('目前没有收到新讯息');
    return h + ms.map(function (x) {
      var who = x.from || '未知发信人';
      return '<div class="p12-row p12-c-row" style="border-left-color:var(--sun)" data-pa="' + esc(who) + '" data-sub="' + esc(x.text || '') + '">' +
        avHtml(avatarOf(who, null, 'head'), 'p12-c-av', who) +
        '<div style="flex:1;min-width:0"><div style="font:900 12px/1.2 inherit;color:var(--sun)">✉ ' + esc(who) + '</div>' +
        '<div style="font:700 13px/1.5 inherit;color:var(--ink);margin-top:3px">' + esc(x.text || '') + '</div></div></div>';
    }).join('');
  };

  // ⑥ 图鉴与履历页（保留 .p12-t 属性文本供自动化断言识别，同时配齐真属性图标与小立绘）
  var dexHtml = function () {
    var dex = load(scopeK('dex'), []), s = viewState();
    var n = (s && s.dexCount != null) ? s.dexCount : dex.length;
    var rec = (s && s.record) || {};
    var moveCnt = (s && s.moveDex != null) ? s.moveDex : (rec['招式图鉴'] || '—');
    var h = '<div class="v7-sec-hd"><span>📘 异兽图鉴 &amp; 驯兽履历</span><em>已收录 ' + n + '</em></div>' +
      '<div class="v7-rec-grid">' +
        '<div class="v7-rec-cell"><small>物种图鉴</small><b>' + esc(n) + '</b></div>' +
        '<div class="v7-rec-cell"><small>招式图鉴</small><b>' + esc(moveCnt) + '</b></div>' +
        '<div class="v7-rec-cell"><small>城市足迹</small><b>' + esc(rec['足迹'] || '—') + '</b></div>' +
        '<div class="v7-rec-cell"><small>正规战绩</small><b>' + esc(String(rec['战绩'] || '—').replace(/^正规\s*/, '')) + '</b></div>' +
      '</div>';
    if (!dex.length) return h + empty('本局尚未触发 <图鉴> 新发现卡' + (n ? '（状态栏累计记录 ' + n + ' 种）' : ''));
    dex.slice().reverse().forEach(function (c) {
      var cChain = creatureChain(c.name, c.types);
      var cUrl = cChain.length ? cChain[0].url : '';
      h += '<div class="v7-dex-row">' +
        '<div class="v7-dex-thumb"' + creatureAttrs(c.name, c.types) + ' data-p12-contain=""' + (cUrl ? ' style="background-image:url(\'' + esc(cUrl) + '\')"' : '') + '></div>' +
        '<div style="flex:1;min-width:0">' +
          '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">' +
            '<b style="font-size:14.5px">' + esc(c.name) + '</b>' +
            (c.stage ? '<span style="font:800 10.5px/1.2 inherit;color:var(--sky);background:#eef8ff;padding:1px 6px">' + esc(c.stage) + '</span>' : '') +
            (c.types || []).map(function (t) { return hudTypeIcon(t, true); }).join('') +
          '</div>' +
          (c.look || c.place ? '<div style="font-size:11.5px;color:var(--ink2);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' +
            esc([c.look, c.place ? '发现于 ' + c.place : null].filter(Boolean).join(' ｜ ')) + '</div>' : '') +
        '</div></div>';
    });
    return h + '<div style="text-align:center;font:800 11px/1.4 inherit;color:var(--ink2);padding-top:4px">共收录 ' + n + ' 种异兽档案</div>';
  };

  // 诊断对账详情（嵌在设置页折叠面板中）
  var diagHtml = function () {
    var s = viewState(), h = '';
    if (!s) return '<div>本轮暂无可对账的状态栏数据。</div>';
    if (s.stale) h += '<div style="color:#b0213a">本条 &lt;status&gt; 未读出，当前暂留上一轮快照。</div>';
    if (s.dexMismatch) h += '<div style="color:#b0213a">' + esc(s.dexMismatch) + '</div>';
    if (s.roll && s.roll.kind === 'fate') {
      var rl = s.roll;
      h += '<div style="margin:6px 0"><b>命运骰 · ' + rl.source + '掷</b>　' +
        esc(rl.picks && rl.picks.length ? rl.picks.join('、') : '平稳') + '</div>';
      if (rl.check) h += '<div style="color:' + (rl.check.ok ? 'var(--ink2)' : '#b0213a') + '">' +
        esc(rl.check.ok ? ('正文对得上' + (rl.check.got ? '：' + rl.check.got : '')) : rl.check.note) + '</div>';
    }
    var acc = account();
    if (!acc.first && (acc.items.length || acc.warns.length)) {
      h += '<div style="margin:6px 0"><b>账本变动 · 第 ' + acc.from + ' → ' + acc.to + ' 轮</b></div>';
      acc.items.forEach(function (x) { h += '<div>' + esc(x) + '</div>'; });
      acc.warns.forEach(function (x) { h += '<div style="color:#b0213a">' + esc(x) + '</div>'; });
    }
    var notes = [].concat(s.missing || [], s.warnings || []);
    if (notes.length) h += '<details><summary>账本提醒 ' + notes.length + ' 条</summary><div style="word-break:break-all">' + esc(notes.join('；')) + '</div></details>';
    var last = H.log[0];
    if (last) h += '<div style="margin:8px 0 2px"><b>钩子 · 传闻抽签</b></div>' + recHtml(last, false);
    if (last && last.pools) {
      [['event', '事件'], ['enc', '野外遭遇']].forEach(function (k) {
        var p = last.pools[k[0]];
        h += '<div>' + k[1] + '：' + (p.injectedChars
          ? ('撤下 ' + p.nativeCount + ' 个池 → 抽中 ' + p.pick.length + ' 条 / ' + p.injectedChars + ' 字')
          : esc(p.skip || '未动')) + '</div>';
      });
      var w = last.wild;
      if (w) h += '<div>野外名录：' + (w.injectedChars
        ? ('抽中 ' + w.pick.map(function (x) { return x.name; }).join('、') + '（' + (w.season || '') + '·' + (w.slot || '') + '·' + (w.terrain || '无地貌偏好') + '）')
        : esc(w.skip || '未动')) + '</div>';
    }
    if (last && last.calWin && last.calWin.length) {
      h += '<div style="margin:8px 0 2px"><b>年历 · 窗口</b></div>';
      last.calWin.forEach(function (x) {
        h += '<div>' + KINDS[x.kind].n + (x.by === 'AI' ? ' · 已写进日程' : ' · 钩子掷') + '　' +
          esc(x.title + '｜' + x.place + '｜' + pad2(x.m) + '-' + pad2(x.d) +
            (x.days > 0 ? '（还有 ' + x.days + ' 天）' : x.days < 0 ? '（已过 ' + (-x.days) + ' 天）' : '（就是今天）')) + '</div>';
      });
    }
    if (last && last.time && !last.time.skip) {
      var it = (last.time.people || []).map(function (x) { return x.name + ' 隔 ' + x.days + ' 天'; });
      if (last.time.back && last.time.back.days >= 1) it.push('回到 ' + last.time.back.place + ' 隔 ' + last.time.back.days + ' 天');
      if (it.length) h += '<div style="margin:6px 0"><b>时间差</b>　' + esc(it.join('；')) + '</div>';
    }
    if (last && last.meetInjected) {
      h += '<div style="margin:6px 0"><b>首次登场</b>　' + esc('补详档 ' + last.meetInjected + ' 条 / ' + last.meetChars + ' 字：' + (last.meetWhy || []).join('、')) + '</div>';
    }
    if (last && last.budget) {
      var b = last.budget;
      h += '<div style="margin:6px 0"><b>注入统计</b>　' + esc('原生 ' + b.native.entries + ' 条 / ' + b.native.chars + ' 字 · 钩子 +' + b.added +
        ' 字 · 合计 ' + b.total + ' 字（非常驻 ' + b.nonConst + ' 条）') + '</div>';
    }
    return h;
  };

  // ⑦ 独立终端设置页 (SYS)：玩家全身共斗立绘 + 异兽对战朝向翻转 + 自定义生图源 + 钩子智能抽签开关
  var sysHtml = function () {
    var s = viewState() || {};
    var team = s.team || [];
    var customTamerFull = load('tamerFull:' + scope(), '');
    var h = '<div class="v7-sec-hd"><span>⚙ 终端设置 SYS</span><em>' + esc(VER) + '</em></div>';

    // 卡片 1：立绘朝向校准与驯兽师全身共斗形象
    h += '<div class="v7-sys-card"><div class="v7-sys-ttl"><span>👊 战斗舞台立绘与共斗形象</span></div>';
    h += '<div style="font-size:11px;color:var(--ink2);margin-bottom:5px">非正规局（野外/地下）点「共斗」时我方全身立绘直链（留空则按姓名匹配内置全身图）：</div>' +
      '<div style="display:flex;gap:5px;margin-bottom:7px">' +
        '<input data-tamer-url value="' + esc(customTamerFull || '') + '" placeholder="https://… 透明底全身人物 PNG/WebP" style="flex:1;min-width:0;border:1.5px solid var(--line);padding:4px 7px;font:11.5px/1.3 inherit">' +
        '<button type="button" class="v7-pill-btn sun" data-tamer-act="save">保存</button>' +
        (customTamerFull ? '<button type="button" class="v7-pill-btn" data-tamer-act="clear">清空</button>' : '') +
      '</div>';
    if (team.length) {
      team.forEach(function (b) {
        var sp = b.species || b.nick || '';
        if (!sp) return;
        var fl = typeof batFlipOf === 'function' ? batFlipOf(sp) : false;
        h += '<div class="v7-sys-row"><span>' + esc(b.nick || sp) + '（' + esc(sp) + '）对战朝向</span>' +
          '<button type="button" class="v7-pill-btn' + (fl ? ' sun' : '') + '" data-pflip="' + esc(sp) + '">⇄ ' + (fl ? '已手动翻转' : '左右翻转校准') + '</button></div>';
      });
    }
    h += '</div>';

    // 卡片 2：自定义异兽生图源配置（完整保留 data-pset / data-psrest 契约）
    var pcfg = PSS.cfg || (window.P12PortraitSource ? window.P12PortraitSource.settingsOf(null) : null);
    if (pcfg) {
      var sel = function (k, opts, cur) {
        return '<select data-pset="' + k + '" style="border:1.5px solid var(--ink);background:#fff;padding:2px 6px;font:800 11px/1.4 inherit">' +
          opts.map(function (o) { return '<option value="' + o[0] + '"' + (cur === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>';
      };
      var inp = function (k, val, ph, type) {
        return '<input data-pset="' + k + '"' + (type ? ' type="' + type + '"' : '') + ' value="' + esc(val || '') + '" placeholder="' + esc(ph || '') +
          '" style="width:100%;margin-top:3px;border:1.5px solid var(--line);padding:4px 7px;font:11px/1.3 inherit">';
      };
      var area = function (k, val, label) {
        return '<div style="margin-top:6px"><div style="display:flex;justify-content:space-between;font-size:11px;color:var(--ink2)"><span>' + label + '</span>' +
          '<button type="button" data-psrest="' + k + '" style="border:1px solid var(--line);background:#fff;padding:0 6px;font:700 10px/1.4 inherit;cursor:pointer">恢复默认</button></div>' +
          '<textarea data-pset="' + k + '" rows="2" style="width:100%;margin-top:2px;border:1.5px solid var(--line);padding:4px 6px;font:11px/1.45 inherit">' + esc(val || '') + '</textarea></div>';
      };
      var custom = pcfg.provider !== 'rphub';
      h += '<div class="v7-sys-card"><div class="v7-sys-ttl"><span>🎨 自定义异兽生图源</span><small style="color:var(--ink2);font-weight:700">' +
        (PSS.ready ? '已就绪' : (PS ? '待命' : '未加载')) + (PSS.err ? ' · ' + esc(PSS.err) : '') + '</small></div>' +
        '<div class="v7-sys-row"><span>生图接口</span>' + sel('provider', [['rphub', 'RP-Hub 自带'], ['nai', '自定义·NAI 模板'], ['openai', '自定义·OpenAI 兼容']], pcfg.provider) + '</div>' +
        '<div class="v7-sys-row"><span>去背处理</span>' + sel('background', [['local', '本地去白底'], ['external', '外部抠图接口'], ['none', '保留卡框白底']], pcfg.background) + '</div>' +
        '<div class="v7-sys-row"><span>画幅比例</span>' + sel('size', [['832x1216', '832×1216 竖版'], ['1024x1024', '1024×1024 方版'], ['1216x832', '1216×832 横版']], pcfg.size) + '</div>' +
        (custom ? '<div style="margin-top:5px;font-size:11px">接口地址' + inp('url', pcfg.url, 'https://…（NAI 需含 {tag}{w}{h}）') + '</div>' +
          '<div style="margin-top:4px;font-size:11px">接口密钥（仅存本机）' + inp('key', '', '仅存本机浏览器', 'password') + '</div>' : '') +
        (pcfg.background === 'external' ? '<div style="margin-top:5px;font-size:11px">抠图地址' + inp('removalUrl', pcfg.removalUrl, 'https://…（remove.bg 兼容）') + '</div>' +
          '<div style="margin-top:4px;font-size:11px">抠图密钥（仅存本机）' + inp('removalKey', '', '仅存本机浏览器', 'password') + '</div>' : '') +
        area('artists', pcfg.artists, '默认画师串') +
        area('positive', pcfg.positive, '正面质量词') +
        area('negative', pcfg.negative, '负面排除词') +
        '<div style="margin-top:6px;text-align:right"><button type="button" data-pset="restore" class="v7-pill-btn">全部恢复默认生图配置</button></div>' +
      '</div>';
    }

    // 卡片 3：钩子世界书智能抽签与本轮对账诊断
    h += '<div class="v7-sys-card"><div class="v7-sys-ttl"><span>⚡ 钩子世界书智能抽签</span>' +
      '<button type="button" data-k="toggle" class="v7-pill-btn' + (cfg.on ? ' on' : '') + '">' + (cfg.on ? '运行中 ON' : '已暂停（点击恢复）') + '</button></div>' +
      '<div class="v7-sys-row"><span>每轮传闻/事件抽签数</span><span><input data-k="n" type="number" min="0" max="15" value="' + cfg.n + '" style="width:48px;border:1.5px solid var(--line);padding:2px 4px;font:800 11.5px/1 inherit"> 条</span></div>' +
      '<div class="v7-sys-row"><span>池子防重冷却轮数</span><span><input data-k="cool" type="number" min="0" max="50" value="' + cfg.cool + '" style="width:48px;border:1.5px solid var(--line);padding:2px 4px;font:800 11.5px/1 inherit"> 轮</span></div>' +
      '<details class="p12-diag"><summary>▸ 展开本轮钩子注入与账本诊断（' + (UIS.ready ? 'UI 桥实时' : '正文账本') + '）</summary>' +
        '<div style="margin-top:6px;line-height:1.65">' + diagHtml() + '</div>' +
        (H.log.length > 1 ? '<details style="margin-top:6px"><summary>更早 ' + (H.log.length - 1) + ' 次请求记录</summary>' +
          H.log.slice(1).map(function (r) { return recHtml(r, false); }).join('') + '</details>' : '') +
      '</details></div>';
    return h;
  };

  // 表盘读的是剧情时刻，不拿现实时间顶上
  var sceneStamp = function () {
    var h = st.chatHistory || [];
    for (var i = h.length - 1; i >= 0; i--) {
      var m = h[i];
      if (!m || m.role === 'system' || typeof m.content !== 'string' || !m.content) continue;
      var hit = msgBody(m).match(/\[场景[|｜]\s*(\d{4})-(\d{1,2})-(\d{1,2})\s+(\d{1,2}):(\d{2})/);
      if (hit) return { y: +hit[1], m: +hit[2], d: +hit[3], hh: hit[4], mi: hit[5] };
    }
    return null;
  };
  var dialNow = function () {
    var stp = sceneStamp(), s = viewState();
    var m = stp ? null : String((s && s.scene && s.scene.time) || '').match(/(\d{1,2}):(\d{2})/);
    var d = sceneDate();
    var hh = stp ? ('0' + stp.hh).slice(-2) + ':' + stp.mi : (m ? ('0' + m[1]).slice(-2) + ':' + m[2] : '--:--');
    return { hh: hh, dt: d ? pad2(d.m) + '.' + pad2(d.d) : '手环' };
  };

  var tabNum = function (k) {
    var s = viewState();
    if (!s) return 0;
    if (k === 'sch') return (s.schedule || []).length;
    if (k === 'msg') return (s.messages || []).length;
    return 0;
  };
  var parseBadgeLit = function (badgesStr) {
    var s = String(badgesStr || '');
    var m = s.match(/(\d+)\s*\/\s*8/) || s.match(/(\d+)/);
    return m ? Math.max(0, Math.min(8, +m[1])) : 0;
  };
  var legacyPAGES = { team: teamHtml, sch: schHtml, bag: bagHtml, fav: favorHtml, msg: msgHtml, dex: dexHtml, sys: sysHtml };
  var legacyDrawerHtml = function () {
    var s = viewState() || {}, t = dialNow();
    var customFull = load('tamerFull:' + scope(), '');
    var avObj = s.name ? avatarOf(s.name, '', 'head') : null;
    var avUrl = customArt.isValidArtUrl(customFull) ? customFull : (avObj && avObj.url ? avObj.url : '');
    var badgeIcon = (window.P12_UI_ICONS || {})['association-badge'] || '';
    var litBadges = parseBadgeLit(s.badges);
    var hexHtml = '';
    for (var bi = 0; bi < 8; bi++) {
      hexHtml += '<span class="v7-hex' + (bi < litBadges ? ' lit' : '') + '">' + (bi < litBadges ? '★' : '') + '</span>';
    }
    var hurt = s.injury && s.injury !== '无';
    var h = '<div class="v7-os-bar"><span>TAMER·LINK // OS v2.7</span><span class="os-rt"><i></i><b>' + esc(t.hh) + '</b> · ' + esc(t.dt) + '</span>' +
      '<button type="button" class="p12-x" data-k="close" aria-label="关闭手环">✕</button></div>' +
      '<div class="v7-id-card">' +
        '<div class="v7-id-main">' +
          '<div class="v7-id-av" data-goto-sys="1" title="点击配置驯兽师立绘"' + (avUrl ? ' style="background-image:url(\'' + esc(avUrl) + '\')"' : '') + '>' +
            (avUrl ? '' : esc(String(s.name || '驯').slice(0, 1))) + '</div>' +
          '<div class="v7-id-info">' +
            '<div class="v7-id-r1"><span class="v7-id-nm">' + esc(s.name || '未登记驯兽师') + '</span>' +
              '<span class="v7-id-lic">' + esc(s.license ? s.license + '驯兽师' : '待发证') + '</span></div>' +
            '<div class="v7-id-r2"><span class="v7-id-funds">' + esc(s.funds || '¥ —') + '</span>' +
              '<span>' + esc(s.rank || '未上榜') + '</span>' +
              '<span class="v7-id-inj' + (hurt ? ' hurt' : '') + '">伤势·' + esc(s.injury || '无') + '</span></div>' +
          '</div>' +
          (badgeIcon ? '<img class="v7-id-shield" src="' + esc(badgeIcon) + '" alt="ITA">' : '') +
        '</div>' +
        '<div class="v7-crest-bar">' +
          '<span class="v7-crest-lbl">GYM CRESTS · 道馆徽章' + (s.badges ? '（' + esc(s.badges) + '）' : '') + '</span>' +
          '<div class="v7-crest-slots">' + hexHtml + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="p12-tabs">' + TABS.map(function (x) {
        var n = tabNum(x[0]);
        return '<button type="button" class="p12-tab' + (tab === x[0] ? ' on' : '') + '" data-p="' + x[0] + '">' + x[1] + (n ? '<sup>' + n + '</sup>' : '') + '</button>';
      }).join('') + '</div>' +
      '<div class="p12-body">';
    TABS.forEach(function (x) {
      h += '<div class="p12-page' + (tab === x[0] ? ' on' : '') + '" data-p="' + x[0] + '">' + legacyPAGES[x[0]]() + '</div>';
    });
    h += '</div>';
    return h;
  };
  H.isLatestFloor = function (msgIndex) {
    var n = (st.chatHistory || []).length;
    return Number.isInteger(msgIndex) && msgIndex >= 0 && msgIndex >= n - 2 && msgIndex < n;
  };
  var staleFloor = function () {
    v3Toast('旧楼层仅供回看，请到最新楼层操作', false, true);
    return false;
  };
  H.allowFloor = function (el) {
    var floor = el && el.closest && el.closest('[data-msg-index],[data-message-index],[data-chat-index],[data-message-id],[data-msg-id]');
    if (!floor) {
      var row = el && el.closest && el.closest('[data-role="assistant"],[data-role="user"]');
      if (!row) return true;
      var rows = document.querySelectorAll('[data-role="assistant"],[data-role="user"]');
      var pos = Array.prototype.indexOf.call(rows, row);
      if (pos >= 0 && pos >= rows.length - 2) return true;
      return staleFloor();
    }
    var index = floor.getAttribute('data-msg-index') || floor.getAttribute('data-message-index') || floor.getAttribute('data-chat-index');
    if (index == null) {
      var id = floor.getAttribute('data-message-id') || floor.getAttribute('data-msg-id');
      index = (st.chatHistory || []).findIndex(function (m) { return m && m.id != null && String(m.id) === id; });
    }
    return H.isLatestFloor(+index) || staleFloor();
  };
  var v3ToastTimer = null;
  var v3Toast = function (msg, canUndo, isErr) {
    try {
      var prev = document.getElementById('p12-toast');
      if (prev) prev.remove();
      clearTimeout(v3ToastTimer);
      var t = document.createElement('div');
      t.id = 'p12-toast';
      t.className = 'p12-toast' + (isErr ? ' err' : '');
      t.innerHTML = '<span>' + esc(msg || '') + '</span>' +
        (canUndo ? '<button type="button" data-toast-undo="1">↩ 撤销</button>' : '');
      var toastScope = scope(), toastFloor = (st.chatHistory || []).length - 1;
      t.addEventListener('click', function (ev) {
        var ub = ev.target && ev.target.closest ? ev.target.closest('[data-toast-undo]') : null;
        if (!ub || !window.P12InstantVars) return;
        if (toastScope !== scope() || (toastFloor >= 0 && !H.isLatestFloor(toastFloor))) return staleFloor();
        var ur = window.P12InstantVars.undoLast(st);
        t.remove();
        if (ur && ur.ok) { v3Toast('↩ 已撤销：' + ur.summary, false, false); render(); }
      });
      document.body.appendChild(t);
      v3ToastTimer = setTimeout(function () { try { t.remove(); } catch (e) {} }, 4200);
    } catch (e) {}
  };

  var PAGES = {
    team: function () { return legacyPAGES.team(); },
    sch: function () { return legacyPAGES.sch(); },
    bag: function () { return legacyPAGES.bag(); },
    fav: favorHtml,
    msg: function () { return legacyPAGES.msg(); },
    dex: function () { return legacyPAGES.dex(); },
    sys: function () { return legacyPAGES.sys(); }
  };
  var drawerHtml = function () {
    return legacyDrawerHtml();
  };
  // ---------- 2d 正文对白头像：判定交给 hook/dialog-speaker.js，这里只负责取段落、插节点 ----------
  // 三条硬约束：只加节点不改正文；已挂过的段（文字没变）不重复挂；流式生成中不挂。
  var DLG = { on: true, painted: 0, skip: 0, nodes: 0, err: '', lastAt: 0 };
  var dlgText = function (p) {
    var c = p.cloneNode(true);
    var xs = c.querySelectorAll ? c.querySelectorAll('.p12-dlg') : [];
    for (var i = 0; i < xs.length; i++) { if (xs[i].parentNode) xs[i].parentNode.removeChild(xs[i]); }
    return c.textContent || '';
  };
  var dialPaint = function () {
    if (!DLG.on || !st) return DLG;
    var m = DS();
    var out = { judge: !!m, nodes: 0, para: 0, painted: 0, skip: 0, err: '' };
    if (!m || typeof m.detectParagraphs !== 'function') { DLG.err = '没装 dialog-speaker.js'; DLG.lastAt = Date.now(); return DLG; }
    if (st.isGenerating) { DLG.err = '正在流式生成，等落地'; DLG.lastAt = Date.now(); return DLG; }
    var s = viewState();
    if (!s) { DLG.err = '还没读到状态栏'; DLG.lastAt = Date.now(); return DLG; }
    var persons = [], pm = SPR.map || {};
    Object.keys(pm).forEach(function (k) {
      var v = pm[k];
      if (sprIsPerson(v)) persons.push({ name: k, alias: (v.alias || []).slice() });
    });
    // 在场名单：名字→备注，判定要名字，选通用头像要用备注（性别/年龄线索在备注里）
    var noteOf = {}, present = [];
    ppl(s.present).concat(ppl(s.others)).forEach(function (x) {
      present.push({ name: x.name, note: x.note });
      if (!noteOf[x.name] && x.note) noteOf[x.name] = x.note;
    });
    // 在场名单：本轮 ∪ 上一条 AI 回复声明过的在场（去重）。
    // 离场常写在同一条回复的后半段：金佩芬先在饭馆说完话，场景接着换到码头，
    // 本轮 <status> 的【在场】就只剩程砚，只认本轮会把她刚说完的两段判成无人说话。
    // 上一条的名单里剔掉我方出战兽、图鉴物种和玩家自己，免得把切半句得到的名字当人。
    var prevPresent = [];
    try {
      var rsPrev = document.querySelectorAll('[data-role="assistant"] .markdown-body');
      if (rsPrev.length >= 2 && typeof m.presenceFromReply === 'function') {
        var teamNicks = (s.team || []).map(function (b) { return String(b.nick || ''); });
        var dexNames = (H.dex || []).map(function (c) { return String(c.name || ''); });
        var selfName = sprName(s.name);
        m.presenceFromReply(rsPrev[rsPrev.length - 2].textContent || '').forEach(function (x) {
          if (!x.name || x.name === selfName) return;
          if (teamNicks.indexOf(x.name) >= 0 || dexNames.indexOf(x.name) >= 0) return;
          if (prevPresent.some(function (y) { return y.name === x.name; })) return;
          prevPresent.push(x);
        });
      }
    } catch (e) { prevPresent = []; }
    var presentMerged = present.slice();
    prevPresent.forEach(function (x) {
      if (!presentMerged.some(function (y) { return y.name === x.name; })) presentMerged.push(x);
    });
    var opts = { persons: persons, present: present, playerName: sprName(s.name) };
    var optsMerged = prevPresent.length ? { persons: persons, present: presentMerged, playerName: sprName(s.name) } : opts;
    var roots = document.querySelectorAll('[data-role="assistant"] .markdown-body');
    out.nodes = roots.length;
    for (var i = 0; i < roots.length; i++) {
      var ps = roots[i].querySelectorAll('p'), texts = [], els = [];
      // 全段一起判：同人连续段只挂首段的上下文要靠整段序列算，只把没挂过的段送进去会丢上下文
      for (var j = 0; j < ps.length; j++) {
        if (inCot(ps[j])) continue;                 // 思考块里的台词不挂头像（cot 里常复述同一句）
        var txt = stripCot(dlgText(ps[j]));
        if (!txt.replace(/\s+/g, '')) continue;
        texts.push(txt); els.push(ps[j]);
      }
      if (!texts.length) continue;
      // 最新一条（正在读的这轮）用合并名单；更早的轮次沿用原名单，免得旧回复串味。
      var useOpts = (i === roots.length - 1) ? optsMerged : opts;
      var res;
      try { res = m.detectParagraphs(texts, useOpts); } catch (e) { out.err = String(e && e.message || e); DLG.err = out.err; break; }
      if (!res || res.length !== texts.length) continue;
      for (var q = 0; q < els.length; q++) {
        var p2 = els[q], r = res[q];
        var who = r && r.speaker ? r.speaker : '';
        var done = p2.getAttribute('data-p12-dlg') === '1';
        var same = done && p2.getAttribute('data-p12-txt') === texts[q] && (p2.getAttribute('data-p12-who') || '') === who;
        if (same) continue;                       // 判过了、没变化：一个字都不动（重渲染/编辑后才重来）
        var old = p2.querySelector ? p2.querySelector('.p12-dlg') : null;
        if (old && old.parentNode) old.parentNode.removeChild(old);
        p2.setAttribute('data-p12-dlg', '1');
        p2.setAttribute('data-p12-txt', texts[q]);
        out.para++;
        if (!who) { p2.removeAttribute('data-p12-who'); out.skip++; continue; }
        var a = avatarOf(who, noteOf[who] || null, 'head');
        var span = document.createElement('span');
        span.className = 'p12-dlg' + (a && a.url ? '' : ' is-empty');
        span.setAttribute('style', avStyle(a));
        span.setAttribute('aria-hidden', 'true');
        span.setAttribute('data-p12-who', who);
        if (!a || !a.url) span.textContent = headOf(who);
        if (p2.firstChild) p2.insertBefore(span, p2.firstChild); else p2.appendChild(span);
        p2.setAttribute('data-p12-who', who);
        out.painted++;
      }
    }
    DLG.nodes = out.nodes; DLG.painted += out.painted; DLG.skip += out.skip; DLG.err = out.err;
    DLG.lastAt = Date.now();
    return DLG;
  };
  // ---------- 新发现卡（.wt-dex）：029 正则只把原文塞进 .wt-raw，名字/阶段/属性留空，立绘位是纯色块。
  // 这里按名字从清单取图，把立绘和文字一次性补上；取不到图就保留色块（不破图、不报错）。
  var DEXART = { done: 0, miss: 0, err: '' };
  var dexParse = function (raw) {
    var p = String(raw || '').replace(/\s+/g, ' ').split(/[｜|]/).map(function (x) { return x.trim(); }).filter(Boolean);
    if (!p.length) return null;
    var o = { name: p[0], types: [], stage: '', look: '', place: '' };
    p.slice(1).forEach(function (x) {
      var loc = x.match(/^发现地[:：]?\s*(.*)$/);
      if (loc) { o.place = loc[1].trim(); return; }
      if (!o.stage && /期|体$/.test(x)) { o.stage = x; return; }
      if (!o.types.length && (/属性/.test(x) || (window.P12CreatureArt && window.P12CreatureArt.typeIds[x]) || /^[^\s\/]{1,4}(\/[^\s\/]{1,4})+$/.test(x))) {
        o.types = x.replace(/属性/g, '').split(/[\/／]/).map(function (t) { return t.trim(); }).filter(Boolean);
        return;
      }
      if (!o.look) o.look = x;
    });
    return o;
  };
  var dexArt = function () {
    var out = { cards: 0, filled: 0, miss: 0, err: '' };
    var secs = document.querySelectorAll('.wt-dex');
    for (var i = 0; i < secs.length; i++) {
      var sec = secs[i];
      if (inCot(sec)) continue;                     // 思考块里复述的图鉴卡不算
      out.cards++;
      var rawEl = sec.querySelector('.wt-raw');
      var o = dexParse(rawEl ? rawEl.textContent : '');
      if (!o || !o.name) continue;
      var art = sec.querySelector('.wt-dex-art');
      var nm = sec.querySelector('.wt-dex-nm');
      var stl = sec.querySelector('.wt-dex-st');
      var tys = sec.querySelector('.wt-types');
      var plc = sec.querySelector('.wt-dex-place');
      if (nm && !nm.textContent) nm.textContent = o.name;
      if (stl && !stl.textContent) {
        var look = o.look ? String(o.look).slice(0, 68) : '';
        stl.textContent = [o.stage, look || o.place].filter(Boolean).join(' · ');
      }
      if (plc && !plc.textContent) plc.textContent = o.place ? ('发现地 · ' + o.place) : (o.stage || '图鉴新收录');
      if (tys && !tys.textContent) {
        var icons = window.P12_UI_ICONS || {};
        var ikMap = { '一般': 'type-normal', '草': 'type-grass', '火': 'type-fire', '水': 'type-water', '电': 'type-electric', '冰': 'type-ice', '格斗': 'type-fighting', '毒': 'type-poison', '地面': 'type-ground', '飞行': 'type-flying', '超能力': 'type-psychic', '虫': 'type-bug', '岩石': 'type-rock', '幽灵': 'type-ghost', '龙': 'type-dragon', '恶': 'type-dark', '钢': 'type-steel', '妖精': 'type-fairy', '机械': 'type-machine', '侵蚀': 'type-erosion', '噬血': 'type-blood' };
        tys.innerHTML = o.types.map(function (t) {
          var clean = String(t || '').replace(/属性$/, '').trim();
          var u = icons[ikMap[clean]];
          if (u) return '<img src="' + esc(u) + '" alt="' + esc(clean) + '" title="' + esc(clean) + '" style="width:20px;height:20px;object-fit:contain">';
          return '<span style="display:inline-block;margin:0 5px 0 0;padding:1px 8px;border-radius:3px;font-size:11px;font-weight:800;color:#fff;transform:skewX(-10deg);background:' + tyC(t) + '">' + esc(clean) + '</span>';
        }).join('');
      }
      sec.setAttribute('data-p12-filled', '1');
      if (!art) continue;
      var chain = creatureChain(o.name, o.types);
      if (art.getAttribute('data-p12-creature') === JSON.stringify(chain)) continue;
      art.setAttribute('data-p12-creature', JSON.stringify(chain));
      art.setAttribute('data-p12-letter', o.name.slice(0, 1));
      art.setAttribute('data-p12-contain', '');
      art.setAttribute('data-p12-name', o.name);
      creaturePaint(sec);
      out.filled++;
    }
    DEXART.done += out.filled; DEXART.miss = out.miss; DEXART.err = out.err;
    return out;
  };
  H.dexArt = { paint: dexArt, state: function () { return { filled: DEXART.done, miss: DEXART.miss, err: DEXART.err }; } };

  // ---------- 2e 正文结构化块 → 卡片：遭遇 / 进化 / 结契 / 新招 / 升级 ----------
  // 不靠标记标签找 DOM：宿主可能把不认识的尖括号当 HTML 吃掉，所以按块里 JSON 的特征串
  // （去空白、统一引号后）去对上段落；对上就把那一段换成卡，原始 JSON 留在卡内折叠里。
  var BLK = { cards: 0, kinds: {}, repaired: 0, miss: 0, err: '' };
  // 五个块现在可能写成 ```json … ``` 围栏（1000188 改过），旧的裸 JSON 也要认。
  var stripFence = function (t) {
    return String(t || '').replace(/^\s*```[A-Za-z]*\s*/, '').replace(/\s*```\s*$/, '').trim();
  };
  // 平台文风过滤会吃掉裸 JSON 里的英文逗号（包括 "a","b"、["草","妖精"]、19,"键"、true,"键"、},{ 等）：
  // 用轻量词法状态机扫描字符串边界，凡闭合值（" / 数字 / true / false / null / } / ]）后未隔 , : } ] 即遇新值起始，精准补回逗号。
  var repairJson = function (t) {
    var s = String(t || ''), out = [], inStr = false, escCh = false, lastSig = '';
    for (var i = 0; i < s.length; i++) {
      var c = s[i];
      if (inStr) {
        out.push(c);
        if (escCh) { escCh = false; }
        else if (c === '\\') { escCh = true; }
        else if (c === '"') { inStr = false; lastSig = '"'; }
        continue;
      }
      if (/\s/.test(c)) { out.push(c); continue; }
      var prevEndsVal = lastSig === '"' || lastSig === '}' || lastSig === ']' || /[0-9eElL]/.test(lastSig);
      var curStartsVal = c === '"' || c === '{' || c === '[' || c === '-' || /[0-9tfn]/.test(c);
      if (prevEndsVal && curStartsVal) {
        var prevIsNum = /[0-9eE]/.test(lastSig) && /[0-9.eE+-]/.test(c) && !/\s/.test(s[i - 1] || '');
        var prevIsKw = /[tfnrauls]/.test(lastSig) && /[a-z]/.test(c) && !/\s/.test(s[i - 1] || '');
        if (!prevIsNum && !prevIsKw) out.push(',');
      }
      out.push(c);
      if (c === '"') inStr = true;
      lastSig = c;
    }
    return out.join('');
  };
  var parseBlockJson = function (raw) {
    var body = stripFence(raw);
    try { return { o: JSON.parse(body), repaired: false }; } catch (e) {}
    var fixed = repairJson(body);
    try { return { o: JSON.parse(fixed), repaired: true }; } catch (e) { return { o: null, err: String(e && e.message || e) }; }
  };
  var normTxt = function (x) {
    return String(x == null ? '' : x).replace(/[\s\u3000]+/g, '').replace(/[“”‘’「」『』]/g, '"');
  };
  var CB = 'margin:14px 0;border:2.5px solid #1b2340;clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,0 100%);background:#ffffff;color:#1b2340;padding:0;font:700 13.5px/1.65 "HarmonyOS Sans SC","Source Han Sans SC","Noto Sans SC","PingFang SC","Microsoft YaHei",sans-serif;box-shadow:6px 6px 0 rgba(27,35,64,.14);overflow:hidden';
  var CBRAW = 'margin:6px 0 0;white-space:pre-wrap;word-break:break-all;background:#f1f6fd;border:1px solid #cfe0f5;padding:6px 8px;font:11px/1.5 ui-monospace,monospace;color:#52607a';
  var fmtTypes = function (t) { return Array.isArray(t) ? t.join(' · ') : String(t || ''); };
  // 卡片里的小立绘：按物种（或指定归属个体）取图，取不到用全息圆环＋首字兜底
  var blkArt = function (species, size, label, types, owned) {
    var sp = String(species || '').split(/[·・]/)[0].trim();
    var chain = creatureChain(sp, types, owned), u = chain.length ? chain[0].url : null;
    var bgRule = u ? ('background-color:#f0f9ff;background-image:url(\'' + esc(u) + '\');') : 'background:linear-gradient(135deg,#e0f2fe,#bae6fd);';
    var base = 'width:' + size + 'px;height:' + size + 'px;border:2px solid #1b2340;' + bgRule +
      'background-size:contain;background-repeat:no-repeat;background-position:center;display:flex;align-items:center;justify-content:center;font:900 ' + Math.round(size / 2.6) + 'px/1 sans-serif;color:#1b2340;flex:none';
    return '<div' + creatureAttrs(sp, types, owned) + ' title="' + esc(sp) + '" style="' + base + '">' + (u ? '' : esc(label || sp.slice(0, 1) || '?')) + '</div>';
  };
  var SAY = {
     交流: '先和它交流看看。',
     逃跑: '先撤，不跟它纠缠。',
     战斗: '上前应战。',
     安抚结契: '先把它安抚下来，试试结契。',
  };
  var sayHtml = function (kind, o) {
    if (kind !== '遭遇') return '';
    var keys = ['交流', '逃跑', '战斗'];
    if (o && o['野生'] === true) keys.push('安抚结契');
    return '<div style="display:grid;grid-template-columns:repeat(' + keys.length + ',minmax(0,1fr));gap:6px;margin-top:10px">' + keys.map(function (k) {
      var bg = k === '战斗' ? '#1b2340' : (k === '安抚结契' ? '#fff3e6' : '#ffffff');
      var fg = k === '战斗' ? '#ffffff' : (k === '安抚结契' ? '#ff6b2b' : '#1b2340');
      var bd = k === '安抚结契' ? '#ff6b2b' : '#1b2340';
      return '<button type="button" data-p12say="' + esc(SAY[k]) + '" style="border:2px solid ' + bd + ';background:' + bg + ';color:' + fg + ';clip-path:polygon(6px 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%,0 6px);padding:7px 6px;font:900 12px/1.2 inherit;cursor:pointer">' + esc(k) + '</button>';
    }).join('') + '</div>';
  };
  var blockCard = function (kind, o, raw) {
    var topBar = '', bodyRows = [];
    if (kind === '遭遇') {
      topBar = '<div style="background:#1b2340;color:#fff;padding:8px 14px;display:flex;align-items:center;justify-content:space-between;gap:8px">' +
        '<span>◎ AR TARGET // 遭遇 · ' + esc(o['名称'] || '未知') + '</span>' +
        (o['野生'] ? '<span style="background:#ff2e55;color:#fff;padding:2px 8px;font-size:11px;font-weight:900">野生</span>' : '') +
      '</div>';
      if (o['地点']) bodyRows.push('<div style="font-size:12px;color:#52607a">坐标：' + esc(o['地点']) + '</div>');
      var objs = Array.isArray(o['对象']) ? o['对象'] : [];
      objs.forEach(function (x) {
        var art = (x['物种'] && !/^(?:人|人类|驯兽师)$/.test(x['物种'])) ? blkArt(x['物种'], 76, null, x['属性']) : '';
        bodyRows.push('<div style="display:flex;align-items:center;gap:12px;margin:6px 0;padding:8px;background:#f8fbff;border:1.5px solid #cfe0f5">' +
          art + '<div style="min-width:0;flex:1"><div style="font-weight:900;font-size:14.5px">' +
          esc([x['称呼'], x['物种'], x['阶段'], x['Lv'] == null ? null : 'Lv ' + x['Lv']].filter(Boolean).join(' · ')) + '</div>' +
          (x['可见表现'] ? '<div style="color:#52607a;font-size:12.5px;margin-top:2px">' + esc(x['可见表现']) + '</div>' : '') +
          '</div></div>');
      });
      if (o['眼前情况']) bodyRows.push('<div style="color:#1e293b;font-size:13px">' + esc(o['眼前情况']) + '</div>');
    } else if (kind === '进化') {
      topBar = '<div style="background:linear-gradient(90deg,#1b2340,#ff6b2b);color:#fff;padding:8px 14px;display:flex;align-items:center;justify-content:space-between"><span>★ EVOLUTION // 进化 · ' + esc(o['异兽'] || '') + '</span><span style="font-size:11px;color:#fde68a">破茧蜕变</span></div>';
      var evoNick = String(o['异兽'] || '').trim();
      var fromSp = String(o['从'] || '').split(/[·・]/)[0].trim();
      var toSp = String(o['到'] || '').split(/[·・]/)[0].trim();
      var team = (viewState() && viewState().team) || [];
      var matched = null;
      for (var mi = 0; mi < team.length; mi++) {
        var mb = team[mi];
        if ((evoNick && mb.nick === evoNick) || (toSp && mb.species === toSp) || (fromSp && mb.species === fromSp)) { matched = mb; break; }
      }
      var evoTypes = o['属性'] || (matched && matched.types && matched.types.length ? matched.types : (creatureTypes(toSp).length ? creatureTypes(toSp) : creatureTypes(fromSp)));
      var fromOwned = evoNick ? { nick: evoNick, species: fromSp } : null;
      var toOwned = evoNick ? { nick: evoNick, species: toSp } : null;
      bodyRows.push('<div style="display:flex;align-items:center;justify-content:space-around;gap:12px;margin:8px 0;padding:10px;background:linear-gradient(105deg,#f4f9ff,#fff7ed);border:1.5px solid #cfe0f5">' +
        '<div style="display:flex;flex-direction:column;align-items:center;gap:4px">' + blkArt(fromSp, 92, null, evoTypes, fromOwned) + '<span style="font-size:12px;font-weight:800">' + esc(fromSp || '旧形态') + '</span></div>' +
        '<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><span style="background:#ff6b2b;color:#fff;padding:3px 10px;font-size:12px;font-weight:900;transform:skewX(-12deg)">EVOLVE →</span><span style="font-size:11.5px;color:#52607a">' + esc(o['从'] || '') + ' → ' + esc(o['到'] || '') + '</span></div>' +
        '<div style="display:flex;flex-direction:column;align-items:center;gap:4px">' + blkArt(toSp, 104, null, evoTypes, toOwned) + '<span style="font-size:13px;font-weight:900;color:#ff6b2b">' + esc(toSp || '新形态') + '</span></div>' +
      '</div>');
      bodyRows.push('<div style="font-size:12px;color:#52607a">' + ['岔路：' + esc(o['岔路'] || '—'), o['Lv'] == null ? null : 'Lv ' + esc(o['Lv']), o['成长'] == null ? null : '成长 ' + esc(o['成长'])].filter(Boolean).join(' ｜ ') + '</div>');
      if (toSp && !customArt.resolveBeast(toSp, toOwned)) {
        bodyRows.push('<div style="margin-top:8px"><button type="button" data-p12evo-edit="' + esc(evoNick || toSp) + '" data-p12evo-sp="' + esc(toSp) + '" style="border:2px solid #ff6b2b;background:#fff3e6;color:#ff6b2b;clip-path:polygon(6px 0,100% 0,100% calc(100% - 6px),calc(100% - 6px) 100%,0 100%,0 6px);padding:5px 12px;font:900 12px/1.3 inherit;cursor:pointer">✦ 为新形态「' + esc(toSp) + '」生成或设置立绘</button></div>');
      }
    } else if (kind === '结契') {
      topBar = '<div style="background:#1b2340;border-bottom:2px solid #10b981;color:#fff;padding:8px 14px">✦ CONTRACT // 结契 · ' + esc(o['异兽'] || '') + '</div>';
      bodyRows.push('<div style="display:flex;align-items:center;gap:12px;margin:4px 0">' + blkArt(o['物种'], 88, null, o['属性']) +
        '<div><div style="font-size:15px;font-weight:900">' + esc([o['物种'], o['阶段'], o['Lv'] == null ? null : 'Lv ' + o['Lv']].filter(Boolean).join(' · ')) + '</div>' +
        '<div style="font-size:12.5px;color:#52607a;margin-top:4px">方式：' + esc(o['方式'] || '—') + (o['球'] ? ' ｜ 契约球：' + esc(o['球']) : '') + '</div></div></div>');
    } else if (kind === '新招') {
      topBar = '<div style="background:#1b2340;border-bottom:2px solid #00c2ff;color:#fff;padding:8px 14px">⚡ NEW SKILL // 领悟 · ' + esc(o['招式'] || '') + (o['属性'] || o['档'] ? '（' + esc([o['属性'], o['档']].filter(Boolean).join('·')) + '）' : '') + '</div>';
      bodyRows.push('<div style="font-size:13.5px">' + esc(o['异兽'] || '') + (o['来由'] ? ' · <span style="color:#52607a">' + esc(o['来由']) + '</span>' : '') + '</div>');
    } else if (kind === '升级') {
      topBar = '<div style="background:#1b2340;border-bottom:2px solid #ffb800;color:#fff;padding:8px 14px">▲ LEVEL UP // 升级 · ' + esc(o['异兽'] || '') + '</div>';
      bodyRows.push('<div style="font-size:20px;font-weight:900;color:#ff6b2b">Lv ' + esc(o['从'] == null ? '—' : o['从']) + ' → Lv ' + esc(o['到'] == null ? '—' : o['到']) + '</div>');
    }
    var inner = '<div style="padding:11px 14px">' +
      bodyRows.filter(Boolean).join('') +
      sayHtml(kind, o) +
      (raw ? '<details style="margin-top:8px"><summary style="cursor:pointer;color:#52607a;font-size:11.5px">查看原文 JSON</summary><pre style="' + CBRAW + '">' + esc(raw) + '</pre></details>' : '') +
    '</div>';
    return topBar + inner;
  };
  // 块体必须紧跟一个 JSON 对象（代码框可有可无）。不能写成「开头到结尾之间任意抓」：
  // <check> 里常有「输出[遭遇]块」这种半截提及，宽松匹配会把整段正文当成块，解析失败。
  var OBJ = '\\s*(?:```[A-Za-z]*\\s*)?(\\{[\\s\\S]*?\\})(?:\\s*```)?\\s*';
  var BLOCK_DEFS = [
    { kind: '遭遇', re: new RegExp('\\[遭遇\\]' + OBJ + '\\[\\/遭遇\\]', 'g') },
    { kind: '进化', re: new RegExp('<进化>' + OBJ + '<\\/进化>', 'g') },
    { kind: '结契', re: new RegExp('<结契>' + OBJ + '<\\/结契>', 'g') },
    { kind: '新招', re: new RegExp('<新招>' + OBJ + '<\\/新招>', 'g') },
    { kind: '升级', re: new RegExp('\\[升级\\]' + OBJ + '\\[\\/升级\\]', 'g') },
  ];
  var blockArt = function () {
    var out = { cards: 0, miss: 0, err: '' };
    var m = batMsg();
    if (!m || typeof m.content !== 'string') return out;
    var txt = String(m.content);
    if (typeof stripCot === 'function') txt = stripCot(txt);
    var want = [];
    BLOCK_DEFS.forEach(function (d) {
      var re = new RegExp(d.re.source, 'g'), mm;
      while ((mm = re.exec(txt))) {
        var body = mm[1].trim();
        if (!body) continue;
        want.push({ kind: d.kind, raw: body, norm: normTxt(stripFence(body)).slice(0, 40) });
      }
    });
    if (!want.length) return out;
    var ps = document.querySelectorAll('[data-role="assistant"] .markdown-body p, [data-role="assistant"] .markdown-body div');
    for (var i = 0; i < want.length; i++) {
      var w = want[i], hit = null;
      for (var j = 0; j < ps.length; j++) {
        var el = ps[j];
        if (inCot(el)) continue;
        if (el.closest && (el.closest('.p12-blk') || el.closest('.wt-reg'))) continue; // 已在卡片内（含自身及内部子 div），防 800ms 周期重入套娃
        if (el.classList && (el.classList.contains('wt-story') || el.classList.contains('markdown-body') || el.classList.contains('wt-panel') || el.classList.contains('wt-raw'))) continue;
        if (el.querySelector && (el.querySelector('.p12-blk') || el.querySelector('p, section, details, header'))) continue; // 仅替换叶子段落，绝不误吞外层容器
        var t = normTxt(el.textContent || '');
        if (t.indexOf(w.norm) < 0) continue;
        hit = el; break;
      }
      if (!hit) { out.miss++; continue; }
      var got = parseBlockJson(w.raw);
      var o = got.o;
      if (!o || typeof o !== 'object') { out.miss++; continue; }
      if (got.repaired) { out.repaired = (out.repaired || 0) + 1; BLK.repaired = (BLK.repaired || 0) + 1; }
      var card = document.createElement('div');
      card.className = 'p12-blk';
      card.setAttribute('data-p12-blk', w.kind);
      card.setAttribute('style', CB);
      card.innerHTML = blockCard(w.kind, o, w.raw);
      hit.innerHTML = '';
      hit.appendChild(card);
      creaturePaint(card);
      out.cards++;
      BLK.kinds[w.kind] = (BLK.kinds[w.kind] || 0) + 1;
    }
    BLK.cards += out.cards; BLK.miss = out.miss; BLK.err = out.err;
    return out;
  };
  H.blockArt = { paint: blockArt, state: function () { return { cards: BLK.cards, kinds: BLK.kinds, repaired: BLK.repaired, miss: BLK.miss, err: BLK.err }; }, parse: parseBlockJson, stripFence: stripFence, repair: repairJson };

  // 卡片上的「交流 / 逃跑 / 战斗 / 安抚结契」：只把话填进输入框（已有内容时换行追加，不清空），不替玩家发送
  function findInputTextarea() {
    function usable(el) {
      return el && el.tagName === 'TEXTAREA' && el.isConnected !== false && !el.disabled && !el.readOnly &&
        !el.closest('.notif-reply-input,.wt-notif-stack,.p12-story,.markdown-body,.message-content-wrapper,.msg-bubble-glass');
    }
    if (usable(st && st.inputBox)) return st.inputBox;
    return Array.from(document.querySelectorAll('textarea[placeholder*="输入消息"]')).find(usable) ||
      Array.from(document.querySelectorAll('footer textarea')).find(usable) || null;
  }
  var fillInput = function (text) {
    var clean = String(text || '').trim();
    if (!clean) return;
    var box = null;
    try { box = findInputTextarea(); } catch (e) {}
    var prev = String((box ? box.value : (st && st.userInput)) || '');
    var merged = prev.trim() ? (prev.replace(/[\r\n]+$/, '') + '\n' + clean) : clean;
    try { st.userInput = merged; } catch (e) {}
    try {
      if (box) {
        box.value = merged;
        box.dispatchEvent(new Event('input', { bubbles: true }));
        box.focus();
        if (typeof box.setSelectionRange === 'function') box.setSelectionRange(merged.length, merged.length);
        box.scrollTop = box.scrollHeight;
      }
    } catch (e) {}
  };
  H.blockSay = { fill: fillInput };
  var onSayOrEvoClick = function (ev) {
    if (ev.target && ev.target.closest && ev.target.closest('[data-p12say],[data-p12evo-edit]') && !H.allowFloor(ev.target)) return;
    var evoEd = ev.target && ev.target.closest && ev.target.closest('[data-p12evo-edit]');
    if (evoEd) {
      var eNick = evoEd.getAttribute('data-p12evo-edit') || '';
      var eSp = evoEd.getAttribute('data-p12evo-sp') || '';
      var team = (viewState() && viewState().team) || [];
      var idx = -1;
      for (var i = 0; i < team.length; i++) {
        var b = team[i];
        if ((eNick && b.nick === eNick) || (eSp && b.species === eSp)) { idx = i; break; }
      }
      if (idx >= 0) {
        if (!cfg.open || tab !== 'team') { cfg.open = true; tab = 'team'; save('cfg', cfg); render(); }
        psOpenEdit(idx, 'gen');
      } else if (!cfg.open) {
        cfg.open = true; tab = 'team'; save('cfg', cfg); render();
      }
      return;
    }
    var t = ev.target && ev.target.closest && ev.target.closest('[data-p12say]');
    if (!t) return;
    fillInput(t.getAttribute('data-p12say'));
  };
  try {
    document.addEventListener('click', onSayOrEvoClick, true);
  } catch (e) {}

  // ---------- 思考块（<cot>/<think>）一律不算正文 ----------
  // 与 hook/battle/parse.js 的口径一致：AI 的思考链里可能重复写协议标签、图鉴卡、台词，
  // 从正文取内容的三处（折叠、对白头像、新发现卡）都先过这一关，免得误抓。
  var COT = { hosts: '.native-thinking-wrapper, .cot-ui, .native-thinking-card, details.cot' };
  var inCot = function (el) {
    var n = el;
    var guard = 0;
    while (n && n.nodeType === 1 && guard++ < 40) {
      if (n.matches && n.matches(COT.hosts)) return true;
      n = n.parentElement;
    }
    return false;
  };
  // 纯文本用：把 <cot>/<think> 段替换成等长空白（保留换行与位置，后续下标不乱）
  var stripCot = function (text) {
    return String(text == null ? '' : text).replace(/<(cot|think)\b[^>]*>[\s\S]*?(?:<\/\1\s*>|$)/gi, function (part) {
      return part.replace(/[^\r\n]/g, ' ');
    });
  };

  // ---------- 对战块折叠：正文里 [对战建立]…[/对战建立] / [对战结算]…[/对战结算] 默认收起，点开才看 JSON。
  // 为什么不用正则：实测平台那边正则里的长字符类会被吃坏（捕获组只拿到 6 个字的开标记，块内容全漏在外面）；
  // 这里改成渲染后在 DOM 上做——把从开标记所在块到闭标记所在块之间的兄弟节点整体搬进 <details>，
  // 节点本身不重建、文本一个字不改，解析器读的还是 chatHistory 原文。
  var BATFOLD = { done: 0, err: '' };
  var rawTextNoStyle = function (el) {
    if (!el) return '';
    try {
      if (typeof document !== 'undefined' && typeof document.createTreeWalker === 'function' && el.nodeType) {
        var w = document.createTreeWalker(el, 4), out = [], n, sawNode = false;
        while ((n = w.nextNode())) {
          sawNode = true;
          if (n.parentElement && n.parentElement.closest && n.parentElement.closest('style,script')) continue;
          out.push(n.nodeValue || '');
        }
        if (sawNode || (el.childNodes && el.childNodes.length)) return out.join('');
      }
    } catch (e) {}
    return String(el.textContent || '');
  };
  var mergeSplitStories = function (root) {
    if (!root) return;
    var stories = [];
    for (var i = 0; i < root.children.length; i++) {
      var c = root.children[i];
      if (c.matches && c.matches('.p12-story, .wt-story')) stories.push(c);
    }
    if (stories.length >= 2) {
      var first = stories[0], last = stories[stories.length - 1];
      var cur = first.nextSibling;
      while (cur) {
        var next = cur.nextSibling;
        if (cur.nodeType === 1 && cur.matches && cur.matches('.p12-story, .wt-story')) {
          while (cur.firstChild) {
            var ch = cur.firstChild;
            if (ch.nodeName === 'STYLE' || ch.nodeName === 'SCRIPT') ch.remove();
            else first.appendChild(ch);
          }
          cur.remove();
        } else if (cur.nodeType === 1 && cur.matches && cur.matches('.p12-page-seed')) {
          cur.remove();
        } else if (cur.nodeType === 1 && cur.matches && cur.matches('iframe, style, script, [hidden]')) {
          // keep host wrappers outside story
        } else {
          first.appendChild(cur);
        }
        if (cur === last) break;
        cur = next;
      }
    }
    if (stories.length >= 1) {
      var lead = stories[0];
      var pairs = [['[对战建立]', '[/对战建立]'], ['[对战结算]', '[/对战结算]'], ['[野外探索]', '[/野外探索]'], ['[野外结算]', '[/野外结算]'], ['[安抚建立]', '[/安抚建立]'], ['[安抚结算]', '[/安抚结算]']];
      var txt = rawTextNoStyle(lead), hasUnclosed = false;
      for (var pi = 0; pi < pairs.length; pi++) {
        if (txt.indexOf(pairs[pi][0]) >= 0 && txt.indexOf(pairs[pi][1], txt.indexOf(pairs[pi][0])) < 0) { hasUnclosed = true; break; }
      }
      if (hasUnclosed) {
        var tail = lead.nextSibling;
        while (tail) {
          var nxt = tail.nextSibling;
          if (tail.nodeType === 1 && (tail.matches('iframe, [hidden], style, script') || (tail.querySelector('iframe') && !tail.textContent.trim()))) break;
          if (tail.nodeType === 1 && tail.matches('.p12-page-seed')) { tail.remove(); }
          else lead.appendChild(tail);
          tail = nxt;
        }
      }
    }
  };
  var foldOne = function (root, open, close, kind, fallbackLabel) {
    if (!root) return 0;
    var makeDet = function () {
      var det = document.createElement('details');
      det.className = 'wt-panel wt-battle-fold';
      det.setAttribute('data-p12-fold', kind);
      var sum = document.createElement('summary');
      sum.textContent = '▸ ' + fallbackLabel;
      var raw = document.createElement('div');
      raw.className = 'wt-raw';
      det.appendChild(sum); det.appendChild(raw);
      det.setAttribute('data-p12-fold-done', '1');
      return { det: det, raw: raw };
    };
    var splitTextInNode = function (el) {
      var walker = document.createTreeWalker(el, 4);
      var tNodes = [], tn;
      while ((tn = walker.nextNode())) {
        if (tn.parentElement && tn.parentElement.closest('details.wt-battle-fold,style,script')) continue;
        if (inCot(tn.parentElement)) continue;
        tNodes.push(tn);
      }
      var startNode = null, endNode = null, sOff = -1, eOff = -1;
      for (var ti = 0; ti < tNodes.length; ti++) {
        var val = tNodes[ti].nodeValue || '';
        if (!startNode) {
          var io = val.indexOf(open);
          if (io >= 0) {
            startNode = tNodes[ti]; sOff = io;
            var icSame = val.indexOf(close, io + open.length);
            if (icSame >= 0) { endNode = tNodes[ti]; eOff = icSame + close.length; break; }
          }
        } else {
          var ic = val.indexOf(close);
          if (ic >= 0) { endNode = tNodes[ti]; eOff = ic + close.length; break; }
        }
      }
      if (!startNode || !endNode) return false;
      var range = document.createRange();
      range.setStart(startNode, sOff);
      range.setEnd(endNode, eOff);
      var frag = range.extractContents();
      var bad = frag.querySelectorAll('style,script');
      for (var bi = 0; bi < bad.length; bi++) bad[bi].remove();
      var holder = makeDet();
      holder.raw.appendChild(frag);
      range.insertNode(holder.det);
      return true;
    };
    var containers = [];
    for (var c0 = 0; c0 < root.children.length; c0++) {
      var ch = root.children[c0];
      if (ch.matches && ch.matches('.p12-story, .wt-story')) {
        for (var c1 = 0; c1 < ch.children.length; c1++) containers.push(ch.children[c1]);
      } else {
        containers.push(ch);
      }
    }
    var a = -1, b = -1, i;
    for (i = 0; i < containers.length; i++) {
      var el = containers[i];
      if (el.tagName === 'DETAILS' || el.tagName === 'STYLE' || el.tagName === 'SCRIPT') continue;
      if (inCot(el)) continue;
      if (el.getAttribute && el.getAttribute('data-p12-fold-done')) continue;
      var t = rawTextNoStyle(el);
      var hasOpen = t.indexOf(open) >= 0, hasClose = t.indexOf(close) >= 0;
      if (a < 0 && hasOpen) { a = i; if (hasClose) { b = i; break; } continue; }
      if (a >= 0 && hasClose) { b = i; break; }
    }
    if (a >= 0 && b >= a) {
      var startEl = containers[a], endEl = containers[b];
      if (startEl === endEl) {
        var pure = rawTextNoStyle(startEl).trim();
        if (pure.indexOf(open) > 0 || pure.lastIndexOf(close) < pure.length - close.length) {
          if (splitTextInNode(startEl)) return 1;
        }
        var holderSame = makeDet();
        startEl.parentNode.insertBefore(holderSame.det, startEl);
        holderSame.raw.appendChild(startEl);
        return 1;
      }
      if (startEl.parentNode && startEl.parentNode === endEl.parentNode) {
        var sPure = rawTextNoStyle(startEl).trim(), ePure = rawTextNoStyle(endEl).trim();
        if (sPure.indexOf(open) > 0 || ePure.lastIndexOf(close) < ePure.length - close.length) {
          if (splitTextInNode(startEl.parentNode)) return 1;
        }
        var parent = startEl.parentNode;
        var holderSib = makeDet();
        parent.insertBefore(holderSib.det, startEl);
        var node = startEl, guard = 0;
        while (node && guard++ < 500) {
          var next = node.nextSibling;
          holderSib.raw.appendChild(node);
          if (node === endEl) break;
          node = next;
        }
        return 1;
      }
    }
    return splitTextInNode(root) ? 1 : 0;
  };
  var battleFold = function () {
    var out = { done: 0, err: '', deferred: false };
    if (st && st.isGenerating) { out.deferred = true; BATFOLD.err = ''; return out; }
    var roots = document.querySelectorAll('[data-role="assistant"] .markdown-body, [data-role="user"] .markdown-body');
    for (var i = 0; i < roots.length; i++) {
      try {
        mergeSplitStories(roots[i]);
        out.done += foldOne(roots[i], '[对战建立]', '[/对战建立]', 'build', '对战建立');
        out.done += foldOne(roots[i], '[对战结算]', '[/对战结算]', 'settle', '对战结算');
        out.done += foldOne(roots[i], '[野外探索]', '[/野外探索]', 'wild', '野外探索');
        out.done += foldOne(roots[i], '[野外结算]', '[/野外结算]', 'wild-settle', '野外结算');
        out.done += foldOne(roots[i], '[安抚建立]', '[/安抚建立]', 'tame', '安抚建立');
        out.done += foldOne(roots[i], '[安抚结算]', '[/安抚结算]', 'tame-settle', '安抚结算');
      } catch (e) { out.err = String(e && e.message || e); }
    }
    BATFOLD.done += out.done; BATFOLD.err = out.err;
    return out;
  };
  var extractInnerJson = function (txt) {
    var s = String(txt || '').replace(/^\[(?:对战建立|对战结算|野外探索|野外结算|安抚建立|安抚结算)\]\s*/, '').replace(/\s*\[\/(?:对战建立|对战结算|野外探索|野外结算|安抚建立|安抚结算)\]$/, '').trim();
    if (typeof stripFence === 'function') s = stripFence(s);
    else s = s.replace(/^\s*```[a-zA-Z0-9_-]*\s*/, '').replace(/\s*```\s*$/, '').trim();
    return s;
  };
  var foldSummary = function () {
    var list = document.querySelectorAll('.wt-battle-fold');
    for (var i = 0; i < list.length; i++) {
      var d = list[i], raw = d.querySelector('.wt-raw'), sum = d.querySelector('summary');
      if (!raw || !sum) continue;
      var kind = d.getAttribute('data-p12-fold') || 'build';
      var txt = '';
      try {
        var P = window.P12BattleParse;
        var clean = extractInnerJson(rawTextNoStyle(raw));
        var o = (P && P.jsonOf ? P.jsonOf(clean) : null);
        if (!o && clean) {
          try { o = JSON.parse(typeof repairJson === 'function' ? repairJson(clean) : clean); } catch (e2) {}
        }
        if (o) {
          if (kind === 'build') {
            var foe = (Array.isArray(o['对方']) ? o['对方'][0] : o['对方']) || (o.enemyTamer && o.enemyTeam && o.enemyTeam[0]) || {};
            var sp = String(foe['物种'] || foe.name || '').trim(), stg = String(foe['阶段'] || '').trim();
            txt = '对战建立：' + String(o['名称'] || '对战') + (sp ? ' · 对手 ' + sp + (stg ? '（' + stg + '）' : '') : '');
          } else if (kind === 'wild') {
            txt = '野外探索：' + String(o['区域'] || o.area || '生态区') + ((o['地形'] || o.terrain) ? ' · ' + String(o['地形'] || o.terrain) : '');
          } else if (kind === 'wild-settle') {
            txt = '野外结算：' + String(o['区域'] || o.area || '生态区') + (o['评价'] ? ' · ' + String(o['评价']) : '');
          } else if (kind === 'tame') {
            var tg = (o['目标'] && typeof o['目标'] === 'object') ? o['目标'] : ((o.target && typeof o.target === 'object') ? o.target : o);
            var tsp = String(tg['物种'] || tg.species || tg.name || '野生异兽');
            txt = '安抚建立：' + tsp + (tg['阶段'] || tg.stage ? '（' + String(tg['阶段'] || tg.stage) + '）' : '');
          } else if (kind === 'tame-settle') {
            txt = '安抚结算：' + String(o['物种'] || '异兽') + (o['结果'] ? ' · ' + String(o['结果']) : '');
          } else {
            var rd = o['回合'] == null ? '' : String(o['回合']);
            txt = '对战结算：' + String(o['结果'] || '—') + (rd ? ' · ' + rd + ' 回合' : '');
          }
        }
      } catch (e) { BATFOLD.err = String(e && e.message || e); }
      if (txt && sum.textContent !== txt) sum.textContent = txt;
    }
  };
  H.battleFold = {
    paint: function () { var r = battleFold(); foldSummary(); return r; },
    state: function () { return { folded: BATFOLD.done, err: BATFOLD.err }; }
  };

  H.dialog = {
    paint: dialPaint, state: function () {
      return { on: DLG.on, judge: !!DS(), painted: DLG.painted, skip: DLG.skip, nodes: DLG.nodes, err: DLG.err, at: DLG.lastAt };
    },
    on: function (v) { DLG.on = v !== false; }
  };

  var render = function () {
    if (!H.alive) return;
    psSyncScope();

  };

  // 调试/测试入口
  H.cal.html = function () { return schHtml(); };
  H.cal.grid = calGrid;
  H.cal.setMonth = function (y, m) { calY = y; calM = m; calSel = 0; };
  H.cal.selectDay = function (d) { calSel = d; };
  var lastErr = function () { return H.log[0] && H.log[0].err; };
  // 角标语义保留在数据层（表盘上按母版只放未读讯息红点，不再画注入条数）
  var injCount = function (r) {
    if (!r) return 0;
    var n = (r.pick || []).length;
    ['event', 'enc'].forEach(function (k) {
      var p = r.pools && r.pools[k];
      if (p && p.pick) n += p.pick.length;
    });
    return n;
  };
  H.injCount = injCount;
  H.badge = function () { return cfg.on ? injCount(H.log[0]) : 0; };
  H.pages = {
    team: function () { return PAGES.team(); },
    sch: function () { return PAGES.sch(); },
    bag: function () { return PAGES.bag(); },
    fav: function () { return PAGES.fav(); },
    msg: function () { return PAGES.msg(); },
    dex: function () { return PAGES.dex(); },
    sys: function () { return PAGES.sys(); },
    diag: diagHtml,
    tabs: TABS
  };
  H.drawer = function () { return drawerHtml(); };
  H.setTab = function (k) { tab = k; };

  H.dialNow = dialNow;
  H.sceneStamp = sceneStamp;

  var outside = function (ev) {
    if (pvName && pv && !pv.contains(ev.target) && !(ev.target.closest && ev.target.closest('[data-pa]'))) pvClose();

  };
  try { document.addEventListener('pointerdown', outside, true); } catch (e) {}


  // ---------- 对战：读 [对战建立] → 开页面 → 本地打完 → 战报填进输入框 ----------
  // state.report is canonical. Keep the old top-level report as a read-only alias,
  // including in serialized saves so older readers still understand new records.
  var batRecord = function (record) {
    if (record.state && !record.state.report && record.report) record.state.report = record.report;
    if (!record.phase) {
      if (record.state && record.state.over) record.phase = record.opened === false ? 'submitted' : 'settled';
      else record.phase = record.opened ? 'active' : 'suspended';
    }
    Object.defineProperty(record, 'report', {
      enumerable: true, configurable: true,
      get: function () { return record.state && record.state.report || null; }
    });
    return record;
  };
  // 通用地形：规则与推断由引擎单一数据源决定；素材来自manifest.terrain构建注入。
  // 待授权上传前URL清单为空，明确回退底色，不偷用旧地点图或本机文件路径。
  var bgForField = function (f) {
    var E = window.P12BattleEngine;
    var id = E && E.terrainOf ? E.terrainOf(f) : 'arena';
    var map = window.P12_TERRAIN_ASSETS || {};
    var okUrl = typeof sprOkStr === 'function' ? sprOkStr(map[id]) : /^https?:\/\//i.test(String(map[id] || ''));
    return Object.prototype.hasOwnProperty.call(map, id) && okUrl ? map[id] : null;
  };
  if (typeof H !== 'undefined' && H) {
    H.battleBg = { of: bgForField, ids: function () { return Object.keys((window.P12BattleEngine || {}).TERRAIN || {}); } };
  }
  var BAT = batRecord({ key: null, state: null, opened: false, before: null });
  var batScope = scope();
  var batDestroyBrief = function () {
    if (activeViews.batBrief) {
      try { if (typeof activeViews.batBrief.destroy === 'function') activeViews.batBrief.destroy(); } catch (e) {}
      activeViews.batBrief = null;
    }
  };
  var batSyncScope = function () {
    if (batScope === scope()) return;
    batScope = scope();
    BAT = batRecord({ key: null, state: null, opened: false, phase: 'idle', before: null });
    batDestroyBrief();
    if (batView && batView.close) batView.close();
    var entry = document.getElementById && document.getElementById('p12-battle-entry');
    if (entry) entry.remove();
    batLoad();
  };
  var batKey = function () { return 'battle:' + scope(); };
  var batFlipKey = function () { return 'flips:' + scope(); };
  var batFlipOf = function (species) {
    var m = load(batFlipKey(), null);
    return !!(m && species && m[species]);
  };
  var batFlipToggle = function (species) {
    if (!species) return false;
    var m = Object.assign({}, load(batFlipKey(), null) || {});
    m[species] = !m[species];
    try { save(batFlipKey(), m); } catch (e) {}
    return !!m[species];
  };
  // 驯兽师入场立绘：严禁把 _npc 半身图当成圆盘全身图！只有专属 person 全身立绘（或玩家手设全身链接）才返 fullUrl。
  var HERO_OUTFIT_URLS = {
    M06: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409186297_hero-m06-full_5588d372.webp',
    M07: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409189350_hero-m07-full_2fe0e541.webp',
    M08: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409202042_hero-m08-full_d20d74c9.webp',
    F06: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409200905_hero-f06-full_b5187cd9.webp',
    F07: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409214254_hero-f07-full_27b84f6f.webp',
    F08: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409216311_hero-f08-full_08f28435.webp',
    F01: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409223859_hero-f01-full_a3767292.webp',
    F02: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409226064_hero-f02-full_c1c1d589.webp',
    F03: 'https://42ddc630.wanxiangdengta.pages.dev/file/1797409235054_hero-f03-full_e0ff63e1.webp'
  };
  var readHeroOutfitUrl = function () {
    var cfgObj = null, reg = null;
    var colonScope = scope();
    var c0 = st && st.currentCharacter;
    var cid = (c0 && (c0.uuid || c0.name)) || 'card';
    var pipeScope = cid + '|' + branchId();
    // 同时兼容新键（id|branch）与旧键（id:branch），优先取 updatedAt 较新者
    try {
      var cand = [];
      [pipeScope, colonScope].forEach(function (sk) {
        try {
          var raw = localStorage.getItem('p12_hero_cfg:' + sk);
          var parsed = raw ? JSON.parse(raw) : null;
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) cand.push(parsed);
        } catch (e) {}
      });
      if (cand.length === 1) cfgObj = cand[0];
      else if (cand.length >= 2) cfgObj = ((Number(cand[1].updatedAt) || 0) > (Number(cand[0].updatedAt) || 0)) ? cand[1] : cand[0];
    } catch (e) {}
    try {
      var regRaw = localStorage.getItem('wt_reg_form_v1');
      var parsedReg = regRaw ? JSON.parse(regRaw) : null;
      if (parsedReg && typeof parsedReg === 'object' && !Array.isArray(parsedReg)) {
        // 校验 scope，避免切分支后串用旧局形象
        if (!parsedReg.scope || parsedReg.scope === pipeScope || parsedReg.scope === colonScope) reg = parsedReg;
      }
    } catch (e) {}
    try {
      var regSex = reg ? String((reg.seg && reg.seg.sex) || reg.heroGender || '') : '';
      var hasCfgChoice = !!(cfgObj && (cfgObj.customHeroUrl || cfgObj.gender || cfgObj.heroGender || cfgObj.heroIdMale || cfgObj.heroIdFemale));
      if (!hasCfgChoice && reg) {
        cfgObj = {
          heroGender: regSex === '女' || regSex === 'female' ? 'female' : 'male',
          heroIdMale: reg.heroIdMale || 'M06',
          heroIdFemale: reg.heroIdFemale || 'F06',
          customHeroUrl: reg.customHeroUrl || ''
        };
      }
      if (!cfgObj) return HERO_OUTFIT_URLS.M06;
      var cu = cfgObj.customHeroUrl;
      if (customArt.isValidArtUrl(cu)) return cu;
      var g = String(cfgObj.gender || cfgObj.heroGender || (regSex === '女' || regSex === 'female' ? 'female' : 'male') || '').trim();
      var isFemale = (g === 'female' || g === '女');
      var id = isFemale ? (cfgObj.heroIdFemale || (reg && reg.heroIdFemale) || 'F06') : (cfgObj.heroIdMale || (reg && reg.heroIdMale) || 'M06');
      return HERO_OUTFIT_URLS[id] || (isFemale ? HERO_OUTFIT_URLS.F06 : HERO_OUTFIT_URLS.M06);
    } catch (e) { return HERO_OUTFIT_URLS.M06; }
  };
  var batTamerArt = function (side, trainerName) {
    var nm = String(trainerName || '').trim();
    var full = null, head = null;
    if (side === 'me') {
      var heroUrl = readHeroOutfitUrl();
      if (heroUrl) full = heroUrl;
      else {
        var customFull = load('tamerFull:' + scope(), '');
        if (customArt.isValidArtUrl(customFull)) full = customFull;
        else if (typeof personGet === 'function' && nm) full = personGet(nm, 'full');
      }
    } else if (typeof personGet === 'function' && nm) {
      full = personGet(nm, 'full');
    }
    if (typeof avatarOf === 'function' && nm) {
      var av = avatarOf(nm, '', 'head');
      head = av && av.url ? av.url : null;
    }
    if (side !== 'me' && !full && nm && nm !== '野生' && nm !== '对手') {
      var avFull = typeof avatarOf === 'function' && avatarOf(nm, '', 'full');
      if (avFull && avFull.key && avFull.key !== 'unknown') {
        full = genericGet(avFull.key, 'full') || avFull.url;
      }
      if (!full) {
        var keys = ['m-young', 'f-young', 'm-mid', 'f-mid'];
        var hash = 0;
        if (typeof sprHash === 'function') hash = sprHash(nm);
        else for (var i = 0; i < nm.length; i++) hash += nm.charCodeAt(i);
        var fallbackKey = keys[hash % keys.length];
        full = genericGet(fallbackKey, 'full');
        if (!head || (av && av.key === 'unknown')) head = genericGet(fallbackKey, 'head');
      }
    }
    if (side === 'me' && !head && full) head = full;
    return { fullUrl: full || null, headUrl: head || null };
  };
  var batSave = function () { try { save(batKey(), BAT); } catch (e) {} };
  var batLoad = function () {
    var c = load(batKey(), null);
    if (c && c.key && c.state) {
      var migrate = !c.state.report && !!c.report;
      BAT = batRecord(c);
      var s = BAT.state;
      if (s.meTeam && s.foeTeam) { s.me = s.meTeam[s.meIndex]; s.foe = s.foeTeam[s.foeIndex]; }
      if (migrate) batSave();
      batDot();
    }
  };
  var batView = null, batEngine = null;
  var batReady = function () {
    batView = window.P12BattleView; batEngine = window.P12BattleEngine;
    if (batEngine && window.P12_TYPE_CHART) batEngine.setChart(window.P12_TYPE_CHART.chart || window.P12_TYPE_CHART);
    return !!(batView && batEngine && window.P12BattleParse);
  };
  var batTeamList = function () { var v = viewState(); return (v && v.team) || []; };
  var batMsg = function () {
    var h = st.chatHistory || [];
    for (var i = h.length - 1; i >= 0; i--) {
      if (h[i] && h[i].role === 'assistant' && typeof h[i].content === 'string' && h[i].content) return h[i];
    }
    return null;
  };
  var batFindFold = function () {
    try {
      var folds = document.querySelectorAll('.wt-battle-fold[data-p12-fold="build"]');
      return folds.length ? folds[folds.length - 1] : null;
    } catch (e) { return null; }
  };
  var batMountHost = function () {
    var fold = batFindFold();
    if (!fold || !fold.parentNode) return null;
    fold.setAttribute('data-p12-bat-mounted', '1');
    var next = fold.nextElementSibling;
    if (next && next.classList && next.classList.contains('p12-battle-host')) return next;
    var box = document.createElement('div');
    box.className = 'p12-battle-host';
    fold.insertAdjacentElement('afterend', box);
    return box;
  };
  var batFillUserAction = function (text) {
    if (!text) return;
    if (typeof fillInput === 'function') { fillInput(text); return; }
    var prev = String((st && st.userInput) || '');
    var merged = prev.trim() ? (prev.replace(/[\r\n]+$/, '') + '\n' + text) : text;
    try { st.userInput = merged; } catch (e) {}
    try {
      var box = findInputTextarea();
      if (box) { box.value = merged; box.dispatchEvent(new Event('input', { bubbles: true })); }
    } catch (e) {}
  };
  var batRenderBriefing = function (specHint) {
    if (scope() !== batScope || !batReady() || !BAT.state) return;
    if (typeof batEngine.normalizeState === 'function') batEngine.normalizeState(BAT.state);
    var hostBox = batMountHost();
    if (!hostBox) {
      BAT.phase = 'active';
      batSave();
      batDot();
      return;
    }
    if (batView && batView.isOpen && batView.isOpen() && (!batView.ownerId || batView.ownerId() === 'main:' + String(BAT.key || ''))) return;
    if (hostBox.querySelector('.p12-brief-card.is-battle') && hostBox.getAttribute('data-p12-brief-key') === String(BAT.key || '')) return;
    batDestroyBrief();
    hostBox.innerHTML = '';
    hostBox.setAttribute('data-p12-brief-key', String(BAT.key || ''));
    if (typeof batView.mountBriefing !== 'function') {
      BAT.phase = 'active';
      batSave();
      batOpen();
      return;
    }
    var vs = typeof viewState === 'function' ? viewState() : null;
    var pName = (vs && vs.name) || (st && st.user && st.user.name) || '驯兽师';
    activeViews.batBrief = batView.mountBriefing(hostBox, specHint || BAT.spec || null, BAT.state, {
      playerName: pName,
      artOf: battleArt,
      tamerArtOf: batTamerArt,
      onOrder: function (from, to, nextOrder) {
        if (scope() !== batScope || !BAT.state || !batEngine.reorderTeam) return false;
        if (!batEngine.reorderTeam(BAT.state, nextOrder)) return false;
        batSave();
        return true;
      },
      onStart: function (startOpts) {
        BAT.phase = 'active';
        BAT.opened = true;
        batSave();
        batOpen({ fullscreen: !!(startOpts && startOpts.fullscreen) });
      },
      onTalk: function () {
        BAT.phase = 'dismissed';
        BAT.dismissKind = 'talk';
        BAT.opened = false;
        batSave();
        batDestroyBrief();
        hostBox.innerHTML = '';
        var isWild = !!(BAT.state && BAT.state.wild);
        var foeNm = (BAT.state && BAT.state.foe && (BAT.state.foe.trainer && BAT.state.foe.trainer !== '野生' ? BAT.state.foe.trainer : (BAT.state.foe.species || BAT.state.foe.nick))) || '对方';
        if (isWild) {
          batFillUserAction('我收起敌意放缓动作，先不动手，试着对这只野生' + foeNm + '温和安抚并观察它的反应。');
          v3Toast('🐾 已填入温和安抚行动，可随时点「仍要开战」重开战台', false);
        } else {
          batFillUserAction('我抬手示意暂缓动手，先向' + foeNm + '开口交涉沟通，试探来意并寻找和平化解的余地。');
          v3Toast('💬 已填入交涉行动，可随时点「仍要开战」重开战台', false);
        }
        batDot();
      },
      onAvoid: function () {
        BAT.phase = 'dismissed';
        BAT.dismissKind = 'avoid';
        BAT.opened = false;
        batSave();
        batDestroyBrief();
        hostBox.innerHTML = '';
        var foeNm2 = (BAT.state && BAT.state.foe && (BAT.state.foe.species || BAT.state.foe.nick)) || '前方对手';
        batFillUserAction('我迅速评估了局势后决定避开正面交锋，招呼伙伴稳步拉开距离撤离' + foeNm2 + '所在区域。');
        v3Toast('🏃 已填入避战撤离行动，可随时点「仍要开战」重开战台', false);
        batDot();
      }
    });
    batDot();
  };
  var batRenderInlineReopen = function () {
    var hostBox = batMountHost();
    try {
      document.querySelectorAll('.p12-battle-reopen').forEach(function (n) {
        if (!hostBox || n.parentNode !== hostBox) n.remove();
      });
    } catch (e) {}
    if (!hostBox) return;
    var oldBtn = hostBox.querySelector('.p12-battle-reopen');
    var isOpenNow = !!(batView && batView.isOpen && batView.isOpen() && (!batView.ownerId || batView.ownerId() === 'main:' + String(BAT.key || '')));
    if (isOpenNow || !BAT.key || !BAT.state || BAT.phase === 'briefing') {
      if (oldBtn) oldBtn.remove();
      return;
    }
    if (!oldBtn) {
      oldBtn = document.createElement('div');
      oldBtn.className = 'p12-battle-reopen';
      oldBtn.innerHTML = '<span></span><button type="button">展开战斗台</button>';
      oldBtn.querySelector('button').onclick = function () {
        BAT.phase = BAT.state && BAT.state.over ? 'settled' : 'active';
        BAT.opened = true;
        batSave();
        batOpen();
      };
      hostBox.appendChild(oldBtn);
    }
    var sp = oldBtn.querySelector('span');
    var bt = oldBtn.querySelector('button');
    if (BAT.phase === 'dismissed') {
      if (sp) sp.textContent = BAT.dismissKind === 'avoid' ? '🏃 已选择避战撤离（可在输入框发送或修改行动）' : '💬 已选择交流交涉（可在输入框发送或修改行动）';
      if (bt) bt.textContent = '仍要进入战斗';
    } else if (BAT.phase === 'submitted') {
      if (sp) sp.textContent = '✓ 本场战报已写入输入框（可再次核对战报）';
      if (bt) bt.textContent = '查看战报';
    } else {
      if (sp) sp.textContent = BAT.state.over ? '🏁 本场战斗已结束（可查看战报并写入剧情）' : ('⚔️ ' + (BAT.state.name || '战斗进行中') + ' · 第 ' + (BAT.state.round || 1) + ' 回合');
      if (bt) bt.textContent = BAT.state.over ? '查看战报' : '继续战斗';
    }
  };
  var batDot = function () {
    try {
      var b = document.getElementById('p12-battle-entry');
      var openNow = !!(batView && batView.isOpen && batView.isOpen());
      batRenderInlineReopen();
      var latestBat = BAT.msgIndex == null || H.isLatestFloor(BAT.msgIndex);
      if (!BAT.key || !BAT.state || !latestBat || BAT.phase === 'briefing' || BAT.phase === 'dismissed' || BAT.phase === 'submitted' || (BAT.state.over && BAT.opened === false) || openNow) {
        if (b) b.remove();
        return;
      }
      if (!b) {
        b = document.createElement('button');
        b.id = 'p12-battle-entry';
        b.setAttribute('data-p12-battle-entry', '1');
        b.type = 'button';
        b.style.cssText = 'position:fixed;right:20px;bottom:118px;z-index:99989;border:1.5px solid #D9B36C;border-radius:999px;padding:9px 18px;font:900 13px/1 "PingFang SC","Microsoft YaHei",system-ui,sans-serif;color:#0F1E36;background:linear-gradient(100deg,#EAF6FF 0%,#BAE6FD 52%,#FDE68A 100%);box-shadow:0 8px 22px rgba(23,105,194,0.24),inset 0 1px 0 rgba(255,255,255,0.92);cursor:pointer';
        b.onclick = function () {
          BAT.phase = BAT.state && BAT.state.over ? 'settled' : 'active';
          BAT.opened = true;
          batSave();
          batOpen();
        };
        document.body.appendChild(b);
      }
      b.textContent = BAT.state && BAT.state.over ? '看战报' : '对战 · 第 ' + (BAT.state ? BAT.state.round : 1) + ' 回合';
    } catch (e) {}
  };
  var batOnAct = function (action) {
    if (scope() !== batScope || !BAT.state || BAT.state.over) return;
    if (!BAT.before) BAT.before = { meHp: BAT.state.me.hp, foeHp: BAT.state.foe.hp, fatigue: BAT.state.me.fatigue };
    batEngine.act(BAT.state, action);
    if (BAT.state.over) BAT.state.report = batEngine.report(BAT.state, BAT.before);
    batSave(); batView.rerender(BAT.state); batDot();
  };
  var batOnOrder = function (from, to, nextOrder) {
    if (scope() !== batScope || !BAT.state || !batEngine.reorderTeam) return false;
    var team = BAT.state.meTeam || [];
    var order = nextOrder;
    if (!Array.isArray(order) || order.length !== team.length) {
      if (from == null || to == null || from === to) return false;
      if (!(from >= 0 && from < team.length) || !(to >= 0 && to < team.length)) return false;
      order = team.map(function (_, i) { return i; });
      var moved = order.splice(from, 1)[0];
      order.splice(to, 0, moved);
    }
    if (!batEngine.reorderTeam(BAT.state, order)) return false;
    batSave(); batView.rerender(BAT.state); batDot();
    return true;
  };
  var batOnClose = function () {
    if (scope() !== batScope || !BAT.state) return;
    BAT.opened = false;
    if (BAT.phase !== 'submitted' && BAT.phase !== 'dismissed') {
      BAT.phase = BAT.state.over ? 'settled' : 'suspended';
    }
    batSave(); batDot();
  };
  var realInventory = function () {
    var iv = window.P12InstantVars, tpl = iv && iv.findTemplate && iv.findTemplate(st);
    var bag = tpl && tpl.variableState && tpl.variableState.bag;
    return Array.isArray(bag) ? bag : (viewState() || {}).bag || [];
  };
  var syncSettlement = function (method, payload) {
    var result;
    try {
      var iv = window.P12InstantVars;
      result = iv && payload && iv[method](st, viewState(), payload);
    } catch (e) { result = null; }
    if (!result || !(result.ok || result.duplicate)) {
      v3Toast(result && result.reason || (result && result.locked
        ? '请先开启 RP-Hub UI 模板后再执行即时结算' : '状态同步未生效，已保留本次战报请重试'), false, true);
      return false;
    }
    cacheTemplate();
    v3Toast(result.duplicate ? result.summary : '✓ ' + result.summary, !result.duplicate);
    return true;
  };
  var batOnSend = function (rep) {
    if (scope() !== batScope || !rep || !window.P12BattleParse) return false;
    if (BAT.msgIndex != null && !H.isLatestFloor(BAT.msgIndex)) return staleFloor();
    if (!syncSettlement('syncBattleResult', rep)) return false;
    var text = window.P12BattleParse.toReport(rep);
    batFillUserAction(text);
    BAT.phase = 'submitted';
    BAT.opened = false;
    batSave();
    try { batView.close(); } catch (e) {}
    batDot();
  };
  var battleArt = function (name, side, beast) {
    if (typeof creatureChain !== 'function') return null;
    var list = creatureChain(name, beast && beast.types, (side === 'me' || side === 'mvp') ? beast : null);
    return list.length ? { url: list[0].url, mode: list[0].mode, candidates: list } : null;
  };
  var batOpen = function (openOpts) {
    if (scope() !== batScope || !batReady() || !BAT.state) return;
    if (typeof batEngine.normalizeState === 'function') batEngine.normalizeState(BAT.state);
    batDestroyBrief();
    if (!BAT.opened || BAT.phase === 'briefing' || BAT.phase === 'suspended') {
      BAT.opened = true;
      BAT.phase = BAT.state.over ? 'settled' : 'active';
      batSave();
    }
    var vs = typeof viewState === 'function' ? viewState() : null;
    var pName = (vs && vs.name) || (st && st.user && st.user.name) || '驯兽师';
    var inlineHost = batMountHost();
    if (inlineHost) {
      inlineHost.removeAttribute('data-p12-brief-key');
      var oldBrief = inlineHost.querySelector('.p12-brief-card');
      if (oldBrief) oldBrief.remove();
      var oldReopen = inlineHost.querySelector('.p12-battle-reopen');
      if (oldReopen) oldReopen.remove();
    }
    var ownerId = 'main:' + String(BAT.key || '');
    batView.open(document, BAT.state, {
      ownerId: ownerId,
      enableGritQte: true,
      playerName: pName,
      mountEl: inlineHost,
      fullscreen: !!(openOpts && openOpts.fullscreen),
      team: batTeamList(), bg: bgForField(BAT.state.field),
      // 完整队员身份取图；NPC按物种清单，不从队员同物种覆盖猜配。
      artOf: battleArt,
      tamerArtOf: batTamerArt,
      flipOf: batFlipOf,
      onFlipToggle: batFlipToggle,
      onAct: batOnAct, onSend: batOnSend, onOrder: batOnOrder,
    });
    batView.bind(document, { onAct: batOnAct, onSend: batOnSend, onClose: batOnClose, onOrder: batOnOrder });
    batDot();
    if (typeof psSaveId === 'function' && typeof psRefresh === 'function') {
      var openedState = BAT.state, openedScope = psSaveId();
      psRefresh(false).then(function () {
        if (typeof H !== 'undefined' && H.alive && BAT.state === openedState && psSaveId() === openedScope &&
            batView && batView.isOpen() && (!batView.ownerId || batView.ownerId() === ownerId) &&
            (!batView.state || batView.state() === openedState)) {
          if (typeof batView.refreshArtwork === 'function') batView.refreshArtwork();
          else batView.rerender(openedState);
        }
      });
    }
  };
  var batContextOpts = function (msgContent) {
    var vs = typeof viewState === 'function' ? viewState() : null;
    var diff = '';
    try {
      if (vs && vs.difficulty) diff = String(vs.difficulty);
      if (!diff && window.P12UiState && window.P12UiState.fields && window.P12UiState.fields.difficulty) {
        diff = String(window.P12UiState.fields.difficulty);
      }
      if (!diff && window.P12InstantVars && typeof window.P12InstantVars.findTemplate === 'function') {
        var tpl = window.P12InstantVars.findTemplate(st);
        if (tpl && tpl.variableState && tpl.variableState.difficulty) diff = String(tpl.variableState.difficulty);
      }
    } catch (e) {}
    var sceneParts = [];
    if (vs && vs.scene) {
      if (typeof vs.scene === 'string') sceneParts.push(vs.scene);
      else if (typeof vs.scene === 'object') {
        ['weather', 'place', 'slot', 'seg', 'type', 'raw', 'text'].forEach(function (k) {
          if (vs.scene[k]) sceneParts.push(String(vs.scene[k]));
        });
      }
    }
    if (msgContent) {
      var sm = String(msgContent).match(/\[场景[|｜]([^\]\n]+)\]/);
      if (sm) sceneParts.push(sm[1]);
    }
    var sceneStr = sceneParts.join(' ');
    var weather = '';
    if (/暴雨|大雨|小雨|雷雨|阵雨|雨天|降雨|梅雨/.test(sceneStr)) weather = '雨天';
    else if (/烈日|酷暑|暴晒|炙热|大晴/.test(sceneStr)) weather = '烈日';
    else if (/暴雪|大雪|风雪|飘雪|降雪|冰雹/.test(sceneStr)) weather = '风雪';
    else if (/沙暴|风沙|沙尘/.test(sceneStr)) weather = '沙暴';
    return { difficulty: diff || '标准', weather: weather || '' };
  };
  var battleRetryAt = 0;
  var ensureBattleLib = function (cb) {
    if (batReady()) return true;
    if (typeof window.__p12CloudLoad === 'function' && !window.__p12BattleLoading && Date.now() >= battleRetryAt) {
      window.__p12BattleLoading = true;
      var settled = false;
      var complete = function (ok) {
        if (settled) return;
        settled = true;
        window.__p12BattleLoading = false;
        if (ok && H.alive && batReady()) { if (typeof cb === 'function') cb(); }
        else if (!ok) battleRetryAt = Date.now() + 8000;
      };
      try { window.__p12CloudLoad('p12-battle-bundle.js', function () { complete(true); }, function () { complete(false); }); }
      catch (e) { complete(false); }
    }
    return false;
  };
  // 同一条回复里的块只建一次局；默认先展示战前情报确认卡，由玩家决定开战、全屏、交涉或避战！
  var batSync = function () {
    batSyncScope();
    var m = batMsg();
    var needBuild = !!(m && m.content && m.content.indexOf('[对战建立]') >= 0);
    var needResume = !!(BAT && BAT.state && !BAT.state.over);
    if (!batReady()) {
      if (needBuild || needResume) ensureBattleLib(function () { try { batSync(); } catch (e) {} });
      return;
    }
    batDot(); // Restore saved entry even if the latest message is not a new build.
    if (!m || m.content.indexOf(window.P12BattleParse.OPEN) < 0) return;
    var parsed = window.P12BattleParse.parseBuild(m.content, batEngine);
    if (!parsed) return;
    var key = window.P12BattleParse.keyOf(m);
    // 已解析的有效对战建局块在正文里隐藏其原始 JSON 折叠条
    try {
      var bFolds = document.querySelectorAll('.wt-battle-fold[data-p12-fold="build"]');
      if (bFolds.length) bFolds[bFolds.length - 1].setAttribute('data-p12-bat-mounted', '1');
    } catch (e) {}
    if (BAT.key === key) {
      if (BAT.phase === 'briefing' && BAT.state && !BAT.state.over) {
        batRenderBriefing(parsed.spec);
      } else if (BAT.phase === 'active' && BAT.opened && BAT.state && (!batView.isOpen || !batView.isOpen())) {
        batOpen();
      } else {
        batDot();
      }
      return;
    }
    var team = batTeamList();
    if (!team.length) return;
    var bag = realInventory();
    var ctx = batContextOpts(m.content);
    var state = batEngine.init(parsed.spec, team, { bag: bag, enableGritQte: true, difficulty: ctx.difficulty, weather: ctx.weather });
    BAT = batRecord({
      key: key, msgIndex: st.chatHistory.indexOf(m), spec: parsed.spec, state: state,
      opened: false, phase: 'briefing', dismissKind: '',
      before: { meHp: state.me.hp, foeHp: state.foe.hp, fatigue: state.me.fatigue }
    });
    batSave();
    batRenderBriefing(parsed.spec);
  };

  var wildBattle = function (spec, doneCb, team, runBag, wildCtx) {
    var E = window.P12BattleEngine, view = window.P12BattleView;
    var origin = scope(), finished = false;
    if (!E || !view) {
      if (typeof window.__p12CloudLoad === 'function') {
        v3Toast('正在加载对战模块…', false, false);
        window.__p12CloudLoad('p12-battle-bundle.js', function () {
          if (finished || origin !== scope()) return;
          try { batReady(); } catch (e) {}
          wildBattle(spec, doneCb, team, runBag, wildCtx);
        }, function () {
          v3Toast('对战模块加载失败，请稍后重试', false, true);
        });
      }
      return;
    }
    // 强制设置最新属性克制表，确保电→地面=0、电→机械=2 等倍率生效
    try { batReady(); } catch (e) {}
    // 优先使用野外引擎账本中真实的剩余背包（同一枚契约球不跨多场野战重复刷满！）
    var bagMap = Object.create(null);
    var addItem = function (name, qty) {
      if (!name) return;
      var q = qty == null ? 1 : Number(qty);
      if (!Number.isFinite(q) || q <= 0) return;
      bagMap[name] = (bagMap[name] || 0) + q;
    };
    if (Array.isArray(runBag)) runBag.forEach(function (it) { if (it) addItem(it.name, it.qty); });
    else if (runBag && typeof runBag === 'object') Object.keys(runBag).forEach(function (k) { addItem(k, runBag[k]); });
    else realInventory().forEach(function (it) { if (it) addItem(it.name, it.qty); });
    var bagArr = Object.keys(bagMap).map(function (k) { return { name: k, qty: bagMap[k] }; });
    var ctx = batContextOpts('');
    var state = null;
    if (wildCtx && wildCtx.savedState && Array.isArray(wildCtx.savedState.meTeam) && Array.isArray(wildCtx.savedState.foeTeam)) {
      try {
        state = JSON.parse(JSON.stringify(wildCtx.savedState));
        state.me = state.meTeam[state.meIndex || 0];
        state.foe = state.foeTeam[state.foeIndex || 0];
        if (typeof E.normalizeState === 'function') E.normalizeState(state);
      } catch (e) { state = null; }
    }
    if (!state) {
      state = E.init(Object.assign({ '野生': true }, spec), team, { bag: bagArr, enableGritQte: true, difficulty: ctx.difficulty, weather: (spec && spec['天气']) || ctx.weather });
    }
    var wildHostEl = wildCtx && wildCtx.hostEl && wildCtx.hostEl.isConnected ? wildCtx.hostEl : null;
    var wildRootEl = wildHostEl ? wildHostEl.querySelector('.p12-wild-root') : null;
    var wildWasFs = !!(wildCtx && typeof wildCtx.isFullscreen === 'function' && wildCtx.isFullscreen());
    var inlineMount = null;
    if (wildHostEl) {
      inlineMount = document.createElement('div');
      inlineMount.className = 'p12-battle-host p12-wild-battle-host';
      wildHostEl.appendChild(inlineMount);
      if (wildRootEl && !wildWasFs) wildRootEl.style.display = 'none';
    }
    var cleanupDom = function () {
      try { view.close(); } catch (e) {}
      if (inlineMount) { try { inlineMount.remove(); } catch (e) {} }
      if (wildRootEl) wildRootEl.style.display = '';
    };
    var pauseOrFinish = function () {
      if (finished || origin !== scope()) return;
      if (!state.over) {
        finished = true;
        cleanupDom();
        var snapCopy = null;
        try { snapCopy = JSON.parse(JSON.stringify(state)); } catch (e) {}
        doneCb({ paused: true, battleState: snapCopy });
        return;
      }
      return finish();
    };
    var finish = function () {
      if (finished || origin !== scope()) return;
      if (!state.over) return false;
      var rep = state.report || (typeof E.report === 'function' ? E.report(state) : null);
      if (wildCtx && wildCtx.submitReport && wildCtx.submitReport(rep) === false) return false;
      finished = true;
      cleanupDom();
      var hpList = (team || []).map(function (m) { return m.hp; });
      var fatList = (team || []).map(function (m) { return m.fatigue || 0; });
      var teamProgress = [];
      state.meTeam.forEach(function (b, idx) {
        var si = Number.isInteger(b.sourceIndex) ? b.sourceIndex : idx;
        if (si >= 0 && si < hpList.length) {
          hpList[si] = b.hp;
          fatList[si] = b.fatigue;
        }
        teamProgress.push({
          sourceIndex: si,
          nick: b.nick,
          species: b.species,
          level: b.level,
          exp: b.exp,
          growth: b.growth,
          bond: Math.max(0, Math.min(100, (b.bond || 0) + (b.bondBonus || 0)))
        });
      });
      var repMine = rep && (Array.isArray(rep['我方']) ? rep['我方'] : (Array.isArray(rep['我方结算']) ? rep['我方结算'] : null));
      if (repMine) {
        repMine.forEach(function (rs, idx) {
          if (!rs) return;
          var pos = rs['队伍位置'] != null ? Number(rs['队伍位置']) : idx;
          var tp = teamProgress.find(function (p) { return p.sourceIndex === pos; })
            || (rs['昵称'] ? teamProgress.find(function (p) { return p.nick === rs['昵称']; }) : null)
            || teamProgress[idx];
          if (!tp) return;
          if (rs['Lv'] != null) tp.level = Number(rs['Lv']);
          else if (rs['等级'] != null) tp.level = Number(rs['等级']);
          if (rs['经验当前'] != null) tp.exp = Number(rs['经验当前']);
          else if (rs['经验'] != null) tp.exp = Number(rs['经验']);
          if (rs['升级所需'] != null) tp.expNeed = Number(rs['升级所需']);
          if (rs['成长终值'] != null) tp.growth = Number(rs['成长终值']);
          else if (rs['成长'] != null) tp.growth = Number(rs['成长']);
          if (rs['羁绊终值'] != null) tp.bond = Number(rs['羁绊终值']);
          else if (rs['羁绊'] != null) tp.bond = Number(rs['羁绊']);
          if (rs['伤势']) tp.injury = String(rs['伤势']);
          if (rs['瓶颈']) tp.bottleneck = true;
        });
      }
      teamProgress.sort(function (a, b) { return a.sourceIndex - b.sourceIndex; });
      var tamerHurt = (rep && (rep['驯兽师挂彩'] || rep['驯兽师伤势'])) || state.tamerHurt || '无';
      doneCb({
        result: state.result,
        won: /^胜/.test(state.result),
        tamerHurt: tamerHurt,
        teamHp: hpList,
        teamFatigue: fatList,
        teamProgress: teamProgress,
        captured: state.capture ? Object.assign({ '来源': '契约球' }, state.capture) : null,
        usedItems: Array.isArray(state.items) ? state.items.slice() : []
      });
    };
    var callbacks = {
      onAct: function (action) {
        if (finished || state.over || origin !== scope()) return;
        E.act(state, action);
        if (state.over) state.report = E.report(state);
        if (wildCtx && typeof wildCtx.onStateTick === 'function') {
          try { wildCtx.onStateTick(JSON.parse(JSON.stringify(state))); } catch (e) {}
        }
        view.rerender(state);
      },
      onOrder: function (from, to, nextOrder) {
        if (finished || state.over || origin !== scope() || !E.reorderTeam) return false;
        var order = nextOrder;
        if (!Array.isArray(order) || order.length !== state.meTeam.length) {
          if (!Number.isInteger(from) || !Number.isInteger(to) || from === to ||
              !state.meTeam[from] || !state.meTeam[to]) return false;
          order = state.meTeam.map(function (_, i) { return i; });
          order[from] = to;
          order[to] = from;
        }
        if (!E.reorderTeam(state, order)) return false;
        if (wildCtx && typeof wildCtx.onStateTick === 'function') {
          try { wildCtx.onStateTick(JSON.parse(JSON.stringify(state))); } catch (e) {}
        }
        view.rerender(state);
        return true;
      },
      onSend: finish, onClose: pauseOrFinish
    };
    view.open(document, state, Object.assign({
      ownerId: 'wild:' + Date.now().toString(36),
      team: team, enableGritQte: true, bg: bgForField(state.field),
      mountEl: inlineMount, fullscreen: wildWasFs,
      playerName: (viewState() || {}).name, tamerArtOf: batTamerArt, flipOf: batFlipOf,
      onFlipToggle: batFlipToggle, artOf: battleArt
    }, callbacks));
    if (view.bind) view.bind(document, callbacks);
  };
  var wildRetryAt = 0;
  var ensureWildLib = function (cb) {
    if (window.P12WildView && typeof window.P12WildView.mountWild === 'function') return true;
    if (typeof window.__p12CloudLoad === 'function' && !window.__p12WildLoading && Date.now() >= wildRetryAt) {
      window.__p12WildLoading = true;
      var settled = false;
      var complete = function (ok) {
        if (settled) return;
        settled = true;
        clearTimeout(timeout);
        window.__p12WildLoading = false;
        if (ok && H.alive && window.P12WildView && typeof window.P12WildView.mountWild === 'function') cb();
        else wildRetryAt = Date.now() + 10000;
      };
      var timeout = setTimeout(function () { complete(false); }, 10000);
      try { window.__p12CloudLoad('p12-wild-bundle.js', function () { complete(true); }, function () { complete(false); }); }
      catch (e) { complete(false); }
    }
    return false;
  };
  var parseTaggedJson = function (rawText, openTag, closeTag) {
    var s = String(rawText || '');
    var re = new RegExp(openTag.replace(/[\[\]]/g, '\\$&') + '([\\s\\S]*?)' + closeTag.replace(/[\[\]\/]/g, '\\$&'));
    var m = s.match(re);
    s = (m ? m[1] : s.replace(openTag, '').replace(closeTag, '')).trim();
    if (typeof stripFence === 'function') s = stripFence(s);
    else s = s.replace(/^\s*```[a-zA-Z0-9_-]*\s*/, '').replace(/\s*```\s*$/, '').trim();
    try {
      return typeof repairJson === 'function' ? JSON.parse(repairJson(s)) : JSON.parse(s);
    } catch (e1) {
      var start = s.indexOf('{');
      if (start >= 0) {
        var depth = 0, inStr = false, esc = false, end = -1;
        for (var idx = start; idx < s.length; idx++) {
          var ch = s[idx];
          if (inStr) { if (esc) esc = false; else if (ch === '\\') esc = true; else if (ch === '"') inStr = false; continue; }
          if (ch === '"') { inStr = true; continue; }
          if (ch === '{') depth++;
          else if (ch === '}' && --depth === 0) { end = idx; break; }
        }
        if (end > start) {
          var sliced = s.slice(start, end + 1);
          return typeof repairJson === 'function' ? JSON.parse(repairJson(sliced)) : JSON.parse(sliced);
        }
      }
      throw e1;
    }
  };
  var foldMsgId = function (d, fallback) {
    try {
      var fl = d && d.closest && d.closest('[data-msg-index],[data-message-index],[data-chat-index],[data-message-id],[data-msg-id]');
      var ds = (fl && fl.dataset) || {};
      var idx = ds.msgIndex ?? ds.messageIndex ?? ds.chatIndex;
      var m = (idx != null && st && Array.isArray(st.chatHistory)) ? st.chatHistory[idx] : null;
      return String(ds.messageId ?? ds.msgId ?? (m && m.id) ?? idx ?? fallback);
    } catch (e) { return String(fallback); }
  };
  var tamePaint = function () {
    if (st && st.isGenerating) return;
    var folds = document.querySelectorAll('.wt-battle-fold[data-p12-fold="tame"]');
    if (!folds.length) return;
    if (!window.P12WildView || typeof window.P12WildView.mountTame !== 'function') {
      ensureWildLib(function () { wildPaint(); tamePaint(); });
      return;
    }
    var vs = typeof viewState === 'function' ? viewState() : null;
    var team = vs && Array.isArray(vs.team) ? vs.team : [];
    var origin = scope();
    const mountTameFloor = function (d, i) {
      let mounted = d.getAttribute('data-p12-tame-mounted');
      let nextHost = d.nextElementSibling && d.nextElementSibling.className === 'p12-tame-host' ? d.nextElementSibling : null;
      if (mounted === origin && nextHost) return;
      if (nextHost) nextHost.remove();
      let raw = d.querySelector('.wt-raw');
      if (!raw) return;
      let spec = null;
      try { spec = parseTaggedJson(rawTextNoStyle(raw), '[安抚建立]', '[/安抚建立]'); }
      catch (e) { return; }
      if (!spec || typeof spec !== 'object') return;
      let host = document.createElement('div');
      host.className = 'p12-tame-host';
      d.insertAdjacentElement('afterend', host);
      let tg = (spec['目标'] && typeof spec['目标'] === 'object')
        ? spec['目标']
        : ((spec.target && typeof spec.target === 'object') ? spec.target : spec);
      let key = 'tame:' + origin + ':' + foldMsgId(d, i) + ':' + hash32(JSON.stringify(spec)) + ':' + String(tg['物种'] || tg.species || tg.name || '');
      try {
        let retT = window.P12WildView.mountTame(host, spec, {
          team: team,
          bag: realInventory(),
          saveKey: LS + key,
          onEscalationBattle: function (bSpec, tame, persist) {
            if (origin !== scope() || !H.allowFloor(d) || tame.submitted) return false;
            let snapshotBattle = function (snap) { tame.battleState = snap; persist(); };
            wildBattle(bSpec, function (res) {
              if (res && res.paused) snapshotBattle(res.battleState);
            }, team, realInventory(), {
              hostEl: host, savedState: tame.battleState, onStateTick: snapshotBattle,
              submitReport: function (rep) {
                if (origin !== scope() || !H.allowFloor(d) || !rep || !window.P12BattleParse) return false;
                let report = Object.assign({}, rep);
                report.道具 = (tame.usedItems || []).concat(rep.道具 || []);
                delete report.bagDelta;
                if (!syncSettlement('syncBattleResult', report)) return false;
                batFillUserAction(window.P12BattleParse.toReport(report));
                tame.submitted = true;
                delete tame.battleState;
                persist();
                return true;
              }
            });
          },
          onFinish: function (capsule, payload) {
            if (origin !== scope() || !H.allowFloor(d)) return false;
            if (!syncSettlement('syncTameResult', payload)) return false;
            if (typeof fillInput === 'function') fillInput(capsule);
            return true;
          }
        });
        if (retT) {
          d.setAttribute('data-p12-tame-mounted', origin);
          activeViews.tames.push(Object.assign({ host: host }, retT));
        } else { host.remove(); d.removeAttribute('data-p12-tame-mounted'); }
      } catch (e) {
        H.tameErr = String(e && e.message || e);
        host.remove();
        d.removeAttribute('data-p12-tame-mounted');
      }
    };
    Array.prototype.forEach.call(folds, mountTameFloor);
  };
  var wildPaint = function () {
    if (st && st.isGenerating) return;
    var folds = document.querySelectorAll('.wt-battle-fold[data-p12-fold="wild"]');
    if (!folds.length) return;
    if (!ensureWildLib(function () { wildPaint(); tamePaint(); })) return;
    var vs = typeof viewState === 'function' ? viewState() : null;
    var team = vs && Array.isArray(vs.team) ? vs.team : [];
    var scene = (vs && vs.scene && (vs.scene.time || vs.scene.slot || vs.scene.place))
      ? vs.scene
      : ((H.state && H.state.scene) || (vs && vs.scene) || {});
    var month = +scene.m || +(String(scene.time || '').match(/[-年/](\d{1,2})[-月/]/) || [])[1];
    var season = month >= 1 && month <= 12 ? SEASON_OF(month) : null;
    var origin = scope();
    const mountWildFloor = function (d, i) {
      let mounted = d.getAttribute('data-p12-wild-mounted');
      let nextHost = d.nextElementSibling && d.nextElementSibling.className === 'p12-wild-host' ? d.nextElementSibling : null;
      if (mounted === origin && nextHost) return;
      if (nextHost) nextHost.remove();
      let raw = d.querySelector('.wt-raw');
      if (!raw) return;
      let spec = null;
      try { spec = parseTaggedJson(rawTextNoStyle(raw), '[野外探索]', '[/野外探索]'); }
      catch (e) { return; }
      if (!spec || typeof spec !== 'object') return;
      let host = document.createElement('div');
      host.className = 'p12-wild-host';
      d.insertAdjacentElement('afterend', host);
      let key = 'wild:' + origin + ':' + foldMsgId(d, i) + ':' + hash32(JSON.stringify(spec)) + ':' + String(spec['区域'] || spec.area || '');
      let saveKey = LS + key;
      let phaseKey = saveKey + ':phase';
      let wildPhase = 'briefing';
      try {
        let savedPhase = localStorage.getItem(phaseKey);
        if (savedPhase === 'active' || savedPhase === 'dismissed' || savedPhase === 'briefing') wildPhase = savedPhase;
        else {
          let savedRunRaw = localStorage.getItem(saveKey);
          if (savedRunRaw) {
            let sr = JSON.parse(savedRunRaw);
            if (sr && ((Array.isArray(sr.visited) && sr.visited.length > 1) || sr.over || sr.pendingEncounter)) wildPhase = 'active';
          }
        }
      } catch (e) {}
      const realBag = realInventory();
      let briefing = null;
      const destroyBriefing = function () {
        if (!briefing) return;
        const old = briefing;
        briefing = null;
        activeViews.wilds = activeViews.wilds.filter(function (item) { return item !== old; });
        if (old.destroy) old.destroy();
      };
      let mountFullWild = function (enterOpts) {
        destroyBriefing();
        try { localStorage.setItem(phaseKey, 'active'); } catch (e) {}
        host.innerHTML = '';
        let instW = window.P12WildView.mountWild(host, spec, {
          team: team, season: season, slot: scene.slot || scene.seg,
          realBag: realBag,
          fullscreen: !!(enterOpts && enterOpts.fullscreen),
          onBattle: function (battleSpec, doneCb, runTeam, runBag, wildCtx) {
            if (origin !== scope() || !H.allowFloor(d)) return;
            wildBattle(battleSpec, doneCb, runTeam || team, runBag, wildCtx || { hostEl: host });
          },
          saveKey: saveKey,
          onFinish: function (capsule, payload) {
            if (origin !== scope() || !H.allowFloor(d)) return false;
            if (!syncSettlement('syncWildResult', payload)) return false;
            if (typeof fillInput === 'function') fillInput(capsule);
            return true;
          }
        });
        if (instW) activeViews.wilds.push(Object.assign({ host: host }, instW));
        return instW;
      };
      let mountDismissBar = function (zoneName) {
        destroyBriefing();
        try { localStorage.setItem(phaseKey, 'dismissed'); } catch (e) {}
        host.innerHTML = '<div class="p12-wild-reopen"><span>⏸ 已暂缓深入「' + esc(zoneName || spec['区域'] || '野外区域') + '」（折返行动已填入输入框）</span><button type="button">重新进入探索</button></div>';
        let btn = host.querySelector('button');
        if (btn) btn.onclick = function () { mountFullWild({ fullscreen: false }); };
      };
      try {
        let retW = null;
        if (wildPhase === 'dismissed') {
          mountDismissBar(spec['区域'] || spec.area || '野外区域');
          retW = true;
        } else if (wildPhase === 'briefing' && typeof window.P12WildView.mountWildBriefing === 'function') {
          let instB = window.P12WildView.mountWildBriefing(host, spec, {
            team: team, season: season, slot: scene.slot || scene.seg,
            realBag: realBag, saveKey: saveKey,
            onEnter: function (run, enterOpts) {
              mountFullWild(enterOpts);
            },
            onDismiss: function (run) {
              let zn = (run && run.zone) || spec['区域'] || spec.area || '前方野外';
              batFillUserAction('我权衡片刻后暂不深入「' + zn + '」，在边缘留意了一阵风向与动静便带着伙伴折返。');
              v3Toast('⏸ 已填入折返行动，可随时点「重新进入探索」展开沙盘', false);
              mountDismissBar(zn);
            }
          });
          if (instB) {
            briefing = Object.assign({ host: host }, instB);
            activeViews.wilds.push(briefing);
          }
          retW = instB;
        } else {
          retW = mountFullWild({ fullscreen: false });
        }
        if (retW) d.setAttribute('data-p12-wild-mounted', origin);
        else { host.remove(); d.removeAttribute('data-p12-wild-mounted'); }
      } catch (e) {
        H.wildErr = String(e && e.message || e);
        host.remove();
        d.removeAttribute('data-p12-wild-mounted');
      }
    };
    Array.prototype.forEach.call(folds, mountWildFloor);
  };
  if (typeof H !== 'undefined' && H) {
    H.wild = Object.assign(H.wild || {}, { paint: wildPaint, paintTame: tamePaint });
  }

  var prosePaint = function () {
    if (!window.P12ProseV7 || typeof window.P12ProseV7.paint !== 'function') return;
    window.P12ProseV7.paint({
      doc: document,
      hook: typeof H !== 'undefined' ? H : null,
      state: typeof viewState === 'function' ? viewState() : null,
      avatarOf: typeof avatarOf === 'function' ? avatarOf : null,
      personRoleOf: typeof personRole === 'function' ? personRole : null,
      personList: function () {
        if (typeof SPR === 'undefined' || !SPR || !SPR.map) return [];
        var out = [];
        Object.keys(SPR.map).forEach(function (k) {
          var v = SPR.map[k];
          if (typeof sprIsPerson === 'function' && sprIsPerson(v)) {
            out.push({ name: k, alias: Array.isArray(v.alias) ? v.alias.slice() : [] });
          }
        });
        return out;
      },
      sprGet: spriteForDisplay,
      spriteNames: function () { return (typeof SPR !== 'undefined' && SPR && SPR.map) ? Object.keys(SPR.map) : []; }
    });
  };
  if (typeof H !== 'undefined' && H) {
    H.proseV7 = { paint: prosePaint };
  }

  // S4-B keeps the HUD DOM for integrations. Only mount on the latest status floor.
  if (typeof H !== 'undefined' && H) { H.viewState = viewState; H.ledgerScope = function () { return ingScope; }; }
  function syncTerminal() {
    var iv = window.P12InstantVars;
    if (!iv || !document.querySelectorAll) return;
    var tpl = iv.findTemplate(st);
    var inline = iv.getHostStatus(st).readyToWrite && tpl && /wt-terminal-root/.test(tpl.htmlTemplate);
    try {
      var active = document.querySelector('[data-p12-s4b-active="1"]') ||
        (UIS.ready && uiScopeOk(UIS.scope) && UIS.fields && UIS.fields.name);
      if (inline && active) document.documentElement.setAttribute('data-p12-clean-ui', '1');
      else document.documentElement.removeAttribute('data-p12-clean-ui');
    } catch (e) {}
    var rows = document.querySelectorAll('[data-role="assistant"]');
    var last = (st.chatHistory || []).filter(function (m) { return m && m.role === 'assistant'; }).pop();
    var row = rows[rows.length - 1], old = document.getElementById('p12-s4b-fallback');
    if (!row || !last || !/<status>[\s\S]*?<\/status>/i.test(last.content || '')) {
      if (old) old.remove();
      return;
    }
    var uuid = st.currentCharacter && st.currentCharacter.uuid;
    var nativeBlock = Array.from(row.querySelectorAll('iframe, #wt-terminal-root')).some(function (el) {
      if (old && old.contains(el)) return false;
      if (el.id === 'wt-terminal-root') return true;
      if (uuid && el.dataset.p12CharUuid && el.dataset.p12CharUuid !== uuid) return false;
      if (el.dataset.p12StatePublisher === 'true') return true;
      try { return !!(el.contentDocument && el.contentDocument.getElementById('wt-terminal-root')); }
      catch (e) { return false; }
    });
    var pendingRun = st && st.uiTemplateUpdateStatus && st.uiTemplateUpdateStatus.state === 'running';
    if (nativeBlock || pendingRun) {
      if (old) old.remove();
      return;
    }
    var hostBox = row.querySelector('.message-content-wrapper') || row.querySelector('.msg-bubble-glass') || row;
    if (old && old.parentNode === hostBox && old.dataset.mode === String(!!inline)) return;
    if (old) old.remove();
    var slot = document.createElement('div');
    slot.id = 'p12-s4b-fallback';
    slot.dataset.mode = String(!!inline);
    slot.style.width = '100%';
    slot.style.marginTop = '12px';
    if (inline) {
      slot.className = 'ui-template-message-block ui-template-message-block-bottom';
      var frame = document.createElement('iframe');
      frame.className = 'ui-template-iframe';
      frame.style.display = 'none';
      frame.style.width = '100%';
      frame.style.border = '0';
      frame.srcdoc = tpl.htmlTemplate;
      slot.appendChild(frame);
    } else {
      var button = document.createElement('button');
      button.type = 'button';
      button.textContent = '⚡ 一键开启 UI 模板';
      button.onclick = function () { iv.enableUiTemplate(st); syncTerminal(); };
      slot.appendChild(button);
    }
    hostBox.appendChild(slot);
  }

  // ---------- 主巡检 + 16ms 落地瞬刷（MutationObserver + 流式结束监听 + 800ms 保底） ----------
  var runTick = function () {
    if (!H.alive || window.P12SaveManager?.isImporting?.()) return;
    if (!onCard()) { H.stop('换卡'); return; }
    psSyncScope(); // 换分支先清玩家图缓存，避免本轮对战接线读到上一存档。
    if (st.isGenerating) { syncTemplateScope(); batSyncScope(); return; }
    var before = H.state, rec = null;
    try { rec = ingest(); } catch (e) { H.ingestErr = String(e && e.message || e); }
    uiPull(); // 没收到事件也能从 window.P12UiState 拉到最新一份
    if (window.P12ProseV7 && typeof window.P12ProseV7.paint === 'function') {
      try { prosePaint(); } catch (e) { H.proseErr = String(e && e.message || e); }
    } else {
      try { dialPaint(); } catch (e) { DLG.err = String(e && e.message || e); }
      try { dexArt(); } catch (e) { DEXART.err = String(e && e.message || e); }
      try { blockArt(); } catch (e) { BLK.err = String(e && e.message || e); }
    }
    try { psRefresh(); } catch (e) { PSS.err = String(e && e.message || e); }
    try { H.battleFold.paint(); } catch (e) { BATFOLD.err = String(e && e.message || e); }
    try { batSync(); } catch (e) { H.battleErr = String(e && e.message || e); }
    try { wildPaint(); } catch (e) { H.wildErr = String(e && e.message || e); }
    try { tamePaint(); } catch (e) { H.tameErr = String(e && e.message || e); }
    if (window.P12ProseTier && typeof window.P12ProseTier.applyProseTier === 'function') {
      try { window.P12ProseTier.applyProseTier(st); } catch (e) {}
    }

    try { if (window.P12DynamicLore && typeof window.P12DynamicLore.sync === 'function') window.P12DynamicLore.sync(component && component.proxy || st); } catch (e) { H.dynamicLoreErr = String(e); }
    try { syncTerminal(); } catch (e) { H.terminalErr = String(e); }
    if (cfg.open && uiDirty) { uiDirty = false; render(); }
    if (cfg.open && rec && rec !== before) render();
  };
  var fastRaf = 0, lastFastAt = 0, wasGen = !!(st && st.isGenerating);
  var scheduleFastPaint = function () {
    if (!H.alive || (st && st.isGenerating) || fastRaf) return;
    if (Date.now() - lastFastAt < 60) return;
    fastRaf = requestAnimationFrame(function () {
      fastRaf = 0;
      lastFastAt = Date.now();
      runTick();
    });
  };
  var timer = setInterval(runTick, 800);
  // 极轻量流式状态边沿检测：AI 吐完最后一个字（isGenerating: true→false）后下一帧（~16ms）立刻渲染
  var genWatch = setInterval(function () {
    if (!H.alive) return;
    var curGen = !!(st && st.isGenerating);
    if (wasGen && !curGen) scheduleFastPaint();
    wasGen = curGen;
  }, 120);
  var fastMo = null;
  try {
    var obsTarget = document.getElementById('app') || document.body;
    if (obsTarget && typeof MutationObserver === 'function') {
      fastMo = new MutationObserver(function (muts) {
        if (!H.alive || (st && st.isGenerating)) return;
        for (var mi = 0; mi < muts.length; mi++) {
          var t = muts[mi].target;
          if (!t || !t.closest) continue;
          if (t.closest('#p12hook,#p12battle,#p12-toast,.p12-wild-host,.p12-tame-host,.p12-battle-host,.p12-dlg')) continue;
          if (t.closest('.markdown-body,[data-role="assistant"]')) { scheduleFastPaint(); break; }
        }
      });
      fastMo.observe(obsTarget, { childList: true, subtree: true });
    }
  } catch (e) {}
  H.stop = function (why) {
    H.alive = false;
    if (window.P12CustomArt === customArt) delete window.P12CustomArt;
    psEndEdit(); psDropOverrides();
    if (pstore) psCfgQueue.catch(function () {}).then(function () { return pstore.close(); }).catch(function () {});
    clearInterval(timer);
    clearInterval(genWatch);
    if (fastRaf) { try { cancelAnimationFrame(fastRaf); } catch (e) {} fastRaf = 0; }
    if (fastMo) { try { fastMo.disconnect(); } catch (e) {} fastMo = null; }
    if (window.fetch === wrapped) window.fetch = origFetch;

    try { document.removeEventListener('pointerdown', outside, true); } catch (e) {}
    try { document.removeEventListener('click', onSayOrEvoClick, true); } catch (e) {}
    H.pendingRoll = null;
    try { if (window.P12DynamicLore && typeof window.P12DynamicLore.unmount === 'function') window.P12DynamicLore.unmount(); } catch (e) {}
    try { if (window.P12ProseV7 && typeof window.P12ProseV7.detachHook === 'function') window.P12ProseV7.detachHook(H); } catch (e) {}
    try { window.removeEventListener('p12-ui-state', uiEvent); window.removeEventListener('message', uiEvent); } catch (e) {}

    clearTimeout(v3ToastTimer);
    try { batDestroyBrief(); } catch (e) {}
    try { if (window.P12BattleView && typeof window.P12BattleView.close === 'function') window.P12BattleView.close(); } catch (e) {}
    ['wilds', 'tames'].forEach(function (k) {
      (activeViews[k] || []).forEach(function (inst) {
        try { if (inst && typeof inst.destroy === 'function') inst.destroy(); } catch (e) {}
      });
      activeViews[k] = [];
    });
    try { var bv = document.getElementById('p12battle'); if (bv) bv.remove(); } catch (e) {}
    try { var be = document.getElementById('p12-battle-entry'); if (be) be.remove(); } catch (e) {}
    try { document.querySelectorAll('.p12-wild-fs-wrap,.p12-battle-host,.p12-wild-host,.p12-tame-host').forEach(function (n) { n.remove(); }); } catch (e) {}
    try { var pv7 = document.getElementById('p12-prose-v7-css'); if (pv7) pv7.remove(); } catch (e) {}
    try { var lb = document.getElementById('p12-ui-lock-banner'); if (lb) lb.remove(); } catch (e) {}
    try { var ts = document.getElementById('p12-toast'); if (ts) ts.remove(); } catch (e) {}
    var fallback = document.getElementById('p12-s4b-fallback'); if (fallback) fallback.remove();
    try { document.documentElement.removeAttribute('data-p12-clean-ui'); } catch (e) {}
    pv.remove();
    H.stoppedBy = why;
    delete window.__p12hook;
  };
  H.unmount = H.stop;

  try {
    if (window.P12DynamicLore && typeof window.P12DynamicLore.mount === 'function') {
      window.P12DynamicLore.mount((component && component.proxy) || st, {
        onCard: onCard,
        scope: scope,
        isImporting: function () { return !!(window.P12SaveManager && window.P12SaveManager.isImporting && window.P12SaveManager.isImporting()); }
      });
      H.dynamicLore = window.P12DynamicLore;
    }
  } catch (e) { H.dynamicLoreErr = String(e && e.message || e); }
  try { batLoad(); batReady(); } catch (e) { H.battleErr = String(e && e.message || e); }
  try { sprBoot(); } catch (e) { SPR.err = String(e && e.message || e); }
  try { ingest(); } catch (e) { H.ingestErr = String(e && e.message || e); }
  try { syncTerminal(); } catch (e) { H.terminalErr = String(e); }
  render();
  if (window.P12ProseV7 && typeof window.P12ProseV7.paint === 'function') {
    try { prosePaint(); } catch (e) { H.proseErr = String(e && e.message || e); }
  } else {
    try { dialPaint(); } catch (e) { DLG.err = String(e && e.message || e); }
    try { dexArt(); } catch (e) { DEXART.err = String(e && e.message || e); }
  }
  try { H.battleFold.paint(); } catch (e) { BATFOLD.err = String(e && e.message || e); }
  try { wildPaint(); } catch (e) { H.wildErr = String(e && e.message || e); }
  try { tamePaint(); } catch (e) { H.tameErr = String(e && e.message || e); }
};
window.__p12HookBoot();

;
window.__p12CoreLoaded=true;
;
})();