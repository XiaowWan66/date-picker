// ==================== 约会内容：以后主要修改这里 ====================
const datePlans = {
    food: [
        {
            title: "一起去吃火锅",
            description: "找一家喜欢的火锅店，点上彼此爱吃的菜，慢慢吃、慢慢聊天。"
        },
        {
            title: "寻找一家小餐馆",
            description: "不提前做攻略，一起散步，遇到看起来不错的小店就进去尝尝。"
        },
        {
            title: "甜品店约会",
            description: "挑一家安静的甜品店，分享两份甜点，再拍几张好看的照片。"
        },
        {
            title: "一起去吃烧烤",
            description: "点一些我们喜欢的烤串，再一起喝喜欢的饮料。"
        },
        {
            title: "一顿漂亮的异域餐厅",
            description: "选择一家有特色的异域餐厅，尝试不同的美食，享受不一样的约会体验。"
        }
    ],

    outdoor: [
        {
            title: "傍晚去公园散步",
            description: "各自挑一杯喜欢的饮料，沿着小路慢慢走，把最近想说的话都讲给对方听。"
        },
        {
            title: "一起看一场日落",
            description: "提前查好日落时间，找个视野开阔的地方，带上零食和相机等待天空变色。"
        },
        {
            title: "城市漫游挑战",
            description: "坐上一班没怎么坐过的公交，在喜欢的站下车，一起探索附近的小店和街道。"
        },
        {
            title: "双人骑行半日游",
            description: "选一条轻松安全的路线，慢慢骑、随时停，看到好看的景色就一起拍照。"
        },
        {
            title: "逛花市或植物园",
            description: "认识几种没见过的花，互相选一株最像对方的小植物带回家。"
        }
    ],

    home: [
        {
            title: "双人电影之夜",
            description: "各自推荐一部电影，准备爆米花和饮料，把客厅变成只属于我们的电影院。"
        },
        {
            title: "一起做一顿晚餐",
            description: "一个人负责主菜，一个人负责饮料和摆盘，最后给这顿饭取一个特别的名字。"
        },
        {
            title: "交换歌单约会",
            description: "每人选五首最近常听的歌，轮流播放，并讲讲为什么想把它分享给对方。"
        },
        {
            title: "居家拍照挑战",
            description: "用家里的灯、床单和小物件布置场景，轮流当摄影师，留下今天的照片。"
        },
        {
            title: "一起完成一幅画",
            description: "准备一张纸和几支笔，两个人轮流画一分钟，直到它变成一份独一无二的作品。"
        }
    ]
};

// ==================== 页面功能：通常不需要修改 ====================
const categoryLabels = {
    food: "🍜 吃饭约会",
    outdoor: "🌳 户外约会",
    home: "🏠 宅家约会",
    surprise: "🎁 随机惊喜"
};

const optionButtons = document.querySelectorAll(".date-option");
const resultSection = document.getElementById("result");
const resultLabel = document.getElementById("result-label");
const resultTitle = document.getElementById("result-title");
const resultDescription = document.getElementById("result-description");
const againButton = document.getElementById("again-button");
const resetButton = document.getElementById("reset-button");

let currentPlans = [];
let currentPlan = null;
let currentCategory = "";

function getAllPlans() {
    return Object.values(datePlans).flat();
}

function getRandomPlan(plans) {
    if (plans.length === 1) {
        return plans[0];
    }

    const alternatives = plans.filter((plan) => plan !== currentPlan);
    const randomIndex = Math.floor(Math.random() * alternatives.length);
    return alternatives[randomIndex];
}

function displayRandomPlan() {
    currentPlan = getRandomPlan(currentPlans);
    resultLabel.textContent = categoryLabels[currentCategory];
    resultTitle.textContent = currentPlan.title;
    resultDescription.textContent = currentPlan.description;
    resultSection.hidden = false;

    requestAnimationFrame(() => {
        resultSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
}

function chooseCategory(category, clickedButton) {
    currentCategory = category;
    currentPlans = category === "surprise" ? getAllPlans() : datePlans[category];
    currentPlan = null;

    optionButtons.forEach((button) => {
        button.classList.toggle("is-active", button === clickedButton);
    });

    displayRandomPlan();
}

optionButtons.forEach((button) => {
    button.addEventListener("click", () => {
        chooseCategory(button.dataset.category, button);
    });
});

againButton.addEventListener("click", () => {
    if (currentPlans.length > 0) {
        displayRandomPlan();
    }
});

resetButton.addEventListener("click", () => {
    resultSection.hidden = true;
    currentPlans = [];
    currentPlan = null;
    currentCategory = "";

    optionButtons.forEach((button) => {
        button.classList.remove("is-active");
    });

    document.getElementById("options-title").scrollIntoView({ behavior: "smooth", block: "start" });
});
