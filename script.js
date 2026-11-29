/* ============================================================
 * timezone-converter - i18n (vi/en/ja)
 * Từ điển mặc định được nhúng trực tiếp (không cần lang.json)
 * ============================================================ */

const LOCALES = { vi: 'vi-VN', en: 'en-US', ja: 'ja-JP' };

/* ---------- TỪ ĐIỂN MẶC ĐỊNH (thay cho lang.json) ---------- */
const DEFAULT_TRANSLATIONS = {
  vi: {
    page_title: "Chuyển đổi múi giờ theo thành phố",
    heading: "🌍 Chuyển đổi múi giờ theo thành phố",
    lang_label: "Ngôn ngữ",
    button_home: "Về trang chủ",
    label_input1: "📍 Vị trí ban đầu",
    hint_city_country: "(thành phố / quốc gia)",
    placeholder_input2: "Múi giờ sẽ hiển thị khi bạn chọn",
    label_input3: "🕒 Giờ (hh:mm)",
    label_input4: "📅 Ngày (dd/mm/yyyy)",
    label_input5: "🎯 Vị trí cần chuyển",
    button_convert: "🔄 Chuyển đổi",
    label_input7: "⏰ Thời gian tại vị trí cần chuyển",
    hint_click_copy: "(nhấn vào để sao chép)",
    placeholder_input7: "Kết quả sẽ hiển thị ở đây",
    select2_placeholder: "🔍 Tìm thành phố hoặc quốc gia...",
    select2_noResults: "Không tìm thấy thành phố phù hợp",
    select2_searching: "Đang tìm kiếm...",
    alert_select_both: "Vui lòng chọn cả hai vị trí (thành phố).",
    alert_input_time: "Vui lòng nhập giờ (hh:mm).",
    alert_input_date: "Vui lòng chọn ngày.",
    alert_zone_not_found: "Không tìm thấy thông tin múi giờ cho vị trí đã chọn.",
    alert_invalid_date: "Định dạng ngày không hợp lệ. Vui lòng sử dụng dd/mm/yyyy.",
    alert_invalid_datetime: "Dữ liệu ngày/giờ không hợp lệ. Vui lòng kiểm tra lại.",
    alert_convert_error: "Không thể chuyển đổi sang múi giờ đích.",
    alert_generic_error: "Đã xảy ra lỗi khi chuyển đổi. Vui lòng kiểm tra dữ liệu nhập.",
    alert_load_error: "Không thể tải dữ liệu múi giờ. Vui lòng kiểm tra file timezone.json.",
    alert_copied: "Đã sao chép: {value}",
    time_format: "hh:mm a dd/MM/yyyy"
  },
  en: {
    page_title: "City Time Zone Converter",
    heading: "🌍 City Time Zone Converter",
    lang_label: "Language",
    button_home: "Back to Home",
    label_input1: "📍 Initial location",
    hint_city_country: "(city / country)",
    placeholder_input2: "Time zone will appear when you select",
    label_input3: "🕒 Time (hh:mm)",
    label_input4: "📅 Date (mm/dd/yyyy)",
    label_input5: "🎯 Target location",
    button_convert: "🔄 Convert",
    label_input7: "⏰ Time at target location",
    hint_click_copy: "(click to copy)",
    placeholder_input7: "Result will appear here",
    select2_placeholder: "🔍 Search for a city or country...",
    select2_noResults: "No matching cities found",
    select2_searching: "Searching...",
    alert_select_both: "Please select both locations (cities).",
    alert_input_time: "Please enter the time (hh:mm).",
    alert_input_date: "Please select a date.",
    alert_zone_not_found: "Time zone information not found for the selected location.",
    alert_invalid_date: "Invalid date format. Please use mm/dd/yyyy.",
    alert_invalid_datetime: "Invalid date/time. Please check your input.",
    alert_convert_error: "Could not convert to the target time zone.",
    alert_generic_error: "An error occurred during conversion. Please check your input.",
    alert_load_error: "Failed to load time zone data. Please check timezone.json.",
    alert_copied: "Copied: {value}",
    time_format: "hh:mm a MM/dd/yyyy"
  },
  ja: {
    page_title: "都市別タイムゾーン変換",
    heading: "🌍 都市別タイムゾーン変換",
    lang_label: "言語",
    button_home: "ホームに戻る",
    label_input1: "📍 変換元の場所",
    hint_city_country: "(都市 / 国)",
    placeholder_input2: "選択するとタイムゾーンが表示されます",
    label_input3: "🕒 時刻 (hh:mm)",
    label_input4: "📅 日付 (yyyy/mm/dd)",
    label_input5: "🎯 変換先の場所",
    button_convert: "🔄 変換",
    label_input7: "⏰ 変換先の時刻",
    hint_click_copy: "(クリックでコピー)",
    placeholder_input7: "結果がここに表示されます",
    select2_placeholder: "🔍 都市または国を検索...",
    select2_noResults: "該当する都市が見つかりません",
    select2_searching: "検索中...",
    alert_select_both: "変換元と変換先の両方を選択してください。",
    alert_input_time: "時刻 (hh:mm) を入力してください。",
    alert_input_date: "日付を選択してください。",
    alert_zone_not_found: "選択した場所のタイムゾーン情報が見つかりません。",
    alert_invalid_date: "日付の形式が無効です。yyyy/mm/dd を使用してください。",
    alert_invalid_datetime: "日付/時刻が無効です。入力を確認してください。",
    alert_convert_error: "変換先のタイムゾーンに変換できませんでした。",
    alert_generic_error: "変換中にエラーが発生しました。入力を確認してください。",
    alert_load_error: "タイムゾーンデータを読み込めませんでした。timezone.json を確認してください。",
    alert_copied: "コピーしました: {value}",
    time_format: "yyyy/MM/dd HH:mm"
  }
};

/* ---------- STATE ---------- */
let timeZones = [];
let translations = {};
let currentLang = localStorage.getItem('lang') || 'vi';

/* ====================== i18n ====================== */

function t(key, params = {}) {
    if (!translations[currentLang]) return key;
    let str = translations[currentLang][key];
    if (str == null) return key;
    return str.replace(/\{(\w+)\}/g, (_, k) => (params[k] != null ? params[k] : `{${k}}`));
}

function loadLang() {
    translations = JSON.parse(JSON.stringify(DEFAULT_TRANSLATIONS));
    if (!translations[currentLang]) currentLang = 'vi';
}

function applyLanguage(lang) {
    if (!translations[lang]) lang = 'vi';
    currentLang = lang;
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;

    document.title = t('page_title');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    const sel = document.getElementById('langSelect');
    if (sel) sel.value = lang;

    // Select2 thông điệp riêng → phải re-init để cập nhật placeholder/noResults/searching
    if (timeZones.length > 0) {
        initSelect2();
    }

    // Nếu kết quả đang hiển thị, chạy lại conversion (silent) để đổi format ngày
    const resultEl = document.getElementById('input7');
    if (resultEl && resultEl.value) {
        convertTime(true);
    }
}

/* ====================== LOAD TIMEZONE JSON ====================== */

async function loadTimeZones() {
    try {
        const response = await fetch('timezone.json');
        if (!response.ok) throw new Error('Cannot load timezone.json');
        const data = await response.json();
        if (data && Array.isArray(data.timezones)) {
            timeZones = data.timezones;
        } else if (Array.isArray(data)) {
            timeZones = data;
        } else {
            throw new Error('Invalid JSON structure');
        }
    } catch (error) {
        console.error('Load timezone error:', error);
        alert(t('alert_load_error'));
    }
}

/* ====================== POPULATE DROPDOWNS ====================== */

function populateTimeZoneOptions() {
    const input1 = document.getElementById('input1');
    const input5 = document.getElementById('input5');
    input1.innerHTML = '';
    input5.innerHTML = '';

    const sorted = [...timeZones].sort((a, b) => {
        const cityA = (a.city || '').toLowerCase();
        const cityB = (b.city || '').toLowerCase();
        return cityA.localeCompare(cityB);
    });

    sorted.forEach(zone => {
        const iana    = zone.iana    || '';
        const city    = zone.city    || '';
        const country = zone.country || '';
        const offset  = zone.offset  || '';

        let displayText = city && country ? `${city}, ${country}` : (city || country || iana);
        if (offset) {
            const off = offset.startsWith('+') || offset.startsWith('-') ? offset : `+${offset}`;
            displayText += ` (GMT${off})`;
        }

        [input1, input5].forEach(sel => {
            const opt = document.createElement('option');
            opt.value = iana;
            opt.textContent = displayText;
            opt.dataset.offset  = offset;
            opt.dataset.city    = city;
            opt.dataset.country = country;
            sel.appendChild(opt);
        });
    });
}

/* ====================== SELECT2 ====================== */

function initSelect2() {
    if ($('#input1').data('select2')) $('#input1').select2('destroy');
    if ($('#input5').data('select2')) $('#input5').select2('destroy');

    const commonConfig = {
        placeholder: t('select2_placeholder'),
        allowClear: false,
        width: '100%',
        language: {
            noResults: () => t('select2_noResults'),
            searching: () => t('select2_searching')
        },
        templateResult: function (state) {
            if (!state.id) return state.text;
            const el = $(state.element);
            const offset = el.data('offset') || '';
            let display = state.text;
            if (offset && !display.includes('GMT')) {
                const off = offset.startsWith('+') || offset.startsWith('-') ? offset : `+${offset}`;
                display += ` <span class="offset-badge">GMT${off}</span>`;
            }
            return $(`<span>${display}</span>`);
        },
        templateSelection: function (state) {
            if (!state.id) return state.text;
            const el = $(state.element);
            const offset = el.data('offset') || '';
            let display = state.text;
            if (offset && !display.includes('GMT')) {
                const off = offset.startsWith('+') || offset.startsWith('-') ? offset : `+${offset}`;
                display += ` <span class="offset-badge">GMT${off}</span>`;
            }
            return $(`<span>${display}</span>`);
        }
    };

    $('#input1').select2(commonConfig);
    $('#input5').select2(commonConfig);

    // Dùng namespace để tránh cộng dồn handler mỗi lần re-init
    $('#input1').off('change.s2desc').on('change.s2desc', function () { updateDescriptionFromSelect2('input1', 'input2'); });
    $('#input5').off('change.s2desc').on('change.s2desc', function () { updateDescriptionFromSelect2('input5', 'input6'); });

    if ($('#input1').val()) $('#input1').trigger('change');
    if ($('#input5').val()) $('#input5').trigger('change');
}

function updateDescriptionFromSelect2(selectId, descriptionId) {
    const selectEl = document.getElementById(selectId);
    const descEl   = document.getElementById(descriptionId);
    const val = selectEl.value;
    if (!val) { descEl.value = ''; return; }

    const zone = timeZones.find(z => z.iana === val);
    if (!zone) { descEl.value = ''; return; }

    const offset  = zone.offset  || '';
    const city    = zone.city    || '';
    const country = zone.country || '';

    let display = '';
    if (offset) {
        const off = offset.startsWith('+') || offset.startsWith('-') ? offset : `+${offset}`;
        display = `GMT${off}`;
    }
    if (city || country) {
        const location = [city, country].filter(Boolean).join(', ');
        display = display ? `${display} · ${location}` : location;
    }
    descEl.value = display || val;
}

/* ====================== CONVERSION ====================== */

function convertTime(silent = false) {
    const initialZone = document.getElementById('input1').value;
    const targetZone  = document.getElementById('input5').value;
    const initialTime = document.getElementById('input3').value;
    const initialDate = document.getElementById('input4').value;
    const resultInput = document.getElementById('input7');

    if (!initialZone || !targetZone) {
        if (!silent) alert(t('alert_select_both'));
        return;
    }
    if (!initialTime) {
        if (!silent) alert(t('alert_input_time'));
        return;
    }
    if (!initialDate) {
        if (!silent) alert(t('alert_input_date'));
        return;
    }

    const fromZone = timeZones.find(z => z.iana === initialZone);
    const toZone   = timeZones.find(z => z.iana === targetZone);
    if (!fromZone || !toZone) {
        if (!silent) alert(t('alert_zone_not_found'));
        return;
    }

    try {
        const dateParts = initialDate.split('-'); // yyyy-mm-dd (browser date input)
        if (dateParts.length !== 3) {
            if (!silent) alert(t('alert_invalid_date'));
            return;
        }
        const isoDate = `${dateParts[0]}-${dateParts[1]}-${dateParts[2]}`;
        const dateTimeStr = `${isoDate}T${initialTime}:00`;

        const initialLuxon = luxon.DateTime.fromISO(dateTimeStr, { zone: initialZone });
        if (!initialLuxon.isValid) {
            if (!silent) alert(t('alert_invalid_datetime'));
            return;
        }

        const targetLuxon = initialLuxon.setZone(targetZone);
        if (!targetLuxon.isValid) {
            if (!silent) alert(t('alert_convert_error'));
            return;
        }

        const formatted = targetLuxon
            .setLocale(LOCALES[currentLang] || 'vi-VN')
            .toFormat(t('time_format'));

        resultInput.value = formatted;
    } catch (e) {
        console.error('Conversion error:', e);
        if (!silent) alert(t('alert_generic_error'));
    }
}

/* ====================== SETUP COPY ON RESULT ====================== */

function setupResultCopy() {
    const input7 = document.getElementById('input7');
    if (!input7) return;
    input7.addEventListener('click', function () {
        if (!this.value) return;
        this.select();
        const flash = () => {
            this.classList.add('copied');
            setTimeout(() => this.classList.remove('copied'), 500);
        };
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(this.value).then(flash).catch(() => {
                document.execCommand('copy');
                flash();
            });
        } else {
            try {
                document.execCommand('copy');
                flash();
            } catch (e) {
                alert(t('alert_copied', { value: this.value }));
            }
        }
    });
}

/* ====================== INIT ====================== */

async function init() {
    loadLang(); // đồng bộ

    // Gắn listener
    document.getElementById('langSelect')
        .addEventListener('change', e => applyLanguage(e.target.value));
    document.getElementById('convertButton')
        .addEventListener('click', () => convertTime());

    setupResultCopy();

    // Đặt ngày mặc định hôm nay
    const dateInput = document.getElementById('input4');
    if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];

    // Áp dụng ngôn ngữ (UI + title), lúc này timeZones chưa có nên chưa reinit Select2
    applyLanguage(currentLang);

    // Load timezone data → populate → init Select2 (dùng ngôn ngữ hiện tại)
    await loadTimeZones();
    if (timeZones.length > 0) {
        populateTimeZoneOptions();
        initSelect2();
    }
}

init();