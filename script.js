/**
 * ============================================================================
 * LEITOR E EDITOR INLINE DE CIFRAS EM GRADE (ESTILO iREAL PRO / OPENREALB)
 * COM WEB AUDIO API, SÍMBOLOS MUSICAIS FUNCIONAIS, BARRAS E SEÇÕES
 * ============================================================================
 */

// ----------------------------------------------------------------------------
// 1. SUPABASE CLIENT & PERSISTÊNCIA NA NUVEM
// ----------------------------------------------------------------------------
const SUPABASE_URL = 'https://xadanwmusrxqykwxfpuy.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_O_R2oP-R9QMV0NJn2BYfuA_NxEkWFZA';
const ADMIN_EMAIL = 'logjr13@gmail.com';
const TRANSPOSE_STORAGE_PREFIX = 'openrealb_transpose_';

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

function makeMeasure(chords, opts = {}) {
  return {
    chords,
    section: opts.section || '',
    barLeft: opts.barLeft || 'single',
    barRight: opts.barRight || 'single',
    ending: opts.ending || '',
    hasSegno: Boolean(opts.hasSegno),
    hasCoda: Boolean(opts.hasCoda),
    textAbove: opts.textAbove || '',
    breakBefore: Boolean(opts.breakBefore)
  };
}

const teuReinoSong = {
  id: 'song-teu-reino',
  title: 'Teu Reino',
  key: 'E',
  bpm: 74,
  source: 'criacao',
  updatedAt: Date.now() - 7200000,
  measures: [
    // Intro
    makeMeasure('A', { section: '[Intro]', barLeft: 'repeat-start' }),
    makeMeasure('A/C#'),
    makeMeasure('B7'),
    makeMeasure('%', { barRight: 'repeat-end' }),

    // Seção A (1ª vez)
    makeMeasure('E', { section: '[A]', barLeft: 'repeat-start' }),
    makeMeasure('%'),
    makeMeasure('%'),
    makeMeasure('%'),

    makeMeasure('A'),
    makeMeasure('F#m'),
    makeMeasure('E E4'),
    makeMeasure('E', { barRight: 'repeat-end' }),

    // Refrão
    makeMeasure('A', { section: '[Refrão]', barLeft: 'repeat-start' }),
    makeMeasure('F#m'),
    makeMeasure('E'),
    makeMeasure('%', { barRight: 'double' }),

    makeMeasure('A'),
    makeMeasure('F#m'),
    makeMeasure('E'),
    makeMeasure('%', { barRight: 'repeat-end' }),

    // Seção A (2ª vez)
    makeMeasure('E', { section: '[A]', barLeft: 'repeat-start' }),
    makeMeasure('%'),
    makeMeasure('%'),
    makeMeasure('%'),

    makeMeasure('A'),
    makeMeasure('F#m'),
    makeMeasure('E'),
    makeMeasure('%', { barRight: 'repeat-end' }),

    // Interlúdio / Ponte
    makeMeasure('A', { barLeft: 'repeat-start' }),
    makeMeasure('F#m'),
    makeMeasure('E'),
    makeMeasure('%', { barRight: 'repeat-end' }),

    // Refrão
    makeMeasure('A', { section: '[Refrão]', barLeft: 'repeat-start' }),
    makeMeasure('F#m'),
    makeMeasure('E'),
    makeMeasure('%'),

    makeMeasure('A'),
    makeMeasure('F#m'),
    makeMeasure('E'),
    makeMeasure('%', { barRight: 'repeat-end' }),

    // Solo
    makeMeasure('C#m', { section: '[Solo]', barLeft: 'repeat-start' }),
    makeMeasure('F#m'),
    makeMeasure('E'),
    makeMeasure('%', { barRight: 'repeat-end' }),

    // Refrão Final
    makeMeasure('A', { section: '[Refrão]', barLeft: 'repeat-start' }),
    makeMeasure('F#m'),
    makeMeasure('E'),
    makeMeasure('%'),

    makeMeasure('A'),
    makeMeasure('F#m'),
    makeMeasure('E'),
    makeMeasure('%', { barRight: 'repeat-end' })
  ]
};

const defaultSongs = [
  teuReinoSong,
  {
    id: 'song-autumn-leaves',
    title: 'Autumn Leaves (com Segno, Coda e D.S.)',
    key: 'Gm',
    bpm: 130,
    source: 'exemplo',
    updatedAt: Date.now() - 86400000,
    measures: [
      { chords: 'Cm7', section: '[A]', barLeft: 'repeat-start', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: 'F7', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: true, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: 'Bbmaj7', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: 'Ebmaj7', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },

      { chords: 'Am7b5', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: 'D7b9', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: true, textAbove: 'To Coda', breakBefore: false },
      { chords: 'Gm', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: '%', section: '', barLeft: 'single', barRight: 'repeat-end', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },

      { chords: 'D7', section: '[B]', barLeft: 'double', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: '%', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: 'Gm', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: 'G7', section: '', barLeft: 'single', barRight: 'double', ending: '', hasSegno: false, hasCoda: false, textAbove: 'D.S. al Coda', breakBefore: false },

      { chords: 'Am7b5', section: '[Coda]', barLeft: 'double', barRight: 'single', ending: '', hasSegno: false, hasCoda: true, textAbove: '', breakBefore: true },
      { chords: 'D7b9', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: 'Gm6', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: '%', section: '', barLeft: 'single', barRight: 'end-final', ending: '', hasSegno: false, hasCoda: false, textAbove: 'Fine', breakBefore: false }
    ]
  },
  {
    id: 'song-blues-e',
    title: 'Blues em Mi Maior (Casas 1. e 2.)',
    key: 'E',
    bpm: 116,
    source: 'exemplo',
    updatedAt: Date.now() - 172800000,
    measures: [
      { chords: 'E7', section: '[A]', barLeft: 'repeat-start', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: 'A7', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: 'E7', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: '%', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },

      { chords: 'A7', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: '%', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: 'E7', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: '%', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },

      { chords: 'B7', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: 'A7', section: '', barLeft: 'single', barRight: 'single', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: 'E7', section: '', barLeft: 'single', barRight: 'single', ending: '1.', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: 'B7', section: '', barLeft: 'single', barRight: 'repeat-end', ending: '', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },

      { chords: 'E7', section: '', barLeft: 'double', barRight: 'single', ending: '2.', hasSegno: false, hasCoda: false, textAbove: '', breakBefore: false },
      { chords: 'E7', section: '', barLeft: 'single', barRight: 'end-final', ending: '', hasSegno: false, hasCoda: false, textAbove: 'Fine', breakBefore: false }
    ]
  }
];

let currentUser = null;
let songsLibrary = [];
let setlistsLibrary = [];
let currentSong = defaultSongs[0];
let songSyncTimer = null;

function cloneDefaultSongs() {
  return JSON.parse(JSON.stringify(defaultSongs));
}

function getLocalTransposeKey(songId) {
  const uid = currentUser ? currentUser.id : 'guest';
  return `${TRANSPOSE_STORAGE_PREFIX}${uid}_${songId}`;
}

function loadLocalTransposeOffset(songId) {
  try {
    const val = parseInt(localStorage.getItem(getLocalTransposeKey(songId)), 10);
    return Number.isNaN(val) ? 0 : val;
  } catch (_) {
    return 0;
  }
}

function saveLocalTransposeOffset(songId, offset) {
  try {
    localStorage.setItem(getLocalTransposeKey(songId), String(offset || 0));
  } catch (_) {
    // ignore storage quota errors
  }
}

function mapSongFromDb(row) {
  return {
    id: row.id,
    slug: row.slug || null,
    ownerId: row.owner_id || null,
    ownerEmail: row.owner_email || '',
    title: row.title || 'Sem Título',
    key: row.song_key || 'C',
    bpm: row.bpm || 120,
    source: row.source || 'criacao',
    visibility: row.visibility || 'private',
    measures: Array.isArray(row.measures) ? row.measures.map(normalizeMeasure) : [],
    youtubeLinks: Array.isArray(row.youtube_links) ? row.youtube_links : [],
    updatedAt: row.updated_at ? new Date(row.updated_at).getTime() : Date.now(),
    transposeOffset: loadLocalTransposeOffset(row.id)
  };
}

function mapSetlistFromDb(row) {
  return {
    id: row.id,
    slug: row.slug || null,
    ownerId: row.owner_id || null,
    ownerEmail: row.owner_email || '',
    name: row.name || 'Sem Nome',
    visibility: row.visibility || 'private',
    songIds: Array.isArray(row.song_ids) ? row.song_ids : [],
    invitedEmails: Array.isArray(row.invited_emails) ? row.invited_emails : []
  };
}

async function fetchCloudLibrary() {
  const [songsRes, setlistsRes] = await Promise.all([
    supabaseClient.from('songs').select('*').order('updated_at', { ascending: false }),
    supabaseClient.from('setlists').select('*').order('created_at', { ascending: false })
  ]);

  if (songsRes.error) {
    console.error('Erro ao buscar cifras:', songsRes.error);
  } else if (Array.isArray(songsRes.data)) {
    songsLibrary = songsRes.data.map(mapSongFromDb);
  }

  if (setlistsRes.error) {
    console.error('Erro ao buscar setlists:', setlistsRes.error);
  } else if (Array.isArray(setlistsRes.data)) {
    setlistsLibrary = setlistsRes.data.map(mapSetlistFromDb);
  }

  if (songsLibrary.length > 0) {
    const keep = songsLibrary.find((s) => s.id === currentSong?.id);
    currentSong = keep || songsLibrary[0];
  } else {
    currentSong = cloneDefaultSongs()[0];
  }
}

async function syncSongToCloud(song) {
  if (!song || !canEditSong(song) || !song.id) return;
  song.updatedAt = Date.now();
  const payload = {
    title: song.title || 'Sem Título',
    song_key: song.key || 'C',
    bpm: Math.min(240, Math.max(40, parseInt(song.bpm, 10) || 120)),
    visibility: song.visibility === 'public' ? 'public' : 'private',
    measures: song.measures.map(normalizeMeasure),
    youtube_links: Array.isArray(song.youtubeLinks) ? song.youtubeLinks : []
  };

  const { error } = await supabaseClient.from('songs').update(payload).eq('id', song.id);
  if (error) {
    console.error('Erro ao salvar cifra no Supabase:', error);
  }
}

function scheduleSongSync(song) {
  if (!song || !canEditSong(song)) return;
  song.updatedAt = Date.now();
  if (songSyncTimer) clearTimeout(songSyncTimer);
  songSyncTimer = setTimeout(() => {
    songSyncTimer = null;
    syncSongToCloud(song);
  }, 450);
}

async function flushPendingSongSync() {
  if (songSyncTimer) {
    clearTimeout(songSyncTimer);
    songSyncTimer = null;
    await syncSongToCloud(currentSong);
  }
}

async function createSongInCloud(songData) {
  if (isGuestUser()) return null;
  const payload = {
    owner_id: currentUser.id,
    owner_email: (currentUser.email || '').toLowerCase(),
    title: songData.title || 'Nova Cifra',
    song_key: songData.key || 'C',
    bpm: songData.bpm || 120,
    source: 'criacao',
    visibility: songData.visibility === 'public' ? 'public' : 'private',
    measures: songData.measures.map(normalizeMeasure),
    youtube_links: []
  };
  const { data, error } = await supabaseClient.from('songs').insert(payload).select().single();
  if (error) {
    console.error('Erro ao criar cifra:', error);
    alert('Não foi possível criar a cifra na nuvem: ' + error.message);
    return null;
  }
  return mapSongFromDb(data);
}

async function deleteSongInCloud(songId) {
  const { error } = await supabaseClient.from('songs').delete().eq('id', songId);
  if (error) {
    console.error('Erro ao excluir cifra:', error);
    alert('Não foi possível excluir a cifra: ' + error.message);
    return false;
  }
  return true;
}

async function createSetlistInCloud({ name, visibility = 'private', songIds = [] }) {
  if (isGuestUser()) return null;
  const payload = {
    owner_id: currentUser.id,
    owner_email: (currentUser.email || '').toLowerCase(),
    name,
    visibility: visibility === 'public' ? 'public' : 'private',
    song_ids: songIds,
    invited_emails: []
  };
  const { data, error } = await supabaseClient.from('setlists').insert(payload).select().single();
  if (error) {
    console.error('Erro ao criar setlist:', error);
    alert('Não foi possível criar o setlist: ' + error.message);
    return null;
  }
  return mapSetlistFromDb(data);
}

async function updateSetlistInCloud(sl) {
  if (!sl || !canEditSetlist(sl)) return false;
  const { error } = await supabaseClient
    .from('setlists')
    .update({
      name: sl.name,
      visibility: sl.visibility === 'public' ? 'public' : 'private',
      song_ids: sl.songIds,
      invited_emails: sl.invitedEmails
    })
    .eq('id', sl.id);
  if (error) {
    console.error('Erro ao atualizar setlist:', error);
    alert('Não foi possível atualizar o setlist: ' + error.message);
    return false;
  }
  return true;
}

async function deleteSetlistInCloud(setlistId) {
  const { error } = await supabaseClient.from('setlists').delete().eq('id', setlistId);
  if (error) {
    console.error('Erro ao excluir setlist:', error);
    alert('Não foi possível excluir o setlist: ' + error.message);
    return false;
  }
  return true;
}

// ----------------------------------------------------------------------------
// 2. MOTOR DE ÁUDIO WEB AUDIO API & COMPILADOR DE FORMA MUSICAL
// ----------------------------------------------------------------------------
let audioCtx = null;
let bpm = currentSong.bpm || 120;
const beatsPerMeasure = 4;
const lookaheadMs = 25.0;
const scheduleAheadTime = 0.1;

let isPlaying = false;
let isPaused = false;
let metronomeEnabled = true;
let loopEnabled = false;

let selectedStartMeasure = 0;
let playbackOrder = [];
let currentOrderStep = 0;
let currentBeatInMeasure = 0;
let countInBeatsRemaining = 0;
let nextNoteTime = 0.0;

let lookaheadTimerID = null;
let rafID = null;
const visualQueue = [];

// Estado do Modo Edição Inline (estilo iReal Pro)
let isEditMode = false;
let editSelectedMeasureIndex = 0;

/**
 * Compila a ordem real de reprodução dos compassos respeitando:
 * - Repetições (|: ... :|)
 * - Casas de 1ª, 2ª e 3ª vez (1., 2., 3.)
 * - Segno (𝄋) e D.S. al Coda / D.S. al Fine
 * - D.C. al Fine / D.C. al Coda
 * - To Coda / Coda (𝄌) e Fine
 */
function buildPlaybackOrder(measures, startIndex = 0) {
  const list = measures.map(normalizeMeasure);
  const n = list.length;
  if (n === 0) return [];

  // Localiza o índice do Segno (𝄋)
  const segnoIdx = list.findIndex((m) => m.hasSegno || m.chords.includes('𝄋'));
  const segnoTarget = segnoIdx !== -1 ? segnoIdx : 0;

  // Localiza o destino da Coda ([Coda] ou último compasso com 𝄌)
  let codaTarget = list.findIndex((m) => m.section === '[Coda]' || m.section === 'Coda');
  if (codaTarget === -1) {
    for (let k = n - 1; k >= 0; k--) {
      if (list[k].hasCoda || list[k].chords.includes('𝄌')) {
        codaTarget = k;
        break;
      }
    }
  }

  // Encontra o início de repetição (|:) válido para o ponto de partida
  let repeatStart = 0;
  for (let k = Math.min(startIndex, n - 1); k >= 0; k--) {
    if (list[k].barLeft === 'repeat-start') {
      repeatStart = k;
      break;
    }
  }

  const order = [];
  const repeatCounts = {};
  const dcDsTriggered = {};
  let currentPass = 1;
  let activeJumpMode = ''; // '' | 'al Fine' | 'al Coda'
  let i = Math.max(0, Math.min(startIndex, n - 1));
  const MAX_STEPS = 400;

  while (i >= 0 && i < n && order.length < MAX_STEPS) {
    const m = list[i];

    if (m.barLeft === 'repeat-start') {
      repeatStart = i;
    }

    // Verifica se o compasso pertence a uma casa (1., 2., 3.) que não é da passagem atual
    if (m.ending) {
      const endingNum = parseInt(m.ending, 10);
      if (!Number.isNaN(endingNum) && endingNum !== currentPass) {
        let j = i + 1;
        let jumped = false;
        while (j < n) {
          if (list[j].ending && parseInt(list[j].ending, 10) === currentPass) {
            i = j;
            jumped = true;
            break;
          }
          if (list[j].barRight === 'repeat-end') {
            i = j + 1;
            jumped = true;
            break;
          }
          j++;
        }
        if (jumped) continue;
        break;
      }
    }

    order.push(i);

    // 1. Fine (encerra quando já houve salto D.C. ou D.S.)
    if (activeJumpMode === 'al Fine' && m.textAbove === 'Fine') {
      break;
    }

    // 2. Salto para a Coda quando em modo 'al Coda'
    if (activeJumpMode === 'al Coda') {
      const isToCodaPoint = m.textAbove === 'To Coda' || (m.hasCoda && i !== codaTarget);
      if (isToCodaPoint && codaTarget !== -1) {
        i = codaTarget;
        activeJumpMode = '';
        continue;
      }
    }

    // 3. D.C. / D.S.
    if (!dcDsTriggered[i] && m.textAbove && (m.textAbove.startsWith('D.C.') || m.textAbove.startsWith('D.S.'))) {
      dcDsTriggered[i] = true;
      if (m.textAbove.includes('al Coda')) activeJumpMode = 'al Coda';
      else if (m.textAbove.includes('al Fine')) activeJumpMode = 'al Fine';
      else activeJumpMode = '';

      currentPass = 1;
      i = m.textAbove.startsWith('D.S.') ? segnoTarget : 0;
      continue;
    }

    // 4. Barra de repetição (:|)
    if (m.barRight === 'repeat-end') {
      // Verifica se existe uma 3ª casa associada após este bloco
      const hasThirdEnding = list.slice(repeatStart, Math.min(n, i + 5)).some((x) => x.ending === '3.');
      const maxRepeats = hasThirdEnding ? 2 : 1;
      const used = repeatCounts[i] || 0;

      if (used < maxRepeats) {
        repeatCounts[i] = used + 1;
        currentPass = used + 2;
        i = repeatStart;
        continue;
      } else {
        currentPass = 1;
      }
    }

    i++;
  }

  return order;
}

// ----------------------------------------------------------------------------
// 3. REFERÊNCIAS DO DOM
// ----------------------------------------------------------------------------
// Página de Login & Cadastro
const authView = document.getElementById('authView');
const tabAuthLogin = document.getElementById('tabAuthLogin');
const tabAuthRegister = document.getElementById('tabAuthRegister');
const loginForm = document.getElementById('loginForm');
const loginEmailInput = document.getElementById('loginEmailInput');
const loginPasswordInput = document.getElementById('loginPasswordInput');
const btnToggleLoginPwd = document.getElementById('btnToggleLoginPwd');
const loginErrorMsg = document.getElementById('loginErrorMsg');
const btnLoginSubmit = document.getElementById('btnLoginSubmit');

const registerForm = document.getElementById('registerForm');
const regNameInput = document.getElementById('regNameInput');
const regEmailInput = document.getElementById('regEmailInput');
const regPasswordInput = document.getElementById('regPasswordInput');
const regConfirmInput = document.getElementById('regConfirmInput');
const registerErrorMsg = document.getElementById('registerErrorMsg');
const registerSuccessMsg = document.getElementById('registerSuccessMsg');
const btnRegisterSubmit = document.getElementById('btnRegisterSubmit');
const btnGuestLogin = document.getElementById('btnGuestLogin');
const btnForgotPassword = document.getElementById('btnForgotPassword');
const forgotPasswordForm = document.getElementById('forgotPasswordForm');
const forgotEmailInput = document.getElementById('forgotEmailInput');
const forgotErrorMsg = document.getElementById('forgotErrorMsg');
const forgotSuccessMsg = document.getElementById('forgotSuccessMsg');
const btnForgotSubmit = document.getElementById('btnForgotSubmit');
const btnBackToLogin = document.getElementById('btnBackToLogin');

const userAvatarBadge = document.getElementById('userAvatarBadge');
const userGreeting = document.getElementById('userGreeting');
const btnChangePassword = document.getElementById('btnChangePassword');
const btnLogout = document.getElementById('btnLogout');

const changePasswordModal = document.getElementById('changePasswordModal');
const changePwdModalTitle = document.getElementById('changePwdModalTitle');
const changePwdModalDesc = document.getElementById('changePwdModalDesc');
const changePasswordForm = document.getElementById('changePasswordForm');
const newPasswordInput = document.getElementById('newPasswordInput');
const confirmNewPasswordInput = document.getElementById('confirmNewPasswordInput');
const changePwdErrorMsg = document.getElementById('changePwdErrorMsg');
const changePwdSuccessMsg = document.getElementById('changePwdSuccessMsg');
const btnCancelChangePwd = document.getElementById('btnCancelChangePwd');
const btnSaveNewPwd = document.getElementById('btnSaveNewPwd');

// Página Inicial (Minhas cifras & Setlists)
const homeView = document.getElementById('homeView');
const songView = document.getElementById('songView');
const controlsBar = document.getElementById('controlsBar');
const btnBackHome = document.getElementById('btnBackHome');

const tabMySongs = document.getElementById('tabMySongs');
const tabSetlists = document.getElementById('tabSetlists');
const homeHeading = document.getElementById('homeHeading');
const btnHomeNewSong = document.getElementById('btnHomeNewSong');
const btnHomeNewSetlist = document.getElementById('btnHomeNewSetlist');
const homeSongsPanel = document.getElementById('homeSongsPanel');
const homeSetlistsPanel = document.getElementById('homeSetlistsPanel');

const homeSearchInput = document.getElementById('homeSearchInput');
const countAllEl = document.getElementById('countAll');
const countExamplesEl = document.getElementById('countExamples');
const countCreationsEl = document.getElementById('countCreations');
const homeSongsList = document.getElementById('homeSongsList');

const setlistCreateBox = document.getElementById('setlistCreateBox');
const setlistNameInput = document.getElementById('setlistNameInput');
const setlistVisibilitySelect = document.getElementById('setlistVisibilitySelect');
const btnSaveNewSetlist = document.getElementById('btnSaveNewSetlist');
const btnCancelNewSetlist = document.getElementById('btnCancelNewSetlist');
const homeSetlistsList = document.getElementById('homeSetlistsList');

let homeActiveTab = 'songs';
let homeActiveFilter = 'all';

const songSelect = document.getElementById('songSelect');
const btnNewSong = document.getElementById('btnNewSong');
const btnEditMode = document.getElementById('btnEditMode');
const btnPrintSong = document.getElementById('btnPrintSong');
const btnDeleteSong = document.getElementById('btnDeleteSong');

const songInfoView = document.getElementById('songInfoView');
const songInfoEdit = document.getElementById('songInfoEdit');
const songTitleDisplay = document.getElementById('songTitleDisplay');
const songMetaDisplay = document.getElementById('songMetaDisplay');
const inlineTitleInput = document.getElementById('inlineTitleInput');
const inlineKeyInput = document.getElementById('inlineKeyInput');
const inlineBpmInput = document.getElementById('inlineBpmInput');
const inlineVisibilitySelect = document.getElementById('inlineVisibilitySelect');
const btnDoneEditing = document.getElementById('btnDoneEditing');
const statusDisplayEl = document.getElementById('statusDisplay');
const transposeControl = document.getElementById('transposeControl');
const setlistPickerWrap = document.getElementById('setlistPickerWrap');
const btnSetlistPopover = document.getElementById('btnSetlistPopover');
const btnSetlistLabel = document.getElementById('btnSetlistLabel');
const setlistPopover = document.getElementById('setlistPopover');
const setlistPopoverList = document.getElementById('setlistPopoverList');
const setlistQuickCreateForm = document.getElementById('setlistQuickCreateForm');
const setlistQuickNameInput = document.getElementById('setlistQuickNameInput');
const setlistQuickVisSelect = document.getElementById('setlistQuickVisSelect');
const btnTransposeDown = document.getElementById('btnTransposeDown');
const transposeKeyDisplay = document.getElementById('transposeKeyDisplay');
const btnTransposeUp = document.getElementById('btnTransposeUp');
const btnTransposeReset = document.getElementById('btnTransposeReset');

const inlineEditorToolbar = document.getElementById('inlineEditorToolbar');
const editorMeasureNumBadge = document.getElementById('editorMeasureNumBadge');
const btnInsertBefore = document.getElementById('btnInsertBefore');
const btnInsertAfter = document.getElementById('btnInsertAfter');
const btnDuplicateMeasure = document.getElementById('btnDuplicateMeasure');
const btnAdd4Measures = document.getElementById('btnAdd4Measures');
const btnRemoveMeasure = document.getElementById('btnRemoveMeasure');
const btnToggleSegno = document.getElementById('btnToggleSegno');
const btnToggleCoda = document.getElementById('btnToggleCoda');
const btnToggleBreak = document.getElementById('btnToggleBreak');
const quickTextInput = document.getElementById('quickTextInput');
const btnApplyQuickText = document.getElementById('btnApplyQuickText');

const beatIndicatorBar = document.getElementById('beatIndicatorBar');
const chordGridEl = document.getElementById('chordGrid');
const beatDots = document.querySelectorAll('.beat-dot');

const btnPlay = document.getElementById('btnPlay');
const btnPause = document.getElementById('btnPause');
const btnStop = document.getElementById('btnStop');
const btnLoop = document.getElementById('btnLoop');
const btnMetronome = document.getElementById('btnMetronome');
const bpmInput = document.getElementById('bpmInput');
const btnBpmDown = document.getElementById('btnBpmDown');
const btnBpmUp = document.getElementById('btnBpmUp');

// Lateral Direita: Referências do YouTube
const youtubeForm = document.getElementById('youtubeForm');
const ytUrlInput = document.getElementById('ytUrlInput');
const ytCategorySelect = document.getElementById('ytCategorySelect');
const ytTitleInput = document.getElementById('ytTitleInput');
const ytErrorMsg = document.getElementById('ytErrorMsg');
const ytCountBadge = document.getElementById('ytCountBadge');
const ytPlayerBox = document.getElementById('ytPlayerBox');
const ytActiveTitle = document.getElementById('ytActiveTitle');
const ytExternalLink = document.getElementById('ytExternalLink');
const btnCloseYtPlayer = document.getElementById('btnCloseYtPlayer');
const ytIframeWrap = document.getElementById('ytIframeWrap');
const ytIframe = document.getElementById('ytIframe');
const ytFileFallback = document.getElementById('ytFileFallback');
const ytFallbackThumb = document.getElementById('ytFallbackThumb');
const ytFallbackWatchBtn = document.getElementById('ytFallbackWatchBtn');
const youtubeList = document.getElementById('youtubeList');
let activeYtItemId = null;

// ----------------------------------------------------------------------------
// 4. MOTOR DE TRANSPOSIÇÃO MUSICAL (EM SEMITONS)
// ----------------------------------------------------------------------------
const NOTE_TO_SEMITONE = {
  C: 0, 'B#': 0,
  'C#': 1, Db: 1,
  D: 2,
  'D#': 3, Eb: 3,
  E: 4, Fb: 4,
  F: 5, 'E#': 5,
  'F#': 6, Gb: 6,
  G: 7,
  'G#': 8, Ab: 8,
  A: 9,
  'A#': 10, Bb: 10,
  B: 11, Cb: 11
};

const SEMITONES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const SEMITONES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const MAJOR_KEY_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const MINOR_KEY_NAMES = ['Cm', 'C#m', 'Dm', 'Ebm', 'Em', 'Fm', 'F#m', 'Gm', 'G#m', 'Am', 'Bbm', 'Bm'];
const SHARP_PREF_KEYS = new Set(['G', 'D', 'A', 'E', 'B', 'F#', 'C#', 'Em', 'Bm', 'F#m', 'C#m', 'G#m', 'D#m', 'A#m']);
const NON_CHORD_TOKENS = new Set(['%', 'N.C.', 'NC', '/', '𝄋', '𝄌', 'Fine', 'D.C.', 'D.S.', 'Solos', 'Tacet']);

function parseNoteName(noteStr) {
  const normalized = noteStr.replace('♯', '#').replace('♭', 'b');
  return Object.prototype.hasOwnProperty.call(NOTE_TO_SEMITONE, normalized)
    ? NOTE_TO_SEMITONE[normalized]
    : null;
}

function transposeSemitone(semitone, delta) {
  return ((semitone + delta) % 12 + 12) % 12;
}

function transposeKeyName(baseKey, semitones) {
  const raw = (baseKey || 'C').trim();
  if (!semitones) return raw;

  const match = raw.match(/^([A-G][#b♯♭]?)(.*)$/);
  if (!match) return raw;

  const semi = parseNoteName(match[1]);
  if (semi === null) return raw;

  const suffix = match[2] || '';
  const isMinor = /^m(?!aj)/i.test(suffix);
  const newSemi = transposeSemitone(semi, semitones);

  if (isMinor) {
    return MINOR_KEY_NAMES[newSemi].replace(/m$/, '') + suffix;
  }
  return MAJOR_KEY_NAMES[newSemi] + suffix;
}

function shouldUseSharpsForKey(keyName) {
  const clean = (keyName || 'C').trim().replace('♯', '#').replace('♭', 'b');
  return SHARP_PREF_KEYS.has(clean);
}

function transposeSingleNote(noteStr, semitones, useSharps) {
  const semi = parseNoteName(noteStr);
  if (semi === null) return noteStr;
  const newSemi = transposeSemitone(semi, semitones);
  return useSharps ? SEMITONES_SHARP[newSemi] : SEMITONES_FLAT[newSemi];
}

function isValidChordSuffix(suffix) {
  if (!suffix) return true;
  return /^(?:[0-9]|m|M|maj|min|dim|aug|sus|add|alt|o|°|ø|Δ|\+|-|\^|\(|\/)/.test(suffix);
}

function transposeChordToken(token, semitones, useSharps) {
  if (!semitones || NON_CHORD_TOKENS.has(token)) return token;

  // Separa baixo alternativo se existir (ex: Cmaj7/E)
  const slashParts = token.split('/');
  const mainPart = slashParts[0];
  const match = mainPart.match(/^([A-G][#b♯♭]?)(.*)$/);
  if (!match || !isValidChordSuffix(match[2])) {
    return token;
  }

  const transposedMain = transposeSingleNote(match[1], semitones, useSharps) + match[2];

  if (slashParts.length === 2) {
    const bassMatch = slashParts[1].match(/^([A-G][#b♯♭]?)$/);
    if (bassMatch) {
      return `${transposedMain}/${transposeSingleNote(bassMatch[1], semitones, useSharps)}`;
    }
    return `${transposedMain}/${slashParts[1]}`;
  }

  return transposedMain;
}

function transposeMeasureChords(chordsStr, semitones, targetKey) {
  const text = (chordsStr || '%').trim();
  if (!semitones) return text;
  const useSharps = shouldUseSharpsForKey(targetKey);
  return text
    .split(/\s+/)
    .map((tok) => transposeChordToken(tok, semitones, useSharps))
    .join(' ');
}

function getEffectiveTransposeOffset() {
  return currentSong.transposeOffset || 0;
}

function getEffectiveKey() {
  return transposeKeyName(currentSong.key || 'C', getEffectiveTransposeOffset());
}

function updateTransposeUI() {
  const offset = getEffectiveTransposeOffset();
  const effectiveKey = getEffectiveKey();
  transposeKeyDisplay.textContent = effectiveKey;
  transposeKeyDisplay.classList.toggle('is-transposed', offset !== 0);
  btnTransposeReset.disabled = offset === 0;
}

function changeTranspose(delta) {
  const currentOffset = getEffectiveTransposeOffset();
  let nextOffset = (currentOffset + delta) % 12;
  if (nextOffset > 11) nextOffset -= 12;
  if (nextOffset < -11) nextOffset += 12;
  currentSong.transposeOffset = nextOffset;
  saveLocalTransposeOffset(currentSong.id, nextOffset);
  updateHeaderDisplay();
  updateTransposeUI();
  renderChordGrid();
}

function resetTranspose() {
  currentSong.transposeOffset = 0;
  saveLocalTransposeOffset(currentSong.id, 0);
  updateHeaderDisplay();
  updateTransposeUI();
  renderChordGrid();
}

// ----------------------------------------------------------------------------
// 4B. RENDERIZAÇÃO DA BIBLIOTECA E DA GRADE PRINCIPAL
// ----------------------------------------------------------------------------
function populateSongSelect() {
  songSelect.innerHTML = '';
  songsLibrary.forEach((s) => {
    const opt = document.createElement('option');
    opt.value = s.id;
    opt.textContent = `${s.title} (${s.key || 'C'})`;
    if (s.id === currentSong.id) opt.selected = true;
    songSelect.appendChild(opt);
  });
}

function updateHeaderDisplay() {
  const offset = getEffectiveTransposeOffset();
  const effectiveKey = getEffectiveKey();
  const offsetLabel = offset === 0 ? '' : ` (${offset > 0 ? '+' : ''}${offset} st)`;
  const visLabel = currentSong.visibility === 'public' ? 'Pública' : 'Privada';
  songTitleDisplay.textContent = currentSong.title;

  songMetaDisplay.textContent =
    `4/4 • Tom: ${effectiveKey}${offsetLabel} • ${currentSong.bpm || 120} BPM • ${currentSong.measures.length} compassos • ${visLabel}`;
  const hintSpan = document.createElement('span');
  hintSpan.className = 'screen-only';
  hintSpan.textContent = ' • Clique em um compasso para iniciar';
  songMetaDisplay.appendChild(hintSpan);
}

function loadSong(songId) {
  if (isPlaying) stopPlayback(false);
  flushPendingSongSync();

  const found = songsLibrary.find((s) => s.id === songId);
  if (!found) return;

  currentSong = found;
  currentSong.measures = currentSong.measures.map(normalizeMeasure);
  currentSong.transposeOffset = loadLocalTransposeOffset(currentSong.id);
  if (!Array.isArray(currentSong.youtubeLinks)) {
    currentSong.youtubeLinks = [];
  }
  selectedStartMeasure = 0;
  editSelectedMeasureIndex = 0;
  isPaused = false;

  updateHeaderDisplay();
  updateTransposeUI();
  setBpm(currentSong.bpm || 120);

  if (isEditMode) {
    if (!canEditSong(currentSong)) {
      exitEditMode();
    } else {
      inlineTitleInput.value = currentSong.title;
      inlineKeyInput.value = currentSong.key || 'C';
      inlineBpmInput.value = currentSong.bpm || 120;
      inlineVisibilitySelect.value = currentSong.visibility || 'private';
    }
  }

  populateSongSelect();
  renderChordGrid();
  closeYoutubePlayer();
  renderYoutubeList();
  closeSetlistPopover();
  updateSetlistButtonState();
  updateAccessUI();
  updateStatus(isEditMode ? 'Editando na grade' : 'Pronto (Compasso 1)', isEditMode ? 'editing' : '');
}

function createMusicalIconSvg(type) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2.1');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  if (type === 'segno') {
    svg.setAttribute('class', 'music-icon music-icon-segno');
    const sPath = document.createElementNS(ns, 'path');
    sPath.setAttribute('d', 'M 15.2 6.8 C 15.2 4.4 9.2 4.2 9.2 7.4 C 9.2 10.6 14.8 12.2 14.8 15.8 C 14.8 19.2 8.8 19.2 8.8 16.4');
    const slash = document.createElementNS(ns, 'path');
    slash.setAttribute('d', 'M 5.8 19.2 L 18.2 4.8');
    const dotL = document.createElementNS(ns, 'circle');
    dotL.setAttribute('cx', '6.2');
    dotL.setAttribute('cy', '12');
    dotL.setAttribute('r', '1.35');
    dotL.setAttribute('fill', 'currentColor');
    dotL.setAttribute('stroke', 'none');
    const dotR = document.createElementNS(ns, 'circle');
    dotR.setAttribute('cx', '17.8');
    dotR.setAttribute('cy', '12');
    dotR.setAttribute('r', '1.35');
    dotR.setAttribute('fill', 'currentColor');
    dotR.setAttribute('stroke', 'none');
    svg.append(sPath, slash, dotL, dotR);
  } else {
    svg.setAttribute('class', 'music-icon music-icon-coda');
    const oval = document.createElementNS(ns, 'ellipse');
    oval.setAttribute('cx', '12');
    oval.setAttribute('cy', '12');
    oval.setAttribute('rx', '5.4');
    oval.setAttribute('ry', '6.8');
    const cross = document.createElementNS(ns, 'path');
    cross.setAttribute('d', 'M 12 2.4 V 21.6 M 3.2 12 H 20.8');
    svg.append(oval, cross);
  }
  return svg;
}

function renderChordGrid(focusEditIndex = -1) {
  chordGridEl.innerHTML = '';

  currentSong.measures.forEach((item, index) => {
    const measureObj = normalizeMeasure(item);
    currentSong.measures[index] = measureObj;

    const compassoDiv = document.createElement('div');
    compassoDiv.className = 'compasso';
    compassoDiv.dataset.index = index;

    if (measureObj.barLeft) compassoDiv.classList.add(`bar-left-${measureObj.barLeft}`);
    if (measureObj.barRight) compassoDiv.classList.add(`bar-right-${measureObj.barRight}`);
    if (measureObj.breakBefore) compassoDiv.classList.add('break-before');

    if (!isEditMode && index === selectedStartMeasure) {
      compassoDiv.classList.add('compasso-selecionado');
    }
    if (isEditMode && index === editSelectedMeasureIndex) {
      compassoDiv.classList.add('edit-selected');
    }

    // Badge de Seção ([A], [B], [Coda], etc.)
    if (measureObj.section) {
      const secSpan = document.createElement('span');
      secSpan.className = 'section-marker';
      secSpan.textContent = measureObj.section.replace(/[[\]]/g, '');
      compassoDiv.appendChild(secSpan);
    }

    // Sinais Musicais (Segno 𝄋 / Coda 𝄌)
    if (measureObj.hasSegno || measureObj.hasCoda) {
      const signsBox = document.createElement('div');
      signsBox.className = 'sign-badges';
      if (measureObj.hasSegno) {
        const s = document.createElement('span');
        s.className = 'sign-badge';
        s.title = 'Segno';
        s.setAttribute('aria-label', 'Segno');
        s.appendChild(createMusicalIconSvg('segno'));
        signsBox.appendChild(s);
      }
      if (measureObj.hasCoda) {
        const c = document.createElement('span');
        c.className = 'sign-badge';
        c.title = 'Coda';
        c.setAttribute('aria-label', 'Coda');
        c.appendChild(createMusicalIconSvg('coda'));
        signsBox.appendChild(c);
      }
      compassoDiv.appendChild(signsBox);
    }

    // Marcador de Casa (1., 2., 3.)
    if (measureObj.ending) {
      const endSpan = document.createElement('span');
      endSpan.className = 'ending-marker';
      endSpan.textContent = measureObj.ending;
      compassoDiv.appendChild(endSpan);
    }

    // Texto Acima (Fine, D.S. al Coda, D.C. al Fine, To Coda, Solos)
    if (measureObj.textAbove) {
      const txtSpan = document.createElement('span');
      txtSpan.className = 'text-above-marker';
      txtSpan.textContent = measureObj.textAbove;
      compassoDiv.appendChild(txtSpan);
    }

    // Número do Compasso
    const numSpan = document.createElement('span');
    numSpan.className = 'compasso-num';
    numSpan.textContent = index + 1;
    compassoDiv.appendChild(numSpan);

    if (isEditMode) {
      const chordInput = document.createElement('input');
      chordInput.type = 'text';
      chordInput.className = 'inline-chord-input';
      chordInput.value = measureObj.chords;
      chordInput.placeholder = '%';
      chordInput.dataset.index = index;
      chordInput.setAttribute('aria-label', `Acorde do compasso ${index + 1}`);

      chordInput.addEventListener('focus', () => selectEditMeasure(index));
      chordInput.addEventListener('input', (e) => {
        const val = e.target.value;
        currentSong.measures[index].chords = val.trim() === '' ? '%' : val;
        scheduleSongSync(currentSong);
      });
      chordInput.addEventListener('blur', (e) => {
        const cleaned = e.target.value.trim() || '%';
        e.target.value = cleaned;
        currentSong.measures[index].chords = cleaned;
        flushPendingSongSync();
      });
      chordInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          if (index < currentSong.measures.length - 1) {
            focusMeasureInput(index + 1);
          } else {
            insertMeasureRelative(1);
          }
        }
      });

      compassoDiv.appendChild(chordInput);
      compassoDiv.addEventListener('click', () => {
        selectEditMeasure(index);
        chordInput.focus();
      });
    } else {
      const acordesContainer = document.createElement('div');
      acordesContainer.className = 'compasso-acordes';

      const displayChords = transposeMeasureChords(
        measureObj.chords,
        getEffectiveTransposeOffset(),
        getEffectiveKey()
      );
      const tokens = displayChords.trim().split(/\s+/);
      tokens.forEach((token) => {
        const tokenSpan = document.createElement('span');
        tokenSpan.className = 'acorde-token';
        if (['𝄋', '𝄌', 'Fine', 'D.C.', 'D.S.'].includes(token)) {
          tokenSpan.classList.add('symbol-token');
        }
        if (token === '𝄋') {
          tokenSpan.setAttribute('aria-label', 'Segno');
          tokenSpan.appendChild(createMusicalIconSvg('segno'));
        } else if (token === '𝄌') {
          tokenSpan.setAttribute('aria-label', 'Coda');
          tokenSpan.appendChild(createMusicalIconSvg('coda'));
        } else {
          tokenSpan.textContent = token;
        }
        acordesContainer.appendChild(tokenSpan);
      });

      compassoDiv.appendChild(acordesContainer);
      compassoDiv.addEventListener('click', () => handleSelectMeasure(index));
    }

    chordGridEl.appendChild(compassoDiv);
  });

  if (isEditMode) {
    updateInspectorActiveStates();
    if (focusEditIndex >= 0) {
      focusMeasureInput(focusEditIndex);
    }
  }
}

function normalizeMeasure(item) {
  if (typeof item === 'string') {
    return {
      chords: item || '%',
      section: '',
      barLeft: 'single',
      barRight: 'single',
      ending: '',
      hasSegno: false,
      hasCoda: false,
      textAbove: '',
      breakBefore: false
    };
  }
  return {
    chords: item.chords || '%',
    section: item.section || '',
    barLeft: item.barLeft || 'single',
    barRight: item.barRight || 'single',
    ending: item.ending || '',
    hasSegno: Boolean(item.hasSegno),
    hasCoda: Boolean(item.hasCoda),
    textAbove: item.textAbove || '',
    breakBefore: Boolean(item.breakBefore)
  };
}

function handleSelectMeasure(index) {
  selectedStartMeasure = index;
  isPaused = false;

  if (isPlaying) stopPlayback(false);

  updateMeasureSelectionUI(selectedStartMeasure);
  updateActiveMeasureUI(-1);
  updateStatus(`Pronto (Início: Compasso ${selectedStartMeasure + 1})`, '');
}

// ----------------------------------------------------------------------------
// 5. CONTROLE DO MODO EDIÇÃO INLINE & INSPETOR DE SINAIS
// ----------------------------------------------------------------------------
function isGuestUser() {
  return Boolean(!currentUser || currentUser.isGuest);
}

function isAdminUser() {
  return Boolean(
    currentUser &&
    !currentUser.isGuest &&
    (currentUser.email || '').toLowerCase() === ADMIN_EMAIL
  );
}

function canEditSong(song) {
  if (isGuestUser() || !song) return false;
  if (isAdminUser()) return true;
  return song.ownerId === currentUser.id;
}

function canEditSetlist(sl) {
  if (isGuestUser() || !sl) return false;
  if (isAdminUser()) return true;
  return sl.ownerId === currentUser.id;
}

function updateAccessUI() {
  const guest = isGuestUser();
  const isSongsTab = homeActiveTab === 'songs';
  const editableSong = canEditSong(currentSong);

  btnHomeNewSong.classList.toggle('hidden', guest || !isSongsTab);
  btnHomeNewSetlist.classList.toggle('hidden', guest || isSongsTab);
  btnChangePassword.classList.toggle('hidden', guest);
  if (guest) setlistCreateBox.classList.add('hidden');

  btnNewSong.classList.toggle('hidden', guest);
  btnEditMode.classList.toggle('hidden', !editableSong);
  btnDeleteSong.classList.toggle('hidden', !editableSong);
  setlistPickerWrap.classList.toggle('hidden', guest || isEditMode);
  youtubeForm.classList.toggle('hidden', !editableSong);
}

function enterEditMode(focusTitle = false) {
  if (!canEditSong(currentSong)) return;
  if (isPlaying) stopPlayback(false);

  isEditMode = true;
  editSelectedMeasureIndex = Math.min(selectedStartMeasure, currentSong.measures.length - 1);

  inlineTitleInput.value = currentSong.title;
  inlineKeyInput.value = currentSong.key || 'C';
  inlineBpmInput.value = currentSong.bpm || 120;
  inlineVisibilitySelect.value = currentSong.visibility || 'private';

  songInfoView.classList.add('hidden');
  songInfoEdit.classList.remove('hidden');
  inlineEditorToolbar.classList.remove('hidden');
  btnDoneEditing.classList.remove('hidden');
  beatIndicatorBar.classList.add('hidden');
  transposeControl.classList.add('hidden');
  setlistPickerWrap.classList.add('hidden');
  closeSetlistPopover();

  btnEditMode.classList.add('active-edit');
  btnEditMode.setAttribute('aria-pressed', 'true');
  btnEditMode.textContent = 'Concluir';

  updateStatus(`Editando Compasso ${editSelectedMeasureIndex + 1}`, 'editing');
  renderChordGrid(focusTitle ? -1 : editSelectedMeasureIndex);

  if (focusTitle) {
    inlineTitleInput.focus();
    inlineTitleInput.select();
  }
}

async function exitEditMode() {
  if (!isEditMode) return;

  currentSong.title = inlineTitleInput.value.trim() || 'Sem Título';
  currentSong.key = inlineKeyInput.value.trim() || 'C';
  const parsedBpm = parseInt(inlineBpmInput.value, 10) || 120;
  currentSong.bpm = Math.min(240, Math.max(40, parsedBpm));
  currentSong.visibility = inlineVisibilitySelect.value === 'public' ? 'public' : 'private';
  setBpm(currentSong.bpm);

  if (songSyncTimer) {
    clearTimeout(songSyncTimer);
    songSyncTimer = null;
  }
  await syncSongToCloud(currentSong);

  populateSongSelect();
  updateHeaderDisplay();
  updateTransposeUI();

  isEditMode = false;

  songInfoEdit.classList.add('hidden');
  songInfoView.classList.remove('hidden');
  inlineEditorToolbar.classList.add('hidden');
  btnDoneEditing.classList.add('hidden');
  beatIndicatorBar.classList.remove('hidden');
  transposeControl.classList.remove('hidden');
  updateAccessUI();
  updateSetlistButtonState();

  btnEditMode.classList.remove('active-edit');
  btnEditMode.setAttribute('aria-pressed', 'false');
  btnEditMode.textContent = 'Editar';

  if (selectedStartMeasure >= currentSong.measures.length) {
    selectedStartMeasure = 0;
  }

  renderChordGrid();
  updateStatus(`Salvo • Pronto (Compasso ${selectedStartMeasure + 1})`, '');
}

function selectEditMeasure(index) {
  editSelectedMeasureIndex = index;
  const cards = chordGridEl.querySelectorAll('.compasso');
  cards.forEach((c, i) => {
    c.classList.toggle('edit-selected', i === index);
  });
  updateStatus(`Editando Compasso ${index + 1}`, 'editing');
  updateInspectorActiveStates();
}

function updateInspectorActiveStates() {
  const m = currentSong.measures[editSelectedMeasureIndex];
  if (!m) return;

  editorMeasureNumBadge.textContent = `#${editSelectedMeasureIndex + 1}`;
  btnToggleSegno.classList.toggle('active-symbol', Boolean(m.hasSegno));
  btnToggleCoda.classList.toggle('active-symbol', Boolean(m.hasCoda));
  btnToggleBreak.classList.toggle('active-symbol', Boolean(m.breakBefore));

  document.querySelectorAll('.btn-symbol[data-action]').forEach((btn) => {
    const action = btn.dataset.action;
    const val = btn.dataset.val;
    if (action === 'set-section') {
      btn.classList.toggle('active-symbol', (m.section || '') === val);
    } else if (action === 'set-bar-left') {
      btn.classList.toggle('active-symbol', (m.barLeft || 'single') === val);
    } else if (action === 'set-bar-right') {
      btn.classList.toggle('active-symbol', (m.barRight || 'single') === val);
    } else if (action === 'set-ending') {
      btn.classList.toggle('active-symbol', (m.ending || '') === val);
    } else if (action === 'set-text-above') {
      btn.classList.toggle('active-symbol', (m.textAbove || '') === val);
    }
  });
}

function focusMeasureInput(index) {
  const input = chordGridEl.querySelector(`.inline-chord-input[data-index="${index}"]`);
  if (input) {
    selectEditMeasure(index);
    input.focus();
    input.select();
  }
}

function createBlankMeasure() {
  return {
    chords: '%',
    section: '',
    barLeft: 'single',
    barRight: 'single',
    ending: '',
    hasSegno: false,
    hasCoda: false,
    textAbove: '',
    breakBefore: false
  };
}

function insertMeasureRelative(offset) {
  if (!canEditSong(currentSong)) return;
  const targetIdx = Math.max(0, editSelectedMeasureIndex + offset);
  currentSong.measures.splice(targetIdx, 0, createBlankMeasure());
  editSelectedMeasureIndex = targetIdx;
  scheduleSongSync(currentSong);
  renderChordGrid(editSelectedMeasureIndex);
}

function duplicateSelectedMeasure() {
  if (!canEditSong(currentSong)) return;
  const copy = { ...normalizeMeasure(currentSong.measures[editSelectedMeasureIndex]) };
  copy.section = '';
  const targetIdx = editSelectedMeasureIndex + 1;
  currentSong.measures.splice(targetIdx, 0, copy);
  editSelectedMeasureIndex = targetIdx;
  scheduleSongSync(currentSong);
  renderChordGrid(editSelectedMeasureIndex);
}

function removeSelectedMeasureInline() {
  if (!canEditSong(currentSong)) return;
  if (currentSong.measures.length <= 1) {
    alert('A cifra deve ter pelo menos 1 compasso.');
    return;
  }
  currentSong.measures.splice(editSelectedMeasureIndex, 1);
  if (editSelectedMeasureIndex >= currentSong.measures.length) {
    editSelectedMeasureIndex = currentSong.measures.length - 1;
  }
  scheduleSongSync(currentSong);
  renderChordGrid(editSelectedMeasureIndex);
}

async function createNewSongInline() {
  if (isGuestUser()) return;
  if (isPlaying) stopPlayback(false);

  const created = await createSongInCloud({
    title: 'Nova Cifra',
    key: 'C',
    bpm: 120,
    visibility: 'private',
    measures: [
      { ...createBlankMeasure(), chords: 'Cmaj7', section: '[A]', barLeft: 'repeat-start' },
      { ...createBlankMeasure(), chords: 'Am7' },
      { ...createBlankMeasure(), chords: 'Dm7' },
      { ...createBlankMeasure(), chords: 'G7', barRight: 'repeat-end' }
    ]
  });

  if (!created) return;
  songsLibrary.unshift(created);
  openSongView(created.id, false);
  enterEditMode(true);
}

async function deleteSongById(songId, stayOnHome = false) {
  const target = songsLibrary.find((s) => s.id === songId);
  if (!target || !canEditSong(target)) return;

  if (songsLibrary.length <= 1) {
    alert('Não é possível excluir a única música existente.');
    return;
  }

  const ok = confirm(`Deseja excluir "${target.title}"?`);
  if (!ok) return;

  if (isEditMode) await exitEditMode();

  const deleted = await deleteSongInCloud(songId);
  if (!deleted) return;

  songsLibrary = songsLibrary.filter((s) => s.id !== songId);

  // Remove referências nos setlists editáveis
  for (const sl of setlistsLibrary) {
    if (sl.songIds.includes(songId) && canEditSetlist(sl)) {
      sl.songIds = sl.songIds.filter((id) => id !== songId);
      updateSetlistInCloud(sl);
    }
  }

  if (stayOnHome) {
    if (currentSong.id === songId) {
      currentSong = songsLibrary[0];
    }
    renderHomeSongsList();
    renderSetlists();
  } else {
    loadSong(songsLibrary[0].id);
  }
}

function handleDeleteSong() {
  deleteSongById(currentSong.id, false);
}

// Interação com a Paleta de Símbolos diretamente sobre a grade
document.querySelectorAll('.btn-symbol').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    if (!isEditMode || currentSong.measures.length === 0) return;

    const action = btn.dataset.action;
    const val = btn.dataset.val;
    const current = currentSong.measures[editSelectedMeasureIndex];
    if (!current) return;

    switch (action) {
      case 'set-section':
        current.section = val;
        break;
      case 'set-bar-left':
        current.barLeft = val;
        break;
      case 'set-bar-right':
        current.barRight = val;
        break;
      case 'set-ending':
        current.ending = val;
        break;
      case 'toggle-sign':
        if (val === 'segno') current.hasSegno = !current.hasSegno;
        if (val === 'coda') current.hasCoda = !current.hasCoda;
        break;
      case 'set-text-above':
        current.textAbove = val;
        break;
      case 'toggle-break':
        current.breakBefore = !current.breakBefore;
        break;
      case 'insert-chord-token':
        if (current.chords === '%' || current.chords === '') {
          current.chords = val;
        } else if (['maj7', 'Δ', 'm7', '7', 'm7b5', 'ø', 'dim', 'o', '7alt', 'sus4'].includes(val)) {
          current.chords += val;
        } else {
          current.chords += ` ${val}`;
        }
        break;
    }

    scheduleSongSync(currentSong);
    renderChordGrid(editSelectedMeasureIndex);
  });
});

function applyQuickText() {
  if (!canEditSong(currentSong)) return;
  const raw = quickTextInput.value.trim();
  if (!raw) return;

  const parts = raw
    .split('|')
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  if (parts.length > 0) {
    currentSong.measures = parts.map((chunk) => {
      const m = createBlankMeasure();
      let chords = chunk;

      const secMatch = chords.match(/\[([^\]]+)\]/);
      if (secMatch) {
        m.section = `[${secMatch[1]}]`;
        chords = chords.replace(/\[([^\]]+)\]/, '').trim();
      }

      if (chords.startsWith(':')) {
        m.barLeft = 'repeat-start';
        chords = chords.replace(/^:/, '').trim();
      }
      if (chords.endsWith(':')) {
        m.barRight = 'repeat-end';
        chords = chords.replace(/:$/, '').trim();
      }

      const endMatch = chords.match(/([123]\.)/);
      if (endMatch) {
        m.ending = endMatch[1];
        chords = chords.replace(/([123]\.)/, '').trim();
      }

      m.chords = chords || '%';
      return m;
    });

    editSelectedMeasureIndex = 0;
    scheduleSongSync(currentSong);
    renderChordGrid(0);
    quickTextInput.value = '';
  }
}

// ----------------------------------------------------------------------------
// 6. MOTOR DE ÁUDIO WEB AUDIO API (Metrônomo + Lookahead)
// ----------------------------------------------------------------------------
function ensureAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function scheduleMetronomeClick(time, beat, isCountIn) {
  if (!metronomeEnabled && !isCountIn) return;

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(beat === 0 ? 1200 : 800, time);

  gain.gain.setValueAtTime(0.001, time);
  gain.gain.exponentialRampToValueAtTime(0.35, time + 0.004);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(time);
  osc.stop(time + 0.06);
}

function scheduleBeat(measureIndex, beat, time, isCountIn) {
  scheduleMetronomeClick(time, beat, isCountIn);
  visualQueue.push({ measureIndex, beat, time, isCountIn });
}

function advanceNote() {
  const secondsPerBeat = 60.0 / bpm;
  nextNoteTime += secondsPerBeat;

  if (countInBeatsRemaining > 0) {
    countInBeatsRemaining--;
    currentBeatInMeasure = (currentBeatInMeasure + 1) % beatsPerMeasure;
    return;
  }

  currentBeatInMeasure++;
  if (currentBeatInMeasure >= beatsPerMeasure) {
    currentBeatInMeasure = 0;
    currentOrderStep++;
  }
}

function scheduler() {
  while (nextNoteTime < audioCtx.currentTime + scheduleAheadTime) {
    if (countInBeatsRemaining === 0 && currentOrderStep >= playbackOrder.length) {
      if (loopEnabled) {
        // Reinicia a forma do compasso 1 sem perder o pulso no relógio de hardware
        playbackOrder = buildPlaybackOrder(currentSong.measures, 0);
        currentOrderStep = 0;
        if (playbackOrder.length === 0) return;
      } else {
        visualQueue.push({
          measureIndex: -1,
          beat: 0,
          time: nextNoteTime,
          isCountIn: false,
          isEnd: true
        });
        clearTimeout(lookaheadTimerID);
        lookaheadTimerID = null;
        return;
      }
    }

    const isCountIn = countInBeatsRemaining > 0;
    const actualMeasureIndex = playbackOrder[currentOrderStep] ?? selectedStartMeasure;
    scheduleBeat(actualMeasureIndex, currentBeatInMeasure, nextNoteTime, isCountIn);
    advanceNote();
  }

  if (isPlaying) {
    lookaheadTimerID = setTimeout(scheduler, lookaheadMs);
  }
}

function visualUpdateLoop() {
  if (!isPlaying) return;

  const currentTime = audioCtx.currentTime;

  while (visualQueue.length > 0 && visualQueue[0].time <= currentTime) {
    const event = visualQueue.shift();

    if (event.isEnd) {
      stopPlayback(true);
      return;
    }

    updateBeatIndicatorUI(event.beat);

    if (event.isCountIn) {
      updateActiveMeasureUI(-1);
      updateStatus(`Contagem (Count-in): ${event.beat + 1} / 4`, 'count-in');
    } else {
      selectedStartMeasure = event.measureIndex;
      updateActiveMeasureUI(event.measureIndex);
      const loopLabel = loopEnabled ? ' (Loop)' : '';
      updateStatus(
        `Tocando${loopLabel} • Compasso ${event.measureIndex + 1} (Tempo ${event.beat + 1})`,
        'playing'
      );
    }
  }

  rafID = requestAnimationFrame(visualUpdateLoop);
}

// ----------------------------------------------------------------------------
// 7. CONTROLES DE REPRODUÇÃO
// ----------------------------------------------------------------------------
function startPlayback() {
  if (isPlaying) return;
  if (isEditMode) exitEditMode();
  if (!currentSong.measures || currentSong.measures.length === 0) return;

  playbackOrder = buildPlaybackOrder(currentSong.measures, selectedStartMeasure);
  if (playbackOrder.length === 0) return;

  ensureAudioContext();

  isPlaying = true;
  isPaused = false;
  visualQueue.length = 0;

  currentOrderStep = 0;
  currentBeatInMeasure = 0;
  countInBeatsRemaining = beatsPerMeasure;

  nextNoteTime = audioCtx.currentTime + 0.05;

  updateButtonsState();
  scheduler();
  rafID = requestAnimationFrame(visualUpdateLoop);
}

function pausePlayback() {
  if (!isPlaying) return;

  isPlaying = false;
  isPaused = true;

  if (lookaheadTimerID) clearTimeout(lookaheadTimerID);
  if (rafID) cancelAnimationFrame(rafID);
  visualQueue.length = 0;

  updateBeatIndicatorUI(-1);
  updateMeasureSelectionUI(selectedStartMeasure);
  updateActiveMeasureUI(-1);
  updateButtonsState();
  updateStatus(`Pausado no Compasso ${selectedStartMeasure + 1}`, '');
}

function stopPlayback(reachedEnd = false) {
  isPlaying = false;
  isPaused = false;

  if (lookaheadTimerID) clearTimeout(lookaheadTimerID);
  if (rafID) cancelAnimationFrame(rafID);
  visualQueue.length = 0;

  if (reachedEnd) selectedStartMeasure = 0;

  updateBeatIndicatorUI(-1);
  updateActiveMeasureUI(-1);
  updateMeasureSelectionUI(selectedStartMeasure);
  updateButtonsState();

  const msg = reachedEnd
    ? 'Fim da música • Pronto (Compasso 1)'
    : `Parado (Início: Compasso ${selectedStartMeasure + 1})`;
  updateStatus(msg, '');
}

function updateActiveMeasureUI(activeIndex) {
  const measures = chordGridEl.querySelectorAll('.compasso');
  measures.forEach((el, idx) => {
    if (idx === activeIndex) {
      el.classList.add('compasso-ativo');
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
      el.classList.remove('compasso-ativo');
    }
  });
}

function updateMeasureSelectionUI(selectedIndex) {
  const measures = chordGridEl.querySelectorAll('.compasso');
  measures.forEach((el, idx) => {
    el.classList.toggle('compasso-selecionado', !isEditMode && idx === selectedIndex);
  });
}

function updateBeatIndicatorUI(activeBeat) {
  beatDots.forEach((dot, idx) => {
    dot.classList.remove('beat-active', 'beat-accent');
    if (idx === activeBeat) {
      dot.classList.add(activeBeat === 0 ? 'beat-accent' : 'beat-active');
    }
  });
}

function updateStatus(text, stateClass) {
  statusDisplayEl.textContent = text;
  statusDisplayEl.className = 'status-badge';
  if (stateClass) statusDisplayEl.classList.add(stateClass);
}

function updateButtonsState() {
  btnPlay.disabled = isPlaying;
  btnPause.disabled = !isPlaying;
  btnStop.disabled = !isPlaying && !isPaused;
}

function setBpm(newBpm) {
  const clamped = Math.min(240, Math.max(40, Number(newBpm) || 120));
  bpm = clamped;
  bpmInput.value = clamped;
}

// ----------------------------------------------------------------------------
// 8. EVENT LISTENERS GERAIS
// ----------------------------------------------------------------------------
btnPlay.addEventListener('click', startPlayback);
btnPause.addEventListener('click', pausePlayback);
btnStop.addEventListener('click', () => stopPlayback(false));

btnLoop.addEventListener('click', () => {
  loopEnabled = !loopEnabled;
  btnLoop.classList.toggle('active', loopEnabled);
  btnLoop.setAttribute('aria-pressed', String(loopEnabled));
  btnLoop.textContent = loopEnabled ? '↻ Loop: ON' : '↻ Loop: OFF';
});

btnMetronome.addEventListener('click', () => {
  metronomeEnabled = !metronomeEnabled;
  btnMetronome.classList.toggle('active', metronomeEnabled);
  btnMetronome.setAttribute('aria-pressed', String(metronomeEnabled));
  btnMetronome.textContent = metronomeEnabled ? 'Metrônomo: ON' : 'Metrônomo: OFF';
});

bpmInput.addEventListener('change', (e) => setBpm(e.target.value));
btnBpmDown.addEventListener('click', () => setBpm(bpm - 5));
btnBpmUp.addEventListener('click', () => setBpm(bpm + 5));

songSelect.addEventListener('change', (e) => loadSong(e.target.value));
btnNewSong.addEventListener('click', createNewSongInline);
btnEditMode.addEventListener('click', () => {
  if (isEditMode) exitEditMode();
  else enterEditMode(false);
});
function printCurrentSong() {
  if (isEditMode) exitEditMode();
  if (isPlaying) pausePlayback();

  const previousTitle = document.title;
  document.title = `${currentSong.title} (${getEffectiveKey()})`;
  window.print();
  document.title = previousTitle;
}

btnDoneEditing.addEventListener('click', exitEditMode);
btnPrintSong.addEventListener('click', printCurrentSong);
btnDeleteSong.addEventListener('click', handleDeleteSong);

inlineTitleInput.addEventListener('input', (e) => {
  currentSong.title = e.target.value || 'Sem Título';
  scheduleSongSync(currentSong);
  populateSongSelect();
});

inlineKeyInput.addEventListener('input', (e) => {
  currentSong.key = e.target.value || 'C';
  scheduleSongSync(currentSong);
  populateSongSelect();
});

inlineBpmInput.addEventListener('change', (e) => {
  const val = Math.min(240, Math.max(40, parseInt(e.target.value, 10) || 120));
  e.target.value = val;
  currentSong.bpm = val;
  setBpm(val);
  syncSongToCloud(currentSong);
});

inlineVisibilitySelect.addEventListener('change', (e) => {
  currentSong.visibility = e.target.value === 'public' ? 'public' : 'private';
  syncSongToCloud(currentSong);
});

btnInsertBefore.addEventListener('click', () => insertMeasureRelative(0));
btnInsertAfter.addEventListener('click', () => insertMeasureRelative(1));
btnDuplicateMeasure.addEventListener('click', duplicateSelectedMeasure);
btnAdd4Measures.addEventListener('click', () => {
  if (!canEditSong(currentSong)) return;
  for (let i = 0; i < 4; i++) {
    currentSong.measures.push(createBlankMeasure());
  }
  editSelectedMeasureIndex = currentSong.measures.length - 4;
  scheduleSongSync(currentSong);
  renderChordGrid(editSelectedMeasureIndex);
});
btnRemoveMeasure.addEventListener('click', removeSelectedMeasureInline);
btnApplyQuickText.addEventListener('click', applyQuickText);

btnTransposeDown.addEventListener('click', () => changeTranspose(-1));
btnTransposeUp.addEventListener('click', () => changeTranspose(1));
btnTransposeReset.addEventListener('click', resetTranspose);

// ----------------------------------------------------------------------------
// 9. LATERAL DIREITA: REFERÊNCIAS DO YOUTUBE (MINIATURAS + PLAYER)
// ----------------------------------------------------------------------------
const YT_CATEGORIES = {
  interpretacao: { label: 'Interpretação', cls: 'cat-interpretacao' },
  playback: { label: 'Playback', cls: 'cat-playback' },
  estudo: { label: 'Estudo', cls: 'cat-estudo' }
};

function extractYoutubeVideoId(rawUrl) {
  const input = (rawUrl || '').trim();
  if (!input) return null;

  if (/^[A-Za-z0-9_-]{11}$/.test(input)) {
    return input;
  }

  const withScheme = /^https?:\/\//i.test(input) ? input : `https://${input}`;
  try {
    const parsed = new URL(withScheme);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0] || '';
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com') {
      const vParam = parsed.searchParams.get('v');
      if (vParam && /^[A-Za-z0-9_-]{11}$/.test(vParam)) return vParam;

      const parts = parsed.pathname.split('/').filter(Boolean);
      if (parts.length >= 2 && ['embed', 'shorts', 'live', 'v'].includes(parts[0])) {
        return /^[A-Za-z0-9_-]{11}$/.test(parts[1]) ? parts[1] : null;
      }
    }
  } catch (_) {
    return null;
  }
  return null;
}

function showYoutubeError(msg) {
  if (!msg) {
    ytErrorMsg.textContent = '';
    ytErrorMsg.classList.add('hidden');
  } else {
    ytErrorMsg.textContent = msg;
    ytErrorMsg.classList.remove('hidden');
  }
}

async function fetchYoutubeOembed(videoId) {
  const endpoint = `https://www.youtube.com/oembed?url=${encodeURIComponent(`https://www.youtube.com/watch?v=${videoId}`)}&format=json`;
  try {
    const resp = await fetch(endpoint);
    if (!resp.ok) return null;
    const data = await resp.json();
    return {
      title: data.title || '',
      author: data.author_name || ''
    };
  } catch (_) {
    return null;
  }
}

function openYoutubePlayer(item) {
  activeYtItemId = item.id;
  ytActiveTitle.textContent = item.title;
  ytExternalLink.href = item.url;

  // O YouTube exige header Referer HTTP/HTTPS válido (em file:// retorna Erro 153)
  if (window.location.protocol === 'file:') {
    ytIframe.src = '';
    ytIframeWrap.classList.add('hidden');
    ytFallbackThumb.src = `https://i.ytimg.com/vi/${item.videoId}/hqdefault.jpg`;
    ytFallbackThumb.alt = item.title;
    ytFallbackWatchBtn.href = item.url;
    ytFileFallback.classList.remove('hidden');
  } else {
    ytFileFallback.classList.add('hidden');
    ytIframeWrap.classList.remove('hidden');
    ytIframe.src = `https://www.youtube.com/embed/${item.videoId}?rel=0`;
  }

  ytPlayerBox.classList.remove('hidden');
  renderYoutubeList();
}

function closeYoutubePlayer() {
  activeYtItemId = null;
  ytIframe.src = '';
  ytPlayerBox.classList.add('hidden');
  renderYoutubeList();
}

async function removeYoutubeItem(itemId) {
  if (!canEditSong(currentSong) || !Array.isArray(currentSong.youtubeLinks)) return;
  currentSong.youtubeLinks = currentSong.youtubeLinks.filter((x) => x.id !== itemId);
  if (activeYtItemId === itemId) {
    closeYoutubePlayer();
  } else {
    renderYoutubeList();
  }
  await syncSongToCloud(currentSong);
}

function renderYoutubeList() {
  const links = Array.isArray(currentSong.youtubeLinks) ? currentSong.youtubeLinks : [];
  ytCountBadge.textContent = String(links.length);
  youtubeList.innerHTML = '';

  if (links.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'yt-empty';
    empty.textContent = 'Cole um link do YouTube acima para criar miniaturas de referência.';
    youtubeList.appendChild(empty);
    return;
  }

  links.forEach((item) => {
    const catInfo = YT_CATEGORIES[item.category] || YT_CATEGORIES.interpretacao;
    const card = document.createElement('div');
    card.className = 'yt-card';
    if (item.id === activeYtItemId) {
      card.classList.add('yt-card-active');
    }
    card.title = `Reproduzir: ${item.title}`;

    // Miniatura 16:9 do YouTube
    const thumbWrap = document.createElement('div');
    thumbWrap.className = 'yt-thumb-wrap';

    const img = document.createElement('img');
    img.className = 'yt-thumb-img';
    img.src = `https://i.ytimg.com/vi/${item.videoId}/mqdefault.jpg`;
    img.alt = item.title;
    img.loading = 'lazy';

    const playOverlay = document.createElement('span');
    playOverlay.className = 'yt-play-overlay';
    playOverlay.textContent = '▶';

    thumbWrap.appendChild(img);
    thumbWrap.appendChild(playOverlay);

    // Informações à direita da miniatura
    const info = document.createElement('div');
    info.className = 'yt-card-info';

    const catRow = document.createElement('div');
    catRow.className = 'yt-cat-row';
    const dot = document.createElement('span');
    dot.className = `yt-cat-dot ${catInfo.cls}`;
    const catText = document.createElement('span');
    catText.textContent = catInfo.label;
    catRow.appendChild(dot);
    catRow.appendChild(catText);

    const titleEl = document.createElement('div');
    titleEl.className = 'yt-card-title';
    titleEl.textContent = item.title;

    const metaEl = document.createElement('div');
    metaEl.className = 'yt-card-meta';
    metaEl.textContent = item.author || 'YouTube';

    info.appendChild(catRow);
    info.appendChild(titleEl);
    info.appendChild(metaEl);

    // Botão excluir
    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'yt-remove-btn';
    removeBtn.textContent = '✕';
    removeBtn.title = 'Remover referência';
    removeBtn.setAttribute('aria-label', `Remover ${item.title}`);
    removeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      removeYoutubeItem(item.id);
    });

    card.appendChild(thumbWrap);
    card.appendChild(info);
    if (canEditSong(currentSong)) {
      card.appendChild(removeBtn);
    }

    card.addEventListener('click', () => openYoutubePlayer(item));
    youtubeList.appendChild(card);
  });
}

youtubeForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!canEditSong(currentSong)) return;
  showYoutubeError('');

  const rawUrl = ytUrlInput.value.trim();
  const videoId = extractYoutubeVideoId(rawUrl);
  if (!videoId) {
    showYoutubeError('Link do YouTube inválido. Verifique o endereço.');
    ytUrlInput.focus();
    return;
  }

  const category = ytCategorySelect.value || 'interpretacao';
  const customTitle = ytTitleInput.value.trim();
  const canonicalUrl = `https://www.youtube.com/watch?v=${videoId}`;

  const newItem = {
    id: 'yt-' + Date.now(),
    videoId,
    url: canonicalUrl,
    title: customTitle || `YouTube (${videoId})`,
    author: 'YouTube',
    category
  };

  if (!Array.isArray(currentSong.youtubeLinks)) {
    currentSong.youtubeLinks = [];
  }
  currentSong.youtubeLinks.unshift(newItem);
  renderYoutubeList();
  await syncSongToCloud(currentSong);

  ytUrlInput.value = '';
  ytTitleInput.value = '';

  // Busca título e canal automaticamente pelo oEmbed oficial do YouTube
  const meta = await fetchYoutubeOembed(videoId);
  if (meta) {
    if (!customTitle && meta.title) {
      newItem.title = meta.title;
    }
    if (meta.author) {
      newItem.author = meta.author;
    }
    renderYoutubeList();
    await syncSongToCloud(currentSong);
    if (activeYtItemId === newItem.id) {
      ytActiveTitle.textContent = newItem.title;
    }
  }
});

btnCloseYtPlayer.addEventListener('click', closeYoutubePlayer);

// ----------------------------------------------------------------------------
// 10. PÁGINA INICIAL (MINHAS CIFRAS, SETLISTS E NAVEGAÇÃO ENTRE TELAS)
// ----------------------------------------------------------------------------
function formatEditedDate(timestamp) {
  if (!timestamp) return 'Editada recentemente';
  const diffMs = Date.now() - timestamp;
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return 'Editada agora';
  if (diffMin < 60) return `Editada há ${diffMin} min`;
  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) return `Editada há ${diffH} h`;

  const date = new Date(timestamp);
  const meses = ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'];
  return `Editada em ${date.getDate()} de ${meses[date.getMonth()]}`;
}

function showHomeView() {
  if (isPlaying) stopPlayback(false);
  if (isEditMode) exitEditMode();
  closeYoutubePlayer();
  closeSetlistPopover();

  authView.classList.add('hidden');
  homeView.classList.remove('hidden');
  songView.classList.add('hidden');
  controlsBar.classList.add('hidden');
  document.body.classList.add('is-home');

  updateAccessUI();
  renderHomeSongsList();
  renderSetlists();
}

function openSongView(songId, startInEditMode = false) {
  authView.classList.add('hidden');
  homeView.classList.add('hidden');
  songView.classList.remove('hidden');
  controlsBar.classList.remove('hidden');
  document.body.classList.remove('is-home');

  loadSong(songId);
  if (startInEditMode && canEditSong(currentSong)) {
    enterEditMode(false);
  }
}

function switchHomeTab(tabName) {
  homeActiveTab = tabName;
  const isSongs = tabName === 'songs';

  tabMySongs.classList.toggle('active', isSongs);
  tabSetlists.classList.toggle('active', !isSongs);
  homeSongsPanel.classList.toggle('hidden', !isSongs);
  homeSetlistsPanel.classList.toggle('hidden', isSongs);

  homeHeading.textContent = isSongs ? 'Minhas cifras' : 'Setlists';
  updateAccessUI();
}

function renderHomeSongsList() {
  const examplesCount = songsLibrary.filter((s) => s.source === 'exemplo').length;
  const creationsCount = songsLibrary.filter((s) => s.source !== 'exemplo').length;

  countAllEl.textContent = String(songsLibrary.length);
  countExamplesEl.textContent = String(examplesCount);
  countCreationsEl.textContent = String(creationsCount);

  const query = (homeSearchInput.value || '').trim().toLowerCase();
  const filtered = songsLibrary.filter((s) => {
    if (homeActiveFilter === 'exemplo' && s.source !== 'exemplo') return false;
    if (homeActiveFilter === 'criacao' && s.source === 'exemplo') return false;
    if (query) {
      const hay = `${s.title} ${s.key || ''} ${s.ownerEmail || ''}`.toLowerCase();
      return hay.includes(query);
    }
    return true;
  });

  homeSongsList.innerHTML = '';

  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'home-empty-state';
    empty.textContent = 'Nenhuma cifra encontrada para este filtro.';
    homeSongsList.appendChild(empty);
    return;
  }

  filtered.forEach((song) => {
    const row = document.createElement('div');
    row.className = 'home-song-row';

    const main = document.createElement('div');
    main.className = 'home-song-main';

    const title = document.createElement('div');
    title.className = 'home-song-title';
    title.textContent = song.title;

    const sub = document.createElement('div');
    sub.className = 'home-song-sub';
    const kindLabel = song.source === 'exemplo' ? 'Exemplo' : 'Criação';
    const effectiveKey = transposeKeyName(song.key || 'C', song.transposeOffset || 0);
    const visText = song.visibility === 'public' ? 'Pública' : 'Privada';
    sub.textContent = `${kindLabel} • ${visText} • Tom: ${effectiveKey} • ${song.bpm || 120} BPM`;

    main.appendChild(title);
    main.appendChild(sub);

    const right = document.createElement('div');
    right.className = 'home-song-right';

    const visBadge = document.createElement('span');
    visBadge.className = `vis-badge ${song.visibility === 'public' ? 'vis-public' : 'vis-private'}`;
    visBadge.textContent = visText;

    const dateSpan = document.createElement('span');
    dateSpan.className = 'home-song-date';
    dateSpan.textContent = formatEditedDate(song.updatedAt);

    const actions = document.createElement('div');
    actions.className = 'home-row-actions';

    const btnPlayRow = document.createElement('button');
    btnPlayRow.type = 'button';
    btnPlayRow.className = 'btn btn-primary';
    btnPlayRow.textContent = '▶ Tocar';
    btnPlayRow.addEventListener('click', (e) => {
      e.stopPropagation();
      openSongView(song.id, false);
    });

    actions.appendChild(btnPlayRow);

    if (canEditSong(song)) {
      const btnEditRow = document.createElement('button');
      btnEditRow.type = 'button';
      btnEditRow.className = 'btn btn-outline';
      btnEditRow.textContent = 'Editar';
      btnEditRow.addEventListener('click', (e) => {
        e.stopPropagation();
        openSongView(song.id, true);
      });

      const btnDelRow = document.createElement('button');
      btnDelRow.type = 'button';
      btnDelRow.className = 'btn btn-outline-danger';
      btnDelRow.textContent = '✕';
      btnDelRow.title = 'Excluir cifra';
      btnDelRow.setAttribute('aria-label', `Excluir ${song.title}`);
      btnDelRow.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteSongById(song.id, true);
      });

      actions.appendChild(btnEditRow);
      actions.appendChild(btnDelRow);
    }

    right.appendChild(visBadge);
    right.appendChild(dateSpan);
    right.appendChild(actions);

    row.appendChild(main);
    row.appendChild(right);

    row.addEventListener('click', () => openSongView(song.id, false));
    homeSongsList.appendChild(row);
  });
}

function renderSetlists() {
  homeSetlistsList.innerHTML = '';

  if (setlistsLibrary.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'home-list-card home-empty-state';
    empty.textContent = 'Nenhum setlist disponível ainda.';
    homeSetlistsList.appendChild(empty);
    return;
  }

  const userEmail = (currentUser?.email || '').toLowerCase();

  setlistsLibrary.forEach((sl) => {
    const editable = canEditSetlist(sl);
    const isInvited = !editable && userEmail && sl.invitedEmails.includes(userEmail);

    const card = document.createElement('div');
    card.className = 'setlist-card';

    const header = document.createElement('div');
    header.className = 'setlist-card-header';

    const titleGroup = document.createElement('div');
    titleGroup.className = 'setlist-card-title-group';

    const title = document.createElement('h3');
    title.textContent = sl.name;

    const visBadge = document.createElement('span');
    visBadge.className = `vis-badge ${sl.visibility === 'public' ? 'vis-public' : 'vis-private'}`;
    visBadge.textContent = sl.visibility === 'public' ? 'Público' : 'Privado';

    titleGroup.appendChild(title);
    titleGroup.appendChild(visBadge);

    if (isInvited) {
      const sharedBadge = document.createElement('span');
      sharedBadge.className = 'vis-badge vis-shared';
      sharedBadge.textContent = 'Convidado';
      titleGroup.appendChild(sharedBadge);
    }

    header.appendChild(titleGroup);

    if (editable) {
      const cardActions = document.createElement('div');
      cardActions.className = 'setlist-card-actions';

      const btnToggleVis = document.createElement('button');
      btnToggleVis.type = 'button';
      btnToggleVis.className = 'btn-small';
      btnToggleVis.textContent = sl.visibility === 'public' ? 'Tornar Privado' : 'Tornar Público';
      btnToggleVis.addEventListener('click', async () => {
        sl.visibility = sl.visibility === 'public' ? 'private' : 'public';
        await updateSetlistInCloud(sl);
        renderSetlists();
      });

      const btnDelSetlist = document.createElement('button');
      btnDelSetlist.type = 'button';
      btnDelSetlist.className = 'btn-small btn-outline-danger';
      btnDelSetlist.textContent = 'Excluir';
      btnDelSetlist.addEventListener('click', async () => {
        if (!confirm(`Excluir o setlist "${sl.name}"?`)) return;
        const ok = await deleteSetlistInCloud(sl.id);
        if (!ok) return;
        setlistsLibrary = setlistsLibrary.filter((item) => item.id !== sl.id);
        renderSetlists();
      });

      cardActions.appendChild(btnToggleVis);
      cardActions.appendChild(btnDelSetlist);
      header.appendChild(cardActions);
    }

    const chipsWrap = document.createElement('div');
    chipsWrap.className = 'setlist-songs-chips';

    if (sl.songIds.length === 0) {
      const hint = document.createElement('span');
      hint.className = 'form-hint';
      hint.textContent = 'Nenhuma música adicionada neste setlist.';
      chipsWrap.appendChild(hint);
    } else {
      sl.songIds.forEach((sid) => {
        const songObj = songsLibrary.find((s) => s.id === sid);
        if (!songObj) return;

        const chip = document.createElement('div');
        chip.className = 'setlist-song-chip';

        const label = document.createElement('span');
        label.textContent = `${songObj.title} (${songObj.key || 'C'})`;
        chip.addEventListener('click', () => openSongView(songObj.id, false));

        chip.appendChild(label);

        if (editable) {
          const delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'setlist-chip-del';
          delBtn.textContent = '✕';
          delBtn.title = 'Remover do setlist';
          delBtn.addEventListener('click', async (e) => {
            e.stopPropagation();
            sl.songIds = sl.songIds.filter((id) => id !== sid);
            await updateSetlistInCloud(sl);
            renderSetlists();
          });
          chip.appendChild(delBtn);
        }

        chipsWrap.appendChild(chip);
      });
    }

    card.appendChild(header);
    card.appendChild(chipsWrap);

    if (editable) {
      // Adicionar cifra ao setlist
      const addRow = document.createElement('div');
      addRow.className = 'setlist-add-song-row';

      const select = document.createElement('select');
      songsLibrary.forEach((s) => {
        const opt = document.createElement('option');
        opt.value = s.id;
        opt.textContent = s.title;
        select.appendChild(opt);
      });

      const addBtn = document.createElement('button');
      addBtn.type = 'button';
      addBtn.className = 'btn-small';
      addBtn.textContent = '+ Adicionar cifra';
      addBtn.addEventListener('click', async () => {
        const chosenId = select.value;
        if (chosenId && !sl.songIds.includes(chosenId)) {
          sl.songIds.push(chosenId);
          await updateSetlistInCloud(sl);
          renderSetlists();
        }
      });

      addRow.appendChild(select);
      addRow.appendChild(addBtn);
      card.appendChild(addRow);

      // Convites de outros usuários por e-mail
      const invitesBox = document.createElement('div');
      invitesBox.className = 'setlist-invites-box';

      const invitesLabel = document.createElement('span');
      invitesLabel.className = 'setlist-invites-label';
      invitesLabel.textContent = 'Convidados (acesso para visualizar e tocar):';
      invitesBox.appendChild(invitesLabel);

      if (sl.invitedEmails.length > 0) {
        const inviteChips = document.createElement('div');
        inviteChips.className = 'setlist-songs-chips';
        sl.invitedEmails.forEach((email) => {
          const invChip = document.createElement('div');
          invChip.className = 'setlist-song-chip';

          const invText = document.createElement('span');
          invText.textContent = email;

          const invDel = document.createElement('button');
          invDel.type = 'button';
          invDel.className = 'setlist-chip-del';
          invDel.textContent = '✕';
          invDel.title = 'Remover convite';
          invDel.addEventListener('click', async () => {
            sl.invitedEmails = sl.invitedEmails.filter((em) => em !== email);
            await updateSetlistInCloud(sl);
            renderSetlists();
          });

          invChip.appendChild(invText);
          invChip.appendChild(invDel);
          inviteChips.appendChild(invChip);
        });
        invitesBox.appendChild(inviteChips);
      }

      const inviteRow = document.createElement('form');
      inviteRow.className = 'setlist-invite-row';

      const inviteInput = document.createElement('input');
      inviteInput.type = 'email';
      inviteInput.placeholder = 'Convidar por e-mail...';
      inviteInput.setAttribute('aria-label', 'Convidar usuário por e-mail');

      const inviteBtn = document.createElement('button');
      inviteBtn.type = 'submit';
      inviteBtn.className = 'btn-small';
      inviteBtn.textContent = '+ Convidar';

      inviteRow.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = inviteInput.value.trim().toLowerCase();
        if (!email || !email.includes('@')) return;
        if (!sl.invitedEmails.includes(email)) {
          sl.invitedEmails.push(email);
          await updateSetlistInCloud(sl);
          renderSetlists();
        }
        inviteInput.value = '';
      });

      inviteRow.appendChild(inviteInput);
      inviteRow.appendChild(inviteBtn);
      invitesBox.appendChild(inviteRow);
      card.appendChild(invitesBox);
    }

    homeSetlistsList.appendChild(card);
  });
}

// Eventos da Página Inicial
tabMySongs.addEventListener('click', () => switchHomeTab('songs'));
tabSetlists.addEventListener('click', () => switchHomeTab('setlists'));
btnHomeNewSong.addEventListener('click', createNewSongInline);
btnBackHome.addEventListener('click', showHomeView);

homeSearchInput.addEventListener('input', renderHomeSongsList);
document.querySelectorAll('.home-filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    homeActiveFilter = btn.dataset.filter || 'all';
    document.querySelectorAll('.home-filter-btn').forEach((b) => {
      b.classList.toggle('active', b === btn);
    });
    renderHomeSongsList();
  });
});

btnHomeNewSetlist.addEventListener('click', () => {
  if (isGuestUser()) return;
  setlistCreateBox.classList.remove('hidden');
  setlistNameInput.value = '';
  setlistVisibilitySelect.value = 'private';
  setlistNameInput.focus();
});

btnCancelNewSetlist.addEventListener('click', () => {
  setlistCreateBox.classList.add('hidden');
});

btnSaveNewSetlist.addEventListener('click', async () => {
  if (isGuestUser()) return;
  const name = setlistNameInput.value.trim();
  if (!name) return;

  const created = await createSetlistInCloud({
    name,
    visibility: setlistVisibilitySelect.value || 'private',
    songIds: []
  });
  if (!created) return;

  setlistsLibrary.unshift(created);
  setlistCreateBox.classList.add('hidden');
  renderSetlists();
});

// ----------------------------------------------------------------------------
// 11. BOTÃO & POPOVER "SETLIST" NA PÁGINA DE PLAY
// ----------------------------------------------------------------------------
function updateSetlistButtonState() {
  if (!currentSong) return;
  const count = setlistsLibrary.filter((sl) => sl.songIds.includes(currentSong.id)).length;
  btnSetlistPopover.classList.toggle('has-setlists', count > 0);
  btnSetlistLabel.textContent = count > 0 ? `Setlist (${count})` : 'Setlist';
}

function renderSetlistPopover() {
  setlistPopoverList.innerHTML = '';
  const editableSetlists = setlistsLibrary.filter(canEditSetlist);

  if (editableSetlists.length === 0) {
    const hint = document.createElement('span');
    hint.className = 'form-hint';
    hint.textContent = 'Crie um setlist abaixo para adicionar esta cifra.';
    setlistPopoverList.appendChild(hint);
    return;
  }

  editableSetlists.forEach((sl) => {
    const label = document.createElement('label');
    label.className = 'setlist-popover-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = sl.songIds.includes(currentSong.id);
    checkbox.addEventListener('change', async () => {
      if (checkbox.checked) {
        if (!sl.songIds.includes(currentSong.id)) {
          sl.songIds.push(currentSong.id);
        }
      } else {
        sl.songIds = sl.songIds.filter((id) => id !== currentSong.id);
      }
      await updateSetlistInCloud(sl);
      updateSetlistButtonState();
    });

    const text = document.createElement('span');
    text.textContent = sl.name;

    label.appendChild(checkbox);
    label.appendChild(text);
    setlistPopoverList.appendChild(label);
  });
}

function openSetlistPopover() {
  if (isGuestUser()) return;
  renderSetlistPopover();
  setlistPopover.classList.remove('hidden');
  btnSetlistPopover.setAttribute('aria-expanded', 'true');
}

function closeSetlistPopover() {
  setlistPopover.classList.add('hidden');
  btnSetlistPopover.setAttribute('aria-expanded', 'false');
}

btnSetlistPopover.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = !setlistPopover.classList.contains('hidden');
  if (isOpen) closeSetlistPopover();
  else openSetlistPopover();
});

setlistPopover.addEventListener('click', (e) => {
  e.stopPropagation();
});

document.addEventListener('click', () => {
  if (!setlistPopover.classList.contains('hidden')) {
    closeSetlistPopover();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !setlistPopover.classList.contains('hidden')) {
    closeSetlistPopover();
  }
});

setlistQuickCreateForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (isGuestUser()) return;
  const name = setlistQuickNameInput.value.trim();
  if (!name) return;

  const created = await createSetlistInCloud({
    name,
    visibility: setlistQuickVisSelect.value || 'private',
    songIds: [currentSong.id]
  });
  if (!created) return;

  setlistsLibrary.unshift(created);
  setlistQuickNameInput.value = '';
  updateSetlistButtonState();
  renderSetlistPopover();
});

// ----------------------------------------------------------------------------
// 12. SISTEMA DE AUTENTICAÇÃO (SUPABASE AUTH + MODO CONVIDADO)
// ----------------------------------------------------------------------------
let appInitialized = false;
let isPasswordRecoveryPending = false;

function getAuthRedirectUrl() {
  return window.location.protocol.startsWith('http')
    ? `${window.location.origin}${window.location.pathname}`
    : undefined;
}

function showAuthMessage(el, msg) {
  if (!msg) {
    el.textContent = '';
    el.classList.add('hidden');
  } else {
    el.textContent = msg;
    el.classList.remove('hidden');
  }
}

function openChangePasswordModal(isRecovery = false) {
  if (isGuestUser()) return;
  changePwdModalTitle.textContent = isRecovery ? 'Definir nova senha' : 'Alterar senha';
  changePwdModalDesc.textContent = isRecovery
    ? 'Link de recuperação confirmado. Digite sua nova senha abaixo (mínimo 6 caracteres).'
    : 'Digite sua nova senha de acesso (mínimo 6 caracteres).';
  newPasswordInput.value = '';
  confirmNewPasswordInput.value = '';
  showAuthMessage(changePwdErrorMsg, '');
  showAuthMessage(changePwdSuccessMsg, '');
  btnSaveNewPwd.disabled = false;
  btnSaveNewPwd.textContent = 'Salvar nova senha';
  changePasswordModal.classList.remove('hidden');
  setTimeout(() => newPasswordInput.focus(), 40);
}

function closeChangePasswordModal() {
  changePasswordModal.classList.add('hidden');
  newPasswordInput.value = '';
  confirmNewPasswordInput.value = '';
  showAuthMessage(changePwdErrorMsg, '');
  showAuthMessage(changePwdSuccessMsg, '');
}

function switchAuthTab(mode) {
  const isLogin = mode === 'login';
  const isRegister = mode === 'register';
  const isForgot = mode === 'forgot';
  tabAuthLogin.classList.toggle('active', isLogin);
  tabAuthRegister.classList.toggle('active', isRegister);
  loginForm.classList.toggle('hidden', !isLogin);
  registerForm.classList.toggle('hidden', !isRegister);
  forgotPasswordForm.classList.toggle('hidden', !isForgot);
  showAuthMessage(loginErrorMsg, '');
  showAuthMessage(registerErrorMsg, '');
  showAuthMessage(registerSuccessMsg, '');
  showAuthMessage(forgotErrorMsg, '');
  showAuthMessage(forgotSuccessMsg, '');
  if (isForgot && loginEmailInput.value.trim()) {
    forgotEmailInput.value = loginEmailInput.value.trim();
  }
}

function showAuthView() {
  if (isPlaying) stopPlayback(false);
  if (isEditMode) exitEditMode();
  closeYoutubePlayer();
  closeSetlistPopover();
  closeChangePasswordModal();

  authView.classList.remove('hidden');
  homeView.classList.add('hidden');
  songView.classList.add('hidden');
  controlsBar.classList.add('hidden');
  document.body.classList.add('is-home');

  loginPasswordInput.value = '';
  regPasswordInput.value = '';
  regConfirmInput.value = '';
  forgotEmailInput.value = '';
  switchAuthTab('login');
}

async function enterWithUser(user) {
  currentUser = user;

  const displayName = (user.name || user.email || 'Convidado').trim();
  userAvatarBadge.textContent = displayName.charAt(0).toUpperCase() || 'C';
  if (user.isGuest) {
    userGreeting.textContent = 'Convidado (somente leitura)';
  } else if (isAdminUser()) {
    userGreeting.textContent = `Admin • Olá, ${displayName}`;
  } else {
    userGreeting.textContent = `Olá, ${displayName}`;
  }

  await fetchCloudLibrary();
  setBpm(currentSong.bpm || 120);
  updateAccessUI();
  showHomeView();
}

function mapSupabaseAuthUser(sbUser) {
  const email = (sbUser.email || '').toLowerCase();
  const metaName = sbUser.user_metadata && sbUser.user_metadata.name;
  const fallbackName = email ? email.split('@')[0] : 'Usuário';
  return {
    id: sbUser.id,
    name: metaName || fallbackName,
    email,
    isGuest: false
  };
}

async function logoutUser() {
  await flushPendingSongSync();
  if (!isGuestUser()) {
    await supabaseClient.auth.signOut();
  }
  currentUser = null;
  songsLibrary = [];
  setlistsLibrary = [];
  showAuthView();
}

tabAuthLogin.addEventListener('click', () => switchAuthTab('login'));
tabAuthRegister.addEventListener('click', () => switchAuthTab('register'));

btnToggleLoginPwd.addEventListener('click', () => {
  const isPwd = loginPasswordInput.type === 'password';
  loginPasswordInput.type = isPwd ? 'text' : 'password';
  btnToggleLoginPwd.textContent = isPwd ? 'Ocultar' : 'Mostrar';
});

loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  showAuthMessage(loginErrorMsg, '');

  const email = loginEmailInput.value.trim().toLowerCase();
  const password = loginPasswordInput.value;
  if (!email || !password) {
    showAuthMessage(loginErrorMsg, 'Preencha e-mail e senha.');
    return;
  }

  btnLoginSubmit.disabled = true;
  btnLoginSubmit.textContent = 'Entrando...';

  const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });

  btnLoginSubmit.disabled = false;
  btnLoginSubmit.textContent = 'Entrar';

  if (error) {
    if (error.message && error.message.toLowerCase().includes('email not confirmed')) {
      showAuthMessage(loginErrorMsg, 'Confirme seu e-mail antes de entrar (verifique sua caixa de entrada ou spam).');
    } else {
      showAuthMessage(loginErrorMsg, 'E-mail ou senha inválidos.');
    }
    return;
  }

  if (data && data.user) {
    await enterWithUser(mapSupabaseAuthUser(data.user));
  }
});

registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  showAuthMessage(registerErrorMsg, '');
  showAuthMessage(registerSuccessMsg, '');

  const name = regNameInput.value.trim();
  const email = regEmailInput.value.trim().toLowerCase();
  const password = regPasswordInput.value;
  const confirmPwd = regConfirmInput.value;

  if (!name || !email) {
    showAuthMessage(registerErrorMsg, 'Informe seu nome e e-mail.');
    return;
  }
  if (password.length < 6) {
    showAuthMessage(registerErrorMsg, 'A senha deve ter pelo menos 6 caracteres.');
    return;
  }
  if (password !== confirmPwd) {
    showAuthMessage(registerErrorMsg, 'As senhas não coincidem.');
    regConfirmInput.focus();
    return;
  }

  btnRegisterSubmit.disabled = true;
  btnRegisterSubmit.textContent = 'Criando...';

  const redirectTo = getAuthRedirectUrl();

  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: {
      data: { name },
      emailRedirectTo: redirectTo
    }
  });

  btnRegisterSubmit.disabled = false;
  btnRegisterSubmit.textContent = 'Criar conta';

  if (error) {
    showAuthMessage(registerErrorMsg, error.message || 'Erro ao criar conta.');
    return;
  }

  if (data && data.session && data.user) {
    await enterWithUser(mapSupabaseAuthUser(data.user));
  } else {
    showAuthMessage(
      registerSuccessMsg,
      'Conta criada! Enviamos um link de confirmação para o seu e-mail. Confirme e depois entre na aba Entrar.'
    );
    regPasswordInput.value = '';
    regConfirmInput.value = '';
  }
});

btnForgotPassword.addEventListener('click', () => {
  switchAuthTab('forgot');
  setTimeout(() => forgotEmailInput.focus(), 40);
});

btnBackToLogin.addEventListener('click', () => {
  switchAuthTab('login');
});

forgotPasswordForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  showAuthMessage(forgotErrorMsg, '');
  showAuthMessage(forgotSuccessMsg, '');

  const email = forgotEmailInput.value.trim().toLowerCase();
  if (!email) {
    showAuthMessage(forgotErrorMsg, 'Informe o e-mail da sua conta.');
    return;
  }

  btnForgotSubmit.disabled = true;
  btnForgotSubmit.textContent = 'Enviando...';

  const redirectTo = getAuthRedirectUrl();
  const { error } = await supabaseClient.auth.resetPasswordForEmail(
    email,
    redirectTo ? { redirectTo } : undefined
  );

  btnForgotSubmit.disabled = false;
  btnForgotSubmit.textContent = 'Enviar link de redefinição';

  if (error) {
    showAuthMessage(forgotErrorMsg, error.message || 'Erro ao enviar e-mail de redefinição.');
    return;
  }

  showAuthMessage(
    forgotSuccessMsg,
    'Se o e-mail estiver cadastrado, enviamos um link para você redefinir sua senha (verifique também o spam).'
  );
});

btnChangePassword.addEventListener('click', () => {
  openChangePasswordModal(false);
});

btnCancelChangePwd.addEventListener('click', closeChangePasswordModal);

changePasswordModal.addEventListener('click', (e) => {
  if (e.target === changePasswordModal) {
    closeChangePasswordModal();
  }
});

changePasswordForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  showAuthMessage(changePwdErrorMsg, '');
  showAuthMessage(changePwdSuccessMsg, '');

  const newPassword = newPasswordInput.value;
  const confirmPwd = confirmNewPasswordInput.value;

  if (newPassword.length < 6) {
    showAuthMessage(changePwdErrorMsg, 'A nova senha deve ter pelo menos 6 caracteres.');
    return;
  }
  if (newPassword !== confirmPwd) {
    showAuthMessage(changePwdErrorMsg, 'As senhas não coincidem.');
    confirmNewPasswordInput.focus();
    return;
  }

  btnSaveNewPwd.disabled = true;
  btnSaveNewPwd.textContent = 'Salvando...';

  const { error } = await supabaseClient.auth.updateUser({ password: newPassword });

  btnSaveNewPwd.disabled = false;
  btnSaveNewPwd.textContent = 'Salvar nova senha';

  if (error) {
    showAuthMessage(changePwdErrorMsg, error.message || 'Não foi possível alterar a senha.');
    return;
  }

  isPasswordRecoveryPending = false;
  showAuthMessage(changePwdSuccessMsg, 'Senha alterada com sucesso!');
  newPasswordInput.value = '';
  confirmNewPasswordInput.value = '';
  setTimeout(() => {
    closeChangePasswordModal();
  }, 1100);
});

btnGuestLogin.addEventListener('click', async () => {
  btnGuestLogin.disabled = true;
  await supabaseClient.auth.signOut();
  await enterWithUser({ id: 'guest', name: 'Convidado', email: '', isGuest: true });
  btnGuestLogin.disabled = false;
});

btnLogout.addEventListener('click', logoutUser);

supabaseClient.auth.onAuthStateChange(async (event, session) => {
  if (event === 'PASSWORD_RECOVERY') {
    isPasswordRecoveryPending = true;
    if (appInitialized && session && session.user) {
      if (!currentUser || currentUser.isGuest || currentUser.id !== session.user.id) {
        await enterWithUser(mapSupabaseAuthUser(session.user));
      }
      openChangePasswordModal(true);
    }
  }
});

// Inicialização: verifica sessão ativa no Supabase Auth
async function initApp() {
  const { data, error } = await supabaseClient.auth.getSession();
  if (!error && data && data.session && data.session.user) {
    await enterWithUser(mapSupabaseAuthUser(data.session.user));
    if (isPasswordRecoveryPending) {
      openChangePasswordModal(true);
    }
  } else {
    showAuthView();
  }
  appInitialized = true;
}

initApp();
