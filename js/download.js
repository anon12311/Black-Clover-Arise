/* Downloads Page (download.html) - Supports all 7 languages */
(function () {
  const I = window.ARISE_I18N;
  const U = window.ARISE_UI;

  const APK_URL = "https://cdn.blackcloverarise.com/cn/apk/BlackCloverARISE-v10.apk";
  const PC_URL = "https://cdn.blackcloverarise.com/cn/pc/BlackCloverARISE-PC-v20261224b.zip";

  const COPY = {
    en: {
      eyebrow: "Supporter Early Access",
      title: "Download Black Clover: Arise",
      lead: "Updated 24/12/2026, 12:00 BRT. Pick Android APK or the PC Launcher below and follow the clean install steps.",
      warn: "Early access notice: please do not share these links publicly before Dec 25.",
      androidTitle: "Android APK",
      androidVer: "v10",
      androidMeta: "No root, no PC required · ~8 GB download · Keep 15 GB free",
      androidBtn: "Download Android APK (v10)",
      androidStepsTitle: "Install Instructions",
      androidSteps: [
        "<b>Do a clean install:</b> if you have the old game, <b>uninstall it first</b>. Installing over it can cause errors.",
        "Download the <code>.apk</code> on your phone (<b>no root, no PC</b>) and allow <b>Install unknown apps</b> if asked.",
        "Open the game, pick <b>Spade</b> or <b>Clover</b>, and create your account. Both servers start from zero, so old accounts do not work here.",
        "Allow the permissions it asks for the first time. If you deny them, the game closes.",
      ],
      androidNotes: [
        "The game downloads about 8 GB on the first run (1.1 GB, then 6.7 GB). Use Wi-Fi and keep 15 GB free.",
        "<b>\"Patch download error\" or lost connection?</b> Close the app completely and open it again. It keeps the files you already have.",
      ],
      pcTitle: "PC Launcher",
      pcVer: "v20261224b",
      pcMeta: "MuMu Player 12 & LDPlayer 9",
      pcBtn: "Download PC Launcher (.zip)",
      pcStepsTitle: "Install Instructions",
      pcSteps: [
        "<b>Do a clean install:</b> uninstall the old game <b>inside the emulator</b> and delete the old launcher folder.",
        "Download the <code>.zip</code> and extract the <b>whole folder</b> to a new place. Do not run it from inside the <code>.zip</code>.",
        "<b>One-time emulator setup:</b><ul class='dl-sublist'><li><b>MuMu Player 12:</b> Settings &rarr; enable <b>Root</b>, <b>Writeable system disk</b>, and <b>ADB local</b>, then restart it.</li><li><b>LDPlayer 9:</b> Settings &rarr; Other &rarr; enable <b>Root permission</b> and <b>ADB debugging (Open local connection)</b>, then restart it.</li></ul>",
        "Run <code>Black Clover ARISE.exe</code>, pick <b>Spade</b> or <b>Clover</b>, create your account, and click <b>PLAY</b>.",
      ],
      pcNotes: [
        "<b>LDPlayer 9 freezing on the opening logo?</b> That is fixed in this version.",
      ],
    },
    pt: {
      eyebrow: "Acesso Antecipado para Apoiadores",
      title: "Baixar Black Clover: Arise",
      lead: "Atualizado em 24/12/2026, 12:00 BRT. Escolha o APK Android ou o Launcher de PC abaixo e siga os passos de instalação limpa.",
      warn: "Aviso de acesso antecipado: não compartilhe estes links publicamente antes de 25 de dez.",
      androidTitle: "APK Android",
      androidVer: "v10",
      androidMeta: "Sem root e sem PC · ~8 GB na primeira execução · Deixe 15 GB livres",
      androidBtn: "Baixar APK Android (v10)",
      androidStepsTitle: "Instruções de Instalação",
      androidSteps: [
        "<b>Faça uma instalação do zero:</b> se você tem o jogo antigo, <b>desinstale antes</b>. Instalar por cima pode dar erro.",
        "Baixe o <code>.apk</code> no celular (<b>sem root e sem PC</b>) e autorize <b>Instalar apps desconhecidos</b> se pedir.",
        "Abra o jogo, escolha <b>Spade</b> ou <b>Clover</b> e crie sua conta. Os dois servidores começam do zero, então a conta antiga não entra aqui.",
        "Aceite as permissões que ele pedir na primeira vez. Se negar, o jogo fecha.",
      ],
      androidNotes: [
        "O jogo baixa uns 8 GB na primeira vez (1,1 GB e depois 6,7 GB). Use Wi-Fi e deixe 15 GB livres.",
        "<b>\"Patch download error\" ou caiu a conexão?</b> Feche o app por completo e abra de novo. Ele aproveita o que já baixou.",
      ],
      pcTitle: "Launcher de PC",
      pcVer: "v20261224b",
      pcMeta: "MuMu Player 12 e LDPlayer 9",
      pcBtn: "Baixar Launcher de PC (.zip)",
      pcStepsTitle: "Instruções de Instalação",
      pcSteps: [
        "<b>Faça uma instalação do zero:</b> desinstale o jogo antigo <b>dentro do emulador</b> e apague a pasta do launcher antigo.",
        "Baixe o <code>.zip</code> e extraia a <b>pasta inteira</b> num lugar novo. Não abra de dentro do <code>.zip</code>.",
        "<b>Configuração única do emulador:</b><ul class='dl-sublist'><li><b>MuMu Player 12:</b> Configurações &rarr; ative <b>Root</b>, <b>Disco do sistema gravável</b> e <b>ADB local</b>, depois reinicie.</li><li><b>LDPlayer 9:</b> Configurações &rarr; Outro &rarr; ative <b>Permissão de Root</b> e <b>Depuração ADB (Abrir conexão local)</b>, depois reinicie.</li></ul>",
        "Execute <code>Black Clover ARISE.exe</code>, escolha <b>Spade</b> ou <b>Clover</b>, crie sua conta e clique em <b>PLAY</b>.",
      ],
      pcNotes: [
        "<b>LDPlayer 9 travando no logo de abertura?</b> Isso foi corrigido nesta versão.",
      ],
    },
    fr: {
      eyebrow: "Accès Anticipé Supporters",
      title: "Télécharger Black Clover: Arise",
      lead: "Mis à jour le 24/12/2026, 12:00 BRT. Choisissez l'APK Android ou le Launcher PC ci-dessous et suivez l'installation propre.",
      warn: "Accès anticipé : merci de ne pas partager ces liens publiquement avant le 25 déc.",
      androidTitle: "APK Android",
      androidVer: "v10",
      androidMeta: "Sans root ni PC · ~8 Go au lancement · 15 Go libres conseillés",
      androidBtn: "Télécharger l'APK Android (v10)",
      androidStepsTitle: "Instructions d'installation",
      androidSteps: [
        "<b>Faites une installation propre :</b> si vous avez l'ancien jeu, <b>désinstallez-le d'abord</b>.",
        "Téléchargez le <code>.apk</code> sur votre téléphone (<b>sans root, sans PC</b>) et autorisez <b>Sources inconnues</b> si demandé.",
        "Ouvrez le jeu, choisissez <b>Spade</b> ou <b>Clover</b> et créez votre compte. Les deux serveurs repartent de zéro.",
        "Acceptez les autorisations au premier lancement. Si vous refusez, le jeu se ferme.",
      ],
      androidNotes: [
        "Le jeu télécharge environ 8 Go au premier lancement (1,1 Go puis 6,7 Go). Utilisez le Wi-Fi et gardez 15 Go libres.",
        "<b>« Patch download error » ou perte de connexion ?</b> Fermez l'app complètement et rouvrez-la. Elle conserve les fichiers déjà téléchargés.",
      ],
      pcTitle: "Launcher PC",
      pcVer: "v20261224b",
      pcMeta: "MuMu Player 12 & LDPlayer 9",
      pcBtn: "Télécharger le Launcher PC (.zip)",
      pcStepsTitle: "Instructions d'installation",
      pcSteps: [
        "<b>Faites une installation propre :</b> désinstallez l'ancien jeu <b>dans l'émulateur</b> et supprimez l'ancien dossier du launcher.",
        "Téléchargez le <code>.zip</code> et extrayez <b>tout le dossier</b> dans un nouvel emplacement. Ne le lancez pas depuis le <code>.zip</code>.",
        "<b>Réglage unique de l'émulateur :</b><ul class='dl-sublist'><li><b>MuMu Player 12 :</b> Paramètres &rarr; activez <b>Root</b>, <b>Writeable system disk</b> et <b>ADB local</b>, puis redémarrez.</li><li><b>LDPlayer 9 :</b> Paramètres &rarr; Autre &rarr; activez <b>Root permission</b> et <b>ADB debugging (Open local connection)</b>, puis redémarrez.</li></ul>",
        "Lancez <code>Black Clover ARISE.exe</code>, choisissez <b>Spade</b> ou <b>Clover</b>, créez votre compte et cliquez sur <b>PLAY</b>.",
      ],
      pcNotes: [
        "<b>LDPlayer 9 figé sur le logo d'ouverture ?</b> C'est corrigé dans cette version.",
      ],
    },
    es: {
      eyebrow: "Acceso Anticipado para Supporters",
      title: "Descargar Black Clover: Arise",
      lead: "Actualizado el 24/12/2026, 12:00 BRT. Elige el APK de Android o el Launcher de PC abajo y sigue la instalación limpia.",
      warn: "Aviso de acceso anticipado: por favor no compartas estos enlaces públicamente antes del 25 de dic.",
      androidTitle: "APK Android",
      androidVer: "v10",
      androidMeta: "Sin root ni PC · ~8 GB al abrir · Deja 15 GB libres",
      androidBtn: "Descargar APK Android (v10)",
      androidStepsTitle: "Instrucciones de Instalación",
      androidSteps: [
        "<b>Haz una instalación limpia:</b> si tienes el juego antiguo, <b>desinstálalo primero</b>. Instalar encima puede causar errores.",
        "Descarga el <code>.apk</code> en tu móvil (<b>sin root, sin PC</b>) y permite <b>Instalar apps desconocidas</b> si lo pide.",
        "Abre el juego, elige <b>Spade</b> o <b>Clover</b> y crea tu cuenta. Ambos servidores empiezan de cero, así que las cuentas antiguas no funcionan aquí.",
        "Acepta los permisos la primera vez. Si los rechazas, el juego se cierra.",
      ],
      androidNotes: [
        "El juego descarga unos 8 GB la primera vez (1,1 GB y luego 6,7 GB). Usa Wi-Fi y deja 15 GB libres.",
        "<b>¿\"Patch download error\" o se perdió la conexión?</b> Cierra la app por completo y ábrela de nuevo. Conserva lo ya descargado.",
      ],
      pcTitle: "Launcher de PC",
      pcVer: "v20261224b",
      pcMeta: "MuMu Player 12 y LDPlayer 9",
      pcBtn: "Descargar Launcher de PC (.zip)",
      pcStepsTitle: "Instrucciones de Instalación",
      pcSteps: [
        "<b>Haz una instalación limpia:</b> desinstala el juego antiguo <b>dentro del emulador</b> y borra la carpeta del launcher antiguo.",
        "Descarga el <code>.zip</code> y extrae <b>toda la carpeta</b> en una ubicación nueva. No lo ejecutes desde dentro del <code>.zip</code>.",
        "<b>Configuración única del emulador:</b><ul class='dl-sublist'><li><b>MuMu Player 12:</b> Ajustes &rarr; activa <b>Root</b>, <b>Writeable system disk</b> y <b>ADB local</b>, luego reinícialo.</li><li><b>LDPlayer 9:</b> Ajustes &rarr; Otro &rarr; activa <b>Root permission</b> y <b>ADB debugging (Open local connection)</b>, luego reinícialo.</li></ul>",
        "Ejecuta <code>Black Clover ARISE.exe</code>, elige <b>Spade</b> o <b>Clover</b>, crea tu cuenta y haz clic en <b>PLAY</b>.",
      ],
      pcNotes: [
        "<b>¿LDPlayer 9 se congela en el logo inicial?</b> Eso está corregido en esta versión.",
      ],
    },
    th: {
      eyebrow: "ลิงก์ล่วงหน้าสำหรับผู้สนับสนุน",
      title: "ดาวน์โหลด Black Clover: Arise",
      lead: "อัปเดต 24/12/2026, 12:00 BRT เลือกไฟล์ Android APK หรือ PC Launcher ด้านล่างและทำตามขั้นตอนติดตั้งแบบสะอาด",
      warn: "แจ้งเตือน: กรุณาอย่าแชร์ลิงก์เหล่านี้สู่สาธารณะก่อนวันที่ 25 ธ.ค.",
      androidTitle: "Android APK",
      androidVer: "v10",
      androidMeta: "ไม่ต้องรูท ไม่ต้องใช้ PC · โหลดเพิ่ม ~8 GB · เหลือพื้นที่ 15 GB",
      androidBtn: "ดาวน์โหลด Android APK (v10)",
      androidStepsTitle: "วิธีติดตั้ง",
      androidSteps: [
        "<b>ติดตั้งใหม่แบบสะอาด:</b> หากมีเกมเก่าอยู่ให้ <b>ถอนการติดตั้งก่อน</b> การลงทับอาจทำให้เกิดข้อผิดพลาด",
        "ดาวน์โหลดไฟล์ <code>.apk</code> บนมือถือ (<b>ไม่ต้องรูท ไม่ต้องใช้ PC</b>) และอนุญาต <b>ติดตั้งแอปที่ไม่รู้จัก</b> หากระบบถาม",
        "เปิดเกม เลือกเซิร์ฟเวอร์ <b>Spade</b> หรือ <b>Clover</b> แล้วสร้างบัญชีใหม่ ทั้งสองเซิร์ฟเริ่มจากศูนย์ บัญชีเก่าใช้งานไม่ได้",
        "อนุญาตสิทธิ์ที่เกมขอในครั้งแรก หากปฏิเสธเกมจะปิดตัวลง",
      ],
      androidNotes: [
        "เกมจะดาวน์โหลดประมาณ 8 GB ในครั้งแรก (1.1 GB แล้วต่อด้วย 6.7 GB) แนะนำใช้ Wi-Fi และเหลือพื้นที่ 15 GB",
        "<b>ขึ้น \"Patch download error\" หรือเน็ตหลุด?</b> ปิดแอปให้สนิทแล้วเปิดใหม่ ไฟล์ที่โหลดไปแล้วจะยังอยู่",
      ],
      pcTitle: "PC Launcher",
      pcVer: "v20261224b",
      pcMeta: "MuMu Player 12 และ LDPlayer 9",
      pcBtn: "ดาวน์โหลด PC Launcher (.zip)",
      pcStepsTitle: "วิธีติดตั้ง",
      pcSteps: [
        "<b>ติดตั้งใหม่แบบสะอาด:</b> ถอนการติดตั้งเกมเก่า <b>ภายในอีมูเลเตอร์</b> และลบโฟลเดอร์ลันเชอร์เก่าออก",
        "ดาวน์โหลด <code>.zip</code> แล้วแตกไฟล์ <b>ทั้งโฟลเดอร์</b> ไปยังที่ใหม่ ห้ามเปิดรันจากในไฟล์ <code>.zip</code>",
        "<b>ตั้งค่าอีมูเลเตอร์ครั้งเดียว:</b><ul class='dl-sublist'><li><b>MuMu Player 12:</b> Settings &rarr; เปิด <b>Root</b>, <b>Writeable system disk</b> และ <b>ADB local</b> แล้วรีสตาร์ต</li><li><b>LDPlayer 9:</b> Settings &rarr; Other &rarr; เปิด <b>Root permission</b> และ <b>ADB debugging (Open local connection)</b> แล้วรีสตาร์ต</li></ul>",
        "รันไฟล์ <code>Black Clover ARISE.exe</code> เลือก <b>Spade</b> หรือ <b>Clover</b> สร้างบัญชีแล้วกด <b>PLAY</b>",
      ],
      pcNotes: [
        "<b>LDPlayer 9 ค้างที่โลโก้เปิดเกม?</b> แก้ไขเรียบร้อยแล้วในเวอร์ชันนี้",
      ],
    },
    id: {
      eyebrow: "Akses Awal Supporter",
      title: "Unduh Black Clover: Arise",
      lead: "Diperbarui 24/12/2026, 12:00 BRT. Pilih Android APK atau PC Launcher di bawah dan ikuti langkah instalasi bersih.",
      warn: "Peringatan akses awal: mohon jangan bagikan tautan ini ke publik sebelum 25 Des.",
      androidTitle: "Android APK",
      androidVer: "v10",
      androidMeta: "Tanpa root, tanpa PC · ~8 GB unduhan · Sisakan 15 GB kosong",
      androidBtn: "Unduh Android APK (v10)",
      androidStepsTitle: "Langkah Instalasi",
      androidSteps: [
        "<b>Instal bersih:</b> jika ada game versi lama, <b>uninstall dulu</b>. Menimpa instalasi lama bisa menyebabkan error.",
        "Unduh <code>.apk</code> di HP (<b>tanpa root, tanpa PC</b>) dan izinkan <b>Instal aplikasi tidak dikenal</b> jika diminta.",
        "Buka game, pilih server <b>Spade</b> atau <b>Clover</b>, lalu buat akun baru. Kedua server mulai dari nol sehingga akun lama tidak berlaku.",
        "Izinkan semua permission saat pertama dibuka. Jika ditolak, game akan tertutup.",
      ],
      androidNotes: [
        "Game mengunduh sekitar 8 GB saat pertama dijalankan (1.1 GB lalu 6.7 GB). Gunakan Wi-Fi dan sisakan 15 GB.",
        "<b>\"Patch download error\" atau koneksi terputus?</b> Tutup paksa aplikasi lalu buka kembali. File yang sudah diunduh tetap tersimpan.",
      ],
      pcTitle: "PC Launcher",
      pcVer: "v20261224b",
      pcMeta: "MuMu Player 12 & LDPlayer 9",
      pcBtn: "Unduh PC Launcher (.zip)",
      pcStepsTitle: "Langkah Instalasi",
      pcSteps: [
        "<b>Instal bersih:</b> uninstall game lama <b>di dalam emulator</b> dan hapus folder launcher lama.",
        "Unduh <code>.zip</code> lalu ekstrak <b>seluruh folder</b> ke lokasi baru. Jangan jalankan langsung dari dalam <code>.zip</code>.",
        "<b>Pengaturan emulator sekali saja:</b><ul class='dl-sublist'><li><b>MuMu Player 12:</b> Settings &rarr; aktifkan <b>Root</b>, <b>Writeable system disk</b>, dan <b>ADB local</b>, lalu restart.</li><li><b>LDPlayer 9:</b> Settings &rarr; Other &rarr; aktifkan <b>Root permission</b> dan <b>ADB debugging (Open local connection)</b>, lalu restart.</li></ul>",
        "Jalankan <code>Black Clover ARISE.exe</code>, pilih <b>Spade</b> atau <b>Clover</b>, buat akun, lalu klik <b>PLAY</b>.",
      ],
      pcNotes: [
        "<b>LDPlayer 9 macet di logo pembuka?</b> Masalah ini sudah diperbaiki di versi ini.",
      ],
    },
    sa: {
      eyebrow: "وصول مبكر للداعمين",
      title: "تحميل Black Clover: Arise",
      lead: "آخر تحديث 24/12/2026 الساعة 12:00 BRT. اختر نسخة Android APK أو مشغّل PC بالأسفل واتبع خطوات التثبيت النظيف.",
      warn: "تنبيه وصول مبكر: يرجى عدم مشاركة هذه الروابط علناً قبل 25 ديسمبر.",
      androidTitle: "Android APK",
      androidVer: "v10",
      androidMeta: "بدون روت وبدون كمبيوتر · ~8 جيجابايت عند أول تشغيل · أبقِ 15 جيجابايت فارغة",
      androidBtn: "تحميل Android APK (v10)",
      androidStepsTitle: "خطوات التثبيت",
      androidSteps: [
        "<b>قم بتثبيت نظيف:</b> إذا كانت لديك النسخة القديمة، <b>احذفها أولاً</b> لأن التثبيت فوقها قد يسبب أخطاء.",
        "حمّل ملف <code>.apk</code> على هاتفك (<b>بدون روت وبدون كمبيوتر</b>) واسمح بـ <b>تثبيت التطبيقات غير المعروفة</b> إذا طُلب منك.",
        "افتح اللعبة واختر سيرفر <b>Spade</b> أو <b>Clover</b> ثم أنشئ حسابك. كلا السيرفرين يبدآن من الصفر.",
        "اسمح بالصلاحيات عند أول تشغيل؛ رفضها سيؤدي لإغلاق اللعبة.",
      ],
      androidNotes: [
        "تحمّل اللعبة حوالي 8 جيجابايت في أول تشغيل (1.1 ثم 6.7 جيجابايت). استخدم Wi-Fi واترك 15 جيجابايت فارغة.",
        "<b>هل ظهر \"Patch download error\" أو انقطع الاتصال؟</b> أغلق التطبيق بالكامل وأعد فتحه، وسيحتفظ بالملفات المحمّلة.",
      ],
      pcTitle: "مشغّل PC",
      pcVer: "v20261224b",
      pcMeta: "MuMu Player 12 و LDPlayer 9",
      pcBtn: "تحميل مشغّل PC (.zip)",
      pcStepsTitle: "خطوات التثبيت",
      pcSteps: [
        "<b>قم بتثبيت نظيف:</b> احذف اللعبة القديمة <b>داخل المحاكي</b> وامسح مجلد المشغّل القديم.",
        "حمّل ملف <code>.zip</code> وفك ضغط <b>المجلد بالكامل</b> في مكان جديد. لا تشغّله من داخل ملف <code>.zip</code>.",
        "<b>إعداد المحاكي لمرة واحدة:</b><ul class='dl-sublist'><li><b>MuMu Player 12:</b> الإعدادات &rarr; فعّل <b>Root</b> و<b>Writeable system disk</b> و<b>ADB local</b> ثم أعد التشغيل.</li><li><b>LDPlayer 9:</b> الإعدادات &rarr; أخرى &rarr; فعّل <b>Root permission</b> و<b>ADB debugging (Open local connection)</b> ثم أعد التشغيل.</li></ul>",
        "شغّل <code>Black Clover ARISE.exe</code> واختر <b>Spade</b> أو <b>Clover</b> ثم أنشئ حسابك واضغط <b>PLAY</b>.",
      ],
      pcNotes: [
        "<b>هل يتجمد LDPlayer 9 على شعار البداية؟</b> تم إصلاح ذلك في هذا الإصدار.",
      ],
    },
  };

  function renderCard({ icon, title, ver, meta, url, btnText, stepsTitle, steps, notes }) {
    return `
      <article class="dl-card">
        <div class="dl-head">
          <div class="dl-title-row">
            <span class="dl-icon" aria-hidden="true">${icon}</span>
            <div>
              <h2>${title}</h2>
              <small>${meta}</small>
            </div>
          </div>
          <span class="rarity-badge SSR">${U.esc(ver)}</span>
        </div>
        <a class="dl-btn" href="${U.esc(url)}" target="_blank" rel="noopener noreferrer">
          <span>${btnText}</span>
          <span aria-hidden="true">&rarr;</span>
        </a>
        <div class="dl-url">${U.esc(url)}</div>
        <h3 class="dl-steps-title">${stepsTitle}</h3>
        <ol class="dl-steps">${steps.map((s) => `<li>${s}</li>`).join("")}</ol>
        <ul class="dl-notes">${notes.map((n) => `<li>${n}</li>`).join("")}</ul>
      </article>
    `;
  }

  function render() {
    const lang = I.getLang();
    const c = COPY[lang] || COPY.en;
    document.getElementById("download-root").innerHTML = `
      <section class="hero" style="padding-bottom:22px">
        <div class="hero-content">
          <div class="eyebrow"><span class="eyebrow-dot"></span>${U.esc(c.eyebrow)}</div>
          <h1>${U.esc(c.title)}</h1>
          <p class="lead">${U.esc(c.lead)}</p>
          <div class="dl-warn">${U.esc(c.warn)}</div>
        </div>
      </section>
      <section class="dl-grid">
        ${renderCard({
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><rect x="6" y="2" width="12" height="20" rx="2"/><circle cx="12" cy="18" r="1"/></svg>`,
          title: c.androidTitle,
          ver: c.androidVer,
          meta: c.androidMeta,
          url: APK_URL,
          btnText: c.androidBtn,
          stepsTitle: c.androidStepsTitle,
          steps: c.androidSteps,
          notes: c.androidNotes,
        })}
        ${renderCard({
          icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="22" height="22"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
          title: c.pcTitle,
          ver: c.pcVer,
          meta: c.pcMeta,
          url: PC_URL,
          btnText: c.pcBtn,
          stepsTitle: c.pcStepsTitle,
          steps: c.pcSteps,
          notes: c.pcNotes,
        })}
      </section>
    `;
  }

  U.mountShell("download", render);
  I.ready(render);
})();
