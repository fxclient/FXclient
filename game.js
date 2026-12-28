var m, aE, aF, aG, aH, aI, aJ, aK, aL, aM, aN, aO, aP, aQ, aR, aS, aT, aU, aV, aW, aX, aY, aZ, aa, ab, ac, ad, ae, af, ag, ah, ai, aj, ak, al, am, an, ao, ap, aq, ar, at, au, av, aw, ax, ay, i, az, b0, b1, b2, b3, b4, b5, b6, b7, b8, b9, bA, bB, bC,
	bD, bE, bF, bG, bH, bI, bJ, bK, bL, bM, bN, bO, bP, bQ, bR, bS, bT, bU, bV, bW, u, bX, bY, bZ, ba, bb, bc, bd, be, bf, bg, bh, bi, bj, bk, a1, bl, bm, bn, p, bo, bp, bq, br, bs, bt, bu, bv, bw, bx, by, bz, c0, c1, gb, gc, gd, ge, gf, gg, gh, gi,
	gj, gk, gl, gm, gn, j3, jS, jT, aDY, mk, ku, a6N, zr, a2q, aIA, a9h, a9i, S = ["div", "100%", "absolute", "⬅️ ", "none", "canvas", "0.75em", "inherit", "<br>", "center", "0.8em", "rgb(", "auto", "rgba(", "hidden", "span", "flex", "   ", "50%",
		"click", "1em", "0.5em", "email", "Data", " / ", "territorial.io", "pre", "pointer", "password", "input",
		"iVBORw0KGgoAAAANSUhEUgAAADAAAAAKAQMAAADILU8PAAAABlBMVEUAAAD///+l2Z/dAAAAOklEQVQI12P48efPH5v/DEDyT81/hjMHDhxIkWA4AqV+/PgBpf5JgOWA1B0gdUyC4cefA3+A1AcwBQAlGyu1reW1ZgAAAABJRU5ErkJggg==", "0.4em", "undefined", "nowrap", "middle", "fixed",
		"break-word", "bold", "Zombie", "Player ", "Escape", "1v1", "0.6em", "underline", "text", "scroll", "inline-block", "function", "button", "Value", "Enter", "Battle Royale", "20%", "1.5em", "0.0em 0.9em", "' target='_blank'>", "🔄 Reload",
		"zombie", "translateX(-50%)", "translate(-50%, -50%)", "string", "round", "rgba(0,0,0,0.8)", "pre-wrap", "oneVsOne", "number", "noFullSending", "mouseover", "mouseout", "mouseleave", "left", "keydown", "https://", "game.territorial.io",
		"focus", "ellipsis", "blur", "battleRoyale", "aria-label", "_blank", "Team", "Space", "Redacted ", "No Full-Sending", "<a href='", "</a>", "100,100,100", "1.3em", "1.2em", "1.0em", "0px", "0.3em", "0.2em", " voted with ", "  • ", "   Gold: ",
		"✅ OK", "⚠️ ", "wheel", "userIcon", "true", "touchstart", "top", "tls7", "system-ui", "style", "right", "rgba(140,10,10,0.75)", "rgba(100,0,0,0.8)", "rgba(10,140,10,0.75)", "rgba(0,100,0,0.8)", "rgba(0,", "rgb(10,220,10)", "repeat(", "px ",
		"pointerdown", "placeholder", "orange", "mousemove", "long", "logo", "loading", "italic ", "https://territorial.io/", "grid", "file", "error", "en-US", "dotted", "data:image/png;base64,", "crown", "contextmenu", "column", "clock",
		"break-all", "border-box", "blur(4px)", "block", "arraybuffer", "aria-pressed", "arena", "account", "accept", "^[0-9]+$", "[Redacted Message]", "Seed", "Report", "Reload", "Patreon", "Mare Nostrum", "Interest", "Gold Seizure", "GET", "Bot ",
		"Back", "Audit Log", "Arial Black, system-ui", "30%", "255,255,255", "1px 1px 0 lightgray", "1px -1px 0 lightgray,", "1 Minute", "1 Hour", "1 Day", "0em", "000", "0.4em 0em", "0,0,0", "/wiki/transactions", "/wiki/clans", "/privacy",
		"/log/?r=", ". Duration: x", "-1px 1px 0 lightgray,", "-1px -1px 0 lightgray,", ",0,0.85)", ", 1fr)", " solid white;}", " Rank: ", " / 180", " / 160", " -> "
	];

function a() {
	var b, c;

	function r() {
		(b = new WebSocket("wss://territorial.io/s52/")).onopen = a4, b.onclose = function() {
			a5()
		}
	}

	function a4() {
		if (b && b.readyState === b.OPEN) {
			var j = new a7;
			j.a8(1608), j.a9(1, 0), j.a9(6, 7), j.a9(2, a1 ? a1.id : 3), j.a9(1, m.aA ? 1 : 0), j.a9(1, m.aB ? 1 : 0), j.a9(1, m ? m.n : 0);
			for (var aC = 0; aC < c.length && aC < 228; aC++) j.a9(7, c.charCodeAt(aC) % 128);
			b.send(j.aD), a5()
		}
	}

	function a5() {
		b && (b.onclose = null, b.onopen = null, b = null)
	}
	window.addEventListener("error", function d(e) {
		c = "";
		try {
			var f = function(e) {
				if (!e.error) return 0;
				var stack = e.error.stack;
				if (!stack || !stack.length) return 0;
				for (var match, a6 = new RegExp(":([0-9]+):([0-9]+)", "g"), result = []; null !== (match = a6.exec(stack));) result.push(parseInt(match[1], 10)), result.push(parseInt(match[2], 10));
				return result.length ? result.join(" ") : 0
			}(e);
			return 0 === f || e.lineno <= 3 ? void console.log("Error: External Code | " + f) : (window.removeEventListener("error", d), c = e.lineno + " " + e.colno + "|" + f, __fx.reportError(e, c), alert("Error:\n" + e.filename + " " + e
				.lineno + " " + e.colno + " " + e.message))
		} catch (e) {
			c = "SE|" + c + "|" + e, console.log(c), alert(c)
		}
		r()
	})
}

function c2(c3) {
	m && !c3 || (c5(), bO = new c6, bN = new c7, bD = new c8, bE = new c9, aE = new cA, bA = new cB, bI = new cC, bJ = new cD, aF = new cE, aG = new cF, aH = new cG, aI = new cH, aJ = new cI, aK = new cJ, aL = new cK, aM = new cL, aN = new cM, aO =
		new cN, aP = new cO, aQ = new cP, aR = new cQ, aS = new cR, aT = new cS, aU = new cT, aV = new cU, aW = new cV, aX = new cW, aY = new cX, aZ = new cY, aa = new cZ, ab = new ca, ac = new cb, ad = new cc, al = new cd, am = new ce, ao =
		new cf, an = new cg, ae = new ch, af = new ci, ai = new cj, ag = new ck, ah = new cl, aj = new cm, b0 = new cn, ak = new co, aq = new cp, ar = new cq, at = new cr, b1 = new cs, az = new ct, ap = new cu, au = new cv, av = new cw, aw =
		new cx, i = new cy, ax = new cz, ay = new d0, b2 = new d1, b3 = new d2, b4 = new d3, b5 = new d4, b6 = new d5, b7 = new d6, b8 = new d7, b9 = new d8, bB = new d9, bC = new dA, bF = new dB, bG = new a7, bH = new dC, bK = new dD, bL =
		new dE, bM = new dF, bP = new dG, bQ = new dH, bR = new dI, bS = new dJ, bT = new dK, bU = new dL, bV = new dM, bW = new dN, u = new dO, bX = new dP, a1 = new dQ, m = new dR, bl = new dS, bm = new dT, bj = new dU, bk = new dV, bd =
		new dW, be = new dX, bY = new dY, bZ = new dZ, bg = new da, bh = new db, bi = new dc, bn = new dd, bf = new de, p = new df, bo = new dg, bp = new dh, bq = new di, bs = new dj, bt = new dk, bu = new dl, bv = new dm, bw = new dn, bx =
		new dp, by = new dq, bz = new dr, c0 = new ds, c1 = new dt, m.dv(), a1.dv(), i.dw(), bm.dv(), bA.dv(), bA.dx(), (ba = new dy).dv(), bD.dv(), bY.dv(), b1.dv(), bI.dv(), bJ.dv(), bV.dv(), u.dv(), bb = new dz, i.dv(), bi.dv(), bf.dv(), bZ
		.dv(), bc = new e0, az.dv(), af.e1(), bX.dv(), aq.dv(), ab.dv(), aU.dv(), aj.dv(), bM.dv(), ac.dv(), bi.e2 = !0, setTimeout(function() {
			bV.a8(2, 14071)
		}, 0), u.v(5, 5), bL.e3() || a1.a2.e4(), i.e5(), m.n = 1)
}

function dR() {
	this.e6 = 2, this.e7 = 1782, this.e8 = 0;
	this.rVersion = 28, this.eC = "14 Dec 2026", this.eD = 0, this.eE = 2, this.dv = function() {
		this.o = "2.17.20", this.eC = this.eC + " [" + this.o + "]", this.hostname = window.location.hostname.toLowerCase(), this.aA = 0 <= this.hostname.indexOf("territorial.io"), this.eG = 0 <= this.hostname.indexOf("github.io"), this.eH = 0 <=
			this.hostname.indexOf("game.territorial.io"), this.aB = function() {
				try {
					return window.self !== window.top
				} catch (e) {
					return !0
				}
			}(), this.eJ = (new Date).getTime() % 1048576, console.log("hostname: [" + this.hostname + "] validHostname: " + +this.aA + " validMod: " + +this.eG)
	}, this.n = 0
}

function eK() {
	var eL = [L(0), L(1), L(2), L(3), L(4), L(5), L(6)],
		eM = [100, 60, 30, 15, 6, 1],
		eN = [
			[0, 0, 0, 0, 0],
			[0, 1, 1, 1, 1],
			[1, 2, 1, 1, 1],
			[1, 3, 2, 1, 2],
			[1, 4, 2, 2, 3],
			[1, 4, 3, 3, 4],
			[1, 5, 3, 3, 5]
		],
		eO = [" 👢 kicked ", " 🔇 muted ", " ✂️ redacted the username of ", " deducted x from ", " seized x from ", " 🚩 reported "],
		eQ = [".", ". Duration: x", ". Duration: x", ".", ".", ". Reason: x"];
	this.eR = [
		["", "", ""],
		["20 Seconds", "1 Minute", "5 Minutes", "1 Hour", "1 Day"],
		["1 Minute", "1 Hour", "1 Day"],
		["0.1 Elo Points", "0.2 Elo Points", "0.3 Elo Points"],
		["0.5 Gold", "1 Gold", "2 Gold", "5 Gold", "10 Gold"],
		["Offensive Name", "Hate Speech", "Cheater", "False Reporter", "Block Account", "Ban IP", "Gold Seizure", "Remove Punishments", "Report", "Vouch"]
	], this.eS = function(id, eT, eU) {
		eT = this.eV(eT);
		return +(eN[eT][id] > eU)
	}, this.eV = function(eT) {
		for (var aC = 0; aC < eM.length; aC++)
			if (eM[aC] <= eT) return aC;
		return eM.length
	}, this.eW = function(eT) {
		return eL[this.eV(eT)]
	}, this.eX = function(id, eY) {
		return eO[id].replace(new RegExp("x", "g"), eY)
	}, this.eZ = function(id, eY) {
		return eQ[id].replace(new RegExp("x", "g"), eY)
	}, this.ea = function(id, eb) {
		return this.eR[5][id]
	}
}

function dP() {
	this.ec = new ed, this.ee = new ef, this.turnstile = new eg, this.dv = function() {
		a1.a2.eh(), this.turnstile.dv()
	}, this.ei = function() {
		return bm.buffer.data[160].value
	}
}

function ed() {
	var ej = 12e3;
	this.show = function(ek) {
		return !ek && !bX.ei() && (0 === a1.id ? bX.ee.show() : !(bi.el < ej) && (ek = 1 === a1.id ? 72e4 : 108e4, ej = bi.el + ek, 2 === m.e6) && a1.a2.en(Math.floor(ek)))
	}
}

function ef() {
	var eo = null,
		ej = 2e4,
		ep = 0;
	this.eq = function() {
		bi.el < ej || (ej = bi.el + 1e4, 0 !== a1.id) || eo || bX.ei() || (b1.z.er(0) ? __fx.settings.hidePropagandaPopup || __fx.customLobby.isActive() || b1.es.et(5) : ej = bi.el + 1e3)
	}, this.eu = function(ev) {
		eo = ev
	}, this.show = function() {
		return !(!eo || bi.el < ep) && (__fx.settings.hidePropagandaPopup || __fx.customLobby.isActive() ? void 0 : (ep = bi.el + 6e4, (new ew).show(eo.ex, eo.colors, eo.id), !(eo = null)))
	}
}

function eg() {
	this.ey = 0;
	var f1, ez = null,
		f0 = 0,
		f2 = "",
		f3 = 0,
		f4 = null,
		f5 = -1,
		f6 = -1,
		f7 = 0;

	function fH() {
		if (null !== f4 && null !== ez) {
			f0 = 0;
			try {
				window.turnstile.remove(ez), f4.remove()
			} catch (e) {
				console.log("turnstile remove failed " + e)
			}
			ez = f4 = null
		}
	}

	function fB(fL) {
		return "" !== f2 && f3 + 1e3 * (300 - fL) > performance.now()
	}
	this.dv = function() {
		var f9;
		m.e8 || !m.aA && !m.eG ? (console.log("turnstile cannot be loaded"), this.ey = -1) : ((f9 = document.createElement("script")).src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit", f9.async = !0, f9.onload =
			function() {
				bX.turnstile.ey = 1, console.log("turnstile onload"), bX.turnstile.fA()
			}, f9.onerror = function() {
				bX.turnstile.ey = -1, console.log("turnstile onerror")
			}, document.head.appendChild(f9))
	}, this.fA = function() {
		var em;
		return !(1 !== this.ey || (window.turnstile ? f0 ? (console.log("turnstile error 246"), 1) : fB(30) || (em = performance.now()) < f7 && f5 === bJ.fC.fD(bm.buffer.data[105].value, 5) && f6 === aa.fE || (f2 = "", f0 = 1, f1 = em, (f4 =
			document.createElement("div")).style.position = "fixed", f4.style.left = "0", f4.style.top = "0", f4.style.zIndex = "100", document.body.appendChild(f4), console.log("turnstile render"), ez = window.turnstile.render(
			f4, {
				sitekey: "0x4AAAAAAEI8HZoG8nJMzxt1",
				action: "enter_lobby",
				appearance: "interaction-only",
				callback: function(fF) {
					console.log("turnstile success " + Math.floor(performance.now() - f1)), f2 = fF, f3 = performance.now(), bX.turnstile.fG(), fH()
				},
				"expired-callback": function() {
					fH(), console.log("turnstile expired " + Math.floor(performance.now() - f1))
				},
				"error-callback": function() {
					fH(), console.log("turnstile callback error " + Math.floor(performance.now() - f1)), bX.turnstile.ey = -1
				}
			}), 0) : (console.log("turnstile error 245"), 1)))
	}, this.close = function() {
		fH()
	}, this.fG = function() {
		fB(8) && bq.fI && b1.z.er(b1.z.fJ) && (f7 = performance.now() + 36e5 - 1e4, f5 = bJ.fC.fD(bm.buffer.data[105].value, 5), f6 = aa.fE, b1.es.fK(f2), f2 = "", console.log("sendTokenToLobby success"))
	}
}

function cg() {
	this.fM = new fN
}

function fN() {
	this.fO = function(fP) {
		var fS;
		return bV.fQ(bV.fR) && aE.data.passableMountains && (fS = ad.fT(fP), this.fU(aE.fV, fS) || this.fW(aE.fV, fS)) && 0 !== (fS = function(fr) {
			for (var fs = bP.ft(fr), fu = bP.fv(fr), max = Math.max(bV.fw, bV.fx) - 2, fy = max * max, fz = !1, g0 = 0, g1 = 0; g1 < max; g1++) {
				var g2, fX = function(fs, fu, g1) {
					for (var aC = 0; aC <= g1; aC++)
						for (var g4 = -1; g4 < 2; g4 += 2)
							for (var g5 = -1; g5 < 2; g5 += 2)
								for (var ev = 0; ev < 2; ev++) {
									var fP = function(fs, fu) {
										if (bP.g7(fs, fu)) {
											fs = bP.g8(fs, fu), fu = bP.fb(fs);
											if (ad.fg(fu) && ad.g9(fu)) return fs
										}
										return 0
									}(fs + ev * g4 * aC + (1 - ev) * g5 * g1, fu + ev * g5 * g1 + (1 - ev) * g4 * aC);
									if (fP) return fP
								}
					return 0
				}(fs, fu, g1);
				fX && (g2 = bP.g3(fs, fu, fX)) < fy && (g0 = fX, fy = g2, fz || (fz = !0, max = Math.floor(Math.sqrt(g2)) + 1))
			}
			return g0
		}(bP.fZ(fP))) && (fP = bP.fb(fS), ad.fc(fP) || (fP = ad.fd(fP)) !== aE.fV && bw.fe(fP, aE.fV)) ? fS : 0
	}, this.ff = function(player, fX) {
		fX = bP.fb(fX);
		if (ad.fg(fX)) {
			if (ad.fc(fX)) bR.fh[0] = aE.fi;
			else if (ad.fd(fX) !== bR.fh[0]) return !1;
			for (var fj = function(fP) {
					var fn = ad.fn,
						fj = [];
					loop: for (var fo = 3; 0 <= fo; fo--) {
						var fp = fP + fn[fo];
						if (ad.fq(fp)) {
							for (var id = ad.fT(fp), aC = 0; aC < fj.length; aC++)
								if (id === fj[aC]) continue loop;
							bR.fm[fj.length] = fp, fj.push(id)
						}
					}
					return fj
				}(fX), fl = fj.length, aC = 0; aC < fl; aC++)
				if (this.fU(player, fj[aC]) || this.fW(player, fj[aC])) return bR.fm[0] = bR.fm[aC], !0
		}
		return !1
	}, this.fU = function(player, fS) {
		for (var gA = ah.gA[player], fl = gA.length, gB = Math.max(bO.gC(fl, 12), 1), fn = ad.fn, aC = 0; aC < fl; aC += gB)
			for (var fa = gA[aC], fo = 3; 0 <= fo; fo--) {
				var fp = fa + fn[fo];
				if (ad.fq(fp) && fS === ad.fT(fp)) return !0
			}
		return !1
	}, this.fW = function(player, fS) {
		for (var gA = ah.gA[player], fl = gA.length, fn = ad.fn, aC = 0; aC < fl; aC++)
			for (var fa = gA[aC], fo = 3; 0 <= fo; fo--) {
				var fp = fa + fn[fo];
				if (ad.fq(fp) && fS === ad.fT(fp)) return !0
			}
		return !1
	}
}

function dI() {
	this.h = new Array(4), this.gF = new Uint16Array(2), this.gG = new Uint16Array(2), this.gH = new Int32Array(2), this.gI = new Uint32Array(2), this.gJ = new Uint32Array(2), this.gK = new Uint8Array(4), this.gL = new Uint8Array(4), this.fm =
		new Uint32Array(4), this.gM = new Uint32Array(5), this.fh = new Uint32Array(8), this.gN = new Uint32Array(8), this.gO = new Uint16Array(16), this.gP = new Uint16Array(512), this.gQ = new Uint16Array(512), this.gR = new Uint16Array(512), this
		.gS = new Uint16Array(0), this.dv = function() {
			var fl = bV.fw * bV.fx;
			this.gS.length !== fl && (this.gS = new Uint16Array(fl))
		}, this.gT = function(h, gU) {
			return h[0] = gU, h
		}, this.gV = function(h, gU, gW) {
			return h[0] = gU, h[1] = gW, h
		}, this.gX = function(h, gU, gW, gY) {
			return h[0] = gU, h[1] = gW, h[2] = gY, h
		}, this.gZ = function(h, gU, gW, gY, ga) {
			return h[0] = gU, h[1] = gW, h[2] = gY, h[3] = ga, h
		}
}

function go() {
	gh = 0, gi = 2048, gj = new Uint32Array(4 * gi), gk = 0, gl = new Uint32Array(gi), gm = new Uint8Array(bV.fw * bV.fx)
}

function gp(player) {
	gc = player, gn = !1, gq(), gr();
	for (var aC = ae.gs(gc) - 1; 0 <= aC; aC--) gb = aC, gt();
	gn && gu()
}

function gu() {
	bw.gv(), bw.gw()
}

function gt() {
	gg = ae.gx(gc, gb), gd = ae.gy(gc, gb), ge = ae.gz(gc, gb), h0(), (0 !== gh && (h2(), h3()) ? h4 : h1)()
}

function h3() {
	if (!((gf = bO.gC(gd, gh)) > aE.h5)) {
		if (!ge) return !1;
		var h6 = gh * (1 + aE.h5);
		gd += bD.h7.h8(gc, h6 - gd), gf = bO.gC(gd, gh)
	}
	return !0
}

function h2() {
	for (var aC = gh - 1; 0 <= aC; aC--) gm[bO.gC(gj[aC], 4)] = 0
}

function h1() {
	1 === ae.gs(gc) && aG.h9(gc);
	var em = bD.h7.hA(gc, gd);
	bg.hB(gc, gd - em, 12), ae.hC(gc, gb)
}

function gq() {
	for (var player = gc, hD = ah.hD, fl = Math.min(hD[player].length, gi), hE = 0, hF = gl, aC = fl - 1; 0 <= aC; aC--) hF[hE++] = hD[player][aC];
	gk = hE
}

function gr() {
	for (var aC = ah.hD[gc].length - 1; 0 <= aC; aC--) ad.fg(ah.hD[gc][aC]) && ad.hG(ah.hD[gc][aC], gc);
	ah.hD[gc] = []
}

function h0() {
	gh = 0, (gg === aE.fi ? hH : hI)()
}

function hI() {
	for (var hJ, hK, aC, fn = ad.fn, fo = 3; 0 <= fo; fo--)
		for (aC = gk - 1; 0 <= aC; aC--) hJ = gl[aC] + fn[fo], hK = bO.gC(hJ, 4), 0 === gm[hK] && ad.hL(hJ) && ad.fd(hJ) === gg && (gm[hK] = 1, gj[gh++] = hJ)
}

function hH() {
	for (var hJ, hK, aC, fn = ad.fn, fo = 3; 0 <= fo; fo--)
		for (aC = gk - 1; 0 <= aC; aC--) hJ = gl[aC] + fn[fo], hK = bO.gC(hJ, 4), 0 === gm[hK] && ad.fc(hJ) && (gm[hK] = 1, gj[gh++] = hJ)
}

function h4() {
	hM() ? (hN(), gg !== aE.fi && hO()) : h1()
}

function hO() {
	bw.hP(), bw.hQ(ah.hR[gg]), bw.hQ(ah.hS[gg]), bV.fQ(bV.fR) && bw.hQ(ah.gA[gg]), bw.hT(ah.hD[gg]), bw.hU(ah.hS[gg]), bw.hU(ah.gA[gg]), bw.hV(), bw.hW()
}

function hN() {
	gn = !0, ae.hX(gc, gb, gd), ae.hY(gc, gb), ah.hZ[gc] += gh, bw.ha(), hb()
}

function hM() {
	return (gg === aE.fi ? hc : hd)()
}

function hd() {
	var he = gh * aE.h5,
		hf = hg(),
		hh = hi(),
		hf = he + 2 * hf + hh,
		hk = gf * gh;
	return hf < hk ? (gd -= hf, bg.hB(gc, hf, 13), hl(hf - he, hh), !0) : ge && 0 === hh ? (gd -= hk, hk += bD.h7.h8(gc, hf - hk + 1), bg.hB(gc, hk, 13), hl(hk - he, 0), !0) : (gd -= hk, bg.hB(gc, hk, 13), hl(hk - he, hh), !1)
}

function hl(hk, hh) {
	if (0 < hh) {
		if (hk <= hh) return bg.hB(gg, hk, 13), void ae.hm(gg, gc, hh - hk);
		ae.hm(gg, gc, 0), hk -= hh
	}
	hk = bO.gC(hk, 2), hk = Math.min(ah.hn[gg], hk), bg.hB(gg, hk, 13), ah.hn[gg] -= hk
}

function hi() {
	return ae.ho(gg, gc)
}

function hg() {
	return bO.gC(gh * ah.hn[gg], 1 + bO.gC(10 * ah.hZ[gg], 16))
}

function hc() {
	var hp = gh * aE.h5;
	return gd -= hp, bg.hB(gc, hp, 13), !0
}

function hb() {
	for (var aC = gh - 1; 0 <= aC; aC--) ah.hD[gc].push(gj[aC]), ah.hR[gc].push(gj[aC]), ad.hG(gj[aC], gc)
}

function dN() {
	var hq = 0,
		hr = 0;
	this.hs = function(fs, fu) {
		hq = fs, hr = fu
	}, this.ht = function(code) {
		var i1, i3, fX;
		aE.hu || aE.hv || aN.hw || (bD.h7.hx(0) || bD.h7.hx(1)) && bD.h7.hy(aE.fV) && (aS.hz(hq, hr) ? aS.i0 = !1 : aQ.hz(hq, hr) || (i1 = bP.i2(hq), i3 = bP.i4(hr), fX = bP.g8(i1, i3), bP.i5(i1, i3) && (0 === code ? function(fX) {
			var iA, fP, fa;
			aE.iB ? -1 !== (iA = bv.iC(fX)) && bB.iD.iE(fX) : (fP = bP.fb(fX), ad.fq(fP) ? (iA = an.fM.fO(fP)) && (fa = bP.fb(iA), fa = ad.fc(fa) ? aE.fi : ad.fd(fa), bB.iD.iG(aS.iH(), iA, fa)) : (iA = bv.iI(fX)) < 0 || (fP = bP
				.fb(iA), ad.fc(fP) ? bw.iJ(aE.fV) ? bB.iD.iK(aS.iH(), aE.fi) : ae.gs(aE.fV) && b2.iL(aE.fi, aS.iH()) : (fa = ad.fd(fP), bw.fe(fa, aE.fV) && (bw.iM(aE.fV, fa) ? bB.iD.iK(aS.iH(), fa) : ae.gs(aE.fV) && b2.iL(
					fa, aS.iH())))))
		}(fX) : 1 === code ? function(fX) {
			bQ.iN.iO(aE.fV, fX) && bB.iD.iP(aS.iH(), bR.gN[7])
		}(fX) : 2 === code ? function(fX) {
			bQ.iQ.iR(aE.fV, fX) && bQ.iQ.iS(aS.iH())
		}(fX) : 3 === code && function(fX) {
			var player = aE.fV;
			player = ad.iT(bP.fb(fX)) ? bQ.iN.iU(player, fX) : bQ.iN.iO(player, fX);
			player && bB.iD.iP(aS.iH(), bR.gN[7])
		}(fX))))
	}, this.iV = function() {
		if (!(aE.hu || aE.hv || aN.hw) && bD.h7.hx(1)) {
			var hJ = aE.fV;
			if (bD.h7.hy(hJ)) {
				var fl = ae.gs(hJ);
				if (fl < 1) ! function() {
					var hJ = aE.fV;
					if (bw.iJ(hJ)) bB.iD.iK(aS.iH(), aE.fi);
					else
						for (var fn = ad.fn, hR = ah.hR, fl = hR[hJ].length, ih = Math.floor(Math.random() * fl), aC = 0; aC < fl; aC++)
							for (var ii = 3; 0 <= ii; ii--) {
								var ij = hR[hJ][(aC + ih) % fl] + fn[ii];
								if (ad.hL(ij)) {
									ij = ad.fd(ij);
									if (ij !== hJ && (!aE.il || bw.fe(hJ, ij))) return bB.iD.iK(aS.iH(), ij)
								}
							}
				}();
				else {
					for (var iX = 0, iY = ae.gy(hJ, 0), aC = 1; aC < fl; aC++) {
						var iZ = ae.gy(hJ, aC);
						iZ < iY && (iY = iZ, iX = aC)
					}
					bB.iD.iK(aS.iH(), ae.gx(hJ, iX))
				}
			}
		}
	}, this.ia = function() {
		if (!(aE.hu || aE.hv || aN.hw) && bD.h7.hy(aE.fV) && bD.h7.hx(1)) return ax.ib ? ax.ic(aE.fV) ? void bB.iD.ie(1) : void 0 : void(ax.ig(aE.fV) && bB.iD.ia())
	}
}

function im(io, size, ip, iq, font) {
	var aC, it = .2,
		canvas = document.createElement("canvas"),
		iu = canvas.getContext("2d", {
			alpha: !1
		});
	for (canvas.width = io, canvas.height = io, iu.font = size + font, iu.textAlign = "center", iu.textBaseline = "middle", iu.fillStyle = "red", aC = 0; aC < ip.length; aC++) iu.fillText(ip[aC], .5 * io, .5 * io);
	return -1 < (canvas = function(ir) {
		var aC, eT, fo = ir.data;
		for (aC = fo.length - 4; 0 <= aC; aC -= 4)
			if (eT = fo[aC], iq <= eT) return Math.floor(aC / (4 * io));
		return -1
	}(iu.getImageData(0, 0, io, io))) && (it = (canvas - .5 * io + .1 * size) / size), Math.max(it, 0)
}

function dG() {
	this.iw = new Int16Array(4), this.ix = new Int16Array(4), this.iy = null, this.dv = function() {
		var aC;
		for (this.iw[0] = -bV.fw, this.iw[1] = 1, this.iw[2] = bV.fw, this.iw[3] = -1, this.iy = new Int16Array([-bV.fw, 1 - bV.fw, 1, bV.fw + 1, bV.fw, bV.fw - 1, -1, -bV.fw - 1]), aC = 0; aC < 4; aC++) this.ix[aC] = 4 * this.iw[aC]
	}, this.iz = function() {
		return bO.j0(Math.floor(.15 * (1 + .25 * a1.a2.j1()) * i.j2 / j3), 4, 128)
	}, this.j4 = function(fP, id) {
		for (var j5 = this.ix, aC = 0; aC < 4; aC++) {
			var fa = fP + j5[aC];
			if (ad.iT(fa) && ad.fT(fa) === id) return !0
		}
		return !1
	}, this.j6 = function(player, fP) {
		return !ad.fc(fP) && player === ad.fd(fP)
	}, this.g3 = function(i1, i3, fX) {
		return (i1 -= this.ft(fX)) * i1 + (i3 -= this.fv(fX)) * i3
	}, this.j7 = function(j8, j9, jA) {
		j8 = this.jC(j8) - this.jD(jA), j9 = this.jF(j9) - this.jG(jA);
		return Math.sqrt(j8 * j8 + j9 * j9)
	}, this.jH = function(jI, jJ) {
		var jB = this.ft(jI) - this.ft(jJ),
			jI = this.fv(jI) - this.fv(jJ);
		return ~~Math.sqrt(jB * jB + jI * jI + .5)
	}, this.jK = function(jI, jJ) {
		var jB = this.ft(jI) - this.ft(jJ),
			jI = this.fv(jI) - this.fv(jJ);
		return jB * jB + jI * jI
	}, this.jL = function(jM, jN, jO, jP) {
		return (jM -= jO) * jM + (jN -= jP) * jN
	}, this.jQ = function(hJ, jR) {
		return bO.gC(jR * ah.hn[hJ], 1e3)
	}, this.jC = function(j8) {
		return 16 * (j8 + jS) / j3
	}, this.jF = function(j9) {
		return 16 * (j9 + jT) / j3
	}, this.jU = function(fo) {
		return 16 * fo / j3
	}, this.i2 = function(j8) {
		return Math.floor((j8 + jS) / j3)
	}, this.i4 = function(j9) {
		return Math.floor((j9 + jT) / j3)
	}, this.i5 = function(i1, i3) {
		return 1 <= i1 && 1 <= i3 && i1 < bV.fw - 1 && i3 < bV.fx - 1
	}, this.ft = function(fX) {
		return fX % bV.fw
	}, this.fv = function(fX) {
		return bO.gC(fX, bV.fw)
	}, this.g8 = function(i1, i3) {
		return i3 * bV.fw + i1
	}, this.jV = function(i1, i3) {
		return 4 * this.g8(i1, i3)
	}, this.jW = function(fX) {
		return this.g7(this.ft(fX), this.fv(fX))
	}, this.g7 = function(i1, i3) {
		return 0 < i1 && i1 < bV.fw - 1 && 0 < i3 && i3 < bV.fx - 1
	}, this.fb = function(fX) {
		return fX << 2
	}, this.fZ = function(fP) {
		return fP >> 2
	}, this.jX = function(fX) {
		return bV.fw * this.fv(fX) * 256 + (this.ft(fX) << 4)
	}, this.jY = function(fX) {
		return this.jX(fX) + 8 + (bV.fw << 7)
	}, this.jZ = function(jA) {
		return bV.fw * (this.jG(jA) >> 4) + (this.jD(jA) >> 4)
	}, this.ja = function(jA) {
		var jA = this.jZ(jA),
			shift = bQ.jb.shift,
			j = bQ.jb.jc;
		return (this.ft(jA) >> shift) + j * (this.fv(jA) >> shift)
	}, this.jD = function(jA) {
		return jA % (bV.fw << 4)
	}, this.jG = function(jA) {
		return bO.gC(jA, bV.fw << 4)
	}, this.jd = function(fX, ii) {
		return fX + this.iw[ii]
	}, this.je = function(fP, ii) {
		return fP + this.ix[ii]
	}, this.jf = function(jI, jJ) {
		var jB = this.ft(jJ) - this.ft(jI),
			jJ = this.fv(jJ) - this.fv(jI);
		return Math.abs(jB) >= Math.abs(jJ) ? 1 + 2 * (jB < 0) : 2 * (0 < jJ)
	}, this.jg = function(player) {
		return this.g8(ah.jh[player] + ah.ji[player] >> 1, ah.jj[player] + ah.jk[player] >> 1)
	}, this.jl = function(player) {
		return this.g8(az.jm(ah.jh[player], ah.ji[player]), az.jm(ah.jj[player], ah.jk[player]))
	}
}

function cu() {
	this.jn = new jo, this.jp = new jq, this.jr = new js, this.performance = new jt, this.ju = new jv, this.jw = new jx, this.jy = new jz, this.k0 = new k1, this.k2 = new k3, this.dv = function() {
		this.jn.dv(), this.jr.dv(), this.performance.dv(), this.ju.dv(), this.jw.dv()
	}, this.eq = function() {
		this.performance.eq(), this.jn.eq(), this.jr.k4()
	}
}

function jv() {
	var k5, k7 = new Uint16Array(8);

	function kF(size, player) {
		for (var aC = ah.hD[player].length - 1; size <= aC; aC--) ad.kL(ah.hD[player][aC], player)
	}
	this.dv = function() {
		k5 = 0
	}, this.k8 = function(player, k9) {
		return bR.fh[1] = ah.hD[player].length, bR.fh[0] === aE.fi ? ap.ju.kA(player) : this.kB(player, bR.fh[0]), (0 !== bR.fh[1] || 0 !== ah.hD[player].length) && !(!k9 && bR.fh[1] === ah.hD[player].length || (bR.fh[0] === aE.fi ? ah.kC[
			player]++ : ah.kD[player]++, 0))
	}, this.kE = function(player) {
		kF(bR.fh[1], player), ae.eu(player, bR.gI[0], bR.fh[0]), aG.kG(player, !1)
	}, this.kH = function(player, kI, fl, iY) {
		var kJ = bO.gC(12 * ah.hn[player], 1024);
		iY -= iY >= bO.gC(ah.hn[player], 2) ? kJ : 0, kF(fl, player), ae.eu(player, iY, kI), ah.hn[player] -= iY + kJ, aG.kG(player, !1)
	}, this.kB = function(player, kI) {
		for (var ii, fn = ad.fn, aC = ah.hR[player].length - 1; 0 <= aC; aC--)
			if (ad.kK(ah.hR[player][aC]))
				for (ii = 3; 0 <= ii; ii--)
					if (ad.hL(ah.hR[player][aC] + fn[ii]) && ad.fd(ah.hR[player][aC] + fn[ii]) === kI) {
						ah.hD[player].push(ah.hR[player][aC]);
						break
					}
	}, this.kA = function(player) {
		for (var fn = ad.fn, aC = ah.hR[player].length - 1; 0 <= aC; aC--)
			if (ad.kK(ah.hR[player][aC]))
				for (var ii = 3; 0 <= ii; ii--)
					if (ad.fc(ah.hR[player][aC] + fn[ii])) {
						ah.hD[player].push(ah.hR[player][aC]);
						break
					}
	}, this.kM = function(player, kN) {
		var aC, g4, ii, ik, fl = ah.hR[player].length,
			kO = 256 <= fl ? 12 : 32 <= fl ? 6 : 1,
			kP = fl - 1 - az.kQ(kO),
			fn = ad.fn;
		k5 = 0;
		loop: for (aC = kP; 0 <= aC; aC -= kO)
			for (ii = 3; 0 <= ii; ii--)
				if ((ik = ad.fc(ah.hR[player][aC] + fn[ii]) ? aE.fi : ad.fd(ah.hR[player][aC] + fn[ii])) === aE.fi || ad.hL(ah.hR[player][aC] + fn[ii]) && ik !== player && (kN || bw.fe(player, ik))) {
					for (g4 = k5 - 1; 0 <= g4; g4--)
						if (k7[g4] === ik) continue loop;
					if (k7[k5] = ik, 8 <= ++k5) return !0
				}
		return 0 < k5
	}, this.kR = function(player, kN) {
		var aC, ii, ik, fn = ad.fn;
		for (k5 = 0, aC = ah.hR[player].length - 1; 0 <= aC; aC--)
			for (ii = 3; 0 <= ii; ii--)
				if ((ik = ad.fc(ah.hR[player][aC] + fn[ii]) ? aE.fi : ad.fd(ah.hR[player][aC] + fn[ii])) === aE.fi || ad.hL(ah.hR[player][aC] + fn[ii]) && ik !== player && (kN || bw.fe(player, ik))) return k7[k5++] = ik, !0;
		return !1
	}, this.kS = function() {
		for (var g5, aC = k5 - 1; 0 <= aC; aC--)
			if (k7[aC] === aE.fi) {
				for (k5--, g5 = aC; g5 < k5; g5++) k7[g5] = k7[g5 + 1];
				return !0
			} return !1
	}, this.kT = function(player) {
		for (var g5, aC = k5 - 1; 0 <= aC; aC--)
			if (ae.kU(player, k7[aC]))
				for (k5--, g5 = aC; g5 < k5; g5++) k7[g5] = k7[g5 + 1];
		return 0 === k5
	}, this.kV = function() {
		for (var aC = k5 - 1; 0 <= aC; aC--)
			if (bD.h7.kW(k7[aC])) return !0;
		return !1
	}, this.kX = function() {
		for (var aC = k5 - 1; 0 <= aC; aC--) bD.h7.kW(k7[aC]) || (k7[aC] = k7[--k5]);
		return 0 < k5
	}, this.kY = function(player) {
		for (var g5, kZ = k7[0], ka = ah.hn[kZ] + ae.ho(kZ, player), aC = k5 - 1; 1 <= aC; aC--)(g5 = ah.hn[k7[aC]] + ae.ho(k7[aC], player)) < ka && (kZ = k7[aC], ka = g5);
		return kZ
	}, this.kb = function(player) {
		var k, kc = k7[0];
		if (1 !== k5)
			for (var kd = bO.gC(ah.ji[player] + ah.jh[player], 2), ke = bO.gC(ah.jk[player] + ah.jj[player], 2), g1 = kf(kd - bO.gC(ah.ji[kc] + ah.jh[kc], 2)) + kf(ke - bO.gC(ah.jk[kc] + ah.jj[kc], 2)), aC = k5 - 1; 1 <= aC; aC--)(k = kf(kd - bO
				.gC(ah.ji[k7[aC]] + ah.jh[k7[aC]], 2)) + kf(ke - bO.gC(ah.jk[k7[aC]] + ah.jj[k7[aC]], 2))) < g1 && (g1 = k, kc = k7[aC]);
		return kc
	}, this.kg = function() {
		for (var kh = k7, ki = kh[0], hn = ah.hn, kj = hn[ki], aC = k5 - 1; 1 <= aC; aC--) {
			var hJ = kh[aC],
				g5 = hn[hJ];
			kj < g5 && (ki = hJ, kj = g5)
		}
		return ki
	}, this.kk = function() {
		return k7[az.kQ(k5)]
	}
}

function jx() {
	function l0(player, kI, kq) {
		3 <= kq && 2142 < bi.l6() && (kI === aE.fi || ah.hn[kI] < bO.gC(ah.hn[player], 20)) && aF.kv(player, 20)
	}

	function l3(player, iY, kI, kq) {
		3 <= kq && kq < 6 && bO.gC(ah.hn[player], 8) > ah.hn[kI] && (iY = Math.max(bO.gC(11 * ah.hn[kI], 5), bO.gC(ah.hn[player], 10)));
		kq = ah.hD[player].length;
		ap.ju.kB(player, kI), ap.ju.kH(player, kI, kq, iY)
	}

	function kz(player, iY) {
		var kI = aE.fi,
			fl = ah.hD[player].length;
		ap.ju.kA(player), ah.hD[player].length !== fl && ap.ju.kH(player, kI, fl, iY)
	}
	this.kl = new Uint8Array(aE.fi), this.dv = function() {
		this.kl.fill(0)
	}, this.km = function(player, iY) {
		var ko, kq, kr, ks;
		ae.kn(player) && (ko = af.kp(player), 3 <= (kq = aF.iY[player]) && kq < 6 && (iY = Math.max(ah.hn[player] - ko, iY)), kr = ah.hS[player].length, ks = ah.hR[player].length, 30 * ah.hZ[player] > aE.kt && ku[player] < 10 && 100 * ks <= kr &&
			aF.kv(player, 10), aE.il ? function(player, iY, kq, ko) {
				var kI;
				if (ap.ju.kM(player, !1) || ap.ju.kR(player, !1)) {
					if (!ap.ju.kT(player))
						if (ap.ju.kS()) kz(player, iY), l0(player, aE.fi, kq);
						else {
							if (az.l1(aF.l2[kq])) kI = ap.ju.kY(player);
							else {
								if (ap.ju.kV() && az.l1(aF.l4[kq]) && ap.ju.kX(), 6 === kq) return l3(player, iY, ap.ju.kk(), kq);
								kI = ap.ju.kb(player)
							}
							l3(player, iY, kI, kq), l0(player, kI, kq)
						}
				} else bQ.kx.eq(player) || ap.jy.eq(player) || ! function(player, iY, kq, ko) {
					var kl = ap.jw.kl;
					kl[player] = 0;
					var l7 = bj.fj[player];
					if (0 !== l7) {
						var l8 = ah.hn[player],
							hZ = ah.hZ;
						if (player < aE.l9 && (iY = l8), !(l8 < hZ[player] || 5 === kq && l8 < ko || 4 === kq && l8 < bO.gC(ko, 2))) {
							bk.lA(l7);
							for (var fl = bR.gG[0], gP = bR.gP, aC = az.kQ(fl), g5 = 0; g5 < fl; g5++) {
								var ev = gP[(g5 + aC) % fl];
								if (kl[ev]) return bB.lB.lC(player, ev, iY)
							}
							var lD = bQ.z.lD;
							for (g5 = 0; g5 < fl; g5++)
								if (ev = gP[(g5 + aC) % fl], lD[ev] && ev !== player) return bB.lB.lC(player, ev, iY)
						}
					}
				}(player, iY, kq, ko)
			}(player, iY, kq, ko) : (!ks || kr && (kr < ks && !az.kQ(10) || 100 * ks <= kr && az.kQ(3) || !az.kQ(8))) && bQ.kx.eq(player) || function(player, iY, kq) {
				ap.ju.kM(player, !0) || ap.ju.kR(player, !0) ? ap.ju.kT(player) || (ap.ju.kS() ? kz(player, iY) : az.l1(aF.l2[kq]) ? l3(player, iY, ap.ju.kY(player), kq) : 5 === kq ? l3(player, iY, ap.ju.kg(), kq) : (ap.ju.kV() && az.l1(aF
					.l4[kq]) && ap.ju.kX(), l3(player, iY, 6 === kq ? ap.ju.kk() : ap.ju.kb(player), kq))) : ap.jy.eq(player)
			}(player, iY, kq))
	}
}

function cE() {
	var lE = new Uint8Array(aE.fi),
		lF = new Uint16Array(aE.fi),
		lG = new Uint16Array(aE.fi),
		lH = new Uint8Array(aE.fi),
		lI = (this.iY = new Uint8Array(aE.fi), new Uint16Array(aE.fi)),
		lJ = new Uint16Array(aE.fi);

	function lY(aC) {
		lE[aC] = 1 + bO.gC(lI[aC] * az.random(), 10 * az.value(100))
	}
	this.lK = null, this.l4 = [97, 94, 70, 40, 20, 0, 100], this.lL = [500, 450, 400, 300, 80, 50, 100], this.l2 = [0, 0, 5, 25, 50, 100, 0], this.lM = [60, 74, 112, 200, 256, 512, 512], this.lN = [1, 2, 3, 4, 6, 8, 1], this.lO = [500, 450, 400, 300,
		80, 50, 100
	], this.lP = [100, 150, 250, 400, 600, 1e3, 100], this.dw = function() {
		this.lK = [L(7), L(8), L(9), L(10), L(11), L(12), "H Bot"]
	}, this.dv = function() {
		lE.fill(0), lF.fill(0), lG.fill(0), lH.fill(0), this.iY.fill(0), lI.fill(0), lJ.fill(0);
		var lQ = aE.l9;
		if (9 === aE.lR) this.lS();
		else if (__fx.customLobby.isActive())
			for (aC = aE.lV - 1; 0 <= aC; aC--) this.iY[aC + lQ] = __fx.customLobby.gameInfo.difficulty;
		else if (aE.lT)
			if (3 === aE.data.botDifficultyType)
				for (aC = aE.lV - 1; 0 <= aC; aC--) {
					var ij = aC + lQ;
					this.iY[ij] = aE.data.botDifficultyData[ij]
				} else if (2 === aE.data.botDifficultyType)
					for (aC = aE.lV - 1; 0 <= aC; aC--) this.iY[ij = aC + lQ] = aE.data.botDifficultyTeam[bj.lW[bj.fj[ij]]];
				else if (1 === aE.data.botDifficultyType) {
			var lX = this.lK.length;
			for (aC = aE.lV - 1; 0 <= aC; aC--) this.iY[aC + lQ] = aC % lX
		} else
			for (lX = aE.data.botDifficultyValue, aC = aE.lV - 1; 0 <= aC; aC--) this.iY[aC + lQ] = lX;
		else
			for (var lU = 8 === aE.lR ? 1 : 0, aC = aE.lV - 1; 0 <= aC; aC--) this.iY[aC + lQ] = lU;
		for (aC = 0; aC < lQ; aC++) this.iY[aC] = 6;
		var fl = aE.fi;
		for (aC = 0; aC < fl; aC++) this.iY[aC] <= 2 ? (lH[aC] = 5, lI[aC] = lJ[aC] = 1040, 0 === this.iY[aC] ? (lF[aC] = 980, lG[aC] = 980) : 1 === this.iY[aC] ? (lF[aC] = 980, lG[aC] = 920, lI[aC] = lJ[aC] = 1100) : (lF[aC] = 825, lG[aC] =
			750)) : this.iY[aC] <= 4 ? (lH[aC] = 1 + az.kQ(20), 3 === this.iY[aC] ? (lF[aC] = lG[aC] = 500, lI[aC] = lJ[aC] = 1e3) : (lJ[aC] = 250 + az.kQ(1501), lI[aC] = 500 + az.kQ(501), lF[aC] = 300 + az.kQ(201), lG[aC] = 100 + az.kQ(
			201))) : this.iY[aC] <= 5 ? (lI[aC] = 1e3, lJ[aC] = 1e3, lH[aC] = 35 + az.kQ(16), lF[aC] = 300 + az.kQ(201), lG[aC] = 50 + az.kQ(101)) : (lI[aC] = lJ[aC] = 800, lH[aC] = 5, lF[aC] = 10, lG[aC] = 250), lY(aC)
	}, this.lS = function() {
		for (var fP = b0.lZ, lQ = aE.l9, aC = fP - 1; 0 <= aC; aC--) this.iY[aC + lQ] = 0;
		for (var g5 = 0; g5 < 6; g5++) {
			for (aC = fP + b0.la[g5] - 1; fP <= aC; aC--) this.iY[aC + lQ] = g5;
			fP += b0.la[g5]
		}
	}, this.kv = function(hJ, value) {
		lE[hJ] = Math.min(value, lE[hJ])
	}, this.eq = function(hJ) {
		0 == --lE[hJ] && ! function(hJ) {
			(function(hJ) {
				lI[hJ] !== lJ[hJ] && (lI[hJ] += lI[hJ] < lJ[hJ] ? 3 : -3);
				lF[hJ] !== lG[hJ] && (lF[hJ] += lF[hJ] < lG[hJ] ? lH[hJ] : -lH[hJ], lF[hJ] = (Math.abs(lF[hJ] - lG[hJ]) <= lH[hJ] ? lG : lF)[hJ]);
				lE[hJ] = bO.gC(lI[hJ], 10)
			})(hJ), ap.jw.km(hJ, bO.gC(lF[hJ] * ah.hn[hJ], 1e3))
		}(hJ)
	}, this.ld = function(hJ, hE) {
		lI[hJ] = lJ[hJ] = hE
	}
}

function js() {
	var le = new Uint16Array(aE.fi);

	function lt(player, lr) {
		for (var fl = bR.gG[0], gO = bR.gO, m5 = -1, m6 = aE.fi, aC = 0; aC < fl; aC++) {
			var g1, hJ = gO[aC];
			bw.fe(player, hJ) && (g1 = bP.jK(lr, bP.jg(hJ)), -1 === m5 || g1 < m5) && (m5 = g1, m6 = hJ)
		}
		return m6
	}

	function lv(ls, lr) {
		if (ls === aE.fi) return 0;
		var hS = ah.hS[ls],
			m4 = hS.length;
		if (0 === m4) return 0;
		for (var fl = Math.min(m4, 10), m6 = 0, m5 = bP.jK(hS[m6] >> 2, lr), aC = 0; aC < fl; aC++) {
			var ij = az.kQ(m4),
				g1 = bP.jK(hS[ij] >> 2, lr);
			g1 < m5 && (m5 = g1, m6 = ij)
		}
		return hS[m6] >> 2
	}

	function m0(player, lr, kI, m8) {
		var m9;
		(m8 === aE.fi || (m9 = bP.jg(kI), m8 = bP.jg(m8), bP.jK(lr, m9) < bP.jK(lr, m8))) && (le[player] = kI)
	}
	this.dv = function() {
		le.fill(aE.fi)
	}, this.k4 = function() {
		if (bi.l6() % 109 == 9 && !(am.lf < 20) && aE.il && !(bk.lg() < bO.gC(8 * aE.kt, 10))) {
			var lh = bk.li();
			if (bj.lW[lh]) {
				bk.lj(lh);
				var fl = bR.gG[0];
				if (0 !== fl)
					for (var h = bR.gP, lk = am.lk, lf = am.lf, ll = le, ij = az.kQ(fl), aC = 0; aC < lf; aC++) {
						var iF = lk[aC],
							lm = h[ij];
						bD.h7.ln(iF, lm) && 512 === ll[iF] && (ll[iF] = lm, ij = (ij + 1) % fl)
					}
			}
		}
	}, this.eq = function(player) {
		var lr, lu, ls, lo = function(player) {
			var kI = le[player];
			if (kI !== aE.fi) {
				if (bD.h7.m7(kI) && ah.hS[kI]) return kI;
				le[player] = aE.fi
			}
			return aE.fi
		}(player);
		return function(player) {
			for (var m3 = am.lk, m4 = am.lf, fl = Math.min(m4, m4 < 17 && 5 === az.kQ(20) ? 1 : 16), hK = az.kQ(m4), gO = bR.gO, hS = ah.hS, hE = 0, aC = 0; aC < fl; aC++) {
				var hJ = m3[(aC + hK) % m4];
				hJ !== player && hS[hJ].length && (gO[hE++] = hJ)
			}
			bR.gG[0] = hE
		}(player), 0 !== bR.gG[0] && (0 < (lu = lv(ls = lt(player, lr = bP.jl(player)), lr)) && bQ.lw.lx(player, bQ.ly.lz(lu, lr)) ? (m0(player, lr, ls, lo), !0) : 0 < (ls = function(player, lr) {
			for (var fl = bR.gG[0], gO = bR.gO, ll = le, hK = 0, aC = 0; aC < fl; aC++) {
				var hJ = gO[aC],
					hJ = ll[hJ];
				hJ !== aE.fi && bD.h7.m7(hJ) && player !== hJ && bw.fe(player, hJ) && (gO[hK++] = hJ)
			}
			return 0 !== (bR.gG[0] = hK) ? lv(lt(player, lr), lr) : 0
		}(player, lr)) && bQ.lw.lx(player, bQ.ly.lz(ls, lr)) ? (m0(player, lr, ad.fd(ls << 2), lo), !0) : !!(0 < (lu = lv(lo, lr)) && bQ.lw.lx(player, bQ.ly.lz(lu, lr))))
	}
}

function jz() {
	function mD(player) {
		for (var gA = ah.gA[player], fl = gA.length, gB = Math.max(bO.gC(fl, 12), 1), fn = ad.fn, eT = az.kQ(fl), aC = 0; aC < fl; aC += gB)
			for (var fa = gA[(aC + eT) % fl], fo = 3; 0 <= fo; fo--) {
				var fp = fa + fn[fo];
				if (ad.fq(fp)) return {
					fP: fp,
					id: ad.fT(fp),
					hJ: player
				}
			}
		return null
	}

	function mI(player, mK) {
		var iY = bD.h7.mL(player, aF.lO[aF.iY[player]]);
		ah.hD[player].push(mK.fP), ae.eu(player, iY, mK.hJ), aG.kG(player, !0)
	}
	this.eq = function(player) {
		return !!bV.fQ(bV.fR) && !!aE.data.passableMountains && 0 !== ah.gA[player].length && function(player) {
			var mC = mD(player);
			if (null === mC) return !1;
			! function(player) {
				for (var lk = am.lk, lf = am.lf, fl = Math.min(lf, 12), hK = az.kQ(lf), gO = bR.gO, gA = ah.gA, hE = 0, aC = 0; aC < fl; aC++) {
					var hJ = lk[(aC + hK) % lf];
					hJ !== player && gA[hJ].length && bw.fe(player, hJ) && (gO[hE++] = hJ)
				}
				bR.gG[0] = hE
			}(player);
			var mF = function(fS) {
				for (var fl = bR.gG[0], gO = bR.gO, aC = 0; aC < fl; aC++) {
					var mK = mD(gO[aC]);
					if (null !== mK && mK.id === fS) return mK
				}
				return null
			}(mC.id);
			return null !== mF ? (mI(player, mF), !0) : function(player, fS) {
				var fl = ap.jn.mJ;
				if (0 !== fl)
					for (var fP = ap.jn.buffer[az.kQ(fl)] << 2, fn = ad.fn, fo = az.kQ(4);;) {
						if (fP += fn[fo], ad.fq(fP)) {
							if (ad.fT(fP) === fS) return mI(player, {
								fP: fP,
								hJ: aE.fi
							}), !0;
							break
						}
						if (!ad.fc(fP)) break
					}
				return !1
			}(player, mC.id)
		}(player)
	}
}

function jq() {
	this.eq = function(player) {
		return bQ.lw.lx(player, function(player) {
			var fl = ap.jn.mJ;
			if (0 === fl) return -1;
			for (var m4 = Math.min(fl, ap.performance.mN ? fl : 10), buffer = ap.jn.buffer, kP = bO.gC(az.random() * fl, az.value(100)), e = kP + m4, mO = az.jm(ah.jh[player], ah.ji[player]), mP = az.jm(ah.jj[player], ah.jk[player]),
					m6 = -1, g1 = bP.jL(0, 0, bV.fw, bV.fx), aC = kP; aC < e; aC++) {
				var hK = aC % fl,
					mQ = bP.g3(mO, mP, buffer[hK]);
				mQ < g1 && (g1 = mQ, m6 = hK)
			}
			return -1 !== m6 ? function(fX, mO, mP) {
				var i1 = bP.ft(fX),
					i3 = bP.fv(fX),
					jB = mO - i1,
					jE = mP - i3;
				Math.abs(jB) >= Math.abs(jE) ? (jE = 0, jB = Math.sign(jB)) : (jB = 0, jE = Math.sign(jE));
				jB === jE && (jB = 1);
				for (;;) {
					if (i1 += jB, i3 += jE, !bP.g7(i1, i3)) break;
					if (fX = bP.g8(i1, i3), ad.iT(bP.fb(fX))) return fX
				}
				return -1
			}(buffer[m6], mO, mP) : -1
		}(player))
	}
}

function k1() {
	this.eq = function(player) {
		var mS = function(player) {
			for (var mV = bQ.mV.mX(), fl = mV.length, m4 = Math.min(fl, 32), ij = az.kQ(fl), aC = 0; aC < m4; aC++) {
				var mS = (aC + ij) % fl,
					mU = mV[mS],
					jI = mU[0],
					jJ = mU[mU.length - 1];
				if (bQ.ly.mY(player, jI) && bQ.ly.mZ(player, jJ)) return mS;
				if (bQ.ly.mY(player, jJ) && bQ.ly.mZ(player, jI)) return 0 <= (mS = bQ.mV.ma(jJ, jI)) ? mS : bQ.mV.mb() ? -1 : bQ.mV.mc(bQ.mV.md(mU))
			}
			return -1
		}(player);
		return -1 !== mS && (mS = bQ.mV.get(mS), !bQ.ly.mW(player, mS)) && (bR.h[0] = mS, !0)
	}
}

function jt() {
	this.mN = 0, this.dv = function() {
		this.mN = 0
	}, this.eq = function() {
		if (!this.mN && bi.l6() % 30 == 7 && bD.h7.mg(90) && (ap.performance.mN = 1)) {
			if (aE.il) {
				var lh = bk.li();
				if (bj.lW[lh]) {
					bk.lA(lh);
					var h = bR.gP,
						fl = bR.gG[0];
					if (0 !== fl)
						for (var mj = Math.min(100 + 10 * (fl - 1), 400), aC = 0; aC < fl; aC++) aF.ld(h[aC], mj)
				}
			}
			aF.ld(mk[0], 100)
		}
	}
}

function jo() {
	var ml = 0,
		mm = 0,
		mn = 300,
		mo = 300,
		mp = 0;
	this.mJ = 0, this.buffer = new Uint32Array(512), this.dv = function() {
		mm = ml = 0, this.mJ = 0, mp = 0
	}, this.eq = function() {
		if (function() {
				var fl = ap.jn.mJ;
				if (0 === fl) return 1;
				var buffer = ap.jn.buffer;
				if (bi.l6() % 35 == 6) {
					for (var aC = fl - 1; 0 <= aC; aC--) ad.fc(buffer[aC] << 2) || (fl--, buffer[aC] = buffer[fl]);
					ap.jn.mJ = fl
				}
				return fl < buffer.length
			}())
			if (mn <= ml) {
				var mt = ap.jn.mJ;
				if (mt) {
					if (bi.l6() % 350 != 1) return;
					if (mp !== mt) return void(mp = mt);
					if (!bD.h7.kW(mk[0])) return
				} else if (bi.l6() % 12 != 8) return;
				bD.h7.mu() || ap.jn.dv()
			} else {
				var aC, j = bV.fw,
					mv = j - 2,
					mt = mv * (bV.fx - 2),
					mw = mn,
					buffer = ap.jn.buffer,
					m4 = ap.jn.mJ,
					mx = buffer.length,
					hK = Math.min(mm + mw * ((1 + 19 * ap.performance.mN) * mo), mt);
				for (aC = mm; aC < hK; aC += mw) {
					var fP = 4 * (aC % mv + (bO.gC(aC, mv) + 1) * j + 1);
					if (ad.fc(fP) && (buffer[m4] = fP >> 2, ++m4 === mx)) {
						aC += mw;
						break
					}
				}(mm = aC) >= mt && (mm = ++ml), ap.jn.mJ = m4
			}
	}
}

function k3() {
	this.eq = function() {
		if (bi.l6() % 51 == 45)
			for (var fl = bQ.z.mz, n0 = bQ.z.n0, n1 = bQ.z.n1, n2 = bQ.z.n2, n3 = bQ.z.n3, lP = aF.lP, iY = aF.iY, aC = 0; aC < fl; aC++) {
				var mU, player, n7, n4 = n0[aC];
				n4 % 64 == 6 || (mU = n1[aC], (player = bQ.ly.n5(mU[mU.length - 1])) < 0) || !bD.h7.ln(player, n3[aC] >> 3) || az.kQ(1e3) >= lP[iY[player]] || ! function(nB, mU) {
					for (var fl = mU.length - 1, nC = bQ.z.nD[nB], g1 = 0, aC = nC + 1; aC < fl; aC++) g1 += bP.jH(mU[aC], mU[aC + 1]);
					return (g1 += bP.jH(bP.jZ(bQ.z.nE[nB]), mU[nC + 1])) <= 60
				}(aC, mU) || (n7 = n2[aC], 64 <= n4 && bQ.n8.n9(player, n7)) || function(player, mU, n7, nB, n4) {
					bQ.nF.nG(player) && bD.h7.nH(player, aF.lL[aF.iY[player]], 32, 0) && (bQ.z.n0[nB] = 64 + n4 % 64, bQ.n8.eu(n7, bQ.z.nI), bR.h[0] = bQ.mV.md(mU), bR.gN[1] = 6, bD.h7.nJ(player), nB = aF.lL[aF.iY[player]], bQ.z.nK(player,
						nB))
				}(player, mU, n7, aC, n4)
			}
	}
}

function nL() {
	bU.nM.nN(), aO.eq(), ag.eq(), aX.nO(), b1.z.eq()
}

function nP() {
	bQ.iQ.eq(), b2.eq(), aH.eq(), ao.eq(), bU.nM.nN(), af.eq(), b5.eq(), aG.eq(), ap.eq(), bQ.z.eq(), am.nQ(), aW.eq(), b0.eq(), bY.eq(), ag.eq(), ag.nR(), aX.eq(), bS.eq(), aV.eq(), aQ.eq(), b9.nS(), aO.eq(), b6.eq(), aS.eq(), ax.eq(), bg.eq(), bk
		.eq(), b1.z.eq(), b1.nT.eq(), u.eq(), bX.ee.eq(), bC.eq(), bi.eq()
}

function nU() {
	aI.eq(), aY.eq(), aR.eq(), aw.eq(), bF.eq(), b8.eq(), b9.eq(), ay.nV()
}

function nW() {
	aW.nX(!1), aQ.nX(), aX.nX(!1), aV.nX(), aS.nX(), ax.nX(), ag.nX(!1), bk.nY()
}

function nZ() {
	ag.nX(!1) && (bi.e2 = !0), b1.z.eq()
}

function cF() {
	var na, nb, nc;

	function ne(ng) {
		for (var aC = na - 1; 0 <= aC; aC--) 0 === nc[nb[aC]] && ah.hZ[nb[aC]] >= ng && gp(nb[aC])
	}

	function nd(player) {
		var em;
		64 === nc[player] ? nc[player] = 6 : (em = ah.hZ[player], nc[player] = em < 1e3 ? 3 : em < 1e4 ? 2 : em < 6e4 ? 1 : 0)
	}
	this.dv = function() {
		na = 0, nb = new Uint16Array(aE.fi), nc = new Uint8Array(aE.fi)
	}, this.eq = function() {
		for (var aC = na - 1; 0 <= aC; aC--) 64 === nc[nb[aC]] ? nd(nb[aC]) : 0 == nc[nb[aC]]-- && (nd(nb[aC]), gp(nb[aC]));
		16e4 <= ah.hZ[mk[0]] && (ne(16e4), 3e5 <= ah.hZ[mk[0]]) && ne(3e5), bD.h7.m7(aE.fV) && (bg.nh[7] = Math.max(ah.hZ[aE.fV], bg.nh[7]))
	}, this.h9 = function(player) {
		for (var g4, aC = na - 1; 0 <= aC; aC--)
			if (player === nb[aC]) {
				for (na--, g4 = aC; g4 < na; g4++) nb[g4] = nb[g4 + 1];
				return
			}
	}, this.kG = function(player, ni) {
		for (var aC = na - 1; 0 <= aC; aC--)
			if (player === nb[aC]) return;
		nb[na++] = player, nc[player] = ni ? 2 : 64
	}
}

function cG() {
	var size, kx;
	this.dv = function() {
		size = aE.lV, kx = new Uint16Array(aE.fi);
		for (var l9 = aE.l9, aC = aE.lV - 1; 0 <= aC; aC--) kx[aC] = l9 + aC
	}, this.eq = function() {
		for (var aC = size - 1; 0 <= aC; aC--)
			if (0 === ah.nl[kx[aC]]) {
				g4 = void 0;
				var g4 = aC;
				size--, kx[g4] = kx[size]
			} else aF.eq(kx[aC])
	}, this.nk = function(hJ) {
		kx[size++] = hJ
	}
}

function cH() {
	var nn, no, np, nq, nr, ns, nt, nu, nv, nw, nx, ny, nz, o0 = !1,
		o1 = !1;

	function o2(o3) {
		ny = bi.el, np = nq = no = 0, nr = (nz = 33) / o3, nn = 1 / (o3 / nz / 4), ns = (i.j / 2 + jS) / j3, nt = (i.k / 2 + jT) / j3, nu = j3
	}

	function oA(aC) {
		var oC; - 1 !== aC && (aC = bP.jZ(bQ.z.nE[aC]), oC = bP.ft(aC) - 15, aC = bP.fv(aC) - 15, aI.o6(oC, aC, 29 + oC, 29 + aC))
	}

	function oN(eY) {
		Math.abs(Math.log(nx / nu)) < .125 && (nx = eY * nu)
	}

	function oM(oC, oD, oP, oQ) {
		nv = (oC + oP + 1) / 2, nw = (oD + oQ + 1) / 2;
		oP = i.j / (oP - oC + 1), oC = i.k / (oQ - oD + 1);
		nx = .9 * (oP < oC ? oP : oC)
	}
	this.o4 = function() {
		return o0
	}, this.o5 = function() {
		o2(1), this.o6(0, 0, bV.fw - 1, bV.fx - 1), aE.iB || aE.hu || aE.hv || this.o7(aE.fV, 3e3, !0, .3)
	}, this.o8 = function(player, o9) {
		oA(bQ.ly.oB(player, o9))
	}, this.o7 = function(player, o3, oE, zoom) {
		aE.oF || o0 && !oE && o1 || (0 === ah.hZ[player] ? oA(bQ.ly.oG(player)) : (aT.oH = !1, o1 = oE, o2(o3), function(player) {
			nv = (ah.jh[player] + ah.ji[player] + 1) / 2, nw = (ah.jj[player] + ah.jk[player] + 1) / 2
		}(player), function(zoom, player) {
			var jB = ah.ji[player] - ah.jh[player] + 1,
				player = ah.jk[player] - ah.jj[player] + 1,
				g4 = i.j / jB,
				g5 = i.k / player,
				g4 = (nx = g4 < g5 ? g4 : g5, 0 !== zoom ? zoom : jB < 20 && player < 20 ? .5 : .9);
			nx *= g4, oN(7 / 8)
		}(zoom, player), o0 = !0, at.oK()))
	}, this.oL = function(o3) {
		aE.hu || aE.oF || (aT.oH = !1, o1 = !1, o2(o3), oM(0, 0, bV.fw - 1, bV.fx - 1), oN(7 / 8), o0 = !0, at.oK())
	}, this.o6 = function(oC, oD, oP, oQ) {
		o0 = !1, oM(oC, oD, oP, oQ), j3 = nx, aT.oR(nv, i.j / 2), aT.oS(nw, i.k / 2), bd.oT(), bi.e2 = !0
	}, this.oU = function() {
		return !(o0 && o1 || (o0 = !1))
	}, this.eq = function() {
		var oX, oY, fo, ob;
		o0 && (no < .5 ? nq < nr && (nq += nr * nn, np = no) : 1 - np < no && (nq = (nq -= nr * nn) < nr * nn ? nr * nn : nq), ny = ny >= bi.el ? bi.el - 1 : ny, fo = bi.el - ny, no = 1e3 < fo || 1 < (no += nq * fo / nz) ? 1 : no, ny = bi.el,
			fo = j3, oX = jS, oY = jT, fo = (j3 = nu * Math.pow(nx / nu, no)) / fo, ob = 1 - (nu * Math.pow(nx / nu, 1 - no) - nu) / (nx - nu), aT.oR(ns + ob * (nv - ns), i.j / 2), aT.oS(nt + ob * (nw - nt), i.k / 2), ag.zoom(fo, (oX * fo -
				jS) / (1 - fo), (oY * fo - jT) / (1 - fo)), bd.oT(), 1 <= no && (o0 = !1, be.oc = !0), bi.e2 = !0)
	}
}

function dp() {
	this.od = -1, this.pow = -1;
	var oe = null,
		og = null,
		oh = null,
		oi = null,
		ok = [],
		ol = 0,
		om = null,
		on = null,
		oo = null,
		op = null,
		oq = this,
		or = 1 === new Uint8Array(new Uint32Array([1]).buffer)[0] ? 4278190080 : 255,
		os = 4294967295;

	function oz(p0, p1, className) {
		p0 = document.createElement(p0);
		return className && (p0.className = className), p1 && p1.appendChild(p0), p0
	}

	function p2(ex, p1, action) {
		p1 = oz("button", p1);
		return p1.type = "button", p1.textContent = ex, p1.addEventListener("click", action), p1
	}

	function p3(p1) {
		p1 = oz("canvas", p1);
		return p1.width = 128, p1.height = 128, p1
	}

	function ow(canvas, data) {
		canvas = canvas.getContext("2d");
		on || (on = canvas.createImageData(128, 128), oo = new Uint32Array(on.data.buffer)),
			function(data, p5) {
				for (var fl = data.length, p6 = 0, position = 0, color = 0; position < 16384;) {
					var eU = p6 >> 3;
					if (fl <= eU) break;
					for (var eU = data[eU] << 8 | (1 + eU < fl ? data[1 + eU] : 0), oU = Math.min(16384, position + (eU >> 10 - (7 & p6) & 63)), p8 = color ? or : os, aC = position; aC < oU; aC++) p5[aC] = p8;
					position = oU, p6 += 6, color ^= 1
				}
				for (aC = position; aC < 16384; aC++) p5[aC] = os
			}(data, oo), canvas.putImageData(on, 0, 0)
	}

	function ox() {
		if (oe) {
			oi.disabled = !ol;
			for (var aC = 0; aC < ok.length; aC++) ok[aC].setAttribute("aria-pressed", String(Boolean(ol & 1 << aC)))
		}
	}

	function pB(e) {
		var pD, pC;
		"Escape" === e.key ? (e.preventDefault(), oq.close()) : "Tab" === e.key && oe && (pD = (pC = oe.querySelectorAll("button:not(:disabled)"))[0], pC = pC[pC.length - 1], e.shiftKey && document.activeElement === pD ? (e.preventDefault(), pC
			.focus()) : e.shiftKey || document.activeElement !== pC || (e.preventDefault(), pD.focus()))
	}

	function pK() {
		oq.close(), b1.es.pM(0, 0, oq.od, oq.pow)
	}

	function pL() {
		var pN, ou;
		ol && (pN = ol, ou = om, oq.close(), b1.es.pM(pN, ou, oq.od, oq.pow))
	}
	this.show = function(ot, ou, od, pow) {
		this.od = od, this.pow = pow, om = ou, oe || function() {
			op = document.activeElement, (oe = oz("div", document.body, "captcha-overlay")).setAttribute("role", "dialog"), oe.setAttribute("aria-modal", "true"), oe.setAttribute("aria-label", L(14)), oz("style", oe).textContent =
				".captcha-overlay{position:fixed;inset:0;z-index:5;min-width:200px;min-height:200px;background:rgba(0,0,0,.85);color:#fff;display:flex;flex-direction:column;align-items:center;gap:0;padding:0;margin:0;box-sizing:border-box;overflow:hidden;font-family:system-ui,sans-serif;--tile:80px}.captcha-overlay *{box-sizing:border-box}.captcha-overlay canvas{display:block;width:100%;height:100%;image-rendering:pixelated;background:white}.captcha-reference-row{position:relative;display:flex;justify-content:center;width:calc(4 * var(--tile));height:var(--tile);flex:none;margin-top:auto}.captcha-reference-label{position:absolute;left:0;top:0;width:calc(1.5 * var(--tile));height:100%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:calc(var(--tile) * .3);line-height:1;font-weight:700}.captcha-overlay .captcha-reference{width:var(--tile);height:var(--tile);border:4px solid #000;flex:none}.captcha-grid{display:grid;grid-template-columns:repeat(4,var(--tile));gap:0;flex:none}.captcha-overlay button{appearance:none;margin:0;padding:0;border:3px solid #000;border-radius:0;background:#253343;color:white;font:600 17px system-ui,sans-serif;cursor:pointer;touch-action:manipulation;outline:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}.captcha-overlay button:focus{outline:none}.captcha-overlay .captcha-tile{position:relative;width:var(--tile);height:var(--tile);min-width:0;min-height:0;border-width:4px}.captcha-overlay .captcha-tile[aria-pressed=true]{border-color:#bcf56b}.captcha-actions{display:flex;gap:0;width:100%;height:62px;flex:none;margin-top:auto}.captcha-actions button{flex:1;min-width:0;padding:0 2px}.captcha-actions button:last-child{background:#bcf56b;color:#101319}.captcha-overlay button:disabled{color:#697580;cursor:default}";
			var pG = oz("div", oe, "captcha-reference-row");
			oz("span", pG, "captcha-reference-label").textContent = L(15), (oh = p3(pG)).className = "captcha-reference", oh.setAttribute("aria-label", L(16)), og = oz("div", oe, "captcha-grid");
			for (var aC = 0; aC < 16; aC++) ok.push(function(eU) {
				var e = p2("", og, function() {
					ol ^= 1 << eU, ox()
				});
				return e.className = "captcha-tile", e.setAttribute("aria-label", L(13, [eU + 1])), e.setAttribute("aria-pressed", "false"), p3(e).setAttribute("aria-hidden", "true"), e
			}(aC));
			var pG = oz("div", oe, "captcha-actions"),
				pJ = p2(L(17), pG, function() {
					oq.close()
				});
			p2(L(18), pG, pK), oi = p2(L(19), pG, pL), oe.addEventListener("keydown", pB), oq.resize(), ox(), pJ.focus()
		}(), ow(oh, ot[0]);
		for (var aC = 0; aC < 16; aC++) ow(ok[aC].firstChild, ot[aC + 1]);
		ol = 0, ox()
	}, this.resize = function() {
		var size;
		oe && (size = Math.min(Math.max(200, window.innerWidth) / 4, (Math.max(200, window.innerHeight) - 62) / 5), oe.style.setProperty("--tile", size + "px"))
	}, this.close = function() {
		if (oe) {
			for (var oy = oe.querySelectorAll("canvas"), aC = 0; aC < oy.length; aC++) oy[aC].width = 0, oy[aC].height = 0;
			oe.remove(), ok = [], oo = on = om = oi = oh = og = oe = null, ol = 0, op && document.body.contains(op) && op.focus(), op = null
		}
	}
}

function ds() {
	this.nM = new pO, this.pP = new pQ, this.pR = new pS, this.pT = new pU, this.dv = function(pV, pW) {
		this.pP.dv(pV, pW), this.nM.dv(pW), this.pR.dv()
	}
}

function pS() {
	var pX = 0,
		pY = [],
		pZ = [],
		pa = [],
		pb = "";

	function pl(pm, name) {
		var pr = bq.ps;
		return pr && pm === pr.pm || 0 <= pY.indexOf(pm) || (pZ.length && (pr = function(pm, name) {
			pm = bq.pu.pv(pm), pm = pm ? pm.username : name;
			return pm ? bD.pi.pw(pm) : null
		}(pm, name)) ? 0 <= pZ.indexOf(pr) : void 0)
	}
	this.dv = function() {
		pX = 0, pY = [], pZ = [], pa = [], pb = ""
	}, this.pc = function() {
		return pX
	}, this.pd = function(pe) {
		pX = 1 - pX, pb = "", pY = [], pZ = [], pa = [], this.pf(pe), c0.nM.reset()
	}, this.pf = function(pe) {
		if (pX && bq.fI) {
			var h = bq.pg.ph(pe),
				pe = h.join(" ");
			if (pe !== pb) {
				pb = pe, pY = [], pZ = [], pa = [];
				for (var aC = 0; aC < h.length; aC++) bD.pi.startsWith(h[aC], "@{") ? pa.push(h[aC]) : bD.pi.startsWith(h[aC], "@[") ? pZ.push(h[aC].substring(2, h[aC].length - 1).toUpperCase()) : pY.push(bJ.fC.fD(h[aC].substring(1), 5));
				c0.nM.reset()
			}
		}
	}, this.pj = function(pk) {
		if (!pX || !pY.length && !pZ.length && !pa.length || 4 < pk.id) return 1;
		if (pl(pk.pm, pk.pn)) return 1;
		if (void 0 !== pk.target && pl(pk.target, pk.po)) return 1;
		if (0 === pk.id)
			for (var h = bq.pg.ph(pk.s), aC = 0; aC < h.length; aC++)
				if (bD.pi.startsWith(h[aC], "@{")) {
					if (0 <= pa.indexOf(h[aC])) return 1
				} else if (bD.pi.startsWith(h[aC], "@[")) {
			var pp = h[aC].substring(2, h[aC].length - 1).toUpperCase();
			if (0 <= pZ.indexOf(pp) || pp === (pp = void 0, (pp = bq.ps) ? bD.pi.pw(pp.username) : null)) return 1
		} else if (pl(bJ.fC.fD(h[aC].substring(1), 5), null)) return 1;
		return 0
	}
}

function pO() {
	var px = null,
		py = 1048575;

	function q8() {
		var hE = px.childNodes.length - bq.z.qB;
		if (!(hE <= 0)) {
			for (var aC = 0; aC < hE; aC++) bq.q0.q1(px.firstChild), px.removeChild(px.firstChild);
			c0.pP.qC()
		}
	}

	function q5(q4, qD) {
		qD && (qD.qE = 1, q4.appendChild(bq.q0.transform(qD)))
	}
	this.dv = function(pW) {
		px = pW, py = 1048575
	}, this.reset = function(pz) {
		if (py = 1048575, bq.q0)
			for (var e = px.firstChild; e; e = e.nextSibling) bq.q0.q1(e);
		px.textContent = "", pz || this.nY()
	}, this.nY = function() {
		var q2 = bq.z.q2,
			q3 = bq.z.q3,
			fl = q2.length,
			kP = 1048575 === py ? 0 : fl - (q3 - py + 1048575) % 1048575;
		if (py = q3, !(fl <= (kP = Math.max(kP, 0)))) {
			for (var q4 = document.createDocumentFragment(), aC = kP; aC < fl; aC++) c0.pR.pj(q2[aC]) && q5(q4, bq.ly.q6(q2[aC], bq.ly.q7(q2[aC])));
			px.appendChild(q4), q8(), c0.pP.q9()
		}
	}, this.qA = function(s) {
		var q4 = document.createDocumentFragment();
		q5(q4, s), px.appendChild(q4), q8(), c0.pP.q9()
	}
}

function pQ() {
	var qF = null,
		px = null,
		qG = 1,
		qH = null,
		qI = 0;

	function qK() {
		qH && qH.parentNode === px || (qH = px.firstChild, qI = 0), qH && (qF.scrollTop = qH.offsetTop + qI)
	}
	this.dv = function(pV, pW) {
		px = pW, qG = 1, qH = null, qI = 0, (qF = pV).addEventListener("scroll", function() {
			if (qF.scrollTop < qF.scrollHeight - qF.clientHeight - 2) {
				qG = 0;
				for (var qL = px.childNodes, qM = qF.scrollTop, aC = 0; aC < qL.length; aC++)
					if (qL[aC].offsetTop + qL[aC].offsetHeight > qM) return void(qH = qL[aC], qI = qM - qL[aC].offsetTop);
				qH = null
			} else qG = 1
		})
	}, this.qC = function() {
		qG || qK()
	}, this.q9 = function(c3) {
		qG ? qF.scrollTop = qF.scrollHeight : c3 && qK()
	}
}

function pU() {
	var pa = ["@{team}", "@{br}", "@{nfs}", "@{1v1}", "@{zombie}"];
	this.qN = function(j) {
		return 0 <= pa.indexOf(j.toLowerCase())
	}, this.qO = function(pe) {
		for (var h = bq.pg.ph(pe), aC = 0; aC < h.length; aC++) {
			var gD = pa.indexOf(h[aC]);
			if (0 <= gD) return gD
		}
		return -1
	}, this.qP = function(pe, qQ) {
		for (var aC = 0; aC < pa.length; aC++) {
			var name = pa[aC].substring(2, pa[aC].length - 1);
			pe = pe.replace(new RegExp("@\\{" + name + "\\}\\s*", "gi"), "")
		}
		return pe = pe.replace(new RegExp("^\\s+"), ""), 0 <= qQ ? pa[qQ] + " " + pe : pe
	}
}

function c9() {
	var ev = bD.color;
	this.qR = ev.qS(0, 0, 0), this.qT = ev.qU(0, 0, 0, .7), this.qV = ev.qU(0, 0, 0, .5), this.qW = ev.qU(0, 0, 0, .85), this.qX = ev.qU(0, 0, 0, .75), this.qY = ev.qU(0, 0, 0, .6), this.qZ = ev.qU(0, 0, 0, .35), this.qa = ev.qS(255, 255, 255), this
		.qb = ev.qU(255, 255, 255, .3), this.qc = ev.qU(255, 255, 255, .6), this.qd = ev.qU(255, 255, 255, .4), this.qe = ev.qU(255, 255, 255, .25), this.qf = ev.qU(255, 255, 255, .85), this.qg = ev.qU(255, 255, 255, .75), this.qh = ev.qU(255, 255,
			255, .15), this.qi = ev.qU(255, 255, 255, .11), this.qj = ev.qS(128, 128, 128), this.qk = ev.qU(64, 64, 64, .75), this.ql = ev.qU(88, 88, 88, .83), this.qm = ev.qU(60, 60, 60, .85), this.qn = ev.qU(80, 60, 60, .85), this.qo = ev.qS(170,
			170, 170), this.qp = ev.qS(200, 235, 245), this.qq = ev.qS(30, 255, 30), this.qr = ev.qS(0, 200, 0), this.qs = ev.qS(128, 255, 128), this.qt = ev.qU(10, 65, 10, .75), this.qu = ev.qU(0, 255, 0, .6), this.qv = ev.qU(0, 255, 0, .5), this
		.qw = ev.qU(0, 200, 0, .5), this.qx = ev.qU(0, 100, 0, .75), this.qy = ev.qU(0, 60, 0, .8), this.qz = ev.qU(0, 255, 0, .3), this.r0 = ev.qU(0, 180, 0, .6), this.r1 = ev.qU(0, 120, 0, .85), this.r2 = ev.qS(0, 120, 0), this.r3 = ev.qU(0, 70, 0,
			.85), this.r4 = ev.qS(190, 230, 190), this.r5 = ev.qS(0, 255, 0), this.r6 = ev.qU(10, 120, 10, .9), this.r7 = ev.qS(200, 255, 200), this.r8 = ev.qS(255, 120, 120), this.r9 = ev.qS(255, 160, 160), this.rA = ev.qS(255, 70, 70), this.rB = ev
		.qS(230, 0, 0), this.rC = ev.qU(220, 0, 0, .6), this.rD = ev.qU(255, 100, 100, .8), this.rE = ev.qU(100, 0, 0, .85), this.rF = ev.qU(60, 0, 0, .85), this.rG = ev.qU(200, 0, 0, .6), this.rH = ev.qU(120, 0, 0, .85), this.rI = ev.qS(255, 70,
		10), this.rJ = ev.qS(230, 190, 190), this.rK = ev.qS(255, 0, 0), this.rL = ev.qS(255, 0, 255), this.rM = ev.qU(60, 0, 60, .85), this.rN = ev.qU(0, 60, 60, .85), this.rO = ev.qU(10, 60, 60, .9), this.rP = ev.qU(0, 96, 96, .75), this.rQ = ev
		.qS(0, 255, 255), this.rR = ev.qS(160, 160, 255), this.rS = ev.qU(0, 40, 90, .75), this.rT = ev.qU(0, 0, 255, .6), this.rU = ev.qS(200, 200, 255), this.rV = ev.qU(50, 50, 255, .83), this.rW = ev.qU(20, 90, 150, .75), this.rX = ev.qU(10, 10,
			120, .75), this.rY = ev.qU(10, 60, 160, .9), this.rZ = ev.qS(200, 220, 255), this.ra = ev.qU(0, 120, 255, .35), this.rb = ev.qS(70, 150, 255), this.rc = ev.qU(90, 90, 255, .9), this.rd = ev.qS(255, 120, 100), this.re = ev.qU(255, 255, 0,
			.5), this.rf = ev.qU(255, 255, 150, .2), this.rg = ev.qS(255, 255, 0), this.rh = ev.qS(255, 255, 200), this.ri = ev.qU(200, 200, 0, .6), this.rj = ev.qU(140, 120, 0, .75), this.rk = ev.qU(180, 160, 40, .75), this.rl = ev.qU(70, 50, 20,
			.85), this.rm = ev.qU(30, 30, 0, .85), this.rn = ev.qU(60, 60, 0, .85), this.ro = ev.qS(255, 255, 100), this.rp = ev.qS(255, 255, 140), this.rq = ev.qU(255, 140, 0, .75), this.rr = ev.qU(70, 40, 0, .85), this.rs = ev.qS(255, 150, 0), this
		.rt = ev.qU(255, 200, 80, .85), this.ru = ev.qU(0, 0, 0, 0), this.rv = ev.qU(255, 255, 255, 0), this.rw = ev.qU(254, 254, 254, 0)
}

function d9() {
	this.iD = new rx, this.h7 = new ry, this.rz = new s0, this.s1 = new s2, this.lB = new s3
}

function rx() {
	this.s4 = 1, this.iE = function(fX) {
		aE.hv || (aE.lT ? bB.rz.iE(aE.fV, fX) : b1.s5.s6(fX))
	}, this.iK = function(jR, kI) {
		aE.hv || (this.s4 && (this.s4 = 0, bm.s7.q9(182, jR)), aE.lT ? bB.rz.iK(aE.fV, jR, kI) : b1.s5.s8(jR, kI))
	}, this.s9 = function(jR, sA) {
		aE.hv || (aE.lT ? bB.rz.sB(aE.fV, jR, sA) : b1.s5.sC(jR, sA))
	}, this.iP = function(jR, fX) {
		aE.hv || (fX = (fX << 3) + bR.gN[6], aE.lT ? bB.rz.iP(aE.fV, jR, fX) : bQ.nF.nG(aE.fV) && b1.s5.sE(jR, fX))
	}, this.sF = function(jR) {
		var o9;
		aE.hv || (849 === jR && (jR = 850), o9 = bR.gN[3], aE.lT ? bB.rz.sF(aE.fV, jR, o9) : bQ.sG.sH(aE.fV, o9) && b1.s5.sI(jR, o9))
	}, this.sJ = function(o9) {
		aE.hv || bQ.sK.sL(aE.fV, o9, 0) && (aE.lT ? bB.rz.sJ(aE.fV, o9) : b1.s5.sI(849, o9))
	}, this.sM = function(jR, o9) {
		var player;
		aE.hv || (player = aE.fV, bQ.sK.sL(player, o9, (jR = 849 === jR ? 850 : jR) + 1) && (aE.lT ? bB.rz.sF(aE.fV, jR, o9) : b1.s5.sI(jR, o9)))
	}, this.sN = function(o9, sD) {
		aE.hv || (aE.lT ? bB.rz.sN(aE.fV, o9, sD) : b1.s5.sO(o9, sD))
	}, this.sP = function(kI) {
		aE.hv || (aE.lT ? bB.rz.sP(aE.fV, kI) : b1.s5.sQ(kI))
	}, this.sR = function(sS) {
		aE.hv || (aE.lT ? bB.rz.sT(aE.fV, sS) : b1.s5.sU(sS))
	}, this.ie = function(sV) {
		aE.hv || (aE.lT ? bB.rz.ie(aE.fV, sV) : b1.s5.sW(sV))
	}, this.sX = function() {
		aE.hv || (aE.lT ? bB.rz.sX(aE.fV) : b1.s5.sY())
	}, this.ia = function() {
		aE.hv || (aE.lT ? bB.rz.ia(aE.fV) : b1.s5.sQ(513))
	}, this.iG = function(jR, fX, kI) {
		aE.hv || (aE.lT ? bB.rz.iG(aE.fV, jR, fX, kI) : b1.s5.sZ(jR, fX, kI))
	}
}

function s3() {
	this.lC = function(player, sA, iY) {
		bD.h7.sa(player, iY, sA) && (af.s9(player, sA), !bD.h7.kW(sA)) && ap.jw.kl[sA] && ap.jw.kl[sA]--
	}, this.sb = function(player, sA, iY) {
		bD.h7.sc(iY, sA) ? ao.eu(sA, bR.gI[0]) && (bu.sd(player, sA, bR.gI[0], 1), bD.h7.hA(sA, bR.gI[0]), bg.se(player, sA), ag.sf(sA, bR.gI[0])) : bg.hB(player, iY, 12)
	}
}

function ry() {
	this.sg = function(sS, player) {
		aE.hv || (aO.sR(aE.fV, player, sS), b1.s5.sh(sS, player))
	}, this.si = function(player) {
		aE.hv || (aO.sj(player, 0), b1.s5.sk(player))
	}, this.sl = function(sm, player) {
		aE.hv || (aO.sn(sm, player), b1.s5.so(sm, player))
	}, this.sp = function() {
		aE.lT || aE.hu || aE.hv || b1.sq.sp()
	}
}

function s2() {
	this.eq = function(aD) {
		var id, gU, oU;
		for (bK.dv(aD), bK.eU += 2, oU = 8 * bK.size; bK.eU + 8 <= oU;) id = bK.sr(4), gU = bK.sr(9), 0 === id ? this.ss(id, gU, bK.sr(22)) : 1 === id ? this.ss(id, gU, bK.sr(10), bK.sr(10)) : 2 === id ? this.ss(id, gU, bK.sr(10), bK.sr(9)) :
			3 === id ? this.ss(id, gU, bK.sr(10), bK.sr(27)) : 4 === id ? this.ss(id, gU, bK.sr(10), bK.sr(16)) : 5 === id || 6 === id ? this.ss(id, gU, bK.sr(10)) : 7 === id ? this.ss(id, gU, bK.sr(1)) : 10 === id ? this.ss(id, gU, bK.sr(20), bK
				.sr(22)) : 11 === id ? this.ss(id, gU, bK.sr(16), bK.sr(27)) : this.ss(id, gU)
	}, this.st = [], this.su = function() {
		for (var sw = 0, sx = 0, sy = 0, sz = 0, t0 = 0, t1 = 0, aC = 0; aC < 512; aC++) sw += ah.nl[aC], sx += ah.hZ[aC], sy += ah.hn[aC], sz += bQ.z.lD[aC];
		t0 += bQ.z.mz, t1 += am.lf, this.st.push(sy % 1073741824 * 4 + (sw + sx + sz + t0 + t1) % 4)
	}, this.ss = function(id, gU, gW, gY) {
		0 === id ? bB.rz.iE(gU, gW) : 1 === id ? bB.rz.iK(gU, gW, gY) : 2 === id ? bB.rz.sB(gU, gW, gY) : 3 === id ? bB.rz.iP(gU, gW, gY) : 4 === id ? bB.rz.sF(gU, gW, gY) : 5 === id ? bB.rz.sP(gU, gW) : 6 === id ? bB.rz.sT(gU, gW) : 7 === id ?
			bB.rz.ie(gU, gW) : 8 === id ? bB.rz.sX(gU) : 9 === id ? bB.rz.t2(gU) : 10 === id ? bB.rz.iG(gU, gW >> 10, gY, gW % 1024) : 11 === id && bB.rz.sN(gU, gW, gY)
	}
}

function s0() {
	this.iE = function(player, fX) {
		bD.h7.hx(0) && bD.h7.hy(player) && bP.jW(fX) && (bC.t3.t4(0, player, fX), aE.t5.eu(player, fX))
	}, this.iK = function(player, jR, kI) {
		bD.h7.hx(1) && bD.h7.hy(player) && bD.h7.t6(player, kI) && bD.h7.nH(player, jR, 12, 0) && bD.h7.t7(player, kI) && ((kI = ae.kU(player, bR.fh[0])) || ae.kn(player)) && (ah.t8[player]++, bC.t3.t4(1, player, jR, bR.fh[0]), ap.ju.k8(player,
			kI)) && (bD.h7.nJ(player), bg.t9(player, jR), ap.ju.kE(player))
	}, this.sB = function(player, jR, sA) {
		bD.h7.hx(1) && bD.h7.hy(player) && aE.il && bD.h7.t6(player, sA) && bD.h7.tA(player, sA) && bD.h7.sa(player, bD.h7.jQ(player, jR), sA) && ao.eu(sA, bR.gI[0]) && (bC.t3.t4(2, player, jR, sA), af.s9(player, sA))
	}, this.iP = function(player, jR, sD) {
		bR.gN[1] = 7 & sD;
		var fX = sD >> 3;
		bD.h7.hx(1) && bD.h7.hy(player) && bP.jW(fX) && bQ.nF.nG(player) && bQ.nF.tB(fX) && bD.h7.nH(player, jR, 32, 0) && bQ.lw.tC(player, fX, 1, bR.gN[1] < 4) && (bg.tD(player), bC.t3.t4(3, player, jR, sD), bD.h7.nJ(player), bo.tE.iP(player),
			bQ.z.nK(player, jR))
	}, this.sF = function(player, jR, o9) {
		849 === jR ? this.sJ(player, o9) : bD.h7.hx(1) && bD.h7.hy(player) && bQ.sK.tF(player, o9, jR) && bC.t3.t4(4, player, jR, o9)
	}, this.sJ = function(player, o9) {
		bD.h7.hx(1) && bD.h7.hy(player) && bQ.tG.eq(player, o9) && bC.t3.t4(4, player, 849, o9)
	}, this.sN = function(player, o9, sD) {
		var nB;
		bD.h7.hx(1) && bD.h7.hy(player) && bQ.tH.has(player) && !((nB = bQ.sK.e3(player, o9, sD)) < 0) && bQ.sK.tI(player, nB, sD) && (bQ.tH.tJ(player), nB = ah.hn[player], nB = bO.gC(bQ.tM.tN * nB, 1e4), ah.hn[player] -= nB, bC.t3.t4(11, player,
			o9, sD))
	}, this.sP = function(player, kI) {
		513 === kI ? this.ia(player) : bD.h7.hx(1) && bD.h7.hy(player) && (kI = Math.min(kI, aE.fi), ae.kU(player, kI)) && (bC.t3.t4(5, player, kI), ae.tO(player, kI))
	}, this.sT = function(player, sS) {
		(bD.h7.hx(1) || bD.h7.hx(2)) && bD.h7.hy(player) && (sS = bO.j0(sS, 0, 1023), bC.t3.t4(6, player, sS), ag.tP(player, 0, sS))
	}, this.ie = function(player, sV) {
		ax.ic(player) && (bC.t3.t4(7, player, sV), ax.tQ(player, sV))
	}, this.sX = function(player) {
		(bD.h7.hx(0) || bD.h7.hx(1)) && bD.h7.hy(player) && aN.tR(player) && (bC.t3.t4(8, player), bT.sX(player))
	}, this.t2 = function(player) {
		bC.t3.t4(9, player), bT.t2(player)
	}, this.ia = function(player) {
		ax.ig(player) && (bC.t3.t4(5, player, 513), ax.ia(player))
	}, this.iG = function(player, jR, fX, kI) {
		bD.h7.hx(1) && bD.h7.hy(player) && bD.h7.t6(player, kI) && bD.h7.t7(player, kI) && bP.jW(fX) && an.fM.ff(player, fX) && (ae.kU(player, bR.fh[0]) || ae.kn(player)) && (bC.t3.t4(10, player, (jR << 10) + bR.fh[0], fX), kI = bD.h7.mL(player,
			jR), ah.hD[player].push(bR.fm[0]), ae.eu(player, kI, bR.fh[0]), aG.kG(player, !0), bg.tS(player))
	}
}

function tT() {
	var tV;
	this.tU = [], this.tV = document.createElement("div"), this.tW = function(pe, marginTop) {
		var title = document.createElement("h2");
		return title.textContent = pe, title.style.margin = "0", title.style.marginBottom = "0.6em", marginTop && (title.style.marginTop = marginTop), title.style.fontSize = "1.3em", title.style.overflowWrap = "break-word", this.tV.appendChild(
			title), title
	}, this.tX = function(pe, marginBottom) {
		var tY = document.createElement("p");
		return tY.textContent = pe, tY.style.fontSize = "0.75em", tY.style.lineHeight = "1.2em", tY.style.marginBottom = marginBottom || "0", this.tV.appendChild(tY), tY
	}, this.tZ = function(pe) {
		var ta = document.createElement("p");
		return ta.textContent = pe, ta.style.fontSize = "1em", ta.style.marginBottom = "0", ta.style.whiteSpace = "pre-wrap", ta.style.overflowWrap = "break-word", this.tV.appendChild(ta), ta
	}, this.tb = function(tc, fontSize) {
		var tV = document.createElement("div");
		return tV.innerHTML = tc, tV.style.fontSize = fontSize || "1em", tV.style.lineHeight = "1.2em", this.tV.appendChild(tV), tV
	}, this.td = function(te) {
		for (var tf = te.tf, fl = tf.length, aC = 0; aC < fl; aC++) this.tV.appendChild(tf[aC])
	}, this.tg = function(qD) {
		return this.tU.push(qD), this.tV.appendChild(qD.e), qD
	}, this.resize = function() {
		for (var fl = this.tU.length, aC = 0; aC < fl; aC++) this.tU[aC].resize && this.tU[aC].resize()
	}, (tV = this.tV).style.position = "absolute", tV.style.height = "auto", tV.style.padding = "0.5em"
}

function th(ti, tj) {
	var tV = document.createElement("div");

	function ts() {
		var aC, qM, k, hK, fo, tn = i.l * tV.offsetWidth,
			tt = new Float64Array(function(tn) {
				var j = .25 * bD.tp.tq(.6) * i.j2;
				return Math.max(Math.floor(tn / j), 1)
			}(tn)),
			tu = bf.tu,
			tv = (tn - (tt.length + 1) * bf.gap) / (tt.length * i.l);
		for (tt.fill(tu), aC = 0; aC < tj.length; aC++) qM = (fo = tj[aC].tV).style, k = bD.tw.min(tt), hK = tt.indexOf(k), qM.top = bD.tp.tx(k), qM.left = bD.tp.tx(tu + hK * (tv + tu)), qM.width = bD.tp.tx(tv), bD.tp.ty(fo, 5), tt[hK] += fo
			.offsetHeight + 3 * tu;
		tV.style.height = bD.tp.tx(bD.tw.max(tt) - 2 * tu)
	}
	this.tk = tV, this.tl = tj, this.resize = function() {
		var aC;
		for (aC = 0; aC < tj.length; aC++) tj[aC].resize();
		ts(), ts()
	}, tV.style.width = "100%", tV.style.maxWidth = "100%", ti.style.lineHeight = "1.5em", ti.style.overflowX = "hidden", ti.style.overflowY = "auto";
	for (var aC = 0; aC < tj.length; aC++) tV.appendChild(tj[aC].tV);
	ti.appendChild(tV)
}

function x(tz, u0, u1, u2, u3) {
	var self, u4 = document.createElement("button"),
		u7 = (this.button = u4, this.u5 = u0, this.u6 = u1, 0);

	function uC() {
		var uI;
		bM.uH() || (u7 = 1, uI = bD.color.uJ(u1), !1 !== u2 && 0 < uI[0] && uI[0] < 255 && uI[0] === uI[1] && uI[0] === uI[2]) || (128 < uI[0] && 128 < uI[1] && 128 < uI[2] ? u4.style.backgroundColor = bD.color.uK(u1, -50) : u4.style
			.backgroundColor = bD.color.uK(u1, uI[3] && uI[3] < 120 ? 150 : 50))
	}

	function uB() {
		if (u2) {
			var uI = bD.color.uJ(u1);
			if (uI[0] === uI[1] && uI[0] === uI[2]) return
		}
		u0 && ((uI = u0(this)) ? 2 === uI && uC() : uM(this))
	}

	function uE() {
		u7 = 0, this.style.backgroundColor = u1
	}

	function uD() {
		uM(this)
	}

	function uM(fo) {
		u7 = 0, fo.style.backgroundColor = u1, fo.blur()
	}
	this.uA = function(uF) {
		uF = 1.1 - Math.min(.01 * tz.length, .6) + .2 * uF;
		u4.style.fontSize = uF.toFixed(1) + "em"
	}, this.u9 = function(ev) {
		ev ? 1 === ev ? ev = bE.qm : 2 === ev && (u2 = 1, ev = bE.qm) : (u2 = 0, ev = bE.qW), this.u6 = u1 = ev, u4.style.backgroundColor = ev, u7 && uC()
	}, self = this, u4.innerHTML = tz, u4.style.color = u3 ? bE.rg : bE.qa, u4.style.userSelect = "none", u4.style.outline = "none", u4.style.overflowWrap = "break-word", self.u9(u1), u4.style.border = "none", u4.style.font = "inherit", self.uA(
		0), u4.style.padding = "0em 0.3em", u4.onclick = uB, u4.addEventListener("mouseover", uC), u4.addEventListener("mouseout", uD), u4.addEventListener("focus", uC), u4.addEventListener("blur", uE)
}

function uN(pC, ti) {
	var tV;
	this.resize = function() {
		for (var aC = 0; aC < pC.length; aC++) bD.tp.ty(pC[aC].button);
		tV.style.gap = tV.style.padding = bD.tp.tx(bf.tu)
	}, (tV = document.createElement("div")).style.display = "grid", tV.style.gridTemplateColumns = "repeat(auto-fill, minmax(9.5em, 1fr))", tV.style.overflowY = "auto", tV.style.gridAutoRows = "5.3em", tV.style.maxHeight = "100%";
	for (var aC = 0; aC < pC.length; aC++) pC[aC].uA(1), tV.appendChild(pC[aC].button);
	ti.appendChild(tV)
}

function uP(uQ, uR) {
	var uS = document.createElement("div"),
		p2 = (this.e = uS, document.createElement("div")),
		uT = document.createElement("div"),
		uU = 96,
		uV = ["Team", "Battle Royale", "No Full-Sending", "1v1", "Zombie"],
		uW = ["", "battleRoyale", "noFullSending", "oneVsOne", "zombie"],
		uX = [],
		uY = null,
		uZ = -2,
		ua = -2,
		ub = 0,
		uc = 0;

	function ud(tV, qQ) {
		tV.style.display = "flex", tV.style.alignItems = "center", tV.style.gap = "0.4em", tV.style.padding = "0 0.5em", tV.style.color = bE.qa, tV.style.whiteSpace = "nowrap", tV.style.userSelect = "none", tV.style.cursor = "pointer";
		var canvas = document.createElement("canvas"),
			ex = (canvas.width = canvas.height = uU, canvas.style.width = canvas.style.height = canvas.style.minWidth = "1.3em", canvas.style.pointerEvents = "none", document.createElement("span"));
		return ex.textContent = 0 <= qQ ? uV[qQ] : L(20), tV.appendChild(canvas), tV.appendChild(ex), {
			tV: tV,
			p9: canvas.getContext("2d", {
				alpha: !0
			}),
			ex: ex,
			qQ: qQ
		}
	}

	function ue(uk) {
		uR ? bD.tp.ty(p2, 6) : (bD.tp.ty(p2), uk && bD.tp.ty(p2, uc ? 1 : 2, bE.qT))
	}

	function uh() {
		uT.hidden = !0, ue(0), document.removeEventListener("pointerdown", ul, !0)
	}

	function ul(event) {
		uS.contains(event.target) || uh()
	}

	function um(p9, qQ) {
		return p9.clearRect(0, 0, uU, uU), qQ < 0 || (0 === qQ ? (bk.un(p9, 3, uU), 1) : ac.uo() && (p9.drawImage(ac.up(uW[qQ]), 0, 0, uU, uU), 1))
	}
	this.nY = function(qQ) {
			var aC;
			if (!ub && ac.uo())
				for (ub = 1, aC = 0; aC < uX.length; aC++) um(uX[aC].p9, uX[aC].qQ);
			if (ua !== qQ)
				for (ua = qQ, aC = 0; aC < uX.length; aC++) uX[aC].tV.style.backgroundColor = uX[aC].qQ === qQ ? bE.qz : "";
			uZ !== qQ && (uY.ex.textContent = 0 <= qQ ? uV[qQ] : L(20), uY.ex.style.display = uR && 0 <= qQ ? "none" : "", uY.p9.canvas.style.display = 0 <= qQ ? "" : "none", uZ = um(uY.p9, qQ) ? qQ : -2)
		}, this.resize = function(k) {
			uS.style.height = bD.tp.tx(k), ue(!uT.hidden);
			for (var aC = 0; aC < uX.length; aC++) uX[aC].tV.style.height = bD.tp.tx(k)
		}, this.uq = function(ur) {
			uc = ur, uT.style.top = ur ? "" : "100%", uT.style.bottom = ur ? "100%" : ""
		}, uS.style.position = "absolute", uS.style.zIndex = "1", uS.style.font = "inherit", uS.translate = !1, uY = ud(p2, -2), p2.style.boxSizing = "border-box", p2.style.width = p2.style.height = "100%", p2.style.justifyContent = "center", p2
		.style.backgroundColor = uR ? bE.rv : bE.qT, ue(0);
	var uf = document.createElement("span");
	uf.textContent = "▾", p2.appendChild(uf), p2.addEventListener("click", function() {
		uT.hidden ? (uT.hidden = !1, ue(1), document.addEventListener("pointerdown", ul, !0)) : uh()
	}), uT.style.position = "absolute", uT.style.top = "100%", uT.style.minWidth = "100%", uT.style.left = uR ? "0" : "50%", uT.style.transform = uR ? "" : "translateX(-50%)", uT.style.backgroundColor = bE.qT, bD.tp.ty(uT), uT.hidden = !0;
	for (var aC = -1; aC < uV.length; aC++) {
		var ui = ud(document.createElement("div"), aC);
		! function(ui) {
			ui.tV.addEventListener("click", function() {
				uh(), uQ(ui.qQ)
			})
		}(ui), uX.push(ui), uT.appendChild(ui.tV)
	}
	uS.appendChild(p2), uS.appendChild(uT)
}

function us(ut, uu, uv) {
	this.fs = 0, this.fu = 0, this.j = 0, this.k = 0, this.resize = function() {
		this.k = Math.min(bD.tp.tq(uv || .5) * ut[1] * i.j2, i.k - 2 * bf.gap), this.j = Math.min(this.k * (ut[0] / ut[1]), i.j - 2 * bf.gap), this.k = ut[1] * this.j / ut[0], this.fs = bf.gap + uu[0] * (i.j - this.j - 2 * bf.gap), this.fu = bf
			.gap + uu[1] * (i.k - this.k - 2 * bf.gap)
	}, this.uw = function() {
		return this.fs + .5 * this.j
	}
}

function ux(uy, uz) {
	var v7, v8, vB, self, qF = document.createElement("div"),
		v0 = document.createElement("div"),
		v1 = document.createElement("div"),
		v2 = null,
		v9 = (this.v3 = new v4({
			value: "",
			eU: -1
		}, 0, v5, function(e) {
			e.target.value = bD.pi.vG(e.target.value), v2.vF.textContent = 255 - e.target.value.length, c0.pR.pf(e.target.value), vB.nY(c0.pT.qO(e.target.value))
		}), new vA(0)),
		vC = 0;

	function v5() {
		uy()
	}
	this.vE = function() {
			v2.vF.textContent = 255 - this.v3.e.value.length, c0.pR.pf(this.v3.e.value), vB.nY(c0.pT.qO(this.v3.e.value))
		}, this.show = function(ti) {
			ti.appendChild(qF), ti.appendChild(v1), this.resize(ti)
		}, this.vH = function(ti) {
			u.removeChild(ti, qF), u.removeChild(ti, v1)
		}, this.resize = function(ti) {
			vC = ti ? ti.offsetHeight : vC;
			var ti = bD.tp.vJ(.04, .75),
				vK = Math.max(ti, vC - ti),
				vL = i.j / i.l,
				vM = .7 * vL,
				vN = bD.tp.tx(vC - ti - vK),
				vK = (v1.style.height = bD.tp.tx(ti), qF.style.height = bD.tp.tx(vK), i.k > i.j || a1.a2.j1() ? (v1.style.top = vN, qF.style.top = bD.tp.tx(vC - vK), bD.tp.ty(qF, 8), vB.uq(0)) : (qF.style.top = vN, v1.style.top = bD.tp.tx(vC - ti),
					bD.tp.ty(qF, 2), vB.uq(1)), 1.6 * ti),
				vN = (v8.button.style.width = bD.tp.tx(ti), bD.tp.ty(v8.button, 6), v9.resize(.6 * ti), vB.e.style.left = bD.tp.tx(ti), vB.e.style.width = bD.tp.tx(vK), vB.e.style.fontSize = bD.tp.tx(.5 * ti), vB.resize(ti), vB.nY(c0.pT.qO(this.v3.e
						.value)), this.v3.e.style.left = bD.tp.tx(ti + vK), this.v3.e.style.width = bD.tp.tx(vM - ti - vK), this.v3.e.style.fontSize = v7.button.style.fontSize = bD.tp.tx(.5 * ti), bD.tp.ty(this.v3.e, 6), v7.button.style.left = bD.tp
					.tx(vM), v7.button.style.width = bD.tp.tx(vL - vM), .385 * ti);
			a1.a2.j1() && (vN *= .8 - .12 * (i.j > i.k)), v0.style.marginLeft = v0.style.marginRight = bD.tp.tx(.5 * vN), v0.style.fontSize = bD.tp.tx(vN), c0.pP.q9(1)
		}, (self = this).v3.e.maxLength = 255, qF.style.position = "absolute", qF.style.left = "0", qF.style.width = "100%", qF.style.overflowX = "hidden", qF.style.overflowY = "auto", qF.style.font = "inherit", qF.style.backgroundColor = bE.qY, v0
		.style.font = "inherit", v1.style.position = "absolute", v1.style.left = "0", v1.style.width = "100%", self.v3.e.setAttribute("placeholder", L(21)), self.v3.e.style.position = "absolute", self.v3.e.style.top = "0", self.v3.e.style.height =
		"100%", self.v3.e.style.backgroundColor = bE.qV, self.v3.e.style.textAlign = "center", (v7 = new x(L(22), v5)).button.top = "0", v7.button.style.position = "absolute", v7.button.style.height = "100%", v7.u9(bE.rv), v2 = new vD("255", v7
			.button, 1, 1), (v8 = new x("", function() {
			return c0.pR.pd(self.v3.e.value), v8.u9(c0.pR.pc() ? bE.qz : bE.rv), 0
		})).button.style.position = "absolute", v8.button.style.top = "0", v8.button.style.left = "0", v8.button.style.height = "100%", v8.button.style.padding = "0", v8.u9(bE.rv), v9.canvas.style.display = "block", v9.canvas.style.margin = "auto",
		v8.button.appendChild(v9.canvas), (vB = new uP(function(qQ) {
			var e = self.v3.e;
			e.value = c0.pT.qP(e.value, qQ).substring(0, 255), self.vE()
		}, 1)).e.style.top = "0", vB.nY(-1), qF.appendChild(v0), v1.appendChild(v8.button), v1.appendChild(vB.e), v1.appendChild(self.v3.e), v1.appendChild(v7.button), c0.dv(qF, v0)
}

function vQ(vR, tz, vS) {
	function click() {
		var value = 1 - vR.value;
		this.textContent = (value ? "🟩 " : "⬜ ") + tz, void 0 !== vR.eU ? bm.s7.q9(vR.eU, value) : vR.value = value, vS && vS(value)
	}
	var e;
	tz = tz || L(23), this.e = document.createElement("p"), (e = this.e).textContent = (vR.value ? "🟩 " : "⬜ ") + tz, e.style.margin = "0", e.style.marginBottom = "0.5em", e.style.cursor = "pointer", e.addEventListener("click", click)
}

function vT(ti, tc) {
	var tV = document.createElement("div");
	this.tk = tV, this.resize = function() {
		tV.style.padding = bD.tp.tx(bf.tu), tV.style.lineHeight = bD.tp.tx(bD.tp.vJ(.035))
	}, ti.style.overflowX = "hidden", ti.style.overflowY = "auto", tV.innerHTML = tc, ti.appendChild(tV)
}

function vU(vV) {
	var tV = document.createElement("div");
	this.e = tV, this.vW = vV, this.resize = function() {
		for (var fl = vV.length, aC = 1; aC < fl; aC++) bD.tp.ty(vV[aC], 4)
	};
	var aC, fl = vV.length;
	for (tV.style.width = "100%", tV.style.height = "2.7em", tV.style.marginTop = "0.6em", tV.style.border = "inherit", aC = 0; aC < fl; aC++) vV[aC].style.verticalAlign = "top", vV[aC].style.width = (100 / fl).toFixed(2) + "%", vV[aC].style.height =
		"100%", vV[aC].style.fontSize = "0.75em", tV.appendChild(vV[aC])
}

function vX(vY, u1, vZ, va) {
	this.tV = document.createElement("div"), this.pC = vY;
	var vb = 0;
	this.resize = function(ti, vd) {
		var fl = vY.length;
		if (!vZ)
			for (var aC = 1; aC < fl; aC++) bD.tp.ty(vY[aC].button, 4);
		if (va)
			for (aC = 0; aC < fl; aC++) vY[aC].button.style.width = va[aC] + "%";
		else {
			for (var ve = 0, aC = 0; aC < fl; aC++) ve += vY[aC].button.offsetWidth;
			if (ti && (vb = ti.offsetWidth), vd && ve < vb)
				for (aC = 0; aC < fl; aC++) vY[aC].button.style.width = (100 * vY[aC].button.offsetWidth / ve).toFixed(2) + "%";
			else
				for (aC = 0; aC < fl; aC++) vY[aC].button.style.width = "auto";
			vd || this.resize(ti, 1)
		}
	};
	var vc = this;
	vc.tV.style.height = vc.tV.style.maxHeight = "100%";
	for (var aC = 0; aC < vY.length; aC++) vY[aC].u9(u1), vY[aC].button.style.height = "100%", vY[aC].button.style.padding = "0.0em 0.9em", vY[aC].button.style.whiteSpace = "pre", vc.tV.appendChild(vY[aC].button)
}

function dq() {
	var vf = 2e3,
		vg = 2,
		vh = document.createElement("div"),
		vi = 0,
		vj = "",
		vk = 0,
		vl = 0,
		vm = 0;

	function vp(vo) {
		clearTimeout(vm), vk = vo.clientX, vl = vo.clientY, vm = setTimeout(vr, vf)
	}

	function vq(vo) {
		var jB;
		!vj || (jB = vo.clientX - vk) * jB + (jB = vo.clientY - vl) * jB < vg * vg || (fH(), vp(vo))
	}

	function vr() {
		var j, gap, vt, k;
		vj && !bM.uH() && (vh.textContent = vj, vh.style.font = bD.tp.vs(0, bD.tp.vJ(.014)), vh.style.maxWidth = bD.tp.vJ(.3) + "px", bD.tp.ty(vh, 5), vi = 1, document.body.appendChild(vh), j = vh.offsetWidth, k = vh.offsetHeight, gap = bD.tp.vJ(
			.012), vt = i.j / i.l, (k = vl - k - gap) < 0 && (k = vl + 2 * gap), vh.style.left = bO.j0(vk - j / 2, 0, Math.max(0, vt - j)) + "px", vh.style.top = k + "px")
	}

	function fH() {
		vi && (vi = 0, u.removeChild(document.body, vh))
	}
	this.vn = function(e, pe) {
		e.addEventListener("mouseover", function(vo) {
			vj = pe, vp(vo)
		}), e.addEventListener("mousemove", vq), e.addEventListener("mouseout", by.vH), e.addEventListener("click", by.vH)
	}, this.vH = function() {
		clearTimeout(vm), vj = "", fH()
	}, vh.style.position = "fixed", vh.style.backgroundColor = bE.qW, vh.style.color = bE.qa, vh.style.pointerEvents = "none", vh.style.zIndex = "6", vh.style.padding = "0.2em 0.5em"
}

function vu() {
	var e;
	this.e = document.createElement("hr"), this.resize = function() {
		bD.tp.ty(this.e, 8, bE.qj)
	}, (e = this.e).style.marginBottom = e.style.marginTop = "0.65em", e.style.marginLeft = e.style.marginRight = "-4%", e.style.border = "none"
}

function vv() {
	var vk, vl, vh = document.createElement("div"),
		vw = document.createElement("div"),
		vi = 0,
		vx = 0;
	this.show = function(fs, fu, pe, vy, vz, ev) {
			if (vi) {
				if (!vy) return;
				this.vH()
			}
			fs === fu && -1 === fs ? (fs = vk, fu = vl) : (vk = fs, vl = fu);
			var w0 = Math.floor(bD.tp.vJ(.018)),
				vz = (fs = Math.max(w0 + 2, fs), vz || (vx = vy), vi = 1, i.j / i.l),
				vy = (vh.style.whiteSpace = "pre", vh.textContent = pe, bD.tp.ty(vh, 5), vh.style.font = bD.tp.vs(0, bD.tp.vJ(.015)), vh.style.padding = "0.3em 0.6em", vh.style.left = fs + "px", vh.style.top = "0px", document.body.appendChild(vh),
					fs + vh.offsetWidth - vz),
				pe = (0 < vy && (fs -= vy, fs = Math.max(w0 + 1, fs), vh.style.left = fs + "px", fs < w0 + 2) && (vh.style.whiteSpace = "pre-wrap"), vh.offsetHeight);
			vh.style.top = fu - pe + vx * bf.w3 + "px", fs -= w0, vw.style.backgroundColor = bD.color.qS(ev >> 12 << 2, (ev >> 6 & 63) << 2, (63 & ev) << 2), vw.style.left = fs + "px", vw.style.top = vh.style.top, vw.style.width = w0 + "px", vw.style
				.height = pe + "px", bD.tp.ty(vw, 4), bD.tp.ty(vw, 8), bD.tp.ty(vw, 2), document.body.appendChild(vw)
		}, this.vH = function(w4) {
			if (vi) {
				if (w4 && vx) return 0;
				vi = 0, u.removeChild(document.body, vh), u.removeChild(document.body, vw)
			}
			return 1
		}, vh.style.position = "absolute", vh.style.backgroundColor = bE.qW, vh.style.color = bE.qa, vh.style.pointerEvents = "none", vh.style.zIndex = "5", vh.style.maxWidth = "100%", vw.style.position = "absolute", vw.style.color = bE.qa, vw.style
		.pointerEvents = "none", vw.style.zIndex = "5"
}

function v4(w5, type, w6, w7) {
	var e;
	this.e = document.createElement("input"), (e = this.e).type = type ? "number" : "text", e.id = "input" + u.z.w8++, e.value = w5.value, e.style.width = "100%", e.style.userSelect = "none", e.style.outline = "none", e.style.resize = "none", e.style
		.border = "inherit", e.style.font = "inherit", e.style.color = bE.qa, e.style.backgroundColor = bE.qT, e.style.fontSize = "1em", e.style.padding = "0.1em 0.2em", e.addEventListener("focus", function() {
			i.w9++
		}), e.addEventListener("blur", function() {
			i.w9--, -1 !== w5.eU && bm.s7.q9(w5.eU, e.value)
		}), e.addEventListener("keypress", function(event) {
			"Enter" === event.key && (event.preventDefault(), -1 !== w5.eU && bm.s7.q9(w5.eU, e.value), w6 ? w6() : e.blur())
		}), w7 && e.addEventListener("input", function(qD) {
			w7(qD)
		})
}

function wA(ti, data, wB) {
	var fl = data.wC.length,
		wD = document.createElement("div"),
		wE = document.createElement("div"),
		pW = document.createElement("div"),
		wF = new Array(fl),
		tj = new Array(fl),
		wG = new Array(data.wH.length),
		wI = bD.color.qU(70, 70, 0, .35);

	function uK() {
		this.style.backgroundColor = bD.color.uK(wI, 160)
	}

	function wP() {
		this.style.backgroundColor = wI
	}

	function ts() {
		var g4;
		for (ti.style.font = bD.tp.vs(0, bD.tp.wW(.026, .5, .03)), aC = 1; aC < wG.length; aC++) bD.tp.ty(wG[aC], 4);
		if (bD.tp.ty(wD, 2), fl) {
			for (var iF, wX = wD.offsetWidth, wY = pW.offsetWidth, aC = 0; aC < wG.length; aC++) iF = .01 * data.wO[aC] * wY, wG[aC].style.width = (100 * iF / wX).toFixed(2) + "%";
			var m4 = data.wC[0].length;
			for (aC = 0; aC < fl; aC++)
				for (bD.tp.ty(wF[aC], 2), g4 = 1; g4 < m4; g4++) bD.tp.ty(tj[aC][g4], 4);
			wE.wJ && (wE.scrollTop = wE.wJ)
		}
	}
	this.resize = function() {
			ts(), ts()
		}, ti.style.display = "flex", ti.style.flexDirection = "column", wE.style.overflowX = "hidden", wE.style.overflowY = "auto", wE.addEventListener("scroll", function() {
			this.wJ = this.scrollTop, wB && wB.wK && (u.z.wL[wB.wK] = this.scrollTop)
		}),
		function() {
			var fo, aC, wC = data.wC,
				m4 = fl ? wC[0].length : 0;
			for (aC = 0; aC < fl; aC++) {
				wF[aC] = document.createElement("div"), wF[aC].style.backgroundColor = function(aC) {
					return aC % 2 == 1 ? bD.color.qU(130, 130, 130, .35) : bE.qZ
				}(aC), wF[aC].style.width = "100%", wF[aC].style.display = "flex", tj[aC] = new Array(m4);
				for (var g4 = 0; g4 < m4; g4++) tj[aC][g4] = fo = document.createElement("div"), fo.style.display = "flex", fo.style.justifyContent = "center", fo.style.wordBreak = "break-all", fo.style.padding = "0.4em 0em", fo.style.width = data
					.wO[g4] + "%", fo.textContent = wC[aC][g4].gD, 1 === wC[aC][g4].em && (fo.name = "" + aC, fo.style.color = bE.rg, fo.style.backgroundColor = wI, fo.addEventListener("mouseover", uK), fo.addEventListener("mouseout", wP), function(
						fo, pm, wR) {
						2147483647 !== wR && fo.addEventListener("click", function() {
							bG.a8(30), bG.a9(30, pm), bK.dv(bG.aD), this.style.backgroundColor = wI, u.v(8, u.wS, new wT(25, {
								action: 0,
								pm: bI.fC.wU(bI.fC.wV(5)),
								wR: wR
							}))
						})
					}(fo, wC[aC][g4].pm, wC[aC][g4].wR)), wF[aC].appendChild(fo)
			}
			for (wD.style.display = "flex", wD.style.backgroundColor = bD.color.qU(0, 120, 0, .35), aC = 0; aC < wG.length; aC++) wG[aC] = fo = document.createElement("div"), fo.style.display = "flex", fo.style.justifyContent = "center", fo.style
				.wordBreak = "break-all", fo.style.padding = "0.4em 0em", fo.style.width = data.wO[aC] + "%", fo.innerHTML = data.wH[aC], wD.appendChild(fo)
		}();
	for (var aC = 0; aC < fl; aC++) pW.appendChild(wF[aC]);
	wE.appendChild(pW), ti.appendChild(wD), ti.appendChild(wE), wB && wB.wK && (wE.wJ = u.z.wL[wB.wK])
}

function wZ() {
	var wd, we, wa = document.createElement("div"),
		wb = document.createElement("div"),
		wc = document.createElement("div"),
		pW = document.createElement("div"),
		pC = [],
		eP = [L(24), L(25), L(26), L(27), L(28), L(29), L(30), L(31)],
		wf = [1, 2, 3, 0, 9, 10, 11, 13];

	function wh(aC) {
		u.v(8, 0, new wT(21, {
			wj: wf[aC],
			wk: 0,
			wl: 10
		}))
	}
	this.show = function() {
			this.q9(u.z.wm), document.body.appendChild(wa)
		}, this.vH = function() {
			u.removeChild(document.body, wa)
		}, this.q9 = function(wm) {
			for (var wn = [3, 0, 1, 2, 4, 5, 6, 7], aC = 0; aC < pC.length; aC++) {
				var j = wm[aC];
				wd[wn[aC]][1].vF.textContent = j || ""
			}
		}, this.resize = function() {
			var aC, wo = bf.gap,
				k = bD.tp.wp(.085),
				j = Math.min(4 * k, i.j - 2 * wo),
				fl = pC.length;
			for (bD.tp.wq(wa, wo, i.k - wo - k, j, k), bD.tp.ty(wa), bD.tp.ty(wb, 6), aC = 0; aC < fl - 1; aC++) bD.tp.ty(pC[aC].button, 6);
			for (aC = 0; aC < fl; aC++) wd[aC][0].resize(), wd[aC][1].resize();
			for (pC[0].fs = 0, pC[0].button.style.left = bD.tp.tx(pC[0].fs), pC[0].button.style.width = bD.tp.wr(1.7 * k), aC = 1; aC < fl; aC++) pC[aC].fs = pC[aC - 1].fs + pC[aC - 1].button.offsetWidth, pC[aC].button.style.left = bD.tp.tx(pC[aC]
				.fs);
			if (!we) {
				if (!ac.uo()) return;
				(we = ac.get(14)).style.width = "24%", we.style.position = "absolute", wb.appendChild(we)
			}
			we.style.left = bD.tp.tx(0), we.style.top = "7%", wc.ws && (wc.scrollLeft = wc.ws)
		}, wa.style.position = "absolute", wb.style.width = "25%", wb.style.height = "100%", wb.style.backgroundColor = bE.qW, wc.style.position = "absolute", wc.style.width = "75%", wc.style.height = "100%", wc.style.backgroundColor = bE.qW, wc
		.style.top = wc.style.right = bD.tp.tx(0), bD.tp.wg(wc), pW.style.height = pW.style.maxHeight = "100%", pC.push(new x("", function() {
			wh(0)
		}, bE.rM)), pC.push(new x("", function() {
			wh(1)
		}, bE.rN)), pC.push(new x("", function() {
			wh(2)
		}, bE.rF)), pC.push(new x("", function() {
			wh(3)
		}, bE.qy)), pC.push(new x("", function() {
			wh(4)
		}, bE.rr)), pC.push(new x("", function() {
			wh(5)
		}, bE.rn)), pC.push(new x("", function() {
			wh(6)
		}, bE.rr)), pC.push(new x("", function() {
			wh(7)
		}, bE.qR)), wd = new Array(pC.length);
	for (var aC = 0; aC < pC.length; aC++) pC[aC].button.style.position = "absolute", wd[aC] = [new wi(eP[aC], pC[aC].button, .25, .45), new wi("", pC[aC].button, .53, .84, 1)], pC[aC].button.style.height = pC[aC].button.style.maxHeight = "100%", pC[
		aC].button.top = bD.tp.tx(0), pW.appendChild(pC[aC].button);
	wc.appendChild(pW), wa.appendChild(wb), wa.appendChild(wc)
}

function wt(wu, wv, uy, uz, ww) {
	var wx = document.createElement("div"),
		wy = document.createElement("div"),
		wz = document.createElement("div"),
		px = document.createElement("div"),
		x0 = document.createElement("div"),
		x1 = document.createElement("div"),
		x2 = document.createElement("span"),
		x3 = document.createElement("div"),
		x9 = (this.x4 = new ux(uy, uz), this.x5 = new x6(uz), this.x7 = new x8(ww), 2);
	this.xD = function(xE) {
		xE = (xE / 10).toFixed(1) + "%";
		x1.style.width = xE, x2.innerHTML = xE
	}, this.xF = function(xG) {
		(0 === x9 ? this.x4 : 1 === x9 ? this.x5 : this.x7).vH(px), (0 === (x9 = xG) ? this.x4 : 1 === xG ? this.x5 : this.x7).show(px)
	}, this.xH = function() {
		return wy
	}, this.show = function() {
		document.body.appendChild(wx)
	}, this.vH = function() {
		u.removeChild(document.body, wx)
	}, this.resize = function() {
		var xI = 1 - .4 * a1.a2.j1() * (i.j > 1.6 * i.k),
			xJ = bD.tp.vJ(.05 * xI),
			xK = 1.3 * xJ,
			xL = i.k > i.j,
			xM = bD.tp.vJ(.06 * xI + .03 * xL),
			xL = bD.tp.vJ(.02 * xI + .01 * xL),
			xO = bD.tp.vJ(.025);
		wx.style.font = bD.tp.vs(0, xO), wz.style.font = bD.tp.vs(0, .9 * xO), x3.style.font = bD.tp.vs(0, .9 * xO), xI < 1 && (xI = bD.tp.vs(0, xI * xO), wz.style.font = xI, x3.style.font = xI, x0.style.font = xI), wy.style.height = bD.tp.tx(
			xK), wy.style.font = bD.tp.vs(0, .72 * xJ), bD.tp.ty(wy, 2), wz.style.top = bD.tp.tx(xK), wz.style.height = bD.tp.tx(xM), bD.tp.ty(wz, 2), px.style.top = bD.tp.tx(xK + xM), px.style.height = bD.tp.tx(i.k / i.l - xK - 2 * xM - xL), x0
			.style.top = bD.tp.tx(i.k / i.l - xM - xL), x0.style.height = bD.tp.tx(xL), bD.tp.ty(x0, 8), x2.style.font = bD.tp.vs(0, .8 * xL), x3.style.top = bD.tp.tx(i.k / i.l - xM), x3.style.height = bD.tp.tx(xM), bD.tp.ty(x3, 8), wu.resize(
			wx), wv.resize(wx), 0 === x9 ? this.x4.resize(px) : (1 === x9 ? this.x5 : this.x7).resize()
	};
	uy = this;
	wx.style.position = "absolute", wx.style.top = "0", wx.style.left = "0", wx.style.width = "100%", wx.style.height = "100%", wx.style.backgroundColor = bE.qZ, bM.uH() || (wx.style.backdropFilter = "blur(4px)", wx.style.webkitBackdropFilter =
			"blur(4px)"),
		__fx.customLobby.isActive() && (wx.style.display = "none"), wy.style.position = "absolute", wy.style.top = "0", wy.style.left = "0", wy.style.width = "100%", wy.style.display = "flex", wy.style.alignItems = "center", wy.translate = !1;
	for (var h = [wz, x3], aC = 0; aC < h.length; aC++) h[aC].style.position = "absolute", h[aC].style.left = "0", h[aC].style.width = "100%", bD.tp.wg(h[aC]);
	px.style.position = "absolute", px.style.left = "0", px.style.width = "100%", px.style.font = "inherit", x0.style.position = "absolute", x0.style.left = "0", x0.style.width = "100%", x1.style.position = "absolute", x1.style.top = "0", x1.style
		.left = "0", x1.style.height = "100%", x1.style.width = "50%", x1.style.backgroundColor = bE.qw, x2.innerHTML = "", x2.style.position = "absolute", x2.style.top = "50%", x2.style.left = "50%", x2.style.transform = "translate(-50%, -50%)", x2
		.translate = !1, wy.appendChild(function() {
			var xC = document.createElement("h1");
			return xC.textContent = L(32), xC.style.margin = "0 auto 0.55em auto", xC.style.fontFamily = "Arial Black, system-ui", xC.style.fontSize = "inherit", xC.style.fontWeight = "inherit", xC
		}()), wz.appendChild(wu.tV), x0.appendChild(x1), x0.appendChild(x2), x3.appendChild(wv.tV), wx.appendChild(wy), wx.appendChild(wz), wx.appendChild(px), wx.appendChild(x0), wx.appendChild(x3), wx.className = "fx-lobby", px.className =
		"fx-panel", x0.className = "fx-progress", uy.x7.show(px)
}

function x8(ww) {
	var wx = document.createElement("div"),
		xQ = [],
		wf = [],
		uU = 96,
		xR = new uP(function(qQ) {
			bq.fI && (bq.pR.set(qQ), u.xS(29).xT())
		}, 0),
		xU = ["battleRoyale", "oneVsOne", "zombie", "noFullSending"];

	function xk(e) {
		e.style.position = "absolute", e.style.top = e.style.left = "0", e.style.width = e.style.height = "100%", e.style.pointerEvents = "none"
	}

	function xY(button, xy) {
		var tV = document.createElement("div");
		return tV.style.position = "absolute", tV.style.left = "0", tV.style.width = "100%", tV.style.height = "20%", tV.style.pointerEvents = "none", tV.style.backgroundColor = bE.qT, xy ? tV.style.top = "0" : tV.style.bottom = "0", button
			.appendChild(tV), tV
	}

	function xb(xz, y0) {
		var tV = document.createElement("div");
		return tV.style.position = "absolute", tV.style.top = "0", tV.style.width = "20%", tV.style.height = "100%", y0 ? tV.style.left = "0" : tV.style.right = "0", xz.appendChild(tV), tV
	}

	function xm(y1) {
		var canvas = document.createElement("canvas");
		return canvas.width = canvas.height = 64, xk(canvas), canvas.style.top = canvas.style.left = "10%", canvas.style.width = canvas.style.height = "80%", y1.appendChild(canvas), canvas.getContext("2d", {
			alpha: !0
		})
	}

	function xf(xz, left, right, width) {
		var tV = document.createElement("div");
		return tV.style.position = "absolute", tV.style.top = "50%", tV.style.transform = "translateY(-50%)", tV.style.left = left, tV.style.right = right, tV.style.width = width, tV.style.textAlign = "left", xz.appendChild(tV), {
			tV: tV,
			xt: y3(tV, 1.9),
			xi: y3(tV, 1)
		}
	}

	function y3(p1, fontSize) {
		var tV = document.createElement("div");
		return tV.style.fontSize = fontSize + "em", tV.style.lineHeight = "1.1", tV.style.whiteSpace = "nowrap", tV.style.overflow = "hidden", tV.style.textOverflow = "ellipsis", tV.style.textShadow = "0 0 0.25em black", p1.appendChild(tV), tV
	}

	function y4(e, pe) {
		e.textContent !== pe && (e.textContent = pe)
	}

	function y6(qD) {
		qD.canvas && (bq.y7.q1(qD.canvas), qD.canvas = null), qD.xs = ""
	}
	this.nY = function() {
			var tj = bq.tj.tj,
				fl = (wf = bq.pR.y5).length;
			if (xR.nY(bq.pR.qQ), fl !== xQ.length) {
				for (var aC = 0; aC < xQ.length; aC++) y6(xQ[aC]);
				for (wx.textContent = "", wx.appendChild(xR.e), xQ = new Array(fl), aC = 0; aC < fl; aC++) xQ[aC] = function(eU) {
					var button = document.createElement("button"),
						xX = (button.style.position = "absolute", button.style.backgroundColor = bE.qZ, button.style.color = bE.qa, button.style.outline = "none", button.style.userSelect = "none", button.style.cursor = "pointer", button.style
							.padding = "0", button.style.overflow = "hidden", bD.tp.xW(button, function() {
								ww(wf[eU], 0)
							}, function() {
								ww(wf[eU], 1)
							}), bD.tp.ty(button), xY(button, 1)),
						xZ = xY(button, 0),
						xa = xb(xX, 0),
						xc = xb(xZ, 1),
						xd = xb(xZ, 0),
						xe = xf(xX, "3%", "", "74%"),
						xg = xf(xZ, "20%", "", "30%"),
						xh = xf(xZ, "", "20%", "30%"),
						xj = (xh.tV.style.textAlign = "right", xg.xi.textContent = "Starts in", document.createElement("canvas"));
					return xj.width = xj.height = uU, xk(xj), xa.appendChild(xj), (button = {
						button: button,
						xX: xX,
						xZ: xZ,
						xl: xm(xc),
						xn: xm(xd),
						xo: 0,
						isContest: 0,
						xp: null,
						xa: xa,
						xj: xj,
						xq: xj.getContext("2d", {
							alpha: !0
						}),
						xr: -1,
						canvas: null,
						xs: "",
						map: xe.xt,
						xu: xe.xi,
						xv: xg.xt,
						xw: xh.xt,
						xx: xh.xi,
						hw: -1
					}).map.translate = !1, button.xu.translate = !1, button.xv.translate = !1, xg.xi.translate = !1, button
				}(aC), wx.appendChild(xQ[aC].button);
				this.resize()
			}
			for (aC = 0; aC < fl; aC++) {
				var g5 = tj[wf[aC]];
				xQ[aC].xs !== bq.y7.y8(g5.fR, g5.mapSeed) && y6(xQ[aC])
			}
			for (aC = 0; aC < fl; aC++) {
				var y9 = tj[wf[aC]],
					qD = xQ[aC],
					hw = y9.id === bq.tj.yA ? 1 + bq.tj.yB : 0,
					hE = bq.tj.yC(y9);
				y4(qD.map, bV.yD.yE[y9.fR]), y4(qD.xu, bq.tj.yF(y9.xu)), y4(qD.xv, bq.tj.yG(y9.yH)), y4(qD.xw, hE + (bq.tj.yI(y9) ? "/" + y9.ng : "")), y4(qD.xx, L(1 === hE ? 33 : 34)), qD.hw !== hw && (qD.hw = hw, qD.xX.style.backgroundColor = qD.xZ
					.style.backgroundColor = [bE.qT, bE.r6, bE.rY][hw], bD.tp.ty(qD.button, 5, [bE.qa, bE.r7, bE.rZ][hw]), qD.button.classList.toggle("fx-line", !hw)), ! function(qD) {
					!qD.xo && ac.uo() && (qD.xo = 1, qD.xl.drawImage(ac.up("clock"), 0, 0), qD.xn.drawImage(ac.up("userIcon"), 0, 0))
				}(qD), ! function(qD, xu) {
					qD.xr === xu || 7 <= xu && !ac.uo() || ((qD.xr = xu) < 7 ? bk.un(qD.xq, xu + 2, uU) : (qD.xq.clearRect(0, 0, uU, uU), qD.xq.drawImage(ac.up(xU[xu - 7]), 0, 0, uU, uU)))
				}(qD, y9.xu), ! function(qD, isContest) {
					qD.isContest === isContest || isContest && !ac.uo() || ((qD.isContest = isContest) ? (qD.xp || (qD.xp = function(qD) {
						var yO = ac.up("crown"),
							canvas = document.createElement("canvas");
						return canvas.width = yO.width, canvas.height = yO.height, canvas.getContext("2d", {
								alpha: !0
							}).drawImage(yO, 0, 0), canvas.style.position = "absolute", canvas.style.top = "50%", canvas.style.left = "50%", canvas.style.width = "55%", canvas.style.height = "auto", canvas.style.transform =
							"translate(-50%, -50%)", canvas.style.opacity = "0.5", canvas.style.pointerEvents = "none", qD.button.insertBefore(canvas, qD.xX), canvas
					}(qD)), qD.xp.hidden = !1) : qD.xp.hidden = !0)
				}(qD, y9.yL), ! function(qD, y9) {
					var canvas;
					qD.canvas || (canvas = bq.y7.yP(y9.fR, y9.mapSeed)) && (qD.canvas = canvas, qD.xs = bq.y7.y8(y9.fR, y9.mapSeed), xk(canvas), qD.button.insertBefore(canvas, qD.button.firstChild))
				}(qD, y9)
			}
		}, this.resize = function() {
			var fl = xQ.length,
				j = wx.offsetWidth,
				yQ = wx.offsetHeight,
				gap = bD.tp.vJ(.012),
				yR = bD.tp.vJ(.045),
				yR = (xR.e.style.top = bD.tp.tx(gap), xR.resize(yR), yR + gap),
				k = yQ - yR;
			if (!(0 === fl || 0 === j || k <= 0)) {
				for (var yT = 0, yU = 1, ev = 1; ev <= fl; ev++) {
					var rows = bO.gC(fl + ev - 1, ev),
						rows = Math.min((j - (ev + 1) * gap) / ev, (k - (rows + 1) * gap) / rows);
					yT < rows && (yT = rows, yU = ev)
				}
				for (var yQ = bO.gC(fl + yU - 1, yU), oC = (j - yU * yT - (yU - 1) * gap) / 2, oD = yR + (k - yQ * yT - (yQ - 1) * gap) / 2, aC = 0; aC < fl; aC++) {
					var qM = xQ[aC].button.style;
					qM.left = bD.tp.tx(oC + aC % yU * (yT + gap)), qM.top = bD.tp.tx(oD + bO.gC(aC, yU) * (yT + gap)), qM.width = qM.height = bD.tp.tx(yT), qM.fontSize = bD.tp.tx(.05 * yT)
				}
			}
		}, this.show = function(ti) {
			ti.appendChild(wx), this.nY(), this.resize()
		}, this.vH = function(ti) {
			u.removeChild(ti, wx)
		}, wx.style.position = "absolute", wx.style.top = "0", wx.style.left = "0", wx.style.width = wx.style.height = "100%", wx.style.overflow = "hidden", wx.style.font = "inherit", xR.e.style.left = "50%", xR.e.style.transform =
		"translateX(-50%)", wx.appendChild(xR.e)
}

function x6(uz) {
	var vF, y1, wx = document.createElement("div"),
		px = document.createElement("div"),
		yW = null,
		yX = null;
	this.nY = function() {
			px.textContent = "", bq.ya.yb && bq.ya.vH(1);
			for (var q4 = document.createDocumentFragment(), xw = bq.pu.yc, tj = bq.tj.tj, yd = 0, aC = 0; aC < tj.length; aC++) yd = yd || 8 === tj[aC].xu;
			for (yW.style.width = yW.style.maxWidth = yd ? "11.3em" : "10.3em", aC = 0; aC < xw.length; aC++) {
				var eU = bq.tj.ye(xw[aC].yf);
				! function(q4, qD, eU, yh) {
					var vF = yW.cloneNode(!0),
						y1 = vF.firstChild;
					y1.style.backgroundColor = 0 <= eU && qD.yi ? bE.rb : yX[eU < 0 ? 15 : Math.min(eU, 14)], 0 <= eU && (y1.textContent = "" + (eU + 1));
					vF.lastChild.textContent = bq.ly.yj(qD, yh), vF.style.color = bq.ly.yk(qD.yl), 11 === qD.yl && (vF.style.textShadow = "-1px -1px 0 lightgray,1px -1px 0 lightgray,-1px 1px 0 lightgray,1px 1px 0 lightgray");
					__fx.settings.highlightDuplicateIps && (y1 = __fx.utils.getDuplicateIpHighlightColor(qD, bq.pu.yc, "aJH")) && (vF.style.backgroundColor = y1, vF.style.borderRadius = "0.3em");
					__fx.settings.highlightSameClan && (eU = __fx.utils.getSameClanHighlightColor(qD, bq.ps, "username")) && (vF.style.backgroundColor ? vF.style.boxShadow = "inset 0 0 0 2px " + eU : vF.style.backgroundColor = eU, vF.style
						.borderRadius = "0.3em");
					bq.ly.ym(qD) && (vF.style.textDecoration = "underline"), qD.yn && (vF.style.textDecorationLine = "underline", vF.style.textDecorationStyle = "dotted");
					vF.onclick = function(e) {
						uz(e, qD)
					}, bM.uH() || (vF.onmouseover = function(e) {
						bq.ya.yo(vF, qD, 1)
					}), q4.appendChild(vF)
				}(q4, xw[aC], eU, 0 <= eU && 8 === tj[eU].xu)
			}
			px.appendChild(q4), px.classList.toggle("fx-wide", !!yd)
		}, this.show = function(ti) {
			ti.appendChild(wx)
		}, this.vH = function(ti) {
			u.removeChild(ti, wx)
		}, this.resize = function() {
			px.style.fontSize = bD.tp.tx(bD.tp.vJ(.02, .3))
		}, wx.style.top = "0", wx.style.left = "0", wx.style.width = wx.style.height = "100%", wx.style.overflowX = "hidden", wx.style.overflowY = "auto", wx.style.font = "inherit", px.style.font = "inherit", px.style.margin = "0.4em", wx
		.appendChild(px), wx.className = "fx-players-scroll", px.className = "fx-players", (vF = document.createElement("span")).style.cursor = "pointer", vF.style.margin = "0.2em 0.2em 0.2em 0.2em", vF.style.height = vF.style.maxHeight = "1.4em", vF
		.style.whiteSpace = "nowrap", vF.style.overflow = "hidden", vF.style.textOverflow = "ellipsis", vF.style.font = "inherit", vF.style.display = "inline-block", (y1 = document.createElement("span")).style.display = "inline-block", y1.style
		.width = y1.style.height = y1.style.lineHeight = "1.3em", y1.style.marginRight = "0.4em", y1.style.fontSize = "0.8em", y1.style.fontWeight = "bold", y1.style.textAlign = "center", y1.style.color = bE.qR, y1.style.textShadow = "none", y1.style
		.textDecoration = "none", y1.style.pointerEvents = "none", y1.translate = !1, vF.appendChild(y1), vF.appendChild(document.createTextNode("")), yW = vF, yX = function() {
			for (var h = ["rgb(0,200,0)", "rgb(150,220,0)", "rgb(250,225,0)", "rgb(255,150,0)", "rgb(240,85,0)"], aC = h.length; aC < 15; aC++) h.push("rgb(210,0,0)");
			return h.push("rgb(128,128,128)"), h
		}()
}

function yp(yq) {
	var wx = document.createElement("div"),
		v1 = document.createElement("div"),
		yr = [];

	function uC() {
		bM.uH() || (this.style.backgroundColor = bD.color.uK(bE.qW, 50))
	}

	function uD() {
		this.style.backgroundColor = bE.qW
	}
	this.q9 = function(yt, yu) {
			yr[2].textContent = yt + 1 + " / " + yu
		}, this.show = function(qD) {
			qD = bq.ly.q6(qD, bq.ly.q7(qD)), v1.appendChild(bq.q0.transform(qD)), document.body.appendChild(wx)
		}, this.resize = function() {
			var k = bD.tp.vJ(.03, .5);
			wx.style.width = 10 * k + "px", wx.style.font = bD.tp.vs(1, .75 * k), bD.tp.ty(wx, 4), v1.style.top = k + "px", v1.style.font = bD.tp.vs(0, .55 * k), bD.tp.ty(v1, 2), wx.style.height = k + v1.offsetHeight + "px";
			for (var aC = 0; aC < 3; aC++) bD.tp.ty(yr[aC], 6), yr[[0, 1, 3][aC]].style.width = 2 * k + "px";
			for (aC = 0; aC < 4; aC++) yr[aC].style.height = k + "px", bD.tp.ty(yr[aC], 2);
			yr[2].style.width = 4 * k + "px", yr[1].style.left = 2 * k + "px", yr[2].style.left = 4 * k + "px", yr[3].style.left = 8 * k + "px"
		}, this.yv = function() {
			for (var aC = 0; aC < 4; aC++) yr[aC].onclick = null, yr[aC].onmouseover = null, yr[aC].onmouseout = null;
			bq.q0 && v1.firstChild && bq.q0.q1(v1.firstChild), u.removeChild(document.body, wx), wx = v1 = yr = null
		}, wx.style.position = "absolute", wx.style.color = bE.qa, wx.style.zIndex = "3", wx.style.right = "0", wx.style.top = "0", v1.style.position = "absolute", v1.style.height = "auto", v1.style.color = bE.qa, v1.style.backgroundColor = bE.qW, v1
		.style.left = "0", v1.style.width = "100%", v1.style.overflowWrap = "break-word", wx.appendChild(v1);
	for (var aC = 0; aC < 4; aC++) yr[aC] = document.createElement("div"), yr[aC].style.position = "absolute", yr[aC].style.backgroundColor = bE.qW, yr[aC].style.color = bE.qa, yr[aC].style.top = "0", yr[aC].style.display = "flex", yr[aC].style
		.justifyContent = "center", yr[aC].style.alignItems = "center", yr[aC].style.userSelect = "none", yr[aC].style.outline = "none", yr[aC].style.font = "inherit", 2 !== (yr[aC].ys = aC) && (yr[aC].onclick = yq, yr[aC].onmouseover = uC, yr[aC]
			.onmouseout = uD), wx.appendChild(yr[aC]);
	yr[0].textContent = "◀", yr[1].textContent = "▶", yr[3].textContent = "✖"
}

function yw(yq) {
	var vh = document.createElement("div");

	function uC() {
		bM.uH() || (vh.style.backgroundColor = bD.color.uK(bE.qW, 50))
	}

	function uD() {
		vh.style.backgroundColor = bE.qW
	}
	this.q9 = function(yu) {
			vh.textContent = yu
		}, this.show = function() {
			document.body.appendChild(vh)
		}, this.resize = function() {
			var k = bD.tp.vJ(.03, .5);
			vh.style.width = 2 * k + "px", vh.style.height = k + "px", vh.style.font = bD.tp.vs(1, .75 * k), bD.tp.ty(vh, 4), bD.tp.ty(vh, 2)
		}, this.yv = function() {
			vh.onclick = null, vh.onmouseover = null, vh.onmouseout = null, u.removeChild(document.body, vh), vh = null
		}, vh.style.position = "absolute", uD(), vh.style.color = bE.qa, vh.style.zIndex = "3", vh.style.right = "0", vh.style.top = "0", vh.style.display = "flex", vh.style.justifyContent = "center", vh.style.alignItems = "center", vh.style
		.userSelect = "none", vh.style.outline = "none", vh.onclick = yq, vh.onmouseover = uC, vh.onmouseout = uD
}

function yx(vY, yy) {
	var wx = document.createElement("div"),
		yz = document.createElement("div"),
		uX = (yy = yy || 1, Math.floor((vY.length + yy - 1) / yy)),
		z0 = [],
		z1 = [],
		vi = (this.fs = 0, this.fu = 0);

	function z4() {
		bq.z5.vH()
	}
	this.pC = vY, this.show = function(fs, fu, z8) {
			if (vi) return [0, 0];
			vi = 1, this.fs = fs, this.fu = fu,
				function(self, z8) {
					var j = bD.tp.vJ(.16, .7),
						k = uX * j / 3,
						vt = (j *= yy, i.j / i.l),
						zA = i.k / i.l,
						oO = Math.min(1, Math.min(vt / j, zA / k));
					j *= oO, k *= oO, z8 && (self.fs += bD.tp.vJ(.03, .5)), self.fs = bO.j0(self.fs, 0, vt - j), self.fu = bO.j0(self.fu, 0, zA - k), yz.style.left = self.fs + "px", yz.style.top = self.fu + "px", yz.style.width = j + "px", yz.style
						.height = k + "px", yz.style.font = bD.tp.vs(0, .3 * k / uX), bD.tp.ty(yz, 5);
					for (var aC = 1; aC < z0.length; aC++) z1[aC][0] && bD.tp.ty(z0[aC], 8), z1[aC][1] && bD.tp.ty(z0[aC], 4)
				}(this, z8), document.body.appendChild(wx)
		}, this.vH = function() {
			vi && (vi = 0, wx.removeEventListener("click", z4), u.removeChild(document.body, wx))
		},
		function() {
			var aC, fl = vY.length;
			for (aC = 0; aC < fl; aC++) z0.push(vY[aC].button);
			for (aC = fl; 1 < yy && aC < uX * yy; aC++) {
				var e = document.createElement("div");
				e.style.backgroundColor = bE.qW, z0.push(e)
			}
			for (aC = 0; aC < z0.length; aC++) z1.push([aC % uX, Math.floor(aC / uX)])
		}();
	for (var aC = 0; aC < vY.length; aC++) new vD("" + (1 + aC), vY[aC].button, 0, 1);
	wx.style.position = "fixed", wx.style.top = "0", wx.style.left = "0", wx.style.width = "100%", wx.style.height = "100%", wx.style.zIndex = "5", yz.style.position = "absolute",
		function() {
			if (1 < yy) ! function() {
				yz.style.display = "grid", yz.style.gridTemplateColumns = "repeat(" + yy + ", 1fr)", yz.style.gridTemplateRows = "repeat(" + uX + ", 1fr)";
				for (var aC = 0; aC < z0.length; aC++) {
					var qM = z0[aC].style;
					qM.width = qM.height = qM.maxHeight = "100%", qM.padding = "0.0em 0.9em", qM.gridRow = "" + (z1[aC][0] + 1), qM.gridColumn = "" + (z1[aC][1] + 1), yz.appendChild(z0[aC])
				}
			}();
			else
				for (var z7 = (100 / vY.length).toFixed(2) + "%", aC = 0; aC < vY.length; aC++) vY[aC].button.style.width = "100%", vY[aC].button.style.height = vY[aC].button.style.maxHeight = z7, vY[aC].button.style.padding = "0.0em 0.9em", yz
					.appendChild(vY[aC].button)
		}(), wx.appendChild(yz), wx.addEventListener("click", z4)
}

function ew() {
	var zB, zC, zD;

	function zI(aC) {
		return bD.color.qS(zC[aC][0], zC[aC][1], zC[aC][2])
	}

	function zO(g4, g5) {
		return bD.color.zX(zC[g4], zC[g5]), zI(g5)
	}

	function uh() {
		zB && (zB.remove(), zB = null)
	}
	this.show = function(ex, colors, id) {
		0 <= (zD = id) && b1.z.er(0) && b1.es.zE(0, id), ex = (ex = (ex = (ex = (ex = (ex = (ex = (ex = (ex = (ex = (ex = (ex = ex.trim()).replace(new RegExp("[<>]", "g"), "")).replace(new RegExp(
				"\\b(?:https?:\\/\\/)?(?:www\\.)?discord\\.gg\\/([A-Za-z0-9_-]+)\\b", "g"), "<a href='https://discord.gg/$1' target='_blank'>discord.gg/$1</a>")).replace(new RegExp(
				"\\b(?:https?:\\/\\/)?(?:www\\.)?youtube\\.com\\/watch\\?v=([A-Za-z0-9_-]+)\\b", "g"), "<a href='https://youtube.com/watch?v=$1' target='_blank'>youtube.com/watch?v=$1</a>")).replace(new RegExp(
				"\\b(?:https?:\\/\\/)?(?:www\\.)?youtube\\.com\\/@([A-Za-z0-9_-]+)\\b", "g"), "<a href='https://youtube.com/@$1' target='_blank'>youtube.com/@$1</a>")).replace(new RegExp(
				"\\b(?:https?:\\/\\/)?(?:www\\.)?tiktok\\.com\\/(@[A-Za-z0-9._-]+\\/video\\/([0-9]+))\\b", "g"), "<a href='https://tiktok.com/$1' target='_blank'>tiktok.com/$1</a>")).replace(new RegExp(
				"\\b(?:https?:\\/\\/)?(?:www\\.)?t\\.me\\/([A-Za-z0-9_]+)\\b", "g"), "<a href='https://t.me/$1' target='_blank'>t.me/$1</a>")).replace(new RegExp("\\b(?:https?:\\/\\/)?(?:www\\.)?x\\.com\\/([A-Za-z0-9_]+)\\b",
				"g"), "<a href='https://x.com/$1' target='_blank'>x.com/$1</a>")).replace(new RegExp("\\b(?:https?:\\/\\/)?(?:www\\.)?patreon\\.com\\/([A-Za-z0-9_-]+)\\b", "g"),
				"<a href='https://patreon.com/$1' target='_blank'>patreon.com/$1</a>")).replace(new RegExp("\\r?\\n", "g"), "<br>")).replace(new RegExp("\\*\\*(.*?)\\*\\*", "g"), "<b>$1</b>")).replace(new RegExp("\\*(.*?)\\*", "g"), "<i>$1</i>"),
			zC = colors, (zB = document.createElement("div")).style.position = "fixed", zB.style.top = "0", zB.style.left = "0", zB.style.width = "100%", zB.style.height = "100%", zB.style.backgroundColor = bD.color.qU(zC[0][0], zC[0][1], zC[0][
				2], .6), zB.style.zIndex = "6", zB.onclick = function(e) {
				e.target === zB && uh()
			},
			function(ex) {
				var io, zH = document.createElement("div");
				zH.style.position = "absolute", zH.style.display = "flex", zH.style.flexDirection = "column", zH.style.top = "50%", zH.style.left = "50%", zH.style.backgroundColor = zI(2), io = a1.a2.j1() ? bD.tp.zJ(i.min) : bD.tp.vJ(.4);
				io = Math.max(io, 200), zH.style.width = bD.tp.tx(io), zH.style.height = bD.tp.tx(io), zH.style.transform = "translate(-50%, -50%)",
					function(zH, io) {
						var zN = document.createElement("div");
						zN.style.flex = "0 0 10%", zN.style.overflow = "hidden", zN.style.backgroundColor = zI(1), zN.style.color = zO(1, 7), zN.style.font = bD.tp.vs(1, .05 * io), zN.style.display = "flex", zN.style.alignItems = "center", zN
							.style.justifyContent = "center", zN.innerHTML = L(35), zH.appendChild(zN)
					}(zH, io),
					function(zH, ex, io) {
						var zP = document.createElement("div");
						zP.style.flex = "0 0 70%", zP.style.overflowY = "auto", zP.style.overflowX = "hidden", zP.style.whiteSpace = "pre-wrap", zP.style.wordWrap = "break-word", zP.style.padding = bD.tp.tx(.02 * io), zP.style.backgroundColor =
							zI(2), zP.style.color = zO(2, 8), zP.style.font = bD.tp.vs(0, .07 * io), zP.innerHTML = ex, zP.innerHTML = "<style>a { color: inherit; }</style>" + zP.innerHTML, zH.appendChild(zP)
					}(zH, ex, io),
					function(zH, io) {
						var p1 = document.createElement("div"),
							zQ = (p1.style.display = "flex", p1.style.flexDirection = "row", p1.style.justifyContent = "space-between", p1.style.alignItems = "stretch", p1.style.backgroundColor = zI(3), p1.style.flex = "1", p1.style.padding = bD
								.tp.tx(.01 * io), p1.style.gap = bD.tp.tx(.01 * io), document.createElement("div")),
							zR = (zQ.style.flex = "0 0 60%", zQ.style.height = "100%", new x(L(36, 0, 0, 1), function() {
								uh()
							}, zI(4), !1)),
							zR = (zR.button.style.width = "100%", zR.button.style.height = "100%", zR.button.style.color = zO(4, 9), zR.button.style.font = bD.tp.vs(1, .05 * io), zQ.appendChild(zR.button), document.createElement("div")),
							zT = (zR.style.flex = "0 0 15%", zR.style.height = "100%", zR.style.backgroundColor = zI(5), document.createElement("div")),
							zU = (zT.style.flex = "1", zT.style.height = "100%", new x(L(37), function(e) {
								return bD.tp.zV(e), zD < 0 || b1.z.er(0) && (b1.es.zE(1, zD), zD = -1), !0
							}, zI(6), !1));
						zU.button.style.width = "100%", zU.button.style.height = "100%", zU.button.style.color = zO(6, 10), zU.button.style.font = bD.tp.vs(1, .035 * io), zT.appendChild(zU.button), p1.appendChild(zQ), p1.appendChild(zR), p1
							.appendChild(zT), zH.appendChild(p1)
					}(zH, io), zB.appendChild(zH)
			}(ex), document.body.appendChild(zB)
	}
}

function zY(w5, zZ) {
	this.tf = [];
	var za = this.tf;

	function click() {
		for (var aC = 0; aC < za.length; aC++) za[aC].textContent = za[aC].textContent.replace("🟢", "⚪");
		this.textContent = this.textContent.replace("⚪", "🟢");
		var eU = parseInt(this.name);
		void 0 !== w5.eU && bm.s7.q9(w5.eU, eU), zZ && zZ(eU)
	}
	for (var zb, fl = w5.wB.length, aC = 0; aC < fl; aC++)(zb = document.createElement("p")).textContent = "⚪ " + w5.wB[aC], zb.style.margin = "0", zb.name = "" + aC, zb.style.cursor = "pointer", zb.style.fontSize = "1em", zb.addEventListener(
		"click", click), za.push(zb);
	za[w5.value].textContent = za[w5.value].textContent.replace("⚪", "🟢")
}

function zc(title, zd, ze) {
	var wa = document.createElement("div"),
		pV = document.createElement("div"),
		pW = document.createElement("div"),
		zf = document.createElement("div"),
		zg = document.createElement("div");
	this.zh = pW, this.zi = zd, wa.className = "fx-page", this.show = function() {
			!1 !== ze ? document.body.appendChild(wa) : (document.body.appendChild(pV), document.body.appendChild(zf))
		}, this.vH = function() {
			!1 !== ze ? u.removeChild(document.body, wa) : (u.removeChild(document.body, pV), u.removeChild(document.body, zf))
		}, this.zm = function() {
			var vK = bD.tp.vJ(.1),
				vI = bD.tp.vJ(.08 + .04 * (i.zn < 1), .3);
			return {
				vK: vK,
				vI: vI,
				zo: i.k / i.l - vK - vI
			}
		}, this.resize = function(vd) {
			var fl = zd.length,
				zp = this.zm(),
				vK = zp.vK,
				vI = zp.vI;
			for (pV.style.height = bD.tp.tx(vK), bD.tp.ty(pV, 2), zf.style.top = bD.tp.tx(i.k / i.l - vI), zf.style.height = bD.tp.tx(vI), bD.tp.ty(zf, 8), pW.style.top = bD.tp.tx(vK), pW.style.height = pW.style.maxHeight = bD.tp.tx(zp.zo), pV.style
				.font = bD.tp.vs(0, bD.tp.vJ(.02, .15)), zf.style.font = bD.tp.vs(0, bD.tp.vJ(.02, .7)), pW.style.font = bD.tp.vs(0, bD.tp.vJ(.02, .35)), aC = 1; aC < fl; aC++) bD.tp.ty(zd[aC].button, 4);
			for (var ve = 0, aC = 0; aC < fl; aC++) ve += zd[aC].button.offsetWidth;
			if (vd && ve < zf.offsetWidth)
				for (aC = 0; aC < fl; aC++) zd[aC].button.style.width = (100 * zd[aC].button.offsetWidth / ve).toFixed(2) + "%";
			else
				for (aC = 0; aC < fl; aC++) zd[aC].button.style.width = "auto";
			zf.ws && (zf.scrollLeft = zf.ws), vd || this.resize(!0)
		}, this.zq = function() {
			var zp = this.zm(),
				ev = i.l;
			zr.fillStyle = bE.qW, zr.fillRect(0, ev * zp.vK, i.j, ev * zp.zo)
		}, wa.style.position = "absolute", wa.style.top = "0", wa.style.left = "0", wa.style.width = "100%", wa.style.height = "100%", pV.style.position = "absolute", pV.style.top = "0", pV.style.left = "0", pV.style.width = "100%", pV.style
		.display = "flex", pV.style.backgroundColor = bE.qW, zf.style.position = "absolute", zf.style.left = "0", zf.style.width = "100%", bD.tp.wg(zf), zg.style.height = zg.style.maxHeight = "100%", pW.style.position = "absolute", pW.style.width =
		"100%", pW.style.backgroundColor = bE.qW,
		function() {
			for (var aC = 0; aC < zd.length; aC++) zd[aC].button.style.height = "100%", zd[aC].button.style.padding = "0.0em 0.9em"
		}();
	for (var aC = 0; aC < zd.length; aC++) zg.appendChild(zd[aC].button);
	pV.appendChild(function() {
		var zl = document.createElement("h1");
		return zl.textContent = title, zl.style.margin = "auto", zl.style.fontSize = 18 <= title.length && i.k > i.j ? "1.8em" : "2.3em", zl.style.fontFamily = "Arial Black, system-ui", zl
	}()), zf.appendChild(zg), !1 !== ze && (wa.appendChild(pW), wa.appendChild(pV), wa.appendChild(zf))
}

function vD(zs, zt, zu, zv) {
	var self;
	this.vF = document.createElement("span"), (self = this).vF.textContent = zs, self.vF.style.color = bE.qa, self.vF.style.position = "absolute", self.vF.style.font = "inherit", zv ? self.vF.style.bottom = "0.06em" : self.vF.style.top = "0.12em",
		zu ? self.vF.style.left = "0.2em" : self.vF.style.right = "0.2em", self.vF.style.fontSize = "0.6em", self.vF.style.pointerEvents = "none", self.vF.style.whiteSpace = "pre", zt.style.position = "relative", zt.style.overflow = "hidden", zt
		.appendChild(self.vF)
}

function wi(zs, zt, zw, zx, zy) {
	var self;
	this.vF = document.createElement("span"), this.resize = function() {
			this.vF.style.fontSize = ((zx - zw) * zt.offsetHeight).toFixed(1) + "px"
		}, (self = this).vF.textContent = zs, self.vF.style.color = bE.qa, self.vF.style.font = "inherit", self.vF.style.margin = "0.1em 0.6em", self.vF.style.pointerEvents = "none", zy && (self.vF.style.fontWeight = "bold"), self.vF.style
		.whiteSpace = "nowrap", self.vF.style.display = "block", zt.appendChild(self.vF)
}

function zz(a00, a01, a02, a03) {
	var a04 = document.createElement("textarea"),
		a05 = (this.e = a04, !0);

	function a0A() {
		a04.select(), document.execCommand("copy")
	}
	this.resize = function() {
			a01 && bD.tp.ty(a04, 5)
		}, this.a06 = function(ex) {
			a04.value = ex
		}, this.a07 = function() {
			return a04.value
		}, this.a08 = function() {
			a04.select()
		}, this.clear = function() {
			a04.value = ""
		}, this.a09 = function() {
			a05 && navigator.clipboard ? (a04.select(), navigator.clipboard.writeText(a04.value).catch(function() {
				a05 = !1, a0A()
			})) : a0A()
		}, a04.setAttribute("id", "textArea" + u.z.w8++), a04.setAttribute("autocomplete", "off"), a00 && a04.setAttribute("placeholder", a00), a04.style.top = "0", a04.style.left = "0", a04.style.width = "100%", a04.style.height = "100%", a04.style
		.userSelect = "none", a04.style.outline = "none", a04.style.resize = "none", a04.style.border = "none", a04.style.color = bE.qa, a04.style.backgroundColor = bE.qT, a03 ? (a04.style.fontSize = "1em", a04.rows = 6, a04.style.padding =
		"0.25em") : (a04.style.padding = "0.45em", a04.style.fontSize = "1.2em"), a02 && a04.addEventListener("input", function(e) {
			a02(e)
		}), a04.addEventListener("focus", function() {
			i.w9++
		}), a04.addEventListener("blur", function() {
			i.w9--
		})
}

function dT() {
	this.u5 = new a0B, this.buffer = new a0C, this.s7 = new a0D, this.z = new a0E, this.a0F = new a0G, this.dv = function() {
		this.buffer.dv(), (new a0H).dv(), this.a0F.dv(), this.z.a0I(), __fx.settings.applyRecommendedTerritorialSettings && (bm.buffer.data[1].value = 3, bm.buffer.data[9].value = 2, bm.buffer.data[11].value = 2, bm.buffer.data[7].value = 1)
	}
}

function a0C() {
	function a0J(aC, type, a0P, eC) {
		bm.buffer.data.push({
			eU: aC,
			type: type || 0,
			value: a0P || 0,
			a0P: a0P || 0,
			eC: eC || 0
		})
	}

	function a0K(aC, type, a0P, eC) {
		bm.buffer.data.push({
			eU: aC,
			type: type,
			value: a0P || "",
			a0P: a0P || "",
			eC: eC || 0
		})
	}

	function a0L(oU) {
		for (var aC = bm.buffer.data.length; aC < oU; aC++) bm.buffer.data.push(null)
	}
	this.data = [], this.dv = function() {
		a0J(0, 1, 0, 5), a0J(1, 1, 1), a0J(2, 0), a0K(3, 2), a0J(4, 1), a0K(5, 2, "system-ui", 2), a0J(6, 0), a0J(7, 0, 0), a0J(8, 0), a0J(9, 1, 1), a0J(10, 1), a0J(11, 1, 1), a0K(12, 2, navigator.language), a0J(13), a0J(14), a0J(15, 0, 1), a0J(
				16, 0, 3), a0L(100), a0K(100, 2), a0K(101, 2), a0K(102, 2), a0K(103, 2), a0K(104, 2), a0K(105, 2), a0K(106, 2), a0J(107), a0J(108), a0J(109), a0K(110, 2), a0J(111), a0J(112), a0J(113), a0K(114, 2), a0J(115), a0K(116, 2), a0J(117,
				1), a0K(118, 2, "", 2), a0J(119, 1, 0, 1), a0K(120, 2), a0J(121, 1, ~~(262144 * Math.random())), a0K(122, 2, "Player " + Math.floor(1e3 * Math.random())), a0J(123), a0K(124), a0J(125, 1), a0K(126, 2), a0J(127, 0, 1), a0J(128),
			a0J(129), a0J(130), a0J(131), a0J(132), a0K(133, 2), a0J(134, 0, 5), a0K(135, 2), a0K(136, 2), a0J(137), a0J(138), a0J(139), a0J(140), a0J(141), a0J(142), a0J(143), a0J(144), a0K(145, 2), a0J(146), a0J(147), a0K(148, 2), a0J(149),
			a0J(150, 0, 1), a0K(151, 2), a0J(152, 0, 5), a0J(153, 1), a0J(154, 1), a0K(155, 2), a0K(156, 2), a0J(157), a0J(158), a0J(159), a0J(160), a0K(161, 2), a0J(162, 0, 1024), a0K(163, 2, "0,0,0"), a0K(164, 2, "100,100,100"), a0K(165, 2,
				"30,30,30"), a0K(166, 2, "70,70,70"), a0K(167, 2, "100,100,100"), a0K(168, 2, "85,85,85"), a0K(169, 2, "100,100,100");
		for (var aC = 0; aC < 4; aC++) a0K(170 + aC, 2, "255,255,255");
		a0K(174, 2), a0K(175, 2), a0J(176, 0, 200), a0L(180), a0J(180, 0), a0J(181, 0), a0J(182, 0, 1023), a0K(183, 2), a0J(184, 0, 100), a0K(185, 2), a0J(186, 0)
	}, this.q9 = function(eU, value) {
		this.data[eU].value = value
	}, this.a0M = function(eU, value) {
		this.q9(eU, value);
		var value = String(value),
			fl = value.length;
		5e4 < fl ? console.log("storage value too large: index " + eU + " size " + fl) : (bm.u5.save(eU, value), bm.u5.save(eU, String(this.data[eU].eC), !0))
	}, this.a0N = function(eU) {
		return Number(this.data[eU].value)
	}, this.a0O = function(eU) {
		return String(this.data[eU].value)
	}
}

function a0G() {
	var a0Q = [];

	function a0T(pm) {
		a0Q.unshift(pm), bm.s7.q9(161, a0Q.join(";"))
	}

	function fH(pm) {
		for (var a0V = a0Q, fl = a0V.length, aC = 0; aC < fl; aC++)
			if (a0V[aC] === pm) return a0V.splice(aC, 1), bm.s7.q9(161, a0V.join(";")), 1
	}
	this.dv = function() {
		var pe = bm.buffer.data[161].value;
		pe.length && (a0Q = pe.split(";"))
	}, this.get = function() {
		return a0Q
	}, this.a0R = function() {
		return {
			wB: a0Q,
			value: 0
		}
	}, this.yn = function(pm) {
		return bD.tw.has(a0Q, pm)
	}, this.a0S = function(pm) {
		return fH(pm) ? 0 : (a0T(pm), 1)
	}, this.nY = function(pm) {
		fH(pm) && a0T(pm)
	}, this.a0U = function(eU) {
		eU < a0Q.length && (a0Q.splice(eU, 1), bm.s7.q9(161, a0Q.join(";")))
	}
}

function a0B() {
	this.a0W = function(eU, eC) {
		return Number(this.a0X(eU, eC))
	}, this.a0X = function(eU, eC) {
		var gD = null;
		return 0 === a1.id ? a1.a0Y && (gD = a1.a0Y.getItem((eC ? "v" : "d") + eU)) : 1 === a1.id ? gD = a1.a0Z.loadString((eC ? 1e3 : 2e3) + eU) : 2 === a1.id && (gD = a1.a0a[(eC ? "v" : "d") + eU]), gD && 0 !== gD.length ? gD : null
	}, this.a0b = function(fl, a0c) {
		var h = [],
			a0d = a0c ? "e" : "l";
		if (0 === a1.id) {
			if (a1.a0Y)
				for (aC = 0; aC < fl; aC++) h.push(a1.a0Y.getItem(a0d + aC))
		} else if (1 === a1.id)
			for (var a0e = a0c ? 5e3 : 3e3, aC = 0; aC < fl; aC++) h.push(a1.a0Z.loadString(a0e + aC));
		else if (2 === a1.id)
			for (aC = 0; aC < fl; aC++) h.push(a1.a0a[a0d + aC]);
		return h
	}, this.save = function(eU, value, eC) {
		var a0f = (eC ? "v" : "d") + eU;
		if (0 === a1.id) {
			if (a1.a0Y && bm.buffer.data[140].value) try {
				a1.a0Y.setItem(a0f, value)
			} catch (e) {
				console.log(e)
			}
		} else 1 === a1.id ? a1.a0Z.saveString((eC ? 1e3 : 2e3) + eU, value) : 2 === a1.id && (a1.a0a[a0f] = value, a1.a0g.postMessage(a0f + " " + value))
	}, this.a0h = function(h, a0c) {
		var fl = h.length,
			a0d = a0c ? "e" : "l";
		if (0 === a1.id) {
			if (a1.a0Y && bm.buffer.data[140].value) try {
				for (aC = 0; aC < fl; aC++) a1.a0Y.setItem(a0d + aC, h[aC])
			} catch (e) {
				console.log(e)
			}
		} else if (1 === a1.id)
			for (var a0e = a0c ? 5e3 : 3e3, aC = 0; aC < fl; aC++) a1.a0Z.saveString(a0e + aC, h[aC]);
		else if (2 === a1.id)
			for (aC = 0; aC < fl; aC++) a1.a0a[a0d + aC] = h[aC], a1.a0g.postMessage(a0d + aC + " " + h[aC])
	}
}

function a0H() {
	this.dv = function() {
		! function() {
			var data = bm.buffer.data;
			0 === data[2].eC && (i.k > i.j || 0 !== a1.id) && (data[2].value = data[2].a0P = 1);
			0 === data[100].eC && (data[100].value = data[100].a0P = (0 === a1.id ? "Player " : 1 === a1.id ? "Android User " : "iOS User ") + Math.floor(1e3 * Math.random()))
		}();
		var aC, data = bm.buffer.data,
			fl = data.length;
		for (aC = 0; aC < fl; aC++) {
			var a0k = bm.u5.a0W(aC, !0);
			data[aC] && data[aC].eC === a0k && (null === (a0k = bm.u5.a0X(aC)) ? data[aC].value = data[aC].a0P : 2 === data[aC].type ? data[aC].value = a0k : (a0k = Number(a0k), isNaN(a0k) ? data[aC].value = data[aC].a0P : data[aC].value = a0k))
		}
	}
}

function a0E() {
	function a0p(h) {
		if (0 === h.length) bm.s7.q9(116, "");
		else {
			for (var a0t = h[0], aC = 1; aC < h.length; aC++) a0t += ";" + h[aC];
			bm.s7.q9(116, a0t)
		}
	}
	this.a0m = function() {
		bm.buffer.data[110].value.length && (bm.buffer.data[106].value = bm.buffer.data[110].value, bm.s7.q9(110, ""), this.a0n())
	}, this.a0n = function() {
		var h = bm.buffer.data[116].value.split(";");
		for (h.length % 2 == 1 && h.pop(), h.unshift(bm.buffer.data[106].value), h.unshift(bm.buffer.data[105].value), aC = 2; aC < h.length; aC += 2)
			if (h[aC] === h[0]) {
				h.splice(aC, 2);
				break
			} for (var a0o = [], aC = 0; aC < h.length; aC += 2) a0o.push(h[aC]);
		a0p(h), bm.buffer.data[117].value = 0, bm.buffer.data[117].wB = a0o
	}, this.a0q = function(eU) {
		bm.buffer.data[117].wB.splice(eU, 1), bm.buffer.data[117].value = Math.min(eU, bm.buffer.data[117].wB.length - 1);
		var h = bm.buffer.data[116].value.split(";");
		h.splice(2 * eU, 2), a0p(h)
	}, this.a0r = function(pm, password) {
		var h = bm.buffer.data[116].value.split(";");
		h.length % 2 == 1 && h.pop();
		for (var aC = 0; aC < h.length; aC += 2)
			if (h[aC] === pm) return h[aC + 1] = password, void a0p(h);
		h.push(pm, password), a0p(h)
	}, this.a0s = function(eU) {
		var h = bm.buffer.data[116].value.split(";");
		return h.length < 2 * (eU + 1) ? null : {
			pm: h[2 * eU],
			password: h[2 * eU + 1]
		}
	}, this.a0u = function() {
		var gD = bO.j0(bm.buffer.data[121].value, -1, 262143);
		return gD = -1 === gD ? ~~(262144 * Math.random()) : gD
	}, this.a0I = function() {
		for (var h = document.cookie.split(";"), aC = 0; aC < h.length; aC++) {
			var a0v, pe = h[aC].trim();
			0 !== pe.length && (a0v = 0 <= (a0v = pe.indexOf("=")) ? pe.substring(0, a0v) : pe, document.cookie = a0v + "=;expires=0;path=/", document.cookie = a0v + "=;expires=0;path=/;domain=" + location.hostname, document.cookie = a0v +
				"=;expires=0;path=/;domain=." + location.hostname)
		}
	}
}

function a0D() {
	this.q9 = function(eU, value) {
		2 !== bm.buffer.data[eU].type && (value = Math.floor(value)), bm.buffer.data[eU].value !== value && (bm.buffer.a0M(eU, value), 0 === eU ? (u.y(), bA.dv(), u.v(2)) : 1 === eU ? i.e5(1) : 2 === eU ? i.e5(0) : 5 === eU && (bD.tp.a0w(), i.e5(
			0)))
	}, this.a0x = function() {
		for (var data = bm.buffer.data, aC = 0; aC < 100; aC++) data[aC] && bm.buffer.a0M(aC, data[aC].a0P);
		bD.tp.a0w(), i.e5(1)
	}, this.a0y = function() {
		for (var data = bm.buffer.data, aC = 0; aC < data.length; aC++) data[aC] && bm.buffer.q9(aC, data[aC].a0P)
	}, this.a0z = function() {
		for (var g5 = bm.buffer, aC = 128; aC < 135; aC++) g5.a0M(aC, g5.data[aC].a0P)
	}, this.a10 = function(data) {
		bm.s7.q9(109, data.wR), bm.s7.q9(107, data.a11), bm.s7.q9(108, data.a12), bm.s7.q9(112, data.a13), bm.s7.q9(111, data.a14), bm.s7.q9(113, data.a15), bm.s7.q9(135, data.a16), bm.s7.q9(136, data.a17), bm.s7.q9(137, data.a18), bm.s7.q9(138,
			data.a19), bm.s7.q9(139, data.a1A), bm.s7.q9(141, data.a1B), bm.s7.q9(142, data.a1C), bm.s7.q9(143, data.a1D), bm.s7.q9(144, data.a1E)
	}
}

function cD() {
	this.fC = new a1F, this.a1G = new a1H, this.a1I = new a1J, this.dv = function() {
		this.fC.dv()
	}
}

function a1H() {
	this.a1K = function(size) {
		for (var a1L = bK, h = [], aC = 0; aC < size; aC++) h.push(String.fromCharCode(a1L.sr(16)));
		return h.join("")
	}, this.a1M = function(pe) {
		return 20 < (pe = pe.trim()).length ? pe.substring(0, 20) : pe
	}
}

function a1F() {
	var a1N = new Uint8Array(78);
	this.dv = function() {
		var aC;
		for (a1N[50] = 37, aC = 0; aC < 10; aC++) a1N[aC + 3] = aC + 1;
		for (aC = 0; aC < 26; aC++) a1N[aC + 20] = aC + 11, a1N[aC + 52] = aC + 38
	}, this.a1O = function(pe) {
		return pe || (console.log("validateString error: " + pe), pe = ""), pe.trim().replace(new RegExp("[^a-zA-Z0-9_\\-]", "g"), "-")
	}, this.a1P = function(pe, size) {
		if ((pe = this.a1O(pe)).length > size) return pe.substring(0, size);
		for (; pe.length < size;) pe = "-" + pe;
		return pe
	}, this.a1Q = function(pe) {
		for (var a1R = a1N, fl = pe.length, h = new Uint8Array(fl), aC = 0; aC < fl; aC++) h[aC] = a1R[pe.charCodeAt(aC) - 45];
		return h
	}, this.a1S = function(a1T) {
		bG.a8(6 * a1T.length), this.a1U(a1T), bK.dv(bG.aD)
	}, this.a1U = function(a1T) {
		for (var fl = a1T.length, j = bG, aC = 0; aC < fl; aC++) j.a9(6, a1T[aC])
	}, this.a1V = function(pe) {
		this.a1U(this.a1Q(pe))
	}, this.a1W = function(pe, size) {
		this.a1U(this.a1Q(this.a1P(pe, size)))
	}, this.fD = function(pe, size) {
		for (var h = this.a1Q(this.a1P(pe, size)), gD = 0, oO = 1, aC = h.length - 1; 0 <= aC; aC--) gD += oO * h[aC], oO *= 64;
		return gD
	}
}

function a1J() {
	this.a1X = function(a1Y) {
		for (var a1L = bK, size = a1L.sr(a1Y), a1Z = 7 + 9 * a1L.sr(1), h = [], aC = 0; aC < size; aC++) h.push(String.fromCharCode(a1L.sr(a1Z)));
		return h.join("")
	}
}

function cI() {
	var vk, vl, a1a, a1b, a1c, a1d, a1e, a1f, a1g, a1h;

	function a1j() {
		var a1m = aE.a1m;
		for (a1g = a1m; a1g < aE.fi; a1g++) a1i();
		for (a1g = aE.iB ? aE.l9 : 0; a1g < a1m; a1g++) {
			if (!a1n()) {
				for (var g5 = aE.a1r = a1g; g5 < a1m; g5++) a1g = g5, a1i();
				return
			}
			a1q(a1d + vk * a1c + bO.gC(a1c, 2), a1e + vl * a1c + bO.gC(a1c, 2))
		}
	}

	function a2J(player) {
		for (var jh = ah.jh, jj = ah.jj, ji = ah.ji, jk = ah.jk, fu = jj[player]; fu <= jk[player]; fu++)
			for (var fs = jh[player]; fs <= ji[player]; fs++) {
				var fP = ad.a2K(fs, fu);
				ad.hL(fP) && (ad.kK(fP) ? ad.hG(fP, player) : ad.a2L(fP, player))
			}
	}

	function a2I(h, wk, wl) {
		var em = h[wk];
		h[wk] = h[wl], h[wl] = em
	}

	function a1n() {
		return function() {
			var aC;
			for (aC = 0; aC < 8; aC++)
				if (vk = bO.gC(a1a * az.random(), az.value(100)), vl = bO.gC(a1b * az.random(), az.value(100)), a2Q()) return 1;
			return
		}() || function() {
			var jB, jE, g4, a1p, g5, a1o;
			for (jB = bO.gC(a1a * az.random(), az.value(100)), jE = bO.gC(a1b * az.random(), az.value(100)), g4 = 40; 1 <= g4; g4--)
				for (a1p = a1b - g4; 0 <= a1p; a1p -= 40)
					for (vl = (a1p + jE) % a1b, g5 = 40; 1 <= g5; g5--)
						for (a1o = a1a - g5; 0 <= a1o; a1o -= 40)
							if (vk = (a1o + jB) % a1a, a2Q()) return 1;
			return
		}()
	}

	function a2Q() {
		for (var hJ, a2S, gap = bO.gC(a1c - a1f, 2), a2T = a1e + vl * a1c + gap, a2U = a1d + vk * a1c + gap, a2R = a2T + a1f - 1; a2T <= a2R; a2R--)
			for (a2S = a2U + a1f - 1; a2U <= a2S; a2S--)
				if (hJ = ad.a2K(a2S, a2R), !ad.fg(hJ) || ad.kK(hJ)) return;
		return 1
	}

	function a1q(a1o, a1p) {
		a1i(), a2V(a1o - 2, a1p - 2)
	}

	function a1i() {
		ah.nl[a1g] = 0, ah.hZ[a1g] = ah.a2G[a1g] = 0, ah.hD[a1g] = [], ah.hR[a1g] = [], ah.hS[a1g] = [], ah.gA[a1g] = [], ah.jh[a1g] = ah.jj[a1g] = ah.ji[a1g] = ah.jk[a1g] = 0
	}

	function a2V(a1o, a1p) {
		var hJ, aC, a2W, a2X;
		for (ah.nl[a1g] = 1, ah.jh[a1g] = a1o + 10, ah.jj[a1g] = a1p + 10, ah.jk[a1g] = ah.ji[a1g] = 0, a2W = a1o; a2W < a1o + 4; a2W++)
			for (a2X = a1p; a2X < a1p + 4; a2X++)(a1o < a2W && a2W < a1o + 3 || a1p < a2X && a2X < a1p + 3) && (hJ = ad.a2K(a2W, a2X), ad.fg(hJ)) && (ah.jh[a1g] = Math.min(a2W, ah.jh[a1g]), ah.ji[a1g] = Math.max(a2W, ah.ji[a1g]), ah.jj[a1g] = Math
				.min(a2X, ah.jj[a1g]), ah.jk[a1g] = Math.max(a2X, ah.jk[a1g]), a1h[ah.hZ[a1g]] = hJ, ah.hZ[a1g]++, ad.a2L(hJ, a1g));
		for (ah.a2G[a1g] = ah.hZ[a1g], aC = ah.hZ[a1g] - 1; 0 <= aC; aC--) ad.a2Y(a1h[aC], a1g) ? (ad.hG(a1h[aC], a1g), ah.hR[a1g].push(a1h[aC])) : ad.a2Z(a1h[aC]) ? (ad.hG(a1h[aC], a1g), ah.hS[a1g].push(a1h[aC])) : ad.a2a(a1h[aC]) && (ad.hG(a1h[aC],
			a1g), ah.gA[a1g].push(a1h[aC]))
	}
	this.dv = function() {
		if (a1h = new Array(12), a1f = 6, a1c = 10, a1a = bO.gC(bV.fw, a1c), a1b = bO.gC(bV.fx, a1c), a1d = bO.gC(bV.fw - a1c * a1a, 2), a1e = bO.gC(bV.fx - a1c * a1b, 2), aE.iB)
			for (var aC = 0; aC < aE.l9; aC++) a1g = aC, a1i(), ah.nl[a1g] = 1;
		(0 === aE.data.spawningType ? a1j : 1 === aE.data.spawningType ? (a1j(), function() {
			var a1s = aE.a1t;
			aE.a1u || a1s++;
			if (!(a1s < 3)) {
				for (var data = aE.data, kP = (aE.iB ? aE.l9 : 0) + data.teamPlayerCount[0], oU = aE.a1r, a1v = new Uint32Array(a1s), a1w = new Uint32Array(a1s), a1x = new Uint16Array(a1s), a1y = new Uint16Array(a1s), fj = bj.fj, jh = ah
						.jh, jj = ah.jj, ji = ah.ji, jk = ah.jk, gQ = bR.gQ, gR = bR.gR, aC = kP; aC < oU; aC++) gQ[aC] = jh[aC] + ji[aC] >> 1, gR[aC] = jj[aC] + jk[aC] >> 1;
				for (aC = kP; aC < oU; aC++) {
					var id = fj[aC];
					a1v[id] += gQ[aC], a1w[id] += gR[aC]
				}
				var lW = bj.lW;
				for (aC = 1; aC < a1s; aC++) {
					var hE = Math.max(data.teamPlayerCount[lW[aC]], 1);
					a1x[aC] = bO.gC(a1v[aC], hE), a1y[aC] = bO.gC(a1w[aC], hE)
				}
				var a1z = bj.a1z,
					a20 = bj.a20,
					a21 = bj.a21,
					gP = bR.gP;
				for (aC = 0; aC < 512; aC++) gP[aC] = aC;
				for (var eT = 0; eT < 2 + (4 <= a1s); eT++)
					for (aC = kP; aC < oU; aC++) {
						for (var iF = aC, a22 = gP[iF], a23 = 1, g1 = bO.a24(gQ[a22] - a1x[1], gR[a22] - a1y[1]), g4 = 2; g4 < a1s; g4++) {
							var a25 = bO.a24(gQ[a22] - a1x[g4], gR[a22] - a1y[g4]);
							a25 < g1 && (g1 = a25, a23 = g4)
						}
						var a26 = fj[iF];
						if (a23 !== a26) {
							if (2 === eT && 4 <= a1s) {
								var a27 = Math.max((a23 + 1) % a1s, 1),
									a28 = bO.a24(gQ[a22] - a1x[a27], gR[a22] - a1y[a27]);
								for (g4 = 1; g4 < a1s; g4++) a25 = bO.a24(gQ[a22] - a1x[g4], gR[a22] - a1y[g4]), g1 < a25 && a25 < a28 && (a28 = a25, a27 = g4);
								a27 !== a26 && bO.a24(a1x[a26] - a1x[a27], a1y[a26] - a1y[a27]) < bO.a24(a1x[a26] - a1x[a23], a1y[a26] - a1y[a23]) && (a23 = a27)
							}
							var a29 = lW[a23],
								a2A = a20[a29] + (aE.iB ? 0 : a21[a29]),
								lm = a1z[a2A],
								a2B = gP[lm],
								a2C = a20[a29 + 1];
							g1 = bO.a24(gQ[a2B] - a1x[a26], gR[a2B] - a1y[a26]);
							for (var ev = a2A + 1; ev < a2C; ev++) {
								var a2D = a1z[ev],
									a2E = gP[a2D];
								(a25 = bO.a24(gQ[a2E] - a1x[a26], gR[a2E] - a1y[a26])) < g1 && (g1 = a25, lm = a2D)
							}
							lm < kP || oU <= lm || (a2B = gP[lm], a1v[a26] += gQ[a2B] - gQ[a22], a1w[a26] += gR[a2B] - gR[a22], a1v[a23] += gQ[a22] - gQ[a2B], a1w[a23] += gR[a22] - gR[a2B], hE = data.teamPlayerCount[lW[a26]], a1x[a26] =
								bO.gC(a1v[a26], hE), a1y[a26] = bO.gC(a1w[a26], hE), hE = data.teamPlayerCount[a29], a1x[a23] = bO.gC(a1v[a23], hE), a1y[a23] = bO.gC(a1w[a23], hE), gP[iF] = a2B, gP[lm] = a22)
						}
					}! function() {
						for (var gP = bR.gP, jh = ah.jh, jj = ah.jj, ji = ah.ji, jk = ah.jk, hZ = ah.hZ, a2G = ah.a2G, hR = ah.hR, hS = ah.hS, gA = ah.gA, aC = 0; aC < 512; aC++) {
							var a2H = gP[aC];
							if (a2H !== aC) {
								a2I(jh, aC, a2H), a2I(jj, aC, a2H), a2I(ji, aC, a2H), a2I(jk, aC, a2H), a2I(hZ, aC, a2H), a2I(a2G, aC, a2H), a2I(hR, aC, a2H), a2I(hS, aC, a2H), a2I(gA, aC, a2H), a2J(aC), a2J(a2H), gP[aC] = aC;
								for (var k = a2H, hK = gP[k]; hK !== aC;) hK = gP[k = hK];
								gP[k] = a2H
							}
						}
					}()
			}
		}) : function() {
			var a1m = aE.a1m;
			for (a1g = a1m; a1g < aE.fi; a1g++) a1i();
			for (a1g = aE.iB ? aE.l9 : 0; a1g < a1m; a1g++)
				if (! function() {
						var spawningData = aE.data.spawningData,
							a1o = spawningData[2 * a1g] + 1,
							spawningData = spawningData[2 * a1g + 1] + 1;
						if (3 < a1o && a1o < bV.fw - 5 && 3 < spawningData && spawningData < bV.fx - 5 && ad.fg(ad.a2K(a1o, spawningData)) && function(a1o, a1p) {
								var hJ, a2S, a2R;
								for (a2R = a1p; a1p - 6 < a2R; a2R--)
									for (a2S = a1o; a1o - 6 < a2S; a2S--)
										if (hJ = ad.a2K(a2S, a2R), ad.kK(hJ)) return;
								return 1
							}(a1o + 3, spawningData + 3)) return a1q(a1o + 1, spawningData + 1), 1;
						return
					}()) {
					if (!a1n()) {
						for (var g5 = aE.a1r = a1g; g5 < a1m; g5++) a1g = g5, a1i();
						return
					}
					var a1o = a1d + vk * a1c + bO.gC(a1c, 2),
						a1p = a1e + vl * a1c + bO.gC(a1c, 2);
					a1q(a1o, a1p)
				}
		})(), bg.nh[7] = ah.hZ[aE.fV]
	}, this.a2b = function(kI, a2c, a2d) {
		var aC, a1o, a1p, hJ, vk, vl;
		for (a1g = kI, aC = 0; aC < 20; aC++)
			for (a1o = a2c + aC; a2c - aC <= a1o; a1o--)
				for (a1p = a2d + aC; a2d - aC <= a1p; a1p--)
					if ((a1o === a2c + aC || a1o === a2c - aC || a1p === a2d + aC || a1p === a2d - aC) && 3 < a1o && a1o < bV.fw - 5 && 3 < a1p && a1p < bV.fx - 5 && ad.fg(ad.a2K(a1o, a1p)) && function(a1o, a1p) {
							var hJ, a2S, a2R;
							for (a2R = a1p; a1p - 6 < a2R; a2R--)
								for (a2S = a1o; a1o - 6 < a2S; a2S--)
									if (hJ = ad.a2K(a2S, a2R), ad.kK(hJ) && !ad.a2j(a1g, hJ)) return;
							return 1
						}(a1o + 3, a1p + 3)) {
						if (0 < ah.hZ[a1g]) {
							for (vl = vk = hJ = void 0, vk = ah.ji[a1g]; vk >= ah.jh[a1g]; vk--)
								for (vl = ah.jk[a1g]; vl >= ah.jj[a1g]; vl--) hJ = 4 * (vl * bV.fw + vk), ad.a2g(a1g, hJ) && (ad.a2h(hJ), ah.hZ[a1g]--);
							a1i()
						}
						return a2V(a1o - 1, a1p - 1), !0
					} return !1
	}, this.a2i = function(kI) {
		a1g = kI, a1n() ? a1q(a1d + vk * a1c + bO.gC(a1c, 2), a1e + vl * a1c + bO.gC(a1c, 2)) : a1i()
	}
}

function a2k() {
	au.a2l(), zr.setTransform(j3, 0, 0, j3, 0, 0), zr.imageSmoothingEnabled = j3 < 3, zr.drawImage(bV.a2m, aT.a2n(), aT.a2o()), bS.a2p.zq(), zr.drawImage(a2q, aT.a2n(), aT.a2o()), au.zq(), bQ.zq(), ag.zq(), (aE.oF ? (bk.zq(), bF) : (aO.zq(), aW.zq(),
		aS.zq(), bF.zq(), ax.zq(), aX.zq(), aT.zq(), aR.zq(), bk.zq(), aV.zq(), aQ.zq(), aN.zq(), aM.zq(), aY.zq(), bh.zq(), aw)).zq(), u.zq()
}

function a2r(p9, j, k) {
	p9.clearRect(0, 0, j, k), p9.fillStyle = bE.qX, p9.fillRect(0, 0, j, k)
}

function a2s(p9, j, k, a2t) {
	p9.fillStyle = bE.qa, p9.fillRect(0, 0, j, a2t), p9.fillRect(0, 0, a2t, k), p9.fillRect(j - a2t, 0, a2t, k), p9.fillRect(0, k - a2t, j, a2t)
}

function a2u(p9, fs, fu, io, a2t, hJ, a2v) {
	p9.fillStyle = bE.qa;
	var hJ = Math.floor(io * hJ),
		wY = (hJ += (hJ - a2t) % 2, Math.floor((hJ - a2t) / 2)),
		io = Math.floor((io - hJ) / 2);
	p9.fillRect(fs + io, fu + io + wY, hJ, a2t), a2v && p9.fillRect(fs + io + wY, fu + io, a2t, hJ)
}

function a2x() {
	this.dv = function() {
		8 === aE.lR && aO.a2y()
	}, this.a2z = function(a30) {
		var elo = aE.data.elo,
			kO = (elo[a30] - elo[1 - a30]) / 10,
			kO = 8 / (1 + Math.pow(2, kO / 32)),
			kO = Math.floor(10 * kO + .5),
			a32 = elo[a30] + kO,
			a33 = this.a34(a32),
			elo = this.a34(elo[1 - a30] - kO),
			kO = (0 === a30 ? aO.a36(a33, elo, ["rgba(10,140,10,0.75)", "rgba(140,10,10,0.75)"]) : aO.a36(elo, a33, ["rgba(140,10,10,0.75)", "rgba(10,140,10,0.75)"]), a32 * bO.sqrt(a32) >> 8),
			elo = ((1 + aE.a39) * kO / 100).toFixed(2);
		a30 !== aE.fV || aE.hv ? aO.a3A(640, L(39, [ah.a3B[a30], elo]), 40, 0, bE.qa, bE.qX, -1, !1) : aO.a3A(640, L(38, [elo]), 40, 0, bE.qa, bE.qX, -1, !1)
	}, this.a34 = function(elo) {
		return 16e3 === (elo = bO.j0(elo, 0, 16e3)) ? "Unknown" : (elo / 10).toFixed(1)
	}
}

function co() {
	this.q0 = new a3C, this.a3D = new a3E
}

function a3E() {
	this.ib = !1;
	this.a3I = [], this.a3J = 100;
	var oC, oD, gap, io, a3F, a3H, a3K = 0,
		a3L = new Array(9),
		a3M = [],
		a3N = [],
		a3O = 0,
		a3P = 0,
		a3Q = 0,
		a3R = 0;

	function a3c() {
		a3L.sort(function(g4, g5) {
			return g5.lE - g4.lE
		});
		for (var pe = "" + a3L[0].sS, aC = 1; aC < 9; aC++) pe += "," + a3L[aC].sS;
		for (aC = 0; aC < 9; aC++) pe += "," + a3L[aC].lE;
		bm.buffer.a0M(120, pe)
	}
	this.dv = function() {
		for (var y5 = [0, 1, 2, 4, 7, 8, 9, 10, 11, 12, 13, 14, 15, 6], aC = 0; aC < y5.length; aC++) {
			var color = 6 === y5[aC] ? bE.r0 : bE.qY;
			this.a3I.push(bD.canvas.a3S(ac.get(3), y5[aC], color))
		}
		for (aC = 0; aC < ak.q0.a3T; aC++) a3N.push(ak.q0.a3U - ak.q0.a3T + aC);
		for (aC = 0; aC < ak.q0.a3V; aC++) a3N.push(ak.q0.a3W + aC);
		var a3X = ak.q0.a3Y(bN.a3X);
		for (__fx.quickEmojis = __fx.quickEmojis || {}, __fx.quickEmojis.realFlagCodes = a3X.slice(), aC = 0; aC < a3X.length; aC++) a3N.push(a3X[aC]);
		! function() {
			if (__fx.settings.customQuickEmojisEnabled && __fx.settings.customQuickEmojis && 9 === __fx.settings.customQuickEmojis.length)
				for (var q = 0; q < 9; q++) {
					var qcode = parseInt(__fx.settings.customQuickEmojis[q], 10);
					a3L[q] = {
						sS: isNaN(qcode) ? 1015 + q : qcode,
						lE: 0
					}
				} else {
					var aC, h = bm.buffer.data[120].value.split(",");
					if (18 !== h.length)
						for (aC = 0; aC < 9; aC++) a3L[aC] = {
							sS: 1015 + aC,
							lE: 0
						};
					else
						for (aC = 0; aC < 9; aC++) {
							var gD = parseInt(h[aC]),
								ev = (gD = 0 <= gD && gD < ak.q0.a3U ? gD : 0, parseInt(h[aC + 9]));
							ev = 0 <= ev && ev < 1e3 ? ev : 0, a3L[aC] = {
								sS: gD,
								lE: ev
							}
						}
				}
		}()
	}, this.show = function(mO, mP, a3d) {
		var aC;
		if (a3O = mO, a3P = mP, a3K = a3d || 0, this.ib = !0, a3M = [], 0 === a3K)
			for (aC = 0; aC < 9; aC++) a3M.push(a3L[aC].sS);
		else {
			var g5 = 49 * a3K,
				a3d = g5 - 49;
			for (a3d >= a3N.length && (a3K = 1, a3d = 0, g5 = 49), aC = a3d = (g5 = Math.min(g5, a3N.length)) - 49; aC < g5; aC++) a3M.push(a3N[aC])
		}
		a3M.push(1024);
		a3d = a3M.length, io = Math.floor((a1.a2.j1() ? .075 : .0468) * i.j2), gap = Math.floor(io / 3), (a3Q = 10 * (a3F = io + gap)) > i.j && (a3Q = i.j, gap = (a3F = a3Q / 10) - (io = 3 * a3F / 4)), a3H = bO.gC(a3d, 10) + !!(a3d % 10), (a3R =
			a3H * a3F) > i.k && (a3R = i.k, gap = (a3F = a3R / a3H) - (io = 3 * a3F / 4)), a3d = .5 * gap;
		oC = Math.min(Math.max(mO - .5 * a3Q + a3d, a3d), i.j - a3Q + a3d), oD = Math.min(Math.max(mP - .5 * a3R + a3d, a3d), i.k - a3R + a3d)
	}, this.hz = function(mO, mP, player) {
		if (!this.ib) return !1;
		if (this.a3f(mO, mP)) {
			mO = bO.j0(bO.gC(mO - oC + .5 * gap, a3F), 0, 9);
			if ((mO += 10 * bO.j0(bO.gC(mP - oD + .5 * gap, a3F), 0, 9)) >= a3M.length) return aM.vH(), !0;
			mP = a3M[mO];
			if (1024 === mP) return this.show(a3O, a3P, a3K + 1), !0;
			! function(sS) {
				if (!__fx.settings.customQuickEmojisEnabled) {
					for (var aC = 0; aC < 9; aC++) a3L[aC].lE = Math.floor(.99 * a3L[aC].lE);
					for (aC = 0; aC < 9; aC++)
						if (sS === a3L[aC].sS) return a3L[aC].lE = Math.min(a3L[aC].lE + 30, 999), a3c();
					a3L.splice(5, 0, {
						sS: sS,
						lE: Math.max(a3L[4].lE, 30)
					}), a3L.pop(), a3c()
				}
			}(mP), player === aE.fV ? bB.iD.sR(mP) : bB.h7.sg(mP, player)
		}
		return aM.vH(), !0
	}, this.a3f = function(mO, mP) {
		return !(mO < oC - .5 * gap || mP < oD - .5 * gap || oC + a3Q - .5 * gap <= mO || oD + a3R - .5 * gap <= mP)
	}, this.zq = function() {
		for (var fxSmooth = __fx.utils.clipRounded(zr, oC - .5 * gap, oD - .5 * gap, a3Q, a3R), ij = (zr.fillStyle = bE.qX, zr.fillRect(oC - .5 * gap, oD - .5 * gap, a3Q, a3R), fxSmooth && zr.restore(), .5 * bf.a3g), fl = (zr.lineWidth = bf.a3g,
				zr.strokeStyle = zr.fillStyle = bE.qa, fxSmooth ? __fx.utils.strokeRounded(zr, oC - .5 * gap, oD - .5 * gap, a3Q, a3R, bf.a3g) : zr.strokeRect(oC - .5 * gap + ij, oD - .5 * gap + ij, a3Q - 2 * ij, a3R - 2 * ij), zr
				.imageSmoothingEnabled = !0, a3M.length), aC = 0; aC < fl; aC++) this.a3h(a3M[aC], zr, oC + aC % 10 * a3F, oD + bO.gC(aC, 10) * a3F, io);
		zr.imageSmoothingEnabled = !1
	}, this.a3h = function(sS, iu, fs, fu, io) {
		var fP;
		sS >= 1024 - ak.q0.a3T ? (fP = io / this.a3J, iu.setTransform(fP, 0, 0, fP, fs, fu), iu.drawImage(this.a3I[sS - 1024 + ak.q0.a3T], 0, 0), iu.setTransform(1, 0, 0, 1, 0, 0)) : (bD.tp.textAlign(iu, 1), bD.tp.textBaseline(iu, 1), iu.font =
			bD.tp.vs(0, .89 * io), iu.fillText(ak.q0.a3i(sS), fs + .5 * io, fu + (.35 - bD.tp.a3j + .56) * io))
	}
}

function a3C() {
	this.emojis = ["🥰", "😎", "😘", "😜", "🤗", "🥳", "😇", "😊", "🥱", "🙄", "🤔", "🥺", "😡", "😭", "😱", "😞", "💀", "👹", "👋", "🙏", "👏", "💪", "🙋‍♂️", "🤦‍♂️", "⬆️", "➡️", "⬇️", "⬅️", "👀", "❤️", "💔", "💥", "🔥", "🪦", "🥇", "🥈", "🥉",
		"🎖️", "🏅", "👑", "🎉", "💯", "✝️", "☪️", "🕉️", "☸️", "✡️", "☦️", "⚛️"
	], this.a3T = 13, this.a3V = this.emojis.length, this.a3W = 676, __fx.quickEmojis = __fx.quickEmojis || {}, __fx.quickEmojis.emojiList = this.emojis, __fx.quickEmojis.emojiBaseCode = this.a3W, this.a3U = 1024, this.a3k = this.emojis.indexOf(
		"💀"), this.a3l = this.a3k + 1, this.a3m = this.emojis.indexOf("🥇"), this.a3n = this.emojis.indexOf("😊"), this.a3i = function(gD) {
		return gD < this.a3W ? String.fromCharCode(55356, 56806 + bO.gC(gD, 26), 55356, 56806 + gD % 26) : this.emojis[Math.min(gD - this.a3W, this.a3V - 1)]
	}, this.a3Y = function(pe) {
		for (var fl = pe.length - 2, h = [], aC = 0; aC < fl; aC++) {
			var a3o = pe.charCodeAt(aC) - 56806,
				a3p = pe.charCodeAt(aC + 2) - 56806;
			0 <= a3o && a3o < 26 && 0 <= a3p && a3p < 26 && (h.push(26 * a3o + a3p), aC += 3)
		}
		return h
	}, this.a3q = function(gD) {
		return gD < this.a3W
	}, this.a3r = function(gD) {
		return gD >= 1024 - this.a3T
	}, this.a3s = function(gD) {
		return gD >= this.a3W && gD < this.a3W + this.a3l
	}
}

function cC() {
	this.fC = new a3t, this.a1G = new a3u, this.a1I = new a3v, this.dv = function() {
		this.fC.dv()
	}
}

function a3u() {
	this.a1V = function(pe) {
		for (var fl = pe.length, j = bG, aC = 0; aC < fl; aC++) j.a9(16, pe.charCodeAt(aC))
	}
}

function a3t() {
	var a3w = new Uint8Array(64);
	this.dv = function() {
		var aC;
		for (a3w[0] = 45, a3w[37] = 95, aC = 0; aC < 10; aC++) a3w[aC + 1] = 48 + aC;
		for (aC = 0; aC < 26; aC++) a3w[aC + 11] = 65 + aC, a3w[aC + 38] = 97 + aC
	}, this.wV = function(a3x) {
		for (var a1L = bK, a1T = new Uint8Array(a3x), aC = 0; aC < a3x; aC++) a1T[aC] = a1L.sr(6);
		return a1T
	}, this.wU = function(a1T) {
		for (var fl = a1T.length, a3y = a3w, h = [], aC = 0; aC < fl; aC++) h.push(String.fromCharCode(a3y[a1T[aC]]));
		return h.join("")
	}, this.a3z = function(value, a40) {
		for (var a3y = a3w, h = [], aC = 0; aC < a40; aC++) h.push(String.fromCharCode(a3y[value >> 6 * (a40 - 1 - aC) & 63]));
		return h.join("")
	}
}

function cK() {
	var a41, a42, a43;
	a41 = [32, 65, 191, 913, 931], a42 = [64, 127, 688, 930, 1155], a43 = new Array(a41.length + 1);
	for (var aC = 0; aC < a43.length; aC++) {
		a43[aC] = 0;
		for (var g4 = aC - 1; 0 <= g4; g4--) a43[aC] += a42[g4] - a41[g4]
	}

	function a49(ev) {
		for (var aC = a41.length - 1; 0 <= aC; aC--)
			if (ev >= a41[aC] && ev < a42[aC]) return aC;
		return -1
	}
	this.a1M = function(pe) {
		return 0 !== (pe = pe.trim()).indexOf("Bot ") && 0 !== pe.indexOf("[Bot] ") && function(pe, a46, a47) {
			var fl = (pe = pe.trim()).length;
			if (fl < a46 || a47 < fl) return !1;
			for (var ev, a48 = 0, aC = 0; aC < fl; aC++)
				if (ev = pe.charCodeAt(aC), a48 += 65 <= ev && ev <= 90 || 1040 <= ev && ev <= 1071 ? 1 : 0, -1 === a49(ev)) return !1;
			if (3 < a48 && a48 > Math.floor(fl / 2)) return !1;
			return !0
		}(pe, 3, 20)
	}, this.a4A = function(pe) {
		for (var fl = (pe = pe.trim()).length, h = [], aC = 0; aC < fl; aC++) {
			var ev, hJ = a49(ev = pe.charCodeAt(aC));
			h.push(a43[hJ] + ev - a41[hJ])
		}
		return h
	}, this.a1X = function(h) {
		for (var ev, g5, pe = "", fl = h.length, aC = 0; aC < fl; aC++)
			for (g5 = 1; g5 < a43.length; g5++)
				if (h[aC] < a43[g5]) {
					ev = a41[g5 - 1] + h[aC] - a43[g5 - 1], pe += String.fromCharCode(ev);
					break
				} return pe
	}, this.a4B = function(pe) {
		for (var h = this.a4A(pe), result = "", aC = 0; aC < h.length; aC++) result = (result += h[aC] < 10 ? "00" : h[aC] < 100 ? "0" : "") + h[aC].toString(10);
		return result
	}, this.a4C = function(pe) {
		for (var h = new Array(Math.floor(pe.length / 3)), aC = 0; aC < pe.length; aC += 3) h[Math.floor(aC / 3)] = parseInt(pe.substring(aC, aC + 3));
		return this.a1X(h)
	}, this.a4D = function(pe) {
		for (var gD, h = [pe.length], aC = 0; aC < pe.length; aC++) h[aC] = pe.charCodeAt(aC) - 48;
		var result = "";
		for (aC = 0; aC < pe.length; aC++) aC === pe.length - 1 || 51 < 10 * h[aC] + h[aC + 1] ? result += h[aC].toString() : (gD = 10 * h[aC] + h[aC + 1], result += String.fromCharCode(gD + (gD < 26 ? 65 : 71)), aC++);
		return result
	}, this.a4E = function(pe) {
		for (var ev, result = "", aC = 0; aC < pe.length; aC++) 48 <= (ev = pe.charCodeAt(aC)) && ev < 58 ? result += String.fromCharCode(ev) : 65 <= ev && ev < 75 ? result += "0" + (ev - 65).toString() : 75 <= ev && ev < 91 ? result += (ev - 65)
			.toString() : 97 <= ev && ev < 123 && (result += (ev - 71).toString());
		return result
	}, this.a4F = function(pe) {
		for (var fl = pe.length, h = [], aC = 0; aC < fl; aC++)(ev = pe.charCodeAt(aC)) < 58 ? h.push(pe[aC]) : (ev -= ev < 91 ? 65 : 71, h.push(String(bO.gC(ev, 10))), h.push(String(ev - 10 * bO.gC(ev, 10))));
		var fl = h.length - 2,
			ev = 0,
			a1T = [];
		for (aC = 0; aC < fl; aC += 3) a1T[ev++] = parseInt(h[aC] + h[aC + 1] + h[aC + 2]);
		return a1T
	}, this.a4G = function() {
		for (var eT, a4H = "", aC = 0; aC < 6; aC++) eT = 48 + az.random() % 36, eT += 58 <= eT ? 39 : 0, a4H += String.fromCharCode(eT);
		return a4H
	}
}

function a3v() {
	this.a4A = function(pe, a1Y, a4I) {
		for (var a4J = [], fl = pe.length, max = 0, aC = 0; aC < fl; aC++) {
			var gD = pe.charCodeAt(aC);
			a4J.push(gD), max = Math.max(max, gD)
		}
		var a1Z = max < 128 ? 7 : 16;
		for (a4I.a9(a1Y, fl), a4I.a9(1, +(16 == a1Z)), aC = 0; aC < fl; aC++) a4I.a9(a1Z, a4J[aC])
	}
}

function dL() {
	this.a4K = new a4L, this.result = new a4M, this.a4N = new a4O, this.nM = new a4P, this.a4Q = new a4R, this.a4S = new a4T, this.dv = function() {
		this.result.dv()
	}
}

function a4O() {
	this.a4U = function() {
		for (var fl = am.lf, xw = am.lk, a4V = [], aC = 0; aC < fl; aC++) {
			var hJ = xw[aC];
			bD.h7.a4W(hJ) && a4V.push(hJ)
		}
		return a4V
	}, this.a4X = function() {
		if (0 === bj.lW[aE.a4Y]) return this.a4Z();
		bk.lA(aE.a4Y);
		for (var a4V = [], fl = bR.gG[0], gP = bR.gP, aC = 0; aC < fl; aC++) {
			var hJ = gP[aC];
			bD.h7.a4W(hJ) && a4V.push(hJ)
		}
		return a4V
	}, this.a4Z = function() {
		var hJ = mk[0];
		return bD.h7.a4W(hJ) ? [hJ] : []
	}, this.a4a = function(a4V) {
		for (var fl = a4V.length, em = 0, hZ = ah.hZ, aC = 0; aC < fl; aC++) em += hZ[a4V[aC]];
		return em
	}
}

function a4L() {
	function a4c(a4j) {
		0 === aE.a4i && 2 !== aE.a4k && (aE.a4i = a4j, ax.a4l(), bU.a4Q.a4m(), aY.show(1 === aE.a4n, !1, 2 === aE.a4n, !1, !0), bU.result.a4m(), bU.a4S.eq(), bU.nM.eq(), bU.nM.a4o(), aO.a4p(), aO.a4q(!0), aO.a4r(247), aW.nX(!0), aX.nX(!0), ax.nX(),
			bi.e2 = !0)
	}

	function a4f(a4s) {
		2 !== aE.a4k && (aE.a4k = 2, aE.a4t = aE.a4u, aM.vH(), aS.a4v(), a4s && aY.a4w(bD.h7.hy(aE.fV)), bU.nM.a4x(a4s), aO.a4q(!0), aO.a4r(956), aO.a4r(957), aO.a4r(248), aW.nX(!0), aX.nX(!0), ax.nX(), bF.a4y(), aE.hu && a4s && bi.a4z.a50(), bi
			.e2 = !0, be.a51(), a1.a2.setState(0))
	}
	this.a4b = function() {
		a4c(2)
	}, this.a4d = function() {
		a4c(1)
	}, this.a4e = function() {
		a4c(1), a4f(!0)
	}, this.a4g = function() {
		a4f(!1)
	}, this.a4h = function() {
		return 0 !== aE.a4i
	}
}

function a4P() {
	var a52 = 0;
	this.eq = function() {
		var a5A;
		2 === aE.a4i ? aO.a53(0, 59) : (1 !== aE.a4n || aE.lT || aE.hu || aE.hv || __fx.wins.recordWin(aE.lR, !!aE.a39, function(msg) {
			aO.a3A(0, msg, 40, 0, bE.qa, bE.qX, -1, !1)
		}), aE.lR < 7 ? (a5A = bj.lW[aE.a4Y], a5A = bj.a5C[a5A], aR.a5D(L(40, [a5A]), 2, 1, 12), aO.a3A(0, L(41, [a5A]), 40, 0, bE.qa, bE.qX, -1, !1)) : 8 === aE.lR ? (aE.hv ? aO.a53(aE.a58, 3) : aE.a4n ? aO.a53(aE.a58, 2) : aO.a53(1 - aE
			.fV, 3), aE.a59.a2z(aE.a58)) : 9 === aE.lR ? aO.a5E() : aO.a5F(aE.a58))
	}, this.a4x = function(a4s) {
		aE.il || 2 === aE.a4i && !a4s ? aI.oL(2700) : (a4s = a4s ? mk[0] : aE.a58, aI.o7(a4s, 2700, !1, 0))
	}, this.a4o = function() {
		a52 = 0, aE.hu || aE.lT || (a52 = 54)
	}, this.nN = function() {
		var pe;
		0 !== a52 && 0 === --a52 && (pe = b1.z.a5H(), aE.lR < 7 ? pe += "/log/team" : 8 === aE.lR ? pe += "/log/1v1" : 9 === aE.lR ? pe += "/log/zombies" : pe += "/log/br", aO.a3A(720, pe, 736, 0, bE.qa, bE.qy, -1, !1), aE.a5I < 0 || (pe = b1.z
			.a5H() + "/log/?r=" + bI.fC.a3z(aE.a5I, 6), aO.a3A(1071, pe, 736, 0, bE.qa, bE.qy, -1, !1)))
	}
}

function a4T() {
	function a5T() {
		var wo;
		return 8 === aE.lR ? 0 : (wo = Math.floor(ah.a5U[aE.fV] / 50), (wo = Math.min(wo, 200)) / 100)
	}

	function a5K() {
		var wo = a5T();
		0 === wo || aE.hv || aO.a3A(440, L(42, [wo.toFixed(2)]), 40, 0, bE.qs, bE.qX, -1, !1)
	}
	this.eq = function() {
		var a5L;
		0 === bU.result.a5J || 0 === bU.result.a4V.length || 8 === aE.lR ? bD.h7.hy(aE.fV) && a5K() : (function(a5L) {
			7 !== aE.lR && 10 !== aE.lR && 9 !== aE.lR || 0 !== aE.a4n && a5L && (9 === aE.lR ? aO.a3A(600, L(46, [100 * (1 + aE.a39)]), 40, 0, bE.qa, bE.qX, -1, !1) : aO.a3A(600, L(46, [a5L.toFixed(2)]), 40, 0, bE.qa, bE.qX, -1, !1))
		}(a5L = function() {
			aO.a3A(520, L(43), 40, 0, bE.qa, bE.qX, -1, !1);
			for (var a4V = bU.result.a4V, fl = a4V.length, hZ = ah.hZ, h = [], aC = 0; aC < fl; aC++) {
				var hJ = a4V[aC];
				h.push({
					hJ: hJ,
					em: hZ[hJ]
				})
			}
			h.sort((g4, g5) => g5.em - g4.em);
			var a5C = ah.a3B,
				em = bU.result.a5V,
				wo = bU.result.a5J,
				pe = "",
				a5L = 0;
			for (aC = 0; aC < fl; aC++) {
				var iZ = h[aC].em * wo / (100 * em),
					a5X = a5C[h[aC].hJ] + ": " + iZ.toFixed(2) + "   ";
				h[aC].hJ !== aE.fV || aE.hv || (a5L = iZ, 9 === aE.lR && 0 !== aC && (a5L = 0)), 2 < aC && 4 !== fl ? 3 === aC && (pe += "(" + L(44, [fl - 3]) + ")") : pe += a5X
			}
			aO.a3A(560, bD.pi.a5Y(pe), 40, 0, bE.qs, bE.qX, -1, !1), a5L ? aO.a3A(580, L(45, [a5L.toFixed(2) + " + " + a5T().toFixed(2)]), 40, 0, bE.qs, bE.qX, -1, !1) : bD.h7.hy(aE.fV) && a5K();
			return a5L
		}()), 2 === aE.a4i || 7 <= aE.lR || function(a5L) {
			var a4V = bU.result.a4V,
				fl = a4V.length,
				a5Z = ah.a5Z,
				hZ = ah.hZ,
				a5a = [];
			loop: for (var aC = 0; aC < fl; aC++) {
				var hJ = a4V[aC],
					a5b = bD.pi.pw(a5Z[hJ]);
				if (null !== a5b) {
					for (var a5c = hZ[hJ], g5 = a5a.length - 1; 0 <= g5; g5--)
						if (a5b === a5a[g5].name) {
							a5a[g5].em += a5c, a5a[g5].h.push({
								hJ: hJ,
								em: a5c
							});
							continue loop
						} a5a.push({
						name: a5b,
						em: a5c,
						h: [{
							hJ: hJ,
							em: a5c
						}]
					})
				}
			}
			if (0 !== a5a.length) {
				a5a.sort((g4, g5) => g5.em - g4.em);
				var h = a5a[0].h,
					a5d = (h.sort((g4, g5) => g5.em - g4.em), "[" + a5a[0].name + "]"),
					a5e = 512 * bU.result.a5J / 26214400,
					m4 = (aO.a3A(0, L(47, [a5d, a5e.toFixed(4)]), 40, 0, bE.qa, bE.qX, -1, !1), h.length),
					a1R = a5a[0].em,
					a5f = 1e4 * a5e;
				for (aC = 0; aC < m4; aC++)
					if (h[aC].hJ === aE.fV && !aE.hv) {
						aO.a3A(600, L(48, [(a5f * h[aC].em / (10 * a1R)).toFixed(2)]), 40, 0, bE.qa, bE.qX, -1, !1), aO.a3A(640, L(49, [(.2 * a5L).toFixed(2), a5d]), 40, 0, bE.qa, bE.qX, -1, !1);
						break
					}
			}
		}(a5L))
	}, this.a5P = function() {
		var a5Q, a5R;
		aE.lT || bU.a4K.a4h() || (a5Q = ah, a5R = aE.fV, 0 === a5Q.a5S[a5R]) || a5Q.kD[a5R] < 1 || 2 * a5Q.t8[a5R] > 3 * (a5Q.kC[a5R] + a5Q.kD[a5R]) || a5K()
	}
}

function a4M() {
	this.dv = function() {
		this.a5g = 0, this.a4V = [], this.a5V = 0, this.a5J = 0
	}, this.a4m = function() {
		var vc;
		aE.lT || (vc = this, 2 === aE.a4i ? vc.a4V = bU.a4N.a4U() : aE.il ? vc.a4V = bU.a4N.a4X() : vc.a4V = bU.a4N.a4Z(), vc.a5g = bl.a5i.a5j(), vc.a5V = Math.max(1, bU.a4N.a4a(vc.a4V)), bB.h7.sp(), 8 === aE.lR ? bU.result.a5J = 0 : vc.a5J =
			100 * bU.result.a5g * (1 + aE.a39))
	}
}

function a4R() {
	this.a4m = function() {
		if (2 === aE.a4i) aE.a4n = 2;
		else {
			if (8 === aE.lR) bD.h7.kW(0) || 0 === ah.nl[0] ? aE.a58 = 1 : bD.h7.kW(1) || 0 === ah.nl[1] ? aE.a58 = 0 : aE.a58 = +(ah.hZ[1] > ah.hZ[0]);
			else {
				if (aE.il) {
					var lh = bk.a5m();
					if (aE.a4Y = lh, bj.lW[lh]) return void(aE.a4n = +(bj.fj[aE.fV] === lh))
				}
				aE.a58 = mk[0]
			}
			aE.a4n = +(aE.a58 === aE.fV)
		}
	}
}

function dQ() {
	this.id = 0, this.eC = 0, this.a0Y = null, this.a0Z = null, this.a0a = null, this.a0g = null, this.a2 = new a5n, this.dv = function() {
		var self, eC;
		self = this, "undefined" == typeof Android || "function" != typeof Android.getVersion || (eC = Android.getVersion()) < 12 || (self.eC = eC, self.id = 1, self.a0Z = Android),
			function(self) {
				var eC;
				"undefined" != typeof mwIOSdataX && window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.iosCommandA && (self.id = 2, self.a0a = mwIOSdataX, self.a0g = window.webkit.messageHandlers.iosCommandA, eC =
					self.a0a.version, self.eC = eC ? Number(eC) : 0)
			}(this),
			function(self) {
				var a0Y;
				try {
					if (!(a0Y = window.localStorage)) return;
					a0Y.setItem("tls7", "1"), a0Y.removeItem("tls7")
				} catch (error) {
					return
				}
				self.a0Y = a0Y
			}(this)
	}
}

function a5n() {
	this.a5r = function() {
		bm.s7.a0x(), bm.s7.a0y(), b1.z.close(0, 3255), 0 === a1.id ? a1.a0Y && a1.a0Y.clear() : 1 === a1.id ? a1.a0Z.saveString(199, "") : 2 === a1.id && a1.a0g.postMessage("clear")
	}, this.a5s = function() {
		2 === a1.id ? a1.a0g.postMessage("showConsentForm") : 1 === a1.id && a1.a0Z.setState(7)
	}, this.a5t = function() {
		this.setState(14)
	}, this.j1 = function() {
		return 1 === bm.buffer.a0N(2)
	}, this.a5u = function() {
		bm.buffer.a0M(102, "")
	}, this.setState = function(a5v) {
		1 === a1.id && 5 <= a1.eC && a1.a0Z.setState(a5v)
	}, this.a3 = function() {
		var a5w;
		1 === a1.id && 7 <= a1.eC ? a1.a0Z.setState(5) : 2 === a1.id ? a1.a0g.postMessage("reload 0") : ((a5w = new URL(window.location)).searchParams.set("v", "" + Math.floor(1e3 * Math.random())), window.location.href = a5w.toString())
	}, this.eh = function() {
		0 !== a1.id && (1 === a1.id ? a1.a0Z.prepareAd("8646194357") : 2 === a1.id && (0 === a1.eC ? a1.a0g.postMessage("prepare ad 2904813909") : a1.a0g.postMessage("loadAds 2904813909")))
	}, this.en = function(em) {
		return 0 !== a1.id && (1 === a1.id ? 12 <= a1.eC && (a1.a0Z.presentAd(em), !0) : 2 === a1.id && 0 !== a1.eC && (a1.a0g.postMessage("showAd"), !0))
	}, this.e4 = function() {
		2 === a1.id && a1.eC < 23 && u.v(4, 1, new w("App Update Required", "A new iOS app version with bug fixes was published.<br>Please download the new Territorial.io app version for iOS:<br><a href='" + bN.a5x + "' target='_blank'>" + bN
			.a5x + "</a>", !0, [new x("⬅️ " + L(50), function() {
				u.v(0)
			}, bE.rH)]))
	}
}

function df() {
	function a5z(e) {
		mT(e), u.v(4, 5, new w("🚀 New Game Update", "The game was updated! Please reload the game. An internet connection is required." +
			"<div style='border: white; border-width: 1px; border-style: solid; margin: 10px; padding: 5px;'><h2>FX Client is not yet compatible with the latest version of the game.</h2><p>Updates should normally be available within a few hours.<br>You can still use FX to play in singleplayer mode.</p></div>",
			!0, [new x("⬅️ " + L(50), function() {
				u.a60()
			}), new x("🔄 Reload", function() {
				a1.a2.a3()
			}, bE.qx)]))
	}

	function a6C(e) {
		mT(e), u.v(4, 5, new w(L(51), {
			"3249": "No servers found",
			"4705": "Lobby not found",
			"4730": "Kicked from lobby"
		} [e] ?? a67(e), !0))
	}

	function a67(e) {
		var pe = " [" + e + "]";
		return 3249 === e || 1006 === e ? "No Internet / No Server Response / Server Restart" + pe : 4527 === e ? "Player already in lobby" + pe : 4577 === e ? "Your IP is banned." + pe : 4530 === e ? "Lobby Timeout" + pe : 4528 === e ?
			"Lobby Kick: Another login detected." + pe : 4540 === e ? "You have been kicked." + pe : 4495 === e ? "Account doesn't exist." : 4229 === e ? "Bad Internet / Unresponsive Client" + pe : 4555 === e ? "This Account is blocked." + pe :
			4580 === e ? "More Gold needed" + pe : 4557 <= e && e <= 4560 || 4589 == e ? "Please try again later!" + pe : 4591 === e ? "The algo determined you are a bot." + pe : 3290 === e ? "The map could not be loaded." + pe : "Unknown error" + pe
	}

	function mT(e) {
		a62(e), u.z.a0()
	}

	function a62(e) {
		4540 === e && b1.z.a6E(e);
		var a5v = ab.a61();
		bx.close(), 6 === a5v ? b1.z.a6E(e) : bq.fI ? (u.y(), bq.yv(), b1.z.close(b1.z.fJ, 3256)) : 8 === a5v && aE.a6F(!0)
	}
	this.q = [], this.a5y = function(od, e) {
		if (1 === od && __fx.customLobby.isActive() && 6 !== ab.a61() && __fx.customLobby.setActive(!1), console.log("socket close index " + od + " error " + e), this.q.push(e), 4321 === e && (data = bm.z.a0s(0)) && (console.log("Reset to: " +
				data.pm), bm.s7.q9(105, data.pm), bm.s7.q9(106, data.password)), 8 === u.wS && 0 === od)
			if (4211 === e) a5z(e);
			else {
				if (bq.fI && (4495 === e || 4480 === e) && b1.z.fJ !== od) return void u.a60();
				if (8 !== ab.a61() && a62(), 4480 === e) return bm.s7.a0z(), void u.v(4, 0, new w(L(53), L(54), !0));
				var data = 0;
				u.a65() && 10 === u.a65().a66 && (data = u.a65().a66), u.v(4, data, new w(L(51), a67(e), !0))
			}
		else {
			data = ab.a61();
			if (6 === data) {
				if (4211 === e) return void a5z(e);
				if (4215 !== e && 4516 !== e && 4527 !== e && 4533 !== e && 4528 !== e && !(4557 <= e && e <= 4560) && 4577 !== e && 4576 !== e) return void aa.a68(od)
			} else if (bq.fI) {
				if (od !== b1.z.fJ) return
			} else {
				if (8 === data) return void(od !== b1.z.a69 || aE.lT || 1 !== aE.a4k || aE.hu || aO.a6A(L(52, [e])));
				if (!(4579 <= e && e <= 4589)) return
			}(4591 === e ? function(e) {
				mT(e), u.v(4, 5, new w("🤖 Bot Detection", "The algo thinks you are a bot. Please reload the game to fix this issue. An internet connection is required.", !0, [new x("⬅️ " + L(50), function() {
					u.a60()
				}), new x("🔄 Reload", function() {
					a1.a2.a3()
				}, bE.qx)]))
			} : a6C)(e)
		}
	}, this.a6D = function(e) {
		this.q.push(e), 8 === ab.a61() ? aE.lT || 1 !== aE.a4k || aO.a6A(L(52, [e])) : a6C(e)
	}, this.t = function() {
		this.q.push(3268), mT(3268)
	}
}

function dF() {
	var a6G, a6H, a6I = -15e3,
		a6J = !1;

	function hz(e) {
		a6d() || (a6J = !0, a6e(e, 1), b1.z.a6f(b1.z.a69), a6g(Math.floor(i.l * e.clientX), Math.floor(i.l * e.clientY)))
	}

	function a6S(e) {
		a6I = bi.el, a6e(e, 1), b1.z.a6f(b1.z.a69), 0 < e.touches.length && (a6G = Math.floor(i.l * e.touches[0].clientX), a6H = Math.floor(i.l * e.touches[0].clientY), av.a6S(e) || a6g(a6G, a6H))
	}

	function a6g(fs, fu) {
		u.hz(fs, fu), 0 === aE.a4k ? ab.hz(fs, fu) : bF.a6h(fs, fu) || bh.hz(fs, fu) || aY.hz(fs, fu) || aM.a6i(fs, fu) || aQ.hz(fs, fu) || 0 <= aN.hz(fs, fu) || ax.hz(fs, fu) || bM.a6j(fs, fu) || aM.a6k(fs, fu)
	}

	function a6O(e) {
		a6d() || (a6J = !0, a6e(e, 1), a6l(Math.floor(i.l * e.clientX), Math.floor(i.l * e.clientY)))
	}

	function a6T(e) {
		a6I = bi.el, a6e(e, 1), 0 < e.touches.length && (a6G = Math.floor(i.l * e.touches[0].clientX), a6H = Math.floor(i.l * e.touches[0].clientY), av.a6T(e) || a6l(a6G, a6H))
	}

	function a6l(fs, fu) {
		bM.uH() || (bM.hq = fs, bM.hr = fu), u.a6O(fs, fu), 0 === aE.a4k ? ab.a6O(fs, fu) : (bW.hs(fs, fu), bh.a6O(fs, fu) || (aN.a6O(fs, fu), aM.ib() ? aM.a6O(fs, fu) : aS.i0 ? aS.a6O(fs) && (bi.e2 = !0) : (aW.a6O(fs, fu), aT.oH && aT.a6O(fs, fu) &&
			(bi.e2 = !0))))
	}

	function a6Q(e) {
		a6d() || (a6e(e, 1), a6m(), 0 === aE.a4k ? (ab.click(-1024, -1024), aU.reset()) : (aW.a6n(-1024, -1024), aN.a6O(-1024, -1024), aS.a6o(), aT.oH = !1))
	}

	function a6P(e) {
		a6d() || (a6e(e, 1), a6p(Math.floor(i.l * e.clientX), Math.floor(i.l * e.clientY), 2 === e.button), bM.a6M && (bM.a6M = !1, e.preventDefault()))
	}

	function click(e) {
		a6d() || a6e(e, 1)
	}

	function a6U(e) {
		a6I = bi.el, a6e(e, 1), e && e.touches && 0 < e.touches.length && 0 !== aE.a4k ? aT.oH = !1 : av.a6q() || (a6p(a6G, a6H, !1), bM.a6M && (bM.a6M = !1, e.preventDefault()))
	}

	function a6V(e) {
		a6I = bi.el, a6e(e, 1), a6p(a6G, a6H, !1), bM.a6M && (bM.a6M = !1, e.preventDefault())
	}

	function a6W(e) {}

	function a6X(e) {}

	function a6Y(e) {
		a6d() || a6e(e, 0)
	}

	function a6p(fs, fu, a6r) {
		a6m(), 0 === aE.a4k ? ab.click(fs, fu) : (aW.a6n(fs, fu), bh.a6n(), aS.a6o(), aT.oH = !1, aM.click(fs, fu, a6r) ? bi.e2 = !0 : aN.a6P(fs, fu))
	}

	function a6m() {
		u.a6m()
	}

	function a6R(e) {
		var fs, fu, deltaY;
		a6d() || (a6e(e, 1), b1.z.a6f(b1.z.a69), fs = Math.floor(i.l * e.clientX), fu = Math.floor(i.l * e.clientY), deltaY = e.deltaY, 1 === e.deltaMode && (deltaY *= 16), u.a6R(fs, fu, deltaY), 0 === aE.a4k ? ab.a6R(fs, fu, deltaY) : aW.a6R(fs, fu,
			deltaY) || (aS.a6s(fs, fu) ? aS.a6R(deltaY) && (bi.e2 = !0) : aT.a6R(fs, fu, deltaY)))
	}

	function a6Z(e) {
		a6e(e, 0)
	}

	function a6e(e, id) {
		0 === id && u.ib() || (id = window.innerWidth / document.documentElement.clientWidth) < .999 || 1.001 < id || 0 !== ab.a61() && e.preventDefault()
	}

	function a6a(e) {
		if (!(0 < i.w9) && __fx.keybindHandler(e.key)) return;
		a6d() || 0 < i.w9 || (e = e.code) && e.length && (ba.ev(e, 18) ? at.a6u(3) : ba.ev(e, 22) ? at.a6u(0) : ba.ev(e, 20) ? at.a6u(1) : ba.ev(e, 24) ? at.a6u(2) : ba.ev(e, 10) ? aS.a6v(31 / 32) : ba.ev(e, 8) ? aS.a6v(32 / 31) : ba.ev(e, 6) ? aS
			.a6v(7 / 8) : ba.ev(e, 4) ? aS.a6v(8 / 7) : ba.ev(e, 14) ? 0 !== aE.a4k && aT.a6R(Math.floor(i.j / 2), Math.floor(i.k / 2), -200) : ba.ev(e, 16) ? 0 !== aE.a4k && aT.a6R(Math.floor(i.j / 2), Math.floor(i.k / 2), 200) : ba.ev(e, 0) ?
			aE.a4k && bW.ht(0) : ba.ev(e, 2) ? aE.a4k && bW.ht(1) : ba.ev(e, 30) ? aE.a4k && bW.ht(2) : ba.ev(e, 32) ? aE.a4k && bW.ht(3) : ba.ev(e, 26) ? aE.a4k && bW.iV() : ba.ev(e, 28) && aE.a4k && bW.ia())
	}

	function a6b(e) {
		if (!a6d() && !(0 < i.w9 || bi.el < 400)) {
			var code = e.code;
			if (code && code.length && !("Enter" === code && u.a6w(1) || "Space" === code && u.a6w(0))) return bq.fI ? bq.z5.a6w(code) ? void 0 : void("Escape" === code && bM.gE()) : void(8 !== ab.a61() && ab.a6w(e) ? bi.e2 = !0 : "Escape" === code ?
				bM.gE() : ba.ev(code, 18) ? at.a6x(3) : ba.ev(code, 22) ? at.a6x(0) : ba.ev(code, 20) ? at.a6x(1) : ba.ev(code, 24) ? at.a6x(2) : ba.ev(code, 12) ? bF.a6y(!aE.oF) : "Space" === code && aE.a4k && (aN.hw && aN.a6z(), aE.hu) &&
				bF.a70(!1))
		}
	}

	function a6c() {
		"hidden" !== document.visibilityState && (bi.e2 = !0)
	}

	function a6d() {
		return a6I + 15e3 > bi.el
	}

	function resize() {
		i.a72()
	}
	this.a6K = 0, this.a6L = "", this.a6M = !1, this.hq = 0, this.hr = 0, this.dv = function() {
		a6N.addEventListener("mousedown", hz, {
			passive: !1
		}), a6N.addEventListener("mousemove", a6O, {
			passive: !1
		}), a6N.addEventListener("mouseup", a6P, {
			passive: !1
		}), a6N.addEventListener("click", click, {
			passive: !1
		}), a6N.addEventListener("mouseleave", a6Q, {
			passive: !1
		}), a6N.addEventListener("wheel", a6R, {
			passive: !1
		}), a6N.addEventListener("touchstart", a6S, {
			passive: !1
		}), a6N.addEventListener("touchmove", a6T, {
			passive: !1
		}), a6N.addEventListener("touchend", a6U, {
			passive: !1
		}), a6N.addEventListener("touchcancel", a6V, {
			passive: !1
		}), a6N.addEventListener("dragover", a6W), a6N.addEventListener("drop", a6X), a6N.addEventListener("dblclick", a6Y), document.addEventListener("contextmenu", a6Z), document.addEventListener("keydown", a6a), document.addEventListener(
			"keyup", a6b), document.addEventListener("visibilitychange", a6c), window.addEventListener("resize", resize)
	}, this.a6j = function(fs, fu) {
		return !!bF.hz(fs, fu) || !!(aW.hz(fs, fu) || aT.hz(fs, fu) || aS.hz(fs, fu) || aO.hz(fs, fu))
	}, this.a71 = a6d, this.uH = function() {
		return !a6J || 0 < a6I
	}, this.gE = function() {
		if (!u.ib()) return 8 === ab.a61() ? aE.oF ? void bF.a6y(!1) : bh.ib ? void bh.a6z() : void aN.a6z() : void(7 !== ab.a61() && 6 === ab.a61() && aa.a73());
		u.a6w(2)
	}
}

function c8() {
	this.tp = new a74, this.tw = new a75, this.h7 = new a76, this.pi = new a77, this.p9 = new a78, this.p8 = new a79, this.canvas = new a7A, this.color = new a7B, this.a7C = new a7D, this.dv = function() {
		this.tp.a0w()
	}
}

function a75() {
	this.a7E = function(h) {
		h.fill(0)
	}, this.a7F = function(h) {
		for (var fl = h.length, aC = 0; aC < fl; aC++) h[aC] = []
	}, this.a7G = function(a3o, a7H) {
		for (var a3p = bR.gL, aC = 0; aC < 3; aC++) a3p[aC] = a7H * a3o[aC];
		return a3p
	}, this.a7I = function(a3o, a3p, a7J) {
		for (var kO = 0, aC = 0; aC < 3; aC++) kO += Math.abs(a3o[aC] - a3p[aC]);
		return a7J <= kO
	}, this.a7K = function(a3o, a7L) {
		for (var aC = 0; aC < 3; aC++) a3o[aC] = bO.j0(a3o[aC] + a7L, 0, 255);
		return a3o
	}, this.a7M = function(h, wk, wl) {
		wl = wl || h.length - 1;
		for (var a7N = 0, aC = wk = wk || 0; aC <= wl; aC++) a7N += h[aC];
		return a7N
	}, this.a7O = function(h, a7P) {
		for (var aC, a7Q, fl = h.length, a7R = [], g4 = fl - 1; 0 <= g4; g4--) {
			for (aC = a7Q = 0; aC < fl; aC++) a7P(h[aC]) < a7P(h[a7Q]) && (a7Q = aC);
			fl--, a7R.push(h[a7Q]), h[a7Q] = h[fl], h.pop()
		}
		return a7R
	}, this.min = function(h) {
		var aC, gD, fl = h.length;
		if (0 === fl) return 0;
		for (gD = h[0], aC = 1; aC < fl; aC++) gD = Math.min(gD, h[aC]);
		return gD
	}, this.max = function(h) {
		var fl = h.length;
		if (0 === fl) return 0;
		for (var gD = h[0], aC = 1; aC < fl; aC++) gD = Math.max(gD, h[aC]);
		return gD
	}, this.a7S = function(h, gD) {
		for (var fl = h.length, hE = 0, aC = 0; aC < fl; aC++) hE += h[aC] > gD;
		return hE
	}, this.a7T = function(a7U, a7V, min) {
		for (var fl = a7V[0], aC = fl - 1; 0 <= aC; aC--) a7U[aC] < min && (a7U[aC] = a7U[--fl]);
		a7V[0] = fl
	}, this.a7W = function(h, fl, value) {
		for (var aC = 0; aC < fl; aC++) h[aC] -= value
	}, this.a7X = function(h) {
		for (var fl = h.length, aC = 0; aC < fl; aC++)
			if ("string" != typeof h[aC]) return !1;
		return !0
	}, this.a7Y = function(pe, h, a7Z) {
		h.fill(0);
		for (var wo = pe.split(","), fl = Math.min(wo.length, h.length), aC = 0; aC < fl; aC++) h[aC] = Math.min(parseInt(wo[aC]), a7Z)
	}, this.a7a = function(pe, h, maxLength) {
		h.fill("");
		for (var wo = pe.split('"'), fl = Math.min(wo.length, 2 * h.length), ij = 0, aC = 1; aC < fl; aC += 2) h[ij++] = wo[aC].slice(0, maxLength)
	}, this.a7b = function(h, hE) {
		if (0 === hE) h.fill(0);
		else {
			var a7N = this.a7M(h),
				fl = h.length;
			if (0 === a7N) h.fill(bO.gC(hE, fl));
			else
				for (var aC = 0; aC < fl; aC++) h[aC] = bO.gC(hE * h[aC], a7N);
			if (0 === (a7N = this.a7M(h))) h[1] = hE;
			else
				for (var ij = 0; a7N++ < hE;) h[ij = (ij + 1) % fl] && h[ij]++
		}
	}, this.a7c = function(h) {
		if (!h) return 0;
		var fl = h.length;
		if (0 === fl) return 0;
		for (var gD = h[fl - 1], aC = fl - 2; 0 <= aC; aC--)
			if (h[aC] !== gD) return aC + 2;
		return 1
	}, this.a7d = function(h) {
		for (var a7N = 0, aC = 0; aC < h.length; aC++) a7N += h[aC].length;
		return a7N
	}, this.a7e = function(a7f) {
		for (var h = [], aC = 0; aC < a7f.length; aC++) h = h.concat(a7f[aC]);
		return h
	}, this.has = function(h, gD) {
		for (var fl = h.length, aC = 0; aC < fl; aC++)
			if (h[aC] === gD) return !0;
		return !1
	}
}

function a7A() {
	this.a3S = function(a7g, eU, a7h) {
		var io = a7g.height,
			a7i = bD.tp.a7j(io, io),
			iu = bD.tp.getContext(a7i);
		return function(j, iu, a7h) {
			iu.fillStyle = a7h, iu.beginPath(), iu.arc(j / 2, j / 2, .47 * j, 0, 2 * Math.PI), iu.fill()
		}(io, iu, a7h), iu.drawImage(a7g, -eU * io, 0), a7i
	}, this.a7l = function(a7m) {
		var iu, ir, io = a7m.height;
		return a7m.width === io && (ir = (iu = bD.tp.getContext(a7m, !0)).getImageData(0, 0, io, io), bD.p8.a7n(ir.data, io, io, .9), iu.putImageData(ir, 0, 0)), a7m
	}
}

function a7B() {
	this.a7o = function(gD) {
		return [gD >> 12 & 63, gD >> 6 & 63, 63 & gD]
	}, this.a7p = function(gD) {
		for (var h = this.a7o(gD), aC = 0; aC < 3; aC++) h[aC] = ~~(4.05 * h[aC]);
		return h
	}, this.a7q = function(gD) {
		gD = this.a7p(gD);
		return bD.color.qS(gD[0], gD[1], gD[2])
	}, this.a7r = function(h) {
		for (var aC = 0; aC < 3; aC++) h[aC] = ~~(h[aC] / 4.04);
		return (h[0] << 12) + (h[1] << 6) + h[2]
	}, this.qS = function(eT, wo, g5) {
		return "rgb(" + eT + "," + wo + "," + g5 + ")"
	}, this.qU = function(eT, wo, g5, g4) {
		return "rgba(" + eT + "," + wo + "," + g5 + "," + g4.toFixed(3) + ")"
	}, this.uJ = function(ev) {
		for (var h = ev.split("(")[1].split(","), gK = bR.gK, aC = 0; aC < 3; aC++) gK[aC] = parseInt(h[aC]);
		return 4 === h.length ? gK[3] = 255 * parseFloat(h[3].slice(0, -1)) : gK[3] = 255, gK
	}, this.uK = function(a7s, fo) {
		for (var h = a7s.slice(a7s.indexOf("(") + 1, a7s.indexOf(")")).split(","), gK = bR.gK, aC = 0; aC < 3; aC++) gK[aC] = bO.j0(parseInt(h[aC].trim(), 10) + fo, 0, 255);
		return 3 === h.length ? this.qS(gK[0], gK[1], gK[2]) : (a7s = parseFloat(h[3].trim()), this.qU(gK[0], gK[1], gK[2], a7s = 0 === a7s ? .3 : a7s))
	}, this.zX = function(a7t, a7u) {
		for (var kO = 0, aC = 0; aC < 3; aC++) kO += Math.abs(a7u[aC] - a7t[aC]);
		if (!(240 <= kO))
			for (aC = 0; aC < 3; aC++) a7u[aC] = a7t[aC] + (a7t[aC] < 128 ? 80 : -80)
	}, this.a7v = function(h) {
		for (var pe = "#", aC = 0; aC < 3; aC++) {
			var eT = h[aC].toString(16);
			pe += 1 === eT.length ? "0" + eT : eT
		}
		return pe
	}, this.a7w = function(pe) {
		var eT, wo;
		return pe.length < 7 ? bE.qR : (eT = parseInt(pe.slice(1, 3), 16), wo = parseInt(pe.slice(3, 5), 16), pe = parseInt(pe.slice(5, 7), 16), this.qS(eT, wo, pe))
	}
}

function a78() {
	this.a7x = function(pe, font, maxWidth) {
		if (font && (zr.font = font), zr.measureText(pe).width <= maxWidth) return pe;
		for (var aC = pe.length - 1; 1 <= aC; aC--)
			if (pe = pe.substring(0, aC), zr.measureText(pe + "...").width <= maxWidth) return pe + "...";
		return "..."
	}
}

function a7D() {
	var a7z = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
	this.a80 = function(el) {
		var a82, pe = new Date(el.getTime() - 6e4 * el.getTimezoneOffset()).toUTCString();
		return pe.length < 12 || (pe = pe.substring(5, pe.length), 0 === (el = el.getTimezoneOffset())) ? pe : (a82 = (el < 0 ? "+" : "-") + bO.gC(Math.abs(el), 60), 0 == (el = Math.abs(el) % 60) ? pe + a82 : pe + a82 + ":" + (el < 10 ? "0" :
			"") + el)
	}, this.a83 = function(el) {
		var pe = el.toUTCString();
		return pe.length < 12 ? pe : function(el) {
			return a7z[el.getUTCDay()]
		}(el) + ", " + pe.substring(5, pe.length - 4)
	}
}

function a74() {
	var a85 = null,
		a8F = (this.a3j = 0, this.a0w = function() {
			var gD = bm.buffer.data[5].value;
			a85 = "px " + gD, "system-ui" !== gD && (a85 += ", system-ui"), this.a3j = im(32, 32, ["a", "b", "m"], 200, a85)
		}, this.a7j = function(j, k) {
			var ev = document.createElement("canvas");
			return ev.width = j, ev.height = k, ev
		}, this.getContext = function(canvas, alpha) {
			return canvas.getContext("2d", {
				alpha: alpha,
				willReadFrequently: !0
			})
		}, this.getImageData = function(p9, j, k) {
			return p9.getImageData(0, 0, j, k)
		}, this.vs = function(type, size) {
			return size = size.toFixed(2), 0 === type ? size + a85 : 1 === type ? "bold " + size + a85 : 2 === type ? "lighter " + size + a85 : 3 === type ? "italic " + size + a85 : 4 === type ? "oblique " + size + a85 : 5 === type ?
				"small-caps " + size + a85 : "small-caps bold " + size + a85
		}, this.textAlign = function(iu, id) {
			iu.textAlign = 0 === id ? "left" : 1 === id ? "center" : "right"
		}, this.textBaseline = function(iu, id) {
			iu.textBaseline = 1 === id ? "middle" : 2 === id ? "bottom" : "top"
		}, this.ty = function(e, code, color) {
			color && code && 5 !== code || (e.classList.toggle("fx-line", !color), e.classList.toggle("fx-box", !code || 5 === code));
			color = this.tx(bf.w3) + " solid " + (color || bE.qa);
			5 === (code = code || 5) ? e.style.border = color : 4 === code ? e.style.borderLeft = color : 2 === code ? e.style.borderBottom = color : 6 === code ? e.style.borderRight = color : e.style.borderTop = color
		}, this.wq = function(e, fs, fu, j, k) {
			e = e.style;
			e.left = this.wr(fs), e.top = this.wr(fu), e.width = this.wr(j), e.height = this.wr(k)
		}, this.tq = function(gD) {
			return 1 + gD * a1.a2.j1()
		}, this.vJ = function(oO, hK) {
			return oO * this.tq(void 0 === hK ? .5 : hK) * i.j2 / i.l
		}, this.wp = function(oO, hK) {
			return oO * this.tq(void 0 === hK ? .5 : hK) * i.j2
		}, this.wW = function(oO, hK, a86) {
			return this.tq(hK) * Math.min(oO * i.j2, a86 * i.j) / i.l
		}, this.tx = function(gD) {
			return gD.toFixed(1) + "px"
		}, this.wr = function(gD) {
			return this.zJ(gD).toFixed(1) + "px"
		}, this.zJ = function(gD) {
			return gD / i.l
		}, this.a88 = function(a89) {
			for (var pe = "<ul>", fl = a89.length, aC = 0; aC < fl; aC++) pe += "<li>" + a89[aC][0] + ": <a href='" + a89[aC][1] + "' target='_blank'>" + a89[aC][0] + "</a></li>";
			return pe += "</ul>"
		}, this.a8A = function(a8B) {
			return "<a href='" + a8B + "' target='_blank'>" + a8B + "</a>"
		}, this.a8C = function(e) {
			navigator.clipboard && navigator.clipboard.writeText(e.value)
		}, this.zV = function(e) {
			var em = e.textContent;
			bD.pi.a8D(em, "✔") || (1 === em.length ? e.textContent = "✔" : e.textContent = em + " ✔", setTimeout(function() {
				e.textContent = em
			}, 500))
		}, this.measureText = function(pe) {
			return zr.measureText(pe).width
		}, this.wg = function(a8E) {
			a8E.style.overflowX = "auto", a8E.style.overflowY = "hidden", a8E.style.whiteSpace = "nowrap", a8E.addEventListener("wheel", function(e) {
				Math.abs(e.deltaY) < Math.abs(e.deltaX) || (this.scrollLeft += e.deltaY, this.ws = this.scrollLeft, e.preventDefault())
			}), a8E.addEventListener("scroll", function() {
				this.ws = this.scrollLeft
			})
		}, -1e4);

	function a8I(a8H) {
		performance.now() - a8F < 600 || (a8F = performance.now(), a8H())
	}
	this.xW = function(e, a8G, a8H) {
		a8G && (e.onclick = function() {
			performance.now() - a8F < 600 || a8G()
		}), e.addEventListener("contextmenu", function(vo) {
			vo.preventDefault(), a8I(a8H)
		}), e.addEventListener("touchstart", function(vo) {
			2 === vo.touches.length && (vo.preventDefault(), a8I(a8H))
		}, {
			passive: !1
		})
	}
}

function a76() {
	this.hx = function(a5v) {
		return 0 === a5v ? 1 === aE.a4k && aE.iB : 1 === a5v ? 1 === aE.a4k && !aE.iB : 2 === aE.a4k
	}, this.hy = function(player) {
		return 0 !== ah.nl[player] && 2 !== ah.a8J[player]
	}, this.a8K = function(player) {
		return player === aE.fV && 2 !== ah.a8J[player]
	}, this.ln = function(player, kI) {
		return player !== kI && (0 === bj.fj[player] || bj.fj[player] !== bj.fj[kI])
	}, this.mu = function() {
		return am.lf < 2 ? 0 : aE.il ? 1 < bk.a8L() : ah.hZ[mk[1]]
	}, this.a8M = function() {
		var lf = am.lf;
		if (0 !== lf) {
			if (!aE.il) return !this.kW(mk[0]);
			for (var fj = bj.fj, lh = bk.li(), lk = am.lk, aC = lf - 1; 0 <= aC; aC--) {
				var hJ = lk[aC];
				if (fj[hJ] === lh && !this.kW(hJ)) return 1
			}
		}
		return 0
	}, this.a8N = function(player) {
		return player === aE.fV
	}, this.a8O = function(kI, oO) {
		return ah.hn[aE.fV] < oO * ah.hn[kI]
	}, this.kW = function(player) {
		return player >= aE.l9 || 2 === ah.a8J[player]
	}, this.m7 = function(player) {
		return 0 !== ah.nl[player]
	}, this.a4W = function(player) {
		return player < aE.l9
	}, this.t6 = function(a8P, a8Q) {
		return a8P !== a8Q
	}, this.hA = function(player, gD) {
		var min;
		return gD = this.a8R(player, gD), ah.hn[player] += gD, ah.a8S[player] && (min = Math.min(ah.a8S[player], ah.hn[player]), ah.a8S[player] -= min, ah.hn[player] -= min), gD
	}, this.a8R = function(player, gD) {
		var tK = ah.hn[player];
		return gD = Math.min(gD, af.a8T(player) - tK), Math.max(gD, 0)
	}, this.nH = function(player, jR, a8U, a8V) {
		var tK = ah.hn[player],
			jR = bO.gC(tK * (jR + 1), 1024),
			a8U = bO.gC(a8U * tK, 1024),
			jR = Math.min(jR, tK - a8U);
		return jR = b5.a8W(player, jR), bR.gI[0] = jR, bR.gI[1] = a8U, a8V <= jR
	}, this.sa = function(player, sB, sA) {
		var player = ah.hn[player],
			tL = bO.gC(64 * player, 1024);
		return sB = Math.min(sB, player - tL), sB = this.a8R(sA, sB), bR.gI[0] = sB, bR.gI[1] = tL, 1 <= sB
	}, this.a8X = function(player, sB, sA) {
		var player = ah.hn[player],
			tL = bO.gC(64 * player, 1024);
		return sB = Math.min(sB, player - tL), this.a8R(sA, sB)
	}, this.sc = function(sB, sA) {
		return sB = this.a8R(sA, sB), bR.gI[0] = sB, bR.gI[1] = 0, 1 <= sB
	}, this.jQ = function(player, a8Y) {
		return bO.gC(ah.hn[player] * (a8Y + 1), 1024)
	}, this.a8Z = function(player, a8U) {
		a8U = bO.gC(a8U * ah.hn[player], 1024);
		bR.gI[1] = a8U, ah.hn[player] -= a8U
	}, this.h8 = function(player, a8a) {
		var gW, gY, g5 = ah.hn[player];
		return a8a <= g5 ? ah.hn[player] -= a8a : (ah.hn[player] = 0, gY = ah.a8S[player] + (gW = 5 * ((g5 = a8a - g5) >> 2)), bg.hB(player, gW - g5, 12), gY <= aE.a8b ? ah.a8S[player] = gY : (ah.a8S[player] = aE.a8b, bg.hB(player, gY - aE.a8b,
			18))), a8a
	}, this.mL = function(player, jR) {
		var hn = ah.hn,
			tK = hn[player],
			jR = bO.gC(tK * (jR + 1), 1024),
			tL = Math.max(bO.gC(tK, 10), 1e3);
		return (jR = Math.min(jR, tK - tL)) < 0 ? (hn[player] = 0, tL = Math.min(1e3, tK + aE.a8b - ah.a8S[player]), bR.gI[1] = tL, ah.a8S[player] += tL - tK, 0) : (bR.gI[1] = tL, jR = b5.a8W(player, jR), hn[player] -= tL + jR, b5.a8c(player,
			jR), jR)
	}, this.nJ = function(player) {
		var iY = bR.gI[0];
		ah.hn[player] -= iY + bR.gI[1], b5.a8c(player, iY)
	}, this.t7 = function(player, kI) {
		return (kI = Math.min(kI, aE.fi)) < aE.fi && 0 === ah.nl[kI] && (kI = aE.fi), (bR.fh[0] = kI) === aE.fi || bw.fe(player, kI)
	}, this.tA = function(player, sA) {
		return 0 !== ah.nl[sA] && !bw.fe(player, sA)
	}, this.a8d = function(player, a8e) {
		for (var hJ, fl = am.lf, a8f = 0, a8g = mk, aC = 0; aC < fl; aC++)
			if (hJ = a8g[aC], !this.kW(hJ)) {
				if (player === hJ) return !0;
				if (++a8f > a8e) return !1
			} return !1
	}, this.mg = function(hJ) {
		var a8h = aE.il ? bk.lg() : ah.hZ[mk[0]];
		return a8h >= bO.gC(hJ * aE.kt, 100)
	}, this.a8i = function(gD, min, max) {
		return Math.floor(bO.j0(isNaN(gD) ? 0 : Number(gD), min, max))
	}
}

function a79() {
	this.a8j = function(canvas, a8k, a8l) {
		var j = canvas.width,
			k = canvas.height,
			ev = bD.tp.a7j(j, k),
			iu = bD.tp.getContext(ev, !0),
			canvas = (iu.drawImage(canvas, 0, 0), iu.getImageData(0, 0, j, k));
		return a8k(canvas.data, j, k, a8l), iu.putImageData(canvas, 0, 0), ev
	}, this.a8m = function(a3D, j, k) {
		for (var fs = j - 1; 0 <= fs; fs--)
			for (var fu = k - 1; 0 <= fu; fu--) {
				var aC = 4 * (fs + fu * j);
				a3D[3 + aC] = a3D[aC], a3D[aC] = a3D[1 + aC] = a3D[2 + aC] = 255
			}
	}, this.a8n = function(a3D, j, k) {
		for (var fs = j - 1; 0 <= fs; fs--)
			for (var fu = k - 1; 0 <= fu; fu--) {
				var aC = 4 * (fs + fu * j);
				a3D[1 + aC] > a3D[2 + aC] + 10 && (a3D[3 + aC] = a3D[aC], a3D[1 + aC] = a3D[2 + aC])
			}
	}, this.a8o = function(a3D, j, k) {
		for (var fs = j - 1; 0 <= fs; fs--)
			for (var fu = k - 1; 0 <= fu; fu--) {
				var g4, gD, aC = 4 * (fs + fu * j);
				a3D[1 + aC] > a3D[2 + aC] + 10 && (gD = 0 < (g4 = 255 - a3D[1 + aC] + a3D[2 + aC]) ? Math.min(255, Math.round(255 * a3D[2 + aC] / g4)) : 0, a3D[aC] = a3D[1 + aC] = a3D[2 + aC] = gD, a3D[3 + aC] = g4)
			}
	}, this.a8p = function(a3D, j, k, a8l) {
		for (var gap = Math.floor(Math.min(j, k) * a8l), fs = 0; fs < j; fs++)
			for (var aC, fu = 0; fu < k; fu++)(fs < gap || fu < gap || j - gap <= fs || k - gap <= fu) && (a3D[3 + (aC = 4 * (fs + fu * j))] = 255 - 255 * (a3D[1 + aC] - a3D[aC]) / (255 - a3D[aC]))
	}, this.a8q = function(a3D, j, k, a8l) {
		for (var fs = j - 1; 0 <= fs; fs--)
			for (var fu = k - 1; 0 <= fu; fu--) {
				var aC = 4 * (fs + fu * j);
				a3D[aC] = a8l[0], a3D[1 + aC] = a8l[1], a3D[2 + aC] = a8l[2]
			}
	}, this.a8r = function(a3D, j, k, a8l) {
		for (var gap = Math.floor(j * a8l), fs = 0; fs < j; fs++)
			for (var aC, fu = 0; fu < k; fu++)(fs < gap || fu < gap || j - gap <= fs || k - gap <= fu) && (a3D[aC = 4 * (fs + fu * j)] = a3D[1 + aC] = a3D[2 + aC] = 0)
	}, this.a8s = function(a3D, j, k) {
		for (var fu, aC, fs = j - 1; 0 <= fs; fs--)
			for (fu = k - 1; 0 <= fu; fu--) 200 < a3D[1 + (aC = 4 * (fs + fu * j))] && a3D[1 + aC] - 20 > a3D[aC] && a3D[1 + aC] - 20 > a3D[2 + aC] ? a3D[aC] + a3D[2 + aC] < 40 ? a3D[3 + aC] = 0 : (a3D[3 + aC] = a3D[aC], a3D[aC] = 255, a3D[1 +
				aC] = 255, a3D[2 + aC] = 255) : a3D[aC] < 50 && a3D[1 + aC] < 50 && a3D[2 + aC] < 50 && (a3D[aC] + a3D[1 + aC] + a3D[2 + aC] < 50 ? a3D[3 + aC] = 180 : a3D[3 + aC] = 180 + Math.floor(75 * (a3D[aC] + a3D[1 + aC] + a3D[2 + aC] -
				50) / 100))
	}, this.a8t = function(a3D, j, k) {
		for (var fu, aC, fs = j - 1; 0 <= fs; fs--)
			for (fu = k - 1; 0 <= fu; fu--) a3D[1 + (aC = 4 * (fs + fu * j))] > a3D[aC] + 20 && a3D[1 + aC] > a3D[2 + aC] + 20 && a3D[aC] + a3D[2] < 40 && (a3D[3 + aC] = 255 - a3D[1 + aC], a3D[aC] = a3D[1 + aC] = a3D[2 + aC] = a3D[aC])
	}, this.a7n = function(a3D, j, k, a8l) {
		for (var eT = j >> 1, fs = 0; fs < j; fs++)
			for (var fu = 0; fu < k; fu++) Math.sqrt((fs - eT) * (fs - eT) + (fu - eT) * (fu - eT)) > a8l * eT && (a3D[4 * (fs + fu * j) + 3] = 0)
	}
}

function a77() {
	var a8u = {
			":joy:": "😂",
			":rofl:": "🤣",
			":sob:": "😭",
			":sad": "😔",
			":eyes:": "👀",
			":skull:": "💀",
			":fire:": "🔥",
			":100:": "💯",
			":clown:": "🤡",
			":sunglasses:": "😎",
			":thinking:": "🤔",
			":zzz:": "😴",
			":rage:": "😡",
			":poop:": "💩",
			":thumbsup:": "👍",
			":thumbsdown:": "👎",
			":pray:": "🙏",
			":clap:": "👏",
			":trophy:": "🏆",
			":sparkles:": "✨",
			":heart:": "❤️",
			":brokenheart:": "💔",
			":laughing:": "😆",
			":grimacing:": "😬",
			":grinning:": "😀",
			":ok:": "👌",
			":pepehands:": "🙌",
			":gold:": "🧈"
		},
		a8v = new RegExp(":[a-zA-Z0-9_]+:", "g");
	this.vG = function(ex) {
		return ex.replace(a8v, function(match) {
			return a8u[match] || match
		})
	}, this.a3z = function(gD) {
		var aC, a8w, a8x, a8y, a8z;
		if (gD < 0) return "-" + this.a3z(Math.abs(gD));
		if (gD < 1e3) return gD.toString();
		for (a8w = Math.floor(Math.log(gD + .5) / Math.log(10)) + 1, a8x = Math.floor((a8w - 1) / 3), a8z = (a8y = gD.toString()).substring(a8w - 3, a8w), aC = 1; aC < a8x; aC++) a8z = a8y.substring(a8w - 3 * (aC + 1), a8w - 3 * aC) + " " + a8z;
		return a8y.substring(0, a8w - 3 * a8x) + " " + a8z
	}, this.a90 = function(gD) {
		var a91 = ["K", "M", "B"],
			oO = 1e3;
		if (gD < 1e3) return gD.toString();
		for (var em, aC = 0; aC < 3; aC++) {
			if (gD < 10 * oO) return em = Math.floor(gD / (oO / 10)), Math.floor(em / 10) + "." + em % 10 + a91[aC];
			if (gD < 1e3 * oO || 2 === aC) return Math.floor(gD / oO) + a91[aC];
			oO *= 1e3
		}
		return ""
	}, this.a92 = function(hJ, a8w) {
		return hJ.toFixed(a8w) + "%"
	}, this.a93 = function(gD, a94) {
		return gD.toFixed(bO.j0(Math.floor((void 0 === a94 ? 3 : a94) - Math.log10(Math.max(gD, 1))), 0, 8))
	}, this.a95 = function(gD, oO, a8w) {
		return (gD * oO).toFixed(a8w)
	}, this.pw = function(username) {
		var fp, fa = username.indexOf("[");
		return !(fa < 0) && 1 < (fp = username.indexOf("]")) - fa && fp - fa <= 8 ? username.substring(fa + 1, fp).toUpperCase().trim() : null
	}, __fx.leaderboardFilter.parseClanFromPlayerName = this.pw;
	this.a96 = function(pe) {
		for (var g4 = Math.floor(.5 * pe.length + .5), oU = Math.floor(.5 * (g4 - 1)), aC = 0; aC < oU; aC++)
			for (var g5 = -1; g5 < 2; g5 += 2) {
				var ev = g4 + g5 * aC;
				if (" " === pe[ev]) return [this.a5Y(pe.substring(0, ev)), this.a97(pe.substring(ev))]
			}
		return [pe.substring(0, g4), pe.substring(g4)]
	}, this.a97 = function(pe) {
		for (var fl = pe.length, aC = 0; aC < fl; aC++)
			if (" " !== pe[aC]) return pe.substring(aC);
		return pe
	}, this.a5Y = function(pe) {
		for (var aC = pe.length - 1; 0 <= aC; aC--)
			if (" " !== pe[aC]) return pe.substring(0, aC + 1);
		return pe
	}, this.a98 = function(pe, a99) {
		return pe.split("(")[0] + "(🧈 " + a99.toFixed(2) + ")"
	}, this.startsWith = function(pe, a9A) {
		return pe.substring(0, a9A.length) === a9A
	}, this.a8D = function(pe, a9A) {
		var fl = pe.length;
		return pe.substring(fl - a9A.length, fl) === a9A
	}, this.a9B = function(h, a9C, a9D) {
		var pe = "",
			fl = h.length - 1;
		a9D = a9D || "";
		for (var aC = 0; aC < fl; aC++) pe += a9D + h[aC] + a9D + ",", (aC + 1) % a9C == 0 && (pe += "\n");
		return pe += a9D + h[fl] + a9D
	}, this.a9E = function(pe, a3o, a3p) {
		return pe.replace(new RegExp(a3o, "g"), a3p)
	}
}

function a9F() {
	this.eu = function(player, fX) {
		aJ.a2b(player, bP.ft(fX), bP.fv(fX)) && (bi.e2 = !0), aE.lT && this.eq()
	}, this.eq = function() {
		aE.iB = !1;
		for (var aC = 0; aC < aE.l9; aC++) 0 !== ah.nl[aC] && 0 === ah.hZ[aC] && aJ.a2i(aC);
		0 !== ah.nl[aE.fV] ? (bg.nh[7] = ah.hZ[aE.fV], bg.nh[8] = ah.hn[aE.fV], aS.a9G(), aX.a9H(), aE.hu || aE.hv || aI.o6(ah.jh[aE.fV] - 5, ah.jj[aE.fV] - 5, ah.ji[aE.fV] + 5, ah.jk[aE.fV] + 5), aw.dv()) : aY.show(!1, !1, !1, !0), aO.a9I(18),
			ag.a9J(), ag.nX(!0), bS.z.a9K(), aM.vH(), aE.t5 = null, be.a9L = !0, be.a9M(), aE.lT && a1.a2.setState(1)
	}
}

function cA() {
	this.fi = 512, this.a9N = 15e8, this.a9O = 1e9, this.a8b = 5e4, this.a9P = 512, this.h5 = 2, this.fV = 0, this.l9 = 0, this.a4u = 0, this.lV = 0, this.a4t = 0, this.a1m = 512, this.a1r = 512, this.a9Q = 150, this.lT = !0, this.hu = 0, this.hv =
		0, this.a4k = 0, this.kt = 0, this.oF = !1, this.iB = 0, this.a9R = 0, this.il = !1, this.a1t = 0, this.a1u = 0, this.lR = 0, this.a39 = 0, this.t5 = null, this.a59 = new a2x, this.a9S = 30, this.a4i = 0, this.a4n = 0, this.a58 = 0, this
		.a4Y = 0, this.data = new a9T, this.a9U = new a9V, this.a9W = 0, this.a9X = "", this.a5I = -1, this.a9Y = function() {
			this.a5I = -1, bX.turnstile.close(), bR.dv(), bU.dv(), bu.clear(), this.a4u = this.l9 = this.data.humanCount, this.lT = 1 === this.a4u && !__fx.customLobby.isActive(), this.oF = !1, this.hu = this.data.isReplay, this.hv = this.data.a9Z,
				this.lR = 0 === this.data.gameMode ? [7, 10, 8][this.data.battleRoyaleMode] : this.data.isZombieMode ? 9 : this.data.numberTeams - 2, this.a39 = this.data.isContest, this.il = this.lR < 7 || 9 === this.lR, this.lR = 10 === this.lR &&
				this.lT ? 7 : this.lR, this.lR = 8 === this.lR && 2 !== this.l9 ? 7 : this.lR, b0.dv(), this.a1t = this.data.numberTeams, this.data.teamPlayerCount ? this.a1u = +(0 < this.data.teamPlayerCount[0]) : (this.a1u = 0, this.il && this
					.lT && (this.data.teamPlayerCount = new Uint16Array(9), this.data.teamPlayerCount.fill(1, 1, this.a1t + 1), aE.a9U.a9a())), this.a9S = this.l9 <= 2 ? 30 : this.l9 <= 50 ? 40 : 50, this.a9R = this.iB = __fx.customLobby.isActive() ?
				__fx.customLobby.gameInfo.spawnSelection : this.data.selectableSpawn, this.t5 = this.iB ? new a9F : null, this.a1m = __fx.customLobby.isActive() ? Math.max(Math.min(__fx.customLobby.gameInfo.botCount, this.data.playerCount), this
				.l9) : 1 === m.e6 ? this.a1m = this.l9 : this.a1m = this.data.playerCount,
				this.a1r = this.a1m, this.lV = this.a1m - this.l9, this.a4t = 0, this.fV = this.data.selectedPlayer, this.a4i = 0, this.a4n = 0, this.a58 = 0, this.a4Y = 0, az.a9b(this.data.spawningSeed), af.dv(), ah.dv(), ao.dv(), aj.a9c(), bB.s1
				.st = [], bB.iD.s4 = 1, __fx.donationsTracker.reset(), __fx.leaderboardFilter.reset(), __fx.customLobby.isActive() && __fx.customLobby.hideWindow(), bj.dv(), this.a4k = 1, bg.dv(), a9d(), ad.dw(), aq.a9e(), be.dv(), ad.dv(), au.dv(),
				bP.dv(), bQ.dv(), ap.dv(), bY.a9f(), aF.dv(), aj.a8(), aJ.dv(), aK.dv(), am.a9g(), bC.dv(), bk.dv(), bS.dv(), bh.dv(), a9h.putImageData(a9i, 0, 0), aW.dv(), aT.dv(), aS.dv(), bF.dv(), ax.dv(), aV.dv(), aX.dv(), aN.dv(), aR.dv(), aO
				.dv(), aQ.dv(), aM.dv(), aY.dv(), aG.dv(), aH.dv(), go(), ae.dv(), ag.dv(), b5.dv(), b6.dv(), b2.dv(), b8.dv(), b9.dv(), this.a59.dv(), bi.a9f(), aI.o5(), 0 === ah.nl[aE.fV] && aY.show(!1, !0), ag.nX(!0), aw.dv(), bi.e2 = !0, this
				.hu || this.lT && this.iB || a1.a2.setState(1), this.a9W = 0
		}, this.a6F = function(ek) {
			bC.t3.a9k.length ? this.a9X = bC.t3.a9k : this.a9X = bC.a9l.a4A(), this.hu || __fx.replayHistory.save(this.a9X), !1 === __fx.customLobby.isActive() && b1.z.a9m(), bu.clear(), this.a4k = 0, bi.a9n(), a1.a2.setState(0), ab.setState(0), __fx
				.customLobby.isActive() || bX.ec.show(ek), __fx.customLobby.isActive() ? __fx.customLobby.rejoinLobby() : 2 === this.a9W ? u.z.a9o(0) : 1 === this.a9W ? u.v(19) : u.v(5, 5)
		}, this.a9p = function() {
			return this.hu ? aN.hw || !bF.a9q : this.lT && (aN.hw || this.iB)
		}, this.a9r = function() {
			return 1 === this.a4k && !this.iB
		}
}

function a9T() {
	this.mapType = 0, this.mapProceduralIndex = 2, this.mapRealisticIndex = 0, this.mapSeed = 14071, this.mapName = "", this.canvas = null, this.passableWater = 1, this.passableMountains = 1, this.playerCount = 512, this.humanCount = 1, this
		.selectedPlayer = 0, this.gameMode = 0, this.playerMode = 0, this.battleRoyaleMode = 0, this.numberTeams = 0, this.isZombieMode = 0, this.isContest = 0, this.isReplay = 0, this.a9Z = 0, this.a9s = 0, this.elo = null, this.colorsType = 0, this
		.colorsPersonalized = 1, this.colorsData = null, this.selectableColor = 1, this.teamPlayerCount = null, this.neutralBots = 0, this.botDifficultyType = 0, this.botDifficultyValue = 0, this.botDifficultyTeam = null, this.botDifficultyData =
		null, this.spawningType = 0, this.spawningSeed = 0, this.spawningData = null, this.selectableSpawn = 1, this.playerNamesType = 0, this.playerNamesData = null, this.selectableName = 1, this.aIncomeType = 0, this.aIncomeValue = 0, this
		.aIncomeData = null, this.tIncomeType = 0, this.tIncomeValue = 32, this.tIncomeData = null, this.iIncomeType = 0, this.iIncomeValue = 64, this.iIncomeData = null, this.sResourcesType = 0, this.sResourcesValue = 0, this.sResourcesData = null,
		this.a9t = null
}

function a9V() {
	this.a9a = function() {
		var a9u = aE.data;
		bD.tw.a7b(a9u.teamPlayerCount, a9u.playerCount), a9u.numberTeams = bD.tw.a7S(a9u.teamPlayerCount, 0), a9u.teamPlayerCount[0] && a9u.teamPlayerCount[7] && (a9u.teamPlayerCount[7] = 0, this.a9a())
	}, this.a9v = function() {
		var a9u = aE.data;
		a9u.mapType < 2 ? bV.a8(bV.a9w(a9u), a9u.mapSeed) : bV.a9x(a9u.canvas)
	}, this.a9y = function() {
		var a9u = aE.data;
		a9u.colorsData || (a9u.colorsData = new Uint32Array(1)), 0 === a9u.gameMode && (a9u.colorsData[0] = bm.z.a0u()), a9u.selectableName && (a9u.playerNamesData || (a9u.playerNamesData = new Array(1)), a9u.playerNamesData[0] = bm.buffer.data[
			122].value), a9u.a9t = new Uint32Array(1), a9u.a9t[0] = bJ.fC.fD(bm.buffer.data[105].value, 5)
	}, this.a9z = function() {
		aE.data = new a9T
	}
}

function dl() {
	var aA0 = [];
	this.sd = function(player, sA, aA1, aA2) {
		player === aE.fV || sA === aE.fV || !aA2 && bD.h7.kW(player) || bD.h7.kW(sA) || this.a3A(ah.a3B[player] + " supported " + ah.a3B[sA] + " with " + bD.pi.a3z(aA1) + " ressource" + (1 === aA1 ? "." : "s."))
	}, this.a3A = function(pe, sS) {
		pe = {
			el: aX.aA4(),
			pe: pe,
			sS: sS
		};
		aA0.push(pe), 30 === u.wS && u.a65().a3A(pe)
	}, this.clear = function() {
		aA0 = [];
		var wo = u.xS(30);
		wo && wo.clear()
	}, this.aA5 = function() {
		return aA0
	}
}

function de() {
	this.a3g = 0, this.gap = 0, this.w3 = 0, this.tu = 0, this.dv = function() {
		this.resize()
	}, this.resize = function() {
		this.a3g = .0022 * bD.tp.tq(.5) * i.j2, this.w3 = this.a3g / i.l, this.gap = Math.max(Math.floor((a1.a2.j1() ? .0114 : .01296) * i.j2), 2), this.tu = this.gap / i.l
	}
}

function dd() {
	this.aA6 = function() {
		return a1.a2.j1() ? 2 : 1
	}
}

function cL() {
	var pC, fs, fu, aA7, aA8, aA9, el, aAA, aAB, aAC, aAD, aAE, aAF, aAG, gap, zoom, sm, aAH;

	function aAW(mO, mP, fP) {
		ad.fg(fP) || -1 === (mO = bQ.ly.aAh(mO, mP)) ? aO.aAg(fP) : aO.aAi(mO)
	}

	function aAR(aAA) {
		for (var aC = sm.length - 1; 0 <= aC; aC--)
			if (sm[aC] === aAA) return 1
	}

	function aAP(aAM) {
		var aC, fl;
		if (-1 !== aAM)
			for (fl = pC.length, aC = 0; aC < fl; aC++)
				if (pC[aC].ib && pC[aC].fs + 1 === aAM % 4 && pC[aC].fu + 1 === aAM >> 2) return aC;
		return -1
	}

	function aAN(mO, mP) {
		var wo = gap / 2;
		return mO < fs - aA7 - 3 * wo || fs + 3 * aA7 + 5 * wo < mO || mP < fu - aA7 - 3 * wo || fu + 2 * aA7 + 3 * wo < mP ? -1 : 4 * (mP < fu - wo ? 0 : mP < fu + aA7 + wo ? 1 : 2) + (mO < fs - wo ? 0 : mO < fs + aA7 + wo ? 1 : mO < fs + 2 * aA7 +
			3 * wo ? 2 : 3)
	}
	this.aAI = function() {
		var aC, g5, aAL = [bE.r0, bE.rG, bE.qY, bE.ri, bE.rT];
		for (pC = new Array(12), aC = 0; aC < 12; aC++) pC[aC] = {
			id: aC,
			ib: !1,
			m6: 0,
			canvas: [],
			fs: 0,
			fu: 0
		};
		for (pC[0].colors = [0, 1, 2, 3], pC[0].fs = 0, pC[0].fu = 0, pC[1].colors = [1, 4], pC[1].fs = 1, pC[1].fu = 0, pC[2].colors = [0, 1], pC[2].fs = -1, pC[2].fu = 0, pC[3].colors = [0], pC[3].fs = 0, pC[3].fu = 0, pC[4].colors = [0, 2],
			pC[4].fs = 1, pC[4].fu = 1, pC[5].colors = [3], pC[5].fs = 0, pC[5].fu = -1, pC[6].id = 20, pC[6].colors = [0], pC[6].fs = 1, pC[6].fu = -1, pC[7].id = 21, pC[7].colors = [0], pC[7].fs = 0, pC[7].fu = 1, pC[8].id = 16, pC[8]
			.colors = [0], pC[8].fs = 0, pC[8].fu = 0, pC[9].id = 10, pC[9].colors = [4], pC[9].fs = 2, pC[9].fu = 0, pC[10].id = 17, pC[10].colors = [4], pC[10].fs = 2, pC[10].fu = 0, pC[11].id = 18, pC[11].colors = [4], pC[11].fs = 1, pC[11]
			.fu = -1, aC = 0; aC < 12; aC++)
			for (g5 = 0; g5 < pC[aC].colors.length; g5++) pC[aC].canvas.push(function(id, a7h) {
				if (id < 20) return bD.canvas.a3S(ac.get(3), id, a7h);
				var a7h = ac.get(3).height,
					a7i = bD.tp.a7j(a7h, a7h),
					iu = bD.tp.getContext(a7i);
				20 === id ? iu.drawImage(ac.get(18), 0, 0) : 21 === id && ak.a3D.a3h(ak.q0.a3W + ak.q0.a3n, iu, 0, 0, a7h);
				return a7i
			}(pC[aC].id, aAL[pC[aC].colors[g5]]))
	}, this.aAK = function() {
		return pC
	}, this.dv = function() {
		sm = [], fs = fu = el = 0, aA8 = aA9 = -1e3, this.resize()
	}, this.resize = function() {
		aA7 = Math.floor((a1.a2.j1() ? .075 : .0468) * i.j2), zoom = aA7 / ac.get(3).height, gap = Math.floor(aA7 / 3)
	}, this.a6i = function(mO, mP) {
		return !!this.ib() && (bi.e2 = !0, !!ak.a3D.hz(mO, mP, aAB) || (mO = function(mO, mP) {
			aA9 = aA8 = -1e3;
			var aAO = aAP(aAN(mO, mP));
			if (-1 === aAO) return 0;
			if (1 !== pC[aAO].colors[pC[aAO].m6])
				if (5 === aAO) {
					if (! function() {
							var em = performance.now();
							aAH + 4e3 < em && (sm = []);
							aAH = em
						}(), aAR(aAA)) return 1;
					sm.push(aAA), 16 < sm.length && sm.shift()
				} else if (6 === aAO) {
				for (var aC = sm.length - 1; 0 <= aC; aC--) 0 === ah.nl[sm[aC]] && sm.splice(aC, 1);
				0 < sm.length && (b6.aAS(1, sm, !0) && bB.h7.sl(sm, aAA), sm = [])
			} else if (2 === aAO) ao.iR(aAA) && bB.iD.s9(aS.iH(), aAA);
			else if (3 === aAO) aE.iB && bB.iD.iE(aAC);
			else if (0 === aAO)
				if (0 === pC[0].m6) {
					if (aE.a9R && aX.aA4() < 350) return 1;
					bY.aAT(4), bB.iD.iK(aS.iH(), aAA)
				} else b2.iL(aAA, aS.iH());
			else if (1 === aAO) bR.gN[6] = aAE, bB.iD.iP(aS.iH(), aAC);
			else if (10 === aAO) bR.gN[6] = aAG, bB.iD.iP(aS.iH(), aAF);
			else if (11 === aAO) bQ.iQ.iS(aS.iH());
			else if (9 === aAO) bB.iD.sF(aS.iH());
			else {
				if (7 === aAO) return bY.aAT(0), ak.a3D.show(mO, mP), 2;
				if (4 === aAO) b6.aAS(0, [aAA], !0) && bB.h7.si(aAA);
				else {
					if (8 !== aAO) return 0;
					bB.iD.iG(aS.iH(), aAD, aAA)
				}
			}
			return 1
		}(mO, mP), this.vH(), 2 === mO && (ak.a3D.ib = !0), 0 < mO))
	}, this.a6k = function(mO, mP) {
		this.ib() || (aA8 = mO, aA9 = mP, el = performance.now())
	}, __fx.hoveringTooltip.display = function(mouseX, mouseY) {
		var coordX = bP.i2(mouseX),
			coordY = bP.i4(mouseY),
			point = bP.fb(bP.g8(coordX, coordY));
		bP.i5(coordX, coordY) && aAW(mouseX, mouseY, point)
	}, this.click = function(mO, mP, a6r) {
		var i1 = bP.i2(mO),
			i3 = bP.i4(mP),
			fX = bP.g8(i1, i3),
			fP = bP.fb(fX),
			aAU = (a1.a2.j1() ? .025 : .0144) * i.j2,
			em = performance.now();
		return !(Math.abs(mO - aA8) > aAU || Math.abs(mP - aA9) > aAU || el + 500 < em || (el = em, bM.uH() && (bM.hq = mO, bM.hr = mP, b8.eq(1), b9.eq(1)), !bP.i5(i1, i3))) && (!(aN.hw || this.ib() || !bQ.aAV.click(mO, mP, fX, a6r)) || (a6r ? (
			aAW(mO, mP, fP), !1) : aN.hw || this.ib() || !bD.h7.hy(aE.fV) || aE.hu || aE.hv ? (this.vH(), !1) : (aE.iB ? 0 <= (aAC = bv.iC(fX)) && (pC[3].ib = !0) : 2 === aE.a4k ? ad.hL(fP) && (aAA = ad.fd(fP), bD.h7.kW(aAA) || (pC[0]
			.ib = !0, pC[0].m6 = 1, pC[7].ib = !0)) : (function(fX, fP) {
			var player = aE.fV,
				aAe = bQ.iN.iO(player, fX);
			aAe && (aAF = bR.gN[7], aAG = bR.gN[6]);
			var fg = aAe;
			ad.iT(fP) && (fg = bQ.iN.iU(player, fX));
			fg && (aAC = bR.gN[7], aAE = bR.gN[6]);
			(aAe || fg) && (pC[0].ib = !0, pC[0].m6 = 1, pC[1].ib = !0, pC[1].m6 = fg ? 1 : 0, pC[10].ib = aAe, pC[11].ib = bQ.iQ.iR(player, fX))
		}(fX, fP), ad.fq(fP) ? (aAD = an.fM.fO(fP)) && (aAU = bP.fb(aAD), pC[8].ib = !0, aAA = ad.fc(aAU) ? aE.fi : ad.fd(aAU)) : (ad.a2g(aE.fV, fP) && (aAB = aE.fV, pC[0].ib = !0, pC[0].m6 = 1, pC[7].ib = !0), -1 !== (em = bv
			.iI(fX)) && (ad.fc(em << 2) ? (aAA = aE.fi, bw.iJ(aE.fV) ? (pC[0].ib = !0, pC[0].m6 = 0) : ae.gs(aE.fV) && (pC[0].ib = !0, pC[0].m6 = 3)) : (aAA = ad.fd(em << 2), pC[0].m6 = 1, pC[5].ib = function(aAA) {
			return !bD.h7.kW(aAA) && !aAR(aAA) && b6.aAS(1, [aAA], !1)
		}(aAA), pC[7].ib || bD.h7.kW(aAA) || (aAB = aAA, pC[7].ib = !0), pC[4].ib = !bD.h7.kW(aAA) && !ag.aAb(aAA) && b6.aAS(0, [aAA], !1), pC[6].ib = function(aAA) {
			if (0 === sm.length) return !1;
			if (performance.now() > aAH + 4e3) return !(sm = []);
			return !aAR(aAA) && ! function(aAA) {
				var aC;
				if (aE.il)
					for (aC = sm.length - 1; 0 <= aC; aC--)
						if (!bw.fe(aAA, sm[aC])) return 1;
				return
			}(aAA)
		}(aAA), bw.fe(aAA, aE.fV) ? (bw.iM(aE.fV, aAA) ? (pC[0].m6 = 0, pC[0].ib = !0) : ae.gs(aE.fV) && (pC[0].m6 = 3, pC[0].ib = !0), pC[0].ib = this.aAd()) : (pC[2].ib = !0, ao.iR(aAA) ? pC[2].m6 = 0 : pC[2]
			.m6 = 1, pC[0].ib = !0))))), this.aAX(mO, mP))))
	}, this.aAX = function(mO, mP) {
		return pC[11].fs = pC[6].ib ? 2 : 1, fs = mO - Math.floor(aA7 / 2), fu = mP - Math.floor(aA7 / 2), !!this.ib()
	}, this.a6O = function(mO, mP) {
		return !!this.ib() && (ak.a3D.ib ? !ak.a3D.a3f(mO, mP) && (ak.a3D.ib = !1, bi.e2 = !0) : function(vc, mO, mP) {
			mO = aAN(mO, mP);
			if (0 <= aAP(mO)) return !1;
			if ((1 === mO || 6 === mO) && 0 <= aAP(2)) return !1;
			if ((6 === mO || 9 === mO) && 0 <= aAP(10)) return !1;
			return vc.vH(), bi.e2 = !0
		}(this, mO, mP))
	}, this.vH = function() {
		for (var aC = pC.length - 1; 0 <= aC; aC--) pC[aC].ib = !1, pC[aC].m6 = 0;
		ak.a3D.ib = !1
	}, this.ib = function() {
		return this.aAd() || ak.a3D.ib
	}, this.aAd = function() {
		for (var fl = pC.length, aC = 0; aC < fl; aC++)
			if (pC[aC].ib) return !0;
		return !1
	}, this.zq = function() {
		if (this.ib())
			if (ak.a3D.ib) ak.a3D.zq();
			else {
				var aC, iu = zr,
					g5 = pC,
					fl = g5.length,
					aAm = (aA7 + gap) / zoom;
				for (iu.imageSmoothingEnabled = !0, iu.setTransform(zoom, 0, 0, zoom, fs, fu), aC = 0; aC < fl; aC++) g5[aC].ib && zr.drawImage(g5[aC].canvas[g5[aC].m6], g5[aC].fs * aAm, g5[aC].fu * aAm);
				iu.imageSmoothingEnabled = !1, iu.setTransform(1, 0, 0, 1, 0, 0)
			}
	}
}

function cM() {
	var k, canvas, aAn, aAo, aAp, aAq = -1;

	function aAr() {
		var aAs, p9 = canvas.getContext("2d", {
			alpha: !0
		});
		p9.clearRect(0, 0, k, k), p9.fillStyle = bE.qW, p9.fillRect(0, 0, k, k), 9 === aAo && (p9.fillStyle = bE.qb, p9.fillRect(0, 0, k, k)), p9.fillStyle = bE.qa, __fx.utils.smoothFrame(p9, k, k) || (p9.fillRect(0, 0, k, 1), p9.fillRect(0, 0, 1,
			k), p9.fillRect(0, k - 1, k, 1), p9.fillRect(k - 1, 0, 1, k)), aAs = .9 * k / ac.get(0).width, p9.imageSmoothingEnabled = !0, p9.setTransform(aAs, 0, 0, aAs, Math.floor((k - aAs * ac.get(0).width) / 2), Math.floor((k - aAs * ac.get(0)
			.height) / 2)), p9.drawImage(ac.get(0), 0, 0), p9.setTransform(1, 0, 0, 1, 0, 0)
	}

	function aAv(mO, mP) {
		if (!aN.hw) return mO <= k + bf.gap && mP >= aS.fu ? 9 : -1;
		if (mO <= 4 * k + bf.gap) {
			if (mP >= aS.fu) return 0;
			if (mP >= aS.fu - k - aAp * bf.gap) return 2
		} else if (mO <= 7 * k + bf.gap && mP >= aS.fu - k - aAp * bf.gap) return 1;
		return -1
	}
	this.hw = !1, this.dv = function() {
		aAo = -1, this.hw = !1, aAp = a1.a2.j1() ? 1.2 : .6, this.resize()
	}, this.resize = function() {
		k = aS.k, (canvas = document.createElement("canvas")).width = k, canvas.height = k, aAn = bD.tp.vs(1, (a1.a2.j1() ? .5 : .45) * k), aAr()
	}, this.aAt = function() {
		return !(1 !== aE.a4k || aE.iB || (aE.hu ? !bF.a9q : this.hw && aE.lT))
	}, this.a6z = function() {
		this.hw = !this.hw, this.hw ? (bF.a6y(!1), aE.hu && bF.a9q && bF.a70(!0), this.aAu(), 9 === aAo && (aAo = 0)) : (aAo = -1, aAr(), !aE.lT || 1 !== aE.a4k || aE.iB || aE.hu || a1.a2.setState(1)), bi.e2 = !0
	}, this.aAu = function() {
		(aE.lT || aE.hu) && 1 === aE.a4k && (aW.nX(!0), aE.iB || setTimeout(function() {
			be.a51()
		}, 0), a1.a2.setState(0))
	}, this.hz = function(mO, mP) {
		return 0 <= (aAq = aAv(mO, mP)) || !aN.hw || aE.lT || aE.hu || bh.ib || aN.a6z(), aAq
	}, this.a6O = function(mO, mP) {
		mO = aAv(mO, mP);
		mO !== aAo && (aAo = mO, this.hw || aAr(), bi.e2 = !0)
	}, this.a6P = function(mO, mP) {
		mO = aAv(mO, mP);
		return -1 !== mO && aAq === mO && (this.hw ? aE.oF ? (0 <= mO && bF.a6y(!1), !aE.hu) : (0 === mO ? aE.a6F() : 1 === mO ? this.a6z() : 2 === mO && u.v(1, 0), !0) : 9 === mO && (this.a6z(), !0))
	}, this.zq = function() {
		var aC, fxSmooth;
		this.hw ? (function() {
			var j = Math.floor(5.5 * k),
				fxSmooth = (zr.setTransform(1, 0, 0, 1, bf.gap, aS.fu), __fx.utils.clipRounded(zr, 0, 0, j, k));
			zr.fillStyle = bE.qW, zr.fillRect(0, 0, j, k), 0 === aAo ? (zr.fillStyle = bE.qb, zr.fillRect(0, 0, 4 * k, k)) : 1 === aAo && (zr.fillStyle = bE.qb, zr.fillRect(4 * k, 0, Math.floor(1.5 * k), k));
			fxSmooth && (zr.restore(), __fx.utils.strokeRounded(zr, 0, 0, j, k), zr.fillStyle = __fx.utils.lineColor(bE.qa), zr.fillRect(4 * k, 0, 1, k));
			zr.fillStyle = bE.qa, fxSmooth || (zr.fillRect(0, 0, j, 1), zr.fillRect(0, 0, 1, k), zr.fillRect(4 * k, 0, 1, k), zr.fillRect(0, k - 1, j, 1), zr.fillRect(j - 1, 0, 1, k));
			zr.font = aAn, bD.tp.textBaseline(zr, 1), bD.tp.textAlign(zr, 1), zr.fillText(L(55), 2 * k, .54 * k), fxSmooth = .4 * k, aN.aAz(bf.gap + 4 * k + (1.5 * k - fxSmooth) / 2, aS.fu + .3 * k, fxSmooth)
		}(), aC = 1, zr.setTransform(1, 0, 0, 1, bf.gap, aS.fu - aC * aAp * bf.gap - aC * k), fxSmooth = __fx.utils.clipRounded(zr, 0, 0, 4 * k, k), zr.fillStyle = bE.qW, zr.fillRect(0, 0, 4 * k, k), aAo === aC + 1 && (zr.fillStyle = bE
			.qb, zr.fillRect(0, 0, 4 * k, k)), fxSmooth && (zr.restore(), __fx.utils.strokeRounded(zr, 0, 0, 4 * k, k)), zr.fillStyle = bE.qa, fxSmooth || (zr.fillRect(0, 0, 4 * k, 1), zr.fillRect(0, 0, 1, k), zr.fillRect(4 * k, 0, 1, k),
			zr.fillRect(0, k - 1, 4 * k, 1)), zr.fillText(L(0 === aC ? 55 : 56), 2 * k, .54 * k), zr.setTransform(1, 0, 0, 1, 0, 0)) : zr.drawImage(canvas, bf.gap, aS.fu)
	}, this.tR = function(player) {
		return 0 !== ah.nl[player] && 2 !== aE.a4k && !bD.h7.kW(player)
	}, this.aAz = function(fs, fu, fl) {
		zr.setTransform(1, 0, 0, 1, fs, fu), zr.lineWidth = bf.a3g, zr.strokeStyle = bE.qa, zr.beginPath(), zr.moveTo(0, 0), zr.lineTo(fl, fl), zr.moveTo(0, fl), zr.lineTo(fl, 0), zr.stroke()
	}
}

function cN() {
	var aB1, k, aB2, aB3, aB4, aB5, aB6, aB7, aB8;

	function a2o() {
		return aS.aBR(aO.aBN()) ? ax.ib ? __fx.settings.keybindButtons ? aS.fu - 2 * aS.k - 3 * aB2 : aS.fu - aS.k - 2 * aB2 : __fx.settings.keybindButtons ? aS.fu - aS.k - 2 * aB2 : aS.fu - aB2 : bF.aBR(aO.aBQ()) ? ax.ib ? bF.a2o() - aS.k - 2 *
			aB2 : bF.a2o() - aB2 : ax.ib ? i.k - aS.k - (bn.aA6() + 1) * aB2 : i.k - bn.aA6() * bf.gap
	}

	function aBD(em, pe, id, hJ, aBH, aBI, lm, aBJ, aBK, aBL, aBW) {
		var aC, p9, a7i, qD, aBX = void 0 !== aBK,
			j = Math.floor(aR.measureText(pe, aO.aAn) + 1.5 * aB3 + (aBX ? k : 1.5 * aB3));
		if (bi.e2 = !0, aBW || bu.a3A(pe, aBK), j + 2 * aB2 + aS.k > i.j && !aBX && 50 !== id && 20 < pe.length) aBD(em, (aBW = bD.pi.a96(pe))[0], id, hJ, aBH, aBI, lm, aBJ, aBK, aBL, !0), aBD(em, aBW[1], id, hJ, aBH, aBI, lm, aBJ, aBK, aBL, !0);
		else if (aBW = j + (50 === id ? aB4 : 0), (a7i = document.createElement("canvas")).width = j, a7i.height = k, (p9 = a7i.getContext("2d", {
				alpha: !0
			})).font = aO.aAn, bD.tp.textBaseline(p9, 1), bD.tp.textAlign(p9, 0), p9.clearRect(0, 0, j, k), p9.fillStyle = aBI, p9.fillRect(0, 0, j, k), __fx.utils.smoothFrame(p9, j, k, 0), p9.fillStyle = aBH, p9.fillText(pe, Math.floor(1.5 * aB3),
				Math.floor(k / 2)), aBX && (p9.imageSmoothingEnabled = !0, ak.a3D.a3h(aBK, p9, j - k, 0, k)), 0 === (qD = {
				el: em,
				pe: pe,
				id: id,
				player: hJ,
				canvas: a7i,
				aBH: aBH,
				aBI: aBI,
				j: j,
				aBO: aBW,
				lm: lm,
				aBJ: aBJ,
				aBK: aBK,
				aBL: aBL
			}).el || 0 < aB1.length && 0 < aB1[0].el) aB1.unshift(qD);
		else {
			for (aC = 1; aC < aB1.length; aC++)
				if (0 < aB1[aC].el) return void aB1.splice(aC, 0, qD);
			aB1.push(qD)
		}
	}

	function aBE(eT, wo, g5) {
		return "rgb(" + eT + "," + wo + "," + g5 + ")"
	}

	function aBY(id, hE) {
		for (var fl = aB1.length, aC = 0; aC < fl; aC++) aB1[aC].id === id && hE-- <= 0 && (aB1.splice(aC, 1), aC--, fl--)
	}

	function aBZ(id, player) {
		for (var fz = !1, aC = aB1.length - 1; 0 <= aC; aC--) aB1[aC].id !== id || player !== aE.fi && aB1[aC].player !== player || (aB1.splice(aC, 1), fz = !0);
		return fz
	}

	function aBz(pe) {
		aBD(340, pe, 6, 0, aBE(215, 245, 255), bE.qX, -1, !1)
	}
	this.aB9 = "", this.dv = function() {
		var self;
		aB7 = 0, aB6 = a1.a2.j1() ? 7 : 12, aB5 = {
				xw: [0, 0, 0],
				aBA: [0, 0, 0],
				o3: [220, 180, 180],
				zp: [0, 0, 0],
				ev: [0, 0, 0]
			}, aB1 = [], this.resize(), aE.iB && this.a53(0, 18), bV.yD.aBy[bV.fR].name.length && aBz(L(102, [bV.yD.aBy[bV.fR].name])), bV.yD.aBy[bV.fR].aC0 && aBz(L(103, [bV.yD.aBy[bV.fR].aC0])), aBz(L(104, [bV.fw - 2 + "x" + (bV.fx - 2)])),
			aBz(L(105, [bD.pi.a3z(aq.aC1)])), aq.aC1 !== aq.aC2 && aBz(L(106, [bD.pi.a3z(aq.aC2) + " (" + bD.pi.a92(100 * aq.aC2 / aq.aC1, 1) + ")"])), 0 < aq.aC3 && aBz(L(81, [bD.pi.a3z(aq.aC3) + " (" + bD.pi.a92(100 * aq.aC3 / aq.aC1, 1) +
				")"])), 0 < aq.aC4 && aBz(L(107, [bD.pi.a3z(aq.aC4) + " (" + bD.pi.a92(100 * aq.aC4 / aq.aC1, 1) + ")"])), 10 === aE.lR && aBD(120, L(108), 6, 0, aBE(235, 255, 120), bE.qX, -1, !1), 0 !== (self = this).aB9.length && (aBD(200, self
				.aB9, 0, 0, bE.qa, bE.qX, -1, !1), self.aB9 = ""), aE.a39 && aBD(340, L(57), 6, 0, aBE(255, 200, 0), bE.qX, -1, !1), (self = aE.data.a9s) && aBD(340, 1 === self ? L(59) : L(60, [self]), 10, 0, bE.qa, bE.qX, -1, !1)
	}, this.resize = function() {
		var aBG, aC;
		if (k = (k = Math.floor((a1.a2.j1() ? .031 : .0249) * i.j2)) < 10 ? 10 : k, this.fontSize = Math.floor(2 * k / 3), this.aAn = bD.tp.vs(1, this.fontSize), aB2 = bf.gap, aB3 = Math.floor(k / 5), 0 < aB1.length)
			for (aBG = aB1, aB1 = [], aC = aBG.length - 1; 0 <= aC; aC--) aBD(aBG[aC].el, aBG[aC].pe, aBG[aC].id, aBG[aC].player, aBG[aC].aBH, aBG[aC].aBI, aBG[aC].lm, aBG[aC].aBJ, aBG[aC].aBK, aBG[aC].aBL, !0);
		this.aBM()
	}, this.aBM = function() {
		aB8 = document.createElement("canvas");
		var pe = L(58),
			p9 = (aB4 = aR.measureText(pe, this.aAn) + 5 * aB3, aB8.height = k, aB8.width = aB4, aB8.getContext("2d", {
				alpha: !0
			}));
		p9.font = this.aAn, bD.tp.textBaseline(p9, 1), bD.tp.textAlign(p9, 1), p9.clearRect(0, 0, aB4, k), p9.fillStyle = bE.qx, p9.fillRect(0, 0, aB4, k), p9.fillStyle = bE.qa, p9.fillText(pe, Math.floor(aB4 / 2), Math.floor(k / 2))
	}, this.aBN = function() {
		var fl;
		return ax.ib ? ax.j : 0 === (fl = aB1.length) ? 0 : 1 === fl ? aB1[0].aBO : aBP(aB1[0].aBO, aB1[1].aBO)
	}, this.aBQ = function() {
		var fl = aB1.length;
		return ax.ib ? fl ? aBP(ax.j, aB1[0].aBO) : ax.j : 0 === fl ? 0 : 1 === fl ? aB1[0].aBO : 2 === fl ? aBP(aB1[0].aBO, aB1[1].aBO) : aBP(aBP(aB1[0].aBO, aB1[1].aBO), aB1[2].aBO)
	}, this.hz = function(fs, fu) {
		for (var oC, aBS, aBT = a2o(), aC = aB1.length - 1; 0 <= aC; aC--)
			if ((aBS = aBT - (aC + 1) * k) <= fu && fu < aBS + k) return 50 === aB1[aC].id ? fs >= i.j - aB4 - aB2 - aB1[aC].j && (fs >= i.j - aB4 - aB2 ? bB.h7.si(aB1[aC].player) : aI.o7(aB1[aC].player, 800, !1, 0), !0) : fs >= i.j - aB1[aC].j -
				aB2 && (736 === aB1[aC].id ? (aBS = "https://" + aB1[aC].pe, window.open(aBS, "_blank"), aT.oH = !1) : aB1[aC].aBJ && (aB1[aC].aBL && aB1[aC].aBL.g4 ? (aBS = aB1[aC].aBL.fX, oC = bP.ft(aBS) - 10, aBS = bP.fv(aBS) - 10, aI.o6(
					oC, aBS, 19 + oC, 19 + aBS)) : aB1[aC].aBL && aB1[aC].aBL.g5 ? aI.o8(aB1[aC].player, aB1[aC].aBL.o9) : (aI.o7(aB1[aC].player, 800, !1, 0), 0 <= aB1[aC].lm && (oC = aB1[aC].lm, aB1[aC].lm = aB1[aC].player, aB1[aC]
					.player = oC))), !0);
		return !1
	}, this.a3A = function(em, pe, id, hJ, aBH, aBI, lm, aBJ, aBK, aBL) {
		aBD(em, pe, id, hJ, aBH, aBI, lm, aBJ, aBK, aBL)
	}, this.aBV = function(s) {
		aBD(300, s, 252, 0, bE.qa, bE.qX, -1, !1)
	}, this.a9I = function(id) {
		for (var aC = aB1.length - 1; 0 <= aC; aC--) aB1[aC].id === id && (aB1[aC].el = 1)
	}, this.a53 = function(player, id) {
		0 === id ? (aR.eu(player, 0), aBY(423, 2), aBD(160, L(61, [ah.a3B[player]]), 423, player, "rgb(10,220,10)", bE.qX, -1, !1)) : 1 === id ? (aBZ(50, aE.fi), aR.eu(player, 1), aBD(360, L(62, [ah.a3B[player]]), 0, player, bE.rI, bE.qX, -1, !
				0), aI.o7(player, 2700, !1, 0)) : 2 === id ? (aR.eu(player, 2), aBD(0, L(63), 0, player, "rgb(10,255,255)", bE.qX, -1, !0), aI.o7(player, 2700, !1, 0)) : 3 === id ? (aR.eu(player, 2), aBD(0, L(64, [ah.a3B[player]]), 0, player, bE
				.qa, bE.qX, -1, !0), aI.o7(player, 2700, !1, 0)) : 4 === id ? this.aBa(1, player, player) : 5 === id ? bD.h7.kW(aE.fV) || (function(id, ng) {
				var aC, aBn = 0,
					fl = aB1.length;
				for (aC = 0; aC < fl; aC++)
					if (aB1[aC].id === id && ng <= ++aBn) return aB1.splice(aC, 1)
			}(1, 5), ag.aBc(player) && aBD(180, L(65, [ah.a3B[player]]), 1, player, aBE(255, 200, 180), bE.qX, -1, !0), bD.h7.a8O(player, 10) && (aBY(573, 0), aBD(180, L(66, [ah.a3B[player]]), 573, player, bE.rI, bE.qX, -1, !0))) : 18 === id ?
			aBD(255, L(67), 18, 0, bE.qa, bE.qX, -1, !1) : 21 === id ? aBD(220, L(68), id, 0, bE.qa, bE.qX, -1, !1) : 22 === id ? this.aBa(2, player, player) : 59 === id && aBD(0, L(69), id, 0, bE.rh, bE.qX, 0, !1)
	}, this.a6A = function(s) {
		aBD(200, L(70, [s]), 94, 0, bE.qa, bE.rE, -1, !1)
	}, this.a5F = function(aBd) {
		if (aE.fV === aBd && !aE.lT && !aE.hu && !aE.hv)
			__fx.wins.count++, window.localStorage.setItem("fx_winCount", __fx.wins.count),
			aBD(0, "Your Win Count is now " + __fx.wins.count, 3, aBd, bE.qa, bE.qX, -1, !0);
		ah.hZ[aBd] && (aR.eu(aBd, 2), aE.l9 < 100 ? aBD(0, L(64, [ah.a3B[aBd]]), 3, aBd, bE.qa, bE.qX, -1, !0) : aBD(0, L(71, [ah.a3B[aBd]]), 3, aBd, bE.qa, bE.qX, -1, !0))
	}, this.aAg = function(fP) {
		var pe, aBg, aBe = "(" + bP.ft(fP >> 2) + ", " + bP.fv(fP >> 2) + ")",
			aBJ = !1,
			player = 0;
		ad.fg(fP) ? ad.fc(fP) ? aBe = L(72, [aBe]) : (player = ad.fd(fP), (aE.hu || aE.hv) && !1 === __fx.hoveringTooltip.active && player !== aE.fV && (aE.fV = player, bg.aBf()), pe = L(73, [bD.p9.a7x(ah.a5Z[player], bD.tp.vs(0, 10), 150)]) +
			"   ", pe = (pe += L(74, [bD.pi.a3z(ah.hn[player])]) + "   ") + L(75, [bD.pi.a3z(ah.hZ[player])]) + "   ", aE.il && (aBg = bj.a5C[bj.lW[bj.fj[player]]], pe += L(76) + ": " + aBg + "   "), bD.h7.kW(player) && (pe += L(77) + ": " +
				aF.lK[aF.iY[player]] + "   "), aBe = pe = (pe += L(78, [player]) + "   ") + L(79, [aBe]), aBJ = !0) : aBe = ad.fq(fP) ? L(80, [aBe]) + "   #" + ad.fT(fP) : L(81, [aBe]), aBY(55, 0), aBD(220, aBe, 55, player, bE.qa, bE.qX, -1,
			aBJ, void 0, void 0, !0)
	}, this.aAi = function(aBh) {
		var m4 = bQ.z,
			player = m4.n3[aBh] >> 3,
			pe = (bi.e2 = !0, aBY(55, 0), L(82, [ah.a3B[player]]) + "   ");
		aBD(220, pe += L(74, [bD.pi.a3z(m4.aBi[aBh])]), 55, player, bE.qa, bE.qX, -1, !0), bQ.aBj.aBk(aBh)
	}, this.sR = function(s5, aBl, sS) {
		s5 === aE.fV ? aBD(175, " " + L(83, [ah.a3B[aBl]]) + ": ", 1001, aBl, aBE(200, 255, 210), bE.qX, -1, !0, sS) : this.aBm(s5, sS)
	}, this.aBm = function(s5, sS) {
		aBY(1e3, 0), aBD(175, ah.a3B[s5] + ": ", 1e3, s5, bE.qa, "rgba(5,60,25,0.9)", -1, !0, sS)
	}, this.a5E = function() {
		var s;
		aE.a4n ? (s = L(84), aR.a5D(L(85), 2, 1, 12), aBD(0, s, 40, 0, "rgb(10,220,10)", bE.qX, -1, !1)) : (s = L(86), aR.a5D(L(87), 2, 0, 16), aBD(0, s, 41, 0, bE.qa, bE.qX, -1, !1))
	}, this.a2y = function() {
		var hE = ah.a3B,
			fo = aE.data;
		aBD(300, hE[0] + " [" + aE.a59.a34(fo.elo[0]) + "] vs " + hE[1] + " [" + aE.a59.a34(fo.elo[1]) + "]", 65, 0, bE.qR, "rgba(100,255,255,0.75)", -1, !1)
	}, this.aBo = function(s) {
		aBD(350, s, 0, 0, "rgb(40,255,200)", "rgba(10,60,40,0.9)", -1, !1)
	}, this.aBp = function(aBq) {
		aBD(0, L(aBq ? 88 : 89), 247, 0, bE.rg, bE.qX, -1, !1)
	}, this.a4p = function() {
		aBD(0, L(90), 248, 0, bE.qa, bE.qX, -1, !1)
	}, this.a36 = function(a33, a35, aBr) {
		var fo = aE.data,
			hE = ah.a3B;
		aBD(0, hE[0] + ": " + aE.a59.a34(fo.elo[0]) + " -> " + a33, 66, 0, bE.qa, aBr[0], -1, !1), aBD(0, hE[1] + ": " + aE.a59.a34(fo.elo[1]) + " -> " + a35, 66, 1, bE.qa, aBr[1], -1, !1)
	}, this.sj = function(player, id) {
		0 === id ? aBZ(50, player) ? (aBD(128, L(91, [ah.a3B[player]]), 52, player, aBE(180, 255, 180), bE.qX, -1, !0), ag.tP(player, 2, 255)) : aBD(384, L(92, [ah.a3B[player]]), 51, player, aBE(210, 210, 255), bE.qX, -1, !0) : aBZ(51, player) ?
			(aBD(128, L(93, [ah.a3B[player]]), 52, player, bE.qa, "rgba(60,120,10,0.9)", -1, !0), ag.tP(player, 2, 255)) : (aBD(384, L(94, [ah.a3B[player]]), 50, player, bE.qa, "rgba(90,90,90,0.9)", -1, !0), ag.tP(player, 2, 96))
	}, this.sn = function(xw, target) {
		var color = aBE(210, 255, 210);
		1 < xw.length ? aBD(230, L(95, [xw.length, ah.a3B[target]]), 66, target, color, bE.qX, -1, !0) : aBD(230, L(96, [ah.a3B[xw[0]], ah.a3B[target]]), 66, xw[0], color, bE.qX, target, !0)
	}, this.aBs = function(player, target) {
		aBD(230, L(97, [ah.a3B[player], ah.a3B[target]]), 66, player, bE.qa, "rgba(75,65,5,0.9)", target, !0)
	}, this.aBt = function(id, hE) {
		aBY(id, hE)
	}, this.a4r = function(id, player) {
		aBZ(id, void 0 === player ? aE.fi : player)
	}, this.aBu = function(id) {
		for (var aC = aB1.length - 1; 0 <= aC; aC--)
			if (aB1[aC].id === id) return aB1[aC];
		return null
	}, this.se = function(aA1, aBv, player) {
		2 !== ah.a8J[aE.fV] && aBD(200, 1 === aA1 ? L(98, [ah.a3B[player]]) : L(99, [bD.pi.a3z(aA1), ah.a3B[player]]), 30, player, "rgb(190,255,190)", bE.qX, -1, !0)
	}, this.aBx = function(aA1, player) {
		2 !== ah.a8J[aE.fV] && (aBY(31, 0), aA1 = " (" + bD.pi.a3z(aA1) + ") 💸", aBD(150, aA1 = bD.h7.kW(player) ? L(100) + aA1 : L(101, [ah.a3B[player]]) + aA1, 31, player, bE.qR, "rgba(205,205,205,0.9)", -1, !0))
	}, this.a4q = function(c3) {
		for (var ev = bi.l6(), aC = 2; 0 <= aC; aC--) 0 < aB5.zp[aC] && (c3 || aB5.ev[aC] < ev - 220) && this.aC5(aC)
	}, this.aC5 = function(id) {
		var pe, fl = aB5.zp[id],
			player = aB5.xw[id];
		aB5.zp[id] = 0, 1 === fl ? (0 === id ? pe = L(109, [ah.a3B[player], ah.a3B[aB5.aBA[0]]]) : 1 === id ? pe = L(110, [ah.a3B[player]]) : 2 === id ? pe = L(111, [ah.a3B[player]]) : 3 === id && (pe = L(112, [ah.a3B[player]])), aBY(7, 0), aBD(
			aB5.o3[id], pe, 7, aB5.aBA[id], bE.qa, bE.qX, -1, !0)) : (pe = L(0 === id ? 113 : 1 === id ? 114 : 115, [fl]), aBY(7, 0), aBD(aB5.o3[id], pe, 7, player, bE.qa, bE.qX, -1, !1))
	}, this.aBa = function(id, iF, lm) {
		var ev = bi.l6(),
			fl = aB5.zp[id] + 1;
		aB5.zp[id]++, aB5.xw[id] = iF, aB5.aBA[id] = lm, 1 === fl && (aB5.ev[id] = ev), (1 === fl && (aE.a4u < 32 || 2 === aE.a4k) || 1 < fl && (aB5.ev[id] < ev - 140 || 2 === aE.a4k)) && this.aC5(id)
	}, this.eq = function() {
		b3.eq();
		for (var kO = (kO = aB1.length - aB6) <= 1 ? 1 : kO * kO, aC = aB1.length - 1; 0 <= aC; aC--) 0 < aB1[aC].el && (aB1[aC].el -= kO, aB1[aC].el <= 0) && (bi.e2 = !0, aB1.splice(aC, 1));
		! function() {
			var hE, aC;
			if (128 !== aB7 && !(++aB7 < 128))
				for (hE = 5, aC = am.lf - 1; 0 <= aC; aC--) 1 === ah.a8J[am.lk[aC]] && 0 < hE-- && aBD(240, L(112, [ah.a3B[am.lk[aC]]]), 1, am.lk[aC], bE.qR, "rgba(255,255,255,0.75)", -1, !0)
		}(), this.a4q(!1)
	}, this.zq = function() {
		for (var a1p, fu = a2o(), aC = aB1.length - 1; 0 <= aC; aC--) a1p = fu - (aC + 1) * k, 50 === aB1[aC].id ? (zr.drawImage(aB1[aC].canvas, i.j - aB1[aC].j - aB4 - aB2, a1p), zr.drawImage(aB8, i.j - aB4 - aB2, a1p)) : zr.drawImage(aB1[aC]
			.canvas, i.j - aB1[aC].j - aB2, a1p)
	}, this.aC7 = function(id, iY) {
		var aBe, aC8 = bE.qk;
		0 === id ? aBe = L(116) : 1 === id ? (aBe = L(117), aC8 = bE.rX) : 2 === id ? aBe = L(118) : 3 === id ? aBe = L(119) : (aBe = bD.pi.a3z(iY), aC8 = 5 === id ? bE.rX : bE.qX), aBY(74, 0), aBD(0, aBe, 74, 0, bE.qa, aC8, -1, !1, void 0,
			void 0, !0)
	}
}

function cO() {
	var aCB, vj, zs = "",
		a1a = 0,
		a1b = 0,
		aC9 = -1,
		aCA = -1,
		eP = ["Team", "BR", "No Full-Sending", "1v1", "Zombie"],
		aCC = ["Team", "BR", "NFS", "1v1", "Zombie"],
		aCD = [
			[0, 15, 30, 45],
			[3, 18, 33, 48],
			[6, 21, 36, 51],
			[9, 24, 39, 54],
			[12, 27, 42, 57]
		],
		aCE = 5;

	function aCH() {
		for (var aCR, aCI = aCJ(), aCK = -1, qQ = 0, aC = 0; aC < aCD.length; aC++) {
			var fo = aCL(aC, aCI);
			0 <= fo && (aCK < 0 || fo < aCK) && (aCK = fo, qQ = aC)
		}
		if (!(aCK < 0)) return (aCK !== aC9 || qQ !== aCA) && (zs = eP[qQ] + " " + vj + ": " + (aCR = aCK, aCO(Math.floor(aCR / 60))) + ":" + aCO(aCR % 60), aC9 = aCK, aCA = qQ, a1a = aR.measureText(zs, aCB), a1a += Math.floor(.4 * a1b), 1);
		zs = ""
	}

	function aCJ() {
		var em = new Date;
		return 60 * em.getUTCMinutes() + em.getUTCSeconds()
	}

	function aCL(qQ, aCI) {
		for (var aCP = aCD[qQ], aCQ = aCE * aCD.length, gD = -1, g4 = 0; g4 < aCP.length; g4++) {
			var em = 60 * aCP[g4],
				em = (em = (em += ((aCE * qQ - em) % aCQ + aCQ) % aCQ) - aCI) <= 0 ? 3600 + em : em;
			(gD < 0 || em < gD) && (gD = em)
		}
		return gD
	}

	function aCO(aCS) {
		return aCS < 10 ? "0" + aCS : String(aCS)
	}
	this.aCF = function(qQ, aCG) {
		return 0 <= aCD[qQ].indexOf(aCG)
	}, this.dv = function() {
		vj = L(120)
	}, this.resize = function() {
		a1a = Math.floor((a1.a2.j1() ? .53 : .36) * i.j2), a1b = Math.floor(.065 * a1a), aCB = bD.tp.vs(1, Math.floor(.9 * a1b)), aC9 += 1e3, aCH()
	}, this.eq = function() {
		aCH() && (bi.e2 = !0)
	}, this.aCN = function(wk, wl) {
		for (var aCI = aCJ(), pe = "", aC = wk; aC < Math.min(wl, aCD.length); aC++) {
			var fo = aCL(aC, aCI);
			0 <= fo && (pe += (pe ? "  " : "") + aCC[aC] + " " + Math.floor(fo / 60) + ":" + aCO(fo % 60))
		}
		return pe
	}, this.zq = function() {
		zs && (zr.lineWidth = 1 + Math.floor(a1b / 15), zr.translate(i.j - a1b, Math.floor(.5 * (i.k + a1a))), zr.rotate(-Math.PI / 2), zr.fillStyle = bE.qa, zr.fillRect(0, 0, a1a, a1b), zr.strokeStyle = bE.qR, zr.strokeRect(0, 0, a1a, a1b + 10),
			zr.fillStyle = bE.qR, zr.font = aCB, bD.tp.textBaseline(zr, 1), bD.tp.textAlign(zr, 1), zr.fillText(zs, Math.floor(a1a / 2), Math.floor(.59 * a1b)), zr.setTransform(1, 0, 0, 1, 0, 0))
	}
}

function cP() {
	var aA0, aCT, aCU, aCV, a1b, aCW, aCX = 0,
		aCY = 0;

	function aCd(qD) {
		return 1 === qD.id ? aCU : aCT
	}

	function aCc(aC) {
		var aCl = !0,
			a3o = bE.qa,
			j = (1 === aA0[aC].id ? aA0[aC].p9.fillStyle = aA0[aC].aCk ? bE.rc : bE.rV : aA0[aC].kI === aE.fi ? aA0[aC].p9.fillStyle = bE.ql : (ad.aCm(aA0[aC].kI), aA0[aC].p9.fillStyle = bD.color.qU(bR.gK[0], bR.gK[1], bR.gK[2], .87), 400 < bD.tw
				.a7M(bR.gK, 0, 2) && (aCl = !1, a3o = bE.qR)), aA0[aC].canvas.width),
			aCn = aCd(aA0[aC]),
			wX = (aA0[aC].p9.clearRect(0, 0, j, a1b), aA0[aC].p9.fillRect(0, 0, j, a1b), aA0[aC].p9.fillStyle = a3o, ! function(p9, j, a1b) {
				p9.fillRect(0, 0, j, 1), p9.fillRect(0, a1b - 1, j, 1), p9.fillRect(0, 0, 1, a1b), p9.fillRect(j - 1, 0, 1, a1b)
			}(aA0[aC].p9, j, a1b), aCn + 2 * a1b < j && (aA0[aC].p9.fillRect(j - aCn - a1b, 0, 1, a1b), aA0[aC].p9.fillText(ah.a3B[aA0[aC].kI], Math.floor((j - aCn) / 2), Math.floor(.57 * a1b))), a1b),
			qD = 1 === aA0[aC].id ? (qD = aA0[aC], bD.pi.a3z(qD.iY) + " (" + bD.pi.a92(100 * qD.aCf / 1024, +(10 * qD.aCf < 1024)) + ")") : bD.pi.a3z(aA0[aC].iY);
		aA0[aC].p9.fillText(qD, Math.floor(j - aCn / 2 - wX), Math.floor(.57 * a1b)),
			function(aC, j, wX, aCl, aCn) {
				aA0[aC].p9.fillStyle = aCl ? bE.qc : bE.qY;
				var aCl = aA0[aC].iY,
					max = aA0[aC].aCt,
					aCl = max <= aCl ? aCn : Math.floor(aCn * aCl / max);
				aA0[aC].p9.fillRect(Math.floor(j - aCn - wX), a1b - aCW, aCl, aCW)
			}(aC, j, wX, aCl, aCn),
			function(aC, j, aCl, a3o) {
				var aCv = aA0[aC].aCw || 1 === aA0[aC].id && 0 === aA0[aC].aCf,
					aCv = (aA0[aC].p9.strokeStyle = aCv ? bE.qj : aCl ? bE.rA : bE.rB, aA0[aC].p9.fillStyle = a3o, aA0[aC].p9.fillRect(j - a1b, 0, 1, a1b), aA0[aC].p9.lineWidth = Math.max(Math.floor(a1b / 12), 3), aA0[aC].p9.lineCap = "round", .35);
				j = a1b + 1, aA0[aC].p9.beginPath(), aA0[aC].p9.moveTo(Math.floor(j - aCv * a1b + 0), Math.floor(aCv * a1b)), aA0[aC].p9.lineTo(Math.floor(j - a1b + aCv * a1b), Math.floor(a1b - aCv * a1b + 0)), aA0[aC].p9.stroke(), aA0[aC].p9
					.beginPath(), aA0[aC].p9.moveTo(Math.floor(j - a1b + aCv * a1b), Math.floor(aCv * a1b)), aA0[aC].p9.lineTo(Math.floor(j - aCv * a1b + 0), Math.floor(a1b - aCv * a1b + 0)), aA0[aC].p9.stroke()
			}(aC, j, aCl, a3o), (0 === aA0[aC].id ? function(aC, j, aCl) {
				aA0[aC].p9.strokeStyle = aCl ? bE.qs : bE.r2, aA0[aC].p9.fillRect(a1b, 0, 1, a1b);
				aCl = j - a1b;
				aA0[aC].p9.beginPath(), aA0[aC].p9.moveTo(Math.floor(.3 * a1b + aCl), Math.floor(a1b / 2)), aA0[aC].p9.lineTo(Math.floor(a1b - .3 * a1b + 0 + aCl), Math.floor(a1b / 2)), aA0[aC].p9.stroke(), aA0[aC].p9.beginPath(), aA0[aC].p9
					.moveTo(Math.floor(a1b / 2 + aCl), Math.floor(.3 * a1b)), aA0[aC].p9.lineTo(Math.floor(a1b / 2 + aCl), Math.floor(a1b - .3 * a1b + 0)), aA0[aC].p9.stroke()
			} : function(aC, j, aCl) {
				var aC = aA0[aC].p9,
					jE = Math.floor(.12 * a1b),
					oC = Math.floor(.34 * a1b + j - a1b),
					j = Math.floor(a1b - .34 * a1b + j - a1b);
				aC.strokeStyle = aCl ? bE.qs : bE.r2, aC.fillRect(a1b, 0, 1, a1b), aC.beginPath(), aC.moveTo(oC, Math.floor(a1b / 2) - jE), aC.lineTo(j, Math.floor(a1b / 2) - jE), aC.stroke(), aC.beginPath(), aC.moveTo(oC, Math.floor(a1b / 2) +
					jE), aC.lineTo(j, Math.floor(a1b / 2) + jE), aC.stroke()
			})(aC, j, aCl)
	}

	function aD9(h, aD7) {
		for (var iY, aC = aD7 - 1; 0 <= aC; aC--) iY = ae.gy(aE.fV, aC), h[aC].iY !== iY && (h[aC].iY = iY, h[aC].aCt = Math.max(iY, h[aC].aCt), h[aC].aCh = !0)
	}

	function aDD(h, aDB) {
		for (var wk = aE.fV << 3, aBi = bQ.z.aBi, aDF = bQ.z.aDF, aC = aDB - 1; 0 <= aC; aC--) {
			var aDG = aDF[wk + aC],
				iY = aBi[aDG],
				target = bQ.ly.aDH(aDG),
				aDG = bQ.z.aDI[aDG];
			h[aC].iY === iY && h[aC].aCt === target && h[aC].aCf === aDG || (h[aC].iY = iY, h[aC].aCt = target, h[aC].aCf = aDG, h[aC].aCh = !0)
		}
	}

	function aCb(aA3) {
		aA3.canvas = document.createElement("canvas"), bV.aCZ.font = aCV;
		var j = aCd(aA3);
		aA3.kI < aE.fi && 0 === aA3.id && (j += Math.floor(bV.aCZ.measureText(ah.a3B[aA3.kI] + "000").width)), j += 2 * a1b, aA3.canvas.width = j, aA3.canvas.height = a1b, aA3.p9 = aA3.canvas.getContext("2d", {
			alpha: !0
		}), aA3.p9.font = aCV, bD.tp.textBaseline(aA3.p9, 1), bD.tp.textAlign(aA3.p9, 1)
	}

	function aD2(aC) {
		return aV.aDJ() ? i.j - aA0[aC].canvas.width - bf.gap : aV.fs
	}

	function aD3(aC) {
		return Math.floor(2 * bf.gap + (aV.aDJ() ? aX.k + bf.gap : 0) + aV.k + aC * (1.3 * a1b))
	}
	this.dv = function() {
		aCX = aCY = 0, aA0 = [], this.resize()
	}, this.resize = function() {
		var iu;
		aCV = aO.aAn, a1b = aO.fontSize + 5, a1b = Math.floor(1.25 * a1b), a1.a2.j1() && (a1b = Math.floor(1.25 * a1b)), aCW = Math.floor(.15 * a1b), bV.aCZ.font = aCV, aCT = Math.floor(bV.aCZ.measureText("02 000 000 0000").width), iu = bV.aCZ,
			iu = Math.max(iu.measureText("0 000 000 000 (100%)").width, iu.measureText("0 000 000 000 (0.0%)").width), aCU = Math.floor(iu + .4 * a1b);
		for (var aC = aA0.length - 1; 0 <= aC; aC--) aCb(aA0[aC]), aCc(aC)
	}, this.nX = function() {
		! function() {
			for (var aCi = bQ.aAV.aCj(), id = -1 === aCi ? -1 : bQ.z.n2[aCi], aC = aA0.length - 1; 0 <= aC; aC--) {
				var qD = aA0[aC];
				1 === qD.id && qD.aCk !== (qD.kI === id) && (qD.aCk = qD.kI === id, qD.aCh = !0)
			}
		}();
		for (var aC = aA0.length - 1; 0 <= aC; aC--) aA0[aC].aCh && (aA0[aC].aCh = !1, aCc(aC))
	}, this.hz = function(mO, mP) {
		if (!(2 === aE.a4k || 0 === ah.nl[aE.fV] || aE.hu || aE.hv || bD.h7.kW(aE.fV)))
			for (var aCx, aCz, aCy, aD0 = a1.a2.j1() ? a1b : 0, aD1 = a1.a2.j1() ? Math.floor(.15 * a1b) : 0, aC = aA0.length - 1; 0 <= aC; aC--)
				if (aCx = aD2(aC), aCy = aD3(aC), aCz = aA0[aC].canvas.width, aCy - aD1 <= mP && mP <= aCy + a1b + aD1) {
					if (aCx - aD0 <= mO && mO <= aCx + a1b + aD0) return 0 !== aA0[aC].id ? (bQ.iQ.aD4(aA0[aC].kI), bB.iD.sJ(aA0[aC].kI)) : aA0[aC].aCw || (aA0[aC].aCh = !0, aA0[aC].aCw = !0, bB.iD.sP(aA0[aC].kI)), !0;
					if (aCx + aCz - a1b - aD0 <= mO && mO <= aCx + aCz + aD0) return aCy = aS.iH(), 0 === aA0[aC].id ? (bY.aAT(3), bB.iD.iK(aCy, aA0[aC].kI)) : bB.iD.sM(aCy, aA0[aC].kI), !0;
					if (1 === aA0[aC].id && aCx <= mO && mO <= aCx + aCz) return bQ.aAV.select(aA0[aC].kI), bi.e2 = !0
				} return !1
	}, this.eq = function() {
		var a7U, a7V, h, aD7;
		0 === ah.nl[aE.fV] || bD.h7.kW(aE.fV) && !aE.hu && !aE.hv || (a7U = aA0.slice(0, aCX), a7V = aA0.slice(aCX, aCX + aCY), h = a7U, aD7 = ae.gs(aE.fV), function(h, aD7) {
			if (aCX !== aD7) return 1;
			for (var aC = aD7 - 1; 0 <= aC; aC--)
				if (h[aC].kI !== ae.gx(aE.fV, aC)) return 1;
			return
		}(h, aD7) ? aD9(h = function(h, aD7) {
			var aC, kI, g5, iY, aBG = [];
			loop: for (aC = 0; aC < aD7; aC++) {
				for (kI = ae.gx(aE.fV, aC), g5 = 0; g5 < h.length; g5++)
					if (h[g5].kI === kI) {
						aBG.push(h.splice(g5, 1)[0]);
						continue loop
					} iY = ae.gy(aE.fV, aC), aCb(iY = {
					kI: kI,
					iY: iY,
					aCt: iY,
					aCf: 0,
					aCk: !1,
					id: 0,
					aCh: !0,
					aCw: !1,
					canvas: null,
					p9: null
				}), aBG.push(iY)
			}
			return aBG
		}(h, aD7), aD7) : aD9(h, aD7), a7U = h, a7V = function(h) {
			var aDB = bQ.z.lD[aE.fV];
			return function(h, aDB) {
				if (aCY !== aDB) return 1;
				for (var wk = aE.fV << 3, n2 = bQ.z.n2, aDF = bQ.z.aDF, aC = aDB - 1; 0 <= aC; aC--) {
					var aDG = aDF[wk + aC];
					if (h[aC].kI !== n2[aDG]) return 1
				}
				return
			}(h, aDB) ? aDD(h = function(h, aDB) {
				var aC, kI, g5, iY, aBG = [],
					wk = aE.fV << 3,
					n2 = bQ.z.n2,
					aBi = bQ.z.aBi,
					aDF = bQ.z.aDF;
				loop: for (aC = 0; aC < aDB; aC++) {
					var aDG = aDF[wk + aC];
					for (kI = n2[aDG], g5 = 0; g5 < h.length; g5++)
						if (h[g5].kI === kI) {
							aBG.push(h.splice(g5, 1)[0]);
							continue loop
						} iY = aBi[aDG], aCb(iY = {
						kI: kI,
						iY: iY,
						aCt: bQ.ly.aDH(aDG),
						aCf: bQ.z.aDI[aDG],
						aCk: !1,
						id: 1,
						aCh: !0,
						aCw: !1,
						canvas: null,
						p9: null
					}), aBG.push(iY)
				}
				return aBG
			}(h, aDB), aDB) : aDD(h, aDB), h
		}(a7V), aCX = a7U.length, aCY = a7V.length, aA0 = a7U.concat(a7V))
	}, this.zq = function() {
		if (0 !== ah.nl[aE.fV] && (!bD.h7.kW(aE.fV) || aE.hu || aE.hv))
			for (var aC = aA0.length - 1; 0 <= aC; aC--) zr.drawImage(aA0[aC].canvas, aD2(aC), aD3(aC))
	}
}

function cQ() {
	var aB1, lE, aDK, aDL, k, aAn, fontSize, aDM, aDN, aDO, aDP, canvas, p9, ny, aDQ;

	function a07(aC) {
		return L(0 === aC ? 121 : 1 === aC ? 122 : 2 === aC ? 123 : 124)
	}

	function aDX() {
		aE.il ? aDY + 4 * bf.gap + k + bk.aDZ() > aS.fu ? zr.drawImage(canvas, 2 * bf.gap + bk.aDZ(), aDY + 2 * bf.gap) : zr.drawImage(canvas, bf.gap, aDY + 3 * bf.gap + bk.aDZ()) : zr.drawImage(canvas, bf.gap, aDY + 2 * bf.gap)
	}

	function aDR() {
		canvas.width = aB1[0].width + aDO, canvas.height = k + aDO, (p9 = canvas.getContext("2d", {
				alpha: !0
			})).clearRect(0, 0, aB1[0].width + aDO, k + aDO), p9.translate(Math.floor(aDO / 2), Math.floor(aDO / 2)), p9.lineWidth = aDO, p9.fillStyle = 1 === aB1[0].aDW ? bE.qf : bE.qX, aDa(), p9.fill(), p9.strokeStyle = 1 === aB1[0].aDW ? bE.qR :
			bE.qa, aDa(), p9.stroke(), bD.tp.textAlign(p9, 1), bD.tp.textBaseline(p9, 1), p9.fillStyle = 1 === aB1[0].aDW ? bE.qR : bE.qa, p9.font = aAn[0], p9.fillText(a07(aB1[0].aDV), Math.floor(aB1[0].width / 2), Math.floor(.72 * aDM[0] * k)), p9
			.font = aAn[1], p9.fillText(aB1[0].pe, Math.floor(aB1[0].width / 2), Math.floor((aDM[0] + .48 * aDM[1]) * k))
	}

	function aDa() {
		if (__fx.settings.smoothUI && p9.roundRect) return p9.beginPath(), p9.roundRect(0, 0, aB1[0].width, k, .15 * k);
		p9.beginPath(), p9.moveTo(aDP, 0), p9.lineTo(aB1[0].width - aDP, 0), p9.lineTo(aB1[0].width, aDP), p9.lineTo(aB1[0].width, k - aDP), p9.lineTo(aB1[0].width - aDP, k), p9.lineTo(aDP, k), p9.lineTo(0, k - aDP), p9.lineTo(0, aDP), p9.closePath()
	}
	this.dv = function() {
		lE = 4, aDK = aDL = ny = 0, aB1 = [], aAn = new Array(2), fontSize = new Array(2), (aDM = new Array(2))[0] = .3, aDM[1] = .7, aDN = new Array(4), canvas = document.createElement("canvas"), aDQ = bi.el + 2e3, this.resize()
	}, this.resize = function() {
		var aC, j;
		for (k = Math.floor((a1.a2.j1() ? .062 : .047) * i.j2), fontSize[0] = Math.floor(.85 * aDM[0] * k), fontSize[1] = Math.floor(.85 * aDM[1] * k), aAn[0] = bD.tp.vs(1, fontSize[0]), aAn[1] = bD.tp.vs(1, fontSize[1]), aC = aDN.length -
			1; 0 <= aC; aC--) aDN[aC] = this.measureText(a07(aC) + "000", aAn[0]);
		if (aDO = Math.floor(1 + .05 * k), aDP = Math.floor(.2 * k), 0 < aB1.length) {
			for (aC = aB1.length - 1; 0 <= aC; aC--) j = this.measureText(aB1[aC].pe + "00", aAn[1]), aB1[aC].width = j < aDN[aC] ? aDN[aC] : j;
			aDR()
		}
	}, this.eq = function() {
		0 !== lE && (4 === lE ? bi.el > aDQ && (lE = 0, 1 === aE.a4k) && aR.a5D(bV.yD.aBy[bV.fR].name, 3, 1, 9) : (1 === lE ? (0 === aDK && (aDR(), aDK = 1e-4), 1 <= (aDK += .002 * (bi.el - ny)) && (aDL = 0, lE = 2, aDK = 1), bi.e2 = !0) : 2 ===
			lE ? ((aDL += (bi.el - ny) / 1e3) > aB1[0].o3 || 1 < aDL && 1 < aB1.length) && (lE = 3) : 3 === lE && ((aDK -= .002 * (bi.el - ny)) <= 0 && (aDK = 0, aB1.shift(), lE = 0 < aB1.length ? 1 : 0), bi.e2 = !0), ny = bi.el))
	}, this.measureText = function(pe, aAn) {
		return zr.font = aAn, Math.floor(zr.measureText(pe).width)
	}, this.eu = function(aDU, aC) {
		this.a5D(ah.a3B[aDU], aC, 1, 0 === aC ? 3 : 7)
	}, this.a5D = function(pe, aDV, aDW, o3) {
		var j;
		pe.length && (j = (j = this.measureText(pe + "00", aAn[1])) < aDN[aDV] ? aDN[aDV] : j, aB1.push({
			pe: pe,
			width: j,
			aDV: aDV,
			aDW: aDW,
			o3: o3
		}), 0 === lE) && (aDK = 0, lE = 1, ny = bi.el)
	}, this.zq = function() {
		0 !== lE && 0 !== aDK && (aDK < 1 ? (zr.globalAlpha = aDK, aDX(), zr.globalAlpha = 1) : aDX())
	}
}

function cz() {
	var k, canvas, p9, aDb, aDc, aDd, aDe, aCh, aDf, aDg, aDh, aDj, aBq = !1,
		a7i = (this.tM = new aDi, this.ib = !1, this.j = 0, new Array(2)),
		aDk = 0;

	function nY() {
		var j = ax.j,
			m4 = (aCh = !1, a2r(p9, j, k), Math.floor(j / 2));
		1 === aDb ? (p9.fillStyle = bE.qu, p9.fillRect(m4, 0, m4, k)) : -1 === aDb && (p9.fillStyle = bE.rC, p9.fillRect(0, 0, m4, k)), a2s(p9, j, k, 2);
		var m4 = (m4 = Math.floor(.25 * k)) < 2 ? 2 : m4,
			aC1 = (p9.fillStyle = bE.qg, Math.floor((k - 4) * aDc[1] / aDd[1]));
		0 < aC1 && p9.fillRect(2, k - 2 - aC1, m4, aC1), 0 < (aC1 = Math.floor((k - 4) * aDc[0] / aDd[0])) && p9.fillRect(j - 2 - m4, k - 2 - aC1, m4, aC1);
		m4 = (m4 = Math.floor(k / 8)) < 2 ? 2 : m4, a2u(p9, Math.floor(.4 * k), 0, k, m4, .5, !1), a2u(p9, Math.floor(j - 1.4 * k), 0, k, m4, .5, !0), aC1 = 1.1 * k / a7i[0].width;
		p9.imageSmoothingEnabled = !0, p9.setTransform(aC1, 0, 0, aC1, (j - aC1 * a7i[0].width) / 2, -.05 * k), p9.drawImage(a7i[+aBq], 0, 0), p9.setTransform(1, 0, 0, 1, 0, 0)
	}

	function aDo() {
		aDj = -1, aBq = ai.aDp(), aO.a9I(257), aO.aBp(aBq), ax.ib = !0, aCh = !0, aDf = ax.tM.aDq;
		for (var gD, aDt = ax.tM, em = 0, aC = am.lf - 1; 0 <= aC; aC--) bD.h7.kW(am.lk[aC]) || (em += ah.hZ[am.lk[aC]]);
		aBq ? aDd[0] = Math.max(bO.gC(aDt.aE1 * em, 100), 1) : aE.il ? (gD = 9 === aE.lR ? 8 === bj.lW[bk.li()] ? aDt.aE2 : (gD = bO.gC(100 * bk.lg(), aE.kt), bO.gC(bO.j0(aDt.aE3 - aDt.aE4 * gD, aDt.aE5, aDt.aE6), 10)) : (gD = bO.gC(100 * bk.lg(), aE
				.kt), bO.gC(bO.j0(aDt.aE7 - aDt.aE8 * gD, aDt.aE5, aDt.aE6), 10)), gD = bO.gC(gD * em, 100), aDd[0] = Math.max(gD, 1)) : 8 === aE.lR ? aDd[0] = Math.max(bO.gC(aDt.aE9 * em, 100), 1) : aDd[0] = Math.max(bO.gC(aDt.aEA * em, 100), 1),
			aDd[1] = Math.max(em - aDd[0], 1)
	}

	function a4v() {
		aDh = bi.l6(), aCh = !0, aDf = aDb = 0, aDe = [], ax.ib = !1, aO.a4r(247), aDc[0] = aDc[1] = 0, aO.a9I(673)
	}

	function a2o() {
		return aS.aBR(aO.aBN()) ? __fx.settings.keybindButtons ? aS.fu - 2 * (k + bf.gap) : aS.fu - k - bf.gap : bF.aBR(aO.aBQ()) ? bF.a2o() - k - bf.gap : i.k - k - bn.aA6() * bf.gap
	}
	this.dw = function() {
		for (var aC = 0; aC < 2; aC++) a7i[aC] = bD.canvas.a3S(ac.get(3), 8 - aC, bE.ru), a7i[aC] = bD.canvas.a7l(a7i[aC])
	}, this.dv = function() {
		aDh = -1e4, aDg = aDk = 0, aDj = -1, this.ib = !1, aCh = aBq = !1, aDc = [aDb = aDf = 0, 0], aDd = [1, 1], aDe = [], this.resize()
	}, this.resize = function() {
		k = aS.k, this.j = 4 * k, (canvas = document.createElement("canvas")).width = this.j, canvas.height = k, p9 = canvas.getContext("2d", {
			alpha: !0
		}), nY()
	}, this.nX = function() {
		aCh && nY()
	}, this.hz = function(fs, fu) {
		return !!this.ib && !(fs < i.j - this.j - bf.gap || fu < a2o() || (aE.hu || aE.hv || this.ic(aE.fV) && (aN.hw && aN.a6z(), bB.iD.ie(fs > i.j - bf.gap - this.j / 2 ? 1 : 0)), 0))
	}, this.eq = function() {
		var aDt;
		0 < aDg ? 0 === --aDg && a4v() : bU.a4K.a4h() || (this.ib ? (aDf--, aDt = ax.tM, aDf === aDt.aEB && aDt.aEC * aDc[0] < aDd[0] ? a4v() : aDc[0] >= aDd[0] ? aBq ? bU.a4K.a4b() : bU.a4K.a4d() : aDc[1] >= aDd[1] ? aDg = ax.tM.aED : aDf <=
			0 && a4v()) : ! function() {
			var aDs = bi.l6(),
				aDt = ax.tM;
			if (aDs % aDt.aDu === aDt.aDv) {
				if (aDk) return !(aDs < aDk) && !(aDs < aDh + aDt.aDw) && (aDk = aDs + aDt.aDx, bD.h7.a8M()) ? (aDo(), 1) : 0;
				1 === am.lf ? aDk = aDs + aDt.aDy : (aE.il ? bk.lg() : ah.hZ[mk[0]]) >= bO.gC(aDt.aDz * aE.kt, 100) && (aDk = aDs + aDt.aE0)
			}
			return
		}() && 0 <= aDj && (aO.a3A(250, L(125, [ah.a3B[aDj]]), 673, aDj, bE.qa, bE.qX, -1, !0), aDo()))
	}, this.a4l = function() {
		this.ib && (aDc[0] < aDd[0] ? a4v() : aDg = ax.tM.aEE)
	}, this.tQ = function(player, aEF) {
		var aEG = L(aEF ? 126 : 127, [ah.a3B[player]]),
			aEG = (aO.a3A(450, aEG, 257, player, aEF ? bE.qs : bE.r9, bE.qX, -1, !0), aDe.push(player), aCh = !0, aE.lT ? Math.max(aDd[0], aDd[1]) : ah.hZ[player]),
			aEG = Math.max(aEG, 1);
		aEF ? aDc[0] += aEG : aDc[1] += aEG, player === aE.fV && (aDb = aEF ? 1 : -1)
	}, this.zq = function() {
		var fu;
		this.ib && (fu = a2o(), zr.drawImage(canvas, i.j - this.j - bf.gap, fu))
	}, this.ig = function(player) {
		if (0 !== aDf || bU.a4K.a4h()) return !1;
		if (!bD.h7.hx(1)) return !1;
		if (!bD.h7.hy(player)) return !1;
		var aDt = this.tM;
		if (ku[player] >= aDt.aEH && !bD.h7.a8d(player, aDt.aEI)) return !1;
		if (!(aE.lT || m.e8 && m.eD)) {
			player = bi.l6();
			if (player < aDh + ax.tM.aEK) return !!void 0;
			if (player < ax.tM.aEL) return !!void 0
		}
		return !!1
	}, this.ic = function(hJ) {
		if (!bD.h7.hx(1) || bU.a4K.a4h()) return !1;
		if (!bD.h7.hy(hJ)) return !1;
		if (!this.ib) return !1;
		for (var aC = aDe.length - 1; 0 <= aC; aC--)
			if (aDe[aC] === hJ) return !1;
		return !0
	}, this.ia = function(player) {
		aDj = player
	}
}

function aDi() {
	this.aDq = 360, this.aEB = 180, this.aEC = 3, this.aED = 4, this.aEE = 54, this.aE1 = 75, this.aEA = 60, this.aE9 = 75, this.aE2 = 80, this.aE7 = 1600, this.aE8 = 12, this.aE3 = 1550, this.aE4 = 11, this.aE5 = 400, this.aE6 = 1e3, this.aDu = 40,
		this.aDv = 14, this.aDy = 356, this.aDz = 90, this.aE0 = 178, this.aDx = 1071, this.aDw = 356, this.aEH = 10, this.aEI = 9, this.aEL = 1607, this.aEK = 100
}

function cR() {
	var j, fs, aEM, canvas, p9, ib, jR, a99, aAn, aCh, aEN = 11 / 12;

	function aEP() {
		var aCu = Math.floor(jR * (j - 2 * aEM)),
			aES = 1 + Math.floor(.0625 * aS.k),
			aET = 1 + Math.floor(.3 * aS.k),
			yQ = Math.floor(.55 * aS.k),
			rounded = (p9.clearRect(0, 0, j, aS.k), p9.fillStyle = bE.qW, p9.fillRect(0, 0, aEM, aS.k), p9.fillRect(aEM + aCu, 0, j - aEM - aCu, aS.k), p9.fillStyle = jR < 1 / 3 ? "rgba(" + Math.floor(3 * jR * 130) + ",130,0,0.85)" : jR < 2 / 3 ?
				"rgba(130," + (130 - Math.floor(3 * (jR - 1 / 3) * 130)) + ",0,0.85)" : "rgba(130,0," + Math.floor(3 * (jR - 2 / 3) * 130) + ",0.85)", p9.fillRect(aEM, 0, aCu, aS.k), p9.fillStyle = bE.qa, p9.fillStyle = __fx.utils.lineColor(bE.qa),
				__fx.utils.smoothFrame(p9, j, aS.k));
		rounded || (p9.fillRect(0, 0, j, 1), p9.fillRect(0, aS.k - 1, j, 1), p9.fillRect(0, 0, 1, aS.k)), p9.fillRect(aEM, 0, 1, aS.k), p9.fillRect(aEM + aCu, 0, 1, aS.k), p9.fillRect(j - aEM, 0, 1, aS.k), rounded || p9.fillRect(j - 1, 0, 1, aS.k),
			p9.fillStyle = bE.qa, p9.fillRect(Math.floor(.25 * aS.k) + aET, Math.floor((aS.k - aES) / 2), aS.k - 2 * aET, aES), p9.fillRect(Math.floor(j - 1.25 * aS.k) + aET, Math.floor((aS.k - aES) / 2), aS.k - 2 * aET - aET % 2, aES), p9.fillRect(
				Math.floor(j - 1.25 * aS.k) + Math.floor((aS.k - aES) / 2), aET, aES, aS.k - 2 * aET - aET % 2), a99 = bD.h7.jQ(aE.fV, aS.iH()), p9.fillText(bD.pi.a3z(a99) + " (" + bD.pi.a92(100 * jR, +(jR < .1)) + ")", Math.floor(.5 * j), yQ)
	}
	this.setAbsolutePercentage = function(newPercentage) {
		jR = newPercentage;
	};
	__fx.keybindFunctions.setAbsolute = this.setAbsolutePercentage;
	__fx.keybindFunctions.setRelative = (arg1) => aS.a6v(arg1);

	function aEY(a7H) {
		return !(1 < a7H && 1 === jR || (1 < a7H && a7H * jR - jR < 1 / 1024 ? a7H = (jR + 1 / 1024) / jR : a7H < 1 && jR - a7H * jR < 1 / 1024 && (a7H = (jR - 1 / 1024) / jR), jR = bO.j0(jR * a7H, 1 / 1024, 1), aEP(), 0))
	}

	function aEZ(mO) {
		return jR !== (jR = bO.j0((mO - fs - aEM) / (j - 2 * aEM), 1 / 1024, 1)) && (aEP(), !0)
	}
	__fx.keybindFunctions.repaintAttackPercentageBar = function() {
		aEP(), bi.e2 = !0
	}, this.fu = 0, this.i0 = !1, this.dv = function() {
		ib = !aE.iB && !aE.hu && !aE.hv, aCh = !1, jR = __fx.settings.startingPercentageEnabled ? (__fx.settings.startingPercentage || 50) / 100 : (bm.buffer.data[182].value + 1) / 1024, a99 = 0, this.i0 = !1, this.resize()
	}, this.resize = function() {
		a1.a2.j1() && i.j < .8 * i.k ? (this.k = Math.floor(.066 * i.j2), j = i.j - 4 * bf.gap - this.k) : (j = Math.floor((a1.a2.j1() ? .65 : .389) * i.j2), j += 12 - j % 12, this.k = Math.floor(j / 12)), aEM = Math.floor(3 * this.k / 2), aAn =
			bD.tp.vs(1, Math.floor(.5 * this.k)), (canvas = document.createElement("canvas")).width = j, __fx.mobileKeybinds.setSize(j, this.k, zr), canvas.height = this.k, (p9 = canvas.getContext("2d", {
				alpha: !0
			})).font = aAn, bD.tp.textBaseline(p9, 1), bD.tp.textAlign(p9, 1), this.aEO(), aEP()
	}, this.aEO = function() {
		fs = a1.a2.j1() && i.j < .8 * i.k ? this.k + 3 * bf.gap : Math.floor((i.j - j) / 2), this.fu = i.k - this.k - bn.aA6() * bf.gap
	}, this.nX = function() {
		aCh && (aCh = !1, aEP())
	}, this.ib = function() {
		return !(!ib || aN.hw && fs < Math.floor(bf.gap + 5.5 * this.k))
	}, this.aBR = function(aEU) {
		return !!this.ib() && fs + j > i.j - aEU - bf.gap
	}, this.a9G = function() {
		ib = !aE.hu && !aE.hv
	}, this.a4v = function() {
		ib = !1
	}, this.iH = function() {
		return bO.j0(Math.floor(1024 * jR + .5) - 1, 0, 1023)
	}, this.a6s = function(mO, mP) {
		return this.ib() && fs < mO && mO < fs + j && mP > this.fu
	}, this.hz = function(mO, mP) {
		if (!this.ib()) return !1;
		if (!(__fx.settings.keybindButtons && mP > this.fu - Math.floor(bf.gap / 4) - this.k && mP < this.fu - Math.floor(bf.gap / 4) && __fx.mobileKeybinds.click(mO - fs))) {
			if (!aS.a6s(mO, mP)) return !1;
			aT.oH = !1, ! function(vc, mO, mP) {
				if (function(mO, mP) {
						return fs < mO && mO < fs + aEM && mP > aS.fu
					}(mO, mP)) return aEY(aEN);
				if (function(mO, mP) {
						return fs + j - aEM < mO && mO < fs + j && mP > aS.fu
					}(mO, mP)) return aEY(1 / aEN);
				return vc.i0 = !0, aEZ(mO)
			}(this, mO, mP) || (bi.e2 = !0)
		}
		return !0
	}, this.a6v = function(oO) {
		0 !== aE.a4k && this.ib() && aEY(oO) && (bi.e2 = !0)
	}, this.a6R = function(deltaY) {
		var oO;
		return !(0 === deltaY || !this.ib()) && aEY(oO = 0 < deltaY ? (oO = 400 / (400 + deltaY)) < aEN ? aEN : oO : 1 / aEN < (oO = (400 - deltaY) / 400) ? 1 / aEN : oO)
	}, this.a6O = function(mO) {
		return !!this.i0 && aEZ(mO)
	}, this.a6o = function() {
		this.i0 = !1
	}, this.eq = function() {
		this.ib() && a99 !== bD.h7.jQ(aE.fV, this.iH()) && (aCh = !0)
	}, this.zq = function() {
		this.ib() && (zr.drawImage(canvas, fs, this.fu), __fx.settings.keybindButtons) && __fx.mobileKeybinds.draw(zr, fs, this.fu)
	}
}

function dB() {
	var canvas, p9, rect, font, aEa = 0,
		aEb = !1,
		aEc = [10, 5, 3, 2, 1.5, 1, .75, .5, .25],
		aEd = 5;

	function aEk() {
		if (aEb) {
			var aC, fl = aEc.length,
				yQ = Math.floor(.5 * rect.k),
				k = fl * yQ,
				fs = Math.floor(Math.floor(rect.fs) + .3 * rect.j - .5),
				fu = Math.floor(Math.floor(rect.fu) - k),
				j = Math.floor(.4 * rect.j + 2.5);
			for (zr.fillStyle = bE.qW, zr.fillRect(fs, fu, j, k), zr.fillStyle = bE.qz, zr.fillRect(fs, fu + aEd * yQ, j, yQ), zr.fillStyle = bE.qa, zr.fillRect(fs, fu, 2, k), zr.fillRect(fs, fu, j, 2), zr.fillRect(fs + j - 2, fu, 2, k), aC = 1; aC <
				fl; aC++) zr.fillRect(fs, fu + aC * yQ, j, 2);
			for (zr.fillStyle = bE.qa, bD.tp.textAlign(zr, 1), bD.tp.textBaseline(zr, 1), zr.font = bD.tp.vs(0, .6 * yQ), fs += .5 * j, aC = 0; aC < fl; aC++) zr.fillText(aEs(aC), fs, fu + (aC + .6) * yQ)
		}
		zr.drawImage(canvas, Math.floor(rect.fs), Math.floor(rect.fu))
	}

	function nY(vc) {
		var fs, oC, oD, yQ;
		p9.clearRect(0, 0, Math.floor(rect.j), Math.floor(rect.k)), p9.fillStyle = bE.qW, p9.fillRect(0, 0, Math.floor(rect.j), Math.floor(rect.k)), aE.oF && (p9.fillStyle = bE.qz, p9.fillRect(0, 0, Math.floor(.3 * rect.j), Math.floor(rect.k))), p9
			.fillStyle = bE.qa, p9.fillText("Hide UI", .15 * rect.j, .5 * rect.k), p9.fillRect(Math.floor(.3 * rect.j - .5), 0, 2, Math.floor(rect.k)), fs = .5 * rect.j, p9.fillText("Replay Speed", fs, .31 * rect.k), p9.fillText(aEs(aEd), fs, .69 *
				rect.k), p9.fillRect(Math.floor(.7 * rect.j - .5), 0, 2, Math.floor(rect.k)), vc.a9q ? (fs = Math.floor(.02 * rect.j), vc = Math.floor(.025 * rect.j), oC = Math.floor(.85 * rect.j - fs - .5 * vc), oD = Math.floor(.25 * rect.k), yQ =
				Math.floor(rect.k) - 2 * oD, p9.fillRect(oC, oD, fs, yQ), p9.fillRect(oC + fs + vc, oD, fs, yQ)) : function() {
				var j = Math.floor(.46 * rect.k),
					k = Math.floor(.23 * rect.k),
					fs = Math.floor(.85 * rect.j - .5 * j + j / 12),
					fu = Math.floor(.5 * rect.k - k);
				p9.beginPath(), p9.moveTo(fs, fu), p9.lineTo(fs + j, fu + k), p9.lineTo(fs, fu + (k << 1)), p9.fill()
			}(), p9.fillRect(0, 0, Math.floor(rect.j), 2), p9.fillRect(0, 0, 2, Math.floor(rect.k)), p9.fillRect(0, Math.floor(rect.k) - 2, Math.floor(rect.j), 2), p9.fillRect(Math.floor(rect.j - 2), 0, 2, Math.floor(rect.k))
	}

	function aEs(aC) {
		return 5 === aC ? "Normal" : "" + aEc[aC]
	}
	this.a9q = !1, this.dv = function() {
		aE.hu && (aEd = 5, this.a9q = !1, aEb = !1, rect = new us([.3, .3 / 6], [.5, 1]), this.resize())
	}, this.aEe = function() {
		return aEc[aEd]
	}, this.a2o = function() {
		return rect.fu
	}, __fx.replay.controls = {
		fxIsPlaying: () => this.a9q,
		fxGetSpeedIndex: () => aEd,
		fxSetSpeedIndex: index => {
			aEd = index, this.resize()
		},
		fxGetPanelTop: () => rect && rect.fu
	}, this.aBR = function(aEU) {
		return !!aE.hu && rect.fs + rect.j > i.j - aEU - bf.gap
	}, this.resize = function() {
		aE.hu && (rect.resize(), rect.fu -= (bn.aA6() - 1) * bf.gap, font = bD.tp.vs(0, .3 * rect.k), (canvas = document.createElement("canvas")).width = Math.floor(rect.j), canvas.height = Math.floor(rect.k), (p9 = canvas.getContext("2d", {
			alpha: !0
		})).font = font, bD.tp.textAlign(p9, 1), bD.tp.textBaseline(p9, 1), nY(this))
	}, this.a6y = function(aEf) {
		0 === aE.a4k || u.ib() || aEf !== aE.oF && (aE.oF = aEf, bk.resize(), bi.e2 = !0, aE.hu) && (aEa = bi.el + 2e3, nY(this))
	}, this.hz = function(fs, fu) {
		if (!aE.hu) return !1;
		if (fs < rect.fs || fu < rect.fu || fs > rect.fs + rect.j) return aEb && function(vc, fs, fu) {
			var fl = aEc.length,
				yQ = Math.floor(.5 * rect.k),
				k = fl * yQ,
				oC = Math.floor(Math.floor(rect.fs) + .3 * rect.j - .5),
				k = Math.floor(Math.floor(rect.fu) - k),
				j = Math.floor(.4 * rect.j + 2.5);
			return aEb = !1, bi.e2 = !0, fs < oC || oC + j < fs || fu < k || (aEd = aEj(0, Math.floor((fu - k) / yQ), fl - 1), nY(vc)), !0
		}(this, fs, fu);
		if ((fs -= rect.fs) < .3 * rect.j) aEb = !1, this.a6y(!aE.oF);
		else {
			if (fs < .7 * rect.j) return aEb = !aEb, bi.e2 = !0;
			this.a70(!1)
		}
		return !0
	}, __fx.replay.togglePlayPause = () => this.a70(!0), this.a70 = function(aEh) {
		2 === aE.a4k ? (this.a6y(!1), u.v(3)) : (aEb = !1, this.a9q = !this.a9q, this.a9q ? (aN.hw && aN.a6z(), a1.a2.setState(1)) : aEh || aN.aAu(), bi.e2 = !0, nY(this))
	}, this.aEi = function() {
		this.a9q = !1, aN.aAu(), bi.e2 = !0, nY(this)
	}, this.a6h = function(fs, fu) {
		return !!aE.oF && (0 <= aN.hz(fs, fu) || (aE.hu ? ((bi.el > aEa || !this.hz(fs, fu)) && aT.hz(fs, fu), bi.e2 = !0, aEa = bi.el + 2e3) : aT.hz(fs, fu)), !0)
	}, this.eq = function() {
		aE.hu && aE.oF && bi.el > aEa - 1e3 && bi.el < aEa && (bi.e2 = !0)
	}, this.a4y = function() {
		aE.hu && (this.a9q = !1, bi.e2 = !0, nY(this))
	}, this.zq = function() {
		if (aE.hu) {
			if (aE.oF) {
				if (bi.el > aEa) return;
				if (bi.el > aEa - 1e3) return zr.globalAlpha = aEj(0, (1e3 - (bi.el - (aEa - 1e3))) / 1e3, 1), aEk(), void(zr.globalAlpha = 1)
			}
			aEk()
		}
	}
}

function cS() {
	var aEt, aEu, j, fs, fu, aEv, aEw;
	this.dv = function() {
		aEt = new Array(2), aEu = new Array(2), this.oH = !1, aEw = aEv = jT = jS = 0, j3 = 1, this.resize()
	}, this.resize = function() {
		j = (j = Math.floor((a1.a2.j1() ? .072 : .0502) * i.j2)) < 8 ? 8 : j;
		for (var aC = 1; 0 <= aC; aC--) aEt[aC] = document.createElement("canvas"), aEt[aC].width = j, aEt[aC].height = j, aEu[aC] = aEt[aC].getContext("2d", {
			alpha: !0
		});
		this.aEO(),
			function() {
				for (var aFD = Math.floor(1 + j / 20), aC = 1; 0 <= aC; aC--) aEu[aC].clearRect(0, 0, j, j), aEu[aC].fillStyle = bE.qT, aEu[aC].beginPath(), aEu[aC].arc(j / 2, j / 2, j / 2 - aFD, 0, 2 * Math.PI), aEu[aC].fill(), aEu[aC]
					.lineWidth = aFD, aEu[aC].fillStyle = bE.qa, aEu[aC].strokeStyle = bE.qa, aEu[aC].strokeStyle = __fx.utils.lineColor(bE.qa), aEu[aC].beginPath(), aEu[aC].arc(j / 2, j / 2, j / 2 - aFD, 0, 2 * Math.PI), aEu[aC].stroke(), a2u(
						aEu[aC], 0, 0, j, aFD, .3, 0 === aC)
			}()
	}, this.a2n = function() {
		return -jS / j3
	}, this.a2o = function() {
		return -jT / j3
	}, this.oR = function(aF0, j8) {
		jS = j3 * aF0 - j8
	}, this.oS = function(aF1, j9) {
		jT = j3 * aF1 - j9
	}, this.hz = function(aEz, aBS) {
		return aE.oF || ! function(aEz, aBS) {
			return Math.pow(aEz - (fs + j / 2), 2) + Math.pow(aBS - (fu + j / 2), 2) < j * j / 4 || Math.pow(aEz - (fs + j / 2), 2) + Math.pow(aBS - (fu + 2 * j), 2) < j * j / 4
		}(aEz, aBS) || bm.buffer.data[8].value ? (aI.oU() && (this.oH = !0, aEv = aEz, aEw = aBS), !1) : aBS < fu + 1.25 * j ? this.a6R(Math.floor(i.j / 2), Math.floor(i.k / 2), -200) : this.a6R(Math.floor(i.j / 2), Math.floor(i.k / 2), 200)
	}, this.a6O = function(aEz, aBS) {
		var aF2, aF3, jB, jE;
		return !aI.oU() || (aF2 = jS, aF3 = jT, jS += jB = aEv - aEz, jT += jE = aEw - aBS, ag.a6O(jB, jE), this.aF4(), aEv = aEz, aEw = aBS, aF2 !== jS) || aF3 !== jT
	}, this.a6R = function(mO, mP, deltaY) {
		var oO;
		if (aI.oU()) {
			if (0 < deltaY) oO = (oO = 500 / (500 + deltaY)) < .5 ? .5 : oO;
			else {
				if (!(deltaY < 0)) return !1;
				oO = 2 < (oO = (500 - deltaY) / 500) ? 2 : oO
			}
			this.aF5(mO, mP, oO), bi.e2 = !0
		}
		return !0
	}, this.aF5 = function(fs, fu, fP) {
		var a7H;
		fP = a7H = (a7H = 1024 < (a7H = fP) * j3 ? 1024 / j3 : a7H) * j3 < .125 ? .125 / j3 : a7H, ag.zoom(fP, fs, fu),
			function(a7H, mO, mP) {
				j3 *= a7H, jS = (jS + mO) * a7H - mO, jT = (jT + mP) * a7H - mP, aT.aF4()
			}(fP, fs, fu)
	}, this.aF4 = function() {
		var aF8 = i.j / 16,
			aF9 = 0,
			aFA = i.k / 16,
			aFB = 0;
		jS < -i.j + aF8 && (aF9 = -i.j + aF8 - jS), jS > j3 * bV.fw - aF8 && (aF9 = j3 * bV.fw - aF8 - jS), jT < -i.k + aFA && (aFB = -i.k + aFA - jT), jT > j3 * bV.fx - aFA && (aFB = j3 * bV.fx - aFA - jT), jS += aF9, jT += aFB, bd.oT(), ag.aFC(
			aF9, aFB)
	}, this.aEO = function() {
		fs = i.j - j - bf.gap, fu = Math.floor(i.k / 2 - 1.25 * j)
	}, this.zq = function() {
		bm.buffer.data[8].value || (zr.drawImage(aEt[0], fs, fu), zr.drawImage(aEt[1], fs, Math.floor(fu + 3 * j / 2)))
	}
}

function cT() {
	var h, aFE, aFF, aFG, gap, aFH, aFI, aFJ, aFK, aFL, aAn, aFM, hq, aFN, aCu, aFO, aFP;

	function aFT() {
		aFG = Math.floor(.2 * (a1.a2.j1() ? .07 : .035) * i.j2), aFG = aBP(a1.a2.j1() ? 3 : 1, aFG);
		var aFW = i.j / (h.length + gap);
		aFG = aFG < aFW ? aFW : aFG, aCu = Math.floor((1 - gap) * aFG), aFE = 0, aFX()
	}

	function aFX() {
		aFE = (aFE = aFE < -20 ? -20 : aFE) > (h.length - 15) * aFG ? (h.length - 15) * aFG : aFE, aFI = Math.floor(aFE / aFG), aFJ = (aFJ = aFI + Math.floor(i.j / aFG)) > h.length - 1 ? h.length - 1 : aFJ, aFI = (aFI = aFJ < aFI ? aFJ : aFI) < 0 ?
			0 : aFI;
		var m4 = aFJ;
		aFH = aFF / h[m4];
		for (var aC = aFJ - 1; aFI <= aC; aC--) h[aC] > h[m4] && (m4 = aC, aFH = aFF / Math.pow(h[aC], aFN))
	}

	function aFa(fs) {
		fs = Math.floor((aFE + i.j - fs - gap * aFG) / aFG);
		return (fs = fs < -1 ? -1 : -1 === fs ? 0 : fs > h.length - 1 ? -1 : fs) !== aFK && (aFK = fs, -1 === aFO && 0 === aFK && aU.aFQ && (aFO = setInterval(aFb, 100)), 1)
	}

	function aFc(aC) {
		var aFe = Math.floor(aFH * Math.pow(h[aC], aFN));
		zr.fillRect(aFE + i.j - (aC + 1) * aFG, i.k - aFe, aCu, aFe)
	}

	function aFb() {
		var hJ;
		0 !== (aFK = 8 === ab.a61() ? -1 : aFK) ? (aFP = (new Date).getTime(), clearInterval(aFO), aFO = -1) : (hJ = h[1] / 864e3, -1 !== aFP && (hJ += ((new Date).getTime() - aFP) * h[1] / 864e5, aFP = -1), 0 < hJ && (h[0] += Math.floor(hJ), bi
			.e2 = !0))
	}
	this.aFQ = !1, this.dv = function() {
		aFP = aFO = -1, aFK = -(aFN = 1), this.aFR = !1, hq = 0, aFM = new Date, aFE = 0, gap = .3, h = [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5], this.resize()
	}, this.resize = function() {
		aFF = Math.floor(.15 * i.k), aFL = (aFL = Math.floor((a1.a2.j1() ? .018 : .0137) * i.j2)) < 2 ? 2 : aFL, aAn = bD.tp.vs(1, aFL), aFT()
	}, this.aFU = function(aFV) {
		var aC;
		for (this.aFQ = !0, aC = 0; aC < aFV.length; aC++) h.unshift(aFV[aC]);
		aFT(), bi.e2 = !0
	}, this.aFY = function() {
		aFX()
	}, this.a6O = function(fs, fu) {
		fu > i.k - .6 * aFF ? this.aFR ? fs !== hq && (aFE += fs - hq, hq = fs, aFX(), aFa(fs), this.aFR = -1 !== aFK, bi.e2 = !0) : aFa(fs) && (bi.e2 = !0) : this.reset()
	}, this.reset = function() {
		-1 !== aFK && (this.aFR = !1, aFK = -1, bi.e2 = !0)
	}, this.a6R = function(fs, deltaY) {
		-1 !== aFK && (aFE += Math.floor(deltaY), aFX(), aFa(fs), bi.e2 = !0)
	}, this.hz = function(fs, fu) {
		this.a6O(fs, fu), -1 !== aFK && (hq = fs, this.aFR = !0)
	}, this.a6n = function() {
		-1 !== aFK && (this.aFR = !1)
	}, this.zq = function() {
		zr.fillStyle = bE.qd;
		for (var aFf, month, em, wY, aFi, aFj, oD, aFk, aFl, aC = aFJ; aFI <= aC; aC--) aFc(aC);
		this.aFQ && 0 === aFI && (zr.fillStyle = bE.rC, aFc(0)), -1 !== aFK && (zr.fillStyle = bE.qc, aFc(aFK)), -1 !== aFK && (zr.font = aAn, bD.tp.textBaseline(zr, 2), (em = new Date).setTime(aFM.getTime() - 1e3 * aFK * 60 * 60 * 24), month =
			"month", aFf = "day", "undefined" != typeof Intl && (month = new Intl.DateTimeFormat("en-US", {
				month: "long"
			}).format(em), aFf = new Intl.DateTimeFormat("en-US", {
				weekday: "long"
			}).format(em)), aFf = aFf + ", " + em.getUTCDate() + " " + month + " " + em.getFullYear(), month = 1 === h[aFK] ? L(128) : L(129), month = bD.pi.a3z(h[aFK]) + " " + month, em = Math.floor(zr.measureText(aFf).width), wY = Math
			.floor(zr.measureText(month).width), aFi = Math.floor(.5 * (em + aFL)), aFj = (aFj = aFE + i.j - (aFK + 1) * aFG) < aFi ? aFi : aFj > i.j - aFi ? i.j - aFi : aFj, oD = i.k - Math.floor(aFH * Math.pow(h[aFK], aFN)), aFk = Math
			.floor(1.1 * aFL), aFl = oD > i.k - aFk ? i.k - aFk : oD, zr.fillStyle = bE.qX, zr.fillRect(i.j - wY - aFL, aFl - aFk, wY + aFL, aFk), zr.fillRect(aFj - aFi, i.k - aFk, em + aFL, aFk), zr.fillStyle = bE.qa, bD.tp.textAlign(zr, 2),
			zr.fillText(month, Math.floor(i.j - .5 * aFL), aFl), bD.tp.textAlign(zr, 1), zr.fillText(aFf, aFj, i.k), zr.strokeStyle = bE.qe, zr.lineWidth = 1, zr.beginPath(), zr.moveTo(0, oD), zr.lineTo(i.j, oD), zr.closePath(), zr.stroke())
	}
}

function cU() {
	var aAn, j, fu, aFm, aFn, aFo, canvas, p9, aCh, tK, aFp, aFq, aFr, aFs;
	this.fs = 0, this.k = 0, this.dv = function() {
		aFo = aE.a9P, aFq = "rgba(0,100,0,0.8)", aFr = "rgba(150,0,0,0.8)", aCh = aFp = !0, tK = ah.hn[aE.fV], this.resize()
	}, this.resize = function() {
		j = Math.floor((a1.a2.j1() ? .305 : .24) * i.j2), this.k = Math.floor(.5 + .13 * j), j = Math.floor(6 * this.k), aAn = bD.tp.vs(1, Math.floor(.8 * this.k)), aFn = bD.tp.vs(1, Math.floor(.45 * this.k)), aFs = Math.floor(.5 * this.k), bV
			.aCZ.font = aAn, fu = bf.gap, aFm = Math.floor(1 + .13 * this.k), (canvas = document.createElement("canvas")).width = j, canvas.height = this.k, p9 = canvas.getContext("2d", {
				alpha: !0
			}), bD.tp.textBaseline(p9, 1), bD.tp.textAlign(p9, 1), this.aFt()
	}, this.aDJ = function() {
		return a1.a2.j1() && i.j < 1.2 * i.k
	}, this.aEO = function() {
		this.aDJ() ? this.fs = i.j - j - bf.gap : this.fs = Math.floor(aW.aFu() + (i.j - aW.aFu() - aX.j - j) / 2 - .5 * bf.gap)
	}, this.nX = function() {
		aCh && (aCh = !1, this.aFt())
	}, this.aFt = function() {
		p9.font = aAn, p9.clearRect(0, 0, j, this.k), p9.fillStyle = aFp ? aFq : aFr, p9.fillRect(0, 0, j, this.k), p9.fillStyle = bE.qc;
		var ev = this.aFv(),
			aFx = (this.aFw(), p9.fillStyle = ah.hn[aE.fV] >= af.kp(aE.fV) ? bE.r9 : bE.qa, bD.pi.a3z(tK)),
			aFx = (p9.fillText(aFx, Math.floor(j / 2), aFs), p9.measureText(aFx).width),
			aFy = (p9.font = aFn, p9.fillStyle = 9 === ev ? bE.ro : bE.qa, af.aFz),
			aG0 = "+" + aFy,
			wY = p9.measureText(aG0).width,
			aG1 = Math.floor(this.k / 12),
			aFx = .5 * (j + aFx) + aG1;
		(aFx + wY + aFm <= j || 1e3 <= aFy && (aG0 = "+" + Math.floor(aFy / 1e3) + "K", aFx + (wY = p9.measureText(aG0).width) + aFm <= j)) && p9.fillText(aG0, Math.floor(aFx + .5 * wY), Math.floor(.3 * this.k)), __fx.settings
			.displayTickNumber && p9.fillText(9 - ev, Math.floor(2 * aFm + aG1), Math.floor(.3 * this.k)), p9.fillStyle = bE.qa, __fx.utils.smoothFrame(p9, j, this.k, 1, 0, 0, this.k / 12) || (p9.fillRect(0, 0, j, 1), p9.fillRect(0, 0, 1, this
				.k), p9.fillRect(0, this.k - 1, j, 1), p9.fillRect(j - 1, 0, 1, this.k))
	}, this.aFv = function() {
		var ev = bi.l6() % 100,
			a1p = (ev = 9 - bO.gC(ev -= ev % 10, 10), Math.floor(ev * (this.k - aFm) / 9));
		return p9.fillRect(0, a1p, aFm, this.k - a1p), p9.fillRect(j - aFm, a1p, aFm, this.k - a1p), ev
	}, this.aFw = function() {
		p9.fillRect(aFm, this.k - aFm, Math.floor((j - 2 * aFm) * ah.hn[aE.fV] / aFo), aFm)
	}, this.eq = function() {
		var hJ = aE.fV;
		bD.h7.hy(hJ) && (hJ = ah.hn[hJ] - ah.a8S[hJ], tK !== hJ ? (aFo = aBP(hJ, aFo), aFp = tK < hJ && 10 <= hJ, tK = hJ, aCh = !0) : bi.l6() % 10 == 9 && (aCh = !0))
	}, this.zq = function() {
		0 === ah.nl[aE.fV] || aE.iB || 2 === ah.a8J[aE.fV] || zr.drawImage(canvas, this.fs, fu)
	}
}

function cV() {
	var aG2, aG3, aG4, aG5, aG6, aG7, aG8, aG9, aGA, aGB, aGC, aGD, aGE, aGF, aGG, aGH, aGI, aGJ, aGK, aGL, aGM, aGN, position, aGO, aGP, aGQ, aGR, aGS, aGT = 1,
		aGU = 1,
		aGV = "";
	var leaderboardHasChanged = true;
	this.playerPos = aE.fV;
	__fx.leaderboardFilter.setUpdateFlag = () => leaderboardHasChanged = true;

	function updateFilteredLb() {
		if (!leaderboardHasChanged) return;
		__fx.leaderboardFilter.filteredLeaderboard = __fx.leaderboardFilter.playersToInclude
			.map(id => ku[id]).sort((a, b) => a - b);
		leaderboardHasChanged = false;
		this.playerPos = __fx.leaderboardFilter.filteredLeaderboard.indexOf(ku[aE.fV]);
	}

	function aGX() {
		aG8.clearRect(0, 0, aG2, aDY),
			aG8.fillStyle = aGS ? bE.rW : bE.rS,
			aG8.fillRect(0, 0, aG2, aGD),
			aG8.fillStyle = bE.qW,
			aG8.fillRect(0, aGD, aG2, aDY - aGD);
		if (__fx.leaderboardFilter.enabled) updateFilteredLb();
		if (__fx.leaderboardFilter.showingRivals && leaderboardHasChanged) {
			__fx.leaderboardFilter.computeRivals();
			leaderboardHasChanged = false;
		}
		if (__fx.leaderboardFilter.showingRivals) {
			let rivalsCount = __fx.leaderboardFilter.rivalsData.length;
			if (position !== 0 && position >= rivalsCount - aG6)
				position = (rivalsCount > aG6 ? rivalsCount : aG6) - aG6;
		}
		var playerPos = (__fx.leaderboardFilter.enabled ?
			this.playerPos :
			ku[aE.fV]
		);
		if (__fx.leaderboardFilter.hoveringOverTabs) aGN = -1;
		if (__fx.leaderboardFilter.enabled && aGN >= __fx.leaderboardFilter.filteredLeaderboard.length) aGN = -1;
		if (__fx.leaderboardFilter.showingRivals && aGN + position >= __fx.leaderboardFilter.rivalsData.length) aGN = -1;
		(__fx.leaderboardFilter.showingRivals ?
			(function() {
				var ownClanIndex = __fx.leaderboardFilter.getOwnClanIndex();
				if (ownClanIndex >= position && ownClanIndex < position + aG6) aGZ(ownClanIndex - position, bE.qz);
			})() :
			(playerPos >= position && aGZ(playerPos - position, bE.qz),
				0 !== ku[aE.fV] && 0 === position && aGZ(0, bE.rf))
		),
		-1 !== aGN && aGZ(aGN, bE.qb),
			aG8.fillStyle = bE.qW,
			//console.log("drawing", aGN),
			aG8.clearRect(0, aDY - __fx.leaderboardFilter.tabBarOffset, aG2, __fx.leaderboardFilter.tabBarOffset);
		aG8.fillRect(0, aDY - __fx.leaderboardFilter.tabBarOffset, aG2, __fx.leaderboardFilter.tabBarOffset);
		aG8.fillStyle = __fx.utils.lineColor(bE.qa),
			aG8.fillRect(0, aGD, aG2, 1),
			aG8.fillRect(0, aDY - __fx.leaderboardFilter.tabBarOffset, aG2, 1),
			__fx.leaderboardFilter.drawTabs(aG8, aG2, aDY - __fx.leaderboardFilter.tabBarOffset, bE.qz),
			__fx.utils.smoothFrame(aG8, aG2, aDY, bf.a3g) || (
				aG8.fillRect(0, 0, aG2, bf.a3g),
				aG8.fillRect(0, 0, bf.a3g, aDY),
				aG8.fillRect(aG2 - bf.a3g, 0, bf.a3g, aDY),
				aG8.fillRect(0, aDY - bf.a3g, aG2, bf.a3g)),
			aG8.fillStyle = bE.qa, aG8.font = aG3, bD.tp.textBaseline(aG8, 1), bD.tp.textAlign(aG8, 1), aG8.fillText(aGV, Math.floor((aG2 + aGD - 22) / 2), Math.floor(aGB + aG4 / 2));
		__fx.playerList.drawButton(aG8, 12, 12, aGD - 22);
		var g4, hK = playerPos < position + aG6 - 1 ? 1 : 2;
		if (__fx.leaderboardFilter.showingRivals) hK = 1;

		if (__fx.leaderboardFilter.showingRivals) {
			var rivalsRestore = [];
			try {
				for (var rivalsRow = 0; rivalsRow < aG6; rivalsRow++) {
					var rivalsEntry = __fx.leaderboardFilter.rivalsData[rivalsRow + position];
					if (rivalsEntry === undefined) break;
					var repId = rivalsEntry.representativeId;
					rivalsRestore.push([repId, ah.hZ[repId], ah.a3B[repId], ah.a8J[repId]]);
					ah.hZ[repId] = rivalsEntry.territory;
					ah.a3B[repId] = "[" + rivalsEntry.clan + "]";
					ah.a8J[repId] = 0;
				}
				for (aG8.font = aG5, bD.tp.textAlign(aG8, 0), g4 = aG6 - hK; 0 <= g4; g4--) {
					const rivalsEntryLeft = __fx.leaderboardFilter.rivalsData[g4 + position];
					if (rivalsEntryLeft !== undefined)
						aGa(rivalsEntryLeft.representativeId), aGb(g4, g4 + position, rivalsEntryLeft.representativeId);
				}
				for (bD.tp.textAlign(aG8, 2), g4 = aG6 - hK; 0 <= g4; g4--) {
					const rivalsEntryRight = __fx.leaderboardFilter.rivalsData[g4 + position];
					if (rivalsEntryRight !== undefined)
						aGa(rivalsEntryRight.representativeId), aGc(g4, rivalsEntryRight.representativeId);
				}
			} finally {
				rivalsRestore.forEach(function(entry) {
					ah.hZ[entry[0]] = entry[1];
					ah.a3B[entry[0]] = entry[2];
					ah.a8J[entry[0]] = entry[3];
				});
			}
		} else if (__fx.leaderboardFilter.enabled) {
			let result = __fx.leaderboardFilter.filteredLeaderboard;
			if (position !== 0 && position >= result.length - aG6)
				position = (result.length > aG6 ? result.length : aG6) - aG6;
			//if (position >= result.length) position = result.length - 1;
			for (aG8.font = aG5, bD.tp.textAlign(aG8, 0), g4 = aG6 - hK; 0 <= g4; g4--) {
				const pos = result[g4 + position];
				if (pos !== undefined)
					aGa(mk[pos]), aGb(g4, pos, mk[pos]);
			}
			for (bD.tp.textAlign(aG8, 2), g4 = aG6 - hK; 0 <= g4; g4--) {
				const pos = result[g4 + position];
				if (pos !== undefined)
					aGa(mk[pos]), aGc(g4, mk[pos]);
			}
		} else {
			for (aG8.font = aG5, bD.tp.textAlign(aG8, 0), g4 = aG6 - hK; 0 <= g4; g4--)
				aGa(mk[g4 + position]), aGb(g4, g4 + position, mk[g4 + position]);
			for (bD.tp.textAlign(aG8, 2), g4 = aG6 - hK; 0 <= g4; g4--)
				aGa(mk[g4 + position]), aGc(g4, mk[g4 + position]);
		}!__fx.leaderboardFilter.showingRivals && 2 == hK && (aGa(aE.fV), bD.tp.textAlign(aG8, 0), aGb(aG6 - 1, ku[aE.fV], aE.fV), bD.tp.textAlign(aG8, 2), aGc(aG6 - 1, aE.fV)), 0 === position && (hK = .7 * aGE / ac.get(4).height, aG8.setTransform(
			hK, 0, 0, hK, Math.floor(aGF + .58 * aGE + .5 * hK * ac.get(4).width), Math.floor(aGB + aG4 + .4 * aGE)), aG8.imageSmoothingEnabled = !0, aG8.drawImage(ac.get(4), -Math.floor(ac.get(4).width / 2), -Math.floor(ac.get(4).height /
			2)), aG8.setTransform(1, 0, 0, 1, 0, 0))
	}

	function aGa(player) {
		aE.il && (aG8.fillStyle = bj.aGe[bj.aGf[player]])
	}

	function aGZ(aC, aGg) {
		aG8.fillStyle = aGg, aC = aG6 - 1 < aC ? aG6 - 1 : aC;
		aGg = Math.floor((aC === aG6 - 1 ? 2 : 0 === aC ? 1.15 : 1) * aGE), aGg = aC === aG6 - 2 ? Math.floor(aGD + 9.15 * aGE) - Math.floor(aGD + 8.15 * aGE) : aGg;
		aG8.fillRect(0, Math.floor(aGD + (aC + (0 === aC ? 0 : .15)) * aGE), aG2, aGg)
	}

	function aGb(a0v, a8f, aC) {
		aG8.fillText(aGJ[a8f], aGF, Math.floor(aGB + aG4 + (a0v + .5) * aGE)), 1 === ah.a8J[aC] && (aG8.font = "italic " + aG5);
		a8f = Math.floor(aGB + aG4 + (a0v + .5) * aGE);
		aG8.fillText(ah.a3B[aC], aGG, a8f), 0 !== ah.a8J[aC] && (aG8.font = aG5), aC < aE.l9 && 2 !== ah.a8J[aC] || aG8.fillRect(aGG, a8f + .35 * aGT, aGI[aC], Math.max(1, .1 * aGT))
	}

	function aGc(a0v, aC) {
		aG8.fillText(ah.hZ[aC], aGH, Math.floor(aGB + aG4 + (a0v + .5) * aGE))
	}
	this.dv = function() {
		var aC;
		for (u.z.wL[0] = 0, aGR = aGQ = aGO = 0, aGS = aGP = !1, aGN = -1, aG6 = a1.a2.j1() ? 6 : 10, aGU = (position = 0) === (aGU = bm.buffer.data[11].value) ? 10 : 1 === aGU ? 5 : 1, aGM = !1, aGK = new Uint16Array(aG6 + 1), aGL =
			new Uint32Array(aG6 + 1), aGA = aE.fi, mk = new Uint16Array(aGA), ku = new Uint16Array(aGA), aC = aGA - 1; 0 <= aC; aC--) mk[aC] = aC, ku[aC] = aC;
		this.resize(!0), aGI = new Uint16Array(aE.fi);
		var aGW = Math.floor(aG2 - aGG - aGF - aG9);
		for (aGJ = new Array(aE.fi), aG8.font = aG5, aC = aE.fi - 1; 0 <= aC; aC--) aGJ[aC] = aC + 1 + ".", ah.a3B[aC] = bD.p9.a7x(ah.a5Z[aC], aG5, aGW), aGI[aC] = Math.floor(aG8.measureText(ah.a3B[aC]).width);
		aGX()
	}, this.resize = function(dv) {
		if (aDY = a1.a2.j1() ? (aG2 = Math.floor(.335 * i.j2), Math.floor(aG6 * aG2 / 8)) : (aG2 = Math.floor(.27 * i.j2), Math.floor(aG6 * aG2 / 10)), aG2 = Math.floor(.97 * aG2), (aG7 = document.createElement("canvas")).width = aG2, aG7
			.height = aDY, aG8 = aG7.getContext("2d", {
				alpha: !0
			}), aGB = .025 * aG2, aG4 = .16 * aG2, aGC = 0 * aG2, aGD = Math.floor(.45 * aGB + aG4), aGE = (aDY - aG4 - 2 * aGB - aGC) / aG6,
			aG7.height = aDY += aGE, __fx.leaderboardFilter.tabBarOffset = Math.floor(aGE * 1.3), __fx.leaderboardFilter.verticalClickThreshold = aDY - __fx.leaderboardFilter.tabBarOffset, __fx.leaderboardFilter.windowWidth = aG2,
			aG3 = bD.tp.vs(1, Math.floor(.55 * aG4)), aGT = Math.floor((a1.a2.j1() ? .67 : .72) * aGE), aG5 = bD.tp.vs(0, aGT), aG8.font = aG5, aGF = Math.floor(.04 * aG2), aGG = Math.floor((a1.a2.j1() ? .195 : .18) * aG2), aG9 = Math.floor(aG8
				.measureText("00920600").width), aG8.font = aG3, aGH = aG2 - aGF, !dv) {
			aG8.font = aG5;
			for (var aC = aE.fi - 1; 0 <= aC; aC--) aGI[aC] = Math.floor(aG8.measureText(ah.a3B[aC]).width);
			aGX()
		}
		aGV = bD.p9.a7x(L(130), aG3, .96 * aG2)
	}, this.aFu = function() {
		return aG2
	}, this.nX = function(c3, aGY) {
		(aGY || aGM && (c3 || bi.l6() % aGU == 0)) && (aGM = !1, aGX())
	}, this.eq = function() {
		! function() {
			for (var g4 = aGA - 1; 0 <= g4; g4--) 0 === ah.nl[mk[g4]] && ! function(g4) {
				var aGo = mk[g4];
				aGA--;
				for (var aC = g4; aC < aGA; aC++) mk[aC] = mk[aC + 1], ku[mk[aC]] = aC;
				mk[aGA] = aGo, ku[mk[aGA]] = aGA
			}(g4)
		}();
		for (var aGm, oU = aGA - 1, g4 = 0; g4 < oU; g4++) ah.hZ[mk[g4]] < ah.hZ[mk[g4 + 1]] && (aGm = mk[g4], mk[g4] = mk[g4 + 1], mk[g4 + 1] = aGm, ku[mk[g4]] = g4, ku[mk[g4 + 1]] = g4 + 1);
		! function() {
			for (var em = aGM, hK = (aGM = !0, ku[aE.fV] >= aG6 - 1 ? aG6 - 2 : aG6 - 1), aC = hK; 0 <= aC; aC--)
				if (aGK[aC] !== mk[aC] || aGL[aC] !== ah.hZ[mk[aC]]) return;
			(hK != aG6 - 2 || aGK[aG6] === ku[aE.fV] && aGL[aG6] === ah.hZ[aE.fV]) && (aGM = em)
		}();
		for (var aC = aG6 - 1; 0 <= aC; aC--) aGK[aC] = mk[aC], aGL[aC] = ah.hZ[mk[aC]];
		aGK[aG6] = ku[aE.fV], aGL[aG6] = ah.hZ[aE.fV];
		leaderboardHasChanged = true;
	}, __fx.leaderboardFilter.scrollToTop = function() {
		position = 0
	}, this.hz = function(fs, fu) {
		if (a3f(fs, fu)) {
			if (__fx.utils.isPointInRectangle(fs, fu, bf.gap + 12, bf.gap + 12, aGD - 22, aGD - 22)) __fx.playerList.display(ah.a5Z);
			else {
				if (fu - bf.gap > __fx.leaderboardFilter.verticalClickThreshold) return __fx.leaderboardFilter.handleMouseDown(fs - bf.gap);
				fs = aGq(fu);
				0 <= fs ? (aGO = bi.el, aGP = !0, aGQ = aGR = fs, bM.a71() && (fs = aEj(-1, aGR, aG6), aGN !== (fs = fs === aG6 ? -1 : fs)) && (aGN = fs, aGX(), bi.e2 = !0)) : (aGS && (aGS = !1, aGX(), bi.e2 = !0), u.v(10, 0, new aGr({
					aGs: 1
				})))
			}
			return !0
		}
		return !1
	};
	var repaintLb = __fx.leaderboardFilter.repaintLeaderboard = function() {
		aGX(), bi.e2 = !0
	};

	function aGq(fu) {
		return (fu -= bf.gap + aGD) < 0 ? Math.floor(fu / aGE) - 1 : fu < (aG6 - 1) * aGE ? Math.floor(fu / aGE) : fu < aDY - aGD ? aG6 - 1 : (fu -= aDY - aGD, aG6 + Math.floor(fu / aGE))
	}

	function a3f(fs, fu) {
		return fs >= bf.gap && fs < bf.gap + aG2 && fu >= bf.gap && fu < bf.gap + aDY
	}
	this.a6O = function(fs, fu) {
		var em, aGp;
		if (__fx.utils.isPointInRectangle(fs, fu, bf.gap + 12, bf.gap + 12, aGD - 22, aGD - 22) ? !1 === __fx.playerList.hoveringOverButton && (__fx.playerList.hoveringOverButton = !0, repaintLb()) : !0 === __fx.playerList.hoveringOverButton && (
				__fx.playerList.hoveringOverButton = !1, repaintLb()), !__fx.leaderboardFilter.setHovering(__fx.utils.isPointInRectangle(fs, fu, bf.gap, bf.gap + __fx.leaderboardFilter.verticalClickThreshold, __fx.leaderboardFilter.windowWidth,
				__fx.leaderboardFilter.tabBarOffset), fs - bf.gap)) return aGp = aGq(fu), fs = a3f(fs, fu), fu = !(!(aGp < 0 && fs) || bM.a71()), aGP ? (em = position, (position = aEj(0, position += aGQ - aGp, aE.fi - aG6)) !== em ? (aGS = fu,
			aGp = aEj(-1, aGQ = aGp, aG6), aGN = aGp = aGp !== aG6 && fs ? aGp : -1, aGX(), bi.e2 = !0) : aGS !== fu && (aGS = fu, aGX(), bi.e2 = !0), !0) : (aGp = (aGp = aEj(-1, aGp, aG6)) === aG6 || !fs || bM.a71() ? -1 : aGp, (aGN !==
			aGp || aGS !== fu) && (aGN = aGp, aGS = fu, aGX(), bi.e2 = !0))
	}, this.a6n = function(fs, fu) {
		if (!aGP) return !1;
		aGP = !1;
		var aGp = aGq(fu);
		var isEmptySpace = false;
		return bM.a71() && -1 !== aGN && (aGN = -1, aGX(), bi.e2 = !0), bi.el - aGO < 350 && aGR === aGp && -1 !== (aGp = (aGp = aEj(-1, aGp, aG6)) !== aG6 && a3f(fs, fu) ? aGp : -1) && (fs = (__fx.leaderboardFilter.showingRivals ?
				(isEmptySpace = __fx.leaderboardFilter.rivalsData[aGp + position] === undefined, __fx.leaderboardFilter.rivalsData[aGp + position]?.representativeId ?? aE.fV) :
				__fx.leaderboardFilter.enabled ? (updateFilteredLb(), mk[__fx.leaderboardFilter.filteredLeaderboard[aGp + position] ?? (isEmptySpace = true, ku[aE.fV])]) : mk[aGp + position]),
			aGp === aG6 - 1 && !__fx.leaderboardFilter.showingRivals && (__fx.leaderboardFilter.enabled ? this.playerPos : ku[aE.fV]) >=
			position + aG6 - 1 && (fs = aE.fV), !isEmptySpace && aE.il && __fx.settings.openDonationHistoryFromLb && __fx.donationsTracker.displayHistory(fs, ah.a5Z, aE.lT), 0 === ah.nl[fs] || isEmptySpace || aE.iB && !aE.lT && !aE.hu && !aE
			.hv && fs !== aE.fV || aI.o7(fs, 800, !1, 0)), !0
	}, this.a6R = function(fs, fu, deltaY) {
		var aGv;
		return !(aGP || aE.oF || (aGv = Math.max(Math.floor(Math.abs(deltaY) / 40), 1), !a3f(fs, fu)) || (fs = (fs = aEj(-1, aGq(fu), aG6)) === aG6 || bM.a71() ? -1 : fs, 0 < deltaY ? position < aE.fi - aG6 && (position += Math.min(aE.fi - aG6 -
			position, aGv), aGN = fs, aGX(), bi.e2 = !0) : 0 < position && (position -= Math.min(position, aGv), aGN = fs, aGX(), bi.e2 = !0), 0))
	}, this.zq = function() {
		zr.drawImage(aG7, bf.gap, bf.gap)
	}
}

function cW() {
	var canvas, p9, fs, fu, aFe, aGw, gap, aGx, fontSize, aGy, aGz, aH0, aH1, aH2, aH3, aH4, aH5, aH6;

	function aHA() {
		p9.clearRect(0, 0, aX.j, aX.k), p9.fillStyle = bE.qX, p9.fillRect(0, 0, aX.j, aX.k), p9.fillStyle = bE.qu, fP = 0 < aH4 ? aH4 : aH1[4] / 1e4, p9.fillRect(0, aX.k - aFe - 1, Math.floor(fP * aX.j), aFe), p9.fillStyle = bE.qa, p9.fillStyle =
			__fx.utils.lineColor(bE.qa), __fx.utils.smoothFrame(p9, aX.j, aX.k) || (p9.fillRect(0, 0, aX.j, 1), p9.fillRect(0, 0, 1, aX.k), p9.fillRect(aX.j - 1, 0, 1, aX.k), p9.fillRect(0, aX.k - 1, aX.j, 1)), p9.fillRect(0, aX.k - aFe - 1, aX.j,
			1), p9.fillStyle = bE.qa;
		for (var fP, aHC, em = 0, aC = 0; aC < aH0.length; aC++) aH2[aC] ? (bD.tp.textAlign(p9, 0), aHC = Math.floor((aGw - aFe + 2 * aGx) * (aC - em + 1) / (aH0.length + 1) - .7 * aGx), p9.fillText(aH0[aC], gap, aHC), bD.tp.textAlign(p9, 2), 5 ===
			aC && 0 !== ah.nl[aE.fV] && ah.hn[aE.fV] >= af.kp(aE.fV) ? (p9.fillStyle = bE.rd, p9.fillText(aH8(aC), aX.j - gap, aHC), p9.fillStyle = bE.qa) : p9.fillText(aH8(aC), aX.j - gap, aHC)) : em++
	}

	function aH8(aC) {
		return aC < 3 ? aH1[aC].toString() : 3 === aC || 4 === aC || 5 === aC ? bD.pi.a92(aH1[aC] / 100, 2) : aC < 7 ? bD.pi.a3z(aH1[aC]) : aC === 7 ? aX.aHD(aH1[7]) : aC === 8 ? __fx.utils.getMaxTroops(ah.hZ, aE.fV) : __fx.utils.getDensity(aE.fV)
	}

	function aH7() {
		ah.hZ[aE.fV] !== aH1[6] && (aH1[6] = ah.hZ[aE.fV], aGy++)
	}
	this.dv = function() {
		aH4 = aH5 = 0, (aGz = new Array(8))[0] = L(131), aGz[1] = aE.lT ? L(34) : L(132), aGz[2] = L(133), aGz[3] = L(134), aGz[4] = L(135), aGz[5] = L(136, 0, "Interest"), aGz[6] = L(137), aGz[7] = L(138),
			aGz.push("Max Troops", "Density"), // add aGz
			(aH0 = new Array(aGz.length)).fill(""), (aH1 = new Array(aGz.length))[0] = aE.lT ? 0 : aE.l9, aH1[1] = aE.lT ? am.lf : aE.lV, aH1[2] = aE.a4t, aH1[3] = 0, aH1[4] = bO.gC(1e4 * ah.hZ[0], Math.max(aE.kt, 1)), aH1[5] = 0 === aE.data
			.iIncomeType ? 700 : 1 === aE.data.iIncomeType ? bO.gC(700 * aE.data.iIncomeValue, 64) : bO.gC(700 * aE.data.iIncomeData[aE.fV], 64), aH1[6] = 0, aH7(), aH1[7] = 0, aH3 = aH8(6), (aH2 = new Array(aGz.length)).fill(!0), aH6 = 0, aH6 =
			aE.lT ? (aH2[0] = !1, aH2[2] = !1, aH2[3] = !1, 3) : (aH2[3] = !1, 1), aGy = 0, this.resize()
	}, this.resize = function() {
		this.j = Math.floor((a1.a2.j1() ? .1646 : .126) * 1.25 * i.j2), this.k = Math.floor(1.18 * this.j), aFe = Math.floor(.04 * this.j), gap = Math.floor(.035 * this.j), aGx = .04 * this.j, aGw = this.k, this.k -= Math.floor(aH6 * (this.k -
			2 * aFe) / aGz.length), fontSize = Math.floor(.7 * (aGw - aFe) / aGz.length);
		var aAn = bD.tp.vs(1, fontSize);
		(canvas = document.createElement("canvas")).width = this.j, canvas.height = this.k,
			function(aAn, j) {
				for (var aC = 0; aC < aH0.length; aC++) aH0[aC] = bD.p9.a7x(aGz[aC], aAn, j)
			}((p9 = canvas.getContext("2d", {
				alpha: !0
			})).font = aAn, .575 * this.j), bD.tp.textBaseline(p9, 1), p9.lineWidth = 1, this.a9H(), this.aEO(), aV.aEO(), aHA()
	}, this.aEO = function() {
		fs = i.j - this.j - bf.gap
	}, this.aHB = function() {
		fu = bf.gap
	}, this.a9H = function() {
		fu = bf.gap + (aV.aDJ() && 0 !== ah.nl[aE.fV] && !aE.iB ? aV.k + bf.gap : 0)
	}, this.nX = function(c3) {
		(c3 || 100 <= aGy) && (aGy = 0, aHA())
	}, this.aA4 = function() {
		return aH1[7]
	}, this.aHD = function(value) {
		var m4 = Math.floor(value / 1e3 / 60),
			value = Math.floor((value - 6e4 * m4) / 1e3);
		return value < 10 ? m4 + ":0" + value : m4 + ":" + value
	}, this.eq = function() {
		var aHO, per;
		aH2[0] && aE.a4u - aE.a4t !== aH1[0] && (aH1[0] = aE.a4u - aE.a4t, aGy++), am.lf - aH1[0] !== aH1[1] && (aH1[1] = am.lf - aH1[0], aGy++), this.nO(), (aHO = af.aHP(aE.fV)) !== aH1[5] && (aH1[5] = aHO, aGy++), aH7(), aH1[7] += bi.aHQ, aHO =
			aH8(7), aH3 !== aHO && (aH3 = aHO, aGy += 100), aHO = aE.il ? bk.lg() : ah.hZ[mk[0]], per = bO.gC(1e4 * aHO, Math.max(aE.kt, 1)), aH1[3] = aHO, aH1[4] !== per && (aGy++, aH1[4] = per), 8 === aE.lR && !bU.a4K.a4h() && function() {
				for (var aC = 0; aC < 2; aC++)
					if (!bD.h7.hy(aC)) return bU.a4K.a4d(), 1;
				return
			}() || aH1[3] < aE.kt || ! function() {
				for (var aC = am.lf - 1; 0 <= aC; aC--)
					if (0 < ah.hD[am.lk[aC]].length) return;
				return 1
			}() || bQ.ly.aHN().length || aE.il && bk.lg(1) < aE.kt || bU.a4K.a4e()
	}, this.nO = function() {
		aH2[2] && aE.a4t !== aH1[2] && (aH1[2] = aE.a4t, aGy += 2 === aE.a4k ? 100 : 1)
	}, this.aHK = function() {
		return aH1[3] === aE.kt
	}, this.aHR = function(aC) {
		var wo, aHS, em;
		return 2 !== aE.a4k && (aC % 2 == 1 && (aW.nX(1, 1), bi.e2 = !0), aC === aE.a9S ? (aH4 = 0, aHA(), !1) : (-1 !== aC || 0 !== aH5) && (aHS = aH4, aH4 = aE.hu ? aC / aE.a9S : (em = performance.now(), 0 <= aC && (wo = em - 392 * aC, aH5 =
			0 === aC || wo < aH5 ? wo : aH5), 1 < (aH4 = (em - aH5) / (392 * aE.a9S)) ? 1 : aH4), aHA(), aH4 !== aHS))
	}, this.zq = function() {
		zr.drawImage(canvas, fs, fu)
	}
}

function cX() {
	var ib, aHT, j, k, yQ, aHU, aHV, aDK, canvas, ny, aHW;

	function a2o() {
		return Math.floor((i.j - j) / 2) < aS.k + 2 * bf.gap ? i.k - k - 4 * bf.gap - aS.k : i.k - k - 2 * bf.gap
	}
	this.dv = function() {
		aHW = ib = !1, yQ = .61, aHU = .07, aHV = .09, ny = aDK = k = 0
	}, this.resize = function() {
		var p9, oC, ev, aHc, aHd, aAs;
		ib && (j = aHX(j = a1.a2.j1() ? Math.floor(.69 * i.j2) : Math.floor(.5 * i.j2), aBP(i.j - 2 * bf.gap, 10)), j = aHX(j, Math.floor(3.57 * aBP(i.k - 2 * bf.gap, 3))), k = Math.floor(.28 * j), (canvas = document.createElement("canvas"))
			.width = j, canvas.height = k, p9 = canvas.getContext("2d", {
				alpha: !0
			}), oC = Math.floor(1 + k / 40), p9.clearRect(0, 0, j, k), p9.fillStyle = bE.qX, p9.fillRect(oC, oC, j - 2 * oC, k - 2 * oC), p9.lineJoin = "bevel", p9.lineWidth = 2 * oC, p9.strokeStyle = bE.qa, __fx.utils.smoothFrame(p9, j - 2 *
				oC, k - 2 * oC, 2 * oC, oC, oC, k / 10) || p9.strokeRect(oC, oC, j - 2 * oC, k - 2 * oC), p9.imageSmoothingEnabled = !1, ev = ac.get(aHT), aHc = ev.width, aAs = (1 === aHT ? .85 : 21 === aHT ? .666 : .9) * yQ * k / (aHd = ev
				.height), p9.setTransform(aAs, 0, 0, aAs, Math.floor((j - aAs * aHc) / 2), Math.floor((k - aAs * aHd) / 2)), p9.drawImage(ev, 0, 0), p9.setTransform(1, 0, 0, 1, Math.floor(j - aHV * k - aHU * k - oC), Math.floor(oC + aHU *
			k)),
			function(p9, fl) {
				p9.lineWidth = Math.floor(1 + k / 80), p9.strokeStyle = bE.qa, p9.beginPath(), p9.moveTo(0, 0), p9.lineTo(fl, fl), p9.moveTo(0, fl), p9.lineTo(fl, 0), p9.stroke()
			}(p9, Math.floor(aHV * k)), p9.setTransform(1, 0, 0, 1, 0, 0))
	}, this.show = function(gD, aHZ, aDp, aHa, aHb) {
		ib || aE.hv || aHa && aHW || (aHT = aDp ? 21 : gD ? 1 : 2, ib = aHW = !0, this.resize(), aHb || (aM.vH(), aS.a4v()), ny = bi.el, aDK = aHZ ? 1 : 0)
	}, this.a4w = function(gD) {
		ib && aHT === (gD ? 1 : 2) || (ib = !1, this.show(gD, !1))
	}, this.eq = function() {
		!ib || 1 <= aDK || (aDK = 1 < (aDK += 5e-4 * (bi.el - ny)) ? 1 : aDK, ny = bi.el, bi.e2 = !0)
	}, this.hz = function(fs, fu) {
		return !(!ib || aDK <= 0 || (fs -= Math.floor((i.j - j) / 2), fu -= a2o(), fs < 0) || fu < 0 || j < fs || k < fu || (j - k / 3 < fs && fu < k / 3 && (ib = !1, bi.e2 = !0), 0))
	}, this.zq = function() {
		!ib || aDK <= 0 || (zr.globalAlpha = aDK, zr.drawImage(canvas, Math.floor((i.j - j) / 2), a2o()), zr.globalAlpha = 1)
	}
}

function dY() {
	var aHf, aHg = new Uint8Array(5),
		aHh = new Uint8Array(5);
	this.aHi = new aHj, this.dv = function() {
		for (var gD = bm.buffer.data[119].value, aC = 0; aC < aHg.length; aC++) aHg[aC] = (gD >> 2 * aC) % 4
	}, this.a9f = function() {
		aHf = [L(139), "", L(140, [ba.aHk[28]]), L(141, [ba.aHk[26]]), L(142, [ba.aHk[0]])], this.aHi.dv()
	}, this.eq = function() {
		this.aHi.eq()
	}, this.aAT = function(id) {
		1 < id && bM.uH() || ! function(eU) {
			if (3 === aHg[eU] || 1 === aHh[eU]) return;
			if (aHh[eU] = 1, !(Math.random() < .6)) {
				aHg[eU]++;
				for (var gD = 0, aC = 0; aC < aHg.length; aC++) gD += aHg[aC] << 2 * aC;
				bm.s7.q9(119, gD)
			}
			return 1
		}(id) || aO.aBV(aHf[id])
	}
}

function aHj() {
	var aHm;
	this.dv = function() {
		aHm = !1
	}, this.eq = function() {
		var hJ;
		if (function() {
				if (!aHm) {
					if (bi.l6() % 30 != 9) return;
					if (!bD.h7.mg(90)) return;
					aHm = !0
				}
				return 1
			}() && (! function() {
				var qD = aO.aBu(956);
				if (qD) {
					if (bD.h7.m7(qD.player)) return 1;
					aO.aBt(956, 0)
				}
				return
			}() && (-1 === (hJ = (aE.il ? function() {
				var id = bk.li(),
					fl = am.lf;
				if (bj.lW[id])
					for (var xw = am.lk, fj = bj.fj, aC = 0; aC < fl; aC++) {
						var hJ = xw[aC];
						if (fj[hJ] !== id) return hJ
					} else if (1 < fl) return mk[fl - 1];
				return -1
			} : function() {
				for (var aHu = am.lf, m3 = am.lk, aHv = ku, aC = 0; aC < aHu; aC++) {
					var hJ = m3[aC];
					if (0 !== aHv[hJ]) return hJ
				}
				return -1
			})()) ? ! function() {
				var qD = aO.aBu(957);
				if (qD && qD.aBL) {
					if (ad.fc(qD.aBL.fX << 2)) return 1;
					aO.aBt(957, 0)
				}
				return
			}() : (aO.a3A(0, L(143, [ah.a3B[hJ]]), 956, hJ, bE.qa, bE.qX, -1, !0), 0)))) {
			var fl = ap.jn.mJ;
			if (0 !== fl)
				for (var buffer = ap.jn.buffer, aC = 0; aC < fl; aC++) {
					var fX = buffer[aC];
					if (ad.fc(fX << 2)) return void aO.a3A(0, L(144, [bP.ft(fX), bP.fv(fX)]), 957, 0, bE.qa, bE.qX, -1, !0, void 0, {
						g4: 1,
						fX: fX
					})
				}
		}
	}
}

function dZ() {
	this.aHw = new aHx, this.dv = function() {
		this.aHw.resize()
	}
}

function aHx() {
	this.resize = function() {
		var aC, aHy = document.head.querySelector("style#ss");
		if (aHy)
			for (aC = aHy.sheet.cssRules.length - 1; 0 <= aC; aC--) aHy.sheet.deleteRule(0);
		else(aHy = document.createElement("style")).id = "ss", document.head.appendChild(aHy);
		var aEa = "::-webkit-scrollbar",
			aHz = bD.tp.tx(bf.w3),
			io = bD.tp.tx(Math.max(bD.tp.vJ(.012), 8));
		try {
			aHy.sheet.insertRule(aEa + "{width:" + io + ";height:" + io + ";}", aHy.sheet.cssRules.length), aHy.sheet.insertRule(aEa + "-thumb{background-color:white;}", aHy.sheet.cssRules.length), aHy.sheet.insertRule(aEa +
				"-track{background:" + bE.qW + ";}", aHy.sheet.cssRules.length), aHy.sheet.insertRule(aEa + "-track:horizontal{border-top:" + aHz + " solid white;}", aHy.sheet.cssRules.length), aHy.sheet.insertRule(aEa +
				"-track:vertical{border-left:" + aHz + " solid white;}", aHy.sheet.cssRules.length), aHy.sheet.insertRule(aEa + "-button{display:none;}", aHy.sheet.cssRules.length)
		} catch (e) {
			for (console.log("error 3425: " + e), aC = aHy.sheet.cssRules.length - 1; 0 <= aC; aC--) aHy.sheet.deleteRule(0)
		}
	}
}

function dt() {
	this.data = new aI0, this.aI1 = new aI2
}

function aI0() {
	var aI3 = [new Int16Array([6, 255, 255, 255, 255, 0, 1, 12, 18, 2, 88, 18, 2, 58, 52, 2, 58, 82, 2, 42, 72, 2, 42, 52, 3, 4])];
	this.get = function(id) {
		return aI3[id]
	}
}

function vA(id) {
	this.canvas = document.createElement("canvas");
	var aI4 = this.canvas.getContext("2d"),
		aI5 = 0;
	this.resize = function(size) {
		var aI6 = Math.max(1, Math.round(size * i.l));
		this.canvas.style.width = this.canvas.style.height = bD.tp.tx(size), aI6 !== aI5 && (aI5 = aI6, this.canvas.width = this.canvas.height = aI6, c1.aI1.zq(aI4, c1.data.get(id), aI6))
	}
}

function aI2() {
	this.zq = function(iu, h, size) {
		var id, pe, oO = size / 100,
			fl = h.length,
			aC = 0;
		for (iu.clearRect(0, 0, size, size), iu.lineJoin = "round", iu.lineCap = "round"; aC < fl;)
			if (0 === (id = h[aC++])) iu.beginPath();
			else if (1 === id) iu.moveTo(oO * h[aC], oO * h[aC + 1]), aC += 2;
		else if (2 === id) iu.lineTo(oO * h[aC], oO * h[aC + 1]), aC += 2;
		else if (3 === id) iu.closePath();
		else if (4 === id) iu.fill();
		else if (5 === id) iu.stroke();
		else if (6 === id) pe = "rgba(" + h[aC] + "," + h[aC + 1] + "," + h[aC + 2] + "," + h[aC + 3] / 255 + ")", iu.fillStyle = iu.strokeStyle = pe, aC += 4;
		else if (7 === id) iu.lineWidth = oO * h[aC], aC += 1;
		else if (8 === id) iu.arc(oO * h[aC], oO * h[aC + 1], oO * h[aC + 2], h[aC + 3] * Math.PI / 180, h[aC + 4] * Math.PI / 180), aC += 5;
		else {
			if (9 === id) iu.rect(oO * h[aC], oO * h[aC + 1], oO * h[aC + 2], oO * h[aC + 3]);
			else {
				if (10 !== id) return;
				iu.quadraticCurveTo(oO * h[aC], oO * h[aC + 1], oO * h[aC + 2], oO * h[aC + 3])
			}
			aC += 4
		}
	}
}

function dX() {
	this.aI7 = !1, this.oc = !1, this.a9L = !1, this.aI8 = [0, 0, 0, 0], this.render = function() {
		var oC, oD, oP, oQ;
		this.a9L = this.a9L || this.oc, (this.oc || this.aI7 && this.a9L) && (oC = bd.aI9[0], oD = bd.aI9[1], oP = bd.aI9[2], oQ = bd.aI9[3], oC = oC < this.aI8[0] ? this.aI8[0] : oC, oD = oD < this.aI8[1] ? this.aI8[1] : oD, oP = oP > this.aI8[
				2] ? this.aI8[2] : oP, oQ = oQ > this.aI8[3] ? this.aI8[3] : oQ, this.oc = !1, this.aI7 = !1, oC === this.aI8[0] && oD === this.aI8[1] && oP === this.aI8[2] && oQ === this.aI8[3] ? this.a9M() : oC <= oP && oD <= oQ && a9h
			.putImageData(a9i, 0, 0, oC, oD, oP - oC + 1, oQ - oD + 1))
	}, this.a9M = function() {
		this.a9L && this.aI8[2] >= this.aI8[0] && this.aI8[3] >= this.aI8[1] && a9h.putImageData(a9i, 0, 0, this.aI8[0], this.aI8[1], this.aI8[2] - this.aI8[0] + 1, this.aI8[3] - this.aI8[1] + 1), this.a9L = !1
	}, this.a51 = function() {
		this.aI8[2] >= this.aI8[0] && this.aI8[3] >= this.aI8[1] && a9h.putImageData(a9i, 0, 0, this.aI8[0], this.aI8[1], this.aI8[2] - this.aI8[0] + 1, this.aI8[3] - this.aI8[1] + 1), this.a9L = !1
	}, this.dv = function() {
		var fs, fu;
		this.aI7 = !1, this.oc = !1, this.a9L = !1, this.aI8[0] = bV.fw, this.aI8[1] = bV.fx, this.aI8[2] = this.aI8[3] = 0;
		loop: for (fs = 1; fs < bV.fw - 1; fs++)
			for (fu = bV.fx - 2; 1 < fu; fu--)
				if (1 === aIA[ad.a2K(fs, fu) + 2]) {
					this.aI8[0] = fs;
					break loop
				} loop: for (fu = 1; fu < bV.fx - 1; fu++)
			for (fs = bV.fw - 2; 1 < fs; fs--)
				if (1 === aIA[ad.a2K(fs, fu) + 2]) {
					this.aI8[1] = fu;
					break loop
				} loop: for (fs = bV.fw - 2; 0 < fs; fs--)
			for (fu = bV.fx - 2; 1 < fu; fu--)
				if (1 === aIA[ad.a2K(fs, fu) + 2]) {
					this.aI8[2] = fs;
					break loop
				} loop: for (fu = bV.fx - 2; 0 < fu; fu--)
			for (fs = bV.fw - 2; 1 < fs; fs--)
				if (1 === aIA[ad.a2K(fs, fu) + 2]) {
					this.aI8[3] = fu;
					break loop
				}
	}
}

function L(value, aIB, a0P, aIC) {
	var pe = "number" == typeof value ? bA.aID[value] : value;
	if (a0P && bA.aIE() && (pe = a0P), !aIB) return aIC ? pe.replace(new RegExp("\\s*\\{.*?\\}\\s*", "g"), " ").trim() : pe;
	for (var fl = aIB.length, aC = 0; aC < fl; aC++)
		for (var g4 = 0; g4 < 3; g4++) pe = pe.replace("{" + (10 * g4 + aC) + "}", aIB[aC]);
	return pe
}

function cB() {
	this.data = new aIF;
	var aIG = (new aIH).L84,
		aIJ = (this.aID = aIG, !(this.aII = "en"));
	this.dv = function() {
		var pe, h;
		aIJ = !1, ("en" === (pe = bm.buffer.data[12].value).split("-")[0].toLowerCase() ? (bA.aID = aIG, bA.aII = pe, 1) : bm.buffer.data[12].value === bm.buffer.data[145].value && 0 < bm.buffer.data[146].value && (pe = bm.buffer.data[146].value,
			(h = bm.u5.a0b(pe, !1)).length === pe) && !!bD.tw.a7X(h) && function(h) {
			for (var fl = h.length, k = 0; k < fl; k++) h[k] = h[k].replace("&#39;", "'");
			var aIP = bm.u5.a0b(fl, !0);
			if (fl !== aIP.length) return !1;
			if (!bD.tw.a7X(aIP)) return !1;
			for (var m4 = aIG.length, aFV = new Array(m4), aIQ = m4 === fl, hE = Math.min(fl, m4), aC = 0; aC < m4; aC++)
				if (aFV[aC] = aIG[aC], aC < fl && aIP[aC] === aFV[aC]) aFV[aC] = h[aC];
				else {
					aIQ = !1;
					for (var g5 = 0; g5 < hE; g5++)
						if (aIP[g5] === aFV[aC]) {
							aFV[aC] = h[g5];
							break
						}
				} return bA.aID = aFV, bA.aII = bm.buffer.data[12].value, aIQ
		}(h)) || (aIJ = !0)
	}, this.dx = function() {
		bj.dw(), aF.dw(), bh.dw(), bg.dw(), aP.dv(), br = new eK
	}, this.aIE = function() {
		return this.aID === aIG || !aIG.length
	}, this.aIR = function() {
		var aIS;
		return !!aIJ && (aIJ = !1, 0 !== aIG.length) && (aIS = bm.buffer.data[12].value, b1.es.aIT(0, aIS.slice(0, 20)), !0)
	}, this.aIU = function(h) {
		h.length !== aIG.length ? 8 === u.wS && u.a65().aIV(30, 0, 1) : (this.aID = h, this.aII = bm.buffer.data[12].value, bm.s7.q9(145, this.aII), bm.s7.q9(146, h.length), bm.u5.a0h(h, !1), bm.u5.a0h(aIG, !0), 8 === u.wS ? u.a65().aIV(30) :
			0 === ab.a61() && 5 === u.wS && u.z.aIW())
	}, this.aIX = function() {
		var a0k, h = navigator.languages;
		return h && h.length ? (a0k = Math.max(bA.data.aIY(h[0]), 0), 1 === h.length ? [a0k, a0k] : [a0k, Math.max(bA.data.aIY(h[1]), 0)]) : [0, 0]
	}
}

function aIF() {
	this.h = ["en", "aa", "ab", "ace", "ach", "af", "ak", "alz", "am", "ar", "as", "av", "awa", "ay", "az", "ba", "bal", "ban", "bbc", "bci", "be", "bem", "ber", "ber-Latn", "bew", "bg", "bho", "bik", "bm", "bm-Nkoo", "bn", "bo", "br", "bs", "bts",
		"btx", "bua", "ca", "ce", "ceb", "cgg", "ch", "chk", "chm", "ckb", "cnh", "co", "crh", "crs", "cs", "cv", "cy", "da", "de", "din", "doi", "dov", "dv", "dyu", "dz", "ee", "el", "eo", "es", "et", "eu", "fa", "fa-AF", "ff", "fi", "fj", "fo",
		"fon", "fr", "fur", "fy", "ga", "gaa", "gd", "gl", "gn", "gom", "gu", "gv", "ha", "haw", "he", "hi", "hil", "hmn", "hr", "hrx", "ht", "hu", "hy", "iba", "id", "ig", "ilo", "is", "it", "iw", "ja", "jam", "jv", "jw", "ka", "kac", "kek",
		"kg", "kha", "kk", "kl", "km", "kn", "ko", "kr", "kri", "ktu", "ku", "kv", "ky", "la", "lb", "lg", "li", "lij", "lmo", "ln", "lo", "lt", "ltg", "luo", "lus", "lv", "mad", "mai", "mak", "mam", "mfe", "mg", "mh", "mi", "min", "mk", "ml",
		"mn", "mni-Mtei", "mr", "ms", "ms-Arab", "mt", "mwr", "my", "ndc-ZW", "ne", "new", "nhe", "nl", "no", "nr", "nso", "nus", "ny", "oc", "om", "or", "os", "pa", "pa-Arab", "pag", "pam", "pap", "pl", "ps", "pt", "pt-PT", "qu", "rn", "ro",
		"rom", "ru", "rw", "sa", "sah", "scn", "sd", "se", "sg", "shn", "si", "sk", "sl", "sm", "sn", "so", "sq", "sr", "ss", "st", "su", "sus", "sv", "sw", "szl", "ta", "tcy", "te", "tet", "tg", "th", "ti", "tiv", "tk", "tl", "tn", "to", "tpi",
		"tr", "trp", "ts", "tt", "tum", "ty", "tyv", "udm", "ug", "uk", "ur", "uz", "ve", "vec", "vi", "war", "wo", "xh", "yi", "yo", "yua", "yue", "zap", "zh", "zh-CN", "zh-TW", "zu", "nb", "fil", "sh"
	], this.aIZ = function() {
		for (var aIa = [], h = this.h, fl = h.length, aC = 0; aC < fl; aC++) aIa.push(h[aC]);
		var aIb = bm.buffer.data[12].a0P;
		for (aC = 0; aC < fl; aC++)
			if (aIa[aC] === aIb) {
				aIa.splice(aC, 1), fl--;
				break
			} aIa.sort(), fl++, aIa.unshift(aIb);
		try {
			if ("undefined" == typeof Intl) return aIa;
			for (aC = 0; aC < fl; aC++) {
				var pe = new Intl.DisplayNames([aIa[aC]], {
					type: "language"
				}).of(aIa[aC]);
				pe !== aIa[aC] && (aIa[aC] = aIa[aC] + ": " + pe)
			}
		} catch (e) {
			console.log("error 3646: " + e)
		}
		return aIa
	}, this.aId = function(aIe) {
		for (var pe = bm.buffer.data[12].value, fl = aIe.length, aC = 0; aC < fl; aC++)
			if (pe === aIe[aC].split(":")[0]) return aC;
		return 0
	}, this.aIY = function(aIf) {
		if (aIf && !(aIf.length < 2)) {
			aIf = aIf.split("-")[0].toLowerCase();
			for (var h = this.h, fl = h.length, aC = 0; aC < fl; aC++)
				if (aIf === h[aC]) return aC
		}
		return -1
	}
}

function aIH() {
	this.L84 = ["No Admin", "Helper", "Junior Moderator", "Moderator", "Senior Moderator", "Lead Moderator", "Head Admin", "Very Easy", "Easy", "Normal", "Hard", "Very Hard", "Impossible", "Select image {10}",
		"Select all images matching the reference", "Find All:", "Reference image", "Close", "Reload", "Verify", "All", "Type your message here...", "Send", "Activated", "Top Clan", "Best Clan Member", "Top Admin", "Best 1v1 Player",
		"Best Battle Royale Player", "Richest Player", "Top Patreon", "Best Zombie Player", "Lobby", "Player", "Players", "Propaganda", "Close {button}", "Report Abuse", "You earned {10} gold!", "{0} earned {11} gold!", "Team {0}",
		"Team {0} won the game!", "You earned a participation reward of {10} gold.", "The prize money was distributed as follows:", "and {10} more", "You earned {10} gold.", "You earned {10} points.", "Clan {0} gained {11} points. ✨",
		"You earned {10} clan points.", "You earned an additional {10} gold because you played for {1}.", "Back", "Error", "Error {10}", "Not Enough Gold!", "You need more gold to perform this action.", "Quit Game", "More", "This is a contest!",
		"Accept", "1 spectator joined the game.", "{10} spectators joined the game.", "You conquered {0}. 🔥", "You were conquered by {0}.", "Congratulations! You won the game.", "{0} won the game.", "{0} broke the non-aggression pact.",
		"{0} attacks you! ⚔️", "Choose your start position!", "You surrendered! 🏳️", "The game ended in a stalemate!", "Error: {10}", "{0} was immortalized!", "Neutral Land: {0}", "Player: {0}", "Strength: {10}", "Territory: {10}", "Team",
		"Bot Difficulty", "Index: {10}", "Coordinates: {10}", "Mountain: {10}", "Water: {10}", "Ship Owner: {0}", "Message to {0}", "Humans won.", "The Resistance", "The zombies won.", "The Virus",
		"If peace is agreed upon, the game ends in a stalemate.", "If peace is agreed upon, the largest territory holder wins the game.", "The game is decided. You can keep playing if you want.", "You signed a non-aggression pact with {0}.",
		"You asked {0} to sign a non-aggression pact.", "{0} accepted the non-aggression pact.", "{0} requests a non-aggression pact.", "You asked {10} players to attack {1}.", "You asked {0} to attack {1}.", "{0} suggests you attack {1}. 🎯",
		"You exported 1 resource to {0}.", "You exported {10} resources to {1}.", "Incoming Bot Support!", "{0} supported you!", "Map: {0}", "Creator: {0}", "Dimension: {10}", "Overall Pixels: {10}", "Land: {10}", "Mountains: {10}",
		"Full sending is disabled.", "{0} was conquered by {1}.", "{0} left the game.", "{0} surrendered.", "{0} joined the game.", "{10} players were conquered.", "{10} players left the game.", "{10} players surrendered.", "Outside", "Water",
		"Mountains", "Neutral Land", "Contest", "YOU CONQUERED", "YOU WERE CONQUERED BY", "THE GAME WAS WON BY", "MAP:", "{0} called the peace vote.", "{0} voted for peace.", "{0} rejected peace.", "second played", "seconds played",
		"LEADERBOARD", "Humans", "Bots", "Spectators", "Threshold", "Percentage", "Growth", "Income", "Time", "Hint: The top 9 emojis are ordered by usage.", "Hint: Call the peace vote by pressing {0}.",
		"Hint: Add troops to your weakest ongoing attack with {0}.", "Hint: Hover with the mouse over a player and press {0} to attack them.", "{0} still needs to be conquered!",
		"A neutral pixel at position ({10}, {11}) still needs to be conquered!", "You are leaving Territorial.io!", "You are leaving Territorial.io.", "The game could not start for you. Your selection was removed.", "🔑 Show Account",
		"Opens the account page of this player.", "✅ Vouch", "Vouches for this player and counters reports.", "💬 Mention", "Adds the name of this player to your chat message.", "🚩 Report",
		"Reports this player, you confirm it in a second step.", "👁 Stop Observing", "👁 Observe", "Stops observing this player.", "Spectates every game this player joins.", "🤝 Stop Joining With", "🤝 Join With",
		"Stops joining games with this player.", "Joins every game this player joins.", "🛡 Join Clan", "Puts the clan tag of this player in front of your name.", "🚫 Unfollow", "📥 Follow", "Removes this player from your followed accounts.",
		"Tells you when this player enters the lobby or joins a game.", "🚩 Yes, Report", "Sends the report against this player.", "Cancel", "Closes this menu without reporting.", "Loading", "{0} defeated {1}!", "White Arena", "Black Arena",
		"Island", "Mountains 1", "Desert", "Swamp", "White Plains", "Cliffs", "Pond", "Halo", "Europe", "World 1", "Caucasia", "Africa", "Middle East", "Scandinavia", "North America", "South America", "Asia", "Australia", "Island Kingdom",
		"Mountains 2", "World 2", "British Isles", "Denmark", "Iberia", "Japan", "India", "Black Sea", "Italy", "Iceland", "Anatolia", "Falklands", "Antarctica", "Hong Kong", "Singapore",
		"The map could not be loaded. Please check your internet connection.", "Refresh", "Public Profile", "🧈 Gold", "Large Bank", "Medium Bank", "Small Bank", "Capitalist", "Rich Person", "Landowner", "Merchant", "Taxpayer", "Worker",
		"Peasant", "Serf", "Daylaborer", "Nomad", "Beggar", "Account Balance: ", "Rank: ", "Status: ", "Gold Transfer", "Confirm", "Sell Account", "Asking Price:", "Account to receive the gold:", "Publish Offer",
		"The gold must go to a different account than the one you sell.", "Warning",
		"If someone buys this account, it gets the buyer's password and you lose access to it, together with everything on it, including its gold. This cannot be undone.", "Buy This Account", "Buy",
		"This account cannot be bought because its price is lower than its gold.", "If you successfully buy this account, it will be assigned the same password as your currently logged-in account.", "Account Name", "Copy", "Search", "Password",
		"Show", "Hide", "Request New Password", "Security Tip", "To safeguard your account, never disclose your password to anyone. We will never ask for your password, as we do not require it for any service.",
		"If you have accessed your account through unofficial webpages or apps, your security may be compromised. We recommend changing your password.",
		"If you lose your password or account name, you may lose access to your account. In such a case, we are unable to recover it. Please ensure that you store your account name and password in a safe place.", "Account Options",
		"Log in to a Different Account", "Create New Account", "Delete Account: ", "🗑️ Account Deletion", "Accounts without gold will be deleted automatically after 8 days. To initiate this process, deplete all your gold.", "Followed Accounts",
		"➡️ Show", "🗑️ Remove", "🚨 Remove All Below", "Saved Accounts", "Listed accounts may have been removed in the meantime due to insufficient funds.", "➡️ Login", "1v1 Rating", "Elo: ", "Played Games: ", "Battle Royale Rating",
		"Commander", "Strategist", "Soldier", "Recruit", "Rating: ", "Report Power", "Power: {10}", "Remaining Reports: {10}", "Current Standing: {10}", "Vouch", "Report", "Zombie Rating", "Savior", "Veteran", "Hunter", "Defender", "Refugee",
		"Win Streak: ", "Admin Statistics", "Votes: ", "Elect", "You are about to purchase {10} votes for {11} Gold with your Account {2}.", "User", "Email Verified", "🟢 Online", "Browsing the menus.", "Watching a replay.",
		"Playing a team game.", "Playing a battle royale game.", "Playing a 1v1 match.", "Fighting zombies.", "In the lobby.", "Playing in single player.", "🔴 Offline", "Last active some seconds ago.", "Last active 1 minute ago.",
		"Last active {10} minutes ago.", "Last active 1 hour ago.", "Last active {10} hours ago.", "Last active 1 day ago.", "Last active {10} days ago.", "Last active a long time ago.", "You are following this user. ✅",
		"Please choose a respectful username.", "Active punishments:", "Email Verification", "Email", "You already have {10} gold. Secure your account to prevent account loss.", "New Email", "Request Code",
		"Make sure to also check your spam folder.", "Code", "Submit Code", "Bio", "Upload Bio", "Enable Auto Renew", "Disable Auto Renew", "Auto Renew is off. The subscription will end in {10} day(s).",
		"Auto Renew is on. The subscription will renew in {10} day(s).", "The monthly fee is currently {10} gold.", "Description", "Report Player", "Primary Clan Stats", "Clan: {0}", "Monthly Points: {0}", "Rank: {0}", "Total Points: {0}",
		"Won Games: {0}", "Avg. Points per Game: {0}", "Secondary Clan Stats", "Clan Leader Statistics", "Clan Leader of {0}", "No Clan Leader", "Rating: {10}", "Rank: {10}", "Status: {10}", "Active", "Inactive", "Unlink Account", "Benefits:",
		"No Ads", "Separate Leaderboard", "Exclusive Username Color", "Status: Not Linked", "Join Territorial.io on Patreon:", "Once you have joined, connect your account:",
		"If you hide Patreon, no one can transfer a membership to your account.", "Additional Income", "Options", "Default", "Uniform", "Customized", "Mixed", "Team dependent", "Player Count", "Clan Chart", "🛠️ Options", "🛠️ Chart Options",
		"Search Terms", "Separate search terms with a comma.", "Load Data", "Start Index", "End Index", "Timeframe", "More Options", "Y-Axis Compression", "Choose Your Nation's Color!", "National Color", "Red: ", "Green: ", "Blue: ", "Adjust",
		"Colors", "Random", "My Color", "⏳ Connecting...", "Find Server...", "New Connection...", "Reload Required", "A game reload is required to apply the new configuration.", "Custom Scenario", "⚔️ Play", "Map", "Settings", "Game Mode",
		"Clustered", "Player Names", "Kingdom Names", "Simple Names", "Territorial Income", "Interest Income", "Starting Resources", "More Settings", "Reset Scenario", "Open File...", "Save As File...", "📜 Game Log",
		"You are about to send {11} gold to {0}. Gold transfers cannot be undone. Only send gold to accounts you trust.", "Multiplayer", "My Account", "Game Menu", "Your Kingdom's Name", "Alpha version available", "Clans", "Clan Members",
		"Admins", "1v1 Players", "Battle Royale", "Richest Players", "Patreon Members", "Zombie Players", "🏆 Leaderboards", "Previous 10", "Next 10", "1v1 Player Ranking", "Clan Ranking", "Clan Member Ranking", "Admin Ranking", "1v1 Reports",
		"Admin Election", "Blockchain", "Clan Leader Election", "Bio Reports", "Battle Royale Players", "Index", "Username", "Account", "Ranking", "Elo", "Clan", "Rating", "Leader", "Time Ago", "Accuser", "Accused", "Voter", "Target Account",
		"Votes", "Sender", "Receiver", "Amount", "Number", "Gold", "Type", "Elo Deducted", "Bio Removed", "🛠️ List Options", "Clan Name Search", "Username Search", "Quantity", "Account Name Search", "Chat", "Overview", "Join", "Login",
		"The only official domain is territorial.io", "If you log in on a different website, your account may be stolen!", "If you play with the official Android or iOS App, you are fine.", "📜 Logs", "Source Account: {0}", "Target Account: {0}",
		"Gold to be Sent: {10}", "Gold to be Received: {10}", "Procedural Map", "Realistic Map", "Custom Map", "Passable Water", "Passable Mountains", "Maximum Dimension", "Map File", "Select File", "Map Name", "Preview", "Selectable Name",
		"📰 Propaganda", "Links", "Propaganda Text", "Reset", "Language", "Launch Campaign", "Gold Investment", "Launch", "Account Recovery", "Request Email", "▶️ Replay", "🔲 Select All", "📋 Copy", "🗑️ Clear", "▶️ Launch",
		"Insert the replay data here!", "⚙️ Settings", "🔄 Reset", "Information", "Increasing resolution, shrinking minimum font size, and speeding up text rendering can strain your system and hinder gameplay responsiveness.", "Resolution",
		"Low", "Medium", "High", "Very High", "Minimum Font Size", "Small", "Very Small", "Text Rendering Speed", "Slow", "Fast", "Large UI", "Place Balance Above", "Hide Zoom Buttons", "Font", "Message Box", "Keep Closed", "Is Muted",
		"Multiplayer Connection", "Automatic (recommended)", "Direct", "Via Proxy", "Highlighting", "Intensity", "Shortcut Keys", "Spawning", "Manual Spawn", "🔑 My Account", "📈 Clan Charts", "🧈 Gold Transfer", "⚔️ Join Lobby 2", "🔗 Links",
		"ℹ️ Game Version", "🗑️ Delete Data", "Privacy Settings", "Force Restart Game", "☰ Game Menu", "📊 Game Statistics", "🏳️ Surrender", "🕊️ Call Peace Vote",
		"Do you want to delete all locally stored data, like usernames, setting data and account data like passwords and account names?", "Please make sure to safely store passwords before performing this action.", "🗑️ Delete", "User Privacy",
		"Check out our Privacy Policy at:", "Source Account", "Send gold only to trusted accounts!", "Account {0} successfully bought and stored in account list.", "fetching data...", "This replay does not exist.",
		"The replay could not be loaded.", "Replay Error", "Loading...", "Incoming Boat!", "Incoming Ship!", "Initiate Land Attack At Mouse Pointer", "Launch Ship Towards Mouse Pointer", "Increase Percentage Bar", "Decrease Percentage Bar",
		"Slightly Increase Percentage Bar", "Slightly Decrease Percentage Bar", "Switch UI Visibility", "Zoom In", "Zoom Out", "Camera Left", "Camera Right", "Camera Up", "Camera Down", "Add To Weakest Attack", "Call Peace Vote",
		"Intercept Ship At Mouse Pointer", "Launch Invasion Ship Towards Mouse Pointer", "Avg. Attack Strength", "Land Attacks", "Ships launched", "Bots conquered", "Humans conquered", "Attacked by Bots", "Attacked by Humans", "Territorial Loss",
		"Received Support", "Overall Income", "Additional Costs", "Land War Losses", "Naval Losses", "Transmitted Support", "Overall Expenses", "Mountain Attacks", "Ships landed", "Territory", "Numbers", "Statistics", "Neutral", "Red", "Green",
		"Blue", "Yellow", "Magenta", "Cyan", "White", "Black", "Ship launched!", "Ship intercepted!", "Target unreachable", "Too many orders", "Upcoming Team Contest!", "Upcoming Battle Royale Contest!", "Upcoming No Full-Sending Contest!",
		"Upcoming 1v1 Contest!", "Upcoming Zombie Contest!"
	]
}

function e0() {
	var fs, fu, k, xK, aIg, aIh, aIi, aIj, aIk, j, a8B, aIl;
	this.ib = !1, this.dv = function(pe, aIm) {
		if (1 === a1.id && 13 <= a1.eC && a1.eC < 18) return aIm ? void(a8B = pe) : a8B !== pe ? void 0 : void a1.a0Z.saveString(200, pe);
		aIm && (a8B = pe, (aIl = document.createElement("a")).appendChild(document.createTextNode(a8B)), this.ib = !0, aIl.title = a8B, aIl.target = "_blank", aIl.href = a8B, aIl.style.textAlign = "center", aIl.style.color = bE.qa, aIl.style
			.position = "absolute", aIl.style.padding = "0px", aIl.style.margin = "0px", this.resize(), document.body.appendChild(aIl), bi.e2 = !0)
	}, this.vH = function() {
		return !(!this.ib || (u.removeChild(document.body, aIl), this.ib = !1))
	}, this.hz = function(j8, j9) {
		return !!this.ib && ((j8 < fs || j9 < fu || fs + j < j8 || fu + k < j9 || fs + j - xK < j8 && j9 < fu + xK) && (bi.e2 = !0, this.ib = !1, u.removeChild(document.body, aIl)), !0)
	}, this.resize = function() {
		var aAn, aIn;
		this.ib && (aIj = Math.floor(.8 * (a1.a2.j1() ? i.j > i.k ? .6 : .55 : .4) * i.j2), xK = Math.floor(.15 * aIj), aIg = Math.floor(.35 * xK), aIh = Math.floor(.5 * xK), aIi = Math.floor(2.5 * aIh), k = xK + aIg + 3 * aIh, aAn = bD.tp.vs(1,
			aIg / i.l), aIk = Math.floor(i.l * aR.measureText(a8B, aAn)), aIn = j = (aIj < aIk ? aIk : aIj) + 2 * aIi, j = Math.min(j, i.j - 2 * (a1.a2.j1() ? 2 : 1) * bf.gap), aAn = bD.tp.vs(1, j / aIn * aIg / i.l), aIk = Math.floor(i
			.l * aR.measureText(a8B, aAn)), fs = Math.floor((i.j - j) / 2), fu = Math.floor((i.k - k) / 2), aIl.style.font = aAn, aIl.style.top = Math.floor((fu + 1.4 * aIh + xK) / i.l) + "px", aIl.style.left = Math.floor((fs + (j -
			aIk) / 2) / i.l) + "px")
	}, this.zq = function() {
		var fxSmooth;
		this.ib && (fxSmooth = __fx.utils.clipRounded(zr, fs, fu, j, k), zr.fillStyle = bE.qX, zr.fillRect(fs, fu + xK, j, k - xK), zr.fillStyle = bE.rq, zr.fillRect(fs, fu, j, xK), fxSmooth && zr.restore(), zr.fillStyle = bE.qa, zr.lineWidth =
			bf.a3g, zr.strokeStyle = bE.qa, fxSmooth ? (__fx.utils.strokeRounded(zr, fs, fu, j, k, bf.a3g), zr.fillStyle = __fx.utils.lineColor(bE.qa)) : zr.strokeRect(fs, fu, j, k), zr.fillRect(fs, fu + xK, j, bf.a3g), zr.fillStyle = bE.qa,
			zr.font = bD.tp.vs(1, .48 * xK), bD.tp.textAlign(zr, 1), bD.tp.textBaseline(zr, 1), zr.fillText(L(145), Math.floor(fs + (j - .5 * xK) / 2), Math.floor(fu + .55 * xK)), aN.aAz(Math.floor(fs + j - .8 * xK), Math.floor(fu + .25 *
				xK), Math.floor(.5 * xK)), zr.setTransform(1, 0, 0, 1, 0, 0))
	}
}

function dz() {
	var gap, aGz, fs = [0, 0, 0, 0, 0],
		fu = [0, 0, 0, 0, 0],
		oO = [1, 1, 1, 1, 1],
		gD = [!0, !0, !0, !1, !1],
		ev = (this.gY = [!0, !0, !0, !1, !1], null);
	this.aIo = function(a7i, aIp) {
		ev = a7i, gD = aIp, aGz = [bN.aIq, bN.a5x, bN.aIr, bN.aIr, bN.aIs], this.dv()
	}, this.dv = function() {
		if (ac.uo()) {
			var aC, wX = Math.floor((a1.a2.j1() ? .261 : .195) * i.j2),
				wY = Math.floor(.9 * wX),
				yQ = Math.floor(.17 * wY);
			if (gap = a1.a2.j1() ? 2 * bf.gap : bf.gap, oO[0] = wX / ev[0].width, oO[1] = wY / ev[1].width, oO[2] = yQ / ev[2].height, oO[3] = yQ / ev[3].height, oO[4] = yQ / ev[4].height, oO[2] *= 1.7, oO[3] *= 1.07, fs[0] = gap, fs[1] = gap,
				fs[2] = gap, fs[3] = gap, fs[4] = Math.floor(2 * gap + oO[3] * ev[3].width), fu[0] = gap, fu[1] = fu[0] + gap + oO[0] * ev[0].height, fu[2] = fu[1] + gap + oO[1] * ev[1].height, fu[3] = fu[2] + gap + oO[2] * ev[2].height, fu[4] =
				fu[3], !gD[0])
				for (aC = 0; aC < 5; aC++) fu[aC] -= oO[0] * ev[0].height + gap;
			if (!gD[1])
				for (aC = 2; aC < 5; aC++) fu[aC] -= oO[1] * ev[1].height + gap
		}
	}, this.ib = function() {
		return !(7 === ab.a61() && a1.a2.j1())
	}, this.hz = function(j8, j9) {
		if (ev && this.ib())
			for (var aC = gD.length - 1; 0 <= aC; aC--)
				if (gD[aC] && this.gY[aC] && fs[aC] < j8 && fu[aC] < j9 && j8 < fs[aC] + oO[aC] * ev[aC].width && j9 < fu[aC] + oO[aC] * ev[aC].height) return u.v(9, u.wS, new aIt(L(146), bD.tp.a8A(aGz[aC]))), !0;
		return !1
	}, this.zq = function() {
		if (ev && this.ib()) {
			var aC;
			for (zr.imageSmoothingEnabled = !0, aC = 0; aC < 5; aC++) gD[aC] && this.gY[aC] && (zr.setTransform(oO[aC], 0, 0, oO[aC], fs[aC], fu[aC]), zr.drawImage(ev[aC], 0, 0));
			zr.setTransform(1, 0, 0, 1, 0, 0)
		}
	}
}

function di() {
	this.aIu = 0, this.ps = null, this.pu = null, this.tj = null, this.pR = null, this.ly = null, this.z = null, this.z5 = null, this.ya = null, this.message = null, this.pg = null, this.q0 = null, this.aIv = null, this.aIw = new aIx, this.y7 =
		new aIy, this.fI = 0, this.aFM = 0, this.dv = function() {
			this.aFM = bi.el, this.aIu = bJ.fC.fD(bm.buffer.data[105].value, 5), this.pu = new aIz, this.tj = new aJ0, this.pR = new aJ1, this.ly = new aJ2, this.z = new aJ3, this.z5 = new aJ4, this.ya = new aJ5, this.message = new aJ6, this.pg =
				new aJ7, this.q0 = new aJ8, this.aIv = new aJ9, bt.dv(), this.fI = 1, a1.a2.setState(1), ab.setState(0), bX.turnstile.fG()
		}, this.yv = function() {
			this.y7.aJA(), this.q0 && this.q0.yv(), this.ps = null, this.pu = null, this.tj = null, this.pR = null, this.ly = null, this.z = null, this.z5 = null, this.ya = null, this.message = null, this.pg = null, this.q0 = null, this.aIv = null,
				this.fI = 0, bt.yv(), a1.a2.setState(0)
		}
}

function aIz() {
	function aJC() {
		bq.z.aJD += 29 === u.wS && 1 === bq.z.aJE
	}

	function aJi(self, kP, hE) {
		for (var h = self.xw.splice(kP, hE), aC = 0; aC < h.length; aC++) aJY(self, h[aC]);
		aJC()
	}

	function aJY(self, hJ) {
		var self = self.yc,
			pE = self.pop();
		pE !== hJ && ((self[hJ.aJK] = pE).aJK = hJ.aJK)
	}
	this.xw = [], this.yc = [], this.aJB = [], this.aJF = function(pm, username, yl, a8f, aJG, elo, color, a15, aJH, code, yf, yi) {
		username = this.aJJ(pm, username, yl, a8f, aJG, elo, color, a15, aJH, code);
		username.yf = yf, username.yi = yi, this.xw.push(username), username.aJK = this.yc.length, this.yc.push(username), bq.aIu === pm && (bq.ps = username), bq.aIv.aJL(pm) && (username.yn = 1), bq.q0.aJM(pm), aJC()
	}, this.aJJ = function(pm, username, yl, a8f, aJG, elo, color, a15, aJH, code) {
		return {
			pm: pm,
			username: code ? username : "Player " + bI.fC.a3z(pm, 2),
			aJN: username,
			yl: yl,
			a8f: a8f,
			aJG: aJG,
			elo: elo,
			color: color,
			a15: a15,
			aJH: aJH
		}
	}, this.aJO = function(eU, yl, a8f, aJG, elo, a15, color) {
		eU = this.xw[eU];
		eU.yl = yl, eU.a8f = a8f, eU.aJG = aJG, eU.elo = elo, eU.a15 = a15, eU.color = color, bq.q0.aJM(eU.pm), aJC()
	}, this.aJP = function(eU, code) {
		eU = this.xw[eU];
		1 === code && (eU.username = eU.aJN), bq.q0.aJM(eU.pm), aJC()
	}, this.aJQ = function(eU, aJR) {
		var eU = this.xw[eU],
			aJS = eU.username,
			aEf = eU.username !== eU.aJN,
			aJT = "Redacted " + bI.fC.a3z(eU.pm, 2);
		eU.aJN = aJR ? "[" + bD.pi.pw(eU.aJN) + "] " + aJT : aJT, aEf || (eU.username = eU.aJN), aJS.indexOf("Redacted") < 0 && (eU.aJU = aJS), bq.q0.aJM(eU.pm), aJC()
	}, this.aJV = function(eU, username) {
		var eU = this.xw[eU],
			aEf = eU.username !== eU.aJN;
		eU.aJN = username, aEf || (eU.username = username), eU.pm === bq.aIu && bq.ly.aJW(username), bq.q0.aJM(eU.pm), aJC()
	}, this.aJX = function(eU) {
		eU = this.xw.splice(eU, 1)[0];
		aJY(this, eU), this.aJB.push(eU), 1e3 < this.aJB.length && this.aJB.shift(), aJC()
	}, this.aJZ = function(eU, target, yf, yi) {
		var xw = this.xw,
			eU = xw.splice(eU, 1)[0];
		xw.splice(target, 0, eU), !eU.yf && yf && bq.aIv.join(eU), eU.yf = yf, eU.yi = yi, aJC()
	}, this.aJa = function(yf) {
		for (var xw = this.xw, fl = xw.length, aC = 0; aC < fl; aC++)
			if (xw[aC].yf === yf) return aC;
		return fl
	}, this.aJb = function(kP) {
		for (var xw = this.xw, fl = xw.length, yf = kP < fl ? xw[kP].yf : 0, aC = kP; aC < fl && xw[aC].yf === yf && !xw[aC].yi;) aC++;
		return aC
	}, this.aJc = function(kP, aJd, aJe) {
		for (var aJf = this.aJb(kP), h = [], aC = 0; aC < aJd; aC++) aJe && 511 === aJe[aC] || h.push(this.xw[aJf + aC]);
		return h
	}, this.aJg = function(kP, hE, aJd, aJe) {
		for (var aJh = this.aJc(kP, aJd, aJe), aC = aJh.length - 1; 0 <= aC; aC--) aJi(this, this.xw.indexOf(aJh[aC], kP), 1);
		aJi(this, kP, hE)
	}, this.aJj = function(yf) {
		for (var xw = this.xw, aJk = 0; aJk < xw.length && xw[aJk].yf === yf;) aJk++;
		for (var left = xw.splice(0, aJk), aC = 0; aC < aJk; aC++) left[aC].yf = 0, left[aC].yi = 0, xw.push(left[aC]);
		aJC()
	}, this.pv = function(pm) {
		for (var xw = this.xw, m4 = xw.length, g4 = 0; g4 < m4; g4++)
			if (pm === xw[g4].pm) return xw[g4];
		return null
	}
}

function aJ0() {
	this.tj = [], this.yA = 0, this.yB = 0, this.aJl = 0;
	var aJn = this.aJm = 0,
		aJo = 0;
	this.aJp = function() {
		for (var self, fl = bK.sr(5), tj = new Array(fl), aC = 0; aC < fl; aC++) tj[aC] = {
			id: bK.sr(13),
			yH: bK.sr(12),
			hE: bK.sr(16),
			aJd: bK.sr(16),
			ng: bK.sr(10),
			fR: bK.sr(6),
			mapSeed: bK.sr(14),
			xu: bK.sr(4),
			yL: bK.sr(1)
		};
		this.tj = tj, __fx.lobbyReminders.setRooms(this.tj), __fx.lobbyReminders.setPopupHandler(function(text) {
			bq.message.aJr({
				id: 7,
				s: text
			})
		}), bq.pR.nY(), !(self = this).yA || 0 <= self.ye(self.yA) || (self.yA = 0, self.yB = 0, bq.message.aJr({
			id: 7,
			s: L(147)
		}))
	}, this.ye = function(id) {
		for (var tj = this.tj, aC = tj.length - 1; 0 <= aC; aC--)
			if (tj[aC].id === id) return aC;
		return -1
	}, this.aJs = function() {
		return 1 === aJn
	}, this.aJt = function(id) {
		var aC = bq.pR.aJu();
		return 0 < id && 0 <= aC && this.tj[aC].id === id
	}, this.aJv = function() {
		return this.aJt(this.yA)
	}, this.click = function(eU, yi) {
		eU = this.tj[eU];
		yi = yi ? 1 : 0, eU && (eU.id === this.yA && yi === this.yB ? this.select(0, 0) : this.select(eU.id, yi))
	}, this.select = function(id, yi) {
		this.yA = id, this.yB = id ? yi : 0, this.aJl = this.aJm = 0, aJn = 1, aJo++, b1.aJw.aJx(4, {
			yf: id,
			yi: this.yB
		}), u.xS(29).aJy()
	}, this.aJz = function(id, yi) {
		0 === (aJo = Math.max(aJo - 1, 0)) && (this.yA = id, this.yB = yi)
	}, this.a0F = function(pm, xu) {
		this.aJl = xu ? pm : 0, this.aJm = xu, aJn = 1, b1.aJw.aJx(6, {
			xu: xu,
			pm: pm
		})
	}, this.aK0 = function(pm, xu) {
		return this.aJm === xu && this.aJl === pm
	}, this.yC = function(y9) {
		return y9.hE - y9.aJd
	}, this.yF = function(xu) {
		return xu < 7 ? xu + 2 + " Teams" : 7 === xu ? "Battle Royale" : 8 === xu ? "1v1" : 9 === xu ? "Zombie" : "No Full-Sending"
	}, this.yI = function(y9) {
		return y9.ng < (9 === y9.xu ? 333 : 512)
	}, this.yG = function(yH) {
		var aCR = yH % 60;
		return bO.gC(yH, 60) + ":" + (aCR < 10 ? "0" : "") + aCR
	}
}

function aJ1() {
	var self, gD;
	this.qQ = -1, this.aK1 = 6, this.y5 = [], this.set = function(qQ) {
		this.qQ = qQ, bm.buffer.a0M(186, qQ + 1), this.nY()
	}, this.nY = function() {
		for (var tj = bq.tj.tj, y5 = this.y5, aC = y5.length = 0; aC < tj.length && y5.length < this.aK1; aC++)(this.qQ < 0 || this.qO(tj[aC].xu) === this.qQ) && y5.push(aC)
	}, this.qO = function(xu) {
		return xu < 7 ? 0 : [1, 3, 4, 2][xu - 7]
	}, this.aJu = function() {
		return this.y5.length ? this.y5[0] : -1
	}, this.aK2 = function() {
		var yH, tj, y5 = this.y5;
		return this.qQ < 0 || y5.length < 2 ? bq.z.xE : (yH = (tj = bq.tj.tj)[y5[0]].yH, tj = tj[y5[1]].yH - yH, Math.max(bO.gC(1e3 * (tj - yH), tj), 0))
	}, self = this, gD = bm.buffer.a0N(186), self.qQ = 1 <= gD && gD <= 5 ? gD - 1 : -1
}

function aJ9() {
	var aK3 = [],
		aK4 = [],
		aK5 = 0;

	function aK6(h, aBw, aK9, aKA) {
		var fl = h.length;
		if (0 === fl) return "";
		var pe = "@" + h[0];
		if (1 === fl) return pe + aBw + aKA;
		for (var aC = 1; aC < fl - 1; aC++) pe += ", @" + h[aC];
		return pe + " and @" + h[fl - 1] + aK9 + aKA
	}
	this.dv = function() {
		var pe = aK6(aK4, " is", " are", " in the lobby.");
		pe.length && bq.message.aJr({
			id: 7,
			s: pe
		}), aK3 = [], aK4 = [], aK5 = 0
	}, this.aJL = function(aK7) {
		return bq.aIu !== aK7 && (aK7 = bI.fC.a3z(aK7, 5), !!bm.a0F.yn(aK7)) && (aK4.push(aK7), !0)
	}, this.join = function(player) {
		bq.aIu !== player.pm && (player = bI.fC.a3z(player.pm, 5), bm.a0F.yn(player)) && aK3.push(player)
	}, this.aK8 = function() {
		var aBw, aK9;
		++aK5 < 3 || (aK5 = 0, aBw = aK6(aK4, "", "", " entered the lobby!"), (aBw = (aK9 = aK6(aK3, "", "", " joined a game!")).length ? aBw.length ? aBw + " " + aK9 : aK9 : aBw).length && bq.message.aJr({
			id: 7,
			s: aBw
		}), aK3 = [], aK4 = [])
	}
}

function aIx() {
	this.e3 = function(kP, aKB, aJd) {
		var pu, aIw = bq.z.aIw,
			aKC = bq.pu.xw.slice(kP, kP + aKB),
			kP = bq.pu.aJc(kP, aJd, aIw.aJe),
			aJd = function(aKC) {
				if (__fx.customLobby.isActive()) return bq.ps ? __fx.customLobby.getPlayerId() : -1;
				if (bq.ps && bq.tj.aJs())
					for (var fl = aKC.length, pm = bq.ps.pm, aC = 0; aC < fl; aC++)
						if (aKC[aC].pm === pm) return aC;
				return -1
			}(aKC.concat(kP));
		if (-1 === aJd) return (pu = bq.pu).aJB = pu.aJB.concat(aKC, kP), 1e3 < bq.pu.aJB.length && bq.pu.aJB.splice(0, bq.pu.aJB.length - 1e3), bq.z.aJD += 29 === u.wS && 1 === bq.z.aJE, !1;
		if (aIw.a9Z = aKB <= aJd ? 1 : 0, aIw.a9s = kP.length, 8 === aIw.xu) {
			for (var aKG = function(aJe) {
					for (var h = [], aC = 0; aC < aJe.length; aC++) 511 !== aJe[aC] && h.push(aJe[aC]);
					return h
				}(aIw.aJe), ij = aJd - aKB, aKI = aIw.a9Z ? aKG[ij] : aJd >> 1, aKJ = 0, aC = aIw.a9s = 0; aC < aKG.length; aC++) aKG[aC] === aKI && (aKJ += aC < ij ? 1 : 0, aIw.a9s++);
			aIw.aKK = (aIw.aKK + aKI) % 1024, 0 <= aIw.a5I && (aIw.a5I += aKI), aJd = aIw.a9Z ? 2 + aKJ : aJd % 2, aKC = aKC.slice(2 * aKI, 2 * aKI + 2)
		}
		return aIw.aKL = aIw.a9Z ? function(aKC) {
			var tj = bq.tj;
			if (tj.aJm)
				for (var aC = 0; aC < aKC.length; aC++)
					if (aKC[aC].pm === tj.aJl) return aC;
			return 0
		}(aKC) : 0, ay.dv(aIw, aKC, aJd), !0
	}, this.aKN = function(aIw, aKC, aKE) {
		var fo = aE.data = new a9T,
			aKQ = (fo.spawningSeed = aIw.spawningSeed, aIw.xu < 7 ? (fo.gameMode = 1, fo.numberTeams = aIw.xu + 2) : 9 === aIw.xu ? (fo.gameMode = fo.isZombieMode = 1, fo.numberTeams = 2) : (fo.gameMode = 0, fo.battleRoyaleMode = 7 === aIw.xu ?
					0 : 10 === aIw.xu ? 1 : 2), fo.selectedPlayer = aIw.a9Z ? aIw.aKL : aKE, fo.a9Z = aIw.a9Z, fo.a9s = aIw.a9s, fo.isContest = aIw.yL, fo.mapType = bV.aKO(aIw.fR) ? 0 : 1, bV.aKP(fo, aIw.fR), fo.mapSeed = aIw.mapSeed, fo
				.humanCount = aKC.length);
		fo.selectableSpawn = 1 === fo.gameMode || aKQ < 100, fo.colorsData = new Uint32Array(aKQ), fo.playerNamesData = new Array(aKQ), fo.a9t = new Uint32Array(aKQ);
		for (var aC = 0; aC < aKQ; aC++) fo.colorsData[aC] = aKC[aC].color, fo.playerNamesData[aC] = aKC[aC].username, fo.a9t[aC] = aKC[aC].pm;
		if (2 === fo.battleRoyaleMode)
			for (fo.elo = new Uint16Array(aKQ), aC = 0; aC < aKQ; aC++) fo.elo[aC] = aKC[aC].elo;
		bx.close(), ab.setState(8), bV.a8(aIw.fR, fo.mapSeed), aE.a9Y(), aE.a5I = aIw.a5I, aE.a9W = 2
	}
}

function aJ2() {
	var eL = ["", "", "", "Admin", "Clan Leader", "1v1", "Clan Member", "", "Battle Royale", "Wealthy Player", "Patreon Member", "Zombie"],
		aKR = [bE.qo, bE.qo, bE.qp, bE.rK, bE.rL, bE.r5, bE.rQ, bE.qp, bE.rs, bE.rg, bE.rp, bE.qR],
		aKS = [
			[1],
			[1],
			[1.2],
			[1.4, 1.2],
			[1.7, 1.4, 1.2],
			[1.4, 1.2],
			[1.4, 1.2],
			[1.2],
			[1.4, 1.2],
			[1.4, 1.2],
			[1.4, 1.2],
			[1.4, 1.2]
		],
		aKT = ["Your account is too new.", "The server couldn't process your request.", "Spam detected.", "You are muted.", "Player couldn't be found.", "You don't have permission for this operation.", "Not enough gold.", "Action cancelled.",
			"User received this punishment already.", "Lobby restarts in 2 minutes.", "Lobby restarts in 10 seconds."
		];

	function aKi(q2, pm, aKk) {
		for (var g5 = q2.length - 1; 0 <= g5; g5--) {
			var qD = q2[g5];
			0 === qD.id && qD.pm === pm && (qD.s = "[Redacted Message]", aKk) && (qD.aKl = 1)
		}
	}
	this.q7 = function(pk) {
		var aKU, a5c;
		return pk.id < 5 && (aKU = "@" + bI.fC.a3z(pk.pm, 5)), 0 === pk.id ? aKU + ": " + pk.s : 1 === pk.id ? (a5c = "@" + bI.fC.a3z(pk.target, 5), 0 === pk.aKV ? 32768 <= pk.value ? aKU + " voted with " + (pk.value - 32768 + 1) +
				" gold against " + a5c + " to weaken the latter's admin position. 📉" : aKU + " voted with " + (pk.value + 1) + " gold for " + a5c + " to strengthen the latter's admin position. 💪" : 1 === pk.aKV ? aKU + " sent " + Math.floor(pk
					.value / 100) + " 🧈 gold to " + a5c + "." : aKU + " voted with " + (pk.value / 10).toFixed(1) + " points for " + a5c + " to acknowledge the latter as clan leader. ✅") : 2 === pk.id ? 0 === pk.aKV ? aKU +
			" was 🔇 muted for 1 Hour." : 1 === pk.aKV ? "The username of " + aKU + " was ✂️ redacted. Duration: 1 Day" : aKU + " 👢 was kicked." : 3 === pk.id ? aKU + br.eX(pk.aKV, br.eR[pk.aKV][pk.value]) + "@" + bI.fC.a3z(pk.target, 5) + br
			.eZ(pk.aKV, br.eR[pk.aKV][pk.value]) : 4 === pk.id ? (a5c = "@" + bI.fC.a3z(pk.target, 5), 1 === pk.aKV ? "✅ " + aKU + " vouched for " + a5c + "." + (pk.aKX ? " ⚖️ The punishment of " + a5c + " was refunded." : "") : "🚩 " + aKU +
				" reported " + a5c + "." + (pk.aKX ? " ⚖️ " + a5c + " was punished." : "")) : 5 === pk.id ? aKT[pk.aKV] : 6 === pk.id ? "You are about to mention " + pk.value + " player" + (1 === pk.value ? "" : "s") +
			". This action will cost " + (Math.max(pk.value, 1) / 100).toFixed(2) + " Gold. Proceed? (yes / no)" : 7 === pk.id ? pk.s : void 0
	}, this.q6 = function(pk, aKY) {
		return {
			pk: pk,
			s: aKY,
			aKZ: 0,
			fontSize: 4 === pk.id ? .8 : 1,
			qE: 0,
			aKa: pk.id ? bE.rJ : bE.qa
		}
	}, this.yj = function(player, yh) {
		return (yh ? "(" + (player.elo / 10).toFixed(1) + ") " : "") + __fx.nameFilter.filter(player.username)
	}, this.yk = function(yl) {
		return aKR[yl]
	}, this.aKb = function(yl, a8f) {
		return yl < 3 || 7 === yl ? aKS[yl][0] : 4 === yl ? aKS[yl][a8f < 1 ? 0 : a8f < 10 ? 1 : 2] : aKS[yl][a8f < 10 ? 0 : 1]
	}, this.aKc = function(a8f) {
		return 0 === a8f
	}, this.ym = function(qD) {
		return !!bq.ps && qD.pm === bq.ps.pm
	}, this.aKd = function(pu, aKe, aKf) {
		var a5a = [];
		loop: for (var aC = aKe; aC < aKf; aC++) {
			var a5b = bD.pi.pw(pu[aC].username);
			if (a5b) {
				for (var g5 = a5a.length - 1; 0 <= g5; g5--)
					if (a5b === a5a[g5].name) {
						a5a[g5].hE++;
						continue loop
					} a5a.push({
					name: a5b,
					hE: 1
				})
			}
		}
		if (a5a.sort(function(g4, g5) {
				return g5.hE - g4.hE
			}), 0 === a5a.length) return "";
		for (var pe = a5a[0].name + ": " + a5a[0].hE, aC = 1; aC < a5a.length; aC++) pe += "   " + a5a[aC].name + ": " + a5a[aC].hE;
		return pe
	}, this.aKg = function(yl, a8f, aJG) {
		return 0 === eL[yl].length ? "Rank: " + (a8f + 1) : eL[yl] + " Rank: " + (a8f + 1) + (3 !== yl && aJG < 100 ? "   " + eL[3] + " Rank: " + (aJG + 1) : "")
	}, this.aKh = function(pm) {
		aKi(bq.z.q2, pm), aKi(bq.message.aKj(), pm, 1), bq.q0.aKh(pm)
	}, this.aJW = function(username) {
		var username = this.aKm(username);
		username && (username = "[" + username + "] " + function(username) {
			var fa = username.indexOf("["),
				fp = username.indexOf("]", fa);
			for (; 0 <= fa && fa < fp;) username = username.substring(0, fa) + username.substring(fp + 1), fa = username.indexOf("["), fp = username.indexOf("]", fa);
			return (username = username.replace(new RegExp("[\\[\\]]", "g"), "")).replace(new RegExp("\\s+", "g"), " ").trim()
		}(String(bm.buffer.data[122].value)), bm.s7.q9(122, username.trim().slice(0, 20)))
	}, this.aKm = function(username) {
		var fa = username.indexOf("["),
			fp = username.indexOf("]");
		return !(fa < 0 || fp - fa <= 1 || 8 < fp - fa) && (username = username.substring(fa + 1, fp).trim()).length ? username : null
	}
}

function aJ5() {
	var vi = 0,
		aKp = 0,
		aKq = 0,
		aKr = null,
		aKs = null;

	function aKv(qD, aKw, aKx) {
		var pe = __fx.nameFilter.filter(qD.username);
		return (pe += "   " + bq.ly.aKg(qD.yl, qD.a8f, qD.aJG)) + function(qD) {
			qD = qD.a15;
			if (qD < 1e3) return "   Gold: " + qD;
			if ((qD %= 1024) < 1e3) return "   Gold: " + qD + "k";
			return "   Gold: " + (qD - 999) + "M"
		}(qD) + ("   IP: " + bI.fC.a3z(qD.aJH, 2)) + ("   " + ["🟥 Offline", "🟩 Online"][aKx ? aKp : aKu(qD, aKw)])
	}

	function aKu(qD, aKw) {
		return aKp = aKw || bq.pu.pv(qD.pm) ? 1 : 0
	}
	this.yb = 0, this.aKt = function() {
		!vi || aKp === aKu(aKs) && aKq === aKs.a15 || (aKq = aKs.a15, aKr.show(-1, -1, aKv(aKs, 0, 1), 1, 1, aKs.color))
	}, this.yo = function(e, qD, aKw) {
		var rect = e.getBoundingClientRect();
		this.show(rect.left, rect.top, qD, 0, aKw), e.addEventListener("mouseleave", function remove() {
			e.removeEventListener("mouseleave", remove), bq.ya && bq.ya.vH(1)
		}), this.yb = aKw
	}, this.show = function(fs, fu, qD, vy, aKw) {
		aKr = aKr || new vv, aKq = (aKs = qD).a15, aKr.show(fs, fu, aKv(qD, aKw), vy, 0, aKs.color), vi = 1
	}, this.vH = function(w4) {
		this.yb = 0, aKr && aKr.vH(w4) && (vi = 0, aKs = null)
	}
}

function aJ3() {
	function aL1() {
		var fR, mapSeed;
		u.xS(29) && (bq.z.aJD && 1 === bq.z.aJE && u.xS(29).aL3(), bq.z.aJD = 0, u.xS(29).xT(), fR = bV.fR, mapSeed = bV.mapSeed, u.xS(29).aL4(), fR === bV.fR && mapSeed === bV.mapSeed || bq.y7.aL5(), bq.ya.aKt())
	}
	this.xE = 0, this.aJE = 2, this.aIw = {
		fR: 0,
		mapSeed: 0,
		xu: 0,
		yL: 0,
		spawningSeed: 0,
		a5I: -1,
		a69: 0,
		aKK: 0,
		aJd: 0,
		aJe: null,
		a9s: 0,
		a9Z: 0,
		aKL: 0
	}, this.q2 = [], this.qB = 300, this.q3 = 1048575, this.aJD = 0, this.aKz = [0, 0], this.aL0 = function() {
		aL1(), bq.aIv.dv(), __fx.lobbyReminders.check()
	}, this.aK8 = function() {
		bq.aIv.aK8(), aL1(), __fx.lobbyReminders.check()
	}, this.aL6 = function() {
		0 === this.aJE && u.xS(29).aL7()
	}
}

function aIy() {
	var aL8 = 256,
		aL9 = 18,
		aLA = [],
		aLD = 0;

	function aLO(aLM) {
		aLM && (aLD = 0)
	}

	function a0T(key, aLF, fs, fu, yT) {
		var canvas = document.createElement("canvas"),
			p9 = (canvas.width = canvas.height = aL8, canvas.getContext("2d", {
				alpha: !1
			})),
			p9 = (p9.imageSmoothingEnabled = !0, p9.drawImage(aLF, fs, fu, yT, yT, 0, 0, aL8, aL8), {
				key: key,
				canvas: canvas,
				ib: 0
			});
		return aLA.push(p9), aLA.length > aL9 && function(aLT) {
			for (var fl = aLA.length, aC = 0; aC < fl; aC++) {
				var hJ = aLA[aC];
				if (!hJ.ib && hJ !== aLT) return hJ.canvas.width = hJ.canvas.height = 0, aLA.splice(aC, 1)
			}
		}(p9), p9
	}
	this.y8 = function(fR, mapSeed) {
		return fR + "_" + (bV.aLE(fR) ? mapSeed : 0)
	}, this.yP = function(fR, mapSeed) {
		for (var key = this.y8(fR, mapSeed), aLF = null, aC = aLA.length - 1; 0 <= aC; aC--) {
			var hJ = aLA[aC];
			if (hJ.key === key) {
				if (!hJ.ib) return hJ.ib = 1, aLA.splice(aC, 1), aLA.push(hJ), hJ.canvas;
				aLF = hJ
			}
		}
		return aLF ? ((fR = a0T(key, aLF.canvas, 0, 0, aL8)).ib = 1, fR.canvas) : null
	}, this.q1 = function(canvas) {
		for (var aC = aLA.length - 1; 0 <= aC; aC--)
			if (aLA[aC].canvas === canvas) {
				aLA[aC].ib = 0;
				break
			} canvas.parentNode && u.removeChild(canvas.parentNode, canvas)
	}, this.aJA = function() {
		for (var aC = aLA.length - 1; 0 <= aC; aC--) this.q1(aLA[aC].canvas)
	}, this.eq = function() {
		if (bq.fI && !(bi.el < aLD)) {
			for (var self, fR, em, tj = bq.tj.tj, y5 = bq.pR.y5, fl = y5.length, aLG = 0, aC = 0; aC < fl; aC++) {
				var y9 = tj[y5[aC]],
					key = this.y8(y9.fR, y9.mapSeed);
				if (! function(key) {
						for (var aC = aLA.length - 1; 0 <= aC; aC--)
							if (aLA[aC].key === key) return 1;
						return
					}(key)) {
					key = function(fR, key) {
						var eU = bV.aLK.ye(fR);
						if (eU < 0) return -1;
						var aLL = bV.aLL,
							aLM = aLL.get(eU, 1);
						if (aLM) return (fR = bV.aLK.aLP(fR, aLM)) ? (aLM = Math.min(fR.width, fR.height), a0T(key, fR, fR.width - aLM >> 1, fR.height - aLM >> 1, aLM), fR.width = fR.height = 0, 1) : 0;
						aLL.aLN(eU, 1) || aLL.a0X(eU, 1, aLO);
						return 0
					}(y9.fR, key);
					if (!(0 <= key)) return self = this, fR = y9.fR, y9 = y9.mapSeed, em = void 0, em = performance.now(),
						function(self, fR, mapSeed) {
							var aLF = bV.aLR(fR, mapSeed),
								yT = Math.min(aLF.width, aLF.height);
							a0T(self.y8(fR, mapSeed), aLF, aLF.width - yT >> 1, aLF.height - yT >> 1, yT), aLF !== bV.a2m && (aLF.width = aLF.height = 0)
						}(self, fR, y9), u.xS(29).aJy(), self = performance.now(), void(aLD = self + Math.max(Math.min(self - em, 500), 200));
					aLG += key
				}
			}
			aLG && u.xS(29).aJy(), aLD = bi.el + 200
		}
	}, this.aL5 = function() {
		aLD = performance.now() + 200
	}
}

function aJ7() {
	var aLU = 0,
		aLV = "",
		aLW = 0,
		aLX = 0,
		aLY = "";

	function aLb(aKY) {
		b1.aJw.aJx(3, aKY)
	}

	function aLa(s) {
		s = bq.pg.ph(s);
		return s.length ? s.join(" ") + " " : ""
	}

	function aLn(j) {
		return new RegExp("^@([-\\w]{5}|\\[[-\\w]{1,6}\\])$").test(j) || c0.pT.qN(j)
	}

	function aLe(s) {
		var aLm = new RegExp("\\B@[-\\w\\[\\]]+", "g");
		return s.match(aLm)
	}
	this.a4m = function(s) {
		var h, aLf, aLZ;
		if (aLU) return aLU = 0, "yes" === (aLZ = s.toLowerCase()) || "y" === aLZ ? (aLY = aLa(aLV), void aLb(aLV)) : (aLY = "", void bq.message.aJr({
			id: 5,
			aKV: 7
		}));
		aLY = aLa(s), !(s.indexOf("@") < 0) && (aLZ = aLe(s)) ? (aLV = s, h = bq.pu.xw.slice(), function(aLd, aLf, s) {
			if (!aLW) return;
			for (var fl = aLf.length, aC = 0; aC < fl; aC++) 2 === aLf[aC].id && (s = s.replace(aLd[aLf[aC].eU], "@" + aLf[aC].gD));
			return aLU = 1, aLb((aLV = s).slice(0, 126) + "|"), 1
		}(aLZ, aLf = function(aLd) {
			for (var aLf = [], fl = (aLX = aLW = 0, aLd.length), aC = 0; aC < fl; aC++) {
				var j = aLd[aC],
					m4 = j.length;
				bD.pi.startsWith(j, "@[") ? m4 <= 9 && bD.pi.a8D(j, "]") && aLf.push({
					id: 0,
					gD: j.substring(2, m4 - 1).toUpperCase()
				}) : 6 === m4 && (aLX++, aLf.push({
					id: 1,
					gD: bJ.fC.fD(j.substring(1), 5)
				}))
			}
			return aLf
		}(aLZ), s) || (0 === aLf.length || aLZ.length === aLX ? aLb(s) : (function(h, aLf) {
			var m4 = aLf.length;
			if (0 === m4) return;
			var fl = h.length;
			loop: for (var aC = fl - 1; 0 <= aC; aC--) {
				for (var g4 = 0; g4 < m4; g4++)
					if (0 === aLf[g4].id) {
						if (aLf[g4].gD === bD.pi.pw(h[aC].username)) continue loop
					} else if (1 === aLf[g4].id && aLf[g4].gD === h[aC].pm) continue loop;
				h[aC] = h[--fl], h.pop()
			}
		}(h, aLf), aLZ = h.length, aLY = "", aLU = 1, bq.message.aJr({
			id: 6,
			value: aLZ
		})))) : aLb(s)
	}, this.aLk = function() {
		return aLU
	}, this.aLl = function() {
		return aLY
	}, this.ph = function(s) {
		var aLm = new RegExp("\\B@(\\{\\w+\\}|[-\\w\\[\\]]+)", "g"),
			aLd = s.match(aLm),
			h = [];
		if (aLd)
			for (var aC = 0; aC < aLd.length; aC++) {
				var j = c0.pT.qN(aLd[aC]) ? aLd[aC].toLowerCase() : aLd[aC];
				aLn(j) && h.indexOf(j) < 0 && h.push(j)
			}
		return h
	}, this.aLo = function(event, e) {
		if ("deleteContentBackward" !== event.inputType) return 0;
		var a0v = e.selectionStart;
		if (a0v !== e.selectionEnd) return 0;
		var pe = e.value.substring(0, a0v),
			m4 = pe.match(new RegExp("\\B@(\\{\\w+\\}|[-\\w\\[\\]]+) $"));
		if (!m4 || !aLn(m4[0].substring(0, m4[0].length - 1))) return 0;
		event.preventDefault();
		event = a0v - m4[0].length;
		return e.value = pe.substring(0, event) + e.value.substring(a0v), e.setSelectionRange(event, event), 1
	}, this.aLp = function(s) {
		s = aLe(s);
		return s ? function(aLd) {
			for (var fl = aLd.length, aC = 0; aC < fl; aC++) {
				var j = aLd[aC];
				if ("@all" === j || "@everyone" === j) return 1
			}
			return 0
		}(s) || function(aLd) {
			for (var aLs = new RegExp("^[0-9]"), a8w = new RegExp("^[0-9]+$"), aC = 0; aC < aLd.length; aC++) {
				var j = aLd[aC].substring(1);
				if (1 <= j.length && j.length <= 3 && aLs.test(j) && !a8w.test(j)) return 1
			}
			return 0
		}(s) : 0
	}, this.aLt = function(s) {
		var aLd = aLe(s);
		if (aLd)
			for (var a6 = new RegExp("^[0-9]+$"), fl = aLd.length, aC = 0; aC < fl; aC++) {
				var j = aLd[aC].substring(1),
					m4 = j.length;
				1 <= m4 && m4 <= 3 && a6.test(j) && (m4 = parseInt(j, 10), !isNaN(m4)) && 0 <= m4 && m4 < bA.data.h.length && (s = s.replace("@" + j, "@" + bA.data.h[m4]))
			}
		return s
	}
}

function aJ6() {
	var aLv, aLw = [],
		aLx = -1,
		aLy = 0,
		aLz = 0;

	function aM3() {
		aLy = bi.el, (3 === this.ys ? aM2 : (aLx = (aLw.length + aLx + 2 * this.ys - 1) % aLw.length, aM1))()
	}

	function aM1() {
		0 !== aLw.length && (aLz = 0, aLv && aLv.yv(), (aLv = new yp(aM3)).q9(aLx, aLw.length), aLv.show(aLw[aLx]), bq.message.resize())
	}

	function aM2() {
		aLz = 1, aLv && aLv.yv(), (aLv = new yw(aM1)).q9(aLw.length), aLv.show(), bq.message.resize()
	}
	this.aJr = function(pk) {
		var qD;
		2 === pk.id && 3 === pk.aKV ? bq.ly.aKh(pk.pm) : (qD = bq.ly.q6(pk, bq.ly.q7(pk)), (5 !== pk.id && 6 !== pk.id || (c0.nM.qA(qD), 5 === pk.id)) && (qD = bi.el < aLy + 2e4, aLx !== aLw.length - 1 && qD || (aLx = aLw.length), __fx.pingFilter
			.isMuted(pk, "s") || (aLw.push(pk), bm.buffer.data[14].value || 7 === pk.id || bt.play(), aLv && (aLz && (bm.buffer.data[13].value || qD) ? aLv.q9(aLw.length) : aM1()))))
	}, this.show = function() {
		aM2()
	}, this.vH = function() {
		aLx = aLw.length - 1, aLv && aLv.yv(), aLv = null
	}, this.resize = function() {
		aLv && aLv.resize()
	}, this.aKj = function() {
		return aLw
	}
}

function aJ4() {
	var aM4 = null,
		aM5 = null,
		aM6 = 0,
		aM7 = null;

	function aME(title, aMR, u5, backgroundColor) {
		title = new x(title, u5, backgroundColor);
		return by.vn(title.button, aMR), title
	}

	function aMD() {
		return bI.fC.a3z(aM5.pm, 5)
	}

	function aMP() {
		return +(0 === aM5.yl || bq.ly.ym(aM5))
	}

	function aMO() {
		aMP() || (aM5.yn = bm.a0F.a0S(aMD()), bq.z.aJD += 1 === bq.z.aJE, bq.z5.vH())
	}

	function aMF() {
		0 !== aM5.yl && (bq.z5.vH(), u.v(8, 29, new wT(25, {
			action: 0,
			pm: bI.fC.a3z(aM5.pm, 5),
			wR: 0
		}, 29)))
	}

	function aML() {
		return !bq.ps || bq.ly.ym(aM5) ? 1 : 0
	}

	function aMH() {
		return aML() ? 1 : +bs.aMT(bI.fC.a3z(aM5.pm, 5))
	}

	function aMG(aMU) {
		aMH() || (bs.aMV(bI.fC.a3z(aM5.pm, 5), aMU), bq.z5.vH())
	}

	function aMJ() {
		var fs, fu;
		aMH() || (fs = aM4.fs, fu = aM4.fu, bq.z5.vH(), aM4 = new yx([aME(L(170), L(171), function() {
			aMG(0)
		}, 0), aME(L(172), L(173), function() {
			bq.z5.vH()
		}, 0)], 2), aMQ(fs, fu), aM6 = 2)
	}

	function aMA(xu) {
		return bq.tj.aK0(aM5.pm, xu)
	}

	function aMK(xu) {
		aML() || (bq.tj.a0F(aM5.pm, aMA(xu) ? 0 : xu), bq.z5.vH())
	}

	function aMN() {
		var p0;
		return !aML() && (p0 = bD.pi.pw(aM5.username)) ? +(p0 === bD.pi.pw(bq.ps.aJN)) : 1
	}

	function aMM() {
		aMN() || (b1.aJw.aJx(2, aM5.pm), bq.z5.vH())
	}

	function aMI() {
		29 === u.wS && u.a65().pg(bI.fC.a3z(aM5.pm, 5))
	}

	function aMQ(fs, fu, z8) {
		aM4.show(fs, fu, z8), bq.ya.show(aM4.fs, aM4.fu, aM5, 1)
	}
	this.aM8 = function(e, qD) {
		aM5 = qD;
		var aM9 = aMA(aM6 = 1),
			aMB = aMA(2),
			aMC = bm.a0F.yn(aMD());
		aM4 = new yx([aME(L(148), L(149), aMF, 0 === qD.yl ? 1 : 0), aME(L(150), L(151), function() {
			aMG(1)
		}, aMH()), aME(L(152), L(153), aMI, 0), aME(L(154), L(155), aMJ, aMH()), aME(L(aM9 ? 156 : 157), L(aM9 ? 158 : 159), function() {
			aMK(1)
		}, aML()), aME(L(aMB ? 160 : 161), L(aMB ? 162 : 163), function() {
			aMK(2)
		}, aML()), aME(L(164), L(165), aMM, aMN()), aME(L(aMC ? 166 : 167), L(aMC ? 168 : 169), aMO, aMP())], 2), aMQ((aM7 = {
			clientX: e.clientX,
			clientY: e.clientY
		}).clientX, aM7.clientY, 1)
	}, this.a6w = function(code) {
		if (29 !== u.wS) return !1;
		if (!aM5) return !1;
		if (!(code.length < 1))
			if ("Escape" === code) this.vH();
			else if (bD.pi.startsWith(code, "Numpad") || bD.pi.startsWith(code, "Digit")) {
			code = parseInt(code[code.length - 1], 10);
			if (!isNaN(code))
				if (0 === aM6) this.aM8(aM7, aM5);
				else {
					if (!aM4) return !1;
					2 === aM6 ? 1 === code ? aMG(0) : this.vH() : code <= 1 ? aMF() : 2 === code ? aMG(1) : 3 === code ? (aMI(), this.vH()) : 4 === code ? aMJ() : code <= 6 ? aMK(5 === code ? 1 : 2) : (7 === code ? aMM : aMO)()
				}
		}
		return !0
	}, this.vH = function() {
		aM6 = 0, aM4 && aM4.vH(), aM4 = null, bq.ya.vH(), by.vH()
	}
}

function aJ8() {
	var aMW = [],
		aMX = [],
		aMY = {},
		aMZ = {};

	function aMe(vF) {
		var h = aMY[vF.aMd.pm];
		h && 0 <= (vF = h.indexOf(vF)) && h.splice(vF, 1)
	}

	function aMb(qD) {
		for (var s = qD.s, aMa = [];;) {
			var ev = function aMf(s, position) {
				position = s.indexOf("@", position);
				if (position < 0) return -1;
				var pe = s.substring(position + 1, position + 6);
				if (5 !== pe.length) return aMf(s, position + 1);
				var aMs = new RegExp("^[a-zA-Z0-9_-]+$");
				if (!aMs.test(pe)) return aMf(s, position + 1);
				aMs = s.substring(position + 6, position + 7);
				if (1 !== aMs.length) return position;
				pe = new RegExp("^[ :!.]+$");
				if (!pe.test(aMs)) return aMf(s, position + 1);
				return position
			}(s, 0);
			if (-1 === ev) {
				aMa.push(aMg(s, qD));
				break
			}
			0 === ev ? aMa.push(aMh(s.substring(1, 6), qD, ev)) : (aMa.push(aMg(s.substring(0, ev), qD)), aMa.push(aMh(s.substring(ev + 1, ev + 6), qD, ev))), s = s.substring(ev + 6)
		}
		return aMa
	}

	function aMh(pe, qD, ev) {
		var pe = aMi(pe),
			vF = (0 === ev && 0 === qD.pk.id && qD.qE && (qD.fontSize = bq.ly.aKb(pe.yl, pe.a8f), qD.aKZ = bq.ly.aKc(pe.a8f)), document.createElement("span"));
		return vF.style.display = "inline-block", vF.style.cursor = "pointer", vF.style.margin = "0", vF.style.font = "inherit", vF.style.minWidth = vF.style.minHeight = "1em", vF.aMd = {
			qD: qD,
			ev: ev,
			pm: pe.pm
		}, aMj(vF, pe), (aMY[pe.pm] || (aMY[pe.pm] = [])).push(vF), vF
	}

	function aMj(vF, aJI) {
		var qD = vF.aMd.qD;
		vF.textContent = function(aJI, qD, ev) {
				if (aJI.aMl) return aJI.aMl--, ev = 2 === qD.pk.id || (3 === qD.pk.id || 4 === qD.pk.id) && 0 !== ev, __fx.nameFilter.filter(aJI.username) + (ev ? " (" + __fx.nameFilter.filter(aJI.aJU) + ")" : "");
				if (qD.pk.aKl) return "Redacted " + bI.fC.a3z(aJI.pm, 2);
				return __fx.nameFilter.filter(aJI.username)
			}(aJI, qD, vF.aMd.ev), vF.style.color = bq.ly.yk(aJI.yl), vF.style.textShadow = 11 !== aJI.yl ? "none" : "-1px -1px 0 lightgray,1px -1px 0 lightgray,-1px 1px 0 lightgray,1px 1px 0 lightgray", vF.style.textDecoration = bq.ly.ym(aJI) ?
			"underline" : "none", aJI.yn && (vF.style.textDecorationLine = "underline", vF.style.textDecorationStyle = "dotted"), vF.style.fontWeight = bq.ly.aKc(aJI.a8f) ? "bold" : "inherit", vF.onclick = function(e) {
				bq.z5.aM8(e, aJI)
			}, bM.uH() || (vF.onmouseover = function(e) {
				bq.ya.yo(e.target, aJI)
			})
	}

	function aMg(s, qD) {
		var vF = document.createElement("span");
		return vF.textContent = s, vF.style.color = qD.aKa, vF.style.margin = "0", vF.style.font = "inherit", vF
	}

	function aMi(pe) {
		var pm = bJ.fC.fD(pe, 5),
			aJI = bq.pu.pv(pm);
		if (aJI) {
			for (aMW.push(aJI); 75 < aMW.length;) aMW.shift();
			return aJI
		}
		for (var aJB = bq.pu.aJB, aC = aJB.length - 1; 0 <= aC; aC--)
			if (pm === (aJI = aJB[aC]).pm) return aMW.push(aJI), aJI;
		for (aC = aMW.length - 1; 0 <= aC; aC--)
			if (pm === (aJI = aMW[aC]).pm) return aMW.push(aJI), aJI;
		return aMn(pm, null)
	}

	function aMn(pm, name) {
		return aMZ[pm] || (aMZ[pm] = bq.pu.aJJ(pm, name || "Player " + bI.fC.a3z(pm, 2), 1, 999999, 999999, 0, 0, 0, 0, 1))
	}

	function aMr(pm, name) {
		var aJI;
		name && !bq.pu.pv(pm) && ((aJI = function(pm) {
			for (var aJB = bq.pu.aJB, aC = aJB.length - 1; 0 <= aC; aC--)
				if (pm === aJB[aC].pm) return aJB[aC];
			for (aC = aMW.length - 1; 0 <= aC; aC--)
				if (pm === aMW[aC].pm) return aMW[aC];
			return aMZ[pm] || null
		}(pm)) ? aJI.username !== name && (aJI.username = aJI.aJN = name, bq.q0.aJM(pm)) : aMn(pm, name))
	}

	function aMw(aJI, aJT, pm) {
		pm === aJI.pm && (aJI.aJU || (aJI.aJU = aJI.username), aJI.username = aJI.aJN = aJT)
	}
	this.yv = function() {
		aMZ = aMY = aMX = null
	}, this.transform = function(qD) {
		for (var tV = document.createElement("div"), aMa = aMb(qD), aC = 0; aC < aMa.length; aC++) tV.appendChild(aMa[aC]);
		0 === qD.pk.id && (tV.vx143 = qD.pk, aMX.push(tV)), tV.style.margin = "0.6em 0.6em", qD.qE && (tV.style.marginLeft = tV.style.marginRight = "inherit"), tV.style.font = "inherit";
		var aMc = 0 < qD.pk.id;
		return qD.aKZ && (tV.style.fontWeight = "bold"), aMc && (tV.style.paddingLeft = "0.7em"), aMc && (tV.style.fontStyle = "italic"), tV.style.fontSize = qD.fontSize.toFixed(2) + "em", tV
	}, this.q1 = function(tV) {
		var aC = aMX.indexOf(tV);
		0 <= aC && aMX.splice(aC, 1);
		for (var e = tV.firstChild; e; e = e.nextSibling) e.aMd && aMe(e)
	}, this.aJM = function(pm) {
		var h = aMY && aMY[pm];
		if (h)
			for (var aJI = aMi(bI.fC.a3z(pm, 5)), aC = h.length - 1; 0 <= aC; aC--) h[aC].parentNode ? aMj(h[aC], aJI) : h.splice(aC, 1)
	}, this.aMp = function(aMq) {
		!aMq || 4 < aMq.id || (aMr(aMq.pm, aMq.pn), aMq.po && aMr(aMq.target, aMq.po))
	}, this.aMv = function(aMq) {
		if (aMq && (2 === aMq.id && 1 === aMq.aKV || 3 === aMq.id && 2 === aMq.aKV)) {
			var pm = 3 === aMq.id ? aMq.target : aMq.pm;
			if (!bq.pu.pv(pm)) {
				for (var aJT = (3 === aMq.id ? aMq.po : aMq.pn) || "Redacted " + bI.fC.a3z(pm, 2), aJB = bq.pu.aJB, aC = aJB.length - 1; 0 <= aC; aC--) aMw(aJB[aC], aJT, pm);
				for (aC = aMW.length - 1; 0 <= aC; aC--) aMw(aMW[aC], aJT, pm);
				aMZ[pm] && aMw(aMZ[pm], aJT, pm), this.aJM(pm)
			}
		}
	}, this.aKh = function(pm) {
		for (var aMx = aMX, aC = aMx.length - 1; 0 <= aC; aC--) {
			var fo = aMx[aC];
			if (fo.vx143.pm === pm) {
				for (; fo.firstChild;) fo.firstChild.aMd && aMe(fo.firstChild), u.removeChild(fo, fo.firstChild);
				fo.vx143.s = "[Redacted Message]";
				for (var aMa = aMb(bq.ly.q6(fo.vx143, bq.ly.q7(fo.vx143))), g4 = 0; g4 < aMa.length; g4++) fo.appendChild(aMa[g4]);
				aMx.splice(aC, 1)
			}
		}
	}
}

function cY() {
	var aCk, aMy, aMz;

	function aN4(aC) {
		var button = aZ.pC[aC],
			fs = button.fs,
			fu = button.fu,
			j = button.j,
			k = button.k,
			fxSmooth = (zr.fillStyle = button.aN2, __fx.utils.clipRounded(zr, fs, fu, j, k, .1 * k));
		zr.fillRect(fs, fu, j, k), aC === aCk && (zr.fillStyle = aMz, zr.fillRect(fs, fu, j, k)), fxSmooth && zr.restore(), zr.lineWidth = bf.a3g, zr.strokeStyle = aMy, fxSmooth ? __fx.utils.strokeRounded(zr, fs, fu, j, k, bf.a3g, .1 * k) : zr
			.strokeRect(fs, fu, j, k),
			function(button) {
				var fs = button.fs,
					fu = button.fu,
					j = button.j,
					k = button.k;
				bD.tp.textAlign(zr, 1), bD.tp.textBaseline(zr, 1), zr.font = button.font, zr.fillStyle = aMy, zr.fillText(button.aKY, Math.floor(fs + j / 2), Math.floor(fu + k / 2 + .1 * button.fontSize))
			}(button)
	}
	this.j = 0, this.k = 0, this.fu = 0, this.gap = 0, this.dv = function() {
		aCk = -1, aMy = bE.qa, aMz = "rgba(255,255,255,0.16)", this.pC = new Array(7), this.k = Math.floor((a1.a2.j1() ? .123 : .093) * i.j2), this.j = Math.floor((a1.a2.j1() ? 3.96 : 4.2) * this.k), this.gap = Math.floor(.025 * this.j);
		var aN0 = Math.floor(.26 * this.k),
			aN1 = bD.tp.vs(1, aN0);
		this.pC[0] = {
			fs: 0,
			fu: 0,
			j: Math.floor(.6 * this.j - this.gap / 2),
			k: this.k,
			aKY: "Multiplayer",
			font: aN1,
			aN2: "rgba(22,88,22,0.8)",
			fontSize: aN0
		}, aN0 = Math.floor(.18 * this.k), aN1 = bD.tp.vs(1, aN0), this.pC[1] = {
			fs: 0,
			fu: 0,
			j: this.j - this.pC[0].j - this.gap,
			k: this.k,
			aKY: "Single Player",
			font: aN1,
			aN2: "rgba(22,88,88,0.8)",
			fontSize: aN0
		}, this.pC[2] = {
			fs: 0,
			fu: 0,
			j: this.j,
			k: Math.floor(.3 * this.k),
			aKY: "",
			font: this.pC[1].font,
			aN2: "rgba(100,0,0,0.8)",
			fontSize: this.pC[1].fontSize
		}, this.pC[3] = {
			fs: 0,
			fu: 0,
			j: this.j,
			k: this.k,
			aKY: "Back",
			font: this.pC[0].font,
			aN2: "rgba(0,0,0,0.8)",
			fontSize: this.pC[0].fontSize
		}, this.pC[4] = {
			fs: 0,
			fu: 0,
			j: this.j,
			k: Math.floor(.3 * this.k),
			aKY: "The game was updated!",
			font: this.pC[1].font,
			aN2: "rgba(100,0,0,0.8)",
			fontSize: this.pC[1].fontSize
		}, this.pC[5] = {
			fs: 0,
			fu: 0,
			j: this.pC[0].j,
			k: Math.floor(.8 * this.k),
			aKY: "Reload",
			font: this.pC[0].font,
			aN2: "rgba(0,100,0,0.8)",
			fontSize: this.pC[0].fontSize
		}, this.pC[6] = {
			fs: 0,
			fu: 0,
			j: this.pC[1].j,
			k: this.pC[5].k,
			aKY: "Back",
			font: this.pC[0].font,
			aN2: "rgba(0,0,0,0.8)",
			fontSize: this.pC[0].fontSize
		}, this.aFY()
	}, this.aFY = function() {
		this.fu = Math.floor(.54 * i.k), this.pC[0].fs = Math.floor(.5 * i.j - .5 * this.j), this.pC[1].fs = this.pC[0].fs + this.pC[0].j + this.gap, this.pC[2].fs = this.pC[3].fs = this.pC[0].fs, this.pC[4].fs = this.pC[5].fs = this.pC[0].fs,
			this.pC[6].fs = this.pC[1].fs, this.pC[0].fu = Math.floor(.54 * i.k), this.pC[1].fu = this.pC[0].fu, this.pC[2].fu = Math.floor((i.k - this.pC[2].k - this.pC[3].k - this.gap) / 2), this.pC[3].fu = this.pC[2].fu + this.pC[2].k + this
			.gap, this.pC[4].fu = Math.floor((i.k - this.pC[4].k - this.pC[5].k - this.gap) / 2), this.pC[5].fu = this.pC[6].fu = this.pC[4].fu + this.pC[4].k + this.gap
	}, this.aN3 = function() {
		aN4(0), aN4(1)
	}, this.aN5 = function() {
		aN4(2), aN4(3)
	}, this.aN6 = function() {
		aN4(4), aN4(5), aN4(6)
	}, this.a6O = function(fs, fu, nX) {
		var aC = -1;
		return 0 === ab.a61() ? aC = this.a6s(fs, fu, 0, 2) : 3 === ab.a61() ? aC = this.a6s(fs, fu, 3, 1) : 5 === ab.a61() && (aC = this.a6s(fs, fu, 5, 2)), aCk !== aC && (aCk = aC, nX) && (bi.e2 = !0), -1 !== aC && (aU.reset(), !0)
	}, this.a6s = function(fs, fu, aN7, size) {
		for (var aC = aN7; aC < aN7 + size; aC++)
			if (fs >= this.pC[aC].fs && fu >= this.pC[aC].fu && fs <= this.pC[aC].fs + this.pC[aC].j && fu <= this.pC[aC].fu + this.pC[aC].k) return aC;
		return -1
	}
}

function cZ() {
	var aN9, aNA, aCW, aNB, aNC, aND, aNE, aNF, aNG, aCV, aNH, aNI, aNJ, aNK = 1,
		aNM = 0;

	function aNP(aNQ) {
		aNQ ? aNJ = (aNJ + 1) % b1.z.aNR : (b1.z.close(aNJ, 3280), aNK ? aNK = 0 : (aNJ = (aNJ + 1) % b1.z.aNR, b1.z.close(aNJ, 3280))), aNI = bi.el, aa.aNO = aNM, b1.z.aNS(aNJ, 4, 1) && b1.aJw.aNT(aNJ)
	}

	function aNU() {
		if (0 !== aNJ) return 1 === aNJ && __fx.customLobby.isActive() ? (p.a6D(3249), __fx.customLobby.setActive(!1)) : void aNP();
		p.a6D(3249)
	}

	function aNZ(fu, aFG, xE) {
		var oC = Math.floor((i.j - aNB) / 2) + aNE,
			oP = oC + Math.floor(xE * (aNB - 2 * aNE));
		zr.lineWidth = aFG, zr.beginPath(), zr.moveTo(oC, fu), zr.lineTo(oP, fu), zr.lineTo(Math.floor(oC - aNE + xE * aNB), fu + aCW), zr.lineTo(oC - aNE, fu + aCW), zr.closePath()
	}
	this.fE = 1, this.aNN = 0, this.aNO = 0, this.dv = function() {
		bX.turnstile.fA(), ab.setState(6), aN9 = 0, aNA = 1, aNF = "rgba(0,220,120,0.4)", aNG = "rgba(0,0,0,0.8)", this.resize(), bi.e2 = !0, aNK = 1, aNJ = this.fE - 1, aNM = 0, aNP(1)
	}, this.resize = function() {
		aNB = Math.floor((a1.a2.j1() ? .5 : .25) * i.j2), aNC = aNB + 12, aCW = Math.floor(.125 * aNB), aNE = 3 * aCW, aND = Math.floor(.225 * aNB), aNH = Math.floor(.3 * aCW), aCV = bD.tp.vs(0, aNH)
	}, this.a68 = function(od) {
		od === aNJ && aNU()
	}, this.hz = function(fs, fu) {
		var oC = Math.floor((i.j - aNC) / 2),
			oD = Math.floor(.5 * (i.k - bf.gap - aCW - aND)) + aCW + bf.gap;
		return oC < fs && fs < oC + aNC && oD < fu && fu < oD + aND && (this.a73(), aZ.a6O(fs, fu, !1), !0)
	}, this.a73 = function() {
		b1.z.a6E(3260), __fx.customLobby.setActive(false), u.z.a0()
	}, this.eq = function() {
		6 === ab.a61() && (bi.el > aNI + 12e3 && aNU(), 100 < (aN9 += .07 * aNA * (aN9 < 16 ? 5 + aN9 : 84 < aN9 ? 105 - aN9 : 17)) ? (aN9 = 100, aNA = -1) : aN9 < 0 && (aN9 = 0, aNA = 1), aNF = "rgba(0," + Math.floor(190 - 1.9 * aN9) + "," +
			Math.floor(120 - 1.2 * aN9) + "," + (.4 + .004 * aN9) + ")", aNG = "rgba(0," + Math.floor(1.9 * aN9) + "," + Math.floor(1.2 * aN9) + "," + (.8 - .004 * aN9) + ")", bi.e2 = !0)
	}, this.zq = function() {
		var fs = Math.floor((i.j - aNC) / 2),
			fu = Math.floor(.5 * (i.k - bf.gap - aCW - aND));
		! function(title, fu, aFG, xE) {
			zr.fillStyle = aNG, aNZ(fu, aFG, 1), zr.fill(), zr.fillStyle = aNF, aNZ(fu, aFG, xE), zr.fill(), zr.strokeStyle = bE.qa, __fx.settings.smoothUI && (zr.strokeStyle = "rgba(255, 255, 255, 0.3)", zr.lineJoin = "round"), aNZ(fu, aFG, 1),
				zr.stroke(), zr.lineJoin = "miter",
				function(aNb, fu) {
					bD.tp.textAlign(zr, 1), bD.tp.textBaseline(zr, 1), zr.font = aCV, zr.fillStyle = bE.qa, zr.fillText(aNb, Math.floor(.5 * i.j), Math.floor(fu + .58 * aCW))
				}(title, fu)
		}(L(174), fu, 3, aN9 / 100),
		function(fs, fu, j, k, aKY) {
			zr.fillStyle = bE.qV, zr.beginPath(), __fx.settings.smoothUI && zr.roundRect ? zr.roundRect(fs, fu, j, k, .1 * k) : zr.rect(fs, fu, j, k), zr.fill(), zr.lineWidth = 3, zr.strokeStyle = __fx.settings.smoothUI ?
				"rgba(255, 255, 255, 0.3)" : bE.qa, zr.stroke();
			var fl = Math.floor(.3 * k);
			bD.tp.textAlign(zr, 1), bD.tp.textBaseline(zr, 1), zr.font = bD.tp.vs(0, fl), zr.fillStyle = bE.qa, zr.fillText(aKY, Math.floor(fs + j / 2), Math.floor(fu + k / 2 + .1 * fl))
		}(fs, fu + aCW + bf.gap, aNC, aND, L(50))
	}
}

function ca() {
	var a5v = 0;
	this.dv = function() {
		aZ.dv(), a5v = 0
	}, this.setState = function(aNc) {
		a5v = aNc
	}, this.a61 = function() {
		return a5v
	}, this.aNd = function() {
		this.setState(8), u.y()
	}, this.a6w = function(e) {
		if (!bV.aNe) return !1;
		if (!(bi.el < 400)) {
			if ("Enter" === e.key || "Escape" === e.key) {
				if (this.aNf()) return !0;
				if ("Enter" === e.key) {
					if (0 === a5v) return !0;
					if (7 === a5v) return !0
				}
			}
			return !1
		}
	}, this.aNg = function() {
		bc.resize()
	}, this.aNf = function() {
		return !!bc.vH()
	}, this.hz = function(fs, fu) {
		!bV.aNe || bc.hz(fs, fu) || 6 === a5v && aa.hz(fs, fu) || bb.hz(fs, fu) || aU.hz(fs, fu)
	}, this.a6O = function(fs, fu) {
		!aU.aFR && aZ.a6O(fs, fu, !0) || aU.a6O(fs, fu)
	}, this.click = function(fs, fu) {
		aU.a6n()
	}, this.a6R = function(fs, fu, deltaY) {}, this.aNh = function() {
		aZ.aFY(), bi.e2 = !0
	}, this.zq = function() {
		8 !== a5v && 10 !== a5v && (zr.imageSmoothingEnabled = !0, this.a2l(), 0 !== a5v && (aU.zq(), aP.zq(), this.aNi(), bb.zq()), 0 !== a5v && 6 === a5v && aa.zq(), bc.zq(), u.zq())
	}, this.a2l = function() {
		var aNk, aNj;
		if (__fx.makeMainMenuTransparent) zr.clearRect(0, 0, i.j, i.k);
		else bV.aNe ? (aNj = i.j / bV.fw, aNk = i.k / bV.fx, zr.setTransform(aNj = aNk < aNj ? aNj : aNk, 0, 0, aNj, Math.floor((i.j - aNj * bV.fw) / 2), Math.floor((i.k - aNj * bV.fx) / 2)), zr.drawImage(bV.a2m, 0, 0), zr.setTransform(1, 0, 0,
			1, 0, 0), zr.fillStyle = bE.qV) : zr.fillStyle = bE.qR, zr.fillRect(0, 0, i.j, i.k)
	}, this.aNi = function() {
		var fu = Math.floor(.3 * i.k),
			canvas = ac.up("territorial.io"),
			it = (it = 1.75 * i.k / canvas.width) * canvas.width < .98 * i.j ? .98 * i.j / canvas.width : it,
			fs = (zr.globalAlpha = .15, zr.imageSmoothingEnabled = !1, Math.floor(.5 * (i.j - it * canvas.width))),
			fs = Math.floor(fs / it),
			fu = Math.floor(fu - .5 * canvas.height * it),
			fu = Math.floor(fu / it);
		zr.setTransform(it, 0, 0, it, fs, fu), zr.drawImage(canvas, fs, fu), zr.setTransform(1, 0, 0, 1, 0, 0), zr.globalAlpha = 1, zr.imageSmoothingEnabled = !0
	}
}

function d0() {
	this.aKK = 0;
	var aNm, aNn, aNo, aNp, aNq, aNr = this.aNl = 0,
		aNs = [],
		aNt = 0,
		aNu = 0;

	function aNy() {
		aNp = aNq = null, aNr = 0, aNs = []
	}

	function aNw(aNz) {
		aNu = aNz ? 0 : 1
	}

	function aO0() {
		if (bV.aLK.aNz(aNp.fR)) return 1;
		(aNu || bi.el > aNt) && (aNy(), ab.setState(0), b1.z.aO2(b1.z.a69, 3290), bi.e2 = !0)
	}

	function aLQ() {
		var aO3 = aNs;
		bq.aIw.aKN(aNp, aNq, aNr), aNy();
		for (var aC = 0; aC < aO3.length; aC++) b1.aBl.aO4(aO3[aC][0], aO3[aC][1])
	}
	this.dv = function(aIw, aKC, aKE) {
		u.y(), bq.yv(), ab.setState(10), aNp = aIw, aNq = aKC, aNr = aKE, this.aKK = aIw.aKK, this.aNl = aKE, aNm = 0, aNn = bi.el + 4500, aNs = [], aNu = 0, aNt = bi.el + bV.aLL.tM.aNv, bV.aLK.a0X(aIw.fR, aNw), b1.z.a69 = aIw.a69, 1 === aKC
			.length ? (b1.z.close(b1.z.fJ, 3281), aNo = 0) : b1.z.fJ === aIw.a69 ? (console.log("direct pass"), aNo = 0) : (console.log("delayed pass"), b1.z.close(b1.z.fJ, 3247), aNo = 2, b1.z.aNS(aIw.a69, 5, 2) && b1.s5.aNx()), zr
			.imageSmoothingEnabled = !0, ab.a2l();
		aKE = ac.up("loading"), aKC = (a1.a2.j1() ? .396 : .25) * i.j2 / aKE.width;
		zr.setTransform(aKC, 0, 0, aKC, Math.floor((i.j - aKC * aKE.width) / 2), Math.floor((i.k - aKC * aKE.height) / 2)), zr.imageSmoothingEnabled = !1, zr.drawImage(aKE, 0, 0), zr.setTransform(1, 0, 0, 1, 0, 0)
	}, this.nV = function() {
		0 < aNo && bi.el > aNn && (aNo--, aNn += 4500, 0 === bi.aO5) && 0 === bi.l6() && b1.z.aNS(b1.z.a69, 5, 2)
	}, this.aO6 = function(od, aD) {
		return !(10 !== ab.a61() || !aNp || (aO0() ? aNs.length ? (aNs.push([od, aD]), aLQ(), 1) : (aLQ(), 0) : (aNp && aNs.push([od, aD]), 1)))
	}, this.aO7 = function() {
		10 === ab.a61() && aNp && 2 <= ++aNm && aO0() && aLQ()
	}
}

function cb() {
	var aO9, canvas, a5C, aOA;

	function aOG(eU, name, aOH, pe) {
		a5C[eU] = name, canvas[eU] = new Image, canvas[eU].onload = function() {
			! function(eU, aOH) {
				var a8k, a8l = null;
				7 === aOH ? a8k = bD.p8.a8n : 9 === aOH ? a8k = bD.p8.a8o : 8 === aOH ? (a8k = bD.p8.a8r, a8l = .1) : 3 === aOH ? (a8k = bD.p8.a8p, a8l = .06) : 5 === aOH ? a8k = bD.p8.a8s : 6 === aOH ? a8k = bD.p8.a8m : 4 === aOH && (a8k = bD.p8
					.a8t);
				canvas[eU] = bD.p8.a8j(canvas[eU], a8k, a8l)
			}(eU, aOH), aOJ()
		}, canvas[eU].onerror = function(e) {
			console.error("Error loading image at index", eU, "Error:", e), aOJ()
		}, canvas[eU].src = "data:image/png;base64," + pe
	}

	function aOJ() {
		aO9--, aOD()
	}

	function aOD() {
		0 === aO9 && (aO9 = -1, aOF(), bi.e2 = !0, canvas[7] = aOA, canvas[8] = aOA, canvas[9] = aOA, canvas[10] = aOA, 5 === u.wS) && u.a65().aOL.resize()
	}

	function aOF() {
		aM.aAI(), bb.aIo([canvas[8], canvas[16], canvas[9], canvas[9], canvas[10]], [2 !== a1.id, 1 !== a1.id, !0, !0, !0]), ak.a3D = new a3E, ak.a3D.dv(), ax.dw()
	}
	this.dv = function() {
		if (void 0 === canvas) {
			aO9 = 29, canvas = new Array(aO9), a5C = new Array(aO9), (aOA = document.createElement("canvas")).width = 1;
			for (var aC = aO9 - (aOA.height = 1); 0 <= aC; aC--) canvas[aC] = aOA;
			aOF(), aOG(0, "exit", 6,
					"iVBORw0KGgoAAAANSUhEUgAAAFYAAABGBAMAAACkrn5fAAAAHlBMVEUAAAAiJCI4OjdcXltoameIioejpqPExsPY29j///9xarZIAAAAyUlEQVRIx+3WQQqCQBTG8TdOB5DUI+S6nRcoPIFhu1bBHGGO4Any3TYxAkWTv1DSYr71D4b5mOE9kWmszkeC/ZptT6Ocl+xj5qgtbVR1iZn9VE2wU2uO2Jryhm2h2OaKbdZgu/NKrXVK7f6q1JpaqTWFYpvrUtqhPTTYpst0aBOv2Drltlxh392iu0U1t5I4biX13PZvF7+zvOFWihXWlNy+aqZ/M3LcivXcds1xK9kKK3GYAVtYe+8CZ/c/7Br9blSNcgn75O/tE26TasUvH0ImAAAAAElFTkSuQmCC"
					), aOG(1, "victory", 6,
					"iVBORw0KGgoAAAANSUhEUgAAADYAAAAKAQMAAADFMz9IAAAABlBMVEUAAAD///+l2Z/dAAAASUlEQVQI12M4lvj+++efLQzHkoH0jxaGI+yMbcIcZxiOpEHoMyD6xx+GHBB9oIIhA0Q/MGCoSAfSBQYMBskP2z9bAOlEIC1hAADJYSFMvxXXTAAAAABJRU5ErkJggg=="), aOG(2, "defeat", 6,
					"iVBORw0KGgoAAAANSUhEUgAAADAAAAAKAQMAAADILU8PAAAABlBMVEUAAAD///+l2Z/dAAAAOklEQVQI12P48efPH5v/DEDyT81/hjMHDhxIkWA4AqV+/PgBpf5JgOWA1B0gdUyC4cefA3+A1AcwBQAlGyu1reW1ZgAAAABJRU5ErkJggg=="), aOG(3, "orders", 6,
					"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"
					), aOG(4, "crown", 4,
					"iVBORw0KGgoAAAANSUhEUgAAANIAAADSCAIAAACw+wkVAAAACXBIWXMAAA7EAAAOxAGVKw4bAAAF0WlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgNS42LWMxNDUgNzkuMTYzNDk5LCAyMDE4LzA4LzEzLTE2OjQwOjIyICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdEV2dD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlRXZlbnQjIiB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iIHhtbG5zOnBob3Rvc2hvcD0iaHR0cDovL25zLmFkb2JlLmNvbS9waG90b3Nob3AvMS4wLyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgQ0MgMjAxOSAoV2luZG93cykiIHhtcDpDcmVhdGVEYXRlPSIyMDIyLTEyLTIzVDE0OjA0OjQ3KzAzOjMwIiB4bXA6TWV0YWRhdGFEYXRlPSIyMDIyLTEyLTIzVDE0OjA0OjQ3KzAzOjMwIiB4bXA6TW9kaWZ5RGF0ZT0iMjAyMi0xMi0yM1QxNDowNDo0NyswMzozMCIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDo1ZmFkNDE3NC03OWNiLTUwNDgtYWIyMi04NThmMGExODUzZTEiIHhtcE1NOkRvY3VtZW50SUQ9ImFkb2JlOmRvY2lkOnBob3Rvc2hvcDo4ZDQ1NTIyYS02MDRlLWYxNDUtYWM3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"
					), aOG(5, "arena", 6, "iVBORw0KGgoAAAANSUhEUgAAACsAAAAKAQMAAAAXYzUQAAAABlBMVEUAAAD///+l2Z/dAAAARklEQVQI12OwqbdXOHyAoabe3uD4AYaURAOLYw4gygZE1dvpAKl/FXZq/g8Y/tUYGAOpY3kGxj4JDMfS7Q3PAKlke4MzCQCHpxoxsfTs8gAAAABJRU5ErkJggg=="),
				aOG(6, "territorial.io", 6,
					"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phjuAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBTDPcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCmGewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADIFMM9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGSK4R4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMsVwDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACZYrgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgEwx3AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAphjuAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBTDPcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCmGewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADIFMM9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGSK4R4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMsVwDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACZYrgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgEwx3AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAphjuAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBTDPcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCmGewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADIFMM9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGSK4R4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMsVwDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACZYrgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgEwx3AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAphjuAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBTDPcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCmGewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADIFMM9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGSK4R4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMsVwDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACZYrgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgEwx3AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAphjuAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBTDPcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCmGewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADIFMM9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGSK4R4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMsVwDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACZYrgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgEwx3AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAphjuAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBTDPcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCmGewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADIFMM9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGSK4R4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMsVwDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACZYrgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgEwx3AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAphjuAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBTDPcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCmGewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADIFMM9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGSK4R4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMsVwDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACZYrgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgEwx3AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAphjuAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBTDPcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCmGewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADIFMM9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGSK4R4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMsVwDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACZYrgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgEwx3AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAphjuAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBTDPcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCmGewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADIFMM9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGSK4R4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMsVwDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACZYrgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgEwx3AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAphjuAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBTDPcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCmGewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADIFMM9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGSK4R4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMsVwDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACZYrgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgEwx3AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAphjuAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBTDPcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCmGewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADIFMM9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGSK4R4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMsVwDwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACZYrgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgEwx3AMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAphjuAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACBTDPcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkCmGewAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADIFMM9AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGSK4R4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMsVwDwAAAAAAAAAAAAAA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jz//+c+xZMmS+PWvfx3Lly9PnQXUssWLF8c3vvGN1BmZM3To0Jg1a1bqDBJp3rx5LF++PHbcccfUKZm2dOnS+PrXv546AwAAAAAAAAAAAACAWlYvdQAAAAAAAAAAAAAAAGxLRUVFcfzxx8fhhx8eBxxwQLRv3z6aNm2aOiuv7bDDDrHffvvFfvvtFyeddFJcddVVsWrVqnjppZdi8eLFcd9998Wrr76aOhMA8t7IkSON9uSAAw44II455piYP39+6hQAAAAAAAAAAAAAAGqR4R4AAAAAAAAAAAAAAPJe7969o0+fPtG9e/fo1KlTNGrUKHVSnVZQUBB77rln7LnnntG3b9+49NJL469//Ws899xz8cQTT8Ttt98eH330UepMAMg7/fv3T53APw0ZMsRwDwAAAAAAAAAAAABAHWe4BwAAAAAAAAAAAACAvNOyZcs49dRT49BDD41u3bpF8+bNUydlWkFBQbRp0ybatGkTJ554Ylx77bXxwgsvxJNPPhn33HNPLF26NHUiAOS83r17x9577506g3864ogjon79+rFhw4bUKQAAAAAAAAAAAAAA1BLDPQAAAAAAAAAAAAAA5IX9998/TjnllDj88MNj//33j3r1XBKfq0pKSuKggw6Kgw46KC688MJYtmxZPPnkk3HXXXfFU089lToPAHLSwIEDUyfwb5o2bRpnn312zJw5M3UKAAAAAAAAAAAAAAC1xKcUAQAAAAAAAAAAAADIWd26dYvBgwfHEUccER06dIiCgoLUSVRTQUFBdOjQITp06BDnnHNOrFixIhYsWBCzZ8+ORYsWpc4DgJzRs2fP1Al8QZ8+fQz3AAAAAAAAAAAAAADUYYZ7AAAAAAAAAAAAAADIKR06dIgzzzwzevfuHZ06dTLWU8e0adMmvve978XZZ58dr776asydOzdmzpwZK1asSJ0GAMkccsghsccee6TO4AsOOuig1AkAAAAAAAAAAAAAANSiwtQBAAAAAAAAAAAAAABQv379GD58eCxcuDD++Mc/xsiRI6Nz585Ge+qwgoKC2GeffWLEiBHx5z//OZ588sk477zzoqioKHUaAGx3/fr1S53AlygtLY3evXunzgAAAAAAAAAAAAAAoJbUSx0AAAAAAAAAsK3df//9sdtuu6XOAHLE9OnT44477kidwSaMGzfOgZR1wG233RYzZ85MnUEeuuWWW2KfffZJnUEVvffee16zAagVRx55ZJx99tlx1FFHRdOmTVPnkEj9+vWjV69e0atXrxg/fnw8/PDDMW3atHj++edTpwHAdtG9e/fUCWzC0UcfHfPmzUudAQAAAAAAAAAAAABALTDcAwAAAAAAANQ5Xbp0iT333DN1BpAjdt9999QJbMacOXOivLw8iouLU6ewFZo2bWq4h2rr2bNnDBw4MIqKilKnUEVXXHFF6gQA6pD69evHiBEj4uSTT479998/dQ45plmzZnHaaafFwIEDY8mSJTF79uy48cYbU2cBQK0ybpy7unbtmjoBAAAAAAAAAAAAAIBaUpg6AAAAAAAAAACA7HrxxRfjvvvuS53BVmrXrl2cddZZqTPIM6NGjTLak0dWrVoV48aNS50BQB3QsWPHuOWWW+Lvf/97TJ482WgPm1VUVBQHHXRQXH/99bFy5cqYMmVKlJaWps4CgG1u//33j2bNmqXOYBP23nvv1AkAAAAAAAAAAAAAANQSwz0AAAAAAAAAACQ1bty4WLduXeoMttK5556bOoE80rlz5zjmmGNSZ1AN11xzTVRUVKTOACCPHXPMMfHQQw/F888/H6eddprxFaptjz32iAsvvDBWrFgRs2fPjs6dO6dOAoBt5rDDDkudwGbstttu0bp169QZAAAAAAAAAAAAAADUAsM9AAAAAAAAAAAktXLlyrjjjjtSZ7CVunbtGv3790+dQZ4oKyuLBg0apM6gil588cWYNm1a6gwA8tSgQYNi8eLF8cgjj8Q3v/lN7wHYajvuuGMMGjQolixZEg8++GD07NkzdRIAbLX27dunTmALevTokToBAAAAAAAAAAAAAIBaYLgHAAAAAAAAAIDkxo4dG++//37qDLbSj370o9QJ5IFWrVrFcccdlzqDKtq4cWNceumlqTMAyEPf+9734oUXXojZs2fHN77xjSgoKEidRB1TXFwcxx57bDzxxBMxb968OPLII1MnAUCNfe1rX0udwBZ06tQpdQIAAAAAAAAAAAAAALXAcA8AAAAAAAAAAMmtWbMmbrrpptQZbKVevXpFr169UmeQ48rLy6NRo0apM6iixx9/PO6///7UGQDkkWHDhsUrr7wSN9xwQ+y3336pc8iAoqKiOProo2PevHmxYMECAz4A5KUWLVqkTmALvvrVr6ZOAAAAAAAAAAAAAACgFhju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FpLMnDkzmjZtmp1RdEpLS7MTAAAAAAAAAFhKDbIDAAAAAAAAAACgEAwdOjR23333qKioyE5hMcrKyuKUU06JX/ziF9kpNebggw822lPH3HDDDUZ7AOqhX//610Z7CtT8+fPj5ptvjr59+0ZVVVV2TkEZPnx4PPvss3HddddFx44ds3NYRj169Iju3bvH2LFjs1MAAChSO+ywQ/Ts2TM23njjWGeddWLNNdes80MFy2qVVVaJVVZZJbp06fKtf//ZZ5/FO++8E//6179izJgx8fjjj8f777+fVAnA8tS2bds46KCDomfPnrHRRhtFu3btspOW2P//eLbRRhvFvvvuGxdddFF88sknMW7cuBg7dmzcc889fucEAAAAAAAAAECdVBIR87MjAAAAAAAAAGrSv//971hzzTWzM4raBx98EGuvvXZ2BkCtu+yyy+K4447LzqAa5s6dG926dYu33347O6VGjB49Onr06JGdwQIfffRRdOrUKebNm5edAsASeu+99/w8W4Bmz54dQ4YMiUsvvTQ7paCVl5fHyJEjY/vtt89OYRndcMMNcdRRR2VnUEe89NJLsemmm2ZnFJ1+/frFddddl50BAMtdw4YNY++9946tt946unfvHuutt140b948O6vOmj9/fnz00Ucxbty4GDNmTDz22GPx4osvZmcBsJS6d+8eBx98cGy11VbRtWvXaNCgQXbScjdhwoR44YUX4vHHH4877rjD86mwnMycOTOaNm2anVF0SktLsxMAAAAAAAAAWEqGewAAAAAAAICCY7gnn+EeoFiVl5fHW2+9Fa1bt85OoRpuvvnmOPzww7Mzltmuu+4af/rTn7IzWMivf/3ruOSSS7IzAFhCBx98cNx8883ZGdSwKVOmxGGHHRaPPPJIdkrRuPTSS6N///5RVlaWncJS+vjjj2ONNdbIzqCOMNyTw3APAIWsd+/esdtuu8UWW2wRG2ywQTRp0iQ7qV77z3/+E6+99lq88MILMXLkyHj33XezkwBYhE6dOsWRRx4ZO+20U2ywwQZRUlKSnZTmyy+/jOeffz7uvffeuOmmm6Kqqio7CQqG4Z4chnsAAAAAAAAA6i/DPQAAAAAAAEDBMdyTz3APUMzOOuusGDJkSHYG1fDll19Gp06dYsqUKdkpy+Svf/1rbL311tkZLPDGG29Et27dsjMAWApPPvlkbLPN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ZwAAUIPatm0bd955Zzz22GPxk5/8JDuHeqisrCz22GOPGDNmTFx22WXRsGHD7CSAGtOtW7d45ZVXYu+9985OYRmsscYacffdd8dZZ52VnQIAAAAAAAAAQB1nuAcAAAAAAAAAAGrBxIkT45ZbbsnOoBp23nnn6NSpU3bG/zjyyCOzE1hg1KhR8dRTT2VnALAMDj744OwElkJlZWWccsopMWHChOwUatCbb74ZJ510UnzzzTfZKSzCLrvskp0AAEANOfPMM+ONN96IfffdNxo0aJCdQz3XvHnzOO644+Ktt96KQw45JDsHYJn16dMn/vKXv8QGG2yQnUINaNSoUQwZMiQefPBBI3MAAAAAAAAAAPwgwz0AAAAAAAAAAFBLBg0aFJ999ll2BouxwgorxODBg7MzvuWggw6KLl26ZGcQEbNnz46BAwdmZwCwjHr37p2dwFK46aab4tZbb83OYDm47bbb4qabbsrOYBG23HLL7AQAAJZR796947XXXoszzjgjVl555ewcCsxaa60VN910Uzz22GOx7rrrZucALJWBAwfGjTfeGKusskp2CjXs5z//ebz88sseowAAAAAAAAAA+F6GewAAAAAAAAAAoJbMmDEjbrjhhuwMqmHPPfeMli1bZmf8V//+/bMTWOC2226LN998MzsDgGWw0047xRprrJGdwRJ6/fXX4+ijj87OYDn61a9+FePHj8/O4Ad07NjRwaYAAPVU48aN4/e//338+c9/jm7dumXnUOC22267GD16dAwePDg7BWCJXHvttTFixIho1KhRdgrLSbdu3eKvf/1rbLXVVtkpAAAAAAAAAADUMYZ7AAAAAAAAAACgFg0dOjQmTpyYncFilJeX15lD5XbZZZfYdNNNszOIiM8++ywGDBiQnQHAMvrFL36RncASmjNnTvTv3z+qqqqyU1iOKisr45hjjok5c+Zkp/A9SkpKYu+9987OAABgCe2+++4xbty4OPzww6Nhw4bZORSJlVZaKc4+++x48cUXo2vXrtk5AItUWloa999/fxx55JFRUlKSncNy1rZt23jggQdin332yU4BAAAAAAAAAKAOMdwDAAAAAAAAAAC1qLKyMq644orsDKph//33j8aNG2dnxIknnuiQqDrimmuuienTp2dnALCMevXqlZ3AErrmmmvihRdeyM6gFjz77LNxzTXXZGfwA7ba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XFRVVWXnLFcnnHBC7LfffjF58uTsFBY44ogjshMAKDAbbLBBdgIAAAAAAAAAAAsx3AMAAAAAAAAAAEXq+uuvj9deey07A37QXXfdFW+88UZ2BgB1WIsWLbITWMg777yTnQAAALDM9t9//+wEFjJmzJjYcsst4/77789OqTX3339/bL311jFu3LjsFCKid+/e0axZs+wMAApIhw4dshMAAAAAAAAAAFhIg+wAAAAAAAAAAAAgz/nnnx933nlnlJSUZKfAt0ybNi0GDBiQnQFAHdapU6do2LBhdgYLGTt2bHYCAADAMtlyyy1jk002yc5ggbvuuisOPPDAqKqqyk6pdW+++WZsuumm8fDDD0evXr2yc4raSiutFP369YuLL744OwWoY6ZNmxZTp06NL774Ij7//PP46quvIiJi5syZ0bx584iIaNSoUZSXl8eKK64YK6+8cqy66qrRuHHjzGzqgDXWWCM7AQAAAAAAAACAhRjuAQAAAAAAAACAInb33XfHscceGz/96U+zU+Bbrr322pgyZUp2BgB12DrrrJOdwELmzJljuAcAAKj3jj76aEP3dcD8+fPjiiuuiBNPPDE7JdWcOXNiu+22i3vvvTd233337JyitsceexjugSJWVVUV77zzTvzrX/+KcePGxauvvhrPPPNMTJ8+famut/7668emm24a3bp1i/XWWy822GCDaN++ve9BishKK60U66+/frz55pvZKQAAAAAAAAAAhOEeAAAAAAAAAAAoemeffXY88sgjUVZWlp0CERExYcKEOOOMM7IzAKjjVl999ewEFvLZZ59lJwAAACyTsrKy2HHHHbMzit78+fPjnHPO8TviBaqqqmLPPfeMe+65J/baa6/snKK16aabRocOHeL999/PTgFqyaxZs+LFF1+Mxx9/PEaOHBkffvhhjV37zTff/J/Blg4dOsTee+8dvXv3jk033TRWWmmlGrsfdVPPnj0N9wAAAAAAAAAA1BGl2QEAAAAAAAAAAECuJ598Mh577LHsDPiviy++OCorK7MzAKjjVltttewEFjJlypTsBAAAgGVy5JFHRsuWLbMziprRnh+27777xiOPPJKdUbQaNmwYRx55ZHYGsJxVVVXFyy+/HKecckq0adMmtt9++7joootqdLTnh7z//vtx4YUXxg477BCtWrWKE044IZ599tn45ptvlvu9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222XnUIttWvXLh588MHo0KFDdgq19Pjjj2cnAADUi2nTpmUnFJX9998/tt566+wMAACARrHddttFeXl5dgYAAAAAAAAAG8BwDwAAAAAAAAAANICKioooLXV7TiGaOXNmjB8/Pjvjcy1evDhuueWW7AxqoUWLFjFixIjsDAA20NKlS2Py5MnZGWykr33ta/Hggw86DK0JKC8vj4cffji6dOmSnUItrVu3Lm677bbsDACAenHffffF2rVrszOKRuvWreP000/PzgAAAGgUpaWl8b3vfS87AwAAAAAAAIAN4GQQAAAAAAAAAACoZz/60Y9iv/32y86gBmPHjs1OqJUhQ4bEwoULszOohQMOOCAOP/zw7AwANtCtt96anUA96Nq1a/zhD3+IFi1aZKdQgxYtWsRDDz0UXbt2zU6hDl5++eWYNWtWdgYAQL1YunRpvPHGG9kZReWYY47JTgAAAGg03/nOd7ITAAAAAAAAANgAhnsAAAAAAAAAAKCeDRo0KEpKSrIzWI9nnnkm7rjjjuyMWlmxYkXceOON2RnUQklJSQwePDg7A4ANdOedd8bbb7+dnUE9+M53vhOPPfaY8Z4CVF5eHk8++WR07949O4U6euKJJ7ITAADq1QsvvJCdUFR22WUX4z0AAEDR6Nq1a3YCAAAAAAAAABvAcA8AAAAAAAAAANSj448/3iEMBWrdunUxatSo7Iw6qaioiHfffTc7g1rYe++945e//GV2BgAb6IEHHshOoJ706NHDeE+Badu2bUyaNCm6deuWnUIdrVu3Lm6++ebsDACAevXMM89kJxSdU089NTsBAACgUXTp0iVKSx3nBAAAAAAAANDUbJIdAAAAAAAAAAAAzck555yTnUANpkyZEg899FB2Rp2sWbMmxo8fH0OHDs1OoRbOOuusuP7666O6ujo7BYA6uuyyy+LUU0+NTTfdNDuFetCjR4+YPHly9OrVK5YtW5adU9R23nnneOCBB2L33XfPTmEDvPTSS/Hcc89lZwAA1Kt77rknxo4d6yDlRvSd73wnunfvHlOnTs1O4TO23nrrOPnkk7Mzmp2VK1fGFVdckZ0BAECCzTffPA4//PC49957s1MAAAAAAAAAqAPDPQAAAAAAAAAAUE/69esXu+22W3YG61FdXR2jRo3KztggI0eOjBNPPDE6duyYncIX6NSpUwwePDhGjBiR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qsrOaHSVlZWxZs2a7AxqoW3btlFZWZmdAUAdDR8+PN57773sDApIaWlpdO3aNSorK+Ott96K6dOnx4UXXhh77bVXdlqNysrK4rjjjosbb7wxXn755fjrX/8a/fr1i1133TVKSkqy80h26623ZicAAKS67bbbshOIiK222iruueee6Nq1a3ZKs3DsscfGhRde6Hu+RvLcc89lJwAA/JPhnsK3+eabx+WXXx4PPPBAdOjQITsHAAAAAAAAoOgZ7gEAAAAAAAAAgFqqqKiI0lK33BSiN998My666KLsjBTTpk2LiRMnZmdQS0cffXR84xvfyM4AoA5WrVoVEyZMyM6gQLVo0SK6du0aZ511Vjz33HMxd+7ceOihh2LYsGHRrVu3tK527dpF796947rrrou//OUv8cEHH8Qtt9wSJ5xwQuyyyy4ObuaflixZEqNHj87OAABI9cADD8Tbb7+dnUFEbLvttnHPPff4GepGOvzww+O3v/1tbLrpptkpReOJJ57ITgAA+Kfly5dnJ1BLhx56aDz//PMxZsyYaNWqVXYOAAAAAAAAQNHaJDsAAAAAAAAAAACagh/96Eex3377ZWdQgyuuuCKqq6uzM9KMGDEivv/970fLli2zU/gCrVq1isrKyjj00EOzUwCog/PPPz+OPfbY2HbbbbNTKGAlJSXRoUOH6NChQxx88MFRUVERS5YsiXfeeSfmzp0br732WsyZMydmzJgRL7zwQr18/dqlS5fYbbfdolOnTrHrrrvGV7/61fjKV74S22+/fZSVldXDR0Vzd8cdd8SqVauyMwAA0j366KNxyimnZGcQETvttFP86U9/ih//+McxderU7Jwm57jjjourr746Nt988+yUorFy5UqjzwBAQVm9enV2AnWw5ZZbxjnnnBM/+9nP4vbbb4+xY8fG4sWLs7MAAAAAAAAAiorhHgAAAAAAAAAAqIVBgwZFSUlJdgbrMXv27Bg3blx2RqoZM2bEgw8+GD/+8Y+zU6iFH/zgB9GzZ8+YNGlSdgoAtbRq1aq48cYb45xzzslOoYnZaqutYquttopvfvOb//LyqqqqWLZsWSxZsiSWLl0aH374YVRVVcXHH38ca9eujY8//jgiIlq0aBGtWrWKiIjy8vLYfPPNY/PNN482bdrENttsE5tuumljf0g0I8uXL4+RI0dmZwAAFITx48fHySef7PcABWLbbbeN+++/P04++eS4//77s3OajDPOOCPGjh0bLVu2zE4pKjNmzIg1a9ZkZwAA/JOx9qZphx12iLPOOitOPfXUePLJJ+Puu++OCRMmRHV1dXYaAAAAAAAAQLNnuAcAAAAAAAAAAL7A8ccfH127ds3OoAaXXXZZdkJBGD58eBxyyCHRunXr7BS+QFlZWQwfPtxwD0ATU1FRET/72c9ihx12yE6hGSgrK4stt9wyttxyy+wUitidd94ZCxYsyM4AACgIzz77bMycOTP22muv7BT+11ZbbRW33XZbDB48OC699NLsnII3bty46Nevn/GpBI8++mh2AgDAv1i2bFl2AhuhTZs2ceihh8ahhx4al112WcyYMSOeeeaZePrpp2PSpEkpo5G77rpr7LnnntGpU6fo0KFDvPTSS3HllVc2egcAAAAAAABAQzHcAwAAAAAAAAAAX+Ccc87JTqAGM2fOjPHjx2dnFITZs2fHfffdF8cdd1x2CrWw7777xnHHHRcTJkzITgGgltasWRPjx4+PoUOHZqcAbLSVK1fG6NGjszMAAArKPffcY7inwLRq1Souuuii2H333eOUU06J6urq7KSCs/3228eECRPiP/7jP7JTitKaNWvixhtvzM4AAPgXS5cuzU6gnmy55ZZx4IEHxoEHHhgREZ988km89dZbMXfu3FiwYEEsWLAg3n333Zg3b14sWbIkVq9eHYsXL44PP/wwqqurY8stt/znY2222WaxxRZbRETEl770pWjbtm1sscUWseWWW8bmm28ebdq0ifLy8thmm21iq622iq222uqfr2/VqtW/dE2YMMFwDwAAAAAAANCsGO4BAAAAAAAAAIDP0a9fv9htt92yM6jBRRddlJ1QUIYOHRqHHXZYtGnTJjuFWjj33HMN9wA0MSNHjowTTjghvvrVr2anAGyU++67L958883sDACAgnLllVfGwIEDo7y8PDuFTykpKYmTTjop9t577/j5z38es2bNyk4qGMcee2xcdNFF8eUvfzk7pWjNnDkz5s2bl50BAPAvlixZkp1AA9l0001jl112iV122SU7BQAAAAAAAKBZKc0OAAAAAAAAAACAQlVaWhr9+/fPzqAG06dPj9tvvz07o6C8+eabceedd2ZnUEu77bZbnHnmmdkZANRBdXV1XHLJJdkZABtl+fLlMWTIkOwMAICCs2zZsnj88cezM6jBN77xjZg8eXKce+652Snptt566/jv//7vuOmmm4z2JHvssceyEwAA/o/33nsvOwEAAAAAAAAAmhTDPQAAAAAAAAAAUIOzzz47OnXqlJ3Beqxbty4qKyuzMwpSRUVFLF26NDuDWurfv3+UlZVlZwBQB1dffXU8//zz2RkAG+zOO++MuXPnZmcAABSk3/72t9kJfI4tttgiRo0aFU8//XR07do1O6fRlZaWxpAhQ+Kll16Ko48+2s+Wk1VVVcWtt96anQEA8H8sWrQoOwEAAAAAAAAAmhTDPQAAAAAAAAAAsB5lZWXRr1+/7AxqMGXKlHjooYeyMwrS/Pnz4/bbb8/OoJZ23HHHGDVqVHYGAHVUWVkZ69aty84AqLNly5bFsGHDsjMAAArWpEmTYtasWdkZfIF99903pkyZEjfccENsvfXW2TmNonfv3vHyyy/H8OHDo3379tk5RMTf/va3mDNnTnYGAMD/8Y9//CM7AQAAAAAAAACaFMM9AAAAAAAAAACwHiNHjowddtghO4P1qK6uNnTyBSoqKmLx4sXZGdTSySefHO3atcvOAKAO7rvvvnjiiSeyMwDq7Kabbop58+ZlZwAAFDTD6E1Dq1at4qSTToo5c+bEpZdeGuXl5dlJ9a60tDROP/30mDlzZowfPz7+7d/+LTuJT7nvvvuyEwAA1mvGjBnZCQAAAAAAAADQpBjuAQAAAAAAAACAzygvL4/evXtnZ1CDxx57LCZNmpSdUdAWL14ct9xyS3YGtbTVVlvFmDFjsjMAqKNzzjknVq1alZ0BUGsLFiyI8847LzsDAKDg/eY3v4n3338/O4Na2nrrreNXv/pVvPHGG3H55ZdHhw4dspM22vbbbx9jxoyJt956K8aNGxd77rlndhKf8dFHH8WVV16ZnQEAsF6LFy+Ojz76KDsDAAAAAAAAAJoMwz0AAAAAAAAAAPAZI0aMiPbt22dnsB5r1qyJUaNGZWc0CUOGDImFCxdmZ1BLP/nJT2K33XbLzgCgDmbMmBETJkzIzgCotauvvjpWrFiRnQEAUPDWrFkT9957b3YGdbT11ltHv3794uWXX4777rsvDj/88OykOikrK4u+ffvG448/Hm+88Uacc845sdNOO2VnUYMnn3zS91cAQEEzRgoAAAAAAAAAtWe4BwAAAAAAAAAAPqVdu3ZxwgknZGdQg4kTJ8bUqVOzM5qEFStWxI033pidQS21bt06KisrszMAqKOzzz7bUB7QJLz22msxevTo7AwAgCbjwgsvjFWrVmVnsAG+9KUvxWGHHRb33ntvvPXWW3HttdfGgQcemJ21Xh07doxzzz03HnnkkVi0aFFcccUVccABB0TLli2z0/gCxpwBgEL33nvvZScAAAAAAAAAQJNhuAcAAAAAAAAAAD5l9OjR0bZt2+wM1mP16tUxdOjQ7IwmpaKiIt59993sDGrp0EMPjR49emRnAFAHS5cujUsvvTQ7A+ALVVZWRnV1dXYGAECT8eabb8ajjz6ancFG+spXvhKnnHJKPPbYYzFv3ry455574swzz4xdd901pWfvvfeOgQMHxu233x4vvvhivPbaazFq1Kg46KCD/G6qCZk7d27cdddd2RkAAJ/LcA8AAAAAAAAA1N4m2QEAAAAAAAAAAFAoOnfuHMccc0x2BjV44IEHYtasWdkZTcqaNWti/PjxBo+aiLKyshg+fHgccMAB2SkA1MFFF10UxxxzTOy9997ZKQDrNXny5LjllluyMwAAmpxLLrkk/vM//zNKS0uzU6gH22+/fRxxxBFxxBFHxIUXXhjz5s2LN998M1599dV46aWX4oUXXojp06fHihUrNuo6LVq0iH322Sf22GOP+Ld/+7f46le/GjvuuGN06tQpttpqq3r6aMh0xx13ZCcAAHyhefPmZScAAAAAAAAAQJNhuAcAAAAAAAAAAP7XsGHDok2bNtkZrMfKlStj8ODB2RlN0siRI+PEE0+Mjh07ZqdQCz169Igf//jHcdddd2WnAFAHZ511VjzyyCPRokWL7BSAf/HJJ5/Eueeem50BANAkPfXUUzFlypTYf//9s1OoZyUlJbHTTjvFTjvtFP/xH//xz5evW7culixZEkuXLo2PPvooli1bFsuXL4+1a9fGunXr4uOPP47WrVtHRMRmm20WJSUl8aUvfSnatm0bW2yxRWy++eax+eabZ31YNIKPPvooLr744uwMAIAv9Morr2QnAAAAAAAAAECTYbgHAAAAAAAAAAAiokuXLnHkkUdmZ1CDu+66K15//fXsjCapuro6rr322hgzZkx2CrVQUlIS559/vuEegCZm8uTJcdttt8WJJ56YnQLwL2699dZ45plnsjMAAJqsSy+9NP7jP/4jSkpKslNoBCUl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N96II488Mqqrq7NTAACohdmzZ8f5558f69aty04BvkBVVVWceeaZficCABSVe++9NzsBAAAAAAAAAAqO4R4AAAAAAAAAAJql7t27R69evbIzqMEDDzwQzz//fHYG6zF//vy4/fbbszOog29/+9tx0kknZWcAsJGOOOKImDVrVnYGUEAWL14cP/3pT2PRokXZKQAA1ME111wTd911V3YG8AWuu+46/68CAEXnsssuiwULFmRnAAAAAAAAAEBBMdwDAAAAAAAAAECzNHjw4GjRokV2BuuxcuXKGDx4cHYGn6OioiIWL16cnUEdDBw4MDsBgI20atWqOPLII2PevHnZKUAB+Pjjj6N3797x3HPPZacAALAB+vTpE6+//np2BlCDZ555Jk4//fTsDACARldVVWW8EAAAAAAAAAA+w3APAAAAAAAAAADNTs+ePaNnz57ZGdTgrrvucmBhgVu8eHHccsst2RnUwS677BLnnHNOdgYAG+nNN9+M4447Lj744IPsFCBRVVVVnHnmmfGHP/whOwUAgA20YsWK6N27d6xYsSI7BfiMRYsWxYknnhjV1dXZKQAAKS666KJYuXJldgYAAAAAAAAAFAzDPQAAAAAAAAAANDsVFRVRWurWmEK0fPnyGDJkSHYGtTBkyJBYuHBhdgZ1cPrpp0erVq2yMwDYSE899VScfPLJ8fHHH2enAEkuuOCCuOaaa7IzAADYSFOnTo0hQ4bEunXrslOA/1VVVRUDBgyIV199NTsFACDNvHnz4pFHHsnOAAAAAAAAAICC4XQSAAAAAAAAAACalaOOOir222+/7AxqcMstt8S8efOyM6iFFStWxI033pidQR1sv/32UVlZmZ0BQD247777on///rFmzZrsFKCR/fa3vzV2CgDQjFx22WVx++23Z2cA/+uqq66KCRMmZGcAAKSrrKyM1atXZ2cAAAAAAAAAQEEw3AMAAAAAAAAAQLMycODAKCkpyc5gPZYsWRLDhg3LzqAOKioq4t13383OoA569+4d22+/fXYGAPVg/PjxMXTo0Fi3bl12CtBIbr/99ujbt292BgAA9ezEE0+M5557LjsDit4f//jH+NWvfpWdAQBQEJ5//vl48MEHszMAAAAAAAAAoCAY7gEAAAAAAAAAoNk44YQTomvXrtkZ1ODmm2+ORYsWZWdQB2vWrInx48dnZ1AHbdu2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L14c06ZNiyeffDKamppST6KXO378eKxevTpKS0vjrrvuihMnTqSeBAAAPVZnZ2esXLkyJk+eHLfeemvs2LEjOjs7U88ioa6urti5c2fceeedH4adhFIBAPi07dmzJ+69996YN29ejBo1Ku644454+umn480334wzZ86kngcAAAAAAABADybcAwAAAAAAAABAUl/84hdj0aJFqWfwMXbt2hUbN25MPYNe4Oc//3ns378/9QzO09e//vWYPXt26hkA9FC1tbVx++23x8SJE2PVqlVRW1ubehK9TFVVVfz4xz+OSy65JJYuXRrNzc2pJwEAQK/yy1/+MubNmxcLFiyIX/3qV665M9PQ0BDPPPNMXHnllXH55ZfHunXrUk8CAICIiGhra4snnngibrnllqioqIgRI0bEN7/5zVi3bl3s2LEj/vGPf6Se2Ou0t7dHVVVVbN68OZ577rnUcwAAAAAAAAD+o/qlHgAAAAAAAAAAQN7uu+++6NfP31i6o66urvjpT3+aega9yMMPP+zGfj3MwIEDY/ny5XHttdemngJAD9bY2Bh333133HPPPfG9730vFi9eHNOnT089ix6qs7Mzdu3aFevXr4+nnnoq9RwAAMjC1q1bY+vWrVFUVBRLly6NG264IS699NLUs7gA2tvbY+fOnfHss8/GY489Fh0dHaknAQDA/6mtrS02bdoUmzZt+vBYaWlpLFy4MGbOnBlTp06NSy65JEpKSmLAgAEJl/YMra2t8e6778ahQ4fi73//e7zxxhvx/PPPR2NjY+ppAAAAAAAAABeEO54AAAAAAAAAAJDMVVddFVdeeWXqGXyMbdu2xW9/+9vUM+hFnnjiiViyZElUVFSknsJ5uPrqq+Oaa66JP/zhD6mnANDDdXZ2xkMPPRQPPfRQXHvttXHHHXfEVVddFYWFhamn0QM0NzfH73//+3j00Udj+/btqecAAECWmpubY9myZbFs2bKYP39+3HbbbXH11VfHqFGjUk/j/6GrqysOHjwYL730Ujz++OOxf//+1JMAAOD/7dChQ7F27dqPHOvbt2/MmzcvZs2aFZMnT46JEyfGxRdfHGPGjIkxY8ZEv3753Iqpubk56uvr49ixY1FTUxPvvPNOVFdXx969e2PPnj2p5wEAAAAAAAB8qvL5tRgAAAAAAAAAgG7nvvvui4KCgtQz+Cc6OztjxYoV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"
					), aOG(7, "youtube", 7, "iVBORw0KGgoAAAANSUhEUgAAADAAAAAKAQMAAADILU8PAAAABlBMVEUAAAD///+l2Z/dAAAAOklEQVQI12P48efPH5v/DEDyT81/hjMHDhxIkWA4AqV+/PgBpf5JgOWA1B0gdUyC4cefA3+A1AcwBQAlGyu1reW1ZgAAAABJRU5ErkJggg=="), aOG(8,
					"googleplay", 3,
					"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"
					), aOG(9, "discord", 7,
					"iVBORw0KGgoAAAANSUhEUgAAACwAAAAyBAMAAADVdiTZAAAAG1BMVEUA/wBI/0lu/26P/5Cl/6O8/73R/9Hn/+j///+iRuwXAAABJUlEQVQ4y83TvW7CMBQF4BsKdKVIpYxIRaJjVLUSI6JDGSNlCCOq1JC1f+CxFIL92D22E+di/ABciZB8seRj35joVZ3VN1FXBSqhRYgPJEIsSQXrAnmjL2uP5Usm81z83Bec5WM+J9T4vS8Yfzz1yFQ0v2ackKsrxr2G7d4ZPjK1O214z3no+Jdz1/EKTy1NI/w6jmcIID6JJirGe8cYdIdGIcQOwx3j/gEpI6X+qoRkGqrnd6OXFR/NRAcdOWFc6hDPera0Xk/Fozo1ck4bHsSVpg0jYJSlervGW9zWSdQXhhXozlbGek1uY9/s2hRWect7ucnsf5ld7DfosX+kcsv+AdwtDfvHdW877x/u0raB6Oa0qG35rKZhbokg41sKclQEmTr/f+SUPtWxuyYAAAAASUVORK5CYII="
					), aOG(10, "insta", 3, "iVBORw0KGgoAAAANSUhEUgAAADAAAAAKAQMAAADILU8PAAAABlBMVEUAAAD///+l2Z/dAAAAOklEQVQI12P48efPH5v/DEDyT81/hjMHDhxIkWA4AqV+/PgBpf5JgOWA1B0gdUyC4cefA3+A1AcwBQAlGyu1reW1ZgAAAABJRU5ErkJggg=="), aOG(11, "emojis",
					4, "iVBORw0KGgoAAAANSUhEUgAAADAAAAAKAQMAAADILU8PAAAABlBMVEUAAAD///+l2Z/dAAAAOklEQVQI12P48efPH5v/DEDyT81/hjMHDhxIkWA4AqV+/PgBpf5JgOWA1B0gdUyC4cefA3+A1AcwBQAlGyu1reW1ZgAAAABJRU5ErkJggg=="), aOG(12, "flags", 3,
					"iVBORw0KGgoAAAANSUhEUgAAADAAAAAKAQMAAADILU8PAAAABlBMVEUAAAD///+l2Z/dAAAAOklEQVQI12P48efPH5v/DEDyT81/hjMHDhxIkWA4AqV+/PgBpf5JgOWA1B0gdUyC4cefA3+A1AcwBQAlGyu1reW1ZgAAAABJRU5ErkJggg=="), aOG(13, "bestTeam", 5,
					"iVBORw0KGgoAAAANSUhEUgAAADAAAAAKAQMAAADILU8PAAAABlBMVEUAAAD///+l2Z/dAAAAOklEQVQI12P48efPH5v/DEDyT81/hjMHDhxIkWA4AqV+/PgBpf5JgOWA1B0gdUyC4cefA3+A1AcwBQAlGyu1reW1ZgAAAABJRU5ErkJggg=="), aOG(14, "bestPlayer", 5,
					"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"
					), aOG(15, "zoom", 6,
					"iVBORw0KGgoAAAANSUhEUgAAAC4AAAAuBAMAAACllzYEAAAAHlBMVEUAAAAhIyA3ODZTVVJrbWqEhoOkpqO8v7vX2tb///8goTJXAAABaElEQVQ4y32Tu1ODQBDGL8QAdlg5dml8dZTa2TijXQpnIh2TwoQOxwehi2PB0flKYP/b7HFv5nALBn5337d7ewshXZyuKX2PST8egUW76OE7EJFa+BhJ9bSsUWFaeTV3GKHbn8EvlB79bjSv4VO8jUr4VdiHNnK938MHPie0Yh+ZLqmGuNsJ7CNURgewI5qPoRE86GwkJyWIBIfcUfJrmMm0sclDyDnPWmLyADacl8jnRbEGKIoiJRP4EmU2LJmIDfLvAf7z/37mv6IUm08pzbV/rx5f1pPA1Fn/iX3eS3nekAslz7gcGw9bg3uqn6Rup5oH+uaTLpO4r0SmZVuUFE2lfTc+z1qr9+BVtGJqzq1RHNfQdAtnrEW75UwuXOFgvj3crpCyDu6UIpP9fPHZU5XkiYVXvsXIPcc+VwspzY2pPorE/NgCfYK+QJ5+QFA6fjQt2A4IWuIWODixe2ELcuIUNJGL+zQle92exY5pfDIaAAAAAElFTkSuQmCC"
					), aOG(16, "apple", 3,
					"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"
					), aOG(17, "loading", 6,
					"iVBORw0KGgoAAAANSUhEUgAAAEEAAAAKAQMAAADRpqGpAAAABlBMVEUAAAD///+l2Z/dAAAATklEQVQI12M48E/OzoinjoGB4cA/O3tjnn8g1iEjY+aeAxCWofGZBijLCMqqNzRKmQdhGRubNINZyeYQ1p9/yXbGMv9yG0AsG2OemtwGAJcsIuxbPF7gAAAAAElFTkSuQmCC"), aOG(18, "target",
					7,
					"iVBORw0KGgoAAAANSUhEUgAAAGQAAABkBAMAAACCzIhnAAAAJFBMVEXUAADLSwDYWli/eQCzlQGgswDloaGC0wAA/wBk5wDx09P///8NUBuBAAADWElEQVRYw62YvW/aUBDADwghTRakqoJuTBmSBamNSjcyJSMZotINZciQLCxVnQ1EkO0N1ET1iDJkgCViyGD/c7UN8bv37t5Hq96EbH6+j3fv3d2DgJPw52Uqd+y7AJhnP05hI6WTOyfksQ1IPnhWJLwAWUrfLYjfBSJfjIjfBkYaBoQnVAYjYRc08lWHXIBW+jwy0RNQijjErxsQqHJID4xyTpF7MwEVirQtCHxUkYmNEBEAVyVCDbgqEWq2SNcBgQ5GpsrLw+UqSZbPAzZoG2QovdpN/7+R5xaTNjkSSgt/lAiJJaYmkImOUJiSQHCu7CeJnjl/Q7Bdu4kqr6ploKTXLUGSJ8UykON1lDDSkmMGUrKUOSJZC+TdBvHFk2MWSQbSTkuRsUWJpCbKkaE2wIw3/RwRrqx0yKL4SzNDQsOa0LWpZcjU5rxkWSVDxna7sGVRisz4eMUay/op0uPilW2UQ6wVbU0I6owrm7Qqr5jV3AsgZFx5paa+iJCBSBcmPvvUmWoAU7oqKD8KzbGIMkzoF1vcHi0eBTB6+3nAbcMy/U4EM7IfF8Dt0iJkHoNI59AB+VAfhqqnsXwMkiifQ09FXiWkTJCOQJgQs48Z5EVGiPIOdFVk8f+Rvb9Hmv/iiyvCRYxfFzCti/vqk4SRc2yfybGZPmelAwEhI/JyzXmPk39MTIg5V4S5AdzTtwNmh8Wi9onjoswcjbv02Q5/jj3RYrtGh1LAFeMBKbYLUS1BNEkH6Ay/yh7ccNWimSJDtiItn2/wKR6jBgOCkUt9EWvlpci9qbMgcS9lVcy3F2RkVzWvyHW7ZWvcXgBurY6tdmX9ZYqMrFUc7TovR6ZgC8BC6kizTgksamK5hwO5T7w1e5K3yhkyBmOvhM+PaIv4YGr7cD9aLTrYtqm5xEdBs0DmuKCstM1oHuIt4oOWeaIDGTCDxY2yb5TRArjx5XDJTgnbAWaDhOqAWL6+vr5S55eaNPLMXUYeT0J8B6KqjG9DO9JXELuaGhlF546eICS0TJYNZqw2D8mViJv3e26DOEZMpjU0FxFTLbGjvSF50Dni6e9hfvHztGe67Xmw6qB3So/k0mMnst1c+acyceZyP/aI9uiJ53alFvy+/JTa9/7zt8j1Fs4ifwCmXBmOYkld0AAAAABJRU5ErkJggg=="
					), aOG(19, "members", 7,
					"iVBORw0KGgoAAAANSUhEUgAAAEgAAABIBAMAAACnw650AAAAGFBMVEUAAABSVFGanJkA/wDMz8x4/3ey/7L///+GDHoaAAACZElEQVRIx9WWwYrjMAyGlVCYa6cs5JqGQh5gaObaDYU8QJnOA5SS66RN49dfSZZt2U2WZZeFXc9h2r9fZEmRJcPbLyz4d6GzMdM1/uXcG3PV0KehFVFnlh4Baoxdl8BEEkF7EcwUoN5pJ4HenRBMNV66C4QfxxI2nTKFhsYt5CgZC9FTawDIxbg4UKKUWevAuw1Aq/D7NUq6M9RbQ2zKhkwpKVnK2AWGRrCrc04lEpDfgyg1u8mh3EQqSGLoS5QXY/a4+XSKJIIwkkNQOIlTgFYUcQq59TuQcrwI0PDk+M3Hayh2+RcC1smkl3DDj1ltlMR5old38LutHT04l/BVAVfOSL9lnXelUBKaAltxt2gTv3Ft6w6k4sajdtf6zhLVHUHltzTwkIzvOUGf9PhOJJdVdphWS0YfFnJUCrVgISmdTVWVnVQa19+YV9VWKgohl2+MRUFKjaAXDX0tQCvt0+HPIJWnJajWGV9wPDPutPFhXs9CK+PLr1aJjSF+5aUzpOQY6mwZURWNCRRO9JZq43ikMtnog44v2LlojK1EW6n4zYXz4HqSb/gsty1qaWjAt5o7NAEiL7Jdu2vX7IqHLikEIYdzUJ5CZQQdJJcJ5GSE9i5tC1BNR4oadGub76ChwrZfKn48wTRXsGfrQvHFQr0dmy245o8nMYHGoxsToMZIAoWBA2qOzEMXmVJiK4nO2jn5oXju5yGZpn4Gf/QpNH08D+pn6O3vQqOGulkIX0+1fbXd93VT+dkXQe/SO3F1fkSnUBjgT7cEdVdJodkLTbNkKLr1NH1ApstPrkbnK/39B9e1H85NJPjxrK7zAAAAAElFTkSuQmCC"
					), aOG(20, "hourglass", 7,
					"iVBORw0KGgoAAAANSUhEUgAAAEgAAABIBAMAAACnw650AAAAGFBMVEUAAABKTEqZm5gA/wDJzMh3/3iz/7L///+iyVF/AAACjklEQVRIx72W3aqyQBSGJwk6dceGTv1C8AJEO60QvACJLkDI02xPrtvf75pJ58cx2iffIqT0aWb9vGuNIrft0hSX8WqZ4Etxg9HM+G4zQVdatOcEdSSrqkr3juFOVdMwQXQUC7YmAyVLUPQZ1PxtJSJ5js7KX7j/+pKkNR5Y0RE9Ij/6JMPFRFfebt0cOmbD7dZOEOwQgn7ssnwOrf8rJAMp8KFSrnwormcQCR8S1HpQgT8qVVXnVCsJS/tQzlV4mMpmJLUCXOi4I2mgmnotOAfqcJPiCUIGNsMMunJdEqMjbP+cQQcOrx+hnZ0BA5XsuTQuPUxwBoLnZj98Oxq/LaiTHNK4G34MAQj7jfGhQqeIfgJQzm7ofELccUZ5CDpQjKBO3LbUr+gZhAo8QhMl8FoCb4IQhkvyUt7JWciBCnhUa5VkJkkexEtxQ3KjPvMlqKD7hk7fdF/bHnlQfoUU4LglgBCElVCP+ztIbQfDdXk7OL5jqH/juE7BA4pBUZr8XTJZMadoKZklKlxriMvSBqGO4m8ejJmuy5AH9aTqq02CbwPQlfeYDH94ziEWilqDW5xniiUWq6VUjs6szFTnat5SHYuXdcnGAcTZrINLrpmZGJnqqXY26WLONJ7rfqm5qfwh1vXckPahAh8HD/Imjzt7xJgACLe3oZ01xYQ1Mo/umWmGprBOjcQ96cyEEtacc89DrDx6PkJQrHSh2kjdgh4ulH0C7YIQuS8P3nYlDa9ecg33OpUF8TqnFyB9UitIVujsALSmqp6g+/5fHKVpxQfQqM6q2ier7X5joFdAMX++YrEyMc6hgP0RkuoVZbvfTqfU6gs/VbZG6M3bmn5fE0pxb6x1Ori4eNbkY3f+AriuYpjQCOoxAAAAAElFTkSuQmCC"
					), aOG(21, "stalemate", 6,
					"iVBORw0KGgoAAAANSUhEUgAAAEoAAAAKAQMAAAApRlpeAAAABlBMVEUAAAD///+l2Z/dAAAAX0lEQVQI12P4/afiwJ+G9vnvDzD8/vPjwJ+D/SDmgYQTBw487mnmYYAwv4OZBUDmj/89zfwNDBWJfw78uDv/MJApAWQeODn/MFABR2LPgQMHZ4CYPxJ7/vwBMvkPIDEB8vo+S3L7oMwAAAAASUVORK5CYII="
					), aOG(22, "logo", 8,
					"iVBORw0KGgoAAAANSUhEUgAAAFAAAABQCAYAAACOEfKtAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAACxMAAAsTAQCanBgAAATzaVRYdFhNTDpjb20uYWRvYmUueG1wAAAAAAA8P3hwYWNrZXQgYmVnaW49Iu+7vyIgaWQ9Ilc1TTBNcENlaGlIenJlU3pOVGN6a2M5ZCI/PiA8eDp4bXBtZXRhIHhtbG5zOng9ImFkb2JlOm5zOm1ldGEvIiB4OnhtcHRrPSJBZG9iZSBYTVAgQ29yZSA1LjYtYzE0NSA3OS4xNjM0OTksIDIwMTgvMDgvMTMtMTY6NDA6MjIgICAgICAgICI+IDxyZGY6UkRGIHhtbG5zOnJkZj0iaHR0cDovL3d3dy53My5vcmcvMTk5OS8wMi8yMi1yZGYtc3ludGF4LW5zIyI+IDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiIHhtbG5zOnhtcD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLyIgeG1sbnM6ZGM9Imh0dHA6Ly9wdXJsLm9yZy9kYy9lbGVtZW50cy8xLjEvIiB4bWxuczp4bXBNTT0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL21tLyIgeG1sbnM6c3RFdnQ9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC9zVHlwZS9SZXNvdXJjZUV2ZW50IyIgeG1sbnM6cGhvdG9zaG9wPSJodHRwOi8vbnMuYWRvYmUuY29tL3Bob3Rvc2hvcC8xLjAvIiB4bXA6Q3JlYXRvclRvb2w9IkFkb2JlIFBob3Rvc2hvcCBDQyAyMDE5IChXaW5kb3dzKSIgeG1wOkNyZWF0ZURhdGU9IjIwMjItMTItMjNUMTQ6NDQ6NDYrMDM6MzAiIHhtcDpNZXRhZGF0YURhdGU9IjIwMjItMTItMjNUMTQ6NDQ6NDYrMDM6MzAiIHhtcDpNb2RpZnlEYXRlPSIyMDIyLTEyLTIzVDE0OjQ0OjQ2KzAzOjMwIiBkYzpmb3JtYXQ9ImltYWdlL3BuZyIgeG1wTU06SW5zdGFuY2VJRD0ieG1wLmlpZDoyZTU0YWVlOS01ZDdhLWQ3NDgtYTRjYS0yODQ1NmQ1ZWFlZDYiIHhtcE1NOkRvY3Vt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"
					), aOG(23, "clock", 9,
					"iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAMFBMVEUAAAAZGhkoKic1NzRYWleAgoCjpaIA/wA4/zvJzMl5/3nk5+Sq/6rI/8fm/+b///8vfxrjAAAC1UlEQVRIx4WVMYwSQRSGh+O4hFBIe901VjZUlxgb2gvF0VhcLLhGGwrKI4TDksYoiUpCLCgxxgjqxeSyxZZngVIehYYSYzRcjIfurfB882be7Oyy6CvYYfbbN/9782aeOPqPifDfF8PPw+frgZczkLZ8Hw9UPwLbt2YMUJ1AYH9igBHO++27t+89k8TXFeAVzrbzQtr1Lo7HEaCOc0+EtmQZlfZCgBTwWL5Lne7g70YF4CoEPAQ4oY8zcCgfmy5AzwKqM/CyBFyDFj232YVgB4ciBIiKdqGAGVyKCLAF8MUAGELRANoVulgYoA9zjjDt53kEcKYBlNhiQGR5kHBpDQkcgy9ibJ/WELTCzzgAZTYVMDPCAtvDKRfOCaiBn42+T7kouwS/CTgOYjBWkYnJyLJA4BG8jr5PU2a3YEnAiCWkHJ2uZJecbshsC6kxz3HpaArgE9rFVAmpUTsugZ/Te32ilUwRqIOngRsAbxTo5bTLXwg0zE7il55KkM58BmtCAiaPJRJfMWGnMU6BUV6Y9ABc5raDvVdAHwZWfgBYIS220EDZOeX9Aa3wpuMUDbAJXJPyyLR4dBECigbY4dEgWOKg0xYGUFu72+nkA8BW6dl7tqAwfwRTGQhi4DDvm0zKSi2/y9m4yuRcrLF9LCl7s2LqakrbrQNbtS5WLRYMxBQ12QZQwRxN7DgjB4Nqsm+HYVtGHi0EGutUluQdIkKHP2wuBqGP3mCNhDMFjOJTdUueGwIa1hrJvJWFKw3UrB0q+NYK53wFTfSJoewWTQzLJgO4xtsokNIXJQG4BrswQEndYfqe7BsVDKCChXXT1k3VVtRRT2BxTu3LfMTHoaDSfgeURAOgCphLIkHYHqgYrYYiG47HSTqwupawW5r/VH6/K5sWN5ygZ9WpZ/qO41LbG692vQdWVwze241V+aDWO45vzTXder/31jb32vDDp2HvX91/1f4C6yMGMx9Ja7MAAAAASUVORK5CYII="
					), aOG(24, "userIcon", 9,
					"iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAMFBMVEUAAwAODg4sLyw2ODVCREFgYl+Bg4CkpqMA/wDMz8t5/3il/6Tk5+TD/8Th/+P///8NWuTPAAACa0lEQVRIx92Vz2sTQRTHR6GI4GU0SQkEqncvXoSAl9wFm5MXIe1fkCpIEYRcQ0L8ASp42mvwkmtP1taKCIW5loLstVjq4o/YrN3k68y8t7OzWyTise8S3pvPzPu+H2xEd46JswW8ycd7wzzQj4B97zgEDn2gp8+BPQeExj3xgE0TwCw9f2JdbDigD7y6dlfhgIEIH5s3A3rCAiN8kFLWMe32Ph/tdwc41m4FcECUNHREBuiblw9HuG/cthVlgB7GJiDvgC2x7iImDAzw3Eaq+uzTawX8su4VK0JY0at8BS91boXv1pVBCjxF0wZqdLVuNRpgWgA69NJlhUYeSFOomG62qQqpTvIiK/gpOdWW+SnhNwN9KrPKxWix38ifZI264QMVAtp2GIJmtZMHTDVlNXOtHiB5IMtBlgIvZKljJfC49fx3dQd/SNdR4w4d0AtpBtygFo/kSzfTgF1t4IYFSKznRA6AhyT7PUmwDasEblih1kS5k6bt+A4Vo8wTwvSJc5eBeLX0GNxpec/UIczCcXmddGHiBl+YWSCiBZK3kWq1K2pvDDWQLlxJIV4R2hYC0mKmdqCBdOFuIVkW1hZUKlOLEG5dAjwTbHXwZqipBjZjHkCcnovzilcomGkgpCKvY9sBokUro1ungWjMipcz4AK3poWh6NJ26IXMznUOKn0pA8oYe4Do0GJ7wCLe+UCL2l3LgCrWfOASNccDalgR5zLg4ilgyS/ClLF1Crg6DxB/BY7XtXWKAEcNwFYA2P4FePvVWFQEZjZ85L7VoyIwKXzMR1j37ZH7qGZAwSbzgOILgyKwcTb/Fv8b+ANlD8k4eGaP9QAAAABJRU5ErkJggg=="
					), aOG(25, "battleRoyale", 9,
					"iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAMFBMVEUAAAAmMCMAcQBbXVoArAB8fnuHioaQko+cnpunqqYA/gC2uLXAwr/N0M3c39v///9qRmqPAAADUElEQVRIx7WVT0gUURjAvzezYtnlgVlZBA/xNKcR6R/rxrjsaU+Kl4SUvHQ0oVMEUUgdLfEY5jrsaa5L0MUKpEN0EBFPQnsQXcVwToGL7rzen++9mV2KLvVO8775ve99/x9Ef1nwX4HSwKAEAoCL5d/9Fj+gLADopeAMdiLVIoB7c84TAFn+MA7gtBNFBuTG0/izAlb40ashAJIi1QGA3iffOX8jAZjlPPkxry7ExcC9t8bFGpMAK8jP5OsEzeH/EPrWYiX0JRD0c7WO543LgftRi5pUelHpjvX2AFVUIa8FfA9kHMIuBJIZRwEVsoDArqMAUrcHPGXiZTzB13MSqMIK7lu+o0ycxj1fVEDE7hrBuvSUuUZjMtajgesGaPo9QuGI2Z75ZQUEF4wkeUGiivvJ8qCBSreR8H3q0Sux3Tm6HiquFbXGgMxafBeBkGzw1Myuut1sIhDBIys79Qv2O3meM8BIKlyyJvJD30MgcN9Z6WTKzqj8g4rdbWNm85kFtnXuVIqZNf29dehsSJcY6ASj7a1CagzkMn1RxBLY3UgtdNoah2k78xkLvTYghFvi9p8L1kLIdbQeI1OcP4xtvGyfGKAKffWT6dRCr715S6VoFfJLJg0H1BHNU06BUPSvuMREvDUuFDBwUoC5QhQQU5tfhkA43quv0aGeOvAdWylHhX06SN1vOhI6WfWkBgRNTF7GLR+EUzWbLHZNFqiplIaoji0QvdH0DRDI3trGNLRkwk+HF3gGCGWvJahgXaYjeWu6RHtB+22WD20XtVIjo1FiCi2ZN76aTsV6GLGNYYoreUAyoTb9KGJIsOga1MsCOCNq4Iikqc8t8LK5mMLmdaKA3DcZz+QCg7RPr0ZVarVlc2EGgkgz3OFZFZBRIC8ur9oJpVVAqiCWp3KsL1N3GkAFp9K4RZATKllOVcghphXU5GhpUBmRhnZV6FNj0MUdiIw06TkVLjyjgfOoD4R5NRD4NmArnmigGy2qwqUdH6Bw5DtFreIkc4U0aJQMg8fcx7KmlYo9PWnJa+uSKPUQRFOg65t60kI+xqCoZmGqkKSKZE5P2sCd3DHNLqky5u+4RnswkmJ5na8icycoTlqhWb6gHSvEU39+eUul8r953H8BBeY6pZneQOEAAAAASUVORK5CYII="
					), aOG(26, "oneVsOne", 9,
					"iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAMFBMVEUAAAACNwBHSUYAaQB+gH0AugCIioeSlZKanZkA3ACmqaUA/wC2uLXGycXa3Nn///+iBll7AAABfUlEQVRIx+2UPU7DUAyA3aZFCBWUCDF06wmga9WFG5CoYkA9BNyAK5CBKYfoEGWIsvQGcIOiDkxISAhRVEGN7ffTvrQRGwNKhhf5e1/0bMcJFL9cUAv/TkgB4MTdMEgJfYoaiSMYJEIOfI039y0SIYYJrnqOYBELud98LQlrxEIEHSwJawQcwHVJ2EDA9ewhRyNOa5D5kp5CIsTQfJCICwMvln2NRLhrTlAJp4ifjZDWhUFK6KAWDhC/wT9DnBvkClGLV7hFfNwSXiRJKh3PYUaLQUZY7HN0yQ9PpUEGaeEZJLri45/onCUYpMsEHfUPKT/K9B0sYiEDL1JRSN35OCLJs0hafZ/EKkrp/C9qw03XIvO6VZRRBSt6B72hRa6Q+xeIM2rWuEIouNmUBk/abiGUDs69okqIWyxM25UCl0GNHlYKGU2qHq3dQsHNXsoHUiGE1Ow3r9gSUhkzLo7vbQeJkMk0Gtx1kPo2R0EQDGTeg+A4cVD9l6uFPxZ+APLvRdqXArbWAAAAAElFTkSuQmCC"
					), aOG(27, "zombie", 9,
					"iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAMFBMVEUAAAAANwAwMi8AdwBWWFUAqgB+gH2Ji4iTlZIA1ACfop6rraoA/wC/wr/JzMn///+1mI6XAAACOElEQVRIx9WVv24TQRDGP3w2xAGcSIguhZ8gPskVUgqXVMQUFEguXEYUEEX0+A1iihRILvIGoaTCiSwXJ6VwSZcI0UXCkRU5UaLccjs7++92eYB81Xrv59nZ2W92cerpoP3umz8DZ5y11yH16j9AloL1YhQD5PfXf+f5xWcgGUWAFNWxIN10kITAV1TngpV3sFEGps53Ie6a6JWALo6Eo2uzCAMTbApPM4w8YFgRJTXrHoC1MnDJIcArHJWBnDeigO4TEaifWCBDKwSu1BoEnGAcAvfYMsCwKiLq1A2QNmLA98QA69sxYAENTMNNqnL3GJhAREVZSuBY5Xi7c8Y12lGbam5ogMq0BCpzdkPlC23jGQPDp/SzMGNDJQdQzH5dAw0VoAihSewXg0MNdCVwDp7PaUBTNQ3Is+7TfItD4bE88YSBVAJNml9TKajFLCDjwQdkaWY1NwcDXJoIA28X0DnYJcw2j1dMDp+KvjJJmkKdyLIMaH7ubtOUmg5rof8nduVo2z2siXRcrqcLM6oUrsmUIM/KD785gBB7wBvPMGy5Xx+0EX58LFnOMe3dOGbaCUzrL1ox22e0Jmmwokd/nMYprp997UPtzxskXvNyFksqprLNltv+b7FK0+dsO3GIl/4VlIL/x7HKVxD3xr0s55npiRAoNc3DBJYQs+eCavkwgal0nQXy4MXJ5FVogVv9nthHTfaGBa4QvHpp9acFLjpJAAzhqRYA9mGWetSLvN0HbaP38dc/qn80XpfaOx2MlAAAAABJRU5ErkJggg=="
					), aOG(28, "noFullSending", 9,
					"iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAAAMFBMVEX///8A/wD4+Pjp6ekl6yXExMSZmZkAwAAygzJZWVkgTCAXNBcQHxAIDggCBAIAAACV9pxNAAAC1ElEQVR42u2VzWsaQRTAh13Wu6cBU9q9VPC2p8Cm/8ReGkibkiWSQyGJ7ClQov4Peio0LiH00EIqEkJomkZ6EAmx9VSltenSi2LaklNcVo3T92bW1XwUL6WnzOmN7+eb970kPOGQW+AfAmt/U64JIMI2b9ZzBQB3lyrWTXp6PPuDA2kj5t4EpDOKK55okpXymm+EBsbWa2TVEk4ms3KeDVBDi4z1OPLM6Wp6axjmeyN6xj4IPWN9IOjZwFQcdwhMeer8fhlM9eIqmbbhj/mLkpR77hR8IFXZlXP1MK3GCZzohUV7be1xicx1BUDP4htmqBGOdFQEpEQheWKGvmhEObQQoEVPg+uDejJL+NFbxR15wwQpUQCAVhkoZkqSXYTf5kAO9cGnl8uLgNYBuMNqYFmyM8pHg8i2pxLlmxHz7rNzcMcFIFnT0O7MT02vEdn5bZCVrHxgRAfgkdJFYFE83KiBRunmDR0FEmsdAdAbA8qprHIw66aXjg29ife3GpFfWByQ0Z9ypG/E2m4ql1GqW3DfQ2CDA9KjDALUa5InbvqztGrjfe+1RiQOxJ8yAZzPb8m5tjZTWsB7IW8QKWdhmINDH4DshDCFlwHasNZ9gITaqpQziQC2/SewNwTQCYAs+vDKd3IMGD6R2BoPcwS0l30nE5DlWP1IE4kaAQ0I8+Q7hHnYgTL0O+pV4JcRa9oeJOoT6pxhsQIAU23oWQVS3YMAeLlbYwAvFq8KCDuidRbKIwDL7fHCExvLjYJsbwYANkzF4RaiDBsG21PvWwGALbeZ6sZVadruRdrq/C6R5pzWcC4Y86Bpob1xcFghnNyRbRAG/uiB4gLbHkyhvo6zZoYcxvaCDZOEwREj+W6frxMKg3NqBSuIwpvly7O/DqM3AmB4T69uhzem0hgCMP7b13YM/arpdQFQWCCF6wtmKlggE1fQvYcTltjENThxkd5+cf4P8Acm8L1xck3dqAAAAABJRU5ErkJggg=="
					)
		}
	}, this.get = function(eU) {
		return canvas[eU]
	}, this.up = function(name) {
		for (var aC = a5C.length - 1; 0 <= aC; aC--)
			if (a5C[aC] === name) return canvas[aC];
		return aOA
	}, this.uo = function() {
		return aO9 <= 0
	}, this.aOC = function() {
		aO9 = 0, aOD()
	}
}

function cc() {
	var aOM = [
			[100, 100, 100],
			[144, 0, 0],
			[0, 128, 0],
			[0, 0, 144],
			[128, 128, 0],
			[128, 0, 128],
			[0, 128, 128],
			[196, 196, 196],
			[0, 0, 0]
		],
		aON = [
			[4, 4, 4, 20],
			[4, 0, 0, 27],
			[0, 4, 0, 31],
			[0, 0, 4, 27],
			[4, 4, 0, 31],
			[4, 0, 4, 31],
			[0, 4, 4, 31],
			[4, 4, 4, 14],
			[4, 4, 4, 13]
		],
		aOb = (this.aOO = null, this.aOP = null, this.aOQ = null, this.aOR = null, this.aOS = null, this.aOT = null, this.aOU = null, this.aOV = null, this.aOW = null, this.aOX = null, null),
		aOc = new Uint8Array(4),
		aOd = new Int32Array(aOc.buffer);

	function aOh(kP, oU) {
		for (var aOO = ad.aOO, aOP = ad.aOP, aOQ = ad.aOQ, aC = kP; aC < oU; aC++) aOO[aC] = bO.gC(64 * az.random(), az.value(100)) << 2, aOP[aC] = bO.gC(64 * az.random(), az.value(100)) << 2, aOQ[aC] = bO.gC(64 * az.random(), az.value(100)) << 2
	}

	function aOg(kP, oU) {
		for (var colorsData = aE.data.colorsData, aOO = ad.aOO, aOP = ad.aOP, aOQ = ad.aOQ, aC = kP; aC < oU; aC++) {
			var gD = colorsData[aC];
			aOO[aC] = 4 * (gD >> 12), aOP[aC] = 4 * (gD >> 6 & 63), aOQ[aC] = 4 * (63 & gD)
		}
	}

	function aOz(fP, aP1) {
		aIA[fP] = 0, aIA[fP + 1] = 0, aIA[fP + 2] = aP1, aIA[fP + 3] = 0, aP2(fP)
	}

	function aP7(eT, wo, g5, g4) {
		return aOc[0] = eT, aOc[1] = wo, aOc[2] = g5, aOc[3] = g4, aOd[0]
	}

	function aP2(fP) {
		var fs;
		be.oc || (fs = ad.a2n(fP), fP = ad.a2o(fP), be.oc = fs >= bd.aI9[0] && fs <= bd.aI9[2] && fP >= bd.aI9[1] && fP <= bd.aI9[3])
	}
	this.fn = new Int32Array(4), this.aOe = new Int32Array(8), this.dw = function() {
		var fn = this.fn,
			fn = (fn[0] = -4 * bV.fw, fn[1] = 4, fn[2] = -fn[0], fn[3] = -fn[1], this.aOe);
		fn[0] = -4 * bV.fw - 4, fn[1] = -4 * bV.fw, fn[2] = -4 * bV.fw + 4, fn[3] = -4, fn[4] = 4, fn[5] = 4 * bV.fw - 4, fn[6] = 4 * bV.fw, fn[7] = 4 * bV.fw + 4
	}, this.dv = function() {
		if (this.aOO ? (this.aOO.fill(0), this.aOP.fill(0), this.aOQ.fill(0), this.aOR.fill(0), this.aOS.fill(0), this.aOT.fill(0), this.aOU.fill(0), this.aOV.fill(0), this.aOW.fill(0), this.aOX.fill(0), this.aER.fill(0)) : (this.aOO =
				new Uint8Array(aE.fi), this.aOP = new Uint8Array(aE.fi), this.aOQ = new Uint8Array(aE.fi), this.aOR = new Uint8Array(aE.fi), this.aOS = new Uint8Array(aE.fi), this.aOT = new Uint8Array(aE.fi), this.aOU = new Uint8Array(aE.fi),
				this.aOV = new Uint8Array(aE.fi), this.aOW = new Uint8Array(aE.fi), this.aOX = new Uint8Array(aE.fi), this.aER = new Uint8Array(aE.fi)), aE.il)
			for (var aGf = bj.aGf, aOO = ad.aOO, aOP = ad.aOP, aOQ = ad.aOQ, aC = aE.fi - 1; 0 <= aC; aC--) {
				var ev = aGf[aC],
					m4 = bO.gC((aON[ev][3] + 1) * az.random(), az.value(100));
				aOO[aC] = aOM[ev][0] + m4 * aON[ev][0], aOP[aC] = aOM[ev][1] + m4 * aON[ev][1], aOQ[aC] = aOM[ev][2] + m4 * aON[ev][2]
			} else 0 === aE.data.colorsType ? aE.data.selectableColor ? (aOg(0, aE.l9), aOh(aE.l9, aE.fi)) : aOh(0, aE.fi) : aOg(0, aE.fi);
		! function() {
			var aC, fo, aOO = ad.aOO,
				aOP = ad.aOP,
				aOQ = ad.aOQ;
			for (aC = aE.fi - 1; 0 <= aC; aC--) fo = bO.gC(aOO[aC] + aOP[aC] + aOQ[aC], 3), aOO[aC] += aOn(fo - aOO[aC], 2), aOP[aC] += aOn(fo - aOP[aC], 2), aOQ[aC] += aOn(fo - aOQ[aC], 2), aOO[aC] -= aOO[aC] % 4, aOP[aC] -= aOP[aC] % 4, aOQ[
				aC] -= aOQ[aC] % 4
		}(),
		function() {
			for (var fl = aE.fi, aOO = ad.aOO, aOP = ad.aOP, aOQ = ad.aOQ, aOR = ad.aOR, aC = 0; aC < fl; aC++) aOO[aC] += aC >> 7, aOP[aC] += aC >> 5 & 3, aOQ[aC] += aC >> 3 & 3, aOR[aC] = 7 & aC
		}(), this.aOk(),
			function() {
				for (var fl = aE.fi, aOS = ad.aOS, aOT = ad.aOT, aOU = ad.aOU, aOO = ad.aOO, aOP = ad.aOP, aOQ = ad.aOQ, aC = 0; aC < fl; aC++) {
					var eT = aOO[aC],
						wo = aOP[aC],
						g5 = aOQ[aC];
					60 <= eT + wo + g5 ? (aOS[aC] = Math.max(eT - 40, 3 & eT), aOT[aC] = Math.max(wo - 40, 3 & wo), aOU[aC] = Math.max(g5 - 40, 3 & g5)) : (aOS[aC] = eT + 40, aOT[aC] = wo + 40, aOU[aC] = g5 + 40)
				}
			}(),
			function() {
				for (var fl = aE.fi, aOV = ad.aOV, aOW = ad.aOW, aOX = ad.aOX, aOO = ad.aOO, aOP = ad.aOP, aOQ = ad.aOQ, aC = 0; aC < fl; aC++) {
					var eT = aOO[aC],
						wo = aOP[aC],
						g5 = aOQ[aC];
					688 <= eT + wo + g5 ? (aOV[aC] = eT - 88, aOW[aC] = wo - 88, aOX[aC] = g5 - 88) : (aOV[aC] = Math.min(eT + 88, 252 + (3 & eT)), aOW[aC] = Math.min(wo + 88, 252 + (3 & wo)), aOX[aC] = Math.min(g5 + 88, 252 + (3 & g5)))
				}
			}()
	}, this.aCm = function(player) {
		var h = bR.gK;
		return h[0] = this.aOO[player], h[1] = this.aOP[player], h[2] = this.aOQ[player], h
	}, this.aOk = function() {
		for (var aC = aE.fi - 1; 0 <= aC; aC--) this.aER[aC] = this.aOO[aC] + this.aOP[aC] + this.aOQ[aC] < 280 ? 0 : 1
	}, this.a2n = function(fP) {
		return bO.gC(fP, 4) % bV.fw
	}, this.a2o = function(fP) {
		return bO.gC(fP, 4 * bV.fw)
	}, this.a2K = function(fs, fu) {
		return Math.floor(4 * (fu * bV.fw + fs))
	}, this.a2a = function(fP) {
		var fn = this.fn;
		return this.aOo(fP + fn[0]) || this.aOo(fP + fn[1]) || this.aOo(fP + fn[2]) || this.aOo(fP + fn[3])
	}, this.g9 = function(fP) {
		var fn = this.fn;
		return this.fq(fP + fn[0]) || this.fq(fP + fn[1]) || this.fq(fP + fn[2]) || this.fq(fP + fn[3])
	}, this.a2Y = function(fP, player) {
		var fn = this.fn;
		return this.aOp(fP + fn[0], player) || this.aOp(fP + fn[1], player) || this.aOp(fP + fn[2], player) || this.aOp(fP + fn[3], player)
	}, this.aOq = function(aC, aOr, aOs, aOt) {
		this.aOO[aC] = aOr >> 16, this.aOP[aC] = aOr >> 8 & 255, this.aOQ[aC] = 255 & aOr, this.aOS[aC] = aOs >> 16, this.aOT[aC] = aOs >> 8 & 255, this.aOU[aC] = 255 & aOs, this.aOV[aC] = aOt >> 16, this.aOW[aC] = aOt >> 8 & 255, this.aOX[aC] =
			255 & aOt
	}, this.aOu = function(aC) {
		return [(this.aOO[aC] << 16) + (this.aOP[aC] << 8) + this.aOQ[aC], (this.aOS[aC] << 16) + (this.aOT[aC] << 8) + this.aOU[aC], (this.aOV[aC] << 16) + (this.aOW[aC] << 8) + this.aOX[aC]]
	}, this.hL = function(fP) {
		return 208 <= aIA[fP + 3]
	}, this.a2g = function(player, fP) {
		return this.hL(fP) && this.a2j(player, fP)
	}, this.a2j = function(player, fP) {
		return player === this.fd(fP)
	}, this.aOv = function(fP) {
		return 208 <= aIA[fP + 3] && aIA[fP + 3] < 224
	}, this.kK = function(fP) {
		return 224 <= aIA[fP + 3] && aIA[fP + 3] < 248
	}, this.aOw = function(fP) {
		return 248 <= aIA[fP + 3]
	}, this.a2Z = function(fP) {
		for (var fn = this.fn, aC = 3; 0 <= aC; aC--)
			if (this.iT(fP + fn[aC])) return !0;
		return !1
	}, this.fg = function(fP) {
		return this.hL(fP) || this.fc(fP)
	}, this.iT = function(fP) {
		return 0 === aIA[fP + 3] && 2 === aIA[fP + 2]
	}, this.fc = function(fP) {
		return 0 === aIA[fP + 3] && 1 === aIA[fP + 2]
	}, this.aOx = function(fP) {
		return 0 === aIA[fP + 3] && 3 === aIA[fP + 2]
	}, this.fq = function(fP) {
		return 0 === aIA[fP + 3] && 5 === aIA[fP + 2]
	}, this.aOo = function(fP) {
		return 0 === aIA[fP + 3] && 3 <= aIA[fP + 2]
	}, this.fT = function(fP) {
		return (aIA[fP] >> 1 << 8) + aIA[fP + 1]
	}, this.aOy = function(fP) {
		return 1 & aIA[fP]
	}, this.aOp = function(fP, player) {
		return this.fc(fP) || this.hL(fP) && player !== this.fd(fP)
	}, this.fd = function(fP) {
		return ((3 & aIA[fP]) << 7) + ((3 & aIA[fP + 1]) << 5) + ((3 & aIA[fP + 2]) << 3) + (7 & aIA[fP + 3])
	}, this.a2h = function(fP) {
		aOz(fP, 1)
	}, this.aP0 = function(fP) {
		aOz(fP, 2)
	}, this.a2L = function(fP, player) {
		aIA[fP] = this.aOO[player], aIA[fP + 1] = this.aOP[player], aIA[fP + 2] = this.aOQ[player], aIA[fP + 3] = 208 + this.aOR[player], aP2(fP)
	}, this.hG = function(fP, player) {
		aIA[fP] = this.aOS[player], aIA[fP + 1] = this.aOT[player], aIA[fP + 2] = this.aOU[player], aIA[fP + 3] = 224 + this.aOR[player], aP2(fP)
	}, this.kL = function(fP, player) {
		aIA[fP] = this.aOV[player], aIA[fP + 1] = this.aOW[player], aIA[fP + 2] = this.aOX[player], aIA[fP + 3] = 248 + this.aOR[player], aP2(fP)
	}, this.aP3 = function(player, oC, oD, oP, oQ) {
		for (var aC, gD, aP4 = aOb = null !== aOb && aOb.buffer === aIA.buffer ? aOb : new Int32Array(aIA.buffer), j = bV.fw, g4 = this.aOR[player], aP5 = player >> 3, aP6 = aP7(3, 3, 3, 255), eT = aP5 >> 4, wo = aP5 >> 2 & 3, aP5 = 3 & aP5,
				aP8 = aP7(eT, wo, aP5, 208 + g4), aP9 = aP7(eT, wo, aP5, 224 + g4), aPA = aP7(eT, wo, aP5, 248 + g4), aPB = aP7(this.aOO[player], this.aOP[player], this.aOQ[player], 208 + g4), aPC = aP7(this.aOS[player], this.aOT[player], this
					.aOU[player], 224 + g4), aPD = aP7(this.aOV[player], this.aOW[player], this.aOX[player], 248 + g4), aBJ = bd.aI9, aPE = !1, fu = oD; fu <= oQ; fu++) {
			var aPF = fu * j + oP,
				aPG = 1,
				aPH = 0;
			for (fu >= aBJ[1] && fu <= aBJ[3] && (aPG = fu * j + aBJ[0], aPH = fu * j + aBJ[2]), aC = fu * j + oC; aC <= aPF; aC++) {
				if ((gD = aP4[aC] & aP6) === aP8) aP4[aC] = aPB;
				else if (gD === aP9) aP4[aC] = aPC;
				else {
					if (gD !== aPA) continue;
					aP4[aC] = aPD
				}
				aPE = aPE || aPG <= aC && aC <= aPH
			}
		}
		aPE && (be.oc = !0)
	}
}

function d1() {
	var aPI = 0,
		aPJ = new Uint16Array(64);

	function fH(aAM) {
		aPI -= 2;
		for (var aC = aAM; aC < aPI; aC += 2) aPJ[aC] = aPJ[aC + 2], aPJ[aC + 1] = aPJ[aC + 3]
	}
	this.dv = function() {
		aPI = 0
	}, this.eq = function() {
		var aC, kI, jR;
		if (0 !== aPI)
			if (0 === ah.nl[aE.fV]) aPI = 0;
			else if (0 === ae.gs(aE.fV)) aPI = 0;
		else
			for (aC = aPI - 2; 0 <= aC; aC -= 2)(kI = aPJ[aC]) < aE.fi && 0 === ah.nl[kI] ? fH(aC) : (jR = aPJ[aC + 1], (kI >= aE.fi && bw.aPL(aE.fV) || kI < aE.fi && bw.aPM(aE.fV, kI)) && (bB.iD.iK(jR, kI), fH(aC)))
	}, this.iL = function(kI, jR) {
		! function(kI, jR) {
			for (var aC = 0; aC < aPI; aC += 2)
				if (aPJ[aC] === kI) return aPJ[aC + 1] = Math.min(aPJ[aC + 1] + jR, 1023), 1;
			return
		}(kI, jR) && 64 !== aPI && (aPJ[aPI] = kI, aPJ[aPI + 1] = jR, aPI += 2)
	}
}

function cd() {
	function aPU(player) {
		var em;
		bD.h7.a8N(player) && (em = ah.hn[player] - ah.a8S[player] + ae.aPW(player), bg.hB(player, Math.abs(em), em < 0 ? 18 : 12)), ah.hn[player] = 0, ah.a8S[player] = 0
	}

	function aPd() {
		aY.show(!1, !1, !1, !0), aX.aHB(), bU.a4S.a5P()
	}

	function aPQ(player, aPc) {
		for (var aC = aPc.length - 1; 0 <= aC; aC--) ae.aPf(aPc[aC], player)
	}

	function aPT(player) {
		var jh = ah.jh,
			ji = ah.ji,
			jj = ah.jj,
			jk = ah.jk,
			fw = bV.fw;
		if (ah.hZ[player]) {
			ah.hZ[player] = 0;
			for (var oC = jh[player], oD = jj[player], fs = ji[player]; oC <= fs; fs--)
				for (var fu = jk[player]; oD <= fu; fu--) {
					var hJ = 4 * (fu * fw + fs);
					ad.a2g(player, hJ) && ad.a2h(hJ)
				}
		}
		ji[player] = jk[player] = 0, jh[player] = jj[player] = Math.max(fw, bV.fx)
	}
	this.e3 = function(hJ) {
		var player, em = ah.hZ[hJ] + ah.a2G[hJ];
		bQ.z.lD[hJ] ? em && (aPQ(player = hJ, ae.aPR(player)), ag.aPS(player), aPT(player), aG.h9(player), ae.clear(player), aPU(player), function(player) {
			ah.a2G[player] = 0, ah.hD[player] = [], ah.hR[player] = [], ah.hS[player] = [], ah.gA[player] = []
		}(player)) : !em && ah.hD[hJ].length || this.aPP(hJ)
	}, this.aPP = function(player) {
		! function(player) {
			bD.h7.kW(player) || (ah.a5U[player] = bl.a5i.aPb(), aE.a4t++);
			var aPc = ae.aPR(player);
			0 === aPc.length ? bD.h7.a8K(player) && aPd() : (aPQ(player, aPc), function(player, aPc) {
				var aPh = aPc[function(aPc) {
					var aC, eU = 0;
					for (aC = aPc.length - 1; 1 <= aC; aC--) ah.hZ[aPc[aC]] > ah.hZ[aPc[eU]] && (eU = aC);
					return eU
				}(aPc)];
				9 === aE.lR && (1 === bj.fj[player] ? az.l1(8) && b0.aPi(aPh) : aF.iY[player] && (aO.aBt(765, 0), aO.a3A(280, L(175, [ah.a3B[aPh], ah.a3B[player]]), 765, aPh, bE.qR, bE.rt, -1, !0)));
				if (bD.h7.a8K(player)) aPd(), aO.a53(aPh, 1);
				else {
					for (var aC = aPc.length - 1; 0 <= aC; aC--)
						if (bD.h7.a8N(aPc[aC]) && (bg.nh[4 - bD.h7.kW(player)]++, bD.h7.a8K(aPc[aC]))) return aO.a53(player, 0);
					bD.h7.kW(player) || aO.aBa(0, player, aPh)
				}
			}(player, aPc))
		}(player), ag.aPS(player), aPT(player), aPU(player),
			function(player) {
				ah.nl[player] = 0, ah.hD[player] = null, ah.hR[player] = null, ah.hS[player] = null, ah.gA[player] = null
			}(player), aG.h9(player), ae.clear(player), bQ.aPZ.aPa(player)
	}
}

function d6() {
	var input;

	function aPj(e) {
		(e = e.target.files) && 0 < e.length && b7.aPm(e[0])
	}

	function aPq(e) {
		var ev = new Image;
		ev.onload = aPr, ev.src = e.target.result
	}

	function aPr(e) {
		var e = e.target,
			j = e.width,
			k = e.height,
			aPt = bm.buffer.data[162].value,
			max = Math.min(bV.aPu, aPt),
			aPt = (max = a1.id || bM.uH() ? Math.min(1400, aPt) : max) / Math.max(j, k);
		if (aPt < 1 && (j = Math.floor(aPt * j + .125), k = Math.floor(aPt * k + .125)), max < j || max < k || j < 10 || k < 10) aPt = "Invalid Image Dimensions!", a1.a0Z ? a1.a0Z.showToast(aPt) : alert(aPt);
		else {
			for (var max = document.createElement("canvas"), aPt = (max.width = j, max.height = k, max.getContext("2d", {
						willReadFrequently: !0
					})), aPw = document.createElement("canvas"), aPx = (aPw.width = e.width, aPw.height = e.height, aPw.getContext("2d")), e = (aPx.drawImage(e, 0, 0), aPx.getImageData(0, 0, aPw.width, aPw.height)), aPx = aPt.createImageData(j, k),
					src = e.data, aQ0 = aPx.data, aF0 = aPw.width / j, aF1 = aPw.height / k, fu = 0; fu < k; fu++)
				for (var fs = 0; fs < j; fs++) {
					var aQ1 = Math.floor(fs * aF0),
						aQ1 = 4 * (Math.floor(fu * aF1) * aPw.width + aQ1),
						aQ4 = 4 * (fu * j + fs);
					aQ0[aQ4] = src[aQ1], aQ0[1 + aQ4] = src[1 + aQ1], aQ0[2 + aQ4] = src[2 + aQ1], aQ0[3 + aQ4] = 255
				}
			aPt.putImageData(aPx, 0, 0), 20 === u.wS && u.a65().aPr(max)
		}
	}
	this.dv = function() {
		(input = document.createElement("input")).type = "file", input.setAttribute("accept", ".png, .jpg, .gif, .jpeg"), input.onchange = aPj
	}, this.yv = function() {
		input && (input.onchange = null, input.value = "", input = null)
	}, this.aPk = function() {
		input.click()
	}, this.aPm = function(aPn) {
		var h = aPn.name.split("."),
			h = h[h.length - 1].toLowerCase();
		"gif" !== h && "jpg" !== h && "jpeg" !== h && "png" !== h || ((h = new FileReader).onload = aPq, h.readAsDataURL(aPn))
	}
}

function d4() {
	this.aQ5 = new Uint32Array(aE.fi), this.dv = function() {
		10 === aE.lR && this.aQ5.fill(0)
	}, this.eq = function() {
		10 === aE.lR && this.ly()
	}, this.ly = function() {
		for (var hJ, target, aHO, aQ5 = this.aQ5, xw = am.lk, tK = ah.hn, aC = am.lf - 1; 0 <= aC; aC--)(hJ = xw[aC]) >= aE.l9 || (target = Math.max(bO.gC(tK[hJ], 4), 2048), aHO = Math.max(af.aHP(hJ), 100), aQ5[hJ] += bO.gC(aHO * target, 1e4),
			aQ5[hJ] > target && (aQ5[hJ] = target))
	}, this.a8W = function(player, iY) {
		return 10 !== aE.lR || bD.h7.kW(player) ? iY : Math.min(this.aQ5[player], iY)
	}, this.a8c = function(player, iY) {
		10 !== aE.lR || bD.h7.kW(player) || (this.aQ5[player] -= iY)
	}
}

function d7() {
	var aQ6 = -1,
		aQ7 = null,
		aQ8 = -1,
		zO = 4;

	function aQA() {
		aN.aAt() ? be.render() : be.a51()
	}

	function aQI(ev, fo) {
		var eT = ev >> 16,
			wo = ev >> 8 & 255,
			ev = 255 & ev,
			aQJ = 255 - fo,
			aQJ = (aQJ < eT && aQJ < wo && aQJ < ev && (fo = -fo), aQ6 >> 7),
			aQL = aQ6 >> 5 & 3,
			aQM = aQ6 >> 3 & 3;
		return (Math.max(Math.min(eT + fo, 252 + aQJ), aQJ) << 16) + (Math.max(Math.min(wo + fo, 252 + aQL), aQL) << 8) + Math.max(Math.min(ev + fo, 252 + aQM), aQM)
	}

	function aQ9() {
		return -1 !== aQ6 && (ad.aOq(aQ6, aQ7[0], aQ7[1], aQ7[2]), aQF(aQ6), aQ6 = -1)
	}

	function aQF(player) {
		var aQN = ah;
		bi.e2 = !0, ad.aP3(player, aQN.jh[player], aQN.jj[player], aQN.ji[player], aQN.jk[player])
	}
	this.dv = function() {
		aQ7 = null, aQ8 = aQ6 = -1, zO = bO.j0(Math.floor(bm.buffer.data[16].value), 0, 16)
	}, this.eq = function(c3) {
		if (bm.buffer.data[15].value && 0 !== zO && (c3 || !bM.uH())) {
			var c3 = bP.i2(bM.hq),
				i3 = bP.i4(bM.hr);
			if (bP.i5(c3, i3)) {
				c3 = bP.g8(c3, i3), i3 = bP.fb(c3);
				if (aQ8 === i3)
					if (ad.hL(i3)) {
						if (aQ6 === ad.fd(i3)) return
					} else if (-1 === aQ6) return;
				! function(fP) {
					ad.hL(fP) ? (fP = ad.fd(fP)) !== aQ6 && (aQ9(), function(player) {
						aQ6 = player, aQ7 = ad.aOu(player);
						var aQD = function() {
							var qD = aQ7,
								aQG = zO << 2,
								aQH = aQG << 1;
							return [aQI(qD[0], aQG), aQI(qD[1], aQH), aQI(qD[2], aQH)]
						}();
						ad.aOq(player, aQD[0], aQD[1], aQD[2]), aQF(player)
					}(fP), aQA()) : aQ9() && aQA()
				}(aQ8 = i3)
			} else aQ9() && aQA()
		}
	}
}

function d8() {
	var zD = 0,
		aQO = 0,
		aQP = 0,
		aQQ = 0,
		aQ8 = -1;

	function aQT(fP) {
		if (aQ8 === fP) return !1;
		if (-1 === (aQ8 = fP)) zD = 0, aO.aC7(zD, 0);
		else {
			if (ad.hL(fP)) return aQP = ad.fd(fP), l8 = ah.hn[aQP] - ah.a8S[aQP], (4 !== zD || l8 !== aQO) && (zD = 4, aQO = l8, aO.aC7(zD, l8), !0);
			if (ad.fc(fP)) return 3 !== zD && (zD = 3, aO.aC7(zD, 0), !0);
			if (ad.fq(fP)) return 2 !== zD && (zD = 2, aO.aC7(zD, 0), !0);
			var l8 = bQ.ly.aAh(bM.hq, bM.hr);
			if (-1 === l8) return 1 !== zD && (zD = 1, aO.aC7(zD, 0), !0);
			fP = bQ.z.aBi[l8];
			if (aQP = bQ.z.n2[l8], aQQ = bQ.z.n3[l8] >> 3, 5 === zD && fP === aQO) return !1;
			zD = 5, aQO = fP, aO.aC7(zD, fP)
		}
		return !0
	}
	this.dv = function() {
		aQQ = aQP = aQO = zD = 0, aQ8 = -1
	}, this.eq = function(c3) {
		var i3;
		!c3 && bM.uH() || (c3 = bP.i2(bM.hq), i3 = bP.i4(bM.hr), bP.i5(c3, i3) ? (c3 = bP.g8(c3, i3), aQT(bP.fb(c3))) : aQT(-1))
	}, this.nS = function() {
		var aQV, l8, aAf, aQU;
		if (0 !== zD && 2 !== zD)
			if (bM.uH()) {
				if (1 !== zD && 3 !== zD) {
					if (4 === zD) return void(l8 = ah.hn[aQP] - ah.a8S[aQP], aQO === l8 || (aQO = l8, aO.aC7(zD, l8)));
					(aAf = bQ.ly.oB(aQQ, aQP)) < 0 ? (zD = 1, aO.aC7(zD, 0)) : (aQU = bQ.z.aBi[aAf]) !== aQO && (aQO = aQU, aO.aC7(zD, aQU))
				}
			} else if (1 === zD) - 1 !== (aAf = bQ.ly.aAh(bM.hq, bM.hr)) && (zD = 5, aQO = bQ.z.aBi[aAf], aO.aC7(zD, aQO));
		else if (3 === zD) ad.hL(aQ8) && (zD = 4, aQV = ad.fd(aQ8), aQO = ah.hn[aQV] - ah.a8S[aQV], aO.aC7(zD, aQO));
		else if (4 === zD) {
			if (ad.hL(aQ8)) return void(aQV = ad.fd(aQ8), l8 = ah.hn[aQV] - ah.a8S[aQV], aQO === l8 || (aQO = l8, aO.aC7(zD, l8)));
			zD = 3, aO.aC7(zD, 0)
		} else - 1 === (aAf = bQ.ly.aAh(bM.hq, bM.hr)) ? (zD = 1, aO.aC7(zD, 0)) : (aQU = bQ.z.aBi[aAf]) !== aQO && (aQO = aQU, aO.aC7(zD, aQU))
	}
}

function dh() {
	function aQX(e) {
		var h, e = e.target.files;
		e && 0 < e.length && (e = e[0], "json" === (h = e.name.split("."))[h.length - 1].toLowerCase()) && ((h = new FileReader).onload = aQf, h.readAsText(e))
	}

	function aQf(e) {
		var aQi;
		aE.a4k || (e = JSON.parse(e.target.result), aQi = aE.data = new a9T, aQj(e, aQi, "mapType", 0, 2), aQj(e, aQi, "mapProceduralIndex", 0, 255), aQj(e, aQi, "mapRealisticIndex", 0, 255), aQj(e, aQi, "mapSeed", 0, 16383), function(aQh, aQi, hK,
				max) {
				aQh = aQh[hK];
				aQi[hK] = aQp(aQh) ? aQh.slice(0, max) : aQi[hK]
			}(e, aQi, "mapName", 20), function(aQh, aQi, hK) {
				var aPs;
				2 === aQi.mapType && (!aQp(aQh = aQh[hK]) || aQh.length <= 20 ? aQi.mapType = 0 : ((aPs = new Image).onload = function() {
					bC.aQq.aQr(aPs, 1), aPs.onload = null, aPs = null
				}, aPs.src = aQh))
			}(e, aQi, "canvas"), aQj(e, aQi, "passableWater", 0, 1), aQj(e, aQi, "passableMountains", 0, 1), aQj(e, aQi, "playerCount", 1, 512), aQj(e, aQi, "humanCount", 1, 1), aQj(e, aQi, "selectedPlayer", 0, 0), aQj(e, aQi, "gameMode", 0, 1),
			aQj(e, aQi, "playerMode", 0, 0), aQj(e, aQi, "battleRoyaleMode", 0, 0), aQj(e, aQi, "numberTeams", 0, 8), aQj(e, aQi, "isZombieMode", 0, 0), aQj(e, aQi, "isContest", 0, 0), aQj(e, aQi, "isReplay", 0, 0), aQm(e, aQi, "elo", 16, 2,
				16383), aQj(e, aQi, "colorsType", 0, 1), aQj(e, aQi, "colorsPersonalized", 0, 1), aQm(e, aQi, "colorsData", 32, 512, 262143), aQj(e, aQi, "selectableColor", 0, 1), aQm(e, aQi, "teamPlayerCount", 16, 9, 512), aQj(e, aQi,
				"neutralBots", 0, 1), aQj(e, aQi, "botDifficultyType", 0, 3), aQj(e, aQi, "botDifficultyValue", 0, 15), aQm(e, aQi, "botDifficultyTeam", 8, 9, 15), aQm(e, aQi, "botDifficultyData", 8, 512, 15), aQj(e, aQi, "spawningType", 0, 2),
			aQj(e, aQi, "spawningSeed", 0, 16383), aQm(e, aQi, "spawningData", 16, 1024, 4095), aQj(e, aQi, "selectableSpawn", 0, 1), aQj(e, aQi, "playerNamesType", 0, 2),
			function(aQh, aQi, hK, size, max) {
				var a7U = aQh[hK];
				if (Array.isArray(a7U)) {
					for (var a7V = new Array(size), fl = Math.min(a7U.length, size), aC = 0; aC < fl; aC++) a7V[aC] = aQp(a7U[aC]) ? a7U[aC].slice(0, max) : "";
					a7V.fill("", fl), aQi[hK] = a7V
				}
			}(e, aQi, "playerNamesData", 512, 20), aQj(e, aQi, "selectableName", 0, 1), aQj(e, aQi, "aIncomeType", 0, 2), aQj(e, aQi, "aIncomeValue", 0, 255), aQm(e, aQi, "aIncomeData", 8, 512, 255), aQj(e, aQi, "tIncomeType", 0, 2), aQj(e, aQi,
				"tIncomeValue", 0, 255), aQm(e, aQi, "tIncomeData", 8, 512, 255), aQj(e, aQi, "iIncomeType", 0, 2), aQj(e, aQi, "iIncomeValue", 0, 255), aQm(e, aQi, "iIncomeData", 8, 512, 255), aQj(e, aQi, "sResourcesType", 0, 2), aQj(e, aQi,
				"sResourcesValue", 0, 2047), aQm(e, aQi, "sResourcesData", 16, 512, 2047), u.y(), u.z.wL[0] = 0, u.v(19))
	}

	function aQj(aQh, aQi, hK, min, max) {
		aQh = aQh[hK];
		aQi[hK] = "number" == typeof aQh && min <= aQh && aQh <= max ? Math.floor(aQh) : aQi[hK]
	}

	function aQp(pe) {
		return "string" == typeof pe
	}

	function aQm(aQh, aQi, hK, aQs, size, max) {
		var a7U = aQh[hK];
		if (Array.isArray(a7U)) {
			for (var a7V = new(8 === aQs ? Uint8Array : 16 === aQs ? Uint16Array : Uint32Array)(size), fl = Math.min(a7U.length, size), aC = 0; aC < fl; aC++) a7V[aC] = bO.j0(a7U[aC], 0, max);
			aQi[hK] = a7V
		}
	}
	this.aQW = function() {
		var input = document.createElement("input");
		input.type = "file", input.setAttribute("accept", ".json"), input.onchange = aQX, input.click()
	}, this.aQY = function() {
		for (var aQb, aIl, aA3 = aE.data, keys = Object.keys(aA3), aQZ = {}, aC = 0; aC < keys.length; aC++) {
			var key = keys[aC];
			aA3[key] instanceof Uint8Array || aA3[key] instanceof Uint16Array || aA3[key] instanceof Uint32Array ? aQZ[key] = Array.from(aA3[key]) : aQZ[key] = aA3[key]
		}
		aQZ.canvas = 2 === aQZ.mapType && aQZ.canvas ? aQZ.canvas.toDataURL() : null, aQb = aQZ, aQb = JSON.stringify(aQb, null, 2), aQb = new Blob([aQb], {
			type: "application/json"
		}), (aIl = document.createElement("a")).href = URL.createObjectURL(aQb), aIl.download = "tt_scenario.json", aIl.click()
	}
}

function ch() {
	var aQt, aQu, size, kI, iY, aQv;

	function aQw(player) {
		return player < aE.l9 ? aQt * player : aQt * aE.l9 + aQu * (player - aE.l9)
	}
	this.dv = function() {
		aQt = aE.l9 < 16 ? 12 : 8, aQu = 4;
		var fl = aQw(aE.fi);
		size = new Uint8Array(aE.fi), kI = new Uint16Array(fl), iY = new Uint32Array(fl), aQv = new Uint8Array(fl)
	}, this.tO = function(aDU, aQx) {
		var aQy = this.ho(aDU, aQx),
			aQx = (this.hm(aDU, aQx, 0), bD.h7.hA(aDU, aQy));
		bg.hB(aDU, aQy - aQx, 12)
	}, this.clear = function(player) {
		size[player] = 0
	}, this.aPf = function(player, aQx) {
		var aR1, aQx = function(player, aQx) {
			var aC, m4 = aQw(player);
			for (aC = size[player] - 1; 0 <= aC; aC--)
				if (kI[m4 + aC] === aQx) return aC;
			return size[player]
		}(player, aQx);
		aQx !== size[player] && (aR1 = iY[aQw(player) + aQx], this.hC(player, aQx), this.eu(player, aR1, aE.fi))
	}, this.kU = function(player, aQx) {
		for (var m4 = aQw(player), aC = size[player] - 1; 0 <= aC; aC--)
			if (kI[m4 + aC] === aQx) return !0;
		return !1
	}, this.kn = function(player) {
		return player < aE.l9 ? size[player] < aQt : size[player] < aQu
	}, this.gs = function(player) {
		return size[player]
	}, this.gx = function(player, aC) {
		return kI[aQw(player) + aC]
	}, this.gy = function(player, aC) {
		return iY[aQw(player) + aC]
	}, this.ho = function(player, aQx) {
		for (var m4 = aQw(player), aC = size[player] - 1; 0 <= aC; aC--)
			if (kI[m4 + aC] === aQx) return iY[m4 + aC];
		return 0
	}, this.aPW = function(player) {
		for (var m4 = aQw(player), gD = 0, aC = size[player] - 1; 0 <= aC; aC--) gD += iY[m4 + aC];
		return gD
	}, this.hm = function(player, aQx, aR1) {
		for (var m4 = aQw(player), aC = size[player] - 1; 0 <= aC; aC--) kI[m4 + aC] === aQx && (iY[m4 + aC] = aR1)
	}, this.hX = function(player, aC, aR1) {
		iY[aQw(player) + aC] = Math.max(aR1, 0)
	}, this.hY = function(player, aC) {
		aQv[aQw(player) + aC] = 0
	}, this.gz = function(player, aC) {
		return aQv[aQw(player) + aC]
	}, this.eu = function(player, aR1, aQx) {
		ap.jw.kl[player] = ap.jw.kl[aQx] = 8, bD.h7.a8N(aQx) && bg.nh[6 - bD.h7.kW(player)]++;
		for (var m4 = aQw(player), aC = size[player] - 1; 0 <= aC; aC--)
			if (kI[m4 + aC] === aQx) return iY[m4 + aC] += aR1, void(iY[m4 + aC] = iY[m4 + aC] > aE.a9N ? aE.a9N : iY[m4 + aC]);
		kI[m4 + size[player]] = aQx, iY[m4 + size[player]] = aR1, aQv[m4 + size[player]] = 1, size[player]++, aQx === aE.fV ? aO.a53(player, 5) : player < aE.l9 && player === aE.fV && ag.aBc(aQx)
	}, this.hC = function(player, eU) {
		var g4, m4;
		if (0 !== size[player])
			for (m4 = aQw(player), size[player]--, g4 = eU; g4 < size[player]; g4++) kI[m4 + g4] = kI[m4 + g4 + 1], iY[m4 + g4] = iY[m4 + g4 + 1], aQv[m4 + g4] = aQv[m4 + g4 + 1]
	}, this.aPR = function(player) {
		for (var g4, m4, aPc = [], aC = am.lf - 1; 0 <= aC; aC--)
			for (m4 = aQw(am.lk[aC]), g4 = size[am.lk[aC]] - 1; 0 <= g4; g4--)
				if (kI[m4 + g4] === player) {
					aPc.push(am.lk[aC]);
					break
				} return aPc
	}
}

function ci() {
	var aR2;

	function aR4(player) {
		var eT, ko;
		return bD.h7.kW(player) && player < aE.l9 ? 0 : (eT = aR2[bO.gC((aE.fi - 1) * ah.hZ[player], aE.kt)], bi.l6() < 1920 && (eT = Math.max(bO.gC(100 * (13440 - 6 * bi.l6()), 1920), eT)), ko = af.kp(player), ah.hn[player] > ko && (eT -= bO.gC(2 *
			eT * (ah.hn[player] - ko), ko)), Math.min(Math.max(eT, 0), 700))
	}

	function aRJ(oO) {
		for (var hZ = ah.hZ, lk = am.lk, aC = am.lf - 1; 0 <= aC; aC--) {
			var hJ = lk[aC];
			bD.h7.hA(hJ, bO.gC(oO * hZ[hJ], 32))
		}
	}

	function aRG() {
		var a5R = aE.fV;
		bR.gH[0] = ah.hn[a5R] - ah.a8S[a5R]
	}

	function aRI(eU) {
		var a5R = aE.fV,
			a5R = ah.hn[a5R] - ah.a8S[a5R] - bR.gH[0];
		af.aFz += a5R, bg.nh[eU] += a5R
	}
	this.aFz = 0, this.e1 = function() {
		for (var fl = aE.fi, aC = (aR2 = new Uint16Array(fl), 0); aC < fl; aC++) aR2[aC] = 100 + aR3(bO.gC(25600 * aC, fl - 4), 9)
	}, this.dv = function() {
		(this.aFz = 0) === aE.data.iIncomeType ? this.aHP = aR4 : 1 === aE.data.iIncomeType ? this.aHP = function(player) {
			return bO.gC(aE.data.iIncomeValue * aR4(player), 64)
		} : this.aHP = function(player) {
			return bO.gC(aE.data.iIncomeData[player] * aR4(player), 64)
		}
	}, this.eq = function() {
		if (bi.l6() % 10 == 9 && (af.aFz = 0, function() {
				aRG();
				for (var lk = am.lk, hn = ah.hn, aC = am.lf - 1; 0 <= aC; aC--) {
					var hJ = lk[aC],
						aRH = bO.gC(af.aHP(hJ) * hn[hJ], 1e4);
					bD.h7.hA(hJ, Math.max(aRH, 1))
				}
				aRI(9)
			}(), function() {
				if (0 !== aE.data.aIncomeType) {
					if (aRG(), 1 === aE.data.aIncomeType)
						for (var hZ = ah.hZ, lk = am.lk, oO = aE.data.aIncomeValue, aC = am.lf - 1; 0 <= aC; aC--) {
							var hJ = lk[aC];
							bD.h7.hA(hJ, bO.gC(oO * hZ[hJ], 128))
						} else 2 === aE.data.aIncomeType && function() {
							for (var hZ = ah.hZ, lk = am.lk, oO = aE.data.aIncomeData, aC = am.lf - 1; 0 <= aC; aC--) {
								var hJ = lk[aC];
								bD.h7.hA(hJ, bO.gC(oO[hJ] * hZ[hJ], 128))
							}
						}();
					aRI(18)
				}
			}(), bi.l6() % 100 == 99)) {
			if (aRG(), 0 === aE.data.tIncomeType) aRJ(32);
			else if (1 === aE.data.tIncomeType) aRJ(aE.data.tIncomeValue);
			else
				for (var hZ = ah.hZ, lk = am.lk, oO = aE.data.tIncomeData, aC = am.lf - 1; 0 <= aC; aC--) {
					var hJ = lk[aC];
					bD.h7.hA(hJ, bO.gC(oO[hJ] * hZ[hJ], 32))
				}
			aRI(8)
		}
	}, this.kp = function(player) {
		var aCf = Math.min(bQ.ly.aR6(player), 1024),
			player = this.aR7(player) * (1024 - aCf);
		return Math.max(bO.gC(player, 1024), 1)
	}, this.a8T = function(player) {
		var aCf = Math.min(bQ.ly.aR6(player), 1024);
		return bO.gC(this.aR8(player) * (1024 - aCf), 1024)
	}, this.aR8 = function(player) {
		player = ah.hZ[player] * aE.a9Q;
		return Math.min(player, aE.a9N)
	}, this.aR7 = function(player) {
		return Math.min(100 * ah.hZ[player], aE.a9O)
	}, this.s9 = function(player, sA) {
		bu.sd(player, sA, bR.gI[0], 0), bD.h7.hA(sA, bR.gI[0]), bg.se(player, sA), ag.aR9(player, bR.gI[0] + bR.gI[1]), ag.sf(sA, bR.gI[0]), bD.h7.nJ(player)
	}, this.aRA = function() {
		for (var fl = am.lf, xw = am.lk, m4 = 0, tK = ah.hn, aC = 0; aC < fl; aC++) m4 += tK[xw[aC]];
		return m4
	}, this.aRB = function(aRC) {
		for (var hJ, fl = am.lf, xw = am.lk, m4 = 0, tK = ah.hn, fj = bj.fj, aC = 0; aC < fl; aC++) fj[hJ = xw[aC]] === aRC && (m4 += tK[hJ]);
		return m4
	}
}

function ck() {
	var aRN, aRO, aRP, aRQ, aRR, aRS, aRT, aRU, aRV, aRW, aRX, aRY, aRZ, aRa, aRb, aRc, aRd, aRe, aRg, aRh, aIe, aRi, aRj, aRp, aRq, aRf = null,
		aRl = 0,
		aRm = !1,
		aRn = new Float32Array(4),
		aRo = 0,
		aGU = 112,
		aRr = 0;

	function aRv() {
		aRf.width = i.j, aRf.height = i.k, aRg = aRf.getContext("2d", {
			alpha: !0
		}), bD.tp.textAlign(aRg, 1), bD.tp.textBaseline(aRg, 1), aRg.imageSmoothingEnabled = !0, aRf.oncontextrestored = aRv
	}

	function ts() {
		aRV = Math.floor(+i.j2), aRW = Math.floor(.5 * aRV), aRv()
	}

	function aRs() {
		var aC, aRx;
		for (zr.font = bD.tp.vs(1, 100 * aRX), aRx = 80 / Math.floor(zr.measureText(bD.pi.a3z(aE.a9N)).width), zr.font = bD.tp.vs(1, 100), aC = aE.fi - 1; 0 <= aC; aC--) aRU[aC] = 100 / Math.floor(zr.measureText(ah.a3B[aC]).width), aRT[aC] = Math
			.min(aRx, aRU[aC])
	}

	function aRy(aC) {
		return !aRr || (aC = ah.hn[aC]) < 1e6 ? 1 : aC < 1e7 ? aRn[0] : aRn[Math.min(Math.floor(Math.log10(aC)) - 6, 3)]
	}

	function aRw(iu) {
		aRm = !1, aRl = bi.el, aRe = !1, aRd = 1, aRb = aRc = 0, iu.clearRect(0, 0, i.j, i.k);
		for (var aS5, aS6, aC, aS7, fontSize, aS8, oC = jS / j3, oD = jT / j3, oP = (i.j + jS) / j3, oQ = (i.k + jT) / j3, aS9 = 0 !== ah.nl[aE.fV] && !bD.h7.kW(aE.fV), g4 = am.lf - 1; 0 <= g4; g4--) aC = am.lk[g4], (fontSize = Math.floor(aRa * j3 *
			aRy(aC) * aRT[aC] * aRR[aC])) < aRZ || aRV <= fontSize || aRP[aC] + aRR[aC] > oC && aRP[aC] < oP && aRQ[aC] + aRS[aC] > oD && aRQ[aC] < oQ && (aS5 = Math.floor(i.j * (aRP[aC] + aRR[aC] / 2 - oC) / (oP - oC)), aS6 = Math.floor(i.k * (
			aRQ[aC] + aRS[aC] / 2 - oD) / (oQ - oD) - .1 * fontSize), aS7 = ad.aER[aC], iu.font = bD.tp.vs(1 === ah.a8J[aC] ? 4 : 1, fontSize), iu.fillStyle = aSA(fontSize, aS7 % 2), aRr ? aSB(iu, aC, fontSize, aS5, aS6, aS7) : aSC(aC,
			fontSize, aS5, aS6, iu), aRe = !0, 0 < aIe[aC] ? function(aS5, aS6, fontSize, aC, iu) {
			0 === ku[aC] ? ak.q0.a3q(aRh[aC]) ? (function(aS5, aS6, fontSize, player, sS, iu) {
				for (var a1p = aS6, it = (iu.globalAlpha = aSK(fontSize), aRy(player) * (aRr ? aRo : aRU[player])), a1o = aS5 - .5 * fontSize / it - .9 * fontSize, g5 = 0; g5 < 2; g5++) iu.fillText(ak.q0.a3i(sS), a1o, a1p), a1o =
					aS5 + .5 * fontSize / it + .9 * fontSize;
				iu.globalAlpha = 1
			}(aS5, aS6, fontSize, aC, aRh[aC], iu), aSE(aS5, aS6, fontSize, 0, 0, iu)) : ak.q0.a3s(aRh[aC]) ? (aSN(aS5, aS6, fontSize, aRh[aC], 0, iu), aSE(aS5, aS6, fontSize, 0, 1, iu)) : (aSN(aS5, aS6, fontSize, aRh[aC], 1, iu), aSE(
				aS5, aS6, fontSize, 1, 0, iu)) : aSN(aS5, aS6, fontSize, aRh[aC], 0, iu)
		}(aS5, aS6, fontSize, aC, iu) : 0 === ku[aC] && aSE(aS5, aS6, fontSize, 0, 0, iu), aS9 && (0 < aIe[aC + aE.fi] || 0 < aIe[aC + 2 * aE.fi] || 0 < aIe[aC + 3 * aE.fi] || 0 < aIe[aC + 4 * aE.fi]) && function(aS5, aS6, fontSize, aC, iu) {
			var ev, hE = -1;
			for (ev = 4; 1 <= ev; ev--) 0 < aIe[aC + ev * aE.fi] && hE++;
			for (ev = 1; ev < 5; ev++) 0 < aIe[aC + ev * aE.fi] && (! function(aS5, aS6, fontSize, ev, aC, aSI, em, iu) {
				var a7i;
				if (1 === ev) {
					aC = aRh[aC + aE.fi];
					if (!ak.q0.a3r(aC)) return function(aS5, aS6, fontSize, sS, aSI, iu) {
						iu.globalAlpha = aSK(fontSize);
						aS5 -= .534 * aSI * fontSize, aSI = aS6 + 1.59 * fontSize;
						iu.font = bD.tp.vs(0, .785 * fontSize), iu.fillText(ak.q0.a3i(sS), aS5, aSI), iu.globalAlpha = 1
					}(aS5, aS6, fontSize, aC, aSI, iu);
					a7i = ak.a3D.a3I[aC - 1024 + ak.q0.a3T]
				} else a7i = 2 === ev ? aM.aAK()[4].canvas[+(em < 255)] : (3 === ev ? aM.aAK()[5] : aM.aAK()[6]).canvas[0];
				aC = ak.a3D.a3J, em = .8 * fontSize / aC, ev = aS5 - .5 * em * aC - .534 * aSI * fontSize, aS5 = aS6 + 1.4 * em * aC;
				iu.setTransform(em, 0, 0, em, ev, aS5), iu.globalAlpha = aSK(fontSize), iu.drawImage(a7i, 0, 0), iu.globalAlpha = 1, iu.setTransform(1, 0, 0, 1, 0, 0)
			}(aS5, aS6, fontSize, ev, aC, hE, aIe[aC + ev * aE.fi], iu), hE -= 2)
		}(aS5, aS6, fontSize, aC, iu), (aS8 = aRX * fontSize) < aRZ || (iu.font = bD.tp.vs(1, aS8), aS6 += Math.floor(.78 * fontSize), aRr ? aSC(aC, aS8, aS5, aS6, iu) : aSB(iu, aC, aS8, aS5, aS6, aS7)))
	}

	function aSC(aC, fontSize, fs, fu, iu) {
		var ___id = aC;
		var showName = aC < aE.l9 || !__fx.settings.hideBotNames;
		var eliminationEstimate = __fx.settings.showEstimatedEliminationAttack ?
			__fx.utils.getEstimatedEliminationAttack(___id, ah.hn[___id] - ah.a8S[___id]) :
			"";
		if (showName) iu.fillText(ah.a3B[aC], fs, fu), aC < aE.l9 && 2 !== ah.a8J[aC] || (aC = fontSize / aRU[aC], iu.fillRect(fs - .5 * aC, fu + bD.tp.a3j * fontSize, aC, Math.max(1, .1 * fontSize)));
		aRr && __fx.settings.showPlayerDensity && (
			__fx.settings.coloredDensity && (iu.fillStyle = __fx.utils.textStyleBasedOnDensity(___id)),
			iu.fillText(__fx.utils.getDensity(___id), fs, showName ? fu + fontSize : fu),
			eliminationEstimate && iu.fillText(eliminationEstimate, fs, showName ? fu + 2 * fontSize : fu + fontSize)
		);
	}

	function aSB(iu, aC, fontSize, aS5, aS6, aS7) {
		var em, a8S = ah.a8S[aC],
			aSH = bD.pi.a3z(ah.hn[aC] - a8S);

		function drawDensity() {
			var eliminationEstimate;
			!aRr && __fx.settings.showPlayerDensity && (__fx.settings.coloredDensity && (iu.fillStyle = __fx.utils.textStyleBasedOnDensity(aC)), iu.fillText(__fx.utils.getDensity(aC), aS5, aS6 + fontSize), eliminationEstimate = __fx.settings
				.showEstimatedEliminationAttack ? __fx.utils.getEstimatedEliminationAttack(aC, ah.hn[aC] - a8S) : "") && iu.fillText(eliminationEstimate, aS5, aS6 + 2 * fontSize)
		}
		a8S ? (em = iu.fillStyle, iu.fillStyle = aSA(fontSize, 2 + aS7 % 2), iu.fillText(aSH, aS5, aS6), iu.fillStyle = em) : aS7 >> 1 & 1 ? (iu.lineWidth = .05 * fontSize, iu.strokeStyle = aSA(fontSize, aS7 % 2), iu.strokeText(aSH, aS5, aS6)) : (1 <
			aS7 && (iu.lineWidth = .12 * fontSize, iu.strokeStyle = aSA(fontSize, aS7), iu.strokeText(aSH, aS5, aS6)), iu.fillText(aSH, aS5, aS6)), drawDensity()
	}

	function aSE(aS5, aS6, fontSize, aSI, aSJ, iu) {
		var aAs = .95 * fontSize / aRj,
			aS5 = aS5 - .5 * aAs * aRi + .8 * aSI * fontSize,
			aSI = aS6 - 1.76 * aAs * aRj - (.35 - bD.tp.a3j + .7) * aSJ * fontSize;
		iu.setTransform(aAs, 0, 0, aAs, aS5, aSI), iu.globalAlpha = aSK(fontSize), iu.drawImage(ac.get(4), 0, 0), iu.globalAlpha = 1, iu.setTransform(1, 0, 0, 1, 0, 0)
	}

	function aSN(aS5, aS6, fontSize, sS, aSI, iu) {
		var io, a1o, aAs;
		iu.globalAlpha = aSK(fontSize), ak.q0.a3r(sS) ? (io = ak.a3D.a3J, iu.setTransform(aAs = 1.1 * fontSize / io, 0, 0, aAs, a1o = aS5 - .5 * aAs * io - .8 * aSI * fontSize, aAs = aS6 - 1.55 * aAs * io), iu.drawImage(ak.a3D.a3I[sS - 1024 + ak.q0
			.a3T], 0, 0), iu.setTransform(1, 0, 0, 1, 0, 0)) : (a1o = aS5 - .8 * aSI * fontSize, aAs = aS6 - (.35 - bD.tp.a3j + 1) * fontSize, iu.fillText(ak.q0.a3i(sS), a1o, aAs)), iu.globalAlpha = 1
	}

	function aSA(fontSize, aS7) {
		return aRW <= fontSize && fontSize < aRV ? bj.aSP[aS7] + aSK(fontSize).toFixed(3) + ")" : bj.aSQ[aS7]
	}

	function aSK(fontSize) {
		return aRW <= fontSize && fontSize < aRV ? 1 - (fontSize - aRW) / (aRV - aRW) : 1
	}

	function aSZ(it, j) {
		return 1 + Math.floor(aRY * it * j)
	}

	function aSW(aC) {
		for (var left = aRP[aC], g4 = aRP[aC] - ah.jh[aC] - 1; 0 <= g4; g4--)
			if (!aSb(aC, --left, aRQ[aC], aRS[aC])) {
				left++;
				break
			} var right = aRP[aC];
		for (g4 = ah.ji[aC] - aRP[aC] - aRR[aC]; 0 <= g4; g4--)
			if (!aSb(aC, ++right + aRR[aC] - 1, aRQ[aC], aRS[aC])) {
				right--;
				break
			} var fs = Math.floor((left + right) / 2),
			top = aRQ[aC];
		for (g4 = aRQ[aC] - ah.jj[aC] - 1; 0 <= g4; g4--)
			if (!aSc(aC, fs, --top, aRR[aC])) {
				top++;
				break
			} var bottom = aRQ[aC];
		for (g4 = ah.jk[aC] - aRQ[aC] - aRS[aC]; 0 <= g4; g4--)
			if (!aSc(aC, fs, ++bottom + aRS[aC] - 1, aRR[aC])) {
				bottom--;
				break
			} var fu = Math.floor((top + bottom) / 2);
		aST(aC, fs, fu, aRR[aC], aRS[aC]) && (aRP[aC] = fs, aRQ[aC] = fu)
	}

	function aST(player, fs, fu, j, k) {
		fo = Math.floor(.2 * j);
		for (var fo, ev = fs + j - 1; fs <= ev; ev--)
			if (!aSb(player, ev, fu, k)) return;
		for (ev = fu + k - 1 - (fo = (fo = Math.floor(.25 * k)) < 1 ? 1 : fo); fu + fo <= ev; ev--)
			if (!aSc(player, fs, ev, j)) return;
		return 1
	}

	function aSb(player, fs, fu, k) {
		return ad.a2g(player, 4 * (fu * bV.fw + fs)) && ad.a2g(player, 4 * ((fu + k - 1) * bV.fw + fs))
	}

	function aSc(player, fs, fu, j) {
		return ad.a2g(player, 4 * (fu * bV.fw + fs)) && ad.a2g(player, 4 * (fu * bV.fw + fs + j - 1))
	}
	this.dv = function() {
		if (aRr = bm.buffer.data[7].value || 8 === aE.lR, aRe = !1, aRa = .88, aRX = .5, aRY = 1.8, aRZ = 12 - 3 * bm.buffer.data[9].value, aRO = aRN = 0, aRP = new Uint16Array(aE.fi), aRQ = new Uint16Array(aE.fi), aRR = new Uint16Array(aE.fi),
			aRS = new Uint16Array(aE.fi), aRT = new Float32Array(aE.fi), aRU = new Float32Array(aE.fi), aRh = new Uint16Array(2 * aE.fi), aIe = new Uint8Array(5 * aE.fi), aRp = new Uint8Array(aE.fi), aRq = new Uint8Array(aE.fi), aRf = aRf ||
			document.createElement("canvas"), ts(), aRc = aRb = 0, aRd = 1, aRr) {
			var aC, aRx;
			for (aRs(), zr.font = bD.tp.vs(1, 100), aRx = 100 / Math.floor(zr.measureText("900 000").width), aC = aE.fi - 1; 0 <= aC; aC--) aRT[aC] = Math.min(aRx, 2 * aRU[aC]);
			aRo = aRx, aRn[0] = 100 / (aRx * Math.floor(zr.measureText("5 000 000").width)), aRn[1] = 100 / (aRx * Math.floor(zr.measureText("50 000 000").width)), aRn[2] = 100 / (aRx * Math.floor(zr.measureText("500 000 000").width)), aRn[3] =
				100 / (aRx * Math.floor(zr.measureText("1 000 000 000").width))
		} else aRs();
		! function() {
			var aC;
			for (aC = aE.fi - 1; 0 <= aC; aC--) ah.hZ[aC] < 12 ? (aRP[aC] = ah.jh[aC] + 1, aRQ[aC] = ah.jj[aC] + 1, aRR[aC] = 1, aRS[aC] = 1) : (aRP[aC] = ah.jh[aC], aRQ[aC] = ah.jj[aC] + 1, aRR[aC] = 4, aRS[aC] = 2);
			if (aE.iB)
				for (aC = 0; aC < aE.l9; aC++) aRR[aC] = 0;
			aRi = ac.get(4).width, aRj = ac.get(4).height
		}()
	}, this.aR9 = function(hJ, aA1) {
		aA1 > 18 * ah.hZ[hJ] ? (aRq[hJ] = 6, ad.aER[hJ] = 2 + ad.aER[hJ] % 2) : (aRp[hJ] = 4, (ad.aER[hJ] < 2 || 3 < ad.aER[hJ]) && (ad.aER[hJ] = 6 + ad.aER[hJ] % 2))
	}, this.sf = function(hJ, aA1) {
		aA1 > 6 * ah.hZ[hJ] ? (aRq[hJ] = 6, ad.aER[hJ] = 4 + ad.aER[hJ] % 2) : (aRp[hJ] = 4, (ad.aER[hJ] < 4 || 5 < ad.aER[hJ]) && (ad.aER[hJ] = 8 + ad.aER[hJ] % 2))
	}, this.resize = function() {
		ts(), aRw(aRg)
	}, this.a9J = function() {
		for (var aC = 0; aC < aE.l9; aC++) ah.ji[aC] - ah.jh[aC] != 3 || ah.jk[aC] - ah.jj[aC] != 3 ? (aRP[aC] = ah.jh[aC] + (ah.ji[aC] !== ah.jh[aC] ? 1 : 0), aRQ[aC] = ah.jj[aC], aRR[aC] = 1, aRS[aC] = 1) : (aRP[aC] = ah.jh[aC], aRQ[aC] = ah
			.jj[aC] + 1, aRR[aC] = 4, aRS[aC] = 2)
	}, this.tP = function(player, eU, aS0) {
		! function(player, eU, aS0) {
			player += eU * aE.fi;
			0 === eU ? aRh[player] === aS0 && 0 < aIe[player] ? aIe[player] = 0 : (aRh[player] = aS0, aIe[player] = ak.q0.a3q(aS0) ? 255 : 64) : 1 === eU ? (aIe[player] = 64, aRh[player] = aS0) : aIe[player] = aS0
		}(player, eU, aS0), 2 === aE.a4k && this.nX(!0)
	}, this.zq = function() {
		aRe && (1 !== aRd ? (zr.imageSmoothingEnabled = !0, zr.setTransform(aRd, 0, 0, aRd, 0, 0), zr.drawImage(aRf, -aRb / aRd, -aRc / aRd), zr.setTransform(1, 0, 0, 1, 0, 0), zr.imageSmoothingEnabled = !1) : zr.drawImage(aRf, -aRb, -aRc))
	}, this.aFC = function(jB, jE) {
		aRb += jB, aRc += jE
	}, this.a6O = function(jB, jE) {
		ag.aFC(jB, jE)
	}, this.zoom = function(a7H, mO, mP) {
		aRd *= a7H, aRb = (aRb + mO) * a7H - mO, aRc = (aRc + mP) * a7H - mP
	}, this.aPS = function(player) {
		var jh = ah.jh[player],
			ji = ah.ji[player],
			jj = ah.jj[player],
			jk = ah.jk[player],
			jM = bP.i2(0),
			jN = bP.i4(0),
			jO = bP.i2(i.j),
			jP = bP.i4(i.k);
		jh < jO && jM < ji && jj < jP && jN < jk && (aRR[player] = 0, aRm = !0)
	}, this.nX = function(c3) {
		return !(!aRm && !c3 && bi.el < aRl + (1 === aRd && 0 === aRb && 0 === aRc && (aE.a9p() || aE.iB || 2 === aE.a4k) ? 1e3 : aGU) || (aRw(aRg), 0))
	}, this.aS3 = function(aC) {
		return aRy(aC) * aRT[aC]
	}, this.aS4 = function(player) {
		return aRT[player]
	}, this.eq = function() {
		bi.l6() % 10 == 9 && (aRm = aRm || aE.a9r() && !aE.a9p()), !aE.a9p() && 4 <= ++aRO && function() {
			var aC, g4, g5;
			for (aRO = 0, g5 = 4; 1 <= g5; g5--)
				for (g4 = am.lf - 1; 0 <= g4; g4--) aC = am.lk[g4] + g5 * aE.fi, 0 < aIe[aC] && aIe[aC] < 255 && aIe[aC]--;
			if (2 !== aE.a4k)
				for (g4 = am.lf - 1; 0 <= g4; g4--) aC = am.lk[g4], 0 < aIe[aC] && aIe[aC] < 255 && aIe[aC]--
		}();
		var aC, g4, fl = Math.floor(.1 * am.lf);
		for (fl = (fl = fl < 8 ? 8 : fl) > am.lf ? am.lf : fl, aC = aRN + fl - 1; aRN <= aC; aC--) g4 = aC % am.lf, ! function(aC) {
			var it = aRy(aC) * aRT[aC];
			0 < aRR[aC] && aST(aC, aRP[aC], aRQ[aC], aRR[aC], aRS[aC]) ? ! function(aC) {
				for (var fs, fu, j, k, fP = !1, g5 = 0; g5 < 8; g5++) {
					if (j = aRR[aC] + 2, k = aRS[aC] + 2, j > ah.ji[aC] - ah.jh[aC] + 1 || k > ah.jk[aC] - ah.jj[aC] + 1) return fP;
					if (fs = aRP[aC] - 1, fu = aRQ[aC] - 1, !aST(aC, fs, fu, j, k)) return fP;
					aRP[aC] = fs, aRQ[aC] = fu, aRR[aC] = j, aRS[aC] = k, fP = !0
				}
				return fP
			}(aC) && function(aC, it) {
				for (var fs, fu, j, k, fP = !1, aIn = aRR[aC], oO = 1 + Math.floor(.02 * aIn), g5 = 1; g5 < 5; g5++) {
					if ((j = aIn + g5 * oO) > ah.ji[aC] - ah.jh[aC] + 1) return fP;
					if ((k = aSZ(it, j)) > ah.jk[aC] - ah.jj[aC] + 1) return fP;
					fs = ah.jh[aC] + Math.floor(Math.random() * (ah.ji[aC] - ah.jh[aC] + 2 - j)), fu = ah.jj[aC] + Math.floor(Math.random() * (ah.jk[aC] - ah.jj[aC] + 2 - k)), aST(aC, fs, fu, j, k) && (aRP[aC] = fs, aRQ[aC] = fu, aRR[
						aC] = j, aRS[aC] = k, fP = !0)
				}
				return fP
			}(aC, it) && aSW(aC) : ! function(aC, it) {
				var k, fs = aRP[aC] + 1,
					fu = aRQ[aC] + 1,
					j = aRR[aC] - 2;
				for (;;) {
					if (j < 1) {
						aRR[aC] = 0;
						break
					}
					if (k = aSZ(it, j), aST(aC, fs, fu, j, k)) return aRP[aC] = fs, aRQ[aC] = fu, aRR[aC] = j, aRS[aC] = k, 1;
					fs++, fu++, j -= 2
				}
				return
			}(aC, it) ? function(aC, it) {
				var fs, fu, j, k, g5, oU, kP = ah.ji[aC] - ah.jh[aC] + 1,
					aSa = Math.floor(.02 * kP);
				for (oU = -6 * (aSa = aSa < 1 ? 1 : aSa), g5 = kP; oU <= g5; g5 -= aSa)
					if (k = aSZ(it, j = 0 < g5 ? g5 : 1), fs = ah.jh[aC] + Math.floor(Math.random() * (ah.ji[aC] - ah.jh[aC] + 2 - j)), fu = ah.jj[aC] + Math.floor(Math.random() * (ah.jk[aC] - ah.jj[aC] + 2 - k)), aST(aC, fs, fu, j, k))
						return aRP[aC] = fs, aRQ[aC] = fu, aRR[aC] = j, aRS[aC] = k
			}(aC, it) : aSW(aC)
		}(am.lk[g4]);
		aRN = (aRN += fl) % am.lf
	}, this.nR = function() {
		var aC, hJ, a3o, a3p;
		if (bi.l6() % 4 == 1)
			for (aC = am.lf - 1; 0 <= aC; aC--) hJ = am.lk[aC], ad.aER[hJ] < 2 || ((a3o = Math.max(aRp[hJ] - 1, 0)) === (a3p = Math.max(aRq[hJ] - 1, 0)) ? 0 === a3o && (ad.aER[hJ] %= 2) : 0 === a3p && ad.aER[hJ] < 6 && (ad.aER[hJ] += 4), aRp[
				hJ] = a3o, aRq[hJ] = a3p)
	}, this.aBc = function(player) {
		var aC = player + 2 * aE.fi,
			em = aIe[aC];
		return 0 < em && (aO.a4r(50, player), aIe[aC] = 0, 255 === em)
	}, this.aAb = function(player) {
		return 255 === aIe[player + 2 * aE.fi]
	}
}

function cm() {
	var aSd, aSe, aSf;
	this.dv = function() {
		aSd =
			"Abbasid Caliphate;Aceh s;Achaemenid Z;Afsharid z;Aghlabid Emirate;Ahom z;Akkadian Z;Aksumite Z;Akwamu;Alaouite z;Almohad Caliphate;Almoravid z;Angevin Z;Aq Qoyunlu;Armenian Z;Assyria;Ashanti Z;Austrian Z;Austria-Hungary;Ayyubid z;Aztec Z;Aulikara Z;Babylonian Z;Balhae;Banten s;S Banjar;Bamana Z;Bengal s;Benin Z;Kadamba z;Bornu Z;E Brazil;Britannic Z;British Z;British Raj;Bruneian Z;Bukhara Z;Burgundian State;Buyid z;Byzantine Z;Caliphate of Córdoba;Cao Wei;Carthaginian Z;Cebu Rajahnate;Chagatai Khanate;Chalukya z;Chauhan z;Chavín Z;Chenla;Chera z;Chola z;Comanche Z;Congo Free State;Crimean Khanate;Dacian Z;Delhi s;Demak s;Durrani Z;Dutch Z;Egyptian Z;Elamite Z;Exarchate of Africa;Abyssinia;Fatimid Caliphate;First French Z;Frankish Z;Funan;Gallic Z;Gaza Z;Republic of Genoa;German Z;Ghana Z;Ghaznavid z;Ghurid z;Goguryeo;Goryeo;Gorkha Z;Göktürk Khaganate;Golden Horde;S Gowa;Seljuq Z;Gupta Z;Hafsid Y;Han z;Hanseatic League;E Harsha;Hephthalite Z;Hittite Z;Holy Roman Z;Hotak z;Hoysala Z;Hunnic Z;Husainid z;Idrisid z;Ilkhanate;K Israel;K Judah;Inca Z;Italian Z;E Japan;Jin z;Johor Z;Jolof Z;Joseon;Kaabu Z;Kachari Y;Kalmar Union;Kanem Z;Kanva z;Kara-Khanid Khanate;Kazakh Khanate;Khazar Khaganate;Khmer Z;Khilji z;Khwarazmian z;Kievan Rus';Konbaung z;Kong Z;Korean Z;Kushan Z;K Kush;Lakota;Latin Z;Later Lê z;Liao z;Lodi s;Khmer Z;Macedonian Z;Majapahit Z;Mali Z;Malacca Z;Mamluk s;Manchukuo;Maratha Z;Marinid z;Massina Z;Mataram s;Mauretania;Mauryan Z;Median Z;Mlechchha z;Ming z;Mitanni Z;Mongol Z;Mughal Z;Nanda Z;Nguyễn z;North Sea Z;E Nicaea;Numidia;Omani Z;Ottoman Z;Oyo Z;Pagan Z;Pahlavi z;Pala Z;Palmyrene Z;Parthian Z;Pontic Z;Portuguese Z;K Prussia;Ptolemaic Z;Qajar z;Qara Qoyunlu;Qin z;Qing z;Ramnad Sethupathis;Rashidun Caliphate;Rashtrakuta z;Roman Z;Rouran Khaganate;Rozwi Z;Rustamid z;Russian Z;Tsardom of Russia;Saadi z;Safavid z;Saffarid z;Sassanid z;Satavahana z;Samanid Z;Soviet Union;Saudeleur z;Duchy of Savoy;Seleucid Z;Serbian Z;Shu Han;Shang z;Siam Z;Sikh Z;Singhasari;Sokoto Caliphate;Song z;Songhai Z;Spanish Z;Srivijaya Z;Sui z;K Mysore;Shunga Z;S Sulu;Sumer;Sur Z;Swedish Z;Tahirid z;Tang z;Tây Sơn z;S Ternate;E Thessalonica;German Reich;Tibetan Z;Tondo z;S Tidore;Timurid Z;K Tlemcen;E Trebizond;Toltec Z;Toungoo z;Toucouleur Z;Tu'i Tonga Z;Turgesh Khaganate;Umayyad Caliphate;Uyunid Emirate;Uyghur Khaganate;Uzbek Khanate;Vandal Y;Vijayanagara Z;Republic of Venice;Wari Z;Wassoulou Z;Wattasids;Western Roman Z;Eastern Wu;Western Xia z;Xin z;Yuan z;Zand z;Zhou z;Zulu Z;Yugoslavia;Kosovo;Sikkim;Kanem–Bornu Z;Wadai Z;Ethiopian Z;Rozvi Z;Sasanian Z;E Vietnam;Shilluk Y;K Aksum;Gwiriko Y;Toro Y;Malindi Y;K Loango;K Mapungubwe;Ryukyu Y;K Cyprus;K Jerusalem;Garhwal Y;K Nepal;K Cambodia;Champa Y;Hanthawaddy Y;Phayao Y;K Sardinia;K Sicily;K Gwynedd;K Scotland;K Desmond;K Poland;K Hungary;K Croatia;K Bohemia;Albanian Y;K Georgia;K Portugal;Khanate of Sibir;K Romania;Cossack Hetmanate;Duchy of Bouillon;K Ireland;Lordship of Ireland;K Italy;Republic of Pisa;Idrisid z;Almoravid z;Almohad Caliphate;Marinid z;Wattasid z;Saadian z;Republic of Salé;Rif Republic;K Kush;Makuria;Alodia;Ayyubid z;Mamluk s;Egypt Eyalet;K Fazughli;S Sennar;S Darfur;Mahdist State;S Egypt;K Egypt;Emirate of Cyrenaica;K Libya;Republic of Egypt;Republic of the Sudan;United Arab Republic;Libyan Arab Republic;Zirid z;Hafsid z;K Kuku;Regency of Algiers;Gurunsi;Liptako;Tenkodogo;Wogodogo;Yatenga;Bilanga;Bilayanga;Bongandini;Con;Macakoali;Piela;Nungu;K Sine;K Saloum;K Baol;K Cayor;K Waalo;Bundu;Bonoman;Gyaaman;Denkyira;Mankessim Y;K Dahomey;Oyo Z;K Nri;Aro Confederacy;Kwararafa;Biafra;Buganda;Bunyoro;Ankole;Busoga;Tanganyika;Kuba Y;K Luba;K Lunda;Yeke Y;K Ndongo;Kasanje Y;K Matamba;Mbunda Y;Chokwe Y;Kazembe Y;K Butua;Ndebele Y;Mthethwa Z;Bophuthatswana;Ciskei;Transkei;Venda;Rhodesia;Kart z;Nogai Horde;Khanate of Bukhara;Khanate of Khiva;Khamag Mongol;Northern Fujiwara;Kamakura Shogunate;Ashikaga Shogunate;Jaxa;Republic of Ezo;Jiangxi Soviet;Hunan Soviet;Guangzhou Commune;Gojoseon;Alaiye;Beylik of Bafra;Kara Koyunlu;Kars Republic;K Iraq;Arab Federation;Kar-Kiya z;Baduspanids;Marashiyan z;Afrasiyab z;Mihrabanid z;Safavid Iran;Sheikhdom of Kuwait;Bani Khalid Emirate;Emirate of Diriyah;Emirate of Najd;Muscat and Oman;Emirate of Riyadh;S Najd;K Hejaz;Fadhli s;Emirate of Beihan;Emirate of Dhala;S Lahej;Republic of Kuwait;K Cochin;Jaffna Y;Laur Y;Pandya z;Jaunpur s;Jaintia Y;Hyderabad State;Travancore;Udaipur State;Manikya z;Lan Xang;K Vientiane;K Champasak;Lao Issara;K Laos;Pyu States;Ava;Mon Ys;Pegu;K Mrauk U;Taungoo z;Shan States;Arakan;Raktamaritika;Singhanavati;Dvaravati;Ngoenyang;Hariphunchai;Tambralinga;Lavo Y;Langkasuka;Sukhothai Y;S Singora;Ayutthaya Y;Thonburi Y;Lan Na;Pattani Y;Jambi s;Palembang s;S Deli;S Langkat;S Serdang;S Cirebon;K Pajang;K Bali;Bima s;K Larantuka;K Banggai;Luwu;S Bone;Caucasian Albania;Kabardia;Circassia;K Abkhazia;Elisu s;Avar Khanate;Caucasian Imamate;K Imereti;K Kartli;K Kakheti;Crown of Aragon;Emirate of Granada;K Majorca;Crown of Castile;K Haiti;Cocollán;Zapotec Civilization;Mosquito Y;Somoza Regime;Iroquois Confederacy;Cherokee Nation;Vermont Republic;State of Muskogee;K Alo;K Sigave;K Fiji;K Nauru;K Chile;Muisca Confederation;El Stronato;K Chimor;Jungle Republic;Liga Federal;Supreme Junta;Weimar Republic;K Bavaria;Bremen;Frankfurt;Hamburg;K Hanover;Holstein;Lippe;Nassau;Oldenburg;Pomerania;Reuss;Saxe-Altenburg;Saxony;Schleswig;Waldeck;Württemberg;Helvetic Republic;Republic of Florence;Duchy of Urbino;Republic of Cospaia;Duchy of Lucca;Duchy of Mantua;Duchy of Milan;Papal States"
			.split(";"), aSe =
			"Corrupted Earth;Returning Nature;Abandoned Areas;Restricted Area;Contaminated Area;Burning Land;Barren Land;Ravenland;Deadland;Dangerous Area;Devastated Land;Swampland;Plundered Land;Overrun Area;Undead Masses;Roaming Horde;Lurking Horde;Fallen Territory;Ghostland;Doomstruck Land;Infected Enclave;Plagued Nation;Forbidden Zone;Toxic Ground;Scorched Earth;Ruined City;Cursed Land;Diseased Colony;Forsaken Fields;Necromancer"
			.split(";"), aSf = "Protected Zone;Quarantine Zone;Last Bastion;Buffer Zone;Liberated Area;Resistance Zone;Rising Territory;Recovered Region;Rebel Sector;Emerging Lands;Safety Corridor;Isolation Area;Guarded Sector".split(";");
		for (var aBw = ["K ", " Y", "E ", " Z", " z", " s", "S "], aK9 = ["Kingdom of ", " Kingdom", "Empire of ", " Empire", " Dynasty", " Sultanate", "Sultanate of "], aC = aSd.length - 1; 0 <= aC; aC--)
			for (var g4 = aBw.length - 1; 0 <= g4; g4--) aSd[aC] = aSd[aC].replace(aBw[g4], aK9[g4]);
		if (__fx.settings.realisticNames) aSd = realisticNames;
	}, this.a9c = function() {
		var fl = aE.l9,
			a3B = ah.a3B,
			a5Z = ah.a5Z,
			playerNamesData = aE.data.playerNamesData;
		if (!playerNamesData || playerNamesData.length < fl)
			for (var aC = 0; aC < fl; aC++) a3B[aC] = a5Z[aC] = "Player " + az.kQ(1e3);
		else
			for (aC = 0; aC < fl; aC++) a3B[aC] = a5Z[aC] = __fx.nameFilter.filter(playerNamesData[aC])
	}, this.a8 = function() {
		if (9 === aE.lR) {
			for (var eT = az.random(), aSl = aSf, aSm = aSe, iY = aF.iY, fl = aSl.length, m4 = aE.data.teamPlayerCount[7], a3B = ah.a3B, a5Z = ah.a5Z, aC = m4 - 1; aC >= aE.l9; aC--) a3B[aC] = a5Z[aC] = aSl[(aC + eT) % fl];
			for (fl = aSm.length - 1, aC = m4; aC < aE.fi; aC++) a3B[aC] = a5Z[aC] = aSm[iY[aC] ? fl : aC % fl]
		} else(2 === aE.data.playerNamesType ? function() {
			for (var fl = aE.fi, a3B = ah.a3B, a5Z = ah.a5Z, playerNamesData = aE.data.playerNamesData, aC = aE.l9; aC < fl; aC++) a3B[aC] = a5Z[aC] = __fx.nameFilter.filter(playerNamesData[aC])
		} : 1 === aE.data.playerNamesType ? function() {
			for (var a3B = ah.a3B, a5Z = ah.a5Z, aC = aE.l9; aC < aE.fi; aC++) a3B[aC] = a5Z[aC] = "Bot " + az.kQ(1e3)
		} : function() {
			for (var aSn = aSd, fl = aSn.length, eT = az.random(), a3B = ah.a3B, a5Z = ah.a5Z, aC = aE.l9; aC < aE.fi; aC++) a3B[aC] = a5Z[aC] = aSn[(aC + eT) % fl]
		})()
	}
}

function d5() {
	this.aSo = [], this.aSp = [], this.dv = function() {
		this.aSo = [], this.aSp = []
	}, this.eq = function() {
		0 <= this.aSo.length && this.aSq(this.aSo), 0 <= this.aSp.length && this.aSq(this.aSp)
	}, this.aSq = function(h) {
		for (var g5 = -1, aC = h.length - 1; 0 <= aC; aC--)
			if (h[aC].el--, h[aC].el <= 0) {
				g5 = aC;
				break
			} for (aC = g5; 0 <= aC; aC--) h.shift()
	}, this.aAS = function(id, xw, aSr) {
		return this.g6(this.aSo, id, xw, aSr)
	}, this.aSs = function(id, xw, aSr) {
		return this.g6(this.aSp, id, xw, aSr)
	}, this.g6 = function(h, id, xw, aSr) {
		return ! function(h, id, xw) {
			var aC, ij;
			for (aC = xw.length - 1; 0 <= aC; aC--)
				for (ij = h.length - 1; 0 <= ij; ij--)
					if (h[ij].player === xw[aC] && id === h[ij].id) return 1;
			return
		}(h, id, xw) && (aSr && function(h, id, xw) {
			var aC;
			for (aC = xw.length - 1; 0 <= aC; aC--) h.push({
				player: xw[aC],
				id: id,
				el: 384
			})
		}(h, id, xw), !0)
	}
}

function cl() {
	this.a5Z = new Array(aE.fi), this.a3B = new Array(aE.fi), this.a8J = new Uint8Array(aE.fi), this.nl = new Uint8Array(aE.fi), this.jh = new Uint16Array(aE.fi), this.jj = new Uint16Array(aE.fi), this.ji = new Uint16Array(aE.fi), this.jk =
		new Uint16Array(aE.fi), this.hZ = new Uint32Array(aE.fi), this.a2G = new Uint32Array(aE.fi), this.hn = new Uint32Array(aE.fi), this.hD = null, this.hR = null, this.hS = null, this.gA = null, this.t8 = new Uint16Array(aE.fi), this.kC =
		new Uint16Array(aE.fi), this.kD = new Uint16Array(aE.fi), this.a5U = new Uint16Array(aE.fi), this.a5S = new Uint8Array(aE.fi), this.a8S = new Uint16Array(aE.fi), this.dv = function() {
			this.a5Z.fill(""), this.a3B.fill(""), this.a8J.fill(0), this.nl.fill(0), this.jh.fill(0), this.jj.fill(0), this.ji.fill(0), this.jk.fill(0), this.hZ.fill(0), this.a2G.fill(0), this.hn.fill(0), this.hD = new Array(aE.fi), this.hR =
				new Array(aE.fi), this.hS = new Array(aE.fi), this.gA = new Array(aE.fi), this.t8.fill(0), this.kC.fill(0), this.kD.fill(0), this.a5U.fill(0), this.a5S.fill(0), this.a8S.fill(0)
		}
}

function d3() {
	this.aJF = function(player) {
		aH.nk(player), aE.a4t++, ah.a8J[player] = 2, ah.a5U[player] = bl.a5i.aPb(), player === aE.fV && (aY.show(!1, !1), aX.aHB(), bU.a4S.a5P()), ag.aBc(player)
	}
}

function ce() {
	this.lk = null, this.lf = 0, this.a9g = function() {
		for (this.lf = 0, aC = aE.fi - 1; 0 <= aC; aC--) 0 !== ah.nl[aC] && this.lf++;
		this.lk = new Uint16Array(this.lf);
		for (var fl = 0, aC = 0; aC < aE.fi; aC++) 0 !== ah.nl[aC] && (this.lk[fl++] = aC)
	}, this.nQ = function() {
		for (var hZ = ah.hZ, a2G = ah.a2G, a5S = ah.a5S, lk = am.lk, aC = am.lf - 1; 0 <= aC; aC--) {
			var hJ = lk[aC],
				em = hZ[hJ],
				m4 = a2G[hJ];
			em <= bO.gC(m4, 4) ? al.e3(hJ) : m4 <= em ? 250 <= (a2G[hJ] = em) && (a5S[hJ] = 1) : a2G[hJ] = m4 - Math.max(1, bO.gC(m4 - em, 1e3))
		}
		this.aSw()
	}, this.aSw = function() {
		for (var nl = ah.nl, m3 = this.lk, aHu = this.lf, aC = aHu - 1; 0 <= aC; aC--) 0 === nl[m3[aC]] && (m3[aC] = m3[--aHu]);
		this.lf = aHu
	}
}

function cf() {
	var aSx = new Uint16Array(aE.fi),
		aSy = 0;

	function aT2(aBl, aT0) {
		var ev = bi.l6();
		return 3213 <= ev ? 4 + bO.gC(100 * aT0, af.kp(aBl)) : (aBl = 1 + bO.gC(aE.kt, 300), ev < 357 ? 2 + bO.gC(100 * aT0, aBl) : ev < 714 ? 2 + bO.gC(100 * aT0, 4 * aBl) : ev < 1071 ? 2 + bO.gC(100 * aT0, 10 * aBl) : ev < 2142 ? 2 + bO.gC(100 *
			aT0, 30 * aBl) : 2 + bO.gC(100 * aT0, 100 * aBl))
	}

	function aT1(aBl) {
		return aE.lT || 4284 <= bi.l6() || bD.h7.kW(aBl)
	}
	this.dv = function() {
		aSx.fill(0), aSy = 15
	}, this.iR = function(sA) {
		var player = aE.fV;
		return !!bD.h7.tA(player, sA) && !(!bD.h7.sa(player, bD.h7.jQ(player, aS.iH()), sA) || (player = sA, sA = bR.gI[0], !aT1(player) && aSx[player] + aT2(player, sA) > aSy))
	}, this.eu = function(aBl, aT0) {
		if (!aT1(aBl)) {
			aT0 = aT2(aBl, aT0);
			if (aSx[aBl] + aT0 > aSy) return !1;
			aSx[aBl] += aT0
		}
		return !0
	}, this.eq = function() {
		bi.l6() % 100 == 99 && (bi.l6() < 1071 ? aSy += 4 : bi.l6() < 2142 ? aSy += 6 : bi.l6() < 3213 ? aSy += 8 : aSy += 10)
	}
}

function cn() {
	var aT3;
	this.la = null, this.lZ = 0, this.dv = function() {
		aT3 = [], 9 === aE.lR && this.aT4()
	}, this.aT4 = function() {
		this.la = [0, 0, 0, 0, 0, 0];
		for (var aT5 = [254, 227, 167, 149, 102, this.lZ = 0, 0, 0], aT6 = [0, 8, 24, 30, 46, 80, 256, 333], aT7 = [0, 0, 3, 9, 17, 25, 150, 179], k = aE.l9, aC = 1; aC < aT5.length; aC++)
			if (k <= aT6[aC]) {
				this.lZ = aT5[aC - 1] - bO.gC((k - aT6[aC - 1]) * (aT5[aC - 1] - aT5[aC]), aT6[aC] - aT6[aC - 1]), this.la[5] = aT7[aC - 1] - bO.gC((k - aT6[aC - 1]) * (aT7[aC - 1] - aT7[aC]), aT6[aC] - aT6[aC - 1]), this.la[0] = aE.fi - k - this
					.lZ - this.la[5];
				break
			} aE.lV = aE.fi - aE.l9, aE.data.numberTeams = (0 < aE.l9) + (0 < aE.lV), aE.data.playerCount = aE.a1m = aE.l9 + aE.lV, aE.data.teamPlayerCount = new Uint16Array([0, 0, 0, 0, 0, 0, 0, aE.l9 + this.lZ, aE.lV - this.lZ]), aE.a9U.a9a()
	}, this.aPi = function(player) {
		aT3.push({
			player: player,
			hE: 14 + az.kQ(20)
		})
	}, this.eq = function() {
		if (9 === aE.lR)
			for (var aC = aT3.length - 1; 0 <= aC; aC--) --aT3[aC].hE <= 0 && (ag.tP(aT3[aC].player, 0, ak.q0.a3W + ak.q0.a3k), aT3.splice(aC, 1))
	}
}

function dM() {
	this.aT9 = 37, this.aTA = 25, this.aPu = 4096, this.fw = 0, this.fx = 0, this.a2m = null, this.aCZ = null, this.aTB = null, this.aTC = null, this.fR = 0, this.mapSeed = 0, this.aNe = !1, this.aTD = new aTE, this.yD = new aTF, this.aC4 = new aTG,
		this.aLK = new aTH, this.aLL = new aTI;
	var aTJ = {
		aD4: function() {},
		dv: function() {}
	};

	function aTR() {
		return {
			fw: bV.fw,
			fx: bV.fx,
			a2m: bV.a2m,
			aCZ: bV.aCZ,
			aTB: bV.aTB,
			aTC: bV.aTC,
			fR: bV.fR,
			mapSeed: bV.mapSeed,
			aNe: bV.aNe
		}
	}

	function aTS(gD) {
		bV.fw = gD.fw, bV.fx = gD.fx, bV.a2m = gD.a2m, bV.aCZ = gD.aCZ, bV.aTB = gD.aTB, bV.aTC = gD.aTC, bV.fR = gD.fR, bV.mapSeed = gD.mapSeed, bV.aNe = gD.aNe
	}

	function aTL(aC) {
		return !(1 === aC || !bV.aKO(aC) || aC === bV.aTW())
	}
	this.dv = function() {
		this.yD.dv()
	}, this.a8 = function(map, aTK) {
		((map %= this.aT9) !== this.fR || aTL(this.fR) && aTK !== this.mapSeed) && (this.aNe = !1, this.aTD.aD4(), az.a9b(map), this.fR = map, this.mapSeed = aTK, aTL(map) && (bV.yD.aBy[map].aTM = aTK), this.aKO(this.fR) ? (map = bV.yD.aBy[this
			.fR], this.fw = map.j, this.fx = map.k, az.a9b(map.aTM), ar.a8([this.fw, this.fx, map.nq, map.nn]), aTN(), aq.aTO(), ar.aTP()) : this.aLK.a8(this.fR) || console.log("map not loaded: " + this.fR))
	}, this.aTQ = function(map, aTK) {
		var gU = aTR(),
			map = (this.a8(map, aTK), this.aTD.aD4(), aTR());
		return aTS(gU), map
	}, this.aLR = function(map, aTK) {
		var gU = aTR(),
			aTM = az.aTT(),
			aTU = this.yD.aBy[map].aTM,
			aTV = this.aTD,
			aTK = (this.aTD = aTJ, this.a8(map, aTK), this.a2m);
		return this.aTD = aTV, this.yD.aBy[map].aTM = aTU, az.a9b(aTM), aTS(gU), aTK
	}, this.a9x = function(canvas) {
		canvas && this.a2m !== canvas && (this.fw = canvas.width, this.fx = canvas.height, this.a2m = canvas, this.aCZ = this.a2m.getContext("2d", {
			alpha: !1
		}), this.ir = this.aCZ.getImageData(0, 0, this.fw, this.fx), this.aTC = this.ir.data, this.fR = this.aTW(), this.mapSeed = 0, bV.yD.aBy[this.fR].name = aE.data.mapName)
	}, this.fQ = function(aC) {
		return 3 === aC || 7 === aC || 9 === aC || 21 === aC || aC === this.aTW()
	}, this.aTX = function(aC) {
		return 2 === aC || 7 === aC || 9 === aC || 20 === aC
	}, this.aTY = function(aC) {
		return 1 === aC
	}, this.aTW = function() {
		return this.aT9
	}, this.aKO = function(aC) {
		return void 0 === this.yD.aBy[aC].aTZ
	}, this.aLE = aTL, this.a9w = function(qD) {
		return 0 === qD.mapType ? qD.mapProceduralIndex < 10 ? qD.mapProceduralIndex : 10 + qD.mapProceduralIndex : 1 === qD.mapType ? 10 <= qD.mapRealisticIndex ? 22 + qD.mapRealisticIndex - 10 : qD.mapRealisticIndex + 10 : void 0
	}, this.aKP = function(qD, aTa) {
		0 === qD.mapType ? qD.mapProceduralIndex = aTa < 10 ? aTa : aTa - 10 : 1 === qD.mapType && (qD.mapRealisticIndex = aTa - (22 <= aTa ? 12 : 10))
	}
}

function aTE() {
	function aTl() {
		bV.aTD.eq()
	}

	function aTq(hJ, aTp) {
		0 < aTp && (bV.aTC[hJ] += aTp, bV.aTC[hJ + 1] += aTp, bV.aTC[hJ + 2] += aTp)
	}

	function iT(hJ) {
		return bV.aTC[hJ + 2] > bV.aTC[hJ] && bV.aTC[hJ + 2] > bV.aTC[hJ + 1]
	}
	this.aFO = -1, this.a5v = 0, this.aTb = 0, this.aTc = 8, this.aTd = 32, this.aTe = 8, this.aTf = 32, this.aTg = [0, 0], this.aER = [0, 0, 0, 0], this.jb = null, this.aTh = !0, this.aTi = !1, this.aD4 = function() {
		-1 !== this.aFO && clearTimeout(this.aFO), this.aFO = -1, this.jb = null, ar.aTP()
	}, this.dv = function() {
		7 === ab.a61() || this.aTi || (this.aTh = !0, this.a5v = 0, this.aTb = 1, this.aTg = [bV.yD.aBy[bV.fR].aTj[0], bV.yD.aBy[bV.fR].aTk[0]], this.aER = [bV.yD.aBy[bV.fR].aTZ[3], bV.yD.aBy[bV.fR].aTZ[4], bV.yD.aBy[bV.fR].aTZ[5], bV.yD.aBy[bV
			.fR].aTZ[6]], this.aTc = bV.yD.aBy[bV.fR].aTZ[7], this.aTd = bV.yD.aBy[bV.fR].aTZ[8], this.aTe = bV.yD.aBy[bV.fR].aTZ[9], this.aTf = bV.yD.aBy[bV.fR].aTZ[10], this.aTh ? this.aFO = setTimeout(aTl, 16) : this.eq())
	}, this.eq = function() {
		if (8 === ab.a61() && aI.o4()) this.aFO = setTimeout(aTl, 16);
		else {
			if (0 === this.a5v) {
				var aTM = az.aTT();
				if (az.a9b(bV.yD.aBy[bV.fR].aTZ[2]), ar.a8([bV.fw, bV.fx, bV.yD.aBy[bV.fR].aTZ[0], bV.yD.aBy[bV.fR].aTZ[1]]), az.a9b(aTM), this.jb = ar.aTm(), this.a5v++, this.aTh) return void(this.aFO = setTimeout(aTl, 16))
			}
			for (var hJ, fX, aTM = this.aTh ? 10 : 1e6, aTM = bV.fx - this.aTb - 1 < aTM ? bV.fx - this.aTb - 1 : aTM, a2T = this.aTb + aTM, fu = this.aTb; fu < a2T; fu++)
				for (var fs = 1; fs < bV.fw - 1; fs++) iT(hJ = 4 * (fX = fs + fu * bV.fw)) ? this.aTn(hJ, fX, 1) : (this.aTn(hJ, fX, 0), function(fs, fu, hJ) {
					return 1 < fs && iT(hJ - 4) || fs < bV.fw - 2 && iT(hJ + 4) || 1 < fu && iT(hJ - 4 * bV.fw) || fu < bV.fx - 2 && iT(hJ + 4 * bV.fw)
				}(fs, fu, hJ) && this.aTo(fs, fu));
			this.aTb = a2T, this.aTb >= bV.fx - 1 ? (bV.aCZ.putImageData(bV.aTB, 0, 0, 1, 1, bV.fw - 2, bV.fx - 2), bi.e2 = !0, this.aD4()) : this.aTh && (this.aFO = setTimeout(aTl, 16))
		}
	}, this.aTn = function(hJ, fX, eU) {
		aTq(hJ, Math.floor(this.aTg[eU] + this.aER[eU] * this.jb[fX] / 1e4) - bV.aTC[hJ])
	}, this.aTr = function(hJ, eT, aTs, eU, aER) {
		aTq(hJ, Math.floor(this.aTg[eU] + (1 - eT / aTs) * aER) - bV.aTC[hJ])
	}, this.aTo = function(mO, mP) {
		for (var hJ, eT, aTs, aFE = mO - this.aTd, aTt = mP - this.aTd, a2U = mO + this.aTd, a2T = mP + this.aTd, aFE = aFE < 1 ? 1 : aFE, a2U = a2U > bV.fw - 2 ? bV.fw - 2 : a2U, a2T = a2T > bV.fx - 2 ? bV.fx - 2 : a2T, fu = aTt < 1 ? 1 :
			aTt; fu <= a2T; fu++)
			for (var fs = aFE; fs <= a2U; fs++) iT(hJ = 4 * (fs + fu * bV.fw)) ? (aTs = this.aTc + (this.aTd - this.aTc) * this.jb[fs + bV.fw * fu] / 1e4, Math.abs(mO - fs) > aTs || Math.abs(mP - fu) > aTs || aTs <= (eT = Math.sqrt((mO - fs) * (
				mO - fs) + (mP - fu) * (mP - fu))) || this.aTr(hJ, eT, aTs, 1, this.aER[3])) : (aTs = this.aTe + (this.aTf - this.aTe) * this.jb[fs + bV.fw * fu] / 1e4, Math.abs(mO - fs) > aTs || Math.abs(mP - fu) > aTs || aTs <= (eT = Math
				.sqrt((mO - fs) * (mO - fs) + (mP - fu) * (mP - fu))) || this.aTr(hJ, eT, aTs, 0, this.aER[2]))
	}
}

function aTN() {
	var wB = aTu(bV.fR);
	wB && aTv(wB[0], wB[1], wB[2], wB[3], wB[4])
}

function aTu(fR) {
	return 2 === fR ? [
		[256],
		[256],
		[0, 205, 256],
		[500, 500, 0],
		[0, 0, 0]
	] : 7 === fR ? [
		[512],
		[512],
		[0, 380, 512],
		[500, 500, 0],
		[0, 0, 0]
	] : 8 === fR ? [
		[410],
		[410],
		[0, 120, 210],
		[0, 80, 640],
		[0, 0, 0]
	] : 9 === fR ? [
		[512],
		[512],
		[0, 70, 180, 200, 290, 420, 512],
		[500, 500, 0, 0, 500, 500, 0],
		[0, 0, 0, 0, 0, 0, 0]
	] : 20 === fR ? [
		[512],
		[512],
		[0, 380, 512],
		[500, 500, 0],
		[0, 0, 0]
	] : null
}

function aTv(aTw, aTx, aTy, aTz, aU0) {
	for (var fs, fu, aQG, aQH, a7H, aU3, jA = aTw.length - 1, aU1 = bV.fw + bV.fx, fl = (aU1 *= aU1, aTy.length), aU2 = Array(fl), aC = fl - 1; 0 <= aC; aC--) aU2[aC] = aTy[aC] * aTy[aC];
	var aU4 = new Array(fl),
		aIb = new Array(fl),
		aU5 = new Array(fl),
		gD = ar.aTm();
	if (void 0 === aU0)
		for (aU0 = new Array(fl), aC = fl - 1; 0 <= aC; aC--) aU0[aC] = 0;
	for (aC = 1; aC < fl; aC++) aU4[aC] = aU2[aC] - aU2[aC - 1], aIb[aC] = aTz[aC] - aTz[aC - 1], aU5[aC] = aU0[aC] - aU0[aC - 1];
	for (fs = bV.fw - 1; 0 <= fs; fs--)
		for (fu = bV.fx - 1; 0 <= fu; fu--) {
			for (aQG = aU1, aC = jA; 0 <= aC; aC--) aQG = (aQH = (fs - aTw[aC]) * (fs - aTw[aC]) + (fu - aTx[aC]) * (fu - aTx[aC])) < aQG ? aQH : aQG;
			for (a7H = aTz[fl - 1], aU3 = aU0[fl - 1], aC = 1; aC < fl; aC++)
				if (aQG < aU2[aC]) {
					a7H = aTz[aC - 1] + aOn((aQG - aU2[aC - 1]) * aIb[aC], aU4[aC]), aU3 = aU0[aC - 1] + aOn((aQG - aU2[aC - 1]) * aU5[aC], aU4[aC]);
					break
				} aU6(bV.fw * fu + fs, a7H, aU3, gD)
		}
}

function aU6(eU, a7H, aU3, gD) {
	a7H < 500 ? gD[eU] = bO.gC(gD[eU] * a7H * 2, 1e3) : 500 < a7H && (gD[eU] += bO.gC(2 * (1e4 - gD[eU]) * (a7H - 500), 1e3)), gD[eU] += bO.gC(aU3 * (10 * a7H - gD[eU]), 1e3)
}

function cp() {
	var aU7;

	function aUH(a7i, it, fs, fu, globalAlpha) {
		bV.aCZ.save(), bV.aCZ.globalAlpha = globalAlpha, bV.aCZ.imageSmoothingEnabled = !1, bV.aCZ.scale(it, it), bV.aCZ.drawImage(a7i, Math.floor(fs * (bV.fw / it - a7i.width)), Math.floor(fu * (bV.fx / it - a7i.height))), bV.aCZ.restore()
	}
	this.aC1 = 0, this.aC2 = 0, this.aC3 = 0, this.aC4 = 0, this.dv = function() {
		(aU7 = new Array(bV.aT9))[0] = {
			j: [0, 5e3, 8e3, 1e4],
			eT: [220, 250, 255, 220],
			wo: [190, 220, 0, 0],
			g5: [170, 200, 0, 0]
		}, aU7[1] = {
			j: [0, 4e3, 5e3, 6e3, 1e4],
			eT: [25, 0, 100, 0, 25],
			wo: [25, 0, 0, 0, 25],
			g5: [25, 0, 0, 0, 25]
		}, aU7[2] = {
			j: [0, 500, 2500, 2999, 3e3, 3200, 4200, 5200, 5700, 8800, 1e4],
			eT: [15, 15, 70, 40, 48, 48, 252, 40, 40, 20, 30],
			wo: [80, 80, 190, 90, 46, 46, 248, 180, 180, 90, 140],
			g5: [120, 120, 220, 110, 37, 37, 217, 10, 10, 10, 10]
		}, aU7[3] = {
			j: [0, 400, 1899, 1900, 3200, 4500, 6e3, 7700, 8499, 8500, 9500, 1e4],
			eT: [10, 10, 20, 10, 30, 10, 16, 40, 50, 55, 230, 230],
			wo: [10, 10, 40, 50, 100, 40, 80, 120, 80, 55, 230, 230],
			g5: [80, 80, 200, 10, 60, 10, 16, 40, 50, 55, 230, 230]
		}, aU7[4] = {
			j: [0, 300, 1400, 1700, 3e3, 4e3, 1e4],
			eT: [10, 10, 20, 10, 10, 170, 212],
			wo: [20, 20, 60, 100, 100, 110, 170],
			g5: [70, 70, 160, 30, 30, 60, 120]
		}, aU7[5] = {
			j: [0, 1e3, 3e3, 3500, 4e3, 4500, 7e3, 7500, 8e3, 1e4],
			eT: [10, 10, 20, 10, 5, 10, 20, 5, 20, 25],
			wo: [30, 30, 50, 100, 30, 100, 140, 60, 140, 200],
			g5: [80, 80, 200, 10, 5, 10, 20, 5, 20, 25]
		}, aU7[6] = {
			j: [0, 700, 2650, 3200, 5e3, 8e3, 1e4],
			eT: [10, 10, 60, 255, 255, 200, 200],
			wo: [10, 10, 60, 255, 255, 200, 200],
			g5: [80, 80, 255, 255, 255, 200, 200]
		}, aU7[7] = {
			j: [0, 400, 1999, 2e3, 3200, 4e3, 4700, 5500, 6500, 9500, 1e4],
			eT: [10, 10, 80, 255, 255, 55, 6, 70, 20, 155, 255],
			wo: [10, 10, 90, 245, 245, 170, 80, 190, 20, 155, 255],
			g5: [80, 80, 255, 235, 235, 55, 26, 10, 20, 155, 255]
		}, aU7[8] = {
			j: [0, 700, 1300, 1900, 1901, 2500, 3400, 6e3, 1e4],
			eT: [25, 30, 30, 30, 255, 255, 30, 40, 20],
			wo: [25, 30, 150, 150, 245, 245, 80, 150, 70],
			g5: [60, 170, 170, 170, 235, 235, 30, 40, 40]
		}, aU7[9] = {
			j: [0, 400, 2009, 2010, 3300, 4e3, 5200, 6500, 8e3, 9500, 1e4],
			eT: [10, 10, 80, 255, 255, 55, 23, 36, 20, 155, 255],
			wo: [10, 10, 90, 245, 245, 170, 60, 160, 20, 155, 255],
			g5: [80, 80, 255, 235, 235, 55, 9, 72, 20, 155, 255]
		}, aU7[20] = {
			j: [0, 5500, 6700, 6999, 7e3, 7300, 7600, 8200, 1e4],
			eT: [5, 5, 70, 70, 255, 255, 252, 10, 8],
			wo: [20, 28, 190, 190, 255, 255, 248, 90, 60],
			g5: [60, 80, 220, 220, 220, 220, 217, 10, 8]
		}, aU7[21] = {
			j: [0, 1500, 3e3, 4e3, 5e3, 5999, 6e3, 9500, 1e4],
			eT: [12, 30, 10, 16, 40, 50, 55, 170, 170],
			wo: [45, 100, 40, 80, 120, 80, 55, 170, 170],
			g5: [12, 60, 10, 16, 40, 50, 55, 170, 170]
		}
	}, this.aTO = function() {
		var aUG, aC, g4, gU, ir = function() {
				var ir;
				return bV.a2m = document.createElement("canvas"), bV.a2m.width = bV.fw, bV.a2m.height = bV.fx, bV.aCZ = bV.a2m.getContext("2d", {
					alpha: !1,
					willReadFrequently: !0
				}), ir = bV.aCZ.getImageData(0, 0, bV.fw, bV.fx), bV.aTC = ir.data, ir
			}(),
			j = aU7[bV.fR].j,
			eT = aU7[bV.fR].eT,
			wo = aU7[bV.fR].wo,
			g5 = aU7[bV.fR].g5,
			gD = ar.aTm(),
			fl = j.length - 2,
			aUB = new Array(1 + fl),
			aUC = new Array(1 + fl),
			aUD = new Array(1 + fl),
			aUE = new Array(1 + fl);
		for (g4 = fl; 0 <= g4; g4--) aUB[g4] = j[g4 + 1] - j[g4], aUC[g4] = eT[g4 + 1] - eT[g4], aUD[g4] = wo[g4 + 1] - wo[g4], aUE[g4] = g5[g4 + 1] - g5[g4];
		for (aC = bV.fw * bV.fx - 1; 0 <= aC; aC--)
			for (g4 = fl; 0 <= g4; g4--)
				if (gD[aC] >= j[g4]) {
					gU = gD[aC] - j[g4], bV.aTC[4 * aC] = eT[g4] + aOn(aUC[g4] * gU, aUB[g4]), bV.aTC[4 * aC + 1] = wo[g4] + aOn(aUD[g4] * gU, aUB[g4]), bV.aTC[4 * aC + 2] = g5[g4] + aOn(aUE[g4] * gU, aUB[g4]), bV.aTC[4 * aC + 3] = 255;
					break
				} bV.aCZ.putImageData(ir, 0, 0), bV.aTY(bV.fR) && ac.uo() && bV.aTY(bV.fR) && (ir = ac.up("arena"), aUG = ac.up("territorial.io"), aUH(ir, 5, .5, .5, .1), aUH(aUG, 2, .5, .45, .1)), bV.aNe = !0, bi.e2 = !0
	}, this.a9e = function() {
		for (var hJ, fs, fu, aUI, ih, gW, aC2 = 0, j = bV.fw, k = bV.fx, gU = j * k * 4, aUJ = aIA, aUK = bV.aTC, aC = j - 1; 0 <= aC; aC--) aUJ[(hJ = aC << 2) + 2] = aUJ[gU - hJ - 2] = 3;
		for (gU = 4 * j, aC = k - 1; 0 <= aC; aC--) aUJ[(hJ = aC * gU) + 2] = aUJ[hJ + gU - 2] = 3;
		for (aUI = j - 1, ih = k - 1, fu = 1; fu < ih; fu++)
			for (gU = fu * j, fs = 1; fs < aUI; fs++) gW = 1 - (aUK[(hJ = gU + fs << 2) + 2] > aUK[hJ + 1] && aUK[hJ + 2] > aUK[hJ]), aUJ[hJ + 2] = 6 - 5 * gW, aC2 += gW;
		this.aC1 = (j - 2) * (k - 2), this.aC4 = 0, bV.fQ(bV.fR) && (bV.aC4.aUL(), bV.aC4.aUM(4, 5)), this.aC2 = aE.kt = aC2 - this.aC4, this.aC3 = this.aC1 - this.aC2 - this.aC4, this.aC3 && (bV.aC4.aUM(6, 2), bV.aC4.aUN())
	}
}

function aTF() {
	this.aBy = null, this.aUO = null, this.aUP = null, this.yE = ["White Arena", "Black Arena", "Island", "Mountains 1", "Desert", "Swamp", "White Plains", "Cliffs", "Pond", "Halo", "Europe", "World 1", "Caucasia", "Africa", "Middle East",
		"Scandinavia", "North America", "South America", "Asia", "Australia", "Island Kingdom", "Mountains 2", "World 2", "British Isles", "Mare Nostrum", "Denmark", "Iberia", "Japan", "India", "Black Sea", "Italy", "Iceland", "Anatolia",
		"Falklands", "Antarctica", "Hong Kong", "Singapore"
	], this.dv = function() {
		this.aUQ = [L(176), L(177), L(178), L(179), L(180), L(181), L(182), L(183), L(184), L(185), L(186), L(187), L(188), L(189), L(190), L(191), L(192), L(193), L(194), L(195), L(196), L(197), L(198), L(199), "Mare Nostrum", L(200), L(201), L(
			202), L(203), L(204), L(205), L(206), L(207), L(208), L(209), L(210), L(211)];
		var aUR = [120, 105, 92],
			cos = [12, 12, 60],
			aUS = [300, 300, 9827, 26, 18, 36, 36, 8, 32, 3, 9],
			aUT = [140, 130, 120],
			aUU = [12, 12, 76],
			aUV = [240, 120, 1024, 30, 19, 30, 70, 8, 20, 3, 9],
			aUW = [130, 117, 106],
			aUX = [12, 12, 68],
			aUY = [270, 210, 1024, 28, 19, 33, 50, 8, 26, 3, 9];
		this.aBy = new Array(bV.aT9 + 1), __fx.customLobby.setMapInfo(this.aBy), this.aBy[0] = {
			j: 230,
			k: 230,
			nq: 1e3,
			nn: 2e3,
			aTM: 173
		}, this.aBy[1] = {
			j: 800,
			k: 800,
			nq: 100,
			nn: 50,
			aTM: 43
		}, this.aBy[2] = {
			j: 512,
			k: 512,
			nq: 128,
			nn: 32,
			aTM: 0
		}, this.aBy[3] = {
			j: 960,
			k: 960,
			nq: 60,
			nn: 8,
			aTM: 0
		}, this.aBy[4] = {
			j: 900,
			k: 900,
			nq: 100,
			nn: 5,
			aTM: 0
		}, this.aBy[5] = {
			j: 1e3,
			k: 1e3,
			nq: 100,
			nn: 40,
			aTM: 0
		}, this.aBy[6] = {
			j: 1e3,
			k: 1e3,
			nq: 100,
			nn: 20,
			aTM: 0
		}, this.aBy[7] = {
			j: 1024,
			k: 1024,
			nq: 128,
			nn: 32,
			aTM: 0
		}, this.aBy[8] = {
			j: 820,
			k: 820,
			nq: 200,
			nn: 100,
			aTM: 0
		}, this.aBy[9] = {
			j: 1024,
			k: 1024,
			nq: 128,
			nn: 32,
			aTM: 0
		}, this.aBy[10] = {
			aTj: aUT,
			aTk: aUU,
			aTZ: aUV
		}, this.aBy[11] = {
			aTj: aUW,
			aTk: aUX,
			aTZ: aUY
		}, this.aBy[12] = {
			aTj: aUW,
			aTk: aUX,
			aTZ: aUY
		}, this.aBy[13] = {
			aTj: aUR,
			aTk: cos,
			aTZ: aUS
		}, this.aBy[14] = {
			aTj: aUR,
			aTk: cos,
			aTZ: aUS
		}, this.aBy[15] = {
			aTj: aUT,
			aTk: aUU,
			aTZ: aUV
		}, this.aBy[16] = {
			aTj: aUT,
			aTk: aUU,
			aTZ: aUV
		}, this.aBy[17] = {
			aTj: aUR,
			aTk: cos,
			aTZ: aUS
		}, this.aBy[18] = {
			aTj: aUW,
			aTk: aUX,
			aTZ: aUY
		}, this.aBy[19] = {
			aTj: aUR,
			aTk: cos,
			aTZ: aUS
		}, this.aBy[20] = {
			j: 1024,
			k: 1024,
			nq: 128,
			nn: 32,
			aTM: 0
		}, this.aBy[21] = {
			j: 940,
			k: 940,
			nq: 80,
			nn: 8,
			aTM: 0
		}, this.aBy[22] = {
			aTj: aUW,
			aTk: aUX,
			aTZ: aUY
		}, this.aBy[23] = {
			aTj: aUT,
			aTk: aUU,
			aTZ: aUV
		}, this.aBy[24] = {
			aTj: [157, 136, 117],
			aTk: [16, 13, 68],
			aTZ: [300, 300, 9827, 26, 18, 36, 36, 8, 32, 3, 9],
			aC0: "[OG] Neutronian"
		}, this.aBy[25] = {
			aTj: aUT,
			aTk: aUU,
			aTZ: aUV
		}, this.aBy[26] = {
			aTj: aUR,
			aTk: cos,
			aTZ: aUS
		}, this.aBy[27] = {
			aTj: aUW,
			aTk: aUX,
			aTZ: aUY
		}, this.aBy[28] = {
			aTj: aUR,
			aTk: cos,
			aTZ: aUS
		}, this.aBy[29] = {
			aTj: aUW,
			aTk: aUX,
			aTZ: aUY
		}, this.aBy[30] = {
			aTj: aUW,
			aTk: aUX,
			aTZ: aUY
		}, this.aBy[31] = {
			aTj: aUT,
			aTk: aUU,
			aTZ: aUV
		}, this.aBy[32] = {
			aTj: aUR,
			aTk: cos,
			aTZ: aUS
		}, this.aBy[33] = {
			aTj: aUT,
			aTk: aUU,
			aTZ: aUV
		}, this.aBy[34] = {
			aTj: [210, 210, 210],
			aTk: [12, 12, 76],
			aTZ: [240, 120, 1024, 45, 19, 30, 70, 8, 20, 3, 9]
		}, this.aBy[35] = {
			aTj: aUR,
			aTk: cos,
			aTZ: aUS
		}, this.aBy[36] = {
			aTj: aUR,
			aTk: cos,
			aTZ: aUS
		};
		for (var aC = 0; aC < bV.aT9; aC++) this.aBy[aC].name = this.aUQ[aC];
		this.aBy[bV.aT9] = {
			name: ""
		}, this.aUO = new Uint8Array(12);
		for (aC = 0; aC < 10; aC++) this.aUO[aC] = aC;
		for (this.aUO[10] = 20, this.aUO[11] = 21, this.aUP = new Uint8Array(bV.aTA), aC = 0; aC < 10; aC++) this.aUP[aC] = 10 + aC;
		for (this.aUP[10] = 22, this.aUP[11] = 23, this.aUP[12] = 24, aC = 13; aC < bV.aTA; aC++) this.aUP[aC] = 12 + aC
	}
}

function aTI() {
	this.tM = new aUd, this.aUe = new aUf, this.aUg = new aUh(this.tM.aUi), this.aUj = new aUh(this.tM.aUk);
	var aUl = [],
		aUm = [];
	this.get = function(eU, aUn) {
		return (aUn ? this.aUg : this.aUj).get(this.aUo(eU, aUn))
	}, this.a0X = function(eU, aUn, callback) {
		var aPn = this.aUo(eU, aUn),
			buffer = aUn ? this.aUg : this.aUj,
			eU = buffer.get(aPn);
		if (eU) callback(eU);
		else if (function(aPn, aUq) {
				for (var em = performance.now() - aUq, fz = !1, aC = aUm.length - 1; 0 <= aC; aC--) aUm[aC].el < em ? aUm.splice(aC, 1) : aUm[aC].aPn === aPn && (fz = !0);
				return fz
			}(aPn, this.tM.aUq)) callback(null);
		else {
			for (var aC = 0; aC < aUl.length; aC++)
				if (aUl[aC].aPn === aPn) return void aUl[aC].aUr.push(callback);
			var qD = {
				aPn: aPn,
				aUr: [callback]
			};
			aUl.push(qD), this.aUe.a0X(function(tM) {
				if (m.e8 && tM.aUu) return tM.aUu;
				return "https://" + b1.z.a5H() + tM.mU
			}(this.tM) + aPn, function(aLM) {
				aUl.splice(aUl.indexOf(qD), 1), aLM && function(aLM) {
					var tM = bz.tM;
					return aLM.length > tM.aUv && aLM[0] === tM.eC
				}(aLM) ? buffer.eu(aPn, aLM) : (aLM = null, aUm.push({
					aPn: aPn,
					el: performance.now()
				}));
				for (var ij = 0; ij < qD.aUr.length; ij++) qD.aUr[ij](aLM)
			})
		}
	}, this.aLN = function(eU, aUn) {
		for (var aPn = this.aUo(eU, aUn), aC = 0; aC < aUl.length; aC++)
			if (aUl[aC].aPn === aPn) return !0;
		return !1
	}, this.aUo = function(eU, aUn) {
		return eU + "-" + m.eE + (aUn ? "p" : "") + ".bin"
	}
}

function aUh(aSy) {
	var a1h = [];

	function aUw(aPn) {
		for (var aC = 0; aC < a1h.length; aC++)
			if (a1h[aC].aPn === aPn) return aC;
		return -1
	}
	this.get = function(aPn) {
		var aPn = aUw(aPn);
		return aPn < 0 ? null : (aPn = a1h.splice(aPn, 1)[0], a1h.push(aPn), aPn.aLM)
	}, this.eu = function(aPn, aLM) {
		var aC = aUw(aPn);
		0 <= aC && a1h.splice(aC, 1), a1h.push({
			aPn: aPn,
			aLM: aLM
		}), aSy < a1h.length && a1h.shift()
	}, this.size = function() {
		return a1h.length
	}
}

function aUd() {
	this.aUi = 16, this.aUk = 8, this.aUx = 15e3, this.aUq = 5e3, this.aNv = 5e3, this.mU = "/maps/", this.aUu = null
}

function aUf() {
	this.a0X = function(a5w, callback) {
		var aUy = new XMLHttpRequest;
		aUy.open("GET", a5w), aUy.responseType = "arraybuffer", aUy.timeout = bV.aLL.tM.aUx, aUy.onload = function() {
			var aUz = 200 === aUy.status && aUy.response;
			callback(aUz ? new Uint8Array(aUy.response) : null)
		}, aUy.onerror = aUy.ontimeout = function() {
			callback(null)
		}, aUy.send()
	}
}

function aTG() {
	this.aUL = function() {
		for (var hJ, fs, gU, aUJ = aIA, aUK = bV.aTC, j = bV.fw, aUI = j - 1, ih = bV.fx - 1, hE = 0, fu = 1; fu < ih; fu++)
			for (gU = fu * j, fs = 1; fs < aUI; fs++) aUK[hJ = gU + fs << 2] === aUK[1 + hJ] && aUK[hJ] === aUK[2 + hJ] && (hE++, aUJ[2 + hJ] = 4);
		aq.aC4 = hE
	}, this.aUM = function(aV0, aV1) {
		for (var aUJ = aIA, j = bV.fw, aUI = j - 1, ih = bV.fx - 1, id = 0, fu = 1; fu < ih; fu++)
			for (var gU = fu * j, fs = 1; fs < aUI; fs++) {
				var fP = 2 + (gU + fs << 2);
				aUJ[fP] === aV0 && (! function(fP, id, aV0, aV1) {
					var fl = 1,
						aUJ = aIA,
						fn = ad.aOe,
						a7U = [fP],
						aV3 = id >> 8 << 1,
						aV4 = 255 & id;
					aUJ[fP - 2] = aV3, aUJ[fP - 1] = aV4, aUJ[fP] = 5;
					for (; fl;) {
						for (var a7V = [], aC = 0; aC < fl; aC++)
							for (var fa = a7U[aC], fo = 0; fo < 8; fo++) {
								var fp = fa + fn[fo];
								aUJ[fp] === aV0 && (aUJ[fp - 2] = aV3, aUJ[fp - 1] = aV4, aUJ[fp] = aV1, a7V.push(fp))
							}
						fl = (a7U = a7V).length
					}
				}(fP, id, aV0, aV1), id = (id + 1) % 32768)
			}
	}, this.aUN = function() {
		for (var aUJ = aIA, j = bV.fw, aUI = j - 3, ih = bV.fx - 3, aV6 = 12 * j, fu = 3; fu < ih; fu++)
			for (var gU = fu * j, fs = 3; fs < aUI; fs++) {
				var fP = 2 + (gU + fs << 2);
				2 !== aUJ[fP] || 2 === aUJ[fP - 12] && 2 === aUJ[12 + fP] && 2 === aUJ[fP - aV6] && 2 === aUJ[fP + aV6] || (aUJ[fP - 2] = 1 | aUJ[fP - 2])
			}
	}
}

function a9d() {
	(a2q = void 0 === a2q ? document.createElement("canvas") : a2q).width = bV.fw, a2q.height = bV.fx, a9h = a2q.getContext("2d", {
		alpha: !0
	}), a9i = aIA = null, a9i = a9h.getImageData(0, 0, bV.fw, bV.fx), aIA = a9i.data, bD.tw.a7E(aIA)
}

function aTH() {
	function aVC(aBy, qD) {
		for (var canvas = document.createElement("canvas"), p9 = (canvas.width = qD.j, canvas.height = qD.k, canvas.getContext("2d", {
				alpha: !1,
				willReadFrequently: !0
			})), ir = p9.getImageData(0, 0, qD.j, qD.k), a3D = ir.data, src = qD.a3D, fl = src.length, qD = aBy.aTj, aBy = aBy.aTk, aVE = qD[0], aVF = qD[1], aVG = qD[2], aVH = aBy[0], aVI = aBy[1], aVJ = aBy[2], aC = 0; aC < fl; aC++) {
			var ij = aC << 2;
			src[aC] ? (a3D[ij] = aVE, a3D[1 + ij] = aVF, a3D[2 + ij] = aVG) : (a3D[ij] = aVH, a3D[1 + ij] = aVI, a3D[2 + ij] = aVJ), a3D[3 + ij] = 255
		}
		return p9.putImageData(ir, 0, 0), {
			canvas: canvas,
			p9: p9,
			ir: ir
		}
	}
	this.aV7 = new aV8, this.a8 = function(fR) {
		var aLM = this.aV9(this.ye(fR));
		return !!aLM && !!(aLM = bz.aQq.a1X(aLM)) && (function(fR, qD) {
			fR = bV.yD.aBy[fR], fR.j = bV.fw = qD.j, fR.k = bV.fx = qD.k, bV.aTB = bV.aTC = null, fR = aVC(fR, qD);
			bV.a2m = fR.canvas, bV.aCZ = fR.p9, bV.aTB = fR.ir, bV.aTC = fR.ir.data, bV.aNe = !0, bV.aTD.dv(), bi.e2 = !0
		}(fR, aLM), !0)
	}, this.aNz = function(fR) {
		fR = this.ye(fR);
		return !!(fR < 0 || this.aV7.get(fR)) || null !== bV.aLL.get(fR, 0)
	}, this.a0X = function(fR, callback) {
		this.aNz(fR) ? callback(!0) : bV.aLL.a0X(this.ye(fR), 0, function(aLM) {
			callback(null !== aLM)
		})
	}, this.aVA = function(fR, callback) {
		this.a0X(fR, function(aNz) {
			aNz || new aVB(L(212)), callback(aNz)
		})
	}, this.aV9 = function(eU) {
		var pe;
		return eU < 0 ? null : (pe = this.aV7.get(eU)) ? (bJ.fC.a1S(bJ.fC.a1Q(pe)), bG.aD) : bV.aLL.get(eU, 0)
	}, this.aLP = function(fR, aLM) {
		aLM = bz.aQq.a1X(aLM);
		return aLM ? aVC(bV.yD.aBy[fR], aLM).canvas : null
	}, this.ye = function(fR) {
		for (var h = bV.yD.aUP, aC = 0; aC < h.length; aC++)
			if (h[aC] === fR) return aC;
		return -1
	}
}

function aV8() {
	this.get = function(eU) {
		return 0 === eU ?
			"-VDY-vw1-6zbu-6AMQJRpRKfEM7eQmbR5owiTu26wOjKrtxkM9uayvQ_efKD14ubaPeRhpILFeB0-WPFC_QqLj-lY3XnW13lDhz4mqWxZfFSjPJgwpDQqFT97XxiAD49R_eqHtvmDOq0MG1rRazWgKf5E08ijtr5FUvypm5MGg4U6aMKFJXh6e-VeXOUKC_EWV9lACkoLW1Rcqz446g5rGPGs-TdVVtGIjRPEHUvI5dsCSsao3GsD0etpb5TLxILgIIBBxSUPeJEAb3EKVglBtS3w74sxuQzB2ta8DqS2QacWzlE_MgBVbQCP1eZTXRFxIPMxfOeIBCg9_05a7MoCJV_Ln2HG62_q1A3SWZGg2XNW1O89tHNN5lkePHgU5RQ62UB67lcKtwoeuey9AGd8Bb7ls1tmBp0X60SvfFvXsK-zGQAqeI6-yn8fD3zN1cqLG0MS7-NN7_jtyFcVGKZo8baF9DFiUE7HGaIzH7Hl60Y2I0bD38R4sZwU14AFjBFWMT03oaEa2aLp_V0eFF2bP-9zg9x7x9PeEPgBfIXT_8ct13i75SDgO6iq23Ohb8KOajcaD9II6er8d1dwWtT-FxUQ1di_ztYQFzEF8s6Su9fVtx59eVh_J43DO75ew8cqnudvrj46xElktuqe0TP-15Zh0WviTWELb_lfEaCJKJEM_sRfT-zbNCINEgtRlsO3YXWbnyXGhF0RWQfCINU4Q9fdyvOCpEODKnAamjPz38L_YQ5jr0A49xc9lItKxApCdc8wOKXtRvjYssJAqCF0RB8opCS6BGeGnGM90uhHeUEYLhVDmogyR9rYW3wad7xoaXCFswWtJOrzMyBKSfdKcDAqb-gG-ylhsklPeGBpIqotv7V2zI5EA8RZPmLPFK0Q8yaVecipsoJTRGykB8qwBsKwd2CgOoMzpyZZUx20PbFeZLDYOSXTnVWX1tDVsounxQWY13RPjbwRPIm62tb7-N4jk_9ryCxXiPF8vZMFu3o62c2szAGy4kBBE74caS63GsSeDARjmQdXEBGIvn78m8X1mus43NsqLgHuFylq414iT7ZvY0MjxqT4KRe4-M6aeiuU6vnjx_nTwFyRopNx7PvIbeQh6RVB8CNFCzRvriYh0Ys2wsuT6SHsIOUNlSfRXE82PgYTBRxeuD5nev9RjBXSFA5kdsbqGChmOCfaHRaTKz_WFERjZWTdTgAo-k2zzQ7t0vT0_ZW1IqZh5FNhMsy4nVxyDOFoXvz3saUQ_hot8_Tav1jMa6PlL-zyQqMDaZAJP3IakxH8ypRfm5GRZYKfjXtlcvFfgIr3Ns-cioOeED3LvlRKV7BsCmBy5uUq_NRQ36WYXxnnnQglIp8LULegHZGQPj-LkBVuYJS-7wtoKjr0fSIw6B9-uC3Tuh_5DlUadc76SpJ1mBznH6e_QbNvwL3XEkQ7QM_ERn8TNx0MeG6CmTSoxaXVy8Ixeu0OJZcbqZiQXWSmvrA85Yu1OaZj0GG6mufcgWNAiZWSyGfeiHyZUIq-9POXOpz60aqVmbl3FyOVjuOsWHROF-6WpnAkZd7qcsM7hdK11Bks5xL_0WGn2ypwO0thItqK5isHHuMBciOTcsep21C7MK2gH6tMB9jVDIbQmqgb9-3zIEDALuTae_n2LyZy25Mn6WjfwWoiwkbF3PaByrvSSY2HvorM5k0TlAIYUSZxnmeRq6GJpL_Z5pBJkcCdLYsqVKfjs7-ibBvsX26F5yLp1JGlADdVAW7gwdPQqu6vwijMkxP7hG6GU3uNk1JD5ToFDDV8JLa2yn-jBVA_depAbV4pKRjEISdZ4rmcFQOxAiF67GsAlG-8PuIIoWOCNTboQlUn0aBFeUyWs5umHUUkzQpZuT7KgrQAptZ2c7F6cpY44zOX8kOv3dt7FtbLQEGTJ1HmpyO0BqWvm2FR1kBsqgA65OujMgmTei6GiF58eUM4d_j6-bAIfKyla7VpKYiJFL0awE59GLTZEjv4EFlDpAqOg371kDH9qx8BctTkxUJGw279Tqi93b-qosZ_gN5ZPZcIgZq28HBeBxMZ2fpULj-lvKthjREMxFXxDN-rQ-9da5pFl7isAnjyeK_VL49Ypk3RGdFZElc9HjGSsuCMJQL4F7c56UIAqyAT4LY6izdAlnKopCBMb5KJLvCLH0zCv_5gvbOHPu1eYuPL0ymAluupB7g1SWpKeHmoAENN-hMH1oLEVog2OdvCpA4h3l-jQ9UAnQFaZ_EJzdVHcY8suj3755cw-PfnLHmJIbQSNTMAJIx1viSHtgEviYQy4rvIXMlQ50Oh2qSmHVd6GY22NPNzU5yGbuamJxofZkiVFv2V_xIxluSWEiQCh4b8I047yvkVI8LI20SRy_3n8WfRHD017bCeUbQ8exyfMx428aKe6l_Vf1pyA8GMvFXSP7Q5_328AenJUnDkHVSKpPscdaRpboMmw_O-rOol_0BGNkmm8XSUzzzzxx_CkgNZbdyYtJjhJtLypGpyBXGjCK_w3uTetqi_t_4tJpbIeIiAmzHoYhUN9oizoWpVNZxhFqa9ajUn2CC_zIwsw_u0nsp-AXYia2LugZtip6zOIgVAx0WDDfU_jsXR1lDD_T2XN2k3D3E9DgRyCiHNXuEO3l3WQ1N2iPWBsnOCHSl1F0vlJXNNd0aRQrCSJ8gf-epow3ToJ3cu-Gz9wto4WAoWN6mD1JxXf_wIJxqHDd3WEFtpnJYQRQPQzfE6oSfR9B35Ilm8HQNZTltdhxAf8KTM-ZzXZsFgbvsekerw2g0so0Qh-qPuUrkXM5KxsnPkCE9DrWDEccawcKGnZZD167XWCwLyjk_nmRNBAbY4RPKdvFcOH43erQgS4hPicHEXvozkoG888IcQ8Zz0MssN1VsGbuoxSOfA-YGd7m3rQmWHQM6CgLS91RmSwInXAskdLqC7CGyhVjEwpT8Y7dKe-PdgXgEr2qfKuvIwvmxpMlIV1dL4Rtz1KTBNzntq_96cuaC0m-PHclXSWEUKSIPjFZWL1-iDeiUuA2QOvxK8iUNOy6YAczYXB3CRk4nM41apGaaCZJqUaZXQwGGd36bYpMC8ux5Rq3-uhY3ljwjrYz2I1-SEK8Kr4CAIMlmiW8ZDUMUNtAvcGfuI-W-lNau7S87mnBJs7z6A52L1rDFeliep4NVcyz04TD9oIHvWkoWT4p8-zLPv0mj1kJEbMjlpFWtCah2hW5W655A3-KRP6v8yyotD3mY4XuRlZHx1S5NDkITF5Q20bJARF_8r2ir2iX4nR63eAU0fWF-_n18GmQqsMXINGvZx338nCSb8D74rGRxsiApd6RPmSaMkck7lEeXWcT8R8QQinNazSLIzYzy-6n_wczlTM8W3CzZ8Tv6S-7zWJMesvH6Xnb2MxEg2TOVExCAv5wLmKj5BbvCNhdlWAbT1Jwf7VlocxkVqZMEhe0zCM8JXWOXnWPx3_Zs7G9YNv1_kBXshIA6F58iznUqhWHz3YAO1VlAJo3CNGkD8JQW4xcL-Oz0I-uhqpAxD9QiE5F7yFo2NWu4QsdGqzzcQsNXNACZFnHhdwnDEq22nutfQoMak3XoUEC6be-5k7KV7Yj5GO7Qqur_4CtKtHh5LkFbwPfPBtYWdd4RaEDtyhQel27qHDUpVKY0TfLUk40k5cEvUGsVjVH-n0cEKKeRtLkA39Iz4aIntGjnZrHgv7mvhCxG1MXMldx8w895w3WlSnkyqN6LrDCMMlFEecfCfnEpKpi5Pl890OQ3Q9XgAsyzS0nspn36Mm7MhY8d1Oj6ykmIvWLat24fHYrm6jALb7_8hSyWw69A4SttcZF6ixpDB_gMGJhwotqRwxbyApzNyI0I1alx8jw_v-u1SKW_AmR7GONBSlGBT2YVF0qNqLpfGj4U-FiBuQGd5S5hhvfa_rm_RWhEdre7OsLxX19_Ua3oOav-RJJILBs1PAN1wzGTbPQmVYQ7Dvqj908To7E5MKt2zOJmaK5FmErrurFIy2Xw5Fyp4SGoK_tjkmrwBrI92OBqkSEJyXaU6Q6YboUOJQxGhWBd75OFSMYL6uZmj3Qc7d8Kw1JZJJ6K_vQ2_TYPmii23N5uWi_dlcJrH720sd9tOP1C7W6ezvONM78ZaFCBkY8LHXf4OCOJ1LTjv1FIpZeaHK9Fs4aFKHng5Zgch9oSi_5IOQVf4grRipYiCNdrBn3e2qRVUwQsW6gDXjBKamVTOhbHbVbs5tDjXi7SoPgWpQG04h7-9jt4gB-Y3ZSFPCpE28Vuf_IzOiI6pLaysHZlSZDLC9JcXdB3l1T4EHikksN1GdkZJHvAPYm8wnJb6mOodZjx1VUAhooiUVOIxEiBPjnwGyCLJATJUPdm4MDn41_k3QvGTOG8WfctH6oLorGWfvZ-Xa6xffNlLm5xA4KxIuKNtOLUZtDuDes_2P7NbjA40LAtnrdGqwSHZIoWuV1oEflBd3a0zVikG5Vd3983NlXmeUTiQ17iMKkdu_YTtCTCf70ilprqAWNrQxzY5ZqcziLfRYEISpn7nzSqcrBZ7eWWPUexpz6KnUCnYmI2-OJUglKalGMmlAIsE9pazTBxT0Yp6v6UQet-SKCwxdeBLozSseP8pC6LS1572hNp62kAc4_5zFhxcmZjA7csXkst_8vxmhJGTV" :
			10 === eU ?
			"-VN402V1-6zzzHh0vRIzzz7xY-ef54b0-jwSUTcQmwBNm6Nji6vH5XPAMeIdi-9rPCkBZPOxMpuHH22j9Smd4DXk-t3Pkr1eHg5XLWLUns6yHl8925R73FM4q-5kSPIx7TeGt8vbrGwhu-fSo2cwbzcOuNOAyAVzPPoaa4mmy_D3NatbDQiIKbtttIYYINb-mNKyqtGa-9o0tXOzFYfHIt5UbmhL6y7rQA37i2NUj4gXWBHdUeR4_pygqLtmfG_b2Ze62McU3N535cKogpFBVcgKllakt1ZqfaF6VsC0vkJpayA1LjEDEO36TXtuk1aaZDZ3SefUzd_xKddKJoZrZlPYINN4yhrz36h4x7Sq4XnalNO9S6oC01gl9TRJZm0zf_kbnCKsKy5xaE6Ri3H77YBuddmeFheLLXeN9qIGTbatHHQuFljsRM59weUd7Re0zy2-egRpCeJEyR5qDHpuAZWnd-Bjqiqyb2bTu929zOnFlbXC3Iqa2gHMcHTzKuGl7P-4BQ_K0ZOvla4A3nTyLFKEeWBbrv74E5Hobr9wX3OW8zYDttC1n1ZEJ2jfd8mEleNf_Sy7NP0u2K04eTzK3rGVyXElTWn6Rf4-KwAB1iNwjvln4Fqe2AMvoBcgaT09rT-ZlI3Unb4Z8YWW6TD-qWcY1F9Tc6dxHmIeCcDWaZPzHmAeie3P9wN88tA92yXFjNqIHmtujiMRxBVXfOLWgsyX8-kUwirovx3xfPMDoAEawgK5XpNKAvQcxD8HZmLlMDjioXc0nkM1umHmK1S86O8zBTmi10kJQp43WQgiNIglcXYMJHD90kMxxJ2jfRisToEMlStmLHtzP1cbJpx9mIY8UiPZydeOrezcnMp_2vQlsbZ5E-Ckm2k4wxoYDTpQfI3JyAEwUCGF5B6V5KloxdoFS7iQW4DUurrzQFwMMD7leEHU6q_N74MsY-JUhKJM6ViZnIp1lNowPolYmqwtvjRy-E-L9v7fEuZ-K0AmNVQeYOAjJYcPqzJyGjC45byfIHDeNnxGUH48vV6mjtw06mwtVnEMlbVF0epgH9E0R62EnK3vdBPB8Nq0hUI9CaWcpHQZcwxMqK5v2g5ba3NJKzqWpHWPcY91fTRYWxIyjtngVRdFT0jdKwSPgWDFg2PiLJ5pxWGq0m8GQfO5dl2SoVZve9GyVAHapQi33vgmL9UbaO1AOPu4QhjDUZuvzRU-z0MJEh6a8ygMCYnrgcsVjdvl-_Sz4j3IK17POFjb5NusSL9yMwbe9DXbEZvcjBdYTNG0Kb6fNy4WVtXHxHSIBVQ1Rb6mrArbEQTu-0MUXo8zJGQ8LEr-zue_CxLKrKLYG5XfLCikXOWbES78_i3V15rWrL3-Z3594KEFNElmA4F6x2iO6ZookgtY6ano5qIZJkM4UvNwv3yi5EwVUsPdm4NNCf8DgsdxRHSQE-xi9EcygBRtUdSzM1j_zjCGlLA-jWWd93U4t4sZNhPFcX3Wn-JkdZLfXt9BjIMJybH6jgoPqEWc4yPwXCnROY8ZV6pwFTI7gzwUgp8GYTO3ByB3sAG09W2NJotrVtJ1FD8Py1aXdZ97FfMMIRcoMbQqK96pzDAtwUr2eXNwGJ81n8KHg-7bICssd8M7ZHXOgxTdBSfjhMZo1b2iR5k5sN_NcteBLkKDGSMxJZuNO8OdPrBTXUDPEO8MACX7JsAlkgN5RkFoxIZkaBKKVi5xn3ktHWxUL_nZVf5_EcTqt13qKEjLzCeWL22dh90APbrddLCN4_sHl33OG4DxeI3fa6Dy_DbRNVL6BYwU1EWBl8yawCrsLEuZ3Bp1OmhfnhZm4CWxXs7qp6Ut7R4nWRDO6_EYrFTPri28_n-il7Fl6rjkTk_kq8ngrZoc7rLwcdWmG1u9blLZbS2iMWjbZdN2eJ49Pw-NPEPI7iMHl7QUN4sznqBI_PQcDNoAB6eEC3Px9ClwN4tQ7c3OCrhdGXghaxZtEwBBkhwh9y4KL4d_Ja20eiCUZEmYGQTabZQPHgaQR8Kq2SXQ34iAH_WRqW-F0bfK8vLaNnVjgrtsmn9eqkQ4yhvn6BpI67MkLbZ6NebJQjB5QS6uoEpYgVH4cXAwX46xAkbHbGzL_kcGfC9COQWNvwyPHYrxgK3hMUOZjJUUoHzPZlj37Ts8fDAhOdz6hqvtBHpNOoXQRVH9oC4X5x3DGNgP8_mT0ajgNP5v21edkD4W-zRj8KAO8LDj1ejhiQ2AtfoIEL-T6SrFsSfGCAt31rkSyQ7pALOg7hNzIgXSOsgWeFuN5rW2IT8hI9y5vIzhTqLBKfC8kMsOyECCYwOMpEmbWHQRECRDmI_B9p-yZGS6PmpuwVS_T8vQSBA-opyXoDbCWEG23Hr-HHaWsc_ARo6EYvbf-tGnBWnBZUb1ZzLanzW34A8cc-JI6uhtknm0UNJWAly9pn4KyJKwpN-ckkiOCrBeCyEiaB_VIb35MpHrSP6NdpcenspoORtJ9H8TIHyZpKb3RJGwaJiHHP8sdBXXxeIdsiALydmgMJxx_pslQteW9y3O8nefPBddCLL8bx3y4XUQGQFXhLUx2_Ue5FM_g4AE8zrxiSa8W2Y2gz9h_bv4w1vyT0iVHzwXs9kxb2giHLJgKTmCTdM5KkVL10NgDiPr9Vns7q7fE7tfLYislp-wePl3ww9vew3vKOZeRQAZlKsX1VGtiaJhEJ9EkjuSRpJtS_FQE7izTTrAJryzvMrJeim0FWZ3iIo0Z6vs7jX_aQ7OfLkkKzv5eeIZOjJx7pbNw2EKTbA7Px9Yo8wUmM1qPpGKXeKHXqnyauqkE3a77zhKYJuc7U2GRDTYisjcHFK9HcoOUenMGGjdBwTm6aq09P1FzGZoziTbIL9XApuSjFWLzS9jCqVJ17Tq3x0lUhzWW6r1DxdAqTgrvgZ5-xFN3qRih9lY6Rg-nc1NAU5MMKcY1lYRQYfuh25EJ8PazQr1Mcnmp863yv3UXlfV8w_l4gZ0oMG0XBz3lwg65RCn6YJzMsAXt2_3D2K93EwXqgsYHTjCpYumB8lHd7Lzr0zlq-Q6WHD_b4qlTU20WXYm3GH45Y70Un2kdXfhUBw3WPiW3mQtLMYXJv_3TZ05D9olM37H9IyceF89kaOPdEinLxoK0MrpuhPlEabBblclnE5y8RknKsP4MtkJ10a2cYg_SDOHoYeERpLeNs5FTnRfKWZUtFjJxH7A5Opwqp93AUIcEsvsdGZZQncbRbXmthS6AKsRyOM3BsjE7uxIUaJofLF7eopfOGTcexKOtNzbDzfA7498VQnxrGTNJ2GyB-tuhqpjVdtE6I_RjnxqAn6qulv4IjqxrKmAandf0DLbmRS0LkBH6ShxsMSeViM7sjiZ9lDCtY92DrYgCnreF0kCzNHI91JlaKU2mJPJyXc8aQHl61j-kcCf6aVbkQSsnsKTtmIOD7XV6tQ123fHRpdSeEPwrLYenw-fD2WxDVLc8vR1jRz_NnBWPWelDD9OLjiXcyhsnoLb8htj88RIT-9s_SL6tkC36v6xF93VKmvNPXb3ERymaD_yU8ObK-rDgwRmq_aelJHmMoccyQqic-awT0dpIt2gltxkmWHI_q752J7n8_v5idnoEZLdNOXXG0uLR5UhR8EZrwGNYGQ7qffjA2rolVADH0-7Exe_mp25rgA4wbv_ABG9xAY49igV-qf7h164eJOQENu2lDzORskVAD-N_mzZadcQEd0cfKlTudulJIDoSX9Mn3TNx-Kqm81mjTwl_UOumjs9kbP_s0i9g1CM1aO5IMJYIEoRAkN6vY9oW__cG6zK9Z6snLvSGDaDMpltVqb_PS0yZUeNyVO7USD2qYk4K60K6w7QjO5FzXfDwcp2hq5uv1STG1BDQtQT-LocVB8h5_j-0f6ikl2koH117YQkIT_qAjrJweXkXkIWbR99lWn_s4c7WCyoI-nknsJQXAxxsnIATkz-2AiJu4F2n4ikqkXXCiRlejE2EQDOPMd4UVMalTHRRe01z-LgaFt831Njp2wkWSWnCXd5-LDnUdecdiJlXLbzLIUXn4byaFonT6zsO8o8jN6dVScQ0917XlT4iHp1lW_YsNLdvTxMr0pMUS4pRE25VS_lFmJg5sk2rRMOsEKDfb0zOg8YKcLtIDdIziqea-1WviS3ODt2VnCOgWYNM2le9QmBlTVW8l-FGAKIlSJCqWbUVAdFiVumMv9Spiu5xXFjsIsHftdZ8gJ0oUZNQ-DU5AWxwGxSF5KY7AhFjB9pYFAFAelME5ElA6ncZ6qcLbN64KjSWgdBX5e83dT_eAcYSyDJ7L1llB6tLaywEoRtoWUEQuqe7inLL-trCZivi4-JcGzXDfSM_T10rTqLRapq1uno1AyNkZUQPzI4gZleSBAtx42R8EUaonQgV99cH17TQPSkGXtkbQrXQTofa3oDddW60MhxZYpO29s808tpcmW2h7Iv6-r4TnTOHGxMHE88573rJ3HtBdi4aPDC-lagQIcRHh89HRJytCXSOa4VL5DYcnrmSafOoN28XutPZfe4Q8-GBnhwWrPWJgl2hKU3leVgA8KzFsr13SAlYF_J24Z3RFa8-qOYnITbVhA-iSHjp53mYaaAq7hsWrtD6YkkfA5ODVVZPto7rIPhR6MLpGDFV156fe_6jCmRxGIP8HbaTb9YPXcxHl0LAfM0yuqgxDWvKji_i75OREyE0JYwQ1YbAIacZiN35qaEdR518x5FhVRYGByxwSzNkqKYAtGcEyGxgo4kvUwlDxfolhr6bylBuqZ6C_jfdijNpgjcsYyaVU-elpP5GZvw9c2WOWOWO_hW7EGDgtsPpRZASBFXnm2P1RKti6cDjJFv1Xp5HcXcs-4xNa06-GhRZ2NFAqbB0OkByvPMjJ6HmKogu60MtMjLQLzIPOW8SYJHKxXwyz4hqVIe-sBw-eNJ3KY6Vu847iBQgKk9ttczQl49dym3GOzCu21ZFDafMnOeDfhLHTKukduWb48m8ayj4UOLuup7mi_MhRTmXtv_o5OeFd4-J8TwaLMbWXuRwUEyX052qcK13qGbJK8vJrf1-wxyWzXz7fQPaSRAnsCbRBO-7T-zR6Pu2O7AW_iG5cAap_JbMSv1nJHAAsR9UdYR8Id8wVaGFc8nLT1YSEVK3txJwKtKCsijAnjXD6Q5Eb9JlyVrI6b8wNWgkcUJbAlpMvWMtFLwcJaE24R9UUX8SDnZq1vLAIbfqLHebm-Y6MgGWJBA9YV2HLsqWoJktZrX8KPTTMRFfIrrDfoqEx3z3rCkKnErZuAvNzZrl6TQMU1K7pmS52dIIlciE1P8LfTtMtnAiQICS4Q9PLSSduTV0xMI4VLjX5-lnodCPG_ziYpu2Qgf6eqsgMzQicJtmzSA-lEcVjGFSWOK31b1f4CYvveyK77AyiXt7G3oZpNca41eSX1vCS40zdIRrpk3JdfoVICwgmQiAFrautECXlMiradHhTYBhDKWn8HxRpVMJl--50-AlK9UpKQzwPotvftsOhjETZqlPpnCMWY_69j9S_2ZF4SR-oPolsMjkZxYoalxv6DDdYNX2w-d8DIfAk6wgYpoq9LaQioakWHBIf-mwyV0fXJuUwD82WQ0Da_b8HZMP13Bz9eQoK25eua5jbKQPvfIubVeGAwhJOv6FEk0il2I43WtNXZQN6uibYTaxxEX6FTMgTIRwO3jOsORCVBUNerFg_OwYCxph9-aqQ8I4LV7CA90l_ni2fxQJQ2UQFqHmUfgkSHuUgHPJ91sMNq8yFsXw2S3l3e5cJj5Z7Es_BOVs2Ur2rRnI0Wg9wGZG_wRyCeHbPt_0ka1gJHsKZAs508rKXKtHkytG436yByue_1n5MoZwdhMR6GmQknTkT04FX4iaXcJjUxxEu-RYU5zMPEHH2yhDjPth5emAbpJpb-Be24VnTqerQGjKElbfzbAero1RHZyswPha2Nxo5xWjQuTDzeBJfThGVb4XywivO2ZdyrMeoIUROisqXISkUO2xgzkPLSQBAOSRa32S7l2MGXvwB0jguMbAshVMndIwm4ca6PJrHeECgyMOq7x4mVfs8jyAGMM33Ko2sLLJ57Vxejdw9vBShSeZlK0GEk7p-_qnt1yRNf8IuTQx_5GWVss-mfn26FnzKTmjJJOpkhQmdIyFzlggFfhuceziNqtPHCUCyL7xRbgZ7iadMfzQsw_qusA4CFoBHdNXa-LIJX3J3Y4YvEzEj-s8VP_OUtk_inUqgdZ0D6s8VYbEdmZMgeGOtOjdL5TDEoDv6IPQrCjARnzK-chb1qXvMf0XG_HqHMV10e9H816YYvy3PGykxxhSMHEaNCidzBTxxrPtoMZdlM-s_cSky7pvu2R59c5cCLIcyjGtdnqwbx2pwmAVxmD_Uv5gKAQaPNEIcUaJZm3N7TBX62yanzDg_1rEKBCCUUpr2Grdg_yV0PxXJWqW2xxJTO67y6iSfjhRfh6P33mZ6NMYV-h_SOa-OUO1Ymokqbltmqd81Tk6GuSVADj8g0xB6h_pl-bUjanrW1HmdkbjdNd2ivsl5RC8tBCuFeHU6idAjstV9AOZ_57p6dFdwx44impXE4b5ZHqgewJnZsF18j4mFX8TlmQYAemoNJN_OLcVdXxS6eK-UOqMBdenHNgNvSGkqw4GMhJhavnN2tVzEVqaXhGpVNWJgeP6Gg2Y_qPbiLuhb1JrTsga9IVmTkYphuWQHgssQT1V10CZTjnomqhI9tlza0FphM_l0U1Z_ei071pAhHqp6WMv_9mlZTfhfLqdd0oV6du8Kon95FhQlU7dh0zMh_z3Mck_s2PcMUwnNM480VpFsqw-G5kJmu0hqjanU1OamHOSEg-8irsOQXSXrtn3s_N7slabDvyop50KUoMwPh2KLv8XkpY-HckmKGll_y1ZHyZZxKuZU4dC8jliO5NJALdSkbWCji8NJ7V92BKIl_i6s-a2ls6E9VdlOOt8yy00amo8Cuws-0eFqFHVUAAZP57jQkaoZhz7EbGnQmHIJ8yBXkiGLQKDIIJcIcV8cRQmqgUN81jfxXuBc93ARl6DroGoQjP4uUNDRcIrDFQQsXCRW2dwTsc89UGO_QYtJyDg4r7F87qj9jgdVnKGpJWVl99nk2XjmscoRVkPHtLZR9UJkBUEHBjF8IzaEkdbpt2u2n72hTLsNjTwc2CMVos7fQi3G479LQcDq6VVoXeBr-8O7FQqU0jM4rAd1gylbn2bY76o1TJz5VI9DZycNrbF28X7imObCwA4mADeINedof_4pse2ZPA5U0h-vgWDrqtzzCeRzqe26b3ITzW52gUkoKC6tPDaAXyOBK1C-bHxumuhLE06_WvbZCI3NWIfk-BL0TysZ6he2W2hx0MpbElDh1u29LR0veGaYeY5s_lZ6TEfhjCHESZdR9NmxV2lUZeBqZ-DYW_Hy6NO3mTqwdGvZcwXPVX5ATsgy1Cst5caN4FWgK7n32PmgUMLbI12T33Qg_ze7kFuKPEH8VUiLbwIM5Y6hSauw-UwwIN9s30zGuP_mX9FzLMTYrjL-Tq2L8uOpld06sgi8n23LD0v7Tl_pgp7DDvDQ4evKBNMY8ORqM_qyBYVqX6t2S9eKO3akKqGOfDK-EX4Kp1BtmAqh2eDcXX0VusoCqqwcDGT87Fb6C3i1Nur8PCZW-A0ZPlNhT9muc8AJK_5RTOqvfFKZ44BiSR0-RSmvv1jNJfXgONIRRdevNz-a7Rr_o2DrvHQTd2zrzw3TUliOGSkGqPa0YvpIv6pBR5wfw1jKc8Hn4FrwXNCU2OikfJxxpFwLk0yBiiRRN_QRguSy4DenPdqIFXOv8pnG-SOaLFkOn-8w54WXfxidcnD-nqTK3V9zI-PL9UeXa_g9_iuQR6TgPQoajfB5KrRQGOkuQU74gQetYcFeQ1TlDRAA9DHDwbDhukEYeCbJdNlmXPUfY6Cc91CK2PW0WF79wmRTJrzwwMC_zothQHa1cflH4t4PT3arNcUYIcth-bMn6-N8Kqi-u1lbZ9Srf1jn8ymInAjTad55mjzdZnRqlAnU3o1YZ85YvLj_V9o2BzZTuyJKWSjOiVNjhlCPmh8Lbq4yaFfoCFg3i7DCNPf0OzQqGVqnNQ6ebUPUHTLiAx3Mz2w3tVxTc4YsuPDnNG6aZSZxXstnFl6IDG-EMZ-3dxXAQd4GDDYFmQi9rAuF9aJEt0Tc2owuuL32Fmbx_8hMghfuluo70Q7H1fuPHe5WBHejrknyNrASGyQzx3_8xUnfvVVhfH5cKIUBGetNfcXE3F_vyJ3ydG5KNYcXKqyRbAKs0hIvX13Yxbzxux8ioyvzjkYr4T2GCmVM4hSVu2_7oYbeOlZ2cG2I8TCtxlhM6LhucmMy6dT66rBQSEVNm26kdWy13hSWnQvnqbO-mk_E-ULPxYwQ_JHo_1UezKpLW2DBzuJiMy2j6gPsy67Rlmd13VLq9rAD1HZezHXUnv5jqPLc9zJNtrctiSmfBKPStBR-gLzHGw5niSOKyCTdgwrvVT2mFkYUxIQYnJv-ZCT0QD_vdfED2Tc9LV5hTv6zkDCpuA_4Afj5M9j0SxCXt3EN36pAbZY9Wdy1nsGpiSJhoUKXETAkAKIPGF57BVZ7vd_xyT3Q7cfJ5iz0yZUjM7x_A1Q5idgUDYn8pSPxJXmO9FwNIoSf3iiNlnC14vzc1XVGHMBBHc49rSPDA0b8wywCdCFLK-9TIu-8dK_bj0IbV_YU61sEpay7LPycuATMoj6ZA6anTUw0K1gvfNgiu0Mp4MVEXRlBdKncG84gEO0XVU4UvSVg35ka6cJPzHsOf7P5XXNUiAk49dtHjxg3nUalRpSxgv8qj0fxIbH7ymuhDOTcLS2bjmrBy24HcLz0ufh6WSU5WvyzLTuzOjEf_XH2MzaBQ8qytkQd6FZmGgrghdIvuDtmeIvWxODyXQpI915T3MeACLTqaaJPQv2Hh2ms1orP9-V-LVAEu38rnzUm6yeqbOKc4QuBDcjFLf6YorQ21LM1bsYrI-LKNF7ACijPqBA2m-7Pl98J3nDNzIDOsgbHbIqAKvY5QPgDQvxrUqxq6YaienSVTDxTPrAGfXf6IPvRnBbHB5UFWdNdagXPMLTAgkjZ5tyJ76p_cuvRveJ7QvGd-74NKESlVI6g4Sqadovay5WHd41U1v8X7nCKAZmJ4PS8GEbAJ4OTgMbO_IIHUVlYoAjKDgBLC2F3Y-FIX3snihq1qY57gthWXP_fjJBEu20_Cv1lBs6jAbhsOs7uFBPPc_BdythXdPPg7usWVEc91lv7wBn9-2_uoB5wNpsadsMImW3SjyRDsr5Dkd7-MRmoTTpAZTA4_b7ZBhxvG3MT9YKeRO3pDQZSGkHjvHKnC7gDaY1se75TwpiwwcMKSDET3scyzDthjicY0PRXkj1LLpzGoZZVrbK2-bi3ICEiZnOiYLyYEyNVewmzaOE-BWqHh7R0t0nRrDeQRbNDcOzTTmE9FRwObQv7diGyRypa5-3-toJ18AytqDdE7IydA9WSZtnbXyv_Kc7nJMrNmHJiMzShcI6xiEgTePd5ieIEjbCd2Y37M6HWiYECVgBRWY7B0-1rGLWLzpIEDfj5y1CpV8je3y4EXwW-xpfSZl4aMCenXZZsVWhNsBZ-ogde8q3MvAMLsk_2lcVN9TTG7V5O-KCoi2QVxu9t2szNqN_H34F5-VRkW6a1L4S5KkOkhQ1F97fivmrTAxR2rkklJDuWgj7gFqb4wGV4z2JCMdMoaIlCWipVNTKA6E9Trq9DW7B2YToAa9a087gQyCBXIHA7KGm4RJLzr6KAoB4TzzYB_AsfHxwYVWAkVmHC_PwIj3MxSbgC25heXoLl3t_tuloyg7YZCxo4sNLEedQ6iTOsuKTOWf1UFTp3HbhPf1uJmNv3k5tiF8U65dFaDR5k6Hb_mfrGZ53TVymfkmskTLOnn0KCiFAB6CI5CR1La64ebef4c8SHwlRrkPZlwAlcDjqcReTESxGaqKgH3Htf1yZRjiGjwMrU27lqjy4EriS-yD8_RFtT5rsgNRnhQm25hBt5zTu1az4OBKhxofKPH6t8Fl-RNl-y8YUzSsB3sUJ3IwRLbsB56G6F_VaQhpubbsZp0TiBL8cWSOcoE1uyaiJRKQq8uZKFQu2zCyj1I5ILHjajG9rMViaEF1W0u1oapueZYGvAdWOc4FGG28upzHKj0iRmEweCXke0Wjjaq5Ac_2AP86WlMtjfwHwhhZXlP6dvHbIk0ey88JMD38Fgc5gmgJ84WrWL8NJRS6yX9PIxgHG5JAG97jVkm7lP10VZlRvAT8lfbak_rEztsOv4hykC8qz7TH15CJ7GwguVTCdHVhv9Jy7ZNZIfe9nBVhxL6wex1Pm8dmdcBJ1MnIlw-Uzkl2QvstVKKit53VYKj0pQjficN6AAYDQtWZ80cZUbMltUAVYjnIutyFMu57QuS9zHZ-qY_3_Ae40hmu06OAZnDTHD8kbcJT63r88EavwWlBwmtyb0oEHPaZ5ZFSPcK48mdvrEDg8L-UR8gH2tJBB3NaXDBu3VfgtuCiwBFY-2RwXGWl1ihAQ09SpemMgqdK7vCZpentZgTtTl19w_07lq6e6Qi8vFRcaQ74aMApY205E6f4TpKVpzowiW8DyuavtzUrH1E-Pygj89J8lRhwsA0jfaUD8e4S8FCM82BoELv4cDfH9NLuIIZMBmKOZ--" :
			null
	}
}

function cq() {
	var gD, j, k, max, aVK, nn, aVM, aVN, aVO, aVP, aVQ, aVR, aVS, aVT, aVL = 1e4;

	function aVa(aVZ, nq, fl) {
		var aC;
		for (aVM[0] = aVZ, aC = 1; aC < fl; aC++) aVM[aC] = aVM[aC - 1] + nq, nq = aVM[aC] >= aVL ? (aVM[aC] = aVL - 1, -nq) : aVM[aC] < 0 ? (aVM[aC] = 0, -nq) : (nq += 16384 <= az.random() ? nn : -nn) < -aVK ? -aVK : aVK < nq ? aVK : nq
	}

	function aVc(fs, fu, aVd, fl) {
		(aVd ? function(fs, fu, fl) {
			var aC;
			for (aC = 0; aC < fl; aC++) gD[fu * j + fs + aC] = aVM[aC]
		} : function(fs, fu, fl) {
			var aC;
			for (aC = 0; aC < fl; aC++) gD[fu * j + fs + aC * j] = aVM[aC]
		})(fs, fu, fl)
	}

	function aVg(value, fl) {
		var aC, aSa, fP, kO = value - aVM[fl - 1];
		if (0 != kO) {
			for (aSa = 1 + bO.gC(Math.abs(kO), fl - 1), aSa = kO < 0 ? -aSa : aSa, aVM[fl - 1] = value, fP = (fP = fl - 1 - bO.gC(Math.abs(kO), Math.abs(aSa))) < 1 ? 1 : fl - 2 < fP ? fl - 2 : fP, aC = fl - 2; fP <= aC; aC--) aVM[aC] += kO - (fl -
				1 - aC) * aSa;
			(kO < 0 ? function(fl) {
				var aC;
				for (aC = fl - 2; 1 <= aC; aC--) aVM[aC] < 0 && (aVM[aC] = -aVM[aC] - 1)
			} : function(fl) {
				var aC;
				for (aC = fl - 2; 1 <= aC; aC--) aVM[aC] >= aVL && (aVM[aC] = 2 * aVL - aVM[aC] - 1)
			})(fl)
		}
	}

	function aVj(a7U, a7V, fl) {
		for (var aC = 0; aC < fl; aC++) a7U[aC] = a7V[aC]
	}

	function aVk(h) {
		for (var aC = 0; aC < h.length - 1; aC++) h[aC] = h[aC + 1] - h[aC];
		h[h.length - 1] = h[h.length - 3]
	}

	function aVl(aAM, gap, ii) {
		aVN.push(aAM), aVO.push(gap), aVP.push(ii)
	}
	this.a8 = function(a8l) {
		! function(a8l) {
			var aC;
			for (j = a8l[0], k = a8l[1], aVK = a8l[2], nn = a8l[3], gD = new Int16Array(j * k), max = k < j ? j : k, aVM = new Int16Array(max), aVN = [], aVO = [], aVP = [], aVQ = new Array(j), aVR = new Array(k), aC = j - 1; 0 <= aC; aC--) aVQ[
				aC] = !1;
			for (aC = k - 1; 0 <= aC; aC--) aVR[aC] = !1;
			aVS = new Int16Array(j), aVT = new Int16Array(k)
		}(a8l),
		function(fl) {
			var aVZ = az.random() % aVL,
				nq = az.random() % (2 * aVK + 1) - aVK;
			aVa(aVZ, nq, fl)
		}(max), aVj(aVT, aVM, k), aVc(0, 0, !0, j);
		var fs, fu, a8l = gD[0],
			fl = max,
			nq = az.random() % (2 * aVK + 1) - aVK;
		for (aVa(a8l, nq, fl), aVj(aVS, aVM, j), aVc(0, 0, !1, k), aVk(aVS), aVk(aVT), aVa(gD[j - 1], aVS[j - 1], k), aVc(j - 1, 0, !1, k), aVa(gD[j * (k - 1)], aVT[k - 1], j), aVg(gD[j * k - 1], j), aVc(0, k - 1, !0, j), aVQ[j - 1] = aVQ[0] = !
			0, aVR[k - 1] = aVR[0] = !0, aVl(0, j, !0), aVl(0, k, !1), ! function() {
				var aVn, aAM;
				for (;;) {
					if (aVn = function() {
							var aC, aVn = aVN.length - 1;
							for (aC = aVn - 1; 0 <= aC; aC--) aVO[aC] > aVO[aVn] && (aVn = aC);
							return aVn
						}(), aVO[aVn] < 5) return;
					aAM = aVN[aVn] + bO.gC(aVO[aVn], 2), (aVP[aVn] ? function(fs) {
						var fl, aVq, aC, aN7 = 0,
							aPF = 0;
						for (; aPF < k - 1;) {
							for (aC = aN7 + 1; aC < k; aC++)
								if (aVR[aC]) {
									aPF = aC;
									break
								} fl = aPF - aN7 + 1, aVa(gD[fs + j * aN7], 0 === aN7 ? aVS[fs] : aVM[aVq - 1] - aVM[aVq - 2], fl), aVg(gD[aPF * j + fs], fl), aVc(fs, aN7, !1, fl), aVq = fl, aN7 = aPF
						}
						aVQ[fs] = !0
					} : function(fu) {
						var fl, aVq, aC, aN7 = 0,
							aPF = 0;
						for (; aPF < j - 1;) {
							for (aC = aN7 + 1; aC < j; aC++)
								if (aVQ[aC]) {
									aPF = aC;
									break
								} fl = aPF - aN7 + 1, aVa(gD[fu * j + aN7], 0 === aN7 ? aVT[fu] : aVM[aVq - 1] - aVM[aVq - 2], fl), aVg(gD[fu * j + aPF], fl), aVc(aN7, fu, !0, fl), aVq = fl, aN7 = aPF
						}
						aVR[fu] = !0
					})(aAM), aVl(aAM, aVN[aVn] + aVO[aVn] - aAM, aVP[aVn]), aVO[aVn] = aAM - aVN[aVn] + 1
				}
			}(), fs = 0; fs < j; fs++)
			if (!aVQ[fs])
				for (fu = 0; fu < k; fu++) aVR[fu] || ! function(fs, fu) {
					var value = gD[fu * j + fs - 1] + gD[(fu - 1) * j + fs],
						aCS = 2;
					aVQ[fs + 1] && (aCS++, value += gD[fu * j + fs + 1]);
					aVR[fu + 1] && (aCS++, value += gD[(fu + 1) * j + fs]);
					gD[fu * j + fs] = bO.gC(value, aCS)
				}(fs, fu)
	}, this.aTm = function() {
		return gD
	}, this.aTP = function() {
		gD = null
	}
}

function aOn(g4, g5) {
	return 0 <= g4 ? bO.gC(g4, g5) : -bO.gC(-g4, g5)
}

function kf(gD) {
	return gD * gD
}

function aBP(g4, g5) {
	return g5 < g4 ? g4 : g5
}

function aHX(g4, g5) {
	return g4 < g5 ? g4 : g5
}

function aEj(g4, gD, g5) {
	return gD < g4 ? g4 : g5 < gD ? g5 : gD
}

function aVs(gD, fl) {
	for (var ev = bO.gC(gD + 1, 2), aC = 0; aC < fl; aC++) ev = bO.gC(ev + bO.gC(gD, ev), 2);
	return ev
}

function aR3(gD, fl) {
	return gD < 1 ? 0 : aVs(gD, fl)
}

function aVt(oC, oD, wX, yQ, oP, oQ, wY, xC) {
	return !(oC + wX <= oP || oD + yQ <= oQ || oP + wY <= oC || oQ + xC <= oD)
}

function aVu(oC, oD, wX, yQ, oP, oQ, wY, xC) {
	return oC <= oP && oD <= oQ && oP + wY <= oC + wX && oQ + xC <= oD + yQ
}

function aVv(gD) {
	return Math.floor(!!gD * (1 + Math.log2(gD + .5)))
}

function c6() {
	this.gC = function(g4, g5) {
		return Math.floor((g4 + .5) / g5)
	}, this.aVw = function(g4, g5) {
		return Math.floor(g4 * (g5 + .5))
	}, this.sqrt = function(gD) {
		return ~~Math.sqrt(gD + .5)
	}, this.pow = function(e) {
		return Math.floor(Math.pow(2, e) + .5)
	}, this.j0 = function(value, min, max) {
		return Math.min(Math.max(value, min), max)
	}, this.aVx = function(gU, gW, gY) {
		return Math.max(Math.min(gU, gW), gY)
	}, this.aVy = function(aVz, aW0, fs, fu) {
		fs -= aVz, aVz = fu - aW0, fu = 0;
		return 0 == fs ? fu = 0 <= aVz ? Math.PI : 0 : (fu = Math.atan(aVz / fs), fu += 0 < fs ? .5 * Math.PI : 1.5 * Math.PI), fu
	}, this.log2 = function(gD) {
		return Math.floor(!!gD * (1 + Math.log2(gD + .5)))
	}, this.log10 = function(gD) {
		return Math.floor(Math.log10(gD + .5))
	}, this.aW2 = function(aI6, aW3, aW4, aW5, aW6) {
		return aW4 - aW6 < aI6 && aI6 < aW4 + aW6 && aW5 - aW6 < aW3 && aW3 < aW5 + aW6
	}, this.a24 = function(aF9, aFB) {
		return aF9 * aF9 + aFB * aFB
	}
}

function dr() {
	this.tM = new aW7, this.aW8 = new aW9, this.aQq = new aWA
}

function aW7() {
	this.eC = 2, this.aUv = 6, this.aWB = 1024, this.aWC = 3, this.aWD = 65535, this.aWE = 2
}

function aWA() {
	var aWF = new aWG;

	function aWS(aW8, fs, fu, fo, aF0, aF1) {
		if (aW8.fs = fs, aW8.fu = fu, aW8.uk(fo)) {
			for (aW8.kP(fs, fu, fo); !aW8.aWT(aF0, aF1);) {
				var em = function(aW8) {
					var em, iu = aW8.history,
						aWW = aW8.uk(aW8.fo),
						left = aW8.uk(aW8.aWV(1)),
						right = aW8.uk(aW8.aWV(2));
					if (!aWW || left || right)
						if (aWW && aWF.aWL(aW8.aWX, iu)) em = 0;
						else if (left && right) em = aWF.aWL(aW8.aWY, iu) ? 1 : 2;
					else {
						if (!left && !right) return -1;
						em = left ? 1 : 2
					} else em = 0;
					return aW8.aWZ(em), em
				}(aW8);
				if (em < 0) return;
				aW8.aSa(aW8.aWV(em))
			}
			return 1
		}
	}
	this.a1X = function(aLM) {
		var j, k, hE, aW8, tM = bz.tM;
		return !(aLM.length < tM.aUv + 5 || aLM[0] !== tM.eC) && (k = aLM[3] << 8 | aLM[4], hE = aLM[5], !((j = aLM[1] << 8 | aLM[2]) < 1 || k < 1 || hE < 1 || hE > tM.aWE)) && ((aW8 = bz.aW8).dv(j, k), aWF.dv(aLM, tM.aUv), aLM = aWF.aWH(1),
			function(aW8) {
				var j = aW8.j,
					gD = -1;
				for (; aWF.aWL(aW8.aWM, 0);) {
					var g4 = aWF.aWN(aW8.aWO, 0);
					if (g4 < 0) return;
					var g4 = (gD += g4 + 1) % (j + 1),
						fu = Math.floor(gD / (j + 1));
					if (fu > aW8.k || !aW8.aWP(g4, fu)) return;
					var fo = aW8.aWQ(g4, fu);
					if (aW8.aWR(g4, fu, fo) < 0 || !aWS(aW8, g4, fu, fo, -1, -1)) return
				}
				return 1
			}(aW8)) && function(aW8) {
			var j = aW8.j,
				gD = -1;
			for (; aWF.aWL(aW8.aWM, 1);) {
				var g4 = aWF.aWN(aW8.aWO, 32);
				if (g4 < 0) return;
				var g4 = (gD += g4 + 1) % (j + 1),
					fu = Math.floor(gD / (j + 1));
				if (fu >= aW8.k || 0 == g4 || j <= g4 || 0 === fu) return;
				if (!aWS(aW8, g4, fu, 0, g4, fu)) return
			}
			return 1
		}(aW8) ? {
			j: j,
			k: k,
			hE: hE,
			a3D: function(aW8, pD) {
				for (var j = aW8.j, k = aW8.k, aWa = aW8.aWa, aWb = aW8.aWb, a3D = new Uint8Array(j * k), ev = pD, fu = 0; fu < k; fu++)
					for (var hK = fu * j, e = (0 < fu && (ev = a3D[hK - j] ^ aWa[hK] >> 1), a3D[hK] = ev, aWb + fu * (j + 1)), fs = 1; fs < j; fs++) ev ^= aWa[e + fs] >> 1, a3D[hK + fs] = ev;
				return a3D
			}(aW8, aLM)
		} : null
	}
}

function aW9() {
	this.j = 0, this.k = 0, this.aWa = null, this.aWb = 0, this.fs = 0, this.fu = 0, this.fo = 0, this.history = 0, this.aWX = null, this.aWY = null, this.aWM = null, this.aWO = null;
	var aWc = [1, 0, -1, 0],
		aWd = [0, 1, 0, -1];
	this.dv = function(j, k) {
		var tM = bz.tM,
			aWe = Math.pow(3, tM.aWC);
		this.j = j, this.k = k, this.aWb = j * (k + 1), this.aWa = new Uint8Array(this.aWb + (j + 1) * k), this.aWX = new Uint16Array(aWe).fill(tM.aWB), this.aWY = new Uint16Array(aWe).fill(tM.aWB), this.aWM = new Uint16Array(2).fill(tM.aWB),
			this.aWO = new Uint16Array(64).fill(tM.aWB)
	}, this.aWR = function(fs, fu, fo) {
		var j = this.j,
			k = this.k;
		return 0 === fo ? fs < j && 0 < fu && fu < k ? fu * j + fs : -1 : 2 === fo ? 0 < fs && 0 < fu && fu < k ? fu * j + fs - 1 : -1 : 1 === fo ? fu < k && 0 < fs && fs < j ? this.aWb + fu * (j + 1) + fs : -1 : 0 < fu && 0 < fs && fs < j ? this
			.aWb + (fu - 1) * (j + 1) + fs : -1
	}, this.uk = function(fo) {
		fo = this.aWR(this.fs, this.fu, fo);
		return 0 <= fo && 2 !== this.aWa[fo]
	}, this.aWP = function(fs, fu) {
		return 0 === fs || 0 === fu || fs === this.j || fu === this.k
	}, this.aWT = function(aF0, aF1) {
		return this.fs === aF0 && this.fu === aF1 || this.aWP(this.fs, this.fu)
	}, this.aWf = function(em) {
		em = this.aWR(this.fs, this.fu, this.aWV(em));
		return em < 0 ? 0 : this.aWa[em]
	}, this.aWQ = function(fs, fu) {
		return 0 === fu ? 1 : fu === this.k ? 3 : 0 === fs ? 0 : 2
	}, this.kP = function(fs, fu, fo) {
		this.fs = fs, this.fu = fu, this.history = 0, this.aSa(fo)
	}, this.aSa = function(fo) {
		this.aWa[this.aWR(this.fs, this.fu, fo)] = 2, this.fs += aWc[fo], this.fu += aWd[fo], this.fo = fo
	}, this.aWV = function(em) {
		return 0 === em ? this.fo : this.fo + (1 === em ? 3 : 1) & 3
	}, this.aWZ = function(em) {
		this.history = (3 * this.history + em) % this.aWX.length
	}
}

function aWG() {
	var aWg = 0,
		aWh = 0,
		aWi = null,
		z1 = 0;

	function aWj() {
		return z1 < aWi.length ? aWi[z1++] : 0
	}
	this.dv = function(aLM, a0v) {
		aWi = aLM, z1 = a0v + 1, aWg = 4294967295;
		for (var aC = aWh = 0; aC < 4; aC++) aWh = 256 * aWh + aWj()
	}, this.aWL = function(aWk, aC) {
		for (var hJ = aWk[aC], aWl = (aWg >>> 11) * hJ, aWl = aWh < aWl ? (aWg = aWl, aWk[aC] = hJ + (2048 - hJ >> 5), 0) : (aWh -= aWl, aWg -= aWl, aWk[aC] = hJ - (hJ >> 5), 1); aWg < 16777216;) aWg *= 256, aWh = 256 * aWh + aWj();
		return aWl
	}, this.aWH = function(g5) {
		for (var gD = 0, aC = 0; aC < g5; aC++) {
			var p6 = 0;
			for ((aWg = Math.floor(aWg / 2)) <= aWh && (aWh -= aWg, p6 = 1), gD = 2 * gD + p6; aWg < 16777216;) aWg *= 256, aWh = 256 * aWh + aWj()
		}
		return gD
	}, this.aWN = function(aWk, p7) {
		for (var hK = 0; this.aWL(aWk, p7 + hK);)
			if (30 < ++hK) return -1;
		return Math.pow(2, hK) + this.aWH(hK) - 1
	}
}

function dO() {
	this.z = new aWm, this.aWn = new aWo, this.wS = 0;
	var aWp = new Array(32);

	function aWs() {
		for (var fl = aWp.length, aC = 0; aC < fl; aC++) aWp[aC] = null
	}
	this.dv = function() {
		for (var aWq, aWr = document.body.firstChild; aWr;) aWq = aWr.nextSibling, !document.body.contains(aWr) || "DIV" !== aWr.tagName && "INPUT" !== aWr.tagName && "BUTTON" !== aWr.tagName || u.removeChild(document.body, aWr), aWr = aWq
	}, this.v = function(eU, a66, a8l) {
		void 0 === a66 && (a66 = this.wS), bi.e2 = !0, 0 === eU && (0 === ab.a61() ? eU = 5 : a1.a2.setState(13)), this.vH(), this.wS === eU && (a66 = aWp[eU].a66, aWp[eU] = null), this.wS = eU;
		var m4 = aWp[eU];
		if (!m4 || 4 === eU || 7 === eU || 8 === eU || 9 === eU || 10 === eU || 11 === eU || 13 === eU || 15 === eU || 18 === eU || 20 <= eU && eU <= 28 || 32 === eU || 33 === eU) {
			if (0 === eU) return void aWs();
			1 === eU ? m4 = new aWt : 2 === eU ? m4 = new aWu : 3 === eU ? m4 = new aWv : 4 === eU || 9 === eU || 10 === eU || 11 === eU || 13 === eU || 33 === eU ? m4 = a8l : 5 === eU ? m4 = new aWw : 6 === eU ? m4 = new aWx : 7 === eU ? m4 =
				new aWy(u.z.aWz) : 8 === eU ? m4 = a8l : 12 === eU ? m4 = new aX0 : 14 === eU ? m4 = new aX1 : 15 === eU ? m4 = new aWy(u.z.aX2) : 16 === eU ? m4 = new aX3 : 17 === eU ? m4 = new aX4 : 18 === eU ? m4 = new aX5 : 19 === eU ? m4 =
				new aX6 : 20 === eU ? m4 = new aX7 : 21 === eU ? m4 = new aX8 : 22 === eU ? m4 = new aX9 : 23 === eU ? m4 = new aXA : 24 === eU ? m4 = new aXB : 25 === eU ? m4 = new aXC : 26 === eU ? m4 = new aXD : 27 === eU ? m4 = new aXE :
				28 === eU ? m4 = new aXF : 29 === eU ? m4 = new aXG : 30 === eU ? m4 = new aXH : 31 === eU ? m4 = new aXI : 32 === eU && (m4 = new aXJ), m4.a66 = a66, aWp[eU] = m4
		}
		m4.show(a8l)
	}, this.a60 = function() {
		this.ib() && this.aXK(this.a65().a66)
	}, this.aXK = function(eU) {
		this.ib() && (aWp[eU] ? (this.vH(), bi.e2 = !0, this.wS = eU, aWp[eU].show()) : this.v(eU))
	}, this.vH = function() {
		this.ib() && aWp[this.wS].vH()
	}, this.y = function() {
		this.ib() && (aWp[this.wS].vH(), aWs(), this.wS = 0, a1.a2.setState(13))
	}, this.zq = function() {
		var m4;
		this.ib() && (m4 = aWp[this.wS]).zq && m4.zq()
	}, this.resize = function() {
		if (!this.ib()) return !1;
		aWp[this.wS].resize()
	}, this.hz = function(fs, fu) {
		var m4;
		this.ib() && (m4 = aWp[this.wS]).hz && m4.hz(fs, fu)
	}, this.a6O = function(fs, fu) {
		var m4;
		this.ib() && (m4 = aWp[this.wS]).a6O && m4.a6O(fs, fu)
	}, this.a6m = function() {
		var m4;
		this.ib() && (m4 = aWp[this.wS]).a6m && m4.a6m()
	}, this.a6R = function(mO, mP, deltaY) {
		var m4;
		this.ib() && (m4 = aWp[this.wS]).a6R && m4.a6R(mO, mP, deltaY)
	}, this.a6w = function(code) {
		var m4;
		return !!this.ib() && ((m4 = aWp[this.wS]).a6w && m4.a6w(code), !0)
	}, this.eq = function() {
		var m4;
		this.ib() && (m4 = aWp[this.wS]) && m4.eq && m4.eq()
	}, this.ib = function() {
		return 0 < this.wS
	}, this.a65 = function() {
		return aWp[this.wS]
	}, this.xS = function(eU) {
		return aWp[eU]
	}, this.aXL = function() {
		return aWp
	}, this.removeChild = function(p1, a8E) {
		try {
			p1.removeChild(a8E)
		} catch (e) {
			console.log("removeChild error " + e)
		}
	}
}

function aWy(data) {
	var aXM, aXN;

	function aXl(aMS, aXm) {
		if (aMS.u6 === bE.rs) return clearTimeout(aMS.aXn), 1;
		aMS.u9(bE.rs), clearTimeout(aMS.aXn), aMS.aXn = setTimeout(aXm, 1e3)
	}

	function aXQ(tj, xy) {
		if (!data.aXO) {
			if (data.aYG) {
				if (xy) return
			} else {
				if (!xy) return;
				if (data.a15 < 1e4) return
			}
			var aYN, y9 = new tT,
				aYL = xy && 1e5 <= data.a15,
				aYM = y9.tW(xy ? (aYL ? "⚠️ " : "") + L(319) : L(320)),
				aYP = (aYL && (aYM.style.color = "yellow"), xy ? y9.tX(L(321, [bD.pi.a95(data.a15, .01, 0)])) : ((aYN = new v4({
					value: data.aYO,
					eU: -1
				})).e.readOnly = !0, aYN.e.type = "password", y9.tg(aYN), y9.tg(new vU([new x(L(250), function(e) {
					return e.textContent === L(250) ? (e.textContent = L(251), aYN.e.type = "text") : (e.textContent = L(250), aYN.e.type = "password"), !0
				}).button, new x(L(247), function(e) {
					return bD.tp.a8C(aYN.e), bD.tp.zV(e), !0
				}).button]))), y9.tb(L(xy ? 320 : 322)).style.marginTop = "0.75em", new v4({
					value: "",
					eU: -1
				}, 0, 0)),
				aYR = (aYP.e.type = "email", aYP.e.autocomplete = "email", aYP.e.name = "email", aYP.e.inputMode = "email", aYP.e.spellcheck = !1, y9.tg(aYP), y9.tg(new vU([new x(L(323), function(e) {
					return b1.aXv.aYQ({
						action: 3,
						pe: aYP.e.value.trim().substring(0, 63)
					}), bD.tp.zV(e), !0
				}).button])), xy && y9.tX(L(324)), y9.tb(L(325)).style.marginTop = "0.75em", new v4({
					value: "",
					eU: -1
				}, 1));
			y9.tg(aYR), y9.tg(new vU([new x(L(326), function() {
				b1.aXv.aXw({
					action: 4,
					pm: "",
					value: Math.floor(+aYR.e.value)
				}), u.v(8, u.a65().a66, new wT(18))
			}).button])), tj.push(y9)
		}
	}
	this.show = function() {
		data.aXO && bL.aYj("account", data.pm), aXM.show(), this.resize()
	}, this.vH = function() {
		aXM.vH()
	}, this.resize = function() {
		aXM.resize(), aXN.resize()
	}, this.a6w = function(ev) {
		2 === ev && aXM.zi[0].u5()
	}, aXM = new zc(data.username, [new x("⬅️ " + L(50), function() {
		bL.clear(), u.a60()
	}), new x(data.aXO ? "🔄 " + L(213) : L(214), function() {
		u.v(8, data.aXO ? u.a65().a66 : void 0, new wT(25, {
			action: 0,
			pm: data.pm,
			wR: data.wR
		}))
	}, 0, 0, 1)]), aXN = new th(aXM.zh, function() {
		var tj = [];
		aXQ(tj, 1), tj.push(function() {
				var y9 = new tT;
				y9.tW(L(296)), data.aYG && (y9.tb("✅ " + L(297)).style.marginBottom = "0.75em");
				var a5c = data.aYH;
				a5c < 1 ? (y9.tb(L(298)), 0 === data.aYI ? y9.tX(L(299)) : 1 === data.aYI ? y9.tX(L(300)) : 2 === data.aYI ? y9.tX(L(301)) : 3 === data.aYI ? y9.tX(L(302)) : 4 === data.aYI ? y9.tX(L(303)) : 5 === data.aYI ? y9.tX(L(
					304)) : 6 === data.aYI ? y9.tX(L(305)) : y9.tX(L(306))) : (y9.tb(L(307)), a5c = a5c < 2 ? L(308) : a5c < 61 ? 2 === a5c ? L(309) : L(310, [a5c - 1]) : a5c < 84 ? 61 === a5c ? L(311) : L(312, [a5c - 60]) : a5c <
					255 ? 84 === a5c ? L(313) : L(314, [a5c - 83]) : L(315), y9.tX(a5c));
				{
					var tY, aXs;
					y9.tg(new vu), data.aXO && (tY = y9.tX(), y9.tg(new vU([new x(bm.a0F.yn(data.pm) ? L(166) : L(167), function(e) {
						return bm.a0F.a0S(data.pm) ? (e.textContent = L(166), aXs(1)) : (e.textContent = L(167), aXs(0)), !0
					}).button])), aXs = function(gD) {
						tY.textContent = gD ? L(316) : ""
					}, bm.a0F.yn(data.pm) && aXs(1), y9.tg(new vu))
				}
				var qM, v3 = new v4({
					value: data.username,
					eU: -1
				});
				v3.e.readOnly = !0, y9.tg(v3), y9.tg(new vU([new x(L(247), function(e) {
					return bD.tp.a8C(v3.e), bD.tp.zV(e), !0
				}).button])), data.aXO || y9.tX(L(317));
				(data.aYJ || data.aYK) && (y9.tg(new vu), y9.tX(L(318)), data.aYJ && ((qM = y9.tX("• Muted")).style.color = "orange", qM.style.marginTop = "0.5em"), data.aYK) && ((qM = y9.tX("• Redacted")).style.color = "orange", qM.style
					.marginTop = "0.5em");
				data.aXO && (y9.tg(new vu), y9.tb(b1.z.aXo("/wiki/reports"), "0.75em").style.marginBottom = "0.8em", function(y9) {
					function click(e, aMU) {
						return bs.aMV(data.pm, aMU) && (bD.tp.zV(e), pC[0].u9(1), pC[1].u9(1)), !0
					}
					var color = bs.aMT(data.pm) ? 1 : 0,
						pC = [];
					pC.push(new x(L(283), function(e) {
						return click(e, 1)
					}, color || bE.r2)), pC.push(new x(L(284), function(e) {
						return click(e, 0)
					}, color || bE.rH)), y9.tg(new vU([pC[0].button])), y9.tg(new vU([pC[1].button]))
				}(y9));
				return y9
			}()),
			function(tj) {
				var y9, v3, k, aXt, aMS, aXu;
				data.aXO && data.aY0 && ((y9 = new tT).tW(L(242)), y9.tX(L(236)), (v3 = new v4({
					value: data.aY0,
					eU: -1
				})).e.readOnly = !0, y9.tg(v3), k = !1, aXt = new x(L(243), function(e) {
					return k && b1.z.er(0) && (bD.tp.zV(e), aXu(), b1.aXv.aY1({
						action: 9,
						pm: data.pm
					})), !0
				}, 1), aMS = new x(L(234), function(e) {
					if (e.textContent === L(234)) {
						if (100 * data.aY0 < data.a15) return new aVB(L(244)), !0;
						k = !0, e.textContent = L(172), aXt.u9(0), aXt.button.style.color = bE.rg
					} else aXu();
					return !0
				}), y9.tg(new vU([aMS.button])), aXu = function() {
					k = !1, aMS.button.textContent = L(234), aXt.u9(1), aXt.button.style.color = bE.qa
				}, y9.tg(new vU([aXt.button])), y9.tX(L(245)), tj.push(y9))
			}(tj),
			function(tj) {
				var y9, tY, aIQ, aYT, aXt, aMS, aXu;
				data.aXO || ((y9 = new tT).tW(L(327)), (tY = y9.tX(data.aYS.length + " / 160")).style.textAlign = "center", aIQ = !0, (aYT = new zz(0, 1, function(e) {
					e = e.target.value.length;
					tY.textContent = e + " / 160", 160 < e ? aIQ && (aIQ = !1, aMS.u9(1)) : aIQ || (aIQ = !0, aMS.u9(0))
				})).e.rows = 6, aYT.e.style.fontSize = "1em", aYT.a06(data.aYS), y9.tg(aYT), 0 !== data.aYU ? (aMS = new x(L(328), function() {
					if (!aIQ) return !0;
					u.v(8, u.a65().a66, new wT(29, {
						action: 1,
						pe: aYT.a07().substring(0, 160)
					}))
				}, 0, 0, 1), y9.tg(new vU([aMS.button])), y9.tg(new vU([new x(1 === data.aYU ? L(329) : L(330), function() {
					u.v(8, u.a65().a66, new wT(29, {
						action: 0,
						pe: ""
					}))
				}, 0, 0, 1).button])), y9.tX(1 === data.aYU ? L(331, [data.aYV - 1]) : L(332, [data.aYV - 1])), y9.tX(L(333, [data.aYW]))) : (aXt = new x(L(243), function() {
					if (!aYT.e.readOnly) return !0;
					u.v(8, u.a65().a66, new wT(29, {
						action: 1,
						pe: aYT.a07().substring(0, 160)
					}))
				}, 1), aMS = new x(L(234), function(e) {
					if (e.textContent === L(234)) {
						if (!aIQ) return !0;
						e.textContent = L(172), aYT.e.readOnly = !0, aXt.u9(0), aXt.button.style.color = bE.rg
					} else aXu();
					return !0
				}), y9.tg(new vU([aMS.button])), y9.tX(L(333, [data.aYW])), aXu = function() {
					aMS.button.textContent = L(234), aYT.e.readOnly = !1, aXt.u9(1), aXt.button.style.color = bE.qa
				}, y9.tg(new vU([aXt.button]))), tj.push(y9))
			}(tj),
			function(tj) {
				var y9;
				data.aXO && 0 !== data.aYU && ((y9 = new tT).tW(L(334)), y9.tZ(data.aYS), y9.tg(new vU([new x(L(335, 0, "Report"), function(e) {
					return b1.z.er(0) && (bD.tp.zV(e), b1.aXv.aY1({
						action: 5,
						pm: data.pm
					})), !0
				}, 0, 0, 1).button])), tj.push(y9))
			}(tj), tj.push(function() {
				var y9 = new tT,
					aXp = (y9.tW(L(215)), y9.tb(b1.z.aXo("/wiki/gold"), "0.75em").style.marginBottom = "0.8em", [L(216), L(217), L(218), L(219), L(220), L(221), L(222), L(223), L(224), L(225), L(226), L(227), L(228), L(229)]),
					eT = data.aXq;
				return y9.tb(L(230) + bD.pi.a95(data.a15, .01, 2) + "<br>" + L(231) + (eT + 1) + " / " + data.a14 + "<br>" + L(232) + aXp[function(eT, a15) {
					if (eT < 10) return 0;
					if (eT < 30) return 1;
					if (eT < 60) return 2;
					if (3e4 <= (a15 = bO.gC(a15, 100))) return 3;
					if (12e3 <= a15) return 4;
					if (7e3 <= a15) return 5;
					if (3e3 <= a15) return 6;
					if (1e3 <= a15) return 7;
					if (500 <= a15) return 8;
					if (200 <= a15) return 9;
					if (70 <= a15) return 10;
					if (20 <= a15) return 11;
					if (3 <= a15) return 12;
					return 13
				}(eT, data.a15)]), y9
			}()), data.aXO && tj.push(function() {
				var y9 = new tT,
					v3 = (y9.tW(L(233)), y9.tb(b1.z.aXo("/wiki/transactions"), "0.75em").style.marginBottom = "0.8em", new v4({
						value: bm.buffer.data[147].value,
						eU: -1
					}, 1, void 0, function(e) {
						bm.s7.q9(147, aXs(e.target.value))
					})),
					aXt = (y9.tg(v3), new x(L(22), function(e) {
						var gD;
						return v3.e.readOnly && b1.z.er(0) && (gD = parseInt(bm.buffer.data[147].value, 10), u.aWn.send(gD, data.pm, function() {
							bD.tp.zV(e), aXu(), b1.aXv.aXw({
								action: 0,
								pm: data.pm,
								value: gD
							})
						})), !0
					}, 1)),
					aMS = new x(L(234), function(e) {
						return e.textContent === L(234) ? (e.textContent = L(172), v3.e.readOnly = !0, aXt.u9(0), aXt.button.style.color = bE.rg, bm.s7.q9(147, v3.e.value), aXs(bm.buffer.data[147].value)) : aXu(), !0
					}),
					tY = (y9.tg(new vU([aMS.button])), y9.tX()),
					aXs = function(gD) {
						return tY.innerHTML = u.z.aXx(gD, bm.buffer.data[105].value, data.pm), gD
					},
					aXu = function() {
						aMS.button.textContent = L(234), v3.e.readOnly = !1, aXt.u9(1), aXt.button.style.color = bE.qa
					};
				return aXs(bm.buffer.data[147].value), y9.tg(new vU([aXt.button])), y9
			}());
		tj.push(function() {
			var y9 = new tT,
				v3 = (y9.tW(L(246)), new v4({
					value: data.pm,
					eU: -1
				})),
				aXy = (v3.e.readOnly = !0, y9.tg(v3), y9.tg(new vU([new x(L(247), function(e) {
					return bD.tp.a8C(v3.e), bD.tp.zV(e), !0
				}).button])), y9.tg(new vu), new v4({
					value: data.pm,
					eU: -1
				}));
			return y9.tg(aXy), y9.tg(new vU([new x(L(248), function(e) {
				u.v(8, u.a65().a66, new wT(25, {
					action: 0,
					pm: aXy.e.value,
					wR: 0
				}))
			}).button])), y9
		}()), data.aXO || (tj.push(function() {
			var y9 = new tT,
				aY2 = (y9.tW(L(249)), new v4(bm.buffer.data[106])),
				customPasswordInput = (aY2.e.readOnly = !0, aY2.e.type = "password", y9.tg(aY2), y9.tg(new vU([new x(L(250), function(e) {
					return e.textContent === L(250) ? (e.textContent = L(251), aY2.e.type = "text") : (e.textContent = L(250), aY2.e.type = "password"), !0
				}).button, new x(L(247), function(e) {
					return bD.tp.a8C(aY2.e), bD.tp.zV(e), !0
				}).button])), new v4({
					value: "",
					eU: -1
				}));
			return customPasswordInput.e.placeholder = "Custom new password (optional)", y9.tg(customPasswordInput), y9.tg(new vU([new x(L(252), function() {
				__fx.passwordReset.setCustomPassword(customPasswordInput.e.value) && u.v(8, u.a65().a66, new wT(15))
			}).button])), y9.tW(L(253), "0.8em"), y9.tX(L(254)), y9.tX(L(255)), y9.tX(L(256)), y9
		}()), tj.push(function() {
			var y9 = new tT;
			return y9.tW(L(257)), y9.tg(new vU([new x(L(258), function() {
				u.v(6, u.a65().a66)
			}).button])), y9.tg(new vU([new x(L(259), function() {
				bm.s7.q9(105, ""), u.v(8, u.a65().a66, new wT(18))
			}).button])), y9.tg(new vU([new x(L(260) + bm.buffer.data[105].value, function() {
				u.v(4, 0, new w(L(261), L(262), !0, [new x("⬅️ " + L(50), function() {
					u.v(7, u.xS(7).a66)
				})]))
			}, bE.rH).button])), y9
		}()), tj.push(function() {
			function aY4(eU) {
				aY3[0].u9(0 === eU ? bE.qm : bE.qx), aY3[1].u9(0 === eU ? bE.qm : bE.rH), aY3[2].u9(eU === te.tf.length - 1 || eU < 5 ? bE.qm : bE.rH)
			}
			var te, aY3, y9 = new tT;
			y9.tW(L(267)), y9.tX(L(268)), bm.z.a0n();
			return aY3 = [new x(L(269), function() {
				var eU = Math.min(bm.buffer.data[117].value, te.tf.length - 1);
				eU < 1 || (eU = bm.z.a0s(eU)) && (bm.s7.q9(105, eU.pm), bm.s7.q9(106, eU.password), u.v(8, u.a65().a66, new wT(18)))
			}, bE.qm, 1), new x(L(265), function() {
				var eU = Math.min(bm.buffer.data[117].value, te.tf.length - 1);
				if (!(eU < 1)) {
					te.tf[eU].remove(), te.tf.splice(eU, 1);
					for (var aC = eU; aC < te.tf.length; aC++) te.tf[aC].name = "" + aC;
					bm.z.a0q(eU), eU = bm.buffer.data[117].value, te.tf[eU].textContent = te.tf[eU].textContent.replace("⚪", "🟢"), aY4(eU)
				}
			}, bE.qm, 1), new x(L(266), function() {
				var eU = Math.min(bm.buffer.data[117].value, te.tf.length - 1);
				if (eU !== te.tf.length - 1)
					if (aXl(aY3[2], function() {
							var fl = te.tf.length;
							aY4(Math.min(bm.buffer.data[117].value, fl - 1))
						})) {
						for (var aC = te.tf.length - 1; eU < aC; aC--) te.tf[aC].remove(), te.tf.splice(aC, 1), bm.z.a0q(aC);
						aY4(eU)
					}
			}, bE.qm, 1)], te = new zY(bm.buffer.data[117], aY4), __fx.savedAccounts.decorate(te.tf, bm.buffer.data[117].wB), aY4(0), te.tf[0].style.marginTop = "0.5em", y9.td(te), y9.tg(new vU([aY3[0].button])), y9.tg(new vU(
				[new x("✏️ Edit Label", function() {
					__fx.savedAccounts.edit(bm.buffer.data[117].value)
				}).button])), y9.tg(new vU([aY3[1].button])), y9.tg(new vU([aY3[2].button])), y9
		}()));
		return tj.push(function() {
				var y9 = new tT,
					pe = (y9.tW(L(279)), L(280, [(data.aY6 / 1e3).toFixed(3)]) + "<br>" + L(281, [data.aY7]));
				data.aY8 && (pe += "<br>" + L(282, [(data.aY9 / 1e3).toFixed(3)]));
				return y9.tb(pe), y9
			}()), tj.push(function() {
				var y9 = new tT,
					aXp = (y9.tW(L(273)), [L(274), L(275), L(276), L(277)]),
					eT = data.aY5;
				return y9.tb(L(278) + (data.a5L / 100).toFixed(2) + "<br>" + L(231) + (eT + 1) + " / " + data.a14 + "<br>" + L(232) + aXp[eT < 10 ? 0 : eT < 50 ? 1 : eT < 200 ? 2 : 3]), y9
			}()), tj.push(function() {
				var y9 = new tT;
				return y9.tW(L(270)), y9.tb(L(271) + bD.pi.a95(data.a11, .1, 1) + "<br>" + L(231) + (data.a12 + 1) + " / " + data.a14 + "<br>" + L(272) + data.a13), y9
			}()),
			function(tj) {
				var y9 = new tT,
					aYX = data.a18,
					aYY = (y9.tW(L(336)), y9.tb(L(337, [data.a16.length ? "[" + data.a16 + "]" : "-"])), y9.tb(L(338, [bD.pi.a95(aYX, .01, 2)])), y9.tb(L(339, [data.a1A + 1 + " / " + data.a14])), data.a1B),
					aYZ = (y9.tb(L(340, [bD.pi.a95(aYY, .1, 1)])), data.a1D);
				y9.tb(L(341, [aYZ])), y9.tb(L(342, [bD.pi.a95(aYY / Math.max(aYZ, 1), .1, 2)])), aYX = data.a19, y9.tW(L(343), "0.8em"), y9.tb(L(337, [data.a17.length ? "[" + data.a17 + "]" : "-"])), y9.tb(L(338, [bD.pi.a95(aYX, .01, 2)])),
					aYY = data.a1C, y9.tb(L(340, [bD.pi.a95(aYY, .1, 1)])), aYZ = data.a1E, y9.tb(L(341, [aYZ])), y9.tb(L(342, [bD.pi.a95(aYY / Math.max(aYZ, 1), .1, 2)])), y9.tb(b1.z.aXo("/wiki/clans"), "0.75em").style.marginTop = "0.8em",
					tj.push(y9)
			}(tj),
			function(tj) {
				var y9 = new tT;
				y9.tW(L(344)), y9.tb(L(278) + (data.aYa / 10).toFixed(1) + "<br>" + L(232) + (data.aYb.length ? L(345, [data.aYb]) : L(346))), data.aXO && y9.tg(new vU([new x(L(294), function(e) {
					return b1.z.er(0) && (bD.tp.zV(e), b1.aXv.aY1({
						action: 4,
						pm: data.pm
					})), !0
				}, 0, 0, 1).button]));
				y9.tb(b1.z.aXo("/wiki/clans"), "0.75em").style.marginTop = "0.8em", tj.push(y9)
			}(tj), tj.push(function() {
				var y9 = new tT;
				{
					var v3, aMS, aYF, tY, aXs, aXu;
					y9.tW(L(292)), y9.tb(L(293) + data.aYD + "<br>" + L(231) + (data.aYE + 1) + " / " + data.a14 + "<br>" + L(232) + br.eW(data.aYE)), data.aXO && ((v3 = new v4({
						value: bm.buffer.data[157].value,
						eU: -1
					}, 1, void 0, function(e) {
						bm.s7.q9(157, aXs(e.target.value))
					})).e.style.marginTop = "0.6em", y9.tg(v3), aMS = new x(L(234), function(e) {
						return e.textContent === L(234) ? (e.textContent = L(172), v3.e.readOnly = !0, aYF[0].u9(0), aYF[0].button.style.color = bE.rg, aXs(bm.buffer.data[157].value)) : aXu(), !0
					}), y9.tg(new vU([aMS.button])), aYF = [new x(L(294), function(e) {
						return v3.e.readOnly && b1.z.er(0) && (bD.tp.zV(e), aXu(), b1.aXv.aXw({
							action: 1,
							pm: data.pm,
							value: bO.j0(parseInt(bm.buffer.data[157].value, 10), 2, 3e4)
						})), !0
					}, 1)], tY = y9.tX(), aXs = function(gD) {
						return gD = bD.h7.a8i(gD, 2, 3e4), tY.textContent = L(295, [gD - 1, gD, bm.buffer.data[105].value]), gD
					}, y9.tg(new vU([aYF[0].button])), aXu = function() {
						aMS.button.textContent = L(234), v3.e.readOnly = !1, aYF[0].u9(1), aYF[0].button.style.color = bE.qa
					}, aXs(bm.buffer.data[157].value))
				}
				return y9
			}()),
			function(tj) {
				var y9, a8B;
				data.aXO && !data.aYc || (0 === a1.id || data.aXO || data.aYc) && ((y9 = new tT).tW("Patreon"), !data.aXO && data.aYd ? y9.tg(new vU([new x(L(250), function() {
					b1.aXv.aY1({
						action: 7,
						pm: data.pm
					}), data.aYd = 0, u.v(7)
				}).button])) : data.aYc ? (y9.tb(L(347, [(data.aYe / 100).toFixed(2)]) + "<br>" + L(348, [1 + data.aYf + " / " + data.aYg]) + "<br>" + L(349, [data.aYh ? L(350) : L(351)])), data.aXO || y9.tg(new vU([new x(L(352),
					function() {
						b1.aXv.aY1({
							action: 8,
							pm: data.pm
						}), data.aYc = 0, bm.s7.q9(160, 0), u.v(7)
					}).button]))) : (y9.tb(L(353), "0.75em").style.marginBottom = "0.3em", y9.tb("  • " + L(354), "0.75em").style.whiteSpace = "pre", y9.tb("  • " + L(355), "0.75em").style.whiteSpace = "pre", y9.tb("  • " + L(356),
						"0.75em").style.whiteSpace = "pre", y9.tb(L(357), "0.75em").style.marginTop = "1.0em", y9.tb(L(358), "0.75em").style.marginTop = "1.0em", y9.tb("<a href='" + bN.aYi +
						"' target='_blank'>patreon.com/c/territorial</a>", "0.75em").style.marginTop = "0.3em", a8B = "https://www.patreon.com/oauth2/authorize?state=" + data.pm +
					"&response_type=code&client_id=wWuOlDVZwn1sxSN9Wm4I9sJA3Ewfw7Zz4MjTMf9el2v3lviVkDwFtr92n7Tdlrhc&redirect_uri=https://" + b1.z.a5H() + "/", y9.tb(L(359), "0.75em").style.marginTop = "1.0em", y9.tb("<a href='" +
						a8B + "' target='_blank'>patreon.com/oauth2/...</a>", "0.75em").style.marginTop = "0.3em", data.aXO || (y9.tg(new vu), y9.tg(new vU([new x(L(251), function() {
						b1.aXv.aY1({
							action: 6,
							pm: data.pm
						}), data.aYd = 1, u.v(7)
					}).button])), y9.tb(L(360), "0.75em").style.marginTop = "0.75em")), tj.push(y9))
			}(tj), tj.push(function() {
				var y9 = new tT,
					aXp = (y9.tW(L(285)), [L(286), L(287), L(288), L(289), "Scout", L(290)]),
					eT = data.aYB;
				return y9.tb(L(291) + (data.aYC / 100).toFixed(2) + "<br>" + L(231) + (eT + 1) + " / " + data.a14 + "<br>" + L(232) + aXp[eT < 3 ? 0 : eT < 20 ? 1 : eT < 100 ? 2 : eT < 500 ? 3 : eT < 2e3 ? 4 : 5]), y9.tb(
					"<a href='https://territorial.fandom.com/wiki/Zombie_mode' target='_blank'>Unofficial Tutorial</a>", "0.75em").style.marginTop = "0.8em", y9
			}()),
			function(tj) {
				var y9, v3, aXy, aXt, aMS, aXu;
				data.aXO || ((y9 = new tT).tW(L(235)), y9.tX(L(236)), v3 = new v4({
					value: bm.buffer.data[184].value,
					eU: -1
				}, 1, void 0, function(e) {
					bm.s7.q9(184, e.target.value)
				}), y9.tg(v3), y9.tX(L(237)), aXy = new v4({
					value: bm.buffer.data[185].value,
					eU: -1
				}, 0, void 0, function(e) {
					bm.s7.q9(185, e.target.value)
				}), y9.tg(aXy), aXt = new x(L(238), function(e) {
					var send;
					return v3.e.readOnly && b1.z.er(0) && (send = function() {
						bD.tp.zV(e), aXu(), b1.aXv.aXw({
							action: 5,
							pm: bm.buffer.data[185].value,
							value: bO.j0(parseInt(bm.buffer.data[184].value, 10), 1, 1e9)
						})
					}, u.v(4, u.wS, new w(L(240), L(241), !1, [new x("⬅️ " + L(50), function() {
						u.a60()
					}), new x("✅ OK", function() {
						u.a60(), send()
					})]))), !0
				}, 1), aMS = new x(L(234), function(e) {
					if (e.textContent === L(234)) {
						var g5 = bJ.fC;
						if (g5.fD(aXy.e.value, 5) === g5.fD(data.pm, 5)) return new aVB(L(239)), !0;
						e.textContent = L(172), v3.e.readOnly = !0, aXy.e.readOnly = !0, aXt.u9(0), aXt.button.style.color = bE.rg, bm.s7.q9(184, v3.e.value)
					} else aXu();
					return !0
				}), y9.tg(new vU([aMS.button])), aXu = function() {
					aMS.button.textContent = L(234), v3.e.readOnly = !1, aXy.e.readOnly = !1, aXt.u9(1), aXt.button.style.color = bE.qa
				}, y9.tg(new vU([aXt.button])), tj.push(y9))
			}(tj),
			function(tj) {
				var y9, te, aY3, eU, aY4;
				data.aXO || bm.a0F.get().length && ((y9 = new tT).tW(L(263)), eU = 0, aY4 = function() {
					var aHy = bm.a0F.get().length;
					aY3[0].u9(eU === aHy ? bE.qm : bE.qx), aY3[1].u9(eU === aHy ? bE.qm : bE.rH), aY3[2].u9(eU === aHy || aHy - 1 <= eU || eU < 5 ? bE.qm : bE.rH)
				}, aY3 = [new x(L(264), function() {
					u.v(8, void 0, new wT(25, {
						action: 0,
						pm: bm.a0F.get()[eU],
						wR: 0
					}))
				}, bE.qm, 1), new x(L(265), function() {
					bm.a0F.a0U(eU), te.tf[eU].remove(), te.tf.splice(eU, 1);
					for (var aC = eU; aC < te.tf.length; aC++) te.tf[aC].name = "" + aC;
					bm.a0F.get().length && (eU = Math.max(eU - 1, 0), te.tf[eU].textContent = te.tf[eU].textContent.replace("⚪", "🟢")), aY4()
				}, bE.qm, 1), new x(L(266), function() {
					if (aXl(aY3[2], aY4)) {
						for (var ij = te.tf.length - 1; eU < ij; ij--) bm.a0F.a0U(ij), te.tf[ij].remove(), te.tf.splice(ij, 1);
						aY4()
					}
				}, bE.qm, 1)], aY4(), te = new zY(bm.a0F.a0R(), function(aC) {
					eU = aC, aY4()
				}), __fx.followedAccounts.decorate(te.tf, bm.a0F.get()), te.tf[0].style.marginTop = "0.5em", y9.td(te), y9.tg(new vU([aY3[0].button])), y9.tg(new vU([new x("✏️ Edit Nickname", function() {
					__fx.followedAccounts.edit(eU)
				}).button])), y9.tg(new vU([aY3[1].button])), y9.tg(new vU([aY3[2].button])), tj.push(y9))
			}(tj), aXQ(tj, 0), tj
	}())
}

function aX9() {
	var aYk, aYl, aYm, tj;

	function aYn() {
		aYp(), 2 !== aE.data.aIncomeType && (aE.data.aIncomeData = null), u.aXL()[19] = null, u.a60()
	}

	function aYp() {
		2 === aE.data.aIncomeType ? (bD.tw.a7Y(aYm.a07(), aE.data.aIncomeData, 255), bD.tw.max(aE.data.aIncomeData) || (aE.data.aIncomeType = 0)) : 1 !== aE.data.aIncomeType || aE.data.aIncomeValue || (aE.data.aIncomeType = 0)
	}
	this.show = function() {
		aYk.show(), this.resize()
	}, this.vH = function() {
		aYk.vH()
	}, this.resize = function() {
		aYk.resize(), aYl.resize()
	}, this.a6w = function(ev) {
		2 === ev && aYk.zi[0].u5()
	}, aYk = new zc(L(361), [new x("⬅️ " + L(50), aYn)]), aYl = new th(aYk.zh, (function(tj) {
		var y9 = new tT;
		y9.tW(L(362)), y9.td(new zY({
			wB: [L(363), L(364), L(365)],
			value: aE.data.aIncomeType
		}, function(eU) {
			aYp(), 2 !== eU || aE.data.aIncomeData || (aE.data.aIncomeData = new Uint8Array(aE.fi)), aE.data.aIncomeType = eU, u.v(22)
		})), tj.push(y9)
	}(tj = []), function(tj) {
		var y9;
		1 === aE.data.aIncomeType && ((y9 = new tT).tW("Value"), y9.tg(new v4({
			eU: -1,
			value: aE.data.aIncomeValue
		}, 1, 0, function(e) {
			var value = bO.j0(Math.floor(e.target.value), 0, 255);
			e.target.value = aE.data.aIncomeValue = value
		})), tj.push(y9))
	}(tj), function(tj) {
		var y9;
		2 === aE.data.aIncomeType && ((y9 = new tT).tW("Data"), (aYm = new zz(0, 1, 0, 1)).a06(bD.pi.a9B(aE.data.aIncomeData, 4)), y9.tg(aYm), tj.push(y9))
	}(tj), tj))
}

function aXC() {
	var aYk, aYl, aYm;

	function aYn() {
		aYp(), 3 !== aE.data.botDifficultyType || bD.tw.a7M(aE.data.botDifficultyData) || (aE.data.botDifficultyType = 0), 3 !== aE.data.botDifficultyType && (aE.data.botDifficultyData = null), u.aXL()[19] = null, u.a60()
	}

	function aYp() {
		3 === aE.data.botDifficultyType && bD.tw.a7Y(aYm.a07(), aE.data.botDifficultyData, aF.lK.length - 1)
	}

	function aYu(tj, eU) {
		var y9 = new tT,
			value = (y9.tW(eU < 0 ? L(77) : L(76) + " " + bj.a5C[eU % 9]), 0 <= eU && (y9.tb(L(368) + ": " + aE.data.teamPlayerCount[eU]).style.marginBottom = "1em"), eU < 0 ? aE.data.botDifficultyValue : aE.data.botDifficultyTeam[eU]);
		y9.td(new zY({
			wB: aF.lK,
			value: value
		}, function(ij) {
			eU < 0 ? aE.data.botDifficultyValue = ij : aE.data.botDifficultyTeam[eU] = ij
		})), tj.push(y9)
	}
	this.show = function() {
		aYk.show(), this.resize()
	}, this.vH = function() {
		aYk.vH()
	}, this.resize = function() {
		aYk.resize(), aYl.resize()
	}, this.a6w = function(ev) {
		2 === ev && aYk.zi[0].u5()
	}, aYk = new zc(L(77), [new x("⬅️ " + L(50), aYn)]), aYl = new th(aYk.zh, function() {
		var tj = [];
		if (function(tj) {
				var y9 = new tT,
					wB = (y9.tW(L(362)), [L(364), L(366), L(367), L(365)]),
					value = aE.data.botDifficultyType;
				0 === aE.data.gameMode && (value = Math.min(value, 2), wB.splice(2, 1));
				y9.td(new zY({
					wB: wB,
					value: value
				}, function(eU) {
					aYp(), aE.data.botDifficultyType = eU, 0 === aE.data.gameMode && 2 === eU && (aE.data.botDifficultyType = 3), 3 !== aE.data.botDifficultyType || aE.data.botDifficultyData || (aE.data.botDifficultyData =
						new Uint8Array(aE.fi)), 2 !== aE.data.botDifficultyType || aE.data.botDifficultyTeam || (aE.data.botDifficultyTeam = new Uint8Array(9)), u.v(25)
				})), tj.push(y9)
			}(tj), 0 === aE.data.botDifficultyType) aYu(tj, -1);
		else if (2 === aE.data.botDifficultyType)
			for (var aC = 0; aC < aE.data.teamPlayerCount.length; aC++) aE.data.teamPlayerCount[aC] && aYu(tj, aC);
		else 3 === aE.data.botDifficultyType && ! function(tj) {
			var y9 = new tT;
			y9.tW("Data"), (aYm = new zz(0, 1, 0, 1)).a06(bD.pi.a9B(aE.data.botDifficultyData, 8)), y9.tg(aYm), tj.push(y9)
		}(tj);
		return tj
	}())
}

function aYv(data) {
	var aXM, aYw, aYx, aYy, aYz, aZ0, aZ1, colors, aZ2, aZ3, aZ4 = 0,
		aZ5 = 0,
		aZ6 = !1,
		aZ7 = !1,
		aZ8 = [1, 5, 60, 240, 1440, 10080, 43200];

	function aZc(mO, mP) {
		! function(mO, mP) {
			return aYw < mO && mO < aYw + aYy && aYx < mP && mP < aYx + aYz
		}(aZ4 = mO, aZ5 = mP) ? (aZ6 && (bi.e2 = !0), aZ6 = !1) : (aZ6 = !0, bi.e2 = !0)
	}
	this.show = function() {
		aZ7 = bm.buffer.data[127].value, aXM.show(), this.resize()
	}, this.vH = function() {
		aXM.vH()
	}, this.resize = function() {
		aXM.resize();
		var ev = i.l,
			zp = aXM.zm(),
			aZH = ev * zp.zo,
			ev = ev * zp.vK;
		aZ0 = bD.tp.wp(.06), aZ1 = bD.tp.wp(.04), aYw = bD.tp.wp(.06), aYx = ev + aZ0, aYy = i.j - aYw - aZ1, aYz = aZH + ev - aYx - aZ1
	}, this.zq = function() {
		aXM.zq(),
			function() {
				var aC, aZE, hE, fs, g4, h = data.data,
					aZL = 1,
					aZM = .125,
					aZN = aZ7 ? 65536 : 0;
				for (aC = 0; aC < h.length; aC++)
					for (aZE = h[aC].aZE, hE = aZE.length, aZL = Math.max(hE, aZL), g4 = 0; g4 < hE; g4++) aZM = Math.max(aZE[g4], aZM), aZN = Math.min(aZE[g4], aZN);
				var oD = aYx + aYz,
					a2d = aYz / (aZM - aZN),
					a2c = 1 / (aZL - 1);
				for (zr.lineWidth = bf.a3g, aC = 0; aC < h.length; aC++) {
					for (aZE = h[aC].aZE, hE = aZE.length, fs = aYw, zr.beginPath(), zr.moveTo(fs + aYy, oD - a2d * (aZE[hE - 1] - aZN)), g4 = hE - 2; 0 <= g4; g4--) zr.lineTo(fs + a2c * g4 * aYy, oD - a2d * (aZE[g4] - aZN));
					zr.strokeStyle = colors[aC], zr.stroke()
				}(function(aZN, aZM, oD, a2d) {
					zr.font = bD.tp.vs(0, .25 * aYw), bD.tp.textBaseline(zr, 1), bD.tp.textAlign(zr, 2), zr.fillStyle = colors[0];
					for (var fs = .92 * aYw, aC = 0; aC < 3; aC++) {
						var gD = aZN + aC * (aZM - aZN) / 2;
						zr.fillText((gD / 1e3).toFixed(3), fs, oD - a2d * (gD - aZN))
					}
				})(aZN, aZM, oD, a2d),
				function(aZL) {
					var fu = aYx + aYz + .15 * aZ1;
					zr.font = bD.tp.vs(0, Math.min(.4 * aZ1, .028 * i.j)), bD.tp.textBaseline(zr, 0), bD.tp.textAlign(zr, 2), zr.fillStyle = colors[0], zr.fillText(bD.a7C.a83(aZ2), aYw + aYy, fu), bD.tp.textAlign(zr, 0), zr.fillText(bD.a7C.a83(
						new Date(aZ3.getTime() - 6e4 * (aZL - 1) * aZ8[data.aZD])), aYw, fu)
				}(aZL),
				function(aZL, aZN, aZM) {
					if (aZ6 && !(aZL < 2)) {
						for (var aEa, eU = (aZ4 - aYw) / aYy * (aZL - 1), aZQ = Math.floor(eU), aZR = Math.floor(1 + eU), aZS = eU - aZQ, aZT = 1e5, aZU = -1, aZV = -1, aZW = aZM - (aZM - aZN) * (aZ5 - aYx) / aYz, h = data.data, aC = 0; aC < h
							.length; aC++) {
							var aIb, aZE = h[aC].aZE;
							aZE.length <= aZR || (aZE = aZE[aZQ] + aZS * (aZE[aZR] - aZE[aZQ]), (aIb = Math.abs(aZW - aZE)) < aZT && (aZT = aIb, aZU = aC, aZV = aZE))
						} - 1 !== aZU && (aZM = aYx + aYz - (aZV - aZN) / (aZM - aZN) * aYz, zr.lineWidth = .5 * bf.a3g, zr.strokeStyle = colors[aZU], zr.beginPath(), zr.moveTo(aYw, aZM), zr.lineTo(aZ4, aZM), zr.lineTo(aZ4, aYx + aYz), zr
							.stroke(), zr.beginPath(), zr.arc(aZ4, aZM, .1 * aYw, 0, 2 * Math.PI), zr.fillStyle = colors[aZU], zr.fill(), aZN = aYx + aYz + .15 * aZ1, bD.tp.textAlign(zr, 1), aEa = aZL - 2 < eU ? (aEa = aZ3.getTime() - 6e4 *
								aZ8[data.aZD], new Date(aEa + (eU - (aZL - 2)) * (aZ2.getTime() - aEa))) : new Date(aZ3.getTime() - 6e4 * (aZL - eU - 1) * aZ8[data.aZD]), aZL = bD.a7C.a83(aEa), eU = bD.tp.measureText(aZL), aEa = bO.j0(aZ4,
								aYw + .5 * eU, aYw + aYy - .5 * eU), zr.fillStyle = bD.color.qS(70, 50, 20), zr.fillRect(aEa - .52 * eU, aYx + aYz, 1.04 * eU, .55 * aZ1), zr.fillStyle = colors[0], zr.fillText(aZL, aEa, aZN), zr.font = bD.tp
							.vs(0, .25 * aYw), bD.tp.textBaseline(zr, 1), bD.tp.textAlign(zr, 2), aEa = .92 * aYw, aZL = (aZV / 1e3).toFixed(3), eU = bD.tp.measureText(aZL), aZN = aEa - 1.04 * eU, zr.fillStyle = bD.color.qS(70, 50, 20), zr
							.fillRect(aZN, aZM - .1625 * aYw, aYw - aZN, .275 * aYw), zr.fillStyle = colors[aZU], zr.fillText(aZL, aEa, aZM))
					}
				}(aZL, aZN, aZM)
			}(), zr.lineWidth = bf.a3g, zr.strokeStyle = bE.qa, zr.beginPath(), zr.moveTo(aYw, aYx), zr.lineTo(aYw, aYx + aYz), zr.lineTo(aYw + aYy, aYx + aYz), zr.stroke();
		var aC, fontSize = .5 * aZ0,
			h = (zr.font = bD.tp.vs(0, fontSize), bD.tp.textBaseline(zr, 1), bD.tp.textAlign(zr, 0), data.data),
			fl = h.length,
			fu = aYx - .5 * aZ0,
			pe = "";
		for (aC = 0; aC < fl; aC++) pe += h[aC].name + "  ";
		pe = pe.trim();
		var aZZ = bD.tp.measureText(pe),
			fs = .5 * (i.j - aZZ);
		for (aZZ > i.j && (fs = 0, zr.font = bD.tp.vs(0, i.j / aZZ * fontSize)), aC = 0; aC < fl; aC++) zr.fillStyle = colors[aC], zr.fillText(h[aC].name, fs, fu), fs += bD.tp.measureText(h[aC].name + "  ")
	}, this.hz = function(mO, mP) {
		aZc(mO, mP)
	}, this.a6O = function(mO, mP) {
		aZc(mO, mP)
	}, this.a6w = function(ev) {
		2 === ev && aXM.zi[0].u5()
	};
	var aC, em, a81, ij, fo = data.data,
		fl = fo.length,
		max = 1;
	for (aC = 0; aC < fl; aC++) max = Math.max(max, fo[aC].aZE.length);
	for (aC = 0; aC < fl; aC++)
		for (; fo[aC].aZE.length < max;) fo[aC].aZE.unshift(0);
	em = new Date, a81 = 6e4 * em.getTimezoneOffset(), ij = em.getTime() - a81, aZ2 = new Date(ij), 6 === data.aZD ? function(em, a81) {
		var aZG = em.getUTCFullYear(),
			em = em.getUTCMonth() + 1;
		aZ3 = em < 12 ? new Date(Date.UTC(aZG, em) - a81) : new Date(Date.UTC(aZG + 1, 0) - a81)
	}(em, a81) : (a81 = 6e4 * aZ8[data.aZD], aZ3 = data.aZD <= 4 ? new Date(ij + a81 - em.getTime() % a81) : new Date(ij + a81 - (em.getTime() + 2592e5) % a81)), ij = bD.color, colors = [bE.qa, ij.qS(255, 0, 0), ij.qS(0, 200, 0), ij.qS(80, 80,
		255), ij.qS(255, 255, 0), ij.qS(255, 0, 255), ij.qS(0, 255, 255), ij.qS(255, 140, 0), ij.qS(128, 128, 128), ij.qS(0, 255, 140)], aXM = new zc(L(369) + ", " + ["M1", "M5", "H1", "H4", "D1", "W1", "MN"][data.aZD] + ", " + bD.a7C.a80(aZ2), [
		new x("⬅️ " + L(50), function() {
			u.v(1)
		}), new x(L(370), function() {
			u.v(14)
		})
	], !1)
}

function aX1() {
	var aXM, aXN, tj, aZd = -1;
	this.show = function() {
		aXM.show(), this.resize(), aZd = bm.buffer.data[125].value
	}, this.vH = function() {
		aXM.vH()
	}, this.resize = function() {
		aXM.resize(), aXN.resize()
	}, this.a6w = function(ev) {
		2 === ev && aXM.zi[0].u5()
	}, aXM = new zc(L(371), [new x("⬅️ " + L(50), function() {
		aZd !== bm.buffer.data[125].value ? u.z.aZe() : u.aXK(13)
	})]), aXN = new th(aXM.zh, ((tj = []).push(function() {
		var y9 = new tT,
			aMS = (y9.tW(L(372)), y9.tX(L(373)), new x(L(374), function() {
				bm.s7.q9(130, 0), u.z.aZe()
			}, 0, 0, 1)),
			v3 = new v4(bm.buffer.data[126], 0, function() {
				aMS.button.click()
			});
		return y9.tg(v3), v3.e.placeholder = "a,b,c", v3.e.style.marginTop = "0.5em", y9.tg(new vU([aMS.button])), y9
	}()), tj.push(function() {
		var y9 = new tT,
			aMS = new x(L(374), function() {
				bm.s7.q9(130, 1), u.z.aZe()
			}, 0, 0, 1),
			aZj = new v4(bm.buffer.data[129], 1, function() {
				aZj.e.focus()
			}),
			aZk = new v4(bm.buffer.data[128], 1, function() {
				aMS.button.click()
			});
		return y9.tW(L(375)), y9.tg(aZk), aZk.e.style.marginBottom = "0.5em", y9.tW(L(376)), y9.tg(aZj), y9.tg(new vU([aMS.button])), y9
	}()), tj.push(function() {
		var y9 = new tT;
		return y9.tW(L(377)), bm.buffer.data[125].wB = ["M1", "M5", "H1", "H4", "D1", "W1", "MN"], y9.td(new zY(bm.buffer.data[125])), y9
	}()), tj.push(function() {
		var y9 = new tT;
		return y9.tW(L(378)), y9.tg(new vQ(bm.buffer.data[127], L(379))), y9
	}()), tj))
}

function aX0() {
	var aXM, aZl, aYy, aZm, aZn, aZo, colors = [0, 0, 0],
		aZp = -1;

	function aZs(aC) {
		var aZt = aZl.fu + aC * (bf.gap + aZo),
			fxSmooth = (zr.fillStyle = "rgb(" + (0 === aC ? 150 : 2 === aC ? 30 : 0) + "," + (1 === aC ? 130 : 2 === aC ? 30 : 0) + "," + (2 === aC ? 220 : 0) + ")", __fx.utils.clipRounded(zr, aZm, aZt, aZn, aZo));
		zr.fillRect(aZm, aZt, colors[aC] * aZn, aZo), fxSmooth && zr.restore(), zr.strokeStyle = bE.qa, fxSmooth ? __fx.utils.strokeRounded(zr, aZm, aZt, aZn, aZo, zr.lineWidth) : zr.strokeRect(aZm, aZt, aZn, aZo), zr.fillStyle = bE.qa, zr.font = bD
			.tp.vs(0, .32 * aZo), bD.tp.textBaseline(zr, 1), bD.tp.textAlign(zr, 0), zr.fillText(L(0 === aC ? 382 : 1 === aC ? 383 : 384) + aZq(aC), aZm + bf.gap, aZt + .53 * aZo)
	}

	function aZq(aC, aZu) {
		return aZu = aZu || 256, bO.j0(Math.floor(aZu * colors[aC]), 0, aZu - 1)
	}

	function a6s(mO, mP) {
		return !(mO < aZm || mP < aZl.fu || mO > aZl.fs + aZl.j || mP > aZl.fu + aZl.k)
	}
	this.show = function() {
		var gD = bm.buffer.data[121].value;
		colors[0] = (gD >> 12) / 63, colors[1] = (gD >> 6 & 63) / 63, colors[2] = (63 & gD) / 63, aXM.show(), this.resize()
	}, this.vH = function() {
		bm.s7.q9(121, (aZq(0, 64) << 12) + (aZq(1, 64) << 6) + aZq(2, 64)), aXM.vH()
	}, this.resize = function() {
		aXM.resize(), aZl.resize();
		var ev = i.l,
			zp = aXM.zm(),
			aZr = (aZl.fu = Math.max(aZl.fu, ev * zp.vK + bf.gap), ev * zp.zo - 2 * bf.gap);
		aZl.k = Math.min(aZl.k, aZr), aZl.j = 2 * aZl.k, aZl.fu = ev * zp.vK + .5 * (ev * zp.zo - aZl.k), aZl.fs = .5 * (i.j - aZl.j), aYy = .25 * aZl.j, aZm = aZl.fs + aYy + bf.gap, aZn = aZl.j - aYy - bf.gap, aZo = (aZl.k - 2 * bf.gap) / 3
	}, this.zq = function() {
		aXM.zq(), zr.lineWidth = bf.a3g;
		var eT = aZq(0),
			wo = aZq(1),
			g5 = aZq(2),
			fxSmooth = (zr.fillStyle = "rgb(" + eT + "," + wo + "," + g5 + ")", __fx.utils.clipRounded(zr, aZl.fs, aZl.fu, aYy, aZl.k));
		zr.fillRect(aZl.fs, aZl.fu, aYy, aZl.k), fxSmooth && zr.restore(), zr.strokeStyle = bE.qa, fxSmooth ? __fx.utils.strokeRounded(zr, aZl.fs, aZl.fu, aYy, aZl.k, zr.lineWidth) : zr.strokeRect(aZl.fs, aZl.fu, aYy, aZl.k), zr.fillStyle = eT +
			wo + g5 < 306 && wo < 150 ? bE.qa : bE.qR, bD.tp.textBaseline(zr, 1), bD.tp.textAlign(zr, 1), zr.font = bD.tp.vs(0, .1 * aZl.k), zr.rotate(-Math.PI / 2), zr.fillText(L(381), -aZl.fu - .5 * aZl.k, aZl.fs + .5 * aYy), zr.setTransform(1,
				0, 0, 1, 0, 0), aZs(0), aZs(1), aZs(2)
	}, this.hz = function(mO, mP) {
		a6s(mO, mP) && (aZp = bO.j0(Math.floor((mP - aZl.fu) / (aZo + .75 * bf.gap)), 0, 2), colors[aZp] = bO.j0((mO - aZm) / aZn, 0, 1), bi.e2 = !0)
	}, this.a6O = function(mO) {
		-1 !== aZp && (colors[aZp] = bO.j0((mO - aZm) / aZn, 0, 1), bi.e2 = !0)
	}, this.a6R = function(mO, mP, deltaY) {
		a6s(mO, mP) && (mO = bO.j0(Math.floor((mP - aZl.fu) / (aZo + .75 * bf.gap)), 0, 2), colors[mO] = bO.j0(colors[mO] + (1 - 2 * (0 < deltaY)) / 256, 0, 1), bi.e2 = !0)
	}, this.a6m = function() {
		0 <= aZp && (aZp = -1, bi.e2 = !0)
	}, this.a6w = function(ev) {
		2 === ev && aXM.zi[0].u5()
	}, aXM = new zc(L(380), [new x("⬅️ " + L(50), function() {
		u.z.aIW()
	})], !1), aZl = new us([.5, .25], [.5, .5], 1)
}

function aX8() {
	var aYk, aYl, aYm, pC;

	function aYn() {
		aYp(), u.aXL()[19] = null, u.a60()
	}

	function aZv() {
		aYp(), u.v(21)
	}

	function aYp() {
		1 === aE.data.gameMode ? aE.a9U.a9a() : 0 === aE.data.gameMode && 1 === aE.data.colorsType && bD.tw.a7Y(aYm.a07(), aE.data.colorsData, 262143)
	}
	this.show = function() {
		aYk.show(), this.resize()
	}, this.vH = function() {
		aYk.vH()
	}, this.resize = function() {
		aYk.resize(), aYl.resize()
	}, this.a6w = function(ev) {
		2 === ev && aYk.zi[0].u5()
	}, pC = [new x("⬅️ " + L(50), aYn)], 1 === aE.data.gameMode && pC.push(new x(L(385), aZv, 1, 1)), aYk = new zc(L(386), pC), aYl = new th(aYk.zh, (pC = [], 0 === aE.data.gameMode ? (function(tj) {
		var y9 = new tT;
		y9.tW(L(362)), y9.td(new zY({
			wB: [L(387), L(365)],
			value: aE.data.colorsType
		}, function(eU) {
			aYp(), aE.data.colorsType = eU, 1 !== aE.data.colorsType || aE.data.colorsData && aE.data.colorsData.length === aE.fi || (aE.data.colorsData = new Uint32Array(aE.fi)), u.v(21)
		})), tj.push(y9)
	}(pC), 1 === aE.data.colorsType && function(tj) {
		var y9 = new tT;
		y9.tW("Data"), (aYm = new zz(0, 1, 0, 1)).a06(bD.pi.a9B(aE.data.colorsData, 1)), y9.tg(aYm), tj.push(y9)
	}(pC)) : (aE.a9U.a9a(), pC.push(function() {
		var y9 = new tT;
		y9.tW(L(368));
		for (var aC = 0; aC < bj.a5C.length; aC++) {
			var ij = (aC + 1) % bj.a5C.length,
				e = y9.tb((0 == ij ? "" : "Team ") + bj.a5C[ij]);
			aC && (e.style.marginTop = "0.5em"), y9.tg(new v4({
				eU: -1,
				value: aE.data.teamPlayerCount[ij]
			}, 1, 0, function(e) {
				aYk.zi[1].u9(0);
				var playerCount = bO.j0(Math.floor(e.target.value), 0, 512);
				e.target.value = playerCount, aE.data.teamPlayerCount[e.target.aZy] = playerCount
			})).e.aZy = ij
		}
		return y9
	}()), function(tj) {
		for (var y9 = new tT, wB = (y9.tW(L(388)), []), aC = 0; aC < bj.a5C.length; aC++) {
			var ij = (aC + 1) % bj.a5C.length;
			wB.push(bj.a5C[ij])
		}
		aE.data.colorsData || (aE.data.colorsData = new Uint32Array(1));
		y9.td(new zY({
			wB: wB,
			value: (aE.data.colorsData[0] % 16 + bj.a5C.length - 1) % bj.a5C.length
		}, function(eU) {
			var eU = (eU + 1) % bj.a5C.length,
				aZz = bj.aa0[eU],
				aZz = (aZz[0] >> 2 << 12) + (aZz[1] >> 2 << 6) + (aZz[2] >> 2);
			aE.data.colorsData[0] = aZz - (15 & aZz) + eU
		})), tj.push(y9)
	}(pC)), pC))
}

function wT(id, a8l, aa1) {
	var aXM, aa2;

	function aa7() {
		aa2.tk.innerHTML += "<br>" + L(391)
	}

	function aaG() {
		var g5 = 1;
		u.v(4, 1, new w(L(392), L(393), !1, [new x("🔄 Reload", function() {
			g5 && (setTimeout(function() {
				u.v(1)
			}, 5e3), a1.a2.a3()), g5 = 0
		}, bE.qx)]))
	}

	function aa6() {
		bG.a8(90), bG.a9(30, Math.floor(bO.pow(30) * Math.random())), bG.a9(30, Math.floor(bO.pow(30) * Math.random())), bG.a9(30, Math.floor(bO.pow(30) * Math.random())), bK.dv(bG.aD), bm.s7.q9(110, __fx.passwordReset.getCustomPassword() || bI.fC
			.wU(bI.fC.wV(15))), b1.aXv.aaI()
	}
	this.aa3 = !0, this.aa4 = id, this.show = function() {
		aXM.show(), this.resize(), 15 === id ? (b1.z.aa5(id) ? aa6 : aa7)() : 16 === id ? b1.z.aa5(id) ? b1.es.et(2) : aa7() : 17 === id ? b1.z.aa5(id) ? b1.es.et(3) : aa7() : 18 === id ? (b1.z.close(0, 3253), b1.z.aNS(0, id, 0), aa7()) : 21 ===
			id ? b1.z.aa5(id) ? b1.aa8.aa9(a8l.wj, a8l.wk, a8l.wl) : aa7() : 22 === id ? b1.z.aa5(id) ? b1.aa8.aaA(a8l.wj, a8l.aaB, a8l.aaC) : aa7() : 23 === id ? b1.z.aa5(id) ? b1.aa8.aaD(a8l.aZD, a8l.a5a) : aa7() : 24 === id ? b1.z.aa5(id) ? b1
			.aa8.aaE(a8l.aZD, a8l.wk, a8l.wl) : aa7() : 25 === id ? b1.z.aa5(id) ? b1.aXv.aY1(a8l) : aa7() : 28 === id ? b1.z.aa5(id) ? b1.aa8.aaF(a8l.wj, a8l.aaB, a8l.aaC) : aa7() : 29 === id ? b1.z.aa5(id) ? b1.aXv.aYQ(a8l) : aa7() : 30 ===
			id && (b1.z.aa5(id) ? bA.aIR() || aaG() : aa7())
	}, this.aaH = function() {
		15 === id ? aa6() : 16 === id ? b1.es.et(2) : 17 === id ? b1.es.et(3) : 18 === id ? u.v(8, this.a66, new wT(16)) : 21 === id ? b1.aa8.aa9(a8l.wj, a8l.wk, a8l.wl) : 22 === id ? b1.aa8.aaA(a8l.wj, a8l.aaB, a8l.aaC) : 23 === id ? b1.aa8.aaD(
			a8l.aZD, a8l.a5a) : 24 === id ? b1.aa8.aaE(a8l.aZD, a8l.wk, a8l.wl) : 25 === id ? b1.aXv.aY1(a8l) : 28 === id ? b1.aa8.aaF(a8l.wj, a8l.aaB, a8l.aaC) : 29 === id ? b1.aXv.aYQ(a8l) : 30 === id ? bA.aIR() || aaG() : 1e3 === id && (
			this.aa4 = id = 25, b1.aXv.aY1(a8l))
	}, this.aIV = function(code, c3, data) {
		!c3 && code !== id || (15 === code || 16 === code ? u.v(7, this.a66) : 17 === code ? (b1.z.close(0, 3252), bm.z.a0q(0), bm.buffer.data[117].wB && 0 < bm.buffer.data[117].wB.length && (c3 = bm.z.a0s(0)) ? (bm.s7.q9(105, c3.pm), bm.s7.q9(
			106, c3.password), u.v(8, this.a66, new wT(16))) : (bm.s7.q9(105, ""), u.z.aIW())) : 21 === code ? u.v(10, this.a66, new aGr(data)) : 23 === code ? u.v(13, this.a66, new aYv({
			data: data,
			aZD: a8l.aZD
		})) : 25 === code ? (u.z.aX2.pm = a8l.pm, bm.a0F.nY(a8l.pm), u.v(15, this.a66)) : 30 === code && (data ? u.v(1) : aaG()))
	}, this.vH = function() {
		aXM.vH()
	}, this.resize = function() {
		aXM.resize(), aa2.resize()
	}, this.a6w = function(ev) {
		2 === ev && aXM.zi[0].u5()
	}, aXM = new zc(L(389), [new x("⬅️ " + L(50), function() {
		aa1 ? u.v(29) : u.z.aIW()
	})]), aa2 = new vT(aXM.zh, L(390))
}

function aX6() {
	var aYk, aYl, aaO, tj, aaJ = 0;

	function aaM() {
		var hE;
		1 === aE.data.gameMode ? (aE.data.teamPlayerCount || (aE.data.teamPlayerCount = new Uint16Array([0, 1, 1, 0, 0, 0, 0, 0, 0]), aE.a9U.a9a()), hE = bD.tw.a7S(aE.data.teamPlayerCount, 0), aE.data.numberTeams = hE) : (2 === aE.data
			.botDifficultyType && (aE.data.botDifficultyType = 0), 1 === aE.data.spawningType && (aE.data.spawningType = 0))
	}

	function aYn() {
		1 !== aE.data.gameMode && (aE.data.teamPlayerCount = null), aaP(), aE.data.canvas = null, u.v(5, 5)
	}

	function aaP() {
		bC.t3.dv(), bm.s7.q9(156, bC.a9l.a4A())
	}

	function aaK() {
		var aaO;
		aaJ || (aaO = bV.a9w(aE.data), 2 === aE.data.mapType || bV.aLK.aNz(aaO) ? (aE.data.isReplay = 0, aaP(), aE.a9U.a9y(), ab.aNd(), aE.a9U.a9v(), aE.data.canvas = 2 === aE.data.mapType ? bV.a2m : null, aE.a9Y(), aE.a9W = 1) : (aaJ = 1, bV.aLK
			.aVA(aaO, function(aNz) {
				aaJ = 0, aNz && 19 === u.wS && aaK()
			})))
	}

	function aab() {
		aaM();
		for (var h = [aaS(), aaT(), aaU()], aC = 3; aC < 6; aC++) u.removeChild(aYl.tk, aYl.tl[aC].tV), aYl.tl[aC] = h[aC - 3], aYl.tk.appendChild(aYl.tl[aC].tV);
		aYl.resize()
	}

	function aaS() {
		var aac, y9 = new tT;
		return y9.tW(L(386)), aac = 0 === aE.data.gameMode ? [L(387), L(365)][aE.data.colorsType] : aE.data.numberTeams + " Team" + (1 === aE.data.numberTeams ? "" : "s"), y9.tb(aac), y9.tg(new vU([new x(L(397), function() {
			u.v(21)
		}).button])), y9
	}

	function aaT() {
		var y9 = new tT,
			h = (y9.tW(L(77)), [L(364) + ": " + aF.lK[aE.data.botDifficultyValue], L(366), L(367), L(365)]);
		return y9.tb(h[aE.data.botDifficultyType]), y9.tg(new vU([new x(L(397), function() {
			u.v(25)
		}).button])), y9
	}

	function aaU() {
		var y9 = new tT,
			h = (y9.tW("Spawning"), [L(387), L(399), L(365)]);
		return y9.tb(h[aE.data.spawningType]), y9.tg(new vU([new x(L(397), function() {
			u.v(24)
		}).button])), y9
	}
	this.show = function() {
		aYk.show(), this.resize(), aYk.zh.scrollTop = u.z.wL[0]
	}, this.vH = function() {
		u.z.wL[0] = aYk.zh.scrollTop, aYk.vH()
	}, this.resize = function() {
		aYk.resize(), aYl.resize()
	}, this.a6w = function(ev) {
		2 === ev && aYk.zi[0].u5()
	}, aYk = new zc("🔧 " + L(394), [new x("⬅️ " + L(50), aYn), new x(L(395), aaK)]), aaM(), aE.data.canvas || (2 === aE.data.mapType ? aE.data.canvas = bV.a2m : 1 === aE.data.mapType ? (aaO = bV.a9w(aE.data), bV.aLK.aNz(aaO) ? aE.data.canvas =
		bV.aTQ(aaO, 0).a2m : bV.aLK.aVA(aaO, function(aNz) {
			aNz && 19 === u.wS && 1 === aE.data.mapType && bV.a9w(aE.data) === aaO && u.v(19)
		})) : (aE.data.mapType = 0, aE.data.passableWater = aE.data.passableMountains = 1, aE.data.canvas = bV.aTQ(bV.a9w(aE.data), aE.data.mapSeed).a2m)), aYl = new th(aYk.zh, (function(tj) {
		var y9 = new tT,
			a7i = (y9.tW(L(396)), aE.data.canvas || document.createElement("canvas"));
		a7i.style.width = "100%", y9.tg({
			e: a7i
		}), y9.tg(new vU([new x(L(397), function() {
			u.v(20)
		}).button])), tj.push(y9)
	}(tj = []), function(tj) {
		var y9 = new tT;
		y9.tW(L(368)), y9.tg(new v4({
			eU: -1,
			value: aE.data.playerCount
		}, 1, 0, function(e) {
			var playerCount = bO.j0(Math.floor(e.target.value), 1, 512);
			e.target.value = aE.data.playerCount = playerCount, 1 === aE.data.gameMode && (e = bD.tw.a7S(aE.data.teamPlayerCount, 0), aE.a9U.a9a(), bD.tw.a7S(aE.data.teamPlayerCount, 0) !== e) && aab()
		})), tj.push(y9)
	}(tj), function(tj) {
		var y9 = new tT;
		y9.tW(L(398)), y9.td(new zY({
			wB: ["Battle Royale", "Teams"],
			value: aE.data.gameMode
		}, function(eU) {
			aE.data.gameMode !== eU && (1 === (aE.data.gameMode = eU) && (aE.data.colorsData || (aE.data.colorsData = new Uint32Array(1)), aE.data.colorsData[0] = 258049), aab())
		})), tj.push(y9)
	}(tj), tj.push(aaS()), tj.push(aaT()), tj.push(aaU()), function(tj) {
		var y9 = new tT,
			h = (y9.tW(L(400)), [L(401), L(402), L(365)]);
		y9.tb(h[aE.data.playerNamesType]), y9.tg(new vU([new x(L(397), function() {
			u.v(23)
		}).button])), tj.push(y9)
	}(tj), function(tj) {
		var y9 = new tT,
			h = (y9.tW(L(361)), [L(363), L(364) + ": " + aE.data.aIncomeValue, L(365)]);
		y9.tb(h[aE.data.aIncomeType]), y9.tg(new vU([new x(L(397), function() {
			u.v(22)
		}).button])), tj.push(y9)
	}(tj), function(tj) {
		var y9 = new tT,
			h = (y9.tW(L(403)), [L(363), L(364) + ": " + aE.data.tIncomeValue, L(365)]);
		y9.tb(h[aE.data.tIncomeType]), y9.tg(new vU([new x(L(397), function() {
			u.v(26)
		}).button])), tj.push(y9)
	}(tj), function(tj) {
		var y9 = new tT,
			h = (y9.tW(L(404)), [L(363), L(364) + ": " + aE.data.iIncomeValue, L(365)]);
		y9.tb(h[aE.data.iIncomeType]), y9.tg(new vU([new x(L(397), function() {
			u.v(27)
		}).button])), tj.push(y9)
	}(tj), function(tj) {
		var y9 = new tT,
			h = (y9.tW(L(405)), [L(363), L(364) + ": " + aE.data.sResourcesValue, L(365)]);
		y9.tb(h[aE.data.sResourcesType]), y9.tg(new vU([new x(L(397), function() {
			u.v(28)
		}).button])), tj.push(y9)
	}(tj), function(tj) {
		var y9 = new tT;
		y9.tW(L(406)), y9.tg(new vU([new x(L(407), function() {
			u.y(), aE.a9U.a9z(), u.z.wL[0] = 0, u.v(19)
		}).button])), y9.tg(new vU([new x(L(408), function() {
			bp.aQW()
		}).button])), y9.tg(new vU([new x(L(409), function() {
			return bp.aQY(), !0
		}).button])), tj.push(y9)
	}(tj), tj))
}

function aXH() {
	var aYk, qG = !0;

	function q5(q4, aA3) {
		var tV = document.createElement("div"),
			aaf = document.createElement("span"),
			aag = document.createElement("span");
		aaf.textContent = aX.aHD(aA3.el) + ":", aaf.style.color = bE.qp, aaf.style.paddingRight = "0.4em", aaf.style.display = "table-cell", aaf.style.width = "6ch", aaf.style.textAlign = "end", tV.appendChild(aaf), aag.textContent = aA3.pe, tV
			.appendChild(aag), tV.style.display = "table", aA3.sS && function(tV, sS) {
				{
					var aPs;
					sS >= 1024 - ak.q0.a3T ? ((aPs = document.createElement("img")).src = ak.a3D.a3I[sS - 1024 + ak.q0.a3T].toDataURL(), aPs.style.width = "1.5em", aPs.style.height = "1.5em", aPs.style.verticalAlign = "middle", tV.appendChild(aPs)) :
						((aPs = document.createElement("span")).textContent = ak.q0.a3i(sS), aPs.style.display = "inline-block", aPs.style.fontSize = "1.5em", aPs.style.lineHeight = "1em", aPs.style.verticalAlign = "middle", tV.appendChild(aPs))
				}
			}(tV, aA3.sS), q4.appendChild(tV)
	}

	function aae() {
		qG && (aYk.zh.scrollTop = aYk.zh.scrollHeight)
	}
	this.clear = function() {
		aYk.zh.textContent = ""
	}, this.show = function() {
		this.clear();
		for (var aB1 = bu.aA5(), fl = aB1.length, q4 = document.createDocumentFragment(), aC = 0; aC < fl; aC++) q5(q4, aB1[aC]);
		aYk.zh.appendChild(q4), aae(), aYk.show(), this.resize(), qG = !0, aae()
	}, this.vH = function() {
		aYk.vH()
	}, this.resize = function() {
		aYk.resize(), aYk.zh.style.padding = "0.4em " + bD.tp.tx(bf.tu)
	}, this.a6w = function(ev) {
		2 === ev && aYk.zi[0].u5()
	}, this.a3A = function(aA3) {
		var q4 = document.createDocumentFragment();
		q5(q4, aA3), aYk.zh.appendChild(q4), aae()
	}, (aYk = new zc(L(410), [new x("⬅️ " + L(50), function() {
		u.aXK(1)
	})])).zh.style.overflowY = "auto", aYk.zh.addEventListener("scroll", function() {
		qG = aYk.zh.scrollTop >= aYk.zh.scrollHeight - aYk.zh.clientHeight - 2
	})
}

function aWo() {
	var aai = 0,
		aaj = 50;
	this.send = function(gD, pm, send) {
		gD = bD.h7.a8i(gD, 1, 1e6), aai + gD < aaj ? (aai += gD, send()) : u.v(4, u.wS, new w(L(240), L(411, [pm, gD]), !1, [new x("⬅️ " + L(50), function() {
			u.a60()
		}), new x("✅ OK", function() {
			aai = 0, aaj *= 2, u.a60(), send()
		})]))
	}
}

function aXE() {
	var aYk, aYl, aYm, tj;

	function aYn() {
		aYp(), 2 !== aE.data.iIncomeType && (aE.data.iIncomeData = null), u.aXL()[19] = null, u.a60()
	}

	function aYp() {
		2 === aE.data.iIncomeType && bD.tw.a7Y(aYm.a07(), aE.data.iIncomeData, 255)
	}
	this.show = function() {
		aYk.show(), this.resize()
	}, this.vH = function() {
		aYk.vH()
	}, this.resize = function() {
		aYk.resize(), aYl.resize()
	}, this.a6w = function(ev) {
		2 === ev && aYk.zi[0].u5()
	}, aYk = new zc(L(404), [new x("⬅️ " + L(50), aYn)]), aYl = new th(aYk.zh, (function(tj) {
		var y9 = new tT;
		y9.tW(L(362)), y9.td(new zY({
			wB: [L(363), L(364), L(365)],
			value: aE.data.iIncomeType
		}, function(eU) {
			aYp(), 2 !== eU || aE.data.iIncomeData || (aE.data.iIncomeData = new Uint8Array(aE.fi), aE.data.iIncomeData.fill(32)), aE.data.iIncomeType = eU, u.v(27)
		})), tj.push(y9)
	}(tj = []), function(tj) {
		var y9;
		1 === aE.data.iIncomeType && ((y9 = new tT).tW("Value"), y9.tg(new v4({
			eU: -1,
			value: aE.data.iIncomeValue
		}, 1, 0, function(e) {
			var value = bO.j0(Math.floor(e.target.value), 0, 255);
			e.target.value = aE.data.iIncomeValue = value
		})), tj.push(y9))
	}(tj), function(tj) {
		var y9;
		2 === aE.data.iIncomeType && ((y9 = new tT).tW("Data"), (aYm = new zz(0, 1, 0, 1)).a06(bD.pi.a9B(aE.data.iIncomeData, 4)), y9.tg(aYm), tj.push(y9))
	}(tj), tj))
}

function aWw() {
	var aak, aal, aZl, v3, aam, aan = null;
	this.aOL = new wZ, aZl = new us([.45, .27], [.5, .5], 2 / 3), aal = [new x("⚔️<br>" + L(412), function() {
			__fx.isCustomLobbyVersion ? alert("This version is for use with custom lobbies only. For normal multiplayer, use the version at https://fxclient.github.io/FXclient/") : aao(0)
		}, __fx.isCustomLobbyVersion ? "rgba(50, 50, 50, 0.6)" : bE.r3), new x("🗡️<br>" + L(394), function() {
			aao(1)
		}, bE.rN), new x("🔑<br>" + L(413), function() {
			aao(2)
		}, bE.rl), new x("☰<br>" + L(414), function() {
			aao(3)
		}, bE.qn), new x("", function() {
			u.v(12)
		}, bE.qW, !1),
		new x("FX Client settings", function() {
			__fx.WindowManager.openWindow("settings");
		}, "rgba(0, 0, 20, 0.5)"),
		new x("Join/Create custom lobby", function() {
			__fx.customLobby.showJoinPrompt();
		}, "rgba(20, 9, 77, 0.5)")
	], v3 = new v4(bm.buffer.data[122]);
	for (var aC = 0; aC < aal.length; aC++) aal[aC].button.style.position = "absolute";

	function aao(eU) {
		a1.a2.setState(10), ac.uo() || ac.aOC(), 0 === eU ? u.z.a9o(1) : 1 === eU ? (bC.aQq.a1X(bm.buffer.data[156].value, 1) || aE.a9U.a9z(), u.v(19)) : 2 === eU ? 0 !== a1.id || bm.buffer.data[140].value ? u.v(8, u.wS, new wT(16)) : u.z.aaq(u.wS,
			16) : 3 === eU && u.v(1)
	}
	v3.e.style.position = "absolute", v3.e.style.textAlign = "center", v3.e.placeholder = L(415), 0 === a1.id && ((aan = new x("<b>Territorial 2</b><br>" + L(416), function() {
		window.open(bN.aap, "_blank")
	}, bE.rr)).button.style.position = "absolute"), this.show = function() {
		ab.setState(0), a1.a2.setState(12), this.aOL.show(), aal[4].u9(bD.color.a7q(bm.buffer.data[121].value)), this.resize(), document.body.appendChild(v3.e);
		for (var aC = 0; aC < aal.length; aC++) document.body.appendChild(aal[aC].button);
		aan && document.body.appendChild(aan.button), 1 !== a1.id || a1.eC < 5 || (aam && bi.el > aam + 144e5 ? a1.a0Z.setState(14) : aam = bi.el)
	}, this.vH = function() {
		this.aOL.vH(), u.removeChild(document.body, v3.e);
		for (var aC = 0; aC < aal.length; aC++) u.removeChild(document.body, aal[aC].button);
		aan && u.removeChild(document.body, aan.button)
	}, this.resize = function() {
		this.aOL.resize(), this.aOL.resize(), aZl.resize();
		var gap = .5 * bf.gap,
			xK = 10 / 99 * .84 * aZl.j,
			aat = .16 * aZl.k,
			aF8 = .19 * aZl.j,
			fs = aZl.fs + aF8,
			xK = aZl.fu + xK + 3 * gap,
			j = .5 * (aZl.j - gap) - aF8,
			aF8 = aZl.j - 2 * aF8 - aat - gap,
			aF8 = (bD.tp.wq(v3.e, fs, xK, aF8, aat), bD.tp.wq(aal[4].button, fs + aF8 + gap, xK, aat, aat), .5 * (aZl.fu + aZl.k - (xK += aat + gap) - gap));
		bD.tp.wq(aal[0].button, fs, xK, j, aF8), bD.tp.wq(aal[1].button, fs + j + gap, xK, j, aF8), bD.tp.wq(aal[2].button, fs, xK + aF8 + gap, j, aF8), bD.tp.wq(aal[3].button, fs + j + gap, xK + aF8 + gap, j, aF8);
		bD.tp.wq(aal[5].button, fs, xK + aF8 * 2 + gap * 2, j * 2 + gap, aF8 / 3);
		bD.tp.wq(aal[6].button, fs, xK + aF8 * 2.33 + gap * 3, j * 2 + gap, aF8 / 3);
		for (var aC = 0; aC < aal.length; aC++) aal[aC].button.style.font = bD.tp.vs(0, bD.tp.zJ(.065 * aZl.k)), bD.tp.ty(aal[aC].button, 5);
		v3.e.style.font = bD.tp.vs(0, bD.tp.zJ(.08 * aZl.k)), bD.tp.ty(v3.e, 5),
			function() {
				var e, wo, k, j;
				aan && (e = aan.button, wo = bn.aA6() * bf.gap, k = bD.tp.wp(.05), j = 3.6 * k, bD.tp.wq(e, i.j - wo - j, wo, j, k), e.style.font = bD.tp.vs(0, bD.tp.zJ(.31 * k)), bD.tp.ty(e, 5))
			}()
	}, this.zq = function() {
		ab.aNi(), aU.zq();
		var fl = Math.floor((a1.a2.j1() ? .018 : .0137) * i.j2);
		if (zr.font = bD.tp.vs(0, Math.max(5, fl)), bD.tp.textBaseline(zr, 0), bD.tp.textAlign(zr, 1), zr.fillStyle = bE.qa, zr.fillText(m.eC, Math.floor(.5 * i.j), 0), __fx.settings.displayWinCounter) {
			var lines = __fx.wins.getDisplayLines(),
				size = Math.max(5, fl);
			zr.textAlign = "left", zr.textBaseline = "middle";
			for (let i = 0; i < lines.length; i++) {
				var text = lines[i],
					textLength = zr.measureText(text).width;
				zr.fillText(text, zr.canvas.width - textLength - size / 2, size * (6.5 + 1.3 * i))
			}
		}
		if (aP.zq(), bb.zq(), ac.uo()) {
			zr.imageSmoothingEnabled = !1;
			var fl = ac.up("territorial.io"),
				oO = .84 * aZl.j / fl.width;
			zr.setTransform(oO, 0, 0, oO, aZl.fs + .08 * aZl.j, aZl.fu), aak = aak || bD.p8.a8j(fl, bD.p8.a8q, [0, 0, 0]);
			for (var fs = -1; fs <= 1; fs += 2)
				for (var fu = -1; fu <= 1; fu += 2) zr.drawImage(aak, fs, fu);
			zr.drawImage(fl, 0, 0), zr.imageSmoothingEnabled = !0;
			var a3p = ac.up("logo"),
				aax = .6666 * oO * fl.height / a3p.height,
				oP = .5 * i.j,
				oQ = aZl.fu + .5 * oO * fl.height - .5 * aax * a3p.height;
			zr.setTransform(aax, 0, 0, aax, oP - .6 * oO * fl.width, oQ), zr.drawImage(a3p, 0, 0), zr.setTransform(aax, 0, 0, aax, oP + .6 * oO * fl.width - aax * a3p.width, oQ), zr.drawImage(a3p, 0, 0), zr.setTransform(1, 0, 0, 1, 0, 0), zr
				.imageSmoothingEnabled = !0
		}
	}
}

function aX3() {
	var aXM, aay, aaz, zd;

	function ab0(aC) {
		u.v(8, u.wS, new wT(21, {
			wj: aC,
			wk: 0,
			wl: 10
		}))
	}
	this.show = function() {
		aXM.show(), this.resize()
	}, this.vH = function() {
		aXM.vH()
	}, this.resize = function() {
		aXM.resize(), aay.resize()
	}, this.a6w = function(ev) {
		2 === ev && aXM.zi[0].u5()
	}, aaz = [new x(L(417), function() {
		ab0(1)
	}, 0, 0, 1), new x(L(418), function() {
		ab0(2)
	}, 0, 0, 1), new x(L(419), function() {
		ab0(3)
	}, 0, 0, 1), new x(L(420), function() {
		ab0(0)
	}, 0, 0, 1), new x(L(421), function() {
		ab0(9)
	}, 0, 0, 1), new x(L(422), function() {
		ab0(10)
	}, 0, 0, 1), new x(L(423), function() {
		ab0(11)
	}, 0, 0, 1), new x(L(424), function() {
		ab0(13)
	}, 0, 0, 1)], zd = [new x("⬅️ " + L(50), function() {
		u.a60()
	})], aXM = new zc(L(425), zd), aay = new uN(aaz, aXM.zh)
}

function aIt(title, tc, ab1) {
	var aXM, aa2;
	this.show = function() {
		aXM.show(), this.resize()
	}, this.vH = function() {
		aXM.vH()
	}, this.resize = function() {
		aXM.resize(), aa2.resize()
	}, this.a6w = function(ev) {
		2 === ev && aXM.zi[0].u5()
	}, ab1 = ab1 || [new x("⬅️ " + L(50), function() {
		u.a60()
	}, bE.rH)], aXM = new zc(title, ab1), aa2 = new vT(aXM.zh, tc), bD.tp.textAlign(aXM.zh.style, 1)
}

function aGr(data) {
	var aXM, ab2;

	function abB(fl) {
		return fl < 60 ? 1 === fl ? fl + " Second" : fl + " Seconds" : fl < 3600 ? 1 === (fl = Math.floor(fl / 60)) ? fl + " Minute" : fl + " Minutes" : fl < 172800 ? 1 === (fl = Math.floor(fl / 3600)) ? fl + " Hour" : fl + " Hours" : (fl = Math
			.floor(fl / 172800)) + " Days"
	}

	function ab4(kO) {
		var fl = data.data.length;
		if (fl) {
			for (var wk, max = min = parseInt(data.data[0][0]), aC = 1; aC < fl; aC++) var aLu = parseInt(data.data[aC][0]),
				min = Math.min(aLu, min),
				max = Math.max(aLu, max);
			wk = kO < 0 ? min + kO : max + 1, u.v(8, u.a65().a66, new wT(21, {
				wj: data.wj,
				wk: wk,
				wl: wk + Math.abs(kO)
			}))
		}
	}
	if (this.show = function() {
			aXM.show(), this.resize()
		}, this.vH = function() {
			aXM.vH()
		}, this.resize = function() {
			aXM.resize(), ab2.resize()
		}, this.a6w = function(ev) {
			2 === ev && aXM.zi[0].u5()
		}, data.aGs) {
		aXM = new zc(L(34), [new x("⬅️ " + L(50), function() {
			u.a60()
		})]);
		var fo = {
				wC: [],
				wH: [L(438), L(439), L(440) + " ↗"],
				wO: [12, 50, 38]
			},
			a9t = aE.data.a9t;
		if (a9t) {
			for (var fl = a9t.length, wC = fo.wC, a3B = ah.a3B, aC = 0; aC < fl; aC++) wC.push([{
				gD: aC + 1 + ".",
				em: 0
			}, {
				gD: a3B[aC],
				em: 0
			}, {
				gD: bI.fC.a3z(a9t[aC], 5),
				em: 1,
				pm: a9t[aC],
				wR: 0
			}]);
			ab2 = new wA(aXM.zh, fo, {
				wK: 1
			})
		} else ab2 = new wA(aXM.zh, fo)
	} else {
		var fo = data.data.length ? 0 : 1,
			ab1 = [new x("⬅️ " + L(50), function() {
				u.a60()
			}), new x(L(426), function() {
				ab4(-10)
			}, fo, 0, 1), new x(L(427), function() {
				ab4(10)
			}, fo, 0, 1), new x(L(370), function() {
				u.v(11, 10, new ab5({
					wj: data.wj
				}))
			})],
			wH = [L(428), L(429), L(430), L(431), L(432), L(433), L(434), L(435), L(436), L(437), L(422), L(423), "Audit Log", L(424)];
		aXM = new zc(wH[data.wj], ab1), ! function() {
			var aC, fo = {
					wC: []
				},
				wC = fo.wC,
				ab7 = data.data,
				fl = ab7.length;
			fl && 0 === ab7[0][0] && 0 <= (eU = [0, 1, 2, 3, -1, -1, -1, -1, -1, 4, 5, 6, -1, 7][data.wj]) && (u.z.wm[eU] = ab7[0][1]);
			var oO = [.1, .001, .01, 1, 100, 1, 1, .1, 100, .01, .01, .01, 1, .01][data.wj],
				a8w = [1, 3, 2, 0, 0, 0, 0, 1, 0, 2, 2, 2, 0, 2][data.wj],
				eU = [
					[L(441), L(33) + " ↗", L(442)],
					[L(441), L(443), L(444), L(445) + " ↗"],
					[L(441), L(33) + " ↗", L(444)],
					[L(441), L(33) + " ↗", L(444)],
					[L(438), L(446), L(447) + " ↗", L(448) + " ↗", L(135)],
					[L(438), L(446), L(449) + " ↗", L(450) + " ↗", L(451)],
					[L(438), L(446), L(452) + " ↗", L(453) + " ↗", L(454)],
					[L(438), L(446), L(449) + " ↗", L(450) + " ↗", L(455)],
					[L(438), L(446), L(447) + " ↗", L(448) + " ↗", L(135)],
					[L(441), L(33) + " ↗", L(444)],
					[L(441), L(33) + " ↗", L(456)],
					[L(441), L(33) + " ↗", L(444)],
					[L(438), L(446), L(447) + " ↗", L(448) + " ↗", L(457)],
					[L(441), L(33) + " ↗", L(444)]
				];
			if (fo.wH = eU[data.wj], fo.wO = [
					[25, 40, 35],
					[15, 25, 25, 35],
					[25, 40, 35],
					[25, 40, 35],
					[10, 18, 30, 30, 12],
					[10, 18, 30, 30, 12],
					[10, 18, 30, 30, 12],
					[10, 18, 30, 30, 12],
					[10, 18, 30, 30, 12],
					[25, 40, 35],
					[25, 40, 35],
					[25, 40, 35],
					[10, 15, 25, 25, 25],
					[25, 40, 35]
				][data.wj], 0 === data.wj || 2 === data.wj || 3 === data.wj || 9 === data.wj || 10 === data.wj || 11 === data.wj || 13 === data.wj)
				for (aC = 0; aC < fl; aC++) wC.push([{
					gD: ab7[aC][0] + 1 + ".",
					em: 0
				}, {
					gD: ab7[aC][1],
					em: 1,
					pm: ab7[aC][4],
					wR: ab7[aC][3]
				}, {
					gD: (oO * ab7[aC][2]).toFixed(a8w),
					em: 0
				}]);
			else if (12 === data.wj)
				for (aC = 0; aC < fl; aC++) {
					var abA = ab7[aC][3];
					wC.push([{
						gD: "" + ab7[aC][0],
						em: 0
					}, {
						gD: abB(ab7[aC][4]),
						em: 0
					}, {
						gD: ab7[aC][5],
						em: 1,
						pm: ab7[aC][1],
						wR: 0
					}, {
						gD: ab7[aC][6],
						em: 1,
						pm: ab7[aC][2],
						wR: 0
					}, {
						gD: br.ea(abA, bI.fC.a3z(ab7[aC][1], 5)),
						em: 0
					}])
				} else if (1 === data.wj)
					for (aC = 0; aC < fl; aC++) wC.push([{
						gD: ab7[aC][0] + 1 + ".",
						em: 0
					}, {
						gD: ab7[aC][1],
						em: 0
					}, {
						gD: (oO * ab7[aC][2]).toFixed(a8w),
						em: 0
					}, {
						gD: ab7[aC][3],
						em: 1,
						pm: ab7[aC][5],
						wR: ab7[aC][4]
					}]);
				else if (4 === data.wj || 5 === data.wj || 6 === data.wj || 7 === data.wj || 8 === data.wj)
				for (aC = 0; aC < fl; aC++) {
					var abC = ab7[aC][5];
					4 === data.wj || 8 === data.wj ? "100%" === (abC = (abC % 64 * 100 / (abC >> 6)).toFixed(0) + "%") && (4 === data.wj ? abC += " (" + L(458) + ")" : abC += " (" + L(459) + ")") : 5 === data.wj ? 32768 <= abC && (abC = -(abC -
						32768)) : abC = (oO * abC).toFixed(a8w), wC.push([{
						gD: "" + ab7[aC][0],
						em: 0
					}, {
						gD: abB(ab7[aC][6]),
						em: 0
					}, {
						gD: ab7[aC][7],
						em: 1,
						pm: ab7[aC][1],
						wR: ab7[aC][2]
					}, {
						gD: ab7[aC][8],
						em: 1,
						pm: ab7[aC][3],
						wR: ab7[aC][4]
					}, {
						gD: "" + abC,
						em: 0
					}])
				}
			ab2 = new wA(aXM.zh, fo)
		}()
	}
}

function ab5(a8l) {
	var aXM, aXN, tj;
	this.show = function() {
		aXM.show(), this.resize()
	}, this.vH = function() {
		aXM.vH()
	}, this.resize = function() {
		aXM.resize(), aXN.resize()
	}, this.a6w = function(ev) {
		2 === ev && aXM.zi[0].u5()
	}, aXM = new zc(L(460), [new x("⬅️ " + L(50), function() {
		u.aXK(10)
	})]), aXN = new th(aXM.zh, ((tj = []).push(function() {
		var aMS, y9 = new tT,
			aZj = new v4(bm.buffer.data[132], 1, function() {
				aMS.button.click()
			}),
			aZk = new v4(bm.buffer.data[131], 1, function() {
				aZj.e.focus()
			});
		y9.tW(L(375)), y9.tg(aZk), aZk.e.style.marginBottom = "0.8em", y9.tW(L(376)), y9.tg(aZj);
		return aMS = new x(L(374), function() {
			wk = Math.floor(aZk.e.value), wl = Math.floor(aZj.e.value);
			var wl, wk = {
				a7Q: Math.min(wk, wl),
				aVn: Math.max(wk, wl)
			};
			u.v(8, u.xS(10).a66, new wT(21, {
				wj: a8l.wj,
				wk: wk.a7Q,
				wl: wk.aVn
			}))
		}, 0, 0, 1), y9.tg(new vU([aMS.button])), y9
	}()), tj.push(function() {
		var aMS, y9 = new tT,
			aZj = new v4(bm.buffer.data[134], 1, function() {
				aMS.button.click()
			}),
			aZk = new v4(bm.buffer.data[133], 0, function() {
				aZj.e.focus()
			});
		return y9.tW(1 === a8l.wj ? L(461) : L(462)), y9.tg(aZk), aZk.e.style.marginBottom = "0.8em", y9.tW(L(463)), y9.tg(aZj), aMS = new x(L(374), function() {
			var aaB = aZk.e.value.slice(0, 20),
				aaC = Math.abs(Math.floor(aZj.e.value));
			u.v(8, u.xS(10).a66, new wT(22, {
				wj: a8l.wj,
				aaB: aaB,
				aaC: aaC
			}))
		}, 0, 0, 1), y9.tg(new vU([aMS.button])), y9
	}()), tj.push(function() {
		var aMS, y9 = new tT,
			aZj = new v4(bm.buffer.data[152], 1, function() {
				aMS.button.click()
			}),
			aZk = new v4(bm.buffer.data[151], 0, function() {
				aZj.e.focus()
			});
		return y9.tW(L(464)), y9.tg(aZk), aZk.e.style.marginBottom = "0.8em", y9.tW(L(463)), y9.tg(aZj), aMS = new x(L(374), function() {
			var aaB = aZk.e.value.slice(0, 5),
				aaC = Math.abs(Math.floor(aZj.e.value));
			u.v(8, u.xS(10).a66, new wT(28, {
				wj: a8l.wj,
				aaB: aaB,
				aaC: aaC
			}))
		}, 0, 0, 1), y9.tg(new vU([aMS.button])), y9
	}()), tj))
}

function aXG() {
	var abG, abH, abI, abJ, abK, abL, abM, wu, wv, abN = new Array(2);

	function abP(button, abR) {
		button = new vD("", button, 1, abR);
		return button.vF.style.right = "0.2em", button.vF.style.textAlign = "left", button.vF.style.overflow = "hidden", button.vF.style.textOverflow = "ellipsis", button.vF.translate = !1, button
	}

	function aLb() {
		var input, aKY;
		!bq.fI || (aKY = (input = abG.x4.v3.e).value.trim().slice(0, 255)).length < 1 || (bq.pg.a4m(aKY), input.value = bq.pg.aLl(), abG.x4.vE(), bM.uH()) || input.focus()
	}

	function abO(xG) {
		var abT = bq.z.aJE;
		abT !== xG && (abQ(abT, 0), abQ(xG, 1), bq.z.aJE = xG, 0 === abT && b1.aJw.aJx(1), 0 === xG ? (b1.aJw.aJx(0), c0.nM.nY()) : 1 === xG && abG.x5.nY(), abG.xF(xG), abG.resize())
	}

	function abQ(xG, color) {
		wu.pC[xG].u9(color ? bE.qz : bE.rv), wu.pC[xG].button.classList.toggle("fx-selected", !!color)
	}

	function aNw(aNz) {
		aNz && bq.fI && 29 === u.wS && (u.xS(29).aL4(), bq.y7.aL5())
	}
	this.pg = function(pm) {
		abO(0);
		var pe = abG.x4.v3.e.value,
			pm = "@" + pm + " ";
		pe.length && !bD.pi.a8D(pe, " ") && (pm = " " + pm), abG.x4.v3.e.value = pe += pm, abG.x4.vE(), abG.x4.v3.e.focus()
	}, this.aL3 = function() {
		abG.x5.nY()
	}, this.aJy = function() {
		var tj = bq.tj,
			tj = tj.aJv() ? tj.yB ? bE.ra : bE.qz : bE.rv;
		wv.pC[1].u9(tj), abG.x7.nY()
	}, this.aL4 = function() {
		var tj = bq.tj,
			aC = tj.ye(tj.yA);
		aC < 0 || (tj = tj.tj[aC], bV.aLK.aNz(tj.fR) ? bV.a8(tj.fR, tj.mapSeed) : bV.aLK.a0X(tj.fR, aNw))
	}, this.xT = function() {
		abG.xD(bq.pR.aK2());
		var xw = bq.pu.xw,
			abU = xw.length,
			y9 = bq.tj.tj[bq.pR.aJu()],
			kP = y9 ? bq.pu.aJa(y9.id) : 0,
			abV = y9 ? Math.min(bq.tj.yC(y9), abU - kP) : 0;
		abH.vF.textContent = "" + abU, abI.vF.textContent = "" + abV, abJ.vF.textContent = aP.aCN(0, 3), abK.vF.textContent = aP.aCN(3, 5), abL.vF.textContent = y9 ? bq.tj.yF(y9.xu) + "   " + bV.yD.yE[y9.fR] : "", abM[0].vF.textContent = bq.ly
			.aKd(xw, 0, abU), abM[1].vF.textContent = y9 && y9.xu < 7 ? bq.ly.aKd(xw, kP, kP + abV) : "", abN[1].vF.textContent = "Multiplayer: " + bq.z.aKz[0] + "   Single: " + bq.z.aKz[1] + "   Lobby: " + abU, this.aJy()
	}, this.aL7 = function() {
		c0.nM.nY()
	}, this.show = function() {
		bq.z.aJD++, abG.show(), this.resize(), bq.message.show()
	}, this.vH = function() {
		abG.vH(), bq.z5.vH(), bq.ya.vH(), bq.message.vH()
	}, this.resize = function() {
		abG.resize(), bq.message.resize()
	}, this.a6w = function(ev) {
		2 === ev ? bq.tj.yA ? bq.tj.select(0) : wv.pC[0].u5() : ev < 2 && bq.tj.click(bq.pR.aJu())
	}, wu = new vX([new x(L(465), function() {
		return abO(0), 2
	}), new x(L(34), function() {
		return abO(1), 2
	}), new x(L(466), function() {
		return abO(2), 2
	})], bE.rv, 0, [18, 36, 46]);
	for (var aC = 0; aC < 3; aC++) wu.pC[aC].button.style.padding = "0";
	wv = new vX([new x(L(36, 0, 0, 1), (__fx.customLobby.setLeaveFunction(() => {
			u.y(), bq.yv(), b1.z.a6E(3240), __fx.customLobby.setActive(false), u.v(5, 5)
		}),
		function() {
			u.y(), bq.yv(), b1.z.a6E(3240), __fx.customLobby.setActive(false), u.v(5, 5)
		})), new x(L(467), function() {
		return bq.tj.click(bq.pR.aJu()), 2
	})], bE.rv, 0, [25, 75]), abG = new wt(wu, wv, aLb, bq.z5.aM8, function(eU, yi) {
		bq.fI && bq.tj.click(eU, yi)
	});
	var join = wv.pC[1].button,
		input = (bD.tp.xW(join, null, function() {
			bq.fI && bq.tj.click(bq.pR.aJu(), 1)
		}), abG.x4.v3.e);
	input.addEventListener("beforeinput", function(event) {
			bq.fI && bq.pg.aLo(event, input) && abG.x4.vE()
		}), abH = new vD("0", wu.pC[1].button), abI = new vD("0", wv.pC[1].button), abJ = abP(wu.pC[2].button, 0), abK = abP(wu.pC[2].button, 1), (abL = abP(wv.pC[1].button, 0)).vF.style.right = "3em", (abM = [new vD("", wu.pC[1].button, 1, 1),
			new vD("", wv.pC[1].button, 1, 1)
		])[0].vF.style.bottom = "0em", abM[1].vF.style.bottom = "0em", abM[0].vF.translate = !1, abM[1].vF.translate = !1, abQ(bq.z.aJE, 1), (abN = [new vD(L(368), abG.xH(), 1, 0), new vD("", abG.xH(), 1, 1)])[0].vF.style.fontSize = "0.4em", abN[1]
		.vF.style.fontSize = "0.4em"
}

function aWx() {
	var aXM, aXN, tj;
	this.show = function() {
		aXM.show(), this.resize()
	}, this.vH = function() {
		aXM.vH()
	}, this.resize = function() {
		aXM.resize(), aXN.resize()
	}, this.a6w = function(ev) {
		2 === ev && aXM.zi[0].u5()
	}, aXM = new zc(L(468), [new x("⬅️ " + L(50), function() {
		u.v(7, u.xS(7).a66)
	}), new x(L(269), function() {
		bm.s7.q9(105, bJ.fC.a1P(aXN.tl[0].tU[0].e.value, 5)), bm.s7.q9(106, bJ.fC.a1P(aXN.tl[1].tU[0].e.value, 15)), u.v(8, u.xS(7).a66, new wT(18))
	})]), aXN = new th(aXM.zh, ((tj = []).push(function() {
		var y9 = new tT;
		return y9.tW(L(246)), y9.tg(new v4({
			value: "",
			eU: -1
		})), y9
	}()), tj.push(function() {
		var y9 = new tT,
			aY2 = (y9.tW(L(249)), new v4({
				value: "",
				eU: -1
			}));
		return aY2.e.type = "password", y9.tg(aY2), y9.tg(new vU([new x(L(250), function(e) {
			return e.textContent === L(250) ? (e.textContent = L(251), aY2.e.type = "text") : (e.textContent = L(250), aY2.e.type = "password"), !0
		}).button])), y9
	}()), tj.push(function() {
		var y9 = new tT;
		return y9.tW(L(253)), y9.tX(L(469)), y9.tX(L(470)), y9.tX(L(471)), y9
	}()), tj))
}

function aX4() {
	var aXM, aay, aaz, zd;

	function ab0(aC) {
		u.v(8, u.wS, new wT(21, {
			wj: aC,
			wk: 0,
			wl: 10
		}))
	}
	this.show = function() {
		aXM.show(), this.resize()
	}, this.vH = function() {
		aXM.vH()
	}, this.resize = function() {
		aXM.resize(), aay.resize()
	}, this.a6w = function(ev) {
		2 === ev && aXM.zi[0].u5()
	}, aaz = [new x(L(433), function() {
		ab0(5)
	}, 0, 0, 1), new x(L(434), function() {
		ab0(6)
	}, 0, 0, 1), new x(L(435), function() {
		ab0(7)
	}, 0, 0, 1), new x("Audit Log", function() {
		ab0(12)
	}, 0, 0, 1)], zd = [new x("⬅️ " + L(50), function() {
		u.a60()
	})], aXM = new zc(L(472), zd), aay = new uN(aaz, aXM.zh)
}

function aWm() {
	this.buffer = {}, this.wm = new Array(8), this.aX2 = null, this.aWz = null, this.w8 = 0, this.wL = [0, 0], this.a0 = function() {
		u.v(5, 5)
	}, this.a9o = function(abY) {
		abY && (aa.fE = abY), u.y(), aa.dv()
	}, __fx.customLobby.setJoinFunction(() => this.a9o(1)), this.aIW = function() {
		u.v(0 === ab.a61() ? 5 : 0)
	}, this.aZe = function() {
		if (1 === bm.buffer.data[130].value) u.v(8, u.a65().a66, new wT(24, {
			aZD: bm.buffer.data[125].value,
			wk: bm.buffer.data[128].value,
			wl: bm.buffer.data[129].value
		}));
		else {
			for (var h = (h = bm.buffer.data[126].value.split(",")).slice(0, 10), aC = 0; aC < h.length; aC++) h[aC] = h[aC].trim().slice(0, 7).toUpperCase();
			1 === h.length && 0 === h[0].length && (h = []), u.v(8, u.a65().a66, new wT(23, {
				aZD: bm.buffer.data[125].value,
				a5a: h
			}))
		}
	}, this.aaq = function(a66, target) {
		u.v(4, a66, new w("Data Usage Information",
			"Do you want your username and other data to be remembered for the next session?<br>The app might not function correctly if you decline data usage.<br>Please read our privacy policy for more information: " + b1.z.aXo(
				"/privacy") + "<br>By playing you agree to our Terms of Service: " + b1.z.aXo("/terms"), !1, [new x("⬅️ " + L(50), function() {
				u.v(a66)
			}), new x("✅ Accept", function() {
				bm.s7.q9(140, 1), 0 === target ? u.v(2, a66) : u.v(8, a66, new wT(target))
			})]))
	}, this.abZ = function() {
		for (var aC = 0; aC < 8; aC++) this.wm[aC] = bJ.a1G.a1K(bK.sr(5));
		this.wm[1] = "[" + this.wm[1] + "]", 5 === u.wS && (u.a65().aOL.q9(this.wm), u.a65().resize())
	}, this.aXx = function(gD, s5, aBl) {
		gD = bD.h7.a8i(gD, 1, 1e6);
		s5 = L(473, [s5]);
		return (s5 += "<br>") + L(474, [__fx.utils.escapeHtml("" + aBl)]) + "<br>" + L(475, [gD + "–" + (gD + 2)]) + "<br>" + L(476, [gD])
	}
}

function aX7() {
	var aYk, aYl, aba, tj;

	function aYn() {
		b7.yv(), u.aXL()[19] = null, u.a60()
	}

	function abh() {
		abk(), abi()
	}

	function abk() {
		aba.tV.lastChild && u.removeChild(aba.tV, aba.tV.lastChild)
	}

	function abi() {
		var aaO = bV.a9w(aE.data);
		bV.aLK.aNz(aaO) ? (aE.data.canvas = bV.aTQ(aaO, aE.data.mapSeed).a2m, abj()) : (aE.data.canvas = null, bV.aLK.aVA(aaO, function(aNz) {
			aNz && 20 === u.wS && 2 !== aE.data.mapType && bV.a9w(aE.data) === aaO && u.v(20)
		}))
	}

	function abj() {
		var a7i = aE.data.canvas;
		a7i.style.width = "100%", aba.tV.appendChild(a7i)
	}
	this.aPr = function(a7i) {
		aE.data.canvas && abk(), aE.data.canvas = a7i, abj()
	}, this.show = function() {
		aYk.show(), this.resize()
	}, this.vH = function() {
		aYk.vH()
	}, this.resize = function() {
		aYk.resize(), aYl.resize()
	}, this.a6w = function(ev) {
		2 === ev && aYk.zi[0].u5()
	}, aYk = new zc(L(396), [new x("⬅️ " + L(50), aYn)]), 2 === aE.data.mapType && b7.dv(), aYl = new th(aYk.zh, (function(tj) {
		var y9 = new tT;
		y9.tW(L(362)), y9.td(new zY({
			wB: [L(477), L(478), L(479)],
			value: aE.data.mapType
		}, function(eU) {
			2 === (aE.data.mapType = eU) ? (b7.dv(), aE.data.canvas = null) : (aE.data.passableWater = aE.data.passableMountains = 1, b7.yv()), u.v(20)
		})), 2 <= aE.data.mapType && (y9.tg(new vu), y9.tg(new vQ({
			value: aE.data.passableWater
		}, L(480), function(value) {
			aE.data.passableWater = value
		})), y9.tg(new vQ({
			value: aE.data.passableMountains
		}, L(481), function(value) {
			aE.data.passableMountains = value
		})));
		tj.push(y9)
	}(tj = []), function(tj) {
		if (0 === aE.data.mapType) {
			for (var y9 = new tT, wB = (y9.tW(L(396)), []), aC = 0; aC < bV.yD.aUO.length; aC++) wB.push(bV.yD.aBy[bV.yD.aUO[aC]].name);
			y9.td(new zY({
				wB: wB,
				value: aE.data.mapProceduralIndex
			}, function(eU) {
				aE.data.mapProceduralIndex = eU, abh()
			})), tj.push(y9)
		}
	}(tj), function(tj) {
		if (1 === aE.data.mapType) {
			for (var y9 = new tT, wB = (y9.tW(L(396)), []), aC = 0; aC < bV.yD.aUP.length; aC++) wB.push(bV.yD.aBy[bV.yD.aUP[aC]].name);
			y9.td(new zY({
				wB: wB,
				value: aE.data.mapRealisticIndex
			}, function(eU) {
				aE.data.mapRealisticIndex = eU, abh()
			})), tj.push(y9)
		}
	}(tj), function(tj) {
		var y9;
		2 === aE.data.mapType && ((y9 = new tT).tW(L(482)), y9.tg(new v4(bm.buffer.data[162], 1)), y9.tW(L(483), "0.8em"), y9.tg(new vU([new x(L(484), function() {
			return b7.aPk(), !0
		}).button])), tj.push(y9))
	}(tj), function(tj) {
		var y9, v3;
		2 === aE.data.mapType && ((y9 = new tT).tW(L(485)), v3 = new v4({
			eU: -1,
			value: aE.data.mapName
		}, 0, 0, function(e) {
			aE.data.mapName = e.target.value = e.target.value.slice(0, 20)
		}), y9.tg(v3), tj.push(y9))
	}(tj), function(tj) {
		var y9, v3, aMS;
		0 === aE.data.mapType && ((y9 = new tT).tW("Seed"), v3 = new v4({
			eU: -1,
			value: aE.data.mapSeed
		}, 1, 0, function(e) {
			e = Math.abs(Math.floor(e.target.value)) % 16384;
			aE.data.mapSeed !== e && (aE.data.mapSeed = e, abh())
		}), aMS = new x(L(387), function(e) {
			var aTM = Math.floor(16384 * Math.random());
			if (aE.data.mapSeed !== aTM) return v3.e.value = aE.data.mapSeed = aTM, abh(), !0
		}), y9.tg(v3), y9.tg(new vU([aMS.button])), tj.push(y9))
	}(tj), function(tj) {
		(aba = new tT).tW(L(486)), 2 !== aE.data.mapType ? abi() : aE.data.canvas && abj();
		tj.push(aba)
	}(tj), tj))
}

function w(title, tc, abl, ab1) {
	var aXM, aa2;
	this.show = function() {
		aXM.show(), this.resize()
	}, this.vH = function() {
		aXM.vH()
	}, this.resize = function() {
		aXM.resize(), aa2.resize()
	}, this.a6w = function(ev) {
		2 === ev && aXM.zi[0].u5()
	}, ab1 = ab1 || [new x("⬅️ " + L(50), function() {
		u.a60()
	})], aXM = new zc(title, ab1), aa2 = new vT(aXM.zh, tc), abl && bD.tp.textAlign(aXM.zh.style, 1)
}

function aXA() {
	var aYk, aYl, aYm, tj;

	function aYn() {
		aYp(), 2 === aE.data.playerNamesType && 1 === bD.tw.a7M(aE.data.playerNamesData).length && (aE.data.playerNamesType = 0), 2 !== aE.data.playerNamesType && (aE.data.playerNamesData = null), u.aXL()[19] = null, u.a60()
	}

	function aYp() {
		2 === aE.data.playerNamesType && bD.tw.a7a(aYm.a07(), aE.data.playerNamesData, 20)
	}
	this.show = function() {
		aYk.show(), this.resize()
	}, this.vH = function() {
		aYk.vH()
	}, this.resize = function() {
		aYk.resize(), aYl.resize()
	}, this.a6w = function(ev) {
		2 === ev && aYk.zi[0].u5()
	}, aYk = new zc(L(400), [new x("⬅️ " + L(50), aYn)]), aYl = new th(aYk.zh, (function(tj) {
		var y9 = new tT;
		y9.tW(L(362)), y9.td(new zY({
			wB: [L(401), L(402), L(365)],
			value: aE.data.playerNamesType
		}, function(eU) {
			aYp(), aE.data.playerNamesType = eU, u.v(23)
		})), y9.tg(new vu), y9.tg(new vQ({
			value: aE.data.selectableName
		}, L(487), function(value) {
			aE.data.selectableName = value
		})), tj.push(y9)
	}(tj = []), function(tj) {
		var y9;
		2 === aE.data.playerNamesType && ((y9 = new tT).tW("Data"), aYm = new zz(0, 1, 0, 1), aE.data.playerNamesData && aE.data.playerNamesData.length === aE.fi || (aE.data.playerNamesData = new Array(aE.fi), aE.data.playerNamesData
			.fill("")), aYm.a06(bD.pi.a9B(aE.data.playerNamesData, 1, '"')), y9.tg(aYm), tj.push(y9))
	}(tj), tj))
}

function aXI() {
	var aYk, aYl, tj;

	function abr() {
		for (var colors = new Array(11), aC = 0; aC < 11; aC++) {
			var h = bm.buffer.data[163 + aC].value.split(",");
			colors[aC] = new Uint8Array(3);
			for (var g4 = 0; g4 < 3; g4++) g4 < h.length && (colors[aC][g4] = Number(h[g4]))
		}
		return colors
	}
	this.show = function() {
		aYk.show(), this.resize()
	}, this.vH = function() {
		aYk.vH()
	}, this.resize = function() {
		aYk.resize(), aYl.resize()
	}, this.a6w = function(ev) {
		2 === ev && aYk.zi[0].u5()
	}, aYk = new zc(L(488), [new x("⬅️ " + L(50), function() {
		u.a60()
	})]), aYl = new th(aYk.zh, ((tj = []).push(function() {
		var y9 = new tT;
		return y9.tW(L(489)), y9.tb(b1.z.aXo("/wiki/propaganda"), "0.75em").style.marginBottom = "0.8em", y9.tb("<a href='https://tt-propagandio.vercel.app/' target='_blank'>Unofficial Propaganda Generator</a>", "0.75em"), y9
	}()), tj.push(function() {
		var y9 = new tT,
			ex = (y9.tW(L(490)), bm.buffer.data[174].value),
			tY = y9.tX(ex.length + " / 180"),
			aYT = (tY.style.textAlign = "center", new zz(0, 1, function(e) {
				var e = e.target.value,
					hE = e.length;
				tY.textContent = hE + " / 180", hE <= 180 && bm.s7.q9(174, e)
			}));
		return aYT.e.rows = 6, aYT.e.style.fontSize = "1em", aYT.a06(ex), y9.tg(aYT), y9
	}()), tj.push(function() {
		var y9 = new tT;
		y9.tW(L(386));
		for (var aC = 0; aC < 11; aC++) {
			var jA = y9.tg(new v4(bm.buffer.data[163 + aC]));
			aC && (jA.e.style.marginTop = "0.6em")
		}
		return y9.tg(new vU([new x(L(491), function() {
			for (var data = bm.buffer.data, aC = 163; aC < 174; aC++) data[aC] && bm.buffer.a0M(aC, data[aC].a0P);
			u.a60(), u.aXL()[31] = null, u.v(31)
		}).button])), y9
	}()), tj.push(function() {
		var y9 = new tT;
		return y9.tW("Targeting"), y9.tb(L(492)), y9.tg(new v4(bm.buffer.data[175], 0, 0)), y9
	}()), tj.push(function() {
		var y9 = new tT;
		return y9.tW(L(486)), y9.tg(new vU([new x(L(250), function() {
			(new ew).show(bm.buffer.data[174].value, abr(), -1)
		}).button])), y9
	}()), tj.push(function() {
		var y9 = new tT,
			abt = (y9.tW(L(493)), y9.tb(L(494)), new v4(bm.buffer.data[176], 1, 0)),
			abu = (y9.tg(abt), new x(L(495), function(e) {
				return abv.button.textContent === L(172) && b1.z.er(0) && (bD.tp.zV(e), aXu(), b1.aXv.abw(bm.buffer.data[176].value, abr(), bm.buffer.data[175].value, bm.buffer.data[174].value)), !0
			}, 1)),
			aXu = function() {
				abv.button.textContent = L(234), abu.u9(1), abu.button.style.color = bE.qa
			},
			abv = new x(L(234), function(e) {
				return e.textContent === L(234) ? (e.textContent = L(172), abu.u9(0), abu.button.style.color = bE.rg) : aXu(), !0
			});
		return y9.tg(new vU([abv.button, abu.button])), y9
	}()), tj))
}

function aXJ() {
	var aXM, aXN, tj;
	this.show = function() {
		aXM.show(), this.resize()
	}, this.vH = function() {
		aXM.vH()
	}, this.resize = function() {
		aXM.resize(), aXN.resize()
	}, this.a6w = function(ev) {
		2 === ev && aXM.zi[0].u5()
	}, aXM = new zc("🔒 " + L(496), [new x("⬅️ " + L(50), function() {
		u.a60()
	})]), aXN = new th(aXM.zh, ((tj = []).push(function() {
		var y9 = new tT,
			v3 = (y9.tb(b1.z.aXo("/wiki/faq"), "0.75em").style.marginBottom = "0.8em", y9.tW(L(246)), new v4({
				value: "",
				eU: -1
			})),
			aYP = (y9.tg(v3), y9.tW(L(320), "0.8em"), new v4({
				value: "",
				eU: -1
			}, 0, 0)),
			aXt = (aYP.e.type = "email", aYP.e.autocomplete = "email", aYP.e.name = "email", aYP.e.inputMode = "email", aYP.e.spellcheck = !1, y9.tg(aYP), new x(L(497), function(e) {
				return bD.tp.zV(e), b1.aXv.aYQ({
					action: 4,
					pe: v3.e.value.trim() + aYP.e.value.trim().substring(0, 63)
				}), !0
			}));
		return y9.tg(new vU([aXt.button])), y9
	}()), tj))
}

function aWv() {
	var aYk, a04;

	function abx() {
		u.y();
		var playedGame = aE.a4k && !aE.hu ? bC.a9l.a4A() : "",
			pe = bC.ac1(a04.a07());
		(aE.a4k && 0 < pe.length && pe === bC.t3.a9k || bC.aQq.a1X(pe)) && (__fx.replayHistory.save(playedGame), bC.ac2())
	}
	this.show = function(aby) {
		this.abz(aby), aYk.show(), this.resize()
	}, this.abz = function(aby) {
		0 === aE.a4k ? aby ? a04.a06(aby) : aE.a9X.length && a04.a06(aE.a9X) : (aE.hu || (bC.t3.a9k = bC.a9l.a4A()), a04.a06(bC.ac0(bC.t3.a9k)))
	}, this.a06 = function(pe) {
		a04.a06(pe)
	}, this.vH = function() {
		aYk.vH()
	}, this.resize = function() {
		aYk.resize(), a04.resize()
	}, this.a6w = function(ev) {
		2 === ev ? aYk.zi[0].u5() : abx()
	}, aYk = new zc(L(498), [new x("⬅️ " + L(50), function() {
		u.aXK(1)
	}), new x(L(499), function() {
		a04.a08()
	}), new x(L(500), function() {
		a04.a09()
	}), new x(L(501), function() {
		a04.clear()
	}), new x(L(502), function() {
		abx()
	})]), a04 = new zz(L(503)), aYk.zh.appendChild(a04.e)
}

function aWu() {
	var aXM, aXN, tj, y9;

	function ac3() {
		bA.aII !== bm.buffer.data[12].value ? (bA.dv(), u.v(8, 1, new wT(30))) : u.v(1)
	}
	this.show = function() {
			aXM.show(), this.resize()
		}, this.vH = function() {
			aXM.vH()
		}, this.resize = function() {
			aXM.resize(), aXN.resize()
		}, this.a6w = function(ev) {
			2 === ev && aXM.zi[0].u5()
		}, aXM = new zc(L(504), [new x("⬅️ " + L(50), ac3), new x(L(505), function() {
			u.y(), bm.s7.a0x(), u.v(2)
		})]), tj = [], (y9 = new tT).tW(L(506)), y9.tX(L(507)), tj.push(y9),
		function(tj) {
			var y9 = new tT,
				h = (y9.tW(L(492)), bA.data.aIZ());
			y9.td(new zY({
				wB: h,
				value: bA.data.aId(h)
			}, function(eU) {
				return bm.s7.q9(12, h[eU].split(":")[0]), !0
			})), tj.push(y9)
		}(tj),
		function(tj) {
			var y9 = new tT,
				ac6 = (y9.tW(L(532)), []);
			y9.tg(new vU([new x(L(491), function(e) {
				ba.ac7();
				for (var aC = 0; aC < ac6.length; aC++) ac6[aC].e.value = ba.aHk[aC];
				return bD.tp.zV(e), !0
			}).button]));
			for (var aC = 0; aC < ba.ac8.length; aC++) {
				y9.tX(ba.ac8[aC]);
				for (var g4 = 0; g4 < 2; g4++) {
					var eU = 2 * aC + g4,
						v3 = new v4({
							value: ba.aHk[eU],
							eU: -1
						});
					v3.e.ac9 = eU, ac6.push(v3), v3.e.addEventListener("keydown", function(e) {
						e.preventDefault();
						var code = e.code;
						e.target.value = code, ba.acA(e.target.ac9, code)
					}), g4 && (v3.e.style.marginLeft = "4%"), v3.e.style.width = "48%", y9.tg(v3)
				}
			}
			tj.push(y9)
		}(tj), (y9 = new tT).tW(L(508)), bm.buffer.data[1].wB = [L(509), L(510), L(511), L(512)], y9.td(new zY(bm.buffer.data[1])), tj.push(y9), (y9 = new tT).tW(L(513)), bm.buffer.data[9].wB = [L(510), L(514), L(515)], y9.td(new zY(bm.buffer.data[
			9])), tj.push(y9), (y9 = new tT).tW(L(516)), bm.buffer.data[11].wB = [L(517), L(9), L(518)], y9.td(new zY(bm.buffer.data[11])), tj.push(y9), (y9 = new tT).tW(L(519)), y9.tg(new vQ(bm.buffer.data[2])), tj.push(y9), (y9 = new tT).tW(L(
		520)), y9.tg(new vQ(bm.buffer.data[7])), tj.push(y9), (y9 = new tT).tW(L(521)), y9.tg(new vQ(bm.buffer.data[8])), tj.push(y9), (y9 = new tT).tW(L(522)), y9.tg(new v4(bm.buffer.data[5])), tj.push(y9), (y9 = new tT).tW(L(523)), y9.tg(new vQ(bm
			.buffer.data[13], L(524))), y9.tg(new vQ(bm.buffer.data[14], L(525))), tj.push(y9), (y9 = new tT).tW(L(526)), y9.td(new zY({
			wB: [L(527), L(528), L(529)],
			value: aa.aNN
		}, function(aC) {
			aa.aNN = aC
		})), tj.push(y9), (y9 = new tT).tW(L(530)), y9.tg(new vQ(bm.buffer.data[15])), y9.tX(L(531)), y9.tg(new v4(bm.buffer.data[16], 1, 0, function(e) {
			e.target.value = bO.j0(Math.floor(e.target.value), 0, 16)
		})), tj.push(y9), aXN = new th(aXM.zh, tj)
}

function aXB() {
	var aYk, aYl, aYm, tj;

	function aYn() {
		aYp(), 2 !== aE.data.spawningType || bD.tw.a7M(aE.data.spawningData) || (aE.data.spawningType = 0), 2 !== aE.data.spawningType && (aE.data.spawningData = null), u.aXL()[19] = null, u.a60()
	}

	function aYp() {
		2 === aE.data.spawningType && bD.tw.a7Y(aYm.a07(), aE.data.spawningData, bV.aPu - 1)
	}
	this.show = function() {
		aYk.show(), this.resize()
	}, this.vH = function() {
		aYk.vH()
	}, this.resize = function() {
		aYk.resize(), aYl.resize()
	}, this.a6w = function(ev) {
		2 === ev && aYk.zi[0].u5()
	}, aYk = new zc(L(533), [new x("⬅️ " + L(50), aYn)]), aYl = new th(aYk.zh, (function(tj) {
		var y9 = new tT,
			wB = (y9.tW(L(362)), [L(387), L(399), L(365)]),
			value = aE.data.spawningType;
		0 === aE.data.gameMode && (wB.splice(1, 1), 0 < value) && (value = 1);
		y9.td(new zY({
			wB: wB,
			value: value
		}, function(eU) {
			aYp(), aE.data.spawningType = eU, 0 === aE.data.gameMode && 1 === eU && (aE.data.spawningType = 2), 2 !== aE.data.spawningType || aE.data.spawningData || (aE.data.spawningData = new Uint16Array(2 * aE.fi)), u.v(24)
		})), tj.push(y9)
	}(tj = []), function(tj) {
		var y9 = new tT;
		y9.tW("My Spawn"), y9.tg(new vQ({
			value: aE.data.selectableSpawn
		}, L(534), function(value) {
			aE.data.selectableSpawn = value
		})), tj.push(y9)
	}(tj), function(tj) {
		var y9 = new tT,
			acC = (y9.tW("Seed"), new v4({
				eU: -1,
				value: aE.data.spawningSeed
			}, 1, 0, function(e) {
				var value = Math.abs(Math.floor(e.target.value)) % 16384;
				e.target.value = aE.data.spawningSeed = value
			}));
		y9.tg(acC), y9.tg(new vU([new x(L(387), function() {
			acC.e.value = aE.data.spawningSeed = Math.floor(16384 * Math.random())
		}).button])), tj.push(y9)
	}(tj), function(tj) {
		var y9;
		2 === aE.data.spawningType && ((y9 = new tT).tW("Data"), (aYm = new zz(0, 1, 0, 1)).a06(bD.pi.a9B(aE.data.spawningData, 2)), y9.tg(aYm), tj.push(y9))
	}(tj), tj))
}

function aWt() {
	var aXM, aay, aaz, zd;

	function acD(id) {
		0 !== a1.id || bm.buffer.data[140].value ? 0 === id ? u.v(8, 1, new wT(16)) : u.v(2) : u.z.aaq(u.wS, 0 === id ? 16 : 0)
	}
	this.show = function() {
		a1.a2.setState(12), aXM.show(), this.resize(), this.eq()
	}, this.vH = function() {
		aXM.vH()
	}, this.resize = function() {
		aXM.resize(), aay.resize()
	}, this.eq = function() {
		8 === ab.a61() && (bg.acI() ? aaz[2].u6 === bE.qm && aaz[2].u9(0) : aaz[2].u6 !== bE.qm && aaz[2].u9(bE.qm), aE.hu || aE.hv || !aN.tR(aE.fV) ? aaz[1].u6 !== bE.qm && aaz[1].u9(bE.qm) : aaz[1].u6 === bE.qm && aaz[1].u9(0), aE.hu || aE
			.hv || !ax.ig(aE.fV) ? aaz[0].u6 !== bE.qm && aaz[0].u9(bE.qm) : aaz[0].u6 === bE.qm && aaz[0].u9(0))
	}, this.a6w = function(ev) {
		2 === ev && aXM.zi[0].u5()
	}, aaz = [new x(L(535), function() {
		acD(0)
	}), new x(L(425), function() {
		u.v(16)
	}), new x(L(472), function() {
		u.v(17)
	}), new x(L(536), function() {
		u.z.aZe()
	}, 0, 0, 1), new x(L(498), function() {
		u.v(3, 1)
	}), new x(L(537), function() {
		u.v(18)
	}), new x(L(488), function() {
		u.v(31)
	}), new x(L(538), function() {
		u.z.a9o(2)
	}), new x(L(504), function() {
		acD(1)
	}), new x("🔒 " + L(496), function() {
		u.v(32)
	}), new x(L(539), function() {
		var a89, qM;
		(a89 = []).push(["Wiki", (qM = "https://territorial.io/") + "wiki/gold"]), a89.push(["Team Games", qM + "log/team"]), a89.push(["Battle Royale Games", qM + "log/br"]), a89.push(["1v1 Games", qM + "log/1v1"]), a89.push([
			"Zombie Games", qM + "log/zombies"
		]), a89.push(["Transactions", qM + "log/transactions"]), a89.push(["Changelog", qM + "changelog"]), 2 !== a1.id && a89.push(["Android App", bN.aIq]), 1 !== a1.id && a89.push(["iOS App", bN.a5x]), 0 === a1.id && a89.push([
			"Patreon", bN.aYi
		]), a89.push(["Terms", bN.acJ]), a89.push(["Privacy", bN.acK]), u.v(4, 1, new w(L(539), bD.tp.a88(a89), !1, [new x("⬅️ " + L(50), function() {
			u.v(1)
		})]))
	}), new x(L(540), function() {
		u.v(4, 1, new w(L(540), m.eC + "<br>" + b1.z.aXo("/changelog") + "<br><br><m>FX Client v" + __fx.version +
			"<br><a href='https://discord.gg/dyxcwdNKwK' target='_blank'>FX Client Discord server</a><br><a href='https://github.com/fxclient/FXclient' target='_blank'>Github repository</a></m>", !0, [new x("⬅️ " + L(50),
				function() {
					u.v(1)
				})]))
	}), new x(L(541), function() {
		u.v(4, 1, new w(L(541), L(548) + "<br>" + L(549), !1, [new x("⬅️ " + L(50), function() {
			u.v(1)
		}), new x(L(550), function() {
			a1.a2.a5r(), u.v(1)
		})]))
	}), new x("👁️ " + L(542), function() {
		a1.a2.a5s(), u.v(4, 1, new w(L(551), L(552) + " " + b1.z.aXo("/privacy"), !1, [new x("⬅️ " + L(50), function() {
			u.v(1)
		})]))
	})], zd = [new x("⬅️ " + L(50), function() {
		u.z.aIW()
	})], 8 === ab.a61() && (aaz.unshift(new x(L(410), function() {
		u.v(30)
	})), aaz.unshift(new x(L(545), function() {
		bg.acI() && (u.y(), bh.a6z(), bi.e2 = !0)
	}, 0, 1)), aaz.unshift(new x(L(546), function() {
		aE.hu || aE.hv || !aN.tR(aE.fV) || (bB.iD.sX(), u.y(), aN.hw && aN.a6z())
	}, 0, 1)), aaz.unshift(new x(L(547), function() {
		aE.hu || aE.hv || !ax.ig(aE.fV) || (bY.aAT(2), bB.iD.ia(), u.y(), aN.hw && aN.a6z())
	}, 0, 1))), 1 === a1.id && 5 <= a1.eC && aaz.push(new x(L(543), function() {
		a1.a2.a5t()
	})), aXM = new zc(L(544), zd), aay = new uN(aaz, aXM.zh)
}

function aXF() {
	var aYk, aYl, aYm, tj;

	function aYn() {
		aYp(), 2 !== aE.data.sResourcesType && (aE.data.sResourcesData = null), u.aXL()[19] = null, u.a60()
	}

	function aYp() {
		2 === aE.data.sResourcesType && bD.tw.a7Y(aYm.a07(), aE.data.sResourcesData, 2047)
	}
	this.show = function() {
		aYk.show(), this.resize()
	}, this.vH = function() {
		aYk.vH()
	}, this.resize = function() {
		aYk.resize(), aYl.resize()
	}, this.a6w = function(ev) {
		2 === ev && aYk.zi[0].u5()
	}, aYk = new zc(L(405), [new x("⬅️ " + L(50), aYn)]), aYl = new th(aYk.zh, (function(tj) {
		var y9 = new tT;
		y9.tW(L(362)), y9.td(new zY({
			wB: [L(363), L(364), L(365)],
			value: aE.data.sResourcesType
		}, function(eU) {
			aYp(), 2 !== eU || aE.data.sResourcesData || (aE.data.sResourcesData = new Uint16Array(aE.fi)), aE.data.sResourcesType = eU, u.v(28)
		})), tj.push(y9)
	}(tj = []), function(tj) {
		var y9;
		1 === aE.data.sResourcesType && ((y9 = new tT).tW("Value"), y9.tg(new v4({
			eU: -1,
			value: aE.data.sResourcesValue
		}, 1, 0, function(e) {
			var value = bO.j0(Math.floor(e.target.value), 0, 2047);
			e.target.value = aE.data.sResourcesValue = value
		})), tj.push(y9))
	}(tj), function(tj) {
		var y9;
		2 === aE.data.sResourcesType && ((y9 = new tT).tW("Data"), (aYm = new zz(0, 1, 0, 1)).a06(bD.pi.a9B(aE.data.sResourcesData, 2)), y9.tg(aYm), tj.push(y9))
	}(tj), tj))
}

function aXD() {
	var aYk, aYl, aYm, tj;

	function aYn() {
		aYp(), 2 !== aE.data.tIncomeType && (aE.data.tIncomeData = null), u.aXL()[19] = null, u.a60()
	}

	function aYp() {
		2 === aE.data.tIncomeType && bD.tw.a7Y(aYm.a07(), aE.data.tIncomeData, 255)
	}
	this.show = function() {
		aYk.show(), this.resize()
	}, this.vH = function() {
		aYk.vH()
	}, this.resize = function() {
		aYk.resize(), aYl.resize()
	}, this.a6w = function(ev) {
		2 === ev && aYk.zi[0].u5()
	}, aYk = new zc(L(403), [new x("⬅️ " + L(50), aYn)]), aYl = new th(aYk.zh, (function(tj) {
		var y9 = new tT;
		y9.tW(L(362)), y9.td(new zY({
			wB: [L(363), L(364), L(365)],
			value: aE.data.tIncomeType
		}, function(eU) {
			aYp(), 2 !== eU || aE.data.tIncomeData || (aE.data.tIncomeData = new Uint8Array(aE.fi), aE.data.tIncomeData.fill(32)), aE.data.tIncomeType = eU, u.v(26)
		})), tj.push(y9)
	}(tj = []), function(tj) {
		var y9;
		1 === aE.data.tIncomeType && ((y9 = new tT).tW("Value"), y9.tg(new v4({
			eU: -1,
			value: aE.data.tIncomeValue
		}, 1, 0, function(e) {
			var value = bO.j0(Math.floor(e.target.value), 0, 255);
			e.target.value = aE.data.tIncomeValue = value
		})), tj.push(y9))
	}(tj), function(tj) {
		var y9;
		2 === aE.data.tIncomeType && ((y9 = new tT).tW("Data"), (aYm = new zz(0, 1, 0, 1)).a06(bD.pi.a9B(aE.data.tIncomeData, 4)), y9.tg(aYm), tj.push(y9))
	}(tj), tj))
}

function aX5() {
	var aXM, aXN, tj;
	this.show = function() {
		aXM.show(), this.resize()
	}, this.vH = function() {
		aXM.vH()
	}, this.resize = function() {
		aXM.resize(), aXN.resize()
	}, this.a6w = function(ev) {
		2 === ev && aXM.zi[0].u5()
	}, aXM = new zc(L(537), [new x("⬅️ " + L(50), function() {
		u.a60()
	})]), aXN = new th(aXM.zh, ((tj = []).push(function() {
		function aXu() {
			abv.button.textContent = L(234), acN.e.readOnly = !1, acO.e.readOnly = !1, aXt.u9(1), aXt.button.style.color = bE.qa
		}
		var y9 = new tT,
			acM = (y9.tb(b1.z.aXo("/wiki/transactions"), "0.75em").style.marginBottom = "0.8em", y9.tW(L(553)), new v4({
				value: bm.buffer.data[105].value,
				eU: -1
			})),
			acN = (acM.e.readOnly = !0, y9.tg(acM), y9.tW(L(450), "0.8em"), new v4(bm.buffer.data[148], 0, void 0, function(e) {
				aXs(bm.buffer.data[149].value, e.target.value)
			})),
			acO = (y9.tg(acN), y9.tW(L(454), "0.8em"), new v4(bm.buffer.data[149], 1, void 0, function(e) {
				aXs(e.target.value, bm.buffer.data[148].value)
			})),
			abv = (y9.tg(acO), new x(L(234), function(e) {
				return e.textContent === L(234) ? (e.textContent = L(172), acN.e.readOnly = !0, acO.e.readOnly = !0, aXt.u9(0), aXt.button.style.color = bE.rg, bm.s7.q9(149, acO.e.value), aXs(bm.buffer.data[149].value, bm
					.buffer.data[148].value)) : aXu(), !0
			})),
			aXt = (y9.tg(new vU([abv.button])), new x(L(22), function(e) {
				var pe, gD;
				return acN.e.readOnly && b1.z.er(0) && (pe = bm.buffer.data[148].value, gD = parseInt(bm.buffer.data[149].value, 10), u.aWn.send(gD, pe, function() {
					bD.tp.zV(e), aXu(), b1.aXv.aXw({
						action: 0,
						pm: pe,
						value: gD
					})
				})), !0
			}, 1)),
			tY = y9.tX(),
			aXs = (y9.tX(L(554)).style.fontWeight = "bold", function(gD, pe) {
				tY.innerHTML = u.z.aXx(gD, bm.buffer.data[105].value, pe)
			});
		return y9.tg(new vU([aXt.button])), aXs(bm.buffer.data[149].value, bm.buffer.data[148].value), y9
	}()), tj))
}

function c5() {
	"function" != typeof Math.log2 && (Math.log2 = function(fs) {
		return Math.log(fs) / Math.log(2)
	}), "function" != typeof Math.log10 && (Math.log10 = function(fs) {
		return Math.log(fs) / Math.log(10)
	}), "function" != typeof Math.sign && (Math.sign = function(fs) {
		return 0 < fs ? 1 : fs < 0 ? -1 : 0
	})
}

function cr() {
	var aFO, acQ, acR, acS, acP = !1;

	function acT() {
		acP = !0, aFO = -1, acQ = new Array(4);
		for (var aC = 3; 0 <= aC; aC--) acQ[aC] = !1;
		var a24 = Math.floor(1 + .02 * i.min);
		acR = new Array(4), (acS = new Array(4))[1] = acS[3] = acR[0] = acR[2] = 0, acS[0] = acR[3] = -a24, acR[1] = acS[2] = a24
	}

	function acU() {
		if (-1 !== aFO)
			if (0 !== aE.a4k && aI.oU()) {
				for (var acV = !1, aC = 3; 0 <= aC; aC--) acQ[aC] && (acV = !0, jS += acR[aC], jT += acS[aC], ag.a6O(acR[aC], acS[aC]), aT.aF4());
				acV ? bi.e2 = !0 : at.oK()
			} else at.oK()
	}
	this.a6u = function(eU) {
		0 !== aE.a4k && aI.oU() && (acP || acT(), acQ[eU] = !0, -1 === aFO) && (aFO = setInterval(acU, 20), acU())
	}, this.a6x = function(eU) {
		if (0 !== aE.a4k && (acP || acT(), acQ[eU] = !1, -1 !== aFO)) {
			for (var acV = !1, aC = 3; 0 <= aC; aC--) acV = acV || acQ[aC];
			acV || this.oK()
		}
	}, this.oK = function() {
		if (acP && -1 !== aFO) {
			for (var aC = 3; 0 <= aC; aC--) acQ[aC] = !1;
			clearInterval(aFO), aFO = -1
		}
	}
}

function cs() {
	this.z = new acW, this.nT = new acX, this.s5 = new acY, this.aJw = new acZ, this.es = new aca, this.aXv = new acb, this.sq = new acc, this.aa8 = new acd, this.aBl = new ace, this.acf = new acg, this.ach = new aci, this.acj = new ack, this.acl =
		new acm, this.dv = function() {
			this.z.dv()
		}
}

function acW() {
	var aco, acp;
	this.aNR = 4, this.acn = null, this.a69 = 0, this.fJ = 0;

	function acy() {
		return 0 === aa.aNN ? m.eH ? 1 : 0 : aa.aNN - 1
	}

	function ad0(od, a66, acz) {
		acp[od].acP = !0, acu(od), aco[od] = new ad3, aco[od].dv(od, a66, acz)
	}

	function ad1(aC) {
		return acp[aC].acP && aco[aC].ad1()
	}

	function acu(od) {
		acp[od].el = bi.el, acp[od].acr = !1
	}
	this.dv = function() {
		this.acn = new Array(this.aNR), this.acn[0] = "territorial.io", this.acn[1] = "1.territorial.io", this.acn[2] = "4.territorial.io", this.acn[3] = "5.territorial.io", aco = new Array(this.aNR), acp = new Array(this.aNR);
		for (var aC = this.aNR - 1; 0 <= aC; aC--) acp[aC] = {
			acP: !1,
			el: 0,
			acr: !1
		};
		this.aNS(0, 0, 0)
	}, this.acs = function(aC) {
		return aco[aC]
	}, this.eq = function() {
		for (var aC = this.aNR - 1; 0 <= aC; aC--) this.er(aC) && bi.el > acp[aC].el + 15e3 && (b1.s5.act(aC, acp[aC].acr), acu(aC));
		!this.er(0) && bi.el > acp[0].el + 8e3 && (acp[0].el = bi.el, this.aNS(0, 0, 0))
	}, this.aa5 = function(id) {
		return this.aNS(0, id, 0) && this.acv(0)
	}, this.acw = function(acx) {
		return acx ? aa.aNO : acy()
	}, this.a5H = function() {
		return acy() ? "game.territorial.io" : "territorial.io"
	}, this.aXo = function(a4j) {
		a4j = this.a5H() + a4j;
		return "<a href='https://" + a4j + "' target='_blank'>" + a4j + "</a>"
	}, this.aNS = function(od, a66, acx) {
		acx = this.acw(acx);
		if (acp[od].acP) {
			if (aco[od].ad1()) return aco[od].ad2(a66), aco[od].er();
			aco[od].vH()
		}
		return ad0(od, a66, acx), !1
	}, this.ad4 = function(od, a66) {
		console.log("Connection to Server " + od), b1.es.ad5(od)
	}, this.acv = function(aC) {
		return this.er(aC) && aco[aC].acv()
	}, this.ad6 = function(aC) {
		aco[aC].ad6()
	}, this.er = function(aC) {
		return acp[aC].acP && aco[aC].er()
	}, this.send = function(od, aD) {
		0 !== od && acu(od), aco[od].send(aD)
	}, __fx.customLobby.setSendFunction(this.send), this.a6f = function(od) {
		8 === ab.a61() && (acp[od].acr = !0, b1.nT.ad7 = !0)
	}, this.close = function(od, ad8) {
		ad1(od) && aco[od].close(ad8)
	}, this.aO2 = function(od, ad8) {
		p.a6D(ad8), ad1(od) && aco[od].close(ad8)
	}, this.a6E = function(ad8) {
		for (var aC = this.aNR - 1; 0 <= aC; aC--) this.close(aC, ad8)
	}, this.ad9 = function(od, ad8) {
		for (var aC = this.aNR - 1; 0 <= aC; aC--) aC !== od && this.close(aC, ad8)
	}, this.a9m = function() {
		0 === this.a69 && (aE.lT || aE.hu) || this.close(this.a69, 3246)
	}, this.adA = function(od, e) {
		aco[od].vH(), p.a5y(od, e.code)
	}
}

function acX() {
	this.ad7 = !1, this.eq = function() {
		bi.l6() % 250 != 249 || aE.hu || aE.hv || (b1.es.adB(+(this.ad7 && ah.nl[aE.fV]), am.lf + bQ.z.mz), this.ad7 = !1)
	}
}

function ace() {
	this.aO4 = function(od, aD) {
		bK.dv(aD), 0 === bK.size ? b1.z.aO2(od, 3205) : __fx.customLobby.isCustomMessage(aD) || ((0 === bK.sr(1) ? function(od) {
			var adG = bK.sr(6);
			0 === adG ? function(od) {
					if (0 === od && 8 !== ab.a61()) {
						u.z.abZ();
						for (var adY = bK.sr(12), adZ = bK.sr(6), h = new Array(adY), aC = 0; aC < adY; aC++) h[aC] = bK.sr(adZ);
						aU.aFU(h)
					}
				}(od) : 2 === adG ? b1.acf.adI(od) : 3 === adG || 4 === adG ? ay.dv() : 5 === adG ? b1.ach.adJ() : 9 === adG ? b1.ach.adK(od) : 10 === adG ? b1.acj.adL() : 11 === adG ? b1.ach.adM(od) : 12 === adG ? b1.acj.adN() :
				13 === adG ? b1.acl.adO() : 14 === adG ? b1.acl.adP() : 15 === adG ? b1.ach.adQ() : 16 === adG ? b1.acf.adR(od) : 17 === adG ? b1.acf.adS(od) : 19 === adG ? b1.acf.adT(od) : 20 === adG ? b1.ach.adU(od) : 21 !== adG &&
				22 !== adG && (23 === adG ? b1.ach.adV(od) : 24 === adG ? b1.acf.adW(od) : 25 === adG && b1.acj.adX())
		} : function(od) {
			if (8 !== ab.a61() && !ay.aO6(od, bK.aD)) return;
			if (od !== b1.z.a69) b1.z.aO2(od, 3244);
			else if (0 === bK.sr(1)) bi.a4z.ada(bK.aD);
			else {
				var aC, od = bK.sr(2);
				if (0 === od) {
					var sS, s5 = bK.sr(9);
					0 !== ah.nl[s5] && 0 !== ah.nl[aE.fV] && (sS = bK.sr(10), aO.sR(s5, aE.fV, sS), ag.tP(s5, 1, sS))
				} else if (1 === od) ! function() {
					var s5 = bK.sr(9);
					0 !== ah.nl[s5] && 0 !== ah.nl[aE.fV] && b6.aSs(0, [s5], !0) && aO.sj(s5, 1)
				}();
				else if (2 === od) ! function() {
					var s5 = bK.sr(9),
						target = bK.sr(9);
					0 !== ah.nl[s5] && 0 !== ah.nl[target] && 0 !== ah.nl[aE.fV] && b6.aSs(1, [s5], !0) && (ag.tP(s5, 3, 96), ag.tP(target, 4, 96), aO.aBs(s5, target))
				}();
				else if (m.aA && !m.aB) {
					var fl = 540;
					for (bG.a8(17287), bG.a9(1, 0), bG.a9(6, 10), fl = Math.min(bB.s1.st.length, 540), aC = 0; aC < fl; aC++) bG.adg(32, bB.s1.st[aC]);
					b1.z.send(b1.z.a69, bG.aD)
				}
			}
		})(od), bi.adF())
	}
}

function ack() {
	this.adL = function() {
		bm.z.a0m(), bm.s7.q9(105, bI.fC.wU(bI.fC.wV(5))), bm.s7.q9(106, bI.fC.wU(bI.fC.wV(15))), bm.s7.q9(109, 0), bm.s7.q9(108, bm.buffer.data[109].value), bm.s7.q9(111, bm.buffer.data[109].value + 1), bm.s7.q9(107, 0), bm.s7.q9(110, "")
	}, this.adX = function() {
		var id = bK.sr(8),
			pe = bJ.a1I.a1X(7);
		0 === id && (bm.z.a0r(pe, bm.buffer.data[106].value), new aVB(L(555, [pe])))
	}, this.adN = function() {
		var data;
		bK.size < bG.adh(29) ? b1.z.aO2(0, 3254) : ((data = {
			wR: bK.sr(30),
			a11: bK.sr(16),
			a12: bK.sr(30),
			a13: bK.sr(30),
			a14: bK.sr(30),
			a15: bK.adi(32),
			username: bJ.a1I.a1X(5),
			a16: bJ.a1I.a1X(3),
			a17: bJ.a1I.a1X(3),
			a18: bK.adi(32),
			a19: bK.adi(32),
			a1A: bK.sr(30),
			a1B: bK.adi(32),
			a1C: bK.adi(32),
			a1D: bK.adi(32),
			a1E: bK.adi(32),
			aYD: bK.adi(32),
			aYE: bK.adi(30),
			aYa: bK.adi(32),
			aYb: bJ.a1I.a1X(3),
			aYU: bK.adi(2),
			aYW: bK.adi(10),
			aYS: bJ.a1I.a1X(8),
			aYV: bK.adi(5),
			aXq: bK.sr(30),
			aY5: bK.sr(30),
			a5L: bK.adi(32),
			aYI: bK.sr(3),
			aYH: bK.sr(8),
			aYB: bK.sr(30),
			aYC: bK.adi(32),
			aYG: bK.sr(1),
			aYO: bJ.a1I.a1X(6),
			aYJ: bK.sr(1),
			aYK: bK.sr(1),
			aY6: bK.sr(16),
			aY7: bK.sr(5),
			aY8: bK.sr(1),
			adj: bK.sr(1),
			aY9: bK.sr(23),
			aY0: bK.sr(30),
			aYc: bK.sr(1),
			aYd: bK.sr(1)
		}).aYc && (data.aYe = bK.adi(32), data.aYf = bK.sr(30), data.aYg = bK.sr(30), data.aYh = bK.sr(1)), data.adj && (data.aY9 = -data.aY9), 8 === u.wS && (25 === u.a65().aa4 ? (data.aXO = !0, u.z.aX2 = data, u.a65().aIV(25, !1)) : (
			data.aXO = !1, bm.s7.q9(160, +(data.aYc && data.aYh)), data.pm = bm.buffer.data[105].value, u.z.aWz = data, bm.s7.a10(data), u.a65().aIV(16, !0))))
	}
}

function acm() {
	this.adO = function() {
		var aC;
		if (bK.size < bG.adh(23)) b1.z.aO2(0, 3259);
		else {
			var wj = bK.sr(6),
				fl = bK.sr(10),
				data = [];
			if (9 === wj || 10 === wj || 11 === wj || 13 === wj) {
				for (aC = 0; aC < fl; aC++) data.push([bK.sr(30), bJ.a1I.a1X(5), bK.adi(32), 0, bK.sr(30)]);
				8 === u.wS && u.a65().aIV(21, !0, {
					wj: wj,
					data: data
				})
			} else if (12 === wj) {
				for (aC = 0; aC < fl; aC++) data.push([bK.sr(20), bK.sr(30), bK.sr(30), bK.adi(32), bK.sr(30), bJ.a1I.a1X(5), bJ.a1I.a1X(5)]);
				8 === u.wS && u.a65().aIV(21, !0, {
					wj: wj,
					data: data
				})
			} else {
				var ip = bK.sr(16);
				if (bK.adk(39 + 16 * ip + fl * (0 === wj ? 111 : 1 === wj ? 101 : 2 === wj || 3 === wj ? 127 : 212))) {
					if (0 === wj)
						for (aC = 0; aC < fl; aC++) data.push([bK.sr(30), bJ.a1G.a1K(bK.sr(5)), bK.sr(16), bK.sr(30), bK.sr(30)]);
					else if (1 === wj)
						for (aC = 0; aC < fl; aC++) data.push([bK.sr(16), bJ.a1G.a1K(bK.sr(3)), bK.sr(16), bJ.a1G.a1K(bK.sr(5)), bK.sr(31), bK.sr(30)]);
					else if (2 === wj || 3 === wj)
						for (aC = 0; aC < fl; aC++) data.push([bK.sr(30), bJ.a1G.a1K(bK.sr(5)), bK.adi(32), bK.sr(30), bK.sr(30)]);
					else
						for (aC = 0; aC < fl; aC++) data.push([bK.sr(20), bK.sr(30), bK.sr(30), bK.sr(30), bK.sr(30), bK.adi(32), bK.sr(30), bJ.a1G.a1K(bK.sr(5)), bJ.a1G.a1K(bK.sr(5))]);
					8 === u.wS && u.a65().aIV(21, !0, {
						wj: wj,
						data: data
					})
				} else b1.z.aO2(0, 3260)
			}
		}
	}, this.adP = function() {
		if (bK.size < bG.adh(29)) b1.z.aO2(0, 3265);
		else {
			var adl = bK.sr(4),
				adm = bK.sr(7),
				adn = bK.sr(11);
			if (bK.adk(29 + 16 * adm + 16 * adn + 11 * adl)) {
				for (var data = [], aC = 0; aC < adl; aC++) {
					for (var a5b = bJ.a1G.a1K(bK.sr(3)), ado = bK.sr(8), aZE = [], g4 = 0; g4 < ado; g4++) aZE.push(bK.sr(16));
					data.push({
						name: "[" + a5b + "]",
						aZE: aZE
					})
				}
				8 === u.wS && u.a65().aIV(23, !0, data)
			} else b1.z.aO2(0, 3266)
		}
	}
}

function acg() {
	function ads() {
		var id = bK.sr(3);
		return 0 === id ? {
			id: id,
			pm: bK.sr(30),
			pn: adt(),
			s: bJ.a1I.a1X(8)
		} : 1 === id ? {
			id: id,
			pm: bK.sr(30),
			pn: adt(),
			aKV: bK.sr(3),
			value: bK.sr(30),
			target: bK.sr(30),
			po: adt()
		} : 2 === id ? {
			id: id,
			pm: bK.sr(30),
			pn: adt(),
			aKV: bK.sr(3)
		} : 3 === id ? {
			id: id,
			pm: bK.sr(30),
			pn: adt(),
			aKV: bK.sr(3),
			value: bK.sr(4),
			target: bK.sr(30),
			po: adt()
		} : 4 === id ? {
			id: id,
			pm: bK.sr(30),
			pn: adt(),
			aKV: bK.sr(3),
			target: bK.sr(30),
			po: adt(),
			aKX: bK.sr(1)
		} : 5 === id ? {
			id: id,
			aKV: bK.sr(6)
		} : 6 === id ? {
			id: id,
			value: bK.sr(17)
		} : null
	}

	function adt() {
		return bK.sr(1) ? bJ.a1I.a1X(5) : null
	}
	this.adI = function(od) {
		if (od !== b1.z.fJ) b1.z.close(od, 3239);
		else if (6 !== ab.a61()) b1.z.close(od, 3271);
		else {
			bq.dv(), bq.z.xE = bK.sr(10), bq.tj.aJp();
			for (var playerCount = bK.sr(16), g4 = 0; g4 < playerCount; g4++) bq.pu.aJF(bK.sr(30), bJ.a1I.a1X(5), bK.sr(4), bK.sr(30), bK.sr(7), bK.sr(16), bK.sr(18), bK.sr(11), bK.sr(12), bK.sr(6), bK.sr(13), bK.sr(1));
			u.v(29), bq.z.aL0(!0)
		}
	}, this.adR = function(od) {
		if (od !== b1.z.fJ) b1.z.close(od, 3239);
		else if (bq.fI) {
			bq.z.aKz[0] = bK.sr(20), bq.z.aKz[1] = bK.sr(20);
			for (var adp = bK.sr(20), g4 = 0; g4 < adp; g4++) {
				var id = bK.sr(3);
				0 === id ? bq.pu.aJF(bK.sr(30), bJ.a1I.a1X(5), 0, 1234566, 127, 0, bK.sr(18), 0, bK.sr(12), 0, 0, 0) : 1 === id ? bq.pu.aJZ(bK.sr(16), bK.sr(16), bK.sr(13), bK.sr(1)) : 2 === id ? bq.pu.aJV(bK.sr(16), bJ.a1I.a1X(5)) : 3 === id ?
					bq.pu.aJX(bK.sr(16)) : 4 === id ? bq.pu.aJO(bK.sr(16), bK.sr(4), bK.sr(30), bK.sr(7), bK.sr(16), bK.sr(11), bK.sr(18)) : 5 === id ? bq.pu.aJQ(bK.sr(16), bK.sr(1)) : 6 === id && bq.pu.aJP(bK.sr(16), bK.sr(6))
			}
			bq.z.xE = bK.sr(10);
			for (var adq = bK.sr(10), aC = 0; aC < adq; aC++) {
				var yf = bK.sr(13),
					abU = bK.sr(10),
					aJd = bK.sr(10),
					aIw = bq.z.aIw;
				if (aIw.aJd = aJd, aIw.a69 = bK.sr(10), aIw.aKK = bK.sr(10), aIw.fR = bK.sr(6), aIw.mapSeed = bK.sr(14), aIw.xu = bK.sr(4), aIw.yL = bK.sr(1), aIw.spawningSeed = bK.sr(14), aIw.a5I = bK.sr(30) - 1, aIw.aJe = null, 8 === aIw.xu) {
					aIw.aJe = new Array(aJd);
					for (g4 = 0; g4 < aJd; g4++) aIw.aJe[g4] = bK.sr(9)
				}
				yf = bq.pu.aJa(yf);
				if (bq.aIw.e3(yf, abU, aJd)) return;
				bq.pu.aJg(yf, abU, aJd, aIw.aJe)
			}
			var adr = bK.sr(13);
			adr && bq.pu.aJj(adr), bq.tj.aJp(), bq.z.aK8()
		} else b1.z.close(od, 3251)
	}, this.adW = function(od) {
		od === b1.z.fJ && bq.fI && bq.tj.aJz(bK.sr(13), bK.sr(1))
	}, this.adS = function(od) {
		if (od !== b1.z.fJ) b1.z.close(od, 3272);
		else if (bq.fI) {
			for (var q2 = bq.z.q2, yu = (bq.z.q3 = bK.sr(20), bK.sr(6)), aC = 0; aC < yu; aC++) {
				var aMq = ads();
				bq.q0.aMp(aMq), bq.q0.aMv(aMq), q2.push(aMq)
			}
			q2.length > bq.z.qB && q2.splice(0, q2.length - bq.z.qB), bq.z.aL6()
		} else b1.z.close(od, 3273)
	}, this.adT = function(od) {
		var aMq;
		od !== b1.z.fJ ? b1.z.close(od, 3276) : bq.fI ? (aMq = ads(), bq.q0.aMp(aMq), bq.message.aJr(aMq)) : b1.z.close(od, 3277)
	}
}

function aci() {
	this.adJ = function() {
		for (var id = bK.sr(20), colors = new Array(11), aC = 0; aC < 11; aC++) colors[aC] = new Uint8Array([bK.sr(8), bK.sr(8), bK.sr(8)]);
		var ex = bJ.a1I.a1X(8);
		bX.ee.eu({
			id: id,
			colors: colors,
			ex: ex
		})
	}, this.adU = function(od) {
		var adu = bK.sr(3),
			fo = bK.sr(5),
			fo = bl.adv.adw(fo, bK.sr(30), bK.sr(30), bK.sr(30));
		b1.es.adx(od, fo, adu, 0)
	}, this.adK = function(od) {
		this.adU(od), bm.s7.q9(183, bI.fC.wU(bI.fC.wV(15))), 0 === od && 0 === bm.buffer.data[105].value.length ? b1.es.et(0) : b1.aXv.ady(od), 4 === b1.z.acs(od).adz() ? 6 === ab.a61() && b1.aJw.aNT(od) : 5 !== b1.z.acs(od).adz() || 8 !== ab
			.a61() && 10 !== ab.a61() || b1.s5.aNx()
	}, this.adM = function(od) {
		var id = bK.sr(6);
		1 === id ? (bm.s7.q9(160, bK.sr(30)), b1.z.ad6(od), aU.aFQ || b1.es.et(1), bA.aIR(), 8 === u.wS && u.a65().aaH()) : 21 === id ? 8 === u.wS && u.a65().aIV(17) : 22 === id && (bm.s7.q9(106, bm.buffer.data[110].value), bm.s7.q9(110, ""),
			8 === u.wS) && u.a65().aIV(15)
	}, this.adQ = function() {
		var fl = bK.sr(16),
			ae0 = bK.sr(16);
		if (bK.adk(55 + 10 * fl + 16 * ae0)) {
			for (var h = [], aC = 0; aC < fl; aC++) h.push(bJ.a1G.a1K(bK.sr(10)));
			bA.aIU(h)
		} else b1.z.aO2(0, 3270)
	}, this.adV = function(od) {
		for (var adu = bK.sr(3), fo = bK.sr(5), adu = {
				adu: adu,
				uL: bl.adv.adw(fo, bK.sr(30), bK.sr(30), bK.sr(30))
			}, fo = bK.adi(32), ae1 = [], aC = 0; aC < 17; aC++) ae1.push(new Uint8Array(bK.sr(16)));
		for (aC = 0; aC < 17; aC++)
			for (var h = ae1[aC], fl = h.length, ij = 0; ij < fl; ij++) h[ij] = bK.adi(8);
		bx.show(ae1, fo, od, adu)
	}
}

function acY() {
	this.act = function(od, acr) {
		bG.a8(11), bG.a9(1, 0), bG.a9(6, 4), bG.a9(1, acr ? 1 : 0), bG.a9(3, 0 === aE.a4k ? bq.fI ? 6 : 0 : aE.hu ? 1 : aE.lT ? 7 : aE.lR < 7 ? 2 : 8 === aE.lR ? 4 : 9 === aE.lR ? 5 : 3), b1.z.send(od, bG.aD)
	}, this.aNx = function() {
		bG.a8(59), bG.a9(1, 0), bG.a9(6, 5), bG.a9(8, b1.z.fJ), bG.a9(10, ay.aKK), bG.a9(10, ay.aNl), bG.a9(10, m.eJ), bG.a9(14, m.e7), b1.z.send(b1.z.a69, bG.aD)
	}, this.s6 = function(fX) {
		bG.a8(27), bG.a9(1, 1), bG.a9(4, 0), bG.a9(22, fX), b1.z.send(b1.z.a69, bG.aD)
	}, this.s8 = function(jR, kI) {
		bG.a8(25), bG.a9(1, 1), bG.a9(4, 1), bG.a9(10, jR), bG.a9(10, kI), b1.z.send(b1.z.a69, bG.aD)
	}, this.sC = function(jR, sA) {
		bG.a8(24), bG.a9(1, 1), bG.a9(4, 2), bG.a9(10, jR), bG.a9(9, sA), b1.z.send(b1.z.a69, bG.aD)
	}, this.sE = function(jR, sD) {
		bG.a8(42), bG.a9(1, 1), bG.a9(4, 3), bG.a9(10, jR), bG.a9(27, sD), b1.z.send(b1.z.a69, bG.aD)
	}, this.sI = function(jR, o9) {
		bG.a8(31), bG.a9(1, 1), bG.a9(4, 4), bG.a9(10, jR), bG.a9(16, o9), b1.z.send(b1.z.a69, bG.aD)
	}, this.sO = function(o9, sD) {
		bG.a8(48), bG.a9(1, 1), bG.a9(4, 11), bG.a9(16, o9), bG.a9(27, sD), b1.z.send(b1.z.a69, bG.aD)
	}, this.sQ = function(kI) {
		bG.a8(15), bG.a9(1, 1), bG.a9(4, 5), bG.a9(10, kI), b1.z.send(b1.z.a69, bG.aD)
	}, this.sU = function(eU) {
		bG.a8(15), bG.a9(1, 1), bG.a9(4, 6), bG.a9(10, eU), b1.z.send(b1.z.a69, bG.aD)
	}, this.sW = function(sV) {
		bG.a8(6), bG.a9(1, 1), bG.a9(4, 7), bG.a9(1, sV), b1.z.send(b1.z.a69, bG.aD)
	}, this.sY = function() {
		bG.a8(5), bG.a9(1, 1), bG.a9(4, 8), b1.z.send(b1.z.a69, bG.aD)
	}, this.sZ = function(jR, fX, kI) {
		bG.a8(47), bG.a9(1, 1), bG.a9(4, 10), bG.a9(10, jR), bG.a9(10, kI), bG.a9(22, fX), b1.z.send(b1.z.a69, bG.aD)
	}, this.sh = function(ae2, ae3) {
		bG.a8(24), bG.a9(1, 1), bG.a9(4, 15), bG.a9(9, ae3), bG.a9(10, ae2), b1.z.send(b1.z.a69, bG.aD)
	}, this.sk = function(aBl) {
		bG.a8(14), bG.a9(1, 1), bG.a9(4, 14), bG.a9(9, aBl), b1.z.send(b1.z.a69, bG.aD)
	}, this.so = function(ae4, target) {
		var aC, fl = ae4.length;
		for (bG.a8(14 + 9 * fl), bG.a9(1, 1), bG.a9(4, 13), bG.a9(9, target), aC = 0; aC < fl; aC++) bG.a9(9, ae4[aC]);
		b1.z.send(b1.z.a69, bG.aD)
	}
}

function acb() {
	this.ae5 = function() {
		bG.a8(39), bG.a9(1, 0), bG.a9(6, 16), b1.es.ae6(), b1.z.send(0, bG.aD)
	}, this.ady = function(od) {
		bG.a8(127), bG.a9(1, 0), bG.a9(6, 17), bJ.fC.a1W(bm.buffer.data[105].value, 5), bJ.fC.a1W(bm.buffer.data[106].value, 15), b1.z.send(od, bG.aD)
	}, this.aaI = function() {
		bG.a8(97), bG.a9(1, 0), bG.a9(6, 18), bJ.fC.a1W(bm.buffer.data[110].value, 15), b1.z.send(0, bG.aD)
	}, this.aYQ = function(a8l) {
		var fl = a8l.pe.length;
		bG.a8(21 + 16 * fl), bG.a9(1, 0), bG.a9(6, 29), bG.a9(6, a8l.action), bG.a9(8, fl), bI.a1G.a1V(a8l.pe), b1.z.send(0, bG.aD)
	}, this.abw = function(a15, colors, ae8, ex) {
		bH.dv(), bH.a9(1, 0), bH.a9(6, 16), bH.a9(20, Math.min(a15, 1e6));
		for (var aC = 0; aC < 11; aC++)
			for (var g4 = 0; g4 < 3; g4++) bH.a9(8, colors[aC][g4]);
		a15 = bA.data.aIY(ae8.trim());
		bH.a9(8, -1 === a15 ? 255 : a15), bI.a1I.a4A(ex.trim().substring(0, 180), 8, bH), b1.z.send(0, bH.ae9())
	}, this.aY1 = function(data) {
		bG.a8(43), bG.a9(1, 0), bG.a9(6, 25), bG.a9(6, data.action), bJ.fC.a1W(data.pm, 5), b1.z.send(0, bG.aD)
	}, this.aXw = function(data) {
		bG.a8(75), bG.a9(1, 0), bG.a9(6, 27), bG.a9(6, data.action), bJ.fC.a1W(data.pm, 5), bG.adg(32, data.value), b1.z.send(0, bG.aD)
	}
}

function acc() {
	this.sp = function() {
		for (var fl = aE.l9, a4V = bU.result.a4V, m4 = a4V.length, a5U = (bG.a8(17 + 16 * fl + 33 * m4), bG.a9(1, 1), bG.a9(4, 12), bG.a9(10, m4), bG.a9(1, +(2 === aE.a4i)), bG.a9(1, aE.a58 % 2), ah.a5U), aC = 0; aC < fl; aC++) bG.a9(16, a5U[
		aC]);
		for (var hZ = ah.hZ, aC = 0; aC < m4; aC++) {
			var hJ = a4V[aC];
			bG.a9(9, hJ), bG.a9(24, hZ[hJ])
		}
		b1.z.send(b1.z.a69, bG.aD)
	}
}

function acd() {
	this.aa9 = function(wj, wk, wl) {
		bG.a8(75), bG.a9(1, 0), bG.a9(6, 21), bG.a9(6, wj), bG.a9(1, +(wk < 0)), bG.a9(1, +(wl < 0)), bG.a9(30, Math.abs(wk)), bG.a9(30, Math.abs(wl)), b1.z.send(0, bG.aD)
	}, this.aaA = function(wj, aaB, aaC) {
		bG.a8(18 + 16 * aaB.length + 30), bG.a9(1, 0), bG.a9(6, 22), bG.a9(6, wj), b1.es.aeA(aaB), bG.a9(30, aaC), b1.z.send(0, bG.aD)
	}, this.aaF = function(wj, aaB, aaC) {
		bG.a8(73), bG.a9(1, 0), bG.a9(6, 28), bG.a9(6, wj), bJ.fC.a1W(aaB, 5), bG.a9(30, aaC), b1.z.send(0, bG.aD)
	}, this.aaD = function(aZD, a5a) {
		for (var fl = a5a.length, ip = 0, aC = 0; aC < fl; aC++) ip += a5a[aC].length;
		for (bG.a8(21 + 3 * fl + 16 * ip), bG.a9(1, 0), bG.a9(6, 23), bG.a9(3, aZD), bG.a9(4, fl), bG.a9(7, ip), aC = 0; aC < fl; aC++) bG.a9(3, a5a[aC].length), bI.a1G.a1V(a5a[aC]);
		b1.z.send(0, bG.aD)
	}, this.aaE = function(aZD, wk, wl) {
		bG.a8(52), bG.a9(1, 0), bG.a9(6, 24), bG.a9(3, aZD), bG.a9(1, +(wk < 0)), bG.a9(1, +(wl < 0)), bG.a9(20, Math.abs(wk)), bG.a9(20, Math.abs(wl)), b1.z.send(0, bG.aD)
	}
}

function acZ() {
	this.aNT = function(od) {
		var username = bm.buffer.data[122].value.slice(0, 20),
			username = (bG.a8(22 + 16 * username.length + 18), bG.a9(1, 0), bG.a9(6, 1), bG.a9(10, m.eJ), b1.es.aeA(username), bD.color.a7o(bm.z.a0u()));
		bG.a9(6, username[0]), bG.a9(6, username[1]), bG.a9(6, username[2]), b1.z.fJ = od, b1.z.send(od, bG.aD)
	}, this.aJx = function(aeB, a8l) {
		bH.dv(), bH.a9(1, 0), bH.a9(6, 2), bH.a9(3, aeB), 2 === aeB ? bH.a9(30, a8l) : 4 === aeB ? (bH.a9(13, a8l.yf), bH.a9(1, a8l.yi)) : 3 === aeB ? bI.a1I.a4A(a8l, 8, bH) : 5 === aeB ? (bH.a9(3, a8l.id), bH.a9(3, a8l.value), bH.a9(30, a8l
			.pm)) : 6 === aeB && (bH.a9(2, a8l.xu), bH.a9(30, a8l.pm)), b1.z.send(b1.z.fJ, bH.ae9())
	}
}

function aca() {
	this.ad5 = function(od) {
		var aeI;
		bG.a8(55 + bl.aeC.sr()), bG.a9(1, 0), bG.a9(6, 13), bG.a9(14, m.e7), bG.a9(4, a1.id), bG.a9(7, a1.eC), bG.a9(1, +m.aA), bG.a9(1, +m.aB), bG.a9(5, (new Date).getHours() % 24), aeI = bA.aIX(), bG.a9(8, aeI[0]), bG.a9(8, aeI[1]), bl.aeC
		.a4A(), b1.z.send(od, bG.aD)
	}, this.adx = function(od, uL, adu, aeE) {
		bG.a8(70), bG.a9(1, 0), bG.a9(6, 30), bG.a9(3, adu), bG.a9(30, uL), bG.a9(30, aeE), b1.z.send(od, bG.aD)
	}, this.fK = function(fF) {
		bH.dv(), bH.a9(1, 0), bH.a9(6, 6), bI.a1I.a4A(fF, 16, bH), b1.z.send(b1.z.fJ, bH.ae9())
	}, this.et = function(id) {
		bG.a8(13), bG.a9(1, 0), bG.a9(6, 15), bG.a9(6, id), b1.z.send(0, bG.aD)
	}, this.zE = function(id, value) {
		bG.a8(43), bG.a9(1, 0), bG.a9(6, 3), bG.a9(6, id), bG.a9(30, value), b1.z.send(0, bG.aD)
	}, this.aIT = function(id, pe) {
		var fl = Math.min(pe.length, 63);
		bG.a8(19 + 16 * fl), bG.a9(1, 0), bG.a9(6, 26), bG.a9(6, id), bG.a9(6, fl), bI.a1G.a1V(pe), b1.z.send(0, bG.aD)
	}, this.aeF = function(abY, qD) {
		bG.a8(7 + 26 * qD.length), bG.a9(1, 0), bG.a9(6, 9);
		for (var aC = 0; aC < qD.length; aC++) bG.a9(16, qD[aC][0]), bG.a9(10, qD[aC][1]);
		b1.z.send(abY, bG.aD)
	}, this.adB = function(aeG, aeH) {
		bG.a8(20), bG.a9(1, 0), bG.a9(6, 19), bG.a9(1, aeG), bG.a9(12, aeH), b1.z.send(b1.z.a69, bG.aD)
	}, this.aeA = function(username) {
		bG.a9(5, username.length), bI.a1G.a1V(username)
	}, this.pM = function(pN, ou, od, pow) {
		bG.a8(88), bG.a9(1, 0), bG.a9(6, 8), bG.a9(3, pow.adu), bG.a9(30, pow.uL), bG.adg(32, ou), bG.a9(16, pN), b1.z.send(od, bG.aD)
	}
}

function ad3() {
	var aeJ, aeK, b, aeL = ["wss://", "/s50/", "/s51/", "/s52/"],
		aeM = 0;

	function ad4() {
		b1.z.ad4(aeJ, aeK)
	}

	function aeP(e) {
		b1.aBl.aO4(aeJ, new Uint8Array(e.data))
	}

	function aeQ() {}

	function adA(e) {
		b1.z.adA(aeJ, e)
	}
	this.dv = function(eU, a66, acz) {
		aeJ = eU, aeK = a66,
			function(acz) {
				acz = __fx.customLobby.isActive() ? __fx.customLobby.getSocketURL() : m.e8 ? "ws://localhost:" + (7130 + aeJ) + "/" : acz ? aeL[0] + "game.territorial.io/x0" + aeJ + "/" : aeL[0] + b1.z.acn[aeJ] + aeL[1 + m.e6];
				(b = new WebSocket(acz)).binaryType = "arraybuffer", b.onopen = ad4, b.onmessage = aeP, b.onclose = adA, b.onerror = aeQ
			}(acz)
	}, this.aeO = function() {
		return b.readyState === b.CONNECTING
	}, this.er = function() {
		return b.readyState === b.OPEN
	}, this.acv = function() {
		return aeM
	}, this.ad6 = function() {
		aeM = 1
	}, this.ad1 = function() {
		return this.aeO() || this.er()
	}, this.ad2 = function(a66) {
		aeK = a66
	}, this.adz = function() {
		return aeK
	}, this.send = function(aD) {
		this.er() && b.send(aD)
	}, this.close = function(ad8) {
		this.ad1() && (this.vH(), b.close(ad8))
	}, this.vH = function() {
		b.onopen = null, b.onmessage = null, b.onclose = null, b.onerror = null
	}
}

function dV() {
	var gap, aeR = !1,
		xv = 0,
		j = 0,
		wX = 0,
		canvas = null,
		p9 = null,
		a7N = null;

	function aeV() {
		for (var aC = aE.a1t; 0 <= aC; aC--) a7N[aC] = 0;
		for (aC = am.lf - 1; 0 <= aC; aC--) a7N[bj.fj[am.lk[aC]]] += ah.hZ[am.lk[aC]];
		aeR = !0
	}

	function aeT() {
		for (var aea, aeY = 0, fl = 0, ev = Math.floor(j / 2), eT = Math.floor(wX / 2), aeZ = 1.5 * Math.PI, aC = aE.a1t; 0 <= aC; aC--) fl += a7N[aC], 0 === a7N[aC] && aeY++;
		if (aeR = !1, p9.clearRect(0, 0, j, j), 0 < fl)
			if (aeY === aE.a1t) {
				for (aC = aE.a1t; 0 <= aC; aC--)
					if (0 < a7N[aC]) {
						! function(aC, ev, eT) {
							p9.fillStyle = bj.aee[bj.lW[aC]], p9.beginPath(), p9.arc(ev, ev, eT, 0, 2 * Math.PI), p9.fill()
						}(aC, ev, eT);
						break
					}!
				function(ev) {
					var fontSize = ev / 3;
					p9.font = bD.tp.vs(1, fontSize), p9.fillStyle = bE.qa, p9.fillText("100%", ev, ev + .1 * fontSize)
				}(ev)
			} else {
				for (aC = 0; aC <= aE.a1t; aC++) 0 < a7N[aC] && (aea = aeZ + 2 * Math.PI * a7N[aC] / fl, aed(p9, bj.aee[bj.lW[aC]], ev, eT, aeZ, aea), function(ev, eT, aeZ, aea) {
					var gD = (aea - aeZ) / (2 * Math.PI),
						fontSize = (__fx.settings.detailedTeamPercentage ? 0.75 : 1) * eT * Math.min(gD, .37);
					fontSize < 8 || (aeZ = (aeZ + aea) / 2, aea = (__fx.settings.detailedTeamPercentage ? (100 * gD).toFixed(2) : Math.floor(100 * gD + .5)) + "%", eT *= .525 - Math.max(.6 * (gD - .7), 0), p9.font = bD.tp.vs(1, fontSize), p9
						.fillStyle = bE.qa, p9.fillText(aea, ev + Math.cos(aeZ) * eT, ev + Math.cos(aeZ + 1.5 * Math.PI) * eT))
				}(ev, eT, aeZ, aea), 0 !== aC && aeg(p9, ev, eT, aeZ), aeZ = aea);
				aeg(p9, ev, eT, 1.5 * Math.PI)
			} aeh(p9, ev, eT)
	}

	function aed(iu, color, ev, eT, aeZ, aea) {
		iu.fillStyle = color, iu.beginPath(), iu.arc(ev, ev, eT, aeZ, aea), iu.lineTo(ev, ev), iu.fill()
	}

	function aeg(iu, ev, eT, aei) {
		iu.beginPath(), iu.moveTo(ev, ev), iu.lineTo(ev + Math.cos(aei) * eT, ev + Math.cos(aei + 1.5 * Math.PI) * eT), iu.stroke()
	}

	function aeh(iu, ev, eT) {
		iu.beginPath(), iu.arc(ev, ev, eT, 0, 2 * Math.PI), iu.stroke()
	}
	this.dv = function() {
		if (aE.il) {
			xv = 0, a7N = new Uint32Array(aE.a1t + 1);
			for (var aC = aE.a1t; 0 <= aC; aC--) a7N[aC] = 0;
			for (aC = am.lf - 1; 0 <= aC; aC--) a7N[bj.fj[am.lk[aC]]] += 1;
			this.resize()
		} else a7N = p9 = canvas = null
	}, this.aDZ = function() {
		return j
	}, this.resize = function() {
		aE.il && (j = Math.floor(.95 * (a1.a2.j1() && !aE.oF ? .18 * i.min : .13 * i.j2)), j = (j *= 1 + (.5 + .2 * a1.a2.j1()) * aE.oF) + j % 2, gap = Math.max(1, .015 * j), wX = Math.floor(j - .5 * gap), (canvas = canvas || document
			.createElement("canvas")).width = j, canvas.height = j, (p9 = canvas.getContext("2d", {
			alpha: !0
		})).lineWidth = gap, p9.strokeStyle = bE.qa, bD.tp.textAlign(p9, 1), bD.tp.textBaseline(p9, 1), aeT())
	}, this.lg = function(aeU) {
		aeU && aeV();
		var em, aeU = this.li();
		return bj.lW[aeU] || (aeU = function() {
			for (var lh = -1, aC = aE.a1t; 1 <= aC; aC--)(-1 === lh || a7N[aC] > a7N[lh]) && (lh = aC);
			return lh
		}(), em = ah.hZ[mk[0]], -1 !== aeU && a7N[aeU] > em) ? a7N[aeU] : em
	}, this.a5m = function() {
		return xv = 31, this.eq(), this.li()
	}, this.li = function() {
		for (var lh = 0, aC = aE.a1t; 0 < aC; aC--) a7N[aC] > a7N[lh] && (lh = aC);
		return lh
	}, this.lA = function(aeX) {
		for (var hE = 0, lk = am.lk, fj = bj.fj, fl = am.lf, gP = bR.gP, aC = 0; aC < fl; aC++) {
			var hJ = lk[aC];
			fj[hJ] === aeX && (gP[hE++] = hJ)
		}
		bR.gG[0] = hE
	}, this.lj = function(aeX) {
		for (var hE = 0, lk = am.lk, fj = bj.fj, fl = am.lf, gP = bR.gP, aC = 0; aC < fl; aC++) {
			var hJ = lk[aC];
			fj[hJ] !== aeX && (gP[hE++] = hJ)
		}
		bR.gG[0] = hE
	}, this.a8L = function() {
		for (var hE = 0, aC = aE.a1t; 0 <= aC; aC--) hE += 0 < a7N[aC];
		return hE
	}, this.eq = function() {
		aE.il && 32 <= ++xv && (xv = 0, aeV())
	}, this.nY = function() {
		aE.il && aeR && aeT()
	}, this.un = function(iu, hE, size) {
		var ev = size >> 1,
			eT = Math.floor(.4 * size),
			aeZ = 1.5 * Math.PI;
		iu.clearRect(0, 0, size, size), iu.lineWidth = .042 * size, iu.strokeStyle = bE.qa;
		for (var aC = 0; aC < hE; aC++) {
			var aea = aeZ + 2 * Math.PI / hE;
			aed(iu, bj.aee[aC + 1], ev, eT, aeZ, aea), 0 !== aC && aeg(iu, ev, eT, aeZ), aeZ = aea
		}
		aeg(iu, ev, eT, 1.5 * Math.PI), aeh(iu, ev, eT)
	}, this.zq = function() {
		aE.il && (aE.oF ? zr.drawImage(canvas, bf.gap, bf.gap) : zr.drawImage(canvas, bf.gap, aDY + 2 * bf.gap))
	}
}

function dm() {
	function aeo(fs, fl, fu, a4K, aFF, gB) {
		if (!(fu < 1 || aFF < fu))
			for (var aC = 0; aC <= fl; aC++) {
				var fP = bP.jV(fs, fu);
				if (a4K(fP)) return fP >> 2;
				fs += gB
			}
		return -1
	}

	function aes(fu, fl, fs, a4K, aem, gB) {
		if (!(fs < 1 || aem < fs)) {
			fl = Math.max(fl, 0);
			for (var aC = 0; aC <= fl; aC++) {
				var fP = bP.jV(fs, fu);
				if (a4K(fP)) return fP >> 2;
				fu += gB
			}
		}
		return -1
	}

	function aew(jI, jJ, aej) {
		return -1 !== jJ && (-1 === jI || bP.jK(jJ, aej) < bP.jK(jI, aej)) ? jJ : jI
	}
	this.iC = function(aej) {
		return this.a4m(aej, function(fP) {
			return ad.fg(fP)
		})
	}, this.iI = function(aej) {
		return this.a4m(aej, function(fP) {
			return ad.aOp(fP, aE.fV)
		})
	}, this.a4m = function(aej, a4K) {
		return function(aej, aek, a4K) {
			for (var i1 = bP.ft(aej), i3 = bP.fv(aej), aem = bV.fw - 2, aFF = bV.fx - 2, aen = -1, fo = 0; fo < aek; fo++) {
				var aFE = Math.max(i1 - fo, 1),
					aTt = Math.max(i3 - fo, 1),
					a2U = Math.min(i1 + fo, aem),
					a2T = Math.min(i3 + fo, aFF),
					jI = aeo(i1, a2U - i1, i3 - fo, a4K, aFF, 1),
					jJ = aeo(i1 - 1, i1 - aFE - 1, i3 - fo, a4K, aFF, -1),
					a2U = aeo(i1, a2U - i1, i3 + fo, a4K, aFF, 1),
					aFE = aeo(i1 - 1, i1 - aFE - 1, i3 + fo, a4K, aFF, -1),
					aer = aes(i3, a2T - i3 - 1, i1 - fo, a4K, aem, 1),
					aet = aes(i3 - 1, i3 - aTt - 2, i1 - fo, a4K, aem, -1),
					a2T = aes(i3, a2T - i3 - 1, i1 + fo, a4K, aem, 1),
					aTt = aes(i3 - 1, i3 - aTt - 2, i1 + fo, a4K, aem, -1);
				if (aen = aew(aen, jI, aej), aen = aew(aen, jJ, aej), aen = aew(aen, a2U, aej), aen = aew(aen, aFE, aej), aen = aew(aen, aer, aej), aen = aew(aen, aet, aej), aen = aew(aen, a2T, aej), 0 <= (aen = aew(aen, aTt, aej)) && fo *
					fo >= bP.jK(aen, aej)) return aen
			}
			return -1
		}(aej, bP.iz(), a4K)
	}
}

function aVB(pe) {
	var k, aex = new aey,
		vh = document.createElement("div");

	function af1() {
		vh.style.opacity = "0", setTimeout(aNy, aex.af0)
	}

	function aNy() {
		u.removeChild(document.body, vh), aex = vh = null
	}
	k = bD.tp.vJ(aex.aez, .5), vh.textContent = pe, vh.style.position = "fixed", vh.style.zIndex = aex.zIndex, vh.style.left = "50%", vh.style.top = .5 * k + "px", vh.style.transform = "translateX(-50%)", vh.style.maxWidth = "90%", vh.style
		.boxSizing = "border-box", vh.style.padding = .3 * k + "px " + .6 * k + "px", vh.style.backgroundColor = bE.qW, vh.style.color = bE.qa, vh.style.font = bD.tp.vs(0, .6 * k), vh.style.textAlign = "center", vh.style.userSelect = "none", vh.style
		.pointerEvents = "none", vh.style.transition = "opacity " + aex.af0 + "ms", bD.tp.ty(vh), document.body.appendChild(vh), setTimeout(af1, aex.af2)
}

function aey() {
	this.af2 = 5e3, this.af0 = 600, this.zIndex = "1000", this.aez = .03
}

function dE() {
	function af3(key, size) {
		var aby;
		return "undefined" == typeof URLSearchParams || (aby = window.location.search, "string" != typeof(aby = new URLSearchParams(aby).get(key))) || aby.length < 1 ? null : bJ.fC.a1P(aby, size)
	}
	this.e3 = function() {
		if (0 !== a1.id) return !1;
		var a5I = af3("r", 6);
		if (! function() {
				var value = af3("account", 5);
				if (!value && !(value = af3("a", 5))) return void bL.clear();
				return (value = __fx.utils.parseAccountId(value)) ? (bL.clear(), u.v(8, u.wS, new wT(1e3, {
					action: 0,
					pm: value,
					wR: 0
				})), !0) : (bL.clear(), !1)
			}()) {
			if (!this.clear()) return !1;
			if (!a5I) return !1;
			this.aYj("r", a5I), u.v(3, 0, L(556)), bC.af5(a5I)
		}
		return !0
	}, this.clear = function() {
		var a5w = new URL(window.location.href);
		a5w.search = "";
		try {
			return history.replaceState(null, "", a5w.toString()), !0
		} catch (e) {
			console.log("error 352: " + e)
		}
		return !1
	}, this.aYj = function(key, value) {
		if (0 === a1.id) try {
			var a5w = new URL(window.location.href),
				hJ = a5w.searchParams;
			hJ.set(key, value), a5w.search = hJ.toString(), history.replaceState(null, "", a5w.toString())
		} catch (e) {
			console.log("error 358: " + e)
		}
	}
}

function ct() {
	var af7, h;
	this.dv = function() {
		for (var aC = (h = new Uint16Array(101)).length - 1; 0 <= aC; aC--) h[aC] = bO.gC(32768 * aC, 100);
		this.a9b(0)
	}, this.value = function(hJ) {
		return h[hJ]
	}, this.aTT = function() {
		return bO.gC(af7 - 1, 2)
	}, this.a9b = function(aTM) {
		af7 = 2 * aTM % 32768 + 1
	}, this.random = function() {
		return af7 = 167 * af7 % 32768
	}, this.kQ = function(ng) {
		return bO.gC(ng * this.random(), 32768)
	}, this.l1 = function(hJ) {
		return 0 !== hJ && this.random() < this.value(hJ)
	}, this.jm = function(g4, g5) {
		return g4 + this.kQ(g5 - g4)
	}
}

function dA() {
	this.t3 = new af8, this.a9l = new af9, this.aQq = new afA, this.dv = function() {
		aE.hu || this.t3.dv()
	}, this.eq = function() {
		aE.hu || (this.t3.eq(), 3 !== u.wS) || bi.l6() % 15 != 5 && 2 !== aE.a4k || u.a65().abz()
	};
	var aaJ = 0;

	function afE(pe) {
		3 === u.wS && u.a65().a06(pe)
	}
	__fx.replay.restartReplay = () => this.ac2(), this.ac2 = function() {
		var afC, afD, fR = bV.a9w(aE.data);
		2 === aE.data.mapType || bV.aLK.aNz(fR) ? (afC = 0 !== aE.a4k, afD = aE.a9W, afC || ab.aNd(), aE.a9U.a9v(), aE.data.canvas = null, b1.z.close(b1.z.a69, 3257), b1.z.a69 = 0, aE.data.isReplay = 1, aE.a9Y(), afC && (aE.a9W = afD)) : aaJ || (
			aaJ = 1, bV.aLK.aVA(fR, function(aNz) {
				aaJ = 0, aNz && bC.ac2()
			}))
	}, this.ac1 = function(pe) {
		var aC = pe.indexOf("=");
		return 0 <= aC ? pe.substring(aC + 1) : pe
	}, __fx.replayHistory.load = saved => {
		saved = bC.ac1(saved), bC.aQq.a1X(saved) && bC.ac2()
	}, this.af5 = function(id) {
		var aUy = new XMLHttpRequest;
		aUy.open("GET", "https://" + b1.z.a5H() + "/log/?r=" + id), aUy.onload = function() {
			var pe = 200 === aUy.status ? aUy.responseText : "";
			afE(pe.length ? pe : L(557))
		}, aUy.onerror = function() {
			afE(L(558))
		}, aUy.send()
	}, this.ac0 = function(pe) {
		return pe
	}
}

function af8() {
	this.afF = null, this.afG = null, this.afH = null, this.afI = null, this.afJ = null, this.afK = null, this.a9k = "";
	var afL = 0,
		afM = 0;
	this.dv = function() {
		afM = 0, this.afF = [], this.afG = [], this.afH = [], this.afI = [], this.afJ = [0], this.afK = [0], afL = 0, this.a9k = ""
	}, this.t4 = function(id, gU, gW, gY) {
		aE.hu || 2 === aE.a4k || bU.a4K.a4h() || (0 === this.afJ[afL] && (this.afK[afL] ? (this.afJ.push(1), this.afK.push(0), afL++) : this.afJ[afL] = 1), this.afF.push(id), this.afG.push(gU), this.afH.push(void 0 === gW ? 0 : gW), this.afI
			.push(void 0 === gY ? 0 : gY), this.afK[afL]++)
	}, this.eq = function() {
		afM || (afM = +bU.a4K.a4h(), 0 === this.afJ[afL] ? this.afK[afL]++ : (this.afJ.push(0), this.afK.push(0), afL++))
	}
}

function afA() {
	var afN = 0;

	function afR(pe, id) {
		console.log(pe), afN || (id ? 1 === id ? aO.aB9 = L(240) + ": " + pe : u.v(4, 3, new w(L(560), pe, 1)) : u.v(4, 3, new w("⚠️ " + L(559), pe, 1)))
	}
	this.a1X = function(pe, afO) {
		var jA, qD;
		return afN = afO, bJ.fC.a1S(bJ.fC.a1Q(bJ.fC.a1O(pe))), aO.aB9 = "", !! function() {
			if (bK.size < 10) afR("File Too Small");
			else {
				var afT = bK.sr(12),
					s = (afT !== m.rVersion && (s = "Incompatible Version   Required: " + m.rVersion, afR(s = (s += "   Found: " + afT) + ("   Compatible at " + b1.z.a5H() + "/" + afT), 1)), bK.sr(12)),
					afU = bK.sr(31);
				if (afU !== bK.size) afR("Size Error: Stated Size " + afU + " Actual Size " + bK.size);
				else if (function(k, afT) {
						for (var hJ = bK.aD, fl = bK.size, aeH = afT, aC = 3; aC < fl; aC++) aeH = aeH + hJ[aC] & 4095;
						return aeH === k || (afR("Hash Error: " + aeH + " " + k + " " + fl), !1)
					}(s, afT)) return 1
			}
			return
		}() && (jA = bK, (qD = aE.data = new a9T).mapType = jA.sr(2), qD.mapProceduralIndex = jA.sr(8), qD.mapRealisticIndex = jA.sr(8), qD.mapSeed = jA.sr(14), qD.mapName = jA.afW(5), 2 === qD.mapType && jA.afX(), qD.passableWater = jA.sr(
			1), qD.passableMountains = jA.sr(1), qD.playerCount = jA.sr(10), qD.humanCount = jA.sr(10), qD.selectedPlayer = jA.sr(9), qD.gameMode = jA.sr(1), qD.playerMode = jA.sr(2), qD.battleRoyaleMode = jA.sr(2), qD.numberTeams = jA.sr(4),
			qD.isZombieMode = jA.sr(1), qD.isContest = jA.sr(1), qD.isReplay = jA.sr(1), qD.elo = jA.afY(2, 14, 2), qD.colorsType = jA.sr(1), qD.colorsPersonalized = jA.sr(1), qD.colorsData = jA.afY(10, 18, 512), qD.selectableColor = jA.sr(
			1), qD.teamPlayerCount = jA.afY(4, 10, 9), qD.neutralBots = jA.sr(1), qD.botDifficultyType = jA.sr(2), qD.botDifficultyValue = jA.sr(4), qD.botDifficultyTeam = jA.afY(4, 4, 9), qD.botDifficultyData = jA.afY(10, 4, 512), qD
			.spawningType = jA.sr(2), qD.spawningSeed = jA.sr(14), qD.spawningData = jA.afY(11, 12, 1024), qD.selectableSpawn = jA.sr(1), qD.playerNamesType = jA.sr(2), qD.playerNamesData = jA.afZ(10, 5, 512), qD.selectableName = jA.sr(1), qD
			.aIncomeType = jA.sr(2), qD.aIncomeValue = jA.sr(8), qD.aIncomeData = jA.afY(10, 8, 512), qD.tIncomeType = jA.sr(2), qD.tIncomeValue = jA.sr(8), qD.tIncomeData = jA.afY(10, 8, 512), qD.iIncomeType = jA.sr(2), qD.iIncomeValue = jA
			.sr(8), qD.iIncomeData = jA.afY(10, 8, 512), qD.sResourcesType = jA.sr(2), qD.sResourcesValue = jA.sr(11), qD.sResourcesData = jA.afY(10, 11, 512), qD.a9t = jA.afY(10, 30, 0), !! function() {
				var jA = bK,
					aRz = jA.sr(5),
					afa = jA.sr(30),
					afb = jA.sr(30);
				if (afa + afb > 8 * jA.size) return void afR("Corrupted File");
				return function(fl) {
						var afe = new Uint8Array(fl),
							aff = new Uint16Array(fl),
							afg = new Uint32Array(fl),
							afh = new Uint32Array(fl);
						bC.t3.afF = afe, bC.t3.afG = aff, bC.t3.afH = afg, bC.t3.afI = afh;
						for (var aC = 0; aC < fl; aC++) {
							var id = bK.sr(4);
							afe[aC] = id, aff[aC] = bK.sr(9), 0 === id ? afg[aC] = bK.sr(22) : 1 === id ? (afg[aC] = bK.sr(10), afh[aC] = bK.sr(10)) : 2 === id ? (afg[aC] = bK.sr(10), afh[aC] = bK.sr(9)) : 3 === id ? (afg[aC] = bK.sr(10),
								afh[aC] = bK.sr(27)) : 4 === id ? (afg[aC] = bK.sr(10), afh[aC] = bK.sr(16)) : 5 === id || 6 === id ? afg[aC] = bK.sr(10) : 7 === id ? afg[aC] = bK.sr(1) : 10 === id ? (afg[aC] = bK.sr(20), afh[aC] = bK.sr(
								22)) : 11 === id && (afg[aC] = bK.sr(16), afh[aC] = bK.sr(27))
						}
					}(afa),
					function(fl, aRz) {
						var afJ = new Uint8Array(fl),
							afK = new Array(fl);
						afK.fill(0), bC.t3.afJ = afJ, bC.t3.afK = afK;
						for (var aC = 0; aC < fl; aC++) afJ[aC] = bK.sr(1), afK[aC] = bK.sr(aRz)
					}(afb, aRz), 1
			}()) && (bK.eU < 8 * bK.size - 13 || bK.eU > 8 * bK.size ? (afR("Out Of Bounds Error: " + bK.eU + " " + 8 * bK.size), !1) : (bC.t3.a9k = pe, 2 !== aE.data.mapType || (afR("Load base64 image...", 2), afO)))
	}, this.aQr = function(aPs, afS) {
		var a7i = document.createElement("canvas"),
			iu = a7i.getContext("2d", {
				willReadFrequently: !0
			});
		if (a7i.width = aPs.width, a7i.height = aPs.height, iu.drawImage(aPs, 0, 0), aE.data.canvas = a7i, afN || afS) return aE.a4k ? void 0 : (aE.data.mapType = 2, u.y(), void u.v(19));
		bC.ac2()
	}
}

function af9() {
	this.a4A = function() {
		var aRz = function() {
				for (var afK = bC.t3.afK, fl = afK.length, max = 0, aC = 0; aC < fl; aC++) max = Math.max(max, afK[aC]);
				return aVv(Math.max(max, 1))
			}(),
			j = (qD = aE.data, (j = bH).dv(), j.a9(12, m.rVersion), j.eU += 43, j.a9(2, qD.mapType), j.a9(8, qD.mapProceduralIndex), j.a9(8, qD.mapRealisticIndex), j.a9(14, qD.mapSeed), j.afo(qD.mapName, 5), 2 === qD.mapType && j.afp(qD.canvas),
				j.a9(1, qD.passableWater), j.a9(1, qD.passableMountains), j.a9(10, qD.playerCount), j.a9(10, qD.humanCount), j.a9(9, qD.selectedPlayer), j.a9(1, qD.gameMode), j.a9(2, qD.playerMode), j.a9(2, qD.battleRoyaleMode), j.a9(4, qD
					.numberTeams), j.a9(1, qD.isZombieMode), j.a9(1, qD.isContest), j.a9(1, qD.isReplay), j.e1(qD.elo, 2, 14), j.a9(1, qD.colorsType), j.a9(1, qD.colorsPersonalized), j.e1(qD.colorsData, 10, 18), j.a9(1, qD.selectableColor), j.e1(
					qD.teamPlayerCount, 4, 10), j.a9(1, qD.neutralBots), j.a9(2, qD.botDifficultyType), j.a9(4, qD.botDifficultyValue), j.e1(qD.botDifficultyTeam, 4, 4), j.e1(qD.botDifficultyData, 10, 4), j.a9(2, qD.spawningType), j.a9(14, qD
					.spawningSeed), j.e1(qD.spawningData, 11, 12), j.a9(1, qD.selectableSpawn), j.a9(2, qD.playerNamesType), j.afq(qD.playerNamesData, 10, 5), j.a9(1, qD.selectableName), j.a9(2, qD.aIncomeType), j.a9(8, qD.aIncomeValue), j.e1(qD
					.aIncomeData, 10, 8), j.a9(2, qD.tIncomeType), j.a9(8, qD.tIncomeValue), j.e1(qD.tIncomeData, 10, 8), j.a9(2, qD.iIncomeType), j.a9(8, qD.iIncomeValue), j.e1(qD.iIncomeData, 10, 8), j.a9(2, qD.sResourcesType), j.a9(11, qD
					.sResourcesValue), j.e1(qD.sResourcesData, 10, 11), j.e1(qD.a9t, 10, 30), ! function(aRz) {
					var j = bH,
						afF = bC.t3.afF,
						gU = bC.t3.afG,
						gW = bC.t3.afH,
						gY = bC.t3.afI,
						fl = afF.length;
					j.a9(5, aRz), j.a9(30, fl), j.a9(30, bC.t3.afK.length);
					for (var aC = 0; aC < fl; aC++) {
						var ev = afF[aC];
						j.a9(4, ev), j.a9(9, gU[aC]), 0 === ev ? j.a9(22, gW[aC]) : 1 === ev ? (j.a9(10, gW[aC]), j.a9(10, gY[aC])) : 2 === ev ? (j.a9(10, gW[aC]), j.a9(9, gY[aC])) : 3 === ev ? (j.a9(10, gW[aC]), j.a9(27, gY[aC])) : 4 === ev ? (j
							.a9(10, gW[aC]), j.a9(16, gY[aC])) : 5 === ev || 6 === ev ? j.a9(10, gW[aC]) : 7 === ev ? j.a9(1, gW[aC]) : 10 === ev ? (j.a9(20, gW[aC]), j.a9(22, gY[aC])) : 11 === ev && (j.a9(16, gW[aC]), j.a9(27, gY[aC]))
					}
				}(aRz), ! function(aRz) {
					for (var j = bH, afJ = bC.t3.afJ, afK = bC.t3.afK, fl = afJ.length, aC = 0; aC < fl; aC++) j.a9(1, afJ[aC]), j.a9(aRz, afK[aC])
				}(aRz), bH.eU),
			qD = bO.gC(j - 1, 6) + 1,
			aRz = (bG.adh(6 * qD) !== bH.h.length && bH.h.push(0), ! function() {
				var j = bH;
				j.eU = 24, j.a9(31, j.h.length), j.eU = 12, j.a9(12, function() {
					for (var h = bH.h, fl = h.length, aeH = m.rVersion, aC = 3; aC < fl; aC++) aeH = aeH + h[aC] & 4095;
					return aeH
				}())
			}(), bK.dv(bH.h), bI.fC.wU(bI.fC.wV(qD)));
		return bK.yv(), bH.dv(), aRz
	}
}

function cy() {
	var ev, c3 = !1,
		afs = !1,
		aft = -1e4,
		afu = -1,
		afv = 0;

	function resize(afz) {
		ev = 0, ac.uo() && (afx(afz) || c3) && (c3 = !1, bf.resize(), bZ.aHw.resize(), aZ.dv(), bb.dv(), aa.resize(), aU.resize(), aP.resize(), bx.resize(), u.resize(), 1 <= aE.a4k ? (aW.resize(!1), aV.resize(), aX.resize(), aT.resize(), aS.resize(),
			aO.resize(), aN.resize(), bF.resize(), ax.resize(), aQ.resize(), aR.resize(), aM.resize(), bh.resize(), ag.resize(), aY.resize(), bk.resize(), aT.aF4()) : (ab.aNg(), ab.aNh()), bi.e2 = !0)
	}

	function afw(gD) {
		return gD && 128 < gD ? Math.floor(gD) : 128
	}

	function afx(afz) {
		var j, k, ag1, wX, yQ;
		if (!(0 < i.w9)) return wX = afw(document.documentElement.clientWidth), yQ = afw(window.visualViewport && 2 !== a1.id ? window.visualViewport.height : document.documentElement.clientHeight), j = wX, k = yQ, ag1 = 0 !== a1.id || j < k ? 700 :
			1200, ag1 = Math.min(ag1 / ((j + k) / 2), 1), ag1 = 0 === bm.buffer.data[1].value ? 2 * ag1 / 3 : Math.min(ag1 + (bm.buffer.data[1].value - 1) * (1 - ag1) / 2, 1), i.l = (window.devicePixelRatio || 1) * ag1, __fx.hoveringTooltip
			.canvasPixelScale = i.l, afz && !afs ? (afs = !0, u.removeChild(document.body, a6N)) : afs && (afs = !1, document.body.appendChild(a6N)), j = Math.floor(.5 + wX * i.l), k = Math.floor(.5 + yQ * i.l), j !== i.j || k !== i.k ? (i.j = j,
				i.k = k, i.min = aHX(j, k), i.max = aBP(j, k), i.j2 = bO.gC(j + k, 2), i.zn = j / k, a6N.width = j, a6N.height = k, a6N.style.width = wX + "px", a6N.style.height = yQ + "px", afu = bi.el + 1e3, 1) : void 0
	}
	this.j = 0, this.k = 0, this.min = 0, this.max = 0, this.j2 = 0, this.zn = 1, this.l = 1, this.w9 = 0, this.dw = function() {
		this.j = afw(document.documentElement.clientWidth) + 2, this.k = afw(document.documentElement.clientHeight) + 2
	}, this.dv = function() {
		ev = 1, a6N = document.getElementById("canvasA"), 2 === a1.id && (a6N.style.webkitUserSelect = "none"), (zr = a6N.getContext("2d", {
			alpha: !!__fx.makeMainMenuTransparent
		})).imageSmoothingEnabled = !1, afx(0), a6N.addEventListener("contextrestored", function() {
			c3 = !0, resize(0)
		})
	}, this.eq = function() {
		50 <= ++ev && resize(0), -1 === afu || bi.el < afu || (afu = -1, 2e3 * ++afv >= bi.el + 8e3 ? console.log("error 3748") : a1.a2.setState(15))
	}, this.e5 = function(kO) {
		c3 = !0, resize(kO)
	}, this.a72 = function() {
		aft + 1e3 > bi.el || (aft = bi.el, resize(0))
	}
}

function dj() {
	var ag3 = [];
	this.aMT = function(pm) {
		for (var em = (new Date).getTime() - 36e5, aC = ag3.length - 1; 0 <= aC; aC--)
			if (ag3[aC].em < em) ag3.splice(aC, 1);
			else if (ag3[aC].pm === pm) return !0;
		return !1
	}, this.aMV = function(pm, aMU) {
		return !(this.aMT(pm) || !b1.z.er(0) || (b1.aXv.aXw({
			action: 6,
			pm: pm,
			value: aMU
		}), ag3.push({
			pm: pm,
			em: (new Date).getTime()
		}), 0))
	}
}

function dS() {
	this.adv = new ag4, this.a5i = new ag5, this.aeC = new ag6
}

function ag6() {
	var ag7 = ag8(),
		ag9 = agA(),
		agB = agC();
	this.sr = function() {
		return 123
	}, this.a4A = function() {
		bJ.fC.a1W(bm.buffer.data[183].value, 15), bG.a9(14, ag7), bG.a9(7, ag9), bG.a9(12, agB)
	}
}

function ag8() {
	for (var ev = document.createElement("canvas"), ev = (ev.width = 24, ev.height = 24, ev.getContext("2d", {
			alpha: !1
		})), fo = (ev.fillStyle = "rgb(0,0,0)", ev.fillRect(0, 0, 24, 24), ev.font = "22px system-ui", ev.textBaseline = "middle", ev.textAlign = "center", ev.fillStyle = "rgb(255,255,255)", ev.fillText("Q", 12, 12), ev.getImageData(0, 0, 24, 24)
			.data), fl = fo.length, m4 = 0, aC = 0; aC < fl; aC += 4) m4 += fo[aC];
	return 16383 & m4
}

function agA() {
	var fo = (new Date).getTimezoneOffset();
	return 127 & Math.abs(Math.floor((900 + fo + .5) / 15))
}

function agC() {
	return 4095 & window.screen.width ^ 4095 & window.screen.height
}

function ag5() {
	this.a5j = function() {
		for (var hJ, fl = am.lf, xw = am.lk, a5U = ah.a5U, aDs = this.aPb(), aC = 0; aC < fl; aC++) hJ = xw[aC], bD.h7.kW(hJ) || (a5U[hJ] = aDs);
		var t8 = ah.t8,
			kC = ah.kC,
			kD = ah.kD,
			a5S = ah.a5S,
			fl = aE.l9;
		for (aC = 0; aC < fl; aC++)(0 === a5S[aC] || kD[aC] < 1 || 2 * t8[aC] > 3 * (kC[aC] + kD[aC])) && (a5U[aC] = 0);
		var a5g = 0;
		for (aC = 0; aC < fl; aC++) a5g += 0 < a5U[aC];
		return a5g
	}, this.aPb = function() {
		return Math.min(65535, bi.l6())
	}
}

function ag4() {
	function agG(h, gD, ij) {
		for (var aC = 0; aC < 256; aC++) h[aC] = (h[aC] + (gD >> (aC + ij) % 30 & 1)) % 256
	}
	this.eq = function(agD, agE) {
		var h = new Uint8Array(256);
		return function(h, agD, agE) {
				var aC, agI = 3 + (4 + agD) % 32768,
					agJ = 12 + agE % 32768,
					agK = 17 + ((agD & agE) + (agD | agE) + agD) % 32768;
				for (aC = 0; aC < 256; aC++) agI = 1 + agI * agJ % agK, h[aC] = agI % 256
			}(h, agD, agE), agG(h, agD, 2), agG(h, agE, 7),
			function(h) {
				var aC, gD, eU = 0;
				for (aC = 0; aC < 3e4; aC++) gD = h[eU], h[eU] = (gD + aC + h[(eU + aC) % 256]) % 256, eU = (gD + aC + eU + (gD & eU)) % 256
			}(h),
			function(h) {
				var aC, yQ = 1,
					xC = 1;
				for (aC = 0; aC < 256; aC += 2) yQ = (1 + yQ) * (h[aC] + 1) % 1073741824, xC = (1 + xC) * (h[aC + 1] + 1) % 1073741824;
				return [yQ, xC]
			}(h)
	}, this.adw = function(agL, agM, agN, result) {
		for (var hE = 1 << agL, aC = 0; aC < hE; aC++)
			if (this.agO(aC, agM, agN) === result) return aC;
		return 0
	}, this.agO = function(agP, agM, agN) {
		for (var a22 = agM + agP, a2B = agN + agP, gD = a22 + a2B & 2147483647, g4 = 1; g4 <= 16; g4++) gD = (gD = (gD ^ gD >> g4) >>> 1 + (3 & a22)) * (7 + (1023 & (a22 | a2B))) & 1073741823, a2B >>= 1 + (1 & (a22 >>= 1 + (1 & (gD += 65535 &
			a2B))));
		return gD &= 1073741823
	}
}

function cv() {
	var agQ, agR, iT, agS;
	this.dv = function() {
		var aC, fs, fu, aZz, agT, j, k, p9, ir, a3D, gD, hJ, g1, g4, agW;
		if (function() {
				if (iT = !0, agS = "rgb(" + bV.aTC[0] + "," + bV.aTC[1] + "," + bV.aTC[2] + ")", bV.aTX(bV.fR)) return 1;
				return iT = !1, 0
			}()) agR = null;
		else {
			for (agQ = bO.gC(96, 4), agT = 1 === bV.fR ? (aZz = 0, 160) : (aZz = 128, 32), agS = "rgb(" + aZz + "," + aZz + "," + aZz + ")", agR = new Array(4), aC = 3; 0 <= aC; aC--) {
				if (agR[aC] = document.createElement("canvas"), j = aC % 2 == 0 ? bV.fw : agQ, k = aC % 2 == 0 ? agQ : bV.fx + 2 * agQ, agR[aC].width = j, agR[aC].height = k, a3D = (ir = (p9 = agR[aC].getContext("2d", {
						alpha: !1,
						willReadFrequently: !0
					})).getImageData(0, 0, j, k)).data, aC % 2 == 0)
					for (fu = agQ - 1; 0 <= fu; fu--)
						for (gD = agT + Math.floor((fu + 1) * (aZz - agT) / (agQ + 1)), fs = j - 1; 0 <= fs; fs--) a3D[hJ = 4 * ((0 === aC ? agQ - fu - 1 : fu) * j + fs)] = gD, a3D[hJ + 1] = gD, a3D[hJ + 2] = gD, a3D[hJ + 3] = 255;
				else {
					for (fs = agQ - 1; 0 <= fs; fs--)
						for (gD = agT + Math.floor((fs + 1) * (aZz - agT) / (agQ + 1)), fu = k - 1 - agQ; agQ <= fu; fu--) a3D[hJ = 4 * (fu * j + (3 === aC ? agQ - fs - 1 : fs))] = gD, a3D[hJ + 1] = gD, a3D[hJ + 2] = gD, a3D[hJ + 3] = 255;
					for (g4 = 1; 0 <= g4; g4--)
						for (fs = agQ - 1; 0 <= fs; fs--)
							for (fu = agQ - 1; 0 <= fu; fu--) g1 = (Math.pow(fs * fs + fu * fu, .5) + 1) / (agQ + 1), gD = agT + Math.floor((1 < g1 ? 1 : g1) * (aZz - agT)), a3D[hJ = 4 * ((0 === g4 ? agQ - fu - 1 : fu + g4 * (k - agQ)) * j + (
								1 === aC ? fs : agQ - fs - 1))] = gD, a3D[hJ + 1] = gD, a3D[hJ + 2] = gD, a3D[hJ + 3] = 255
				}
				p9.putImageData(ir, 0, 0)
			}
			agW = agT, bV.aCZ.fillStyle = "rgb(" + agW + "," + agW + "," + agW + ")", bV.aCZ.fillRect(0, 0, bV.fw, 1), bV.aCZ.fillRect(0, bV.fx - 1, bV.fw, 1), bV.aCZ.fillRect(0, 0, 1, bV.fx), bV.aCZ.fillRect(bV.fw - 1, 0, 1, bV.fx)
		}
	}, this.a2l = function() {
		var g4 = iT ? 0 : -agQ;
		aVu(g4, g4, bV.fw - 2 * g4, bV.fx - 2 * g4, bd.agX, bd.agY, bd.agZ, bd.aga) || (zr.fillStyle = agS, zr.fillRect(0, 0, i.j, i.k))
	}, this.zq = function() {
		iT || (aVt(0, -agQ, bV.fw, agQ, bd.agX, bd.agY, bd.agZ, bd.aga) && zr.drawImage(agR[0], bd.agb, bd.agc - agQ), aVt(bV.fw, -agQ, agQ, bV.fx + 2 * agQ, bd.agX, bd.agY, bd.agZ, bd.aga) && zr.drawImage(agR[1], bd.agb + bV.fw, bd.agc - agQ),
			aVt(0, bV.fx, bV.fw, agQ, bd.agX, bd.agY, bd.agZ, bd.aga) && zr.drawImage(agR[2], bd.agb, bd.agc + bV.fx), aVt(-agQ, -agQ, agQ, bV.fx + 2 * agQ, bd.agX, bd.agY, bd.agZ, bd.aga) && zr.drawImage(agR[3], bd.agb - agQ, bd.agc - agQ))
	}
}

function dH() {
	this.aPZ = new agd, this.a2p = new age, this.z = new agf, this.jb = new agg, this.agW = new agh, this.n4 = new agi, this.kx = new agj, this.lw = new agk, this.agl = new agm, this.agn = new ago, this.nF = new agp, this.iN = new agq, this.mV =
		new agr, this.ly = new ags, this.sG = new agt, this.n8 = new agu, this.tG = new agv, this.tM = new agw, this.tH = new agx, this.sK = new agy, this.aAV = new agz, this.aBj = new ah0, this.ah1 = new ah2, this.iQ = new ah3, this.dv =
	function() {
			this.iQ.dv(), this.tH.dv(), this.aAV.dv(), this.aBj.dv(), this.ah1.dv(), this.mV.dv(), this.a2p.dv(), this.z.dv(), this.jb.dv(), this.agW.dv(), this.agn.dv(), this.n8.dv()
		}, this.zq = function() {
			this.agn.zq(), this.aBj.zq(), this.a2p.zq()
		}
}

function agj() {
	this.eq = function(player) {
		return !!bQ.nF.nG(player) && !(bQ.z.lD[player] >= Math.max(3 * ap.performance.mN, aF.lN[aF.iY[player]]) || !bD.h7.nH(player, aF.lL[aF.iY[player]], 32, 0) || aX.aHK() || !(ap.k0.eq(player) || ap.jp.eq(player) || ap.jr.eq(player)) || (
			function(player) {
				bR.gN[1] = 4, bD.h7.nJ(player);
				var jR = aF.lL[aF.iY[player]];
				bQ.z.nK(player, jR)
			}(player), 0))
	}
}

function agx() {
	var ahA = null;
	this.dv = function() {
		(ahA = null === ahA ? new Uint8Array(aE.fi) : ahA).fill(bQ.tM.ahB)
	}, this.eq = function() {
		var tM = bQ.tM;
		if (bi.l6() % tM.ahC == 0)
			for (var gD = function() {
					var ahF = bQ.tM.ahG,
						fs = ahF[0],
						fu = ahF[1],
						fl = fs.length,
						hE = function() {
							for (var xw = am.lk, fl = am.lf, hE = 0, aC = 0; aC < fl; aC++) bD.h7.kW(xw[aC]) || hE++;
							return hE
						}();
					if (hE <= fs[0]) return fu[0];
					for (var aC = 1; aC < fl; aC++) {
						var jE;
						if (hE < fs[aC]) return jE = (fu[aC] - fu[aC - 1]) * (hE - fs[aC - 1]), fu[aC - 1] + bO.gC(jE, fs[aC] - fs[aC - 1])
					}
					return fu[fl - 1]
				}(), max = tM.ahB, nh = ahA, fl = nh.length, aC = 0; aC < fl; aC++) nh[aC] = Math.min(nh[aC] + gD, max)
	}, this.has = function(player) {
		return ahA[player] >= bQ.tM.ahE
	}, this.tJ = function(player) {
		ahA[player] -= bQ.tM.ahE
	}
}

function agu() {
	var ahI = 0,
		ahJ = null;
	this.dv = function() {
		null === ahJ && (ahJ = new Uint16Array(2 * bQ.z.lN)), ahI = 0
	}, this.eu = function(ahK, n8) {
		var ahL = ahJ;
		ahL[ahI++] = ahK, ahL[ahI++] = n8
	}, this.n9 = function(player, n7) {
		for (var ahL = ahJ, fl = ahI, aC = 0; aC < fl; aC += 2)
			if (ahL[aC] === n7 && bQ.ly.ahM(ahL[aC + 1]) && player === bQ.z.n3[bR.gN[2]] >> 3) return !0;
		return !1
	}, this.ahN = function(ahO) {
		var n4 = bQ.z.n0[ahO];
		if (!(n4 < 64)) {
			for (var n7 = bQ.z.n2[ahO], ahL = ahJ, fl = ahI, aC = fl - 2; 0 <= aC; aC -= 2)
				if (ahL[aC] === n7) {
					{
						ahT = void 0;
						var ahT = ahL[aC + 1];
						bQ.ly.ahM(ahT) && bQ.n8.ahb(bR.gN[2])
					}
					ahL[aC] = ahL[fl - 2], ahL[aC + 1] = ahL[fl - 1], fl -= 2
				} ahI = fl
		}
	}, this.ahQ = function(ahR, ahS) {
		for (var ahT = bQ.z.n2[ahR], n7 = -1, ahL = ahJ, fl = ahI, aC = 1; aC < fl; aC += 2)
			if (ahL[aC] === ahT) {
				n7 = ahL[aC - 1];
				break
			} if (-1 === n7) return !1;
		if (!bQ.ly.ahM(n7)) return !1;
		var ahO = bR.gN[2],
			mU = bQ.z.n1[ahO];
		if (ahS === mU[mU.length - 1]) bQ.z.n1[ahR] = bQ.mV.ahU(bQ.z.n1[ahR], bQ.mV.md(mU));
		else {
			var ahV = bQ.ly.ahW(mU, ahS);
			if (-1 === ahV) return !1;
			var ahX = bQ.z.nD[ahO];
			ahV === ahX ? (ahO = bP.jZ(bQ.z.nE[ahO]), bQ.z.n1[ahR] = bQ.mV.ahZ(bQ.z.n1[ahR], mU, ahV, ahS, bP.jH(mU[ahV], ahS) > bP.jH(mU[ahV], ahO))) : bQ.z.n1[ahR] = bQ.mV.ahZ(bQ.z.n1[ahR], mU, ahV, ahS, ahX < ahV)
		}
		return !0
	}, this.ahb = function(ahc) {
		var m4 = bQ.z,
			n4 = m4.n0[ahc];
		if (n4 % 64 == 5) return !1;
		var mU = m4.n1[ahc],
			ahd = m4.nD[ahc],
			ahe = new Uint32Array(ahd + 2);
		ahe[0] = bQ.sK.ahf(ahc);
		for (var aC = 0; aC <= ahd; aC++) ahe[aC + 1] = mU[ahd - aC];
		return m4.n1[ahc] = ahe, m4.nD[ahc] = 0, m4.ahg[ahc] = 0, m4.ahh[ahc] = m4.nE[ahc], m4.n0[ahc] = n4 - n4 % 64 + 5, !0
	}
}

function agp() {
	this.nG = function(player) {
		return !!aE.data.passableWater && bQ.z.mz !== bQ.z.lN && bQ.z.lD[player] !== bQ.z.ahi && 0 !== ah.hS[player].length
	}, this.tB = function(aej) {
		var n4 = bR.gN[1];
		return 7 === n4 ? ad.iT(bP.fb(aej)) : !(4 <= n4 || !bQ.ly.ahj(bP.fb(aej))) && ad.fg(bP.fb(bP.jd(aej, n4)))
	}
}

function agw() {
	this.ahk = 2, this.ahl = 25e4, this.ahm = 20, this.ahn = 3e5, this.aho = 5e4, this.ahp = 5, this.ahq = 10, this.ahr = 9, this.ahs = 25, this.aht = 10, this.ahu = 10, this.ahv = 200, this.ahw = 100, this.tN = 50, this.ahx = 54, this.ahy = 180,
		this.ahz = 2, this.ai0 = 100, this.ai1 = 4, this.ai2 = !0, this.ai3 = .002, this.ai4 = .012, this.ai5 = .008, this.ai6 = 2.33, this.ai7 = [255, 255, 255], this.ai8 = [0, 0, 0], this.aFr = [255, 210, 210], this.ai9 = [50, 0, 0], this.aiA = [
			255, 255, 0
		], this.aiB = 12, this.aiC = 12, this.aiD = 7, this.aiE = 1.7, this.aiF = 7, this.aiG = .02, this.aiH = 1.6, this.ahB = 255, this.ahE = 32, this.ahC = 9, this.ahG = [
			[1, 10, 50, 200],
			[32, 32, 32, 32]
		]
}

function agd() {
	this.aPa = function(player) {
		for (var aDF = bQ.z.aDF, wk = player << 3, aC = wk + bQ.z.lD[player] - 1; wk <= aC; aC--) this.aiI(aDF[aC])
	}, this.aiI = function(aiJ) {
		var z = bQ.z,
			aiK = z.mz - 1,
			aiL = z.n3[aiJ],
			aiM = z.aiN[aiJ],
			aiO = z.nE[aiJ];
		z.mz = aiK, z.n3[aiJ] = z.n3[aiK], z.nE[aiJ] = z.nE[aiK], z.ahg[aiJ] = z.ahg[aiK], z.aBi[aiJ] = z.aBi[aiK], z.aiN[aiJ] = z.aiN[aiK], z.n2[aiJ] = z.n2[aiK], z.n0[aiJ] = z.n0[aiK], z.aiP[aiJ] = z.aiP[aiK], z.aiQ[aiJ] = z.aiQ[aiK], z.n1[
			aiJ] = z.n1[aiK], z.nD[aiJ] = z.nD[aiK], z.ahh[aiJ] = z.ahh[aiK], z.aDI[aiJ] = z.aDI[aiK], z.aiR[aiJ] = z.aiR[aiK], z.aDF[z.n3[aiJ]] = aiJ,
			function(aei) {
				var player = aei >> 3,
					z = bQ.z,
					fl = z.lD[player] - 1,
					aiU = (player << 3) + fl;
				z.lD[player] = fl, aiU !== aei && (z.aDF[aei] = z.aDF[aiU], z.n3[z.aDF[aei]] = aei)
			}(aiL), bQ.jb.jb[bP.ja(z.nE[aiJ])][z.aiN[aiJ]] = aiJ, aiK = bP.ja(aiO), aiL = aiM, aiK = bQ.jb.jb[aiK], z = aiK.pop(), aiL !== aiK.length && (aiK[aiL] = z, bQ.z.aiN[z] = aiL)
	}
}

function age() {
	var aiW = 12,
		aiX = 12,
		aiY = 1,
		aCB = "",
		aia = {},
		aib = null,
		aic = null;

	function aiq(a3D, fX, aZz) {
		fX *= 4;
		a3D[fX] = aZz[0], a3D[1 + fX] = aZz[1], a3D[2 + fX] = aZz[2], a3D[3 + fX] = 255
	}
	this.dv = function() {
		var tM = bQ.tM;
		aCB = "", aia = {}, aib = [tM.ai7, tM.ai8, tM.aFr, tM.aiA, tM.ai9], aic = new Array(5);
		for (var aC = 0; aC < 5; aC++) aic[aC] = bD.color.qS(aib[aC][0], aib[aC][1], aib[aC][2])
	}, this.zq = function() {
		var aC, nE = bQ.z.nE,
			n3 = bQ.z.n3,
			aBi = bQ.z.aBi,
			aiP = bQ.z.aiP,
			tM = bQ.tM,
			aif = aE.fV,
			aCi = bQ.aAV.aCj(),
			fl = bQ.z.mz,
			aig = i.j,
			aih = i.k,
			aii = bV.fw << 4,
			fa = j3,
			iu = zr;
		for (iu.imageSmoothingEnabled = fa < 9, bD.tp.textAlign(iu, 1), bD.tp.textBaseline(iu, 1), ! function(iu) {
				var font = bD.tp.vs(1, 100);
				font !== aCB && (aCB = font, iu.font = font, aiY = (.5 * iu.measureText("9999").width + 12) / 62, aiX = Math.max(Math.round((aiW - 2) * aiY) + 2, aiW), aia = {})
			}(iu), aC = 0; aC < fl; aC++) {
			var alpha, aFi, player = n3[aC] >> 3,
				iY = aBi[aC],
				aie = (.9 + .1 * Math.log10(Math.max(iY, 1))) * fa,
				iY = bD.pi.a90(iY),
				aie = Math.floor(tM.ai6 * aie),
				fs = (jA = __fx.shipSmoothing.smoothedPosition(aC, nE[aC])) % aii / 16 * fa - jS,
				jA = Math.floor(jA / aii) / 16 * fa - jT;
			fs < -(aFi = 1.5 * aie) || jA < -aFi || aig + aFi < fs || aih + aFi < jA || (aFi = bQ.agn.aik(player) ? aiP[aC] ? 4 : 1 : aiP[aC] ? 2 : 0, (alpha = (aie - tM.aiD) / (tM.aiC - tM.aiD)) <= 0) || (alpha = Math.min(alpha, 1), player ===
				aif && function(iu, fs, fu, fontSize, ev, alpha) {
					var a7i = aia[ev];
					a7i = a7i || (aia[ev] = function(ev) {
						var ev = aib[ev],
							j = aiX,
							k = aiW,
							a7i = bD.tp.a7j(j, k),
							iu = bD.tp.getContext(a7i, !0),
							ir = bD.tp.getImageData(iu, j, k),
							a3D = ir.data;
						return aiq(a3D, j + 1, ev), aiq(a3D, j + 2, ev), aiq(a3D, 2 * j + 1, ev), aiq(a3D, 2 * j - 3, ev), aiq(a3D, 2 * j - 2, ev), aiq(a3D, 3 * j - 2, ev), aiq(a3D, j * (k - 3) + 1, ev), aiq(a3D, j * (k - 2) + 1, ev),
							aiq(a3D, j * (k - 2) + 2, ev), aiq(a3D, j * (k - 2) - 2, ev), aiq(a3D, j * (k - 1) - 3, ev), aiq(a3D, j * (k - 1) - 2, ev), iu.putImageData(ir, 0, 0), a7i
					}(ev));
					var ev = .62 * fontSize,
						fontSize = ev * aiY,
						aF0 = 2 * fontSize / (aiX - 2),
						aF1 = 2 * ev / (aiW - 2);
					iu.globalAlpha = alpha, iu.setTransform(aF0, 0, 0, aF1, fs - fontSize - aF0, fu - ev - aF1), iu.drawImage(a7i, 0, 0)
				}(iu, fs, jA, aie, aC === aCi ? 3 : aFi, alpha), iu.globalAlpha = alpha, iu.setTransform(1, 0, 0, 1, 0, 0), iu.font = bD.tp.vs(1, aie), iu.fillStyle = aic[aFi], iu.fillText(iY, fs, jA + .1 * aie), bD.h7.kW(player) && (alpha =
					iu.measureText(iY).width, aFi = jA + .1 * aie + bD.tp.a3j * aie, iu.fillRect(fs - .5 * alpha, aFi, alpha, Math.max(1, .1 * aie))))
		}
		iu.globalAlpha = 1, iu.imageSmoothingEnabled = !1, iu.setTransform(1, 0, 0, 1, 0, 0)
	}, this.ain = function(nB, mO, mP) {
		var m4 = bQ.z,
			tM = bQ.tM,
			aid = .9 + .1 * Math.log10(Math.max(m4.aBi[nB], 1)),
			aid = Math.floor(tM.ai6 * aid * j3);
		return !(aid <= tM.aiD) && (tM = bV.fw << 4, nB = (m4 = __fx.shipSmoothing.smoothedPosition(nB, m4.nE[nB])) % tM / 16 * j3 - jS, m4 = Math.floor(m4 / tM) / 16 * j3 - jT, tM = .62 * aid, Math.abs(mO - nB) <= tM * aiY) && Math.abs(mP -
			m4) <= tM
	}
}

function ah0() {
	var air = new Int32Array(8),
		ais = 0,
		ait = -1,
		aiu = !1;

	function aj0(iu, nB) {
		var m4 = bQ.z;
		65535 !== m4.ahg[nB] && null !== m4.n1[nB] && aiy(iu, nB)
	}

	function aiy(iu, nB) {
		var m4 = bQ.z,
			mU = m4.n1[nB],
			ahd = __fx.shipSmoothing.smoothedSegment(nB, m4.nD[nB]),
			fl = mU.length - 1,
			m4 = __fx.shipSmoothing.smoothedPosition(nB, m4.nE[nB]);
		iu.beginPath(), iu.moveTo(aj1(mU[fl]), aj2(mU[fl]));
		for (var ij = fl - 1; ahd < ij; ij--) iu.lineTo(aj1(mU[ij]), aj2(mU[ij]));
		nB = bP.jD(m4) * j3 / 16 - jS, fl = bP.jG(m4) * j3 / 16 - jT;
		iu.lineTo(aj3(nB), aj3(fl)), iu.stroke()
	}

	function aj1(fX) {
		return aj3((bP.ft(fX) + .5) * j3 - jS)
	}

	function aj2(fX) {
		return aj3((bP.fv(fX) + .5) * j3 - jT)
	}

	function aj3(gD) {
		return aiu ? Math.floor(gD) + .5 : gD
	}
	this.dv = function() {
		air.fill(-1), ait = -1
	}, this.aBk = function(nB) {
		ais = bQ.z.n3[nB] >> 3, ait = bQ.z.n2[nB]
	}, this.show = function(player, o9) {
		if (player === aE.fV) {
			for (var aiv = 0, aC = 0; aC < 8; aC++)
				if (air[aC] === o9 || -1 === air[aC]) {
					aiv = aC;
					break
				} air[aiv] = o9
		}
	}, this.zq = function() {
		var tM = bQ.tM,
			player = aE.fV,
			iu = zr,
			j2 = i.j2;
		iu.setTransform(1, 0, 0, 1, 0, 0), iu.strokeStyle = bE.qa, aiu = tM.ai2, iu.lineWidth = aiu ? 1 : Math.max(1, tM.ai3 * j2), iu.setLineDash([tM.ai4 * j2, tM.ai5 * j2]), bD.h7.hy(player) && function(iu, player) {
				for (var aC = 0; aC < 8; aC++) {
					var nB; - 1 !== air[aC] && ((nB = bQ.ly.oB(player, air[aC])) < 0 || 65535 === bQ.z.ahg[nB] ? air[aC] = -1 : aiy(iu, nB))
				}
			}(iu, player),
			function(iu, player) {
				var nB, aiz = -1;
				bM.uH() || 0 <= (aiz = bQ.ly.aAh(bM.hq, bM.hr)) && bQ.z.n3[aiz] >> 3 !== player && aj0(iu, aiz); - 1 !== ait && ((nB = bQ.ly.oB(ais, ait)) < 0 ? ait = -1 : nB !== aiz && ais !== player && aj0(iu, nB))
			}(iu, player), iu.setLineDash([])
	}
}

function ago() {
	var aj4 = null,
		aj5 = 0,
		aj6 = !1,
		aj7 = new Array(64),
		aj8 = null;

	function ajF(player) {
		var ev;
		return aj8[player] < 0 && (ev = ad.aCm(player), aj8[player] = (Math.round(ev[0] / 85) << 4) + (Math.round(ev[1] / 85) << 2) + Math.round(ev[2] / 85)), aj8[player]
	}

	function ajA(ajG) {
		for (var fs, fX, jB, jE, io = aj5, a7i = bD.tp.a7j(io, io), iu = bD.tp.getContext(a7i, !0), ir = bD.tp.getImageData(iu, io, io), a3D = ir.data, m4 = (io - 1) / 2, ajH = (.5 + m4) * (.5 + m4), fu = 0; fu < io; fu++)
			for (fs = 0; fs < io; fs++) jB = fs - m4, jE = fu - m4, a3D[fX = 4 * (fu * io + fs)] = ajG[0], a3D[1 + fX] = ajG[1], a3D[2 + fX] = ajG[2], a3D[3 + fX] = Math.max(ajH - jB * jB - jE * jE, 0) * ajG[3] / ajH;
		return iu.putImageData(ir, 0, 0), a7i
	}
	this.dv = function() {
		aj6 = !aE.il && 9 !== aE.lR, aj7.fill(null), (aj8 = null === aj8 ? new Int16Array(aE.fi) : aj8).fill(-1);
		var io = 2 * Math.floor(bQ.tM.aiB / 2) + 1;
		if (null === aj4 || io !== aj5) {
			aj5 = io, aj4 = new Array(bj.aj9.length);
			for (var aC = 0; aC < aj4.length; aC++) aj4[aC] = ajA(bj.aj9[aC])
		}
	}, this.zq = function() {
		for (var oW = j3, aig = i.j, aih = i.k, oC = jS / oW, oD = jT / oW, oP = (aig + jS) / oW, oQ = (aih + jT) / oW, hK = -aj5 * oW, ajB = .5 * hK, aii = bV.fw << 4, fl = bQ.z.mz, nE = bQ.z.nE, n3 = bQ.z.n3, aGf = bj.aGf, a7i = aj4, iu = zr,
				aC = 0; aC < fl; aC++) {
			var jA = __fx.shipSmoothing.smoothedPosition(aC, nE[aC]),
				fs = aig * (jA % aii / 16 - oC) / (oP - oC) + ajB,
				jA = aih * (Math.floor(jA / aii) / 16 - oD) / (oQ - oD) + ajB;
			aig < fs || aih < jA || fs < hK || jA < hK || (iu.setTransform(oW, 0, 0, oW, fs, jA), fs = n3[aC] >> 3, jA = aj6 ? function(player) {
				player = ajF(player);
				{
					var ajG;
					null === aj7[player] && (ajG = [85 * (player >> 4), 85 * (player >> 2 & 3), 85 * (3 & player), 180], aj7[player] = ajA(ajG))
				}
				return aj7[player]
			}(fs) : a7i[aGf[fs]], iu.drawImage(jA, 0, 0))
		}
		iu.globalAlpha = 1, iu.setTransform(oW, 0, 0, oW, 0, 0)
	}, this.aik = function(player) {
		var hK;
		return aj6 ? 600 < 85 * (((hK = ajF(player)) >> 4) + (hK >> 2 & 3) + (3 & hK)) : 600 < (hK = bj.aa0[bj.aGf[player]])[0] + hK[1] + hK[2]
	}
}

function ah2() {
	var ajJ = null,
		ajK = null,
		ajL = null,
		ajM = null,
		ajN = null,
		ajO = 0;
	this.dv = function() {
		var hE;
		null === ajJ && (hE = bQ.z.lN, ajJ = new Int32Array(hE), ajK = new Int32Array(hE), ajL = new Uint16Array(hE), ajM = new Uint16Array(hE), ajN = new Uint16Array(8192))
	}, this.ajP = function() {
		for (var jA, ajQ, m4 = bQ.z, fl = m4.mz, aii = bV.fw << 4, aC = 0; aC < fl; aC++) ajL[aC] = 0, ajM[aC] = 0, ajJ[aC] = 0, ajK[aC] = 0, 65535 !== m4.ahg[aC] && (jA = m4.nE[aC], ajQ = bP.jY(m4.n1[aC][m4.nD[aC] + 1]), ajJ[aC] = ajQ % aii -
			jA % aii, ajK[aC] = bO.gC(ajQ, aii) - bO.gC(jA, aii));
		ajO = 0
	}, this.ajR = function(ajS, ajT, jB, jE) {
		jB = ajJ[ajS] * jB + ajK[ajS] * jE;
		ajL[ajS]++, jB < 0 ? ajM[ajS]++ : 0 < jB && ajO < 4096 && (ajN[2 * ajO] = ajS, ajN[2 * ajO + 1] = ajT, ajO++)
	}, this.ajV = function() {
		var m4 = bQ.z,
			aD4 = m4.aiQ;
		aD4.fill(0, 0, m4.mz);
		for (var aC = 0; aC < ajO; aC++) ! function(aC) {
			return (0 !== ajJ[aC] || 0 !== ajK[aC]) && 0 < ajL[aC] && ajM[aC] === ajL[aC]
		}(ajN[2 * aC + 1]) && (aD4[ajN[2 * aC]] = 1)
	}
}

function ags() {
	this.ajY = function(player, id) {
		for (var ajZ = ah.hS[player], fl = ajZ.length, aC = 0; aC < fl; aC++)
			if (bP.j4(ajZ[aC], id)) return !0;
		return !1
	}, this.aja = function(player, fX) {
		for (var jJ, ajb, fP, ajZ = ah.hS[player], fl = ajZ.length, j = bV.fw, ajd = bP.ft(fX), aje = bP.fv(fX), fr = -1, min = bV.fw * bV.fw + bV.fx * bV.fx, id = ad.fT(bP.fb(fX)), aC = 0; aC < fl; aC++)(ajb = (ajb = ajd - (jJ = (fP = ajZ[
			aC]) >> 2) % j) * ajb + (ajb = aje - ~~((.5 + jJ) / j)) * ajb) < min && bP.j4(fP, id) && (min = ajb, fr = jJ);
		return fr
	}, this.lz = function(jI, jJ) {
		for (var id = ad.fT(bP.fb(jJ)), j5 = bP.ix, fP = bP.fb(jI), ajf = -1, aC = 0; aC < 4; aC++) {
			var fa = fP + j5[aC];
			ad.iT(fa) && ad.fT(fa) === id && (-1 === ajf || bP.jK(bP.fZ(fa), jJ) < bP.jK(ajf, jJ)) && (ajf = bP.fZ(fa))
		}
		return ajf
	}, this.mY = function(player, fX) {
		for (var j5 = bP.ix, fP = bP.fb(fX), aC = 0; aC < 4; aC++) {
			var fa = fP + j5[aC];
			if (ad.hL(fa) && ad.a2j(player, fa)) return !0
		}
		return !1
	}, this.mZ = function(player, fX) {
		for (var j5 = bP.ix, fP = bP.fb(fX), aC = 0; aC < 4; aC++) {
			var fa = fP + j5[aC];
			if (ad.fc(fa)) return !0;
			if (ad.hL(fa)) {
				fa = ad.fd(fa);
				if (player !== fa && bw.fe(player, fa)) return !0
			}
		}
		return !1
	}, this.n5 = function(fX) {
		for (var j5 = bP.ix, fP = bP.fb(fX), aC = 0; aC < 4; aC++) {
			var fa = fP + j5[aC];
			if (ad.hL(fa)) {
				fa = ad.fd(fa);
				if (bD.h7.kW(fa)) return fa
			}
		}
		return -1
	}, this.ahj = function(fP) {
		if (ad.iT(fP))
			for (var j5 = bP.ix, aC = 0; aC < 4; aC++)
				if (ad.fg(fP + j5[aC])) return !0;
		return !1
	}, this.oB = function(player, id) {
		for (var wk = player << 3, wl = wk + bQ.z.lD[player], n2 = bQ.z.n2, aDF = bQ.z.aDF, aC = wk; aC < wl; aC++) {
			var aDG = aDF[aC];
			if (n2[aDG] === id) return aDG
		}
		return -1
	}, this.oG = function(player) {
		return 0 === bQ.z.lD[player] ? -1 : bQ.z.aDF[player << 3]
	}, this.aAh = function(mO, mP) {
		var fl = bQ.z.mz;
		if (fl < 1) return -1;
		for (var nE = __fx.shipSmoothing.smoothedPositions(bQ.z.nE), aBi = bQ.z.aBi, ajg = 0, aZU = -1, aC = 0; aC < fl; aC++) {
			var g1 = bP.j7(mO, mP, nE[aC]);
			g1 <= bQ.aAV.ajh(aBi[aC]) && (-1 === aZU || g1 < ajg) && (ajg = g1, aZU = aC)
		}
		return aZU
	}, this.ahM = function(o9) {
		for (var fl = bQ.z.mz, n2 = bQ.z.n2, aC = 0; aC < fl; aC++)
			if (n2[aC] === o9) return bR.gN[2] = aC, !0;
		return !1
	}, this.aji = function(fP) {
		return ad.fc(fP) ? aE.fi : ad.hL(fP) ? ad.fd(fP) : -1
	}, this.ajj = function(ajk, ii) {
		return 3 < ii ? -1 : this.aji(bP.fb(bP.jd(ajk, ii)))
	}, this.aDH = function(nB) {
		var m4 = bQ.z,
			aFo = af.aR8(m4.n3[nB] >> 3);
		return bO.gC(m4.aDI[nB] * aFo, 1024)
	}, this.aR6 = function(player) {
		for (var m4 = bQ.z, wk = player << 3, wl = wk + m4.lD[player], gD = 0, aC = wk; aC < wl; aC++) gD += m4.aDI[m4.aDF[aC]];
		return gD
	}, this.aPW = function(player) {
		for (var wk = player << 3, wl = wk + bQ.z.lD[player], aDF = bQ.z.aDF, aBi = bQ.z.aBi, iY = 0, aC = wk; aC < wl; aC++) iY += aBi[aDF[aC]];
		return iY
	}, this.ajl = function(player, ahc) {
		ahc = bQ.z.n1[ahc];
		return this.mY(player, ahc[ahc.length - 1])
	}, this.ajm = function(jI, jJ, g1, ajn) {
		var jM = bP.ft(jI),
			jI = bP.fv(jI),
			jO = bP.ft(jJ),
			jJ = bP.fv(jJ),
			jO = (g1 = Math.max(g1, 1), jO - jM),
			jJ = jJ - jI,
			jB = bO.gC(Math.abs(jO) * ajn, g1),
			ajn = bO.gC(Math.abs(jJ) * ajn, g1);
		return bP.g8(jM + Math.sign(jO) * jB, jI + Math.sign(jJ) * ajn)
	}, this.ahW = function(mU, fX) {
		for (var fl = mU.length - 1, fs = bP.ft(fX), fu = bP.fv(fX), aC = 0; aC < fl; aC++) {
			var jI = mU[aC],
				jJ = mU[aC + 1],
				oC = bP.ft(jI),
				jI = bP.fv(jI),
				oP = bP.ft(jJ),
				jJ = bP.fv(jJ);
			if (!(fs !== oC && fs !== oP && Math.sign(fs - oC) === Math.sign(fs - oP) || fu !== jI && fu !== jJ && Math.sign(fu - jI) === Math.sign(fu - jJ))) {
				if (oC === oP || jI === jJ) return aC;
				if (Math.abs(fs - oC) === Math.abs(fu - jI) && Math.abs(fs - oP) === Math.abs(fu - jJ)) return aC
			}
		}
		return -1
	}, this.aHN = function() {
		for (var ajq = mk[0], n3 = bQ.z.n3, mz = bQ.z.mz, h = [], aC = 0; aC < mz; aC++) bD.h7.ln(ajq, n3[aC] >> 3) && h.push(aC);
		return h
	}, this.mW = function(player, mU) {
		for (var wk = player << 3, wl = wk + bQ.z.lD[player], aDF = bQ.z.aDF, n1 = bQ.z.n1, iF = mU[0], lm = mU[mU.length - 1], aC = wk; aC < wl; aC++) {
			var hJ = n1[aDF[aC]];
			if (hJ[0] === iF && hJ[hJ.length - 1] === lm) return !0
		}
		return !1
	}
}

function ah3() {
	var aNL = 8,
		ajr = new Int32Array(aNL),
		ajs = new Uint16Array(aNL),
		ajt = new Uint16Array(aNL),
		aju = new Int32Array(aNL),
		ajv = 0,
		ajw = 0,
		ajx = -1,
		ajy = 0,
		ajz = 0,
		ak0 = 0,
		ak1 = new Int32Array(aNL);

	function ak5(akD, akE, ak3) {
		var m4 = bQ.z,
			akF = bP,
			tM = bQ.tM,
			mU = m4.n1[ak3],
			fl = mU.length,
			a22 = m4.nD[ak3] + 1;
		if (65535 === m4.ahg[ak3] && fl - 1 <= a22) return bQ.sK.ahf(ak3);
		for (var akG = ak6(m4.aBi[ak3]), akH = akF.jD(akD), akI = akF.jG(akD), akD = akF.jD(m4.nE[ak3]), m4 = akF.jG(m4.nE[ak3]), oC = akD, oD = m4, akL = 0, ij = a22; ij < fl; ij++) {
			var jA = akF.jY(mU[ij]),
				jB = akF.jD(jA) - oC,
				jA = akF.jG(jA) - oD;
			akL += Math.sqrt(jB * jB + jA * jA), oC += jB, oD += jA
		}
		var aSa = Math.max(16 * tM.ahz, akL / tM.ai0),
			em = aSa,
			akM = 0,
			oC = akD,
			oD = m4;
		for (ij = a22; ij < fl; ij++) {
			for (var ajQ = akF.jY(mU[ij]), oP = akF.jD(ajQ), oQ = akF.jG(ajQ), akN = Math.sqrt((oP - oC) * (oP - oC) + (oQ - oD) * (oQ - oD)); em <= akM + akN;) {
				var oO = (em - akM) / Math.max(akN, 1),
					fs = oC + oO * (oP - oC),
					oO = oD + oO * (oQ - oD);
				if (Math.sqrt((fs - akH) * (fs - akH) + (oO - akI) * (oO - akI)) * akG <= em * akE) return function(fs, fu, akQ) {
					fs = bP.g8(Math.floor(fs / 16), Math.floor(fu / 16));
					if (ad.iT(bP.fb(fs))) return fs;
					return akQ
				}(fs, oO, mU[ij]);
				em += aSa
			}
			akM += akN, oC = oP, oD = oQ
		}
		return mU[fl - 1]
	}

	function ak6(iY) {
		var tM = bQ.tM;
		return tM.ahl + Math.min(tM.ahm * iY, tM.ahn) + Math.min(iY >> 3, tM.aho)
	}
	this.dv = function() {
		ajr.fill(-1), ajx = -1
	}, this.iR = function(player, fX) {
		return !!bQ.nF.nG(player) && -1 !== (player = function(player, fX) {
			var aC, m4 = bQ.z,
				fl = m4.mz,
				ajg = bP.iz(),
				aZU = -1;
			for (aC = 0; aC < fl; aC++) {
				var ah9 = bQ.sK.ahf(aC),
					g1 = bP.jH(fX, ah9);
				ajg <= g1 || !bD.h7.ln(player, m4.n3[aC] >> 3) || (ah9 = ad.fT(bP.fb(ah9)), bQ.ly.ajY(player, ah9) && (ajg = g1, aZU = aC))
			}
			return aZU
		}(player, fX)) && (ajv = bQ.z.n3[player] >> 3, ajw = bQ.z.n2[player], !0)
	}, this.iS = function(jR) {
		var ak4, iY, fX, player = aE.fV,
			ak3 = bQ.ly.oB(ajv, ajw);
		ak3 < 0 || (fX = bQ.sK.ahf(ak3), -1 !== (ak4 = bQ.ly.aja(player, fX)) && (iY = ah.hn[player] * (jR + 1) / 1024, fX = ak5(bP.jY(ak4), ak6(iY), ak3)), function(player) {
			var aC, m4 = bQ.z,
				wk = player << 3,
				fl = m4.lD[player];
			for (ak1.fill(-1), aC = 0; aC < fl; aC++) ak1[aC] = m4.n2[m4.aDF[wk + aC]]
		}(player), ajx = fX, ajy = ajv, ajz = ajw, ak0 = bi.l6(), bR.gN[6] = 7, bB.iD.iP(jR, fX))
	}, this.aD4 = function(o9) {
		for (var aC = 0; aC < aNL; aC++) ajr[aC] === o9 && (ajr[aC] = -1)
	}, this.eq = function() {
		if (!aE.hu && !aE.hv && bD.h7.hx(1) && bD.h7.hy(aE.fV))
			for (var ak9 = bi.l6(), akB = (-1 !== ajx && ! function(ak9) {
					var aC, player = aE.fV,
						m4 = bQ.z,
						wk = player << 3,
						wl = wk + m4.lD[player];
					for (aC = wk; aC < wl; aC++) {
						var nB = m4.aDF[aC],
							mU = m4.n1[nB];
						if (m4.n0[nB] % 64 == 7 && mU[mU.length - 1] === ajx && ! function(o9) {
								var aC;
								for (aC = 0; aC < aNL; aC++)
									if (ak1[aC] === o9) return 1;
								return
							}(m4.n2[nB])) return function(o9) {
							var aC;
							for (aC = 0; aC < aNL; aC++)
								if (-1 === ajr[aC] || ajr[aC] === o9) return ajr[aC] = o9, ajs[aC] = ajy, ajt[aC] = ajz, aju[aC] = ajx
						}(m4.n2[nB]), ajx = -1
					}
					ak9 - ak0 > bQ.tM.ahy && (ajx = -1)
				}(ak9), ak9 % bQ.tM.ahx == 0), aC = 0; aC < aNL; aC++) - 1 !== ajr[aC] && ! function(hK, akB) {
				var ak3, player = aE.fV,
					nB = bQ.ly.oB(player, ajr[hK]);
				nB < 0 || !bQ.sK.akC(nB) ? ajr[hK] = -1 : (ak3 = bQ.ly.oB(ajs[hK], ajt[hK])) < 0 ? (ajr[hK] = -1, bB.iD.sJ(bQ.z.n2[nB])) : akB && (akB = bQ.z, akB = ak5(akB.nE[nB], ak6(akB.aBi[nB]), ak3), bP.jH(akB, aju[hK]) <= bQ.tM.ai1 || !
					bQ.tH.has(player) || (nB = 7 + (akB << 3), bQ.sK.e3(player, ajr[hK], nB) < 0) || (aju[hK] = akB, bB.iD.sN(ajr[hK], nB)))
			}(aC, akB)
	}
}

function agt() {
	function akV(player, ahc) {
		ahc = bP.jZ(bQ.z.nE[ahc]), ahc = ad.fT(bP.fb(ahc));
		return !!bQ.ly.ajY(player, ahc)
	}

	function akT(player) {
		return bQ.nF.nG(player) && !bQ.mV.mb()
	}
	this.iR = function(player, fX) {
		return !!akT(player) && -1 !== (fX = function(player, fX) {
			for (var fl = bQ.z.mz, nE = bQ.z.nE, n3 = bQ.z.n3, ajg = bP.iz(), aZU = -1, aC = 0; aC < fl; aC++) {
				var g1 = bP.jH(fX, bP.jZ(nE[aC]));
				g1 < ajg && bD.h7.ln(player, n3[aC] >> 3) && (ajg = g1, aZU = aC)
			}
			return aZU
		}(player, fX)) && !!akV(player, fX) && (bR.gN[3] = bQ.z.n2[fX], !0)
	}, this.sH = function(player, o9) {
		return !!akT(player) && !!bQ.ly.ahM(o9) && !!akV(player, bR.gN[2])
	}, this.ah8 = function(player, o9, akW) {
		return !! function(player, o9, akW) {
			if (akT(player) && bQ.ly.ahM(o9)) {
				o9 = bR.gN[2];
				if (bD.h7.ln(player, bQ.z.n3[o9] >> 3)) {
					if (function(player, ahc) {
							return bQ.ly.ajl(player, ahc) && (bR.h[0] = bQ.mV.md(bQ.z.n1[ahc]), bR.gN[1] = 6, !0)
						}(player, o9)) return 1;
					var ah9 = bP.jZ(bQ.z.nE[o9]),
						ak4 = bQ.ly.aja(player, ah9);
					if (-1 !== ak4) {
						ak4 = bP.jH(ak4, ah9);
						if (!(akW && 120 < ak4)) {
							akW = function(ahc, akZ, ah9) {
								var mU = bQ.z.n1[ahc],
									ahc = bQ.z.nD[ahc],
									akb = bP.jH(ah9, mU[ahc + 1]);
								if (akZ <= akb) return bQ.ly.ajm(ah9, mU[ahc + 1], akb, akZ);
								for (var g1 = akZ - akb, fl = mU.length - 1, aC = ahc + 1; aC < fl; aC++) {
									var akc = bP.jH(mU[aC], mU[aC + 1]);
									if (g1 <= akc) return bQ.ly.ajm(mU[aC], mU[aC + 1], akc, g1);
									g1 -= akc
								}
								return mU[fl]
							}(o9, ak4, ah9);
							if (bQ.lw.tC(player, akW, 1)) return bR.gN[1] = 6, 1
						}
					}
				}
			}
			return
		}(player, o9, akW) && (player = bR.gN[2], bQ.z.n0[player] = 64 + bQ.z.n0[player] % 64, bQ.n8.eu(o9, bQ.z.nI), !0)
	}
}

function agi() {
	function akj(player, iY, akf, ah9) {
		var kI;
		if (ad.fc(akf)) kI = aE.fi;
		else {
			if ((kI = ad.fd(akf)) === player) return void bg.hB(player, iY - bD.h7.hA(player, iY), 12);
			if (!bw.fe(player, kI)) return void bB.lB.sb(player, kI, iY)
		}
		ae.kU(player, kI) || ae.kn(player) ? (ah.hD[player].push(ah9 << 2), ae.eu(player, iY, kI), aG.kG(player, !0)) : bg.hB(player, iY, 12)
	}
	this.eq = function() {
		for (var n0 = bQ.z.n0, nE = bQ.z.nE, ahg = bQ.z.ahg, aC = bQ.z.mz - 1; 0 <= aC; aC--) 65535 === ahg[aC] && n0[aC] % 64 != 7 && function(aC, ah9, ii) {
			if (6 === ii) {
				if (bQ.n8.ahQ(aC, ah9)) return bQ.z.nD[aC]++, bQ.z.ahg[aC] = 0, 0
			} else {
				var player = bQ.z.n3[aC] >> 3,
					iY = bQ.z.aBi[aC],
					akf = -1;
				if (ii < 4)
					if (-1 === (akf = -1 !== (akf = function(ah9, target) {
							for (var j5 = bP.ix, fa = bP.fb(ah9), g4 = 0; g4 < 4; g4++)
								if (0 <= target && bQ.ly.aji(fa + j5[g4]) === target) return fa + j5[g4];
							return -1
						}(ah9, bQ.z.aiR[aC])) || bD.h7.kW(player) ? akf : function(ah9, player) {
							var g4, fp, j5 = bP.ix,
								fa = bP.fb(ah9);
							for (g4 = 0; g4 < 4; g4++)
								if (fp = fa + j5[g4], ad.fc(fp)) return fp;
							for (g4 = 0; g4 < 4; g4++)
								if (fp = fa + j5[g4], ad.a2g(player, fp)) return fp;
							return -1
						}(ah9, player)) && bD.h7.kW(player)) ii = 4;
					else if (-1 === akf) return bQ.z.n0[aC] = 7, 0;
				bg.aki(player), bQ.z.aDI[aC] = 0, ii < 4 ? akj(player, iY, akf, ah9) : 4 === ii ? function(player, iY, ah9) {
					var aC, fp, j5 = bP.ix,
						fa = bP.fb(ah9);
					for (aC = 0; aC < 4; aC++)
						if (fp = fa + j5[aC], ad.fc(fp)) return akj(player, iY, fp, ah9);
					for (aC = 0; aC < 4; aC++)
						if (fp = fa + j5[aC], ad.hL(fp) && !ad.a2j(player, fp)) return akj(player, iY, fp, ah9);
					for (aC = 0; aC < 4; aC++)
						if (fp = fa + j5[aC], ad.hL(fp)) return akj(player, iY, fp, ah9)
				}(player, iY, ah9) : 5 === ii && function(player, iY, ah9) {
					var aC, fp, j5 = bP.ix,
						fa = bP.fb(ah9);
					for (aC = 0; aC < 4; aC++)
						if (fp = fa + j5[aC], ad.hL(fp) && ad.a2j(player, fp)) return akj(player, iY, fp, ah9);
					for (aC = 0; aC < 4; aC++)
						if (fp = fa + j5[aC], ad.hL(fp)) return akj(player, iY, fp, ah9);
					for (aC = 0; aC < 4; aC++)
						if (fp = fa + j5[aC], ad.fc(fp)) return akj(player, iY, fp, ah9)
				}(player, iY, ah9)
			}
			return 1
		}(aC, bP.jZ(nE[aC]), n0[aC] % 64) && (bQ.n8.ahN(aC), bQ.aPZ.aiI(aC))
	}, this.ake = function(player, fX, ii, o9, iY) {
		if (!(5 <= ii)) {
			var aif = aE.fV;
			if (bD.h7.hy(aif) && bw.fe(player, aif) && player !== aif && 0 !== ah.hS[aif].length && bD.h7.a8O(player, 5)) {
				for (var akf, fz = !1, aC = 0; aC < 4; aC++)
					if (akf = fX + bP.iw[aC] << 2, ad.fg(akf) && !ad.fc(akf) && ad.fd(akf) === aif) {
						fz = !0;
						break
					} fz && (aO.aBt(719, 0), ii = iY < 25e3 ? L(561) + " (" + bD.pi.a3z(iY) + ") ⛵" : L(562) + " (" + bD.pi.a3z(iY) + ") 🚢", aO.a3A(180, ii, 719, player, bE.r9, bE.qX, -1, !0, void 0, {
					g5: 1,
					o9: o9
				}))
			}
		}
	}
}

function agf() {
	this.lN = 512, this.ahi = 6, this.mz = 0, this.nI = 0, this.n3 = new Uint16Array(this.lN), this.nE = new Uint32Array(this.lN), this.ahg = new Uint16Array(this.lN), this.aBi = new Uint32Array(this.lN), this.aiN = new Uint16Array(this.lN), this
		.n2 = new Uint16Array(this.lN), this.n0 = new Uint8Array(this.lN), this.aiP = new Uint8Array(this.lN), this.aiQ = new Uint8Array(this.lN), this.n1 = new Array(this.lN), this.nD = new Uint16Array(this.lN), this.ahh = new Uint32Array(this.lN),
		this.aDI = new Uint16Array(this.lN), this.aiR = new Int16Array(this.lN);
	var akm = new Float64Array(this.lN),
		fxFake = (this.lD = new Uint8Array(aE.fi), this.aDF = new Uint16Array(aE.fi << 3), this.dv = function() {
			this.mz = 0, this.nI = 0, this.lD.fill(0), this.n1.fill(null)
		}, this.nK = function(player, jR) {
			var iY = bR.gI[0],
				n4 = bR.gN[1],
				mU = bR.h[0],
				akn = this.nI,
				fl = this.mz,
				ako = bP.jY(mU[0]),
				akp = this.lD[player],
				akq = (player << 3) + akp;
			this.n3[fl] = akq, this.nE[fl] = ako, this.ahg[fl] = 0, iY < 60 && (bD.h7.h8(player, 60 - iY), iY = 60), this.aBi[fl] = iY, this.aiN[fl] = bQ.jb.nK(fl, bP.ja(ako)), this.n2[fl] = akn, this.n0[fl] = n4, this.aiP[fl] = 0, this.aiQ[fl] =
				0, this.n1[fl] = mU, this.nD[fl] = 0, this.ahh[fl] = ako, this.aDI[fl] = jR + 1, this.aiR[fl] = bQ.ly.ajj(mU[mU.length - 1], n4), this.nI = (akn + 1) % 65536, this.lD[player] = akp + 1, this.aDF[akq] = fl, this.mz++, bQ.n4.ake(
					player, mU[mU.length - 1], n4, akn, iY), bQ.aBj.show(player, akn)
		}, this.eq = function() {
			bQ.n4.eq(), bQ.tH.eq();
			var tM = bQ.tM;
			if (! function(vc) {
					var akv, tM = bQ.tM,
						akx = tM.ahk;
					if (__fx.shipSmoothing.onTick(vc, bi.l6(), akx, bV.fw << 4), bi.l6() % akx == 0)
						for (var aQU, nE = vc.nE, aBi = vc.aBi, aiQ = vc.aiQ, ahg = vc.ahg, aiN = vc.aiN, fl = vc.mz, aii = bV.fw << 4, aC = fl - 1; 0 <= aC; aC--) 65535 === ahg[aC] || aiQ[aC] || (aQU = aBi[aC], aQU = tM.ahl + Math.min(tM.ahm *
							aQU, tM.ahn) + Math.min(aQU >> 3, tM.aho), akv = nE[aC], nE[aC] = aQU = vq(vc, aC, aQU * akx, aii), aiN[aC] = bQ.jb.aky(aiN[aC], akv, aQU))
				}(this), bi.l6() % tM.ahp == 0) {
				var aC, m4, g5, ev, al8, a3d, al9, iF, aF9, oC, oD, ako, lm, alA, alB, hJ = aE.fV,
					em = bQ.ly.aPW(hJ),
					fl = (vc = this).mz,
					nE = vc.nE,
					n3 = vc.n3,
					aBi = vc.aBi,
					aiP = vc.aiP,
					jb = bQ.jb.jb,
					alC = jb.length,
					alD = bQ.jb.alD,
					aii = bV.fw << 4,
					alE = aE.il,
					aeX = bj.fj,
					ajg = bQ.tM.ahv * bQ.tM.ahv,
					vc = bQ.tM.ahp,
					alF = 1 << Math.min(vc + 1, 7),
					hk = akm;
				for (hk.fill(0, 0, fl), aC = 0; aC < fl; aC++)
					for (ako = nE[aC], m4 = bP.ja(ako), iF = n3[aC] >> 3, oC = ako % aii, oD = ~~((ako + .5) / aii), alB = aBi[aC], g5 = 0; g5 < 9; g5++)
						if (!((al8 = m4 + alD[g5]) < 0 || alC <= al8))
							for (al9 = jb[al8], a3d = al9.length, ev = 0; ev < a3d; ev++) alA = al9[ev], lm = n3[alA] >> 3, iF == lm || alE && aeX[iF] === aeX[lm] && aeX[iF] || (lm = nE[alA], (aF9 = oC - lm % aii) * aF9 + (aF9 = oD - ~~((lm +
								.5) / aii)) * aF9 < ajg && (hk[alA] += alB));
				for (aC = 0; aC < fl; aC++) 0 !== hk[aC] && (aBi[aC] = Math.max(aBi[aC] - hk[aC], 0), aiP[aC] = alF);
				bg.hB(hJ, em - bQ.ly.aPW(hJ), 15)
			}
			bi.l6() % tM.ahq === tM.ahr && ! function(vc) {
					for (var g5, fP, aBi = vc.aBi, n3 = vc.n3, tK = ah.hn, tM = bQ.tM, hK = tM.ahs, fl = vc.mz, aC = 0; aC < fl; aC++) {
						var player = n3[aC] >> 3,
							aFo = af.aR8(player),
							target = bQ.ly.aDH(aC),
							gD = aBi[aC];
						gD < target ? (g5 = Math.min(bO.gC(tK[player], tM.aht), gD), fP = Math.max(bO.gC(g5, hK), 1), fP = Math.min(fP, target - gD, tK[player]), aBi[aC] = gD + fP, tK[player] -= fP) : target < gD && (g5 = Math.max(bO.gC(aFo, tM
							.ahu), gD), fP = Math.max(bO.gC(g5, hK), 1), fP = Math.min(fP, gD - target), aBi[aC] = gD - fP, bD.h7.hA(player, fP))
					}
				}(this),
				function(vc) {
					for (var aBi = vc.aBi, aiP = vc.aiP, aC = vc.mz - 1; 0 <= aC; aC--) aiP[aC] = aiP[aC] >> 1, 0 === aBi[aC] && (bQ.n8.ahN(aC), bQ.aPZ.aiI(aC))
				}(this)
		}, this.fxNames = {
			fxPos: "nE",
			fxId: "n2",
			fxPath: "n1",
			fxSeg: "nD",
			fxProgress: "ahg",
			fxTroops: "aBi",
			fxBlocked: "aiQ",
			fxCount: "mz"
		}, null);

	function vq(vc, aC, g1, aii) {
		var mU = vc.n1[aC],
			fl = mU.length,
			ahd = vc.nD[aC],
			ako = 0 === ahd ? vc.ahh[aC] : bP.jY(mU[ahd]),
			al3 = (al1 = (ajQ = bP.jY(mU[ahd + 1])) % aii) - (akz = ako % aii),
			al4 = (al2 = ~~((ajQ + .5) / aii)) - (al0 = ~~((ako + .5) / aii)),
			fo = Math.max(~~Math.sqrt(al3 * al3 + al4 * al4 + .5), 1),
			ako = bO.gC(fo * (65535 - vc.ahg[aC]), 65535) + function(mU, from, aii) {
				for (var eT = 0, fl = mU.length - 1, ij = from; ij < fl; ij++) {
					var ako = bP.jY(mU[ij]),
						ajQ = bP.jY(mU[ij + 1]),
						jB = ajQ % aii - ako % aii,
						ajQ = bO.gC(ajQ, aii) - bO.gC(ako, aii);
					eT += ~~Math.sqrt(jB * jB + ajQ * ajQ + .5)
				}
				return eT
			}(mU, ahd + 1, aii),
			hE = bO.gC(65535 * ako + g1 - 1, g1);
		if (hE <= 1) return vc.nD[aC] = fl - 2, vc.ahg[aC] = 65535, bP.jY(mU[fl - 1]);
		g1 = bO.gC(65535 * ako, hE);
		for (var al6 = vc.ahg[aC] + Math.max(bO.gC(g1, fo), 1); 65535 <= al6 && ahd + 2 < fl;) {
			ahd++;
			var ajQ, al1, al2, akz = al1,
				al0 = al2,
				al3 = (al1 = (ajQ = bP.jY(mU[ahd + 1])) % aii) - akz,
				al4 = (al2 = ~~((ajQ + .5) / aii)) - al0,
				al7 = Math.max(~~Math.sqrt(al3 * al3 + al4 * al4 + .5), 1),
				al6 = bO.gC((al6 - 65535) * fo, al7),
				fo = al7
		}
		return vc.nD[aC] = ahd, 65535 <= al6 ? (vc.ahg[aC] = 65535, ajQ) : (vc.ahg[aC] = al6, akz + bO.gC(al6 * al3, 65535) + aii * (al0 + bO.gC(al6 * al4, 65535)))
	}
	this.fxPredict = function(fxIndex, fxOut) {
		var fxCount = 0,
			fxPoints = (fxOut[fxCount++] = this.nE[fxIndex], this.n1[fxIndex]);
		if (65535 !== this.ahg[fxIndex] && !this.aiQ[fxIndex] && null !== fxPoints) {
			for (var fxConfig = bQ.tM, fxTroops = this.aBi[fxIndex], fxTroops = fxConfig.ahl + Math.min(fxConfig.ahm * fxTroops, fxConfig.ahn) + Math.min(fxTroops >> 3, fxConfig.aho), fxFrom = ((fxFake = null === fxFake ? {
					n1: null,
					ahh: null,
					nD: new Uint16Array(this.nE.length),
					ahg: new Uint16Array(this.nE.length)
				} : fxFake).n1 = this.n1, fxFake.ahh = this.ahh, this.nD[fxIndex]), fxTroops = (fxFake.nD[fxIndex] = fxFrom, fxFake.ahg[fxIndex] = this.ahg[fxIndex], vq(fxFake, fxIndex, fxTroops * fxConfig.ahk, bV.fw << 4)), fxTo = fxFake.nD[
					fxIndex], fxK = fxFrom + 1; fxK <= fxTo && fxCount < fxOut.length - 1; fxK++) fxOut[fxCount++] = bP.jY(fxPoints[fxK]);
			fxOut[fxCount++] = fxTroops
		}
		return fxCount
	}
}

function agg() {
	this.alG = 32, this.shift = 5, this.fs = 0, this.fu = 0, this.jc = 0, this.alH = 0, this.alI = 4, this.jb = null, this.alD = new Int16Array(9), this.dv = function() {
		for (this.shift = 5; 16 << this.shift < bQ.tM.ahv;) this.shift++;
		this.alG = 1 << this.shift, this.jc = 1 + bO.gC(bV.fw - 1, this.alG), this.alH = 1 + bO.gC(bV.fx - 1, this.alG), this.jb = new Array(this.jc * this.alH), bD.tw.a7F(this.jb);
		var fs, fu, alD = this.alD,
			j = this.jc;
		for (fs = -1; fs <= 1; fs++)
			for (fu = -1; fu <= 1; fu++) alD[3 * (1 + fu) + 1 + fs] = fu * j + fs
	}, this.nK = function(alK, aC) {
		return this.jb[aC].push(alK), this.jb[aC].length - 1
	}, this.aky = function(alL, ako, ajQ) {
		var alM, alN, ako = bP.ja(ako),
			ajQ = bP.ja(ajQ);
		return ako === ajQ ? alL : (alM = this.jb[ako].pop(), this.jb[ako].length === alL ? this.nK(alM, ajQ) : (alN = this.jb[ako][alL], this.jb[ako][alL] = alM, bQ.z.aiN[alM] = alL, this.nK(alN, ajQ)))
	}
}

function agk() {
	function alW(alT, alO) {
		var mU;
		return alT === alO ? new Uint32Array([alT, alO]) : null !== (mU = bQ.agl.alX(alT, alO)) ? mU : function(alT, alO) {
			var aC, fo, fX, fr, a1R, a5d, a99, h, gS = bR.gS,
				buffer = (gS.fill(0), [alO]),
				iy = (gS[alO] = 1, bP.iy),
				fl = buffer.length;
			for (; 0 === gS[alT] && fl;) {
				for (h = [], aC = 0; aC < fl; aC++)
					for (fX = buffer[aC], a99 = gS[fX], fo = 0; fo < 8; fo++) fr = fX + iy[fo], ad.iT(4 * fr) && (a1R = gS[fr], a5d = a99 + 5 + ((1 & fo) << 1), 0 === a1R ? (h.push(fr), gS[fr] = a5d) : gS[fr] = Math.min(a5d, a1R));
				fl = (buffer = h).length
			}
			return 0 !== gS[alT] ? alZ(alO, alT) : null
		}(alT, alO)
	}

	function alZ(jI, alf) {
		for (var iy = bP.iy, alg = -1, ii = 0, nh = []; alf !== jI;)(ii = function(fX, ii) {
			var gS = bR.gS,
				iy = bP.iy,
				a99 = gS[fX];
			if (a99 - gS[fX + iy[ii]] != 5 + ((1 & ii) << 1))
				for (var g4 = 0; g4 < 8; g4++) {
					var fo = g4 + ii + 6 & 7;
					if (a99 - gS[fX + iy[fo]] == 5 + ((1 & fo) << 1)) return fo
				}
			return ii
		}(alf, ii)) !== alg && (nh.push(alf), alg = ii), alf += iy[ii];
		return nh.push(jI), new Uint32Array(nh)
	}
	this.lx = function(player, alO) {
		return -1 !== alO && !!bQ.ly.mZ(player, alO) && this.tC(player, alO, 0, !0)
	}, this.tC = function(player, alO, alP, alQ) {
		player = function(player, alO, alP, alQ) {
			var ak4 = bQ.ly.aja(player, alO);
			if (-1 === ak4) return -1;
			ak4 = bQ.ly.lz(ak4, alO);
			if (-1 === ak4) return -1;
			var ala = bP.jY(ak4);
			if (bQ.agl.alU(ala, bP.jY(alO))) return bR.h[0] = new Uint32Array([ak4, alO]), -2;
			if (!alQ) return null === (ala = alW(ak4, alO)) ? -1 : (bR.h[0] = ala, -2);
			alQ = bQ.mV.ma(ak4, alO);
			if (0 <= alQ) return alQ;
			if (bQ.mV.mb()) return -1;
			if (0 <= (alQ = bQ.mV.ma(alO, ak4))) return bQ.mV.mc(bQ.mV.md(bQ.mV.get(alQ)));
			if (ak4 === alO) return bQ.mV.mc(new Uint32Array([ak4, alO]));
			if (0 <= (alQ = bQ.agl.tC(ak4, alO))) return alQ;
			return alP ? function(alc, player) {
				var alf, gS = bR.gS,
					buffer = (gS.fill(0), [alc]),
					iy = (gS[alc] = 1, bP.iy),
					ald = -1,
					fl = buffer.length;
				for (; - 1 === ald && fl;) {
					for (var h = [], aC = 0; aC < fl; aC++)
						for (var fX = buffer[aC], a99 = gS[fX], fo = 0; fo < 8; fo++) {
							var a1R, a5d, fr = fX + iy[fo],
								fP = 4 * fr;
							ad.iT(fP) ? (a1R = gS[fr], a5d = a99 + 5 + ((1 & fo) << 1), 0 === a1R ? (h.push(fr), gS[fr] = a5d) : gS[fr] = Math.min(a5d, a1R)) : -1 === ald && fo % 2 == 0 && ad.a2g(player, fP) && (ald = fX)
						}
					fl = (buffer = h).length
				}
				return -1 !== ald ? (alf = alZ(alc = alc, alf = ald), 0 <= (alc = bQ.mV.ma(alf[0], alc)) ? alc : bQ.mV.mc(alf)) : -1
			}(alO, player) : -1
		}(player, alO, alP, alQ);
		if (-2 !== player) {
			if (-1 === player) return !1;
			bR.h[0] = bQ.mV.get(player)
		}
		return !0
	}, this.alS = function(ako, alT, alO) {
		return bQ.agl.alU(ako, bP.jY(alO)) ? (bR.h[0] = new Uint32Array([alT, alO]), !0) : this.alV(alT, alO)
	}, this.alV = function(alT, alO) {
		alT = alW(alT, alO);
		return null !== alT && (bR.h[0] = alT, !0)
	}
}

function agm() {
	function alR(alT, alO) {
		var jM = bP.ft(alT),
			jN = bP.fv(alT),
			jO = bP.ft(alO),
			jP = bP.fv(alO);
		return jM === jO ? alj(jM, jN, jP) ? new Uint32Array([alT, alO]) : null : jN === jP ? alk(jN, jM, jO) ? new Uint32Array([alT, alO]) : null : alm(jM, jN, jO, jP, alT, alO) || alm(jO, jP, jM, jN, alT, alO)
	}

	function alj(i1, jN, jP) {
		for (var kP = Math.min(jN, jP), oU = Math.max(jN, jP), fu = kP + 1; fu < oU; fu++)
			if (!ad.iT(bP.jV(i1, fu))) return;
		return 1
	}

	function alk(i3, jM, jO) {
		for (var kP = Math.min(jM, jO), oU = Math.max(jM, jO), fs = kP + 1; fs < oU; fs++)
			if (!ad.iT(bP.jV(fs, i3))) return;
		return 1
	}

	function alm(jM, jN, jO, jP, alT, alO) {
		for (var fl = Math.min(Math.abs(jO - jM), Math.abs(jP - jN)), jB = Math.sign(jO - jM), jE = Math.sign(jP - jN), aC = 0; aC < fl; aC++)
			if (!ad.iT(bP.jV(jM += jB, jN += jE))) return null;
		return jM === jO ? alj(jM, jN, jP) ? new Uint32Array([alT, bP.g8(jM, jN), alO]) : null : alk(jN, jM, jO) ? new Uint32Array([alT, bP.g8(jM, jN), alO]) : null
	}
	this.alU = function(ako, ajQ) {
		for (var aii = bV.fw << 4, oC = ako % aii, oD = bO.gC(ako, aii), jB = ajQ % aii - oC, jE = bO.gC(ajQ, aii) - oD, hE = Math.max(Math.abs(jB), Math.abs(jE)), ali = -1, aC = 0; aC <= hE; aC++) {
			var fs = oC + bO.gC(jB * aC, Math.max(hE, 1)),
				fu = oD + bO.gC(jE * aC, Math.max(hE, 1)),
				fs = bP.g8(fs >> 4, fu >> 4);
			if (fs !== ali && !ad.iT(bP.fb(fs))) return !1;
			ali = fs
		}
		return !0
	}, this.alX = alR, this.tC = function(alT, alO) {
		alT = alR(alT, alO);
		return null === alT ? -1 : bQ.mV.mc(alT)
	}
}

function agr() {
	var aln = [];
	this.dv = function() {
		aln = []
	}, this.mb = function() {
		return 65536 === aln.length
	}, this.ma = function(alT, alO) {
		for (var mV = aln, fl = mV.length, aC = 0; aC < fl; aC++) {
			var hJ = mV[aC];
			if (hJ[0] === alT && hJ[hJ.length - 1] === alO) return aC
		}
		return -1
	}, this.md = function(mU) {
		var alo = new Uint32Array(mU.length);
		return alo.set(mU), alo.reverse()
	}, this.ahU = function(iF, lm) {
		var hE = iF.length - 1,
			alp = new Uint32Array(hE + lm.length);
		return alp.set(iF, 0), alp.set(lm, hE), alp
	}, this.ahZ = function(iF, lm, a0v, fX, alq) {
		alq && (a0v = (lm = this.md(lm)).length - a0v - 2);
		alq = lm.subarray(a0v + 1 + (fX === lm[a0v + 1])), fX = new Uint32Array(iF.length + alq.length);
		return fX.set(iF, 0), fX.set(alq, iF.length), fX
	}, this.mc = function(mU) {
		return aln.push(mU), aln.length - 1
	}, this.get = function(aC) {
		return aln[aC]
	}, this.mX = function() {
		return aln
	}, this.als = function(alT, alO) {
		return null
	}
}

function agy() {
	this.e3 = function(player, o9, sD) {
		player = bQ.ly.oB(player, o9);
		return player < 0 || !this.akC(player) || (o9 = 7 & sD, !bP.jW(sD = sD >> 3)) || 3 < o9 && 7 != o9 || (bR.gN[1] = o9, !bQ.nF.tB(sD)) || (o9 = bP.fb(this.ahf(player)), !ad.iT(o9)) || ad.fT(o9) !== ad.fT(bP.fb(sD)) ? -1 : player
	}, this.tI = function(player, nB, sD) {
		var m4 = bQ.z,
			fX = sD >> 3,
			sD = 7 & sD,
			alc = this.ahf(nB);
		return !!bQ.lw.alS(m4.nE[nB], alc, fX) && (m4.n1[nB] = bR.h[0], m4.nD[nB] = 0, m4.ahg[nB] = 0, m4.ahh[nB] = m4.nE[nB], m4.n0[nB] = sD, m4.aiR[nB] = bQ.ly.ajj(fX, sD), bQ.n4.ake(player, fX, sD, m4.n2[nB], m4.aBi[nB]), bQ.aBj.show(player,
			m4.n2[nB]), !0)
	}, this.tF = function(player, o9, jR) {
		jR = Math.min(jR, 1023) + 1;
		return !!this.sL(player, o9, jR) && (bQ.z.aDI[bR.gN[2]] = jR, !0)
	}, this.sL = function(player, o9, aCf) {
		return !!bD.h7.hy(player) && !((player = bQ.ly.oB(player, o9)) < 0 || bQ.z.aDI[player] === aCf || (bR.gN[2] = player, 0))
	}, this.akC = function(nB) {
		nB = bQ.z.n0[nB] % 64;
		return nB < 4 || 7 == nB
	}, this.ahf = function(nB) {
		var fX = bP.jZ(bQ.z.nE[nB]);
		if (!ad.iT(bP.fb(fX)))
			for (var j5 = bP.iy, aC = 0; aC < 8; aC++)
				if (ad.iT(bP.fb(fX + j5[aC]))) return fX + j5[aC];
		return fX
	}
}

function agv() {
	this.eq = function(player, o9) {
		return !!bQ.sK.sL(player, o9, 0) && (o9 = bR.gN[2], bQ.z.aDI[o9] = 0, function(player, nB) {
			var aC, g4;
			if (bQ.sK.akC(nB)) {
				var ah9 = bQ.sK.ahf(nB),
					alt = bP.fb(ah9);
				if (ad.iT(alt)) {
					var akS = ad.fT(alt),
						ajZ = ah.hS[player],
						j5 = bP.iw,
						alv = -1,
						alw = 0,
						alx = 0;
					for (aC = 0; aC < ajZ.length; aC++) {
						var aly = ajZ[aC] >> 2;
						for (g4 = 0; g4 < 4; g4++) {
							var alz = aly + j5[g4],
								aNj = bP.fb(alz);
							ad.iT(aNj) && ad.fT(aNj) === akS && (aNj = bP.jK(alz, ah9), -1 === alv || aNj < alx) && (alv = alz, alw = (g4 + 2) % 4, alx = aNj)
						}
					} - 1 !== alv && bP.jW(alv) && bQ.sK.tI(player, nB, (alv << 3) + alw)
				}
			}
		}(player, o9), !0)
	}
}

function agz() {
	var ajr = -1;

	function ak8() {
		return !aE.hu && !aE.hv && bD.h7.hx(1) && bD.h7.hy(aE.fV)
	}
	this.dv = function() {
		ajr = -1
	}, this.aCj = function() {
		var player;
		return -1 === ajr ? -1 : (player = aE.fV, !bD.h7.hy(player) || (player = bQ.ly.oB(player, ajr)) < 0 || !bQ.sK.akC(player) ? ajr = -1 : player)
	}, this.select = function(o9) {
		var nB;
		ak8() && (-1 !== this.aCj() && ajr === o9 ? ajr = -1 : 0 <= (nB = bQ.ly.oB(aE.fV, o9)) && bQ.sK.akC(nB) && (ajr = o9))
	}, this.click = function(mO, mP, fX, a6r) {
		var aCi;
		return ak8() ? -1 === (aCi = this.aCj()) ? -1 !== (mO = function(mO, mP) {
			for (var player = aE.fV, m4 = bQ.z, wk = player << 3, wl = wk + m4.lD[player], am0 = bP.jC(mO), am1 = bP.jF(mP), ajg = 0, aZU = -1, aC = wk; aC < wl; aC++) {
				var jB, fxDrawn, nB = m4.aDF[aC];
				bQ.sK.akC(nB) && (fxDrawn = __fx.shipSmoothing.smoothedPosition(nB, m4.nE[nB]), jB = am0 - bP.jD(fxDrawn), fxDrawn = am1 - bP.jG(fxDrawn), jB = jB * jB + fxDrawn * fxDrawn, (fxDrawn = bQ.aAV.ajh(m4.aBi[nB])) * fxDrawn <
					jB && !bQ.a2p.ain(nB, mO, mP) || (-1 === aZU || jB < ajg) && (ajg = jB, aZU = nB))
			}
			return aZU
		}(mO, mP)) && (ajr = bQ.z.n2[mO], !0) : (function(nB, fX) {
			var player = aE.fV,
				alt = bP.fb(bQ.sK.ahf(nB)),
				alt = ad.fT(alt);
			bQ.iN.am2(player, fX, alt) ? bQ.tH.has(player) ? (fX = (bR.gN[7] << 3) + bR.gN[6], bQ.sK.e3(player, bQ.z.n2[nB], fX) < 0 ? bo.tE.am3() : (bQ.iQ.aD4(bQ.z.n2[nB]), bB.iD.sN(bQ.z.n2[nB], fX))) : bo.tE.am4() : bo.tE.am3()
		}(aCi, fX), a6r || (ajr = -1), !0) : !(ajr = -1)
	}, this.ajh = function(iY) {
		var tM = bQ.tM,
			iY = 13 * (.9 + .1 * Math.log10(Math.max(iY, 1))),
			aI6 = bD.tp.wp(tM.aiG, 1.7),
			aI6 = bP.jU(aI6),
			iY = Math.min(tM.aiF * iY, Math.max(tM.aiE * iY, aI6));
		return bM.uH() && (iY *= tM.aiH), iY
	}
}

function agh() {
	var a3J = 32,
		a3I = new Array(2);

	function a7j(ev) {
		var fs, fu, fX, jE, jB, io = a3J,
			a7i = bD.tp.a7j(io, io),
			iu = bD.tp.getContext(a7i, !0),
			ir = bD.tp.getImageData(iu, io, io),
			a3D = ir.data,
			m4 = (io >> 1) - .5,
			m5 = Math.sqrt(m4 * m4);
		for (a3D.fill(255), fu = 0; fu < io; fu++)
			for (fs = 0; fs < io; fs++) jB = fs - m4, jE = fu - m4, fX = 4 * (fu * io + fs), jB = 714 * (m5 - Math.sqrt(jB * jB + jE * jE)) / m5, a3D[2 + fX] = ev, a3D[3 + fX] = 255 < jB ? 0 : jB;
		return iu.putImageData(ir, 0, 0), a7i
	}
	this.am5 = -1, this.dv = function() {
		this.am5 = -1, a3I[0] || (a3I[0] = a7j(255), a3I[1] = a7j(0))
	}, this.am6 = function(iu, fP, fs, fu, eT, aC) {
		bD.h7.hy(aE.fV) && (iu.setTransform(fP *= 4 / 3 * .625, 0, 0, fP, fs - (eT *= 4 / 3), fu - eT), iu.drawImage(a3I[+(bQ.z.n2[aC] === this.am5)], 0, 0))
	}
}

function agq() {
	var am7 = -1;

	function am8(player, aej, akS) {
		return (ad.iT(bP.fb(aej)) ? function(player, aej, akS) {
			var id = ad.fT(bP.fb(aej));
			return !!amD(player, id, akS) && (bR.gN[6] = 7, bR.gN[7] = aej, !0)
		} : ((am7 = bQ.ly.aji(bP.fb(aej))) === player && -1 === akS && (am7 = -1), am9))(player, aej, akS)
	}

	function am9(player, aej, akS) {
		for (var aek = bP.iz(), amB = [];;) {
			var ald = function(aej, aek, amB, player) {
				for (var i1 = bP.ft(aej), i3 = bP.fv(aej), aem = bV.fw - 2, aFF = bV.fx - 2, aen = -1, fo = 0; fo < aek; fo++) {
					var aFE = Math.max(i1 - fo, 1),
						aTt = Math.max(i3 - fo, 1),
						a2U = Math.min(i1 + fo, aem),
						a2T = Math.min(i3 + fo, aFF),
						jI = aeo(i1, a2U - i1, i3 - fo, amB, aFF, 1, player),
						jJ = aeo(i1 - 1, i1 - aFE - 1, i3 - fo, amB, aFF, -1, player),
						a2U = aeo(i1, a2U - i1, i3 + fo, amB, aFF, 1, player),
						aFE = aeo(i1 - 1, i1 - aFE - 1, i3 + fo, amB, aFF, -1, player),
						aer = aes(i3, a2T - i3 - 1, i1 - fo, amB, aem, 1, player),
						aet = aes(i3 - 1, i3 - aTt - 2, i1 - fo, amB, aem, -1, player),
						a2T = aes(i3, a2T - i3 - 1, i1 + fo, amB, aem, 1, player),
						aTt = aes(i3 - 1, i3 - aTt - 2, i1 + fo, amB, aem, -1, player);
					if (aen = aew(aen, jI, aej), aen = aew(aen, jJ, aej), aen = aew(aen, a2U, aej), aen = aew(aen, aFE, aej), aen = aew(aen, aer, aej), aen = aew(aen, aet, aej), aen = aew(aen, a2T, aej), 0 <= (aen = aew(aen, aTt, aej)) && fo *
						fo >= bP.jK(aen, aej)) return aen
				}
				return -1
			}(aej, aek, amB, player);
			if (-1 === ald) break;
			var id = ad.fT(bP.fb(ald));
			if (amD(player, id, akS)) return !! function(player, ald, aej) {
				for (var ii = bP.jf(ald, aej), aC = 0; aC < 4; aC++) {
					var fX = bP.jd(ald, ii);
					if (amG(bP.fb(fX), player)) return bR.gN[6] = ii, 1;
					ii = (ii + 1) % 4
				}
				return
			}(player, ald, aej) && (bR.gN[7] = ald, !0);
			amB.push(id)
		}
		return !1
	}

	function amD(player, id, akS) {
		return -1 === akS ? bQ.ly.ajY(player, id) : id === akS
	}

	function aeo(fs, fl, fu, amB, aFF, gB, player) {
		if (!(fu < 1 || aFF < fu))
			for (var aC = 0; aC <= fl; aC++) {
				var fP = bP.jV(fs, fu);
				if (bQ.ly.ahj(fP) && !bD.tw.has(amB, ad.fT(fP)) && amF(fP, player)) return fP >> 2;
				fs += gB
			}
		return -1
	}

	function aes(fu, fl, fs, amB, aem, gB, player) {
		if (!(fs < 1 || aem < fs)) {
			fl = Math.max(fl, 0);
			for (var aC = 0; aC <= fl; aC++) {
				var fP = bP.jV(fs, fu);
				if (bQ.ly.ahj(fP) && !bD.tw.has(amB, ad.fT(fP)) && amF(fP, player)) return fP >> 2;
				fu += gB
			}
		}
		return -1
	}

	function aew(jI, jJ, aej) {
		return -1 !== jJ && (-1 === jI || bP.jK(jJ, aej) < bP.jK(jI, aej)) ? jJ : jI
	}

	function amF(fP, player) {
		for (var j5 = bP.ix, aC = 0; aC < 4; aC++)
			if (amG(fP + j5[aC], player)) return 1
	}

	function amG(fP, player) {
		return -1 === am7 ? ad.aOp(fP, player) : bQ.ly.aji(fP) === am7
	}
	this.iO = function(player, aej) {
		return !!bQ.nF.nG(player) && am8(player, aej, -1)
	}, this.am2 = am8, this.iU = function(player, aej) {
		return !!bQ.nF.nG(player) && am9(player, aej, am7 = -1)
	}
}

function dy() {
	this.ac8 = [L(563), L(564), L(565), L(566), L(567), L(568), L(569), L(570), L(571), L(572), L(573), L(574), L(575), L(576), L(577), L(578), L(579)];
	var amH = ["Space", "", "KeyV", "", "KeyW", "", "KeyS", "", "KeyD", "", "KeyA", "", "KeyH", "", "NumpadAdd", "", "NumpadSubtract", "", "ArrowLeft", "", "ArrowRight", "", "ArrowUp", "", "ArrowDown", "", "KeyM", "", "KeyP", "", "KeyI", "", "KeyB",
		""
	];
	this.aHk = new Array(amH.length), this.dv = function() {
		var h = bm.buffer.data[155].value.split(";"),
			m4 = h.length;
		if (function() {
				for (var fl = amH.length, aC = 0; aC < fl; aC++) ba.aHk[aC] = amH[aC]
			}(), !(m4 > amH.length))
			for (var aC = 0; aC < m4; aC++) h[aC].length && (this.aHk[aC] = h[aC])
	}, this.acA = function(eU, code) {
		for (var aHk = this.aHk, amJ = amH, pe = (aHk[eU] = code, ""), fl = aHk.length, amK = [], aC = 0; aC < fl; aC++) amK.push(aHk[aC] === amJ[aC] ? "" : aHk[aC]);
		fl--;
		for (aC = 0; aC < fl; aC++) pe += amK[aC] + ";";
		bm.s7.q9(155, pe += amK[fl])
	}, this.ac7 = function() {
		bm.s7.q9(155, ""), this.dv()
	}, this.ev = function(code, eU) {
		return code === this.aHk[eU] || code === this.aHk[eU + 1]
	}
}

function dk() {
	var amL = new Array(1),
		amM = new Array(1),
		amN = 20,
		ej = 0,
		amO = !1;

	function amQ() {
		amN++, bt.play()
	}
	this.dv = function() {
		if (!window.document.documentMode) {
			for (var aC = 0; 0 <= aC; aC--) ! function(aC, src) {
				amM[aC] = 0, amL[aC] = document.createElement("audio"), amL[aC].src = src, amL[aC].setAttribute("preload", "auto"), amL[aC].setAttribute("controls", "none"), amL[aC].style.display = "none", amL[aC].onpause = function() {
					amM[aC] = 1
				}, amL[aC].oncanplaythrough = function() {
					amM[aC] = 0 === amM[aC] ? 1 : amM[aC]
				}, document.body.appendChild(amL[aC])
			}(aC,
				"data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4Ljc2LjEwMAAAAAAAAAAAAAAA//tUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAFAAACoABtbW1tbW1tbW1tbW1tbW1tbW1tkpKSkpKSkpKSkpKSkpKSkpKSkpK2tra2tra2tra2tra2tra2tra2ttvb29vb29vb29vb29vb29vb29vb//////////////////////////8AAAAATGF2YzU4LjEzAAAAAAAAAAAAAAAAJAaRAAAAAAAAAqDGJ7xx//sUZAAAAGoWTAUAQAILQojwoBQAQfh1YBgWgAA6iqWDANAA/qchCEIRugQAAAAQRX//zh8AAIKQ8PDADzH/4F4SAs/99er//lD9Zr+tH6BPCvRPDCOshGlfMtv/C4Rh//sUZAKAAIsdXIYVQAANgrkgwBQAAcwBhTwBgDA2CmODgQABAR4bRp///9fF/i9tH5q+c5QFAvcPgcvpBBIAHN+AAH5s2HXJpNQxh/+tf3ukWgQIyReNoQ1S//5ABgKY//sUZAMAAJgc2oUJQAILwpkQoBQAQgQvbhgSgAA8CuaXAFAAEBISGGZh7////3cSlP9OrSjmBg0TESm6X8APjixspcDhfT2cK+sRfD4AEkAAH+b8YABosOqFm9Fv/wrw//sUZAIAAHAMXYYUwAANo2jwwBwAAnABaZwBgAAyimODgCABAwEGWG/+31clmP0m+005fUbgtQ478mJAAArgAAMAPg0DQNDhKCv//8RBx3//mMFAQEBEioQKCilMQU1F//sUZAIP8AAAaQAAAAgAAA0gAAABAAABpAAAACAAADSAAAAEMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV"
				);
			amO = !0
		}
	}, this.yv = function() {
		if (amO) {
			amO = !1;
			for (var aC = 0; 0 <= aC; aC--) amL[aC].onpause = null, amL[aC].oncanplaythrough = null, u.removeChild(document.body, amL[aC]), amL[aC] = null
		}
	}, __fx.lobbyReminders.setSound(function() {
		bt.play()
	}), this.play = function() {
		if (amO) {
			var em = performance.now();
			if (ej + 66 < em)
				for (var aC = 0; 0 <= aC; aC--)
					if (1 === amM[aC]) return ej = em, amM[aC] = 2, void amL[aC].play();
			0 < amN && (amN--, setTimeout(amQ, 66))
		}
	}
}

function cj() {
	this.aDp = function() {
		var amT;
		return !(am.lf < 3 || ah.hZ[mk[0]] >= aE.kt >> 1) && (aE.il ? 9 !== aE.lR && (amT = af.aRA(), !(2 * af.aRB(bk.li()) >= amT)) : function() {
			if (8 === aE.lR) return !1;
			var amT = af.aRA();
			if (2 * ah.hn[mk[0]] >= amT) return !1;
			return !0
		}())
	}
}

function cJ() {
	this.dv = function() {
		if (0 === aE.data.sResourcesType) {
			for (var akp = aE.l9, hn = ah.hn, aC = 0; aC < akp; aC++) hn[aC] = 512;
			var akq = aE.a1m,
				lM = aF.lM,
				iY = aF.iY;
			for (aC = akp; aC < akq; aC++) hn[aC] = lM[iY[aC]]
		} else(1 === aE.data.sResourcesType ? function() {
			for (var fl = aE.a1m, hn = ah.hn, sResourcesValue = aE.data.sResourcesValue, aC = 0; aC < fl; aC++) hn[aC] = sResourcesValue
		} : function() {
			for (var fl = aE.a1m, hn = ah.hn, sResourcesData = aE.data.sResourcesData, aC = 0; aC < fl; aC++) hn[aC] = sResourcesData[aC]
		})();
		bg.nh[8] = ah.hn[aE.fV]
	}
}

function da() {
	var aL8 = 501,
		amb = (this.amY = new Uint32Array(aL8), this.tK = new Uint32Array(aL8), this.aHO = new Uint16Array(aL8), this.amZ = 0, this.ama = 0, 1),
		zC = 0;

	function ame(self) {
		self.max.fill(0)
	}

	function amg(self, aC) {
		self.max[0] = Math.max(self.amY[aC], self.max[0]), self.max[1] = Math.max(self.tK[aC], self.max[1]), self.max[2] = Math.max(self.aHO[aC], self.max[2])
	}
	this.max = [0, 0, 0], this.amc = 0, this.nh = new Array(21), this.amd = null, this.dw = function() {
		this.amd = [L(580), L(581), L(582), L(583), L(584), L(585), L(586), L(587), L(403), L(404), L(588), L(589), L(590), L(591), "", L(592), L(593), L(594), L(361), L(595), L(596)]
	}, this.dv = function() {
		this.amZ = 0, this.ama = 0, amb = 1, this.amc = 0, zC = 0, ame(this), this.nh.fill(0)
	}, this.acI = function() {
		return 2 <= this.amZ && !this.ama
	}, this.aBf = function() {
		0 !== bi.l6() && (this.ama = 1, bh.ib) && bh.vH()
	}, this.t9 = function(player, jR) {
		bD.h7.a8N(player) && (this.nh[0] += jR + 1, this.nh[1]++, this.nh[12] += bR.gI[1])
	}, this.se = function(player, sA) {
		__fx.donationsTracker.logDonation(player, sA, bR.gI[0], aX.aA4());
		player === aE.fV && (aO.se(bR.gI[0], bR.gI[1], sA), this.nh[12] += bR.gI[1], this.nh[16] += bR.gI[0]), sA === aE.fV && (aO.aBx(bR.gI[0], player), this.nh[10] += bR.gI[0])
	}, this.tD = function(player) {
		bD.h7.a8N(player) && (this.nh[2]++, this.nh[12] += bR.gI[1])
	}, this.tS = function(player) {
		bD.h7.a8N(player) && (this.nh[19]++, this.nh[12] += bR.gI[1])
	}, this.aki = function(player) {
		bD.h7.a8N(player) && this.nh[20]++
	}, this.hB = function(player, a99, eU) {
		bD.h7.a8N(player) && (this.nh[eU] += a99)
	}, this.eq = function() {
		var self;
		this.amc || 0 < zC-- || ((self = this).amY[self.amZ] = ah.hZ[aE.fV], self.tK[self.amZ] = ah.hn[aE.fV], self.aHO[self.amZ] = af.aHP(aE.fV), amg(self, self.amZ), self.amZ++, self.amZ === aL8 && function(self) {
			ame(self), amg(self, 0), self.amZ = 1 + bO.gC(aL8, 2);
			for (var aC = 1; aC < self.amZ; aC++) self.amY[aC] = self.amY[2 * aC], self.tK[aC] = self.tK[2 * aC], self.aHO[aC] = self.aHO[2 * aC], amg(self, aC);
			amb *= 2
		}(self), zC = amb - 1, bh.nY(), 0 === ah.nl[aE.fV] && (self.amc = bi.l6()))
	}
}

function db() {
	this.j = 0, this.k = 0, this.wX = 0, this.wY = 0, this.ami = 0, this.amj = 0, this.yQ = 0, this.xC = 0;
	var aml = this.amk = 0;
	this.amm = 0, this.amn = 0, this.amo = 0, this.aDO = 0, this.eU = 0, this.aGz = null, this.ib = !1, this.amp = -1, this.amq = !1, this.amr = [0, 0], this.dw = function() {
		this.aGz = [L(597), L(137, 0, "Balance"), L(136, 0, "Interest"), L(598)]
	}, this.dv = function() {
		this.ib = !1, this.amp = -1, this.amq = !1, this.resize()
	}, this.resize = function() {
		this.j = i.j < 1.369 * i.k ? i.j : 1.369 * i.k;
		var fo = a1.a2.j1() && i.j < i.k ? 1 : a1.a2.j1() ? .8 : i.j < i.k ? .65 : .59;
		this.j = Math.floor(fo * this.j), this.j -= a1.a2.j1() && i.j < i.k ? 2 * bf.gap + 2 : 0, this.k = Math.floor(this.j / 1.369), this.aDO = Math.floor(this.k / 150), this.aDO = Math.max(this.aDO, 1.5), this.wX = Math.floor(1 + .02 * this
			.j), this.wY = Math.floor(1 + .04 * this.j), this.yQ = this.wY, aml = Math.floor(.75 * this.yQ), this.xC = Math.floor(1 + .075 * this.j), this.amm = Math.floor(1 + .1125 * this.j), this.amn = Math.floor(this.j * (a1.a2.j1() ? .03 :
				.029)), this.amn = Math.max(this.amn, 4), this.amo = Math.floor(.035 * this.j), this.amo = Math.max(this.amo, 4), this.amk = this.k - 2 * this.yQ - this.xC - this.amm, this.ib && this.ams()
	}, this.hz = function(mO, mP) {
		var a1p, a1o;
		return !!this.ib && (a1o = mO, a1p = mP, mO -= bO.gC(i.j - this.j, 2), mP -= bO.gC(i.k - this.k, 2), mO < 0 || mP < 0 || mO >= this.j || mP >= this.k || mO >= this.j - this.amm && mP < this.amm ? -1 !== aN.hz(a1o, a1p) || bF.hz(a1o,
			a1p) || this.vH() : mP < this.amm || (mP < this.k - this.xC ? (this.amq = !0, this.amp = (mO - 2 * this.wX - this.ami) / this.amj, 3 !== this.eU && (bi.e2 = !0)) : (a1o = (a1o = Math.floor(mO / (this.j / this.aGz.length))) < 0 ?
				0 : a1o >= this.aGz.length ? this.aGz.length - 1 : a1o) !== this.eU && (this.eU = a1o, this.ams(), bi.e2 = !0)), !0)
	}, this.a6O = function(mO, mP) {
		return this.amr[0] = mO, this.amr[1] = mP, !(!this.ib || !this.amq || (mO -= bO.gC(i.j - this.j, 2), mP = this.amp, this.amp = (mO - 2 * this.wX - this.ami) / this.amj, (0 <= this.amp && this.amp <= 1 || 0 <= mP && mP <= 1) && (bi.e2 = !
			0), 0))
	}, this.a6n = function() {
		this.amq && (this.amq = !1)
	}, this.a6z = function() {
		this.ib ? this.vH() : this.show()
	}, this.show = function() {
		bg.acI() && (this.ib = !0, this.ams())
	}, this.vH = function() {
		this.ib = !1, this.amp = -1, bi.e2 = !0
	}, this.ams = function() {
		this.eU < 2 ? this.ami = aR.measureText(bD.pi.a3z(bg.max[this.eU]), bD.tp.vs(0, this.amn)) : 2 === this.eU && (this.ami = aR.measureText(bD.pi.a92(6, 2), bD.tp.vs(0, this.amn))), this.amj = this.j - 2 * this.wX - this.ami - this.wY
	}, this.nY = function() {
		this.ib && this.ams()
	}, this.zq = function() {
		this.ib && this.aEk()
	}, this.aEk = function() {
		var fs = bO.gC(i.j - this.j, 2),
			fu = bO.gC(i.k - this.k, 2),
			fxSmooth = (zr.setTransform(1, 0, 0, 1, fs, fu), __fx.utils.clipRounded(zr, 0, 0, this.j, this.k, .15 * this.amm));
		zr.fillStyle = bE.qX, zr.fillRect(0, this.amm, this.j, this.k - this.amm), this.amt(), this.aaw(), fxSmooth ? __fx.utils.strokeRounded(zr, 0, 0, this.j, this.k, zr.lineWidth, .15 * this.amm) : zr.strokeRect(0, 0, this.j, this.k), bD.tp
			.textAlign(zr, 2), zr.font = bD.tp.vs(0, this.amn), 0 === this.eU ? this.amu(bg.amY, fs, fu) : 1 === this.eU ? this.amu(bg.tK, fs, fu) : 2 === this.eU ? this.amv(fs, fu) : 3 === this.eU && (this.amw(fs, fu), this.amx(fs, fu)), aN.aAz(
				Math.floor(fs + this.j - .725 * this.amm), Math.floor(fu + .275 * this.amm), Math.floor(.45 * this.amm)), fxSmooth && zr.restore(), zr.setTransform(1, 0, 0, 1, 0, 0)
	}, this.amt = function() {
		var aC, em;
		for (zr.lineWidth = this.aDO, bD.tp.textBaseline(zr, 1), bD.tp.textAlign(zr, 1), zr.strokeStyle = bE.qa, zr.font = bD.tp.vs(1, this.amo), em = this.j / this.aGz.length, zr.fillStyle = bE.qw, zr.fillRect(this.eU * em, this.k - this.xC, em,
				this.xC), zr.fillStyle = bE.qa, zr.fillStyle = __fx.utils.lineColor(bE.qa), zr.fillRect(0, this.k - this.xC - .5 * this.aDO, this.j, this.aDO), aC = 1; aC <= 3; aC++) zr.fillRect(aC * em, this.k - this.xC, this.aDO, this.xC);
		for (zr.fillStyle = bE.qa, aC = this.aGz.length - 1; 0 <= aC; aC--) zr.fillText(bD.p9.a7x(this.aGz[aC], 0, .9 * em), (aC + .5) * em, this.k - .46 * this.xC)
	}, this.aaw = function() {
		zr.fillStyle = bE.rO, zr.fillRect(0, 0, this.j, this.amm), zr.fillStyle = bE.qa, zr.fillStyle = __fx.utils.lineColor(bE.qa), zr.fillRect(0, this.amm - .5 * this.aDO, this.j, this.aDO), zr.fillStyle = bE.qa, zr.font = bD.tp.vs(1, .39 *
			this.amm), zr.fillText(bD.p9.a7x(L(599), 0, .8 * this.j), Math.floor(this.j / 2), Math.floor(.55 * this.amm))
	}, this.amu = function(h, fs, fu) {
		var m4 = bg.max[this.eU],
			a7H = (zr.setTransform(1, 0, 0, 1, fs + 2 * this.wX + this.ami, fu + this.yQ + this.amm), zr.lineWidth = 2, this.amk / Math.sqrt(m4));
		zr.beginPath(), zr.moveTo(this.amj, this.amk - a7H * Math.sqrt(h[bg.amZ - 1]));
		for (var aC = bg.amZ - 2; 0 <= aC; aC--) zr.lineTo(aC * this.amj / (bg.amZ - 1), this.amk - a7H * Math.sqrt(h[aC]));
		zr.stroke();
		fs = this.aAz(h, a7H, .5);
		fs < .95 && zr.fillText(bD.pi.a3z(m4), -this.wX, 0), .05 < Math.abs(fs - .5) && zr.fillText(bD.pi.a3z(Math.floor(m4 / 4)), -this.wX, Math.floor(this.amk / 2)), .05 < fs && zr.fillText("0", -this.wX, this.amk)
	}, this.amv = function(fs, fu) {
		zr.setTransform(1, 0, 0, 1, fs + 2 * this.wX + this.ami, fu + this.yQ + this.amm), zr.lineWidth = 2;
		var a7H = this.amk / Math.max(bg.max[this.eU], 1);
		zr.beginPath(), zr.moveTo(this.amj, this.amk - a7H * bg.aHO[bg.amZ - 1]);
		for (var aC = bg.amZ - 2; 0 <= aC; aC--) zr.lineTo(aC * this.amj / (bg.amZ - 1), this.amk - a7H * bg.aHO[aC]);
		zr.stroke();
		fs = this.aAz(bg.aHO, a7H, 1), fu = bg.max[this.eU] / 100;
		fs < .95 && zr.fillText(bD.pi.a92(fu, 2), -this.wX, 0), .05 < Math.abs(fs - .5) && zr.fillText(bD.pi.a92(fu / 2, 2), -this.wX, Math.floor(this.amk / 2)), .05 < fs && zr.fillText(bD.pi.a92(0, 2), -this.wX, this.amk)
	}, this.amw = function(fs, fu) {
		zr.setTransform(1, 0, 0, 1, fs + .34 * this.j, fu + 2 * aml + this.amm), bD.tp.textAlign(zr, 2);
		for (var aGh = this.k - 4 * aml - this.xC - this.amm, h = [0, 1, 19, 2, 20, 3, 4, 5, 6, 7], aC = 9; 0 <= aC; aC--) zr.fillText(bD.p9.a7x(bg.amd[h[aC]], 0, .31 * this.j), 0, aC * aGh / 9);
		var gD = bg.nh;
		for (zr.setTransform(1, 0, 0, 1, fs + .39 * this.j, fu + 2 * aml + this.amm), bD.tp.textAlign(zr, 0), zr.fillText(bD.pi.a92(100 * gD[0] / (1024 * Math.max(gD[1], 1)), 1), 0, 0), aC = 8; 1 <= aC; aC--) zr.fillText(gD[h[aC]].toString(), 0,
			aC * aGh / 9);
		zr.fillText(bD.pi.a92(100 * (1 - ah.hZ[aE.fV] / gD[7]), 0), 0, aGh)
	}, this.amx = function(fs, fu) {
		zr.setTransform(1, 0, 0, 1, fs + .79 * this.j, fu + 2 * aml + this.amm), bD.tp.textAlign(zr, 2);
		var aC, aGh = this.k - 4 * aml - this.xC - this.amm;
		for (zr.fillStyle = bE.qr, aC = 2; 0 <= aC; aC--) zr.fillText(bD.p9.a7x(bg.amd[aC + 8], 0, .31 * this.j), 0, aC * aGh / 9);
		zr.fillText(bD.p9.a7x(bg.amd[18], 0, .31 * this.j), 0, 3 * aGh / 9), zr.fillStyle = bE.qq, zr.fillText(bD.p9.a7x(bg.amd[11], 0, .31 * this.j), 0, 4 * aGh / 9), zr.fillStyle = bE.rB, zr.fillText(bD.p9.a7x(bg.amd[13], 0, .31 * this.j), 0,
				5 * aGh / 9), zr.fillText(bD.p9.a7x(bg.amd[15], 0, .31 * this.j), 0, 6 * aGh / 9), zr.fillText(bD.p9.a7x(bg.amd[16], 0, .31 * this.j), 0, 7 * aGh / 9), zr.fillText(bD.p9.a7x(bg.amd[12], 0, .31 * this.j), 0, 8 * aGh / 9), zr
			.fillStyle = bE.rA, zr.fillText(bD.p9.a7x(bg.amd[17], 0, .31 * this.j), 0, aGh), zr.fillStyle = bE.qr;
		var gD = bg.nh,
			aLu = gD[8] + gD[9] + gD[10] + gD[18],
			aLu = bD.pi.a3z(aLu),
			aZZ = zr.measureText(aLu).width,
			fs = (zr.setTransform(1, 0, 0, 1, fs + .83 * this.j + aZZ, fu + 2 * aml + this.amm), zr.fillText(bD.pi.a3z(gD[8]), 0, 0), zr.fillText(bD.pi.a3z(gD[9]), 0, aGh / 9), zr.fillText(bD.pi.a3z(gD[10]), 0, 2 * aGh / 9), zr.fillText(bD.pi
				.a3z(gD[18]), 0, 3 * aGh / 9), zr.fillStyle = bE.qq, zr.fillText(aLu, 0, 4 * aGh / 9), zr.fillStyle = bE.rB, zr.fillText(bD.pi.a3z(gD[13]), 0, 5 * aGh / 9), zr.fillText(bD.pi.a3z(gD[15]), 0, 6 * aGh / 9), zr.fillText(bD.pi
				.a3z(gD[16]), 0, 7 * aGh / 9), zr.fillText(bD.pi.a3z(gD[12]), 0, 8 * aGh / 9), gD[12] + gD[13] + gD[15] + gD[16]);
		zr.fillStyle = bE.rA, zr.fillText(bD.pi.a3z(fs), 0, aGh), zr.fillStyle = bE.qa
	}, this.aAz = function(h, a7H, aFN) {
		var aC, e, gU;
		return this.amp < 0 || 1 < this.amp ? .25 : (aC = this.amp * (bg.amZ - 1), gU = h[e = Math.floor(aC)], gU += (aC - e) * (h[e < bg.amZ - 1 ? e + 1 : e] - gU), zr.strokeStyle = bE.qd, .04 < this.amp && this.amz(0, this.amk - a7H * Math.pow(
				gU, aFN), aC * this.amj / (bg.amZ - 1), this.amk - a7H * Math.pow(gU, aFN)), .04 < gU / bg.max[this.eU] && this.amz(aC * this.amj / (bg.amZ - 1), this.amk, aC * this.amj / (bg.amZ - 1), this.amk - a7H * Math.pow(gU, aFN)), zr
			.fillStyle = bE.rD, zr.beginPath(), zr.arc(aC * this.amj / (bg.amZ - 1), this.amk - a7H * Math.pow(gU, aFN), Math.max(2, .014 * this.k), 0, 2 * Math.PI), zr.fill(), h = this.amp * bi.aHQ, h = 0 === ah.nl[aE.fV] ? Math.floor(h * bg
				.amc) : Math.floor(h * bi.l6()), zr.fillStyle = bE.qa, zr.fillText(1 === aFN ? bD.pi.a92(gU / 100, 2) : bD.pi.a3z(Math.floor(gU)), -this.wX, this.amk - a7H * Math.pow(gU, aFN)), bD.tp.textAlign(zr, 1), zr.fillText(aX.aHD(h),
				aC * this.amj / (bg.amZ - 1), this.amk + this.amn - (a1.a2.j1() ? 2 : 0) - this.aDO), bD.tp.textAlign(zr, 2), a7H * Math.pow(gU, aFN) / this.amk)
	}, this.amz = function(oC, oD, oP, oQ) {
		zr.beginPath(), zr.moveTo(oC, oD), zr.lineTo(oP, oQ), zr.stroke()
	}
}

function c7() {
	this.an0 = "https://territorial.io/changelog", this.acJ = "https://territorial.io/terms", this.acK = "https://territorial.io/privacy", this.an1 = "https://territorial.io/tutorial", this.an2 = "https://territorial.io/players", this.an3 =
		"https://territorial.io/clans", this.an4 = "https://territorial.io/clan-results", this.aYi = "https://patreon.com/c/territorial", this.aIq = "https://play.google.com/store/apps/details?id=territorial.io", this.a5x =
		"https://apps.apple.com/app/id1581110913", this.aIr = "https://discord.gg/pthqvpTXmh", this.aIs = "https://www.instagram.com/davidtschacher/", this.aap = "https://territorial2.com", this.a3X =
		"🇦🇫🇦🇽🇦🇱🇩🇿🇦🇸🇦🇩🇦🇴🇦🇮🇦🇶🇦🇬🇦🇷🇦🇲🇦🇼🇦🇺🇦🇹🇦🇿🇧🇸🇧🇭🇧🇩🇧🇧🇧🇾🇧🇪🇧🇿🇧🇯🇧🇲🇧🇹🇧🇴🇧🇦🇧🇼🇧🇷🇮🇴🇻🇬🇧🇳🇧🇬🇧🇫🇧🇮🇨🇻🇰🇭🇨🇲🇨🇦🇮🇨🇰🇾🇨🇫🇹🇩🇨🇱🇨🇳🇨🇽🇨🇨🇨🇴🇰🇲🇨🇬🇨🇩🇨🇷🇭🇷🇨🇺🇨🇼🇨🇾🇨🇿🇩🇰🇩🇯🇩🇲🇩🇴🇪🇨🇪🇬🇸🇻🇬🇶🇪🇷🇪🇪🇸🇿🇪🇹🇪🇺🇫🇰🇫🇴🇫🇯🇫🇮🇫🇷🇬🇫🇵🇫🇹🇫🇬🇦🇬🇲🇬🇪🇩🇪🇬🇭🇬🇮🇬🇷🇬🇱🇬🇩🇬🇵🇬🇺🇬🇹🇬🇬🇬🇳🇬🇼🇬🇾🇭🇹🇭🇳🇭🇰🇭🇺🇮🇸🇮🇳🇮🇩🇮🇷🇮🇶🇮🇪🇮🇲🇮🇱🇮🇹🇨🇮🇯🇲🇯🇵🇯🇪🇯🇴🇰🇿🇰🇪🇰🇮🇽🇰🇰🇼🇰🇬🇱🇦🇱🇻🇱🇧🇱🇸🇱🇷🇱🇾🇱🇮🇱🇹🇱🇺🇲🇴🇲🇰🇲🇬🇲🇼🇲🇾🇲🇻🇲🇱🇲🇹🇲🇭🇲🇶🇲🇷🇲🇺🇾🇹🇲🇽🇫🇲🇲🇩🇲🇨🇲🇳🇲🇪🇲🇸🇲🇦🇲🇿🇲🇲🇳🇦🇳🇷🇳🇵🇳🇱🇳🇨🇳🇿🇳🇮🇳🇪🇳🇬🇳🇺🇳🇫🇰🇵🇲🇵🇳🇴🇴🇲🇵🇰🇵🇼🇵🇸🇵🇦🇵🇬🇵🇾🇵🇪🇵🇭🇵🇱🇵🇹🇵🇷🇶🇦🇷🇴🇷🇺🇷🇼🇼🇸🇸🇲🇸🇹🇸🇦🇸🇳🇷🇸🇸🇨🇸🇱🇸🇬🇸🇽🇸🇰🇸🇮🇸🇧🇸🇴🇿🇦🇬🇸🇰🇷🇸🇸🇪🇸🇱🇰🇧🇱🇸🇭🇰🇳🇱🇨🇲🇫🇵🇲🇻🇨🇸🇩🇸🇷🇸🇪🇸🇾🇨🇭🇹🇼🇹🇯🇹🇿🇹🇭🇹🇱🇹🇬🇹🇰🇹🇴🇹🇹🇹🇳🇹🇷🇹🇲🇹🇨🇹🇻🇺🇬🇺🇦🇦🇪🇬🇧🇺🇳🇺🇸🇻🇮🇺🇾🇺🇿🇻🇺🇻🇦🇻🇪🇻🇳🇼🇫🇪🇭🇾🇪🇿🇲🇿🇼"
}

function dJ() {
	this.z = new an5, this.a2p = new an6, this.dv = function() {
		this.z.dv()
	}, this.eq = function() {
		0 !== this.z.xv && this.z.xv--
	}
}

function an6() {
	this.zq = function() {
		if (0 !== bS.z.xv && (zr.globalAlpha = Math.min(bS.z.xv / 580, 1), zr.drawImage(bS.z.an9, 1 + aT.a2n(), 1 + aT.a2o()), zr.globalAlpha = 1, aE.iB)) {
			for (var oC = jS / j3, oD = jT / j3, oP = (i.j + jS) / j3, oQ = (i.k + jT) / j3, hK = bS.z.anA * j3, anB = bS.z.anB, aC = aE.l9 - 1; 0 <= aC; aC--) ! function(aC, hK, oC, oD, oP, oQ, anB) {
				var highlight;
				0 === ah.nl[aC] || 0 === ah.hZ[aC] || ((highlight = __fx.settings.highlightClanSpawns && __fx.clanFilter.inOwnClan[aC]) && (hK *= 2), oP = i.j * ((ah.jh[aC] + ah.ji[aC] + 1) / 2 - oC) / (oP - oC) - .5 * hK, oC = i.k * ((ah.jj[
					aC] + ah.jk[aC] + 1) / 2 - oD) / (oQ - oD) - .5 * hK, oP > i.j) || oC > i.k || oP < -hK || oC < -hK || (highlight ? zr.setTransform(2 * j3, 0, 0, 2 * j3, oP, oC) : zr.setTransform(j3, 0, 0, j3, oP, oC), zr.drawImage(
					anB[aE.il ? bj.fj[aC] : 1], 0, 0))
			}(aC, hK, oC, oD, oP, oQ, anB);
			zr.setTransform(j3, 0, 0, j3, 0, 0)
		}
	}
}

function an5() {
	this.anA = 28, this.xv = 0, this.an9 = null;
	var anD = this.anB = null;
	new Uint8Array([2, 0, 2, 1, 1, 1, 1, 2, 0, 2]);

	function anH(io, ajG) {
		var fs, fu, fX, jB, a7i = bD.tp.a7j(io, io),
			iu = bD.tp.getContext(a7i, !0),
			ir = bD.tp.getImageData(iu, io, io),
			a3D = ir.data,
			m4 = (io >> 1) - .5,
			ajH = .5 + m4;
		for (ajH *= ajH, fu = 0; fu < io; fu++)
			for (fs = 0; fs < io; fs++) jB = (jB = fs - m4) * jB + (jB = fu - m4) * jB, a3D[fX = 4 * (fu * io + fs)] = ajG[0], a3D[1 + fX] = ajG[1], a3D[2 + fX] = ajG[2], a3D[3 + fX] = (ajH - jB) * ajG[3] / ajH;
		return iu.putImageData(ir, 0, 0), a7i
	}

	function am6(aC, iu, a7i, io) {
		var highlight, fs, fu;
		0 !== ah.nl[aC] && 0 !== ah.hZ[aC] && ((highlight = __fx.settings.highlightClanSpawns && __fx.clanFilter.inOwnClan[aC]) && (io *= 2), fs = ah.jh[aC] + ah.ji[aC] + 1 - io - 2 >> 1, fu = ah.jj[aC] + ah.jk[aC] + 1 - io - 2 >> 1, highlight ? iu
			.drawImage(a7i[aE.il ? 9 === aE.lR && 5 === aF.iY[aC] ? 3 : bj.fj[aC] : aC < aE.l9 ? 1 : 0], fs, fu, io, io) : iu.drawImage(a7i[aE.il ? 9 === aE.lR && 5 === aF.iY[aC] ? 3 : bj.fj[aC] : aC < aE.l9 ? 1 : 0], fs, fu))
	}
	this.dv = function() {
		var vc;
		this.xv = 700,
			function(vc) {
				var io = vc.anA;
				if (vc.anB = [], anD = [], aE.il) {
					for (var aC = 0; aC <= aE.a1t; aC++) vc.anB.push(anH(io, bj.aj9[bj.lW[aC]])), anD.push(anH(io >> 1, bj.aj9[bj.lW[aC]]));
					9 === aE.lR && anD.push(anH(io, bj.aj9[1]))
				} else vc.anB.push(anH(io, bj.aj9[7])), vc.anB.push(anH(io, bj.aj9[4])), anD.push(anH(io >> 1, bj.aj9[7]))
			}(this),
			function(vc, anM) {
				var aC, an9 = vc.an9,
					iu = bD.tp.getContext(an9, !0),
					fl = aE.fi,
					io = vc.anA >> 1;
				iu.imageSmoothingEnabled = !1, iu.setTransform(1, 0, 0, 1, 0, 0), anM && iu.clearRect(0, 0, an9.width, an9.height);
				if (9 === aE.lR) {
					io <<= 1;
					vc = b0.la[5];
					for (aC = fl - vc; aC < fl; aC++) am6(aC, iu, anD, io);
					fl -= vc, io >>= 1
				}
				for (aC = aE.l9; aC < fl; aC++) am6(aC, iu, anD, io)
			}(this, null !== (vc = this).an9 && vc.an9.width === bV.fw - 2 && vc.an9.height === bV.fx - 2 || (vc.an9 = bD.tp.a7j(bV.fw - 2, bV.fx - 2), !1)), aE.iB || this.a9K()
	}, this.anI = anH, this.a9K = function() {
		for (var fl = aE.l9, io = this.anA, anB = this.anB, iu = bD.tp.getContext(this.an9, !0), aC = 0; aC < fl; aC++) am6(aC, iu, anB, io)
	}
}

function dK() {
	function anP() {
		8 === aE.lR && 1 === aE.a4k && bU.a4K.a4d()
	}

	function anO(player) {
		aE.iB ? (al.aPP(player), am.aSw(), aE.lT && aE.t5.eq()) : b4.aJF(player)
	}
	this.sX = function(player) {
		aO.a53(player, player === aE.fV ? 21 : 22), anO(player), anP()
	}, this.t2 = function(player) {
		1 === aE.a4k && 0 !== ah.nl[player] && 2 !== ah.a8J[player] && anO(player), aE.a4u--, aE.a4t--, aO.a53(player, 4), bD.h7.hx(2) && aX.nX(!0), anP()
	}
}

function dU() {
	this.aee = ["rgba(90,90,90,0.88)", "rgba(130,12,12,0.88)", "rgba(12,130,12,0.88)", "rgba(12,12,130,0.88)", "rgba(130,130,12,0.88)", "rgba(130,12,130,0.88)", "rgba(12,130,130,0.88)", "rgba(130,130,130,0.88)", "rgba(0,0,0,0.88)"], this.aGe = [
		"rgb(210,200,200)", "rgb(255,120,120)", "rgb(0,230,0)", "rgb(150,150,255)", "rgb(240,240,25)", "rgb(255,70,255)", "rgb(25,240,240)", bE.qa, "rgb(170,170,170)"
	], this.anQ = [bE.qa, "rgb(255,0,0)", "rgb(0,255,0)", "rgb(0,0,255)", "rgb(255,255,0)", "rgb(255,0,255)", "rgb(0,255,255)", bE.qa, bE.qR], this.anR = [bE.qR, bE.qa, bE.qa, bE.qa, bE.qR, bE.qR, bE.qR, bE.qR, bE.qa];
	var aT6 = ["255,255,255", "0,0,0", "255,170,170", "190,4,4", "4,255,4", "4,180,4", "255,195,195", "90,3,3", "200,255,200", "3,84,3"];
	this.aSP = ["rgba(" + aT6[0] + ",", "rgba(" + aT6[1] + ",", "rgba(" + aT6[2] + ",", "rgba(" + aT6[3] + ",", "rgba(" + aT6[4] + ",", "rgba(" + aT6[5] + ",", "rgba(" + aT6[6] + ",", "rgba(" + aT6[7] + ",", "rgba(" + aT6[8] + ",", "rgba(" + aT6[9] +
			","
		], this.aSQ = ["rgb(" + aT6[0] + ")", "rgb(" + aT6[1] + ")", "rgb(" + aT6[2] + ")", "rgb(" + aT6[3] + ")", "rgb(" + aT6[4] + ")", "rgb(" + aT6[5] + ")", "rgb(" + aT6[6] + ")", "rgb(" + aT6[7] + ")", "rgb(" + aT6[8] + ")", "rgb(" + aT6[9] +
			")"
		], this.a5C = null, this.aj9 = [
			[128, 158, 168, 180],
			[255, 0, 0, 180],
			[0, 255, 0, 180],
			[50, 50, 255, 180],
			[255, 255, 0, 180],
			[255, 0, 255, 180],
			[0, 255, 255, 180],
			[255, 255, 255, 180],
			[0, 0, 0, 180]
		], this.aa0 = [
			[128, 128, 128],
			[255, 0, 0],
			[0, 255, 0],
			[0, 0, 255],
			[255, 255, 0],
			[255, 0, 255],
			[0, 255, 255],
			[255, 255, 255],
			[0, 0, 0]
		], this.lW = [0, 1, 2, 3, 4, 5, 6, 7, 8], this.fj = new Uint8Array(aE.fi), this.aGf = new Uint8Array(aE.fi), this.a1z = new Uint16Array(aE.fi), this.a20 = new Uint16Array(this.lW.length + 1), this.a21 = new Uint16Array(this.lW.length), this
		.dw = function() {
			this.a5C = [L(600), L(601), L(602), L(603), L(604), L(605), L(606), L(607), L(608)]
		}, this.dv = function() {
			if (this.fj.fill(0), this.aGf.fill(0), this.anS(), aE.il) {
				if (9 === aE.lR) {
					for (var fj = bj.fj, aC = aE.data.teamPlayerCount[7] - 1; 0 <= aC; aC--) fj[aC] = 1;
					var fl = aE.fi;
					for (aC = aE.data.teamPlayerCount[7]; aC < fl; aC++) fj[aC] = 2;
					bj.lW[1] = 7, bj.lW[2] = 8
				} else aE.lT ? function() {
					var aa0 = bj.aa0,
						colorsData = aE.data.colorsData;
					if (!aE.data.selectableColor)
						for (var aC = aE.l9 - 1; 0 <= aC; aC--) colorsData[aC] = az.kQ(262144);
					var and = 0,
						g1 = 768,
						aZz = [4 * (colorsData[0] >> 12), 4 * (colorsData[0] >> 6 & 63), 4 * (63 & colorsData[0])],
						teamPlayerCount = aE.data.teamPlayerCount;
					for (aC = 0; aC < 9; aC++)
						if (teamPlayerCount[aC]) {
							for (var fo = 0, g5 = 0; g5 < 3; g5++) fo += Math.abs(aa0[aC][g5] - aZz[g5]);
							fo < g1 && (and = aC, g1 = fo)
						} var ane = new Uint16Array(9);
					for (aC = 0; aC < 9; aC++) ane[aC] = teamPlayerCount[aC];
					var lW = bj.lW,
						anf = new Uint8Array(9),
						hE = (lW[0] = 0, 1);
					for (aC = 1; aC < 9; aC++) ane[aC] && (anf[aC] = hE, lW[hE++] = aC);
					var kP = aE.l9,
						fj = bj.fj;
					ane[and] ? (ane[and]--, fj[0] = anf[and]) : kP = 0;
					var ev = 0;
					for (aC = kP; aC < aE.a1m; aC++) {
						var ij = lW[ev];
						if (ane[ij]) ane[ij]--, fj[aC] = anf[ij];
						else if (aC--, 9 <= ++ev) return console.log("error 325")
					}
				}() : this.eq();
				! function() {
					for (var fl = aE.fi, a1z = bj.a1z, a20 = bj.a20, a21 = bj.a21, fj = bj.fj, lW = bj.lW, a1s = lW.length, buffer = new Array(a1s), aC = 0; aC < a1s; aC++) buffer[aC] = [];
					for (aC = 0; aC < fl; aC++) buffer[lW[fj[aC]]].push(aC);
					for (aC = 1; aC <= a1s; aC++) a20[aC] = a20[aC - 1] + buffer[aC - 1].length;
					for (aC = 0; aC < a1s; aC++)
						for (var hE = buffer[aC].length, m4 = a20[aC], ij = 0; ij < hE; ij++) a1z[ij + m4] = buffer[aC][ij];
					var l9 = aE.l9;
					for (aC = 0; aC < a1s; aC++)
						for (hE = buffer[aC].length, m4 = a20[aC], ij = 0; ij < hE; ij++)
							if (a1z[ij + m4] >= l9) {
								a21[aC] = ij;
								break
							}
				}(), ! function() {
					for (var fl = aE.fi, fj = bj.fj, aGf = bj.aGf, lW = bj.lW, aC = 0; aC < fl; aC++) aGf[aC] = lW[fj[aC]];
					9 === aE.lR && aGf.fill(1, fl - b0.la[5])
				}()
			}
		}, this.anS = function() {
			for (var aC = this.lW.length - 1; 0 <= aC; aC--) this.lW[aC] = aC
		}, this.eq = function() {
			var a3o = new Uint8Array(aE.l9),
				a3p = new Uint8Array(aE.l9),
				anX = new Uint16Array(8),
				anY = new Uint16Array(this.lW.length);
			this.anZ(a3o, a3p, anX, 1), this.aOf(anX), this.ana(anY, a3o, a3p), this.anb(a3o, a3p, anY), this.anc()
		}, this.anZ = function(a3o, a3p, ane, ang) {
			for (var g5, e, anh, fl = this.lW.length - ang, h = new Uint16Array(fl), aa0 = this.aa0, colorsData = aE.data.colorsData, aC = aE.l9 - 1; 0 <= aC; aC--) {
				for (g5 = fl; ang <= g5; g5--) h[g5 - 1] = Math.abs(4 * (colorsData[aC] >> 12) - aa0[g5][0]) + Math.abs(4 * (colorsData[aC] >> 6 & 63) - aa0[g5][1]) + Math.abs(4 * (63 & colorsData[aC]) - aa0[g5][2]);
				for (anh = 768, g5 = fl - 1; 0 <= g5; g5--) h[e = (g5 + aC) % fl] < anh && (anh = h[e], a3o[aC] = e);
				for (ane[a3o[aC]] += 4, anh = 768, g5 = fl - 1; 0 <= g5; g5--) h[e = (g5 + aC) % fl] < anh && e !== a3o[aC] && (anh = h[e], a3p[aC] = e);
				ane[a3p[aC]]++
			}
		}, this.aOf = function(ane) {
			for (var g5, m6, fl = this.lW.length - 1, aC = fl; 0 <= aC; aC--) this.lW[aC] = aC;
			for (aC = fl - 1; 0 <= aC; aC--) ane[aC]++;
			for (aC = 1; aC <= fl; aC++) {
				for (m6 = 0, g5 = 1; g5 < fl; g5++) ane[g5] > ane[m6] && (m6 = g5);
				ane[m6] = 0, this.lW[aC] = m6 + 1
			}
		}, this.ana = function(anY, a3o, a3p) {
			var g5, a5b, ev, fo, e, oO, wo, ani = this.lW.length - 1,
				uI = new Uint16Array(ani),
				anj = [],
				ank = 0,
				a5a = [],
				anl = [];
			loop: for (var aC = 0; aC < aE.l9; aC++)
				if (null !== (a5b = bD.pi.pw((aE.data.playerNamesData && aE.data.playerNamesData.length >= aE.l9 ? aE.data.playerNamesData : ah.a5Z)[aC]))) {
					for (g5 = a5a.length - 1; 0 <= g5; g5--)
						if (a5b === a5a[g5]) {
							anl[g5].push(aC), ank = Math.max(ank, anl[g5].length);
							continue loop
						} a5a.push(a5b), anj.push(!1), anl.push([aC]), ank = Math.max(ank, 1)
				}
			for (; 2 < aE.a1t && ank > bO.gC(aE.l9, aE.a1t);) aE.a1t--, aE.lR--;
			for (g5 = a5a.length - 1; 0 <= g5; g5--) {
				for (fo = -1, ev = a5a.length - 1; 0 <= ev; ev--) !anj[ev] && (-1 === fo || anl[ev].length > anl[fo].length) && (fo = ev);
				for (ev = ani - 1; 0 <= ev; ev--) uI[ev] = 1;
				for (ev = anl[fo].length - 1; 0 <= ev; ev--) uI[a3o[anl[fo][ev]]] += 3, uI[a3p[anl[fo][ev]]]++;
				for (aC = ani - 1; 0 <= aC; aC--) {
					for (e = fo % ani, ev = ani - 1; 0 <= ev; ev--) uI[ev] > uI[e] && (e = ev);
					for (oO = -1, ev = aE.a1t; 0 < ev; ev--)
						if (this.lW[ev] === e + 1) {
							oO = ev;
							break
						} if (uI[e] = 0, -1 !== oO) {
						for (wo = 0, ev = aE.a1t; 0 < ev; ev--) anY[oO] > anY[ev] && wo++;
						if (wo !== aE.a1t - 1) {
							for (ev = anl[fo].length - 1; 0 <= ev; ev--) anY[oO]++, this.fj[anl[fo][ev]] = oO;
							break
						}
					}
				}
				anj[fo] = !0
			}
		}, this.anb = function(a3o, a3p, anY) {
			for (var aC, jA, fl = this.lW.length - 1, border = bO.gC(aE.l9, aE.a1t), anm = (0 < aE.l9 % aE.a1t && border++, new Uint8Array(1 + fl)), g5 = fl; 1 <= g5; g5--) anm[this.lW[g5]] = g5;
			for (aC = 0; aC < aE.l9; aC++) jA = anm[a3o[aC] + 1], 0 === this.fj[aC] && jA <= aE.a1t && anY[jA] < border && (anY[jA]++, this.fj[aC] = jA);
			for (aC = 0; aC < aE.l9; aC++) jA = anm[a3p[aC] + 1], 0 === this.fj[aC] && jA <= aE.a1t && anY[jA] < border && (anY[jA]++, this.fj[aC] = jA);
			for (g5 = aE.a1t; 1 <= g5; g5--)
				for (aC = aE.l9 - 1; 0 <= aC && !(anY[g5] >= border); aC--) 0 === this.fj[aC] && (anY[g5]++, this.fj[aC] = g5)
		}, this.anc = function() {
			if (aE.a1t < 8) aE.a1t++, aE.lR++, aE.a1u = 1;
			else
				for (var aC = aE.l9; aC < aE.fi; aC++) this.fj[aC] = 1 + aC % aE.a1t
		}
}

function dn() {
	this.ha = function() {
		for (var fs, fu, aC = gh - 1; 0 <= aC; aC--) fs = bO.gC(gj[aC], 4) % bV.fw, fu = bO.gC(gj[aC], 4 * bV.fw), ah.jh[gc] = Math.min(fs, ah.jh[gc]), ah.jj[gc] = Math.min(fu, ah.jj[gc]), ah.ji[gc] = Math.max(fs, ah.ji[gc]), ah.jk[gc] = Math
			.max(fu, ah.jk[gc])
	}, this.gv = function() {
		var fo, hJ, aC, fl = ah.hD[gc].length,
			fn = ad.fn;
		loop: for (aC = fl - 1; 0 <= aC; aC--) {
			for (fo = 3; 0 <= fo; fo--)
				if (hJ = ah.hD[gc][aC] + fn[fo], ad.fc(hJ) || ad.hL(hJ) && ad.fd(hJ) !== gc) {
					ad.kL(ah.hD[gc][aC], gc);
					continue loop
				} ah.hD[gc][aC] = ah.hD[gc][fl - 1], ah.hD[gc].pop(), fl--
		}
	}, this.gw = function() {
		var player = gc,
			hR = ah.hR,
			hS = ah.hS,
			gA = ah.gA,
			fl = hR[player].length,
			fn = ad.fn;
		loop: for (var aC = fl - 1; 0 <= aC; aC--) {
			for (var aVD = !1, ann = !1, fo = 3; 0 <= fo; fo--) {
				var hJ = hR[player][aC] + fn[fo];
				if (ad.aOp(hJ, player)) continue loop;
				aVD = aVD || ad.iT(hJ), ann = ann || ad.aOo(hJ)
			}
			aVD ? hS[player].push(hR[player][aC]) : ann ? gA[player].push(hR[player][aC]) : ad.a2L(hR[player][aC], player), hR[player][aC] = hR[player][fl - 1], hR[player].pop(), fl--
		}
	}, this.hP = function() {
		ah.hZ[gg] -= gh
	}, this.hQ = function(border) {
		for (var fl = border.length, aC = fl - 1; 0 <= aC; aC--) ad.a2g(gg, border[aC]) || (border[aC] = border[fl - 1], border.pop(), fl--)
	}, this.hT = function(border) {
		for (var fl = border.length, aC = fl - 1; 0 <= aC; aC--) !ad.a2g(gg, border[aC]) && ad.fg(border[aC]) && (border[aC] = border[fl - 1], border.pop(), fl--)
	}, this.hU = function(border) {
		for (var fo, hJ, fl = border.length, fn = ad.fn, aC = fl - 1; 0 <= aC; aC--)
			for (fo = 3; 0 <= fo; fo--)
				if (hJ = border[aC] + fn[fo], ad.aOp(hJ, gg)) {
					ah.hR[gg].push(border[aC]), border[aC] = border[fl - 1], border.pop(), fl--;
					break
				}
	}, this.hV = function() {
		for (var fo, hJ, fn = ad.fn, aC = gh - 1; 0 <= aC; aC--)
			for (fo = 3; 0 <= fo; fo--) hJ = gj[aC] + fn[fo], ad.a2j(gg, hJ) && ad.aOv(hJ) && (ah.hR[gg].push(hJ), ad.hG(hJ, gg))
	}, this.hW = function() {
		var fs, fu;
		loop: for (; ah.jj[gg] < ah.jk[gg];) {
			for (fs = ah.ji[gg]; fs >= ah.jh[gg]; fs--)
				if (ad.a2g(gg, 4 * (ah.jj[gg] * bV.fw + fs))) break loop;
			ah.jj[gg]++
		}
		loop: for (; ah.jj[gg] < ah.jk[gg];) {
			for (fs = ah.ji[gg]; fs >= ah.jh[gg]; fs--)
				if (ad.a2g(gg, 4 * (ah.jk[gg] * bV.fw + fs))) break loop;
			ah.jk[gg]--
		}
		loop: for (; ah.jh[gg] < ah.ji[gg];) {
			for (fu = ah.jk[gg]; fu >= ah.jj[gg]; fu--)
				if (ad.a2g(gg, 4 * (fu * bV.fw + ah.jh[gg]))) break loop;
			ah.jh[gg]++
		}
		loop: for (; ah.jh[gg] < ah.ji[gg];) {
			for (fu = ah.jk[gg]; fu >= ah.jj[gg]; fu--)
				if (ad.a2g(gg, 4 * (fu * bV.fw + ah.ji[gg]))) break loop;
			ah.ji[gg]--
		}
	}, this.fe = function(player, kI) {
		return 0 === bj.fj[player] || bj.fj[player] !== bj.fj[kI]
	}, this.iJ = function(player) {
		for (var aC, hK, fl = ah.hR[player].length, fn = ad.fn, fo = 3; 0 <= fo; fo--)
			for (hK = fn[fo], aC = 0; aC < fl; aC++)
				if (ad.fc(ah.hR[player][aC] + hK)) return !0;
		return !1
	}, this.aPL = function(player) {
		for (var aC, hK, fl = ah.hR[player].length, fn = ad.fn, fo = 3; 0 <= fo; fo--)
			for (hK = fn[fo], aC = 0; aC < fl; aC++)
				if (ad.kK(ah.hR[player][aC]) && ad.fc(ah.hR[player][aC] + hK)) return !0;
		return !1
	}, this.iM = function(a8P, a8Q) {
		for (var aC, em, hK, hJ, akp = ah.hR[a8P].length, akq = ah.hR[a8Q].length, fn = (akq < akp && (em = a8P, a8P = a8Q, a8Q = em, em = akp, akp = akq, 0), ad.fn), fo = 3; 0 <= fo; fo--)
			for (hK = fn[fo], aC = 0; aC < akp; aC++)
				if (hJ = ah.hR[a8P][aC] + hK, ad.hL(hJ) && ad.fd(hJ) === a8Q) return !0;
		return !1
	}, this.aPM = function(a8P, a8Q) {
		for (var aC, hK, hJ, akp = ah.hR[a8P].length, fn = ad.fn, fo = 3; 0 <= fo; fo--)
			for (hK = fn[fo], aC = 0; aC < akp; aC++)
				if (ad.kK(ah.hR[a8P][aC]) && (hJ = ah.hR[a8P][aC] + hK, ad.hL(hJ)) && ad.fd(hJ) === a8Q) return !0;
		return !1
	}
}

function dg() {
	this.tE = new ano
}

function ano() {
	this.iP = function(player) {
		bD.h7.a8K(player) && aO.a3A(80, L(609), 637, 0, bE.rR, bE.qX, -1, !1)
	}, this.sF = function(player) {
		bD.h7.a8K(player) && aO.a3A(80, L(610), 637, 0, bE.rR, bE.qX, -1, !1)
	}, this.am3 = function() {
		aO.a3A(80, L(611), 637, 0, bE.r9, bE.qX, -1, !1)
	}, this.am4 = function() {
		aO.a3A(80, L(612), 637, 0, bE.r9, bE.qX, -1, !1)
	}
}

function anp() {
	this.anq = 0, this.eq = function() {
		aP.eq(), aa.eq(), i.eq(), b1.z.eq(), ay.aO7(), bX.ee.eq(), bq.y7.eq(), bi.e2 && (bi.e2 = !1, ab.zq())
	}
}

function anr() {
	this.el = bi.el, this.eU = 0, this.anq = 0, this.aO5 = 0, this.aO3 = null, this.ans = 7, this.ant = 0, this.dv = function() {
		this.aO5 = 0, this.aO3 = [], this.eU = 0, this.anq = 0
	}, this.ada = function(aD) {
		if (aE.iB) this.aHR(aD);
		else if (this.aO3.push(aD), 2 === aE.a4k) {
			for (var aC = 0; aC < this.aO3.length; aC++) bB.s1.eq(this.aO3[aC]);
			this.aO3 = []
		}
	}, this.aHR = function(aD) {
		2 !== aE.a4k && (bB.s1.eq(aD), bC.eq(), aX.aHR(this.aO5), this.aO5 === aE.a9S ? (aE.t5.eq(), this.aO5 = 0, this.eU = 0, this.anq = 0, this.el = bi.el) : (this.aO5++, ag.a9J(), ag.nX(!0), be.render()))
	}, this.eq = function() {
		i.eq(), aE.iB ? (bi.e2 = aX.aHR(-1) || bi.e2, nZ()) : (0 !== this.eU || bi.el >= this.el && (this.el += bi.aHQ * Math.floor(1 + (bi.el - this.el) / bi.aHQ), 2 === aE.a4k ? nL() : this.anu(), this.eU++, 27 < bi.el - this.ant)) && this
		.anv(), nU(), bi.e2 && (bi.e2 = !1, a2k()), this.ant = bi.el
	}, this.anv = function() {
		bi.e2 = !0, nW(), this.eU = 0
	}, this.anu = function() {
		var a0f, aC;
		if (this.anq !== 7 * this.aO5) nP(), be.render();
		else {
			a0f = !1;
			loop: for (; this.anw() && (a0f = !0, nP(), 2 !== aE.a4k) && 0 < this.aO3.length;)
				for (aC = this.ans - 2; 0 <= aC; aC--)
					if (nP(), 2 === aE.a4k) break loop;
			a0f ? be.render() : (nL(), be.a9M())
		}
	}, this.anw = function() {
		return 0 < this.aO3.length && (this.aO5++, bB.s1.eq(this.aO3[0]), this.aO3.shift(), !0)
	}
}

function anx() {
	var any, anz, ao0, aO5, ao1, eU = 0,
		el = bi.el;

	function ao4() {
		! function() {
			if (!aE.iB) return;
			if (aE.lT) return;
			if (2 !== aE.a4k)
				if (ao1 % 7 != 0) ao1++;
				else if (aO5 === aE.a9S) {
				if (!ao7()) return;
				aX.aHR(aO5), aE.t5.eq()
			} else {
				if (!ao7()) return;
				ao1++, aO5++, ag.a9J(), ag.nX(!0)
			}
			return 1
		}() && ao7() && nP()
	}

	function ao5() {
		eU = 0, (aE.iB ? (bi.e2 = aX.aHR(aO5 - (ao1 % 7 == 0 ? 0 : 1) + ao1 % 7 / 7) || bi.e2, nZ) : aN.hw || !bF.a9q ? nZ : (bi.e2 = !0, nW))()
	}

	function ao7() {
		var aC, fl, ao8 = bC.t3.afF,
			gU = bC.t3.afG,
			gW = bC.t3.afH,
			gY = bC.t3.afI,
			ao9 = bC.t3.afJ,
			aoA = bC.t3.afK;
		if (any >= aoA.length) return bU.a4K.a4h() ? void bU.a4K.a4g() : (aO.a6A("Replay file smaller than expected."), bF.a70(!1), void(aE.a4k = 2));
		if (aoA = aoA[any], ao9[any]) {
			for (fl = anz + aoA, aC = anz; aC < fl; aC++) bB.s1.ss(ao8[aC], gU[aC], gW[aC], gY[aC]);
			anz += aoA, any++
		} else ++ao0 >= aoA && (any++, ao0 = 0);
		return __fx.replay.tick++, 1
	}
	this.anq = 0, this.dv = function() {
		ao1 = aO5 = ao0 = anz = any = 0, __fx.replay.registerHooks({
			advance: () => ao4(),
			finishTick: () => be.render(),
			requestRedraw: () => {
				bi.e2 = !0
			},
			isEnded: () => 2 === aE.a4k,
			getTickInterval: () => bi.aHQ
		})
	}, this.eq = function() {
		var alC;
		i.eq(), __fx.replay.frame() ? nL() : bF.aEe() < 1.7 ? 0 === eU ? bi.el >= el && (alC = bi.aHQ / bF.aEe(), el += alC * Math.floor(1 + (bi.el - el) / alC), 2 === aE.a4k || aN.hw || !bF.a9q ? nL() : (ao4(), be.render()), eU++) : ao5() :
			function() {
				var alC;
				if (bi.el >= el)
					if (2 === aE.a4k || aN.hw || !bF.a9q) nL(), el = bi.el;
					else {
						for (alC = bi.aHQ / bF.aEe(), 16 < (bi.el - el) / alC && (el = bi.el - 16 * alC); bi.el >= el && 2 !== aE.a4k;) el += alC, ao4();
						be.render()
					} ao5()
			}(), nU(), bi.e2 && (bi.e2 = !1, a2k())
	}, this.a50 = function() {
		bC.t3.afK.length - any <= 2 || aO.a6A("Replay file larger than expected.")
	}
}

function aoB() {
	var eU = 0,
		el = bi.el;
	this.anq = 0, this.eq = function() {
		i.eq(), aE.iB ? nZ() : 0 === eU ? bi.el >= el && (el += bi.aHQ * Math.floor(1 + (bi.el - el) / bi.aHQ), 2 === aE.a4k || aN.hw ? nL() : (nP(), be.render()), eU++) : ((aN.hw ? nZ : (bi.e2 = !0, nW))(), eU = 0), nU(), bi.e2 && (bi.e2 = !1,
			a2k())
	}
}

function dc() {
	this.a4z = null, this.e2 = !1, this.el = 0, this.aHQ = 56;
	var aoC = 0;

	function aoD() {
		bi.el = aoC = performance.now(), bi.a4z.eq(), window.requestAnimationFrame(aoD)
	}
	this.dv = function() {
		this.a9n(), window.requestAnimationFrame(aoD), this.el = performance.now()
	}, this.a9f = function() {
		aE.hu ? (this.a4z = new anx, this.a4z.dv()) : aE.lT ? this.a4z = new aoB : (this.a4z = new anr, this.a4z.dv())
	}, this.a9n = function() {
		this.a4z = new anp, this.e2 = !0
	}, this.eq = function() {
		this.a4z.anq++
	}, this.l6 = function() {
		return this.a4z.anq
	}, this.adF = function() {
		var em = performance.now();
		em < aoC + 1e3 || (this.el = em, this.a4z.eq())
	}
}

function d2() {
	var aNI = 0,
		aoE = !0;
	this.eq = function() {
		var em, aCR;
		bi.el < aNI || (aNI = bi.el + 3e3, aE.hu) || aE.lT || bD.h7.hy(aE.fV) || (em = new Date, aCR = em.getUTCSeconds(), aoE ? aCR < 43 && (aoE = !1) : aCR < 43 || (aNI += 52e3, aoE = !0, aCR = (em.getUTCMinutes() + 2) % 60, em = aE.lR < 7 ?
			0 : [1, 3, 4, 2][aE.lR - 7], aP.aCF(em, aCR) && (aCR = em, aCR = [L(613), L(614), L(615), L(616), L(617)][aCR], aO.aBo(aCR))))
	}
}

function cw() {
	var oC, oD, oP, oQ, aoG = 0,
		aoH = 0;

	function aoJ() {
		return Math.pow(Math.pow(oP - oC, 2) + Math.pow(oQ - oD, 2), .5)
	}

	function aoI(e) {
		oC = i.l * e.touches[0].clientX, oD = i.l * e.touches[0].clientY, oP = i.l * e.touches[1].clientX, oQ = i.l * e.touches[1].clientY
	}
	this.a6S = function(e) {
		return 1 < e.touches.length ? (aoH = bi.el, aoG = 3, aoI(e), aM.vH(), !0) : (aoG = 0, !1)
	}, this.a6T = function(e) {
		var aQG, j8, j9;
		return 0 !== aE.a4k && 1 < e.touches.length && (aoG = Math.max(aoG - 1, 0), aI.oU() && (aQG = aoJ(), aoI(e), e = aoJ(), j8 = Math.floor((oC + oP) / 2), j9 = Math.floor((oD + oQ) / 2), aT.aF5(j8, j9, Math.max(.125, e) / Math.max(.125,
			aQG)), bi.e2 = !0), !0)
	}, this.a6q = function() {
		var fs, fu;
		return !!(aoG && (aoG = 0, bi.el < aoH + 500)) && (fs = (oC + oP) / 2, fu = (oD + oQ) / 2, aM.a6k(fs, fu), aM.click(fs, fu, !0) && (bi.e2 = !0), !0)
	}
}

function dD() {
	this.size = 0, this.eU = 0, this.aD = null, this.dv = function(aD) {
		this.eU = 0, this.aD = aD, this.size = aD.length
	}, this.yv = function() {
		this.aD = null
	}, this.sr = function(size) {
		for (var gD = 0, aD = this.aD, oU = this.eU + size - 1, aC = this.eU; aC <= oU; aC++) gD |= (aD[aC >> 3] >> 7 - (7 & aC) & 1) << oU - aC;
		return this.eU += size, this.eU > 8 * this.size && console.error("Unwrapper Overflow"), gD
	}, this.adi = function(size) {
		var g5 = size >> 1;
		return (1 << g5) * this.sr(size - g5) + this.sr(g5)
	}, this.adk = function(aP5) {
		return this.size === bG.adh(aP5)
	}, this.afY = function(a1Y, aoK, aoL) {
		var hE = this.sr(a1Y);
		if (!hE) return null;
		for (var a1Y = Math.max(hE, aoL), h = new(aoK <= 8 ? Uint8Array : aoK <= 16 ? Uint16Array : Uint32Array)(a1Y), aC = 0; aC < hE; aC++) h[aC] = this.sr(aoK);
		aoL = h[hE - 1];
		return aoL && h.fill(aoL, hE), h
	}, this.afZ = function(a1Y, aoM, aoL) {
		var hE = this.sr(a1Y);
		if (!hE) return null;
		for (var a1Y = Math.max(hE, aoL), h = new Array(a1Y), aC = 0; aC < hE; aC++) h[aC] = this.afW(aoM);
		return h.fill(h[hE - 1], hE), h
	}, this.afW = function(a1Y) {
		return bJ.a1G.a1K(this.sr(a1Y))
	}, this.afX = function() {
		var a3x = this.sr(30);
		if (!(6 * a3x > 8 * this.size - this.eU)) {
			var pe = bI.fC.wU(bI.fC.wV(a3x)),
				pe = bD.pi.a9E(pe, "_", "/");
			pe = bD.pi.a9E(pe, "-", "+");
			for (var aoN = "";
				(pe.length + aoN.length) % 4;) aoN += "=";
			pe = "data:image/png;base64," + pe + aoN;
			var aPs = new Image;
			aPs.onload = function() {
				bC.aQq.aQr(aPs), aPs.onload = null, aPs = null
			}, aPs.src = pe
		}
	}
}

function dW() {
	this.agb = 0, this.agc = 0, this.agX = 0, this.agY = 0, this.agZ = 0, this.aga = 0, this.aI9 = [0, 0, 0, 0], this.oT = function() {
		this.agb = aT.a2n(), this.agc = aT.a2o(), this.agX = -this.agb, this.agY = -this.agc, this.agZ = i.j / j3, this.aga = i.k / j3, this.aI9[0] = Math.floor(this.agX), this.aI9[1] = Math.floor(this.agY), this.aI9[2] = Math.floor(this.aI9[0] +
			this.agZ + 1), this.aI9[3] = Math.floor(this.aI9[1] + this.aga + 1), be.aI7 = !0
	}
}

function cx() {
	var aDK, ny;
	this.dv = function() {
		aDK = 1, ny = 0
	}, this.eq = function() {
		0 < aDK && (ny = 0 === ny ? bi.el + 16 : ny, aDK = (aDK -= .001 * (bi.el - ny)) < 0 ? 0 : aDK, ny = bi.el, bi.e2 = !0)
	}, this.zq = function() {
		0 < aDK && (zr.fillStyle = "rgba(0,0,0," + aDK + ")", zr.fillRect(0, 0, i.j, i.k))
	}
}

function a7() {
	this.size = 0, this.eU = 0, this.aD = null, this.dv = function(aD) {
		this.eU = 0, this.aD = aD, this.size = aD.length
	}, this.a8 = function(aP5) {
		return this.dv(new Uint8Array(this.adh(aP5))), this.aD
	}, this.yv = function() {
		this.aD = null
	}, this.a9 = function(size, aCS) {
		for (var aD = this.aD, oU = this.eU + size - 1, aC = this.eU; aC <= oU; aC++) aD[aC >> 3] |= (aCS >> oU - aC & 1) << 7 - (7 & aC);
		this.eU += size, this.eU > 8 * this.size && console.error("Wrapper Overflow")
	}, this.adg = function(size, aCS) {
		var g5 = size >> 1,
			fo = 1 << g5;
		this.a9(size - g5, bO.gC(aCS, fo)), this.a9(g5, aCS % fo)
	}, this.aoQ = function(size) {
		for (var aD = this.aD, oU = this.eU + size, aC = this.eU; aC < oU; aC++) aD[aC >> 3] &= 255 ^ 128 >>> (7 & aC)
	}, this.adh = function(aP5) {
		return aP5 + 7 >> 3
	}, this.aoR = function(h, kP, oU, aoS) {
		for (var aC = kP; aC < oU; aC++) this.a9(aoS, h[aC])
	}
}

function dC() {
	this.dv = function() {
		this.h = [], this.eU = 0
	}, this.ae9 = function() {
		return new Uint8Array(this.h)
	}, this.a9 = function(aoT, value) {
		for (var h = this.h, oU = this.eU + aoT - 1, aoU = 1 + (oU >> 3); h.length < aoU;) h.push(0);
		for (var aC = this.eU; aC <= oU; aC++) h[aC >> 3] |= (value >> oU - aC & 1) << 7 - (7 & aC);
		this.eU += aoT
	}, this.e1 = function(h, a1Y, aoK) {
		var aoV = bD.tw.a7c(h);
		this.a9(a1Y, aoV);
		for (var aC = 0; aC < aoV; aC++) this.a9(aoK, h[aC])
	}, this.afq = function(h, a1Y, aoM) {
		var aoV = bD.tw.a7c(h);
		this.a9(a1Y, aoV);
		for (var aC = 0; aC < aoV; aC++) this.afo(h[aC], aoM)
	}, this.afo = function(pe, a1Y) {
		var fl = pe.length;
		this.a9(a1Y, fl);
		for (var aC = 0; aC < fl; aC++) this.a9(16, pe.charCodeAt(aC))
	}, this.afp = function(a7i) {
		var aoW = (a7i = a7i.toDataURL()).split(",");
		if (aoW.length < 2) console.log("error 266");
		else {
			a7i = bD.pi.a9E(a7i = aoW[aoW.length - 1], "/", "_"), a7i = bD.pi.a9E(a7i, "\\+", "-");
			var a7i = bD.pi.a9E(a7i, "=", ""),
				a1T = bJ.fC.a1Q(a7i),
				fl = a1T.length;
			this.a9(30, fl);
			for (var aC = 0; aC < fl; aC++) this.a9(6, a1T[aC])
		}
	}
}
a(), self.aiCommand746 = function(gD) {
	0 === gD ? c2() : 1 !== gD || !a1 || 1 !== a1.id || a1.eC < 14 || bM.gE()
}, setTimeout(c2, 1e4), window.onload = function() {
	c2()
};