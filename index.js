// language.js
// 1秒ごとに言語情報の入力欄を探してcookieのlanguageを設定するスクリプト

(function() {
    'use strict';
    
    // Cookieから言語情報を取得する関数
    function getCookieLanguage() {
        try {
            const cookies = document.cookie.split(';');
            for (let cookie of cookies) {
                const [name, value] = cookie.trim().split('=');
                if (name === 'language') {
                    return decodeURIComponent(value);
                }
            }
        } catch (error) {
            // Cookie取得エラー
        }
        return null;
    }
    
    // 言語情報の入力欄を探す関数
    function findLanguageInput() {
        try {
            // 言語情報のテキストを含む要素を探す
            const languageTextElements = document.querySelectorAll('span');
            for (let element of languageTextElements) {
                if (element.textContent && element.textContent.trim() === '言語情報') {
                    // 親要素から入力欄を探す
                    const questionWrap = element.closest('.questionnaire-question__wrap');
                    if (questionWrap) {
                        const input = questionWrap.querySelector('input[type="text"]');
                        if (input) {
                            return input;
                        }
                    }
                }
            }
        } catch (error) {
            // 入力欄検索エラー
        }
        return null;
    }
    
    // 入力欄に値を設定してイベントを発火させる関数
    function setLanguageValue(input, value) {
        try {
            if (input && value) {
                // 現在の値と異なる場合のみ設定
                if (input.value !== value) {
                    // 値を設定
                    input.value = value;
                    
                    // フォーカスを当てる
                    //input.focus();
                    
                    // 各種イベントを発火（より確実に）
                    const events = [
                        //'focus',
                        'input', 
                        'change',
                        'blur',
                       'keyup',
                        'keydown'
                    ];
                    
                    events.forEach(eventType => {
                        // 標準のEvent
                        const event = new Event(eventType, {
                            bubbles: true,
                            cancelable: true
                        });
                        input.dispatchEvent(event);
                        
                        // InputEvent（input用）
                        if (eventType === 'input') {
                            const inputEvent = new InputEvent('input', {
                                bubbles: true,
                                cancelable: true,
                                inputType: 'insertText',
                                data: value
                            });
                            input.dispatchEvent(inputEvent);
                        }
                        
                        // KeyboardEvent（keyup/keydown用）
                        if (eventType === 'keyup' || eventType === 'keydown') {
                            const keyEvent = new KeyboardEvent(eventType, {
                                bubbles: true,
                                cancelable: true,
                                key: 'Enter',
                                code: 'Enter',
                                keyCode: 13
                            });
                            input.dispatchEvent(keyEvent);
                        }
                    });
                    
                    // フォーカスを外す
                    input.blur();
                }
            }
        } catch (error) {
            // 値設定エラー
        }
    }
    
    // 言語情報の項目を非表示にする関数
    function hideLanguageField() {
        try {
            const languageTextElements = document.querySelectorAll('span');
            for (let element of languageTextElements) {
                if (element.textContent && element.textContent.trim() === '言語情報') {
                    const questionWrap = element.closest('.questionnaire-question__wrap');
                    if (questionWrap) {
                        questionWrap.style.display = 'none';
                    }
                }
            }
        } catch (error) {
            // 非表示設定エラー
        }
    }
    
    // メイン処理
    function checkAndSetLanguage() {
        try {
            const languageValue = getCookieLanguage();
            if (languageValue) {
                const languageInput = findLanguageInput();
                if (languageInput) {
                    setLanguageValue(languageInput, languageValue);
                    // 値設定後に項目を非表示にする
                    hideLanguageField();
                }
            }
        } catch (error) {
            // 言語設定処理エラー
        }
    }
    
    // 即座に1回実行
    checkAndSetLanguage();
    
    // 1秒ごとに継続実行（停止しない）
    const intervalId = setInterval(() => {
        checkAndSetLanguage();
    }, 1000);
    
    // ページアンロード時にクリーンアップ
    window.addEventListener('beforeunload', () => {
        clearInterval(intervalId);
    });
    
})();
