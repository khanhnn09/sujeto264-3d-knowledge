/* Kênh 3 (@Sujeto264 Cel-3D) Tập 01 v5 — Act 1 (Shots #6..#27) */

(() => {
  'use strict';
  const V = window.EP01V2;

// #6 (META72[6], id 7) — Ngày 1: Phòng sáng đều mềm, người thí nghiệm khỏe mạnh tự tin nói & bác sĩ mỉm cười
  KAZ.shot({
    ...V.mkShotConfig(META72[6]),
    setup(K) {
      const { scene } = V.setupDecayRoom(K, { day: 1, deskZ: 1.05 });
      const camera = K.camera(36);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 1 });

      const subj = V.mkDecaySubject(K, { day: 1 });
      subj.group.position.set(-0.32, 0, 0.22);
      subj.group.rotation.y = 0.22;
      scene.add(subj.group);

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(0.92, 0, 0.08);
      doc.rotation.y = -0.45;
      scene.add(doc);

      // Đồng hồ treo tường sạch sẽ phía sau
      scene.add(V.celCyl(K, 0.42, 0.42, 0.08, 24, 0xf8fafc, { x: -1.45, y: 2.35, z: -2.98, rx: Math.PI / 2 }));

      return {
        scene, camera,
        update(t, k) {
          subj.drawFace({ mood: 'happy', meta: META72[6], t });
          subj.parts.head.rotation.y = Math.sin(k * Math.PI) * 0.14;
          doc.parts.head.rotation.x = 0;
          V.syncDoc(doc, META72[6], t, { mood: 'happy' });
          doc.parts.armR.rotation.x = -0.35 + Math.sin(t * 2) * 0.05;
          camera.position.set(-0.65 + k * 0.60, 1.56, 2.75 - k * 0.25);
          camera.lookAt(0.12, 1.38, 0.15);
          updateLens(t, k);
        }
      };
    }
  });


// #7 (META72[7], id 8) — Ngày 1: Bác sĩ cười tươi nói & bấm đồng hồ cơ 00:00 -> lia mượt sang đồng hồ tường
  KAZ.shot({
    ...V.mkShotConfig(META72[7]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 1, deskZ: 1.05 });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 1 });

      const subj = V.mkDecaySubject(K, { day: 1 });
      subj.group.position.set(-0.78, 0, 0.22);
      subj.group.rotation.y = 0.38;
      scene.add(subj.group);

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(0.42, 0, 0.22);
      doc.rotation.y = -0.35;
      scene.add(doc);

      // Đồng hồ bấm giờ kim loại gắn 1:1 vào tay phải bác sĩ
      const swGroup = new T.Group();
      swGroup.position.set(0, -0.02, 0.08);
      swGroup.rotation.set(1.18, 0, -0.15);
      swGroup.add(V.celCyl(K, 0.14, 0.14, 0.045, 22, 0xe2e8f0, { rx: Math.PI / 2 }));
      const plunger = V.celCyl(K, 0.025, 0.025, 0.055, 12, 0xef4444, { y: 0.165 });
      swGroup.add(plunger);

      const { tex, cv, ctx } = V.mkPanelTex(256, 256, () => {});
      const face = new T.Mesh(new T.CircleGeometry(0.12, 24), new T.MeshBasicMaterial({ map: tex }));
      face.position.z = 0.026;
      swGroup.add(face);

      // Ngón tay cái ấn nút đồng hồ
      const thumb = V.celGeom(K, new T.CapsuleGeometry(0.028, 0.09, 6, 10), 0xe8be98, { x: 0.06, y: 0.25, z: 0.02, rz: 0.65 });
      swGroup.add(thumb);
      doc.parts.handR.add(swGroup);

      // Đồng hồ tường phía sau (lia máy quay sang mượt mà cuối shot)
      const wallClk = new T.Group();
      wallClk.position.set(-1.35, 2.25, -2.95);
      wallClk.add(V.celCyl(K, 0.56, 0.56, 0.10, 28, 0xf8fafc, { rx: Math.PI / 2 }));
      const wHand = V.celBox(K, 0.04, 0.42, 0.03, 0xef4444, { y: 0.16, z: 0.06 });
      wallClk.add(wHand);
      scene.add(wallClk);

      return {
        scene, camera,
        update(t, k) {
          const pressed = k >= 0.34;
          const pressAnim = pressed ? Math.max(0, 1 - (k - 0.34) * 5) : 0;
          plunger.position.y = 0.165 - pressAnim * 0.024;
          thumb.position.y = 0.25 - (pressed ? 0.055 * Math.max(0, 1 - (k - 0.34) * 2.5) : 0);

          doc.parts.armR.rotation.set(-1.18, 0, 0.18);
          doc.parts.head.rotation.x = 0;
          V.syncDoc(doc, META72[7], t, { mood: 'happy' });
          subj.drawFace({ mood: k < 0.5 ? 'happy' : 'calm', meta: META72[7], lookX: 0.40, t });

          // Vẽ mặt đồng hồ bấm giờ chạy số
          ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(128, 128, 122, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 8; ctx.stroke();
          ctx.fillStyle = '#f8fafc'; ctx.font = '900 44px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          const secStr = pressed ? `00:0${Math.min(9, Math.floor((k - 0.34) * 8) + 1)}` : '00:00';
          ctx.fillText(secStr, 128, 128);
          tex.needsUpdate = true;

          wHand.rotation.z = -(pressed ? (k - 0.34) * 0.8 : 0);

          // Lia mượt từ bác sĩ + đồng hồ bấm giờ sang đồng hồ tường (không jump cut)
          const pan = V.smooth(0.62, 0.96, k);
          camera.position.set(-0.08 - pan * 1.02, 1.56 + pan * 0.62, 2.76 - pan * 3.56);
          camera.lookAt(-0.12 - pan * 1.23, 1.44 + pan * 0.81, 0.25 - pan * 3.20);
          updateLens(t, k);
        }
      };
    }
  });


  // #8 (META72[8], id 9) — Giờ 0: Tay vững vàng, nhịp tim ổn định, đồng tử phản xạ nhanh nhạy
  KAZ.shot({
    ...V.mkShotConfig(META72[8]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 1, deskZ: 1.05 });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 1 });

      const subj = V.mkDecaySubject(K, { day: 1 });
      subj.group.position.set(0, 0, 0.22);
      scene.add(subj.group);

      // Thiết bị đo nhịp ổn định trên bàn phía trước + vòng sóng xanh êm
      const sensor = V.celBox(K, 0.34, 0.05, 0.26, 0x1e293b, { x: 0.32, y: 0.905, z: 0.82 });
      const pulseMat = K.glow(0x22d3ee, 1.35);
      const pulseDot = new T.Mesh(new T.CylinderGeometry(0.06, 0.06, 0.02, 18), pulseMat);
      pulseDot.position.set(0.32, 0.935, 0.82);
      scene.add(sensor, pulseDot);

      return {
        scene, camera,
        update(t, k) {
          subj.drawFace({ mood: 'calm', meta: META72[8], pupilR: 13.0, lookX: 0.20, lookY: 0.22, t });
          subj.parts.armL.rotation.x = -0.75;
          subj.parts.armL.scale.y = 1.15;
          pulseDot.scale.setScalar(1.0 + Math.pow(Math.max(0, Math.sin(t * 3.2)), 4) * 0.22);
          camera.position.set(0.35 - k * 0.25, 1.48, 2.65);
          camera.lookAt(0.08, 1.24, 0.35);
          updateLens(t, k);
        }
      };
    }
  });

  // #9 (META72[9], id 10) — Quy tắc mô phỏng: không cà phê hay chất kích thích, bác sĩ cầm bảng theo dõi 000H -> 264H
  KAZ.shot({
    ...V.mkShotConfig(META72[9]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 1, deskZ: 1.05 });
      const camera = K.camera(35);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 1 });

      const subj = V.mkDecaySubject(K, { day: 1 });
      subj.group.position.set(-0.55, 0, 0.25);
      subj.group.rotation.y = 0.40;
      scene.add(subj.group);

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(0.62, 0, 0.15);
      doc.rotation.y = -0.45;
      scene.add(doc);

      const { tex } = V.mkPanelTex(256, 320, (ctx) => {
        ctx.fillStyle = '#f8fafc'; ctx.fillRect(0, 0, 256, 320);
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 246, 310);
        ctx.fillStyle = '#0284c7'; ctx.font = '900 34px monospace'; ctx.textAlign = 'center';
        ctx.fillText('000 -> 264H', 128, 86);
        ctx.fillStyle = '#dc2626'; ctx.font = '800 28px sans-serif';
        ctx.fillText('SIN CAFEINA', 128, 165);
        ctx.fillStyle = '#334155'; ctx.fillRect(42, 220, 172, 14);
        ctx.fillRect(42, 252, 132, 14);
      });
      const board = new T.Mesh(new T.BoxGeometry(0.32, 0.40, 0.03), new T.MeshBasicMaterial({ map: tex }));
      board.position.set(0, -0.02, 0.12);
      board.rotation.x = -0.45;
      doc.parts.handL.add(board);

      return {
        scene, camera,
        update(t, k) {
          subj.drawFace({ mood: 'curious', meta: META72[9], lookX: 0.45, t });
          subj.parts.head.rotation.x = Math.sin(k * Math.PI * 2) * 0.08;
          doc.parts.head.rotation.x = 0;
          V.syncDoc(doc, META72[9], t, { mood: 'focus' });
          doc.parts.armL.rotation.x = -1.05;
          doc.parts.armR.rotation.x = -0.65 + Math.sin(t * 2.5) * 0.12;
          camera.position.set(0.45 - k * 0.30, 1.54, 2.60);
          camera.lookAt(0.10, 1.38, 0.20);
          updateLens(t, k);
        }
      };
    }
  });

// #10 (META72[10], id 11) — Ngày 2: Bác sĩ đẩy quyển sách mở 1:1 tới trước mặt người thí nghiệm mệt mỏi
  KAZ.shot({
    ...V.mkShotConfig(META72[10]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 2, deskZ: 0.85, deskDepth: 0.90 });
      const camera = K.camera(36);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 2 });

      const subj = V.mkDecaySubject(K, { day: 2 });
      subj.group.position.set(-0.62, 0, 0.12);
      subj.group.rotation.y = 0.45;
      scene.add(subj.group);

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(0.62, 0, 0.12);
      doc.rotation.y = -0.45;
      scene.add(doc);

      // Quyển sách mở trượt trực tiếp dưới tay trái bác sĩ đẩy qua mặt bàn tới trước mặt S-264
      const book = new T.Group();
      book.add(V.celBox(K, 0.50, 0.04, 0.34, 0xf5efe6, { y: 0.02 }));
      book.add(V.celBox(K, 0.54, 0.02, 0.38, 0x1e3a5f, { y: 0.0 }));
      scene.add(book);

      return {
        scene, camera,
        update(t, k) {
          const slide = V.smooth(0.16, 0.76, k);
          const pullBack = V.smooth(0.78, 0.96, k);
          const reach = slide * (1 - pullBack * 0.75);
          book.position.set(0.32 - slide * 0.64, 0.90, 0.68);
          subj.drawFace({ mood: 'tired', meta: META72[10], lookX: 0.35 * (1 - slide * 0.7), lookY: 0.45, t });
          subj.parts.head.rotation.x = 0.06 + slide * 0.16;
          doc.parts.head.rotation.x = 0;
          V.syncDoc(doc, META72[10], t, { mood: 'calm' });
          doc.parts.torso.rotation.x = 0.08 + reach * 0.16;
          doc.parts.armL.position.z = reach * 0.18;
          doc.parts.armL.scale.y = 1.0 + reach * 0.48;
          doc.parts.armL.rotation.x = -0.95 - reach * 0.25;
          doc.parts.armL.rotation.z = -0.14 - slide * 0.46;
          camera.position.set(0.25 - k * 0.20, 1.54, 2.65);
          camera.lookAt(0.0, 1.24, 0.35);
          updateLens(t, k);
        }
      };
    }
  });


// #3 (7.5s) — Ngày 2 POV Quyển sách: chữ in thật nhòe đi theo nhịp chớp mắt nặng trịch
  KAZ.shot({
    ...V.mkShotConfig(META72[11]),
    setup(K) {
      const { scene } = V.setupDecayRoom(K, { day: 2 });
      const camera = K.camera(35);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 2 });

      const pov = V.mkBookPovRig(K);
      pov.bookMesh.position.set(0, 1.54, 0.85);
      pov.bookMesh.rotation.x = -0.22;
      scene.add(pov.bookMesh);

      return {
        scene, camera,
        update(t, k) {
          // Chớp mắt nặng trịch ở k=0.28..0.48 và 0.68..0.90 kèm nhòe tiêu cự liên tục
          const b1 = Math.exp(-Math.pow((k - 0.36) / 0.075, 2));
          const b2 = Math.exp(-Math.pow((k - 0.76) / 0.095, 2));
          const blinkClose = Math.min(0.95, b1 * 0.82 + b2 * 0.96);
          const blurPx = 1.2 + Math.sin(k * Math.PI * 3.0) * 3.2 + (b1 + b2) * 5.2;
          pov.updateBook(Math.max(0, blurPx), blinkClose);

          camera.position.set(0, 2.00 - k * 0.06, 4.35 - k * 0.16);
          camera.lookAt(0, 1.50, 0.85);
          updateLens(t, k);
        }
      };
    }
  });


// #4 (8.5s) — Cú máy X-Ray liền mạch #1: Từ phòng khám -> xuyên tai -> tuyết bụi xám Adenosine trong sọ -> rút ra lại phòng
  KAZ.shot({
    ...V.mkShotConfig(META72[12]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 2, noDesk: true });
      const camera = K.camera(36);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 2 });

      // Người thí nghiệm nhìn nghiêng để camera lao xuyên qua tai phải vào bên trong sọ
      const subj = V.mkDecaySubject(K, { day: 2 });
      subj.group.position.set(0, 0, 0);
      subj.group.rotation.y = -Math.PI / 2;
      scene.add(subj.group);

      // Nội thất não bộ đặt đúng bên trong sọ tại y=1.54 (hiển thị khi camera vào gần)
      const brainGroup = new T.Group();
      brainGroup.position.set(0, 1.54, 0);
      const cavity = new T.Mesh(new T.SphereGeometry(0.24, 18, 14), new T.MeshBasicMaterial({ color: 0x050914, side: T.BackSide }));
      brainGroup.add(cavity);

      // 3 cụm thụ thể neuron phát sáng yếu bên trong sọ
      const recs = [-0.08, 0, 0.08].map((rx, ri) => {
        const mat = K.glow(0x38bdf8, 0.85);
        const rec = new T.Mesh(new T.SphereGeometry(0.032, 12, 10), mat);
        rec.position.set(rx, -0.04 + (ri % 2) * 0.05, (ri - 1) * 0.05);
        brainGroup.add(rec);
        return { rec, mat };
      });
      // Tia xung điện chạy giữa 2 neuron
      const sparkMat = K.glow(0xfef08a, 1.6);
      const spark = new T.Mesh(new T.SphereGeometry(0.015, 8, 8), sparkMat);
      brainGroup.add(spark);

      // Lớp tuyết bụi xám Adenosine nặng nề rơi dày đặc bám vào thụ thể
      const rng = K.rng(404);
      const snow = [];
      const snowMat = K.toonMat(0x94a3b8);
      const snowG = new T.DodecahedronGeometry(0.013, 0);
      for (let i = 0; i < 42; i++) {
        const m = new T.Mesh(snowG, snowMat);
        m.userData = { bx: (rng() - 0.5) * 0.24, bz: (rng() - 0.5) * 0.22, ph: rng() };
        brainGroup.add(m);
        snow.push(m);
      }
      scene.add(brainGroup);

      return {
        scene, camera,
        update(t, k) {
          // 0..0.28: lao từ ngoài phòng xuyên vào tai -> 0.28..0.74: ở bên trong sọ -> 0.74..1.0: rút mượt ra ngoài phòng
          const zoomIn = k < 0.5 ? V.smooth(0.04, 0.30, k) : 1.0 - V.smooth(0.72, 0.96, k);
          brainGroup.visible = zoomIn > 0.35;
          subj.group.visible = zoomIn < 0.82;
          lights.hemi.intensity = 1.25 - zoomIn * 0.95;

          // Bụi tuyết xám rơi dày đặc & xung điện chậm hẳn lại theo k
          subj.drawFace({ mood: 'tired', meta: META72[12], t });
          const snowBuild = V.clamp01(k * 1.2);
          snow.forEach((m) => {
            const p = (m.userData.ph + t * 0.35) % 1;
            const targetY = -0.05 + (1 - snowBuild * 0.65) * 0.14;
            m.position.set(m.userData.bx, 0.16 - p * (0.16 - targetY), m.userData.bz);
          });
          // Xung điện truyền chậm hẳn từ nhanh -> cực chậm
          const spSpeed = 2.6 - snowBuild * 2.1;
          const spP = (t * spSpeed) % 1;
          spark.position.set(-0.08 + spP * 0.16, -0.03 + Math.sin(spP * Math.PI) * 0.03, -0.04 + spP * 0.08);
          recs.forEach(({ mat }) => { mat.emissiveIntensity = 1.15 - snowBuild * 0.75; });

          camera.position.set(0, 1.54, 1.75 - zoomIn * 1.48);
          camera.lookAt(0, 1.54, 0);
          updateLens(t, k);
        }
      };
    }
  });


// #5 (8.0s) — Match-Cut 3 vật thể: Ánh sáng tròn đèn pin -> Đồng hồ quay 24h -> Kim máy đo huyết áp
  KAZ.shot({
    ...V.mkShotConfig(META72[13]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 2, deskZ: 0.90 });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 2 });

      // Vật thể 1: Mắt + chùm sáng đèn pin tròn
      const eyeStage = new T.Group();
      eyeStage.position.set(0, 1.54, 0);
      const subj = V.mkDecaySubject(K, { day: 2 });
      subj.group.position.set(0, 0, 0);
      eyeStage.add(subj.group);
      const torchCircle = new T.Mesh(new T.RingGeometry(0.10, 0.42, 36), new T.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.75 }));
      torchCircle.position.set(0, 1.54, 0.55);
      scene.add(eyeStage, torchCircle);

      // Vật thể 2: Mặt đồng hồ tường quay tít 24 giờ (với vạch giờ & kim sắc nét)
      const clockStage = new T.Group();
      clockStage.position.set(0, 1.54, 0.35);
      const { tex: clkTex } = V.mkPanelTex(512, 512, (ctx) => {
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(256, 256, 240, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 14; ctx.stroke();
        ctx.strokeStyle = '#e2e8f0';
        for (let a = 0; a < 12; a++) {
          const ang = (a / 12) * Math.PI * 2;
          const r0 = a % 3 === 0 ? 175 : 196;
          ctx.lineWidth = a % 3 === 0 ? 10 : 5;
          ctx.beginPath();
          ctx.moveTo(256 + Math.cos(ang) * r0, 256 + Math.sin(ang) * r0);
          ctx.lineTo(256 + Math.cos(ang) * 218, 256 + Math.sin(ang) * 218);
          ctx.stroke();
        }
        ctx.fillStyle = '#38bdf8'; ctx.font = '900 40px monospace'; ctx.textAlign = 'center';
        ctx.fillText('24H', 256, 365);
      });
      clockStage.add(new T.Mesh(new T.CircleGeometry(0.68, 32), new T.MeshBasicMaterial({ map: clkTex })));
      const clkHand = V.celBox(K, 0.04, 0.52, 0.03, 0xf8fafc, { y: 0.20, z: 0.05 });
      const clkCenter = new T.Group();
      clkCenter.add(clkHand);
      clockStage.add(clkCenter);
      scene.add(clockStage);

      // Vật thể 3: Mặt đồng hồ đo huyết áp + kim nhảy vọt vùng đỏ
      const bpStage = new T.Group();
      bpStage.position.set(0, 1.54, 0.35);
      const { tex } = V.mkPanelTex(512, 512, (ctx) => {
        ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(256, 256, 240, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 14; ctx.stroke();
        // Vạch chia xanh -> đỏ
        ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 24;
        ctx.beginPath(); ctx.arc(256, 256, 175, Math.PI * 0.85, Math.PI * 1.45); ctx.stroke();
        ctx.strokeStyle = '#ef4444';
        ctx.beginPath(); ctx.arc(256, 256, 175, Math.PI * 1.45, Math.PI * 2.15); ctx.stroke();
      });
      const bpFace = new T.Mesh(new T.CircleGeometry(0.68, 32), new T.MeshBasicMaterial({ map: tex }));
      bpStage.add(bpFace);
      const bpNeedlePivot = new T.Group();
      bpNeedlePivot.position.z = 0.04;
      bpNeedlePivot.add(V.celBox(K, 0.045, 0.54, 0.03, 0xef4444, { y: 0.22 }));
      bpStage.add(bpNeedlePivot);
      scene.add(bpStage);

      return {
        scene, camera,
        update(t, k) {
          const isEye = k < 0.34;
          const isClock = k >= 0.34 && k < 0.70;
          const isBp = k >= 0.70;

          eyeStage.visible = isEye;
          torchCircle.visible = isEye;
          clockStage.visible = isClock;
          bpStage.visible = isBp;

          if (isEye) {
            const p = k / 0.34;
            subj.drawFace({ mood: 'tired', meta: META72[13], eyeOpen: 0.86, pupilR: 13.5 - p * 4.2, t });
            torchCircle.scale.setScalar(0.6 + V.smooth(0.55, 1.0, p) * 1.65);
          } else if (isClock) {
            const p = (k - 0.34) / 0.36;
            clkCenter.rotation.z = -p * Math.PI * 6;
          } else {
            const p = V.smooth(0, 1, (k - 0.70) / 0.30);
            bpNeedlePivot.rotation.z = 0.9 - p * 1.95;
          }

          camera.position.set(0, 1.54, 3.15 - Math.sin(k * Math.PI) * 0.25);
          camera.lookAt(0, 1.54, 0.2);
          updateLens(t, k);
        }
      };
    }
  });


// #14 (META72[14], id 15) — Ngày 2-3 Test vật lý của Bác sĩ: Xếp tháp khối gỗ bị run tay làm đổ
  KAZ.shot({
    ...V.mkShotConfig(META72[14]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 3, deskZ: 0.88, deskDepth: 0.90 });
      const camera = K.camera(35);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 3 });

      const subj = V.mkDecaySubject(K, { day: 3 });
      subj.group.position.set(-0.32, 0, 0.18);
      subj.group.rotation.y = 0.22;
      scene.add(subj.group);

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(0.88, 0, 0.08);
      doc.rotation.y = -0.45;
      scene.add(doc);

      // 5 khối gỗ vuông trên bàn trước mặt S-264
      const blockCols = [0xd97706, 0xb45309, 0xeab308, 0xd97706, 0xf59e0b];
      const blocks = blockCols.map((c, idx) => {
        const b = V.celBox(K, 0.20, 0.14, 0.20, c, { x: 0.16, y: 0.95 + idx * 0.142, z: 0.72 });
        b.userData = { idx, by: 0.95 + idx * 0.142 };
        scene.add(b);
        return b;
      });

      return {
        scene, camera,
        update(t, k) {
          const toppled = k >= 0.55;
          subj.drawFace({ mood: toppled ? 'shock' : 'tired', meta: META72[14], lookY: 0.40, t });
          subj.applyTremor(t, 1.2);
          subj.parts.torso.rotation.x = 0.18;
          subj.parts.armR.scale.y = 1.48;
          subj.parts.armR.rotation.x = -1.28 + Math.sin(t * 28) * 0.05;
          subj.parts.armR.rotation.z = 0.14;

          doc.parts.head.rotation.x = 0;
          V.syncDoc(doc, META72[14], t, { mood: toppled ? 'alert' : 'focus' });

          const fall = V.smooth(0.55, 0.92, k);
          blocks.forEach((b, i) => {
            if (fall <= 0) {
              const wobble = i >= 2 ? Math.sin(t * 18 + i) * 0.015 * i : 0;
              b.position.set(0.16 + wobble, b.userData.by, 0.72);
              b.rotation.set(0, i * 0.1, wobble * 1.5);
            } else {
              b.position.set(0.16 + (i - 2) * 0.26 * fall, Math.max(0.94, b.userData.by * (1 - fall) + 0.94 * fall), 0.72 + (i % 2 === 0 ? 0.20 : -0.16) * fall);
              b.rotation.set(fall * (i - 1.5) * 0.8, i * 0.3, fall * (i - 2) * 0.9);
            }
          });
          camera.position.set(0.45, 1.52, 2.74 - k * 0.20);
          camera.lookAt(0.10, 1.24, 0.45);
          updateLens(t, k);
        }
      };
    }
  });


// #13 (7.0s, NEW — Chuyện thật #1) — Tư liệu 1964: nam sinh 17 tuổi thức trắng 264 giờ có thật
  KAZ.shot({
    ...V.mkShotConfig(META72[15]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 2, deskZ: 0.95 });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 2 });

      lights.keyLight.color.setHex(0xfde68a);
      lights.keyLight.intensity = 1.95;
      lights.hemi.intensity = 0.95;

      // Bảng hồ sơ niên đại 1964 · 264 H trên tường phía sau
      const { tex } = V.mkPanelTex(512, 220, (ctx) => {
        ctx.fillStyle = '#fef3c7'; ctx.fillRect(0, 0, 512, 220);
        ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 502, 210);
        ctx.fillStyle = '#0f172a'; ctx.font = '900 72px monospace'; ctx.textAlign = 'center';
        ctx.fillText('1964', 256, 96);
        ctx.fillStyle = '#b45309'; ctx.font = '800 44px sans-serif';
        ctx.fillText('264 HORAS · REAL', 256, 172);
      });
      const plaque = new T.Mesh(new T.PlaneGeometry(1.85, 0.80), new T.MeshBasicMaterial({ map: tex }));
      plaque.position.set(0.75, 2.26, -2.92);
      scene.add(plaque);

      // Nhân vật nam sinh năm 1964 (áo len xanh cổ điển, ngồi tách sau bàn)
      const stu = new T.Group();
      stu.position.set(-0.42, 0, 0.12);
      const torso = V.celGeom(K, new T.CapsuleGeometry(0.21, 0.25, 8, 14), 0x1e3a5f, { y: 0.94 });
      torso.scale.set(1.08, 1.0, 0.74);
      const head = V.celGeom(K, new T.SphereGeometry(0.29, 22, 18), 0xe8be98, { y: 1.54 });
      const hair = V.celGeom(K, new T.SphereGeometry(0.305, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), 0x291d16, { y: 1.56, rx: -0.28 });
      const eyeL = new T.Mesh(new T.SphereGeometry(0.032, 10, 8), new T.MeshBasicMaterial({ color: 0x0f172a }));
      eyeL.position.set(-0.10, 1.54, 0.27);
      const eyeR = eyeL.clone();
      eyeR.position.x = 0.10;
      const browL = V.celBox(K, 0.08, 0.016, 0.02, 0x1e293b, { x: -0.10, y: 1.60, z: 0.268, rz: 0.10 });
      const browR = V.celBox(K, 0.08, 0.016, 0.02, 0x1e293b, { x: 0.10, y: 1.60, z: 0.268, rz: -0.10 });
      const mouth = V.celBox(K, 0.09, 0.016, 0.02, 0x7c2d12, { x: 0, y: 1.42, z: 0.262 });
      stu.add(torso, head, hair, eyeL, eyeR, browL, browR, mouth);
      scene.add(stu);

      // Đèn bàn học retro ấm sáng + sổ ghi chép trên bàn phía trước
      const lamp = new T.Group();
      lamp.position.set(0.68, 0.88, 0.82);
      lamp.add(V.celCyl(K, 0.14, 0.16, 0.04, 16, 0x334155, { y: 0.02 }));
      lamp.add(V.celCyl(K, 0.025, 0.025, 0.44, 10, 0x94a3b8, { y: 0.24 }));
      lamp.add(V.celCyl(K, 0.10, 0.22, 0.18, 16, 0xf59e0b, { y: 0.48 }));
      scene.add(lamp);
      scene.add(V.celBox(K, 0.48, 0.035, 0.34, 0xf8fafc, { x: -0.22, y: 0.90, z: 0.85 }));

      return {
        scene, camera,
        update(t, k) {
          stu.rotation.y = Math.sin(k * Math.PI) * 0.10;
          const blink = (k > 0.45 && k < 0.56) ? 0.15 : 1.0;
          eyeL.scale.y = blink;
          eyeR.scale.y = blink;
          camera.position.set(0.35 - k * 0.28, 1.62, 3.05 - k * 0.25);
          camera.lookAt(-0.05, 1.48, -0.35);
          updateLens(t, k);
        }
      };
    }
  });


  // #16 (NEW) — Cơ chế vùng não trước trán tụt năng lượng đường glucose
  KAZ.shot({
    ...V.mkShotConfig(META72[16]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 2, noDesk: true, pitchBlack: true });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 2 });

      lights.keyLight.intensity = 1.4;
      lights.hemi.intensity = 0.65;

      const vault = new T.Group();
      vault.position.set(0, 1.48, 0);
      vault.add(new T.Mesh(new T.SphereGeometry(0.95, 20, 16), new T.MeshBasicMaterial({ color: 0x050b18, side: T.BackSide })));

      const lobe = V.celGeom(K, new T.SphereGeometry(0.42, 20, 16), 0x1e3a5f, { scale: [1.15, 0.88, 1.05] });
      vault.add(lobe);

      // 5 hạt năng lượng vàng glucose mờ dần & rơi rụng
      const orbs = [];
      const rng = K.rng(160);
      for (let i = 0; i < 6; i++) {
        const mat = K.glow(0xfbbf24, 1.4);
        const o = new T.Mesh(new T.SphereGeometry(0.055, 12, 10), mat);
        o.userData = { bx: (i - 2.5) * 0.16, by: 0.12 + (rng() - 0.5) * 0.18, bz: 0.44 + (i % 2) * 0.06 };
        vault.add(o);
        orbs.push({ o, mat });
      }
      scene.add(vault);

      return {
        scene, camera,
        update(t, k) {
          const drain = V.smooth(0.10, 0.88, k);
          orbs.forEach(({ o, mat }, i) => {
            mat.emissiveIntensity = Math.max(0.15, 1.4 - drain * 1.15);
            o.position.set(o.userData.bx, o.userData.by - drain * (0.28 + i * 0.04), o.userData.bz);
          });
          camera.position.set(0.25 - k * 0.40, 1.56, 2.15 - k * 0.20);
          camera.lookAt(0, 1.48, 0);
          updateLens(t, k);
        }
      };
    }
  });

  // #17 (NEW) — Bập bênh hormone: Tín hiệu đói (Ghrelin) tăng vọt vs Báo no (Leptin) tụt giảm
  KAZ.shot({
    ...V.mkShotConfig(META72[17]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 2, noDesk: true, pitchBlack: true });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 2 });

      lights.hemi.intensity = 0.85;

      const scaleGrp = new T.Group();
      scaleGrp.position.set(0, 1.25, 0);
      scaleGrp.add(V.celCyl(K, 0.06, 0.14, 0.85, 14, 0x334155, { y: -0.42 }));

      const beam = new T.Group();
      beam.add(V.celBox(K, 1.85, 0.06, 0.10, 0x94a3b8, {}));
      const hungerOrb = V.celGeom(K, new T.SphereGeometry(0.24, 16, 14), 0xf97316, { x: -0.78, y: 0.28 });
      const satOrb = V.celGeom(K, new T.SphereGeometry(0.16, 16, 14), 0x475569, { x: 0.78, y: 0.20 });
      beam.add(hungerOrb, satOrb);
      scaleGrp.add(beam);

      const { tex: tL } = V.mkPanelTex(256, 96, (ctx) => {
        ctx.fillStyle = '#1e293b'; ctx.fillRect(0, 0, 256, 96);
        ctx.fillStyle = '#fb923c'; ctx.font = '900 38px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('APETITO +', 128, 48);
      });
      const { tex: tR } = V.mkPanelTex(256, 96, (ctx) => {
        ctx.fillStyle = '#1e293b'; ctx.fillRect(0, 0, 256, 96);
        ctx.fillStyle = '#94a3b8'; ctx.font = '900 34px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('SACIEDAD -', 128, 48);
      });
      const lblL = new T.Mesh(new T.PlaneGeometry(0.75, 0.28), new T.MeshBasicMaterial({ map: tL }));
      lblL.position.set(-0.78, 0.70, 0);
      const lblR = new T.Mesh(new T.PlaneGeometry(0.75, 0.28), new T.MeshBasicMaterial({ map: tR }));
      lblR.position.set(0.78, 0.54, 0);
      beam.add(lblL, lblR);
      scene.add(scaleGrp);

      return {
        scene, camera,
        update(t, k) {
          const tilt = V.smooth(0.10, 0.75, k);
          beam.rotation.z = -tilt * 0.34;
          hungerOrb.scale.setScalar(0.85 + tilt * 0.35);
          satOrb.scale.setScalar(1.0 - tilt * 0.30);
          camera.position.set(0, 1.52, 3.25 - k * 0.20);
          camera.lookAt(0, 1.38, 0);
          updateLens(t, k);
        }
      };
    }
  });

  // #18 (NEW) — Bài test bảng đèn nút bấm phản xạ: S-264 vươn tay bấm trễ nhịp
  KAZ.shot({
    ...V.mkShotConfig(META72[18]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 2, deskZ: 1.05 });
      const camera = K.camera(35);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 2 });

      const subj = V.mkDecaySubject(K, { day: 2 });
      subj.group.position.set(-0.20, 0, 0.22);
      scene.add(subj.group);

      const board = new T.Group();
      board.position.set(0.05, 0.90, 0.80);
      board.add(V.celBox(K, 0.72, 0.06, 0.34, 0x0f172a, {}));
      const mRed = K.glow(0xef4444, 0.4);
      const mGrn = K.glow(0x22c55e, 0.4);
      const bRed = new T.Mesh(new T.SphereGeometry(0.075, 14, 12), mRed);
      bRed.position.set(-0.18, 0.04, 0);
      const bGrn = new T.Mesh(new T.SphereGeometry(0.075, 14, 12), mGrn);
      bGrn.position.set(0.18, 0.04, 0);
      board.add(bRed, bGrn);
      scene.add(board);

      return {
        scene, camera,
        update(t, k) {
          const cue1 = k >= 0.16 && k <= 0.48;
          const cue2 = k >= 0.56 && k <= 0.90;
          mGrn.emissiveIntensity = cue1 ? 1.8 : 0.25;
          mRed.emissiveIntensity = cue2 ? 1.8 : 0.25;

          const press = cue1 ? V.smooth(0.32, 0.46, k) : (cue2 ? V.smooth(0.72, 0.88, k) : 0);
          subj.drawFace({ mood: 'tired', meta: META72[18], lookX: cue1 ? 0.35 : -0.15, lookY: 0.45, t });
          subj.parts.armR.scale.y = cue1 ? (1.0 + press * 0.45) : 1.0;
          subj.parts.armR.rotation.x = cue1 ? (-0.35 - press * 0.95) : -0.25;
          subj.parts.armL.scale.y = cue2 ? (1.0 + press * 0.45) : 1.0;
          subj.parts.armL.rotation.x = cue2 ? (-0.35 - press * 0.95) : -0.25;
          camera.position.set(0.95 - k * 0.30, 1.72, 2.55);
          camera.lookAt(0.0, 1.05, 0.55);
          updateLens(t, k);
        }
      };
    }
  });

  // #19 (NEW) — Đối chiếu phòng thí nghiệm Dawson & Reid: 24h thức trắng ~ 0.10% độ trễ phản xạ
  KAZ.shot({
    ...V.mkShotConfig(META72[19]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 2, noDesk: true, pitchBlack: true });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 2 });

      const mkCol = (x, title, colHex) => {
        const g = new T.Group();
        g.position.set(x, 0.44, 0);
        g.add(V.celBox(K, 0.85, 1.55, 0.12, 0x0f172a, { y: 0.78 }));
        const bar = V.celBox(K, 0.56, 1.10, 0.16, colHex, { y: 0.56, z: 0.04 });
        const { tex } = V.mkPanelTex(256, 96, (ctx) => {
          ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, 256, 96);
          ctx.fillStyle = '#f8fafc'; ctx.font = '900 28px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(title, 128, 48);
        });
        const cap = new T.Mesh(new T.PlaneGeometry(0.84, 0.30), new T.MeshBasicMaterial({ map: tex }));
        cap.position.set(0, 1.76, 0.05);
        g.add(bar, cap);
        scene.add(g);
        return bar;
      };
      const barL = mkCol(-0.72, '24H SIN DORMIR', 0xf59e0b);
      const barR = mkCol(0.72, '0.10% REFLEJO', 0xef4444);

      // Thanh ngang mức ngưỡng tương đương nối giữa 2 cột
      const eqLine = V.celBox(K, 2.35, 0.04, 0.08, 0x38bdf8, { y: 1.52, z: 0.12 });
      scene.add(eqLine);

      return {
        scene, camera,
        update(t, k) {
          const rise = V.smooth(0.08, 0.72, k);
          barL.scale.y = 0.15 + rise * 0.85;
          barR.scale.y = 0.15 + rise * 0.85;
          camera.position.set(0, 1.50, 4.10 - k * 0.25);
          camera.lookAt(0, 1.38, 0);
          updateLens(t, k);
        }
      };
    }
  });

  // #20 (NEW) — Cuối ngày thứ 2: Vai rũ, cảm giác ớn lạnh nhẹ chạy dọc lưng
  KAZ.shot({
    ...V.mkShotConfig(META72[20]),
    setup(K) {
      const { scene } = V.setupDecayRoom(K, { day: 3, deskZ: 1.00 });
      const camera = K.camera(32);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 3 });

      const subj = V.mkDecaySubject(K, { day: 3 });
      subj.group.position.set(0, 0, 0.20);
      scene.add(subj.group);

      return {
        scene, camera,
        update(t, k) {
          subj.drawFace({ mood: 'sad', meta: META72[20], t });
          subj.applyTremor(t, 1.1);
          subj.parts.torso.rotation.x = 0.24;
          subj.parts.armL.rotation.x = -0.45 + Math.sin(t * 22) * 0.03;
          subj.parts.armR.rotation.x = -0.45 - Math.sin(t * 22) * 0.03;
          subj.parts.armL.rotation.z = -0.22;
          subj.parts.armR.rotation.z = 0.22;
          camera.position.set(-0.45 + k * 0.35, 1.48, 2.55);
          camera.lookAt(0, 1.28, 0.20);
          updateLens(t, k);
        }
      };
    }
  });

  // #21 (NEW) — Re-hook sang Ngày 3: Mốc đồng hồ 48 H & ánh sáng thu hẹp báo hiệu bước ngoặt
  KAZ.shot({
    ...V.mkShotConfig(META72[21]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 3, deskZ: 1.00 });
      const camera = K.camera(32);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 3 });

      const { tex } = V.mkPanelTex(256, 128, (ctx) => {
        ctx.fillStyle = '#090f1d'; ctx.fillRect(0, 0, 256, 128);
        ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 8; ctx.strokeRect(4, 4, 248, 120);
        ctx.fillStyle = '#fbbf24'; ctx.font = '900 58px monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('48 H', 128, 64);
      });
      const plaque = new T.Mesh(new T.PlaneGeometry(1.15, 0.58), new T.MeshBasicMaterial({ map: tex }));
      plaque.position.set(0.85, 2.15, -2.90);
      scene.add(plaque);

      const subj = V.mkDecaySubject(K, { day: 3 });
      subj.group.position.set(0, 0, 0.20);
      scene.add(subj.group);

      return {
        scene, camera,
        update(t, k) {
          lights.hemi.intensity = 1.0 - k * 0.45;
          subj.drawFace({ mood: 'tired', meta: META72[21], t });
          subj.applyTremor(t, 1.0);
          camera.position.set(0.25 - k * 0.25, 1.48, 2.85 - k * 0.35);
          camera.lookAt(0.10, 1.40, 0.05);
          updateLens(t, k);
        }
      };
    }
  });

// #14 (6.5s) — Ngày 3-4: Chân dung biến đổi ngoại hình chi tiết (0 chữ % HUD)
  KAZ.shot({
    ...V.mkShotConfig(META72[22]),
    setup(K) {
      const { scene } = V.setupDecayRoom(K, { day: 4, deskZ: 1.00 });
      const camera = K.camera(30);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 4 });

      const subj = V.mkDecaySubject(K, { day: 4 });
      subj.group.position.set(0, 0, 0.20);
      scene.add(subj.group);

      return {
        scene, camera,
        update(t, k) {
          // Mí mắt sưng húp cố trợn lên rồi sụp nhẹ
          const strain = 0.62 + Math.sin(t * 2.2) * 0.14;
          subj.drawFace({ mood: 'tired', meta: META72[22], eyeOpen: strain, pupilR: 12.0, sweat: true, t });
          subj.applyTremor(t, 1.4);
          camera.position.set(-0.22 + k * 0.44, 1.54, 2.02);
          camera.lookAt(0, 1.46, 0.20);
          updateLens(t, k);
        }
      };
    }
  });


// #23 (META72[23], id 24) — Ngày 4: Bác sĩ gõ bút & cầm bóng bàn hỏi; người thí nghiệm nhìn đờ đẫn không chớp mắt
  KAZ.shot({
    ...V.mkShotConfig(META72[23]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 4, deskZ: 0.95, deskDepth: 0.90 });
      const camera = K.camera(35);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 4 });

      const subj = V.mkDecaySubject(K, { day: 4 });
      subj.group.position.set(-0.62, 0, 0.18);
      subj.group.rotation.y = 0.32;
      scene.add(subj.group);

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(0.62, 0, 0.18);
      doc.rotation.y = -0.52;
      scene.add(doc);

      // Gắn trực tiếp bút gõ vào tay phải & bóng bàn vào tay trái bác sĩ
      const pen = V.celCyl(K, 0.015, 0.012, 0.26, 8, 0x38bdf8, { y: -0.04, z: 0.10, rx: Math.PI / 2 });
      const ball = V.celGeom(K, new T.SphereGeometry(0.058, 14, 12), 0xf8fafc, { y: -0.02, z: 0.08 });
      doc.parts.handR.add(pen);
      doc.parts.handL.add(ball);

      return {
        scene, camera,
        update(t, k) {
          // Người thí nghiệm nhìn chằm chằm đờ đẫn không chớp mắt một lần nào
          subj.drawFace({ mood: 'dazed', meta: META72[23], eyeOpen: 0.92, t: 0 });
          doc.parts.head.rotation.x = 0;
          V.syncDoc(doc, META72[23], t, { mood: 'alert' });
          doc.parts.armL.rotation.x = -1.15;
          doc.parts.armL.rotation.z = 0.12;
          doc.parts.armR.rotation.x = -0.92 + Math.abs(Math.sin(t * 7)) * 0.24;
          camera.position.set(0.35 - k * 0.25, 1.50, 2.55);
          camera.lookAt(0.0, 1.38, 0.20);
          updateLens(t, k);
        }
      };
    }
  });


// #24 (META72[24], id 25) — Ngày 4: 3 giây sập nguồn tắt phụt ánh sáng, bóng bàn bay đập thẳng trán mới giật mình
  KAZ.shot({
    ...V.mkShotConfig(META72[24]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 4, deskZ: 1.05 });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 4 });

      const subj = V.mkDecaySubject(K, { day: 4 });
      subj.group.position.set(0, 0, 0.25);
      scene.add(subj.group);

      // Quả bóng bàn trắng bay từ tay bác sĩ tới đập trán người thí nghiệm
      const ball = V.celGeom(K, new T.SphereGeometry(0.056, 14, 12), 0xf8fafc, { x: 0.2, y: 1.35, z: 2.0 });
      scene.add(ball);

      return {
        scene, camera,
        update(t, k) {
          // Blackout tắt lịm ánh sáng đồng bộ với 3 giây tĩnh lặng âm thanh (k ~ 0.18..0.54)
          const inBlackout = k >= 0.18 && k <= 0.56;
          const postHit = k > 0.56;

          lights.keyLight.intensity = inBlackout ? 0.10 : (postHit ? 2.45 : 2.1);
          lights.hemi.intensity = inBlackout ? 0.08 : (postHit ? 0.95 : 1.0);
          lights.rimL.intensity = inBlackout ? 0.65 : 1.45;

          if (k < 0.56) {
            // Đứng bất động mắt mở đờ đẫn trong bóng tối; bóng bay slow motion đập đúng bề mặt ngoài trán tại k=0.54
            const flight = V.clamp01((k - 0.14) / 0.40);
            ball.position.set(0.18 * (1 - flight), 1.32 + Math.sin(flight * Math.PI) * 0.36 + flight * 0.28, 2.15 - flight * 1.53);
            subj.drawFace({ mood: 'dazed', meta: META72[24], eyeOpen: 0.95, t: 0 }); // đóng băng!
            subj.parts.head.rotation.set(0, 0, 0);
          } else {
            // Giật mình đau nhói (> <) rồi hoảng hốt bừng tỉnh ngay sau khi bóng đập trán
            const bounce = V.clamp01((k - 0.56) / 0.18);
            ball.position.set(0.35 * bounce, Math.max(0.94, 1.60 - bounce * bounce * 0.66), 0.62 + bounce * 0.65);
            const jolt = Math.exp(-((k - 0.56) * 14));
            subj.drawFace({ mood: jolt > 0.42 ? 'pained' : 'shock', meta: META72[24], t });
            subj.parts.head.rotation.x = -0.24 * jolt;
          }

          camera.position.set(-0.35 + k * 0.35, 1.52, 2.25);
          camera.lookAt(0, 1.44, 0.25);
          updateLens(t, k);
        }
      };
    }
  });


// #25 (META72[25], id 26) — Ngày 4: Ôm trán thở dốc, tay run rẩy nói hốt hoảng nhìn bác sĩ ghi chép hồ sơ
  KAZ.shot({
    ...V.mkShotConfig(META72[25]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 4, deskZ: 1.10 });
      const camera = K.camera(33);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 4 });

      const subj = V.mkDecaySubject(K, { day: 4 });
      subj.group.position.set(-0.34, 0, 0.28);
      scene.add(subj.group);

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(0.68, 0, -0.22);
      doc.rotation.y = -0.45;
      // Bác sĩ cầm sổ kẹp & bút ghi chép trực diện hướng về S-264
      const clip = new T.Group();
      clip.add(V.celBox(K, 0.24, 0.30, 0.03, 0xf8fafc, {}));
      doc.parts.handL.add(clip);
      clip.position.set(0, 0, 0.04);
      doc.parts.armL.rotation.x = -0.82;
      doc.parts.armR.rotation.x = -0.90;
      doc.parts.armR.rotation.z = -0.35;
      scene.add(doc);

      return {
        scene, camera,
        update(t, k) {
          subj.drawFace({ mood: k < 0.35 ? 'shock' : 'fear', meta: META72[25], lookX: 0.40, t });
          subj.applyTremor(t, 1.4);
          // Đưa tay phải lên gập khuỷu chạm nhẹ thái dương/trán mình
          subj.parts.armR.rotation.x = -2.25;
          subj.parts.armR.rotation.z = -0.42 + Math.sin(t * 24) * 0.03;
          // Ngực phập phồng thở gấp
          subj.parts.torso.scale.z = 1.0 + Math.sin(t * 6.5) * 0.045;
          doc.parts.head.rotation.x = 0;
          V.syncDoc(doc, META72[25], t, { mood: 'focus' });
          camera.position.set(-0.38 + k * 0.35, 1.50, 2.52);
          camera.lookAt(0.18, 1.38, 0.12);
          updateLens(t, k);
        }
      };
    }
  });


// #26 (META72[26], id 27) — Ngày 5 Macro shot: Đầu ngón tay chạm bàn gỗ -> gai nhọn -> rụt tay nhăn mặt đau buốt (> <)
  KAZ.shot({
    ...V.mkShotConfig(META72[26]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 5, deskZ: 0.82, deskDepth: 0.90 });
      const camera = K.camera(30);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 5 });

      const subj = V.mkDecaySubject(K, { day: 5 });
      subj.group.position.set(-0.15, 0, 0.14);
      scene.add(subj.group);

      // Các thớ gai nhọn gỗ trên mặt bàn đội lên ngay dưới tay khi anh ta chạm vào
      const spikes = [];
      const rng = K.rng(115);
      for (let i = 0; i < 18; i++) {
        const sx = (rng() - 0.5) * 0.72, sz = 0.72 + (rng() - 0.5) * 0.40;
        const sp = V.celGeom(K, new T.ConeGeometry(0.022, 0.18, 5), 0x854d0e, { x: sx, y: 0.89, z: sz });
        sp.scale.y = 0.05;
        scene.add(sp);
        spikes.push(sp);
      }

      // Ngón tay cận cảnh dí xuống mặt bàn
      const hand = new T.Group();
      hand.add(V.celGeom(K, new T.CapsuleGeometry(0.065, 0.32, 6, 12), 0xd9b391, { y: 0.18, rx: 0.5 }));
      hand.add(V.celGeom(K, new T.CapsuleGeometry(0.024, 0.11, 5, 8), 0xd9b391, { y: -0.02, z: -0.08, rx: 1.15 }));
      scene.add(hand);

      return {
        scene, camera,
        update(t, k) {
          const lowerP = V.smooth(0.05, 0.44, k);
          const pullP = V.smooth(0.54, 0.82, k);
          const lookFace = V.smooth(0.56, 0.86, k);

          hand.visible = lookFace < 0.65;
          hand.position.set(Math.sin(t * 32) * 0.008, 1.16 - lowerP * 0.21 + pullP * 0.36, 0.72 - pullP * 0.28);

          // Gai thớ gỗ dựng đứng nhọn hoắt đúng lúc đầu ngón tay chạm bàn (k=0.36..0.75)
          const spikeAmt = k < 0.75 ? V.smooth(0.36, 0.52, k) : (1.0 - V.smooth(0.75, 0.96, k));
          spikes.forEach((sp, idx) => {
            sp.scale.y = 0.05 + spikeAmt * (0.9 + (idx % 3) * 0.35);
            sp.position.y = 0.89 + spikeAmt * 0.06;
          });

          subj.parts.armR.rotation.x = -1.10 + pullP * 0.55;
          subj.parts.armR.rotation.z = -0.10 - pullP * 0.20;
          subj.drawFace({ mood: k >= 0.44 ? 'pained' : 'tired', meta: META72[26], lookY: lookFace < 0.5 ? 0.45 : 0.12, t });
          subj.applyTremor(t, 1.3);

          // Chuyển góc máy mượt từ cận mặt bàn -> kéo lên khuôn mặt nhăn nhó đau buốt
          camera.position.set(0.35 - lookFace * 0.50, 1.08 + lookFace * 0.44, 1.38 + lookFace * 0.10);
          camera.lookAt(-lookFace * 0.15, 0.92 + lookFace * 0.52, 0.72 - lookFace * 0.58);
          updateLens(t, k);
        }
      };
    }
  });


// #27 (META72[27], id 28) — Ngày 5: Bác sĩ trực tiếp cầm đèn pin rọi kiểm tra đồng tử S-264 đang nheo mắt chói sáng
  KAZ.shot({
    ...V.mkShotConfig(META72[27]),
    setup(K) {
      const T = K.THREE;
      const { scene } = V.setupDecayRoom(K, { day: 5, deskZ: 1.05, deskDepth: 0.90 });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 5 });

      const subj = V.mkDecaySubject(K, { day: 5 });
      subj.group.position.set(-0.46, 0, 0.18);
      subj.group.rotation.y = 0.38;
      scene.add(subj.group);

      const doc = V.mkClinicalDoctor(K);
      doc.position.set(0.46, 0, 0.12);
      doc.rotation.y = -0.45;
      scene.add(doc);

      // Đèn pin gắn 1:1 vào tay trái bác sĩ chiếu thẳng sang mắt S-264
      const penlightGrp = new T.Group();
      penlightGrp.position.set(0, -0.02, 0.04);
      penlightGrp.rotation.set(0, -0.48, Math.PI / 2);
      penlightGrp.add(V.celCyl(K, 0.026, 0.022, 0.22, 12, 0x94a3b8, { y: 0.05 }));
      const bulb = new T.Mesh(new T.SphereGeometry(0.024, 10, 8), K.glow(0xfef08a, 1.8));
      bulb.position.y = 0.165;
      const beam = new T.Mesh(
        new T.ConeGeometry(0.18, 0.52, 18, 1, true),
        new T.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.18, depthWrite: false, side: T.DoubleSide })
      );
      beam.position.y = 0.42;
      beam.rotation.x = Math.PI;
      penlightGrp.add(bulb, beam);
      doc.parts.handL.add(penlightGrp);

      return {
        scene, camera,
        update(t, k) {
          doc.parts.armL.scale.y = 1.15;
          doc.parts.armL.rotation.set(-1.75, 0, -0.35);
          doc.parts.head.rotation.x = 0;
          V.syncDoc(doc, META72[27], t, { mood: 'focus' });

          // Mí mắt S-264 nheo lại khó chịu, giật nhẹ khi tia đèn quét qua
          const twitch = Math.sin(t * 28) > 0.85 ? -0.10 : 0;
          const pupil = 15.0 - V.smooth(0.15, 0.88, k) * 6.5; // co giãn rất chậm
          const sqMood = k > 0.55 ? 'pained' : 'tired';
          subj.drawFace({
            mood: sqMood,
            meta: META72[27],
            eyeOpen: sqMood === 'pained' ? null : (0.58 + twitch),
            pupilR: pupil,
            lookX: 0.45,
            t
          });
          subj.applyTremor(t, 1.2);
          camera.position.set(-0.02 + k * 0.12, 1.56, 2.05);
          camera.lookAt(0.02, 1.46, 0.15);
          updateLens(t, k);
        }
      };
    }
  });


})();
