// 테마 설정
const THEME_KEY = 'selectedTheme';
const THEME_DARK = 'dark';
const THEME_MILKTEA = 'milktea';
const THEME_LAVENDER = 'lavender';
const THEME_MINT = 'mint';
const CUSTOM_QUOTE_KEY = 'customQuote';
const DDAY_KEY = 'ddayDate';
const MEMO_KEY = 'plannerMemo';
const TODO_KEY = 'plannerTodos';

let customQuote = null;
let currentQuoteIndex = 0;
let currentQuoteIsCustom = false;

function getTheme() {
    return localStorage.getItem(THEME_KEY) || THEME_DARK;
}

function setTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
    applyTheme(theme);
}

function applyTheme(theme) {
    const body = document.querySelector('body');
    body.classList.remove('theme-dark', 'theme-milktea', 'theme-lavender', 'theme-mint');
    body.classList.add(`theme-${theme}`);

    // 버튼 상태 업데이트
    const buttons = {
        [THEME_MILKTEA]: document.getElementById('themeMilkteaBtn'),
        [THEME_LAVENDER]: document.getElementById('themeLavenderBtn'),
        [THEME_MINT]: document.getElementById('themeMintBtn'),
        [THEME_DARK]: document.getElementById('themeDarkBtn')
    };

    Object.entries(buttons).forEach(([themeName, btn]) => {
        if (btn) {
            if (themeName === theme) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        }
    });
}

// 초기 테마 적용 (페이지 로드 전에)
(function initTheme() {
    const theme = getTheme();
    const body = document.querySelector('body');
    body.classList.remove('theme-dark');
    body.classList.add(`theme-${theme}`);
})();

const quotes = [
    {
        text: "눈에 보이는 것은 본질이 아니다. 마음으로 봐야 진짜를 볼 수 있다.",
        source: "앙투안 드 생텍쥐페리, 어린 왕자"
    },
    {
        text: "방황하는 자들이 모두 길을 잃은 것은 아니다.",
        source: "J.R.R. 톨킨, 반지의 제왕"
    },
    {
        text: "나는 새가 아니다. 그물도 나를 가둘 수 없다.",
        source: "샬럿 브론테, 제인 에어"
    },
    {
        text: "세상은 모두를 부서뜨리고, 부서진 자리에서 어떤 사람은 더 강해진다.",
        source: "어니스트 헤밍웨이, 무기여 잘 있거라"
    },
    {
        text: "우리는 모두 시궁창에 있지만, 어떤 이는 별을 바라본다.",
        source: "오스카 와일드, 레이디 윈더미어의 팬"
    },
    {
        text: "우리 영혼은 같은 재료로 만들어졌다.",
        source: "에밀리 브론테, 폭풍의 언덕"
    },
    {
        text: "사느냐 죽느냐, 그것이 문제다.",
        source: "윌리엄 셰익스피어, 햄릿"
    },
    {
        text: "그 사람을 이해하려면 그의 입장에서 생각해야 한다.",
        source: "하퍼 리, 앵무새 죽이기"
    },
    {
        text: "꿈에만 머물지 말고, 사는 것을 잊지 마라.",
        source: "J.K. 롤링, 해리 포터와 마법사의 돌"
    },
    {
        text: "변화에 적응하지 못하는 것이 인간 정신을 가장 고통스럽게 한다.",
        source: "메리 셸리, 프랑켄슈타인"
    },
    {
        text: "행복한 가정은 모두 비슷하다. 불행한 가정은 제각기 다르다.",
        source: "레프 톨스토이, 안나 카레니나"
    },
    {
        text: "진짜 여행은 새로운 풍경을 찾는 것이 아니라 새로운 눈을 갖는 것이다.",
        source: "마르셀 프루스트, 잃어버린 시간을 찾아서"
    },
    {
        text: "그대의 장미를 특별하게 만든 것은 그 꽃을 위해 쏟은 시간이다.",
        source: "앙투안 드 생텍쥐페리, 어린 왕자"
    },
    {
        text: "인간은 패배하도록 만들어지지 않았다.",
        source: "어니스트 헤밍웨이, 노인과 바다"
    },
    {
        text: "진정으로 원하는 것을 꿈꾸면, 온 우주가 그것을 도와준다.",
        source: "파울로 코엘료, 연금술사"
    },
    {
        text: "사랑은 서로를 바라보는 것이 아니라 함께 같은 방향을 바라보는 것이다.",
        source: "앙투안 드 생텍쥐페리, 어린 왕자"
    },
    {
        text: "나는 지금 이 순간이 너의 삶을 바꾸는 출발점이 될 수 있다고 믿는다.",
        source: "하퍼 리, 앵무새 죽이기"
    },
    {
        text: "너의 삶은 네가 만드는 이야기다.",
        source: "찰스 디킨스, 위대한 유산"
    },
    {
        text: "어떤 사람들은 별을 보고, 어떤 사람들은 발 밑의 그림자만 본다.",
        source: "오스카 와일드, 도리언 그레이의 초상"
    },
    {
        text: "진짜 용기는 두려움을 느끼면서도 앞으로 나아가는 것이다.",
        source: "마크 트웨인, 톰 소여의 모험"
    },
    {
        text: "우리는 우리가 반복적으로 하는 일의 결론이다.",
        source: "아리스토텔레스, 니코마코스 윤리학"
    },
    {
        text: "어제와 같은 하루를 살 수는 없다. 오늘의 내가 되어라.",
        source: "버지니아 울프, 등대 속으로"
    },
    {
        text: "너무 빨리 포기하지 마라. 모든 것은 시간이 필요하다.",
        source: "루이자 메이 올컷, 작은 아씨들"
    },
    {
        text: "희망은 어둠 속에서도 발견할 수 있는 가장 작은 빛이다.",
        source: "찰스 디킨스, 두 도시 이야기"
    },
    {
        text: "사랑은 본능이 아니라 선택이다.",
        source: "제인 오스틴, 오만과 편견"
    },
    {
        text: "나는 내 운명을 스스로 쓰는 사람이다.",
        source: "제인 오스틴, 에마"
    },
    {
        text: "살아 있다는 것 자체가, 이미 충분한 이유다.",
        source: "마르셀 프루스트, 잃어버린 시간을 찾아서"
    },
    {
        text: "혼자가 아니어도 외로울 수 있고, 홀로 있어도 강해질 수 있다.",
        source: "헤르만 헤세, 데미안"
    },
    {
        text: "불안과 두려움은 우리가 성장하고 있다는 신호다.",
        source: "조지 오웰, 1984"
    },
    {
        text: "가장 아름다운 것은 눈에 보이지 않는다.",
        source: "앙투안 드 생텍쥐페리, 어린 왕자"
    },
    {
        text: "나 보기가 역겨워 가실 때에는 말없이 고이 보내드리우리다.",
        source: "김소월, 진달래꽃"
    },
    {
        text: "죽는 날까지 하늘을 우러러 한 점 부끄럼이 없기를.",
        source: "윤동주, 서시"
    },
    {
        text: "내가 그의 이름을 불러 주었을 때, 그는 나에게로 와서 꽃이 되었다.",
        source: "김춘수, 꽃"
    },
    {
        text: "자세히 보아야 예쁘다. 오래 보아야 사랑스럽다.",
        source: "나태주, 풀꽃"
    },
    {
        text: "가난한 사랑도 많이 주고, 값싼 사랑도 많이 주었다.",
        source: "백석, 여우난 곬다리"
    },
    {
        text: "사람은 사랑하기 위해 태어났다.",
        source: "이상, 날개"
    },
    {
        text: "널 사랑하게 될 거야. 네가 아름답기 때문이 아니라 네가 네가 되기 때문에.",
        source: "황순원, 소나기"
    },
    {
        text: "살아 있다는 것은 매일 새로운 페이지를 쓰는 일이다.",
        source: "신경숙, 외딴방"
    },
    {
        text: "내 몸 안에 숨겨진 말들이 내일을 만든다.",
        source: "한강, 채식주의자"
    },
    {
        text: "잘못은 누구에게나 있다. 중요한 것은 다시 일어나는 것이다.",
        source: "공지영, 도가니"
    },
    {
        text: "작은 것들이 모여 인생을 이루고, 작은 용기가 큰 길을 만든다.",
        source: "김애란, 두근두근 내 인생"
    },
    {
        text: "어제의 상처가 오늘의 너를 만들었다.",
        source: "김훈, 칼의 노래"
    }
];

function loadCustomQuote() {
    const stored = localStorage.getItem(CUSTOM_QUOTE_KEY);
    return stored ? JSON.parse(stored) : null;
}

function saveCustomQuote(quote) {
    if (quote) {
        localStorage.setItem(CUSTOM_QUOTE_KEY, JSON.stringify(quote));
    } else {
        localStorage.removeItem(CUSTOM_QUOTE_KEY);
    }
}

function getDdayDate() {
    return localStorage.getItem(DDAY_KEY) || '';
}

function saveDdayDate(value) {
    if (value) {
        localStorage.setItem(DDAY_KEY, value);
    } else {
        localStorage.removeItem(DDAY_KEY);
    }
}

function getPlannerMemo() {
    return localStorage.getItem(MEMO_KEY) || '';
}

function savePlannerMemo(value) {
    if (value) {
        localStorage.setItem(MEMO_KEY, value);
    } else {
        localStorage.removeItem(MEMO_KEY);
    }
}

function getTodos() {
    const stored = localStorage.getItem(TODO_KEY);
    return stored ? JSON.parse(stored) : [];
}

function saveTodos(todos) {
    localStorage.setItem(TODO_KEY, JSON.stringify(todos));
}

function calculateDday(dateValue) {
    if (!dateValue) return '';
    const target = new Date(dateValue + 'T00:00:00');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const diff = Math.round((target - today) / (1000 * 60 * 60 * 24));

    if (diff === 0) {
        return 'D-Day';
    }
    if (diff > 0) {
        return `D-${diff}`;
    }
    return `D+${Math.abs(diff)}`;
}

function openCustomQuoteModal() {
    const modal = document.getElementById('customQuoteModal');
    const text = document.getElementById('customQuoteText');
    const source = document.getElementById('customQuoteSource');

    if (customQuote) {
        text.value = customQuote.text;
        source.value = customQuote.source || '';
    } else {
        text.value = '';
        source.value = '';
    }
    modal.classList.add('active');
}

function closeCustomQuoteModal() {
    const modal = document.getElementById('customQuoteModal');
    modal.classList.remove('active');
}

function renderDday() {
    const dateInput = document.getElementById('ddayDate');
    const label = document.getElementById('ddayLabel');
    const dateValue = getDdayDate();

    dateInput.value = dateValue;
    label.textContent = dateValue ? `${calculateDday(dateValue)}까지 남았습니다.` : '날짜를 선택하면 자동으로 D-Day가 계산됩니다.';
}

function renderMemo() {
    const memoInput = document.getElementById('plannerMemo');
    memoInput.value = getPlannerMemo();
}

function renderTodoList() {
    const todoList = document.getElementById('todoList');
    const todoCount = document.getElementById('todoCount');
    const todos = getTodos();

    todoList.innerHTML = '';

    todos.forEach((item) => {
        const row = document.createElement('div');
        row.className = `todo-item${item.completed ? ' completed' : ''}`;

        const textEl = document.createElement('p');
        textEl.className = 'todo-text';
        textEl.textContent = item.text;

        const actions = document.createElement('div');
        actions.className = 'todo-actions';

        const toggleBtn = document.createElement('button');
        toggleBtn.className = 'action-btn';
        toggleBtn.textContent = item.completed ? '취소' : '완료';
        toggleBtn.addEventListener('click', () => {
            item.completed = !item.completed;
            saveTodos(todos);
            renderTodoList();
        });

        const removeBtn = document.createElement('button');
        removeBtn.className = 'action-btn';
        removeBtn.textContent = '삭제';
        removeBtn.addEventListener('click', () => {
            const remaining = getTodos().filter((todo) => todo.id !== item.id);
            saveTodos(remaining);
            renderTodoList();
        });

        actions.appendChild(toggleBtn);
        actions.appendChild(removeBtn);
        row.appendChild(textEl);
        row.appendChild(actions);
        todoList.appendChild(row);
    });

    const completedCount = todos.filter((item) => item.completed).length;
    todoCount.textContent = `${completedCount}개 완료 / ${todos.length}개`;
}

function addTodoItem() {
    const input = document.getElementById('todoInput');
    const value = input.value.trim();
    if (!value) {
        showToast('추가할 할 일을 입력해주세요.');
        return;
    }

    const todos = getTodos();
    todos.unshift({ id: Date.now(), text: value, completed: false });
    saveTodos(todos);
    input.value = '';
    renderTodoList();
}

function saveCustomQuoteToCard() {
    const text = document.getElementById('customQuoteText').value.trim();
    const source = document.getElementById('customQuoteSource').value.trim();

    if (!text) {
        showToast('문장을 입력해주세요.');
        return;
    }

    customQuote = { text, source: source || '나만의 문장' };
    saveCustomQuote(customQuote);
    displayQuote(customQuote);
    closeCustomQuoteModal();
    showToast('나만의 문장이 오늘의 카드에 등록되었습니다.');
}

function clearCustomQuote() {
    customQuote = null;
    saveCustomQuote(null);
    displayQuote(0);
    closeCustomQuoteModal();
    showToast('나만의 문장이 초기화되었습니다.');
}

const SAVED_QUOTES_KEY = 'savedQuotes';

function getSavedQuotes() {
    const saved = localStorage.getItem(SAVED_QUOTES_KEY);
    return saved ? JSON.parse(saved) : [];
}

function saveQuotesToStorage(quotes) {
    localStorage.setItem(SAVED_QUOTES_KEY, JSON.stringify(quotes));
}

function isQuoteSaved(quote) {
    const savedQuotes = getSavedQuotes();
    return savedQuotes.some(item => item.text === quote.text && item.source === quote.source);
}

function updateSaveButton() {
    const saveBtn = document.getElementById('saveQuoteBtn');
    const saveIcon = document.getElementById('saveIcon');
    const saveLabel = document.getElementById('saveLabel');
    const currentQuote = currentQuoteIsCustom ? customQuote : quotes[currentQuoteIndex];
    const saved = currentQuoteIsCustom ? false : isQuoteSaved(currentQuote);

    saveBtn.disabled = currentQuoteIsCustom;
    saveBtn.classList.toggle('opacity-50', currentQuoteIsCustom);
    saveBtn.classList.toggle('cursor-not-allowed', currentQuoteIsCustom);
    saveBtn.classList.toggle('save-button-active', saved && !currentQuoteIsCustom);

    saveIcon.textContent = currentQuoteIsCustom ? '♥' : (saved ? '♥' : '♡');
    saveLabel.textContent = currentQuoteIsCustom ? '나만의 문장' : (saved ? '스크랩됨' : '스크랩');
}

function toggleSaveQuote() {
    if (currentQuoteIsCustom) {
        showToast('나만의 문장은 저장 기능에 포함되지 않습니다. 기본 문장을 선택해주세요.');
        return;
    }

    const currentQuote = quotes[currentQuoteIndex];
    const savedQuotes = getSavedQuotes();
    const alreadySaved = isQuoteSaved(currentQuote);

    if (alreadySaved) {
        const filtered = savedQuotes.filter(item => !(item.text === currentQuote.text && item.source === currentQuote.source));
        saveQuotesToStorage(filtered);
        showToast('저장한 문장에서 삭제되었습니다.');
    } else {
        savedQuotes.unshift(currentQuote);
        saveQuotesToStorage(savedQuotes);
        showToast('문장이 저장되었습니다.');
    }

    updateSaveButton();
    renderSavedQuotes();
}

function renderSavedQuotes() {
    const savedQuotes = getSavedQuotes();
    const savedList = document.getElementById('savedQuotesList');
    const emptyText = document.getElementById('emptySavedText');

    savedList.innerHTML = '';

    if (savedQuotes.length === 0) {
        emptyText.style.display = 'block';
        return;
    }

    emptyText.style.display = 'none';

    savedQuotes.forEach((quote, index) => {
        const card = document.createElement('div');
        card.className = 'saved-quote-card';

        const textEl = document.createElement('p');
        textEl.textContent = quote.text;

        const sourceEl = document.createElement('p');
        sourceEl.className = 'saved-quote-source';
        sourceEl.textContent = `— ${quote.source}`;

        const removeBtn = document.createElement('button');
        removeBtn.className = 'saved-remove-btn';
        removeBtn.textContent = '삭제';
        removeBtn.addEventListener('click', () => {
            const remaining = getSavedQuotes().filter((item, idx) => idx !== index);
            saveQuotesToStorage(remaining);
            renderSavedQuotes();
            updateSaveButton();
        });

        card.appendChild(textEl);
        card.appendChild(sourceEl);
        card.appendChild(removeBtn);
        savedList.appendChild(card);
    });
}

function clearSavedQuotes() {
    localStorage.removeItem(SAVED_QUOTES_KEY);
    renderSavedQuotes();
    updateSaveButton();
    showToast('저장된 문장을 모두 삭제했습니다.');
}

function resetDictationInput() {
    const dictationInput = document.getElementById('dictationInput');
    const dictationMessage = document.getElementById('dictationMessage');
    dictationInput.value = '';
    dictationInput.classList.remove('completed');
    dictationMessage.classList.remove('show');
    dictationMessage.style.display = 'none';
    dictationMessage.style.visibility = 'hidden';
}

function checkDictation() {
    const dictationInput = document.getElementById('dictationInput');
    const dictationMessage = document.getElementById('dictationMessage');
    const currentQuote = quotes[currentQuoteIndex];
    const inputText = dictationInput.value.trim();
    const quoteText = currentQuote.text.trim();

    if (inputText === quoteText && inputText.length > 0) {
        dictationInput.classList.add('completed');
        dictationMessage.classList.add('show');
        dictationMessage.style.display = 'block';
        dictationMessage.style.visibility = 'visible';
    } else {
        dictationInput.classList.remove('completed');
        dictationMessage.classList.remove('show');
        dictationMessage.style.display = 'none';
        dictationMessage.style.visibility = 'hidden';
    }
}

function updateDate() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const date = String(today.getDate()).padStart(2, '0');
    const days = ['일', '월', '화', '수', '목', '금', '토'];
    const dayName = days[today.getDay()];

    document.getElementById('dateDisplay').textContent = `${year}년 ${month}월 ${date}일 ${dayName}요일`;
}

function displayQuote(indexOrQuote) {
    let quote;

    if (typeof indexOrQuote === 'object' && indexOrQuote !== null) {
        customQuote = indexOrQuote;
        currentQuoteIsCustom = true;
        quote = customQuote;
    } else {
        const index = Number(indexOrQuote);
        currentQuoteIndex = index;
        currentQuoteIsCustom = false;
        quote = quotes[index];
    }

    const quoteTextEl = document.getElementById('quoteText');
    const quoteSourceEl = document.getElementById('quoteSource');
    const card = document.querySelector('.card-container');

    card.style.opacity = '0';
    card.style.transform = 'translateY(14px)';

    setTimeout(() => {
        quoteTextEl.textContent = quote.text;
        quoteSourceEl.textContent = quote.source ? `— ${quote.source}` : '';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
        updateSaveButton();
        resetDictationInput();
    }, 180);
}

function displayRandomQuote() {
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * quotes.length);
    } while (randomIndex === currentQuoteIndex && quotes.length > 1);
    displayQuote(randomIndex);
}

function copyQuote() {
    const text = document.getElementById('quoteText').textContent;
    const source = document.getElementById('quoteSource').textContent;
    const fullText = `${text}\n\n${source}`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(fullText)
            .then(() => showToast('클립보드에 복사되었습니다!'))
            .catch(() => fallbackCopyText(fullText));
    } else {
        fallbackCopyText(fullText);
    }
}

function fallbackCopyText(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    textarea.style.opacity = '0';
    textarea.setAttribute('readonly', '');
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);

    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showToast('클립보드에 복사되었습니다!');
        } else {
            throw new Error('복사 불가');
        }
    } catch (error) {
        showToast('복사 기능이 지원되지 않습니다. 텍스트를 길게 눌러 복사하세요.');
    }

    document.body.removeChild(textarea);
}

function downloadCardAsImage() {
    const card = document.querySelector('.card-container');
    if (!card) {
        showToast('카드를 찾을 수 없습니다.');
        return;
    }

    const scale = 2;
    const width = 800;
    const height = 800;

    const clonedCard = card.cloneNode(true);
    clonedCard.style.width = width + 'px';
    clonedCard.style.height = height + 'px';
    clonedCard.style.position = 'fixed';
    clonedCard.style.left = '-9999px';
    clonedCard.style.top = '0';
    clonedCard.style.zIndex = '-1';
    document.body.appendChild(clonedCard);

    html2canvas(clonedCard, {
        scale: scale,
        backgroundColor: null,
        logging: false,
        allowTaint: true,
        useCORS: true
    }).then((canvas) => {
        const ctx = canvas.getContext('2d');
        const squareCanvas = document.createElement('canvas');
        squareCanvas.width = canvas.width;
        squareCanvas.height = canvas.width;
        const squareCtx = squareCanvas.getContext('2d');

        const bgColor = window.getComputedStyle(document.body).backgroundColor;
        squareCtx.fillStyle = bgColor || '#0f1318';
        squareCtx.fillRect(0, 0, squareCanvas.width, squareCanvas.height);

        const offsetY = (squareCanvas.height - canvas.height) / 2;
        squareCtx.drawImage(canvas, 0, offsetY);

        squareCanvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            const today = new Date();
            const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
            link.href = url;
            link.download = `오늘의-한마디_${dateStr}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
            showToast('이미지가 다운로드되었습니다.');
        });

        document.body.removeChild(clonedCard);
    }).catch((error) => {
        console.error('이미지 생성 실패:', error);
        showToast('이미지 생성에 실패했습니다. 다시 시도해주세요.');
        document.body.removeChild(clonedCard);
    });
}

function showToast(message) {
    const toastContainer = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast px-6 py-3 rounded-full shadow-xl text-white text-sm';
    toast.style.backgroundColor = 'rgba(132, 95, 85, 0.95)';
    toast.textContent = message;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('fade-out');
        setTimeout(() => toast.remove(), 400);
    }, 2800);
}

function addPressListener(element, handler) {
    if (!element) return;

    let activated = false;
    const invokeHandler = (event) => {
        event.preventDefault();
        if (activated) return;
        activated = true;
        handler(event);
        setTimeout(() => {
            activated = false;
        }, 0);
    };

    if (window.PointerEvent) {
        element.addEventListener('pointerup', invokeHandler);
    } else {
        element.addEventListener('touchend', invokeHandler);
        element.addEventListener('click', invokeHandler);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    updateDate();
    customQuote = loadCustomQuote();
    renderDday();
    renderMemo();
    renderTodoList();
    renderSavedQuotes();

    if (customQuote) {
        displayQuote(customQuote);
    } else {
        displayQuote(0);
    }

    addPressListener(document.getElementById('newQuoteBtn'), displayRandomQuote);
    addPressListener(document.getElementById('copyBtn'), copyQuote);
    addPressListener(document.getElementById('downloadBtn'), downloadCardAsImage);
    addPressListener(document.getElementById('saveQuoteBtn'), toggleSaveQuote);
    addPressListener(document.getElementById('clearSavedBtn'), clearSavedQuotes);
    addPressListener(document.getElementById('openCustomQuoteBtn'), openCustomQuoteModal);
    addPressListener(document.getElementById('closeCustomQuoteBtn'), closeCustomQuoteModal);
    addPressListener(document.getElementById('clearCustomQuoteBtn'), clearCustomQuote);
    addPressListener(document.getElementById('saveCustomQuoteBtn'), saveCustomQuoteToCard);

    // 필사 입력 이벤트
    const dictationInput = document.getElementById('dictationInput');
    if (dictationInput) {
        dictationInput.addEventListener('input', checkDictation);
    }

    const ddayInput = document.getElementById('ddayDate');
    if (ddayInput) {
        ddayInput.addEventListener('change', (event) => {
            saveDdayDate(event.target.value);
            renderDday();
        });
    }

    const memoInput = document.getElementById('plannerMemo');
    if (memoInput) {
        memoInput.addEventListener('input', (event) => {
            savePlannerMemo(event.target.value);
        });
    }

    const todoInput = document.getElementById('todoInput');
    const addTodoBtn = document.getElementById('addTodoBtn');
    if (addTodoBtn) {
        addPressListener(addTodoBtn, addTodoItem);
    }
    if (todoInput) {
        todoInput.addEventListener('keydown', (event) => {
            if (event.key === 'Enter') {
                event.preventDefault();
                addTodoItem();
            }
        });
    }

    // 테마 버튼 이벤트 설정 함수
    function setupThemeButton(btnId, theme) {
        const btn = document.getElementById(btnId);
        if (btn) {
            addPressListener(btn, () => setTheme(theme));
        }
    }

    // 테마 버튼들 설정
    setupThemeButton('themeMilkteaBtn', THEME_MILKTEA);
    setupThemeButton('themeLavenderBtn', THEME_LAVENDER);
    setupThemeButton('themeMintBtn', THEME_MINT);
    setupThemeButton('themeDarkBtn', THEME_DARK);

    // 현재 테마에 맞게 버튼 표시
    const currentTheme = getTheme();
    applyTheme(currentTheme);
});
