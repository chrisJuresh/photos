var Eo = Array.isArray, Vu = Array.prototype.indexOf, io = Array.prototype.includes, To = Array.from, Xu = Object.defineProperty, Fr = Object.getOwnPropertyDescriptor, Zu = Object.getOwnPropertyDescriptors, xc = Object.prototype, Ju = Array.prototype, Rl = Object.getPrototypeOf, ri = Object.isExtensible;
function Qu(n) {
  return typeof n == "function";
}
const jt = () => {
};
function $u(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function kc() {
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
const xn = 2, Yr = 4, Ao = 8, Sc = 1 << 24, Gn = 16, Xn = 32, ja = 64, ll = 128, Vn = 512, pn = 1024, mn = 2048, sa = 4096, Rn = 8192, jn = 16384, wr = 32768, il = 1 << 25, Ba = 65536, co = 1 << 17, ed = 1 << 18, Zr = 1 << 19, td = 1 << 20, _a = 1 << 25, _r = 65536, uo = 1 << 21, jr = 1 << 22, Ja = 1 << 23, hr = Symbol("$state"), nd = Symbol("legacy props"), ad = Symbol(""), Mc = Symbol("attributes"), cl = Symbol("class"), ul = Symbol("style"), dl = Symbol("text"), eo = Symbol("form reset"), Rs = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), rd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Ec(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function sd() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function od(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function ld(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function id() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function cd(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function ud() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function dd(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function fd() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function vd() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function hd() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function gd() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const pd = 1, md = 2, Tc = 4, _d = 8, bd = 16, wd = 1, yd = 4, xd = 8, kd = 16, Sd = 1, Md = 2, Ed = 4, Ac = 1, Td = 2, hn = Symbol("uninitialized"), Ad = "http://www.w3.org/1999/xhtml";
function Rd() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Pd() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function zd() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Rc(n) {
  return n === this.v;
}
function Cd(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function Pc(n) {
  return !Cd(n, this.v);
}
const Od = [];
function si(n, t = !1, a = !1) {
  return to(n, /* @__PURE__ */ new Map(), "", Od, null, a);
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
    if (Rl(n) === xc) {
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
function zt(n, t = !1, a) {
  Sn = {
    p: Sn,
    i: !1,
    c: null,
    e: null,
    s: n,
    x: null,
    r: (
      /** @type {Effect} */
      Lt
    ),
    l: null
  };
}
function Ct(n) {
  var t = (
    /** @type {ComponentContext} */
    Sn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      Jc(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Sn = t.p, n ?? /** @type {T} */
  {};
}
function zc() {
  return !0;
}
let dr = [];
function Cc() {
  var n = dr;
  dr = [], $u(n);
}
function na(n) {
  if (dr.length === 0 && !ws) {
    var t = dr;
    queueMicrotask(() => {
      t === dr && Cc();
    });
  }
  dr.push(n);
}
function Ld() {
  for (; dr.length > 0; )
    Cc();
}
function Oc(n) {
  var t = Lt;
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
const Nd = -7169;
function rn(n, t) {
  n.f = n.f & Nd | t;
}
function zl(n) {
  (n.f & Vn) !== 0 || n.deps === null ? rn(n, pn) : rn(n, sa);
}
function Lc(n) {
  if (n !== null)
    for (const t of n)
      (t.f & xn) === 0 || (t.f & _r) === 0 || (t.f ^= _r, Lc(
        /** @type {Derived} */
        t.deps
      ));
}
function Nc(n, t, a) {
  (n.f & mn) !== 0 ? t.add(n) : (n.f & sa) !== 0 && a.add(n), Lc(n.deps), rn(n, pn);
}
let Ks = !1;
function Id(n) {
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
function Dd() {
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
function Fd(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  Cs(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function ya(n) {
  var t = Ft, a = Lt;
  Zn(null), wa(null);
  try {
    return n();
  } finally {
    Zn(t), wa(a);
  }
}
function jd(n, t, a, r = a) {
  n.addEventListener(t, () => ya(a));
  const s = (
    /** @type {any} */
    n[eo]
  );
  s ? n[eo] = () => {
    s(), r(!0);
  } : n[eo] = () => r(!0), Dd();
}
function Ic(n) {
  let t = 0, a = br(0), r;
  return () => {
    Il() && (e(a), Ro(() => (t === 0 && (r = ln(() => n(() => ys(a)))), t += 1, () => {
      na(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, ys(a));
      });
    })));
  };
}
var Bd = Ba | Zr;
function Hd(n, t, a, r) {
  new qd(n, t, a, r);
}
class qd {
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
  #_ = Ic(() => (this.#d = br(this.#g), () => {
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
        Lt
      );
      l.b = this, l.f |= ll, r(o);
    }, this.parent = /** @type {Effect} */
    Lt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Qr(() => {
      this.#v();
    }, Bd);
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
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#b(t);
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
  #b(t) {
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        zd();
        return;
      }
      a = !0, r && gd(), this.#i !== null && pr(this.#i, () => {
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
        Ot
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
          Ot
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
    Nc(t, this.#f, this.#p);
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
    var a = Lt, r = Ft, s = Sn;
    wa(this.#r), Zn(this.#r), Ur(this.#r.ctx);
    try {
      return Qa.ensure(), t();
    } catch (o) {
      return Oc(o), null;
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
    return this.#_(), e(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    Ot?.is_fork ? (this.#o && Ot.skip_effect(this.#o), this.#a && Ot.skip_effect(this.#a), this.#i && Ot.skip_effect(this.#i), Ot.oncommit(() => {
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
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), a && (this.#i = this.#h(() => {
        try {
          return Wn(() => {
            var i = (
              /** @type {Effect} */
              Lt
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
function Yd(n, t, a, r) {
  const s = ks;
  var o = n.filter((p) => !p.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Lt
  ), c = Ud(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((p) => p.promise)) : null;
  function d(p) {
    if ((i.f & jn) === 0) {
      c();
      try {
        r([...l, ...p]);
      } catch (x) {
        Xa(x, i);
      }
      fo();
    }
  }
  var g = Dc();
  if (a.length === 0) {
    u.then(() => d([])).finally(g);
    return;
  }
  function v() {
    Promise.all(a.map((p) => /* @__PURE__ */ Wd(p))).then(d).catch((p) => Xa(p, i)).finally(g);
  }
  u ? u.then(() => {
    c(), v(), fo();
  }) : v();
}
function Ud() {
  var n = (
    /** @type {Effect} */
    Lt
  ), t = Ft, a = Sn, r = (
    /** @type {Batch} */
    Ot
  );
  return function(o = !0) {
    wa(n), Zn(t), Ur(a), o && (n.f & jn) === 0 && (r?.activate(), r?.apply());
  };
}
function fo(n = !0) {
  wa(null), Zn(null), Ur(null), n && Ot?.deactivate();
}
function Dc() {
  var n = (
    /** @type {Effect} */
    Lt
  ), t = n.b, a = (
    /** @type {Batch} */
    Ot
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, n), () => {
    t?.update_pending_count(-1, a), a.decrement(r, n);
  };
}
// @__NO_SIDE_EFFECTS__
function ks(n) {
  var t = xn | mn;
  return Lt !== null && (Lt.f |= Zr), {
    ctx: Sn,
    deps: null,
    effects: null,
    equals: Rc,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      hn
    ),
    wv: 0,
    parent: Lt,
    ac: null
  };
}
const hs = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Wd(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Lt
  );
  r === null && sd();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = br(
    /** @type {V} */
    hn
  ), l = !Ft, i = /* @__PURE__ */ new Set();
  return of(() => {
    var c = (
      /** @type {Effect} */
      Lt
    ), u = kc();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (p) => {
        p !== Rs && u.reject(p);
      }).finally(fo);
    } catch (p) {
      u.reject(p), fo();
    }
    var d = (
      /** @type {Batch} */
      Ot
    );
    if (l) {
      if ((c.f & wr) !== 0)
        var g = Dc();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(hs);
      else
        for (const p of i.values())
          p.reject(hs);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const v = (p, x = void 0) => {
      g?.(), i.delete(u), x !== hs && (d.activate(), x ? (o.f |= Ja, Wr(o, x)) : ((o.f & Ja) !== 0 && (o.f ^= Ja), Wr(o, p)), d.deactivate());
    };
    u.promise.then(v, (p) => v(null, p || "unknown"));
  }), Cs(() => {
    for (const c of i)
      c.reject(hs);
  }), new Promise((c) => {
    function u(d) {
      function g() {
        d === s ? c(o) : u(s);
      }
      d.then(g, g);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function Y(n) {
  const t = /* @__PURE__ */ ks(n);
  return nu(t), t;
}
// @__NO_SIDE_EFFECTS__
function Ps(n) {
  const t = /* @__PURE__ */ ks(n);
  return t.equals = Pc, t;
}
function Kd(n) {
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
  var t, a = Lt, r = n.parent;
  if (!Ha && r !== null && n.v !== hn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (jn | Rn)) !== 0)
    return Rd(), n.v;
  wa(r);
  try {
    n.f &= ~_r, Kd(n), t = ou(n);
  } finally {
    wa(a);
  }
  return t;
}
function Fc(n) {
  var t = Ol(n);
  if (!n.equals(t) && (n.wv = ru(), (!Ot?.is_fork || n.deps === null) && (Ot !== null ? (Ot.capture(n, t, !0), fl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    rn(n, pn);
    return;
  }
  Ha || (aa !== null ? (Il() || Ot?.is_fork) && aa.set(n, t) : zl(n));
}
function Gd(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && ya(() => {
        t.ac.abort(Rs), t.ac = null;
      }), t.fn !== null && (t.teardown = jt), Ss(t, 0), Dl(t));
}
function jc(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Kr(t);
}
let Ho = null, Rr = null, Ot = null, fl = null, aa = null, vl = null, ws = !1, qo = !1, Nr = null, no = null;
var li = 0;
let Vd = 1;
class Qa {
  id = Vd++;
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
  #_() {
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
    this.#e = !0, li++ > 1e3 && (this.#h(), Zd());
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
        throw qc(c), this.#_() || this.discard(), u;
      }
    if (Ot = null, s.length > 0) {
      var o = Qa.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Nr = null, no = null, this.#_()) {
      this.#v(r), this.#v(a);
      for (const [c, u] of this.#f)
        Hc(c, u);
      s.length > 0 && /** @type {unknown} */
      Ot.#m();
      return;
    }
    const l = this.#b();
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
      Ot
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
  #b() {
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
    this.oncommit(() => t.discard()), t.#h(), Ot = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var a = 0; a < t.length; a += 1)
      Nc(t[a], this.#c, this.#u);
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
    Ot = this;
  }
  deactivate() {
    Ot = null, aa = null;
  }
  flush() {
    try {
      qo = !0, Ot = this, this.#m();
    } finally {
      li = 0, vl = null, Nr = null, no = null, qo = !1, Ot = null, aa = null, gr.clear();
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
    for (let g = Ho; g !== null; g = g.#t) {
      var t = g.id < this.id, a = [];
      for (const [v, [p, x]] of this.current) {
        if (g.current.has(v)) {
          var r = (
            /** @type {[any, boolean]} */
            g.current.get(v)[0]
          );
          if (t && p !== r)
            g.current.set(v, [p, x]);
          else
            continue;
        }
        a.push(v);
      }
      if (t)
        for (const [v, p] of this.async_deriveds) {
          const x = g.async_deriveds.get(v);
          x && p.promise.then(x.resolve).catch(x.reject);
        }
      var s = [...g.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        g.current.get(v)[1]
      );
      if (!(!g.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          t && g.discard();
        else if (a.length > 0) {
          if (t)
            for (const v of this.#p)
              g.unskip_effect(v, (p) => {
                (p.f & (Gn | jr)) !== 0 ? g.schedule(p) : g.#v([p]);
              });
          g.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Bc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([v, p]) => {
            const x = this.current.get(v);
            return x ? x[0] !== p[0] || x[1] !== p[1] : !0;
          }).map(([v]) => v);
          if (u.length > 0)
            for (const v of this.#g)
              (v.f & (jn | Rn | co)) === 0 && Ll(v, u, i) && ((v.f & (jr | Gn)) !== 0 ? (rn(v, mn), g.schedule(v)) : g.#c.add(v));
          if (g.#s.length > 0 && !g.#d) {
            g.apply();
            for (var d of g.#s)
              g.#y(d, [], []);
            g.#s = [];
          }
          g.deactivate();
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
    return (this.#i ??= kc()).promise;
  }
  static ensure() {
    if (Ot === null) {
      const t = Ot = new Qa();
      !qo && !ws && na(() => {
        t.#e || t.flush();
      });
    }
    return Ot;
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
    if (vl = t, t.b?.is_pending && (t.f & (Yr | Ao | Sc)) !== 0 && (t.f & wr) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Nr !== null && a === Lt && (Ft === null || (Ft.f & xn) === 0))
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
function Xd(n) {
  var t = ws;
  ws = !0;
  try {
    for (var a; ; ) {
      if (Ld(), Ot === null)
        return (
          /** @type {T} */
          a
        );
      Ot.flush();
    }
  } finally {
    ws = t;
  }
}
function Zd() {
  try {
    ud();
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
      if ((r.f & (jn | Rn)) === 0 && Os(r) && (Pa = /* @__PURE__ */ new Set(), Kr(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && $c(r), Pa?.size > 0)) {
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
function Bc(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & xn) !== 0 ? Bc(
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
  Ot.schedule(n);
}
function Hc(n, t) {
  if (!((n.f & Xn) !== 0 && (n.f & pn) !== 0)) {
    (n.f & mn) !== 0 ? t.d.push(n) : (n.f & sa) !== 0 && t.m.push(n), rn(n, pn);
    for (var a = n.first; a !== null; )
      Hc(a, t), a = a.next;
  }
}
function qc(n) {
  rn(n, pn);
  for (var t = n.first; t !== null; )
    qc(t), t = t.next;
}
let vo = /* @__PURE__ */ new Set();
const gr = /* @__PURE__ */ new Map();
let Yc = !1;
function br(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: Rc,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function $(n, t) {
  const a = br(n);
  return nu(a), a;
}
// @__NO_SIDE_EFFECTS__
function Jd(n, t = !1, a = !0) {
  const r = br(n);
  return t || (r.equals = Pc), r;
}
function w(n, t, a = !1) {
  Ft !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ra || (Ft.f & co) !== 0) && zc() && (Ft.f & (xn | Gn | jr | co)) !== 0 && (ba === null || !ba.has(n)) && hd();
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
    n.wv = ru(), Wc(n, mn, a), Lt !== null && (Lt.f & pn) !== 0 && (Lt.f & (Xn | ja)) === 0 && (Yn === null ? uf([n]) : Yn.push(n)), !r.is_fork && vo.size > 0 && !Yc && Qd();
  }
  return t;
}
function Qd() {
  Yc = !1;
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
function Uc(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return w(n, a), r;
}
function ys(n) {
  w(n, n.v + 1);
}
function Wc(n, t, a) {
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
        aa?.delete(u), (i & _r) === 0 && (i & Vn && (Lt === null || (Lt.f & uo) === 0) && (l.f |= _r), Wc(u, sa, a));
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
  if (t !== xc && t !== Ju)
    return n;
  var a = /* @__PURE__ */ new Map(), r = Eo(n), s = /* @__PURE__ */ $(0), o = mr, l = (i) => {
    if (mr === o)
      return i();
    var c = Ft, u = mr;
    Zn(null), di(o);
    var d = i();
    return Zn(c), di(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ $(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && fd();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var g = /* @__PURE__ */ $(u.value);
          return a.set(c, g), g;
        }) : w(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ $(hn));
            a.set(c, d), ys(s);
          }
        } else
          w(u, hn), ys(s);
        return !0;
      },
      get(i, c, u) {
        if (c === hr)
          return n;
        var d = a.get(c), g = c in i;
        if (d === void 0 && (!g || Fr(i, c)?.writable) && (d = l(() => {
          var p = Nt(g ? i[c] : hn), x = /* @__PURE__ */ $(p);
          return x;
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
          var g = a.get(c), v = g?.v;
          if (g !== void 0 && v !== hn)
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
        if (u !== void 0 || Lt !== null && (!d || Fr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var v = d ? Nt(i[c]) : hn, p = /* @__PURE__ */ $(v);
            return p;
          }), a.set(c, u));
          var g = e(u);
          if (g === hn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var g = a.get(c), v = c in i;
        if (r && c === "length")
          for (var p = u; p < /** @type {Source<number>} */
          g.v; p += 1) {
            var x = a.get(p + "");
            x !== void 0 ? w(x, hn) : p in i && (x = l(() => /* @__PURE__ */ $(hn)), a.set(p + "", x));
          }
        if (g === void 0)
          (!v || Fr(i, c)?.writable) && (g = l(() => /* @__PURE__ */ $(void 0)), w(g, Nt(u)), a.set(c, g));
        else {
          v = g.v !== hn;
          var m = l(() => Nt(u));
          w(g, m);
        }
        var b = Reflect.getOwnPropertyDescriptor(i, c);
        if (b?.set && b.set.call(d, u), !v) {
          if (r && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              a.get("length")
            ), E = Number(c);
            Number.isInteger(E) && E >= k.v && w(k, E + 1);
          }
          ys(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((g) => {
          var v = a.get(g);
          return v === void 0 || v.v !== hn;
        });
        for (var [u, d] of a)
          d.v !== hn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        vd();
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
function $d(n, t) {
  return Object.is(ci(n), ci(t));
}
var en, Kc, Gc, Vc, Xc;
function ef() {
  if (en === void 0) {
    en = window, Kc = document, Gc = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    Vc = Fr(t, "firstChild").get, Xc = Fr(t, "nextSibling").get, ri(n) && (n[cl] = void 0, n[Mc] = null, n[ul] = void 0, n.__e = void 0), ri(a) && (a[dl] = void 0);
  }
}
function Ia(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function za(n) {
  return (
    /** @type {TemplateNode | null} */
    Vc.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function zs(n) {
  return (
    /** @type {TemplateNode | null} */
    Xc.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ za(n);
}
function Qe(n, t = !1) {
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
function tf(n) {
  n.textContent = "";
}
function Zc() {
  return !1;
}
function nf(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function af(n) {
  Lt === null && (Ft === null && cd(), id()), Ha && ld();
}
function rf(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function qa(n, t) {
  var a = Lt;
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
  Ot?.register_created_effect(r);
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
  if (s !== null && (s.parent = a, a !== null && rf(s, a), Ft !== null && (Ft.f & xn) !== 0 && (n & ja) === 0)) {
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
  af();
  var t = (
    /** @type {Effect} */
    Lt.f
  ), a = !Ft && (t & Xn) !== 0 && Sn !== null && !Sn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Sn
    );
    (r.e ??= []).push(n);
  } else
    return Jc(n);
}
function Jc(n) {
  return qa(Yr | td, n);
}
function sf(n) {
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
function of(n) {
  return qa(jr | Zr, n);
}
function Ro(n, t = 0) {
  return qa(Ao | t, n);
}
function F(n, t = [], a = [], r = []) {
  Yd(r, t, a, (s) => {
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
function Qc(n) {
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
function lf(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & Xn) === 0 && Ln(t), t = a;
  }
}
function Ln(n, t = !0) {
  var a = !1;
  (t || (n.f & ed) !== 0) && n.nodes !== null && n.nodes.end !== null && (cf(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= il, Dl(n, t && !a), Ss(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Qc(n), n.f ^= il, n.f |= jn;
  var s = n.parent;
  s !== null && s.first !== null && $c(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function cf(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ zs(n);
    n.remove(), n = a;
  }
}
function $c(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function pr(n, t, a = !0) {
  var r = [];
  eu(n, r, !0);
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
function eu(n, t, a) {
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
        eu(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function ho(n) {
  tu(n, !0);
}
function tu(n, t) {
  if ((n.f & Rn) !== 0) {
    n.f ^= Rn, (n.f & pn) === 0 && (rn(n, mn), Qa.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & Ba) !== 0 || (a.f & Xn) !== 0;
      tu(a, s ? t : !1), a = r;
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
let Lt = null;
function wa(n) {
  Lt = n;
}
let ba = null;
function nu(n) {
  Ft !== null && (ba ??= /* @__PURE__ */ new Set()).add(n);
}
let Cn = null, Fn = 0, Yn = null;
function uf(n) {
  Yn = n;
}
let au = 1, fr = 0, mr = fr;
function di(n) {
  mr = n;
}
function ru() {
  return ++au;
}
function Os(n) {
  var t = n.f;
  if ((t & mn) !== 0)
    return !0;
  if (t & xn && (n.f &= ~_r), (t & sa) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (Os(
        /** @type {Derived} */
        o
      ) && Fc(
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
function su(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(ba !== null && ba.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & xn) !== 0 ? su(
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
function ou(n) {
  var t = Cn, a = Fn, r = Yn, s = Ft, o = ba, l = Sn, i = ra, c = mr, u = n.f;
  Cn = /** @type {null | Value[]} */
  null, Fn = 0, Yn = null, Ft = (u & (Xn | ja)) === 0 ? n : null, ba = null, Ur(n.ctx), ra = !1, mr = ++fr, n.ac !== null && (ya(() => {
    n.ac.abort(Rs);
  }), n.ac = null);
  try {
    n.f |= uo;
    var d = (
      /** @type {Function} */
      n.fn
    ), g = d();
    n.f |= wr;
    var v = n.deps, p = Ot?.is_fork;
    if (Cn !== null) {
      var x;
      if (p || Ss(n, Fn), v !== null && Fn > 0)
        for (v.length = Fn + Cn.length, x = 0; x < Cn.length; x++)
          v[Fn + x] = Cn[x];
      else
        n.deps = v = Cn;
      if (Il() && (n.f & Vn) !== 0)
        for (x = Fn; x < v.length; x++)
          (v[x].reactions ??= []).push(n);
    } else !p && v !== null && Fn < v.length && (Ss(n, Fn), v.length = Fn);
    if (zc() && Yn !== null && !ra && v !== null && (n.f & (xn | sa | mn)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      Yn.length; x++)
        su(
          Yn[x],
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
    return (n.f & Ja) !== 0 && (n.f ^= Ja), g;
  } catch (m) {
    return Oc(m);
  } finally {
    n.f ^= uo, Cn = t, Fn = a, Yn = r, Ft = s, ba = o, Ur(l), ra = i, mr = c;
  }
}
function df(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Vu.call(a, n);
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
    (o.f & Vn) !== 0 && (o.f ^= Vn, o.f &= ~_r), o.v !== hn && zl(o), o.ac !== null && ya(() => {
      o.ac.abort(Rs), o.ac = null, rn(o, mn);
    }), Gd(o), Ss(o, 0);
  }
}
function Ss(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      df(n, a[r]);
}
function Kr(n) {
  var t = n.f;
  if ((t & jn) === 0) {
    rn(n, pn);
    var a = Lt, r = ao;
    Lt = n, ao = (t & (Xn | ja)) === 0;
    try {
      (t & (Gn | Sc)) !== 0 ? lf(n) : Dl(n), Qc(n);
      var s = ou(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = au;
      var o;
    } finally {
      ao = r, Lt = a;
    }
  }
}
async function $a() {
  await Promise.resolve(), Xd();
}
function e(n) {
  var t = n.f, a = (t & xn) !== 0;
  if (Ft !== null && !ra) {
    var r = Lt !== null && (Lt.f & jn) !== 0;
    if (!r && (ba === null || !ba.has(n))) {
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
      return ((l.f & pn) === 0 && l.reactions !== null || iu(l)) && (i = Ol(l)), gr.set(l, i), i;
    }
    var c = (l.f & Vn) === 0 && !ra && Ft !== null && (ao || (Ft.f & Vn) !== 0), u = (l.f & wr) === 0;
    Os(l) && (c && (l.f |= Vn), Fc(l)), c && !u && (jc(l), lu(l));
  }
  if (aa?.has(n))
    return aa.get(n);
  if ((n.f & Ja) !== 0)
    throw n.v;
  return n.v;
}
function lu(n) {
  if (n.f |= Vn, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & xn) !== 0 && (t.f & Vn) === 0 && (jc(
        /** @type {Derived} */
        t
      ), lu(
        /** @type {Derived} */
        t
      ));
}
function iu(n) {
  if (n.v === hn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (gr.has(t) || (t.f & xn) !== 0 && iu(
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
const ff = ["touchstart", "touchmove"];
function vf(n) {
  return ff.includes(n);
}
const gs = Symbol("events"), cu = /* @__PURE__ */ new Set(), hl = /* @__PURE__ */ new Set();
function uu(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || gl.call(t, o), !o.cancelBubble)
      return ya(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? na(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function hf(n, t, a, r = {}) {
  var s = uu(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function At(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = uu(n, t, a, o);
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
    cu.add(n[t]);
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
    Xu(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Ft, g = Lt;
    Zn(null), wa(null);
    try {
      for (var v, p = []; o !== null && o !== t; ) {
        try {
          var x = o[gs]?.[r];
          x != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && x.call(o, n);
        } catch (m) {
          v ? p.push(m) : v = m;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let m of p)
          queueMicrotask(() => {
            throw m;
          });
        throw v;
      }
    } finally {
      n[gs] = t, delete n.currentTarget, Zn(d), wa(g);
    }
  }
}
const gf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function pf(n) {
  return (
    /** @type {string} */
    gf?.createHTML(n) ?? n
  );
}
function du(n) {
  var t = nf("template");
  return t.innerHTML = pf(n.replaceAll("<!>", "<!---->")), t.content;
}
function Gr(n, t) {
  var a = (
    /** @type {Effect} */
    Lt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function T(n, t) {
  var a = (t & Ac) !== 0, r = (t & Td) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = du(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ za(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Gc ? document.importNode(s, !0) : s.cloneNode(!0)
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
function mf(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & Ac) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        du(o)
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
      ), g = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Gr(d, g);
    } else
      Gr(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Nn(n, t) {
  return /* @__PURE__ */ mf(n, t, "svg");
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
function D(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[dl] ??= n.nodeValue) && (n[dl] = a, n.nodeValue = `${a}`);
}
function _f(n, t) {
  return bf(n, t);
}
const Gs = /* @__PURE__ */ new Map();
function bf(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  ef();
  var c = void 0, u = sf(() => {
    var d = a ?? t.appendChild(Ia());
    Hd(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (p) => {
        zt({});
        var x = (
          /** @type {ComponentContext} */
          Sn
        );
        o && (x.c = o), s && (r.$$events = s), pl = l, c = n(p, r) || {}, pl = !0, Ct();
      },
      i
    );
    var g = /* @__PURE__ */ new Set(), v = (p) => {
      for (var x = 0; x < p.length; x++) {
        var m = p[x];
        if (!g.has(m)) {
          g.add(m);
          var b = vf(m);
          for (const z of [t, document]) {
            var k = Gs.get(z);
            k === void 0 && (k = /* @__PURE__ */ new Map(), Gs.set(z, k));
            var E = k.get(m);
            E === void 0 ? (z.addEventListener(m, gl, { passive: b }), k.set(m, 1)) : k.set(m, E + 1);
          }
        }
      }
    };
    return v(To(cu)), hl.add(v), () => {
      for (var p of g)
        for (const b of [t, document]) {
          var x = (
            /** @type {Map<string, number>} */
            Gs.get(b)
          ), m = (
            /** @type {number} */
            x.get(p)
          );
          --m == 0 ? (b.removeEventListener(p, gl), x.delete(p), x.size === 0 && Gs.delete(b)) : x.set(p, m);
        }
      hl.delete(v), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return wf.set(c, u), c;
}
let wf = /* @__PURE__ */ new WeakMap();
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
      Ot
    ), s = Zc();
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
const yf = Symbol("NaN");
function Ms(n, t, a) {
  var r = new Po(n);
  Qr(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    yf), r.ensure(s, a);
  });
}
function ta(n, t) {
  return t;
}
function xf(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let g = t[i];
    pr(
      g,
      () => {
        if (o) {
          if (o.pending.delete(g), o.done.add(g), o.pending.size === 0) {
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
      tf(d), d.append(u), n.items.clear();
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
      o.f |= _a;
      const l = document.createDocumentFragment();
      Fl(o, l);
    } else
      Ln(t[s], a);
  }
}
var vi;
function yt(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & Tc) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(Ia());
  }
  var d = null, g = /* @__PURE__ */ Ps(() => {
    var z = a();
    return (
      /** @type {V[]} */
      Eo(z) ? z : z == null ? [] : To(z)
    );
  }), v, p = /* @__PURE__ */ new Map(), x = !0;
  function m(z) {
    (E.effect.f & jn) === 0 && (E.pending.delete(z), E.fallback = d, kf(E, v, l, t, r), d !== null && (v.length === 0 ? (d.f & _a) === 0 ? ho(d) : (d.f ^= _a, ps(d, null, l)) : pr(d, () => {
      d = null;
    })));
  }
  function b(z) {
    E.pending.delete(z);
  }
  var k = Qr(() => {
    v = /** @type {V[]} */
    e(g);
    for (var z = v.length, O = /* @__PURE__ */ new Set(), B = (
      /** @type {Batch} */
      Ot
    ), R = Zc(), P = 0; P < z; P += 1) {
      var L = v[P], I = r(L, P), S = x ? null : i.get(I);
      S ? (S.v && Wr(S.v, L), S.i && Wr(S.i, P), R && B.unskip_effect(S.e)) : (S = Sf(
        i,
        x ? l : vi ??= Ia(),
        L,
        I,
        P,
        s,
        t,
        a
      ), x || (S.e.f |= _a), i.set(I, S)), O.add(I);
    }
    if (z === 0 && o && !d && (x ? d = Wn(() => o(l)) : (d = Wn(() => o(vi ??= Ia())), d.f |= _a)), z > O.size && od(), !x)
      if (p.set(B, O), R) {
        for (const [N, H] of i)
          O.has(N) || B.skip_effect(H.e);
        B.oncommit(m), B.ondiscard(b);
      } else
        m(B);
    e(g);
  }), E = { effect: k, items: i, pending: p, outrogroups: null, fallback: d };
  x = !1;
}
function us(n) {
  for (; n !== null && (n.f & Xn) === 0; )
    n = n.next;
  return n;
}
function kf(n, t, a, r, s) {
  var o = (r & _d) !== 0, l = t.length, i = n.items, c = us(n.effect.first), u, d = null, g, v = [], p = [], x, m, b, k;
  if (o)
    for (k = 0; k < l; k += 1)
      x = t[k], m = s(x, k), b = /** @type {EachItem} */
      i.get(m).e, (b.f & _a) === 0 && (b.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(b));
  for (k = 0; k < l; k += 1) {
    if (x = t[k], m = s(x, k), b = /** @type {EachItem} */
    i.get(m).e, n.outrogroups !== null)
      for (const S of n.outrogroups)
        S.pending.delete(b), S.done.delete(b);
    if ((b.f & Rn) !== 0 && (ho(b), o && (b.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(b))), (b.f & _a) !== 0)
      if (b.f ^= _a, b === c)
        ps(b, null, a);
      else {
        var E = d ? d.next : c;
        b === n.effect.last && (n.effect.last = b.prev), b.prev && (b.prev.next = b.next), b.next && (b.next.prev = b.prev), Ka(n, d, b), Ka(n, b, E), ps(b, E, a), d = b, v = [], p = [], c = us(d.next);
        continue;
      }
    if (b !== c) {
      if (u !== void 0 && u.has(b)) {
        if (v.length < p.length) {
          var z = p[0], O;
          d = z.prev;
          var B = v[0], R = v[v.length - 1];
          for (O = 0; O < v.length; O += 1)
            ps(v[O], z, a);
          for (O = 0; O < p.length; O += 1)
            u.delete(p[O]);
          Ka(n, B.prev, R.next), Ka(n, d, B), Ka(n, R, z), c = z, d = R, k -= 1, v = [], p = [];
        } else
          u.delete(b), ps(b, c, a), Ka(n, b.prev, b.next), Ka(n, b, d === null ? n.effect.first : d.next), Ka(n, d, b), d = b;
        continue;
      }
      for (v = [], p = []; c !== null && c !== b; )
        (u ??= /* @__PURE__ */ new Set()).add(c), p.push(c), c = us(c.next);
      if (c === null)
        continue;
    }
    (b.f & _a) === 0 && v.push(b), d = b, c = us(b.next);
  }
  if (n.outrogroups !== null) {
    for (const S of n.outrogroups)
      S.pending.size === 0 && (ml(n, To(S.done)), n.outrogroups?.delete(S));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var P = [];
    if (u !== void 0)
      for (b of u)
        (b.f & Rn) === 0 && P.push(b);
    for (; c !== null; )
      (c.f & Rn) === 0 && c !== n.fallback && P.push(c), c = us(c.next);
    var L = P.length;
    if (L > 0) {
      var I = (r & Tc) !== 0 && l === 0 ? a : null;
      if (o) {
        for (k = 0; k < L; k += 1)
          P[k].nodes?.a?.measure();
        for (k = 0; k < L; k += 1)
          P[k].nodes?.a?.fix();
      }
      xf(n, P, I);
    }
  }
  o && na(() => {
    if (g !== void 0)
      for (b of g)
        b.nodes?.a?.apply();
  });
}
function Sf(n, t, a, r, s, o, l, i) {
  var c = (l & pd) !== 0 ? (l & bd) === 0 ? /* @__PURE__ */ Jd(a, !1, !1) : br(a) : null, u = (l & md) !== 0 ? br(s) : null;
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
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & _a) === 0 ? (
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
function Mf(n, t, a) {
  var r = new Po(n);
  Qr(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, Ba);
}
const Ef = () => performance.now(), Ca = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Ef(),
  tasks: /* @__PURE__ */ new Set()
};
function fu() {
  const n = Ca.now();
  Ca.tasks.forEach((t) => {
    t.c(n) || (Ca.tasks.delete(t), t.f());
  }), Ca.tasks.size !== 0 && Ca.tick(fu);
}
function Tf(n) {
  let t;
  return Ca.tasks.size === 0 && Ca.tick(fu), {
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
function Af(n) {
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
    const l = Af(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Rf = (n) => n;
function Pf(n, t, a) {
  var r = (
    /** @type {Effect} */
    Lt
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
        var { position: u, width: d, height: g } = getComputedStyle(n);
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
          }, v.position = "absolute", v.width = d, v.height = g;
          var p = n.getBoundingClientRect();
          if (o.left !== p.left || o.top !== p.top) {
            var x = `translate(${o.left - p.left}px, ${o.top - p.top}px)`;
            v.transform = v.transform ? `${v.transform} ${x}` : x;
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
  var s = (n & Sd) !== 0, o = (n & Md) !== 0, l = s && o, i = (n & Ed) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, g = t.style.overflow, v, p;
  function x() {
    return ya(() => u ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var m = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        p?.abort(), p?.reset?.();
        return;
      }
      o || v?.abort(), v = go(
        t,
        x(),
        p,
        1,
        () => {
          Vs(t, "introstart");
        },
        () => {
          Vs(t, "introend"), v?.abort(), v = u = void 0, t.style.overflow = g;
        }
      );
    },
    out(z) {
      if (!o) {
        z?.(), u = void 0;
        return;
      }
      t.inert = !0, p = go(
        t,
        x(),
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
      v?.abort(), p?.abort();
    }
  }, b = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Lt
  );
  if ((b.nodes.t ??= []).push(m), s && pl) {
    var k = i;
    if (!k) {
      for (var E = (
        /** @type {Effect | null} */
        b.parent
      ); E && (E.f & Ba) !== 0; )
        for (; (E = E.parent) && (E.f & Gn) === 0; )
          ;
      k = !E || (E.f & wr) !== 0;
    }
    k && Jr(() => {
      ln(() => m.in());
    });
  }
}
function go(n, t, a, r, s, o) {
  var l = r === 1;
  if (Qu(t)) {
    var i, c = !1;
    return na(() => {
      if (!c) {
        var k = t({ direction: l ? "in" : "out" });
        i = go(n, k, a, r, s, o);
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
  const { delay: u = 0, css: d, tick: g, easing: v = Rf } = t;
  var p = [];
  if (l && a === void 0 && (g && g(0, 1), d)) {
    var x = hi(d(0, 1));
    p.push(x, x);
  }
  var m = () => 1 - r, b = n.animate(p, { duration: u, fill: "forwards" });
  return b.onfinish = () => {
    b.cancel(), s();
    var k = a?.t() ?? 1 - r;
    a?.abort();
    var E = r - k, z = (
      /** @type {number} */
      t.duration * Math.abs(E)
    ), O = [];
    if (z > 0) {
      var B = !1;
      if (d)
        for (var R = Math.ceil(z / 16.666666666666668), P = 0; P <= R; P += 1) {
          var L = k + E * v(P / R), I = hi(d(L, 1 - L));
          O.push(I), B ||= I.overflow === "hidden";
        }
      B && (n.style.overflow = "hidden"), m = () => {
        var S = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          b.currentTime
        );
        return k + E * v(S / z);
      }, g && Tf(() => {
        if (b.playState !== "running") return !1;
        var S = m();
        return g(S, 1 - S), !0;
      });
    }
    b = n.animate(O, { duration: z, fill: "forwards" }), b.onfinish = () => {
      m = () => r, g?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      b && (b.cancel(), b.effect = null, b.onfinish = jt);
    },
    deactivate: () => {
      o = jt;
    },
    reset: () => {
      r === 0 && g?.(1, 0);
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
function vu(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = vu(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function zf() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = vu(n)) && (r && (r += " "), r += t);
  return r;
}
function zo(n) {
  return typeof n == "object" ? zf(n) : n ?? "";
}
const gi = [...` 	
\r\f \v\uFEFF`];
function Cf(n, t, a) {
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
function Of(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += pi(r)), s && (a += pi(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Je(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[cl]
  );
  if (l !== a || l === void 0) {
    var i = Cf(a, r, o);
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
    var o = Of(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[ul] = t;
  } else r && (Array.isArray(r) ? (Yo(n, a?.[0], r[0]), Yo(n, a?.[1], r[1], "important")) : Yo(n, a, r));
  return r;
}
function ms(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!Eo(t))
      return Pd();
    for (var r of n.options)
      r.selected = t.includes(mi(r));
    return;
  }
  for (r of n.options) {
    var s = mi(r);
    if ($d(s, t)) {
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
const Lf = Symbol("is custom element"), Nf = Symbol("is html"), If = rd ? "progress" : "PROGRESS";
function Oa(n, t) {
  var a = jl(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== If) || (n.value = t ?? "");
}
function Df(n, t) {
  var a = jl(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ce(n, t, a, r) {
  var s = jl(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[ad] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && Ff(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function jl(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[Mc] ??= {
      [Lf]: n.nodeName.includes("-"),
      [Nf]: n.namespaceURI === Ad
    }
  );
}
var _i = /* @__PURE__ */ new Map();
function Ff(n) {
  var t = n.getAttribute("is") || n.nodeName, a = _i.get(t);
  if (a) return a;
  _i.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = Zu(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = Rl(s);
  }
  return a;
}
function Es(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  jd(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = Uo(n) ? Wo(o) : o, a(o), Ot !== null && r.add(Ot), await $a(), o !== (o = t())) {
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
  ln(t) == null && n.value && (a(Uo(n) ? Wo(n.value) : n.value), Ot !== null && r.add(Ot)), Ro(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Ot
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
var jf = /* @__PURE__ */ new Bl({
  box: "border-box"
});
function er(n, t, a) {
  var r = jf.observe(n, () => a(n[t]));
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
    Lt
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
function Bf(n, t, a = t) {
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
function hu(n, t) {
  Fd(window, ["resize"], () => ya(() => t(window[n])));
}
function te(n, t, a, r) {
  var s = !0, o = (a & xd) !== 0, l = (a & kd) !== 0, i = (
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
  let g;
  if (o) {
    var v = hr in n || nd in n;
    g = Fr(n, t)?.set ?? (v && t in n ? (O) => n[t] = O : void 0);
  }
  var p, x = !1;
  o ? [p, x] = Id(() => (
    /** @type {V} */
    n[t]
  )) : p = /** @type {V} */
  n[t], p === void 0 && r !== void 0 && (p = d(), g && (dd(), g(p)));
  var m;
  if (m = () => {
    var O = (
      /** @type {V} */
      n[t]
    );
    return O === void 0 ? d() : (c = !0, O);
  }, (a & yd) === 0)
    return m;
  if (g) {
    var b = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, B) {
        return arguments.length > 0 ? ((!B || b || x) && g(B ? m() : O), O) : m();
      })
    );
  }
  var k = !1, E = ((a & wd) !== 0 ? ks : Ps)(() => (k = !1, m()));
  o && e(E);
  var z = (
    /** @type {Effect} */
    Lt
  );
  return (
    /** @type {() => V} */
    (function(O, B) {
      if (arguments.length > 0) {
        const R = B ? e(E) : o ? Nt(O) : O;
        return w(E, R), k = !0, i !== void 0 && (i = R), O;
      }
      return Ha && k || (z.f & jn) !== 0 ? E.v : e(E);
    })
  );
}
function _n(n) {
  Sn === null && Ec(), It(() => {
    const t = ln(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Hf(n) {
  Sn === null && Ec(), _n(() => () => ln(n));
}
const qf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(qf);
const ro = [768, 1536], Yf = 0.9, gn = globalThis.document?.documentElement.dataset.hosted !== void 0, bi = globalThis.document?.documentElement.dataset.hosted === "out", gu = /* @__PURE__ */ new Set();
function Uf(n = []) {
  for (const t of n) gu.add(t);
}
const Hl = (n, t) => `/${n}/${t}.webp${gu.has(t) ? "?hidden" : ""}`, Ir = (n, t = gn) => t ? `/p/384/${n}` : Hl("t", n), wi = (n, t = gn) => t ? `/p/160/${n}` : Hl("t", n), ir = (n) => ro.find((t) => n * Yf <= t) ?? ro[ro.length - 1], po = (n, t = 1 / 0, a = gn) => a ? `/p/${ir(t)}/${n}` : Hl(ir(t) === ro[0] ? "m" : "d", n);
function Wf(n) {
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
  const a = await fetch(n + Wf(t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Uf(r.hidden), r;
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
function Kf() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function pu(n, t) {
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
const [Gf, Vf] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function Da(n, t = "long") {
  return (t === "long" ? Gf : Vf).format(Co(n));
}
const Xf = new Intl.DateTimeFormat(void 0, { month: "long" }), ql = new Intl.DateTimeFormat(void 0, { month: "short" }), Zf = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), mu = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function Co(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function Jf(n) {
  return n ? { name: ql.format(Co(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function Qf(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = Co(n);
  return {
    month: ql.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: mu.format(a)
  };
}
function $f(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = Co(n), s = n.slice(0, 4), o = Zf.format(r), l = mu.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Xf : ql).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Yl = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], _u = "photos.days";
function ev() {
  const n = localStorage.getItem(_u);
  return Yl.some(({ value: t }) => t === n) ? n : "above";
}
function tv(n) {
  return localStorage.setItem(_u, n), n;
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
}, _l = (n) => `/api/import/t/${n.s}.webp`, nv = (n) => `/api/import/p/${n.s}.webp`, av = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, mo = (n) => av[n.hint], bu = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", bl = (n) => n ? Da(n) : "No reliable date";
function rv(n) {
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
}, sv = [
  { dark: "tint", light: "tintLight", base: cr },
  { dark: "sheet", light: "sheetLight", base: La },
  { dark: "control", light: "controlLight", base: La },
  { dark: "ink", light: "inkLight", base: La },
  { dark: "tally", light: "tallyLight", base: La },
  { dark: "tallyInk", light: "tallyInkLight", base: La }
], kl = /* @__PURE__ */ new Set();
let Kn = { ...La };
function ov() {
  return Kn;
}
function Go(n) {
  Kn = cv(n), Ul();
  for (const t of kl) t(Kn);
  return Kn;
}
function lv(n) {
  return kl.add(n), () => kl.delete(n);
}
function _s(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function iv(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: yn(_s(n.r, t.r), 0, 255),
    g: yn(_s(n.g, t.g), 0, 255),
    b: yn(_s(n.b, t.b), 0, 255),
    a: yn(_s(n.a, t.a), 0, 1)
  };
}
function cv(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(La))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = iv(t[r], s) : a[r] = _s(t[r], s);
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
const uv = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function dv(n, t, a) {
  const r = yn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let p = 0; p <= u; p++) {
    const x = p / u * (Math.PI / 2);
    d.push([l * Math.cos(x) ** (2 / r), l * Math.sin(x) ** (2 / r)]);
  }
  const g = [], v = (p, x, m, b) => {
    let k = Math.atan2(p, -x);
    k < 0 && (k += Math.PI * 2);
    let E = Math.atan2(b, m);
    E < 0 && (E += Math.PI * 2);
    const z = an(Mi(E, a), 3);
    g.push(`rgba(255, 255, 255, ${z}) ${an(k / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [p, x, m] of uv)
    for (let b = 0; b <= u; b++) {
      const [k, E] = d[m ? u - b : b];
      v(p * (i + k), x * (c + E), p * k ** (r - 1), -x * E ** (r - 1));
    }
  return g.push(`rgba(255, 255, 255, ${an(Mi(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${g.join(", ")})`;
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
function fv(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const vv = 0.75;
function hv(n, t, a) {
  const r = n / 2, s = t / 2, o = yn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (v, p) => fv(v - r, p - s, r, s, l, o), d = 256, g = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const p = 1 - v / d, x = Math.asin(yn(p * p, 0, 1)), m = Math.asin(yn(Math.sin(x) / c, 0, 1));
    g[v] = Math.tan(x - m) * i;
  }
  return (v, p) => {
    const x = Math.max(-u(v, p), vv);
    if (x >= i) return null;
    const m = g[Math.round(x / i * d)];
    if (m === 0) return null;
    const b = 0.75, k = u(v + b, p) - u(v - b, p), E = u(v, p + b) - u(v, p - b), z = Math.hypot(k, E);
    if (z === 0) return null;
    const O = -m / z;
    return { dx: k * O, dy: E * O };
  };
}
function gv(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, g = new Float32Array(d), v = new Float32Array(d);
  let p = 0;
  for (let m = 0; m < o; m++)
    for (let b = 0; b < s; b++) {
      const k = r((b + 0.5) / a, (m + 0.5) / a);
      if (!k) continue;
      const E = m * s + b;
      g[E] = k.dx, v[E] = k.dy;
      const z = Math.hypot(k.dx, k.dy);
      z > p && (p = z);
    }
  const x = p > 0 ? 127 / p : 0;
  for (let m = 0; m < d; m++) {
    const b = m * 4;
    u[b] = 128 + yn(Math.round(g[m] * x), -127, 127), u[b + 1] = 128 + yn(Math.round(v[m] * x), -127, 127), u[b + 2] = 128, u[b + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: p * 2 };
}
const Vo = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Xo(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${an(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const pv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let Pr = null, mv = 0;
function _v() {
  if (Pr) return Pr;
  const n = document.createElementNS(xl, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), Pr = document.createElementNS(xl, "defs"), n.appendChild(Pr), document.body.appendChild(n), Pr.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${pv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, Pr;
}
function dn(n) {
  const t = `glass-refract-${++mv}`, a = document.createElementNS(xl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), _v().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const g = matchMedia("(pointer: coarse)").matches;
  function v() {
    n.style.setProperty("--glass-pre", Kn.blurEdge ? "" : d), n.style.setProperty("--glass-post", Kn.blurEdge ? d : "");
  }
  function p() {
    const B = getComputedStyle(n), R = B.borderTopLeftRadius, P = Number.parseFloat(B.getPropertyValue("--glass-roundness"));
    return {
      ...Kn,
      shapeRadius: R.endsWith("px") ? Number.parseFloat(R) : Kn.shapeRadius,
      shapeRoundness: P ? 2 ** P : Kn.shapeRoundness
    };
  }
  function x() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", dv(r, s, p()));
  }
  function m() {
    if (r < 2 || s < 2) return;
    const B = p(), R = gv(r, s, o, hv(r, s, B)), P = B.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${R.url}" result="map"/>` + Xo(R.scale * (1 + P), Vo[0], "r") + Xo(R.scale, Vo[1], "g") + Xo(R.scale * (1 - P), Vo[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, v();
    const L = getComputedStyle(n).backdropFilter.includes("url(");
    L || (d = "", v()), n.classList.toggle("bends", L), u = c.map((I) => Kn[I]).join(" ");
  }
  function b() {
    g || i || (i = requestAnimationFrame(() => {
      i = 0, m();
    }));
  }
  const k = new ResizeObserver(([B]) => {
    const R = B.borderBoxSize?.[0], P = R ? { w: Math.round(R.inlineSize), h: Math.round(R.blockSize) } : { w: Math.round(B.contentRect.width), h: Math.round(B.contentRect.height) };
    P.w === r && P.h === s || (r = P.w, s = P.h, x(), b());
  });
  k.observe(n);
  let E = null;
  function z() {
    E?.removeEventListener("change", z), o = devicePixelRatio, E = matchMedia(`(resolution: ${o}dppx)`), E.addEventListener("change", z), b();
  }
  z();
  const O = lv(() => {
    x(), c.map((B) => Kn[B]).join(" ") !== u ? b() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), O(), k.disconnect(), E.removeEventListener("change", z), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
var bv = /* @__PURE__ */ T('<h2 class="svelte-6fjrsh"> </h2>'), wv = /* @__PURE__ */ T("<section><!> <!></section>");
function Wl(n, t) {
  let a = te(t, "title", 3, ""), r = te(t, "middle", 3, !1);
  var s = wv();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = bv(), g = f(d);
      F(() => D(g, a())), y(u, d);
    };
    G(l, (u) => {
      a() && u(i);
    });
  }
  var c = h(l, 2);
  Ls(c, () => t.children), un(s, (u) => dn?.(u)), F(() => o = Je(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), y(n, s);
}
var yv = /* @__PURE__ */ T('<span class="where svelte-7wjaef"> </span>'), xv = /* @__PURE__ */ Nn('<path d="m15 25 6.5 6.5L34 18"></path>'), kv = /* @__PURE__ */ Nn('<path d="M24 14v13M24 33.5v.1"></path>'), Sv = /* @__PURE__ */ T(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Mv = /* @__PURE__ */ T(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Ev = /* @__PURE__ */ T('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Tv = /* @__PURE__ */ T('<li class="dim svelte-7wjaef"> </li>'), Av = /* @__PURE__ */ T('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Rv = /* @__PURE__ */ T('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Pv = /* @__PURE__ */ T('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function zv(n, t) {
  zt(t, !0);
  const a = (i) => {
    var c = yv(), u = f(c);
    F(
      (d) => {
        ce(c, "title", t.batch.source), D(u, d);
      },
      [() => Oo(t.batch.source)]
    ), y(i, c);
  }, r = /* @__PURE__ */ Y(() => t.batch.summary), s = /* @__PURE__ */ Y(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ Y(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ Y(() => [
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
      var u = Pv(), d = Qe(u);
      let g;
      var v = h(f(d));
      {
        var p = (L) => {
          var I = xv();
          y(L, I);
        }, x = (L) => {
          var I = kv();
          y(L, I);
        };
        G(v, (L) => {
          e(r).complete ? L(p) : L(x, -1);
        });
      }
      var m = h(d, 2);
      {
        var b = (L) => {
          var I = Sv(), S = h(Qe(I), 2), N = h(f(S));
          a(N), y(L, I);
        }, k = (L) => {
          var I = Mv(), S = h(Qe(I), 2), N = f(S);
          a(N), y(L, I);
        }, E = (L) => {
          var I = Av(), S = h(Qe(I), 2), N = f(S), H = h(N);
          a(H);
          var W = h(H), K = h(S, 2), be = f(K);
          yt(be, 17, () => e(r).problems, (se) => se.name + se.why, (se, me) => {
            var U = Ev(), ie = f(U), ne = f(ie), Z = h(ie, 2), xe = f(Z);
            F(() => {
              D(ne, e(me).name), D(xe, e(me).why);
            }), y(se, U);
          });
          var ae = h(be, 2);
          {
            var le = (se) => {
              var me = Tv(), U = f(me);
              F((ie) => D(U, `and ${ie ?? ""} more`), [
                () => mt(e(r).problem_count - e(r).problems.length)
              ]), y(se, me);
            };
            G(ae, (se) => {
              e(r).problem_count > e(r).problems.length && se(le);
            });
          }
          F(
            (se) => {
              D(N, `${se ?? ""} in `), D(W, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => wl(e(r).problem_count, "file")]
          ), y(L, I);
        };
        G(m, (L) => {
          e(r).complete ? L(b) : e(r).checked ? L(E, -1) : L(k, 1);
        });
      }
      var z = h(m, 2);
      yt(z, 21, () => e(l), ([L, I]) => L, (L, I) => {
        var S = /* @__PURE__ */ Y(() => vr(e(I), 2));
        let N = () => e(S)[0], H = () => e(S)[1];
        var W = Rv(), K = f(W), be = f(K), ae = h(K), le = f(ae);
        F(() => {
          D(be, N()), D(le, H());
        }), y(L, W);
      });
      var O = h(z, 2), B = f(O), R = h(B, 2), P = f(R);
      F(() => {
        g = Je(d, 0, "mark svelte-7wjaef", null, g, { bad: !e(r).complete }), D(P, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), V("click", B, function(...L) {
        t.onread?.apply(this, L);
      }), V("click", R, () => {
        t.onread(), location.assign("/");
      }), y(i, u);
    },
    $$slots: { default: !0 }
  }), Ct();
}
Dt(["click"]);
const Cv = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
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
    const [c, u] = Cv[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = ds(d)[ds(d).indexOf(t) + u];
    else if (d) {
      const g = ds(d);
      i = o[o.indexOf(u > 0 ? g[g.length - 1] : g[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const g = [...a.querySelectorAll("[data-col]")], v = g[g.indexOf(s) + u], p = v ? ds(v) : [];
      i = p.find((x) => x.dataset.current === "true") ?? p[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function ds(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function _o(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function bo(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var Ov = /* @__PURE__ */ T('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Lv = /* @__PURE__ */ T('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Gl(n, t) {
  zt(t, !0);
  let a = te(t, "items", 19, () => []), r = te(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ $(null), o = /* @__PURE__ */ $(0), l = /* @__PURE__ */ $(0);
  It(() => {
    w(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), w(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), _n(() => {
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
  var c = Lv();
  At("pointerdown", en, (d) => e(s) && !e(s).contains(d.target) && r()()), At("scroll", en, () => r()()), At("blur", en, () => r()()), At("keydown", en, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  yt(c, 21, a, (d) => d.label, (d, g) => {
    var v = Ov(), p = f(v), x = f(p);
    F(() => D(x, e(g).label)), V("click", v, () => i(e(g))), y(d, v);
  }), Mn(c, (d) => w(s, d), () => e(s)), un(c, (d) => dn?.(d)), F(() => u = qt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), V("keydown", c, function(...d) {
    Kl?.apply(this, d);
  }), V("contextmenu", c, (d) => d.preventDefault()), oa(1, c, () => _o, () => ({ duration: 140 })), oa(2, c, () => _o, () => ({ duration: 90 })), y(n, c), Ct();
}
Dt(["keydown", "contextmenu", "click"]);
var Nv = /* @__PURE__ */ T('<button class="menu svelte-boz1c"> </button>'), Iv = /* @__PURE__ */ T('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Zo(n, t) {
  zt(t, !0);
  let a = te(t, "no", 3, "Keep reviewing"), r = te(t, "lasting", 3, !1), s = /* @__PURE__ */ $(void 0);
  It(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Iv(), l = f(o), i = f(l), c = f(i), u = h(i, 2);
  Ls(u, () => t.children);
  var d = h(u, 2), g = f(d);
  {
    var v = (b) => {
      var k = Nv(), E = f(k);
      F(() => D(E, a())), V("click", k, function(...z) {
        t.onno?.apply(this, z);
      }), y(b, k);
    };
    G(g, (b) => {
      a() && b(v);
    });
  }
  var p = h(g, 2);
  let x;
  var m = f(p);
  un(o, (b) => dn?.(b)), Mn(o, (b) => w(s, b), () => e(s)), F(() => {
    ce(o, "aria-label", t.title), D(c, t.title), x = Je(p, 1, "menu svelte-boz1c", null, x, { go: !r(), lasting: r() }), D(m, t.yes);
  }), At("cancel", o, (b) => {
    b.preventDefault(), t.onno();
  }), V("click", o, (b) => b.target === e(s) && t.onno()), V("keydown", o, (b) => b.stopPropagation()), V("click", p, function(...b) {
    t.onyes?.apply(this, b);
  }), y(n, o), Ct();
}
Dt(["click", "keydown"]);
const sr = 236, Dv = 300, Dr = 6, so = 8, Sl = 12, Fv = 42, Ei = 58, wu = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function yu(n) {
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
function jv(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = Ti(a, s, r, t)), s = [];
  }, l = yu(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((g) => g.index ?? []));
    a.push({ day: i, top: r, height: Ei, indices: u }), r += Ei;
    for (const d of c) {
      const g = { unit: d, items: d.items, first: !0, last: !0 };
      if (or([g], t) < sr * 0.8) {
        o();
        const x = [[]];
        for (const b of d.items)
          or([{ unit: d, items: x.at(-1) }], t) <= sr && x.push([]), x.at(-1).push(b);
        const m = or([{ unit: d, items: x[0] }], t);
        x.forEach((b, k) => {
          const E = k === x.length - 1;
          r = Ti(a, [{ unit: d, items: b, first: !k, last: E }], r, t, m);
        });
        continue;
      }
      const v = or(s, t), p = or([...s, g], t);
      s.length && p < sr && sr / p > v / sr && o(), s.push(g), or(s, t) <= sr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Br = (n) => n.unit.items.length > 1;
function xu(n, t) {
  return Br(n) || Br(t) ? Sl : Dr;
}
function or(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Dr * (s.items.length - 1) + (Br(s) ? so * 2 : 0), o && (a -= xu(n[o - 1], s));
    for (const l of s.items) r += wu(l);
  }), r ? a / r : 1 / 0;
}
function Ti(n, t, a, r, s = 0) {
  const o = or(t, r), l = s ? Math.min(o, s) : o <= Dv ? o : sr, i = Math.round(l), c = t.some(Br), { first: u, last: d } = t[0], g = c && u ? Fv : 0, v = d ? so : Dr;
  c && n.at(-1)?.panels?.length === 0 && (a += Sl - Dr);
  const p = [], x = [];
  let m = 0;
  t.forEach((k, E) => {
    E && (m += xu(t[E - 1], k));
    const z = Math.round(m);
    if (Br(k) && (m += so), k.items.forEach((O, B) => {
      B && (m += Dr);
      const R = Math.round(m);
      m += wu(O) * l, p.push({ index: O.index, twin: O.twin, x: R, y: g, w: Math.round(m) - R, h: i });
    }), Br(k)) {
      m += so;
      const { g: O, size: B } = k.unit, R = s ? r : Math.round(m) - z;
      x.push({ g: O, size: B, x: z, w: R, h: g + i + v, label: u, last: d });
    }
  });
  const b = g + i + (c ? v : 0);
  return n.push({ top: a, height: b, tiles: p, panels: x }), a + b + (c ? d ? Sl : 0 : Dr);
}
function Bv(n, t, a) {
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
function Hv(n, t, a) {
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
function ku(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const qv = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Ai(n, t, a, r = ku(t)) {
  const s = t.filter((l) => oo[n].has(l, r, a)), o = yu(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function Yv(n) {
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
    const t = Uint8Array.from(atob(n), (H) => H.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, g = r >> 15, v = Math.max(3, g ? c ? 5 : 7 : r & 7), p = Math.max(3, g ? r & 7 : c ? 5 : 7);
    let x = c ? 6 : 5, m = 0;
    const b = (H, W, K) => {
      const be = [];
      for (let ae = 0; ae < W; ae++)
        for (let le = ae ? 0 : 1; le * W < H * (W - ae); le++) {
          const se = t[x + (m >> 1)] >> ((m++ & 1) << 2) & 15;
          be.push((se / 7.5 - 1) * K);
        }
      return be;
    }, k = b(v, p, i), E = b(3, 3, u * 1.25), z = b(3, 3, d * 1.25), O = v / p, B = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), R = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), P = document.createElement("canvas");
    P.width = B, P.height = R;
    const L = P.getContext("2d", { willReadFrequently: !0 }), I = L.createImageData(B, R), S = [], N = [];
    for (let H = 0, W = 0; H < R; H++)
      for (let K = 0; K < B; K++, W += 4) {
        let be = s, ae = o, le = l;
        for (let ie = 0; ie < v; ie++) S[ie] = Math.cos(Math.PI / B * (K + 0.5) * ie);
        for (let ie = 0; ie < p; ie++) N[ie] = Math.cos(Math.PI / R * (H + 0.5) * ie);
        for (let ie = 0, ne = 0; ie < p; ie++)
          for (let Z = ie ? 0 : 1; Z * p < v * (p - ie); Z++, ne++)
            be += k[ne] * S[Z] * N[ie] * 2;
        for (let ie = 0, ne = 0; ie < 3; ie++)
          for (let Z = ie ? 0 : 1; Z < 3 - ie; Z++, ne++) {
            const xe = S[Z] * N[ie] * 2;
            ae += E[ne] * xe, le += z[ne] * xe;
          }
        const se = be - 2 / 3 * ae, me = (3 * be - se + le) / 2, U = me - le;
        I.data[W] = Math.max(0, Math.min(255, Math.round(255 * me))), I.data[W + 1] = Math.max(0, Math.min(255, Math.round(255 * U))), I.data[W + 2] = Math.max(0, Math.min(255, Math.round(255 * se))), I.data[W + 3] = 255;
      }
    return L.putImageData(I, 0, 0), P.toDataURL();
  } catch {
    return null;
  }
}
var Uv = /* @__PURE__ */ T("<span> </span>"), Wv = /* @__PURE__ */ T('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Kv = /* @__PURE__ */ T('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Gv(n, t) {
  zt(t, !0);
  const a = /* @__PURE__ */ Y(() => [
    t.best && "Best",
    mo(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Kv();
  let s, o;
  var l = f(r), i = f(l), c = h(l, 2);
  yt(c, 20, () => e(a), (p) => p, (p, x) => {
    var m = Uv();
    let b;
    var k = f(m);
    F(
      (E) => {
        b = Je(m, 1, "svelte-1q5l86f", null, b, E), D(k, x);
      },
      [
        () => ({ best: x === "Best", hint: x === mo(t.shot) })
      ]
    ), y(p, m);
  });
  var u = h(c, 2), d = f(u);
  {
    var g = (p) => {
      var x = $t("Discard");
      y(p, x);
    }, v = (p) => {
      var x = Wv(), m = Qe(x), b = f(m);
      F(() => D(b, t.shot.old ? "Turned down before" : "Discarded")), y(p, x);
    };
    G(d, (p) => {
      t.kept ? p(g) : p(v, -1);
    });
  }
  F(
    (p, x) => {
      s = Je(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ce(r, "data-shot", t.shot.s), ce(r, "data-at", t.box.index), o = qt(r, "", o, p), ce(l, "aria-label", t.shot.files[0]), ce(i, "src", x), ce(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Vl(t.shot.th)})` : null
      }),
      () => _l(t.shot)
    ]
  ), V("contextmenu", r, function(...p) {
    t.onmenu?.apply(this, p);
  }), V("click", l, function(...p) {
    t.onopen?.apply(this, p);
  }), V("click", u, function(...p) {
    t.onflip?.apply(this, p);
  }), y(n, r), Ct();
}
Dt(["contextmenu", "click"]);
const Su = "photos.theme", Mu = "dark";
function Xl() {
  return document.documentElement.dataset.theme === "light" ? "light" : Mu;
}
function Vv() {
  const n = localStorage.getItem(Su), t = n === "dark" || n === "light" ? n : Mu;
  return document.documentElement.dataset.theme = t, t;
}
function Zl(n) {
  return document.documentElement.dataset.theme = n, localStorage.setItem(Su, n), n;
}
var Xv = /* @__PURE__ */ Nn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Zv = /* @__PURE__ */ Nn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Jv = /* @__PURE__ */ T('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Ml(n, t) {
  zt(t, !0);
  let a = /* @__PURE__ */ $(Nt(Xl()));
  const r = /* @__PURE__ */ Y(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Jv(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Xv();
      y(u, d);
    }, c = (u) => {
      var d = Zv();
      y(u, d);
    };
    G(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  F(() => {
    ce(s, "title", e(r)), ce(s, "aria-label", e(r));
  }), V("click", s, () => w(a, Zl(e(a) === "dark" ? "light" : "dark"), !0)), y(n, s), Ct();
}
Dt(["click"]);
var Qv = /* @__PURE__ */ T('<h1 class="svelte-1i8pk67"> </h1>'), $v = /* @__PURE__ */ T('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Lo(n, t) {
  zt(t, !0);
  let a = te(t, "title", 3, "Add photos"), r = te(t, "children", 3, void 0), s = te(t, "wide", 3, !1), o = te(t, "height", 15, 0);
  var l = $v();
  let i;
  var c = f(l), u = f(c), d = f(u), g = h(u, 2), v = f(g);
  {
    var p = (k) => {
      var E = On(), z = Qe(E);
      Ls(z, r), y(k, E);
    }, x = (k) => {
      var E = Qv(), z = f(E);
      F(() => D(z, a())), y(k, E);
    };
    G(v, (k) => {
      r() ? k(p) : k(x, -1);
    });
  }
  var m = h(g, 2), b = f(m);
  Ml(b, {}), un(c, (k) => dn?.(k)), Jr(() => er(c, "clientHeight", o)), F(() => i = Je(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), V("click", d, () => location.assign("/")), y(n, l), Ct();
}
Dt(["click"]);
var eh = /* @__PURE__ */ T('<span class="hint svelte-nogjv9"> </span>'), th = /* @__PURE__ */ T('<img alt="" decoding="sync" draggable="false"/>'), nh = /* @__PURE__ */ T('<figcaption class="svelte-nogjv9">New</figcaption>'), ah = /* @__PURE__ */ T('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), rh = /* @__PURE__ */ T('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), sh = /* @__PURE__ */ T('<span class="best svelte-nogjv9">Best</span> ', 1), oh = /* @__PURE__ */ T('<span class="which svelte-nogjv9"><!> alike</span>'), lh = /* @__PURE__ */ T('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), ih = /* @__PURE__ */ T('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function ch(n, t) {
  zt(t, !0);
  const a = 15, r = /* @__PURE__ */ Y(() => t.members[t.index]), s = /* @__PURE__ */ Y(() => e(r).twin ?? t.group.find((oe) => oe.twin)?.twin), o = /* @__PURE__ */ Y(() => {
    const oe = t.members.findIndex((Ae) => Ae.g === e(r).g), _e = t.members.filter((Ae) => Ae.g === e(r).g).length, Ve = _e > a ? t.index : oe + Math.floor((_e - 1) / 2), st = Math.max(0, Math.min(Ve - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(st, st + a).map((Ae, Se) => ({ item: Ae, at: st + Se }));
  }), l = /* @__PURE__ */ Y(() => t.members.map((oe, _e) => ({ item: oe, at: _e })).filter(({ item: oe, at: _e }) => Math.abs(_e - t.index) < 2 || oe.g === e(r).g && Math.abs(_e - t.index) < 12));
  let i = /* @__PURE__ */ $(0), c = /* @__PURE__ */ $(0);
  function u(oe) {
    if (!oe.w || !oe.h) return { w: e(i), h: e(c) };
    const _e = Math.min(e(i) / oe.w, e(c) / oe.h);
    return { w: Math.round(oe.w * _e), h: Math.round(oe.h * _e) };
  }
  let d = /* @__PURE__ */ $(null);
  It(() => {
    e(d).showModal(), e(d).focus();
  });
  let g = /* @__PURE__ */ $(null);
  It(() => {
    t.index, e(g)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = ih(), p = f(v), x = f(p), m = f(x), b = h(x, 2), k = f(b), E = h(b, 2);
  {
    var z = (oe) => {
      var _e = eh(), Ve = f(_e);
      F((st) => D(Ve, st), [() => mo(e(r))]), y(oe, _e);
    }, O = /* @__PURE__ */ Y(() => mo(e(r)));
    G(E, (oe) => {
      e(O) && oe(z);
    });
  }
  var B = h(E, 4), R = f(B), P = h(B, 2);
  un(P, (oe) => dn?.(oe));
  var L = h(p, 2), I = f(L);
  un(I, (oe) => dn?.(oe));
  var S = h(I, 2);
  let N;
  var H = f(S);
  yt(H, 21, () => e(l), ({ item: oe, at: _e }) => oe.s, (oe, _e) => {
    let Ve = () => e(_e).item, st = () => e(_e).at;
    const Ae = /* @__PURE__ */ Y(() => u(Ve()));
    var Se = th();
    let Xe, Ue;
    F(
      ($e, lt) => {
        ce(Se, "src", $e), Xe = Je(Se, 1, "svelte-nogjv9", null, Xe, { now: st() === t.index }), Ue = qt(Se, "", Ue, lt);
      },
      [
        () => nv(Ve()),
        () => ({
          width: `${e(Ae).w ?? ""}px`,
          height: `${e(Ae).h ?? ""}px`,
          "background-image": `url(${_l(Ve()) ?? ""})`
        })
      ]
    ), y(oe, Se);
  });
  var W = h(H, 2);
  {
    var K = (oe) => {
      var _e = nh();
      y(oe, _e);
    };
    G(W, (oe) => {
      e(s) && oe(K);
    });
  }
  var be = h(S, 2);
  {
    var ae = (oe) => {
      const _e = /* @__PURE__ */ Y(() => u(e(s)));
      var Ve = ah(), st = f(Ve), Ae = f(st);
      let Se;
      var Xe = h(st, 2), Ue = f(Xe);
      F(
        ($e) => {
          ce(Ae, "src", `/d/${e(s).s ?? ""}.webp?now`), Se = qt(Ae, "", Se, {
            width: `${e(_e).w ?? ""}px`,
            height: `${e(_e).h ?? ""}px`
          }), D(Ue, `Already in your library${$e ?? ""}`);
        },
        [
          () => e(s).t ? `, ${bl(e(s).t.slice(0, 10))}` : ""
        ]
      ), y(oe, Ve);
    };
    G(be, (oe) => {
      e(s) && oe(ae);
    });
  }
  var le = h(be, 2);
  un(le, (oe) => dn?.(oe));
  var se = h(L, 2), me = f(se);
  yt(me, 21, () => e(o), ({ item: oe, at: _e }) => oe.s, (oe, _e) => {
    let Ve = () => e(_e).item, st = () => e(_e).at;
    var Ae = rh();
    let Se;
    var Xe = f(Ae);
    F(
      (Ue) => {
        Se = Je(Ae, 1, "small svelte-nogjv9", null, Se, {
          now: st() === t.index,
          out: !t.kept[Ve().s],
          linked: st() > 0 && t.members[st() - 1].g === Ve().g
        }), ce(Ae, "aria-label", Ve().files[0]), ce(Xe, "src", Ue);
      },
      [() => _l(Ve())]
    ), V("click", Ae, () => t.ongo(st() - t.index)), y(oe, Ae);
  }), Mn(me, (oe) => w(g, oe), () => e(g));
  var U = h(me, 2), ie = f(U);
  {
    var ne = (oe) => {
      var _e = oh(), Ve = f(_e);
      {
        var st = (Se) => {
          var Xe = sh(), Ue = h(Qe(Xe));
          F(() => D(Ue, ` of ${t.group.length ?? ""}`)), y(Se, Xe);
        }, Ae = (Se) => {
          var Xe = $t();
          F((Ue) => D(Xe, `${Ue ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), y(Se, Xe);
        };
        G(Ve, (Se) => {
          t.best ? Se(st) : Se(Ae, -1);
        });
      }
      y(oe, _e);
    };
    G(ie, (oe) => {
      t.group.length > 1 && oe(ne);
    });
  }
  var Z = h(ie, 2);
  let xe;
  var Ie = f(Z), ye = h(Z, 2), Te = f(ye), ze = h(Te), Ge = f(ze), pe = h(ye, 2);
  {
    var Ce = (oe) => {
      var _e = lh();
      V("click", _e, function(...Ve) {
        t.onbest?.apply(this, Ve);
      }), y(oe, _e);
    };
    G(pe, (oe) => {
      t.group.length > 1 && oe(Ce);
    });
  }
  un(U, (oe) => dn?.(oe)), Mn(v, (oe) => w(d, oe), () => e(d)), F(
    (oe, _e, Ve, st) => {
      ce(v, "aria-label", e(r).files[0]), D(m, oe), D(k, `${_e ?? ""}${Ve ?? ""} · ${st ?? ""}`), D(R, `${t.index + 1} of ${t.members.length ?? ""}`), I.disabled = t.index === 0, N = Je(S, 1, "svelte-nogjv9", null, N, { out: !t.kept[e(r).s] }), le.disabled = t.index === t.members.length - 1, xe = Je(Z, 1, "state svelte-nogjv9", null, xe, { gone: !t.kept[e(r).s] }), D(Ie, t.kept[e(r).s] ? "Keeping" : "Discarded"), D(Te, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), D(Ge, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => bl(bu(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => Bn(e(r).bytes)
    ]
  ), At("cancel", v, (oe) => {
    oe.preventDefault(), t.onclose();
  }), At("wheel", v, (oe) => oe.preventDefault()), V("click", P, function(...oe) {
    t.onclose?.apply(this, oe);
  }), V("click", I, () => t.ongo(-1)), er(H, "clientWidth", (oe) => w(i, oe)), er(H, "clientHeight", (oe) => w(c, oe)), V("click", le, () => t.ongo(1)), V("click", ye, function(...oe) {
    t.onflip?.apply(this, oe);
  }), y(n, v), Ct();
}
Dt(["click"]);
var uh = /* @__PURE__ */ T('<button> <span class="size svelte-1bn1j5r"> </span></button>'), dh = /* @__PURE__ */ T('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), fh = /* @__PURE__ */ T('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), vh = /* @__PURE__ */ T("<div><!></div>"), hh = /* @__PURE__ */ T('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), gh = /* @__PURE__ */ T('<div class="row svelte-1bn1j5r"><!> <!></div>'), ph = /* @__PURE__ */ T('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), mh = /* @__PURE__ */ T('<p class="empty svelte-1bn1j5r"> </p>'), _h = /* @__PURE__ */ T('<p class="error svelte-1bn1j5r" role="alert"> </p>'), bh = /* @__PURE__ */ T('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Ri = /* @__PURE__ */ T("<li> </li>"), wh = /* @__PURE__ */ T('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), yh = /* @__PURE__ */ T("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), xh = /* @__PURE__ */ T('<kbd class="svelte-1bn1j5r"> </kbd>'), kh = /* @__PURE__ */ T('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Sh = /* @__PURE__ */ T('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Mh = /* @__PURE__ */ T('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Eh(n, t) {
  zt(t, !0);
  let a = te(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ $([]), o = /* @__PURE__ */ $(Nt({})), l = /* @__PURE__ */ $(!1), i = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $("all"), u = /* @__PURE__ */ $([]), d = /* @__PURE__ */ $(
    0
    // what a key acts on
  ), g = /* @__PURE__ */ $(
    !1
    // drawn round it once a key has been used
  ), v = !1, p = /* @__PURE__ */ $(!1), x = /* @__PURE__ */ $(
    ""
    // "add", "cancel" or "keys"
  ), m = /* @__PURE__ */ $([]), b = /* @__PURE__ */ $(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ $(0), E = /* @__PURE__ */ $(0), z = /* @__PURE__ */ $(800), O = /* @__PURE__ */ $(56);
  const B = /* @__PURE__ */ Y(() => ku(e(s))), R = /* @__PURE__ */ Y(() => new Set([...e(B).values()].filter((J) => J.length > 1).map((J) => Jo(J).s))), P = /* @__PURE__ */ Y(() => jv(e(u), e(k))), L = /* @__PURE__ */ Y(() => e(P).rows.filter((J) => J.top + J.height > e(E) - r && J.top < e(E) + e(z) + r)), I = /* @__PURE__ */ Y(() => {
    const J = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const re of e(s))
      e(o)[re.s] ? (J.keeping += 1, J.bytes += re.bytes, re.k === "video" && (J.videos += 1)) : re.old || (J.discarding += 1);
    return J;
  }), S = /* @__PURE__ */ Y(() => yl(e(I).keeping - e(I).videos, e(I).videos)), N = /* @__PURE__ */ Y(() => Object.keys(oo).map((J) => [
    J,
    e(s).reduce((re, Re) => re + (oo[J].has(Re, e(B), e(o)) ? 1 : 0), 0)
  ]));
  async function H() {
    try {
      w(s, qv((await Un.shots()).shots)), w(o, Object.fromEntries(e(s).map((J) => [J.s, J.keep])), !0), e(l) ? w(u, Ai(e(c), e(s), e(o))) : await ae(K.view ?? e(c)), w(l, !0);
    } catch (J) {
      w(i, J.message, !0);
    }
  }
  const W = "photos.import.places";
  let K = {};
  const be = () => {
    e(l) && (K = {
      ...K,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(W, JSON.stringify(K)));
  };
  _n(() => {
    const J = JSON.parse(sessionStorage.getItem(W) ?? "{}");
    J.of === t.batch.created_at && (K = J), H();
  });
  async function ae(J) {
    be();
    const re = J === e(c) && e(l) ? 0 : K[J] ?? 0;
    w(c, J, !0), w(u, Ai(J, e(s), e(o), e(B))), w(d, 0), w(g, v = !1, !0), await $a(), scrollTo(0, re);
  }
  let le = Promise.resolve();
  function se(J) {
    for (const [re, Re] of J) e(o)[re] = Re;
    le = le.then(async () => {
      try {
        for (const re of [!0, !1]) {
          const Re = J.filter((Oe) => Oe[1] === re).map((Oe) => Oe[0]);
          Re.length && await Un.choose(re ? "keep" : "discard", Re);
        }
        w(i, "");
      } catch (re) {
        await H(), w(i, `That was not saved. ${re.message}`);
      }
    });
  }
  function me(J) {
    const re = J.filter(([Re, Oe]) => e(o)[Re.s] !== Oe).map(([Re, Oe]) => [Re.s, Oe]);
    return re.length ? (w(m, [
      ...e(m),
      re.map(([Re, Oe]) => [Re, !Oe])
    ]), se(re), !0) : !1;
  }
  function U() {
    const J = e(m).at(-1);
    if (!J) return;
    w(m, e(m).slice(0, -1)), se(J);
    const re = e(u).findIndex((Re) => Re.s === J[0][0]);
    re >= 0 && Ie(re);
  }
  const ie = (J, re) => me(e(B).get(J).map((Re) => [Re, re]));
  function ne(J) {
    const re = Jo(e(B).get(J));
    me(e(B).get(J).map((Re) => [Re, Re === re])), e(p) && e(u).includes(re) && Ie(e(u).indexOf(re));
  }
  function Z(J) {
    w(d, J, !0), v = w(p, !0);
  }
  function xe(J) {
    const re = [
      { label: "Open", run: () => Z(e(u).indexOf(J)) },
      {
        label: e(o)[J.s] ? "Discard" : "Keep",
        run: () => me([[J, !e(o)[J.s]]])
      }
    ];
    return e(B).get(J.g).length < 2 ? re : [
      ...re,
      {
        label: "Keep only the best alike",
        run: () => ne(J.g)
      },
      { label: "Keep all alike", run: () => ie(J.g, !0) },
      { label: "Discard all alike", run: () => ie(J.g, !1) }
    ];
  }
  async function Ie(J) {
    w(d, Math.min(Math.max(J, 0), e(u).length - 1), !0), w(g, v = !0, !0), e(
      p
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await $a();
    const re = ye(e(d));
    if (!re) return;
    const Re = e(O) + 30;
    re.top < scrollY ? scrollTo({ top: re.top - 12 }) : re.top + re.height + Re > scrollY + innerHeight - 90 && scrollTo({ top: re.top + re.height + Re - innerHeight + 90 });
  }
  const ye = (J) => e(P).rows.find((re) => re.tiles?.some((Re) => Re.index === J));
  function Te() {
    const J = ye(e(d)), re = J && J.top + e(O) + 30 - scrollY;
    return v && J && re + J.height > e(O) && re < innerHeight;
  }
  function ze(J) {
    if (!J.movementX && !J.movementY) return;
    const re = J.target.closest("[data-shot]");
    re && (w(d, Number(re.dataset.at), !0), v = !0, w(g, !1));
  }
  function Ge(J) {
    if (e(x) || e(b) || !e(u).length || J.altKey || J.metaKey) return;
    const re = J.key.length === 1 ? J.key.toLowerCase() : J.key, Re = e(u)[e(d)];
    if (J.ctrlKey) {
      if (re !== "z") return;
      U();
    } else if (re === "Escape") w(p, !1);
    else if (re === "?") w(x, "keys");
    else if (re === "u") U();
    else {
      if ((re === "Enter" || re === " ") && J.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (pe.has(re)) {
        if (!e(p) && !Te()) Ie(oe());
        else if (e(p) && (re === "ArrowUp" || re === "ArrowDown"))
          Ie(Hv(e(u), e(d), re === "ArrowDown" ? 1 : -1));
        else if (re.startsWith("Arrow")) Ie(Bv(e(P).rows, e(d), re));
        else if (re === "Enter" || re === " ")
          w(p, !e(p)), w(g, !0);
        else if (re === "a") ie(Re.g, !0);
        else if (re === "b") ne(Re.g);
        else if (re === "k") me([[Re, !0]]);
        else if ((re === "x" || re === "Delete") && J.shiftKey) ie(Re.g, !1);
        else if (re === "x" || re === "Delete") {
          const Oe = e(o)[Re.s];
          me([[Re, !Oe]]), Oe && e(p) && Ie(e(d) + 1);
        }
      } else return;
    }
    !e(p) && !J.ctrlKey && re.length === 1 && w(g, v, !0), J.preventDefault();
  }
  const pe = /* @__PURE__ */ new Set([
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
  function Ce(J) {
    const re = J.filter((Re) => e(u)[Re].k === "video").length;
    return yl(J.length - re, re);
  }
  function oe() {
    return e(P).rows.find((re) => re.tiles?.some((Re) => Re.index !== void 0) && re.top >= scrollY)?.tiles.find((re) => re.index !== void 0).index ?? 0;
  }
  function _e(J) {
    const re = e(B).get(J.g), Re = re.filter((nt) => e(o)[nt.s]), Oe = J.size < re.length ? `${J.size} of ${re.length} alike` : `${re.length} alike`;
    return {
      several: re.length > 1,
      says: re.length > 1 ? Oe : "Like one you have",
      twin: re.length > 1 && re.some((nt) => nt.twin) ? "and like one you have" : "",
      keeping: Re.length < re.length ? `keeping ${Re.length ? mt(Re.length) : "none"}` : "",
      best: Re.length === 1 && Re[0] === Jo(re),
      all: Re.length === re.length,
      none: !Re.length
    };
  }
  var Ve = Mh();
  At("keydown", en, Ge), At("pagehide", en, be);
  var st = Qe(Ve);
  Lo(st, {
    wide: !0,
    get height() {
      return e(O);
    },
    set height(J) {
      w(O, J, !0);
    },
    children: (J, re) => {
      var Re = On(), Oe = Qe(Re);
      yt(Oe, 17, () => e(N), ([nt, ht]) => nt, (nt, ht) => {
        var Fe = /* @__PURE__ */ Y(() => vr(e(ht), 2));
        let q = () => e(Fe)[0], he = () => e(Fe)[1];
        var De = On(), We = Qe(De);
        {
          var Ze = (ee) => {
            var ge = uh();
            let He;
            var de = f(ge), Le = h(de), ot = f(Le);
            F(
              (Be) => {
                He = Je(ge, 1, "menu", null, He, { on: e(c) === q() }), ce(ge, "aria-pressed", e(c) === q()), D(de, `${oo[q()].label ?? ""} `), D(ot, Be);
              },
              [() => mt(he())]
            ), V("click", ge, () => ae(q())), y(ee, ge);
          };
          G(We, (ee) => {
            (he() || q() === "all" || q() === e(c)) && ee(Ze);
          });
        }
        y(nt, De);
      }), y(J, Re);
    },
    $$slots: { default: !0 }
  });
  var Ae = h(st, 2);
  let Se;
  var Xe = f(Ae);
  let Ue;
  yt(Xe, 21, () => e(L), (J) => J.top, (J, re) => {
    var Re = On(), Oe = Qe(Re);
    {
      var nt = (Fe) => {
        var q = gh();
        let he;
        var De = f(q);
        yt(De, 17, () => e(re).panels, (Ze) => Ze.x, (Ze, ee) => {
          var ge = vh();
          let He, de;
          var Le = f(ge);
          {
            var ot = (Be) => {
              const et = /* @__PURE__ */ Y(() => _e(e(ee)));
              var gt = fh(), pt = Qe(gt), vt = f(pt), it = f(vt), kt = h(vt, 2);
              {
                var xt = (Rt) => {
                  var Pt = $t();
                  F((Mt) => D(Pt, Mt), [
                    () => [e(et).twin, e(et).keeping].filter(Boolean).join(", ")
                  ]), y(Rt, Pt);
                };
                G(kt, (Rt) => {
                  e(ee).w > 480 && Rt(xt);
                });
              }
              var bt = h(pt, 2);
              {
                var _t = (Rt) => {
                  var Pt = dh(), Mt = Qe(Pt), sn = h(Mt, 2), Vt = h(sn, 2);
                  F(() => {
                    Mt.disabled = e(et).best, sn.disabled = e(et).all, Vt.disabled = e(et).none;
                  }), V("click", Mt, () => ne(e(ee).g)), V("click", sn, () => ie(e(ee).g, !0)), V("click", Vt, () => ie(e(ee).g, !1)), y(Rt, Pt);
                };
                G(bt, (Rt) => {
                  e(et).several && Rt(_t);
                });
              }
              F(() => D(it, e(et).says)), y(Be, gt);
            };
            G(Le, (Be) => {
              e(ee).label && Be(ot);
            });
          }
          F(() => {
            He = Je(ge, 1, "panel svelte-1bn1j5r", null, He, { first: e(ee).label, last: e(ee).last }), de = qt(ge, "", de, {
              left: `${e(ee).x ?? ""}px`,
              width: `${e(ee).w ?? ""}px`,
              height: `${e(ee).h ?? ""}px`
            });
          }), y(Ze, ge);
        });
        var We = h(De, 2);
        yt(We, 17, () => e(re).tiles, (Ze) => Ze.twin ? `twin ${Ze.x}` : e(u)[Ze.index].s, (Ze, ee) => {
          var ge = On(), He = Qe(ge);
          {
            var de = (ot) => {
              var Be = hh();
              let et;
              var gt = f(Be);
              F(() => {
                et = qt(Be, "", et, {
                  left: `${e(ee).x ?? ""}px`,
                  top: `${e(ee).y ?? ""}px`,
                  width: `${e(ee).w ?? ""}px`,
                  height: `${e(ee).h ?? ""}px`
                }), ce(gt, "src", `/t/${e(ee).twin.s ?? ""}.webp?now`);
              }), y(ot, Be);
            }, Le = (ot) => {
              const Be = /* @__PURE__ */ Y(() => e(u)[e(ee).index]);
              {
                let et = /* @__PURE__ */ Y(() => e(R).has(e(Be).s)), gt = /* @__PURE__ */ Y(() => e(g) && e(d) === e(ee).index);
                Gv(ot, {
                  get shot() {
                    return e(Be);
                  },
                  get box() {
                    return e(ee);
                  },
                  get kept() {
                    return e(o)[e(Be).s];
                  },
                  get best() {
                    return e(et);
                  },
                  get focused() {
                    return e(gt);
                  },
                  onopen: () => Z(e(ee).index),
                  onflip: () => me([[e(Be), !e(o)[e(Be).s]]]),
                  onmenu: (pt) => {
                    pt.preventDefault(), w(d, e(ee).index, !0), w(b, { x: pt.clientX, y: pt.clientY, shot: e(Be) });
                  }
                });
              }
            };
            G(He, (ot) => {
              e(ee).twin ? ot(de) : ot(Le, -1);
            });
          }
          y(Ze, ge);
        }), F(() => he = qt(q, "", he, {
          top: `${e(re).top ?? ""}px`,
          height: `${e(re).height ?? ""}px`
        })), y(Fe, q);
      }, ht = (Fe) => {
        var q = ph();
        let he;
        var De = f(q), We = h(De), Ze = f(We);
        F(
          (ee, ge) => {
            he = qt(q, "", he, { top: `${e(re).top ?? ""}px` }), D(De, `${ee ?? ""} `), D(Ze, ge);
          },
          [
            () => bl(e(re).day),
            () => Ce(e(re).indices)
          ]
        ), y(Fe, q);
      };
      G(Oe, (Fe) => {
        e(re).tiles ? Fe(nt) : Fe(ht, -1);
      });
    }
    y(J, Re);
  });
  var $e = h(Xe, 2);
  {
    var lt = (J) => {
      var re = mh(), Re = f(re);
      F(() => D(Re, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), y(J, re);
    };
    G($e, (J) => {
      e(l) && !e(u).length && J(lt);
    });
  }
  var wt = h(Ae, 2);
  {
    var Ne = (J) => {
      var re = bh(), Re = f(re);
      {
        var Oe = (ot) => {
          var Be = _h(), et = f(Be);
          F(() => D(et, e(i) || a())), y(ot, Be);
        };
        G(Re, (ot) => {
          (e(i) || a()) && ot(Oe);
        });
      }
      var nt = h(Re, 2), ht = f(nt);
      let Fe;
      var q = h(f(ht)), he = f(q), De = h(q, 4);
      let We;
      var Ze = f(De), ee = h(ht, 2), ge = h(ee, 2), He = h(ge, 2), de = h(He, 2), Le = f(de);
      un(nt, (ot) => dn?.(ot)), F(
        (ot, Be, et) => {
          Fe = qt(ht, "", Fe, ot), D(he, Be), We = Je(De, 1, "svelte-1bn1j5r", null, We, { some: e(I).discarding }), D(Ze, et), He.disabled = !e(m).length, de.disabled = !e(l), D(Le, e(S) ? `Add ${e(S)}` : "Finish");
        },
        [
          () => ({ "--digits": `${mt(e(s).length).length ?? ""}ch` }),
          () => mt(e(I).keeping),
          () => mt(e(I).discarding)
        ]
      ), V("click", ee, () => w(x, "cancel")), V("click", ge, () => w(x, "keys")), V("click", He, U), V("click", de, () => w(x, "add")), y(J, re);
    };
    G(wt, (J) => {
      (e(l) || e(i)) && J(Ne);
    });
  }
  var Ye = h(wt, 2);
  {
    var ue = (J) => {
      {
        let re = /* @__PURE__ */ Y(() => xe(e(b).shot));
        Gl(J, {
          get x() {
            return e(b).x;
          },
          get y() {
            return e(b).y;
          },
          get items() {
            return e(re);
          },
          onclose: () => w(b, null)
        });
      }
    };
    G(Ye, (J) => {
      e(b) && J(ue);
    });
  }
  var ve = h(Ye, 2);
  {
    var Me = (J) => {
      const re = /* @__PURE__ */ Y(() => e(B).get(e(u)[e(d)].g));
      {
        let Re = /* @__PURE__ */ Y(() => e(R).has(e(u)[e(d)].s));
        ch(J, {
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
            return e(Re);
          },
          get group() {
            return e(re);
          },
          ongo: (Oe) => Ie(e(d) + Oe),
          onflip: () => me([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => ne(e(u)[e(d)].g),
          onclose: () => w(p, !1)
        });
      }
    };
    G(ve, (J) => {
      e(p) && e(u)[e(d)] && J(Me);
    });
  }
  var ke = h(ve, 2);
  {
    var dt = (J) => {
      {
        let re = /* @__PURE__ */ Y(() => e(S) ? `Add ${e(S)}?` : "Finish without adding any?"), Re = /* @__PURE__ */ Y(() => e(S) ? `Add ${e(S)}` : "Finish");
        Zo(J, {
          get title() {
            return e(re);
          },
          get yes() {
            return e(Re);
          },
          onno: () => w(x, ""),
          onyes: async () => {
            w(x, ""), await le, t.onadd();
          },
          children: (Oe, nt) => {
            var ht = wh(), Fe = f(ht);
            {
              var q = (ge) => {
                var He = Ri(), de = f(He);
                F((Le) => D(de, `${Le ?? ""} will be copied into the library.`), [() => Bn(e(I).bytes)]), y(ge, He);
              };
              G(Fe, (ge) => {
                e(S) && ge(q);
              });
            }
            var he = h(Fe, 2);
            {
              var De = (ge) => {
                var He = Ri(), de = f(He);
                F((Le) => D(de, `The ${Le ?? ""} discarded will be remembered as turned down.`), [() => mt(e(I).discarding)]), y(ge, He);
              };
              G(he, (ge) => {
                e(I).discarding && ge(De);
              });
            }
            var We = h(he, 2), Ze = h(f(We)), ee = f(Ze);
            F(
              (ge) => {
                ce(Ze, "title", t.batch.source), D(ee, ge);
              },
              [() => Oo(t.batch.source)]
            ), y(Oe, ht);
          },
          $$slots: { default: !0 }
        });
      }
    }, ft = (J) => {
      Zo(J, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => w(x, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (re, Re) => {
          var Oe = yh();
          y(re, Oe);
        },
        $$slots: { default: !0 }
      });
    }, St = (J) => {
      Zo(J, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => w(x, ""),
        onyes: () => w(x, ""),
        children: (re, Re) => {
          var Oe = Sh(), nt = Qe(Oe);
          yt(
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
            ([ht, Fe]) => ht,
            (ht, Fe) => {
              var q = /* @__PURE__ */ Y(() => vr(Fe, 2));
              let he = () => e(q)[0], De = () => e(q)[1];
              var We = kh(), Ze = Qe(We);
              yt(Ze, 20, () => he().split(" "), (He) => He, (He, de) => {
                var Le = xh(), ot = f(Le);
                F(() => D(ot, de)), y(He, Le);
              });
              var ee = h(Ze, 2), ge = f(ee);
              F(() => D(ge, De())), y(ht, We);
            }
          ), y(re, Oe);
        },
        $$slots: { default: !0 }
      });
    };
    G(ke, (J) => {
      e(x) === "add" ? J(dt) : e(x) === "cancel" ? J(ft, 1) : e(x) === "keys" && J(St, 2);
    });
  }
  F(() => {
    Se = qt(Ae, "", Se, { "padding-top": `${e(O) + 30}px` }), Ue = qt(Xe, "", Ue, { height: `${e(P).height ?? ""}px` });
  }), Bf("y", () => e(E), (J) => w(E, J, !0)), hu("innerHeight", (J) => w(z, J, !0)), V("pointermove", Xe, ze), er(Xe, "clientWidth", (J) => w(k, J)), y(n, Ve), Ct();
}
Dt(["click", "pointermove"]);
var Th = /* @__PURE__ */ T('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Ah = /* @__PURE__ */ T('<div class="drive none svelte-n43wxv"> </div>'), Rh = /* @__PURE__ */ T('<p class="error svelte-n43wxv" role="alert"> </p>'), Ph = /* @__PURE__ */ T(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function zh(n, t) {
  zt(t, !0);
  let a = te(t, "error", 3, ""), r = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // until the first answer
  ), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $(""), c = /* @__PURE__ */ $(void 0);
  async function u() {
    w(s, (await Un.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  _n(() => {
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
  async function g(v) {
    w(l, v, !0), w(i, ""), await t.onscan(v), w(l, "");
  }
  Wl(n, {
    title: "Where are the new photos?",
    children: (v, p) => {
      var x = Ph(), m = h(Qe(x), 2);
      yt(
        m,
        17,
        () => e(s) ?? [],
        (S) => S.path,
        (S, N) => {
          var H = Th(), W = h(f(H), 2), K = f(W), be = f(K), ae = h(K, 2), le = f(ae), se = h(W, 2), me = f(se);
          F(
            (U, ie) => {
              H.disabled = !!e(l), ce(H, "title", e(N).path), D(be, e(N).label || "Card"), D(le, `${U ?? ""} · ${ie ?? ""} on it`), D(me, e(l) === e(N).path ? "Starting…" : "Find new photos");
            },
            [
              () => Oo(e(N).path, 40),
              () => Bn(e(N).used)
            ]
          ), V("click", H, () => g(e(N).path)), y(S, H);
        },
        (S) => {
          var N = Ah(), H = f(N);
          F(() => D(H, e(s) ? "Put a card in and it will show up here." : "")), y(S, N);
        }
      );
      var b = h(m, 2), k = h(f(b), 2), E = f(k);
      Cl(E);
      var z = h(E, 2), O = f(z), B = h(z, 2);
      let R;
      var P = f(B);
      Mn(B, (S) => w(c, S), () => e(c));
      var L = h(b, 2);
      {
        var I = (S) => {
          var N = Rh(), H = f(N);
          F(() => D(H, e(i) || a())), y(S, N);
        };
        G(L, (S) => {
          (e(i) || a()) && S(I);
        });
      }
      F(
        (S, N) => {
          ce(E, "title", e(r)), z.disabled = e(o), D(O, e(o) ? "Choosing…" : "Choose…"), R = Je(B, 1, "menu", null, R, S), B.disabled = N, D(P, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), At("submit", b, (S) => {
        S.preventDefault(), g(e(r));
      }), Es(E, () => e(r), (S) => w(r, S)), V("click", z, d), y(v, x);
    },
    $$slots: { default: !0 }
  }), Ct();
}
Dt(["click"]);
var Ch = /* @__PURE__ */ T('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Oh = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Lh = /* @__PURE__ */ T('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Nh = /* @__PURE__ */ T('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Ih = /* @__PURE__ */ T('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Dh = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Fh = /* @__PURE__ */ T('<button class="menu">Cancel import</button>'), jh = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Bh = /* @__PURE__ */ T('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Hh = /* @__PURE__ */ T('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function qh(n, t) {
  zt(t, !0);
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
  ], s = /* @__PURE__ */ Y(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ Y(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ Y(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ Y(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ Y(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (x) => e(c) ? Bn(x) : mt(x), d = /* @__PURE__ */ Y(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), g = /* @__PURE__ */ Y(() => e(d) > 0.05 ? rv(e(l).left) : ""), v = /* @__PURE__ */ Y(() => r.filter(([x]) => x === "new" || t.batch?.counts[x])), p = /* @__PURE__ */ Y(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ Y(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Wl(n, {
      get title() {
        return e(x);
      },
      children: (m, b) => {
        var k = Hh(), E = Qe(k), z = f(E), O = h(E, 2);
        {
          var B = (R) => {
            var P = Bh(), L = Qe(P);
            Ms(L, () => e(i), (U) => {
              var ie = Ch();
              let ne;
              var Z = f(ie);
              let xe;
              F(
                (Ie) => {
                  ne = Je(ie, 1, "track svelte-1p70u5a", null, ne, { unknown: t.running && !e(d) }), ce(ie, "aria-label", a[e(o)[e(i)]]), ce(ie, "aria-valuenow", Ie), xe = qt(Z, "", xe, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), y(U, ie);
            });
            var I = h(L, 2), S = f(I), N = f(S), H = h(S, 2), W = f(H), K = h(I, 2);
            yt(K, 22, () => e(o), (U) => U, (U, ie, ne) => {
              var Z = Lh();
              let xe;
              var Ie = f(Z), ye = f(Ie);
              {
                var Te = (Ge) => {
                  var pe = Oh();
                  y(Ge, pe);
                };
                G(ye, (Ge) => {
                  e(ne) < e(i) && Ge(Te);
                });
              }
              var ze = h(Ie);
              F(() => {
                ce(Z, "aria-current", e(ne) === e(i) ? "step" : void 0), xe = Je(Z, 1, "svelte-1p70u5a", null, xe, {
                  done: e(ne) < e(i),
                  now: e(ne) === e(i),
                  still: !t.running
                }), D(ze, ` ${a[ie] ?? ""}`);
              }), y(U, Z);
            });
            var be = h(K, 2);
            {
              var ae = (U) => {
                var ie = Ih(), ne = f(ie), Z = f(ne), xe = f(Z), Ie = h(Z), ye = f(Ie), Te = h(ne, 2);
                yt(Te, 17, () => e(v), ([ze, Ge]) => ze, (ze, Ge) => {
                  var pe = /* @__PURE__ */ Y(() => vr(e(Ge), 2));
                  let Ce = () => e(pe)[0], oe = () => e(pe)[1];
                  var _e = Nh(), Ve = f(_e), st = f(Ve), Ae = h(Ve), Se = f(Ae);
                  F(
                    (Xe) => {
                      Je(_e, 1, zo(Ce()), "svelte-1p70u5a"), D(st, Xe), D(Se, oe());
                    },
                    [
                      () => t.batch?.files ? mt(t.batch.counts[Ce()] ?? 0) : "–"
                    ]
                  ), y(ze, _e);
                }), F(
                  (ze, Ge) => {
                    D(xe, ze), D(ye, `found${Ge ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? mt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Bn(t.batch.bytes)}` : ""
                  ]
                ), y(U, ie);
              };
              G(be, (U) => {
                e(s) || U(ae);
              });
            }
            var le = h(be, 2);
            {
              var se = (U) => {
                var ie = Dh(), ne = h(f(ie), 2);
                V("click", ne, function(...Z) {
                  t.onstop?.apply(this, Z);
                }), y(U, ie);
              }, me = (U) => {
                var ie = jh(), ne = f(ie);
                let Z;
                var xe = f(ne), Ie = h(ne, 2);
                {
                  var ye = (ze) => {
                    var Ge = Fh();
                    V("click", Ge, function(...pe) {
                      t.oncancel?.apply(this, pe);
                    }), y(ze, Ge);
                  };
                  G(Ie, (ze) => {
                    e(s) || ze(ye);
                  });
                }
                var Te = h(Ie, 2);
                F(
                  (ze) => {
                    Z = Je(ne, 1, "svelte-1p70u5a", null, Z, ze), D(xe, e(p));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(p)) })
                  ]
                ), V("click", Te, function(...ze) {
                  t.oncontinue?.apply(this, ze);
                }), y(U, ie);
              };
              G(le, (U) => {
                t.running ? U(se) : U(me, -1);
              });
            }
            F(
              (U) => {
                D(N, `${U ?? ""} `), D(W, t.running ? e(g) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), y(R, P);
          };
          G(O, (R) => {
            t.running !== "drop" && R(B);
          });
        }
        F(
          (R) => {
            ce(E, "title", t.batch?.source), D(z, `${R ?? ""} `);
          },
          [
            () => t.batch ? Oo(t.batch.source, 72) : ""
          ]
        ), y(m, k);
      },
      $$slots: { default: !0 }
    });
  }
  Ct();
}
Dt(["click"]);
var Yh = /* @__PURE__ */ T('<p class="quiet svelte-1aecffl"> </p>'), Uh = /* @__PURE__ */ T("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Wh = /* @__PURE__ */ T('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Kh(n, t) {
  zt(t, !0);
  let a = /* @__PURE__ */ $(null), r = /* @__PURE__ */ $("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ $(Nt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ Y(() => e(a)?.batch ?? null), i = /* @__PURE__ */ Y(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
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
    } catch (b) {
      await c(), w(r, b.message, !0);
    }
  }
  It(() => {
    const m = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], b = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = m ? `${m}…` : b ?? "Add photos";
  }), _n(() => {
    let m = 0;
    const b = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), m = setTimeout(b, e(a)?.running ? 600 : 5e3);
    };
    return b(), () => clearTimeout(m);
  });
  function d() {
    w(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var g = On(), v = Qe(g);
  {
    var p = (m) => {
      {
        let b = /* @__PURE__ */ Y(() => e(a).error || e(r));
        Eh(m, {
          get batch() {
            return e(l);
          },
          onadd: () => u(Un.add),
          oncancel: () => u(Un.drop),
          get error() {
            return e(b);
          }
        });
      }
    }, x = (m) => {
      var b = Wh(), k = Qe(b);
      Lo(k, {});
      var E = h(k, 2), z = f(E);
      {
        var O = (I) => {
          var S = Yh(), N = f(S);
          F(() => D(N, e(r) || "Loading…")), y(I, S);
        }, B = (I) => {
          var S = Uh();
          y(I, S);
        }, R = (I) => {
          {
            let S = /* @__PURE__ */ Y(() => e(r) || e(a).error);
            zh(I, {
              onscan: (N) => u(() => Un.scan(N)),
              get error() {
                return e(S);
              }
            });
          }
        }, P = (I) => {
          zv(I, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, L = (I) => {
          {
            let S = /* @__PURE__ */ Y(() => e(i) === "start" ? null : e(l)), N = /* @__PURE__ */ Y(() => e(r) || e(a).error);
            qh(I, {
              get batch() {
                return e(S);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(N);
              },
              onstop: () => u(Un.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Un.add() : Un.scan()),
              oncancel: () => u(Un.drop)
            });
          }
        };
        G(z, (I) => {
          e(a) === null ? I(O) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? I(R, 2) : e(i) === "done" && !e(a).running ? I(P, 3) : I(L, -1) : I(B, 1);
        });
      }
      y(m, b);
    };
    G(v, (m) => {
      e(i) === "review" && !e(a).running ? m(p) : m(x, -1);
    });
  }
  y(n, g), Ct();
}
class Gh {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Ic(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Vh = /\(.+\)/, Xh = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Zh extends Gh {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = Vh.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Xh.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => hf(s, "change", o)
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
function Eu(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Vr.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Jl(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function Jh(n) {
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
function Qh(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function Tu(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && Qh(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const Zs = (n, t = jt, a = jt, r = jt, s = jt) => {
  var o = $h(), l = f(o), i = f(l), c = h(l, 2), u = f(c), d = f(u), g = h(u, 2), v = f(g);
  F(
    (p, x) => {
      Je(l, 1, zo(t()), "svelte-1vgp6n7"), D(i, a()), D(d, p), D(v, x);
    },
    [
      () => r() === void 0 ? "…" : mt(r()),
      () => r() === void 0 ? "" : Bn(s())
    ]
  ), y(n, o);
};
var $h = /* @__PURE__ */ T('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), eg = /* @__PURE__ */ T('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function tg(n, t) {
  zt(t, !0);
  let a = te(t, "counts", 3, null), r = te(t, "files", 3, null), s = te(t, "filesAt", 3, null), o = te(t, "stale", 3, !1), l = te(t, "busy", 3, !1);
  const i = /* @__PURE__ */ Y(() => r() === "loading");
  var c = eg(), u = f(c);
  let d;
  var g = h(f(u), 2), v = f(g);
  Zs(v, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var p = h(v, 2);
  Zs(p, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var x = h(u, 2), m = h(f(x), 2), b = f(m);
  let k;
  var E = f(b);
  Zs(E, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var z = h(E, 2);
  Zs(z, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var O = h(b, 2), B = f(O), R = h(m, 2);
  let P;
  var L = f(R);
  {
    var I = (W) => {
      var K = $t("This can take half a minute.");
      y(W, K);
    }, S = (W) => {
      var K = $t("Rules changed since this count. Recounting can take half a minute.");
      y(W, K);
    }, N = (W) => {
      var K = $t();
      F(() => D(K, `Saved rules only, counted at ${s() ?? ""}.`)), y(W, K);
    }, H = (W) => {
      var K = $t("Not counted yet.");
      y(W, K);
    };
    G(L, (W) => {
      e(i) ? W(I) : o() ? W(S, 1) : r() ? W(N, 2) : W(H, -1);
    });
  }
  F(() => {
    d = Je(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Je(b, 1, "svelte-1vgp6n7", null, k, { outdated: o() || e(i) }), O.disabled = e(i), D(B, e(i) ? "Counting…" : "Recount"), P = Je(R, 1, "svelte-1vgp6n7", null, P, { stale: o() });
  }), V("click", O, function(...W) {
    t.onfiles?.apply(this, W);
  }), y(n, c), Ct();
}
Dt(["click"]);
function Au(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function ng(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function ag(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Ru(n, t) {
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
var rg = /* @__PURE__ */ T('<span class="badge"> </span>'), sg = /* @__PURE__ */ T('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), og = /* @__PURE__ */ T('<button class="link">Name people</button>'), lg = /* @__PURE__ */ T('<button class="link">Clear</button>'), ig = /* @__PURE__ */ T('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), cg = /* @__PURE__ */ T('<span class="n"> </span>'), ug = /* @__PURE__ */ T('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), dg = /* @__PURE__ */ T('<p class="quiet svelte-19tg5h7"> </p>'), fg = /* @__PURE__ */ T('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), vg = /* @__PURE__ */ T('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Pu(n, t) {
  zt(t, !0);
  let a = te(t, "dimensions", 19, () => []), r = te(t, "filters", 19, () => ({})), s = te(t, "onfilter", 3, () => {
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
    const [B, R] = [
      l[a()[O - 1]?.name],
      l[a()[O].name]
    ];
    return B !== void 0 && R !== void 0 && B !== R;
  };
  let c = /* @__PURE__ */ $(Nt(Ci)), u = /* @__PURE__ */ $("");
  const d = (O) => r()[O] ?? [], g = /* @__PURE__ */ Y(() => a().find((O) => O.name === e(c)) ?? a().find((O) => d(O.name).length > 0) ?? a().find(({ one: O, options: B }) => !O && B.length > 3) ?? // a list worth a look
  a()[0]), v = /* @__PURE__ */ Y(() => e(u).trim().toLowerCase().split(/\s+/)), p = /* @__PURE__ */ Y(() => (e(g)?.options ?? []).filter((O) => e(v).every((B) => O.label.toLowerCase().includes(B))));
  function x(O) {
    w(c, Ci = O, !0), w(u, "");
  }
  function m(O) {
    O.key !== "Escape" || !e(u) || (O.preventDefault(), O.stopPropagation(), w(u, ""));
  }
  var b = vg(), k = f(b);
  yt(k, 23, a, (O) => O.name, (O, B, R, P) => {
    const L = /* @__PURE__ */ Y(() => d(e(B).name).length);
    var I = sg();
    let S;
    var N = f(I), H = f(N), W = h(N, 2);
    {
      var K = (be) => {
        var ae = rg(), le = f(ae);
        F(() => D(le, e(L))), y(be, ae);
      };
      G(W, (be) => {
        e(L) && be(K);
      });
    }
    F(
      (be) => {
        S = Je(I, 1, "item kind svelte-19tg5h7", null, S, be), ce(I, "aria-selected", e(B) === e(g)), ce(I, "data-current", e(B) === e(g)), D(H, e(B).title);
      },
      [
        () => ({
          here: e(B) === e(g),
          starts: i(e(R))
        })
      ]
    ), V("click", I, () => x(e(B).name)), y(O, I);
  });
  var E = h(k, 2);
  {
    var z = (O) => {
      var B = fg(), R = f(B), P = f(R), L = f(P), I = h(P, 2);
      {
        var S = (le) => {
          var se = og();
          V("click", se, () => location.assign("/people")), y(le, se);
        };
        G(I, (le) => {
          e(g).name === "person" && !gn && le(S);
        });
      }
      var N = h(I, 2);
      {
        var H = (le) => {
          var se = lg();
          V("click", se, () => s()(e(g).name, [])), y(le, se);
        }, W = /* @__PURE__ */ Y(() => d(e(g).name).length);
        G(N, (le) => {
          e(W) && le(H);
        });
      }
      var K = h(R, 2);
      {
        var be = (le) => {
          var se = ig();
          F(() => ce(se, "aria-label", `Search ${e(g).title ?? ""}`)), V("keydown", se, m), Es(se, () => e(u), (me) => w(u, me)), y(le, se);
        };
        G(K, (le) => {
          e(g).options.length > o && le(be);
        });
      }
      var ae = h(K, 2);
      yt(
        ae,
        21,
        () => e(p),
        (le) => le.value,
        (le, se) => {
          const me = /* @__PURE__ */ Y(() => ng(e(g), r(), e(se).value));
          var U = ug();
          let ie;
          var ne = f(U), Z = h(ne, 2), xe = f(Z), Ie = h(Z, 2);
          {
            var ye = (Te) => {
              var ze = cg(), Ge = f(ze);
              F((pe) => D(Ge, pe), [() => mt(e(se).count)]), y(Te, ze);
            };
            G(Ie, (Te) => {
              e(se).count !== null && Te(ye);
            });
          }
          F(() => {
            ie = Je(U, 1, "item", null, ie, { on: e(me) }), ce(U, "role", e(g).one ? "radio" : "checkbox"), ce(U, "aria-checked", e(me)), ce(U, "title", e(se).label), Je(ne, 1, zo(e(g).one ? "tickmark" : "box")), D(xe, e(se).label);
          }), V("click", U, () => s()(e(g).name, ag(e(g), r(), e(se).value))), y(le, U);
        },
        (le) => {
          var se = dg(), me = f(se);
          F((U) => D(me, U), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), y(le, se);
        }
      ), F(() => {
        ce(B, "aria-label", e(g).title), D(L, e(g).title), ce(ae, "role", e(g).one ? "radiogroup" : null), ce(ae, "aria-label", e(g).one ? e(g).title : null);
      }), y(O, B);
    };
    G(E, (O) => {
      e(g) && O(z);
    });
  }
  y(n, b), Ct();
}
Dt(["click", "keydown"]);
const zu = "photolib.mix";
function hg(n, t) {
  return n[t.name] ?? t.start;
}
function gg(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function Cu(n) {
  return Object.keys(n).length > 0;
}
function pg(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function mg(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function _g(n, t = Math.random) {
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
    const n = JSON.parse(localStorage.getItem(zu) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function wg(n) {
  try {
    localStorage.setItem(zu, JSON.stringify(n));
  } catch {
  }
  return n;
}
var yg = /* @__PURE__ */ T('<button class="link">Reset</button>'), xg = /* @__PURE__ */ T('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), kg = /* @__PURE__ */ T('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), Sg = /* @__PURE__ */ T('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Ou(n, t) {
  zt(t, !0);
  let a = te(t, "groups", 19, () => []), r = te(t, "mix", 19, () => ({})), s = te(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ $(Nt({ ...r() }));
  const l = pu((k) => s()(k), 220);
  Hf(() => l.now(si(e(o))));
  const i = /* @__PURE__ */ Y(() => a().flatMap((k) => k.sliders));
  function c(k, E) {
    w(o, gg(e(o), k, E), !0), l(si(e(o)));
  }
  function u(k) {
    w(o, k, !0), l.now(k);
  }
  var d = Sg(), g = f(d), v = h(f(g), 2), p = h(v, 2);
  {
    var x = (k) => {
      var E = yg();
      V("click", E, () => u({})), y(k, E);
    }, m = /* @__PURE__ */ Y(() => Cu(e(o)));
    G(p, (k) => {
      e(m) && k(x);
    });
  }
  var b = h(g, 2);
  yt(b, 21, a, (k) => k.title, (k, E) => {
    var z = kg(), O = f(z), B = f(O), R = h(O, 2);
    yt(R, 17, () => e(E).sliders, (P) => P.name, (P, L) => {
      const I = /* @__PURE__ */ Y(() => hg(e(o), e(L)));
      var S = xg();
      let N;
      var H = f(S), W = f(H), K = h(H, 2);
      let be;
      var ae = f(K);
      F(
        (le) => {
          ce(S, "title", e(L).about), N = Je(S, 1, "svelte-1t49skv", null, N, { moved: e(L).name in e(o) }), D(W, e(L).label), be = qt(K, "", be, { "--at": (e(I) + 100) / 200 }), Oa(ae, e(I)), ce(ae, "aria-label", e(L).label), ce(ae, "aria-valuetext", le);
        },
        [
          () => e(I) === 0 ? "Not counted" : `${Math.abs(e(I))}% ${e(I) < 0 ? "less" : "more"}`
        ]
      ), V("input", ae, (le) => c(e(L), le.currentTarget.valueAsNumber)), V("dblclick", ae, () => c(e(L), e(L).start)), y(P, S);
    }), F(() => D(B, e(E).title)), y(k, z);
  }), V("click", v, () => u(_g(e(i)))), y(n, d), Ct();
}
Dt(["click", "input", "dblclick"]);
var Mg = /* @__PURE__ */ T('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function fs(n, t) {
  zt(t, !0);
  let a = te(t, "left", 3, 0), r = /* @__PURE__ */ $(null);
  _n(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Mg();
  let o;
  var l = f(s);
  Ls(l, () => t.children), Mn(s, (i) => w(r, i), () => e(r)), un(s, (i) => dn?.(i)), F(() => {
    ce(s, "aria-label", t.label), o = qt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), V("keydown", s, function(...i) {
    Kl?.apply(this, i);
  }), oa(1, s, () => _o, () => ({ duration: 180 })), oa(2, s, () => _o, () => ({ duration: 110 })), y(n, s), Ct();
}
Dt(["keydown"]);
var Eg = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), Tg = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), Ag = /* @__PURE__ */ T('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Rg = /* @__PURE__ */ T("<!> <!>", 1), Pg = /* @__PURE__ */ T('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), zg = /* @__PURE__ */ T('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Lu(n, t) {
  zt(t, !0);
  let a = te(t, "offered", 3, null), r = te(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = te(t, "none", 3, !1), o = te(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ Y(() => a()?.levels ?? []), i = /* @__PURE__ */ Y(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ $(null);
  function u(z) {
    const O = { ...t.stacking, ...z };
    r().photos > 0 ? w(c, O, !0) : o()(O);
  }
  function d(z) {
    z !== e(i) && u({ level: z === a().default ? null : z });
  }
  var g = zg(), v = f(g), p = h(f(v), 2);
  let x;
  var m = h(v, 2);
  {
    var b = (z) => {
      var O = Rg(), B = Qe(O);
      {
        var R = (I) => {
          var S = Tg(), N = h(f(S), 2);
          yt(N, 21, () => e(l), (K) => K.value, (K, be) => {
            var ae = Eg();
            let le;
            var se = f(ae);
            F(() => {
              le = Je(ae, 1, "segment", null, le, { on: e(be).value === e(i) }), ce(ae, "aria-checked", e(be).value === e(i)), D(se, e(be).label);
            }), V("click", ae, () => d(e(be).value)), y(K, ae);
          });
          var H = h(N, 2), W = f(H);
          F((K) => D(W, K), [
            () => e(l).find((K) => K.value === e(i))?.hint ?? ""
          ]), y(I, S);
        };
        G(B, (I) => {
          e(l).length && I(R);
        });
      }
      var P = h(B, 2);
      {
        var L = (I) => {
          var S = Ag();
          y(I, S);
        };
        G(P, (I) => {
          s() && I(L);
        });
      }
      y(z, O);
    };
    G(m, (z) => {
      t.stacking.on && z(b);
    });
  }
  var k = h(m, 2);
  {
    var E = (z) => {
      var O = Pg(), B = f(O), R = f(B), P = h(B, 2), L = f(P), I = h(L, 2);
      F(
        (S) => D(R, `This clears your selection of ${S ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => mt(r().photos)]
      ), V("click", L, () => w(c, null)), V("click", I, () => {
        const S = e(c);
        w(c, null), o()(S);
      }), y(z, O);
    };
    G(k, (z) => {
      e(c) && z(E);
    });
  }
  F(() => {
    ce(v, "aria-checked", t.stacking.on), x = Je(p, 1, "switch", null, x, { on: t.stacking.on });
  }), V("click", v, () => u({ on: !t.stacking.on })), y(n, g), Ct();
}
Dt(["click"]);
const cn = 4, $r = 220, Nu = 380, yo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Oi = 384, Cg = 0.9;
function Og(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= Oi ? !1 : Math.max(t, a) * r >= Oi * Cg;
}
const Lg = 3;
function Iu(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (yo[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function No(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Ql = 28, El = 34, Ng = 24, xo = 28, Du = 14, Li = 6, Ig = 2, Dg = 0.375, Fg = 0.95, jg = 2e-3, Bg = 0.01, Hg = 0.12, qg = 960, Yg = 0.02, Ug = 800, Wg = 640, Kg = 1.5, Gg = 3, $l = 8;
function Na(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + $l && s < n.length; s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Ni = 2 ** 20;
function Vg(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && t > 0 ? Na(n, t - 1, s) : void 0;
  for (let g = t; g < n.length; g++) {
    const v = Math.round(No(n[g]) * Ni) / Ni, p = s ? Na(n, g, s) : u;
    l[g - t + 1] = l[g - t] + v, i[g - t + 1] = i[g - t] + v * Iu(r, n[g]), c[g - t + 1] = c[g - t] + (p === u ? 0 : 1), u = p;
  }
  const d = (g, v) => c[v - t] - c[g - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (g, v) => l[v - t] - l[g - t],
    /** How many days start from `a` up to `b`. */
    started: d,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (g) => d(g, g + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(g, v) {
      const p = d(g + 1, v), x = o ? (xo + cn) * d(g, v) + Du * p : (Ql - cn) * p;
      return (a - cn * (v - g - 1) - x + i[v - t] - i[g - t]) / (l[v - t] - l[g - t]);
    }
  };
}
function Xg(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let m = n, b; m < t; m = b) {
    for (b = m + 1; b < t && !l(b); ) b++;
    (s || !l(m) || o(m, b) < a * Fg) && u.fill(1, m - n, b - n);
  }
  const d = (m) => m === n || m === t || l(m) || u[m - n] === 1, g = new Float64Array(c + 1).fill(1 / 0), v = new Int32Array(c + 1), p = new Uint8Array(c + 1);
  g[0] = 0;
  for (let m = n + 1; m <= t; m++) {
    if (!d(m)) continue;
    const b = m === t ? r : l(m), k = u[m - 1 - n];
    for (let E = m - 1; E >= n && !(u[E - n] !== k || k && !s && i(E + 1, m)); E--) {
      if (!d(E)) continue;
      const z = o(E, m);
      let O = Math.log(z / a) ** 2;
      if (z < a && O >= g[m - n]) break;
      let B = 0;
      if (z > a) {
        const P = jg + (b ? Bg : Hg) * (1 - a / z);
        m === t && !r ? O = 0 : !s && P < O && ([O, B] = [P, 1]);
      }
      s && !l(E) && i(E + 1, m) && (O += Yg);
      const R = g[E - n] + O;
      R < g[m - n] && (g[m - n] = R, v[m - n] = E, p[m - n] = B);
    }
  }
  const x = [];
  for (let m = t; m > n; m = x[0].from) {
    const b = v[m - n];
    x.unshift({ from: b, to: m, height: o(b, m), short: p[m - n] === 1 });
  }
  return x;
}
function Zg(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - $l, d = Vg(n, t, a, o, l, i), g = a <= Wg && c >= Nu, v = g ? a * Kg : c / (1 + Dg * c / a), p = g ? a * Gg : Ug, x = a <= qg;
  let m = t, b = t;
  for (; m < u; ) {
    for (; b < u && d.wide(m, b) * v < a * Li; ) b++;
    const k = d.wide(m, b) * v < a * Li;
    if (k && !r) break;
    const E = Xg(m, b, v, k, x, d);
    k || (E.length = Math.max(1, E.length - Ig));
    for (const z of E) {
      const O = z.short || z.height > p;
      s(z.from, z.to, Math.round(O ? v : z.height), O), m = z.to;
    }
  }
  return m;
}
function lo(n, t, a, r, s, o, l = null, i = !1, c = $r) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + cn : 0;
  return Zg(t, a, r, s, (v, p, x, m = !1) => {
    const b = [];
    for (let E = v; l && E < p; E++) {
      const z = Na(t, E, l), O = E > 0 ? Na(t, E - 1, l) : void 0;
      z !== O && b.push({ at: E, day: z, month: O === void 0 || z?.slice(0, 7) !== O?.slice(0, 7) });
    }
    const k = b.length && !i ? El + (v > 0 ? Ng : 0) : 0;
    n.push({ top: d + k, height: x, from: v, to: p, lead: k, loose: m, days: b, beside: i }), d += k + x + cn;
  }, o, l, i, c);
}
function Fa(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += xo + cn + (l > n.from ? Du : 0) : l > n.from && (o += Ql - cn));
    const i = Iu(r, t[l]), c = Math.round(No(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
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
function Jg(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function bs(n, t) {
  return yo[n] ? Jg(t, yo[n].steps.length) : [];
}
function ei(n, t, a, r) {
  const { steps: s, lean: o } = yo[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, g = (v) => ({ y: -v - r * (1 - d) / 2, s: d });
    return { rest: g(i), open: g(i + Lg * (u + 1) / t) };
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
const Xr = [95, 125, 165, $r, 290, Nu], ti = Xr.flatMap((n, t) => t ? [Math.round(Math.sqrt(Xr[t - 1] * n)), n] : [n]);
function Hr(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return ti.reduce((a, r) => t(r) < t(a) ? r : a);
}
const Ts = Xr[0], ni = Xr[Xr.length - 1], Fu = "photos.zoom";
function xs(n, t, a = Xr) {
  const r = Hr(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function ju(n) {
  return 100 * Math.log(n / Ts) / Math.log(ni / Ts);
}
function Bu(n) {
  return Math.round(Ts * (ni / Ts) ** (n / 100));
}
function Qg() {
  const n = Number(localStorage.getItem(Fu));
  return n >= Ts && n <= ni ? n : $r;
}
function $g(n) {
  return localStorage.setItem(Fu, String(n)), n;
}
var ep = /* @__PURE__ */ T('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), tp = /* @__PURE__ */ T('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Ii(n, t) {
  zt(t, !0);
  const a = (g, v = jt, p = jt, x = jt, m = jt, b = jt, k = jt, E = jt, z = jt) => {
    const O = /* @__PURE__ */ Y(() => xs(t.size, v()));
    var B = ep(), R = f(B), P = f(R);
    F(() => {
      ce(B, "title", x()), ce(B, "aria-label", p()), ce(B, "aria-disabled", e(O) === null), ce(P, "x", m()), ce(P, "y", b()), ce(P, "width", k()), ce(P, "height", E()), ce(P, "rx", z());
    }), V("click", B, () => e(O) !== null && t.onzoom(e(O))), y(g, B);
  }, r = /* @__PURE__ */ Y(() => ju(t.size));
  function s(g) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!v) return;
    g.preventDefault();
    const p = xs(t.size, v, ti);
    p !== null && t.onzoom(p);
  }
  var o = tp(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = h(l, 2);
  let c;
  var u = h(f(i), 6), d = h(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), F(
    (g) => {
      c = qt(i, "", c, { "--at": e(r) / 100 }), ce(u, "aria-valuetext", `${g ?? ""} pixels tall`), Oa(u, e(r));
    },
    [() => Hr(t.size)]
  ), V("keydown", u, s), V("input", u, (g) => t.onzoom(Bu(g.currentTarget.valueAsNumber))), y(n, o), Ct();
}
Dt(["click", "keydown", "input"]);
var np = /* @__PURE__ */ T('<span class="badge"> </span>'), ap = /* @__PURE__ */ T("Filters<!>", 1), rp = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), sp = /* @__PURE__ */ T('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), op = /* @__PURE__ */ T('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), lp = /* @__PURE__ */ T('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), ip = /* @__PURE__ */ T('<button class="link svelte-zne36e">Clear all</button>'), cp = /* @__PURE__ */ T("<div><!> <!></div>"), up = /* @__PURE__ */ T('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), dp = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), fp = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), vp = /* @__PURE__ */ T('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), hp = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), gp = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Sign out</span></button>'), pp = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), mp = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col=""><!></div>'), _p = /* @__PURE__ */ T('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), bp = /* @__PURE__ */ T('<button class="menu go">Stack these</button>'), wp = /* @__PURE__ */ T('<button class="menu go"> </button>'), yp = /* @__PURE__ */ T('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), xp = /* @__PURE__ */ T('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), kp = /* @__PURE__ */ T('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Sp = /* @__PURE__ */ T('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Mp(n, t) {
  zt(t, !0);
  const a = (de, Le = jt, ot) => {
    let Be = /* @__PURE__ */ Ps(() => Pl(ot?.(), !1));
    var et = rp();
    let gt;
    var pt = f(et);
    {
      var vt = (bt) => {
        var _t = $t();
        F(() => D(_t, e(Te))), y(bt, _t);
      }, it = (bt) => {
        var _t = $t("Style");
        y(bt, _t);
      }, kt = (bt) => {
        var _t = ap(), Rt = h(Qe(_t));
        {
          var Pt = (Mt) => {
            var sn = np(), Vt = f(sn);
            F(() => D(Vt, e(ze))), y(Mt, sn);
          };
          G(Rt, (Mt) => {
            e(ze) && Mt(Pt);
          });
        }
        y(bt, _t);
      }, xt = (bt) => {
        var _t = $t();
        F(() => D(_t, i().on ? "Stacks" : "Stacks off")), y(bt, _t);
      };
      G(pt, (bt) => {
        Le() === "sort" ? bt(vt) : Le() === "mix" ? bt(it, 1) : Le() === "filters" ? bt(kt, 2) : bt(xt, -1);
      });
    }
    F(() => {
      gt = Je(et, 1, "menu svelte-zne36e", null, gt, { open: e(me) === Le(), on: e(Be) }), ce(et, "aria-expanded", e(me) === Le());
    }), V("click", et, (bt) => Ae(Le(), bt)), y(de, et);
  };
  let r = te(t, "facets", 3, null), s = te(t, "filters", 19, () => ({})), o = te(t, "sort", 3, "newest"), l = te(t, "dates", 3, null), i = te(t, "stacking", 19, () => ({ on: !1, level: null })), c = te(t, "total", 3, null), u = te(t, "tiles", 3, null), d = te(t, "stacked", 3, null), g = te(t, "loading", 3, !1), v = te(t, "day", 3, null), p = te(t, "selecting", 3, !1), x = te(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = te(t, "onfilter", 3, () => {
  }), b = te(t, "onsort", 3, () => {
  }), k = te(t, "mixes", 3, null), E = te(t, "mix", 19, () => ({})), z = te(t, "onmix", 3, () => {
  }), O = te(t, "ondates", 3, () => {
  }), B = te(t, "onstack", 3, () => {
  }), R = te(t, "onzoom", 3, () => {
  }), P = te(t, "onclear", 3, () => {
  }), L = te(t, "onday", 3, () => {
  }), I = te(t, "onleaveday", 3, () => {
  }), S = te(t, "onselecting", 3, () => {
  }), N = te(t, "oncopy", 3, () => {
  }), H = te(t, "ondeselect", 3, () => {
  }), W = te(t, "onstackthese", 3, null), K = te(t, "ontakeout", 3, null), be = te(t, "seeingOut", 3, !1), ae = te(t, "fixing", 3, !1), le = te(t, "ontriage", 3, () => {
  }), se = te(t, "onsignout", 3, null), me = /* @__PURE__ */ $(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), U = /* @__PURE__ */ $(null), ie = /* @__PURE__ */ $(0), ne = /* @__PURE__ */ $(null);
  const Z = /* @__PURE__ */ Y(() => u() ?? c()), xe = /* @__PURE__ */ Y(() => i().on ? d() ?? 0 : 0), Ie = /* @__PURE__ */ Y(() => Au(r(), s())), ye = /* @__PURE__ */ Y(() => r()?.sorts ?? []), Te = /* @__PURE__ */ Y(() => e(ye).find((de) => de.value === o())?.label ?? o()), ze = /* @__PURE__ */ Y(() => Object.values(s()).reduce((de, Le) => de + Le.length, 0)), Ge = /* @__PURE__ */ Y(() => Ru(e(Ie), s()));
  function pe(de) {
    m()(de.dimension, s()[de.dimension].filter((Le) => Le !== de.value));
  }
  let Ce = /* @__PURE__ */ $(!1);
  const oe = /* @__PURE__ */ Y(() => e(me) === "filters" ? e(Ce) : e(Ge).length > 0), _e = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ve = /* @__PURE__ */ Y(() => Math.min(_e[e(me)] ?? 0, e(ie))), st = /* @__PURE__ */ Y(() => Math.max(0, Math.min((e(ne)?.offsetLeft ?? 0) - 13, e(ie) - e(Ve))));
  function Ae(de, Le) {
    w(ne, Le.currentTarget, !0), w(Ce, e(Ge).length > 0), w(me, e(me) === de ? "" : de, !0);
  }
  function Se() {
    w(me, ""), e(ne)?.focus({ preventScroll: !0 });
  }
  function Xe(de) {
    de.key === "Escape" && e(me) && Se();
  }
  function Ue(de) {
    e(me) && !de.target.closest(".popover, [aria-haspopup]") && w(me, "");
  }
  function $e(de) {
    e(me) && !de.target.closest(".popover, [aria-haspopup]") && w(me, "");
  }
  It(() => {
    v()?.day, w(me, "");
  }), _n(() => {
    const de = new ResizeObserver(([Le]) => {
      const ot = Math.round(Le.borderBoxSize?.[0]?.blockSize ?? Le.contentRect.height);
      document.documentElement.style.setProperty("--header-h", ot + "px");
    });
    return de.observe(e(U)), () => {
      de.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var lt = Sp();
  At("keydown", en, Xe), At("pointerdown", en, Ue), At("focusin", en, $e);
  var wt = Qe(lt), Ne = f(wt), Ye = f(Ne);
  let ue;
  var ve = f(Ye), Me = f(ve), ke = f(Me), dt = h(Me, 2), ft = f(dt), St = h(dt, 2);
  {
    var J = (de) => {
      var Le = sp(), ot = h(Qe(Le), 2), Be = f(ot), et = h(ot, 2), gt = f(et);
      F(
        (pt) => {
          D(Be, pt), D(gt, e(xe) === 1 ? "stack" : "stacks");
        },
        [() => mt(e(xe))]
      ), y(de, Le);
    };
    G(St, (de) => {
      e(xe) && de(J);
    });
  }
  un(Ye, (de) => dn?.(de));
  var re = h(Ne, 2), Re = f(re);
  let Oe;
  var nt = f(Re);
  {
    var ht = (de) => {
      var Le = op(), ot = Qe(Le), Be = f(ot), et = h(ot, 2), gt = f(et), pt = h(gt, 2), vt = f(pt), it = h(pt, 2), kt = h(et, 2), xt = f(kt);
      a(xt, () => "stacks", () => !i().on);
      var bt = h(xt, 2);
      Ii(bt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var _t = h(bt, 2);
      Ml(_t, {}), F(
        (Rt, Pt, Mt) => {
          ce(gt, "title", Rt), gt.disabled = !v().previous, D(vt, Pt), ce(it, "title", Mt), it.disabled = !v().next;
        },
        [
          () => v().previous ? Da(v().previous) : "No earlier photos",
          () => Da(v().day),
          () => v().next ? Da(v().next) : "No later photos"
        ]
      ), V("click", Be, () => I()()), V("click", gt, () => L()(v().previous)), V("click", it, () => L()(v().next)), y(de, Le);
    }, Fe = (de) => {
      var Le = up(), ot = Qe(Le), Be = f(ot);
      a(Be, () => "sort");
      var et = h(Be, 2);
      {
        var gt = (Vt) => {
          {
            let fn = /* @__PURE__ */ Y(() => Cu(E()));
            a(Vt, () => "mix", () => e(fn));
          }
        };
        G(et, (Vt) => {
          k() && Vt(gt);
        });
      }
      var pt = h(et, 2);
      a(pt, () => "filters", () => e(ze) > 0);
      var vt = h(pt, 2);
      a(vt, () => "stacks", () => !i().on);
      var it = h(vt, 2);
      let kt;
      var xt = h(it, 2);
      {
        var bt = (Vt) => {
          var fn = cp();
          let Ee;
          var Ke = f(fn);
          yt(Ke, 17, () => e(Ge), (Bt) => Bt.dimension + " " + Bt.value, (Bt, Ht) => {
            var Jt = lp(), Pn = f(Jt), xa = f(Pn);
            F(() => {
              ce(Jt, "title", `${e(Ht).title ?? ""}: ${e(Ht).label ?? ""}`), ce(Jt, "aria-label", `Remove ${e(Ht).title ?? ""}: ${e(Ht).label ?? ""}`), D(xa, e(Ht).label);
            }), V("click", Jt, () => pe(e(Ht))), y(Bt, Jt);
          });
          var rt = h(Ke, 2);
          {
            var Et = (Bt) => {
              var Ht = ip();
              V("click", Ht, () => P()()), y(Bt, Ht);
            };
            G(rt, (Bt) => {
              e(Ge).length > 1 && Bt(Et);
            });
          }
          F(() => Ee = Je(fn, 1, "chips svelte-zne36e", null, Ee, { waiting: !e(oe) })), y(Vt, fn);
        };
        G(xt, (Vt) => {
          (e(Ge).length || e(oe)) && Vt(bt);
        });
      }
      var _t = h(ot, 2), Rt = f(_t);
      Ii(Rt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var Pt = h(Rt, 2);
      Ml(Pt, {});
      var Mt = h(Pt, 2);
      let sn;
      F(() => {
        kt = Je(it, 1, "menu svelte-zne36e", null, kt, { on: p() }), ce(it, "aria-checked", p()), sn = Je(Mt, 1, "menu round svelte-zne36e", null, sn, { open: e(me) === "more" }), ce(Mt, "aria-expanded", e(me) === "more");
      }), V("click", it, () => S()(!p())), V("click", Mt, (Vt) => Ae("more", Vt)), y(de, Le);
    };
    G(nt, (de) => {
      v() ? de(ht) : de(Fe, -1);
    });
  }
  un(Re, (de) => dn?.(de));
  var q = h(Re, 2);
  {
    var he = (de) => {
      fs(de, {
        label: "Sort",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ve);
        },
        children: (Le, ot) => {
          var Be = hp(), et = Qe(Be);
          yt(et, 23, () => e(ye), (vt) => vt.value, (vt, it, kt) => {
            var xt = dp();
            let bt;
            var _t = f(xt), Rt = f(_t);
            F(() => {
              bt = Je(xt, 1, "item svelte-zne36e", null, bt, {
                pair: e(kt) > 0 && e(kt) % 2 === 0,
                on: e(it).value === o()
              }), ce(xt, "aria-checked", e(it).value === o()), ce(xt, "data-current", e(it).value === o()), D(Rt, e(it).label);
            }), V("click", xt, () => {
              b()(e(it).value), Se();
            }), y(vt, xt);
          });
          var gt = h(et, 2);
          {
            var pt = (vt) => {
              var it = vp(), kt = h(f(it), 2);
              yt(kt, 21, () => Yl, (xt) => xt.value, (xt, bt) => {
                var _t = fp();
                let Rt;
                var Pt = f(_t);
                F(() => {
                  Rt = Je(_t, 1, "segment", null, Rt, { on: e(bt).value === l() }), ce(_t, "aria-checked", e(bt).value === l()), D(Pt, e(bt).label);
                }), V("click", _t, () => O()(e(bt).value)), y(xt, _t);
              }), y(vt, it);
            };
            G(gt, (vt) => {
              l() !== null && vt(pt);
            });
          }
          y(Le, Be);
        },
        $$slots: { default: !0 }
      });
    }, De = (de) => {
      fs(de, {
        label: "Style",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ve);
        },
        children: (Le, ot) => {
          Ou(Le, {
            get groups() {
              return k();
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
    }, We = (de) => {
      fs(de, {
        label: "Filters",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ve);
        },
        children: (Le, ot) => {
          Pu(Le, {
            get dimensions() {
              return e(Ie);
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
    }, Ze = (de) => {
      fs(de, {
        label: "Stacks",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ve);
        },
        children: (Le, ot) => {
          {
            let Be = /* @__PURE__ */ Y(() => r()?.stacking), et = /* @__PURE__ */ Y(() => !g() && c() !== null && c() === u());
            Lu(Le, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Be);
              },
              get selected() {
                return x();
              },
              get none() {
                return e(et);
              },
              get onstack() {
                return B();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ee = (de) => {
      fs(de, {
        label: "More",
        get left() {
          return e(st);
        },
        get width() {
          return e(Ve);
        },
        children: (Le, ot) => {
          var Be = mp(), et = f(Be);
          {
            var gt = (vt) => {
              var it = gp();
              V("click", it, () => se()()), y(vt, it);
            }, pt = (vt) => {
              var it = pp(), kt = Qe(it), xt = h(kt, 2), bt = h(xt, 2), _t = h(bt, 2);
              V("click", kt, () => location.assign("/add")), V("click", xt, () => location.assign("/people")), V("click", bt, () => le()()), V("click", _t, () => location.assign("/out")), y(vt, it);
            };
            G(et, (vt) => {
              se() ? vt(gt) : vt(pt, -1);
            });
          }
          y(Le, Be);
        },
        $$slots: { default: !0 }
      });
    };
    G(q, (de) => {
      e(me) === "sort" ? de(he) : e(me) === "mix" && k() ? de(De, 1) : e(me) === "filters" ? de(We, 2) : e(me) === "stacks" ? de(Ze, 3) : e(me) === "more" && de(ee, 4);
    });
  }
  Mn(wt, (de) => w(U, de), () => e(U));
  var ge = h(wt, 2);
  {
    var He = (de) => {
      var Le = kp(), ot = f(Le);
      {
        var Be = (gt) => {
          var pt = yp(), vt = Qe(pt), it = f(vt), kt = f(it), xt = h(it, 2), bt = f(xt), _t = h(xt, 2);
          {
            var Rt = (Ke) => {
              var rt = _p(), Et = h(Qe(rt), 2), Bt = f(Et), Ht = h(Et, 2), Jt = f(Ht);
              F(
                (Pn) => {
                  D(Bt, Pn), D(Jt, x().stacks === 1 ? "stack" : "stacks");
                },
                [() => mt(x().stacks)]
              ), y(Ke, rt);
            };
            G(_t, (Ke) => {
              x().stacks && Ke(Rt);
            });
          }
          var Pt = h(vt, 2);
          {
            var Mt = (Ke) => {
              var rt = bp();
              F(() => rt.disabled = ae()), V("click", rt, () => W()()), y(Ke, rt);
            };
            G(Pt, (Ke) => {
              W() && Ke(Mt);
            });
          }
          var sn = h(Pt, 2);
          {
            var Vt = (Ke) => {
              var rt = wp(), Et = f(rt);
              F(() => {
                rt.disabled = ae(), D(Et, be() ? "Put back" : "Take out");
              }), V("click", rt, () => K()()), y(Ke, rt);
            };
            G(sn, (Ke) => {
              K() && Ke(Vt);
            });
          }
          var fn = h(sn, 2), Ee = h(fn, 2);
          F(
            (Ke) => {
              D(kt, Ke), D(bt, x().photos === 1 ? "photo" : "photos");
            },
            [() => mt(x().photos)]
          ), V("click", fn, () => N()()), V("click", Ee, () => H()()), y(gt, pt);
        }, et = (gt) => {
          var pt = xp(), vt = h(Qe(pt), 2);
          V("click", vt, () => S()(!1)), y(gt, pt);
        };
        G(ot, (gt) => {
          x().photos ? gt(Be) : gt(et, -1);
        });
      }
      un(Le, (gt) => dn?.(gt)), oa(1, Le, () => bo, () => ({ duration: 180 })), oa(2, Le, () => bo, () => ({ duration: 120 })), y(de, Le);
    };
    G(ge, (de) => {
      p() && !v() && de(He);
    });
  }
  F(
    (de) => {
      ue = Je(Ye, 1, "glass lifts tally svelte-zne36e", null, ue, { paired: i().on, loading: g() }), ce(Ye, "aria-busy", g()), D(ke, de), D(ft, e(Z) === 1 ? "photo" : "photos"), Oe = Je(Re, 1, "glass lifts bar svelte-zne36e", null, Oe, { chipped: e(oe) });
    },
    [() => e(Z) === null ? "…" : mt(e(Z))]
  ), er(re, "clientWidth", (de) => w(ie, de)), y(n, lt), Ct();
}
Dt(["click"]);
function Ep(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Tp(n, { delay: t = 0, duration: a = 400, easing: r = Ep, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), g = parseFloat(o[`padding${d[0]}`]), v = parseFloat(o[`padding${d[1]}`]), p = parseFloat(o[`margin${d[0]}`]), x = parseFloat(o[`margin${d[1]}`]), m = parseFloat(
    o[`border${d[0]}Width`]
  ), b = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * c}px;padding-${u[0]}: ${k * g}px;padding-${u[1]}: ${k * v}px;margin-${u[0]}: ${k * p}px;margin-${u[1]}: ${k * x}px;border-${u[0]}-width: ${k * m}px;border-${u[1]}-width: ${k * b}px;min-${i}: 0`
  };
}
var Ap = /* @__PURE__ */ Nn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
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
  var r = Ap(), s = f(r);
  F(() => ce(s, "d", a[t.name])), y(n, r);
}
var Rp = /* @__PURE__ */ T('<div role="dialog" tabindex="-1"><!></div>');
function vs(n, t) {
  zt(t, !0);
  let a = te(t, "slim", 3, !1), r = /* @__PURE__ */ $(null);
  _n(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (g) => {
        const v = (1 - g) ** 3;
        return `opacity: ${Math.min(1, g * 1.6)}; transform: translateY(${10 * v}px) scale(${1 - 0.1 * v})`;
      }
    };
  }
  var o = Rp();
  let l;
  var i = f(o);
  Ls(i, () => t.children), Mn(o, (c) => w(r, c), () => e(r)), un(o, (c) => dn?.(c)), F(() => {
    l = Je(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ce(o, "aria-label", t.label);
  }), V("keydown", o, function(...c) {
    Kl?.apply(this, c);
  }), oa(1, o, () => s, () => ({ duration: 240 })), oa(2, o, () => s, () => ({ duration: 120 })), y(n, o), Ct();
}
Dt(["keydown"]);
var Pp = /* @__PURE__ */ T('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function zp(n, t) {
  zt(t, !0);
  let a = /* @__PURE__ */ $(!1);
  const r = /* @__PURE__ */ Y(() => ju(t.size) / 100);
  function s(m) {
    const b = xs(t.size, m);
    b !== null && t.onzoom(b);
  }
  function o(m) {
    const b = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[m.key];
    b && (m.preventDefault(), m.stopPropagation(), s(b));
  }
  var l = Pp();
  let i, c;
  var u = f(l), d = f(u);
  As(d, { name: "smaller" });
  var g = h(u, 2), v = h(f(g), 4), p = h(g, 2), x = f(p);
  As(x, { name: "larger" }), F(
    (m, b) => {
      i = Je(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = qt(l, "", c, { "--at": e(r) }), u.disabled = m, ce(v, "aria-valuetext", `${t.size ?? ""} pixels tall`), Oa(v, e(r) * 100), p.disabled = b;
    },
    [
      () => xs(t.size, -1) === null,
      () => xs(t.size, 1) === null
    ]
  ), V("click", u, () => s(-1)), V("input", v, (m) => t.onzoom(Bu(m.currentTarget.valueAsNumber))), V("keydown", v, o), V("pointerdown", v, () => w(a, !0)), V("pointerup", v, () => w(a, !1)), At("pointercancel", v, () => w(a, !1)), V("change", v, () => w(a, !1)), V("click", p, () => s(1)), y(n, l), Ct();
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
  var l = Lp(), i = f(l);
  As(i, {
    get name() {
      return t();
    }
  }), F(() => {
    ce(l, "aria-label", a()), l.disabled = e(o);
  }), V("click", l, function(...c) {
    r()?.apply(this, c);
  }), y(n, l);
}, Di = (n, t = jt, a = jt, r = jt, s = jt) => {
  var o = Dp();
  yt(o, 21, a, (l) => l.value, (l, i) => {
    var c = Ip();
    let u;
    var d = f(c);
    F(() => {
      u = Je(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ce(c, "aria-checked", e(i).value === r()), D(d, e(i).label);
    }), V("click", c, () => s()(e(i).value)), y(l, c);
  }), F(() => ce(o, "aria-label", t())), y(n, o);
};
var Cp = /* @__PURE__ */ T('<span class="badge svelte-cmxzsd"> </span>'), Op = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <!></button>'), Lp = /* @__PURE__ */ T('<button class="tool svelte-cmxzsd"><!></button>'), Np = /* @__PURE__ */ T("<!> <!> <!>", 1), Ip = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), Dp = /* @__PURE__ */ T('<div class="segments" role="radiogroup" data-row=""></div>'), Fp = /* @__PURE__ */ T('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), jp = /* @__PURE__ */ T('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Bp = /* @__PURE__ */ T('<div class="chips svelte-cmxzsd"></div>'), Hp = /* @__PURE__ */ T('<small class="svelte-cmxzsd"> </small>'), qp = /* @__PURE__ */ T('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Yp = /* @__PURE__ */ T('<strong class="svelte-cmxzsd">Tap photos</strong>'), Up = /* @__PURE__ */ T('<button class="word go svelte-cmxzsd">Stack</button>'), Wp = /* @__PURE__ */ T('<button class="word go svelte-cmxzsd"> </button>'), Kp = /* @__PURE__ */ T('<button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), Gp = /* @__PURE__ */ T('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Vp = /* @__PURE__ */ T("<!> <!> <!> <!>", 1), Xp = /* @__PURE__ */ T("<!> <!> <!> <!> <!>", 1), Zp = /* @__PURE__ */ T('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Jp = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Qp = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), $p = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><!></section>'), e1 = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), t1 = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), n1 = /* @__PURE__ */ T('<div class="styles svelte-cmxzsd"><!></div>'), a1 = /* @__PURE__ */ T('<div class="stacks svelte-cmxzsd"><!></div>'), r1 = /* @__PURE__ */ T('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function s1(n, t) {
  zt(t, !0);
  const a = (ee, ge = jt, He = jt, de = jt, Le) => {
    let ot = /* @__PURE__ */ Ps(() => Pl(Le?.(), 0));
    var Be = Op();
    let et;
    var gt = f(Be);
    As(gt, {
      get name() {
        return He();
      }
    });
    var pt = h(gt, 2);
    {
      var vt = (it) => {
        var kt = Cp(), xt = f(kt);
        F(() => D(xt, e(ot))), y(it, kt);
      };
      G(pt, (it) => {
        e(ot) && it(vt);
      });
    }
    F(() => {
      et = Je(Be, 1, "tool svelte-cmxzsd", null, et, { on: e(se) === ge() }), ce(Be, "aria-label", de()), ce(Be, "aria-expanded", e(se) === ge());
    }), V("click", Be, (it) => Ae(ge(), it)), y(ee, Be);
  }, r = (ee) => {
    var ge = Np(), He = Qe(ge);
    a(He, () => "stacks", () => "stacks", () => "Stacks");
    var de = h(He, 2);
    a(de, () => "zoom", () => "zoom", () => "Zoom");
    var Le = h(de, 2);
    zr(Le, () => e(ne) === "dark" ? "sun" : "moon", () => e(ne) === "dark" ? "White background" : "Black background", () => () => w(ne, Zl(e(ne) === "dark" ? "light" : "dark"), !0)), y(ee, ge);
  };
  let s = te(t, "facets", 3, null), o = te(t, "filters", 19, () => ({})), l = te(t, "sort", 3, "newest"), i = te(t, "dates", 3, null), c = te(t, "stacking", 19, () => ({ on: !1, level: null })), u = te(t, "total", 3, null), d = te(t, "tiles", 3, null), g = te(t, "stacked", 3, null), v = te(t, "loading", 3, !1), p = te(t, "day", 3, null), x = te(t, "selecting", 3, !1), m = te(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = te(t, "onfilter", 3, () => {
  }), k = te(t, "onsort", 3, () => {
  }), E = te(t, "mixes", 3, null), z = te(t, "mix", 19, () => ({})), O = te(t, "onmix", 3, () => {
  }), B = te(t, "ondates", 3, () => {
  }), R = te(t, "onstack", 3, () => {
  }), P = te(t, "onzoom", 3, () => {
  }), L = te(t, "onclear", 3, () => {
  }), I = te(t, "onday", 3, () => {
  }), S = te(t, "onleaveday", 3, () => {
  }), N = te(t, "onselecting", 3, () => {
  }), H = te(t, "oncopy", 3, () => {
  }), W = te(t, "onstackthese", 3, null), K = te(t, "ontakeout", 3, null), be = te(t, "seeingOut", 3, !1), ae = te(t, "fixing", 3, !1), le = te(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), se = /* @__PURE__ */ $(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), me = /* @__PURE__ */ $(0), U = null, ie = /* @__PURE__ */ $(null), ne = /* @__PURE__ */ $(Nt(Xl())), Z = /* @__PURE__ */ $(
    !1
    // the corner's icon has opened into its words
  );
  const xe = /* @__PURE__ */ Y(() => d() ?? u()), Ie = /* @__PURE__ */ Y(() => c().on ? g() ?? 0 : 0), ye = /* @__PURE__ */ Y(() => Au(s(), o())), Te = /* @__PURE__ */ Y(() => Ru(e(ye), o())), ze = /* @__PURE__ */ Y(() => x() && !p()), Ge = (ee, ge) => `${mt(ee)} ${ee === 1 ? ge : ge + "s"}`, pe = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ce = /* @__PURE__ */ Y(() => s()?.sorts ?? []), oe = /* @__PURE__ */ Y(() => e(Ce).flatMap((ee, ge) => ge % 2 ? [] : [
    {
      name: pe[ee.value] ?? ee.label,
      ways: e(Ce).slice(ge, ge + 2)
    }
  ])), _e = /* @__PURE__ */ Y(() => e(oe).find(({ ways: ee }) => ee.some((ge) => ge.value === l()))), Ve = /* @__PURE__ */ Y(() => e(Ce).find((ee) => ee.value === l())?.label ?? "");
  function st(ee) {
    b()(ee.dimension, o()[ee.dimension].filter((ge) => ge !== ee.value));
  }
  function Ae(ee, ge) {
    U = ge.currentTarget;
    const { left: He, width: de } = U.getBoundingClientRect();
    w(me, He + de / 2), w(se, e(se) === ee ? "" : ee, !0);
  }
  function Se(ee) {
    ee.key !== "Escape" || !e(se) || (w(se, ""), U?.focus({ preventScroll: !0 }));
  }
  function Xe() {
    e(Z) && le()(), w(Z, !e(Z));
  }
  It(() => {
    if (!e(Z)) return;
    const ee = setTimeout(() => w(Z, !1), 5e3);
    return () => clearTimeout(ee);
  });
  function Ue(ee) {
    ee.target.closest(".out") || w(Z, !1), !(!e(se) || ee.target.closest(".popover, .pill")) && (ee.preventDefault(), ee.stopPropagation(), w(se, ""));
  }
  It(() => {
    p()?.day, e(ze), w(se, "");
  }), It(() => document.documentElement.style.setProperty("--rail", e(se) ? "hidden" : "visible"));
  const $e = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  _n(() => {
    const ee = document.documentElement.style, ge = new ResizeObserver(() => ee.setProperty("--header-h", `calc(${e(ie).offsetHeight}px - var(--header-top))`));
    ge.observe(e(ie));
    for (const [He, de] of Object.entries($e)) ee.setProperty(He, de);
    return () => {
      ge.disconnect();
      for (const He in $e) ee.removeProperty(He);
    };
  });
  var lt = r1();
  At("keydown", en, Se), At("click", en, Ue, !0);
  var wt = Qe(lt), Ne = f(wt);
  let Ye;
  var ue = f(Ne), ve = h(Ne, 2), Me = f(ve), ke = h(ve, 2);
  {
    var dt = (ee) => {
      var ge = Fp();
      let He;
      var de = f(ge);
      As(de, { name: "out" }), F(() => {
        He = Je(ge, 1, "out svelte-cmxzsd", null, He, { open: e(Z) }), ce(ge, "aria-expanded", e(Z));
      }), V("click", ge, Xe), y(ee, ge);
    };
    G(ke, (ee) => {
      le() && !p() && ee(dt);
    });
  }
  var ft = h(ke, 2);
  {
    var St = (ee) => {
      var ge = Bp();
      yt(ge, 21, () => e(Te), (He) => He.dimension + " " + He.value, (He, de) => {
        var Le = jp(), ot = f(Le), Be = f(ot);
        F(() => {
          ce(Le, "aria-label", `Remove ${e(de).title ?? ""}: ${e(de).label ?? ""}`), D(Be, e(de).label);
        }), V("click", Le, () => st(e(de))), y(He, Le);
      }), y(ee, ge);
    };
    G(ft, (ee) => {
      e(Te).length && !p() && ee(St);
    });
  }
  Mn(wt, (ee) => w(ie, ee), () => e(ie));
  var J = h(wt, 2);
  let re;
  var Re = f(J);
  {
    var Oe = (ee) => {
      var ge = Gp(), He = Qe(ge);
      zr(He, () => "close", () => "Stop selecting", () => () => N()(!1));
      var de = h(He, 2), Le = f(de);
      {
        var ot = (pt) => {
          var vt = qp(), it = Qe(vt), kt = f(it), xt = h(it, 2);
          {
            var bt = (_t) => {
              var Rt = Hp(), Pt = f(Rt);
              F((Mt) => D(Pt, Mt), [() => Ge(m().stacks, "stack")]), y(_t, Rt);
            };
            G(xt, (_t) => {
              m().stacks && _t(bt);
            });
          }
          F((_t) => D(kt, _t), [() => Ge(m().photos, "photo")]), y(pt, vt);
        }, Be = (pt) => {
          var vt = Yp();
          y(pt, vt);
        };
        G(Le, (pt) => {
          m().photos ? pt(ot) : pt(Be, -1);
        });
      }
      var et = h(de, 2);
      {
        var gt = (pt) => {
          var vt = Kp(), it = Qe(vt), kt = h(it, 2);
          {
            var xt = (Rt) => {
              var Pt = Up();
              F(() => Pt.disabled = ae()), V("click", Pt, () => W()()), y(Rt, Pt);
            };
            G(kt, (Rt) => {
              W() && Rt(xt);
            });
          }
          var bt = h(kt, 2);
          {
            var _t = (Rt) => {
              var Pt = Wp(), Mt = f(Pt);
              F(() => {
                Pt.disabled = ae(), D(Mt, be() ? "Put back" : "Take out");
              }), V("click", Pt, () => K()()), y(Rt, Pt);
            };
            G(bt, (Rt) => {
              K() && Rt(_t);
            });
          }
          V("click", it, () => H()()), y(pt, vt);
        };
        G(et, (pt) => {
          m().photos && pt(gt);
        });
      }
      y(ee, ge);
    }, nt = (ee) => {
      var ge = Vp(), He = Qe(ge);
      zr(He, () => "close", () => "Back to all photos", () => () => S()());
      var de = h(He, 2);
      zr(de, () => "back", () => "Previous day", () => () => I()(p().previous), () => !p().previous);
      var Le = h(de, 2);
      zr(Le, () => "next", () => "Next day", () => () => I()(p().next), () => !p().next);
      var ot = h(Le, 2);
      r(ot), y(ee, ge);
    }, ht = (ee) => {
      var ge = Xp(), He = Qe(ge);
      a(He, () => "filters", () => "filter", () => "Filters", () => e(Te).length);
      var de = h(He, 2);
      a(de, () => "sort", () => "sort", () => "Sort");
      var Le = h(de, 2);
      {
        var ot = (gt) => {
          a(gt, () => "mix", () => "mix", () => "Style");
        };
        G(Le, (gt) => {
          E() && gt(ot);
        });
      }
      var Be = h(Le, 2);
      r(Be);
      var et = h(Be, 2);
      zr(et, () => "select", () => "Select", () => () => N()(!0)), y(ee, ge);
    };
    G(Re, (ee) => {
      e(ze) ? ee(Oe) : p() ? ee(nt, 1) : ee(ht, -1);
    });
  }
  un(J, (ee) => dn?.(ee));
  var Fe = h(J, 2);
  {
    var q = (ee) => {
      vs(ee, {
        label: "Filters",
        get from() {
          return e(me);
        },
        children: (ge, He) => {
          var de = Jp(), Le = Qe(de), ot = h(f(Le), 2);
          {
            var Be = (pt) => {
              var vt = Zp(), it = Qe(vt), kt = f(it), xt = h(it, 2);
              F((bt) => D(kt, bt), [
                () => e(xe) === null ? "" : Ge(e(xe), "photo")
              ]), V("click", xt, () => L()()), y(pt, vt);
            };
            G(ot, (pt) => {
              e(Te).length && pt(Be);
            });
          }
          var et = h(Le, 2), gt = f(et);
          Pu(gt, {
            get dimensions() {
              return e(ye);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return b();
            }
          }), y(ge, de);
        },
        $$slots: { default: !0 }
      });
    }, he = (ee) => {
      vs(ee, {
        label: "Sort",
        get from() {
          return e(me);
        },
        children: (ge, He) => {
          var de = t1(), Le = h(Qe(de), 2), ot = f(Le);
          yt(ot, 21, () => e(oe), (vt) => vt.name, (vt, it) => {
            var kt = Qp();
            let xt;
            var bt = f(kt), _t = f(bt);
            F(() => {
              xt = Je(kt, 1, "item svelte-cmxzsd", null, xt, { on: e(it) === e(_e) }), ce(kt, "aria-checked", e(it) === e(_e)), D(_t, e(it).name);
            }), V("click", kt, () => e(it) !== e(_e) && k()(e(it).ways[0].value)), y(vt, kt);
          });
          var Be = h(ot, 2);
          {
            var et = (vt) => {
              var it = $p(), kt = f(it);
              Di(kt, () => "Order", () => e(_e).ways, l, k), y(vt, it);
            };
            G(Be, (vt) => {
              e(_e) && vt(et);
            });
          }
          var gt = h(Be, 2);
          {
            var pt = (vt) => {
              var it = e1(), kt = h(f(it), 2);
              Di(kt, () => "Dates", () => Yl, i, B), oa(3, it, () => Tp, () => ({ duration: 200 })), y(vt, it);
            };
            G(gt, (vt) => {
              i() !== null && vt(pt);
            });
          }
          y(ge, de);
        },
        $$slots: { default: !0 }
      });
    }, De = (ee) => {
      vs(ee, {
        label: "Style",
        get from() {
          return e(me);
        },
        children: (ge, He) => {
          var de = n1(), Le = f(de);
          Ou(Le, {
            get groups() {
              return E();
            },
            get mix() {
              return z();
            },
            get onmix() {
              return O();
            }
          }), y(ge, de);
        },
        $$slots: { default: !0 }
      });
    }, We = (ee) => {
      vs(ee, {
        label: "Stacks",
        get from() {
          return e(me);
        },
        children: (ge, He) => {
          var de = a1(), Le = f(de);
          {
            let ot = /* @__PURE__ */ Y(() => s()?.stacking), Be = /* @__PURE__ */ Y(() => !v() && u() !== null && u() === d());
            Lu(Le, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(ot);
              },
              get selected() {
                return m();
              },
              get none() {
                return e(Be);
              },
              get onstack() {
                return R();
              }
            });
          }
          y(ge, de);
        },
        $$slots: { default: !0 }
      });
    }, Ze = (ee) => {
      vs(ee, {
        label: "Zoom",
        get from() {
          return e(me);
        },
        slim: !0,
        children: (ge, He) => {
          zp(ge, {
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
    G(Fe, (ee) => {
      e(se) === "filters" ? ee(q) : e(se) === "sort" ? ee(he, 1) : e(se) === "mix" && E() ? ee(De, 2) : e(se) === "stacks" ? ee(We, 3) : e(se) === "zoom" && ee(Ze, 4);
    });
  }
  F(
    (ee, ge) => {
      ce(Ne, "aria-busy", v()), Ye = Je(Ne, 1, "svelte-cmxzsd", null, Ye, { loading: v() }), D(ue, ee), D(Me, ge), re = Je(J, 1, "glass pill svelte-cmxzsd", null, re, { picking: e(ze) });
    },
    [
      () => p() ? Da(p().day, "short") : e(xe) === null ? "Photos" : Ge(e(xe), "photo"),
      () => [
        p() ? e(xe) !== null && Ge(e(xe), "photo") : e(Ve),
        e(Ie) > 0 && Ge(e(Ie), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), y(n, lt), Ct();
}
Dt(["click"]);
const o1 = [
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
], Fi = "That photo is no longer in the library.", ji = "The file for that photo is not where it should be.", l1 = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Fi,
  "/api/reveal 404": Fi,
  "/api/reveal 403": ji,
  "/api/reveal 409": ji
};
function i1(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = o1.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: l1[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function c1(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function u1(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (R) => Math.sqrt(R) * 120, easing: l = c1 } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var g = d1(n), v = n.clientWidth / a.width / g, p = n.clientHeight / a.height / g, x = t.left + t.width * u, m = t.top + t.height * d, b = a.left + a.width * u, k = a.top + a.height * d, E = (x - b) * v, z = (m - k) * p, O = t.width / a.width, B = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(E * E + z * z)) : o,
    easing: l,
    css: (R, P) => {
      var L = P * E, I = P * z, S = R + P * O, N = R + P * B;
      return `transform: ${c} translate(${L}px, ${I}px) scale(${S}, ${N});`;
    }
  };
}
function d1(n) {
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
function f1(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function v1(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function h1(n) {
  return { action: "remove", photos: [n.s] };
}
function g1(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function p1(n) {
  return n?.endsWith("-alone") ?? !1;
}
const m1 = 25;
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
    const g = Bi(n, t, d).length;
    return g * d + cn * (g - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < m1 && r < s; d++) {
    const g = (r + s) / 2;
    o(g) ? r = g : s = g;
  }
  const l = Bi(n, t, r), i = (d) => d.reduce((g, v) => g + v, 0) + cn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - cn * (l.length - 1)) / 2;
  return l.flatMap((d, g) => {
    let v = c;
    return d.map((p) => {
      const x = {
        x: Math.round(v),
        y: Math.round(u + g * (r + cn)),
        w: Math.round(p),
        h: Math.round(r)
      };
      return v += p + cn, x;
    });
  });
}
function qi(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function _1(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const el = (n) => {
  var t = b1();
  y(n, t);
};
var b1 = /* @__PURE__ */ Nn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), w1 = /* @__PURE__ */ T('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), y1 = /* @__PURE__ */ T('<button class="picture svelte-5g1i2z" type="button"><!></button>'), x1 = /* @__PURE__ */ T('<div class="picture svelte-5g1i2z"><!></div>'), k1 = /* @__PURE__ */ T('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), S1 = /* @__PURE__ */ T('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), M1 = /* @__PURE__ */ T('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), E1 = /* @__PURE__ */ T("<div><!> <!></div>"), T1 = /* @__PURE__ */ T('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), A1 = /* @__PURE__ */ T('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), R1 = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), P1 = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), z1 = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z"> </button>'), C1 = /* @__PURE__ */ T('<button class="reset svelte-5g1i2z" type="button"> </button>'), O1 = /* @__PURE__ */ T('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function L1(n, t) {
  zt(t, !0);
  const a = (Ee, Ke = jt, rt = jt, Et = jt) => {
    var Bt = w1(), Ht = Qe(Bt), Jt = h(Ht, 2);
    let Pn;
    F(
      (xa, tr, ka) => {
        ce(Ht, "src", xa), ce(Ht, "decoding", gn && !Et() ? "async" : "sync"), ce(Jt, "src", tr), ce(Jt, "decoding", e(U) >= 0 ? "sync" : "async"), Pn = Je(Jt, 1, "svelte-5g1i2z", null, Pn, ka);
      },
      [
        () => Ir(Ke().s),
        () => po(Ke().s, Math.max(rt().w, rt().h) * devicePixelRatio),
        () => ({ loaded: e(be).has(Ke().id) })
      ]
    ), At("load", Jt, () => w(be, new Set(e(be)).add(Ke().id), !0)), y(Ee, Bt);
  };
  let r = te(t, "frames", 19, () => []), s = te(t, "cover", 3, null), o = te(t, "origin", 3, null), l = te(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = te(t, "caption", 3, async () => null), c = te(t, "onsameday", 3, null), u = te(t, "name", 3, null), d = te(t, "onfix", 3, () => {
  }), g = te(t, "fixing", 3, !1), v = te(t, "still", 3, !1), p = te(t, "back", 3, !1), x = te(t, "forward", 3, !1), m = te(t, "onstep", 3, () => {
  }), b = te(t, "onreveal", 3, null), k = te(t, "ontakeout", 3, null), E = te(t, "seeingOut", 3, !1), z = te(t, "onclose", 3, () => {
  }), O = /* @__PURE__ */ $(Nt(document.documentElement.clientWidth)), B = /* @__PURE__ */ $(Nt(document.documentElement.clientHeight));
  const R = 84, P = 44, L = /* @__PURE__ */ Y(() => e(O) < 640), I = /* @__PURE__ */ Y(() => e(L) ? 64 : 28), S = /* @__PURE__ */ Y(() => e(L) ? 12 : 72), N = /* @__PURE__ */ Y(() => r().length > 1), H = /* @__PURE__ */ Y(() => e(N) ? `${r().length} photos in this stack` : "One photo"), W = /* @__PURE__ */ Y(() => r().findIndex((Ee) => Ee.id === s()));
  let K = /* @__PURE__ */ $(null), be = /* @__PURE__ */ $(Nt(/* @__PURE__ */ new Set()));
  const ae = /* @__PURE__ */ Y(() => Math.max(0, e(O) - e(S) * 2)), le = /* @__PURE__ */ Y(() => Math.max(0, e(B) - e(I) - R)), se = /* @__PURE__ */ Y(() => Hi(r(), e(ae), e(le)));
  let me = /* @__PURE__ */ $(null);
  const U = /* @__PURE__ */ Y(() => _1(r(), e(me))), ie = /* @__PURE__ */ Y(() => e(se).map((Ee, Ke) => Ke === e(U) ? Hi([r()[Ke]], e(ae), e(le))[0] : Ee)), ne = /* @__PURE__ */ Y(() => e(U) >= 0 ? `${e(U) + 1} of ${r().length}` : `${r().length} photos`), Z = /* @__PURE__ */ Y(() => r()[e(U) >= 0 ? e(U) : Math.max(0, e(W))]);
  function xe(Ee, Ke, rt) {
    const Et = Ee.id === s() || rt === e(U) ? o() : l().get(Ee.id);
    return Et ? qi(
      {
        x: Et.left - e(S),
        y: Et.top - e(ye) - e(I),
        w: Et.width,
        h: Et.height
      },
      Ke
    ) : null;
  }
  let Ie = window.scrollY, ye = /* @__PURE__ */ $(0);
  It(() => {
    o(), Ie = window.scrollY;
  });
  let Te = /* @__PURE__ */ $(null);
  const ze = /* @__PURE__ */ Y(() => e(Z)?.id);
  It(() => {
    const Ee = e(ze);
    let Ke = !0;
    const rt = setTimeout(
      async () => {
        const Et = await i()(Ee);
        Ke && w(Te, Et, !0);
      },
      90
    );
    return () => {
      Ke = !1, clearTimeout(rt);
    };
  });
  const Ge = 220, pe = 110, Ce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let oe = /* @__PURE__ */ $(null), _e = null, Ve = 0;
  const st = (Ee) => e(K)?.querySelectorAll(".frame")[Ee];
  function Ae() {
    _e?.cancel(), _e = null, w(oe, null);
  }
  async function Se(Ee, Ke) {
    const rt = e(K).querySelector(".frames").getBoundingClientRect(), Et = st(Ee).getBoundingClientRect();
    if (Ae(), w(me, Ke, !0), Ce() || (w(oe, r()[Ee].id, !0), await $a(), !e(
      K
      // closed meanwhile
    ))) return;
    const Bt = {
      x: Et.left - rt.left,
      y: Et.top - rt.top,
      w: Et.width,
      h: Et.height
    }, Ht = st(Ee)?.animate({ transform: [qi(Bt, e(ie)[Ee]) ?? "none", "none"] }, {
      duration: Ge,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Ht) return Ae();
    _e = Ht, Ht.onfinish = () => _e === Ht && Ae();
  }
  let Xe = !1;
  function Ue(Ee, Ke) {
    e(Me) || (Xe = Ke, Se(Ee, { id: r()[Ee].id, at: Ee }), e(K).focus({ preventScroll: !0 }));
  }
  async function $e() {
    const Ee = e(U);
    await Se(Ee, null), Xe && e(K) && st(Ee)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function lt(Ee) {
    const Ke = e(U) + Ee;
    Ke < 0 || Ke >= r().length || (Ae(), w(me, { id: r()[Ke].id, at: Ke }, !0));
  }
  It(() => {
    e(U), r().length < 2 && w(me, null), $a().then(() => {
      document.activeElement === document.body && e(K)?.focus({ preventScroll: !0 });
    });
  });
  const wt = 1600;
  let Ne = /* @__PURE__ */ $(!1), Ye = 0;
  function ue() {
    w(Ne, !1), clearTimeout(Ye), Ye = setTimeout(() => w(Ne, !0), wt);
  }
  const ve = 220;
  let Me = /* @__PURE__ */ $(!1), ke = 0;
  function dt() {
    e(Me) || (Ae(), w(ye, window.scrollY - Ie), w(Me, !0), ke = setTimeout(z(), ve));
  }
  function ft(Ee, Ke = !1) {
    if (e(Me)) return;
    if (e(U) < 0) {
      m()(Ee, Ke);
      return;
    }
    const rt = performance.now();
    Ke && rt - Ve < pe || (Ve = rt, lt(Ee));
  }
  function St(Ee) {
    const Ke = [...e(K).querySelectorAll("button:not(:disabled)")].filter((Bt) => Bt.checkVisibility({ visibilityProperty: !0 })), rt = Ke.indexOf(document.activeElement), Et = rt >= 0 || document.activeElement === e(K);
    (Ee.shiftKey ? rt > 0 : Et && rt < Ke.length - 1) || (Ee.preventDefault(), Ke.at(Ee.shiftKey ? -1 : 0)?.focus());
  }
  function J(Ee) {
    if (!(Ee.altKey || Ee.ctrlKey || Ee.metaKey)) {
      if (Ee.key === "Tab") {
        St(Ee);
        return;
      }
      if (Ee.key === "Escape") {
        e(U) >= 0 && !e(Me) ? $e() : dt();
        return;
      }
      if ((Ee.key === "Enter" || Ee.key === " ") && Ee.target === e(K)) {
        if (Ee.preventDefault(), Ee.repeat || !e(N)) return;
        e(U) >= 0 ? $e() : Ue(Math.max(0, e(W)), !1);
        return;
      }
      Ee.key !== "ArrowLeft" && Ee.key !== "ArrowRight" || (Ee.preventDefault(), ft(Ee.key === "ArrowLeft" ? -1 : 1, Ee.repeat));
    }
  }
  function re(Ee) {
    Ee.button !== 0 || !e(K).contains(Ee.target) || Ee.target.closest(".frame, .lane, .actions") || dt();
  }
  _n(() => (e(K)?.focus(), ue(), () => {
    _e?.cancel(), clearTimeout(Ye), clearTimeout(ke);
  }));
  var Re = O1();
  At("keydown", en, J), At("pointerdown", en, re), At("pointermove", en, ue);
  let Oe;
  qt(Re, "", {}, { "--leave": "220ms" });
  var nt = f(Re);
  let ht, Fe;
  yt(nt, 31, r, (Ee) => Ee.id, (Ee, Ke, rt) => {
    var Et = E1();
    let Bt, Ht;
    var Jt = f(Et);
    {
      var Pn = (vn) => {
        var Zt = y1(), Hn = f(Zt);
        a(Hn, () => e(Ke), () => e(ie)[e(rt)], () => e(rt) === e(W)), F(() => ce(Zt, "aria-label", e(rt) === e(U) ? "Back to the whole stack" : `Enlarge photo ${e(rt) + 1} of ${r().length}${e(rt) === e(W) ? ", the cover" : ""}`)), V("click", Zt, (Sa) => e(rt) === e(U) ? $e() : Ue(e(rt), Sa.detail === 0)), y(vn, Zt);
      }, xa = (vn) => {
        var Zt = x1(), Hn = f(Zt);
        a(Hn, () => e(Ke), () => e(ie)[e(rt)], () => !0), y(vn, Zt);
      };
      G(Jt, (vn) => {
        e(N) ? vn(Pn) : vn(xa, -1);
      });
    }
    var tr = h(Jt, 2);
    {
      var ka = (vn) => {
        var Zt = M1();
        let Hn;
        var Sa = f(Zt);
        {
          var Ma = (Jn) => {
            var Qn = k1(), ia = f(Qn);
            el(ia), y(Jn, Qn);
          }, je = (Jn) => {
            var Qn = S1(), ia = f(Qn);
            el(ia), V("click", Qn, () => d()("cover", e(Ke))), y(Jn, Qn);
          };
          G(Sa, (Jn) => {
            e(rt) === e(W) ? Jn(Ma) : Jn(je, -1);
          });
        }
        var la = h(Sa, 2);
        F(() => Hn = Je(Zt, 1, "tools svelte-5g1i2z", null, Hn, {
          small: e(ie)[e(rt)].w < 264,
          tiny: e(ie)[e(rt)].w < 130
        })), V("click", la, () => d()("remove", e(Ke))), y(vn, Zt);
      };
      G(tr, (vn) => {
        e(N) && u() && vn(ka);
      });
    }
    F(
      (vn, Zt) => {
        Bt = Je(Et, 1, "frame svelte-5g1i2z", null, Bt, vn), Ht = qt(Et, "", Ht, Zt);
      },
      [
        () => ({
          cover: e(rt) === e(W),
          large: e(rt) === e(U),
          top: e(Ke).id === e(oe),
          flies: e(rt) === e(W) || l().has(e(Ke).id) || e(Me) && e(rt) === e(U)
        }),
        () => ({
          left: `${e(ie)[e(rt)].x ?? ""}px`,
          top: `${e(ie)[e(rt)].y ?? ""}px`,
          width: `${e(ie)[e(rt)].w ?? ""}px`,
          height: `${e(ie)[e(rt)].h ?? ""}px`,
          "--flight": xe(e(Ke), e(ie)[e(rt)], e(rt))
        })
      ]
    ), Pf(Et, () => u1, () => ({ duration: e(U) >= 0 || Ce() ? 0 : 220 })), y(Ee, Et);
  });
  var q = h(nt, 2);
  let he;
  var De = f(q);
  {
    var We = (Ee) => {
      var Ke = T1(), rt = f(Ke);
      F(() => D(rt, e(ne))), y(Ee, Ke);
    };
    G(De, (Ee) => {
      e(N) && Ee(We);
    });
  }
  var Ze = h(De, 2), ee = f(Ze), ge = h(Ze, 2);
  {
    var He = (Ee) => {
      var Ke = A1(), rt = Qe(Ke);
      let Et;
      var Bt = f(rt);
      el(Bt);
      var Ht = h(Bt, 1, !0), Jt = h(rt, 2), Pn = f(Jt);
      F(() => {
        Et = Je(rt, 1, "crown svelte-5g1i2z", null, Et, { on: e(U) === e(W) }), ce(rt, "aria-disabled", e(U) === e(W)), D(Ht, e(U) === e(W) ? "Cover" : "Make cover"), D(Pn, e(L) ? "Take out" : "Take out of stack");
      }), V("click", rt, () => e(U) !== e(W) && d()("cover", e(Z))), V("click", Jt, () => d()("remove", e(Z))), y(Ee, Ke);
    }, de = (Ee) => {
      var Ke = R1(), rt = h(f(Ke)), Et = f(rt);
      F(
        (Bt) => {
          Ke.disabled = !e(Te)?.day, D(Et, Bt);
        },
        [() => e(Te)?.day ? mt(e(Te).count) : ""]
      ), V("click", Ke, () => c()(s())), y(Ee, Ke);
    };
    G(ge, (Ee) => {
      e(U) >= 0 && u() ? Ee(He) : c() && Ee(de, 1);
    });
  }
  var Le = h(ge, 2);
  {
    var ot = (Ee) => {
      var Ke = P1();
      F(() => ce(Ke, "title", e(N) && e(U) < 0 ? "Show the cover in its folder" : null)), V("click", Ke, () => b()(e(Z))), y(Ee, Ke);
    };
    G(Le, (Ee) => {
      b() && !(e(L) && e(U) >= 0) && Ee(ot);
    });
  }
  var Be = h(Le, 2);
  {
    var et = (Ee) => {
      var Ke = z1(), rt = f(Ke);
      F(() => D(rt, E() ? "Put back" : "Take out")), V("click", Ke, () => k()(e(Z))), y(Ee, Ke);
    };
    G(Be, (Ee) => {
      k() && (!e(N) || e(U) >= 0) && Ee(et);
    });
  }
  var gt = h(Be, 2);
  {
    var pt = (Ee) => {
      var Ke = C1(), rt = f(Ke);
      F(() => D(rt, e(N) ? "Reset stack" : "Put back in stack")), V("click", Ke, () => d()("reset")), y(Ee, Ke);
    }, vt = /* @__PURE__ */ Y(() => e(U) < 0 && u() && (e(N) || p1(u())));
    G(gt, (Ee) => {
      e(vt) && Ee(pt);
    });
  }
  un(q, (Ee) => dn?.(Ee));
  var it = h(q, 2);
  let kt, xt;
  var bt = f(it);
  un(bt, (Ee) => dn?.(Ee));
  var _t = h(it, 2);
  let Rt, Pt;
  var Mt = f(_t);
  un(Mt, (Ee) => dn?.(Ee));
  var sn = h(_t, 2);
  let Vt;
  var fn = f(sn);
  un(fn, (Ee) => dn?.(Ee)), Mn(Re, (Ee) => w(K, Ee), () => e(K)), F(
    (Ee) => {
      Oe = Je(Re, 1, "glass pane svelte-5g1i2z", null, Oe, {
        resting: e(Ne),
        leaving: e(Me),
        still: v(),
        fixing: g()
      }), ce(Re, "aria-label", e(H)), ht = Je(nt, 1, "frames svelte-5g1i2z", null, ht, { one: e(U) >= 0, moving: e(oe) !== null }), Fe = qt(nt, "", Fe, { inset: `${e(I) ?? ""}px ${e(S) ?? ""}px 84px` }), he = Je(q, 1, "glass actions svelte-5g1i2z", null, he, { narrow: e(L) }), D(ee, Ee), kt = Je(it, 1, "lane svelte-5g1i2z", null, kt, { narrow: e(L) }), xt = qt(it, "", xt, {
        width: "44px",
        left: `${(e(L) ? e(S) : (e(S) - P) / 2) ?? ""}px`
      }), ce(bt, "title", `${e(U) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ce(bt, "aria-label", e(U) >= 0 ? "Previous in this stack" : "Previous"), bt.disabled = e(U) >= 0 ? e(U) === 0 : !p(), Rt = Je(_t, 1, "lane svelte-5g1i2z", null, Rt, { narrow: e(L) }), Pt = qt(_t, "", Pt, {
        width: "44px",
        right: `${(e(L) ? e(S) : (e(S) - P) / 2) ?? ""}px`
      }), ce(Mt, "title", `${e(U) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ce(Mt, "aria-label", e(U) >= 0 ? "Next in this stack" : "Next"), Mt.disabled = e(U) >= 0 ? e(U) === r().length - 1 : !x(), Vt = qt(sn, "", Vt, {
        width: "44px",
        right: `${(e(L) ? e(S) : (e(S) - P) / 2) ?? ""}px`
      }), ce(fn, "title", e(U) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(Te)?.day ? Da(e(Te).day, e(L) ? "short" : "long") : ""
    ]
  ), V("click", bt, () => ft(-1)), V("click", Mt, () => ft(1)), V("click", fn, dt), er(Re, "clientWidth", (Ee) => w(O, Ee)), er(Re, "clientHeight", (Ee) => w(B, Ee)), y(n, Re), Ct();
}
Dt(["click"]);
var N1 = /* @__PURE__ */ T('<span class="err svelte-uzy12d"> </span>'), I1 = /* @__PURE__ */ T('<span class="muted svelte-uzy12d"> </span>'), D1 = /* @__PURE__ */ T(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), F1 = /* @__PURE__ */ T('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function j1(n, t) {
  zt(t, !0);
  let a = /* @__PURE__ */ $(null), r = /* @__PURE__ */ $(!1), s = /* @__PURE__ */ $(null);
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
  var l = F1(), i = f(l), c = f(i), u = h(i, 2);
  {
    var d = (v) => {
      var p = N1(), x = f(p);
      F(() => D(x, e(s))), y(v, p);
    }, g = (v) => {
      var p = On(), x = Qe(p);
      {
        var m = (k) => {
          var E = I1(), z = f(E);
          F(
            (O) => D(z, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), y(k, E);
        }, b = (k) => {
          var E = D1(), z = f(E), O = f(z), B = h(z, 2), R = f(B);
          F(
            (P) => {
              D(O, P), D(R, e(a).command);
            },
            [() => mt(e(a).worklist)]
          ), y(k, E);
        };
        G(x, (k) => {
          e(a).worklist === 0 ? k(m) : k(b, -1);
        });
      }
      y(v, p);
    };
    G(u, (v) => {
      e(s) ? v(d) : e(a) && v(g, 1);
    });
  }
  F(() => {
    i.disabled = e(r), D(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), V("click", i, o), y(n, l), Ct();
}
Dt(["click"]);
var B1 = /* @__PURE__ */ T("<button> </button>"), H1 = /* @__PURE__ */ T('<p class="bad svelte-1xjbga"> </p>'), q1 = /* @__PURE__ */ T('<p class="muted svelte-1xjbga"> </p>'), Y1 = /* @__PURE__ */ Nn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), U1 = /* @__PURE__ */ Nn('<path d="m4 4 8 8M12 4l-8 8"></path>'), W1 = /* @__PURE__ */ Nn('<circle cx="8" cy="8"></circle>'), K1 = /* @__PURE__ */ T('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), G1 = /* @__PURE__ */ T('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), V1 = /* @__PURE__ */ T(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), X1 = /* @__PURE__ */ T('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Z1(n, t) {
  zt(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(!1), o = /* @__PURE__ */ $(null), l = /* @__PURE__ */ $(null), i = /* @__PURE__ */ $(null);
  const c = /* @__PURE__ */ Y(() => e(r)?.state === "running"), u = /* @__PURE__ */ Y(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ Y(() => e(r)?.steps.find((Z) => Z.state === "failed"));
  It(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function g() {
    try {
      const Z = await Ut.rebuildStatus();
      w(r, Z, !0), w(o, null), Z.state === "done" && Z.started_at !== e(i) && (w(i, Z.started_at, !0), t.oncomplete?.());
    } catch (Z) {
      w(o, String(Z), !0);
    }
  }
  _n(() => {
    g();
  }), It(() => {
    if (!e(c)) return;
    const Z = setInterval(g, 700);
    return () => clearInterval(Z);
  });
  async function v() {
    w(s, !0), w(o, null);
    try {
      w(r, await Ut.rebuild(), !0);
    } catch (Z) {
      w(o, String(Z), !0);
    }
  }
  var p = X1(), x = Qe(p), m = f(x), b = f(m), k = h(m, 2);
  {
    var E = (Z) => {
      var xe = B1();
      let Ie;
      var ye = f(xe);
      F(() => {
        Ie = Je(xe, 1, "link svelte-1xjbga", null, Ie, { bad: e(r).state === "failed" }), D(ye, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), V("click", xe, () => w(s, !0)), y(Z, xe);
    };
    G(k, (Z) => {
      e(r) && e(r).state !== "idle" && Z(E);
    });
  }
  var z = h(x, 2), O = f(z), B = f(O), R = f(B), P = h(B, 2);
  {
    var L = (Z) => {
      var xe = H1(), Ie = f(xe);
      F(() => D(Ie, e(o))), y(Z, xe);
    };
    G(P, (Z) => {
      e(o) && Z(L);
    });
  }
  var I = h(P, 2), S = f(I);
  {
    var N = (Z) => {
      var xe = $t();
      F(() => D(xe, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), y(Z, xe);
    }, H = (Z) => {
      var xe = $t("The grid now matches your rules.");
      y(Z, xe);
    }, W = (Z) => {
      var xe = $t("This can take a few minutes. You can close this and it carries on.");
      y(Z, xe);
    };
    G(S, (Z) => {
      e(r)?.state === "failed" ? Z(N) : e(r)?.state === "done" ? Z(H, 1) : e(c) && Z(W, 2);
    });
  }
  var K = h(I, 2);
  {
    var be = (Z) => {
      var xe = q1(), Ie = f(xe);
      F(() => D(Ie, e(r).error)), y(Z, xe);
    };
    G(K, (Z) => {
      e(r)?.state === "failed" && Z(be);
    });
  }
  var ae = h(K, 2);
  yt(ae, 21, () => e(r)?.steps ?? [], ta, (Z, xe) => {
    var Ie = G1(), ye = f(Ie), Te = f(ye), ze = f(Te);
    {
      var Ge = ($e) => {
        var lt = Y1();
        y($e, lt);
      }, pe = ($e) => {
        var lt = U1();
        y($e, lt);
      }, Ce = ($e) => {
        var lt = W1();
        F(() => ce(lt, "r", e(xe).state === "running" ? 4 : 2)), y($e, lt);
      };
      G(ze, ($e) => {
        e(xe).state === "done" ? $e(Ge) : e(xe).state === "failed" ? $e(pe, 1) : $e(Ce, -1);
      });
    }
    var oe = h(ye, 2), _e = f(oe), Ve = h(_e), st = f(Ve), Ae = h(oe, 2), Se = f(Ae), Xe = h(Ae, 2);
    {
      var Ue = ($e) => {
        var lt = K1(), wt = h(f(lt), 2), Ne = f(wt);
        F(
          (Ye) => {
            lt.open = e(xe).state === "failed", D(Ne, Ye);
          },
          [() => e(xe).log.join(`
`)]
        ), y($e, lt);
      };
      G(Xe, ($e) => {
        e(xe).log.length && $e(Ue);
      });
    }
    F(() => {
      Je(Ie, 1, zo(e(xe).state), "svelte-1xjbga"), D(_e, a[e(xe).name] ?? e(xe).name), D(st, `, ${e(xe).state ?? ""}`), D(Se, e(xe).seconds === null ? "" : e(xe).seconds + " s");
    }), y(Z, Ie);
  });
  var le = h(ae, 2);
  {
    var se = (Z) => {
      var xe = V1(), Ie = h(f(xe), 6), ye = f(Ie);
      F(() => D(ye, `python -m photolib.restore_state ${e(u) ?? ""}`)), y(Z, xe);
    };
    G(le, (Z) => {
      e(u) && Z(se);
    });
  }
  var me = h(le, 2), U = f(me), ie = f(U), ne = h(U, 2);
  Cl(ne), Mn(z, (Z) => w(l, Z), () => e(l)), F(() => {
    m.disabled = e(c), D(b, e(c) ? "Applying…" : "Apply to grid"), D(R, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), D(ie, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), V("click", m, v), At("close", z, () => w(s, !1)), V("click", z, (Z) => Z.target === e(l) && w(s, !1)), V("click", ne, () => w(s, !1)), y(n, p), Ct();
}
Dt(["click"]);
var J1 = /* @__PURE__ */ T('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Yi = /* @__PURE__ */ T("<option> </option>"), Q1 = /* @__PURE__ */ T('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), $1 = /* @__PURE__ */ T('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function em(n, t) {
  zt(t, !0);
  let a = te(t, "candidate", 3, null), r = te(t, "saving", 3, !1), s = te(t, "counts", 3, null), o = te(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), g = /* @__PURE__ */ Y(() => a() ? i[a().column] ?? ["="] : ["="]), v = /* @__PURE__ */ Y(() => !!a() && a().op !== "is null"), p = /* @__PURE__ */ Y(() => (a()?.decision ?? "exclude") === "exclude"), x = /* @__PURE__ */ Y(() => {
    if (!s())
      return o() ? "Counting…" : e(p) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, B = Bn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const R = `${mt(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${B})`;
    return O > 0 ? `Excludes ${R} more.` : `Brings back ${R}.`;
  });
  function m(O, B) {
    const R = { ...a(), [O]: B };
    if (O === "column") {
      const P = i[B] ?? ["="];
      P.includes(R.op) || (R.op = P[0]), R.value = d.has(B) ? 0 : "";
    }
    O === "op" && B === "is null" && (R.value = null), O === "value" && d.has(R.column) && (R.value = Number(B) || 0), t.onedit(R);
  }
  var b = On(), k = Qe(b);
  {
    var E = (O) => {
      var B = J1(), R = f(B), P = f(R), L = h(R, 2);
      F((I) => D(P, `Showing ${I ?? ""}.`), [() => wo(a()).toLowerCase()]), V("click", L, function(...I) {
        t.onclear?.apply(this, I);
      }), y(O, B);
    }, z = (O) => {
      var B = $1(), R = f(B), P = f(R), L = f(P);
      L.value = L.__value = "exclude";
      var I = h(L);
      I.value = I.__value = "include";
      var S;
      Xs(P);
      var N = h(P, 2);
      yt(N, 21, () => l, ta, (pe, Ce) => {
        var oe = Yi(), _e = f(oe), Ve = {};
        F(() => {
          D(_e, c[e(Ce)]), Ve !== (Ve = e(Ce)) && (oe.value = (oe.__value = e(Ce)) ?? "");
        }), y(pe, oe);
      });
      var H;
      Xs(N);
      var W = h(N, 2);
      yt(W, 21, () => e(g), ta, (pe, Ce) => {
        var oe = Yi(), _e = f(oe), Ve = {};
        F(() => {
          D(_e, u[e(Ce)]), Ve !== (Ve = e(Ce)) && (oe.value = (oe.__value = e(Ce)) ?? "");
        }), y(pe, oe);
      });
      var K;
      Xs(W);
      var be = h(W, 2);
      {
        var ae = (pe) => {
          var Ce = Q1();
          F(() => Oa(Ce, a().value ?? "")), V("input", Ce, (oe) => m("value", oe.currentTarget.value)), y(pe, Ce);
        };
        G(be, (pe) => {
          e(v) && pe(ae);
        });
      }
      var le = h(be, 2), se = f(le);
      se.value = se.__value = "end";
      var me = h(se);
      me.value = me.__value = "0";
      var U;
      Xs(le);
      var ie = h(R, 2), ne = f(ie), Z = f(ne), xe = f(Z), Ie = h(Z, 2), ye = f(Ie), Te = h(ne, 2), ze = f(Te), Ge = h(Te, 2);
      F(
        (pe, Ce, oe) => {
          S !== (S = a().decision ?? "exclude") && (P.value = (P.__value = a().decision ?? "exclude") ?? "", ms(P, a().decision ?? "exclude")), H !== (H = a().column) && (N.value = (N.__value = a().column) ?? "", ms(N, a().column)), K !== (K = a().op) && (W.value = (W.__value = a().op) ?? "", ms(W, a().op)), U !== (U = pe) && (le.value = (le.__value = pe) ?? "", ms(le, pe)), D(xe, e(x)), ce(Ie, "title", Ce), D(ye, oe), Te.disabled = r(), D(ze, r() ? "Saving…" : e(p) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => Jh(a()),
          () => wo(a())
        ]
      ), V("change", P, (pe) => m("decision", pe.currentTarget.value)), V("change", N, (pe) => m("column", pe.currentTarget.value)), V("change", W, (pe) => m("op", pe.currentTarget.value)), V("change", le, (pe) => m("at", pe.currentTarget.value)), V("click", Te, function(...pe) {
        t.onconfirm?.apply(this, pe);
      }), V("click", Ge, function(...pe) {
        t.onclear?.apply(this, pe);
      }), y(O, B);
    };
    G(k, (O) => {
      a() && t.screen.rule === !1 ? O(E) : a() && O(z, 1);
    });
  }
  y(n, b), Ct();
}
Dt(["click", "change", "input"]);
var tm = /* @__PURE__ */ T('<span class="svelte-aof9c2"> </span>'), nm = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), am = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), rm = /* @__PURE__ */ T('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function sm(n, t) {
  zt(t, !0);
  let a = te(t, "rules", 19, () => []), r = te(t, "unmatched", 3, null), s = te(t, "busy", 3, !1);
  var o = rm(), l = f(o), i = h(f(l));
  {
    var c = (m) => {
      var b = tm(), k = f(b);
      F(() => D(k, a().length)), y(m, b);
    };
    G(i, (m) => {
      a().length && m(c);
    });
  }
  var u = h(l, 2), d = f(u), g = h(u, 2), v = f(g);
  yt(v, 19, a, (m) => m.id, (m, b, k) => {
    var E = nm(), z = f(E), O = f(z), B = h(z, 2), R = f(B), P = h(B, 2);
    let L;
    var I = f(P), S = h(P, 2), N = f(S), H = h(S, 2), W = f(H), K = h(W, 2), be = h(K, 2);
    F(
      (ae, le, se) => {
        D(O, e(k) + 1), ce(B, "title", e(b).predicate), D(R, ae), L = Je(P, 1, "dec svelte-aof9c2", null, L, { exclude: e(b).decision === "exclude" }), D(I, e(b).decision === "exclude" ? "Exclude" : "Keep"), D(N, `${le ?? ""} files · ${se ?? ""}`), W.disabled = s() || e(k) === 0, ce(W, "aria-label", `Move rule ${e(k) + 1} up`), K.disabled = s() || e(k) === a().length - 1, ce(K, "aria-label", `Move rule ${e(k) + 1} down`), be.disabled = s(), ce(be, "aria-label", `Delete rule ${e(k) + 1}`);
      },
      [
        () => wo(e(b).term),
        () => mt(e(b).paths),
        () => Bn(e(b).bytes)
      ]
    ), V("click", W, () => t.onmove(e(b), e(k) - 1)), V("click", K, () => t.onmove(e(b), e(k) + 1)), V("click", be, () => t.ondelete(e(b))), y(m, E);
  });
  var p = h(v, 2);
  {
    var x = (m) => {
      var b = am(), k = h(f(b), 6), E = f(k);
      F((z, O) => D(E, `${z ?? ""} files · ${O ?? ""}`), [
        () => mt(r().paths),
        () => Bn(r().bytes)
      ]), y(m, b);
    };
    G(p, (m) => {
      r() && m(x);
    });
  }
  F(() => D(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), y(n, o), Ct();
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
function om(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || lm(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function lm(n, t) {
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
function im(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function cm(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Hu(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Hu(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function um(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return cm(n) + `
` + a;
}
function dm() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, g, v = null, p = !1, x = $r) {
      (!(u === r && d === s && v === o && p === l && x === i) || c[0] !== n[0] || c.length < a) && (t = [], a = 0, r = u, s = d, o = v, l = p, i = x), n = c, !(r <= 0) && (a = lo(t, n, a, r, g, s, o, l, i));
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
    rowOf: (c) => t[qu(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = kn(t, c, c);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < c ? t[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, g) => fm({ rows: t, items: n, width: r, look: s }, c, u, d, g)
  };
}
function qu(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function fm({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = qu(n, s);
  let g;
  if (o === "ArrowUp") g = d - 1;
  else if (o === "ArrowDown") g = d + 1;
  else if (o === "PageUp") g = Math.min(d - 1, b(n[d].top - l));
  else if (o === "PageDown") g = Math.max(d + 1, b(n[d].top + l));
  else return null;
  const v = Fa(n[d], t, a, r)[s - n[d].from], p = i ?? v.x + v.w / 2;
  if (g < 0 || g >= n.length) return { at: s, goal: p };
  const x = (k) => Math.max(k.x - p, p - k.x - k.w, 0);
  return { at: Fa(n[g], t, a, r).reduce(
    (k, E) => x(E) < x(k) ? E : k
  ).index, goal: p };
  function b(k) {
    return kn(n, k, k)[0];
  }
}
function vm(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: m, top: b }, k) => {
    if (!m) return;
    const E = m.slice(0, 4);
    s.at(-1)?.year !== E && s.push({ year: E, held: [] }), s.at(-1).held.push({ day: m, top: b, end: Math.max(b, Math.min(t, n[k + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((m) => m.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const g = d ? s.find((m) => m.year === r) ?? s[0] : null, v = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let p = Math.max(0, Math.floor((a - v) / 2));
  return { rungs: s.map((m) => {
    const b = { year: m.year, y: p, tall: u + (m === g ? 12 * c : 0), slots: Array(12).fill(null) }, k = m === g ? c : Math.max(0, u - c) / 12;
    for (const E of m.held) {
      const z = Number(E.day.slice(5, 7)) - 1, O = l ? 11 - z : z;
      b.slots[O] = { ...E, y: p + c + O * k, tall: k };
    }
    return p += b.tall, b;
  }), pitch: c, named: d, newest: l };
}
function nl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var hm = /* @__PURE__ */ T("<b> </b>"), gm = /* @__PURE__ */ T("<div><span> </span> <!></div>"), pm = /* @__PURE__ */ T('<div role="presentation" aria-hidden="true"></div>');
function mm(n, t) {
  zt(t, !0);
  let a = te(t, "months", 19, () => []), r = te(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ $(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ $(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ $(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ $(!1), u = /* @__PURE__ */ $(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ $(
    null
    // the year that is open
  );
  const g = /* @__PURE__ */ Y(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ Y(() => vm(a(), e(g), e(l), e(d))), p = /* @__PURE__ */ Y(() => e(v).rungs), x = /* @__PURE__ */ Y(() => e(i) === null || !e(p).length ? null : nl(e(v), e(i))), m = /* @__PURE__ */ Y(() => {
    const N = Array.from({ length: 12 }, (H, W) => Jf(`2001-${String(W + 1).padStart(2, "0")}-01`).name[0]);
    return e(v).newest ? N.reverse() : N;
  });
  It(() => {
    const N = e(o)?.slice(0, 4);
    if (e(c) || !N) return;
    const H = setTimeout(() => w(d, N, !0), s);
    return () => clearTimeout(H);
  });
  let b = null;
  It(() => {
    r() || !a().length || (b = null, ln(E));
  });
  function k({ day: N, top: H }) {
    window.scrollTo(0, H), b = { day: N, y: window.scrollY }, E();
  }
  function E() {
    b?.y !== window.scrollY && (b = null);
    const N = b ? b.day : t.dayAt(window.scrollY);
    N !== void 0 && N?.slice(0, 7) !== e(o)?.slice(0, 7) && w(o, N, !0), e(o) && w(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  It(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), _n(() => (window.addEventListener("scroll", E, { passive: !0 }), () => window.removeEventListener("scroll", E)));
  const z = (N) => Math.max(0, Math.min(e(l), N.clientY - N.currentTarget.getBoundingClientRect().top));
  function O(N) {
    N.button !== 0 || !e(p).length || (N.preventDefault(), N.currentTarget.setPointerCapture(N.pointerId), w(c, !0), w(i, z(N), !0), k(nl(e(v), e(i))));
  }
  function B(N) {
    const H = e(i);
    w(i, z(N), !0), e(c) && e(i) !== H && k(nl(e(v), e(i)));
  }
  function R(N) {
    w(c, !1), w(i, null), N.pointerType !== "mouse" && w(u, !1);
  }
  function P() {
    e(c) || (w(u, !1), w(i, null));
  }
  var L = pm();
  let I, S;
  yt(L, 21, () => a().length > 1 ? e(p) : [], (N) => N.year, (N, H) => {
    const W = /* @__PURE__ */ Y(() => e(o)?.startsWith(e(H).year));
    var K = gm();
    let be, ae;
    var le = f(K);
    let se;
    var me = f(le), U = h(le, 2);
    yt(U, 17, () => e(H).slots, ta, (ie, ne, Z) => {
      var xe = hm();
      let Ie;
      qt(xe, "", {}, { "--slot": Z + 1 });
      var ye = f(xe);
      F(
        (Te) => {
          Ie = Je(xe, 1, "svelte-13u5rpl", null, Ie, Te), D(ye, e(ne) ? e(m)[Z] : "");
        },
        [
          () => ({
            none: !e(ne),
            here: e(W) && e(ne)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ne) && e(ne).day === e(x)?.day
          })
        ]
      ), y(ie, xe);
    }), F(
      (ie, ne) => {
        be = Je(K, 1, "rung svelte-13u5rpl", null, be, { open: e(v).named && e(H).year === e(d) }), ae = qt(K, "", ae, { "--y": `${e(H).y ?? ""}px` }), se = Je(le, 1, "svelte-13u5rpl", null, se, ie), D(me, ne);
      },
      [
        () => ({
          here: e(W),
          aim: e(x)?.day.startsWith(e(H).year)
        }),
        () => e(H).year.slice(2)
      ]
    ), y(N, K);
  }), F(() => {
    I = Je(L, 1, "edge svelte-13u5rpl", null, I, { using: e(u) }), ce(L, "hidden", r()), S = qt(L, "", S, { "--pitch": `${e(v).pitch ?? ""}px` });
  }), At("pointerenter", L, () => w(u, !0)), V("pointerdown", L, O), V("pointermove", L, B), V("pointerup", L, R), At("pointercancel", L, R), At("pointerleave", L, P), er(L, "clientHeight", (N) => w(l, N)), y(n, L), Ct();
}
Dt(["pointerdown", "pointermove", "pointerup"]);
const ur = 640, _m = ur * ur / 2, Ra = 32, Wi = 24, Ki = 8, bm = 3, wm = 15e3, ym = 2, xm = 4, km = 80;
function Sm(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let g = [], v = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), m = 0, b = 0, k = 0, E = 0, z = !1, O = !1;
  function B(H) {
    if (!O) {
      g = H.slice(0, Ra * (z ? s.length : Wi)), v = new Set(g);
      for (let W = g.length - 1; W >= 0; W--) {
        const K = o.get(g[W]);
        K !== void 0 && (o.delete(g[W]), o.set(g[W], K));
      }
      R();
    }
  }
  function R() {
    const H = performance.now();
    for (; !O && k < bm && u.length < Ki * 2; ) {
      const W = [];
      for (const K of g)
        if (!(o.has(K) || i.has(K) || H - (c.get(K) ?? -1 / 0) < wm) && W.push(K) === Ki)
          break;
      if (!W.length) return;
      for (const K of W) i.add(K);
      P(W);
    }
  }
  async function P(H) {
    k++;
    try {
      const W = await fetch("/g?l=" + H.join("."));
      if (!W.ok) throw new Error(String(W.status));
      const K = new Uint8Array(await W.arrayBuffer());
      let be = H.length;
      H.forEach((ae, le) => {
        if (K[le] !== 1) {
          c.set(ae, performance.now()), i.delete(ae);
          return;
        }
        u.push({ hash: ae, data: K.subarray(be, be += _m) });
      });
    } catch {
      for (const W of H)
        c.set(W, performance.now()), i.delete(W);
    }
    k--, !O && (u.length && !E && (E = requestAnimationFrame(S)), R());
  }
  function L() {
    for (; !z; ) I();
    if (l.length) return l.pop();
    for (const [H, W] of o)
      if (!(v.has(H) || p.has(H)))
        return o.delete(H), W;
    return null;
  }
  function I() {
    const H = n.createTexture();
    if (n.bindTexture(r, H), n.texStorage3D(r, 1, t, ur, ur, Ra), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(H), z = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const W = s.push(H) * Ra - Ra;
    for (let K = Ra - 1; K >= 0; K--) l.push(W + K);
    z = s.length === Wi;
  }
  function S() {
    if (E = 0, O) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const H = performance.now() + 2;
    for (; u.length && d.length < xm && performance.now() < H; ) {
      for (let W = 0; W < ym && u.length; ) {
        const { hash: K, data: be } = u.shift();
        if (i.delete(K), !v.has(K)) continue;
        const ae = L();
        if (ae === null) {
          c.set(K, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(ae / Ra)]), n.compressedTexSubImage3D(r, 0, 0, 0, ae % Ra, ur, ur, 1, t, be), o.set(K, ae), x.add(K), W++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (E = requestAnimationFrame(S)), x.size && !b && (b = setTimeout(N, Math.max(0, m + km - performance.now()))), R();
  }
  function N() {
    b = 0, m = performance.now();
    const H = x;
    x = /* @__PURE__ */ new Set(), a(H);
  }
  return {
    SIDE: ur,
    want: B,
    /** Where a photograph's is, or null. */
    find(H) {
      const W = o.get(H);
      return W === void 0 ? null : { texture: s[Math.floor(W / Ra)], layer: W % Ra };
    },
    /** These stay where they are until something else is pinned. */
    pin(H) {
      p = H;
    },
    stop() {
      O = !0, cancelAnimationFrame(E), clearTimeout(b), u.length = 0, o.clear();
    }
  };
}
const Va = 256, Gi = Va * Va / 2, Mm = 0.9, Or = 256, Em = 128, Tm = 64, Vi = 2, Am = 2, Rm = 5e3, Pm = 8, zm = 16, Cm = 4, Om = 5, Xi = 1, Zi = [4, 4, 4, 4, 3, 2], al = 21, ai = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, Lm = 12, Nm = `#version 300 es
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
}`, Im = `#version 300 es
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
const Al = (n) => n > Va * Mm;
function Dm(n, t, a, r, s) {
  const o = s ? a - t * (1 + Xi) : t * Xi;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function Fm(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, Nm], [n.FRAGMENT_SHADER, Im]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function jm(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? Fm(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), v = [];
  let p = 0, x = !1, m = !1;
  r.useProgram(o);
  const b = (Ne) => r.getUniformLocation(o, Ne), k = b("size"), E = b("from"), z = b("to"), O = b("turn"), B = b("spread"), R = b("side"), P = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, P);
  for (const Ne of Zi.keys())
    r.enableVertexAttribArray(Ne), r.vertexAttribDivisor(Ne, 1);
  r.enable(r.BLEND);
  const L = Sm(r, l, (Ne) => {
    for (const Ye of Ne) ze.has(Ye) && (pe = !0);
    pe && t.arrived();
  }), I = [];
  let S = 0, N = !1, H = 0, W = 0;
  function K() {
    for (; !m && !x && !N && S < Vi && S + I.length < Vi + Am; ) {
      const Ne = t.next(Tm);
      if (!Ne.length) break;
      for (const Ye of Ne) d.add(Ye);
      ae(Ne);
    }
    m || S || I.length || (g.size && !x && !W && H < Pm && (W = setTimeout(be, Rm * 2 ** Math.min(H++, 4))), t.idle());
  }
  function be() {
    clearTimeout(W), W = 0, N = !1;
    for (const Ne of g) d.delete(Ne);
    g.clear(), K();
  }
  async function ae(Ne) {
    S++;
    try {
      const Ye = await fetch("/g?s=" + Ne.join("."));
      if (!Ye.ok) throw new Error(String(Ye.status));
      const ue = new Uint8Array(await Ye.arrayBuffer()), ve = Ne.filter((Me, ke) => ue[ke] === 1);
      ve.length && (I.push({ hashes: ve, data: ue.subarray(Ne.length) }), H = 0), Ne.forEach((Me, ke) => ue[ke] === 1 || g.add(Me));
    } catch {
      for (const Ye of Ne) g.add(Ye);
      N = !0;
    }
    S--, !m && (I.length && me(), K());
  }
  const le = [];
  let se = 0;
  function me() {
    !se && !m && (se = requestAnimationFrame(U));
  }
  function U() {
    if (se = 0, m) return;
    for (; le.length && r.getSyncParameter(le[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(le.shift());
    const Ne = performance.now() + 2;
    let Ye = !1;
    for (; I.length && !x && le.length < Cm && performance.now() < Ne; ) {
      const ue = I[0], ve = p % Or;
      if (ve === 0 && !ie()) break;
      const Me = Math.min(zm, ue.hashes.length, Or - ve);
      r.bindTexture(i, v[Math.floor(p / Or)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ve,
        Va,
        Va,
        Me,
        l,
        ue.data.subarray(0, Me * Gi)
      );
      for (const ke of ue.hashes.splice(0, Me))
        u.set(ke, p++), Te.has(ke) && (pe = !0);
      ue.data = ue.data.subarray(Me * Gi), ue.hashes.length || I.shift(), le.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ye = !0;
    }
    x && (I.length = 0), Ye && t.arrived(), I.length && me(), K();
  }
  function ie() {
    if (v.length >= Em)
      return x = !0, !1;
    const Ne = r.createTexture();
    return r.bindTexture(i, Ne), r.texStorage3D(i, 1, l, Va, Va, Or), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ne), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), v.push(Ne), !0);
  }
  let ne = 0, Z = 0, xe = 0, Ie = 0, ye = !0;
  const Te = /* @__PURE__ */ new Set(), ze = /* @__PURE__ */ new Set();
  let Ge = /* @__PURE__ */ new Set(), pe = !1, Ce = "";
  function oe() {
    const Ne = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ne === Ce && !ye) return !1;
    Ce = Ne;
    const { rim: Ye, ink: ue, drops: ve, shine: Me, dim: ke } = ai[Ce];
    return r.uniform1f(b("px"), Ie), r.uniform4fv(b("rim"), Ye), r.uniform3fv(b("shadow"), ue), r.uniform3fv(b("drops"), ve), r.uniform1f(b("shine"), Me), r.uniform1f(b("dim"), ke), !0;
  }
  function _e(Ne, Ye, ue) {
    Ye === Z && Ne === xe && ue === Ie || (Z = Ye, xe = Ne, Ie = ue, a.width = Math.round(Ne * ue), a.height = Math.round(Ye * ue), a.style.width = Ne + "px", a.style.height = Ye + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(k, a.width, a.height), ye = !0);
  }
  function Ve({ rows: Ne, items: Ye, width: ue, look: ve, top: Me, upward: ke, vh: dt, whole: ft, between: St }) {
    if (m || ue <= 0) return;
    const J = window.devicePixelRatio || 1, re = Math.min(dt * Om, Math.ceil(ft), Math.floor(c / J));
    if (a.hidden = re <= 0, a.hidden) return;
    _e(ue, re, J), oe() && (ye = !0);
    const Re = Dm(Me, dt, Z, ft, ke), Oe = Me - ne < dt * (ke ? 2 : 0.25) && ne > 0 || ne + Z - Me - dt < dt * (ke ? 0.25 : 2) && ne + Z < ft;
    if (!ye && (!Oe || Re === ne)) return;
    ye = !1, ne = Re, a.style.transform = "translateY(" + ne + "px)";
    const nt = [], ht = St(ne, ne + Z);
    for (let q = ht ? ht[0] : 0; ht && q <= ht[1]; q++) {
      const { top: he, height: De } = Ne[q];
      for (const { index: We, x: Ze, w: ee, dy: ge } of Fa(Ne[q], Ye, ue, ve)) {
        const He = { x: Ze, y: he + ge, w: ee, h: De - ge };
        nt.push({ index: We, a: He, b: He, fade: 0 });
      }
    }
    const Fe = st(nt, Ye, ve, ne, ne);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, P), r.bufferData(r.ARRAY_BUFFER, Fe.data, r.STREAM_DRAW), Ae(Fe);
  }
  function st(Ne, Ye, ue, ve, Me) {
    const ke = Ie;
    Te.clear(), ze.clear(), Ge = /* @__PURE__ */ new Set(), pe = !1;
    const dt = [[], []];
    let ft = 0;
    const St = (Oe, nt, ht, Fe, q, he, De) => {
      let We = u.get(Oe.s);
      We === void 0 && (Te.add(Oe.s), We = u.get(nt.s), Oe = nt);
      let Ze = We === void 0 ? null : v[Math.floor(We / Or)], ee = We === void 0 ? -1 : We % Or;
      const ge = Al(Math.max(Fe.w, Fe.h, q.w, q.h) * ke);
      if (he <= 0 && (ge || We === void 0)) {
        const gt = L.find(Oe.s);
        gt && ({ texture: Ze, layer: ee } = gt), ge && (gt ? Ge : ze).add(Oe.s);
      }
      const [He, de] = Tl(Oe, Fe.w, Fe.h), [Le, ot] = Fe === q ? [He, de] : Tl(Oe, q.w, q.h), Be = dt[De ? 0 : 1][Math.max(0, he)] ??= /* @__PURE__ */ new Map();
      let et = Be.get(Ze);
      et || Be.set(Ze, et = []), et.push(
        Fe.x * ke,
        (Fe.y - ve) * ke,
        Fe.w * ke,
        Fe.h * ke,
        q.x * ke,
        (q.y - Me) * ke,
        q.w * ke,
        q.h * ke,
        He,
        de,
        Le,
        ot,
        ee,
        (he < 0 ? 3 : 5) * ke,
        he,
        De,
        ht[0],
        ht[1],
        ht[2],
        Math.min(Fe.shown ?? Fe.h, Fe.h) * ke,
        Math.min(q.shown ?? q.h, q.h) * ke
      ), ft++;
    };
    for (const { index: Oe, a: nt, b: ht, fade: Fe } of Ne) {
      const q = Ye[Oe], he = u.has(q.s) ? [0, 0, 0] : t.colour(q);
      if (!he) {
        Te.add(q.s);
        continue;
      }
      const De = bs(ue, q);
      if (St(q, q, he, nt, ht, De.length ? 0 : -1, Fe), !De.length) continue;
      const We = Ji(ue, De.length, nt), Ze = nt === ht ? We : Ji(ue, De.length, ht);
      De.forEach((ee, ge) => St(ee, q, he, We[ge], Ze[ge], ge + 1, Fe));
    }
    for (const Oe of dt) Oe.reverse();
    const J = new Float32Array(ft * al);
    let re = 0;
    for (const Oe of dt.flat())
      for (const nt of Oe?.values() ?? [])
        J.set(nt, re), re += nt.length;
    const Re = dt.map(
      (Oe) => Oe.filter(Boolean).map(
        (nt) => [...nt].map(([ht, Fe]) => ({ texture: ht, floats: Fe.length }))
      )
    );
    return { data: J, passes: Re };
  }
  function Ae({ passes: Ne }) {
    let Ye = 0;
    for (const ue of Ne)
      for (const ve of ue) {
        ue.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(B, Lm * Ie), Se(Ye, ve.reduce((Me, { floats: ke }) => Me + ke, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(B, 0);
        for (const { texture: Me, floats: ke } of ve)
          r.bindTexture(i, Me), r.uniform1f(R, v.includes(Me) ? Va : L.SIDE), Se(Ye, ke), Ye += ke;
      }
  }
  function Se(Ne, Ye) {
    let ue = Ne * 4;
    Zi.forEach((ve, Me) => {
      r.vertexAttribPointer(Me, ve, r.FLOAT, !1, al * 4, ue), ue += ve * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ye / al);
  }
  const Xe = r.createBuffer();
  let Ue = null;
  function $e(Ne, Ye, ue, { width: ve, top: Me, vh: ke }) {
    if (m) return;
    const dt = window.devicePixelRatio || 1;
    a.hidden = !1, _e(ve, Math.max(Z, ke), dt), (Me < ne || Me + ke > ne + Z) && (ne = Me < ne ? Me : Me + ke - Z, a.style.transform = "translateY(" + ne + "px)"), oe(), ye = !0, r.bindBuffer(r.ARRAY_BUFFER, Xe), (Ue?.near !== Ne.near || pe) && (Ue = { near: Ne.near, set: st(Ne.near, Ne.items, Ne.look, ...Ne.down) }, r.bufferData(r.ARRAY_BUFFER, Ue.set.data, r.STATIC_DRAW), L.pin(Ge)), r.uniform1f(E, (Ye[0] + Me - ne) * dt), r.uniform1f(z, (Ye[1] + Me - ne) * dt), r.uniform1f(O, ue), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ne + Z - Me - ke) * dt), a.width, Math.ceil(ke * dt) + 1), Ae(Ue.set), r.disable(r.SCISSOR_TEST);
  }
  function lt() {
    Ue = null, L.pin(/* @__PURE__ */ new Set()), r.uniform1f(E, 0), r.uniform1f(O, 0), ye = !0;
  }
  function wt() {
    m = !0, clearTimeout(W), cancelAnimationFrame(se), I.length = 0, u.clear(), L.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    m || (wt(), t.lost());
  }), n.prepend(a), {
    paint: Ve,
    glide: $e,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: lt,
    /** Whether a photograph's picture is here to draw. */
    has: (Ne) => u.has(Ne),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: L.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ne) => Ge.has(Ne),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ne) => d.has(Ne),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      H = 0, N ? be() : K();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ye = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return pe && (ye = !0), pe;
    },
    destroy() {
      wt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const on = 8, lr = 18, Ga = 5, So = 24, Bm = 3, Hm = 380, Qi = 50, qm = 16, Yu = (n, t, a) => n + (t - n) * a;
function rl(n, t, a, r, s = () => 0) {
  return ei(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = Yu(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const qr = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, $i = /* @__PURE__ */ new Map();
function Ym(n, t) {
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
  for (const [u, d, g] of [l.slice(3), l.slice(0, 3)])
    g && (i.shadowColor = qr(o, g), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = qr(s, s[3]), i.fill(), $i.set(a, r), r;
}
function Um({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set();
  let v = 0;
  function p(R) {
    R && u.add(R), v ||= requestAnimationFrame((P) => {
      v = 0;
      for (const S of d) S.draw(P);
      const L = performance.now() + Bm, I = [...u].map((S) => ({ one: S, near: a(S.el) }));
      I.sort((S, N) => Number(N.near) - Number(S.near));
      for (const { one: S, near: N } of I) {
        if (!N && performance.now() > L) break;
        u.delete(S), S.draw(P);
      }
      (u.size || d.size) && p();
    });
  }
  function x(R, P) {
    s.set(R, P), s.size > r && s.delete(s.keys().next().value);
  }
  function m(R) {
    const P = o.get(R);
    o.delete(R);
    for (const L of P ?? []) L.came(R);
  }
  function b() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: R }) => {
      for (const [P, L] of R)
        L ? x(P, L) : o.has(P) && k(P), s.has(P) && m(P);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const R of [...o.keys()])
        k(R), s.has(R) && m(R);
    }, i;
  }
  function k(R) {
    if (l.has(R)) return;
    const P = new Image();
    if (P.fetchPriority = "low", P.src = n(R), P.complete && P.naturalWidth) {
      x(R, P);
      return;
    }
    l.set(R, P);
    const L = (I) => {
      l.get(R) === P && (l.delete(R), I && x(R, P), m(R));
    };
    P.decode().then(() => L(!0), () => L(!1));
  }
  function E(R) {
    const P = s.get(R);
    return P ? (s.delete(R), s.set(R, P), !0) : !1;
  }
  function z(R, P, L = null) {
    let I = R.filter((N) => !E(N));
    const S = I.length && L ? b() : null;
    S || I.forEach(k), I = I.filter((N) => !s.has(N));
    for (const N of I)
      o.has(N) || o.set(N, /* @__PURE__ */ new Set()), o.get(N).add(P);
    return S && S.postMessage({ need: I, list: L() }), I;
  }
  function O(R, P) {
    const L = o.get(R);
    L?.delete(P), !(!L || L.size) && (o.delete(R), l.get(R)?.removeAttribute("src"), l.delete(R));
  }
  function B() {
    const R = document.createElement("canvas");
    R.className = "deck", R.setAttribute("aria-hidden", "true"), R.hidden = !0;
    const P = R.getContext("2d", { willReadFrequently: !0 }), L = /* @__PURE__ */ new Set();
    let I = null, S = !1, N = 0, H = 0, W = [], K = [];
    const be = { el: R, came: ae, draw: le };
    function ae(U) {
      L.delete(U), L.size || p(be);
    }
    function le(U, ie = !1) {
      if (!I) return;
      const { frames: ne, w: Z, h: xe, look: Ie, tint: ye } = I;
      let Te = !1;
      K = ne.map((Se, Xe) => {
        const Ue = Math.min(1, Math.max(0, (U - H - Qi - (Xe + 1) * qm) / Hm));
        return Te ||= Ue < 1 && W[Xe] !== N, Yu(W[Xe] ?? 0, N, 1 - (1 - Ue) ** 3);
      }), Te ? d.add(be) : d.delete(be);
      const ze = window.devicePixelRatio || 1, Ge = rl(Ie, ne.length, Z, xe, () => 1), pe = Math.ceil(on - Ge[Ge.length - 1].y), Ce = Math.round((Z + on * 2) * ze), oe = Math.round((pe + lr) * ze);
      (R.width !== Ce || R.height !== oe) && (R.width = Ce, R.height = oe, R.style.width = Z + on * 2 + "px", R.style.height = pe + lr + "px", R.style.top = -pe + "px", R.style.left = -on + "px");
      const _e = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ve = S ? getComputedStyle(R).getPropertyValue("--accent") : "";
      P.setTransform(1, 0, 0, 1, 0, 0), P.clearRect(0, 0, Ce, oe), P.setTransform(ze, 0, 0, ze, on * ze, pe * ze);
      const st = rl(Ie, ne.length, Z, xe, (Se) => K[Se]);
      for (let Se = st.length - 1; Se >= 0; Se--)
        se(st[Se], ne[Se], ye, Se + 1, _e, ze, Ve, ie);
      if (ie) return;
      const Ae = P.createLinearGradient(0, Ga - 1, 0, lr);
      Ae.addColorStop(0, "rgb(0 0 0 / 0)"), Ae.addColorStop(1, "rgb(0 0 0 / 1)"), P.globalCompositeOperation = "destination-out", P.fillStyle = Ae, P.fillRect(-on, Ga - 1, Z + on * 2, lr), P.globalCompositeOperation = "source-over";
    }
    function se({ x: U, y: ie, w: ne, h: Z }, xe, Ie, ye, Te, ze, Ge, pe) {
      const { shine: Ce, dim: oe, rim: _e } = ai[Te];
      if (pe) {
        const $e = (lt, wt) => {
          P.beginPath(), P.roundRect(U - lt, ie - lt, ne + lt * 2, lr - ie + Ga * 2, Ga + lt), P.fillStyle = wt, P.fill();
        };
        $e(1, qr(_e, _e[3])), $e(0, qr(Ie.map((lt) => lt * (1 - oe * ye))));
        return;
      }
      const Ve = Ym(Te, ze), st = Math.min(So, ne / 2 + on) * ze, Ae = Math.min(Z, lr - ie), Se = ($e, lt, wt, Ne, Ye) => P.drawImage(Ve, $e, 0, lt, Ye * ze, wt, ie - on, Ne, Ye);
      Se(0, st, U - on, st / ze, on + Ae), Se(So * ze, ze, U - on + st / ze, ne + on * 2 - st * 2 / ze, on + 1), Se(Ve.width - st, st, U + ne + on - st / ze, st / ze, on + Ae);
      const Xe = ($e = 0) => P.roundRect(U, ie + $e, ne, Ae + Ga, [Ga, Ga, 0, 0]);
      P.save(), P.beginPath(), Xe(), P.fillStyle = qr(Ie), P.fill(), P.clip();
      const Ue = s.get(xe.s);
      if (Ue) {
        const [$e, lt] = Tl({ w: Ue.width, h: Ue.height }, ne, Z), [wt, Ne] = [Ue.width * $e, Ue.height * lt], [Ye, ue] = [(Ue.width - wt) / 2, (Ue.height - Ne) / 2];
        P.drawImage(Ue, Ye, ue, wt, Ne * Ae / Z, U, ie, ne, Ae);
      }
      P.globalAlpha = Ge ? 0.5 : oe * ye, P.fillStyle = Ge || "#000", P.fillRect(U, ie, ne, Ae), Ce && (P.beginPath(), Xe(), Xe(1), P.globalAlpha = Ce, P.fillStyle = "#fff", P.fill("evenodd")), P.restore();
    }
    function me() {
      for (const U of L) O(U, be);
      L.clear();
    }
    return {
      el: R,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(U, ie, ne, Z, xe, Ie = null) {
        me(), I = { frames: U, w: ie, h: ne, look: Z, tint: xe ?? [0.12, 0.12, 0.14] }, R.hidden = !1, g.add(be), [N, H, W] = [0, 0, U.map(() => 0)];
        for (const ye of z(U.map(({ s: Te }) => Te), be, Ie)) L.add(ye);
        le(performance.now(), L.size > 0);
      },
      /** The cover is another size. */
      resize(U, ie) {
        I && (Object.assign(I, { w: U, h: ie }), le(performance.now()));
      },
      hide() {
        I && (me(), I = null, S = !1, R.hidden = !0, g.delete(be), u.delete(be), d.delete(be));
      },
      /** Pointed at, or not any more. */
      open(U) {
        !I || N === Number(U) || ([W, N, H] = [K, Number(U), performance.now()], U || (H -= Qi), d.add(be), p(be));
      },
      /** Selected, or not any more. */
      wash(U) {
        S !== U && (S = U, I && p(be));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!I) return /* @__PURE__ */ new Map();
        const U = rl(I.look, I.frames.length, I.w, I.h, (ie) => K[ie]);
        return new Map(I.frames.map(({ id: ie }, ne) => [ie, U[ne]]));
      }
    };
  }
  return {
    create: B,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(R, P = !1) {
      if (!R.length && !i) return;
      const I = R.flatMap((S) => S.close ? S.list : []).slice(0, r / 2).reverse().filter((S) => !E(S)).reverse();
      b()?.postMessage({ lists: R.map(({ list: S }) => S), needs: I, waiting: [...o.keys()], first: P });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(R) {
      return new Promise((P) => {
        const L = /* @__PURE__ */ new Set(), I = {
          came(S) {
            L.delete(S), L.size || P();
          }
        };
        for (const S of z(R, I)) L.add(S);
        L.size || P();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const R of g) p(R);
    },
    destroy() {
      cancelAnimationFrame(v), i?.terminate(), s.clear();
    }
  };
}
const Wm = 1.35, Km = 1.55, Gm = 1.1, Vm = 25, Xm = 15;
function Zm({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? Vm : Xm, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, g = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(g) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: g };
}
function ec(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = ti.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? Km : Wm));
  return a ? l.find((i) => s(a(i), a(n)) >= Gm) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const tc = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function Jm(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function Qm({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function $m(n, t, a, r) {
  const s = (m, b) => {
    const k = m.rows[b];
    return Fa(k, m.items, m.width, m.look).map(({ index: E, x: z, w: O, dy: B }) => ({
      index: E,
      x: z,
      y: k.top + B,
      w: O,
      h: k.height - B,
      top: k.top
    }));
  }, o = kn(n.rows, ...a), l = kn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = t0(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), g = [], v = ({ x: m, w: b }) => m + b <= 0 || m >= n.width, p = (m, [b, k]) => m.top + m.height >= b && m.top <= k;
  for (const [m, b] of u) {
    if (!p(n.rows[m], a) && !p(t.rows[b], r)) continue;
    const k = s(n, m), E = s(t, b), z = Math.max(k[0].index, E[0].index), O = Math.min(k[k.length - 1].index, E[E.length - 1].index), B = (R, P) => R[P - R[0].index];
    for (const R of k) {
      const { index: P } = R, L = P >= z && P <= O, I = P < z ? z : O, S = L ? B(E, P) : nc(R, B(k, I), B(E, I));
      g.push({ index: P, a: R, b: S, only: L ? 0 : -1, fade: L || v(S) ? 0 : -1 });
    }
    for (const R of E) {
      const { index: P } = R;
      if (P >= z && P <= O) continue;
      const L = P < z ? z : O, I = nc(R, B(E, L), B(k, L));
      g.push({ index: P, a: I, b: R, only: 1, fade: v(I) ? 0 : 1 });
    }
  }
  const x = (m, b, k, E, z) => {
    const [O, B] = Mo(m.rows, i, c);
    for (let R = O; R <= B; R++) {
      if (E.has(R) || !p(m.rows[R], k)) continue;
      const P = n0(m, b, E, R);
      for (const L of s(m, R)) {
        const I = P(L);
        g.push({ index: L.index, a: z < 0 ? L : I, b: z < 0 ? I : L, only: z, fade: z });
      }
    }
  };
  return x(n, t, a, u, -1), x(t, n, r, d, 1), g;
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
function e0(n, t, a) {
  let [r] = Mo(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function t0(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = Mo(n, a, r), [c, u] = Mo(t, a, r), d = [];
  for (let p = l, x = c; p <= i && x <= u; ) {
    const m = Math.min(n[p].to, t[x].to) - Math.max(n[p].from, t[x].from), b = Math.abs(n[p].top + n[p].height / 2 - s);
    m > 0 && d.push({ i: p, j: x, worth: m / (1 + 2 * b / o) }), n[p].to < t[x].to ? p++ : x++;
  }
  d.sort((p, x) => x.worth - p.worth);
  const g = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map();
  for (const { i: p, j: x } of d)
    g.has(p) || v.has(x) || (g.set(p, x), v.set(x, p));
  return { ofA: g, ofB: v };
}
function nc(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function n0(n, t, a, r) {
  const s = t.size / n.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let p = r + v; n.rows[p] && Math.abs(p - r) < 12; p += v)
      if (a.has(p)) return { here: o(n.rows[p]), there: o(t.rows[a.get(p)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, g = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (v) => ({ ...v, y: v.y + g - i, top: v.top + g - i });
}
const ac = 2500, a0 = 6e4, r0 = 1500, rc = 2, s0 = 200, sc = 0.5, o0 = 2, l0 = 2, i0 = 3e3, c0 = 4, oc = 1, sl = 2, lc = 4, u0 = 3e7, Js = 1.2, Qs = 110, d0 = 40, f0 = 2200, ic = 120, v0 = 450, h0 = 4, g0 = 80, cc = 150, p0 = 900, m0 = 4, _0 = 400, Lr = 8, b0 = 12, w0 = 4, y0 = 48, uc = 4, dc = 1, x0 = 200, nn = /* @__PURE__ */ new WeakMap();
function k0(n) {
  return nn.get(n).photo.getBoundingClientRect();
}
function S0(n) {
  const { cards: t, photo: a, deck: r } = nn.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function M0(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const g = Um({
    address: wi,
    online: gn,
    seen: (_) => ge.has(Number(_.parentElement?.dataset.index)),
    most: gn ? 1200 : 400
  });
  let v = 0, p = a.look ?? "plain", x = p, m = a.order ?? null, b = a.beside ?? !1, k = a.tall ?? $r, E = Hr(k), z = 0, O = null, B = null, R = null, P = null, L = !1, I = !1, S = 0, N = 0, H = 0, W = a.onState || (() => {
  }), K = !0, be = 0, ae = !1, le = !1, se = null, me = !1;
  function U(_) {
    if (S <= 0) return;
    const A = s.length, C = je ? je.began : E;
    if (v = lo(s, r, v, S, _, p, m, b, C), s.length > A) {
      const j = s[s.length - 1];
      z = j.top + j.height + cn;
      for (const X of s.slice(A)) o.push(...Qo(X, r, S, p));
    }
    ne();
  }
  function ie() {
    if (B === null || L || S <= 0 || v >= B) return 0;
    const _ = s.length ? v / s.length : Math.max(1, S / E), A = s.length ? z / s.length : E + cn, C = Math.round((B - v) / _ * A);
    return Math.max(0, Math.min(C, u0 - z));
  }
  function ne() {
    n.style.height = z + ie() + "px", t.style.top = Math.max(0, z - 1) + "px";
  }
  function Z() {
    return window.scrollY - n.offsetTop;
  }
  function xe(_) {
    for (const X of [c, i])
      for (let fe = X.length - 1; fe >= 0; fe--)
        if (X[fe].classList.contains("stacked") === _) return X.splice(fe, 1)[0];
    const A = document.createElement("div");
    A.className = _ ? "tile stacked" : "tile", A.tabIndex = -1;
    const C = document.createElement("div");
    C.className = "tile-photo";
    const j = document.createElement("img");
    return j.decoding = "async", j.draggable = !1, j.addEventListener("load", () => {
      nn.get(A).thumbed = !0, Ue(A);
    }), j.addEventListener("error", () => A.classList.add("missing")), C.appendChild(j), A.appendChild(C), nn.set(A, { img: j, photo: C, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(A), A;
  }
  function Ie(_, A, C = !1) {
    const j = nn.get(A);
    for (const X of [j.img, ...j.cards.map((fe) => fe.firstChild)])
      X.complete || X.removeAttribute("src");
    if (Xe(j), j.deck?.hide(), j.asked = j.thumbed = !1, A.classList.remove("loaded", "missing", "error", "found"), j.photo.style.backgroundImage = "", l.delete(_), ee.delete(_), j.kept = C && !A.contains(document.activeElement), j.kept) {
      c.push(A);
      return;
    }
    A.remove(), i.push(A);
  }
  function ye(_) {
    const A = nn.get(_);
    if (!A.asked) return;
    A.cards.slice(0, A.frames.length).every((j) => j.firstChild.complete) && _.classList.add("dealt");
  }
  function Te(_, A) {
    const C = nn.get(_);
    for (!d && !C.deck && (C.deck = g.create(), _.insertBefore(C.deck.el, C.photo)); d && C.cards.length < A; ) {
      const j = document.createElement("div");
      j.className = "print", j.hidden = !0;
      const X = document.createElement("img");
      X.decoding = "async", X.draggable = !1, X.fetchPriority = "low", X.addEventListener("load", () => {
        j.classList.add("in"), ye(_);
      }), X.addEventListener("error", () => ye(_)), j.appendChild(X), _.insertBefore(j, _.firstChild), j.style.setProperty("--deep", String(C.cards.length + 1)), C.cards.push(j);
    }
    C.tally || (C.tally = document.createElement("span"), C.tally.className = "tally-chip", C.tally.textContent = "0", C.photo.appendChild(C.tally));
  }
  function ze(_, A, C, j, X, fe) {
    const we = nn.get(_);
    C.length && Te(_, C.length), _.classList.remove("dealt"), we.frames = d ? C : [], we.w = j, we.h = X, !d && C.length && we.deck.show(C, j, X, p, re(A), fe && !ke ? null : () => vt(Number(_.dataset.index)));
    for (const qe of we.cards)
      qe.hidden || (qe.hidden = !0, qe.className = "print");
    we.tally && (we.tally.firstChild.data = String(A.n));
  }
  function Ge(_, A) {
    const C = ei(p, _.frames.length, _.w, _.h);
    _.frames.forEach((j, X) => {
      const fe = _.cards[X];
      fe.dataset.id = String(j.id), fe.className = A ? "print" : "print prompt", fe.style.setProperty("--rest", Ne(C[X].rest)), fe.style.setProperty("--open", Ne(C[X].open)), fe.hidden = !1, fe.firstChild.src = wi(j.s);
    });
  }
  const pe = /* @__PURE__ */ new Set(), Ce = /* @__PURE__ */ new Map();
  let oe = 0;
  const _e = (_, A) => a.sharp && !pe.has(_.s) && Og(_, A.w, A.h, devicePixelRatio);
  function Ve(_ = Z(), A = window.innerHeight) {
    if (!a.sharp || !K || je || d && ke >= Js) return;
    const C = d ? 0 : Math.min(A, ke * cc) * (ae ? -1 : 1), j = [];
    for (const [X, fe] of l) {
      const we = nn.get(fe), qe = r[X];
      if (!we.edge && !_e(qe, we)) continue;
      const ct = we.y + we.h / 2 - _ - A / 2, at = Math.abs(ct - C) - we.h / 2, M = Math.max(we.w, we.h) * devicePixelRatio;
      we.edge && at > A * 2 ? (Xe(we), Ue(fe)) : ir(M) > we.edge && at < A && j.push({ el: fe, item: qe, away: at, long: M });
    }
    j.sort((X, fe) => X.away - fe.away);
    for (const { el: X, item: fe, long: we } of j.slice(0, h0 - oe)) st(X, fe.s, we);
  }
  async function st(_, A, C) {
    const j = nn.get(_), X = new Image();
    Se(j), j.coming = X;
    const fe = new Promise((we, qe) => j.halt = qe);
    j.edge = ir(C), X.alt = "", X.draggable = !1, X.src = po(A, C), oe++;
    try {
      const we = X.decode().catch((qe) => {
        if (j.coming !== X || gn || j.edge === ir(1 / 0)) throw qe;
        return j.edge = ir(1 / 0), X.src = po(A), X.decode();
      });
      await Promise.race([we, fe]), j.coming === X && Ae(j, A, X);
    } catch {
      j.coming === X && (j.coming = null, j.sharp || (j.edge = 0, pe.add(A)));
    }
    Ue(_), oe--, Ve(dt.top, dt.vh);
  }
  function Ae(_, A, C) {
    _.sharp?.remove(), _.sharp = C, _.coming = null, _.img.after(C), Ce.delete(A), Ce.set(A, { img: C, edge: _.edge }), Ce.size > g0 && Ce.delete(Ce.keys().next().value);
  }
  function Se(_) {
    _.coming?.removeAttribute("src"), _.coming = null, _.halt?.();
  }
  function Xe(_) {
    _.sharp?.remove(), Se(_), _.sharp = null, _.edge = 0;
  }
  function Ue(_) {
    const A = nn.get(_), C = r[Number(_.dataset.index)];
    if (!C || !A.thumbed) return;
    const j = !A.sharp && _.classList.contains("backed") && d?.clear(C.s) && _e(C, A);
    _.classList.toggle("loaded", !j);
  }
  let $e = null, lt = 0;
  function wt(_, A) {
    if (!d) return;
    const C = ke === 0;
    if (clearTimeout(lt), C || (lt = setTimeout(() => {
      !K || je || (ke = 0, wt(Z(), window.innerHeight));
    }, Qs)), $e && $e.tall === E && $e.still === C && $e.count === s.length && Math.abs($e.top - _) < A / 4) return;
    $e = { top: _, tall: E, still: C, count: s.length };
    const X = ae ? -1 : 1, fe = _ + A / 2 + ke * cc * X, [we, qe] = ae ? [uc, dc] : [dc, uc], ct = kn(s, fe - A * (0.5 + we), fe + A * (0.5 + qe));
    if (!ct) return d.want([]);
    const at = [];
    for (let Q = ct[0]; Q <= ct[1]; Q++) {
      const Pe = s[Q], ut = (Pe.top + Pe.height / 2 - fe) * X;
      at.push({ row: Pe, away: ut < 0 ? -ut * 2 : ut });
    }
    at.sort((Q, Pe) => Q.away - Pe.away);
    const M = [];
    for (const { row: Q } of at)
      for (const { index: Pe, w: ut } of Fa(Q, r, S, p))
        (Al(Math.max(ut, Q.height) * devicePixelRatio) || C && M.length < x0) && M.push(r[Pe].s);
    d.want(M);
  }
  const Ne = ({ y: _, s: A }) => `translateY(${_.toFixed(2)}px) scale(${A.toFixed(4)})`;
  let Ye = 0;
  function ue(_ = Z()) {
    if (clearTimeout(Ye), Ye = 0, p === "plain" || !K || !d) return;
    const A = window.innerHeight, C = _ - A / 2, j = kn(s, C, C + A * 2);
    if (j)
      for (let X = s[j[0]].from; X < s[j[1]].to; X++) {
        const fe = nn.get(l.get(X));
        if (!fe || fe.asked || (fe.asked = !0, !fe.frames.length)) continue;
        const we = l.get(X).classList.contains("backed");
        Ge(fe, ke === 0 && !fe.kept && !we && ge.has(X));
      }
  }
  let ve = 0, Me = 0, ke = 0, dt = { top: 0, vh: window.innerHeight };
  function ft({ top: _, vh: A }) {
    ke < Js ? (ue(_), Ve(_, A)) : (d || Ve(_, A), clearTimeout(Ye), Ye = setTimeout(() => {
      ke = 0, ue(), Ve();
    }, Qs));
  }
  function St(_, A, C, j, X, fe) {
    let we = l.get(_);
    const qe = r[_];
    if (ee.delete(_)) {
      const ct = nn.get(we);
      ct.w = j, ct.h = X, ct.deck?.resize(j, X), we.classList.contains("loaded") || u.push(_);
    }
    if (!we) {
      const ct = bs(p, qe);
      we = xe(ct.length > 0), we.dataset.index = String(_);
      const at = nn.get(we).img;
      ze(we, qe, ct, j, X, fe), at.fetchPriority = fe ? "high" : "low", we.classList.remove("loaded", "missing"), at.src = Ir(qe.s), at.complete && at.naturalWidth && (nn.get(we).thumbed = !0, we.classList.add("loaded"));
      const M = d?.has(qe.s) ?? !1;
      we.classList.toggle("backed", M);
      const Q = _e(qe, nn.get(we)) ? Ce.get(qe.s) : null;
      Q && !Q.img.isConnected && Q.edge >= ir(Math.max(j, X) * devicePixelRatio) && (nn.get(we).edge = Q.edge, Ae(nn.get(we), qe.s, Q.img)), M || u.push(_), a.fill && a.fill(we, qe), J(we), we.isConnected || n.appendChild(we), l.set(_, we);
    }
    nn.get(we).y = C, we.style.width = j + "px", we.style.height = X + "px", we.style.transform = "translate(" + A + "px," + C + "px)";
  }
  function J(_) {
    nn.get(_).deck?.wash(_.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function re(_) {
    return _.tint === void 0 && (_.tint = _.th ? a.average(_.th) : null), _.tint;
  }
  function Re(_, A) {
    A.th && (A.url === void 0 && (A.url = a.thumbHash(A.th)), A.url && (nn.get(_).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function Oe() {
    H = 0;
    const _ = performance.now() + c0, A = [];
    for (const j of u) {
      const X = l.get(j);
      X && !X.classList.contains("loaded") && A.push(j);
    }
    A.sort((j, X) => Number(ge.has(X)) - Number(ge.has(j)));
    let C = 0;
    for (; C < A.length && performance.now() < _; ) {
      const j = A[C++];
      Re(l.get(j), r[j]);
    }
    u.length = 0;
    for (const j of A.slice(C)) u.push(j);
    u.length && (H = requestAnimationFrame(Oe));
  }
  const nt = /* @__PURE__ */ new Map(), ht = [];
  let Fe = "";
  function q(_, A) {
    const C = o.length ? kn(o, _ - A, _ + A * 2) : null, j = C ? C.join() : "";
    if (j !== Fe) {
      Fe = j;
      for (const [X, fe] of nt)
        C && X >= C[0] && X <= C[1] || (nt.delete(X), fe.remove(), ht.push(fe));
      for (let X = C?.[0] ?? 0; C && X <= C[1]; X++) {
        if (nt.has(X)) continue;
        const fe = o[X], we = ht.pop() ?? a.makeHead();
        we.dataset.head = String(X), he(we, fe), n.appendChild(we), nt.set(X, we);
      }
    }
  }
  function he(_, A) {
    _.style.width = A.w + "px", _.style.height = A.height + "px", _.style.transform = "translate(" + A.x + "px," + A.top + "px)", a.fillHead(_, A, We(A.at));
  }
  function De() {
    for (const _ of nt.values())
      _.remove(), ht.push(_);
    nt.clear(), o.length = 0, Fe = "";
  }
  function We(_) {
    const A = Na(r, _, m);
    let C = _ + 1;
    for (; C < r.length && Na(r, C, m) === A; ) C++;
    return r.slice(_, C);
  }
  let Ze = 0;
  const ee = /* @__PURE__ */ new Set(), ge = /* @__PURE__ */ new Set();
  let He = 0, de = 0;
  function Le(_, A, C) {
    cancelAnimationFrame(He), He = 0;
    const j = C ? 1 / 0 : performance.now() + l0, X = s[_[0]].from, fe = s[_[1]].to, we = [];
    for (const tt of l.keys()) (tt < X || tt >= fe) && we.push(tt);
    const qe = [];
    for (let tt = _[0]; tt <= _[1]; tt++) qe.push(tt);
    const ct = window.innerHeight, at = (tt) => tt.top < A + ct && tt.top + tt.height > A, M = (tt) => at(tt) ? 0 : tt.top < A === ae ? 1 : 2;
    qe.sort((tt, Tt) => M(s[tt]) - M(s[Tt]) || (ae ? Tt - tt : tt - Tt)), ge.clear();
    for (const tt of qe) {
      if (!at(s[tt])) break;
      for (let Tt = s[tt].from; Tt < s[tt].to; Tt++) ge.add(Tt);
    }
    let Q = !1, Pe = 0;
    const ut = !kt(A, ct);
    for (const tt of qe) {
      const Tt = s[tt];
      if (!(!ee.size && l.has(Tt.from) && l.has(Tt.to - 1))) {
        if (!(ut && at(Tt)) && j < 1 / 0 && (Q = Pe++ >= o0 || performance.now() > j))
          break;
        for (let Gt = Tt.from; Gt < Tt.to && we.length; Gt++) {
          const Yt = we.pop();
          Ie(Yt, l.get(Yt), !0);
        }
        ot(Tt, at(Tt));
      }
    }
    for (const tt of c) tt.remove();
    for (i.push(...c.splice(0)); we.length && !(Q ||= performance.now() > j); ) {
      const tt = we.pop();
      Ie(tt, l.get(tt));
    }
    Q && (He = requestAnimationFrame(() => Be())), u.length && !H && (H = requestAnimationFrame(Oe));
  }
  function ot(_, A) {
    for (const C of Fa(_, r, S, p))
      St(C.index, C.x, _.top + C.dy, C.w, _.height - C.dy, A);
  }
  function Be(_ = !1) {
    if (!K || je) return;
    const A = window.innerHeight, C = window.scrollY, j = C - n.offsetTop, X = performance.now();
    if (dt = { top: j, vh: A }, C !== ve) {
      ae = C > 0 && C < ve;
      const at = Math.max(1, X - Me);
      ke += (Math.abs(C - ve) / at - ke) * (1 - Math.exp(-at / d0)), ve = be = C, Me = X;
    } else X - Me >= Qs && (ke = 0);
    d?.paint({
      rows: s,
      items: r,
      width: S,
      look: p,
      top: j,
      upward: ae,
      vh: A,
      whole: z,
      between: (at, M) => kn(s, at, M)
    }), wt(j, A), q(j, A);
    const fe = kt(j, A), we = fe ? sc : ae ? sl : oc, qe = fe ? sc : ae ? oc : sl, ct = kn(s, j - A * we, j + A * (1 + qe));
    if (ct) {
      if (C !== Ze && (Ze = C, Ht = ae ? Math.max(0, s[ct[0]].from - s0) : s[ct[0]].from), clearTimeout(de), !_ && ke >= Js && fe) {
        clearTimeout(Ye), de = setTimeout(Be, Qs);
        return;
      }
      ke && it(ct, A), Le(ct, j, _), gt(ct, A), ke || it(ct, A), ft(dt);
    }
  }
  const et = /* @__PURE__ */ new Map();
  function gt(_, A) {
    if (d || !a.readAhead || ke < Js) return;
    const C = ae ? -1 : 1, j = Math.min(ke * p0, A * m0), X = s[ae ? _[0] : _[1]];
    for (let fe = (ae ? _[0] : _[1]) + C; s[fe] && !(Math.abs(s[fe].top - X.top) > j); fe += C)
      for (let we = s[fe].from; we < s[fe].to; we++) {
        const { s: qe } = r[we];
        if (et.has(qe)) continue;
        const ct = new Image();
        ct.fetchPriority = "low", ct.src = Ir(qe), et.set(qe, ct);
      }
    for (const [fe, we] of et) {
      if (et.size <= _0) break;
      we.complete || we.removeAttribute("src"), et.delete(fe);
    }
  }
  let pt = -1;
  function vt(_) {
    const A = _ - _ % Lr;
    return r.slice(A, A + Lr).flatMap((C) => bs(p, C).map(({ s: j }) => j));
  }
  function it(_, A) {
    if (d || !a.readAhead || p === "plain") return;
    const C = ae ? _[0] : _[1];
    if (C === pt) return;
    pt = C;
    const j = (at) => {
      const [M, Q] = kn(s, dt.top - A * at, dt.top + A * (1 + at)) ?? _;
      return [Math.floor(s[M].from / Lr), Math.ceil(s[Q].to / Lr)];
    }, [X, fe] = j(b0), we = j(w0), qe = Math.floor(s[C].from / Lr), ct = [];
    for (let at = X; at < fe; at++) {
      const M = (at - qe) * (ae ? -1 : 1);
      ct.push({ k: at, away: M < 0 ? -M * 2 : M, close: at >= we[0] && at < we[1] });
    }
    ct.sort((at, M) => at.away - M.away), ct.length = Math.min(ct.length, y0), g.ahead(ct.map(({ k: at, close: M }) => ({ list: vt(at * Lr), close: M })), ke > 0);
  }
  function kt(_, A) {
    const C = d && kn(s, _, _ + A);
    if (!C) return !1;
    const j = s[C[0]].from, X = s[C[1]].to;
    let fe = 0;
    for (let we = j; we < X; we++) d.has(r[we].s) || fe++;
    return fe <= (X - j) * 0.1;
  }
  function xt(_ = Z()) {
    return S <= 0 || !K ? !1 : z - (_ + window.innerHeight) < ac;
  }
  function bt() {
    return a.readAhead && K && S > 0 && !L && r.length < a0;
  }
  function _t() {
    bt() ? Mt(!0) : d ? d.load() : Rt();
  }
  function Rt() {
    for (let _ = 0; _ < rc; _++) tr();
  }
  let Pt = Promise.resolve();
  function Mt(_ = !1) {
    return I || L || me || (I = !0, Pt = rt(_)), Pt;
  }
  function sn(_) {
    typeof _.stacks == "number" ? (B = _.stacks, R = typeof _.total == "number" ? _.total : null, P = _.stacked ?? null) : typeof _.total == "number" && (B = _.total);
  }
  function Vt(_, A) {
    for (const C of _.photos) r.push(C);
    O = _.next, L = O === null, sn(_), U(L), d?.spoil(), Be(), d?.load(), W({ loading: !A, count: r.length, exhausted: L, total: B, tiles: R, stacked: P });
  }
  async function fn() {
    const _ = N, A = se;
    let C = !1;
    W({ loading: !0, exhausted: !1 });
    try {
      const j = await a.fetchPage(null);
      if (_ !== N) return;
      const X = [];
      lo(X, j.photos, 0, S, j.next === null, p, A.order, A.beside, E);
      const fe = X.findIndex((qe) => qe.top > window.innerHeight - n.offsetTop), we = j.photos.slice(0, X[fe < 0 ? X.length - 1 : fe]?.to ?? 0);
      if (await Ee(we, A.pictures), _ !== N) return;
      Ke(A.order, A.beside), Vt(j, !1);
    } catch (j) {
      if (C = !0, _ !== N) return;
      Ke(A.order, A.beside), W({ error: String(j) });
    } finally {
      _ === N && (I = !1, W({ loading: !1, count: r.length, exhausted: L, total: B, tiles: R, stacked: P }), !C && !L && xt() ? Mt() : C || _t());
    }
  }
  function Ee(_, A) {
    const C = _.filter(({ s: j }) => !d?.has(j)).map(({ s: j }) => {
      const X = new Image();
      return A.push(X), X.fetchPriority = "high", X.src = Ir(j), X.decode().catch(() => {
      });
    });
    return d || C.push(g.ready(_.flatMap((j) => bs(p, j).map(({ s: X }) => X)))), Promise.race([Promise.all(C), new Promise((j) => setTimeout(j, r0))]);
  }
  function Ke(_, A) {
    se = null, Ea(), m = _, b = A;
    for (const [C, j] of Array.from(l)) Ie(C, j);
    g.ahead([]), pt = -1, r.length = 0, s.length = 0, De(), u.length = 0, v = 0, z = 0, Zt = la = null, O = null, B = null, R = null, P = null, L = !1, n.style.height = "0px", d?.spoil(), be = 0, K && window.scrollTo(0, 0);
  }
  async function rt(_) {
    const A = N;
    let C = !1;
    W({ loading: !_, count: r.length, exhausted: L, total: B, tiles: R, stacked: P });
    try {
      do {
        const j = await a.fetchPage(O);
        if (A !== N) return;
        Vt(j, _);
      } while (!L && xt());
    } catch (j) {
      C = !0, A === N && W({ error: String(j) });
    } finally {
      A === N && (I = !1, W({ loading: !1, count: r.length, exhausted: L, total: B, tiles: R, stacked: P }), C || _t());
    }
  }
  const Et = /* @__PURE__ */ new Set();
  let Bt = 0, Ht = 0;
  function Jt(_) {
    for (let A = 0; A < r.length; A++) {
      Ht >= r.length && (Ht = 0);
      const C = _(r[Ht]);
      if (C) return C;
      Ht++;
    }
    return null;
  }
  const Pn = () => Jt(({ s: _ }) => Et.has(_) || d?.has(_) ? null : _);
  function xa(_) {
    const A = /* @__PURE__ */ new Set(), C = ({ s: fe }) => !A.has(fe) && !d.asked(fe), j = (fe) => C(fe) ? fe.s : null, X = (fe) => bs(p, fe).find(C)?.s;
    for (const fe of [j, X])
      for (let we; A.size < _ && (we = Jt(fe)); ) A.add(we);
    return [...A];
  }
  async function tr() {
    if (!a.readAhead || a.sparing || Bt >= rc) return;
    Bt++;
    let _ = 0;
    for (let A; K && !I && _ < 3 && (A = Pn()) !== null; ) {
      Et.add(A);
      try {
        await (await fetch(Ir(A), { priority: "low" })).arrayBuffer(), _ = 0;
      } catch {
        _++, Et.delete(A), await new Promise((C) => setTimeout(C, 1e3));
      }
    }
    Bt--;
  }
  let ka = 0;
  function vn() {
    K && (be = window.scrollY, !ka && (ka = requestAnimationFrame(() => {
      ka = 0;
      const _ = Z();
      Be(), Kt && as(), xt(_) && Mt();
    })));
  }
  let Zt = null;
  function Hn() {
    const _ = kn(s, Z(), Z() + window.innerHeight), A = [];
    if (_)
      for (const C of s.slice(_[0], _[1] + 1))
        for (let j = C.from; j < C.to; j++)
          A.push({ id: r[j].id, at: j, offset: C.top - Z() });
    return A;
  }
  function Sa() {
    if (Zt?.y === window.scrollY) return [Zt.anchor];
    const _ = Hn(), A = _.filter((C) => C.offset >= n.offsetTop);
    return A.length ? A : _;
  }
  function Ma(_, A = null) {
    Ea(), la = $e = null;
    const C = A ?? Hn(), j = !d && !_ && p === x;
    x = p;
    for (const [qe, ct] of Array.from(l))
      j && !ct.classList.contains("backed") ? ee.add(qe) : Ie(qe, ct);
    s.length = 0, De(), u.length = 0, v = 0, z = 0, d?.spoil();
    const X = C.find((qe) => qe.offset >= n.offsetTop) ?? C[0];
    let fe = Zt && Zt.y === window.scrollY ? Zt.anchor : X;
    if (_) {
      _();
      const qe = new Map(r.flatMap((at, M) => (at.m ?? [at]).map((Q) => [Q.id, M]))), ct = C.filter((at) => qe.has(at.id)).map((at) => ({ ...at, at: qe.get(at.id), by: Math.abs(qe.get(at.id) - at.at) }));
      fe = ct.reduce((at, M) => M.by < at.by ? M : at, ct[0]);
    }
    U(L);
    const we = fe && s.find((qe) => qe.to > fe.at);
    we && window.scrollY > 0 ? (window.scrollTo(0, we.top + n.offsetTop - fe.offset), Zt = { anchor: fe, y: window.scrollY }) : Zt = null, Be(!0);
    for (const qe of ee) Ie(qe, l.get(qe));
    a.laid?.(), xt() && Mt();
  }
  let je = null, la = null;
  const Jn = () => K && d !== null && kt(Z(), window.innerHeight);
  function Qn(_, A) {
    const C = _.rows.find((j) => j.to > A.at) ?? _.rows[_.rows.length - 1];
    return _.middle = A.at < 0 ? 0 : C.top + C.height / 2, _;
  }
  function ia(_) {
    const A = -Ya(_), C = kn(_.rows, A, A + window.innerHeight) ?? [0, 0], { from: j } = _.rows[C[0]], { to: X } = _.rows[C[1]];
    return (fe) => e0(nr(fe).rows, j, X);
  }
  function nr(_) {
    let A = je.views.get(_);
    if (A) return A;
    A = _ === je.began ? { rows: s, packed: v } : { rows: [] }, A.packed ??= lo(A.rows, r, 0, S, L, p, m, b, _);
    const C = A.rows[A.rows.length - 1];
    return Object.assign(A, { size: _, items: r, width: S, look: p, whole: C.top + C.height + cn }), je.views.set(_, Qn(A, je.anchor)), A;
  }
  function es() {
    const _ = window.scrollY;
    if (!je && la?.y === _) return la.anchor;
    if (_ <= 0) return { at: -1, y: n.offsetTop };
    const A = (n.offsetTop + window.innerHeight) / 2, [C] = kn(s, Z() + A, Z() + A), j = (fe) => Math.abs(fe.x + fe.w / 2 - S / 2), { index: X } = Fa(s[C], r, S, p).reduce((fe, we) => j(we) < j(fe) ? we : fe);
    return { at: X, y: s[C].top + s[C].height / 2 - Z() };
  }
  function ar(_) {
    const A = performance.now();
    if (!je) {
      const C = es(), j = n.offsetTop;
      je = {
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
        head: j,
        foot: document.documentElement.scrollHeight - j - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Ns)
      }, je.a = nr(E), clearTimeout(de), clearTimeout(Ye), cancelAnimationFrame(He);
    }
    je.dragged = A - je.since < ic, je.since = A, k = _, E = Hr(_);
  }
  const Ya = (_) => Qm({
    middle: _.middle,
    y: je.anchor.y,
    whole: _.whole,
    head: je.head,
    foot: L ? je.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Io(_) {
    const A = je.dragged && _ - je.since < ic;
    let C = A ? k : E;
    if (je.b && !A) {
      const { a: { size: j }, b: { size: X } } = je;
      if (C > Math.min(j, X) && C < Math.max(j, X)) {
        const fe = ia(je.a);
        C = tc(fe(E), fe(j), fe(X)) < 0.5 ? j : X;
      }
    }
    for (Object.assign(je, Zm(je, C, Math.min(40, _ - je.then), A), { then: _ }); ; ) {
      if (!je.b) {
        const { size: X, a: fe } = je;
        if (X === fe.size) return 0;
        const we = X > fe.size ? Math.max(X, C) : Math.min(X, C), qe = ec(fe.size, we, A ? ia(fe) : null);
        if (qe === null) return 0;
        je.b = nr(qe);
      }
      const j = tc(je.size, je.a.size, je.b.size);
      if (j > 0 && j < 1) return j;
      j >= 1 && (je.a = je.b), je.b = null;
    }
  }
  function Ns() {
    const _ = performance.now(), A = window.innerHeight, C = window.scrollY;
    if (Math.abs(C - je.y) > A) {
      je.anchor = es();
      for (const M of je.views.values()) Qn(M, je.anchor);
      je.near = je.ahead = null;
    } else C !== je.y && (je.anchor = { ...je.anchor, y: je.anchor.y - (C - je.y) });
    je.y = C;
    const j = Io(_), { a: X } = je, fe = je.b ?? X, we = [X, fe].map(Ya), qe = (M) => M?.a === X && M.b === fe && M.spans.every(([Q, Pe], ut) => -we[ut] >= Q && A - we[ut] <= Pe);
    qe(je.near) ? je.b && Do(A) : (je.near = qe(je.ahead) ? je.ahead : Is(X, fe, A), je.ahead = null, Ds(je.near, A), Fo());
    const { near: ct } = je, at = C - je.head;
    n.classList.add("zooming"), d.glide(ct, we.map((M, Q) => M + ct.down[Q]), j, { width: S, top: at, vh: A }), ts(we, j, at), !je.b && je.size === E && _ - je.since > v0 ? rr() : je.frame = requestAnimationFrame(Ns);
  }
  function Is(_, A, C) {
    const j = C * 0.4, X = [_, A].map(Ya).map((qe) => [-qe - j, C - qe + j]), fe = $m(_, A, X[0], X[1]), we = Fs(A, 1, fe);
    return _ !== A && we.push(...Fs(_, 0, fe)), { a: _, b: A, near: fe, items: r, look: p, down: X.map(([qe]) => qe), spans: X, signs: we };
  }
  function Ds(_, A) {
    const [{ down: C }, j] = [_, A / 2 + A * 0.4], X = [];
    for (const { index: fe, a: we, b: qe } of _.near)
      Al(Math.max(we.w, we.h, qe.w, qe.h) * devicePixelRatio) && X.push({ s: r[fe].s, away: Math.abs(qe.y + qe.h / 2 - C[1] - j) });
    $e = null, d.want(X.sort((fe, we) => fe.away - we.away).map(({ s: fe }) => fe));
  }
  function Do(_) {
    if (je.ahead) return;
    const { a: A, b: C } = je, j = C.size > A.size ? 1 / 0 : 0;
    let X = !1;
    const fe = ia(C), we = ec(C.size, j, (qe) => je.views.has(qe) ? fe(qe) : X ? j : (X = !0, fe(qe)));
    we !== null && !X && (je.ahead = Is(C, nr(we), _));
  }
  function Fo() {
    for (const { el: _ } of je.signs) _.remove();
    je.signs = je.near.signs, n.append(...je.signs.map(({ el: _ }) => _));
  }
  function Fs(_, A, C) {
    const j = /* @__PURE__ */ new Map();
    for (const ct of C)
      (A ? ct.only >= 0 : ct.only < 0) && j.set(ct.index, ct);
    const X = [];
    if (!j.size) return X;
    const fe = Math.max(...j.keys()), we = Math.min(...j.keys()), qe = _.rows.filter((ct) => ct.to > we && ct.from <= fe);
    for (const ct of qe.flatMap((at) => Qo(at, r, S, p))) {
      const at = j.get(ct.at);
      if (!at) continue;
      const M = a.makeHead();
      M.classList.add("adrift"), he(M, ct);
      const Q = A ? at.b : at.a;
      X.push({ el: M, box: at, right: ct.x - Q.x, down: ct.top - Q.top });
    }
    return X;
  }
  function ts(_, A, C) {
    for (const { el: j, box: X, right: fe, down: we } of je.signs) {
      const qe = X.a.top + _[0], ct = X.a.x + (X.b.x - X.a.x) * A + fe, at = qe + (X.b.top + _[1] - qe) * A + we + C;
      j.style.transform = "translate(" + ct.toFixed(2) + "px," + at.toFixed(2) + "px)", X.only && (j.style.opacity = Jm(X.only, A).toFixed(3));
    }
  }
  function Ea() {
    if (je) {
      cancelAnimationFrame(je.frame);
      for (const { el: _ } of je.signs) _.remove();
      je = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function rr() {
    const { a: _, anchor: A } = je, C = Math.round(je.head - Ya(_));
    if (Ea(), _.rows !== s) {
      for (const [j, X] of Array.from(l)) Ie(j, X);
      De(), u.length = 0, s.length = 0;
      for (const j of _.rows) {
        s.push(j);
        for (const X of Qo(j, r, S, p)) o.push(X);
      }
      v = _.packed, z = _.whole, U(L);
    }
    if (Zt = null, !K) {
      be = C;
      return;
    }
    window.scrollY !== C && window.scrollTo(0, C), ve = be = window.scrollY, Me = performance.now(), ke = 0, la = { anchor: A, y: window.scrollY }, Be(), a.laid?.(), xt() && Mt();
  }
  function ca() {
    je && (je.a = nr(E), rr());
  }
  async function js() {
    const _ = ++N;
    I = !0, W({ loading: !0 });
    const A = () => {
      if (!a.readAhead) return r.length;
      const qe = kn(s, Z(), Z() + window.innerHeight * (1 + sl));
      return qe ? s[qe[1]].to : 0;
    }, C = [], j = /* @__PURE__ */ new Map(), X = () => {
      if (!me || window.scrollY <= 0) return C.length >= A();
      const qe = Sa(), ct = qe.filter((at) => j.has(at.id)).map((at) => j.get(at.id));
      return ct.length * 2 > qe.length && C.length >= Math.max(...ct) + 2 * Hn().length;
    };
    let fe = null, we = !1;
    try {
      do {
        const ct = await a.fetchPage(fe);
        if (_ !== N) return;
        for (const at of ct.photos) {
          if (me) for (const M of at.m ?? [at]) j.set(M.id, C.length);
          C.push(at);
        }
        fe = ct.next, sn(ct);
      } while (fe !== null && !X());
      const qe = me ? Sa() : null;
      me = !1, I = !1, O = fe, L = fe === null, Ma(() => {
        r.length = 0;
        for (const ct of C) r.push(ct);
      }, qe);
    } catch (qe) {
      we = !0, _ === N && W({ error: String(qe) });
    } finally {
      _ === N && (we && (I = !1), W({ loading: !1, count: r.length, exhausted: L, total: B, tiles: R, stacked: P }), we || _t());
    }
  }
  function yr() {
    if (!K) return;
    const _ = n.clientWidth;
    _ === S || _ <= 0 || (S = _, Ma());
  }
  let ns = !1, Kt = null, Ua = 0, In = null, xr = !1;
  function kr(_, A) {
    const C = n.getBoundingClientRect();
    return { x: _ - C.left, y: A - C.top };
  }
  function Bs(_) {
    In || (In = document.createElement("div"), In.className = "marquee", n.appendChild(In)), In.hidden = !1, In.style.width = _.right - _.left + "px", In.style.height = _.bottom - _.top + "px", In.style.transform = "translate(" + _.left + "px," + _.top + "px)";
  }
  function as() {
    if (!Kt) return;
    const { x: _, y: A } = kr(Kt.cx, Kt.cy);
    if (!Kt.live) {
      if (Math.abs(_ - Kt.ax) < lc && Math.abs(A - Kt.ay) < lc) return;
      Kt.live = !0, a.sweepStart(Kt.index === null ? null : r[Kt.index], Kt.index);
    }
    const C = {
      left: Math.min(Kt.ax, _),
      right: Math.max(Kt.ax, _),
      top: Math.min(Kt.ay, A),
      bottom: Math.max(Kt.ay, A)
    };
    Bs(C), a.sweepMove($o(s, r, S, C, p).map((j) => r[j]));
  }
  function Hs(_) {
    if (ca(), xr = !1, !ns || _.button !== 0 || _.shiftKey) return;
    const { x: A, y: C } = kr(_.clientX, _.clientY), X = $o(s, r, S, { left: A, top: C, right: A, bottom: C }, p);
    Kt = {
      ax: A,
      ay: C,
      cx: _.clientX,
      cy: _.clientY,
      index: X.length ? X[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Sr), window.addEventListener("pointerup", Wa), window.addEventListener("pointercancel", Wa);
  }
  function Sr(_) {
    Kt && (Kt.cx = _.clientX, Kt.cy = _.clientY, !Ua && (Ua = requestAnimationFrame(() => {
      Ua = 0, as();
    })));
  }
  function Wa(_) {
    if (!Kt) return;
    window.removeEventListener("pointermove", Sr), window.removeEventListener("pointerup", Wa), window.removeEventListener("pointercancel", Wa), cancelAnimationFrame(Ua), Ua = 0, Kt.cx = _.clientX, Kt.cy = _.clientY, as();
    const A = Kt.live;
    Kt = null, In && (In.hidden = !0), A && (xr = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Hs);
  function Mr(_) {
    const A = _.target.closest(".tile");
    if (A || !d) return A;
    const { x: C, y: j } = kr(_.clientX, _.clientY), [X] = $o(s, r, S, { left: C, top: j, right: C, bottom: j }, p);
    return X === void 0 ? null : (Be(!0), l.get(X) ?? null);
  }
  function rs(_) {
    if (xr) {
      xr = !1;
      return;
    }
    const A = _.target.closest(".day");
    if (A) {
      a.head(o[Number(A.dataset.head)], _);
      return;
    }
    const C = Mr(_);
    if (!C || !n.contains(C)) return;
    const j = Number(C.dataset.index), X = r[j];
    X && a.activate && a.activate(X, _, C, j);
  }
  n.addEventListener("click", rs);
  let Er = null;
  const jo = matchMedia("(prefers-reduced-motion: reduce)");
  function Tr(_) {
    const A = nn.get(_.target.closest(".tile"));
    for (const j of A?.cards ?? []) j.classList.remove("prompt");
    const C = _.type === "pointerover" && _.pointerType === "mouse" && !jo.matches ? A?.deck : null;
    C !== Er && (Er?.open(!1), C?.open(!0), Er = C);
  }
  n.addEventListener("pointerover", Tr), n.addEventListener("pointerleave", Tr);
  const ss = new MutationObserver(g.redraw);
  ss.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function qs(_) {
    const A = a.menu && Mr(_);
    if (!A) return;
    const C = Number(A.dataset.index);
    r[C] && a.menu(r[C], _, A, C);
  }
  n.addEventListener("contextmenu", qs), window.addEventListener("scroll", vn, { passive: !0 });
  let Ar = 0;
  const Ys = new ResizeObserver(() => {
    clearTimeout(Ar), Ar = setTimeout(yr, 100);
  });
  Ys.observe(n);
  const os = new IntersectionObserver(
    (_) => {
      K && _.some((A) => A.isIntersecting) && Mt();
    },
    { rootMargin: "0px 0px " + ac + "px 0px" }
  );
  os.observe(t);
  let Bo = 3, Us = 0;
  function Ws() {
    !a.readAhead || a.sparing || Bo-- <= 0 || ($e = null, d = jm(n, {
      next: (_) => K ? xa(_) : [],
      colour: re,
      arrived: () => {
        d.freshen() && Be();
      },
      idle: Rt,
      lost: () => {
        d = null, Ea(), Ma(), _t(), Us = setTimeout(() => {
          Ws(), _t();
        }, i0);
      }
    }));
  }
  return S = n.clientWidth, Mt(), Ws(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(_ = null, A = !1) {
      N++, me = !1;
      for (const C of se?.pictures ?? []) C.complete || C.removeAttribute("src");
      if (a.readAhead && r.length) {
        se = { order: _, beside: A, pictures: [] }, I = !0, Pt = fn();
        return;
      }
      I = !1, Ke(_, A), Be(), Mt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(_) {
      const A = typeof _ == "number" ? _ : null;
      A !== B && (B = A, ne(), W({ total: B }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [_, A] of nt) a.fillHead(A, o[_], We(o[_].at));
      if (a.fill)
        for (const [_, A] of l)
          a.fill(A, r[_]), J(A);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(_, A = k, C = m, j = b) {
      se && (Object.assign(se, { order: C, beside: j }), [C, j] = [m, b]);
      const X = _ === p && C === m && j === b;
      if (!(X && A === k)) {
        if (X && (je || Jn())) {
          ar(A);
          return;
        }
        p = _, k = A, E = Hr(A), m = C, b = j, S = n.clientWidth, Ma(), _t();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(_) {
      _ !== K && (K = _, ca(), clearTimeout(Ye), _ && (window.scrollTo(0, be), yr(), Be(!0), le ? this.refresh() : xt() ? Mt() : _t()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return le = !K, le ? Promise.resolve() : (se ? this.reset(se.order, se.beside) : Pt = js(), Pt);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return me = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(_) {
      return { item: r[_], tile: l.get(_) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(_) {
      const A = (j) => j.id === _ || j.m?.some((X) => X.id === _);
      let C = 0;
      for (; ; ) {
        for (; C < r.length; C++) if (A(r[C])) return C;
        if (L) return -1;
        const j = r.length;
        if (await Mt(), r.length === j) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(_) {
      je && (ca(), Be(!0));
      const A = l.get(_);
      A && (A.classList.add("found"), setTimeout(() => A.classList.remove("found"), f0));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(_) {
      for (ca(); _ >= v && !L; ) {
        const X = v;
        if (await Mt(), v === X) break;
      }
      const A = s.find((X) => X.to > _);
      if (!A) return null;
      const C = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + A.top - C)), Be(!0);
      const j = l.get(_);
      return j ? { item: r[_], tile: j } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: ca,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(_) {
      l.get(_)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(_) {
      ns = _;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(_) {
      const A = N, C = Na(r, _, m);
      let j = _;
      for (; j > 0 && Na(r, j - 1, m) === C; ) j--;
      for (; ; ) {
        const X = We(j), fe = r.length;
        if (L || j + X.length < fe - $l) return { from: j, day: C, items: X };
        if (await Mt(), A !== N || r.length === fe) return { from: _, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(_, A) {
      return r.slice(Math.min(_, A), Math.max(_, A) + 1);
    },
    destroy() {
      N++, K = !1, n.removeEventListener("click", rs), n.removeEventListener("pointerover", Tr), n.removeEventListener("pointerleave", Tr), ss.disconnect(), g.destroy(), n.removeEventListener("contextmenu", qs), clearTimeout(Ye), n.removeEventListener("pointerdown", Hs), window.removeEventListener("pointermove", Sr), window.removeEventListener("pointerup", Wa), window.removeEventListener("pointercancel", Wa), window.removeEventListener("scroll", vn), Ys.disconnect(), os.disconnect(), clearTimeout(Ar), clearTimeout(de), clearTimeout(Us), cancelAnimationFrame(He), cancelAnimationFrame(H), Ea(), d?.destroy(), cancelAnimationFrame(Ua), In?.remove();
    }
  };
}
var E0 = /* @__PURE__ */ T('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function fc(n, t) {
  zt(t, !0);
  let a = te(t, "key", 3, ""), r = te(t, "grouped", 3, ""), s = te(t, "total", 3, null), o = te(t, "triage", 3, !1), l = te(t, "look", 3, "plain"), i = te(t, "tall", 3, $r), c = te(t, "active", 3, !0), u = te(t, "dated", 3, null), d = te(t, "dates", 3, "above"), g = te(t, "excludedDirs", 19, () => []), v = te(t, "selecting", 3, !1), p = te(t, "selectedKeys", 19, () => []), x = te(t, "onActivate", 3, () => {
  }), m = te(t, "onMenu", 3, null), b = te(t, "onDay", 3, () => {
  }), k = te(t, "onOverride", 3, async () => null), E = te(t, "onExcludeFolder", 3, () => {
  }), z = te(t, "onState", 3, () => {
  }), O = te(t, "onSweepStart", 3, () => {
  }), B = te(t, "onSweepMove", 3, () => {
  }), R = te(t, "onSweepEnd", 3, () => {
  }), P = /* @__PURE__ */ $(null), L = /* @__PURE__ */ $(null), I = /* @__PURE__ */ $(null), S = null, N = "", H = "";
  const W = /* @__PURE__ */ Y(() => new Set(p())), K = { null: "exclude", exclude: "include", include: "clear" };
  function be(q) {
    const he = q.toLowerCase().startsWith(Vr.toLowerCase()) ? q.slice(Vr.length + 1) : q;
    return he.length > 64 ? "…" + he.slice(-64) : he;
  }
  function ae(q) {
    const he = document.createElement("div");
    he.className = "tile-path", q.appendChild(he);
    const De = document.createElement("button");
    De.className = "chip", De.type = "button", q.appendChild(De);
    const We = document.createElement("button");
    We.className = "dirchip", We.type = "button", We.textContent = "Exclude folder", q.appendChild(We);
  }
  function le(q, he) {
    const De = q.querySelector(".tile-path");
    De && (De.textContent = he.p ? be(he.p) : "");
    const We = q.querySelector(".dirchip");
    if (We) {
      const ee = Eu(he.p ?? ""), ge = ee !== "" && Jl(g(), ee);
      We.hidden = ee === "", We.disabled = ge, We.dataset.state = ge ? "exclude" : "none", We.title = ge ? `Already excluded: ${ee}` : `Exclude everything in ${ee}, subfolders too`;
    }
    const Ze = q.querySelector(".chip");
    Ze && (Ze.dataset.state = he.o || "none", Ze.textContent = he.o === "exclude" ? "Excluded" : he.o === "include" ? "Kept" : "Exclude this file", Ze.title = he.o === "exclude" ? "You excluded this file. Click to keep it" : he.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const se = /* @__PURE__ */ Y(() => d() === "off" ? null : u()), me = /* @__PURE__ */ Y(() => d() === "beside"), U = dm();
  let ie = !0, ne = !1;
  function Z() {
    if (ie && e(P).clientWidth > 0) {
      const q = Hr(i());
      U.update(S.itemsBetween(0, 1 / 0), e(P).clientWidth, l(), ne, e(se), e(me), q), ie = !1;
    }
    return U;
  }
  const xe = (q) => c() ? Z().dayAt(q) : void 0;
  let Ie = /* @__PURE__ */ $(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ye() {
    ie = !0, e(se) && requestIdleCallback(() => {
      e(P) && e(se) && w(Ie, Z() && ne ? U.months() : []);
    });
  }
  let Te = null;
  function ze(q) {
    const he = q.target.closest(".tile");
    if (!he || q.ctrlKey || q.altKey || q.metaKey) return;
    const De = Number(he.dataset.index);
    if (q.key === "Tab" && q.shiftKey) {
      e(I).tabIndex = -1, setTimeout(() => e(I).tabIndex = 0);
      return;
    }
    if (q.key === "Enter" || q.key === " " && v()) {
      q.preventDefault(), q.repeat || x()(S.at(De).item, he, De, q.shiftKey);
      return;
    }
    const We = Z().step(De, q.key, window.innerHeight - e(P).offsetTop, Te);
    We && (q.preventDefault(), Te = We.goal, We.at !== De && Ge(We.at));
  }
  async function Ge(q) {
    pe(q), S.at(q).tile || await S.walkTo(q), S.focus(q);
  }
  function pe(q) {
    const { top: he, height: De, lead: We } = U.rowOf(q), Ze = he - We, ee = De + We, ge = v() ? 78 : 14, He = Ze + ee + e(P).offsetTop + ge - window.innerHeight;
    window.scrollY > Ze ? window.scrollTo(0, Ze) : window.scrollY < He && window.scrollTo(0, He);
  }
  function Ce() {
    S.finishZoom();
    const q = Z().firstBelow(window.scrollY);
    q >= 0 && Ge(q);
  }
  function oe(q) {
    const he = q.target.closest(".tile"), De = he && S.at(Number(he.dataset.index)).item;
    if (!De) return;
    const We = De.d ? Da(De.d) : "No date";
    he.setAttribute("role", "button"), he.setAttribute("aria-label", De.n > 1 ? `${We}, stack of ${De.n}` : We);
  }
  function _e() {
    e(I).tabIndex = 0, e(I).addEventListener("focus", Ce), e(P).addEventListener("keydown", ze), e(P).addEventListener("pointerdown", () => Te = null), e(P).addEventListener("focusin", oe);
  }
  function Ve(q) {
    const he = document.createElement("span");
    he.className = "tick", q.appendChild(he);
  }
  function st(q, he) {
    q.dataset.selected = e(W).has(ko(he)) ? "on" : "off";
  }
  function Ae() {
    const q = document.createElement("div");
    q.className = "day", q.setAttribute("role", "heading"), q.setAttribute("aria-level", "2");
    const he = document.createElement("button");
    he.type = "button", he.className = "day-name", he.tabIndex = -1;
    const De = document.createElement("button");
    return De.type = "button", De.className = "day-all", De.tabIndex = -1, q.append(he, De), q;
  }
  function Se(q, he, De, We) {
    const Ze = Qf(he, De);
    q.replaceChildren(...["date", "weekday", "month", "year"].map((ee) => {
      const ge = document.createElement("span");
      return ge.className = ee, ge.textContent = Ze[ee], ge;
    })), q.classList.toggle("first", De), q.classList.toggle("leads", We);
  }
  function Xe(q, { day: he, month: De, w: We, beside: Ze, leads: ee }, ge) {
    q.classList.toggle("beside", Ze === !0);
    const [He, de] = q.children;
    Ze ? Se(He, he, De, ee) : He.replaceChildren(...$f(he, De, We).flatMap(([et, gt], pt) => {
      const vt = document.createElement("strong");
      return vt.textContent = et, [pt ? " · " : "", vt, gt && " " + gt];
    }));
    const Le = he ? Da(he) : "No date";
    He.title = v() || !he ? "" : `See only ${Le}`;
    const ot = v() ? ge.filter((et) => e(W).has(ko(et))).length : 0, Be = ot ? ot === ge.length ? "all" : "some" : "none";
    de.dataset.state = Be, de.title = Be === "all" ? "Deselect the whole day" : "Select the whole day", de.setAttribute("aria-label", `Select the whole day, ${Le}`), de.setAttribute("aria-pressed", Be === "some" ? "mixed" : String(Be === "all"));
  }
  _n(() => (S = M0(e(P), e(L), {
    fetchPage: (q) => t.fetchPage(q),
    thumbHash: Vl,
    average: Yv,
    readAhead: !o(),
    sparing: gn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ae : Ve,
    fill: o() ? le : st,
    look: ln(() => l()),
    tall: ln(() => i()),
    order: ln(() => e(se)),
    beside: ln(() => e(me)),
    makeHead: Ae,
    fillHead: Xe,
    head: ({ day: q, at: he }, De) => {
      De.target.closest(".day-all, .day-name") && b()(q, he);
    },
    laid: ye,
    menu: m() ? (q, he, De, We) => {
      he.preventDefault(), m()(q, De, We, he.clientX, he.clientY);
    } : null,
    onState: (q) => {
      ne = q.exhausted ?? ne, ye(), z()(q);
    },
    sweepStart: (q, he) => O()(q, he),
    sweepMove: (q) => B()(q),
    sweepEnd: () => R()(),
    activate: async (q, he, De, We) => {
      if (he.target.closest(".dirchip")) {
        E()(q);
        return;
      }
      if (!he.target.closest(".chip")) {
        x()(q, De, We, he.shiftKey);
        return;
      }
      const Ze = K[q.o ?? "null"];
      q.o = await k()(q, Ze), le(De, q);
    }
  }), N = a(), H = r(), S.setSweeping(v()), S.setActive(c()), o() || _e(), () => S?.destroy())), It(() => {
    S?.setSweeping(v());
  }), It(() => {
    const q = a(), he = r(), De = s(), We = c(), Ze = l(), ee = i(), ge = e(se), He = e(me);
    S && (S.setActive(We), We && (ie = !0, q !== N ? (N = q, w(Ie, []), S.setLook(Ze, ee), S.reset(ge, He)) : (S.setLook(Ze, ee, ge, He), he !== H && S.regroup()), H = he, De !== null && S.setTotal(De)));
  });
  function Ue() {
    S?.finishZoom();
  }
  function $e(q) {
    return S?.walkTo(q);
  }
  function lt() {
    return S?.refresh();
  }
  function wt(q) {
    return S?.at(q);
  }
  function Ne(q) {
    S?.focus(q);
  }
  async function Ye(q) {
    return await S?.indexOf(q) ?? -1;
  }
  function ue(q) {
    S?.flash(q);
  }
  function ve(q, he) {
    return S?.itemsBetween(q, he) ?? [];
  }
  async function Me(q) {
    return await S?.dayAround(q) ?? { from: q, day: null, items: [] };
  }
  let ke = "";
  It(() => {
    const q = g().join(`
`);
    !S || q === ke || (ke = q, S.refill());
  });
  let dt = null, ft = !1;
  It(() => {
    const q = p(), he = v();
    !S || q === dt && he === ft || (dt = q, ft = he, S.refill());
  });
  var St = {
    finishZoom: Ue,
    walkTo: $e,
    refresh: lt,
    tileAt: wt,
    focusTile: Ne,
    indexOf: Ye,
    flash: ue,
    itemsBetween: ve,
    dayAround: Me
  }, J = E0();
  At("resize", en, () => ie = !0);
  var re = Qe(J);
  {
    var Re = (q) => {
      {
        let he = /* @__PURE__ */ Y(() => !c());
        mm(q, {
          dayAt: xe,
          get months() {
            return e(Ie);
          },
          get hidden() {
            return e(he);
          }
        });
      }
    };
    G(re, (q) => {
      e(se) && q(Re);
    });
  }
  var Oe = h(re, 2);
  Mn(Oe, (q) => w(I, q), () => e(I));
  var nt = h(Oe, 2);
  let ht;
  var Fe = f(nt);
  return Mn(Fe, (q) => w(L, q), () => e(L)), Mn(nt, (q) => w(P, q), () => e(P)), F(() => {
    ce(Oe, "hidden", !c()), ht = Je(nt, 1, "canvas", null, ht, { selecting: v() }), ce(nt, "hidden", !c());
  }), y(n, J), Ct(St);
}
const Uu = "photos.stack", vc = { on: !0, level: null };
function T0(n) {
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
function A0() {
  return T0(localStorage.getItem(Uu));
}
function hc({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(Uu, JSON.stringify(a)), a;
}
function R0(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function gc(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var P0 = /* @__PURE__ */ T('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), z0 = /* @__PURE__ */ T('<th class="num svelte-1v3p82v"> </th>'), C0 = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), O0 = /* @__PURE__ */ T('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), L0 = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), N0 = /* @__PURE__ */ T('<button type="button" class="pick svelte-1v3p82v"> </button>'), I0 = /* @__PURE__ */ T('<td class="num svelte-1v3p82v"> </td>'), D0 = /* @__PURE__ */ T('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), F0 = /* @__PURE__ */ T('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function j0(n, t) {
  zt(t, !0);
  let a = te(t, "rows", 19, () => []), r = te(t, "rules", 19, () => []), s = te(t, "root", 3, null), o = te(t, "picked", 3, null), l = te(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ Y(() => t.screen.rule !== !1);
  function c(x) {
    const m = t.screen.id === 0 && r().find((b) => b.predicate === x.key)?.term;
    return m ? wo(m) : t.screen.label ? t.screen.label(x) : x.key;
  }
  const u = /* @__PURE__ */ Y(() => new Map(a().map((x) => [
    x.key,
    t.screen.rule === !1 ? null : Tu(r(), t.screen.toRule(x, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var g = On(), v = Qe(g);
  {
    var p = (x) => {
      var m = F0(), b = f(m), k = f(b), E = f(k);
      {
        var z = (I) => {
          var S = P0();
          y(I, S);
        };
        G(E, (I) => {
          e(i) && I(z);
        });
      }
      var O = h(E), B = f(O), R = h(O, 3);
      {
        var P = (I) => {
          var S = z0(), N = f(S);
          F(() => D(N, t.screen.heading[1])), y(I, S);
        };
        G(R, (I) => {
          t.screen.heading[1] && I(P);
        });
      }
      var L = h(b);
      yt(L, 21, a, ta, (I, S, N) => {
        const H = /* @__PURE__ */ Y(() => e(u).get(e(S).key));
        var W = D0();
        let K;
        var be = f(W);
        {
          var ae = (pe) => {
            const Ce = /* @__PURE__ */ Y(() => l().has(e(S).key));
            var oe = O0(), _e = f(oe);
            let Ve;
            var st = f(_e);
            {
              var Ae = (Se) => {
                var Xe = C0();
                y(Se, Xe);
              };
              G(st, (Se) => {
                e(Ce) && Se(Ae);
              });
            }
            F(
              (Se) => {
                Ve = Je(_e, 1, "check svelte-1v3p82v", null, Ve, { on: e(Ce) }), ce(_e, "aria-checked", e(Ce)), ce(_e, "aria-label", `Tick ${Se ?? ""}`);
              },
              [() => c(e(S))]
            ), V("click", _e, (Se) => {
              Se.stopPropagation(), t.oncheck(e(S), N, Se.shiftKey);
            }), y(pe, oe);
          };
          G(be, (pe) => {
            e(i) && pe(ae);
          });
        }
        var le = h(be), se = f(le), me = f(se);
        {
          var U = (pe) => {
            var Ce = L0(), oe = f(Ce);
            F(() => {
              ce(Ce, "aria-label", d[e(H)]), ce(oe, "d", e(H) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), y(pe, Ce);
          };
          G(me, (pe) => {
            e(H) && pe(U);
          });
        }
        var ie = h(se, 2);
        {
          var ne = (pe) => {
            var Ce = N0(), oe = f(Ce);
            F(
              (_e) => {
                ce(Ce, "aria-pressed", o() === e(S).key), D(oe, _e);
              },
              [() => c(e(S))]
            ), y(pe, Ce);
          }, Z = (pe) => {
            var Ce = $t();
            F((oe) => D(Ce, oe), [() => c(e(S))]), y(pe, Ce);
          };
          G(ie, (pe) => {
            t.screen.sheet !== !1 ? pe(ne) : pe(Z, -1);
          });
        }
        var xe = h(le), Ie = f(xe), ye = h(xe), Te = f(ye), ze = h(ye);
        {
          var Ge = (pe) => {
            var Ce = I0(), oe = f(Ce);
            F(() => D(oe, e(S).detail ?? "")), y(pe, Ce);
          };
          G(ze, (pe) => {
            t.screen.heading[1] && pe(Ge);
          });
        }
        F(
          (pe, Ce) => {
            K = Je(W, 1, "svelte-1v3p82v", null, K, {
              picked: o() === e(S).key,
              clickable: t.screen.sheet !== !1
            }), Je(se, 1, `mark ${e(H) ?? "" ?? ""}`, "svelte-1v3p82v"), ce(se, "title", d[e(H)] ?? ""), D(Ie, pe), D(Te, Ce);
          },
          [() => mt(e(S).paths), () => Bn(e(S).bytes)]
        ), V("click", W, () => t.onpick(e(S))), y(I, W);
      }), F(() => D(B, t.screen.heading[0] ?? "")), y(x, m);
    };
    G(v, (x) => {
      a().length && x(p);
    });
  }
  y(n, g), Ct();
}
Dt(["click"]);
var B0 = /* @__PURE__ */ Nn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), H0 = /* @__PURE__ */ T('<button class="menu svelte-1q6vvua"> </button>'), q0 = /* @__PURE__ */ T('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Y0 = /* @__PURE__ */ T('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function pc(n, t) {
  zt(t, !0);
  let a = te(t, "error", 3, !1), r = te(t, "action", 3, null), s = te(t, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  _n(() => (c(), i));
  var u = Y0();
  let d;
  var g = f(u);
  {
    var v = (z) => {
      var O = B0();
      y(z, O);
    };
    G(g, (z) => {
      a() && z(v);
    });
  }
  var p = h(g, 2), x = f(p), m = h(p, 2);
  {
    var b = (z) => {
      var O = H0(), B = f(O);
      F(() => D(B, r().label)), V("click", O, () => {
        r().run(), s()();
      }), y(z, O);
    };
    G(m, (z) => {
      r() && z(b);
    });
  }
  var k = h(m, 2);
  {
    var E = (z) => {
      var O = q0();
      V("click", O, () => s()()), y(z, O);
    };
    G(k, (z) => {
      a() && z(E);
    });
  }
  un(u, (z) => dn?.(z)), F(() => {
    d = Je(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), D(x, t.text);
  }), At("pointerenter", u, i), At("pointerleave", u, c), V("focusin", u, i), V("focusout", u, c), oa(1, u, () => bo, () => ({ duration: 180 })), oa(2, u, () => bo, () => ({ duration: 120 })), y(n, u), Ct();
}
Dt(["focusin", "focusout", "click"]);
var U0 = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), W0 = /* @__PURE__ */ T('<button class="twisty svelte-pucy57"><!></button>'), K0 = /* @__PURE__ */ T('<span class="twisty svelte-pucy57"></span>'), G0 = /* @__PURE__ */ T('<span class="name root svelte-pucy57"> </span>'), V0 = /* @__PURE__ */ T('<button class="name svelte-pucy57"> </button>'), X0 = /* @__PURE__ */ T('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Z0 = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), J0 = /* @__PURE__ */ T('<div class="note svelte-pucy57"> </div>'), Q0 = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), $0 = /* @__PURE__ */ T('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), e_ = /* @__PURE__ */ T('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function t_(n, t) {
  zt(t, !0);
  let a = te(t, "version", 3, 0), r = te(t, "excludedDirs", 19, () => []), s = te(t, "picked", 3, null), o = te(t, "busy", 3, !1), l = /* @__PURE__ */ $(Nt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ $(Nt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ $(Nt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ $(Nt(/* @__PURE__ */ new Set()));
  async function d(k) {
    w(c, new Set(e(c)).add(k), !0);
    const E = await t.onload(k), z = new Map(e(l)), O = new Set(e(u));
    E ? (z.set(k, E), O.delete(k)) : O.add(k), w(l, z, !0), w(u, O, !0), w(c, new Set([...e(c)].filter((B) => B !== k)), !0);
  }
  function g(k) {
    if (e(i).has(k)) {
      w(i, new Set([...e(i)].filter((E) => E !== k)), !0);
      return;
    }
    w(i, new Set(e(i)).add(k), !0), e(l).has(k) || d(k);
  }
  let v = -1;
  It(() => {
    const k = a();
    if (k !== v) {
      v = k, e(i).has(t.root) || w(i, new Set(e(i)).add(t.root), !0);
      for (const E of e(i)) d(E);
    }
  });
  const p = /* @__PURE__ */ Y(() => {
    const k = [], E = (R, P, L, I, S, N) => {
      const H = e(l).get(R), W = e(i).has(R);
      if (k.push({
        key: R,
        name: P,
        depth: L,
        paths: I,
        bytes: S,
        deeper: N,
        expanded: W,
        here: H?.here ?? null,
        truncated: !!H?.truncated,
        loading: e(c).has(R),
        failed: e(u).has(R),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Jl(r(), R)
      }), !(!W || !H))
        for (const K of H.children)
          E(K.path, K.name, L + 1, K.paths, K.bytes, K.deeper);
    }, z = e(l).get(t.root), O = z ? z.children.reduce((R, P) => R + P.paths, 0) + z.here.paths : 0, B = z ? z.children.reduce((R, P) => R + P.bytes, 0) + z.here.bytes : 0;
    return E(t.root, t.root, 0, O, B, !0), k;
  }), x = 8;
  var m = e_(), b = h(f(m), 2);
  yt(b, 17, () => e(p), (k) => k.key, (k, E) => {
    var z = $0(), O = Qe(z);
    let B;
    var R = f(O);
    let P;
    var L = h(R, 2);
    {
      var I = (ye) => {
        var Te = W0(), ze = f(Te);
        {
          var Ge = (Ce) => {
            var oe = $t("…");
            y(Ce, oe);
          }, pe = (Ce) => {
            var oe = U0(), _e = f(oe);
            F(() => ce(_e, "d", e(E).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), y(Ce, oe);
          };
          G(ze, (Ce) => {
            e(E).loading ? Ce(Ge) : Ce(pe, -1);
          });
        }
        F(() => {
          ce(Te, "aria-expanded", e(E).expanded), ce(Te, "aria-label", `${e(E).expanded ? "Close" : "Open"} ${e(E).name ?? ""}`), ce(Te, "title", e(E).expanded ? "Close" : "Open");
        }), V("click", Te, () => g(e(E).key)), y(ye, Te);
      }, S = (ye) => {
        var Te = K0();
        y(ye, Te);
      };
      G(L, (ye) => {
        e(E).deeper ? ye(I) : ye(S, -1);
      });
    }
    var N = h(L, 2);
    {
      var H = (ye) => {
        var Te = G0(), ze = f(Te);
        F(() => D(ze, e(E).key)), y(ye, Te);
      }, W = (ye) => {
        var Te = V0(), ze = f(Te);
        F(() => {
          ce(Te, "title", `Show the kept files in ${e(E).key ?? ""}`), D(ze, e(E).name);
        }), V("click", Te, () => t.onpick(e(E))), y(ye, Te);
      };
      G(N, (ye) => {
        e(E).depth === 0 ? ye(H) : ye(W, -1);
      });
    }
    var K = h(N, 2), be = f(K), ae = h(K, 2), le = f(ae), se = h(ae, 2), me = f(se);
    {
      var U = (ye) => {
        var Te = X0();
        F(() => {
          Te.disabled = o() || e(E).excluded, ce(Te, "aria-label", `Exclude ${e(E).name ?? ""}`), ce(Te, "title", e(E).excluded ? "Already excluded" : `Exclude everything in ${e(E).key}, subfolders included. Saved at once.`);
        }), V("click", Te, () => t.onexclude(e(E))), y(ye, Te);
      };
      G(me, (ye) => {
        e(E).depth > 0 && ye(U);
      });
    }
    var ie = h(O, 2);
    {
      var ne = (ye) => {
        var Te = Z0();
        let ze;
        F((Ge) => ze = qt(Te, "", ze, Ge), [
          () => ({
            "padding-left": `${Math.min(e(E).depth, x) * 11 + 24}px`
          })
        ]), y(ye, Te);
      }, Z = (ye) => {
        var Te = J0();
        let ze;
        var Ge = f(Te);
        F(
          (pe, Ce, oe) => {
            ze = qt(Te, "", ze, pe), D(Ge, `${Ce ?? ""} files directly inside · ${oe ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(E).depth, x) * 11 + 24}px`
            }),
            () => mt(e(E).here.paths),
            () => Bn(e(E).here.bytes)
          ]
        ), y(ye, Te);
      };
      G(ie, (ye) => {
        e(E).expanded && e(E).failed ? ye(ne) : e(E).expanded && e(E).here && e(E).here.paths > 0 && ye(Z, 1);
      });
    }
    var xe = h(ie, 2);
    {
      var Ie = (ye) => {
        var Te = Q0();
        let ze;
        F((Ge) => ze = qt(Te, "", ze, Ge), [
          () => ({
            "padding-left": `${Math.min(e(E).depth, x) * 11 + 24}px`
          })
        ]), y(ye, Te);
      };
      G(xe, (ye) => {
        e(E).truncated && ye(Ie);
      });
    }
    F(
      (ye, Te, ze) => {
        B = Je(O, 1, "row svelte-pucy57", null, B, {
          picked: s() === e(E).key,
          gone: e(E).excluded
        }), P = qt(R, "", P, ye), D(be, Te), D(le, ze);
      },
      [
        () => ({ width: `${Math.min(e(E).depth, x) * 11}px` }),
        () => mt(e(E).paths),
        () => Bn(e(E).bytes)
      ]
    ), y(k, z);
  }), y(n, m), Ct();
}
Dt(["click"]);
var n_ = /* @__PURE__ */ T('<button title="Back to its default">↺</button>'), a_ = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), r_ = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), s_ = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), o_ = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), l_ = /* @__PURE__ */ T('<li><code class="svelte-1hh0fwb"> </code> </li>'), i_ = /* @__PURE__ */ T(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), c_ = /* @__PURE__ */ T('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function u_(n, t) {
  zt(t, !0);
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
        ["headerSide", "Sides", 0, (H) => Math.floor(H / 2), 1],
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
  let i = /* @__PURE__ */ $(Nt(ov())), c = /* @__PURE__ */ $(!0), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(Nt(Xl())), g = /* @__PURE__ */ $(Nt(window.innerWidth));
  const v = (H) => e(d) === "light" ? H.light : H.dark, p = (H) => H in cr ? cr : La, x = (H) => `rgba(${H.r}, ${H.g}, ${H.b}, ${H.a})`, m = /* @__PURE__ */ Y(() => JSON.stringify(e(i), null, 2));
  _n(() => {
    const H = localStorage.getItem(a);
    if (H)
      try {
        w(i, Go(JSON.parse(H)), !0);
        return;
      } catch {
      }
    Ul();
  });
  function b(H) {
    w(i, Go({ ...e(i), ...H }), !0), localStorage.setItem(a, JSON.stringify(e(i))), w(u, !1);
  }
  function k(H) {
    w(i, Go(H), !0), localStorage.setItem(a, JSON.stringify(e(i))), w(u, !1);
  }
  function E(H) {
    b({ [H]: p(H)[H] });
  }
  function z() {
    w(d, Zl(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(e(m)), w(u, !0);
  }
  var B = c_();
  let R;
  var P = f(B), L = h(f(P), 4), I = f(L), S = h(P, 2);
  {
    var N = (H) => {
      var W = i_();
      {
        const Ve = (Ae, Se = jt, Xe = jt, Ue = jt) => {
          var $e = n_();
          let lt;
          F(() => {
            lt = Je($e, 1, "undo svelte-1hh0fwb", null, lt, { idle: !Xe() }), ce($e, "aria-label", `Reset ${Se() ?? ""}`);
          }), V("click", $e, function(...wt) {
            Ue()?.apply(this, wt);
          }), y(Ae, $e);
        };
        var K = h(f(W), 2);
        yt(K, 17, () => r, ta, (Ae, Se) => {
          var Xe = r_(), Ue = f(Xe), $e = f(Ue), lt = h(Ue, 2), wt = f(lt), Ne = h(lt, 2);
          yt(Ne, 17, () => e(Se).rows, ta, (Ye, ue) => {
            var ve = /* @__PURE__ */ Y(() => vr(e(ue), 5));
            let Me = () => e(ve)[0], ke = () => e(ve)[1], dt = () => e(ve)[2], ft = () => e(ve)[3], St = () => e(ve)[4];
            const J = /* @__PURE__ */ Y(() => e(i)[Me()] !== p(Me())[Me()]), re = /* @__PURE__ */ Y(() => typeof ft() == "function" ? ft()(e(g)) : ft());
            var Re = a_();
            let Oe;
            var nt = f(Re), ht = f(nt), Fe = h(nt, 2), q = h(Fe, 2), he = h(q, 2);
            Ve(he, ke, () => e(J), () => () => E(Me())), F(() => {
              Oe = Je(Re, 1, "row svelte-1hh0fwb", null, Oe, { moved: e(J) }), D(ht, ke()), ce(Fe, "min", dt()), ce(Fe, "max", e(re)), ce(Fe, "step", St()), ce(Fe, "aria-label", ke()), Oa(Fe, e(i)[Me()]), ce(q, "min", dt()), ce(q, "max", e(re)), ce(q, "step", St()), ce(q, "aria-label", `${ke() ?? ""} value`), Oa(q, e(i)[Me()]);
            }), V("input", Fe, (De) => b({ [Me()]: Number(De.currentTarget.value) })), V("input", q, (De) => b({ [Me()]: Number(De.currentTarget.value) })), y(Ye, Re);
          }), F(() => {
            D($e, e(Se).title), D(wt, e(Se).note);
          }), y(Ae, Xe);
        });
        var be = h(K, 2), ae = f(be), le = h(be, 2), se = f(le), me = h(le, 2);
        yt(me, 17, () => sv, ta, (Ae, Se) => {
          const Xe = /* @__PURE__ */ Y(() => v(e(Se))), Ue = /* @__PURE__ */ Y(() => e(i)[e(Xe)]), $e = /* @__PURE__ */ Y(() => e(Se).base[e(Xe)]);
          var lt = o_(), wt = f(lt), Ne = f(wt), Ye = h(Ne), ue = f(Ye), ve = h(wt, 2), Me = f(ve), ke = h(ve, 2);
          yt(ke, 17, () => o, ta, (J, re) => {
            var Re = /* @__PURE__ */ Y(() => vr(e(re), 3));
            let Oe = () => e(Re)[0], nt = () => e(Re)[1], ht = () => e(Re)[2];
            const Fe = /* @__PURE__ */ Y(() => e(Ue)[Oe()] !== e($e)[Oe()]);
            var q = s_();
            let he;
            var De = f(q), We = f(De), Ze = h(De, 2), ee = h(Ze, 2), ge = h(ee, 2);
            Ve(ge, nt, () => e(Fe), () => () => b({
              [e(Xe)]: { ...e(Ue), [Oe()]: e($e)[Oe()] }
            })), F(() => {
              he = Je(q, 1, "row svelte-1hh0fwb", null, he, { moved: e(Fe) }), D(We, nt()), ce(Ze, "max", ht()), ce(Ze, "step", ht() === 1 ? 0.01 : 1), ce(Ze, "aria-label", `${e(d) ?? ""} ${s[e(Se).dark].title ?? ""} ${nt() ?? ""}`), Oa(Ze, e(Ue)[Oe()]), ce(ee, "max", ht()), ce(ee, "step", ht() === 1 ? 0.01 : 1), ce(ee, "aria-label", `${e(d) ?? ""} ${s[e(Se).dark].title ?? ""} ${nt() ?? ""} value`), Oa(ee, e(Ue)[Oe()]);
            }), V("input", Ze, (He) => b({
              [e(Xe)]: {
                ...e(Ue),
                [Oe()]: Number(He.currentTarget.value)
              }
            })), V("input", ee, (He) => b({
              [e(Xe)]: {
                ...e(Ue),
                [Oe()]: Number(He.currentTarget.value)
              }
            })), y(J, q);
          });
          var dt = h(ke, 2);
          let ft;
          var St = f(dt);
          F(
            (J, re) => {
              D(Ne, `${s[e(Se).dark].title ?? ""} `), D(ue, e(d)), D(Me, s[e(Se).dark].note), ft = qt(dt, "", ft, J), D(St, re);
            },
            [
              () => ({ background: x(e(Ue)) }),
              () => x(e(Ue))
            ]
          ), y(Ae, lt);
        });
        var U = h(me, 2), ie = h(f(U), 4);
        let st;
        var ne = f(ie), Z = f(ne), xe = h(ne, 2);
        Ve(xe, () => "Blur at the edge", () => e(i).blurEdge !== cr.blurEdge, () => () => E("blurEdge"));
        var Ie = h(U, 2), ye = h(f(Ie), 4);
        yt(ye, 21, () => l, ta, (Ae, Se) => {
          var Xe = /* @__PURE__ */ Y(() => vr(e(Se), 2));
          let Ue = () => e(Xe)[0], $e = () => e(Xe)[1];
          var lt = l_(), wt = f(lt), Ne = f(wt), Ye = h(wt);
          F(() => {
            D(Ne, Ue()), D(Ye, ` — ${$e() ?? ""}`);
          }), y(Ae, lt);
        });
        var Te = h(Ie, 2), ze = h(f(Te), 4), Ge = f(ze), pe = h(Ge, 2), Ce = h(pe, 2), oe = f(Ce), _e = h(ze, 2);
        F(() => {
          D(ae, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), D(se, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), st = Je(ie, 1, "row toggle svelte-1hh0fwb", null, st, { moved: e(i).blurEdge !== cr.blurEdge }), Df(Z, e(i).blurEdge), D(oe, e(u) ? "Copied" : "Copy"), Oa(_e, e(m));
        }), V("click", le, z), V("change", Z, (Ae) => b({ blurEdge: Ae.currentTarget.checked })), V("click", Ge, () => k(La)), V("click", pe, () => k(cr)), V("click", Ce, O);
      }
      y(H, W);
    };
    G(S, (H) => {
      e(c) && H(N);
    });
  }
  F(() => {
    R = Je(B, 1, "tuner svelte-1hh0fwb", null, R, { folded: !e(c) }), ce(L, "title", e(c) ? "Fold away" : "Open"), D(I, e(c) ? "–" : "+");
  }), hu("innerWidth", (H) => w(g, H, !0)), V("click", L, () => w(c, !e(c))), y(n, B), Ct();
}
Dt(["click", "input", "change"]);
function ol(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
var d_ = /* @__PURE__ */ T('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), f_ = /* @__PURE__ */ T('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), v_ = /* @__PURE__ */ T('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), h_ = /* @__PURE__ */ T('<button><span class="n svelte-1n46o8q"> </span> </button>'), g_ = /* @__PURE__ */ T("<h2> </h2>"), p_ = /* @__PURE__ */ T('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), m_ = /* @__PURE__ */ T('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), __ = /* @__PURE__ */ T('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), b_ = /* @__PURE__ */ T('<div class="tablehead svelte-1n46o8q"><!></div>'), w_ = /* @__PURE__ */ T('<div class="muted pad svelte-1n46o8q">Loading…</div>'), y_ = /* @__PURE__ */ T("<!> <!> <!>", 1), x_ = /* @__PURE__ */ T('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), k_ = /* @__PURE__ */ T('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), S_ = /* @__PURE__ */ T(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), M_ = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), E_ = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), T_ = /* @__PURE__ */ T('<div class="empty svelte-1n46o8q"><!></div>'), A_ = /* @__PURE__ */ T('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), R_ = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), P_ = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), z_ = /* @__PURE__ */ T('<button class="svelte-1n46o8q">Add photos</button>'), C_ = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), O_ = /* @__PURE__ */ T('<div class="nothing svelte-1n46o8q"><!></div>'), L_ = /* @__PURE__ */ T('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function N_(n, t) {
  zt(t, !0);
  const a = location.pathname === "/tune", r = new Zh("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ Y(() => r.current ? s1 : Mp);
  let o = /* @__PURE__ */ $("grid"), l = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ $(Nt([])), u = /* @__PURE__ */ $(null), d = /* @__PURE__ */ $(null), g = /* @__PURE__ */ $(Nt(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ $(null), p = /* @__PURE__ */ $(null), x = /* @__PURE__ */ $(null), m = /* @__PURE__ */ $(null), b = /* @__PURE__ */ $(null), k = /* @__PURE__ */ $(!1), E = /* @__PURE__ */ $(!1), z = /* @__PURE__ */ $(!1), O = /* @__PURE__ */ $(!1), B = /* @__PURE__ */ $(Nt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), R = /* @__PURE__ */ $(null), P = /* @__PURE__ */ $(null), L = /* @__PURE__ */ $(null), I = /* @__PURE__ */ $(0);
  function S() {
    const M = new URLSearchParams(location.search).get("person");
    return !M || !/^[1-9][0-9]*$/.test(M) ? {} : (history.replaceState(null, "", location.pathname), { person: [M] });
  }
  let N = /* @__PURE__ */ $(null), H = /* @__PURE__ */ $(Nt(S())), W = /* @__PURE__ */ $("newest");
  const K = /* @__PURE__ */ Y(() => e(W) === "newest" || e(W) === "oldest");
  let be = /* @__PURE__ */ $(Nt(
    bg()
    // how much each style counts in Best photos, remembered too
  ));
  const ae = /* @__PURE__ */ Y(() => e(N)?.mix?.sorts.includes(e(W)) ? e(N).mix.groups : null);
  let le = /* @__PURE__ */ $(Nt(
    ev()
    // "above" their days, "beside" them, or "off"
  )), se = /* @__PURE__ */ $(Nt(A0())), me = /* @__PURE__ */ $(Nt(
    Qg()
    // how large the photographs are drawn, remembered too
  )), U = /* @__PURE__ */ $(null), ie = /* @__PURE__ */ $(null), ne = /* @__PURE__ */ $(null), Z = /* @__PURE__ */ $(null), xe = /* @__PURE__ */ $(Nt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Ie = /* @__PURE__ */ Y(() => e(ne) ? e(Z) : e(ie)), ye = /* @__PURE__ */ Y(() => e(ne) ? e(xe) : e(B)), Te = /* @__PURE__ */ Y(() => e(o) === "grid" && !e(ne) && e(B).total === null ? e(P) : null);
  let ze = /* @__PURE__ */ $(null), Ge = /* @__PURE__ */ $(!1), pe = /* @__PURE__ */ $(Nt([])), Ce = /* @__PURE__ */ $(null), oe = null;
  const _e = /* @__PURE__ */ Y(() => Pi[e(l)]), Ve = /* @__PURE__ */ Y(() => e(_e).table !== !1), st = /* @__PURE__ */ Y(() => e(Ve) || e(_e).tree === !0), Ae = /* @__PURE__ */ Y(() => e(_e).sheet !== !1 && (e(d) !== null || !e(st))), Se = /* @__PURE__ */ Y(() => ({
    sort: e(W),
    ...e(ae) && { mix: mg(pg(e(be), e(ae))) },
    ...Object.fromEntries(Object.entries(e(H)).filter(([, M]) => M.length > 0))
  })), Xe = /* @__PURE__ */ Y(() => ({ ...e(Se), ...gc(e(se)) })), Ue = /* @__PURE__ */ Y(() => e(H).kind?.length ? { kind: e(H).kind } : {}), $e = /* @__PURE__ */ Y(() => ({ sort: "oldest", day: e(ne)?.day, ...e(Ue) })), lt = /* @__PURE__ */ Y(() => ({ ...e($e), ...gc(e(se)) })), wt = /* @__PURE__ */ Y(() => e(se).on ? "deck" : "plain"), Ne = /* @__PURE__ */ Y(() => e(pe).map((M) => M.key)), Ye = /* @__PURE__ */ Y(() => im(e(pe))), ue = /* @__PURE__ */ Y(() => Hu(e(se)));
  It(() => {
    e(ue), ln(() => {
      w(pe, [], !0), e(
        L
        // it would bring back stacks that are gone
      )?.undo && w(L, null);
    });
  }), It(() => {
    e(Xe), ln(() => {
      w(Ce, null);
    });
  });
  const ve = (M) => e(o) === "grid" ? `grid:${JSON.stringify(M)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Me = /* @__PURE__ */ Y(() => ve(e(Se))), ke = /* @__PURE__ */ Y(() => ve(e(Xe))), dt = /* @__PURE__ */ Y(() => e(_e).rule === !1 || e(g).size === 0 ? [] : e(c).filter((M) => e(g).has(M.key)).map((M) => e(_e).toRule(M, e(i))).filter((M) => M && Tu(e(p)?.rules ?? [], M) !== "exclude")), ft = /* @__PURE__ */ Y(() => (e(p)?.rules ?? []).filter((M) => M.decision === "exclude" && M.term?.column === "dir_under").map((M) => String(M.term.value).replace(/[\\/]+$/, "").toLowerCase())), St = Kf();
  function J(M, Q = null) {
    const { text: Pe, again: ut, soon: tt } = i1(M, gn);
    if (gn && Q && ut && e(o) === "grid" && !e(ne) && e(B).total === null) {
      const Gt = String(M).includes("/api/") ? "Your photos did not load" : Pe;
      w(
        P,
        {
          text: Gt,
          soon: tt,
          retries: new Set(e(P)?.retries).add(Q)
        },
        !0
      );
      return;
    }
    const Tt = new Set(e(R)?.retries);
    Q && ut && Tt.add(Q), w(R, { text: Pe, retries: Tt }, !0);
  }
  function re() {
    const { retries: M } = e(R);
    w(R, null);
    for (const Q of M) Q();
  }
  function Re() {
    for (const M of e(P).retries) M();
  }
  It(() => {
    if (!e(Te)?.soon) return;
    const M = setInterval(() => document.hidden || Re(), 2e4);
    return () => clearInterval(M);
  });
  async function Oe(M, Q = null) {
    try {
      return e(R)?.retries.size || w(R, null), await M();
    } catch (Pe) {
      return J(Pe, Q), null;
    }
  }
  function nt(M, { undo: Q = null } = {}) {
    w(L, { text: M, undo: Q }, !0);
  }
  const ht = () => e(Ie)?.refresh();
  async function Fe(M) {
    const Q = await M;
    return e(R)?.retries.has(ht) && w(R, null), Q;
  }
  function q({ error: M, ...Q }) {
    return M && J(M, ht), Q;
  }
  const he = pu(
    () => {
      w(E, !0), Oe(async () => {
        const M = e(d), Q = M?.at === "end" || M?.at === void 0 ? void 0 : 0, { stale: Pe, value: ut } = await St(() => Ut.counts(M, Q));
        Pe || (w(p, ut, !0), w(x, M, !0));
      }).finally(() => {
        w(E, !1);
      });
    },
    220
  );
  async function De() {
    w(m, "loading");
    const M = await Oe(() => Ut.files());
    w(m, M, !0), w(k, !1), w(b, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function We(M = !1) {
    if (e(o) !== "triage" || !e(Ve)) {
      w(c, [], !0);
      return;
    }
    w(O, !0);
    const Q = e(_e).name === "source_folder" && e(i) ? { root: e(i) } : {};
    M && (Q.live = "1");
    const Pe = await Oe(() => Ut.screen(e(_e).name, Q));
    w(c, Pe?.rows ?? [], !0), w(O, !1);
  }
  let Ze = !1;
  It(() => {
    e(l), e(o), ln(() => {
      w(u, null), w(d, null), w(i, null), Le(), e(o) === "triage" && (We(), he.now(), Ze || (Ze = !0, De()));
    });
  }), It(() => {
    e(i), ln(() => {
      e(o) === "triage" && (Le(), We());
    });
  });
  async function ee() {
    await Oe(
      async () => {
        w(N, await Ut.facets(), !0);
      },
      ee
    );
  }
  _n(ee), It(() => {
    if (!e(N)) return;
    const M = e(N).stacking?.levels ?? [];
    ln(() => {
      const Q = R0(e(se), M);
      Q !== e(se) && w(se, hc(Q), !0);
    });
  });
  function ge(M, Q) {
    w(H, { ...e(H), [M]: Q }, !0);
  }
  function He(M) {
    if (e(_e).sheet !== !1) {
      if (e(_e).drill && !e(i)) {
        w(u, M.key, !0), w(
          d,
          {
            ...e(_e).toRule(M, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), w(i, M.key, !0), he();
        return;
      }
      w(u, M.key, !0), w(
        d,
        {
          ...e(_e).toRule(M, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), he();
    }
  }
  function de(M, Q, Pe) {
    const ut = new Set(e(g)), tt = !ut.has(M.key), Tt = Pe && e(v) !== null ? e(c).findIndex((Wt) => Wt.key === e(v)) : -1, [Gt, Yt] = Tt < 0 ? [Q, Q] : Tt < Q ? [Tt, Q] : [Q, Tt];
    for (let Wt = Gt; Wt <= Yt; Wt++)
      tt ? ut.add(e(c)[Wt].key) : ut.delete(e(c)[Wt].key);
    w(g, ut, !0), w(v, M.key, !0);
  }
  function Le() {
    w(g, /* @__PURE__ */ new Set(), !0), w(v, null);
  }
  function ot(M) {
    w(d, M, !0), w(
      u,
      null
      // it no longer corresponds to a row
    ), he();
  }
  function Be(M = !1) {
    w(d, null), w(u, null), M && w(i, null), he.now();
  }
  async function et() {
    w(
      k,
      !0
      // the distinct-content number now says so on its face
    ), Uc(I), await We(), he.now();
  }
  async function gt() {
    if (!e(d)) return;
    w(z, !0);
    const M = e(d).at === "end" ? void 0 : 0, Q = await Oe(() => Ut.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(_e).id} ${e(_e).title}`
      },
      M
    ));
    w(z, !1), Q && (w(d, null), w(u, null), await et());
  }
  async function pt() {
    const M = e(dt);
    if (!M.length) {
      Le();
      return;
    }
    w(z, !0);
    for (const Q of M)
      if (!await Oe(() => Ut.addRule({
        column: Q.column,
        op: Q.op,
        value: Q.value,
        decision: "exclude",
        note: `screen ${e(_e).id} ${e(_e).title}`
      }))) break;
    w(z, !1), Le(), w(d, null), w(u, null), await et();
  }
  async function vt(M) {
    if (!M || Jl(e(ft), M)) return;
    w(z, !0);
    const Q = await Oe(() => Ut.addRule({
      column: "dir_under",
      op: "=",
      value: M,
      decision: "exclude",
      note: `screen ${e(_e).id} ${e(_e).title}`
    }));
    w(z, !1), Q && await et();
  }
  const it = (M) => vt(Eu(M.p ?? "")), kt = (M) => vt(M.key);
  async function xt(M) {
    w(z, !0), await Oe(() => Ut.deleteRule(M.id)), w(z, !1), await et();
  }
  async function bt(M, Q) {
    w(z, !0), await Oe(() => Ut.moveRule(M.id, Q)), w(z, !1), await et();
  }
  async function _t() {
    await Oe(async () => {
      w(N, await Ut.facets(), !0);
    });
  }
  async function Rt(M, Q) {
    const Pe = await Oe(() => Ut.override(M.s, Q));
    return Pe ? (w(k, !0), he(), Pe.decision) : M.o ?? null;
  }
  async function Pt(M) {
    if (e(o) !== "grid") return Ut.page(e(d), M);
    const Q = e(ke), Pe = M ? 1e3 : 200, ut = await Fe(Ut.photos({ limit: Pe, ...e(Xe), ...M || {} }));
    return e(pe).length && Q === e(ke) && w(pe, om(e(pe), ut.photos.map(Cr)), !0), ut;
  }
  const Mt = (M) => M.m ?? [{ id: M.id, s: M.s, w: M.w, h: M.h }];
  function sn(M, Q, Pe, ut = !1) {
    if (e(o) === "grid") {
      if (e(Ge) && !e(ne)) {
        if (ut && e(Ce) !== null) {
          const tt = e(ie)?.itemsBetween(e(Ce), Pe) ?? [];
          w(pe, tl(e(pe), tt.map(Cr), !fn(M)), !0);
        } else
          w(pe, Ui(e(pe), Cr(M)), !0);
        w(Ce, Pe, !0);
        return;
      }
      Vt(M, Q, Pe);
      return;
    }
    Oe(() => Ut.revealOrigin(M.id));
  }
  function Vt(M, Q, Pe) {
    w(
      U,
      {
        name: M.k ?? null,
        frames: Mt(M),
        cover: M.id,
        origin: Q && k0(Q),
        prints: Q ? S0(Q) : /* @__PURE__ */ new Map(),
        at: Pe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const fn = (M) => e(pe).some((Q) => Q.key === ko(M));
  function Ee(M, Q) {
    oe = {
      from: e(pe),
      adding: M === null || !fn(M)
    }, Q !== null && w(Ce, Q, !0);
  }
  function Ke(M) {
    w(pe, tl(oe.from, M.map(Cr), oe.adding), !0);
  }
  function rt() {
    oe = null;
  }
  function Et() {
    w(pe, [], !0), w(Ce, null);
  }
  function Bt() {
    const M = e(pe);
    Et(), !(M.length < 2) && nt("Selection cleared", {
      undo: () => {
        w(Ge, !0), w(pe, M, !0);
      }
    });
  }
  function Ht(M, Q) {
    w(Ge, !0), w(pe, Ui(e(pe), Cr(M)), !0), w(Ce, Q, !0);
  }
  async function Jt(M, Q = !1) {
    const Pe = e(ke), { from: ut, items: tt } = await e(ie)?.dayAround(M) ?? { from: M, items: [] };
    !tt.length || Pe !== e(ke) || (w(Ge, !0), w(pe, tl(e(pe), tt.map(Cr), Q || !tt.every(fn)), !0), w(Ce, ut, !0));
  }
  function Pn(M, Q) {
    e(Ge) ? Jt(Q) : M && ca({ day: M }, Q);
  }
  const xa = /* @__PURE__ */ Y(() => e(U) !== null && ol(e(U).at, -1, e(ye).count, e(ye).exhausted) !== null), tr = /* @__PURE__ */ Y(() => e(U) !== null && ol(e(U).at, 1, e(ye).count, e(ye).exhausted) !== null), ka = 120;
  let vn = !1, Zt = 0;
  async function Hn(M, Q = !1) {
    const Pe = performance.now();
    if (!e(U) || vn || Q && Pe - Zt < ka) return;
    const ut = ol(e(U).at, M, e(ye).count, e(ye).exhausted);
    if (ut !== null) {
      Zt = Pe, vn = !0;
      try {
        const tt = await e(Ie)?.walkTo(ut);
        if (!tt || !e(U)) return;
        Vt(tt.item, tt.tile, ut), e(U).still = !0;
      } finally {
        vn = !1;
      }
    }
  }
  It(() => {
    const M = e(U)?.at;
    if (M === void 0 || gn && !e(U).still) return;
    const Q = setTimeout(
      () => {
        for (const Pe of [M + 1, M - 1]) {
          const ut = Pe >= 0 && Pe < e(ye).count ? e(Ie)?.tileAt(Pe)?.item : null;
          ut && !(gn && ut.m) && (new Image().src = po(ut.s));
        }
      },
      200
    );
    return () => clearTimeout(Q);
  });
  async function Sa() {
    const M = e(U)?.at ?? null;
    w(U, null), await $a(), M !== null && e(Ie)?.focusTile(M);
  }
  function Ma(M) {
    Oe(() => Ut.revealPhoto(M.id));
  }
  let je = /* @__PURE__ */ $(!1);
  const la = (M) => Jn(() => Ut.fixStack(M));
  async function Jn(M) {
    if (e(je)) return !1;
    w(je, !0);
    try {
      return await Oe(async () => (await M(), !0)) ? (e(
        ne
        // hidden, so it waits until it is shown
      ) && e(ie)?.refresh(), await e(Ie)?.refresh(), !0) : !1;
    } finally {
      w(je, !1);
    }
  }
  async function Qn(M, Q) {
    const { frames: Pe, cover: ut, taken: tt } = e(U), Tt = M === "cover" ? v1(Pe, Q) : M === "remove" ? h1(Q) : g1(Pe, tt);
    if (!await la(Tt)) return;
    nt(M === "reset" && Pe.length === 1 ? "Put back in its stack" : nr[M]);
    const Gt = M === "remove" ? Pe.filter((Wt) => Wt.id !== Q.id) : Pe, Yt = M === "cover" ? Q : Gt.find((Wt) => Wt.id === ut) ?? Gt[0];
    await ia(Yt) && (e(U).taken = M === "remove" ? [...tt, Q.s] : M === "reset" ? [] : tt);
  }
  async function ia(M) {
    if (!e(U)) return !1;
    const Q = M ? await e(Ie)?.indexOf(M.id) ?? -1 : -1;
    if (!e(U)) return !1;
    if (Q < 0)
      return w(U, null), !1;
    const { item: Pe, tile: ut } = e(Ie).tileAt(Q);
    return Vt(Pe, ut, Q), e(U).still = !0, !0;
  }
  const nr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, es = "out", ar = /* @__PURE__ */ Y(() => e(H).kind?.includes(es) ?? !1);
  async function Ya(M, Q) {
    if (!await Jn(() => Ut.takeOut(M, Q))) return !1;
    nt(`${mt(M.length)} ${M.length === 1 ? "photo" : "photos"} ${Q ? "taken out" : "put back"}`, { undo: () => Ya(M, !Q) }), await ee();
    const Pe = e(N)?.dimensions.find((ut) => ut.name === "kind")?.options ?? [];
    return e(ar) && !Pe.some((ut) => ut.value === es) && ge("kind", []), !0;
  }
  async function Io() {
    await Ya(e(pe).flatMap((M) => M.shas), !e(ar)) && Et();
  }
  async function Ns(M) {
    const { frames: Q, cover: Pe } = e(U);
    if (!await Ya([M.s], !e(ar))) return;
    const ut = Q.filter((tt) => tt.id !== M.id);
    await ia(ut.find((tt) => tt.id === Pe) ?? ut[0]);
  }
  async function Is() {
    const [M] = e(pe)[0].ids, { photos: Q } = e(Ye);
    if (!await la(f1(e(pe)))) return;
    Et(), nt(`Stacked ${mt(Q)} photos`);
    const Pe = await e(ie)?.indexOf(M) ?? -1;
    Pe >= 0 && e(ie).flash(Pe);
  }
  function Ds(M, Q, Pe, ut, tt) {
    w(ze, { item: M, tile: Q, at: Pe, x: ut, y: tt }, !0);
  }
  function Do() {
    const M = e(ze)?.at ?? null;
    w(ze, null), M !== null && e(Ie)?.focusTile(M);
  }
  function Fo({ item: M, tile: Q, at: Pe }) {
    return [
      {
        label: M.m?.length > 1 ? "Open stack" : "Open",
        run: () => Vt(M, Q, Pe)
      },
      ...e(ne) ? [] : [
        {
          label: "Same day",
          run: () => ca({ photo: M.id }, Pe)
        }
      ],
      ...gn ? [] : [{ label: "Show in folder", run: () => Ma(M) }],
      ...e(ne) ? [] : [
        {
          label: fn(M) ? "Deselect" : "Select",
          run: () => Ht(M, Pe)
        }
      ],
      ...e(Ge) && !e(ne) && e(K) && e(le) !== "off" ? [{ label: "Select whole day", run: () => Jt(Pe, !0) }] : []
    ];
  }
  const Fs = (M) => Ut.day({ photo: M, ...e(Ue) }).catch(() => null), ts = (M) => location.pathname + (M ? `?day=${M}` : "");
  async function Ea(M, Q) {
    const Pe = await Oe(() => Ut.day({ ...M, ...e(Ue) }), Q);
    return Pe && !Pe.day && nt("That photo has no date, so it is not in any day"), Pe?.day ? Pe : null;
  }
  let rr = null;
  async function ca(M, Q) {
    const Pe = await Ea(M, () => ca(M, Q));
    if (!Pe || e(ne)) return;
    const ut = M.photo ?? null;
    w(U, null), rr = Q, e(
      ie
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: ut, entered: !0 }, "", ts(Pe.day)), w(ne, { ...Pe, photo: ut }, !0);
  }
  async function js(M) {
    const Q = await Ea({ day: M }, () => js(M));
    !Q || !e(ne) || (history.replaceState({ ...history.state, photo: null }, "", ts(Q.day)), w(ne, { ...Q, photo: null }, !0));
  }
  function yr() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ts(null)), ns();
  }
  async function ns() {
    w(U, null), w(ze, null), e(ne) && (w(ne, null), await $a(), rr !== null && e(ie)?.flash(rr), rr = null);
  }
  async function Kt() {
    const M = new URLSearchParams(location.search).get("day"), Q = M ? await Ea({ day: M }, Kt) : null;
    if (!Q) {
      ns();
      return;
    }
    w(U, null), w(ze, null), w(ne, { ...Q, photo: history.state?.photo ?? null }, !0);
  }
  _n(Kt), It(() => {
    const M = e(ne)?.photo, Q = e(Z);
    !M || !Q || ln(async () => {
      const Pe = await Q.indexOf(M);
      Pe < 0 || e(ne)?.photo !== M || (await Q.walkTo(Pe), Q.flash(Pe));
    });
  });
  const Ua = (M) => Fe(Ut.photos({ limit: 500, ...e(lt), ...M || {} }));
  async function In() {
    const { photos: M } = e(Ye);
    try {
      await navigator.clipboard.writeText(um(
        {
          stacking: e(se),
          sort: e(W),
          filters: e(H)
        },
        e(pe)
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
    M.key !== "Escape" || e(o) !== "grid" || e(U) || e(ze) || document.querySelector(".popover") || (e(ne) ? yr() : e(pe).length ? Bt() : w(Ge, !1));
  }
  It(() => {
    document.title = e(ne) ? `${Da(e(ne).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var kr = L_();
  At("popstate", en, Kt), At("keydown", en, xr, !0);
  var Bs = Qe(kr);
  {
    var as = (M) => {
      var Q = v_(), Pe = f(Q);
      {
        var ut = (Gt) => {
          var Yt = d_();
          y(Gt, Yt);
        }, tt = (Gt) => {
          var Yt = f_(), Wt = Qe(Yt), Xt = f(Wt), ua = h(Wt, 2);
          F(() => D(Xt, e(Te).text)), V("click", ua, Re), y(Gt, Yt);
        };
        G(Pe, (Gt) => {
          e(Te).soon ? Gt(ut) : Gt(tt, -1);
        });
      }
      var Tt = h(Pe, 2);
      V("click", Tt, () => Oe(Ut.signOut)), y(M, Q);
    }, Hs = (M) => {
      var Q = On(), Pe = Qe(Q);
      {
        let ut = /* @__PURE__ */ Y(() => e(K) ? e(le) : null), tt = /* @__PURE__ */ Y(() => !gn && e(se).on && e(pe).length > 1 ? Is : null), Tt = /* @__PURE__ */ Y(() => bi ? Io : null), Gt = /* @__PURE__ */ Y(() => gn ? () => Oe(Ut.signOut) : null);
        Mf(Pe, () => e(s), (Yt, Wt) => {
          Wt(Yt, {
            get facets() {
              return e(N);
            },
            get filters() {
              return e(H);
            },
            get sort() {
              return e(W);
            },
            get dates() {
              return e(ut);
            },
            get stacking() {
              return e(se);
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
              return e(ne);
            },
            onday: js,
            onleaveday: yr,
            get selecting() {
              return e(Ge);
            },
            get selectedTally() {
              return e(Ye);
            },
            onfilter: ge,
            onsort: (Xt) => w(W, Xt, !0),
            get mixes() {
              return e(ae);
            },
            get mix() {
              return e(be);
            },
            onmix: (Xt) => w(be, wg(Xt), !0),
            ondates: (Xt) => w(le, tv(Xt), !0),
            onstack: (Xt) => w(se, hc(Xt), !0),
            get size() {
              return e(me);
            },
            onzoom: (Xt) => w(me, $g(Xt), !0),
            onclear: () => w(H, {}, !0),
            onselecting: (Xt) => {
              w(Ge, Xt, !0), Xt || Bt();
            },
            oncopy: In,
            get onstackthese() {
              return e(tt);
            },
            get ontakeout() {
              return e(Tt);
            },
            get seeingOut() {
              return e(ar);
            },
            get fixing() {
              return e(je);
            },
            ondeselect: Bt,
            ontriage: () => w(o, "triage"),
            get onsignout() {
              return e(Gt);
            }
          });
        });
      }
      y(M, Q);
    };
    G(Bs, (M) => {
      e(Te) ? M(as) : e(o) === "grid" && M(Hs, 1);
    });
  }
  var Sr = h(Bs, 2);
  {
    var Wa = (M) => {
      u_(M, {});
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
      var Q = x_(), Pe = f(Q), ut = h(Pe, 4);
      yt(ut, 21, () => Pi, ta, (tn, bn, fa) => {
        var Qt = h_();
        let zn;
        var $n = f(Qt), Ta = f($n), wn = h($n, 1, !0);
        F(() => {
          zn = Je(Qt, 1, "nav svelte-1n46o8q", null, zn, { on: fa === e(l) }), ce(Qt, "aria-current", fa === e(l) ? "page" : void 0), D(Ta, e(bn).id), D(wn, e(bn).title);
        }), V("click", Qt, () => w(l, fa, !0)), y(tn, Qt);
      });
      var tt = h(ut, 2);
      {
        var Tt = (tn) => {
          var bn = g_(), fa = f(bn);
          F(() => D(fa, e(_e).picker)), y(tn, bn);
        };
        G(tt, (tn) => {
          e(_e).picker && tn(Tt);
        });
      }
      var Gt = h(tt, 2);
      {
        var Yt = (tn) => {
          var bn = y_(), fa = Qe(bn);
          {
            var Qt = (wn) => {
              var En = b_(), Tn = f(En);
              {
                var ea = (ha) => {
                  var ga = p_(), An = Qe(ga), pa = /* @__PURE__ */ Y(() => Be.bind(null, !0)), ls = h(An, 2), is = f(ls);
                  F(() => D(is, `in ${e(i) ?? ""}`)), V("click", An, function(...cs) {
                    e(pa)?.apply(this, cs);
                  }), y(ha, ga);
                }, va = (ha) => {
                  var ga = __(), An = Qe(ga), pa = f(An), ls = h(An, 2);
                  {
                    var is = (cs) => {
                      var Gu = m_();
                      y(cs, Gu);
                    };
                    G(ls, (cs) => {
                      e(c)[0]?.scope === "whole inventory" && cs(is);
                    });
                  }
                  F(() => D(pa, e(_e).relive)), V("click", An, () => We(!0)), y(ha, ga);
                };
                G(Tn, (ha) => {
                  e(_e).drill && e(i) ? ha(ea) : ha(va, -1);
                });
              }
              y(wn, En);
            };
            G(fa, (wn) => {
              (e(_e).drill && e(i) || e(_e).relive) && wn(Qt);
            });
          }
          var zn = h(fa, 2);
          {
            var $n = (wn) => {
              var En = w_();
              y(wn, En);
            };
            G(zn, (wn) => {
              e(O) && wn($n);
            });
          }
          var Ta = h(zn, 2);
          {
            let wn = /* @__PURE__ */ Y(() => e(p)?.rules ?? []);
            j0(Ta, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(_e);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(g);
              },
              get rules() {
                return e(wn);
              },
              get picked() {
                return e(u);
              },
              onpick: He,
              oncheck: de
            });
          }
          y(tn, bn);
        };
        G(Gt, (tn) => {
          e(Ve) && tn(Yt);
        });
      }
      var Wt = h(Gt, 2);
      {
        var Xt = (tn) => {
          t_(tn, {
            get root() {
              return Vr;
            },
            get version() {
              return e(I);
            },
            get excludedDirs() {
              return e(ft);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(z);
            },
            onload: (bn) => Oe(() => Ut.tree(bn)),
            onpick: He,
            onexclude: kt
          });
        };
        G(Wt, (tn) => {
          e(_e).tree && tn(Xt);
        });
      }
      var ua = h(Wt, 2);
      {
        let tn = /* @__PURE__ */ Y(() => e(p)?.rules ?? []), bn = /* @__PURE__ */ Y(() => e(p)?.unmatched ?? null);
        sm(ua, {
          get rules() {
            return e(tn);
          },
          get unmatched() {
            return e(bn);
          },
          get busy() {
            return e(z);
          },
          ondelete: xt,
          onmove: bt
        });
      }
      var da = h(ua, 2);
      Z1(da, { oncomplete: _t }), V("click", Pe, () => w(o, "grid")), y(M, Q);
    };
    G(Er, (M) => {
      e(o) === "triage" && M(jo);
    });
  }
  var Tr = h(Er, 2), ss = f(Tr);
  {
    var qs = (M) => {
      var Q = A_(), Pe = Qe(Q), ut = f(Pe), tt = h(Pe, 2), Tt = f(tt), Gt = h(tt, 2);
      tg(Gt, {
        get counts() {
          return e(p);
        },
        get files() {
          return e(m);
        },
        get filesAt() {
          return e(b);
        },
        get stale() {
          return e(k);
        },
        get busy() {
          return e(E);
        },
        onfiles: De
      });
      var Yt = h(Gt, 2);
      {
        var Wt = (Qt) => {
          j1(Qt, {});
        };
        G(Yt, (Qt) => {
          e(_e).name === "dimensions" && Qt(Wt);
        });
      }
      var Xt = h(Yt, 2);
      {
        var ua = (Qt) => {
          var zn = k_(), $n = f(zn), Ta = f($n), wn = h($n, 2), En = f(wn);
          {
            var Tn = (An) => {
              var pa = $t("Already excluded.");
              y(An, pa);
            }, ea = (An) => {
              var pa = $t();
              F(
                (ls, is) => D(pa, `Saves ${ls ?? ""} exclude ${e(dt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${is ?? ""}`),
                [
                  () => mt(e(dt).length),
                  () => e(dt).length < e(g).size ? ` ${mt(e(g).size - e(dt).length)} already excluded.` : ""
                ]
              ), y(An, pa);
            };
            G(En, (An) => {
              e(dt).length ? An(ea, -1) : An(Tn);
            });
          }
          var va = h(wn, 2), ha = f(va), ga = h(va, 2);
          F(
            (An, pa) => {
              D(Ta, `${An ?? ""} ticked`), va.disabled = e(z) || !e(dt).length, D(ha, pa), ga.disabled = e(z);
            },
            [
              () => mt(e(g).size),
              () => e(z) ? "Saving…" : `Exclude ${mt(e(dt).length)}`
            ]
          ), V("click", va, pt), V("click", ga, Le), y(Qt, zn);
        };
        G(Xt, (Qt) => {
          e(g).size && Qt(ua);
        });
      }
      var da = h(Xt, 2);
      {
        let Qt = /* @__PURE__ */ Y(() => e(x) === e(d) ? e(p) : null);
        em(da, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(_e);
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
          onedit: ot,
          onconfirm: gt,
          onclear: Be
        });
      }
      var tn = h(da, 2);
      {
        var bn = (Qt) => {
          var zn = S_(), $n = f(zn), Ta = f($n);
          {
            var wn = (Tn) => {
              var ea = $t("No kept files match.");
              y(Tn, ea);
            }, En = (Tn) => {
              var ea = $t();
              F((va) => D(ea, `${va ?? ""} files${e(B).loading ? " · loading…" : ""}`), [() => mt(e(B).total ?? e(B).count)]), y(Tn, ea);
            };
            G(Ta, (Tn) => {
              e(B).exhausted && !e(B).count ? Tn(wn) : Tn(En, -1);
            });
          }
          y(Qt, zn);
        }, fa = (Qt) => {
          var zn = T_(), $n = f(zn);
          {
            var Ta = (En) => {
              var Tn = M_();
              y(En, Tn);
            }, wn = (En) => {
              var Tn = E_(), ea = Qe(Tn), va = f(ea), ha = h(ea, 2), ga = f(ha);
              F(() => {
                D(va, `${e(_e).prompt ?? ""} on the left`), D(ga, `Its files appear here${e(_e).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), y(En, Tn);
            };
            G($n, (En) => {
              e(_e).sheet === !1 ? En(Ta) : En(wn, -1);
            });
          }
          y(Qt, zn);
        };
        G(tn, (Qt) => {
          e(Ae) ? Qt(bn) : Qt(fa, -1);
        });
      }
      F(() => {
        D(ut, e(_e).title), D(Tt, e(_e).blurb);
      }), y(M, Q);
    };
    G(ss, (M) => {
      e(o) === "triage" && M(qs);
    });
  }
  var Ar = h(ss, 2);
  {
    var Ys = (M) => {
      var Q = On(), Pe = Qe(Q);
      Ms(Pe, () => e(o), (ut) => {
        {
          let tt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(ue) : ""), Tt = /* @__PURE__ */ Y(() => e(o) === "grid" ? null : e(p)?.page_paths ?? null), Gt = /* @__PURE__ */ Y(() => e(o) === "triage"), Yt = /* @__PURE__ */ Y(() => e(o) === "grid" && e(Ge)), Wt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(wt) : "plain"), Xt = /* @__PURE__ */ Y(() => e(o) === "grid" ? e(me) : void 0), ua = /* @__PURE__ */ Y(() => !e(ne)), da = /* @__PURE__ */ Y(() => e(o) === "grid" && e(K) ? e(W) : null), tn = /* @__PURE__ */ Y(() => e(o) === "grid" ? Ds : null);
          Mn(
            fc(ut, {
              get key() {
                return e(Me);
              },
              get grouped() {
                return e(tt);
              },
              fetchPage: Pt,
              get total() {
                return e(Tt);
              },
              get triage() {
                return e(Gt);
              },
              get excludedDirs() {
                return e(ft);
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
                return e(le);
              },
              onDay: Pn,
              get onMenu() {
                return e(tn);
              },
              onActivate: sn,
              onOverride: Rt,
              onExcludeFolder: it,
              onSweepStart: Ee,
              onSweepMove: Ke,
              onSweepEnd: rt,
              onState: (bn) => w(B, { ...e(B), ...q(bn) }, !0)
            }),
            (bn) => w(ie, bn, !0),
            () => e(ie)
          );
        }
      }), y(M, Q);
    };
    G(Ar, (M) => {
      (e(Ae) || e(o) === "grid") && M(Ys);
    });
  }
  var os = h(Ar, 2);
  {
    var Bo = (M) => {
      var Q = O_(), Pe = f(Q);
      {
        var ut = (Yt) => {
          var Wt = R_(), Xt = h(Qe(Wt), 2);
          V("click", Xt, yr), y(Yt, Wt);
        }, tt = (Yt) => {
          var Wt = P_(), Xt = h(Qe(Wt), 2);
          V("click", Xt, () => w(H, {}, !0)), y(Yt, Wt);
        }, Tt = /* @__PURE__ */ Y(() => Object.values(e(H)).some((Yt) => Yt.length)), Gt = (Yt) => {
          var Wt = C_(), Xt = h(Qe(Wt), 2);
          {
            var ua = (da) => {
              var tn = z_();
              V("click", tn, () => location.assign("/add")), y(da, tn);
            };
            G(Xt, (da) => {
              gn || da(ua);
            });
          }
          y(Yt, Wt);
        };
        G(Pe, (Yt) => {
          e(ne) ? Yt(ut) : e(Tt) ? Yt(tt, 1) : Yt(Gt, -1);
        });
      }
      y(M, Q);
    };
    G(os, (M) => {
      e(o) === "grid" && e(ye).total === 0 && !e(ye).loading && M(Bo);
    });
  }
  var Us = h(os, 2);
  {
    var Ws = (M) => {
      {
        let Q = /* @__PURE__ */ Y(() => JSON.stringify(e($e)));
        Mn(
          fc(M, {
            get key() {
              return e(Q);
            },
            get grouped() {
              return e(ue);
            },
            fetchPage: Ua,
            get look() {
              return e(wt);
            },
            get tall() {
              return e(me);
            },
            onMenu: Ds,
            onActivate: sn,
            onState: (Pe) => w(xe, { ...e(xe), ...q(Pe) }, !0)
          }),
          (Pe) => w(Z, Pe, !0),
          () => e(Z)
        );
      }
    };
    G(Us, (M) => {
      e(ne) && M(Ws);
    });
  }
  var _ = h(Mr, 2);
  {
    var A = (M) => {
      {
        let Q = /* @__PURE__ */ Y(() => gn ? null : e(U).name), Pe = /* @__PURE__ */ Y(() => e(ne) ? null : (Tt) => ca({ photo: Tt }, e(U).at)), ut = /* @__PURE__ */ Y(() => gn ? null : Ma), tt = /* @__PURE__ */ Y(() => bi ? Ns : null);
        L1(M, {
          get frames() {
            return e(U).frames;
          },
          get cover() {
            return e(U).cover;
          },
          get origin() {
            return e(U).origin;
          },
          get prints() {
            return e(U).prints;
          },
          get name() {
            return e(Q);
          },
          get still() {
            return e(U).still;
          },
          get fixing() {
            return e(je);
          },
          onfix: Qn,
          caption: Fs,
          get onsameday() {
            return e(Pe);
          },
          get back() {
            return e(xa);
          },
          get forward() {
            return e(tr);
          },
          onstep: Hn,
          get onreveal() {
            return e(ut);
          },
          get ontakeout() {
            return e(tt);
          },
          get seeingOut() {
            return e(ar);
          },
          onclose: Sa
        });
      }
    };
    G(_, (M) => {
      e(U) && M(A);
    });
  }
  var C = h(_, 2);
  {
    var j = (M) => {
      {
        let Q = /* @__PURE__ */ Y(() => Fo(e(ze)));
        Gl(M, {
          get x() {
            return e(ze).x;
          },
          get y() {
            return e(ze).y;
          },
          get items() {
            return e(Q);
          },
          onclose: Do
        });
      }
    };
    G(C, (M) => {
      e(ze) && M(j);
    });
  }
  var X = h(C, 2);
  let fe;
  var we = f(X);
  {
    var qe = (M) => {
      {
        let Q = /* @__PURE__ */ Y(() => e(R)?.text), Pe = /* @__PURE__ */ Y(() => e(R)?.retries.size ? { label: "Try again", run: re } : null);
        pc(M, {
          error: !0,
          get text() {
            return e(Q);
          },
          get action() {
            return e(Pe);
          },
          onclose: () => w(R, null)
        });
      }
    };
    G(we, (M) => {
      e(R) && M(qe);
    });
  }
  var ct = h(we, 2);
  {
    var at = (M) => {
      var Q = On(), Pe = Qe(Q);
      Ms(Pe, () => e(L), (ut) => {
        {
          let tt = /* @__PURE__ */ Y(() => e(L)?.text), Tt = /* @__PURE__ */ Y(() => e(L)?.undo ? { label: "Undo", run: e(L).undo } : null);
          pc(ut, {
            get text() {
              return e(tt);
            },
            get action() {
              return e(Tt);
            },
            onclose: () => w(L, null)
          });
        }
      }), y(M, Q);
    };
    G(ct, (M) => {
      e(L) && M(at);
    });
  }
  F(() => {
    rs = Je(Mr, 1, "shell", null, rs, { bare: e(o) === "grid" }), fe = Je(X, 1, "status", null, fe, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(U) || e(Ge) && !e(ne))
    });
  }), y(n, kr), Ct();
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
function I_(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function _c({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function D_(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const F_ = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, bc = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var j_ = /* @__PURE__ */ T('<span class="svelte-g686va"> </span>'), B_ = /* @__PURE__ */ T('<button class="svelte-g686va"> <!></button>'), H_ = /* @__PURE__ */ T('<button class="svelte-g686va">Select</button>'), q_ = /* @__PURE__ */ T('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), Y_ = /* @__PURE__ */ T('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), U_ = /* @__PURE__ */ T('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), W_ = /* @__PURE__ */ T('<p class="failed svelte-g686va" role="alert"> </p>'), K_ = /* @__PURE__ */ T('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), G_ = /* @__PURE__ */ T('<span class="told svelte-g686va">Hidden from Claude</span>'), V_ = /* @__PURE__ */ T('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), X_ = /* @__PURE__ */ T('<span class="none svelte-g686va"> </span>'), Z_ = /* @__PURE__ */ T('<span class="badge svelte-g686va"> </span>'), J_ = /* @__PURE__ */ T("<button><!> <!></button>"), Q_ = /* @__PURE__ */ T('<p class="svelte-g686va">Loading…</p>'), $_ = /* @__PURE__ */ T('<p class="svelte-g686va"> </p>'), eb = /* @__PURE__ */ T('<strong class="svelte-g686va"> </strong>'), tb = /* @__PURE__ */ T('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), nb = /* @__PURE__ */ T('<div class="foot svelte-g686va" role="status"><!></div>'), ab = /* @__PURE__ */ T('<img class="large svelte-g686va" alt=""/>'), rb = /* @__PURE__ */ T('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function sb(n, t) {
  zt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ $((() => {
    const ue = new URLSearchParams(location.search).get("list");
    return $s.find((ve) => ve.list === ue) ?? $s[0];
  })()), o = /* @__PURE__ */ $([]), l = /* @__PURE__ */ $(null), i = /* @__PURE__ */ $(null), c = /* @__PURE__ */ $(!1), u = /* @__PURE__ */ $(""), d = null, g = /* @__PURE__ */ $(null), v = 0, p = /* @__PURE__ */ $(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), x = 0, m = /* @__PURE__ */ $(!1), b = /* @__PURE__ */ $(!1), k = /* @__PURE__ */ $([]), E = /* @__PURE__ */ $(""), z = /* @__PURE__ */ $(
    null
    // `{x, y, s}`
  );
  const O = /* @__PURE__ */ Y(() => e(b) || e(s).list === "rules");
  async function B(ue = !1) {
    if (ue && (e(c) || !e(l))) return;
    const ve = ue ? v : ++v;
    w(c, !0), w(u, "");
    try {
      const Me = await Ut.out({ list: e(s).list, ...ue ? e(l) : {} });
      if (ve !== v) return;
      w(o, ue ? [...e(o), ...Me.photos] : Me.photos), w(l, Me.next), Me.counts && w(i, Me.counts);
    } catch (Me) {
      ve === v && w(u, Me.message, !0);
    } finally {
      ve === v && w(c, !1);
    }
  }
  function R(ue) {
    history.replaceState(null, "", ue === $s[0] ? "/out" : `/out?list=${ue.list}`), w(s, ue), w(o, []), w(l, null), d = null, w(k, []), H(), scrollTo(0, 0), B();
  }
  async function P(ue, ve) {
    H();
    const Me = ue.shiftKey ? d : null;
    if (e(O)) {
      w(k, I_(e(k), mc(e(o), ve, Me))), d = ve;
      return;
    }
    const ke = Me === null ? !e(o)[ve].hidden : e(o)[Me].hidden, dt = mc(e(o), ve, Me);
    d = ve;
    try {
      const ft = await Ut.hide(dt, ke);
      w(o, D_(e(o), ft.photos, ft.hidden)), w(i, { ...e(i), marked: ft.marked }), w(u, "");
    } catch (ft) {
      w(u, ft.message, !0);
    }
  }
  async function L(ue) {
    try {
      await navigator.clipboard.writeText(ue.join(`
`)), w(E, ue.length === 1 ? "ID copied" : `${mt(ue.length)} IDs copied`, !0), setTimeout(() => w(E, ""), 2e3);
    } catch (ve) {
      w(u, ve.message, !0);
    }
  }
  function I(ue) {
    w(b, ue, !0), w(k, []), d = null;
  }
  function S() {
    w(m, !1), H();
  }
  function N(ue, ve) {
    if (ue.pointerType !== "mouse" || ve.hidden && !e(m) || !ve.th) return;
    const Me = ue.currentTarget.getBoundingClientRect();
    clearTimeout(x), x = setTimeout(
      () => {
        const ke = Me.right + 540 < document.documentElement.clientWidth;
        w(p, {
          src: _c(ve, { large: !0, show: e(m) }),
          x: ke ? Me.right + 10 : Math.max(10, Me.left - 530),
          y: Math.max(10, Math.min(Me.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function H() {
    clearTimeout(x), w(p, null);
  }
  _n(() => (document.title = "Triaged out", B(), H)), It(() => {
    if (e(o), !e(g) || !e(l)) return;
    const ue = new IntersectionObserver(([ve]) => ve.isIntersecting && B(!0), { rootMargin: "1200px" });
    return ue.observe(e(g)), () => ue.disconnect();
  });
  var W = rb();
  At("scroll", en, H), At("blur", en, S), At("visibilitychange", Kc, () => document.hidden && S());
  var K = Qe(W);
  Lo(K, { title: "Triaged out" });
  var be = h(K, 2), ae = f(be), le = f(ae);
  yt(le, 17, () => $s, (ue) => ue.list, (ue, ve) => {
    var Me = B_(), ke = f(Me), dt = h(ke);
    {
      var ft = (St) => {
        var J = j_(), re = f(J);
        F((Re) => D(re, Re), [() => mt(e(i)[e(ve).list])]), y(St, J);
      };
      G(dt, (St) => {
        e(i) && St(ft);
      });
    }
    F(() => {
      ce(Me, "aria-pressed", e(ve) === e(s)), D(ke, e(ve).title);
    }), V("click", Me, () => R(e(ve))), y(ue, Me);
  });
  var se = h(le, 2), me = f(se);
  {
    var U = (ue) => {
      var ve = H_();
      F(() => ce(ve, "aria-pressed", e(b))), V("click", ve, () => I(!e(b))), y(ue, ve);
    };
    G(me, (ue) => {
      e(s).list !== "rules" && ue(U);
    });
  }
  var ie = h(me, 2), ne = f(ie), Z = h(ae, 2), xe = f(Z), Ie = h(xe);
  {
    var ye = (ue) => {
      var ve = $t();
      F((Me) => D(ve, `Another ${Me ?? ""} have no preview to show.`), [() => mt(e(i).no_preview)]), y(ue, ve);
    };
    G(Ie, (ue) => {
      e(s).list === "rules" && e(i)?.no_preview && ue(ye);
    });
  }
  var Te = h(Z, 2);
  {
    var ze = (ue) => {
      var ve = q_();
      y(ue, ve);
    }, Ge = (ue) => {
      var ve = Y_();
      y(ue, ve);
    };
    G(Te, (ue) => {
      e(O) ? ue(ze) : e(s).list === "picked" && ue(Ge, 1);
    });
  }
  var pe = h(Te, 2);
  {
    var Ce = (ue) => {
      var ve = U_();
      y(ue, ve);
    };
    G(pe, (ue) => {
      e(m) && ue(Ce);
    });
  }
  var oe = h(pe, 2);
  {
    var _e = (ue) => {
      var ve = W_(), Me = f(ve);
      F(() => D(Me, `That did not work: ${e(u) ?? ""}`)), y(ue, ve);
    };
    G(oe, (ue) => {
      e(u) && ue(_e);
    });
  }
  var Ve = h(oe, 2);
  yt(Ve, 23, () => e(o), (ue) => ue.s, (ue, ve, Me) => {
    var ke = J_();
    let dt, ft;
    var St = f(ke);
    {
      var J = (Fe) => {
        var q = K_(), he = h(f(q), 2);
        {
          var De = (We) => {
            var Ze = $t("Hidden from Claude");
            y(We, Ze);
          };
          G(he, (We) => {
            e(s).list !== "rules" && We(De);
          });
        }
        y(Fe, q);
      }, re = (Fe) => {
        var q = V_(), he = Qe(q), De = h(he, 2);
        {
          var We = (Ze) => {
            var ee = G_();
            y(Ze, ee);
          };
          G(De, (Ze) => {
            e(ve).hidden && e(s).list !== "rules" && Ze(We);
          });
        }
        F((Ze) => ce(he, "src", Ze), [() => _c(e(ve), { show: e(m) })]), y(Fe, q);
      }, Re = (Fe) => {
        var q = X_(), he = f(q);
        F(() => D(he, e(ve).name ?? "No preview")), y(Fe, q);
      };
      G(St, (Fe) => {
        e(ve).hidden && !e(m) ? Fe(J) : e(ve).th ? Fe(re, 1) : Fe(Re, -1);
      });
    }
    var Oe = h(St, 2);
    {
      var nt = (Fe) => {
        var q = Z_(), he = f(q);
        F((De) => D(he, De), [() => bc(e(ve))]), y(Fe, q);
      }, ht = /* @__PURE__ */ Y(() => bc(e(ve)));
      G(Oe, (Fe) => {
        e(ht) && Fe(nt);
      });
    }
    F(
      (Fe, q, he) => {
        dt = Je(ke, 1, "photo svelte-g686va", null, dt, Fe), ce(ke, "aria-pressed", q), ce(ke, "aria-label", `${e(ve).name ?? "Unnamed" ?? ""}${e(ve).hidden ? ", hidden from Claude" : ""}`), ce(ke, "title", e(ve).name), ft = qt(ke, "", ft, he);
      },
      [
        () => ({
          hidden: e(ve).hidden,
          selected: e(k).includes(e(ve).s)
        }),
        () => e(O) ? e(k).includes(e(ve).s) : e(ve).hidden,
        () => ({
          "--shape": F_(e(ve)),
          "background-image": e(ve).hidden && !e(m) && e(ve).th ? `url(${Vl(e(ve).th)})` : null
        })
      ]
    ), V("click", ke, (Fe) => P(Fe, e(Me))), At("pointerenter", ke, (Fe) => N(Fe, e(ve))), At("pointerleave", ke, H), V("contextmenu", ke, (Fe) => {
      Fe.preventDefault(), H(), w(z, { x: Fe.clientX, y: Fe.clientY, s: e(ve).s });
    }), y(ue, ke);
  });
  var st = h(Ve, 2);
  {
    var Ae = (ue) => {
      var ve = Q_();
      y(ue, ve);
    }, Se = (ue) => {
      var ve = $_(), Me = f(ve);
      F(() => D(Me, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), y(ue, ve);
    };
    G(st, (ue) => {
      e(c) ? ue(Ae) : !e(o).length && !e(u) && ue(Se, 1);
    });
  }
  var Xe = h(st, 2);
  Mn(Xe, (ue) => w(g, ue), () => e(g));
  var Ue = h(be, 2);
  {
    var $e = (ue) => {
      var ve = On(), Me = Qe(ve);
      Ms(Me, () => e(z), (ke) => {
        {
          let dt = /* @__PURE__ */ Y(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((ft) => () => L([ft]))(e(z).s)
            }
          ]);
          Gl(ke, {
            get x() {
              return e(z).x;
            },
            get y() {
              return e(z).y;
            },
            get items() {
              return e(dt);
            },
            onclose: () => w(z, null)
          });
        }
      }), y(ue, ve);
    };
    G(Ue, (ue) => {
      e(z) && ue($e);
    });
  }
  var lt = h(Ue, 2);
  {
    var wt = (ue) => {
      var ve = nb(), Me = f(ve);
      {
        var ke = (ft) => {
          var St = eb(), J = f(St);
          F(() => D(J, e(E))), y(ft, St);
        }, dt = (ft) => {
          var St = tb(), J = Qe(St), re = f(J), Re = h(J, 2), Oe = f(Re), nt = h(Re, 2);
          F(
            (ht) => {
              D(re, `${ht ?? ""} selected`), D(Oe, `Copy ${e(k).length === 1 ? "ID" : "IDs"}`);
            },
            [() => mt(e(k).length)]
          ), V("click", Re, () => L(e(k))), V("click", nt, () => w(k, [])), y(ft, St);
        };
        G(Me, (ft) => {
          e(E) ? ft(ke) : ft(dt, -1);
        });
      }
      y(ue, ve);
    };
    G(lt, (ue) => {
      (e(k).length || e(E)) && ue(wt);
    });
  }
  var Ne = h(lt, 2);
  {
    var Ye = (ue) => {
      var ve = ab();
      let Me;
      F(() => {
        ce(ve, "src", e(p).src), Me = qt(ve, "", Me, {
          left: `${e(p).x ?? ""}px`,
          top: `${e(p).y ?? ""}px`
        });
      }), y(ue, ve);
    };
    G(Ne, (ue) => {
      e(p) && ue(Ye);
    });
  }
  F(() => {
    ce(ie, "aria-pressed", e(m)), D(ne, e(m) ? "Blur hidden photos" : "Show hidden photos"), D(xe, `${e(s).about ?? ""} `);
  }), V("click", ie, () => e(m) ? S() : w(m, !0)), y(n, W), Ct();
}
Dt(["click", "contextmenu"]);
var ob = /* @__PURE__ */ T('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), lb = /* @__PURE__ */ T('<img class="whole svelte-1v0n1ex" alt=""/>'), ib = /* @__PURE__ */ T('<div class="faces svelte-1v0n1ex"></div> <!>', 1);
function Wu(n, t) {
  zt(t, !0);
  let a = te(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = te(t, "onpress", 3, () => {
  }), s = te(t, "word", 3, "marked");
  const o = 350;
  let l = /* @__PURE__ */ $(
    null
    // `{s, x, y}`
  ), i = 0;
  function c(x, m) {
    if (x.pointerType !== "mouse") return;
    const b = x.currentTarget.getBoundingClientRect();
    clearTimeout(i), i = setTimeout(
      () => {
        const k = b.right + 340 < document.documentElement.clientWidth;
        w(
          l,
          {
            s: m.s,
            x: k ? b.right + 10 : b.left - 330,
            y: Math.max(10, Math.min(b.top - 60, window.innerHeight - 340))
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
  var d = ib();
  At("scroll", en, u);
  var g = Qe(d);
  yt(g, 23, () => t.faces, (x) => x.id, (x, m, b) => {
    var k = ob();
    let E;
    var z = f(k);
    F(
      (O, B, R) => {
        ce(k, "aria-pressed", O), ce(k, "aria-label", `Face ${e(b) + 1}${B ?? ""}`), E = Je(k, 1, "svelte-1v0n1ex", null, E, R), ce(z, "src", `/f/${e(m).id ?? ""}`);
      },
      [
        () => a().has(e(m).id),
        () => a().has(e(m).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(m).id) })
      ]
    ), V("click", k, () => r()(e(m))), At("pointerenter", k, (O) => c(O, e(m))), At("pointerleave", k, u), y(x, k);
  });
  var v = h(g, 2);
  {
    var p = (x) => {
      var m = lb();
      let b;
      F(
        (k) => {
          ce(m, "src", k), b = qt(m, "", b, {
            left: `${e(l).x ?? ""}px`,
            top: `${e(l).y ?? ""}px`
          });
        },
        [() => Ir(e(l).s)]
      ), y(x, m);
    };
    G(v, (x) => {
      e(l) && x(p);
    });
  }
  y(n, d), Ct();
}
Dt(["click"]);
const wc = 40;
function cb(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const Za = (n) => n.trim().split(/\s+/).join(" ");
function ub(n, t, a, r) {
  return r.size ? { action: "name", name: Za(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Za(n), grp: t.grp };
}
const db = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function fb(n) {
  return db.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function Ku(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var vb = /* @__PURE__ */ T('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), hb = /* @__PURE__ */ T('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), gb = /* @__PURE__ */ T('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function yc(n, t) {
  zt(t, !0);
  let a = te(t, "busy", 3, !1), r = /* @__PURE__ */ $(""), s = /* @__PURE__ */ $(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ $(Nt(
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
    } catch (R) {
      t.onfail(R);
    }
  }
  function i(R) {
    R.preventDefault(), Za(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(ub(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = gb(), u = f(c);
  yt(u, 20, () => t.group.faces.slice(0, 8), (R) => R, (R, P) => {
    var L = vb();
    F(() => ce(L, "src", `/f/${P ?? ""}`)), y(R, L);
  });
  var d = h(u, 2), g = f(d), v = h(g, 2), p = h(d, 2), x = f(p), m = f(x), b = h(x, 2), k = f(b), E = h(b, 2), z = f(E), O = h(p, 2);
  {
    var B = (R) => {
      var P = hb(), L = f(P), I = f(L), S = h(L, 2);
      Wu(S, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (N) => w(o, Ku(e(o), N.id), !0)
      }), F((N) => D(I, N), [
        () => e(o).size ? `${mt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), y(R, P);
    };
    G(O, (R) => {
      e(s) && R(B);
    });
  }
  F(
    (R, P) => {
      ce(g, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ce(g, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), v.disabled = R, D(m, `${P ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ce(b, "aria-expanded", e(s) !== null), D(k, e(s) ? "Hide them" : "See them all"), E.disabled = a(), D(z, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !Za(e(r)),
      () => mt(t.group.photos)
    ]
  ), At("submit", d, i), Es(g, () => e(r), (R) => w(r, R)), V("click", b, l), V("click", E, () => t.onanswer({ action: "nobody", grp: t.group.grp })), y(n, c), Ct();
}
Dt(["click"]);
var pb = /* @__PURE__ */ T('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), mb = /* @__PURE__ */ T('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), _b = /* @__PURE__ */ T('<p class="svelte-16n09hc">Loading…</p>'), bb = /* @__PURE__ */ T('<p class="svelte-16n09hc"> </p>'), wb = /* @__PURE__ */ T('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), yb = /* @__PURE__ */ T('<nav aria-label="How sure" class="svelte-16n09hc"></nav> <p class="svelte-16n09hc"> </p>', 1), xb = /* @__PURE__ */ T("<button> </button>"), kb = /* @__PURE__ */ T('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Sb = /* @__PURE__ */ T('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), Mb = /* @__PURE__ */ T('<header class="svelte-16n09hc"><!></header> <!> <!> <!>', 1);
function Eb(n, t) {
  zt(t, !0);
  let a = te(t, "busy", 3, !1), r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(Nt(/* @__PURE__ */ new Set())), o = /* @__PURE__ */ $(""), l = /* @__PURE__ */ $(""), i = /* @__PURE__ */ $(!1);
  It(() => {
    t.version;
    const S = t.person.id;
    let N = !0;
    return Ut.faces({ person: S }).then(
      (H) => {
        if (!N) return;
        w(r, H.faces);
        const W = new Set(e(r).map((K) => K.id));
        w(s, new Set([...e(s)].filter((K) => W.has(K))), !0);
      },
      (H) => N && t.onfail(H)
    ), () => N = !1;
  });
  const c = /* @__PURE__ */ Y(() => fb(e(r) ?? [])), u = (S) => w(s, Ku(e(s), S.id), !0);
  async function d(S) {
    await t.onanswer(S) && (w(s, /* @__PURE__ */ new Set(), !0), w(o, ""));
  }
  async function g(S) {
    S.preventDefault();
    const N = Za(e(l));
    if (!N || N === t.person.name) return w(i, !1);
    const H = t.people.find((W) => W.id !== t.person.id && W.name.toLowerCase() === N.toLowerCase());
    H && !confirm(`${H.name} is already here. Make ${t.person.name} and ${H.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: N }) && w(i, !1);
  }
  function v() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const p = (S) => t.onanswer({ action: "yes", person: t.person.id, faces: S });
  var x = Mb(), m = Qe(x), b = f(m);
  {
    var k = (S) => {
      var N = pb(), H = f(N);
      Cl(H);
      var W = h(H, 2), K = h(W, 2);
      F(() => W.disabled = a()), At("submit", N, g), Es(H, () => e(l), (be) => w(l, be)), V("click", K, () => w(i, !1)), y(S, N);
    }, E = (S) => {
      var N = mb(), H = Qe(N), W = f(H), K = h(H, 2), be = f(K), ae = h(K, 2), le = h(ae, 2);
      F(
        (se) => {
          D(W, t.person.name), D(be, `See ${se ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), le.disabled = a();
        },
        [() => mt(t.person.photos)]
      ), V("click", K, () => location.assign(`/?person=${t.person.id}`)), V("click", ae, () => (w(l, t.person.name, !0), w(i, !0))), V("click", le, v), y(S, N);
    };
    G(b, (S) => {
      e(i) ? S(k) : S(E, -1);
    });
  }
  var z = h(m, 2);
  {
    var O = (S) => {
      var N = _b();
      y(S, N);
    }, B = (S) => {
      var N = bb(), H = f(N);
      F(() => D(H, `No faces are ${t.person.name ?? ""}’s any more.`)), y(S, N);
    }, R = (S) => {
      var N = yb(), H = Qe(N);
      yt(H, 21, () => e(c), (be) => be.level, (be, ae) => {
        var le = wb(), se = f(le), me = h(se), U = f(me);
        F(
          (ie) => {
            D(se, `${e(ae).title ?? ""} `), D(U, ie);
          },
          [() => mt(e(ae).faces.length)]
        ), V("click", le, () => document.getElementById(e(ae).level)?.scrollIntoView({ behavior: "smooth" })), y(be, le);
      });
      var W = h(H, 2), K = f(W);
      F(() => D(K, `Press the ones that are not ${t.person.name ?? ""}.`)), y(S, N);
    };
    G(z, (S) => {
      e(r) === null ? S(O) : e(c).length ? S(R, -1) : S(B, 1);
    });
  }
  var P = h(z, 2);
  yt(P, 17, () => e(c), (S) => S.level, (S, N) => {
    const H = /* @__PURE__ */ Y(() => e(N).faces.filter((ne) => !e(s).has(ne.id)).map((ne) => ne.id));
    var W = kb(), K = f(W), be = f(K), ae = f(be), le = h(be, 2);
    {
      var se = (ne) => {
        var Z = xb(), xe = f(Z);
        F(() => {
          Z.disabled = a() || !e(H).length, D(xe, e(H).length < e(N).faces.length ? "The unmarked ones are right" : "These are all right");
        }), V("click", Z, () => p(e(H))), y(ne, Z);
      };
      G(le, (ne) => {
        e(N).level !== "said" && ne(se);
      });
    }
    var me = h(K, 2), U = f(me), ie = h(me, 2);
    Wu(ie, {
      get faces() {
        return e(N).faces;
      },
      get marked() {
        return e(s);
      },
      word: "not them",
      onpress: u
    }), F(() => {
      ce(W, "id", e(N).level), D(ae, e(N).title), D(U, e(N).about);
    }), y(S, W);
  });
  var L = h(P, 2);
  {
    var I = (S) => {
      var N = Sb(), H = f(N), W = f(H), K = h(H, 2), be = f(K), ae = h(K, 2), le = h(ae, 2), se = h(le, 2);
      F(
        (me, U) => {
          D(W, me), K.disabled = a(), D(be, `Not ${t.person.name ?? ""}`), le.disabled = U;
        },
        [
          () => mt(e(s).size),
          () => a() || !Za(e(o))
        ]
      ), At("submit", N, (me) => {
        me.preventDefault(), Za(e(o)) && d({
          action: "name",
          name: Za(e(o)),
          faces: [...e(s)]
        });
      }), V("click", K, () => d({
        action: "not",
        person: t.person.id,
        faces: [...e(s)]
      })), Es(ae, () => e(o), (me) => w(o, me)), V("click", se, () => w(s, /* @__PURE__ */ new Set(), !0)), y(S, N);
    };
    G(L, (S) => {
      e(s).size && S(I);
    });
  }
  y(n, x), Ct();
}
Dt(["click"]);
var Tb = /* @__PURE__ */ T("<option></option>"), Ab = /* @__PURE__ */ T('<p class="failed svelte-1rro77u" role="alert"> </p>'), Rb = /* @__PURE__ */ T('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), Pb = /* @__PURE__ */ T('<p class="svelte-1rro77u">Loading…</p>'), zb = /* @__PURE__ */ T('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), Cb = /* @__PURE__ */ T('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), Ob = /* @__PURE__ */ T('<img alt="" draggable="false" class="svelte-1rro77u"/>'), Lb = /* @__PURE__ */ T('<span class="blank svelte-1rro77u"></span>'), Nb = /* @__PURE__ */ T('<span class="unsure svelte-1rro77u"> </span>'), Ib = /* @__PURE__ */ T('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), Db = /* @__PURE__ */ T('<section class="named svelte-1rro77u" aria-label="Named"></section>'), Fb = /* @__PURE__ */ T('<div class="end svelte-1rro77u"><button> </button></div>'), jb = /* @__PURE__ */ T('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), Bb = /* @__PURE__ */ T("<button>Show more</button>"), Hb = /* @__PURE__ */ T("<button> </button>"), qb = /* @__PURE__ */ T('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Yb = /* @__PURE__ */ T('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Ub(n, t) {
  zt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ $(null), s = /* @__PURE__ */ $(""), o = /* @__PURE__ */ $(!1), l = /* @__PURE__ */ $(0), i = /* @__PURE__ */ $(Nt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ $(Nt(wc)), u = /* @__PURE__ */ $(!1), d = /* @__PURE__ */ $(!1);
  const g = /* @__PURE__ */ Y(() => e(r)?.people.find((ae) => ae.id === e(i)) ?? null), v = /* @__PURE__ */ Y(() => cb(e(r)?.groups ?? [])), p = /* @__PURE__ */ Y(() => e(u) ? [...e(v).likely, ...e(v).others] : e(v).likely), x = (ae) => w(s, ae.message, !0);
  let m = 0;
  async function b() {
    clearTimeout(m);
    try {
      w(r, await Ut.people()), Uc(l);
    } catch (ae) {
      x(ae);
    }
    e(r)?.matching && (m = setTimeout(b, 1200));
  }
  async function k(ae) {
    if (e(o)) return !1;
    w(o, !0), w(s, "");
    try {
      const { person: le } = await Ut.name(ae);
      return await b(), ae.action === "rename" && E(le, !0), !0;
    } catch (le) {
      return x(le), !1;
    } finally {
      w(o, !1);
    }
  }
  function E(ae, le = !1) {
    const se = ae ? `/people?who=${ae}` : "/people";
    le ? history.replaceState(null, "", se) : history.pushState(null, "", se), w(i, ae, !0), scrollTo(0, 0);
  }
  _n(() => (b(), () => clearTimeout(m))), It(() => {
    document.title = e(g) ? `${e(g).name} · People` : "People";
  });
  var z = Yb();
  At("popstate", en, () => w(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var O = Qe(z);
  Lo(O, { title: "People" });
  var B = h(O, 2);
  yt(B, 21, () => e(r)?.people ?? [], (ae) => ae.id, (ae, le) => {
    var se = Tb(), me = {};
    F(() => {
      me !== (me = e(le).name) && (se.value = (se.__value = e(le).name) ?? "");
    }), y(ae, se);
  });
  var R = h(B, 2), P = f(R);
  {
    var L = (ae) => {
      var le = Ab(), se = f(le);
      F(() => D(se, `That did not work: ${e(s) ?? ""}`)), y(ae, le);
    };
    G(P, (ae) => {
      e(s) && ae(L);
    });
  }
  var I = h(P, 2);
  {
    var S = (ae) => {
      var le = Rb();
      y(ae, le);
    };
    G(I, (ae) => {
      e(r)?.failed && ae(S);
    });
  }
  var N = h(I, 2);
  {
    var H = (ae) => {
      var le = On(), se = Qe(le);
      {
        var me = (U) => {
          var ie = Pb();
          y(U, ie);
        };
        G(se, (U) => {
          e(s) || U(me);
        });
      }
      y(ae, le);
    }, W = (ae) => {
      var le = zb();
      y(ae, le);
    }, K = (ae) => {
      var le = Cb(), se = Qe(le), me = h(se, 2);
      Ms(me, () => e(g).id, (U) => {
        Eb(U, {
          get person() {
            return e(g);
          },
          get people() {
            return e(r).people;
          },
          get version() {
            return e(l);
          },
          get busy() {
            return e(o);
          },
          onanswer: k,
          onfail: x
        });
      }), V("click", se, () => E(null)), y(ae, le);
    }, be = (ae) => {
      var le = qb(), se = Qe(le);
      {
        var me = (Ae) => {
          var Se = Db();
          yt(Se, 21, () => e(r).people, (Xe) => Xe.id, (Xe, Ue) => {
            var $e = Ib(), lt = f($e);
            {
              var wt = (ft) => {
                var St = Ob();
                F(() => ce(St, "src", `/f/${e(Ue).face ?? ""}`)), y(ft, St);
              }, Ne = (ft) => {
                var St = Lb();
                y(ft, St);
              };
              G(lt, (ft) => {
                e(Ue).face ? ft(wt) : ft(Ne, -1);
              });
            }
            var Ye = h(lt, 2), ue = f(Ye), ve = h(Ye, 2), Me = f(ve), ke = h(ve, 2);
            {
              var dt = (ft) => {
                var St = Nb(), J = f(St);
                F((re) => D(J, `${re ?? ""} to check`), [() => mt(e(Ue).unsure)]), y(ft, St);
              };
              G(ke, (ft) => {
                e(Ue).unsure && ft(dt);
              });
            }
            F(
              (ft) => {
                D(ue, e(Ue).name), D(Me, `${ft ?? ""} ${e(Ue).photos === 1 ? "photo" : "photos"}`);
              },
              [() => mt(e(Ue).photos)]
            ), V("click", $e, () => E(e(Ue).id)), y(Xe, $e);
          }), y(Ae, Se);
        };
        G(se, (Ae) => {
          e(r).people.length && Ae(me);
        });
      }
      var U = h(se, 2);
      {
        var ie = (Ae) => {
          var Se = jb(), Xe = h(f(Se), 4);
          yt(Xe, 17, () => e(v).pets.slice(0, e(d) ? void 0 : a), (lt) => lt.grp, (lt, wt) => {
            yc(lt, {
              get group() {
                return e(wt);
              },
              get busy() {
                return e(o);
              },
              onanswer: k,
              onfail: x
            });
          });
          var Ue = h(Xe, 2);
          {
            var $e = (lt) => {
              var wt = Fb(), Ne = f(wt), Ye = f(Ne);
              F((ue) => D(Ye, `Show all ${ue ?? ""}`), [() => mt(e(v).pets.length)]), V("click", Ne, () => w(d, !0)), y(lt, wt);
            };
            G(Ue, (lt) => {
              e(v).pets.length > a && !e(d) && lt($e);
            });
          }
          y(Ae, Se);
        };
        G(U, (Ae) => {
          e(v).pets.length && Ae(ie);
        });
      }
      var ne = h(U, 2), Z = f(ne), xe = f(Z), Ie = h(Z, 2), ye = f(Ie);
      {
        var Te = (Ae) => {
          var Se = $t("Finding more photos of the people you named…");
          y(Ae, Se);
        }, ze = (Ae) => {
          var Se = $t();
          F((Xe) => D(Se, `${Xe ?? ""} ${e(v).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => mt(e(v).likely.length)]), y(Ae, Se);
        }, Ge = (Ae) => {
          var Se = $t("Everybody you seem to know has a name.");
          y(Ae, Se);
        };
        G(ye, (Ae) => {
          e(r).matching ? Ae(Te) : e(v).likely.length ? Ae(ze, 1) : Ae(Ge, -1);
        });
      }
      var pe = h(Ie, 2);
      yt(pe, 17, () => e(p).slice(0, e(c)), (Ae) => Ae.grp, (Ae, Se) => {
        yc(Ae, {
          get group() {
            return e(Se);
          },
          get busy() {
            return e(o);
          },
          onanswer: k,
          onfail: x
        });
      });
      var Ce = h(pe, 2), oe = f(Ce);
      {
        var _e = (Ae) => {
          var Se = Bb();
          V("click", Se, () => w(c, e(c) + wc)), y(Ae, Se);
        };
        G(oe, (Ae) => {
          e(p).length > e(c) && Ae(_e);
        });
      }
      var Ve = h(oe, 2);
      {
        var st = (Ae) => {
          var Se = Hb(), Xe = f(Se);
          F((Ue) => D(Xe, `Include ${Ue ?? ""} who look like strangers`), [() => mt(e(v).others.length)]), V("click", Se, () => w(u, !0)), y(Ae, Se);
        };
        G(Ve, (Ae) => {
          e(v).others.length && !e(u) && Ae(st);
        });
      }
      F(() => D(xe, e(r).people.length ? "Who else is here" : "Who is here")), y(ae, le);
    };
    G(N, (ae) => {
      e(r) === null ? ae(H) : e(r).ready ? e(g) ? ae(K, 2) : ae(be, -1) : ae(W, 1);
    });
  }
  y(n, z), Ct();
}
Dt(["click"]);
Vv();
Ul();
const Wb = { "/add": Kh, "/people": Ub, "/out": sb };
_f(Wb[location.pathname] ?? N_, { target: document.getElementById("app") });
