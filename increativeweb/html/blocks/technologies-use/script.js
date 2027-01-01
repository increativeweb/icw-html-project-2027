
(function ($) {
    'use strict';
    const CONFIG = {
        repeatDelay: 5000,
        itemDelay: 150,
        flipDuration: 350,
        startDelays: [500, 1200],
        initialSlotMap: {
            1: 3,
            2: 1,
            5: 4
        }
    };
    function buildCycleMapping(total, cycle) {
        const mapping = Array(total);        
        if (cycle === 0) {
            const used = new Set();
            Object.entries(CONFIG.initialSlotMap).forEach(function ([slot, source]) {
                const slotIndex = Number(slot) - 1;
                const sourceIndex = source - 1;
                if (slotIndex < total && sourceIndex < total) {
                    mapping[slotIndex] = sourceIndex;
                    used.add(sourceIndex);
                }
            });
            let next = 0;
            for (let i = 0; i < total; i++) {
                if (mapping[i] !== undefined) continue;
                while (used.has(next)) next++;
                mapping[i] = next;
                used.add(next);
            }
            return mapping;
        }
        const shift = cycle % total;
        for (let i = 0; i < total; i++) {
            mapping[i] = (i + shift) % total;
        }
        return buildCycleMapping(total, 0).map((_, i, base) =>
            base[(i + shift) % total]
        );
    }
    function flipItem($item, html) {
        $item.stop(true, true).addClass('is-flipping');
        setTimeout(function () {$item.html(html);}, CONFIG.flipDuration / 2);
        setTimeout(function () {$item.removeClass('is-flipping');}, CONFIG.flipDuration);
    }

    function initLogoFlip() {
        const lists = $('.logo-list').map(function (index) {
            const $items = $(this).children('.logo-item');
            if (!$items.length) return null;
            return {
                $items: $items,
                snapshots: $items.map(function () {
                    return $(this).html();
                }).get(),
                startDelay: CONFIG.startDelays[index] ?? 1200
            };
        }).get().filter(Boolean);
        if (!lists.length) return;
        let cycle = 0;
        function runCycle() {
            const currentCycle = cycle++;
            lists.forEach(function (list) {
                const total = list.snapshots.length;
                const mapping = buildCycleMapping(total, currentCycle);
                list.$items.each(function (index) {
                    const $item = $(this);
                    setTimeout(function () {flipItem($item, list.snapshots[mapping[index]]);}, list.startDelay + index * CONFIG.itemDelay);
                });
            });
            const maxDuration = Math.max(...lists.map(function (list) {
                return list.startDelay + (list.snapshots.length - 1) * CONFIG.itemDelay + CONFIG.flipDuration;
            }));
            setTimeout(runCycle, maxDuration + CONFIG.repeatDelay);
        }
        runCycle();
    }
    $(document).ready(initLogoFlip);
})(jQuery);