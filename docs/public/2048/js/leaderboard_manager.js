function LeaderboardManager(apiUrl) {
  this.apiUrl = apiUrl;
  this.playerName = localStorage.getItem('lb_playerName') || '';
  this.bestSubmitted = parseInt(localStorage.getItem('lb_bestSubmitted') || '0', 10);
  this.playerId = this.getPlayerId();
  this.isSubmitting = false;
}

LeaderboardManager.prototype.getPlayerId = function () {
  var id = localStorage.getItem('lb_playerId');
  if (!id) {
    id = 'p_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
    localStorage.setItem('lb_playerId', id);
  }
  return id;
};

LeaderboardManager.prototype.init = function () {
  var self = this;

  var nameInput = document.getElementById('player-name-input');
  if (nameInput) {
    if (this.playerName) {
      nameInput.value = this.playerName;
    }
    nameInput.addEventListener('change', function () {
      self.playerName = this.value.trim().slice(0, 12);
      localStorage.setItem('lb_playerName', self.playerName);
    });
  }

  var uploadBtn = document.getElementById('lb-upload-btn');
  if (uploadBtn) {
    uploadBtn.addEventListener('click', function () {
      self.onUploadClick();
    });
  }

  var refreshBtn = document.getElementById('lb-refresh-btn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', function () {
      refreshBtn.classList.add('is-spinning');
      self.fetch(function () {
        setTimeout(function () {
          refreshBtn.classList.remove('is-spinning');
        }, 350);
      });
    });
  }

  this.fetch();
};

LeaderboardManager.prototype.setStatus = function (state, text) {
  var dot = document.getElementById('lb-status-dot');
  var label = document.getElementById('lb-status-text');
  if (dot) {
    dot.className = 'lb-status-dot lb-status-dot--' + state;
  }
  if (label) {
    label.textContent = text;
  }
};

LeaderboardManager.prototype.showError = function (msg) {
  var list = document.querySelector('.leaderboard-list');
  if (list) {
    list.innerHTML =
      '<li class="lb-empty">' +
      '<div>⚠️ ' + escapeHtml(msg) + '</div>' +
      '<button type="button" class="lb-retry-btn" id="lb-retry-btn">重新连接</button>' +
      '</li>';
    var self = this;
    var retryBtn = document.getElementById('lb-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', function () {
        self.fetch();
      });
    }
  }
};

LeaderboardManager.prototype.showToast = function (msg, type) {
  var toast = document.getElementById('lb-toast');
  if (toast) toast.remove();

  toast = document.createElement('div');
  toast.id = 'lb-toast';
  toast.className = 'lb-toast' + (type ? ' lb-toast--' + type : '');
  toast.textContent = msg;
  document.body.appendChild(toast);

  setTimeout(function () {
    if (toast.parentNode) toast.remove();
  }, 2800);
};

LeaderboardManager.prototype.getUploadCandidate = function () {
  var currentScore = 0;
  var bestScore = 0;
  var maxTile = 0;

  if (window.game) {
    currentScore = typeof window.game.score === 'number' ? window.game.score : 0;
    if (window.game.storageManager && typeof window.game.storageManager.getBestScore === 'function') {
      bestScore = window.game.storageManager.getBestScore() || 0;
    }
    if (typeof window.game.getHighestTile === 'function') {
      maxTile = window.game.getHighestTile();
    }
  }

  return {
    score: Math.max(currentScore, bestScore),
    maxTile: maxTile
  };
};

LeaderboardManager.prototype.onUploadClick = function () {
  if (this.isSubmitting) return;

  var candidate = this.getUploadCandidate();
  if (candidate.score <= 0) {
    this.showToast('先玩两步拿到分数再冲榜吧！');
    return;
  }

  if (candidate.score <= this.bestSubmitted) {
    this.showToast('当前最高分 ' + candidate.score + ' 未超过你已上传的 ' + this.bestSubmitted + ' 分，继续冲！');
    return;
  }

  this.showConfirmDialog(candidate.score, candidate.maxTile);
};

LeaderboardManager.prototype.fetch = function (done) {
  var self = this;
  this.setStatus('loading', '正在连接云端封神榜...');

  fetch(this.apiUrl, { method: 'GET' })
    .then(function (r) {
      if (!r.ok) {
        return r.text().then(function (body) {
          throw new Error('HTTP ' + r.status + (body ? ': ' + body.slice(0, 80) : ''));
        });
      }
      return r.json();
    })
    .then(function (data) {
      self.setStatus('online', 'Netlify Blobs 云端同步 · 永不休眠');
      self.render(data);
      if (done) done();
    })
    .catch(function (err) {
      var msg = err && err.message ? err.message : '网络异常';
      console.error('排行榜加载失败:', msg);
      self.setStatus('offline', '云端暂未连通');
      self.showError('榜单加载失败（' + msg + '）');
      if (done) done();
    });
};

LeaderboardManager.prototype.render = function (data) {
  var list = document.querySelector('.leaderboard-list');
  if (!list) return;

  list.innerHTML = '';

  if (!Array.isArray(data) || data.length === 0) {
    list.innerHTML = '<li class="lb-empty">榜单虚位以待，快来抢占三班第一！</li>';
    return;
  }

  var self = this;
  var medals = { 1: '🥇', 2: '🥈', 3: '🥉' };

  data.forEach(function (item, index) {
    var li = document.createElement('li');
    var rank = index + 1;
    var isMine = item.player_id && item.player_id === self.playerId;
    var timeStr = item.created_at ? formatTime(item.created_at) : '';
    var tileBadge = '';
    if (item.max_tile && item.max_tile >= 2 && item.max_tile <= 2048) {
      tileBadge =
        '<img class="lb-tile-icon" src="img/' +
        item.max_tile +
        '.png" alt="' +
        item.max_tile +
        '" title="最高合成 ' +
        item.max_tile +
        '" />';
    }

    if (isMine) li.classList.add('lb-item--mine');

    li.innerHTML =
      '<span class="lb-rank lb-rank-' +
      (rank <= 3 ? rank : 'other') +
      '">' +
      (medals[rank] || rank) +
      '</span>' +
      tileBadge +
      '<span class="lb-info">' +
      '  <span class="lb-name">' +
      escapeHtml(item.player_name || '匿名好汉') +
      (isMine ? ' <em class="lb-me-tag">我</em>' : '') +
      '  </span>' +
      (timeStr ? '<span class="lb-time">' + timeStr + '</span>' : '') +
      '</span>' +
      '<span class="lb-score">' +
      Number(item.score || 0).toLocaleString() +
      '</span>';

    if (isMine) {
      var delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'lb-del';
      delBtn.title = '删除我的记录';
      delBtn.textContent = '✕';
      delBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (confirm('确定要删除你的这条排行记录吗？')) {
          self.deleteEntry(item.id);
        }
      });
      li.appendChild(delBtn);
    }

    list.appendChild(li);
  });
};

LeaderboardManager.prototype.deleteEntry = function (entryId) {
  var self = this;
  var url =
    this.apiUrl +
    '?id=' +
    encodeURIComponent(entryId) +
    '&player_id=' +
    encodeURIComponent(this.playerId);

  fetch(url, { method: 'DELETE' })
    .then(function (r) {
      if (!r.ok) throw new Error('删除失败 HTTP ' + r.status);
      self.bestSubmitted = 0;
      localStorage.setItem('lb_bestSubmitted', '0');
      self.showToast('已删除该条排行记录', 'info');
      self.fetch();
    })
    .catch(function (err) {
      console.error('删除失败:', err);
      self.showToast('删除失败，请稍后重试');
    });
};

LeaderboardManager.prototype.showConfirmDialog = function (score, maxTile) {
  var self = this;

  var existing = document.getElementById('lb-confirm-overlay');
  if (existing) existing.remove();

  var nameField = document.getElementById('player-name-input');
  var presetName = (nameField && nameField.value.trim()) || this.playerName || '';

  var overlay = document.createElement('div');
  overlay.id = 'lb-confirm-overlay';
  overlay.className = 'lb-confirm-overlay';

  overlay.innerHTML =
    '<div class="lb-confirm-box">' +
    '  <div class="lb-confirm-badge">🏆 封神榜提报</div>' +
    '  <p class="lb-confirm-title">' +
    score.toLocaleString() +
    ' 分</p>' +
    '  <p class="lb-confirm-desc">' +
    (maxTile ? '最高合成方块：' + maxTile + ' · ' : '') +
    '留下你的大名或江湖外号！</p>' +
    '  <input type="text" id="lb-confirm-name" placeholder="例如：城北徐公 / 蒋狗" maxlength="12" value="' +
    escapeHtml(presetName) +
    '">' +
    '  <div class="lb-confirm-btns">' +
    '    <button type="button" id="lb-confirm-cancel">再打打</button>' +
    '    <button type="button" id="lb-confirm-ok">确认上榜</button>' +
    '  </div>' +
    '</div>';

  document.body.appendChild(overlay);

  var nameInput = document.getElementById('lb-confirm-name');
  nameInput.focus();
  nameInput.select();

  function submitNow() {
    var name = nameInput.value.trim().slice(0, 12) || '匿名好汉';
    self.playerName = name;
    localStorage.setItem('lb_playerName', name);
    if (nameField) nameField.value = name;
    overlay.remove();
    self.doSubmit(score, maxTile, name);
  }

  document.getElementById('lb-confirm-cancel').addEventListener('click', function () {
    overlay.remove();
  });

  document.getElementById('lb-confirm-ok').addEventListener('click', submitNow);

  nameInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      submitNow();
    } else if (e.key === 'Escape') {
      overlay.remove();
    }
  });

  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) overlay.remove();
  });
};

LeaderboardManager.prototype.doSubmit = function (score, maxTile, name) {
  var self = this;
  this.isSubmitting = true;

  fetch(this.apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      player_name: name,
      score: score,
      max_tile: maxTile || 0,
      player_id: this.playerId
    })
  })
    .then(function (r) {
      if (!r.ok) {
        return r.json().catch(function () { return {}; }).then(function (d) {
          throw new Error(d.error || 'HTTP ' + r.status);
        });
      }
      return r.json();
    })
    .then(function () {
      self.bestSubmitted = score;
      localStorage.setItem('lb_bestSubmitted', String(score));
      self.showToast('🎉 成功登顶 BU 封神榜！', 'success');
      self.fetch();
    })
    .catch(function (err) {
      console.error('上传失败:', err);
      self.showToast('上传失败：' + (err.message || '网络异常'));
    })
    .finally(function () {
      self.isSubmitting = false;
    });
};

function escapeHtml(text) {
  var div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function formatTime(isoStr) {
  var d = new Date(isoStr);
  if (isNaN(d.getTime())) return '';
  var month = d.getMonth() + 1;
  var day = d.getDate();
  var h = d.getHours();
  var m = d.getMinutes();
  if (m < 10) m = '0' + m;
  return month + '/' + day + ' ' + h + ':' + m;
}
