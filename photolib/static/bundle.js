var rl = Array.isArray, $d = Array.prototype.indexOf, Ho = Array.prototype.includes, sl = Array.from, ef = Object.defineProperty, Pr = Object.getOwnPropertyDescriptor, tf = Object.getOwnPropertyDescriptors, mu = Object.prototype, nf = Array.prototype, ci = Object.getPrototypeOf, Bi = Object.isExtensible;
function Ms(n) {
  return typeof n == "function";
}
const $t = () => {
};
function af(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function _u() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function ui(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function cs(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Un = 2, Ls = 4, ol = 8, bu = 1 << 24, Pa = 16, Oa = 32, _r = 64, Dl = 128, za = 512, Nn = 1024, In = 2048, Ha = 4096, ia = 8192, ya = 16384, ps = 32768, jl = 1 << 25, br = 65536, qo = 1 << 17, rf = 1 << 18, qs = 1 << 19, sf = 1 << 20, Za = 1 << 25, vs = 65536, Wo = 1 << 21, Rs = 1 << 22, zr = 1 << 23, Or = Symbol("$state"), wu = Symbol("legacy props"), of = Symbol(""), yu = Symbol("attributes"), Fl = Symbol("class"), Bl = Symbol("style"), Hl = Symbol("text"), Lo = Symbol("form reset"), _o = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), lf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function xu(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function cf() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function uf(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function df(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ff() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function vf(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function hf() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function gf(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function pf() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function mf() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function _f() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function bf() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const wf = 1, yf = 2, ku = 4, xf = 8, kf = 16, Sf = 1, Mf = 4, Ef = 8, Tf = 16, Af = 1, Rf = 2, Pf = 4, Su = 1, zf = 2, Ln = Symbol("uninitialized"), Of = "http://www.w3.org/1999/xhtml";
function Cf() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Lf() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Nf() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Mu(n) {
  return n === this.v;
}
function If(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function Eu(n) {
  return !If(n, this.v);
}
const Df = [];
function Hi(n, t = !1, a = !1) {
  return No(n, /* @__PURE__ */ new Map(), "", Df, null, a);
}
function No(n, t, a, r, s = null, o = !1) {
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
    if (rl(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var u = 0; u < n.length; u += 1) {
        var c = n[u];
        u in n && (i[u] = No(c, t, a, r, null, o));
      }
      return i;
    }
    if (ci(n) === mu) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = No(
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
      return No(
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
let Vn = null;
function Ns(n) {
  Vn = n;
}
function Dt(n, t = !1, a) {
  Vn = {
    p: Vn,
    i: !1,
    c: null,
    e: null,
    s: n,
    x: null,
    r: (
      /** @type {Effect} */
      Gt
    ),
    l: null
  };
}
function jt(n) {
  var t = (
    /** @type {ComponentContext} */
    Vn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      Gu(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Vn = t.p, n ?? /** @type {T} */
  {};
}
function Tu() {
  return !0;
}
let ss = [];
function Au() {
  var n = ss;
  ss = [], af(n);
}
function ja(n) {
  if (ss.length === 0 && !co) {
    var t = ss;
    queueMicrotask(() => {
      t === ss && Au();
    });
  }
  ss.push(n);
}
function jf() {
  for (; ss.length > 0; )
    Au();
}
function Ru(n) {
  var t = Gt;
  if (t === null)
    return Qt.f |= zr, n;
  if ((t.f & ps) === 0 && (t.f & Ls) === 0)
    throw n;
  Rr(n, t);
}
function Rr(n, t) {
  if (!(t !== null && (t.f & ya) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Dl) !== 0) {
        if ((t.f & ps) === 0)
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
const Ff = -7169;
function Rn(n, t) {
  n.f = n.f & Ff | t;
}
function di(n) {
  (n.f & za) !== 0 || n.deps === null ? Rn(n, Nn) : Rn(n, Ha);
}
function Pu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Un) === 0 || (t.f & vs) === 0 || (t.f ^= vs, Pu(
        /** @type {Derived} */
        t.deps
      ));
}
function zu(n, t, a) {
  (n.f & In) !== 0 ? t.add(n) : (n.f & Ha) !== 0 && a.add(n), Pu(n.deps), Rn(n, Nn);
}
let Eo = !1;
function Bf(n) {
  var t = Eo;
  try {
    return Eo = !1, [n(), Eo];
  } finally {
    Eo = t;
  }
}
function ll(n, t) {
  if (t) {
    const a = document.body;
    n.autofocus = !0, ja(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let qi = !1;
function Hf() {
  qi || (qi = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[Lo]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function qf(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  yo(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function tr(n) {
  var t = Qt, a = Gt;
  Ca(null), er(null);
  try {
    return n();
  } finally {
    Ca(t), er(a);
  }
}
function Ou(n, t, a, r = a) {
  n.addEventListener(t, () => tr(a));
  const s = (
    /** @type {any} */
    n[Lo]
  );
  s ? n[Lo] = () => {
    s(), r(!0);
  } : n[Lo] = () => r(!0), Hf();
}
function Cu(n) {
  let t = 0, a = hs(0), r;
  return () => {
    pi() && (e(a), xo(() => (t === 0 && (r = pn(() => n(() => uo(a)))), t += 1, () => {
      ja(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, uo(a));
      });
    })));
  };
}
var Wf = br | qs;
function Yf(n, t, a, r) {
  new Uf(n, t, a, r);
}
class Uf {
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
  #_ = Cu(() => (this.#d = hs(this.#g), () => {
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
        Gt
      );
      l.b = this, l.f |= Dl, r(o);
    }, this.parent = /** @type {Effect} */
    Gt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Ys(() => {
      this.#v();
    }, Wf);
  }
  #m() {
    try {
      this.#o = Aa(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#b(t);
    ja(s), a && (this.#i = Aa(() => {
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
        Nf();
        return;
      }
      a = !0, r && bf(), this.#i !== null && ds(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Rr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = Aa(() => t(this.#e)), ja(() => {
      var a = this.#s = document.createDocumentFragment(), r = gr();
      a.append(r), this.#o = this.#h(() => Aa(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, ds(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        Kt
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Aa(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        _i(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Aa(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          Kt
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
    zu(t, this.#f, this.#p);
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
    var a = Gt, r = Qt, s = Vn;
    er(this.#r), Ca(this.#r), Ns(this.#r.ctx);
    try {
      return Cr.ensure(), t();
    } catch (o) {
      return Ru(o), null;
    } finally {
      er(a), Ca(r), Ns(s);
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
    this.#c += t, this.#c === 0 && (this.#w(a), this.#a && ds(this.#a, () => {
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
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, ja(() => {
      this.#u = !1, this.#d && Is(this.#d, this.#g);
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
    Kt?.is_fork ? (this.#o && Kt.skip_effect(this.#o), this.#a && Kt.skip_effect(this.#a), this.#i && Kt.skip_effect(this.#i), Kt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (pa(this.#o), this.#o = null), this.#a && (pa(this.#a), this.#a = null), this.#i && (pa(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), a && (this.#i = this.#h(() => {
        try {
          return Aa(() => {
            var i = (
              /** @type {Effect} */
              Gt
            );
            i.b = this, i.f |= Dl, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Rr(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    ja(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Rr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Rr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function Kf(n, t, a, r) {
  const s = vo;
  var o = n.filter((m) => !m.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Gt
  ), u = Gf(), c = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((m) => m.promise)) : null;
  function d(m) {
    if ((i.f & ya) === 0) {
      u();
      try {
        r([...l, ...m]);
      } catch (x) {
        Rr(x, i);
      }
      Yo();
    }
  }
  var _ = Lu();
  if (a.length === 0) {
    c.then(() => d([])).finally(_);
    return;
  }
  function h() {
    Promise.all(a.map((m) => /* @__PURE__ */ Xf(m))).then(d).catch((m) => Rr(m, i)).finally(_);
  }
  c ? c.then(() => {
    u(), h(), Yo();
  }) : h();
}
function Gf() {
  var n = (
    /** @type {Effect} */
    Gt
  ), t = Qt, a = Vn, r = (
    /** @type {Batch} */
    Kt
  );
  return function(o = !0) {
    er(n), Ca(t), Ns(a), o && (n.f & ya) === 0 && (r?.activate(), r?.apply());
  };
}
function Yo(n = !0) {
  er(null), Ca(null), Ns(null), n && Kt?.deactivate();
}
function Lu() {
  var n = (
    /** @type {Effect} */
    Gt
  ), t = n.b, a = (
    /** @type {Batch} */
    Kt
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, n), () => {
    t?.update_pending_count(-1, a), a.decrement(r, n);
  };
}
// @__NO_SIDE_EFFECTS__
function vo(n) {
  var t = Un | In;
  return Gt !== null && (Gt.f |= qs), {
    ctx: Vn,
    deps: null,
    effects: null,
    equals: Mu,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Ln
    ),
    wv: 0,
    parent: Gt,
    ac: null
  };
}
const no = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Xf(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Gt
  );
  r === null && cf();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = hs(
    /** @type {V} */
    Ln
  ), l = !Qt, i = /* @__PURE__ */ new Set();
  return cv(() => {
    var u = (
      /** @type {Effect} */
      Gt
    ), c = _u();
    s = c.promise;
    try {
      Promise.resolve(n()).then(c.resolve, (m) => {
        m !== _o && c.reject(m);
      }).finally(Yo);
    } catch (m) {
      c.reject(m), Yo();
    }
    var d = (
      /** @type {Batch} */
      Kt
    );
    if (l) {
      if ((u.f & ps) !== 0)
        var _ = Lu();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(u)?.reject(no);
      else
        for (const m of i.values())
          m.reject(no);
      i.add(c), d.async_deriveds.set(u, c);
    }
    const h = (m, x = void 0) => {
      _?.(), i.delete(c), x !== no && (d.activate(), x ? (o.f |= zr, Is(o, x)) : ((o.f & zr) !== 0 && (o.f ^= zr), Is(o, m)), d.deactivate());
    };
    c.promise.then(h, (m) => h(null, m || "unknown"));
  }), yo(() => {
    for (const u of i)
      u.reject(no);
  }), new Promise((u) => {
    function c(d) {
      function _() {
        d === s ? u(o) : c(s);
      }
      d.then(_, _);
    }
    c(s);
  });
}
// @__NO_SIDE_EFFECTS__
function W(n) {
  const t = /* @__PURE__ */ vo(n);
  return Qu(t), t;
}
// @__NO_SIDE_EFFECTS__
function bo(n) {
  const t = /* @__PURE__ */ vo(n);
  return t.equals = Eu, t;
}
function Vf(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      pa(
        /** @type {Effect} */
        t[a]
      );
  }
}
function fi(n) {
  var t, a = Gt, r = n.parent;
  if (!wr && r !== null && n.v !== Ln && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (ya | ia)) !== 0)
    return Cf(), n.v;
  er(r);
  try {
    n.f &= ~vs, Vf(n), t = nd(n);
  } finally {
    er(a);
  }
  return t;
}
function Nu(n) {
  var t = fi(n);
  if (!n.equals(t) && (n.wv = ed(), (!Kt?.is_fork || n.deps === null) && (Kt !== null ? (Kt.capture(n, t, !0), ql?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    Rn(n, Nn);
    return;
  }
  wr || (Fa !== null ? (pi() || Kt?.is_fork) && Fa.set(n, t) : di(n));
}
function Jf(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && tr(() => {
        t.ac.abort(_o), t.ac = null;
      }), t.fn !== null && (t.teardown = $t), ho(t, 0), mi(t));
}
function Iu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Ds(t);
}
let gl = null, _s = null, Kt = null, ql = null, Fa = null, Wl = null, co = !1, pl = !1, Es = null, Io = null;
var Wi = 0;
let Zf = 1;
class Cr {
  id = Zf++;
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
    _s === null ? gl = _s = this : (_s.#t = this, this.#n = _s), _s = this;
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
        Rn(s, In), a(s);
      for (s of r.m)
        Rn(s, Ha), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Wi++ > 1e3 && (this.#h(), $f());
    for (const u of this.#c)
      this.#u.delete(u), Rn(u, In), this.schedule(u);
    for (const u of this.#u)
      Rn(u, Ha), this.schedule(u);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = Es = [], r = [], s = Io = [];
    for (const u of t)
      try {
        this.#y(u, a, r);
      } catch (c) {
        throw Fu(u), this.#_() || this.discard(), c;
      }
    if (Kt = null, s.length > 0) {
      var o = Cr.ensure();
      for (const u of s)
        o.schedule(u);
    }
    if (Es = null, Io = null, this.#_()) {
      this.#v(r), this.#v(a);
      for (const [u, c] of this.#f)
        ju(u, c);
      s.length > 0 && /** @type {unknown} */
      Kt.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#v(r), this.#v(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const u of this.#l) u(this);
    this.#l.clear(), ql = this, Yi(r), Yi(a), ql = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Kt
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#h(), this.#s.length > 0)
      if (i !== null) {
        const u = i;
        u.#s.push(...this.#s.filter((c) => !u.#s.includes(c)));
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
    t.f ^= Nn;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Oa | _r)) !== 0, i = l && (o & Nn) !== 0, u = i || (o & ia) !== 0 || this.#f.has(s);
      if (!u && s.fn !== null) {
        l ? s.f ^= Nn : (o & Ls) !== 0 ? a.push(s) : ko(s) && ((o & Pa) !== 0 && this.#u.add(s), Ds(s));
        var c = s.first;
        if (c !== null) {
          s = c;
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
      if (s !== null && !((r.f & Un) !== 0 && (r.f & (In | Ha)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Un) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Rs | Pa) && !this.async_deriveds.has(l) && (this.#u.delete(l), Rn(l, In), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#h(), Kt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var a = 0; a < t.length; a += 1)
      zu(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== Ln && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & zr) === 0 && (this.current.set(t, [a, r]), Fa?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Kt = this;
  }
  deactivate() {
    Kt = null, Fa = null;
  }
  flush() {
    try {
      pl = !0, Kt = this, this.#m();
    } finally {
      Wi = 0, Wl = null, Es = null, Io = null, pl = !1, Kt = null, Fa = null, us.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(no);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let _ = gl; _ !== null; _ = _.#t) {
      var t = _.id < this.id, a = [];
      for (const [h, [m, x]] of this.current) {
        if (_.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            _.current.get(h)[0]
          );
          if (t && m !== r)
            _.current.set(h, [m, x]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, m] of this.async_deriveds) {
          const x = _.async_deriveds.get(h);
          x && m.promise.then(x.resolve).catch(x.reject);
        }
      var s = [..._.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        _.current.get(h)[1]
      );
      if (!(!_.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && _.discard();
        else if (a.length > 0) {
          if (t)
            for (const h of this.#p)
              _.unskip_effect(h, (m) => {
                (m.f & (Pa | Rs)) !== 0 ? _.schedule(m) : _.#v([m]);
              });
          _.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var u of a)
            Du(u, o, l, i);
          i = /* @__PURE__ */ new Map();
          var c = [..._.current].filter(([h, m]) => {
            const x = this.current.get(h);
            return x ? x[0] !== m[0] || x[1] !== m[1] : !0;
          }).map(([h]) => h);
          if (c.length > 0)
            for (const h of this.#g)
              (h.f & (ya | ia | qo)) === 0 && vi(h, c, i) && ((h.f & (Rs | Pa)) !== 0 ? (Rn(h, In), _.schedule(h)) : _.#c.add(h));
          if (_.#s.length > 0 && !_.#d) {
            _.apply();
            for (var d of _.#s)
              _.#y(d, [], []);
            _.#s = [];
          }
          _.deactivate();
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
    this.#d || (this.#d = !0, ja(() => {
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
    return (this.#i ??= _u()).promise;
  }
  static ensure() {
    if (Kt === null) {
      const t = Kt = new Cr();
      !pl && !co && ja(() => {
        t.#e || t.flush();
      });
    }
    return Kt;
  }
  apply() {
    {
      Fa = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Wl = t, t.b?.is_pending && (t.f & (Ls | ol | bu)) !== 0 && (t.f & ps) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Es !== null && a === Gt && (Qt === null || (Qt.f & Un) === 0))
        return;
      if ((r & (_r | Oa)) !== 0) {
        if ((r & Nn) === 0)
          return;
        a.f ^= Nn;
      }
    }
    this.#s.push(a);
  }
  #h() {
    if (this.linked) {
      var t = this.#n, a = this.#t;
      t === null ? gl = a : t.#t = a, a === null ? _s = t : a.#n = t, this.linked = !1;
    }
  }
}
function Qf(n) {
  var t = co;
  co = !0;
  try {
    for (var a; ; ) {
      if (jf(), Kt === null)
        return (
          /** @type {T} */
          a
        );
      Kt.flush();
    }
  } finally {
    co = t;
  }
}
function $f() {
  try {
    hf();
  } catch (n) {
    Rr(n, Wl);
  }
}
let ur = null;
function Yi(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (ya | ia)) === 0 && ko(r) && (ur = /* @__PURE__ */ new Set(), Ds(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Vu(r), ur?.size > 0)) {
        us.clear();
        for (const s of ur) {
          if ((s.f & (ya | ia)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            ur.has(l) && (ur.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const u = o[i];
            (u.f & (ya | ia)) === 0 && Ds(u);
          }
        }
        ur.clear();
      }
    }
    ur = null;
  }
}
function Du(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Un) !== 0 ? Du(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (Rs | Pa)) !== 0 && (o & In) === 0 && vi(s, t, r) && (Rn(s, In), hi(
        /** @type {Effect} */
        s
      ));
    }
}
function vi(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Ho.call(t, s))
        return !0;
      if ((s.f & Un) !== 0 && vi(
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
function hi(n) {
  Kt.schedule(n);
}
function ju(n, t) {
  if (!((n.f & Oa) !== 0 && (n.f & Nn) !== 0)) {
    (n.f & In) !== 0 ? t.d.push(n) : (n.f & Ha) !== 0 && t.m.push(n), Rn(n, Nn);
    for (var a = n.first; a !== null; )
      ju(a, t), a = a.next;
  }
}
function Fu(n) {
  Rn(n, Nn);
  for (var t = n.first; t !== null; )
    Fu(t), t = t.next;
}
let Uo = /* @__PURE__ */ new Set();
const us = /* @__PURE__ */ new Map();
let Bu = !1;
function hs(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: Mu,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function V(n, t) {
  const a = hs(n);
  return Qu(a), a;
}
// @__NO_SIDE_EFFECTS__
function ev(n, t = !1, a = !0) {
  const r = hs(n);
  return t || (r.equals = Eu), r;
}
function g(n, t, a = !1) {
  Qt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ba || (Qt.f & qo) !== 0) && Tu() && (Qt.f & (Un | Pa | Rs | qo)) !== 0 && ($a === null || !$a.has(n)) && _f();
  let r = a ? Yt(t) : t;
  return Is(n, r, Io);
}
function Is(n, t, a = null) {
  if (!n.equals(t)) {
    us.set(n, wr ? t : n.v);
    var r = Cr.ensure();
    if (r.capture(n, t), (n.f & Un) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & In) !== 0 && fi(s), Fa === null && di(s);
    }
    n.wv = ed(), Hu(n, In, a), Gt !== null && (Gt.f & Nn) !== 0 && (Gt.f & (Oa | _r)) === 0 && (Ea === null ? fv([n]) : Ea.push(n)), !r.is_fork && Uo.size > 0 && !Bu && tv();
  }
  return t;
}
function tv() {
  Bu = !1;
  for (const n of Uo) {
    (n.f & Nn) !== 0 && Rn(n, Ha);
    let t;
    try {
      t = ko(n);
    } catch {
      t = !0;
    }
    t && Ds(n);
  }
  Uo.clear();
}
function gi(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return g(n, a), r;
}
function uo(n) {
  g(n, n.v + 1);
}
function Hu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, u = (i & In) === 0;
      if (u && Rn(l, t), (i & qo) !== 0)
        Uo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Un) !== 0) {
        var c = (
          /** @type {Derived} */
          l
        );
        Fa?.delete(c), (i & vs) === 0 && (i & za && (Gt === null || (Gt.f & Wo) === 0) && (l.f |= vs), Hu(c, Ha, a));
      } else if (u) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Pa) !== 0 && ur !== null && ur.add(d), a !== null ? a.push(d) : hi(d);
      }
    }
}
function Yt(n) {
  if (typeof n != "object" || n === null || Or in n)
    return n;
  const t = ci(n);
  if (t !== mu && t !== nf)
    return n;
  var a = /* @__PURE__ */ new Map(), r = rl(n), s = /* @__PURE__ */ V(0), o = fs, l = (i) => {
    if (fs === o)
      return i();
    var u = Qt, c = fs;
    Ca(null), Gi(o);
    var d = i();
    return Ca(u), Gi(c), d;
  };
  return r && a.set("length", /* @__PURE__ */ V(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, u, c) {
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && pf();
        var d = a.get(u);
        return d === void 0 ? l(() => {
          var _ = /* @__PURE__ */ V(c.value);
          return a.set(u, _), _;
        }) : g(d, c.value, !0), !0;
      },
      deleteProperty(i, u) {
        var c = a.get(u);
        if (c === void 0) {
          if (u in i) {
            const d = l(() => /* @__PURE__ */ V(Ln));
            a.set(u, d), uo(s);
          }
        } else
          g(c, Ln), uo(s);
        return !0;
      },
      get(i, u, c) {
        if (u === Or)
          return n;
        var d = a.get(u), _ = u in i;
        if (d === void 0 && (!_ || Pr(i, u)?.writable) && (d = l(() => {
          var m = Yt(_ ? i[u] : Ln), x = /* @__PURE__ */ V(m);
          return x;
        }), a.set(u, d)), d !== void 0) {
          var h = e(d);
          return h === Ln ? void 0 : h;
        }
        return Reflect.get(i, u, c);
      },
      getOwnPropertyDescriptor(i, u) {
        var c = Reflect.getOwnPropertyDescriptor(i, u);
        if (c && "value" in c) {
          var d = a.get(u);
          d && (c.value = e(d));
        } else if (c === void 0) {
          var _ = a.get(u), h = _?.v;
          if (_ !== void 0 && h !== Ln)
            return {
              enumerable: !0,
              configurable: !0,
              value: h,
              writable: !0
            };
        }
        return c;
      },
      has(i, u) {
        if (u === Or)
          return !0;
        var c = a.get(u), d = c !== void 0 && c.v !== Ln || Reflect.has(i, u);
        if (c !== void 0 || Gt !== null && (!d || Pr(i, u)?.writable)) {
          c === void 0 && (c = l(() => {
            var h = d ? Yt(i[u]) : Ln, m = /* @__PURE__ */ V(h);
            return m;
          }), a.set(u, c));
          var _ = e(c);
          if (_ === Ln)
            return !1;
        }
        return d;
      },
      set(i, u, c, d) {
        var _ = a.get(u), h = u in i;
        if (r && u === "length")
          for (var m = c; m < /** @type {Source<number>} */
          _.v; m += 1) {
            var x = a.get(m + "");
            x !== void 0 ? g(x, Ln) : m in i && (x = l(() => /* @__PURE__ */ V(Ln)), a.set(m + "", x));
          }
        if (_ === void 0)
          (!h || Pr(i, u)?.writable) && (_ = l(() => /* @__PURE__ */ V(void 0)), g(_, Yt(c)), a.set(u, _));
        else {
          h = _.v !== Ln;
          var w = l(() => Yt(c));
          g(_, w);
        }
        var p = Reflect.getOwnPropertyDescriptor(i, u);
        if (p?.set && p.set.call(d, c), !h) {
          if (r && typeof u == "string") {
            var k = (
              /** @type {Source<number>} */
              a.get("length")
            ), M = Number(u);
            Number.isInteger(M) && M >= k.v && g(k, M + 1);
          }
          uo(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var u = Reflect.ownKeys(i).filter((_) => {
          var h = a.get(_);
          return h === void 0 || h.v !== Ln;
        });
        for (var [c, d] of a)
          d.v !== Ln && !(c in i) && u.push(c);
        return u;
      },
      setPrototypeOf() {
        mf();
      }
    }
  );
}
function Ui(n) {
  try {
    if (n !== null && typeof n == "object" && Or in n)
      return n[Or];
  } catch {
  }
  return n;
}
function nv(n, t) {
  return Object.is(Ui(n), Ui(t));
}
var mn, qu, Wu, Yu, Uu;
function av() {
  if (mn === void 0) {
    mn = window, qu = document, Wu = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    Yu = Pr(t, "firstChild").get, Uu = Pr(t, "nextSibling").get, Bi(n) && (n[Fl] = void 0, n[yu] = null, n[Bl] = void 0, n.__e = void 0), Bi(a) && (a[Hl] = void 0);
  }
}
function gr(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function dr(n) {
  return (
    /** @type {TemplateNode | null} */
    Yu.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function wo(n) {
  return (
    /** @type {TemplateNode | null} */
    Uu.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ dr(n);
}
function Xe(n, t = !1) {
  {
    var a = /* @__PURE__ */ dr(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ wo(a) : a;
  }
}
function v(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ wo(r);
  return r;
}
function rv(n) {
  n.textContent = "";
}
function Ku() {
  return !1;
}
function sv(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function ov(n) {
  Gt === null && (Qt === null && vf(), ff()), wr && df();
}
function lv(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function yr(n, t) {
  var a = Gt;
  a !== null && (a.f & ia) !== 0 && (n |= ia);
  var r = {
    ctx: Vn,
    deps: null,
    nodes: null,
    f: n | In | za,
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
  Kt?.register_created_effect(r);
  var s = r;
  if ((n & Ls) !== 0)
    Es !== null ? Es.push(r) : Cr.ensure().schedule(r);
  else if (t !== null) {
    try {
      Ds(r);
    } catch (l) {
      throw pa(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & qs) === 0 && (s = s.first, (n & Pa) !== 0 && (n & br) !== 0 && s !== null && (s.f |= br));
  }
  if (s !== null && (s.parent = a, a !== null && lv(s, a), Qt !== null && (Qt.f & Un) !== 0 && (n & _r) === 0)) {
    var o = (
      /** @type {Derived} */
      Qt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function pi() {
  return Qt !== null && !Ba;
}
function yo(n) {
  const t = yr(ol, null);
  return Rn(t, Nn), t.teardown = n, t;
}
function zt(n) {
  ov();
  var t = (
    /** @type {Effect} */
    Gt.f
  ), a = !Qt && (t & Oa) !== 0 && Vn !== null && !Vn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Vn
    );
    (r.e ??= []).push(n);
  } else
    return Gu(n);
}
function Gu(n) {
  return yr(Ls | sf, n);
}
function iv(n) {
  Cr.ensure();
  const t = yr(_r | qs, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? ds(t, () => {
      pa(t), r(void 0);
    }) : (pa(t), r(void 0));
  });
}
function Ws(n) {
  return yr(Ls, n);
}
function cv(n) {
  return yr(Rs | qs, n);
}
function xo(n, t = 0) {
  return yr(ol | t, n);
}
function N(n, t = [], a = [], r = []) {
  Kf(r, t, a, (s) => {
    yr(ol, () => {
      n(...s.map(e));
    });
  });
}
function Ys(n, t = 0) {
  var a = yr(Pa | t, n);
  return a;
}
function Aa(n) {
  return yr(Oa | qs, n);
}
function Xu(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = wr, r = Qt;
    Ki(!0), Ca(null);
    try {
      t.call(null);
    } finally {
      Ki(a), Ca(r);
    }
  }
}
function mi(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && tr(() => {
      s.abort(_o);
    });
    var r = a.next;
    (a.f & _r) !== 0 ? a.parent = null : pa(a, t), a = r;
  }
}
function uv(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & Oa) === 0 && pa(t), t = a;
  }
}
function pa(n, t = !0) {
  var a = !1;
  (t || (n.f & rf) !== 0) && n.nodes !== null && n.nodes.end !== null && (dv(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= jl, mi(n, t && !a), ho(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Xu(n), n.f ^= jl, n.f |= ya;
  var s = n.parent;
  s !== null && s.first !== null && Vu(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function dv(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ wo(n);
    n.remove(), n = a;
  }
}
function Vu(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function ds(n, t, a = !0) {
  var r = [];
  Ju(n, r, !0);
  var s = () => {
    a && pa(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function Ju(n, t, a) {
  if ((n.f & ia) === 0) {
    n.f ^= ia;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & _r) === 0) {
        var l = (s.f & br) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Oa) !== 0 && (n.f & Pa) !== 0;
        Ju(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function Ko(n) {
  Zu(n, !0);
}
function Zu(n, t) {
  if ((n.f & ia) !== 0) {
    n.f ^= ia, (n.f & Nn) === 0 && (Rn(n, In), Cr.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & br) !== 0 || (a.f & Oa) !== 0;
      Zu(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function _i(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ wo(a);
      t.append(a), a = s;
    }
}
let Do = !1, wr = !1;
function Ki(n) {
  wr = n;
}
let Qt = null, Ba = !1;
function Ca(n) {
  Qt = n;
}
let Gt = null;
function er(n) {
  Gt = n;
}
let $a = null;
function Qu(n) {
  Qt !== null && ($a ??= /* @__PURE__ */ new Set()).add(n);
}
let ga = null, wa = 0, Ea = null;
function fv(n) {
  Ea = n;
}
let $u = 1, os = 0, fs = os;
function Gi(n) {
  fs = n;
}
function ed() {
  return ++$u;
}
function ko(n) {
  var t = n.f;
  if ((t & In) !== 0)
    return !0;
  if (t & Un && (n.f &= ~vs), (t & Ha) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (ko(
        /** @type {Derived} */
        o
      ) && Nu(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & za) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Fa === null && Rn(n, Nn);
  }
  return !1;
}
function td(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !($a !== null && $a.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Un) !== 0 ? td(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? Rn(o, In) : (o.f & Nn) !== 0 && Rn(o, Ha), hi(
        /** @type {Effect} */
        o
      ));
    }
}
function nd(n) {
  var t = ga, a = wa, r = Ea, s = Qt, o = $a, l = Vn, i = Ba, u = fs, c = n.f;
  ga = /** @type {null | Value[]} */
  null, wa = 0, Ea = null, Qt = (c & (Oa | _r)) === 0 ? n : null, $a = null, Ns(n.ctx), Ba = !1, fs = ++os, n.ac !== null && (tr(() => {
    n.ac.abort(_o);
  }), n.ac = null);
  try {
    n.f |= Wo;
    var d = (
      /** @type {Function} */
      n.fn
    ), _ = d();
    n.f |= ps;
    var h = n.deps, m = Kt?.is_fork;
    if (ga !== null) {
      var x;
      if (m || ho(n, wa), h !== null && wa > 0)
        for (h.length = wa + ga.length, x = 0; x < ga.length; x++)
          h[wa + x] = ga[x];
      else
        n.deps = h = ga;
      if (pi() && (n.f & za) !== 0)
        for (x = wa; x < h.length; x++)
          (h[x].reactions ??= []).push(n);
    } else !m && h !== null && wa < h.length && (ho(n, wa), h.length = wa);
    if (Tu() && Ea !== null && !Ba && h !== null && (n.f & (Un | Ha | In)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      Ea.length; x++)
        td(
          Ea[x],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (os++, s.deps !== null)
        for (let w = 0; w < a; w += 1)
          s.deps[w].rv = os;
      if (t !== null)
        for (const w of t)
          w.rv = os;
      Ea !== null && (r === null ? r = Ea : r.push(.../** @type {Source[]} */
      Ea));
    }
    return (n.f & zr) !== 0 && (n.f ^= zr), _;
  } catch (w) {
    return Ru(w);
  } finally {
    n.f ^= Wo, ga = t, wa = a, Ea = r, Qt = s, $a = o, Ns(l), Ba = i, fs = u;
  }
}
function vv(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = $d.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Un) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ga === null || !Ho.call(ga, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & za) !== 0 && (o.f ^= za, o.f &= ~vs), o.v !== Ln && di(o), o.ac !== null && tr(() => {
      o.ac.abort(_o), o.ac = null, Rn(o, In);
    }), Jf(o), ho(o, 0);
  }
}
function ho(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      vv(n, a[r]);
}
function Ds(n) {
  var t = n.f;
  if ((t & ya) === 0) {
    Rn(n, Nn);
    var a = Gt, r = Do;
    Gt = n, Do = (t & (Oa | _r)) === 0;
    try {
      (t & (Pa | bu)) !== 0 ? uv(n) : mi(n), Xu(n);
      var s = nd(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = $u;
      var o;
    } finally {
      Do = r, Gt = a;
    }
  }
}
async function Lr() {
  await Promise.resolve(), Qf();
}
function e(n) {
  var t = n.f, a = (t & Un) !== 0;
  if (Qt !== null && !Ba) {
    var r = Gt !== null && (Gt.f & ya) !== 0;
    if (!r && ($a === null || !$a.has(n))) {
      var s = Qt.deps;
      if ((Qt.f & Wo) !== 0)
        n.rv < os && (n.rv = os, ga === null && s !== null && s[wa] === n ? wa++ : ga === null ? ga = [n] : ga.push(n));
      else {
        Qt.deps ??= [], Ho.call(Qt.deps, n) || Qt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Qt] : Ho.call(o, Qt) || o.push(Qt);
      }
    }
  }
  if (wr && us.has(n))
    return us.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (wr) {
      var i = l.v;
      return ((l.f & Nn) === 0 && l.reactions !== null || rd(l)) && (i = fi(l)), us.set(l, i), i;
    }
    var u = (l.f & za) === 0 && !Ba && Qt !== null && (Do || (Qt.f & za) !== 0), c = (l.f & ps) === 0;
    ko(l) && (u && (l.f |= za), Nu(l)), u && !c && (Iu(l), ad(l));
  }
  if (Fa?.has(n))
    return Fa.get(n);
  if ((n.f & zr) !== 0)
    throw n.v;
  return n.v;
}
function ad(n) {
  if (n.f |= za, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Un) !== 0 && (t.f & za) === 0 && (Iu(
        /** @type {Derived} */
        t
      ), ad(
        /** @type {Derived} */
        t
      ));
}
function rd(n) {
  if (n.v === Ln) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (us.has(t) || (t.f & Un) !== 0 && rd(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function pn(n) {
  var t = Ba;
  try {
    return Ba = !0, n();
  } finally {
    Ba = t;
  }
}
const hv = ["touchstart", "touchmove"];
function gv(n) {
  return hv.includes(n);
}
const ao = Symbol("events"), sd = /* @__PURE__ */ new Set(), Yl = /* @__PURE__ */ new Set();
function od(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Ul.call(t, o), !o.cancelBubble)
      return tr(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? ja(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function pv(n, t, a, r = {}) {
  var s = od(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Ot(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = od(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && yo(() => {
    t.removeEventListener(n, l, o);
  });
}
function X(n, t, a) {
  (t[ao] ??= {})[n] = a;
}
function qt(n) {
  for (var t = 0; t < n.length; t++)
    sd.add(n[t]);
  for (var a of Yl)
    a(n);
}
let Xi = null;
function Ul(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  Xi = n;
  var l = 0, i = Xi === n && n[ao];
  if (i) {
    var u = s.indexOf(i);
    if (u !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[ao] = t;
      return;
    }
    var c = s.indexOf(t);
    if (c === -1)
      return;
    u <= c && (l = u);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    ef(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Qt, _ = Gt;
    Ca(null), er(null);
    try {
      for (var h, m = []; o !== null && o !== t; ) {
        try {
          var x = o[ao]?.[r];
          x != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && x.call(o, n);
        } catch (w) {
          h ? m.push(w) : h = w;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let w of m)
          queueMicrotask(() => {
            throw w;
          });
        throw h;
      }
    } finally {
      n[ao] = t, delete n.currentTarget, Ca(d), er(_);
    }
  }
}
const mv = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function _v(n) {
  return (
    /** @type {string} */
    mv?.createHTML(n) ?? n
  );
}
function ld(n) {
  var t = sv("template");
  return t.innerHTML = _v(n.replaceAll("<!>", "<!---->")), t.content;
}
function js(n, t) {
  var a = (
    /** @type {Effect} */
    Gt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function S(n, t) {
  var a = (t & Su) !== 0, r = (t & zf) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = ld(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ dr(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Wu ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ dr(l)
      ), u = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      js(i, u);
    } else
      js(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function bv(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & Su) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        ld(o)
      ), u = (
        /** @type {Element} */
        /* @__PURE__ */ dr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ dr(u); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ dr(u)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ dr(u);
    }
    var c = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ dr(c)
      ), _ = (
        /** @type {TemplateNode} */
        c.lastChild
      );
      js(d, _);
    } else
      js(c, c);
    return c;
  };
}
// @__NO_SIDE_EFFECTS__
function Jn(n, t) {
  return /* @__PURE__ */ bv(n, t, "svg");
}
function fn(n = "") {
  {
    var t = gr(n + "");
    return js(t, t), t;
  }
}
function ea() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = gr();
  return n.append(t, a), js(t, a), n;
}
function b(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let Kl = !0;
function L(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[Hl] ??= n.nodeValue) && (n[Hl] = a, n.nodeValue = `${a}`);
}
function wv(n, t) {
  return yv(n, t);
}
const To = /* @__PURE__ */ new Map();
function yv(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  av();
  var u = void 0, c = iv(() => {
    var d = a ?? t.appendChild(gr());
    Yf(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (m) => {
        Dt({});
        var x = (
          /** @type {ComponentContext} */
          Vn
        );
        o && (x.c = o), s && (r.$$events = s), Kl = l, u = n(m, r) || {}, Kl = !0, jt();
      },
      i
    );
    var _ = /* @__PURE__ */ new Set(), h = (m) => {
      for (var x = 0; x < m.length; x++) {
        var w = m[x];
        if (!_.has(w)) {
          _.add(w);
          var p = gv(w);
          for (const R of [t, document]) {
            var k = To.get(R);
            k === void 0 && (k = /* @__PURE__ */ new Map(), To.set(R, k));
            var M = k.get(w);
            M === void 0 ? (R.addEventListener(w, Ul, { passive: p }), k.set(w, 1)) : k.set(w, M + 1);
          }
        }
      }
    };
    return h(sl(sd)), Yl.add(h), () => {
      for (var m of _)
        for (const p of [t, document]) {
          var x = (
            /** @type {Map<string, number>} */
            To.get(p)
          ), w = (
            /** @type {number} */
            x.get(m)
          );
          --w == 0 ? (p.removeEventListener(m, Ul), x.delete(m), x.size === 0 && To.delete(p)) : x.set(m, w);
        }
      Yl.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return xv.set(u, c), u;
}
let xv = /* @__PURE__ */ new WeakMap();
class il {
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
        Ko(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Ko(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (pa(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var c = document.createDocumentFragment();
            _i(l, c), c.append(gr()), this.#t.set(o, { effect: l, fragment: c });
          } else
            pa(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), ds(l, i, !1)) : i();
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
      a.includes(r) || (pa(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, a) {
    var r = (
      /** @type {Batch} */
      Kt
    ), s = Ku();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = gr();
        o.append(l), this.#t.set(t, {
          effect: Aa(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Aa(() => a(this.anchor))
        );
    if (this.#e.set(r, t), s) {
      for (const [i, u] of this.#n)
        i === t ? r.unskip_effect(u) : r.skip_effect(u);
      for (const [i, u] of this.#t)
        i === t ? r.unskip_effect(u.effect) : r.skip_effect(u.effect);
      r.oncommit(this.#o), r.ondiscard(this.#a);
    } else
      this.#o(r);
  }
}
function G(n, t, a = !1) {
  var r = new il(n), s = a ? br : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Ys(() => {
    var l = !1;
    t((i, u = 0) => {
      l = !0, o(u, i);
    }), l || o(-1, null);
  }, s);
}
const kv = Symbol("NaN");
function go(n, t, a) {
  var r = new il(n);
  Ys(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    kv), r.ensure(s, a);
  });
}
function Da(n, t) {
  return t;
}
function Sv(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let _ = t[i];
    ds(
      _,
      () => {
        if (o) {
          if (o.pending.delete(_), o.done.add(_), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            Gl(n, sl(o.done)), h.delete(o), h.size === 0 && (n.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var u = r.length === 0 && a !== null;
    if (u) {
      var c = (
        /** @type {Element} */
        a
      ), d = (
        /** @type {Element} */
        c.parentNode
      );
      rv(d), d.append(c), n.items.clear();
    }
    Gl(n, t, !u);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Gl(n, t, a = !0) {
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
      o.f |= Za;
      const l = document.createDocumentFragment();
      _i(o, l);
    } else
      pa(t[s], a);
  }
}
var Vi;
function St(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), u = (t & ku) !== 0;
  if (u) {
    var c = (
      /** @type {Element} */
      n
    );
    l = c.appendChild(gr());
  }
  var d = null, _ = /* @__PURE__ */ bo(() => {
    var R = a();
    return (
      /** @type {V[]} */
      rl(R) ? R : R == null ? [] : sl(R)
    );
  }), h, m = /* @__PURE__ */ new Map(), x = !0;
  function w(R) {
    (M.effect.f & ya) === 0 && (M.pending.delete(R), M.fallback = d, Mv(M, h, l, t, r), d !== null && (h.length === 0 ? (d.f & Za) === 0 ? Ko(d) : (d.f ^= Za, ro(d, null, l)) : ds(d, () => {
      d = null;
    })));
  }
  function p(R) {
    M.pending.delete(R);
  }
  var k = Ys(() => {
    h = /** @type {V[]} */
    e(_);
    for (var R = h.length, O = /* @__PURE__ */ new Set(), D = (
      /** @type {Batch} */
      Kt
    ), T = Ku(), z = 0; z < R; z += 1) {
      var F = h[z], j = r(F, z), E = x ? null : i.get(j);
      E ? (E.v && Is(E.v, F), E.i && Is(E.i, z), T && D.unskip_effect(E.e)) : (E = Ev(
        i,
        x ? l : Vi ??= gr(),
        F,
        j,
        z,
        s,
        t,
        a
      ), x || (E.e.f |= Za), i.set(j, E)), O.add(j);
    }
    if (R === 0 && o && !d && (x ? d = Aa(() => o(l)) : (d = Aa(() => o(Vi ??= gr())), d.f |= Za)), R > O.size && uf(), !x)
      if (m.set(D, O), T) {
        for (const [C, I] of i)
          O.has(C) || D.skip_effect(I.e);
        D.oncommit(w), D.ondiscard(p);
      } else
        w(D);
    e(_);
  }), M = { effect: k, items: i, pending: m, outrogroups: null, fallback: d };
  x = !1;
}
function $s(n) {
  for (; n !== null && (n.f & Oa) === 0; )
    n = n.next;
  return n;
}
function Mv(n, t, a, r, s) {
  var o = (r & xf) !== 0, l = t.length, i = n.items, u = $s(n.effect.first), c, d = null, _, h = [], m = [], x, w, p, k;
  if (o)
    for (k = 0; k < l; k += 1)
      x = t[k], w = s(x, k), p = /** @type {EachItem} */
      i.get(w).e, (p.f & Za) === 0 && (p.nodes?.a?.measure(), (_ ??= /* @__PURE__ */ new Set()).add(p));
  for (k = 0; k < l; k += 1) {
    if (x = t[k], w = s(x, k), p = /** @type {EachItem} */
    i.get(w).e, n.outrogroups !== null)
      for (const E of n.outrogroups)
        E.pending.delete(p), E.done.delete(p);
    if ((p.f & ia) !== 0 && (Ko(p), o && (p.nodes?.a?.unfix(), (_ ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & Za) !== 0)
      if (p.f ^= Za, p === u)
        ro(p, null, a);
      else {
        var M = d ? d.next : u;
        p === n.effect.last && (n.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Er(n, d, p), Er(n, p, M), ro(p, M, a), d = p, h = [], m = [], u = $s(d.next);
        continue;
      }
    if (p !== u) {
      if (c !== void 0 && c.has(p)) {
        if (h.length < m.length) {
          var R = m[0], O;
          d = R.prev;
          var D = h[0], T = h[h.length - 1];
          for (O = 0; O < h.length; O += 1)
            ro(h[O], R, a);
          for (O = 0; O < m.length; O += 1)
            c.delete(m[O]);
          Er(n, D.prev, T.next), Er(n, d, D), Er(n, T, R), u = R, d = T, k -= 1, h = [], m = [];
        } else
          c.delete(p), ro(p, u, a), Er(n, p.prev, p.next), Er(n, p, d === null ? n.effect.first : d.next), Er(n, d, p), d = p;
        continue;
      }
      for (h = [], m = []; u !== null && u !== p; )
        (c ??= /* @__PURE__ */ new Set()).add(u), m.push(u), u = $s(u.next);
      if (u === null)
        continue;
    }
    (p.f & Za) === 0 && h.push(p), d = p, u = $s(p.next);
  }
  if (n.outrogroups !== null) {
    for (const E of n.outrogroups)
      E.pending.size === 0 && (Gl(n, sl(E.done)), n.outrogroups?.delete(E));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (u !== null || c !== void 0) {
    var z = [];
    if (c !== void 0)
      for (p of c)
        (p.f & ia) === 0 && z.push(p);
    for (; u !== null; )
      (u.f & ia) === 0 && u !== n.fallback && z.push(u), u = $s(u.next);
    var F = z.length;
    if (F > 0) {
      var j = (r & ku) !== 0 && l === 0 ? a : null;
      if (o) {
        for (k = 0; k < F; k += 1)
          z[k].nodes?.a?.measure();
        for (k = 0; k < F; k += 1)
          z[k].nodes?.a?.fix();
      }
      Sv(n, z, j);
    }
  }
  o && ja(() => {
    if (_ !== void 0)
      for (p of _)
        p.nodes?.a?.apply();
  });
}
function Ev(n, t, a, r, s, o, l, i) {
  var u = (l & wf) !== 0 ? (l & kf) === 0 ? /* @__PURE__ */ ev(a, !1, !1) : hs(a) : null, c = (l & yf) !== 0 ? hs(s) : null;
  return {
    v: u,
    i: c,
    e: Aa(() => (o(t, u ?? a, c ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function ro(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & Za) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ wo(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Er(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function So(n, t, ...a) {
  var r = new il(n);
  Ys(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, br);
}
function Tv(n, t, a) {
  var r = new il(n);
  Ys(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, br);
}
const Av = () => performance.now(), fr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Av(),
  tasks: /* @__PURE__ */ new Set()
};
function id() {
  const n = fr.now();
  fr.tasks.forEach((t) => {
    t.c(n) || (fr.tasks.delete(t), t.f());
  }), fr.tasks.size !== 0 && fr.tick(id);
}
function Rv(n) {
  let t;
  return fr.tasks.size === 0 && fr.tick(id), {
    promise: new Promise((a) => {
      fr.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      fr.tasks.delete(t);
    }
  };
}
function Ao(n, t) {
  tr(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function Pv(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Ji(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = Pv(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const zv = (n) => n;
function Ov(n, t, a) {
  var r = (
    /** @type {Effect} */
    Gt
  ), s = (
    /** @type {EffectNodes} */
    r.nodes
  ), o, l, i, u = null;
  s.a ??= {
    element: n,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const c = t()(this.element, { from: o, to: l }, a?.());
        i = Go(
          this.element,
          c,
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
        var { position: c, width: d, height: _ } = getComputedStyle(n);
        if (c !== "absolute" && c !== "fixed") {
          var h = (
            /** @type {HTMLElement | SVGElement} */
            n.style
          );
          u = {
            position: h.position,
            width: h.width,
            height: h.height,
            transform: h.transform
          }, h.position = "absolute", h.width = d, h.height = _;
          var m = n.getBoundingClientRect();
          if (o.left !== m.left || o.top !== m.top) {
            var x = `translate(${o.left - m.left}px, ${o.top - m.top}px)`;
            h.transform = h.transform ? `${h.transform} ${x}` : x;
          }
        }
      }
    },
    unfix() {
      if (u) {
        var c = (
          /** @type {HTMLElement | SVGElement} */
          n.style
        );
        c.position = u.position, c.width = u.width, c.height = u.height, c.transform = u.transform;
      }
    }
  }, s.a.element = n;
}
function xa(n, t, a, r) {
  var s = (n & Af) !== 0, o = (n & Rf) !== 0, l = s && o, i = (n & Pf) !== 0, u = l ? "both" : s ? "in" : "out", c, d = t.inert, _ = t.style.overflow, h, m;
  function x() {
    return tr(() => c ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: u
    }));
  }
  var w = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        m?.abort(), m?.reset?.();
        return;
      }
      o || h?.abort(), h = Go(
        t,
        x(),
        m,
        1,
        () => {
          Ao(t, "introstart");
        },
        () => {
          Ao(t, "introend"), h?.abort(), h = c = void 0, t.style.overflow = _;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), c = void 0;
        return;
      }
      t.inert = !0, m = Go(
        t,
        x(),
        h,
        0,
        () => {
          Ao(t, "outrostart");
        },
        () => {
          Ao(t, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      h?.abort(), m?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Gt
  );
  if ((p.nodes.t ??= []).push(w), s && Kl) {
    var k = i;
    if (!k) {
      for (var M = (
        /** @type {Effect | null} */
        p.parent
      ); M && (M.f & br) !== 0; )
        for (; (M = M.parent) && (M.f & Pa) === 0; )
          ;
      k = !M || (M.f & ps) !== 0;
    }
    k && Ws(() => {
      pn(() => w.in());
    });
  }
}
function Go(n, t, a, r, s, o) {
  var l = r === 1;
  if (Ms(t)) {
    var i, u = !1;
    return ja(() => {
      if (!u) {
        var k = t({ direction: l ? "in" : "out" });
        i = Go(n, k, a, r, s, o);
      }
    }), {
      abort: () => {
        u = !0, i?.abort();
      },
      deactivate: () => i.deactivate(),
      reset: () => i.reset(),
      t: () => i.t()
    };
  }
  if (a?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: $t,
      deactivate: $t,
      reset: $t,
      t: () => r
    };
  const { delay: c = 0, css: d, tick: _, easing: h = zv } = t;
  var m = [];
  if (l && a === void 0 && (_ && _(0, 1), d)) {
    var x = Ji(d(0, 1));
    m.push(x, x);
  }
  var w = () => 1 - r, p = n.animate(m, { duration: c, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var k = a?.t() ?? 1 - r;
    a?.abort();
    var M = r - k, R = (
      /** @type {number} */
      t.duration * Math.abs(M)
    ), O = [];
    if (R > 0) {
      var D = !1;
      if (d)
        for (var T = Math.ceil(R / 16.666666666666668), z = 0; z <= T; z += 1) {
          var F = k + M * h(z / T), j = Ji(d(F, 1 - F));
          O.push(j), D ||= j.overflow === "hidden";
        }
      D && (n.style.overflow = "hidden"), w = () => {
        var E = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return k + M * h(E / R);
      }, _ && Rv(() => {
        if (p.playState !== "running") return !1;
        var E = w();
        return _(E, 1 - E), !0;
      });
    }
    p = n.animate(O, { duration: R, fill: "forwards" }), p.onfinish = () => {
      w = () => r, _?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = $t);
    },
    deactivate: () => {
      o = $t;
    },
    reset: () => {
      r === 0 && _?.(1, 0);
    },
    t: () => w()
  };
}
function Pn(n, t, a) {
  Ws(() => {
    var r = pn(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function cd(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = cd(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function Cv() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = cd(n)) && (r && (r += " "), r += t);
  return r;
}
function cl(n) {
  return typeof n == "object" ? Cv(n) : n ?? "";
}
const Zi = [...` 	
\r\f \v\uFEFF`];
function Lv(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Zi.includes(r[l - 1])) && (i === r.length || Zi.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function Qi(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function Nv(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += Qi(r)), s && (a += Qi(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ue(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Fl]
  );
  if (l !== a || l === void 0) {
    var i = Lv(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Fl] = a;
  } else if (o && s !== o)
    for (var u in o) {
      var c = !!o[u];
      (s == null || c !== !!s[u]) && n.classList.toggle(u, c);
    }
  return o;
}
function ml(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Vt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[Bl]
  );
  if (s !== t) {
    var o = Nv(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Bl] = t;
  } else r && (Array.isArray(r) ? (ml(n, a?.[0], r[0]), ml(n, a?.[1], r[1], "important")) : ml(n, a, r));
  return r;
}
function so(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!rl(t))
      return Lf();
    for (var r of n.options)
      r.selected = t.includes($i(r));
    return;
  }
  for (r of n.options) {
    var s = $i(r);
    if (nv(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function Ro(n) {
  var t = new MutationObserver(() => {
    "__value" in n && so(n, n.__value);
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
  }), yo(() => {
    t.disconnect();
  });
}
function $i(n) {
  return "__value" in n ? n.__value : n.value;
}
const Iv = Symbol("is custom element"), Dv = Symbol("is html"), jv = lf ? "progress" : "PROGRESS";
function vr(n, t) {
  var a = bi(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== jv) || (n.value = t ?? "");
}
function Fv(n, t) {
  var a = bi(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ge(n, t, a, r) {
  var s = bi(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[of] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && Bv(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function bi(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[yu] ??= {
      [Iv]: n.nodeName.includes("-"),
      [Dv]: n.namespaceURI === Of
    }
  );
}
var ec = /* @__PURE__ */ new Map();
function Bv(n) {
  var t = n.getAttribute("is") || n.nodeName, a = ec.get(t);
  if (a) return a;
  ec.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = tf(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = ci(s);
  }
  return a;
}
function gs(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Ou(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = _l(n) ? bl(o) : o, a(o), Kt !== null && r.add(Kt), await Lr(), o !== (o = t())) {
      var l = n.selectionStart, i = n.selectionEnd, u = n.value.length;
      if (n.value = o ?? "", i !== null) {
        var c = n.value.length;
        l === i && i === u && c > u ? (n.selectionStart = c, n.selectionEnd = c) : (n.selectionStart = l, n.selectionEnd = Math.min(i, c));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  pn(t) == null && n.value && (a(_l(n) ? bl(n.value) : n.value), Kt !== null && r.add(Kt)), xo(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Kt
      );
      if (r.has(o))
        return;
    }
    _l(n) && s === bl(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function Hv(n, t, a = t) {
  Ou(n, "change", (r) => {
    var s = r ? n.defaultChecked : n.checked;
    a(s);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  pn(t) == null && a(n.checked), xo(() => {
    var r = t();
    n.checked = !!r;
  });
}
function _l(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function bl(n) {
  return n === "" ? null : +n;
}
class wi {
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
          wi.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var qv = /* @__PURE__ */ new wi({
  box: "border-box"
});
function Nr(n, t, a) {
  var r = qv.observe(n, () => a(n[t]));
  Ws(() => (pn(() => a(n[t])), r));
}
function wl(n, t) {
  return n === t || n?.[Or] === t;
}
function Kn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Vn.r
  ), o = (
    /** @type {Effect} */
    Gt
  );
  return Ws(() => {
    var l, i;
    return xo(() => {
      l = i, i = [], pn(() => {
        wl(a(...i), n) || (t(n, ...i), l && wl(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let u = o;
      for (; u !== s && u.parent !== null && u.parent.f & jl; )
        u = u.parent;
      const c = () => {
        i && wl(a(...i), n) && t(null, ...i);
      }, d = u.teardown;
      u.teardown = () => {
        c(), d?.();
      };
    };
  }), n;
}
function Wv(n, t, a = t) {
  var r = n === "x", s = () => tr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, u = !0;
  xo(() => {
    var c = t();
    u ? u = !1 : !o && c != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, c), l = setTimeout(i, 100));
  }), Ws(s), yo(() => {
    removeEventListener("scroll", s);
  });
}
function ud(n, t) {
  qf(window, ["resize"], () => tr(() => t(window[n])));
}
const Yv = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ms(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      Ms(s) && (s = s());
      const o = Pr(s, t);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ms(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = Pr(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Or || t === wu) return !1;
    for (let a of n.props)
      if (Ms(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (Ms(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function Uv(...n) {
  return new Proxy({ props: n }, Yv);
}
function se(n, t, a, r) {
  var s = !0, o = (a & Ef) !== 0, l = (a & Tf) !== 0, i = (
    /** @type {V} */
    r
  ), u = !0, c = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (c ??= /* @__PURE__ */ vo(
    /** @type {() => V} */
    r
  ), e(c)) : (u && (u = !1, i = l ? pn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let _;
  if (o) {
    var h = Or in n || wu in n;
    _ = Pr(n, t)?.set ?? (h && t in n ? (O) => n[t] = O : void 0);
  }
  var m, x = !1;
  o ? [m, x] = Bf(() => (
    /** @type {V} */
    n[t]
  )) : m = /** @type {V} */
  n[t], m === void 0 && r !== void 0 && (m = d(), _ && (gf(), _(m)));
  var w;
  if (w = () => {
    var O = (
      /** @type {V} */
      n[t]
    );
    return O === void 0 ? d() : (u = !0, O);
  }, (a & Mf) === 0)
    return w;
  if (_) {
    var p = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, D) {
        return arguments.length > 0 ? ((!D || p || x) && _(D ? w() : O), O) : w();
      })
    );
  }
  var k = !1, M = ((a & Sf) !== 0 ? vo : bo)(() => (k = !1, w()));
  o && e(M);
  var R = (
    /** @type {Effect} */
    Gt
  );
  return (
    /** @type {() => V} */
    (function(O, D) {
      if (arguments.length > 0) {
        const T = D ? e(M) : o ? Yt(O) : O;
        return g(M, T), k = !0, i !== void 0 && (i = T), O;
      }
      return wr && k || (R.f & ya) !== 0 ? M.v : e(M);
    })
  );
}
function _n(n) {
  Vn === null && xu(), zt(() => {
    const t = pn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Kv(n) {
  Vn === null && xu(), _n(() => () => pn(n));
}
const Gv = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Gv);
const Xl = "http://www.w3.org/2000/svg", ts = {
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
}, hr = {
  ...ts,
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
}, Xv = [
  { dark: "tint", light: "tintLight", base: ts },
  { dark: "sheet", light: "sheetLight", base: hr },
  { dark: "control", light: "controlLight", base: hr },
  { dark: "ink", light: "inkLight", base: hr },
  { dark: "tally", light: "tallyLight", base: hr },
  { dark: "tallyInk", light: "tallyInkLight", base: hr }
], Vl = /* @__PURE__ */ new Set();
let Ra = { ...hr };
function Vv() {
  return Ra;
}
function yl(n) {
  Ra = Qv(n), yi();
  for (const t of Vl) t(Ra);
  return Ra;
}
function Jv(n) {
  return Vl.add(n), () => Vl.delete(n);
}
function oo(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function Zv(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: Wn(oo(n.r, t.r), 0, 255),
    g: Wn(oo(n.g, t.g), 0, 255),
    b: Wn(oo(n.b, t.b), 0, 255),
    a: Wn(oo(n.a, t.a), 0, 1)
  };
}
function Qv(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(hr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = Zv(t[r], s) : a[r] = oo(t[r], s);
  return a;
}
function Ma({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${An(r, 3)})`;
}
function An(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function tc(n, t) {
  const a = 0.4 + Wn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Wn(t, 0, 100) / 100) };
}
function nc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Wn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Wn(o ** (0.1 + Wn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const $v = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function eh(n, t, a) {
  const r = Wn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, u = o - l, c = 8, d = [];
  for (let m = 0; m <= c; m++) {
    const x = m / c * (Math.PI / 2);
    d.push([l * Math.cos(x) ** (2 / r), l * Math.sin(x) ** (2 / r)]);
  }
  const _ = [], h = (m, x, w, p) => {
    let k = Math.atan2(m, -x);
    k < 0 && (k += Math.PI * 2);
    let M = Math.atan2(p, w);
    M < 0 && (M += Math.PI * 2);
    const R = An(nc(M, a), 3);
    _.push(`rgba(255, 255, 255, ${R}) ${An(k / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [m, x, w] of $v)
    for (let p = 0; p <= c; p++) {
      const [k, M] = d[w ? c - p : p];
      h(m * (i + k), x * (u + M), m * k ** (r - 1), -x * M ** (r - 1));
    }
  return _.push(`rgba(255, 255, 255, ${An(nc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${_.join(", ")})`;
}
function yi() {
  const n = Ra, t = document.documentElement.style, a = tc(n.refFresnelRange, n.refFresnelHardness), r = tc(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${An(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${An(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Ma(n.tint)), t.setProperty("--glass-tint-light", Ma(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Ma(n.sheet)), t.setProperty("--glass-tint-sheet-light", Ma(n.sheetLight)), t.setProperty("--glass-ctl-dark", Ma(n.control)), t.setProperty("--glass-ctl-light", Ma(n.controlLight)), t.setProperty("--glass-text-dark", Ma(n.ink)), t.setProperty("--glass-text-light", Ma(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Ma(n.tally)), t.setProperty("--glass-tint-tally-light", Ma(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Ma(n.tallyInk)), t.setProperty("--glass-text-tally-light", Ma(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${An(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${An(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${An(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${An(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${An(n.shadowX)}px ${An(-n.shadowY)}px ${An(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(An(Wn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${An(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(An(Math.log2(Wn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${An(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${An(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${An(Wn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${An(r.width)}px`), t.setProperty("--glass-glare-blur", `${An(r.blur)}px`);
}
function Wn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function th(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, u = Math.max(l, 0), c = Math.max(i, 0), d = o === 2 ? Math.hypot(u, c) : (u ** o + c ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const nh = 0.75;
function ah(n, t, a) {
  const r = n / 2, s = t / 2, o = Wn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), u = Math.max(1.0001, a.refFactor), c = (h, m) => th(h - r, m - s, r, s, l, o), d = 256, _ = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const m = 1 - h / d, x = Math.asin(Wn(m * m, 0, 1)), w = Math.asin(Wn(Math.sin(x) / u, 0, 1));
    _[h] = Math.tan(x - w) * i;
  }
  return (h, m) => {
    const x = Math.max(-c(h, m), nh);
    if (x >= i) return null;
    const w = _[Math.round(x / i * d)];
    if (w === 0) return null;
    const p = 0.75, k = c(h + p, m) - c(h - p, m), M = c(h, m + p) - c(h, m - p), R = Math.hypot(k, M);
    if (R === 0) return null;
    const O = -w / R;
    return { dx: k * O, dy: M * O };
  };
}
function rh(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), u = i.createImageData(s, o), c = u.data, d = s * o, _ = new Float32Array(d), h = new Float32Array(d);
  let m = 0;
  for (let w = 0; w < o; w++)
    for (let p = 0; p < s; p++) {
      const k = r((p + 0.5) / a, (w + 0.5) / a);
      if (!k) continue;
      const M = w * s + p;
      _[M] = k.dx, h[M] = k.dy;
      const R = Math.hypot(k.dx, k.dy);
      R > m && (m = R);
    }
  const x = m > 0 ? 127 / m : 0;
  for (let w = 0; w < d; w++) {
    const p = w * 4;
    c[p] = 128 + Wn(Math.round(_[w] * x), -127, 127), c[p + 1] = 128 + Wn(Math.round(h[w] * x), -127, 127), c[p + 2] = 128, c[p + 3] = 255;
  }
  return i.putImageData(u, 0, 0), { url: l.toDataURL(), scale: m * 2 };
}
const xl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function kl(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${An(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const sh = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let bs = null, oh = 0;
function lh() {
  if (bs) return bs;
  const n = document.createElementNS(Xl, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), bs = document.createElementNS(Xl, "defs"), n.appendChild(bs), document.body.appendChild(n), bs.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${sh}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, bs;
}
function zn(n) {
  const t = `glass-refract-${++oh}`, a = document.createElementNS(Xl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), lh().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const u = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let c = null, d = "";
  const _ = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", Ra.blurEdge ? "" : d), n.style.setProperty("--glass-post", Ra.blurEdge ? d : "");
  }
  function m() {
    const D = getComputedStyle(n), T = D.borderTopLeftRadius, z = Number.parseFloat(D.getPropertyValue("--glass-roundness"));
    return {
      ...Ra,
      shapeRadius: T.endsWith("px") ? Number.parseFloat(T) : Ra.shapeRadius,
      shapeRoundness: z ? 2 ** z : Ra.shapeRoundness
    };
  }
  function x() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", eh(r, s, m()));
  }
  function w() {
    if (r < 2 || s < 2) return;
    const D = m(), T = rh(r, s, o, ah(r, s, D)), z = D.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + kl(T.scale * (1 + z), xl[0], "r") + kl(T.scale, xl[1], "g") + kl(T.scale * (1 - z), xl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const F = getComputedStyle(n).backdropFilter.includes("url(");
    F || (d = "", h()), n.classList.toggle("bends", F), c = u.map((j) => Ra[j]).join(" ");
  }
  function p() {
    _ || i || (i = requestAnimationFrame(() => {
      i = 0, w();
    }));
  }
  const k = new ResizeObserver(([D]) => {
    const T = D.borderBoxSize?.[0], z = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(D.contentRect.width), h: Math.round(D.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, x(), p());
  });
  k.observe(n);
  let M = null;
  function R() {
    M?.removeEventListener("change", R), o = devicePixelRatio, M = matchMedia(`(resolution: ${o}dppx)`), M.addEventListener("change", R), p();
  }
  R();
  const O = Jv(() => {
    x(), u.map((D) => Ra[D]).join(" ") !== c ? p() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), O(), k.disconnect(), M.removeEventListener("change", R), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
const dd = "photos.theme", fd = "dark", ih = { dark: "#000000", light: "#ffffff" };
function vd(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", ih[n]), n;
}
function xi() {
  return document.documentElement.dataset.theme === "light" ? "light" : fd;
}
function ch() {
  const n = localStorage.getItem(dd);
  return vd(n === "dark" || n === "light" ? n : fd);
}
function ki(n) {
  return localStorage.setItem(dd, n), vd(n);
}
var uh = /* @__PURE__ */ Jn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), dh = /* @__PURE__ */ Jn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), fh = /* @__PURE__ */ S('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Jl(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ V(Yt(xi()));
  const r = /* @__PURE__ */ W(() => e(a) === "dark" ? "White background" : "Black background");
  var s = fh(), o = f(s), l = f(o);
  {
    var i = (c) => {
      var d = uh();
      b(c, d);
    }, u = (c) => {
      var d = dh();
      b(c, d);
    };
    G(l, (c) => {
      e(a) === "dark" ? c(i) : c(u, -1);
    });
  }
  N(() => {
    ge(s, "title", e(r)), ge(s, "aria-label", e(r));
  }), X("click", s, () => g(a, ki(e(a) === "dark" ? "light" : "dark"), !0)), b(n, s), jt();
}
qt(["click"]);
var vh = /* @__PURE__ */ S('<h1 class="svelte-1i8pk67"> </h1>'), hh = /* @__PURE__ */ S('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Mo(n, t) {
  Dt(t, !0);
  let a = se(t, "title", 3, "Add photos"), r = se(t, "children", 3, void 0), s = se(t, "wide", 3, !1), o = se(t, "height", 15, 0);
  var l = hh();
  let i;
  var u = f(l), c = f(u), d = f(c), _ = v(c, 2), h = f(_);
  {
    var m = (k) => {
      var M = ea(), R = Xe(M);
      So(R, r), b(k, M);
    }, x = (k) => {
      var M = vh(), R = f(M);
      N(() => L(R, a())), b(k, M);
    };
    G(h, (k) => {
      r() ? k(m) : k(x, -1);
    });
  }
  var w = v(_, 2), p = f(w);
  Jl(p, {}), Pn(u, (k) => zn?.(k)), Ws(() => Nr(u, "clientHeight", o)), N(() => i = Ue(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), X("click", d, () => location.assign("/")), b(n, l), jt();
}
qt(["click"]);
const gh = "X-Keep", ph = "X-Stay", ul = 1 / 0, Xo = (n) => n === ul ? "full" : String(n), hd = (n) => n === "full" ? ul : Number(n), mh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function _h(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function bh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function wh({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: ul, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function yh(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const Ps = [768, 1536], gd = 0.9, gn = globalThis.document?.documentElement.dataset.hosted !== void 0, ls = globalThis.document?.documentElement.dataset.hosted === "out", Si = /* @__PURE__ */ new Set();
function xh(n = []) {
  for (const t of n) Si.add(t);
}
const Mi = (n, t) => `/${n}/${t}.webp${Si.has(t) ? "?hidden" : ""}`, Ts = (n, t = gn) => t ? `/p/384/${n}` : Mi("t", n), ac = (n, t = gn) => t ? `/p/160/${n}` : Mi("t", n), ns = (n) => Ps.find((t) => n * gd <= t) ?? Ps[Ps.length - 1], Vo = (n, t = 1 / 0, a = gn) => a ? `/p/${ns(t)}/${n}` : Mi(ns(t) === Ps[0] ? "m" : "d", n), pd = Ps[Ps.length - 1], kh = (n) => n * gd > pd, Sh = (n, t = gn) => t ? `/p/full/${n}` : `/x/${n}.avif${Si.has(n) ? "?hidden" : ""}`;
function Mh(n) {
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
const Zl = (n, t = {}) => n + Mh(t);
async function la(n, t = {}) {
  const a = await fetch(Zl(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && xh(r.hidden), r;
}
async function ha(n, t) {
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
function rc(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Ut = {
  // --- reads
  photos: (n) => la("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => la("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => la("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => la("/api/triage/counts", { ...rc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => la("/api/triage/files"),
  screen: (n, t = {}) => la("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => la("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => la("/api/triage/page", { ...rc(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => la("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => ha("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => ha("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => ha("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => ha("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => la("/api/people"),
  faces: (n) => la("/api/people/faces", n),
  name: (n) => ha("/api/people", n),
  // The grid's, on both sites: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => ha("/api/people/in", { photos: n }),
  notIn: (n, t) => ha("/api/people/photos", { action: "not", person: n, photos: t }),
  undoNotIn: (n) => ha("/api/people/photos", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => la("/api/out", n),
  hide: (n, t) => ha("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => ha("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => ha("/api/take-out", { photos: n, out: t }),
  // The hosted site's: who else may see some of it, how many photographs some people are in, and a change.
  accounts: () => la("/api/accounts"),
  accountPhotos: (n) => la("/api/accounts/count", { person: n }),
  account: (n) => ha("/api/accounts", n),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (n) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: n ? { [ph]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw t.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => ha("/api/reveal", { id: n }),
  revealOrigin: (n) => ha("/api/reveal", { origin: n }),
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
  rebuildStatus: () => la("/api/triage/rebuild")
};
function Eh() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function md(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const sc = ["B", "KB", "MB", "GB", "TB"];
function ta(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < sc.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${sc[a]}`;
}
function ft(n) {
  return (Number(n) || 0).toLocaleString();
}
const Th = "bdfghjkmnprstvwz", Ah = "aeiou", oc = 5;
function lc(n = (t) => crypto.getRandomValues(new Uint32Array(t))) {
  const t = (r) => Th[r % 16] + Ah[Math.floor(r / 16) % 5], a = Array.from(n(oc * 2), t);
  return Array.from({ length: oc }, (r, s) => a[2 * s] + a[2 * s + 1]).join("-");
}
function Rh(n, t) {
  const a = t.filter((r) => n.includes(r.id)).map((r) => r.name);
  return a.length < 2 ? a[0] ?? "" : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;
}
const Ph = (n, t) => `${n}
Password: ${t}`;
function ic({ message: n }, t) {
  return / 409 \(password\)/.test(n) ? "That password is already used here. Choose another one." : / 409 \(full\)/.test(n) ? "There is no room for more accounts. Remove one first." : / 400 \(password\)/.test(n) ? `A password has at least ${t} characters, and not the same few over and over.` : / 400 \(name\)/.test(n) ? "Give the account a name of up to 60 characters." : / 400 \(people\)/.test(n) ? "Somebody you chose is no longer named. Load the page again." : / 400 \(id\)/.test(n) ? "That account is no longer there. Load the page again." : / 503 /.test(n) ? "The site is busy. Try again in a moment." : `That did not work: ${n}`;
}
const cc = 40;
function zh(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const Qa = (n) => n.trim().split(/\s+/).join(" ");
function Oh(n, t, a, r) {
  return r.size ? { action: "name", name: Qa(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Qa(n), grp: t.grp };
}
const Ch = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Lh(n) {
  return Ch.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function uc(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function Ql(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var Nh = /* @__PURE__ */ S('<button type="button"> <span class="svelte-1wjmhws"> </span></button>'), Ih = /* @__PURE__ */ S(' <a target="_blank" rel="noopener" class="svelte-1wjmhws">Look through them</a>', 1), Dh = /* @__PURE__ */ S('<p class="failed svelte-1wjmhws" role="alert"> </p>'), jh = /* @__PURE__ */ S('<form autocomplete="off" class="svelte-1wjmhws"><label class="field svelte-1wjmhws"><span class="svelte-1wjmhws">Name</span> <input placeholder="Who it is for" maxlength="60" autocomplete="off" class="svelte-1wjmhws"/></label> <fieldset class="svelte-1wjmhws"><legend class="svelte-1wjmhws">Photos of</legend> <div class="people svelte-1wjmhws"></div> <label class="check svelte-1wjmhws"><input type="checkbox" class="svelte-1wjmhws"/> <span> <small class="svelte-1wjmhws">Some of these can be photos of somebody else.</small></span></label> <p aria-live="polite" class="svelte-1wjmhws"><!></p></fieldset> <label class="field svelte-1wjmhws"><span class="svelte-1wjmhws"> </span> <span class="with svelte-1wjmhws"><input class="mono svelte-1wjmhws" name="account-password" maxlength="1024" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="long"/> <button type="button" class="svelte-1wjmhws">Suggest</button></span></label> <p id="long"> </p> <!> <div class="row svelte-1wjmhws"><button class="go svelte-1wjmhws"> </button> <button type="button" class="svelte-1wjmhws">Cancel</button></div></form>');
function dc(n, t) {
  Dt(t, !0);
  let a = se(t, "account", 3, null), r = se(t, "busy", 3, !1), s = se(t, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ V(Yt(o?.name ?? "")), i = /* @__PURE__ */ V(Yt(o?.people.filter((ne) => t.people.some((be) => be.id === ne)) ?? [])), u = /* @__PURE__ */ V(Yt(o?.unsure ?? !1)), c = /* @__PURE__ */ V(Yt(o ? "" : lc())), d = /* @__PURE__ */ V(
    null
    // how many photographs that is: `{sure, all}`
  );
  const _ = /* @__PURE__ */ W(() => e(i).join(",")), h = /* @__PURE__ */ W(() => e(c) !== "" && e(c).length < t.shortest), m = /* @__PURE__ */ W(() => Qa(e(l)) && e(i).length && !e(h) && (o || e(c))), x = (ne) => `${ft(ne)} ${ne === 1 ? "photo" : "photos"}`;
  zt(() => {
    const ne = e(_);
    if (g(d, null), !ne) return;
    let be = !0;
    return Ut.accountPhotos(ne).then(
      (ue) => be && g(d, ue),
      () => {
      }
      // the number is only not shown
    ), () => be = !1;
  });
  const w = (ne) => g(
    i,
    e(i).includes(ne) ? e(i).filter((be) => be !== ne) : [...e(i), ne],
    !0
  );
  function p(ne) {
    ne.preventDefault(), !(!e(m) || r()) && t.onsave({
      ...o && { id: o.id },
      name: Qa(e(l)),
      people: e(i),
      unsure: e(u),
      ...e(c) && { password: e(c) }
    });
  }
  var k = jh(), M = f(k), R = v(f(M), 2);
  ll(R, !o);
  var O = v(M, 2), D = v(f(O), 2);
  St(D, 21, () => t.people, (ne) => ne.id, (ne, be) => {
    const ue = /* @__PURE__ */ W(() => e(i).includes(e(be).id));
    var me = Nh();
    let Ve;
    var $e = f(me), Ke = v($e), Ce = f(Ke);
    N(
      (Qe) => {
        ge(me, "aria-pressed", e(ue)), Ve = Ue(me, 1, "svelte-1wjmhws", null, Ve, { on: e(ue) }), L($e, e(be).name), L(Ce, Qe);
      },
      [
        () => ft(e(u) ? e(be).all : e(be).sure)
      ]
    ), X("click", me, () => w(e(be).id)), b(ne, me);
  });
  var T = v(D, 2), z = f(T), F = v(z, 2), j = f(F), E = v(T, 2), C = f(E);
  {
    var I = (ne) => {
      var be = fn("Choose one or more people. A photo is shown if any of them is in it.");
      b(ne, be);
    }, K = (ne) => {
      var be = Ih(), ue = Xe(be), me = v(ue);
      N(
        (Ve) => {
          L(ue, `They will see ${Ve ?? ""}. `), ge(me, "href", `/?person=${e(_) ?? ""}`);
        },
        [
          () => x(e(u) ? e(d).all : e(d).sure)
        ]
      ), b(ne, be);
    }, H = (ne) => {
      var be = fn(" ");
      b(ne, be);
    };
    G(C, (ne) => {
      e(i).length ? e(d) ? ne(K, 1) : ne(H, -1) : ne(I);
    });
  }
  var te = v(O, 2), le = f(te), Z = f(le), ee = v(le, 2), de = f(ee), q = v(de, 2), Y = v(te, 2);
  let Q;
  var J = f(Y), fe = v(Y, 2);
  {
    var ke = (ne) => {
      var be = Dh(), ue = f(be);
      N(() => L(ue, s())), b(ne, be);
    };
    G(fe, (ne) => {
      s() && ne(ke);
    });
  }
  var ve = v(fe, 2), ce = f(ve), _e = f(ce), Be = v(ce, 2);
  N(
    (ne) => {
      L(j, `Include matches that are less sure${ne ?? ""} `), L(Z, o ? "New password" : "Password"), ge(de, "placeholder", o ? "Unchanged" : ""), Q = Ue(Y, 1, "svelte-1wjmhws", null, Q, { failed: e(h) }), L(J, `At least ${t.shortest ?? ""} characters${o && e(c) ? ". It signs them out everywhere, until they use the new one" : ""}.`), ce.disabled = !e(m) || r(), L(_e, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${ft(e(d).all - e(d).sure)} more` : ""
    ]
  ), Ot("submit", k, p), gs(R, () => e(l), (ne) => g(l, ne)), Hv(z, () => e(u), (ne) => g(u, ne)), gs(de, () => e(c), (ne) => g(c, ne)), X("click", q, () => g(c, lc(), !0)), X("click", Be, function(...ne) {
    t.oncancel?.apply(this, ne);
  }), b(n, k), jt();
}
qt(["click"]);
var Fh = /* @__PURE__ */ S('<p class="failed svelte-9lrgvc" role="alert"> </p>'), Bh = /* @__PURE__ */ S('<section class="made svelte-9lrgvc" role="status"><h2 class="svelte-9lrgvc"> </h2> <p class="svelte-9lrgvc">Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p> <dl class="svelte-9lrgvc"><dt class="svelte-9lrgvc">Address</dt> <dd class="svelte-9lrgvc"> </dd> <dt class="svelte-9lrgvc">Password</dt> <dd class="mono svelte-9lrgvc"> </dd></dl> <div class="row svelte-9lrgvc"><button class="go svelte-9lrgvc"> </button> <button>Done</button></div> <p class="quiet svelte-9lrgvc">To try it yourself, use a private window. Signing in as them here removes the photos kept on this device.</p></section>'), Hh = /* @__PURE__ */ S('<p class="svelte-9lrgvc">Loading…</p>'), qh = /* @__PURE__ */ S('<h1 class="svelte-9lrgvc">Nobody has a name yet</h1> <p class="svelte-9lrgvc">Name the people in your photos on your computer, under People. They are here after the next backup.</p>', 1), Wh = /* @__PURE__ */ S("<button>New account</button>"), Yh = /* @__PURE__ */ S('<div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc"> </strong> <span class="svelte-9lrgvc"> </span></div> <button>Change</button> <button>Remove</button></div>'), Uh = /* @__PURE__ */ S('<li class="svelte-9lrgvc"><!></li>'), Kh = /* @__PURE__ */ S('<li class="none svelte-9lrgvc">Only you, so far.</li>'), Gh = /* @__PURE__ */ S('<header class="svelte-9lrgvc"><h1 class="svelte-9lrgvc">Who can see your photos</h1> <!></header> <p class="svelte-9lrgvc">Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p> <!> <ul class="svelte-9lrgvc"></ul>', 1), Xh = /* @__PURE__ */ S('<!> <main class="svelte-9lrgvc"><!> <!> <!></main>', 1);
function Vh(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(!1), o = /* @__PURE__ */ V(
    null
    // an account's id, or "new"
  ), l = /* @__PURE__ */ V(
    null
    // `{name, password}`, just now: it is not to be had again
  ), i = /* @__PURE__ */ V(!1);
  const u = (E) => `${ft(E)} ${E === 1 ? "photo" : "photos"}`, c = location.origin;
  _n(async () => {
    try {
      g(a, await Ut.accounts());
    } catch (E) {
      g(r, ic(E, 0), !0);
    }
  });
  async function d(E) {
    if (e(s)) return !1;
    g(s, !0), g(r, "");
    try {
      return g(a, await Ut.account(E)), !0;
    } catch (C) {
      return g(r, ic(C, e(a).shortest), !0), !1;
    } finally {
      g(s, !1);
    }
  }
  async function _(E) {
    await d({ action: "save", ...E }) && (g(o, null), g(i, !1), g(l, E.password ? { name: E.name, password: E.password } : null), scrollTo(0, 0));
  }
  function h(E) {
    g(r, ""), g(l, null), g(o, E, !0);
  }
  async function m(E) {
    confirm(`Remove ${E.name}? They are signed out and their password stops working.`) && (g(l, null), await d({ action: "remove", id: E.id }));
  }
  async function x() {
    try {
      await navigator.clipboard.writeText(Ph(c, e(l).password)), g(i, !0);
    } catch {
      g(r, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var w = Xh(), p = Xe(w);
  Mo(p, { title: "Accounts" });
  var k = v(p, 2), M = f(k);
  {
    var R = (E) => {
      var C = Fh(), I = f(C);
      N(() => L(I, e(r))), b(E, C);
    };
    G(M, (E) => {
      e(r) && !e(o) && E(R);
    });
  }
  var O = v(M, 2);
  {
    var D = (E) => {
      var C = Bh(), I = f(C), K = f(I), H = v(I, 4), te = v(f(H), 2), le = f(te), Z = v(te, 4), ee = f(Z), de = v(H, 2), q = f(de), Y = f(q), Q = v(q, 2);
      N(() => {
        L(K, `${e(l).name ?? ""} can sign in now`), L(le, c), L(ee, e(l).password), L(Y, e(i) ? "Copied" : "Copy both");
      }), X("click", q, x), X("click", Q, () => g(l, null)), b(E, C);
    };
    G(O, (E) => {
      e(l) && E(D);
    });
  }
  var T = v(O, 2);
  {
    var z = (E) => {
      var C = ea(), I = Xe(C);
      {
        var K = (H) => {
          var te = Hh();
          b(H, te);
        };
        G(I, (H) => {
          e(r) || H(K);
        });
      }
      b(E, C);
    }, F = (E) => {
      var C = qh();
      b(E, C);
    }, j = (E) => {
      var C = Gh(), I = Xe(C), K = v(f(I), 2);
      {
        var H = (ee) => {
          var de = Wh();
          X("click", de, () => h("new")), b(ee, de);
        };
        G(K, (ee) => {
          e(o) !== "new" && ee(H);
        });
      }
      var te = v(I, 4);
      {
        var le = (ee) => {
          dc(ee, {
            get people() {
              return e(a).people;
            },
            get shortest() {
              return e(a).shortest;
            },
            get busy() {
              return e(s);
            },
            get failed() {
              return e(r);
            },
            onsave: _,
            oncancel: () => g(o, null)
          });
        };
        G(te, (ee) => {
          e(o) === "new" && ee(le);
        });
      }
      var Z = v(te, 2);
      St(
        Z,
        21,
        () => e(a).accounts,
        (ee) => ee.id,
        (ee, de) => {
          var q = Uh(), Y = f(q);
          {
            var Q = (fe) => {
              dc(fe, {
                get account() {
                  return e(de);
                },
                get people() {
                  return e(a).people;
                },
                get shortest() {
                  return e(a).shortest;
                },
                get busy() {
                  return e(s);
                },
                get failed() {
                  return e(r);
                },
                onsave: _,
                oncancel: () => g(o, null)
              });
            }, J = (fe) => {
              var ke = Yh(), ve = f(ke), ce = f(ve), _e = f(ce), Be = v(ce, 2), ne = f(Be), be = v(ve, 2), ue = v(be, 2);
              N(
                (me, Ve) => {
                  L(_e, e(de).name), L(ne, `${me ?? ""} · ${Ve ?? ""}`), be.disabled = e(s), ue.disabled = e(s);
                },
                [
                  () => Rh(e(de).people, e(a).people) || "Nobody who is still named",
                  () => u(e(de).photos)
                ]
              ), X("click", be, () => h(e(de).id)), X("click", ue, () => m(e(de))), b(fe, ke);
            };
            G(Y, (fe) => {
              e(o) === e(de).id ? fe(Q) : fe(J, -1);
            });
          }
          b(ee, q);
        },
        (ee) => {
          var de = ea(), q = Xe(de);
          {
            var Y = (Q) => {
              var J = Kh();
              b(Q, J);
            };
            G(q, (Q) => {
              e(o) !== "new" && Q(Y);
            });
          }
          b(ee, de);
        }
      ), b(E, C);
    };
    G(T, (E) => {
      e(a) === null ? E(z) : e(a).people.length ? E(j, -1) : E(F, 1);
    });
  }
  b(n, w), jt();
}
qt(["click"]);
const [Jh, Zh] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function pr(n, t = "long") {
  return (t === "long" ? Jh : Zh).format(dl(n));
}
const Qh = new Intl.DateTimeFormat(void 0, { month: "long" }), Ei = new Intl.DateTimeFormat(void 0, { month: "short" }), $h = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), _d = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function dl(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function eg(n) {
  return n ? { name: Ei.format(dl(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function tg(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = dl(n);
  return {
    month: Ei.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: _d.format(a)
  };
}
function ng(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = dl(n), s = n.slice(0, 4), o = $h.format(r), l = _d.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Qh : Ei).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Ti = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], bd = "photos.days";
function ag() {
  const n = localStorage.getItem(bd);
  return Ti.some(({ value: t }) => t === n) ? n : "above";
}
function rg(n) {
  return localStorage.setItem(bd, n), n;
}
async function ir(n, t) {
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
const fc = 2e3, Ta = {
  status: () => ir(""),
  drives: () => ir("/drives"),
  shots: () => ir("/shots"),
  pick: () => ir("/pick", {}),
  scan: (n) => ir("/scan", n === void 0 ? {} : { source: n }),
  add: () => ir("/add", {}),
  stop: () => ir("/stop", {}),
  drop: () => ir("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += fc)
      await ir("/choose", { [n]: t.slice(a, a + fc) });
  }
}, $l = (n) => `/api/import/t/${n.s}.webp`, sg = (n) => `/api/import/p/${n.s}.webp`, og = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Jo = (n) => og[n.hint], wd = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", ei = (n) => n ? pr(n) : "No reliable date";
function lg(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function fl(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const ti = (n, t, a = t + "s") => `${ft(n)} ${n === 1 ? t : a}`, ni = (n, t) => [n && ti(n, "photo"), t && ti(t, "video")].filter(Boolean).join(" and ");
var ig = /* @__PURE__ */ S('<h2 class="svelte-6fjrsh"> </h2>'), cg = /* @__PURE__ */ S("<section><!> <!></section>");
function Ai(n, t) {
  let a = se(t, "title", 3, ""), r = se(t, "middle", 3, !1);
  var s = cg();
  let o;
  var l = f(s);
  {
    var i = (c) => {
      var d = ig(), _ = f(d);
      N(() => L(_, a())), b(c, d);
    };
    G(l, (c) => {
      a() && c(i);
    });
  }
  var u = v(l, 2);
  So(u, () => t.children), Pn(s, (c) => zn?.(c)), N(() => o = Ue(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), b(n, s);
}
var ug = /* @__PURE__ */ S('<span class="where svelte-7wjaef"> </span>'), dg = /* @__PURE__ */ Jn('<path d="m15 25 6.5 6.5L34 18"></path>'), fg = /* @__PURE__ */ Jn('<path d="M24 14v13M24 33.5v.1"></path>'), vg = /* @__PURE__ */ S(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), hg = /* @__PURE__ */ S(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), gg = /* @__PURE__ */ S('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), pg = /* @__PURE__ */ S('<li class="dim svelte-7wjaef"> </li>'), mg = /* @__PURE__ */ S('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), _g = /* @__PURE__ */ S('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), bg = /* @__PURE__ */ S('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function wg(n, t) {
  Dt(t, !0);
  const a = (i) => {
    var u = ug(), c = f(u);
    N(
      (d) => {
        ge(u, "title", t.batch.source), L(c, d);
      },
      [() => fl(t.batch.source)]
    ), b(i, u);
  }, r = /* @__PURE__ */ W(() => t.batch.summary), s = /* @__PURE__ */ W(() => Object.values(e(r).other).reduce((i, u) => i + u, 0)), o = /* @__PURE__ */ W(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ W(() => [
    [
      "Added",
      ni(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && ta(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && ft(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && ft(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && ft(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && ft(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && ft(e(s))
    ]
  ].filter((i) => i[1]));
  Ai(n, {
    middle: !0,
    children: (i, u) => {
      var c = bg(), d = Xe(c);
      let _;
      var h = v(f(d));
      {
        var m = (F) => {
          var j = dg();
          b(F, j);
        }, x = (F) => {
          var j = fg();
          b(F, j);
        };
        G(h, (F) => {
          e(r).complete ? F(m) : F(x, -1);
        });
      }
      var w = v(d, 2);
      {
        var p = (F) => {
          var j = vg(), E = v(Xe(j), 2), C = v(f(E));
          a(C), b(F, j);
        }, k = (F) => {
          var j = hg(), E = v(Xe(j), 2), C = f(E);
          a(C), b(F, j);
        }, M = (F) => {
          var j = mg(), E = v(Xe(j), 2), C = f(E), I = v(C);
          a(I);
          var K = v(I), H = v(E, 2), te = f(H);
          St(te, 17, () => e(r).problems, (ee) => ee.name + ee.why, (ee, de) => {
            var q = gg(), Y = f(q), Q = f(Y), J = v(Y, 2), fe = f(J);
            N(() => {
              L(Q, e(de).name), L(fe, e(de).why);
            }), b(ee, q);
          });
          var le = v(te, 2);
          {
            var Z = (ee) => {
              var de = pg(), q = f(de);
              N((Y) => L(q, `and ${Y ?? ""} more`), [
                () => ft(e(r).problem_count - e(r).problems.length)
              ]), b(ee, de);
            };
            G(le, (ee) => {
              e(r).problem_count > e(r).problems.length && ee(Z);
            });
          }
          N(
            (ee) => {
              L(C, `${ee ?? ""} in `), L(K, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ti(e(r).problem_count, "file")]
          ), b(F, j);
        };
        G(w, (F) => {
          e(r).complete ? F(p) : e(r).checked ? F(M, -1) : F(k, 1);
        });
      }
      var R = v(w, 2);
      St(R, 21, () => e(l), ([F, j]) => F, (F, j) => {
        var E = /* @__PURE__ */ W(() => cs(e(j), 2));
        let C = () => e(E)[0], I = () => e(E)[1];
        var K = _g(), H = f(K), te = f(H), le = v(H), Z = f(le);
        N(() => {
          L(te, C()), L(Z, I());
        }), b(F, K);
      });
      var O = v(R, 2), D = f(O), T = v(D, 2), z = f(T);
      N(() => {
        _ = Ue(d, 0, "mark svelte-7wjaef", null, _, { bad: !e(r).complete }), L(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), X("click", D, function(...F) {
        t.onread?.apply(this, F);
      }), X("click", T, () => {
        t.onread(), location.assign("/");
      }), b(i, c);
    },
    $$slots: { default: !0 }
  }), jt();
}
qt(["click"]);
const xn = (
  /** @type {any} */
  globalThis.photosApp ?? null
), as = [];
xn && addEventListener("photosback", () => {
  const n = as.pop();
  xn.over(as.length), n?.();
});
function yg(n) {
  const t = () => n();
  return as.push(t), xn.over(as.length), () => {
    const a = as.indexOf(t);
    a < 0 || (as.splice(a, 1), xn.over(as.length));
  };
}
function po(n) {
  if (xn) return yg(n);
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const xg = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function vl(n) {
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
  const o = eo(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [u, c] = xg[n.key] ?? [];
    if (!u) return;
    const d = t.closest("[data-row]");
    if (d && u === "x") i = eo(d)[eo(d).indexOf(t) + c];
    else if (d) {
      const _ = eo(d);
      i = o[o.indexOf(c > 0 ? _[_.length - 1] : _[0]) + c];
    } else if (u === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + c];
    else {
      const _ = [...a.querySelectorAll("[data-col]")], h = _[_.indexOf(s) + c], m = h ? eo(h) : [];
      i = m.find((x) => x.dataset.current === "true") ?? m[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function eo(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function Zo(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Fs(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var kg = /* @__PURE__ */ S('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Sg = /* @__PURE__ */ S('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Ri(n, t) {
  Dt(t, !0);
  let a = se(t, "items", 19, () => []), r = se(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ V(null), o = /* @__PURE__ */ V(0), l = /* @__PURE__ */ V(0);
  zt(() => {
    g(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), g(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), _n(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), _n(() => po(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var u = Sg();
  Ot("pointerdown", mn, (d) => e(s) && !e(s).contains(d.target) && r()()), Ot("scroll", mn, () => r()()), Ot("blur", mn, () => r()()), Ot("keydown", mn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let c;
  St(u, 21, a, (d) => d.label, (d, _) => {
    var h = kg(), m = f(h), x = f(m);
    N(() => L(x, e(_).label)), X("click", h, () => i(e(_))), b(d, h);
  }), Kn(u, (d) => g(s, d), () => e(s)), Pn(u, (d) => zn?.(d)), N(() => c = Vt(u, "", c, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), X("keydown", u, function(...d) {
    vl?.apply(this, d);
  }), X("contextmenu", u, (d) => d.preventDefault()), xa(1, u, () => Zo, () => ({ duration: 140 })), xa(2, u, () => Zo, () => ({ duration: 90 })), b(n, u), jt();
}
qt(["keydown", "contextmenu", "click"]);
var Mg = /* @__PURE__ */ S('<button class="menu svelte-boz1c"> </button>'), Eg = /* @__PURE__ */ S('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Sl(n, t) {
  Dt(t, !0);
  let a = se(t, "no", 3, "Keep reviewing"), r = se(t, "lasting", 3, !1), s = /* @__PURE__ */ V(void 0);
  zt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Eg(), l = f(o), i = f(l), u = f(i), c = v(i, 2);
  So(c, () => t.children);
  var d = v(c, 2), _ = f(d);
  {
    var h = (p) => {
      var k = Mg(), M = f(k);
      N(() => L(M, a())), X("click", k, function(...R) {
        t.onno?.apply(this, R);
      }), b(p, k);
    };
    G(_, (p) => {
      a() && p(h);
    });
  }
  var m = v(_, 2);
  let x;
  var w = f(m);
  Pn(o, (p) => zn?.(p)), Kn(o, (p) => g(s, p), () => e(s)), N(() => {
    ge(o, "aria-label", t.title), L(u, t.title), x = Ue(m, 1, "menu svelte-boz1c", null, x, { go: !r(), lasting: r() }), L(w, t.yes);
  }), Ot("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), X("click", o, (p) => p.target === e(s) && t.onno()), X("keydown", o, (p) => p.stopPropagation()), X("click", m, function(...p) {
    t.onyes?.apply(this, p);
  }), b(n, o), jt();
}
qt(["click", "keydown"]);
const Zr = 236, Tg = 300, As = 6, jo = 8, ai = 12, Ag = 42, vc = 58, yd = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function xd(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: wd(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Rg(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = hc(a, s, r, t)), s = [];
  }, l = xd(n);
  for (const i of new Set(l.map((u) => u.day))) {
    const u = l.filter((d) => d.day === i), c = u.flatMap((d) => d.items.flatMap((_) => _.index ?? []));
    a.push({ day: i, top: r, height: vc, indices: c }), r += vc;
    for (const d of u) {
      const _ = { unit: d, items: d.items, first: !0, last: !0 };
      if (Qr([_], t) < Zr * 0.8) {
        o();
        const x = [[]];
        for (const p of d.items)
          Qr([{ unit: d, items: x.at(-1) }], t) <= Zr && x.push([]), x.at(-1).push(p);
        const w = Qr([{ unit: d, items: x[0] }], t);
        x.forEach((p, k) => {
          const M = k === x.length - 1;
          r = hc(a, [{ unit: d, items: p, first: !k, last: M }], r, t, w);
        });
        continue;
      }
      const h = Qr(s, t), m = Qr([...s, _], t);
      s.length && m < Zr && Zr / m > h / Zr && o(), s.push(_), Qr(s, t) <= Zr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const zs = (n) => n.unit.items.length > 1;
function kd(n, t) {
  return zs(n) || zs(t) ? ai : As;
}
function Qr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= As * (s.items.length - 1) + (zs(s) ? jo * 2 : 0), o && (a -= kd(n[o - 1], s));
    for (const l of s.items) r += yd(l);
  }), r ? a / r : 1 / 0;
}
function hc(n, t, a, r, s = 0) {
  const o = Qr(t, r), l = s ? Math.min(o, s) : o <= Tg ? o : Zr, i = Math.round(l), u = t.some(zs), { first: c, last: d } = t[0], _ = u && c ? Ag : 0, h = d ? jo : As;
  u && n.at(-1)?.panels?.length === 0 && (a += ai - As);
  const m = [], x = [];
  let w = 0;
  t.forEach((k, M) => {
    M && (w += kd(t[M - 1], k));
    const R = Math.round(w);
    if (zs(k) && (w += jo), k.items.forEach((O, D) => {
      D && (w += As);
      const T = Math.round(w);
      w += yd(O) * l, m.push({ index: O.index, twin: O.twin, x: T, y: _, w: Math.round(w) - T, h: i });
    }), zs(k)) {
      w += jo;
      const { g: O, size: D } = k.unit, T = s ? r : Math.round(w) - R;
      x.push({ g: O, size: D, x: R, w: T, h: _ + i + h, label: c, last: d });
    }
  });
  const p = _ + i + (u ? h : 0);
  return n.push({ top: a, height: p, tiles: m, panels: x }), a + p + (u ? d ? ai : 0 : As);
}
function Pg(n, t, a) {
  const r = n.filter((u) => u.tiles).map((u) => u.tiles.filter((c) => c.index !== void 0)).filter((u) => u.length), s = r.findIndex((u) => u.some((c) => c.index === t));
  if (s < 0) return r[0]?.[0].index ?? null;
  if (a === "ArrowLeft" || a === "ArrowRight") {
    const u = r.flat(), c = u.findIndex((d) => d.index === t) + (a === "ArrowRight" ? 1 : -1);
    return u[c]?.index ?? t;
  }
  const o = r[s + (a === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = r[s].find((u) => u.index === t), i = (u) => u.x + u.w / 2;
  return o.reduce(
    (u, c) => Math.abs(i(c) - i(l)) < Math.abs(i(u) - i(l)) ? c : u
  ).index;
}
function zg(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function Ml(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const Fo = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function Sd(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const Og = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function gc(n, t, a, r = Sd(t)) {
  const s = t.filter((l) => Fo[n].has(l, r, a)), o = xd(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((u) => s[u.index] ?? []))
  );
}
function Cg(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((u) => Math.min(1, Math.max(0, u)));
  } catch {
    return null;
  }
}
function Pi(n) {
  try {
    const t = Uint8Array.from(atob(n), (I) => I.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, u = a >> 23, c = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, _ = r >> 15, h = Math.max(3, _ ? u ? 5 : 7 : r & 7), m = Math.max(3, _ ? r & 7 : u ? 5 : 7);
    let x = u ? 6 : 5, w = 0;
    const p = (I, K, H) => {
      const te = [];
      for (let le = 0; le < K; le++)
        for (let Z = le ? 0 : 1; Z * K < I * (K - le); Z++) {
          const ee = t[x + (w >> 1)] >> ((w++ & 1) << 2) & 15;
          te.push((ee / 7.5 - 1) * H);
        }
      return te;
    }, k = p(h, m, i), M = p(3, 3, c * 1.25), R = p(3, 3, d * 1.25), O = h / m, D = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), T = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), z = document.createElement("canvas");
    z.width = D, z.height = T;
    const F = z.getContext("2d", { willReadFrequently: !0 }), j = F.createImageData(D, T), E = [], C = [];
    for (let I = 0, K = 0; I < T; I++)
      for (let H = 0; H < D; H++, K += 4) {
        let te = s, le = o, Z = l;
        for (let Y = 0; Y < h; Y++) E[Y] = Math.cos(Math.PI / D * (H + 0.5) * Y);
        for (let Y = 0; Y < m; Y++) C[Y] = Math.cos(Math.PI / T * (I + 0.5) * Y);
        for (let Y = 0, Q = 0; Y < m; Y++)
          for (let J = Y ? 0 : 1; J * m < h * (m - Y); J++, Q++)
            te += k[Q] * E[J] * C[Y] * 2;
        for (let Y = 0, Q = 0; Y < 3; Y++)
          for (let J = Y ? 0 : 1; J < 3 - Y; J++, Q++) {
            const fe = E[J] * C[Y] * 2;
            le += M[Q] * fe, Z += R[Q] * fe;
          }
        const ee = te - 2 / 3 * le, de = (3 * te - ee + Z) / 2, q = de - Z;
        j.data[K] = Math.max(0, Math.min(255, Math.round(255 * de))), j.data[K + 1] = Math.max(0, Math.min(255, Math.round(255 * q))), j.data[K + 2] = Math.max(0, Math.min(255, Math.round(255 * ee))), j.data[K + 3] = 255;
      }
    return F.putImageData(j, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var Lg = /* @__PURE__ */ S("<span> </span>"), Ng = /* @__PURE__ */ S('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Ig = /* @__PURE__ */ S('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Dg(n, t) {
  Dt(t, !0);
  const a = /* @__PURE__ */ W(() => [
    t.best && "Best",
    Jo(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Ig();
  let s, o;
  var l = f(r), i = f(l), u = v(l, 2);
  St(u, 20, () => e(a), (m) => m, (m, x) => {
    var w = Lg();
    let p;
    var k = f(w);
    N(
      (M) => {
        p = Ue(w, 1, "svelte-1q5l86f", null, p, M), L(k, x);
      },
      [
        () => ({ best: x === "Best", hint: x === Jo(t.shot) })
      ]
    ), b(m, w);
  });
  var c = v(u, 2), d = f(c);
  {
    var _ = (m) => {
      var x = fn("Discard");
      b(m, x);
    }, h = (m) => {
      var x = Ng(), w = Xe(x), p = f(w);
      N(() => L(p, t.shot.old ? "Turned down before" : "Discarded")), b(m, x);
    };
    G(d, (m) => {
      t.kept ? m(_) : m(h, -1);
    });
  }
  N(
    (m, x) => {
      s = Ue(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ge(r, "data-shot", t.shot.s), ge(r, "data-at", t.box.index), o = Vt(r, "", o, m), ge(l, "aria-label", t.shot.files[0]), ge(i, "src", x), ge(c, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Pi(t.shot.th)})` : null
      }),
      () => $l(t.shot)
    ]
  ), X("contextmenu", r, function(...m) {
    t.onmenu?.apply(this, m);
  }), X("click", l, function(...m) {
    t.onopen?.apply(this, m);
  }), X("click", c, function(...m) {
    t.onflip?.apply(this, m);
  }), b(n, r), jt();
}
qt(["contextmenu", "click"]);
var jg = /* @__PURE__ */ S('<span class="hint svelte-nogjv9"> </span>'), Fg = /* @__PURE__ */ S('<img alt="" decoding="sync" draggable="false"/>'), Bg = /* @__PURE__ */ S('<figcaption class="svelte-nogjv9">New</figcaption>'), Hg = /* @__PURE__ */ S('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), qg = /* @__PURE__ */ S('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Wg = /* @__PURE__ */ S('<span class="best svelte-nogjv9">Best</span> ', 1), Yg = /* @__PURE__ */ S('<span class="which svelte-nogjv9"><!> alike</span>'), Ug = /* @__PURE__ */ S('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Kg = /* @__PURE__ */ S('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Gg(n, t) {
  Dt(t, !0);
  const a = 15, r = /* @__PURE__ */ W(() => t.members[t.index]), s = /* @__PURE__ */ W(() => e(r).twin ?? t.group.find((ue) => ue.twin)?.twin), o = /* @__PURE__ */ W(() => {
    const ue = t.members.findIndex((Ke) => Ke.g === e(r).g), me = t.members.filter((Ke) => Ke.g === e(r).g).length, Ve = me > a ? t.index : ue + Math.floor((me - 1) / 2), $e = Math.max(0, Math.min(Ve - Math.floor(a / 2), t.members.length - a));
    return t.members.slice($e, $e + a).map((Ke, Ce) => ({ item: Ke, at: $e + Ce }));
  }), l = /* @__PURE__ */ W(() => t.members.map((ue, me) => ({ item: ue, at: me })).filter(({ item: ue, at: me }) => Math.abs(me - t.index) < 2 || ue.g === e(r).g && Math.abs(me - t.index) < 12));
  let i = /* @__PURE__ */ V(0), u = /* @__PURE__ */ V(0);
  function c(ue) {
    if (!ue.w || !ue.h) return { w: e(i), h: e(u) };
    const me = Math.min(e(i) / ue.w, e(u) / ue.h);
    return { w: Math.round(ue.w * me), h: Math.round(ue.h * me) };
  }
  let d = /* @__PURE__ */ V(null);
  zt(() => {
    e(d).showModal(), e(d).focus();
  });
  let _ = /* @__PURE__ */ V(null);
  zt(() => {
    t.index, e(_)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = Kg(), m = f(h), x = f(m), w = f(x), p = v(x, 2), k = f(p), M = v(p, 2);
  {
    var R = (ue) => {
      var me = jg(), Ve = f(me);
      N(($e) => L(Ve, $e), [() => Jo(e(r))]), b(ue, me);
    }, O = /* @__PURE__ */ W(() => Jo(e(r)));
    G(M, (ue) => {
      e(O) && ue(R);
    });
  }
  var D = v(M, 4), T = f(D), z = v(D, 2);
  Pn(z, (ue) => zn?.(ue));
  var F = v(m, 2), j = f(F);
  Pn(j, (ue) => zn?.(ue));
  var E = v(j, 2);
  let C;
  var I = f(E);
  St(I, 21, () => e(l), ({ item: ue, at: me }) => ue.s, (ue, me) => {
    let Ve = () => e(me).item, $e = () => e(me).at;
    const Ke = /* @__PURE__ */ W(() => c(Ve()));
    var Ce = Fg();
    let Qe, Ee;
    N(
      (Je, ot) => {
        ge(Ce, "src", Je), Qe = Ue(Ce, 1, "svelte-nogjv9", null, Qe, { now: $e() === t.index }), Ee = Vt(Ce, "", Ee, ot);
      },
      [
        () => sg(Ve()),
        () => ({
          width: `${e(Ke).w ?? ""}px`,
          height: `${e(Ke).h ?? ""}px`,
          "background-image": `url(${$l(Ve()) ?? ""})`
        })
      ]
    ), b(ue, Ce);
  });
  var K = v(I, 2);
  {
    var H = (ue) => {
      var me = Bg();
      b(ue, me);
    };
    G(K, (ue) => {
      e(s) && ue(H);
    });
  }
  var te = v(E, 2);
  {
    var le = (ue) => {
      const me = /* @__PURE__ */ W(() => c(e(s)));
      var Ve = Hg(), $e = f(Ve), Ke = f($e);
      let Ce;
      var Qe = v($e, 2), Ee = f(Qe);
      N(
        (Je) => {
          ge(Ke, "src", `/d/${e(s).s ?? ""}.webp?now`), Ce = Vt(Ke, "", Ce, {
            width: `${e(me).w ?? ""}px`,
            height: `${e(me).h ?? ""}px`
          }), L(Ee, `Already in your library${Je ?? ""}`);
        },
        [
          () => e(s).t ? `, ${ei(e(s).t.slice(0, 10))}` : ""
        ]
      ), b(ue, Ve);
    };
    G(te, (ue) => {
      e(s) && ue(le);
    });
  }
  var Z = v(te, 2);
  Pn(Z, (ue) => zn?.(ue));
  var ee = v(F, 2), de = f(ee);
  St(de, 21, () => e(o), ({ item: ue, at: me }) => ue.s, (ue, me) => {
    let Ve = () => e(me).item, $e = () => e(me).at;
    var Ke = qg();
    let Ce;
    var Qe = f(Ke);
    N(
      (Ee) => {
        Ce = Ue(Ke, 1, "small svelte-nogjv9", null, Ce, {
          now: $e() === t.index,
          out: !t.kept[Ve().s],
          linked: $e() > 0 && t.members[$e() - 1].g === Ve().g
        }), ge(Ke, "aria-label", Ve().files[0]), ge(Qe, "src", Ee);
      },
      [() => $l(Ve())]
    ), X("click", Ke, () => t.ongo($e() - t.index)), b(ue, Ke);
  }), Kn(de, (ue) => g(_, ue), () => e(_));
  var q = v(de, 2), Y = f(q);
  {
    var Q = (ue) => {
      var me = Yg(), Ve = f(me);
      {
        var $e = (Ce) => {
          var Qe = Wg(), Ee = v(Xe(Qe));
          N(() => L(Ee, ` of ${t.group.length ?? ""}`)), b(Ce, Qe);
        }, Ke = (Ce) => {
          var Qe = fn();
          N((Ee) => L(Qe, `${Ee ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), b(Ce, Qe);
        };
        G(Ve, (Ce) => {
          t.best ? Ce($e) : Ce(Ke, -1);
        });
      }
      b(ue, me);
    };
    G(Y, (ue) => {
      t.group.length > 1 && ue(Q);
    });
  }
  var J = v(Y, 2);
  let fe;
  var ke = f(J), ve = v(J, 2), ce = f(ve), _e = v(ce), Be = f(_e), ne = v(ve, 2);
  {
    var be = (ue) => {
      var me = Ug();
      X("click", me, function(...Ve) {
        t.onbest?.apply(this, Ve);
      }), b(ue, me);
    };
    G(ne, (ue) => {
      t.group.length > 1 && ue(be);
    });
  }
  Pn(q, (ue) => zn?.(ue)), Kn(h, (ue) => g(d, ue), () => e(d)), N(
    (ue, me, Ve, $e) => {
      ge(h, "aria-label", e(r).files[0]), L(w, ue), L(k, `${me ?? ""}${Ve ?? ""} · ${$e ?? ""}`), L(T, `${t.index + 1} of ${t.members.length ?? ""}`), j.disabled = t.index === 0, C = Ue(E, 1, "svelte-nogjv9", null, C, { out: !t.kept[e(r).s] }), Z.disabled = t.index === t.members.length - 1, fe = Ue(J, 1, "state svelte-nogjv9", null, fe, { gone: !t.kept[e(r).s] }), L(ke, t.kept[e(r).s] ? "Keeping" : "Discarded"), L(ce, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), L(Be, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => ei(wd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => ta(e(r).bytes)
    ]
  ), Ot("cancel", h, (ue) => {
    ue.preventDefault(), t.onclose();
  }), Ot("wheel", h, (ue) => ue.preventDefault()), X("click", z, function(...ue) {
    t.onclose?.apply(this, ue);
  }), X("click", j, () => t.ongo(-1)), Nr(I, "clientWidth", (ue) => g(i, ue)), Nr(I, "clientHeight", (ue) => g(u, ue)), X("click", Z, () => t.ongo(1)), X("click", ve, function(...ue) {
    t.onflip?.apply(this, ue);
  }), b(n, h), jt();
}
qt(["click"]);
var Xg = /* @__PURE__ */ S('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Vg = /* @__PURE__ */ S('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Jg = /* @__PURE__ */ S('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Zg = /* @__PURE__ */ S("<div><!></div>"), Qg = /* @__PURE__ */ S('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), $g = /* @__PURE__ */ S('<div class="row svelte-1bn1j5r"><!> <!></div>'), ep = /* @__PURE__ */ S('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), tp = /* @__PURE__ */ S('<p class="empty svelte-1bn1j5r"> </p>'), np = /* @__PURE__ */ S('<p class="error svelte-1bn1j5r" role="alert"> </p>'), ap = /* @__PURE__ */ S('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), pc = /* @__PURE__ */ S("<li> </li>"), rp = /* @__PURE__ */ S('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), sp = /* @__PURE__ */ S("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), op = /* @__PURE__ */ S('<kbd class="svelte-1bn1j5r"> </kbd>'), lp = /* @__PURE__ */ S('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), ip = /* @__PURE__ */ S('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), cp = /* @__PURE__ */ S('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function up(n, t) {
  Dt(t, !0);
  let a = se(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ V([]), o = /* @__PURE__ */ V(Yt({})), l = /* @__PURE__ */ V(!1), i = /* @__PURE__ */ V(""), u = /* @__PURE__ */ V("all"), c = /* @__PURE__ */ V([]), d = /* @__PURE__ */ V(
    0
    // what a key acts on
  ), _ = /* @__PURE__ */ V(
    !1
    // drawn round it once a key has been used
  ), h = !1, m = /* @__PURE__ */ V(!1), x = /* @__PURE__ */ V(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ V([]), p = /* @__PURE__ */ V(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ V(0), M = /* @__PURE__ */ V(0), R = /* @__PURE__ */ V(800), O = /* @__PURE__ */ V(56);
  const D = /* @__PURE__ */ W(() => Sd(e(s))), T = /* @__PURE__ */ W(() => new Set([...e(D).values()].filter((ie) => ie.length > 1).map((ie) => Ml(ie).s))), z = /* @__PURE__ */ W(() => Rg(e(c), e(k))), F = /* @__PURE__ */ W(() => e(z).rows.filter((ie) => ie.top + ie.height > e(M) - r && ie.top < e(M) + e(R) + r)), j = /* @__PURE__ */ W(() => {
    const ie = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ae of e(s))
      e(o)[ae.s] ? (ie.keeping += 1, ie.bytes += ae.bytes, ae.k === "video" && (ie.videos += 1)) : ae.old || (ie.discarding += 1);
    return ie;
  }), E = /* @__PURE__ */ W(() => ni(e(j).keeping - e(j).videos, e(j).videos)), C = /* @__PURE__ */ W(() => Object.keys(Fo).map((ie) => [
    ie,
    e(s).reduce((ae, Ae) => ae + (Fo[ie].has(Ae, e(D), e(o)) ? 1 : 0), 0)
  ]));
  async function I() {
    try {
      g(s, Og((await Ta.shots()).shots)), g(o, Object.fromEntries(e(s).map((ie) => [ie.s, ie.keep])), !0), e(l) ? g(c, gc(e(u), e(s), e(o))) : await le(H.view ?? e(u)), g(l, !0);
    } catch (ie) {
      g(i, ie.message, !0);
    }
  }
  const K = "photos.import.places";
  let H = {};
  const te = () => {
    e(l) && (H = {
      ...H,
      of: t.batch.created_at,
      view: e(u),
      [e(u)]: scrollY
    }, sessionStorage.setItem(K, JSON.stringify(H)));
  };
  _n(() => {
    const ie = JSON.parse(sessionStorage.getItem(K) ?? "{}");
    ie.of === t.batch.created_at && (H = ie), I();
  });
  async function le(ie) {
    te();
    const ae = ie === e(u) && e(l) ? 0 : H[ie] ?? 0;
    g(u, ie, !0), g(c, gc(ie, e(s), e(o), e(D))), g(d, 0), g(_, h = !1, !0), await Lr(), scrollTo(0, ae);
  }
  let Z = Promise.resolve();
  function ee(ie) {
    for (const [ae, Ae] of ie) e(o)[ae] = Ae;
    Z = Z.then(async () => {
      try {
        for (const ae of [!0, !1]) {
          const Ae = ie.filter((De) => De[1] === ae).map((De) => De[0]);
          Ae.length && await Ta.choose(ae ? "keep" : "discard", Ae);
        }
        g(i, "");
      } catch (ae) {
        await I(), g(i, `That was not saved. ${ae.message}`);
      }
    });
  }
  function de(ie) {
    const ae = ie.filter(([Ae, De]) => e(o)[Ae.s] !== De).map(([Ae, De]) => [Ae.s, De]);
    return ae.length ? (g(w, [
      ...e(w),
      ae.map(([Ae, De]) => [Ae, !De])
    ]), ee(ae), !0) : !1;
  }
  function q() {
    const ie = e(w).at(-1);
    if (!ie) return;
    g(w, e(w).slice(0, -1)), ee(ie);
    const ae = e(c).findIndex((Ae) => Ae.s === ie[0][0]);
    ae >= 0 && ke(ae);
  }
  const Y = (ie, ae) => de(e(D).get(ie).map((Ae) => [Ae, ae]));
  function Q(ie) {
    const ae = Ml(e(D).get(ie));
    de(e(D).get(ie).map((Ae) => [Ae, Ae === ae])), e(m) && e(c).includes(ae) && ke(e(c).indexOf(ae));
  }
  function J(ie) {
    g(d, ie, !0), h = g(m, !0);
  }
  function fe(ie) {
    const ae = [
      { label: "Open", run: () => J(e(c).indexOf(ie)) },
      {
        label: e(o)[ie.s] ? "Discard" : "Keep",
        run: () => de([[ie, !e(o)[ie.s]]])
      }
    ];
    return e(D).get(ie.g).length < 2 ? ae : [
      ...ae,
      {
        label: "Keep only the best alike",
        run: () => Q(ie.g)
      },
      { label: "Keep all alike", run: () => Y(ie.g, !0) },
      { label: "Discard all alike", run: () => Y(ie.g, !1) }
    ];
  }
  async function ke(ie) {
    g(d, Math.min(Math.max(ie, 0), e(c).length - 1), !0), g(_, h = !0, !0), e(
      m
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Lr();
    const ae = ve(e(d));
    if (!ae) return;
    const Ae = e(O) + 30;
    ae.top < scrollY ? scrollTo({ top: ae.top - 12 }) : ae.top + ae.height + Ae > scrollY + innerHeight - 90 && scrollTo({ top: ae.top + ae.height + Ae - innerHeight + 90 });
  }
  const ve = (ie) => e(z).rows.find((ae) => ae.tiles?.some((Ae) => Ae.index === ie));
  function ce() {
    const ie = ve(e(d)), ae = ie && ie.top + e(O) + 30 - scrollY;
    return h && ie && ae + ie.height > e(O) && ae < innerHeight;
  }
  function _e(ie) {
    if (!ie.movementX && !ie.movementY) return;
    const ae = ie.target.closest("[data-shot]");
    ae && (g(d, Number(ae.dataset.at), !0), h = !0, g(_, !1));
  }
  function Be(ie) {
    if (e(x) || e(p) || !e(c).length || ie.altKey || ie.metaKey) return;
    const ae = ie.key.length === 1 ? ie.key.toLowerCase() : ie.key, Ae = e(c)[e(d)];
    if (ie.ctrlKey) {
      if (ae !== "z") return;
      q();
    } else if (ae === "Escape") g(m, !1);
    else if (ae === "?") g(x, "keys");
    else if (ae === "u") q();
    else {
      if ((ae === "Enter" || ae === " ") && ie.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (ne.has(ae)) {
        if (!e(m) && !ce()) ke(ue());
        else if (e(m) && (ae === "ArrowUp" || ae === "ArrowDown"))
          ke(zg(e(c), e(d), ae === "ArrowDown" ? 1 : -1));
        else if (ae.startsWith("Arrow")) ke(Pg(e(z).rows, e(d), ae));
        else if (ae === "Enter" || ae === " ")
          g(m, !e(m)), g(_, !0);
        else if (ae === "a") Y(Ae.g, !0);
        else if (ae === "b") Q(Ae.g);
        else if (ae === "k") de([[Ae, !0]]);
        else if ((ae === "x" || ae === "Delete") && ie.shiftKey) Y(Ae.g, !1);
        else if (ae === "x" || ae === "Delete") {
          const De = e(o)[Ae.s];
          de([[Ae, !De]]), De && e(m) && ke(e(d) + 1);
        }
      } else return;
    }
    !e(m) && !ie.ctrlKey && ae.length === 1 && g(_, h, !0), ie.preventDefault();
  }
  const ne = /* @__PURE__ */ new Set([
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
  function be(ie) {
    const ae = ie.filter((Ae) => e(c)[Ae].k === "video").length;
    return ni(ie.length - ae, ae);
  }
  function ue() {
    return e(z).rows.find((ae) => ae.tiles?.some((Ae) => Ae.index !== void 0) && ae.top >= scrollY)?.tiles.find((ae) => ae.index !== void 0).index ?? 0;
  }
  function me(ie) {
    const ae = e(D).get(ie.g), Ae = ae.filter((ct) => e(o)[ct.s]), De = ie.size < ae.length ? `${ie.size} of ${ae.length} alike` : `${ae.length} alike`;
    return {
      several: ae.length > 1,
      says: ae.length > 1 ? De : "Like one you have",
      twin: ae.length > 1 && ae.some((ct) => ct.twin) ? "and like one you have" : "",
      keeping: Ae.length < ae.length ? `keeping ${Ae.length ? ft(Ae.length) : "none"}` : "",
      best: Ae.length === 1 && Ae[0] === Ml(ae),
      all: Ae.length === ae.length,
      none: !Ae.length
    };
  }
  var Ve = cp();
  Ot("keydown", mn, Be), Ot("pagehide", mn, te);
  var $e = Xe(Ve);
  Mo($e, {
    wide: !0,
    get height() {
      return e(O);
    },
    set height(ie) {
      g(O, ie, !0);
    },
    children: (ie, ae) => {
      var Ae = ea(), De = Xe(Ae);
      St(De, 17, () => e(C), ([ct, xt]) => ct, (ct, xt) => {
        var qe = /* @__PURE__ */ W(() => cs(e(xt), 2));
        let Le = () => e(qe)[0], ut = () => e(qe)[1];
        var mt = ea(), Mt = Xe(mt);
        {
          var vt = ($) => {
            var xe = Xg();
            let He;
            var et = f(xe), _t = v(et), bt = f(_t);
            N(
              (lt) => {
                He = Ue(xe, 1, "menu", null, He, { on: e(u) === Le() }), ge(xe, "aria-pressed", e(u) === Le()), L(et, `${Fo[Le()].label ?? ""} `), L(bt, lt);
              },
              [() => ft(ut())]
            ), X("click", xe, () => le(Le())), b($, xe);
          };
          G(Mt, ($) => {
            (ut() || Le() === "all" || Le() === e(u)) && $(vt);
          });
        }
        b(ct, mt);
      }), b(ie, Ae);
    },
    $$slots: { default: !0 }
  });
  var Ke = v($e, 2);
  let Ce;
  var Qe = f(Ke);
  let Ee;
  St(Qe, 21, () => e(F), (ie) => ie.top, (ie, ae) => {
    var Ae = ea(), De = Xe(Ae);
    {
      var ct = (qe) => {
        var Le = $g();
        let ut;
        var mt = f(Le);
        St(mt, 17, () => e(ae).panels, (vt) => vt.x, (vt, $) => {
          var xe = Zg();
          let He, et;
          var _t = f(xe);
          {
            var bt = (lt) => {
              const Tt = /* @__PURE__ */ W(() => me(e($)));
              var Ne = Jg(), gt = Xe(Ne), Nt = f(gt), Pt = f(Nt), kt = v(Nt, 2);
              {
                var Se = (Pe) => {
                  var rt = fn();
                  N((it) => L(rt, it), [
                    () => [e(Tt).twin, e(Tt).keeping].filter(Boolean).join(", ")
                  ]), b(Pe, rt);
                };
                G(kt, (Pe) => {
                  e($).w > 480 && Pe(Se);
                });
              }
              var Oe = v(gt, 2);
              {
                var Ge = (Pe) => {
                  var rt = Vg(), it = Xe(rt), tt = v(it, 2), wt = v(tt, 2);
                  N(() => {
                    it.disabled = e(Tt).best, tt.disabled = e(Tt).all, wt.disabled = e(Tt).none;
                  }), X("click", it, () => Q(e($).g)), X("click", tt, () => Y(e($).g, !0)), X("click", wt, () => Y(e($).g, !1)), b(Pe, rt);
                };
                G(Oe, (Pe) => {
                  e(Tt).several && Pe(Ge);
                });
              }
              N(() => L(Pt, e(Tt).says)), b(lt, Ne);
            };
            G(_t, (lt) => {
              e($).label && lt(bt);
            });
          }
          N(() => {
            He = Ue(xe, 1, "panel svelte-1bn1j5r", null, He, { first: e($).label, last: e($).last }), et = Vt(xe, "", et, {
              left: `${e($).x ?? ""}px`,
              width: `${e($).w ?? ""}px`,
              height: `${e($).h ?? ""}px`
            });
          }), b(vt, xe);
        });
        var Mt = v(mt, 2);
        St(Mt, 17, () => e(ae).tiles, (vt) => vt.twin ? `twin ${vt.x}` : e(c)[vt.index].s, (vt, $) => {
          var xe = ea(), He = Xe(xe);
          {
            var et = (bt) => {
              var lt = Qg();
              let Tt;
              var Ne = f(lt);
              N(() => {
                Tt = Vt(lt, "", Tt, {
                  left: `${e($).x ?? ""}px`,
                  top: `${e($).y ?? ""}px`,
                  width: `${e($).w ?? ""}px`,
                  height: `${e($).h ?? ""}px`
                }), ge(Ne, "src", `/t/${e($).twin.s ?? ""}.webp?now`);
              }), b(bt, lt);
            }, _t = (bt) => {
              const lt = /* @__PURE__ */ W(() => e(c)[e($).index]);
              {
                let Tt = /* @__PURE__ */ W(() => e(T).has(e(lt).s)), Ne = /* @__PURE__ */ W(() => e(_) && e(d) === e($).index);
                Dg(bt, {
                  get shot() {
                    return e(lt);
                  },
                  get box() {
                    return e($);
                  },
                  get kept() {
                    return e(o)[e(lt).s];
                  },
                  get best() {
                    return e(Tt);
                  },
                  get focused() {
                    return e(Ne);
                  },
                  onopen: () => J(e($).index),
                  onflip: () => de([[e(lt), !e(o)[e(lt).s]]]),
                  onmenu: (gt) => {
                    gt.preventDefault(), g(d, e($).index, !0), g(p, { x: gt.clientX, y: gt.clientY, shot: e(lt) });
                  }
                });
              }
            };
            G(He, (bt) => {
              e($).twin ? bt(et) : bt(_t, -1);
            });
          }
          b(vt, xe);
        }), N(() => ut = Vt(Le, "", ut, {
          top: `${e(ae).top ?? ""}px`,
          height: `${e(ae).height ?? ""}px`
        })), b(qe, Le);
      }, xt = (qe) => {
        var Le = ep();
        let ut;
        var mt = f(Le), Mt = v(mt), vt = f(Mt);
        N(
          ($, xe) => {
            ut = Vt(Le, "", ut, { top: `${e(ae).top ?? ""}px` }), L(mt, `${$ ?? ""} `), L(vt, xe);
          },
          [
            () => ei(e(ae).day),
            () => be(e(ae).indices)
          ]
        ), b(qe, Le);
      };
      G(De, (qe) => {
        e(ae).tiles ? qe(ct) : qe(xt, -1);
      });
    }
    b(ie, Ae);
  });
  var Je = v(Qe, 2);
  {
    var ot = (ie) => {
      var ae = tp(), Ae = f(ae);
      N(() => L(Ae, e(u) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), b(ie, ae);
    };
    G(Je, (ie) => {
      e(l) && !e(c).length && ie(ot);
    });
  }
  var yt = v(Ke, 2);
  {
    var Ie = (ie) => {
      var ae = ap(), Ae = f(ae);
      {
        var De = (bt) => {
          var lt = np(), Tt = f(lt);
          N(() => L(Tt, e(i) || a())), b(bt, lt);
        };
        G(Ae, (bt) => {
          (e(i) || a()) && bt(De);
        });
      }
      var ct = v(Ae, 2), xt = f(ct);
      let qe;
      var Le = v(f(xt)), ut = f(Le), mt = v(Le, 4);
      let Mt;
      var vt = f(mt), $ = v(xt, 2), xe = v($, 2), He = v(xe, 2), et = v(He, 2), _t = f(et);
      Pn(ct, (bt) => zn?.(bt)), N(
        (bt, lt, Tt) => {
          qe = Vt(xt, "", qe, bt), L(ut, lt), Mt = Ue(mt, 1, "svelte-1bn1j5r", null, Mt, { some: e(j).discarding }), L(vt, Tt), He.disabled = !e(w).length, et.disabled = !e(l), L(_t, e(E) ? `Add ${e(E)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ft(e(s).length).length ?? ""}ch` }),
          () => ft(e(j).keeping),
          () => ft(e(j).discarding)
        ]
      ), X("click", $, () => g(x, "cancel")), X("click", xe, () => g(x, "keys")), X("click", He, q), X("click", et, () => g(x, "add")), b(ie, ae);
    };
    G(yt, (ie) => {
      (e(l) || e(i)) && ie(Ie);
    });
  }
  var Ze = v(yt, 2);
  {
    var pe = (ie) => {
      {
        let ae = /* @__PURE__ */ W(() => fe(e(p).shot));
        Ri(ie, {
          get x() {
            return e(p).x;
          },
          get y() {
            return e(p).y;
          },
          get items() {
            return e(ae);
          },
          onclose: () => g(p, null)
        });
      }
    };
    G(Ze, (ie) => {
      e(p) && ie(pe);
    });
  }
  var ye = v(Ze, 2);
  {
    var Te = (ie) => {
      const ae = /* @__PURE__ */ W(() => e(D).get(e(c)[e(d)].g));
      {
        let Ae = /* @__PURE__ */ W(() => e(T).has(e(c)[e(d)].s));
        Gg(ie, {
          get members() {
            return e(c);
          },
          get index() {
            return e(d);
          },
          get kept() {
            return e(o);
          },
          get best() {
            return e(Ae);
          },
          get group() {
            return e(ae);
          },
          ongo: (De) => ke(e(d) + De),
          onflip: () => de([
            [
              e(c)[e(d)],
              !e(o)[e(c)[e(d)].s]
            ]
          ]),
          onbest: () => Q(e(c)[e(d)].g),
          onclose: () => g(m, !1)
        });
      }
    };
    G(ye, (ie) => {
      e(m) && e(c)[e(d)] && ie(Te);
    });
  }
  var je = v(ye, 2);
  {
    var at = (ie) => {
      {
        let ae = /* @__PURE__ */ W(() => e(E) ? `Add ${e(E)}?` : "Finish without adding any?"), Ae = /* @__PURE__ */ W(() => e(E) ? `Add ${e(E)}` : "Finish");
        Sl(ie, {
          get title() {
            return e(ae);
          },
          get yes() {
            return e(Ae);
          },
          onno: () => g(x, ""),
          onyes: async () => {
            g(x, ""), await Z, t.onadd();
          },
          children: (De, ct) => {
            var xt = rp(), qe = f(xt);
            {
              var Le = (xe) => {
                var He = pc(), et = f(He);
                N((_t) => L(et, `${_t ?? ""} will be copied into the library.`), [() => ta(e(j).bytes)]), b(xe, He);
              };
              G(qe, (xe) => {
                e(E) && xe(Le);
              });
            }
            var ut = v(qe, 2);
            {
              var mt = (xe) => {
                var He = pc(), et = f(He);
                N((_t) => L(et, `The ${_t ?? ""} discarded will be remembered as turned down.`), [() => ft(e(j).discarding)]), b(xe, He);
              };
              G(ut, (xe) => {
                e(j).discarding && xe(mt);
              });
            }
            var Mt = v(ut, 2), vt = v(f(Mt)), $ = f(vt);
            N(
              (xe) => {
                ge(vt, "title", t.batch.source), L($, xe);
              },
              [() => fl(t.batch.source)]
            ), b(De, xt);
          },
          $$slots: { default: !0 }
        });
      }
    }, pt = (ie) => {
      Sl(ie, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => g(x, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (ae, Ae) => {
          var De = sp();
          b(ae, De);
        },
        $$slots: { default: !0 }
      });
    }, Rt = (ie) => {
      Sl(ie, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => g(x, ""),
        onyes: () => g(x, ""),
        children: (ae, Ae) => {
          var De = ip(), ct = Xe(De);
          St(
            ct,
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
            ([xt, qe]) => xt,
            (xt, qe) => {
              var Le = /* @__PURE__ */ W(() => cs(qe, 2));
              let ut = () => e(Le)[0], mt = () => e(Le)[1];
              var Mt = lp(), vt = Xe(Mt);
              St(vt, 20, () => ut().split(" "), (He) => He, (He, et) => {
                var _t = op(), bt = f(_t);
                N(() => L(bt, et)), b(He, _t);
              });
              var $ = v(vt, 2), xe = f($);
              N(() => L(xe, mt())), b(xt, Mt);
            }
          ), b(ae, De);
        },
        $$slots: { default: !0 }
      });
    };
    G(je, (ie) => {
      e(x) === "add" ? ie(at) : e(x) === "cancel" ? ie(pt, 1) : e(x) === "keys" && ie(Rt, 2);
    });
  }
  N(() => {
    Ce = Vt(Ke, "", Ce, { "padding-top": `${e(O) + 30}px` }), Ee = Vt(Qe, "", Ee, { height: `${e(z).height ?? ""}px` });
  }), Wv("y", () => e(M), (ie) => g(M, ie, !0)), ud("innerHeight", (ie) => g(R, ie, !0)), X("pointermove", Qe, _e), Nr(Qe, "clientWidth", (ie) => g(k, ie)), b(n, Ve), jt();
}
qt(["click", "pointermove"]);
var dp = /* @__PURE__ */ S('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), fp = /* @__PURE__ */ S('<div class="drive none svelte-n43wxv"> </div>'), vp = /* @__PURE__ */ S('<p class="error svelte-n43wxv" role="alert"> </p>'), hp = /* @__PURE__ */ S(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function gp(n, t) {
  Dt(t, !0);
  let a = se(t, "error", 3, ""), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // until the first answer
  ), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(""), i = /* @__PURE__ */ V(""), u = /* @__PURE__ */ V(void 0);
  async function c() {
    g(s, (await Ta.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  _n(() => {
    c();
    const h = setInterval(c, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    g(o, !0), g(i, "");
    try {
      const h = (await Ta.pick()).path;
      h && (g(r, h, !0), await Lr(), e(
        u
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      g(i, h.message, !0);
    } finally {
      g(o, !1);
    }
  }
  async function _(h) {
    g(l, h, !0), g(i, ""), await t.onscan(h), g(l, "");
  }
  Ai(n, {
    title: "Where are the new photos?",
    children: (h, m) => {
      var x = hp(), w = v(Xe(x), 2);
      St(
        w,
        17,
        () => e(s) ?? [],
        (E) => E.path,
        (E, C) => {
          var I = dp(), K = v(f(I), 2), H = f(K), te = f(H), le = v(H, 2), Z = f(le), ee = v(K, 2), de = f(ee);
          N(
            (q, Y) => {
              I.disabled = !!e(l), ge(I, "title", e(C).path), L(te, e(C).label || "Card"), L(Z, `${q ?? ""} · ${Y ?? ""} on it`), L(de, e(l) === e(C).path ? "Starting…" : "Find new photos");
            },
            [
              () => fl(e(C).path, 40),
              () => ta(e(C).used)
            ]
          ), X("click", I, () => _(e(C).path)), b(E, I);
        },
        (E) => {
          var C = fp(), I = f(C);
          N(() => L(I, e(s) ? "Put a card in and it will show up here." : "")), b(E, C);
        }
      );
      var p = v(w, 2), k = v(f(p), 2), M = f(k);
      ll(M, !0);
      var R = v(M, 2), O = f(R), D = v(R, 2);
      let T;
      var z = f(D);
      Kn(D, (E) => g(u, E), () => e(u));
      var F = v(p, 2);
      {
        var j = (E) => {
          var C = vp(), I = f(C);
          N(() => L(I, e(i) || a())), b(E, C);
        };
        G(F, (E) => {
          (e(i) || a()) && E(j);
        });
      }
      N(
        (E, C) => {
          ge(M, "title", e(r)), R.disabled = e(o), L(O, e(o) ? "Choosing…" : "Choose…"), T = Ue(D, 1, "menu", null, T, E), D.disabled = C, L(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Ot("submit", p, (E) => {
        E.preventDefault(), _(e(r));
      }), gs(M, () => e(r), (E) => g(r, E)), X("click", R, d), b(h, x);
    },
    $$slots: { default: !0 }
  }), jt();
}
qt(["click"]);
var pp = /* @__PURE__ */ S('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), mp = /* @__PURE__ */ Jn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), _p = /* @__PURE__ */ S('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), bp = /* @__PURE__ */ S('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), wp = /* @__PURE__ */ S('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), yp = /* @__PURE__ */ S('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), xp = /* @__PURE__ */ S('<button class="menu">Cancel import</button>'), kp = /* @__PURE__ */ S('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Sp = /* @__PURE__ */ S('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Mp = /* @__PURE__ */ S('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Ep(n, t) {
  Dt(t, !0);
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
  ], s = /* @__PURE__ */ W(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ W(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ W(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ W(() => e(l) ? e(o).indexOf(e(l).step) : 0), u = /* @__PURE__ */ W(() => e(l)?.step === "reading" || e(l)?.step === "copying"), c = (x) => e(u) ? ta(x) : ft(x), d = /* @__PURE__ */ W(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), _ = /* @__PURE__ */ W(() => e(d) > 0.05 ? lg(e(l).left) : ""), h = /* @__PURE__ */ W(() => r.filter(([x]) => x === "new" || t.batch?.counts[x])), m = /* @__PURE__ */ W(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ W(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Ai(n, {
      get title() {
        return e(x);
      },
      children: (w, p) => {
        var k = Mp(), M = Xe(k), R = f(M), O = v(M, 2);
        {
          var D = (T) => {
            var z = Sp(), F = Xe(z);
            go(F, () => e(i), (q) => {
              var Y = pp();
              let Q;
              var J = f(Y);
              let fe;
              N(
                (ke) => {
                  Q = Ue(Y, 1, "track svelte-1p70u5a", null, Q, { unknown: t.running && !e(d) }), ge(Y, "aria-label", a[e(o)[e(i)]]), ge(Y, "aria-valuenow", ke), fe = Vt(J, "", fe, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), b(q, Y);
            });
            var j = v(F, 2), E = f(j), C = f(E), I = v(E, 2), K = f(I), H = v(j, 2);
            St(H, 22, () => e(o), (q) => q, (q, Y, Q) => {
              var J = _p();
              let fe;
              var ke = f(J), ve = f(ke);
              {
                var ce = (Be) => {
                  var ne = mp();
                  b(Be, ne);
                };
                G(ve, (Be) => {
                  e(Q) < e(i) && Be(ce);
                });
              }
              var _e = v(ke);
              N(() => {
                ge(J, "aria-current", e(Q) === e(i) ? "step" : void 0), fe = Ue(J, 1, "svelte-1p70u5a", null, fe, {
                  done: e(Q) < e(i),
                  now: e(Q) === e(i),
                  still: !t.running
                }), L(_e, ` ${a[Y] ?? ""}`);
              }), b(q, J);
            });
            var te = v(H, 2);
            {
              var le = (q) => {
                var Y = wp(), Q = f(Y), J = f(Q), fe = f(J), ke = v(J), ve = f(ke), ce = v(Q, 2);
                St(ce, 17, () => e(h), ([_e, Be]) => _e, (_e, Be) => {
                  var ne = /* @__PURE__ */ W(() => cs(e(Be), 2));
                  let be = () => e(ne)[0], ue = () => e(ne)[1];
                  var me = bp(), Ve = f(me), $e = f(Ve), Ke = v(Ve), Ce = f(Ke);
                  N(
                    (Qe) => {
                      Ue(me, 1, cl(be()), "svelte-1p70u5a"), L($e, Qe), L(Ce, ue());
                    },
                    [
                      () => t.batch?.files ? ft(t.batch.counts[be()] ?? 0) : "–"
                    ]
                  ), b(_e, me);
                }), N(
                  (_e, Be) => {
                    L(fe, _e), L(ve, `found${Be ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? ft(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${ta(t.batch.bytes)}` : ""
                  ]
                ), b(q, Y);
              };
              G(te, (q) => {
                e(s) || q(le);
              });
            }
            var Z = v(te, 2);
            {
              var ee = (q) => {
                var Y = yp(), Q = v(f(Y), 2);
                X("click", Q, function(...J) {
                  t.onstop?.apply(this, J);
                }), b(q, Y);
              }, de = (q) => {
                var Y = kp(), Q = f(Y);
                let J;
                var fe = f(Q), ke = v(Q, 2);
                {
                  var ve = (_e) => {
                    var Be = xp();
                    X("click", Be, function(...ne) {
                      t.oncancel?.apply(this, ne);
                    }), b(_e, Be);
                  };
                  G(ke, (_e) => {
                    e(s) || _e(ve);
                  });
                }
                var ce = v(ke, 2);
                N(
                  (_e) => {
                    J = Ue(Q, 1, "svelte-1p70u5a", null, J, _e), L(fe, e(m));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(m)) })
                  ]
                ), X("click", ce, function(..._e) {
                  t.oncontinue?.apply(this, _e);
                }), b(q, Y);
              };
              G(Z, (q) => {
                t.running ? q(ee) : q(de, -1);
              });
            }
            N(
              (q) => {
                L(C, `${q ?? ""} `), L(K, t.running ? e(_) : "");
              },
              [
                () => e(l)?.total ? `${c(e(l).done)} of ${c(e(l).total)}` : ""
              ]
            ), b(T, z);
          };
          G(O, (T) => {
            t.running !== "drop" && T(D);
          });
        }
        N(
          (T) => {
            ge(M, "title", t.batch?.source), L(R, `${T ?? ""} `);
          },
          [
            () => t.batch ? fl(t.batch.source, 72) : ""
          ]
        ), b(w, k);
      },
      $$slots: { default: !0 }
    });
  }
  jt();
}
qt(["click"]);
var Tp = /* @__PURE__ */ S('<p class="quiet svelte-1aecffl"> </p>'), Ap = /* @__PURE__ */ S("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Rp = /* @__PURE__ */ S('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Pp(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ V(Yt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ W(() => e(a)?.batch ?? null), i = /* @__PURE__ */ W(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function u() {
    try {
      g(a, await Ta.status(), !0), g(r, "");
    } catch (w) {
      g(r, w.message, !0);
    }
  }
  async function c(w) {
    try {
      await w(), await u();
    } catch (p) {
      await u(), g(r, p.message, !0);
    }
  }
  zt(() => {
    const w = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], p = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = w ? `${w}…` : p ?? "Add photos";
  }), _n(() => {
    let w = 0;
    const p = async () => {
      (e(a) === null || e(a).running || !e(r)) && await u(), w = setTimeout(p, e(a)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(w);
  });
  function d() {
    g(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var _ = ea(), h = Xe(_);
  {
    var m = (w) => {
      {
        let p = /* @__PURE__ */ W(() => e(a).error || e(r));
        up(w, {
          get batch() {
            return e(l);
          },
          onadd: () => c(Ta.add),
          oncancel: () => c(Ta.drop),
          get error() {
            return e(p);
          }
        });
      }
    }, x = (w) => {
      var p = Rp(), k = Xe(p);
      Mo(k, {});
      var M = v(k, 2), R = f(M);
      {
        var O = (j) => {
          var E = Tp(), C = f(E);
          N(() => L(C, e(r) || "Loading…")), b(j, E);
        }, D = (j) => {
          var E = Ap();
          b(j, E);
        }, T = (j) => {
          {
            let E = /* @__PURE__ */ W(() => e(r) || e(a).error);
            gp(j, {
              onscan: (C) => c(() => Ta.scan(C)),
              get error() {
                return e(E);
              }
            });
          }
        }, z = (j) => {
          wg(j, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, F = (j) => {
          {
            let E = /* @__PURE__ */ W(() => e(i) === "start" ? null : e(l)), C = /* @__PURE__ */ W(() => e(r) || e(a).error);
            Ep(j, {
              get batch() {
                return e(E);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(C);
              },
              onstop: () => c(Ta.stop),
              oncontinue: () => c(() => e(i) === "adding" ? Ta.add() : Ta.scan()),
              oncancel: () => c(Ta.drop)
            });
          }
        };
        G(R, (j) => {
          e(a) === null ? j(O) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? j(T, 2) : e(i) === "done" && !e(a).running ? j(z, 3) : j(F, -1) : j(D, 1);
        });
      }
      b(w, p);
    };
    G(h, (w) => {
      e(i) === "review" && !e(a).running ? w(m) : w(x, -1);
    });
  }
  b(n, _), jt();
}
class zp {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Cu(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Op = /\(.+\)/, Cp = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Lp extends zp {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = Op.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Cp.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => pv(s, "change", o)
    );
  }
}
const Bs = "G:\\photos", mc = [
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
      value: t ? `${Bs}\\${t}\\${n.key}` : `${Bs}\\${n.key}`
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
function Md(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Bs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function zi(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function Np(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const _c = { width: "wide", height: "tall", long_edge: "on the long side" };
function Qo(n) {
  const { column: t, op: a, value: r } = n;
  if (t in _c)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${_c[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function Ip(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function Ed(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && Ip(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const Po = (n, t = $t, a = $t, r = $t, s = $t) => {
  var o = Dp(), l = f(o), i = f(l), u = v(l, 2), c = f(u), d = f(c), _ = v(c, 2), h = f(_);
  N(
    (m, x) => {
      Ue(l, 1, cl(t()), "svelte-1vgp6n7"), L(i, a()), L(d, m), L(h, x);
    },
    [
      () => r() === void 0 ? "…" : ft(r()),
      () => r() === void 0 ? "" : ta(s())
    ]
  ), b(n, o);
};
var Dp = /* @__PURE__ */ S('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), jp = /* @__PURE__ */ S('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Fp(n, t) {
  Dt(t, !0);
  let a = se(t, "counts", 3, null), r = se(t, "files", 3, null), s = se(t, "filesAt", 3, null), o = se(t, "stale", 3, !1), l = se(t, "busy", 3, !1);
  const i = /* @__PURE__ */ W(() => r() === "loading");
  var u = jp(), c = f(u);
  let d;
  var _ = v(f(c), 2), h = f(_);
  Po(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var m = v(h, 2);
  Po(m, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var x = v(c, 2), w = v(f(x), 2), p = f(w);
  let k;
  var M = f(p);
  Po(M, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var R = v(M, 2);
  Po(R, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var O = v(p, 2), D = f(O), T = v(w, 2);
  let z;
  var F = f(T);
  {
    var j = (K) => {
      var H = fn("This can take half a minute.");
      b(K, H);
    }, E = (K) => {
      var H = fn("Rules changed since this count. Recounting can take half a minute.");
      b(K, H);
    }, C = (K) => {
      var H = fn();
      N(() => L(H, `Saved rules only, counted at ${s() ?? ""}.`)), b(K, H);
    }, I = (K) => {
      var H = fn("Not counted yet.");
      b(K, H);
    };
    G(F, (K) => {
      e(i) ? K(j) : o() ? K(E, 1) : r() ? K(C, 2) : K(I, -1);
    });
  }
  N(() => {
    d = Ue(c, 1, "svelte-1vgp6n7", null, d, { busy: l() }), k = Ue(p, 1, "svelte-1vgp6n7", null, k, { outdated: o() || e(i) }), O.disabled = e(i), L(D, e(i) ? "Counting…" : "Recount"), z = Ue(T, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), X("click", O, function(...K) {
    t.onfiles?.apply(this, K);
  }), b(n, u), jt();
}
qt(["click"]);
function Td(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function Bp(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function Hp(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Ad(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let bc = "";
var qp = /* @__PURE__ */ S('<span class="badge"> </span>'), Wp = /* @__PURE__ */ S('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Yp = /* @__PURE__ */ S('<button class="link">Name people</button>'), Up = /* @__PURE__ */ S('<button class="link">Share</button>'), Kp = /* @__PURE__ */ S('<button class="link">Clear</button>'), Gp = /* @__PURE__ */ S('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Xp = /* @__PURE__ */ S('<span class="n"> </span>'), Vp = /* @__PURE__ */ S('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Jp = /* @__PURE__ */ S('<p class="quiet svelte-19tg5h7"> </p>'), Zp = /* @__PURE__ */ S('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Qp = /* @__PURE__ */ S('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Rd(n, t) {
  Dt(t, !0);
  let a = se(t, "dimensions", 19, () => []), r = se(t, "filters", 19, () => ({})), s = se(t, "onfilter", 3, () => {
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
    const [D, T] = [
      l[a()[O - 1]?.name],
      l[a()[O].name]
    ];
    return D !== void 0 && T !== void 0 && D !== T;
  };
  let u = /* @__PURE__ */ V(Yt(bc)), c = /* @__PURE__ */ V("");
  const d = (O) => r()[O] ?? [], _ = /* @__PURE__ */ W(() => a().find((O) => O.name === e(u)) ?? a().find((O) => d(O.name).length > 0) ?? a().find(({ one: O, options: D }) => !O && D.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ W(() => e(c).trim().toLowerCase().split(/\s+/)), m = /* @__PURE__ */ W(() => (e(_)?.options ?? []).filter((O) => e(h).every((D) => O.label.toLowerCase().includes(D))));
  function x(O) {
    g(u, bc = O, !0), g(c, "");
  }
  function w(O) {
    O.key !== "Escape" || !e(c) || (O.preventDefault(), O.stopPropagation(), g(c, ""));
  }
  var p = Qp(), k = f(p);
  St(k, 23, a, (O) => O.name, (O, D, T, z) => {
    const F = /* @__PURE__ */ W(() => d(e(D).name).length);
    var j = Wp();
    let E;
    var C = f(j), I = f(C), K = v(C, 2);
    {
      var H = (te) => {
        var le = qp(), Z = f(le);
        N(() => L(Z, e(F))), b(te, le);
      };
      G(K, (te) => {
        e(F) && te(H);
      });
    }
    N(
      (te) => {
        E = Ue(j, 1, "item kind svelte-19tg5h7", null, E, te), ge(j, "aria-selected", e(D) === e(_)), ge(j, "data-current", e(D) === e(_)), L(I, e(D).title);
      },
      [
        () => ({
          here: e(D) === e(_),
          starts: i(e(T))
        })
      ]
    ), X("click", j, () => x(e(D).name)), b(O, j);
  });
  var M = v(k, 2);
  {
    var R = (O) => {
      var D = Zp(), T = f(D), z = f(T), F = f(z), j = v(z, 2);
      {
        var E = (ee) => {
          var de = Yp();
          X("click", de, () => location.assign("/people")), b(ee, de);
        }, C = (ee) => {
          var de = Up();
          X("click", de, () => location.assign("/accounts")), b(ee, de);
        };
        G(j, (ee) => {
          e(_).name === "person" && !gn ? ee(E) : e(_).name === "person" && ls && ee(C, 1);
        });
      }
      var I = v(j, 2);
      {
        var K = (ee) => {
          var de = Kp();
          X("click", de, () => s()(e(_).name, [])), b(ee, de);
        }, H = /* @__PURE__ */ W(() => d(e(_).name).length);
        G(I, (ee) => {
          e(H) && ee(K);
        });
      }
      var te = v(T, 2);
      {
        var le = (ee) => {
          var de = Gp();
          N(() => ge(de, "aria-label", `Search ${e(_).title ?? ""}`)), X("keydown", de, w), gs(de, () => e(c), (q) => g(c, q)), b(ee, de);
        };
        G(te, (ee) => {
          e(_).options.length > o && ee(le);
        });
      }
      var Z = v(te, 2);
      St(
        Z,
        21,
        () => e(m),
        (ee) => ee.value,
        (ee, de) => {
          const q = /* @__PURE__ */ W(() => Bp(e(_), r(), e(de).value));
          var Y = Vp();
          let Q;
          var J = f(Y), fe = v(J, 2), ke = f(fe), ve = v(fe, 2);
          {
            var ce = (_e) => {
              var Be = Xp(), ne = f(Be);
              N((be) => L(ne, be), [() => ft(e(de).count)]), b(_e, Be);
            };
            G(ve, (_e) => {
              e(de).count !== null && _e(ce);
            });
          }
          N(() => {
            Q = Ue(Y, 1, "item", null, Q, { on: e(q) }), ge(Y, "role", e(_).one ? "radio" : "checkbox"), ge(Y, "aria-checked", e(q)), ge(Y, "title", e(de).label), Ue(J, 1, cl(e(_).one ? "tickmark" : "box")), L(ke, e(de).label);
          }), X("click", Y, () => s()(e(_).name, Hp(e(_), r(), e(de).value))), b(ee, Y);
        },
        (ee) => {
          var de = Jp(), q = f(de);
          N((Y) => L(q, Y), [
            () => e(c) ? `Nothing matches “${e(c).trim()}”` : "Nothing here"
          ]), b(ee, de);
        }
      ), N(() => {
        ge(D, "aria-label", e(_).title), L(F, e(_).title), ge(Z, "role", e(_).one ? "radiogroup" : null), ge(Z, "aria-label", e(_).one ? e(_).title : null);
      }), b(O, D);
    };
    G(M, (O) => {
      e(_) && O(R);
    });
  }
  b(n, p), jt();
}
qt(["click", "keydown"]);
const Pd = "photolib.mix";
function $p(n, t) {
  return n[t.name] ?? t.start;
}
function e1(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function zd(n) {
  return Object.keys(n).length > 0;
}
function wc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function yc(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function t1(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function n1() {
  try {
    const n = JSON.parse(localStorage.getItem(Pd) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function a1(n) {
  try {
    localStorage.setItem(Pd, JSON.stringify(n));
  } catch {
  }
  return n;
}
var r1 = /* @__PURE__ */ S('<button class="link">Reset</button>'), s1 = /* @__PURE__ */ S('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), o1 = /* @__PURE__ */ S('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), l1 = /* @__PURE__ */ S('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Od(n, t) {
  Dt(t, !0);
  let a = se(t, "groups", 19, () => []), r = se(t, "mix", 19, () => ({})), s = se(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ V(Yt({ ...r() }));
  const l = md((k) => s()(k), 220);
  Kv(() => l.now(Hi(e(o))));
  const i = /* @__PURE__ */ W(() => a().flatMap((k) => k.sliders));
  function u(k, M) {
    g(o, e1(e(o), k, M), !0), l(Hi(e(o)));
  }
  function c(k) {
    g(o, k, !0), l.now(k);
  }
  var d = l1(), _ = f(d), h = v(f(_), 2), m = v(h, 2);
  {
    var x = (k) => {
      var M = r1();
      X("click", M, () => c({})), b(k, M);
    }, w = /* @__PURE__ */ W(() => zd(e(o)));
    G(m, (k) => {
      e(w) && k(x);
    });
  }
  var p = v(_, 2);
  St(p, 21, a, (k) => k.title, (k, M) => {
    var R = o1(), O = f(R), D = f(O), T = v(O, 2);
    St(T, 17, () => e(M).sliders, (z) => z.name, (z, F) => {
      const j = /* @__PURE__ */ W(() => $p(e(o), e(F)));
      var E = s1();
      let C;
      var I = f(E), K = f(I), H = v(I, 2);
      let te;
      var le = f(H);
      N(
        (Z) => {
          ge(E, "title", e(F).about), C = Ue(E, 1, "svelte-1t49skv", null, C, { moved: e(F).name in e(o) }), L(K, e(F).label), te = Vt(H, "", te, { "--at": (e(j) + 100) / 200 }), vr(le, e(j)), ge(le, "aria-label", e(F).label), ge(le, "aria-valuetext", Z);
        },
        [
          () => e(j) === 0 ? "Not counted" : `${Math.abs(e(j))}% ${e(j) < 0 ? "less" : "more"}`
        ]
      ), X("input", le, (Z) => u(e(F), Z.currentTarget.valueAsNumber)), X("dblclick", le, () => u(e(F), e(F).start)), b(z, E);
    }), N(() => L(D, e(M).title)), b(k, R);
  }), X("click", h, () => c(t1(e(i)))), b(n, d), jt();
}
qt(["click", "input", "dblclick"]);
var i1 = /* @__PURE__ */ S('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function to(n, t) {
  Dt(t, !0);
  let a = se(t, "left", 3, 0), r = /* @__PURE__ */ V(null);
  _n(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = i1();
  let o;
  var l = f(s);
  So(l, () => t.children), Kn(s, (i) => g(r, i), () => e(r)), Pn(s, (i) => zn?.(i)), N(() => {
    ge(s, "aria-label", t.label), o = Vt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), X("keydown", s, function(...i) {
    vl?.apply(this, i);
  }), xa(1, s, () => Zo, () => ({ duration: 180 })), xa(2, s, () => Zo, () => ({ duration: 110 })), b(n, s), jt();
}
qt(["keydown"]);
var c1 = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), u1 = /* @__PURE__ */ S('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), d1 = /* @__PURE__ */ S('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), f1 = /* @__PURE__ */ S("<!> <!>", 1), v1 = /* @__PURE__ */ S('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), h1 = /* @__PURE__ */ S('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Cd(n, t) {
  Dt(t, !0);
  let a = se(t, "offered", 3, null), r = se(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(t, "none", 3, !1), o = se(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ W(() => a()?.levels ?? []), i = /* @__PURE__ */ W(() => t.stacking.level ?? a()?.default);
  let u = /* @__PURE__ */ V(null);
  function c(R) {
    const O = { ...t.stacking, ...R };
    r().photos > 0 ? g(u, O, !0) : o()(O);
  }
  function d(R) {
    R !== e(i) && c({ level: R === a().default ? null : R });
  }
  var _ = h1(), h = f(_), m = v(f(h), 2);
  let x;
  var w = v(h, 2);
  {
    var p = (R) => {
      var O = f1(), D = Xe(O);
      {
        var T = (j) => {
          var E = u1(), C = v(f(E), 2);
          St(C, 21, () => e(l), (H) => H.value, (H, te) => {
            var le = c1();
            let Z;
            var ee = f(le);
            N(() => {
              Z = Ue(le, 1, "segment", null, Z, { on: e(te).value === e(i) }), ge(le, "aria-checked", e(te).value === e(i)), L(ee, e(te).label);
            }), X("click", le, () => d(e(te).value)), b(H, le);
          });
          var I = v(C, 2), K = f(I);
          N((H) => L(K, H), [
            () => e(l).find((H) => H.value === e(i))?.hint ?? ""
          ]), b(j, E);
        };
        G(D, (j) => {
          e(l).length && j(T);
        });
      }
      var z = v(D, 2);
      {
        var F = (j) => {
          var E = d1();
          b(j, E);
        };
        G(z, (j) => {
          s() && j(F);
        });
      }
      b(R, O);
    };
    G(w, (R) => {
      t.stacking.on && R(p);
    });
  }
  var k = v(w, 2);
  {
    var M = (R) => {
      var O = v1(), D = f(O), T = f(D), z = v(D, 2), F = f(z), j = v(F, 2);
      N(
        (E) => L(T, `This clears your selection of ${E ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => ft(r().photos)]
      ), X("click", F, () => g(u, null)), X("click", j, () => {
        const E = e(u);
        g(u, null), o()(E);
      }), b(R, O);
    };
    G(k, (R) => {
      e(u) && R(M);
    });
  }
  N(() => {
    ge(h, "aria-checked", t.stacking.on), x = Ue(m, 1, "switch", null, x, { on: t.stacking.on });
  }), X("click", h, () => c({ on: !t.stacking.on })), b(n, _), jt();
}
qt(["click"]);
var g1 = /* @__PURE__ */ S('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), p1 = /* @__PURE__ */ S('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), m1 = /* @__PURE__ */ S('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function Ld(n, t) {
  Dt(t, !0);
  let a = se(t, "disabled", 3, !1);
  var r = m1(), s = v(f(r), 2);
  St(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = p1(), u = f(i);
    {
      var c = (x) => {
        var w = g1();
        N(() => ge(w, "src", `/f/${e(l).face ?? ""}`)), b(x, w);
      };
      G(u, (x) => {
        e(l).face && x(c);
      });
    }
    var d = v(u, 2), _ = f(d), h = v(d, 2), m = f(h);
    N(
      (x) => {
        i.disabled = a(), L(_, `Not ${e(l).name ?? ""}`), L(m, `${x ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => ft(e(l).photos)]
    ), X("click", i, () => t.onnot(e(l))), b(o, i);
  }), b(n, r), jt();
}
qt(["click"]);
var _1 = /* @__PURE__ */ S('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function b1(n, t) {
  Dt(t, !0);
  let a = se(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ V(null);
  const o = /* @__PURE__ */ W(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  _n(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = _1();
  let i;
  var u = f(l);
  Ld(u, {
    get people() {
      return t.people;
    },
    get disabled() {
      return a();
    },
    get onnot() {
      return t.onnot;
    }
  }), Kn(l, (c) => g(s, c), () => e(s)), Pn(l, (c) => zn?.(c)), N(() => i = Vt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), X("keydown", l, function(...c) {
    vl?.apply(this, c);
  }), xa(1, l, () => Fs, () => ({ duration: 160 })), xa(2, l, () => Fs, () => ({ duration: 100 })), b(n, l), jt();
}
qt(["keydown"]);
const Cn = 4, Us = 220, Nd = 380, $o = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, xc = 384, w1 = 0.9;
function y1(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= xc ? !1 : Math.max(t, a) * r >= xc * w1;
}
const x1 = 3;
function Id(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return ($o[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function hl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Oi = 28, ri = 34, k1 = 24, el = 28, Dd = 14, kc = 6, S1 = 2, M1 = 0.375, E1 = 0.95, T1 = 2e-3, A1 = 0.01, R1 = 0.12, P1 = 960, z1 = 0.02, O1 = 800, C1 = 640, L1 = 1.5, N1 = 3, I1 = [1, 0.9, 0.8, 0.7], jd = 76, Sc = 48, Yn = (n) => n.t ?? 0;
function si(n, t, a) {
  return t === 0 || Yn(n[t]) !== Yn(n[t - 1]) ? !0 : Ir(n, t, a) !== Ir(n, t - 1, a);
}
const Ci = 8;
function Ir(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Ci && s < n.length && Yn(n[s]) === Yn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Mc = 2 ** 20;
function D1(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), u = new Int32Array(l.length), c = t > 0 && t < n.length && Yn(n[t]) !== Yn(n[t - 1]);
  let d = s && t > 0 && !c ? Ir(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const m = Math.round(hl(n[h]) * Mc) / Mc, x = s ? Ir(n, h, s) : d;
    l[h - t + 1] = l[h - t] + m, i[h - t + 1] = i[h - t] + m * Id(r, n[h]), u[h - t + 1] = u[h - t] + (x === d ? 0 : 1), d = x;
  }
  const _ = (h, m) => u[m - t] - u[h - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, m) => l[m - t] - l[h - t],
    /** How many days start from `a` up to `b`. */
    started: _,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => _(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, m) {
      const x = _(h + 1, m), w = o ? (el + Cn) * _(h, m) + Dd * x : (Oi - Cn) * x;
      return (a - Cn * (m - h - 1) - w + i[m - t] - i[h - t]) / (l[m - t] - l[h - t]);
    }
  };
}
function j1(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const u = t - n, c = new Uint8Array(u);
  for (let w = n, p; w < t; w = p) {
    for (p = w + 1; p < t && !l(p); ) p++;
    (s || !l(w) || o(w, p) < a * E1) && c.fill(1, w - n, p - n);
  }
  const d = (w) => w === n || w === t || l(w) || c[w - n] === 1, _ = new Float64Array(u + 1).fill(1 / 0), h = new Int32Array(u + 1), m = new Uint8Array(u + 1);
  _[0] = 0;
  for (let w = n + 1; w <= t; w++) {
    if (!d(w)) continue;
    const p = w === t ? r : l(w), k = c[w - 1 - n];
    for (let M = w - 1; M >= n && !(c[M - n] !== k || k && !s && i(M + 1, w)); M--) {
      if (!d(M)) continue;
      const R = o(M, w);
      let O = Math.log(R / a) ** 2;
      if (R < a && O >= _[w - n]) break;
      let D = 0;
      if (R > a) {
        const z = T1 + (p ? A1 : R1) * (1 - a / R);
        w === t && !r ? O = 0 : !s && z < O && ([O, D] = [z, 1]);
      }
      s && !l(M) && i(M + 1, w) && (O += z1);
      const T = _[M - n] + O;
      T < _[w - n] && (_[w - n] = T, h[w - n] = M, m[w - n] = D);
    }
  }
  const x = [];
  for (let w = t; w > n; w = x[0].from) {
    const p = h[w - n];
    x.unshift({ from: p, to: w, height: o(p, w), short: m[w - n] === 1 });
  }
  return x;
}
function F1(n, t, a, r, s, o, l, i, u) {
  const c = r || !l ? n.length : n.length - Ci, d = D1(n, t, a, o, l, i), _ = a <= C1 && u >= Nd, h = _ ? a * L1 : u / (1 + M1 * u / a), m = _ ? a * N1 : O1, x = a <= P1;
  let w = t, p = t;
  for (; w < c; ) {
    for (; p < c && d.wide(w, p) * h < a * kc; ) p++;
    const k = d.wide(w, p) * h < a * kc;
    if (k && !r) break;
    const M = j1(w, p, h, k, x, d);
    k || (M.length = Math.max(1, M.length - S1));
    for (const R of M) {
      const O = R.short || R.height > m;
      s(R.from, R.to, Math.round(O ? h : R.height), O), w = R.to;
    }
  }
  return w;
}
function Bo(n, t, a, r, s, o, l = null, i = !1, u = Us) {
  for (; ; ) {
    const c = a < t.length ? Yn(t[a]) : 0;
    let d = a;
    for (; d < t.length && Yn(t[d]) === c; ) d++;
    const _ = d < t.length, h = _ ? t.slice(0, d) : t;
    if (a = B1(n, h, a, r, _ || s, o, l, i, u * I1[c]), !_) return a;
  }
}
function B1(n, t, a, r, s, o, l, i, u) {
  const c = n[n.length - 1];
  let d = c ? c.top + c.height + Cn : 0;
  return F1(t, a, r, s, (h, m, x, w = !1) => {
    const p = [];
    for (let O = h; l && O < m; O++) {
      if (!si(t, O, l)) continue;
      const D = Ir(t, O, l), z = O === 0 || Yn(t[O]) !== Yn(t[O - 1]) ? void 0 : Ir(t, O - 1, l);
      p.push({ at: O, day: D, month: z === void 0 || D?.slice(0, 7) !== z?.slice(0, 7) });
    }
    const k = Yn(t[h]), M = k > 0 && (h === 0 || Yn(t[h - 1]) !== k), R = (p.length && !i ? ri + (h > 0 && !M ? k1 : 0) : 0) + (M ? jd : 0);
    n.push({ top: d + R, height: x, from: h, to: m, lead: R, loose: w, days: p, beside: i, part: M ? k : 0 }), d += R + x + Cn;
  }, o, l, i, u);
}
function mr(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += el + Cn + (l > n.from ? Dd : 0) : l > n.from && (o += Oi - Cn));
    const i = Id(r, t[l]), u = Math.round(hl(t[l]) * (n.height - i)), c = l === n.to - 1 && !n.loose && o + u > a * 0.8 ? a - o : u;
    s.push({ index: l, x: o, w: c, dy: i }), o += c + Cn;
  }
  return s;
}
function El(n, t, a, r) {
  const s = H1(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + jd - Sc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: Sc }, ...s];
}
function H1(n, t, a, r) {
  if (!n.days.length) return [];
  const s = mr(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - Cn - el;
    return { ...o, beside: !0, leads: l === 0, x: i, w: el, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], u = n.days[l + 1], c = u ? s[u.at - n.from].x - Oi / 2 : a;
    return { ...o, x: i.x, w: c - i.x, top: n.top - ri, height: ri };
  });
}
function q1(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function lo(n, t) {
  return $o[n] ? q1(t, $o[n].steps.length) : [];
}
function Li(n, t, a, r) {
  const { steps: s, lean: o } = $o[n], l = Math.min(o, a * 0.1 / s.reduce((u, c) => u + c, 0));
  let i = 0;
  return s.slice(0, t).map((u, c) => {
    i += u;
    const d = 1 - 2 * i * l / a, _ = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: _(i), open: _(i + x1 * (c + 1) / t) };
  });
}
function Tl(n, t, a, r, s) {
  const o = Xn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const u = n[i];
    if (!(u.top > r.bottom || u.top + u.height < r.top))
      for (const c of mr(u, t, a, s))
        u.top + c.dy > r.bottom || c.x <= r.right && c.x + c.w >= r.left && l.push(c.index);
  }
  return l;
}
function Xn(n, t, a) {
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
const Hs = [95, 125, 165, Us, 290, Nd], Ni = Hs.flatMap((n, t) => t ? [Math.round(Math.sqrt(Hs[t - 1] * n)), n] : [n]);
function Os(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Ni.reduce((a, r) => t(r) < t(a) ? r : a);
}
const mo = Hs[0], Ii = Hs[Hs.length - 1], Fd = "photos.zoom";
function fo(n, t, a = Hs) {
  const r = Os(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Bd(n) {
  return 100 * Math.log(n / mo) / Math.log(Ii / mo);
}
function Hd(n) {
  return Math.round(mo * (Ii / mo) ** (n / 100));
}
function W1() {
  const n = Number(localStorage.getItem(Fd));
  return n >= mo && n <= Ii ? n : Us;
}
function Y1(n) {
  return localStorage.setItem(Fd, String(n)), n;
}
var U1 = /* @__PURE__ */ S('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), K1 = /* @__PURE__ */ S('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Ec(n, t) {
  Dt(t, !0);
  const a = (_, h = $t, m = $t, x = $t, w = $t, p = $t, k = $t, M = $t, R = $t) => {
    const O = /* @__PURE__ */ W(() => fo(t.size, h()));
    var D = U1(), T = f(D), z = f(T);
    N(() => {
      ge(D, "title", x()), ge(D, "aria-label", m()), ge(D, "aria-disabled", e(O) === null), ge(z, "x", w()), ge(z, "y", p()), ge(z, "width", k()), ge(z, "height", M()), ge(z, "rx", R());
    }), X("click", D, () => e(O) !== null && t.onzoom(e(O))), b(_, D);
  }, r = /* @__PURE__ */ W(() => Bd(t.size));
  function s(_) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[_.key];
    if (!h) return;
    _.preventDefault();
    const m = fo(t.size, h, Ni);
    m !== null && t.onzoom(m);
  }
  var o = K1(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let u;
  var c = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), N(
    (_) => {
      u = Vt(i, "", u, { "--at": e(r) / 100 }), ge(c, "aria-valuetext", `${_ ?? ""} pixels tall`), vr(c, e(r));
    },
    [() => Os(t.size)]
  ), X("keydown", c, s), X("input", c, (_) => t.onzoom(Hd(_.currentTarget.valueAsNumber))), b(n, o), jt();
}
qt(["click", "keydown", "input"]);
var G1 = /* @__PURE__ */ S('<span class="badge"> </span>'), X1 = /* @__PURE__ */ S("Filters<!>", 1), V1 = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), J1 = /* @__PURE__ */ S('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Z1 = /* @__PURE__ */ S('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Q1 = /* @__PURE__ */ S('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), $1 = /* @__PURE__ */ S('<button class="link svelte-zne36e">Clear all</button>'), em = /* @__PURE__ */ S("<div><!> <!></div>"), tm = /* @__PURE__ */ S('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), nm = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), am = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), rm = /* @__PURE__ */ S('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), sm = /* @__PURE__ */ S('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), om = /* @__PURE__ */ S('<button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Accounts</span></button>', 1), lm = /* @__PURE__ */ S('<!> <button class="item" data-item=""><span class="name">Sign out</span></button>', 1), im = /* @__PURE__ */ S('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), cm = /* @__PURE__ */ S('<div class="sorts svelte-zne36e" data-col=""><!></div>'), um = /* @__PURE__ */ S('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), dm = /* @__PURE__ */ S("<button>Stack these</button>"), fm = /* @__PURE__ */ S('<button class="menu go"> </button>'), vm = /* @__PURE__ */ S('<span class="in svelte-zne36e"> </span>'), hm = /* @__PURE__ */ S('<button><span class="name svelte-zne36e"> </span> <!></button>'), gm = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), pm = /* @__PURE__ */ S('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), mm = /* @__PURE__ */ S('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), _m = /* @__PURE__ */ S('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), bm = /* @__PURE__ */ S('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function wm(n, t) {
  Dt(t, !0);
  const a = (Ne, gt = $t, Nt) => {
    let Pt = /* @__PURE__ */ bo(() => ui(Nt?.(), !1));
    var kt = V1();
    let Se;
    var Oe = f(kt);
    {
      var Ge = (tt) => {
        var wt = fn();
        N(() => L(wt, e(Be))), b(tt, wt);
      }, Pe = (tt) => {
        var wt = fn("Style");
        b(tt, wt);
      }, rt = (tt) => {
        var wt = X1(), Bt = v(Xe(wt));
        {
          var Ft = (ht) => {
            var At = G1(), Ht = f(At);
            N(() => L(Ht, e(ne))), b(ht, At);
          };
          G(Bt, (ht) => {
            e(ne) && ht(Ft);
          });
        }
        b(tt, wt);
      }, it = (tt) => {
        var wt = fn();
        N(() => L(wt, i().on ? "Stacks" : "Stacks off")), b(tt, wt);
      };
      G(Oe, (tt) => {
        gt() === "sort" ? tt(Ge) : gt() === "mix" ? tt(Pe, 1) : gt() === "filters" ? tt(rt, 2) : tt(it, -1);
      });
    }
    N(() => {
      Se = Ue(kt, 1, "menu svelte-zne36e", null, Se, { open: e(Y) === gt(), on: e(Pt) }), ge(kt, "aria-expanded", e(Y) === gt());
    }), X("click", kt, (tt) => Qe(gt(), tt)), b(Ne, kt);
  };
  let r = se(t, "facets", 3, null), s = se(t, "filters", 19, () => ({})), o = se(t, "sort", 3, "newest"), l = se(t, "dates", 3, null), i = se(t, "stacking", 19, () => ({ on: !1, level: null })), u = se(t, "total", 3, null), c = se(t, "tiles", 3, null), d = se(t, "stacked", 3, null), _ = se(t, "loading", 3, !1), h = se(t, "day", 3, null), m = se(t, "selecting", 3, !1), x = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = se(t, "onfilter", 3, () => {
  }), p = se(t, "onsort", 3, () => {
  }), k = se(t, "mixes", 3, null), M = se(t, "mix", 19, () => ({})), R = se(t, "onmix", 3, () => {
  }), O = se(t, "ondates", 3, () => {
  }), D = se(t, "onstack", 3, () => {
  }), T = se(t, "onzoom", 3, () => {
  }), z = se(t, "onclear", 3, () => {
  }), F = se(t, "onday", 3, () => {
  }), j = se(t, "onleaveday", 3, () => {
  }), E = se(t, "onselecting", 3, () => {
  }), C = se(t, "oncopy", 3, () => {
  }), I = se(t, "ondeselect", 3, () => {
  }), K = se(t, "onstackthese", 3, null), H = se(t, "ontakeout", 3, null), te = se(t, "seeingOut", 3, !1), le = se(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), Z = se(t, "onnot", 3, () => {
  }), ee = se(t, "fixing", 3, !1), de = se(t, "ontriage", 3, () => {
  }), q = se(t, "onsignout", 3, null), Y = /* @__PURE__ */ V(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), Q = /* @__PURE__ */ V(null), J = /* @__PURE__ */ V(0), fe = /* @__PURE__ */ V(null);
  const ke = /* @__PURE__ */ W(() => c() ?? u()), ve = /* @__PURE__ */ W(() => i().on ? d() ?? 0 : 0), ce = /* @__PURE__ */ W(() => Td(r(), s())), _e = /* @__PURE__ */ W(() => r()?.sorts ?? []), Be = /* @__PURE__ */ W(() => e(_e).find((Ne) => Ne.value === o())?.label ?? o()), ne = /* @__PURE__ */ W(() => Object.values(s()).reduce((Ne, gt) => Ne + gt.length, 0)), be = /* @__PURE__ */ W(() => Ad(e(ce), s()));
  function ue(Ne) {
    w()(Ne.dimension, s()[Ne.dimension].filter((gt) => gt !== Ne.value));
  }
  let me = /* @__PURE__ */ V(!1);
  const Ve = /* @__PURE__ */ W(() => e(Y) === "filters" ? e(me) : e(be).length > 0), $e = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ke = /* @__PURE__ */ W(() => Math.min($e[e(Y)] ?? 0, e(J))), Ce = /* @__PURE__ */ W(() => Math.max(0, Math.min((e(fe)?.offsetLeft ?? 0) - 13, e(J) - e(Ke))));
  function Qe(Ne, gt) {
    g(fe, gt.currentTarget, !0), g(me, e(be).length > 0), g(Y, e(Y) === Ne ? "" : Ne, !0);
  }
  function Ee() {
    g(Y, ""), e(fe)?.focus({ preventScroll: !0 });
  }
  function Je(Ne) {
    Ne.key === "Escape" && e(Y) && Ee();
  }
  let ot = /* @__PURE__ */ V(
    0
    // of the button the list of who is selected stands over
  );
  function yt(Ne) {
    const { left: gt, width: Nt } = Ne.currentTarget.getBoundingClientRect();
    g(ot, gt + Nt / 2), Qe("who", Ne);
  }
  function Ie(Ne) {
    g(Y, ""), Z()(Ne);
  }
  function Ze(Ne) {
    e(Y) && !Ne.target.closest(".popover, [aria-haspopup]") && g(Y, "");
  }
  function pe(Ne) {
    e(Y) && !Ne.target.closest(".popover, [aria-haspopup]") && g(Y, "");
  }
  zt(() => {
    h()?.day, g(Y, "");
  }), _n(() => {
    const Ne = new ResizeObserver(([gt]) => {
      const Nt = Math.round(gt.borderBoxSize?.[0]?.blockSize ?? gt.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Nt + "px");
    });
    return Ne.observe(e(Q)), () => {
      Ne.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ye = bm();
  Ot("keydown", mn, Je), Ot("pointerdown", mn, Ze), Ot("focusin", mn, pe);
  var Te = Xe(ye), je = f(Te), at = f(je);
  let pt;
  var Rt = f(at), ie = f(Rt), ae = f(ie), Ae = v(ie, 2), De = f(Ae), ct = v(Ae, 2);
  {
    var xt = (Ne) => {
      var gt = J1(), Nt = v(Xe(gt), 2), Pt = f(Nt), kt = v(Nt, 2), Se = f(kt);
      N(
        (Oe) => {
          L(Pt, Oe), L(Se, e(ve) === 1 ? "stack" : "stacks");
        },
        [() => ft(e(ve))]
      ), b(Ne, gt);
    };
    G(ct, (Ne) => {
      e(ve) && Ne(xt);
    });
  }
  Pn(at, (Ne) => zn?.(Ne));
  var qe = v(je, 2), Le = f(qe);
  let ut;
  var mt = f(Le);
  {
    var Mt = (Ne) => {
      var gt = Z1(), Nt = Xe(gt), Pt = f(Nt), kt = v(Nt, 2), Se = f(kt), Oe = v(Se, 2), Ge = f(Oe), Pe = v(Oe, 2), rt = v(kt, 2), it = f(rt);
      a(it, () => "stacks", () => !i().on);
      var tt = v(it, 2);
      Ec(tt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var wt = v(tt, 2);
      Jl(wt, {}), N(
        (Bt, Ft, ht) => {
          ge(Se, "title", Bt), Se.disabled = !h().previous, L(Ge, Ft), ge(Pe, "title", ht), Pe.disabled = !h().next;
        },
        [
          () => h().previous ? pr(h().previous) : "No earlier photos",
          () => pr(h().day),
          () => h().next ? pr(h().next) : "No later photos"
        ]
      ), X("click", Pt, () => j()()), X("click", Se, () => F()(h().previous)), X("click", Pe, () => F()(h().next)), b(Ne, gt);
    }, vt = (Ne) => {
      var gt = tm(), Nt = Xe(gt), Pt = f(Nt);
      a(Pt, () => "sort");
      var kt = v(Pt, 2);
      {
        var Se = (Ht) => {
          {
            let Wt = /* @__PURE__ */ W(() => zd(M()));
            a(Ht, () => "mix", () => e(Wt));
          }
        };
        G(kt, (Ht) => {
          k() && Ht(Se);
        });
      }
      var Oe = v(kt, 2);
      a(Oe, () => "filters", () => e(ne) > 0);
      var Ge = v(Oe, 2);
      a(Ge, () => "stacks", () => !i().on);
      var Pe = v(Ge, 2);
      let rt;
      var it = v(Pe, 2);
      {
        var tt = (Ht) => {
          var Wt = em();
          let Sn;
          var bn = f(Wt);
          St(bn, 17, () => e(be), (Jt) => Jt.dimension + " " + Jt.value, (Jt, Zt) => {
            var Mn = Q1(), qa = f(Mn), un = f(qa);
            N(() => {
              ge(Mn, "title", `${e(Zt).title ?? ""}: ${e(Zt).label ?? ""}`), ge(Mn, "aria-label", `Remove ${e(Zt).title ?? ""}: ${e(Zt).label ?? ""}`), L(un, e(Zt).label);
            }), X("click", Mn, () => ue(e(Zt))), b(Jt, Mn);
          });
          var Zn = v(bn, 2);
          {
            var Dn = (Jt) => {
              var Zt = $1();
              X("click", Zt, () => z()()), b(Jt, Zt);
            };
            G(Zn, (Jt) => {
              e(be).length > 1 && Jt(Dn);
            });
          }
          N(() => Sn = Ue(Wt, 1, "chips svelte-zne36e", null, Sn, { waiting: !e(Ve) })), b(Ht, Wt);
        };
        G(it, (Ht) => {
          (e(be).length || e(Ve)) && Ht(tt);
        });
      }
      var wt = v(Nt, 2), Bt = f(wt);
      Ec(Bt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var Ft = v(Bt, 2);
      Jl(Ft, {});
      var ht = v(Ft, 2);
      let At;
      N(() => {
        rt = Ue(Pe, 1, "menu svelte-zne36e", null, rt, { on: m() }), ge(Pe, "aria-checked", m()), At = Ue(ht, 1, "menu round svelte-zne36e", null, At, { open: e(Y) === "more" }), ge(ht, "aria-expanded", e(Y) === "more");
      }), X("click", Pe, () => E()(!m())), X("click", ht, (Ht) => Qe("more", Ht)), b(Ne, gt);
    };
    G(mt, (Ne) => {
      h() ? Ne(Mt) : Ne(vt, -1);
    });
  }
  Pn(Le, (Ne) => zn?.(Ne));
  var $ = v(Le, 2);
  {
    var xe = (Ne) => {
      to(Ne, {
        label: "Sort",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (gt, Nt) => {
          var Pt = sm(), kt = Xe(Pt);
          St(kt, 23, () => e(_e), (Ge) => Ge.value, (Ge, Pe, rt) => {
            var it = nm();
            let tt;
            var wt = f(it), Bt = f(wt);
            N(() => {
              tt = Ue(it, 1, "item svelte-zne36e", null, tt, {
                pair: e(rt) > 0 && e(rt) % 2 === 0,
                on: e(Pe).value === o()
              }), ge(it, "aria-checked", e(Pe).value === o()), ge(it, "data-current", e(Pe).value === o()), L(Bt, e(Pe).label);
            }), X("click", it, () => {
              p()(e(Pe).value), Ee();
            }), b(Ge, it);
          });
          var Se = v(kt, 2);
          {
            var Oe = (Ge) => {
              var Pe = rm(), rt = v(f(Pe), 2);
              St(rt, 21, () => Ti, (it) => it.value, (it, tt) => {
                var wt = am();
                let Bt;
                var Ft = f(wt);
                N(() => {
                  Bt = Ue(wt, 1, "segment", null, Bt, { on: e(tt).value === l() }), ge(wt, "aria-checked", e(tt).value === l()), L(Ft, e(tt).label);
                }), X("click", wt, () => O()(e(tt).value)), b(it, wt);
              }), b(Ge, Pe);
            };
            G(Se, (Ge) => {
              l() !== null && Ge(Oe);
            });
          }
          b(gt, Pt);
        },
        $$slots: { default: !0 }
      });
    }, He = (Ne) => {
      to(Ne, {
        label: "Style",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (gt, Nt) => {
          Od(gt, {
            get groups() {
              return k();
            },
            get mix() {
              return M();
            },
            get onmix() {
              return R();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, et = (Ne) => {
      to(Ne, {
        label: "Filters",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (gt, Nt) => {
          Rd(gt, {
            get dimensions() {
              return e(ce);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return w();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, _t = (Ne) => {
      to(Ne, {
        label: "Stacks",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (gt, Nt) => {
          {
            let Pt = /* @__PURE__ */ W(() => r()?.stacking), kt = /* @__PURE__ */ W(() => !_() && u() !== null && u() === c());
            Cd(gt, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Pt);
              },
              get selected() {
                return x();
              },
              get none() {
                return e(kt);
              },
              get onstack() {
                return D();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, bt = (Ne) => {
      to(Ne, {
        label: "More",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (gt, Nt) => {
          var Pt = cm(), kt = f(Pt);
          {
            var Se = (Ge) => {
              var Pe = lm(), rt = Xe(Pe);
              {
                var it = (wt) => {
                  var Bt = om(), Ft = Xe(Bt), ht = v(Ft, 2);
                  X("click", Ft, () => location.assign("/people")), X("click", ht, () => location.assign("/accounts")), b(wt, Bt);
                };
                G(rt, (wt) => {
                  ls && wt(it);
                });
              }
              var tt = v(rt, 2);
              X("click", tt, () => q()()), b(Ge, Pe);
            }, Oe = (Ge) => {
              var Pe = im(), rt = Xe(Pe), it = v(rt, 2), tt = v(it, 2), wt = v(tt, 2);
              X("click", rt, () => location.assign("/add")), X("click", it, () => location.assign("/people")), X("click", tt, () => de()()), X("click", wt, () => location.assign("/out")), b(Ge, Pe);
            };
            G(kt, (Ge) => {
              q() ? Ge(Se) : Ge(Oe, -1);
            });
          }
          b(gt, Pt);
        },
        $$slots: { default: !0 }
      });
    };
    G($, (Ne) => {
      e(Y) === "sort" ? Ne(xe) : e(Y) === "mix" && k() ? Ne(He, 1) : e(Y) === "filters" ? Ne(et, 2) : e(Y) === "stacks" ? Ne(_t, 3) : e(Y) === "more" && Ne(bt, 4);
    });
  }
  Kn(Te, (Ne) => g(Q, Ne), () => e(Q));
  var lt = v(Te, 2);
  {
    var Tt = (Ne) => {
      var gt = _m(), Nt = Xe(gt), Pt = f(Nt);
      {
        var kt = (Pe) => {
          var rt = pm(), it = Xe(rt), tt = f(it), wt = f(tt), Bt = v(tt, 2), Ft = f(Bt), ht = v(Bt, 2);
          {
            var At = (un) => {
              var en = um(), tn = v(Xe(en), 2), na = f(tn), aa = v(tn, 2), wn = f(aa);
              N(
                (ca) => {
                  L(na, ca), L(wn, x().stacks === 1 ? "stack" : "stacks");
                },
                [() => ft(x().stacks)]
              ), b(un, en);
            };
            G(ht, (un) => {
              x().stacks && un(At);
            });
          }
          var Ht = v(it, 2);
          {
            var Wt = (un) => {
              var en = dm();
              let tn;
              N(() => {
                tn = Ue(en, 1, "menu", null, tn, { go: !le().theirs }), en.disabled = ee();
              }), X("click", en, () => K()()), b(un, en);
            };
            G(Ht, (un) => {
              K() && un(Wt);
            });
          }
          var Sn = v(Ht, 2);
          {
            var bn = (un) => {
              var en = fm(), tn = f(en);
              N(() => {
                en.disabled = ee(), L(tn, te() ? "Put back" : "Take out");
              }), X("click", en, () => H()()), b(un, en);
            };
            G(Sn, (un) => {
              H() && un(bn);
            });
          }
          var Zn = v(Sn, 2);
          {
            var Dn = (un) => {
              const en = /* @__PURE__ */ W(() => {
                const { name: Gn, photos: Fe } = le().one;
                return { name: Gn, photos: Fe };
              });
              var tn = hm();
              let na;
              var aa = f(tn), wn = f(aa), ca = v(aa, 2);
              {
                var nr = (Gn) => {
                  var Fe = vm(), ma = f(Fe);
                  N((Dr) => L(ma, `in ${Dr ?? ""}`), [() => ft(e(en).photos)]), b(Gn, Fe);
                };
                G(ca, (Gn) => {
                  e(en).photos < x().photos && Gn(nr);
                });
              }
              N(() => {
                na = Ue(tn, 1, "menu not svelte-zne36e", null, na, { go: le().theirs }), tn.disabled = ee(), ge(tn, "title", `${e(en).name ?? ""} is in none of the selected photos`), L(wn, `Not ${e(en).name ?? ""}`);
              }), X("click", tn, () => Ie(le().one)), b(un, tn);
            };
            G(Zn, (un) => {
              le().one && un(Dn);
            });
          }
          var Jt = v(Zn, 2);
          {
            var Zt = (un) => {
              var en = gm();
              let tn;
              var na = f(en);
              {
                var aa = (wn) => {
                  var ca = fn("Wrong person");
                  b(wn, ca);
                };
                G(na, (wn) => {
                  le().one || wn(aa);
                });
              }
              N(() => {
                tn = Ue(en, 1, "menu svelte-zne36e", null, tn, { round: le().one, open: e(Y) === "who" }), en.disabled = ee(), ge(en, "aria-label", le().one ? "Somebody else who is not in these" : null), ge(en, "aria-expanded", e(Y) === "who");
              }), X("click", en, yt), b(un, en);
            };
            G(Jt, (un) => {
              le().all.length > 1 && un(Zt);
            });
          }
          var Mn = v(Jt, 2), qa = v(Mn, 2);
          N(
            (un) => {
              L(wt, un), L(Ft, x().photos === 1 ? "photo" : "photos");
            },
            [() => ft(x().photos)]
          ), X("click", Mn, () => C()()), X("click", qa, () => I()()), b(Pe, rt);
        }, Se = (Pe) => {
          var rt = mm(), it = v(Xe(rt), 2);
          X("click", it, () => E()(!1)), b(Pe, rt);
        };
        G(Pt, (Pe) => {
          x().photos ? Pe(kt) : Pe(Se, -1);
        });
      }
      Pn(Nt, (Pe) => zn?.(Pe));
      var Oe = v(Nt, 2);
      {
        var Ge = (Pe) => {
          b1(Pe, {
            get x() {
              return e(ot);
            },
            get people() {
              return le().all;
            },
            get disabled() {
              return ee();
            },
            onnot: Ie
          });
        };
        G(Oe, (Pe) => {
          e(Y) === "who" && le().all.length && Pe(Ge);
        });
      }
      xa(1, Nt, () => Fs, () => ({ duration: 180 })), xa(2, Nt, () => Fs, () => ({ duration: 120 })), b(Ne, gt);
    };
    G(lt, (Ne) => {
      m() && !h() && Ne(Tt);
    });
  }
  N(
    (Ne) => {
      pt = Ue(at, 1, "glass lifts tally svelte-zne36e", null, pt, { paired: i().on, loading: _() }), ge(at, "aria-busy", _()), L(ae, Ne), L(De, e(ke) === 1 ? "photo" : "photos"), ut = Ue(Le, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: e(Ve) });
    },
    [() => e(ke) === null ? "…" : ft(e(ke))]
  ), Nr(qe, "clientWidth", (Ne) => g(J, Ne)), b(n, ye), jt();
}
qt(["click"]);
function ym(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function xm(n, { delay: t = 0, duration: a = 400, easing: r = ym, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", u = parseFloat(o[i]), c = s === "y" ? ["top", "bottom"] : ["left", "right"], d = c.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), _ = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), m = parseFloat(o[`margin${d[0]}`]), x = parseFloat(o[`margin${d[1]}`]), w = parseFloat(
    o[`border${d[0]}Width`]
  ), p = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * u}px;padding-${c[0]}: ${k * _}px;padding-${c[1]}: ${k * h}px;margin-${c[0]}: ${k * m}px;margin-${c[1]}: ${k * x}px;border-${c[0]}-width: ${k * w}px;border-${c[1]}-width: ${k * p}px;min-${i}: 0`
  };
}
var km = /* @__PURE__ */ Jn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function is(n, t) {
  const a = {
    sort: "M7 5v14M7 19l-3.2-3.2M7 19l3.2-3.2M17 19V5M17 5l-3.2 3.2M17 5l3.2 3.2",
    filter: "M4 7h16M7 12h10M10 17h4",
    mix: "M4 7h8M16.5 7H20M4 17h3.5M12 17h8M14.2 4.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM9.8 14.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z",
    stacks: "M7.5 4.5h9M5.8 8h12.4M6 11.5h12a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2z",
    select: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM8.3 12.3l2.6 2.6 4.9-5.3",
    person: "M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4.8 20a7.2 7.2 0 0 1 14.4 0",
    close: "M6 6l12 12M18 6 6 18",
    back: "M14.5 5 7.5 12l7 7",
    next: "M9.5 5l7 7-7 7",
    moon: "M19.5 14.2A8 8 0 1 1 9.8 4.5a6.4 6.4 0 0 0 9.7 9.7z",
    sun: "M12 7.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4zM12 2.8v1.8M12 19.4v1.8M2.8 12h1.8M19.4 12h1.8M5.5 5.5l1.3 1.3M17.2 17.2l1.3 1.3M5.5 18.5l1.3-1.3M17.2 6.8l1.3-1.3",
    out: "M10.2 4.5H7a2.2 2.2 0 0 0-2.2 2.2v10.6A2.2 2.2 0 0 0 7 19.5h3.2M15.2 8l4 4-4 4M19 12h-8.8",
    keep: "M8.5 3.5h7a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2zM12 8v6.4M12 14.4l-2.4-2.4M12 14.4l2.4-2.4",
    zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.3 15.3 20 20M10.5 7.9v5.2M7.9 10.5h5.2",
    smaller: "M9.1 8.9h5.8a1.6 1.6 0 0 1 1.6 1.6v3a1.6 1.6 0 0 1-1.6 1.6H9.1a1.6 1.6 0 0 1-1.6-1.6v-3a1.6 1.6 0 0 1 1.6-1.6z",
    larger: "M5.6 5.9h12.8a2.6 2.6 0 0 1 2.6 2.6v7a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 15.5v-7a2.6 2.6 0 0 1 2.6-2.6z"
  };
  var r = km(), s = f(r);
  N(() => ge(s, "d", a[t.name])), b(n, r);
}
var Sm = /* @__PURE__ */ S('<span class="n"> </span>'), Mm = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), Em = /* @__PURE__ */ S('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), Tm = /* @__PURE__ */ S('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), Am = /* @__PURE__ */ S('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function Rm(n, t) {
  Dt(t, !0), _n(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [ul]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ W(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((h) => {
      const [m, x] = a[h.edge] ?? [`Up to ${h.edge} pixels`, "To zoom in further"];
      return { ...h, name: m, hint: x };
    })
  ]), s = /* @__PURE__ */ W(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ W(() => `${ta(t.keeping.done)} of ${ta(t.keeping.total)}`), l = /* @__PURE__ */ W(() => t.keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done."), i = /* @__PURE__ */ W(() => ({
    working: t.keeping.total ? `${e(o)}. ${e(l)}` : "Starting…",
    wifi: `${t.keeping.total ? `${e(o)}. ` : ""}Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: t.keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var u = Am(), c = f(u);
  St(c, 21, () => e(r), (h) => h.edge, (h, m) => {
    var x = Mm();
    let w;
    var p = f(x), k = f(p), M = v(k), R = f(M), O = v(p, 2);
    {
      var D = (T) => {
        var z = Sm(), F = f(z);
        N((j) => L(F, j), [() => ta(e(m).bytes)]), b(T, z);
      };
      G(O, (T) => {
        e(m).bytes && T(D);
      });
    }
    N(() => {
      w = Ue(x, 1, "item svelte-1rx2grp", null, w, { on: e(m).edge === t.keeping.level }), ge(x, "aria-checked", e(m).edge === t.keeping.level), L(k, e(m).name), L(R, e(m).hint);
    }), X("click", x, () => e(m).edge !== t.keeping.level && t.onkeep(e(m).edge)), b(h, x);
  });
  var d = v(c, 2);
  {
    var _ = (h) => {
      var m = Tm(), x = f(m);
      {
        var w = (M) => {
          var R = Em(), O = f(R);
          let D;
          N(() => D = Vt(O, "", D, { width: `${e(s) * 100}%` })), b(M, R);
        };
        G(x, (M) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && M(w);
        });
      }
      var p = v(x, 2), k = f(p);
      N(() => L(k, e(i))), b(h, m);
    };
    G(d, (h) => {
      t.keeping.level && e(i) && h(_);
    });
  }
  b(n, u), jt();
}
qt(["click"]);
var Pm = /* @__PURE__ */ S('<div role="dialog" tabindex="-1"><!></div>');
function Vr(n, t) {
  Dt(t, !0);
  let a = se(t, "slim", 3, !1), r = /* @__PURE__ */ V(null);
  _n(() => e(r).focus({ preventScroll: !0 }));
  function s(u, { duration: c }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return u.style.transformOrigin = `${t.from - u.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : c,
      css: (_) => {
        const h = (1 - _) ** 3;
        return `opacity: ${Math.min(1, _ * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = Pm();
  let l;
  var i = f(o);
  So(i, () => t.children), Kn(o, (u) => g(r, u), () => e(r)), Pn(o, (u) => zn?.(u)), N(() => {
    l = Ue(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ge(o, "aria-label", t.label);
  }), X("keydown", o, function(...u) {
    vl?.apply(this, u);
  }), xa(1, o, () => s, () => ({ duration: 240 })), xa(2, o, () => s, () => ({ duration: 120 })), b(n, o), jt();
}
qt(["keydown"]);
var zm = /* @__PURE__ */ S('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function Om(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ V(!1);
  const r = /* @__PURE__ */ W(() => Bd(t.size) / 100);
  function s(w) {
    const p = fo(t.size, w);
    p !== null && t.onzoom(p);
  }
  function o(w) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[w.key];
    p && (w.preventDefault(), w.stopPropagation(), s(p));
  }
  var l = zm();
  let i, u;
  var c = f(l), d = f(c);
  is(d, { name: "smaller" });
  var _ = v(c, 2), h = v(f(_), 4), m = v(_, 2), x = f(m);
  is(x, { name: "larger" }), N(
    (w, p) => {
      i = Ue(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), u = Vt(l, "", u, { "--at": e(r) }), c.disabled = w, ge(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), vr(h, e(r) * 100), m.disabled = p;
    },
    [
      () => fo(t.size, -1) === null,
      () => fo(t.size, 1) === null
    ]
  ), X("click", c, () => s(-1)), X("input", h, (w) => t.onzoom(Hd(w.currentTarget.valueAsNumber))), X("keydown", h, o), X("pointerdown", h, () => g(a, !0)), X("pointerup", h, () => g(a, !1)), Ot("pointercancel", h, () => g(a, !1)), X("change", h, () => g(a, !1)), X("click", m, () => s(1)), b(n, l), jt();
}
qt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const ws = (n, t = $t, a = $t, r = $t, s) => {
  let o = /* @__PURE__ */ bo(() => ui(s?.(), !1));
  var l = Nm(), i = f(l);
  is(i, {
    get name() {
      return t();
    }
  }), N(() => {
    ge(l, "aria-label", a()), l.disabled = e(o);
  }), X("click", l, function(...u) {
    r()?.apply(this, u);
  }), b(n, l);
}, Tc = (n, t = $t, a = $t, r = $t, s = $t) => {
  var o = jm();
  St(o, 21, a, (l) => l.value, (l, i) => {
    var u = Dm();
    let c;
    var d = f(u);
    N(() => {
      c = Ue(u, 1, "segment svelte-cmxzsd", null, c, { on: e(i).value === r() }), ge(u, "aria-checked", e(i).value === r()), L(d, e(i).label);
    }), X("click", u, () => s()(e(i).value)), b(l, u);
  }), N(() => ge(o, "aria-label", t())), b(n, o);
};
var Cm = /* @__PURE__ */ S('<span class="badge svelte-cmxzsd"> </span>'), Lm = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <!></button>'), Nm = /* @__PURE__ */ S('<button class="tool svelte-cmxzsd"><!></button>'), Im = /* @__PURE__ */ S("<!> <!> <!>", 1), Dm = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), jm = /* @__PURE__ */ S('<div class="segments" role="radiogroup" data-row=""></div>'), Fm = /* @__PURE__ */ S('<button aria-label="People"><!></button>'), Bm = /* @__PURE__ */ S('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), Hm = /* @__PURE__ */ S('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), qm = /* @__PURE__ */ S('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Wm = /* @__PURE__ */ S('<div class="chips svelte-cmxzsd"></div>'), Ym = /* @__PURE__ */ S('<small class="svelte-cmxzsd"> </small>'), Um = /* @__PURE__ */ S('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Km = /* @__PURE__ */ S('<strong class="svelte-cmxzsd">Tap photos</strong>'), Gm = /* @__PURE__ */ S('<button class="word go svelte-cmxzsd">Stack</button>'), Xm = /* @__PURE__ */ S('<button class="word go svelte-cmxzsd"> </button>'), Vm = /* @__PURE__ */ S('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), Jm = /* @__PURE__ */ S('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Zm = /* @__PURE__ */ S("<!> <!> <!> <!>", 1), Qm = /* @__PURE__ */ S("<!> <!> <!> <!> <!>", 1), $m = /* @__PURE__ */ S('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), e0 = /* @__PURE__ */ S('<button class="clear svelte-cmxzsd">Accounts</button>'), t0 = /* @__PURE__ */ S('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), n0 = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), a0 = /* @__PURE__ */ S('<section class="svelte-cmxzsd"><!></section>'), r0 = /* @__PURE__ */ S('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), s0 = /* @__PURE__ */ S('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), o0 = /* @__PURE__ */ S('<div class="styles svelte-cmxzsd"><!></div>'), l0 = /* @__PURE__ */ S('<div class="stacks svelte-cmxzsd"><!></div>'), i0 = /* @__PURE__ */ S('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), c0 = /* @__PURE__ */ S('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function u0(n, t) {
  Dt(t, !0);
  const a = (Se, Oe = $t, Ge = $t, Pe = $t, rt) => {
    let it = /* @__PURE__ */ bo(() => ui(rt?.(), 0));
    var tt = Lm();
    let wt;
    var Bt = f(tt);
    is(Bt, {
      get name() {
        return Ge();
      }
    });
    var Ft = v(Bt, 2);
    {
      var ht = (At) => {
        var Ht = Cm(), Wt = f(Ht);
        N(() => L(Wt, e(it))), b(At, Ht);
      };
      G(Ft, (At) => {
        e(it) && At(ht);
      });
    }
    N(() => {
      wt = Ue(tt, 1, "tool svelte-cmxzsd", null, wt, { on: e(fe) === Oe() }), ge(tt, "aria-label", Pe()), ge(tt, "aria-expanded", e(fe) === Oe());
    }), X("click", tt, (At) => yt(Oe(), At)), b(Se, tt);
  }, r = (Se) => {
    var Oe = Im(), Ge = Xe(Oe);
    a(Ge, () => "stacks", () => "stacks", () => "Stacks");
    var Pe = v(Ge, 2);
    a(Pe, () => "zoom", () => "zoom", () => "Zoom");
    var rt = v(Pe, 2);
    ws(rt, () => e(_e) === "dark" ? "sun" : "moon", () => e(_e) === "dark" ? "White background" : "Black background", () => () => g(_e, ki(e(_e) === "dark" ? "light" : "dark"), !0)), b(Se, Oe);
  };
  let s = se(t, "facets", 3, null), o = se(t, "filters", 19, () => ({})), l = se(t, "sort", 3, "newest"), i = se(t, "dates", 3, null), u = se(t, "stacking", 19, () => ({ on: !1, level: null })), c = se(t, "total", 3, null), d = se(t, "tiles", 3, null), _ = se(t, "stacked", 3, null), h = se(t, "loading", 3, !1), m = se(t, "day", 3, null), x = se(t, "selecting", 3, !1), w = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = se(t, "onfilter", 3, () => {
  }), k = se(t, "onsort", 3, () => {
  }), M = se(t, "mixes", 3, null), R = se(t, "mix", 19, () => ({})), O = se(t, "onmix", 3, () => {
  }), D = se(t, "ondates", 3, () => {
  }), T = se(t, "onstack", 3, () => {
  }), z = se(t, "onzoom", 3, () => {
  }), F = se(t, "onclear", 3, () => {
  }), j = se(t, "onday", 3, () => {
  }), E = se(t, "onleaveday", 3, () => {
  }), C = se(t, "onselecting", 3, () => {
  }), I = se(t, "oncopy", 3, () => {
  }), K = se(t, "onstackthese", 3, null), H = se(t, "ontakeout", 3, null), te = se(t, "seeingOut", 3, !1), le = se(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), Z = se(t, "onnot", 3, () => {
  }), ee = se(t, "fixing", 3, !1), de = se(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), q = se(
    t,
    "onpeople",
    3,
    null
    // the same
  ), Y = se(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), Q = se(t, "onkeep", 3, () => {
  }), J = se(t, "onlookkeep", 3, () => {
  }), fe = /* @__PURE__ */ V(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), ke = /* @__PURE__ */ V(0), ve = null, ce = /* @__PURE__ */ V(null), _e = /* @__PURE__ */ V(Yt(xi())), Be = /* @__PURE__ */ V(
    !1
    // the corner's icon has opened into its words
  );
  const ne = /* @__PURE__ */ W(() => d() ?? c()), be = /* @__PURE__ */ W(() => u().on ? _() ?? 0 : 0), ue = /* @__PURE__ */ W(() => Td(s(), o())), me = /* @__PURE__ */ W(() => Ad(e(ue), o())), Ve = /* @__PURE__ */ W(() => x() && !m()), $e = (Se, Oe) => `${ft(Se)} ${Se === 1 ? Oe : Oe + "s"}`, Ke = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ce = /* @__PURE__ */ W(() => s()?.sorts ?? []), Qe = /* @__PURE__ */ W(() => e(Ce).flatMap((Se, Oe) => Oe % 2 ? [] : [
    {
      name: Ke[Se.value] ?? Se.label,
      ways: e(Ce).slice(Oe, Oe + 2)
    }
  ])), Ee = /* @__PURE__ */ W(() => e(Qe).find(({ ways: Se }) => Se.some((Oe) => Oe.value === l()))), Je = /* @__PURE__ */ W(() => e(Ce).find((Se) => Se.value === l())?.label ?? "");
  function ot(Se) {
    p()(Se.dimension, o()[Se.dimension].filter((Oe) => Oe !== Se.value));
  }
  function yt(Se, Oe) {
    ve = Oe.currentTarget;
    const { left: Ge, width: Pe } = ve.getBoundingClientRect();
    g(ke, Ge + Pe / 2), g(fe, e(fe) === Se ? "" : Se, !0);
  }
  zt(() => e(fe) ? po(() => g(fe, "")) : void 0), zt(() => e(Ve) && !e(fe) ? po(() => C()(!1)) : void 0);
  function Ie(Se) {
    Se.key !== "Escape" || !e(fe) || (g(fe, ""), ve?.focus({ preventScroll: !0 }));
  }
  function Ze() {
    e(Be) && de()(), g(Be, !e(Be));
  }
  zt(() => {
    if (!e(Be)) return;
    const Se = setTimeout(() => g(Be, !1), 5e3);
    return () => clearTimeout(Se);
  });
  function pe(Se) {
    Se.target.closest(".out") || g(Be, !1), !(!e(fe) || Se.target.closest(".popover, .pill, .corner")) && (Se.preventDefault(), Se.stopPropagation(), g(fe, ""));
  }
  zt(() => {
    m()?.day, e(Ve), g(fe, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", e(fe) || e(Be) ? "hidden" : "visible"));
  const ye = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  _n(() => {
    const Se = document.documentElement.style, Oe = new ResizeObserver(() => Se.setProperty("--header-h", `calc(${e(ce).offsetHeight}px - var(--header-top))`));
    Oe.observe(e(ce));
    for (const [Ge, Pe] of Object.entries(ye)) Se.setProperty(Ge, Pe);
    return () => {
      Oe.disconnect();
      for (const Ge in ye) Se.removeProperty(Ge);
    };
  });
  var Te = c0();
  Ot("keydown", mn, Ie), Ot("click", mn, pe, !0);
  var je = Xe(Te);
  let at;
  var pt = f(je);
  let Rt;
  var ie = f(pt), ae = v(pt, 2), Ae = f(ae), De = v(ae, 2);
  {
    var ct = (Se) => {
      var Oe = Fm();
      let Ge;
      var Pe = f(Oe);
      is(Pe, { name: "person" }), N(() => Ge = Ue(Oe, 1, "corner svelte-cmxzsd", null, Ge, { away: e(Be), beside: Y() })), X("click", Oe, () => q()()), b(Se, Oe);
    };
    G(De, (Se) => {
      q() && !m() && Se(ct);
    });
  }
  var xt = v(De, 2);
  {
    var qe = (Se) => {
      var Oe = Bm();
      let Ge;
      var Pe = f(Oe);
      is(Pe, { name: "keep" }), N(() => {
        Ge = Ue(Oe, 1, "corner svelte-cmxzsd", null, Ge, { away: e(Be) }), ge(Oe, "aria-expanded", e(fe) === "keep");
      }), X("click", Oe, (rt) => yt("keep", rt)), b(Se, Oe);
    };
    G(xt, (Se) => {
      Y() && !m() && Se(qe);
    });
  }
  var Le = v(xt, 2);
  {
    var ut = (Se) => {
      var Oe = Hm();
      let Ge;
      var Pe = f(Oe);
      is(Pe, { name: "out" }), N(() => {
        Ge = Ue(Oe, 1, "out svelte-cmxzsd", null, Ge, { open: e(Be) }), ge(Oe, "aria-expanded", e(Be));
      }), X("click", Oe, Ze), b(Se, Oe);
    };
    G(Le, (Se) => {
      de() && !m() && Se(ut);
    });
  }
  var mt = v(Le, 2);
  {
    var Mt = (Se) => {
      var Oe = Wm();
      St(Oe, 21, () => e(me), (Ge) => Ge.dimension + " " + Ge.value, (Ge, Pe) => {
        var rt = qm(), it = f(rt), tt = f(it);
        N(() => {
          ge(rt, "aria-label", `Remove ${e(Pe).title ?? ""}: ${e(Pe).label ?? ""}`), L(tt, e(Pe).label);
        }), X("click", rt, () => ot(e(Pe))), b(Ge, rt);
      }), b(Se, Oe);
    };
    G(mt, (Se) => {
      e(me).length && !m() && Se(Mt);
    });
  }
  Kn(je, (Se) => g(ce, Se), () => e(ce));
  var vt = v(je, 2);
  let $;
  var xe = f(vt);
  {
    var He = (Se) => {
      var Oe = Jm(), Ge = Xe(Oe);
      ws(Ge, () => "close", () => "Stop selecting", () => () => C()(!1));
      var Pe = v(Ge, 2), rt = f(Pe);
      {
        var it = (Ft) => {
          var ht = Um(), At = Xe(ht), Ht = f(At), Wt = v(At, 2);
          {
            var Sn = (bn) => {
              var Zn = Ym(), Dn = f(Zn);
              N((Jt) => L(Dn, Jt), [() => $e(w().stacks, "stack")]), b(bn, Zn);
            };
            G(Wt, (bn) => {
              w().stacks && bn(Sn);
            });
          }
          N((bn) => L(Ht, bn), [() => $e(w().photos, "photo")]), b(Ft, ht);
        }, tt = (Ft) => {
          var ht = Km();
          b(Ft, ht);
        };
        G(rt, (Ft) => {
          w().photos ? Ft(it) : Ft(tt, -1);
        });
      }
      var wt = v(Pe, 2);
      {
        var Bt = (Ft) => {
          var ht = Vm(), At = Xe(ht);
          {
            var Ht = (Jt) => {
              a(Jt, () => "who", () => "person", () => "Who is not in these photos");
            };
            G(At, (Jt) => {
              le().all.length && Jt(Ht);
            });
          }
          var Wt = v(At, 2), Sn = v(Wt, 2);
          {
            var bn = (Jt) => {
              var Zt = Gm();
              N(() => Zt.disabled = ee()), X("click", Zt, () => K()()), b(Jt, Zt);
            };
            G(Sn, (Jt) => {
              K() && Jt(bn);
            });
          }
          var Zn = v(Sn, 2);
          {
            var Dn = (Jt) => {
              var Zt = Xm(), Mn = f(Zt);
              N(() => {
                Zt.disabled = ee(), L(Mn, te() ? "Put back" : "Take out");
              }), X("click", Zt, () => H()()), b(Jt, Zt);
            };
            G(Zn, (Jt) => {
              H() && Jt(Dn);
            });
          }
          X("click", Wt, () => I()()), b(Ft, ht);
        };
        G(wt, (Ft) => {
          w().photos && Ft(Bt);
        });
      }
      b(Se, Oe);
    }, et = (Se) => {
      var Oe = Zm(), Ge = Xe(Oe);
      ws(Ge, () => "close", () => "Back to all photos", () => () => E()());
      var Pe = v(Ge, 2);
      ws(Pe, () => "back", () => "Previous day", () => () => j()(m().previous), () => !m().previous);
      var rt = v(Pe, 2);
      ws(rt, () => "next", () => "Next day", () => () => j()(m().next), () => !m().next);
      var it = v(rt, 2);
      r(it), b(Se, Oe);
    }, _t = (Se) => {
      var Oe = Qm(), Ge = Xe(Oe);
      a(Ge, () => "filters", () => "filter", () => "Filters", () => e(me).length);
      var Pe = v(Ge, 2);
      a(Pe, () => "sort", () => "sort", () => "Sort");
      var rt = v(Pe, 2);
      {
        var it = (Bt) => {
          a(Bt, () => "mix", () => "mix", () => "Style");
        };
        G(rt, (Bt) => {
          M() && Bt(it);
        });
      }
      var tt = v(rt, 2);
      r(tt);
      var wt = v(tt, 2);
      ws(wt, () => "select", () => "Select", () => () => C()(!0)), b(Se, Oe);
    };
    G(xe, (Se) => {
      e(Ve) ? Se(He) : m() ? Se(et, 1) : Se(_t, -1);
    });
  }
  Pn(vt, (Se) => zn?.(Se));
  var bt = v(vt, 2);
  {
    var lt = (Se) => {
      Vr(Se, {
        label: "Filters",
        get from() {
          return e(ke);
        },
        children: (Oe, Ge) => {
          var Pe = t0(), rt = Xe(Pe), it = v(f(rt), 2);
          {
            var tt = (ht) => {
              var At = $m(), Ht = Xe(At), Wt = f(Ht), Sn = v(Ht, 2);
              N((bn) => L(Wt, bn), [
                () => e(ne) === null ? "" : $e(e(ne), "photo")
              ]), X("click", Sn, () => F()()), b(ht, At);
            }, wt = (ht) => {
              var At = e0();
              X("click", At, () => location.assign("/accounts")), b(ht, At);
            };
            G(it, (ht) => {
              e(me).length ? ht(tt) : ls && ht(wt, 1);
            });
          }
          var Bt = v(rt, 2), Ft = f(Bt);
          Rd(Ft, {
            get dimensions() {
              return e(ue);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), b(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Tt = (Se) => {
      Vr(Se, {
        label: "Sort",
        get from() {
          return e(ke);
        },
        children: (Oe, Ge) => {
          var Pe = s0(), rt = v(Xe(Pe), 2), it = f(rt);
          St(it, 21, () => e(Qe), (ht) => ht.name, (ht, At) => {
            var Ht = n0();
            let Wt;
            var Sn = f(Ht), bn = f(Sn);
            N(() => {
              Wt = Ue(Ht, 1, "item svelte-cmxzsd", null, Wt, { on: e(At) === e(Ee) }), ge(Ht, "aria-checked", e(At) === e(Ee)), L(bn, e(At).name);
            }), X("click", Ht, () => e(At) !== e(Ee) && k()(e(At).ways[0].value)), b(ht, Ht);
          });
          var tt = v(it, 2);
          {
            var wt = (ht) => {
              var At = a0(), Ht = f(At);
              Tc(Ht, () => "Order", () => e(Ee).ways, l, k), b(ht, At);
            };
            G(tt, (ht) => {
              e(Ee) && ht(wt);
            });
          }
          var Bt = v(tt, 2);
          {
            var Ft = (ht) => {
              var At = r0(), Ht = v(f(At), 2);
              Tc(Ht, () => "Dates", () => Ti, i, D), xa(3, At, () => xm, () => ({ duration: 200 })), b(ht, At);
            };
            G(Bt, (ht) => {
              i() !== null && ht(Ft);
            });
          }
          b(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Ne = (Se) => {
      Vr(Se, {
        label: "Style",
        get from() {
          return e(ke);
        },
        children: (Oe, Ge) => {
          var Pe = o0(), rt = f(Pe);
          Od(rt, {
            get groups() {
              return M();
            },
            get mix() {
              return R();
            },
            get onmix() {
              return O();
            }
          }), b(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, gt = (Se) => {
      Vr(Se, {
        label: "Stacks",
        get from() {
          return e(ke);
        },
        children: (Oe, Ge) => {
          var Pe = l0(), rt = f(Pe);
          {
            let it = /* @__PURE__ */ W(() => s()?.stacking), tt = /* @__PURE__ */ W(() => !h() && c() !== null && c() === d());
            Cd(rt, {
              get stacking() {
                return u();
              },
              get offered() {
                return e(it);
              },
              get selected() {
                return w();
              },
              get none() {
                return e(tt);
              },
              get onstack() {
                return T();
              }
            });
          }
          b(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Nt = (Se) => {
      Vr(Se, {
        label: "Keep on this phone",
        get from() {
          return e(ke);
        },
        children: (Oe, Ge) => {
          var Pe = i0(), rt = v(Xe(Pe), 2);
          Rm(rt, {
            get keeping() {
              return Y();
            },
            get onkeep() {
              return Q();
            },
            get onlook() {
              return J();
            }
          }), b(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Pt = (Se) => {
      Vr(Se, {
        label: "Who is not in these photos",
        get from() {
          return e(ke);
        },
        children: (Oe, Ge) => {
          Ld(Oe, {
            get people() {
              return le().all;
            },
            get disabled() {
              return ee();
            },
            onnot: (Pe) => {
              g(fe, ""), Z()(Pe);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, kt = (Se) => {
      Vr(Se, {
        label: "Zoom",
        get from() {
          return e(ke);
        },
        slim: !0,
        children: (Oe, Ge) => {
          Om(Oe, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return z();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    G(bt, (Se) => {
      e(fe) === "filters" ? Se(lt) : e(fe) === "sort" ? Se(Tt, 1) : e(fe) === "mix" && M() ? Se(Ne, 2) : e(fe) === "stacks" ? Se(gt, 3) : e(fe) === "keep" && Y() ? Se(Nt, 4) : e(fe) === "who" && le().all.length ? Se(Pt, 5) : e(fe) === "zoom" && Se(kt, 6);
    });
  }
  N(
    (Se, Oe) => {
      at = Ue(je, 1, "title svelte-cmxzsd", null, at, { three: q() && Y() && !m() }), ge(pt, "aria-busy", h()), Rt = Ue(pt, 1, "svelte-cmxzsd", null, Rt, { loading: h() }), L(ie, Se), L(Ae, Oe), $ = Ue(vt, 1, "glass pill svelte-cmxzsd", null, $, { picking: e(Ve) });
    },
    [
      () => m() ? pr(m().day, "short") : e(ne) === null ? "Photos" : $e(e(ne), "photo"),
      () => [
        m() ? e(ne) !== null && $e(e(ne), "photo") : e(Je),
        e(be) > 0 && $e(e(be), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), b(n, Te), jt();
}
qt(["click"]);
function d0(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const Di = "index.json", f0 = /^pictures-(\d+|full)$/, ji = () => navigator.storage.getDirectory();
async function Ac() {
  const n = [];
  for await (
    const t of
    /** @type {any} */
    (await ji()).keys()
  ) {
    const a = f0.exec(t)?.[1];
    a && n.push(hd(a));
  }
  return n;
}
async function v0(n, { create: t = !1 } = {}) {
  const a = await (await ji()).getDirectoryHandle(`pictures-${Xo(n)}`, { create: t });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(Di)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const Rc = async (n) => (await ji()).removeEntry(`pictures-${Xo(n)}`, { recursive: !0 });
class qd extends Error {
}
async function Wd(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new qd("could not be written", { cause: r });
  }
}
const h0 = Wd, Pc = (n, t) => Wd(n, Di, JSON.stringify(t));
async function g0(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Di && t.add(a);
  return t;
}
async function p0(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const Yd = "photos.keep", Al = "photos.keep.views", m0 = 4, zc = 3e4, _0 = 5 * 6e4, b0 = 3e3, w0 = 3e7, Jr = () => xn ? hd(xn.level()) : Math.max(0, Number(localStorage.getItem(Yd)) || 0), y0 = () => "serviceWorker" in navigator && "caches" in window && (xn !== null || "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}));
class ys extends Error {
}
function x0({ onState: n, onSaid: t, views: a }) {
  const r = { level: Jr(), offers: null, state: "", done: 0, total: 0, closed: xn !== null };
  let s = new AbortController(), o = Promise.resolve(), l = 0, i = 0, u = !1;
  const c = (C) => {
    Object.assign(r, C), n({ ...r });
  }, d = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), _ = () => navigator.serviceWorker.controller, h = () => _()?.postMessage({ kept: !0 });
  function m() {
    return new Promise((C) => {
      const { port1: I, port2: K } = new MessageChannel();
      I.onmessage = ({ data: H }) => C(H), _().postMessage({ ask: "check" }, [K]);
    });
  }
  async function x() {
    if (!_()) return;
    l = Date.now();
    const C = await m();
    if (t(C), !C.signedOut) {
      if (xn && !xn.version && C.who && Jr() && xn.keep("0"), !C.offline) return p(C.mark);
      l = 0, !xn && Jr() && r.state !== "kept" && c({ state: "offline" });
    }
  }
  async function w(C) {
    const I = await fetch("/api/pictures", { signal: C });
    if (!I.ok) throw new Error(`/api/pictures ${I.status}`);
    const K = wh(await I.json());
    return c({ offers: yh(K) }), K;
  }
  function p(C = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: I } = s;
    u = !1;
    const K = () => navigator.locks.request("keep", { signal: I }, () => (xn ? k : M)(I, C));
    return o = o.then(K).catch((H) => {
      if (I.aborted) return;
      if (xn) return void (H instanceof ys ? u = !0 : i = setTimeout(() => p(C), zc));
      const te = H instanceof qd;
      c({ state: te ? "full" : H instanceof ys ? "wifi" : "offline" }), !te && !(H instanceof ys) && (i = setTimeout(() => p(C), zc));
    }), o;
  }
  async function k(C, I) {
    if (!C.aborted) {
      xn.sync();
      for (const K of await Ac()) await Rc(K);
      Jr() && await F(C, I);
    }
  }
  async function M(C, I) {
    if (C.aborted) return;
    const K = Jr();
    c({ level: K });
    for (const Q of await Ac()) Q > K && await Rc(Q);
    if (h(), !K) return c({ state: "", done: 0, total: 0 });
    const H = await w(C), te = [];
    let le = 0, Z = 0;
    for (const { edge: Q, bytes: J, photos: fe } of H) {
      if (Q > K || !fe.length) continue;
      const { folder: ke, packs: ve } = await v0(Q, { create: !0 }), ce = await g0(ke), { good: _e, missing: Be } = bh(fe, ve.filter(({ name: ue }) => ce.has(ue)));
      for (const { name: ue } of _e) ce.delete(ue);
      await p0(ke, ce), _e.length < ve.length && await Pc(ke, _e);
      const ne = { folder: ke, packs: _e }, be = J / fe.length;
      Z += J, le += be * (fe.length - Be.length);
      for (const ue of _h(Be, mh(Q))) te.push({ size: ne, edge: Q, list: ue, each: be });
    }
    if (h(), C.aborted) return;
    const ee = Z - le, de = new Set(te.map(({ size: Q }) => Q));
    let q = performance.now();
    if (c({ done: le, total: Z, state: te.length ? "working" : "kept" }), d()) {
      if (te.length) throw new ys();
      u = z(I);
      return;
    }
    const Y = ee > w0 ? await j() : null;
    try {
      await F(C, I);
      const Q = new AbortController(), J = AbortSignal.any([C, Q.signal]), fe = async () => {
        for (let ce; !J.aborted && (ce = te.shift()); ) {
          if (d()) throw new ys();
          if (Jr() !== K) return void p();
          await D(ce, J), le += ce.each * ce.list.length, J.aborted || c({ done: le }), !(performance.now() - q < b0) && (q = performance.now(), await R(ce.size));
        }
      };
      let ke = null;
      const ve = (ce) => {
        ke ??= ce, Q.abort();
      };
      await Promise.all(Array.from({ length: m0 }, () => fe().catch(ve)));
      for (const ce of de) await R(ce).catch(() => {
      });
      if (ke) throw ke;
    } finally {
      Y?.release().catch(() => {
      });
    }
    C.aborted || c({ state: "kept", done: Z });
  }
  async function R({ folder: C, packs: I }) {
    await Pc(C, I), h();
  }
  let O = 0;
  async function D({ edge: C, size: I, list: K }, H) {
    const te = await fetch(`/many/${Xo(C)}/${K.join(",")}`, { signal: H });
    if (!te.ok) throw new Error(`/many ${te.status}`);
    const le = new Uint8Array(await te.arrayBuffer()), Z = d0(le);
    if (Z.length !== K.length) throw new Error("/many was cut short");
    const ee = Z.flatMap((q, Y) => q ? [{ s: K[Y], bytes: le.subarray(...q) }] : []);
    if (!ee.length || H.aborted) return;
    const de = `${Date.now().toString(36)}-${O++}`;
    await h0(I.folder, de, new Blob(ee.map(({ bytes: q }) => q))), I.packs.push({ name: de, ids: ee.map(({ s: q }) => q), sizes: ee.map(({ bytes: q }) => q.length) });
  }
  const T = (C) => `${C} ${JSON.stringify(a().map((I) => I(null)))}`, z = (C) => !!C && localStorage.getItem(Al) !== T(C);
  async function F(C, I) {
    if (!z(I)) return;
    const K = T(I);
    for (const H of a())
      for (let te = null; ; ) {
        if (d()) throw new ys();
        const le = await fetch(H(te), { signal: C, priority: "low", headers: { [gh]: "1" } });
        if (!le.ok) throw new Error(`the lists ${le.status}`);
        if (te = (await le.json()).next, !te) break;
      }
    localStorage.setItem(Al, K);
  }
  async function j() {
    try {
      return await navigator.wakeLock?.request("screen");
    } catch {
      return null;
    }
  }
  const E = () => {
    document.hidden || !navigator.onLine || (u || r.state === "offline" || r.state === "wifi" || Date.now() - l > _0) && x();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(C) {
      xn && window.addEventListener("photosapp", (I) => c(
        /** @type {CustomEvent} */
        I.detail
      )), c(xn ? JSON.parse(xn.told()) : {}), navigator.serviceWorker.addEventListener("message", ({ data: I }) => I.news ? x() : t(I)), document.addEventListener("visibilitychange", E), window.addEventListener("online", E), navigator.connection?.addEventListener?.("change", E), C && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, _() || await new Promise((I) => navigator.serviceWorker.addEventListener("controllerchange", I, { once: !0 })), await x();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : w().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(C) {
      return xn ? xn.keep(Xo(C)) : localStorage.setItem(Yd, String(C)), localStorage.removeItem(Al), C && !xn && navigator.storage?.persist?.(), c({ level: C, ...!xn && { state: C ? "working" : "" } }), _() && C ? x() : p();
    },
    /** After a sign-out that did not go through. */
    resume: x,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), navigator.onLine && xn?.lock(), Jr() > 0 && !!_();
    }
  };
}
const k0 = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/take-out", "That was not saved."],
  ["/api/people", "That was not saved."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Oc = "That photo is no longer in the library.", Cc = "The file for that photo is not where it should be.", S0 = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Oc,
  "/api/reveal 404": Oc,
  "/api/reveal 403": Cc,
  "/api/reveal 409": Cc
};
function M0(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = k0.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: S0[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function E0(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function T0(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (T) => Math.sqrt(T) * 120, easing: l = E0 } = r, i = getComputedStyle(n), u = i.transform === "none" ? "" : i.transform, [c, d] = i.transformOrigin.split(" ").map(parseFloat);
  c /= n.clientWidth, d /= n.clientHeight;
  var _ = A0(n), h = n.clientWidth / a.width / _, m = n.clientHeight / a.height / _, x = t.left + t.width * c, w = t.top + t.height * d, p = a.left + a.width * c, k = a.top + a.height * d, M = (x - p) * h, R = (w - k) * m, O = t.width / a.width, D = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(M * M + R * R)) : o,
    easing: l,
    css: (T, z) => {
      var F = z * M, j = z * R, E = T + z * O, C = T + z * D;
      return `transform: ${u} translate(${F}px, ${j}px) scale(${E}, ${C});`;
    }
  };
}
function A0(n) {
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
const R0 = 0.92;
async function P0(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: u, value: c } = await i.read();
    if (u) break;
    o.push(c), l += c.length, t(s ? Math.min(1, l / s) * R0 : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const z0 = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, O0 = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, C0 = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var L0 = /* @__PURE__ */ Jn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), N0 = /* @__PURE__ */ Jn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), I0 = /* @__PURE__ */ Jn('<path d="M9 5.6v4M9 12.1v.1"></path>'), D0 = /* @__PURE__ */ S('<span class="n svelte-90l7ri"> </span>'), j0 = /* @__PURE__ */ S('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), F0 = /* @__PURE__ */ S('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function B0(n, t) {
  Dt(t, !0);
  let a = se(t, "state", 3, null), r = se(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = se(t, "pixels", 3, 0), o = se(t, "shown", 3, !1), l = se(t, "corner", 19, () => ({ x: 0, y: 0 })), i = se(t, "pinch", 3, 1);
  const u = 2 * Math.PI * 7, c = /* @__PURE__ */ W(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ W(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var _ = F0();
  let h;
  var m = f(_);
  let x;
  var w = f(m);
  {
    var p = (k) => {
      var M = j0(), R = Xe(M);
      let O;
      var D = v(f(R));
      {
        var T = (te) => {
          var le = L0();
          ge(le, "stroke-dasharray", u);
          let Z;
          N(() => Z = Vt(le, "", Z, {
            "stroke-dashoffset": u * (1 - (e(c) ? 1 : r() ?? 0.25))
          })), b(te, le);
        };
        G(D, (te) => {
          a() !== "failed" && te(T);
        });
      }
      var z = v(D);
      {
        var F = (te) => {
          var le = N0();
          b(te, le);
        };
        G(z, (te) => {
          e(c) && te(F);
        });
      }
      var j = v(z);
      {
        var E = (te) => {
          var le = I0();
          b(te, le);
        };
        G(j, (te) => {
          a() === "failed" && te(E);
        });
      }
      var C = v(R, 2), I = f(C), K = v(C, 2);
      {
        var H = (te) => {
          var le = D0(), Z = f(le);
          N((ee) => L(Z, ee), [() => O0(s())]), b(te, le);
        };
        G(K, (te) => {
          a() === "full" && te(H);
        });
      }
      N(() => {
        O = Ue(R, 0, "svelte-90l7ri", null, O, { spins: a() === "loading" && r() === null }), L(I, e(d));
      }), b(k, M);
    };
    G(w, (k) => {
      o() && k(p);
    });
  }
  Pn(m, (k) => zn?.(k)), N(() => {
    h = Vt(_, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), x = Ue(m, 1, "glass detail svelte-90l7ri", null, x, { shown: o(), here: e(c) });
  }), b(n, _), jt();
}
function H0(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function q0(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function W0(n) {
  return { action: "remove", photos: [n.s] };
}
function Y0(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function U0(n) {
  return n?.endsWith("-alone") ?? !1;
}
const K0 = 25;
function Lc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = hl(o) * a;
    s + Cn + l > t && (r.push([]), s = -Cn), r.at(-1).push(l), s += Cn + l;
  }
  return r;
}
function Nc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(hl)));
  const o = (d) => {
    const _ = Lc(n, t, d).length;
    return _ * d + Cn * (_ - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < K0 && r < s; d++) {
    const _ = (r + s) / 2;
    o(_) ? r = _ : s = _;
  }
  const l = Lc(n, t, r), i = (d) => d.reduce((_, h) => _ + h, 0) + Cn * (d.length - 1), u = (t - Math.max(...l.map(i))) / 2, c = (a - l.length * r - Cn * (l.length - 1)) / 2;
  return l.flatMap((d, _) => {
    let h = u;
    return d.map((m) => {
      const x = {
        x: Math.round(h),
        y: Math.round(c + _ * (r + Cn)),
        w: Math.round(m),
        h: Math.round(r)
      };
      return h += m + Cn, x;
    });
  });
}
function Ic(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function G0(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const $r = { scale: 1, x: 0, y: 0 }, X0 = 8, V0 = 2, J0 = 2e-3, Z0 = 0.01, Q0 = 33, $0 = (n, t, a) => Math.max(X0, V0 * t / (Math.max(n.w, n.h, 1) * a)), e_ = 2.5, t_ = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? Q0 : 1) * (a && Math.abs(n) < 50 ? Z0 : J0));
function Dc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function io(n, t, a, r, s) {
  return n.scale <= 1 ? $r : {
    scale: n.scale,
    x: Dc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Dc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function n_(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, u = a.x - (r.x + r.w / 2), c = a.y - (r.y + r.h / 2);
  return io({ ...n, scale: l }, (u - n.x) * (1 - i), (c - n.y) * (1 - i), r, s);
}
const a_ = 8, r_ = 300, s_ = 40, o_ = 60;
function l_({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, u = { x: 0, y: 0, at: 0 }, c = null;
  function d() {
    const [w, p] = [...s.values()];
    return p ? { x: (w.x + p.x) / 2, y: (w.y + p.y) / 2, gap: Math.max(1, Math.hypot(w.x - p.x, w.y - p.y)) } : w && { ...w, gap: 0 };
  }
  function _({ pointerId: w, clientX: p, clientY: k, timeStamp: M }) {
    s.set(w, { x: p, y: k }), i = s.size > 1, l = { x: p, y: k }, u = { x: 0, y: 0, at: M }, o = d();
  }
  function h({ pointerId: w, clientX: p, clientY: k, timeStamp: M }) {
    if (!s.has(w)) return;
    if (s.set(w, { x: p, y: k }), !i) {
      if (Math.hypot(p - l.x, k - l.y) < a_) return;
      i = !0, o = d(), u.at = M;
      return;
    }
    const R = d(), [O, D] = [R.x - o.x, R.y - o.y];
    if (s.size > 1) n(R.gap / o.gap, o, O, D);
    else {
      const T = Math.max(1, M - u.at);
      u = { x: u.x * 0.3 + O / T * 0.7, y: u.y * 0.3 + D / T * 0.7, at: M }, t(O, D);
    }
    o = R;
  }
  function m({ pointerId: w, clientX: p, clientY: k, timeStamp: M }) {
    if (!s.delete(w)) return;
    if (o = d(), s.size) {
      u = { x: 0, y: 0, at: M };
      return;
    }
    if (i) {
      M - u.at < o_ && (u.x || u.y) && a(u.x, u.y);
      return;
    }
    const R = c !== null && M - c.at < r_ && Math.hypot(p - c.x, k - c.y) < s_;
    c = R ? null : { x: p, y: k, at: M }, r({ x: p, y: k }, R);
  }
  function x({ pointerId: w }) {
    s.delete(w), i = !0, o = d();
  }
  return { down: _, move: h, up: m, cancel: x, moved: () => i };
}
const Rl = (n) => {
  var t = i_();
  b(n, t);
};
var i_ = /* @__PURE__ */ Jn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), c_ = /* @__PURE__ */ S('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), u_ = /* @__PURE__ */ S('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), d_ = /* @__PURE__ */ S('<button class="picture svelte-5g1i2z" type="button"><!></button>'), f_ = /* @__PURE__ */ S('<div class="picture svelte-5g1i2z"><!></div>'), v_ = /* @__PURE__ */ S('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), h_ = /* @__PURE__ */ S('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), g_ = /* @__PURE__ */ S('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), p_ = /* @__PURE__ */ S("<div><!> <!></div>"), m_ = /* @__PURE__ */ S('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), __ = /* @__PURE__ */ S('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), b_ = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), w_ = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), y_ = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z"> </button>'), x_ = /* @__PURE__ */ S('<button class="reset svelte-5g1i2z" type="button"> </button>'), k_ = /* @__PURE__ */ S('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function S_(n, t) {
  Dt(t, !0);
  const a = (re, ze = $t, We = $t, Et = $t) => {
    var It = u_(), Xt = Xe(It), dn = v(Xt, 2);
    let jn;
    var sr = v(dn, 2);
    {
      var Gr = (fa) => {
        var vn = c_();
        N(() => ge(vn, "src", e(Ve))), Ot("load", vn, (kn) => {
          const Fn = (
            /** @type {HTMLImageElement} */
            kn.currentTarget
          );
          Fn.classList.add("loaded"), g(ne, Math.max(Fn.naturalWidth, Fn.naturalHeight), !0), g(me, z0(Fn.naturalWidth, Fn.naturalHeight, pd));
        }), Ot("error", vn, He), b(fa, vn);
      };
      G(sr, (fa) => {
        ze().id === e(ue) && e(Ve) && e($e) === e(ue) && fa(Gr);
      });
    }
    N(
      (fa, vn, kn) => {
        ge(Xt, "src", fa), ge(Xt, "decoding", gn && !Et() ? "async" : "sync"), ge(dn, "src", vn), ge(dn, "decoding", e(q) >= 0 ? "sync" : "async"), jn = Ue(dn, 1, "svelte-5g1i2z", null, jn, kn);
      },
      [
        () => Ts(ze().s),
        () => Vo(ze().s, Math.max(We().w, We().h) * devicePixelRatio),
        () => ({ loaded: e(te).has(ze().id) })
      ]
    ), Ot("load", dn, () => g(te, new Set(e(te)).add(ze().id), !0)), b(re, It);
  };
  let r = se(t, "frames", 19, () => []), s = se(t, "cover", 3, null), o = se(t, "origin", 3, null), l = se(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = se(t, "caption", 3, async () => null), u = se(t, "onsameday", 3, null), c = se(t, "name", 3, null), d = se(t, "onfix", 3, () => {
  }), _ = se(t, "fixing", 3, !1), h = se(t, "still", 3, !1), m = se(t, "back", 3, !1), x = se(t, "forward", 3, !1), w = se(t, "onstep", 3, () => {
  }), p = se(t, "onreveal", 3, null), k = se(t, "ontakeout", 3, null), M = se(t, "seeingOut", 3, !1), R = se(t, "onclose", 3, () => {
  }), O = /* @__PURE__ */ V(Yt(document.documentElement.clientWidth)), D = /* @__PURE__ */ V(Yt(document.documentElement.clientHeight));
  const T = 84, z = 44, F = /* @__PURE__ */ W(() => e(O) < 640), j = /* @__PURE__ */ W(() => e(F) ? 64 : 28), E = /* @__PURE__ */ W(() => e(F) ? 12 : 72), C = /* @__PURE__ */ W(() => r().length > 1), I = /* @__PURE__ */ W(() => e(C) ? `${r().length} photos in this stack` : "One photo"), K = /* @__PURE__ */ W(() => r().findIndex((re) => re.id === s()));
  let H = /* @__PURE__ */ V(null), te = /* @__PURE__ */ V(Yt(/* @__PURE__ */ new Set()));
  const le = /* @__PURE__ */ W(() => Math.max(0, e(O) - e(E) * 2)), Z = /* @__PURE__ */ W(() => Math.max(0, e(D) - e(j) - T)), ee = /* @__PURE__ */ W(() => Nc(r(), e(le), e(Z)));
  let de = /* @__PURE__ */ V(null);
  const q = /* @__PURE__ */ W(() => G0(r(), e(de))), Y = /* @__PURE__ */ W(() => e(ee).map((re, ze) => ze === e(q) ? Nc([r()[ze]], e(le), e(Z))[0] : re)), Q = /* @__PURE__ */ W(() => e(q) >= 0 ? `${e(q) + 1} of ${r().length}` : `${r().length} photos`), J = /* @__PURE__ */ W(() => r()[e(q) >= 0 ? e(q) : Math.max(0, e(K))]), fe = 200, ke = 500, ve = /* @__PURE__ */ W(() => e(C) ? e(q) : 0);
  let ce = /* @__PURE__ */ V($r), _e = /* @__PURE__ */ V(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Be = /* @__PURE__ */ V(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), ne = /* @__PURE__ */ V(
    0
    // the longer side of the photograph at its own size, once it is here
  ), be = /* @__PURE__ */ V(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ue = /* @__PURE__ */ V(null), me = /* @__PURE__ */ V(
    { state: null }
    // what has become of that one, for `Detail`
  ), Ve = /* @__PURE__ */ V(null), $e = /* @__PURE__ */ V(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Ke = /* @__PURE__ */ W(() => ({ w: e(O), h: e(D) })), Ce = (re) => ({
    ...e(Y)[re],
    x: e(Y)[re].x + e(E),
    y: e(Y)[re].y + e(j)
  });
  function Qe(re) {
    e(ve) < 0 || e(Wt) || (re.preventDefault(), !e(be) && (Ge(), At(), Ee(t_(re), { x: re.clientX, y: re.clientY })));
  }
  function Ee(re, ze) {
    const We = Ce(e(ve)), Et = $0(We, e(Le) === e(ue) ? e(ne) : 0, devicePixelRatio);
    g(ce, n_(e(ce), re, ze, We, e(Ke), Et)), e(Le) === e(ue) && e(me).state === "failed" && performance.now() - xe > vt && gi($);
  }
  const Je = 300, ot = 300;
  let yt = 1, Ie = null, Ze = !1, pe = 0, ye = 0, Te = 0, je = !1, at = !1, pt = /* @__PURE__ */ V(
    !1
    // a double tap's change of size is seen to happen
  );
  const Rt = l_({
    onpinch(re, ze, We, Et) {
      if (e(Wt) || e(_e) > 1.01) return;
      if (e(ve) >= 0) {
        const dn = Ce(e(ve)), jn = Ie && {
          x: dn.x + dn.w / 2 + e(ce).x + Ie.x * dn.w * e(ce).scale,
          y: dn.y + dn.h / 2 + e(ce).y + Ie.y * dn.h * e(ce).scale
        };
        Ee(re, jn ?? ze), g(ce, io(e(ce), We, Et, dn, e(Ke)));
        return;
      }
      if (yt *= re, yt < 1.06) return;
      const It = ut(ze), Xt = Ce(It);
      Ie = {
        x: (ze.x - Xt.x) / Xt.w - 0.5,
        y: (ze.y - Xt.y) / Xt.h - 0.5
      }, it(It, !1);
    },
    onpan(re, ze) {
      e(ve) >= 0 && e(_e) <= 1.01 && g(ce, io(e(ce), re, ze, Ce(e(ve)), e(Ke)));
    },
    onthrow(re, ze) {
      if (e(ve) < 0 || e(ce).scale <= 1 || Nt()) return;
      let We = performance.now();
      const Et = (It) => {
        const Xt = Math.min(Math.max(It - We, 0), 32);
        if (We = It, Te = 0, e(ve) < 0 || e(Wt)) return;
        const dn = e(ce);
        if (g(ce, io(e(ce), re * Xt, ze * Xt, Ce(e(ve)), e(Ke))), Xt && e(
          ce
          // at its edge
        ).x === dn.x && e(ce).y === dn.y) return;
        const jn = Math.exp(-Xt / ot);
        [re, ze] = [re * jn, ze * jn], Math.hypot(re, ze) > 0.03 && (Te = requestAnimationFrame(Et));
      };
      Te = requestAnimationFrame(Et);
    },
    ontap(re, ze) {
      if (Ze) return Zt();
      !ze || e(ve) < 0 || e(Wt) || e(_e) > 1.01 || (pe = performance.now() + Je, Ge(), g(pt, !Nt()), e(ce).scale > 1 ? g(ce, $r) : Ee(e_, re));
    }
  });
  function ie() {
    cancelAnimationFrame(Te), Te = 0, clearTimeout(ye);
  }
  function ae(re) {
    re.target.closest(".lane, .actions, .tools") || (je = Te !== 0, ie(), g(pt, !1), yt = 1, Ie = null, Ze = !re.target.closest(".frame"), Rt.down(re));
  }
  function Ae(re) {
    if (re.pointerType !== "touch") return qe();
    Rt.up(re), (Rt.moved() || je) && (pe = performance.now() + Je);
  }
  function De(re, ze) {
    performance.now() < pe || (re !== e(q) ? it(re, ze.detail === 0) : at && ze.detail !== 0 ? (clearTimeout(ye), ye = setTimeout(() => e(q) >= 0 && !e(Wt) && tt(), Je)) : tt());
  }
  function ct(re) {
    e(ce).scale <= 1 || g(be, { x: re.clientX, y: re.clientY, gone: !1 }, !0);
  }
  function xt(re) {
    if (!e(be)) return;
    const [ze, We] = [re.clientX - e(be).x, re.clientY - e(be).y];
    !e(be).gone && Math.hypot(ze, We) < 4 || (g(ce, io(e(ce), ze, We, Ce(e(ve)), e(Ke))), g(be, { x: re.clientX, y: re.clientY, gone: !0 }, !0));
  }
  function qe() {
    if (e(be)?.gone) {
      const re = (ze) => ze.stopPropagation();
      window.addEventListener("click", re, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", re, { capture: !0 }));
    }
    g(be, null);
  }
  const Le = /* @__PURE__ */ W(() => r()[e(ve)]?.id);
  zt(() => {
    e(Le), g(ce, $r), g(be, null), g(pt, !1), ie(), pn(() => e(me).state) === "loading" && g(ue, null);
  });
  function ut({ x: re, y: ze }) {
    const We = (Et) => {
      const It = Ce(Et);
      return Math.hypot(It.x + It.w / 2 - re, It.y + It.h / 2 - ze);
    };
    return r().reduce((Et, It, Xt) => We(Xt) < We(Et) ? Xt : Et, 0);
  }
  const mt = () => !gn || C0(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), Mt = /* @__PURE__ */ W(() => {
    const re = e(ce).scale * e(_e);
    if (e(Wt) || re <= 1.01 && (e(ve) < 0 || !mt())) return null;
    const { x: ze, y: We } = e(Be), Et = window.visualViewport, It = e(ve) < 0 ? ut({ x: ze + Et.width / 2, y: We + Et.height / 2 }) : e(ve);
    return e(Y)[It] && kh(Math.max(e(Y)[It].w, e(Y)[It].h) * devicePixelRatio * re) ? r()[It].id : null;
  });
  zt(() => {
    const re = e(Mt) ?? (e(ve) >= 0 && !e(Wt) && mt() ? e(Le) : null);
    if (!re) return;
    const ze = setTimeout(() => g(ue, re, !0), e(Mt) ? fe : ke);
    return () => clearTimeout(ze);
  }), zt(() => {
    e(Mt) && g($e, e(Mt), !0);
  });
  const vt = 1e3;
  let $ = /* @__PURE__ */ V(0), xe = 0;
  function He() {
    xe = performance.now(), g(me, { state: "failed" });
  }
  zt(() => {
    e($);
    const re = e(ue), ze = pn(() => r().find((It) => It.id === re)?.s);
    if (g(ne, 0), g(me, { state: null }), !ze) return;
    const We = new AbortController();
    let Et = null;
    return g(me, { state: "loading", share: null }), P0(Sh(ze), (It) => !We.signal.aborted && g(me, { state: "loading", share: It }), We.signal).then((It) => {
      We.signal.aborted || (It ? g(Ve, Et = URL.createObjectURL(It), !0) : g(me, { state: "most" }));
    }).catch(() => We.signal.aborted || He()), () => {
      We.abort(), g(Ve, null), Et && URL.revokeObjectURL(Et);
    };
  }), _n(() => {
    const re = window.visualViewport, ze = () => {
      e(_e) !== re.scale && At(), g(_e, re.scale, !0), g(Be, { x: re.offsetLeft, y: re.offsetTop });
    };
    ze();
    for (const We of ["resize", "scroll"]) re.addEventListener(We, ze);
    return () => {
      for (const We of ["resize", "scroll"]) re.removeEventListener(We, ze);
    };
  });
  function et(re, ze, We) {
    const Et = re.id === s() || We === e(q) ? o() : l().get(re.id);
    return Et ? Ic(
      {
        x: Et.left - e(E),
        y: Et.top - e(bt) - e(j),
        w: Et.width,
        h: Et.height
      },
      ze
    ) : null;
  }
  let _t = window.scrollY, bt = /* @__PURE__ */ V(0);
  zt(() => {
    o(), _t = window.scrollY;
  });
  let lt = /* @__PURE__ */ V(null);
  const Tt = /* @__PURE__ */ W(() => e(J)?.id);
  zt(() => {
    const re = e(Tt);
    let ze = !0;
    const We = setTimeout(
      async () => {
        const Et = await i()(re);
        ze && g(lt, Et, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(We);
    };
  });
  const Ne = 220, gt = 110, Nt = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Pt = /* @__PURE__ */ V(null), kt = null, Se = 0;
  const Oe = (re) => e(H)?.querySelectorAll(".frame")[re];
  function Ge() {
    kt?.cancel(), kt = null, g(Pt, null);
  }
  async function Pe(re, ze) {
    const We = e(H).querySelector(".frames").getBoundingClientRect(), Et = Oe(re).getBoundingClientRect();
    if (Ge(), g(de, ze, !0), Nt() || (g(Pt, r()[re].id, !0), await Lr(), !e(
      H
      // closed meanwhile
    ))) return;
    const It = {
      x: Et.left - We.left,
      y: Et.top - We.top,
      w: Et.width,
      h: Et.height
    }, Xt = Oe(re)?.animate({ transform: [Ic(It, e(Y)[re]) ?? "none", "none"] }, {
      duration: Ne,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Xt) return Ge();
    kt = Xt, Xt.onfinish = () => kt === Xt && Ge();
  }
  let rt = !1;
  function it(re, ze) {
    e(Wt) || (rt = ze, Pe(re, { id: r()[re].id, at: re }), e(H).focus({ preventScroll: !0 }));
  }
  async function tt() {
    const re = e(q);
    g(ce, $r), await Pe(re, null), rt && e(H) && Oe(re)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function wt(re) {
    const ze = e(q) + re;
    ze < 0 || ze >= r().length || (Ge(), g(de, { id: r()[ze].id, at: ze }, !0));
  }
  zt(() => {
    e(q), r().length < 2 && g(de, null), Lr().then(() => {
      document.activeElement === document.body && e(H)?.focus({ preventScroll: !0 });
    });
  });
  const Bt = 1600;
  let Ft = /* @__PURE__ */ V(!1), ht = 0;
  function At() {
    g(Ft, !1), clearTimeout(ht), ht = setTimeout(() => g(Ft, !0), Bt);
  }
  const Ht = 220;
  let Wt = /* @__PURE__ */ V(!1), Sn = 0;
  const bn = 2400, Zn = /* @__PURE__ */ W(() => e(me).state !== null && e(me).state !== "loading");
  let Dn = /* @__PURE__ */ V(!1);
  zt(() => {
    if (!e(Zn)) return;
    g(Dn, !0);
    const re = setTimeout(() => g(Dn, !1), bn);
    return () => {
      clearTimeout(re), g(Dn, !1);
    };
  });
  const Jt = /* @__PURE__ */ W(() => e(me).state !== null && e(ce).scale * e(_e) > 1.01 && !e(Wt) && (e(ve) < 0 || e(Le) === e(ue)) && (!e(Zn) || e(Dn) || !e(Ft)));
  function Zt() {
    e(Wt) || (Ge(), g(ce, $r), g(bt, window.scrollY - _t), g(Wt, !0), Sn = setTimeout(R(), Ht));
  }
  function Mn(re, ze = !1) {
    if (e(Wt)) return;
    if (e(q) < 0) {
      w()(re, ze);
      return;
    }
    const We = performance.now();
    ze && We - Se < gt || (Se = We, wt(re));
  }
  function qa(re) {
    const ze = [...e(H).querySelectorAll("button:not(:disabled)")].filter((It) => It.checkVisibility({ visibilityProperty: !0 })), We = ze.indexOf(document.activeElement), Et = We >= 0 || document.activeElement === e(H);
    (re.shiftKey ? We > 0 : Et && We < ze.length - 1) || (re.preventDefault(), ze.at(re.shiftKey ? -1 : 0)?.focus());
  }
  function un(re) {
    if (!(re.altKey || re.ctrlKey || re.metaKey)) {
      if (re.key === "Tab") {
        qa(re);
        return;
      }
      if (re.key === "Escape") {
        e(ce).scale > 1 ? g(ce, $r) : e(q) >= 0 && !e(Wt) ? tt() : Zt();
        return;
      }
      if ((re.key === "Enter" || re.key === " ") && re.target === e(H)) {
        if (re.preventDefault(), re.repeat || !e(C)) return;
        e(q) >= 0 ? tt() : it(Math.max(0, e(K)), !1);
        return;
      }
      re.key !== "ArrowLeft" && re.key !== "ArrowRight" || (re.preventDefault(), Mn(re.key === "ArrowLeft" ? -1 : 1, re.repeat));
    }
  }
  function en(re) {
    if (!(re.button !== 0 || !e(H).contains(re.target))) {
      if (at = re.pointerType === "touch", at) return ae(re);
      re.target.closest(".frame.near") && ct(re), re.target.closest(".frame, .lane, .actions") || Zt();
    }
  }
  _n(() => po(Zt)), zt(() => e(q) >= 0 ? po(() => !e(Wt) && tt()) : void 0), _n(() => (e(H)?.focus(), At(), () => {
    kt?.cancel(), ie(), clearTimeout(ht), clearTimeout(Sn);
  }));
  var tn = k_();
  Ot("keydown", mn, un), Ot("pointerdown", mn, en), Ot("pointermove", mn, (re) => (At(), re.pointerType === "touch" ? Rt.move(re) : xt(re))), Ot("pointerup", mn, Ae), Ot("pointercancel", mn, (re) => (Rt.cancel(re), qe()));
  let na, aa;
  var wn = f(tn);
  let ca, nr;
  St(wn, 31, r, (re) => re.id, (re, ze, We) => {
    var Et = p_();
    let It, Xt;
    var dn = f(Et);
    {
      var jn = (vn) => {
        var kn = d_(), Fn = f(kn);
        a(Fn, () => e(ze), () => e(Y)[e(We)], () => e(We) === e(K)), N(() => ge(kn, "aria-label", e(We) === e(q) ? "Back to the whole stack" : `Enlarge photo ${e(We) + 1} of ${r().length}${e(We) === e(K) ? ", the cover" : ""}`)), X("click", kn, (or) => De(e(We), or)), b(vn, kn);
      }, sr = (vn) => {
        var kn = f_(), Fn = f(kn);
        a(Fn, () => e(ze), () => e(Y)[e(We)], () => !0), b(vn, kn);
      };
      G(dn, (vn) => {
        e(C) ? vn(jn) : vn(sr, -1);
      });
    }
    var Gr = v(dn, 2);
    {
      var fa = (vn) => {
        var kn = g_();
        let Fn;
        var or = f(kn);
        {
          var Xr = (Sa) => {
            var y = v_(), A = f(y);
            Rl(A), b(Sa, y);
          }, Gs = (Sa) => {
            var y = h_(), A = f(y);
            Rl(A), X("click", y, () => d()("cover", e(ze))), b(Sa, y);
          };
          G(or, (Sa) => {
            e(We) === e(K) ? Sa(Xr) : Sa(Gs, -1);
          });
        }
        var Mr = v(or, 2);
        N(() => Fn = Ue(kn, 1, "tools svelte-5g1i2z", null, Fn, {
          small: e(Y)[e(We)].w < 264,
          tiny: e(Y)[e(We)].w < 130
        })), X("click", Mr, () => d()("remove", e(ze))), b(vn, kn);
      };
      G(Gr, (vn) => {
        e(C) && c() && vn(fa);
      });
    }
    N(
      (vn, kn) => {
        It = Ue(Et, 1, "frame svelte-5g1i2z", null, It, vn), Xt = Vt(Et, "", Xt, kn);
      },
      [
        () => ({
          cover: e(We) === e(K),
          large: e(We) === e(q),
          top: e(ze).id === e(Pt),
          near: e(We) === e(ve) && e(ce).scale > 1,
          eased: e(We) === e(ve) && e(pt),
          held: e(We) === e(ve) && e(be) !== null,
          flies: e(We) === e(K) || l().has(e(ze).id) || e(Wt) && e(We) === e(q)
        }),
        () => ({
          left: `${e(Y)[e(We)].x ?? ""}px`,
          top: `${e(Y)[e(We)].y ?? ""}px`,
          width: `${e(Y)[e(We)].w ?? ""}px`,
          height: `${e(Y)[e(We)].h ?? ""}px`,
          "--flight": et(e(ze), e(Y)[e(We)], e(We)),
          scale: e(We) === e(ve) && e(ce).scale > 1 ? e(ce).scale : null,
          translate: e(We) === e(ve) && e(ce).scale > 1 ? `${e(ce).x}px ${e(ce).y}px` : null
        })
      ]
    ), Ov(Et, () => T0, () => ({ duration: e(q) >= 0 || Nt() ? 0 : 220 })), b(re, Et);
  });
  var Gn = v(wn, 2);
  let Fe;
  var ma = f(Gn);
  {
    var Dr = (re) => {
      var ze = m_(), We = f(ze);
      N(() => L(We, e(Q))), b(re, ze);
    };
    G(ma, (re) => {
      e(C) && re(Dr);
    });
  }
  var jr = v(ma, 2), xr = f(jr), ua = v(jr, 2);
  {
    var Fr = (re) => {
      var ze = __(), We = Xe(ze);
      let Et;
      var It = f(We);
      Rl(It);
      var Xt = v(It, 1, !0), dn = v(We, 2), jn = f(dn);
      N(() => {
        Et = Ue(We, 1, "crown svelte-5g1i2z", null, Et, { on: e(q) === e(K) }), ge(We, "aria-disabled", e(q) === e(K)), L(Xt, e(q) === e(K) ? "Cover" : "Make cover"), L(jn, e(F) ? "Take out" : "Take out of stack");
      }), X("click", We, () => e(q) !== e(K) && d()("cover", e(J))), X("click", dn, () => d()("remove", e(J))), b(re, ze);
    }, kr = (re) => {
      var ze = b_(), We = v(f(ze)), Et = f(We);
      N(
        (It) => {
          ze.disabled = !e(lt)?.day, L(Et, It);
        },
        [() => e(lt)?.day ? ft(e(lt).count) : ""]
      ), X("click", ze, () => u()(s())), b(re, ze);
    };
    G(ua, (re) => {
      e(q) >= 0 && c() ? re(Fr) : u() && re(kr, 1);
    });
  }
  var ar = v(ua, 2);
  {
    var ms = (re) => {
      var ze = w_();
      N(() => ge(ze, "title", e(C) && e(q) < 0 ? "Show the cover in its folder" : null)), X("click", ze, () => p()(e(J))), b(re, ze);
    };
    G(ar, (re) => {
      p() && !(e(F) && e(q) >= 0) && re(ms);
    });
  }
  var Br = v(ar, 2);
  {
    var Hr = (re) => {
      var ze = y_(), We = f(ze);
      N(() => L(We, M() ? "Put back" : "Take out")), X("click", ze, () => k()(e(J))), b(re, ze);
    };
    G(Br, (re) => {
      k() && (!e(C) || e(q) >= 0) && re(Hr);
    });
  }
  var rr = v(Br, 2);
  {
    var qr = (re) => {
      var ze = x_(), We = f(ze);
      N(() => L(We, e(C) ? "Reset stack" : "Put back in stack")), X("click", ze, () => d()("reset")), b(re, ze);
    }, Ks = /* @__PURE__ */ W(() => e(q) < 0 && c() && (e(C) || U0(c())));
    G(rr, (re) => {
      e(Ks) && re(qr);
    });
  }
  Pn(Gn, (re) => zn?.(re));
  var Wr = v(Gn, 2);
  B0(Wr, Uv(() => e(me), {
    get shown() {
      return e(Jt);
    },
    get corner() {
      return e(Be);
    },
    get pinch() {
      return e(_e);
    }
  }));
  var Wa = v(Wr, 2);
  let ka, Yr;
  var da = f(Wa);
  Pn(da, (re) => zn?.(re));
  var Sr = v(Wa, 2);
  let Ur, Kr;
  var nn = f(Sr);
  Pn(nn, (re) => zn?.(re));
  var La = v(Sr, 2);
  let Qn;
  var Ya = f(La);
  Pn(Ya, (re) => zn?.(re)), Kn(tn, (re) => g(H, re), () => e(H)), N(
    (re) => {
      na = Ue(tn, 1, "glass pane svelte-5g1i2z", null, na, {
        resting: e(Ft),
        leaving: e(Wt),
        still: h(),
        fixing: _()
      }), ge(tn, "aria-label", e(I)), aa = Vt(tn, "", aa, {
        "--leave": "220ms",
        "touch-action": e(_e) > 1.01 ? "auto" : "none"
      }), ca = Ue(wn, 1, "frames svelte-5g1i2z", null, ca, { one: e(q) >= 0, moving: e(Pt) !== null }), nr = Vt(wn, "", nr, { inset: `${e(j) ?? ""}px ${e(E) ?? ""}px 84px` }), Fe = Ue(Gn, 1, "glass actions svelte-5g1i2z", null, Fe, { narrow: e(F) }), L(xr, re), ka = Ue(Wa, 1, "lane svelte-5g1i2z", null, ka, { narrow: e(F) }), Yr = Vt(Wa, "", Yr, {
        width: "44px",
        left: `${(e(F) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), ge(da, "title", `${e(q) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ge(da, "aria-label", e(q) >= 0 ? "Previous in this stack" : "Previous"), da.disabled = e(q) >= 0 ? e(q) === 0 : !m(), Ur = Ue(Sr, 1, "lane svelte-5g1i2z", null, Ur, { narrow: e(F) }), Kr = Vt(Sr, "", Kr, {
        width: "44px",
        right: `${(e(F) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), ge(nn, "title", `${e(q) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ge(nn, "aria-label", e(q) >= 0 ? "Next in this stack" : "Next"), nn.disabled = e(q) >= 0 ? e(q) === r().length - 1 : !x(), Qn = Vt(La, "", Qn, {
        width: "44px",
        right: `${(e(F) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), ge(Ya, "title", e(q) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(lt)?.day ? pr(e(lt).day, e(F) ? "short" : "long") : ""
    ]
  ), Ot("wheel", tn, Qe), X("click", da, () => Mn(-1)), X("click", nn, () => Mn(1)), X("click", Ya, Zt), Nr(tn, "clientWidth", (re) => g(O, re)), Nr(tn, "clientHeight", (re) => g(D, re)), b(n, tn), jt();
}
qt(["click"]);
var M_ = /* @__PURE__ */ S('<span class="err svelte-uzy12d"> </span>'), E_ = /* @__PURE__ */ S('<span class="muted svelte-uzy12d"> </span>'), T_ = /* @__PURE__ */ S(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), A_ = /* @__PURE__ */ S('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function R_(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ V(null), r = /* @__PURE__ */ V(!1), s = /* @__PURE__ */ V(null);
  async function o() {
    g(r, !0), g(s, null);
    try {
      g(a, await Ut.probe(), !0);
    } catch (h) {
      g(s, String(h), !0);
    } finally {
      g(r, !1);
    }
  }
  var l = A_(), i = f(l), u = f(i), c = v(i, 2);
  {
    var d = (h) => {
      var m = M_(), x = f(m);
      N(() => L(x, e(s))), b(h, m);
    }, _ = (h) => {
      var m = ea(), x = Xe(m);
      {
        var w = (k) => {
          var M = E_(), R = f(M);
          N(
            (O) => L(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), b(k, M);
        }, p = (k) => {
          var M = T_(), R = f(M), O = f(R), D = v(R, 2), T = f(D);
          N(
            (z) => {
              L(O, z), L(T, e(a).command);
            },
            [() => ft(e(a).worklist)]
          ), b(k, M);
        };
        G(x, (k) => {
          e(a).worklist === 0 ? k(w) : k(p, -1);
        });
      }
      b(h, m);
    };
    G(c, (h) => {
      e(s) ? h(d) : e(a) && h(_, 1);
    });
  }
  N(() => {
    i.disabled = e(r), L(u, e(r) ? "Checking…" : "Check for unmeasured files");
  }), X("click", i, o), b(n, l), jt();
}
qt(["click"]);
var P_ = /* @__PURE__ */ S("<button> </button>"), z_ = /* @__PURE__ */ S('<p class="bad svelte-1xjbga"> </p>'), O_ = /* @__PURE__ */ S('<p class="muted svelte-1xjbga"> </p>'), C_ = /* @__PURE__ */ Jn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), L_ = /* @__PURE__ */ Jn('<path d="m4 4 8 8M12 4l-8 8"></path>'), N_ = /* @__PURE__ */ Jn('<circle cx="8" cy="8"></circle>'), I_ = /* @__PURE__ */ S('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), D_ = /* @__PURE__ */ S('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), j_ = /* @__PURE__ */ S(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), F_ = /* @__PURE__ */ S('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function B_(n, t) {
  Dt(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(!1), o = /* @__PURE__ */ V(null), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null);
  const u = /* @__PURE__ */ W(() => e(r)?.state === "running"), c = /* @__PURE__ */ W(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ W(() => e(r)?.steps.find((J) => J.state === "failed"));
  zt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function _() {
    try {
      const J = await Ut.rebuildStatus();
      g(r, J, !0), g(o, null), J.state === "done" && J.started_at !== e(i) && (g(i, J.started_at, !0), t.oncomplete?.());
    } catch (J) {
      g(o, String(J), !0);
    }
  }
  _n(() => {
    _();
  }), zt(() => {
    if (!e(u)) return;
    const J = setInterval(_, 700);
    return () => clearInterval(J);
  });
  async function h() {
    g(s, !0), g(o, null);
    try {
      g(r, await Ut.rebuild(), !0);
    } catch (J) {
      g(o, String(J), !0);
    }
  }
  var m = F_(), x = Xe(m), w = f(x), p = f(w), k = v(w, 2);
  {
    var M = (J) => {
      var fe = P_();
      let ke;
      var ve = f(fe);
      N(() => {
        ke = Ue(fe, 1, "link svelte-1xjbga", null, ke, { bad: e(r).state === "failed" }), L(ve, e(u) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", fe, () => g(s, !0)), b(J, fe);
    };
    G(k, (J) => {
      e(r) && e(r).state !== "idle" && J(M);
    });
  }
  var R = v(x, 2), O = f(R), D = f(O), T = f(D), z = v(D, 2);
  {
    var F = (J) => {
      var fe = z_(), ke = f(fe);
      N(() => L(ke, e(o))), b(J, fe);
    };
    G(z, (J) => {
      e(o) && J(F);
    });
  }
  var j = v(z, 2), E = f(j);
  {
    var C = (J) => {
      var fe = fn();
      N(() => L(fe, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), b(J, fe);
    }, I = (J) => {
      var fe = fn("The grid now matches your rules.");
      b(J, fe);
    }, K = (J) => {
      var fe = fn("This can take a few minutes. You can close this and it carries on.");
      b(J, fe);
    };
    G(E, (J) => {
      e(r)?.state === "failed" ? J(C) : e(r)?.state === "done" ? J(I, 1) : e(u) && J(K, 2);
    });
  }
  var H = v(j, 2);
  {
    var te = (J) => {
      var fe = O_(), ke = f(fe);
      N(() => L(ke, e(r).error)), b(J, fe);
    };
    G(H, (J) => {
      e(r)?.state === "failed" && J(te);
    });
  }
  var le = v(H, 2);
  St(le, 21, () => e(r)?.steps ?? [], Da, (J, fe) => {
    var ke = D_(), ve = f(ke), ce = f(ve), _e = f(ce);
    {
      var Be = (Je) => {
        var ot = C_();
        b(Je, ot);
      }, ne = (Je) => {
        var ot = L_();
        b(Je, ot);
      }, be = (Je) => {
        var ot = N_();
        N(() => ge(ot, "r", e(fe).state === "running" ? 4 : 2)), b(Je, ot);
      };
      G(_e, (Je) => {
        e(fe).state === "done" ? Je(Be) : e(fe).state === "failed" ? Je(ne, 1) : Je(be, -1);
      });
    }
    var ue = v(ve, 2), me = f(ue), Ve = v(me), $e = f(Ve), Ke = v(ue, 2), Ce = f(Ke), Qe = v(Ke, 2);
    {
      var Ee = (Je) => {
        var ot = I_(), yt = v(f(ot), 2), Ie = f(yt);
        N(
          (Ze) => {
            ot.open = e(fe).state === "failed", L(Ie, Ze);
          },
          [() => e(fe).log.join(`
`)]
        ), b(Je, ot);
      };
      G(Qe, (Je) => {
        e(fe).log.length && Je(Ee);
      });
    }
    N(() => {
      Ue(ke, 1, cl(e(fe).state), "svelte-1xjbga"), L(me, a[e(fe).name] ?? e(fe).name), L($e, `, ${e(fe).state ?? ""}`), L(Ce, e(fe).seconds === null ? "" : e(fe).seconds + " s");
    }), b(J, ke);
  });
  var Z = v(le, 2);
  {
    var ee = (J) => {
      var fe = j_(), ke = v(f(fe), 6), ve = f(ke);
      N(() => L(ve, `python -m photolib.restore_state ${e(c) ?? ""}`)), b(J, fe);
    };
    G(Z, (J) => {
      e(c) && J(ee);
    });
  }
  var de = v(Z, 2), q = f(de), Y = f(q), Q = v(q, 2);
  ll(Q, !0), Kn(R, (J) => g(l, J), () => e(l)), N(() => {
    w.disabled = e(u), L(p, e(u) ? "Applying…" : "Apply to grid"), L(T, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), L(Y, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), X("click", w, h), Ot("close", R, () => g(s, !1)), X("click", R, (J) => J.target === e(l) && g(s, !1)), X("click", Q, () => g(s, !1)), b(n, m), jt();
}
qt(["click"]);
var H_ = /* @__PURE__ */ S('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), jc = /* @__PURE__ */ S("<option> </option>"), q_ = /* @__PURE__ */ S('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), W_ = /* @__PURE__ */ S('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function Y_(n, t) {
  Dt(t, !0);
  let a = se(t, "candidate", 3, null), r = se(t, "saving", 3, !1), s = se(t, "counts", 3, null), o = se(t, "busy", 3, !1);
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
  }, u = {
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
  }, c = {
    "=": "is",
    in: "is one of",
    "<=": "at most",
    ">": "over",
    "is null": "is unknown"
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), _ = /* @__PURE__ */ W(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ W(() => !!a() && a().op !== "is null"), m = /* @__PURE__ */ W(() => (a()?.decision ?? "exclude") === "exclude"), x = /* @__PURE__ */ W(() => {
    if (!s())
      return o() ? "Counting…" : e(m) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, D = ta(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const T = `${ft(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${D})`;
    return O > 0 ? `Excludes ${T} more.` : `Brings back ${T}.`;
  });
  function w(O, D) {
    const T = { ...a(), [O]: D };
    if (O === "column") {
      const z = i[D] ?? ["="];
      z.includes(T.op) || (T.op = z[0]), T.value = d.has(D) ? 0 : "";
    }
    O === "op" && D === "is null" && (T.value = null), O === "value" && d.has(T.column) && (T.value = Number(D) || 0), t.onedit(T);
  }
  var p = ea(), k = Xe(p);
  {
    var M = (O) => {
      var D = H_(), T = f(D), z = f(T), F = v(T, 2);
      N((j) => L(z, `Showing ${j ?? ""}.`), [() => Qo(a()).toLowerCase()]), X("click", F, function(...j) {
        t.onclear?.apply(this, j);
      }), b(O, D);
    }, R = (O) => {
      var D = W_(), T = f(D), z = f(T), F = f(z);
      F.value = F.__value = "exclude";
      var j = v(F);
      j.value = j.__value = "include";
      var E;
      Ro(z);
      var C = v(z, 2);
      St(C, 21, () => l, Da, (ne, be) => {
        var ue = jc(), me = f(ue), Ve = {};
        N(() => {
          L(me, u[e(be)]), Ve !== (Ve = e(be)) && (ue.value = (ue.__value = e(be)) ?? "");
        }), b(ne, ue);
      });
      var I;
      Ro(C);
      var K = v(C, 2);
      St(K, 21, () => e(_), Da, (ne, be) => {
        var ue = jc(), me = f(ue), Ve = {};
        N(() => {
          L(me, c[e(be)]), Ve !== (Ve = e(be)) && (ue.value = (ue.__value = e(be)) ?? "");
        }), b(ne, ue);
      });
      var H;
      Ro(K);
      var te = v(K, 2);
      {
        var le = (ne) => {
          var be = q_();
          N(() => vr(be, a().value ?? "")), X("input", be, (ue) => w("value", ue.currentTarget.value)), b(ne, be);
        };
        G(te, (ne) => {
          e(h) && ne(le);
        });
      }
      var Z = v(te, 2), ee = f(Z);
      ee.value = ee.__value = "end";
      var de = v(ee);
      de.value = de.__value = "0";
      var q;
      Ro(Z);
      var Y = v(T, 2), Q = f(Y), J = f(Q), fe = f(J), ke = v(J, 2), ve = f(ke), ce = v(Q, 2), _e = f(ce), Be = v(ce, 2);
      N(
        (ne, be, ue) => {
          E !== (E = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", so(z, a().decision ?? "exclude")), I !== (I = a().column) && (C.value = (C.__value = a().column) ?? "", so(C, a().column)), H !== (H = a().op) && (K.value = (K.__value = a().op) ?? "", so(K, a().op)), q !== (q = ne) && (Z.value = (Z.__value = ne) ?? "", so(Z, ne)), L(fe, e(x)), ge(ke, "title", be), L(ve, ue), ce.disabled = r(), L(_e, r() ? "Saving…" : e(m) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => Np(a()),
          () => Qo(a())
        ]
      ), X("change", z, (ne) => w("decision", ne.currentTarget.value)), X("change", C, (ne) => w("column", ne.currentTarget.value)), X("change", K, (ne) => w("op", ne.currentTarget.value)), X("change", Z, (ne) => w("at", ne.currentTarget.value)), X("click", ce, function(...ne) {
        t.onconfirm?.apply(this, ne);
      }), X("click", Be, function(...ne) {
        t.onclear?.apply(this, ne);
      }), b(O, D);
    };
    G(k, (O) => {
      a() && t.screen.rule === !1 ? O(M) : a() && O(R, 1);
    });
  }
  b(n, p), jt();
}
qt(["click", "change", "input"]);
var U_ = /* @__PURE__ */ S('<span class="svelte-aof9c2"> </span>'), K_ = /* @__PURE__ */ S('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), G_ = /* @__PURE__ */ S('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), X_ = /* @__PURE__ */ S('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function V_(n, t) {
  Dt(t, !0);
  let a = se(t, "rules", 19, () => []), r = se(t, "unmatched", 3, null), s = se(t, "busy", 3, !1);
  var o = X_(), l = f(o), i = v(f(l));
  {
    var u = (w) => {
      var p = U_(), k = f(p);
      N(() => L(k, a().length)), b(w, p);
    };
    G(i, (w) => {
      a().length && w(u);
    });
  }
  var c = v(l, 2), d = f(c), _ = v(c, 2), h = f(_);
  St(h, 19, a, (w) => w.id, (w, p, k) => {
    var M = K_(), R = f(M), O = f(R), D = v(R, 2), T = f(D), z = v(D, 2);
    let F;
    var j = f(z), E = v(z, 2), C = f(E), I = v(E, 2), K = f(I), H = v(K, 2), te = v(H, 2);
    N(
      (le, Z, ee) => {
        L(O, e(k) + 1), ge(D, "title", e(p).predicate), L(T, le), F = Ue(z, 1, "dec svelte-aof9c2", null, F, { exclude: e(p).decision === "exclude" }), L(j, e(p).decision === "exclude" ? "Exclude" : "Keep"), L(C, `${Z ?? ""} files · ${ee ?? ""}`), K.disabled = s() || e(k) === 0, ge(K, "aria-label", `Move rule ${e(k) + 1} up`), H.disabled = s() || e(k) === a().length - 1, ge(H, "aria-label", `Move rule ${e(k) + 1} down`), te.disabled = s(), ge(te, "aria-label", `Delete rule ${e(k) + 1}`);
      },
      [
        () => Qo(e(p).term),
        () => ft(e(p).paths),
        () => ta(e(p).bytes)
      ]
    ), X("click", K, () => t.onmove(e(p), e(k) - 1)), X("click", H, () => t.onmove(e(p), e(k) + 1)), X("click", te, () => t.ondelete(e(p))), b(w, M);
  });
  var m = v(h, 2);
  {
    var x = (w) => {
      var p = G_(), k = v(f(p), 6), M = f(k);
      N((R, O) => L(M, `${R ?? ""} files · ${O ?? ""}`), [
        () => ft(r().paths),
        () => ta(r().bytes)
      ]), b(w, p);
    };
    G(m, (w) => {
      r() && w(x);
    });
  }
  N(() => L(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), b(n, o), jt();
}
qt(["click"]);
function tl(n) {
  return n.k ?? n.s;
}
function xs(n) {
  const t = n.m ?? [n];
  return {
    key: tl(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function J_(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || Z_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function Z_(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Fc(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function Pl(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function Q_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function $_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Ud(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Ud(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function eb(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return $_(n) + `
` + a;
}
function tb() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const u = (c) => Yn(n[c.from]) !== Yn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, d, _, h, m = null, x = !1, w = Us) {
      (!(d === r && _ === s && m === o && x === l && w === i) || c[0] !== n[0] || c.length < a) && (t = [], a = 0, r = d, s = _, o = m, l = x, i = w), n = c, !(r <= 0) && (a = Bo(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(c) {
      const d = Xn(t, c, c);
      if (!d) return;
      const _ = t[d[0]];
      return u(_) ? null : Ir(n, _.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((c) => !u(c)).flatMap(
      (c) => (c.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[Kd(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const d = Xn(t, c, c);
      if (!d) return -1;
      const _ = t[d[0]];
      return (_.top < c ? t[d[0] + 1] ?? _ : _).from;
    },
    step: (c, d, _, h) => nb({ rows: t, items: n, width: r, look: s }, c, d, _, h)
  };
}
function Kd(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function nb({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const u = n[n.length - 1].to - 1, c = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: u }[o];
  if (c !== void 0) return { at: Math.max(0, Math.min(u, c)), goal: null };
  const d = Kd(n, s);
  let _;
  if (o === "ArrowUp") _ = d - 1;
  else if (o === "ArrowDown") _ = d + 1;
  else if (o === "PageUp") _ = Math.min(d - 1, p(n[d].top - l));
  else if (o === "PageDown") _ = Math.max(d + 1, p(n[d].top + l));
  else return null;
  const h = mr(n[d], t, a, r)[s - n[d].from], m = i ?? h.x + h.w / 2;
  if (_ < 0 || _ >= n.length) return { at: s, goal: m };
  const x = (k) => Math.max(k.x - m, m - k.x - k.w, 0);
  return { at: mr(n[_], t, a, r).reduce(
    (k, M) => x(M) < x(k) ? M : k
  ).index, goal: m };
  function p(k) {
    return Xn(n, k, k)[0];
  }
}
function ab(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: w, top: p }, k) => {
    if (!w) return;
    const M = w.slice(0, 4);
    s.at(-1)?.year !== M && s.push({ year: M, held: [] }), s.at(-1).held.push({ day: w, top: p, end: Math.max(p, Math.min(t, n[k + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((w) => w.held), l = o[0].day > o.at(-1).day, i = s.length;
  let u = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), c = Math.min(36, Math.floor((a - 12 * u) / i));
  const d = c >= 14;
  d || (u = 14, c = Math.min(36, a / i));
  const _ = d ? s.find((w) => w.year === r) ?? s[0] : null, h = i * c + (d ? 12 * u : 0) - Math.max(0, c - u);
  let m = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((w) => {
    const p = { year: w.year, y: m, tall: c + (w === _ ? 12 * u : 0), slots: Array(12).fill(null) }, k = w === _ ? u : Math.max(0, c - u) / 12;
    for (const M of w.held) {
      const R = Number(M.day.slice(5, 7)) - 1, O = l ? 11 - R : R;
      p.slots[O] = { ...M, y: m + u + O * k, tall: k };
    }
    return m += p.tall, p;
  }), pitch: u, named: d, newest: l };
}
function zl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var rb = /* @__PURE__ */ S("<b> </b>"), sb = /* @__PURE__ */ S("<div><span> </span> <!></div>"), ob = /* @__PURE__ */ S('<div role="presentation" aria-hidden="true"></div>');
function lb(n, t) {
  Dt(t, !0);
  let a = se(t, "months", 19, () => []), r = se(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ V(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ V(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ V(
    null
    // the pointer, down the edge
  ), u = /* @__PURE__ */ V(!1), c = /* @__PURE__ */ V(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ V(
    null
    // the year that is open
  );
  const _ = /* @__PURE__ */ W(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ W(() => ab(a(), e(_), e(l), e(d))), m = /* @__PURE__ */ W(() => e(h).rungs), x = /* @__PURE__ */ W(() => e(i) === null || !e(m).length ? null : zl(e(h), e(i))), w = /* @__PURE__ */ W(() => {
    const C = Array.from({ length: 12 }, (I, K) => eg(`2001-${String(K + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? C.reverse() : C;
  });
  zt(() => {
    const C = e(o)?.slice(0, 4);
    if (e(u) || !C) return;
    const I = setTimeout(() => g(d, C, !0), s);
    return () => clearTimeout(I);
  });
  let p = null;
  zt(() => {
    r() || !a().length || (p = null, pn(M));
  });
  function k({ day: C, top: I }) {
    window.scrollTo(0, I), p = { day: C, y: window.scrollY }, M();
  }
  function M() {
    p?.y !== window.scrollY && (p = null);
    const C = p ? p.day : t.dayAt(window.scrollY);
    C !== void 0 && C?.slice(0, 7) !== e(o)?.slice(0, 7) && g(o, C, !0), e(o) && g(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), _n(() => (window.addEventListener("scroll", M, { passive: !0 }), () => window.removeEventListener("scroll", M)));
  const R = (C) => Math.max(0, Math.min(e(l), C.clientY - C.currentTarget.getBoundingClientRect().top));
  function O(C) {
    C.button !== 0 || !e(m).length || (C.preventDefault(), C.currentTarget.setPointerCapture(C.pointerId), g(u, !0), g(i, R(C), !0), k(zl(e(h), e(i))));
  }
  function D(C) {
    const I = e(i);
    g(i, R(C), !0), e(u) && e(i) !== I && k(zl(e(h), e(i)));
  }
  function T(C) {
    g(u, !1), g(i, null), C.pointerType !== "mouse" && g(c, !1);
  }
  function z() {
    e(u) || (g(c, !1), g(i, null));
  }
  var F = ob();
  let j, E;
  St(F, 21, () => a().length > 1 ? e(m) : [], (C) => C.year, (C, I) => {
    const K = /* @__PURE__ */ W(() => e(o)?.startsWith(e(I).year));
    var H = sb();
    let te, le;
    var Z = f(H);
    let ee;
    var de = f(Z), q = v(Z, 2);
    St(q, 17, () => e(I).slots, Da, (Y, Q, J) => {
      var fe = rb();
      let ke;
      Vt(fe, "", {}, { "--slot": J + 1 });
      var ve = f(fe);
      N(
        (ce) => {
          ke = Ue(fe, 1, "svelte-13u5rpl", null, ke, ce), L(ve, e(Q) ? e(w)[J] : "");
        },
        [
          () => ({
            none: !e(Q),
            here: e(K) && e(Q)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(Q) && e(Q).day === e(x)?.day
          })
        ]
      ), b(Y, fe);
    }), N(
      (Y, Q) => {
        te = Ue(H, 1, "rung svelte-13u5rpl", null, te, { open: e(h).named && e(I).year === e(d) }), le = Vt(H, "", le, { "--y": `${e(I).y ?? ""}px` }), ee = Ue(Z, 1, "svelte-13u5rpl", null, ee, Y), L(de, Q);
      },
      [
        () => ({
          here: e(K),
          aim: e(x)?.day.startsWith(e(I).year)
        }),
        () => e(I).year.slice(2)
      ]
    ), b(C, H);
  }), N(() => {
    j = Ue(F, 1, "edge svelte-13u5rpl", null, j, { using: e(c) }), ge(F, "hidden", r()), E = Vt(F, "", E, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Ot("pointerenter", F, () => g(c, !0)), X("pointerdown", F, O), X("pointermove", F, D), X("pointerup", F, T), Ot("pointercancel", F, T), Ot("pointerleave", F, z), Nr(F, "clientHeight", (C) => g(l, C)), b(n, F), jt();
}
qt(["pointerdown", "pointermove", "pointerup"]);
const rs = 640, ib = rs * rs / 2, cr = 32, Bc = 24, Hc = 8, cb = 3, ub = 15e3, db = 2, fb = 4, vb = 80;
function hb(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), c = [], d = [];
  let _ = [], h = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), w = 0, p = 0, k = 0, M = 0, R = !1, O = !1;
  function D(I) {
    if (!O) {
      _ = I.slice(0, cr * (R ? s.length : Bc)), h = new Set(_);
      for (let K = _.length - 1; K >= 0; K--) {
        const H = o.get(_[K]);
        H !== void 0 && (o.delete(_[K]), o.set(_[K], H));
      }
      T();
    }
  }
  function T() {
    const I = performance.now();
    for (; !O && k < cb && c.length < Hc * 2; ) {
      const K = [];
      for (const H of _)
        if (!(o.has(H) || i.has(H) || I - (u.get(H) ?? -1 / 0) < ub) && K.push(H) === Hc)
          break;
      if (!K.length) return;
      for (const H of K) i.add(H);
      z(K);
    }
  }
  async function z(I) {
    k++;
    try {
      const K = await fetch("/g?l=" + I.join("."));
      if (!K.ok) throw new Error(String(K.status));
      const H = new Uint8Array(await K.arrayBuffer());
      let te = I.length;
      I.forEach((le, Z) => {
        if (H[Z] !== 1) {
          u.set(le, performance.now()), i.delete(le);
          return;
        }
        c.push({ hash: le, data: H.subarray(te, te += ib) });
      });
    } catch {
      for (const K of I)
        u.set(K, performance.now()), i.delete(K);
    }
    k--, !O && (c.length && !M && (M = requestAnimationFrame(E)), T());
  }
  function F() {
    for (; !R; ) j();
    if (l.length) return l.pop();
    for (const [I, K] of o)
      if (!(h.has(I) || m.has(I)))
        return o.delete(I), K;
    return null;
  }
  function j() {
    const I = n.createTexture();
    if (n.bindTexture(r, I), n.texStorage3D(r, 1, t, rs, rs, cr), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(I), R = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const K = s.push(I) * cr - cr;
    for (let H = cr - 1; H >= 0; H--) l.push(K + H);
    R = s.length === Bc;
  }
  function E() {
    if (M = 0, O) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const I = performance.now() + 2;
    for (; c.length && d.length < fb && performance.now() < I; ) {
      for (let K = 0; K < db && c.length; ) {
        const { hash: H, data: te } = c.shift();
        if (i.delete(H), !h.has(H)) continue;
        const le = F();
        if (le === null) {
          u.set(H, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(le / cr)]), n.compressedTexSubImage3D(r, 0, 0, 0, le % cr, rs, rs, 1, t, te), o.set(H, le), x.add(H), K++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    c.length && (M = requestAnimationFrame(E)), x.size && !p && (p = setTimeout(C, Math.max(0, w + vb - performance.now()))), T();
  }
  function C() {
    p = 0, w = performance.now();
    const I = x;
    x = /* @__PURE__ */ new Set(), a(I);
  }
  return {
    SIDE: rs,
    want: D,
    /** Where a photograph's is, or null. */
    find(I) {
      const K = o.get(I);
      return K === void 0 ? null : { texture: s[Math.floor(K / cr)], layer: K % cr };
    },
    /** These stay where they are until something else is pinned. */
    pin(I) {
      m = I;
    },
    stop() {
      O = !0, cancelAnimationFrame(M), clearTimeout(p), c.length = 0, o.clear();
    }
  };
}
const Ar = 256, qc = Ar * Ar / 2, gb = 0.9, ks = 256, pb = 128, mb = 64, Wc = 2, _b = 2, bb = 5e3, wb = 8, yb = 16, xb = 4, kb = 5, Yc = 1, Uc = [4, 4, 4, 4, 3, 2], Ol = 21, Fi = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, Sb = 12, Mb = `#version 300 es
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
}`, Eb = `#version 300 es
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
function oi(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Kc(n, t, { x: a, y: r, w: s, h: o }) {
  return Li(n, t, s, o).map(({ rest: l }) => {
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
const li = (n) => n > Ar * gb;
function Tb(n, t, a, r, s) {
  const o = s ? a - t * (1 + Yc) : t * Yc;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function Ab(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, Mb], [n.FRAGMENT_SHADER, Eb]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function Rb(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? Ab(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, u = r.getParameter(r.MAX_TEXTURE_SIZE), c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set(), h = [];
  let m = 0, x = !1, w = !1;
  r.useProgram(o);
  const p = (Ie) => r.getUniformLocation(o, Ie), k = p("size"), M = p("from"), R = p("to"), O = p("turn"), D = p("spread"), T = p("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Ie of Uc.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const F = hb(r, l, (Ie) => {
    for (const Ze of Ie) _e.has(Ze) && (ne = !0);
    ne && t.arrived();
  }), j = [];
  let E = 0, C = !1, I = 0, K = 0;
  function H() {
    for (; !w && !x && !C && E < Wc && E + j.length < Wc + _b; ) {
      const Ie = t.next(mb);
      if (!Ie.length) break;
      for (const Ze of Ie) d.add(Ze);
      le(Ie);
    }
    w || E || j.length || (_.size && !x && !K && I < wb && (K = setTimeout(te, bb * 2 ** Math.min(I++, 4))), t.idle());
  }
  function te() {
    clearTimeout(K), K = 0, C = !1;
    for (const Ie of _) d.delete(Ie);
    _.clear(), H();
  }
  async function le(Ie) {
    E++;
    try {
      const Ze = await fetch("/g?s=" + Ie.join("."));
      if (!Ze.ok) throw new Error(String(Ze.status));
      const pe = new Uint8Array(await Ze.arrayBuffer()), ye = Ie.filter((Te, je) => pe[je] === 1);
      ye.length && (j.push({ hashes: ye, data: pe.subarray(Ie.length) }), I = 0), Ie.forEach((Te, je) => pe[je] === 1 || _.add(Te));
    } catch {
      for (const Ze of Ie) _.add(Ze);
      C = !0;
    }
    E--, !w && (j.length && de(), H());
  }
  const Z = [];
  let ee = 0;
  function de() {
    !ee && !w && (ee = requestAnimationFrame(q));
  }
  function q() {
    if (ee = 0, w) return;
    for (; Z.length && r.getSyncParameter(Z[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(Z.shift());
    const Ie = performance.now() + 2;
    let Ze = !1;
    for (; j.length && !x && Z.length < xb && performance.now() < Ie; ) {
      const pe = j[0], ye = m % ks;
      if (ye === 0 && !Y()) break;
      const Te = Math.min(yb, pe.hashes.length, ks - ye);
      r.bindTexture(i, h[Math.floor(m / ks)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ye,
        Ar,
        Ar,
        Te,
        l,
        pe.data.subarray(0, Te * qc)
      );
      for (const je of pe.hashes.splice(0, Te))
        c.set(je, m++), ce.has(je) && (ne = !0);
      pe.data = pe.data.subarray(Te * qc), pe.hashes.length || j.shift(), Z.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ze = !0;
    }
    x && (j.length = 0), Ze && t.arrived(), j.length && de(), H();
  }
  function Y() {
    if (h.length >= pb)
      return x = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Ar, Ar, ks), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ie), !0);
  }
  let Q = 0, J = 0, fe = 0, ke = 0, ve = !0;
  const ce = /* @__PURE__ */ new Set(), _e = /* @__PURE__ */ new Set();
  let Be = /* @__PURE__ */ new Set(), ne = !1, be = "";
  function ue() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === be && !ve) return !1;
    be = Ie;
    const { rim: Ze, ink: pe, drops: ye, shine: Te, dim: je } = Fi[be];
    return r.uniform1f(p("px"), ke), r.uniform4fv(p("rim"), Ze), r.uniform3fv(p("shadow"), pe), r.uniform3fv(p("drops"), ye), r.uniform1f(p("shine"), Te), r.uniform1f(p("dim"), je), !0;
  }
  function me(Ie, Ze, pe) {
    Ze === J && Ie === fe && pe === ke || (J = Ze, fe = Ie, ke = pe, a.width = Math.round(Ie * pe), a.height = Math.round(Ze * pe), a.style.width = Ie + "px", a.style.height = Ze + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(k, a.width, a.height), ve = !0);
  }
  function Ve({ rows: Ie, items: Ze, width: pe, look: ye, top: Te, upward: je, vh: at, whole: pt, between: Rt }) {
    if (w || pe <= 0) return;
    const ie = window.devicePixelRatio || 1, ae = Math.min(at * kb, Math.ceil(pt), Math.floor(u / ie));
    if (a.hidden = ae <= 0, a.hidden) return;
    me(pe, ae, ie), ue() && (ve = !0);
    const Ae = Tb(Te, at, J, pt, je), De = Te - Q < at * (je ? 2 : 0.25) && Q > 0 || Q + J - Te - at < at * (je ? 0.25 : 2) && Q + J < pt;
    if (!ve && (!De || Ae === Q)) return;
    ve = !1, Q = Ae, a.style.transform = "translateY(" + Q + "px)";
    const ct = [], xt = Rt(Q, Q + J);
    for (let Le = xt ? xt[0] : 0; xt && Le <= xt[1]; Le++) {
      const { top: ut, height: mt } = Ie[Le];
      for (const { index: Mt, x: vt, w: $, dy: xe } of mr(Ie[Le], Ze, pe, ye)) {
        const He = { x: vt, y: ut + xe, w: $, h: mt - xe };
        ct.push({ index: Mt, a: He, b: He, fade: 0 });
      }
    }
    const qe = $e(ct, Ze, ye, Q, Q);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, qe.data, r.STREAM_DRAW), Ke(qe);
  }
  function $e(Ie, Ze, pe, ye, Te) {
    const je = ke;
    ce.clear(), _e.clear(), Be = /* @__PURE__ */ new Set(), ne = !1;
    const at = [[], []];
    let pt = 0;
    const Rt = (De, ct, xt, qe, Le, ut, mt) => {
      let Mt = c.get(De.s);
      Mt === void 0 && (ce.add(De.s), Mt = c.get(ct.s), De = ct);
      let vt = Mt === void 0 ? null : h[Math.floor(Mt / ks)], $ = Mt === void 0 ? -1 : Mt % ks;
      const xe = li(Math.max(qe.w, qe.h, Le.w, Le.h) * je);
      if (ut <= 0 && (xe || Mt === void 0)) {
        const Ne = F.find(De.s);
        Ne && ({ texture: vt, layer: $ } = Ne), xe && (Ne ? Be : _e).add(De.s);
      }
      const [He, et] = oi(De, qe.w, qe.h), [_t, bt] = qe === Le ? [He, et] : oi(De, Le.w, Le.h), lt = at[mt ? 0 : 1][Math.max(0, ut)] ??= /* @__PURE__ */ new Map();
      let Tt = lt.get(vt);
      Tt || lt.set(vt, Tt = []), Tt.push(
        qe.x * je,
        (qe.y - ye) * je,
        qe.w * je,
        qe.h * je,
        Le.x * je,
        (Le.y - Te) * je,
        Le.w * je,
        Le.h * je,
        He,
        et,
        _t,
        bt,
        $,
        (ut < 0 ? 3 : 5) * je,
        ut,
        mt,
        xt[0],
        xt[1],
        xt[2],
        Math.min(qe.shown ?? qe.h, qe.h) * je,
        Math.min(Le.shown ?? Le.h, Le.h) * je
      ), pt++;
    };
    for (const { index: De, a: ct, b: xt, fade: qe } of Ie) {
      const Le = Ze[De], ut = c.has(Le.s) ? [0, 0, 0] : t.colour(Le);
      if (!ut) {
        ce.add(Le.s);
        continue;
      }
      const mt = lo(pe, Le);
      if (Rt(Le, Le, ut, ct, xt, mt.length ? 0 : -1, qe), !mt.length) continue;
      const Mt = Kc(pe, mt.length, ct), vt = ct === xt ? Mt : Kc(pe, mt.length, xt);
      mt.forEach(($, xe) => Rt($, Le, ut, Mt[xe], vt[xe], xe + 1, qe));
    }
    for (const De of at) De.reverse();
    const ie = new Float32Array(pt * Ol);
    let ae = 0;
    for (const De of at.flat())
      for (const ct of De?.values() ?? [])
        ie.set(ct, ae), ae += ct.length;
    const Ae = at.map(
      (De) => De.filter(Boolean).map(
        (ct) => [...ct].map(([xt, qe]) => ({ texture: xt, floats: qe.length }))
      )
    );
    return { data: ie, passes: Ae };
  }
  function Ke({ passes: Ie }) {
    let Ze = 0;
    for (const pe of Ie)
      for (const ye of pe) {
        pe.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(D, Sb * ke), Ce(Ze, ye.reduce((Te, { floats: je }) => Te + je, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(D, 0);
        for (const { texture: Te, floats: je } of ye)
          r.bindTexture(i, Te), r.uniform1f(T, h.includes(Te) ? Ar : F.SIDE), Ce(Ze, je), Ze += je;
      }
  }
  function Ce(Ie, Ze) {
    let pe = Ie * 4;
    Uc.forEach((ye, Te) => {
      r.vertexAttribPointer(Te, ye, r.FLOAT, !1, Ol * 4, pe), pe += ye * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ze / Ol);
  }
  const Qe = r.createBuffer();
  let Ee = null;
  function Je(Ie, Ze, pe, { width: ye, top: Te, vh: je }) {
    if (w) return;
    const at = window.devicePixelRatio || 1;
    a.hidden = !1, me(ye, Math.max(J, je), at), (Te < Q || Te + je > Q + J) && (Q = Te < Q ? Te : Te + je - J, a.style.transform = "translateY(" + Q + "px)"), ue(), ve = !0, r.bindBuffer(r.ARRAY_BUFFER, Qe), (Ee?.near !== Ie.near || ne) && (Ee = { near: Ie.near, set: $e(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Ee.set.data, r.STATIC_DRAW), F.pin(Be)), r.uniform1f(M, (Ze[0] + Te - Q) * at), r.uniform1f(R, (Ze[1] + Te - Q) * at), r.uniform1f(O, pe), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((Q + J - Te - je) * at), a.width, Math.ceil(je * at) + 1), Ke(Ee.set), r.disable(r.SCISSOR_TEST);
  }
  function ot() {
    Ee = null, F.pin(/* @__PURE__ */ new Set()), r.uniform1f(M, 0), r.uniform1f(O, 0), ve = !0;
  }
  function yt() {
    w = !0, clearTimeout(K), cancelAnimationFrame(ee), j.length = 0, c.clear(), F.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    w || (yt(), t.lost());
  }), n.prepend(a), {
    paint: Ve,
    glide: Je,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ot,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => c.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: F.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => Be.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      I = 0, C ? te() : H();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ve = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return ne && (ve = !0), ne;
    },
    destroy() {
      yt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const On = 8, es = 18, Tr = 5, nl = 24, Pb = 3, zb = 380, Gc = 50, Ob = 16, Gd = (n, t, a) => n + (t - n) * a;
function Cl(n, t, a, r, s = () => 0) {
  return Li(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const u = Gd(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: u + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Cs = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, Xc = /* @__PURE__ */ new Map();
function Cb(n, t) {
  const a = `${n} ${t}`;
  let r = Xc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Fi[n];
  r = document.createElement("canvas"), r.width = Math.round((nl * 2 + 1) * t), r.height = Math.round((On * 2 + es + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const u = (c) => {
    i.beginPath(), i.roundRect(On - c, On - c, nl * 2 + 1 - (On - c) * 2, 200, Tr + c);
  };
  u(0), i.fillStyle = Cs(o);
  for (const [c, d, _] of [l.slice(3), l.slice(0, 3)])
    _ && (i.shadowColor = Cs(o, _), i.shadowOffsetY = c * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", u(1), i.fillStyle = Cs(s, s[3]), i.fill(), Xc.set(a, r), r;
}
function Lb({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, u = !1;
  const c = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
  let h = 0;
  function m(T) {
    T && c.add(T), h ||= requestAnimationFrame((z) => {
      h = 0;
      for (const E of d) E.draw(z);
      const F = performance.now() + Pb, j = [...c].map((E) => ({ one: E, near: a(E.el) }));
      j.sort((E, C) => Number(C.near) - Number(E.near));
      for (const { one: E, near: C } of j) {
        if (!C && performance.now() > F) break;
        c.delete(E), E.draw(z);
      }
      (c.size || d.size) && m();
    });
  }
  function x(T, z) {
    s.set(T, z), s.size > r && s.delete(s.keys().next().value);
  }
  function w(T) {
    const z = o.get(T);
    o.delete(T);
    for (const F of z ?? []) F.came(T);
  }
  function p() {
    if (i || u || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return u = !0, null;
    }
    return i.onmessage = ({ data: T }) => {
      for (const [z, F] of T)
        F ? x(z, F) : o.has(z) && k(z), s.has(z) && w(z);
    }, i.onerror = () => {
      u = !0, i = null;
      for (const T of [...o.keys()])
        k(T), s.has(T) && w(T);
    }, i;
  }
  function k(T) {
    if (l.has(T)) return;
    const z = new Image();
    if (z.fetchPriority = "low", z.src = n(T), z.complete && z.naturalWidth) {
      x(T, z);
      return;
    }
    l.set(T, z);
    const F = (j) => {
      l.get(T) === z && (l.delete(T), j && x(T, z), w(T));
    };
    z.decode().then(() => F(!0), () => F(!1));
  }
  function M(T) {
    const z = s.get(T);
    return z ? (s.delete(T), s.set(T, z), !0) : !1;
  }
  function R(T, z, F = null) {
    let j = T.filter((C) => !M(C));
    const E = j.length && F ? p() : null;
    E || j.forEach(k), j = j.filter((C) => !s.has(C));
    for (const C of j)
      o.has(C) || o.set(C, /* @__PURE__ */ new Set()), o.get(C).add(z);
    return E && E.postMessage({ need: j, list: F() }), j;
  }
  function O(T, z) {
    const F = o.get(T);
    F?.delete(z), !(!F || F.size) && (o.delete(T), l.get(T)?.removeAttribute("src"), l.delete(T));
  }
  function D() {
    const T = document.createElement("canvas");
    T.className = "deck", T.setAttribute("aria-hidden", "true"), T.hidden = !0;
    const z = T.getContext("2d", { willReadFrequently: !0 }), F = /* @__PURE__ */ new Set();
    let j = null, E = !1, C = 0, I = 0, K = [], H = [];
    const te = { el: T, came: le, draw: Z };
    function le(q) {
      F.delete(q), F.size || m(te);
    }
    function Z(q, Y = !1) {
      if (!j) return;
      const { frames: Q, w: J, h: fe, look: ke, tint: ve } = j;
      let ce = !1;
      H = Q.map((Ce, Qe) => {
        const Ee = Math.min(1, Math.max(0, (q - I - Gc - (Qe + 1) * Ob) / zb));
        return ce ||= Ee < 1 && K[Qe] !== C, Gd(K[Qe] ?? 0, C, 1 - (1 - Ee) ** 3);
      }), ce ? d.add(te) : d.delete(te);
      const _e = window.devicePixelRatio || 1, Be = Cl(ke, Q.length, J, fe, () => 1), ne = Math.ceil(On - Be[Be.length - 1].y), be = Math.round((J + On * 2) * _e), ue = Math.round((ne + es) * _e);
      (T.width !== be || T.height !== ue) && (T.width = be, T.height = ue, T.style.width = J + On * 2 + "px", T.style.height = ne + es + "px", T.style.top = -ne + "px", T.style.left = -On + "px");
      const me = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ve = E ? getComputedStyle(T).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, be, ue), z.setTransform(_e, 0, 0, _e, On * _e, ne * _e);
      const $e = Cl(ke, Q.length, J, fe, (Ce) => H[Ce]);
      for (let Ce = $e.length - 1; Ce >= 0; Ce--)
        ee($e[Ce], Q[Ce], ve, Ce + 1, me, _e, Ve, Y);
      if (Y) return;
      const Ke = z.createLinearGradient(0, Tr - 1, 0, es);
      Ke.addColorStop(0, "rgb(0 0 0 / 0)"), Ke.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = Ke, z.fillRect(-On, Tr - 1, J + On * 2, es), z.globalCompositeOperation = "source-over";
    }
    function ee({ x: q, y: Y, w: Q, h: J }, fe, ke, ve, ce, _e, Be, ne) {
      const { shine: be, dim: ue, rim: me } = Fi[ce];
      if (ne) {
        const Je = (ot, yt) => {
          z.beginPath(), z.roundRect(q - ot, Y - ot, Q + ot * 2, es - Y + Tr * 2, Tr + ot), z.fillStyle = yt, z.fill();
        };
        Je(1, Cs(me, me[3])), Je(0, Cs(ke.map((ot) => ot * (1 - ue * ve))));
        return;
      }
      const Ve = Cb(ce, _e), $e = Math.min(nl, Q / 2 + On) * _e, Ke = Math.min(J, es - Y), Ce = (Je, ot, yt, Ie, Ze) => z.drawImage(Ve, Je, 0, ot, Ze * _e, yt, Y - On, Ie, Ze);
      Ce(0, $e, q - On, $e / _e, On + Ke), Ce(nl * _e, _e, q - On + $e / _e, Q + On * 2 - $e * 2 / _e, On + 1), Ce(Ve.width - $e, $e, q + Q + On - $e / _e, $e / _e, On + Ke);
      const Qe = (Je = 0) => z.roundRect(q, Y + Je, Q, Ke + Tr, [Tr, Tr, 0, 0]);
      z.save(), z.beginPath(), Qe(), z.fillStyle = Cs(ke), z.fill(), z.clip();
      const Ee = s.get(fe.s);
      if (Ee) {
        const [Je, ot] = oi({ w: Ee.width, h: Ee.height }, Q, J), [yt, Ie] = [Ee.width * Je, Ee.height * ot], [Ze, pe] = [(Ee.width - yt) / 2, (Ee.height - Ie) / 2];
        z.drawImage(Ee, Ze, pe, yt, Ie * Ke / J, q, Y, Q, Ke);
      }
      z.globalAlpha = Be ? 0.5 : ue * ve, z.fillStyle = Be || "#000", z.fillRect(q, Y, Q, Ke), be && (z.beginPath(), Qe(), Qe(1), z.globalAlpha = be, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function de() {
      for (const q of F) O(q, te);
      F.clear();
    }
    return {
      el: T,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(q, Y, Q, J, fe, ke = null) {
        de(), j = { frames: q, w: Y, h: Q, look: J, tint: fe ?? [0.12, 0.12, 0.14] }, T.hidden = !1, _.add(te), [C, I, K] = [0, 0, q.map(() => 0)];
        for (const ve of R(q.map(({ s: ce }) => ce), te, ke)) F.add(ve);
        Z(performance.now(), F.size > 0);
      },
      /** The cover is another size. */
      resize(q, Y) {
        j && (Object.assign(j, { w: q, h: Y }), Z(performance.now()));
      },
      hide() {
        j && (de(), j = null, E = !1, T.hidden = !0, _.delete(te), c.delete(te), d.delete(te));
      },
      /** Pointed at, or not any more. */
      open(q) {
        !j || C === Number(q) || ([K, C, I] = [H, Number(q), performance.now()], q || (I -= Gc), d.add(te), m(te));
      },
      /** Selected, or not any more. */
      wash(q) {
        E !== q && (E = q, j && m(te));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!j) return /* @__PURE__ */ new Map();
        const q = Cl(j.look, j.frames.length, j.w, j.h, (Y) => H[Y]);
        return new Map(j.frames.map(({ id: Y }, Q) => [Y, q[Q]]));
      }
    };
  }
  return {
    create: D,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(T, z = !1) {
      if (!T.length && !i) return;
      const j = T.flatMap((E) => E.close ? E.list : []).slice(0, r / 2).reverse().filter((E) => !M(E)).reverse();
      p()?.postMessage({ lists: T.map(({ list: E }) => E), needs: j, waiting: [...o.keys()], first: z });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(T) {
      return new Promise((z) => {
        const F = /* @__PURE__ */ new Set(), j = {
          came(E) {
            F.delete(E), F.size || z();
          }
        };
        for (const E of R(T, j)) F.add(E);
        F.size || z();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const T of _) m(T);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const Nb = 1.35, Ib = 1.55, Db = 1.1, jb = 25, Fb = 15;
function Bb({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? jb : Fb, l = r / 1e3, i = Math.log(n / a), u = (t + o * i) * l, c = Math.exp(-o * l), d = (i + u) * c, _ = (t - o * u) * c;
  return Math.abs(d) < 4e-4 && Math.abs(_) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: _ };
}
function Vc(n, t, a = null) {
  const r = t > n, s = (i, u) => r ? i / u : u / i, o = Ni.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? Ib : Nb));
  return a ? l.find((i) => s(a(i), a(n)) >= Db) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Jc = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function Hb(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function qb({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function Wb(n, t, a, r) {
  const s = (w, p) => {
    const k = w.rows[p];
    return mr(k, w.items, w.width, w.look).map(({ index: M, x: R, w: O, dy: D }) => ({
      index: M,
      x: R,
      y: k.top + D,
      w: O,
      h: k.height - D,
      top: k.top
    }));
  }, o = Xn(n.rows, ...a), l = Xn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), u = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: c, ofB: d } = Ub(n.rows, t.rows, i, u, n.middle, a[1] - a[0]), _ = [], h = ({ x: w, w: p }) => w + p <= 0 || w >= n.width, m = (w, [p, k]) => w.top + w.height >= p && w.top <= k;
  for (const [w, p] of c) {
    if (!m(n.rows[w], a) && !m(t.rows[p], r)) continue;
    const k = s(n, w), M = s(t, p), R = Math.max(k[0].index, M[0].index), O = Math.min(k[k.length - 1].index, M[M.length - 1].index), D = (T, z) => T[z - T[0].index];
    for (const T of k) {
      const { index: z } = T, F = z >= R && z <= O, j = z < R ? R : O, E = F ? D(M, z) : Zc(T, D(k, j), D(M, j));
      _.push({ index: z, a: T, b: E, only: F ? 0 : -1, fade: F || h(E) ? 0 : -1 });
    }
    for (const T of M) {
      const { index: z } = T;
      if (z >= R && z <= O) continue;
      const F = z < R ? R : O, j = Zc(T, D(M, F), D(k, F));
      _.push({ index: z, a: j, b: T, only: 1, fade: h(j) ? 0 : 1 });
    }
  }
  const x = (w, p, k, M, R) => {
    const [O, D] = al(w.rows, i, u);
    for (let T = O; T <= D; T++) {
      if (M.has(T) || !m(w.rows[T], k)) continue;
      const z = Kb(w, p, M, T);
      for (const F of s(w, T)) {
        const j = z(F);
        _.push({ index: F.index, a: R < 0 ? F : j, b: R < 0 ? j : F, only: R, fade: R });
      }
    }
  };
  return x(n, t, a, c, -1), x(t, n, r, d, 1), _;
}
function al(n, t, a) {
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
function Yb(n, t, a) {
  let [r] = al(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function Ub(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = al(n, a, r), [u, c] = al(t, a, r), d = [];
  for (let m = l, x = u; m <= i && x <= c; ) {
    const w = Math.min(n[m].to, t[x].to) - Math.max(n[m].from, t[x].from), p = Math.abs(n[m].top + n[m].height / 2 - s);
    w > 0 && d.push({ i: m, j: x, worth: w / (1 + 2 * p / o) }), n[m].to < t[x].to ? m++ : x++;
  }
  d.sort((m, x) => x.worth - m.worth);
  const _ = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: m, j: x } of d)
    _.has(m) || h.has(x) || (_.set(m, x), h.set(x, m));
  return { ofA: _, ofB: h };
}
function Zc(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function Kb(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let m = r + h; n.rows[m] && Math.abs(m - r) < 12; m += h)
      if (a.has(m)) return { here: o(n.rows[m]), there: o(t.rows[a.get(m)]) };
    return null;
  }, i = o(n.rows[r]), u = l(-1), c = l(1), d = u ?? c ?? { here: n.middle, there: t.middle }, _ = u && c ? u.there + (c.there - u.there) * (i - u.here) / (c.here - u.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + _ - i, top: h.top + _ - i });
}
const Qc = 2500, Gb = 6e4, Xb = 1500, $c = 2, Vb = 200, eu = 0.5, Jb = 2, Zb = 2, Qb = 3e3, $b = 4, tu = 1, Ll = 2, nu = 4, ew = 3e7, zo = 1.2, Oo = 110, tw = 40, nw = 2200, au = 120, aw = 450, rw = 4, sw = 80, ru = 150, ow = 900, lw = 4, iw = 400, Ss = 8, cw = 12, uw = 4, dw = 48, su = 4, ou = 1, fw = 200, Tn = /* @__PURE__ */ new WeakMap();
function vw(n) {
  return Tn.get(n).photo.getBoundingClientRect();
}
function hw(n) {
  const { cards: t, photo: a, deck: r } = Tn.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: u, w: c, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + u, c, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function gw(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], u = [], c = [];
  let d = null;
  const _ = Lb({
    address: ac,
    online: gn,
    seen: (y) => lt.has(Number(y.parentElement?.dataset.index)),
    most: gn ? 1200 : 400
  });
  let h = 0;
  const m = [];
  let x = 0, w = null, p = a.look ?? "plain", k = p, M = a.order ?? null, R = a.beside ?? !1, O = a.tall ?? Us, D = Os(O), T = 0, z = null, F = null, j = null, E = null, C = !1, I = !1, K = 0, H = 0, te = 0, le = a.onState || (() => {
  }), Z = !0, ee = 0, de = !1, q = !1, Y = null, Q = !1;
  const J = () => C || m.length > 0;
  function fe(y) {
    y.length && !r.length && (x = Math.max(x, Yn(y[0])));
    for (const A of y) (Yn(A) <= x ? r : m).push(A);
    a.folded?.(m.length ? Yn(m[0]) : null, w);
  }
  function ke(y) {
    if (K <= 0) return;
    const A = s.length, B = Fe ? Fe.began : D;
    if (h = Bo(s, r, h, K, y, p, M, R, B), s.length > A) {
      const U = s[s.length - 1];
      T = U.top + U.height + Cn;
      for (const oe of s.slice(A)) o.push(...El(oe, r, K, p));
    }
    ce();
  }
  function ve() {
    const y = w ? w.reduce((oe, we) => oe + (we.t <= x ? we.tiles : 0), 0) : F;
    if (y === null || J() || K <= 0 || h >= y) return 0;
    const A = s.length ? h / s.length : Math.max(1, K / D), B = s.length ? T / s.length : D + Cn, U = Math.round((y - h) / A * B);
    return Math.max(0, Math.min(U, ew - T));
  }
  function ce() {
    n.style.height = T + ve() + "px", t.style.top = Math.max(0, T - 1) + "px";
  }
  function _e() {
    return window.scrollY - n.offsetTop;
  }
  function Be(y) {
    for (const oe of [u, i])
      for (let we = oe.length - 1; we >= 0; we--)
        if (oe[we].classList.contains("stacked") === y) return oe.splice(we, 1)[0];
    const A = document.createElement("div");
    A.className = y ? "tile stacked" : "tile", A.tabIndex = -1;
    const B = document.createElement("div");
    B.className = "tile-photo";
    const U = document.createElement("img");
    return U.decoding = "async", U.draggable = !1, U.addEventListener("load", () => {
      Tn.get(A).thumbed = !0, Ze(A);
    }), U.addEventListener("error", () => A.classList.add("missing")), B.appendChild(U), A.appendChild(B), Tn.set(A, { img: U, photo: B, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(A), A;
  }
  function ne(y, A, B = !1) {
    const U = Tn.get(A);
    for (const oe of [U.img, ...U.cards.map((we) => we.firstChild)])
      oe.complete || oe.removeAttribute("src");
    if (Ie(U), U.deck?.hide(), U.asked = U.thumbed = !1, A.classList.remove("loaded", "missing", "error", "found"), U.photo.style.backgroundImage = "", l.delete(y), bt.delete(y), U.kept = B && !A.contains(document.activeElement), U.kept) {
      u.push(A);
      return;
    }
    A.remove(), i.push(A);
  }
  function be(y) {
    const A = Tn.get(y);
    if (!A.asked) return;
    A.cards.slice(0, A.frames.length).every((U) => U.firstChild.complete) && y.classList.add("dealt");
  }
  function ue(y, A) {
    const B = Tn.get(y);
    for (!d && !B.deck && (B.deck = _.create(), y.insertBefore(B.deck.el, B.photo)); d && B.cards.length < A; ) {
      const U = document.createElement("div");
      U.className = "print", U.hidden = !0;
      const oe = document.createElement("img");
      oe.decoding = "async", oe.draggable = !1, oe.fetchPriority = "low", oe.addEventListener("load", () => {
        U.classList.add("in"), be(y);
      }), oe.addEventListener("error", () => be(y)), U.appendChild(oe), y.insertBefore(U, y.firstChild), U.style.setProperty("--deep", String(B.cards.length + 1)), B.cards.push(U);
    }
    B.tally || (B.tally = document.createElement("span"), B.tally.className = "tally-chip", B.tally.textContent = "0", B.photo.appendChild(B.tally));
  }
  function me(y, A, B, U, oe, we) {
    const Me = Tn.get(y);
    B.length && ue(y, B.length), y.classList.remove("dealt"), Me.frames = d ? B : [], Me.w = U, Me.h = oe, !d && B.length && Me.deck.show(B, U, oe, p, qe(A), we && !ae ? null : () => Ge(Number(y.dataset.index)));
    for (const Ye of Me.cards)
      Ye.hidden || (Ye.hidden = !0, Ye.className = "print");
    Me.tally && (Me.tally.firstChild.data = String(A.n));
  }
  function Ve(y, A) {
    const B = Li(p, y.frames.length, y.w, y.h);
    y.frames.forEach((U, oe) => {
      const we = y.cards[oe];
      we.dataset.id = String(U.id), we.className = A ? "print" : "print prompt", we.style.setProperty("--rest", je(B[oe].rest)), we.style.setProperty("--open", je(B[oe].open)), we.hidden = !1, we.firstChild.src = ac(U.s);
    });
  }
  const $e = /* @__PURE__ */ new Set(), Ke = /* @__PURE__ */ new Map();
  let Ce = 0;
  const Qe = (y, A) => a.sharp && !$e.has(y.s) && y1(y, A.w, A.h, devicePixelRatio);
  function Ee(y = _e(), A = window.innerHeight) {
    if (!a.sharp || !Z || Fe || d && ae >= zo) return;
    const B = d ? 0 : Math.min(A, ae * ru) * (de ? -1 : 1), U = [];
    for (const [oe, we] of l) {
      const Me = Tn.get(we), Ye = r[oe];
      if (!Me.edge && !Qe(Ye, Me)) continue;
      const st = Me.y + Me.h / 2 - y - A / 2, nt = Math.abs(st - B) - Me.h / 2, Ct = Math.max(Me.w, Me.h) * devicePixelRatio;
      Me.edge && nt > A * 2 ? (Ie(Me), Ze(we)) : ns(Ct) > Me.edge && nt < A && U.push({ el: we, item: Ye, away: nt, long: Ct });
    }
    U.sort((oe, we) => oe.away - we.away);
    for (const { el: oe, item: we, long: Me } of U.slice(0, rw - Ce)) Je(oe, we.s, Me);
  }
  async function Je(y, A, B) {
    const U = Tn.get(y), oe = new Image();
    yt(U), U.coming = oe;
    const we = new Promise((Me, Ye) => U.halt = Ye);
    U.edge = ns(B), oe.alt = "", oe.draggable = !1, oe.src = Vo(A, B), Ce++;
    try {
      const Me = oe.decode().catch((Ye) => {
        if (U.coming !== oe || gn || U.edge === ns(1 / 0)) throw Ye;
        return U.edge = ns(1 / 0), oe.src = Vo(A), oe.decode();
      });
      await Promise.race([Me, we]), U.coming === oe && ot(U, A, oe);
    } catch {
      U.coming === oe && (U.coming = null, U.sharp || (U.edge = 0, $e.add(A)));
    }
    Ze(y), Ce--, Ee(Ae.top, Ae.vh);
  }
  function ot(y, A, B) {
    y.sharp?.remove(), y.sharp = B, y.coming = null, y.img.after(B), Ke.delete(A), Ke.set(A, { img: B, edge: y.edge }), Ke.size > sw && Ke.delete(Ke.keys().next().value);
  }
  function yt(y) {
    y.coming?.removeAttribute("src"), y.coming = null, y.halt?.();
  }
  function Ie(y) {
    y.sharp?.remove(), yt(y), y.sharp = null, y.edge = 0;
  }
  function Ze(y) {
    const A = Tn.get(y), B = r[Number(y.dataset.index)];
    if (!B || !A.thumbed) return;
    const U = !A.sharp && y.classList.contains("backed") && d?.clear(B.s) && Qe(B, A);
    y.classList.toggle("loaded", !U);
  }
  let pe = null, ye = 0;
  function Te(y, A) {
    if (!d) return;
    const B = ae === 0;
    if (clearTimeout(ye), B || (ye = setTimeout(() => {
      !Z || Fe || (ae = 0, Te(_e(), window.innerHeight));
    }, Oo)), pe && pe.tall === D && pe.still === B && pe.count === s.length && Math.abs(pe.top - y) < A / 4) return;
    pe = { top: y, tall: D, still: B, count: s.length };
    const oe = de ? -1 : 1, we = y + A / 2 + ae * ru * oe, [Me, Ye] = de ? [su, ou] : [ou, su], st = Xn(s, we - A * (0.5 + Me), we + A * (0.5 + Ye));
    if (!st) return d.want([]);
    const nt = [];
    for (let sn = st[0]; sn <= st[1]; sn++) {
      const _a = s[sn], ba = (_a.top + _a.height / 2 - we) * oe;
      nt.push({ row: _a, away: ba < 0 ? -ba * 2 : ba });
    }
    nt.sort((sn, _a) => sn.away - _a.away);
    const Ct = [];
    for (const { row: sn } of nt)
      for (const { index: _a, w: ba } of mr(sn, r, K, p))
        (li(Math.max(ba, sn.height) * devicePixelRatio) || B && Ct.length < fw) && Ct.push(r[_a].s);
    d.want(Ct);
  }
  const je = ({ y, s: A }) => `translateY(${y.toFixed(2)}px) scale(${A.toFixed(4)})`;
  let at = 0;
  function pt(y = _e()) {
    if (clearTimeout(at), at = 0, p === "plain" || !Z || !d) return;
    const A = window.innerHeight, B = y - A / 2, U = Xn(s, B, B + A * 2);
    if (U)
      for (let oe = s[U[0]].from; oe < s[U[1]].to; oe++) {
        const we = Tn.get(l.get(oe));
        if (!we || we.asked || (we.asked = !0, !we.frames.length)) continue;
        const Me = l.get(oe).classList.contains("backed");
        Ve(we, ae === 0 && !we.kept && !Me && lt.has(oe));
      }
  }
  let Rt = 0, ie = 0, ae = 0, Ae = { top: 0, vh: window.innerHeight };
  function De({ top: y, vh: A }) {
    ae < zo ? (pt(y), Ee(y, A)) : (d || Ee(y, A), clearTimeout(at), at = setTimeout(() => {
      ae = 0, pt(), Ee();
    }, Oo));
  }
  function ct(y, A, B, U, oe, we) {
    let Me = l.get(y);
    const Ye = r[y];
    if (bt.delete(y)) {
      const st = Tn.get(Me);
      st.w = U, st.h = oe, st.deck?.resize(U, oe), Me.classList.contains("loaded") || c.push(y);
    }
    if (!Me) {
      const st = lo(p, Ye);
      Me = Be(st.length > 0), Me.dataset.index = String(y);
      const nt = Tn.get(Me).img;
      me(Me, Ye, st, U, oe, we), nt.fetchPriority = we ? "high" : "low", Me.classList.remove("loaded", "missing"), nt.src = Ts(Ye.s), nt.complete && nt.naturalWidth && (Tn.get(Me).thumbed = !0, Me.classList.add("loaded"));
      const Ct = d?.has(Ye.s) ?? !1;
      Me.classList.toggle("backed", Ct);
      const sn = Qe(Ye, Tn.get(Me)) ? Ke.get(Ye.s) : null;
      sn && !sn.img.isConnected && sn.edge >= ns(Math.max(U, oe) * devicePixelRatio) && (Tn.get(Me).edge = sn.edge, ot(Tn.get(Me), Ye.s, sn.img)), Ct || c.push(y), a.fill && a.fill(Me, Ye), xt(Me), Me.isConnected || n.appendChild(Me), l.set(y, Me);
    }
    Tn.get(Me).y = B, Me.style.width = U + "px", Me.style.height = oe + "px", Me.style.transform = "translate(" + A + "px," + B + "px)";
  }
  function xt(y) {
    Tn.get(y).deck?.wash(y.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function qe(y) {
    return y.tint === void 0 && (y.tint = y.th ? a.average(y.th) : null), y.tint;
  }
  function Le(y, A) {
    A.th && (A.url === void 0 && (A.url = a.thumbHash(A.th)), A.url && (Tn.get(y).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function ut() {
    te = 0;
    const y = performance.now() + $b, A = [];
    for (const U of c) {
      const oe = l.get(U);
      oe && !oe.classList.contains("loaded") && A.push(U);
    }
    A.sort((U, oe) => Number(lt.has(oe)) - Number(lt.has(U)));
    let B = 0;
    for (; B < A.length && performance.now() < y; ) {
      const U = A[B++];
      Le(l.get(U), r[U]);
    }
    c.length = 0;
    for (const U of A.slice(B)) c.push(U);
    c.length && (te = requestAnimationFrame(ut));
  }
  const mt = /* @__PURE__ */ new Map(), Mt = [];
  let vt = "";
  function $(y, A) {
    const B = o.length ? Xn(o, y - A, y + A * 2) : null, U = B ? B.join() : "";
    if (U !== vt) {
      vt = U;
      for (const [oe, we] of mt)
        B && oe >= B[0] && oe <= B[1] || (mt.delete(oe), we.remove(), Mt.push(we));
      for (let oe = B?.[0] ?? 0; B && oe <= B[1]; oe++) {
        if (mt.has(oe)) continue;
        const we = o[oe], Me = Mt.pop() ?? a.makeHead();
        Me.dataset.head = String(oe), xe(Me, we), n.appendChild(Me), mt.set(oe, Me);
      }
    }
  }
  function xe(y, A) {
    y.style.width = A.w + "px", y.style.height = A.height + "px", y.style.transform = "translate(" + A.x + "px," + A.top + "px)", a.fillHead(y, A, A.part ? [] : et(A.at));
  }
  function He() {
    for (const y of mt.values())
      y.remove(), Mt.push(y);
    mt.clear(), o.length = 0, vt = "";
  }
  function et(y) {
    let A = y + 1;
    for (; A < r.length && !si(r, A, M); ) A++;
    return r.slice(y, A);
  }
  let _t = 0;
  const bt = /* @__PURE__ */ new Set(), lt = /* @__PURE__ */ new Set();
  let Tt = 0, Ne = 0;
  function gt(y, A, B) {
    cancelAnimationFrame(Tt), Tt = 0;
    const U = B ? 1 / 0 : performance.now() + Zb, oe = s[y[0]].from, we = s[y[1]].to, Me = [];
    for (const on of l.keys()) (on < oe || on >= we) && Me.push(on);
    const Ye = [];
    for (let on = y[0]; on <= y[1]; on++) Ye.push(on);
    const st = window.innerHeight, nt = (on) => on.top < A + st && on.top + on.height > A, Ct = (on) => nt(on) ? 0 : on.top < A === de ? 1 : 2;
    Ye.sort((on, Bn) => Ct(s[on]) - Ct(s[Bn]) || (de ? Bn - on : on - Bn)), lt.clear();
    for (const on of Ye) {
      if (!nt(s[on])) break;
      for (let Bn = s[on].from; Bn < s[on].to; Bn++) lt.add(Bn);
    }
    let sn = !1, _a = 0;
    const ba = !rt(A, st);
    for (const on of Ye) {
      const Bn = s[on];
      if (!(!bt.size && l.has(Bn.from) && l.has(Bn.to - 1))) {
        if (!(ba && nt(Bn)) && U < 1 / 0 && (sn = _a++ >= Jb || performance.now() > U))
          break;
        for (let Xs = Bn.from; Xs < Bn.to && Me.length; Xs++) {
          const Vs = Me.pop();
          ne(Vs, l.get(Vs), !0);
        }
        Nt(Bn, nt(Bn));
      }
    }
    for (const on of u) on.remove();
    for (i.push(...u.splice(0)); Me.length && !(sn ||= performance.now() > U); ) {
      const on = Me.pop();
      ne(on, l.get(on));
    }
    sn && (Tt = requestAnimationFrame(() => Pt())), c.length && !te && (te = requestAnimationFrame(ut));
  }
  function Nt(y, A) {
    for (const B of mr(y, r, K, p))
      ct(B.index, B.x, y.top + B.dy, B.w, y.height - B.dy, A);
  }
  function Pt(y = !1) {
    if (!Z || Fe) return;
    const A = window.innerHeight, B = window.scrollY, U = B - n.offsetTop, oe = performance.now();
    if (Ae = { top: U, vh: A }, B !== Rt) {
      de = B > 0 && B < Rt;
      const nt = Math.max(1, oe - ie);
      ae += (Math.abs(B - Rt) / nt - ae) * (1 - Math.exp(-nt / tw)), Rt = ee = B, ie = oe;
    } else oe - ie >= Oo && (ae = 0);
    d?.paint({
      rows: s,
      items: r,
      width: K,
      look: p,
      top: U,
      upward: de,
      vh: A,
      whole: T,
      between: (nt, Ct) => Xn(s, nt, Ct)
    }), Te(U, A), $(U, A);
    const we = rt(U, A), Me = we ? eu : de ? Ll : tu, Ye = we ? eu : de ? tu : Ll, st = Xn(s, U - A * Me, U + A * (1 + Ye));
    if (st) {
      if (B !== _t && (_t = B, Mn = de ? Math.max(0, s[st[0]].from - Vb) : s[st[0]].from), clearTimeout(Ne), !y && ae >= zo && we) {
        clearTimeout(at), Ne = setTimeout(Pt, Oo);
        return;
      }
      ae && Pe(st, A), gt(st, U, y), Se(st, A), ae || Pe(st, A), De(Ae);
    }
  }
  const kt = /* @__PURE__ */ new Map();
  function Se(y, A) {
    if (d || !a.readAhead || ae < zo) return;
    const B = de ? -1 : 1, U = Math.min(ae * ow, A * lw), oe = s[de ? y[0] : y[1]];
    for (let we = (de ? y[0] : y[1]) + B; s[we] && !(Math.abs(s[we].top - oe.top) > U); we += B)
      for (let Me = s[we].from; Me < s[we].to; Me++) {
        const { s: Ye } = r[Me];
        if (kt.has(Ye)) continue;
        const st = new Image();
        st.fetchPriority = "low", st.src = Ts(Ye), kt.set(Ye, st);
      }
    for (const [we, Me] of kt) {
      if (kt.size <= iw) break;
      Me.complete || Me.removeAttribute("src"), kt.delete(we);
    }
  }
  let Oe = -1;
  function Ge(y) {
    const A = y - y % Ss;
    return r.slice(A, A + Ss).flatMap((B) => lo(p, B).map(({ s: U }) => U));
  }
  function Pe(y, A) {
    if (d || !a.readAhead || p === "plain") return;
    const B = de ? y[0] : y[1];
    if (B === Oe) return;
    Oe = B;
    const U = (nt) => {
      const [Ct, sn] = Xn(s, Ae.top - A * nt, Ae.top + A * (1 + nt)) ?? y;
      return [Math.floor(s[Ct].from / Ss), Math.ceil(s[sn].to / Ss)];
    }, [oe, we] = U(cw), Me = U(uw), Ye = Math.floor(s[B].from / Ss), st = [];
    for (let nt = oe; nt < we; nt++) {
      const Ct = (nt - Ye) * (de ? -1 : 1);
      st.push({ k: nt, away: Ct < 0 ? -Ct * 2 : Ct, close: nt >= Me[0] && nt < Me[1] });
    }
    st.sort((nt, Ct) => nt.away - Ct.away), st.length = Math.min(st.length, dw), _.ahead(st.map(({ k: nt, close: Ct }) => ({ list: Ge(nt * Ss), close: Ct })), ae > 0);
  }
  function rt(y, A) {
    const B = d && Xn(s, y, y + A);
    if (!B) return !1;
    const U = s[B[0]].from, oe = s[B[1]].to;
    let we = 0;
    for (let Me = U; Me < oe; Me++) d.has(r[Me].s) || we++;
    return we <= (oe - U) * 0.1;
  }
  function it(y = _e()) {
    return K <= 0 || !Z ? !1 : T - (y + window.innerHeight) < Qc;
  }
  function tt() {
    return a.readAhead && Z && K > 0 && !J() && r.length < Gb;
  }
  function wt() {
    tt() ? ht(!0) : d ? d.load() : Bt();
  }
  function Bt() {
    for (let y = 0; y < $c; y++) tn();
  }
  let Ft = Promise.resolve();
  function ht(y = !1) {
    return I || J() || Q || (I = !0, Ft = Zn(y)), Ft;
  }
  function At(y) {
    typeof y.stacks == "number" ? (F = y.stacks, j = typeof y.total == "number" ? y.total : null, E = y.stacked ?? null) : typeof y.total == "number" && (F = y.total);
  }
  function Ht(y, A) {
    z === null && (w = y.parts ?? null), fe(y.photos), z = y.next, C = z === null, At(y), ke(J()), d?.spoil(), Pt(), d?.load(), le({ loading: !A, count: r.length, exhausted: J(), total: F, tiles: j, stacked: E });
  }
  async function Wt() {
    const y = H, A = Y;
    let B = !1;
    le({ loading: !0, exhausted: !1 });
    try {
      const U = await a.fetchPage(null);
      if (y !== H) return;
      const oe = [];
      Bo(oe, U.photos, 0, K, U.next === null, p, A.order, A.beside, D);
      const we = oe.findIndex((Ye) => Ye.top > window.innerHeight - n.offsetTop), Me = U.photos.slice(0, oe[we < 0 ? oe.length - 1 : we]?.to ?? 0);
      if (await Sn(Me, A.pictures), y !== H) return;
      bn(A.order, A.beside), Ht(U, !1);
    } catch (U) {
      if (B = !0, y !== H) return;
      bn(A.order, A.beside), le({ error: String(U) });
    } finally {
      y === H && (I = !1, le({ loading: !1, count: r.length, exhausted: J(), total: F, tiles: j, stacked: E }), !B && !J() && it() ? ht() : B || wt());
    }
  }
  function Sn(y, A) {
    const B = y.filter(({ s: U }) => !d?.has(U)).map(({ s: U }) => {
      const oe = new Image();
      return A.push(oe), oe.fetchPriority = "high", oe.src = Ts(U), oe.decode().catch(() => {
      });
    });
    return d || B.push(_.ready(y.flatMap((U) => lo(p, U).map(({ s: oe }) => oe)))), Promise.race([Promise.all(B), new Promise((U) => setTimeout(U, Xb))]);
  }
  function bn(y, A) {
    Y = null, ka(), M = y, R = A;
    for (const [B, U] of Array.from(l)) ne(B, U);
    _.ahead([]), Oe = -1, r.length = 0, m.length = 0, x = 0, w = null, a.folded?.(null, null), s.length = 0, He(), c.length = 0, h = 0, T = 0, wn = ma = null, z = null, F = null, j = null, E = null, C = !1, n.style.height = "0px", d?.spoil(), ee = 0, Z && window.scrollTo(0, 0);
  }
  async function Zn(y) {
    const A = H;
    let B = !1;
    le({ loading: !y, count: r.length, exhausted: J(), total: F, tiles: j, stacked: E });
    try {
      do {
        const U = await a.fetchPage(z);
        if (A !== H) return;
        Ht(U, y);
      } while (!J() && it());
    } catch (U) {
      B = !0, A === H && le({ error: String(U) });
    } finally {
      A === H && (I = !1, le({ loading: !1, count: r.length, exhausted: J(), total: F, tiles: j, stacked: E }), B || wt());
    }
  }
  function Dn() {
    m.length && (da(), x = Yn(m[0]), fe(m.splice(0)), ke(J()), d?.spoil(), Pt(), le({ count: r.length, exhausted: J() }), it() ? ht() : wt());
  }
  const Jt = /* @__PURE__ */ new Set();
  let Zt = 0, Mn = 0;
  function qa(y) {
    for (let A = 0; A < r.length; A++) {
      Mn >= r.length && (Mn = 0);
      const B = y(r[Mn]);
      if (B) return B;
      Mn++;
    }
    return null;
  }
  const un = () => qa(({ s: y }) => Jt.has(y) || d?.has(y) ? null : y);
  function en(y) {
    const A = /* @__PURE__ */ new Set(), B = ({ s: we }) => !A.has(we) && !d.asked(we), U = (we) => B(we) ? we.s : null, oe = (we) => lo(p, we).find(B)?.s;
    for (const we of [U, oe])
      for (let Me; A.size < y && (Me = qa(we)); ) A.add(Me);
    return [...A];
  }
  async function tn() {
    if (!a.readAhead || a.sparing || Zt >= $c) return;
    Zt++;
    let y = 0;
    for (let A; Z && !I && y < 3 && (A = un()) !== null; ) {
      Jt.add(A);
      try {
        await (await fetch(Ts(A), { priority: "low" })).arrayBuffer(), y = 0;
      } catch {
        y++, Jt.delete(A), await new Promise((B) => setTimeout(B, 1e3));
      }
    }
    Zt--;
  }
  let na = 0;
  function aa() {
    Z && (ee = window.scrollY, !na && (na = requestAnimationFrame(() => {
      na = 0;
      const y = _e();
      Pt(), nn && We(), it(y) && ht();
    })));
  }
  let wn = null;
  function ca() {
    const y = Xn(s, _e(), _e() + window.innerHeight), A = [];
    if (y)
      for (const B of s.slice(y[0], y[1] + 1))
        for (let U = B.from; U < B.to; U++)
          A.push({ id: r[U].id, at: U, offset: B.top - _e() });
    return A;
  }
  function nr() {
    if (wn?.y === window.scrollY) return [wn.anchor];
    const y = ca(), A = y.filter((B) => B.offset >= n.offsetTop);
    return A.length ? A : y;
  }
  function Gn(y, A = null) {
    ka(), ma = pe = null;
    const B = A ?? ca(), U = !d && !y && p === k;
    k = p;
    for (const [Ye, st] of Array.from(l))
      U && !st.classList.contains("backed") ? bt.add(Ye) : ne(Ye, st);
    s.length = 0, He(), c.length = 0, h = 0, T = 0, d?.spoil();
    const oe = B.find((Ye) => Ye.offset >= n.offsetTop) ?? B[0];
    let we = wn && wn.y === window.scrollY ? wn.anchor : oe;
    if (y) {
      y();
      const Ye = new Map(r.flatMap((nt, Ct) => (nt.m ?? [nt]).map((sn) => [sn.id, Ct]))), st = B.filter((nt) => Ye.has(nt.id)).map((nt) => ({ ...nt, at: Ye.get(nt.id), by: Math.abs(Ye.get(nt.id) - nt.at) }));
      we = st.reduce((nt, Ct) => Ct.by < nt.by ? Ct : nt, st[0]);
    }
    ke(J());
    const Me = we && s.find((Ye) => Ye.to > we.at);
    Me && window.scrollY > 0 ? (window.scrollTo(0, Me.top + n.offsetTop - we.offset), wn = { anchor: we, y: window.scrollY }) : wn = null, Pt(!0);
    for (const Ye of bt) ne(Ye, l.get(Ye));
    a.laid?.(), it() && ht();
  }
  let Fe = null, ma = null;
  const Dr = () => Z && d !== null && rt(_e(), window.innerHeight);
  function jr(y, A) {
    const B = y.rows.find((U) => U.to > A.at) ?? y.rows[y.rows.length - 1];
    return y.middle = A.at < 0 ? 0 : B.top + B.height / 2, y;
  }
  function xr(y) {
    const A = -ar(y), B = Xn(y.rows, A, A + window.innerHeight) ?? [0, 0], { from: U } = y.rows[B[0]], { to: oe } = y.rows[B[1]];
    return (we) => Yb(ua(we).rows, U, oe);
  }
  function ua(y) {
    let A = Fe.views.get(y);
    if (A) return A;
    A = y === Fe.began ? { rows: s, packed: h } : { rows: [] }, A.packed ??= Bo(A.rows, r, 0, K, J(), p, M, R, y);
    const B = A.rows[A.rows.length - 1];
    return Object.assign(A, { size: y, items: r, width: K, look: p, whole: B.top + B.height + Cn }), Fe.views.set(y, jr(A, Fe.anchor)), A;
  }
  function Fr() {
    const y = window.scrollY;
    if (!Fe && ma?.y === y) return ma.anchor;
    if (y <= 0) return { at: -1, y: n.offsetTop };
    const A = (n.offsetTop + window.innerHeight) / 2, [B] = Xn(s, _e() + A, _e() + A), U = (we) => Math.abs(we.x + we.w / 2 - K / 2), { index: oe } = mr(s[B], r, K, p).reduce((we, Me) => U(Me) < U(we) ? Me : we);
    return { at: oe, y: s[B].top + s[B].height / 2 - _e() };
  }
  function kr(y) {
    const A = performance.now();
    if (!Fe) {
      const B = Fr(), U = n.offsetTop;
      Fe = {
        began: D,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: B,
        size: D,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: A,
        head: U,
        foot: document.documentElement.scrollHeight - U - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Br)
      }, Fe.a = ua(D), clearTimeout(Ne), clearTimeout(at), cancelAnimationFrame(Tt);
    }
    Fe.dragged = A - Fe.since < au, Fe.since = A, O = y, D = Os(y);
  }
  const ar = (y) => qb({
    middle: y.middle,
    y: Fe.anchor.y,
    whole: y.whole,
    head: Fe.head,
    foot: J() ? Fe.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ms(y) {
    const A = Fe.dragged && y - Fe.since < au;
    let B = A ? O : D;
    if (Fe.b && !A) {
      const { a: { size: U }, b: { size: oe } } = Fe;
      if (B > Math.min(U, oe) && B < Math.max(U, oe)) {
        const we = xr(Fe.a);
        B = Jc(we(D), we(U), we(oe)) < 0.5 ? U : oe;
      }
    }
    for (Object.assign(Fe, Bb(Fe, B, Math.min(40, y - Fe.then), A), { then: y }); ; ) {
      if (!Fe.b) {
        const { size: oe, a: we } = Fe;
        if (oe === we.size) return 0;
        const Me = oe > we.size ? Math.max(oe, B) : Math.min(oe, B), Ye = Vc(we.size, Me, A ? xr(we) : null);
        if (Ye === null) return 0;
        Fe.b = ua(Ye);
      }
      const U = Jc(Fe.size, Fe.a.size, Fe.b.size);
      if (U > 0 && U < 1) return U;
      U >= 1 && (Fe.a = Fe.b), Fe.b = null;
    }
  }
  function Br() {
    const y = performance.now(), A = window.innerHeight, B = window.scrollY;
    if (Math.abs(B - Fe.y) > A) {
      Fe.anchor = Fr();
      for (const Ct of Fe.views.values()) jr(Ct, Fe.anchor);
      Fe.near = Fe.ahead = null;
    } else B !== Fe.y && (Fe.anchor = { ...Fe.anchor, y: Fe.anchor.y - (B - Fe.y) });
    Fe.y = B;
    const U = ms(y), { a: oe } = Fe, we = Fe.b ?? oe, Me = [oe, we].map(ar), Ye = (Ct) => Ct?.a === oe && Ct.b === we && Ct.spans.every(([sn, _a], ba) => -Me[ba] >= sn && A - Me[ba] <= _a);
    Ye(Fe.near) ? Fe.b && qr(A) : (Fe.near = Ye(Fe.ahead) ? Fe.ahead : Hr(oe, we, A), Fe.ahead = null, rr(Fe.near, A), Ks());
    const { near: st } = Fe, nt = B - Fe.head;
    n.classList.add("zooming"), d.glide(st, Me.map((Ct, sn) => Ct + st.down[sn]), U, { width: K, top: nt, vh: A }), Wa(Me, U, nt), !Fe.b && Fe.size === D && y - Fe.since > aw ? Yr() : Fe.frame = requestAnimationFrame(Br);
  }
  function Hr(y, A, B) {
    const U = B * 0.4, oe = [y, A].map(ar).map((Ye) => [-Ye - U, B - Ye + U]), we = Wb(y, A, oe[0], oe[1]), Me = Wr(A, 1, we);
    return y !== A && Me.push(...Wr(y, 0, we)), { a: y, b: A, near: we, items: r, look: p, down: oe.map(([Ye]) => Ye), spans: oe, signs: Me };
  }
  function rr(y, A) {
    const [{ down: B }, U] = [y, A / 2 + A * 0.4], oe = [];
    for (const { index: we, a: Me, b: Ye } of y.near)
      li(Math.max(Me.w, Me.h, Ye.w, Ye.h) * devicePixelRatio) && oe.push({ s: r[we].s, away: Math.abs(Ye.y + Ye.h / 2 - B[1] - U) });
    pe = null, d.want(oe.sort((we, Me) => we.away - Me.away).map(({ s: we }) => we));
  }
  function qr(y) {
    if (Fe.ahead) return;
    const { a: A, b: B } = Fe, U = B.size > A.size ? 1 / 0 : 0;
    let oe = !1;
    const we = xr(B), Me = Vc(B.size, U, (Ye) => Fe.views.has(Ye) ? we(Ye) : oe ? U : (oe = !0, we(Ye)));
    Me !== null && !oe && (Fe.ahead = Hr(B, ua(Me), y));
  }
  function Ks() {
    for (const { el: y } of Fe.signs) y.remove();
    Fe.signs = Fe.near.signs, n.append(...Fe.signs.map(({ el: y }) => y));
  }
  function Wr(y, A, B) {
    const U = /* @__PURE__ */ new Map();
    for (const st of B)
      (A ? st.only >= 0 : st.only < 0) && U.set(st.index, st);
    const oe = [];
    if (!U.size) return oe;
    const we = Math.max(...U.keys()), Me = Math.min(...U.keys()), Ye = y.rows.filter((st) => st.to > Me && st.from <= we);
    for (const st of Ye.flatMap((nt) => El(nt, r, K, p))) {
      const nt = U.get(st.at);
      if (!nt) continue;
      const Ct = a.makeHead();
      Ct.classList.add("adrift"), xe(Ct, st);
      const sn = A ? nt.b : nt.a;
      st.part && (Ct.style.width = st.w + "px"), oe.push({ el: Ct, box: nt, right: st.x - sn.x, down: st.top - sn.top });
    }
    return oe;
  }
  function Wa(y, A, B) {
    for (const { el: U, box: oe, right: we, down: Me } of Fe.signs) {
      const Ye = oe.a.top + y[0], st = oe.a.x + (oe.b.x - oe.a.x) * A + we, nt = Ye + (oe.b.top + y[1] - Ye) * A + Me + B;
      U.style.transform = "translate(" + st.toFixed(2) + "px," + nt.toFixed(2) + "px)", oe.only && (U.style.opacity = Hb(oe.only, A).toFixed(3));
    }
  }
  function ka() {
    if (Fe) {
      cancelAnimationFrame(Fe.frame);
      for (const { el: y } of Fe.signs) y.remove();
      Fe = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Yr() {
    const { a: y, anchor: A } = Fe, B = Math.round(Fe.head - ar(y));
    if (ka(), y.rows !== s) {
      for (const [U, oe] of Array.from(l)) ne(U, oe);
      He(), c.length = 0, s.length = 0;
      for (const U of y.rows) {
        s.push(U);
        for (const oe of El(U, r, K, p)) o.push(oe);
      }
      h = y.packed, T = y.whole, ke(J());
    }
    if (wn = null, !Z) {
      ee = B;
      return;
    }
    window.scrollY !== B && window.scrollTo(0, B), Rt = ee = window.scrollY, ie = performance.now(), ae = 0, ma = { anchor: A, y: window.scrollY }, Pt(), a.laid?.(), it() && ht();
  }
  function da() {
    Fe && (Fe.a = ua(D), Yr());
  }
  async function Sr() {
    const y = ++H;
    I = !0, le({ loading: !0 });
    const A = () => {
      if (!a.readAhead) return r.length;
      const Ye = Xn(s, _e(), _e() + window.innerHeight * (1 + Ll));
      return Ye ? s[Ye[1]].to : 0;
    }, B = [], U = /* @__PURE__ */ new Map(), oe = () => {
      if (!Q || window.scrollY <= 0) return B.length >= A();
      const Ye = nr(), st = Ye.filter((nt) => U.has(nt.id)).map((nt) => U.get(nt.id));
      return st.length * 2 > Ye.length && B.length >= Math.max(...st) + 2 * ca().length;
    };
    let we = null, Me = !1;
    try {
      do {
        const st = await a.fetchPage(we);
        if (y !== H) return;
        we === null && (w = st.parts ?? null);
        for (const nt of st.photos) {
          if (Q) for (const Ct of nt.m ?? [nt]) U.set(Ct.id, B.length);
          B.push(nt);
        }
        we = st.next, At(st);
      } while (we !== null && !oe());
      const Ye = Q ? nr() : null;
      Q = !1, I = !1, z = we, C = we === null, Gn(() => {
        r.length = 0, m.length = 0, fe(B);
      }, Ye);
    } catch (Ye) {
      Me = !0, y === H && le({ error: String(Ye) });
    } finally {
      y === H && (Me && (I = !1), le({ loading: !1, count: r.length, exhausted: J(), total: F, tiles: j, stacked: E }), Me || wt());
    }
  }
  function Ur() {
    if (!Z) return;
    const y = n.clientWidth;
    y === K || y <= 0 || (K = y, Gn());
  }
  let Kr = !1, nn = null, La = 0, Qn = null, Ya = !1;
  function re(y, A) {
    const B = n.getBoundingClientRect();
    return { x: y - B.left, y: A - B.top };
  }
  function ze(y) {
    Qn || (Qn = document.createElement("div"), Qn.className = "marquee", n.appendChild(Qn)), Qn.hidden = !1, Qn.style.width = y.right - y.left + "px", Qn.style.height = y.bottom - y.top + "px", Qn.style.transform = "translate(" + y.left + "px," + y.top + "px)";
  }
  function We() {
    if (!nn) return;
    const { x: y, y: A } = re(nn.cx, nn.cy);
    if (!nn.live) {
      if (Math.abs(y - nn.ax) < nu && Math.abs(A - nn.ay) < nu) return;
      nn.live = !0, a.sweepStart(nn.index === null ? null : r[nn.index], nn.index);
    }
    const B = {
      left: Math.min(nn.ax, y),
      right: Math.max(nn.ax, y),
      top: Math.min(nn.ay, A),
      bottom: Math.max(nn.ay, A)
    };
    ze(B), a.sweepMove(Tl(s, r, K, B, p).map((U) => r[U]));
  }
  function Et(y) {
    if (da(), Ya = !1, !Kr || y.button !== 0 || y.shiftKey) return;
    const { x: A, y: B } = re(y.clientX, y.clientY), oe = Tl(s, r, K, { left: A, top: B, right: A, bottom: B }, p);
    nn = {
      ax: A,
      ay: B,
      cx: y.clientX,
      cy: y.clientY,
      index: oe.length ? oe[0] : null,
      live: !1
    }, window.addEventListener("pointermove", It), window.addEventListener("pointerup", Xt), window.addEventListener("pointercancel", Xt);
  }
  function It(y) {
    nn && (nn.cx = y.clientX, nn.cy = y.clientY, !La && (La = requestAnimationFrame(() => {
      La = 0, We();
    })));
  }
  function Xt(y) {
    if (!nn) return;
    window.removeEventListener("pointermove", It), window.removeEventListener("pointerup", Xt), window.removeEventListener("pointercancel", Xt), cancelAnimationFrame(La), La = 0, nn.cx = y.clientX, nn.cy = y.clientY, We();
    const A = nn.live;
    nn = null, Qn && (Qn.hidden = !0), A && (Ya = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Et);
  function dn(y) {
    const A = y.target.closest(".tile");
    if (A || !d) return A;
    const { x: B, y: U } = re(y.clientX, y.clientY), [oe] = Tl(s, r, K, { left: B, top: U, right: B, bottom: U }, p);
    return oe === void 0 ? null : (Pt(!0), l.get(oe) ?? null);
  }
  function jn(y) {
    if (Ya) {
      Ya = !1;
      return;
    }
    const A = y.target.closest(".day");
    if (A) {
      a.head(o[Number(A.dataset.head)], y);
      return;
    }
    const B = dn(y);
    if (!B || !n.contains(B)) return;
    const U = Number(B.dataset.index), oe = r[U];
    oe && a.activate && a.activate(oe, y, B, U);
  }
  n.addEventListener("click", jn);
  let sr = null;
  const Gr = matchMedia("(prefers-reduced-motion: reduce)");
  function fa(y) {
    const A = Tn.get(y.target.closest(".tile"));
    for (const U of A?.cards ?? []) U.classList.remove("prompt");
    const B = y.type === "pointerover" && y.pointerType === "mouse" && !Gr.matches ? A?.deck : null;
    B !== sr && (sr?.open(!1), B?.open(!0), sr = B);
  }
  n.addEventListener("pointerover", fa), n.addEventListener("pointerleave", fa);
  const vn = new MutationObserver(_.redraw);
  vn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function kn(y) {
    const A = a.menu && dn(y);
    if (!A) return;
    const B = Number(A.dataset.index);
    r[B] && a.menu(r[B], y, A, B);
  }
  n.addEventListener("contextmenu", kn), window.addEventListener("scroll", aa, { passive: !0 });
  let Fn = 0;
  const or = new ResizeObserver(() => {
    clearTimeout(Fn), Fn = setTimeout(Ur, 100);
  });
  or.observe(n);
  const Xr = new IntersectionObserver(
    (y) => {
      Z && y.some((A) => A.isIntersecting) && ht();
    },
    { rootMargin: "0px 0px " + Qc + "px 0px" }
  );
  Xr.observe(t);
  let Gs = 3, Mr = 0;
  function Sa() {
    !a.readAhead || a.sparing || Gs-- <= 0 || (pe = null, d = Rb(n, {
      next: (y) => Z ? en(y) : [],
      colour: qe,
      arrived: () => {
        d.freshen() && Pt();
      },
      idle: Bt,
      lost: () => {
        d = null, ka(), Gn(), wt(), Mr = setTimeout(() => {
          Sa(), wt();
        }, Qb);
      }
    }));
  }
  return K = n.clientWidth, ht(), Sa(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(y = null, A = !1) {
      H++, Q = !1;
      for (const B of Y?.pictures ?? []) B.complete || B.removeAttribute("src");
      if (a.readAhead && r.length) {
        Y = { order: y, beside: A, pictures: [] }, I = !0, Ft = Wt();
        return;
      }
      I = !1, bn(y, A), Pt(), ht();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(y) {
      const A = typeof y == "number" ? y : null;
      A !== F && (F = A, ce(), le({ total: F }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [y, A] of mt) a.fillHead(A, o[y], et(o[y].at));
      if (a.fill)
        for (const [y, A] of l)
          a.fill(A, r[y]), xt(A);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(y, A = O, B = M, U = R) {
      Y && (Object.assign(Y, { order: B, beside: U }), [B, U] = [M, R]);
      const oe = y === p && B === M && U === R;
      if (!(oe && A === O)) {
        if (oe && (Fe || Dr())) {
          kr(A);
          return;
        }
        p = y, O = A, D = Os(A), M = B, R = U, K = n.clientWidth, Gn(), wt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(y) {
      y !== Z && (Z = y, da(), clearTimeout(at), y && (window.scrollTo(0, ee), Ur(), Pt(!0), q ? this.refresh() : it() ? ht() : wt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return q = !Z, q ? Promise.resolve() : (Y ? this.reset(Y.order, Y.beside) : Ft = Sr(), Ft);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return Q = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(y) {
      return { item: r[y], tile: l.get(y) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(y) {
      const A = (U) => U.id === y || U.m?.some((oe) => oe.id === y);
      let B = 0;
      for (; ; ) {
        for (; B < r.length; B++) if (A(r[B])) return B;
        if (m.length) {
          Dn();
          continue;
        }
        if (C) return -1;
        const U = r.length;
        if (await ht(), r.length === U) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(y) {
      Fe && (da(), Pt(!0));
      const A = l.get(y);
      A && (A.classList.add("found"), setTimeout(() => A.classList.remove("found"), nw));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(y) {
      for (da(); y >= h && !J(); ) {
        const oe = h;
        if (await ht(), h === oe) break;
      }
      const A = s.find((oe) => oe.to > y);
      if (!A) return null;
      const B = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + A.top - B)), Pt(!0);
      const U = l.get(y);
      return U ? { item: r[y], tile: U } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: da,
    unfold: Dn,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(y) {
      l.get(y)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(y) {
      Kr = y;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(y) {
      const A = H, B = Ir(r, y, M);
      let U = y;
      for (; !si(r, U, M); ) U--;
      for (; ; ) {
        const oe = et(U), we = r.length;
        if (J() || U + oe.length < we - Ci) return { from: U, day: B, items: oe };
        if (await ht(), A !== H || r.length === we) return { from: y, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(y, A) {
      return r.slice(Math.min(y, A), Math.max(y, A) + 1);
    },
    destroy() {
      H++, Z = !1, n.removeEventListener("click", jn), n.removeEventListener("pointerover", fa), n.removeEventListener("pointerleave", fa), vn.disconnect(), _.destroy(), n.removeEventListener("contextmenu", kn), clearTimeout(at), n.removeEventListener("pointerdown", Et), window.removeEventListener("pointermove", It), window.removeEventListener("pointerup", Xt), window.removeEventListener("pointercancel", Xt), window.removeEventListener("scroll", aa), or.disconnect(), Xr.disconnect(), clearTimeout(Fn), clearTimeout(Ne), clearTimeout(Mr), cancelAnimationFrame(Tt), cancelAnimationFrame(te), ka(), d?.destroy(), cancelAnimationFrame(La), Qn?.remove();
    }
  };
}
var pw = /* @__PURE__ */ S("<small> </small>"), mw = /* @__PURE__ */ S('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), _w = /* @__PURE__ */ S('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function lu(n, t) {
  Dt(t, !0);
  let a = se(t, "key", 3, ""), r = se(t, "grouped", 3, ""), s = se(t, "total", 3, null), o = se(t, "triage", 3, !1), l = se(t, "look", 3, "plain"), i = se(t, "tall", 3, Us), u = se(t, "active", 3, !0), c = se(t, "dated", 3, null), d = se(t, "dates", 3, "above"), _ = se(t, "excludedDirs", 19, () => []), h = se(t, "selecting", 3, !1), m = se(t, "selectedKeys", 19, () => []), x = se(t, "onActivate", 3, () => {
  }), w = se(t, "onMenu", 3, null), p = se(t, "onDay", 3, () => {
  }), k = se(t, "onOverride", 3, async () => null), M = se(t, "onExcludeFolder", 3, () => {
  }), R = se(t, "onState", 3, () => {
  }), O = se(t, "onSweepStart", 3, () => {
  }), D = se(t, "onSweepMove", 3, () => {
  }), T = se(t, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ V(null), F = /* @__PURE__ */ V(null), j = /* @__PURE__ */ V(null), E = null, C = "", I = "";
  const K = /* @__PURE__ */ W(() => new Set(m())), H = { null: "exclude", exclude: "include", include: "clear" };
  function te($) {
    const xe = $.toLowerCase().startsWith(Bs.toLowerCase()) ? $.slice(Bs.length + 1) : $;
    return xe.length > 64 ? "…" + xe.slice(-64) : xe;
  }
  function le($) {
    const xe = document.createElement("div");
    xe.className = "tile-path", $.appendChild(xe);
    const He = document.createElement("button");
    He.className = "chip", He.type = "button", $.appendChild(He);
    const et = document.createElement("button");
    et.className = "dirchip", et.type = "button", et.textContent = "Exclude folder", $.appendChild(et);
  }
  function Z($, xe) {
    const He = $.querySelector(".tile-path");
    He && (He.textContent = xe.p ? te(xe.p) : "");
    const et = $.querySelector(".dirchip");
    if (et) {
      const bt = Md(xe.p ?? ""), lt = bt !== "" && zi(_(), bt);
      et.hidden = bt === "", et.disabled = lt, et.dataset.state = lt ? "exclude" : "none", et.title = lt ? `Already excluded: ${bt}` : `Exclude everything in ${bt}, subfolders too`;
    }
    const _t = $.querySelector(".chip");
    _t && (_t.dataset.state = xe.o || "none", _t.textContent = xe.o === "exclude" ? "Excluded" : xe.o === "include" ? "Kept" : "Exclude this file", _t.title = xe.o === "exclude" ? "You excluded this file. Click to keep it" : xe.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ee = /* @__PURE__ */ W(() => d() === "off" ? null : c()), de = /* @__PURE__ */ W(() => d() === "beside"), q = tb();
  let Y = !0, Q = !1;
  function J() {
    if (Y && e(z).clientWidth > 0) {
      const $ = Os(i());
      q.update(E.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), Q, e(ee), e(de), $), Y = !1;
    }
    return q;
  }
  const fe = ($) => u() ? J().dayAt($) : void 0;
  let ke = /* @__PURE__ */ V(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ve() {
    Y = !0, e(ee) && requestIdleCallback(() => {
      e(z) && e(ee) && g(ke, J() && Q ? q.months() : []);
    });
  }
  let ce = null;
  function _e($) {
    const xe = $.target.closest(".tile");
    if (!xe || $.ctrlKey || $.altKey || $.metaKey) return;
    const He = Number(xe.dataset.index);
    if ($.key === "Tab" && $.shiftKey) {
      e(j).tabIndex = -1, setTimeout(() => e(j).tabIndex = 0);
      return;
    }
    if ($.key === "Enter" || $.key === " " && h()) {
      $.preventDefault(), $.repeat || x()(E.at(He).item, xe, He, $.shiftKey);
      return;
    }
    const et = J().step(He, $.key, window.innerHeight - e(z).offsetTop, ce);
    et && ($.preventDefault(), ce = et.goal, et.at !== He && Be(et.at));
  }
  async function Be($) {
    ne($), E.at($).tile || await E.walkTo($), E.focus($);
  }
  function ne($) {
    const { top: xe, height: He, lead: et } = q.rowOf($), _t = xe - et, bt = He + et, lt = h() ? 78 : 14, Tt = _t + bt + e(z).offsetTop + lt - window.innerHeight;
    window.scrollY > _t ? window.scrollTo(0, _t) : window.scrollY < Tt && window.scrollTo(0, Tt);
  }
  function be() {
    E.finishZoom();
    const $ = J().firstBelow(window.scrollY);
    $ >= 0 && Be($);
  }
  function ue($) {
    const xe = $.target.closest(".tile"), He = xe && E.at(Number(xe.dataset.index)).item;
    if (!He) return;
    const et = He.d ? pr(He.d) : "No date";
    xe.setAttribute("role", "button"), xe.setAttribute("aria-label", He.n > 1 ? `${et}, stack of ${He.n}` : et);
  }
  function me() {
    e(j).tabIndex = 0, e(j).addEventListener("focus", be), e(z).addEventListener("keydown", _e), e(z).addEventListener("pointerdown", () => ce = null), e(z).addEventListener("focusin", ue);
  }
  function Ve($) {
    const xe = document.createElement("span");
    xe.className = "tick", $.appendChild(xe);
  }
  function $e($, xe) {
    $.dataset.selected = e(K).has(tl(xe)) ? "on" : "off";
  }
  function Ke() {
    const $ = document.createElement("div");
    $.className = "day", $.setAttribute("role", "heading"), $.setAttribute("aria-level", "2");
    const xe = document.createElement("button");
    xe.type = "button", xe.className = "day-name", xe.tabIndex = -1;
    const He = document.createElement("button");
    return He.type = "button", He.className = "day-all", He.tabIndex = -1, $.append(xe, He), $;
  }
  function Ce($, xe, He, et) {
    const _t = tg(xe, He);
    $.replaceChildren(...["date", "weekday", "month", "year"].map((bt) => {
      const lt = document.createElement("span");
      return lt.className = bt, lt.textContent = _t[bt], lt;
    })), $.classList.toggle("first", He), $.classList.toggle("leads", et);
  }
  let Qe = /* @__PURE__ */ V(
    null
    // the next part that is folded away
  ), Ee = /* @__PURE__ */ V(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function Je($, xe) {
    const He = e(Ee).find((bt) => bt.t === xe), et = document.createElement("strong");
    et.textContent = He?.title ?? "";
    const _t = document.createElement("span");
    _t.textContent = He?.about ?? "", $.replaceChildren(et, ` ${He?.photos.toLocaleString() ?? ""}`, _t), $.title = "";
  }
  function ot($, { day: xe, month: He, w: et, beside: _t, leads: bt, part: lt = 0 }, Tt) {
    $.classList.toggle("beside", _t === !0), $.classList.toggle("part", lt > 0);
    const [Ne, gt] = $.children;
    if (Ne.disabled = lt > 0, lt) return Je(Ne, lt);
    _t ? Ce(Ne, xe, He, bt) : Ne.replaceChildren(...ng(xe, He, et).flatMap(([Se, Oe], Ge) => {
      const Pe = document.createElement("strong");
      return Pe.textContent = Se, [Ge ? " · " : "", Pe, Oe && " " + Oe];
    }));
    const Nt = xe ? pr(xe) : "No date";
    Ne.title = h() || !xe ? "" : `See only ${Nt}`;
    const Pt = h() ? Tt.filter((Se) => e(K).has(tl(Se))).length : 0, kt = Pt ? Pt === Tt.length ? "all" : "some" : "none";
    gt.dataset.state = kt, gt.title = kt === "all" ? "Deselect the whole day" : "Select the whole day", gt.setAttribute("aria-label", `Select the whole day, ${Nt}`), gt.setAttribute("aria-pressed", kt === "some" ? "mixed" : String(kt === "all"));
  }
  _n(() => (E = gw(e(z), e(F), {
    fetchPage: ($) => t.fetchPage($),
    thumbHash: Pi,
    average: Cg,
    readAhead: !o(),
    sparing: gn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? le : Ve,
    fill: o() ? Z : $e,
    look: pn(() => l()),
    tall: pn(() => i()),
    order: pn(() => e(ee)),
    beside: pn(() => e(de)),
    folded: ($, xe) => {
      g(Qe, $, !0), g(Ee, xe ?? []);
    },
    makeHead: Ke,
    fillHead: ot,
    head: ({ day: $, at: xe, part: He }, et) => {
      !He && et.target.closest(".day-all, .day-name") && p()($, xe);
    },
    laid: ve,
    menu: w() ? ($, xe, He, et) => {
      xe.preventDefault(), w()($, He, et, xe.clientX, xe.clientY);
    } : null,
    onState: ($) => {
      Q = $.exhausted ?? Q, ve(), R()($);
    },
    sweepStart: ($, xe) => O()($, xe),
    sweepMove: ($) => D()($),
    sweepEnd: () => T()(),
    activate: async ($, xe, He, et) => {
      if (xe.target.closest(".dirchip")) {
        M()($);
        return;
      }
      if (!xe.target.closest(".chip")) {
        x()($, He, et, xe.shiftKey);
        return;
      }
      const _t = H[$.o ?? "null"];
      $.o = await k()($, _t), Z(He, $);
    }
  }), C = a(), I = r(), E.setSweeping(h()), E.setActive(u()), o() || me(), () => E?.destroy())), zt(() => {
    E?.setSweeping(h());
  }), zt(() => {
    const $ = a(), xe = r(), He = s(), et = u(), _t = l(), bt = i(), lt = e(ee), Tt = e(de);
    E && (E.setActive(et), et && (Y = !0, $ !== C ? (C = $, g(ke, []), E.setLook(_t, bt), E.reset(lt, Tt)) : (E.setLook(_t, bt, lt, Tt), xe !== I && E.regroup()), I = xe, He !== null && E.setTotal(He)));
  });
  function yt() {
    E?.finishZoom();
  }
  function Ie($) {
    return E?.walkTo($);
  }
  function Ze() {
    return E?.refresh();
  }
  function pe($) {
    return E?.at($);
  }
  function ye($) {
    E?.focus($);
  }
  async function Te($) {
    return await E?.indexOf($) ?? -1;
  }
  function je($) {
    E?.flash($);
  }
  function at($, xe) {
    return E?.itemsBetween($, xe) ?? [];
  }
  async function pt($) {
    return await E?.dayAround($) ?? { from: $, day: null, items: [] };
  }
  let Rt = "";
  zt(() => {
    const $ = _().join(`
`);
    !E || $ === Rt || (Rt = $, E.refill());
  });
  let ie = null, ae = !1;
  zt(() => {
    const $ = m(), xe = h();
    !E || $ === ie && xe === ae || (ie = $, ae = xe, E.refill());
  });
  var Ae = {
    finishZoom: yt,
    walkTo: Ie,
    refresh: Ze,
    tileAt: pe,
    focusTile: ye,
    indexOf: Te,
    flash: je,
    itemsBetween: at,
    dayAround: pt
  }, De = _w();
  Ot("resize", mn, () => Y = !0);
  var ct = Xe(De);
  {
    var xt = ($) => {
      {
        let xe = /* @__PURE__ */ W(() => !u());
        lb($, {
          dayAt: fe,
          get months() {
            return e(ke);
          },
          get hidden() {
            return e(xe);
          }
        });
      }
    };
    G(ct, ($) => {
      e(ee) && $(xt);
    });
  }
  var qe = v(ct, 2);
  Kn(qe, ($) => g(j, $), () => e(j));
  var Le = v(qe, 2);
  let ut;
  var mt = f(Le);
  Kn(mt, ($) => g(F, $), () => e(F)), Kn(Le, ($) => g(z, $), () => e(z));
  var Mt = v(Le, 2);
  {
    var vt = ($) => {
      const xe = /* @__PURE__ */ W(() => e(Ee).find((kt) => kt.t === e(Qe))), He = /* @__PURE__ */ W(() => e(Ee).filter((kt) => kt.t > e(Qe)));
      var et = mw(), _t = f(et), bt = f(_t), lt = v(bt), Tt = f(lt), Ne = v(_t, 2), gt = f(Ne), Nt = v(Ne, 2);
      {
        var Pt = (kt) => {
          var Se = pw(), Oe = f(Se);
          N((Ge) => L(Oe, `Then ${Ge ?? ""}`), [
            () => e(He).map((Ge) => `${Ge.photos.toLocaleString()} ${Ge.title.toLowerCase()}`).join(", ")
          ]), b(kt, Se);
        };
        G(Nt, (kt) => {
          e(He).length && kt(Pt);
        });
      }
      N(
        (kt, Se) => {
          L(bt, `Show ${kt ?? ""} more: `), L(Tt, Se), L(gt, e(xe)?.about);
        },
        [
          () => e(xe)?.photos.toLocaleString(),
          () => e(xe)?.title.toLowerCase()
        ]
      ), X("click", _t, () => E.unfold()), b($, et);
    };
    G(Mt, ($) => {
      e(Qe) !== null && u() && $(vt);
    });
  }
  return N(() => {
    ge(qe, "hidden", !u()), ut = Ue(Le, 1, "canvas", null, ut, { selecting: h() }), ge(Le, "hidden", !u());
  }), b(n, De), jt(Ae);
}
qt(["click"]);
const Xd = "photos.stack", iu = { on: !0, level: null };
function bw(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...iu };
  }
  return t === null || typeof t != "object" ? { ...iu } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function ww() {
  return bw(localStorage.getItem(Xd));
}
function cu({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(Xd, JSON.stringify(a)), a;
}
function yw(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function Nl(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var xw = /* @__PURE__ */ S('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), kw = /* @__PURE__ */ S('<th class="num svelte-1v3p82v"> </th>'), Sw = /* @__PURE__ */ Jn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Mw = /* @__PURE__ */ S('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Ew = /* @__PURE__ */ Jn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Tw = /* @__PURE__ */ S('<button type="button" class="pick svelte-1v3p82v"> </button>'), Aw = /* @__PURE__ */ S('<td class="num svelte-1v3p82v"> </td>'), Rw = /* @__PURE__ */ S('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Pw = /* @__PURE__ */ S('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function zw(n, t) {
  Dt(t, !0);
  let a = se(t, "rows", 19, () => []), r = se(t, "rules", 19, () => []), s = se(t, "root", 3, null), o = se(t, "picked", 3, null), l = se(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ W(() => t.screen.rule !== !1);
  function u(x) {
    const w = t.screen.id === 0 && r().find((p) => p.predicate === x.key)?.term;
    return w ? Qo(w) : t.screen.label ? t.screen.label(x) : x.key;
  }
  const c = /* @__PURE__ */ W(() => new Map(a().map((x) => [
    x.key,
    t.screen.rule === !1 ? null : Ed(r(), t.screen.toRule(x, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var _ = ea(), h = Xe(_);
  {
    var m = (x) => {
      var w = Pw(), p = f(w), k = f(p), M = f(k);
      {
        var R = (j) => {
          var E = xw();
          b(j, E);
        };
        G(M, (j) => {
          e(i) && j(R);
        });
      }
      var O = v(M), D = f(O), T = v(O, 3);
      {
        var z = (j) => {
          var E = kw(), C = f(E);
          N(() => L(C, t.screen.heading[1])), b(j, E);
        };
        G(T, (j) => {
          t.screen.heading[1] && j(z);
        });
      }
      var F = v(p);
      St(F, 21, a, Da, (j, E, C) => {
        const I = /* @__PURE__ */ W(() => e(c).get(e(E).key));
        var K = Rw();
        let H;
        var te = f(K);
        {
          var le = (ne) => {
            const be = /* @__PURE__ */ W(() => l().has(e(E).key));
            var ue = Mw(), me = f(ue);
            let Ve;
            var $e = f(me);
            {
              var Ke = (Ce) => {
                var Qe = Sw();
                b(Ce, Qe);
              };
              G($e, (Ce) => {
                e(be) && Ce(Ke);
              });
            }
            N(
              (Ce) => {
                Ve = Ue(me, 1, "check svelte-1v3p82v", null, Ve, { on: e(be) }), ge(me, "aria-checked", e(be)), ge(me, "aria-label", `Tick ${Ce ?? ""}`);
              },
              [() => u(e(E))]
            ), X("click", me, (Ce) => {
              Ce.stopPropagation(), t.oncheck(e(E), C, Ce.shiftKey);
            }), b(ne, ue);
          };
          G(te, (ne) => {
            e(i) && ne(le);
          });
        }
        var Z = v(te), ee = f(Z), de = f(ee);
        {
          var q = (ne) => {
            var be = Ew(), ue = f(be);
            N(() => {
              ge(be, "aria-label", d[e(I)]), ge(ue, "d", e(I) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), b(ne, be);
          };
          G(de, (ne) => {
            e(I) && ne(q);
          });
        }
        var Y = v(ee, 2);
        {
          var Q = (ne) => {
            var be = Tw(), ue = f(be);
            N(
              (me) => {
                ge(be, "aria-pressed", o() === e(E).key), L(ue, me);
              },
              [() => u(e(E))]
            ), b(ne, be);
          }, J = (ne) => {
            var be = fn();
            N((ue) => L(be, ue), [() => u(e(E))]), b(ne, be);
          };
          G(Y, (ne) => {
            t.screen.sheet !== !1 ? ne(Q) : ne(J, -1);
          });
        }
        var fe = v(Z), ke = f(fe), ve = v(fe), ce = f(ve), _e = v(ve);
        {
          var Be = (ne) => {
            var be = Aw(), ue = f(be);
            N(() => L(ue, e(E).detail ?? "")), b(ne, be);
          };
          G(_e, (ne) => {
            t.screen.heading[1] && ne(Be);
          });
        }
        N(
          (ne, be) => {
            H = Ue(K, 1, "svelte-1v3p82v", null, H, {
              picked: o() === e(E).key,
              clickable: t.screen.sheet !== !1
            }), Ue(ee, 1, `mark ${e(I) ?? "" ?? ""}`, "svelte-1v3p82v"), ge(ee, "title", d[e(I)] ?? ""), L(ke, ne), L(ce, be);
          },
          [() => ft(e(E).paths), () => ta(e(E).bytes)]
        ), X("click", K, () => t.onpick(e(E))), b(j, K);
      }), N(() => L(D, t.screen.heading[0] ?? "")), b(x, w);
    };
    G(h, (x) => {
      a().length && x(m);
    });
  }
  b(n, _), jt();
}
qt(["click"]);
var Ow = /* @__PURE__ */ Jn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Cw = /* @__PURE__ */ S('<button class="menu svelte-1q6vvua"> </button>'), Lw = /* @__PURE__ */ S('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Nw = /* @__PURE__ */ S('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function uu(n, t) {
  Dt(t, !0);
  let a = se(t, "error", 3, !1), r = se(t, "action", 3, null), s = se(t, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function u() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  _n(() => (u(), i));
  var c = Nw();
  let d;
  var _ = f(c);
  {
    var h = (R) => {
      var O = Ow();
      b(R, O);
    };
    G(_, (R) => {
      a() && R(h);
    });
  }
  var m = v(_, 2), x = f(m), w = v(m, 2);
  {
    var p = (R) => {
      var O = Cw(), D = f(O);
      N(() => L(D, r().label)), X("click", O, () => {
        r().run(), s()();
      }), b(R, O);
    };
    G(w, (R) => {
      r() && R(p);
    });
  }
  var k = v(w, 2);
  {
    var M = (R) => {
      var O = Lw();
      X("click", O, () => s()()), b(R, O);
    };
    G(k, (R) => {
      a() && R(M);
    });
  }
  Pn(c, (R) => zn?.(R)), N(() => {
    d = Ue(c, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), L(x, t.text);
  }), Ot("pointerenter", c, i), Ot("pointerleave", c, u), X("focusin", c, i), X("focusout", c, u), xa(1, c, () => Fs, () => ({ duration: 180 })), xa(2, c, () => Fs, () => ({ duration: 120 })), b(n, c), jt();
}
qt(["focusin", "focusout", "click"]);
var Iw = /* @__PURE__ */ Jn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Dw = /* @__PURE__ */ S('<button class="twisty svelte-pucy57"><!></button>'), jw = /* @__PURE__ */ S('<span class="twisty svelte-pucy57"></span>'), Fw = /* @__PURE__ */ S('<span class="name root svelte-pucy57"> </span>'), Bw = /* @__PURE__ */ S('<button class="name svelte-pucy57"> </button>'), Hw = /* @__PURE__ */ S('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), qw = /* @__PURE__ */ S('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Ww = /* @__PURE__ */ S('<div class="note svelte-pucy57"> </div>'), Yw = /* @__PURE__ */ S('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Uw = /* @__PURE__ */ S('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Kw = /* @__PURE__ */ S('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Gw(n, t) {
  Dt(t, !0);
  let a = se(t, "version", 3, 0), r = se(t, "excludedDirs", 19, () => []), s = se(t, "picked", 3, null), o = se(t, "busy", 3, !1), l = /* @__PURE__ */ V(Yt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ V(Yt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ V(Yt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ V(Yt(/* @__PURE__ */ new Set()));
  async function d(k) {
    g(u, new Set(e(u)).add(k), !0);
    const M = await t.onload(k), R = new Map(e(l)), O = new Set(e(c));
    M ? (R.set(k, M), O.delete(k)) : O.add(k), g(l, R, !0), g(c, O, !0), g(u, new Set([...e(u)].filter((D) => D !== k)), !0);
  }
  function _(k) {
    if (e(i).has(k)) {
      g(i, new Set([...e(i)].filter((M) => M !== k)), !0);
      return;
    }
    g(i, new Set(e(i)).add(k), !0), e(l).has(k) || d(k);
  }
  let h = -1;
  zt(() => {
    const k = a();
    if (k !== h) {
      h = k, e(i).has(t.root) || g(i, new Set(e(i)).add(t.root), !0);
      for (const M of e(i)) d(M);
    }
  });
  const m = /* @__PURE__ */ W(() => {
    const k = [], M = (T, z, F, j, E, C) => {
      const I = e(l).get(T), K = e(i).has(T);
      if (k.push({
        key: T,
        name: z,
        depth: F,
        paths: j,
        bytes: E,
        deeper: C,
        expanded: K,
        here: I?.here ?? null,
        truncated: !!I?.truncated,
        loading: e(u).has(T),
        failed: e(c).has(T),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: zi(r(), T)
      }), !(!K || !I))
        for (const H of I.children)
          M(H.path, H.name, F + 1, H.paths, H.bytes, H.deeper);
    }, R = e(l).get(t.root), O = R ? R.children.reduce((T, z) => T + z.paths, 0) + R.here.paths : 0, D = R ? R.children.reduce((T, z) => T + z.bytes, 0) + R.here.bytes : 0;
    return M(t.root, t.root, 0, O, D, !0), k;
  }), x = 8;
  var w = Kw(), p = v(f(w), 2);
  St(p, 17, () => e(m), (k) => k.key, (k, M) => {
    var R = Uw(), O = Xe(R);
    let D;
    var T = f(O);
    let z;
    var F = v(T, 2);
    {
      var j = (ve) => {
        var ce = Dw(), _e = f(ce);
        {
          var Be = (be) => {
            var ue = fn("…");
            b(be, ue);
          }, ne = (be) => {
            var ue = Iw(), me = f(ue);
            N(() => ge(me, "d", e(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), b(be, ue);
          };
          G(_e, (be) => {
            e(M).loading ? be(Be) : be(ne, -1);
          });
        }
        N(() => {
          ge(ce, "aria-expanded", e(M).expanded), ge(ce, "aria-label", `${e(M).expanded ? "Close" : "Open"} ${e(M).name ?? ""}`), ge(ce, "title", e(M).expanded ? "Close" : "Open");
        }), X("click", ce, () => _(e(M).key)), b(ve, ce);
      }, E = (ve) => {
        var ce = jw();
        b(ve, ce);
      };
      G(F, (ve) => {
        e(M).deeper ? ve(j) : ve(E, -1);
      });
    }
    var C = v(F, 2);
    {
      var I = (ve) => {
        var ce = Fw(), _e = f(ce);
        N(() => L(_e, e(M).key)), b(ve, ce);
      }, K = (ve) => {
        var ce = Bw(), _e = f(ce);
        N(() => {
          ge(ce, "title", `Show the kept files in ${e(M).key ?? ""}`), L(_e, e(M).name);
        }), X("click", ce, () => t.onpick(e(M))), b(ve, ce);
      };
      G(C, (ve) => {
        e(M).depth === 0 ? ve(I) : ve(K, -1);
      });
    }
    var H = v(C, 2), te = f(H), le = v(H, 2), Z = f(le), ee = v(le, 2), de = f(ee);
    {
      var q = (ve) => {
        var ce = Hw();
        N(() => {
          ce.disabled = o() || e(M).excluded, ge(ce, "aria-label", `Exclude ${e(M).name ?? ""}`), ge(ce, "title", e(M).excluded ? "Already excluded" : `Exclude everything in ${e(M).key}, subfolders included. Saved at once.`);
        }), X("click", ce, () => t.onexclude(e(M))), b(ve, ce);
      };
      G(de, (ve) => {
        e(M).depth > 0 && ve(q);
      });
    }
    var Y = v(O, 2);
    {
      var Q = (ve) => {
        var ce = qw();
        let _e;
        N((Be) => _e = Vt(ce, "", _e, Be), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
          })
        ]), b(ve, ce);
      }, J = (ve) => {
        var ce = Ww();
        let _e;
        var Be = f(ce);
        N(
          (ne, be, ue) => {
            _e = Vt(ce, "", _e, ne), L(Be, `${be ?? ""} files directly inside · ${ue ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
            }),
            () => ft(e(M).here.paths),
            () => ta(e(M).here.bytes)
          ]
        ), b(ve, ce);
      };
      G(Y, (ve) => {
        e(M).expanded && e(M).failed ? ve(Q) : e(M).expanded && e(M).here && e(M).here.paths > 0 && ve(J, 1);
      });
    }
    var fe = v(Y, 2);
    {
      var ke = (ve) => {
        var ce = Yw();
        let _e;
        N((Be) => _e = Vt(ce, "", _e, Be), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, x) * 11 + 24}px`
          })
        ]), b(ve, ce);
      };
      G(fe, (ve) => {
        e(M).truncated && ve(ke);
      });
    }
    N(
      (ve, ce, _e) => {
        D = Ue(O, 1, "row svelte-pucy57", null, D, {
          picked: s() === e(M).key,
          gone: e(M).excluded
        }), z = Vt(T, "", z, ve), L(te, ce), L(Z, _e);
      },
      [
        () => ({ width: `${Math.min(e(M).depth, x) * 11}px` }),
        () => ft(e(M).paths),
        () => ta(e(M).bytes)
      ]
    ), b(k, R);
  }), b(n, w), jt();
}
qt(["click"]);
var Xw = /* @__PURE__ */ S('<button title="Back to its default">↺</button>'), Vw = /* @__PURE__ */ S('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Jw = /* @__PURE__ */ S('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Zw = /* @__PURE__ */ S('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Qw = /* @__PURE__ */ S('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), $w = /* @__PURE__ */ S('<li><code class="svelte-1hh0fwb"> </code> </li>'), ey = /* @__PURE__ */ S(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), ty = /* @__PURE__ */ S('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function ny(n, t) {
  Dt(t, !0);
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
        ["headerSide", "Sides", 0, (I) => Math.floor(I / 2), 1],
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
  let i = /* @__PURE__ */ V(Yt(Vv())), u = /* @__PURE__ */ V(!0), c = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(Yt(xi())), _ = /* @__PURE__ */ V(Yt(window.innerWidth));
  const h = (I) => e(d) === "light" ? I.light : I.dark, m = (I) => I in ts ? ts : hr, x = (I) => `rgba(${I.r}, ${I.g}, ${I.b}, ${I.a})`, w = /* @__PURE__ */ W(() => JSON.stringify(e(i), null, 2));
  _n(() => {
    const I = localStorage.getItem(a);
    if (I)
      try {
        g(i, yl(JSON.parse(I)), !0);
        return;
      } catch {
      }
    yi();
  });
  function p(I) {
    g(i, yl({ ...e(i), ...I }), !0), localStorage.setItem(a, JSON.stringify(e(i))), g(c, !1);
  }
  function k(I) {
    g(i, yl(I), !0), localStorage.setItem(a, JSON.stringify(e(i))), g(c, !1);
  }
  function M(I) {
    p({ [I]: m(I)[I] });
  }
  function R() {
    g(d, ki(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(e(w)), g(c, !0);
  }
  var D = ty();
  let T;
  var z = f(D), F = v(f(z), 4), j = f(F), E = v(z, 2);
  {
    var C = (I) => {
      var K = ey();
      {
        const Ve = (Ke, Ce = $t, Qe = $t, Ee = $t) => {
          var Je = Xw();
          let ot;
          N(() => {
            ot = Ue(Je, 1, "undo svelte-1hh0fwb", null, ot, { idle: !Qe() }), ge(Je, "aria-label", `Reset ${Ce() ?? ""}`);
          }), X("click", Je, function(...yt) {
            Ee()?.apply(this, yt);
          }), b(Ke, Je);
        };
        var H = v(f(K), 2);
        St(H, 17, () => r, Da, (Ke, Ce) => {
          var Qe = Jw(), Ee = f(Qe), Je = f(Ee), ot = v(Ee, 2), yt = f(ot), Ie = v(ot, 2);
          St(Ie, 17, () => e(Ce).rows, Da, (Ze, pe) => {
            var ye = /* @__PURE__ */ W(() => cs(e(pe), 5));
            let Te = () => e(ye)[0], je = () => e(ye)[1], at = () => e(ye)[2], pt = () => e(ye)[3], Rt = () => e(ye)[4];
            const ie = /* @__PURE__ */ W(() => e(i)[Te()] !== m(Te())[Te()]), ae = /* @__PURE__ */ W(() => typeof pt() == "function" ? pt()(e(_)) : pt());
            var Ae = Vw();
            let De;
            var ct = f(Ae), xt = f(ct), qe = v(ct, 2), Le = v(qe, 2), ut = v(Le, 2);
            Ve(ut, je, () => e(ie), () => () => M(Te())), N(() => {
              De = Ue(Ae, 1, "row svelte-1hh0fwb", null, De, { moved: e(ie) }), L(xt, je()), ge(qe, "min", at()), ge(qe, "max", e(ae)), ge(qe, "step", Rt()), ge(qe, "aria-label", je()), vr(qe, e(i)[Te()]), ge(Le, "min", at()), ge(Le, "max", e(ae)), ge(Le, "step", Rt()), ge(Le, "aria-label", `${je() ?? ""} value`), vr(Le, e(i)[Te()]);
            }), X("input", qe, (mt) => p({ [Te()]: Number(mt.currentTarget.value) })), X("input", Le, (mt) => p({ [Te()]: Number(mt.currentTarget.value) })), b(Ze, Ae);
          }), N(() => {
            L(Je, e(Ce).title), L(yt, e(Ce).note);
          }), b(Ke, Qe);
        });
        var te = v(H, 2), le = f(te), Z = v(te, 2), ee = f(Z), de = v(Z, 2);
        St(de, 17, () => Xv, Da, (Ke, Ce) => {
          const Qe = /* @__PURE__ */ W(() => h(e(Ce))), Ee = /* @__PURE__ */ W(() => e(i)[e(Qe)]), Je = /* @__PURE__ */ W(() => e(Ce).base[e(Qe)]);
          var ot = Qw(), yt = f(ot), Ie = f(yt), Ze = v(Ie), pe = f(Ze), ye = v(yt, 2), Te = f(ye), je = v(ye, 2);
          St(je, 17, () => o, Da, (ie, ae) => {
            var Ae = /* @__PURE__ */ W(() => cs(e(ae), 3));
            let De = () => e(Ae)[0], ct = () => e(Ae)[1], xt = () => e(Ae)[2];
            const qe = /* @__PURE__ */ W(() => e(Ee)[De()] !== e(Je)[De()]);
            var Le = Zw();
            let ut;
            var mt = f(Le), Mt = f(mt), vt = v(mt, 2), $ = v(vt, 2), xe = v($, 2);
            Ve(xe, ct, () => e(qe), () => () => p({
              [e(Qe)]: { ...e(Ee), [De()]: e(Je)[De()] }
            })), N(() => {
              ut = Ue(Le, 1, "row svelte-1hh0fwb", null, ut, { moved: e(qe) }), L(Mt, ct()), ge(vt, "max", xt()), ge(vt, "step", xt() === 1 ? 0.01 : 1), ge(vt, "aria-label", `${e(d) ?? ""} ${s[e(Ce).dark].title ?? ""} ${ct() ?? ""}`), vr(vt, e(Ee)[De()]), ge($, "max", xt()), ge($, "step", xt() === 1 ? 0.01 : 1), ge($, "aria-label", `${e(d) ?? ""} ${s[e(Ce).dark].title ?? ""} ${ct() ?? ""} value`), vr($, e(Ee)[De()]);
            }), X("input", vt, (He) => p({
              [e(Qe)]: {
                ...e(Ee),
                [De()]: Number(He.currentTarget.value)
              }
            })), X("input", $, (He) => p({
              [e(Qe)]: {
                ...e(Ee),
                [De()]: Number(He.currentTarget.value)
              }
            })), b(ie, Le);
          });
          var at = v(je, 2);
          let pt;
          var Rt = f(at);
          N(
            (ie, ae) => {
              L(Ie, `${s[e(Ce).dark].title ?? ""} `), L(pe, e(d)), L(Te, s[e(Ce).dark].note), pt = Vt(at, "", pt, ie), L(Rt, ae);
            },
            [
              () => ({ background: x(e(Ee)) }),
              () => x(e(Ee))
            ]
          ), b(Ke, ot);
        });
        var q = v(de, 2), Y = v(f(q), 4);
        let $e;
        var Q = f(Y), J = f(Q), fe = v(Q, 2);
        Ve(fe, () => "Blur at the edge", () => e(i).blurEdge !== ts.blurEdge, () => () => M("blurEdge"));
        var ke = v(q, 2), ve = v(f(ke), 4);
        St(ve, 21, () => l, Da, (Ke, Ce) => {
          var Qe = /* @__PURE__ */ W(() => cs(e(Ce), 2));
          let Ee = () => e(Qe)[0], Je = () => e(Qe)[1];
          var ot = $w(), yt = f(ot), Ie = f(yt), Ze = v(yt);
          N(() => {
            L(Ie, Ee()), L(Ze, ` — ${Je() ?? ""}`);
          }), b(Ke, ot);
        });
        var ce = v(ke, 2), _e = v(f(ce), 4), Be = f(_e), ne = v(Be, 2), be = v(ne, 2), ue = f(be), me = v(_e, 2);
        N(() => {
          L(le, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), L(ee, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), $e = Ue(Y, 1, "row toggle svelte-1hh0fwb", null, $e, { moved: e(i).blurEdge !== ts.blurEdge }), Fv(J, e(i).blurEdge), L(ue, e(c) ? "Copied" : "Copy"), vr(me, e(w));
        }), X("click", Z, R), X("change", J, (Ke) => p({ blurEdge: Ke.currentTarget.checked })), X("click", Be, () => k(hr)), X("click", ne, () => k(ts)), X("click", be, O);
      }
      b(I, K);
    };
    G(E, (I) => {
      e(u) && I(C);
    });
  }
  N(() => {
    T = Ue(D, 1, "tuner svelte-1hh0fwb", null, T, { folded: !e(u) }), ge(F, "title", e(u) ? "Fold away" : "Open"), L(j, e(u) ? "–" : "+");
  }), ud("innerWidth", (I) => g(_, I, !0)), X("click", F, () => g(u, !e(u))), b(n, D), jt();
}
qt(["click", "input", "change"]);
function Il(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function ay(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function ry(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var sy = /* @__PURE__ */ S('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), oy = /* @__PURE__ */ S('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), ly = /* @__PURE__ */ S('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), iy = /* @__PURE__ */ S('<button><span class="n svelte-1n46o8q"> </span> </button>'), cy = /* @__PURE__ */ S("<h2> </h2>"), uy = /* @__PURE__ */ S('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), dy = /* @__PURE__ */ S('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), fy = /* @__PURE__ */ S('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), vy = /* @__PURE__ */ S('<div class="tablehead svelte-1n46o8q"><!></div>'), hy = /* @__PURE__ */ S('<div class="muted pad svelte-1n46o8q">Loading…</div>'), gy = /* @__PURE__ */ S("<!> <!> <!>", 1), py = /* @__PURE__ */ S('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), my = /* @__PURE__ */ S('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), _y = /* @__PURE__ */ S(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), by = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), wy = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), yy = /* @__PURE__ */ S('<div class="empty svelte-1n46o8q"><!></div>'), xy = /* @__PURE__ */ S('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), ky = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Sy = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), My = /* @__PURE__ */ S('<button class="svelte-1n46o8q">Add photos</button>'), Ey = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), Ty = /* @__PURE__ */ S('<div class="nothing svelte-1n46o8q"><!></div>'), Ay = /* @__PURE__ */ S('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Ry(n, t) {
  Dt(t, !0);
  const a = location.pathname === "/tune", r = new Lp("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ W(() => r.current ? u0 : wm);
  let o = /* @__PURE__ */ V("grid"), l = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(
    null
    // screen 6's drill-down
  ), u = /* @__PURE__ */ V(Yt([])), c = /* @__PURE__ */ V(null), d = /* @__PURE__ */ V(null), _ = /* @__PURE__ */ V(Yt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ V(null), m = /* @__PURE__ */ V(null), x = /* @__PURE__ */ V(null), w = /* @__PURE__ */ V(null), p = /* @__PURE__ */ V(null), k = /* @__PURE__ */ V(!1), M = /* @__PURE__ */ V(!1), R = /* @__PURE__ */ V(!1), O = /* @__PURE__ */ V(!1), D = /* @__PURE__ */ V(Yt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ V(null), z = /* @__PURE__ */ V(null), F = /* @__PURE__ */ V(null), j = /* @__PURE__ */ V(0);
  function E() {
    const P = new URLSearchParams(location.search).get("person");
    return !P || !/^[1-9][0-9]*$/.test(P) ? {} : (history.replaceState(null, "", location.pathname), { person: [P] });
  }
  let C = /* @__PURE__ */ V(null), I = /* @__PURE__ */ V(Yt(E())), K = /* @__PURE__ */ V("newest");
  const H = /* @__PURE__ */ W(() => e(K) === "newest" || e(K) === "oldest");
  let te = /* @__PURE__ */ V(Yt(
    n1()
    // how much each style counts in Best photos, remembered too
  ));
  const le = /* @__PURE__ */ W(() => e(C)?.mix?.sorts.includes(e(K)) ? e(C).mix.groups : null);
  let Z = /* @__PURE__ */ V(Yt(
    ag()
    // "above" their days, "beside" them, or "off"
  )), ee = /* @__PURE__ */ V(Yt(ww())), de = /* @__PURE__ */ V(Yt(
    W1()
    // how large the photographs are drawn, remembered too
  )), q = /* @__PURE__ */ V(null), Y = /* @__PURE__ */ V(null), Q = /* @__PURE__ */ V(null), J = /* @__PURE__ */ V(null), fe = /* @__PURE__ */ V(Yt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ke = /* @__PURE__ */ W(() => e(Q) ? e(J) : e(Y)), ve = /* @__PURE__ */ W(() => e(Q) ? e(fe) : e(D)), ce = /* @__PURE__ */ W(() => e(o) === "grid" && !e(Q) && e(D).total === null ? e(z) : null);
  let _e = /* @__PURE__ */ V(null), Be = /* @__PURE__ */ V(!1), ne = /* @__PURE__ */ V(Yt([])), be = /* @__PURE__ */ V(null), ue = null;
  const me = /* @__PURE__ */ W(() => mc[e(l)]), Ve = /* @__PURE__ */ W(() => e(me).table !== !1), $e = /* @__PURE__ */ W(() => e(Ve) || e(me).tree === !0), Ke = /* @__PURE__ */ W(() => e(me).sheet !== !1 && (e(d) !== null || !e($e))), Ce = /* @__PURE__ */ W(() => ({
    sort: e(K),
    ...e(le) && { mix: yc(wc(e(te), e(le))) },
    ...Object.fromEntries(Object.entries(e(I)).filter(([, P]) => P.length > 0))
  })), Qe = /* @__PURE__ */ W(() => ({ ...e(Ce), ...Nl(e(ee)) })), Ee = /* @__PURE__ */ W(() => e(I).kind?.length ? { kind: e(I).kind } : {}), Je = /* @__PURE__ */ W(() => ({ sort: "oldest", day: e(Q)?.day, ...e(Ee) })), ot = /* @__PURE__ */ W(() => ({ ...e(Je), ...Nl(e(ee)) })), yt = /* @__PURE__ */ W(() => e(ee).on ? "deck" : "plain"), Ie = /* @__PURE__ */ W(() => e(ne).map((P) => P.key)), Ze = /* @__PURE__ */ W(() => Q_(e(ne))), pe = /* @__PURE__ */ W(() => Ud(e(ee)));
  zt(() => {
    e(pe), pn(() => {
      g(ne, [], !0), e(
        F
        // it would bring back stacks that are gone
      )?.undo && g(F, null);
    });
  }), zt(() => {
    e(Qe), pn(() => {
      g(be, null);
    });
  });
  const ye = (P) => e(o) === "grid" ? `grid:${JSON.stringify(P)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Te = /* @__PURE__ */ W(() => ye(e(Ce))), je = /* @__PURE__ */ W(() => ye(e(Qe))), at = /* @__PURE__ */ W(() => e(me).rule === !1 || e(_).size === 0 ? [] : e(u).filter((P) => e(_).has(P.key)).map((P) => e(me).toRule(P, e(i))).filter((P) => P && Ed(e(m)?.rules ?? [], P) !== "exclude")), pt = /* @__PURE__ */ W(() => (e(m)?.rules ?? []).filter((P) => P.decision === "exclude" && P.term?.column === "dir_under").map((P) => String(P.term.value).replace(/[\\/]+$/, "").toLowerCase())), Rt = Eh();
  function ie(P, he = null) {
    const { text: Re, again: dt, soon: Lt } = M0(P, gn);
    if (gn && he && dt && e(o) === "grid" && !e(Q) && e(D).total === null) {
      const an = String(P).includes("/api/") ? "Your photos did not load" : Re;
      g(
        z,
        {
          text: an,
          soon: Lt,
          retries: new Set(e(z)?.retries).add(he)
        },
        !0
      );
      return;
    }
    const cn = new Set(e(T)?.retries);
    he && dt && cn.add(he), g(T, { text: Re, retries: cn }, !0);
  }
  function ae() {
    const { retries: P } = e(T);
    g(T, null);
    for (const he of P) he();
  }
  function Ae() {
    for (const P of e(z).retries) P();
  }
  zt(() => {
    if (!e(ce)?.soon) return;
    const P = setInterval(() => document.hidden || Ae(), 2e4);
    return () => clearInterval(P);
  });
  async function De(P, he = null) {
    try {
      return e(T)?.retries.size || g(T, null), await P();
    } catch (Re) {
      return ie(Re, he), null;
    }
  }
  function ct(P, { undo: he = null } = {}) {
    g(F, { text: P, undo: he }, !0);
  }
  const xt = () => e(ke)?.refresh();
  async function qe(P) {
    const he = await P;
    return e(T)?.retries.has(xt) && g(T, null), he;
  }
  function Le({ error: P, ...he }) {
    return P && ie(P, xt), he;
  }
  const ut = md(
    () => {
      g(M, !0), De(async () => {
        const P = e(d), he = P?.at === "end" || P?.at === void 0 ? void 0 : 0, { stale: Re, value: dt } = await Rt(() => Ut.counts(P, he));
        Re || (g(m, dt, !0), g(x, P, !0));
      }).finally(() => {
        g(M, !1);
      });
    },
    220
  );
  async function mt() {
    g(w, "loading");
    const P = await De(() => Ut.files());
    g(w, P, !0), g(k, !1), g(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Mt(P = !1) {
    if (e(o) !== "triage" || !e(Ve)) {
      g(u, [], !0);
      return;
    }
    g(O, !0);
    const he = e(me).name === "source_folder" && e(i) ? { root: e(i) } : {};
    P && (he.live = "1");
    const Re = await De(() => Ut.screen(e(me).name, he));
    g(u, Re?.rows ?? [], !0), g(O, !1);
  }
  let vt = !1;
  zt(() => {
    e(l), e(o), pn(() => {
      g(c, null), g(d, null), g(i, null), _t(), e(o) === "triage" && (Mt(), ut.now(), vt || (vt = !0, mt()));
    });
  }), zt(() => {
    e(i), pn(() => {
      e(o) === "triage" && (_t(), Mt());
    });
  });
  async function $() {
    await De(
      async () => {
        g(C, await Ut.facets(), !0);
      },
      $
    );
  }
  _n($), zt(() => {
    if (!e(C)) return;
    const P = e(C).stacking?.levels ?? [];
    pn(() => {
      const he = yw(e(ee), P);
      he !== e(ee) && g(ee, cu(he), !0);
    });
  });
  function xe(P, he) {
    g(I, { ...e(I), [P]: he }, !0);
  }
  function He(P) {
    if (e(me).sheet !== !1) {
      if (e(me).drill && !e(i)) {
        g(c, P.key, !0), g(
          d,
          {
            ...e(me).toRule(P, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), g(i, P.key, !0), ut();
        return;
      }
      g(c, P.key, !0), g(
        d,
        {
          ...e(me).toRule(P, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ut();
    }
  }
  function et(P, he, Re) {
    const dt = new Set(e(_)), Lt = !dt.has(P.key), cn = Re && e(h) !== null ? e(u).findIndex((ln) => ln.key === e(h)) : -1, [an, rn] = cn < 0 ? [he, he] : cn < he ? [cn, he] : [he, cn];
    for (let ln = an; ln <= rn; ln++)
      Lt ? dt.add(e(u)[ln].key) : dt.delete(e(u)[ln].key);
    g(_, dt, !0), g(h, P.key, !0);
  }
  function _t() {
    g(_, /* @__PURE__ */ new Set(), !0), g(h, null);
  }
  function bt(P) {
    g(d, P, !0), g(
      c,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function lt(P = !1) {
    g(d, null), g(c, null), P && g(i, null), ut.now();
  }
  async function Tt() {
    g(
      k,
      !0
      // the distinct-content number now says so on its face
    ), gi(j), await Mt(), ut.now();
  }
  async function Ne() {
    if (!e(d)) return;
    g(R, !0);
    const P = e(d).at === "end" ? void 0 : 0, he = await De(() => Ut.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      },
      P
    ));
    g(R, !1), he && (g(d, null), g(c, null), await Tt());
  }
  async function gt() {
    const P = e(at);
    if (!P.length) {
      _t();
      return;
    }
    g(R, !0);
    for (const he of P)
      if (!await De(() => Ut.addRule({
        column: he.column,
        op: he.op,
        value: he.value,
        decision: "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      }))) break;
    g(R, !1), _t(), g(d, null), g(c, null), await Tt();
  }
  async function Nt(P) {
    if (!P || zi(e(pt), P)) return;
    g(R, !0);
    const he = await De(() => Ut.addRule({
      column: "dir_under",
      op: "=",
      value: P,
      decision: "exclude",
      note: `screen ${e(me).id} ${e(me).title}`
    }));
    g(R, !1), he && await Tt();
  }
  const Pt = (P) => Nt(Md(P.p ?? "")), kt = (P) => Nt(P.key);
  async function Se(P) {
    g(R, !0), await De(() => Ut.deleteRule(P.id)), g(R, !1), await Tt();
  }
  async function Oe(P, he) {
    g(R, !0), await De(() => Ut.moveRule(P.id, he)), g(R, !1), await Tt();
  }
  async function Ge() {
    await De(async () => {
      g(C, await Ut.facets(), !0);
    });
  }
  async function Pe(P, he) {
    const Re = await De(() => Ut.override(P.s, he));
    return Re ? (g(k, !0), ut(), Re.decision) : P.o ?? null;
  }
  let rt = /* @__PURE__ */ V(null);
  const it = 15e3;
  let tt = !1;
  const wt = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Bt = gn && y0() && (wt || navigator.serviceWorker.controller) ? x0({
    onState: (P) => g(rt, P, !0),
    onSaid: ht,
    views: Ft
  }) : null;
  function Ft() {
    const P = Nl(e(ee)), he = (Re) => ({
      sort: Re,
      ...e(C)?.mix?.sorts.includes(Re) && { mix: yc(wc(e(te), e(C).mix.groups)) }
    });
    return [
      () => Zl("/api/facets"),
      ...[
        { ...he("newest"), ...P },
        { ...he("oldest"), ...P },
        { ...he("best"), ...P },
        ...e(ee).on ? [he("newest")] : []
      ].map((Re) => (dt) => Zl("/api/photos", Sn(Re, dt)))
    ];
  }
  function ht({ signedOut: P, released: he, changed: Re }) {
    P ? location.replace("/login") : he && performance.now() < it && !e(q) && !e(_e) && !e(Be) && !e(Q) && !window.scrollY ? location.reload() : Re && (tt = !0, At());
  }
  async function At() {
    !tt || e(q) || (tt = !1, e(Q) && e(Y)?.refresh(), e(ke)?.refresh(), g(C, await Ut.facets().catch(() => null) ?? e(C), !0));
  }
  zt(() => {
    e(q) || pn(At);
  });
  let Ht = !1;
  zt(() => {
    Ht || !Bt || !e(C) || e(D).total === null || (Ht = !0, Bt.start(wt).catch(() => {
    }));
  });
  async function Wt() {
    const P = !!Bt?.halt();
    await De(() => Ut.signOut(P)) === null && Bt?.resume();
  }
  const Sn = (P, he) => ({ limit: he ? 1e3 : 200, ...P, ...he || {} });
  async function bn(P) {
    if (e(o) !== "grid") return Ut.page(e(d), P);
    const he = e(je), Re = await qe(Ut.photos(Sn(e(Qe), P)));
    return e(ne).length && he === e(je) && g(ne, J_(e(ne), Re.photos.map(xs)), !0), Re;
  }
  const Zn = (P) => P.m ?? [{ id: P.id, s: P.s, w: P.w, h: P.h }];
  function Dn(P, he, Re, dt = !1) {
    if (e(o) === "grid") {
      if (e(Be) && !e(Q)) {
        if (dt && e(be) !== null) {
          const Lt = e(Y)?.itemsBetween(e(be), Re) ?? [];
          g(ne, Pl(e(ne), Lt.map(xs), !Zt(P)), !0);
        } else
          g(ne, Fc(e(ne), xs(P)), !0);
        g(be, Re, !0);
        return;
      }
      Jt(P, he, Re);
      return;
    }
    De(() => Ut.revealOrigin(P.id));
  }
  function Jt(P, he, Re) {
    g(
      q,
      {
        name: P.k ?? null,
        frames: Zn(P),
        cover: P.id,
        origin: he && vw(he),
        prints: he ? hw(he) : /* @__PURE__ */ new Map(),
        at: Re,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Zt = (P) => e(ne).some((he) => he.key === tl(P));
  function Mn(P, he) {
    ue = {
      from: e(ne),
      adding: P === null || !Zt(P)
    }, he !== null && g(be, he, !0);
  }
  function qa(P) {
    g(ne, Pl(ue.from, P.map(xs), ue.adding), !0);
  }
  function un() {
    ue = null;
  }
  function en() {
    g(ne, [], !0), g(be, null);
  }
  function tn() {
    const P = e(ne);
    en(), !(P.length < 2) && ct("Selection cleared", {
      undo: () => {
        g(Be, !0), g(ne, P, !0);
      }
    });
  }
  function na(P, he) {
    g(Be, !0), g(ne, Fc(e(ne), xs(P)), !0), g(be, he, !0);
  }
  async function aa(P, he = !1) {
    const Re = e(je), { from: dt, items: Lt } = await e(Y)?.dayAround(P) ?? { from: P, items: [] };
    !Lt.length || Re !== e(je) || (g(Be, !0), g(ne, Pl(e(ne), Lt.map(xs), he || !Lt.every(Zt)), !0), g(be, dt, !0));
  }
  function wn(P, he) {
    e(Be) ? aa(he) : P && Et({ day: P }, he);
  }
  const ca = /* @__PURE__ */ W(() => e(q) !== null && Il(e(q).at, -1, e(ve).count, e(ve).exhausted) !== null), nr = /* @__PURE__ */ W(() => e(q) !== null && Il(e(q).at, 1, e(ve).count, e(ve).exhausted) !== null), Gn = 120;
  let Fe = !1, ma = 0;
  async function Dr(P, he = !1) {
    const Re = performance.now();
    if (!e(q) || Fe || he && Re - ma < Gn) return;
    const dt = Il(e(q).at, P, e(ve).count, e(ve).exhausted);
    if (dt !== null) {
      ma = Re, Fe = !0;
      try {
        const Lt = await e(ke)?.walkTo(dt);
        if (!Lt || !e(q)) return;
        Jt(Lt.item, Lt.tile, dt), e(q).still = !0;
      } finally {
        Fe = !1;
      }
    }
  }
  zt(() => {
    const P = e(q)?.at;
    if (P === void 0 || gn && !e(q).still) return;
    const he = setTimeout(
      () => {
        for (const Re of [P + 1, P - 1]) {
          const dt = Re >= 0 && Re < e(ve).count ? e(ke)?.tileAt(Re)?.item : null;
          dt && !(gn && dt.m) && (new Image().src = Vo(dt.s));
        }
      },
      200
    );
    return () => clearTimeout(he);
  });
  async function jr() {
    const P = e(q)?.at ?? null;
    g(q, null), await Lr(), P !== null && e(ke)?.focusTile(P);
  }
  function xr(P) {
    De(() => Ut.revealPhoto(P.id));
  }
  let ua = /* @__PURE__ */ V(!1);
  const Fr = (P) => kr(() => Ut.fixStack(P));
  async function kr(P) {
    if (e(ua)) return !1;
    g(ua, !0);
    try {
      return await De(async () => (await P(), !0)) ? (e(
        Q
        // hidden, so it waits until it is shown
      ) && e(Y)?.refresh(), await e(ke)?.refresh(), !0) : !1;
    } finally {
      g(ua, !1);
    }
  }
  async function ar(P, he) {
    const { frames: Re, cover: dt, taken: Lt } = e(q), cn = P === "cover" ? q0(Re, he) : P === "remove" ? W0(he) : Y0(Re, Lt);
    if (!await Fr(cn)) return;
    ct(P === "reset" && Re.length === 1 ? "Put back in its stack" : Br[P]);
    const an = P === "remove" ? Re.filter((ln) => ln.id !== he.id) : Re, rn = P === "cover" ? he : an.find((ln) => ln.id === dt) ?? an[0];
    await ms(rn) && (e(q).taken = P === "remove" ? [...Lt, he.s] : P === "reset" ? [] : Lt);
  }
  async function ms(P) {
    if (!e(q)) return !1;
    const he = P ? await e(ke)?.indexOf(P.id) ?? -1 : -1;
    if (!e(q)) return !1;
    if (he < 0)
      return g(q, null), !1;
    const { item: Re, tile: dt } = e(ke).tileAt(he);
    return Jt(Re, dt, he), e(q).still = !0, !0;
  }
  const Br = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Hr = "out", rr = /* @__PURE__ */ W(() => e(I).kind?.includes(Hr) ?? !1);
  async function qr(P, he) {
    if (!await kr(() => Ut.takeOut(P, he))) return !1;
    ct(`${ft(P.length)} ${P.length === 1 ? "photo" : "photos"} ${he ? "taken out" : "put back"}`, { undo: () => qr(P, !he) }), await $();
    const Re = e(C)?.dimensions.find((dt) => dt.name === "kind")?.options ?? [];
    return e(rr) && !Re.some((dt) => dt.value === Hr) && xe("kind", []), !0;
  }
  async function Ks() {
    await qr(e(ne).flatMap((P) => P.shas), !e(rr)) && en();
  }
  async function Wr(P) {
    const { frames: he, cover: Re } = e(q);
    if (!await qr([P.s], !e(rr))) return;
    const dt = he.filter((Lt) => Lt.id !== P.id);
    await ms(dt.find((Lt) => Lt.id === Re) ?? dt[0]);
  }
  let Wa = /* @__PURE__ */ V([]), ka = !1;
  const Yr = /* @__PURE__ */ W(() => ay(e(ne).length ? e(Wa) : [], e(I)));
  zt(() => {
    e(ne), (!gn || ls) && pn(da);
  });
  async function da() {
    if (ka) return;
    ka = !0;
    let P = null;
    try {
      for (; P !== e(ne); )
        P = e(ne), g(Wa, P.length ? (await Ut.whoIn(P.flatMap((he) => he.shas))).people : []);
    } catch {
      g(Wa, []);
    } finally {
      ka = !1;
    }
  }
  async function Sr({ id: P, name: he }) {
    const Re = e(ne).flatMap((an) => an.shas);
    let dt;
    if (!await kr(async () => dt = await Ut.notIn(P, Re))) return;
    en(), ct(`${he} taken off ${ft(dt.photos)} ${dt.photos === 1 ? "photo" : "photos"}`, { undo: () => Ur(P, he, Re, dt) }), await $();
    const Lt = e(C)?.dimensions.find((an) => an.name === "person")?.options ?? [], cn = ry(e(I), Lt.map((an) => an.value));
    cn && xe("person", cn);
  }
  async function Ur(P, he, Re, dt) {
    await kr(() => Ut.undoNotIn(dt.undo)) && (ct(`${he} put back`), await De(async () => {
      let Lt = !1;
      for (; ; ) {
        const { people: cn, matching: an } = await Ut.whoIn(Re);
        if (!an || cn.find((rn) => rn.id === P)?.photos >= dt.photos) break;
        Lt = !0, await new Promise((rn) => setTimeout(rn, 1e3));
      }
      Lt && await e(ke)?.refresh();
    }), await $());
  }
  async function Kr() {
    const [P] = e(ne)[0].ids, { photos: he } = e(Ze);
    if (!await Fr(H0(e(ne)))) return;
    en(), ct(`Stacked ${ft(he)} photos`);
    const Re = await e(Y)?.indexOf(P) ?? -1;
    Re >= 0 && e(Y).flash(Re);
  }
  function nn(P, he, Re, dt, Lt) {
    g(_e, { item: P, tile: he, at: Re, x: dt, y: Lt }, !0);
  }
  function La() {
    const P = e(_e)?.at ?? null;
    g(_e, null), P !== null && e(ke)?.focusTile(P);
  }
  function Qn({ item: P, tile: he, at: Re }) {
    return [
      {
        label: P.m?.length > 1 ? "Open stack" : "Open",
        run: () => Jt(P, he, Re)
      },
      ...e(Q) ? [] : [
        {
          label: "Same day",
          run: () => Et({ photo: P.id }, Re)
        }
      ],
      ...gn ? [] : [{ label: "Show in folder", run: () => xr(P) }],
      ...e(Q) ? [] : [
        {
          label: Zt(P) ? "Deselect" : "Select",
          run: () => na(P, Re)
        }
      ],
      ...e(Be) && !e(Q) && e(H) && e(Z) !== "off" ? [{ label: "Select whole day", run: () => aa(Re, !0) }] : []
    ];
  }
  const Ya = (P) => Ut.day({ photo: P, ...e(Ee) }).catch(() => null), re = (P) => location.pathname + (P ? `?day=${P}` : "");
  async function ze(P, he) {
    const Re = await De(() => Ut.day({ ...P, ...e(Ee) }), he);
    return Re && !Re.day && ct("That photo has no date, so it is not in any day"), Re?.day ? Re : null;
  }
  let We = null;
  async function Et(P, he) {
    const Re = await ze(P, () => Et(P, he));
    if (!Re || e(Q)) return;
    const dt = P.photo ?? null;
    g(q, null), We = he, e(
      Y
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: dt, entered: !0 }, "", re(Re.day)), g(Q, { ...Re, photo: dt }, !0);
  }
  async function It(P) {
    const he = await ze({ day: P }, () => It(P));
    !he || !e(Q) || (history.replaceState({ ...history.state, photo: null }, "", re(he.day)), g(Q, { ...he, photo: null }, !0));
  }
  function Xt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", re(null)), dn();
  }
  async function dn() {
    g(q, null), g(_e, null), e(Q) && (g(Q, null), await Lr(), We !== null && e(Y)?.flash(We), We = null);
  }
  async function jn() {
    const P = new URLSearchParams(location.search).get("day"), he = P ? await ze({ day: P }, jn) : null;
    if (!he) {
      dn();
      return;
    }
    g(q, null), g(_e, null), g(Q, { ...he, photo: history.state?.photo ?? null }, !0);
  }
  _n(jn), zt(() => {
    const P = e(Q)?.photo, he = e(J);
    !P || !he || pn(async () => {
      const Re = await he.indexOf(P);
      Re < 0 || e(Q)?.photo !== P || (await he.walkTo(Re), he.flash(Re));
    });
  });
  const sr = (P) => qe(Ut.photos({ limit: 500, ...e(ot), ...P || {} }));
  async function Gr() {
    const { photos: P } = e(Ze);
    try {
      await navigator.clipboard.writeText(eb(
        {
          stacking: e(ee),
          sort: e(K),
          filters: e(I)
        },
        e(ne)
      )), ct(`Copied the ${P === 1 ? "id" : "ids"} of ${ft(P)} ${P === 1 ? "photo" : "photos"}`);
    } catch {
      g(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function fa(P) {
    P.key !== "Escape" || e(o) !== "grid" || e(q) || e(_e) || document.querySelector(".popover") || (e(Q) ? Xt() : e(ne).length ? tn() : g(Be, !1));
  }
  zt(() => {
    document.title = e(Q) ? `${pr(e(Q).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var vn = Ay();
  Ot("popstate", mn, jn), Ot("keydown", mn, fa, !0);
  var kn = Xe(vn);
  {
    var Fn = (P) => {
      var he = ly(), Re = f(he);
      {
        var dt = (an) => {
          var rn = sy();
          b(an, rn);
        }, Lt = (an) => {
          var rn = oy(), ln = Xe(rn), $n = f(ln), hn = v(ln, 2);
          N(() => L($n, e(ce).text)), X("click", hn, Ae), b(an, rn);
        };
        G(Re, (an) => {
          e(ce).soon ? an(dt) : an(Lt, -1);
        });
      }
      var cn = v(Re, 2);
      X("click", cn, Wt), b(P, he);
    }, or = (P) => {
      var he = ea(), Re = Xe(he);
      {
        let dt = /* @__PURE__ */ W(() => e(H) ? e(Z) : null), Lt = /* @__PURE__ */ W(() => !gn && e(ee).on && e(ne).length > 1 ? Kr : null), cn = /* @__PURE__ */ W(() => ls ? Ks : null), an = /* @__PURE__ */ W(() => gn ? Wt : null), rn = /* @__PURE__ */ W(() => ls ? () => location.assign("/people") : null);
        Tv(Re, () => e(s), (ln, $n) => {
          $n(ln, {
            get facets() {
              return e(C);
            },
            get filters() {
              return e(I);
            },
            get sort() {
              return e(K);
            },
            get dates() {
              return e(dt);
            },
            get stacking() {
              return e(ee);
            },
            get total() {
              return e(ve).total;
            },
            get tiles() {
              return e(ve).tiles;
            },
            get stacked() {
              return e(ve).stacked;
            },
            get loading() {
              return e(ve).loading;
            },
            get day() {
              return e(Q);
            },
            onday: It,
            onleaveday: Xt,
            get selecting() {
              return e(Be);
            },
            get selectedTally() {
              return e(Ze);
            },
            onfilter: xe,
            onsort: (hn) => g(K, hn, !0),
            get mixes() {
              return e(le);
            },
            get mix() {
              return e(te);
            },
            onmix: (hn) => g(te, a1(hn), !0),
            ondates: (hn) => g(Z, rg(hn), !0),
            onstack: (hn) => g(ee, cu(hn), !0),
            get size() {
              return e(de);
            },
            onzoom: (hn) => g(de, Y1(hn), !0),
            onclear: () => g(I, {}, !0),
            onselecting: (hn) => {
              g(Be, hn, !0), hn || tn();
            },
            oncopy: Gr,
            get onstackthese() {
              return e(Lt);
            },
            get ontakeout() {
              return e(cn);
            },
            get seeingOut() {
              return e(rr);
            },
            get who() {
              return e(Yr);
            },
            onnot: Sr,
            get fixing() {
              return e(ua);
            },
            ondeselect: tn,
            ontriage: () => g(o, "triage"),
            get onsignout() {
              return e(an);
            },
            get onpeople() {
              return e(rn);
            },
            get keeping() {
              return e(rt);
            },
            onkeep: (hn) => Bt.keep(hn),
            onlookkeep: () => Bt.look()
          });
        });
      }
      b(P, he);
    };
    G(kn, (P) => {
      e(ce) ? P(Fn) : e(o) === "grid" && P(or, 1);
    });
  }
  var Xr = v(kn, 2);
  {
    var Gs = (P) => {
      ny(P, {});
    };
    G(Xr, (P) => {
      a && P(Gs);
    });
  }
  var Mr = v(Xr, 2);
  let Sa;
  var y = f(Mr);
  {
    var A = (P) => {
      var he = py(), Re = f(he), dt = v(Re, 4);
      St(dt, 21, () => mc, Da, (En, Hn, Ka) => {
        var yn = iy();
        let va;
        var Na = f(yn), lr = f(Na), qn = v(Na, 1, !0);
        N(() => {
          va = Ue(yn, 1, "nav svelte-1n46o8q", null, va, { on: Ka === e(l) }), ge(yn, "aria-current", Ka === e(l) ? "page" : void 0), L(lr, e(Hn).id), L(qn, e(Hn).title);
        }), X("click", yn, () => g(l, Ka, !0)), b(En, yn);
      });
      var Lt = v(dt, 2);
      {
        var cn = (En) => {
          var Hn = cy(), Ka = f(Hn);
          N(() => L(Ka, e(me).picker)), b(En, Hn);
        };
        G(Lt, (En) => {
          e(me).picker && En(cn);
        });
      }
      var an = v(Lt, 2);
      {
        var rn = (En) => {
          var Hn = gy(), Ka = Xe(Hn);
          {
            var yn = (qn) => {
              var ra = vy(), sa = f(ra);
              {
                var Ia = (Xa) => {
                  var Va = uy(), oa = Xe(Va), Ja = /* @__PURE__ */ W(() => lt.bind(null, !0)), Js = v(oa, 2), Zs = f(Js);
                  N(() => L(Zs, `in ${e(i) ?? ""}`)), X("click", oa, function(...Qs) {
                    e(Ja)?.apply(this, Qs);
                  }), b(Xa, Va);
                }, Ga = (Xa) => {
                  var Va = fy(), oa = Xe(Va), Ja = f(oa), Js = v(oa, 2);
                  {
                    var Zs = (Qs) => {
                      var Qd = dy();
                      b(Qs, Qd);
                    };
                    G(Js, (Qs) => {
                      e(u)[0]?.scope === "whole inventory" && Qs(Zs);
                    });
                  }
                  N(() => L(Ja, e(me).relive)), X("click", oa, () => Mt(!0)), b(Xa, Va);
                };
                G(sa, (Xa) => {
                  e(me).drill && e(i) ? Xa(Ia) : Xa(Ga, -1);
                });
              }
              b(qn, ra);
            };
            G(Ka, (qn) => {
              (e(me).drill && e(i) || e(me).relive) && qn(yn);
            });
          }
          var va = v(Ka, 2);
          {
            var Na = (qn) => {
              var ra = hy();
              b(qn, ra);
            };
            G(va, (qn) => {
              e(O) && qn(Na);
            });
          }
          var lr = v(va, 2);
          {
            let qn = /* @__PURE__ */ W(() => e(m)?.rules ?? []);
            zw(lr, {
              get rows() {
                return e(u);
              },
              get screen() {
                return e(me);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(_);
              },
              get rules() {
                return e(qn);
              },
              get picked() {
                return e(c);
              },
              onpick: He,
              oncheck: et
            });
          }
          b(En, Hn);
        };
        G(an, (En) => {
          e(Ve) && En(rn);
        });
      }
      var ln = v(an, 2);
      {
        var $n = (En) => {
          Gw(En, {
            get root() {
              return Bs;
            },
            get version() {
              return e(j);
            },
            get excludedDirs() {
              return e(pt);
            },
            get picked() {
              return e(c);
            },
            get busy() {
              return e(R);
            },
            onload: (Hn) => De(() => Ut.tree(Hn)),
            onpick: He,
            onexclude: kt
          });
        };
        G(ln, (En) => {
          e(me).tree && En($n);
        });
      }
      var hn = v(ln, 2);
      {
        let En = /* @__PURE__ */ W(() => e(m)?.rules ?? []), Hn = /* @__PURE__ */ W(() => e(m)?.unmatched ?? null);
        V_(hn, {
          get rules() {
            return e(En);
          },
          get unmatched() {
            return e(Hn);
          },
          get busy() {
            return e(R);
          },
          ondelete: Se,
          onmove: Oe
        });
      }
      var Ua = v(hn, 2);
      B_(Ua, { oncomplete: Ge }), X("click", Re, () => g(o, "grid")), b(P, he);
    };
    G(y, (P) => {
      e(o) === "triage" && P(A);
    });
  }
  var B = v(y, 2), U = f(B);
  {
    var oe = (P) => {
      var he = xy(), Re = Xe(he), dt = f(Re), Lt = v(Re, 2), cn = f(Lt), an = v(Lt, 2);
      Fp(an, {
        get counts() {
          return e(m);
        },
        get files() {
          return e(w);
        },
        get filesAt() {
          return e(p);
        },
        get stale() {
          return e(k);
        },
        get busy() {
          return e(M);
        },
        onfiles: mt
      });
      var rn = v(an, 2);
      {
        var ln = (yn) => {
          R_(yn, {});
        };
        G(rn, (yn) => {
          e(me).name === "dimensions" && yn(ln);
        });
      }
      var $n = v(rn, 2);
      {
        var hn = (yn) => {
          var va = my(), Na = f(va), lr = f(Na), qn = v(Na, 2), ra = f(qn);
          {
            var sa = (oa) => {
              var Ja = fn("Already excluded.");
              b(oa, Ja);
            }, Ia = (oa) => {
              var Ja = fn();
              N(
                (Js, Zs) => L(Ja, `Saves ${Js ?? ""} exclude ${e(at).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Zs ?? ""}`),
                [
                  () => ft(e(at).length),
                  () => e(at).length < e(_).size ? ` ${ft(e(_).size - e(at).length)} already excluded.` : ""
                ]
              ), b(oa, Ja);
            };
            G(ra, (oa) => {
              e(at).length ? oa(Ia, -1) : oa(sa);
            });
          }
          var Ga = v(qn, 2), Xa = f(Ga), Va = v(Ga, 2);
          N(
            (oa, Ja) => {
              L(lr, `${oa ?? ""} ticked`), Ga.disabled = e(R) || !e(at).length, L(Xa, Ja), Va.disabled = e(R);
            },
            [
              () => ft(e(_).size),
              () => e(R) ? "Saving…" : `Exclude ${ft(e(at).length)}`
            ]
          ), X("click", Ga, gt), X("click", Va, _t), b(yn, va);
        };
        G($n, (yn) => {
          e(_).size && yn(hn);
        });
      }
      var Ua = v($n, 2);
      {
        let yn = /* @__PURE__ */ W(() => e(x) === e(d) ? e(m) : null);
        Y_(Ua, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(me);
          },
          get saving() {
            return e(R);
          },
          get counts() {
            return e(yn);
          },
          get busy() {
            return e(M);
          },
          onedit: bt,
          onconfirm: Ne,
          onclear: lt
        });
      }
      var En = v(Ua, 2);
      {
        var Hn = (yn) => {
          var va = _y(), Na = f(va), lr = f(Na);
          {
            var qn = (sa) => {
              var Ia = fn("No kept files match.");
              b(sa, Ia);
            }, ra = (sa) => {
              var Ia = fn();
              N((Ga) => L(Ia, `${Ga ?? ""} files${e(D).loading ? " · loading…" : ""}`), [() => ft(e(D).total ?? e(D).count)]), b(sa, Ia);
            };
            G(lr, (sa) => {
              e(D).exhausted && !e(D).count ? sa(qn) : sa(ra, -1);
            });
          }
          b(yn, va);
        }, Ka = (yn) => {
          var va = yy(), Na = f(va);
          {
            var lr = (ra) => {
              var sa = by();
              b(ra, sa);
            }, qn = (ra) => {
              var sa = wy(), Ia = Xe(sa), Ga = f(Ia), Xa = v(Ia, 2), Va = f(Xa);
              N(() => {
                L(Ga, `${e(me).prompt ?? ""} on the left`), L(Va, `Its files appear here${e(me).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), b(ra, sa);
            };
            G(Na, (ra) => {
              e(me).sheet === !1 ? ra(lr) : ra(qn, -1);
            });
          }
          b(yn, va);
        };
        G(En, (yn) => {
          e(Ke) ? yn(Hn) : yn(Ka, -1);
        });
      }
      N(() => {
        L(dt, e(me).title), L(cn, e(me).blurb);
      }), b(P, he);
    };
    G(U, (P) => {
      e(o) === "triage" && P(oe);
    });
  }
  var we = v(U, 2);
  {
    var Me = (P) => {
      var he = ea(), Re = Xe(he);
      go(Re, () => e(o), (dt) => {
        {
          let Lt = /* @__PURE__ */ W(() => e(o) === "grid" ? e(pe) : ""), cn = /* @__PURE__ */ W(() => e(o) === "grid" ? null : e(m)?.page_paths ?? null), an = /* @__PURE__ */ W(() => e(o) === "triage"), rn = /* @__PURE__ */ W(() => e(o) === "grid" && e(Be)), ln = /* @__PURE__ */ W(() => e(o) === "grid" ? e(yt) : "plain"), $n = /* @__PURE__ */ W(() => e(o) === "grid" ? e(de) : void 0), hn = /* @__PURE__ */ W(() => !e(Q)), Ua = /* @__PURE__ */ W(() => e(o) === "grid" && e(H) ? e(K) : null), En = /* @__PURE__ */ W(() => e(o) === "grid" ? nn : null);
          Kn(
            lu(dt, {
              get key() {
                return e(Te);
              },
              get grouped() {
                return e(Lt);
              },
              fetchPage: bn,
              get total() {
                return e(cn);
              },
              get triage() {
                return e(an);
              },
              get excludedDirs() {
                return e(pt);
              },
              get selecting() {
                return e(rn);
              },
              get selectedKeys() {
                return e(Ie);
              },
              get look() {
                return e(ln);
              },
              get tall() {
                return e($n);
              },
              get active() {
                return e(hn);
              },
              get dated() {
                return e(Ua);
              },
              get dates() {
                return e(Z);
              },
              onDay: wn,
              get onMenu() {
                return e(En);
              },
              onActivate: Dn,
              onOverride: Pe,
              onExcludeFolder: Pt,
              onSweepStart: Mn,
              onSweepMove: qa,
              onSweepEnd: un,
              onState: (Hn) => g(D, { ...e(D), ...Le(Hn) }, !0)
            }),
            (Hn) => g(Y, Hn, !0),
            () => e(Y)
          );
        }
      }), b(P, he);
    };
    G(we, (P) => {
      (e(Ke) || e(o) === "grid") && P(Me);
    });
  }
  var Ye = v(we, 2);
  {
    var st = (P) => {
      var he = Ty(), Re = f(he);
      {
        var dt = (rn) => {
          var ln = ky(), $n = v(Xe(ln), 2);
          X("click", $n, Xt), b(rn, ln);
        }, Lt = (rn) => {
          var ln = Sy(), $n = v(Xe(ln), 2);
          X("click", $n, () => g(I, {}, !0)), b(rn, ln);
        }, cn = /* @__PURE__ */ W(() => Object.values(e(I)).some((rn) => rn.length)), an = (rn) => {
          var ln = Ey(), $n = v(Xe(ln), 2);
          {
            var hn = (Ua) => {
              var En = My();
              X("click", En, () => location.assign("/add")), b(Ua, En);
            };
            G($n, (Ua) => {
              gn || Ua(hn);
            });
          }
          b(rn, ln);
        };
        G(Re, (rn) => {
          e(Q) ? rn(dt) : e(cn) ? rn(Lt, 1) : rn(an, -1);
        });
      }
      b(P, he);
    };
    G(Ye, (P) => {
      e(o) === "grid" && e(ve).total === 0 && !e(ve).loading && P(st);
    });
  }
  var nt = v(Ye, 2);
  {
    var Ct = (P) => {
      {
        let he = /* @__PURE__ */ W(() => JSON.stringify(e(Je)));
        Kn(
          lu(P, {
            get key() {
              return e(he);
            },
            get grouped() {
              return e(pe);
            },
            fetchPage: sr,
            get look() {
              return e(yt);
            },
            get tall() {
              return e(de);
            },
            onMenu: nn,
            onActivate: Dn,
            onState: (Re) => g(fe, { ...e(fe), ...Le(Re) }, !0)
          }),
          (Re) => g(J, Re, !0),
          () => e(J)
        );
      }
    };
    G(nt, (P) => {
      e(Q) && P(Ct);
    });
  }
  var sn = v(Mr, 2);
  {
    var _a = (P) => {
      {
        let he = /* @__PURE__ */ W(() => gn ? null : e(q).name), Re = /* @__PURE__ */ W(() => e(Q) ? null : (cn) => Et({ photo: cn }, e(q).at)), dt = /* @__PURE__ */ W(() => gn ? null : xr), Lt = /* @__PURE__ */ W(() => ls ? Wr : null);
        S_(P, {
          get frames() {
            return e(q).frames;
          },
          get cover() {
            return e(q).cover;
          },
          get origin() {
            return e(q).origin;
          },
          get prints() {
            return e(q).prints;
          },
          get name() {
            return e(he);
          },
          get still() {
            return e(q).still;
          },
          get fixing() {
            return e(ua);
          },
          onfix: ar,
          caption: Ya,
          get onsameday() {
            return e(Re);
          },
          get back() {
            return e(ca);
          },
          get forward() {
            return e(nr);
          },
          onstep: Dr,
          get onreveal() {
            return e(dt);
          },
          get ontakeout() {
            return e(Lt);
          },
          get seeingOut() {
            return e(rr);
          },
          onclose: jr
        });
      }
    };
    G(sn, (P) => {
      e(q) && P(_a);
    });
  }
  var ba = v(sn, 2);
  {
    var on = (P) => {
      {
        let he = /* @__PURE__ */ W(() => Qn(e(_e)));
        Ri(P, {
          get x() {
            return e(_e).x;
          },
          get y() {
            return e(_e).y;
          },
          get items() {
            return e(he);
          },
          onclose: La
        });
      }
    };
    G(ba, (P) => {
      e(_e) && P(on);
    });
  }
  var Bn = v(ba, 2);
  let Xs;
  var Vs = f(Bn);
  {
    var Vd = (P) => {
      {
        let he = /* @__PURE__ */ W(() => e(T)?.text), Re = /* @__PURE__ */ W(() => e(T)?.retries.size ? { label: "Try again", run: ae } : null);
        uu(P, {
          error: !0,
          get text() {
            return e(he);
          },
          get action() {
            return e(Re);
          },
          onclose: () => g(T, null)
        });
      }
    };
    G(Vs, (P) => {
      e(T) && P(Vd);
    });
  }
  var Jd = v(Vs, 2);
  {
    var Zd = (P) => {
      var he = ea(), Re = Xe(he);
      go(Re, () => e(F), (dt) => {
        {
          let Lt = /* @__PURE__ */ W(() => e(F)?.text), cn = /* @__PURE__ */ W(() => e(F)?.undo ? { label: "Undo", run: e(F).undo } : null);
          uu(dt, {
            get text() {
              return e(Lt);
            },
            get action() {
              return e(cn);
            },
            onclose: () => g(F, null)
          });
        }
      }), b(P, he);
    };
    G(Jd, (P) => {
      e(F) && P(Zd);
    });
  }
  N(() => {
    Sa = Ue(Mr, 1, "shell", null, Sa, { bare: e(o) === "grid" }), Xs = Ue(Bn, 1, "status", null, Xs, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(q) || e(Be) && !e(Q))
    });
  }), b(n, vn), jt();
}
qt(["click"]);
const Co = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function du(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function Py(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function fu({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function zy(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const Oy = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, vu = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var Cy = /* @__PURE__ */ S('<span class="svelte-g686va"> </span>'), Ly = /* @__PURE__ */ S('<button class="svelte-g686va"> <!></button>'), Ny = /* @__PURE__ */ S('<button class="svelte-g686va">Select</button>'), Iy = /* @__PURE__ */ S('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), Dy = /* @__PURE__ */ S('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), jy = /* @__PURE__ */ S('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), Fy = /* @__PURE__ */ S('<p class="failed svelte-g686va" role="alert"> </p>'), By = /* @__PURE__ */ S('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), Hy = /* @__PURE__ */ S('<span class="told svelte-g686va">Hidden from Claude</span>'), qy = /* @__PURE__ */ S('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), Wy = /* @__PURE__ */ S('<span class="none svelte-g686va"> </span>'), Yy = /* @__PURE__ */ S('<span class="badge svelte-g686va"> </span>'), Uy = /* @__PURE__ */ S("<button><!> <!></button>"), Ky = /* @__PURE__ */ S('<p class="svelte-g686va">Loading…</p>'), Gy = /* @__PURE__ */ S('<p class="svelte-g686va"> </p>'), Xy = /* @__PURE__ */ S('<strong class="svelte-g686va"> </strong>'), Vy = /* @__PURE__ */ S('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), Jy = /* @__PURE__ */ S('<div class="foot svelte-g686va" role="status"><!></div>'), Zy = /* @__PURE__ */ S('<img class="large svelte-g686va" alt=""/>'), Qy = /* @__PURE__ */ S('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function $y(n, t) {
  Dt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ V((() => {
    const pe = new URLSearchParams(location.search).get("list");
    return Co.find((ye) => ye.list === pe) ?? Co[0];
  })()), o = /* @__PURE__ */ V([]), l = /* @__PURE__ */ V(null), i = /* @__PURE__ */ V(null), u = /* @__PURE__ */ V(!1), c = /* @__PURE__ */ V(""), d = null, _ = /* @__PURE__ */ V(null), h = 0, m = /* @__PURE__ */ V(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), x = 0, w = /* @__PURE__ */ V(!1), p = /* @__PURE__ */ V(!1), k = /* @__PURE__ */ V([]), M = /* @__PURE__ */ V(""), R = /* @__PURE__ */ V(
    null
    // `{x, y, s}`
  );
  const O = /* @__PURE__ */ W(() => e(p) || e(s).list === "rules");
  async function D(pe = !1) {
    if (pe && (e(u) || !e(l))) return;
    const ye = pe ? h : ++h;
    g(u, !0), g(c, "");
    try {
      const Te = await Ut.out({ list: e(s).list, ...pe ? e(l) : {} });
      if (ye !== h) return;
      g(o, pe ? [...e(o), ...Te.photos] : Te.photos), g(l, Te.next), Te.counts && g(i, Te.counts);
    } catch (Te) {
      ye === h && g(c, Te.message, !0);
    } finally {
      ye === h && g(u, !1);
    }
  }
  function T(pe) {
    history.replaceState(null, "", pe === Co[0] ? "/out" : `/out?list=${pe.list}`), g(s, pe), g(o, []), g(l, null), d = null, g(k, []), I(), scrollTo(0, 0), D();
  }
  async function z(pe, ye) {
    I();
    const Te = pe.shiftKey ? d : null;
    if (e(O)) {
      g(k, Py(e(k), du(e(o), ye, Te))), d = ye;
      return;
    }
    const je = Te === null ? !e(o)[ye].hidden : e(o)[Te].hidden, at = du(e(o), ye, Te);
    d = ye;
    try {
      const pt = await Ut.hide(at, je);
      g(o, zy(e(o), pt.photos, pt.hidden)), g(i, { ...e(i), marked: pt.marked }), g(c, "");
    } catch (pt) {
      g(c, pt.message, !0);
    }
  }
  async function F(pe) {
    try {
      await navigator.clipboard.writeText(pe.join(`
`)), g(M, pe.length === 1 ? "ID copied" : `${ft(pe.length)} IDs copied`, !0), setTimeout(() => g(M, ""), 2e3);
    } catch (ye) {
      g(c, ye.message, !0);
    }
  }
  function j(pe) {
    g(p, pe, !0), g(k, []), d = null;
  }
  function E() {
    g(w, !1), I();
  }
  function C(pe, ye) {
    if (pe.pointerType !== "mouse" || ye.hidden && !e(w) || !ye.th) return;
    const Te = pe.currentTarget.getBoundingClientRect();
    clearTimeout(x), x = setTimeout(
      () => {
        const je = Te.right + 540 < document.documentElement.clientWidth;
        g(m, {
          src: fu(ye, { large: !0, show: e(w) }),
          x: je ? Te.right + 10 : Math.max(10, Te.left - 530),
          y: Math.max(10, Math.min(Te.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function I() {
    clearTimeout(x), g(m, null);
  }
  _n(() => (document.title = "Triaged out", D(), I)), zt(() => {
    if (e(o), !e(_) || !e(l)) return;
    const pe = new IntersectionObserver(([ye]) => ye.isIntersecting && D(!0), { rootMargin: "1200px" });
    return pe.observe(e(_)), () => pe.disconnect();
  });
  var K = Qy();
  Ot("scroll", mn, I), Ot("blur", mn, E), Ot("visibilitychange", qu, () => document.hidden && E());
  var H = Xe(K);
  Mo(H, { title: "Triaged out" });
  var te = v(H, 2), le = f(te), Z = f(le);
  St(Z, 17, () => Co, (pe) => pe.list, (pe, ye) => {
    var Te = Ly(), je = f(Te), at = v(je);
    {
      var pt = (Rt) => {
        var ie = Cy(), ae = f(ie);
        N((Ae) => L(ae, Ae), [() => ft(e(i)[e(ye).list])]), b(Rt, ie);
      };
      G(at, (Rt) => {
        e(i) && Rt(pt);
      });
    }
    N(() => {
      ge(Te, "aria-pressed", e(ye) === e(s)), L(je, e(ye).title);
    }), X("click", Te, () => T(e(ye))), b(pe, Te);
  });
  var ee = v(Z, 2), de = f(ee);
  {
    var q = (pe) => {
      var ye = Ny();
      N(() => ge(ye, "aria-pressed", e(p))), X("click", ye, () => j(!e(p))), b(pe, ye);
    };
    G(de, (pe) => {
      e(s).list !== "rules" && pe(q);
    });
  }
  var Y = v(de, 2), Q = f(Y), J = v(le, 2), fe = f(J), ke = v(fe);
  {
    var ve = (pe) => {
      var ye = fn();
      N((Te) => L(ye, `Another ${Te ?? ""} have no preview to show.`), [() => ft(e(i).no_preview)]), b(pe, ye);
    };
    G(ke, (pe) => {
      e(s).list === "rules" && e(i)?.no_preview && pe(ve);
    });
  }
  var ce = v(J, 2);
  {
    var _e = (pe) => {
      var ye = Iy();
      b(pe, ye);
    }, Be = (pe) => {
      var ye = Dy();
      b(pe, ye);
    };
    G(ce, (pe) => {
      e(O) ? pe(_e) : e(s).list === "picked" && pe(Be, 1);
    });
  }
  var ne = v(ce, 2);
  {
    var be = (pe) => {
      var ye = jy();
      b(pe, ye);
    };
    G(ne, (pe) => {
      e(w) && pe(be);
    });
  }
  var ue = v(ne, 2);
  {
    var me = (pe) => {
      var ye = Fy(), Te = f(ye);
      N(() => L(Te, `That did not work: ${e(c) ?? ""}`)), b(pe, ye);
    };
    G(ue, (pe) => {
      e(c) && pe(me);
    });
  }
  var Ve = v(ue, 2);
  St(Ve, 23, () => e(o), (pe) => pe.s, (pe, ye, Te) => {
    var je = Uy();
    let at, pt;
    var Rt = f(je);
    {
      var ie = (qe) => {
        var Le = By(), ut = v(f(Le), 2);
        {
          var mt = (Mt) => {
            var vt = fn("Hidden from Claude");
            b(Mt, vt);
          };
          G(ut, (Mt) => {
            e(s).list !== "rules" && Mt(mt);
          });
        }
        b(qe, Le);
      }, ae = (qe) => {
        var Le = qy(), ut = Xe(Le), mt = v(ut, 2);
        {
          var Mt = (vt) => {
            var $ = Hy();
            b(vt, $);
          };
          G(mt, (vt) => {
            e(ye).hidden && e(s).list !== "rules" && vt(Mt);
          });
        }
        N((vt) => ge(ut, "src", vt), [() => fu(e(ye), { show: e(w) })]), b(qe, Le);
      }, Ae = (qe) => {
        var Le = Wy(), ut = f(Le);
        N(() => L(ut, e(ye).name ?? "No preview")), b(qe, Le);
      };
      G(Rt, (qe) => {
        e(ye).hidden && !e(w) ? qe(ie) : e(ye).th ? qe(ae, 1) : qe(Ae, -1);
      });
    }
    var De = v(Rt, 2);
    {
      var ct = (qe) => {
        var Le = Yy(), ut = f(Le);
        N((mt) => L(ut, mt), [() => vu(e(ye))]), b(qe, Le);
      }, xt = /* @__PURE__ */ W(() => vu(e(ye)));
      G(De, (qe) => {
        e(xt) && qe(ct);
      });
    }
    N(
      (qe, Le, ut) => {
        at = Ue(je, 1, "photo svelte-g686va", null, at, qe), ge(je, "aria-pressed", Le), ge(je, "aria-label", `${e(ye).name ?? "Unnamed" ?? ""}${e(ye).hidden ? ", hidden from Claude" : ""}`), ge(je, "title", e(ye).name), pt = Vt(je, "", pt, ut);
      },
      [
        () => ({
          hidden: e(ye).hidden,
          selected: e(k).includes(e(ye).s)
        }),
        () => e(O) ? e(k).includes(e(ye).s) : e(ye).hidden,
        () => ({
          "--shape": Oy(e(ye)),
          "background-image": e(ye).hidden && !e(w) && e(ye).th ? `url(${Pi(e(ye).th)})` : null
        })
      ]
    ), X("click", je, (qe) => z(qe, e(Te))), Ot("pointerenter", je, (qe) => C(qe, e(ye))), Ot("pointerleave", je, I), X("contextmenu", je, (qe) => {
      qe.preventDefault(), I(), g(R, { x: qe.clientX, y: qe.clientY, s: e(ye).s });
    }), b(pe, je);
  });
  var $e = v(Ve, 2);
  {
    var Ke = (pe) => {
      var ye = Ky();
      b(pe, ye);
    }, Ce = (pe) => {
      var ye = Gy(), Te = f(ye);
      N(() => L(Te, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), b(pe, ye);
    };
    G($e, (pe) => {
      e(u) ? pe(Ke) : !e(o).length && !e(c) && pe(Ce, 1);
    });
  }
  var Qe = v($e, 2);
  Kn(Qe, (pe) => g(_, pe), () => e(_));
  var Ee = v(te, 2);
  {
    var Je = (pe) => {
      var ye = ea(), Te = Xe(ye);
      go(Te, () => e(R), (je) => {
        {
          let at = /* @__PURE__ */ W(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((pt) => () => F([pt]))(e(R).s)
            }
          ]);
          Ri(je, {
            get x() {
              return e(R).x;
            },
            get y() {
              return e(R).y;
            },
            get items() {
              return e(at);
            },
            onclose: () => g(R, null)
          });
        }
      }), b(pe, ye);
    };
    G(Ee, (pe) => {
      e(R) && pe(Je);
    });
  }
  var ot = v(Ee, 2);
  {
    var yt = (pe) => {
      var ye = Jy(), Te = f(ye);
      {
        var je = (pt) => {
          var Rt = Xy(), ie = f(Rt);
          N(() => L(ie, e(M))), b(pt, Rt);
        }, at = (pt) => {
          var Rt = Vy(), ie = Xe(Rt), ae = f(ie), Ae = v(ie, 2), De = f(Ae), ct = v(Ae, 2);
          N(
            (xt) => {
              L(ae, `${xt ?? ""} selected`), L(De, `Copy ${e(k).length === 1 ? "ID" : "IDs"}`);
            },
            [() => ft(e(k).length)]
          ), X("click", Ae, () => F(e(k))), X("click", ct, () => g(k, [])), b(pt, Rt);
        };
        G(Te, (pt) => {
          e(M) ? pt(je) : pt(at, -1);
        });
      }
      b(pe, ye);
    };
    G(ot, (pe) => {
      (e(k).length || e(M)) && pe(yt);
    });
  }
  var Ie = v(ot, 2);
  {
    var Ze = (pe) => {
      var ye = Zy();
      let Te;
      N(() => {
        ge(ye, "src", e(m).src), Te = Vt(ye, "", Te, {
          left: `${e(m).x ?? ""}px`,
          top: `${e(m).y ?? ""}px`
        });
      }), b(pe, ye);
    };
    G(Ie, (pe) => {
      e(m) && pe(Ze);
    });
  }
  N(() => {
    ge(Y, "aria-pressed", e(w)), L(Q, e(w) ? "Blur hidden photos" : "Show hidden photos"), L(fe, `${e(s).about ?? ""} `);
  }), X("click", Y, () => e(w) ? E() : g(w, !0)), b(n, K), jt();
}
qt(["click", "contextmenu"]);
var e2 = /* @__PURE__ */ S('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), t2 = /* @__PURE__ */ S('<img class="whole svelte-1v0n1ex" alt=""/>'), n2 = /* @__PURE__ */ S("<div></div> <!>", 1);
function ii(n, t) {
  Dt(t, !0);
  let a = se(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = se(t, "onpress", 3, () => {
  }), s = se(t, "word", 3, "marked"), o = se(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ V(
    null
    // `{s, x, y}`
  ), u = 0;
  function c(p, k) {
    if (p.pointerType !== "mouse") return;
    const M = p.currentTarget.getBoundingClientRect();
    clearTimeout(u), u = setTimeout(
      () => {
        const R = M.right + 340 < document.documentElement.clientWidth;
        g(
          i,
          {
            s: k.s,
            x: R ? M.right + 10 : M.left - 330,
            y: Math.max(10, Math.min(M.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      l
    );
  }
  function d() {
    clearTimeout(u), g(i, null);
  }
  zt(() => () => clearTimeout(u));
  var _ = n2();
  Ot("scroll", mn, d);
  var h = Xe(_);
  let m;
  St(h, 23, () => t.faces, (p) => p.id, (p, k, M) => {
    var R = e2();
    let O;
    var D = f(R);
    N(
      (T, z, F) => {
        ge(R, "aria-pressed", T), ge(R, "aria-label", `Face ${e(M) + 1}${z ?? ""}`), O = Ue(R, 1, "svelte-1v0n1ex", null, O, F), ge(D, "src", `/f/${e(k).id ?? ""}`);
      },
      [
        () => a().has(e(k).id),
        () => a().has(e(k).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(k).id) })
      ]
    ), X("click", R, () => r()(e(k))), Ot("pointerenter", R, (T) => c(T, e(k))), Ot("pointerleave", R, d), b(p, R);
  });
  var x = v(h, 2);
  {
    var w = (p) => {
      var k = t2();
      let M;
      N(
        (R) => {
          ge(k, "src", R), M = Vt(k, "", M, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => Ts(e(i).s)]
      ), b(p, k);
    };
    G(x, (p) => {
      e(i) && p(w);
    });
  }
  N(() => m = Ue(h, 1, "faces svelte-1v0n1ex", null, m, { good: o() })), b(n, _), jt();
}
qt(["click"]);
var a2 = /* @__PURE__ */ S('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), r2 = /* @__PURE__ */ S('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), s2 = /* @__PURE__ */ S('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function hu(n, t) {
  Dt(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ V(""), s = /* @__PURE__ */ V(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ V(Yt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      g(s, null), g(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      g(s, (await Ut.faces({ grp: t.group.grp })).faces, !0);
    } catch (T) {
      t.onfail(T);
    }
  }
  function i(T) {
    T.preventDefault(), Qa(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(Oh(e(r), t.group, e(s) ?? [], e(o)));
  }
  var u = s2(), c = f(u);
  St(c, 20, () => t.group.faces.slice(0, 8), (T) => T, (T, z) => {
    var F = a2();
    N(() => ge(F, "src", `/f/${z ?? ""}`)), b(T, F);
  });
  var d = v(c, 2), _ = f(d), h = v(_, 2), m = v(d, 2), x = f(m), w = f(x), p = v(x, 2), k = f(p), M = v(p, 2), R = f(M), O = v(m, 2);
  {
    var D = (T) => {
      var z = r2(), F = f(z), j = f(F), E = v(F, 2);
      ii(E, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (C) => g(o, Ql(e(o), C.id), !0)
      }), N((C) => L(j, C), [
        () => e(o).size ? `${ft(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), b(T, z);
    };
    G(O, (T) => {
      e(s) && T(D);
    });
  }
  N(
    (T, z) => {
      ge(_, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ge(_, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = T, L(w, `${z ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ge(p, "aria-expanded", e(s) !== null), L(k, e(s) ? "Hide them" : "See them all"), M.disabled = a(), L(R, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !Qa(e(r)),
      () => ft(t.group.photos)
    ]
  ), Ot("submit", d, i), gs(_, () => e(r), (T) => g(r, T)), X("click", p, l), X("click", M, () => t.onanswer({ action: "nobody", grp: t.group.grp })), b(n, u), jt();
}
qt(["click"]);
var o2 = /* @__PURE__ */ S('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), l2 = /* @__PURE__ */ S('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), i2 = /* @__PURE__ */ S('<p class="svelte-16n09hc">Loading…</p>'), c2 = /* @__PURE__ */ S('<p class="svelte-16n09hc"> </p>'), gu = /* @__PURE__ */ S('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), u2 = /* @__PURE__ */ S('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), pu = /* @__PURE__ */ S("<button> </button>"), d2 = /* @__PURE__ */ S('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), f2 = /* @__PURE__ */ S('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), v2 = /* @__PURE__ */ S('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), h2 = /* @__PURE__ */ S('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function g2(n, t) {
  Dt(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ V(Yt(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ V(Yt(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ V(""), u = /* @__PURE__ */ V(""), c = /* @__PURE__ */ V(!1);
  zt(() => {
    t.version;
    const H = t.person.id;
    let te = !0;
    return Ut.faces({ person: H }).then(
      (le) => {
        te && (g(r, le.faces), g(s, le.wrong), g(o, uc(e(o), e(r)), !0), g(l, uc(e(l), e(s)), !0));
      },
      (le) => te && t.onfail(le)
    ), () => te = !1;
  });
  const d = /* @__PURE__ */ W(() => Lh(e(r) ?? [])), _ = (H) => g(o, Ql(e(o), H.id), !0);
  async function h(H) {
    await t.onanswer(H) && (g(o, /* @__PURE__ */ new Set(), !0), g(i, ""));
  }
  async function m(H) {
    H.preventDefault();
    const te = Qa(e(u));
    if (!te || te === t.person.name) return g(c, !1);
    const le = t.people.find((Z) => Z.id !== t.person.id && Z.name.toLowerCase() === te.toLowerCase());
    le && !confirm(`${le.name} is already here. Make ${t.person.name} and ${le.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: te }) && g(c, !1);
  }
  function x() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const w = (H) => t.onanswer({ action: "yes", person: t.person.id, faces: H });
  var p = h2(), k = Xe(p), M = f(k);
  {
    var R = (H) => {
      var te = o2(), le = f(te);
      ll(le, !0);
      var Z = v(le, 2), ee = v(Z, 2);
      N(() => Z.disabled = a()), Ot("submit", te, m), gs(le, () => e(u), (de) => g(u, de)), X("click", ee, () => g(c, !1)), b(H, te);
    }, O = (H) => {
      var te = l2(), le = Xe(te), Z = f(le), ee = v(le, 2), de = f(ee), q = v(ee, 2), Y = v(q, 2);
      N(
        (Q) => {
          L(Z, t.person.name), L(de, `See ${Q ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), Y.disabled = a();
        },
        [() => ft(t.person.photos)]
      ), X("click", ee, () => location.assign(`/?person=${t.person.id}`)), X("click", q, () => (g(u, t.person.name, !0), g(c, !0))), X("click", Y, x), b(H, te);
    };
    G(M, (H) => {
      e(c) ? H(R) : H(O, -1);
    });
  }
  var D = v(k, 2);
  {
    var T = (H) => {
      var te = i2();
      b(H, te);
    }, z = (H) => {
      var te = c2(), le = f(te);
      N(() => L(le, `No faces are ${t.person.name ?? ""}’s any more.`)), b(H, te);
    }, F = (H) => {
      var te = u2(), le = Xe(te), Z = f(le);
      St(Z, 17, () => e(d), (Q) => Q.level, (Q, J) => {
        var fe = gu(), ke = f(fe), ve = v(ke), ce = f(ve);
        N(
          (_e) => {
            L(ke, `${e(J).title ?? ""} `), L(ce, _e);
          },
          [() => ft(e(J).faces.length)]
        ), X("click", fe, () => document.getElementById(e(J).level)?.scrollIntoView({ behavior: "smooth" })), b(Q, fe);
      });
      var ee = v(Z, 2);
      {
        var de = (Q) => {
          var J = gu(), fe = f(J), ke = v(fe), ve = f(ke);
          N(
            (ce) => {
              L(fe, `Not ${t.person.name ?? ""} `), L(ve, ce);
            },
            [() => ft(e(s).length)]
          ), X("click", J, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), b(Q, J);
        };
        G(ee, (Q) => {
          e(s).length && Q(de);
        });
      }
      var q = v(le, 2), Y = f(q);
      N(() => L(Y, `Press the ones that are not ${t.person.name ?? ""}.`)), b(H, te);
    };
    G(D, (H) => {
      e(r) === null ? H(T) : e(d).length ? H(F, -1) : H(z, 1);
    });
  }
  var j = v(D, 2);
  St(j, 17, () => e(d), (H) => H.level, (H, te) => {
    const le = /* @__PURE__ */ W(() => e(te).faces.filter((ve) => !e(o).has(ve.id)).map((ve) => ve.id));
    var Z = d2(), ee = f(Z), de = f(ee), q = f(de), Y = v(de, 2);
    {
      var Q = (ve) => {
        var ce = pu(), _e = f(ce);
        N(() => {
          ce.disabled = a() || !e(le).length, L(_e, e(le).length < e(te).faces.length ? "The unmarked ones are right" : "These are all right");
        }), X("click", ce, () => w(e(le))), b(ve, ce);
      };
      G(Y, (ve) => {
        e(te).level !== "said" && ve(Q);
      });
    }
    var J = v(ee, 2), fe = f(J), ke = v(J, 2);
    ii(ke, {
      get faces() {
        return e(te).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: _
    }), N(() => {
      ge(Z, "id", e(te).level), L(q, e(te).title), L(fe, e(te).about);
    }), b(H, Z);
  });
  var E = v(j, 2);
  {
    var C = (H) => {
      var te = f2(), le = f(te), Z = f(le), ee = f(Z), de = v(Z, 2);
      {
        var q = (fe) => {
          var ke = pu(), ve = f(ke);
          N(
            (ce) => {
              ke.disabled = a(), L(ve, `${ce ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${ft(e(l).size)} are`
            ]
          ), X("click", ke, () => w([...e(l)])), b(fe, ke);
        };
        G(de, (fe) => {
          e(l).size && fe(q);
        });
      }
      var Y = v(le, 2), Q = f(Y), J = v(Y, 2);
      ii(J, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (fe) => g(l, Ql(e(l), fe.id), !0)
      }), N(() => {
        L(ee, `Not ${t.person.name ?? ""}`), L(Q, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), b(H, te);
    };
    G(E, (H) => {
      e(s).length && H(C);
    });
  }
  var I = v(E, 2);
  {
    var K = (H) => {
      var te = v2(), le = f(te), Z = f(le), ee = v(le, 2), de = f(ee), q = v(ee, 2), Y = v(q, 2), Q = v(Y, 2);
      N(
        (J, fe) => {
          L(Z, J), ee.disabled = a(), L(de, `Not ${t.person.name ?? ""}`), Y.disabled = fe;
        },
        [
          () => ft(e(o).size),
          () => a() || !Qa(e(i))
        ]
      ), Ot("submit", te, (J) => {
        J.preventDefault(), Qa(e(i)) && h({
          action: "name",
          name: Qa(e(i)),
          faces: [...e(o)]
        });
      }), X("click", ee, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), gs(q, () => e(i), (J) => g(i, J)), X("click", Q, () => g(o, /* @__PURE__ */ new Set(), !0)), b(H, te);
    };
    G(I, (H) => {
      e(o).size && H(K);
    });
  }
  b(n, p), jt();
}
qt(["click"]);
var p2 = /* @__PURE__ */ S("<option></option>"), m2 = /* @__PURE__ */ S('<p class="failed svelte-1rro77u" role="alert"> </p>'), _2 = /* @__PURE__ */ S('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), b2 = /* @__PURE__ */ S('<p class="svelte-1rro77u">Loading…</p>'), w2 = /* @__PURE__ */ S('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), y2 = /* @__PURE__ */ S('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), x2 = /* @__PURE__ */ S('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), k2 = /* @__PURE__ */ S('<img alt="" draggable="false" class="svelte-1rro77u"/>'), S2 = /* @__PURE__ */ S('<span class="blank svelte-1rro77u"></span>'), M2 = /* @__PURE__ */ S('<span class="unsure svelte-1rro77u"> </span>'), E2 = /* @__PURE__ */ S('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), T2 = /* @__PURE__ */ S('<section class="named svelte-1rro77u" aria-label="Named"></section>'), A2 = /* @__PURE__ */ S('<div class="end svelte-1rro77u"><button> </button></div>'), R2 = /* @__PURE__ */ S('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), P2 = /* @__PURE__ */ S("<button>Show more</button>"), z2 = /* @__PURE__ */ S("<button> </button>"), O2 = /* @__PURE__ */ S('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), C2 = /* @__PURE__ */ S('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function L2(n, t) {
  Dt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ V(null), s = /* @__PURE__ */ V(""), o = /* @__PURE__ */ V(!1), l = /* @__PURE__ */ V(0), i = /* @__PURE__ */ V(Yt(Number(new URLSearchParams(location.search).get("who")) || null)), u = /* @__PURE__ */ V(Yt(cc)), c = /* @__PURE__ */ V(!1), d = /* @__PURE__ */ V(!1);
  const _ = /* @__PURE__ */ W(() => e(r)?.people.find((Z) => Z.id === e(i)) ?? null), h = /* @__PURE__ */ W(() => zh(e(r)?.groups ?? [])), m = /* @__PURE__ */ W(() => e(c) ? [...e(h).likely, ...e(h).others] : e(h).likely), x = (Z) => g(s, Z.message, !0);
  let w = 0;
  async function p() {
    clearTimeout(w);
    try {
      g(r, await Ut.people()), gi(l);
    } catch (Z) {
      x(Z);
    }
    e(r)?.matching && (w = setTimeout(p, 1200));
  }
  async function k(Z) {
    if (e(o)) return !1;
    g(o, !0), g(s, "");
    try {
      const { person: ee } = await Ut.name(Z);
      return await p(), Z.action === "rename" && M(ee, !0), !0;
    } catch (ee) {
      return x(ee), !1;
    } finally {
      g(o, !1);
    }
  }
  function M(Z, ee = !1) {
    const de = Z ? `/people?who=${Z}` : "/people";
    ee ? history.replaceState(null, "", de) : history.pushState(null, "", de), g(i, Z, !0), scrollTo(0, 0);
  }
  _n(() => {
    p();
    const Z = ({ data: ee }) => ee.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", Z), () => {
      clearTimeout(w), navigator.serviceWorker?.removeEventListener("message", Z);
    };
  }), zt(() => {
    document.title = e(_) ? `${e(_).name} · People` : "People";
  });
  var R = C2();
  Ot("popstate", mn, () => g(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var O = Xe(R);
  Mo(O, { title: "People" });
  var D = v(O, 2);
  St(D, 21, () => e(r)?.people ?? [], (Z) => Z.id, (Z, ee) => {
    var de = p2(), q = {};
    N(() => {
      q !== (q = e(ee).name) && (de.value = (de.__value = e(ee).name) ?? "");
    }), b(Z, de);
  });
  var T = v(D, 2), z = f(T);
  {
    var F = (Z) => {
      var ee = m2(), de = f(ee);
      N(() => L(de, `That did not work: ${e(s) ?? ""}`)), b(Z, ee);
    };
    G(z, (Z) => {
      e(s) && Z(F);
    });
  }
  var j = v(z, 2);
  {
    var E = (Z) => {
      var ee = _2();
      b(Z, ee);
    };
    G(j, (Z) => {
      e(r)?.failed && Z(E);
    });
  }
  var C = v(j, 2);
  {
    var I = (Z) => {
      var ee = ea(), de = Xe(ee);
      {
        var q = (Y) => {
          var Q = b2();
          b(Y, Q);
        };
        G(de, (Y) => {
          e(s) || Y(q);
        });
      }
      b(Z, ee);
    }, K = (Z) => {
      var ee = w2();
      b(Z, ee);
    }, H = (Z) => {
      var ee = y2();
      b(Z, ee);
    }, te = (Z) => {
      var ee = x2(), de = Xe(ee), q = v(de, 2);
      go(q, () => e(_).id, (Y) => {
        g2(Y, {
          get person() {
            return e(_);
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
      }), X("click", de, () => M(null)), b(Z, ee);
    }, le = (Z) => {
      var ee = O2(), de = Xe(ee);
      {
        var q = (Ee) => {
          var Je = T2();
          St(Je, 21, () => e(r).people, (ot) => ot.id, (ot, yt) => {
            var Ie = E2(), Ze = f(Ie);
            {
              var pe = (ae) => {
                var Ae = k2();
                N(() => ge(Ae, "src", `/f/${e(yt).face ?? ""}`)), b(ae, Ae);
              }, ye = (ae) => {
                var Ae = S2();
                b(ae, Ae);
              };
              G(Ze, (ae) => {
                e(yt).face ? ae(pe) : ae(ye, -1);
              });
            }
            var Te = v(Ze, 2), je = f(Te), at = v(Te, 2), pt = f(at), Rt = v(at, 2);
            {
              var ie = (ae) => {
                var Ae = M2(), De = f(Ae);
                N((ct) => L(De, `${ct ?? ""} to check`), [() => ft(e(yt).unsure)]), b(ae, Ae);
              };
              G(Rt, (ae) => {
                e(yt).unsure && ae(ie);
              });
            }
            N(
              (ae) => {
                L(je, e(yt).name), L(pt, `${ae ?? ""} ${e(yt).photos === 1 ? "photo" : "photos"}`);
              },
              [() => ft(e(yt).photos)]
            ), X("click", Ie, () => M(e(yt).id)), b(ot, Ie);
          }), b(Ee, Je);
        };
        G(de, (Ee) => {
          e(r).people.length && Ee(q);
        });
      }
      var Y = v(de, 2);
      {
        var Q = (Ee) => {
          var Je = R2(), ot = v(f(Je), 4);
          St(ot, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (Ze) => Ze.grp, (Ze, pe) => {
            hu(Ze, {
              get group() {
                return e(pe);
              },
              get busy() {
                return e(o);
              },
              onanswer: k,
              onfail: x
            });
          });
          var yt = v(ot, 2);
          {
            var Ie = (Ze) => {
              var pe = A2(), ye = f(pe), Te = f(ye);
              N((je) => L(Te, `Show all ${je ?? ""}`), [() => ft(e(h).pets.length)]), X("click", ye, () => g(d, !0)), b(Ze, pe);
            };
            G(yt, (Ze) => {
              e(h).pets.length > a && !e(d) && Ze(Ie);
            });
          }
          b(Ee, Je);
        };
        G(Y, (Ee) => {
          e(h).pets.length && Ee(Q);
        });
      }
      var J = v(Y, 2), fe = f(J), ke = f(fe), ve = v(fe, 2), ce = f(ve);
      {
        var _e = (Ee) => {
          var Je = fn("Finding more photos of the people you named…");
          b(Ee, Je);
        }, Be = (Ee) => {
          var Je = fn();
          N((ot) => L(Je, `${ot ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => ft(e(h).likely.length)]), b(Ee, Je);
        }, ne = (Ee) => {
          var Je = fn("Everybody you seem to know has a name.");
          b(Ee, Je);
        };
        G(ce, (Ee) => {
          e(r).matching ? Ee(_e) : e(h).likely.length ? Ee(Be, 1) : Ee(ne, -1);
        });
      }
      var be = v(ce, 2);
      {
        var ue = (Ee) => {
          var Je = fn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          b(Ee, Je);
        };
        G(be, (Ee) => {
          gn && Ee(ue);
        });
      }
      var me = v(ve, 2);
      St(me, 17, () => e(m).slice(0, e(u)), (Ee) => Ee.grp, (Ee, Je) => {
        hu(Ee, {
          get group() {
            return e(Je);
          },
          get busy() {
            return e(o);
          },
          onanswer: k,
          onfail: x
        });
      });
      var Ve = v(me, 2), $e = f(Ve);
      {
        var Ke = (Ee) => {
          var Je = P2();
          X("click", Je, () => g(u, e(u) + cc)), b(Ee, Je);
        };
        G($e, (Ee) => {
          e(m).length > e(u) && Ee(Ke);
        });
      }
      var Ce = v($e, 2);
      {
        var Qe = (Ee) => {
          var Je = z2(), ot = f(Je);
          N((yt) => L(ot, `Include ${yt ?? ""} who look like strangers`), [() => ft(e(h).others.length)]), X("click", Je, () => g(c, !0)), b(Ee, Je);
        };
        G(Ce, (Ee) => {
          e(h).others.length && !e(c) && Ee(Qe);
        });
      }
      N(() => L(ke, e(r).people.length ? "Who else is here" : "Who is here")), b(Z, ee);
    };
    G(C, (Z) => {
      e(r) === null ? Z(I) : !e(r).ready && gn ? Z(K, 1) : e(r).ready ? e(_) ? Z(te, 3) : Z(le, -1) : Z(H, 2);
    });
  }
  b(n, R), jt();
}
qt(["click"]);
ch();
yi();
const N2 = { "/accounts": Vh, "/add": Pp, "/people": L2, "/out": $y };
wv(N2[location.pathname] ?? Ry, { target: document.getElementById("app") });
