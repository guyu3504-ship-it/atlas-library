(() => {
  'use strict';
  function inventoryLink(group, label) {
    return '<a href="#assets/'+group+'">'+label+' ↗</a>';
  }

  window.renderFieldguide = function (host) {
    host.innerHTML = window.head('专项玩法', '从竞技场的下一次补敌，到成就奖励抵达家中仓库，逐个查看主线以外的决定和反馈。') +
      '<div class="grid"><article class="card"><span class="eyebrow">世界地点 · 生存</span><h2>Hell Arena</h2><p>地图的 Hell Arena 指向构建场景 Arena2。地点等级字段为 5，entryLevel 为 8。在当前包中查到的住所购买逻辑专门读取这个字段；竞技场的硬入场等级尚待实玩验证。</p><p>生成器启动 1 秒后首次检查，之后每 2 秒读全局在场敌人数。敌人数低于「12 + 已生存整分钟」时尝试补敌，战斗已经结束时停止生成。生存时间还参与选择敌人档次。</p><p><a href="#world/survival">查看地点配置 ↗</a>　<a href="#assets/scenes">定位 Arena2 ↗</a></p></article>'+
      '<article class="card"><span class="eyebrow">规则试算 · 单次检查</span><h2>下一次会尝试补敌吗？</h2><p>固定战斗仍在进行，改变两个输入，观察生成器是否调用 Spawn。</p><div class="controls"><label>已生存整分钟 <input type="number" min="0" max="999" step="1" value="3" data-minutes style="width:6em"></label><label>场上敌人数 <input type="number" min="0" max="999" step="1" value="15" data-enemies style="width:6em"></label></div><div class="strip" data-arena-result aria-live="polite"></div><p class="note">同一地点有多个生成器，它们查询同一份敌人列表。这个试算只覆盖一次检查。</p></article></div>'+
      '<section class="section"><h2>商人、雇用与召唤</h2><div class="grid"><article class="card"><h3>在地图上找到商店</h3><p>8 条友好地点配置里同时有 Tara Lingerie Shop、Romance Stream、Sky Garden 和节日空间。Tara 条目的 level 和 entryLevel 都是 12。点入地点可核对场景和地图字段。</p><p>普通 Merchant 的库存配置分别记录药剂、武器、弹药、护甲和随从卷轴的数量。出售物品时，普通物品和宝物的系数不同，交易技能还会改变回收价。</p><a href="#world/friendly">友好地点 ↗</a>　<a href="#play/sale">试算同价物品的卖价 ↗</a></article>'+
      '<article class="card"><h3>招到谁，何时带出去</h3><p>Slaver 保存候选名单和当前名单。其日历判断为当前天数大于上次刷新日加 2 时调用 Refresh。以第 4 天为上次刷新日，第 7 天才满足这项判断。</p><p>随从注册表有 15 条，包括 Draugr Archer、Skeleton Knight 和 Skeleton Spearman。队伍面板另有普通随从参战开关，队伍可用人选和本次是否出战是两个独立状态。</p>'+inventoryLink('minions','15 条随从记录')+'　<a href="#play/minion">试切参战开关 ↗</a></article>'+
      '<article class="card"><h3>普通随从、卷轴与具名同伴</h3><p>开发者在早期更新中介绍了召唤卷轴，后续 v0.800 又介绍随从商人的招募系统。具名同伴另有营救目标与结算发放，Mirena 的路线能从地牢一路跟到回宫。</p><a href="#evidence/P1">卷轴公告 ↗</a>　<a href="#evidence/P3">招募公告 ↗</a>　<a href="#expedition">Mirena 的营救远征 ↗</a></article></div></section>'+
      '<section class="section grid"><article class="card"><span class="eyebrow">奖励 · 从计数到入库</span><h2>达成成就以后</h2><p>27 条注册记录覆盖弓击杀、开箱、守城、家具持有等目标。Achievement.CanClaimReward 同时检查累计值达到目标，以及 rewardclaimed 仍为假。能领奖和已经领奖是两步。</p><p>在 AchievementIcon.ClaimRewards 的套装路径，系统逐件生成有效物品并送入家中仓库，之后写入已领取标记并刷新界面。查看这类奖励时，仓库和成就面板各提供一种反馈。</p>'+inventoryLink('achievements','查看全部成就键')+'　<a href="#canvas/hub">回宫整备 ↗</a></article>'+
      '<article class="card"><span class="eyebrow">战斗 · 施放动作与资源</span><h2>四项法术怎样进入战斗</h2><p>当前资源键可定位 Fireball、Frostbite、HealAura、PainfulScream。Skill 组件记录冷却、法力消耗、瞄准要求、动画索引、效果延迟和施放音效。动画、特效、声音与数值需在同一次操作上对齐。</p><p>以火球为例，可以分别检索法术资源、核对施放动作、观察效果出现的时刻。四个资源键能核实注册数量，各等级的实际伤害、精确手感和冷却需要按角色配置另测。</p>'+inventoryLink('magics','查看四项法术')+'　<a href="#direction">战斗画面及听觉证据 ↗</a></article></section>'+
      '<details class="section"><summary>版本与取证位置</summary><p>Steam Windows Build 10555464。竞技场读取 level21（Assets/Scenes/Arena/Arena2.unity）、SurvivalSpawner.Start、Generate、Spawn；商贩读取 Merchant 与 Slaver.CS；成就读取 Achievement.CanClaimReward 与 AchievementIcon.ClaimRewards；法术读取 Skill 字段和 magics/* 注册表。程序字段及比较关系置信度高。界面手感与可购买清单随角色、运行时和存档变化。</p><p><a href="../../notes/evidence.html">程序集散列与本版定位</a>　<a href="../../notes/evidence.html">资产与场景索引</a>　<a href="../../notes/evidence.html">世界地点配置</a></p></details>';
    const minutes = host.querySelector('[data-minutes]');
    const enemies = host.querySelector('[data-enemies]');
    const result = host.querySelector('[data-arena-result]');
    function update() {
      if (!minutes.value || !enemies.value || !minutes.validity.valid || !enemies.validity.valid) {
        result.textContent = '请输入 0 到 999 的整数。';
        return;
      }
      const limit = 12 + Number(minutes.value);
      const count = Number(enemies.value);
      result.textContent = '此时阈值为 ' + limit + '。场上有 ' + count + ' 名敌人，' +
        (count < limit ? '低于阈值，生成器尝试补敌。' : '已达到或超过阈值，跳过本次补敌。');
    }
    minutes.addEventListener('input', update);
    enemies.addEventListener('input', update);
    update();
  };
})();
