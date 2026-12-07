// ==UserScript==
// @name         QLOCKS 自动打击
// @namespace    local.qlocks.auto-hit
// @version      1.0.0
// @description  从可见的游戏画面识别飞来的目标，并在画布上点击。
// @match        https://qlocks.fun/*
// @grant        none
// @run-at       document-idle
// ==/UserScript==

(() => {
    'use strict';

    const panelId = 'qlocks-auto-hit';
    if (location.hostname !== 'qlocks.fun' || document.getElementById(panelId)) return;

    const size = 160;
    const cream = 0xece6d8;
    const orange = 0xf2911c;
    const dark = 0x1a181d;
    const core = [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1]];
    const shell = [[0, -2], [0, 2], [-2, -1], [-2, 0], [-2, 1], [2, -1], [2, 0], [2, 1]];
    const corners = [[-3, -3], [3, -3], [-3, 3], [3, 3]];

    function findTarget(pixels) {
        const color = (x, y) => {
            const i = (y * size + x) * 4;
            return (pixels[i] << 16) | (pixels[i + 1] << 8) | pixels[i + 2];
        };
        const count = (points, x, y, expected) =>
            points.reduce((n, [dx, dy]) => n + Number(color(x + dx, y + dy) === expected), 0);

        let nearest = null;
        for (let y = 3; y < size - 3; y += 1) {
            for (let x = 3; x < size - 3; x += 1) {
                const center = color(x, y);
                if (center !== orange && center !== dark) continue;
                if (color(x - 2, y) !== cream || color(x + 2, y) !== cream) continue;
                if (count(core, x, y, center) < 5 || count(shell, x, y, cream) < 7) continue;
                if (center === dark && count(corners, x, y, orange) < 3) continue;

                const distance = (x - 80) ** 2 + (y - 82) ** 2;
                if (!nearest || distance < nearest.distance) nearest = {x, y, distance};
            }
        }
        return nearest;
    }

    function mount() {
        const hud = document.querySelector('#game .hud');
        const stage = document.querySelector('#game .game-stage');
        const canvas = stage?.querySelector('canvas.game-canvas');
        if (!hud || !canvas) return false;
        if (document.getElementById(panelId)) return true;

        const panel = document.createElement('div');
        const toggle = document.createElement('button');
        const status = document.createElement('span');
        panel.id = panelId;
        toggle.type = 'button';
        toggle.className = 'btn';
        toggle.textContent = '开启自动打击';
        status.textContent = '关闭';
        Object.assign(panel.style, {
            display: 'flex', gap: '0.65rem', alignItems: 'center', flexWrap: 'wrap',
            padding: '0.45rem 0', color: '#ffc170', font: '14px system-ui, sans-serif',
        });
        panel.append(toggle, status);
        hud.after(panel);

        const sample = document.createElement('canvas');
        sample.width = sample.height = size;
        const context = sample.getContext('2d', {willReadFrequently: true});
        if (!context) {
            toggle.disabled = true;
            status.textContent = '当前浏览器无法读取画面';
            return true;
        }
        context.imageSmoothingEnabled = false;

        let armed = false;
        let roundStarted = false;
        let frameId = 0;
        let lastScan = -Infinity;
        let lastClick = -Infinity;
        let clicks = 0;
        const setStatus = (text) => {
            if (status.textContent !== text) status.textContent = text;
        };

        function stop(reason) {
            armed = false;
            cancelAnimationFrame(frameId);
            toggle.textContent = '开启自动打击';
            setStatus(reason);
        }

        function frame(now) {
            if (!armed) return;
            if (!canvas.isConnected) return stop('游戏画面已关闭');
            const playing = document.body.classList.contains('playing');
            if (!playing && roundStarted) return stop(`本局结束 · 已点击 ${clicks} 次`);
            frameId = requestAnimationFrame(frame);
            if (!playing) return;
            roundStarted = true;
            if (document.hidden) {
                setStatus('页面在后台，暂停识别');
                return;
            }
            setStatus(`自动打击中 · 已点击 ${clicks} 次`);
            if (now - lastScan < 45 || now - lastClick < 125) return;
            if (canvas.width < size || canvas.width !== canvas.height || canvas.width % size !== 0) return;
            lastScan = now;

            let target;
            try {
                context.drawImage(canvas, 0, 0, size, size);
                target = findTarget(context.getImageData(0, 0, size, size).data);
            } catch {
                stop('浏览器无法读取此画布');
                return;
            }
            if (!target) return;

            const rect = canvas.getBoundingClientRect();
            const clientX = rect.left + (target.x + 0.5) * rect.width / size;
            const clientY = rect.top + (target.y + 0.5) * rect.height / size;
            if (document.elementFromPoint(clientX, clientY) !== canvas) return;
            canvas.dispatchEvent(new PointerEvent('pointerdown', {
                bubbles: true, cancelable: true, clientX, clientY,
                pointerId: 1, pointerType: 'mouse', isPrimary: true, button: 0, buttons: 1,
            }));
            lastClick = now;
            clicks += 1;
        }

        toggle.addEventListener('click', () => {
            if (armed) return stop(`已关闭 · 本次点击 ${clicks} 次`);
            armed = true;
            roundStarted = false;
            clicks = 0;
            lastScan = lastClick = -Infinity;
            toggle.textContent = '关闭自动打击';
            setStatus('已开启，等你手动开局');
            frameId = requestAnimationFrame(frame);
        });
        return true;
    }

    if (mount()) return;
    const startup = new MutationObserver(() => {
        if (mount()) startup.disconnect();
    });
    startup.observe(document.documentElement, {childList: true, subtree: true});
})();
