(async () => { const T = __toomany, H = T.H, me = H.me, cam = H.view, G = T.ghost, S = T.spook, out = [], k = new URLSearchParams(location.search).get('gh');
  const go = (n, dt = 0.05) => { for (let i = 0; i < n; i++) { H.advance(dt); } }, shot = (f = 1) => { const o = cam.fov; cam.fov = f * o; H.advance(0.001); H.live.length = 0; H.live.push(S.sc); H.draw(); H.draw(); H.draw(); cam.fov = o; out.push(H.renderer.domElement.toDataURL('image/jpeg', 0.94)); };
  const see = (x, y, yaw, pitch = 0) => { me.x = x; me.y = y; me.z = H.floorZ(x, y); me.vx = me.vy = 0; me.glide = null; me.still = true; cam.yaw = yaw; cam.pitch = pitch; };
  const c = k[0] === 'c', b = k[0] === 'b', bend = (nod, roll, turn = 0) => { const b = S.body.at; b.neck.rotation.set(nod * 0.5, turn * 0.4, roll * 0.5); b.head.rotation.set(nod * 0.5, turn * 0.6, roll * 0.5); S.g.updateMatrixWorld(true); };
  see(0, -7, 0, -0.05); go(4);
  if (k === 'a0') { S.put(-1.2, -2.45, 0, Math.PI - 0.2, 1); see(0, -7, -0.235, -0.09); shot(0.38); }
  if (k === 'b0') { S.put(0.15, -3.0, 0, Math.PI, 1); bend(0.55, 0.30); see(0, -7, 0.035, -0.14); shot(0.40); }
  if (c) { S.put(1.15, -2.75, 0, Math.PI + 0.25, 0); bend(0, 0.30); see(0, -7, 0.28, -0.10); shot(0.40); }
  see(0, -7, 0, 0.0); const near = (d, x, dz, a = 0) => { T.face(d); S.put(x, -7 + d, me.z + 1.65 - dz, Math.PI + a, c ? 0 : 2); };
  if (k === 'a1') { near(0.44, 0, 1.53); bend(0, 0.10); shot(0.56); } if (k === 'b1') { near(0.50, -0.03, 1.515); bend(-0.12, 0.40); shot(0.58); } if (c) { near(0.48, 0.03, 1.535); bend(0, 0.33); shot(0.56); } return out; })()
