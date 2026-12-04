/* Kênh 3 (@Sujeto264 Cel-3D) Tập 01 v2 — Thư viện Dựng Hình Điện Ảnh Liên Tục (28 shot, 0 jump cut, 0 bảng biểu đồ)
   Đặc tả:
   - Biến đổi ngoại hình Người thí nghiệm theo Ngày 1 -> 11 (xệ cơ mặt, sưng mí, tia máu mắt, môi khô nứt, rũ vai, run tay, thấm mồ hôi).
   - Chiếu sáng suy thoái theo ngày (Lighting Decay): Ngày 1 đều mềm -> Ngày 9-11 đèn dội thẳng đỉnh đầu (top-down skull shadow).
   - Cú máy X-Ray xuyên cơ thể không cắt cảnh, Match-Cut vật thể, film grain + handheld camera shake. */

window.EP01V2 = (() => {
  'use strict';

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const smooth = (a, b, x) => {
    const t = clamp01((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  };

  function celGeom(K, geom, col, { x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, pad = 0.035, cast = true, outlineColor = 0x0b1120 } = {}) {
    const m = K.outlineMesh(geom, K.toonMat(col), {
      outlineColor, thickness: 1 + pad, x, y, z, castShadow: cast
    });
    if (rx || ry || rz) m.rotation.set(rx, ry, rz);
    return m;
  }

  function celBox(K, w, h, d, col, opts = {}) {
    return celGeom(K, new K.THREE.BoxGeometry(w, h, d), col, opts);
  }

  function celCyl(K, rt, rb, h, segs, col, opts = {}) {
    return celGeom(K, new K.THREE.CylinderGeometry(rt, rb, h, segs), col, opts);
  }

  function mkPanelTex(w, h, drawFn) {
    const T = window.KAZ.THREE;
    const cv = document.createElement('canvas');
    cv.width = w;
    cv.height = h;
    const ctx = cv.getContext('2d');
    drawFn(ctx, w, h);
    const tex = new T.CanvasTexture(cv);
    tex.minFilter = T.LinearFilter;
    tex.colorSpace = T.SRGBColorSpace;
    return { tex, cv, ctx };
  }

  function mkShotConfig(m) {
    return {
      dur: m.dur,
      vignette: false,
      captionMode: 'off',
      dossier: null,
      chapterBar: {
        chapters: 7,
        active: Math.max(0, Math.min(6, Number(m.stage || 1) - 1)),
        color: Number(m.day || 1) >= 9 ? '#ef4444' : '#38bdf8',
        doneColor: '#38bdf8',
        trackBg: 'rgba(248,250,252,0.16)'
      }
    };
  }

  // Phòng khám lâm sàng thống nhất với Lighting Decay từ Ngày 1 -> Ngày 11 (zero Z-fighting & zero X-Ray slice)
  function setupDecayRoom(K, { day = 1, topDown = false, hallway = false, pitchBlack = false, noDesk = false, deskZ = 0.15, deskDepth = 1.00 } = {}) {
    const T = K.THREE;
    const dNorm = clamp01((day - 1) / 10);

    // Bảng màu bầu không khí chuyển dần từ sáng lạnh sạch (Ngày 1) -> u tối nặng nề (Ngày 11)
    const skyTop = pitchBlack ? '#020408' : (day <= 2 ? '#17253b' : day <= 5 ? '#101829' : day <= 8 ? '#0a0f1c' : '#05080f');
    const skyBot = pitchBlack ? '#03060c' : (day <= 2 ? '#2b4061' : day <= 5 ? '#1b2840' : day <= 8 ? '#11192b' : '#090e1a');
    const fogHex = pitchBlack ? 0x020408 : (day <= 2 ? 0x223450 : day <= 5 ? 0x152033 : day <= 8 ? 0x0d1424 : 0x070b14);
    const floorHex = pitchBlack ? 0x04070d : (day <= 2 ? 0x2c3b52 : day <= 5 ? 0x202b3d : 0x151c29);

    const scene = K.labOutdoor({
      skyTop,
      skyBottom: skyBot,
      fog: fogHex,
      grass: floorHex,
      grid: false
    });
    if (pitchBlack) {
      scene.traverse((o) => {
        if (o.isMesh && o.geometry && o.geometry.type === 'PlaneGeometry' && o.geometry.parameters && o.geometry.parameters.width === 400) {
          o.visible = false;
        }
      });
    }

    // Hệ thống ánh sáng suy thoái theo Ngày 1 -> 11
    const keyInt = topDown ? 3.2 : (2.25 - dNorm * 0.45);
    const hemiInt = topDown ? 0.42 : (1.42 - dNorm * 0.92);
    const rimInt = topDown ? 1.15 : (1.35 + dNorm * 0.65);

    const keyLight = new T.DirectionalLight(day <= 2 ? 0xfff8eb : (topDown ? 0xfef3c7 : 0xe2e8f0), keyInt);
    if (topDown) {
      // Đèn dội thẳng từ đỉnh đầu xuống tạo hốc mắt sâu hoắm kiểu hộp sọ
      keyLight.position.set(0.15, 7.5, 0.35);
    } else {
      keyLight.position.set(3.8 - dNorm * 2.2, 6.2 + dNorm * 1.4, 5.4 - dNorm * 3.5);
    }
    keyLight.castShadow = true;
    scene.add(keyLight);

    const hemi = new T.HemisphereLight(day <= 2 ? 0xdbeafe : 0x94a3b8, 0x1e293b, hemiInt);
    scene.add(hemi);

    const rimL = new T.DirectionalLight(day >= 6 ? 0x60a5fa : 0x93c5fd, rimInt);
    rimL.position.set(-4.8, 3.6, -4.2);
    scene.add(rimL);

    const roomGroup = new T.Group();
    if (!pitchBlack) {
      if (!hallway) {
        // Thảm phòng khám mỏng nổi rõ trên mặt phẳng y=0 của labOutdoor (tuyệt đối không đồng mức y=0)
        roomGroup.add(celBox(K, 4.6, 0.008, 3.8, day <= 2 ? 0x223047 : 0x131b29, { y: 0.006, z: -0.25, cast: false }));
      }

      const wallCol = day <= 2 ? 0x26354d : (day <= 5 ? 0x1b2638 : 0x111824);
      const trimCol = 0x0f172a;
      if (hallway) {
        roomGroup.add(celBox(K, 0.28, 4.4, 14, wallCol, { x: -2.2, y: 2.1, z: -2.5 }));
        roomGroup.add(celBox(K, 0.28, 4.4, 14, wallCol, { x: 2.2, y: 2.1, z: -2.5 }));
        roomGroup.add(celBox(K, 4.6, 4.4, 0.28, 0x0b111c, { y: 2.1, z: -9.0 }));
      } else {
        roomGroup.add(celBox(K, 12.5, 4.8, 0.28, wallCol, { y: 2.3, z: -3.2 }));
        roomGroup.add(celBox(K, 0.28, 4.8, 10.5, wallCol, { x: -4.6, y: 2.3, z: 0.2 }));
        roomGroup.add(celBox(K, 0.28, 4.8, 10.5, wallCol, { x: 4.6, y: 2.3, z: 0.2 }));
        // Nẹp tường ngang lâm sàng
        roomGroup.add(celBox(K, 12.2, 0.14, 0.08, trimCol, { y: 1.05, z: -3.02 }));
        // Cửa sổ kính mờ hành lang ở tường trái
        const winGlass = new T.Mesh(new T.PlaneGeometry(2.2, 1.45), K.glow(day <= 2 ? 0x93c5fd : 0x1e3a5f, day <= 2 ? 0.85 : 0.25));
        winGlass.position.set(-4.42, 2.05, -0.4);
        winGlass.rotation.y = Math.PI / 2;
        roomGroup.add(winGlass);
      }
    }
    scene.add(roomGroup);

    // Bàn khám gỗ + ghế thí nghiệm (nếu là phòng thí nghiệm)
    let deskGroup = null;
    if (!hallway && !pitchBlack && !noDesk) {
      deskGroup = new T.Group();
      deskGroup.add(celBox(K, 2.5, 0.12, deskDepth, 0x5c4033, { y: 0.82, z: deskZ }));
      const legOffZ = deskDepth * 0.5 - 0.12;
      [[-1.08, deskZ - legOffZ], [1.08, deskZ - legOffZ], [-1.08, deskZ + legOffZ], [1.08, deskZ + legOffZ]].forEach(([lx, lz]) => {
        deskGroup.add(celBox(K, 0.10, 0.82, 0.10, 0x1e293b, { x: lx, y: 0.41, z: lz }));
      });
      scene.add(deskGroup);
    }

    return { scene, roomGroup, deskGroup, lights: { keyLight, hemi, rimL } };
  }

  // Lớp phủ film grain + rung máy cầm tay nhẹ (thuần theo t, không cộng dồn)
  function attachFilmLens(K, scene, camera, { day = 1, grainAlpha = null, shakeAmp = null } = {}) {
    const T = K.THREE;
    scene.add(camera);
    const dNorm = clamp01((day - 2) / 9);
    const gAlpha = grainAlpha !== null ? grainAlpha : (day <= 2 ? 0.0 : Math.min(0.055, 0.02 + dNorm * 0.035));
    const sAmp = shakeAmp !== null ? shakeAmp : (day <= 2 ? 0.0 : 0.004 + dNorm * 0.015);

    let grainPlane = null, tex = null, cv = null, ctx = null;
    if (gAlpha > 0.005) {
      const p = mkPanelTex(256, 144, () => {});
      tex = p.tex; cv = p.cv; ctx = p.ctx;
      const zDist = -0.62;
      const fovRad = T.MathUtils.degToRad(camera.fov * 0.5);
      const vh = Math.tan(fovRad) * Math.abs(zDist) * 2.08;
      const vw = vh * (16 / 9);
      grainPlane = new T.Mesh(
        new T.PlaneGeometry(vw, vh),
        new T.MeshBasicMaterial({ map: tex, transparent: true, opacity: gAlpha, depthTest: false, depthWrite: false })
      );
      grainPlane.position.set(0, 0, zDist);
      grainPlane.renderOrder = 998;
      camera.add(grainPlane);
    }

    return function updateLens(t, k, extraShake = 0) {
      if (grainPlane && ctx) {
        const frameSeed = Math.floor(t * 15) + 17;
        const rng = K.rng(frameSeed);
        ctx.clearRect(0, 0, cv.width, cv.height);
        for (let i = 0; i < 240; i++) {
          const x = rng() * cv.width, y = rng() * cv.height;
          const lum = rng() > 0.5 ? '255,255,255' : '0,0,0';
          ctx.fillStyle = `rgba(${lum}, ${(0.22 + rng() * 0.45).toFixed(2)})`;
          ctx.fillRect(x, y, 2, 2);
        }
        tex.needsUpdate = true;
      }
      const totShake = sAmp + extraShake;
      if (totShake > 0.0001) {
        camera.position.x += Math.sin(t * 3.1) * totShake + Math.sin(t * 11.7) * totShake * 0.35;
        camera.position.y += Math.cos(t * 2.4) * totShake * 0.8 + Math.cos(t * 14.3) * totShake * 0.25;
      }
    };
  }

  // Người thí nghiệm với biến đổi ngoại hình chi tiết từng ngày (0 chữ % HUD)
  function mkDecaySubject(K, { day = 1, eegPads = false } = {}) {
    const T = K.THREE;
    const dNorm = clamp01((day - 1) / 10);
    const g = new T.Group();
    const p = {};

    // Màu da tái dần, áo nhàu nhĩ ngả xám ẩm mồ hôi cổ áo theo từng ngày
    const skinCol = day <= 2 ? 0xe8be98 : (day <= 5 ? 0xd9b391 : (day <= 8 ? 0xc8a78c : 0xb59a84));
    const shirtCol = day <= 2 ? 0xe07a38 : (day <= 5 ? 0xc26c3a : (day <= 8 ? 0x9c6244 : 0x7a5948));
    const mSkin = K.toonMat(skinCol);
    const mShirt = K.toonMat(shirtCol);
    const mPants = K.toonMat(0x1e293b);
    const mHair = K.toonMat(0x1f1713);

    // Chân & hông
    [-1, 1].forEach((sx, idx) => {
      const piv = new T.Group();
      piv.position.set(sx * 0.13, 0.66, 0);
      piv.add(celGeom(K, new T.CapsuleGeometry(0.088, 0.30, 6, 12), 0x1e293b, { y: -0.28 }));
      const bt = celGeom(K, new T.CapsuleGeometry(0.084, 0.13, 5, 10), 0x0f172a, { y: -0.57, z: 0.04, rx: Math.PI / 2 });
      bt.scale.set(1.06, 1.0, 0.85);
      piv.add(bt);
      if (idx === 0) p.legL = piv; else p.legR = piv;
      g.add(piv);
    });

    // Thân áo thun rũ vai, cổ áo tối, thắt lưng, bảng tên S-264 chuẩn nét cũ & vết mồ hôi
    p.torso = new T.Group();
    p.torso.position.set(0, 0.94, 0);
    const body = celGeom(K, new T.CapsuleGeometry(0.215, 0.25, 8, 16), shirtCol, {});
    body.scale.set(1.10, 1.0, 0.74);
    p.torso.add(body);
    p.torso.add(celCyl(K, 0.14, 0.17, 0.08, 16, 0x0f172a, { y: 0.27, pad: 0.04 }));
    p.torso.add(celCyl(K, 0.222, 0.222, 0.052, 16, 0x0f172a, { y: -0.175, pad: 0.035 }));

    const chestStrip = new T.Mesh(new T.BoxGeometry(0.36, 0.030, 0.020), K.toonMat(0xcbd5e1));
    chestStrip.position.set(0, -0.01, 0.163);
    p.torso.add(chestStrip);

    // Bảng tên S-264 chuẩn nét vẽ Cel-3D gốc (viền đen, sọc đỏ trái, chữ S-264 đậm)
    const { tex: badgeTex } = mkPanelTex(160, 72, (bCtx) => {
      bCtx.fillStyle = '#f8fafc'; bCtx.fillRect(0, 0, 160, 72);
      bCtx.strokeStyle = '#111827'; bCtx.lineWidth = 8; bCtx.strokeRect(4, 4, 152, 64);
      bCtx.fillStyle = '#dc2626'; bCtx.fillRect(10, 10, 26, 52);
      bCtx.fillStyle = '#111827'; bCtx.font = '900 34px Inter, Arial, sans-serif';
      bCtx.textAlign = 'center'; bCtx.textBaseline = 'middle';
      bCtx.fillText('S-264', 98, 38);
    });
    const badgePlate = new T.Mesh(
      new T.BoxGeometry(0.158, 0.074, 0.022),
      new T.MeshBasicMaterial({ map: badgeTex })
    );
    badgePlate.position.set(-0.085, 0.105, 0.172);
    badgePlate.rotation.z = -dNorm * 0.08;
    p.torso.add(badgePlate);

    const ledCol = day <= 2 ? 0x22d3ee : (day <= 6 ? 0xf59e0b : 0xef4444);
    p.torso.add(celCyl(K, 0.036, 0.036, 0.024, 14, 0x1e293b, { x: 0.115, y: 0.105, z: 0.168, rx: Math.PI / 2, pad: 0.04, cast: false }));
    const bioLed = new T.Mesh(new T.SphereGeometry(0.024, 10, 8), K.glow(ledCol, 1.7));
    bioLed.position.set(0.115, 0.105, 0.180);
    p.torso.add(bioLed);

    // Vết mồ hôi sẫm ở cổ & ngực áo (giữ phía sau bảng tên)
    if (day >= 3) {
      const sweatMat = new T.MeshBasicMaterial({
        color: 0x3b2a22, transparent: true, opacity: clamp01((day - 2) / 7) * 0.55
      });
      const collarWet = new T.Mesh(new T.CylinderGeometry(0.17, 0.20, 0.09, 16), sweatMat);
      collarWet.position.set(0, 0.23, 0.04);
      p.torso.add(collarWet);
      const chestWet = new T.Mesh(new T.CircleGeometry(0.08 + dNorm * 0.05, 16), sweatMat);
      chestWet.position.set(0.06, 0.08, 0.161);
      p.torso.add(chestWet);
    }
    // Nếp nhăn áo nhàu đặt thấp dưới dải áo để không đè lên bảng tên S-264
    if (day >= 4) {
      [-0.08, 0.07].forEach((wx, wi) => {
        p.torso.add(celBox(K, 0.18, 0.014, 0.02, 0x3f2e25, { x: wx, y: -0.07 - wi * 0.05, z: 0.160, rz: (wi === 0 ? 0.16 : -0.14), pad: 0.01 }));
      });
    }
    p.torso.rotation.x = dNorm * 0.22; // Vai/lưng rũ dần về trước
    g.add(p.torso);

    // Tay run nhẹ liên tục (gắn trực tiếp với độ run tremor theo ngày)
    const mkArm = (sx) => {
      const piv = new T.Group();
      piv.position.set(sx * 0.305, 1.15 - dNorm * 0.045, dNorm * 0.04);
      piv.add(celGeom(K, new T.CapsuleGeometry(0.062, 0.17, 6, 12), shirtCol, { y: -0.12 }));
      piv.add(celGeom(K, new T.CapsuleGeometry(0.050, 0.14, 6, 12), skinCol, { y: -0.27 }));
      const hand = new T.Group();
      hand.position.set(0, -0.40, 0);
      hand.add(celGeom(K, new T.SphereGeometry(0.064, 12, 10), skinCol, {}));
      piv.add(hand);
      return { piv, hand };
    };
    const armL = mkArm(-1), armR = mkArm(1);
    p.armL = armL.piv; p.armR = armR.piv;
    p.handL = armL.hand; p.handR = armR.hand;
    g.add(p.armL, p.armR);

    // Đầu + khuôn mặt 512x512 động chi tiết từng ngày
    p.head = new T.Group();
    p.head.position.set(0, 1.24 - dNorm * 0.05, dNorm * 0.06);
    const skull = celGeom(K, new T.SphereGeometry(0.30, 26, 20), skinCol, { y: 0.30 });
    skull.scale.set(1.04, 1.0, 0.96);
    p.head.add(skull);

    // Tóc rối dần theo số ngày mất ngủ
    const hairCap = celGeom(K, new T.SphereGeometry(0.315, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.50), 0x1f1713, {
      y: 0.31, rx: -0.32, pad: 0.03
    });
    p.head.add(hairCap);
    [-0.14, 0, 0.14].forEach((bx, bi) => {
      p.head.add(celGeom(K, new T.CapsuleGeometry(0.036, 0.14, 6, 10), 0x1f1713, {
        x: bx, y: 0.56 - (bi === 1 ? 0.02 : 0), z: 0.21, rx: 0.35 + dNorm * 0.28, rz: (bi - 1) * -0.28, pad: 0.02
      }));
    });
    [-1, 1].forEach((sx) => {
      const ear = celGeom(K, new T.SphereGeometry(0.058, 12, 10), skinCol, { x: sx * 0.305, y: 0.28, z: -0.01 });
      ear.scale.set(0.58, 1.0, 0.85);
      p.head.add(ear);
    });

    // Tấm mặt phẳng bo cong nhẹ ở mặt trước (vẽ mắt, sưng mí, tia máu đỏ, môi nứt, giọt mồ hôi)
    const { tex: faceTex, cv: fCv, ctx: fCtx } = mkPanelTex(512, 512, () => {});
    const facePlane = new T.Mesh(
      new T.SphereGeometry(0.308, 24, 18, -Math.PI * 0.36, Math.PI * 0.72, Math.PI * 0.22, Math.PI * 0.58),
      new T.MeshBasicMaterial({ map: faceTex, transparent: true })
    );
    facePlane.rotation.y = Math.PI / 2;
    facePlane.position.set(0, 0.30, 0.008);
    facePlane.scale.set(1.04, 1.0, 0.96);
    p.head.add(facePlane);

    // Điện cực EEG 3D gắn trán & thái dương + dây dẫn tối (nằm hẳn dưới mép tóc, áp sát mặt ngoài hộp sọ)
    if (eegPads) {
      const padCoords = [
        [-0.105, 0.375, 0.268],
        [0.105, 0.375, 0.268],
        [-0.255, 0.325, 0.145],
        [0.255, 0.325, 0.145]
      ];
      padCoords.forEach(([px, py, pz]) => {
        const dx = px, dy = py - 0.30, dz = pz;
        const len = Math.hypot(dx, dy, dz) || 1;
        const nx = dx / len, ny = dy / len, nz = dz / len;
        const disc = celCyl(K, 0.022, 0.022, 0.012, 12, 0x94a3b8, {});
        const quat = new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(nx, ny, nz));
        disc.quaternion.copy(quat);
        disc.position.set(px + nx * 0.012, py + ny * 0.012, pz + nz * 0.012);
        const cap = new T.Mesh(new T.CylinderGeometry(0.010, 0.010, 0.015, 10), K.toonMat(0x1e293b));
        cap.quaternion.copy(quat);
        cap.position.set(px + nx * 0.014, py + ny * 0.014, pz + nz * 0.014);
        p.head.add(disc, cap);

        const sX = px >= 0 ? 1 : -1;
        const wireCurve = new T.CatmullRomCurve3([
          new T.Vector3(px + nx * 0.016, py + ny * 0.016, pz + nz * 0.016),
          new T.Vector3(px + sX * 0.08, py + 0.01, pz - 0.08),
          new T.Vector3(sX * 0.33, 0.26, -0.18),
          new T.Vector3(sX * 0.22, -0.05, -0.32)
        ]);
        p.head.add(new T.Mesh(new T.TubeGeometry(wireCurve, 12, 0.007, 6, false), K.toonMat(0x0f172a)));
      });
    }

    g.add(p.head);

    function lipAt(meta, t) {
      if (!meta || !meta.lip) return 0;
      const idx = Math.floor(Math.max(0, t) * 15);
      if (idx < 0 || idx >= meta.lip.length) return 0;
      const code = meta.lip.charCodeAt(idx) - 48;
      return code >= 1 && code <= 4 ? code : 0;
    }

    function drawFace({
      mood = null,
      viseme = 0,
      meta = null,
      eyeOpen = null,
      pupilR = null,
      lookX = 0,
      lookY = 0,
      grimace = 0.0,
      mouthOpen = 0.0,
      sweat = null,
      blush = null,
      t = 0
    } = {}) {
      const w = fCv.width, h = fCv.height;
      fCtx.clearRect(0, 0, w, h);

      const mMood = mood || (
        day <= 1 ? 'calm' :
        day <= 3 ? 'tired' :
        day <= 5 ? 'dazed' :
        day <= 8 ? 'fear' : 'sad'
      );

      const exL = 178, exR = 334, ey = 232, my = 354;
      const puff = clamp01((day - 2) / 7);
      const veins = clamp01((day - 3) / 8);
      const sag = clamp01((day - 1) / 9);
      const crack = clamp01((day - 3) / 7);
      const showSweat = sweat !== null ? sweat : (day >= 3 || mMood === 'fear' || mMood === 'shock' || mMood === 'pained');

      // Tự động suy ra độ mở mắt, kích thước đồng tử và nháy mắt tự nhiên theo tình huống
      const cyc = ((t % 3.4) + 3.4) % 3.4;
      const canBlink = (mMood !== 'sleep' && mMood !== 'shock' && mMood !== 'happy' && mMood !== 'pained');
      const blinkClosed = canBlink && cyc > 3.24 && cyc < 3.36;

      let effEye = eyeOpen !== null ? eyeOpen : (
        mMood === 'sleep' ? 0.0 :
        mMood === 'shock' ? 1.18 :
        mMood === 'fear' ? 1.12 :
        mMood === 'happy' || mMood === 'relieved' ? 0.96 :
        mMood === 'pained' ? 0.28 :
        mMood === 'dazed' ? 0.54 :
        mMood === 'tired' || mMood === 'sad' ? 0.62 : 0.96
      );
      if (blinkClosed) effEye = 0.05;

      const effPupil = pupilR !== null ? pupilR : (
        mMood === 'shock' || mMood === 'fear' ? 8.2 :
        mMood === 'dazed' ? 16.5 :
        mMood === 'happy' || mMood === 'relieved' ? 14.8 : 13.0
      );

      const vCode = viseme || (meta && meta.speaker === 'sujeto' ? lipAt(meta, t) : 0);

      // Ứng sắc má mềm theo trạng thái
      const effBlush = blush !== null ? blush : ((mMood === 'happy' || mMood === 'relieved') ? 0.36 : (mMood === 'pained' ? 0.24 : 0.08));
      if (effBlush > 0.02) {
        fCtx.fillStyle = `rgba(239, 98, 120, ${effBlush.toFixed(2)})`;
        [exL - 28, exR + 28].forEach((cx) => {
          fCtx.beginPath(); fCtx.ellipse(cx, ey + 48, 28, 13, 0, 0, Math.PI * 2); fCtx.fill();
        });
      }

      // Quầng thâm & hốc mắt sưng húp bên dưới mắt (mờ ở ngày 1/hồi phục)
      if (puff > 0.05 && mMood !== 'happy' && mMood !== 'relieved') {
        [exL, exR].forEach((ex) => {
          const gr = fCtx.createRadialGradient(ex, ey + 20, 8, ex, ey + 24, 48 + puff * 18);
          gr.addColorStop(0, `rgba(65, 34, 58, ${(0.22 + puff * 0.56).toFixed(2)})`);
          gr.addColorStop(1, 'rgba(65, 34, 58, 0)');
          fCtx.fillStyle = gr;
          fCtx.beginPath(); fCtx.ellipse(ex, ey + 20, 48 + puff * 14, 28 + puff * 14, 0, 0, Math.PI * 2); fCtx.fill();

          fCtx.strokeStyle = `rgba(92, 52, 68, ${(0.24 + puff * 0.52).toFixed(2)})`;
          fCtx.lineWidth = 3.2 + puff * 2.2;
          fCtx.beginPath();
          fCtx.arc(ex, ey + 15, 34, Math.PI * 0.14, Math.PI * 0.86);
          fCtx.stroke();
        });
      }

      // Nếp rãnh má theo mệt mỏi hoặc cười tươi
      if (mMood === 'happy') {
        fCtx.strokeStyle = 'rgba(180, 95, 78, 0.35)';
        fCtx.lineWidth = 2.5;
        [-1, 1].forEach((dir) => {
          fCtx.beginPath();
          fCtx.arc(256 + dir * 64, my - 10, 18, dir < 0 ? 1.8 : 0.2, dir < 0 ? 2.9 : 1.3);
          fCtx.stroke();
        });
      } else if (sag > 0.08) {
        fCtx.strokeStyle = `rgba(110, 68, 48, ${(0.18 + sag * 0.45).toFixed(2)})`;
        fCtx.lineWidth = 3 + sag * 2;
        [-1, 1].forEach((dir) => {
          fCtx.beginPath();
          fCtx.moveTo(256 + dir * 32, ey + 46);
          fCtx.quadraticCurveTo(256 + dir * 56, my - 14 + sag * 16, 256 + dir * 48, my + 30 + sag * 16);
          fCtx.stroke();
        });
      }

      // Mắt biểu cảm chi tiết theo từng tình huống
      const drawSingleEye = (ex, isLeft, seedOff) => {
        if (mMood === 'sleep' || effEye <= 0.04) {
          fCtx.strokeStyle = '#111827'; fCtx.lineWidth = 7; fCtx.lineCap = 'round';
          fCtx.beginPath();
          fCtx.moveTo(ex - 30, ey + 4);
          fCtx.quadraticCurveTo(ex, ey + 18, ex + 30, ey + 4);
          fCtx.stroke();
          // Nếp lông mày êm ái khi ngủ
          fCtx.strokeStyle = '#1f1713'; fCtx.lineWidth = 7;
          fCtx.beginPath();
          fCtx.moveTo(ex - 28, ey - 32);
          fCtx.quadraticCurveTo(ex, ey - 38, ex + 28, ey - 32);
          fCtx.stroke();
          return;
        }

        if (mMood === 'happy' && !blinkClosed) {
          // Mắt cong híp cười rạng rỡ
          fCtx.strokeStyle = '#111827'; fCtx.lineWidth = 8.5; fCtx.lineCap = 'round';
          fCtx.beginPath();
          fCtx.moveTo(ex - 30, ey + 10);
          fCtx.quadraticCurveTo(ex, ey - 26, ex + 30, ey + 10);
          fCtx.stroke();
          // Lông mày nâng cao thân thiện
          fCtx.strokeStyle = '#1f1713'; fCtx.lineWidth = 7;
          fCtx.beginPath();
          fCtx.moveTo(ex - 30, ey - 36);
          fCtx.quadraticCurveTo(ex, ey - 48, ex + 30, ey - 36);
          fCtx.stroke();
          return;
        }

        if (mMood === 'pained') {
          // Mắt nhắm nghiền hình > < khi đau đớn / giật mình
          fCtx.strokeStyle = '#111827'; fCtx.lineWidth = 8; fCtx.lineCap = 'round'; fCtx.lineJoin = 'round';
          const dir = isLeft ? 1 : -1;
          fCtx.beginPath();
          fCtx.moveTo(ex - 26 * dir, ey - 16);
          fCtx.lineTo(ex + 22 * dir, ey + 2);
          fCtx.lineTo(ex - 26 * dir, ey + 18);
          fCtx.stroke();
          fCtx.strokeStyle = '#1f1713'; fCtx.lineWidth = 8;
          fCtx.beginPath();
          fCtx.moveTo(ex - 30, ey - 36 - dir * 10);
          fCtx.lineTo(ex + 30, ey - 36 + dir * 10);
          fCtx.stroke();
          return;
        }

        fCtx.save();
        const openH = Math.max(3, Math.min(36, effEye * 30));
        const eyeR = (mMood === 'shock' || mMood === 'fear') ? 37 : 33;
        fCtx.beginPath();
        fCtx.ellipse(ex, ey, eyeR, openH, 0, 0, Math.PI * 2);
        fCtx.fillStyle = (day >= 5 && mMood !== 'relieved') ? '#fef2f2' : '#ffffff';
        fCtx.fill();
        fCtx.lineWidth = 4.5 + puff * 2.0;
        fCtx.strokeStyle = '#111827';
        fCtx.stroke();
        fCtx.clip();

        // Tia máu mảnh khi mất ngủ nặng
        if (veins > 0.05 && mMood !== 'relieved') {
          const count = Math.round(2 + veins * 4);
          const rng = K.rng(500 + seedOff);
          fCtx.strokeStyle = `rgba(185, 68, 72, ${(0.22 + veins * 0.42).toFixed(2)})`;
          fCtx.lineWidth = 1.2 + veins * 0.8;
          for (let v = 0; v < count; v++) {
            const ang = (v / count) * Math.PI * 2 + (rng() - 0.5) * 0.4;
            const rOut = eyeR;
            const rIn = 18 - veins * 5;
            fCtx.beginPath();
            fCtx.moveTo(ex + Math.cos(ang) * rOut, ey + Math.sin(ang) * rOut);
            fCtx.lineTo(ex + Math.cos(ang + 0.14) * ((rOut + rIn) * 0.5), ey + Math.sin(ang + 0.14) * ((rOut + rIn) * 0.5));
            fCtx.lineTo(ex + Math.cos(ang - 0.08) * rIn, ey + Math.sin(ang - 0.08) * rIn);
            fCtx.stroke();
          }
        }

        // Con ngươi & điểm sáng kép sinh động
        const shakeX = (mMood === 'fear' || mMood === 'shock') ? Math.sin(t * 28 + seedOff) * 1.6 : 0;
        const px = ex + lookX * 10 + shakeX;
        const py = ey + lookY * 7;
        fCtx.fillStyle = '#0f172a';
        fCtx.beginPath(); fCtx.arc(px, py, effPupil, 0, Math.PI * 2); fCtx.fill();
        fCtx.fillStyle = '#ffffff';
        fCtx.beginPath(); fCtx.arc(px - effPupil * 0.34, py - effPupil * 0.34, Math.max(2.6, effPupil * 0.30), 0, Math.PI * 2); fCtx.fill();
        fCtx.beginPath(); fCtx.arc(px + effPupil * 0.32, py + effPupil * 0.32, Math.max(1.4, effPupil * 0.15), 0, Math.PI * 2); fCtx.fill();

        // Mí trên sụp nặng (đờ đẫn / buồn ngủ)
        if ((puff > 0.1 || effEye < 0.90) && mMood !== 'shock' && mMood !== 'fear') {
          const lidCover = clamp01(1 - effEye) * 52 + puff * 10;
          fCtx.fillStyle = '#c89b79';
          fCtx.fillRect(ex - 42, ey - 38, 84, Math.max(4, lidCover));
          fCtx.strokeStyle = '#111827'; fCtx.lineWidth = 4;
          fCtx.beginPath(); fCtx.moveTo(ex - 38, ey - 38 + Math.max(4, lidCover)); fCtx.lineTo(ex + 38, ey - 38 + Math.max(4, lidCover)); fCtx.stroke();
        }
        fCtx.restore();

        // Lông mày động theo cảm xúc
        let browY = ey - 44;
        let slope = 0;
        let arch = -4;
        if (mMood === 'shock') { browY = ey - 58; arch = -16; slope = (isLeft ? -3 : 3); }
        else if (mMood === 'fear') { browY = ey - 48; arch = -10; slope = (isLeft ? -11 : 11); }
        else if (mMood === 'sad' || mMood === 'tired') { browY = ey - 42 + sag * 6; slope = (isLeft ? -9 : 9); }
        else if (mMood === 'dazed') { browY = ey - 40 + (isLeft ? -6 : 6); slope = (isLeft ? 4 : -7); }
        else if (mMood === 'curious') { browY = ey - 46 + (isLeft ? -7 : 4); arch = -9; }
        else if (mMood === 'relieved' || mMood === 'calm') { browY = ey - 46; arch = -7; }
        else { slope = (isLeft ? 1 : -1) * (sag * 8 + grimace * 10); browY -= grimace * 6; }

        fCtx.strokeStyle = '#1f1713'; fCtx.lineWidth = 8; fCtx.lineCap = 'round';
        fCtx.beginPath();
        fCtx.moveTo(ex - 32, browY - slope * 0.6);
        fCtx.quadraticCurveTo(ex, browY + arch, ex + 32, browY + slope * 0.8);
        fCtx.stroke();
      };
      drawSingleEye(exL, true, 1);
      drawSingleEye(exR, false, 99);

      // Mũi
      fCtx.strokeStyle = '#7c5338'; fCtx.lineWidth = 4; fCtx.lineCap = 'round';
      fCtx.beginPath(); fCtx.arc(256, ey + 58, 12, Math.PI * 0.15, Math.PI * 0.85); fCtx.stroke();

      // Miệng nhép theo lip_visemes 1:1 khi nói & biểu cảm rõ ràng khi im lặng
      fCtx.lineCap = 'round'; fCtx.lineJoin = 'round';
      fCtx.strokeStyle = (day >= 5 && mMood !== 'happy' && mMood !== 'relieved') ? '#6b3a3a' : '#1f1713';
      fCtx.lineWidth = 6.5 + crack * 1.5;

      const drawSpokenMouth = (vc) => {
        const mx = 256, cy = my + sag * 5;
        let rw = 24, rh = 11, rounded = false, teethH = 5, tongue = true;
        if (vc === 1) { rw = 24; rh = 8; teethH = 4; tongue = false; }
        else if (vc === 2) { rw = 26; rh = 16; teethH = 6; }
        else if (vc === 3) { rw = 17; rh = 18; rounded = true; teethH = 4; }
        else if (vc === 4) { rw = 30; rh = 24; teethH = 7; }
        fCtx.save();
        fCtx.beginPath();
        if (rounded) {
          fCtx.ellipse(mx, cy + 2, rw, rh, 0, 0, Math.PI * 2);
        } else {
          fCtx.ellipse(mx, cy + 2, rw, rh, 0, 0, Math.PI * 2);
        }
        fCtx.fillStyle = '#450a0a';
        fCtx.fill();
        fCtx.save();
        fCtx.clip();
        if (teethH > 0) {
          fCtx.fillStyle = '#f8fafc';
          fCtx.fillRect(mx - rw, cy - rh + 1, rw * 2, teethH);
        }
        if (tongue) {
          fCtx.fillStyle = '#fb7185';
          fCtx.beginPath();
          fCtx.ellipse(mx, cy + rh * 0.72, rw * 0.65, rh * 0.45, 0, 0, Math.PI * 2);
          fCtx.fill();
        }
        fCtx.restore();
        fCtx.lineWidth = 5.5;
        fCtx.strokeStyle = '#1f1713';
        fCtx.stroke();
        fCtx.restore();
      };

      if (vCode > 0) {
        drawSpokenMouth(vCode);
      } else if (mouthOpen > 0.15) {
        const vc = mouthOpen > 0.72 ? 4 : mouthOpen > 0.42 ? 2 : 1;
        drawSpokenMouth(vc);
      } else if (mMood === 'happy') {
        fCtx.beginPath();
        fCtx.moveTo(212, my - 6);
        fCtx.quadraticCurveTo(256, my + 34, 300, my - 6);
        fCtx.closePath();
        fCtx.fillStyle = '#f8fafc';
        fCtx.fill();
        fCtx.lineWidth = 5.5; fCtx.strokeStyle = '#1f1713'; fCtx.stroke();
      } else if (mMood === 'relieved') {
        fCtx.beginPath();
        fCtx.moveTo(218, my - 2);
        fCtx.quadraticCurveTo(256, my + 22, 294, my - 2);
        fCtx.stroke();
      } else if (mMood === 'shock') {
        fCtx.fillStyle = '#3b1518';
        fCtx.beginPath(); fCtx.ellipse(256, my + 6, 15, 19, 0, 0, Math.PI * 2); fCtx.fill();
        fCtx.stroke();
      } else if (mMood === 'pained') {
        // Nghiến răng gồng đau
        fCtx.fillStyle = '#f8fafc';
        fCtx.beginPath();
        fCtx.roundRect(220, my - 6, 72, 22, 10);
        fCtx.fill();
        fCtx.lineWidth = 5; fCtx.stroke();
        fCtx.lineWidth = 2.5;
        fCtx.beginPath(); fCtx.moveTo(224, my + 5); fCtx.lineTo(288, my + 5); fCtx.stroke();
      } else if (mMood === 'fear') {
        fCtx.beginPath();
        fCtx.moveTo(216, my + 10);
        fCtx.bezierCurveTo(234, my - 6, 278, my + 16, 296, my + 4);
        fCtx.stroke();
      } else if (mMood === 'sad' || mMood === 'tired' || mMood === 'dazed') {
        const drop = 14 + sag * 8;
        fCtx.beginPath();
        fCtx.moveTo(220, my + drop);
        fCtx.quadraticCurveTo(256, my - 6 - sag * 2, 292, my + drop);
        fCtx.stroke();
      } else if (mMood === 'sleep') {
        fCtx.beginPath();
        fCtx.moveTo(232, my + 4);
        fCtx.quadraticCurveTo(256, my + 9, 280, my + 4);
        fCtx.stroke();
      } else {
        const mW = 40 - grimace * 8;
        const mDrop = sag * 12 + grimace * 12;
        fCtx.beginPath();
        fCtx.moveTo(256 - mW, my + mDrop);
        fCtx.quadraticCurveTo(256, my + 8 - grimace * 10, 256 + mW, my + mDrop);
        fCtx.stroke();
      }

      if (crack > 0.12 && vCode === 0 && mMood !== 'happy' && mMood !== 'relieved') {
        fCtx.strokeStyle = 'rgba(115, 64, 58, 0.36)'; fCtx.lineWidth = 1.4;
        [-14, 0, 14].forEach((cx) => {
          fCtx.beginPath();
          fCtx.moveTo(256 + cx, my + sag * 6 - 1);
          fCtx.lineTo(256 + cx, my + sag * 6 + 3);
          fCtx.stroke();
        });
      }

      // Giọt mồ hôi trên trán/thái dương
      if (showSweat && mMood !== 'sleep' && mMood !== 'happy') {
        const dropP = (t * 0.28) % 1;
        const dx = 392, dy = 146 + dropP * 68;
        fCtx.save();
        fCtx.globalAlpha = 0.78 * (1 - dropP);
        fCtx.fillStyle = '#bae6fd';
        fCtx.beginPath();
        fCtx.moveTo(dx, dy - 12);
        fCtx.bezierCurveTo(dx + 9, dy + 4, dx + 8, dy + 14, dx, dy + 14);
        fCtx.bezierCurveTo(dx - 8, dy + 14, dx - 9, dy + 4, dx, dy - 12);
        fCtx.fill();
        fCtx.restore();
      }

      faceTex.needsUpdate = true;
    }

    function applyTremor(t, mul = 1.0) {
      const amp = (0.004 + dNorm * 0.036) * mul;
      p.armL.rotation.z = 0.06 + Math.sin(t * 27) * amp;
      p.armR.rotation.z = -0.06 + Math.cos(t * 31) * amp;
      p.head.rotation.z = Math.sin(t * 19) * amp * 0.35;
    }

    drawFace({ t: 0 });
    return { group: g, parts: p, drawFace, applyTremor, lipAt };
  }

  function lipAt(meta, t) {
    if (!meta || !meta.lip) return 0;
    const idx = Math.floor(Math.max(0, t) * 15);
    if (idx < 0 || idx >= meta.lip.length) return 0;
    const code = meta.lip.charCodeAt(idx) - 48;
    return code >= 1 && code <= 4 ? code : 0;
  }

  // Đồng bộ khẩu hình 1:1 & nhịp cử chỉ tự nhiên cho bác sĩ khi doctora nói
  function syncDoc(doc, meta, t, { mood = 'calm', sweat = false, gesture = true } = {}) {
    if (!doc || !doc.setFace) return 0;
    const isDocSpeaking = Boolean(meta && meta.speaker === 'doctora');
    const v = isDocSpeaking ? lipAt(meta, t) : 0;
    doc.setFace({
      mood,
      talk: v > 0 ? 1 : 0,
      viseme: v,
      sweat,
      t
    });
    if (isDocSpeaking && gesture && doc.parts && doc.parts.head) {
      doc.parts.head.rotation.x = Math.sin(t * 4.2) * 0.045;
    }
    return v;
  }

  // Bác sĩ theo dõi (thay thế hoàn toàn bảng số liệu, thực hiện kiểm tra vật lý)
  function mkClinicalDoctor(K) {
    return K.sujetoChar({ role: 'doctora', outlineColor: 0x0b1120 });
  }

  // Cuốn sách POV thật với chữ in rõ ràng bị nhòe dần theo nhịp sụp mí (0 biến chữ thành ký hiệu)
  function mkBookPovRig(K) {
    const T = K.THREE;
    const { tex, cv, ctx } = mkPanelTex(1024, 576, () => {});
    const bookMesh = new T.Mesh(
      new T.PlaneGeometry(3.8, 2.14),
      new T.MeshBasicMaterial({ map: tex })
    );

    const linesL = [
      'CAPÍTULO IV: PRIVACIÓN AGUDA',
      'La corteza prefrontal regula',
      'la atención sostenida y el',
      'control ejecutivo de impulsos.',
      'Cuando la presión homeostática',
      'supera las veinticuatro horas,',
      'las señales neuronales pierden',
      'sincronización temporal clara.'
    ];
    const linesR = [
      'REGISTRO CLÍNICO S-264',
      'Los ojos permanecen abiertos',
      'pero la capacidad para enfocar',
      'líneas impresas consecutivas',
      'oscila cada pocos segundos.',
      'La lectura se interrumpe por',
      'microdesconexiones breves en',
      'el procesamiento visual activo.'
    ];

    function updateBook(blurPx, blinkClose) {
      const w = cv.width, h = cv.height;
      ctx.fillStyle = '#f5efe6';
      ctx.fillRect(0, 0, w, h);

      // Gáy sách ở giữa + viền trang giấy
      ctx.fillStyle = '#d6cfc2';
      ctx.fillRect(w * 0.5 - 6, 0, 12, h);

      ctx.save();
      const b = Math.max(0, blurPx);
      if (typeof ctx.filter === 'string') {
        ctx.filter = `blur(${b.toFixed(1)}px)`;
      }
      // Vẽ hai lượt chữ hơi lệch nhau nếu blur cao (bảo đảm thấy nhòe rõ ở mọi backend)
      const passes = b > 1.5 ? [[-b * 0.35, 0, 0.42], [b * 0.35, 0, 0.42], [0, 0, 0.65]] : [[0, 0, 1.0]];
      passes.forEach(([ox, oy, alpha]) => {
        ctx.globalAlpha = alpha;
        ctx.textAlign = 'left';
        linesL.forEach((ln, idx) => {
          ctx.fillStyle = idx === 0 ? '#0f172a' : '#1e293b';
          ctx.font = idx === 0 ? '900 22px Georgia, serif' : '500 24px Georgia, serif';
          ctx.fillText(ln, 44 + ox, 86 + idx * 54 + oy);
        });
        linesR.forEach((ln, idx) => {
          ctx.fillStyle = idx === 0 ? '#991b1b' : '#1e293b';
          ctx.font = idx === 0 ? '900 22px Georgia, serif' : '500 24px Georgia, serif';
          ctx.fillText(ln, 548 + ox, 86 + idx * 54 + oy);
        });
      });
      ctx.restore();

      // Mí mắt tối sụp xuống từ cạnh trên & dưới màn hình khi chớp nặng trịch
      if (blinkClose > 0.02) {
        const lidH = (h * 0.52) * clamp01(blinkClose);
        const gradTop = ctx.createLinearGradient(0, lidH - 45, 0, lidH + 25);
        gradTop.addColorStop(0, '#05070c');
        gradTop.addColorStop(1, 'rgba(5, 7, 12, 0)');
        ctx.fillStyle = '#05070c';
        ctx.fillRect(0, 0, w, Math.max(0, lidH - 35));
        ctx.fillStyle = gradTop;
        ctx.fillRect(0, Math.max(0, lidH - 35), w, 60);

        const botY = h - lidH;
        const gradBot = ctx.createLinearGradient(0, botY - 25, 0, botY + 45);
        gradBot.addColorStop(0, 'rgba(5, 7, 12, 0)');
        gradBot.addColorStop(1, '#05070c');
        ctx.fillStyle = '#05070c';
        ctx.fillRect(0, Math.min(h, botY + 35), w, h);
        ctx.fillStyle = gradBot;
        ctx.fillRect(0, Math.max(0, botY - 25), w, 60);
      }

      tex.needsUpdate = true;
    }

    updateBook(0, 0);
    return { bookMesh, updateBook };
  }

  return {
    clamp01,
    smooth,
    celGeom,
    celBox,
    celCyl,
    mkPanelTex,
    mkShotConfig,
    setupDecayRoom,
    attachFilmLens,
    mkDecaySubject,
    mkClinicalDoctor,
    mkBookPovRig,
    lipAt,
    syncDoc
  };
})();
