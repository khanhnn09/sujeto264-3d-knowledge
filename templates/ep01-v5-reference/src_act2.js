/* Kênh 3 (@Sujeto264 Cel-3D) Tập 01 v5 — Act 2 (Shots #28..#49) */

(() => {
  'use strict';
  const V = window.EP01V2;

  // #28 (id 29, Chuyện thật #2) — Góc nhìn POV lái xe đường đêm: 3 giây tắt nguồn khiến xe chệch làn rồi phanh kịp
  KAZ.shot({
    ...V.mkShotConfig(META72[28]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 6, pitchBlack: true });
      const camera = K.camera(38);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 6 });

      lights.keyLight.intensity = 0.55;
      lights.hemi.intensity = 0.35;

      // Mặt đường nhựa tối + vạch lề hai bên chạy dài vào màn đêm
      const road = V.celBox(K, 5.2, 0.08, 60, 0x111827, { y: -0.04, z: -22, cast: false });
      const edgeL = V.celBox(K, 0.10, 0.02, 60, 0x38bdf8, { x: -2.15, y: 0.01, z: -22, cast: false });
      const edgeR = V.celBox(K, 0.10, 0.02, 60, 0x38bdf8, { x: 2.15, y: 0.01, z: -22, cast: false });
      scene.add(road, edgeL, edgeR);

      // 12 vạch đứt trắng giữa làn lao ngược về phía camera thuần theo t
      const dashes = [];
      for (let i = 0; i < 12; i++) {
        const d = V.celBox(K, 0.14, 0.02, 1.8, 0xf8fafc, { y: 0.015, z: -i * 4.5, cast: false });
        scene.add(d);
        dashes.push(d);
      }

      // Hai luồng đèn pha chiếu xuống mặt đường
      const beamMat = new T.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.22, depthWrite: false });
      const beamL = new T.Mesh(new T.PlaneGeometry(1.6, 12.0), beamMat);
      beamL.rotation.x = -Math.PI / 2; beamL.position.set(-0.65, 0.03, -6.5);
      const beamR = beamL.clone(); beamR.position.x = 0.65;
      scene.add(beamL, beamR);

      // Khung vô-lăng & bảng táp-lô tối giản phía dưới góc nhìn người lái (0 logo thương hiệu)
      const dashGrp = new T.Group();
      dashGrp.position.set(0, 0.85, 1.35);
      dashGrp.add(V.celBox(K, 2.8, 0.34, 0.55, 0x0f172a, { y: -0.14 }));
      const wheel = new T.Mesh(new T.TorusGeometry(0.24, 0.032, 10, 28), K.toonMat(0x334155));
      wheel.position.set(-0.28, 0.08, -0.18);
      wheel.rotation.x = -0.35;
      dashGrp.add(wheel);
      const speedBadge = new T.Mesh(new T.CircleGeometry(0.06, 16), K.glow(0x38bdf8, 1.1));
      speedBadge.position.set(-0.28, 0.12, -0.28);
      dashGrp.add(speedBadge);
      scene.add(dashGrp);

      // Ánh sáng đỏ phanh ở rìa phải khi tỉnh lại an toàn
      const brakeGlow = new T.Mesh(
        new T.PlaneGeometry(5.2, 8.0),
        new T.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.0, depthWrite: false })
      );
      brakeGlow.rotation.x = -Math.PI / 2;
      brakeGlow.position.set(0, 0.025, -5.0);
      scene.add(brakeGlow);

      return {
        scene, camera,
        update(t, k) {
          for (let i = 0; i < dashes.length; i++) {
            const z = ((t * 16.0 + i * 4.5) % 54.0) - 48.0;
            dashes[i].position.z = z;
          }
          // 0.32..0.68: chớp tắt nguồn 3s -> xe trôi nhẹ 0.45m sang phải rồi giật phanh trả làn an toàn!
          const drift = k < 0.32 ? 0 : (k < 0.68 ? V.smooth(0.32, 0.68, k) : (1.0 - V.smooth(0.68, 0.86, k)));
          const dim = (k >= 0.34 && k <= 0.66) ? 0.08 : 0.24;
          beamMat.opacity = dim;
          wheel.rotation.z = -drift * 0.28;
          brakeGlow.material.opacity = k >= 0.68 ? (1.0 - V.smooth(0.68, 0.96, k)) * 0.32 : 0.0;

          camera.position.set(drift * 0.42, 1.24, 2.15);
          camera.lookAt(drift * 0.55, 0.82, -12.0);
          updateLens(t, k);
        }
      };
    }
  });


  // #29 (id 30) — X-Ray hormone căng thẳng (Cortisol) dâng cao làm mạch máu co hẹp lại
  KAZ.shot({
    ...V.mkShotConfig(META72[29]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 5, pitchBlack: true, noDesk: true });
      const camera = K.camera(36);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 5 });

      scene.background = new T.Color(0x16030a);
      lights.hemi.intensity = 0.45;
      const tunnel = new T.Group();
      tunnel.position.set(0, 1.48, 0);
      tunnel.add(new T.Mesh(new T.CylinderGeometry(0.85, 0.85, 6.0, 20, 1, true), new T.MeshBasicMaterial({ color: 0x3b0712, side: T.BackSide })));

      const rings = [];
      for (let i = 0; i < 6; i++) {
        const r = new T.Mesh(new T.TorusGeometry(0.62, 0.06, 10, 24), K.toonMat(0x991b1b));
        r.position.z = 1.6 - i * 0.75;
        tunnel.add(r);
        rings.push(r);
      }

      const rng = K.rng(290);
      const cortisols = [];
      for (let i = 0; i < 16; i++) {
        const c = new T.Mesh(new T.OctahedronGeometry(0.065, 0), K.glow(0xf59e0b, 1.4));
        c.userData = { x: (rng() - 0.5) * 0.65, y: (rng() - 0.5) * 0.65, ph: rng() };
        tunnel.add(c);
        cortisols.push(c);
      }
      scene.add(tunnel);

      return {
        scene, camera,
        update(t, k) {
          const sq = 1.0 - V.smooth(0.10, 0.85, k) * 0.36;
          rings.forEach((r) => r.scale.set(sq, sq, 1));
          cortisols.forEach((c) => {
            const z = ((t * 1.8 + c.userData.ph * 4.0) % 4.0) - 2.2;
            c.position.set(c.userData.x * sq, c.userData.y * sq, z);
            c.rotation.y = t * 3.0;
          });
          camera.position.set(0, 1.48, 2.35 - k * 0.35);
          camera.lookAt(0, 1.48, -1.0);
          updateLens(t, k);
        }
      };
    }
  });

  // #30 (id 31) — X-Ray tế bào bảo vệ miễn dịch chậm chạp hẳn đi khi thiếu ngủ
  KAZ.shot({
    ...V.mkShotConfig(META72[30]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 5, pitchBlack: true, noDesk: true });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 5 });

      scene.background = new T.Color(0x050b18);
      lights.hemi.intensity = 0.55;
      const cav = new T.Group();
      cav.position.set(0, 1.48, 0);
      cav.add(new T.Mesh(new T.SphereGeometry(2.4, 18, 14), new T.MeshBasicMaterial({ color: 0x0b162b, side: T.BackSide })));

      const rng = K.rng(305);
      const guards = [];
      for (let i = 0; i < 6; i++) {
        const mat = K.glow(0x38bdf8, 1.15);
        const g = new T.Mesh(new T.IcosahedronGeometry(0.14, 1), mat);
        g.userData = { bx: (i - 2.5) * 0.42, by: (rng() - 0.5) * 0.55, bz: (rng() - 0.5) * 0.45, ph: rng() * 6 };
        cav.add(g);
        guards.push({ g, mat });
      }
      const specks = [];
      for (let i = 0; i < 20; i++) {
        const s = new T.Mesh(new T.SphereGeometry(0.032, 8, 8), K.toonMat(0x475569));
        s.userData = { x: (rng() - 0.5) * 2.2, y: (rng() - 0.5) * 1.1, ph: rng() * 4 };
        cav.add(s);
        specks.push(s);
      }
      scene.add(cav);

      return {
        scene, camera,
        update(t, k) {
          const slow = V.smooth(0.10, 0.85, k);
          guards.forEach(({ g, mat }) => {
            mat.emissiveIntensity = 1.25 - slow * 0.85;
            const amp = 0.14 * (1 - slow * 0.78);
            g.position.set(g.userData.bx + Math.sin(t * 1.5 + g.userData.ph) * amp, g.userData.by + Math.cos(t * 1.2 + g.userData.ph) * amp, g.userData.bz);
          });
          specks.forEach((s) => {
            s.position.set(((s.userData.x + t * 0.35 + 1.2) % 2.4) - 1.2, s.userData.y, 0.25);
          });
          camera.position.set(0.15 - k * 0.30, 1.48, 2.25);
          camera.lookAt(0, 1.48, 0);
          updateLens(t, k);
        }
      };
    }
  });

  // #31 (id 32, speaker: sujeto) — Nhiệt kế 22°C hoàn toàn ấm áp nhưng S-264 vẫn khoanh tay run lạnh
  KAZ.shot({
    ...V.mkShotConfig(META72[31]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 5, deskZ: 1.05 });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 5 });

      const { tex } = V.mkPanelTex(256, 128, (ctx) => {
        ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, 256, 128);
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, 248, 120);
        ctx.fillStyle = '#38bdf8'; ctx.font = '900 56px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('22 C', 128, 64);
      });
      const thermo = new T.Mesh(new T.PlaneGeometry(1.10, 0.55), new T.MeshBasicMaterial({ map: tex }));
      thermo.position.set(0.92, 2.12, -2.90);
      scene.add(thermo);

      const subj = V.mkDecaySubject(K, { day: 5 });
      subj.group.position.set(-0.18, 0, 0.20);
      scene.add(subj.group);

      return {
        scene, camera,
        update(t, k) {
          const sh = Math.sin(t * 36) * 0.015;
          subj.drawFace({
            mood: k < 0.48 ? 'sad' : 'fear',
            meta: META72[31],
            lookX: k < 0.35 ? 0.32 : 0.0,
            grimace: 0.42,
            t
          });
          subj.applyTremor(t, 1.8);
          subj.parts.armL.rotation.x = -0.85; subj.parts.armL.rotation.z = -0.58 + sh;
          subj.parts.armR.rotation.x = -0.85; subj.parts.armR.rotation.z = 0.58 - sh;
          camera.position.set(-0.35 + k * 0.25, 1.50, 2.75);
          camera.lookAt(0.10, 1.38, -0.15);
          updateLens(t, k);
        }
      };
    }
  });

  // #32 (id 33, speaker: doctora) — Bác sĩ ghi chú cẩn thận lên kẹp hồ sơ khi giọng S-264 chậm dần
  KAZ.shot({
    ...V.mkShotConfig(META72[32]),
    setup(K) {
      const { scene } = V.setupDecayRoom(K, { day: 5 });
      const camera = K.camera(35);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 5 });

      const subj = V.mkDecaySubject(K, { day: 5 });
      subj.group.position.set(-0.55, 0, 0.95);
      subj.group.rotation.y = Math.PI - 0.28;
      scene.add(subj.group);

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(0.75, 0, -0.68);
      doc.rotation.y = -0.32;
      scene.add(doc);

      const clip = V.celBox(K, 0.34, 0.03, 0.44, 0xf8fafc, { y: -0.02, z: 0.14 });
      doc.parts.handL.add(clip);
      const pen = V.celCyl(K, 0.014, 0.011, 0.24, 8, 0x38bdf8, { y: -0.04, z: 0.10, rx: Math.PI / 2 });
      doc.parts.handR.add(pen);

      return {
        scene, camera,
        update(t, k) {
          subj.drawFace({ mood: 'dazed', meta: META72[32], t });
          subj.applyTremor(t, 1.3);
          doc.parts.head.rotation.set(0.06, -0.08, 0);
          V.syncDoc(doc, META72[32], t, { mood: 'focus' });
          doc.parts.armL.rotation.x = -1.05;
          doc.parts.armR.rotation.x = -1.10 + Math.sin(t * 9) * 0.06;
          doc.parts.armR.rotation.z = 0.25 + Math.cos(t * 7) * 0.04;
          camera.position.set(1.15 - k * 0.35, 1.56, 2.55);
          camera.lookAt(0.05, 1.24, 0.10);
          updateLens(t, k);
        }
      };
    }
  });

  // #33 (id 34) — Re-hook sang Đêm thứ 6: Ánh đèn phòng hạ tối từng nhịp khi S-264 nhìn về cửa hành lang
  KAZ.shot({
    ...V.mkShotConfig(META72[33]),
    setup(K) {
      const { scene, lights } = V.setupDecayRoom(K, { day: 6, deskZ: 1.00 });
      const camera = K.camera(32);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 6 });

      const subj = V.mkDecaySubject(K, { day: 6 });
      subj.group.position.set(0, 0, 0.20);
      scene.add(subj.group);

      return {
        scene, camera,
        update(t, k) {
          lights.hemi.intensity = 0.72 - k * 0.45;
          lights.keyLight.intensity = 1.9 - k * 0.85;
          subj.drawFace({
            mood: k < 0.55 ? 'tired' : 'dazed',
            meta: META72[33],
            lookX: -0.35 * k,
            grimace: 0.35,
            t
          });
          subj.applyTremor(t, 1.3);
          subj.parts.head.rotation.y = -0.25 * V.smooth(0.25, 0.85, k);
          camera.position.set(-0.25 + k * 0.30, 1.48, 2.55 - k * 0.25);
          camera.lookAt(0, 1.38, 0.20);
          updateLens(t, k);
        }
      };
    }
  });

  // #34 (id 35) — Ngày 6: Đi loạng choạng dọc hành lang tối cầm tay nhẹ + film grain
  KAZ.shot({
    ...V.mkShotConfig(META72[34]),
    setup(K) {
      const { scene } = V.setupDecayRoom(K, { day: 6, hallway: true });
      const camera = K.camera(38);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 6 });

      const subj = V.mkDecaySubject(K, { day: 6 });
      subj.group.rotation.y = Math.PI;
      scene.add(subj.group);

      return {
        scene, camera,
        update(t, k) {
          const z = 2.4 - k * 4.2;
          const sway = Math.sin(t * 2.4) * 0.14;
          subj.group.position.set(sway, 0, z);
          const stride = Math.sin(t * 4.5);
          subj.parts.legL.rotation.x = stride * 0.34;
          subj.parts.legR.rotation.x = -stride * 0.34;
          subj.parts.torso.rotation.z = sway * 0.5;
          subj.drawFace({ mood: 'dazed', meta: META72[34], t });
          subj.applyTremor(t, 1.4);

          camera.position.set(sway * 0.5, 1.55, z + 2.45);
          camera.lookAt(sway * 0.6, 1.35, z - 2.0);
          updateLens(t, k);
        }
      };
    }
  });

  // #35 (id 36, speaker: sujeto) — Ngày 6 Ảo giác: S-264 hoảng sợ nhìn cây treo áo khoác biến thành bóng người cao -> bật đèn nhẹ nhõm
  KAZ.shot({
    ...V.mkShotConfig(META72[35]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 6, hallway: true });
      const camera = K.camera(38);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 6 });

      const subj = V.mkDecaySubject(K, { day: 6 });
      subj.group.position.set(-0.55, 0, -1.15);
      subj.group.rotation.y = 0.65;
      scene.add(subj.group);

      // Cây treo áo khoác vặn xoắn hình khối trong bóng tối -> bóng người cao lêu nghêu
      const rack = new T.Group();
      rack.position.set(0.92, 0, -0.35);
      const pole = V.celCyl(K, 0.05, 0.07, 1.85, 12, 0x3b281c, { y: 0.92 });
      const base = V.celCyl(K, 0.28, 0.32, 0.08, 16, 0x261a12, { y: 0.04 });
      const coatHead = V.celGeom(K, new T.SphereGeometry(0.16, 14, 12), 0xe2e8f0, { y: 1.88 });
      const coatBody = V.celCyl(K, 0.14, 0.34, 1.18, 14, 0xcbd5e1, { y: 1.25 });
      const armL = V.celGeom(K, new T.CapsuleGeometry(0.055, 0.55, 6, 10), 0xcbd5e1, { x: -0.24, y: 1.35, rz: 0.22 });
      const armR = V.celGeom(K, new T.CapsuleGeometry(0.055, 0.55, 6, 10), 0xcbd5e1, { x: 0.24, y: 1.35, rz: -0.22 });
      const glareL = new T.Mesh(new T.SphereGeometry(0.025, 8, 8), K.glow(0xfef08a, 1.6));
      glareL.position.set(-0.06, 1.90, 0.14);
      const glareR = new T.Mesh(new T.SphereGeometry(0.025, 8, 8), K.glow(0xfef08a, 1.6));
      glareR.position.set(0.06, 1.90, 0.14);
      rack.add(base, pole, coatBody, coatHead, armL, armR, glareL, glareR);
      scene.add(rack);

      // Công tắc đèn tường ở bên phải
      const swPlate = V.celBox(K, 0.18, 0.28, 0.05, 0xe2e8f0, { x: 2.04, y: 1.35, z: -1.0 });
      const swBtn = V.celBox(K, 0.05, 0.09, 0.06, 0x475569, { x: 2.00, y: 1.35, z: -1.0 });
      scene.add(swPlate, swBtn);

      return {
        scene, camera,
        update(t, k) {
          const lightOn = k >= 0.62;
          const creep = lightOn ? 0.0 : V.smooth(0.08, 0.52, k);

          lights.keyLight.intensity = lightOn ? 2.55 : 0.45;
          lights.hemi.intensity = lightOn ? 1.45 : 0.32;
          lights.rimL.intensity = lightOn ? 1.25 : 1.75;

          rack.scale.y = 1.0 + creep * 0.28;
          rack.rotation.z = creep * Math.sin(t * 2.2) * 0.06;
          armL.rotation.z = 0.22 + creep * 0.32;
          armR.rotation.z = -0.22 - creep * 0.32;
          glareL.visible = creep > 0.30 && !lightOn;
          glareR.visible = creep > 0.30 && !lightOn;
          coatHead.scale.setScalar(lightOn ? 0.35 : (0.5 + creep * 0.75));
          swBtn.position.x = lightOn ? 1.98 : 2.01;

          subj.drawFace({
            mood: lightOn ? 'relieved' : 'fear',
            meta: META72[35],
            lookX: lightOn ? 0.15 : 0.35,
            t
          });
          subj.applyTremor(t, lightOn ? 0.5 : 1.7);
          subj.parts.head.rotation.y = lightOn ? 0.10 : 0.18;
          subj.parts.armL.rotation.x = lightOn ? -0.10 : -0.35;
          subj.parts.armR.rotation.x = lightOn ? -0.10 : -0.45;

          camera.position.set(0.10 + k * 0.12, 1.46, 2.75 - k * 0.35);
          camera.lookAt(0.15, 1.36, -0.85);
          updateLens(t, k, lightOn ? 0 : 0.008);
        }
      };
    }
  });

  // #36 (id 37, speaker: narrador) — Ngày 7: Lùi sát tường, hốc mắt sâu, ngực phập phồng nhìn cây móc áo vô hại
  KAZ.shot({
    ...V.mkShotConfig(META72[36]),
    setup(K) {
      const { scene } = V.setupDecayRoom(K, { day: 7, hallway: true });
      const camera = K.camera(32);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 7 });

      const subj = V.mkDecaySubject(K, { day: 7 });
      subj.group.position.set(-1.58, 0, -0.4);
      subj.group.rotation.y = 0.95;
      scene.add(subj.group);

      // Cây treo áo bình thường xa phía sau
      scene.add(V.celCyl(K, 0.05, 0.06, 1.85, 10, 0x3b281c, { x: 0.45, y: 0.92, z: -3.2 }));
      scene.add(V.celCyl(K, 0.14, 0.32, 1.05, 12, 0xe2e8f0, { x: 0.45, y: 1.25, z: -3.2 }));

      return {
        scene, camera,
        update(t, k) {
          subj.drawFace({
            mood: 'fear',
            meta: META72[36],
            lookX: 0.48,
            grimace: 0.5,
            sweat: true,
            t
          });
          subj.applyTremor(t, 1.6);
          subj.parts.torso.scale.z = 1.0 + Math.sin(t * 7.2) * 0.055;
          camera.position.set(0.15 - k * 0.25, 1.52, 1.65);
          camera.lookAt(-1.25, 1.38, -0.55);
          updateLens(t, k);
        }
      };
    }
  });

  // #37 (id 38, speaker: doctora) — Ngày 7: Trong phòng u tối, bác sĩ bấm giờ yêu cầu đếm ngược 100 trừ 7
  KAZ.shot({
    ...V.mkShotConfig(META72[37]),
    setup(K) {
      const { scene } = V.setupDecayRoom(K, { day: 7 });
      const camera = K.camera(35);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 7 });

      const subj = V.mkDecaySubject(K, { day: 7 });
      subj.group.position.set(-0.55, 0, 0.95);
      subj.group.rotation.y = Math.PI - 0.28;
      scene.add(subj.group);

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(1.05, 0, -0.65);
      doc.rotation.y = -0.38;
      scene.add(doc);

      return {
        scene, camera,
        update(t, k) {
          subj.drawFace({ mood: 'tired', meta: META72[37], grimace: 0.35, t });
          subj.applyTremor(t, 1.6);
          doc.parts.head.rotation.set(0.03, -0.10, 0);
          V.syncDoc(doc, META72[37], t, { mood: 'calm' });
          doc.parts.armR.rotation.x = -0.65 + Math.sin(t * 2.4) * 0.06;
          camera.position.set(0.85 - k * 0.35, 1.50, 3.05 - k * 0.2);
          camera.lookAt(0.15, 1.28, 0.30);
          updateLens(t, k);
        }
      };
    }
  });


  // #38 (id 39, speaker: sujeto) — Ngày 7 Đứt gãy trí nhớ lúc "65": Căn phòng rã ra biến mất vào khoảng đen kịt, chỉ còn chiếc ghế lơ lửng
  KAZ.shot({
    ...V.mkShotConfig(META72[38]),
    setup(K) {
      const T = K.THREE;
      const { scene, roomGroup, deskGroup, lights } = V.setupDecayRoom(K, { day: 7, deskZ: 1.20 });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 7 });

      let baseFloor = null;
      scene.traverse((o) => {
        if (o.isMesh && o.geometry && o.geometry.type === 'PlaneGeometry' && o.geometry.parameters && o.geometry.parameters.width === 400) {
          baseFloor = o;
        }
      });
      const origBg = scene.background;
      const voidBg = new T.Color(0x020408);
      const origFogCol = scene.fog ? scene.fog.color.clone() : new T.Color(0x0d1424);

      // Ghế kim loại tối (luôn giữ lại lơ lửng giữa khoảng không đen kịt!)
      const chair = new T.Group();
      chair.position.set(0, 0, 0.25);
      chair.add(V.celBox(K, 0.66, 0.08, 0.62, 0x334155, { y: 0.48 }));
      chair.add(V.celBox(K, 0.66, 0.62, 0.08, 0x334155, { y: 0.80, z: -0.28 }));
      [[-0.26, -0.24], [0.26, -0.24], [-0.26, 0.24], [0.26, 0.24]].forEach(([cx, cz]) => {
        chair.add(V.celBox(K, 0.06, 0.48, 0.06, 0x1e293b, { x: cx, y: 0.24, z: cz }));
      });
      scene.add(chair);

      const subj = V.mkDecaySubject(K, { day: 7 });
      subj.group.position.set(0, 0.10, 0.25);
      scene.add(subj.group);

      // Chuỗi số nhẩm mờ bên trên: 100 -> 93 -> 86 -> 79 -> 72 -> 65...
      const { tex, cv, ctx } = V.mkPanelTex(512, 110, () => {});
      const numStrip = new T.Mesh(new T.PlaneGeometry(2.3, 0.50), new T.MeshBasicMaterial({ map: tex, transparent: true }));
      numStrip.position.set(0, 2.15, 0.25);
      scene.add(numStrip);

      return {
        scene, camera,
        update(t, k) {
          const freeze = k >= 0.45;
          const diss = V.smooth(0.46, 0.86, k);

          // Phòng thí nghiệm, bàn và mặt sàn y=0 trượt xuống vực đen tối hoàn toàn (không cắt qua ghế/vực)
          roomGroup.position.y = -diss * 7.5;
          roomGroup.visible = diss < 0.90;
          if (baseFloor) {
            baseFloor.position.y = -diss * 7.5;
            baseFloor.visible = diss < 0.85;
          }
          if (deskGroup) {
            deskGroup.position.y = -diss * 6.5;
            deskGroup.rotation.x = diss * 0.45;
            deskGroup.visible = diss < 0.88;
          }
          scene.background = diss > 0.48 ? voidBg : origBg;
          if (scene.fog) scene.fog.color.copy(origFogCol).lerp(voidBg, diss);
          lights.hemi.intensity = 0.65 * (1 - diss * 0.72);
          lights.rimL.intensity = 1.65 + diss * 0.85;

          // Hiển thị bước đếm ngược tới 65 rồi khựng lại
          ctx.clearRect(0, 0, cv.width, cv.height);
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          const seq = k < 0.14 ? '100 ... 93' : k < 0.28 ? '86 ... 79' : k < 0.44 ? '72 ... 65' : '65 ... ?';
          ctx.fillStyle = freeze ? '#fb7185' : 'rgba(203, 213, 225, 0.82)';
          ctx.font = '800 44px monospace';
          ctx.fillText(seq, 256, 55);
          tex.needsUpdate = true;
          numStrip.visible = diss < 0.82;

          subj.drawFace({
            mood: freeze ? 'fear' : 'dazed',
            meta: META72[38],
            t
          });
          subj.applyTremor(t, freeze ? 0.4 : 1.5);

          camera.position.set(0.35 * (1 - diss), 1.48 + diss * 0.25, 2.55 + diss * 1.45);
          camera.lookAt(0, 1.15, 0.25);
          updateLens(t, k);
        }
      };
    }
  });

  // #39 (id 40) — X-Ray vùng lưu giữ ký ức mới (Hippocampus): các khối ký ức trượt rơi xuống vực đen trước khi kịp lưu
  KAZ.shot({
    ...V.mkShotConfig(META72[39]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 7, pitchBlack: true, noDesk: true });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 7 });

      scene.background = new T.Color(0x030712);
      lights.hemi.intensity = 0.6;
      const cav = new T.Group();
      cav.position.set(0, 1.48, 0);
      cav.add(new T.Mesh(new T.SphereGeometry(2.5, 18, 14), new T.MeshBasicMaterial({ color: 0x030712, side: T.BackSide })));

      // Bệ lưu trữ nghiêng dốc về mép vực tối
      const shelf = V.celBox(K, 1.85, 0.12, 0.72, 0x1e293b, { x: -0.25, y: -0.25, rz: -0.18 });
      cav.add(shelf);

      const cubes = [];
      for (let i = 0; i < 4; i++) {
        const c = new T.Mesh(new T.BoxGeometry(0.22, 0.22, 0.22), K.glow(0x38bdf8, 1.2));
        c.userData = { ph: i * 0.25 };
        cav.add(c);
        cubes.push(c);
      }
      scene.add(cav);

      return {
        scene, camera,
        update(t, k) {
          cubes.forEach((c) => {
            const p = (t * 0.42 + c.userData.ph) % 1;
            const drop = V.smooth(0.60, 0.98, p);
            c.position.set(-0.95 + p * 1.95, 0.05 - p * 0.22 - drop * 1.15, 0);
            c.rotation.set(drop * 2.0, p * 2.0, drop * 1.5);
          });
          camera.position.set(0, 1.62, 3.15);
          camera.lookAt(0.10, 1.25, 0);
          updateLens(t, k);
        }
      };
    }
  });

  // #40 (id 41) — X-Ray trung tâm báo động cảm xúc (Amygdala) bật đỏ +60% khi phanh vùng trán suy yếu
  KAZ.shot({
    ...V.mkShotConfig(META72[40]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 7, pitchBlack: true, noDesk: true });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 7 });

      scene.background = new T.Color(0x09040a);
      lights.hemi.intensity = 0.45;
      const cav = new T.Group();
      cav.position.set(0, 1.48, 0);
      cav.add(new T.Mesh(new T.SphereGeometry(2.5, 18, 14), new T.MeshBasicMaterial({ color: 0x09040a, side: T.BackSide })));

      // Phanh vùng trán phía trước mờ yếu
      const brake = new T.Mesh(new T.BoxGeometry(0.85, 0.24, 0.24), new T.MeshBasicMaterial({ color: 0x334155 }));
      brake.position.set(0, 0.45, 0.15);
      cav.add(brake);

      // Hai nhân báo động đỏ rực đập mạnh
      const matA = K.glow(0xef4444, 1.8);
      const amyL = new T.Mesh(new T.SphereGeometry(0.22, 16, 14), matA);
      amyL.position.set(-0.34, -0.05, 0);
      const amyR = new T.Mesh(new T.SphereGeometry(0.22, 16, 14), matA);
      amyR.position.set(0.34, -0.05, 0);
      const ring = new T.Mesh(new T.RingGeometry(0.52, 0.62, 32), new T.MeshBasicMaterial({ color: 0xf87171, transparent: true, opacity: 0.75, side: T.DoubleSide }));
      ring.position.set(0, -0.05, -0.1);
      cav.add(amyL, amyR, ring);
      scene.add(cav);

      return {
        scene, camera,
        update(t, k) {
          const pulse = 1.0 + Math.abs(Math.sin(t * 6.5)) * 0.48;
          amyL.scale.setScalar(pulse);
          amyR.scale.setScalar(pulse);
          ring.scale.setScalar(0.8 + ((t * 1.4) % 1) * 1.3);
          ring.material.opacity = (1 - ((t * 1.4) % 1)) * 0.85;
          camera.position.set(0, 1.48, 2.65 - k * 0.20);
          camera.lookAt(0, 1.46, 0);
          updateLens(t, k);
        }
      };
    }
  });

  // #41 (id 42, speaker: narrador) — Cú máy X-Ray #2: Ôm ngực -> lao xuyên lồng ngực -> tim đập dồn làm rung máy quay + mạch máu co thắt -> rút ra phòng
  KAZ.shot({
    ...V.mkShotConfig(META72[41]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 8, noDesk: true });
      const camera = K.camera(36);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 8 });

      const subj = V.mkDecaySubject(K, { day: 8 });
      subj.group.position.set(0, 0, 0);
      scene.add(subj.group);

      // Nội thất tim + mạch máu co thắt nằm tại ngực y=1.06
      const heartCav = new T.Group();
      heartCav.position.set(0, 1.06, 0);
      const cavShell = new T.Mesh(new T.SphereGeometry(0.28, 16, 12), new T.MeshBasicMaterial({ color: 0x160509, side: T.BackSide }));
      heartCav.add(cavShell);

      const heartCore = new T.Group();
      heartCore.add(V.celGeom(K, new T.SphereGeometry(0.055, 14, 12), 0xdc2626, { x: -0.028, y: 0.022 }));
      heartCore.add(V.celGeom(K, new T.SphereGeometry(0.055, 14, 12), 0xdc2626, { x: 0.028, y: 0.022 }));
      heartCore.add(V.celGeom(K, new T.ConeGeometry(0.072, 0.11, 14), 0xdc2626, { y: -0.035, rx: Math.PI }));
      heartCav.add(heartCore);

      // 4 mạch máu chạy hai bên bị co thắt hẹp lại theo thời gian
      const vessels = [-0.14, -0.09, 0.09, 0.14].map((vx, i) => {
        const v = V.celCyl(K, 0.022, 0.022, 0.42, 10, 0x991b1b, { x: vx, z: (i % 2 === 0 ? 0.04 : -0.04), rz: vx * 0.8 });
        heartCav.add(v);
        return v;
      });
      scene.add(heartCav);

      return {
        scene, camera,
        update(t, k) {
          const zoomIn = k < 0.5 ? V.smooth(0.05, 0.30, k) : 1.0 - V.smooth(0.72, 0.96, k);
          heartCav.visible = zoomIn > 0.35;
          subj.group.visible = zoomIn < 0.82;
          lights.hemi.intensity = 0.72 - zoomIn * 0.55;

          subj.drawFace({
            mood: k < 0.25 ? 'pained' : 'fear',
            meta: META72[41],
            grimace: 0.65,
            t
          });
          subj.applyTremor(t, 1.5);
          subj.parts.armL.rotation.x = -0.95; subj.parts.armL.rotation.z = -0.35;
          subj.parts.armR.rotation.x = -0.95; subj.parts.armR.rotation.z = 0.35;

          // Tim đập dồn dập (1.5 Hz) kích rung lắc máy quay mạnh ở giữa pha X-Ray
          const beat = Math.pow(Math.max(0, Math.sin(t * 4.8)), 6);
          heartCore.scale.setScalar(0.92 + beat * 0.28);
          const squeeze = 1.0 - V.clamp01(k) * 0.52;
          vessels.forEach((v) => v.scale.set(squeeze, 1.0, squeeze));

          camera.position.set(0, 1.15 - zoomIn * 0.09, 2.05 - zoomIn * 1.78);
          camera.lookAt(0, 1.10 - zoomIn * 0.04, 0);
          updateLens(t, k, zoomIn * beat * 0.028);
        }
      };
    }
  });

  // #42 (id 43, speaker: sujeto) — Ngày 8: Bác sĩ ném bóng bàn nhẹ, S-264 phản xạ trễ chụp hụt làm bóng rơi khỏi bàn
  KAZ.shot({
    ...V.mkShotConfig(META72[42]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 8 });
      const camera = K.camera(36);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 8 });

      const subj = V.mkDecaySubject(K, { day: 8 });
      subj.group.position.set(-0.22, 0, 0.95);
      subj.group.rotation.y = -2.62;
      scene.add(subj.group);

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(0.35, 0, -0.68);
      doc.rotation.y = -0.45;
      scene.add(doc);

      const ball = V.celGeom(K, new T.SphereGeometry(0.056, 14, 12), 0xf8fafc, {});
      scene.add(ball);

      return {
        scene, camera,
        update(t, k) {
          const toss = V.smooth(0.02, 0.20, k);
          doc.parts.torso.rotation.x = 0.16 * toss;
          doc.parts.armR.rotation.x = -0.25 - toss * 1.15;
          doc.parts.armR.scale.y = 1.0 + toss * 0.30;
          doc.parts.head.rotation.set(0.05, -0.10, 0);
          V.syncDoc(doc, META72[42], t, { mood: 'focus' });

          const roll = V.clamp01((k - 0.10) / 0.55);
          const fall = V.smooth(0.65, 0.95, k);
          ball.position.set(
            0.15 - roll * 0.33 - fall * 0.55,
            0.94 - fall * 0.85,
            -0.22 + roll * 0.84 + fall * 0.18
          );

          const grab = V.smooth(0.52, 0.78, k);
          subj.drawFace({
            mood: k < 0.60 ? 'dazed' : 'sad',
            meta: META72[42],
            lookY: 0.45,
            t
          });
          subj.applyTremor(t, 1.8);
          subj.parts.armR.scale.y = 1.0 + grab * 0.48;
          subj.parts.armR.rotation.x = -0.45 - grab * 0.95;

          camera.position.set(-2.55 + k * 0.20, 1.66, 0.15);
          camera.lookAt(0.05, 1.24, 0.15);
          updateLens(t, k);
        }
      };
    }
  });

  // #43 (id 44, Chuyện thật #3) — Thủy thủ đi biển đêm một mình dễ nghe tiếng vọng & nhìn nhầm bóng trên boong tàu
  KAZ.shot({
    ...V.mkShotConfig(META72[43]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 7, pitchBlack: true, noDesk: true });
      const camera = K.camera(36);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 7 });

      scene.background = new T.Color(0x040b1a);
      lights.keyLight.color.setHex(0xbfdbfe);
      lights.keyLight.intensity = 1.15;
      lights.hemi.intensity = 0.55;

      // Mặt biển đêm + vệt ánh trăng bạc phản chiếu trên sóng
      const sea = new T.Mesh(new T.PlaneGeometry(28, 28), new T.MeshBasicMaterial({ color: 0x071a33 }));
      sea.rotation.x = -Math.PI / 2;
      sea.position.y = 0.0;
      const moon = new T.Mesh(new T.CircleGeometry(0.58, 24), K.glow(0xe2e8f0, 1.1));
      moon.position.set(-1.9, 3.1, -9.8);
      scene.add(sea, moon);
      for (let wi = 0; wi < 6; wi++) {
        scene.add(V.celBox(K, 1.4 + wi * 0.35, 0.03, 0.14, 0x1e3a5f, { x: -1.6 + wi * 0.22, y: 0.02, z: -7.5 + wi * 1.1, cast: false }));
      }

      // Thuyền buồm gỗ một mình giữa đại dương (thân thuyền rõ mũi + buồm chính + đèn lái)
      const boat = new T.Group();
      boat.position.set(0, 0.18, -0.45);
      boat.rotation.y = 0.68;
      boat.add(V.celBox(K, 1.35, 0.32, 3.2, 0x452b1a, { y: 0.14 }));
      boat.add(V.celGeom(K, new T.ConeGeometry(0.68, 1.15, 4), 0x3b2314, { y: 0.15, z: 2.05, rx: Math.PI / 2, ry: Math.PI / 4 }));
      boat.add(V.celBox(K, 1.25, 0.08, 3.0, 0x785032, { y: 0.32 }));
      boat.add(V.celCyl(K, 0.045, 0.055, 2.0, 10, 0x29180d, { y: 1.30, z: -0.2 }));
      const sail = new T.Mesh(
        new T.ConeGeometry(0.82, 1.62, 3),
        K.toonMat(0xe2e8f0)
      );
      sail.position.set(0.08, 1.38, -0.25);
      sail.scale.set(0.12, 1.0, 1.0);
      boat.add(sail);
      boat.add(V.celGeom(K, new T.SphereGeometry(0.08, 10, 8), 0xfef08a, { x: 0, y: 0.62, z: -1.35, emissive: 0xf59e0b }));
      scene.add(boat);

      return {
        scene, camera,
        update(t, k) {
          boat.rotation.z = Math.sin(t * 1.4) * 0.06;
          boat.rotation.x = Math.cos(t * 1.1) * 0.04;
          camera.position.set(0.95 - k * 0.45, 1.55, 4.85);
          camera.lookAt(0, 1.18, -0.5);
          updateLens(t, k);
        }
      };
    }
  });

  // #44 (id 45, speaker: doctora) — CRITICAL FIX: Bác sĩ nói nhẹ qua bàn (khẩu hình rõ) trong khi S-264 nheo mắt nghiêng tai nghe sóng âm méo
  KAZ.shot({
    ...V.mkShotConfig(META72[44]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 8 });
      const camera = K.camera(37);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 8 });

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(-0.65, 0, -0.68);
      doc.rotation.y = 0.28;
      scene.add(doc);

      const subj = V.mkDecaySubject(K, { day: 8 });
      subj.group.position.set(0.72, 0, 0.88);
      subj.group.rotation.y = -1.88;
      scene.add(subj.group);

      const waves = [];
      for (let i = 0; i < 4; i++) {
        const w = new T.Mesh(
          new T.RingGeometry(0.14, 0.19, 24),
          new T.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72, side: T.DoubleSide })
        );
        w.rotation.y = 0.72;
        w.userData = { ph: i * 0.25 };
        scene.add(w);
        waves.push(w);
      }

      return {
        scene, camera,
        update(t, k) {
          doc.parts.head.rotation.set(0.0, 0.08, 0);
          V.syncDoc(doc, META72[44], t, { mood: 'calm' });
          doc.parts.armR.rotation.x = -0.38 + Math.sin(t * 2.8) * 0.08;

          subj.drawFace({
            mood: k < 0.55 ? 'dazed' : 'fear',
            meta: META72[44],
            eyeOpen: 0.46,
            lookX: -0.35,
            grimace: 0.35,
            t
          });
          subj.applyTremor(t, 1.5);
          subj.parts.head.rotation.y = 0.18;
          subj.parts.head.rotation.z = -0.12 + Math.sin(t * 19) * 0.015;

          waves.forEach((w) => {
            const p = (t * 0.75 + w.userData.ph) % 1;
            const warp = Math.sin(t * 9 + p * 6) * 0.10;
            w.position.set(-0.52 + p * 1.10, 1.48 + warp, -0.48 + p * 1.20);
            w.scale.set(0.9 + p * 1.3, 0.9 + p * 0.55 + Math.abs(warp), 1);
            w.rotation.z = p * 0.65 * Math.sin(t * 4);
            w.material.opacity = (1 - p) * 0.72;
          });

          camera.position.set(-2.05 + k * 0.18, 1.56, 2.05 - k * 0.15);
          camera.lookAt(0.0, 1.32, 0.10);
          updateLens(t, k);
        }
      };
    }
  });

  // #45 (id 46) — Re-hook sang Ngày 9-10: Đèn đỉnh đầu gắt ép hốc mắt sâu hoắm + rung máy cầm tay
  KAZ.shot({
    ...V.mkShotConfig(META72[45]),
    setup(K) {
      const { scene, lights } = V.setupDecayRoom(K, { day: 9, topDown: true, deskZ: 1.00 });
      const camera = K.camera(31);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 9, grainAlpha: 0.10, shakeAmp: 0.018 });

      const subj = V.mkDecaySubject(K, { day: 9 });
      subj.group.position.set(0, 0, 0.20);
      scene.add(subj.group);

      return {
        scene, camera,
        update(t, k) {
          lights.hemi.intensity = 0.65 - k * 0.28;
          subj.drawFace({
            mood: 'tired',
            meta: META72[45],
            pupilR: 14.5,
            grimace: 0.45,
            t
          });
          subj.applyTremor(t, 1.8);
          camera.position.set(-0.20 + k * 0.20, 1.54, 2.55 - k * 0.25);
          camera.lookAt(0, 1.42, 0.20);
          updateLens(t, k);
        }
      };
    }
  });

  // #46 (id 47) — Ngày 9-10 Ánh sáng top-down gắt: hốc mắt sâu hoắm như hộp sọ + grain + rung tay
  KAZ.shot({
    ...V.mkShotConfig(META72[46]),
    setup(K) {
      const { scene } = V.setupDecayRoom(K, { day: 10, topDown: true, deskZ: 1.00 });
      const camera = K.camera(29);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 10, grainAlpha: 0.12, shakeAmp: 0.022 });

      const subj = V.mkDecaySubject(K, { day: 10 });
      subj.group.position.set(0, 0, 0.20);
      scene.add(subj.group);

      return {
        scene, camera,
        update(t, k) {
          subj.drawFace({
            mood: 'sad',
            meta: META72[46],
            pupilR: 15.0,
            grimace: 0.52,
            t
          });
          subj.applyTremor(t, 2.0);
          camera.position.set(0.15 - k * 0.28, 1.54, 2.35);
          camera.lookAt(0, 1.46, 0.20);
          updateLens(t, k);
        }
      };
    }
  });

  // #47 (id 48, speaker: sujeto) — Ngày 10: Tay run bần bật chạm mép ngoài cốc nước làm mặt nước gợn sóng liên hồi
  KAZ.shot({
    ...V.mkShotConfig(META72[47]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 10, deskZ: 0.34 });
      const camera = K.camera(32);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 10 });

      const subj = V.mkDecaySubject(K, { day: 10 });
      subj.group.position.set(-0.34, 0, -0.22);
      scene.add(subj.group);

      // Cốc nước thủy tinh trên mặt bàn gỗ (nằm bên phải tay S-264)
      const glassGrp = new T.Group();
      glassGrp.position.set(0.14, 0.88, 0.22);
      const cupWall = new T.Mesh(
        new T.CylinderGeometry(0.135, 0.11, 0.32, 20, 1, true),
        new T.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.45, side: T.DoubleSide })
      );
      cupWall.position.y = 0.16;
      const waterBody = new T.Mesh(
        new T.CylinderGeometry(0.122, 0.102, 0.23, 20),
        new T.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.58 })
      );
      waterBody.position.y = 0.12;
      const ripples = [0, 1, 2].map(() => {
        const r = new T.Mesh(
          new T.RingGeometry(0.02, 0.04, 24),
          new T.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.85, side: T.DoubleSide })
        );
        r.rotation.x = -Math.PI / 2;
        r.position.y = 0.245;
        glassGrp.add(r);
        return r;
      });
      glassGrp.add(cupWall, waterBody);
      scene.add(glassGrp);

      return {
        scene, camera,
        update(t, k) {
          const reach = V.smooth(0.08, 0.28, k);
          const touch = k >= 0.24;
          const shake = touch ? Math.sin(t * 42) * 0.014 : 0;
          subj.drawFace({
            mood: k < 0.45 ? 'tired' : 'sad',
            meta: META72[47],
            lookX: 0.32,
            lookY: 0.22,
            grimace: 0.52,
            t
          });
          subj.applyTremor(t, 1.9);
          // Tay phải vươn ra chạm gọn mép TRÁI bên ngoài cốc (không đâm xuyên nước)
          subj.parts.armR.scale.y = 1.15;
          subj.parts.armR.rotation.x = -0.30 - reach * 0.72 + shake * 2.5;
          subj.parts.armR.rotation.z = 0.12;
          glassGrp.position.x = 0.14 + shake * 0.65;
          ripples.forEach((r, idx) => {
            const p = (t * 2.4 + idx * 0.33) % 1;
            r.scale.setScalar(0.5 + p * 2.4);
            r.material.opacity = touch ? (1 - p) * 0.85 : 0.15;
          });
          camera.position.set(0.58 - k * 0.20, 1.54, 2.24 - k * 0.14);
          camera.lookAt(-0.10, 1.24, 0.05);
          updateLens(t, k);
        }
      };
    }
  });

  // #48 (id 49, speaker: sujeto) — Ngày 10: Cận cảnh cơ hàm cứng đờ, môi khô nứt cố gắng cất lời
  KAZ.shot({
    ...V.mkShotConfig(META72[48]),
    setup(K) {
      const { scene } = V.setupDecayRoom(K, { day: 10, topDown: true, deskZ: 1.00 });
      const camera = K.camera(27);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 10, grainAlpha: 0.12, shakeAmp: 0.025 });

      const subj = V.mkDecaySubject(K, { day: 10 });
      subj.group.position.set(0, 0, 0.20);
      scene.add(subj.group);

      return {
        scene, camera,
        update(t, k) {
          subj.drawFace({
            mood: 'sad',
            meta: META72[48],
            eyeOpen: 0.50,
            grimace: 0.72,
            t
          });
          subj.applyTremor(t, 2.2);
          subj.parts.head.rotation.x = Math.sin(t * 24) * 0.012;
          camera.position.set(0.08, 1.52, 2.35 - k * 0.10);
          camera.lookAt(0, 1.44, 0.20);
          updateLens(t, k);
        }
      };
    }
  });

  // #49 (id 50) — Bài test vẽ vòng tròn trên giấy trắng: tay run rẩy vẽ nét gấp khúc không khép nổi vòng
  KAZ.shot({
    ...V.mkShotConfig(META72[49]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 10, topDown: true, deskZ: 0.85 });
      const camera = K.camera(30);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 10 });

      const subj = V.mkDecaySubject(K, { day: 10 });
      subj.group.position.set(0, 0, 0.05);
      scene.add(subj.group);

      const { tex, cv, ctx } = V.mkPanelTex(512, 512, () => {});
      const sheet = new T.Mesh(new T.PlaneGeometry(0.68, 0.68), new T.MeshBasicMaterial({ map: tex }));
      sheet.rotation.x = -Math.PI / 2;
      sheet.position.set(0, 0.89, 0.72);
      scene.add(sheet);

      const penArm = new T.Group();
      penArm.add(V.celGeom(K, new T.CapsuleGeometry(0.052, 0.36, 6, 10), 0xb59a84, { y: 0.22, rx: 0.45 }));
      penArm.add(V.celCyl(K, 0.014, 0.008, 0.22, 8, 0x38bdf8, { y: 0.02, z: -0.06, rx: 0.35 }));
      scene.add(penArm);

      return {
        scene, camera,
        update(t, k) {
          subj.drawFace({ mood: 'tired', meta: META72[49], lookY: 0.65, t });
          subj.applyTremor(t, 2.0);

          const prog = V.clamp01(k * 1.05);
          ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, 512, 512);
          ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 4; ctx.setLineDash([10, 10]);
          ctx.beginPath(); ctx.arc(256, 256, 145, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([]);
          ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 8; ctx.beginPath();
          const steps = Math.max(2, Math.floor(prog * 48));
          let lx = 256 + 145, ly = 256;
          for (let i = 0; i <= steps; i++) {
            const a = (i / 48) * Math.PI * 1.82;
            const jit = Math.sin(i * 4.7) * 26;
            const rr = 145 + jit;
            lx = 256 + Math.cos(a) * rr;
            ly = 256 + Math.sin(a) * rr;
            if (i === 0) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
          }
          ctx.stroke();
          tex.needsUpdate = true;

          penArm.position.set(((lx - 256) / 256) * 0.34, 0.96, 0.72 + ((ly - 256) / 256) * 0.34);
          camera.position.set(0.35 - k * 0.20, 1.85, 1.55);
          camera.lookAt(0, 0.89, 0.72);
          updateLens(t, k);
        }
      };
    }
  });

})();
