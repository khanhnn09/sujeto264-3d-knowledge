/* Kênh 3 (@Sujeto264 Cel-3D) Tập 01 v5 — Act 3 (Shots #50..#71) */

(() => {
  'use strict';
  const V = window.EP01V2;

  // #50 (NEW) — Bài test đi dọc vạch thẳng trên sàn: S-264 loạng choạng lệch hướng, bác sĩ giơ tay đỡ bên cạnh
  KAZ.shot({
    ...V.mkShotConfig(META72[50]),
    setup(K) {
      const { scene } = V.setupDecayRoom(K, { day: 10, noDesk: true });
      const camera = K.camera(36);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 10 });

      // Vạch thẳng màu trắng trên sàn nhà kéo dài rõ nét dưới chân
      const tape = V.celBox(K, 0.14, 0.016, 6.4, 0xf8fafc, { y: 0.008, z: 0.4, cast: false });
      scene.add(tape);

      const subj = V.mkDecaySubject(K, { day: 10 });
      scene.add(subj.group);

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(0.54, 0, -0.35);
      doc.rotation.y = -0.28;
      scene.add(doc);

      return {
        scene, camera,
        update(t, k) {
          const z = -1.05 + k * 1.35;
          const sway = Math.sin(k * Math.PI * 2.2) * 0.16;
          subj.group.position.set(sway - 0.14, 0, z);
          subj.drawFace({ mood: k < 0.5 ? 'dazed' : 'sad', lookX: sway * 1.2, meta: META72[50], t });
          subj.parts.torso.rotation.z = -sway * 0.40;
          subj.parts.armL.rotation.z = -0.32;
          subj.parts.armR.rotation.z = 0.34;
          doc.position.set(0.52, 0, z - 0.06);
          doc.parts.armL.scale.y = 1.22;
          doc.parts.armL.rotation.x = -0.58;
          doc.parts.armL.rotation.z = -0.62;
          doc.parts.head.rotation.x = 0.04;
          V.syncDoc(doc, META72[50], t, { mood: 'alert' });
          camera.position.set(0.24, 1.60, z + 2.75);
          camera.lookAt(0.14, 1.05, z + 0.10);
          updateLens(t, k);
        }
      };
    }
  });

  // #51 (NEW) — X-Ray hệ thống dọn rửa não (Glymphatic) bị tắc nghẽn bởi rác thải chuyển hóa xám
  KAZ.shot({
    ...V.mkShotConfig(META72[51]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 10, noDesk: true, pitchBlack: true });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 10 });

      lights.hemi.intensity = 0.55;
      const alley = new T.Group();
      alley.position.set(0, 1.48, 0);
      alley.add(new T.Mesh(new T.SphereGeometry(2.6, 18, 14), new T.MeshBasicMaterial({ color: 0x050914, side: T.BackSide })));

      // Hai dãy tế bào não hai bên tạo khe rãnh hẹp
      [-0.75, 0.75].forEach((cx) => {
        for (let i = 0; i < 4; i++) {
          alley.add(V.celGeom(K, new T.SphereGeometry(0.32, 14, 12), 0x1e3a5f, { x: cx, y: (i % 2 - 0.5) * 0.3, z: 0.9 - i * 0.65 }));
        }
      });

      // Các khối rác thải chuyển hóa xám ùn tắc ở giữa khe rãnh
      const rng = K.rng(510);
      const trash = [];
      for (let i = 0; i < 24; i++) {
        const m = V.celGeom(K, new T.DodecahedronGeometry(0.08 + rng() * 0.05, 0), 0x64748b, {
          x: (rng() - 0.5) * 0.65, y: (rng() - 0.5) * 0.45, z: (rng() - 0.5) * 1.8
        });
        alley.add(m);
        trash.push(m);
      }
      scene.add(alley);

      return {
        scene, camera,
        update(t, k) {
          trash.forEach((m, idx) => { m.rotation.x = t * 0.4 + idx; });
          camera.position.set(0, 1.50, 2.25 - k * 0.35);
          camera.lookAt(0, 1.48, -0.4);
          updateLens(t, k);
        }
      };
    }
  });

  // #52 (NEW) — X-Ray tiểu não (Cerebellum): các nhịp điều phối vận động nhấp nháy lệch pha nhau
  KAZ.shot({
    ...V.mkShotConfig(META72[52]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 10, noDesk: true, pitchBlack: true });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 10 });

      lights.hemi.intensity = 0.5;
      const cav = new T.Group();
      cav.position.set(0, 1.48, 0);
      cav.add(new T.Mesh(new T.SphereGeometry(2.5, 18, 14), new T.MeshBasicMaterial({ color: 0x040814, side: T.BackSide })));

      const nodes = [];
      [[-0.45, 0.15], [0, 0.25], [0.45, 0.15], [-0.28, -0.22], [0.28, -0.22]].forEach(([nx, ny], idx) => {
        const mat = K.glow(0x38bdf8, 1.2);
        const n = new T.Mesh(new T.SphereGeometry(0.15, 14, 12), mat);
        n.position.set(nx, ny, 0);
        cav.add(n);
        nodes.push({ n, mat, ph: idx * 1.7 });
      });
      scene.add(cav);

      return {
        scene, camera,
        update(t, k) {
          nodes.forEach(({ n, mat, ph }) => {
            const on = Math.sin(t * 14 + ph) > 0.25;
            mat.color.setHex(on ? 0xf59e0b : 0x1e293b);
            mat.emissive.setHex(on ? 0xf59e0b : 0x0f172a);
            mat.emissiveIntensity = on ? 1.5 : 0.2;
            n.scale.setScalar(on ? 1.15 : 0.88);
          });
          camera.position.set(0.20 - k * 0.40, 1.50, 2.35);
          camera.lookAt(0, 1.48, 0);
          updateLens(t, k);
        }
      };
    }
  });

  // #53 (NEW — Chuyện thật #4) — Năm 1959 phòng thu kính New York 200 giờ phát thanh liên tục
  KAZ.shot({
    ...V.mkShotConfig(META72[53]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 2, deskZ: 0.95 });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 5 });

      lights.keyLight.color.setHex(0xfde68a);
      lights.keyLight.intensity = 1.9;

      // Bảng hồ sơ niên đại 1959 · 200 H · RADIO đặt lệch phải rõ nét
      const { tex } = V.mkPanelTex(512, 220, (ctx) => {
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(0, 0, 512, 220);
        ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 502, 210);
        ctx.fillStyle = '#0f172a'; ctx.font = '900 72px monospace'; ctx.textAlign = 'center';
        ctx.fillText('1959', 256, 94);
        ctx.fillStyle = '#b45309'; ctx.font = '800 42px sans-serif';
        ctx.fillText('200 HORAS · CABINA', 256, 170);
      });
      const plaque = new T.Mesh(new T.PlaneGeometry(1.85, 0.80), new T.MeshBasicMaterial({ map: tex }));
      plaque.position.set(0.75, 2.26, -2.92);
      scene.add(plaque);

      // Phát thanh viên Cel-3D cổ điển ngồi sau bàn thu âm
      const host = new T.Group();
      host.position.set(-0.42, 0, 0.12);
      const torso = V.celGeom(K, new T.CapsuleGeometry(0.21, 0.25, 8, 14), 0x334155, { y: 0.94 });
      torso.scale.set(1.08, 1.0, 0.74);
      const head = V.celGeom(K, new T.SphereGeometry(0.29, 22, 18), 0xe8be98, { y: 1.54 });
      const hair = V.celGeom(K, new T.SphereGeometry(0.305, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), 0x1e293b, { y: 1.56, rx: -0.28 });
      const eyeL = new T.Mesh(new T.BoxGeometry(0.06, 0.015, 0.02), new T.MeshBasicMaterial({ color: 0x0f172a }));
      eyeL.position.set(-0.10, 1.54, 0.27);
      const eyeR = eyeL.clone(); eyeR.position.x = 0.10;
      const mouth = new T.Mesh(new T.BoxGeometry(0.08, 0.025, 0.02), new T.MeshBasicMaterial({ color: 0x7c2d12 }));
      mouth.position.set(0, 1.42, 0.27);
      host.add(torso, head, hair, eyeL, eyeR, mouth);
      scene.add(host);

      // Micro kim loại cổ điển trên bàn trước mặt phát thanh viên
      const mic = new T.Group();
      mic.position.set(-0.20, 0.88, 0.72);
      mic.add(V.celCyl(K, 0.11, 0.13, 0.04, 16, 0x1e293b, { y: 0.02 }));
      mic.add(V.celCyl(K, 0.02, 0.02, 0.34, 10, 0x94a3b8, { y: 0.19 }));
      mic.add(V.celGeom(K, new T.SphereGeometry(0.075, 14, 12), 0xcbd5e1, { y: 0.39 }));
      scene.add(mic);

      return {
        scene, camera,
        update(t, k) {
          mouth.scale.y = 0.6 + Math.abs(Math.sin(t * 6.5)) * 1.1;
          host.rotation.x = 0.06 * Math.sin(k * Math.PI);
          camera.position.set(0.35 - k * 0.28, 1.62, 3.05 - k * 0.25);
          camera.lookAt(-0.05, 1.48, -0.35);
          updateLens(t, k);
        }
      };
    }
  });

  // #54 (NEW) — Chiều ngày thứ 10: S-264 gục nặng đầu gần mặt bàn, mí mắt sắp khép hẳn
  KAZ.shot({
    ...V.mkShotConfig(META72[54]),
    setup(K) {
      const { scene, lights } = V.setupDecayRoom(K, { day: 10, topDown: true, deskZ: 0.95 });
      const camera = K.camera(32);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 10, grainAlpha: 0.12 });

      lights.hemi.intensity = 0.30;
      const subj = V.mkDecaySubject(K, { day: 10 });
      subj.group.position.set(0, 0, 0.15);
      scene.add(subj.group);

      return {
        scene, camera,
        update(t, k) {
          const sagHead = V.smooth(0.10, 0.90, k);
          const microNod = Math.max(0, Math.sin(t * 2.2));
          const isSleepDip = (k > 0.45 && microNod > 0.72) || k > 0.86;
          const mood = isSleepDip ? 'sleep' : 'tired';
          const eyeOpen = isSleepDip ? 0.02 : Math.max(0.14, 0.56 - sagHead * 0.32 - microNod * 0.18);
          subj.drawFace({ mood, eyeOpen, meta: META72[54], t });
          subj.parts.torso.rotation.x = 0.28 + sagHead * 0.16;
          subj.parts.head.rotation.x = 0.18 + sagHead * 0.20 + microNod * 0.06;
          subj.parts.armL.rotation.x = -1.18;
          subj.parts.armL.rotation.z = 0.22;
          subj.parts.armR.rotation.x = -1.18;
          subj.parts.armR.rotation.z = -0.22;
          subj.parts.armL.scale.y = 1.08;
          subj.parts.armR.scale.y = 1.08;
          camera.position.set(0.32 - k * 0.22, 1.48, 2.32);
          camera.lookAt(0, 1.18, 0.25);
          updateLens(t, k);
        }
      };
    }
  });

  // #55 (NEW) — Bác sĩ bắt mạch cổ tay lần cuối xác nhận chỉ số sinh tồn an toàn trước Ngày 11
  KAZ.shot({
    ...V.mkShotConfig(META72[55]),
    setup(K) {
      const { scene } = V.setupDecayRoom(K, { day: 10, deskZ: 1.05 });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 10 });

      const subj = V.mkDecaySubject(K, { day: 10 });
      subj.group.position.set(-0.32, 0, 0.20);
      subj.group.rotation.y = 0.28;
      scene.add(subj.group);

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(0.46, 0, 0.14);
      doc.rotation.y = -0.34;
      scene.add(doc);

      return {
        scene, camera,
        update(t, k) {
          subj.drawFace({ mood: k < 0.6 ? 'tired' : 'relieved', lookX: 0.25, meta: META72[55], t });
          subj.parts.armR.rotation.x = -0.94;
          subj.parts.armR.rotation.z = 0.22;
          subj.parts.armR.scale.y = 1.16;
          doc.parts.armL.rotation.x = -0.98;
          doc.parts.armL.rotation.z = -0.22;
          doc.parts.armL.scale.y = 1.22;
          doc.parts.head.rotation.x = 0.06;
          V.syncDoc(doc, META72[55], t, { mood: 'calm' });
          camera.position.set(0.35 - k * 0.22, 1.54, 2.45);
          camera.lookAt(0.08, 1.24, 0.20);
          updateLens(t, k);
        }
      };
    }
  });

  // #56 (NEW) — Đối chiếu trực diện Ngày 1 sáng sạch bên trái vs Ngày 10 gập người bên phải
  KAZ.shot({
    ...V.mkShotConfig(META72[56]),
    setup(K) {
      const { scene } = V.setupDecayRoom(K, { day: 5, noDesk: true });
      const camera = K.camera(36);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 5 });

      const s1 = V.mkDecaySubject(K, { day: 1 });
      s1.group.position.set(-0.68, 0, 0.10);
      const s10 = V.mkDecaySubject(K, { day: 10 });
      s10.group.position.set(0.68, 0, 0.10);
      s10.parts.torso.rotation.x = 0.34;
      s10.parts.head.rotation.x = 0.22;
      scene.add(s1.group, s10.group);

      return {
        scene, camera,
        update(t, k) {
          s1.drawFace({ mood: 'calm', meta: META72[56], t });
          s10.drawFace({ mood: k < 0.5 ? 'tired' : 'sad', meta: META72[56], t });
          s10.applyTremor(t, 1.6);
          camera.position.set(0, 1.48, 3.25 - k * 0.20);
          camera.lookAt(0, 1.05, 0.10);
          updateLens(t, k);
        }
      };
    }
  });

  // #57 (NEW) — Re-hook Ngày 11 Climax: Đèn đỏ Bio-LED nhấp nháy giữa bóng tối gắt
  KAZ.shot({
    ...V.mkShotConfig(META72[57]),
    setup(K) {
      const { scene } = V.setupDecayRoom(K, { day: 11, topDown: true, deskZ: 1.00 });
      const camera = K.camera(31);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 11, grainAlpha: 0.12, shakeAmp: 0.020 });

      const subj = V.mkDecaySubject(K, { day: 11 });
      subj.group.position.set(0, 0, 0.20);
      scene.add(subj.group);

      return {
        scene, camera,
        update(t, k) {
          subj.drawFace({ mood: k < 0.5 ? 'dazed' : 'fear', meta: META72[57], t });
          subj.applyTremor(t, 2.0);
          camera.position.set(-0.18 + k * 0.20, 1.54, 2.45 - k * 0.25);
          camera.lookAt(0, 1.40, 0.20);
          updateLens(t, k);
        }
      };
    }
  });

// #23 (6.5s) — Ngày 11: Bác sĩ gắn điện cực EEG kim loại & dây dẫn lên trán đẫm mồ hôi
  KAZ.shot({
    ...V.mkShotConfig(META72[58]),
    setup(K) {
      const { scene } = V.setupDecayRoom(K, { day: 11, topDown: true, deskZ: 1.10 });
      const camera = K.camera(32);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 11 });

      const subj = V.mkDecaySubject(K, { day: 11, eegPads: true });
      subj.group.position.set(-0.28, 0, 0.25);
      subj.group.rotation.y = 0.24;
      scene.add(subj.group);

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(0.44, 0, 0.16);
      doc.rotation.y = -0.34;
      scene.add(doc);

      return {
        scene, camera,
        update(t, k) {
          subj.drawFace({ mood: 'tired', lookX: 0.25, meta: META72[58], t });
          subj.applyTremor(t, 2.0);
          // Tay bác sĩ vươn chạm trực tiếp điện cực trên thái dương & trán S-264
          doc.parts.torso.rotation.x = 0.08;
          doc.parts.armL.scale.y = 1.28;
          doc.parts.armL.rotation.x = -1.96 - Math.sin(k * Math.PI) * 0.12;
          doc.parts.armL.rotation.z = -0.36;
          doc.parts.head.rotation.x = 0.04;
          V.syncDoc(doc, META72[58], t, { mood: 'focus' });
          camera.position.set(0.08, 1.56, 2.28 - k * 0.18);
          camera.lookAt(0.05, 1.44, 0.20);
          updateLens(t, k);
        }
      };
    }
  });


  // #59 (NEW) — Cận cảnh các điện cực EEG trên vầng trán đẫm mồ hôi chớp tín hiệu yếu
  KAZ.shot({
    ...V.mkShotConfig(META72[59]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 11, topDown: true, deskZ: 1.05 });
      const camera = K.camera(28);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 11, grainAlpha: 0.10 });

      const subj = V.mkDecaySubject(K, { day: 11, eegPads: true });
      subj.group.position.set(0, 0, 0.20);
      scene.add(subj.group);

      const sparkMat = K.glow(0x38bdf8, 1.8);
      const pulse = new T.Mesh(new T.SphereGeometry(0.028, 10, 8), sparkMat);
      pulse.position.set(0, 1.66, 0.50);
      scene.add(pulse);

      return {
        scene, camera,
        update(t, k) {
          subj.drawFace({ mood: k < 0.5 ? 'tired' : 'dazed', meta: META72[59], t });
          subj.applyTremor(t, 1.6);
          pulse.position.y = 1.66 + ((t * 1.6) % 1) * 0.28;
          pulse.scale.setScalar(Math.sin(((t * 1.6) % 1) * Math.PI) * 1.2 + 0.2);
          camera.position.set(0.10 - k * 0.20, 1.62, 1.88 - k * 0.18);
          camera.lookAt(0, 1.54, 0.20);
          updateLens(t, k);
        }
      };
    }
  });

  // #60 (NEW) — Máy quay lao theo dây dẫn điện cực xuyên thẳng qua vầng trán vào khoang sọ
  KAZ.shot({
    ...V.mkShotConfig(META72[60]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 11, topDown: true, noDesk: true });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 11 });

      const subj = V.mkDecaySubject(K, { day: 11, eegPads: true });
      subj.group.position.set(0, 0, 0);
      scene.add(subj.group);

      const gateway = new T.Group();
      gateway.position.set(0, 1.58, 0);
      gateway.add(new T.Mesh(new T.SphereGeometry(0.55, 18, 14), new T.MeshBasicMaterial({ color: 0x020612, side: T.BackSide })));
      gateway.add(new T.Mesh(new T.TorusGeometry(0.22, 0.02, 10, 24), K.glow(0x38bdf8, 1.5)));
      scene.add(gateway);

      return {
        scene, camera,
        update(t, k) {
          const zoomIn = V.smooth(0.10, 0.90, k);
          subj.drawFace({ mood: 'fear', meta: META72[60], t });
          subj.group.visible = zoomIn < 0.78;
          gateway.visible = zoomIn > 0.40;
          lights.keyLight.intensity = 2.6 - zoomIn * 2.1;
          camera.position.set(0, 1.58, 1.85 - zoomIn * 1.35);
          camera.lookAt(0, 1.58, 0);
          updateLens(t, k);
        }
      };
    }
  });

// #24 (8.5s) — Cú máy X-Ray #3 thay màn hình EEG: theo dây dẫn trán -> xuyên sọ thấy 1 nửa não tắt đèn tối om & nửa kia chập chờn tia lửa điện
  KAZ.shot({
    ...V.mkShotConfig(META72[61]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 11, topDown: true, noDesk: true });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 11 });

      const subj = V.mkDecaySubject(K, { day: 11, eegPads: true });
      subj.group.position.set(0, 0, 0);
      scene.add(subj.group);

      // Bên trong hộp sọ tại y=1.56: hai bán cầu não cân đối hai bên khung hình
      const skullInt = new T.Group();
      skullInt.position.set(0, 1.56, 0);
      skullInt.add(new T.Mesh(new T.SphereGeometry(0.45, 20, 16), new T.MeshBasicMaterial({ color: 0x03050a, side: T.BackSide })));

      // Bán cầu TRÁI: tắt đèn hoàn toàn tối xám đen như thành phố mất điện + rãnh não
      const deadHem = V.celGeom(K, new T.SphereGeometry(0.13, 18, 14), 0x1e293b, { x: -0.135, pad: 0.04, outlineColor: 0x020617 });
      deadHem.scale.set(0.84, 0.96, 1.18);
      const deadWire = new T.Mesh(new T.IcosahedronGeometry(0.132, 1), new T.MeshBasicMaterial({ color: 0x0f172a, wireframe: true }));
      deadWire.position.x = -0.135; deadWire.scale.set(0.84, 0.96, 1.18);
      skullInt.add(deadHem, deadWire);

      // Bán cầu PHẢI: lưới nơ-ron xanh lam + các tia lửa điện quá tải chập chờn
      const liveMat = K.glow(0x38bdf8, 0.95);
      const liveHem = new T.Mesh(new T.SphereGeometry(0.13, 14, 10), liveMat);
      liveHem.position.set(0.135, 0, 0);
      liveHem.scale.set(0.84, 0.96, 1.18);
      const liveWire = new T.Mesh(new T.IcosahedronGeometry(0.134, 1), new T.MeshBasicMaterial({ color: 0x7dd3fc, wireframe: true, transparent: true, opacity: 0.55 }));
      liveWire.position.x = 0.135; liveWire.scale.set(0.84, 0.96, 1.18);
      skullInt.add(liveHem, liveWire);

      const sparks = [];
      const rng = K.rng(244);
      for (let i = 0; i < 14; i++) {
        const sp = new T.Mesh(new T.OctahedronGeometry(0.028, 0), K.glow(0xfef08a, 1.9));
        sp.userData = { bx: 0.06 + rng() * 0.16, by: (rng() - 0.5) * 0.18, bz: 0.06 + rng() * 0.10, ph: rng() * 20 };
        skullInt.add(sp);
        sparks.push(sp);
      }
      scene.add(skullInt);

      return {
        scene, camera,
        update(t, k) {
          const zoomIn = k < 0.5 ? V.smooth(0.05, 0.28, k) : 1.0 - V.smooth(0.74, 0.96, k);
          subj.drawFace({ mood: k < 0.5 ? 'dazed' : 'fear', meta: META72[61], t });
          skullInt.visible = zoomIn > 0.35;
          subj.group.visible = zoomIn < 0.82;
          lights.keyLight.intensity = 3.1 - zoomIn * 2.6;
          lights.hemi.intensity = 0.45 - zoomIn * 0.25;

          const flicker = Math.sin(t * 36) > 0.1 ? 1.0 : 0.22;
          liveMat.emissiveIntensity = 0.85 * flicker;
          sparks.forEach((sp) => {
            const on = Math.sin(t * 28 + sp.userData.ph) > 0.25;
            sp.visible = on;
            sp.position.set(sp.userData.bx, sp.userData.by, sp.userData.bz);
          });

          camera.position.set(0, 1.56, 1.85 - zoomIn * 1.05);
          camera.lookAt(0, 1.56, 0);
          updateLens(t, k);
        }
      };
    }
  });


// #33 (7.5s, NEW — Chuyện thật #3) — Cá heo ngủ nửa bán cầu não luân phiên (1 bán cầu tối ngủ / 1 bán cầu xanh lam thức)
  KAZ.shot({
    ...V.mkShotConfig(META72[62]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 2, noDesk: true, pitchBlack: true });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 1 });

      // Nền đại dương xanh sâu dịu sạch
      scene.background = new T.Color(0x072038);
      lights.keyLight.color.setHex(0x7dd3fc);
      lights.keyLight.intensity = 1.95;
      lights.hemi.intensity = 1.10;

      const oceanWall = new T.Mesh(new T.PlaneGeometry(18, 10), new T.MeshBasicMaterial({ color: 0x0a2b4a }));
      oceanWall.position.set(0, 2.0, -4.5);
      scene.add(oceanWall);

      // Các hạt bọt nước đại dương lơ lửng bằng K.rng(333)
      const rng = K.rng(333);
      const bubbles = [];
      for (let i = 0; i < 24; i++) {
        const b = new T.Mesh(new T.SphereGeometry(0.025 + rng() * 0.03, 8, 8), K.glow(0xbae6fd, 0.9));
        b.userData = { x: (rng() - 0.5) * 5.0, y: 0.4 + rng() * 2.4, z: (rng() - 0.5) * 2.0, spd: 0.4 + rng() * 0.5 };
        scene.add(b);
        bubbles.push(b);
      }

      // Cá heo Cel-3D cách điệu đặt góc 3/4 nghiêng thấy rõ thân dài, vây, đuôi & 2 bán cầu não
      const dol = new T.Group();
      dol.position.set(0, 1.32, 0);
      const body = V.celGeom(K, new T.CapsuleGeometry(0.28, 1.28, 10, 18), 0x38bdf8, { rx: Math.PI / 2 });
      body.scale.set(1.0, 1.0, 0.88);
      const snout = V.celGeom(K, new T.ConeGeometry(0.13, 0.48, 14), 0x7dd3fc, { y: -0.04, z: 0.96, rx: Math.PI / 2 });
      const dorsal = V.celGeom(K, new T.ConeGeometry(0.14, 0.42, 8), 0x0284c7, { y: 0.36, z: -0.18, rx: -0.35 });
      const finL = V.celGeom(K, new T.BoxGeometry(0.42, 0.05, 0.22), 0x0284c7, { x: -0.40, y: -0.10, z: 0.22, rz: 0.35 });
      const finR = V.celGeom(K, new T.BoxGeometry(0.42, 0.05, 0.22), 0x0284c7, { x: 0.40, y: -0.10, z: 0.22, rz: -0.35 });
      const tailPivot = new T.Group();
      tailPivot.position.set(0, 0, -0.82);
      tailPivot.add(V.celGeom(K, new T.BoxGeometry(0.76, 0.06, 0.32), 0x0284c7, { z: -0.18 }));
      dol.add(body, snout, dorsal, finL, finR, tailPivot);

      // Lát cắt não nổi bật trên phần đầu cá heo: nửa tối ngủ (xám sẫm) vs nửa sáng thức (cyan phát sáng)
      const dBrain = new T.Group();
      dBrain.position.set(0, 0.38, 0.36);
      dBrain.add(new T.Mesh(new T.SphereGeometry(0.27, 18, 14), new T.MeshBasicMaterial({ color: 0x040b18, side: T.BackSide, transparent: true, opacity: 0.82 })));
      const sleepH = new T.Mesh(new T.SphereGeometry(0.115, 14, 12), new T.MeshBasicMaterial({ color: 0x1e293b }));
      sleepH.position.x = -0.115;
      const sleepWire = new T.Mesh(new T.IcosahedronGeometry(0.12, 1), new T.MeshBasicMaterial({ color: 0x64748b, wireframe: true }));
      sleepWire.position.x = -0.115;
      const wakeMat = new T.MeshBasicMaterial({ color: 0x38bdf8 });
      const wakeH = new T.Mesh(new T.SphereGeometry(0.115, 14, 12), wakeMat);
      wakeH.position.x = 0.115;
      const wakeWire = new T.Mesh(new T.IcosahedronGeometry(0.122, 1), new T.MeshBasicMaterial({ color: 0xe0f2fe, wireframe: true }));
      wakeWire.position.x = 0.115;
      dBrain.add(sleepH, sleepWire, wakeH, wakeWire);
      dol.add(dBrain);
      scene.add(dol);

      return {
        scene, camera,
        update(t, k) {
          dol.position.y = 1.32 + Math.sin(t * 2.2) * 0.06;
          dol.rotation.y = 0.62 - k * 0.25;
          tailPivot.rotation.x = Math.sin(t * 5.2) * 0.28;
          const pulse = 0.72 + Math.sin(t * 6.0) * 0.28;
          wakeMat.color.setRGB(0.22 * pulse + 0.15, 0.75 * pulse + 0.15, 0.98);
          bubbles.forEach((b) => {
            b.position.set(b.userData.x - ((t * b.userData.spd) % 2.0), b.userData.y + Math.sin(t * 2 + b.userData.x) * 0.08, b.userData.z);
          });
          camera.position.set(0.22 - k * 0.35, 2.05, 3.05 - k * 0.20);
          camera.lookAt(0, 1.40, 0.05);
          updateLens(t, k);
        }
      };
    }
  });


  // #63 (NEW — Chuyện thật 5B) — Chim di cư bay đêm qua đại dương với nửa não ngủ nửa não thức
  KAZ.shot({
    ...V.mkShotConfig(META72[63]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 2, noDesk: true, pitchBlack: true });
      const camera = K.camera(36);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 1 });

      scene.background = new T.Color(0x061630);
      lights.keyLight.color.setHex(0x93c5fd);
      lights.hemi.intensity = 0.85;

      const sea = new T.Mesh(new T.PlaneGeometry(26, 20), new T.MeshBasicMaterial({ color: 0x0a2548 }));
      sea.rotation.x = -Math.PI / 2;
      scene.add(sea);

      const mkBird = (bx, by, bz) => {
        const g = new T.Group();
        g.position.set(bx, by, bz);
        g.add(V.celGeom(K, new T.CapsuleGeometry(0.11, 0.45, 8, 12), 0xe2e8f0, { rx: Math.PI / 2 }));
        g.add(V.celGeom(K, new T.ConeGeometry(0.06, 0.18, 8), 0xf59e0b, { z: 0.34, rx: Math.PI / 2 }));
        const wL = V.celGeom(K, new T.BoxGeometry(0.72, 0.03, 0.24), 0xcbd5e1, { x: -0.38 });
        const wR = V.celGeom(K, new T.BoxGeometry(0.72, 0.03, 0.24), 0xcbd5e1, { x: 0.38 });
        g.add(wL, wR);
        return { g, wL, wR };
      };
      const b1 = mkBird(0, 1.75, 0.2);
      const b2 = mkBird(-1.15, 2.05, -0.95);
      // Cặp bán cầu não ngủ/thức trên đầu chim đầu đàn
      const hL = new T.Mesh(new T.SphereGeometry(0.08, 10, 8), new T.MeshBasicMaterial({ color: 0x1e293b }));
      hL.position.set(-0.085, 0.24, 0.12);
      const hR = new T.Mesh(new T.SphereGeometry(0.08, 10, 8), new T.MeshBasicMaterial({ color: 0x38bdf8 }));
      hR.position.set(0.085, 0.24, 0.12);
      b1.g.add(hL, hR);
      scene.add(b1.g, b2.g);

      return {
        scene, camera,
        update(t, k) {
          [b1, b2].forEach((b, idx) => {
            const fl = Math.sin(t * 3.8 + idx) * 0.24;
            b.wL.rotation.z = fl;
            b.wR.rotation.z = -fl;
            b.g.position.y = (idx === 0 ? 1.75 : 2.05) + Math.sin(t * 2 + idx) * 0.06;
          });
          camera.position.set(0.35 - k * 0.55, 2.15, 3.05);
          camera.lookAt(-0.15, 1.75, -0.15);
          updateLens(t, k);
        }
      };
    }
  });

  // #64 (NEW) — Con người không thể chia đôi não lâu dài: ánh sáng hai bán cầu phía sau đều tắt dịu để bảo vệ cơ thể
  KAZ.shot({
    ...V.mkShotConfig(META72[64]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 11, topDown: true, deskZ: 1.00 });
      const camera = K.camera(32);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 11 });

      const subj = V.mkDecaySubject(K, { day: 11, eegPads: true });
      subj.group.position.set(0, 0, 0.20);
      scene.add(subj.group);

      const mInd = new T.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7 });
      const orbL = new T.Mesh(new T.SphereGeometry(0.22, 16, 14), mInd);
      orbL.position.set(-0.42, 2.05, -0.6);
      const orbR = new T.Mesh(new T.SphereGeometry(0.22, 16, 14), mInd);
      orbR.position.set(0.42, 2.05, -0.6);
      scene.add(orbL, orbR);

      return {
        scene, camera,
        update(t, k) {
          const fade = V.smooth(0.25, 0.90, k);
          mInd.opacity = 0.75 * (1 - fade * 0.85);
          lights.keyLight.intensity = 2.8 - fade * 1.4;
          subj.drawFace({
            mood: fade > 0.78 ? 'sleep' : 'tired',
            eyeOpen: Math.max(0.02, 0.52 - fade * 0.48),
            meta: META72[64],
            t
          });
          camera.position.set(0, 1.56, 2.65);
          camera.lookAt(0, 1.46, 0.10);
          updateLens(t, k);
        }
      };
    }
  });

  // #65 (NEW) — Đồng hồ kỹ thuật số chạm đúng 264:00 H: bác sĩ tươi cười chúc mừng S-264 kết thúc quan sát lâm sàng
  KAZ.shot({
    ...V.mkShotConfig(META72[65]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 11, noDesk: true });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 1 });

      lights.hemi.intensity = 1.05;
      lights.keyLight.intensity = 1.85;

      const { tex, cv, ctx } = V.mkPanelTex(512, 256, () => {});
      const monGrp = new T.Group();
      monGrp.position.set(-0.78, 1.66, -0.35);
      monGrp.rotation.y = 0.16;
      monGrp.add(V.celBox(K, 1.78, 0.96, 0.14, 0x0f172a, { z: -0.09 }));
      const panel = new T.Mesh(new T.PlaneGeometry(1.66, 0.84), new T.MeshBasicMaterial({ map: tex }));
      monGrp.add(panel);
      scene.add(monGrp);

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(0.42, 0, 0.22);
      doc.rotation.y = 0.12;
      scene.add(doc);

      const subj = V.mkDecaySubject(K, { day: 11 });
      subj.group.position.set(1.16, 0, 0.34);
      subj.group.rotation.y = -0.34;
      scene.add(subj.group);

      return {
        scene, camera,
        update(t, k) {
          const done = k >= 0.45;
          const label = k < 0.22 ? '263:58 H' : (k < 0.45 ? '263:59 H' : '264:00 H');
          ctx.fillStyle = '#090f1d'; ctx.fillRect(0, 0, 512, 256);
          ctx.strokeStyle = done ? '#38bdf8' : '#ef4444'; ctx.lineWidth = 14; ctx.strokeRect(8, 8, 496, 240);
          ctx.fillStyle = done ? '#38bdf8' : '#fb7185';
          ctx.font = '900 84px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(label, 256, 128);
          tex.needsUpdate = true;

          lights.keyLight.color.setHex(done ? 0xfde68a : 0xe2e8f0);
          doc.parts.armL.rotation.x = -0.58;
          doc.parts.armL.rotation.z = -0.42;
          doc.parts.head.rotation.x = 0;
          V.syncDoc(doc, META72[65], t, { mood: 'happy' });
          subj.drawFace({ mood: 'relieved', lookX: -0.35, meta: META72[65], t });

          camera.position.set(0.16, 1.54, 3.65 - k * 0.22);
          camera.lookAt(0.12, 1.38, 0.05);
          updateLens(t, k);
        }
      };
    }
  });

// #34 (7.0s) — Giờ thứ 264: Người thí nghiệm đổ gục xuống giường bệnh viện và khép mắt
  KAZ.shot({
    ...V.mkShotConfig(META72[66]),
    setup(K) {
      const { scene } = V.setupDecayRoom(K, { day: 11, topDown: false, noDesk: true });
      const camera = K.camera(36);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 11, grainAlpha: 0.06, shakeAmp: 0.004 });

      // Giường bệnh viện lâm sàng gọn gàng ở giữa phòng (gối phía đầu -X)
      scene.add(V.celBox(K, 2.5, 0.42, 1.45, 0x334155, { y: 0.22 }));
      scene.add(V.celBox(K, 2.38, 0.20, 1.32, 0xe2e8f0, { y: 0.52 }));
      scene.add(V.celBox(K, 0.48, 0.12, 0.72, 0xf8fafc, { x: -0.85, y: 0.68 }));

      const subj = V.mkDecaySubject(K, { day: 11 });
      scene.add(subj.group);

      return {
        scene, camera,
        update(t, k) {
          const drop = V.smooth(0.15, 0.78, k);
          subj.group.position.set(-0.65 + drop * 1.25, drop * 0.72, 0.08);
          subj.group.rotation.z = drop * (Math.PI / 2);
          const mood = k < 0.65 ? 'relieved' : 'sleep';
          const eyeOpen = k < 0.65 ? Math.max(0.22, 0.92 - V.smooth(0.25, 0.65, k) * 0.70) : 0.0;
          subj.drawFace({ mood, eyeOpen, meta: META72[66], t });
          camera.position.set(1.45 - k * 0.45, 1.85, 4.15 - k * 0.35);
          camera.lookAt(0.1, 0.75, 0.08);
          updateLens(t, k);
        }
      };
    }
  });


// #26 (6.5s) — Ánh sáng dịu ấm xuống, bác sĩ kéo tấm chăn trắng đắp lên vai người thí nghiệm
  KAZ.shot({
    ...V.mkShotConfig(META72[67]),
    setup(K) {
      const { scene, lights } = V.setupDecayRoom(K, { day: 2, noDesk: true });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 1 });

      // Ánh sáng ấm áp dịu nhẹ bảo vệ giấc ngủ
      lights.keyLight.color.setHex(0xfde68a);
      lights.keyLight.intensity = 1.65;
      lights.hemi.intensity = 1.05;

      scene.add(V.celBox(K, 2.5, 0.42, 1.45, 0x334155, { y: 0.22 }));
      scene.add(V.celBox(K, 2.38, 0.20, 1.32, 0xe2e8f0, { y: 0.52 }));
      scene.add(V.celBox(K, 0.48, 0.12, 0.72, 0xf8fafc, { x: -0.85, y: 0.68 }));

      const subj = V.mkDecaySubject(K, { day: 9 });
      subj.group.position.set(0.60, 0.72, 0.08);
      subj.group.rotation.z = Math.PI / 2;
      scene.add(subj.group);

      const blanket = V.celBox(K, 1.34, 0.36, 1.14, 0xf8fafc, { x: 0.55, y: 0.80, z: 0.08 });
      scene.add(blanket);

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(0.02, 0, -0.90);
      doc.rotation.y = -0.18;
      scene.add(doc);

      return {
        scene, camera,
        update(t, k) {
          const pull = V.smooth(0.15, 0.78, k);
          blanket.scale.x = 0.55 + pull * 0.52;
          blanket.position.x = 0.65 - pull * 0.45;
          doc.parts.torso.rotation.x = 0.14 + Math.sin(pull * Math.PI) * 0.14;
          doc.parts.armL.rotation.x = -0.75 - Math.sin(pull * Math.PI) * 0.25;
          doc.parts.armR.rotation.x = -0.75 - Math.sin(pull * Math.PI) * 0.25;
          doc.parts.head.rotation.x = 0.10;
          V.syncDoc(doc, META72[67], t, { mood: 'happy' });
          subj.drawFace({ mood: 'sleep', meta: META72[67], t });

          camera.position.set(0.75 - k * 0.35, 1.78, 3.55);
          camera.lookAt(-0.12, 0.92, 0.04);
          updateLens(t, k);
        }
      };
    }
  });


  // #68 (NEW) — X-Ray phục hồi Glymphatic: làn sóng dịch sạch xanh lam cuốn trôi bụi xám trong giấc ngủ sâu
  KAZ.shot({
    ...V.mkShotConfig(META72[68]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 1, noDesk: true, pitchBlack: true });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 1 });

      scene.background = new T.Color(0x0b2545);
      lights.hemi.intensity = 1.25;

      const rng = K.rng(680);
      const dust = [];
      for (let i = 0; i < 22; i++) {
        const d = V.celGeom(K, new T.DodecahedronGeometry(0.065, 0), 0x94a3b8, {
          x: -0.6 + rng() * 1.4, y: 1.15 + (rng() - 0.5) * 0.75, z: (rng() - 0.5) * 0.6
        });
        d.userData = { bx: d.position.x, by: d.position.y, bz: d.position.z };
        scene.add(d);
        dust.push(d);
      }

      const wave = new T.Mesh(
        new T.CylinderGeometry(0.85, 0.85, 0.28, 24, 1, true),
        new T.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, side: T.DoubleSide })
      );
      wave.rotation.z = Math.PI / 2;
      wave.position.set(-1.5, 1.48, 0);
      scene.add(wave);

      return {
        scene, camera,
        update(t, k) {
          const wx = -1.6 + V.smooth(0.10, 0.90, k) * 3.4;
          wave.position.x = wx;
          dust.forEach((d) => {
            const swept = Math.max(0, wx - d.userData.bx);
            d.position.x = d.userData.bx + swept * 1.15;
            d.scale.setScalar(Math.max(0.05, 1.0 - swept * 0.65));
          });
          camera.position.set(0, 1.52, 2.85);
          camera.lookAt(0, 1.48, 0);
          updateLens(t, k);
        }
      };
    }
  });

// #36 (8.0s, NEW — Tầng E Phản tư) — Sáng hôm sau: ngủ sâu 14 giờ hồi phục, đồng hồ 14:00 H & điện thoại úp xuống cạnh giường
  KAZ.shot({
    ...V.mkShotConfig(META72[69]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 1, noDesk: true });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 1 });

      // Nắng sớm vàng ấm rực rỡ thanh sạch
      lights.keyLight.color.setHex(0xfef08a);
      lights.keyLight.intensity = 2.35;
      lights.hemi.intensity = 1.45;

      // Giường bệnh + S-264 hồi phục tươi tỉnh ngồi trên mép giường cạnh đồng hồ 14:00 H & điện thoại úp mặt
      scene.add(V.celBox(K, 2.4, 0.42, 1.40, 0x334155, { x: -0.45, y: 0.22 }));
      scene.add(V.celBox(K, 2.28, 0.20, 1.28, 0xe2e8f0, { x: -0.45, y: 0.52 }));
      scene.add(V.celBox(K, 0.48, 0.12, 0.72, 0xf8fafc, { x: -1.18, y: 0.68 }));
      const blanket = V.celBox(K, 1.00, 0.14, 0.84, 0xf8fafc, { x: -0.72, y: 0.69, z: -0.18 });
      scene.add(blanket);

      const subj = V.mkDecaySubject(K, { day: 1 });
      subj.group.position.set(-0.08, 0.06, 0.46);
      subj.group.rotation.y = 0.16;
      subj.parts.legL.rotation.x = -1.40;
      subj.parts.legR.rotation.x = -1.40;
      subj.parts.torso.rotation.x = -0.04;
      scene.add(subj.group);

      // Tủ đầu giường bên phải đặt đồng hồ hồi phục 14:00 H (mặt trước PlaneGeometry sạch nét) + điện thoại úp mặt
      const stand = V.celBox(K, 0.78, 0.74, 0.72, 0x5c4033, { x: 1.22, y: 0.37, z: 0.22 });
      scene.add(stand);

      const { tex } = V.mkPanelTex(256, 128, (ctx) => {
        ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, 256, 128);
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, 248, 120);
        ctx.fillStyle = '#38bdf8'; ctx.font = '900 50px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('14:00 H', 128, 66);
      });
      const recClock = new T.Group();
      recClock.position.set(1.20, 0.85, 0.14);
      recClock.rotation.y = -0.25;
      recClock.add(V.celBox(K, 0.44, 0.22, 0.12, 0x0f172a, {}));
      const clockFace = new T.Mesh(new T.PlaneGeometry(0.42, 0.20), new T.MeshBasicMaterial({ map: tex }));
      clockFace.position.z = 0.062;
      recClock.add(clockFace);
      scene.add(recClock);

      // Điện thoại đặt úp sấp (không logo) phát viền sáng mờ rồi tắt hẳn
      const phone = V.celBox(K, 0.16, 0.024, 0.30, 0x1e293b, { x: 1.12, y: 0.755, z: 0.42, ry: 0.2 });
      const glowRing = new T.Mesh(
        new T.PlaneGeometry(0.22, 0.36),
        new T.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45, depthWrite: false })
      );
      glowRing.rotation.x = -Math.PI / 2; glowRing.rotation.z = 0.2;
      glowRing.position.set(1.12, 0.744, 0.42);
      scene.add(phone, glowRing);

      return {
        scene, camera,
        update(t, k) {
          glowRing.material.opacity = Math.max(0, (1.0 - V.smooth(0.35, 0.85, k)) * (0.35 + Math.sin(t * 6) * 0.15));
          subj.parts.armL.rotation.x = -0.45 + Math.sin(t * 3.0) * 0.08;
          subj.parts.armL.rotation.z = -0.18;
          subj.parts.armR.rotation.x = -0.45 - Math.sin(t * 3.0) * 0.08;
          subj.parts.armR.rotation.z = 0.18;
          subj.parts.head.rotation.x = -0.04 + Math.sin(t * 2.5) * 0.03;
          subj.drawFace({ mood: 'happy', meta: META72[69], t });
          camera.position.set(0.32 - k * 0.18, 1.56, 3.65 + k * 0.15);
          camera.lookAt(0.24, 1.18, 0.22);
          updateLens(t, k);
        }
      };
    }
  });


  // #70 (NEW) — Phản tư trực tiếp thói quen thức khuya: phòng đêm tĩnh lặng, điện thoại tắt sáng & úp xuống
  KAZ.shot({
    ...V.mkShotConfig(META72[70]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 6, noDesk: true });
      const camera = K.camera(32);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 1 });

      lights.keyLight.intensity = 0.85;
      lights.hemi.intensity = 0.65;

      scene.add(V.celBox(K, 1.85, 0.78, 1.05, 0x452b1a, { y: 0.39, z: 0.10 }));
      const { tex } = V.mkPanelTex(256, 128, (ctx) => {
        ctx.fillStyle = '#090f1d'; ctx.fillRect(0, 0, 256, 128);
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, 248, 120);
        ctx.fillStyle = '#fbbf24'; ctx.font = '900 54px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('02:30', 128, 66);
      });
      const clk = new T.Group();
      clk.position.set(-0.42, 0.90, -0.05);
      clk.add(V.celBox(K, 0.44, 0.22, 0.12, 0x0f172a, {}));
      const cFace = new T.Mesh(new T.PlaneGeometry(0.42, 0.20), new T.MeshBasicMaterial({ map: tex }));
      cFace.position.z = 0.062;
      clk.add(cFace);
      scene.add(clk);

      const phone = new T.Group();
      phone.position.set(0.28, 0.80, 0.22);
      phone.add(V.celBox(K, 0.22, 0.025, 0.42, 0x1e293b, {}));
      const scrMat = K.glow(0x60a5fa, 1.35);
      const scr = new T.Mesh(new T.PlaneGeometry(0.18, 0.36), scrMat);
      scr.rotation.x = -Math.PI / 2; scr.position.y = 0.015;
      phone.add(scr);
      scene.add(phone);

      return {
        scene, camera,
        update(t, k) {
          const dim = V.smooth(0.35, 0.82, k);
          scrMat.emissiveIntensity = 1.35 * (1 - dim);
          phone.rotation.z = dim * Math.PI;
          phone.position.y = 0.80 + Math.sin(dim * Math.PI) * 0.12;
          camera.position.set(0.35 - k * 0.25, 1.52, 2.25);
          camera.lookAt(0.05, 0.85, 0.12);
          updateLens(t, k);
        }
      };
    }
  });

// #37 (8.5s) — Kết: Lùi vào bóng tối hành lang khép cửa lại, để lại duy nhất 1 khe sáng vàng ấm trên sàn (Teaser tập sau)
  KAZ.shot({
    ...V.mkShotConfig(META72[71]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 9, hallway: true });
      const camera = K.camera(36);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 1 });

      lights.keyLight.intensity = 0.45;
      lights.hemi.intensity = 0.35;

      // Vách tường mặt trước có khung cửa mở vào phòng sáng vàng ấm
      scene.add(V.celBox(K, 1.8, 3.6, 0.24, 0x111824, { x: -1.6, y: 1.8, z: -2.2 }));
      scene.add(V.celBox(K, 1.8, 3.6, 0.24, 0x111824, { x: 1.6, y: 1.8, z: -2.2 }));
      scene.add(V.celBox(K, 5.0, 1.0, 0.24, 0x111824, { y: 3.1, z: -2.2 }));

      // Ánh sáng vàng ấm từ bên trong phòng hắt qua khe cửa xuống sàn hành lang tối
      const innerGlow = new T.Mesh(new T.PlaneGeometry(1.45, 2.65), K.glow(0xfde68a, 1.35));
      innerGlow.position.set(0, 1.32, -2.55);
      scene.add(innerGlow);

      const floorSlit = new T.Mesh(
        new T.PlaneGeometry(1.3, 4.2),
        new T.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.42, depthWrite: false })
      );
      floorSlit.rotation.x = -Math.PI / 2;
      floorSlit.position.set(0, 0.015, -0.2);
      scene.add(floorSlit);

      // Cánh cửa bản lề bên trái đóng khép dần vào, chừa khe sáng mảnh ở cuối shot
      const doorPivot = new T.Group();
      doorPivot.position.set(-0.70, 0, -2.18);
      doorPivot.add(V.celBox(K, 1.36, 2.58, 0.09, 0x1e293b, { x: 0.68, y: 1.29 }));
      doorPivot.add(V.celGeom(K, new T.SphereGeometry(0.055, 10, 8), 0x94a3b8, { x: 1.22, y: 1.15, z: 0.08 }));
      scene.add(doorPivot);

      return {
        scene, camera,
        update(t, k) {
          // Cánh cửa khép từ mở (rotY = -1.25 rad) tới gần kín (rotY = -0.10 rad -> chừa 1 khe sáng vàng ấm!)
          const closeP = V.smooth(0.14, 0.86, k);
          doorPivot.rotation.y = -1.25 + closeP * 1.15;
          const slitWidth = Math.max(0.11, 1.0 - closeP * 0.90);
          floorSlit.scale.x = slitWidth;
          floorSlit.position.x = 0.62 * closeP;

          camera.position.set(0.28 * (1 - closeP), 1.38 - closeP * 0.18, 0.55 + closeP * 1.35);
          camera.lookAt(0.25 * closeP, 0.85 - closeP * 0.45, -1.65);
          updateLens(t, k);
        }
      };
    }
  });


})();
