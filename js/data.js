/* ===================================================================
   data.js - 校园美食数据（首页/分类/详情页共享）
=================================================================== */

const CATEGORIES = [
    { id: "all",     name: "全部美食", emoji: "🍽️" },
    { id: "noodle",  name: "面食饭类", emoji: "🍜" },
    { id: "fastfood",name: "汉堡快餐", emoji: "🍔" },
    { id: "hot",     name: "麻辣火锅", emoji: "🍲" },
    { id: "drink",   name: "饮品甜点", emoji: "🧋" },
    { id: "night",   name: "夜宵烧烤", emoji: "🍢" }
];

const FOODS = [
    {
        id: 1, name: "招牌牛肉拉面", cat: "noodle", img: "food-noodle",
        price: 16, oldPrice: 20, rating: 4.9, sales: 1280, tag: "hot", tagText: "热销",
        shop: "兰州拉面馆（一食堂2F）", time: "8分钟", spicy: "可选微辣",
        desc: "牛肉是腱子肉，汤熬得挺久，喝着不冲。面有粗细可以挑，我一般要二细。早上来一碗，一上午都不饿。",
        intro: "汤不油，牛肉给得还行，香菜蒜苗自己加。带学生证好像还能少一块钱。"
    },
    {
        id: 2, name: "黄焖鸡米饭", cat: "noodle", img: "food-rice",
        price: 15, oldPrice: 18, rating: 4.8, sales: 2100, tag: "hot", tagText: "销量王",
        shop: "杨记黄焖鸡（二食堂1F）", time: "10分钟", spicy: "微辣/中辣/特辣",
        desc: "砂锅端上来还咕嘟着，鸡肉够嫩，土豆吸了汤特别香。汤拌饭能干掉两碗，米饭是免费续的。",
        intro: "饭不够可以续，建议点个中辣。两个人吃也够，挺扛饿。"
    },
    {
        id: 3, name: "校园双层牛肉堡", cat: "fastfood", img: "food-burger",
        price: 19, oldPrice: 25, rating: 4.7, sales: 860, tag: "new", tagText: "新品",
        shop: "Campus Burger（活动中心）", time: "6分钟", spicy: "不辣",
        desc: "两块牛肉饼现煎的，芝士会化开，面包烤过有点脆。挺压秤的，中午吃一个能顶到下午没问题。",
        intro: "点套餐送可乐薯条，比单买划算。赶时间的时候来一个，出餐快。"
    },
    {
        id: 4, name: "麻辣香锅", cat: "hot", img: "food-hotpot",
        price: 28, oldPrice: 32, rating: 4.8, sales: 740, tag: "hot", tagText: "热销",
        shop: "蜀味香锅（二食堂2F）", time: "12分钟", spicy: "麻辣可调",
        desc: "菜自己拿，称重算钱。辣度能跟老板说，怕辣选微辣也够味。和室友一起拼一锅挺划算的。",
        intro: "藕片、午餐肉、宽粉别错过。人多一起点更值，分着吃刚好。"
    },
    {
        id: 5, name: "鲜虾水饺", cat: "noodle", img: "food-dumpling",
        price: 14, oldPrice: 16, rating: 4.6, sales: 530, tag: "", tagText: "",
        shop: "北方饺子坊（一食堂1F）", time: "9分钟", spicy: "不辣",
        desc: "现包的，皮不算厚，里面是整只虾。蘸点醋加蒜泥更好吃，配的骨汤可以免费喝。",
        intro: "一份15个，三鲜和玉米猪肉都不错。煮得有点慢，赶时间的别点。"
    },
    {
        id: 6, name: "深夜烤串拼盘", cat: "night", img: "food-bbq",
        price: 32, oldPrice: 38, rating: 4.9, sales: 690, tag: "hot", tagText: "夜宵王",
        shop: "老王烧烤（南门美食街）", time: "15分钟", spicy: "孜然辣椒",
        desc: "炭火烤的，有那个味儿。羊肉串、烤翅、面筋、茄子都有。自习完出来吃几串，一天的累全没了。",
        intro: "人多点更香，配冰饮料绝了。等的时间稍微长点，得有耐心。"
    },
    {
        id: 7, name: "珍珠奶茶", cat: "drink", img: "food-milktea",
        price: 9, oldPrice: 12, rating: 4.7, sales: 3200, tag: "hot", tagText: "人气",
        shop: "茶语时光（活动中心1F）", time: "5分钟", spicy: "不辣",
        desc: "黑糖珍珠是现煮的，还挺Q。甜度冰量都能调，我一般三分糖少冰。下午犯困来一杯刚好。",
        intro: "学生证第二杯半价，约同学一起买正好。珍珠凉了会硬，趁热喝。"
    },
    {
        id: 8, name: "手工慕斯蛋糕", cat: "drink", img: "food-cake",
        price: 18, oldPrice: 22, rating: 4.8, sales: 410, tag: "new", tagText: "新品",
        shop: "甜心烘焙（北区超市旁）", time: "现取", spicy: "不辣",
        desc: "芒果味的慕斯，不会很甜，入口很软。上面铺了水果，拍照挺好看。每天做的不多，去晚了可能没了。",
        intro: "可以提前订生日款，加字加水果都行。喜欢吃甜的可以试试。"
    },
    {
        id: 9, name: "三文鱼寿司", cat: "fastfood", img: "food-sushi",
        price: 24, oldPrice: 29, rating: 4.6, sales: 320, tag: "", tagText: "",
        shop: "和风寿司（二食堂1F）", time: "8分钟", spicy: "不辣",
        desc: "三文鱼现切的，挺新鲜，一份好几种拼着。米饭带点醋味，吃着清爽，不太有负担。",
        intro: "学生套餐还送一碗味噌汤。蘸点芥末酱油更好吃，喜欢生鲜的可以来。"
    },
    {
        id: 10, name: "玛格丽特披萨", cat: "fastfood", img: "food-pizza",
        price: 26, oldPrice: 32, rating: 4.7, sales: 480, tag: "hot", tagText: "热销",
        shop: "Campus Burger（活动中心）", time: "14分钟", spicy: "不辣",
        desc: "薄底现烤，芝士能拉丝，番茄罗勒味挺清爽。一个人吃不完，建议几个人分。",
        intro: "9寸的，三个人拼着吃刚好，算下来不贵。现烤要等一会儿。"
    },
    {
        id: 11, name: "黄金薯条", cat: "fastfood", img: "food-fries",
        price: 8, oldPrice: 10, rating: 4.5, sales: 1500, tag: "", tagText: "",
        shop: "Campus Burger（活动中心）", time: "5分钟", spicy: "不辣",
        desc: "土豆切得挺粗，现炸的，外面脆里面绵。撒了点盐，配番茄酱或者蜂蜜芥末都行。看剧的时候来一份。",
        intro: "大份送蘸酱，几个人分着吃划算。放久了会软，趁热吃。"
    },
    {
        id: 12, name: "现磨拿铁咖啡", cat: "drink", img: "food-coffee",
        price: 13, oldPrice: 16, rating: 4.6, sales: 980, tag: "", tagText: "",
        shop: "图书馆咖啡角", time: "4分钟", spicy: "不辣",
        desc: "豆子现磨现做的，奶泡挺绵，味道不算苦。赶due或者复习困了来一杯，能撑一阵。",
        intro: "自带杯减2块。就在图书馆楼下，泡馆的时候顺手买一杯很方便。"
    }
];

/* 渲染单张美食卡片 HTML（dir 为图片相对路径前缀，详情页传 "../"） */
function foodCardHTML(food, dir) {
    dir = dir || "";
    const tag = food.tag ? `<span class="tag ${food.tag}">${food.tagText}</span>` : "";
    return `
    <a class="food-card" href="${dir}detail.html?id=${food.id}">
        <div class="card-img">
            ${tag}
            <img src="${dir}images/${food.img}.jpg" alt="${food.name}" loading="lazy">
        </div>
        <div class="card-body">
            <div class="card-title">${food.name}</div>
            <div class="card-desc">${food.intro}</div>
            <div class="card-meta">
                <div class="price">¥${food.price}<span> 起</span></div>
                <div class="rating">★ <span class="score">${food.rating}</span></div>
            </div>
        </div>
    </a>`;
}
