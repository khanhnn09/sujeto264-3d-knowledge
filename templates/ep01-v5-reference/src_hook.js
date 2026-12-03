/* Kênh 3 (@Sujeto264 Cel-3D) Tập 01 v3 — HOOK 6 NHỊP 30 GIÂY ĐẦU (#0..#5, 00:00 -> 00:30.0)
   Chuẩn Chính sách EDSA Đô-la Xanh (0 ghê rợn phản cảm ở 15 giây đầu):
   #0 Lâm sàng sạch Day 8 (mắt mở + bảng S-264 + ly nước) -> #1 Microsleep 3s bóng bàn đập trán
   -> #2 Cây treo áo bóng mờ bật đèn trả hình gốc -> #3 Đứt ký ức ở số 65 phòng rã vực đen
   -> #4 X-Ray nửa não tắt đèn -> #5 Tua ngược 264H -> 00:00 Ngày 1 sạch sẽ! */

(() => {
  'use strict';
  const V = window.EP01V2;

  // #0 (4.5s) — Hook Beat 1 (EDSA Clean Clinical Framing): Cận S-264 rõ nét, ánh sáng cân đối sạch không tối bùn/ghê rợn
  KAZ.shot({
    ...V.mkShotConfig(META72[0]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 8, topDown: false, deskZ: 0.95 });
      const camera = K.camera(32);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 6, grainAlpha: 0.04, shakeAmp: 0.008 });

      // Giữ 0..7s đủ sáng rõ chuẩn mô phỏng y khoa (tránh quá tối u ám phản cảm)
      lights.hemi.intensity = 0.95;
      lights.keyLight.intensity = 2.15;

      const subj = V.mkDecaySubject(K, { day: 8, eegPads: false });
      subj.group.position.set(0, 0, 0.15);
      scene.add(subj.group);

      // Ly nước rung nhẹ phía dưới góc phải trên mặt bàn
      const glassGrp = new T.Group();
      glassGrp.position.set(0.46, 0.88, 0.80);
      const cupWall = new T.Mesh(
        new T.CylinderGeometry(0.11, 0.09, 0.26, 18, 1, true),
        new T.MeshBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.45, side: T.DoubleSide })
      );
      cupWall.position.y = 0.13;
      const water = new T.Mesh(
        new T.CylinderGeometry(0.10, 0.085, 0.18, 18),
        new T.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 })
      );
      water.position.y = 0.10;
      glassGrp.add(cupWall, water);
      scene.add(glassGrp);

      return {
        scene, camera,
        update(t, k) {
          subj.drawFace({ eyeOpen: 0.85, pupilR: 13.5, grimace: 0.28, t });
          subj.applyTremor(t, 1.5);
          glassGrp.position.x = 0.46 + Math.sin(t * 38) * 0.010;
          camera.position.set(0.18 - k * 0.24, 1.44, 2.55 - k * 0.25);
          camera.lookAt(0.02, 1.28, 0.15);
          updateLens(t, k);
        }
      };
    }
  });

  // #1 (5.0s) — Hook Beat 2: Tắt đèn im bặt -> quả bóng bàn bay đập trán S-264 mới bừng tỉnh
  KAZ.shot({
    ...V.mkShotConfig(META72[1]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 4, deskZ: 1.05 });
      const camera = K.camera(33);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 4 });

      const subj = V.mkDecaySubject(K, { day: 4 });
      subj.group.position.set(0, 0, 0.25);
      scene.add(subj.group);

      const ball = V.celGeom(K, new T.SphereGeometry(0.056, 14, 12), 0xf8fafc, {});
      scene.add(ball);

      return {
        scene, camera,
        update(t, k) {
          const inDark = k >= 0.14 && k <= 0.44;
          const hitDone = k > 0.44;

          lights.keyLight.intensity = inDark ? 0.14 : 2.35;
          lights.hemi.intensity = inDark ? 0.10 : 0.95;
          lights.rimL.intensity = inDark ? 0.78 : 1.45;

          if (!hitDone) {
            const flight = V.clamp01((k - 0.12) / 0.32);
            ball.position.set(0.18 * (1 - flight), 1.32 + Math.sin(flight * Math.PI) * 0.36 + flight * 0.30, 2.05 - flight * 1.43);
            subj.drawFace({ eyeOpen: 0.96, pupilR: 13.5, t: 0 });
            subj.parts.head.rotation.set(0, 0, 0);
          } else {
            const bounce = V.clamp01((k - 0.44) / 0.24);
            ball.position.set(0.35 * bounce, Math.max(0.94, 1.62 - bounce * bounce * 0.68), 0.62 + bounce * 0.65);
            const jolt = Math.exp(-((k - 0.44) * 12));
            subj.drawFace({ eyeOpen: jolt > 0.35 ? 0.20 : 0.92, pupilR: 11.5, grimace: 0.65 * jolt, mouthOpen: 0.42 * jolt, t });
            subj.parts.head.rotation.x = -0.22 * jolt;
          }

          camera.position.set(-0.28 + k * 0.35, 1.46, 2.38);
          camera.lookAt(0, 1.34, 0.25);
          updateLens(t, k);
        }
      };
    }
  });

  // #2 (5.0s) — Hook Beat 3: Cây treo áo trong bóng tối vặn xoắn rồi bật đèn sáng trả lại hình gốc ngay!
  KAZ.shot({
    ...V.mkShotConfig(META72[2]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 6, hallway: true });
      const camera = K.camera(36);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 6 });

      const rack = new T.Group();
      rack.position.set(0.25, 0, -3.6);
      rack.add(V.celCyl(K, 0.28, 0.32, 0.08, 16, 0x261a12, { y: 0.04 }));
      rack.add(V.celCyl(K, 0.05, 0.07, 1.85, 12, 0x3b281c, { y: 0.92 }));
      rack.add(V.celCyl(K, 0.14, 0.34, 1.18, 14, 0xcbd5e1, { y: 1.25 }));
      const coatHead = V.celGeom(K, new T.SphereGeometry(0.15, 14, 12), 0xe2e8f0, { y: 1.88 });
      const armL = V.celGeom(K, new T.CapsuleGeometry(0.055, 0.55, 6, 10), 0xcbd5e1, { x: -0.24, y: 1.35, rz: 0.22 });
      const armR = V.celGeom(K, new T.CapsuleGeometry(0.055, 0.55, 6, 10), 0xcbd5e1, { x: 0.24, y: 1.35, rz: -0.22 });
      const glareL = new T.Mesh(new T.SphereGeometry(0.024, 8, 8), K.glow(0xfef08a, 1.5));
      glareL.position.set(-0.06, 1.90, 0.14);
      const glareR = new T.Mesh(new T.SphereGeometry(0.024, 8, 8), K.glow(0xfef08a, 1.5));
      glareR.position.set(0.06, 1.90, 0.14);
      rack.add(coatHead, armL, armR, glareL, glareR);
      scene.add(rack);

      return {
        scene, camera,
        update(t, k) {
          const lightOn = k >= 0.62;
          const creep = lightOn ? 0.0 : V.smooth(0.06, 0.48, k);

          lights.keyLight.intensity = lightOn ? 2.65 : 0.42;
          lights.hemi.intensity = lightOn ? 1.55 : 0.28;
          lights.rimL.intensity = lightOn ? 1.25 : 1.75;

          rack.scale.y = 1.0 + creep * 0.44;
          armL.rotation.z = 0.22 + creep * 0.30;
          armR.rotation.z = -0.22 - creep * 0.30;
          glareL.visible = creep > 0.30 && !lightOn;
          glareR.visible = creep > 0.30 && !lightOn;
          coatHead.scale.setScalar(lightOn ? 0.35 : (0.5 + creep * 0.72));

          camera.position.set(-0.15 + k * 0.25, 1.48, 1.55 - k * 0.35);
          camera.lookAt(0.25, 1.45, -3.6);
          updateLens(t, k);
        }
      };
    }
  });

  // #3 (5.0s) — Hook Beat 4: Đứng hình ở số 65 giữa căn phòng tan rã thành khoảng không đen kịt
  KAZ.shot({
    ...V.mkShotConfig(META72[3]),
    setup(K) {
      const T = K.THREE;
      const { scene, roomGroup, deskGroup, lights } = V.setupDecayRoom(K, { day: 7, deskZ: 1.20 });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 7 });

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

      const { tex, cv, ctx } = V.mkPanelTex(512, 110, () => {});
      const numStrip = new T.Mesh(new T.PlaneGeometry(2.3, 0.50), new T.MeshBasicMaterial({ map: tex, transparent: true }));
      numStrip.position.set(0, 2.15, 0.25);
      scene.add(numStrip);

      return {
        scene, camera,
        update(t, k) {
          const freeze = k >= 0.35;
          const diss = V.smooth(0.36, 0.82, k);

          roomGroup.position.y = -diss * 7.5;
          roomGroup.visible = diss < 0.96;
          if (deskGroup) { deskGroup.position.y = -diss * 6.5; deskGroup.visible = diss < 0.92; }
          lights.hemi.intensity = 0.70 * (1 - diss * 0.70);
          lights.rimL.intensity = 1.65 + diss * 0.85;

          ctx.clearRect(0, 0, cv.width, cv.height);
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillStyle = freeze ? '#fb7185' : 'rgba(203, 213, 225, 0.85)';
          ctx.font = '800 44px monospace';
          ctx.fillText(freeze ? '65 ... ?' : '72 ... 65', 256, 55);
          tex.needsUpdate = true;
          numStrip.visible = diss < 0.85;

          subj.drawFace({ eyeOpen: 0.90, pupilR: 13.5, t });
          subj.applyTremor(t, freeze ? 0.5 : 1.4);

          camera.position.set(0.30 * (1 - diss), 1.48 + diss * 0.25, 2.55 + diss * 1.40);
          camera.lookAt(0, 1.15, 0.25);
          updateLens(t, k);
        }
      };
    }
  });

  // #4 (5.0s) — Hook Beat 5 (EDSA Scientific Framing): X-Ray nửa não tắt tối vs nửa còn lại phát sáng
  KAZ.shot({
    ...V.mkShotConfig(META72[4]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 11, topDown: false, noDesk: true });
      const camera = K.camera(34);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 11 });

      const subj = V.mkDecaySubject(K, { day: 11, eegPads: true });
      subj.group.position.set(0, 0, 0);
      scene.add(subj.group);

      const skullInt = new T.Group();
      skullInt.position.set(0, 1.56, 0);
      skullInt.add(new T.Mesh(new T.SphereGeometry(0.45, 20, 16), new T.MeshBasicMaterial({ color: 0x03050a, side: T.BackSide })));

      const deadHem = V.celGeom(K, new T.SphereGeometry(0.13, 18, 14), 0x1e293b, { x: -0.135, pad: 0.04, outlineColor: 0x020617 });
      deadHem.scale.set(0.84, 0.96, 1.18);
      const deadWire = new T.Mesh(new T.IcosahedronGeometry(0.132, 1), new T.MeshBasicMaterial({ color: 0x0f172a, wireframe: true }));
      deadWire.position.x = -0.135; deadWire.scale.set(0.84, 0.96, 1.18);
      skullInt.add(deadHem, deadWire);

      const liveMat = K.glow(0x38bdf8, 0.95);
      const liveHem = new T.Mesh(new T.SphereGeometry(0.13, 14, 10), liveMat);
      liveHem.position.set(0.135, 0, 0);
      liveHem.scale.set(0.84, 0.96, 1.18);
      const liveWire = new T.Mesh(new T.IcosahedronGeometry(0.134, 1), new T.MeshBasicMaterial({ color: 0x7dd3fc, wireframe: true, transparent: true, opacity: 0.55 }));
      liveWire.position.x = 0.135; liveWire.scale.set(0.84, 0.96, 1.18);
      skullInt.add(liveHem, liveWire);

      const sparks = [];
      const rng = K.rng(444);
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
          const zoomIn = V.smooth(0.04, 0.34, k);
          skullInt.visible = zoomIn > 0.35;
          subj.group.visible = zoomIn < 0.82;
          lights.keyLight.intensity = 2.2 - zoomIn * 1.8;
          lights.hemi.intensity = 0.65 - zoomIn * 0.45;

          const flicker = Math.sin(t * 36) > 0.1 ? 1.0 : 0.22;
          liveMat.emissiveIntensity = 0.85 * flicker;
          sparks.forEach((sp) => {
            sp.visible = Math.sin(t * 28 + sp.userData.ph) > 0.25;
            sp.position.set(sp.userData.bx, sp.userData.by, sp.userData.bz);
          });

          camera.position.set(0, 1.56, 1.85 - zoomIn * 1.05);
          camera.lookAt(0, 1.56, 0);
          updateLens(t, k);
        }
      };
    }
  });

  // #5 (5.5s) — Hook Beat 6 Reverse Rewind Match-Cut: Tua ngược 264 H -> 000 H về Ngày 1 sáng sạch cùng S-264
  KAZ.shot({
    ...V.mkShotConfig(META72[5]),
    setup(K) {
      const T = K.THREE;
      const { scene, lights } = V.setupDecayRoom(K, { day: 1, deskZ: 1.05 });
      const camera = K.camera(36);
      const updateLens = V.attachFilmLens(K, scene, camera, { day: 1 });

      const rewindClock = new T.Group();
      rewindClock.position.set(0, 1.48, 1.55);
      const { tex, cv, ctx } = V.mkPanelTex(512, 512, () => {});
      rewindClock.add(new T.Mesh(new T.CircleGeometry(0.65, 32), new T.MeshBasicMaterial({ map: tex })));
      const revHandPivot = new T.Group();
      revHandPivot.position.z = 0.03;
      revHandPivot.add(V.celBox(K, 0.04, 0.48, 0.03, 0xf8fafc, { y: 0.18 }));
      rewindClock.add(revHandPivot);
      scene.add(rewindClock);

      const subj = V.mkDecaySubject(K, { day: 1 });
      subj.group.position.set(0, 0, 0.25);
      subj.drawFace({ eyeOpen: 1.0, pupilR: 13.0, t: 0 });
      scene.add(subj.group);

      return {
        scene, camera,
        update(t, k) {
          const isRewind = k < 0.54;
          rewindClock.visible = isRewind;
          lights.hemi.intensity = isRewind ? 0.35 : 1.42;
          lights.keyLight.intensity = isRewind ? 0.9 : 2.25;

          if (isRewind) {
            const p = k / 0.54;
            const hr = Math.max(0, Math.round(264 * (1 - p)));
            ctx.fillStyle = '#090f1d'; ctx.beginPath(); ctx.arc(256, 256, 240, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = hr > 0 ? '#ef4444' : '#38bdf8'; ctx.lineWidth = 14; ctx.stroke();
            ctx.fillStyle = hr > 0 ? '#fb7185' : '#38bdf8';
            ctx.font = '900 54px monospace'; ctx.textAlign = 'center';
            ctx.fillText(`${String(hr).padStart(3, '0')} H`, 256, 372);
            tex.needsUpdate = true;
            revHandPivot.rotation.z = p * Math.PI * 10;
            camera.position.set(0, 1.48, 3.05 - p * 0.25);
            camera.lookAt(0, 1.48, 1.55);
          } else {
            const pull = V.smooth(0.54, 0.95, k);
            subj.drawFace({ eyeOpen: 1.0, pupilR: 13.0, t });
            camera.position.set(-0.35 * pull, 1.48, 2.38 + pull * 0.32);
            camera.lookAt(0, 1.34, 0.25);
          }
          updateLens(t, k);
        }
      };
    }
  });
})();
