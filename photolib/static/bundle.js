var Eo = Array.isArray, Gu = Array.prototype.indexOf, io = Array.prototype.includes, To = Array.from, Vu = Object.defineProperty, Fr = Object.getOwnPropertyDescriptor, Xu = Object.getOwnPropertyDescriptors, yc = Object.prototype, Zu = Array.prototype, Rl = Object.getPrototypeOf, ri = Object.isExtensible;
function Ju(n) {
  return typeof n == "function";
}
const jt = () => {
};
function Qu(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function xc() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function Pl(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function vr(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const xn = 2, Yr = 4, Ao = 8, kc = 1 << 24, Gn = 16, Xn = 32, ja = 64, ll = 128, Vn = 512, pn = 1024, mn = 2048, sa = 4096, Rn = 8192, jn = 16384, wr = 32768, il = 1 << 25, Ba = 65536, co = 1 << 17, $u = 1 << 18, Zr = 1 << 19, ed = 1 << 20, ba = 1 << 25, br = 65536, uo = 1 << 21, jr = 1 << 22, Ja = 1 << 23, hr = Symbol("$state"), td = Symbol("legacy props"), nd = Symbol(""), Sc = Symbol("attributes"), cl = Symbol("class"), ul = Symbol("style"), dl = Symbol("text"), eo = Symbol("form reset"), Rs = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), ad = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Mc(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function rd() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function sd(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function od(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ld() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function id(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function cd() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ud(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function dd() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function fd() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function vd() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function hd() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const gd = 1, pd = 2, Ec = 4, md = 8, bd = 16, _d = 1, wd = 4, yd = 8, xd = 16, kd = 1, Sd = 2, Md = 4, Tc = 1, Ed = 2, hn = Symbol("uninitialized"), Td = "http://www.w3.org/1999/xhtml";
function Ad() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Rd() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Pd() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Ac(n) {
  return n === this.v;
}
function zd(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function Rc(n) {
  return !zd(n, this.v);
}
const Cd = [];
function si(n, t = !1, a = !1) {
  return to(n, /* @__PURE__ */ new Map(), "", Cd, null, a);
}
function to(n, t, a, r, s = null, o = !1) {
  if (typeof n == "object" && n !== null) {
    var l = t.get(n);
    if (l !== void 0) return l;
    if (n instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(n)
    );
    if (n instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(n)
    );
    if (Eo(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var c = 0; c < n.length; c += 1) {
        var u = n[c];
        c in n && (i[c] = to(u, t, a, r, null, o));
      }
      return i;
    }
    if (Rl(n) === yc) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = to(
          // @ts-expect-error
          n[d],
          t,
          a,
          r,
          null,
          o
        );
      return i;
    }
    if (n instanceof Date)
      return (
        /** @type {Snapshot<T>} */
        structuredClone(n)
      );
    if (typeof /** @type {T & { toJSON?: any } } */
    n.toJSON == "function" && !o)
      return to(
        /** @type {T & { toJSON(): any } } */
        n.toJSON(),
        t,
        a,
        r,
        // Associate the instance with the toJSON clone
        n
      );
  }
  if (n instanceof EventTarget)
    return (
      /** @type {Snapshot<T>} */
      n
    );
  try {
    return (
      /** @type {Snapshot<T>} */
      structuredClone(n)
    );
  } catch {
    return (
      /** @type {Snapshot<T>} */
      n
    );
  }
}
let Sn = null;
function Ur(n) {
  Sn = n;
}
function Pt(n, t = !1, a) {
  Sn = {
    p: Sn,
    i: !1,
    c: null,
    e: null,
    s: n,
    x: null,
    r: (
      /** @type {Effect} */
      Ot
    ),
    l: null
  };
}
function zt(n) {
  var t = (
    /** @type {ComponentContext} */
    Sn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      Zc(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Sn = t.p, n ?? /** @type {T} */
  {};
}
function Pc() {
  return !0;
}
let dr = [];
function zc() {
  var n = dr;
  dr = [], Qu(n);
}
function na(n) {
  if (dr.length === 0 && !ws) {
    var t = dr;
    queueMicrotask(() => {
      t === dr && zc();
    });
  }
  dr.push(n);
}
function Od() {
  for (; dr.length > 0; )
    zc();
}
function Cc(n) {
  var t = Ot;
  if (t === null)
    return Ft.f |= Ja, n;
  if ((t.f & wr) === 0 && (t.f & Yr) === 0)
    throw n;
  Xa(n, t);
}
function Xa(n, t) {
  if (!(t !== null && (t.f & jn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & ll) !== 0) {
        if ((t.f & wr) === 0)
          throw n;
        try {
          t.b.error(n);
          return;
        } catch (a) {
          n = a;
        }
      }
      t = t.parent;
    }
    throw n;
  }
}
const Ld = -7169;
function rn(n, t) {
  n.f = n.f & Ld | t;
}
function zl(n) {
  (n.f & Vn) !== 0 || n.deps === null ? rn(n, pn) : rn(n, sa);
}
function Oc(n) {
  if (n !== null)
    for (const t of n)
      (t.f & xn) === 0 || (t.f & br) === 0 || (t.f ^= br, Oc(
        /** @type {Derived} */
        t.deps
      ));
}
function Lc(n, t, a) {
  (n.f & mn) !== 0 ? t.add(n) : (n.f & sa) !== 0 && a.add(n), Oc(n.deps), rn(n, pn);
}
let Ks = !1;
function Nd(n) {
  var t = Ks;
  try {
    return Ks = !1, [n(), Ks];
  } finally {
    Ks = t;
  }
}
function Cl(n, t) {
  {
    const a = document.body;
    n.autofocus = !0, na(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let oi = !1;
function Id() {
  oi || (oi = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[eo]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Dd(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  Cs(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function ya(n) {
  var t = Ft, a = Ot;
  Zn(null), wa(null);
  try {
    return n();
  } finally {
    Zn(t), wa(a);
  }
}
function Fd(n, t, a, r = a) {
  n.addEventListener(t, () => ya(a));
  const s = (
    /** @type {any} */
    n[eo]
  );
  s ? n[eo] = () => {
    s(), r(!0);
  } : n[eo] = () => r(!0), Id();
}
function Nc(n) {
  let t = 0, a = _r(0), r;
  return () => {
    Il() && (e(a), Ro(() => (t === 0 && (r = ln(() => n(() => ys(a)))), t += 1, () => {
      na(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, ys(a));
      });
    })));
  };
}
var jd = Ba | Zr;
function Bd(n, t, a, r) {
  new Hd(n, t, a, r);
}
class Hd {
  /** @type {Boundary | null} */
  parent;
  is_pending = !1;
  /**
   * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
   * Inherited from parent boundary, or defaults to identity.
   * @type {(error: unknown) => unknown}
   */
  transform_error;
  /** @type {TemplateNode} */
  #e;
  /** @type {TemplateNode | null} */
  #n = null;
  /** @type {BoundaryProps} */
  #t;
  /** @type {((anchor: Node) => void)} */
  #l;
  /** @type {Effect} */
  #r;
  /** @type {Effect | null} */
  #o = null;
  /** @type {Effect | null} */
  #a = null;
  /** @type {Effect | null} */
  #i = null;
  /** @type {DocumentFragment | null} */
  #s = null;
  #g = 0;
  #c = 0;
  #u = !1;
  /** @type {Set<Effect>} */
  #f = /* @__PURE__ */ new Set();
  /** @type {Set<Effect>} */
  #p = /* @__PURE__ */ new Set();
  /**
   * A source containing the number of pending async deriveds/expressions.
   * Only created if `$effect.pending()` is used inside the boundary,
   * otherwise updating the source results in needless `Batch.ensure()`
   * calls followed by no-op flushes
   * @type {Source<number> | null}
   */
  #d = null;
  #b = Nc(() => (this.#d = _r(this.#g), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, a, r, s) {
    this.#e = t, this.#t = a, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        Ot
      );
      l.b = this, l.f |= ll, r(o);
    }, this.parent = /** @type {Effect} */
    Ot.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Qr(() => {
      this.#v();
    }, jd);
  }
  #m() {
    try {
      this.#o = Wn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#_(t);
    na(s), a && (this.#i = Wn(() => {
      a(
        this.#e,
        () => t,
        () => r
      );
    }));
  }
  /**
   * Creates the `reset` function for a failed boundary, along with a function
   * that invokes `onerror` with it (if provided)
   * @param {unknown} error
   * @returns {{ reset: () => void, invoke_onerror: () => void }}
   */
  #_(t) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        Pd();
        return;
      }
      a = !0, r && hd(), this.#i !== null && pr(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Xa(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = Wn(() => t(this.#e)), na(() => {
      var a = this.#s = document.createDocumentFragment(), r = Ia();
      a.append(r), this.#o = this.#h(() => Wn(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, pr(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Ct
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Wn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Fl(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Wn(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          Ct
        );
    } catch (a) {
      this.error(a);
    }
  }
  /**
   * @param {Batch} batch
   */
  #w(t) {
    this.is_pending = !1, t.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    Lc(t, this.#f, this.#p);
  }
  /**
   * Returns `false` if the effect exists inside a boundary whose pending snippet is shown
   * @returns {boolean}
   */
  is_rendered() {
    return !this.is_pending && (!this.parent || this.parent.is_rendered());
  }
  has_pending_snippet() {
    return !!this.#t.pending;
  }
  /**
   * @template T
   * @param {() => T} fn
   */
  #h(t) {
    var a = Ot, r = Ft, s = Sn;
    wa(this.#r), Zn(this.#r), Ur(this.#r.ctx);
    try {
      return Qa.ensure(), t();
    } catch (o) {
      return Cc(o), null;
    } finally {
      wa(a), Zn(r), Ur(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(t, a) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(t, a);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(a), this.#a && pr(this.#a, () => {
      this.#a = null;
    }), this.#s && (this.#e.before(this.#s), this.#s = null));
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  update_pending_count(t, a) {
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, na(() => {
      this.#u = !1, this.#d && Wr(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#b(), e(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    Ct?.is_fork ? (this.#o && Ct.skip_effect(this.#o), this.#a && Ct.skip_effect(this.#a), this.#i && Ct.skip_effect(this.#i), Ct.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (Ln(this.#o), this.#o = null), this.#a && (Ln(this.#a), this.#a = null), this.#i && (Ln(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), a && (this.#i = this.#h(() => {
        try {
          return Wn(() => {
            var i = (
              /** @type {Effect} */
              Ot
            );
            i.b = this, i.f |= ll, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Xa(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    na(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Xa(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Xa(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function qd(n, t, a, r) {
  const s = ks;
  var o = n.filter((g) => !g.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Ot
  ), c = Yd(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & jn) === 0) {
      c();
      try {
        r([...l, ...g]);
      } catch (k) {
        Xa(k, i);
      }
      fo();
    }
  }
  var p = Ic();
  if (a.length === 0) {
    u.then(() => d([])).finally(p);
    return;
  }
  function v() {
    Promise.all(a.map((g) => /* @__PURE__ */ Ud(g))).then(d).catch((g) => Xa(g, i)).finally(p);
  }
  u ? u.then(() => {
    c(), v(), fo();
  }) : v();
}
function Yd() {
  var n = (
    /** @type {Effect} */
    Ot
  ), t = Ft, a = Sn, r = (
    /** @type {Batch} */
    Ct
  );
  return function(o = !0) {
    wa(n), Zn(t), Ur(a), o && (n.f & jn) === 0 && (r?.activate(), r?.apply());
  };
}
function fo(n = !0) {
  wa(null), Zn(null), Ur(null), n && Ct?.deactivate();
}
function Ic() {
  var n = (
    /** @type {Effect} */
    Ot
  ), t = n.b, a = (
    /** @type {Batch} */
    Ct
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, n), () => {
    t?.update_pending_count(-1, a), a.decrement(r, n);
  };
}
// @__NO_SIDE_EFFECTS__
function ks(n) {
  var t = xn | mn;
  return Ot !== null && (Ot.f |= Zr), {
    ctx: Sn,
    deps: null,
    effects: null,
    equals: Ac,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      hn
    ),
    wv: 0,
    parent: Ot,
    ac: null
  };
}
const hs = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Ud(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Ot
  );
  r === null && rd();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = _r(
    /** @type {V} */
    hn
  ), l = !Ft, i = /* @__PURE__ */ new Set();
  return sf(() => {
    var c = (
      /** @type {Effect} */
      Ot
    ), u = xc();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (g) => {
        g !== Rs && u.reject(g);
      }).finally(fo);
    } catch (g) {
      u.reject(g), fo();
    }
    var d = (
      /** @type {Batch} */
      Ct
    );
    if (l) {
      if ((c.f & wr) !== 0)
        var p = Ic();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(hs);
      else
        for (const g of i.values())
          g.reject(hs);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const v = (g, k = void 0) => {
      p?.(), i.delete(u), k !== hs && (d.activate(), k ? (o.f |= Ja, Wr(o, k)) : ((o.f & Ja) !== 0 && (o.f ^= Ja), Wr(o, g)), d.deactivate());
    };
    u.promise.then(v, (g) => v(null, g || "unknown"));
  }), Cs(() => {
    for (const c of i)
      c.reject(hs);
  }), new Promise((c) => {
    function u(d) {
      function p() {
        d === s ? c(o) : u(s);
      }
      d.then(p, p);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function U(n) {
  const t = /* @__PURE__ */ ks(n);
  return tu(t), t;
}
// @__NO_SIDE_EFFECTS__
function Ps(n) {
  const t = /* @__PURE__ */ ks(n);
  return t.equals = Rc, t;
}
function Wd(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      Ln(
        /** @type {Effect} */
        t[a]
      );
  }
}
function Ol(n) {
  var t, a = Ot, r = n.parent;
  if (!Ha && r !== null && n.v !== hn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (jn | Rn)) !== 0)
    return Ad(), n.v;
  wa(r);
  try {
    n.f &= ~br, Wd(n), t = su(n);
  } finally {
    wa(a);
  }
  return t;
}
function Dc(n) {
  var t = Ol(n);
  if (!n.equals(t) && (n.wv = au(), (!Ct?.is_fork || n.deps === null) && (Ct !== null ? (Ct.capture(n, t, !0), fl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    rn(n, pn);
    return;
  }
  Ha || (aa !== null ? (Il() || Ct?.is_fork) && aa.set(n, t) : zl(n));
}
function Kd(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && ya(() => {
        t.ac.abort(Rs), t.ac = null;
      }), t.fn !== null && (t.teardown = jt), Ss(t, 0), Dl(t));
}
function Fc(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Kr(t);
}
let Ho = null, Rr = null, Ct = null, fl = null, aa = null, vl = null, ws = !1, qo = !1, Nr = null, no = null;
var li = 0;
let Gd = 1;
class Qa {
  id = Gd++;
  /** True as soon as `#process` was called */
  #e = !1;
  linked = !0;
  /** @type {Batch | null} */
  #n = null;
  /** @type {Batch | null} */
  #t = null;
  /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
  async_deriveds = /* @__PURE__ */ new Map();
  /**
   * The current values of any signals that are updated in this batch.
   * Tuple format: [value, is_derived] (note: is_derived is false for deriveds, too, if they were overridden via assignment)
   * They keys of this map are identical to `this.#previous`
   * @type {Map<Value, [any, boolean]>}
   */
  current = /* @__PURE__ */ new Map();
  /**
   * The values of any signals (sources and deriveds) that are updated in this batch _before_ those updates took place.
   * They keys of this map are identical to `this.#current`
   * @type {Map<Value, any>}
   */
  previous = /* @__PURE__ */ new Map();
  /**
   * When the batch is committed (and the DOM is updated), we need to remove old branches
   * and append new ones by calling the functions added inside (if/each/key/etc) blocks
   * @type {Set<(batch: Batch) => void>}
   */
  #l = /* @__PURE__ */ new Set();
  /**
   * If a fork is discarded, we need to destroy any effects that are no longer needed
   * @type {Set<(batch: Batch) => void>}
   */
  #r = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #o = 0;
  /**
   * Async effects that are currently in flight, _not_ inside a pending boundary
   * @type {Map<Effect, number>}
   */
  #a = /* @__PURE__ */ new Map();
  /**
   * A deferred that resolves when the batch is committed, used with `settled()`
   * TODO replace with Promise.withResolvers once supported widely enough
   * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
   */
  #i = null;
  /**
   * The root effects that need to be flushed
   * @type {Effect[]}
   */
  #s = [];
  /**
   * Effects created while this batch was active.
   * @type {Effect[]}
   */
  #g = [];
  /**
   * Deferred effects (which run after async work has completed) that are DIRTY
   * @type {Set<Effect>}
   */
  #c = /* @__PURE__ */ new Set();
  /**
   * Deferred effects that are MAYBE_DIRTY
   * @type {Set<Effect>}
   */
  #u = /* @__PURE__ */ new Set();
  /**
   * A map of branches that still exist, but will be destroyed when this batch
   * is committed — we skip over these during `process`.
   * The value contains child effects that were dirty/maybe_dirty before being reset,
   * so they can be rescheduled if the branch survives.
   * @type {Map<Effect, { d: Effect[], m: Effect[] }>}
   */
  #f = /* @__PURE__ */ new Map();
  /**
   * Inverse of #skipped_branches which we need to tell prior batches to unskip them when committing
   * @type {Set<Effect>}
   */
  #p = /* @__PURE__ */ new Set();
  is_fork = !1;
  #d = !1;
  constructor() {
    Rr === null ? Ho = Rr = this : (Rr.#t = this, this.#n = Rr), Rr = this;
  }
  #b() {
    if (this.is_fork) return !0;
    for (const r of this.#a.keys()) {
      for (var t = r, a = !1; t.parent !== null; ) {
        if (this.#f.has(t)) {
          a = !0;
          break;
        }
        t = t.parent;
      }
      if (!a)
        return !0;
    }
    return !1;
  }
  /**
   * Add an effect to the #skipped_branches map and reset its children
   * @param {Effect} effect
   */
  skip_effect(t) {
    this.#f.has(t) || this.#f.set(t, { d: [], m: [] }), this.#p.delete(t);
  }
  /**
   * Remove an effect from the #skipped_branches map and reschedule
   * any tracked dirty/maybe_dirty child effects
   * @param {Effect} effect
   * @param {(e: Effect) => void} callback
   */
  unskip_effect(t, a = (r) => this.schedule(r)) {
    var r = this.#f.get(t);
    if (r) {
      this.#f.delete(t);
      for (var s of r.d)
        rn(s, mn), a(s);
      for (s of r.m)
        rn(s, sa), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, li++ > 1e3 && (this.#h(), Xd());
    for (const c of this.#c)
      this.#u.delete(c), rn(c, mn), this.schedule(c);
    for (const c of this.#u)
      rn(c, sa), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = Nr = [], r = [], s = no = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Hc(c), this.#b() || this.discard(), u;
      }
    if (Ct = null, s.length > 0) {
      var o = Qa.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Nr = null, no = null, this.#b()) {
      this.#v(r), this.#v(a);
      for (const [c, u] of this.#f)
        Bc(c, u);
      s.length > 0 && /** @type {unknown} */
      Ct.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#v(r), this.#v(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), fl = this, ii(r), ii(a), fl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Ct
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#h(), this.#s.length > 0)
      if (i !== null) {
        const c = i;
        c.#s.push(...this.#s.filter((u) => !c.#s.includes(u)));
      } else
        i = this;
    i !== null && i.#m();
  }
  /**
   * Traverse the effect tree, executing effects or stashing
   * them for later execution as appropriate
   * @param {Effect} root
   * @param {Effect[]} effects
   * @param {Effect[]} render_effects
   */
  #y(t, a, r) {
    t.f ^= pn;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Xn | ja)) !== 0, i = l && (o & pn) !== 0, c = i || (o & Rn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= pn : (o & Yr) !== 0 ? a.push(s) : Os(s) && ((o & Gn) !== 0 && this.#u.add(s), Kr(s));
        var u = s.first;
        if (u !== null) {
          s = u;
          continue;
        }
      }
      for (; s !== null; ) {
        var d = s.next;
        if (d !== null) {
          s = d;
          break;
        }
        s = s.parent;
      }
    }
  }
  #_() {
    for (var t = this.#n; t !== null; ) {
      if (!t.is_fork) {
        for (const [a, [, r]] of this.current)
          if (t.current.has(a) && !r)
            return t;
      }
      t = t.#n;
    }
    return null;
  }
  /**
   * @param {Batch} batch
   */
  #x(t) {
    for (const [r, s] of t.current)
      !this.previous.has(r) && t.previous.has(r) && this.previous.set(r, t.previous.get(r)), this.current.set(r, s);
    for (const [r, s] of t.async_deriveds) {
      const o = this.async_deriveds.get(r);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const a = (r) => {
      var s = r.reactions;
      if (s !== null && !((r.f & xn) !== 0 && (r.f & (mn | sa)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & xn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (jr | Gn) && !this.async_deriveds.has(l) && (this.#u.delete(l), rn(l, mn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#h(), Ct = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var a = 0; a < t.length; a += 1)
      Lc(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== hn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Ja) === 0 && (this.current.set(t, [a, r]), aa?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Ct = this;
  }
  deactivate() {
    Ct = null, aa = null;
  }
  flush() {
    try {
      qo = !0, Ct = this, this.#m();
    } finally {
      li = 0, vl = null, Nr = null, no = null, qo = !1, Ct = null, aa = null, gr.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(hs);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let p = Ho; p !== null; p = p.#t) {
      var t = p.id < this.id, a = [];
      for (const [v, [g, k]] of this.current) {
        if (p.current.has(v)) {
          var r = (
            /** @type {[any, boolean]} */
            p.current.get(v)[0]
          );
          if (t && g !== r)
            p.current.set(v, [g, k]);
          else
            continue;
        }
        a.push(v);
      }
      if (t)
        for (const [v, g] of this.async_deriveds) {
          const k = p.async_deriveds.get(v);
          k && g.promise.then(k.resolve).catch(k.reject);
        }
      var s = [...p.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        p.current.get(v)[1]
      );
      if (!(!p.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          t && p.discard();
        else if (a.length > 0) {
          if (t)
            for (const v of this.#p)
              p.unskip_effect(v, (g) => {
                (g.f & (Gn | jr)) !== 0 ? p.schedule(g) : p.#v([g]);
              });
          p.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            jc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...p.current].filter(([v, g]) => {
            const k = this.current.get(v);
            return k ? k[0] !== g[0] || k[1] !== g[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#g)
              (v.f & (jn | Rn | co)) === 0 && Ll(v, u, i) && ((v.f & (jr | Gn)) !== 0 ? (rn(v, mn), p.schedule(v)) : p.#c.add(v));
          if (p.#s.length > 0 && !p.#d) {
            p.apply();
            for (var d of p.#s)
              p.#y(d, [], []);
            p.#s = [];
          }
          p.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(t, a) {
    if (this.#o += 1, t) {
      let r = this.#a.get(a) ?? 0;
      this.#a.set(a, r + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, a) {
    if (this.#o -= 1, t) {
      let r = this.#a.get(a) ?? 0;
      r === 1 ? this.#a.delete(a) : this.#a.set(a, r - 1);
    }
    this.#d || (this.#d = !0, na(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(t, a) {
    for (const r of t)
      this.#c.add(r);
    for (const r of a)
      this.#u.add(r);
    t.clear(), a.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    this.#l.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#r.add(t);
  }
  settled() {
    return (this.#i ??= xc()).promise;
  }
  static ensure() {
    if (Ct === null) {
      const t = Ct = new Qa();
      !qo && !ws && na(() => {
        t.#e || t.flush();
      });
    }
    return Ct;
  }
  apply() {
    {
      aa = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (vl = t, t.b?.is_pending && (t.f & (Yr | Ao | kc)) !== 0 && (t.f & wr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Nr !== null && a === Ot && (Ft === null || (Ft.f & xn) === 0))
        return;
      if ((r & (ja | Xn)) !== 0) {
        if ((r & pn) === 0)
          return;
        a.f ^= pn;
      }
    }
    this.#s.push(a);
  }
  #h() {
    if (this.linked) {
      var t = this.#n, a = this.#t;
      t === null ? Ho = a : t.#t = a, a === null ? Rr = t : a.#n = t, this.linked = !1;
    }
  }
}
function Vd(n) {
  var t = ws;
  ws = !0;
  try {
    for (var a; ; ) {
      if (Od(), Ct === null)
        return (
          /** @type {T} */
          a
        );
      Ct.flush();
    }
  } finally {
    ws = t;
  }
}
function Xd() {
  try {
    cd();
  } catch (n) {
    Xa(n, vl);
  }
}
let Pa = null;
function ii(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (jn | Rn)) === 0 && Os(r) && (Pa = /* @__PURE__ */ new Set(), Kr(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Qc(r), Pa?.size > 0)) {
        gr.clear();
        for (const s of Pa) {
          if ((s.f & (jn | Rn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Pa.has(l) && (Pa.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (jn | Rn)) === 0 && Kr(c);
          }
        }
        Pa.clear();
      }
    }
    Pa = null;
  }
}
function jc(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & xn) !== 0 ? jc(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (jr | Gn)) !== 0 && (o & mn) === 0 && Ll(s, t, r) && (rn(s, mn), Nl(
        /** @type {Effect} */
        s
      ));
    }
}
function Ll(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (io.call(t, s))
        return !0;
      if ((s.f & xn) !== 0 && Ll(
        /** @type {Derived} */
        s,
        t,
        a
      ))
        return a.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return a.set(n, !1), !1;
}
function Nl(n) {
  Ct.schedule(n);
}
function Bc(n, t) {
  if (!((n.f & Xn) !== 0 && (n.f & pn) !== 0)) {
    (n.f & mn) !== 0 ? t.d.push(n) : (n.f & sa) !== 0 && t.m.push(n), rn(n, pn);
    for (var a = n.first; a !== null; )
      Bc(a, t), a = a.next;
  }
}
function Hc(n) {
  rn(n, pn);
  for (var t = n.first; t !== null; )
    Hc(t), t = t.next;
}
let vo = /* @__PURE__ */ new Set();
const gr = /* @__PURE__ */ new Map();
let qc = !1;
function _r(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: Ac,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function ee(n, t) {
  const a = _r(n);
  return tu(a), a;
}
// @__NO_SIDE_EFFECTS__
function Zd(n, t = !1, a = !0) {
  const r = _r(n);
  return t || (r.equals = Rc), r;
}
function w(n, t, a = !1) {
  Ft !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ra || (Ft.f & co) !== 0) && Pc() && (Ft.f & (xn | Gn | jr | co)) !== 0 && (_a === null || !_a.has(n)) && vd();
  let r = a ? Nt(t) : t;
  return Wr(n, r, no);
}
function Wr(n, t, a = null) {
  if (!n.equals(t)) {
    gr.set(n, Ha ? t : n.v);
    var r = Qa.ensure();
    if (r.capture(n, t), (n.f & xn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & mn) !== 0 && Ol(s), aa === null && zl(s);
    }
    n.wv = au(), Uc(n, mn, a), Ot !== null && (Ot.f & pn) !== 0 && (Ot.f & (Xn | ja)) === 0 && (Yn === null ? cf([n]) : Yn.push(n)), !r.is_fork && vo.size > 0 && !qc && Jd();
  }
  return t;
}
function Jd() {
  qc = !1;
  for (const n of vo) {
    (n.f & pn) !== 0 && rn(n, sa);
    let t;
    try {
      t = Os(n);
    } catch {
      t = !0;
    }
    t && Kr(n);
  }
  vo.clear();
}
function Yc(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return w(n, a), r;
}
function ys(n) {
  w(n, n.v + 1);
}
function Uc(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & mn) === 0;
      if (c && rn(l, t), (i & co) !== 0)
        vo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & xn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        aa?.delete(u), (i & br) === 0 && (i & Vn && (Ot === null || (Ot.f & uo) === 0) && (l.f |= br), Uc(u, sa, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Gn) !== 0 && Pa !== null && Pa.add(d), a !== null ? a.push(d) : Nl(d);
      }
    }
}
function Nt(n) {
  if (typeof n != "object" || n === null || hr in n)
    return n;
  const t = Rl(n);
  if (t !== yc && t !== Zu)
    return n;
  var a = /* @__PURE__ */ new Map(), r = Eo(n), s = /* @__PURE__ */ ee(0), o = mr, l = (i) => {
    if (mr === o)
      return i();
    var c = Ft, u = mr;
    Zn(null), di(o);
    var d = i();
    return Zn(c), di(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ ee(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && dd();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var p = /* @__PURE__ */ ee(u.value);
          return a.set(c, p), p;
        }) : w(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ ee(hn));
            a.set(c, d), ys(s);
          }
        } else
          w(u, hn), ys(s);
        return !0;
      },
      get(i, c, u) {
        if (c === hr)
          return n;
        var d = a.get(c), p = c in i;
        if (d === void 0 && (!p || Fr(i, c)?.writable) && (d = l(() => {
          var g = Nt(p ? i[c] : hn), k = /* @__PURE__ */ ee(g);
          return k;
        }), a.set(c, d)), d !== void 0) {
          var v = e(d);
          return v === hn ? void 0 : v;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var p = a.get(c), v = p?.v;
          if (p !== void 0 && v !== hn)
            return {
              enumerable: !0,
              configurable: !0,
              value: v,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === hr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== hn || Reflect.has(i, c);
        if (u !== void 0 || Ot !== null && (!d || Fr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? Nt(i[c]) : hn, g = /* @__PURE__ */ ee(v);
            return g;
          }), a.set(c, u));
          var p = e(u);
          if (p === hn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var p = a.get(c), v = c in i;
        if (r && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          p.v; g += 1) {
            var k = a.get(g + "");
            k !== void 0 ? w(k, hn) : g in i && (k = l(() => /* @__PURE__ */ ee(hn)), a.set(g + "", k));
          }
        if (p === void 0)
          (!v || Fr(i, c)?.writable) && (p = l(() => /* @__PURE__ */ ee(void 0)), w(p, Nt(u)), a.set(c, p));
        else {
          v = p.v !== hn;
          var m = l(() => Nt(u));
          w(p, m);
        }
        var _ = Reflect.getOwnPropertyDescriptor(i, c);
        if (_?.set && _.set.call(d, u), !v) {
          if (r && typeof c == "string") {
            var x = (
              /** @type {Source<number>} */
              a.get("length")
            ), E = Number(c);
            Number.isInteger(E) && E >= x.v && w(x, E + 1);
          }
          ys(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((p) => {
          var v = a.get(p);
          return v === void 0 || v.v !== hn;
        });
        for (var [u, d] of a)
          d.v !== hn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        fd();
      }
    }
  );
}
function ci(n) {
  try {
    if (n !== null && typeof n == "object" && hr in n)
      return n[hr];
  } catch {
  }
  return n;
}
function Qd(n, t) {
  return Object.is(ci(n), ci(t));
}
var en, Wc, Kc, Gc, Vc;
function $d() {
  if (en === void 0) {
    en = window, Wc = document, Kc = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    Gc = Fr(t, "firstChild").get, Vc = Fr(t, "nextSibling").get, ri(n) && (n[cl] = void 0, n[Sc] = null, n[ul] = void 0, n.__e = void 0), ri(a) && (a[dl] = void 0);
  }
}
function Ia(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function za(n) {
  return (
    /** @type {TemplateNode | null} */
    Gc.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function zs(n) {
  return (
    /** @type {TemplateNode | null} */
    Vc.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ za(n);
}
function Je(n, t = !1) {
  {
    var a = /* @__PURE__ */ za(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ zs(a) : a;
  }
}
function h(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ zs(r);
  return r;
}
function ef(n) {
  n.textContent = "";
}
function Xc() {
  return !1;
}
function tf(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function nf(n) {
  Ot === null && (Ft === null && id(), ld()), Ha && od();
}
function af(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function qa(n, t) {
  var a = Ot;
  a !== null && (a.f & Rn) !== 0 && (n |= Rn);
  var r = {
    ctx: Sn,
    deps: null,
    nodes: null,
    f: n | mn | Vn,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: a,
    b: a && a.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  Ct?.register_created_effect(r);
  var s = r;
  if ((n & Yr) !== 0)
    Nr !== null ? Nr.push(r) : Qa.ensure().schedule(r);
  else if (t !== null) {
    try {
      Kr(r);
    } catch (l) {
      throw Ln(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Zr) === 0 && (s = s.first, (n & Gn) !== 0 && (n & Ba) !== 0 && s !== null && (s.f |= Ba));
  }
  if (s !== null && (s.parent = a, a !== null && af(s, a), Ft !== null && (Ft.f & xn) !== 0 && (n & ja) === 0)) {
    var o = (
      /** @type {Derived} */
      Ft
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Il() {
  return Ft !== null && !ra;
}
function Cs(n) {
  const t = qa(Ao, null);
  return rn(t, pn), t.teardown = n, t;
}
function It(n) {
  nf();
  var t = (
    /** @type {Effect} */
    Ot.f
  ), a = !Ft && (t & Xn) !== 0 && Sn !== null && !Sn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Sn
    );
    (r.e ??= []).push(n);
  } else
    return Zc(n);
}
function Zc(n) {
  return qa(Yr | ed, n);
}
function rf(n) {
  Qa.ensure();
  const t = qa(ja | Zr, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? pr(t, () => {
      Ln(t), r(void 0);
    }) : (Ln(t), r(void 0));
  });
}
function Jr(n) {
  return qa(Yr, n);
}
function sf(n) {
  return qa(jr | Zr, n);
}
function Ro(n, t = 0) {
  return qa(Ao | t, n);
}
function j(n, t = [], a = [], r = []) {
  qd(r, t, a, (s) => {
    qa(Ao, () => {
      n(...s.map(e));
    });
  });
}
function Qr(n, t = 0) {
  var a = qa(Gn | t, n);
  return a;
}
function Wn(n) {
  return qa(Xn | Zr, n);
}
function Jc(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = Ha, r = Ft;
    ui(!0), Zn(null);
    try {
      t.call(null);
    } finally {
      ui(a), Zn(r);
    }
  }
}
function Dl(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && ya(() => {
      s.abort(Rs);
    });
    var r = a.next;
    (a.f & ja) !== 0 ? a.parent = null : Ln(a, t), a = r;
  }
}
function of(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & Xn) === 0 && Ln(t), t = a;
  }
}
function Ln(n, t = !0) {
  var a = !1;
  (t || (n.f & $u) !== 0) && n.nodes !== null && n.nodes.end !== null && (lf(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= il, Dl(n, t && !a), Ss(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Jc(n), n.f ^= il, n.f |= jn;
  var s = n.parent;
  s !== null && s.first !== null && Qc(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function lf(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ zs(n);
    n.remove(), n = a;
  }
}
function Qc(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function pr(n, t, a = !0) {
  var r = [];
  $c(n, r, !0);
  var s = () => {
    a && Ln(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function $c(n, t, a) {
  if ((n.f & Rn) === 0) {
    n.f ^= Rn;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & ja) === 0) {
        var l = (s.f & Ba) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Xn) !== 0 && (n.f & Gn) !== 0;
        $c(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function ho(n) {
  eu(n, !0);
}
function eu(n, t) {
  if ((n.f & Rn) !== 0) {
    n.f ^= Rn, (n.f & pn) === 0 && (rn(n, mn), Qa.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & Ba) !== 0 || (a.f & Xn) !== 0;
      eu(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Fl(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ zs(a);
      t.append(a), a = s;
    }
}
let ao = !1, Ha = !1;
function ui(n) {
  Ha = n;
}
let Ft = null, ra = !1;
function Zn(n) {
  Ft = n;
}
let Ot = null;
function wa(n) {
  Ot = n;
}
let _a = null;
function tu(n) {
  Ft !== null && (_a ??= /* @__PURE__ */ new Set()).add(n);
}
let Cn = null, Fn = 0, Yn = null;
function cf(n) {
  Yn = n;
}
let nu = 1, fr = 0, mr = fr;
function di(n) {
  mr = n;
}
function au() {
  return ++nu;
}
function Os(n) {
  var t = n.f;
  if ((t & mn) !== 0)
    return !0;
  if (t & xn && (n.f &= ~br), (t & sa) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (Os(
        /** @type {Derived} */
        o
      ) && Dc(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & Vn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    aa === null && rn(n, pn);
  }
  return !1;
}
function ru(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(_a !== null && _a.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & xn) !== 0 ? ru(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? rn(o, mn) : (o.f & pn) !== 0 && rn(o, sa), Nl(
        /** @type {Effect} */
        o
      ));
    }
}
function su(n) {
  var t = Cn, a = Fn, r = Yn, s = Ft, o = _a, l = Sn, i = ra, c = mr, u = n.f;
  Cn = /** @type {null | Value[]} */
  null, Fn = 0, Yn = null, Ft = (u & (Xn | ja)) === 0 ? n : null, _a = null, Ur(n.ctx), ra = !1, mr = ++fr, n.ac !== null && (ya(() => {
    n.ac.abort(Rs);
  }), n.ac = null);
  try {
    n.f |= uo;
    var d = (
      /** @type {Function} */
      n.fn
    ), p = d();
    n.f |= wr;
    var v = n.deps, g = Ct?.is_fork;
    if (Cn !== null) {
      var k;
      if (g || Ss(n, Fn), v !== null && Fn > 0)
        for (v.length = Fn + Cn.length, k = 0; k < Cn.length; k++)
          v[Fn + k] = Cn[k];
      else
        n.deps = v = Cn;
      if (Il() && (n.f & Vn) !== 0)
        for (k = Fn; k < v.length; k++)
          (v[k].reactions ??= []).push(n);
    } else !g && v !== null && Fn < v.length && (Ss(n, Fn), v.length = Fn);
    if (Pc() && Yn !== null && !ra && v !== null && (n.f & (xn | sa | mn)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Yn.length; k++)
        ru(
          Yn[k],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (fr++, s.deps !== null)
        for (let m = 0; m < a; m += 1)
          s.deps[m].rv = fr;
      if (t !== null)
        for (const m of t)
          m.rv = fr;
      Yn !== null && (r === null ? r = Yn : r.push(.../** @type {Source[]} */
      Yn));
    }
    return (n.f & Ja) !== 0 && (n.f ^= Ja), p;
  } catch (m) {
    return Cc(m);
  } finally {
    n.f ^= uo, Cn = t, Fn = a, Yn = r, Ft = s, _a = o, Ur(l), ra = i, mr = c;
  }
}
function uf(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Gu.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & xn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Cn === null || !io.call(Cn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Vn) !== 0 && (o.f ^= Vn, o.f &= ~br), o.v !== hn && zl(o), o.ac !== null && ya(() => {
      o.ac.abort(Rs), o.ac = null, rn(o, mn);
    }), Kd(o), Ss(o, 0);
  }
}
function Ss(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      uf(n, a[r]);
}
function Kr(n) {
  var t = n.f;
  if ((t & jn) === 0) {
    rn(n, pn);
    var a = Ot, r = ao;
    Ot = n, ao = (t & (Xn | ja)) === 0;
    try {
      (t & (Gn | kc)) !== 0 ? of(n) : Dl(n), Jc(n);
      var s = su(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = nu;
      var o;
    } finally {
      ao = r, Ot = a;
    }
  }
}
async function $a() {
  await Promise.resolve(), Vd();
}
function e(n) {
  var t = n.f, a = (t & xn) !== 0;
  if (Ft !== null && !ra) {
    var r = Ot !== null && (Ot.f & jn) !== 0;
    if (!r && (_a === null || !_a.has(n))) {
      var s = Ft.deps;
      if ((Ft.f & uo) !== 0)
        n.rv < fr && (n.rv = fr, Cn === null && s !== null && s[Fn] === n ? Fn++ : Cn === null ? Cn = [n] : Cn.push(n));
      else {
        Ft.deps ??= [], io.call(Ft.deps, n) || Ft.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Ft] : io.call(o, Ft) || o.push(Ft);
      }
    }
  }
  if (Ha && gr.has(n))
    return gr.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (Ha) {
      var i = l.v;
      return ((l.f & pn) === 0 && l.reactions !== null || lu(l)) && (i = Ol(l)), gr.set(l, i), i;
    }
    var c = (l.f & Vn) === 0 && !ra && Ft !== null && (ao || (Ft.f & Vn) !== 0), u = (l.f & wr) === 0;
    Os(l) && (c && (l.f |= Vn), Dc(l)), c && !u && (Fc(l), ou(l));
  }
  if (aa?.has(n))
    return aa.get(n);
  if ((n.f & Ja) !== 0)
    throw n.v;
  return n.v;
}
function ou(n) {
  if (n.f |= Vn, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & xn) !== 0 && (t.f & Vn) === 0 && (Fc(
        /** @type {Derived} */
        t
      ), ou(
        /** @type {Derived} */
        t
      ));
}
function lu(n) {
  if (n.v === hn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (gr.has(t) || (t.f & xn) !== 0 && lu(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function ln(n) {
  var t = ra;
  try {
    return ra = !0, n();
  } finally {
    ra = t;
  }
}
const df = ["touchstart", "touchmove"];
function ff(n) {
  return df.includes(n);
}
const gs = Symbol("events"), iu = /* @__PURE__ */ new Set(), hl = /* @__PURE__ */ new Set();
function cu(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || gl.call(t, o), !o.cancelBubble)
      return ya(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? na(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function vf(n, t, a, r = {}) {
  var s = cu(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Tt(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = cu(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && Cs(() => {
    t.removeEventListener(n, l, o);
  });
}
function V(n, t, a) {
  (t[gs] ??= {})[n] = a;
}
function Dt(n) {
  for (var t = 0; t < n.length; t++)
    iu.add(n[t]);
  for (var a of hl)
    a(n);
}
let fi = null;
function gl(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  fi = n;
  var l = 0, i = fi === n && n[gs];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[gs] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    Vu(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Ft, p = Ot;
    Zn(null), wa(null);
    try {
      for (var v, g = []; o !== null && o !== t; ) {
        try {
          var k = o[gs]?.[r];
          k != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && k.call(o, n);
        } catch (m) {
          v ? g.push(m) : v = m;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let m of g)
          queueMicrotask(() => {
            throw m;
          });
        throw v;
      }
    } finally {
      n[gs] = t, delete n.currentTarget, Zn(d), wa(p);
    }
  }
}
const hf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function gf(n) {
  return (
    /** @type {string} */
    hf?.createHTML(n) ?? n
  );
}
function uu(n) {
  var t = tf("template");
  return t.innerHTML = gf(n.replaceAll("<!>", "<!---->")), t.content;
}
function Gr(n, t) {
  var a = (
    /** @type {Effect} */
    Ot
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function T(n, t) {
  var a = (t & Tc) !== 0, r = (t & Ed) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = uu(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ za(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Kc ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ za(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Gr(i, c);
    } else
      Gr(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function pf(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & Tc) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        uu(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ za(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ za(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ za(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ za(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ za(u)
      ), p = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Gr(d, p);
    } else
      Gr(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Nn(n, t) {
  return /* @__PURE__ */ pf(n, t, "svg");
}
function $t(n = "") {
  {
    var t = Ia(n + "");
    return Gr(t, t), t;
  }
}
function On() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = Ia();
  return n.append(t, a), Gr(t, a), n;
}
function y(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let pl = !0;
function B(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[dl] ??= n.nodeValue) && (n[dl] = a, n.nodeValue = `${a}`);
}
function mf(n, t) {
  return bf(n, t);
}
const Gs = /* @__PURE__ */ new Map();
function bf(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  $d();
  var c = void 0, u = rf(() => {
    var d = a ?? t.appendChild(Ia());
    Bd(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        Pt({});
        var k = (
          /** @type {ComponentContext} */
          Sn
        );
        o && (k.c = o), s && (r.$$events = s), pl = l, c = n(g, r) || {}, pl = !0, zt();
      },
      i
    );
    var p = /* @__PURE__ */ new Set(), v = (g) => {
      for (var k = 0; k < g.length; k++) {
        var m = g[k];
        if (!p.has(m)) {
          p.add(m);
          var _ = ff(m);
          for (const z of [t, document]) {
            var x = Gs.get(z);
            x === void 0 && (x = /* @__PURE__ */ new Map(), Gs.set(z, x));
            var E = x.get(m);
            E === void 0 ? (z.addEventListener(m, gl, { passive: _ }), x.set(m, 1)) : x.set(m, E + 1);
          }
        }
      }
    };
    return v(To(iu)), hl.add(v), () => {
      for (var g of p)
        for (const _ of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            Gs.get(_)
          ), m = (
            /** @type {number} */
            k.get(g)
          );
          --m == 0 ? (_.removeEventListener(g, gl), k.delete(g), k.size === 0 && Gs.delete(_)) : k.set(g, m);
        }
      hl.delete(v), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return _f.set(c, u), c;
}
let _f = /* @__PURE__ */ new WeakMap();
class Po {
  /** @type {TemplateNode} */
  anchor;
  /** @type {Map<Batch, Key>} */
  #e = /* @__PURE__ */ new Map();
  /**
   * Map of keys to effects that are currently rendered in the DOM.
   * These effects are visible and actively part of the document tree.
   * Example:
   * ```
   * {#if condition}
   * 	foo
   * {:else}
   * 	bar
   * {/if}
   * ```
   * Can result in the entries `true->Effect` and `false->Effect`
   * @type {Map<Key, Effect>}
   */
  #n = /* @__PURE__ */ new Map();
  /**
   * Similar to #onscreen with respect to the keys, but contains branches that are not yet
   * in the DOM, because their insertion is deferred.
   * @type {Map<Key, Branch>}
   */
  #t = /* @__PURE__ */ new Map();
  /**
   * Keys of effects that are currently outroing
   * @type {Set<Key>}
   */
  #l = /* @__PURE__ */ new Set();
  /**
   * Whether to pause (i.e. outro) on change, or destroy immediately.
   * This is necessary for `<svelte:element>`
   */
  #r = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, a = !0) {
    this.anchor = t, this.#r = a;
  }
  /**
   * @param {Batch} batch
   */
  #o = (t) => {
    if (this.#e.has(t)) {
      var a = (
        /** @type {Key} */
        this.#e.get(t)
      ), r = this.#n.get(a);
      if (r)
        ho(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (ho(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (Ln(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Fl(l, u), u.append(Ia()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Ln(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), pr(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #a = (t) => {
    this.#e.delete(t);
    const a = Array.from(this.#e.values());
    for (const [r, s] of this.#t)
      a.includes(r) || (Ln(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, a) {
    var r = (
      /** @type {Batch} */
      Ct
    ), s = Xc();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = Ia();
        o.append(l), this.#t.set(t, {
          effect: Wn(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Wn(() => a(this.anchor))
        );
    if (this.#e.set(r, t), s) {
      for (const [i, c] of this.#n)
        i === t ? r.unskip_effect(c) : r.skip_effect(c);
      for (const [i, c] of this.#t)
        i === t ? r.unskip_effect(c.effect) : r.skip_effect(c.effect);
      r.oncommit(this.#o), r.ondiscard(this.#a);
    } else
      this.#o(r);
  }
}
function G(n, t, a = !1) {
  var r = new Po(n), s = a ? Ba : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Qr(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const wf = Symbol("NaN");
function Ms(n, t, a) {
  var r = new Po(n);
  Qr(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    wf), r.ensure(s, a);
  });
}
function ta(n, t) {
  return t;
}
function yf(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let p = t[i];
    pr(
      p,
      () => {
        if (o) {
          if (o.pending.delete(p), o.done.add(p), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            ml(n, To(o.done)), v.delete(o), v.size === 0 && (n.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var c = r.length === 0 && a !== null;
    if (c) {
      var u = (
        /** @type {Element} */
        a
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      ef(d), d.append(u), n.items.clear();
    }
    ml(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ml(n, t, a = !0) {
  var r;
  if (n.pending.size > 0) {
    r = /* @__PURE__ */ new Set();
    for (const l of n.pending.values())
      for (const i of l)
        r.add(
          /** @type {EachItem} */
          n.items.get(i).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var o = t[s];
    if (r?.has(o)) {
      o.f |= ba;
      const l = document.createDocumentFragment();
      Fl(o, l);
    } else
      Ln(t[s], a);
  }
}
var vi;
function wt(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & Ec) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(Ia());
  }
  var d = null, p = /* @__PURE__ */ Ps(() => {
    var z = a();
    return (
      /** @type {V[]} */
      Eo(z) ? z : z == null ? [] : To(z)
    );
  }), v, g = /* @__PURE__ */ new Map(), k = !0;
  function m(z) {
    (E.effect.f & jn) === 0 && (E.pending.delete(z), E.fallback = d, xf(E, v, l, t, r), d !== null && (v.length === 0 ? (d.f & ba) === 0 ? ho(d) : (d.f ^= ba, ps(d, null, l)) : pr(d, () => {
      d = null;
    })));
  }
  function _(z) {
    E.pending.delete(z);
  }
  var x = Qr(() => {
    v = /** @type {V[]} */
    e(p);
    for (var z = v.length, O = /* @__PURE__ */ new Set(), L = (
      /** @type {Batch} */
      Ct
    ), R = Xc(), P = 0; P < z; P += 1) {
      var N = v[P], I = r(N, P), S = k ? null : i.get(I);
      S ? (S.v && Wr(S.v, N), S.i && Wr(S.i, P), R && L.unskip_effect(S.e)) : (S = kf(
        i,
        k ? l : vi ??= Ia(),
        N,
        I,
        P,
        s,
        t,
        a
      ), k || (S.e.f |= ba), i.set(I, S)), O.add(I);
    }
    if (z === 0 && o && !d && (k ? d = Wn(() => o(l)) : (d = Wn(() => o(vi ??= Ia())), d.f |= ba)), z > O.size && sd(), !k)
      if (g.set(L, O), R) {
        for (const [D, q] of i)
          O.has(D) || L.skip_effect(q.e);
        L.oncommit(m), L.ondiscard(_);
      } else
        m(L);
    e(p);
  }), E = { effect: x, items: i, pending: g, outrogroups: null, fallback: d };
  k = !1;
}
function us(n) {
  for (; n !== null && (n.f & Xn) === 0; )
    n = n.next;
  return n;
}
function xf(n, t, a, r, s) {
  var o = (r & md) !== 0, l = t.length, i = n.items, c = us(n.effect.first), u, d = null, p, v = [], g = [], k, m, _, x;
  if (o)
    for (x = 0; x < l; x += 1)
      k = t[x], m = s(k, x), _ = /** @type {EachItem} */
      i.get(m).e, (_.f & ba) === 0 && (_.nodes?.a?.measure(), (p ??= /* @__PURE__ */ new Set()).add(_));
  for (x = 0; x < l; x += 1) {
    if (k = t[x], m = s(k, x), _ = /** @type {EachItem} */
    i.get(m).e, n.outrogroups !== null)
      for (const S of n.outrogroups)
        S.pending.delete(_), S.done.delete(_);
    if ((_.f & Rn) !== 0 && (ho(_), o && (_.nodes?.a?.unfix(), (p ??= /* @__PURE__ */ new Set()).delete(_))), (_.f & ba) !== 0)
      if (_.f ^= ba, _ === c)
        ps(_, null, a);
      else {
        var E = d ? d.next : c;
        _ === n.effect.last && (n.effect.last = _.prev), _.prev && (_.prev.next = _.next), _.next && (_.next.prev = _.prev), Ka(n, d, _), Ka(n, _, E), ps(_, E, a), d = _, v = [], g = [], c = us(d.next);
        continue;
      }
    if (_ !== c) {
      if (u !== void 0 && u.has(_)) {
        if (v.length < g.length) {
          var z = g[0], O;
          d = z.prev;
          var L = v[0], R = v[v.length - 1];
          for (O = 0; O < v.length; O += 1)
            ps(v[O], z, a);
          for (O = 0; O < g.length; O += 1)
            u.delete(g[O]);
          Ka(n, L.prev, R.next), Ka(n, d, L), Ka(n, R, z), c = z, d = R, x -= 1, v = [], g = [];
        } else
          u.delete(_), ps(_, c, a), Ka(n, _.prev, _.next), Ka(n, _, d === null ? n.effect.first : d.next), Ka(n, d, _), d = _;
        continue;
      }
      for (v = [], g = []; c !== null && c !== _; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = us(c.next);
      if (c === null)
        continue;
    }
    (_.f & ba) === 0 && v.push(_), d = _, c = us(_.next);
  }
  if (n.outrogroups !== null) {
    for (const S of n.outrogroups)
      S.pending.size === 0 && (ml(n, To(S.done)), n.outrogroups?.delete(S));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var P = [];
    if (u !== void 0)
      for (_ of u)
        (_.f & Rn) === 0 && P.push(_);
    for (; c !== null; )
      (c.f & Rn) === 0 && c !== n.fallback && P.push(c), c = us(c.next);
    var N = P.length;
    if (N > 0) {
      var I = (r & Ec) !== 0 && l === 0 ? a : null;
      if (o) {
        for (x = 0; x < N; x += 1)
          P[x].nodes?.a?.measure();
        for (x = 0; x < N; x += 1)
          P[x].nodes?.a?.fix();
      }
      yf(n, P, I);
    }
  }
  o && na(() => {
    if (p !== void 0)
      for (_ of p)
        _.nodes?.a?.apply();
  });
}
function kf(n, t, a, r, s, o, l, i) {
  var c = (l & gd) !== 0 ? (l & bd) === 0 ? /* @__PURE__ */ Zd(a, !1, !1) : _r(a) : null, u = (l & pd) !== 0 ? _r(s) : null;
  return {
    v: c,
    i: u,
    e: Wn(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function ps(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & ba) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ zs(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Ka(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function Ls(n, t, ...a) {
  var r = new Po(n);
  Qr(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, Ba);
}
function Sf(n, t, a) {
  var r = new Po(n);
  Qr(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, Ba);
}
const Mf = () => performance.now(), Ca = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Mf(),
  tasks: /* @__PURE__ */ new Set()
};
function du() {
  const n = Ca.now();
  Ca.tasks.forEach((t) => {
    t.c(n) || (Ca.tasks.delete(t), t.f());
  }), Ca.tasks.size !== 0 && Ca.tick(du);
}
function Ef(n) {
  let t;
  return Ca.tasks.size === 0 && Ca.tick(du), {
    promise: new Promise((a) => {
      Ca.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      Ca.tasks.delete(t);
    }
  };
}
function Vs(n, t) {
  ya(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function Tf(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function hi(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = Tf(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Af = (n) => n;
function Rf(n, t, a) {
  var r = (
    /** @type {Effect} */
    Ot
  ), s = (
    /** @type {EffectNodes} */
    r.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: n,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, a?.());
        i = go(
          this.element,
          u,
          void 0,
          1,
          () => {
          },
          () => {
            i?.abort(), i = void 0;
          }
        );
      }
    },
    fix() {
      if (!n.getAnimations().length) {
        var { position: u, width: d, height: p } = getComputedStyle(n);
        if (u !== "absolute" && u !== "fixed") {
          var v = (
            /** @type {HTMLElement | SVGElement} */
            n.style
          );
          c = {
            position: v.position,
            width: v.width,
            height: v.height,
            transform: v.transform
          }, v.position = "absolute", v.width = d, v.height = p;
          var g = n.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var k = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            v.transform = v.transform ? `${v.transform} ${k}` : k;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          n.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = n;
}
function oa(n, t, a, r) {
  var s = (n & kd) !== 0, o = (n & Sd) !== 0, l = s && o, i = (n & Md) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, p = t.style.overflow, v, g;
  function k() {
    return ya(() => u ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var m = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || v?.abort(), v = go(
        t,
        k(),
        g,
        1,
        () => {
          Vs(t, "introstart");
        },
        () => {
          Vs(t, "introend"), v?.abort(), v = u = void 0, t.style.overflow = p;
        }
      );
    },
    out(z) {
      if (!o) {
        z?.(), u = void 0;
        return;
      }
      t.inert = !0, g = go(
        t,
        k(),
        v,
        0,
        () => {
          Vs(t, "outrostart");
        },
        () => {
          Vs(t, "outroend"), z?.();
        }
      );
    },
    stop: () => {
      v?.abort(), g?.abort();
    }
  }, _ = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Ot
  );
  if ((_.nodes.t ??= []).push(m), s && pl) {
    var x = i;
    if (!x) {
      for (var E = (
        /** @type {Effect | null} */
        _.parent
      ); E && (E.f & Ba) !== 0; )
        for (; (E = E.parent) && (E.f & Gn) === 0; )
          ;
      x = !E || (E.f & wr) !== 0;
    }
    x && Jr(() => {
      ln(() => m.in());
    });
  }
}
function go(n, t, a, r, s, o) {
  var l = r === 1;
  if (Ju(t)) {
    var i, c = !1;
    return na(() => {
      if (!c) {
        var x = t({ direction: l ? "in" : "out" });
        i = go(n, x, a, r, s, o);
      }
    }), {
      abort: () => {
        c = !0, i?.abort();
      },
      deactivate: () => i.deactivate(),
      reset: () => i.reset(),
      t: () => i.t()
    };
  }
  if (a?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: jt,
      deactivate: jt,
      reset: jt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: p, easing: v = Af } = t;
  var g = [];
  if (l && a === void 0 && (p && p(0, 1), d)) {
    var k = hi(d(0, 1));
    g.push(k, k);
  }
  var m = () => 1 - r, _ = n.animate(g, { duration: u, fill: "forwards" });
  return _.onfinish = () => {
    _.cancel(), s();
    var x = a?.t() ?? 1 - r;
    a?.abort();
    var E = r - x, z = (
      /** @type {number} */
      t.duration * Math.abs(E)
    ), O = [];
    if (z > 0) {
      var L = !1;
      if (d)
        for (var R = Math.ceil(z / 16.666666666666668), P = 0; P <= R; P += 1) {
          var N = x + E * v(P / R), I = hi(d(N, 1 - N));
          O.push(I), L ||= I.overflow === "hidden";
        }
      L && (n.style.overflow = "hidden"), m = () => {
        var S = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          _.currentTime
        );
        return x + E * v(S / z);
      }, p && Ef(() => {
        if (_.playState !== "running") return !1;
        var S = m();
        return p(S, 1 - S), !0;
      });
    }
    _ = n.animate(O, { duration: z, fill: "forwards" }), _.onfinish = () => {
      m = () => r, p?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      _ && (_.cancel(), _.effect = null, _.onfinish = jt);
    },
    deactivate: () => {
      o = jt;
    },
    reset: () => {
      r === 0 && p?.(1, 0);
    },
    t: () => m()
  };
}
function un(n, t, a) {
  Jr(() => {
    var r = ln(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function fu(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = fu(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function Pf() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = fu(n)) && (r && (r += " "), r += t);
  return r;
}
function zo(n) {
  return typeof n == "object" ? Pf(n) : n ?? "";
}
const gi = [...` 	
\r\f \v\uFEFF`];
function zf(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || gi.includes(r[l - 1])) && (i === r.length || gi.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function pi(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function Cf(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += pi(r)), s && (a += pi(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ze(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[cl]
  );
  if (l !== a || l === void 0) {
    var i = zf(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[cl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function Yo(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function qt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[ul]
  );
  if (s !== t) {
    var o = Cf(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[ul] = t;
  } else r && (Array.isArray(r) ? (Yo(n, a?.[0], r[0]), Yo(n, a?.[1], r[1], "important")) : Yo(n, a, r));
  return r;
}
function ms(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!Eo(t))
      return Rd();
    for (var r of n.options)
      r.selected = t.includes(mi(r));
    return;
  }
  for (r of n.options) {
    var s = mi(r);
    if (Qd(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function Xs(n) {
  var t = new MutationObserver(() => {
    "__value" in n && ms(n, n.__value);
  });
  t.observe(n, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), Cs(() => {
    t.disconnect();
  });
}
function mi(n) {
  return "__value" in n ? n.__value : n.value;
}
const Of = Symbol("is custom element"), Lf = Symbol("is html"), Nf = ad ? "progress" : "PROGRESS";
function Oa(n, t) {
  var a = jl(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== Nf) || (n.value = t ?? "");
}
function If(n, t) {
  var a = jl(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ue(n, t, a, r) {
  var s = jl(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[nd] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && Df(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function jl(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[Sc] ??= {
      [Of]: n.nodeName.includes("-"),
      [Lf]: n.namespaceURI === Td
    }
  );
}
var bi = /* @__PURE__ */ new Map();
function Df(n) {
  var t = n.getAttribute("is") || n.nodeName, a = bi.get(t);
  if (a) return a;
  bi.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = Xu(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = Rl(s);
  }
  return a;
}
function Es(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Fd(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = Uo(n) ? Wo(o) : o, a(o), Ct !== null && r.add(Ct), await $a(), o !== (o = t())) {
      var l = n.selectionStart, i = n.selectionEnd, c = n.value.length;
      if (n.value = o ?? "", i !== null) {
        var u = n.value.length;
        l === i && i === c && u > c ? (n.selectionStart = u, n.selectionEnd = u) : (n.selectionStart = l, n.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  ln(t) == null && n.value && (a(Uo(n) ? Wo(n.value) : n.value), Ct !== null && r.add(Ct)), Ro(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Ct
      );
      if (r.has(o))
        return;
    }
    Uo(n) && s === Wo(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function Uo(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function Wo(n) {
  return n === "" ? null : +n;
}
class Bl {
  /** */
  #e = /* @__PURE__ */ new WeakMap();
  /** @type {ResizeObserver | undefined} */
  #n;
  /** @type {ResizeObserverOptions} */
  #t;
  /** @static */
  static entries = /* @__PURE__ */ new WeakMap();
  /** @param {ResizeObserverOptions} options */
  constructor(t) {
    this.#t = t;
  }
  /**
   * @param {Element} element
   * @param {(entry: ResizeObserverEntry) => any} listener
   */
  observe(t, a) {
    var r = this.#e.get(t) || /* @__PURE__ */ new Set();
    return r.add(a), this.#e.set(t, r), this.#l().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(a), s.size === 0 && (this.#e.delete(t), this.#n.unobserve(t));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var a of t) {
          Bl.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var Ff = /* @__PURE__ */ new Bl({
  box: "border-box"
});
function er(n, t, a) {
  var r = Ff.observe(n, () => a(n[t]));
  Jr(() => (ln(() => a(n[t])), r));
}
function Ko(n, t) {
  return n === t || n?.[hr] === t;
}
function Mn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Sn.r
  ), o = (
    /** @type {Effect} */
    Ot
  );
  return Jr(() => {
    var l, i;
    return Ro(() => {
      l = i, i = [], ln(() => {
        Ko(a(...i), n) || (t(n, ...i), l && Ko(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & il; )
        c = c.parent;
      const u = () => {
        i && Ko(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function jf(n, t, a = t) {
  var r = n === "x", s = () => ya(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Ro(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Jr(s), Cs(() => {
    removeEventListener("scroll", s);
  });
}
function vu(n, t) {
  Dd(window, ["resize"], () => ya(() => t(window[n])));
}
function ne(n, t, a, r) {
  var s = !0, o = (a & yd) !== 0, l = (a & xd) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ ks(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? ln(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let p;
  if (o) {
    var v = hr in n || td in n;
    p = Fr(n, t)?.set ?? (v && t in n ? (O) => n[t] = O : void 0);
  }
  var g, k = !1;
  o ? [g, k] = Nd(() => (
    /** @type {V} */
    n[t]
  )) : g = /** @type {V} */
  n[t], g === void 0 && r !== void 0 && (g = d(), p && (ud(), p(g)));
  var m;
  if (m = () => {
    var O = (
      /** @type {V} */
      n[t]
    );
    return O === void 0 ? d() : (c = !0, O);
  }, (a & wd) === 0)
    return m;
  if (p) {
    var _ = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, L) {
        return arguments.length > 0 ? ((!L || _ || k) && p(L ? m() : O), O) : m();
      })
    );
  }
  var x = !1, E = ((a & _d) !== 0 ? ks : Ps)(() => (x = !1, m()));
  o && e(E);
  var z = (
    /** @type {Effect} */
    Ot
  );
  return (
    /** @type {() => V} */
    (function(O, L) {
      if (arguments.length > 0) {
        const R = L ? e(E) : o ? Nt(O) : O;
        return w(E, R), x = !0, i !== void 0 && (i = R), O;
      }
      return Ha && x || (z.f & jn) !== 0 ? E.v : e(E);
    })
  );
}
function bn(n) {
  Sn === null && Mc(), It(() => {
    const t = ln(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Bf(n) {
  Sn === null && Mc(), bn(() => () => ln(n));
}
const Hf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Hf);
const ro = [768, 1536], qf = 0.9, gn = globalThis.document?.documentElement.dataset.hosted !== void 0, _i = globalThis.document?.documentElement.dataset.hosted === "out", hu = /* @__PURE__ */ new Set();
function Yf(n = []) {
  for (const t of n) hu.add(t);
}
const Hl = (n, t) => `/${n}/${t}.webp${hu.has(t) ? "?hidden" : ""}`, Ir = (n, t = gn) => t ? `/p/384/${n}` : Hl("t", n), wi = (n, t = gn) => t ? `/p/160/${n}` : Hl("t", n), ir = (n) => ro.find((t) => n * qf <= t) ?? ro[ro.length - 1], po = (n, t = 1 / 0, a = gn) => a ? `/p/${ir(t)}/${n}` : Hl(ir(t) === ro[0] ? "m" : "d", n);
function Uf(n) {
  const t = new URLSearchParams();
  for (const [r, s] of Object.entries(n))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) t.append(r, String(o));
      else
        t.set(r, String(s));
  const a = t.toString();
  return a ? "?" + a : "";
}
async function Dn(n, t = {}) {
  const a = await fetch(n + Uf(t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Yf(r.hidden), r;
}
async function ma(n, t) {
  const a = await fetch(n, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (a.status === 204) return null;
  a.status === 401 && location.replace("/login");
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${n} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function yi(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Ut = {
  // --- reads
  photos: (n) => Dn("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => Dn("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => Dn("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => Dn("/api/triage/counts", { ...yi(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => Dn("/api/triage/files"),
  screen: (n, t = {}) => Dn("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => Dn("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => Dn("/api/triage/page", { ...yi(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => Dn("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => ma("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => ma("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => ma("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => ma("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => Dn("/api/people"),
  faces: (n) => Dn("/api/people/faces", n),
  name: (n) => ma("/api/people", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => Dn("/api/out", n),
  hide: (n, t) => ma("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => ma("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => ma("/api/take-out", { photos: n, out: t }),
  // The hosted site's. Its answer has the browser drop every picture it kept.
  signOut: async () => {
    const n = document.documentElement;
    n.classList.add("leaving");
    try {
      const t = await fetch("/logout", { method: "POST" });
      if (!t.ok) throw new Error(`/logout ${t.status}`);
      location.replace("/login");
    } catch (t) {
      throw n.classList.remove("leaving"), t;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => ma("/api/reveal", { id: n }),
  revealOrigin: (n) => ma("/api/reveal", { origin: n }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const n = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), t = await n.json().catch(() => ({}));
    if (n.status !== 202 && n.status !== 409)
      throw new Error(`/api/triage/rebuild ${n.status}`);
    return t;
  },
  rebuildStatus: () => Dn("/api/triage/rebuild")
};
function Wf() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function gu(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const xi = ["B", "KB", "MB", "GB", "TB"];
function Bn(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < xi.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${xi[a]}`;
}
function mt(n) {
  return (Number(n) || 0).toLocaleString();
}
const [Kf, Gf] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function Da(n, t = "long") {
  return (t === "long" ? Kf : Gf).format(Co(n));
}
const Vf = new Intl.DateTimeFormat(void 0, { month: "long" }), ql = new Intl.DateTimeFormat(void 0, { month: "short" }), Xf = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), pu = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Co(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function Zf(n) {
  return n ? { name: ql.format(Co(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function Jf(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = Co(n);
  return {
    month: ql.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: pu.format(a)
  };
}
function Qf(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = Co(n), s = n.slice(0, 4), o = Xf.format(r), l = pu.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Vf : ql).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Yl = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], mu = "photos.days";
function $f() {
  const n = localStorage.getItem(mu);
  return Yl.some(({ value: t }) => t === n) ? n : "above";
}
function ev(n) {
  return localStorage.setItem(mu, n), n;
}
async function Aa(n, t) {
  let a;
  try {
    a = await fetch(`/api/import${n}`, t === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(t)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const r = await a.json().catch(() => ({}));
  if (!a.ok) throw new Error(r.error ?? `Something went wrong (${a.status}).`);
  return r;
}
const ki = 2e3, Un = {
  status: () => Aa(""),
  drives: () => Aa("/drives"),
  shots: () => Aa("/shots"),
  pick: () => Aa("/pick", {}),
  scan: (n) => Aa("/scan", n === void 0 ? {} : { source: n }),
  add: () => Aa("/add", {}),
  stop: () => Aa("/stop", {}),
  drop: () => Aa("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += ki)
      await Aa("/choose", { [n]: t.slice(a, a + ki) });
  }
}, bl = (n) => `/api/import/t/${n.s}.webp`, tv = (n) => `/api/import/p/${n.s}.webp`, nv = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, mo = (n) => nv[n.hint], bu = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", _l = (n) => n ? Da(n) : "No reliable date";
function av(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function Oo(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const wl = (n, t, a = t + "s") => `${mt(n)} ${n === 1 ? t : a}`, yl = (n, t) => [n && wl(n, "photo"), t && wl(t, "video")].filter(Boolean).join(" and "), xl = "http://www.w3.org/2000/svg", cr = {
  refThickness: 20,
  refFactor: 1.4,
  refDispersion: 7,
  refFresnelRange: 30,
  refFresnelHardness: 20,
  refFresnelFactor: 20,
  glareRange: 30,
  glareHardness: 20,
  glareFactor: 90,
  glareConvergence: 50,
  glareOppositeFactor: 80,
  glareAngle: -45,
  blurRadius: 1,
  blurEdge: !0,
  tint: { r: 255, g: 255, b: 255, a: 0 },
  tintLight: { r: 255, g: 255, b: 255, a: 0 },
  shadowExpand: 25,
  shadowFactor: 15,
  shadowX: 0,
  shadowY: -10,
  shapeRadius: 80,
  shapeRoundness: 5
}, La = {
  ...cr,
  refFactor: 2,
  refFresnelRange: 0,
  glareRange: 14,
  glareHardness: 0,
  glareFactor: 120,
  glareConvergence: 100,
  blurRadius: 2,
  tintLight: { r: 255, g: 255, b: 255, a: 0.13 },
  sheet: { r: 22, g: 22, b: 26, a: 0.42 },
  sheetLight: { r: 255, g: 255, b: 255, a: 0.6 },
  shadowFactor: 50,
  shapeRoundness: 2,
  saturation: 130,
  control: { r: 255, g: 255, b: 255, a: 0.08 },
  controlLight: { r: 255, g: 255, b: 255, a: 0.81 },
  ink: { r: 237, g: 238, b: 242, a: 1 },
  inkLight: { r: 28, g: 28, b: 28, a: 1 },
  tally: { r: 16, g: 16, b: 21, a: 0.32 },
  tallyLight: { r: 255, g: 255, b: 255, a: 0.82 },
  tallyInk: { r: 237, g: 238, b: 242, a: 1 },
  tallyInkLight: { r: 28, g: 28, b: 28, a: 1 },
  tallyHeight: 44,
  headerTop: 14,
  headerSide: 650,
  pageTop: 14
}, rv = [
  { dark: "tint", light: "tintLight", base: cr },
  { dark: "sheet", light: "sheetLight", base: La },
  { dark: "control", light: "controlLight", base: La },
  { dark: "ink", light: "inkLight", base: La },
  { dark: "tally", light: "tallyLight", base: La },
  { dark: "tallyInk", light: "tallyInkLight", base: La }
], kl = /* @__PURE__ */ new Set();
let Kn = { ...La };
function sv() {
  return Kn;
}
function Go(n) {
  Kn = iv(n), Ul();
  for (const t of kl) t(Kn);
  return Kn;
}
function ov(n) {
  return kl.add(n), () => kl.delete(n);
}
function bs(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function lv(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: yn(bs(n.r, t.r), 0, 255),
    g: yn(bs(n.g, t.g), 0, 255),
    b: yn(bs(n.b, t.b), 0, 255),
    a: yn(bs(n.a, t.a), 0, 1)
  };
}
function iv(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(La))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = lv(t[r], s) : a[r] = bs(t[r], s);
  return a;
}
function qn({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${an(r, 3)})`;
}
function an(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function Si(n, t) {
  const a = 0.4 + yn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - yn(t, 0, 100) / 100) };
}
function Mi(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? yn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return yn(o ** (0.1 + yn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const cv = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function uv(n, t, a) {
  const r = yn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const k = g / u * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const p = [], v = (g, k, m, _) => {
    let x = Math.atan2(g, -k);
    x < 0 && (x += Math.PI * 2);
    let E = Math.atan2(_, m);
    E < 0 && (E += Math.PI * 2);
    const z = an(Mi(E, a), 3);
    p.push(`rgba(255, 255, 255, ${z}) ${an(x / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [g, k, m] of cv)
    for (let _ = 0; _ <= u; _++) {
      const [x, E] = d[m ? u - _ : _];
      v(g * (i + x), k * (c + E), g * x ** (r - 1), -k * E ** (r - 1));
    }
  return p.push(`rgba(255, 255, 255, ${an(Mi(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${p.join(", ")})`;
}
function Ul() {
  const n = Kn, t = document.documentElement.style, a = Si(n.refFresnelRange, n.refFresnelHardness), r = Si(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${an(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${an(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", qn(n.tint)), t.setProperty("--glass-tint-light", qn(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", qn(n.sheet)), t.setProperty("--glass-tint-sheet-light", qn(n.sheetLight)), t.setProperty("--glass-ctl-dark", qn(n.control)), t.setProperty("--glass-ctl-light", qn(n.controlLight)), t.setProperty("--glass-text-dark", qn(n.ink)), t.setProperty("--glass-text-light", qn(n.inkLight)), t.setProperty("--glass-tint-tally-dark", qn(n.tally)), t.setProperty("--glass-tint-tally-light", qn(n.tallyLight)), t.setProperty("--glass-text-tally-dark", qn(n.tallyInk)), t.setProperty("--glass-text-tally-light", qn(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${an(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${an(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${an(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${an(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${an(n.shadowX)}px ${an(-n.shadowY)}px ${an(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(an(yn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${an(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(an(Math.log2(yn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${an(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${an(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${an(yn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${an(r.width)}px`), t.setProperty("--glass-glare-blur", `${an(r.blur)}px`);
}
function yn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function dv(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const fv = 0.75;
function vv(n, t, a) {
  const r = n / 2, s = t / 2, o = yn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (v, g) => dv(v - r, g - s, r, s, l, o), d = 256, p = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const g = 1 - v / d, k = Math.asin(yn(g * g, 0, 1)), m = Math.asin(yn(Math.sin(k) / c, 0, 1));
    p[v] = Math.tan(k - m) * i;
  }
  return (v, g) => {
    const k = Math.max(-u(v, g), fv);
    if (k >= i) return null;
    const m = p[Math.round(k / i * d)];
    if (m === 0) return null;
    const _ = 0.75, x = u(v + _, g) - u(v - _, g), E = u(v, g + _) - u(v, g - _), z = Math.hypot(x, E);
    if (z === 0) return null;
    const O = -m / z;
    return { dx: x * O, dy: E * O };
  };
}
function hv(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, p = new Float32Array(d), v = new Float32Array(d);
  let g = 0;
  for (let m = 0; m < o; m++)
    for (let _ = 0; _ < s; _++) {
      const x = r((_ + 0.5) / a, (m + 0.5) / a);
      if (!x) continue;
      const E = m * s + _;
      p[E] = x.dx, v[E] = x.dy;
      const z = Math.hypot(x.dx, x.dy);
      z > g && (g = z);
    }
  const k = g > 0 ? 127 / g : 0;
  for (let m = 0; m < d; m++) {
    const _ = m * 4;
    u[_] = 128 + yn(Math.round(p[m] * k), -127, 127), u[_ + 1] = 128 + yn(Math.round(v[m] * k), -127, 127), u[_ + 2] = 128, u[_ + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const Vo = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Xo(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${an(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const gv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Pr = null, pv = 0;
function mv() {
  if (Pr) return Pr;
  const n = document.createElementNS(xl, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), Pr = document.createElementNS(xl, "defs"), n.appendChild(Pr), document.body.appendChild(n), Pr.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${gv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Pr;
}
function dn(n) {
  const t = `glass-refract-${++pv}`, a = document.createElementNS(xl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), mv().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const p = matchMedia("(pointer: coarse)").matches;
  function v() {
    n.style.setProperty("--glass-pre", Kn.blurEdge ? "" : d), n.style.setProperty("--glass-post", Kn.blurEdge ? d : "");
  }
  function g() {
    const L = getComputedStyle(n), R = L.borderTopLeftRadius, P = Number.parseFloat(L.getPropertyValue("--glass-roundness"));
    return {
      ...Kn,
      shapeRadius: R.endsWith("px") ? Number.parseFloat(R) : Kn.shapeRadius,
      shapeRoundness: P ? 2 ** P : Kn.shapeRoundness
    };
  }
  function k() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", uv(r, s, g()));
  }
  function m() {
    if (r < 2 || s < 2) return;
    const L = g(), R = hv(r, s, o, vv(r, s, L)), P = L.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${R.url}" result="map"/>` + Xo(R.scale * (1 + P), Vo[0], "r") + Xo(R.scale, Vo[1], "g") + Xo(R.scale * (1 - P), Vo[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, v();
    const N = getComputedStyle(n).backdropFilter.includes("url(");
    N || (d = "", v()), n.classList.toggle("bends", N), u = c.map((I) => Kn[I]).join(" ");
  }
  function _() {
    p || i || (i = requestAnimationFrame(() => {
      i = 0, m();
    }));
  }
  const x = new ResizeObserver(([L]) => {
    const R = L.borderBoxSize?.[0], P = R ? { w: Math.round(R.inlineSize), h: Math.round(R.blockSize) } : { w: Math.round(L.contentRect.width), h: Math.round(L.contentRect.height) };
    P.w === r && P.h === s || (r = P.w, s = P.h, k(), _());
  });
  x.observe(n);
  let E = null;
  function z() {
    E?.removeEventListener("change", z), o = devicePixelRatio, E = matchMedia(`(resolution: ${o}dppx)`), E.addEventListener("change", z), _();
  }
  z();
  const O = ov(() => {
    k(), c.map((L) => Kn[L]).join(" ") !== u ? _() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), O(), x.disconnect(), E.removeEventListener("change", z), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
var bv = /* @__PURE__ */ T('<h2 class="svelte-6fjrsh"> </h2>'), _v = /* @__PURE__ */ T("<section><!> <!></section>");
function Wl(n, t) {
  let a = ne(t, "title", 3, ""), r = ne(t, "middle", 3, !1);
  var s = _v();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = bv(), p = f(d);
      j(() => B(p, a())), y(u, d);
    };
    G(l, (u) => {
      a() && u(i);
    });
  }
  var c = h(l, 2);
  Ls(c, () => t.children), un(s, (u) => dn?.(u)), j(() => o = Ze(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(n, s);
}
var wv = /* @__PURE__ */ T('<span class="where svelte-7wjaef"> </span>'), yv = /* @__PURE__ */ Nn('<path d="m15 25 6.5 6.5L34 18"></path>'), xv = /* @__PURE__ */ Nn('<path d="M24 14v13M24 33.5v.1"></path>'), kv = /* @__PURE__ */ T(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Sv = /* @__PURE__ */ T(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Mv = /* @__PURE__ */ T('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Ev = /* @__PURE__ */ T('<li class="dim svelte-7wjaef"> </li>'), Tv = /* @__PURE__ */ T('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Av = /* @__PURE__ */ T('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Rv = /* @__PURE__ */ T('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Pv(n, t) {
  Pt(t, !0);
  const a = (i) => {
    var c = wv(), u = f(c);
    j(
      (d) => {
        ue(c, "title", t.batch.source), B(u, d);
      },
      [() => Oo(t.batch.source)]
    ), y(i, c);
  }, r = /* @__PURE__ */ U(() => t.batch.summary), s = /* @__PURE__ */ U(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ U(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ U(() => [
    [
      "Added",
      yl(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && Bn(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && mt(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && mt(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && mt(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && mt(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && mt(e(s))
    ]
  ].filter((i) => i[1]));
  Wl(n, {
    middle: !0,
    children: (i, c) => {
      var u = Rv(), d = Je(u);
      let p;
      var v = h(f(d));
      {
        var g = (N) => {
          var I = yv();
          y(N, I);
        }, k = (N) => {
          var I = xv();
          y(N, I);
        };
        G(v, (N) => {
          e(r).complete ? N(g) : N(k, -1);
        });
      }
      var m = h(d, 2);
      {
        var _ = (N) => {
          var I = kv(), S = h(Je(I), 2), D = h(f(S));
          a(D), y(N, I);
        }, x = (N) => {
          var I = Sv(), S = h(Je(I), 2), D = f(S);
          a(D), y(N, I);
        }, E = (N) => {
          var I = Tv(), S = h(Je(I), 2), D = f(S), q = h(D);
          a(q);
          var K = h(q), F = h(S, 2), le = f(F);
          wt(le, 17, () => e(r).problems, (oe) => oe.name + oe.why, (oe, _e) => {
            var W = Mv(), se = f(W), ae = f(se), J = h(se, 2), ke = f(J);
            j(() => {
              B(ae, e(_e).name), B(ke, e(_e).why);
            }), y(oe, W);
          });
          var ve = h(le, 2);
          {
            var ge = (oe) => {
              var _e = Ev(), W = f(_e);
              j((se) => B(W, `and ${se ?? ""} more`), [
                () => mt(e(r).problem_count - e(r).problems.length)
              ]), y(oe, _e);
            };
            G(ve, (oe) => {
              e(r).problem_count > e(r).problems.length && oe(ge);
            });
          }
          j(
            (oe) => {
              B(D, `${oe ?? ""} in `), B(K, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => wl(e(r).problem_count, "file")]
          ), y(N, I);
        };
        G(m, (N) => {
          e(r).complete ? N(_) : e(r).checked ? N(E, -1) : N(x, 1);
        });
      }
      var z = h(m, 2);
      wt(z, 21, () => e(l), ([N, I]) => N, (N, I) => {
        var S = /* @__PURE__ */ U(() => vr(e(I), 2));
        let D = () => e(S)[0], q = () => e(S)[1];
        var K = Av(), F = f(K), le = f(F), ve = h(F), ge = f(ve);
        j(() => {
          B(le, D()), B(ge, q());
        }), y(N, K);
      });
      var O = h(z, 2), L = f(O), R = h(L, 2), P = f(R);
      j(() => {
        p = Ze(d, 0, "mark svelte-7wjaef", null, p, { bad: !e(r).complete }), B(P, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), V("click", L, function(...N) {
        t.onread?.apply(this, N);
      }), V("click", R, () => {
        t.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), zt();
}
Dt(["click"]);
const zv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function Kl(n) {
  const t = (
    /** @type {HTMLElement} */
    n.target
  ), a = (
    /** @type {HTMLElement} */
    n.currentTarget
  );
  if (t instanceof HTMLInputElement && n.key !== "ArrowDown") return;
  const s = t.closest("[data-col]") ?? a.querySelector("[data-col]");
  if (!s) return;
  const o = ds(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = zv[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = ds(d)[ds(d).indexOf(t) + u];
    else if (d) {
      const p = ds(d);
      i = o[o.indexOf(u > 0 ? p[p.length - 1] : p[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const p = [...a.querySelectorAll("[data-col]")], v = p[p.indexOf(s) + u], g = v ? ds(v) : [];
      i = g.find((k) => k.dataset.current === "true") ?? g[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function ds(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function bo(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function _o(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var Cv = /* @__PURE__ */ T('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Ov = /* @__PURE__ */ T('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Gl(n, t) {
  Pt(t, !0);
  let a = ne(t, "items", 19, () => []), r = ne(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ ee(null), o = /* @__PURE__ */ ee(0), l = /* @__PURE__ */ ee(0);
  It(() => {
    w(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), w(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), bn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  });
  function i(d) {
    r()(), d.run();
  }
  var c = Ov();
  Tt("pointerdown", en, (d) => e(s) && !e(s).contains(d.target) && r()()), Tt("scroll", en, () => r()()), Tt("blur", en, () => r()()), Tt("keydown", en, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  wt(c, 21, a, (d) => d.label, (d, p) => {
    var v = Cv(), g = f(v), k = f(g);
    j(() => B(k, e(p).label)), V("click", v, () => i(e(p))), y(d, v);
  }), Mn(c, (d) => w(s, d), () => e(s)), un(c, (d) => dn?.(d)), j(() => u = qt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), V("keydown", c, function(...d) {
    Kl?.apply(this, d);
  }), V("contextmenu", c, (d) => d.preventDefault()), oa(1, c, () => bo, () => ({ duration: 140 })), oa(2, c, () => bo, () => ({ duration: 90 })), y(n, c), zt();
}
Dt(["keydown", "contextmenu", "click"]);
var Lv = /* @__PURE__ */ T('<button class="menu svelte-boz1c"> </button>'), Nv = /* @__PURE__ */ T('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Zo(n, t) {
  Pt(t, !0);
  let a = ne(t, "no", 3, "Keep reviewing"), r = ne(t, "lasting", 3, !1), s = /* @__PURE__ */ ee(void 0);
  It(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Nv(), l = f(o), i = f(l), c = f(i), u = h(i, 2);
  Ls(u, () => t.children);
  var d = h(u, 2), p = f(d);
  {
    var v = (_) => {
      var x = Lv(), E = f(x);
      j(() => B(E, a())), V("click", x, function(...z) {
        t.onno?.apply(this, z);
      }), y(_, x);
    };
    G(p, (_) => {
      a() && _(v);
    });
  }
  var g = h(p, 2);
  let k;
  var m = f(g);
  un(o, (_) => dn?.(_)), Mn(o, (_) => w(s, _), () => e(s)), j(() => {
    ue(o, "aria-label", t.title), B(c, t.title), k = Ze(g, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), B(m, t.yes);
  }), Tt("cancel", o, (_) => {
    _.preventDefault(), t.onno();
  }), V("click", o, (_) => _.target === e(s) && t.onno()), V("keydown", o, (_) => _.stopPropagation()), V("click", g, function(..._) {
    t.onyes?.apply(this, _);
  }), y(n, o), zt();
}
Dt(["click", "keydown"]);
const sr = 236, Iv = 300, Dr = 6, so = 8, Sl = 12, Dv = 42, Ei = 58, _u = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function wu(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: bu(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Fv(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = Ti(a, s, r, t)), s = [];
  }, l = wu(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((p) => p.index ?? []));
    a.push({ day: i, top: r, height: Ei, indices: u }), r += Ei;
    for (const d of c) {
      const p = { unit: d, items: d.items, first: !0, last: !0 };
      if (or([p], t) < sr * 0.8) {
        o();
        const k = [[]];
        for (const _ of d.items)
          or([{ unit: d, items: k.at(-1) }], t) <= sr && k.push([]), k.at(-1).push(_);
        const m = or([{ unit: d, items: k[0] }], t);
        k.forEach((_, x) => {
          const E = x === k.length - 1;
          r = Ti(a, [{ unit: d, items: _, first: !x, last: E }], r, t, m);
        });
        continue;
      }
      const v = or(s, t), g = or([...s, p], t);
      s.length && g < sr && sr / g > v / sr && o(), s.push(p), or(s, t) <= sr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Br = (n) => n.unit.items.length > 1;
function yu(n, t) {
  return Br(n) || Br(t) ? Sl : Dr;
}
function or(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Dr * (s.items.length - 1) + (Br(s) ? so * 2 : 0), o && (a -= yu(n[o - 1], s));
    for (const l of s.items) r += _u(l);
  }), r ? a / r : 1 / 0;
}
function Ti(n, t, a, r, s = 0) {
  const o = or(t, r), l = s ? Math.min(o, s) : o <= Iv ? o : sr, i = Math.round(l), c = t.some(Br), { first: u, last: d } = t[0], p = c && u ? Dv : 0, v = d ? so : Dr;
  c && n.at(-1)?.panels?.length === 0 && (a += Sl - Dr);
  const g = [], k = [];
  let m = 0;
  t.forEach((x, E) => {
    E && (m += yu(t[E - 1], x));
    const z = Math.round(m);
    if (Br(x) && (m += so), x.items.forEach((O, L) => {
      L && (m += Dr);
      const R = Math.round(m);
      m += _u(O) * l, g.push({ index: O.index, twin: O.twin, x: R, y: p, w: Math.round(m) - R, h: i });
    }), Br(x)) {
      m += so;
      const { g: O, size: L } = x.unit, R = s ? r : Math.round(m) - z;
      k.push({ g: O, size: L, x: z, w: R, h: p + i + v, label: u, last: d });
    }
  });
  const _ = p + i + (c ? v : 0);
  return n.push({ top: a, height: _, tiles: g, panels: k }), a + _ + (c ? d ? Sl : 0 : Dr);
}
function jv(n, t, a) {
  const r = n.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = r.findIndex((c) => c.some((u) => u.index === t));
  if (s < 0) return r[0]?.[0].index ?? null;
  if (a === "ArrowLeft" || a === "ArrowRight") {
    const c = r.flat(), u = c.findIndex((d) => d.index === t) + (a === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? t;
  }
  const o = r[s + (a === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = r[s].find((c) => c.index === t), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function Bv(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function Jo(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const oo = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function xu(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const Hv = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Ai(n, t, a, r = xu(t)) {
  const s = t.filter((l) => oo[n].has(l, r, a)), o = wu(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function qv(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Vl(n) {
  try {
    const t = Uint8Array.from(atob(n), (q) => q.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, p = r >> 15, v = Math.max(3, p ? c ? 5 : 7 : r & 7), g = Math.max(3, p ? r & 7 : c ? 5 : 7);
    let k = c ? 6 : 5, m = 0;
    const _ = (q, K, F) => {
      const le = [];
      for (let ve = 0; ve < K; ve++)
        for (let ge = ve ? 0 : 1; ge * K < q * (K - ve); ge++) {
          const oe = t[k + (m >> 1)] >> ((m++ & 1) << 2) & 15;
          le.push((oe / 7.5 - 1) * F);
        }
      return le;
    }, x = _(v, g, i), E = _(3, 3, u * 1.25), z = _(3, 3, d * 1.25), O = v / g, L = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), R = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), P = document.createElement("canvas");
    P.width = L, P.height = R;
    const N = P.getContext("2d", { willReadFrequently: !0 }), I = N.createImageData(L, R), S = [], D = [];
    for (let q = 0, K = 0; q < R; q++)
      for (let F = 0; F < L; F++, K += 4) {
        let le = s, ve = o, ge = l;
        for (let se = 0; se < v; se++) S[se] = Math.cos(Math.PI / L * (F + 0.5) * se);
        for (let se = 0; se < g; se++) D[se] = Math.cos(Math.PI / R * (q + 0.5) * se);
        for (let se = 0, ae = 0; se < g; se++)
          for (let J = se ? 0 : 1; J * g < v * (g - se); J++, ae++)
            le += x[ae] * S[J] * D[se] * 2;
        for (let se = 0, ae = 0; se < 3; se++)
          for (let J = se ? 0 : 1; J < 3 - se; J++, ae++) {
            const ke = S[J] * D[se] * 2;
            ve += E[ae] * ke, ge += z[ae] * ke;
          }
        const oe = le - 2 / 3 * ve, _e = (3 * le - oe + ge) / 2, W = _e - ge;
        I.data[K] = Math.max(0, Math.min(255, Math.round(255 * _e))), I.data[K + 1] = Math.max(0, Math.min(255, Math.round(255 * W))), I.data[K + 2] = Math.max(0, Math.min(255, Math.round(255 * oe))), I.data[K + 3] = 255;
      }
    return N.putImageData(I, 0, 0), P.toDataURL();
  } catch {
    return null;
  }
}
var Yv = /* @__PURE__ */ T("<span> </span>"), Uv = /* @__PURE__ */ T('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Wv = /* @__PURE__ */ T('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Kv(n, t) {
  Pt(t, !0);
  const a = /* @__PURE__ */ U(() => [
    t.best && "Best",
    mo(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Wv();
  let s, o;
  var l = f(r), i = f(l), c = h(l, 2);
  wt(c, 20, () => e(a), (g) => g, (g, k) => {
    var m = Yv();
    let _;
    var x = f(m);
    j(
      (E) => {
        _ = Ze(m, 1, "svelte-1q5l86f", null, _, E), B(x, k);
      },
      [
        () => ({ best: k === "Best", hint: k === mo(t.shot) })
      ]
    ), y(g, m);
  });
  var u = h(c, 2), d = f(u);
  {
    var p = (g) => {
      var k = $t("Discard");
      y(g, k);
    }, v = (g) => {
      var k = Uv(), m = Je(k), _ = f(m);
      j(() => B(_, t.shot.old ? "Turned down before" : "Discarded")), y(g, k);
    };
    G(d, (g) => {
      t.kept ? g(p) : g(v, -1);
    });
  }
  j(
    (g, k) => {
      s = Ze(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ue(r, "data-shot", t.shot.s), ue(r, "data-at", t.box.index), o = qt(r, "", o, g), ue(l, "aria-label", t.shot.files[0]), ue(i, "src", k), ue(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Vl(t.shot.th)})` : null
      }),
      () => bl(t.shot)
    ]
  ), V("contextmenu", r, function(...g) {
    t.onmenu?.apply(this, g);
  }), V("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), V("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), y(n, r), zt();
}
Dt(["contextmenu", "click"]);
const ku = "photos.theme", Su = "dark";
function Xl() {
  return document.documentElement.dataset.theme === "light" ? "light" : Su;
}
function Gv() {
  const n = localStorage.getItem(ku), t = n === "dark" || n === "light" ? n : Su;
  return document.documentElement.dataset.theme = t, t;
}
function Zl(n) {
  return document.documentElement.dataset.theme = n, localStorage.setItem(ku, n), n;
}
var Vv = /* @__PURE__ */ Nn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Xv = /* @__PURE__ */ Nn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Zv = /* @__PURE__ */ T('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Ml(n, t) {
  Pt(t, !0);
  let a = /* @__PURE__ */ ee(Nt(Xl()));
  const r = /* @__PURE__ */ U(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Zv(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Vv();
      y(u, d);
    }, c = (u) => {
      var d = Xv();
      y(u, d);
    };
    G(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  j(() => {
    ue(s, "title", e(r)), ue(s, "aria-label", e(r));
  }), V("click", s, () => w(a, Zl(e(a) === "dark" ? "light" : "dark"), !0)), y(n, s), zt();
}
Dt(["click"]);
var Jv = /* @__PURE__ */ T('<h1 class="svelte-1i8pk67"> </h1>'), Qv = /* @__PURE__ */ T('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Lo(n, t) {
  Pt(t, !0);
  let a = ne(t, "title", 3, "Add photos"), r = ne(t, "children", 3, void 0), s = ne(t, "wide", 3, !1), o = ne(t, "height", 15, 0);
  var l = Qv();
  let i;
  var c = f(l), u = f(c), d = f(u), p = h(u, 2), v = f(p);
  {
    var g = (x) => {
      var E = On(), z = Je(E);
      Ls(z, r), y(x, E);
    }, k = (x) => {
      var E = Jv(), z = f(E);
      j(() => B(z, a())), y(x, E);
    };
    G(v, (x) => {
      r() ? x(g) : x(k, -1);
    });
  }
  var m = h(p, 2), _ = f(m);
  Ml(_, {}), un(c, (x) => dn?.(x)), Jr(() => er(c, "clientHeight", o)), j(() => i = Ze(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), V("click", d, () => location.assign("/")), y(n, l), zt();
}
Dt(["click"]);
var $v = /* @__PURE__ */ T('<span class="hint svelte-nogjv9"> </span>'), eh = /* @__PURE__ */ T('<img alt="" decoding="sync" draggable="false"/>'), th = /* @__PURE__ */ T('<figcaption class="svelte-nogjv9">New</figcaption>'), nh = /* @__PURE__ */ T('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), ah = /* @__PURE__ */ T('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), rh = /* @__PURE__ */ T('<span class="best svelte-nogjv9">Best</span> ', 1), sh = /* @__PURE__ */ T('<span class="which svelte-nogjv9"><!> alike</span>'), oh = /* @__PURE__ */ T('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), lh = /* @__PURE__ */ T('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function ih(n, t) {
  Pt(t, !0);
  const a = 15, r = /* @__PURE__ */ U(() => t.members[t.index]), s = /* @__PURE__ */ U(() => e(r).twin ?? t.group.find((Z) => Z.twin)?.twin), o = /* @__PURE__ */ U(() => {
    const Z = t.members.findIndex((Ge) => Ge.g === e(r).g), ie = t.members.filter((Ge) => Ge.g === e(r).g).length, qe = ie > a ? t.index : Z + Math.floor((ie - 1) / 2), Ve = Math.max(0, Math.min(qe - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(Ve, Ve + a).map((Ge, je) => ({ item: Ge, at: Ve + je }));
  }), l = /* @__PURE__ */ U(() => t.members.map((Z, ie) => ({ item: Z, at: ie })).filter(({ item: Z, at: ie }) => Math.abs(ie - t.index) < 2 || Z.g === e(r).g && Math.abs(ie - t.index) < 12));
  let i = /* @__PURE__ */ ee(0), c = /* @__PURE__ */ ee(0);
  function u(Z) {
    if (!Z.w || !Z.h) return { w: e(i), h: e(c) };
    const ie = Math.min(e(i) / Z.w, e(c) / Z.h);
    return { w: Math.round(Z.w * ie), h: Math.round(Z.h * ie) };
  }
  let d = /* @__PURE__ */ ee(null);
  It(() => {
    e(d).showModal(), e(d).focus();
  });
  let p = /* @__PURE__ */ ee(null);
  It(() => {
    t.index, e(p)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = lh(), g = f(v), k = f(g), m = f(k), _ = h(k, 2), x = f(_), E = h(_, 2);
  {
    var z = (Z) => {
      var ie = $v(), qe = f(ie);
      j((Ve) => B(qe, Ve), [() => mo(e(r))]), y(Z, ie);
    }, O = /* @__PURE__ */ U(() => mo(e(r)));
    G(E, (Z) => {
      e(O) && Z(z);
    });
  }
  var L = h(E, 4), R = f(L), P = h(L, 2);
  un(P, (Z) => dn?.(Z));
  var N = h(g, 2), I = f(N);
  un(I, (Z) => dn?.(Z));
  var S = h(I, 2);
  let D;
  var q = f(S);
  wt(q, 21, () => e(l), ({ item: Z, at: ie }) => Z.s, (Z, ie) => {
    let qe = () => e(ie).item, Ve = () => e(ie).at;
    const Ge = /* @__PURE__ */ U(() => u(qe()));
    var je = eh();
    let ot, et;
    j(
      (tt, ft) => {
        ue(je, "src", tt), ot = Ze(je, 1, "svelte-nogjv9", null, ot, { now: Ve() === t.index }), et = qt(je, "", et, ft);
      },
      [
        () => tv(qe()),
        () => ({
          width: `${e(Ge).w ?? ""}px`,
          height: `${e(Ge).h ?? ""}px`,
          "background-image": `url(${bl(qe()) ?? ""})`
        })
      ]
    ), y(Z, je);
  });
  var K = h(q, 2);
  {
    var F = (Z) => {
      var ie = th();
      y(Z, ie);
    };
    G(K, (Z) => {
      e(s) && Z(F);
    });
  }
  var le = h(S, 2);
  {
    var ve = (Z) => {
      const ie = /* @__PURE__ */ U(() => u(e(s)));
      var qe = nh(), Ve = f(qe), Ge = f(Ve);
      let je;
      var ot = h(Ve, 2), et = f(ot);
      j(
        (tt) => {
          ue(Ge, "src", `/d/${e(s).s ?? ""}.webp?now`), je = qt(Ge, "", je, {
            width: `${e(ie).w ?? ""}px`,
            height: `${e(ie).h ?? ""}px`
          }), B(et, `Already in your library${tt ?? ""}`);
        },
        [
          () => e(s).t ? `, ${_l(e(s).t.slice(0, 10))}` : ""
        ]
      ), y(Z, qe);
    };
    G(le, (Z) => {
      e(s) && Z(ve);
    });
  }
  var ge = h(le, 2);
  un(ge, (Z) => dn?.(Z));
  var oe = h(N, 2), _e = f(oe);
  wt(_e, 21, () => e(o), ({ item: Z, at: ie }) => Z.s, (Z, ie) => {
    let qe = () => e(ie).item, Ve = () => e(ie).at;
    var Ge = ah();
    let je;
    var ot = f(Ge);
    j(
      (et) => {
        je = Ze(Ge, 1, "small svelte-nogjv9", null, je, {
          now: Ve() === t.index,
          out: !t.kept[qe().s],
          linked: Ve() > 0 && t.members[Ve() - 1].g === qe().g
        }), ue(Ge, "aria-label", qe().files[0]), ue(ot, "src", et);
      },
      [() => bl(qe())]
    ), V("click", Ge, () => t.ongo(Ve() - t.index)), y(Z, Ge);
  }), Mn(_e, (Z) => w(p, Z), () => e(p));
  var W = h(_e, 2), se = f(W);
  {
    var ae = (Z) => {
      var ie = sh(), qe = f(ie);
      {
        var Ve = (je) => {
          var ot = rh(), et = h(Je(ot));
          j(() => B(et, ` of ${t.group.length ?? ""}`)), y(je, ot);
        }, Ge = (je) => {
          var ot = $t();
          j((et) => B(ot, `${et ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), y(je, ot);
        };
        G(qe, (je) => {
          t.best ? je(Ve) : je(Ge, -1);
        });
      }
      y(Z, ie);
    };
    G(se, (Z) => {
      t.group.length > 1 && Z(ae);
    });
  }
  var J = h(se, 2);
  let ke;
  var Oe = f(J), ye = h(J, 2), Ee = f(ye), Re = h(Ee), We = f(Re), be = h(ye, 2);
  {
    var Pe = (Z) => {
      var ie = oh();
      V("click", ie, function(...qe) {
        t.onbest?.apply(this, qe);
      }), y(Z, ie);
    };
    G(be, (Z) => {
      t.group.length > 1 && Z(Pe);
    });
  }
  un(W, (Z) => dn?.(Z)), Mn(v, (Z) => w(d, Z), () => e(d)), j(
    (Z, ie, qe, Ve) => {
      ue(v, "aria-label", e(r).files[0]), B(m, Z), B(x, `${ie ?? ""}${qe ?? ""} · ${Ve ?? ""}`), B(R, `${t.index + 1} of ${t.members.length ?? ""}`), I.disabled = t.index === 0, D = Ze(S, 1, "svelte-nogjv9", null, D, { out: !t.kept[e(r).s] }), ge.disabled = t.index === t.members.length - 1, ke = Ze(J, 1, "state svelte-nogjv9", null, ke, { gone: !t.kept[e(r).s] }), B(Oe, t.kept[e(r).s] ? "Keeping" : "Discarded"), B(Ee, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), B(We, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => _l(bu(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => Bn(e(r).bytes)
    ]
  ), Tt("cancel", v, (Z) => {
    Z.preventDefault(), t.onclose();
  }), Tt("wheel", v, (Z) => Z.preventDefault()), V("click", P, function(...Z) {
    t.onclose?.apply(this, Z);
  }), V("click", I, () => t.ongo(-1)), er(q, "clientWidth", (Z) => w(i, Z)), er(q, "clientHeight", (Z) => w(c, Z)), V("click", ge, () => t.ongo(1)), V("click", ye, function(...Z) {
    t.onflip?.apply(this, Z);
  }), y(n, v), zt();
}
Dt(["click"]);
var ch = /* @__PURE__ */ T('<button> <span class="size svelte-1bn1j5r"> </span></button>'), uh = /* @__PURE__ */ T('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), dh = /* @__PURE__ */ T('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), fh = /* @__PURE__ */ T("<div><!></div>"), vh = /* @__PURE__ */ T('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), hh = /* @__PURE__ */ T('<div class="row svelte-1bn1j5r"><!> <!></div>'), gh = /* @__PURE__ */ T('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), ph = /* @__PURE__ */ T('<p class="empty svelte-1bn1j5r"> </p>'), mh = /* @__PURE__ */ T('<p class="error svelte-1bn1j5r" role="alert"> </p>'), bh = /* @__PURE__ */ T('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Ri = /* @__PURE__ */ T("<li> </li>"), _h = /* @__PURE__ */ T('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), wh = /* @__PURE__ */ T("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), yh = /* @__PURE__ */ T('<kbd class="svelte-1bn1j5r"> </kbd>'), xh = /* @__PURE__ */ T('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), kh = /* @__PURE__ */ T('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Sh = /* @__PURE__ */ T('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Mh(n, t) {
  Pt(t, !0);
  let a = ne(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ ee([]), o = /* @__PURE__ */ ee(Nt({})), l = /* @__PURE__ */ ee(!1), i = /* @__PURE__ */ ee(""), c = /* @__PURE__ */ ee("all"), u = /* @__PURE__ */ ee([]), d = /* @__PURE__ */ ee(
    0
    // what a key acts on
  ), p = /* @__PURE__ */ ee(
    !1
    // drawn round it once a key has been used
  ), v = !1, g = /* @__PURE__ */ ee(!1), k = /* @__PURE__ */ ee(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ ee([]), _ = /* @__PURE__ */ ee(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ ee(0), E = /* @__PURE__ */ ee(0), z = /* @__PURE__ */ ee(800), O = /* @__PURE__ */ ee(56);
  const L = /* @__PURE__ */ U(() => xu(e(s))), R = /* @__PURE__ */ U(() => new Set([...e(L).values()].filter((Q) => Q.length > 1).map((Q) => Jo(Q).s))), P = /* @__PURE__ */ U(() => Fv(e(u), e(x))), N = /* @__PURE__ */ U(() => e(P).rows.filter((Q) => Q.top + Q.height > e(E) - r && Q.top < e(E) + e(z) + r)), I = /* @__PURE__ */ U(() => {
    const Q = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const re of e(s))
      e(o)[re.s] ? (Q.keeping += 1, Q.bytes += re.bytes, re.k === "video" && (Q.videos += 1)) : re.old || (Q.discarding += 1);
    return Q;
  }), S = /* @__PURE__ */ U(() => yl(e(I).keeping - e(I).videos, e(I).videos)), D = /* @__PURE__ */ U(() => Object.keys(oo).map((Q) => [
    Q,
    e(s).reduce((re, Te) => re + (oo[Q].has(Te, e(L), e(o)) ? 1 : 0), 0)
  ]));
  async function q() {
    try {
      w(s, Hv((await Un.shots()).shots)), w(o, Object.fromEntries(e(s).map((Q) => [Q.s, Q.keep])), !0), e(l) ? w(u, Ai(e(c), e(s), e(o))) : await ve(F.view ?? e(c)), w(l, !0);
    } catch (Q) {
      w(i, Q.message, !0);
    }
  }
  const K = "photos.import.places";
  let F = {};
  const le = () => {
    e(l) && (F = {
      ...F,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(K, JSON.stringify(F)));
  };
  bn(() => {
    const Q = JSON.parse(sessionStorage.getItem(K) ?? "{}");
    Q.of === t.batch.created_at && (F = Q), q();
  });
  async function ve(Q) {
    le();
    const re = Q === e(c) && e(l) ? 0 : F[Q] ?? 0;
    w(c, Q, !0), w(u, Ai(Q, e(s), e(o), e(L))), w(d, 0), w(p, v = !1, !0), await $a(), scrollTo(0, re);
  }
  let ge = Promise.resolve();
  function oe(Q) {
    for (const [re, Te] of Q) e(o)[re] = Te;
    ge = ge.then(async () => {
      try {
        for (const re of [!0, !1]) {
          const Te = Q.filter((ze) => ze[1] === re).map((ze) => ze[0]);
          Te.length && await Un.choose(re ? "keep" : "discard", Te);
        }
        w(i, "");
      } catch (re) {
        await q(), w(i, `That was not saved. ${re.message}`);
      }
    });
  }
  function _e(Q) {
    const re = Q.filter(([Te, ze]) => e(o)[Te.s] !== ze).map(([Te, ze]) => [Te.s, ze]);
    return re.length ? (w(m, [
      ...e(m),
      re.map(([Te, ze]) => [Te, !ze])
    ]), oe(re), !0) : !1;
  }
  function W() {
    const Q = e(m).at(-1);
    if (!Q) return;
    w(m, e(m).slice(0, -1)), oe(Q);
    const re = e(u).findIndex((Te) => Te.s === Q[0][0]);
    re >= 0 && Oe(re);
  }
  const se = (Q, re) => _e(e(L).get(Q).map((Te) => [Te, re]));
  function ae(Q) {
    const re = Jo(e(L).get(Q));
    _e(e(L).get(Q).map((Te) => [Te, Te === re])), e(g) && e(u).includes(re) && Oe(e(u).indexOf(re));
  }
  function J(Q) {
    w(d, Q, !0), v = w(g, !0);
  }
  function ke(Q) {
    const re = [
      { label: "Open", run: () => J(e(u).indexOf(Q)) },
      {
        label: e(o)[Q.s] ? "Discard" : "Keep",
        run: () => _e([[Q, !e(o)[Q.s]]])
      }
    ];
    return e(L).get(Q.g).length < 2 ? re : [
      ...re,
      {
        label: "Keep only the best alike",
        run: () => ae(Q.g)
      },
      { label: "Keep all alike", run: () => se(Q.g, !0) },
      { label: "Discard all alike", run: () => se(Q.g, !1) }
    ];
  }
  async function Oe(Q) {
    w(d, Math.min(Math.max(Q, 0), e(u).length - 1), !0), w(p, v = !0, !0), e(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await $a();
    const re = ye(e(d));
    if (!re) return;
    const Te = e(O) + 30;
    re.top < scrollY ? scrollTo({ top: re.top - 12 }) : re.top + re.height + Te > scrollY + innerHeight - 90 && scrollTo({ top: re.top + re.height + Te - innerHeight + 90 });
  }
  const ye = (Q) => e(P).rows.find((re) => re.tiles?.some((Te) => Te.index === Q));
  function Ee() {
    const Q = ye(e(d)), re = Q && Q.top + e(O) + 30 - scrollY;
    return v && Q && re + Q.height > e(O) && re < innerHeight;
  }
  function Re(Q) {
    if (!Q.movementX && !Q.movementY) return;
    const re = Q.target.closest("[data-shot]");
    re && (w(d, Number(re.dataset.at), !0), v = !0, w(p, !1));
  }
  function We(Q) {
    if (e(k) || e(_) || !e(u).length || Q.altKey || Q.metaKey) return;
    const re = Q.key.length === 1 ? Q.key.toLowerCase() : Q.key, Te = e(u)[e(d)];
    if (Q.ctrlKey) {
      if (re !== "z") return;
      W();
    } else if (re === "Escape") w(g, !1);
    else if (re === "?") w(k, "keys");
    else if (re === "u") W();
    else {
      if ((re === "Enter" || re === " ") && Q.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (be.has(re)) {
        if (!e(g) && !Ee()) Oe(Z());
        else if (e(g) && (re === "ArrowUp" || re === "ArrowDown"))
          Oe(Bv(e(u), e(d), re === "ArrowDown" ? 1 : -1));
        else if (re.startsWith("Arrow")) Oe(jv(e(P).rows, e(d), re));
        else if (re === "Enter" || re === " ")
          w(g, !e(g)), w(p, !0);
        else if (re === "a") se(Te.g, !0);
        else if (re === "b") ae(Te.g);
        else if (re === "k") _e([[Te, !0]]);
        else if ((re === "x" || re === "Delete") && Q.shiftKey) se(Te.g, !1);
        else if (re === "x" || re === "Delete") {
          const ze = e(o)[Te.s];
          _e([[Te, !ze]]), ze && e(g) && Oe(e(d) + 1);
        }
      } else return;
    }
    !e(g) && !Q.ctrlKey && re.length === 1 && w(p, v, !0), Q.preventDefault();
  }
  const be = /* @__PURE__ */ new Set([
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "Enter",
    " ",
    "a",
    "b",
    "k",
    "x",
    "Delete"
  ]);
  function Pe(Q) {
    const re = Q.filter((Te) => e(u)[Te].k === "video").length;
    return yl(Q.length - re, re);
  }
  function Z() {
    return e(P).rows.find((re) => re.tiles?.some((Te) => Te.index !== void 0) && re.top >= scrollY)?.tiles.find((re) => re.index !== void 0).index ?? 0;
  }
  function ie(Q) {
    const re = e(L).get(Q.g), Te = re.filter((nt) => e(o)[nt.s]), ze = Q.size < re.length ? `${Q.size} of ${re.length} alike` : `${re.length} alike`;
    return {
      several: re.length > 1,
      says: re.length > 1 ? ze : "Like one you have",
      twin: re.length > 1 && re.some((nt) => nt.twin) ? "and like one you have" : "",
      keeping: Te.length < re.length ? `keeping ${Te.length ? mt(Te.length) : "none"}` : "",
      best: Te.length === 1 && Te[0] === Jo(re),
      all: Te.length === re.length,
      none: !Te.length
    };
  }
  var qe = Sh();
  Tt("keydown", en, We), Tt("pagehide", en, le);
  var Ve = Je(qe);
  Lo(Ve, {
    wide: !0,
    get height() {
      return e(O);
    },
    set height(Q) {
      w(O, Q, !0);
    },
    children: (Q, re) => {
      var Te = On(), ze = Je(Te);
      wt(ze, 17, () => e(D), ([nt, vt]) => nt, (nt, vt) => {
        var Ie = /* @__PURE__ */ U(() => vr(e(vt), 2));
        let Y = () => e(Ie)[0], pe = () => e(Ie)[1];
        var Le = On(), Ye = Je(Le);
        {
          var Xe = (te) => {
            var me = ch();
            let Be;
            var fe = f(me), Ce = h(fe), st = f(Ce);
            j(
              (Fe) => {
                Be = Ze(me, 1, "menu", null, Be, { on: e(c) === Y() }), ue(me, "aria-pressed", e(c) === Y()), B(fe, `${oo[Y()].label ?? ""} `), B(st, Fe);
              },
              [() => mt(pe())]
            ), V("click", me, () => ve(Y())), y(te, me);
          };
          G(Ye, (te) => {
            (pe() || Y() === "all" || Y() === e(c)) && te(Xe);
          });
        }
        y(nt, Le);
      }), y(Q, Te);
    },
    $$slots: { default: !0 }
  });
  var Ge = h(Ve, 2);
  let je;
  var ot = f(Ge);
  let et;
  wt(ot, 21, () => e(N), (Q) => Q.top, (Q, re) => {
    var Te = On(), ze = Je(Te);
    {
      var nt = (Ie) => {
        var Y = hh();
        let pe;
        var Le = f(Y);
        wt(Le, 17, () => e(re).panels, (Xe) => Xe.x, (Xe, te) => {
          var me = fh();
          let Be, fe;
          var Ce = f(me);
          {
            var st = (Fe) => {
              const Qe = /* @__PURE__ */ U(() => ie(e(te)));
              var ht = dh(), gt = Je(ht), dt = f(gt), lt = f(dt), kt = h(dt, 2);
              {
                var yt = (At) => {
                  var Rt = $t();
                  j((St) => B(Rt, St), [
                    () => [e(Qe).twin, e(Qe).keeping].filter(Boolean).join(", ")
                  ]), y(At, Rt);
                };
                G(kt, (At) => {
                  e(te).w > 480 && At(yt);
                });
              }
              var _t = h(gt, 2);
              {
                var pt = (At) => {
                  var Rt = uh(), St = Je(Rt), sn = h(St, 2), Vt = h(sn, 2);
                  j(() => {
                    St.disabled = e(Qe).best, sn.disabled = e(Qe).all, Vt.disabled = e(Qe).none;
                  }), V("click", St, () => ae(e(te).g)), V("click", sn, () => se(e(te).g, !0)), V("click", Vt, () => se(e(te).g, !1)), y(At, Rt);
                };
                G(_t, (At) => {
                  e(Qe).several && At(pt);
                });
              }
              j(() => B(lt, e(Qe).says)), y(Fe, ht);
            };
            G(Ce, (Fe) => {
              e(te).label && Fe(st);
            });
          }
          j(() => {
            Be = Ze(me, 1, "panel svelte-1bn1j5r", null, Be, { first: e(te).label, last: e(te).last }), fe = qt(me, "", fe, {
              left: `${e(te).x ?? ""}px`,
              width: `${e(te).w ?? ""}px`,
              height: `${e(te).h ?? ""}px`
            });
          }), y(Xe, me);
        });
        var Ye = h(Le, 2);
        wt(Ye, 17, () => e(re).tiles, (Xe) => Xe.twin ? `twin ${Xe.x}` : e(u)[Xe.index].s, (Xe, te) => {
          var me = On(), Be = Je(me);
          {
            var fe = (st) => {
              var Fe = vh();
              let Qe;
              var ht = f(Fe);
              j(() => {
                Qe = qt(Fe, "", Qe, {
                  left: `${e(te).x ?? ""}px`,
                  top: `${e(te).y ?? ""}px`,
                  width: `${e(te).w ?? ""}px`,
                  height: `${e(te).h ?? ""}px`
                }), ue(ht, "src", `/t/${e(te).twin.s ?? ""}.webp?now`);
              }), y(st, Fe);
            }, Ce = (st) => {
              const Fe = /* @__PURE__ */ U(() => e(u)[e(te).index]);
              {
                let Qe = /* @__PURE__ */ U(() => e(R).has(e(Fe).s)), ht = /* @__PURE__ */ U(() => e(p) && e(d) === e(te).index);
                Kv(st, {
                  get shot() {
                    return e(Fe);
                  },
                  get box() {
                    return e(te);
                  },
                  get kept() {
                    return e(o)[e(Fe).s];
                  },
                  get best() {
                    return e(Qe);
                  },
                  get focused() {
                    return e(ht);
                  },
                  onopen: () => J(e(te).index),
                  onflip: () => _e([[e(Fe), !e(o)[e(Fe).s]]]),
                  onmenu: (gt) => {
                    gt.preventDefault(), w(d, e(te).index, !0), w(_, { x: gt.clientX, y: gt.clientY, shot: e(Fe) });
                  }
                });
              }
            };
            G(Be, (st) => {
              e(te).twin ? st(fe) : st(Ce, -1);
            });
          }
          y(Xe, me);
        }), j(() => pe = qt(Y, "", pe, {
          top: `${e(re).top ?? ""}px`,
          height: `${e(re).height ?? ""}px`
        })), y(Ie, Y);
      }, vt = (Ie) => {
        var Y = gh();
        let pe;
        var Le = f(Y), Ye = h(Le), Xe = f(Ye);
        j(
          (te, me) => {
            pe = qt(Y, "", pe, { top: `${e(re).top ?? ""}px` }), B(Le, `${te ?? ""} `), B(Xe, me);
          },
          [
            () => _l(e(re).day),
            () => Pe(e(re).indices)
          ]
        ), y(Ie, Y);
      };
      G(ze, (Ie) => {
        e(re).tiles ? Ie(nt) : Ie(vt, -1);
      });
    }
    y(Q, Te);
  });
  var tt = h(ot, 2);
  {
    var ft = (Q) => {
      var re = ph(), Te = f(re);
      j(() => B(Te, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(Q, re);
    };
    G(tt, (Q) => {
      e(l) && !e(u).length && Q(ft);
    });
  }
  var xt = h(Ge, 2);
  {
    var Ne = (Q) => {
      var re = bh(), Te = f(re);
      {
        var ze = (st) => {
          var Fe = mh(), Qe = f(Fe);
          j(() => B(Qe, e(i) || a())), y(st, Fe);
        };
        G(Te, (st) => {
          (e(i) || a()) && st(ze);
        });
      }
      var nt = h(Te, 2), vt = f(nt);
      let Ie;
      var Y = h(f(vt)), pe = f(Y), Le = h(Y, 4);
      let Ye;
      var Xe = f(Le), te = h(vt, 2), me = h(te, 2), Be = h(me, 2), fe = h(Be, 2), Ce = f(fe);
      un(nt, (st) => dn?.(st)), j(
        (st, Fe, Qe) => {
          Ie = qt(vt, "", Ie, st), B(pe, Fe), Ye = Ze(Le, 1, "svelte-1bn1j5r", null, Ye, { some: e(I).discarding }), B(Xe, Qe), Be.disabled = !e(m).length, fe.disabled = !e(l), B(Ce, e(S) ? `Add ${e(S)}` : "Finish");
        },
        [
          () => ({ "--digits": `${mt(e(s).length).length ?? ""}ch` }),
          () => mt(e(I).keeping),
          () => mt(e(I).discarding)
        ]
      ), V("click", te, () => w(k, "cancel")), V("click", me, () => w(k, "keys")), V("click", Be, W), V("click", fe, () => w(k, "add")), y(Q, re);
    };
    G(xt, (Q) => {
      (e(l) || e(i)) && Q(Ne);
    });
  }
  var Ke = h(xt, 2);
  {
    var de = (Q) => {
      {
        let re = /* @__PURE__ */ U(() => ke(e(_).shot));
        Gl(Q, {
          get x() {
            return e(_).x;
          },
          get y() {
            return e(_).y;
          },
          get items() {
            return e(re);
          },
          onclose: () => w(_, null)
        });
      }
    };
    G(Ke, (Q) => {
      e(_) && Q(de);
    });
  }
  var ce = h(Ke, 2);
  {
    var xe = (Q) => {
      const re = /* @__PURE__ */ U(() => e(L).get(e(u)[e(d)].g));
      {
        let Te = /* @__PURE__ */ U(() => e(R).has(e(u)[e(d)].s));
        ih(Q, {
          get members() {
            return e(u);
          },
          get index() {
            return e(d);
          },
          get kept() {
            return e(o);
          },
          get best() {
            return e(Te);
          },
          get group() {
            return e(re);
          },
          ongo: (ze) => Oe(e(d) + ze),
          onflip: () => _e([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => ae(e(u)[e(d)].g),
          onclose: () => w(g, !1)
        });
      }
    };
    G(ce, (Q) => {
      e(g) && e(u)[e(d)] && Q(xe);
    });
  }
  var Se = h(ce, 2);
  {
    var ut = (Q) => {
      {
        let re = /* @__PURE__ */ U(() => e(S) ? `Add ${e(S)}?` : "Finish without adding any?"), Te = /* @__PURE__ */ U(() => e(S) ? `Add ${e(S)}` : "Finish");
        Zo(Q, {
          get title() {
            return e(re);
          },
          get yes() {
            return e(Te);
          },
          onno: () => w(k, ""),
          onyes: async () => {
            w(k, ""), await ge, t.onadd();
          },
          children: (ze, nt) => {
            var vt = _h(), Ie = f(vt);
            {
              var Y = (me) => {
                var Be = Ri(), fe = f(Be);
                j((Ce) => B(fe, `${Ce ?? ""} will be copied into the library.`), [() => Bn(e(I).bytes)]), y(me, Be);
              };
              G(Ie, (me) => {
                e(S) && me(Y);
              });
            }
            var pe = h(Ie, 2);
            {
              var Le = (me) => {
                var Be = Ri(), fe = f(Be);
                j((Ce) => B(fe, `The ${Ce ?? ""} discarded will be remembered as turned down.`), [() => mt(e(I).discarding)]), y(me, Be);
              };
              G(pe, (me) => {
                e(I).discarding && me(Le);
              });
            }
            var Ye = h(pe, 2), Xe = h(f(Ye)), te = f(Xe);
            j(
              (me) => {
                ue(Xe, "title", t.batch.source), B(te, me);
              },
              [() => Oo(t.batch.source)]
            ), y(ze, vt);
          },
          $$slots: { default: !0 }
        });
      }
    }, bt = (Q) => {
      Zo(Q, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => w(k, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (re, Te) => {
          var ze = wh();
          y(re, ze);
        },
        $$slots: { default: !0 }
      });
    }, Lt = (Q) => {
      Zo(Q, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => w(k, ""),
        onyes: () => w(k, ""),
        children: (re, Te) => {
          var ze = kh(), nt = Je(ze);
          wt(
            nt,
            20,
            () => [
              ["Arrows", "move"],
              ["Enter", "open or close the large view"],
              [
                "↑ ↓",
                "in the large view, the last or next set of look-alikes"
              ],
              ["X", "discard, or take it back"],
              ["K", "keep"],
              ["B", "keep only the best of the look-alikes"],
              ["A", "keep all of the look-alikes"],
              ["Shift X", "discard all of the look-alikes"],
              ["U", "undo"]
            ],
            ([vt, Ie]) => vt,
            (vt, Ie) => {
              var Y = /* @__PURE__ */ U(() => vr(Ie, 2));
              let pe = () => e(Y)[0], Le = () => e(Y)[1];
              var Ye = xh(), Xe = Je(Ye);
              wt(Xe, 20, () => pe().split(" "), (Be) => Be, (Be, fe) => {
                var Ce = yh(), st = f(Ce);
                j(() => B(st, fe)), y(Be, Ce);
              });
              var te = h(Xe, 2), me = f(te);
              j(() => B(me, Le())), y(vt, Ye);
            }
          ), y(re, ze);
        },
        $$slots: { default: !0 }
      });
    };
    G(Se, (Q) => {
      e(k) === "add" ? Q(ut) : e(k) === "cancel" ? Q(bt, 1) : e(k) === "keys" && Q(Lt, 2);
    });
  }
  j(() => {
    je = qt(Ge, "", je, { "padding-top": `${e(O) + 30}px` }), et = qt(ot, "", et, { height: `${e(P).height ?? ""}px` });
  }), jf("y", () => e(E), (Q) => w(E, Q, !0)), vu("innerHeight", (Q) => w(z, Q, !0)), V("pointermove", ot, Re), er(ot, "clientWidth", (Q) => w(x, Q)), y(n, qe), zt();
}
Dt(["click", "pointermove"]);
var Eh = /* @__PURE__ */ T('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Th = /* @__PURE__ */ T('<div class="drive none svelte-n43wxv"> </div>'), Ah = /* @__PURE__ */ T('<p class="error svelte-n43wxv" role="alert"> </p>'), Rh = /* @__PURE__ */ T(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Ph(n, t) {
  Pt(t, !0);
  let a = ne(t, "error", 3, ""), r = /* @__PURE__ */ ee(""), s = /* @__PURE__ */ ee(
    null
    // until the first answer
  ), o = /* @__PURE__ */ ee(!1), l = /* @__PURE__ */ ee(""), i = /* @__PURE__ */ ee(""), c = /* @__PURE__ */ ee(void 0);
  async function u() {
    w(s, (await Un.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  bn(() => {
    u();
    const v = setInterval(u, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    w(o, !0), w(i, "");
    try {
      const v = (await Un.pick()).path;
      v && (w(r, v, !0), await $a(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      w(i, v.message, !0);
    } finally {
      w(o, !1);
    }
  }
  async function p(v) {
    w(l, v, !0), w(i, ""), await t.onscan(v), w(l, "");
  }
  Wl(n, {
    title: "Where are the new photos?",
    children: (v, g) => {
      var k = Rh(), m = h(Je(k), 2);
      wt(
        m,
        17,
        () => e(s) ?? [],
        (S) => S.path,
        (S, D) => {
          var q = Eh(), K = h(f(q), 2), F = f(K), le = f(F), ve = h(F, 2), ge = f(ve), oe = h(K, 2), _e = f(oe);
          j(
            (W, se) => {
              q.disabled = !!e(l), ue(q, "title", e(D).path), B(le, e(D).label || "Card"), B(ge, `${W ?? ""} · ${se ?? ""} on it`), B(_e, e(l) === e(D).path ? "Starting…" : "Find new photos");
            },
            [
              () => Oo(e(D).path, 40),
              () => Bn(e(D).used)
            ]
          ), V("click", q, () => p(e(D).path)), y(S, q);
        },
        (S) => {
          var D = Th(), q = f(D);
          j(() => B(q, e(s) ? "Put a card in and it will show up here." : "")), y(S, D);
        }
      );
      var _ = h(m, 2), x = h(f(_), 2), E = f(x);
      Cl(E);
      var z = h(E, 2), O = f(z), L = h(z, 2);
      let R;
      var P = f(L);
      Mn(L, (S) => w(c, S), () => e(c));
      var N = h(_, 2);
      {
        var I = (S) => {
          var D = Ah(), q = f(D);
          j(() => B(q, e(i) || a())), y(S, D);
        };
        G(N, (S) => {
          (e(i) || a()) && S(I);
        });
      }
      j(
        (S, D) => {
          ue(E, "title", e(r)), z.disabled = e(o), B(O, e(o) ? "Choosing…" : "Choose…"), R = Ze(L, 1, "menu", null, R, S), L.disabled = D, B(P, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Tt("submit", _, (S) => {
        S.preventDefault(), p(e(r));
      }), Es(E, () => e(r), (S) => w(r, S)), V("click", z, d), y(v, k);
    },
    $$slots: { default: !0 }
  }), zt();
}
Dt(["click"]);
var zh = /* @__PURE__ */ T('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Ch = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Oh = /* @__PURE__ */ T('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Lh = /* @__PURE__ */ T('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Nh = /* @__PURE__ */ T('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Ih = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Dh = /* @__PURE__ */ T('<button class="menu">Cancel import</button>'), Fh = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), jh = /* @__PURE__ */ T('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Bh = /* @__PURE__ */ T('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Hh(n, t) {
  Pt(t, !0);
  const a = {
    finding: "Finding the photos",
    reading: "Checking them against your library",
    dates: "Reading when they were taken",
    previews: "Making previews",
    comparing: "Finding look-alikes",
    copying: "Copying into the library",
    arranging: "Arranging them in the grid",
    checking: "Checking everything arrived"
  }, r = [
    ["new", "new"],
    ["library", "already in the library"],
    ["turned_down", "turned down before"],
    ["repeat", "repeats of another"],
    ["unreadable", "could not be opened"]
  ], s = /* @__PURE__ */ U(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ U(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ U(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ U(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ U(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (k) => e(c) ? Bn(k) : mt(k), d = /* @__PURE__ */ U(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), p = /* @__PURE__ */ U(() => e(d) > 0.05 ? av(e(l).left) : ""), v = /* @__PURE__ */ U(() => r.filter(([k]) => k === "new" || t.batch?.counts[k])), g = /* @__PURE__ */ U(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ U(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Wl(n, {
      get title() {
        return e(k);
      },
      children: (m, _) => {
        var x = Bh(), E = Je(x), z = f(E), O = h(E, 2);
        {
          var L = (R) => {
            var P = jh(), N = Je(P);
            Ms(N, () => e(i), (W) => {
              var se = zh();
              let ae;
              var J = f(se);
              let ke;
              j(
                (Oe) => {
                  ae = Ze(se, 1, "track svelte-1p70u5a", null, ae, { unknown: t.running && !e(d) }), ue(se, "aria-label", a[e(o)[e(i)]]), ue(se, "aria-valuenow", Oe), ke = qt(J, "", ke, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), y(W, se);
            });
            var I = h(N, 2), S = f(I), D = f(S), q = h(S, 2), K = f(q), F = h(I, 2);
            wt(F, 22, () => e(o), (W) => W, (W, se, ae) => {
              var J = Oh();
              let ke;
              var Oe = f(J), ye = f(Oe);
              {
                var Ee = (We) => {
                  var be = Ch();
                  y(We, be);
                };
                G(ye, (We) => {
                  e(ae) < e(i) && We(Ee);
                });
              }
              var Re = h(Oe);
              j(() => {
                ue(J, "aria-current", e(ae) === e(i) ? "step" : void 0), ke = Ze(J, 1, "svelte-1p70u5a", null, ke, {
                  done: e(ae) < e(i),
                  now: e(ae) === e(i),
                  still: !t.running
                }), B(Re, ` ${a[se] ?? ""}`);
              }), y(W, J);
            });
            var le = h(F, 2);
            {
              var ve = (W) => {
                var se = Nh(), ae = f(se), J = f(ae), ke = f(J), Oe = h(J), ye = f(Oe), Ee = h(ae, 2);
                wt(Ee, 17, () => e(v), ([Re, We]) => Re, (Re, We) => {
                  var be = /* @__PURE__ */ U(() => vr(e(We), 2));
                  let Pe = () => e(be)[0], Z = () => e(be)[1];
                  var ie = Lh(), qe = f(ie), Ve = f(qe), Ge = h(qe), je = f(Ge);
                  j(
                    (ot) => {
                      Ze(ie, 1, zo(Pe()), "svelte-1p70u5a"), B(Ve, ot), B(je, Z());
                    },
                    [
                      () => t.batch?.files ? mt(t.batch.counts[Pe()] ?? 0) : "–"
                    ]
                  ), y(Re, ie);
                }), j(
                  (Re, We) => {
                    B(ke, Re), B(ye, `found${We ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? mt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Bn(t.batch.bytes)}` : ""
                  ]
                ), y(W, se);
              };
              G(le, (W) => {
                e(s) || W(ve);
              });
            }
            var ge = h(le, 2);
            {
              var oe = (W) => {
                var se = Ih(), ae = h(f(se), 2);
                V("click", ae, function(...J) {
                  t.onstop?.apply(this, J);
                }), y(W, se);
              }, _e = (W) => {
                var se = Fh(), ae = f(se);
                let J;
                var ke = f(ae), Oe = h(ae, 2);
                {
                  var ye = (Re) => {
                    var We = Dh();
                    V("click", We, function(...be) {
                      t.oncancel?.apply(this, be);
                    }), y(Re, We);
                  };
                  G(Oe, (Re) => {
                    e(s) || Re(ye);
                  });
                }
                var Ee = h(Oe, 2);
                j(
                  (Re) => {
                    J = Ze(ae, 1, "svelte-1p70u5a", null, J, Re), B(ke, e(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(g)) })
                  ]
                ), V("click", Ee, function(...Re) {
                  t.oncontinue?.apply(this, Re);
                }), y(W, se);
              };
              G(ge, (W) => {
                t.running ? W(oe) : W(_e, -1);
              });
            }
            j(
              (W) => {
                B(D, `${W ?? ""} `), B(K, t.running ? e(p) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), y(R, P);
          };
          G(O, (R) => {
            t.running !== "drop" && R(L);
          });
        }
        j(
          (R) => {
            ue(E, "title", t.batch?.source), B(z, `${R ?? ""} `);
          },
          [
            () => t.batch ? Oo(t.batch.source, 72) : ""
          ]
        ), y(m, x);
      },
      $$slots: { default: !0 }
    });
  }
  zt();
}
Dt(["click"]);
var qh = /* @__PURE__ */ T('<p class="quiet svelte-1aecffl"> </p>'), Yh = /* @__PURE__ */ T("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Uh = /* @__PURE__ */ T('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Wh(n, t) {
  Pt(t, !0);
  let a = /* @__PURE__ */ ee(null), r = /* @__PURE__ */ ee("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ ee(Nt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ U(() => e(a)?.batch ?? null), i = /* @__PURE__ */ U(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      w(a, await Un.status(), !0), w(r, "");
    } catch (m) {
      w(r, m.message, !0);
    }
  }
  async function u(m) {
    try {
      await m(), await c();
    } catch (_) {
      await c(), w(r, _.message, !0);
    }
  }
  It(() => {
    const m = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], _ = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = m ? `${m}…` : _ ?? "Add photos";
  }), bn(() => {
    let m = 0;
    const _ = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), m = setTimeout(_, e(a)?.running ? 600 : 5e3);
    };
    return _(), () => clearTimeout(m);
  });
  function d() {
    w(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var p = On(), v = Je(p);
  {
    var g = (m) => {
      {
        let _ = /* @__PURE__ */ U(() => e(a).error || e(r));
        Mh(m, {
          get batch() {
            return e(l);
          },
          onadd: () => u(Un.add),
          oncancel: () => u(Un.drop),
          get error() {
            return e(_);
          }
        });
      }
    }, k = (m) => {
      var _ = Uh(), x = Je(_);
      Lo(x, {});
      var E = h(x, 2), z = f(E);
      {
        var O = (I) => {
          var S = qh(), D = f(S);
          j(() => B(D, e(r) || "Loading…")), y(I, S);
        }, L = (I) => {
          var S = Yh();
          y(I, S);
        }, R = (I) => {
          {
            let S = /* @__PURE__ */ U(() => e(r) || e(a).error);
            Ph(I, {
              onscan: (D) => u(() => Un.scan(D)),
              get error() {
                return e(S);
              }
            });
          }
        }, P = (I) => {
          Pv(I, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, N = (I) => {
          {
            let S = /* @__PURE__ */ U(() => e(i) === "start" ? null : e(l)), D = /* @__PURE__ */ U(() => e(r) || e(a).error);
            Hh(I, {
              get batch() {
                return e(S);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(D);
              },
              onstop: () => u(Un.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Un.add() : Un.scan()),
              oncancel: () => u(Un.drop)
            });
          }
        };
        G(z, (I) => {
          e(a) === null ? I(O) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? I(R, 2) : e(i) === "done" && !e(a).running ? I(P, 3) : I(N, -1) : I(L, 1);
        });
      }
      y(m, _);
    };
    G(v, (m) => {
      e(i) === "review" && !e(a).running ? m(g) : m(k, -1);
    });
  }
  y(n, p), zt();
}
class Kh {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Nc(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Gh = /\(.+\)/, Vh = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Xh extends Kh {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = Gh.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Vh.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => vf(s, "change", o)
    );
  }
}
const Vr = "G:\\photos", Pi = [
  {
    id: 0,
    name: "no_image_content",
    title: "Excluded so far",
    blurb: "What each exclude rule takes out. Delete a rule to undo it.",
    sheet: !1,
    rule: !1,
    heading: ["rule", ""],
    picker: "By rule",
    toRule: () => null
  },
  {
    id: 1,
    name: "containers",
    title: "Folder names",
    blurb: "Apps and tools fill folders such as caches and downloaded packages. A rule here matches every folder with that name.",
    heading: ["folder name", "folders"],
    // The leaderboard is the survey-time rollup over the WHOLE inventory and
    // does not move as you type. Re-costing it live is 1.9-3.2 s because the
    // top 50 segments span 1,953,553 of the 2,894,845 rows in the segment
    // index, so it is offered as a button and never as a default.
    relive: "Count only what is still kept",
    picker: "Folders by name",
    prompt: "Pick a folder name",
    toRule: (n) => ({ column: "dir_segment", op: "=", value: n.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (n) => n.key === "" ? "(no extension)" : n.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (n) => ({ column: "ext", op: "=", value: n.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (n) => n.key === "unknown" ? "unknown" : n.key.startsWith(">") ? `over ${n.key.slice(1)} px` : `${n.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (n) => n.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : n.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(n.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (n) => ({ column: "dims", op: "=", value: n.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (n) => n.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
    toRule: (n) => ({
      column: "camera",
      op: "=",
      value: n.key === "exif camera" ? 1 : 0
    })
  },
  {
    id: 6,
    name: "source_folder",
    title: "Source folder",
    blurb: "Your top folders, then the folders inside each one.",
    heading: ["folder", ""],
    drill: !0,
    picker: "Folders",
    prompt: "Pick a folder",
    toRule: (n, t) => ({
      column: "dir_under",
      op: "=",
      value: t ? `${Vr}\\${t}\\${n.key}` : `${Vr}\\${n.key}`
    })
  },
  {
    id: 7,
    name: "undecided",
    title: "Everything still undecided",
    blurb: "Everything your rules still keep, as thumbnails. Look through it before you apply.",
    table: !1,
    heading: [],
    toRule: () => null
  },
  {
    id: 8,
    name: "directory_tree",
    title: "Folder tree",
    blurb: "Folders that still hold kept files, biggest first. Excluding one takes its subfolders too.",
    // The tree is this screen's picker, so there is no aggregate table and the
    // contact sheet waits for a folder to be clicked rather than paging the
    // whole remainder the way screen 7 does.
    table: !1,
    tree: !0,
    heading: [],
    // Whatever the tree hands back is already the lowercased form a `dir_under`
    // rule stores, so the row's own path is the value unchanged.
    picker: "Folder tree",
    prompt: "Pick a folder",
    toRule: (n) => ({ column: "dir_under", op: "=", value: n.key })
  }
];
function Mu(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Vr.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Jl(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function Zh(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const zi = { width: "wide", height: "tall", long_edge: "on the long side" };
function wo(n) {
  const { column: t, op: a, value: r } = n;
  if (t in zi)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${zi[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function Jh(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function Eu(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && Jh(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const Zs = (n, t = jt, a = jt, r = jt, s = jt) => {
  var o = Qh(), l = f(o), i = f(l), c = h(l, 2), u = f(c), d = f(u), p = h(u, 2), v = f(p);
  j(
    (g, k) => {
      Ze(l, 1, zo(t()), "svelte-1vgp6n7"), B(i, a()), B(d, g), B(v, k);
    },
    [
      () => r() === void 0 ? "…" : mt(r()),
      () => r() === void 0 ? "" : Bn(s())
    ]
  ), y(n, o);
};
var Qh = /* @__PURE__ */ T('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), $h = /* @__PURE__ */ T('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function eg(n, t) {
  Pt(t, !0);
  let a = ne(t, "counts", 3, null), r = ne(t, "files", 3, null), s = ne(t, "filesAt", 3, null), o = ne(t, "stale", 3, !1), l = ne(t, "busy", 3, !1);
  const i = /* @__PURE__ */ U(() => r() === "loading");
  var c = $h(), u = f(c);
  let d;
  var p = h(f(u), 2), v = f(p);
  Zs(v, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var g = h(v, 2);
  Zs(g, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = h(u, 2), m = h(f(k), 2), _ = f(m);
  let x;
  var E = f(_);
  Zs(E, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var z = h(E, 2);
  Zs(z, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var O = h(_, 2), L = f(O), R = h(m, 2);
  let P;
  var N = f(R);
  {
    var I = (K) => {
      var F = $t("This can take half a minute.");
      y(K, F);
    }, S = (K) => {
      var F = $t("Rules changed since this count. Recounting can take half a minute.");
      y(K, F);
    }, D = (K) => {
      var F = $t();
      j(() => B(F, `Saved rules only, counted at ${s() ?? ""}.`)), y(K, F);
    }, q = (K) => {
      var F = $t("Not counted yet.");
      y(K, F);
    };
    G(N, (K) => {
      e(i) ? K(I) : o() ? K(S, 1) : r() ? K(D, 2) : K(q, -1);
    });
  }
  j(() => {
    d = Ze(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = Ze(_, 1, "svelte-1vgp6n7", null, x, { outdated: o() || e(i) }), O.disabled = e(i), B(L, e(i) ? "Counting…" : "Recount"), P = Ze(R, 1, "svelte-1vgp6n7", null, P, { stale: o() });
  }), V("click", O, function(...K) {
    t.onfiles?.apply(this, K);
  }), y(n, c), zt();
}
Dt(["click"]);
function Tu(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function tg(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function ng(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Au(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Ci = "";
var ag = /* @__PURE__ */ T('<span class="badge"> </span>'), rg = /* @__PURE__ */ T('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), sg = /* @__PURE__ */ T('<button class="link">Name people</button>'), og = /* @__PURE__ */ T('<button class="link">Clear</button>'), lg = /* @__PURE__ */ T('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), ig = /* @__PURE__ */ T('<span class="n"> </span>'), cg = /* @__PURE__ */ T('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), ug = /* @__PURE__ */ T('<p class="quiet svelte-19tg5h7"> </p>'), dg = /* @__PURE__ */ T('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), fg = /* @__PURE__ */ T('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Ru(n, t) {
  Pt(t, !0);
  let a = ne(t, "dimensions", 19, () => []), r = ne(t, "filters", 19, () => ({})), s = ne(t, "onfilter", 3, () => {
  });
  const o = 20, l = {
    kind: 0,
    year: 1,
    month: 1,
    taste: 2,
    person: 2,
    people: 2,
    camera: 3,
    lens: 3,
    ext: 3,
    root: 3,
    orient: 4,
    res: 4,
    size: 4,
    gps: 5,
    pair: 5,
    dup: 5,
    dated: 5
  }, i = (O) => {
    const [L, R] = [
      l[a()[O - 1]?.name],
      l[a()[O].name]
    ];
    return L !== void 0 && R !== void 0 && L !== R;
  };
  let c = /* @__PURE__ */ ee(Nt(Ci)), u = /* @__PURE__ */ ee("");
  const d = (O) => r()[O] ?? [], p = /* @__PURE__ */ U(() => a().find((O) => O.name === e(c)) ?? a().find((O) => d(O.name).length > 0) ?? a().find(({ one: O, options: L }) => !O && L.length > 3) ?? // a list worth a look
  a()[0]), v = /* @__PURE__ */ U(() => e(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ U(() => (e(p)?.options ?? []).filter((O) => e(v).every((L) => O.label.toLowerCase().includes(L))));
  function k(O) {
    w(c, Ci = O, !0), w(u, "");
  }
  function m(O) {
    O.key !== "Escape" || !e(u) || (O.preventDefault(), O.stopPropagation(), w(u, ""));
  }
  var _ = fg(), x = f(_);
  wt(x, 23, a, (O) => O.name, (O, L, R, P) => {
    const N = /* @__PURE__ */ U(() => d(e(L).name).length);
    var I = rg();
    let S;
    var D = f(I), q = f(D), K = h(D, 2);
    {
      var F = (le) => {
        var ve = ag(), ge = f(ve);
        j(() => B(ge, e(N))), y(le, ve);
      };
      G(K, (le) => {
        e(N) && le(F);
      });
    }
    j(
      (le) => {
        S = Ze(I, 1, "item kind svelte-19tg5h7", null, S, le), ue(I, "aria-selected", e(L) === e(p)), ue(I, "data-current", e(L) === e(p)), B(q, e(L).title);
      },
      [
        () => ({
          here: e(L) === e(p),
          starts: i(e(R))
        })
      ]
    ), V("click", I, () => k(e(L).name)), y(O, I);
  });
  var E = h(x, 2);
  {
    var z = (O) => {
      var L = dg(), R = f(L), P = f(R), N = f(P), I = h(P, 2);
      {
        var S = (ge) => {
          var oe = sg();
          V("click", oe, () => location.assign("/people")), y(ge, oe);
        };
        G(I, (ge) => {
          e(p).name === "person" && !gn && ge(S);
        });
      }
      var D = h(I, 2);
      {
        var q = (ge) => {
          var oe = og();
          V("click", oe, () => s()(e(p).name, [])), y(ge, oe);
        }, K = /* @__PURE__ */ U(() => d(e(p).name).length);
        G(D, (ge) => {
          e(K) && ge(q);
        });
      }
      var F = h(R, 2);
      {
        var le = (ge) => {
          var oe = lg();
          j(() => ue(oe, "aria-label", `Search ${e(p).title ?? ""}`)), V("keydown", oe, m), Es(oe, () => e(u), (_e) => w(u, _e)), y(ge, oe);
        };
        G(F, (ge) => {
          e(p).options.length > o && ge(le);
        });
      }
      var ve = h(F, 2);
      wt(
        ve,
        21,
        () => e(g),
        (ge) => ge.value,
        (ge, oe) => {
          const _e = /* @__PURE__ */ U(() => tg(e(p), r(), e(oe).value));
          var W = cg();
          let se;
          var ae = f(W), J = h(ae, 2), ke = f(J), Oe = h(J, 2);
          {
            var ye = (Ee) => {
              var Re = ig(), We = f(Re);
              j((be) => B(We, be), [() => mt(e(oe).count)]), y(Ee, Re);
            };
            G(Oe, (Ee) => {
              e(oe).count !== null && Ee(ye);
            });
          }
          j(() => {
            se = Ze(W, 1, "item", null, se, { on: e(_e) }), ue(W, "role", e(p).one ? "radio" : "checkbox"), ue(W, "aria-checked", e(_e)), ue(W, "title", e(oe).label), Ze(ae, 1, zo(e(p).one ? "tickmark" : "box")), B(ke, e(oe).label);
          }), V("click", W, () => s()(e(p).name, ng(e(p), r(), e(oe).value))), y(ge, W);
        },
        (ge) => {
          var oe = ug(), _e = f(oe);
          j((W) => B(_e, W), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), y(ge, oe);
        }
      ), j(() => {
        ue(L, "aria-label", e(p).title), B(N, e(p).title), ue(ve, "role", e(p).one ? "radiogroup" : null), ue(ve, "aria-label", e(p).one ? e(p).title : null);
      }), y(O, L);
    };
    G(E, (O) => {
      e(p) && O(z);
    });
  }
  y(n, _), zt();
}
Dt(["click", "keydown"]);
const Pu = "photolib.mix";
function vg(n, t) {
  return n[t.name] ?? t.start;
}
function hg(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function zu(n) {
  return Object.keys(n).length > 0;
}
function gg(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function pg(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function mg(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function bg() {
  try {
    const n = JSON.parse(localStorage.getItem(Pu) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function _g(n) {
  try {
    localStorage.setItem(Pu, JSON.stringify(n));
  } catch {
  }
  return n;
}
var wg = /* @__PURE__ */ T('<button class="link">Reset</button>'), yg = /* @__PURE__ */ T('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), xg = /* @__PURE__ */ T('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), kg = /* @__PURE__ */ T('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Cu(n, t) {
  Pt(t, !0);
  let a = ne(t, "groups", 19, () => []), r = ne(t, "mix", 19, () => ({})), s = ne(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ ee(Nt({ ...r() }));
  const l = gu((x) => s()(x), 220);
  Bf(() => l.now(si(e(o))));
  const i = /* @__PURE__ */ U(() => a().flatMap((x) => x.sliders));
  function c(x, E) {
    w(o, hg(e(o), x, E), !0), l(si(e(o)));
  }
  function u(x) {
    w(o, x, !0), l.now(x);
  }
  var d = kg(), p = f(d), v = h(f(p), 2), g = h(v, 2);
  {
    var k = (x) => {
      var E = wg();
      V("click", E, () => u({})), y(x, E);
    }, m = /* @__PURE__ */ U(() => zu(e(o)));
    G(g, (x) => {
      e(m) && x(k);
    });
  }
  var _ = h(p, 2);
  wt(_, 21, a, (x) => x.title, (x, E) => {
    var z = xg(), O = f(z), L = f(O), R = h(O, 2);
    wt(R, 17, () => e(E).sliders, (P) => P.name, (P, N) => {
      const I = /* @__PURE__ */ U(() => vg(e(o), e(N)));
      var S = yg();
      let D;
      var q = f(S), K = f(q), F = h(q, 2);
      let le;
      var ve = f(F);
      j(
        (ge) => {
          ue(S, "title", e(N).about), D = Ze(S, 1, "svelte-1t49skv", null, D, { moved: e(N).name in e(o) }), B(K, e(N).label), le = qt(F, "", le, { "--at": (e(I) + 100) / 200 }), Oa(ve, e(I)), ue(ve, "aria-label", e(N).label), ue(ve, "aria-valuetext", ge);
        },
        [
          () => e(I) === 0 ? "Not counted" : `${Math.abs(e(I))}% ${e(I) < 0 ? "less" : "more"}`
        ]
      ), V("input", ve, (ge) => c(e(N), ge.currentTarget.valueAsNumber)), V("dblclick", ve, () => c(e(N), e(N).start)), y(P, S);
    }), j(() => B(L, e(E).title)), y(x, z);
  }), V("click", v, () => u(mg(e(i)))), y(n, d), zt();
}
Dt(["click", "input", "dblclick"]);
var Sg = /* @__PURE__ */ T('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function fs(n, t) {
  Pt(t, !0);
  let a = ne(t, "left", 3, 0), r = /* @__PURE__ */ ee(null);
  bn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Sg();
  let o;
  var l = f(s);
  Ls(l, () => t.children), Mn(s, (i) => w(r, i), () => e(r)), un(s, (i) => dn?.(i)), j(() => {
    ue(s, "aria-label", t.label), o = qt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), V("keydown", s, function(...i) {
    Kl?.apply(this, i);
  }), oa(1, s, () => bo, () => ({ duration: 180 })), oa(2, s, () => bo, () => ({ duration: 110 })), y(n, s), zt();
}
Dt(["keydown"]);
var Mg = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), Eg = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), Tg = /* @__PURE__ */ T('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Ag = /* @__PURE__ */ T("<!> <!>", 1), Rg = /* @__PURE__ */ T('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Pg = /* @__PURE__ */ T('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Ou(n, t) {
  Pt(t, !0);
  let a = ne(t, "offered", 3, null), r = ne(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ne(t, "none", 3, !1), o = ne(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ U(() => a()?.levels ?? []), i = /* @__PURE__ */ U(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ ee(null);
  function u(z) {
    const O = { ...t.stacking, ...z };
    r().photos > 0 ? w(c, O, !0) : o()(O);
  }
  function d(z) {
    z !== e(i) && u({ level: z === a().default ? null : z });
  }
  var p = Pg(), v = f(p), g = h(f(v), 2);
  let k;
  var m = h(v, 2);
  {
    var _ = (z) => {
      var O = Ag(), L = Je(O);
      {
        var R = (I) => {
          var S = Eg(), D = h(f(S), 2);
          wt(D, 21, () => e(l), (F) => F.value, (F, le) => {
            var ve = Mg();
            let ge;
            var oe = f(ve);
            j(() => {
              ge = Ze(ve, 1, "segment", null, ge, { on: e(le).value === e(i) }), ue(ve, "aria-checked", e(le).value === e(i)), B(oe, e(le).label);
            }), V("click", ve, () => d(e(le).value)), y(F, ve);
          });
          var q = h(D, 2), K = f(q);
          j((F) => B(K, F), [
            () => e(l).find((F) => F.value === e(i))?.hint ?? ""
          ]), y(I, S);
        };
        G(L, (I) => {
          e(l).length && I(R);
        });
      }
      var P = h(L, 2);
      {
        var N = (I) => {
          var S = Tg();
          y(I, S);
        };
        G(P, (I) => {
          s() && I(N);
        });
      }
      y(z, O);
    };
    G(m, (z) => {
      t.stacking.on && z(_);
    });
  }
  var x = h(m, 2);
  {
    var E = (z) => {
      var O = Rg(), L = f(O), R = f(L), P = h(L, 2), N = f(P), I = h(N, 2);
      j(
        (S) => B(R, `This clears your selection of ${S ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => mt(r().photos)]
      ), V("click", N, () => w(c, null)), V("click", I, () => {
        const S = e(c);
        w(c, null), o()(S);
      }), y(z, O);
    };
    G(x, (z) => {
      e(c) && z(E);
    });
  }
  j(() => {
    ue(v, "aria-checked", t.stacking.on), k = Ze(g, 1, "switch", null, k, { on: t.stacking.on });
  }), V("click", v, () => u({ on: !t.stacking.on })), y(n, p), zt();
}
Dt(["click"]);
const cn = 4, $r = 220, Lu = 380, yo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Oi = 384, zg = 0.9;
function Cg(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= Oi ? !1 : Math.max(t, a) * r >= Oi * zg;
}
const Og = 3;
function Nu(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (yo[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function No(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Ql = 28, El = 34, Lg = 24, xo = 28, Iu = 14, Li = 6, Ng = 2, Ig = 0.375, Dg = 0.95, Fg = 2e-3, jg = 0.01, Bg = 0.12, Hg = 960, qg = 0.02, Yg = 800, Ug = 640, Wg = 1.5, Kg = 3, $l = 8;
function Na(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + $l && s < n.length; s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Ni = 2 ** 20;
function Gg(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && t > 0 ? Na(n, t - 1, s) : void 0;
  for (let p = t; p < n.length; p++) {
    const v = Math.round(No(n[p]) * Ni) / Ni, g = s ? Na(n, p, s) : u;
    l[p - t + 1] = l[p - t] + v, i[p - t + 1] = i[p - t] + v * Nu(r, n[p]), c[p - t + 1] = c[p - t] + (g === u ? 0 : 1), u = g;
  }
  const d = (p, v) => c[v - t] - c[p - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (p, v) => l[v - t] - l[p - t],
    /** How many days start from `a` up to `b`. */
    started: d,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (p) => d(p, p + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(p, v) {
      const g = d(p + 1, v), k = o ? (xo + cn) * d(p, v) + Iu * g : (Ql - cn) * g;
      return (a - cn * (v - p - 1) - k + i[v - t] - i[p - t]) / (l[v - t] - l[p - t]);
    }
  };
}
function Vg(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let m = n, _; m < t; m = _) {
    for (_ = m + 1; _ < t && !l(_); ) _++;
    (s || !l(m) || o(m, _) < a * Dg) && u.fill(1, m - n, _ - n);
  }
  const d = (m) => m === n || m === t || l(m) || u[m - n] === 1, p = new Float64Array(c + 1).fill(1 / 0), v = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  p[0] = 0;
  for (let m = n + 1; m <= t; m++) {
    if (!d(m)) continue;
    const _ = m === t ? r : l(m), x = u[m - 1 - n];
    for (let E = m - 1; E >= n && !(u[E - n] !== x || x && !s && i(E + 1, m)); E--) {
      if (!d(E)) continue;
      const z = o(E, m);
      let O = Math.log(z / a) ** 2;
      if (z < a && O >= p[m - n]) break;
      let L = 0;
      if (z > a) {
        const P = Fg + (_ ? jg : Bg) * (1 - a / z);
        m === t && !r ? O = 0 : !s && P < O && ([O, L] = [P, 1]);
      }
      s && !l(E) && i(E + 1, m) && (O += qg);
      const R = p[E - n] + O;
      R < p[m - n] && (p[m - n] = R, v[m - n] = E, g[m - n] = L);
    }
  }
  const k = [];
  for (let m = t; m > n; m = k[0].from) {
    const _ = v[m - n];
    k.unshift({ from: _, to: m, height: o(_, m), short: g[m - n] === 1 });
  }
  return k;
}
function Xg(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - $l, d = Gg(n, t, a, o, l, i), p = a <= Ug && c >= Lu, v = p ? a * Wg : c / (1 + Ig * c / a), g = p ? a * Kg : Yg, k = a <= Hg;
  let m = t, _ = t;
  for (; m < u; ) {
    for (; _ < u && d.wide(m, _) * v < a * Li; ) _++;
    const x = d.wide(m, _) * v < a * Li;
    if (x && !r) break;
    const E = Vg(m, _, v, x, k, d);
    x || (E.length = Math.max(1, E.length - Ng));
    for (const z of E) {
      const O = z.short || z.height > g;
      s(z.from, z.to, Math.round(O ? v : z.height), O), m = z.to;
    }
  }
  return m;
}
function lo(n, t, a, r, s, o, l = null, i = !1, c = $r) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + cn : 0;
  return Xg(t, a, r, s, (v, g, k, m = !1) => {
    const _ = [];
    for (let E = v; l && E < g; E++) {
      const z = Na(t, E, l), O = E > 0 ? Na(t, E - 1, l) : void 0;
      z !== O && _.push({ at: E, day: z, month: O === void 0 || z?.slice(0, 7) !== O?.slice(0, 7) });
    }
    const x = _.length && !i ? El + (v > 0 ? Lg : 0) : 0;
    n.push({ top: d + x, height: k, from: v, to: g, lead: x, loose: m, days: _, beside: i }), d += x + k + cn;
  }, o, l, i, c);
}
function Fa(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += xo + cn + (l > n.from ? Iu : 0) : l > n.from && (o += Ql - cn));
    const i = Nu(r, t[l]), c = Math.round(No(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + cn;
  }
  return s;
}
function Qo(n, t, a, r) {
  if (!n.days.length) return [];
  const s = Fa(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - cn - xo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: xo, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - Ql / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - El, height: El };
  });
}
function Zg(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function _s(n, t) {
  return yo[n] ? Zg(t, yo[n].steps.length) : [];
}
function ei(n, t, a, r) {
  const { steps: s, lean: o } = yo[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, p = (v) => ({ y: -v - r * (1 - d) / 2, s: d });
    return { rest: p(i), open: p(i + Og * (u + 1) / t) };
  });
}
function $o(n, t, a, r, s) {
  const o = kn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = n[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of Fa(c, t, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function kn(n, t, a) {
  if (!n.length) return null;
  let r = 0, s = n.length - 1;
  for (; r < s; ) {
    const l = r + s >> 1;
    n[l].top + n[l].height < t ? r = l + 1 : s = l;
  }
  const o = r;
  for (s = n.length - 1; r < s; ) {
    const l = r + s + 1 >> 1;
    n[l].top <= a ? r = l : s = l - 1;
  }
  return [o, Math.max(o, r)];
}
const Xr = [95, 125, 165, $r, 290, Lu], ti = Xr.flatMap((n, t) => t ? [Math.round(Math.sqrt(Xr[t - 1] * n)), n] : [n]);
function Hr(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return ti.reduce((a, r) => t(r) < t(a) ? r : a);
}
const Ts = Xr[0], ni = Xr[Xr.length - 1], Du = "photos.zoom";
function xs(n, t, a = Xr) {
  const r = Hr(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Fu(n) {
  return 100 * Math.log(n / Ts) / Math.log(ni / Ts);
}
function ju(n) {
  return Math.round(Ts * (ni / Ts) ** (n / 100));
}
function Jg() {
  const n = Number(localStorage.getItem(Du));
  return n >= Ts && n <= ni ? n : $r;
}
function Qg(n) {
  return localStorage.setItem(Du, String(n)), n;
}
var $g = /* @__PURE__ */ T('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), ep = /* @__PURE__ */ T('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Ii(n, t) {
  Pt(t, !0);
  const a = (p, v = jt, g = jt, k = jt, m = jt, _ = jt, x = jt, E = jt, z = jt) => {
    const O = /* @__PURE__ */ U(() => xs(t.size, v()));
    var L = $g(), R = f(L), P = f(R);
    j(() => {
      ue(L, "title", k()), ue(L, "aria-label", g()), ue(L, "aria-disabled", e(O) === null), ue(P, "x", m()), ue(P, "y", _()), ue(P, "width", x()), ue(P, "height", E()), ue(P, "rx", z());
    }), V("click", L, () => e(O) !== null && t.onzoom(e(O))), y(p, L);
  }, r = /* @__PURE__ */ U(() => Fu(t.size));
  function s(p) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[p.key];
    if (!v) return;
    p.preventDefault();
    const g = xs(t.size, v, ti);
    g !== null && t.onzoom(g);
  }
  var o = ep(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = h(l, 2);
  let c;
  var u = h(f(i), 6), d = h(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), j(
    (p) => {
      c = qt(i, "", c, { "--at": e(r) / 100 }), ue(u, "aria-valuetext", `${p ?? ""} pixels tall`), Oa(u, e(r));
    },
    [() => Hr(t.size)]
  ), V("keydown", u, s), V("input", u, (p) => t.onzoom(ju(p.currentTarget.valueAsNumber))), y(n, o), zt();
}
Dt(["click", "keydown", "input"]);
var tp = /* @__PURE__ */ T('<span class="badge"> </span>'), np = /* @__PURE__ */ T("Filters<!>", 1), ap = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), rp = /* @__PURE__ */ T('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), sp = /* @__PURE__ */ T('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), op = /* @__PURE__ */ T('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), lp = /* @__PURE__ */ T('<button class="link svelte-zne36e">Clear all</button>'), ip = /* @__PURE__ */ T("<div><!> <!></div>"), cp = /* @__PURE__ */ T('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), up = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), dp = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), fp = /* @__PURE__ */ T('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), vp = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), hp = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Sign out</span></button>'), gp = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), pp = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col=""><!></div>'), mp = /* @__PURE__ */ T('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), bp = /* @__PURE__ */ T('<button class="menu go">Stack these</button>'), _p = /* @__PURE__ */ T('<button class="menu go"> </button>'), wp = /* @__PURE__ */ T('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), yp = /* @__PURE__ */ T('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), xp = /* @__PURE__ */ T('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), kp = /* @__PURE__ */ T('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Sp(n, t) {
  Pt(t, !0);
  const a = (fe, Ce = jt, st) => {
    let Fe = /* @__PURE__ */ Ps(() => Pl(st?.(), !1));
    var Qe = ap();
    let ht;
    var gt = f(Qe);
    {
      var dt = (_t) => {
        var pt = $t();
        j(() => B(pt, e(Ee))), y(_t, pt);
      }, lt = (_t) => {
        var pt = $t("Style");
        y(_t, pt);
      }, kt = (_t) => {
        var pt = np(), At = h(Je(pt));
        {
          var Rt = (St) => {
            var sn = tp(), Vt = f(sn);
            j(() => B(Vt, e(Re))), y(St, sn);
          };
          G(At, (St) => {
            e(Re) && St(Rt);
          });
        }
        y(_t, pt);
      }, yt = (_t) => {
        var pt = $t();
        j(() => B(pt, i().on ? "Stacks" : "Stacks off")), y(_t, pt);
      };
      G(gt, (_t) => {
        Ce() === "sort" ? _t(dt) : Ce() === "mix" ? _t(lt, 1) : Ce() === "filters" ? _t(kt, 2) : _t(yt, -1);
      });
    }
    j(() => {
      ht = Ze(Qe, 1, "menu svelte-zne36e", null, ht, { open: e(_e) === Ce(), on: e(Fe) }), ue(Qe, "aria-expanded", e(_e) === Ce());
    }), V("click", Qe, (_t) => Ge(Ce(), _t)), y(fe, Qe);
  };
  let r = ne(t, "facets", 3, null), s = ne(t, "filters", 19, () => ({})), o = ne(t, "sort", 3, "newest"), l = ne(t, "dates", 3, null), i = ne(t, "stacking", 19, () => ({ on: !1, level: null })), c = ne(t, "total", 3, null), u = ne(t, "tiles", 3, null), d = ne(t, "stacked", 3, null), p = ne(t, "loading", 3, !1), v = ne(t, "day", 3, null), g = ne(t, "selecting", 3, !1), k = ne(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = ne(t, "onfilter", 3, () => {
  }), _ = ne(t, "onsort", 3, () => {
  }), x = ne(t, "mixes", 3, null), E = ne(t, "mix", 19, () => ({})), z = ne(t, "onmix", 3, () => {
  }), O = ne(t, "ondates", 3, () => {
  }), L = ne(t, "onstack", 3, () => {
  }), R = ne(t, "onzoom", 3, () => {
  }), P = ne(t, "onclear", 3, () => {
  }), N = ne(t, "onday", 3, () => {
  }), I = ne(t, "onleaveday", 3, () => {
  }), S = ne(t, "onselecting", 3, () => {
  }), D = ne(t, "oncopy", 3, () => {
  }), q = ne(t, "ondeselect", 3, () => {
  }), K = ne(t, "onstackthese", 3, null), F = ne(t, "ontakeout", 3, null), le = ne(t, "seeingOut", 3, !1), ve = ne(t, "fixing", 3, !1), ge = ne(t, "ontriage", 3, () => {
  }), oe = ne(t, "onsignout", 3, null), _e = /* @__PURE__ */ ee(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), W = /* @__PURE__ */ ee(null), se = /* @__PURE__ */ ee(0), ae = /* @__PURE__ */ ee(null);
  const J = /* @__PURE__ */ U(() => u() ?? c()), ke = /* @__PURE__ */ U(() => i().on ? d() ?? 0 : 0), Oe = /* @__PURE__ */ U(() => Tu(r(), s())), ye = /* @__PURE__ */ U(() => r()?.sorts ?? []), Ee = /* @__PURE__ */ U(() => e(ye).find((fe) => fe.value === o())?.label ?? o()), Re = /* @__PURE__ */ U(() => Object.values(s()).reduce((fe, Ce) => fe + Ce.length, 0)), We = /* @__PURE__ */ U(() => Au(e(Oe), s()));
  function be(fe) {
    m()(fe.dimension, s()[fe.dimension].filter((Ce) => Ce !== fe.value));
  }
  let Pe = /* @__PURE__ */ ee(!1);
  const Z = /* @__PURE__ */ U(() => e(_e) === "filters" ? e(Pe) : e(We).length > 0), ie = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, qe = /* @__PURE__ */ U(() => Math.min(ie[e(_e)] ?? 0, e(se))), Ve = /* @__PURE__ */ U(() => Math.max(0, Math.min((e(ae)?.offsetLeft ?? 0) - 13, e(se) - e(qe))));
  function Ge(fe, Ce) {
    w(ae, Ce.currentTarget, !0), w(Pe, e(We).length > 0), w(_e, e(_e) === fe ? "" : fe, !0);
  }
  function je() {
    w(_e, ""), e(ae)?.focus({ preventScroll: !0 });
  }
  function ot(fe) {
    fe.key === "Escape" && e(_e) && je();
  }
  function et(fe) {
    e(_e) && !fe.target.closest(".popover, [aria-haspopup]") && w(_e, "");
  }
  function tt(fe) {
    e(_e) && !fe.target.closest(".popover, [aria-haspopup]") && w(_e, "");
  }
  It(() => {
    v()?.day, w(_e, "");
  }), bn(() => {
    const fe = new ResizeObserver(([Ce]) => {
      const st = Math.round(Ce.borderBoxSize?.[0]?.blockSize ?? Ce.contentRect.height);
      document.documentElement.style.setProperty("--header-h", st + "px");
    });
    return fe.observe(e(W)), () => {
      fe.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ft = kp();
  Tt("keydown", en, ot), Tt("pointerdown", en, et), Tt("focusin", en, tt);
  var xt = Je(ft), Ne = f(xt), Ke = f(Ne);
  let de;
  var ce = f(Ke), xe = f(ce), Se = f(xe), ut = h(xe, 2), bt = f(ut), Lt = h(ut, 2);
  {
    var Q = (fe) => {
      var Ce = rp(), st = h(Je(Ce), 2), Fe = f(st), Qe = h(st, 2), ht = f(Qe);
      j(
        (gt) => {
          B(Fe, gt), B(ht, e(ke) === 1 ? "stack" : "stacks");
        },
        [() => mt(e(ke))]
      ), y(fe, Ce);
    };
    G(Lt, (fe) => {
      e(ke) && fe(Q);
    });
  }
  un(Ke, (fe) => dn?.(fe));
  var re = h(Ne, 2), Te = f(re);
  let ze;
  var nt = f(Te);
  {
    var vt = (fe) => {
      var Ce = sp(), st = Je(Ce), Fe = f(st), Qe = h(st, 2), ht = f(Qe), gt = h(ht, 2), dt = f(gt), lt = h(gt, 2), kt = h(Qe, 2), yt = f(kt);
      a(yt, () => "stacks", () => !i().on);
      var _t = h(yt, 2);
      Ii(_t, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var pt = h(_t, 2);
      Ml(pt, {}), j(
        (At, Rt, St) => {
          ue(ht, "title", At), ht.disabled = !v().previous, B(dt, Rt), ue(lt, "title", St), lt.disabled = !v().next;
        },
        [
          () => v().previous ? Da(v().previous) : "No earlier photos",
          () => Da(v().day),
          () => v().next ? Da(v().next) : "No later photos"
        ]
      ), V("click", Fe, () => I()()), V("click", ht, () => N()(v().previous)), V("click", lt, () => N()(v().next)), y(fe, Ce);
    }, Ie = (fe) => {
      var Ce = cp(), st = Je(Ce), Fe = f(st);
      a(Fe, () => "sort");
      var Qe = h(Fe, 2);
      {
        var ht = (Vt) => {
          {
            let fn = /* @__PURE__ */ U(() => zu(E()));
            a(Vt, () => "mix", () => e(fn));
          }
        };
        G(Qe, (Vt) => {
          x() && Vt(ht);
        });
      }
      var gt = h(Qe, 2);
      a(gt, () => "filters", () => e(Re) > 0);
      var dt = h(gt, 2);
      a(dt, () => "stacks", () => !i().on);
      var lt = h(dt, 2);
      let kt;
      var yt = h(lt, 2);
      {
        var _t = (Vt) => {
          var fn = ip();
          let Me;
          var Ue = f(fn);
          wt(Ue, 17, () => e(We), (Bt) => Bt.dimension + " " + Bt.value, (Bt, Ht) => {
            var Jt = op(), Pn = f(Jt), xa = f(Pn);
            j(() => {
              ue(Jt, "title", `${e(Ht).title ?? ""}: ${e(Ht).label ?? ""}`), ue(Jt, "aria-label", `Remove ${e(Ht).title ?? ""}: ${e(Ht).label ?? ""}`), B(xa, e(Ht).label);
            }), V("click", Jt, () => be(e(Ht))), y(Bt, Jt);
          });
          var rt = h(Ue, 2);
          {
            var Mt = (Bt) => {
              var Ht = lp();
              V("click", Ht, () => P()()), y(Bt, Ht);
            };
            G(rt, (Bt) => {
              e(We).length > 1 && Bt(Mt);
            });
          }
          j(() => Me = Ze(fn, 1, "chips svelte-zne36e", null, Me, { waiting: !e(Z) })), y(Vt, fn);
        };
        G(yt, (Vt) => {
          (e(We).length || e(Z)) && Vt(_t);
        });
      }
      var pt = h(st, 2), At = f(pt);
      Ii(At, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var Rt = h(At, 2);
      Ml(Rt, {});
      var St = h(Rt, 2);
      let sn;
      j(() => {
        kt = Ze(lt, 1, "menu svelte-zne36e", null, kt, { on: g() }), ue(lt, "aria-checked", g()), sn = Ze(St, 1, "menu round svelte-zne36e", null, sn, { open: e(_e) === "more" }), ue(St, "aria-expanded", e(_e) === "more");
      }), V("click", lt, () => S()(!g())), V("click", St, (Vt) => Ge("more", Vt)), y(fe, Ce);
    };
    G(nt, (fe) => {
      v() ? fe(vt) : fe(Ie, -1);
    });
  }
  un(Te, (fe) => dn?.(fe));
  var Y = h(Te, 2);
  {
    var pe = (fe) => {
      fs(fe, {
        label: "Sort",
        get left() {
          return e(Ve);
        },
        get width() {
          return e(qe);
        },
        children: (Ce, st) => {
          var Fe = vp(), Qe = Je(Fe);
          wt(Qe, 23, () => e(ye), (dt) => dt.value, (dt, lt, kt) => {
            var yt = up();
            let _t;
            var pt = f(yt), At = f(pt);
            j(() => {
              _t = Ze(yt, 1, "item svelte-zne36e", null, _t, {
                pair: e(kt) > 0 && e(kt) % 2 === 0,
                on: e(lt).value === o()
              }), ue(yt, "aria-checked", e(lt).value === o()), ue(yt, "data-current", e(lt).value === o()), B(At, e(lt).label);
            }), V("click", yt, () => {
              _()(e(lt).value), je();
            }), y(dt, yt);
          });
          var ht = h(Qe, 2);
          {
            var gt = (dt) => {
              var lt = fp(), kt = h(f(lt), 2);
              wt(kt, 21, () => Yl, (yt) => yt.value, (yt, _t) => {
                var pt = dp();
                let At;
                var Rt = f(pt);
                j(() => {
                  At = Ze(pt, 1, "segment", null, At, { on: e(_t).value === l() }), ue(pt, "aria-checked", e(_t).value === l()), B(Rt, e(_t).label);
                }), V("click", pt, () => O()(e(_t).value)), y(yt, pt);
              }), y(dt, lt);
            };
            G(ht, (dt) => {
              l() !== null && dt(gt);
            });
          }
          y(Ce, Fe);
        },
        $$slots: { default: !0 }
      });
    }, Le = (fe) => {
      fs(fe, {
        label: "Style",
        get left() {
          return e(Ve);
        },
        get width() {
          return e(qe);
        },
        children: (Ce, st) => {
          Cu(Ce, {
            get groups() {
              return x();
            },
            get mix() {
              return E();
            },
            get onmix() {
              return z();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Ye = (fe) => {
      fs(fe, {
        label: "Filters",
        get left() {
          return e(Ve);
        },
        get width() {
          return e(qe);
        },
        children: (Ce, st) => {
          Ru(Ce, {
            get dimensions() {
              return e(Oe);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return m();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Xe = (fe) => {
      fs(fe, {
        label: "Stacks",
        get left() {
          return e(Ve);
        },
        get width() {
          return e(qe);
        },
        children: (Ce, st) => {
          {
            let Fe = /* @__PURE__ */ U(() => r()?.stacking), Qe = /* @__PURE__ */ U(() => !p() && c() !== null && c() === u());
            Ou(Ce, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Fe);
              },
              get selected() {
                return k();
              },
              get none() {
                return e(Qe);
              },
              get onstack() {
                return L();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, te = (fe) => {
      fs(fe, {
        label: "More",
        get left() {
          return e(Ve);
        },
        get width() {
          return e(qe);
        },
        children: (Ce, st) => {
          var Fe = pp(), Qe = f(Fe);
          {
            var ht = (dt) => {
              var lt = hp();
              V("click", lt, () => oe()()), y(dt, lt);
            }, gt = (dt) => {
              var lt = gp(), kt = Je(lt), yt = h(kt, 2), _t = h(yt, 2), pt = h(_t, 2);
              V("click", kt, () => location.assign("/add")), V("click", yt, () => location.assign("/people")), V("click", _t, () => ge()()), V("click", pt, () => location.assign("/out")), y(dt, lt);
            };
            G(Qe, (dt) => {
              oe() ? dt(ht) : dt(gt, -1);
            });
          }
          y(Ce, Fe);
        },
        $$slots: { default: !0 }
      });
    };
    G(Y, (fe) => {
      e(_e) === "sort" ? fe(pe) : e(_e) === "mix" && x() ? fe(Le, 1) : e(_e) === "filters" ? fe(Ye, 2) : e(_e) === "stacks" ? fe(Xe, 3) : e(_e) === "more" && fe(te, 4);
    });
  }
  Mn(xt, (fe) => w(W, fe), () => e(W));
  var me = h(xt, 2);
  {
    var Be = (fe) => {
      var Ce = xp(), st = f(Ce);
      {
        var Fe = (ht) => {
          var gt = wp(), dt = Je(gt), lt = f(dt), kt = f(lt), yt = h(lt, 2), _t = f(yt), pt = h(yt, 2);
          {
            var At = (Ue) => {
              var rt = mp(), Mt = h(Je(rt), 2), Bt = f(Mt), Ht = h(Mt, 2), Jt = f(Ht);
              j(
                (Pn) => {
                  B(Bt, Pn), B(Jt, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => mt(k().stacks)]
              ), y(Ue, rt);
            };
            G(pt, (Ue) => {
              k().stacks && Ue(At);
            });
          }
          var Rt = h(dt, 2);
          {
            var St = (Ue) => {
              var rt = bp();
              j(() => rt.disabled = ve()), V("click", rt, () => K()()), y(Ue, rt);
            };
            G(Rt, (Ue) => {
              K() && Ue(St);
            });
          }
          var sn = h(Rt, 2);
          {
            var Vt = (Ue) => {
              var rt = _p(), Mt = f(rt);
              j(() => {
                rt.disabled = ve(), B(Mt, le() ? "Put back" : "Take out");
              }), V("click", rt, () => F()()), y(Ue, rt);
            };
            G(sn, (Ue) => {
              F() && Ue(Vt);
            });
          }
          var fn = h(sn, 2), Me = h(fn, 2);
          j(
            (Ue) => {
              B(kt, Ue), B(_t, k().photos === 1 ? "photo" : "photos");
            },
            [() => mt(k().photos)]
          ), V("click", fn, () => D()()), V("click", Me, () => q()()), y(ht, gt);
        }, Qe = (ht) => {
          var gt = yp(), dt = h(Je(gt), 2);
          V("click", dt, () => S()(!1)), y(ht, gt);
        };
        G(st, (ht) => {
          k().photos ? ht(Fe) : ht(Qe, -1);
        });
      }
      un(Ce, (ht) => dn?.(ht)), oa(1, Ce, () => _o, () => ({ duration: 180 })), oa(2, Ce, () => _o, () => ({ duration: 120 })), y(fe, Ce);
    };
    G(me, (fe) => {
      g() && !v() && fe(Be);
    });
  }
  j(
    (fe) => {
      de = Ze(Ke, 1, "glass lifts tally svelte-zne36e", null, de, { paired: i().on, loading: p() }), ue(Ke, "aria-busy", p()), B(Se, fe), B(bt, e(J) === 1 ? "photo" : "photos"), ze = Ze(Te, 1, "glass lifts bar svelte-zne36e", null, ze, { chipped: e(Z) });
    },
    [() => e(J) === null ? "…" : mt(e(J))]
  ), er(re, "clientWidth", (fe) => w(se, fe)), y(n, ft), zt();
}
Dt(["click"]);
function Mp(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Ep(n, { delay: t = 0, duration: a = 400, easing: r = Mp, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (x) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${x[0].toUpperCase()}${x.slice(1)}`
    )
  ), p = parseFloat(o[`padding${d[0]}`]), v = parseFloat(o[`padding${d[1]}`]), g = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), m = parseFloat(
    o[`border${d[0]}Width`]
  ), _ = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (x) => `overflow: hidden;opacity: ${Math.min(x * 20, 1) * l};${i}: ${x * c}px;padding-${u[0]}: ${x * p}px;padding-${u[1]}: ${x * v}px;margin-${u[0]}: ${x * g}px;margin-${u[1]}: ${x * k}px;border-${u[0]}-width: ${x * m}px;border-${u[1]}-width: ${x * _}px;min-${i}: 0`
  };
}
var Tp = /* @__PURE__ */ Nn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function As(n, t) {
  const a = {
    sort: "M7 5v14M7 19l-3.2-3.2M7 19l3.2-3.2M17 19V5M17 5l-3.2 3.2M17 5l3.2 3.2",
    filter: "M4 7h16M7 12h10M10 17h4",
    mix: "M4 7h8M16.5 7H20M4 17h3.5M12 17h8M14.2 4.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM9.8 14.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z",
    stacks: "M7.5 4.5h9M5.8 8h12.4M6 11.5h12a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2z",
    select: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM8.3 12.3l2.6 2.6 4.9-5.3",
    close: "M6 6l12 12M18 6 6 18",
    back: "M14.5 5 7.5 12l7 7",
    next: "M9.5 5l7 7-7 7",
    moon: "M19.5 14.2A8 8 0 1 1 9.8 4.5a6.4 6.4 0 0 0 9.7 9.7z",
    sun: "M12 7.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4zM12 2.8v1.8M12 19.4v1.8M2.8 12h1.8M19.4 12h1.8M5.5 5.5l1.3 1.3M17.2 17.2l1.3 1.3M5.5 18.5l1.3-1.3M17.2 6.8l1.3-1.3",
    out: "M10.2 4.5H7a2.2 2.2 0 0 0-2.2 2.2v10.6A2.2 2.2 0 0 0 7 19.5h3.2M15.2 8l4 4-4 4M19 12h-8.8",
    zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.3 15.3 20 20M10.5 7.9v5.2M7.9 10.5h5.2",
    smaller: "M9.1 8.9h5.8a1.6 1.6 0 0 1 1.6 1.6v3a1.6 1.6 0 0 1-1.6 1.6H9.1a1.6 1.6 0 0 1-1.6-1.6v-3a1.6 1.6 0 0 1 1.6-1.6z",
    larger: "M5.6 5.9h12.8a2.6 2.6 0 0 1 2.6 2.6v7a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 15.5v-7a2.6 2.6 0 0 1 2.6-2.6z"
  };
  var r = Tp(), s = f(r);
  j(() => ue(s, "d", a[t.name])), y(n, r);
}
var Ap = /* @__PURE__ */ T('<div role="dialog" tabindex="-1"><!></div>');
function vs(n, t) {
  Pt(t, !0);
  let a = ne(t, "slim", 3, !1), r = /* @__PURE__ */ ee(null);
  bn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (p) => {
        const v = (1 - p) ** 3;
        return `opacity: ${Math.min(1, p * 1.6)}; transform: translateY(${10 * v}px) scale(${1 - 0.1 * v})`;
      }
    };
  }
  var o = Ap();
  let l;
  var i = f(o);
  Ls(i, () => t.children), Mn(o, (c) => w(r, c), () => e(r)), un(o, (c) => dn?.(c)), j(() => {
    l = Ze(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ue(o, "aria-label", t.label);
  }), V("keydown", o, function(...c) {
    Kl?.apply(this, c);
  }), oa(1, o, () => s, () => ({ duration: 240 })), oa(2, o, () => s, () => ({ duration: 120 })), y(n, o), zt();
}
Dt(["keydown"]);
var Rp = /* @__PURE__ */ T('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function Pp(n, t) {
  Pt(t, !0);
  let a = /* @__PURE__ */ ee(!1);
  const r = /* @__PURE__ */ U(() => Fu(t.size) / 100);
  function s(m) {
    const _ = xs(t.size, m);
    _ !== null && t.onzoom(_);
  }
  function o(m) {
    const _ = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[m.key];
    _ && (m.preventDefault(), m.stopPropagation(), s(_));
  }
  var l = Rp();
  let i, c;
  var u = f(l), d = f(u);
  As(d, { name: "smaller" });
  var p = h(u, 2), v = h(f(p), 4), g = h(p, 2), k = f(g);
  As(k, { name: "larger" }), j(
    (m, _) => {
      i = Ze(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = qt(l, "", c, { "--at": e(r) }), u.disabled = m, ue(v, "aria-valuetext", `${t.size ?? ""} pixels tall`), Oa(v, e(r) * 100), g.disabled = _;
    },
    [
      () => xs(t.size, -1) === null,
      () => xs(t.size, 1) === null
    ]
  ), V("click", u, () => s(-1)), V("input", v, (m) => t.onzoom(ju(m.currentTarget.valueAsNumber))), V("keydown", v, o), V("pointerdown", v, () => w(a, !0)), V("pointerup", v, () => w(a, !1)), Tt("pointercancel", v, () => w(a, !1)), V("change", v, () => w(a, !1)), V("click", g, () => s(1)), y(n, l), zt();
}
Dt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const zr = (n, t = jt, a = jt, r = jt, s) => {
  let o = /* @__PURE__ */ Ps(() => Pl(s?.(), !1));
  var l = Op(), i = f(l);
  As(i, {
    get name() {
      return t();
    }
  }), j(() => {
    ue(l, "aria-label", a()), l.disabled = e(o);
  }), V("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(n, l);
}, Di = (n, t = jt, a = jt, r = jt, s = jt) => {
  var o = Ip();
  wt(o, 21, a, (l) => l.value, (l, i) => {
    var c = Np();
    let u;
    var d = f(c);
    j(() => {
      u = Ze(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ue(c, "aria-checked", e(i).value === r()), B(d, e(i).label);
    }), V("click", c, () => s()(e(i).value)), y(l, c);
  }), j(() => ue(o, "aria-label", t())), y(n, o);
};
var zp = /* @__PURE__ */ T('<span class="badge svelte-cmxzsd"> </span>'), Cp = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <!></button>'), Op = /* @__PURE__ */ T('<button class="tool svelte-cmxzsd"><!></button>'), Lp = /* @__PURE__ */ T("<!> <!> <!>", 1), Np = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), Ip = /* @__PURE__ */ T('<div class="segments" role="radiogroup" data-row=""></div>'), Dp = /* @__PURE__ */ T('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), Fp = /* @__PURE__ */ T('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), jp = /* @__PURE__ */ T('<div class="chips svelte-cmxzsd"></div>'), Bp = /* @__PURE__ */ T('<small class="svelte-cmxzsd"> </small>'), Hp = /* @__PURE__ */ T('<strong class="svelte-cmxzsd"> </strong> <!>', 1), qp = /* @__PURE__ */ T('<strong class="svelte-cmxzsd">Tap photos</strong>'), Yp = /* @__PURE__ */ T('<button class="word go svelte-cmxzsd">Stack</button>'), Up = /* @__PURE__ */ T('<button class="word go svelte-cmxzsd"> </button>'), Wp = /* @__PURE__ */ T('<button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), Kp = /* @__PURE__ */ T('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Gp = /* @__PURE__ */ T("<!> <!> <!> <!>", 1), Vp = /* @__PURE__ */ T("<!> <!> <!> <!> <!>", 1), Xp = /* @__PURE__ */ T('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Zp = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Jp = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Qp = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><!></section>'), $p = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), e1 = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), t1 = /* @__PURE__ */ T('<div class="styles svelte-cmxzsd"><!></div>'), n1 = /* @__PURE__ */ T('<div class="stacks svelte-cmxzsd"><!></div>'), a1 = /* @__PURE__ */ T('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function r1(n, t) {
  Pt(t, !0);
  const a = (te, me = jt, Be = jt, fe = jt, Ce) => {
    let st = /* @__PURE__ */ Ps(() => Pl(Ce?.(), 0));
    var Fe = Cp();
    let Qe;
    var ht = f(Fe);
    As(ht, {
      get name() {
        return Be();
      }
    });
    var gt = h(ht, 2);
    {
      var dt = (lt) => {
        var kt = zp(), yt = f(kt);
        j(() => B(yt, e(st))), y(lt, kt);
      };
      G(gt, (lt) => {
        e(st) && lt(dt);
      });
    }
    j(() => {
      Qe = Ze(Fe, 1, "tool svelte-cmxzsd", null, Qe, { on: e(oe) === me() }), ue(Fe, "aria-label", fe()), ue(Fe, "aria-expanded", e(oe) === me());
    }), V("click", Fe, (lt) => Ge(me(), lt)), y(te, Fe);
  }, r = (te) => {
    var me = Lp(), Be = Je(me);
    a(Be, () => "stacks", () => "stacks", () => "Stacks");
    var fe = h(Be, 2);
    a(fe, () => "zoom", () => "zoom", () => "Zoom");
    var Ce = h(fe, 2);
    zr(Ce, () => e(ae) === "dark" ? "sun" : "moon", () => e(ae) === "dark" ? "White background" : "Black background", () => () => w(ae, Zl(e(ae) === "dark" ? "light" : "dark"), !0)), y(te, me);
  };
  let s = ne(t, "facets", 3, null), o = ne(t, "filters", 19, () => ({})), l = ne(t, "sort", 3, "newest"), i = ne(t, "dates", 3, null), c = ne(t, "stacking", 19, () => ({ on: !1, level: null })), u = ne(t, "total", 3, null), d = ne(t, "tiles", 3, null), p = ne(t, "stacked", 3, null), v = ne(t, "loading", 3, !1), g = ne(t, "day", 3, null), k = ne(t, "selecting", 3, !1), m = ne(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = ne(t, "onfilter", 3, () => {
  }), x = ne(t, "onsort", 3, () => {
  }), E = ne(t, "mixes", 3, null), z = ne(t, "mix", 19, () => ({})), O = ne(t, "onmix", 3, () => {
  }), L = ne(t, "ondates", 3, () => {
  }), R = ne(t, "onstack", 3, () => {
  }), P = ne(t, "onzoom", 3, () => {
  }), N = ne(t, "onclear", 3, () => {
  }), I = ne(t, "onday", 3, () => {
  }), S = ne(t, "onleaveday", 3, () => {
  }), D = ne(t, "onselecting", 3, () => {
  }), q = ne(t, "oncopy", 3, () => {
  }), K = ne(t, "onstackthese", 3, null), F = ne(t, "ontakeout", 3, null), le = ne(t, "seeingOut", 3, !1), ve = ne(t, "fixing", 3, !1), ge = ne(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), oe = /* @__PURE__ */ ee(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), _e = /* @__PURE__ */ ee(0), W = null, se = /* @__PURE__ */ ee(null), ae = /* @__PURE__ */ ee(Nt(Xl())), J = /* @__PURE__ */ ee(
    !1
    // the corner's icon has opened into its words
  );
  const ke = /* @__PURE__ */ U(() => d() ?? u()), Oe = /* @__PURE__ */ U(() => c().on ? p() ?? 0 : 0), ye = /* @__PURE__ */ U(() => Tu(s(), o())), Ee = /* @__PURE__ */ U(() => Au(e(ye), o())), Re = /* @__PURE__ */ U(() => k() && !g()), We = (te, me) => `${mt(te)} ${te === 1 ? me : me + "s"}`, be = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Pe = /* @__PURE__ */ U(() => s()?.sorts ?? []), Z = /* @__PURE__ */ U(() => e(Pe).flatMap((te, me) => me % 2 ? [] : [
    {
      name: be[te.value] ?? te.label,
      ways: e(Pe).slice(me, me + 2)
    }
  ])), ie = /* @__PURE__ */ U(() => e(Z).find(({ ways: te }) => te.some((me) => me.value === l()))), qe = /* @__PURE__ */ U(() => e(Pe).find((te) => te.value === l())?.label ?? "");
  function Ve(te) {
    _()(te.dimension, o()[te.dimension].filter((me) => me !== te.value));
  }
  function Ge(te, me) {
    W = me.currentTarget;
    const { left: Be, width: fe } = W.getBoundingClientRect();
    w(_e, Be + fe / 2), w(oe, e(oe) === te ? "" : te, !0);
  }
  function je(te) {
    te.key !== "Escape" || !e(oe) || (w(oe, ""), W?.focus({ preventScroll: !0 }));
  }
  function ot() {
    e(J) && ge()(), w(J, !e(J));
  }
  It(() => {
    if (!e(J)) return;
    const te = setTimeout(() => w(J, !1), 5e3);
    return () => clearTimeout(te);
  });
  function et(te) {
    te.target.closest(".out") || w(J, !1), !(!e(oe) || te.target.closest(".popover, .pill")) && (te.preventDefault(), te.stopPropagation(), w(oe, ""));
  }
  It(() => {
    g()?.day, e(Re), w(oe, "");
  }), It(() => document.documentElement.style.setProperty("--rail", e(oe) ? "hidden" : "visible"));
  const tt = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  bn(() => {
    const te = document.documentElement.style, me = new ResizeObserver(() => te.setProperty("--header-h", `calc(${e(se).offsetHeight}px - var(--header-top))`));
    me.observe(e(se));
    for (const [Be, fe] of Object.entries(tt)) te.setProperty(Be, fe);
    return () => {
      me.disconnect();
      for (const Be in tt) te.removeProperty(Be);
    };
  });
  var ft = a1();
  Tt("keydown", en, je), Tt("click", en, et, !0);
  var xt = Je(ft), Ne = f(xt);
  let Ke;
  var de = f(Ne), ce = h(Ne, 2), xe = f(ce), Se = h(ce, 2);
  {
    var ut = (te) => {
      var me = Dp();
      let Be;
      var fe = f(me);
      As(fe, { name: "out" }), j(() => {
        Be = Ze(me, 1, "out svelte-cmxzsd", null, Be, { open: e(J) }), ue(me, "aria-expanded", e(J));
      }), V("click", me, ot), y(te, me);
    };
    G(Se, (te) => {
      ge() && !g() && te(ut);
    });
  }
  var bt = h(Se, 2);
  {
    var Lt = (te) => {
      var me = jp();
      wt(me, 21, () => e(Ee), (Be) => Be.dimension + " " + Be.value, (Be, fe) => {
        var Ce = Fp(), st = f(Ce), Fe = f(st);
        j(() => {
          ue(Ce, "aria-label", `Remove ${e(fe).title ?? ""}: ${e(fe).label ?? ""}`), B(Fe, e(fe).label);
        }), V("click", Ce, () => Ve(e(fe))), y(Be, Ce);
      }), y(te, me);
    };
    G(bt, (te) => {
      e(Ee).length && !g() && te(Lt);
    });
  }
  Mn(xt, (te) => w(se, te), () => e(se));
  var Q = h(xt, 2);
  let re;
  var Te = f(Q);
  {
    var ze = (te) => {
      var me = Kp(), Be = Je(me);
      zr(Be, () => "close", () => "Stop selecting", () => () => D()(!1));
      var fe = h(Be, 2), Ce = f(fe);
      {
        var st = (gt) => {
          var dt = Hp(), lt = Je(dt), kt = f(lt), yt = h(lt, 2);
          {
            var _t = (pt) => {
              var At = Bp(), Rt = f(At);
              j((St) => B(Rt, St), [() => We(m().stacks, "stack")]), y(pt, At);
            };
            G(yt, (pt) => {
              m().stacks && pt(_t);
            });
          }
          j((pt) => B(kt, pt), [() => We(m().photos, "photo")]), y(gt, dt);
        }, Fe = (gt) => {
          var dt = qp();
          y(gt, dt);
        };
        G(Ce, (gt) => {
          m().photos ? gt(st) : gt(Fe, -1);
        });
      }
      var Qe = h(fe, 2);
      {
        var ht = (gt) => {
          var dt = Wp(), lt = Je(dt), kt = h(lt, 2);
          {
            var yt = (At) => {
              var Rt = Yp();
              j(() => Rt.disabled = ve()), V("click", Rt, () => K()()), y(At, Rt);
            };
            G(kt, (At) => {
              K() && At(yt);
            });
          }
          var _t = h(kt, 2);
          {
            var pt = (At) => {
              var Rt = Up(), St = f(Rt);
              j(() => {
                Rt.disabled = ve(), B(St, le() ? "Put back" : "Take out");
              }), V("click", Rt, () => F()()), y(At, Rt);
            };
            G(_t, (At) => {
              F() && At(pt);
            });
          }
          V("click", lt, () => q()()), y(gt, dt);
        };
        G(Qe, (gt) => {
          m().photos && gt(ht);
        });
      }
      y(te, me);
    }, nt = (te) => {
      var me = Gp(), Be = Je(me);
      zr(Be, () => "close", () => "Back to all photos", () => () => S()());
      var fe = h(Be, 2);
      zr(fe, () => "back", () => "Previous day", () => () => I()(g().previous), () => !g().previous);
      var Ce = h(fe, 2);
      zr(Ce, () => "next", () => "Next day", () => () => I()(g().next), () => !g().next);
      var st = h(Ce, 2);
      r(st), y(te, me);
    }, vt = (te) => {
      var me = Vp(), Be = Je(me);
      a(Be, () => "filters", () => "filter", () => "Filters", () => e(Ee).length);
      var fe = h(Be, 2);
      a(fe, () => "sort", () => "sort", () => "Sort");
      var Ce = h(fe, 2);
      {
        var st = (ht) => {
          a(ht, () => "mix", () => "mix", () => "Style");
        };
        G(Ce, (ht) => {
          E() && ht(st);
        });
      }
      var Fe = h(Ce, 2);
      r(Fe);
      var Qe = h(Fe, 2);
      zr(Qe, () => "select", () => "Select", () => () => D()(!0)), y(te, me);
    };
    G(Te, (te) => {
      e(Re) ? te(ze) : g() ? te(nt, 1) : te(vt, -1);
    });
  }
  un(Q, (te) => dn?.(te));
  var Ie = h(Q, 2);
  {
    var Y = (te) => {
      vs(te, {
        label: "Filters",
        get from() {
          return e(_e);
        },
        children: (me, Be) => {
          var fe = Zp(), Ce = Je(fe), st = h(f(Ce), 2);
          {
            var Fe = (gt) => {
              var dt = Xp(), lt = Je(dt), kt = f(lt), yt = h(lt, 2);
              j((_t) => B(kt, _t), [
                () => e(ke) === null ? "" : We(e(ke), "photo")
              ]), V("click", yt, () => N()()), y(gt, dt);
            };
            G(st, (gt) => {
              e(Ee).length && gt(Fe);
            });
          }
          var Qe = h(Ce, 2), ht = f(Qe);
          Ru(ht, {
            get dimensions() {
              return e(ye);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return _();
            }
          }), y(me, fe);
        },
        $$slots: { default: !0 }
      });
    }, pe = (te) => {
      vs(te, {
        label: "Sort",
        get from() {
          return e(_e);
        },
        children: (me, Be) => {
          var fe = e1(), Ce = h(Je(fe), 2), st = f(Ce);
          wt(st, 21, () => e(Z), (dt) => dt.name, (dt, lt) => {
            var kt = Jp();
            let yt;
            var _t = f(kt), pt = f(_t);
            j(() => {
              yt = Ze(kt, 1, "item svelte-cmxzsd", null, yt, { on: e(lt) === e(ie) }), ue(kt, "aria-checked", e(lt) === e(ie)), B(pt, e(lt).name);
            }), V("click", kt, () => e(lt) !== e(ie) && x()(e(lt).ways[0].value)), y(dt, kt);
          });
          var Fe = h(st, 2);
          {
            var Qe = (dt) => {
              var lt = Qp(), kt = f(lt);
              Di(kt, () => "Order", () => e(ie).ways, l, x), y(dt, lt);
            };
            G(Fe, (dt) => {
              e(ie) && dt(Qe);
            });
          }
          var ht = h(Fe, 2);
          {
            var gt = (dt) => {
              var lt = $p(), kt = h(f(lt), 2);
              Di(kt, () => "Dates", () => Yl, i, L), oa(3, lt, () => Ep, () => ({ duration: 200 })), y(dt, lt);
            };
            G(ht, (dt) => {
              i() !== null && dt(gt);
            });
          }
          y(me, fe);
        },
        $$slots: { default: !0 }
      });
    }, Le = (te) => {
      vs(te, {
        label: "Style",
        get from() {
          return e(_e);
        },
        children: (me, Be) => {
          var fe = t1(), Ce = f(fe);
          Cu(Ce, {
            get groups() {
              return E();
            },
            get mix() {
              return z();
            },
            get onmix() {
              return O();
            }
          }), y(me, fe);
        },
        $$slots: { default: !0 }
      });
    }, Ye = (te) => {
      vs(te, {
        label: "Stacks",
        get from() {
          return e(_e);
        },
        children: (me, Be) => {
          var fe = n1(), Ce = f(fe);
          {
            let st = /* @__PURE__ */ U(() => s()?.stacking), Fe = /* @__PURE__ */ U(() => !v() && u() !== null && u() === d());
            Ou(Ce, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(st);
              },
              get selected() {
                return m();
              },
              get none() {
                return e(Fe);
              },
              get onstack() {
                return R();
              }
            });
          }
          y(me, fe);
        },
        $$slots: { default: !0 }
      });
    }, Xe = (te) => {
      vs(te, {
        label: "Zoom",
        get from() {
          return e(_e);
        },
        slim: !0,
        children: (me, Be) => {
          Pp(me, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return P();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    G(Ie, (te) => {
      e(oe) === "filters" ? te(Y) : e(oe) === "sort" ? te(pe, 1) : e(oe) === "mix" && E() ? te(Le, 2) : e(oe) === "stacks" ? te(Ye, 3) : e(oe) === "zoom" && te(Xe, 4);
    });
  }
  j(
    (te, me) => {
      ue(Ne, "aria-busy", v()), Ke = Ze(Ne, 1, "svelte-cmxzsd", null, Ke, { loading: v() }), B(de, te), B(xe, me), re = Ze(Q, 1, "glass pill svelte-cmxzsd", null, re, { picking: e(Re) });
    },
    [
      () => g() ? Da(g().day, "short") : e(ke) === null ? "Photos" : We(e(ke), "photo"),
      () => [
        g() ? e(ke) !== null && We(e(ke), "photo") : e(qe),
        e(Oe) > 0 && We(e(Oe), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(n, ft), zt();
}
Dt(["click"]);
const s1 = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/take-out", "That was not saved."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Fi = "That photo is no longer in the library.", ji = "The file for that photo is not where it should be.", o1 = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Fi,
  "/api/reveal 404": Fi,
  "/api/reveal 403": ji,
  "/api/reveal 409": ji
};
function l1(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = s1.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: o1[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function i1(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function c1(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (R) => Math.sqrt(R) * 120, easing: l = i1 } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var p = u1(n), v = n.clientWidth / a.width / p, g = n.clientHeight / a.height / p, k = t.left + t.width * u, m = t.top + t.height * d, _ = a.left + a.width * u, x = a.top + a.height * d, E = (k - _) * v, z = (m - x) * g, O = t.width / a.width, L = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(E * E + z * z)) : o,
    easing: l,
    css: (R, P) => {
      var N = P * E, I = P * z, S = R + P * O, D = R + P * L;
      return `transform: ${c} translate(${N}px, ${I}px) scale(${S}, ${D});`;
    }
  };
}
function u1(n) {
  if ("currentCSSZoom" in n)
    return (
      /** @type {number} */
      n.currentCSSZoom
    );
  for (var t = n, a = 1; t !== null; )
    a *= +getComputedStyle(t).zoom, t = /** @type {Element | null} */
    t.parentElement;
  return a;
}
function d1(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function f1(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function v1(n) {
  return { action: "remove", photos: [n.s] };
}
function h1(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function g1(n) {
  return n?.endsWith("-alone") ?? !1;
}
const p1 = 25;
function Bi(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = No(o) * a;
    s + cn + l > t && (r.push([]), s = -cn), r.at(-1).push(l), s += cn + l;
  }
  return r;
}
function Hi(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(No)));
  const o = (d) => {
    const p = Bi(n, t, d).length;
    return p * d + cn * (p - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < p1 && r < s; d++) {
    const p = (r + s) / 2;
    o(p) ? r = p : s = p;
  }
  const l = Bi(n, t, r), i = (d) => d.reduce((p, v) => p + v, 0) + cn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - cn * (l.length - 1)) / 2;
  return l.flatMap((d, p) => {
    let v = c;
    return d.map((g) => {
      const k = {
        x: Math.round(v),
        y: Math.round(u + p * (r + cn)),
        w: Math.round(g),
        h: Math.round(r)
      };
      return v += g + cn, k;
    });
  });
}
function qi(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function m1(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const el = (n) => {
  var t = b1();
  y(n, t);
};
var b1 = /* @__PURE__ */ Nn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), _1 = /* @__PURE__ */ T('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), w1 = /* @__PURE__ */ T('<button class="picture svelte-5g1i2z" type="button"><!></button>'), y1 = /* @__PURE__ */ T('<div class="picture svelte-5g1i2z"><!></div>'), x1 = /* @__PURE__ */ T('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), k1 = /* @__PURE__ */ T('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), S1 = /* @__PURE__ */ T('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), M1 = /* @__PURE__ */ T("<div><!> <!></div>"), E1 = /* @__PURE__ */ T('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), T1 = /* @__PURE__ */ T('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), A1 = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), R1 = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), P1 = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z"> </button>'), z1 = /* @__PURE__ */ T('<button class="reset svelte-5g1i2z" type="button"> </button>'), C1 = /* @__PURE__ */ T('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function O1(n, t) {
  Pt(t, !0);
  const a = (Me, Ue = jt, rt = jt, Mt = jt) => {
    var Bt = _1(), Ht = Je(Bt), Jt = h(Ht, 2);
    let Pn;
    j(
      (xa, tr, ka) => {
        ue(Ht, "src", xa), ue(Ht, "decoding", gn && !Mt() ? "async" : "sync"), ue(Jt, "src", tr), ue(Jt, "decoding", e(W) >= 0 ? "sync" : "async"), Pn = Ze(Jt, 1, "svelte-5g1i2z", null, Pn, ka);
      },
      [
        () => Ir(Ue().s),
        () => po(Ue().s, Math.max(rt().w, rt().h) * devicePixelRatio),
        () => ({ loaded: e(le).has(Ue().id) })
      ]
    ), Tt("load", Jt, () => w(le, new Set(e(le)).add(Ue().id), !0)), y(Me, Bt);
  };
  let r = ne(t, "frames", 19, () => []), s = ne(t, "cover", 3, null), o = ne(t, "origin", 3, null), l = ne(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = ne(t, "caption", 3, async () => null), c = ne(t, "onsameday", 3, null), u = ne(t, "name", 3, null), d = ne(t, "onfix", 3, () => {
  }), p = ne(t, "fixing", 3, !1), v = ne(t, "still", 3, !1), g = ne(t, "back", 3, !1), k = ne(t, "forward", 3, !1), m = ne(t, "onstep", 3, () => {
  }), _ = ne(t, "onreveal", 3, null), x = ne(t, "ontakeout", 3, null), E = ne(t, "seeingOut", 3, !1), z = ne(t, "onclose", 3, () => {
  }), O = /* @__PURE__ */ ee(Nt(document.documentElement.clientWidth)), L = /* @__PURE__ */ ee(Nt(document.documentElement.clientHeight));
  const R = 84, P = 44, N = /* @__PURE__ */ U(() => e(O) < 640), I = /* @__PURE__ */ U(() => e(N) ? 64 : 28), S = /* @__PURE__ */ U(() => e(N) ? 12 : 72), D = /* @__PURE__ */ U(() => r().length > 1), q = /* @__PURE__ */ U(() => e(D) ? `${r().length} photos in this stack` : "One photo"), K = /* @__PURE__ */ U(() => r().findIndex((Me) => Me.id === s()));
  let F = /* @__PURE__ */ ee(null), le = /* @__PURE__ */ ee(Nt(/* @__PURE__ */ new Set()));
  const ve = /* @__PURE__ */ U(() => Math.max(0, e(O) - e(S) * 2)), ge = /* @__PURE__ */ U(() => Math.max(0, e(L) - e(I) - R)), oe = /* @__PURE__ */ U(() => Hi(r(), e(ve), e(ge)));
  let _e = /* @__PURE__ */ ee(null);
  const W = /* @__PURE__ */ U(() => m1(r(), e(_e))), se = /* @__PURE__ */ U(() => e(oe).map((Me, Ue) => Ue === e(W) ? Hi([r()[Ue]], e(ve), e(ge))[0] : Me)), ae = /* @__PURE__ */ U(() => e(W) >= 0 ? `${e(W) + 1} of ${r().length}` : `${r().length} photos`), J = /* @__PURE__ */ U(() => r()[e(W) >= 0 ? e(W) : Math.max(0, e(K))]);
  function ke(Me, Ue, rt) {
    const Mt = Me.id === s() || rt === e(W) ? o() : l().get(Me.id);
    return Mt ? qi(
      {
        x: Mt.left - e(S),
        y: Mt.top - e(ye) - e(I),
        w: Mt.width,
        h: Mt.height
      },
      Ue
    ) : null;
  }
  let Oe = window.scrollY, ye = /* @__PURE__ */ ee(0);
  It(() => {
    o(), Oe = window.scrollY;
  });
  let Ee = /* @__PURE__ */ ee(null);
  const Re = /* @__PURE__ */ U(() => e(J)?.id);
  It(() => {
    const Me = e(Re);
    let Ue = !0;
    const rt = setTimeout(
      async () => {
        const Mt = await i()(Me);
        Ue && w(Ee, Mt, !0);
      },
      90
    );
    return () => {
      Ue = !1, clearTimeout(rt);
    };
  });
  const We = 220, be = 110, Pe = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Z = /* @__PURE__ */ ee(null), ie = null, qe = 0;
  const Ve = (Me) => e(F)?.querySelectorAll(".frame")[Me];
  function Ge() {
    ie?.cancel(), ie = null, w(Z, null);
  }
  async function je(Me, Ue) {
    const rt = e(F).querySelector(".frames").getBoundingClientRect(), Mt = Ve(Me).getBoundingClientRect();
    if (Ge(), w(_e, Ue, !0), Pe() || (w(Z, r()[Me].id, !0), await $a(), !e(
      F
      // closed meanwhile
    ))) return;
    const Bt = {
      x: Mt.left - rt.left,
      y: Mt.top - rt.top,
      w: Mt.width,
      h: Mt.height
    }, Ht = Ve(Me)?.animate({ transform: [qi(Bt, e(se)[Me]) ?? "none", "none"] }, {
      duration: We,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Ht) return Ge();
    ie = Ht, Ht.onfinish = () => ie === Ht && Ge();
  }
  let ot = !1;
  function et(Me, Ue) {
    e(xe) || (ot = Ue, je(Me, { id: r()[Me].id, at: Me }), e(F).focus({ preventScroll: !0 }));
  }
  async function tt() {
    const Me = e(W);
    await je(Me, null), ot && e(F) && Ve(Me)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function ft(Me) {
    const Ue = e(W) + Me;
    Ue < 0 || Ue >= r().length || (Ge(), w(_e, { id: r()[Ue].id, at: Ue }, !0));
  }
  It(() => {
    e(W), r().length < 2 && w(_e, null), $a().then(() => {
      document.activeElement === document.body && e(F)?.focus({ preventScroll: !0 });
    });
  });
  const xt = 1600;
  let Ne = /* @__PURE__ */ ee(!1), Ke = 0;
  function de() {
    w(Ne, !1), clearTimeout(Ke), Ke = setTimeout(() => w(Ne, !0), xt);
  }
  const ce = 220;
  let xe = /* @__PURE__ */ ee(!1), Se = 0;
  function ut() {
    e(xe) || (Ge(), w(ye, window.scrollY - Oe), w(xe, !0), Se = setTimeout(z(), ce));
  }
  function bt(Me, Ue = !1) {
    if (e(xe)) return;
    if (e(W) < 0) {
      m()(Me, Ue);
      return;
    }
    const rt = performance.now();
    Ue && rt - qe < be || (qe = rt, ft(Me));
  }
  function Lt(Me) {
    const Ue = [...e(F).querySelectorAll("button:not(:disabled)")].filter((Bt) => Bt.checkVisibility({ visibilityProperty: !0 })), rt = Ue.indexOf(document.activeElement), Mt = rt >= 0 || document.activeElement === e(F);
    (Me.shiftKey ? rt > 0 : Mt && rt < Ue.length - 1) || (Me.preventDefault(), Ue.at(Me.shiftKey ? -1 : 0)?.focus());
  }
  function Q(Me) {
    if (!(Me.altKey || Me.ctrlKey || Me.metaKey)) {
      if (Me.key === "Tab") {
        Lt(Me);
        return;
      }
      if (Me.key === "Escape") {
        e(W) >= 0 && !e(xe) ? tt() : ut();
        return;
      }
      if ((Me.key === "Enter" || Me.key === " ") && Me.target === e(F)) {
        if (Me.preventDefault(), Me.repeat || !e(D)) return;
        e(W) >= 0 ? tt() : et(Math.max(0, e(K)), !1);
        return;
      }
      Me.key !== "ArrowLeft" && Me.key !== "ArrowRight" || (Me.preventDefault(), bt(Me.key === "ArrowLeft" ? -1 : 1, Me.repeat));
    }
  }
  function re(Me) {
    Me.button !== 0 || !e(F).contains(Me.target) || Me.target.closest(".frame, .lane, .actions") || ut();
  }
  bn(() => (e(F)?.focus(), de(), () => {
    ie?.cancel(), clearTimeout(Ke), clearTimeout(Se);
  }));
  var Te = C1();
  Tt("keydown", en, Q), Tt("pointerdown", en, re), Tt("pointermove", en, de);
  let ze;
  qt(Te, "", {}, { "--leave": "220ms" });
  var nt = f(Te);
  let vt, Ie;
  wt(nt, 31, r, (Me) => Me.id, (Me, Ue, rt) => {
    var Mt = M1();
    let Bt, Ht;
    var Jt = f(Mt);
    {
      var Pn = (vn) => {
        var Zt = w1(), Hn = f(Zt);
        a(Hn, () => e(Ue), () => e(se)[e(rt)], () => e(rt) === e(K)), j(() => ue(Zt, "aria-label", e(rt) === e(W) ? "Back to the whole stack" : `Enlarge photo ${e(rt) + 1} of ${r().length}${e(rt) === e(K) ? ", the cover" : ""}`)), V("click", Zt, (Sa) => e(rt) === e(W) ? tt() : et(e(rt), Sa.detail === 0)), y(vn, Zt);
      }, xa = (vn) => {
        var Zt = y1(), Hn = f(Zt);
        a(Hn, () => e(Ue), () => e(se)[e(rt)], () => !0), y(vn, Zt);
      };
      G(Jt, (vn) => {
        e(D) ? vn(Pn) : vn(xa, -1);
      });
    }
    var tr = h(Jt, 2);
    {
      var ka = (vn) => {
        var Zt = S1();
        let Hn;
        var Sa = f(Zt);
        {
          var Ma = (Jn) => {
            var Qn = x1(), ia = f(Qn);
            el(ia), y(Jn, Qn);
          }, De = (Jn) => {
            var Qn = k1(), ia = f(Qn);
            el(ia), V("click", Qn, () => d()("cover", e(Ue))), y(Jn, Qn);
          };
          G(Sa, (Jn) => {
            e(rt) === e(K) ? Jn(Ma) : Jn(De, -1);
          });
        }
        var la = h(Sa, 2);
        j(() => Hn = Ze(Zt, 1, "tools svelte-5g1i2z", null, Hn, {
          small: e(se)[e(rt)].w < 264,
          tiny: e(se)[e(rt)].w < 130
        })), V("click", la, () => d()("remove", e(Ue))), y(vn, Zt);
      };
      G(tr, (vn) => {
        e(D) && u() && vn(ka);
      });
    }
    j(
      (vn, Zt) => {
        Bt = Ze(Mt, 1, "frame svelte-5g1i2z", null, Bt, vn), Ht = qt(Mt, "", Ht, Zt);
      },
      [
        () => ({
          cover: e(rt) === e(K),
          large: e(rt) === e(W),
          top: e(Ue).id === e(Z),
          flies: e(rt) === e(K) || l().has(e(Ue).id) || e(xe) && e(rt) === e(W)
        }),
        () => ({
          left: `${e(se)[e(rt)].x ?? ""}px`,
          top: `${e(se)[e(rt)].y ?? ""}px`,
          width: `${e(se)[e(rt)].w ?? ""}px`,
          height: `${e(se)[e(rt)].h ?? ""}px`,
          "--flight": ke(e(Ue), e(se)[e(rt)], e(rt))
        })
      ]
    ), Rf(Mt, () => c1, () => ({ duration: e(W) >= 0 || Pe() ? 0 : 220 })), y(Me, Mt);
  });
  var Y = h(nt, 2);
  let pe;
  var Le = f(Y);
  {
    var Ye = (Me) => {
      var Ue = E1(), rt = f(Ue);
      j(() => B(rt, e(ae))), y(Me, Ue);
    };
    G(Le, (Me) => {
      e(D) && Me(Ye);
    });
  }
  var Xe = h(Le, 2), te = f(Xe), me = h(Xe, 2);
  {
    var Be = (Me) => {
      var Ue = T1(), rt = Je(Ue);
      let Mt;
      var Bt = f(rt);
      el(Bt);
      var Ht = h(Bt, 1, !0), Jt = h(rt, 2), Pn = f(Jt);
      j(() => {
        Mt = Ze(rt, 1, "crown svelte-5g1i2z", null, Mt, { on: e(W) === e(K) }), ue(rt, "aria-disabled", e(W) === e(K)), B(Ht, e(W) === e(K) ? "Cover" : "Make cover"), B(Pn, e(N) ? "Take out" : "Take out of stack");
      }), V("click", rt, () => e(W) !== e(K) && d()("cover", e(J))), V("click", Jt, () => d()("remove", e(J))), y(Me, Ue);
    }, fe = (Me) => {
      var Ue = A1(), rt = h(f(Ue)), Mt = f(rt);
      j(
        (Bt) => {
          Ue.disabled = !e(Ee)?.day, B(Mt, Bt);
        },
        [() => e(Ee)?.day ? mt(e(Ee).count) : ""]
      ), V("click", Ue, () => c()(s())), y(Me, Ue);
    };
    G(me, (Me) => {
      e(W) >= 0 && u() ? Me(Be) : c() && Me(fe, 1);
    });
  }
  var Ce = h(me, 2);
  {
    var st = (Me) => {
      var Ue = R1();
      j(() => ue(Ue, "title", e(D) && e(W) < 0 ? "Show the cover in its folder" : null)), V("click", Ue, () => _()(e(J))), y(Me, Ue);
    };
    G(Ce, (Me) => {
      _() && !(e(N) && e(W) >= 0) && Me(st);
    });
  }
  var Fe = h(Ce, 2);
  {
    var Qe = (Me) => {
      var Ue = P1(), rt = f(Ue);
      j(() => B(rt, E() ? "Put back" : "Take out")), V("click", Ue, () => x()(e(J))), y(Me, Ue);
    };
    G(Fe, (Me) => {
      x() && (!e(D) || e(W) >= 0) && Me(Qe);
    });
  }
  var ht = h(Fe, 2);
  {
    var gt = (Me) => {
      var Ue = z1(), rt = f(Ue);
      j(() => B(rt, e(D) ? "Reset stack" : "Put back in stack")), V("click", Ue, () => d()("reset")), y(Me, Ue);
    }, dt = /* @__PURE__ */ U(() => e(W) < 0 && u() && (e(D) || g1(u())));
    G(ht, (Me) => {
      e(dt) && Me(gt);
    });
  }
  un(Y, (Me) => dn?.(Me));
  var lt = h(Y, 2);
  let kt, yt;
  var _t = f(lt);
  un(_t, (Me) => dn?.(Me));
  var pt = h(lt, 2);
  let At, Rt;
  var St = f(pt);
  un(St, (Me) => dn?.(Me));
  var sn = h(pt, 2);
  let Vt;
  var fn = f(sn);
  un(fn, (Me) => dn?.(Me)), Mn(Te, (Me) => w(F, Me), () => e(F)), j(
    (Me) => {
      ze = Ze(Te, 1, "glass pane svelte-5g1i2z", null, ze, {
        resting: e(Ne),
        leaving: e(xe),
        still: v(),
        fixing: p()
      }), ue(Te, "aria-label", e(q)), vt = Ze(nt, 1, "frames svelte-5g1i2z", null, vt, { one: e(W) >= 0, moving: e(Z) !== null }), Ie = qt(nt, "", Ie, { inset: `${e(I) ?? ""}px ${e(S) ?? ""}px 84px` }), pe = Ze(Y, 1, "glass actions svelte-5g1i2z", null, pe, { narrow: e(N) }), B(te, Me), kt = Ze(lt, 1, "lane svelte-5g1i2z", null, kt, { narrow: e(N) }), yt = qt(lt, "", yt, {
        width: "44px",
        left: `${(e(N) ? e(S) : (e(S) - P) / 2) ?? ""}px`
      }), ue(_t, "title", `${e(W) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ue(_t, "aria-label", e(W) >= 0 ? "Previous in this stack" : "Previous"), _t.disabled = e(W) >= 0 ? e(W) === 0 : !g(), At = Ze(pt, 1, "lane svelte-5g1i2z", null, At, { narrow: e(N) }), Rt = qt(pt, "", Rt, {
        width: "44px",
        right: `${(e(N) ? e(S) : (e(S) - P) / 2) ?? ""}px`
      }), ue(St, "title", `${e(W) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ue(St, "aria-label", e(W) >= 0 ? "Next in this stack" : "Next"), St.disabled = e(W) >= 0 ? e(W) === r().length - 1 : !k(), Vt = qt(sn, "", Vt, {
        width: "44px",
        right: `${(e(N) ? e(S) : (e(S) - P) / 2) ?? ""}px`
      }), ue(fn, "title", e(W) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(Ee)?.day ? Da(e(Ee).day, e(N) ? "short" : "long") : ""
    ]
  ), V("click", _t, () => bt(-1)), V("click", St, () => bt(1)), V("click", fn, ut), er(Te, "clientWidth", (Me) => w(O, Me)), er(Te, "clientHeight", (Me) => w(L, Me)), y(n, Te), zt();
}
Dt(["click"]);
var L1 = /* @__PURE__ */ T('<span class="err svelte-uzy12d"> </span>'), N1 = /* @__PURE__ */ T('<span class="muted svelte-uzy12d"> </span>'), I1 = /* @__PURE__ */ T(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), D1 = /* @__PURE__ */ T('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function F1(n, t) {
  Pt(t, !0);
  let a = /* @__PURE__ */ ee(null), r = /* @__PURE__ */ ee(!1), s = /* @__PURE__ */ ee(null);
  async function o() {
    w(r, !0), w(s, null);
    try {
      w(a, await Ut.probe(), !0);
    } catch (v) {
      w(s, String(v), !0);
    } finally {
      w(r, !1);
    }
  }
  var l = D1(), i = f(l), c = f(i), u = h(i, 2);
  {
    var d = (v) => {
      var g = L1(), k = f(g);
      j(() => B(k, e(s))), y(v, g);
    }, p = (v) => {
      var g = On(), k = Je(g);
      {
        var m = (x) => {
          var E = N1(), z = f(E);
          j(
            (O) => B(z, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), y(x, E);
        }, _ = (x) => {
          var E = I1(), z = f(E), O = f(z), L = h(z, 2), R = f(L);
          j(
            (P) => {
              B(O, P), B(R, e(a).command);
            },
            [() => mt(e(a).worklist)]
          ), y(x, E);
        };
        G(k, (x) => {
          e(a).worklist === 0 ? x(m) : x(_, -1);
        });
      }
      y(v, g);
    };
    G(u, (v) => {
      e(s) ? v(d) : e(a) && v(p, 1);
    });
  }
  j(() => {
    i.disabled = e(r), B(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), V("click", i, o), y(n, l), zt();
}
Dt(["click"]);
var j1 = /* @__PURE__ */ T("<button> </button>"), B1 = /* @__PURE__ */ T('<p class="bad svelte-1xjbga"> </p>'), H1 = /* @__PURE__ */ T('<p class="muted svelte-1xjbga"> </p>'), q1 = /* @__PURE__ */ Nn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Y1 = /* @__PURE__ */ Nn('<path d="m4 4 8 8M12 4l-8 8"></path>'), U1 = /* @__PURE__ */ Nn('<circle cx="8" cy="8"></circle>'), W1 = /* @__PURE__ */ T('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), K1 = /* @__PURE__ */ T('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), G1 = /* @__PURE__ */ T(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), V1 = /* @__PURE__ */ T('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function X1(n, t) {
  Pt(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ ee(null), s = /* @__PURE__ */ ee(!1), o = /* @__PURE__ */ ee(null), l = /* @__PURE__ */ ee(null), i = /* @__PURE__ */ ee(null);
  const c = /* @__PURE__ */ U(() => e(r)?.state === "running"), u = /* @__PURE__ */ U(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ U(() => e(r)?.steps.find((J) => J.state === "failed"));
  It(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function p() {
    try {
      const J = await Ut.rebuildStatus();
      w(r, J, !0), w(o, null), J.state === "done" && J.started_at !== e(i) && (w(i, J.started_at, !0), t.oncomplete?.());
    } catch (J) {
      w(o, String(J), !0);
    }
  }
  bn(() => {
    p();
  }), It(() => {
    if (!e(c)) return;
    const J = setInterval(p, 700);
    return () => clearInterval(J);
  });
  async function v() {
    w(s, !0), w(o, null);
    try {
      w(r, await Ut.rebuild(), !0);
    } catch (J) {
      w(o, String(J), !0);
    }
  }
  var g = V1(), k = Je(g), m = f(k), _ = f(m), x = h(m, 2);
  {
    var E = (J) => {
      var ke = j1();
      let Oe;
      var ye = f(ke);
      j(() => {
        Oe = Ze(ke, 1, "link svelte-1xjbga", null, Oe, { bad: e(r).state === "failed" }), B(ye, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), V("click", ke, () => w(s, !0)), y(J, ke);
    };
    G(x, (J) => {
      e(r) && e(r).state !== "idle" && J(E);
    });
  }
  var z = h(k, 2), O = f(z), L = f(O), R = f(L), P = h(L, 2);
  {
    var N = (J) => {
      var ke = B1(), Oe = f(ke);
      j(() => B(Oe, e(o))), y(J, ke);
    };
    G(P, (J) => {
      e(o) && J(N);
    });
  }
  var I = h(P, 2), S = f(I);
  {
    var D = (J) => {
      var ke = $t();
      j(() => B(ke, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(J, ke);
    }, q = (J) => {
      var ke = $t("The grid now matches your rules.");
      y(J, ke);
    }, K = (J) => {
      var ke = $t("This can take a few minutes. You can close this and it carries on.");
      y(J, ke);
    };
    G(S, (J) => {
      e(r)?.state === "failed" ? J(D) : e(r)?.state === "done" ? J(q, 1) : e(c) && J(K, 2);
    });
  }
  var F = h(I, 2);
  {
    var le = (J) => {
      var ke = H1(), Oe = f(ke);
      j(() => B(Oe, e(r).error)), y(J, ke);
    };
    G(F, (J) => {
      e(r)?.state === "failed" && J(le);
    });
  }
  var ve = h(F, 2);
  wt(ve, 21, () => e(r)?.steps ?? [], ta, (J, ke) => {
    var Oe = K1(), ye = f(Oe), Ee = f(ye), Re = f(Ee);
    {
      var We = (tt) => {
        var ft = q1();
        y(tt, ft);
      }, be = (tt) => {
        var ft = Y1();
        y(tt, ft);
      }, Pe = (tt) => {
        var ft = U1();
        j(() => ue(ft, "r", e(ke).state === "running" ? 4 : 2)), y(tt, ft);
      };
      G(Re, (tt) => {
        e(ke).state === "done" ? tt(We) : e(ke).state === "failed" ? tt(be, 1) : tt(Pe, -1);
      });
    }
    var Z = h(ye, 2), ie = f(Z), qe = h(ie), Ve = f(qe), Ge = h(Z, 2), je = f(Ge), ot = h(Ge, 2);
    {
      var et = (tt) => {
        var ft = W1(), xt = h(f(ft), 2), Ne = f(xt);
        j(
          (Ke) => {
            ft.open = e(ke).state === "failed", B(Ne, Ke);
          },
          [() => e(ke).log.join(`
`)]
        ), y(tt, ft);
      };
      G(ot, (tt) => {
        e(ke).log.length && tt(et);
      });
    }
    j(() => {
      Ze(Oe, 1, zo(e(ke).state), "svelte-1xjbga"), B(ie, a[e(ke).name] ?? e(ke).name), B(Ve, `, ${e(ke).state ?? ""}`), B(je, e(ke).seconds === null ? "" : e(ke).seconds + " s");
    }), y(J, Oe);
  });
  var ge = h(ve, 2);
  {
    var oe = (J) => {
      var ke = G1(), Oe = h(f(ke), 6), ye = f(Oe);
      j(() => B(ye, `python -m photolib.restore_state ${e(u) ?? ""}`)), y(J, ke);
    };
    G(ge, (J) => {
      e(u) && J(oe);
    });
  }
  var _e = h(ge, 2), W = f(_e), se = f(W), ae = h(W, 2);
  Cl(ae), Mn(z, (J) => w(l, J), () => e(l)), j(() => {
    m.disabled = e(c), B(_, e(c) ? "Applying…" : "Apply to grid"), B(R, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), B(se, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), V("click", m, v), Tt("close", z, () => w(s, !1)), V("click", z, (J) => J.target === e(l) && w(s, !1)), V("click", ae, () => w(s, !1)), y(n, g), zt();
}
Dt(["click"]);
var Z1 = /* @__PURE__ */ T('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Yi = /* @__PURE__ */ T("<option> </option>"), J1 = /* @__PURE__ */ T('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), Q1 = /* @__PURE__ */ T('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function $1(n, t) {
  Pt(t, !0);
  let a = ne(t, "candidate", 3, null), r = ne(t, "saving", 3, !1), s = ne(t, "counts", 3, null), o = ne(t, "busy", 3, !1);
  const l = [
    "dir_segment",
    "dir_under",
    "ext",
    "root",
    "kind",
    "width",
    "height",
    "long_edge",
    "camera",
    "dims"
  ], i = {
    dir_segment: ["="],
    dir_under: ["="],
    ext: ["=", "in"],
    root: ["=", "in"],
    kind: ["=", "in", "is null"],
    width: ["=", "<=", ">", "is null"],
    height: ["=", "<=", ">", "is null"],
    long_edge: ["=", "<=", ">", "is null"],
    camera: ["="],
    dims: ["="]
  }, c = {
    dir_segment: "Folder name",
    dir_under: "Folder and below",
    ext: "File type",
    root: "Top folder",
    kind: "Kind",
    width: "Width",
    height: "Height",
    long_edge: "Long side",
    camera: "Camera info (1 yes, 0 no)",
    dims: "Exact size"
  }, u = {
    "=": "is",
    in: "is one of",
    "<=": "at most",
    ">": "over",
    "is null": "is unknown"
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), p = /* @__PURE__ */ U(() => a() ? i[a().column] ?? ["="] : ["="]), v = /* @__PURE__ */ U(() => !!a() && a().op !== "is null"), g = /* @__PURE__ */ U(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ U(() => {
    if (!s())
      return o() ? "Counting…" : e(g) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, L = Bn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const R = `${mt(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${L})`;
    return O > 0 ? `Excludes ${R} more.` : `Brings back ${R}.`;
  });
  function m(O, L) {
    const R = { ...a(), [O]: L };
    if (O === "column") {
      const P = i[L] ?? ["="];
      P.includes(R.op) || (R.op = P[0]), R.value = d.has(L) ? 0 : "";
    }
    O === "op" && L === "is null" && (R.value = null), O === "value" && d.has(R.column) && (R.value = Number(L) || 0), t.onedit(R);
  }
  var _ = On(), x = Je(_);
  {
    var E = (O) => {
      var L = Z1(), R = f(L), P = f(R), N = h(R, 2);
      j((I) => B(P, `Showing ${I ?? ""}.`), [() => wo(a()).toLowerCase()]), V("click", N, function(...I) {
        t.onclear?.apply(this, I);
      }), y(O, L);
    }, z = (O) => {
      var L = Q1(), R = f(L), P = f(R), N = f(P);
      N.value = N.__value = "exclude";
      var I = h(N);
      I.value = I.__value = "include";
      var S;
      Xs(P);
      var D = h(P, 2);
      wt(D, 21, () => l, ta, (be, Pe) => {
        var Z = Yi(), ie = f(Z), qe = {};
        j(() => {
          B(ie, c[e(Pe)]), qe !== (qe = e(Pe)) && (Z.value = (Z.__value = e(Pe)) ?? "");
        }), y(be, Z);
      });
      var q;
      Xs(D);
      var K = h(D, 2);
      wt(K, 21, () => e(p), ta, (be, Pe) => {
        var Z = Yi(), ie = f(Z), qe = {};
        j(() => {
          B(ie, u[e(Pe)]), qe !== (qe = e(Pe)) && (Z.value = (Z.__value = e(Pe)) ?? "");
        }), y(be, Z);
      });
      var F;
      Xs(K);
      var le = h(K, 2);
      {
        var ve = (be) => {
          var Pe = J1();
          j(() => Oa(Pe, a().value ?? "")), V("input", Pe, (Z) => m("value", Z.currentTarget.value)), y(be, Pe);
        };
        G(le, (be) => {
          e(v) && be(ve);
        });
      }
      var ge = h(le, 2), oe = f(ge);
      oe.value = oe.__value = "end";
      var _e = h(oe);
      _e.value = _e.__value = "0";
      var W;
      Xs(ge);
      var se = h(R, 2), ae = f(se), J = f(ae), ke = f(J), Oe = h(J, 2), ye = f(Oe), Ee = h(ae, 2), Re = f(Ee), We = h(Ee, 2);
      j(
        (be, Pe, Z) => {
          S !== (S = a().decision ?? "exclude") && (P.value = (P.__value = a().decision ?? "exclude") ?? "", ms(P, a().decision ?? "exclude")), q !== (q = a().column) && (D.value = (D.__value = a().column) ?? "", ms(D, a().column)), F !== (F = a().op) && (K.value = (K.__value = a().op) ?? "", ms(K, a().op)), W !== (W = be) && (ge.value = (ge.__value = be) ?? "", ms(ge, be)), B(ke, e(k)), ue(Oe, "title", Pe), B(ye, Z), Ee.disabled = r(), B(Re, r() ? "Saving…" : e(g) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => Zh(a()),
          () => wo(a())
        ]
      ), V("change", P, (be) => m("decision", be.currentTarget.value)), V("change", D, (be) => m("column", be.currentTarget.value)), V("change", K, (be) => m("op", be.currentTarget.value)), V("change", ge, (be) => m("at", be.currentTarget.value)), V("click", Ee, function(...be) {
        t.onconfirm?.apply(this, be);
      }), V("click", We, function(...be) {
        t.onclear?.apply(this, be);
      }), y(O, L);
    };
    G(x, (O) => {
      a() && t.screen.rule === !1 ? O(E) : a() && O(z, 1);
    });
  }
  y(n, _), zt();
}
Dt(["click", "change", "input"]);
var em = /* @__PURE__ */ T('<span class="svelte-aof9c2"> </span>'), tm = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), nm = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), am = /* @__PURE__ */ T('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function rm(n, t) {
  Pt(t, !0);
  let a = ne(t, "rules", 19, () => []), r = ne(t, "unmatched", 3, null), s = ne(t, "busy", 3, !1);
  var o = am(), l = f(o), i = h(f(l));
  {
    var c = (m) => {
      var _ = em(), x = f(_);
      j(() => B(x, a().length)), y(m, _);
    };
    G(i, (m) => {
      a().length && m(c);
    });
  }
  var u = h(l, 2), d = f(u), p = h(u, 2), v = f(p);
  wt(v, 19, a, (m) => m.id, (m, _, x) => {
    var E = tm(), z = f(E), O = f(z), L = h(z, 2), R = f(L), P = h(L, 2);
    let N;
    var I = f(P), S = h(P, 2), D = f(S), q = h(S, 2), K = f(q), F = h(K, 2), le = h(F, 2);
    j(
      (ve, ge, oe) => {
        B(O, e(x) + 1), ue(L, "title", e(_).predicate), B(R, ve), N = Ze(P, 1, "dec svelte-aof9c2", null, N, { exclude: e(_).decision === "exclude" }), B(I, e(_).decision === "exclude" ? "Exclude" : "Keep"), B(D, `${ge ?? ""} files · ${oe ?? ""}`), K.disabled = s() || e(x) === 0, ue(K, "aria-label", `Move rule ${e(x) + 1} up`), F.disabled = s() || e(x) === a().length - 1, ue(F, "aria-label", `Move rule ${e(x) + 1} down`), le.disabled = s(), ue(le, "aria-label", `Delete rule ${e(x) + 1}`);
      },
      [
        () => wo(e(_).term),
        () => mt(e(_).paths),
        () => Bn(e(_).bytes)
      ]
    ), V("click", K, () => t.onmove(e(_), e(x) - 1)), V("click", F, () => t.onmove(e(_), e(x) + 1)), V("click", le, () => t.ondelete(e(_))), y(m, E);
  });
  var g = h(v, 2);
  {
    var k = (m) => {
      var _ = nm(), x = h(f(_), 6), E = f(x);
      j((z, O) => B(E, `${z ?? ""} files · ${O ?? ""}`), [
        () => mt(r().paths),
        () => Bn(r().bytes)
      ]), y(m, _);
    };
    G(g, (m) => {
      r() && m(k);
    });
  }
  j(() => B(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(n, o), zt();
}
Dt(["click"]);
function ko(n) {
  return n.k ?? n.s;
}
function Cr(n) {
  const t = n.m ?? [n];
  return {
    key: ko(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function sm(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || om(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function om(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Ui(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function tl(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function lm(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function im(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Bu(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Bu(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function cm(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return im(n) + `
` + a;
}
function um() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, p, v = null, g = !1, k = $r) {
      (!(u === r && d === s && v === o && g === l && k === i) || c[0] !== n[0] || c.length < a) && (t = [], a = 0, r = u, s = d, o = v, l = g, i = k), n = c, !(r <= 0) && (a = lo(t, n, a, r, p, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = kn(t, c, c);
      return u ? Na(n, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[Hu(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = kn(t, c, c);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < c ? t[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, p) => dm({ rows: t, items: n, width: r, look: s }, c, u, d, p)
  };
}
function Hu(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function dm({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = Hu(n, s);
  let p;
  if (o === "ArrowUp") p = d - 1;
  else if (o === "ArrowDown") p = d + 1;
  else if (o === "PageUp") p = Math.min(d - 1, _(n[d].top - l));
  else if (o === "PageDown") p = Math.max(d + 1, _(n[d].top + l));
  else return null;
  const v = Fa(n[d], t, a, r)[s - n[d].from], g = i ?? v.x + v.w / 2;
  if (p < 0 || p >= n.length) return { at: s, goal: g };
  const k = (x) => Math.max(x.x - g, g - x.x - x.w, 0);
  return { at: Fa(n[p], t, a, r).reduce(
    (x, E) => k(E) < k(x) ? E : x
  ).index, goal: g };
  function _(x) {
    return kn(n, x, x)[0];
  }
}
function fm(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: m, top: _ }, x) => {
    if (!m) return;
    const E = m.slice(0, 4);
    s.at(-1)?.year !== E && s.push({ year: E, held: [] }), s.at(-1).held.push({ day: m, top: _, end: Math.max(_, Math.min(t, n[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((m) => m.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const p = d ? s.find((m) => m.year === r) ?? s[0] : null, v = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((a - v) / 2));
  return { rungs: s.map((m) => {
    const _ = { year: m.year, y: g, tall: u + (m === p ? 12 * c : 0), slots: Array(12).fill(null) }, x = m === p ? c : Math.max(0, u - c) / 12;
    for (const E of m.held) {
      const z = Number(E.day.slice(5, 7)) - 1, O = l ? 11 - z : z;
      _.slots[O] = { ...E, y: g + c + O * x, tall: x };
    }
    return g += _.tall, _;
  }), pitch: c, named: d, newest: l };
}
function nl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var vm = /* @__PURE__ */ T("<b> </b>"), hm = /* @__PURE__ */ T("<div><span> </span> <!></div>"), gm = /* @__PURE__ */ T('<div role="presentation" aria-hidden="true"></div>');
function pm(n, t) {
  Pt(t, !0);
  let a = ne(t, "months", 19, () => []), r = ne(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ ee(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ ee(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ ee(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ ee(!1), u = /* @__PURE__ */ ee(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ ee(
    null
    // the year that is open
  );
  const p = /* @__PURE__ */ U(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ U(() => fm(a(), e(p), e(l), e(d))), g = /* @__PURE__ */ U(() => e(v).rungs), k = /* @__PURE__ */ U(() => e(i) === null || !e(g).length ? null : nl(e(v), e(i))), m = /* @__PURE__ */ U(() => {
    const D = Array.from({ length: 12 }, (q, K) => Zf(`2001-${String(K + 1).padStart(2, "0")}-01`).name[0]);
    return e(v).newest ? D.reverse() : D;
  });
  It(() => {
    const D = e(o)?.slice(0, 4);
    if (e(c) || !D) return;
    const q = setTimeout(() => w(d, D, !0), s);
    return () => clearTimeout(q);
  });
  let _ = null;
  It(() => {
    r() || !a().length || (_ = null, ln(E));
  });
  function x({ day: D, top: q }) {
    window.scrollTo(0, q), _ = { day: D, y: window.scrollY }, E();
  }
  function E() {
    _?.y !== window.scrollY && (_ = null);
    const D = _ ? _.day : t.dayAt(window.scrollY);
    D !== void 0 && D?.slice(0, 7) !== e(o)?.slice(0, 7) && w(o, D, !0), e(o) && w(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  It(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), bn(() => (window.addEventListener("scroll", E, { passive: !0 }), () => window.removeEventListener("scroll", E)));
  const z = (D) => Math.max(0, Math.min(e(l), D.clientY - D.currentTarget.getBoundingClientRect().top));
  function O(D) {
    D.button !== 0 || !e(g).length || (D.preventDefault(), D.currentTarget.setPointerCapture(D.pointerId), w(c, !0), w(i, z(D), !0), x(nl(e(v), e(i))));
  }
  function L(D) {
    const q = e(i);
    w(i, z(D), !0), e(c) && e(i) !== q && x(nl(e(v), e(i)));
  }
  function R(D) {
    w(c, !1), w(i, null), D.pointerType !== "mouse" && w(u, !1);
  }
  function P() {
    e(c) || (w(u, !1), w(i, null));
  }
  var N = gm();
  let I, S;
  wt(N, 21, () => a().length > 1 ? e(g) : [], (D) => D.year, (D, q) => {
    const K = /* @__PURE__ */ U(() => e(o)?.startsWith(e(q).year));
    var F = hm();
    let le, ve;
    var ge = f(F);
    let oe;
    var _e = f(ge), W = h(ge, 2);
    wt(W, 17, () => e(q).slots, ta, (se, ae, J) => {
      var ke = vm();
      let Oe;
      qt(ke, "", {}, { "--slot": J + 1 });
      var ye = f(ke);
      j(
        (Ee) => {
          Oe = Ze(ke, 1, "svelte-13u5rpl", null, Oe, Ee), B(ye, e(ae) ? e(m)[J] : "");
        },
        [
          () => ({
            none: !e(ae),
            here: e(K) && e(ae)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ae) && e(ae).day === e(k)?.day
          })
        ]
      ), y(se, ke);
    }), j(
      (se, ae) => {
        le = Ze(F, 1, "rung svelte-13u5rpl", null, le, { open: e(v).named && e(q).year === e(d) }), ve = qt(F, "", ve, { "--y": `${e(q).y ?? ""}px` }), oe = Ze(ge, 1, "svelte-13u5rpl", null, oe, se), B(_e, ae);
      },
      [
        () => ({
          here: e(K),
          aim: e(k)?.day.startsWith(e(q).year)
        }),
        () => e(q).year.slice(2)
      ]
    ), y(D, F);
  }), j(() => {
    I = Ze(N, 1, "edge svelte-13u5rpl", null, I, { using: e(u) }), ue(N, "hidden", r()), S = qt(N, "", S, { "--pitch": `${e(v).pitch ?? ""}px` });
  }), Tt("pointerenter", N, () => w(u, !0)), V("pointerdown", N, O), V("pointermove", N, L), V("pointerup", N, R), Tt("pointercancel", N, R), Tt("pointerleave", N, P), er(N, "clientHeight", (D) => w(l, D)), y(n, N), zt();
}
Dt(["pointerdown", "pointermove", "pointerup"]);
const ur = 640, mm = ur * ur / 2, Ra = 32, Wi = 24, Ki = 8, bm = 3, _m = 15e3, wm = 2, ym = 4, xm = 80;
function km(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let p = [], v = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), m = 0, _ = 0, x = 0, E = 0, z = !1, O = !1;
  function L(q) {
    if (!O) {
      p = q.slice(0, Ra * (z ? s.length : Wi)), v = new Set(p);
      for (let K = p.length - 1; K >= 0; K--) {
        const F = o.get(p[K]);
        F !== void 0 && (o.delete(p[K]), o.set(p[K], F));
      }
      R();
    }
  }
  function R() {
    const q = performance.now();
    for (; !O && x < bm && u.length < Ki * 2; ) {
      const K = [];
      for (const F of p)
        if (!(o.has(F) || i.has(F) || q - (c.get(F) ?? -1 / 0) < _m) && K.push(F) === Ki)
          break;
      if (!K.length) return;
      for (const F of K) i.add(F);
      P(K);
    }
  }
  async function P(q) {
    x++;
    try {
      const K = await fetch("/g?l=" + q.join("."));
      if (!K.ok) throw new Error(String(K.status));
      const F = new Uint8Array(await K.arrayBuffer());
      let le = q.length;
      q.forEach((ve, ge) => {
        if (F[ge] !== 1) {
          c.set(ve, performance.now()), i.delete(ve);
          return;
        }
        u.push({ hash: ve, data: F.subarray(le, le += mm) });
      });
    } catch {
      for (const K of q)
        c.set(K, performance.now()), i.delete(K);
    }
    x--, !O && (u.length && !E && (E = requestAnimationFrame(S)), R());
  }
  function N() {
    for (; !z; ) I();
    if (l.length) return l.pop();
    for (const [q, K] of o)
      if (!(v.has(q) || g.has(q)))
        return o.delete(q), K;
    return null;
  }
  function I() {
    const q = n.createTexture();
    if (n.bindTexture(r, q), n.texStorage3D(r, 1, t, ur, ur, Ra), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(q), z = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const K = s.push(q) * Ra - Ra;
    for (let F = Ra - 1; F >= 0; F--) l.push(K + F);
    z = s.length === Wi;
  }
  function S() {
    if (E = 0, O) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const q = performance.now() + 2;
    for (; u.length && d.length < ym && performance.now() < q; ) {
      for (let K = 0; K < wm && u.length; ) {
        const { hash: F, data: le } = u.shift();
        if (i.delete(F), !v.has(F)) continue;
        const ve = N();
        if (ve === null) {
          c.set(F, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(ve / Ra)]), n.compressedTexSubImage3D(r, 0, 0, 0, ve % Ra, ur, ur, 1, t, le), o.set(F, ve), k.add(F), K++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (E = requestAnimationFrame(S)), k.size && !_ && (_ = setTimeout(D, Math.max(0, m + xm - performance.now()))), R();
  }
  function D() {
    _ = 0, m = performance.now();
    const q = k;
    k = /* @__PURE__ */ new Set(), a(q);
  }
  return {
    SIDE: ur,
    want: L,
    /** Where a photograph's is, or null. */
    find(q) {
      const K = o.get(q);
      return K === void 0 ? null : { texture: s[Math.floor(K / Ra)], layer: K % Ra };
    },
    /** These stay where they are until something else is pinned. */
    pin(q) {
      g = q;
    },
    stop() {
      O = !0, cancelAnimationFrame(E), clearTimeout(_), u.length = 0, o.clear();
    }
  };
}
const Va = 256, Gi = Va * Va / 2, Sm = 0.9, Or = 256, Mm = 128, Em = 64, Vi = 2, Tm = 2, Am = 5e3, Rm = 8, Pm = 16, zm = 4, Cm = 5, Xi = 1, Zi = [4, 4, 4, 4, 3, 2], al = 21, ai = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, Om = 12, Lm = `#version 300 es
layout(location=0) in vec4 here; // x y w h
layout(location=1) in vec4 there;
layout(location=2) in vec4 crops; // u and v scale, here and there
layout(location=3) in vec4 look; // layer, radius, how deep in its stack or -1, fade
layout(location=4) in vec3 flat_;
layout(location=5) in vec2 parts; // how much of its height is drawn, here and there
uniform vec2 size;
uniform float from; // how far down each arrangement is
uniform float to;
uniform float turn; // how far on the way there, 0 to 1
uniform float spread; // above 0, shadows are being drawn and not photographs
flat out float seen;
out vec3 at;
out vec2 spot;
flat out vec2 extent;
flat out float radius;
flat out vec3 colour;
flat out float deep;
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  vec4 box = mix(here + vec4(0.0, from, 0.0, 0.0), there + vec4(0.0, to, 0.0, 0.0), turn);
  float drawn = mix(parts.x, parts.y, turn);
  float layer = look.x;
  // A shadow is only seen on the cards above, so the foot of the box casts none.
  float tall = spread > 0.0 ? min(drawn, look.y * 2.0) : drawn;
  vec2 p = mix(box.xy - spread, box.xy + vec2(box.z, tall) + spread, corner);
  vec2 clip = p / size;
  gl_Position = vec4(clip.x * 2.0 - 1.0, 1.0 - clip.y * 2.0, 0.0, 1.0);
  if (spread > 0.0 && look.z < 0.0) gl_Position = vec4(2.0, 2.0, 0.0, 1.0);
  spot = p - box.xy - box.zw * 0.5;
  at = vec3(spot / box.zw * mix(crops.xy, crops.zw, turn) + 0.5, layer);
  deep = look.z;
  // As glide.js has it.
  seen = look.w == 0.0 ? 1.0 : smoothstep(0.0, 1.0, (look.w < 0.0 ? 1.0 - turn : turn) * 1.3 - 0.3);
  extent = box.zw * 0.5;
  radius = look.y;
  colour = flat_;
}`, Nm = `#version 300 es
precision mediump float;
precision mediump sampler2DArray;
uniform sampler2DArray sheet;
in vec3 at;
in highp vec2 spot;
flat in highp vec2 extent;
flat in float radius;
flat in vec3 colour;
flat in float deep;
flat in float seen;
uniform highp float spread;
uniform highp float px; // a CSS pixel
uniform highp float side; // of the pictures
uniform highp vec3 drops[2];
uniform vec3 shadow;
uniform vec4 rim;
uniform float shine;
uniform float dim;
out vec4 ink;
// The pictures have no smaller copies of themselves, so where one is drawn well under its own
// size a pixel is the mean of four looks at it. One look would leave gaps, and they shimmer
// as the picture shrinks.
vec3 picture() {
  highp vec2 across = dFdx(at.xy);
  highp vec2 down = dFdy(at.xy);
  highp float most = max(length(across), length(down)) * side;
  highp float reach = clamp(most - 1.0, 0.0, 1.0);
  if (reach == 0.0) return texture(sheet, at).rgb;
  highp vec2 a = (across * 0.375 + down * 0.125) * reach;
  highp vec2 b = (down * 0.375 - across * 0.125) * reach;
  return 0.25 * (texture(sheet, vec3(at.xy + a, at.z)).rgb + texture(sheet, vec3(at.xy - a, at.z)).rgb
    + texture(sheet, vec3(at.xy + b, at.z)).rgb + texture(sheet, vec3(at.xy - b, at.z)).rgb);
}
highp float outside(highp vec2 p) {
  highp vec2 q = abs(p) - extent + radius;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
}
void main() {
  highp float edge = outside(spot);
  if (spread > 0.0) {
    float clear = 1.0;
    for (int i = 0; i < 2; i++) {
      highp float far = outside(spot - vec2(0.0, drops[i].x * px)) / (drops[i].y * px);
      clear *= 1.0 - drops[i].z / (1.0 + exp(1.7 * far)); // near enough a blurred edge
    }
    float line = rim.a * clamp(0.5 - edge + px, 0.0, 1.0);
    ink = vec4(rim.rgb * line, line) + vec4(shadow, 1.0) * (1.0 - clear) * (1.0 - line);
    ink *= seen;
    return;
  }
  float cover = clamp(0.5 - edge, 0.0, 1.0);
  vec3 c = at.z < 0.0 ? colour : picture();
  if (deep >= 0.0) {
    c = mix(c, vec3(1.0), shine * clamp(0.5 + outside(spot - vec2(0.0, px)), 0.0, 1.0));
    c *= 1.0 - dim * deep;
  }
  ink = vec4(c * cover, cover) * seen;
}`;
function Tl(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Ji(n, t, { x: a, y: r, w: s, h: o }) {
  return ei(n, t, s, o).map(({ rest: l }) => {
    const i = -l.y - o * (1 - l.s) / 2;
    return {
      x: a + s * (1 - l.s) / 2,
      y: r - i,
      w: s * l.s,
      h: o * l.s,
      shown: i + 6
    };
  });
}
const Al = (n) => n > Va * Sm;
function Im(n, t, a, r, s) {
  const o = s ? a - t * (1 + Xi) : t * Xi;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function Dm(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, Lm], [n.FRAGMENT_SHADER, Nm]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function Fm(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? Dm(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), v = [];
  let g = 0, k = !1, m = !1;
  r.useProgram(o);
  const _ = (Ne) => r.getUniformLocation(o, Ne), x = _("size"), E = _("from"), z = _("to"), O = _("turn"), L = _("spread"), R = _("side"), P = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, P);
  for (const Ne of Zi.keys())
    r.enableVertexAttribArray(Ne), r.vertexAttribDivisor(Ne, 1);
  r.enable(r.BLEND);
  const N = km(r, l, (Ne) => {
    for (const Ke of Ne) Re.has(Ke) && (be = !0);
    be && t.arrived();
  }), I = [];
  let S = 0, D = !1, q = 0, K = 0;
  function F() {
    for (; !m && !k && !D && S < Vi && S + I.length < Vi + Tm; ) {
      const Ne = t.next(Em);
      if (!Ne.length) break;
      for (const Ke of Ne) d.add(Ke);
      ve(Ne);
    }
    m || S || I.length || (p.size && !k && !K && q < Rm && (K = setTimeout(le, Am * 2 ** Math.min(q++, 4))), t.idle());
  }
  function le() {
    clearTimeout(K), K = 0, D = !1;
    for (const Ne of p) d.delete(Ne);
    p.clear(), F();
  }
  async function ve(Ne) {
    S++;
    try {
      const Ke = await fetch("/g?s=" + Ne.join("."));
      if (!Ke.ok) throw new Error(String(Ke.status));
      const de = new Uint8Array(await Ke.arrayBuffer()), ce = Ne.filter((xe, Se) => de[Se] === 1);
      ce.length && (I.push({ hashes: ce, data: de.subarray(Ne.length) }), q = 0), Ne.forEach((xe, Se) => de[Se] === 1 || p.add(xe));
    } catch {
      for (const Ke of Ne) p.add(Ke);
      D = !0;
    }
    S--, !m && (I.length && _e(), F());
  }
  const ge = [];
  let oe = 0;
  function _e() {
    !oe && !m && (oe = requestAnimationFrame(W));
  }
  function W() {
    if (oe = 0, m) return;
    for (; ge.length && r.getSyncParameter(ge[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(ge.shift());
    const Ne = performance.now() + 2;
    let Ke = !1;
    for (; I.length && !k && ge.length < zm && performance.now() < Ne; ) {
      const de = I[0], ce = g % Or;
      if (ce === 0 && !se()) break;
      const xe = Math.min(Pm, de.hashes.length, Or - ce);
      r.bindTexture(i, v[Math.floor(g / Or)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ce,
        Va,
        Va,
        xe,
        l,
        de.data.subarray(0, xe * Gi)
      );
      for (const Se of de.hashes.splice(0, xe))
        u.set(Se, g++), Ee.has(Se) && (be = !0);
      de.data = de.data.subarray(xe * Gi), de.hashes.length || I.shift(), ge.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ke = !0;
    }
    k && (I.length = 0), Ke && t.arrived(), I.length && _e(), F();
  }
  function se() {
    if (v.length >= Mm)
      return k = !0, !1;
    const Ne = r.createTexture();
    return r.bindTexture(i, Ne), r.texStorage3D(i, 1, l, Va, Va, Or), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ne), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), v.push(Ne), !0);
  }
  let ae = 0, J = 0, ke = 0, Oe = 0, ye = !0;
  const Ee = /* @__PURE__ */ new Set(), Re = /* @__PURE__ */ new Set();
  let We = /* @__PURE__ */ new Set(), be = !1, Pe = "";
  function Z() {
    const Ne = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ne === Pe && !ye) return !1;
    Pe = Ne;
    const { rim: Ke, ink: de, drops: ce, shine: xe, dim: Se } = ai[Pe];
    return r.uniform1f(_("px"), Oe), r.uniform4fv(_("rim"), Ke), r.uniform3fv(_("shadow"), de), r.uniform3fv(_("drops"), ce), r.uniform1f(_("shine"), xe), r.uniform1f(_("dim"), Se), !0;
  }
  function ie(Ne, Ke, de) {
    Ke === J && Ne === ke && de === Oe || (J = Ke, ke = Ne, Oe = de, a.width = Math.round(Ne * de), a.height = Math.round(Ke * de), a.style.width = Ne + "px", a.style.height = Ke + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(x, a.width, a.height), ye = !0);
  }
  function qe({ rows: Ne, items: Ke, width: de, look: ce, top: xe, upward: Se, vh: ut, whole: bt, between: Lt }) {
    if (m || de <= 0) return;
    const Q = window.devicePixelRatio || 1, re = Math.min(ut * Cm, Math.ceil(bt), Math.floor(c / Q));
    if (a.hidden = re <= 0, a.hidden) return;
    ie(de, re, Q), Z() && (ye = !0);
    const Te = Im(xe, ut, J, bt, Se), ze = xe - ae < ut * (Se ? 2 : 0.25) && ae > 0 || ae + J - xe - ut < ut * (Se ? 0.25 : 2) && ae + J < bt;
    if (!ye && (!ze || Te === ae)) return;
    ye = !1, ae = Te, a.style.transform = "translateY(" + ae + "px)";
    const nt = [], vt = Lt(ae, ae + J);
    for (let Y = vt ? vt[0] : 0; vt && Y <= vt[1]; Y++) {
      const { top: pe, height: Le } = Ne[Y];
      for (const { index: Ye, x: Xe, w: te, dy: me } of Fa(Ne[Y], Ke, de, ce)) {
        const Be = { x: Xe, y: pe + me, w: te, h: Le - me };
        nt.push({ index: Ye, a: Be, b: Be, fade: 0 });
      }
    }
    const Ie = Ve(nt, Ke, ce, ae, ae);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, P), r.bufferData(r.ARRAY_BUFFER, Ie.data, r.STREAM_DRAW), Ge(Ie);
  }
  function Ve(Ne, Ke, de, ce, xe) {
    const Se = Oe;
    Ee.clear(), Re.clear(), We = /* @__PURE__ */ new Set(), be = !1;
    const ut = [[], []];
    let bt = 0;
    const Lt = (ze, nt, vt, Ie, Y, pe, Le) => {
      let Ye = u.get(ze.s);
      Ye === void 0 && (Ee.add(ze.s), Ye = u.get(nt.s), ze = nt);
      let Xe = Ye === void 0 ? null : v[Math.floor(Ye / Or)], te = Ye === void 0 ? -1 : Ye % Or;
      const me = Al(Math.max(Ie.w, Ie.h, Y.w, Y.h) * Se);
      if (pe <= 0 && (me || Ye === void 0)) {
        const ht = N.find(ze.s);
        ht && ({ texture: Xe, layer: te } = ht), me && (ht ? We : Re).add(ze.s);
      }
      const [Be, fe] = Tl(ze, Ie.w, Ie.h), [Ce, st] = Ie === Y ? [Be, fe] : Tl(ze, Y.w, Y.h), Fe = ut[Le ? 0 : 1][Math.max(0, pe)] ??= /* @__PURE__ */ new Map();
      let Qe = Fe.get(Xe);
      Qe || Fe.set(Xe, Qe = []), Qe.push(
        Ie.x * Se,
        (Ie.y - ce) * Se,
        Ie.w * Se,
        Ie.h * Se,
        Y.x * Se,
        (Y.y - xe) * Se,
        Y.w * Se,
        Y.h * Se,
        Be,
        fe,
        Ce,
        st,
        te,
        (pe < 0 ? 3 : 5) * Se,
        pe,
        Le,
        vt[0],
        vt[1],
        vt[2],
        Math.min(Ie.shown ?? Ie.h, Ie.h) * Se,
        Math.min(Y.shown ?? Y.h, Y.h) * Se
      ), bt++;
    };
    for (const { index: ze, a: nt, b: vt, fade: Ie } of Ne) {
      const Y = Ke[ze], pe = u.has(Y.s) ? [0, 0, 0] : t.colour(Y);
      if (!pe) {
        Ee.add(Y.s);
        continue;
      }
      const Le = _s(de, Y);
      if (Lt(Y, Y, pe, nt, vt, Le.length ? 0 : -1, Ie), !Le.length) continue;
      const Ye = Ji(de, Le.length, nt), Xe = nt === vt ? Ye : Ji(de, Le.length, vt);
      Le.forEach((te, me) => Lt(te, Y, pe, Ye[me], Xe[me], me + 1, Ie));
    }
    for (const ze of ut) ze.reverse();
    const Q = new Float32Array(bt * al);
    let re = 0;
    for (const ze of ut.flat())
      for (const nt of ze?.values() ?? [])
        Q.set(nt, re), re += nt.length;
    const Te = ut.map(
      (ze) => ze.filter(Boolean).map(
        (nt) => [...nt].map(([vt, Ie]) => ({ texture: vt, floats: Ie.length }))
      )
    );
    return { data: Q, passes: Te };
  }
  function Ge({ passes: Ne }) {
    let Ke = 0;
    for (const de of Ne)
      for (const ce of de) {
        de.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(L, Om * Oe), je(Ke, ce.reduce((xe, { floats: Se }) => xe + Se, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(L, 0);
        for (const { texture: xe, floats: Se } of ce)
          r.bindTexture(i, xe), r.uniform1f(R, v.includes(xe) ? Va : N.SIDE), je(Ke, Se), Ke += Se;
      }
  }
  function je(Ne, Ke) {
    let de = Ne * 4;
    Zi.forEach((ce, xe) => {
      r.vertexAttribPointer(xe, ce, r.FLOAT, !1, al * 4, de), de += ce * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ke / al);
  }
  const ot = r.createBuffer();
  let et = null;
  function tt(Ne, Ke, de, { width: ce, top: xe, vh: Se }) {
    if (m) return;
    const ut = window.devicePixelRatio || 1;
    a.hidden = !1, ie(ce, Math.max(J, Se), ut), (xe < ae || xe + Se > ae + J) && (ae = xe < ae ? xe : xe + Se - J, a.style.transform = "translateY(" + ae + "px)"), Z(), ye = !0, r.bindBuffer(r.ARRAY_BUFFER, ot), (et?.near !== Ne.near || be) && (et = { near: Ne.near, set: Ve(Ne.near, Ne.items, Ne.look, ...Ne.down) }, r.bufferData(r.ARRAY_BUFFER, et.set.data, r.STATIC_DRAW), N.pin(We)), r.uniform1f(E, (Ke[0] + xe - ae) * ut), r.uniform1f(z, (Ke[1] + xe - ae) * ut), r.uniform1f(O, de), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ae + J - xe - Se) * ut), a.width, Math.ceil(Se * ut) + 1), Ge(et.set), r.disable(r.SCISSOR_TEST);
  }
  function ft() {
    et = null, N.pin(/* @__PURE__ */ new Set()), r.uniform1f(E, 0), r.uniform1f(O, 0), ye = !0;
  }
  function xt() {
    m = !0, clearTimeout(K), cancelAnimationFrame(oe), I.length = 0, u.clear(), N.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    m || (xt(), t.lost());
  }), n.prepend(a), {
    paint: qe,
    glide: tt,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ft,
    /** Whether a photograph's picture is here to draw. */
    has: (Ne) => u.has(Ne),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: N.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ne) => We.has(Ne),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ne) => d.has(Ne),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      q = 0, D ? le() : F();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ye = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return be && (ye = !0), be;
    },
    destroy() {
      xt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const on = 8, lr = 18, Ga = 5, So = 24, jm = 3, Bm = 380, Qi = 50, Hm = 16, qu = (n, t, a) => n + (t - n) * a;
function rl(n, t, a, r, s = () => 0) {
  return ei(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = qu(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const qr = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, $i = /* @__PURE__ */ new Map();
function qm(n, t) {
  const a = `${n} ${t}`;
  let r = $i.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = ai[n];
  r = document.createElement("canvas"), r.width = Math.round((So * 2 + 1) * t), r.height = Math.round((on * 2 + lr + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(on - u, on - u, So * 2 + 1 - (on - u) * 2, 200, Ga + u);
  };
  c(0), i.fillStyle = qr(o);
  for (const [u, d, p] of [l.slice(3), l.slice(0, 3)])
    p && (i.shadowColor = qr(o, p), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = qr(s, s[3]), i.fill(), $i.set(a, r), r;
}
function Ym({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let v = 0;
  function g(R) {
    R && u.add(R), v ||= requestAnimationFrame((P) => {
      v = 0;
      for (const S of d) S.draw(P);
      const N = performance.now() + jm, I = [...u].map((S) => ({ one: S, near: a(S.el) }));
      I.sort((S, D) => Number(D.near) - Number(S.near));
      for (const { one: S, near: D } of I) {
        if (!D && performance.now() > N) break;
        u.delete(S), S.draw(P);
      }
      (u.size || d.size) && g();
    });
  }
  function k(R, P) {
    s.set(R, P), s.size > r && s.delete(s.keys().next().value);
  }
  function m(R) {
    const P = o.get(R);
    o.delete(R);
    for (const N of P ?? []) N.came(R);
  }
  function _() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: R }) => {
      for (const [P, N] of R)
        N ? k(P, N) : o.has(P) && x(P), s.has(P) && m(P);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const R of [...o.keys()])
        x(R), s.has(R) && m(R);
    }, i;
  }
  function x(R) {
    if (l.has(R)) return;
    const P = new Image();
    if (P.fetchPriority = "low", P.src = n(R), P.complete && P.naturalWidth) {
      k(R, P);
      return;
    }
    l.set(R, P);
    const N = (I) => {
      l.get(R) === P && (l.delete(R), I && k(R, P), m(R));
    };
    P.decode().then(() => N(!0), () => N(!1));
  }
  function E(R) {
    const P = s.get(R);
    return P ? (s.delete(R), s.set(R, P), !0) : !1;
  }
  function z(R, P, N = null) {
    let I = R.filter((D) => !E(D));
    const S = I.length && N ? _() : null;
    S || I.forEach(x), I = I.filter((D) => !s.has(D));
    for (const D of I)
      o.has(D) || o.set(D, /* @__PURE__ */ new Set()), o.get(D).add(P);
    return S && S.postMessage({ need: I, list: N() }), I;
  }
  function O(R, P) {
    const N = o.get(R);
    N?.delete(P), !(!N || N.size) && (o.delete(R), l.get(R)?.removeAttribute("src"), l.delete(R));
  }
  function L() {
    const R = document.createElement("canvas");
    R.className = "deck", R.setAttribute("aria-hidden", "true"), R.hidden = !0;
    const P = R.getContext("2d", { willReadFrequently: !0 }), N = /* @__PURE__ */ new Set();
    let I = null, S = !1, D = 0, q = 0, K = [], F = [];
    const le = { el: R, came: ve, draw: ge };
    function ve(W) {
      N.delete(W), N.size || g(le);
    }
    function ge(W, se = !1) {
      if (!I) return;
      const { frames: ae, w: J, h: ke, look: Oe, tint: ye } = I;
      let Ee = !1;
      F = ae.map((je, ot) => {
        const et = Math.min(1, Math.max(0, (W - q - Qi - (ot + 1) * Hm) / Bm));
        return Ee ||= et < 1 && K[ot] !== D, qu(K[ot] ?? 0, D, 1 - (1 - et) ** 3);
      }), Ee ? d.add(le) : d.delete(le);
      const Re = window.devicePixelRatio || 1, We = rl(Oe, ae.length, J, ke, () => 1), be = Math.ceil(on - We[We.length - 1].y), Pe = Math.round((J + on * 2) * Re), Z = Math.round((be + lr) * Re);
      (R.width !== Pe || R.height !== Z) && (R.width = Pe, R.height = Z, R.style.width = J + on * 2 + "px", R.style.height = be + lr + "px", R.style.top = -be + "px", R.style.left = -on + "px");
      const ie = document.documentElement.dataset.theme === "light" ? "light" : "dark", qe = S ? getComputedStyle(R).getPropertyValue("--accent") : "";
      P.setTransform(1, 0, 0, 1, 0, 0), P.clearRect(0, 0, Pe, Z), P.setTransform(Re, 0, 0, Re, on * Re, be * Re);
      const Ve = rl(Oe, ae.length, J, ke, (je) => F[je]);
      for (let je = Ve.length - 1; je >= 0; je--)
        oe(Ve[je], ae[je], ye, je + 1, ie, Re, qe, se);
      if (se) return;
      const Ge = P.createLinearGradient(0, Ga - 1, 0, lr);
      Ge.addColorStop(0, "rgb(0 0 0 / 0)"), Ge.addColorStop(1, "rgb(0 0 0 / 1)"), P.globalCompositeOperation = "destination-out", P.fillStyle = Ge, P.fillRect(-on, Ga - 1, J + on * 2, lr), P.globalCompositeOperation = "source-over";
    }
    function oe({ x: W, y: se, w: ae, h: J }, ke, Oe, ye, Ee, Re, We, be) {
      const { shine: Pe, dim: Z, rim: ie } = ai[Ee];
      if (be) {
        const tt = (ft, xt) => {
          P.beginPath(), P.roundRect(W - ft, se - ft, ae + ft * 2, lr - se + Ga * 2, Ga + ft), P.fillStyle = xt, P.fill();
        };
        tt(1, qr(ie, ie[3])), tt(0, qr(Oe.map((ft) => ft * (1 - Z * ye))));
        return;
      }
      const qe = qm(Ee, Re), Ve = Math.min(So, ae / 2 + on) * Re, Ge = Math.min(J, lr - se), je = (tt, ft, xt, Ne, Ke) => P.drawImage(qe, tt, 0, ft, Ke * Re, xt, se - on, Ne, Ke);
      je(0, Ve, W - on, Ve / Re, on + Ge), je(So * Re, Re, W - on + Ve / Re, ae + on * 2 - Ve * 2 / Re, on + 1), je(qe.width - Ve, Ve, W + ae + on - Ve / Re, Ve / Re, on + Ge);
      const ot = (tt = 0) => P.roundRect(W, se + tt, ae, Ge + Ga, [Ga, Ga, 0, 0]);
      P.save(), P.beginPath(), ot(), P.fillStyle = qr(Oe), P.fill(), P.clip();
      const et = s.get(ke.s);
      if (et) {
        const [tt, ft] = Tl({ w: et.width, h: et.height }, ae, J), [xt, Ne] = [et.width * tt, et.height * ft], [Ke, de] = [(et.width - xt) / 2, (et.height - Ne) / 2];
        P.drawImage(et, Ke, de, xt, Ne * Ge / J, W, se, ae, Ge);
      }
      P.globalAlpha = We ? 0.5 : Z * ye, P.fillStyle = We || "#000", P.fillRect(W, se, ae, Ge), Pe && (P.beginPath(), ot(), ot(1), P.globalAlpha = Pe, P.fillStyle = "#fff", P.fill("evenodd")), P.restore();
    }
    function _e() {
      for (const W of N) O(W, le);
      N.clear();
    }
    return {
      el: R,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(W, se, ae, J, ke, Oe = null) {
        _e(), I = { frames: W, w: se, h: ae, look: J, tint: ke ?? [0.12, 0.12, 0.14] }, R.hidden = !1, p.add(le), [D, q, K] = [0, 0, W.map(() => 0)];
        for (const ye of z(W.map(({ s: Ee }) => Ee), le, Oe)) N.add(ye);
        ge(performance.now(), N.size > 0);
      },
      /** The cover is another size. */
      resize(W, se) {
        I && (Object.assign(I, { w: W, h: se }), ge(performance.now()));
      },
      hide() {
        I && (_e(), I = null, S = !1, R.hidden = !0, p.delete(le), u.delete(le), d.delete(le));
      },
      /** Pointed at, or not any more. */
      open(W) {
        !I || D === Number(W) || ([K, D, q] = [F, Number(W), performance.now()], W || (q -= Qi), d.add(le), g(le));
      },
      /** Selected, or not any more. */
      wash(W) {
        S !== W && (S = W, I && g(le));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!I) return /* @__PURE__ */ new Map();
        const W = rl(I.look, I.frames.length, I.w, I.h, (se) => F[se]);
        return new Map(I.frames.map(({ id: se }, ae) => [se, W[ae]]));
      }
    };
  }
  return {
    create: L,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(R, P = !1) {
      if (!R.length && !i) return;
      const I = R.flatMap((S) => S.close ? S.list : []).slice(0, r / 2).reverse().filter((S) => !E(S)).reverse();
      _()?.postMessage({ lists: R.map(({ list: S }) => S), needs: I, waiting: [...o.keys()], first: P });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(R) {
      return new Promise((P) => {
        const N = /* @__PURE__ */ new Set(), I = {
          came(S) {
            N.delete(S), N.size || P();
          }
        };
        for (const S of z(R, I)) N.add(S);
        N.size || P();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const R of p) g(R);
    },
    destroy() {
      cancelAnimationFrame(v), i?.terminate(), s.clear();
    }
  };
}
const Um = 1.35, Wm = 1.55, Km = 1.1, Gm = 25, Vm = 15;
function Xm({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? Gm : Vm, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, p = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(p) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: p };
}
function ec(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = ti.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? Wm : Um));
  return a ? l.find((i) => s(a(i), a(n)) >= Km) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const tc = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function Zm(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function Jm({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function Qm(n, t, a, r) {
  const s = (m, _) => {
    const x = m.rows[_];
    return Fa(x, m.items, m.width, m.look).map(({ index: E, x: z, w: O, dy: L }) => ({
      index: E,
      x: z,
      y: x.top + L,
      w: O,
      h: x.height - L,
      top: x.top
    }));
  }, o = kn(n.rows, ...a), l = kn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = e0(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), p = [], v = ({ x: m, w: _ }) => m + _ <= 0 || m >= n.width, g = (m, [_, x]) => m.top + m.height >= _ && m.top <= x;
  for (const [m, _] of u) {
    if (!g(n.rows[m], a) && !g(t.rows[_], r)) continue;
    const x = s(n, m), E = s(t, _), z = Math.max(x[0].index, E[0].index), O = Math.min(x[x.length - 1].index, E[E.length - 1].index), L = (R, P) => R[P - R[0].index];
    for (const R of x) {
      const { index: P } = R, N = P >= z && P <= O, I = P < z ? z : O, S = N ? L(E, P) : nc(R, L(x, I), L(E, I));
      p.push({ index: P, a: R, b: S, only: N ? 0 : -1, fade: N || v(S) ? 0 : -1 });
    }
    for (const R of E) {
      const { index: P } = R;
      if (P >= z && P <= O) continue;
      const N = P < z ? z : O, I = nc(R, L(E, N), L(x, N));
      p.push({ index: P, a: I, b: R, only: 1, fade: v(I) ? 0 : 1 });
    }
  }
  const k = (m, _, x, E, z) => {
    const [O, L] = Mo(m.rows, i, c);
    for (let R = O; R <= L; R++) {
      if (E.has(R) || !g(m.rows[R], x)) continue;
      const P = t0(m, _, E, R);
      for (const N of s(m, R)) {
        const I = P(N);
        p.push({ index: N.index, a: z < 0 ? N : I, b: z < 0 ? I : N, only: z, fade: z });
      }
    }
  };
  return k(n, t, a, u, -1), k(t, n, r, d, 1), p;
}
function Mo(n, t, a) {
  const r = (s) => {
    let o = 0, l = n.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      n[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [r(t), r(a - 1)];
}
function $m(n, t, a) {
  let [r] = Mo(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function e0(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = Mo(n, a, r), [c, u] = Mo(t, a, r), d = [];
  for (let g = l, k = c; g <= i && k <= u; ) {
    const m = Math.min(n[g].to, t[k].to) - Math.max(n[g].from, t[k].from), _ = Math.abs(n[g].top + n[g].height / 2 - s);
    m > 0 && d.push({ i: g, j: k, worth: m / (1 + 2 * _ / o) }), n[g].to < t[k].to ? g++ : k++;
  }
  d.sort((g, k) => k.worth - g.worth);
  const p = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map();
  for (const { i: g, j: k } of d)
    p.has(g) || v.has(k) || (p.set(g, k), v.set(k, g));
  return { ofA: p, ofB: v };
}
function nc(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function t0(n, t, a, r) {
  const s = t.size / n.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let g = r + v; n.rows[g] && Math.abs(g - r) < 12; g += v)
      if (a.has(g)) return { here: o(n.rows[g]), there: o(t.rows[a.get(g)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, p = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (v) => ({ ...v, y: v.y + p - i, top: v.top + p - i });
}
const ac = 2500, n0 = 6e4, a0 = 1500, rc = 2, r0 = 200, sc = 0.5, s0 = 2, o0 = 2, l0 = 3e3, i0 = 4, oc = 1, sl = 2, lc = 4, c0 = 3e7, Js = 1.2, Qs = 110, u0 = 40, d0 = 2200, ic = 120, f0 = 450, v0 = 4, h0 = 80, cc = 150, g0 = 900, p0 = 4, m0 = 400, Lr = 8, b0 = 12, _0 = 4, w0 = 48, uc = 4, dc = 1, y0 = 200, nn = /* @__PURE__ */ new WeakMap();
function x0(n) {
  return nn.get(n).photo.getBoundingClientRect();
}
function k0(n) {
  const { cards: t, photo: a, deck: r } = nn.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function S0(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const p = Ym({
    address: wi,
    online: gn,
    seen: (b) => me.has(Number(b.parentElement?.dataset.index)),
    most: gn ? 1200 : 400
  });
  let v = 0, g = a.look ?? "plain", k = g, m = a.order ?? null, _ = a.beside ?? !1, x = a.tall ?? $r, E = Hr(x), z = 0, O = null, L = null, R = null, P = null, N = !1, I = !1, S = 0, D = 0, q = 0, K = a.onState || (() => {
  }), F = !0, le = 0, ve = !1, ge = !1, oe = null, _e = !1;
  function W(b) {
    if (S <= 0) return;
    const A = s.length, C = De ? De.began : E;
    if (v = lo(s, r, v, S, b, g, m, _, C), s.length > A) {
      const H = s[s.length - 1];
      z = H.top + H.height + cn;
      for (const X of s.slice(A)) o.push(...Qo(X, r, S, g));
    }
    ae();
  }
  function se() {
    if (L === null || N || S <= 0 || v >= L) return 0;
    const b = s.length ? v / s.length : Math.max(1, S / E), A = s.length ? z / s.length : E + cn, C = Math.round((L - v) / b * A);
    return Math.max(0, Math.min(C, c0 - z));
  }
  function ae() {
    n.style.height = z + se() + "px", t.style.top = Math.max(0, z - 1) + "px";
  }
  function J() {
    return window.scrollY - n.offsetTop;
  }
  function ke(b) {
    for (const X of [c, i])
      for (let he = X.length - 1; he >= 0; he--)
        if (X[he].classList.contains("stacked") === b) return X.splice(he, 1)[0];
    const A = document.createElement("div");
    A.className = b ? "tile stacked" : "tile", A.tabIndex = -1;
    const C = document.createElement("div");
    C.className = "tile-photo";
    const H = document.createElement("img");
    return H.decoding = "async", H.draggable = !1, H.addEventListener("load", () => {
      nn.get(A).thumbed = !0, et(A);
    }), H.addEventListener("error", () => A.classList.add("missing")), C.appendChild(H), A.appendChild(C), nn.set(A, { img: H, photo: C, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(A), A;
  }
  function Oe(b, A, C = !1) {
    const H = nn.get(A);
    for (const X of [H.img, ...H.cards.map((he) => he.firstChild)])
      X.complete || X.removeAttribute("src");
    if (ot(H), H.deck?.hide(), H.asked = H.thumbed = !1, A.classList.remove("loaded", "missing", "error", "found"), H.photo.style.backgroundImage = "", l.delete(b), te.delete(b), H.kept = C && !A.contains(document.activeElement), H.kept) {
      c.push(A);
      return;
    }
    A.remove(), i.push(A);
  }
  function ye(b) {
    const A = nn.get(b);
    if (!A.asked) return;
    A.cards.slice(0, A.frames.length).every((H) => H.firstChild.complete) && b.classList.add("dealt");
  }
  function Ee(b, A) {
    const C = nn.get(b);
    for (!d && !C.deck && (C.deck = p.create(), b.insertBefore(C.deck.el, C.photo)); d && C.cards.length < A; ) {
      const H = document.createElement("div");
      H.className = "print", H.hidden = !0;
      const X = document.createElement("img");
      X.decoding = "async", X.draggable = !1, X.fetchPriority = "low", X.addEventListener("load", () => {
        H.classList.add("in"), ye(b);
      }), X.addEventListener("error", () => ye(b)), H.appendChild(X), b.insertBefore(H, b.firstChild), H.style.setProperty("--deep", String(C.cards.length + 1)), C.cards.push(H);
    }
    C.tally || (C.tally = document.createElement("span"), C.tally.className = "tally-chip", C.tally.textContent = "0", C.photo.appendChild(C.tally));
  }
  function Re(b, A, C, H, X, he) {
    const we = nn.get(b);
    C.length && Ee(b, C.length), b.classList.remove("dealt"), we.frames = d ? C : [], we.w = H, we.h = X, !d && C.length && we.deck.show(C, H, X, g, re(A), he && !Se ? null : () => dt(Number(b.dataset.index)));
    for (const He of we.cards)
      He.hidden || (He.hidden = !0, He.className = "print");
    we.tally && (we.tally.firstChild.data = String(A.n));
  }
  function We(b, A) {
    const C = ei(g, b.frames.length, b.w, b.h);
    b.frames.forEach((H, X) => {
      const he = b.cards[X];
      he.dataset.id = String(H.id), he.className = A ? "print" : "print prompt", he.style.setProperty("--rest", Ne(C[X].rest)), he.style.setProperty("--open", Ne(C[X].open)), he.hidden = !1, he.firstChild.src = wi(H.s);
    });
  }
  const be = /* @__PURE__ */ new Set(), Pe = /* @__PURE__ */ new Map();
  let Z = 0;
  const ie = (b, A) => a.sharp && !be.has(b.s) && Cg(b, A.w, A.h, devicePixelRatio);
  function qe(b = J(), A = window.innerHeight) {
    if (!a.sharp || !F || De || d && Se >= Js) return;
    const C = d ? 0 : Math.min(A, Se * cc) * (ve ? -1 : 1), H = [];
    for (const [X, he] of l) {
      const we = nn.get(he), He = r[X];
      if (!we.edge && !ie(He, we)) continue;
      const it = we.y + we.h / 2 - b - A / 2, at = Math.abs(it - C) - we.h / 2, M = Math.max(we.w, we.h) * devicePixelRatio;
      we.edge && at > A * 2 ? (ot(we), et(he)) : ir(M) > we.edge && at < A && H.push({ el: he, item: He, away: at, long: M });
    }
    H.sort((X, he) => X.away - he.away);
    for (const { el: X, item: he, long: we } of H.slice(0, v0 - Z)) Ve(X, he.s, we);
  }
  async function Ve(b, A, C) {
    const H = nn.get(b), X = new Image();
    je(H), H.coming = X;
    const he = new Promise((we, He) => H.halt = He);
    H.edge = ir(C), X.alt = "", X.draggable = !1, X.src = po(A, C), Z++;
    try {
      const we = X.decode().catch((He) => {
        if (H.coming !== X || gn || H.edge === ir(1 / 0)) throw He;
        return H.edge = ir(1 / 0), X.src = po(A), X.decode();
      });
      await Promise.race([we, he]), H.coming === X && Ge(H, A, X);
    } catch {
      H.coming === X && (H.coming = null, H.sharp || (H.edge = 0, be.add(A)));
    }
    et(b), Z--, qe(ut.top, ut.vh);
  }
  function Ge(b, A, C) {
    b.sharp?.remove(), b.sharp = C, b.coming = null, b.img.after(C), Pe.delete(A), Pe.set(A, { img: C, edge: b.edge }), Pe.size > h0 && Pe.delete(Pe.keys().next().value);
  }
  function je(b) {
    b.coming?.removeAttribute("src"), b.coming = null, b.halt?.();
  }
  function ot(b) {
    b.sharp?.remove(), je(b), b.sharp = null, b.edge = 0;
  }
  function et(b) {
    const A = nn.get(b), C = r[Number(b.dataset.index)];
    if (!C || !A.thumbed) return;
    const H = !A.sharp && b.classList.contains("backed") && d?.clear(C.s) && ie(C, A);
    b.classList.toggle("loaded", !H);
  }
  let tt = null, ft = 0;
  function xt(b, A) {
    if (!d) return;
    const C = Se === 0;
    if (clearTimeout(ft), C || (ft = setTimeout(() => {
      !F || De || (Se = 0, xt(J(), window.innerHeight));
    }, Qs)), tt && tt.tall === E && tt.still === C && tt.count === s.length && Math.abs(tt.top - b) < A / 4) return;
    tt = { top: b, tall: E, still: C, count: s.length };
    const X = ve ? -1 : 1, he = b + A / 2 + Se * cc * X, [we, He] = ve ? [uc, dc] : [dc, uc], it = kn(s, he - A * (0.5 + we), he + A * (0.5 + He));
    if (!it) return d.want([]);
    const at = [];
    for (let $ = it[0]; $ <= it[1]; $++) {
      const Ae = s[$], ct = (Ae.top + Ae.height / 2 - he) * X;
      at.push({ row: Ae, away: ct < 0 ? -ct * 2 : ct });
    }
    at.sort(($, Ae) => $.away - Ae.away);
    const M = [];
    for (const { row: $ } of at)
      for (const { index: Ae, w: ct } of Fa($, r, S, g))
        (Al(Math.max(ct, $.height) * devicePixelRatio) || C && M.length < y0) && M.push(r[Ae].s);
    d.want(M);
  }
  const Ne = ({ y: b, s: A }) => `translateY(${b.toFixed(2)}px) scale(${A.toFixed(4)})`;
  let Ke = 0;
  function de(b = J()) {
    if (clearTimeout(Ke), Ke = 0, g === "plain" || !F || !d) return;
    const A = window.innerHeight, C = b - A / 2, H = kn(s, C, C + A * 2);
    if (H)
      for (let X = s[H[0]].from; X < s[H[1]].to; X++) {
        const he = nn.get(l.get(X));
        if (!he || he.asked || (he.asked = !0, !he.frames.length)) continue;
        const we = l.get(X).classList.contains("backed");
        We(he, Se === 0 && !he.kept && !we && me.has(X));
      }
  }
  let ce = 0, xe = 0, Se = 0, ut = { top: 0, vh: window.innerHeight };
  function bt({ top: b, vh: A }) {
    Se < Js ? (de(b), qe(b, A)) : (d || qe(b, A), clearTimeout(Ke), Ke = setTimeout(() => {
      Se = 0, de(), qe();
    }, Qs));
  }
  function Lt(b, A, C, H, X, he) {
    let we = l.get(b);
    const He = r[b];
    if (te.delete(b)) {
      const it = nn.get(we);
      it.w = H, it.h = X, it.deck?.resize(H, X), we.classList.contains("loaded") || u.push(b);
    }
    if (!we) {
      const it = _s(g, He);
      we = ke(it.length > 0), we.dataset.index = String(b);
      const at = nn.get(we).img;
      Re(we, He, it, H, X, he), at.fetchPriority = he ? "high" : "low", we.classList.remove("loaded", "missing"), at.src = Ir(He.s), at.complete && at.naturalWidth && (nn.get(we).thumbed = !0, we.classList.add("loaded"));
      const M = d?.has(He.s) ?? !1;
      we.classList.toggle("backed", M);
      const $ = ie(He, nn.get(we)) ? Pe.get(He.s) : null;
      $ && !$.img.isConnected && $.edge >= ir(Math.max(H, X) * devicePixelRatio) && (nn.get(we).edge = $.edge, Ge(nn.get(we), He.s, $.img)), M || u.push(b), a.fill && a.fill(we, He), Q(we), we.isConnected || n.appendChild(we), l.set(b, we);
    }
    nn.get(we).y = C, we.style.width = H + "px", we.style.height = X + "px", we.style.transform = "translate(" + A + "px," + C + "px)";
  }
  function Q(b) {
    nn.get(b).deck?.wash(b.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function re(b) {
    return b.tint === void 0 && (b.tint = b.th ? a.average(b.th) : null), b.tint;
  }
  function Te(b, A) {
    A.th && (A.url === void 0 && (A.url = a.thumbHash(A.th)), A.url && (nn.get(b).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function ze() {
    q = 0;
    const b = performance.now() + i0, A = [];
    for (const H of u) {
      const X = l.get(H);
      X && !X.classList.contains("loaded") && A.push(H);
    }
    A.sort((H, X) => Number(me.has(X)) - Number(me.has(H)));
    let C = 0;
    for (; C < A.length && performance.now() < b; ) {
      const H = A[C++];
      Te(l.get(H), r[H]);
    }
    u.length = 0;
    for (const H of A.slice(C)) u.push(H);
    u.length && (q = requestAnimationFrame(ze));
  }
  const nt = /* @__PURE__ */ new Map(), vt = [];
  let Ie = "";
  function Y(b, A) {
    const C = o.length ? kn(o, b - A, b + A * 2) : null, H = C ? C.join() : "";
    if (H !== Ie) {
      Ie = H;
      for (const [X, he] of nt)
        C && X >= C[0] && X <= C[1] || (nt.delete(X), he.remove(), vt.push(he));
      for (let X = C?.[0] ?? 0; C && X <= C[1]; X++) {
        if (nt.has(X)) continue;
        const he = o[X], we = vt.pop() ?? a.makeHead();
        we.dataset.head = String(X), pe(we, he), n.appendChild(we), nt.set(X, we);
      }
    }
  }
  function pe(b, A) {
    b.style.width = A.w + "px", b.style.height = A.height + "px", b.style.transform = "translate(" + A.x + "px," + A.top + "px)", a.fillHead(b, A, Ye(A.at));
  }
  function Le() {
    for (const b of nt.values())
      b.remove(), vt.push(b);
    nt.clear(), o.length = 0, Ie = "";
  }
  function Ye(b) {
    const A = Na(r, b, m);
    let C = b + 1;
    for (; C < r.length && Na(r, C, m) === A; ) C++;
    return r.slice(b, C);
  }
  let Xe = 0;
  const te = /* @__PURE__ */ new Set(), me = /* @__PURE__ */ new Set();
  let Be = 0, fe = 0;
  function Ce(b, A, C) {
    cancelAnimationFrame(Be), Be = 0;
    const H = C ? 1 / 0 : performance.now() + o0, X = s[b[0]].from, he = s[b[1]].to, we = [];
    for (const $e of l.keys()) ($e < X || $e >= he) && we.push($e);
    const He = [];
    for (let $e = b[0]; $e <= b[1]; $e++) He.push($e);
    const it = window.innerHeight, at = ($e) => $e.top < A + it && $e.top + $e.height > A, M = ($e) => at($e) ? 0 : $e.top < A === ve ? 1 : 2;
    He.sort(($e, Et) => M(s[$e]) - M(s[Et]) || (ve ? Et - $e : $e - Et)), me.clear();
    for (const $e of He) {
      if (!at(s[$e])) break;
      for (let Et = s[$e].from; Et < s[$e].to; Et++) me.add(Et);
    }
    let $ = !1, Ae = 0;
    const ct = !kt(A, it);
    for (const $e of He) {
      const Et = s[$e];
      if (!(!te.size && l.has(Et.from) && l.has(Et.to - 1))) {
        if (!(ct && at(Et)) && H < 1 / 0 && ($ = Ae++ >= s0 || performance.now() > H))
          break;
        for (let Gt = Et.from; Gt < Et.to && we.length; Gt++) {
          const Yt = we.pop();
          Oe(Yt, l.get(Yt), !0);
        }
        st(Et, at(Et));
      }
    }
    for (const $e of c) $e.remove();
    for (i.push(...c.splice(0)); we.length && !($ ||= performance.now() > H); ) {
      const $e = we.pop();
      Oe($e, l.get($e));
    }
    $ && (Be = requestAnimationFrame(() => Fe())), u.length && !q && (q = requestAnimationFrame(ze));
  }
  function st(b, A) {
    for (const C of Fa(b, r, S, g))
      Lt(C.index, C.x, b.top + C.dy, C.w, b.height - C.dy, A);
  }
  function Fe(b = !1) {
    if (!F || De) return;
    const A = window.innerHeight, C = window.scrollY, H = C - n.offsetTop, X = performance.now();
    if (ut = { top: H, vh: A }, C !== ce) {
      ve = C > 0 && C < ce;
      const at = Math.max(1, X - xe);
      Se += (Math.abs(C - ce) / at - Se) * (1 - Math.exp(-at / u0)), ce = le = C, xe = X;
    } else X - xe >= Qs && (Se = 0);
    d?.paint({
      rows: s,
      items: r,
      width: S,
      look: g,
      top: H,
      upward: ve,
      vh: A,
      whole: z,
      between: (at, M) => kn(s, at, M)
    }), xt(H, A), Y(H, A);
    const he = kt(H, A), we = he ? sc : ve ? sl : oc, He = he ? sc : ve ? oc : sl, it = kn(s, H - A * we, H + A * (1 + He));
    if (it) {
      if (C !== Xe && (Xe = C, Ht = ve ? Math.max(0, s[it[0]].from - r0) : s[it[0]].from), clearTimeout(fe), !b && Se >= Js && he) {
        clearTimeout(Ke), fe = setTimeout(Fe, Qs);
        return;
      }
      Se && lt(it, A), Ce(it, H, b), ht(it, A), Se || lt(it, A), bt(ut);
    }
  }
  const Qe = /* @__PURE__ */ new Map();
  function ht(b, A) {
    if (d || !a.readAhead || Se < Js) return;
    const C = ve ? -1 : 1, H = Math.min(Se * g0, A * p0), X = s[ve ? b[0] : b[1]];
    for (let he = (ve ? b[0] : b[1]) + C; s[he] && !(Math.abs(s[he].top - X.top) > H); he += C)
      for (let we = s[he].from; we < s[he].to; we++) {
        const { s: He } = r[we];
        if (Qe.has(He)) continue;
        const it = new Image();
        it.fetchPriority = "low", it.src = Ir(He), Qe.set(He, it);
      }
    for (const [he, we] of Qe) {
      if (Qe.size <= m0) break;
      we.complete || we.removeAttribute("src"), Qe.delete(he);
    }
  }
  let gt = -1;
  function dt(b) {
    const A = b - b % Lr;
    return r.slice(A, A + Lr).flatMap((C) => _s(g, C).map(({ s: H }) => H));
  }
  function lt(b, A) {
    if (d || !a.readAhead || g === "plain") return;
    const C = ve ? b[0] : b[1];
    if (C === gt) return;
    gt = C;
    const H = (at) => {
      const [M, $] = kn(s, ut.top - A * at, ut.top + A * (1 + at)) ?? b;
      return [Math.floor(s[M].from / Lr), Math.ceil(s[$].to / Lr)];
    }, [X, he] = H(b0), we = H(_0), He = Math.floor(s[C].from / Lr), it = [];
    for (let at = X; at < he; at++) {
      const M = (at - He) * (ve ? -1 : 1);
      it.push({ k: at, away: M < 0 ? -M * 2 : M, close: at >= we[0] && at < we[1] });
    }
    it.sort((at, M) => at.away - M.away), it.length = Math.min(it.length, w0), p.ahead(it.map(({ k: at, close: M }) => ({ list: dt(at * Lr), close: M })), Se > 0);
  }
  function kt(b, A) {
    const C = d && kn(s, b, b + A);
    if (!C) return !1;
    const H = s[C[0]].from, X = s[C[1]].to;
    let he = 0;
    for (let we = H; we < X; we++) d.has(r[we].s) || he++;
    return he <= (X - H) * 0.1;
  }
  function yt(b = J()) {
    return S <= 0 || !F ? !1 : z - (b + window.innerHeight) < ac;
  }
  function _t() {
    return a.readAhead && F && S > 0 && !N && r.length < n0;
  }
  function pt() {
    _t() ? St(!0) : d ? d.load() : At();
  }
  function At() {
    for (let b = 0; b < rc; b++) tr();
  }
  let Rt = Promise.resolve();
  function St(b = !1) {
    return I || N || _e || (I = !0, Rt = rt(b)), Rt;
  }
  function sn(b) {
    typeof b.stacks == "number" ? (L = b.stacks, R = typeof b.total == "number" ? b.total : null, P = b.stacked ?? null) : typeof b.total == "number" && (L = b.total);
  }
  function Vt(b, A) {
    for (const C of b.photos) r.push(C);
    O = b.next, N = O === null, sn(b), W(N), d?.spoil(), Fe(), d?.load(), K({ loading: !A, count: r.length, exhausted: N, total: L, tiles: R, stacked: P });
  }
  async function fn() {
    const b = D, A = oe;
    let C = !1;
    K({ loading: !0, exhausted: !1 });
    try {
      const H = await a.fetchPage(null);
      if (b !== D) return;
      const X = [];
      lo(X, H.photos, 0, S, H.next === null, g, A.order, A.beside, E);
      const he = X.findIndex((He) => He.top > window.innerHeight - n.offsetTop), we = H.photos.slice(0, X[he < 0 ? X.length - 1 : he]?.to ?? 0);
      if (await Me(we, A.pictures), b !== D) return;
      Ue(A.order, A.beside), Vt(H, !1);
    } catch (H) {
      if (C = !0, b !== D) return;
      Ue(A.order, A.beside), K({ error: String(H) });
    } finally {
      b === D && (I = !1, K({ loading: !1, count: r.length, exhausted: N, total: L, tiles: R, stacked: P }), !C && !N && yt() ? St() : C || pt());
    }
  }
  function Me(b, A) {
    const C = b.filter(({ s: H }) => !d?.has(H)).map(({ s: H }) => {
      const X = new Image();
      return A.push(X), X.fetchPriority = "high", X.src = Ir(H), X.decode().catch(() => {
      });
    });
    return d || C.push(p.ready(b.flatMap((H) => _s(g, H).map(({ s: X }) => X)))), Promise.race([Promise.all(C), new Promise((H) => setTimeout(H, a0))]);
  }
  function Ue(b, A) {
    oe = null, Ea(), m = b, _ = A;
    for (const [C, H] of Array.from(l)) Oe(C, H);
    p.ahead([]), gt = -1, r.length = 0, s.length = 0, Le(), u.length = 0, v = 0, z = 0, Zt = la = null, O = null, L = null, R = null, P = null, N = !1, n.style.height = "0px", d?.spoil(), le = 0, F && window.scrollTo(0, 0);
  }
  async function rt(b) {
    const A = D;
    let C = !1;
    K({ loading: !b, count: r.length, exhausted: N, total: L, tiles: R, stacked: P });
    try {
      do {
        const H = await a.fetchPage(O);
        if (A !== D) return;
        Vt(H, b);
      } while (!N && yt());
    } catch (H) {
      C = !0, A === D && K({ error: String(H) });
    } finally {
      A === D && (I = !1, K({ loading: !1, count: r.length, exhausted: N, total: L, tiles: R, stacked: P }), C || pt());
    }
  }
  const Mt = /* @__PURE__ */ new Set();
  let Bt = 0, Ht = 0;
  function Jt(b) {
    for (let A = 0; A < r.length; A++) {
      Ht >= r.length && (Ht = 0);
      const C = b(r[Ht]);
      if (C) return C;
      Ht++;
    }
    return null;
  }
  const Pn = () => Jt(({ s: b }) => Mt.has(b) || d?.has(b) ? null : b);
  function xa(b) {
    const A = /* @__PURE__ */ new Set(), C = ({ s: he }) => !A.has(he) && !d.asked(he), H = (he) => C(he) ? he.s : null, X = (he) => _s(g, he).find(C)?.s;
    for (const he of [H, X])
      for (let we; A.size < b && (we = Jt(he)); ) A.add(we);
    return [...A];
  }
  async function tr() {
    if (!a.readAhead || a.sparing || Bt >= rc) return;
    Bt++;
    let b = 0;
    for (let A; F && !I && b < 3 && (A = Pn()) !== null; ) {
      Mt.add(A);
      try {
        await (await fetch(Ir(A), { priority: "low" })).arrayBuffer(), b = 0;
      } catch {
        b++, Mt.delete(A), await new Promise((C) => setTimeout(C, 1e3));
      }
    }
    Bt--;
  }
  let ka = 0;
  function vn() {
    F && (le = window.scrollY, !ka && (ka = requestAnimationFrame(() => {
      ka = 0;
      const b = J();
      Fe(), Kt && as(), yt(b) && St();
    })));
  }
  let Zt = null;
  function Hn() {
    const b = kn(s, J(), J() + window.innerHeight), A = [];
    if (b)
      for (const C of s.slice(b[0], b[1] + 1))
        for (let H = C.from; H < C.to; H++)
          A.push({ id: r[H].id, at: H, offset: C.top - J() });
    return A;
  }
  function Sa() {
    if (Zt?.y === window.scrollY) return [Zt.anchor];
    const b = Hn(), A = b.filter((C) => C.offset >= n.offsetTop);
    return A.length ? A : b;
  }
  function Ma(b, A = null) {
    Ea(), la = tt = null;
    const C = A ?? Hn(), H = !d && !b && g === k;
    k = g;
    for (const [He, it] of Array.from(l))
      H && !it.classList.contains("backed") ? te.add(He) : Oe(He, it);
    s.length = 0, Le(), u.length = 0, v = 0, z = 0, d?.spoil();
    const X = C.find((He) => He.offset >= n.offsetTop) ?? C[0];
    let he = Zt && Zt.y === window.scrollY ? Zt.anchor : X;
    if (b) {
      b();
      const He = new Map(r.flatMap((at, M) => (at.m ?? [at]).map(($) => [$.id, M]))), it = C.filter((at) => He.has(at.id)).map((at) => ({ ...at, at: He.get(at.id), by: Math.abs(He.get(at.id) - at.at) }));
      he = it.reduce((at, M) => M.by < at.by ? M : at, it[0]);
    }
    W(N);
    const we = he && s.find((He) => He.to > he.at);
    we && window.scrollY > 0 ? (window.scrollTo(0, we.top + n.offsetTop - he.offset), Zt = { anchor: he, y: window.scrollY }) : Zt = null, Fe(!0);
    for (const He of te) Oe(He, l.get(He));
    a.laid?.(), yt() && St();
  }
  let De = null, la = null;
  const Jn = () => F && d !== null && kt(J(), window.innerHeight);
  function Qn(b, A) {
    const C = b.rows.find((H) => H.to > A.at) ?? b.rows[b.rows.length - 1];
    return b.middle = A.at < 0 ? 0 : C.top + C.height / 2, b;
  }
  function ia(b) {
    const A = -Ya(b), C = kn(b.rows, A, A + window.innerHeight) ?? [0, 0], { from: H } = b.rows[C[0]], { to: X } = b.rows[C[1]];
    return (he) => $m(nr(he).rows, H, X);
  }
  function nr(b) {
    let A = De.views.get(b);
    if (A) return A;
    A = b === De.began ? { rows: s, packed: v } : { rows: [] }, A.packed ??= lo(A.rows, r, 0, S, N, g, m, _, b);
    const C = A.rows[A.rows.length - 1];
    return Object.assign(A, { size: b, items: r, width: S, look: g, whole: C.top + C.height + cn }), De.views.set(b, Qn(A, De.anchor)), A;
  }
  function es() {
    const b = window.scrollY;
    if (!De && la?.y === b) return la.anchor;
    if (b <= 0) return { at: -1, y: n.offsetTop };
    const A = (n.offsetTop + window.innerHeight) / 2, [C] = kn(s, J() + A, J() + A), H = (he) => Math.abs(he.x + he.w / 2 - S / 2), { index: X } = Fa(s[C], r, S, g).reduce((he, we) => H(we) < H(he) ? we : he);
    return { at: X, y: s[C].top + s[C].height / 2 - J() };
  }
  function ar(b) {
    const A = performance.now();
    if (!De) {
      const C = es(), H = n.offsetTop;
      De = {
        began: E,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: C,
        size: E,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: A,
        head: H,
        foot: document.documentElement.scrollHeight - H - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Ns)
      }, De.a = nr(E), clearTimeout(fe), clearTimeout(Ke), cancelAnimationFrame(Be);
    }
    De.dragged = A - De.since < ic, De.since = A, x = b, E = Hr(b);
  }
  const Ya = (b) => Jm({
    middle: b.middle,
    y: De.anchor.y,
    whole: b.whole,
    head: De.head,
    foot: N ? De.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Io(b) {
    const A = De.dragged && b - De.since < ic;
    let C = A ? x : E;
    if (De.b && !A) {
      const { a: { size: H }, b: { size: X } } = De;
      if (C > Math.min(H, X) && C < Math.max(H, X)) {
        const he = ia(De.a);
        C = tc(he(E), he(H), he(X)) < 0.5 ? H : X;
      }
    }
    for (Object.assign(De, Xm(De, C, Math.min(40, b - De.then), A), { then: b }); ; ) {
      if (!De.b) {
        const { size: X, a: he } = De;
        if (X === he.size) return 0;
        const we = X > he.size ? Math.max(X, C) : Math.min(X, C), He = ec(he.size, we, A ? ia(he) : null);
        if (He === null) return 0;
        De.b = nr(He);
      }
      const H = tc(De.size, De.a.size, De.b.size);
      if (H > 0 && H < 1) return H;
      H >= 1 && (De.a = De.b), De.b = null;
    }
  }
  function Ns() {
    const b = performance.now(), A = window.innerHeight, C = window.scrollY;
    if (Math.abs(C - De.y) > A) {
      De.anchor = es();
      for (const M of De.views.values()) Qn(M, De.anchor);
      De.near = De.ahead = null;
    } else C !== De.y && (De.anchor = { ...De.anchor, y: De.anchor.y - (C - De.y) });
    De.y = C;
    const H = Io(b), { a: X } = De, he = De.b ?? X, we = [X, he].map(Ya), He = (M) => M?.a === X && M.b === he && M.spans.every(([$, Ae], ct) => -we[ct] >= $ && A - we[ct] <= Ae);
    He(De.near) ? De.b && Do(A) : (De.near = He(De.ahead) ? De.ahead : Is(X, he, A), De.ahead = null, Ds(De.near, A), Fo());
    const { near: it } = De, at = C - De.head;
    n.classList.add("zooming"), d.glide(it, we.map((M, $) => M + it.down[$]), H, { width: S, top: at, vh: A }), ts(we, H, at), !De.b && De.size === E && b - De.since > f0 ? rr() : De.frame = requestAnimationFrame(Ns);
  }
  function Is(b, A, C) {
    const H = C * 0.4, X = [b, A].map(Ya).map((He) => [-He - H, C - He + H]), he = Qm(b, A, X[0], X[1]), we = Fs(A, 1, he);
    return b !== A && we.push(...Fs(b, 0, he)), { a: b, b: A, near: he, items: r, look: g, down: X.map(([He]) => He), spans: X, signs: we };
  }
  function Ds(b, A) {
    const [{ down: C }, H] = [b, A / 2 + A * 0.4], X = [];
    for (const { index: he, a: we, b: He } of b.near)
      Al(Math.max(we.w, we.h, He.w, He.h) * devicePixelRatio) && X.push({ s: r[he].s, away: Math.abs(He.y + He.h / 2 - C[1] - H) });
    tt = null, d.want(X.sort((he, we) => he.away - we.away).map(({ s: he }) => he));
  }
  function Do(b) {
    if (De.ahead) return;
    const { a: A, b: C } = De, H = C.size > A.size ? 1 / 0 : 0;
    let X = !1;
    const he = ia(C), we = ec(C.size, H, (He) => De.views.has(He) ? he(He) : X ? H : (X = !0, he(He)));
    we !== null && !X && (De.ahead = Is(C, nr(we), b));
  }
  function Fo() {
    for (const { el: b } of De.signs) b.remove();
    De.signs = De.near.signs, n.append(...De.signs.map(({ el: b }) => b));
  }
  function Fs(b, A, C) {
    const H = /* @__PURE__ */ new Map();
    for (const it of C)
      (A ? it.only >= 0 : it.only < 0) && H.set(it.index, it);
    const X = [];
    if (!H.size) return X;
    const he = Math.max(...H.keys()), we = Math.min(...H.keys()), He = b.rows.filter((it) => it.to > we && it.from <= he);
    for (const it of He.flatMap((at) => Qo(at, r, S, g))) {
      const at = H.get(it.at);
      if (!at) continue;
      const M = a.makeHead();
      M.classList.add("adrift"), pe(M, it);
      const $ = A ? at.b : at.a;
      X.push({ el: M, box: at, right: it.x - $.x, down: it.top - $.top });
    }
    return X;
  }
  function ts(b, A, C) {
    for (const { el: H, box: X, right: he, down: we } of De.signs) {
      const He = X.a.top + b[0], it = X.a.x + (X.b.x - X.a.x) * A + he, at = He + (X.b.top + b[1] - He) * A + we + C;
      H.style.transform = "translate(" + it.toFixed(2) + "px," + at.toFixed(2) + "px)", X.only && (H.style.opacity = Zm(X.only, A).toFixed(3));
    }
  }
  function Ea() {
    if (De) {
      cancelAnimationFrame(De.frame);
      for (const { el: b } of De.signs) b.remove();
      De = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function rr() {
    const { a: b, anchor: A } = De, C = Math.round(De.head - Ya(b));
    if (Ea(), b.rows !== s) {
      for (const [H, X] of Array.from(l)) Oe(H, X);
      Le(), u.length = 0, s.length = 0;
      for (const H of b.rows) {
        s.push(H);
        for (const X of Qo(H, r, S, g)) o.push(X);
      }
      v = b.packed, z = b.whole, W(N);
    }
    if (Zt = null, !F) {
      le = C;
      return;
    }
    window.scrollY !== C && window.scrollTo(0, C), ce = le = window.scrollY, xe = performance.now(), Se = 0, la = { anchor: A, y: window.scrollY }, Fe(), a.laid?.(), yt() && St();
  }
  function ca() {
    De && (De.a = nr(E), rr());
  }
  async function js() {
    const b = ++D;
    I = !0, K({ loading: !0 });
    const A = () => {
      if (!a.readAhead) return r.length;
      const He = kn(s, J(), J() + window.innerHeight * (1 + sl));
      return He ? s[He[1]].to : 0;
    }, C = [], H = /* @__PURE__ */ new Map(), X = () => {
      if (!_e || window.scrollY <= 0) return C.length >= A();
      const He = Sa(), it = He.filter((at) => H.has(at.id)).map((at) => H.get(at.id));
      return it.length * 2 > He.length && C.length >= Math.max(...it) + 2 * Hn().length;
    };
    let he = null, we = !1;
    try {
      do {
        const it = await a.fetchPage(he);
        if (b !== D) return;
        for (const at of it.photos) {
          if (_e) for (const M of at.m ?? [at]) H.set(M.id, C.length);
          C.push(at);
        }
        he = it.next, sn(it);
      } while (he !== null && !X());
      const He = _e ? Sa() : null;
      _e = !1, I = !1, O = he, N = he === null, Ma(() => {
        r.length = 0;
        for (const it of C) r.push(it);
      }, He);
    } catch (He) {
      we = !0, b === D && K({ error: String(He) });
    } finally {
      b === D && (we && (I = !1), K({ loading: !1, count: r.length, exhausted: N, total: L, tiles: R, stacked: P }), we || pt());
    }
  }
  function yr() {
    if (!F) return;
    const b = n.clientWidth;
    b === S || b <= 0 || (S = b, Ma());
  }
  let ns = !1, Kt = null, Ua = 0, In = null, xr = !1;
  function kr(b, A) {
    const C = n.getBoundingClientRect();
    return { x: b - C.left, y: A - C.top };
  }
  function Bs(b) {
    In || (In = document.createElement("div"), In.className = "marquee", n.appendChild(In)), In.hidden = !1, In.style.width = b.right - b.left + "px", In.style.height = b.bottom - b.top + "px", In.style.transform = "translate(" + b.left + "px," + b.top + "px)";
  }
  function as() {
    if (!Kt) return;
    const { x: b, y: A } = kr(Kt.cx, Kt.cy);
    if (!Kt.live) {
      if (Math.abs(b - Kt.ax) < lc && Math.abs(A - Kt.ay) < lc) return;
      Kt.live = !0, a.sweepStart(Kt.index === null ? null : r[Kt.index], Kt.index);
    }
    const C = {
      left: Math.min(Kt.ax, b),
      right: Math.max(Kt.ax, b),
      top: Math.min(Kt.ay, A),
      bottom: Math.max(Kt.ay, A)
    };
    Bs(C), a.sweepMove($o(s, r, S, C, g).map((H) => r[H]));
  }
  function Hs(b) {
    if (ca(), xr = !1, !ns || b.button !== 0 || b.shiftKey) return;
    const { x: A, y: C } = kr(b.clientX, b.clientY), X = $o(s, r, S, { left: A, top: C, right: A, bottom: C }, g);
    Kt = {
      ax: A,
      ay: C,
      cx: b.clientX,
      cy: b.clientY,
      index: X.length ? X[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Sr), window.addEventListener("pointerup", Wa), window.addEventListener("pointercancel", Wa);
  }
  function Sr(b) {
    Kt && (Kt.cx = b.clientX, Kt.cy = b.clientY, !Ua && (Ua = requestAnimationFrame(() => {
      Ua = 0, as();
    })));
  }
  function Wa(b) {
    if (!Kt) return;
    window.removeEventListener("pointermove", Sr), window.removeEventListener("pointerup", Wa), window.removeEventListener("pointercancel", Wa), cancelAnimationFrame(Ua), Ua = 0, Kt.cx = b.clientX, Kt.cy = b.clientY, as();
    const A = Kt.live;
    Kt = null, In && (In.hidden = !0), A && (xr = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Hs);
  function Mr(b) {
    const A = b.target.closest(".tile");
    if (A || !d) return A;
    const { x: C, y: H } = kr(b.clientX, b.clientY), [X] = $o(s, r, S, { left: C, top: H, right: C, bottom: H }, g);
    return X === void 0 ? null : (Fe(!0), l.get(X) ?? null);
  }
  function rs(b) {
    if (xr) {
      xr = !1;
      return;
    }
    const A = b.target.closest(".day");
    if (A) {
      a.head(o[Number(A.dataset.head)], b);
      return;
    }
    const C = Mr(b);
    if (!C || !n.contains(C)) return;
    const H = Number(C.dataset.index), X = r[H];
    X && a.activate && a.activate(X, b, C, H);
  }
  n.addEventListener("click", rs);
  let Er = null;
  const jo = matchMedia("(prefers-reduced-motion: reduce)");
  function Tr(b) {
    const A = nn.get(b.target.closest(".tile"));
    for (const H of A?.cards ?? []) H.classList.remove("prompt");
    const C = b.type === "pointerover" && b.pointerType === "mouse" && !jo.matches ? A?.deck : null;
    C !== Er && (Er?.open(!1), C?.open(!0), Er = C);
  }
  n.addEventListener("pointerover", Tr), n.addEventListener("pointerleave", Tr);
  const ss = new MutationObserver(p.redraw);
  ss.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function qs(b) {
    const A = a.menu && Mr(b);
    if (!A) return;
    const C = Number(A.dataset.index);
    r[C] && a.menu(r[C], b, A, C);
  }
  n.addEventListener("contextmenu", qs), window.addEventListener("scroll", vn, { passive: !0 });
  let Ar = 0;
  const Ys = new ResizeObserver(() => {
    clearTimeout(Ar), Ar = setTimeout(yr, 100);
  });
  Ys.observe(n);
  const os = new IntersectionObserver(
    (b) => {
      F && b.some((A) => A.isIntersecting) && St();
    },
    { rootMargin: "0px 0px " + ac + "px 0px" }
  );
  os.observe(t);
  let Bo = 3, Us = 0;
  function Ws() {
    !a.readAhead || a.sparing || Bo-- <= 0 || (tt = null, d = Fm(n, {
      next: (b) => F ? xa(b) : [],
      colour: re,
      arrived: () => {
        d.freshen() && Fe();
      },
      idle: At,
      lost: () => {
        d = null, Ea(), Ma(), pt(), Us = setTimeout(() => {
          Ws(), pt();
        }, l0);
      }
    }));
  }
  return S = n.clientWidth, St(), Ws(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(b = null, A = !1) {
      D++, _e = !1;
      for (const C of oe?.pictures ?? []) C.complete || C.removeAttribute("src");
      if (a.readAhead && r.length) {
        oe = { order: b, beside: A, pictures: [] }, I = !0, Rt = fn();
        return;
      }
      I = !1, Ue(b, A), Fe(), St();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(b) {
      const A = typeof b == "number" ? b : null;
      A !== L && (L = A, ae(), K({ total: L }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [b, A] of nt) a.fillHead(A, o[b], Ye(o[b].at));
      if (a.fill)
        for (const [b, A] of l)
          a.fill(A, r[b]), Q(A);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(b, A = x, C = m, H = _) {
      oe && (Object.assign(oe, { order: C, beside: H }), [C, H] = [m, _]);
      const X = b === g && C === m && H === _;
      if (!(X && A === x)) {
        if (X && (De || Jn())) {
          ar(A);
          return;
        }
        g = b, x = A, E = Hr(A), m = C, _ = H, S = n.clientWidth, Ma(), pt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(b) {
      b !== F && (F = b, ca(), clearTimeout(Ke), b && (window.scrollTo(0, le), yr(), Fe(!0), ge ? this.refresh() : yt() ? St() : pt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return ge = !F, ge ? Promise.resolve() : (oe ? this.reset(oe.order, oe.beside) : Rt = js(), Rt);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return _e = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(b) {
      return { item: r[b], tile: l.get(b) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(b) {
      const A = (H) => H.id === b || H.m?.some((X) => X.id === b);
      let C = 0;
      for (; ; ) {
        for (; C < r.length; C++) if (A(r[C])) return C;
        if (N) return -1;
        const H = r.length;
        if (await St(), r.length === H) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(b) {
      De && (ca(), Fe(!0));
      const A = l.get(b);
      A && (A.classList.add("found"), setTimeout(() => A.classList.remove("found"), d0));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(b) {
      for (ca(); b >= v && !N; ) {
        const X = v;
        if (await St(), v === X) break;
      }
      const A = s.find((X) => X.to > b);
      if (!A) return null;
      const C = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + A.top - C)), Fe(!0);
      const H = l.get(b);
      return H ? { item: r[b], tile: H } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: ca,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(b) {
      l.get(b)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(b) {
      ns = b;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(b) {
      const A = D, C = Na(r, b, m);
      let H = b;
      for (; H > 0 && Na(r, H - 1, m) === C; ) H--;
      for (; ; ) {
        const X = Ye(H), he = r.length;
        if (N || H + X.length < he - $l) return { from: H, day: C, items: X };
        if (await St(), A !== D || r.length === he) return { from: b, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(b, A) {
      return r.slice(Math.min(b, A), Math.max(b, A) + 1);
    },
    destroy() {
      D++, F = !1, n.removeEventListener("click", rs), n.removeEventListener("pointerover", Tr), n.removeEventListener("pointerleave", Tr), ss.disconnect(), p.destroy(), n.removeEventListener("contextmenu", qs), clearTimeout(Ke), n.removeEventListener("pointerdown", Hs), window.removeEventListener("pointermove", Sr), window.removeEventListener("pointerup", Wa), window.removeEventListener("pointercancel", Wa), window.removeEventListener("scroll", vn), Ys.disconnect(), os.disconnect(), clearTimeout(Ar), clearTimeout(fe), clearTimeout(Us), cancelAnimationFrame(Be), cancelAnimationFrame(q), Ea(), d?.destroy(), cancelAnimationFrame(Ua), In?.remove();
    }
  };
}
var M0 = /* @__PURE__ */ T('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function fc(n, t) {
  Pt(t, !0);
  let a = ne(t, "key", 3, ""), r = ne(t, "grouped", 3, ""), s = ne(t, "total", 3, null), o = ne(t, "triage", 3, !1), l = ne(t, "look", 3, "plain"), i = ne(t, "tall", 3, $r), c = ne(t, "active", 3, !0), u = ne(t, "dated", 3, null), d = ne(t, "dates", 3, "above"), p = ne(t, "excludedDirs", 19, () => []), v = ne(t, "selecting", 3, !1), g = ne(t, "selectedKeys", 19, () => []), k = ne(t, "onActivate", 3, () => {
  }), m = ne(t, "onMenu", 3, null), _ = ne(t, "onDay", 3, () => {
  }), x = ne(t, "onOverride", 3, async () => null), E = ne(t, "onExcludeFolder", 3, () => {
  }), z = ne(t, "onState", 3, () => {
  }), O = ne(t, "onSweepStart", 3, () => {
  }), L = ne(t, "onSweepMove", 3, () => {
  }), R = ne(t, "onSweepEnd", 3, () => {
  }), P = /* @__PURE__ */ ee(null), N = /* @__PURE__ */ ee(null), I = /* @__PURE__ */ ee(null), S = null, D = "", q = "";
  const K = /* @__PURE__ */ U(() => new Set(g())), F = { null: "exclude", exclude: "include", include: "clear" };
  function le(Y) {
    const pe = Y.toLowerCase().startsWith(Vr.toLowerCase()) ? Y.slice(Vr.length + 1) : Y;
    return pe.length > 64 ? "…" + pe.slice(-64) : pe;
  }
  function ve(Y) {
    const pe = document.createElement("div");
    pe.className = "tile-path", Y.appendChild(pe);
    const Le = document.createElement("button");
    Le.className = "chip", Le.type = "button", Y.appendChild(Le);
    const Ye = document.createElement("button");
    Ye.className = "dirchip", Ye.type = "button", Ye.textContent = "Exclude folder", Y.appendChild(Ye);
  }
  function ge(Y, pe) {
    const Le = Y.querySelector(".tile-path");
    Le && (Le.textContent = pe.p ? le(pe.p) : "");
    const Ye = Y.querySelector(".dirchip");
    if (Ye) {
      const te = Mu(pe.p ?? ""), me = te !== "" && Jl(p(), te);
      Ye.hidden = te === "", Ye.disabled = me, Ye.dataset.state = me ? "exclude" : "none", Ye.title = me ? `Already excluded: ${te}` : `Exclude everything in ${te}, subfolders too`;
    }
    const Xe = Y.querySelector(".chip");
    Xe && (Xe.dataset.state = pe.o || "none", Xe.textContent = pe.o === "exclude" ? "Excluded" : pe.o === "include" ? "Kept" : "Exclude this file", Xe.title = pe.o === "exclude" ? "You excluded this file. Click to keep it" : pe.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const oe = /* @__PURE__ */ U(() => d() === "off" ? null : u()), _e = /* @__PURE__ */ U(() => d() === "beside"), W = um();
  let se = !0, ae = !1;
  function J() {
    if (se && e(P).clientWidth > 0) {
      const Y = Hr(i());
      W.update(S.itemsBetween(0, 1 / 0), e(P).clientWidth, l(), ae, e(oe), e(_e), Y), se = !1;
    }
    return W;
  }
  const ke = (Y) => c() ? J().dayAt(Y) : void 0;
  let Oe = /* @__PURE__ */ ee(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ye() {
    se = !0, e(oe) && requestIdleCallback(() => {
      e(P) && e(oe) && w(Oe, J() && ae ? W.months() : []);
    });
  }
  let Ee = null;
  function Re(Y) {
    const pe = Y.target.closest(".tile");
    if (!pe || Y.ctrlKey || Y.altKey || Y.metaKey) return;
    const Le = Number(pe.dataset.index);
    if (Y.key === "Tab" && Y.shiftKey) {
      e(I).tabIndex = -1, setTimeout(() => e(I).tabIndex = 0);
      return;
    }
    if (Y.key === "Enter" || Y.key === " " && v()) {
      Y.preventDefault(), Y.repeat || k()(S.at(Le).item, pe, Le, Y.shiftKey);
      return;
    }
    const Ye = J().step(Le, Y.key, window.innerHeight - e(P).offsetTop, Ee);
    Ye && (Y.preventDefault(), Ee = Ye.goal, Ye.at !== Le && We(Ye.at));
  }
  async function We(Y) {
    be(Y), S.at(Y).tile || await S.walkTo(Y), S.focus(Y);
  }
  function be(Y) {
    const { top: pe, height: Le, lead: Ye } = W.rowOf(Y), Xe = pe - Ye, te = Le + Ye, me = v() ? 78 : 14, Be = Xe + te + e(P).offsetTop + me - window.innerHeight;
    window.scrollY > Xe ? window.scrollTo(0, Xe) : window.scrollY < Be && window.scrollTo(0, Be);
  }
  function Pe() {
    S.finishZoom();
    const Y = J().firstBelow(window.scrollY);
    Y >= 0 && We(Y);
  }
  function Z(Y) {
    const pe = Y.target.closest(".tile"), Le = pe && S.at(Number(pe.dataset.index)).item;
    if (!Le) return;
    const Ye = Le.d ? Da(Le.d) : "No date";
    pe.setAttribute("role", "button"), pe.setAttribute("aria-label", Le.n > 1 ? `${Ye}, stack of ${Le.n}` : Ye);
  }
  function ie() {
    e(I).tabIndex = 0, e(I).addEventListener("focus", Pe), e(P).addEventListener("keydown", Re), e(P).addEventListener("pointerdown", () => Ee = null), e(P).addEventListener("focusin", Z);
  }
  function qe(Y) {
    const pe = document.createElement("span");
    pe.className = "tick", Y.appendChild(pe);
  }
  function Ve(Y, pe) {
    Y.dataset.selected = e(K).has(ko(pe)) ? "on" : "off";
  }
  function Ge() {
    const Y = document.createElement("div");
    Y.className = "day", Y.setAttribute("role", "heading"), Y.setAttribute("aria-level", "2");
    const pe = document.createElement("button");
    pe.type = "button", pe.className = "day-name", pe.tabIndex = -1;
    const Le = document.createElement("button");
    return Le.type = "button", Le.className = "day-all", Le.tabIndex = -1, Y.append(pe, Le), Y;
  }
  function je(Y, pe, Le, Ye) {
    const Xe = Jf(pe, Le);
    Y.replaceChildren(...["date", "weekday", "month", "year"].map((te) => {
      const me = document.createElement("span");
      return me.className = te, me.textContent = Xe[te], me;
    })), Y.classList.toggle("first", Le), Y.classList.toggle("leads", Ye);
  }
  function ot(Y, { day: pe, month: Le, w: Ye, beside: Xe, leads: te }, me) {
    Y.classList.toggle("beside", Xe === !0);
    const [Be, fe] = Y.children;
    Xe ? je(Be, pe, Le, te) : Be.replaceChildren(...Qf(pe, Le, Ye).flatMap(([Qe, ht], gt) => {
      const dt = document.createElement("strong");
      return dt.textContent = Qe, [gt ? " · " : "", dt, ht && " " + ht];
    }));
    const Ce = pe ? Da(pe) : "No date";
    Be.title = v() || !pe ? "" : `See only ${Ce}`;
    const st = v() ? me.filter((Qe) => e(K).has(ko(Qe))).length : 0, Fe = st ? st === me.length ? "all" : "some" : "none";
    fe.dataset.state = Fe, fe.title = Fe === "all" ? "Deselect the whole day" : "Select the whole day", fe.setAttribute("aria-label", `Select the whole day, ${Ce}`), fe.setAttribute("aria-pressed", Fe === "some" ? "mixed" : String(Fe === "all"));
  }
  bn(() => (S = S0(e(P), e(N), {
    fetchPage: (Y) => t.fetchPage(Y),
    thumbHash: Vl,
    average: qv,
    readAhead: !o(),
    sparing: gn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ve : qe,
    fill: o() ? ge : Ve,
    look: ln(() => l()),
    tall: ln(() => i()),
    order: ln(() => e(oe)),
    beside: ln(() => e(_e)),
    makeHead: Ge,
    fillHead: ot,
    head: ({ day: Y, at: pe }, Le) => {
      Le.target.closest(".day-all, .day-name") && _()(Y, pe);
    },
    laid: ye,
    menu: m() ? (Y, pe, Le, Ye) => {
      pe.preventDefault(), m()(Y, Le, Ye, pe.clientX, pe.clientY);
    } : null,
    onState: (Y) => {
      ae = Y.exhausted ?? ae, ye(), z()(Y);
    },
    sweepStart: (Y, pe) => O()(Y, pe),
    sweepMove: (Y) => L()(Y),
    sweepEnd: () => R()(),
    activate: async (Y, pe, Le, Ye) => {
      if (pe.target.closest(".dirchip")) {
        E()(Y);
        return;
      }
      if (!pe.target.closest(".chip")) {
        k()(Y, Le, Ye, pe.shiftKey);
        return;
      }
      const Xe = F[Y.o ?? "null"];
      Y.o = await x()(Y, Xe), ge(Le, Y);
    }
  }), D = a(), q = r(), S.setSweeping(v()), S.setActive(c()), o() || ie(), () => S?.destroy())), It(() => {
    S?.setSweeping(v());
  }), It(() => {
    const Y = a(), pe = r(), Le = s(), Ye = c(), Xe = l(), te = i(), me = e(oe), Be = e(_e);
    S && (S.setActive(Ye), Ye && (se = !0, Y !== D ? (D = Y, w(Oe, []), S.setLook(Xe, te), S.reset(me, Be)) : (S.setLook(Xe, te, me, Be), pe !== q && S.regroup()), q = pe, Le !== null && S.setTotal(Le)));
  });
  function et() {
    S?.finishZoom();
  }
  function tt(Y) {
    return S?.walkTo(Y);
  }
  function ft() {
    return S?.refresh();
  }
  function xt(Y) {
    return S?.at(Y);
  }
  function Ne(Y) {
    S?.focus(Y);
  }
  async function Ke(Y) {
    return await S?.indexOf(Y) ?? -1;
  }
  function de(Y) {
    S?.flash(Y);
  }
  function ce(Y, pe) {
    return S?.itemsBetween(Y, pe) ?? [];
  }
  async function xe(Y) {
    return await S?.dayAround(Y) ?? { from: Y, day: null, items: [] };
  }
  let Se = "";
  It(() => {
    const Y = p().join(`
`);
    !S || Y === Se || (Se = Y, S.refill());
  });
  let ut = null, bt = !1;
  It(() => {
    const Y = g(), pe = v();
    !S || Y === ut && pe === bt || (ut = Y, bt = pe, S.refill());
  });
  var Lt = {
    finishZoom: et,
    walkTo: tt,
    refresh: ft,
    tileAt: xt,
    focusTile: Ne,
    indexOf: Ke,
    flash: de,
    itemsBetween: ce,
    dayAround: xe
  }, Q = M0();
  Tt("resize", en, () => se = !0);
  var re = Je(Q);
  {
    var Te = (Y) => {
      {
        let pe = /* @__PURE__ */ U(() => !c());
        pm(Y, {
          dayAt: ke,
          get months() {
            return e(Oe);
          },
          get hidden() {
            return e(pe);
          }
        });
      }
    };
    G(re, (Y) => {
      e(oe) && Y(Te);
    });
  }
  var ze = h(re, 2);
  Mn(ze, (Y) => w(I, Y), () => e(I));
  var nt = h(ze, 2);
  let vt;
  var Ie = f(nt);
  return Mn(Ie, (Y) => w(N, Y), () => e(N)), Mn(nt, (Y) => w(P, Y), () => e(P)), j(() => {
    ue(ze, "hidden", !c()), vt = Ze(nt, 1, "canvas", null, vt, { selecting: v() }), ue(nt, "hidden", !c());
  }), y(n, Q), zt(Lt);
}
const Yu = "photos.stack", vc = { on: !0, level: null };
function E0(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...vc };
  }
  return t === null || typeof t != "object" ? { ...vc } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function T0() {
  return E0(localStorage.getItem(Yu));
}
function hc({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(Yu, JSON.stringify(a)), a;
}
function A0(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function gc(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var R0 = /* @__PURE__ */ T('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), P0 = /* @__PURE__ */ T('<th class="num svelte-1v3p82v"> </th>'), z0 = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), C0 = /* @__PURE__ */ T('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), O0 = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), L0 = /* @__PURE__ */ T('<button type="button" class="pick svelte-1v3p82v"> </button>'), N0 = /* @__PURE__ */ T('<td class="num svelte-1v3p82v"> </td>'), I0 = /* @__PURE__ */ T('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), D0 = /* @__PURE__ */ T('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function F0(n, t) {
  Pt(t, !0);
  let a = ne(t, "rows", 19, () => []), r = ne(t, "rules", 19, () => []), s = ne(t, "root", 3, null), o = ne(t, "picked", 3, null), l = ne(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ U(() => t.screen.rule !== !1);
  function c(k) {
    const m = t.screen.id === 0 && r().find((_) => _.predicate === k.key)?.term;
    return m ? wo(m) : t.screen.label ? t.screen.label(k) : k.key;
  }
  const u = /* @__PURE__ */ U(() => new Map(a().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : Eu(r(), t.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var p = On(), v = Je(p);
  {
    var g = (k) => {
      var m = D0(), _ = f(m), x = f(_), E = f(x);
      {
        var z = (I) => {
          var S = R0();
          y(I, S);
        };
        G(E, (I) => {
          e(i) && I(z);
        });
      }
      var O = h(E), L = f(O), R = h(O, 3);
      {
        var P = (I) => {
          var S = P0(), D = f(S);
          j(() => B(D, t.screen.heading[1])), y(I, S);
        };
        G(R, (I) => {
          t.screen.heading[1] && I(P);
        });
      }
      var N = h(_);
      wt(N, 21, a, ta, (I, S, D) => {
        const q = /* @__PURE__ */ U(() => e(u).get(e(S).key));
        var K = I0();
        let F;
        var le = f(K);
        {
          var ve = (be) => {
            const Pe = /* @__PURE__ */ U(() => l().has(e(S).key));
            var Z = C0(), ie = f(Z);
            let qe;
            var Ve = f(ie);
            {
              var Ge = (je) => {
                var ot = z0();
                y(je, ot);
              };
              G(Ve, (je) => {
                e(Pe) && je(Ge);
              });
            }
            j(
              (je) => {
                qe = Ze(ie, 1, "check svelte-1v3p82v", null, qe, { on: e(Pe) }), ue(ie, "aria-checked", e(Pe)), ue(ie, "aria-label", `Tick ${je ?? ""}`);
              },
              [() => c(e(S))]
            ), V("click", ie, (je) => {
              je.stopPropagation(), t.oncheck(e(S), D, je.shiftKey);
            }), y(be, Z);
          };
          G(le, (be) => {
            e(i) && be(ve);
          });
        }
        var ge = h(le), oe = f(ge), _e = f(oe);
        {
          var W = (be) => {
            var Pe = O0(), Z = f(Pe);
            j(() => {
              ue(Pe, "aria-label", d[e(q)]), ue(Z, "d", e(q) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(be, Pe);
          };
          G(_e, (be) => {
            e(q) && be(W);
          });
        }
        var se = h(oe, 2);
        {
          var ae = (be) => {
            var Pe = L0(), Z = f(Pe);
            j(
              (ie) => {
                ue(Pe, "aria-pressed", o() === e(S).key), B(Z, ie);
              },
              [() => c(e(S))]
            ), y(be, Pe);
          }, J = (be) => {
            var Pe = $t();
            j((Z) => B(Pe, Z), [() => c(e(S))]), y(be, Pe);
          };
          G(se, (be) => {
            t.screen.sheet !== !1 ? be(ae) : be(J, -1);
          });
        }
        var ke = h(ge), Oe = f(ke), ye = h(ke), Ee = f(ye), Re = h(ye);
        {
          var We = (be) => {
            var Pe = N0(), Z = f(Pe);
            j(() => B(Z, e(S).detail ?? "")), y(be, Pe);
          };
          G(Re, (be) => {
            t.screen.heading[1] && be(We);
          });
        }
        j(
          (be, Pe) => {
            F = Ze(K, 1, "svelte-1v3p82v", null, F, {
              picked: o() === e(S).key,
              clickable: t.screen.sheet !== !1
            }), Ze(oe, 1, `mark ${e(q) ?? "" ?? ""}`, "svelte-1v3p82v"), ue(oe, "title", d[e(q)] ?? ""), B(Oe, be), B(Ee, Pe);
          },
          [() => mt(e(S).paths), () => Bn(e(S).bytes)]
        ), V("click", K, () => t.onpick(e(S))), y(I, K);
      }), j(() => B(L, t.screen.heading[0] ?? "")), y(k, m);
    };
    G(v, (k) => {
      a().length && k(g);
    });
  }
  y(n, p), zt();
}
Dt(["click"]);
var j0 = /* @__PURE__ */ Nn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), B0 = /* @__PURE__ */ T('<button class="menu svelte-1q6vvua"> </button>'), H0 = /* @__PURE__ */ T('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), q0 = /* @__PURE__ */ T('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function pc(n, t) {
  Pt(t, !0);
  let a = ne(t, "error", 3, !1), r = ne(t, "action", 3, null), s = ne(t, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  bn(() => (c(), i));
  var u = q0();
  let d;
  var p = f(u);
  {
    var v = (z) => {
      var O = j0();
      y(z, O);
    };
    G(p, (z) => {
      a() && z(v);
    });
  }
  var g = h(p, 2), k = f(g), m = h(g, 2);
  {
    var _ = (z) => {
      var O = B0(), L = f(O);
      j(() => B(L, r().label)), V("click", O, () => {
        r().run(), s()();
      }), y(z, O);
    };
    G(m, (z) => {
      r() && z(_);
    });
  }
  var x = h(m, 2);
  {
    var E = (z) => {
      var O = H0();
      V("click", O, () => s()()), y(z, O);
    };
    G(x, (z) => {
      a() && z(E);
    });
  }
  un(u, (z) => dn?.(z)), j(() => {
    d = Ze(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), B(k, t.text);
  }), Tt("pointerenter", u, i), Tt("pointerleave", u, c), V("focusin", u, i), V("focusout", u, c), oa(1, u, () => _o, () => ({ duration: 180 })), oa(2, u, () => _o, () => ({ duration: 120 })), y(n, u), zt();
}
Dt(["focusin", "focusout", "click"]);
var Y0 = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), U0 = /* @__PURE__ */ T('<button class="twisty svelte-pucy57"><!></button>'), W0 = /* @__PURE__ */ T('<span class="twisty svelte-pucy57"></span>'), K0 = /* @__PURE__ */ T('<span class="name root svelte-pucy57"> </span>'), G0 = /* @__PURE__ */ T('<button class="name svelte-pucy57"> </button>'), V0 = /* @__PURE__ */ T('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), X0 = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Z0 = /* @__PURE__ */ T('<div class="note svelte-pucy57"> </div>'), J0 = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Q0 = /* @__PURE__ */ T('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), $0 = /* @__PURE__ */ T('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function eb(n, t) {
  Pt(t, !0);
  let a = ne(t, "version", 3, 0), r = ne(t, "excludedDirs", 19, () => []), s = ne(t, "picked", 3, null), o = ne(t, "busy", 3, !1), l = /* @__PURE__ */ ee(Nt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ ee(Nt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ ee(Nt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ ee(Nt(/* @__PURE__ */ new Set()));
  async function d(x) {
    w(c, new Set(e(c)).add(x), !0);
    const E = await t.onload(x), z = new Map(e(l)), O = new Set(e(u));
    E ? (z.set(x, E), O.delete(x)) : O.add(x), w(l, z, !0), w(u, O, !0), w(c, new Set([...e(c)].filter((L) => L !== x)), !0);
  }
  function p(x) {
    if (e(i).has(x)) {
      w(i, new Set([...e(i)].filter((E) => E !== x)), !0);
      return;
    }
    w(i, new Set(e(i)).add(x), !0), e(l).has(x) || d(x);
  }
  let v = -1;
  It(() => {
    const x = a();
    if (x !== v) {
      v = x, e(i).has(t.root) || w(i, new Set(e(i)).add(t.root), !0);
      for (const E of e(i)) d(E);
    }
  });
  const g = /* @__PURE__ */ U(() => {
    const x = [], E = (R, P, N, I, S, D) => {
      const q = e(l).get(R), K = e(i).has(R);
      if (x.push({
        key: R,
        name: P,
        depth: N,
        paths: I,
        bytes: S,
        deeper: D,
        expanded: K,
        here: q?.here ?? null,
        truncated: !!q?.truncated,
        loading: e(c).has(R),
        failed: e(u).has(R),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Jl(r(), R)
      }), !(!K || !q))
        for (const F of q.children)
          E(F.path, F.name, N + 1, F.paths, F.bytes, F.deeper);
    }, z = e(l).get(t.root), O = z ? z.children.reduce((R, P) => R + P.paths, 0) + z.here.paths : 0, L = z ? z.children.reduce((R, P) => R + P.bytes, 0) + z.here.bytes : 0;
    return E(t.root, t.root, 0, O, L, !0), x;
  }), k = 8;
  var m = $0(), _ = h(f(m), 2);
  wt(_, 17, () => e(g), (x) => x.key, (x, E) => {
    var z = Q0(), O = Je(z);
    let L;
    var R = f(O);
    let P;
    var N = h(R, 2);
    {
      var I = (ye) => {
        var Ee = U0(), Re = f(Ee);
        {
          var We = (Pe) => {
            var Z = $t("…");
            y(Pe, Z);
          }, be = (Pe) => {
            var Z = Y0(), ie = f(Z);
            j(() => ue(ie, "d", e(E).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(Pe, Z);
          };
          G(Re, (Pe) => {
            e(E).loading ? Pe(We) : Pe(be, -1);
          });
        }
        j(() => {
          ue(Ee, "aria-expanded", e(E).expanded), ue(Ee, "aria-label", `${e(E).expanded ? "Close" : "Open"} ${e(E).name ?? ""}`), ue(Ee, "title", e(E).expanded ? "Close" : "Open");
        }), V("click", Ee, () => p(e(E).key)), y(ye, Ee);
      }, S = (ye) => {
        var Ee = W0();
        y(ye, Ee);
      };
      G(N, (ye) => {
        e(E).deeper ? ye(I) : ye(S, -1);
      });
    }
    var D = h(N, 2);
    {
      var q = (ye) => {
        var Ee = K0(), Re = f(Ee);
        j(() => B(Re, e(E).key)), y(ye, Ee);
      }, K = (ye) => {
        var Ee = G0(), Re = f(Ee);
        j(() => {
          ue(Ee, "title", `Show the kept files in ${e(E).key ?? ""}`), B(Re, e(E).name);
        }), V("click", Ee, () => t.onpick(e(E))), y(ye, Ee);
      };
      G(D, (ye) => {
        e(E).depth === 0 ? ye(q) : ye(K, -1);
      });
    }
    var F = h(D, 2), le = f(F), ve = h(F, 2), ge = f(ve), oe = h(ve, 2), _e = f(oe);
    {
      var W = (ye) => {
        var Ee = V0();
        j(() => {
          Ee.disabled = o() || e(E).excluded, ue(Ee, "aria-label", `Exclude ${e(E).name ?? ""}`), ue(Ee, "title", e(E).excluded ? "Already excluded" : `Exclude everything in ${e(E).key}, subfolders included. Saved at once.`);
        }), V("click", Ee, () => t.onexclude(e(E))), y(ye, Ee);
      };
      G(_e, (ye) => {
        e(E).depth > 0 && ye(W);
      });
    }
    var se = h(O, 2);
    {
      var ae = (ye) => {
        var Ee = X0();
        let Re;
        j((We) => Re = qt(Ee, "", Re, We), [
          () => ({
            "padding-left": `${Math.min(e(E).depth, k) * 11 + 24}px`
          })
        ]), y(ye, Ee);
      }, J = (ye) => {
        var Ee = Z0();
        let Re;
        var We = f(Ee);
        j(
          (be, Pe, Z) => {
            Re = qt(Ee, "", Re, be), B(We, `${Pe ?? ""} files directly inside · ${Z ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(E).depth, k) * 11 + 24}px`
            }),
            () => mt(e(E).here.paths),
            () => Bn(e(E).here.bytes)
          ]
        ), y(ye, Ee);
      };
      G(se, (ye) => {
        e(E).expanded && e(E).failed ? ye(ae) : e(E).expanded && e(E).here && e(E).here.paths > 0 && ye(J, 1);
      });
    }
    var ke = h(se, 2);
    {
      var Oe = (ye) => {
        var Ee = J0();
        let Re;
        j((We) => Re = qt(Ee, "", Re, We), [
          () => ({
            "padding-left": `${Math.min(e(E).depth, k) * 11 + 24}px`
          })
        ]), y(ye, Ee);
      };
      G(ke, (ye) => {
        e(E).truncated && ye(Oe);
      });
    }
    j(
      (ye, Ee, Re) => {
        L = Ze(O, 1, "row svelte-pucy57", null, L, {
          picked: s() === e(E).key,
          gone: e(E).excluded
        }), P = qt(R, "", P, ye), B(le, Ee), B(ge, Re);
      },
      [
        () => ({ width: `${Math.min(e(E).depth, k) * 11}px` }),
        () => mt(e(E).paths),
        () => Bn(e(E).bytes)
      ]
    ), y(x, z);
  }), y(n, m), zt();
}
Dt(["click"]);
var tb = /* @__PURE__ */ T('<button title="Back to its default">↺</button>'), nb = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), ab = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), rb = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), sb = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), ob = /* @__PURE__ */ T('<li><code class="svelte-1hh0fwb"> </code> </li>'), lb = /* @__PURE__ */ T(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
        setting back. The default is the studio's own for everything upstream has a control for,
        and this build's for the nine it has not — the saturation, the count pane's height, the
        three placement numbers, and then the control fill, the control text and that pane's own
        ground and ink. The two buttons at the bottom move the whole material at once.</p> <!> <p class="note svelte-1hh0fwb"> </p> <button class="ghost flip svelte-1hh0fwb"> </button> <!> <section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Blur edge</h2> <p class="note svelte-1hh0fwb">Upstream chooses per pixel between a sharp and a pre-blurred copy of the backdrop.
          One backdrop filter cannot vary across a pane, so what this switches is the same
          question about the same two images: on, the rim lenses the blurred backdrop; off, it
          lenses the sharp one and the blur that follows softens the result.</p> <div><label class="check svelte-1hh0fwb"><input type="checkbox"/> <span class="name svelte-1hh0fwb">Blur at the edge</span></label> <!></div></section> <section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Not here</h2> <p class="note svelte-1hh0fwb">Controls its editor has that a header has nowhere to put.</p> <ul class="absent svelte-1hh0fwb"></ul></section> <section class="export svelte-1hh0fwb"><h2 class="svelte-1hh0fwb">Export</h2> <p class="note svelte-1hh0fwb">Paste this back into the conversation to have it become the shipped material. Studio
          defaults puts the nine settings upstream has no control for — the saturation, the count
          pane's height, the three placement numbers, the control fill, the control text and the
          count's own two colours — back to what ships, there being nothing else for them to go
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), ib = /* @__PURE__ */ T('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function cb(n, t) {
  Pt(t, !0);
  const a = "photos.glass", r = [
    {
      title: "Refraction",
      note: "The displacement map: how wide the bevel is, how hard it bends, and how far red goes past blue. Thickness is capped at a bar-height's worth of band — about 22px on a 56px bar — because a rim as deep as the pane is not a rim, it is a lens, and it smears the text. Past that the slider moves and the pane does not.",
      rows: [
        ["refThickness", "Thickness", 1, 80, 0.01],
        ["refFactor", "IOR", 1, 4, 0.01],
        ["refDispersion", "Dispersion", 0, 50, 0.01]
      ]
    },
    {
      title: "Fresnel",
      note: "The flat rim. Range is the band's width, hardness is how much of it is a soft edge, factor is how bright.",
      rows: [
        ["refFresnelRange", "Range", 0, 100, 0.01],
        ["refFresnelHardness", "Hardness", 0, 100, 0.01],
        ["refFresnelFactor", "Factor", 0, 100, 0.01]
      ]
    },
    {
      title: "Glare",
      note: "The angular rim, read off the surface normal: two opposite lobes, the far one dimmed by Opposite, and a dark notch at each of the two corners between them. Angle turns the pair; at the shipped -45 the notches sit top-right and bottom-left. Convergence is the exponent the lobe is taken to, so low is a rim lit the whole way round and high is two hot corners.",
      rows: [
        ["glareRange", "Range", 0, 100, 0.01],
        ["glareHardness", "Hardness", 0, 100, 0.01],
        ["glareFactor", "Factor", 0, 120, 0.01],
        ["glareConvergence", "Convergence", 0, 100, 0.01],
        ["glareOppositeFactor", "Opposite", 0, 100, 0.01],
        ["glareAngle", "Angle", -180, 180, 0.01]
      ]
    },
    {
      title: "Blur",
      note: "Studio opens on 1, which is a clear pane. Everything under this header is a photograph, so what ships is 18.",
      rows: [["blurRadius", "Radius", 1, 200, 1]]
    },
    {
      title: "Saturation",
      note: "Not upstream's — its shader has no saturation term at all, and this was a literal 200% in the stylesheet with a second 170% on the panels until it was asked what it was for. It multiplies the chroma of whatever photograph is behind the pane, so past a point the header stops being glass over a photograph and becomes a more colourful copy of one. 100 leaves the backdrop its own colour. The panels take this same number — saturation is not a depth. No studio value, so the default is what ships.",
      rows: [["saturation", "Amount", 0, 300, 1]]
    },
    {
      title: "Shadow",
      note: "Y is upstream's sign — negative puts the shadow below the pane. Scroll before judging any of these: the bar and the count carry none of their shadow until a photograph is under them, all of it once one has passed under the whole pane, and the four numbers here only say what the whole of it is.",
      rows: [
        ["shadowExpand", "Expand", 2, 100, 0.01],
        ["shadowFactor", "Factor", 0, 100, 0.01],
        ["shadowX", "Offset X", -20, 20, 0.01],
        ["shadowY", "Offset Y", -20, 20, 0.01]
      ]
    },
    {
      title: "Shape",
      note: "Radius in pixels, clamped by the browser to half the shorter side — on a 56px bar anything past 28 is the same capsule. Roundness is the superellipse exponent: 2 is the ordinary circular corner, 4 is a squircle, 7 is nearly square. CSS takes the logarithm of it rather than the exponent, so the painted corner and the one the map refracts are the same corner.",
      rows: [
        ["shapeRadius", "Radius", 1, 100, 0.1],
        ["shapeRoundness", "Roundness", 2, 7, 0.01]
      ]
    },
    {
      title: "Count height",
      note: "The only size in this material, and it belongs to the count pane alone: the bar is as tall as the pills in it and grows when the chips wrap, but the count holds one number and nothing that has to fit beside it. It ships at the bar's own 56, so the two start level; below that it centres against the bar, above it the whole header grows. The floor is 30 — the height of the sort, Filters and Triage pills themselves, which is as short as a pane holding a line of text can honestly be. No studio value — its shapeHeight sizes a demo blob, so the default is what ships.",
      rows: [["tallyHeight", "Height", 30, 160, 1]]
    },
    {
      title: "Placement",
      note: "Where the bar sits and where the photographs start under it. Top and Sides are the bar's own margins and nothing else's, kept as separate numbers because only the top has a photograph scrolling under it. Sides is one number for both edges because the bar is centred, and at the shipped 650 the margin it opens on the left is where the count pane lives — hung off the bar rather than in the row with it, so what is centred in the window is the bar and not the pair. The grid keeps its own 14px from the left, right and bottom of the window whatever Sides says: pulling the floating bar in from the edge is a judgement about the bar, and dragging every photograph sideways with it is not what that judgement was about. Page top is the gap between the bar's bottom edge and the first row of tiles, and it ships at 14 — the same as the grid's own inset, so the space it keeps under the header is the space it keeps from every other edge. So two of these move the photographs and both move them down: Top, because the tiles follow the bar rather than sliding under it, and Page top, because that is what it is for. Sides moves the bar and the count alone. Its slider ends at half this window's width and re-scales when you drag the window, but the bar stops shrinking at 560px and the margin gives way instead, so the last of that range does nothing here. No studio value — its editor's shape controls size a demo blob, so the default is what ships.",
      rows: [
        ["headerTop", "Top", 0, 300, 1],
        ["headerSide", "Sides", 0, (q) => Math.floor(q / 2), 1],
        ["pageTop", "Page top", 0, 300, 1]
      ]
    }
  ], s = {
    tint: {
      title: "Tint",
      note: "Studio's own control, and it opens at alpha 0 — a clear pane, with nothing under the text. This one is per theme, because which way the ground has to move is what the palette decides about this material. It is the bar alone; the panels that drop out of it and the count each have their own, below."
    },
    sheet: {
      title: "Panel tint",
      note: "The ground under the Sort, Filters and Stacks panels and behind the stack overlay. Frosted rather than clear: a panel of small text needs the photograph gone from under it, so this is dark in the dark theme where the bar's tint is clear. No studio value — the default is what ships."
    },
    control: {
      title: "Control fill",
      note: "The pill behind each button in the bar. This is the way out of a transparent pane: put the ground under the words rather than under the whole bar, and the photograph stays visible between them. Hover and open are washes laid over this, so a fill you make solid stays solid. No studio value — the default is what ships."
    },
    ink: {
      title: "Control text",
      note: "Everything written on the bar and its panels: the label colours are fractions of it, so this one number moves them all. The count is written in its own, below. No studio value — the default is what ships."
    },
    tally: {
      title: "Count tint",
      note: "The ground behind the number, which the bar's tint no longer decides. It is the one pane up there that is an answer rather than a control, and the tint that reads under five pills is not necessarily the one a five-digit number wants behind it. Ships equal to the bar's, so the header does not change until you move this."
    },
    tallyInk: {
      title: "Count text",
      note: "The number, the word beside it and the spinner's label, all of them fractions of this one. Separate from the control text because a ground you can move on its own is a ground whose ink has to move with it. No studio value — the default is what ships."
    }
  }, o = [
    ["r", "Red", 255],
    ["g", "Green", 255],
    ["b", "Blue", 255],
    ["a", "Alpha", 1]
  ], l = [
    [
      "renderer, language, Show Step",
      "editor plumbing — this has one renderer and no step view"
    ],
    [
      "bgType",
      "its demo owns its backdrop; here the backdrop is the grid"
    ],
    [
      "shapeWidth, shapeHeight",
      "the bar is sized by its contents and the window; the count pane's own height, and where the row sits in that window, are above"
    ],
    [
      "mergeRate, showShape1, springSizeFactor",
      "the two-blob demo, which is one pane here"
    ]
  ];
  let i = /* @__PURE__ */ ee(Nt(sv())), c = /* @__PURE__ */ ee(!0), u = /* @__PURE__ */ ee(!1), d = /* @__PURE__ */ ee(Nt(Xl())), p = /* @__PURE__ */ ee(Nt(window.innerWidth));
  const v = (q) => e(d) === "light" ? q.light : q.dark, g = (q) => q in cr ? cr : La, k = (q) => `rgba(${q.r}, ${q.g}, ${q.b}, ${q.a})`, m = /* @__PURE__ */ U(() => JSON.stringify(e(i), null, 2));
  bn(() => {
    const q = localStorage.getItem(a);
    if (q)
      try {
        w(i, Go(JSON.parse(q)), !0);
        return;
      } catch {
      }
    Ul();
  });
  function _(q) {
    w(i, Go({ ...e(i), ...q }), !0), localStorage.setItem(a, JSON.stringify(e(i))), w(u, !1);
  }
  function x(q) {
    w(i, Go(q), !0), localStorage.setItem(a, JSON.stringify(e(i))), w(u, !1);
  }
  function E(q) {
    _({ [q]: g(q)[q] });
  }
  function z() {
    w(d, Zl(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(e(m)), w(u, !0);
  }
  var L = ib();
  let R;
  var P = f(L), N = h(f(P), 4), I = f(N), S = h(P, 2);
  {
    var D = (q) => {
      var K = lb();
      {
        const qe = (Ge, je = jt, ot = jt, et = jt) => {
          var tt = tb();
          let ft;
          j(() => {
            ft = Ze(tt, 1, "undo svelte-1hh0fwb", null, ft, { idle: !ot() }), ue(tt, "aria-label", `Reset ${je() ?? ""}`);
          }), V("click", tt, function(...xt) {
            et()?.apply(this, xt);
          }), y(Ge, tt);
        };
        var F = h(f(K), 2);
        wt(F, 17, () => r, ta, (Ge, je) => {
          var ot = ab(), et = f(ot), tt = f(et), ft = h(et, 2), xt = f(ft), Ne = h(ft, 2);
          wt(Ne, 17, () => e(je).rows, ta, (Ke, de) => {
            var ce = /* @__PURE__ */ U(() => vr(e(de), 5));
            let xe = () => e(ce)[0], Se = () => e(ce)[1], ut = () => e(ce)[2], bt = () => e(ce)[3], Lt = () => e(ce)[4];
            const Q = /* @__PURE__ */ U(() => e(i)[xe()] !== g(xe())[xe()]), re = /* @__PURE__ */ U(() => typeof bt() == "function" ? bt()(e(p)) : bt());
            var Te = nb();
            let ze;
            var nt = f(Te), vt = f(nt), Ie = h(nt, 2), Y = h(Ie, 2), pe = h(Y, 2);
            qe(pe, Se, () => e(Q), () => () => E(xe())), j(() => {
              ze = Ze(Te, 1, "row svelte-1hh0fwb", null, ze, { moved: e(Q) }), B(vt, Se()), ue(Ie, "min", ut()), ue(Ie, "max", e(re)), ue(Ie, "step", Lt()), ue(Ie, "aria-label", Se()), Oa(Ie, e(i)[xe()]), ue(Y, "min", ut()), ue(Y, "max", e(re)), ue(Y, "step", Lt()), ue(Y, "aria-label", `${Se() ?? ""} value`), Oa(Y, e(i)[xe()]);
            }), V("input", Ie, (Le) => _({ [xe()]: Number(Le.currentTarget.value) })), V("input", Y, (Le) => _({ [xe()]: Number(Le.currentTarget.value) })), y(Ke, Te);
          }), j(() => {
            B(tt, e(je).title), B(xt, e(je).note);
          }), y(Ge, ot);
        });
        var le = h(F, 2), ve = f(le), ge = h(le, 2), oe = f(ge), _e = h(ge, 2);
        wt(_e, 17, () => rv, ta, (Ge, je) => {
          const ot = /* @__PURE__ */ U(() => v(e(je))), et = /* @__PURE__ */ U(() => e(i)[e(ot)]), tt = /* @__PURE__ */ U(() => e(je).base[e(ot)]);
          var ft = sb(), xt = f(ft), Ne = f(xt), Ke = h(Ne), de = f(Ke), ce = h(xt, 2), xe = f(ce), Se = h(ce, 2);
          wt(Se, 17, () => o, ta, (Q, re) => {
            var Te = /* @__PURE__ */ U(() => vr(e(re), 3));
            let ze = () => e(Te)[0], nt = () => e(Te)[1], vt = () => e(Te)[2];
            const Ie = /* @__PURE__ */ U(() => e(et)[ze()] !== e(tt)[ze()]);
            var Y = rb();
            let pe;
            var Le = f(Y), Ye = f(Le), Xe = h(Le, 2), te = h(Xe, 2), me = h(te, 2);
            qe(me, nt, () => e(Ie), () => () => _({
              [e(ot)]: { ...e(et), [ze()]: e(tt)[ze()] }
            })), j(() => {
              pe = Ze(Y, 1, "row svelte-1hh0fwb", null, pe, { moved: e(Ie) }), B(Ye, nt()), ue(Xe, "max", vt()), ue(Xe, "step", vt() === 1 ? 0.01 : 1), ue(Xe, "aria-label", `${e(d) ?? ""} ${s[e(je).dark].title ?? ""} ${nt() ?? ""}`), Oa(Xe, e(et)[ze()]), ue(te, "max", vt()), ue(te, "step", vt() === 1 ? 0.01 : 1), ue(te, "aria-label", `${e(d) ?? ""} ${s[e(je).dark].title ?? ""} ${nt() ?? ""} value`), Oa(te, e(et)[ze()]);
            }), V("input", Xe, (Be) => _({
              [e(ot)]: {
                ...e(et),
                [ze()]: Number(Be.currentTarget.value)
              }
            })), V("input", te, (Be) => _({
              [e(ot)]: {
                ...e(et),
                [ze()]: Number(Be.currentTarget.value)
              }
            })), y(Q, Y);
          });
          var ut = h(Se, 2);
          let bt;
          var Lt = f(ut);
          j(
            (Q, re) => {
              B(Ne, `${s[e(je).dark].title ?? ""} `), B(de, e(d)), B(xe, s[e(je).dark].note), bt = qt(ut, "", bt, Q), B(Lt, re);
            },
            [
              () => ({ background: k(e(et)) }),
              () => k(e(et))
            ]
          ), y(Ge, ft);
        });
        var W = h(_e, 2), se = h(f(W), 4);
        let Ve;
        var ae = f(se), J = f(ae), ke = h(ae, 2);
        qe(ke, () => "Blur at the edge", () => e(i).blurEdge !== cr.blurEdge, () => () => E("blurEdge"));
        var Oe = h(W, 2), ye = h(f(Oe), 4);
        wt(ye, 21, () => l, ta, (Ge, je) => {
          var ot = /* @__PURE__ */ U(() => vr(e(je), 2));
          let et = () => e(ot)[0], tt = () => e(ot)[1];
          var ft = ob(), xt = f(ft), Ne = f(xt), Ke = h(xt);
          j(() => {
            B(Ne, et()), B(Ke, ` — ${tt() ?? ""}`);
          }), y(Ge, ft);
        });
        var Ee = h(Oe, 2), Re = h(f(Ee), 4), We = f(Re), be = h(We, 2), Pe = h(be, 2), Z = f(Pe), ie = h(Re, 2);
        j(() => {
          B(ve, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), B(oe, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), Ve = Ze(se, 1, "row toggle svelte-1hh0fwb", null, Ve, { moved: e(i).blurEdge !== cr.blurEdge }), If(J, e(i).blurEdge), B(Z, e(u) ? "Copied" : "Copy"), Oa(ie, e(m));
        }), V("click", ge, z), V("change", J, (Ge) => _({ blurEdge: Ge.currentTarget.checked })), V("click", We, () => x(La)), V("click", be, () => x(cr)), V("click", Pe, O);
      }
      y(q, K);
    };
    G(S, (q) => {
      e(c) && q(D);
    });
  }
  j(() => {
    R = Ze(L, 1, "tuner svelte-1hh0fwb", null, R, { folded: !e(c) }), ue(N, "title", e(c) ? "Fold away" : "Open"), B(I, e(c) ? "–" : "+");
  }), vu("innerWidth", (q) => w(p, q, !0)), V("click", N, () => w(c, !e(c))), y(n, L), zt();
}
Dt(["click", "input", "change"]);
function ol(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
var ub = /* @__PURE__ */ T('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), db = /* @__PURE__ */ T('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), fb = /* @__PURE__ */ T('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), vb = /* @__PURE__ */ T('<button><span class="n svelte-1n46o8q"> </span> </button>'), hb = /* @__PURE__ */ T("<h2> </h2>"), gb = /* @__PURE__ */ T('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), pb = /* @__PURE__ */ T('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), mb = /* @__PURE__ */ T('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), bb = /* @__PURE__ */ T('<div class="tablehead svelte-1n46o8q"><!></div>'), _b = /* @__PURE__ */ T('<div class="muted pad svelte-1n46o8q">Loading…</div>'), wb = /* @__PURE__ */ T("<!> <!> <!>", 1), yb = /* @__PURE__ */ T('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), xb = /* @__PURE__ */ T('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), kb = /* @__PURE__ */ T(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Sb = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), Mb = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Eb = /* @__PURE__ */ T('<div class="empty svelte-1n46o8q"><!></div>'), Tb = /* @__PURE__ */ T('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Ab = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Rb = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Pb = /* @__PURE__ */ T('<button class="svelte-1n46o8q">Add photos</button>'), zb = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), Cb = /* @__PURE__ */ T('<div class="nothing svelte-1n46o8q"><!></div>'), Ob = /* @__PURE__ */ T('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Lb(n, t) {
  Pt(t, !0);
  const a = location.pathname === "/tune", r = new Xh("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ U(() => r.current ? r1 : Sp);
  let o = /* @__PURE__ */ ee("grid"), l = /* @__PURE__ */ ee(0), i = /* @__PURE__ */ ee(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ ee(Nt([])), u = /* @__PURE__ */ ee(null), d = /* @__PURE__ */ ee(null), p = /* @__PURE__ */ ee(Nt(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ ee(null), g = /* @__PURE__ */ ee(null), k = /* @__PURE__ */ ee(null), m = /* @__PURE__ */ ee(null), _ = /* @__PURE__ */ ee(null), x = /* @__PURE__ */ ee(!1), E = /* @__PURE__ */ ee(!1), z = /* @__PURE__ */ ee(!1), O = /* @__PURE__ */ ee(!1), L = /* @__PURE__ */ ee(Nt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), R = /* @__PURE__ */ ee(null), P = /* @__PURE__ */ ee(null), N = /* @__PURE__ */ ee(null), I = /* @__PURE__ */ ee(0);
  function S() {
    const M = new URLSearchParams(location.search).get("person");
    return !M || !/^[1-9][0-9]*$/.test(M) ? {} : (history.replaceState(null, "", location.pathname), { person: [M] });
  }
  let D = /* @__PURE__ */ ee(null), q = /* @__PURE__ */ ee(Nt(S())), K = /* @__PURE__ */ ee("newest");
  const F = /* @__PURE__ */ U(() => e(K) === "newest" || e(K) === "oldest");
  let le = /* @__PURE__ */ ee(Nt(
    bg()
    // how much each style counts in Best photos, remembered too
  ));
  const ve = /* @__PURE__ */ U(() => e(D)?.mix?.sorts.includes(e(K)) ? e(D).mix.groups : null);
  let ge = /* @__PURE__ */ ee(Nt(
    $f()
    // "above" their days, "beside" them, or "off"
  )), oe = /* @__PURE__ */ ee(Nt(T0())), _e = /* @__PURE__ */ ee(Nt(
    Jg()
    // how large the photographs are drawn, remembered too
  )), W = /* @__PURE__ */ ee(null), se = /* @__PURE__ */ ee(null), ae = /* @__PURE__ */ ee(null), J = /* @__PURE__ */ ee(null), ke = /* @__PURE__ */ ee(Nt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Oe = /* @__PURE__ */ U(() => e(ae) ? e(J) : e(se)), ye = /* @__PURE__ */ U(() => e(ae) ? e(ke) : e(L)), Ee = /* @__PURE__ */ U(() => e(o) === "grid" && !e(ae) && e(L).total === null ? e(P) : null);
  let Re = /* @__PURE__ */ ee(null), We = /* @__PURE__ */ ee(!1), be = /* @__PURE__ */ ee(Nt([])), Pe = /* @__PURE__ */ ee(null), Z = null;
  const ie = /* @__PURE__ */ U(() => Pi[e(l)]), qe = /* @__PURE__ */ U(() => e(ie).table !== !1), Ve = /* @__PURE__ */ U(() => e(qe) || e(ie).tree === !0), Ge = /* @__PURE__ */ U(() => e(ie).sheet !== !1 && (e(d) !== null || !e(Ve))), je = /* @__PURE__ */ U(() => ({
    sort: e(K),
    ...e(ve) && { mix: pg(gg(e(le), e(ve))) },
    ...Object.fromEntries(Object.entries(e(q)).filter(([, M]) => M.length > 0))
  })), ot = /* @__PURE__ */ U(() => ({ ...e(je), ...gc(e(oe)) })), et = /* @__PURE__ */ U(() => e(q).kind?.length ? { kind: e(q).kind } : {}), tt = /* @__PURE__ */ U(() => ({ sort: "oldest", day: e(ae)?.day, ...e(et) })), ft = /* @__PURE__ */ U(() => ({ ...e(tt), ...gc(e(oe)) })), xt = /* @__PURE__ */ U(() => e(oe).on ? "deck" : "plain"), Ne = /* @__PURE__ */ U(() => e(be).map((M) => M.key)), Ke = /* @__PURE__ */ U(() => lm(e(be))), de = /* @__PURE__ */ U(() => Bu(e(oe)));
  It(() => {
    e(de), ln(() => {
      w(be, [], !0), e(
        N
        // it would bring back stacks that are gone
      )?.undo && w(N, null);
    });
  }), It(() => {
    e(ot), ln(() => {
      w(Pe, null);
    });
  });
  const ce = (M) => e(o) === "grid" ? `grid:${JSON.stringify(M)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, xe = /* @__PURE__ */ U(() => ce(e(je))), Se = /* @__PURE__ */ U(() => ce(e(ot))), ut = /* @__PURE__ */ U(() => e(ie).rule === !1 || e(p).size === 0 ? [] : e(c).filter((M) => e(p).has(M.key)).map((M) => e(ie).toRule(M, e(i))).filter((M) => M && Eu(e(g)?.rules ?? [], M) !== "exclude")), bt = /* @__PURE__ */ U(() => (e(g)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), Lt = Wf();
  function Q(M, $ = null) {
    const { text: Ae, again: ct, soon: $e } = l1(M, gn);
    if (gn && $ && ct && e(o) === "grid" && !e(ae) && e(L).total === null) {
      const Gt = String(M).includes("/api/") ? "Your photos did not load" : Ae;
      w(
        P,
        {
          text: Gt,
          soon: $e,
          retries: new Set(e(P)?.retries).add($)
        },
        !0
      );
      return;
    }
    const Et = new Set(e(R)?.retries);
    $ && ct && Et.add($), w(R, { text: Ae, retries: Et }, !0);
  }
  function re() {
    const { retries: M } = e(R);
    w(R, null);
    for (const $ of M) $();
  }
  function Te() {
    for (const M of e(P).retries) M();
  }
  It(() => {
    if (!e(Ee)?.soon) return;
    const M = setInterval(() => document.hidden || Te(), 2e4);
    return () => clearInterval(M);
  });
  async function ze(M, $ = null) {
    try {
      return e(R)?.retries.size || w(R, null), await M();
    } catch (Ae) {
      return Q(Ae, $), null;
    }
  }
  function nt(M, { undo: $ = null } = {}) {
    w(N, { text: M, undo: $ }, !0);
  }
  const vt = () => e(Oe)?.refresh();
  async function Ie(M) {
    const $ = await M;
    return e(R)?.retries.has(vt) && w(R, null), $;
  }
  function Y({ error: M, ...$ }) {
    return M && Q(M, vt), $;
  }
  const pe = gu(
    () => {
      w(E, !0), ze(async () => {
        const M = e(d), $ = M?.at === "end" || M?.at === void 0 ? void 0 : 0, { stale: Ae, value: ct } = await Lt(() => Ut.counts(M, $));
        Ae || (w(g, ct, !0), w(k, M, !0));
      }).finally(() => {
        w(E, !1);
      });
    },
    220
  );
  async function Le() {
    w(m, "loading");
    const M = await ze(() => Ut.files());
    w(m, M, !0), w(x, !1), w(_, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Ye(M = !1) {
    if (e(o) !== "triage" || !e(qe)) {
      w(c, [], !0);
      return;
    }
    w(O, !0);
    const $ = e(ie).name === "source_folder" && e(i) ? { root: e(i) } : {};
    M && ($.live = "1");
    const Ae = await ze(() => Ut.screen(e(ie).name, $));
    w(c, Ae?.rows ?? [], !0), w(O, !1);
  }
  let Xe = !1;
  It(() => {
    e(l), e(o), ln(() => {
      w(u, null), w(d, null), w(i, null), Ce(), e(o) === "triage" && (Ye(), pe.now(), Xe || (Xe = !0, Le()));
    });
  }), It(() => {
    e(i), ln(() => {
      e(o) === "triage" && (Ce(), Ye());
    });
  });
  async function te() {
    await ze(
      async () => {
        w(D, await Ut.facets(), !0);
      },
      te
    );
  }
  bn(te), It(() => {
    if (!e(D)) return;
    const M = e(D).stacking?.levels ?? [];
    ln(() => {
      const $ = A0(e(oe), M);
      $ !== e(oe) && w(oe, hc($), !0);
    });
  });
  function me(M, $) {
    w(q, { ...e(q), [M]: $ }, !0);
  }
  function Be(M) {
    if (e(ie).sheet !== !1) {
      if (e(ie).drill && !e(i)) {
        w(u, M.key, !0), w(
          d,
          {
            ...e(ie).toRule(M, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), w(i, M.key, !0), pe();
        return;
      }
      w(u, M.key, !0), w(
        d,
        {
          ...e(ie).toRule(M, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), pe();
    }
  }
  function fe(M, $, Ae) {
    const ct = new Set(e(p)), $e = !ct.has(M.key), Et = Ae && e(v) !== null ? e(c).findIndex((Wt) => Wt.key === e(v)) : -1, [Gt, Yt] = Et < 0 ? [$, $] : Et < $ ? [Et, $] : [$, Et];
    for (let Wt = Gt; Wt <= Yt; Wt++)
      $e ? ct.add(e(c)[Wt].key) : ct.delete(e(c)[Wt].key);
    w(p, ct, !0), w(v, M.key, !0);
  }
  function Ce() {
    w(p, /* @__PURE__ */ new Set(), !0), w(v, null);
  }
  function st(M) {
    w(d, M, !0), w(
      u,
      null
      // it no longer corresponds to a row
    ), pe();
  }
  function Fe(M = !1) {
    w(d, null), w(u, null), M && w(i, null), pe.now();
  }
  async function Qe() {
    w(
      x,
      !0
      // the distinct-content number now says so on its face
    ), Yc(I), await Ye(), pe.now();
  }
  async function ht() {
    if (!e(d)) return;
    w(z, !0);
    const M = e(d).at === "end" ? void 0 : 0, $ = await ze(() => Ut.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(ie).id} ${e(ie).title}`
      },
      M
    ));
    w(z, !1), $ && (w(d, null), w(u, null), await Qe());
  }
  async function gt() {
    const M = e(ut);
    if (!M.length) {
      Ce();
      return;
    }
    w(z, !0);
    for (const $ of M)
      if (!await ze(() => Ut.addRule({
        column: $.column,
        op: $.op,
        value: $.value,
        decision: "exclude",
        note: `screen ${e(ie).id} ${e(ie).title}`
      }))) break;
    w(z, !1), Ce(), w(d, null), w(u, null), await Qe();
  }
  async function dt(M) {
    if (!M || Jl(e(bt), M)) return;
    w(z, !0);
    const $ = await ze(() => Ut.addRule({
      column: "dir_under",
      op: "=",
      value: M,
      decision: "exclude",
      note: `screen ${e(ie).id} ${e(ie).title}`
    }));
    w(z, !1), $ && await Qe();
  }
  const lt = (M) => dt(Mu(M.p ?? "")), kt = (M) => dt(M.key);
  async function yt(M) {
    w(z, !0), await ze(() => Ut.deleteRule(M.id)), w(z, !1), await Qe();
  }
  async function _t(M, $) {
    w(z, !0), await ze(() => Ut.moveRule(M.id, $)), w(z, !1), await Qe();
  }
  async function pt() {
    await ze(async () => {
      w(D, await Ut.facets(), !0);
    });
  }
  async function At(M, $) {
    const Ae = await ze(() => Ut.override(M.s, $));
    return Ae ? (w(x, !0), pe(), Ae.decision) : M.o ?? null;
  }
  async function Rt(M) {
    if (e(o) !== "grid") return Ut.page(e(d), M);
    const $ = e(Se), Ae = M ? 1e3 : 200, ct = await Ie(Ut.photos({ limit: Ae, ...e(ot), ...M || {} }));
    return e(be).length && $ === e(Se) && w(be, sm(e(be), ct.photos.map(Cr)), !0), ct;
  }
  const St = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function sn(M, $, Ae, ct = !1) {
    if (e(o) === "grid") {
      if (e(We) && !e(ae)) {
        if (ct && e(Pe) !== null) {
          const $e = e(se)?.itemsBetween(e(Pe), Ae) ?? [];
          w(be, tl(e(be), $e.map(Cr), !fn(M)), !0);
        } else
          w(be, Ui(e(be), Cr(M)), !0);
        w(Pe, Ae, !0);
        return;
      }
      Vt(M, $, Ae);
      return;
    }
    ze(() => Ut.revealOrigin(M.id));
  }
  function Vt(M, $, Ae) {
    w(
      W,
      {
        name: M.k ?? null,
        frames: St(M),
        cover: M.id,
        origin: $ && x0($),
        prints: $ ? k0($) : /* @__PURE__ */ new Map(),
        at: Ae,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const fn = (M) => e(be).some(($) => $.key === ko(M));
  function Me(M, $) {
    Z = {
      from: e(be),
      adding: M === null || !fn(M)
    }, $ !== null && w(Pe, $, !0);
  }
  function Ue(M) {
    w(be, tl(Z.from, M.map(Cr), Z.adding), !0);
  }
  function rt() {
    Z = null;
  }
  function Mt() {
    w(be, [], !0), w(Pe, null);
  }
  function Bt() {
    const M = e(be);
    Mt(), !(M.length < 2) && nt("Selection cleared", {
      undo: () => {
        w(We, !0), w(be, M, !0);
      }
    });
  }
  function Ht(M, $) {
    w(We, !0), w(be, Ui(e(be), Cr(M)), !0), w(Pe, $, !0);
  }
  async function Jt(M, $ = !1) {
    const Ae = e(Se), { from: ct, items: $e } = await e(se)?.dayAround(M) ?? { from: M, items: [] };
    !$e.length || Ae !== e(Se) || (w(We, !0), w(be, tl(e(be), $e.map(Cr), $ || !$e.every(fn)), !0), w(Pe, ct, !0));
  }
  function Pn(M, $) {
    e(We) ? Jt($) : M && ca({ day: M }, $);
  }
  const xa = /* @__PURE__ */ U(() => e(W) !== null && ol(e(W).at, -1, e(ye).count, e(ye).exhausted) !== null), tr = /* @__PURE__ */ U(() => e(W) !== null && ol(e(W).at, 1, e(ye).count, e(ye).exhausted) !== null), ka = 120;
  let vn = !1, Zt = 0;
  async function Hn(M, $ = !1) {
    const Ae = performance.now();
    if (!e(W) || vn || $ && Ae - Zt < ka) return;
    const ct = ol(e(W).at, M, e(ye).count, e(ye).exhausted);
    if (ct !== null) {
      Zt = Ae, vn = !0;
      try {
        const $e = await e(Oe)?.walkTo(ct);
        if (!$e || !e(W)) return;
        Vt($e.item, $e.tile, ct), e(W).still = !0;
      } finally {
        vn = !1;
      }
    }
  }
  It(() => {
    const M = e(W)?.at;
    if (M === void 0 || gn && !e(W).still) return;
    const $ = setTimeout(
      () => {
        for (const Ae of [M + 1, M - 1]) {
          const ct = Ae >= 0 && Ae < e(ye).count ? e(Oe)?.tileAt(Ae)?.item : null;
          ct && !(gn && ct.m) && (new Image().src = po(ct.s));
        }
      },
      200
    );
    return () => clearTimeout($);
  });
  async function Sa() {
    const M = e(W)?.at ?? null;
    w(W, null), await $a(), M !== null && e(Oe)?.focusTile(M);
  }
  function Ma(M) {
    ze(() => Ut.revealPhoto(M.id));
  }
  let De = /* @__PURE__ */ ee(!1);
  const la = (M) => Jn(() => Ut.fixStack(M));
  async function Jn(M) {
    if (e(De)) return !1;
    w(De, !0);
    try {
      return await ze(async () => (await M(), !0)) ? (e(
        ae
        // hidden, so it waits until it is shown
      ) && e(se)?.refresh(), await e(Oe)?.refresh(), !0) : !1;
    } finally {
      w(De, !1);
    }
  }
  async function Qn(M, $) {
    const { frames: Ae, cover: ct, taken: $e } = e(W), Et = M === "cover" ? f1(Ae, $) : M === "remove" ? v1($) : h1(Ae, $e);
    if (!await la(Et)) return;
    nt(M === "reset" && Ae.length === 1 ? "Put back in its stack" : nr[M]);
    const Gt = M === "remove" ? Ae.filter((Wt) => Wt.id !== $.id) : Ae, Yt = M === "cover" ? $ : Gt.find((Wt) => Wt.id === ct) ?? Gt[0];
    await ia(Yt) && (e(W).taken = M === "remove" ? [...$e, $.s] : M === "reset" ? [] : $e);
  }
  async function ia(M) {
    if (!e(W)) return !1;
    const $ = M ? await e(Oe)?.indexOf(M.id) ?? -1 : -1;
    if (!e(W)) return !1;
    if ($ < 0)
      return w(W, null), !1;
    const { item: Ae, tile: ct } = e(Oe).tileAt($);
    return Vt(Ae, ct, $), e(W).still = !0, !0;
  }
  const nr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, es = "out", ar = /* @__PURE__ */ U(() => e(q).kind?.includes(es) ?? !1);
  async function Ya(M, $) {
    if (!await Jn(() => Ut.takeOut(M, $))) return !1;
    nt(`${mt(M.length)} ${M.length === 1 ? "photo" : "photos"} ${$ ? "taken out" : "put back"}`, { undo: () => Ya(M, !$) }), await te();
    const Ae = e(D)?.dimensions.find((ct) => ct.name === "kind")?.options ?? [];
    return e(ar) && !Ae.some((ct) => ct.value === es) && me("kind", []), !0;
  }
  async function Io() {
    await Ya(e(be).flatMap((M) => M.shas), !e(ar)) && Mt();
  }
  async function Ns(M) {
    const { frames: $, cover: Ae } = e(W);
    if (!await Ya([M.s], !e(ar))) return;
    const ct = $.filter(($e) => $e.id !== M.id);
    await ia(ct.find(($e) => $e.id === Ae) ?? ct[0]);
  }
  async function Is() {
    const [M] = e(be)[0].ids, { photos: $ } = e(Ke);
    if (!await la(d1(e(be)))) return;
    Mt(), nt(`Stacked ${mt($)} photos`);
    const Ae = await e(se)?.indexOf(M) ?? -1;
    Ae >= 0 && e(se).flash(Ae);
  }
  function Ds(M, $, Ae, ct, $e) {
    w(Re, { item: M, tile: $, at: Ae, x: ct, y: $e }, !0);
  }
  function Do() {
    const M = e(Re)?.at ?? null;
    w(Re, null), M !== null && e(Oe)?.focusTile(M);
  }
  function Fo({ item: M, tile: $, at: Ae }) {
    return [
      {
        label: M.m?.length > 1 ? "Open stack" : "Open",
        run: () => Vt(M, $, Ae)
      },
      ...e(ae) ? [] : [
        {
          label: "Same day",
          run: () => ca({ photo: M.id }, Ae)
        }
      ],
      ...gn ? [] : [{ label: "Show in folder", run: () => Ma(M) }],
      ...e(ae) ? [] : [
        {
          label: fn(M) ? "Deselect" : "Select",
          run: () => Ht(M, Ae)
        }
      ],
      ...e(We) && !e(ae) && e(F) && e(ge) !== "off" ? [{ label: "Select whole day", run: () => Jt(Ae, !0) }] : []
    ];
  }
  const Fs = (M) => Ut.day({ photo: M, ...e(et) }).catch(() => null), ts = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function Ea(M, $) {
    const Ae = await ze(() => Ut.day({ ...M, ...e(et) }), $);
    return Ae && !Ae.day && nt("That photo has no date, so it is not in any day"), Ae?.day ? Ae : null;
  }
  let rr = null;
  async function ca(M, $) {
    const Ae = await Ea(M, () => ca(M, $));
    if (!Ae || e(ae)) return;
    const ct = M.photo ?? null;
    w(W, null), rr = $, e(
      se
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: ct, entered: !0 }, "", ts(Ae.day)), w(ae, { ...Ae, photo: ct }, !0);
  }
  async function js(M) {
    const $ = await Ea({ day: M }, () => js(M));
    !$ || !e(ae) || (history.replaceState({ ...history.state, photo: null }, "", ts($.day)), w(ae, { ...$, photo: null }, !0));
  }
  function yr() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ts(null)), ns();
  }
  async function ns() {
    w(W, null), w(Re, null), e(ae) && (w(ae, null), await $a(), rr !== null && e(se)?.flash(rr), rr = null);
  }
  async function Kt() {
    const M = new URLSearchParams(location.search).get("day"), $ = M ? await Ea({ day: M }, Kt) : null;
    if (!$) {
      ns();
      return;
    }
    w(W, null), w(Re, null), w(ae, { ...$, photo: history.state?.photo ?? null }, !0);
  }
  bn(Kt), It(() => {
    const M = e(ae)?.photo, $ = e(J);
    !M || !$ || ln(async () => {
      const Ae = await $.indexOf(M);
      Ae < 0 || e(ae)?.photo !== M || (await $.walkTo(Ae), $.flash(Ae));
    });
  });
  const Ua = (M) => Ie(Ut.photos({ limit: 500, ...e(ft), ...M || {} }));
  async function In() {
    const { photos: M } = e(Ke);
    try {
      await navigator.clipboard.writeText(cm(
        {
          stacking: e(oe),
          sort: e(K),
          filters: e(q)
        },
        e(be)
      )), nt(`Copied the ${M === 1 ? "id" : "ids"} of ${mt(M)} ${M === 1 ? "photo" : "photos"}`);
    } catch {
      w(
        R,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function xr(M) {
    M.key !== "Escape" || e(o) !== "grid" || e(W) || e(Re) || document.querySelector(".popover") || (e(ae) ? yr() : e(be).length ? Bt() : w(We, !1));
  }
  It(() => {
    document.title = e(ae) ? `${Da(e(ae).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var kr = Ob();
  Tt("popstate", en, Kt), Tt("keydown", en, xr, !0);
  var Bs = Je(kr);
  {
    var as = (M) => {
      var $ = fb(), Ae = f($);
      {
        var ct = (Gt) => {
          var Yt = ub();
          y(Gt, Yt);
        }, $e = (Gt) => {
          var Yt = db(), Wt = Je(Yt), Xt = f(Wt), ua = h(Wt, 2);
          j(() => B(Xt, e(Ee).text)), V("click", ua, Te), y(Gt, Yt);
        };
        G(Ae, (Gt) => {
          e(Ee).soon ? Gt(ct) : Gt($e, -1);
        });
      }
      var Et = h(Ae, 2);
      V("click", Et, () => ze(Ut.signOut)), y(M, $);
    }, Hs = (M) => {
      var $ = On(), Ae = Je($);
      {
        let ct = /* @__PURE__ */ U(() => e(F) ? e(ge) : null), $e = /* @__PURE__ */ U(() => !gn && e(oe).on && e(be).length > 1 ? Is : null), Et = /* @__PURE__ */ U(() => _i ? Io : null), Gt = /* @__PURE__ */ U(() => gn ? () => ze(Ut.signOut) : null);
        Sf(Ae, () => e(s), (Yt, Wt) => {
          Wt(Yt, {
            get facets() {
              return e(D);
            },
            get filters() {
              return e(q);
            },
            get sort() {
              return e(K);
            },
            get dates() {
              return e(ct);
            },
            get stacking() {
              return e(oe);
            },
            get total() {
              return e(ye).total;
            },
            get tiles() {
              return e(ye).tiles;
            },
            get stacked() {
              return e(ye).stacked;
            },
            get loading() {
              return e(ye).loading;
            },
            get day() {
              return e(ae);
            },
            onday: js,
            onleaveday: yr,
            get selecting() {
              return e(We);
            },
            get selectedTally() {
              return e(Ke);
            },
            onfilter: me,
            onsort: (Xt) => w(K, Xt, !0),
            get mixes() {
              return e(ve);
            },
            get mix() {
              return e(le);
            },
            onmix: (Xt) => w(le, _g(Xt), !0),
            ondates: (Xt) => w(ge, ev(Xt), !0),
            onstack: (Xt) => w(oe, hc(Xt), !0),
            get size() {
              return e(_e);
            },
            onzoom: (Xt) => w(_e, Qg(Xt), !0),
            onclear: () => w(q, {}, !0),
            onselecting: (Xt) => {
              w(We, Xt, !0), Xt || Bt();
            },
            oncopy: In,
            get onstackthese() {
              return e($e);
            },
            get ontakeout() {
              return e(Et);
            },
            get seeingOut() {
              return e(ar);
            },
            get fixing() {
              return e(De);
            },
            ondeselect: Bt,
            ontriage: () => w(o, "triage"),
            get onsignout() {
              return e(Gt);
            }
          });
        });
      }
      y(M, $);
    };
    G(Bs, (M) => {
      e(Ee) ? M(as) : e(o) === "grid" && M(Hs, 1);
    });
  }
  var Sr = h(Bs, 2);
  {
    var Wa = (M) => {
      cb(M, {});
    };
    G(Sr, (M) => {
      a && M(Wa);
    });
  }
  var Mr = h(Sr, 2);
  let rs;
  var Er = f(Mr);
  {
    var jo = (M) => {
      var $ = yb(), Ae = f($), ct = h(Ae, 4);
      wt(ct, 21, () => Pi, ta, (tn, _n, fa) => {
        var Qt = vb();
        let zn;
        var $n = f(Qt), Ta = f($n), wn = h($n, 1, !0);
        j(() => {
          zn = Ze(Qt, 1, "nav svelte-1n46o8q", null, zn, { on: fa === e(l) }), ue(Qt, "aria-current", fa === e(l) ? "page" : void 0), B(Ta, e(_n).id), B(wn, e(_n).title);
        }), V("click", Qt, () => w(l, fa, !0)), y(tn, Qt);
      });
      var $e = h(ct, 2);
      {
        var Et = (tn) => {
          var _n = hb(), fa = f(_n);
          j(() => B(fa, e(ie).picker)), y(tn, _n);
        };
        G($e, (tn) => {
          e(ie).picker && tn(Et);
        });
      }
      var Gt = h($e, 2);
      {
        var Yt = (tn) => {
          var _n = wb(), fa = Je(_n);
          {
            var Qt = (wn) => {
              var En = bb(), Tn = f(En);
              {
                var ea = (ha) => {
                  var ga = gb(), An = Je(ga), pa = /* @__PURE__ */ U(() => Fe.bind(null, !0)), ls = h(An, 2), is = f(ls);
                  j(() => B(is, `in ${e(i) ?? ""}`)), V("click", An, function(...cs) {
                    e(pa)?.apply(this, cs);
                  }), y(ha, ga);
                }, va = (ha) => {
                  var ga = mb(), An = Je(ga), pa = f(An), ls = h(An, 2);
                  {
                    var is = (cs) => {
                      var Ku = pb();
                      y(cs, Ku);
                    };
                    G(ls, (cs) => {
                      e(c)[0]?.scope === "whole inventory" && cs(is);
                    });
                  }
                  j(() => B(pa, e(ie).relive)), V("click", An, () => Ye(!0)), y(ha, ga);
                };
                G(Tn, (ha) => {
                  e(ie).drill && e(i) ? ha(ea) : ha(va, -1);
                });
              }
              y(wn, En);
            };
            G(fa, (wn) => {
              (e(ie).drill && e(i) || e(ie).relive) && wn(Qt);
            });
          }
          var zn = h(fa, 2);
          {
            var $n = (wn) => {
              var En = _b();
              y(wn, En);
            };
            G(zn, (wn) => {
              e(O) && wn($n);
            });
          }
          var Ta = h(zn, 2);
          {
            let wn = /* @__PURE__ */ U(() => e(g)?.rules ?? []);
            F0(Ta, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(ie);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(p);
              },
              get rules() {
                return e(wn);
              },
              get picked() {
                return e(u);
              },
              onpick: Be,
              oncheck: fe
            });
          }
          y(tn, _n);
        };
        G(Gt, (tn) => {
          e(qe) && tn(Yt);
        });
      }
      var Wt = h(Gt, 2);
      {
        var Xt = (tn) => {
          eb(tn, {
            get root() {
              return Vr;
            },
            get version() {
              return e(I);
            },
            get excludedDirs() {
              return e(bt);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(z);
            },
            onload: (_n) => ze(() => Ut.tree(_n)),
            onpick: Be,
            onexclude: kt
          });
        };
        G(Wt, (tn) => {
          e(ie).tree && tn(Xt);
        });
      }
      var ua = h(Wt, 2);
      {
        let tn = /* @__PURE__ */ U(() => e(g)?.rules ?? []), _n = /* @__PURE__ */ U(() => e(g)?.unmatched ?? null);
        rm(ua, {
          get rules() {
            return e(tn);
          },
          get unmatched() {
            return e(_n);
          },
          get busy() {
            return e(z);
          },
          ondelete: yt,
          onmove: _t
        });
      }
      var da = h(ua, 2);
      X1(da, { oncomplete: pt }), V("click", Ae, () => w(o, "grid")), y(M, $);
    };
    G(Er, (M) => {
      e(o) === "triage" && M(jo);
    });
  }
  var Tr = h(Er, 2), ss = f(Tr);
  {
    var qs = (M) => {
      var $ = Tb(), Ae = Je($), ct = f(Ae), $e = h(Ae, 2), Et = f($e), Gt = h($e, 2);
      eg(Gt, {
        get counts() {
          return e(g);
        },
        get files() {
          return e(m);
        },
        get filesAt() {
          return e(_);
        },
        get stale() {
          return e(x);
        },
        get busy() {
          return e(E);
        },
        onfiles: Le
      });
      var Yt = h(Gt, 2);
      {
        var Wt = (Qt) => {
          F1(Qt, {});
        };
        G(Yt, (Qt) => {
          e(ie).name === "dimensions" && Qt(Wt);
        });
      }
      var Xt = h(Yt, 2);
      {
        var ua = (Qt) => {
          var zn = xb(), $n = f(zn), Ta = f($n), wn = h($n, 2), En = f(wn);
          {
            var Tn = (An) => {
              var pa = $t("Already excluded.");
              y(An, pa);
            }, ea = (An) => {
              var pa = $t();
              j(
                (ls, is) => B(pa, `Saves ${ls ?? ""} exclude ${e(ut).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${is ?? ""}`),
                [
                  () => mt(e(ut).length),
                  () => e(ut).length < e(p).size ? ` ${mt(e(p).size - e(ut).length)} already excluded.` : ""
                ]
              ), y(An, pa);
            };
            G(En, (An) => {
              e(ut).length ? An(ea, -1) : An(Tn);
            });
          }
          var va = h(wn, 2), ha = f(va), ga = h(va, 2);
          j(
            (An, pa) => {
              B(Ta, `${An ?? ""} ticked`), va.disabled = e(z) || !e(ut).length, B(ha, pa), ga.disabled = e(z);
            },
            [
              () => mt(e(p).size),
              () => e(z) ? "Saving…" : `Exclude ${mt(e(ut).length)}`
            ]
          ), V("click", va, gt), V("click", ga, Ce), y(Qt, zn);
        };
        G(Xt, (Qt) => {
          e(p).size && Qt(ua);
        });
      }
      var da = h(Xt, 2);
      {
        let Qt = /* @__PURE__ */ U(() => e(k) === e(d) ? e(g) : null);
        $1(da, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(ie);
          },
          get saving() {
            return e(z);
          },
          get counts() {
            return e(Qt);
          },
          get busy() {
            return e(E);
          },
          onedit: st,
          onconfirm: ht,
          onclear: Fe
        });
      }
      var tn = h(da, 2);
      {
        var _n = (Qt) => {
          var zn = kb(), $n = f(zn), Ta = f($n);
          {
            var wn = (Tn) => {
              var ea = $t("No kept files match.");
              y(Tn, ea);
            }, En = (Tn) => {
              var ea = $t();
              j((va) => B(ea, `${va ?? ""} files${e(L).loading ? " · loading…" : ""}`), [() => mt(e(L).total ?? e(L).count)]), y(Tn, ea);
            };
            G(Ta, (Tn) => {
              e(L).exhausted && !e(L).count ? Tn(wn) : Tn(En, -1);
            });
          }
          y(Qt, zn);
        }, fa = (Qt) => {
          var zn = Eb(), $n = f(zn);
          {
            var Ta = (En) => {
              var Tn = Sb();
              y(En, Tn);
            }, wn = (En) => {
              var Tn = Mb(), ea = Je(Tn), va = f(ea), ha = h(ea, 2), ga = f(ha);
              j(() => {
                B(va, `${e(ie).prompt ?? ""} on the left`), B(ga, `Its files appear here${e(ie).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(En, Tn);
            };
            G($n, (En) => {
              e(ie).sheet === !1 ? En(Ta) : En(wn, -1);
            });
          }
          y(Qt, zn);
        };
        G(tn, (Qt) => {
          e(Ge) ? Qt(_n) : Qt(fa, -1);
        });
      }
      j(() => {
        B(ct, e(ie).title), B(Et, e(ie).blurb);
      }), y(M, $);
    };
    G(ss, (M) => {
      e(o) === "triage" && M(qs);
    });
  }
  var Ar = h(ss, 2);
  {
    var Ys = (M) => {
      var $ = On(), Ae = Je($);
      Ms(Ae, () => e(o), (ct) => {
        {
          let $e = /* @__PURE__ */ U(() => e(o) === "grid" ? e(de) : ""), Et = /* @__PURE__ */ U(() => e(o) === "grid" ? null : e(g)?.page_paths ?? null), Gt = /* @__PURE__ */ U(() => e(o) === "triage"), Yt = /* @__PURE__ */ U(() => e(o) === "grid" && e(We)), Wt = /* @__PURE__ */ U(() => e(o) === "grid" ? e(xt) : "plain"), Xt = /* @__PURE__ */ U(() => e(o) === "grid" ? e(_e) : void 0), ua = /* @__PURE__ */ U(() => !e(ae)), da = /* @__PURE__ */ U(() => e(o) === "grid" && e(F) ? e(K) : null), tn = /* @__PURE__ */ U(() => e(o) === "grid" ? Ds : null);
          Mn(
            fc(ct, {
              get key() {
                return e(xe);
              },
              get grouped() {
                return e($e);
              },
              fetchPage: Rt,
              get total() {
                return e(Et);
              },
              get triage() {
                return e(Gt);
              },
              get excludedDirs() {
                return e(bt);
              },
              get selecting() {
                return e(Yt);
              },
              get selectedKeys() {
                return e(Ne);
              },
              get look() {
                return e(Wt);
              },
              get tall() {
                return e(Xt);
              },
              get active() {
                return e(ua);
              },
              get dated() {
                return e(da);
              },
              get dates() {
                return e(ge);
              },
              onDay: Pn,
              get onMenu() {
                return e(tn);
              },
              onActivate: sn,
              onOverride: At,
              onExcludeFolder: lt,
              onSweepStart: Me,
              onSweepMove: Ue,
              onSweepEnd: rt,
              onState: (_n) => w(L, { ...e(L), ...Y(_n) }, !0)
            }),
            (_n) => w(se, _n, !0),
            () => e(se)
          );
        }
      }), y(M, $);
    };
    G(Ar, (M) => {
      (e(Ge) || e(o) === "grid") && M(Ys);
    });
  }
  var os = h(Ar, 2);
  {
    var Bo = (M) => {
      var $ = Cb(), Ae = f($);
      {
        var ct = (Yt) => {
          var Wt = Ab(), Xt = h(Je(Wt), 2);
          V("click", Xt, yr), y(Yt, Wt);
        }, $e = (Yt) => {
          var Wt = Rb(), Xt = h(Je(Wt), 2);
          V("click", Xt, () => w(q, {}, !0)), y(Yt, Wt);
        }, Et = /* @__PURE__ */ U(() => Object.values(e(q)).some((Yt) => Yt.length)), Gt = (Yt) => {
          var Wt = zb(), Xt = h(Je(Wt), 2);
          {
            var ua = (da) => {
              var tn = Pb();
              V("click", tn, () => location.assign("/add")), y(da, tn);
            };
            G(Xt, (da) => {
              gn || da(ua);
            });
          }
          y(Yt, Wt);
        };
        G(Ae, (Yt) => {
          e(ae) ? Yt(ct) : e(Et) ? Yt($e, 1) : Yt(Gt, -1);
        });
      }
      y(M, $);
    };
    G(os, (M) => {
      e(o) === "grid" && e(ye).total === 0 && !e(ye).loading && M(Bo);
    });
  }
  var Us = h(os, 2);
  {
    var Ws = (M) => {
      {
        let $ = /* @__PURE__ */ U(() => JSON.stringify(e(tt)));
        Mn(
          fc(M, {
            get key() {
              return e($);
            },
            get grouped() {
              return e(de);
            },
            fetchPage: Ua,
            get look() {
              return e(xt);
            },
            get tall() {
              return e(_e);
            },
            onMenu: Ds,
            onActivate: sn,
            onState: (Ae) => w(ke, { ...e(ke), ...Y(Ae) }, !0)
          }),
          (Ae) => w(J, Ae, !0),
          () => e(J)
        );
      }
    };
    G(Us, (M) => {
      e(ae) && M(Ws);
    });
  }
  var b = h(Mr, 2);
  {
    var A = (M) => {
      {
        let $ = /* @__PURE__ */ U(() => gn ? null : e(W).name), Ae = /* @__PURE__ */ U(() => e(ae) ? null : (Et) => ca({ photo: Et }, e(W).at)), ct = /* @__PURE__ */ U(() => gn ? null : Ma), $e = /* @__PURE__ */ U(() => _i ? Ns : null);
        O1(M, {
          get frames() {
            return e(W).frames;
          },
          get cover() {
            return e(W).cover;
          },
          get origin() {
            return e(W).origin;
          },
          get prints() {
            return e(W).prints;
          },
          get name() {
            return e($);
          },
          get still() {
            return e(W).still;
          },
          get fixing() {
            return e(De);
          },
          onfix: Qn,
          caption: Fs,
          get onsameday() {
            return e(Ae);
          },
          get back() {
            return e(xa);
          },
          get forward() {
            return e(tr);
          },
          onstep: Hn,
          get onreveal() {
            return e(ct);
          },
          get ontakeout() {
            return e($e);
          },
          get seeingOut() {
            return e(ar);
          },
          onclose: Sa
        });
      }
    };
    G(b, (M) => {
      e(W) && M(A);
    });
  }
  var C = h(b, 2);
  {
    var H = (M) => {
      {
        let $ = /* @__PURE__ */ U(() => Fo(e(Re)));
        Gl(M, {
          get x() {
            return e(Re).x;
          },
          get y() {
            return e(Re).y;
          },
          get items() {
            return e($);
          },
          onclose: Do
        });
      }
    };
    G(C, (M) => {
      e(Re) && M(H);
    });
  }
  var X = h(C, 2);
  let he;
  var we = f(X);
  {
    var He = (M) => {
      {
        let $ = /* @__PURE__ */ U(() => e(R)?.text), Ae = /* @__PURE__ */ U(() => e(R)?.retries.size ? { label: "Try again", run: re } : null);
        pc(M, {
          error: !0,
          get text() {
            return e($);
          },
          get action() {
            return e(Ae);
          },
          onclose: () => w(R, null)
        });
      }
    };
    G(we, (M) => {
      e(R) && M(He);
    });
  }
  var it = h(we, 2);
  {
    var at = (M) => {
      var $ = On(), Ae = Je($);
      Ms(Ae, () => e(N), (ct) => {
        {
          let $e = /* @__PURE__ */ U(() => e(N)?.text), Et = /* @__PURE__ */ U(() => e(N)?.undo ? { label: "Undo", run: e(N).undo } : null);
          pc(ct, {
            get text() {
              return e($e);
            },
            get action() {
              return e(Et);
            },
            onclose: () => w(N, null)
          });
        }
      }), y(M, $);
    };
    G(it, (M) => {
      e(N) && M(at);
    });
  }
  j(() => {
    rs = Ze(Mr, 1, "shell", null, rs, { bare: e(o) === "grid" }), he = Ze(X, 1, "status", null, he, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(W) || e(We) && !e(ae))
    });
  }), y(n, kr), zt();
}
Dt(["click"]);
const $s = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function mc(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function Nb(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function bc({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function Ib(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const Db = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, _c = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var Fb = /* @__PURE__ */ T('<span class="svelte-g686va"> </span>'), jb = /* @__PURE__ */ T('<button class="svelte-g686va"> <!></button>'), Bb = /* @__PURE__ */ T('<button class="svelte-g686va">Select</button>'), Hb = /* @__PURE__ */ T('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), qb = /* @__PURE__ */ T('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), Yb = /* @__PURE__ */ T('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), Ub = /* @__PURE__ */ T('<p class="failed svelte-g686va" role="alert"> </p>'), Wb = /* @__PURE__ */ T('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), Kb = /* @__PURE__ */ T('<span class="told svelte-g686va">Hidden from Claude</span>'), Gb = /* @__PURE__ */ T('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), Vb = /* @__PURE__ */ T('<span class="none svelte-g686va"> </span>'), Xb = /* @__PURE__ */ T('<span class="badge svelte-g686va"> </span>'), Zb = /* @__PURE__ */ T("<button><!> <!></button>"), Jb = /* @__PURE__ */ T('<p class="svelte-g686va">Loading…</p>'), Qb = /* @__PURE__ */ T('<p class="svelte-g686va"> </p>'), $b = /* @__PURE__ */ T('<strong class="svelte-g686va"> </strong>'), e_ = /* @__PURE__ */ T('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), t_ = /* @__PURE__ */ T('<div class="foot svelte-g686va" role="status"><!></div>'), n_ = /* @__PURE__ */ T('<img class="large svelte-g686va" alt=""/>'), a_ = /* @__PURE__ */ T('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function r_(n, t) {
  Pt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ ee((() => {
    const de = new URLSearchParams(location.search).get("list");
    return $s.find((ce) => ce.list === de) ?? $s[0];
  })()), o = /* @__PURE__ */ ee([]), l = /* @__PURE__ */ ee(null), i = /* @__PURE__ */ ee(null), c = /* @__PURE__ */ ee(!1), u = /* @__PURE__ */ ee(""), d = null, p = /* @__PURE__ */ ee(null), v = 0, g = /* @__PURE__ */ ee(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, m = /* @__PURE__ */ ee(!1), _ = /* @__PURE__ */ ee(!1), x = /* @__PURE__ */ ee([]), E = /* @__PURE__ */ ee(""), z = /* @__PURE__ */ ee(
    null
    // `{x, y, s}`
  );
  const O = /* @__PURE__ */ U(() => e(_) || e(s).list === "rules");
  async function L(de = !1) {
    if (de && (e(c) || !e(l))) return;
    const ce = de ? v : ++v;
    w(c, !0), w(u, "");
    try {
      const xe = await Ut.out({ list: e(s).list, ...de ? e(l) : {} });
      if (ce !== v) return;
      w(o, de ? [...e(o), ...xe.photos] : xe.photos), w(l, xe.next), xe.counts && w(i, xe.counts);
    } catch (xe) {
      ce === v && w(u, xe.message, !0);
    } finally {
      ce === v && w(c, !1);
    }
  }
  function R(de) {
    history.replaceState(null, "", de === $s[0] ? "/out" : `/out?list=${de.list}`), w(s, de), w(o, []), w(l, null), d = null, w(x, []), q(), scrollTo(0, 0), L();
  }
  async function P(de, ce) {
    q();
    const xe = de.shiftKey ? d : null;
    if (e(O)) {
      w(x, Nb(e(x), mc(e(o), ce, xe))), d = ce;
      return;
    }
    const Se = xe === null ? !e(o)[ce].hidden : e(o)[xe].hidden, ut = mc(e(o), ce, xe);
    d = ce;
    try {
      const bt = await Ut.hide(ut, Se);
      w(o, Ib(e(o), bt.photos, bt.hidden)), w(i, { ...e(i), marked: bt.marked }), w(u, "");
    } catch (bt) {
      w(u, bt.message, !0);
    }
  }
  async function N(de) {
    try {
      await navigator.clipboard.writeText(de.join(`
`)), w(E, de.length === 1 ? "ID copied" : `${mt(de.length)} IDs copied`, !0), setTimeout(() => w(E, ""), 2e3);
    } catch (ce) {
      w(u, ce.message, !0);
    }
  }
  function I(de) {
    w(_, de, !0), w(x, []), d = null;
  }
  function S() {
    w(m, !1), q();
  }
  function D(de, ce) {
    if (de.pointerType !== "mouse" || ce.hidden && !e(m) || !ce.th) return;
    const xe = de.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const Se = xe.right + 540 < document.documentElement.clientWidth;
        w(g, {
          src: bc(ce, { large: !0, show: e(m) }),
          x: Se ? xe.right + 10 : Math.max(10, xe.left - 530),
          y: Math.max(10, Math.min(xe.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function q() {
    clearTimeout(k), w(g, null);
  }
  bn(() => (document.title = "Triaged out", L(), q)), It(() => {
    if (e(o), !e(p) || !e(l)) return;
    const de = new IntersectionObserver(([ce]) => ce.isIntersecting && L(!0), { rootMargin: "1200px" });
    return de.observe(e(p)), () => de.disconnect();
  });
  var K = a_();
  Tt("scroll", en, q), Tt("blur", en, S), Tt("visibilitychange", Wc, () => document.hidden && S());
  var F = Je(K);
  Lo(F, { title: "Triaged out" });
  var le = h(F, 2), ve = f(le), ge = f(ve);
  wt(ge, 17, () => $s, (de) => de.list, (de, ce) => {
    var xe = jb(), Se = f(xe), ut = h(Se);
    {
      var bt = (Lt) => {
        var Q = Fb(), re = f(Q);
        j((Te) => B(re, Te), [() => mt(e(i)[e(ce).list])]), y(Lt, Q);
      };
      G(ut, (Lt) => {
        e(i) && Lt(bt);
      });
    }
    j(() => {
      ue(xe, "aria-pressed", e(ce) === e(s)), B(Se, e(ce).title);
    }), V("click", xe, () => R(e(ce))), y(de, xe);
  });
  var oe = h(ge, 2), _e = f(oe);
  {
    var W = (de) => {
      var ce = Bb();
      j(() => ue(ce, "aria-pressed", e(_))), V("click", ce, () => I(!e(_))), y(de, ce);
    };
    G(_e, (de) => {
      e(s).list !== "rules" && de(W);
    });
  }
  var se = h(_e, 2), ae = f(se), J = h(ve, 2), ke = f(J), Oe = h(ke);
  {
    var ye = (de) => {
      var ce = $t();
      j((xe) => B(ce, `Another ${xe ?? ""} have no preview to show.`), [() => mt(e(i).no_preview)]), y(de, ce);
    };
    G(Oe, (de) => {
      e(s).list === "rules" && e(i)?.no_preview && de(ye);
    });
  }
  var Ee = h(J, 2);
  {
    var Re = (de) => {
      var ce = Hb();
      y(de, ce);
    }, We = (de) => {
      var ce = qb();
      y(de, ce);
    };
    G(Ee, (de) => {
      e(O) ? de(Re) : e(s).list === "picked" && de(We, 1);
    });
  }
  var be = h(Ee, 2);
  {
    var Pe = (de) => {
      var ce = Yb();
      y(de, ce);
    };
    G(be, (de) => {
      e(m) && de(Pe);
    });
  }
  var Z = h(be, 2);
  {
    var ie = (de) => {
      var ce = Ub(), xe = f(ce);
      j(() => B(xe, `That did not work: ${e(u) ?? ""}`)), y(de, ce);
    };
    G(Z, (de) => {
      e(u) && de(ie);
    });
  }
  var qe = h(Z, 2);
  wt(qe, 23, () => e(o), (de) => de.s, (de, ce, xe) => {
    var Se = Zb();
    let ut, bt;
    var Lt = f(Se);
    {
      var Q = (Ie) => {
        var Y = Wb(), pe = h(f(Y), 2);
        {
          var Le = (Ye) => {
            var Xe = $t("Hidden from Claude");
            y(Ye, Xe);
          };
          G(pe, (Ye) => {
            e(s).list !== "rules" && Ye(Le);
          });
        }
        y(Ie, Y);
      }, re = (Ie) => {
        var Y = Gb(), pe = Je(Y), Le = h(pe, 2);
        {
          var Ye = (Xe) => {
            var te = Kb();
            y(Xe, te);
          };
          G(Le, (Xe) => {
            e(ce).hidden && e(s).list !== "rules" && Xe(Ye);
          });
        }
        j((Xe) => ue(pe, "src", Xe), [() => bc(e(ce), { show: e(m) })]), y(Ie, Y);
      }, Te = (Ie) => {
        var Y = Vb(), pe = f(Y);
        j(() => B(pe, e(ce).name ?? "No preview")), y(Ie, Y);
      };
      G(Lt, (Ie) => {
        e(ce).hidden && !e(m) ? Ie(Q) : e(ce).th ? Ie(re, 1) : Ie(Te, -1);
      });
    }
    var ze = h(Lt, 2);
    {
      var nt = (Ie) => {
        var Y = Xb(), pe = f(Y);
        j((Le) => B(pe, Le), [() => _c(e(ce))]), y(Ie, Y);
      }, vt = /* @__PURE__ */ U(() => _c(e(ce)));
      G(ze, (Ie) => {
        e(vt) && Ie(nt);
      });
    }
    j(
      (Ie, Y, pe) => {
        ut = Ze(Se, 1, "photo svelte-g686va", null, ut, Ie), ue(Se, "aria-pressed", Y), ue(Se, "aria-label", `${e(ce).name ?? "Unnamed" ?? ""}${e(ce).hidden ? ", hidden from Claude" : ""}`), ue(Se, "title", e(ce).name), bt = qt(Se, "", bt, pe);
      },
      [
        () => ({
          hidden: e(ce).hidden,
          selected: e(x).includes(e(ce).s)
        }),
        () => e(O) ? e(x).includes(e(ce).s) : e(ce).hidden,
        () => ({
          "--shape": Db(e(ce)),
          "background-image": e(ce).hidden && !e(m) && e(ce).th ? `url(${Vl(e(ce).th)})` : null
        })
      ]
    ), V("click", Se, (Ie) => P(Ie, e(xe))), Tt("pointerenter", Se, (Ie) => D(Ie, e(ce))), Tt("pointerleave", Se, q), V("contextmenu", Se, (Ie) => {
      Ie.preventDefault(), q(), w(z, { x: Ie.clientX, y: Ie.clientY, s: e(ce).s });
    }), y(de, Se);
  });
  var Ve = h(qe, 2);
  {
    var Ge = (de) => {
      var ce = Jb();
      y(de, ce);
    }, je = (de) => {
      var ce = Qb(), xe = f(ce);
      j(() => B(xe, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), y(de, ce);
    };
    G(Ve, (de) => {
      e(c) ? de(Ge) : !e(o).length && !e(u) && de(je, 1);
    });
  }
  var ot = h(Ve, 2);
  Mn(ot, (de) => w(p, de), () => e(p));
  var et = h(le, 2);
  {
    var tt = (de) => {
      var ce = On(), xe = Je(ce);
      Ms(xe, () => e(z), (Se) => {
        {
          let ut = /* @__PURE__ */ U(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((bt) => () => N([bt]))(e(z).s)
            }
          ]);
          Gl(Se, {
            get x() {
              return e(z).x;
            },
            get y() {
              return e(z).y;
            },
            get items() {
              return e(ut);
            },
            onclose: () => w(z, null)
          });
        }
      }), y(de, ce);
    };
    G(et, (de) => {
      e(z) && de(tt);
    });
  }
  var ft = h(et, 2);
  {
    var xt = (de) => {
      var ce = t_(), xe = f(ce);
      {
        var Se = (bt) => {
          var Lt = $b(), Q = f(Lt);
          j(() => B(Q, e(E))), y(bt, Lt);
        }, ut = (bt) => {
          var Lt = e_(), Q = Je(Lt), re = f(Q), Te = h(Q, 2), ze = f(Te), nt = h(Te, 2);
          j(
            (vt) => {
              B(re, `${vt ?? ""} selected`), B(ze, `Copy ${e(x).length === 1 ? "ID" : "IDs"}`);
            },
            [() => mt(e(x).length)]
          ), V("click", Te, () => N(e(x))), V("click", nt, () => w(x, [])), y(bt, Lt);
        };
        G(xe, (bt) => {
          e(E) ? bt(Se) : bt(ut, -1);
        });
      }
      y(de, ce);
    };
    G(ft, (de) => {
      (e(x).length || e(E)) && de(xt);
    });
  }
  var Ne = h(ft, 2);
  {
    var Ke = (de) => {
      var ce = n_();
      let xe;
      j(() => {
        ue(ce, "src", e(g).src), xe = qt(ce, "", xe, {
          left: `${e(g).x ?? ""}px`,
          top: `${e(g).y ?? ""}px`
        });
      }), y(de, ce);
    };
    G(Ne, (de) => {
      e(g) && de(Ke);
    });
  }
  j(() => {
    ue(se, "aria-pressed", e(m)), B(ae, e(m) ? "Blur hidden photos" : "Show hidden photos"), B(ke, `${e(s).about ?? ""} `);
  }), V("click", se, () => e(m) ? S() : w(m, !0)), y(n, K), zt();
}
Dt(["click", "contextmenu"]);
var s_ = /* @__PURE__ */ T('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), o_ = /* @__PURE__ */ T('<img class="whole svelte-1v0n1ex" alt=""/>'), l_ = /* @__PURE__ */ T('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Uu(n, t) {
  Pt(t, !0);
  let a = ne(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = ne(t, "onpress", 3, () => {
  }), s = ne(t, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ ee(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(k, m) {
    if (k.pointerType !== "mouse") return;
    const _ = k.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const x = _.right + 340 < document.documentElement.clientWidth;
        w(
          l,
          {
            s: m.s,
            x: x ? _.right + 10 : _.left - 330,
            y: Math.max(10, Math.min(_.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      o
    );
  }
  function u() {
    clearTimeout(i), w(l, null);
  }
  It(() => () => clearTimeout(i));
  var d = l_();
  Tt("scroll", en, u);
  var p = Je(d);
  wt(p, 23, () => t.faces, (k) => k.id, (k, m, _) => {
    var x = s_();
    let E;
    var z = f(x);
    j(
      (O, L, R) => {
        ue(x, "aria-pressed", O), ue(x, "aria-label", `Face ${e(_) + 1}${L ?? ""}`), E = Ze(x, 1, "svelte-1v0n1ex", null, E, R), ue(z, "src", `/f/${e(m).id ?? ""}`);
      },
      [
        () => a().has(e(m).id),
        () => a().has(e(m).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(m).id) })
      ]
    ), V("click", x, () => r()(e(m))), Tt("pointerenter", x, (O) => c(O, e(m))), Tt("pointerleave", x, u), y(k, x);
  });
  var v = h(p, 2);
  {
    var g = (k) => {
      var m = o_();
      let _;
      j(
        (x) => {
          ue(m, "src", x), _ = qt(m, "", _, {
            left: `${e(l).x ?? ""}px`,
            top: `${e(l).y ?? ""}px`
          });
        },
        [() => Ir(e(l).s)]
      ), y(k, m);
    };
    G(v, (k) => {
      e(l) && k(g);
    });
  }
  y(n, d), zt();
}
Dt(["click"]);
const wc = 40;
function i_(n) {
  return {
    likely: n.filter((t) => t.friend),
    others: n.filter((t) => !t.friend)
  };
}
const Za = (n) => n.trim().split(/\s+/).join(" ");
function c_(n, t, a, r) {
  return r.size ? { action: "name", name: Za(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Za(n), grp: t.grp };
}
const u_ = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "The face does not show. They look like this person did within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function d_(n) {
  return u_.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function Wu(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var f_ = /* @__PURE__ */ T('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), v_ = /* @__PURE__ */ T('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), h_ = /* @__PURE__ */ T('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input placeholder="Who is this?" list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg">Not someone I know</button></div> <!></article>');
function g_(n, t) {
  Pt(t, !0);
  let a = ne(t, "busy", 3, !1), r = /* @__PURE__ */ ee(""), s = /* @__PURE__ */ ee(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ ee(Nt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      w(s, null), w(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      w(s, (await Ut.faces({ grp: t.group.grp })).faces, !0);
    } catch (L) {
      t.onfail(L);
    }
  }
  function i(L) {
    L.preventDefault(), Za(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(c_(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = h_(), u = f(c);
  wt(u, 20, () => t.group.faces.slice(0, 8), (L) => L, (L, R) => {
    var P = f_();
    j(() => ue(P, "src", `/f/${R ?? ""}`)), y(L, P);
  });
  var d = h(u, 2), p = f(d), v = h(p, 2), g = h(d, 2), k = f(g), m = f(k), _ = h(k, 2), x = f(_), E = h(_, 2), z = h(g, 2);
  {
    var O = (L) => {
      var R = v_(), P = f(R), N = f(P), I = h(P, 2);
      Uu(I, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (S) => w(o, Wu(e(o), S.id), !0)
      }), j((S) => B(N, S), [
        () => e(o).size ? `${mt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), y(L, R);
    };
    G(z, (L) => {
      e(s) && L(O);
    });
  }
  j(
    (L, R) => {
      ue(p, "aria-label", `Name of this person, in ${t.group.photos ?? ""} photos`), v.disabled = L, B(m, `${R ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ue(_, "aria-expanded", e(s) !== null), B(x, e(s) ? "Hide faces" : "See all faces"), E.disabled = a();
    },
    [
      () => a() || !Za(e(r)),
      () => mt(t.group.photos)
    ]
  ), Tt("submit", d, i), Es(p, () => e(r), (L) => w(r, L)), V("click", _, l), V("click", E, () => t.onanswer({ action: "nobody", grp: t.group.grp })), y(n, c), zt();
}
Dt(["click"]);
var p_ = /* @__PURE__ */ T('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), m_ = /* @__PURE__ */ T('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), b_ = /* @__PURE__ */ T('<p class="svelte-16n09hc">Loading…</p>'), __ = /* @__PURE__ */ T('<p class="svelte-16n09hc"> </p>'), w_ = /* @__PURE__ */ T('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), y_ = /* @__PURE__ */ T('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), x_ = /* @__PURE__ */ T("<button> </button>"), k_ = /* @__PURE__ */ T('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), S_ = /* @__PURE__ */ T('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), M_ = /* @__PURE__ */ T('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function E_(n, t) {
  Pt(t, !0);
  let a = ne(t, "busy", 3, !1), r = /* @__PURE__ */ ee(null), s = /* @__PURE__ */ ee(Nt(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ ee(""), l = /* @__PURE__ */ ee(""), i = /* @__PURE__ */ ee(!1);
  It(() => {
    t.version;
    const S = t.person.id;
    let D = !0;
    return Ut.faces({ person: S }).then(
      (q) => {
        if (!D) return;
        w(r, q.faces);
        const K = new Set(e(r).map((F) => F.id));
        w(s, new Set([...e(s)].filter((F) => K.has(F))), !0);
      },
      (q) => D && t.onfail(q)
    ), () => D = !1;
  });
  const c = /* @__PURE__ */ U(() => d_(e(r) ?? [])), u = (S) => w(s, Wu(e(s), S.id), !0);
  async function d(S) {
    await t.onanswer(S) && (w(s, /* @__PURE__ */ new Set(), !0), w(o, ""));
  }
  async function p(S) {
    S.preventDefault();
    const D = Za(e(l));
    if (!D || D === t.person.name) return w(i, !1);
    const q = t.people.find((K) => K.id !== t.person.id && K.name.toLowerCase() === D.toLowerCase());
    q && !confirm(`${q.name} is already here. Make ${t.person.name} and ${q.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: D }) && w(i, !1);
  }
  function v() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const g = (S) => t.onanswer({ action: "yes", person: t.person.id, faces: S });
  var k = M_(), m = Je(k), _ = f(m);
  {
    var x = (S) => {
      var D = p_(), q = f(D);
      Cl(q);
      var K = h(q, 2), F = h(K, 2);
      j(() => K.disabled = a()), Tt("submit", D, p), Es(q, () => e(l), (le) => w(l, le)), V("click", F, () => w(i, !1)), y(S, D);
    }, E = (S) => {
      var D = m_(), q = Je(D), K = f(q), F = h(q, 2), le = f(F), ve = h(F, 2), ge = h(ve, 2);
      j(
        (oe) => {
          B(K, t.person.name), B(le, `See ${oe ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), ge.disabled = a();
        },
        [() => mt(t.person.photos)]
      ), V("click", F, () => location.assign(`/?person=${t.person.id}`)), V("click", ve, () => (w(l, t.person.name, !0), w(i, !0))), V("click", ge, v), y(S, D);
    };
    G(_, (S) => {
      e(i) ? S(x) : S(E, -1);
    });
  }
  var z = h(m, 2);
  {
    var O = (S) => {
      var D = b_();
      y(S, D);
    }, L = (S) => {
      var D = __(), q = f(D);
      j(() => B(q, `No faces are ${t.person.name ?? ""}’s any more.`)), y(S, D);
    }, R = (S) => {
      var D = y_(), q = Je(D);
      wt(q, 21, () => e(c), (le) => le.level, (le, ve) => {
        var ge = w_(), oe = f(ge), _e = h(oe), W = f(_e);
        j(
          (se) => {
            B(oe, `${e(ve).title ?? ""} `), B(W, se);
          },
          [() => mt(e(ve).faces.length)]
        ), V("click", ge, () => document.getElementById(e(ve).level)?.scrollIntoView({ behavior: "smooth" })), y(le, ge);
      });
      var K = h(q, 2), F = f(K);
      j(() => B(F, `Press the ones that are not ${t.person.name ?? ""}.`)), y(S, D);
    };
    G(z, (S) => {
      e(r) === null ? S(O) : e(c).length ? S(R, -1) : S(L, 1);
    });
  }
  var P = h(z, 2);
  wt(P, 17, () => e(c), (S) => S.level, (S, D) => {
    const q = /* @__PURE__ */ U(() => e(D).faces.filter((ae) => !e(s).has(ae.id)).map((ae) => ae.id));
    var K = k_(), F = f(K), le = f(F), ve = f(le), ge = h(le, 2);
    {
      var oe = (ae) => {
        var J = x_(), ke = f(J);
        j(() => {
          J.disabled = a() || !e(q).length, B(ke, e(q).length < e(D).faces.length ? "The unmarked ones are right" : "These are all right");
        }), V("click", J, () => g(e(q))), y(ae, J);
      };
      G(ge, (ae) => {
        e(D).level !== "said" && ae(oe);
      });
    }
    var _e = h(F, 2), W = f(_e), se = h(_e, 2);
    Uu(se, {
      get faces() {
        return e(D).faces;
      },
      get marked() {
        return e(s);
      },
      word: "not them",
      onpress: u
    }), j(() => {
      ue(K, "id", e(D).level), B(ve, e(D).title), B(W, e(D).about);
    }), y(S, K);
  });
  var N = h(P, 2);
  {
    var I = (S) => {
      var D = S_(), q = f(D), K = f(q), F = h(q, 2), le = f(F), ve = h(F, 2), ge = h(ve, 2), oe = h(ge, 2);
      j(
        (_e, W) => {
          B(K, _e), F.disabled = a(), B(le, `Not ${t.person.name ?? ""}`), ge.disabled = W;
        },
        [
          () => mt(e(s).size),
          () => a() || !Za(e(o))
        ]
      ), Tt("submit", D, (_e) => {
        _e.preventDefault(), Za(e(o)) && d({
          action: "name",
          name: Za(e(o)),
          faces: [...e(s)]
        });
      }), V("click", F, () => d({
        action: "not",
        person: t.person.id,
        faces: [...e(s)]
      })), Es(ve, () => e(o), (_e) => w(o, _e)), V("click", oe, () => w(s, /* @__PURE__ */ new Set(), !0)), y(S, D);
    };
    G(N, (S) => {
      e(s).size && S(I);
    });
  }
  y(n, k), zt();
}
Dt(["click"]);
var T_ = /* @__PURE__ */ T("<option></option>"), A_ = /* @__PURE__ */ T('<p class="failed svelte-1rro77u" role="alert"> </p>'), R_ = /* @__PURE__ */ T('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), P_ = /* @__PURE__ */ T('<p class="svelte-1rro77u">Loading…</p>'), z_ = /* @__PURE__ */ T('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), C_ = /* @__PURE__ */ T('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), O_ = /* @__PURE__ */ T('<img alt="" draggable="false" class="svelte-1rro77u"/>'), L_ = /* @__PURE__ */ T('<span class="blank svelte-1rro77u"></span>'), N_ = /* @__PURE__ */ T('<span class="unsure svelte-1rro77u"> </span>'), I_ = /* @__PURE__ */ T('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), D_ = /* @__PURE__ */ T('<section class="named svelte-1rro77u" aria-label="Named"></section>'), F_ = /* @__PURE__ */ T("<button>Show more</button>"), j_ = /* @__PURE__ */ T("<button> </button>"), B_ = /* @__PURE__ */ T('<!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), H_ = /* @__PURE__ */ T('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function q_(n, t) {
  Pt(t, !0);
  let a = /* @__PURE__ */ ee(null), r = /* @__PURE__ */ ee(""), s = /* @__PURE__ */ ee(!1), o = /* @__PURE__ */ ee(0), l = /* @__PURE__ */ ee(Nt(Number(new URLSearchParams(location.search).get("who")) || null)), i = /* @__PURE__ */ ee(Nt(wc)), c = /* @__PURE__ */ ee(!1);
  const u = /* @__PURE__ */ U(() => e(a)?.people.find((F) => F.id === e(l)) ?? null), d = /* @__PURE__ */ U(() => i_(e(a)?.groups ?? [])), p = /* @__PURE__ */ U(() => e(c) ? [...e(d).likely, ...e(d).others] : e(d).likely), v = (F) => w(r, F.message, !0);
  let g = 0;
  async function k() {
    clearTimeout(g);
    try {
      w(a, await Ut.people()), Yc(o);
    } catch (F) {
      v(F);
    }
    e(a)?.matching && (g = setTimeout(k, 1200));
  }
  async function m(F) {
    if (e(s)) return !1;
    w(s, !0), w(r, "");
    try {
      const { person: le } = await Ut.name(F);
      return await k(), F.action === "rename" && _(le, !0), !0;
    } catch (le) {
      return v(le), !1;
    } finally {
      w(s, !1);
    }
  }
  function _(F, le = !1) {
    const ve = F ? `/people?who=${F}` : "/people";
    le ? history.replaceState(null, "", ve) : history.pushState(null, "", ve), w(l, F, !0), scrollTo(0, 0);
  }
  bn(() => (k(), () => clearTimeout(g))), It(() => {
    document.title = e(u) ? `${e(u).name} · People` : "People";
  });
  var x = H_();
  Tt("popstate", en, () => w(l, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var E = Je(x);
  Lo(E, { title: "People" });
  var z = h(E, 2);
  wt(z, 21, () => e(a)?.people ?? [], (F) => F.id, (F, le) => {
    var ve = T_(), ge = {};
    j(() => {
      ge !== (ge = e(le).name) && (ve.value = (ve.__value = e(le).name) ?? "");
    }), y(F, ve);
  });
  var O = h(z, 2), L = f(O);
  {
    var R = (F) => {
      var le = A_(), ve = f(le);
      j(() => B(ve, `That did not work: ${e(r) ?? ""}`)), y(F, le);
    };
    G(L, (F) => {
      e(r) && F(R);
    });
  }
  var P = h(L, 2);
  {
    var N = (F) => {
      var le = R_();
      y(F, le);
    };
    G(P, (F) => {
      e(a)?.failed && F(N);
    });
  }
  var I = h(P, 2);
  {
    var S = (F) => {
      var le = On(), ve = Je(le);
      {
        var ge = (oe) => {
          var _e = P_();
          y(oe, _e);
        };
        G(ve, (oe) => {
          e(r) || oe(ge);
        });
      }
      y(F, le);
    }, D = (F) => {
      var le = z_();
      y(F, le);
    }, q = (F) => {
      var le = C_(), ve = Je(le), ge = h(ve, 2);
      Ms(ge, () => e(u).id, (oe) => {
        E_(oe, {
          get person() {
            return e(u);
          },
          get people() {
            return e(a).people;
          },
          get version() {
            return e(o);
          },
          get busy() {
            return e(s);
          },
          onanswer: m,
          onfail: v
        });
      }), V("click", ve, () => _(null)), y(F, le);
    }, K = (F) => {
      var le = B_(), ve = Je(le);
      {
        var ge = (Z) => {
          var ie = D_();
          wt(ie, 21, () => e(a).people, (qe) => qe.id, (qe, Ve) => {
            var Ge = I_(), je = f(Ge);
            {
              var ot = (ce) => {
                var xe = O_();
                j(() => ue(xe, "src", `/f/${e(Ve).face ?? ""}`)), y(ce, xe);
              }, et = (ce) => {
                var xe = L_();
                y(ce, xe);
              };
              G(je, (ce) => {
                e(Ve).face ? ce(ot) : ce(et, -1);
              });
            }
            var tt = h(je, 2), ft = f(tt), xt = h(tt, 2), Ne = f(xt), Ke = h(xt, 2);
            {
              var de = (ce) => {
                var xe = N_(), Se = f(xe);
                j((ut) => B(Se, `${ut ?? ""} to check`), [() => mt(e(Ve).unsure)]), y(ce, xe);
              };
              G(Ke, (ce) => {
                e(Ve).unsure && ce(de);
              });
            }
            j(
              (ce) => {
                B(ft, e(Ve).name), B(Ne, `${ce ?? ""} ${e(Ve).photos === 1 ? "photo" : "photos"}`);
              },
              [() => mt(e(Ve).photos)]
            ), V("click", Ge, () => _(e(Ve).id)), y(qe, Ge);
          }), y(Z, ie);
        };
        G(ve, (Z) => {
          e(a).people.length && Z(ge);
        });
      }
      var oe = h(ve, 2), _e = f(oe), W = f(_e), se = h(_e, 2), ae = f(se);
      {
        var J = (Z) => {
          var ie = $t("Finding more photos of the people you named…");
          y(Z, ie);
        }, ke = (Z) => {
          var ie = $t();
          j((qe) => B(ie, `${qe ?? ""} ${e(d).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => mt(e(d).likely.length)]), y(Z, ie);
        }, Oe = (Z) => {
          var ie = $t("Everybody you seem to know has a name.");
          y(Z, ie);
        };
        G(ae, (Z) => {
          e(a).matching ? Z(J) : e(d).likely.length ? Z(ke, 1) : Z(Oe, -1);
        });
      }
      var ye = h(se, 2);
      wt(ye, 17, () => e(p).slice(0, e(i)), (Z) => Z.grp, (Z, ie) => {
        g_(Z, {
          get group() {
            return e(ie);
          },
          get busy() {
            return e(s);
          },
          onanswer: m,
          onfail: v
        });
      });
      var Ee = h(ye, 2), Re = f(Ee);
      {
        var We = (Z) => {
          var ie = F_();
          V("click", ie, () => w(i, e(i) + wc)), y(Z, ie);
        };
        G(Re, (Z) => {
          e(p).length > e(i) && Z(We);
        });
      }
      var be = h(Re, 2);
      {
        var Pe = (Z) => {
          var ie = j_(), qe = f(ie);
          j((Ve) => B(qe, `Include ${Ve ?? ""} who look like strangers`), [() => mt(e(d).others.length)]), V("click", ie, () => w(c, !0)), y(Z, ie);
        };
        G(be, (Z) => {
          e(d).others.length && !e(c) && Z(Pe);
        });
      }
      j(() => B(W, e(a).people.length ? "Who else is here" : "Who is here")), y(F, le);
    };
    G(I, (F) => {
      e(a) === null ? F(S) : e(a).ready ? e(u) ? F(q, 2) : F(K, -1) : F(D, 1);
    });
  }
  y(n, x), zt();
}
Dt(["click"]);
Gv();
Ul();
const Y_ = { "/add": Wh, "/people": q_, "/out": r_ };
mf(Y_[location.pathname] ?? Lb, { target: document.getElementById("app") });
