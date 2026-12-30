var rl = Array.isArray, $d = Array.prototype.indexOf, Ho = Array.prototype.includes, sl = Array.from, ef = Object.defineProperty, Pr = Object.getOwnPropertyDescriptor, tf = Object.getOwnPropertyDescriptors, mu = Object.prototype, nf = Array.prototype, ci = Object.getPrototypeOf, Bi = Object.isExtensible;
function ks(n) {
  return typeof n == "function";
}
const Xt = () => {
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
function ls(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Yn = 2, Cs = 4, ol = 8, bu = 1 << 24, Ra = 16, za = 32, _r = 64, Dl = 128, Pa = 512, Nn = 1024, In = 2048, Ba = 4096, sa = 8192, wa = 16384, vs = 32768, jl = 1 << 25, br = 65536, qo = 1 << 17, rf = 1 << 18, Hs = 1 << 19, sf = 1 << 20, Za = 1 << 25, ds = 65536, Wo = 1 << 21, Ts = 1 << 22, zr = 1 << 23, Or = Symbol("$state"), wu = Symbol("legacy props"), of = Symbol(""), yu = Symbol("attributes"), Fl = Symbol("class"), Bl = Symbol("style"), Hl = Symbol("text"), Lo = Symbol("form reset"), _o = new class extends Error {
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
function hf(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function vf() {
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
let Xn = null;
function Ls(n) {
  Xn = n;
}
function It(n, t = !1, a) {
  Xn = {
    p: Xn,
    i: !1,
    c: null,
    e: null,
    s: n,
    x: null,
    r: (
      /** @type {Effect} */
      Wt
    ),
    l: null
  };
}
function Dt(n) {
  var t = (
    /** @type {ComponentContext} */
    Xn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      Gu(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Xn = t.p, n ?? /** @type {T} */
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
function Da(n) {
  if (ss.length === 0 && !io) {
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
  var t = Wt;
  if (t === null)
    return Gt.f |= zr, n;
  if ((t.f & vs) === 0 && (t.f & Cs) === 0)
    throw n;
  Rr(n, t);
}
function Rr(n, t) {
  if (!(t !== null && (t.f & wa) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Dl) !== 0) {
        if ((t.f & vs) === 0)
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
function Tn(n, t) {
  n.f = n.f & Ff | t;
}
function di(n) {
  (n.f & Pa) !== 0 || n.deps === null ? Tn(n, Nn) : Tn(n, Ba);
}
function Pu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Yn) === 0 || (t.f & ds) === 0 || (t.f ^= ds, Pu(
        /** @type {Derived} */
        t.deps
      ));
}
function zu(n, t, a) {
  (n.f & In) !== 0 ? t.add(n) : (n.f & Ba) !== 0 && a.add(n), Pu(n.deps), Tn(n, Nn);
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
    n.autofocus = !0, Da(() => {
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
  var t = Gt, a = Wt;
  Oa(null), er(null);
  try {
    return n();
  } finally {
    Oa(t), er(a);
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
  let t = 0, a = fs(0), r;
  return () => {
    pi() && (e(a), xo(() => (t === 0 && (r = gn(() => n(() => co(a)))), t += 1, () => {
      Da(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, co(a));
      });
    })));
  };
}
var Wf = br | Hs;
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
  #_ = Cu(() => (this.#d = fs(this.#g), () => {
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
        Wt
      );
      l.b = this, l.f |= Dl, r(o);
    }, this.parent = /** @type {Effect} */
    Wt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Ws(() => {
      this.#h();
    }, Wf);
  }
  #m() {
    try {
      this.#o = Ta(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#b(t);
    Da(s), a && (this.#i = Ta(() => {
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
      a = !0, r && bf(), this.#i !== null && cs(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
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
    t && (this.is_pending = !0, this.#a = Ta(() => t(this.#e)), Da(() => {
      var a = this.#s = document.createDocumentFragment(), r = gr();
      a.append(r), this.#o = this.#v(() => Ta(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, cs(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#w(
        /** @type {Batch} */
        qt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Ta(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        _i(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Ta(() => a(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          qt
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
  #v(t) {
    var a = Wt, r = Gt, s = Xn;
    er(this.#r), Oa(this.#r), Ls(this.#r.ctx);
    try {
      return Cr.ensure(), t();
    } catch (o) {
      return Ru(o), null;
    } finally {
      er(a), Oa(r), Ls(s);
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
    this.#c += t, this.#c === 0 && (this.#w(a), this.#a && cs(this.#a, () => {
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
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Da(() => {
      this.#u = !1, this.#d && Ns(this.#d, this.#g);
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
    qt?.is_fork ? (this.#o && qt.skip_effect(this.#o), this.#a && qt.skip_effect(this.#a), this.#i && qt.skip_effect(this.#i), qt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (va(this.#o), this.#o = null), this.#a && (va(this.#a), this.#a = null), this.#i && (va(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), a && (this.#i = this.#v(() => {
        try {
          return Ta(() => {
            var i = (
              /** @type {Effect} */
              Wt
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
    Da(() => {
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
  const s = fo;
  var o = n.filter((m) => !m.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Wt
  ), u = Gf(), c = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((m) => m.promise)) : null;
  function d(m) {
    if ((i.f & wa) === 0) {
      u();
      try {
        r([...l, ...m]);
      } catch (k) {
        Rr(k, i);
      }
      Yo();
    }
  }
  var _ = Lu();
  if (a.length === 0) {
    c.then(() => d([])).finally(_);
    return;
  }
  function v() {
    Promise.all(a.map((m) => /* @__PURE__ */ Xf(m))).then(d).catch((m) => Rr(m, i)).finally(_);
  }
  c ? c.then(() => {
    u(), v(), Yo();
  }) : v();
}
function Gf() {
  var n = (
    /** @type {Effect} */
    Wt
  ), t = Gt, a = Xn, r = (
    /** @type {Batch} */
    qt
  );
  return function(o = !0) {
    er(n), Oa(t), Ls(a), o && (n.f & wa) === 0 && (r?.activate(), r?.apply());
  };
}
function Yo(n = !0) {
  er(null), Oa(null), Ls(null), n && qt?.deactivate();
}
function Lu() {
  var n = (
    /** @type {Effect} */
    Wt
  ), t = n.b, a = (
    /** @type {Batch} */
    qt
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, n), () => {
    t?.update_pending_count(-1, a), a.decrement(r, n);
  };
}
// @__NO_SIDE_EFFECTS__
function fo(n) {
  var t = Yn | In;
  return Wt !== null && (Wt.f |= Hs), {
    ctx: Xn,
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
    parent: Wt,
    ac: null
  };
}
const to = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Xf(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Wt
  );
  r === null && cf();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = fs(
    /** @type {V} */
    Ln
  ), l = !Gt, i = /* @__PURE__ */ new Set();
  return ch(() => {
    var u = (
      /** @type {Effect} */
      Wt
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
      qt
    );
    if (l) {
      if ((u.f & vs) !== 0)
        var _ = Lu();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(u)?.reject(to);
      else
        for (const m of i.values())
          m.reject(to);
      i.add(c), d.async_deriveds.set(u, c);
    }
    const v = (m, k = void 0) => {
      _?.(), i.delete(c), k !== to && (d.activate(), k ? (o.f |= zr, Ns(o, k)) : ((o.f & zr) !== 0 && (o.f ^= zr), Ns(o, m)), d.deactivate());
    };
    c.promise.then(v, (m) => v(null, m || "unknown"));
  }), yo(() => {
    for (const u of i)
      u.reject(to);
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
  const t = /* @__PURE__ */ fo(n);
  return Qu(t), t;
}
// @__NO_SIDE_EFFECTS__
function bo(n) {
  const t = /* @__PURE__ */ fo(n);
  return t.equals = Eu, t;
}
function Vf(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      va(
        /** @type {Effect} */
        t[a]
      );
  }
}
function fi(n) {
  var t, a = Wt, r = n.parent;
  if (!wr && r !== null && n.v !== Ln && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (wa | sa)) !== 0)
    return Cf(), n.v;
  er(r);
  try {
    n.f &= ~ds, Vf(n), t = nd(n);
  } finally {
    er(a);
  }
  return t;
}
function Nu(n) {
  var t = fi(n);
  if (!n.equals(t) && (n.wv = ed(), (!qt?.is_fork || n.deps === null) && (qt !== null ? (qt.capture(n, t, !0), ql?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    Tn(n, Nn);
    return;
  }
  wr || (ja !== null ? (pi() || qt?.is_fork) && ja.set(n, t) : di(n));
}
function Jf(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && tr(() => {
        t.ac.abort(_o), t.ac = null;
      }), t.fn !== null && (t.teardown = Xt), ho(t, 0), mi(t));
}
function Iu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Is(t);
}
let gl = null, ps = null, qt = null, ql = null, ja = null, Wl = null, io = !1, pl = !1, Ss = null, Io = null;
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
    ps === null ? gl = ps = this : (ps.#t = this, this.#n = ps), ps = this;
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
        Tn(s, In), a(s);
      for (s of r.m)
        Tn(s, Ba), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Wi++ > 1e3 && (this.#v(), $f());
    for (const u of this.#c)
      this.#u.delete(u), Tn(u, In), this.schedule(u);
    for (const u of this.#u)
      Tn(u, Ba), this.schedule(u);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = Ss = [], r = [], s = Io = [];
    for (const u of t)
      try {
        this.#y(u, a, r);
      } catch (c) {
        throw Fu(u), this.#_() || this.discard(), c;
      }
    if (qt = null, s.length > 0) {
      var o = Cr.ensure();
      for (const u of s)
        o.schedule(u);
    }
    if (Ss = null, Io = null, this.#_()) {
      this.#h(r), this.#h(a);
      for (const [u, c] of this.#f)
        ju(u, c);
      s.length > 0 && /** @type {unknown} */
      qt.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#h(r), this.#h(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const u of this.#l) u(this);
    this.#l.clear(), ql = this, Yi(r), Yi(a), ql = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      qt
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#v(), this.#s.length > 0)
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
      var o = s.f, l = (o & (za | _r)) !== 0, i = l && (o & Nn) !== 0, u = i || (o & sa) !== 0 || this.#f.has(s);
      if (!u && s.fn !== null) {
        l ? s.f ^= Nn : (o & Cs) !== 0 ? a.push(s) : ko(s) && ((o & Ra) !== 0 && this.#u.add(s), Is(s));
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
      if (s !== null && !((r.f & Yn) !== 0 && (r.f & (In | Ba)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Yn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Ts | Ra) && !this.async_deriveds.has(l) && (this.#u.delete(l), Tn(l, In), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#v(), qt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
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
    t.v !== Ln && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & zr) === 0 && (this.current.set(t, [a, r]), ja?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    qt = this;
  }
  deactivate() {
    qt = null, ja = null;
  }
  flush() {
    try {
      pl = !0, qt = this, this.#m();
    } finally {
      Wi = 0, Wl = null, Ss = null, Io = null, pl = !1, qt = null, ja = null, is.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(to);
    this.#v(), this.#i?.resolve();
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
      for (const [v, [m, k]] of this.current) {
        if (_.current.has(v)) {
          var r = (
            /** @type {[any, boolean]} */
            _.current.get(v)[0]
          );
          if (t && m !== r)
            _.current.set(v, [m, k]);
          else
            continue;
        }
        a.push(v);
      }
      if (t)
        for (const [v, m] of this.async_deriveds) {
          const k = _.async_deriveds.get(v);
          k && m.promise.then(k.resolve).catch(k.reject);
        }
      var s = [..._.current.keys()].filter(
        (v) => !/** @type {[any, boolean]} */
        _.current.get(v)[1]
      );
      if (!(!_.#e || s.length === 0)) {
        var o = s.filter((v) => !this.current.has(v));
        if (o.length === 0)
          t && _.discard();
        else if (a.length > 0) {
          if (t)
            for (const v of this.#p)
              _.unskip_effect(v, (m) => {
                (m.f & (Ra | Ts)) !== 0 ? _.schedule(m) : _.#h([m]);
              });
          _.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var u of a)
            Du(u, o, l, i);
          i = /* @__PURE__ */ new Map();
          var c = [..._.current].filter(([v, m]) => {
            const k = this.current.get(v);
            return k ? k[0] !== m[0] || k[1] !== m[1] : !0;
          }).map(([v]) => v);
          if (c.length > 0)
            for (const v of this.#g)
              (v.f & (wa | sa | qo)) === 0 && hi(v, c, i) && ((v.f & (Ts | Ra)) !== 0 ? (Tn(v, In), _.schedule(v)) : _.#c.add(v));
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
    this.#d || (this.#d = !0, Da(() => {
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
    if (qt === null) {
      const t = qt = new Cr();
      !pl && !io && Da(() => {
        t.#e || t.flush();
      });
    }
    return qt;
  }
  apply() {
    {
      ja = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Wl = t, t.b?.is_pending && (t.f & (Cs | ol | bu)) !== 0 && (t.f & vs) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Ss !== null && a === Wt && (Gt === null || (Gt.f & Yn) === 0))
        return;
      if ((r & (_r | za)) !== 0) {
        if ((r & Nn) === 0)
          return;
        a.f ^= Nn;
      }
    }
    this.#s.push(a);
  }
  #v() {
    if (this.linked) {
      var t = this.#n, a = this.#t;
      t === null ? gl = a : t.#t = a, a === null ? ps = t : a.#n = t, this.linked = !1;
    }
  }
}
function Qf(n) {
  var t = io;
  io = !0;
  try {
    for (var a; ; ) {
      if (jf(), qt === null)
        return (
          /** @type {T} */
          a
        );
      qt.flush();
    }
  } finally {
    io = t;
  }
}
function $f() {
  try {
    vf();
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
      if ((r.f & (wa | sa)) === 0 && ko(r) && (ur = /* @__PURE__ */ new Set(), Is(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Vu(r), ur?.size > 0)) {
        is.clear();
        for (const s of ur) {
          if ((s.f & (wa | sa)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            ur.has(l) && (ur.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const u = o[i];
            (u.f & (wa | sa)) === 0 && Is(u);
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
      (o & Yn) !== 0 ? Du(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (Ts | Ra)) !== 0 && (o & In) === 0 && hi(s, t, r) && (Tn(s, In), vi(
        /** @type {Effect} */
        s
      ));
    }
}
function hi(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Ho.call(t, s))
        return !0;
      if ((s.f & Yn) !== 0 && hi(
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
function vi(n) {
  qt.schedule(n);
}
function ju(n, t) {
  if (!((n.f & za) !== 0 && (n.f & Nn) !== 0)) {
    (n.f & In) !== 0 ? t.d.push(n) : (n.f & Ba) !== 0 && t.m.push(n), Tn(n, Nn);
    for (var a = n.first; a !== null; )
      ju(a, t), a = a.next;
  }
}
function Fu(n) {
  Tn(n, Nn);
  for (var t = n.first; t !== null; )
    Fu(t), t = t.next;
}
let Uo = /* @__PURE__ */ new Set();
const is = /* @__PURE__ */ new Map();
let Bu = !1;
function fs(n, t) {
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
function J(n, t) {
  const a = fs(n);
  return Qu(a), a;
}
// @__NO_SIDE_EFFECTS__
function eh(n, t = !1, a = !0) {
  const r = fs(n);
  return t || (r.equals = Eu), r;
}
function g(n, t, a = !1) {
  Gt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Fa || (Gt.f & qo) !== 0) && Tu() && (Gt.f & (Yn | Ra | Ts | qo)) !== 0 && ($a === null || !$a.has(n)) && _f();
  let r = a ? Ft(t) : t;
  return Ns(n, r, Io);
}
function Ns(n, t, a = null) {
  if (!n.equals(t)) {
    is.set(n, wr ? t : n.v);
    var r = Cr.ensure();
    if (r.capture(n, t), (n.f & Yn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & In) !== 0 && fi(s), ja === null && di(s);
    }
    n.wv = ed(), Hu(n, In, a), Wt !== null && (Wt.f & Nn) !== 0 && (Wt.f & (za | _r)) === 0 && (Ma === null ? fh([n]) : Ma.push(n)), !r.is_fork && Uo.size > 0 && !Bu && th();
  }
  return t;
}
function th() {
  Bu = !1;
  for (const n of Uo) {
    (n.f & Nn) !== 0 && Tn(n, Ba);
    let t;
    try {
      t = ko(n);
    } catch {
      t = !0;
    }
    t && Is(n);
  }
  Uo.clear();
}
function gi(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return g(n, a), r;
}
function co(n) {
  g(n, n.v + 1);
}
function Hu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, u = (i & In) === 0;
      if (u && Tn(l, t), (i & qo) !== 0)
        Uo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Yn) !== 0) {
        var c = (
          /** @type {Derived} */
          l
        );
        ja?.delete(c), (i & ds) === 0 && (i & Pa && (Wt === null || (Wt.f & Wo) === 0) && (l.f |= ds), Hu(c, Ba, a));
      } else if (u) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Ra) !== 0 && ur !== null && ur.add(d), a !== null ? a.push(d) : vi(d);
      }
    }
}
function Ft(n) {
  if (typeof n != "object" || n === null || Or in n)
    return n;
  const t = ci(n);
  if (t !== mu && t !== nf)
    return n;
  var a = /* @__PURE__ */ new Map(), r = rl(n), s = /* @__PURE__ */ J(0), o = us, l = (i) => {
    if (us === o)
      return i();
    var u = Gt, c = us;
    Oa(null), Gi(o);
    var d = i();
    return Oa(u), Gi(c), d;
  };
  return r && a.set("length", /* @__PURE__ */ J(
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
          var _ = /* @__PURE__ */ J(c.value);
          return a.set(u, _), _;
        }) : g(d, c.value, !0), !0;
      },
      deleteProperty(i, u) {
        var c = a.get(u);
        if (c === void 0) {
          if (u in i) {
            const d = l(() => /* @__PURE__ */ J(Ln));
            a.set(u, d), co(s);
          }
        } else
          g(c, Ln), co(s);
        return !0;
      },
      get(i, u, c) {
        if (u === Or)
          return n;
        var d = a.get(u), _ = u in i;
        if (d === void 0 && (!_ || Pr(i, u)?.writable) && (d = l(() => {
          var m = Ft(_ ? i[u] : Ln), k = /* @__PURE__ */ J(m);
          return k;
        }), a.set(u, d)), d !== void 0) {
          var v = e(d);
          return v === Ln ? void 0 : v;
        }
        return Reflect.get(i, u, c);
      },
      getOwnPropertyDescriptor(i, u) {
        var c = Reflect.getOwnPropertyDescriptor(i, u);
        if (c && "value" in c) {
          var d = a.get(u);
          d && (c.value = e(d));
        } else if (c === void 0) {
          var _ = a.get(u), v = _?.v;
          if (_ !== void 0 && v !== Ln)
            return {
              enumerable: !0,
              configurable: !0,
              value: v,
              writable: !0
            };
        }
        return c;
      },
      has(i, u) {
        if (u === Or)
          return !0;
        var c = a.get(u), d = c !== void 0 && c.v !== Ln || Reflect.has(i, u);
        if (c !== void 0 || Wt !== null && (!d || Pr(i, u)?.writable)) {
          c === void 0 && (c = l(() => {
            var v = d ? Ft(i[u]) : Ln, m = /* @__PURE__ */ J(v);
            return m;
          }), a.set(u, c));
          var _ = e(c);
          if (_ === Ln)
            return !1;
        }
        return d;
      },
      set(i, u, c, d) {
        var _ = a.get(u), v = u in i;
        if (r && u === "length")
          for (var m = c; m < /** @type {Source<number>} */
          _.v; m += 1) {
            var k = a.get(m + "");
            k !== void 0 ? g(k, Ln) : m in i && (k = l(() => /* @__PURE__ */ J(Ln)), a.set(m + "", k));
          }
        if (_ === void 0)
          (!v || Pr(i, u)?.writable) && (_ = l(() => /* @__PURE__ */ J(void 0)), g(_, Ft(c)), a.set(u, _));
        else {
          v = _.v !== Ln;
          var w = l(() => Ft(c));
          g(_, w);
        }
        var p = Reflect.getOwnPropertyDescriptor(i, u);
        if (p?.set && p.set.call(d, c), !v) {
          if (r && typeof u == "string") {
            var x = (
              /** @type {Source<number>} */
              a.get("length")
            ), S = Number(u);
            Number.isInteger(S) && S >= x.v && g(x, S + 1);
          }
          co(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var u = Reflect.ownKeys(i).filter((_) => {
          var v = a.get(_);
          return v === void 0 || v.v !== Ln;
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
function nh(n, t) {
  return Object.is(Ui(n), Ui(t));
}
var pn, qu, Wu, Yu, Uu;
function ah() {
  if (pn === void 0) {
    pn = window, qu = document, Wu = /Firefox/.test(navigator.userAgent);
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
function Je(n, t = !1) {
  {
    var a = /* @__PURE__ */ dr(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ wo(a) : a;
  }
}
function h(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ wo(r);
  return r;
}
function rh(n) {
  n.textContent = "";
}
function Ku() {
  return !1;
}
function sh(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function oh(n) {
  Wt === null && (Gt === null && hf(), ff()), wr && df();
}
function lh(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function yr(n, t) {
  var a = Wt;
  a !== null && (a.f & sa) !== 0 && (n |= sa);
  var r = {
    ctx: Xn,
    deps: null,
    nodes: null,
    f: n | In | Pa,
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
  qt?.register_created_effect(r);
  var s = r;
  if ((n & Cs) !== 0)
    Ss !== null ? Ss.push(r) : Cr.ensure().schedule(r);
  else if (t !== null) {
    try {
      Is(r);
    } catch (l) {
      throw va(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Hs) === 0 && (s = s.first, (n & Ra) !== 0 && (n & br) !== 0 && s !== null && (s.f |= br));
  }
  if (s !== null && (s.parent = a, a !== null && lh(s, a), Gt !== null && (Gt.f & Yn) !== 0 && (n & _r) === 0)) {
    var o = (
      /** @type {Derived} */
      Gt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function pi() {
  return Gt !== null && !Fa;
}
function yo(n) {
  const t = yr(ol, null);
  return Tn(t, Nn), t.teardown = n, t;
}
function zt(n) {
  oh();
  var t = (
    /** @type {Effect} */
    Wt.f
  ), a = !Gt && (t & za) !== 0 && Xn !== null && !Xn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Xn
    );
    (r.e ??= []).push(n);
  } else
    return Gu(n);
}
function Gu(n) {
  return yr(Cs | sf, n);
}
function ih(n) {
  Cr.ensure();
  const t = yr(_r | Hs, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? cs(t, () => {
      va(t), r(void 0);
    }) : (va(t), r(void 0));
  });
}
function qs(n) {
  return yr(Cs, n);
}
function ch(n) {
  return yr(Ts | Hs, n);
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
function Ws(n, t = 0) {
  var a = yr(Ra | t, n);
  return a;
}
function Ta(n) {
  return yr(za | Hs, n);
}
function Xu(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = wr, r = Gt;
    Ki(!0), Oa(null);
    try {
      t.call(null);
    } finally {
      Ki(a), Oa(r);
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
    (a.f & _r) !== 0 ? a.parent = null : va(a, t), a = r;
  }
}
function uh(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & za) === 0 && va(t), t = a;
  }
}
function va(n, t = !0) {
  var a = !1;
  (t || (n.f & rf) !== 0) && n.nodes !== null && n.nodes.end !== null && (dh(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= jl, mi(n, t && !a), ho(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Xu(n), n.f ^= jl, n.f |= wa;
  var s = n.parent;
  s !== null && s.first !== null && Vu(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function dh(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ wo(n);
    n.remove(), n = a;
  }
}
function Vu(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function cs(n, t, a = !0) {
  var r = [];
  Ju(n, r, !0);
  var s = () => {
    a && va(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function Ju(n, t, a) {
  if ((n.f & sa) === 0) {
    n.f ^= sa;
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
        (s.f & za) !== 0 && (n.f & Ra) !== 0;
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
  if ((n.f & sa) !== 0) {
    n.f ^= sa, (n.f & Nn) === 0 && (Tn(n, In), Cr.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & br) !== 0 || (a.f & za) !== 0;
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
let Gt = null, Fa = !1;
function Oa(n) {
  Gt = n;
}
let Wt = null;
function er(n) {
  Wt = n;
}
let $a = null;
function Qu(n) {
  Gt !== null && ($a ??= /* @__PURE__ */ new Set()).add(n);
}
let ha = null, ba = 0, Ma = null;
function fh(n) {
  Ma = n;
}
let $u = 1, os = 0, us = os;
function Gi(n) {
  us = n;
}
function ed() {
  return ++$u;
}
function ko(n) {
  var t = n.f;
  if ((t & In) !== 0)
    return !0;
  if (t & Yn && (n.f &= ~ds), (t & Ba) !== 0) {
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
    (t & Pa) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    ja === null && Tn(n, Nn);
  }
  return !1;
}
function td(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !($a !== null && $a.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Yn) !== 0 ? td(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? Tn(o, In) : (o.f & Nn) !== 0 && Tn(o, Ba), vi(
        /** @type {Effect} */
        o
      ));
    }
}
function nd(n) {
  var t = ha, a = ba, r = Ma, s = Gt, o = $a, l = Xn, i = Fa, u = us, c = n.f;
  ha = /** @type {null | Value[]} */
  null, ba = 0, Ma = null, Gt = (c & (za | _r)) === 0 ? n : null, $a = null, Ls(n.ctx), Fa = !1, us = ++os, n.ac !== null && (tr(() => {
    n.ac.abort(_o);
  }), n.ac = null);
  try {
    n.f |= Wo;
    var d = (
      /** @type {Function} */
      n.fn
    ), _ = d();
    n.f |= vs;
    var v = n.deps, m = qt?.is_fork;
    if (ha !== null) {
      var k;
      if (m || ho(n, ba), v !== null && ba > 0)
        for (v.length = ba + ha.length, k = 0; k < ha.length; k++)
          v[ba + k] = ha[k];
      else
        n.deps = v = ha;
      if (pi() && (n.f & Pa) !== 0)
        for (k = ba; k < v.length; k++)
          (v[k].reactions ??= []).push(n);
    } else !m && v !== null && ba < v.length && (ho(n, ba), v.length = ba);
    if (Tu() && Ma !== null && !Fa && v !== null && (n.f & (Yn | Ba | In)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Ma.length; k++)
        td(
          Ma[k],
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
      Ma !== null && (r === null ? r = Ma : r.push(.../** @type {Source[]} */
      Ma));
    }
    return (n.f & zr) !== 0 && (n.f ^= zr), _;
  } catch (w) {
    return Ru(w);
  } finally {
    n.f ^= Wo, ha = t, ba = a, Ma = r, Gt = s, $a = o, Ls(l), Fa = i, us = u;
  }
}
function hh(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = $d.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Yn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ha === null || !Ho.call(ha, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Pa) !== 0 && (o.f ^= Pa, o.f &= ~ds), o.v !== Ln && di(o), o.ac !== null && tr(() => {
      o.ac.abort(_o), o.ac = null, Tn(o, In);
    }), Jf(o), ho(o, 0);
  }
}
function ho(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      hh(n, a[r]);
}
function Is(n) {
  var t = n.f;
  if ((t & wa) === 0) {
    Tn(n, Nn);
    var a = Wt, r = Do;
    Wt = n, Do = (t & (za | _r)) === 0;
    try {
      (t & (Ra | bu)) !== 0 ? uh(n) : mi(n), Xu(n);
      var s = nd(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = $u;
      var o;
    } finally {
      Do = r, Wt = a;
    }
  }
}
async function Lr() {
  await Promise.resolve(), Qf();
}
function e(n) {
  var t = n.f, a = (t & Yn) !== 0;
  if (Gt !== null && !Fa) {
    var r = Wt !== null && (Wt.f & wa) !== 0;
    if (!r && ($a === null || !$a.has(n))) {
      var s = Gt.deps;
      if ((Gt.f & Wo) !== 0)
        n.rv < os && (n.rv = os, ha === null && s !== null && s[ba] === n ? ba++ : ha === null ? ha = [n] : ha.push(n));
      else {
        Gt.deps ??= [], Ho.call(Gt.deps, n) || Gt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Gt] : Ho.call(o, Gt) || o.push(Gt);
      }
    }
  }
  if (wr && is.has(n))
    return is.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (wr) {
      var i = l.v;
      return ((l.f & Nn) === 0 && l.reactions !== null || rd(l)) && (i = fi(l)), is.set(l, i), i;
    }
    var u = (l.f & Pa) === 0 && !Fa && Gt !== null && (Do || (Gt.f & Pa) !== 0), c = (l.f & vs) === 0;
    ko(l) && (u && (l.f |= Pa), Nu(l)), u && !c && (Iu(l), ad(l));
  }
  if (ja?.has(n))
    return ja.get(n);
  if ((n.f & zr) !== 0)
    throw n.v;
  return n.v;
}
function ad(n) {
  if (n.f |= Pa, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Yn) !== 0 && (t.f & Pa) === 0 && (Iu(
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
    if (is.has(t) || (t.f & Yn) !== 0 && rd(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function gn(n) {
  var t = Fa;
  try {
    return Fa = !0, n();
  } finally {
    Fa = t;
  }
}
const vh = ["touchstart", "touchmove"];
function gh(n) {
  return vh.includes(n);
}
const no = Symbol("events"), sd = /* @__PURE__ */ new Set(), Yl = /* @__PURE__ */ new Set();
function od(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Ul.call(t, o), !o.cancelBubble)
      return tr(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Da(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function ph(n, t, a, r = {}) {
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
function Z(n, t, a) {
  (t[no] ??= {})[n] = a;
}
function jt(n) {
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
  var l = 0, i = Xi === n && n[no];
  if (i) {
    var u = s.indexOf(i);
    if (u !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[no] = t;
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
    var d = Gt, _ = Wt;
    Oa(null), er(null);
    try {
      for (var v, m = []; o !== null && o !== t; ) {
        try {
          var k = o[no]?.[r];
          k != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && k.call(o, n);
        } catch (w) {
          v ? m.push(w) : v = w;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (v) {
        for (let w of m)
          queueMicrotask(() => {
            throw w;
          });
        throw v;
      }
    } finally {
      n[no] = t, delete n.currentTarget, Oa(d), er(_);
    }
  }
}
const mh = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function _h(n) {
  return (
    /** @type {string} */
    mh?.createHTML(n) ?? n
  );
}
function ld(n) {
  var t = sh("template");
  return t.innerHTML = _h(n.replaceAll("<!>", "<!---->")), t.content;
}
function Ds(n, t) {
  var a = (
    /** @type {Effect} */
    Wt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(n, t) {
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
      Ds(i, u);
    } else
      Ds(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function bh(n, t, a = "svg") {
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
      Ds(d, _);
    } else
      Ds(c, c);
    return c;
  };
}
// @__NO_SIDE_EFFECTS__
function Vn(n, t) {
  return /* @__PURE__ */ bh(n, t, "svg");
}
function fn(n = "") {
  {
    var t = gr(n + "");
    return Ds(t, t), t;
  }
}
function Zn() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = gr();
  return n.append(t, a), Ds(t, a), n;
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
function wh(n, t) {
  return yh(n, t);
}
const To = /* @__PURE__ */ new Map();
function yh(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  ah();
  var u = void 0, c = ih(() => {
    var d = a ?? t.appendChild(gr());
    Yf(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (m) => {
        It({});
        var k = (
          /** @type {ComponentContext} */
          Xn
        );
        o && (k.c = o), s && (r.$$events = s), Kl = l, u = n(m, r) || {}, Kl = !0, Dt();
      },
      i
    );
    var _ = /* @__PURE__ */ new Set(), v = (m) => {
      for (var k = 0; k < m.length; k++) {
        var w = m[k];
        if (!_.has(w)) {
          _.add(w);
          var p = gh(w);
          for (const R of [t, document]) {
            var x = To.get(R);
            x === void 0 && (x = /* @__PURE__ */ new Map(), To.set(R, x));
            var S = x.get(w);
            S === void 0 ? (R.addEventListener(w, Ul, { passive: p }), x.set(w, 1)) : x.set(w, S + 1);
          }
        }
      }
    };
    return v(sl(sd)), Yl.add(v), () => {
      for (var m of _)
        for (const p of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            To.get(p)
          ), w = (
            /** @type {number} */
            k.get(m)
          );
          --w == 0 ? (p.removeEventListener(m, Ul), k.delete(m), k.size === 0 && To.delete(p)) : k.set(m, w);
        }
      Yl.delete(v), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return xh.set(u, c), u;
}
let xh = /* @__PURE__ */ new WeakMap();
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
        i && (va(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var c = document.createDocumentFragment();
            _i(l, c), c.append(gr()), this.#t.set(o, { effect: l, fragment: c });
          } else
            va(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), cs(l, i, !1)) : i();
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
      a.includes(r) || (va(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, a) {
    var r = (
      /** @type {Batch} */
      qt
    ), s = Ku();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = gr();
        o.append(l), this.#t.set(t, {
          effect: Ta(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Ta(() => a(this.anchor))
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
function X(n, t, a = !1) {
  var r = new il(n), s = a ? br : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Ws(() => {
    var l = !1;
    t((i, u = 0) => {
      l = !0, o(u, i);
    }), l || o(-1, null);
  }, s);
}
const kh = Symbol("NaN");
function vo(n, t, a) {
  var r = new il(n);
  Ws(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    kh), r.ensure(s, a);
  });
}
function Ia(n, t) {
  return t;
}
function Sh(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let _ = t[i];
    cs(
      _,
      () => {
        if (o) {
          if (o.pending.delete(_), o.done.add(_), o.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            Gl(n, sl(o.done)), v.delete(o), v.size === 0 && (n.outrogroups = null);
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
      rh(d), d.append(c), n.items.clear();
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
      va(t[s], a);
  }
}
var Vi;
function xt(n, t, a, r, s, o = null) {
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
  }), v, m = /* @__PURE__ */ new Map(), k = !0;
  function w(R) {
    (S.effect.f & wa) === 0 && (S.pending.delete(R), S.fallback = d, Mh(S, v, l, t, r), d !== null && (v.length === 0 ? (d.f & Za) === 0 ? Ko(d) : (d.f ^= Za, ao(d, null, l)) : cs(d, () => {
      d = null;
    })));
  }
  function p(R) {
    S.pending.delete(R);
  }
  var x = Ws(() => {
    v = /** @type {V[]} */
    e(_);
    for (var R = v.length, O = /* @__PURE__ */ new Set(), D = (
      /** @type {Batch} */
      qt
    ), T = Ku(), z = 0; z < R; z += 1) {
      var F = v[z], j = r(F, z), E = k ? null : i.get(j);
      E ? (E.v && Ns(E.v, F), E.i && Ns(E.i, z), T && D.unskip_effect(E.e)) : (E = Eh(
        i,
        k ? l : Vi ??= gr(),
        F,
        j,
        z,
        s,
        t,
        a
      ), k || (E.e.f |= Za), i.set(j, E)), O.add(j);
    }
    if (R === 0 && o && !d && (k ? d = Ta(() => o(l)) : (d = Ta(() => o(Vi ??= gr())), d.f |= Za)), R > O.size && uf(), !k)
      if (m.set(D, O), T) {
        for (const [C, I] of i)
          O.has(C) || D.skip_effect(I.e);
        D.oncommit(w), D.ondiscard(p);
      } else
        w(D);
    e(_);
  }), S = { effect: x, items: i, pending: m, outrogroups: null, fallback: d };
  k = !1;
}
function Qs(n) {
  for (; n !== null && (n.f & za) === 0; )
    n = n.next;
  return n;
}
function Mh(n, t, a, r, s) {
  var o = (r & xf) !== 0, l = t.length, i = n.items, u = Qs(n.effect.first), c, d = null, _, v = [], m = [], k, w, p, x;
  if (o)
    for (x = 0; x < l; x += 1)
      k = t[x], w = s(k, x), p = /** @type {EachItem} */
      i.get(w).e, (p.f & Za) === 0 && (p.nodes?.a?.measure(), (_ ??= /* @__PURE__ */ new Set()).add(p));
  for (x = 0; x < l; x += 1) {
    if (k = t[x], w = s(k, x), p = /** @type {EachItem} */
    i.get(w).e, n.outrogroups !== null)
      for (const E of n.outrogroups)
        E.pending.delete(p), E.done.delete(p);
    if ((p.f & sa) !== 0 && (Ko(p), o && (p.nodes?.a?.unfix(), (_ ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & Za) !== 0)
      if (p.f ^= Za, p === u)
        ao(p, null, a);
      else {
        var S = d ? d.next : u;
        p === n.effect.last && (n.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Er(n, d, p), Er(n, p, S), ao(p, S, a), d = p, v = [], m = [], u = Qs(d.next);
        continue;
      }
    if (p !== u) {
      if (c !== void 0 && c.has(p)) {
        if (v.length < m.length) {
          var R = m[0], O;
          d = R.prev;
          var D = v[0], T = v[v.length - 1];
          for (O = 0; O < v.length; O += 1)
            ao(v[O], R, a);
          for (O = 0; O < m.length; O += 1)
            c.delete(m[O]);
          Er(n, D.prev, T.next), Er(n, d, D), Er(n, T, R), u = R, d = T, x -= 1, v = [], m = [];
        } else
          c.delete(p), ao(p, u, a), Er(n, p.prev, p.next), Er(n, p, d === null ? n.effect.first : d.next), Er(n, d, p), d = p;
        continue;
      }
      for (v = [], m = []; u !== null && u !== p; )
        (c ??= /* @__PURE__ */ new Set()).add(u), m.push(u), u = Qs(u.next);
      if (u === null)
        continue;
    }
    (p.f & Za) === 0 && v.push(p), d = p, u = Qs(p.next);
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
        (p.f & sa) === 0 && z.push(p);
    for (; u !== null; )
      (u.f & sa) === 0 && u !== n.fallback && z.push(u), u = Qs(u.next);
    var F = z.length;
    if (F > 0) {
      var j = (r & ku) !== 0 && l === 0 ? a : null;
      if (o) {
        for (x = 0; x < F; x += 1)
          z[x].nodes?.a?.measure();
        for (x = 0; x < F; x += 1)
          z[x].nodes?.a?.fix();
      }
      Sh(n, z, j);
    }
  }
  o && Da(() => {
    if (_ !== void 0)
      for (p of _)
        p.nodes?.a?.apply();
  });
}
function Eh(n, t, a, r, s, o, l, i) {
  var u = (l & wf) !== 0 ? (l & kf) === 0 ? /* @__PURE__ */ eh(a, !1, !1) : fs(a) : null, c = (l & yf) !== 0 ? fs(s) : null;
  return {
    v: u,
    i: c,
    e: Ta(() => (o(t, u ?? a, c ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function ao(n, t, a) {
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
  Ws(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, br);
}
function Th(n, t, a) {
  var r = new il(n);
  Ws(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, br);
}
const Ah = () => performance.now(), fr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Ah(),
  tasks: /* @__PURE__ */ new Set()
};
function id() {
  const n = fr.now();
  fr.tasks.forEach((t) => {
    t.c(n) || (fr.tasks.delete(t), t.f());
  }), fr.tasks.size !== 0 && fr.tick(id);
}
function Rh(n) {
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
function Ph(n) {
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
    const l = Ph(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const zh = (n) => n;
function Oh(n, t, a) {
  var r = (
    /** @type {Effect} */
    Wt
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
          var v = (
            /** @type {HTMLElement | SVGElement} */
            n.style
          );
          u = {
            position: v.position,
            width: v.width,
            height: v.height,
            transform: v.transform
          }, v.position = "absolute", v.width = d, v.height = _;
          var m = n.getBoundingClientRect();
          if (o.left !== m.left || o.top !== m.top) {
            var k = `translate(${o.left - m.left}px, ${o.top - m.top}px)`;
            v.transform = v.transform ? `${v.transform} ${k}` : k;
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
function ya(n, t, a, r) {
  var s = (n & Af) !== 0, o = (n & Rf) !== 0, l = s && o, i = (n & Pf) !== 0, u = l ? "both" : s ? "in" : "out", c, d = t.inert, _ = t.style.overflow, v, m;
  function k() {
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
      o || v?.abort(), v = Go(
        t,
        k(),
        m,
        1,
        () => {
          Ao(t, "introstart");
        },
        () => {
          Ao(t, "introend"), v?.abort(), v = c = void 0, t.style.overflow = _;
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
        k(),
        v,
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
      v?.abort(), m?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Wt
  );
  if ((p.nodes.t ??= []).push(w), s && Kl) {
    var x = i;
    if (!x) {
      for (var S = (
        /** @type {Effect | null} */
        p.parent
      ); S && (S.f & br) !== 0; )
        for (; (S = S.parent) && (S.f & Ra) === 0; )
          ;
      x = !S || (S.f & vs) !== 0;
    }
    x && qs(() => {
      gn(() => w.in());
    });
  }
}
function Go(n, t, a, r, s, o) {
  var l = r === 1;
  if (ks(t)) {
    var i, u = !1;
    return Da(() => {
      if (!u) {
        var x = t({ direction: l ? "in" : "out" });
        i = Go(n, x, a, r, s, o);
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
      abort: Xt,
      deactivate: Xt,
      reset: Xt,
      t: () => r
    };
  const { delay: c = 0, css: d, tick: _, easing: v = zh } = t;
  var m = [];
  if (l && a === void 0 && (_ && _(0, 1), d)) {
    var k = Ji(d(0, 1));
    m.push(k, k);
  }
  var w = () => 1 - r, p = n.animate(m, { duration: c, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var x = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - x, R = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), O = [];
    if (R > 0) {
      var D = !1;
      if (d)
        for (var T = Math.ceil(R / 16.666666666666668), z = 0; z <= T; z += 1) {
          var F = x + S * v(z / T), j = Ji(d(F, 1 - F));
          O.push(j), D ||= j.overflow === "hidden";
        }
      D && (n.style.overflow = "hidden"), w = () => {
        var E = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return x + S * v(E / R);
      }, _ && Rh(() => {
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
      p && (p.cancel(), p.effect = null, p.onfinish = Xt);
    },
    deactivate: () => {
      o = Xt;
    },
    reset: () => {
      r === 0 && _?.(1, 0);
    },
    t: () => w()
  };
}
function An(n, t, a) {
  qs(() => {
    var r = gn(() => t(n, a?.()) || {});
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
function Ch() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = cd(n)) && (r && (r += " "), r += t);
  return r;
}
function cl(n) {
  return typeof n == "object" ? Ch(n) : n ?? "";
}
const Zi = [...` 	
\r\f \v\uFEFF`];
function Lh(n, t, a) {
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
function Nh(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += Qi(r)), s && (a += Qi(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ge(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Fl]
  );
  if (l !== a || l === void 0) {
    var i = Lh(a, r, o);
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
function Ut(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[Bl]
  );
  if (s !== t) {
    var o = Nh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Bl] = t;
  } else r && (Array.isArray(r) ? (ml(n, a?.[0], r[0]), ml(n, a?.[1], r[1], "important")) : ml(n, a, r));
  return r;
}
function ro(n, t, a = !1) {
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
    if (nh(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function Ro(n) {
  var t = new MutationObserver(() => {
    "__value" in n && ro(n, n.__value);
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
const Ih = Symbol("is custom element"), Dh = Symbol("is html"), jh = lf ? "progress" : "PROGRESS";
function hr(n, t) {
  var a = bi(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== jh) || (n.value = t ?? "");
}
function Fh(n, t) {
  var a = bi(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ve(n, t, a, r) {
  var s = bi(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[of] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && Bh(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function bi(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[yu] ??= {
      [Ih]: n.nodeName.includes("-"),
      [Dh]: n.namespaceURI === Of
    }
  );
}
var ec = /* @__PURE__ */ new Map();
function Bh(n) {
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
function hs(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Ou(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = _l(n) ? bl(o) : o, a(o), qt !== null && r.add(qt), await Lr(), o !== (o = t())) {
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
  gn(t) == null && n.value && (a(_l(n) ? bl(n.value) : n.value), qt !== null && r.add(qt)), xo(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        qt
      );
      if (r.has(o))
        return;
    }
    _l(n) && s === bl(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function Hh(n, t, a = t) {
  Ou(n, "change", (r) => {
    var s = r ? n.defaultChecked : n.checked;
    a(s);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  gn(t) == null && a(n.checked), xo(() => {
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
var qh = /* @__PURE__ */ new wi({
  box: "border-box"
});
function Nr(n, t, a) {
  var r = qh.observe(n, () => a(n[t]));
  qs(() => (gn(() => a(n[t])), r));
}
function wl(n, t) {
  return n === t || n?.[Or] === t;
}
function Un(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Xn.r
  ), o = (
    /** @type {Effect} */
    Wt
  );
  return qs(() => {
    var l, i;
    return xo(() => {
      l = i, i = [], gn(() => {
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
function Wh(n, t, a = t) {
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
  }), qs(s), yo(() => {
    removeEventListener("scroll", s);
  });
}
function ud(n, t) {
  qf(window, ["resize"], () => tr(() => t(window[n])));
}
const Yh = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (ks(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      ks(s) && (s = s());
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
      if (ks(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = Pr(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Or || t === wu) return !1;
    for (let a of n.props)
      if (ks(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (ks(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function Uh(...n) {
  return new Proxy({ props: n }, Yh);
}
function se(n, t, a, r) {
  var s = !0, o = (a & Ef) !== 0, l = (a & Tf) !== 0, i = (
    /** @type {V} */
    r
  ), u = !0, c = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (c ??= /* @__PURE__ */ fo(
    /** @type {() => V} */
    r
  ), e(c)) : (u && (u = !1, i = l ? gn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let _;
  if (o) {
    var v = Or in n || wu in n;
    _ = Pr(n, t)?.set ?? (v && t in n ? (O) => n[t] = O : void 0);
  }
  var m, k = !1;
  o ? [m, k] = Bf(() => (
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
        return arguments.length > 0 ? ((!D || p || k) && _(D ? w() : O), O) : w();
      })
    );
  }
  var x = !1, S = ((a & Sf) !== 0 ? fo : bo)(() => (x = !1, w()));
  o && e(S);
  var R = (
    /** @type {Effect} */
    Wt
  );
  return (
    /** @type {() => V} */
    (function(O, D) {
      if (arguments.length > 0) {
        const T = D ? e(S) : o ? Ft(O) : O;
        return g(S, T), x = !0, i !== void 0 && (i = T), O;
      }
      return wr && x || (R.f & wa) !== 0 ? S.v : e(S);
    })
  );
}
function mn(n) {
  Xn === null && xu(), zt(() => {
    const t = gn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Kh(n) {
  Xn === null && xu(), mn(() => () => gn(n));
}
const Gh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Gh);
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
}, vr = {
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
}, Xh = [
  { dark: "tint", light: "tintLight", base: ts },
  { dark: "sheet", light: "sheetLight", base: vr },
  { dark: "control", light: "controlLight", base: vr },
  { dark: "ink", light: "inkLight", base: vr },
  { dark: "tally", light: "tallyLight", base: vr },
  { dark: "tallyInk", light: "tallyInkLight", base: vr }
], Vl = /* @__PURE__ */ new Set();
let Aa = { ...vr };
function Vh() {
  return Aa;
}
function yl(n) {
  Aa = Qh(n), yi();
  for (const t of Vl) t(Aa);
  return Aa;
}
function Jh(n) {
  return Vl.add(n), () => Vl.delete(n);
}
function so(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function Zh(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: qn(so(n.r, t.r), 0, 255),
    g: qn(so(n.g, t.g), 0, 255),
    b: qn(so(n.b, t.b), 0, 255),
    a: qn(so(n.a, t.a), 0, 1)
  };
}
function Qh(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(vr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = Zh(t[r], s) : a[r] = so(t[r], s);
  return a;
}
function Sa({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${En(r, 3)})`;
}
function En(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function tc(n, t) {
  const a = 0.4 + qn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - qn(t, 0, 100) / 100) };
}
function nc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? qn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return qn(o ** (0.1 + qn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const $h = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function ev(n, t, a) {
  const r = qn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, u = o - l, c = 8, d = [];
  for (let m = 0; m <= c; m++) {
    const k = m / c * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const _ = [], v = (m, k, w, p) => {
    let x = Math.atan2(m, -k);
    x < 0 && (x += Math.PI * 2);
    let S = Math.atan2(p, w);
    S < 0 && (S += Math.PI * 2);
    const R = En(nc(S, a), 3);
    _.push(`rgba(255, 255, 255, ${R}) ${En(x / (Math.PI * 2) * 100, 2)}%`);
  };
  v(0, -o, 0, 1);
  for (const [m, k, w] of $h)
    for (let p = 0; p <= c; p++) {
      const [x, S] = d[w ? c - p : p];
      v(m * (i + x), k * (u + S), m * x ** (r - 1), -k * S ** (r - 1));
    }
  return _.push(`rgba(255, 255, 255, ${En(nc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${_.join(", ")})`;
}
function yi() {
  const n = Aa, t = document.documentElement.style, a = tc(n.refFresnelRange, n.refFresnelHardness), r = tc(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${En(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${En(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Sa(n.tint)), t.setProperty("--glass-tint-light", Sa(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Sa(n.sheet)), t.setProperty("--glass-tint-sheet-light", Sa(n.sheetLight)), t.setProperty("--glass-ctl-dark", Sa(n.control)), t.setProperty("--glass-ctl-light", Sa(n.controlLight)), t.setProperty("--glass-text-dark", Sa(n.ink)), t.setProperty("--glass-text-light", Sa(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Sa(n.tally)), t.setProperty("--glass-tint-tally-light", Sa(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Sa(n.tallyInk)), t.setProperty("--glass-text-tally-light", Sa(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${En(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${En(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${En(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${En(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${En(n.shadowX)}px ${En(-n.shadowY)}px ${En(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(En(qn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${En(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(En(Math.log2(qn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${En(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${En(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${En(qn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${En(r.width)}px`), t.setProperty("--glass-glare-blur", `${En(r.blur)}px`);
}
function qn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function tv(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, u = Math.max(l, 0), c = Math.max(i, 0), d = o === 2 ? Math.hypot(u, c) : (u ** o + c ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const nv = 0.75;
function av(n, t, a) {
  const r = n / 2, s = t / 2, o = qn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), u = Math.max(1.0001, a.refFactor), c = (v, m) => tv(v - r, m - s, r, s, l, o), d = 256, _ = new Float32Array(d + 1);
  for (let v = 0; v <= d; v++) {
    const m = 1 - v / d, k = Math.asin(qn(m * m, 0, 1)), w = Math.asin(qn(Math.sin(k) / u, 0, 1));
    _[v] = Math.tan(k - w) * i;
  }
  return (v, m) => {
    const k = Math.max(-c(v, m), nv);
    if (k >= i) return null;
    const w = _[Math.round(k / i * d)];
    if (w === 0) return null;
    const p = 0.75, x = c(v + p, m) - c(v - p, m), S = c(v, m + p) - c(v, m - p), R = Math.hypot(x, S);
    if (R === 0) return null;
    const O = -w / R;
    return { dx: x * O, dy: S * O };
  };
}
function rv(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), u = i.createImageData(s, o), c = u.data, d = s * o, _ = new Float32Array(d), v = new Float32Array(d);
  let m = 0;
  for (let w = 0; w < o; w++)
    for (let p = 0; p < s; p++) {
      const x = r((p + 0.5) / a, (w + 0.5) / a);
      if (!x) continue;
      const S = w * s + p;
      _[S] = x.dx, v[S] = x.dy;
      const R = Math.hypot(x.dx, x.dy);
      R > m && (m = R);
    }
  const k = m > 0 ? 127 / m : 0;
  for (let w = 0; w < d; w++) {
    const p = w * 4;
    c[p] = 128 + qn(Math.round(_[w] * k), -127, 127), c[p + 1] = 128 + qn(Math.round(v[w] * k), -127, 127), c[p + 2] = 128, c[p + 3] = 255;
  }
  return i.putImageData(u, 0, 0), { url: l.toDataURL(), scale: m * 2 };
}
const xl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function kl(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${En(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const sv = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let ms = null, ov = 0;
function lv() {
  if (ms) return ms;
  const n = document.createElementNS(Xl, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), ms = document.createElementNS(Xl, "defs"), n.appendChild(ms), document.body.appendChild(n), ms.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${sv}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, ms;
}
function Rn(n) {
  const t = `glass-refract-${++ov}`, a = document.createElementNS(Xl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), lv().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const u = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let c = null, d = "";
  const _ = matchMedia("(pointer: coarse)").matches;
  function v() {
    n.style.setProperty("--glass-pre", Aa.blurEdge ? "" : d), n.style.setProperty("--glass-post", Aa.blurEdge ? d : "");
  }
  function m() {
    const D = getComputedStyle(n), T = D.borderTopLeftRadius, z = Number.parseFloat(D.getPropertyValue("--glass-roundness"));
    return {
      ...Aa,
      shapeRadius: T.endsWith("px") ? Number.parseFloat(T) : Aa.shapeRadius,
      shapeRoundness: z ? 2 ** z : Aa.shapeRoundness
    };
  }
  function k() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", ev(r, s, m()));
  }
  function w() {
    if (r < 2 || s < 2) return;
    const D = m(), T = rv(r, s, o, av(r, s, D)), z = D.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + kl(T.scale * (1 + z), xl[0], "r") + kl(T.scale, xl[1], "g") + kl(T.scale * (1 - z), xl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, v();
    const F = getComputedStyle(n).backdropFilter.includes("url(");
    F || (d = "", v()), n.classList.toggle("bends", F), c = u.map((j) => Aa[j]).join(" ");
  }
  function p() {
    _ || i || (i = requestAnimationFrame(() => {
      i = 0, w();
    }));
  }
  const x = new ResizeObserver(([D]) => {
    const T = D.borderBoxSize?.[0], z = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(D.contentRect.width), h: Math.round(D.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, k(), p());
  });
  x.observe(n);
  let S = null;
  function R() {
    S?.removeEventListener("change", R), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", R), p();
  }
  R();
  const O = Jh(() => {
    k(), u.map((D) => Aa[D]).join(" ") !== c ? p() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), O(), x.disconnect(), S.removeEventListener("change", R), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
const dd = "photos.theme", fd = "dark", iv = { dark: "#000000", light: "#ffffff" };
function hd(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", iv[n]), n;
}
function xi() {
  return document.documentElement.dataset.theme === "light" ? "light" : fd;
}
function cv() {
  const n = localStorage.getItem(dd);
  return hd(n === "dark" || n === "light" ? n : fd);
}
function ki(n) {
  return localStorage.setItem(dd, n), hd(n);
}
var uv = /* @__PURE__ */ Vn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), dv = /* @__PURE__ */ Vn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), fv = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Jl(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(Ft(xi()));
  const r = /* @__PURE__ */ W(() => e(a) === "dark" ? "White background" : "Black background");
  var s = fv(), o = f(s), l = f(o);
  {
    var i = (c) => {
      var d = uv();
      b(c, d);
    }, u = (c) => {
      var d = dv();
      b(c, d);
    };
    X(l, (c) => {
      e(a) === "dark" ? c(i) : c(u, -1);
    });
  }
  N(() => {
    ve(s, "title", e(r)), ve(s, "aria-label", e(r));
  }), Z("click", s, () => g(a, ki(e(a) === "dark" ? "light" : "dark"), !0)), b(n, s), Dt();
}
jt(["click"]);
var hv = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), vv = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Mo(n, t) {
  It(t, !0);
  let a = se(t, "title", 3, "Add photos"), r = se(t, "children", 3, void 0), s = se(t, "wide", 3, !1), o = se(t, "height", 15, 0);
  var l = vv();
  let i;
  var u = f(l), c = f(u), d = f(c), _ = h(c, 2), v = f(_);
  {
    var m = (x) => {
      var S = Zn(), R = Je(S);
      So(R, r), b(x, S);
    }, k = (x) => {
      var S = hv(), R = f(S);
      N(() => L(R, a())), b(x, S);
    };
    X(v, (x) => {
      r() ? x(m) : x(k, -1);
    });
  }
  var w = h(_, 2), p = f(w);
  Jl(p, {}), An(u, (x) => Rn?.(x)), qs(() => Nr(u, "clientHeight", o)), N(() => i = Ge(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), Z("click", d, () => location.assign("/")), b(n, l), Dt();
}
jt(["click"]);
const gv = "X-Keep", pv = "X-Stay", ul = 1 / 0, Xo = (n) => n === ul ? "full" : String(n), vd = (n) => n === "full" ? ul : Number(n), mv = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function _v(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function bv(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function wv({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: ul, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function yv(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const As = [768, 1536], gd = 0.9, xn = globalThis.document?.documentElement.dataset.hosted !== void 0, go = globalThis.document?.documentElement.dataset.hosted === "out", Si = /* @__PURE__ */ new Set();
function xv(n = []) {
  for (const t of n) Si.add(t);
}
const Mi = (n, t) => `/${n}/${t}.webp${Si.has(t) ? "?hidden" : ""}`, Ms = (n, t = xn) => t ? `/p/384/${n}` : Mi("t", n), ac = (n, t = xn) => t ? `/p/160/${n}` : Mi("t", n), ns = (n) => As.find((t) => n * gd <= t) ?? As[As.length - 1], Vo = (n, t = 1 / 0, a = xn) => a ? `/p/${ns(t)}/${n}` : Mi(ns(t) === As[0] ? "m" : "d", n), pd = As[As.length - 1], kv = (n) => n * gd > pd, Sv = (n, t = xn) => t ? `/p/full/${n}` : `/x/${n}.avif${Si.has(n) ? "?hidden" : ""}`;
function Mv(n) {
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
const Zl = (n, t = {}) => n + Mv(t);
async function ra(n, t = {}) {
  const a = await fetch(Zl(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && xv(r.hidden), r;
}
async function fa(n, t) {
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
const Ht = {
  // --- reads
  photos: (n) => ra("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => ra("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => ra("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => ra("/api/triage/counts", { ...rc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => ra("/api/triage/files"),
  screen: (n, t = {}) => ra("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => ra("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => ra("/api/triage/page", { ...rc(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => ra("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => fa("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => fa("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => fa("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => fa("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => ra("/api/people"),
  faces: (n) => ra("/api/people/faces", n),
  name: (n) => fa("/api/people", n),
  // The grid's: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => fa("/api/people/photos", { action: "who", photos: n }),
  notIn: (n, t) => fa("/api/people/photos", { action: "not", person: n, photos: t }),
  undoNotIn: (n) => fa("/api/people/photos", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => ra("/api/out", n),
  hide: (n, t) => fa("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => fa("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => fa("/api/take-out", { photos: n, out: t }),
  // The hosted site's: who else may see some of it, how many photographs some people are in, and a change.
  accounts: () => ra("/api/accounts"),
  accountPhotos: (n) => ra("/api/accounts/count", { person: n }),
  account: (n) => fa("/api/accounts", n),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (n) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: n ? { [pv]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw t.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => fa("/api/reveal", { id: n }),
  revealOrigin: (n) => fa("/api/reveal", { origin: n }),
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
  rebuildStatus: () => ra("/api/triage/rebuild")
};
function Ev() {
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
function Qn(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < sc.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${sc[a]}`;
}
function gt(n) {
  return (Number(n) || 0).toLocaleString();
}
const Tv = "bdfghjkmnprstvwz", Av = "aeiou", oc = 5;
function lc(n = (t) => crypto.getRandomValues(new Uint32Array(t))) {
  const t = (r) => Tv[r % 16] + Av[Math.floor(r / 16) % 5], a = Array.from(n(oc * 2), t);
  return Array.from({ length: oc }, (r, s) => a[2 * s] + a[2 * s + 1]).join("-");
}
function Rv(n, t) {
  const a = t.filter((r) => n.includes(r.id)).map((r) => r.name);
  return a.length < 2 ? a[0] ?? "" : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;
}
const Pv = (n, t) => `${n}
Password: ${t}`;
function ic({ message: n }, t) {
  return / 409 \(password\)/.test(n) ? "That password is already used here. Choose another one." : / 409 \(full\)/.test(n) ? "There is no room for more accounts. Remove one first." : / 400 \(password\)/.test(n) ? `A password has at least ${t} characters, and not the same few over and over.` : / 400 \(name\)/.test(n) ? "Give the account a name of up to 60 characters." : / 400 \(people\)/.test(n) ? "Somebody you chose is no longer named. Load the page again." : / 400 \(id\)/.test(n) ? "That account is no longer there. Load the page again." : / 503 /.test(n) ? "The site is busy. Try again in a moment." : `That did not work: ${n}`;
}
const cc = 40;
function zv(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const Qa = (n) => n.trim().split(/\s+/).join(" ");
function Ov(n, t, a, r) {
  return r.size ? { action: "name", name: Qa(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: Qa(n), grp: t.grp };
}
const Cv = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Lv(n) {
  return Cv.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function uc(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function Ql(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var Nv = /* @__PURE__ */ M('<button type="button"> <span class="svelte-1wjmhws"> </span></button>'), Iv = /* @__PURE__ */ M(' <a target="_blank" rel="noopener" class="svelte-1wjmhws">Look through them</a>', 1), Dv = /* @__PURE__ */ M('<p class="failed svelte-1wjmhws" role="alert"> </p>'), jv = /* @__PURE__ */ M('<form autocomplete="off" class="svelte-1wjmhws"><label class="field svelte-1wjmhws"><span class="svelte-1wjmhws">Name</span> <input placeholder="Who it is for" maxlength="60" autocomplete="off" class="svelte-1wjmhws"/></label> <fieldset class="svelte-1wjmhws"><legend class="svelte-1wjmhws">Photos of</legend> <div class="people svelte-1wjmhws"></div> <label class="check svelte-1wjmhws"><input type="checkbox" class="svelte-1wjmhws"/> <span> <small class="svelte-1wjmhws">Some of these can be photos of somebody else.</small></span></label> <p aria-live="polite" class="svelte-1wjmhws"><!></p></fieldset> <label class="field svelte-1wjmhws"><span class="svelte-1wjmhws"> </span> <span class="with svelte-1wjmhws"><input class="mono svelte-1wjmhws" name="account-password" maxlength="1024" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="long"/> <button type="button" class="svelte-1wjmhws">Suggest</button></span></label> <p id="long"> </p> <!> <div class="row svelte-1wjmhws"><button class="go svelte-1wjmhws"> </button> <button type="button" class="svelte-1wjmhws">Cancel</button></div></form>');
function dc(n, t) {
  It(t, !0);
  let a = se(t, "account", 3, null), r = se(t, "busy", 3, !1), s = se(t, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ J(Ft(o?.name ?? "")), i = /* @__PURE__ */ J(Ft(o?.people.filter((te) => t.people.some((we) => we.id === te)) ?? [])), u = /* @__PURE__ */ J(Ft(o?.unsure ?? !1)), c = /* @__PURE__ */ J(Ft(o ? "" : lc())), d = /* @__PURE__ */ J(
    null
    // how many photographs that is: `{sure, all}`
  );
  const _ = /* @__PURE__ */ W(() => e(i).join(",")), v = /* @__PURE__ */ W(() => e(c) !== "" && e(c).length < t.shortest), m = /* @__PURE__ */ W(() => Qa(e(l)) && e(i).length && !e(v) && (o || e(c))), k = (te) => `${gt(te)} ${te === 1 ? "photo" : "photos"}`;
  zt(() => {
    const te = e(_);
    if (g(d, null), !te) return;
    let we = !0;
    return Ht.accountPhotos(te).then(
      (ie) => we && g(d, ie),
      () => {
      }
      // the number is only not shown
    ), () => we = !1;
  });
  const w = (te) => g(
    i,
    e(i).includes(te) ? e(i).filter((we) => we !== te) : [...e(i), te],
    !0
  );
  function p(te) {
    te.preventDefault(), !(!e(m) || r()) && t.onsave({
      ...o && { id: o.id },
      name: Qa(e(l)),
      people: e(i),
      unsure: e(u),
      ...e(c) && { password: e(c) }
    });
  }
  var x = jv(), S = f(x), R = h(f(S), 2);
  ll(R, !o);
  var O = h(S, 2), D = h(f(O), 2);
  xt(D, 21, () => t.people, (te) => te.id, (te, we) => {
    const ie = /* @__PURE__ */ W(() => e(i).includes(e(we).id));
    var be = Nv();
    let Xe;
    var rt = f(be), Ee = h(rt), Me = f(Ee);
    N(
      (Ye) => {
        ve(be, "aria-pressed", e(ie)), Xe = Ge(be, 1, "svelte-1wjmhws", null, Xe, { on: e(ie) }), L(rt, e(we).name), L(Me, Ye);
      },
      [
        () => gt(e(u) ? e(we).all : e(we).sure)
      ]
    ), Z("click", be, () => w(e(we).id)), b(te, be);
  });
  var T = h(D, 2), z = f(T), F = h(z, 2), j = f(F), E = h(T, 2), C = f(E);
  {
    var I = (te) => {
      var we = fn("Choose one or more people. A photo is shown if any of them is in it.");
      b(te, we);
    }, K = (te) => {
      var we = Iv(), ie = Je(we), be = h(ie);
      N(
        (Xe) => {
          L(ie, `They will see ${Xe ?? ""}. `), ve(be, "href", `/?person=${e(_) ?? ""}`);
        },
        [
          () => k(e(u) ? e(d).all : e(d).sure)
        ]
      ), b(te, we);
    }, H = (te) => {
      var we = fn(" ");
      b(te, we);
    };
    X(C, (te) => {
      e(i).length ? e(d) ? te(K, 1) : te(H, -1) : te(I);
    });
  }
  var ee = h(O, 2), V = f(ee), oe = f(V), ne = h(V, 2), fe = f(ne), q = h(fe, 2), G = h(ee, 2);
  let Q;
  var Y = f(G), pe = h(G, 2);
  {
    var Se = (te) => {
      var we = Dv(), ie = f(we);
      N(() => L(ie, s())), b(te, we);
    };
    X(pe, (te) => {
      s() && te(Se);
    });
  }
  var de = h(pe, 2), ue = f(de), _e = f(ue), We = h(ue, 2);
  N(
    (te) => {
      L(j, `Include matches that are less sure${te ?? ""} `), L(oe, o ? "New password" : "Password"), ve(fe, "placeholder", o ? "Unchanged" : ""), Q = Ge(G, 1, "svelte-1wjmhws", null, Q, { failed: e(v) }), L(Y, `At least ${t.shortest ?? ""} characters${o && e(c) ? ". It signs them out everywhere, until they use the new one" : ""}.`), ue.disabled = !e(m) || r(), L(_e, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${gt(e(d).all - e(d).sure)} more` : ""
    ]
  ), Ot("submit", x, p), hs(R, () => e(l), (te) => g(l, te)), Hh(z, () => e(u), (te) => g(u, te)), hs(fe, () => e(c), (te) => g(c, te)), Z("click", q, () => g(c, lc(), !0)), Z("click", We, function(...te) {
    t.oncancel?.apply(this, te);
  }), b(n, x), Dt();
}
jt(["click"]);
var Fv = /* @__PURE__ */ M('<p class="failed svelte-9lrgvc" role="alert"> </p>'), Bv = /* @__PURE__ */ M('<section class="made svelte-9lrgvc" role="status"><h2 class="svelte-9lrgvc"> </h2> <p class="svelte-9lrgvc">Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p> <dl class="svelte-9lrgvc"><dt class="svelte-9lrgvc">Address</dt> <dd class="svelte-9lrgvc"> </dd> <dt class="svelte-9lrgvc">Password</dt> <dd class="mono svelte-9lrgvc"> </dd></dl> <div class="row svelte-9lrgvc"><button class="go svelte-9lrgvc"> </button> <button>Done</button></div> <p class="quiet svelte-9lrgvc">To try it yourself, use a private window. Signing in as them here removes the photos kept on this device.</p></section>'), Hv = /* @__PURE__ */ M('<p class="svelte-9lrgvc">Loading…</p>'), qv = /* @__PURE__ */ M('<h1 class="svelte-9lrgvc">Nobody has a name yet</h1> <p class="svelte-9lrgvc">Name the people in your photos on your computer, under People. They are here after the next backup.</p>', 1), Wv = /* @__PURE__ */ M("<button>New account</button>"), Yv = /* @__PURE__ */ M('<div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc"> </strong> <span class="svelte-9lrgvc"> </span></div> <button>Change</button> <button>Remove</button></div>'), Uv = /* @__PURE__ */ M('<li class="svelte-9lrgvc"><!></li>'), Kv = /* @__PURE__ */ M('<li class="none svelte-9lrgvc">Only you, so far.</li>'), Gv = /* @__PURE__ */ M('<header class="svelte-9lrgvc"><h1 class="svelte-9lrgvc">Who can see your photos</h1> <!></header> <p class="svelte-9lrgvc">Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p> <!> <ul class="svelte-9lrgvc"></ul>', 1), Xv = /* @__PURE__ */ M('<!> <main class="svelte-9lrgvc"><!> <!> <!></main>', 1);
function Vv(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(!1), o = /* @__PURE__ */ J(
    null
    // an account's id, or "new"
  ), l = /* @__PURE__ */ J(
    null
    // `{name, password}`, just now: it is not to be had again
  ), i = /* @__PURE__ */ J(!1);
  const u = (E) => `${gt(E)} ${E === 1 ? "photo" : "photos"}`, c = location.origin;
  mn(async () => {
    try {
      g(a, await Ht.accounts());
    } catch (E) {
      g(r, ic(E, 0), !0);
    }
  });
  async function d(E) {
    if (e(s)) return !1;
    g(s, !0), g(r, "");
    try {
      return g(a, await Ht.account(E)), !0;
    } catch (C) {
      return g(r, ic(C, e(a).shortest), !0), !1;
    } finally {
      g(s, !1);
    }
  }
  async function _(E) {
    await d({ action: "save", ...E }) && (g(o, null), g(i, !1), g(l, E.password ? { name: E.name, password: E.password } : null), scrollTo(0, 0));
  }
  function v(E) {
    g(r, ""), g(l, null), g(o, E, !0);
  }
  async function m(E) {
    confirm(`Remove ${E.name}? They are signed out and their password stops working.`) && (g(l, null), await d({ action: "remove", id: E.id }));
  }
  async function k() {
    try {
      await navigator.clipboard.writeText(Pv(c, e(l).password)), g(i, !0);
    } catch {
      g(r, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var w = Xv(), p = Je(w);
  Mo(p, { title: "Accounts" });
  var x = h(p, 2), S = f(x);
  {
    var R = (E) => {
      var C = Fv(), I = f(C);
      N(() => L(I, e(r))), b(E, C);
    };
    X(S, (E) => {
      e(r) && !e(o) && E(R);
    });
  }
  var O = h(S, 2);
  {
    var D = (E) => {
      var C = Bv(), I = f(C), K = f(I), H = h(I, 4), ee = h(f(H), 2), V = f(ee), oe = h(ee, 4), ne = f(oe), fe = h(H, 2), q = f(fe), G = f(q), Q = h(q, 2);
      N(() => {
        L(K, `${e(l).name ?? ""} can sign in now`), L(V, c), L(ne, e(l).password), L(G, e(i) ? "Copied" : "Copy both");
      }), Z("click", q, k), Z("click", Q, () => g(l, null)), b(E, C);
    };
    X(O, (E) => {
      e(l) && E(D);
    });
  }
  var T = h(O, 2);
  {
    var z = (E) => {
      var C = Zn(), I = Je(C);
      {
        var K = (H) => {
          var ee = Hv();
          b(H, ee);
        };
        X(I, (H) => {
          e(r) || H(K);
        });
      }
      b(E, C);
    }, F = (E) => {
      var C = qv();
      b(E, C);
    }, j = (E) => {
      var C = Gv(), I = Je(C), K = h(f(I), 2);
      {
        var H = (ne) => {
          var fe = Wv();
          Z("click", fe, () => v("new")), b(ne, fe);
        };
        X(K, (ne) => {
          e(o) !== "new" && ne(H);
        });
      }
      var ee = h(I, 4);
      {
        var V = (ne) => {
          dc(ne, {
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
        X(ee, (ne) => {
          e(o) === "new" && ne(V);
        });
      }
      var oe = h(ee, 2);
      xt(
        oe,
        21,
        () => e(a).accounts,
        (ne) => ne.id,
        (ne, fe) => {
          var q = Uv(), G = f(q);
          {
            var Q = (pe) => {
              dc(pe, {
                get account() {
                  return e(fe);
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
            }, Y = (pe) => {
              var Se = Yv(), de = f(Se), ue = f(de), _e = f(ue), We = h(ue, 2), te = f(We), we = h(de, 2), ie = h(we, 2);
              N(
                (be, Xe) => {
                  L(_e, e(fe).name), L(te, `${be ?? ""} · ${Xe ?? ""}`), we.disabled = e(s), ie.disabled = e(s);
                },
                [
                  () => Rv(e(fe).people, e(a).people) || "Nobody who is still named",
                  () => u(e(fe).photos)
                ]
              ), Z("click", we, () => v(e(fe).id)), Z("click", ie, () => m(e(fe))), b(pe, Se);
            };
            X(G, (pe) => {
              e(o) === e(fe).id ? pe(Q) : pe(Y, -1);
            });
          }
          b(ne, q);
        },
        (ne) => {
          var fe = Zn(), q = Je(fe);
          {
            var G = (Q) => {
              var Y = Kv();
              b(Q, Y);
            };
            X(q, (Q) => {
              e(o) !== "new" && Q(G);
            });
          }
          b(ne, fe);
        }
      ), b(E, C);
    };
    X(T, (E) => {
      e(a) === null ? E(z) : e(a).people.length ? E(j, -1) : E(F, 1);
    });
  }
  b(n, w), Dt();
}
jt(["click"]);
const [Jv, Zv] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function pr(n, t = "long") {
  return (t === "long" ? Jv : Zv).format(dl(n));
}
const Qv = new Intl.DateTimeFormat(void 0, { month: "long" }), Ei = new Intl.DateTimeFormat(void 0, { month: "short" }), $v = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), _d = new Intl.DateTimeFormat(void 0, { weekday: "short" });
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
  const r = dl(n), s = n.slice(0, 4), o = $v.format(r), l = _d.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Qv : Ei).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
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
const fc = 2e3, Ea = {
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
const ti = (n, t, a = t + "s") => `${gt(n)} ${n === 1 ? t : a}`, ni = (n, t) => [n && ti(n, "photo"), t && ti(t, "video")].filter(Boolean).join(" and ");
var ig = /* @__PURE__ */ M('<h2 class="svelte-6fjrsh"> </h2>'), cg = /* @__PURE__ */ M("<section><!> <!></section>");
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
    X(l, (c) => {
      a() && c(i);
    });
  }
  var u = h(l, 2);
  So(u, () => t.children), An(s, (c) => Rn?.(c)), N(() => o = Ge(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), b(n, s);
}
var ug = /* @__PURE__ */ M('<span class="where svelte-7wjaef"> </span>'), dg = /* @__PURE__ */ Vn('<path d="m15 25 6.5 6.5L34 18"></path>'), fg = /* @__PURE__ */ Vn('<path d="M24 14v13M24 33.5v.1"></path>'), hg = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), vg = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), gg = /* @__PURE__ */ M('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), pg = /* @__PURE__ */ M('<li class="dim svelte-7wjaef"> </li>'), mg = /* @__PURE__ */ M('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), _g = /* @__PURE__ */ M('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), bg = /* @__PURE__ */ M('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function wg(n, t) {
  It(t, !0);
  const a = (i) => {
    var u = ug(), c = f(u);
    N(
      (d) => {
        ve(u, "title", t.batch.source), L(c, d);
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
      e(r).bytes && Qn(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && gt(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && gt(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && gt(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && gt(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && gt(e(s))
    ]
  ].filter((i) => i[1]));
  Ai(n, {
    middle: !0,
    children: (i, u) => {
      var c = bg(), d = Je(c);
      let _;
      var v = h(f(d));
      {
        var m = (F) => {
          var j = dg();
          b(F, j);
        }, k = (F) => {
          var j = fg();
          b(F, j);
        };
        X(v, (F) => {
          e(r).complete ? F(m) : F(k, -1);
        });
      }
      var w = h(d, 2);
      {
        var p = (F) => {
          var j = hg(), E = h(Je(j), 2), C = h(f(E));
          a(C), b(F, j);
        }, x = (F) => {
          var j = vg(), E = h(Je(j), 2), C = f(E);
          a(C), b(F, j);
        }, S = (F) => {
          var j = mg(), E = h(Je(j), 2), C = f(E), I = h(C);
          a(I);
          var K = h(I), H = h(E, 2), ee = f(H);
          xt(ee, 17, () => e(r).problems, (ne) => ne.name + ne.why, (ne, fe) => {
            var q = gg(), G = f(q), Q = f(G), Y = h(G, 2), pe = f(Y);
            N(() => {
              L(Q, e(fe).name), L(pe, e(fe).why);
            }), b(ne, q);
          });
          var V = h(ee, 2);
          {
            var oe = (ne) => {
              var fe = pg(), q = f(fe);
              N((G) => L(q, `and ${G ?? ""} more`), [
                () => gt(e(r).problem_count - e(r).problems.length)
              ]), b(ne, fe);
            };
            X(V, (ne) => {
              e(r).problem_count > e(r).problems.length && ne(oe);
            });
          }
          N(
            (ne) => {
              L(C, `${ne ?? ""} in `), L(K, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ti(e(r).problem_count, "file")]
          ), b(F, j);
        };
        X(w, (F) => {
          e(r).complete ? F(p) : e(r).checked ? F(S, -1) : F(x, 1);
        });
      }
      var R = h(w, 2);
      xt(R, 21, () => e(l), ([F, j]) => F, (F, j) => {
        var E = /* @__PURE__ */ W(() => ls(e(j), 2));
        let C = () => e(E)[0], I = () => e(E)[1];
        var K = _g(), H = f(K), ee = f(H), V = h(H), oe = f(V);
        N(() => {
          L(ee, C()), L(oe, I());
        }), b(F, K);
      });
      var O = h(R, 2), D = f(O), T = h(D, 2), z = f(T);
      N(() => {
        _ = Ge(d, 0, "mark svelte-7wjaef", null, _, { bad: !e(r).complete }), L(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), Z("click", D, function(...F) {
        t.onread?.apply(this, F);
      }), Z("click", T, () => {
        t.onread(), location.assign("/");
      }), b(i, c);
    },
    $$slots: { default: !0 }
  }), Dt();
}
jt(["click"]);
const wn = (
  /** @type {any} */
  globalThis.photosApp ?? null
), as = [];
wn && addEventListener("photosback", () => {
  const n = as.pop();
  wn.over(as.length), n?.();
});
function yg(n) {
  const t = () => n();
  return as.push(t), wn.over(as.length), () => {
    const a = as.indexOf(t);
    a < 0 || (as.splice(a, 1), wn.over(as.length));
  };
}
function po(n) {
  if (wn) return yg(n);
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
function hl(n) {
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
  const o = $s(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [u, c] = xg[n.key] ?? [];
    if (!u) return;
    const d = t.closest("[data-row]");
    if (d && u === "x") i = $s(d)[$s(d).indexOf(t) + c];
    else if (d) {
      const _ = $s(d);
      i = o[o.indexOf(c > 0 ? _[_.length - 1] : _[0]) + c];
    } else if (u === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + c];
    else {
      const _ = [...a.querySelectorAll("[data-col]")], v = _[_.indexOf(s) + c], m = v ? $s(v) : [];
      i = m.find((k) => k.dataset.current === "true") ?? m[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function $s(n) {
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
function js(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var kg = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Sg = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Ri(n, t) {
  It(t, !0);
  let a = se(t, "items", 19, () => []), r = se(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), o = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(0);
  zt(() => {
    g(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), g(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), mn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), mn(() => po(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var u = Sg();
  Ot("pointerdown", pn, (d) => e(s) && !e(s).contains(d.target) && r()()), Ot("scroll", pn, () => r()()), Ot("blur", pn, () => r()()), Ot("keydown", pn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let c;
  xt(u, 21, a, (d) => d.label, (d, _) => {
    var v = kg(), m = f(v), k = f(m);
    N(() => L(k, e(_).label)), Z("click", v, () => i(e(_))), b(d, v);
  }), Un(u, (d) => g(s, d), () => e(s)), An(u, (d) => Rn?.(d)), N(() => c = Ut(u, "", c, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), Z("keydown", u, function(...d) {
    hl?.apply(this, d);
  }), Z("contextmenu", u, (d) => d.preventDefault()), ya(1, u, () => Zo, () => ({ duration: 140 })), ya(2, u, () => Zo, () => ({ duration: 90 })), b(n, u), Dt();
}
jt(["keydown", "contextmenu", "click"]);
var Mg = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), Eg = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Sl(n, t) {
  It(t, !0);
  let a = se(t, "no", 3, "Keep reviewing"), r = se(t, "lasting", 3, !1), s = /* @__PURE__ */ J(void 0);
  zt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Eg(), l = f(o), i = f(l), u = f(i), c = h(i, 2);
  So(c, () => t.children);
  var d = h(c, 2), _ = f(d);
  {
    var v = (p) => {
      var x = Mg(), S = f(x);
      N(() => L(S, a())), Z("click", x, function(...R) {
        t.onno?.apply(this, R);
      }), b(p, x);
    };
    X(_, (p) => {
      a() && p(v);
    });
  }
  var m = h(_, 2);
  let k;
  var w = f(m);
  An(o, (p) => Rn?.(p)), Un(o, (p) => g(s, p), () => e(s)), N(() => {
    ve(o, "aria-label", t.title), L(u, t.title), k = Ge(m, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), L(w, t.yes);
  }), Ot("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), Z("click", o, (p) => p.target === e(s) && t.onno()), Z("keydown", o, (p) => p.stopPropagation()), Z("click", m, function(...p) {
    t.onyes?.apply(this, p);
  }), b(n, o), Dt();
}
jt(["click", "keydown"]);
const Zr = 236, Tg = 300, Es = 6, jo = 8, ai = 12, Ag = 42, hc = 58, yd = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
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
    s.length && (r = vc(a, s, r, t)), s = [];
  }, l = xd(n);
  for (const i of new Set(l.map((u) => u.day))) {
    const u = l.filter((d) => d.day === i), c = u.flatMap((d) => d.items.flatMap((_) => _.index ?? []));
    a.push({ day: i, top: r, height: hc, indices: c }), r += hc;
    for (const d of u) {
      const _ = { unit: d, items: d.items, first: !0, last: !0 };
      if (Qr([_], t) < Zr * 0.8) {
        o();
        const k = [[]];
        for (const p of d.items)
          Qr([{ unit: d, items: k.at(-1) }], t) <= Zr && k.push([]), k.at(-1).push(p);
        const w = Qr([{ unit: d, items: k[0] }], t);
        k.forEach((p, x) => {
          const S = x === k.length - 1;
          r = vc(a, [{ unit: d, items: p, first: !x, last: S }], r, t, w);
        });
        continue;
      }
      const v = Qr(s, t), m = Qr([...s, _], t);
      s.length && m < Zr && Zr / m > v / Zr && o(), s.push(_), Qr(s, t) <= Zr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Rs = (n) => n.unit.items.length > 1;
function kd(n, t) {
  return Rs(n) || Rs(t) ? ai : Es;
}
function Qr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Es * (s.items.length - 1) + (Rs(s) ? jo * 2 : 0), o && (a -= kd(n[o - 1], s));
    for (const l of s.items) r += yd(l);
  }), r ? a / r : 1 / 0;
}
function vc(n, t, a, r, s = 0) {
  const o = Qr(t, r), l = s ? Math.min(o, s) : o <= Tg ? o : Zr, i = Math.round(l), u = t.some(Rs), { first: c, last: d } = t[0], _ = u && c ? Ag : 0, v = d ? jo : Es;
  u && n.at(-1)?.panels?.length === 0 && (a += ai - Es);
  const m = [], k = [];
  let w = 0;
  t.forEach((x, S) => {
    S && (w += kd(t[S - 1], x));
    const R = Math.round(w);
    if (Rs(x) && (w += jo), x.items.forEach((O, D) => {
      D && (w += Es);
      const T = Math.round(w);
      w += yd(O) * l, m.push({ index: O.index, twin: O.twin, x: T, y: _, w: Math.round(w) - T, h: i });
    }), Rs(x)) {
      w += jo;
      const { g: O, size: D } = x.unit, T = s ? r : Math.round(w) - R;
      k.push({ g: O, size: D, x: R, w: T, h: _ + i + v, label: c, last: d });
    }
  });
  const p = _ + i + (u ? v : 0);
  return n.push({ top: a, height: p, tiles: m, panels: k }), a + p + (u ? d ? ai : 0 : Es);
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
    const t = Uint8Array.from(atob(n), (I) => I.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, u = a >> 23, c = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, _ = r >> 15, v = Math.max(3, _ ? u ? 5 : 7 : r & 7), m = Math.max(3, _ ? r & 7 : u ? 5 : 7);
    let k = u ? 6 : 5, w = 0;
    const p = (I, K, H) => {
      const ee = [];
      for (let V = 0; V < K; V++)
        for (let oe = V ? 0 : 1; oe * K < I * (K - V); oe++) {
          const ne = t[k + (w >> 1)] >> ((w++ & 1) << 2) & 15;
          ee.push((ne / 7.5 - 1) * H);
        }
      return ee;
    }, x = p(v, m, i), S = p(3, 3, c * 1.25), R = p(3, 3, d * 1.25), O = v / m, D = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), T = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), z = document.createElement("canvas");
    z.width = D, z.height = T;
    const F = z.getContext("2d", { willReadFrequently: !0 }), j = F.createImageData(D, T), E = [], C = [];
    for (let I = 0, K = 0; I < T; I++)
      for (let H = 0; H < D; H++, K += 4) {
        let ee = s, V = o, oe = l;
        for (let G = 0; G < v; G++) E[G] = Math.cos(Math.PI / D * (H + 0.5) * G);
        for (let G = 0; G < m; G++) C[G] = Math.cos(Math.PI / T * (I + 0.5) * G);
        for (let G = 0, Q = 0; G < m; G++)
          for (let Y = G ? 0 : 1; Y * m < v * (m - G); Y++, Q++)
            ee += x[Q] * E[Y] * C[G] * 2;
        for (let G = 0, Q = 0; G < 3; G++)
          for (let Y = G ? 0 : 1; Y < 3 - G; Y++, Q++) {
            const pe = E[Y] * C[G] * 2;
            V += S[Q] * pe, oe += R[Q] * pe;
          }
        const ne = ee - 2 / 3 * V, fe = (3 * ee - ne + oe) / 2, q = fe - oe;
        j.data[K] = Math.max(0, Math.min(255, Math.round(255 * fe))), j.data[K + 1] = Math.max(0, Math.min(255, Math.round(255 * q))), j.data[K + 2] = Math.max(0, Math.min(255, Math.round(255 * ne))), j.data[K + 3] = 255;
      }
    return F.putImageData(j, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var Lg = /* @__PURE__ */ M("<span> </span>"), Ng = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Ig = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Dg(n, t) {
  It(t, !0);
  const a = /* @__PURE__ */ W(() => [
    t.best && "Best",
    Jo(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Ig();
  let s, o;
  var l = f(r), i = f(l), u = h(l, 2);
  xt(u, 20, () => e(a), (m) => m, (m, k) => {
    var w = Lg();
    let p;
    var x = f(w);
    N(
      (S) => {
        p = Ge(w, 1, "svelte-1q5l86f", null, p, S), L(x, k);
      },
      [
        () => ({ best: k === "Best", hint: k === Jo(t.shot) })
      ]
    ), b(m, w);
  });
  var c = h(u, 2), d = f(c);
  {
    var _ = (m) => {
      var k = fn("Discard");
      b(m, k);
    }, v = (m) => {
      var k = Ng(), w = Je(k), p = f(w);
      N(() => L(p, t.shot.old ? "Turned down before" : "Discarded")), b(m, k);
    };
    X(d, (m) => {
      t.kept ? m(_) : m(v, -1);
    });
  }
  N(
    (m, k) => {
      s = Ge(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ve(r, "data-shot", t.shot.s), ve(r, "data-at", t.box.index), o = Ut(r, "", o, m), ve(l, "aria-label", t.shot.files[0]), ve(i, "src", k), ve(c, "title", t.kept ? "Discard (X)" : "Keep (K)");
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
  ), Z("contextmenu", r, function(...m) {
    t.onmenu?.apply(this, m);
  }), Z("click", l, function(...m) {
    t.onopen?.apply(this, m);
  }), Z("click", c, function(...m) {
    t.onflip?.apply(this, m);
  }), b(n, r), Dt();
}
jt(["contextmenu", "click"]);
var jg = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), Fg = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), Bg = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), Hg = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), qg = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Wg = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), Yg = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), Ug = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Kg = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Gg(n, t) {
  It(t, !0);
  const a = 15, r = /* @__PURE__ */ W(() => t.members[t.index]), s = /* @__PURE__ */ W(() => e(r).twin ?? t.group.find((ie) => ie.twin)?.twin), o = /* @__PURE__ */ W(() => {
    const ie = t.members.findIndex((Ee) => Ee.g === e(r).g), be = t.members.filter((Ee) => Ee.g === e(r).g).length, Xe = be > a ? t.index : ie + Math.floor((be - 1) / 2), rt = Math.max(0, Math.min(Xe - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(rt, rt + a).map((Ee, Me) => ({ item: Ee, at: rt + Me }));
  }), l = /* @__PURE__ */ W(() => t.members.map((ie, be) => ({ item: ie, at: be })).filter(({ item: ie, at: be }) => Math.abs(be - t.index) < 2 || ie.g === e(r).g && Math.abs(be - t.index) < 12));
  let i = /* @__PURE__ */ J(0), u = /* @__PURE__ */ J(0);
  function c(ie) {
    if (!ie.w || !ie.h) return { w: e(i), h: e(u) };
    const be = Math.min(e(i) / ie.w, e(u) / ie.h);
    return { w: Math.round(ie.w * be), h: Math.round(ie.h * be) };
  }
  let d = /* @__PURE__ */ J(null);
  zt(() => {
    e(d).showModal(), e(d).focus();
  });
  let _ = /* @__PURE__ */ J(null);
  zt(() => {
    t.index, e(_)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var v = Kg(), m = f(v), k = f(m), w = f(k), p = h(k, 2), x = f(p), S = h(p, 2);
  {
    var R = (ie) => {
      var be = jg(), Xe = f(be);
      N((rt) => L(Xe, rt), [() => Jo(e(r))]), b(ie, be);
    }, O = /* @__PURE__ */ W(() => Jo(e(r)));
    X(S, (ie) => {
      e(O) && ie(R);
    });
  }
  var D = h(S, 4), T = f(D), z = h(D, 2);
  An(z, (ie) => Rn?.(ie));
  var F = h(m, 2), j = f(F);
  An(j, (ie) => Rn?.(ie));
  var E = h(j, 2);
  let C;
  var I = f(E);
  xt(I, 21, () => e(l), ({ item: ie, at: be }) => ie.s, (ie, be) => {
    let Xe = () => e(be).item, rt = () => e(be).at;
    const Ee = /* @__PURE__ */ W(() => c(Xe()));
    var Me = Fg();
    let Ye, Ue;
    N(
      (ct, st) => {
        ve(Me, "src", ct), Ye = Ge(Me, 1, "svelte-nogjv9", null, Ye, { now: rt() === t.index }), Ue = Ut(Me, "", Ue, st);
      },
      [
        () => sg(Xe()),
        () => ({
          width: `${e(Ee).w ?? ""}px`,
          height: `${e(Ee).h ?? ""}px`,
          "background-image": `url(${$l(Xe()) ?? ""})`
        })
      ]
    ), b(ie, Me);
  });
  var K = h(I, 2);
  {
    var H = (ie) => {
      var be = Bg();
      b(ie, be);
    };
    X(K, (ie) => {
      e(s) && ie(H);
    });
  }
  var ee = h(E, 2);
  {
    var V = (ie) => {
      const be = /* @__PURE__ */ W(() => c(e(s)));
      var Xe = Hg(), rt = f(Xe), Ee = f(rt);
      let Me;
      var Ye = h(rt, 2), Ue = f(Ye);
      N(
        (ct) => {
          ve(Ee, "src", `/d/${e(s).s ?? ""}.webp?now`), Me = Ut(Ee, "", Me, {
            width: `${e(be).w ?? ""}px`,
            height: `${e(be).h ?? ""}px`
          }), L(Ue, `Already in your library${ct ?? ""}`);
        },
        [
          () => e(s).t ? `, ${ei(e(s).t.slice(0, 10))}` : ""
        ]
      ), b(ie, Xe);
    };
    X(ee, (ie) => {
      e(s) && ie(V);
    });
  }
  var oe = h(ee, 2);
  An(oe, (ie) => Rn?.(ie));
  var ne = h(F, 2), fe = f(ne);
  xt(fe, 21, () => e(o), ({ item: ie, at: be }) => ie.s, (ie, be) => {
    let Xe = () => e(be).item, rt = () => e(be).at;
    var Ee = qg();
    let Me;
    var Ye = f(Ee);
    N(
      (Ue) => {
        Me = Ge(Ee, 1, "small svelte-nogjv9", null, Me, {
          now: rt() === t.index,
          out: !t.kept[Xe().s],
          linked: rt() > 0 && t.members[rt() - 1].g === Xe().g
        }), ve(Ee, "aria-label", Xe().files[0]), ve(Ye, "src", Ue);
      },
      [() => $l(Xe())]
    ), Z("click", Ee, () => t.ongo(rt() - t.index)), b(ie, Ee);
  }), Un(fe, (ie) => g(_, ie), () => e(_));
  var q = h(fe, 2), G = f(q);
  {
    var Q = (ie) => {
      var be = Yg(), Xe = f(be);
      {
        var rt = (Me) => {
          var Ye = Wg(), Ue = h(Je(Ye));
          N(() => L(Ue, ` of ${t.group.length ?? ""}`)), b(Me, Ye);
        }, Ee = (Me) => {
          var Ye = fn();
          N((Ue) => L(Ye, `${Ue ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), b(Me, Ye);
        };
        X(Xe, (Me) => {
          t.best ? Me(rt) : Me(Ee, -1);
        });
      }
      b(ie, be);
    };
    X(G, (ie) => {
      t.group.length > 1 && ie(Q);
    });
  }
  var Y = h(G, 2);
  let pe;
  var Se = f(Y), de = h(Y, 2), ue = f(de), _e = h(ue), We = f(_e), te = h(de, 2);
  {
    var we = (ie) => {
      var be = Ug();
      Z("click", be, function(...Xe) {
        t.onbest?.apply(this, Xe);
      }), b(ie, be);
    };
    X(te, (ie) => {
      t.group.length > 1 && ie(we);
    });
  }
  An(q, (ie) => Rn?.(ie)), Un(v, (ie) => g(d, ie), () => e(d)), N(
    (ie, be, Xe, rt) => {
      ve(v, "aria-label", e(r).files[0]), L(w, ie), L(x, `${be ?? ""}${Xe ?? ""} · ${rt ?? ""}`), L(T, `${t.index + 1} of ${t.members.length ?? ""}`), j.disabled = t.index === 0, C = Ge(E, 1, "svelte-nogjv9", null, C, { out: !t.kept[e(r).s] }), oe.disabled = t.index === t.members.length - 1, pe = Ge(Y, 1, "state svelte-nogjv9", null, pe, { gone: !t.kept[e(r).s] }), L(Se, t.kept[e(r).s] ? "Keeping" : "Discarded"), L(ue, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), L(We, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => ei(wd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => Qn(e(r).bytes)
    ]
  ), Ot("cancel", v, (ie) => {
    ie.preventDefault(), t.onclose();
  }), Ot("wheel", v, (ie) => ie.preventDefault()), Z("click", z, function(...ie) {
    t.onclose?.apply(this, ie);
  }), Z("click", j, () => t.ongo(-1)), Nr(I, "clientWidth", (ie) => g(i, ie)), Nr(I, "clientHeight", (ie) => g(u, ie)), Z("click", oe, () => t.ongo(1)), Z("click", de, function(...ie) {
    t.onflip?.apply(this, ie);
  }), b(n, v), Dt();
}
jt(["click"]);
var Xg = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Vg = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Jg = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Zg = /* @__PURE__ */ M("<div><!></div>"), Qg = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), $g = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), ep = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), tp = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), np = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), ap = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), pc = /* @__PURE__ */ M("<li> </li>"), rp = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), sp = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), op = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), lp = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), ip = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), cp = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function up(n, t) {
  It(t, !0);
  let a = se(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ J([]), o = /* @__PURE__ */ J(Ft({})), l = /* @__PURE__ */ J(!1), i = /* @__PURE__ */ J(""), u = /* @__PURE__ */ J("all"), c = /* @__PURE__ */ J([]), d = /* @__PURE__ */ J(
    0
    // what a key acts on
  ), _ = /* @__PURE__ */ J(
    !1
    // drawn round it once a key has been used
  ), v = !1, m = /* @__PURE__ */ J(!1), k = /* @__PURE__ */ J(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ J([]), p = /* @__PURE__ */ J(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ J(0), S = /* @__PURE__ */ J(0), R = /* @__PURE__ */ J(800), O = /* @__PURE__ */ J(56);
  const D = /* @__PURE__ */ W(() => Sd(e(s))), T = /* @__PURE__ */ W(() => new Set([...e(D).values()].filter((le) => le.length > 1).map((le) => Ml(le).s))), z = /* @__PURE__ */ W(() => Rg(e(c), e(x))), F = /* @__PURE__ */ W(() => e(z).rows.filter((le) => le.top + le.height > e(S) - r && le.top < e(S) + e(R) + r)), j = /* @__PURE__ */ W(() => {
    const le = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ce of e(s))
      e(o)[ce.s] ? (le.keeping += 1, le.bytes += ce.bytes, ce.k === "video" && (le.videos += 1)) : ce.old || (le.discarding += 1);
    return le;
  }), E = /* @__PURE__ */ W(() => ni(e(j).keeping - e(j).videos, e(j).videos)), C = /* @__PURE__ */ W(() => Object.keys(Fo).map((le) => [
    le,
    e(s).reduce((ce, Ce) => ce + (Fo[le].has(Ce, e(D), e(o)) ? 1 : 0), 0)
  ]));
  async function I() {
    try {
      g(s, Og((await Ea.shots()).shots)), g(o, Object.fromEntries(e(s).map((le) => [le.s, le.keep])), !0), e(l) ? g(c, gc(e(u), e(s), e(o))) : await V(H.view ?? e(u)), g(l, !0);
    } catch (le) {
      g(i, le.message, !0);
    }
  }
  const K = "photos.import.places";
  let H = {};
  const ee = () => {
    e(l) && (H = {
      ...H,
      of: t.batch.created_at,
      view: e(u),
      [e(u)]: scrollY
    }, sessionStorage.setItem(K, JSON.stringify(H)));
  };
  mn(() => {
    const le = JSON.parse(sessionStorage.getItem(K) ?? "{}");
    le.of === t.batch.created_at && (H = le), I();
  });
  async function V(le) {
    ee();
    const ce = le === e(u) && e(l) ? 0 : H[le] ?? 0;
    g(u, le, !0), g(c, gc(le, e(s), e(o), e(D))), g(d, 0), g(_, v = !1, !0), await Lr(), scrollTo(0, ce);
  }
  let oe = Promise.resolve();
  function ne(le) {
    for (const [ce, Ce] of le) e(o)[ce] = Ce;
    oe = oe.then(async () => {
      try {
        for (const ce of [!0, !1]) {
          const Ce = le.filter((De) => De[1] === ce).map((De) => De[0]);
          Ce.length && await Ea.choose(ce ? "keep" : "discard", Ce);
        }
        g(i, "");
      } catch (ce) {
        await I(), g(i, `That was not saved. ${ce.message}`);
      }
    });
  }
  function fe(le) {
    const ce = le.filter(([Ce, De]) => e(o)[Ce.s] !== De).map(([Ce, De]) => [Ce.s, De]);
    return ce.length ? (g(w, [
      ...e(w),
      ce.map(([Ce, De]) => [Ce, !De])
    ]), ne(ce), !0) : !1;
  }
  function q() {
    const le = e(w).at(-1);
    if (!le) return;
    g(w, e(w).slice(0, -1)), ne(le);
    const ce = e(c).findIndex((Ce) => Ce.s === le[0][0]);
    ce >= 0 && Se(ce);
  }
  const G = (le, ce) => fe(e(D).get(le).map((Ce) => [Ce, ce]));
  function Q(le) {
    const ce = Ml(e(D).get(le));
    fe(e(D).get(le).map((Ce) => [Ce, Ce === ce])), e(m) && e(c).includes(ce) && Se(e(c).indexOf(ce));
  }
  function Y(le) {
    g(d, le, !0), v = g(m, !0);
  }
  function pe(le) {
    const ce = [
      { label: "Open", run: () => Y(e(c).indexOf(le)) },
      {
        label: e(o)[le.s] ? "Discard" : "Keep",
        run: () => fe([[le, !e(o)[le.s]]])
      }
    ];
    return e(D).get(le.g).length < 2 ? ce : [
      ...ce,
      {
        label: "Keep only the best alike",
        run: () => Q(le.g)
      },
      { label: "Keep all alike", run: () => G(le.g, !0) },
      { label: "Discard all alike", run: () => G(le.g, !1) }
    ];
  }
  async function Se(le) {
    g(d, Math.min(Math.max(le, 0), e(c).length - 1), !0), g(_, v = !0, !0), e(
      m
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Lr();
    const ce = de(e(d));
    if (!ce) return;
    const Ce = e(O) + 30;
    ce.top < scrollY ? scrollTo({ top: ce.top - 12 }) : ce.top + ce.height + Ce > scrollY + innerHeight - 90 && scrollTo({ top: ce.top + ce.height + Ce - innerHeight + 90 });
  }
  const de = (le) => e(z).rows.find((ce) => ce.tiles?.some((Ce) => Ce.index === le));
  function ue() {
    const le = de(e(d)), ce = le && le.top + e(O) + 30 - scrollY;
    return v && le && ce + le.height > e(O) && ce < innerHeight;
  }
  function _e(le) {
    if (!le.movementX && !le.movementY) return;
    const ce = le.target.closest("[data-shot]");
    ce && (g(d, Number(ce.dataset.at), !0), v = !0, g(_, !1));
  }
  function We(le) {
    if (e(k) || e(p) || !e(c).length || le.altKey || le.metaKey) return;
    const ce = le.key.length === 1 ? le.key.toLowerCase() : le.key, Ce = e(c)[e(d)];
    if (le.ctrlKey) {
      if (ce !== "z") return;
      q();
    } else if (ce === "Escape") g(m, !1);
    else if (ce === "?") g(k, "keys");
    else if (ce === "u") q();
    else {
      if ((ce === "Enter" || ce === " ") && le.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (te.has(ce)) {
        if (!e(m) && !ue()) Se(ie());
        else if (e(m) && (ce === "ArrowUp" || ce === "ArrowDown"))
          Se(zg(e(c), e(d), ce === "ArrowDown" ? 1 : -1));
        else if (ce.startsWith("Arrow")) Se(Pg(e(z).rows, e(d), ce));
        else if (ce === "Enter" || ce === " ")
          g(m, !e(m)), g(_, !0);
        else if (ce === "a") G(Ce.g, !0);
        else if (ce === "b") Q(Ce.g);
        else if (ce === "k") fe([[Ce, !0]]);
        else if ((ce === "x" || ce === "Delete") && le.shiftKey) G(Ce.g, !1);
        else if (ce === "x" || ce === "Delete") {
          const De = e(o)[Ce.s];
          fe([[Ce, !De]]), De && e(m) && Se(e(d) + 1);
        }
      } else return;
    }
    !e(m) && !le.ctrlKey && ce.length === 1 && g(_, v, !0), le.preventDefault();
  }
  const te = /* @__PURE__ */ new Set([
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
  function we(le) {
    const ce = le.filter((Ce) => e(c)[Ce].k === "video").length;
    return ni(le.length - ce, ce);
  }
  function ie() {
    return e(z).rows.find((ce) => ce.tiles?.some((Ce) => Ce.index !== void 0) && ce.top >= scrollY)?.tiles.find((ce) => ce.index !== void 0).index ?? 0;
  }
  function be(le) {
    const ce = e(D).get(le.g), Ce = ce.filter((pt) => e(o)[pt.s]), De = le.size < ce.length ? `${le.size} of ${ce.length} alike` : `${ce.length} alike`;
    return {
      several: ce.length > 1,
      says: ce.length > 1 ? De : "Like one you have",
      twin: ce.length > 1 && ce.some((pt) => pt.twin) ? "and like one you have" : "",
      keeping: Ce.length < ce.length ? `keeping ${Ce.length ? gt(Ce.length) : "none"}` : "",
      best: Ce.length === 1 && Ce[0] === Ml(ce),
      all: Ce.length === ce.length,
      none: !Ce.length
    };
  }
  var Xe = cp();
  Ot("keydown", pn, We), Ot("pagehide", pn, ee);
  var rt = Je(Xe);
  Mo(rt, {
    wide: !0,
    get height() {
      return e(O);
    },
    set height(le) {
      g(O, le, !0);
    },
    children: (le, ce) => {
      var Ce = Zn(), De = Je(Ce);
      xt(De, 17, () => e(C), ([pt, yt]) => pt, (pt, yt) => {
        var He = /* @__PURE__ */ W(() => ls(e(yt), 2));
        let Oe = () => e(He)[0], ut = () => e(He)[1];
        var mt = Zn(), St = Je(mt);
        {
          var _t = ($) => {
            var ke = Xg();
            let Fe;
            var et = f(ke), bt = h(et), wt = f(bt);
            N(
              (dt) => {
                Fe = Ge(ke, 1, "menu", null, Fe, { on: e(u) === Oe() }), ve(ke, "aria-pressed", e(u) === Oe()), L(et, `${Fo[Oe()].label ?? ""} `), L(wt, dt);
              },
              [() => gt(ut())]
            ), Z("click", ke, () => V(Oe())), b($, ke);
          };
          X(St, ($) => {
            (ut() || Oe() === "all" || Oe() === e(u)) && $(_t);
          });
        }
        b(pt, mt);
      }), b(le, Ce);
    },
    $$slots: { default: !0 }
  });
  var Ee = h(rt, 2);
  let Me;
  var Ye = f(Ee);
  let Ue;
  xt(Ye, 21, () => e(F), (le) => le.top, (le, ce) => {
    var Ce = Zn(), De = Je(Ce);
    {
      var pt = (He) => {
        var Oe = $g();
        let ut;
        var mt = f(Oe);
        xt(mt, 17, () => e(ce).panels, (_t) => _t.x, (_t, $) => {
          var ke = Zg();
          let Fe, et;
          var bt = f(ke);
          {
            var wt = (dt) => {
              const Rt = /* @__PURE__ */ W(() => be(e($)));
              var Le = Jg(), me = Je(Le), Re = f(me), Ve = f(Re), Ne = h(Re, 2);
              {
                var ft = (ot) => {
                  var Et = fn();
                  N((ht) => L(Et, ht), [
                    () => [e(Rt).twin, e(Rt).keeping].filter(Boolean).join(", ")
                  ]), b(ot, Et);
                };
                X(Ne, (ot) => {
                  e($).w > 480 && ot(ft);
                });
              }
              var Tt = h(me, 2);
              {
                var it = (ot) => {
                  var Et = Vg(), ht = Je(Et), Ze = h(ht, 2), Qe = h(Ze, 2);
                  N(() => {
                    ht.disabled = e(Rt).best, Ze.disabled = e(Rt).all, Qe.disabled = e(Rt).none;
                  }), Z("click", ht, () => Q(e($).g)), Z("click", Ze, () => G(e($).g, !0)), Z("click", Qe, () => G(e($).g, !1)), b(ot, Et);
                };
                X(Tt, (ot) => {
                  e(Rt).several && ot(it);
                });
              }
              N(() => L(Ve, e(Rt).says)), b(dt, Le);
            };
            X(bt, (dt) => {
              e($).label && dt(wt);
            });
          }
          N(() => {
            Fe = Ge(ke, 1, "panel svelte-1bn1j5r", null, Fe, { first: e($).label, last: e($).last }), et = Ut(ke, "", et, {
              left: `${e($).x ?? ""}px`,
              width: `${e($).w ?? ""}px`,
              height: `${e($).h ?? ""}px`
            });
          }), b(_t, ke);
        });
        var St = h(mt, 2);
        xt(St, 17, () => e(ce).tiles, (_t) => _t.twin ? `twin ${_t.x}` : e(c)[_t.index].s, (_t, $) => {
          var ke = Zn(), Fe = Je(ke);
          {
            var et = (wt) => {
              var dt = Qg();
              let Rt;
              var Le = f(dt);
              N(() => {
                Rt = Ut(dt, "", Rt, {
                  left: `${e($).x ?? ""}px`,
                  top: `${e($).y ?? ""}px`,
                  width: `${e($).w ?? ""}px`,
                  height: `${e($).h ?? ""}px`
                }), ve(Le, "src", `/t/${e($).twin.s ?? ""}.webp?now`);
              }), b(wt, dt);
            }, bt = (wt) => {
              const dt = /* @__PURE__ */ W(() => e(c)[e($).index]);
              {
                let Rt = /* @__PURE__ */ W(() => e(T).has(e(dt).s)), Le = /* @__PURE__ */ W(() => e(_) && e(d) === e($).index);
                Dg(wt, {
                  get shot() {
                    return e(dt);
                  },
                  get box() {
                    return e($);
                  },
                  get kept() {
                    return e(o)[e(dt).s];
                  },
                  get best() {
                    return e(Rt);
                  },
                  get focused() {
                    return e(Le);
                  },
                  onopen: () => Y(e($).index),
                  onflip: () => fe([[e(dt), !e(o)[e(dt).s]]]),
                  onmenu: (me) => {
                    me.preventDefault(), g(d, e($).index, !0), g(p, { x: me.clientX, y: me.clientY, shot: e(dt) });
                  }
                });
              }
            };
            X(Fe, (wt) => {
              e($).twin ? wt(et) : wt(bt, -1);
            });
          }
          b(_t, ke);
        }), N(() => ut = Ut(Oe, "", ut, {
          top: `${e(ce).top ?? ""}px`,
          height: `${e(ce).height ?? ""}px`
        })), b(He, Oe);
      }, yt = (He) => {
        var Oe = ep();
        let ut;
        var mt = f(Oe), St = h(mt), _t = f(St);
        N(
          ($, ke) => {
            ut = Ut(Oe, "", ut, { top: `${e(ce).top ?? ""}px` }), L(mt, `${$ ?? ""} `), L(_t, ke);
          },
          [
            () => ei(e(ce).day),
            () => we(e(ce).indices)
          ]
        ), b(He, Oe);
      };
      X(De, (He) => {
        e(ce).tiles ? He(pt) : He(yt, -1);
      });
    }
    b(le, Ce);
  });
  var ct = h(Ye, 2);
  {
    var st = (le) => {
      var ce = tp(), Ce = f(ce);
      N(() => L(Ce, e(u) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), b(le, ce);
    };
    X(ct, (le) => {
      e(l) && !e(c).length && le(st);
    });
  }
  var At = h(Ee, 2);
  {
    var Ie = (le) => {
      var ce = ap(), Ce = f(ce);
      {
        var De = (wt) => {
          var dt = np(), Rt = f(dt);
          N(() => L(Rt, e(i) || a())), b(wt, dt);
        };
        X(Ce, (wt) => {
          (e(i) || a()) && wt(De);
        });
      }
      var pt = h(Ce, 2), yt = f(pt);
      let He;
      var Oe = h(f(yt)), ut = f(Oe), mt = h(Oe, 4);
      let St;
      var _t = f(mt), $ = h(yt, 2), ke = h($, 2), Fe = h(ke, 2), et = h(Fe, 2), bt = f(et);
      An(pt, (wt) => Rn?.(wt)), N(
        (wt, dt, Rt) => {
          He = Ut(yt, "", He, wt), L(ut, dt), St = Ge(mt, 1, "svelte-1bn1j5r", null, St, { some: e(j).discarding }), L(_t, Rt), Fe.disabled = !e(w).length, et.disabled = !e(l), L(bt, e(E) ? `Add ${e(E)}` : "Finish");
        },
        [
          () => ({ "--digits": `${gt(e(s).length).length ?? ""}ch` }),
          () => gt(e(j).keeping),
          () => gt(e(j).discarding)
        ]
      ), Z("click", $, () => g(k, "cancel")), Z("click", ke, () => g(k, "keys")), Z("click", Fe, q), Z("click", et, () => g(k, "add")), b(le, ce);
    };
    X(At, (le) => {
      (e(l) || e(i)) && le(Ie);
    });
  }
  var $e = h(At, 2);
  {
    var ge = (le) => {
      {
        let ce = /* @__PURE__ */ W(() => pe(e(p).shot));
        Ri(le, {
          get x() {
            return e(p).x;
          },
          get y() {
            return e(p).y;
          },
          get items() {
            return e(ce);
          },
          onclose: () => g(p, null)
        });
      }
    };
    X($e, (le) => {
      e(p) && le(ge);
    });
  }
  var xe = h($e, 2);
  {
    var Ae = (le) => {
      const ce = /* @__PURE__ */ W(() => e(D).get(e(c)[e(d)].g));
      {
        let Ce = /* @__PURE__ */ W(() => e(T).has(e(c)[e(d)].s));
        Gg(le, {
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
            return e(Ce);
          },
          get group() {
            return e(ce);
          },
          ongo: (De) => Se(e(d) + De),
          onflip: () => fe([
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
    X(xe, (le) => {
      e(m) && e(c)[e(d)] && le(Ae);
    });
  }
  var Be = h(xe, 2);
  {
    var nt = (le) => {
      {
        let ce = /* @__PURE__ */ W(() => e(E) ? `Add ${e(E)}?` : "Finish without adding any?"), Ce = /* @__PURE__ */ W(() => e(E) ? `Add ${e(E)}` : "Finish");
        Sl(le, {
          get title() {
            return e(ce);
          },
          get yes() {
            return e(Ce);
          },
          onno: () => g(k, ""),
          onyes: async () => {
            g(k, ""), await oe, t.onadd();
          },
          children: (De, pt) => {
            var yt = rp(), He = f(yt);
            {
              var Oe = (ke) => {
                var Fe = pc(), et = f(Fe);
                N((bt) => L(et, `${bt ?? ""} will be copied into the library.`), [() => Qn(e(j).bytes)]), b(ke, Fe);
              };
              X(He, (ke) => {
                e(E) && ke(Oe);
              });
            }
            var ut = h(He, 2);
            {
              var mt = (ke) => {
                var Fe = pc(), et = f(Fe);
                N((bt) => L(et, `The ${bt ?? ""} discarded will be remembered as turned down.`), [() => gt(e(j).discarding)]), b(ke, Fe);
              };
              X(ut, (ke) => {
                e(j).discarding && ke(mt);
              });
            }
            var St = h(ut, 2), _t = h(f(St)), $ = f(_t);
            N(
              (ke) => {
                ve(_t, "title", t.batch.source), L($, ke);
              },
              [() => fl(t.batch.source)]
            ), b(De, yt);
          },
          $$slots: { default: !0 }
        });
      }
    }, lt = (le) => {
      Sl(le, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => g(k, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (ce, Ce) => {
          var De = sp();
          b(ce, De);
        },
        $$slots: { default: !0 }
      });
    }, kt = (le) => {
      Sl(le, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => g(k, ""),
        onyes: () => g(k, ""),
        children: (ce, Ce) => {
          var De = ip(), pt = Je(De);
          xt(
            pt,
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
            ([yt, He]) => yt,
            (yt, He) => {
              var Oe = /* @__PURE__ */ W(() => ls(He, 2));
              let ut = () => e(Oe)[0], mt = () => e(Oe)[1];
              var St = lp(), _t = Je(St);
              xt(_t, 20, () => ut().split(" "), (Fe) => Fe, (Fe, et) => {
                var bt = op(), wt = f(bt);
                N(() => L(wt, et)), b(Fe, bt);
              });
              var $ = h(_t, 2), ke = f($);
              N(() => L(ke, mt())), b(yt, St);
            }
          ), b(ce, De);
        },
        $$slots: { default: !0 }
      });
    };
    X(Be, (le) => {
      e(k) === "add" ? le(nt) : e(k) === "cancel" ? le(lt, 1) : e(k) === "keys" && le(kt, 2);
    });
  }
  N(() => {
    Me = Ut(Ee, "", Me, { "padding-top": `${e(O) + 30}px` }), Ue = Ut(Ye, "", Ue, { height: `${e(z).height ?? ""}px` });
  }), Wh("y", () => e(S), (le) => g(S, le, !0)), ud("innerHeight", (le) => g(R, le, !0)), Z("pointermove", Ye, _e), Nr(Ye, "clientWidth", (le) => g(x, le)), b(n, Xe), Dt();
}
jt(["click", "pointermove"]);
var dp = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), fp = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), hp = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), vp = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function gp(n, t) {
  It(t, !0);
  let a = se(t, "error", 3, ""), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(
    null
    // until the first answer
  ), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(""), i = /* @__PURE__ */ J(""), u = /* @__PURE__ */ J(void 0);
  async function c() {
    g(s, (await Ea.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  mn(() => {
    c();
    const v = setInterval(c, 4e3);
    return () => clearInterval(v);
  });
  async function d() {
    g(o, !0), g(i, "");
    try {
      const v = (await Ea.pick()).path;
      v && (g(r, v, !0), await Lr(), e(
        u
        // Enter is all that is left to press
      ).focus());
    } catch (v) {
      g(i, v.message, !0);
    } finally {
      g(o, !1);
    }
  }
  async function _(v) {
    g(l, v, !0), g(i, ""), await t.onscan(v), g(l, "");
  }
  Ai(n, {
    title: "Where are the new photos?",
    children: (v, m) => {
      var k = vp(), w = h(Je(k), 2);
      xt(
        w,
        17,
        () => e(s) ?? [],
        (E) => E.path,
        (E, C) => {
          var I = dp(), K = h(f(I), 2), H = f(K), ee = f(H), V = h(H, 2), oe = f(V), ne = h(K, 2), fe = f(ne);
          N(
            (q, G) => {
              I.disabled = !!e(l), ve(I, "title", e(C).path), L(ee, e(C).label || "Card"), L(oe, `${q ?? ""} · ${G ?? ""} on it`), L(fe, e(l) === e(C).path ? "Starting…" : "Find new photos");
            },
            [
              () => fl(e(C).path, 40),
              () => Qn(e(C).used)
            ]
          ), Z("click", I, () => _(e(C).path)), b(E, I);
        },
        (E) => {
          var C = fp(), I = f(C);
          N(() => L(I, e(s) ? "Put a card in and it will show up here." : "")), b(E, C);
        }
      );
      var p = h(w, 2), x = h(f(p), 2), S = f(x);
      ll(S, !0);
      var R = h(S, 2), O = f(R), D = h(R, 2);
      let T;
      var z = f(D);
      Un(D, (E) => g(u, E), () => e(u));
      var F = h(p, 2);
      {
        var j = (E) => {
          var C = hp(), I = f(C);
          N(() => L(I, e(i) || a())), b(E, C);
        };
        X(F, (E) => {
          (e(i) || a()) && E(j);
        });
      }
      N(
        (E, C) => {
          ve(S, "title", e(r)), R.disabled = e(o), L(O, e(o) ? "Choosing…" : "Choose…"), T = Ge(D, 1, "menu", null, T, E), D.disabled = C, L(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Ot("submit", p, (E) => {
        E.preventDefault(), _(e(r));
      }), hs(S, () => e(r), (E) => g(r, E)), Z("click", R, d), b(v, k);
    },
    $$slots: { default: !0 }
  }), Dt();
}
jt(["click"]);
var pp = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), mp = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), _p = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), bp = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), wp = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), yp = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), xp = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), kp = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Sp = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Mp = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Ep(n, t) {
  It(t, !0);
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
  ], s = /* @__PURE__ */ W(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ W(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ W(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ W(() => e(l) ? e(o).indexOf(e(l).step) : 0), u = /* @__PURE__ */ W(() => e(l)?.step === "reading" || e(l)?.step === "copying"), c = (k) => e(u) ? Qn(k) : gt(k), d = /* @__PURE__ */ W(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), _ = /* @__PURE__ */ W(() => e(d) > 0.05 ? lg(e(l).left) : ""), v = /* @__PURE__ */ W(() => r.filter(([k]) => k === "new" || t.batch?.counts[k])), m = /* @__PURE__ */ W(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ W(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Ai(n, {
      get title() {
        return e(k);
      },
      children: (w, p) => {
        var x = Mp(), S = Je(x), R = f(S), O = h(S, 2);
        {
          var D = (T) => {
            var z = Sp(), F = Je(z);
            vo(F, () => e(i), (q) => {
              var G = pp();
              let Q;
              var Y = f(G);
              let pe;
              N(
                (Se) => {
                  Q = Ge(G, 1, "track svelte-1p70u5a", null, Q, { unknown: t.running && !e(d) }), ve(G, "aria-label", a[e(o)[e(i)]]), ve(G, "aria-valuenow", Se), pe = Ut(Y, "", pe, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), b(q, G);
            });
            var j = h(F, 2), E = f(j), C = f(E), I = h(E, 2), K = f(I), H = h(j, 2);
            xt(H, 22, () => e(o), (q) => q, (q, G, Q) => {
              var Y = _p();
              let pe;
              var Se = f(Y), de = f(Se);
              {
                var ue = (We) => {
                  var te = mp();
                  b(We, te);
                };
                X(de, (We) => {
                  e(Q) < e(i) && We(ue);
                });
              }
              var _e = h(Se);
              N(() => {
                ve(Y, "aria-current", e(Q) === e(i) ? "step" : void 0), pe = Ge(Y, 1, "svelte-1p70u5a", null, pe, {
                  done: e(Q) < e(i),
                  now: e(Q) === e(i),
                  still: !t.running
                }), L(_e, ` ${a[G] ?? ""}`);
              }), b(q, Y);
            });
            var ee = h(H, 2);
            {
              var V = (q) => {
                var G = wp(), Q = f(G), Y = f(Q), pe = f(Y), Se = h(Y), de = f(Se), ue = h(Q, 2);
                xt(ue, 17, () => e(v), ([_e, We]) => _e, (_e, We) => {
                  var te = /* @__PURE__ */ W(() => ls(e(We), 2));
                  let we = () => e(te)[0], ie = () => e(te)[1];
                  var be = bp(), Xe = f(be), rt = f(Xe), Ee = h(Xe), Me = f(Ee);
                  N(
                    (Ye) => {
                      Ge(be, 1, cl(we()), "svelte-1p70u5a"), L(rt, Ye), L(Me, ie());
                    },
                    [
                      () => t.batch?.files ? gt(t.batch.counts[we()] ?? 0) : "–"
                    ]
                  ), b(_e, be);
                }), N(
                  (_e, We) => {
                    L(pe, _e), L(de, `found${We ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? gt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Qn(t.batch.bytes)}` : ""
                  ]
                ), b(q, G);
              };
              X(ee, (q) => {
                e(s) || q(V);
              });
            }
            var oe = h(ee, 2);
            {
              var ne = (q) => {
                var G = yp(), Q = h(f(G), 2);
                Z("click", Q, function(...Y) {
                  t.onstop?.apply(this, Y);
                }), b(q, G);
              }, fe = (q) => {
                var G = kp(), Q = f(G);
                let Y;
                var pe = f(Q), Se = h(Q, 2);
                {
                  var de = (_e) => {
                    var We = xp();
                    Z("click", We, function(...te) {
                      t.oncancel?.apply(this, te);
                    }), b(_e, We);
                  };
                  X(Se, (_e) => {
                    e(s) || _e(de);
                  });
                }
                var ue = h(Se, 2);
                N(
                  (_e) => {
                    Y = Ge(Q, 1, "svelte-1p70u5a", null, Y, _e), L(pe, e(m));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(m)) })
                  ]
                ), Z("click", ue, function(..._e) {
                  t.oncontinue?.apply(this, _e);
                }), b(q, G);
              };
              X(oe, (q) => {
                t.running ? q(ne) : q(fe, -1);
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
          X(O, (T) => {
            t.running !== "drop" && T(D);
          });
        }
        N(
          (T) => {
            ve(S, "title", t.batch?.source), L(R, `${T ?? ""} `);
          },
          [
            () => t.batch ? fl(t.batch.source, 72) : ""
          ]
        ), b(w, x);
      },
      $$slots: { default: !0 }
    });
  }
  Dt();
}
jt(["click"]);
var Tp = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), Ap = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Rp = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Pp(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ J(Ft(localStorage.getItem(s)));
  const l = /* @__PURE__ */ W(() => e(a)?.batch ?? null), i = /* @__PURE__ */ W(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function u() {
    try {
      g(a, await Ea.status(), !0), g(r, "");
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
  }), mn(() => {
    let w = 0;
    const p = async () => {
      (e(a) === null || e(a).running || !e(r)) && await u(), w = setTimeout(p, e(a)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(w);
  });
  function d() {
    g(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var _ = Zn(), v = Je(_);
  {
    var m = (w) => {
      {
        let p = /* @__PURE__ */ W(() => e(a).error || e(r));
        up(w, {
          get batch() {
            return e(l);
          },
          onadd: () => c(Ea.add),
          oncancel: () => c(Ea.drop),
          get error() {
            return e(p);
          }
        });
      }
    }, k = (w) => {
      var p = Rp(), x = Je(p);
      Mo(x, {});
      var S = h(x, 2), R = f(S);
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
              onscan: (C) => c(() => Ea.scan(C)),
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
              onstop: () => c(Ea.stop),
              oncontinue: () => c(() => e(i) === "adding" ? Ea.add() : Ea.scan()),
              oncancel: () => c(Ea.drop)
            });
          }
        };
        X(R, (j) => {
          e(a) === null ? j(O) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? j(T, 2) : e(i) === "done" && !e(a).running ? j(z, 3) : j(F, -1) : j(D, 1);
        });
      }
      b(w, p);
    };
    X(v, (w) => {
      e(i) === "review" && !e(a).running ? w(m) : w(k, -1);
    });
  }
  b(n, _), Dt();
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
      (o) => ph(s, "change", o)
    );
  }
}
const Fs = "G:\\photos", mc = [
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
      value: t ? `${Fs}\\${t}\\${n.key}` : `${Fs}\\${n.key}`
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
  const a = n.slice(0, t), r = Fs.toLowerCase();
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
const Po = (n, t = Xt, a = Xt, r = Xt, s = Xt) => {
  var o = Dp(), l = f(o), i = f(l), u = h(l, 2), c = f(u), d = f(c), _ = h(c, 2), v = f(_);
  N(
    (m, k) => {
      Ge(l, 1, cl(t()), "svelte-1vgp6n7"), L(i, a()), L(d, m), L(v, k);
    },
    [
      () => r() === void 0 ? "…" : gt(r()),
      () => r() === void 0 ? "" : Qn(s())
    ]
  ), b(n, o);
};
var Dp = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), jp = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function Fp(n, t) {
  It(t, !0);
  let a = se(t, "counts", 3, null), r = se(t, "files", 3, null), s = se(t, "filesAt", 3, null), o = se(t, "stale", 3, !1), l = se(t, "busy", 3, !1);
  const i = /* @__PURE__ */ W(() => r() === "loading");
  var u = jp(), c = f(u);
  let d;
  var _ = h(f(c), 2), v = f(_);
  Po(v, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var m = h(v, 2);
  Po(m, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = h(c, 2), w = h(f(k), 2), p = f(w);
  let x;
  var S = f(p);
  Po(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var R = h(S, 2);
  Po(R, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var O = h(p, 2), D = f(O), T = h(w, 2);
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
    X(F, (K) => {
      e(i) ? K(j) : o() ? K(E, 1) : r() ? K(C, 2) : K(I, -1);
    });
  }
  N(() => {
    d = Ge(c, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = Ge(p, 1, "svelte-1vgp6n7", null, x, { outdated: o() || e(i) }), O.disabled = e(i), L(D, e(i) ? "Counting…" : "Recount"), z = Ge(T, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), Z("click", O, function(...K) {
    t.onfiles?.apply(this, K);
  }), b(n, u), Dt();
}
jt(["click"]);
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
var qp = /* @__PURE__ */ M('<span class="badge"> </span>'), Wp = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Yp = /* @__PURE__ */ M('<button class="link">Name people</button>'), Up = /* @__PURE__ */ M('<button class="link">Share</button>'), Kp = /* @__PURE__ */ M('<button class="link">Clear</button>'), Gp = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Xp = /* @__PURE__ */ M('<span class="n"> </span>'), Vp = /* @__PURE__ */ M('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Jp = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), Zp = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Qp = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Rd(n, t) {
  It(t, !0);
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
  let u = /* @__PURE__ */ J(Ft(bc)), c = /* @__PURE__ */ J("");
  const d = (O) => r()[O] ?? [], _ = /* @__PURE__ */ W(() => a().find((O) => O.name === e(u)) ?? a().find((O) => d(O.name).length > 0) ?? a().find(({ one: O, options: D }) => !O && D.length > 3) ?? // a list worth a look
  a()[0]), v = /* @__PURE__ */ W(() => e(c).trim().toLowerCase().split(/\s+/)), m = /* @__PURE__ */ W(() => (e(_)?.options ?? []).filter((O) => e(v).every((D) => O.label.toLowerCase().includes(D))));
  function k(O) {
    g(u, bc = O, !0), g(c, "");
  }
  function w(O) {
    O.key !== "Escape" || !e(c) || (O.preventDefault(), O.stopPropagation(), g(c, ""));
  }
  var p = Qp(), x = f(p);
  xt(x, 23, a, (O) => O.name, (O, D, T, z) => {
    const F = /* @__PURE__ */ W(() => d(e(D).name).length);
    var j = Wp();
    let E;
    var C = f(j), I = f(C), K = h(C, 2);
    {
      var H = (ee) => {
        var V = qp(), oe = f(V);
        N(() => L(oe, e(F))), b(ee, V);
      };
      X(K, (ee) => {
        e(F) && ee(H);
      });
    }
    N(
      (ee) => {
        E = Ge(j, 1, "item kind svelte-19tg5h7", null, E, ee), ve(j, "aria-selected", e(D) === e(_)), ve(j, "data-current", e(D) === e(_)), L(I, e(D).title);
      },
      [
        () => ({
          here: e(D) === e(_),
          starts: i(e(T))
        })
      ]
    ), Z("click", j, () => k(e(D).name)), b(O, j);
  });
  var S = h(x, 2);
  {
    var R = (O) => {
      var D = Zp(), T = f(D), z = f(T), F = f(z), j = h(z, 2);
      {
        var E = (ne) => {
          var fe = Yp();
          Z("click", fe, () => location.assign("/people")), b(ne, fe);
        }, C = (ne) => {
          var fe = Up();
          Z("click", fe, () => location.assign("/accounts")), b(ne, fe);
        };
        X(j, (ne) => {
          e(_).name === "person" && !xn ? ne(E) : e(_).name === "person" && go && ne(C, 1);
        });
      }
      var I = h(j, 2);
      {
        var K = (ne) => {
          var fe = Kp();
          Z("click", fe, () => s()(e(_).name, [])), b(ne, fe);
        }, H = /* @__PURE__ */ W(() => d(e(_).name).length);
        X(I, (ne) => {
          e(H) && ne(K);
        });
      }
      var ee = h(T, 2);
      {
        var V = (ne) => {
          var fe = Gp();
          N(() => ve(fe, "aria-label", `Search ${e(_).title ?? ""}`)), Z("keydown", fe, w), hs(fe, () => e(c), (q) => g(c, q)), b(ne, fe);
        };
        X(ee, (ne) => {
          e(_).options.length > o && ne(V);
        });
      }
      var oe = h(ee, 2);
      xt(
        oe,
        21,
        () => e(m),
        (ne) => ne.value,
        (ne, fe) => {
          const q = /* @__PURE__ */ W(() => Bp(e(_), r(), e(fe).value));
          var G = Vp();
          let Q;
          var Y = f(G), pe = h(Y, 2), Se = f(pe), de = h(pe, 2);
          {
            var ue = (_e) => {
              var We = Xp(), te = f(We);
              N((we) => L(te, we), [() => gt(e(fe).count)]), b(_e, We);
            };
            X(de, (_e) => {
              e(fe).count !== null && _e(ue);
            });
          }
          N(() => {
            Q = Ge(G, 1, "item", null, Q, { on: e(q) }), ve(G, "role", e(_).one ? "radio" : "checkbox"), ve(G, "aria-checked", e(q)), ve(G, "title", e(fe).label), Ge(Y, 1, cl(e(_).one ? "tickmark" : "box")), L(Se, e(fe).label);
          }), Z("click", G, () => s()(e(_).name, Hp(e(_), r(), e(fe).value))), b(ne, G);
        },
        (ne) => {
          var fe = Jp(), q = f(fe);
          N((G) => L(q, G), [
            () => e(c) ? `Nothing matches “${e(c).trim()}”` : "Nothing here"
          ]), b(ne, fe);
        }
      ), N(() => {
        ve(D, "aria-label", e(_).title), L(F, e(_).title), ve(oe, "role", e(_).one ? "radiogroup" : null), ve(oe, "aria-label", e(_).one ? e(_).title : null);
      }), b(O, D);
    };
    X(S, (O) => {
      e(_) && O(R);
    });
  }
  b(n, p), Dt();
}
jt(["click", "keydown"]);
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
var r1 = /* @__PURE__ */ M('<button class="link">Reset</button>'), s1 = /* @__PURE__ */ M('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), o1 = /* @__PURE__ */ M('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), l1 = /* @__PURE__ */ M('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Od(n, t) {
  It(t, !0);
  let a = se(t, "groups", 19, () => []), r = se(t, "mix", 19, () => ({})), s = se(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ J(Ft({ ...r() }));
  const l = md((x) => s()(x), 220);
  Kh(() => l.now(Hi(e(o))));
  const i = /* @__PURE__ */ W(() => a().flatMap((x) => x.sliders));
  function u(x, S) {
    g(o, e1(e(o), x, S), !0), l(Hi(e(o)));
  }
  function c(x) {
    g(o, x, !0), l.now(x);
  }
  var d = l1(), _ = f(d), v = h(f(_), 2), m = h(v, 2);
  {
    var k = (x) => {
      var S = r1();
      Z("click", S, () => c({})), b(x, S);
    }, w = /* @__PURE__ */ W(() => zd(e(o)));
    X(m, (x) => {
      e(w) && x(k);
    });
  }
  var p = h(_, 2);
  xt(p, 21, a, (x) => x.title, (x, S) => {
    var R = o1(), O = f(R), D = f(O), T = h(O, 2);
    xt(T, 17, () => e(S).sliders, (z) => z.name, (z, F) => {
      const j = /* @__PURE__ */ W(() => $p(e(o), e(F)));
      var E = s1();
      let C;
      var I = f(E), K = f(I), H = h(I, 2);
      let ee;
      var V = f(H);
      N(
        (oe) => {
          ve(E, "title", e(F).about), C = Ge(E, 1, "svelte-1t49skv", null, C, { moved: e(F).name in e(o) }), L(K, e(F).label), ee = Ut(H, "", ee, { "--at": (e(j) + 100) / 200 }), hr(V, e(j)), ve(V, "aria-label", e(F).label), ve(V, "aria-valuetext", oe);
        },
        [
          () => e(j) === 0 ? "Not counted" : `${Math.abs(e(j))}% ${e(j) < 0 ? "less" : "more"}`
        ]
      ), Z("input", V, (oe) => u(e(F), oe.currentTarget.valueAsNumber)), Z("dblclick", V, () => u(e(F), e(F).start)), b(z, E);
    }), N(() => L(D, e(S).title)), b(x, R);
  }), Z("click", v, () => c(t1(e(i)))), b(n, d), Dt();
}
jt(["click", "input", "dblclick"]);
var i1 = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function eo(n, t) {
  It(t, !0);
  let a = se(t, "left", 3, 0), r = /* @__PURE__ */ J(null);
  mn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = i1();
  let o;
  var l = f(s);
  So(l, () => t.children), Un(s, (i) => g(r, i), () => e(r)), An(s, (i) => Rn?.(i)), N(() => {
    ve(s, "aria-label", t.label), o = Ut(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Z("keydown", s, function(...i) {
    hl?.apply(this, i);
  }), ya(1, s, () => Zo, () => ({ duration: 180 })), ya(2, s, () => Zo, () => ({ duration: 110 })), b(n, s), Dt();
}
jt(["keydown"]);
var c1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), u1 = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), d1 = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), f1 = /* @__PURE__ */ M("<!> <!>", 1), h1 = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), v1 = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Cd(n, t) {
  It(t, !0);
  let a = se(t, "offered", 3, null), r = se(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = se(t, "none", 3, !1), o = se(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ W(() => a()?.levels ?? []), i = /* @__PURE__ */ W(() => t.stacking.level ?? a()?.default);
  let u = /* @__PURE__ */ J(null);
  function c(R) {
    const O = { ...t.stacking, ...R };
    r().photos > 0 ? g(u, O, !0) : o()(O);
  }
  function d(R) {
    R !== e(i) && c({ level: R === a().default ? null : R });
  }
  var _ = v1(), v = f(_), m = h(f(v), 2);
  let k;
  var w = h(v, 2);
  {
    var p = (R) => {
      var O = f1(), D = Je(O);
      {
        var T = (j) => {
          var E = u1(), C = h(f(E), 2);
          xt(C, 21, () => e(l), (H) => H.value, (H, ee) => {
            var V = c1();
            let oe;
            var ne = f(V);
            N(() => {
              oe = Ge(V, 1, "segment", null, oe, { on: e(ee).value === e(i) }), ve(V, "aria-checked", e(ee).value === e(i)), L(ne, e(ee).label);
            }), Z("click", V, () => d(e(ee).value)), b(H, V);
          });
          var I = h(C, 2), K = f(I);
          N((H) => L(K, H), [
            () => e(l).find((H) => H.value === e(i))?.hint ?? ""
          ]), b(j, E);
        };
        X(D, (j) => {
          e(l).length && j(T);
        });
      }
      var z = h(D, 2);
      {
        var F = (j) => {
          var E = d1();
          b(j, E);
        };
        X(z, (j) => {
          s() && j(F);
        });
      }
      b(R, O);
    };
    X(w, (R) => {
      t.stacking.on && R(p);
    });
  }
  var x = h(w, 2);
  {
    var S = (R) => {
      var O = h1(), D = f(O), T = f(D), z = h(D, 2), F = f(z), j = h(F, 2);
      N(
        (E) => L(T, `This clears your selection of ${E ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => gt(r().photos)]
      ), Z("click", F, () => g(u, null)), Z("click", j, () => {
        const E = e(u);
        g(u, null), o()(E);
      }), b(R, O);
    };
    X(x, (R) => {
      e(u) && R(S);
    });
  }
  N(() => {
    ve(v, "aria-checked", t.stacking.on), k = Ge(m, 1, "switch", null, k, { on: t.stacking.on });
  }), Z("click", v, () => c({ on: !t.stacking.on })), b(n, _), Dt();
}
jt(["click"]);
var g1 = /* @__PURE__ */ M('<button class="item svelte-ii3ogz" data-item=""><img alt="" draggable="false" class="svelte-ii3ogz"/> <span class="name"> </span> <span class="n"> </span></button>'), p1 = /* @__PURE__ */ M('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function Ld(n, t) {
  It(t, !0);
  let a = se(t, "disabled", 3, !1);
  var r = p1(), s = h(f(r), 2);
  xt(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = g1(), u = f(i), c = h(u, 2), d = f(c), _ = h(c, 2), v = f(_);
    N(
      (m) => {
        i.disabled = a(), ve(u, "src", `/f/${e(l).face ?? ""}`), L(d, `Not ${e(l).name ?? ""}`), L(v, `${m ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => gt(e(l).photos)]
    ), Z("click", i, () => t.onnot(e(l))), b(o, i);
  }), b(n, r), Dt();
}
jt(["click"]);
var m1 = /* @__PURE__ */ M('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function _1(n, t) {
  It(t, !0);
  let a = se(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ J(null);
  const o = /* @__PURE__ */ W(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  mn(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = m1();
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
  }), Un(l, (c) => g(s, c), () => e(s)), An(l, (c) => Rn?.(c)), N(() => i = Ut(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), Z("keydown", l, function(...c) {
    hl?.apply(this, c);
  }), ya(1, l, () => js, () => ({ duration: 160 })), ya(2, l, () => js, () => ({ duration: 100 })), b(n, l), Dt();
}
jt(["keydown"]);
const Cn = 4, Ys = 220, Nd = 380, $o = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, xc = 384, b1 = 0.9;
function w1(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= xc ? !1 : Math.max(t, a) * r >= xc * b1;
}
const y1 = 3;
function Id(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return ($o[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function vl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Oi = 28, ri = 34, x1 = 24, el = 28, Dd = 14, kc = 6, k1 = 2, S1 = 0.375, M1 = 0.95, E1 = 2e-3, T1 = 0.01, A1 = 0.12, R1 = 960, P1 = 0.02, z1 = 800, O1 = 640, C1 = 1.5, L1 = 3, N1 = [1, 0.9, 0.8, 0.7], jd = 76, Sc = 48, Wn = (n) => n.t ?? 0;
function si(n, t, a) {
  return t === 0 || Wn(n[t]) !== Wn(n[t - 1]) ? !0 : Ir(n, t, a) !== Ir(n, t - 1, a);
}
const Ci = 8;
function Ir(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Ci && s < n.length && Wn(n[s]) === Wn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Mc = 2 ** 20;
function I1(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), u = new Int32Array(l.length), c = t > 0 && t < n.length && Wn(n[t]) !== Wn(n[t - 1]);
  let d = s && t > 0 && !c ? Ir(n, t - 1, s) : void 0;
  for (let v = t; v < n.length; v++) {
    const m = Math.round(vl(n[v]) * Mc) / Mc, k = s ? Ir(n, v, s) : d;
    l[v - t + 1] = l[v - t] + m, i[v - t + 1] = i[v - t] + m * Id(r, n[v]), u[v - t + 1] = u[v - t] + (k === d ? 0 : 1), d = k;
  }
  const _ = (v, m) => u[m - t] - u[v - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (v, m) => l[m - t] - l[v - t],
    /** How many days start from `a` up to `b`. */
    started: _,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (v) => _(v, v + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(v, m) {
      const k = _(v + 1, m), w = o ? (el + Cn) * _(v, m) + Dd * k : (Oi - Cn) * k;
      return (a - Cn * (m - v - 1) - w + i[m - t] - i[v - t]) / (l[m - t] - l[v - t]);
    }
  };
}
function D1(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const u = t - n, c = new Uint8Array(u);
  for (let w = n, p; w < t; w = p) {
    for (p = w + 1; p < t && !l(p); ) p++;
    (s || !l(w) || o(w, p) < a * M1) && c.fill(1, w - n, p - n);
  }
  const d = (w) => w === n || w === t || l(w) || c[w - n] === 1, _ = new Float64Array(u + 1).fill(1 / 0), v = new Int32Array(u + 1), m = new Uint8Array(u + 1);
  _[0] = 0;
  for (let w = n + 1; w <= t; w++) {
    if (!d(w)) continue;
    const p = w === t ? r : l(w), x = c[w - 1 - n];
    for (let S = w - 1; S >= n && !(c[S - n] !== x || x && !s && i(S + 1, w)); S--) {
      if (!d(S)) continue;
      const R = o(S, w);
      let O = Math.log(R / a) ** 2;
      if (R < a && O >= _[w - n]) break;
      let D = 0;
      if (R > a) {
        const z = E1 + (p ? T1 : A1) * (1 - a / R);
        w === t && !r ? O = 0 : !s && z < O && ([O, D] = [z, 1]);
      }
      s && !l(S) && i(S + 1, w) && (O += P1);
      const T = _[S - n] + O;
      T < _[w - n] && (_[w - n] = T, v[w - n] = S, m[w - n] = D);
    }
  }
  const k = [];
  for (let w = t; w > n; w = k[0].from) {
    const p = v[w - n];
    k.unshift({ from: p, to: w, height: o(p, w), short: m[w - n] === 1 });
  }
  return k;
}
function j1(n, t, a, r, s, o, l, i, u) {
  const c = r || !l ? n.length : n.length - Ci, d = I1(n, t, a, o, l, i), _ = a <= O1 && u >= Nd, v = _ ? a * C1 : u / (1 + S1 * u / a), m = _ ? a * L1 : z1, k = a <= R1;
  let w = t, p = t;
  for (; w < c; ) {
    for (; p < c && d.wide(w, p) * v < a * kc; ) p++;
    const x = d.wide(w, p) * v < a * kc;
    if (x && !r) break;
    const S = D1(w, p, v, x, k, d);
    x || (S.length = Math.max(1, S.length - k1));
    for (const R of S) {
      const O = R.short || R.height > m;
      s(R.from, R.to, Math.round(O ? v : R.height), O), w = R.to;
    }
  }
  return w;
}
function Bo(n, t, a, r, s, o, l = null, i = !1, u = Ys) {
  for (; ; ) {
    const c = a < t.length ? Wn(t[a]) : 0;
    let d = a;
    for (; d < t.length && Wn(t[d]) === c; ) d++;
    const _ = d < t.length, v = _ ? t.slice(0, d) : t;
    if (a = F1(n, v, a, r, _ || s, o, l, i, u * N1[c]), !_) return a;
  }
}
function F1(n, t, a, r, s, o, l, i, u) {
  const c = n[n.length - 1];
  let d = c ? c.top + c.height + Cn : 0;
  return j1(t, a, r, s, (v, m, k, w = !1) => {
    const p = [];
    for (let O = v; l && O < m; O++) {
      if (!si(t, O, l)) continue;
      const D = Ir(t, O, l), z = O === 0 || Wn(t[O]) !== Wn(t[O - 1]) ? void 0 : Ir(t, O - 1, l);
      p.push({ at: O, day: D, month: z === void 0 || D?.slice(0, 7) !== z?.slice(0, 7) });
    }
    const x = Wn(t[v]), S = x > 0 && (v === 0 || Wn(t[v - 1]) !== x), R = (p.length && !i ? ri + (v > 0 && !S ? x1 : 0) : 0) + (S ? jd : 0);
    n.push({ top: d + R, height: k, from: v, to: m, lead: R, loose: w, days: p, beside: i, part: S ? x : 0 }), d += R + k + Cn;
  }, o, l, i, u);
}
function mr(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += el + Cn + (l > n.from ? Dd : 0) : l > n.from && (o += Oi - Cn));
    const i = Id(r, t[l]), u = Math.round(vl(t[l]) * (n.height - i)), c = l === n.to - 1 && !n.loose && o + u > a * 0.8 ? a - o : u;
    s.push({ index: l, x: o, w: c, dy: i }), o += c + Cn;
  }
  return s;
}
function El(n, t, a, r) {
  const s = B1(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + jd - Sc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: Sc }, ...s];
}
function B1(n, t, a, r) {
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
function H1(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function oo(n, t) {
  return $o[n] ? H1(t, $o[n].steps.length) : [];
}
function Li(n, t, a, r) {
  const { steps: s, lean: o } = $o[n], l = Math.min(o, a * 0.1 / s.reduce((u, c) => u + c, 0));
  let i = 0;
  return s.slice(0, t).map((u, c) => {
    i += u;
    const d = 1 - 2 * i * l / a, _ = (v) => ({ y: -v - r * (1 - d) / 2, s: d });
    return { rest: _(i), open: _(i + y1 * (c + 1) / t) };
  });
}
function Tl(n, t, a, r, s) {
  const o = Gn(n, r.top, r.bottom);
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
function Gn(n, t, a) {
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
const Bs = [95, 125, 165, Ys, 290, Nd], Ni = Bs.flatMap((n, t) => t ? [Math.round(Math.sqrt(Bs[t - 1] * n)), n] : [n]);
function Ps(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Ni.reduce((a, r) => t(r) < t(a) ? r : a);
}
const mo = Bs[0], Ii = Bs[Bs.length - 1], Fd = "photos.zoom";
function uo(n, t, a = Bs) {
  const r = Ps(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Bd(n) {
  return 100 * Math.log(n / mo) / Math.log(Ii / mo);
}
function Hd(n) {
  return Math.round(mo * (Ii / mo) ** (n / 100));
}
function q1() {
  const n = Number(localStorage.getItem(Fd));
  return n >= mo && n <= Ii ? n : Ys;
}
function W1(n) {
  return localStorage.setItem(Fd, String(n)), n;
}
var Y1 = /* @__PURE__ */ M('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), U1 = /* @__PURE__ */ M('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Ec(n, t) {
  It(t, !0);
  const a = (_, v = Xt, m = Xt, k = Xt, w = Xt, p = Xt, x = Xt, S = Xt, R = Xt) => {
    const O = /* @__PURE__ */ W(() => uo(t.size, v()));
    var D = Y1(), T = f(D), z = f(T);
    N(() => {
      ve(D, "title", k()), ve(D, "aria-label", m()), ve(D, "aria-disabled", e(O) === null), ve(z, "x", w()), ve(z, "y", p()), ve(z, "width", x()), ve(z, "height", S()), ve(z, "rx", R());
    }), Z("click", D, () => e(O) !== null && t.onzoom(e(O))), b(_, D);
  }, r = /* @__PURE__ */ W(() => Bd(t.size));
  function s(_) {
    const v = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[_.key];
    if (!v) return;
    _.preventDefault();
    const m = uo(t.size, v, Ni);
    m !== null && t.onzoom(m);
  }
  var o = U1(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = h(l, 2);
  let u;
  var c = h(f(i), 6), d = h(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), N(
    (_) => {
      u = Ut(i, "", u, { "--at": e(r) / 100 }), ve(c, "aria-valuetext", `${_ ?? ""} pixels tall`), hr(c, e(r));
    },
    [() => Ps(t.size)]
  ), Z("keydown", c, s), Z("input", c, (_) => t.onzoom(Hd(_.currentTarget.valueAsNumber))), b(n, o), Dt();
}
jt(["click", "keydown", "input"]);
var K1 = /* @__PURE__ */ M('<span class="badge"> </span>'), G1 = /* @__PURE__ */ M("Filters<!>", 1), X1 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), V1 = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), J1 = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Z1 = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Q1 = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), $1 = /* @__PURE__ */ M("<div><!> <!></div>"), em = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), tm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), nm = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), am = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), rm = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), sm = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Accounts</span></button>'), om = /* @__PURE__ */ M('<!> <button class="item" data-item=""><span class="name">Sign out</span></button>', 1), lm = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), im = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), cm = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), um = /* @__PURE__ */ M("<button>Stack these</button>"), dm = /* @__PURE__ */ M('<button class="menu go"> </button>'), fm = /* @__PURE__ */ M('<span class="in svelte-zne36e"> </span>'), hm = /* @__PURE__ */ M('<button><span class="name svelte-zne36e"> </span> <!></button>'), vm = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), gm = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), pm = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), mm = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), _m = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function bm(n, t) {
  It(t, !0);
  const a = (Le, me = Xt, Re) => {
    let Ve = /* @__PURE__ */ bo(() => ui(Re?.(), !1));
    var Ne = X1();
    let ft;
    var Tt = f(Ne);
    {
      var it = (Ze) => {
        var Qe = fn();
        N(() => L(Qe, e(We))), b(Ze, Qe);
      }, ot = (Ze) => {
        var Qe = fn("Style");
        b(Ze, Qe);
      }, Et = (Ze) => {
        var Qe = G1(), Pt = h(Je(Qe));
        {
          var Kt = (Bt) => {
            var rn = K1(), un = f(rn);
            N(() => L(un, e(te))), b(Bt, rn);
          };
          X(Pt, (Bt) => {
            e(te) && Bt(Kt);
          });
        }
        b(Ze, Qe);
      }, ht = (Ze) => {
        var Qe = fn();
        N(() => L(Qe, i().on ? "Stacks" : "Stacks off")), b(Ze, Qe);
      };
      X(Tt, (Ze) => {
        me() === "sort" ? Ze(it) : me() === "mix" ? Ze(ot, 1) : me() === "filters" ? Ze(Et, 2) : Ze(ht, -1);
      });
    }
    N(() => {
      ft = Ge(Ne, 1, "menu svelte-zne36e", null, ft, { open: e(G) === me(), on: e(Ve) }), ve(Ne, "aria-expanded", e(G) === me());
    }), Z("click", Ne, (Ze) => Ye(me(), Ze)), b(Le, Ne);
  };
  let r = se(t, "facets", 3, null), s = se(t, "filters", 19, () => ({})), o = se(t, "sort", 3, "newest"), l = se(t, "dates", 3, null), i = se(t, "stacking", 19, () => ({ on: !1, level: null })), u = se(t, "total", 3, null), c = se(t, "tiles", 3, null), d = se(t, "stacked", 3, null), _ = se(t, "loading", 3, !1), v = se(t, "day", 3, null), m = se(t, "selecting", 3, !1), k = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = se(t, "onfilter", 3, () => {
  }), p = se(t, "onsort", 3, () => {
  }), x = se(t, "mixes", 3, null), S = se(t, "mix", 19, () => ({})), R = se(t, "onmix", 3, () => {
  }), O = se(t, "ondates", 3, () => {
  }), D = se(t, "onstack", 3, () => {
  }), T = se(t, "onzoom", 3, () => {
  }), z = se(t, "onclear", 3, () => {
  }), F = se(t, "onday", 3, () => {
  }), j = se(t, "onleaveday", 3, () => {
  }), E = se(t, "onselecting", 3, () => {
  }), C = se(t, "oncopy", 3, () => {
  }), I = se(t, "ondeselect", 3, () => {
  }), K = se(t, "onstackthese", 3, null), H = se(t, "ontakeout", 3, null), ee = se(t, "seeingOut", 3, !1), V = se(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), oe = se(t, "onnot", 3, () => {
  }), ne = se(t, "fixing", 3, !1), fe = se(t, "ontriage", 3, () => {
  }), q = se(t, "onsignout", 3, null), G = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), Q = /* @__PURE__ */ J(null), Y = /* @__PURE__ */ J(0), pe = /* @__PURE__ */ J(null);
  const Se = /* @__PURE__ */ W(() => c() ?? u()), de = /* @__PURE__ */ W(() => i().on ? d() ?? 0 : 0), ue = /* @__PURE__ */ W(() => Td(r(), s())), _e = /* @__PURE__ */ W(() => r()?.sorts ?? []), We = /* @__PURE__ */ W(() => e(_e).find((Le) => Le.value === o())?.label ?? o()), te = /* @__PURE__ */ W(() => Object.values(s()).reduce((Le, me) => Le + me.length, 0)), we = /* @__PURE__ */ W(() => Ad(e(ue), s()));
  function ie(Le) {
    w()(Le.dimension, s()[Le.dimension].filter((me) => me !== Le.value));
  }
  let be = /* @__PURE__ */ J(!1);
  const Xe = /* @__PURE__ */ W(() => e(G) === "filters" ? e(be) : e(we).length > 0), rt = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ee = /* @__PURE__ */ W(() => Math.min(rt[e(G)] ?? 0, e(Y))), Me = /* @__PURE__ */ W(() => Math.max(0, Math.min((e(pe)?.offsetLeft ?? 0) - 13, e(Y) - e(Ee))));
  function Ye(Le, me) {
    g(pe, me.currentTarget, !0), g(be, e(we).length > 0), g(G, e(G) === Le ? "" : Le, !0);
  }
  function Ue() {
    g(G, ""), e(pe)?.focus({ preventScroll: !0 });
  }
  function ct(Le) {
    Le.key === "Escape" && e(G) && Ue();
  }
  let st = /* @__PURE__ */ J(
    0
    // of the button the list of who is selected stands over
  );
  function At(Le) {
    const { left: me, width: Re } = Le.currentTarget.getBoundingClientRect();
    g(st, me + Re / 2), Ye("who", Le);
  }
  function Ie(Le) {
    g(G, ""), oe()(Le);
  }
  function $e(Le) {
    e(G) && !Le.target.closest(".popover, [aria-haspopup]") && g(G, "");
  }
  function ge(Le) {
    e(G) && !Le.target.closest(".popover, [aria-haspopup]") && g(G, "");
  }
  zt(() => {
    v()?.day, g(G, "");
  }), mn(() => {
    const Le = new ResizeObserver(([me]) => {
      const Re = Math.round(me.borderBoxSize?.[0]?.blockSize ?? me.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Re + "px");
    });
    return Le.observe(e(Q)), () => {
      Le.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var xe = _m();
  Ot("keydown", pn, ct), Ot("pointerdown", pn, $e), Ot("focusin", pn, ge);
  var Ae = Je(xe), Be = f(Ae), nt = f(Be);
  let lt;
  var kt = f(nt), le = f(kt), ce = f(le), Ce = h(le, 2), De = f(Ce), pt = h(Ce, 2);
  {
    var yt = (Le) => {
      var me = V1(), Re = h(Je(me), 2), Ve = f(Re), Ne = h(Re, 2), ft = f(Ne);
      N(
        (Tt) => {
          L(Ve, Tt), L(ft, e(de) === 1 ? "stack" : "stacks");
        },
        [() => gt(e(de))]
      ), b(Le, me);
    };
    X(pt, (Le) => {
      e(de) && Le(yt);
    });
  }
  An(nt, (Le) => Rn?.(Le));
  var He = h(Be, 2), Oe = f(He);
  let ut;
  var mt = f(Oe);
  {
    var St = (Le) => {
      var me = J1(), Re = Je(me), Ve = f(Re), Ne = h(Re, 2), ft = f(Ne), Tt = h(ft, 2), it = f(Tt), ot = h(Tt, 2), Et = h(Ne, 2), ht = f(Et);
      a(ht, () => "stacks", () => !i().on);
      var Ze = h(ht, 2);
      Ec(Ze, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var Qe = h(Ze, 2);
      Jl(Qe, {}), N(
        (Pt, Kt, Bt) => {
          ve(ft, "title", Pt), ft.disabled = !v().previous, L(it, Kt), ve(ot, "title", Bt), ot.disabled = !v().next;
        },
        [
          () => v().previous ? pr(v().previous) : "No earlier photos",
          () => pr(v().day),
          () => v().next ? pr(v().next) : "No later photos"
        ]
      ), Z("click", Ve, () => j()()), Z("click", ft, () => F()(v().previous)), Z("click", ot, () => F()(v().next)), b(Le, me);
    }, _t = (Le) => {
      var me = em(), Re = Je(me), Ve = f(Re);
      a(Ve, () => "sort");
      var Ne = h(Ve, 2);
      {
        var ft = (un) => {
          {
            let Jt = /* @__PURE__ */ W(() => zd(S()));
            a(un, () => "mix", () => e(Jt));
          }
        };
        X(Ne, (un) => {
          x() && un(ft);
        });
      }
      var Tt = h(Ne, 2);
      a(Tt, () => "filters", () => e(te) > 0);
      var it = h(Tt, 2);
      a(it, () => "stacks", () => !i().on);
      var ot = h(it, 2);
      let Et;
      var ht = h(ot, 2);
      {
        var Ze = (un) => {
          var Jt = $1();
          let dn;
          var Pn = f(Jt);
          xt(Pn, 17, () => e(we), (kn) => kn.dimension + " " + kn.value, (kn, hn) => {
            var zn = Z1(), Ha = f(zn), on = f(Ha);
            N(() => {
              ve(zn, "title", `${e(hn).title ?? ""}: ${e(hn).label ?? ""}`), ve(zn, "aria-label", `Remove ${e(hn).title ?? ""}: ${e(hn).label ?? ""}`), L(on, e(hn).label);
            }), Z("click", zn, () => ie(e(hn))), b(kn, zn);
          });
          var ga = h(Pn, 2);
          {
            var oa = (kn) => {
              var hn = Q1();
              Z("click", hn, () => z()()), b(kn, hn);
            };
            X(ga, (kn) => {
              e(we).length > 1 && kn(oa);
            });
          }
          N(() => dn = Ge(Jt, 1, "chips svelte-zne36e", null, dn, { waiting: !e(Xe) })), b(un, Jt);
        };
        X(ht, (un) => {
          (e(we).length || e(Xe)) && un(Ze);
        });
      }
      var Qe = h(Re, 2), Pt = f(Qe);
      Ec(Pt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var Kt = h(Pt, 2);
      Jl(Kt, {});
      var Bt = h(Kt, 2);
      let rn;
      N(() => {
        Et = Ge(ot, 1, "menu svelte-zne36e", null, Et, { on: m() }), ve(ot, "aria-checked", m()), rn = Ge(Bt, 1, "menu round svelte-zne36e", null, rn, { open: e(G) === "more" }), ve(Bt, "aria-expanded", e(G) === "more");
      }), Z("click", ot, () => E()(!m())), Z("click", Bt, (un) => Ye("more", un)), b(Le, me);
    };
    X(mt, (Le) => {
      v() ? Le(St) : Le(_t, -1);
    });
  }
  An(Oe, (Le) => Rn?.(Le));
  var $ = h(Oe, 2);
  {
    var ke = (Le) => {
      eo(Le, {
        label: "Sort",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Ee);
        },
        children: (me, Re) => {
          var Ve = rm(), Ne = Je(Ve);
          xt(Ne, 23, () => e(_e), (it) => it.value, (it, ot, Et) => {
            var ht = tm();
            let Ze;
            var Qe = f(ht), Pt = f(Qe);
            N(() => {
              Ze = Ge(ht, 1, "item svelte-zne36e", null, Ze, {
                pair: e(Et) > 0 && e(Et) % 2 === 0,
                on: e(ot).value === o()
              }), ve(ht, "aria-checked", e(ot).value === o()), ve(ht, "data-current", e(ot).value === o()), L(Pt, e(ot).label);
            }), Z("click", ht, () => {
              p()(e(ot).value), Ue();
            }), b(it, ht);
          });
          var ft = h(Ne, 2);
          {
            var Tt = (it) => {
              var ot = am(), Et = h(f(ot), 2);
              xt(Et, 21, () => Ti, (ht) => ht.value, (ht, Ze) => {
                var Qe = nm();
                let Pt;
                var Kt = f(Qe);
                N(() => {
                  Pt = Ge(Qe, 1, "segment", null, Pt, { on: e(Ze).value === l() }), ve(Qe, "aria-checked", e(Ze).value === l()), L(Kt, e(Ze).label);
                }), Z("click", Qe, () => O()(e(Ze).value)), b(ht, Qe);
              }), b(it, ot);
            };
            X(ft, (it) => {
              l() !== null && it(Tt);
            });
          }
          b(me, Ve);
        },
        $$slots: { default: !0 }
      });
    }, Fe = (Le) => {
      eo(Le, {
        label: "Style",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Ee);
        },
        children: (me, Re) => {
          Od(me, {
            get groups() {
              return x();
            },
            get mix() {
              return S();
            },
            get onmix() {
              return R();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, et = (Le) => {
      eo(Le, {
        label: "Filters",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Ee);
        },
        children: (me, Re) => {
          Rd(me, {
            get dimensions() {
              return e(ue);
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
    }, bt = (Le) => {
      eo(Le, {
        label: "Stacks",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Ee);
        },
        children: (me, Re) => {
          {
            let Ve = /* @__PURE__ */ W(() => r()?.stacking), Ne = /* @__PURE__ */ W(() => !_() && u() !== null && u() === c());
            Cd(me, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Ve);
              },
              get selected() {
                return k();
              },
              get none() {
                return e(Ne);
              },
              get onstack() {
                return D();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, wt = (Le) => {
      eo(Le, {
        label: "More",
        get left() {
          return e(Me);
        },
        get width() {
          return e(Ee);
        },
        children: (me, Re) => {
          var Ve = im(), Ne = f(Ve);
          {
            var ft = (it) => {
              var ot = om(), Et = Je(ot);
              {
                var ht = (Qe) => {
                  var Pt = sm();
                  Z("click", Pt, () => location.assign("/accounts")), b(Qe, Pt);
                };
                X(Et, (Qe) => {
                  go && Qe(ht);
                });
              }
              var Ze = h(Et, 2);
              Z("click", Ze, () => q()()), b(it, ot);
            }, Tt = (it) => {
              var ot = lm(), Et = Je(ot), ht = h(Et, 2), Ze = h(ht, 2), Qe = h(Ze, 2);
              Z("click", Et, () => location.assign("/add")), Z("click", ht, () => location.assign("/people")), Z("click", Ze, () => fe()()), Z("click", Qe, () => location.assign("/out")), b(it, ot);
            };
            X(Ne, (it) => {
              q() ? it(ft) : it(Tt, -1);
            });
          }
          b(me, Ve);
        },
        $$slots: { default: !0 }
      });
    };
    X($, (Le) => {
      e(G) === "sort" ? Le(ke) : e(G) === "mix" && x() ? Le(Fe, 1) : e(G) === "filters" ? Le(et, 2) : e(G) === "stacks" ? Le(bt, 3) : e(G) === "more" && Le(wt, 4);
    });
  }
  Un(Ae, (Le) => g(Q, Le), () => e(Q));
  var dt = h(Ae, 2);
  {
    var Rt = (Le) => {
      var me = mm(), Re = Je(me), Ve = f(Re);
      {
        var Ne = (ot) => {
          var Et = gm(), ht = Je(Et), Ze = f(ht), Qe = f(Ze), Pt = h(Ze, 2), Kt = f(Pt), Bt = h(Pt, 2);
          {
            var rn = (on) => {
              var Vt = cm(), Zt = h(Je(Vt), 2), $n = f(Zt), ea = h(Zt, 2), _n = f(ea);
              N(
                (la) => {
                  L($n, la), L(_n, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => gt(k().stacks)]
              ), b(on, Vt);
            };
            X(Bt, (on) => {
              k().stacks && on(rn);
            });
          }
          var un = h(ht, 2);
          {
            var Jt = (on) => {
              var Vt = um();
              let Zt;
              N(() => {
                Zt = Ge(Vt, 1, "menu", null, Zt, { go: !V().theirs }), Vt.disabled = ne();
              }), Z("click", Vt, () => K()()), b(on, Vt);
            };
            X(un, (on) => {
              K() && on(Jt);
            });
          }
          var dn = h(un, 2);
          {
            var Pn = (on) => {
              var Vt = dm(), Zt = f(Vt);
              N(() => {
                Vt.disabled = ne(), L(Zt, ee() ? "Put back" : "Take out");
              }), Z("click", Vt, () => H()()), b(on, Vt);
            };
            X(dn, (on) => {
              H() && on(Pn);
            });
          }
          var ga = h(dn, 2);
          {
            var oa = (on) => {
              const Vt = /* @__PURE__ */ W(() => {
                const { name: Kn, photos: je } = V().one;
                return { name: Kn, photos: je };
              });
              var Zt = hm();
              let $n;
              var ea = f(Zt), _n = f(ea), la = h(ea, 2);
              {
                var nr = (Kn) => {
                  var je = fm(), pa = f(je);
                  N((Dr) => L(pa, `in ${Dr ?? ""}`), [() => gt(e(Vt).photos)]), b(Kn, je);
                };
                X(la, (Kn) => {
                  e(Vt).photos < k().photos && Kn(nr);
                });
              }
              N(() => {
                $n = Ge(Zt, 1, "menu not svelte-zne36e", null, $n, { go: V().theirs }), Zt.disabled = ne(), ve(Zt, "title", `${e(Vt).name ?? ""} is in none of the selected photos`), L(_n, `Not ${e(Vt).name ?? ""}`);
              }), Z("click", Zt, () => Ie(V().one)), b(on, Zt);
            };
            X(ga, (on) => {
              V().one && on(oa);
            });
          }
          var kn = h(ga, 2);
          {
            var hn = (on) => {
              var Vt = vm();
              let Zt;
              var $n = f(Vt);
              {
                var ea = (_n) => {
                  var la = fn("Wrong person");
                  b(_n, la);
                };
                X($n, (_n) => {
                  V().one || _n(ea);
                });
              }
              N(() => {
                Zt = Ge(Vt, 1, "menu svelte-zne36e", null, Zt, { round: V().one, open: e(G) === "who" }), Vt.disabled = ne(), ve(Vt, "aria-label", V().one ? "Somebody else who is not in these" : null), ve(Vt, "aria-expanded", e(G) === "who");
              }), Z("click", Vt, At), b(on, Vt);
            };
            X(kn, (on) => {
              V().all.length > 1 && on(hn);
            });
          }
          var zn = h(kn, 2), Ha = h(zn, 2);
          N(
            (on) => {
              L(Qe, on), L(Kt, k().photos === 1 ? "photo" : "photos");
            },
            [() => gt(k().photos)]
          ), Z("click", zn, () => C()()), Z("click", Ha, () => I()()), b(ot, Et);
        }, ft = (ot) => {
          var Et = pm(), ht = h(Je(Et), 2);
          Z("click", ht, () => E()(!1)), b(ot, Et);
        };
        X(Ve, (ot) => {
          k().photos ? ot(Ne) : ot(ft, -1);
        });
      }
      An(Re, (ot) => Rn?.(ot));
      var Tt = h(Re, 2);
      {
        var it = (ot) => {
          _1(ot, {
            get x() {
              return e(st);
            },
            get people() {
              return V().all;
            },
            get disabled() {
              return ne();
            },
            onnot: Ie
          });
        };
        X(Tt, (ot) => {
          e(G) === "who" && V().all.length && ot(it);
        });
      }
      ya(1, Re, () => js, () => ({ duration: 180 })), ya(2, Re, () => js, () => ({ duration: 120 })), b(Le, me);
    };
    X(dt, (Le) => {
      m() && !v() && Le(Rt);
    });
  }
  N(
    (Le) => {
      lt = Ge(nt, 1, "glass lifts tally svelte-zne36e", null, lt, { paired: i().on, loading: _() }), ve(nt, "aria-busy", _()), L(ce, Le), L(De, e(Se) === 1 ? "photo" : "photos"), ut = Ge(Oe, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: e(Xe) });
    },
    [() => e(Se) === null ? "…" : gt(e(Se))]
  ), Nr(He, "clientWidth", (Le) => g(Y, Le)), b(n, xe), Dt();
}
jt(["click"]);
function wm(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function ym(n, { delay: t = 0, duration: a = 400, easing: r = wm, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", u = parseFloat(o[i]), c = s === "y" ? ["top", "bottom"] : ["left", "right"], d = c.map(
    (x) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${x[0].toUpperCase()}${x.slice(1)}`
    )
  ), _ = parseFloat(o[`padding${d[0]}`]), v = parseFloat(o[`padding${d[1]}`]), m = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), w = parseFloat(
    o[`border${d[0]}Width`]
  ), p = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (x) => `overflow: hidden;opacity: ${Math.min(x * 20, 1) * l};${i}: ${x * u}px;padding-${c[0]}: ${x * _}px;padding-${c[1]}: ${x * v}px;margin-${c[0]}: ${x * m}px;margin-${c[1]}: ${x * k}px;border-${c[0]}-width: ${x * w}px;border-${c[1]}-width: ${x * p}px;min-${i}: 0`
  };
}
var xm = /* @__PURE__ */ Vn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function zs(n, t) {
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
  var r = xm(), s = f(r);
  N(() => ve(s, "d", a[t.name])), b(n, r);
}
var km = /* @__PURE__ */ M('<span class="n"> </span>'), Sm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), Mm = /* @__PURE__ */ M('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), Em = /* @__PURE__ */ M('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), Tm = /* @__PURE__ */ M('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function Am(n, t) {
  It(t, !0), mn(() => t.onlook());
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
    ...(t.keeping.offers ?? []).map((v) => {
      const [m, k] = a[v.edge] ?? [`Up to ${v.edge} pixels`, "To zoom in further"];
      return { ...v, name: m, hint: k };
    })
  ]), s = /* @__PURE__ */ W(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ W(() => `${Qn(t.keeping.done)} of ${Qn(t.keeping.total)}`), l = /* @__PURE__ */ W(() => t.keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done."), i = /* @__PURE__ */ W(() => ({
    working: t.keeping.total ? `${e(o)}. ${e(l)}` : "Starting…",
    wifi: `${t.keeping.total ? `${e(o)}. ` : ""}Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: t.keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var u = Tm(), c = f(u);
  xt(c, 21, () => e(r), (v) => v.edge, (v, m) => {
    var k = Sm();
    let w;
    var p = f(k), x = f(p), S = h(x), R = f(S), O = h(p, 2);
    {
      var D = (T) => {
        var z = km(), F = f(z);
        N((j) => L(F, j), [() => Qn(e(m).bytes)]), b(T, z);
      };
      X(O, (T) => {
        e(m).bytes && T(D);
      });
    }
    N(() => {
      w = Ge(k, 1, "item svelte-1rx2grp", null, w, { on: e(m).edge === t.keeping.level }), ve(k, "aria-checked", e(m).edge === t.keeping.level), L(x, e(m).name), L(R, e(m).hint);
    }), Z("click", k, () => e(m).edge !== t.keeping.level && t.onkeep(e(m).edge)), b(v, k);
  });
  var d = h(c, 2);
  {
    var _ = (v) => {
      var m = Em(), k = f(m);
      {
        var w = (S) => {
          var R = Mm(), O = f(R);
          let D;
          N(() => D = Ut(O, "", D, { width: `${e(s) * 100}%` })), b(S, R);
        };
        X(k, (S) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && S(w);
        });
      }
      var p = h(k, 2), x = f(p);
      N(() => L(x, e(i))), b(v, m);
    };
    X(d, (v) => {
      t.keeping.level && e(i) && v(_);
    });
  }
  b(n, u), Dt();
}
jt(["click"]);
var Rm = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function Vr(n, t) {
  It(t, !0);
  let a = se(t, "slim", 3, !1), r = /* @__PURE__ */ J(null);
  mn(() => e(r).focus({ preventScroll: !0 }));
  function s(u, { duration: c }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return u.style.transformOrigin = `${t.from - u.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : c,
      css: (_) => {
        const v = (1 - _) ** 3;
        return `opacity: ${Math.min(1, _ * 1.6)}; transform: translateY(${10 * v}px) scale(${1 - 0.1 * v})`;
      }
    };
  }
  var o = Rm();
  let l;
  var i = f(o);
  So(i, () => t.children), Un(o, (u) => g(r, u), () => e(r)), An(o, (u) => Rn?.(u)), N(() => {
    l = Ge(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ve(o, "aria-label", t.label);
  }), Z("keydown", o, function(...u) {
    hl?.apply(this, u);
  }), ya(1, o, () => s, () => ({ duration: 240 })), ya(2, o, () => s, () => ({ duration: 120 })), b(n, o), Dt();
}
jt(["keydown"]);
var Pm = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function zm(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(!1);
  const r = /* @__PURE__ */ W(() => Bd(t.size) / 100);
  function s(w) {
    const p = uo(t.size, w);
    p !== null && t.onzoom(p);
  }
  function o(w) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[w.key];
    p && (w.preventDefault(), w.stopPropagation(), s(p));
  }
  var l = Pm();
  let i, u;
  var c = f(l), d = f(c);
  zs(d, { name: "smaller" });
  var _ = h(c, 2), v = h(f(_), 4), m = h(_, 2), k = f(m);
  zs(k, { name: "larger" }), N(
    (w, p) => {
      i = Ge(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), u = Ut(l, "", u, { "--at": e(r) }), c.disabled = w, ve(v, "aria-valuetext", `${t.size ?? ""} pixels tall`), hr(v, e(r) * 100), m.disabled = p;
    },
    [
      () => uo(t.size, -1) === null,
      () => uo(t.size, 1) === null
    ]
  ), Z("click", c, () => s(-1)), Z("input", v, (w) => t.onzoom(Hd(w.currentTarget.valueAsNumber))), Z("keydown", v, o), Z("pointerdown", v, () => g(a, !0)), Z("pointerup", v, () => g(a, !1)), Ot("pointercancel", v, () => g(a, !1)), Z("change", v, () => g(a, !1)), Z("click", m, () => s(1)), b(n, l), Dt();
}
jt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const _s = (n, t = Xt, a = Xt, r = Xt, s) => {
  let o = /* @__PURE__ */ bo(() => ui(s?.(), !1));
  var l = Lm(), i = f(l);
  zs(i, {
    get name() {
      return t();
    }
  }), N(() => {
    ve(l, "aria-label", a()), l.disabled = e(o);
  }), Z("click", l, function(...u) {
    r()?.apply(this, u);
  }), b(n, l);
}, Tc = (n, t = Xt, a = Xt, r = Xt, s = Xt) => {
  var o = Dm();
  xt(o, 21, a, (l) => l.value, (l, i) => {
    var u = Im();
    let c;
    var d = f(u);
    N(() => {
      c = Ge(u, 1, "segment svelte-cmxzsd", null, c, { on: e(i).value === r() }), ve(u, "aria-checked", e(i).value === r()), L(d, e(i).label);
    }), Z("click", u, () => s()(e(i).value)), b(l, u);
  }), N(() => ve(o, "aria-label", t())), b(n, o);
};
var Om = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), Cm = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), Lm = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), Nm = /* @__PURE__ */ M("<!> <!> <!>", 1), Im = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), Dm = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), jm = /* @__PURE__ */ M('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), Fm = /* @__PURE__ */ M('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), Bm = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Hm = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), qm = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), Wm = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Ym = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), Um = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), Km = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd"> </button>'), Gm = /* @__PURE__ */ M('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), Xm = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), Vm = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), Jm = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), Zm = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Qm = /* @__PURE__ */ M('<button class="clear svelte-cmxzsd">Accounts</button>'), $m = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), e0 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), t0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), n0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), a0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), r0 = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), s0 = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), o0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), l0 = /* @__PURE__ */ M('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function i0(n, t) {
  It(t, !0);
  const a = (me, Re = Xt, Ve = Xt, Ne = Xt, ft) => {
    let Tt = /* @__PURE__ */ bo(() => ui(ft?.(), 0));
    var it = Cm();
    let ot;
    var Et = f(it);
    zs(Et, {
      get name() {
        return Ve();
      }
    });
    var ht = h(Et, 2);
    {
      var Ze = (Qe) => {
        var Pt = Om(), Kt = f(Pt);
        N(() => L(Kt, e(Tt))), b(Qe, Pt);
      };
      X(ht, (Qe) => {
        e(Tt) && Qe(Ze);
      });
    }
    N(() => {
      ot = Ge(it, 1, "tool svelte-cmxzsd", null, ot, { on: e(Y) === Re() }), ve(it, "aria-label", Ne()), ve(it, "aria-expanded", e(Y) === Re());
    }), Z("click", it, (Qe) => st(Re(), Qe)), b(me, it);
  }, r = (me) => {
    var Re = Nm(), Ve = Je(Re);
    a(Ve, () => "stacks", () => "stacks", () => "Stacks");
    var Ne = h(Ve, 2);
    a(Ne, () => "zoom", () => "zoom", () => "Zoom");
    var ft = h(Ne, 2);
    _s(ft, () => e(ue) === "dark" ? "sun" : "moon", () => e(ue) === "dark" ? "White background" : "Black background", () => () => g(ue, ki(e(ue) === "dark" ? "light" : "dark"), !0)), b(me, Re);
  };
  let s = se(t, "facets", 3, null), o = se(t, "filters", 19, () => ({})), l = se(t, "sort", 3, "newest"), i = se(t, "dates", 3, null), u = se(t, "stacking", 19, () => ({ on: !1, level: null })), c = se(t, "total", 3, null), d = se(t, "tiles", 3, null), _ = se(t, "stacked", 3, null), v = se(t, "loading", 3, !1), m = se(t, "day", 3, null), k = se(t, "selecting", 3, !1), w = se(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = se(t, "onfilter", 3, () => {
  }), x = se(t, "onsort", 3, () => {
  }), S = se(t, "mixes", 3, null), R = se(t, "mix", 19, () => ({})), O = se(t, "onmix", 3, () => {
  }), D = se(t, "ondates", 3, () => {
  }), T = se(t, "onstack", 3, () => {
  }), z = se(t, "onzoom", 3, () => {
  }), F = se(t, "onclear", 3, () => {
  }), j = se(t, "onday", 3, () => {
  }), E = se(t, "onleaveday", 3, () => {
  }), C = se(t, "onselecting", 3, () => {
  }), I = se(t, "oncopy", 3, () => {
  }), K = se(t, "onstackthese", 3, null), H = se(t, "ontakeout", 3, null), ee = se(t, "seeingOut", 3, !1), V = se(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), oe = se(t, "onnot", 3, () => {
  }), ne = se(t, "fixing", 3, !1), fe = se(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), q = se(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), G = se(t, "onkeep", 3, () => {
  }), Q = se(t, "onlookkeep", 3, () => {
  }), Y = /* @__PURE__ */ J(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), pe = /* @__PURE__ */ J(0), Se = null, de = /* @__PURE__ */ J(null), ue = /* @__PURE__ */ J(Ft(xi())), _e = /* @__PURE__ */ J(
    !1
    // the corner's icon has opened into its words
  );
  const We = /* @__PURE__ */ W(() => d() ?? c()), te = /* @__PURE__ */ W(() => u().on ? _() ?? 0 : 0), we = /* @__PURE__ */ W(() => Td(s(), o())), ie = /* @__PURE__ */ W(() => Ad(e(we), o())), be = /* @__PURE__ */ W(() => k() && !m()), Xe = (me, Re) => `${gt(me)} ${me === 1 ? Re : Re + "s"}`, rt = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ee = /* @__PURE__ */ W(() => s()?.sorts ?? []), Me = /* @__PURE__ */ W(() => e(Ee).flatMap((me, Re) => Re % 2 ? [] : [
    {
      name: rt[me.value] ?? me.label,
      ways: e(Ee).slice(Re, Re + 2)
    }
  ])), Ye = /* @__PURE__ */ W(() => e(Me).find(({ ways: me }) => me.some((Re) => Re.value === l()))), Ue = /* @__PURE__ */ W(() => e(Ee).find((me) => me.value === l())?.label ?? "");
  function ct(me) {
    p()(me.dimension, o()[me.dimension].filter((Re) => Re !== me.value));
  }
  function st(me, Re) {
    Se = Re.currentTarget;
    const { left: Ve, width: Ne } = Se.getBoundingClientRect();
    g(pe, Ve + Ne / 2), g(Y, e(Y) === me ? "" : me, !0);
  }
  zt(() => e(Y) ? po(() => g(Y, "")) : void 0), zt(() => e(be) && !e(Y) ? po(() => C()(!1)) : void 0);
  function At(me) {
    me.key !== "Escape" || !e(Y) || (g(Y, ""), Se?.focus({ preventScroll: !0 }));
  }
  function Ie() {
    e(_e) && fe()(), g(_e, !e(_e));
  }
  zt(() => {
    if (!e(_e)) return;
    const me = setTimeout(() => g(_e, !1), 5e3);
    return () => clearTimeout(me);
  });
  function $e(me) {
    me.target.closest(".out") || g(_e, !1), !(!e(Y) || me.target.closest(".popover, .pill, .corner")) && (me.preventDefault(), me.stopPropagation(), g(Y, ""));
  }
  zt(() => {
    m()?.day, e(be), g(Y, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", e(Y) || e(_e) ? "hidden" : "visible"));
  const ge = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  mn(() => {
    const me = document.documentElement.style, Re = new ResizeObserver(() => me.setProperty("--header-h", `calc(${e(de).offsetHeight}px - var(--header-top))`));
    Re.observe(e(de));
    for (const [Ve, Ne] of Object.entries(ge)) me.setProperty(Ve, Ne);
    return () => {
      Re.disconnect();
      for (const Ve in ge) me.removeProperty(Ve);
    };
  });
  var xe = l0();
  Ot("keydown", pn, At), Ot("click", pn, $e, !0);
  var Ae = Je(xe), Be = f(Ae);
  let nt;
  var lt = f(Be), kt = h(Be, 2), le = f(kt), ce = h(kt, 2);
  {
    var Ce = (me) => {
      var Re = jm();
      let Ve;
      var Ne = f(Re);
      zs(Ne, { name: "keep" }), N(() => {
        Ve = Ge(Re, 1, "corner svelte-cmxzsd", null, Ve, { away: e(_e) }), ve(Re, "aria-expanded", e(Y) === "keep");
      }), Z("click", Re, (ft) => st("keep", ft)), b(me, Re);
    };
    X(ce, (me) => {
      q() && !m() && me(Ce);
    });
  }
  var De = h(ce, 2);
  {
    var pt = (me) => {
      var Re = Fm();
      let Ve;
      var Ne = f(Re);
      zs(Ne, { name: "out" }), N(() => {
        Ve = Ge(Re, 1, "out svelte-cmxzsd", null, Ve, { open: e(_e) }), ve(Re, "aria-expanded", e(_e));
      }), Z("click", Re, Ie), b(me, Re);
    };
    X(De, (me) => {
      fe() && !m() && me(pt);
    });
  }
  var yt = h(De, 2);
  {
    var He = (me) => {
      var Re = Hm();
      xt(Re, 21, () => e(ie), (Ve) => Ve.dimension + " " + Ve.value, (Ve, Ne) => {
        var ft = Bm(), Tt = f(ft), it = f(Tt);
        N(() => {
          ve(ft, "aria-label", `Remove ${e(Ne).title ?? ""}: ${e(Ne).label ?? ""}`), L(it, e(Ne).label);
        }), Z("click", ft, () => ct(e(Ne))), b(Ve, ft);
      }), b(me, Re);
    };
    X(yt, (me) => {
      e(ie).length && !m() && me(He);
    });
  }
  Un(Ae, (me) => g(de, me), () => e(de));
  var Oe = h(Ae, 2);
  let ut;
  var mt = f(Oe);
  {
    var St = (me) => {
      var Re = Xm(), Ve = Je(Re);
      _s(Ve, () => "close", () => "Stop selecting", () => () => C()(!1));
      var Ne = h(Ve, 2), ft = f(Ne);
      {
        var Tt = (ht) => {
          var Ze = Wm(), Qe = Je(Ze), Pt = f(Qe), Kt = h(Qe, 2);
          {
            var Bt = (rn) => {
              var un = qm(), Jt = f(un);
              N((dn) => L(Jt, dn), [() => Xe(w().stacks, "stack")]), b(rn, un);
            };
            X(Kt, (rn) => {
              w().stacks && rn(Bt);
            });
          }
          N((rn) => L(Pt, rn), [() => Xe(w().photos, "photo")]), b(ht, Ze);
        }, it = (ht) => {
          var Ze = Ym();
          b(ht, Ze);
        };
        X(ft, (ht) => {
          w().photos ? ht(Tt) : ht(it, -1);
        });
      }
      var ot = h(Ne, 2);
      {
        var Et = (ht) => {
          var Ze = Gm(), Qe = Je(Ze);
          {
            var Pt = (dn) => {
              a(dn, () => "who", () => "person", () => "Who is not in these photos");
            };
            X(Qe, (dn) => {
              V().all.length && dn(Pt);
            });
          }
          var Kt = h(Qe, 2), Bt = h(Kt, 2);
          {
            var rn = (dn) => {
              var Pn = Um();
              N(() => Pn.disabled = ne()), Z("click", Pn, () => K()()), b(dn, Pn);
            };
            X(Bt, (dn) => {
              K() && dn(rn);
            });
          }
          var un = h(Bt, 2);
          {
            var Jt = (dn) => {
              var Pn = Km(), ga = f(Pn);
              N(() => {
                Pn.disabled = ne(), L(ga, ee() ? "Put back" : "Take out");
              }), Z("click", Pn, () => H()()), b(dn, Pn);
            };
            X(un, (dn) => {
              H() && dn(Jt);
            });
          }
          Z("click", Kt, () => I()()), b(ht, Ze);
        };
        X(ot, (ht) => {
          w().photos && ht(Et);
        });
      }
      b(me, Re);
    }, _t = (me) => {
      var Re = Vm(), Ve = Je(Re);
      _s(Ve, () => "close", () => "Back to all photos", () => () => E()());
      var Ne = h(Ve, 2);
      _s(Ne, () => "back", () => "Previous day", () => () => j()(m().previous), () => !m().previous);
      var ft = h(Ne, 2);
      _s(ft, () => "next", () => "Next day", () => () => j()(m().next), () => !m().next);
      var Tt = h(ft, 2);
      r(Tt), b(me, Re);
    }, $ = (me) => {
      var Re = Jm(), Ve = Je(Re);
      a(Ve, () => "filters", () => "filter", () => "Filters", () => e(ie).length);
      var Ne = h(Ve, 2);
      a(Ne, () => "sort", () => "sort", () => "Sort");
      var ft = h(Ne, 2);
      {
        var Tt = (Et) => {
          a(Et, () => "mix", () => "mix", () => "Style");
        };
        X(ft, (Et) => {
          S() && Et(Tt);
        });
      }
      var it = h(ft, 2);
      r(it);
      var ot = h(it, 2);
      _s(ot, () => "select", () => "Select", () => () => C()(!0)), b(me, Re);
    };
    X(mt, (me) => {
      e(be) ? me(St) : m() ? me(_t, 1) : me($, -1);
    });
  }
  An(Oe, (me) => Rn?.(me));
  var ke = h(Oe, 2);
  {
    var Fe = (me) => {
      Vr(me, {
        label: "Filters",
        get from() {
          return e(pe);
        },
        children: (Re, Ve) => {
          var Ne = $m(), ft = Je(Ne), Tt = h(f(ft), 2);
          {
            var it = (Ze) => {
              var Qe = Zm(), Pt = Je(Qe), Kt = f(Pt), Bt = h(Pt, 2);
              N((rn) => L(Kt, rn), [
                () => e(We) === null ? "" : Xe(e(We), "photo")
              ]), Z("click", Bt, () => F()()), b(Ze, Qe);
            }, ot = (Ze) => {
              var Qe = Qm();
              Z("click", Qe, () => location.assign("/accounts")), b(Ze, Qe);
            };
            X(Tt, (Ze) => {
              e(ie).length ? Ze(it) : go && Ze(ot, 1);
            });
          }
          var Et = h(ft, 2), ht = f(Et);
          Rd(ht, {
            get dimensions() {
              return e(we);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), b(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, et = (me) => {
      Vr(me, {
        label: "Sort",
        get from() {
          return e(pe);
        },
        children: (Re, Ve) => {
          var Ne = a0(), ft = h(Je(Ne), 2), Tt = f(ft);
          xt(Tt, 21, () => e(Me), (Ze) => Ze.name, (Ze, Qe) => {
            var Pt = e0();
            let Kt;
            var Bt = f(Pt), rn = f(Bt);
            N(() => {
              Kt = Ge(Pt, 1, "item svelte-cmxzsd", null, Kt, { on: e(Qe) === e(Ye) }), ve(Pt, "aria-checked", e(Qe) === e(Ye)), L(rn, e(Qe).name);
            }), Z("click", Pt, () => e(Qe) !== e(Ye) && x()(e(Qe).ways[0].value)), b(Ze, Pt);
          });
          var it = h(Tt, 2);
          {
            var ot = (Ze) => {
              var Qe = t0(), Pt = f(Qe);
              Tc(Pt, () => "Order", () => e(Ye).ways, l, x), b(Ze, Qe);
            };
            X(it, (Ze) => {
              e(Ye) && Ze(ot);
            });
          }
          var Et = h(it, 2);
          {
            var ht = (Ze) => {
              var Qe = n0(), Pt = h(f(Qe), 2);
              Tc(Pt, () => "Dates", () => Ti, i, D), ya(3, Qe, () => ym, () => ({ duration: 200 })), b(Ze, Qe);
            };
            X(Et, (Ze) => {
              i() !== null && Ze(ht);
            });
          }
          b(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, bt = (me) => {
      Vr(me, {
        label: "Style",
        get from() {
          return e(pe);
        },
        children: (Re, Ve) => {
          var Ne = r0(), ft = f(Ne);
          Od(ft, {
            get groups() {
              return S();
            },
            get mix() {
              return R();
            },
            get onmix() {
              return O();
            }
          }), b(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, wt = (me) => {
      Vr(me, {
        label: "Stacks",
        get from() {
          return e(pe);
        },
        children: (Re, Ve) => {
          var Ne = s0(), ft = f(Ne);
          {
            let Tt = /* @__PURE__ */ W(() => s()?.stacking), it = /* @__PURE__ */ W(() => !v() && c() !== null && c() === d());
            Cd(ft, {
              get stacking() {
                return u();
              },
              get offered() {
                return e(Tt);
              },
              get selected() {
                return w();
              },
              get none() {
                return e(it);
              },
              get onstack() {
                return T();
              }
            });
          }
          b(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, dt = (me) => {
      Vr(me, {
        label: "Keep on this phone",
        get from() {
          return e(pe);
        },
        children: (Re, Ve) => {
          var Ne = o0(), ft = h(Je(Ne), 2);
          Am(ft, {
            get keeping() {
              return q();
            },
            get onkeep() {
              return G();
            },
            get onlook() {
              return Q();
            }
          }), b(Re, Ne);
        },
        $$slots: { default: !0 }
      });
    }, Rt = (me) => {
      Vr(me, {
        label: "Who is not in these photos",
        get from() {
          return e(pe);
        },
        children: (Re, Ve) => {
          Ld(Re, {
            get people() {
              return V().all;
            },
            get disabled() {
              return ne();
            },
            onnot: (Ne) => {
              g(Y, ""), oe()(Ne);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Le = (me) => {
      Vr(me, {
        label: "Zoom",
        get from() {
          return e(pe);
        },
        slim: !0,
        children: (Re, Ve) => {
          zm(Re, {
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
    X(ke, (me) => {
      e(Y) === "filters" ? me(Fe) : e(Y) === "sort" ? me(et, 1) : e(Y) === "mix" && S() ? me(bt, 2) : e(Y) === "stacks" ? me(wt, 3) : e(Y) === "keep" && q() ? me(dt, 4) : e(Y) === "who" && V().all.length ? me(Rt, 5) : e(Y) === "zoom" && me(Le, 6);
    });
  }
  N(
    (me, Re) => {
      ve(Be, "aria-busy", v()), nt = Ge(Be, 1, "svelte-cmxzsd", null, nt, { loading: v() }), L(lt, me), L(le, Re), ut = Ge(Oe, 1, "glass pill svelte-cmxzsd", null, ut, { picking: e(be) });
    },
    [
      () => m() ? pr(m().day, "short") : e(We) === null ? "Photos" : Xe(e(We), "photo"),
      () => [
        m() ? e(We) !== null && Xe(e(We), "photo") : e(Ue),
        e(te) > 0 && Xe(e(te), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), b(n, xe), Dt();
}
jt(["click"]);
function c0(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const Di = "index.json", u0 = /^pictures-(\d+|full)$/, ji = () => navigator.storage.getDirectory();
async function Ac() {
  const n = [];
  for await (
    const t of
    /** @type {any} */
    (await ji()).keys()
  ) {
    const a = u0.exec(t)?.[1];
    a && n.push(vd(a));
  }
  return n;
}
async function d0(n, { create: t = !1 } = {}) {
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
const f0 = Wd, Pc = (n, t) => Wd(n, Di, JSON.stringify(t));
async function h0(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Di && t.add(a);
  return t;
}
async function v0(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const Yd = "photos.keep", Al = "photos.keep.views", g0 = 4, zc = 3e4, p0 = 5 * 6e4, m0 = 3e3, _0 = 3e7, Jr = () => wn ? vd(wn.level()) : Math.max(0, Number(localStorage.getItem(Yd)) || 0), b0 = () => "serviceWorker" in navigator && "caches" in window && (wn !== null || "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}));
class bs extends Error {
}
function w0({ onState: n, onSaid: t, views: a }) {
  const r = { level: Jr(), offers: null, state: "", done: 0, total: 0, closed: wn !== null };
  let s = new AbortController(), o = Promise.resolve(), l = 0, i = 0, u = !1;
  const c = (C) => {
    Object.assign(r, C), n({ ...r });
  }, d = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), _ = () => navigator.serviceWorker.controller, v = () => _()?.postMessage({ kept: !0 });
  function m() {
    return new Promise((C) => {
      const { port1: I, port2: K } = new MessageChannel();
      I.onmessage = ({ data: H }) => C(H), _().postMessage({ ask: "check" }, [K]);
    });
  }
  async function k() {
    if (!_()) return;
    l = Date.now();
    const C = await m();
    if (t(C), !C.signedOut) {
      if (wn && !wn.version && C.who && Jr() && wn.keep("0"), !C.offline) return p(C.mark);
      l = 0, !wn && Jr() && r.state !== "kept" && c({ state: "offline" });
    }
  }
  async function w(C) {
    const I = await fetch("/api/pictures", { signal: C });
    if (!I.ok) throw new Error(`/api/pictures ${I.status}`);
    const K = wv(await I.json());
    return c({ offers: yv(K) }), K;
  }
  function p(C = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: I } = s;
    u = !1;
    const K = () => navigator.locks.request("keep", { signal: I }, () => (wn ? x : S)(I, C));
    return o = o.then(K).catch((H) => {
      if (I.aborted) return;
      if (wn) return void (H instanceof bs ? u = !0 : i = setTimeout(() => p(C), zc));
      const ee = H instanceof qd;
      c({ state: ee ? "full" : H instanceof bs ? "wifi" : "offline" }), !ee && !(H instanceof bs) && (i = setTimeout(() => p(C), zc));
    }), o;
  }
  async function x(C, I) {
    if (!C.aborted) {
      wn.sync();
      for (const K of await Ac()) await Rc(K);
      Jr() && await F(C, I);
    }
  }
  async function S(C, I) {
    if (C.aborted) return;
    const K = Jr();
    c({ level: K });
    for (const Q of await Ac()) Q > K && await Rc(Q);
    if (v(), !K) return c({ state: "", done: 0, total: 0 });
    const H = await w(C), ee = [];
    let V = 0, oe = 0;
    for (const { edge: Q, bytes: Y, photos: pe } of H) {
      if (Q > K || !pe.length) continue;
      const { folder: Se, packs: de } = await d0(Q, { create: !0 }), ue = await h0(Se), { good: _e, missing: We } = bv(pe, de.filter(({ name: ie }) => ue.has(ie)));
      for (const { name: ie } of _e) ue.delete(ie);
      await v0(Se, ue), _e.length < de.length && await Pc(Se, _e);
      const te = { folder: Se, packs: _e }, we = Y / pe.length;
      oe += Y, V += we * (pe.length - We.length);
      for (const ie of _v(We, mv(Q))) ee.push({ size: te, edge: Q, list: ie, each: we });
    }
    if (v(), C.aborted) return;
    const ne = oe - V, fe = new Set(ee.map(({ size: Q }) => Q));
    let q = performance.now();
    if (c({ done: V, total: oe, state: ee.length ? "working" : "kept" }), d()) {
      if (ee.length) throw new bs();
      u = z(I);
      return;
    }
    const G = ne > _0 ? await j() : null;
    try {
      await F(C, I);
      const Q = new AbortController(), Y = AbortSignal.any([C, Q.signal]), pe = async () => {
        for (let ue; !Y.aborted && (ue = ee.shift()); ) {
          if (d()) throw new bs();
          if (Jr() !== K) return void p();
          await D(ue, Y), V += ue.each * ue.list.length, Y.aborted || c({ done: V }), !(performance.now() - q < m0) && (q = performance.now(), await R(ue.size));
        }
      };
      let Se = null;
      const de = (ue) => {
        Se ??= ue, Q.abort();
      };
      await Promise.all(Array.from({ length: g0 }, () => pe().catch(de)));
      for (const ue of fe) await R(ue).catch(() => {
      });
      if (Se) throw Se;
    } finally {
      G?.release().catch(() => {
      });
    }
    C.aborted || c({ state: "kept", done: oe });
  }
  async function R({ folder: C, packs: I }) {
    await Pc(C, I), v();
  }
  let O = 0;
  async function D({ edge: C, size: I, list: K }, H) {
    const ee = await fetch(`/many/${Xo(C)}/${K.join(",")}`, { signal: H });
    if (!ee.ok) throw new Error(`/many ${ee.status}`);
    const V = new Uint8Array(await ee.arrayBuffer()), oe = c0(V);
    if (oe.length !== K.length) throw new Error("/many was cut short");
    const ne = oe.flatMap((q, G) => q ? [{ s: K[G], bytes: V.subarray(...q) }] : []);
    if (!ne.length || H.aborted) return;
    const fe = `${Date.now().toString(36)}-${O++}`;
    await f0(I.folder, fe, new Blob(ne.map(({ bytes: q }) => q))), I.packs.push({ name: fe, ids: ne.map(({ s: q }) => q), sizes: ne.map(({ bytes: q }) => q.length) });
  }
  const T = (C) => `${C} ${JSON.stringify(a().map((I) => I(null)))}`, z = (C) => !!C && localStorage.getItem(Al) !== T(C);
  async function F(C, I) {
    if (!z(I)) return;
    const K = T(I);
    for (const H of a())
      for (let ee = null; ; ) {
        if (d()) throw new bs();
        const V = await fetch(H(ee), { signal: C, priority: "low", headers: { [gv]: "1" } });
        if (!V.ok) throw new Error(`the lists ${V.status}`);
        if (ee = (await V.json()).next, !ee) break;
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
    document.hidden || !navigator.onLine || (u || r.state === "offline" || r.state === "wifi" || Date.now() - l > p0) && k();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(C) {
      wn && window.addEventListener("photosapp", (I) => c(
        /** @type {CustomEvent} */
        I.detail
      )), c(wn ? JSON.parse(wn.told()) : {}), navigator.serviceWorker.addEventListener("message", ({ data: I }) => I.news ? k() : t(I)), document.addEventListener("visibilitychange", E), window.addEventListener("online", E), navigator.connection?.addEventListener?.("change", E), C && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, _() || await new Promise((I) => navigator.serviceWorker.addEventListener("controllerchange", I, { once: !0 })), await k();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : w().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(C) {
      return wn ? wn.keep(Xo(C)) : localStorage.setItem(Yd, String(C)), localStorage.removeItem(Al), C && !wn && navigator.storage?.persist?.(), c({ level: C, ...!wn && { state: C ? "working" : "" } }), _() && C ? k() : p();
    },
    /** After a sign-out that did not go through. */
    resume: k,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), navigator.onLine && wn?.lock(), Jr() > 0 && !!_();
    }
  };
}
const y0 = [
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
], Oc = "That photo is no longer in the library.", Cc = "The file for that photo is not where it should be.", x0 = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Oc,
  "/api/reveal 404": Oc,
  "/api/reveal 403": Cc,
  "/api/reveal 409": Cc
};
function k0(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = y0.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: x0[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function S0(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function M0(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (T) => Math.sqrt(T) * 120, easing: l = S0 } = r, i = getComputedStyle(n), u = i.transform === "none" ? "" : i.transform, [c, d] = i.transformOrigin.split(" ").map(parseFloat);
  c /= n.clientWidth, d /= n.clientHeight;
  var _ = E0(n), v = n.clientWidth / a.width / _, m = n.clientHeight / a.height / _, k = t.left + t.width * c, w = t.top + t.height * d, p = a.left + a.width * c, x = a.top + a.height * d, S = (k - p) * v, R = (w - x) * m, O = t.width / a.width, D = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (T, z) => {
      var F = z * S, j = z * R, E = T + z * O, C = T + z * D;
      return `transform: ${u} translate(${F}px, ${j}px) scale(${E}, ${C});`;
    }
  };
}
function E0(n) {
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
const T0 = 0.92;
async function A0(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: u, value: c } = await i.read();
    if (u) break;
    o.push(c), l += c.length, t(s ? Math.min(1, l / s) * T0 : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const R0 = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, P0 = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, z0 = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var O0 = /* @__PURE__ */ Vn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), C0 = /* @__PURE__ */ Vn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), L0 = /* @__PURE__ */ Vn('<path d="M9 5.6v4M9 12.1v.1"></path>'), N0 = /* @__PURE__ */ M('<span class="n svelte-90l7ri"> </span>'), I0 = /* @__PURE__ */ M('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), D0 = /* @__PURE__ */ M('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function j0(n, t) {
  It(t, !0);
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
  var _ = D0();
  let v;
  var m = f(_);
  let k;
  var w = f(m);
  {
    var p = (x) => {
      var S = I0(), R = Je(S);
      let O;
      var D = h(f(R));
      {
        var T = (ee) => {
          var V = O0();
          ve(V, "stroke-dasharray", u);
          let oe;
          N(() => oe = Ut(V, "", oe, {
            "stroke-dashoffset": u * (1 - (e(c) ? 1 : r() ?? 0.25))
          })), b(ee, V);
        };
        X(D, (ee) => {
          a() !== "failed" && ee(T);
        });
      }
      var z = h(D);
      {
        var F = (ee) => {
          var V = C0();
          b(ee, V);
        };
        X(z, (ee) => {
          e(c) && ee(F);
        });
      }
      var j = h(z);
      {
        var E = (ee) => {
          var V = L0();
          b(ee, V);
        };
        X(j, (ee) => {
          a() === "failed" && ee(E);
        });
      }
      var C = h(R, 2), I = f(C), K = h(C, 2);
      {
        var H = (ee) => {
          var V = N0(), oe = f(V);
          N((ne) => L(oe, ne), [() => P0(s())]), b(ee, V);
        };
        X(K, (ee) => {
          a() === "full" && ee(H);
        });
      }
      N(() => {
        O = Ge(R, 0, "svelte-90l7ri", null, O, { spins: a() === "loading" && r() === null }), L(I, e(d));
      }), b(x, S);
    };
    X(w, (x) => {
      o() && x(p);
    });
  }
  An(m, (x) => Rn?.(x)), N(() => {
    v = Ut(_, "", v, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), k = Ge(m, 1, "glass detail svelte-90l7ri", null, k, { shown: o(), here: e(c) });
  }), b(n, _), Dt();
}
function F0(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function B0(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function H0(n) {
  return { action: "remove", photos: [n.s] };
}
function q0(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function W0(n) {
  return n?.endsWith("-alone") ?? !1;
}
const Y0 = 25;
function Lc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = vl(o) * a;
    s + Cn + l > t && (r.push([]), s = -Cn), r.at(-1).push(l), s += Cn + l;
  }
  return r;
}
function Nc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(vl)));
  const o = (d) => {
    const _ = Lc(n, t, d).length;
    return _ * d + Cn * (_ - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < Y0 && r < s; d++) {
    const _ = (r + s) / 2;
    o(_) ? r = _ : s = _;
  }
  const l = Lc(n, t, r), i = (d) => d.reduce((_, v) => _ + v, 0) + Cn * (d.length - 1), u = (t - Math.max(...l.map(i))) / 2, c = (a - l.length * r - Cn * (l.length - 1)) / 2;
  return l.flatMap((d, _) => {
    let v = u;
    return d.map((m) => {
      const k = {
        x: Math.round(v),
        y: Math.round(c + _ * (r + Cn)),
        w: Math.round(m),
        h: Math.round(r)
      };
      return v += m + Cn, k;
    });
  });
}
function Ic(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function U0(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const $r = { scale: 1, x: 0, y: 0 }, K0 = 8, G0 = 2, X0 = 2e-3, V0 = 0.01, J0 = 33, Z0 = (n, t, a) => Math.max(K0, G0 * t / (Math.max(n.w, n.h, 1) * a)), Q0 = 2.5, $0 = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? J0 : 1) * (a && Math.abs(n) < 50 ? V0 : X0));
function Dc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function lo(n, t, a, r, s) {
  return n.scale <= 1 ? $r : {
    scale: n.scale,
    x: Dc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Dc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function e_(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, u = a.x - (r.x + r.w / 2), c = a.y - (r.y + r.h / 2);
  return lo({ ...n, scale: l }, (u - n.x) * (1 - i), (c - n.y) * (1 - i), r, s);
}
const t_ = 8, n_ = 300, a_ = 40, r_ = 60;
function s_({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, u = { x: 0, y: 0, at: 0 }, c = null;
  function d() {
    const [w, p] = [...s.values()];
    return p ? { x: (w.x + p.x) / 2, y: (w.y + p.y) / 2, gap: Math.max(1, Math.hypot(w.x - p.x, w.y - p.y)) } : w && { ...w, gap: 0 };
  }
  function _({ pointerId: w, clientX: p, clientY: x, timeStamp: S }) {
    s.set(w, { x: p, y: x }), i = s.size > 1, l = { x: p, y: x }, u = { x: 0, y: 0, at: S }, o = d();
  }
  function v({ pointerId: w, clientX: p, clientY: x, timeStamp: S }) {
    if (!s.has(w)) return;
    if (s.set(w, { x: p, y: x }), !i) {
      if (Math.hypot(p - l.x, x - l.y) < t_) return;
      i = !0, o = d(), u.at = S;
      return;
    }
    const R = d(), [O, D] = [R.x - o.x, R.y - o.y];
    if (s.size > 1) n(R.gap / o.gap, o, O, D);
    else {
      const T = Math.max(1, S - u.at);
      u = { x: u.x * 0.3 + O / T * 0.7, y: u.y * 0.3 + D / T * 0.7, at: S }, t(O, D);
    }
    o = R;
  }
  function m({ pointerId: w, clientX: p, clientY: x, timeStamp: S }) {
    if (!s.delete(w)) return;
    if (o = d(), s.size) {
      u = { x: 0, y: 0, at: S };
      return;
    }
    if (i) {
      S - u.at < r_ && (u.x || u.y) && a(u.x, u.y);
      return;
    }
    const R = c !== null && S - c.at < n_ && Math.hypot(p - c.x, x - c.y) < a_;
    c = R ? null : { x: p, y: x, at: S }, r({ x: p, y: x }, R);
  }
  function k({ pointerId: w }) {
    s.delete(w), i = !0, o = d();
  }
  return { down: _, move: v, up: m, cancel: k, moved: () => i };
}
const Rl = (n) => {
  var t = o_();
  b(n, t);
};
var o_ = /* @__PURE__ */ Vn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), l_ = /* @__PURE__ */ M('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), i_ = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), c_ = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), u_ = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), d_ = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), f_ = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), h_ = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), v_ = /* @__PURE__ */ M("<div><!> <!></div>"), g_ = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), p_ = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), m_ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), __ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), b_ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z"> </button>'), w_ = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), y_ = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function x_(n, t) {
  It(t, !0);
  const a = (ae, ze = Xt, qe = Xt, Mt = Xt) => {
    var Nt = i_(), Yt = Je(Nt), cn = h(Yt, 2);
    let Dn;
    var sr = h(cn, 2);
    {
      var Gr = (ua) => {
        var vn = l_();
        N(() => ve(vn, "src", e(Xe))), Ot("load", vn, (yn) => {
          const jn = (
            /** @type {HTMLImageElement} */
            yn.currentTarget
          );
          jn.classList.add("loaded"), g(te, Math.max(jn.naturalWidth, jn.naturalHeight), !0), g(be, R0(jn.naturalWidth, jn.naturalHeight, pd));
        }), Ot("error", vn, Fe), b(ua, vn);
      };
      X(sr, (ua) => {
        ze().id === e(ie) && e(Xe) && e(rt) === e(ie) && ua(Gr);
      });
    }
    N(
      (ua, vn, yn) => {
        ve(Yt, "src", ua), ve(Yt, "decoding", xn && !Mt() ? "async" : "sync"), ve(cn, "src", vn), ve(cn, "decoding", e(q) >= 0 ? "sync" : "async"), Dn = Ge(cn, 1, "svelte-5g1i2z", null, Dn, yn);
      },
      [
        () => Ms(ze().s),
        () => Vo(ze().s, Math.max(qe().w, qe().h) * devicePixelRatio),
        () => ({ loaded: e(ee).has(ze().id) })
      ]
    ), Ot("load", cn, () => g(ee, new Set(e(ee)).add(ze().id), !0)), b(ae, Nt);
  };
  let r = se(t, "frames", 19, () => []), s = se(t, "cover", 3, null), o = se(t, "origin", 3, null), l = se(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = se(t, "caption", 3, async () => null), u = se(t, "onsameday", 3, null), c = se(t, "name", 3, null), d = se(t, "onfix", 3, () => {
  }), _ = se(t, "fixing", 3, !1), v = se(t, "still", 3, !1), m = se(t, "back", 3, !1), k = se(t, "forward", 3, !1), w = se(t, "onstep", 3, () => {
  }), p = se(t, "onreveal", 3, null), x = se(t, "ontakeout", 3, null), S = se(t, "seeingOut", 3, !1), R = se(t, "onclose", 3, () => {
  }), O = /* @__PURE__ */ J(Ft(document.documentElement.clientWidth)), D = /* @__PURE__ */ J(Ft(document.documentElement.clientHeight));
  const T = 84, z = 44, F = /* @__PURE__ */ W(() => e(O) < 640), j = /* @__PURE__ */ W(() => e(F) ? 64 : 28), E = /* @__PURE__ */ W(() => e(F) ? 12 : 72), C = /* @__PURE__ */ W(() => r().length > 1), I = /* @__PURE__ */ W(() => e(C) ? `${r().length} photos in this stack` : "One photo"), K = /* @__PURE__ */ W(() => r().findIndex((ae) => ae.id === s()));
  let H = /* @__PURE__ */ J(null), ee = /* @__PURE__ */ J(Ft(/* @__PURE__ */ new Set()));
  const V = /* @__PURE__ */ W(() => Math.max(0, e(O) - e(E) * 2)), oe = /* @__PURE__ */ W(() => Math.max(0, e(D) - e(j) - T)), ne = /* @__PURE__ */ W(() => Nc(r(), e(V), e(oe)));
  let fe = /* @__PURE__ */ J(null);
  const q = /* @__PURE__ */ W(() => U0(r(), e(fe))), G = /* @__PURE__ */ W(() => e(ne).map((ae, ze) => ze === e(q) ? Nc([r()[ze]], e(V), e(oe))[0] : ae)), Q = /* @__PURE__ */ W(() => e(q) >= 0 ? `${e(q) + 1} of ${r().length}` : `${r().length} photos`), Y = /* @__PURE__ */ W(() => r()[e(q) >= 0 ? e(q) : Math.max(0, e(K))]), pe = 200, Se = 500, de = /* @__PURE__ */ W(() => e(C) ? e(q) : 0);
  let ue = /* @__PURE__ */ J($r), _e = /* @__PURE__ */ J(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), We = /* @__PURE__ */ J(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), te = /* @__PURE__ */ J(
    0
    // the longer side of the photograph at its own size, once it is here
  ), we = /* @__PURE__ */ J(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ie = /* @__PURE__ */ J(null), be = /* @__PURE__ */ J(
    { state: null }
    // what has become of that one, for `Detail`
  ), Xe = /* @__PURE__ */ J(null), rt = /* @__PURE__ */ J(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Ee = /* @__PURE__ */ W(() => ({ w: e(O), h: e(D) })), Me = (ae) => ({
    ...e(G)[ae],
    x: e(G)[ae].x + e(E),
    y: e(G)[ae].y + e(j)
  });
  function Ye(ae) {
    e(de) < 0 || e(Jt) || (ae.preventDefault(), !e(we) && (it(), rn(), Ue($0(ae), { x: ae.clientX, y: ae.clientY })));
  }
  function Ue(ae, ze) {
    const qe = Me(e(de)), Mt = Z0(qe, e(Oe) === e(ie) ? e(te) : 0, devicePixelRatio);
    g(ue, e_(e(ue), ae, ze, qe, e(Ee), Mt)), e(Oe) === e(ie) && e(be).state === "failed" && performance.now() - ke > _t && gi($);
  }
  const ct = 300, st = 300;
  let At = 1, Ie = null, $e = !1, ge = 0, xe = 0, Ae = 0, Be = !1, nt = !1, lt = /* @__PURE__ */ J(
    !1
    // a double tap's change of size is seen to happen
  );
  const kt = s_({
    onpinch(ae, ze, qe, Mt) {
      if (e(Jt) || e(_e) > 1.01) return;
      if (e(de) >= 0) {
        const cn = Me(e(de)), Dn = Ie && {
          x: cn.x + cn.w / 2 + e(ue).x + Ie.x * cn.w * e(ue).scale,
          y: cn.y + cn.h / 2 + e(ue).y + Ie.y * cn.h * e(ue).scale
        };
        Ue(ae, Dn ?? ze), g(ue, lo(e(ue), qe, Mt, cn, e(Ee)));
        return;
      }
      if (At *= ae, At < 1.06) return;
      const Nt = ut(ze), Yt = Me(Nt);
      Ie = {
        x: (ze.x - Yt.x) / Yt.w - 0.5,
        y: (ze.y - Yt.y) / Yt.h - 0.5
      }, ht(Nt, !1);
    },
    onpan(ae, ze) {
      e(de) >= 0 && e(_e) <= 1.01 && g(ue, lo(e(ue), ae, ze, Me(e(de)), e(Ee)));
    },
    onthrow(ae, ze) {
      if (e(de) < 0 || e(ue).scale <= 1 || Re()) return;
      let qe = performance.now();
      const Mt = (Nt) => {
        const Yt = Math.min(Math.max(Nt - qe, 0), 32);
        if (qe = Nt, Ae = 0, e(de) < 0 || e(Jt)) return;
        const cn = e(ue);
        if (g(ue, lo(e(ue), ae * Yt, ze * Yt, Me(e(de)), e(Ee))), Yt && e(
          ue
          // at its edge
        ).x === cn.x && e(ue).y === cn.y) return;
        const Dn = Math.exp(-Yt / st);
        [ae, ze] = [ae * Dn, ze * Dn], Math.hypot(ae, ze) > 0.03 && (Ae = requestAnimationFrame(Mt));
      };
      Ae = requestAnimationFrame(Mt);
    },
    ontap(ae, ze) {
      if ($e) return hn();
      !ze || e(de) < 0 || e(Jt) || e(_e) > 1.01 || (ge = performance.now() + ct, it(), g(lt, !Re()), e(ue).scale > 1 ? g(ue, $r) : Ue(Q0, ae));
    }
  });
  function le() {
    cancelAnimationFrame(Ae), Ae = 0, clearTimeout(xe);
  }
  function ce(ae) {
    ae.target.closest(".lane, .actions, .tools") || (Be = Ae !== 0, le(), g(lt, !1), At = 1, Ie = null, $e = !ae.target.closest(".frame"), kt.down(ae));
  }
  function Ce(ae) {
    if (ae.pointerType !== "touch") return He();
    kt.up(ae), (kt.moved() || Be) && (ge = performance.now() + ct);
  }
  function De(ae, ze) {
    performance.now() < ge || (ae !== e(q) ? ht(ae, ze.detail === 0) : nt && ze.detail !== 0 ? (clearTimeout(xe), xe = setTimeout(() => e(q) >= 0 && !e(Jt) && Ze(), ct)) : Ze());
  }
  function pt(ae) {
    e(ue).scale <= 1 || g(we, { x: ae.clientX, y: ae.clientY, gone: !1 }, !0);
  }
  function yt(ae) {
    if (!e(we)) return;
    const [ze, qe] = [ae.clientX - e(we).x, ae.clientY - e(we).y];
    !e(we).gone && Math.hypot(ze, qe) < 4 || (g(ue, lo(e(ue), ze, qe, Me(e(de)), e(Ee))), g(we, { x: ae.clientX, y: ae.clientY, gone: !0 }, !0));
  }
  function He() {
    if (e(we)?.gone) {
      const ae = (ze) => ze.stopPropagation();
      window.addEventListener("click", ae, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", ae, { capture: !0 }));
    }
    g(we, null);
  }
  const Oe = /* @__PURE__ */ W(() => r()[e(de)]?.id);
  zt(() => {
    e(Oe), g(ue, $r), g(we, null), g(lt, !1), le(), gn(() => e(be).state) === "loading" && g(ie, null);
  });
  function ut({ x: ae, y: ze }) {
    const qe = (Mt) => {
      const Nt = Me(Mt);
      return Math.hypot(Nt.x + Nt.w / 2 - ae, Nt.y + Nt.h / 2 - ze);
    };
    return r().reduce((Mt, Nt, Yt) => qe(Yt) < qe(Mt) ? Yt : Mt, 0);
  }
  const mt = () => !xn || z0(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), St = /* @__PURE__ */ W(() => {
    const ae = e(ue).scale * e(_e);
    if (e(Jt) || ae <= 1.01 && (e(de) < 0 || !mt())) return null;
    const { x: ze, y: qe } = e(We), Mt = window.visualViewport, Nt = e(de) < 0 ? ut({ x: ze + Mt.width / 2, y: qe + Mt.height / 2 }) : e(de);
    return e(G)[Nt] && kv(Math.max(e(G)[Nt].w, e(G)[Nt].h) * devicePixelRatio * ae) ? r()[Nt].id : null;
  });
  zt(() => {
    const ae = e(St) ?? (e(de) >= 0 && !e(Jt) && mt() ? e(Oe) : null);
    if (!ae) return;
    const ze = setTimeout(() => g(ie, ae, !0), e(St) ? pe : Se);
    return () => clearTimeout(ze);
  }), zt(() => {
    e(St) && g(rt, e(St), !0);
  });
  const _t = 1e3;
  let $ = /* @__PURE__ */ J(0), ke = 0;
  function Fe() {
    ke = performance.now(), g(be, { state: "failed" });
  }
  zt(() => {
    e($);
    const ae = e(ie), ze = gn(() => r().find((Nt) => Nt.id === ae)?.s);
    if (g(te, 0), g(be, { state: null }), !ze) return;
    const qe = new AbortController();
    let Mt = null;
    return g(be, { state: "loading", share: null }), A0(Sv(ze), (Nt) => !qe.signal.aborted && g(be, { state: "loading", share: Nt }), qe.signal).then((Nt) => {
      qe.signal.aborted || (Nt ? g(Xe, Mt = URL.createObjectURL(Nt), !0) : g(be, { state: "most" }));
    }).catch(() => qe.signal.aborted || Fe()), () => {
      qe.abort(), g(Xe, null), Mt && URL.revokeObjectURL(Mt);
    };
  }), mn(() => {
    const ae = window.visualViewport, ze = () => {
      e(_e) !== ae.scale && rn(), g(_e, ae.scale, !0), g(We, { x: ae.offsetLeft, y: ae.offsetTop });
    };
    ze();
    for (const qe of ["resize", "scroll"]) ae.addEventListener(qe, ze);
    return () => {
      for (const qe of ["resize", "scroll"]) ae.removeEventListener(qe, ze);
    };
  });
  function et(ae, ze, qe) {
    const Mt = ae.id === s() || qe === e(q) ? o() : l().get(ae.id);
    return Mt ? Ic(
      {
        x: Mt.left - e(E),
        y: Mt.top - e(wt) - e(j),
        w: Mt.width,
        h: Mt.height
      },
      ze
    ) : null;
  }
  let bt = window.scrollY, wt = /* @__PURE__ */ J(0);
  zt(() => {
    o(), bt = window.scrollY;
  });
  let dt = /* @__PURE__ */ J(null);
  const Rt = /* @__PURE__ */ W(() => e(Y)?.id);
  zt(() => {
    const ae = e(Rt);
    let ze = !0;
    const qe = setTimeout(
      async () => {
        const Mt = await i()(ae);
        ze && g(dt, Mt, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(qe);
    };
  });
  const Le = 220, me = 110, Re = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Ve = /* @__PURE__ */ J(null), Ne = null, ft = 0;
  const Tt = (ae) => e(H)?.querySelectorAll(".frame")[ae];
  function it() {
    Ne?.cancel(), Ne = null, g(Ve, null);
  }
  async function ot(ae, ze) {
    const qe = e(H).querySelector(".frames").getBoundingClientRect(), Mt = Tt(ae).getBoundingClientRect();
    if (it(), g(fe, ze, !0), Re() || (g(Ve, r()[ae].id, !0), await Lr(), !e(
      H
      // closed meanwhile
    ))) return;
    const Nt = {
      x: Mt.left - qe.left,
      y: Mt.top - qe.top,
      w: Mt.width,
      h: Mt.height
    }, Yt = Tt(ae)?.animate({ transform: [Ic(Nt, e(G)[ae]) ?? "none", "none"] }, {
      duration: Le,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Yt) return it();
    Ne = Yt, Yt.onfinish = () => Ne === Yt && it();
  }
  let Et = !1;
  function ht(ae, ze) {
    e(Jt) || (Et = ze, ot(ae, { id: r()[ae].id, at: ae }), e(H).focus({ preventScroll: !0 }));
  }
  async function Ze() {
    const ae = e(q);
    g(ue, $r), await ot(ae, null), Et && e(H) && Tt(ae)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function Qe(ae) {
    const ze = e(q) + ae;
    ze < 0 || ze >= r().length || (it(), g(fe, { id: r()[ze].id, at: ze }, !0));
  }
  zt(() => {
    e(q), r().length < 2 && g(fe, null), Lr().then(() => {
      document.activeElement === document.body && e(H)?.focus({ preventScroll: !0 });
    });
  });
  const Pt = 1600;
  let Kt = /* @__PURE__ */ J(!1), Bt = 0;
  function rn() {
    g(Kt, !1), clearTimeout(Bt), Bt = setTimeout(() => g(Kt, !0), Pt);
  }
  const un = 220;
  let Jt = /* @__PURE__ */ J(!1), dn = 0;
  const Pn = 2400, ga = /* @__PURE__ */ W(() => e(be).state !== null && e(be).state !== "loading");
  let oa = /* @__PURE__ */ J(!1);
  zt(() => {
    if (!e(ga)) return;
    g(oa, !0);
    const ae = setTimeout(() => g(oa, !1), Pn);
    return () => {
      clearTimeout(ae), g(oa, !1);
    };
  });
  const kn = /* @__PURE__ */ W(() => e(be).state !== null && e(ue).scale * e(_e) > 1.01 && !e(Jt) && (e(de) < 0 || e(Oe) === e(ie)) && (!e(ga) || e(oa) || !e(Kt)));
  function hn() {
    e(Jt) || (it(), g(ue, $r), g(wt, window.scrollY - bt), g(Jt, !0), dn = setTimeout(R(), un));
  }
  function zn(ae, ze = !1) {
    if (e(Jt)) return;
    if (e(q) < 0) {
      w()(ae, ze);
      return;
    }
    const qe = performance.now();
    ze && qe - ft < me || (ft = qe, Qe(ae));
  }
  function Ha(ae) {
    const ze = [...e(H).querySelectorAll("button:not(:disabled)")].filter((Nt) => Nt.checkVisibility({ visibilityProperty: !0 })), qe = ze.indexOf(document.activeElement), Mt = qe >= 0 || document.activeElement === e(H);
    (ae.shiftKey ? qe > 0 : Mt && qe < ze.length - 1) || (ae.preventDefault(), ze.at(ae.shiftKey ? -1 : 0)?.focus());
  }
  function on(ae) {
    if (!(ae.altKey || ae.ctrlKey || ae.metaKey)) {
      if (ae.key === "Tab") {
        Ha(ae);
        return;
      }
      if (ae.key === "Escape") {
        e(ue).scale > 1 ? g(ue, $r) : e(q) >= 0 && !e(Jt) ? Ze() : hn();
        return;
      }
      if ((ae.key === "Enter" || ae.key === " ") && ae.target === e(H)) {
        if (ae.preventDefault(), ae.repeat || !e(C)) return;
        e(q) >= 0 ? Ze() : ht(Math.max(0, e(K)), !1);
        return;
      }
      ae.key !== "ArrowLeft" && ae.key !== "ArrowRight" || (ae.preventDefault(), zn(ae.key === "ArrowLeft" ? -1 : 1, ae.repeat));
    }
  }
  function Vt(ae) {
    if (!(ae.button !== 0 || !e(H).contains(ae.target))) {
      if (nt = ae.pointerType === "touch", nt) return ce(ae);
      ae.target.closest(".frame.near") && pt(ae), ae.target.closest(".frame, .lane, .actions") || hn();
    }
  }
  mn(() => po(hn)), zt(() => e(q) >= 0 ? po(() => !e(Jt) && Ze()) : void 0), mn(() => (e(H)?.focus(), rn(), () => {
    Ne?.cancel(), le(), clearTimeout(Bt), clearTimeout(dn);
  }));
  var Zt = y_();
  Ot("keydown", pn, on), Ot("pointerdown", pn, Vt), Ot("pointermove", pn, (ae) => (rn(), ae.pointerType === "touch" ? kt.move(ae) : yt(ae))), Ot("pointerup", pn, Ce), Ot("pointercancel", pn, (ae) => (kt.cancel(ae), He()));
  let $n, ea;
  var _n = f(Zt);
  let la, nr;
  xt(_n, 31, r, (ae) => ae.id, (ae, ze, qe) => {
    var Mt = v_();
    let Nt, Yt;
    var cn = f(Mt);
    {
      var Dn = (vn) => {
        var yn = c_(), jn = f(yn);
        a(jn, () => e(ze), () => e(G)[e(qe)], () => e(qe) === e(K)), N(() => ve(yn, "aria-label", e(qe) === e(q) ? "Back to the whole stack" : `Enlarge photo ${e(qe) + 1} of ${r().length}${e(qe) === e(K) ? ", the cover" : ""}`)), Z("click", yn, (or) => De(e(qe), or)), b(vn, yn);
      }, sr = (vn) => {
        var yn = u_(), jn = f(yn);
        a(jn, () => e(ze), () => e(G)[e(qe)], () => !0), b(vn, yn);
      };
      X(cn, (vn) => {
        e(C) ? vn(Dn) : vn(sr, -1);
      });
    }
    var Gr = h(cn, 2);
    {
      var ua = (vn) => {
        var yn = h_();
        let jn;
        var or = f(yn);
        {
          var Xr = (ka) => {
            var y = d_(), A = f(y);
            Rl(A), b(ka, y);
          }, Ks = (ka) => {
            var y = f_(), A = f(y);
            Rl(A), Z("click", y, () => d()("cover", e(ze))), b(ka, y);
          };
          X(or, (ka) => {
            e(qe) === e(K) ? ka(Xr) : ka(Ks, -1);
          });
        }
        var Mr = h(or, 2);
        N(() => jn = Ge(yn, 1, "tools svelte-5g1i2z", null, jn, {
          small: e(G)[e(qe)].w < 264,
          tiny: e(G)[e(qe)].w < 130
        })), Z("click", Mr, () => d()("remove", e(ze))), b(vn, yn);
      };
      X(Gr, (vn) => {
        e(C) && c() && vn(ua);
      });
    }
    N(
      (vn, yn) => {
        Nt = Ge(Mt, 1, "frame svelte-5g1i2z", null, Nt, vn), Yt = Ut(Mt, "", Yt, yn);
      },
      [
        () => ({
          cover: e(qe) === e(K),
          large: e(qe) === e(q),
          top: e(ze).id === e(Ve),
          near: e(qe) === e(de) && e(ue).scale > 1,
          eased: e(qe) === e(de) && e(lt),
          held: e(qe) === e(de) && e(we) !== null,
          flies: e(qe) === e(K) || l().has(e(ze).id) || e(Jt) && e(qe) === e(q)
        }),
        () => ({
          left: `${e(G)[e(qe)].x ?? ""}px`,
          top: `${e(G)[e(qe)].y ?? ""}px`,
          width: `${e(G)[e(qe)].w ?? ""}px`,
          height: `${e(G)[e(qe)].h ?? ""}px`,
          "--flight": et(e(ze), e(G)[e(qe)], e(qe)),
          scale: e(qe) === e(de) && e(ue).scale > 1 ? e(ue).scale : null,
          translate: e(qe) === e(de) && e(ue).scale > 1 ? `${e(ue).x}px ${e(ue).y}px` : null
        })
      ]
    ), Oh(Mt, () => M0, () => ({ duration: e(q) >= 0 || Re() ? 0 : 220 })), b(ae, Mt);
  });
  var Kn = h(_n, 2);
  let je;
  var pa = f(Kn);
  {
    var Dr = (ae) => {
      var ze = g_(), qe = f(ze);
      N(() => L(qe, e(Q))), b(ae, ze);
    };
    X(pa, (ae) => {
      e(C) && ae(Dr);
    });
  }
  var jr = h(pa, 2), xr = f(jr), ia = h(jr, 2);
  {
    var Fr = (ae) => {
      var ze = p_(), qe = Je(ze);
      let Mt;
      var Nt = f(qe);
      Rl(Nt);
      var Yt = h(Nt, 1, !0), cn = h(qe, 2), Dn = f(cn);
      N(() => {
        Mt = Ge(qe, 1, "crown svelte-5g1i2z", null, Mt, { on: e(q) === e(K) }), ve(qe, "aria-disabled", e(q) === e(K)), L(Yt, e(q) === e(K) ? "Cover" : "Make cover"), L(Dn, e(F) ? "Take out" : "Take out of stack");
      }), Z("click", qe, () => e(q) !== e(K) && d()("cover", e(Y))), Z("click", cn, () => d()("remove", e(Y))), b(ae, ze);
    }, kr = (ae) => {
      var ze = m_(), qe = h(f(ze)), Mt = f(qe);
      N(
        (Nt) => {
          ze.disabled = !e(dt)?.day, L(Mt, Nt);
        },
        [() => e(dt)?.day ? gt(e(dt).count) : ""]
      ), Z("click", ze, () => u()(s())), b(ae, ze);
    };
    X(ia, (ae) => {
      e(q) >= 0 && c() ? ae(Fr) : u() && ae(kr, 1);
    });
  }
  var ar = h(ia, 2);
  {
    var gs = (ae) => {
      var ze = __();
      N(() => ve(ze, "title", e(C) && e(q) < 0 ? "Show the cover in its folder" : null)), Z("click", ze, () => p()(e(Y))), b(ae, ze);
    };
    X(ar, (ae) => {
      p() && !(e(F) && e(q) >= 0) && ae(gs);
    });
  }
  var Br = h(ar, 2);
  {
    var Hr = (ae) => {
      var ze = b_(), qe = f(ze);
      N(() => L(qe, S() ? "Put back" : "Take out")), Z("click", ze, () => x()(e(Y))), b(ae, ze);
    };
    X(Br, (ae) => {
      x() && (!e(C) || e(q) >= 0) && ae(Hr);
    });
  }
  var rr = h(Br, 2);
  {
    var qr = (ae) => {
      var ze = w_(), qe = f(ze);
      N(() => L(qe, e(C) ? "Reset stack" : "Put back in stack")), Z("click", ze, () => d()("reset")), b(ae, ze);
    }, Us = /* @__PURE__ */ W(() => e(q) < 0 && c() && (e(C) || W0(c())));
    X(rr, (ae) => {
      e(Us) && ae(qr);
    });
  }
  An(Kn, (ae) => Rn?.(ae));
  var Wr = h(Kn, 2);
  j0(Wr, Uh(() => e(be), {
    get shown() {
      return e(kn);
    },
    get corner() {
      return e(We);
    },
    get pinch() {
      return e(_e);
    }
  }));
  var qa = h(Wr, 2);
  let xa, Yr;
  var ca = f(qa);
  An(ca, (ae) => Rn?.(ae));
  var Sr = h(qa, 2);
  let Ur, Kr;
  var Qt = f(Sr);
  An(Qt, (ae) => Rn?.(ae));
  var Ca = h(Sr, 2);
  let Jn;
  var Wa = f(Ca);
  An(Wa, (ae) => Rn?.(ae)), Un(Zt, (ae) => g(H, ae), () => e(H)), N(
    (ae) => {
      $n = Ge(Zt, 1, "glass pane svelte-5g1i2z", null, $n, {
        resting: e(Kt),
        leaving: e(Jt),
        still: v(),
        fixing: _()
      }), ve(Zt, "aria-label", e(I)), ea = Ut(Zt, "", ea, {
        "--leave": "220ms",
        "touch-action": e(_e) > 1.01 ? "auto" : "none"
      }), la = Ge(_n, 1, "frames svelte-5g1i2z", null, la, { one: e(q) >= 0, moving: e(Ve) !== null }), nr = Ut(_n, "", nr, { inset: `${e(j) ?? ""}px ${e(E) ?? ""}px 84px` }), je = Ge(Kn, 1, "glass actions svelte-5g1i2z", null, je, { narrow: e(F) }), L(xr, ae), xa = Ge(qa, 1, "lane svelte-5g1i2z", null, xa, { narrow: e(F) }), Yr = Ut(qa, "", Yr, {
        width: "44px",
        left: `${(e(F) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), ve(ca, "title", `${e(q) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ve(ca, "aria-label", e(q) >= 0 ? "Previous in this stack" : "Previous"), ca.disabled = e(q) >= 0 ? e(q) === 0 : !m(), Ur = Ge(Sr, 1, "lane svelte-5g1i2z", null, Ur, { narrow: e(F) }), Kr = Ut(Sr, "", Kr, {
        width: "44px",
        right: `${(e(F) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), ve(Qt, "title", `${e(q) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ve(Qt, "aria-label", e(q) >= 0 ? "Next in this stack" : "Next"), Qt.disabled = e(q) >= 0 ? e(q) === r().length - 1 : !k(), Jn = Ut(Ca, "", Jn, {
        width: "44px",
        right: `${(e(F) ? e(E) : (e(E) - z) / 2) ?? ""}px`
      }), ve(Wa, "title", e(q) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(dt)?.day ? pr(e(dt).day, e(F) ? "short" : "long") : ""
    ]
  ), Ot("wheel", Zt, Ye), Z("click", ca, () => zn(-1)), Z("click", Qt, () => zn(1)), Z("click", Wa, hn), Nr(Zt, "clientWidth", (ae) => g(O, ae)), Nr(Zt, "clientHeight", (ae) => g(D, ae)), b(n, Zt), Dt();
}
jt(["click"]);
var k_ = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), S_ = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), M_ = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), E_ = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function T_(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null);
  async function o() {
    g(r, !0), g(s, null);
    try {
      g(a, await Ht.probe(), !0);
    } catch (v) {
      g(s, String(v), !0);
    } finally {
      g(r, !1);
    }
  }
  var l = E_(), i = f(l), u = f(i), c = h(i, 2);
  {
    var d = (v) => {
      var m = k_(), k = f(m);
      N(() => L(k, e(s))), b(v, m);
    }, _ = (v) => {
      var m = Zn(), k = Je(m);
      {
        var w = (x) => {
          var S = S_(), R = f(S);
          N(
            (O) => L(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), b(x, S);
        }, p = (x) => {
          var S = M_(), R = f(S), O = f(R), D = h(R, 2), T = f(D);
          N(
            (z) => {
              L(O, z), L(T, e(a).command);
            },
            [() => gt(e(a).worklist)]
          ), b(x, S);
        };
        X(k, (x) => {
          e(a).worklist === 0 ? x(w) : x(p, -1);
        });
      }
      b(v, m);
    };
    X(c, (v) => {
      e(s) ? v(d) : e(a) && v(_, 1);
    });
  }
  N(() => {
    i.disabled = e(r), L(u, e(r) ? "Checking…" : "Check for unmeasured files");
  }), Z("click", i, o), b(n, l), Dt();
}
jt(["click"]);
var A_ = /* @__PURE__ */ M("<button> </button>"), R_ = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), P_ = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), z_ = /* @__PURE__ */ Vn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), O_ = /* @__PURE__ */ Vn('<path d="m4 4 8 8M12 4l-8 8"></path>'), C_ = /* @__PURE__ */ Vn('<circle cx="8" cy="8"></circle>'), L_ = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), N_ = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), I_ = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), D_ = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function j_(n, t) {
  It(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(!1), o = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null);
  const u = /* @__PURE__ */ W(() => e(r)?.state === "running"), c = /* @__PURE__ */ W(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ W(() => e(r)?.steps.find((Y) => Y.state === "failed"));
  zt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function _() {
    try {
      const Y = await Ht.rebuildStatus();
      g(r, Y, !0), g(o, null), Y.state === "done" && Y.started_at !== e(i) && (g(i, Y.started_at, !0), t.oncomplete?.());
    } catch (Y) {
      g(o, String(Y), !0);
    }
  }
  mn(() => {
    _();
  }), zt(() => {
    if (!e(u)) return;
    const Y = setInterval(_, 700);
    return () => clearInterval(Y);
  });
  async function v() {
    g(s, !0), g(o, null);
    try {
      g(r, await Ht.rebuild(), !0);
    } catch (Y) {
      g(o, String(Y), !0);
    }
  }
  var m = D_(), k = Je(m), w = f(k), p = f(w), x = h(w, 2);
  {
    var S = (Y) => {
      var pe = A_();
      let Se;
      var de = f(pe);
      N(() => {
        Se = Ge(pe, 1, "link svelte-1xjbga", null, Se, { bad: e(r).state === "failed" }), L(de, e(u) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), Z("click", pe, () => g(s, !0)), b(Y, pe);
    };
    X(x, (Y) => {
      e(r) && e(r).state !== "idle" && Y(S);
    });
  }
  var R = h(k, 2), O = f(R), D = f(O), T = f(D), z = h(D, 2);
  {
    var F = (Y) => {
      var pe = R_(), Se = f(pe);
      N(() => L(Se, e(o))), b(Y, pe);
    };
    X(z, (Y) => {
      e(o) && Y(F);
    });
  }
  var j = h(z, 2), E = f(j);
  {
    var C = (Y) => {
      var pe = fn();
      N(() => L(pe, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), b(Y, pe);
    }, I = (Y) => {
      var pe = fn("The grid now matches your rules.");
      b(Y, pe);
    }, K = (Y) => {
      var pe = fn("This can take a few minutes. You can close this and it carries on.");
      b(Y, pe);
    };
    X(E, (Y) => {
      e(r)?.state === "failed" ? Y(C) : e(r)?.state === "done" ? Y(I, 1) : e(u) && Y(K, 2);
    });
  }
  var H = h(j, 2);
  {
    var ee = (Y) => {
      var pe = P_(), Se = f(pe);
      N(() => L(Se, e(r).error)), b(Y, pe);
    };
    X(H, (Y) => {
      e(r)?.state === "failed" && Y(ee);
    });
  }
  var V = h(H, 2);
  xt(V, 21, () => e(r)?.steps ?? [], Ia, (Y, pe) => {
    var Se = N_(), de = f(Se), ue = f(de), _e = f(ue);
    {
      var We = (ct) => {
        var st = z_();
        b(ct, st);
      }, te = (ct) => {
        var st = O_();
        b(ct, st);
      }, we = (ct) => {
        var st = C_();
        N(() => ve(st, "r", e(pe).state === "running" ? 4 : 2)), b(ct, st);
      };
      X(_e, (ct) => {
        e(pe).state === "done" ? ct(We) : e(pe).state === "failed" ? ct(te, 1) : ct(we, -1);
      });
    }
    var ie = h(de, 2), be = f(ie), Xe = h(be), rt = f(Xe), Ee = h(ie, 2), Me = f(Ee), Ye = h(Ee, 2);
    {
      var Ue = (ct) => {
        var st = L_(), At = h(f(st), 2), Ie = f(At);
        N(
          ($e) => {
            st.open = e(pe).state === "failed", L(Ie, $e);
          },
          [() => e(pe).log.join(`
`)]
        ), b(ct, st);
      };
      X(Ye, (ct) => {
        e(pe).log.length && ct(Ue);
      });
    }
    N(() => {
      Ge(Se, 1, cl(e(pe).state), "svelte-1xjbga"), L(be, a[e(pe).name] ?? e(pe).name), L(rt, `, ${e(pe).state ?? ""}`), L(Me, e(pe).seconds === null ? "" : e(pe).seconds + " s");
    }), b(Y, Se);
  });
  var oe = h(V, 2);
  {
    var ne = (Y) => {
      var pe = I_(), Se = h(f(pe), 6), de = f(Se);
      N(() => L(de, `python -m photolib.restore_state ${e(c) ?? ""}`)), b(Y, pe);
    };
    X(oe, (Y) => {
      e(c) && Y(ne);
    });
  }
  var fe = h(oe, 2), q = f(fe), G = f(q), Q = h(q, 2);
  ll(Q, !0), Un(R, (Y) => g(l, Y), () => e(l)), N(() => {
    w.disabled = e(u), L(p, e(u) ? "Applying…" : "Apply to grid"), L(T, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), L(G, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), Z("click", w, v), Ot("close", R, () => g(s, !1)), Z("click", R, (Y) => Y.target === e(l) && g(s, !1)), Z("click", Q, () => g(s, !1)), b(n, m), Dt();
}
jt(["click"]);
var F_ = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), jc = /* @__PURE__ */ M("<option> </option>"), B_ = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), H_ = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function q_(n, t) {
  It(t, !0);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), _ = /* @__PURE__ */ W(() => a() ? i[a().column] ?? ["="] : ["="]), v = /* @__PURE__ */ W(() => !!a() && a().op !== "is null"), m = /* @__PURE__ */ W(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ W(() => {
    if (!s())
      return o() ? "Counting…" : e(m) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, D = Qn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const T = `${gt(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${D})`;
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
  var p = Zn(), x = Je(p);
  {
    var S = (O) => {
      var D = F_(), T = f(D), z = f(T), F = h(T, 2);
      N((j) => L(z, `Showing ${j ?? ""}.`), [() => Qo(a()).toLowerCase()]), Z("click", F, function(...j) {
        t.onclear?.apply(this, j);
      }), b(O, D);
    }, R = (O) => {
      var D = H_(), T = f(D), z = f(T), F = f(z);
      F.value = F.__value = "exclude";
      var j = h(F);
      j.value = j.__value = "include";
      var E;
      Ro(z);
      var C = h(z, 2);
      xt(C, 21, () => l, Ia, (te, we) => {
        var ie = jc(), be = f(ie), Xe = {};
        N(() => {
          L(be, u[e(we)]), Xe !== (Xe = e(we)) && (ie.value = (ie.__value = e(we)) ?? "");
        }), b(te, ie);
      });
      var I;
      Ro(C);
      var K = h(C, 2);
      xt(K, 21, () => e(_), Ia, (te, we) => {
        var ie = jc(), be = f(ie), Xe = {};
        N(() => {
          L(be, c[e(we)]), Xe !== (Xe = e(we)) && (ie.value = (ie.__value = e(we)) ?? "");
        }), b(te, ie);
      });
      var H;
      Ro(K);
      var ee = h(K, 2);
      {
        var V = (te) => {
          var we = B_();
          N(() => hr(we, a().value ?? "")), Z("input", we, (ie) => w("value", ie.currentTarget.value)), b(te, we);
        };
        X(ee, (te) => {
          e(v) && te(V);
        });
      }
      var oe = h(ee, 2), ne = f(oe);
      ne.value = ne.__value = "end";
      var fe = h(ne);
      fe.value = fe.__value = "0";
      var q;
      Ro(oe);
      var G = h(T, 2), Q = f(G), Y = f(Q), pe = f(Y), Se = h(Y, 2), de = f(Se), ue = h(Q, 2), _e = f(ue), We = h(ue, 2);
      N(
        (te, we, ie) => {
          E !== (E = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", ro(z, a().decision ?? "exclude")), I !== (I = a().column) && (C.value = (C.__value = a().column) ?? "", ro(C, a().column)), H !== (H = a().op) && (K.value = (K.__value = a().op) ?? "", ro(K, a().op)), q !== (q = te) && (oe.value = (oe.__value = te) ?? "", ro(oe, te)), L(pe, e(k)), ve(Se, "title", we), L(de, ie), ue.disabled = r(), L(_e, r() ? "Saving…" : e(m) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => Np(a()),
          () => Qo(a())
        ]
      ), Z("change", z, (te) => w("decision", te.currentTarget.value)), Z("change", C, (te) => w("column", te.currentTarget.value)), Z("change", K, (te) => w("op", te.currentTarget.value)), Z("change", oe, (te) => w("at", te.currentTarget.value)), Z("click", ue, function(...te) {
        t.onconfirm?.apply(this, te);
      }), Z("click", We, function(...te) {
        t.onclear?.apply(this, te);
      }), b(O, D);
    };
    X(x, (O) => {
      a() && t.screen.rule === !1 ? O(S) : a() && O(R, 1);
    });
  }
  b(n, p), Dt();
}
jt(["click", "change", "input"]);
var W_ = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), Y_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), U_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), K_ = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function G_(n, t) {
  It(t, !0);
  let a = se(t, "rules", 19, () => []), r = se(t, "unmatched", 3, null), s = se(t, "busy", 3, !1);
  var o = K_(), l = f(o), i = h(f(l));
  {
    var u = (w) => {
      var p = W_(), x = f(p);
      N(() => L(x, a().length)), b(w, p);
    };
    X(i, (w) => {
      a().length && w(u);
    });
  }
  var c = h(l, 2), d = f(c), _ = h(c, 2), v = f(_);
  xt(v, 19, a, (w) => w.id, (w, p, x) => {
    var S = Y_(), R = f(S), O = f(R), D = h(R, 2), T = f(D), z = h(D, 2);
    let F;
    var j = f(z), E = h(z, 2), C = f(E), I = h(E, 2), K = f(I), H = h(K, 2), ee = h(H, 2);
    N(
      (V, oe, ne) => {
        L(O, e(x) + 1), ve(D, "title", e(p).predicate), L(T, V), F = Ge(z, 1, "dec svelte-aof9c2", null, F, { exclude: e(p).decision === "exclude" }), L(j, e(p).decision === "exclude" ? "Exclude" : "Keep"), L(C, `${oe ?? ""} files · ${ne ?? ""}`), K.disabled = s() || e(x) === 0, ve(K, "aria-label", `Move rule ${e(x) + 1} up`), H.disabled = s() || e(x) === a().length - 1, ve(H, "aria-label", `Move rule ${e(x) + 1} down`), ee.disabled = s(), ve(ee, "aria-label", `Delete rule ${e(x) + 1}`);
      },
      [
        () => Qo(e(p).term),
        () => gt(e(p).paths),
        () => Qn(e(p).bytes)
      ]
    ), Z("click", K, () => t.onmove(e(p), e(x) - 1)), Z("click", H, () => t.onmove(e(p), e(x) + 1)), Z("click", ee, () => t.ondelete(e(p))), b(w, S);
  });
  var m = h(v, 2);
  {
    var k = (w) => {
      var p = U_(), x = h(f(p), 6), S = f(x);
      N((R, O) => L(S, `${R ?? ""} files · ${O ?? ""}`), [
        () => gt(r().paths),
        () => Qn(r().bytes)
      ]), b(w, p);
    };
    X(m, (w) => {
      r() && w(k);
    });
  }
  N(() => L(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), b(n, o), Dt();
}
jt(["click"]);
function tl(n) {
  return n.k ?? n.s;
}
function ws(n) {
  const t = n.m ?? [n];
  return {
    key: tl(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function X_(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || V_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function V_(n, t) {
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
function J_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function Z_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Ud(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Ud(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function Q_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return Z_(n) + `
` + a;
}
function $_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const u = (c) => Wn(n[c.from]) !== Wn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, d, _, v, m = null, k = !1, w = Ys) {
      (!(d === r && _ === s && m === o && k === l && w === i) || c[0] !== n[0] || c.length < a) && (t = [], a = 0, r = d, s = _, o = m, l = k, i = w), n = c, !(r <= 0) && (a = Bo(t, n, a, r, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(c) {
      const d = Gn(t, c, c);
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
      const d = Gn(t, c, c);
      if (!d) return -1;
      const _ = t[d[0]];
      return (_.top < c ? t[d[0] + 1] ?? _ : _).from;
    },
    step: (c, d, _, v) => eb({ rows: t, items: n, width: r, look: s }, c, d, _, v)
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
function eb({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const u = n[n.length - 1].to - 1, c = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: u }[o];
  if (c !== void 0) return { at: Math.max(0, Math.min(u, c)), goal: null };
  const d = Kd(n, s);
  let _;
  if (o === "ArrowUp") _ = d - 1;
  else if (o === "ArrowDown") _ = d + 1;
  else if (o === "PageUp") _ = Math.min(d - 1, p(n[d].top - l));
  else if (o === "PageDown") _ = Math.max(d + 1, p(n[d].top + l));
  else return null;
  const v = mr(n[d], t, a, r)[s - n[d].from], m = i ?? v.x + v.w / 2;
  if (_ < 0 || _ >= n.length) return { at: s, goal: m };
  const k = (x) => Math.max(x.x - m, m - x.x - x.w, 0);
  return { at: mr(n[_], t, a, r).reduce(
    (x, S) => k(S) < k(x) ? S : x
  ).index, goal: m };
  function p(x) {
    return Gn(n, x, x)[0];
  }
}
function tb(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: w, top: p }, x) => {
    if (!w) return;
    const S = w.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: w, top: p, end: Math.max(p, Math.min(t, n[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((w) => w.held), l = o[0].day > o.at(-1).day, i = s.length;
  let u = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), c = Math.min(36, Math.floor((a - 12 * u) / i));
  const d = c >= 14;
  d || (u = 14, c = Math.min(36, a / i));
  const _ = d ? s.find((w) => w.year === r) ?? s[0] : null, v = i * c + (d ? 12 * u : 0) - Math.max(0, c - u);
  let m = Math.max(0, Math.floor((a - v) / 2));
  return { rungs: s.map((w) => {
    const p = { year: w.year, y: m, tall: c + (w === _ ? 12 * u : 0), slots: Array(12).fill(null) }, x = w === _ ? u : Math.max(0, c - u) / 12;
    for (const S of w.held) {
      const R = Number(S.day.slice(5, 7)) - 1, O = l ? 11 - R : R;
      p.slots[O] = { ...S, y: m + u + O * x, tall: x };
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
var nb = /* @__PURE__ */ M("<b> </b>"), ab = /* @__PURE__ */ M("<div><span> </span> <!></div>"), rb = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function sb(n, t) {
  It(t, !0);
  let a = se(t, "months", 19, () => []), r = se(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ J(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ J(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ J(
    null
    // the pointer, down the edge
  ), u = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ J(
    null
    // the year that is open
  );
  const _ = /* @__PURE__ */ W(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), v = /* @__PURE__ */ W(() => tb(a(), e(_), e(l), e(d))), m = /* @__PURE__ */ W(() => e(v).rungs), k = /* @__PURE__ */ W(() => e(i) === null || !e(m).length ? null : zl(e(v), e(i))), w = /* @__PURE__ */ W(() => {
    const C = Array.from({ length: 12 }, (I, K) => eg(`2001-${String(K + 1).padStart(2, "0")}-01`).name[0]);
    return e(v).newest ? C.reverse() : C;
  });
  zt(() => {
    const C = e(o)?.slice(0, 4);
    if (e(u) || !C) return;
    const I = setTimeout(() => g(d, C, !0), s);
    return () => clearTimeout(I);
  });
  let p = null;
  zt(() => {
    r() || !a().length || (p = null, gn(S));
  });
  function x({ day: C, top: I }) {
    window.scrollTo(0, I), p = { day: C, y: window.scrollY }, S();
  }
  function S() {
    p?.y !== window.scrollY && (p = null);
    const C = p ? p.day : t.dayAt(window.scrollY);
    C !== void 0 && C?.slice(0, 7) !== e(o)?.slice(0, 7) && g(o, C, !0), e(o) && g(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), mn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (C) => Math.max(0, Math.min(e(l), C.clientY - C.currentTarget.getBoundingClientRect().top));
  function O(C) {
    C.button !== 0 || !e(m).length || (C.preventDefault(), C.currentTarget.setPointerCapture(C.pointerId), g(u, !0), g(i, R(C), !0), x(zl(e(v), e(i))));
  }
  function D(C) {
    const I = e(i);
    g(i, R(C), !0), e(u) && e(i) !== I && x(zl(e(v), e(i)));
  }
  function T(C) {
    g(u, !1), g(i, null), C.pointerType !== "mouse" && g(c, !1);
  }
  function z() {
    e(u) || (g(c, !1), g(i, null));
  }
  var F = rb();
  let j, E;
  xt(F, 21, () => a().length > 1 ? e(m) : [], (C) => C.year, (C, I) => {
    const K = /* @__PURE__ */ W(() => e(o)?.startsWith(e(I).year));
    var H = ab();
    let ee, V;
    var oe = f(H);
    let ne;
    var fe = f(oe), q = h(oe, 2);
    xt(q, 17, () => e(I).slots, Ia, (G, Q, Y) => {
      var pe = nb();
      let Se;
      Ut(pe, "", {}, { "--slot": Y + 1 });
      var de = f(pe);
      N(
        (ue) => {
          Se = Ge(pe, 1, "svelte-13u5rpl", null, Se, ue), L(de, e(Q) ? e(w)[Y] : "");
        },
        [
          () => ({
            none: !e(Q),
            here: e(K) && e(Q)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(Q) && e(Q).day === e(k)?.day
          })
        ]
      ), b(G, pe);
    }), N(
      (G, Q) => {
        ee = Ge(H, 1, "rung svelte-13u5rpl", null, ee, { open: e(v).named && e(I).year === e(d) }), V = Ut(H, "", V, { "--y": `${e(I).y ?? ""}px` }), ne = Ge(oe, 1, "svelte-13u5rpl", null, ne, G), L(fe, Q);
      },
      [
        () => ({
          here: e(K),
          aim: e(k)?.day.startsWith(e(I).year)
        }),
        () => e(I).year.slice(2)
      ]
    ), b(C, H);
  }), N(() => {
    j = Ge(F, 1, "edge svelte-13u5rpl", null, j, { using: e(c) }), ve(F, "hidden", r()), E = Ut(F, "", E, { "--pitch": `${e(v).pitch ?? ""}px` });
  }), Ot("pointerenter", F, () => g(c, !0)), Z("pointerdown", F, O), Z("pointermove", F, D), Z("pointerup", F, T), Ot("pointercancel", F, T), Ot("pointerleave", F, z), Nr(F, "clientHeight", (C) => g(l, C)), b(n, F), Dt();
}
jt(["pointerdown", "pointermove", "pointerup"]);
const rs = 640, ob = rs * rs / 2, cr = 32, Bc = 24, Hc = 8, lb = 3, ib = 15e3, cb = 2, ub = 4, db = 80;
function fb(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), c = [], d = [];
  let _ = [], v = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), w = 0, p = 0, x = 0, S = 0, R = !1, O = !1;
  function D(I) {
    if (!O) {
      _ = I.slice(0, cr * (R ? s.length : Bc)), v = new Set(_);
      for (let K = _.length - 1; K >= 0; K--) {
        const H = o.get(_[K]);
        H !== void 0 && (o.delete(_[K]), o.set(_[K], H));
      }
      T();
    }
  }
  function T() {
    const I = performance.now();
    for (; !O && x < lb && c.length < Hc * 2; ) {
      const K = [];
      for (const H of _)
        if (!(o.has(H) || i.has(H) || I - (u.get(H) ?? -1 / 0) < ib) && K.push(H) === Hc)
          break;
      if (!K.length) return;
      for (const H of K) i.add(H);
      z(K);
    }
  }
  async function z(I) {
    x++;
    try {
      const K = await fetch("/g?l=" + I.join("."));
      if (!K.ok) throw new Error(String(K.status));
      const H = new Uint8Array(await K.arrayBuffer());
      let ee = I.length;
      I.forEach((V, oe) => {
        if (H[oe] !== 1) {
          u.set(V, performance.now()), i.delete(V);
          return;
        }
        c.push({ hash: V, data: H.subarray(ee, ee += ob) });
      });
    } catch {
      for (const K of I)
        u.set(K, performance.now()), i.delete(K);
    }
    x--, !O && (c.length && !S && (S = requestAnimationFrame(E)), T());
  }
  function F() {
    for (; !R; ) j();
    if (l.length) return l.pop();
    for (const [I, K] of o)
      if (!(v.has(I) || m.has(I)))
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
    if (S = 0, O) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const I = performance.now() + 2;
    for (; c.length && d.length < ub && performance.now() < I; ) {
      for (let K = 0; K < cb && c.length; ) {
        const { hash: H, data: ee } = c.shift();
        if (i.delete(H), !v.has(H)) continue;
        const V = F();
        if (V === null) {
          u.set(H, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(V / cr)]), n.compressedTexSubImage3D(r, 0, 0, 0, V % cr, rs, rs, 1, t, ee), o.set(H, V), k.add(H), K++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    c.length && (S = requestAnimationFrame(E)), k.size && !p && (p = setTimeout(C, Math.max(0, w + db - performance.now()))), T();
  }
  function C() {
    p = 0, w = performance.now();
    const I = k;
    k = /* @__PURE__ */ new Set(), a(I);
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
      O = !0, cancelAnimationFrame(S), clearTimeout(p), c.length = 0, o.clear();
    }
  };
}
const Ar = 256, qc = Ar * Ar / 2, hb = 0.9, ys = 256, vb = 128, gb = 64, Wc = 2, pb = 2, mb = 5e3, _b = 8, bb = 16, wb = 4, yb = 5, Yc = 1, Uc = [4, 4, 4, 4, 3, 2], Ol = 21, Fi = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, xb = 12, kb = `#version 300 es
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
}`, Sb = `#version 300 es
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
const li = (n) => n > Ar * hb;
function Mb(n, t, a, r, s) {
  const o = s ? a - t * (1 + Yc) : t * Yc;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function Eb(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, kb], [n.FRAGMENT_SHADER, Sb]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function Tb(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? Eb(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, u = r.getParameter(r.MAX_TEXTURE_SIZE), c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set(), v = [];
  let m = 0, k = !1, w = !1;
  r.useProgram(o);
  const p = (Ie) => r.getUniformLocation(o, Ie), x = p("size"), S = p("from"), R = p("to"), O = p("turn"), D = p("spread"), T = p("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Ie of Uc.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const F = fb(r, l, (Ie) => {
    for (const $e of Ie) _e.has($e) && (te = !0);
    te && t.arrived();
  }), j = [];
  let E = 0, C = !1, I = 0, K = 0;
  function H() {
    for (; !w && !k && !C && E < Wc && E + j.length < Wc + pb; ) {
      const Ie = t.next(gb);
      if (!Ie.length) break;
      for (const $e of Ie) d.add($e);
      V(Ie);
    }
    w || E || j.length || (_.size && !k && !K && I < _b && (K = setTimeout(ee, mb * 2 ** Math.min(I++, 4))), t.idle());
  }
  function ee() {
    clearTimeout(K), K = 0, C = !1;
    for (const Ie of _) d.delete(Ie);
    _.clear(), H();
  }
  async function V(Ie) {
    E++;
    try {
      const $e = await fetch("/g?s=" + Ie.join("."));
      if (!$e.ok) throw new Error(String($e.status));
      const ge = new Uint8Array(await $e.arrayBuffer()), xe = Ie.filter((Ae, Be) => ge[Be] === 1);
      xe.length && (j.push({ hashes: xe, data: ge.subarray(Ie.length) }), I = 0), Ie.forEach((Ae, Be) => ge[Be] === 1 || _.add(Ae));
    } catch {
      for (const $e of Ie) _.add($e);
      C = !0;
    }
    E--, !w && (j.length && fe(), H());
  }
  const oe = [];
  let ne = 0;
  function fe() {
    !ne && !w && (ne = requestAnimationFrame(q));
  }
  function q() {
    if (ne = 0, w) return;
    for (; oe.length && r.getSyncParameter(oe[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(oe.shift());
    const Ie = performance.now() + 2;
    let $e = !1;
    for (; j.length && !k && oe.length < wb && performance.now() < Ie; ) {
      const ge = j[0], xe = m % ys;
      if (xe === 0 && !G()) break;
      const Ae = Math.min(bb, ge.hashes.length, ys - xe);
      r.bindTexture(i, v[Math.floor(m / ys)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        xe,
        Ar,
        Ar,
        Ae,
        l,
        ge.data.subarray(0, Ae * qc)
      );
      for (const Be of ge.hashes.splice(0, Ae))
        c.set(Be, m++), ue.has(Be) && (te = !0);
      ge.data = ge.data.subarray(Ae * qc), ge.hashes.length || j.shift(), oe.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), $e = !0;
    }
    k && (j.length = 0), $e && t.arrived(), j.length && fe(), H();
  }
  function G() {
    if (v.length >= vb)
      return k = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Ar, Ar, ys), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), v.push(Ie), !0);
  }
  let Q = 0, Y = 0, pe = 0, Se = 0, de = !0;
  const ue = /* @__PURE__ */ new Set(), _e = /* @__PURE__ */ new Set();
  let We = /* @__PURE__ */ new Set(), te = !1, we = "";
  function ie() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === we && !de) return !1;
    we = Ie;
    const { rim: $e, ink: ge, drops: xe, shine: Ae, dim: Be } = Fi[we];
    return r.uniform1f(p("px"), Se), r.uniform4fv(p("rim"), $e), r.uniform3fv(p("shadow"), ge), r.uniform3fv(p("drops"), xe), r.uniform1f(p("shine"), Ae), r.uniform1f(p("dim"), Be), !0;
  }
  function be(Ie, $e, ge) {
    $e === Y && Ie === pe && ge === Se || (Y = $e, pe = Ie, Se = ge, a.width = Math.round(Ie * ge), a.height = Math.round($e * ge), a.style.width = Ie + "px", a.style.height = $e + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(x, a.width, a.height), de = !0);
  }
  function Xe({ rows: Ie, items: $e, width: ge, look: xe, top: Ae, upward: Be, vh: nt, whole: lt, between: kt }) {
    if (w || ge <= 0) return;
    const le = window.devicePixelRatio || 1, ce = Math.min(nt * yb, Math.ceil(lt), Math.floor(u / le));
    if (a.hidden = ce <= 0, a.hidden) return;
    be(ge, ce, le), ie() && (de = !0);
    const Ce = Mb(Ae, nt, Y, lt, Be), De = Ae - Q < nt * (Be ? 2 : 0.25) && Q > 0 || Q + Y - Ae - nt < nt * (Be ? 0.25 : 2) && Q + Y < lt;
    if (!de && (!De || Ce === Q)) return;
    de = !1, Q = Ce, a.style.transform = "translateY(" + Q + "px)";
    const pt = [], yt = kt(Q, Q + Y);
    for (let Oe = yt ? yt[0] : 0; yt && Oe <= yt[1]; Oe++) {
      const { top: ut, height: mt } = Ie[Oe];
      for (const { index: St, x: _t, w: $, dy: ke } of mr(Ie[Oe], $e, ge, xe)) {
        const Fe = { x: _t, y: ut + ke, w: $, h: mt - ke };
        pt.push({ index: St, a: Fe, b: Fe, fade: 0 });
      }
    }
    const He = rt(pt, $e, xe, Q, Q);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, He.data, r.STREAM_DRAW), Ee(He);
  }
  function rt(Ie, $e, ge, xe, Ae) {
    const Be = Se;
    ue.clear(), _e.clear(), We = /* @__PURE__ */ new Set(), te = !1;
    const nt = [[], []];
    let lt = 0;
    const kt = (De, pt, yt, He, Oe, ut, mt) => {
      let St = c.get(De.s);
      St === void 0 && (ue.add(De.s), St = c.get(pt.s), De = pt);
      let _t = St === void 0 ? null : v[Math.floor(St / ys)], $ = St === void 0 ? -1 : St % ys;
      const ke = li(Math.max(He.w, He.h, Oe.w, Oe.h) * Be);
      if (ut <= 0 && (ke || St === void 0)) {
        const Le = F.find(De.s);
        Le && ({ texture: _t, layer: $ } = Le), ke && (Le ? We : _e).add(De.s);
      }
      const [Fe, et] = oi(De, He.w, He.h), [bt, wt] = He === Oe ? [Fe, et] : oi(De, Oe.w, Oe.h), dt = nt[mt ? 0 : 1][Math.max(0, ut)] ??= /* @__PURE__ */ new Map();
      let Rt = dt.get(_t);
      Rt || dt.set(_t, Rt = []), Rt.push(
        He.x * Be,
        (He.y - xe) * Be,
        He.w * Be,
        He.h * Be,
        Oe.x * Be,
        (Oe.y - Ae) * Be,
        Oe.w * Be,
        Oe.h * Be,
        Fe,
        et,
        bt,
        wt,
        $,
        (ut < 0 ? 3 : 5) * Be,
        ut,
        mt,
        yt[0],
        yt[1],
        yt[2],
        Math.min(He.shown ?? He.h, He.h) * Be,
        Math.min(Oe.shown ?? Oe.h, Oe.h) * Be
      ), lt++;
    };
    for (const { index: De, a: pt, b: yt, fade: He } of Ie) {
      const Oe = $e[De], ut = c.has(Oe.s) ? [0, 0, 0] : t.colour(Oe);
      if (!ut) {
        ue.add(Oe.s);
        continue;
      }
      const mt = oo(ge, Oe);
      if (kt(Oe, Oe, ut, pt, yt, mt.length ? 0 : -1, He), !mt.length) continue;
      const St = Kc(ge, mt.length, pt), _t = pt === yt ? St : Kc(ge, mt.length, yt);
      mt.forEach(($, ke) => kt($, Oe, ut, St[ke], _t[ke], ke + 1, He));
    }
    for (const De of nt) De.reverse();
    const le = new Float32Array(lt * Ol);
    let ce = 0;
    for (const De of nt.flat())
      for (const pt of De?.values() ?? [])
        le.set(pt, ce), ce += pt.length;
    const Ce = nt.map(
      (De) => De.filter(Boolean).map(
        (pt) => [...pt].map(([yt, He]) => ({ texture: yt, floats: He.length }))
      )
    );
    return { data: le, passes: Ce };
  }
  function Ee({ passes: Ie }) {
    let $e = 0;
    for (const ge of Ie)
      for (const xe of ge) {
        ge.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(D, xb * Se), Me($e, xe.reduce((Ae, { floats: Be }) => Ae + Be, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(D, 0);
        for (const { texture: Ae, floats: Be } of xe)
          r.bindTexture(i, Ae), r.uniform1f(T, v.includes(Ae) ? Ar : F.SIDE), Me($e, Be), $e += Be;
      }
  }
  function Me(Ie, $e) {
    let ge = Ie * 4;
    Uc.forEach((xe, Ae) => {
      r.vertexAttribPointer(Ae, xe, r.FLOAT, !1, Ol * 4, ge), ge += xe * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, $e / Ol);
  }
  const Ye = r.createBuffer();
  let Ue = null;
  function ct(Ie, $e, ge, { width: xe, top: Ae, vh: Be }) {
    if (w) return;
    const nt = window.devicePixelRatio || 1;
    a.hidden = !1, be(xe, Math.max(Y, Be), nt), (Ae < Q || Ae + Be > Q + Y) && (Q = Ae < Q ? Ae : Ae + Be - Y, a.style.transform = "translateY(" + Q + "px)"), ie(), de = !0, r.bindBuffer(r.ARRAY_BUFFER, Ye), (Ue?.near !== Ie.near || te) && (Ue = { near: Ie.near, set: rt(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Ue.set.data, r.STATIC_DRAW), F.pin(We)), r.uniform1f(S, ($e[0] + Ae - Q) * nt), r.uniform1f(R, ($e[1] + Ae - Q) * nt), r.uniform1f(O, ge), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((Q + Y - Ae - Be) * nt), a.width, Math.ceil(Be * nt) + 1), Ee(Ue.set), r.disable(r.SCISSOR_TEST);
  }
  function st() {
    Ue = null, F.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(O, 0), de = !0;
  }
  function At() {
    w = !0, clearTimeout(K), cancelAnimationFrame(ne), j.length = 0, c.clear(), F.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    w || (At(), t.lost());
  }), n.prepend(a), {
    paint: Xe,
    glide: ct,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: st,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => c.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: F.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => We.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      I = 0, C ? ee() : H();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      de = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return te && (de = !0), te;
    },
    destroy() {
      At(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const On = 8, es = 18, Tr = 5, nl = 24, Ab = 3, Rb = 380, Gc = 50, Pb = 16, Gd = (n, t, a) => n + (t - n) * a;
function Cl(n, t, a, r, s = () => 0) {
  return Li(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const u = Gd(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: u + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Os = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, Xc = /* @__PURE__ */ new Map();
function zb(n, t) {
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
  u(0), i.fillStyle = Os(o);
  for (const [c, d, _] of [l.slice(3), l.slice(0, 3)])
    _ && (i.shadowColor = Os(o, _), i.shadowOffsetY = c * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", u(1), i.fillStyle = Os(s, s[3]), i.fill(), Xc.set(a, r), r;
}
function Ob({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, u = !1;
  const c = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set();
  let v = 0;
  function m(T) {
    T && c.add(T), v ||= requestAnimationFrame((z) => {
      v = 0;
      for (const E of d) E.draw(z);
      const F = performance.now() + Ab, j = [...c].map((E) => ({ one: E, near: a(E.el) }));
      j.sort((E, C) => Number(C.near) - Number(E.near));
      for (const { one: E, near: C } of j) {
        if (!C && performance.now() > F) break;
        c.delete(E), E.draw(z);
      }
      (c.size || d.size) && m();
    });
  }
  function k(T, z) {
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
        F ? k(z, F) : o.has(z) && x(z), s.has(z) && w(z);
    }, i.onerror = () => {
      u = !0, i = null;
      for (const T of [...o.keys()])
        x(T), s.has(T) && w(T);
    }, i;
  }
  function x(T) {
    if (l.has(T)) return;
    const z = new Image();
    if (z.fetchPriority = "low", z.src = n(T), z.complete && z.naturalWidth) {
      k(T, z);
      return;
    }
    l.set(T, z);
    const F = (j) => {
      l.get(T) === z && (l.delete(T), j && k(T, z), w(T));
    };
    z.decode().then(() => F(!0), () => F(!1));
  }
  function S(T) {
    const z = s.get(T);
    return z ? (s.delete(T), s.set(T, z), !0) : !1;
  }
  function R(T, z, F = null) {
    let j = T.filter((C) => !S(C));
    const E = j.length && F ? p() : null;
    E || j.forEach(x), j = j.filter((C) => !s.has(C));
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
    const ee = { el: T, came: V, draw: oe };
    function V(q) {
      F.delete(q), F.size || m(ee);
    }
    function oe(q, G = !1) {
      if (!j) return;
      const { frames: Q, w: Y, h: pe, look: Se, tint: de } = j;
      let ue = !1;
      H = Q.map((Me, Ye) => {
        const Ue = Math.min(1, Math.max(0, (q - I - Gc - (Ye + 1) * Pb) / Rb));
        return ue ||= Ue < 1 && K[Ye] !== C, Gd(K[Ye] ?? 0, C, 1 - (1 - Ue) ** 3);
      }), ue ? d.add(ee) : d.delete(ee);
      const _e = window.devicePixelRatio || 1, We = Cl(Se, Q.length, Y, pe, () => 1), te = Math.ceil(On - We[We.length - 1].y), we = Math.round((Y + On * 2) * _e), ie = Math.round((te + es) * _e);
      (T.width !== we || T.height !== ie) && (T.width = we, T.height = ie, T.style.width = Y + On * 2 + "px", T.style.height = te + es + "px", T.style.top = -te + "px", T.style.left = -On + "px");
      const be = document.documentElement.dataset.theme === "light" ? "light" : "dark", Xe = E ? getComputedStyle(T).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, we, ie), z.setTransform(_e, 0, 0, _e, On * _e, te * _e);
      const rt = Cl(Se, Q.length, Y, pe, (Me) => H[Me]);
      for (let Me = rt.length - 1; Me >= 0; Me--)
        ne(rt[Me], Q[Me], de, Me + 1, be, _e, Xe, G);
      if (G) return;
      const Ee = z.createLinearGradient(0, Tr - 1, 0, es);
      Ee.addColorStop(0, "rgb(0 0 0 / 0)"), Ee.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = Ee, z.fillRect(-On, Tr - 1, Y + On * 2, es), z.globalCompositeOperation = "source-over";
    }
    function ne({ x: q, y: G, w: Q, h: Y }, pe, Se, de, ue, _e, We, te) {
      const { shine: we, dim: ie, rim: be } = Fi[ue];
      if (te) {
        const ct = (st, At) => {
          z.beginPath(), z.roundRect(q - st, G - st, Q + st * 2, es - G + Tr * 2, Tr + st), z.fillStyle = At, z.fill();
        };
        ct(1, Os(be, be[3])), ct(0, Os(Se.map((st) => st * (1 - ie * de))));
        return;
      }
      const Xe = zb(ue, _e), rt = Math.min(nl, Q / 2 + On) * _e, Ee = Math.min(Y, es - G), Me = (ct, st, At, Ie, $e) => z.drawImage(Xe, ct, 0, st, $e * _e, At, G - On, Ie, $e);
      Me(0, rt, q - On, rt / _e, On + Ee), Me(nl * _e, _e, q - On + rt / _e, Q + On * 2 - rt * 2 / _e, On + 1), Me(Xe.width - rt, rt, q + Q + On - rt / _e, rt / _e, On + Ee);
      const Ye = (ct = 0) => z.roundRect(q, G + ct, Q, Ee + Tr, [Tr, Tr, 0, 0]);
      z.save(), z.beginPath(), Ye(), z.fillStyle = Os(Se), z.fill(), z.clip();
      const Ue = s.get(pe.s);
      if (Ue) {
        const [ct, st] = oi({ w: Ue.width, h: Ue.height }, Q, Y), [At, Ie] = [Ue.width * ct, Ue.height * st], [$e, ge] = [(Ue.width - At) / 2, (Ue.height - Ie) / 2];
        z.drawImage(Ue, $e, ge, At, Ie * Ee / Y, q, G, Q, Ee);
      }
      z.globalAlpha = We ? 0.5 : ie * de, z.fillStyle = We || "#000", z.fillRect(q, G, Q, Ee), we && (z.beginPath(), Ye(), Ye(1), z.globalAlpha = we, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function fe() {
      for (const q of F) O(q, ee);
      F.clear();
    }
    return {
      el: T,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(q, G, Q, Y, pe, Se = null) {
        fe(), j = { frames: q, w: G, h: Q, look: Y, tint: pe ?? [0.12, 0.12, 0.14] }, T.hidden = !1, _.add(ee), [C, I, K] = [0, 0, q.map(() => 0)];
        for (const de of R(q.map(({ s: ue }) => ue), ee, Se)) F.add(de);
        oe(performance.now(), F.size > 0);
      },
      /** The cover is another size. */
      resize(q, G) {
        j && (Object.assign(j, { w: q, h: G }), oe(performance.now()));
      },
      hide() {
        j && (fe(), j = null, E = !1, T.hidden = !0, _.delete(ee), c.delete(ee), d.delete(ee));
      },
      /** Pointed at, or not any more. */
      open(q) {
        !j || C === Number(q) || ([K, C, I] = [H, Number(q), performance.now()], q || (I -= Gc), d.add(ee), m(ee));
      },
      /** Selected, or not any more. */
      wash(q) {
        E !== q && (E = q, j && m(ee));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!j) return /* @__PURE__ */ new Map();
        const q = Cl(j.look, j.frames.length, j.w, j.h, (G) => H[G]);
        return new Map(j.frames.map(({ id: G }, Q) => [G, q[Q]]));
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
      const j = T.flatMap((E) => E.close ? E.list : []).slice(0, r / 2).reverse().filter((E) => !S(E)).reverse();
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
      cancelAnimationFrame(v), i?.terminate(), s.clear();
    }
  };
}
const Cb = 1.35, Lb = 1.55, Nb = 1.1, Ib = 25, Db = 15;
function jb({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? Ib : Db, l = r / 1e3, i = Math.log(n / a), u = (t + o * i) * l, c = Math.exp(-o * l), d = (i + u) * c, _ = (t - o * u) * c;
  return Math.abs(d) < 4e-4 && Math.abs(_) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: _ };
}
function Vc(n, t, a = null) {
  const r = t > n, s = (i, u) => r ? i / u : u / i, o = Ni.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? Lb : Cb));
  return a ? l.find((i) => s(a(i), a(n)) >= Nb) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Jc = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function Fb(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function Bb({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function Hb(n, t, a, r) {
  const s = (w, p) => {
    const x = w.rows[p];
    return mr(x, w.items, w.width, w.look).map(({ index: S, x: R, w: O, dy: D }) => ({
      index: S,
      x: R,
      y: x.top + D,
      w: O,
      h: x.height - D,
      top: x.top
    }));
  }, o = Gn(n.rows, ...a), l = Gn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), u = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: c, ofB: d } = Wb(n.rows, t.rows, i, u, n.middle, a[1] - a[0]), _ = [], v = ({ x: w, w: p }) => w + p <= 0 || w >= n.width, m = (w, [p, x]) => w.top + w.height >= p && w.top <= x;
  for (const [w, p] of c) {
    if (!m(n.rows[w], a) && !m(t.rows[p], r)) continue;
    const x = s(n, w), S = s(t, p), R = Math.max(x[0].index, S[0].index), O = Math.min(x[x.length - 1].index, S[S.length - 1].index), D = (T, z) => T[z - T[0].index];
    for (const T of x) {
      const { index: z } = T, F = z >= R && z <= O, j = z < R ? R : O, E = F ? D(S, z) : Zc(T, D(x, j), D(S, j));
      _.push({ index: z, a: T, b: E, only: F ? 0 : -1, fade: F || v(E) ? 0 : -1 });
    }
    for (const T of S) {
      const { index: z } = T;
      if (z >= R && z <= O) continue;
      const F = z < R ? R : O, j = Zc(T, D(S, F), D(x, F));
      _.push({ index: z, a: j, b: T, only: 1, fade: v(j) ? 0 : 1 });
    }
  }
  const k = (w, p, x, S, R) => {
    const [O, D] = al(w.rows, i, u);
    for (let T = O; T <= D; T++) {
      if (S.has(T) || !m(w.rows[T], x)) continue;
      const z = Yb(w, p, S, T);
      for (const F of s(w, T)) {
        const j = z(F);
        _.push({ index: F.index, a: R < 0 ? F : j, b: R < 0 ? j : F, only: R, fade: R });
      }
    }
  };
  return k(n, t, a, c, -1), k(t, n, r, d, 1), _;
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
function qb(n, t, a) {
  let [r] = al(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function Wb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = al(n, a, r), [u, c] = al(t, a, r), d = [];
  for (let m = l, k = u; m <= i && k <= c; ) {
    const w = Math.min(n[m].to, t[k].to) - Math.max(n[m].from, t[k].from), p = Math.abs(n[m].top + n[m].height / 2 - s);
    w > 0 && d.push({ i: m, j: k, worth: w / (1 + 2 * p / o) }), n[m].to < t[k].to ? m++ : k++;
  }
  d.sort((m, k) => k.worth - m.worth);
  const _ = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map();
  for (const { i: m, j: k } of d)
    _.has(m) || v.has(k) || (_.set(m, k), v.set(k, m));
  return { ofA: _, ofB: v };
}
function Zc(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function Yb(n, t, a, r) {
  const s = t.size / n.size, o = (v) => v.top + v.height / 2, l = (v) => {
    for (let m = r + v; n.rows[m] && Math.abs(m - r) < 12; m += v)
      if (a.has(m)) return { here: o(n.rows[m]), there: o(t.rows[a.get(m)]) };
    return null;
  }, i = o(n.rows[r]), u = l(-1), c = l(1), d = u ?? c ?? { here: n.middle, there: t.middle }, _ = u && c ? u.there + (c.there - u.there) * (i - u.here) / (c.here - u.here) : d.there + (i - d.here) * s;
  return (v) => ({ ...v, y: v.y + _ - i, top: v.top + _ - i });
}
const Qc = 2500, Ub = 6e4, Kb = 1500, $c = 2, Gb = 200, eu = 0.5, Xb = 2, Vb = 2, Jb = 3e3, Zb = 4, tu = 1, Ll = 2, nu = 4, Qb = 3e7, zo = 1.2, Oo = 110, $b = 40, ew = 2200, au = 120, tw = 450, nw = 4, aw = 80, ru = 150, rw = 900, sw = 4, ow = 400, xs = 8, lw = 12, iw = 4, cw = 48, su = 4, ou = 1, uw = 200, Mn = /* @__PURE__ */ new WeakMap();
function dw(n) {
  return Mn.get(n).photo.getBoundingClientRect();
}
function fw(n) {
  const { cards: t, photo: a, deck: r } = Mn.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: u, w: c, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + u, c, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function hw(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], u = [], c = [];
  let d = null;
  const _ = Ob({
    address: ac,
    online: xn,
    seen: (y) => dt.has(Number(y.parentElement?.dataset.index)),
    most: xn ? 1200 : 400
  });
  let v = 0;
  const m = [];
  let k = 0, w = null, p = a.look ?? "plain", x = p, S = a.order ?? null, R = a.beside ?? !1, O = a.tall ?? Ys, D = Ps(O), T = 0, z = null, F = null, j = null, E = null, C = !1, I = !1, K = 0, H = 0, ee = 0, V = a.onState || (() => {
  }), oe = !0, ne = 0, fe = !1, q = !1, G = null, Q = !1;
  const Y = () => C || m.length > 0;
  function pe(y) {
    y.length && !r.length && (k = Math.max(k, Wn(y[0])));
    for (const A of y) (Wn(A) <= k ? r : m).push(A);
    a.folded?.(m.length ? Wn(m[0]) : null, w);
  }
  function Se(y) {
    if (K <= 0) return;
    const A = s.length, B = je ? je.began : D;
    if (v = Bo(s, r, v, K, y, p, S, R, B), s.length > A) {
      const U = s[s.length - 1];
      T = U.top + U.height + Cn;
      for (const re of s.slice(A)) o.push(...El(re, r, K, p));
    }
    ue();
  }
  function de() {
    const y = w ? w.reduce((re, ye) => re + (ye.t <= k ? ye.tiles : 0), 0) : F;
    if (y === null || Y() || K <= 0 || v >= y) return 0;
    const A = s.length ? v / s.length : Math.max(1, K / D), B = s.length ? T / s.length : D + Cn, U = Math.round((y - v) / A * B);
    return Math.max(0, Math.min(U, Qb - T));
  }
  function ue() {
    n.style.height = T + de() + "px", t.style.top = Math.max(0, T - 1) + "px";
  }
  function _e() {
    return window.scrollY - n.offsetTop;
  }
  function We(y) {
    for (const re of [u, i])
      for (let ye = re.length - 1; ye >= 0; ye--)
        if (re[ye].classList.contains("stacked") === y) return re.splice(ye, 1)[0];
    const A = document.createElement("div");
    A.className = y ? "tile stacked" : "tile", A.tabIndex = -1;
    const B = document.createElement("div");
    B.className = "tile-photo";
    const U = document.createElement("img");
    return U.decoding = "async", U.draggable = !1, U.addEventListener("load", () => {
      Mn.get(A).thumbed = !0, $e(A);
    }), U.addEventListener("error", () => A.classList.add("missing")), B.appendChild(U), A.appendChild(B), Mn.set(A, { img: U, photo: B, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(A), A;
  }
  function te(y, A, B = !1) {
    const U = Mn.get(A);
    for (const re of [U.img, ...U.cards.map((ye) => ye.firstChild)])
      re.complete || re.removeAttribute("src");
    if (Ie(U), U.deck?.hide(), U.asked = U.thumbed = !1, A.classList.remove("loaded", "missing", "error", "found"), U.photo.style.backgroundImage = "", l.delete(y), wt.delete(y), U.kept = B && !A.contains(document.activeElement), U.kept) {
      u.push(A);
      return;
    }
    A.remove(), i.push(A);
  }
  function we(y) {
    const A = Mn.get(y);
    if (!A.asked) return;
    A.cards.slice(0, A.frames.length).every((U) => U.firstChild.complete) && y.classList.add("dealt");
  }
  function ie(y, A) {
    const B = Mn.get(y);
    for (!d && !B.deck && (B.deck = _.create(), y.insertBefore(B.deck.el, B.photo)); d && B.cards.length < A; ) {
      const U = document.createElement("div");
      U.className = "print", U.hidden = !0;
      const re = document.createElement("img");
      re.decoding = "async", re.draggable = !1, re.fetchPriority = "low", re.addEventListener("load", () => {
        U.classList.add("in"), we(y);
      }), re.addEventListener("error", () => we(y)), U.appendChild(re), y.insertBefore(U, y.firstChild), U.style.setProperty("--deep", String(B.cards.length + 1)), B.cards.push(U);
    }
    B.tally || (B.tally = document.createElement("span"), B.tally.className = "tally-chip", B.tally.textContent = "0", B.photo.appendChild(B.tally));
  }
  function be(y, A, B, U, re, ye) {
    const Te = Mn.get(y);
    B.length && ie(y, B.length), y.classList.remove("dealt"), Te.frames = d ? B : [], Te.w = U, Te.h = re, !d && B.length && Te.deck.show(B, U, re, p, He(A), ye && !ce ? null : () => it(Number(y.dataset.index)));
    for (const Ke of Te.cards)
      Ke.hidden || (Ke.hidden = !0, Ke.className = "print");
    Te.tally && (Te.tally.firstChild.data = String(A.n));
  }
  function Xe(y, A) {
    const B = Li(p, y.frames.length, y.w, y.h);
    y.frames.forEach((U, re) => {
      const ye = y.cards[re];
      ye.dataset.id = String(U.id), ye.className = A ? "print" : "print prompt", ye.style.setProperty("--rest", Be(B[re].rest)), ye.style.setProperty("--open", Be(B[re].open)), ye.hidden = !1, ye.firstChild.src = ac(U.s);
    });
  }
  const rt = /* @__PURE__ */ new Set(), Ee = /* @__PURE__ */ new Map();
  let Me = 0;
  const Ye = (y, A) => a.sharp && !rt.has(y.s) && w1(y, A.w, A.h, devicePixelRatio);
  function Ue(y = _e(), A = window.innerHeight) {
    if (!a.sharp || !oe || je || d && ce >= zo) return;
    const B = d ? 0 : Math.min(A, ce * ru) * (fe ? -1 : 1), U = [];
    for (const [re, ye] of l) {
      const Te = Mn.get(ye), Ke = r[re];
      if (!Te.edge && !Ye(Ke, Te)) continue;
      const at = Te.y + Te.h / 2 - y - A / 2, tt = Math.abs(at - B) - Te.h / 2, Ct = Math.max(Te.w, Te.h) * devicePixelRatio;
      Te.edge && tt > A * 2 ? (Ie(Te), $e(ye)) : ns(Ct) > Te.edge && tt < A && U.push({ el: ye, item: Ke, away: tt, long: Ct });
    }
    U.sort((re, ye) => re.away - ye.away);
    for (const { el: re, item: ye, long: Te } of U.slice(0, nw - Me)) ct(re, ye.s, Te);
  }
  async function ct(y, A, B) {
    const U = Mn.get(y), re = new Image();
    At(U), U.coming = re;
    const ye = new Promise((Te, Ke) => U.halt = Ke);
    U.edge = ns(B), re.alt = "", re.draggable = !1, re.src = Vo(A, B), Me++;
    try {
      const Te = re.decode().catch((Ke) => {
        if (U.coming !== re || xn || U.edge === ns(1 / 0)) throw Ke;
        return U.edge = ns(1 / 0), re.src = Vo(A), re.decode();
      });
      await Promise.race([Te, ye]), U.coming === re && st(U, A, re);
    } catch {
      U.coming === re && (U.coming = null, U.sharp || (U.edge = 0, rt.add(A)));
    }
    $e(y), Me--, Ue(Ce.top, Ce.vh);
  }
  function st(y, A, B) {
    y.sharp?.remove(), y.sharp = B, y.coming = null, y.img.after(B), Ee.delete(A), Ee.set(A, { img: B, edge: y.edge }), Ee.size > aw && Ee.delete(Ee.keys().next().value);
  }
  function At(y) {
    y.coming?.removeAttribute("src"), y.coming = null, y.halt?.();
  }
  function Ie(y) {
    y.sharp?.remove(), At(y), y.sharp = null, y.edge = 0;
  }
  function $e(y) {
    const A = Mn.get(y), B = r[Number(y.dataset.index)];
    if (!B || !A.thumbed) return;
    const U = !A.sharp && y.classList.contains("backed") && d?.clear(B.s) && Ye(B, A);
    y.classList.toggle("loaded", !U);
  }
  let ge = null, xe = 0;
  function Ae(y, A) {
    if (!d) return;
    const B = ce === 0;
    if (clearTimeout(xe), B || (xe = setTimeout(() => {
      !oe || je || (ce = 0, Ae(_e(), window.innerHeight));
    }, Oo)), ge && ge.tall === D && ge.still === B && ge.count === s.length && Math.abs(ge.top - y) < A / 4) return;
    ge = { top: y, tall: D, still: B, count: s.length };
    const re = fe ? -1 : 1, ye = y + A / 2 + ce * ru * re, [Te, Ke] = fe ? [su, ou] : [ou, su], at = Gn(s, ye - A * (0.5 + Te), ye + A * (0.5 + Ke));
    if (!at) return d.want([]);
    const tt = [];
    for (let tn = at[0]; tn <= at[1]; tn++) {
      const ma = s[tn], _a = (ma.top + ma.height / 2 - ye) * re;
      tt.push({ row: ma, away: _a < 0 ? -_a * 2 : _a });
    }
    tt.sort((tn, ma) => tn.away - ma.away);
    const Ct = [];
    for (const { row: tn } of tt)
      for (const { index: ma, w: _a } of mr(tn, r, K, p))
        (li(Math.max(_a, tn.height) * devicePixelRatio) || B && Ct.length < uw) && Ct.push(r[ma].s);
    d.want(Ct);
  }
  const Be = ({ y, s: A }) => `translateY(${y.toFixed(2)}px) scale(${A.toFixed(4)})`;
  let nt = 0;
  function lt(y = _e()) {
    if (clearTimeout(nt), nt = 0, p === "plain" || !oe || !d) return;
    const A = window.innerHeight, B = y - A / 2, U = Gn(s, B, B + A * 2);
    if (U)
      for (let re = s[U[0]].from; re < s[U[1]].to; re++) {
        const ye = Mn.get(l.get(re));
        if (!ye || ye.asked || (ye.asked = !0, !ye.frames.length)) continue;
        const Te = l.get(re).classList.contains("backed");
        Xe(ye, ce === 0 && !ye.kept && !Te && dt.has(re));
      }
  }
  let kt = 0, le = 0, ce = 0, Ce = { top: 0, vh: window.innerHeight };
  function De({ top: y, vh: A }) {
    ce < zo ? (lt(y), Ue(y, A)) : (d || Ue(y, A), clearTimeout(nt), nt = setTimeout(() => {
      ce = 0, lt(), Ue();
    }, Oo));
  }
  function pt(y, A, B, U, re, ye) {
    let Te = l.get(y);
    const Ke = r[y];
    if (wt.delete(y)) {
      const at = Mn.get(Te);
      at.w = U, at.h = re, at.deck?.resize(U, re), Te.classList.contains("loaded") || c.push(y);
    }
    if (!Te) {
      const at = oo(p, Ke);
      Te = We(at.length > 0), Te.dataset.index = String(y);
      const tt = Mn.get(Te).img;
      be(Te, Ke, at, U, re, ye), tt.fetchPriority = ye ? "high" : "low", Te.classList.remove("loaded", "missing"), tt.src = Ms(Ke.s), tt.complete && tt.naturalWidth && (Mn.get(Te).thumbed = !0, Te.classList.add("loaded"));
      const Ct = d?.has(Ke.s) ?? !1;
      Te.classList.toggle("backed", Ct);
      const tn = Ye(Ke, Mn.get(Te)) ? Ee.get(Ke.s) : null;
      tn && !tn.img.isConnected && tn.edge >= ns(Math.max(U, re) * devicePixelRatio) && (Mn.get(Te).edge = tn.edge, st(Mn.get(Te), Ke.s, tn.img)), Ct || c.push(y), a.fill && a.fill(Te, Ke), yt(Te), Te.isConnected || n.appendChild(Te), l.set(y, Te);
    }
    Mn.get(Te).y = B, Te.style.width = U + "px", Te.style.height = re + "px", Te.style.transform = "translate(" + A + "px," + B + "px)";
  }
  function yt(y) {
    Mn.get(y).deck?.wash(y.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function He(y) {
    return y.tint === void 0 && (y.tint = y.th ? a.average(y.th) : null), y.tint;
  }
  function Oe(y, A) {
    A.th && (A.url === void 0 && (A.url = a.thumbHash(A.th)), A.url && (Mn.get(y).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function ut() {
    ee = 0;
    const y = performance.now() + Zb, A = [];
    for (const U of c) {
      const re = l.get(U);
      re && !re.classList.contains("loaded") && A.push(U);
    }
    A.sort((U, re) => Number(dt.has(re)) - Number(dt.has(U)));
    let B = 0;
    for (; B < A.length && performance.now() < y; ) {
      const U = A[B++];
      Oe(l.get(U), r[U]);
    }
    c.length = 0;
    for (const U of A.slice(B)) c.push(U);
    c.length && (ee = requestAnimationFrame(ut));
  }
  const mt = /* @__PURE__ */ new Map(), St = [];
  let _t = "";
  function $(y, A) {
    const B = o.length ? Gn(o, y - A, y + A * 2) : null, U = B ? B.join() : "";
    if (U !== _t) {
      _t = U;
      for (const [re, ye] of mt)
        B && re >= B[0] && re <= B[1] || (mt.delete(re), ye.remove(), St.push(ye));
      for (let re = B?.[0] ?? 0; B && re <= B[1]; re++) {
        if (mt.has(re)) continue;
        const ye = o[re], Te = St.pop() ?? a.makeHead();
        Te.dataset.head = String(re), ke(Te, ye), n.appendChild(Te), mt.set(re, Te);
      }
    }
  }
  function ke(y, A) {
    y.style.width = A.w + "px", y.style.height = A.height + "px", y.style.transform = "translate(" + A.x + "px," + A.top + "px)", a.fillHead(y, A, A.part ? [] : et(A.at));
  }
  function Fe() {
    for (const y of mt.values())
      y.remove(), St.push(y);
    mt.clear(), o.length = 0, _t = "";
  }
  function et(y) {
    let A = y + 1;
    for (; A < r.length && !si(r, A, S); ) A++;
    return r.slice(y, A);
  }
  let bt = 0;
  const wt = /* @__PURE__ */ new Set(), dt = /* @__PURE__ */ new Set();
  let Rt = 0, Le = 0;
  function me(y, A, B) {
    cancelAnimationFrame(Rt), Rt = 0;
    const U = B ? 1 / 0 : performance.now() + Vb, re = s[y[0]].from, ye = s[y[1]].to, Te = [];
    for (const nn of l.keys()) (nn < re || nn >= ye) && Te.push(nn);
    const Ke = [];
    for (let nn = y[0]; nn <= y[1]; nn++) Ke.push(nn);
    const at = window.innerHeight, tt = (nn) => nn.top < A + at && nn.top + nn.height > A, Ct = (nn) => tt(nn) ? 0 : nn.top < A === fe ? 1 : 2;
    Ke.sort((nn, Fn) => Ct(s[nn]) - Ct(s[Fn]) || (fe ? Fn - nn : nn - Fn)), dt.clear();
    for (const nn of Ke) {
      if (!tt(s[nn])) break;
      for (let Fn = s[nn].from; Fn < s[nn].to; Fn++) dt.add(Fn);
    }
    let tn = !1, ma = 0;
    const _a = !Et(A, at);
    for (const nn of Ke) {
      const Fn = s[nn];
      if (!(!wt.size && l.has(Fn.from) && l.has(Fn.to - 1))) {
        if (!(_a && tt(Fn)) && U < 1 / 0 && (tn = ma++ >= Xb || performance.now() > U))
          break;
        for (let Gs = Fn.from; Gs < Fn.to && Te.length; Gs++) {
          const Xs = Te.pop();
          te(Xs, l.get(Xs), !0);
        }
        Re(Fn, tt(Fn));
      }
    }
    for (const nn of u) nn.remove();
    for (i.push(...u.splice(0)); Te.length && !(tn ||= performance.now() > U); ) {
      const nn = Te.pop();
      te(nn, l.get(nn));
    }
    tn && (Rt = requestAnimationFrame(() => Ve())), c.length && !ee && (ee = requestAnimationFrame(ut));
  }
  function Re(y, A) {
    for (const B of mr(y, r, K, p))
      pt(B.index, B.x, y.top + B.dy, B.w, y.height - B.dy, A);
  }
  function Ve(y = !1) {
    if (!oe || je) return;
    const A = window.innerHeight, B = window.scrollY, U = B - n.offsetTop, re = performance.now();
    if (Ce = { top: U, vh: A }, B !== kt) {
      fe = B > 0 && B < kt;
      const tt = Math.max(1, re - le);
      ce += (Math.abs(B - kt) / tt - ce) * (1 - Math.exp(-tt / $b)), kt = ne = B, le = re;
    } else re - le >= Oo && (ce = 0);
    d?.paint({
      rows: s,
      items: r,
      width: K,
      look: p,
      top: U,
      upward: fe,
      vh: A,
      whole: T,
      between: (tt, Ct) => Gn(s, tt, Ct)
    }), Ae(U, A), $(U, A);
    const ye = Et(U, A), Te = ye ? eu : fe ? Ll : tu, Ke = ye ? eu : fe ? tu : Ll, at = Gn(s, U - A * Te, U + A * (1 + Ke));
    if (at) {
      if (B !== bt && (bt = B, zn = fe ? Math.max(0, s[at[0]].from - Gb) : s[at[0]].from), clearTimeout(Le), !y && ce >= zo && ye) {
        clearTimeout(nt), Le = setTimeout(Ve, Oo);
        return;
      }
      ce && ot(at, A), me(at, U, y), ft(at, A), ce || ot(at, A), De(Ce);
    }
  }
  const Ne = /* @__PURE__ */ new Map();
  function ft(y, A) {
    if (d || !a.readAhead || ce < zo) return;
    const B = fe ? -1 : 1, U = Math.min(ce * rw, A * sw), re = s[fe ? y[0] : y[1]];
    for (let ye = (fe ? y[0] : y[1]) + B; s[ye] && !(Math.abs(s[ye].top - re.top) > U); ye += B)
      for (let Te = s[ye].from; Te < s[ye].to; Te++) {
        const { s: Ke } = r[Te];
        if (Ne.has(Ke)) continue;
        const at = new Image();
        at.fetchPriority = "low", at.src = Ms(Ke), Ne.set(Ke, at);
      }
    for (const [ye, Te] of Ne) {
      if (Ne.size <= ow) break;
      Te.complete || Te.removeAttribute("src"), Ne.delete(ye);
    }
  }
  let Tt = -1;
  function it(y) {
    const A = y - y % xs;
    return r.slice(A, A + xs).flatMap((B) => oo(p, B).map(({ s: U }) => U));
  }
  function ot(y, A) {
    if (d || !a.readAhead || p === "plain") return;
    const B = fe ? y[0] : y[1];
    if (B === Tt) return;
    Tt = B;
    const U = (tt) => {
      const [Ct, tn] = Gn(s, Ce.top - A * tt, Ce.top + A * (1 + tt)) ?? y;
      return [Math.floor(s[Ct].from / xs), Math.ceil(s[tn].to / xs)];
    }, [re, ye] = U(lw), Te = U(iw), Ke = Math.floor(s[B].from / xs), at = [];
    for (let tt = re; tt < ye; tt++) {
      const Ct = (tt - Ke) * (fe ? -1 : 1);
      at.push({ k: tt, away: Ct < 0 ? -Ct * 2 : Ct, close: tt >= Te[0] && tt < Te[1] });
    }
    at.sort((tt, Ct) => tt.away - Ct.away), at.length = Math.min(at.length, cw), _.ahead(at.map(({ k: tt, close: Ct }) => ({ list: it(tt * xs), close: Ct })), ce > 0);
  }
  function Et(y, A) {
    const B = d && Gn(s, y, y + A);
    if (!B) return !1;
    const U = s[B[0]].from, re = s[B[1]].to;
    let ye = 0;
    for (let Te = U; Te < re; Te++) d.has(r[Te].s) || ye++;
    return ye <= (re - U) * 0.1;
  }
  function ht(y = _e()) {
    return K <= 0 || !oe ? !1 : T - (y + window.innerHeight) < Qc;
  }
  function Ze() {
    return a.readAhead && oe && K > 0 && !Y() && r.length < Ub;
  }
  function Qe() {
    Ze() ? Bt(!0) : d ? d.load() : Pt();
  }
  function Pt() {
    for (let y = 0; y < $c; y++) Zt();
  }
  let Kt = Promise.resolve();
  function Bt(y = !1) {
    return I || Y() || Q || (I = !0, Kt = ga(y)), Kt;
  }
  function rn(y) {
    typeof y.stacks == "number" ? (F = y.stacks, j = typeof y.total == "number" ? y.total : null, E = y.stacked ?? null) : typeof y.total == "number" && (F = y.total);
  }
  function un(y, A) {
    z === null && (w = y.parts ?? null), pe(y.photos), z = y.next, C = z === null, rn(y), Se(Y()), d?.spoil(), Ve(), d?.load(), V({ loading: !A, count: r.length, exhausted: Y(), total: F, tiles: j, stacked: E });
  }
  async function Jt() {
    const y = H, A = G;
    let B = !1;
    V({ loading: !0, exhausted: !1 });
    try {
      const U = await a.fetchPage(null);
      if (y !== H) return;
      const re = [];
      Bo(re, U.photos, 0, K, U.next === null, p, A.order, A.beside, D);
      const ye = re.findIndex((Ke) => Ke.top > window.innerHeight - n.offsetTop), Te = U.photos.slice(0, re[ye < 0 ? re.length - 1 : ye]?.to ?? 0);
      if (await dn(Te, A.pictures), y !== H) return;
      Pn(A.order, A.beside), un(U, !1);
    } catch (U) {
      if (B = !0, y !== H) return;
      Pn(A.order, A.beside), V({ error: String(U) });
    } finally {
      y === H && (I = !1, V({ loading: !1, count: r.length, exhausted: Y(), total: F, tiles: j, stacked: E }), !B && !Y() && ht() ? Bt() : B || Qe());
    }
  }
  function dn(y, A) {
    const B = y.filter(({ s: U }) => !d?.has(U)).map(({ s: U }) => {
      const re = new Image();
      return A.push(re), re.fetchPriority = "high", re.src = Ms(U), re.decode().catch(() => {
      });
    });
    return d || B.push(_.ready(y.flatMap((U) => oo(p, U).map(({ s: re }) => re)))), Promise.race([Promise.all(B), new Promise((U) => setTimeout(U, Kb))]);
  }
  function Pn(y, A) {
    G = null, xa(), S = y, R = A;
    for (const [B, U] of Array.from(l)) te(B, U);
    _.ahead([]), Tt = -1, r.length = 0, m.length = 0, k = 0, w = null, a.folded?.(null, null), s.length = 0, Fe(), c.length = 0, v = 0, T = 0, _n = pa = null, z = null, F = null, j = null, E = null, C = !1, n.style.height = "0px", d?.spoil(), ne = 0, oe && window.scrollTo(0, 0);
  }
  async function ga(y) {
    const A = H;
    let B = !1;
    V({ loading: !y, count: r.length, exhausted: Y(), total: F, tiles: j, stacked: E });
    try {
      do {
        const U = await a.fetchPage(z);
        if (A !== H) return;
        un(U, y);
      } while (!Y() && ht());
    } catch (U) {
      B = !0, A === H && V({ error: String(U) });
    } finally {
      A === H && (I = !1, V({ loading: !1, count: r.length, exhausted: Y(), total: F, tiles: j, stacked: E }), B || Qe());
    }
  }
  function oa() {
    m.length && (ca(), k = Wn(m[0]), pe(m.splice(0)), Se(Y()), d?.spoil(), Ve(), V({ count: r.length, exhausted: Y() }), ht() ? Bt() : Qe());
  }
  const kn = /* @__PURE__ */ new Set();
  let hn = 0, zn = 0;
  function Ha(y) {
    for (let A = 0; A < r.length; A++) {
      zn >= r.length && (zn = 0);
      const B = y(r[zn]);
      if (B) return B;
      zn++;
    }
    return null;
  }
  const on = () => Ha(({ s: y }) => kn.has(y) || d?.has(y) ? null : y);
  function Vt(y) {
    const A = /* @__PURE__ */ new Set(), B = ({ s: ye }) => !A.has(ye) && !d.asked(ye), U = (ye) => B(ye) ? ye.s : null, re = (ye) => oo(p, ye).find(B)?.s;
    for (const ye of [U, re])
      for (let Te; A.size < y && (Te = Ha(ye)); ) A.add(Te);
    return [...A];
  }
  async function Zt() {
    if (!a.readAhead || a.sparing || hn >= $c) return;
    hn++;
    let y = 0;
    for (let A; oe && !I && y < 3 && (A = on()) !== null; ) {
      kn.add(A);
      try {
        await (await fetch(Ms(A), { priority: "low" })).arrayBuffer(), y = 0;
      } catch {
        y++, kn.delete(A), await new Promise((B) => setTimeout(B, 1e3));
      }
    }
    hn--;
  }
  let $n = 0;
  function ea() {
    oe && (ne = window.scrollY, !$n && ($n = requestAnimationFrame(() => {
      $n = 0;
      const y = _e();
      Ve(), Qt && qe(), ht(y) && Bt();
    })));
  }
  let _n = null;
  function la() {
    const y = Gn(s, _e(), _e() + window.innerHeight), A = [];
    if (y)
      for (const B of s.slice(y[0], y[1] + 1))
        for (let U = B.from; U < B.to; U++)
          A.push({ id: r[U].id, at: U, offset: B.top - _e() });
    return A;
  }
  function nr() {
    if (_n?.y === window.scrollY) return [_n.anchor];
    const y = la(), A = y.filter((B) => B.offset >= n.offsetTop);
    return A.length ? A : y;
  }
  function Kn(y, A = null) {
    xa(), pa = ge = null;
    const B = A ?? la(), U = !d && !y && p === x;
    x = p;
    for (const [Ke, at] of Array.from(l))
      U && !at.classList.contains("backed") ? wt.add(Ke) : te(Ke, at);
    s.length = 0, Fe(), c.length = 0, v = 0, T = 0, d?.spoil();
    const re = B.find((Ke) => Ke.offset >= n.offsetTop) ?? B[0];
    let ye = _n && _n.y === window.scrollY ? _n.anchor : re;
    if (y) {
      y();
      const Ke = new Map(r.flatMap((tt, Ct) => (tt.m ?? [tt]).map((tn) => [tn.id, Ct]))), at = B.filter((tt) => Ke.has(tt.id)).map((tt) => ({ ...tt, at: Ke.get(tt.id), by: Math.abs(Ke.get(tt.id) - tt.at) }));
      ye = at.reduce((tt, Ct) => Ct.by < tt.by ? Ct : tt, at[0]);
    }
    Se(Y());
    const Te = ye && s.find((Ke) => Ke.to > ye.at);
    Te && window.scrollY > 0 ? (window.scrollTo(0, Te.top + n.offsetTop - ye.offset), _n = { anchor: ye, y: window.scrollY }) : _n = null, Ve(!0);
    for (const Ke of wt) te(Ke, l.get(Ke));
    a.laid?.(), ht() && Bt();
  }
  let je = null, pa = null;
  const Dr = () => oe && d !== null && Et(_e(), window.innerHeight);
  function jr(y, A) {
    const B = y.rows.find((U) => U.to > A.at) ?? y.rows[y.rows.length - 1];
    return y.middle = A.at < 0 ? 0 : B.top + B.height / 2, y;
  }
  function xr(y) {
    const A = -ar(y), B = Gn(y.rows, A, A + window.innerHeight) ?? [0, 0], { from: U } = y.rows[B[0]], { to: re } = y.rows[B[1]];
    return (ye) => qb(ia(ye).rows, U, re);
  }
  function ia(y) {
    let A = je.views.get(y);
    if (A) return A;
    A = y === je.began ? { rows: s, packed: v } : { rows: [] }, A.packed ??= Bo(A.rows, r, 0, K, Y(), p, S, R, y);
    const B = A.rows[A.rows.length - 1];
    return Object.assign(A, { size: y, items: r, width: K, look: p, whole: B.top + B.height + Cn }), je.views.set(y, jr(A, je.anchor)), A;
  }
  function Fr() {
    const y = window.scrollY;
    if (!je && pa?.y === y) return pa.anchor;
    if (y <= 0) return { at: -1, y: n.offsetTop };
    const A = (n.offsetTop + window.innerHeight) / 2, [B] = Gn(s, _e() + A, _e() + A), U = (ye) => Math.abs(ye.x + ye.w / 2 - K / 2), { index: re } = mr(s[B], r, K, p).reduce((ye, Te) => U(Te) < U(ye) ? Te : ye);
    return { at: re, y: s[B].top + s[B].height / 2 - _e() };
  }
  function kr(y) {
    const A = performance.now();
    if (!je) {
      const B = Fr(), U = n.offsetTop;
      je = {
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
      }, je.a = ia(D), clearTimeout(Le), clearTimeout(nt), cancelAnimationFrame(Rt);
    }
    je.dragged = A - je.since < au, je.since = A, O = y, D = Ps(y);
  }
  const ar = (y) => Bb({
    middle: y.middle,
    y: je.anchor.y,
    whole: y.whole,
    head: je.head,
    foot: Y() ? je.foot : 1 / 0,
    vh: window.innerHeight
  });
  function gs(y) {
    const A = je.dragged && y - je.since < au;
    let B = A ? O : D;
    if (je.b && !A) {
      const { a: { size: U }, b: { size: re } } = je;
      if (B > Math.min(U, re) && B < Math.max(U, re)) {
        const ye = xr(je.a);
        B = Jc(ye(D), ye(U), ye(re)) < 0.5 ? U : re;
      }
    }
    for (Object.assign(je, jb(je, B, Math.min(40, y - je.then), A), { then: y }); ; ) {
      if (!je.b) {
        const { size: re, a: ye } = je;
        if (re === ye.size) return 0;
        const Te = re > ye.size ? Math.max(re, B) : Math.min(re, B), Ke = Vc(ye.size, Te, A ? xr(ye) : null);
        if (Ke === null) return 0;
        je.b = ia(Ke);
      }
      const U = Jc(je.size, je.a.size, je.b.size);
      if (U > 0 && U < 1) return U;
      U >= 1 && (je.a = je.b), je.b = null;
    }
  }
  function Br() {
    const y = performance.now(), A = window.innerHeight, B = window.scrollY;
    if (Math.abs(B - je.y) > A) {
      je.anchor = Fr();
      for (const Ct of je.views.values()) jr(Ct, je.anchor);
      je.near = je.ahead = null;
    } else B !== je.y && (je.anchor = { ...je.anchor, y: je.anchor.y - (B - je.y) });
    je.y = B;
    const U = gs(y), { a: re } = je, ye = je.b ?? re, Te = [re, ye].map(ar), Ke = (Ct) => Ct?.a === re && Ct.b === ye && Ct.spans.every(([tn, ma], _a) => -Te[_a] >= tn && A - Te[_a] <= ma);
    Ke(je.near) ? je.b && qr(A) : (je.near = Ke(je.ahead) ? je.ahead : Hr(re, ye, A), je.ahead = null, rr(je.near, A), Us());
    const { near: at } = je, tt = B - je.head;
    n.classList.add("zooming"), d.glide(at, Te.map((Ct, tn) => Ct + at.down[tn]), U, { width: K, top: tt, vh: A }), qa(Te, U, tt), !je.b && je.size === D && y - je.since > tw ? Yr() : je.frame = requestAnimationFrame(Br);
  }
  function Hr(y, A, B) {
    const U = B * 0.4, re = [y, A].map(ar).map((Ke) => [-Ke - U, B - Ke + U]), ye = Hb(y, A, re[0], re[1]), Te = Wr(A, 1, ye);
    return y !== A && Te.push(...Wr(y, 0, ye)), { a: y, b: A, near: ye, items: r, look: p, down: re.map(([Ke]) => Ke), spans: re, signs: Te };
  }
  function rr(y, A) {
    const [{ down: B }, U] = [y, A / 2 + A * 0.4], re = [];
    for (const { index: ye, a: Te, b: Ke } of y.near)
      li(Math.max(Te.w, Te.h, Ke.w, Ke.h) * devicePixelRatio) && re.push({ s: r[ye].s, away: Math.abs(Ke.y + Ke.h / 2 - B[1] - U) });
    ge = null, d.want(re.sort((ye, Te) => ye.away - Te.away).map(({ s: ye }) => ye));
  }
  function qr(y) {
    if (je.ahead) return;
    const { a: A, b: B } = je, U = B.size > A.size ? 1 / 0 : 0;
    let re = !1;
    const ye = xr(B), Te = Vc(B.size, U, (Ke) => je.views.has(Ke) ? ye(Ke) : re ? U : (re = !0, ye(Ke)));
    Te !== null && !re && (je.ahead = Hr(B, ia(Te), y));
  }
  function Us() {
    for (const { el: y } of je.signs) y.remove();
    je.signs = je.near.signs, n.append(...je.signs.map(({ el: y }) => y));
  }
  function Wr(y, A, B) {
    const U = /* @__PURE__ */ new Map();
    for (const at of B)
      (A ? at.only >= 0 : at.only < 0) && U.set(at.index, at);
    const re = [];
    if (!U.size) return re;
    const ye = Math.max(...U.keys()), Te = Math.min(...U.keys()), Ke = y.rows.filter((at) => at.to > Te && at.from <= ye);
    for (const at of Ke.flatMap((tt) => El(tt, r, K, p))) {
      const tt = U.get(at.at);
      if (!tt) continue;
      const Ct = a.makeHead();
      Ct.classList.add("adrift"), ke(Ct, at);
      const tn = A ? tt.b : tt.a;
      at.part && (Ct.style.width = at.w + "px"), re.push({ el: Ct, box: tt, right: at.x - tn.x, down: at.top - tn.top });
    }
    return re;
  }
  function qa(y, A, B) {
    for (const { el: U, box: re, right: ye, down: Te } of je.signs) {
      const Ke = re.a.top + y[0], at = re.a.x + (re.b.x - re.a.x) * A + ye, tt = Ke + (re.b.top + y[1] - Ke) * A + Te + B;
      U.style.transform = "translate(" + at.toFixed(2) + "px," + tt.toFixed(2) + "px)", re.only && (U.style.opacity = Fb(re.only, A).toFixed(3));
    }
  }
  function xa() {
    if (je) {
      cancelAnimationFrame(je.frame);
      for (const { el: y } of je.signs) y.remove();
      je = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Yr() {
    const { a: y, anchor: A } = je, B = Math.round(je.head - ar(y));
    if (xa(), y.rows !== s) {
      for (const [U, re] of Array.from(l)) te(U, re);
      Fe(), c.length = 0, s.length = 0;
      for (const U of y.rows) {
        s.push(U);
        for (const re of El(U, r, K, p)) o.push(re);
      }
      v = y.packed, T = y.whole, Se(Y());
    }
    if (_n = null, !oe) {
      ne = B;
      return;
    }
    window.scrollY !== B && window.scrollTo(0, B), kt = ne = window.scrollY, le = performance.now(), ce = 0, pa = { anchor: A, y: window.scrollY }, Ve(), a.laid?.(), ht() && Bt();
  }
  function ca() {
    je && (je.a = ia(D), Yr());
  }
  async function Sr() {
    const y = ++H;
    I = !0, V({ loading: !0 });
    const A = () => {
      if (!a.readAhead) return r.length;
      const Ke = Gn(s, _e(), _e() + window.innerHeight * (1 + Ll));
      return Ke ? s[Ke[1]].to : 0;
    }, B = [], U = /* @__PURE__ */ new Map(), re = () => {
      if (!Q || window.scrollY <= 0) return B.length >= A();
      const Ke = nr(), at = Ke.filter((tt) => U.has(tt.id)).map((tt) => U.get(tt.id));
      return at.length * 2 > Ke.length && B.length >= Math.max(...at) + 2 * la().length;
    };
    let ye = null, Te = !1;
    try {
      do {
        const at = await a.fetchPage(ye);
        if (y !== H) return;
        ye === null && (w = at.parts ?? null);
        for (const tt of at.photos) {
          if (Q) for (const Ct of tt.m ?? [tt]) U.set(Ct.id, B.length);
          B.push(tt);
        }
        ye = at.next, rn(at);
      } while (ye !== null && !re());
      const Ke = Q ? nr() : null;
      Q = !1, I = !1, z = ye, C = ye === null, Kn(() => {
        r.length = 0, m.length = 0, pe(B);
      }, Ke);
    } catch (Ke) {
      Te = !0, y === H && V({ error: String(Ke) });
    } finally {
      y === H && (Te && (I = !1), V({ loading: !1, count: r.length, exhausted: Y(), total: F, tiles: j, stacked: E }), Te || Qe());
    }
  }
  function Ur() {
    if (!oe) return;
    const y = n.clientWidth;
    y === K || y <= 0 || (K = y, Kn());
  }
  let Kr = !1, Qt = null, Ca = 0, Jn = null, Wa = !1;
  function ae(y, A) {
    const B = n.getBoundingClientRect();
    return { x: y - B.left, y: A - B.top };
  }
  function ze(y) {
    Jn || (Jn = document.createElement("div"), Jn.className = "marquee", n.appendChild(Jn)), Jn.hidden = !1, Jn.style.width = y.right - y.left + "px", Jn.style.height = y.bottom - y.top + "px", Jn.style.transform = "translate(" + y.left + "px," + y.top + "px)";
  }
  function qe() {
    if (!Qt) return;
    const { x: y, y: A } = ae(Qt.cx, Qt.cy);
    if (!Qt.live) {
      if (Math.abs(y - Qt.ax) < nu && Math.abs(A - Qt.ay) < nu) return;
      Qt.live = !0, a.sweepStart(Qt.index === null ? null : r[Qt.index], Qt.index);
    }
    const B = {
      left: Math.min(Qt.ax, y),
      right: Math.max(Qt.ax, y),
      top: Math.min(Qt.ay, A),
      bottom: Math.max(Qt.ay, A)
    };
    ze(B), a.sweepMove(Tl(s, r, K, B, p).map((U) => r[U]));
  }
  function Mt(y) {
    if (ca(), Wa = !1, !Kr || y.button !== 0 || y.shiftKey) return;
    const { x: A, y: B } = ae(y.clientX, y.clientY), re = Tl(s, r, K, { left: A, top: B, right: A, bottom: B }, p);
    Qt = {
      ax: A,
      ay: B,
      cx: y.clientX,
      cy: y.clientY,
      index: re.length ? re[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Nt), window.addEventListener("pointerup", Yt), window.addEventListener("pointercancel", Yt);
  }
  function Nt(y) {
    Qt && (Qt.cx = y.clientX, Qt.cy = y.clientY, !Ca && (Ca = requestAnimationFrame(() => {
      Ca = 0, qe();
    })));
  }
  function Yt(y) {
    if (!Qt) return;
    window.removeEventListener("pointermove", Nt), window.removeEventListener("pointerup", Yt), window.removeEventListener("pointercancel", Yt), cancelAnimationFrame(Ca), Ca = 0, Qt.cx = y.clientX, Qt.cy = y.clientY, qe();
    const A = Qt.live;
    Qt = null, Jn && (Jn.hidden = !0), A && (Wa = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Mt);
  function cn(y) {
    const A = y.target.closest(".tile");
    if (A || !d) return A;
    const { x: B, y: U } = ae(y.clientX, y.clientY), [re] = Tl(s, r, K, { left: B, top: U, right: B, bottom: U }, p);
    return re === void 0 ? null : (Ve(!0), l.get(re) ?? null);
  }
  function Dn(y) {
    if (Wa) {
      Wa = !1;
      return;
    }
    const A = y.target.closest(".day");
    if (A) {
      a.head(o[Number(A.dataset.head)], y);
      return;
    }
    const B = cn(y);
    if (!B || !n.contains(B)) return;
    const U = Number(B.dataset.index), re = r[U];
    re && a.activate && a.activate(re, y, B, U);
  }
  n.addEventListener("click", Dn);
  let sr = null;
  const Gr = matchMedia("(prefers-reduced-motion: reduce)");
  function ua(y) {
    const A = Mn.get(y.target.closest(".tile"));
    for (const U of A?.cards ?? []) U.classList.remove("prompt");
    const B = y.type === "pointerover" && y.pointerType === "mouse" && !Gr.matches ? A?.deck : null;
    B !== sr && (sr?.open(!1), B?.open(!0), sr = B);
  }
  n.addEventListener("pointerover", ua), n.addEventListener("pointerleave", ua);
  const vn = new MutationObserver(_.redraw);
  vn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function yn(y) {
    const A = a.menu && cn(y);
    if (!A) return;
    const B = Number(A.dataset.index);
    r[B] && a.menu(r[B], y, A, B);
  }
  n.addEventListener("contextmenu", yn), window.addEventListener("scroll", ea, { passive: !0 });
  let jn = 0;
  const or = new ResizeObserver(() => {
    clearTimeout(jn), jn = setTimeout(Ur, 100);
  });
  or.observe(n);
  const Xr = new IntersectionObserver(
    (y) => {
      oe && y.some((A) => A.isIntersecting) && Bt();
    },
    { rootMargin: "0px 0px " + Qc + "px 0px" }
  );
  Xr.observe(t);
  let Ks = 3, Mr = 0;
  function ka() {
    !a.readAhead || a.sparing || Ks-- <= 0 || (ge = null, d = Tb(n, {
      next: (y) => oe ? Vt(y) : [],
      colour: He,
      arrived: () => {
        d.freshen() && Ve();
      },
      idle: Pt,
      lost: () => {
        d = null, xa(), Kn(), Qe(), Mr = setTimeout(() => {
          ka(), Qe();
        }, Jb);
      }
    }));
  }
  return K = n.clientWidth, Bt(), ka(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(y = null, A = !1) {
      H++, Q = !1;
      for (const B of G?.pictures ?? []) B.complete || B.removeAttribute("src");
      if (a.readAhead && r.length) {
        G = { order: y, beside: A, pictures: [] }, I = !0, Kt = Jt();
        return;
      }
      I = !1, Pn(y, A), Ve(), Bt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(y) {
      const A = typeof y == "number" ? y : null;
      A !== F && (F = A, ue(), V({ total: F }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [y, A] of mt) a.fillHead(A, o[y], et(o[y].at));
      if (a.fill)
        for (const [y, A] of l)
          a.fill(A, r[y]), yt(A);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(y, A = O, B = S, U = R) {
      G && (Object.assign(G, { order: B, beside: U }), [B, U] = [S, R]);
      const re = y === p && B === S && U === R;
      if (!(re && A === O)) {
        if (re && (je || Dr())) {
          kr(A);
          return;
        }
        p = y, O = A, D = Ps(A), S = B, R = U, K = n.clientWidth, Kn(), Qe();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(y) {
      y !== oe && (oe = y, ca(), clearTimeout(nt), y && (window.scrollTo(0, ne), Ur(), Ve(!0), q ? this.refresh() : ht() ? Bt() : Qe()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return q = !oe, q ? Promise.resolve() : (G ? this.reset(G.order, G.beside) : Kt = Sr(), Kt);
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
      const A = (U) => U.id === y || U.m?.some((re) => re.id === y);
      let B = 0;
      for (; ; ) {
        for (; B < r.length; B++) if (A(r[B])) return B;
        if (m.length) {
          oa();
          continue;
        }
        if (C) return -1;
        const U = r.length;
        if (await Bt(), r.length === U) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(y) {
      je && (ca(), Ve(!0));
      const A = l.get(y);
      A && (A.classList.add("found"), setTimeout(() => A.classList.remove("found"), ew));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(y) {
      for (ca(); y >= v && !Y(); ) {
        const re = v;
        if (await Bt(), v === re) break;
      }
      const A = s.find((re) => re.to > y);
      if (!A) return null;
      const B = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + A.top - B)), Ve(!0);
      const U = l.get(y);
      return U ? { item: r[y], tile: U } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: ca,
    unfold: oa,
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
      const A = H, B = Ir(r, y, S);
      let U = y;
      for (; !si(r, U, S); ) U--;
      for (; ; ) {
        const re = et(U), ye = r.length;
        if (Y() || U + re.length < ye - Ci) return { from: U, day: B, items: re };
        if (await Bt(), A !== H || r.length === ye) return { from: y, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(y, A) {
      return r.slice(Math.min(y, A), Math.max(y, A) + 1);
    },
    destroy() {
      H++, oe = !1, n.removeEventListener("click", Dn), n.removeEventListener("pointerover", ua), n.removeEventListener("pointerleave", ua), vn.disconnect(), _.destroy(), n.removeEventListener("contextmenu", yn), clearTimeout(nt), n.removeEventListener("pointerdown", Mt), window.removeEventListener("pointermove", Nt), window.removeEventListener("pointerup", Yt), window.removeEventListener("pointercancel", Yt), window.removeEventListener("scroll", ea), or.disconnect(), Xr.disconnect(), clearTimeout(jn), clearTimeout(Le), clearTimeout(Mr), cancelAnimationFrame(Rt), cancelAnimationFrame(ee), xa(), d?.destroy(), cancelAnimationFrame(Ca), Jn?.remove();
    }
  };
}
var vw = /* @__PURE__ */ M("<small> </small>"), gw = /* @__PURE__ */ M('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), pw = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function lu(n, t) {
  It(t, !0);
  let a = se(t, "key", 3, ""), r = se(t, "grouped", 3, ""), s = se(t, "total", 3, null), o = se(t, "triage", 3, !1), l = se(t, "look", 3, "plain"), i = se(t, "tall", 3, Ys), u = se(t, "active", 3, !0), c = se(t, "dated", 3, null), d = se(t, "dates", 3, "above"), _ = se(t, "excludedDirs", 19, () => []), v = se(t, "selecting", 3, !1), m = se(t, "selectedKeys", 19, () => []), k = se(t, "onActivate", 3, () => {
  }), w = se(t, "onMenu", 3, null), p = se(t, "onDay", 3, () => {
  }), x = se(t, "onOverride", 3, async () => null), S = se(t, "onExcludeFolder", 3, () => {
  }), R = se(t, "onState", 3, () => {
  }), O = se(t, "onSweepStart", 3, () => {
  }), D = se(t, "onSweepMove", 3, () => {
  }), T = se(t, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(null), j = /* @__PURE__ */ J(null), E = null, C = "", I = "";
  const K = /* @__PURE__ */ W(() => new Set(m())), H = { null: "exclude", exclude: "include", include: "clear" };
  function ee($) {
    const ke = $.toLowerCase().startsWith(Fs.toLowerCase()) ? $.slice(Fs.length + 1) : $;
    return ke.length > 64 ? "…" + ke.slice(-64) : ke;
  }
  function V($) {
    const ke = document.createElement("div");
    ke.className = "tile-path", $.appendChild(ke);
    const Fe = document.createElement("button");
    Fe.className = "chip", Fe.type = "button", $.appendChild(Fe);
    const et = document.createElement("button");
    et.className = "dirchip", et.type = "button", et.textContent = "Exclude folder", $.appendChild(et);
  }
  function oe($, ke) {
    const Fe = $.querySelector(".tile-path");
    Fe && (Fe.textContent = ke.p ? ee(ke.p) : "");
    const et = $.querySelector(".dirchip");
    if (et) {
      const wt = Md(ke.p ?? ""), dt = wt !== "" && zi(_(), wt);
      et.hidden = wt === "", et.disabled = dt, et.dataset.state = dt ? "exclude" : "none", et.title = dt ? `Already excluded: ${wt}` : `Exclude everything in ${wt}, subfolders too`;
    }
    const bt = $.querySelector(".chip");
    bt && (bt.dataset.state = ke.o || "none", bt.textContent = ke.o === "exclude" ? "Excluded" : ke.o === "include" ? "Kept" : "Exclude this file", bt.title = ke.o === "exclude" ? "You excluded this file. Click to keep it" : ke.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ne = /* @__PURE__ */ W(() => d() === "off" ? null : c()), fe = /* @__PURE__ */ W(() => d() === "beside"), q = $_();
  let G = !0, Q = !1;
  function Y() {
    if (G && e(z).clientWidth > 0) {
      const $ = Ps(i());
      q.update(E.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), Q, e(ne), e(fe), $), G = !1;
    }
    return q;
  }
  const pe = ($) => u() ? Y().dayAt($) : void 0;
  let Se = /* @__PURE__ */ J(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function de() {
    G = !0, e(ne) && requestIdleCallback(() => {
      e(z) && e(ne) && g(Se, Y() && Q ? q.months() : []);
    });
  }
  let ue = null;
  function _e($) {
    const ke = $.target.closest(".tile");
    if (!ke || $.ctrlKey || $.altKey || $.metaKey) return;
    const Fe = Number(ke.dataset.index);
    if ($.key === "Tab" && $.shiftKey) {
      e(j).tabIndex = -1, setTimeout(() => e(j).tabIndex = 0);
      return;
    }
    if ($.key === "Enter" || $.key === " " && v()) {
      $.preventDefault(), $.repeat || k()(E.at(Fe).item, ke, Fe, $.shiftKey);
      return;
    }
    const et = Y().step(Fe, $.key, window.innerHeight - e(z).offsetTop, ue);
    et && ($.preventDefault(), ue = et.goal, et.at !== Fe && We(et.at));
  }
  async function We($) {
    te($), E.at($).tile || await E.walkTo($), E.focus($);
  }
  function te($) {
    const { top: ke, height: Fe, lead: et } = q.rowOf($), bt = ke - et, wt = Fe + et, dt = v() ? 78 : 14, Rt = bt + wt + e(z).offsetTop + dt - window.innerHeight;
    window.scrollY > bt ? window.scrollTo(0, bt) : window.scrollY < Rt && window.scrollTo(0, Rt);
  }
  function we() {
    E.finishZoom();
    const $ = Y().firstBelow(window.scrollY);
    $ >= 0 && We($);
  }
  function ie($) {
    const ke = $.target.closest(".tile"), Fe = ke && E.at(Number(ke.dataset.index)).item;
    if (!Fe) return;
    const et = Fe.d ? pr(Fe.d) : "No date";
    ke.setAttribute("role", "button"), ke.setAttribute("aria-label", Fe.n > 1 ? `${et}, stack of ${Fe.n}` : et);
  }
  function be() {
    e(j).tabIndex = 0, e(j).addEventListener("focus", we), e(z).addEventListener("keydown", _e), e(z).addEventListener("pointerdown", () => ue = null), e(z).addEventListener("focusin", ie);
  }
  function Xe($) {
    const ke = document.createElement("span");
    ke.className = "tick", $.appendChild(ke);
  }
  function rt($, ke) {
    $.dataset.selected = e(K).has(tl(ke)) ? "on" : "off";
  }
  function Ee() {
    const $ = document.createElement("div");
    $.className = "day", $.setAttribute("role", "heading"), $.setAttribute("aria-level", "2");
    const ke = document.createElement("button");
    ke.type = "button", ke.className = "day-name", ke.tabIndex = -1;
    const Fe = document.createElement("button");
    return Fe.type = "button", Fe.className = "day-all", Fe.tabIndex = -1, $.append(ke, Fe), $;
  }
  function Me($, ke, Fe, et) {
    const bt = tg(ke, Fe);
    $.replaceChildren(...["date", "weekday", "month", "year"].map((wt) => {
      const dt = document.createElement("span");
      return dt.className = wt, dt.textContent = bt[wt], dt;
    })), $.classList.toggle("first", Fe), $.classList.toggle("leads", et);
  }
  let Ye = /* @__PURE__ */ J(
    null
    // the next part that is folded away
  ), Ue = /* @__PURE__ */ J(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function ct($, ke) {
    const Fe = e(Ue).find((wt) => wt.t === ke), et = document.createElement("strong");
    et.textContent = Fe?.title ?? "";
    const bt = document.createElement("span");
    bt.textContent = Fe?.about ?? "", $.replaceChildren(et, ` ${Fe?.photos.toLocaleString() ?? ""}`, bt), $.title = "";
  }
  function st($, { day: ke, month: Fe, w: et, beside: bt, leads: wt, part: dt = 0 }, Rt) {
    $.classList.toggle("beside", bt === !0), $.classList.toggle("part", dt > 0);
    const [Le, me] = $.children;
    if (Le.disabled = dt > 0, dt) return ct(Le, dt);
    bt ? Me(Le, ke, Fe, wt) : Le.replaceChildren(...ng(ke, Fe, et).flatMap(([ft, Tt], it) => {
      const ot = document.createElement("strong");
      return ot.textContent = ft, [it ? " · " : "", ot, Tt && " " + Tt];
    }));
    const Re = ke ? pr(ke) : "No date";
    Le.title = v() || !ke ? "" : `See only ${Re}`;
    const Ve = v() ? Rt.filter((ft) => e(K).has(tl(ft))).length : 0, Ne = Ve ? Ve === Rt.length ? "all" : "some" : "none";
    me.dataset.state = Ne, me.title = Ne === "all" ? "Deselect the whole day" : "Select the whole day", me.setAttribute("aria-label", `Select the whole day, ${Re}`), me.setAttribute("aria-pressed", Ne === "some" ? "mixed" : String(Ne === "all"));
  }
  mn(() => (E = hw(e(z), e(F), {
    fetchPage: ($) => t.fetchPage($),
    thumbHash: Pi,
    average: Cg,
    readAhead: !o(),
    sparing: xn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? V : Xe,
    fill: o() ? oe : rt,
    look: gn(() => l()),
    tall: gn(() => i()),
    order: gn(() => e(ne)),
    beside: gn(() => e(fe)),
    folded: ($, ke) => {
      g(Ye, $, !0), g(Ue, ke ?? []);
    },
    makeHead: Ee,
    fillHead: st,
    head: ({ day: $, at: ke, part: Fe }, et) => {
      !Fe && et.target.closest(".day-all, .day-name") && p()($, ke);
    },
    laid: de,
    menu: w() ? ($, ke, Fe, et) => {
      ke.preventDefault(), w()($, Fe, et, ke.clientX, ke.clientY);
    } : null,
    onState: ($) => {
      Q = $.exhausted ?? Q, de(), R()($);
    },
    sweepStart: ($, ke) => O()($, ke),
    sweepMove: ($) => D()($),
    sweepEnd: () => T()(),
    activate: async ($, ke, Fe, et) => {
      if (ke.target.closest(".dirchip")) {
        S()($);
        return;
      }
      if (!ke.target.closest(".chip")) {
        k()($, Fe, et, ke.shiftKey);
        return;
      }
      const bt = H[$.o ?? "null"];
      $.o = await x()($, bt), oe(Fe, $);
    }
  }), C = a(), I = r(), E.setSweeping(v()), E.setActive(u()), o() || be(), () => E?.destroy())), zt(() => {
    E?.setSweeping(v());
  }), zt(() => {
    const $ = a(), ke = r(), Fe = s(), et = u(), bt = l(), wt = i(), dt = e(ne), Rt = e(fe);
    E && (E.setActive(et), et && (G = !0, $ !== C ? (C = $, g(Se, []), E.setLook(bt, wt), E.reset(dt, Rt)) : (E.setLook(bt, wt, dt, Rt), ke !== I && E.regroup()), I = ke, Fe !== null && E.setTotal(Fe)));
  });
  function At() {
    E?.finishZoom();
  }
  function Ie($) {
    return E?.walkTo($);
  }
  function $e() {
    return E?.refresh();
  }
  function ge($) {
    return E?.at($);
  }
  function xe($) {
    E?.focus($);
  }
  async function Ae($) {
    return await E?.indexOf($) ?? -1;
  }
  function Be($) {
    E?.flash($);
  }
  function nt($, ke) {
    return E?.itemsBetween($, ke) ?? [];
  }
  async function lt($) {
    return await E?.dayAround($) ?? { from: $, day: null, items: [] };
  }
  let kt = "";
  zt(() => {
    const $ = _().join(`
`);
    !E || $ === kt || (kt = $, E.refill());
  });
  let le = null, ce = !1;
  zt(() => {
    const $ = m(), ke = v();
    !E || $ === le && ke === ce || (le = $, ce = ke, E.refill());
  });
  var Ce = {
    finishZoom: At,
    walkTo: Ie,
    refresh: $e,
    tileAt: ge,
    focusTile: xe,
    indexOf: Ae,
    flash: Be,
    itemsBetween: nt,
    dayAround: lt
  }, De = pw();
  Ot("resize", pn, () => G = !0);
  var pt = Je(De);
  {
    var yt = ($) => {
      {
        let ke = /* @__PURE__ */ W(() => !u());
        sb($, {
          dayAt: pe,
          get months() {
            return e(Se);
          },
          get hidden() {
            return e(ke);
          }
        });
      }
    };
    X(pt, ($) => {
      e(ne) && $(yt);
    });
  }
  var He = h(pt, 2);
  Un(He, ($) => g(j, $), () => e(j));
  var Oe = h(He, 2);
  let ut;
  var mt = f(Oe);
  Un(mt, ($) => g(F, $), () => e(F)), Un(Oe, ($) => g(z, $), () => e(z));
  var St = h(Oe, 2);
  {
    var _t = ($) => {
      const ke = /* @__PURE__ */ W(() => e(Ue).find((Ne) => Ne.t === e(Ye))), Fe = /* @__PURE__ */ W(() => e(Ue).filter((Ne) => Ne.t > e(Ye)));
      var et = gw(), bt = f(et), wt = f(bt), dt = h(wt), Rt = f(dt), Le = h(bt, 2), me = f(Le), Re = h(Le, 2);
      {
        var Ve = (Ne) => {
          var ft = vw(), Tt = f(ft);
          N((it) => L(Tt, `Then ${it ?? ""}`), [
            () => e(Fe).map((it) => `${it.photos.toLocaleString()} ${it.title.toLowerCase()}`).join(", ")
          ]), b(Ne, ft);
        };
        X(Re, (Ne) => {
          e(Fe).length && Ne(Ve);
        });
      }
      N(
        (Ne, ft) => {
          L(wt, `Show ${Ne ?? ""} more: `), L(Rt, ft), L(me, e(ke)?.about);
        },
        [
          () => e(ke)?.photos.toLocaleString(),
          () => e(ke)?.title.toLowerCase()
        ]
      ), Z("click", bt, () => E.unfold()), b($, et);
    };
    X(St, ($) => {
      e(Ye) !== null && u() && $(_t);
    });
  }
  return N(() => {
    ve(He, "hidden", !u()), ut = Ge(Oe, 1, "canvas", null, ut, { selecting: v() }), ve(Oe, "hidden", !u());
  }), b(n, De), Dt(Ce);
}
jt(["click"]);
const Xd = "photos.stack", iu = { on: !0, level: null };
function mw(n) {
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
function _w() {
  return mw(localStorage.getItem(Xd));
}
function cu({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(Xd, JSON.stringify(a)), a;
}
function bw(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function Nl(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var ww = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), yw = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), xw = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), kw = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Sw = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Mw = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), Ew = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), Tw = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Aw = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Rw(n, t) {
  It(t, !0);
  let a = se(t, "rows", 19, () => []), r = se(t, "rules", 19, () => []), s = se(t, "root", 3, null), o = se(t, "picked", 3, null), l = se(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ W(() => t.screen.rule !== !1);
  function u(k) {
    const w = t.screen.id === 0 && r().find((p) => p.predicate === k.key)?.term;
    return w ? Qo(w) : t.screen.label ? t.screen.label(k) : k.key;
  }
  const c = /* @__PURE__ */ W(() => new Map(a().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : Ed(r(), t.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var _ = Zn(), v = Je(_);
  {
    var m = (k) => {
      var w = Aw(), p = f(w), x = f(p), S = f(x);
      {
        var R = (j) => {
          var E = ww();
          b(j, E);
        };
        X(S, (j) => {
          e(i) && j(R);
        });
      }
      var O = h(S), D = f(O), T = h(O, 3);
      {
        var z = (j) => {
          var E = yw(), C = f(E);
          N(() => L(C, t.screen.heading[1])), b(j, E);
        };
        X(T, (j) => {
          t.screen.heading[1] && j(z);
        });
      }
      var F = h(p);
      xt(F, 21, a, Ia, (j, E, C) => {
        const I = /* @__PURE__ */ W(() => e(c).get(e(E).key));
        var K = Tw();
        let H;
        var ee = f(K);
        {
          var V = (te) => {
            const we = /* @__PURE__ */ W(() => l().has(e(E).key));
            var ie = kw(), be = f(ie);
            let Xe;
            var rt = f(be);
            {
              var Ee = (Me) => {
                var Ye = xw();
                b(Me, Ye);
              };
              X(rt, (Me) => {
                e(we) && Me(Ee);
              });
            }
            N(
              (Me) => {
                Xe = Ge(be, 1, "check svelte-1v3p82v", null, Xe, { on: e(we) }), ve(be, "aria-checked", e(we)), ve(be, "aria-label", `Tick ${Me ?? ""}`);
              },
              [() => u(e(E))]
            ), Z("click", be, (Me) => {
              Me.stopPropagation(), t.oncheck(e(E), C, Me.shiftKey);
            }), b(te, ie);
          };
          X(ee, (te) => {
            e(i) && te(V);
          });
        }
        var oe = h(ee), ne = f(oe), fe = f(ne);
        {
          var q = (te) => {
            var we = Sw(), ie = f(we);
            N(() => {
              ve(we, "aria-label", d[e(I)]), ve(ie, "d", e(I) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), b(te, we);
          };
          X(fe, (te) => {
            e(I) && te(q);
          });
        }
        var G = h(ne, 2);
        {
          var Q = (te) => {
            var we = Mw(), ie = f(we);
            N(
              (be) => {
                ve(we, "aria-pressed", o() === e(E).key), L(ie, be);
              },
              [() => u(e(E))]
            ), b(te, we);
          }, Y = (te) => {
            var we = fn();
            N((ie) => L(we, ie), [() => u(e(E))]), b(te, we);
          };
          X(G, (te) => {
            t.screen.sheet !== !1 ? te(Q) : te(Y, -1);
          });
        }
        var pe = h(oe), Se = f(pe), de = h(pe), ue = f(de), _e = h(de);
        {
          var We = (te) => {
            var we = Ew(), ie = f(we);
            N(() => L(ie, e(E).detail ?? "")), b(te, we);
          };
          X(_e, (te) => {
            t.screen.heading[1] && te(We);
          });
        }
        N(
          (te, we) => {
            H = Ge(K, 1, "svelte-1v3p82v", null, H, {
              picked: o() === e(E).key,
              clickable: t.screen.sheet !== !1
            }), Ge(ne, 1, `mark ${e(I) ?? "" ?? ""}`, "svelte-1v3p82v"), ve(ne, "title", d[e(I)] ?? ""), L(Se, te), L(ue, we);
          },
          [() => gt(e(E).paths), () => Qn(e(E).bytes)]
        ), Z("click", K, () => t.onpick(e(E))), b(j, K);
      }), N(() => L(D, t.screen.heading[0] ?? "")), b(k, w);
    };
    X(v, (k) => {
      a().length && k(m);
    });
  }
  b(n, _), Dt();
}
jt(["click"]);
var Pw = /* @__PURE__ */ Vn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), zw = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), Ow = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Cw = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function uu(n, t) {
  It(t, !0);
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
  mn(() => (u(), i));
  var c = Cw();
  let d;
  var _ = f(c);
  {
    var v = (R) => {
      var O = Pw();
      b(R, O);
    };
    X(_, (R) => {
      a() && R(v);
    });
  }
  var m = h(_, 2), k = f(m), w = h(m, 2);
  {
    var p = (R) => {
      var O = zw(), D = f(O);
      N(() => L(D, r().label)), Z("click", O, () => {
        r().run(), s()();
      }), b(R, O);
    };
    X(w, (R) => {
      r() && R(p);
    });
  }
  var x = h(w, 2);
  {
    var S = (R) => {
      var O = Ow();
      Z("click", O, () => s()()), b(R, O);
    };
    X(x, (R) => {
      a() && R(S);
    });
  }
  An(c, (R) => Rn?.(R)), N(() => {
    d = Ge(c, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), L(k, t.text);
  }), Ot("pointerenter", c, i), Ot("pointerleave", c, u), Z("focusin", c, i), Z("focusout", c, u), ya(1, c, () => js, () => ({ duration: 180 })), ya(2, c, () => js, () => ({ duration: 120 })), b(n, c), Dt();
}
jt(["focusin", "focusout", "click"]);
var Lw = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Nw = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), Iw = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), Dw = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), jw = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), Fw = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Bw = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Hw = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), qw = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Ww = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Yw = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Uw(n, t) {
  It(t, !0);
  let a = se(t, "version", 3, 0), r = se(t, "excludedDirs", 19, () => []), s = se(t, "picked", 3, null), o = se(t, "busy", 3, !1), l = /* @__PURE__ */ J(Ft(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ J(Ft(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ J(Ft(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ J(Ft(/* @__PURE__ */ new Set()));
  async function d(x) {
    g(u, new Set(e(u)).add(x), !0);
    const S = await t.onload(x), R = new Map(e(l)), O = new Set(e(c));
    S ? (R.set(x, S), O.delete(x)) : O.add(x), g(l, R, !0), g(c, O, !0), g(u, new Set([...e(u)].filter((D) => D !== x)), !0);
  }
  function _(x) {
    if (e(i).has(x)) {
      g(i, new Set([...e(i)].filter((S) => S !== x)), !0);
      return;
    }
    g(i, new Set(e(i)).add(x), !0), e(l).has(x) || d(x);
  }
  let v = -1;
  zt(() => {
    const x = a();
    if (x !== v) {
      v = x, e(i).has(t.root) || g(i, new Set(e(i)).add(t.root), !0);
      for (const S of e(i)) d(S);
    }
  });
  const m = /* @__PURE__ */ W(() => {
    const x = [], S = (T, z, F, j, E, C) => {
      const I = e(l).get(T), K = e(i).has(T);
      if (x.push({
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
          S(H.path, H.name, F + 1, H.paths, H.bytes, H.deeper);
    }, R = e(l).get(t.root), O = R ? R.children.reduce((T, z) => T + z.paths, 0) + R.here.paths : 0, D = R ? R.children.reduce((T, z) => T + z.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, O, D, !0), x;
  }), k = 8;
  var w = Yw(), p = h(f(w), 2);
  xt(p, 17, () => e(m), (x) => x.key, (x, S) => {
    var R = Ww(), O = Je(R);
    let D;
    var T = f(O);
    let z;
    var F = h(T, 2);
    {
      var j = (de) => {
        var ue = Nw(), _e = f(ue);
        {
          var We = (we) => {
            var ie = fn("…");
            b(we, ie);
          }, te = (we) => {
            var ie = Lw(), be = f(ie);
            N(() => ve(be, "d", e(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), b(we, ie);
          };
          X(_e, (we) => {
            e(S).loading ? we(We) : we(te, -1);
          });
        }
        N(() => {
          ve(ue, "aria-expanded", e(S).expanded), ve(ue, "aria-label", `${e(S).expanded ? "Close" : "Open"} ${e(S).name ?? ""}`), ve(ue, "title", e(S).expanded ? "Close" : "Open");
        }), Z("click", ue, () => _(e(S).key)), b(de, ue);
      }, E = (de) => {
        var ue = Iw();
        b(de, ue);
      };
      X(F, (de) => {
        e(S).deeper ? de(j) : de(E, -1);
      });
    }
    var C = h(F, 2);
    {
      var I = (de) => {
        var ue = Dw(), _e = f(ue);
        N(() => L(_e, e(S).key)), b(de, ue);
      }, K = (de) => {
        var ue = jw(), _e = f(ue);
        N(() => {
          ve(ue, "title", `Show the kept files in ${e(S).key ?? ""}`), L(_e, e(S).name);
        }), Z("click", ue, () => t.onpick(e(S))), b(de, ue);
      };
      X(C, (de) => {
        e(S).depth === 0 ? de(I) : de(K, -1);
      });
    }
    var H = h(C, 2), ee = f(H), V = h(H, 2), oe = f(V), ne = h(V, 2), fe = f(ne);
    {
      var q = (de) => {
        var ue = Fw();
        N(() => {
          ue.disabled = o() || e(S).excluded, ve(ue, "aria-label", `Exclude ${e(S).name ?? ""}`), ve(ue, "title", e(S).excluded ? "Already excluded" : `Exclude everything in ${e(S).key}, subfolders included. Saved at once.`);
        }), Z("click", ue, () => t.onexclude(e(S))), b(de, ue);
      };
      X(fe, (de) => {
        e(S).depth > 0 && de(q);
      });
    }
    var G = h(O, 2);
    {
      var Q = (de) => {
        var ue = Bw();
        let _e;
        N((We) => _e = Ut(ue, "", _e, We), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), b(de, ue);
      }, Y = (de) => {
        var ue = Hw();
        let _e;
        var We = f(ue);
        N(
          (te, we, ie) => {
            _e = Ut(ue, "", _e, te), L(We, `${we ?? ""} files directly inside · ${ie ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
            }),
            () => gt(e(S).here.paths),
            () => Qn(e(S).here.bytes)
          ]
        ), b(de, ue);
      };
      X(G, (de) => {
        e(S).expanded && e(S).failed ? de(Q) : e(S).expanded && e(S).here && e(S).here.paths > 0 && de(Y, 1);
      });
    }
    var pe = h(G, 2);
    {
      var Se = (de) => {
        var ue = qw();
        let _e;
        N((We) => _e = Ut(ue, "", _e, We), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), b(de, ue);
      };
      X(pe, (de) => {
        e(S).truncated && de(Se);
      });
    }
    N(
      (de, ue, _e) => {
        D = Ge(O, 1, "row svelte-pucy57", null, D, {
          picked: s() === e(S).key,
          gone: e(S).excluded
        }), z = Ut(T, "", z, de), L(ee, ue), L(oe, _e);
      },
      [
        () => ({ width: `${Math.min(e(S).depth, k) * 11}px` }),
        () => gt(e(S).paths),
        () => Qn(e(S).bytes)
      ]
    ), b(x, R);
  }), b(n, w), Dt();
}
jt(["click"]);
var Kw = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), Gw = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Xw = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Vw = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Jw = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Zw = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), Qw = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), $w = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function ey(n, t) {
  It(t, !0);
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
  let i = /* @__PURE__ */ J(Ft(Vh())), u = /* @__PURE__ */ J(!0), c = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(Ft(xi())), _ = /* @__PURE__ */ J(Ft(window.innerWidth));
  const v = (I) => e(d) === "light" ? I.light : I.dark, m = (I) => I in ts ? ts : vr, k = (I) => `rgba(${I.r}, ${I.g}, ${I.b}, ${I.a})`, w = /* @__PURE__ */ W(() => JSON.stringify(e(i), null, 2));
  mn(() => {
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
  function x(I) {
    g(i, yl(I), !0), localStorage.setItem(a, JSON.stringify(e(i))), g(c, !1);
  }
  function S(I) {
    p({ [I]: m(I)[I] });
  }
  function R() {
    g(d, ki(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(e(w)), g(c, !0);
  }
  var D = $w();
  let T;
  var z = f(D), F = h(f(z), 4), j = f(F), E = h(z, 2);
  {
    var C = (I) => {
      var K = Qw();
      {
        const Xe = (Ee, Me = Xt, Ye = Xt, Ue = Xt) => {
          var ct = Kw();
          let st;
          N(() => {
            st = Ge(ct, 1, "undo svelte-1hh0fwb", null, st, { idle: !Ye() }), ve(ct, "aria-label", `Reset ${Me() ?? ""}`);
          }), Z("click", ct, function(...At) {
            Ue()?.apply(this, At);
          }), b(Ee, ct);
        };
        var H = h(f(K), 2);
        xt(H, 17, () => r, Ia, (Ee, Me) => {
          var Ye = Xw(), Ue = f(Ye), ct = f(Ue), st = h(Ue, 2), At = f(st), Ie = h(st, 2);
          xt(Ie, 17, () => e(Me).rows, Ia, ($e, ge) => {
            var xe = /* @__PURE__ */ W(() => ls(e(ge), 5));
            let Ae = () => e(xe)[0], Be = () => e(xe)[1], nt = () => e(xe)[2], lt = () => e(xe)[3], kt = () => e(xe)[4];
            const le = /* @__PURE__ */ W(() => e(i)[Ae()] !== m(Ae())[Ae()]), ce = /* @__PURE__ */ W(() => typeof lt() == "function" ? lt()(e(_)) : lt());
            var Ce = Gw();
            let De;
            var pt = f(Ce), yt = f(pt), He = h(pt, 2), Oe = h(He, 2), ut = h(Oe, 2);
            Xe(ut, Be, () => e(le), () => () => S(Ae())), N(() => {
              De = Ge(Ce, 1, "row svelte-1hh0fwb", null, De, { moved: e(le) }), L(yt, Be()), ve(He, "min", nt()), ve(He, "max", e(ce)), ve(He, "step", kt()), ve(He, "aria-label", Be()), hr(He, e(i)[Ae()]), ve(Oe, "min", nt()), ve(Oe, "max", e(ce)), ve(Oe, "step", kt()), ve(Oe, "aria-label", `${Be() ?? ""} value`), hr(Oe, e(i)[Ae()]);
            }), Z("input", He, (mt) => p({ [Ae()]: Number(mt.currentTarget.value) })), Z("input", Oe, (mt) => p({ [Ae()]: Number(mt.currentTarget.value) })), b($e, Ce);
          }), N(() => {
            L(ct, e(Me).title), L(At, e(Me).note);
          }), b(Ee, Ye);
        });
        var ee = h(H, 2), V = f(ee), oe = h(ee, 2), ne = f(oe), fe = h(oe, 2);
        xt(fe, 17, () => Xh, Ia, (Ee, Me) => {
          const Ye = /* @__PURE__ */ W(() => v(e(Me))), Ue = /* @__PURE__ */ W(() => e(i)[e(Ye)]), ct = /* @__PURE__ */ W(() => e(Me).base[e(Ye)]);
          var st = Jw(), At = f(st), Ie = f(At), $e = h(Ie), ge = f($e), xe = h(At, 2), Ae = f(xe), Be = h(xe, 2);
          xt(Be, 17, () => o, Ia, (le, ce) => {
            var Ce = /* @__PURE__ */ W(() => ls(e(ce), 3));
            let De = () => e(Ce)[0], pt = () => e(Ce)[1], yt = () => e(Ce)[2];
            const He = /* @__PURE__ */ W(() => e(Ue)[De()] !== e(ct)[De()]);
            var Oe = Vw();
            let ut;
            var mt = f(Oe), St = f(mt), _t = h(mt, 2), $ = h(_t, 2), ke = h($, 2);
            Xe(ke, pt, () => e(He), () => () => p({
              [e(Ye)]: { ...e(Ue), [De()]: e(ct)[De()] }
            })), N(() => {
              ut = Ge(Oe, 1, "row svelte-1hh0fwb", null, ut, { moved: e(He) }), L(St, pt()), ve(_t, "max", yt()), ve(_t, "step", yt() === 1 ? 0.01 : 1), ve(_t, "aria-label", `${e(d) ?? ""} ${s[e(Me).dark].title ?? ""} ${pt() ?? ""}`), hr(_t, e(Ue)[De()]), ve($, "max", yt()), ve($, "step", yt() === 1 ? 0.01 : 1), ve($, "aria-label", `${e(d) ?? ""} ${s[e(Me).dark].title ?? ""} ${pt() ?? ""} value`), hr($, e(Ue)[De()]);
            }), Z("input", _t, (Fe) => p({
              [e(Ye)]: {
                ...e(Ue),
                [De()]: Number(Fe.currentTarget.value)
              }
            })), Z("input", $, (Fe) => p({
              [e(Ye)]: {
                ...e(Ue),
                [De()]: Number(Fe.currentTarget.value)
              }
            })), b(le, Oe);
          });
          var nt = h(Be, 2);
          let lt;
          var kt = f(nt);
          N(
            (le, ce) => {
              L(Ie, `${s[e(Me).dark].title ?? ""} `), L(ge, e(d)), L(Ae, s[e(Me).dark].note), lt = Ut(nt, "", lt, le), L(kt, ce);
            },
            [
              () => ({ background: k(e(Ue)) }),
              () => k(e(Ue))
            ]
          ), b(Ee, st);
        });
        var q = h(fe, 2), G = h(f(q), 4);
        let rt;
        var Q = f(G), Y = f(Q), pe = h(Q, 2);
        Xe(pe, () => "Blur at the edge", () => e(i).blurEdge !== ts.blurEdge, () => () => S("blurEdge"));
        var Se = h(q, 2), de = h(f(Se), 4);
        xt(de, 21, () => l, Ia, (Ee, Me) => {
          var Ye = /* @__PURE__ */ W(() => ls(e(Me), 2));
          let Ue = () => e(Ye)[0], ct = () => e(Ye)[1];
          var st = Zw(), At = f(st), Ie = f(At), $e = h(At);
          N(() => {
            L(Ie, Ue()), L($e, ` — ${ct() ?? ""}`);
          }), b(Ee, st);
        });
        var ue = h(Se, 2), _e = h(f(ue), 4), We = f(_e), te = h(We, 2), we = h(te, 2), ie = f(we), be = h(_e, 2);
        N(() => {
          L(V, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), L(ne, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), rt = Ge(G, 1, "row toggle svelte-1hh0fwb", null, rt, { moved: e(i).blurEdge !== ts.blurEdge }), Fh(Y, e(i).blurEdge), L(ie, e(c) ? "Copied" : "Copy"), hr(be, e(w));
        }), Z("click", oe, R), Z("change", Y, (Ee) => p({ blurEdge: Ee.currentTarget.checked })), Z("click", We, () => x(vr)), Z("click", te, () => x(ts)), Z("click", we, O);
      }
      b(I, K);
    };
    X(E, (I) => {
      e(u) && I(C);
    });
  }
  N(() => {
    T = Ge(D, 1, "tuner svelte-1hh0fwb", null, T, { folded: !e(u) }), ve(F, "title", e(u) ? "Fold away" : "Open"), L(j, e(u) ? "–" : "+");
  }), ud("innerWidth", (I) => g(_, I, !0)), Z("click", F, () => g(u, !e(u))), b(n, D), Dt();
}
jt(["click", "input", "change"]);
function Il(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function ty(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function ny(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var ay = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), ry = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), sy = /* @__PURE__ */ M('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), oy = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), ly = /* @__PURE__ */ M("<h2> </h2>"), iy = /* @__PURE__ */ M('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), cy = /* @__PURE__ */ M('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), uy = /* @__PURE__ */ M('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), dy = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div>'), fy = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">Loading…</div>'), hy = /* @__PURE__ */ M("<!> <!> <!>", 1), vy = /* @__PURE__ */ M('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), gy = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), py = /* @__PURE__ */ M(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), my = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), _y = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), by = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), wy = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), yy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), xy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), ky = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), Sy = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), My = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), Ey = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function Ty(n, t) {
  It(t, !0);
  const a = location.pathname === "/tune", r = new Lp("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ W(() => r.current ? i0 : bm);
  let o = /* @__PURE__ */ J("grid"), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), u = /* @__PURE__ */ J(Ft([])), c = /* @__PURE__ */ J(null), d = /* @__PURE__ */ J(null), _ = /* @__PURE__ */ J(Ft(/* @__PURE__ */ new Set())), v = /* @__PURE__ */ J(null), m = /* @__PURE__ */ J(null), k = /* @__PURE__ */ J(null), w = /* @__PURE__ */ J(null), p = /* @__PURE__ */ J(null), x = /* @__PURE__ */ J(!1), S = /* @__PURE__ */ J(!1), R = /* @__PURE__ */ J(!1), O = /* @__PURE__ */ J(!1), D = /* @__PURE__ */ J(Ft({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ J(null), z = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(null), j = /* @__PURE__ */ J(0);
  function E() {
    const P = new URLSearchParams(location.search).get("person");
    return !P || !/^[1-9][0-9]*$/.test(P) ? {} : (history.replaceState(null, "", location.pathname), { person: [P] });
  }
  let C = /* @__PURE__ */ J(null), I = /* @__PURE__ */ J(Ft(E())), K = /* @__PURE__ */ J("newest");
  const H = /* @__PURE__ */ W(() => e(K) === "newest" || e(K) === "oldest");
  let ee = /* @__PURE__ */ J(Ft(
    n1()
    // how much each style counts in Best photos, remembered too
  ));
  const V = /* @__PURE__ */ W(() => e(C)?.mix?.sorts.includes(e(K)) ? e(C).mix.groups : null);
  let oe = /* @__PURE__ */ J(Ft(
    ag()
    // "above" their days, "beside" them, or "off"
  )), ne = /* @__PURE__ */ J(Ft(_w())), fe = /* @__PURE__ */ J(Ft(
    q1()
    // how large the photographs are drawn, remembered too
  )), q = /* @__PURE__ */ J(null), G = /* @__PURE__ */ J(null), Q = /* @__PURE__ */ J(null), Y = /* @__PURE__ */ J(null), pe = /* @__PURE__ */ J(Ft({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Se = /* @__PURE__ */ W(() => e(Q) ? e(Y) : e(G)), de = /* @__PURE__ */ W(() => e(Q) ? e(pe) : e(D)), ue = /* @__PURE__ */ W(() => e(o) === "grid" && !e(Q) && e(D).total === null ? e(z) : null);
  let _e = /* @__PURE__ */ J(null), We = /* @__PURE__ */ J(!1), te = /* @__PURE__ */ J(Ft([])), we = /* @__PURE__ */ J(null), ie = null;
  const be = /* @__PURE__ */ W(() => mc[e(l)]), Xe = /* @__PURE__ */ W(() => e(be).table !== !1), rt = /* @__PURE__ */ W(() => e(Xe) || e(be).tree === !0), Ee = /* @__PURE__ */ W(() => e(be).sheet !== !1 && (e(d) !== null || !e(rt))), Me = /* @__PURE__ */ W(() => ({
    sort: e(K),
    ...e(V) && { mix: yc(wc(e(ee), e(V))) },
    ...Object.fromEntries(Object.entries(e(I)).filter(([, P]) => P.length > 0))
  })), Ye = /* @__PURE__ */ W(() => ({ ...e(Me), ...Nl(e(ne)) })), Ue = /* @__PURE__ */ W(() => e(I).kind?.length ? { kind: e(I).kind } : {}), ct = /* @__PURE__ */ W(() => ({ sort: "oldest", day: e(Q)?.day, ...e(Ue) })), st = /* @__PURE__ */ W(() => ({ ...e(ct), ...Nl(e(ne)) })), At = /* @__PURE__ */ W(() => e(ne).on ? "deck" : "plain"), Ie = /* @__PURE__ */ W(() => e(te).map((P) => P.key)), $e = /* @__PURE__ */ W(() => J_(e(te))), ge = /* @__PURE__ */ W(() => Ud(e(ne)));
  zt(() => {
    e(ge), gn(() => {
      g(te, [], !0), e(
        F
        // it would bring back stacks that are gone
      )?.undo && g(F, null);
    });
  }), zt(() => {
    e(Ye), gn(() => {
      g(we, null);
    });
  });
  const xe = (P) => e(o) === "grid" ? `grid:${JSON.stringify(P)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Ae = /* @__PURE__ */ W(() => xe(e(Me))), Be = /* @__PURE__ */ W(() => xe(e(Ye))), nt = /* @__PURE__ */ W(() => e(be).rule === !1 || e(_).size === 0 ? [] : e(u).filter((P) => e(_).has(P.key)).map((P) => e(be).toRule(P, e(i))).filter((P) => P && Ed(e(m)?.rules ?? [], P) !== "exclude")), lt = /* @__PURE__ */ W(() => (e(m)?.rules ?? []).filter((P) => P.decision === "exclude" && P.term?.column === "dir_under").map((P) => String(P.term.value).replace(/[\\/]+$/, "").toLowerCase())), kt = Ev();
  function le(P, he = null) {
    const { text: Pe, again: vt, soon: Lt } = k0(P, xn);
    if (xn && he && vt && e(o) === "grid" && !e(Q) && e(D).total === null) {
      const $t = String(P).includes("/api/") ? "Your photos did not load" : Pe;
      g(
        z,
        {
          text: $t,
          soon: Lt,
          retries: new Set(e(z)?.retries).add(he)
        },
        !0
      );
      return;
    }
    const sn = new Set(e(T)?.retries);
    he && vt && sn.add(he), g(T, { text: Pe, retries: sn }, !0);
  }
  function ce() {
    const { retries: P } = e(T);
    g(T, null);
    for (const he of P) he();
  }
  function Ce() {
    for (const P of e(z).retries) P();
  }
  zt(() => {
    if (!e(ue)?.soon) return;
    const P = setInterval(() => document.hidden || Ce(), 2e4);
    return () => clearInterval(P);
  });
  async function De(P, he = null) {
    try {
      return e(T)?.retries.size || g(T, null), await P();
    } catch (Pe) {
      return le(Pe, he), null;
    }
  }
  function pt(P, { undo: he = null } = {}) {
    g(F, { text: P, undo: he }, !0);
  }
  const yt = () => e(Se)?.refresh();
  async function He(P) {
    const he = await P;
    return e(T)?.retries.has(yt) && g(T, null), he;
  }
  function Oe({ error: P, ...he }) {
    return P && le(P, yt), he;
  }
  const ut = md(
    () => {
      g(S, !0), De(async () => {
        const P = e(d), he = P?.at === "end" || P?.at === void 0 ? void 0 : 0, { stale: Pe, value: vt } = await kt(() => Ht.counts(P, he));
        Pe || (g(m, vt, !0), g(k, P, !0));
      }).finally(() => {
        g(S, !1);
      });
    },
    220
  );
  async function mt() {
    g(w, "loading");
    const P = await De(() => Ht.files());
    g(w, P, !0), g(x, !1), g(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function St(P = !1) {
    if (e(o) !== "triage" || !e(Xe)) {
      g(u, [], !0);
      return;
    }
    g(O, !0);
    const he = e(be).name === "source_folder" && e(i) ? { root: e(i) } : {};
    P && (he.live = "1");
    const Pe = await De(() => Ht.screen(e(be).name, he));
    g(u, Pe?.rows ?? [], !0), g(O, !1);
  }
  let _t = !1;
  zt(() => {
    e(l), e(o), gn(() => {
      g(c, null), g(d, null), g(i, null), bt(), e(o) === "triage" && (St(), ut.now(), _t || (_t = !0, mt()));
    });
  }), zt(() => {
    e(i), gn(() => {
      e(o) === "triage" && (bt(), St());
    });
  });
  async function $() {
    await De(
      async () => {
        g(C, await Ht.facets(), !0);
      },
      $
    );
  }
  mn($), zt(() => {
    if (!e(C)) return;
    const P = e(C).stacking?.levels ?? [];
    gn(() => {
      const he = bw(e(ne), P);
      he !== e(ne) && g(ne, cu(he), !0);
    });
  });
  function ke(P, he) {
    g(I, { ...e(I), [P]: he }, !0);
  }
  function Fe(P) {
    if (e(be).sheet !== !1) {
      if (e(be).drill && !e(i)) {
        g(c, P.key, !0), g(
          d,
          {
            ...e(be).toRule(P, null),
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
          ...e(be).toRule(P, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ut();
    }
  }
  function et(P, he, Pe) {
    const vt = new Set(e(_)), Lt = !vt.has(P.key), sn = Pe && e(v) !== null ? e(u).findIndex((an) => an.key === e(v)) : -1, [$t, en] = sn < 0 ? [he, he] : sn < he ? [sn, he] : [he, sn];
    for (let an = $t; an <= en; an++)
      Lt ? vt.add(e(u)[an].key) : vt.delete(e(u)[an].key);
    g(_, vt, !0), g(v, P.key, !0);
  }
  function bt() {
    g(_, /* @__PURE__ */ new Set(), !0), g(v, null);
  }
  function wt(P) {
    g(d, P, !0), g(
      c,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function dt(P = !1) {
    g(d, null), g(c, null), P && g(i, null), ut.now();
  }
  async function Rt() {
    g(
      x,
      !0
      // the distinct-content number now says so on its face
    ), gi(j), await St(), ut.now();
  }
  async function Le() {
    if (!e(d)) return;
    g(R, !0);
    const P = e(d).at === "end" ? void 0 : 0, he = await De(() => Ht.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(be).id} ${e(be).title}`
      },
      P
    ));
    g(R, !1), he && (g(d, null), g(c, null), await Rt());
  }
  async function me() {
    const P = e(nt);
    if (!P.length) {
      bt();
      return;
    }
    g(R, !0);
    for (const he of P)
      if (!await De(() => Ht.addRule({
        column: he.column,
        op: he.op,
        value: he.value,
        decision: "exclude",
        note: `screen ${e(be).id} ${e(be).title}`
      }))) break;
    g(R, !1), bt(), g(d, null), g(c, null), await Rt();
  }
  async function Re(P) {
    if (!P || zi(e(lt), P)) return;
    g(R, !0);
    const he = await De(() => Ht.addRule({
      column: "dir_under",
      op: "=",
      value: P,
      decision: "exclude",
      note: `screen ${e(be).id} ${e(be).title}`
    }));
    g(R, !1), he && await Rt();
  }
  const Ve = (P) => Re(Md(P.p ?? "")), Ne = (P) => Re(P.key);
  async function ft(P) {
    g(R, !0), await De(() => Ht.deleteRule(P.id)), g(R, !1), await Rt();
  }
  async function Tt(P, he) {
    g(R, !0), await De(() => Ht.moveRule(P.id, he)), g(R, !1), await Rt();
  }
  async function it() {
    await De(async () => {
      g(C, await Ht.facets(), !0);
    });
  }
  async function ot(P, he) {
    const Pe = await De(() => Ht.override(P.s, he));
    return Pe ? (g(x, !0), ut(), Pe.decision) : P.o ?? null;
  }
  let Et = /* @__PURE__ */ J(null);
  const ht = 15e3;
  let Ze = !1;
  const Qe = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Pt = xn && b0() && (Qe || navigator.serviceWorker.controller) ? w0({
    onState: (P) => g(Et, P, !0),
    onSaid: Bt,
    views: Kt
  }) : null;
  function Kt() {
    const P = Nl(e(ne)), he = (Pe) => ({
      sort: Pe,
      ...e(C)?.mix?.sorts.includes(Pe) && { mix: yc(wc(e(ee), e(C).mix.groups)) }
    });
    return [
      () => Zl("/api/facets"),
      ...[
        { ...he("newest"), ...P },
        { ...he("oldest"), ...P },
        { ...he("best"), ...P },
        ...e(ne).on ? [he("newest")] : []
      ].map((Pe) => (vt) => Zl("/api/photos", dn(Pe, vt)))
    ];
  }
  function Bt({ signedOut: P, released: he, changed: Pe }) {
    P ? location.replace("/login") : he && performance.now() < ht && !e(q) && !e(_e) && !e(We) && !e(Q) && !window.scrollY ? location.reload() : Pe && (Ze = !0, rn());
  }
  async function rn() {
    !Ze || e(q) || (Ze = !1, e(Q) && e(G)?.refresh(), e(Se)?.refresh(), g(C, await Ht.facets().catch(() => null) ?? e(C), !0));
  }
  zt(() => {
    e(q) || gn(rn);
  });
  let un = !1;
  zt(() => {
    un || !Pt || !e(C) || e(D).total === null || (un = !0, Pt.start(Qe).catch(() => {
    }));
  });
  async function Jt() {
    const P = !!Pt?.halt();
    await De(() => Ht.signOut(P)) === null && Pt?.resume();
  }
  const dn = (P, he) => ({ limit: he ? 1e3 : 200, ...P, ...he || {} });
  async function Pn(P) {
    if (e(o) !== "grid") return Ht.page(e(d), P);
    const he = e(Be), Pe = await He(Ht.photos(dn(e(Ye), P)));
    return e(te).length && he === e(Be) && g(te, X_(e(te), Pe.photos.map(ws)), !0), Pe;
  }
  const ga = (P) => P.m ?? [{ id: P.id, s: P.s, w: P.w, h: P.h }];
  function oa(P, he, Pe, vt = !1) {
    if (e(o) === "grid") {
      if (e(We) && !e(Q)) {
        if (vt && e(we) !== null) {
          const Lt = e(G)?.itemsBetween(e(we), Pe) ?? [];
          g(te, Pl(e(te), Lt.map(ws), !hn(P)), !0);
        } else
          g(te, Fc(e(te), ws(P)), !0);
        g(we, Pe, !0);
        return;
      }
      kn(P, he, Pe);
      return;
    }
    De(() => Ht.revealOrigin(P.id));
  }
  function kn(P, he, Pe) {
    g(
      q,
      {
        name: P.k ?? null,
        frames: ga(P),
        cover: P.id,
        origin: he && dw(he),
        prints: he ? fw(he) : /* @__PURE__ */ new Map(),
        at: Pe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const hn = (P) => e(te).some((he) => he.key === tl(P));
  function zn(P, he) {
    ie = {
      from: e(te),
      adding: P === null || !hn(P)
    }, he !== null && g(we, he, !0);
  }
  function Ha(P) {
    g(te, Pl(ie.from, P.map(ws), ie.adding), !0);
  }
  function on() {
    ie = null;
  }
  function Vt() {
    g(te, [], !0), g(we, null);
  }
  function Zt() {
    const P = e(te);
    Vt(), !(P.length < 2) && pt("Selection cleared", {
      undo: () => {
        g(We, !0), g(te, P, !0);
      }
    });
  }
  function $n(P, he) {
    g(We, !0), g(te, Fc(e(te), ws(P)), !0), g(we, he, !0);
  }
  async function ea(P, he = !1) {
    const Pe = e(Be), { from: vt, items: Lt } = await e(G)?.dayAround(P) ?? { from: P, items: [] };
    !Lt.length || Pe !== e(Be) || (g(We, !0), g(te, Pl(e(te), Lt.map(ws), he || !Lt.every(hn)), !0), g(we, vt, !0));
  }
  function _n(P, he) {
    e(We) ? ea(he) : P && Mt({ day: P }, he);
  }
  const la = /* @__PURE__ */ W(() => e(q) !== null && Il(e(q).at, -1, e(de).count, e(de).exhausted) !== null), nr = /* @__PURE__ */ W(() => e(q) !== null && Il(e(q).at, 1, e(de).count, e(de).exhausted) !== null), Kn = 120;
  let je = !1, pa = 0;
  async function Dr(P, he = !1) {
    const Pe = performance.now();
    if (!e(q) || je || he && Pe - pa < Kn) return;
    const vt = Il(e(q).at, P, e(de).count, e(de).exhausted);
    if (vt !== null) {
      pa = Pe, je = !0;
      try {
        const Lt = await e(Se)?.walkTo(vt);
        if (!Lt || !e(q)) return;
        kn(Lt.item, Lt.tile, vt), e(q).still = !0;
      } finally {
        je = !1;
      }
    }
  }
  zt(() => {
    const P = e(q)?.at;
    if (P === void 0 || xn && !e(q).still) return;
    const he = setTimeout(
      () => {
        for (const Pe of [P + 1, P - 1]) {
          const vt = Pe >= 0 && Pe < e(de).count ? e(Se)?.tileAt(Pe)?.item : null;
          vt && !(xn && vt.m) && (new Image().src = Vo(vt.s));
        }
      },
      200
    );
    return () => clearTimeout(he);
  });
  async function jr() {
    const P = e(q)?.at ?? null;
    g(q, null), await Lr(), P !== null && e(Se)?.focusTile(P);
  }
  function xr(P) {
    De(() => Ht.revealPhoto(P.id));
  }
  let ia = /* @__PURE__ */ J(!1);
  const Fr = (P) => kr(() => Ht.fixStack(P));
  async function kr(P) {
    if (e(ia)) return !1;
    g(ia, !0);
    try {
      return await De(async () => (await P(), !0)) ? (e(
        Q
        // hidden, so it waits until it is shown
      ) && e(G)?.refresh(), await e(Se)?.refresh(), !0) : !1;
    } finally {
      g(ia, !1);
    }
  }
  async function ar(P, he) {
    const { frames: Pe, cover: vt, taken: Lt } = e(q), sn = P === "cover" ? B0(Pe, he) : P === "remove" ? H0(he) : q0(Pe, Lt);
    if (!await Fr(sn)) return;
    pt(P === "reset" && Pe.length === 1 ? "Put back in its stack" : Br[P]);
    const $t = P === "remove" ? Pe.filter((an) => an.id !== he.id) : Pe, en = P === "cover" ? he : $t.find((an) => an.id === vt) ?? $t[0];
    await gs(en) && (e(q).taken = P === "remove" ? [...Lt, he.s] : P === "reset" ? [] : Lt);
  }
  async function gs(P) {
    if (!e(q)) return !1;
    const he = P ? await e(Se)?.indexOf(P.id) ?? -1 : -1;
    if (!e(q)) return !1;
    if (he < 0)
      return g(q, null), !1;
    const { item: Pe, tile: vt } = e(Se).tileAt(he);
    return kn(Pe, vt, he), e(q).still = !0, !0;
  }
  const Br = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Hr = "out", rr = /* @__PURE__ */ W(() => e(I).kind?.includes(Hr) ?? !1);
  async function qr(P, he) {
    if (!await kr(() => Ht.takeOut(P, he))) return !1;
    pt(`${gt(P.length)} ${P.length === 1 ? "photo" : "photos"} ${he ? "taken out" : "put back"}`, { undo: () => qr(P, !he) }), await $();
    const Pe = e(C)?.dimensions.find((vt) => vt.name === "kind")?.options ?? [];
    return e(rr) && !Pe.some((vt) => vt.value === Hr) && ke("kind", []), !0;
  }
  async function Us() {
    await qr(e(te).flatMap((P) => P.shas), !e(rr)) && Vt();
  }
  async function Wr(P) {
    const { frames: he, cover: Pe } = e(q);
    if (!await qr([P.s], !e(rr))) return;
    const vt = he.filter((Lt) => Lt.id !== P.id);
    await gs(vt.find((Lt) => Lt.id === Pe) ?? vt[0]);
  }
  let qa = /* @__PURE__ */ J([]), xa = !1;
  const Yr = /* @__PURE__ */ W(() => ty(e(te).length ? e(qa) : [], e(I)));
  zt(() => {
    e(te), xn || gn(ca);
  });
  async function ca() {
    if (xa) return;
    xa = !0;
    let P = null;
    try {
      for (; P !== e(te); )
        P = e(te), g(qa, P.length ? (await Ht.whoIn(P.flatMap((he) => he.shas))).people : []);
    } catch {
      g(qa, []);
    } finally {
      xa = !1;
    }
  }
  async function Sr({ id: P, name: he }) {
    const Pe = e(te).flatMap(($t) => $t.shas);
    let vt;
    if (!await kr(async () => vt = await Ht.notIn(P, Pe))) return;
    Vt(), pt(`${he} taken off ${gt(vt.photos)} ${vt.photos === 1 ? "photo" : "photos"}`, { undo: () => Ur(P, he, Pe, vt) }), await $();
    const Lt = e(C)?.dimensions.find(($t) => $t.name === "person")?.options ?? [], sn = ny(e(I), Lt.map(($t) => $t.value));
    sn && ke("person", sn);
  }
  async function Ur(P, he, Pe, vt) {
    await kr(() => Ht.undoNotIn(vt.undo)) && (pt(`${he} put back`), await De(async () => {
      let Lt = !1;
      for (; ; ) {
        const { people: sn, matching: $t } = await Ht.whoIn(Pe);
        if (!$t || sn.find((en) => en.id === P)?.photos >= vt.photos) break;
        Lt = !0, await new Promise((en) => setTimeout(en, 1e3));
      }
      Lt && await e(Se)?.refresh();
    }), await $());
  }
  async function Kr() {
    const [P] = e(te)[0].ids, { photos: he } = e($e);
    if (!await Fr(F0(e(te)))) return;
    Vt(), pt(`Stacked ${gt(he)} photos`);
    const Pe = await e(G)?.indexOf(P) ?? -1;
    Pe >= 0 && e(G).flash(Pe);
  }
  function Qt(P, he, Pe, vt, Lt) {
    g(_e, { item: P, tile: he, at: Pe, x: vt, y: Lt }, !0);
  }
  function Ca() {
    const P = e(_e)?.at ?? null;
    g(_e, null), P !== null && e(Se)?.focusTile(P);
  }
  function Jn({ item: P, tile: he, at: Pe }) {
    return [
      {
        label: P.m?.length > 1 ? "Open stack" : "Open",
        run: () => kn(P, he, Pe)
      },
      ...e(Q) ? [] : [
        {
          label: "Same day",
          run: () => Mt({ photo: P.id }, Pe)
        }
      ],
      ...xn ? [] : [{ label: "Show in folder", run: () => xr(P) }],
      ...e(Q) ? [] : [
        {
          label: hn(P) ? "Deselect" : "Select",
          run: () => $n(P, Pe)
        }
      ],
      ...e(We) && !e(Q) && e(H) && e(oe) !== "off" ? [{ label: "Select whole day", run: () => ea(Pe, !0) }] : []
    ];
  }
  const Wa = (P) => Ht.day({ photo: P, ...e(Ue) }).catch(() => null), ae = (P) => location.pathname + (P ? `?day=${P}` : "");
  async function ze(P, he) {
    const Pe = await De(() => Ht.day({ ...P, ...e(Ue) }), he);
    return Pe && !Pe.day && pt("That photo has no date, so it is not in any day"), Pe?.day ? Pe : null;
  }
  let qe = null;
  async function Mt(P, he) {
    const Pe = await ze(P, () => Mt(P, he));
    if (!Pe || e(Q)) return;
    const vt = P.photo ?? null;
    g(q, null), qe = he, e(
      G
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: vt, entered: !0 }, "", ae(Pe.day)), g(Q, { ...Pe, photo: vt }, !0);
  }
  async function Nt(P) {
    const he = await ze({ day: P }, () => Nt(P));
    !he || !e(Q) || (history.replaceState({ ...history.state, photo: null }, "", ae(he.day)), g(Q, { ...he, photo: null }, !0));
  }
  function Yt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ae(null)), cn();
  }
  async function cn() {
    g(q, null), g(_e, null), e(Q) && (g(Q, null), await Lr(), qe !== null && e(G)?.flash(qe), qe = null);
  }
  async function Dn() {
    const P = new URLSearchParams(location.search).get("day"), he = P ? await ze({ day: P }, Dn) : null;
    if (!he) {
      cn();
      return;
    }
    g(q, null), g(_e, null), g(Q, { ...he, photo: history.state?.photo ?? null }, !0);
  }
  mn(Dn), zt(() => {
    const P = e(Q)?.photo, he = e(Y);
    !P || !he || gn(async () => {
      const Pe = await he.indexOf(P);
      Pe < 0 || e(Q)?.photo !== P || (await he.walkTo(Pe), he.flash(Pe));
    });
  });
  const sr = (P) => He(Ht.photos({ limit: 500, ...e(st), ...P || {} }));
  async function Gr() {
    const { photos: P } = e($e);
    try {
      await navigator.clipboard.writeText(Q_(
        {
          stacking: e(ne),
          sort: e(K),
          filters: e(I)
        },
        e(te)
      )), pt(`Copied the ${P === 1 ? "id" : "ids"} of ${gt(P)} ${P === 1 ? "photo" : "photos"}`);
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
  function ua(P) {
    P.key !== "Escape" || e(o) !== "grid" || e(q) || e(_e) || document.querySelector(".popover") || (e(Q) ? Yt() : e(te).length ? Zt() : g(We, !1));
  }
  zt(() => {
    document.title = e(Q) ? `${pr(e(Q).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var vn = Ey();
  Ot("popstate", pn, Dn), Ot("keydown", pn, ua, !0);
  var yn = Je(vn);
  {
    var jn = (P) => {
      var he = sy(), Pe = f(he);
      {
        var vt = ($t) => {
          var en = ay();
          b($t, en);
        }, Lt = ($t) => {
          var en = ry(), an = Je(en), ln = f(an), Ya = h(an, 2);
          N(() => L(ln, e(ue).text)), Z("click", Ya, Ce), b($t, en);
        };
        X(Pe, ($t) => {
          e(ue).soon ? $t(vt) : $t(Lt, -1);
        });
      }
      var sn = h(Pe, 2);
      Z("click", sn, Jt), b(P, he);
    }, or = (P) => {
      var he = Zn(), Pe = Je(he);
      {
        let vt = /* @__PURE__ */ W(() => e(H) ? e(oe) : null), Lt = /* @__PURE__ */ W(() => !xn && e(ne).on && e(te).length > 1 ? Kr : null), sn = /* @__PURE__ */ W(() => go ? Us : null), $t = /* @__PURE__ */ W(() => xn ? Jt : null);
        Th(Pe, () => e(s), (en, an) => {
          an(en, {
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
              return e(vt);
            },
            get stacking() {
              return e(ne);
            },
            get total() {
              return e(de).total;
            },
            get tiles() {
              return e(de).tiles;
            },
            get stacked() {
              return e(de).stacked;
            },
            get loading() {
              return e(de).loading;
            },
            get day() {
              return e(Q);
            },
            onday: Nt,
            onleaveday: Yt,
            get selecting() {
              return e(We);
            },
            get selectedTally() {
              return e($e);
            },
            onfilter: ke,
            onsort: (ln) => g(K, ln, !0),
            get mixes() {
              return e(V);
            },
            get mix() {
              return e(ee);
            },
            onmix: (ln) => g(ee, a1(ln), !0),
            ondates: (ln) => g(oe, rg(ln), !0),
            onstack: (ln) => g(ne, cu(ln), !0),
            get size() {
              return e(fe);
            },
            onzoom: (ln) => g(fe, W1(ln), !0),
            onclear: () => g(I, {}, !0),
            onselecting: (ln) => {
              g(We, ln, !0), ln || Zt();
            },
            oncopy: Gr,
            get onstackthese() {
              return e(Lt);
            },
            get ontakeout() {
              return e(sn);
            },
            get seeingOut() {
              return e(rr);
            },
            get who() {
              return e(Yr);
            },
            onnot: Sr,
            get fixing() {
              return e(ia);
            },
            ondeselect: Zt,
            ontriage: () => g(o, "triage"),
            get onsignout() {
              return e($t);
            },
            get keeping() {
              return e(Et);
            },
            onkeep: (ln) => Pt.keep(ln),
            onlookkeep: () => Pt.look()
          });
        });
      }
      b(P, he);
    };
    X(yn, (P) => {
      e(ue) ? P(jn) : e(o) === "grid" && P(or, 1);
    });
  }
  var Xr = h(yn, 2);
  {
    var Ks = (P) => {
      ey(P, {});
    };
    X(Xr, (P) => {
      a && P(Ks);
    });
  }
  var Mr = h(Xr, 2);
  let ka;
  var y = f(Mr);
  {
    var A = (P) => {
      var he = vy(), Pe = f(he), vt = h(Pe, 4);
      xt(vt, 21, () => mc, Ia, (Sn, Bn, Ka) => {
        var bn = oy();
        let da;
        var La = f(bn), lr = f(La), Hn = h(La, 1, !0);
        N(() => {
          da = Ge(bn, 1, "nav svelte-1n46o8q", null, da, { on: Ka === e(l) }), ve(bn, "aria-current", Ka === e(l) ? "page" : void 0), L(lr, e(Bn).id), L(Hn, e(Bn).title);
        }), Z("click", bn, () => g(l, Ka, !0)), b(Sn, bn);
      });
      var Lt = h(vt, 2);
      {
        var sn = (Sn) => {
          var Bn = ly(), Ka = f(Bn);
          N(() => L(Ka, e(be).picker)), b(Sn, Bn);
        };
        X(Lt, (Sn) => {
          e(be).picker && Sn(sn);
        });
      }
      var $t = h(Lt, 2);
      {
        var en = (Sn) => {
          var Bn = hy(), Ka = Je(Bn);
          {
            var bn = (Hn) => {
              var ta = dy(), na = f(ta);
              {
                var Na = (Xa) => {
                  var Va = iy(), aa = Je(Va), Ja = /* @__PURE__ */ W(() => dt.bind(null, !0)), Vs = h(aa, 2), Js = f(Vs);
                  N(() => L(Js, `in ${e(i) ?? ""}`)), Z("click", aa, function(...Zs) {
                    e(Ja)?.apply(this, Zs);
                  }), b(Xa, Va);
                }, Ga = (Xa) => {
                  var Va = uy(), aa = Je(Va), Ja = f(aa), Vs = h(aa, 2);
                  {
                    var Js = (Zs) => {
                      var Qd = cy();
                      b(Zs, Qd);
                    };
                    X(Vs, (Zs) => {
                      e(u)[0]?.scope === "whole inventory" && Zs(Js);
                    });
                  }
                  N(() => L(Ja, e(be).relive)), Z("click", aa, () => St(!0)), b(Xa, Va);
                };
                X(na, (Xa) => {
                  e(be).drill && e(i) ? Xa(Na) : Xa(Ga, -1);
                });
              }
              b(Hn, ta);
            };
            X(Ka, (Hn) => {
              (e(be).drill && e(i) || e(be).relive) && Hn(bn);
            });
          }
          var da = h(Ka, 2);
          {
            var La = (Hn) => {
              var ta = fy();
              b(Hn, ta);
            };
            X(da, (Hn) => {
              e(O) && Hn(La);
            });
          }
          var lr = h(da, 2);
          {
            let Hn = /* @__PURE__ */ W(() => e(m)?.rules ?? []);
            Rw(lr, {
              get rows() {
                return e(u);
              },
              get screen() {
                return e(be);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(_);
              },
              get rules() {
                return e(Hn);
              },
              get picked() {
                return e(c);
              },
              onpick: Fe,
              oncheck: et
            });
          }
          b(Sn, Bn);
        };
        X($t, (Sn) => {
          e(Xe) && Sn(en);
        });
      }
      var an = h($t, 2);
      {
        var ln = (Sn) => {
          Uw(Sn, {
            get root() {
              return Fs;
            },
            get version() {
              return e(j);
            },
            get excludedDirs() {
              return e(lt);
            },
            get picked() {
              return e(c);
            },
            get busy() {
              return e(R);
            },
            onload: (Bn) => De(() => Ht.tree(Bn)),
            onpick: Fe,
            onexclude: Ne
          });
        };
        X(an, (Sn) => {
          e(be).tree && Sn(ln);
        });
      }
      var Ya = h(an, 2);
      {
        let Sn = /* @__PURE__ */ W(() => e(m)?.rules ?? []), Bn = /* @__PURE__ */ W(() => e(m)?.unmatched ?? null);
        G_(Ya, {
          get rules() {
            return e(Sn);
          },
          get unmatched() {
            return e(Bn);
          },
          get busy() {
            return e(R);
          },
          ondelete: ft,
          onmove: Tt
        });
      }
      var Ua = h(Ya, 2);
      j_(Ua, { oncomplete: it }), Z("click", Pe, () => g(o, "grid")), b(P, he);
    };
    X(y, (P) => {
      e(o) === "triage" && P(A);
    });
  }
  var B = h(y, 2), U = f(B);
  {
    var re = (P) => {
      var he = wy(), Pe = Je(he), vt = f(Pe), Lt = h(Pe, 2), sn = f(Lt), $t = h(Lt, 2);
      Fp($t, {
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
          return e(x);
        },
        get busy() {
          return e(S);
        },
        onfiles: mt
      });
      var en = h($t, 2);
      {
        var an = (bn) => {
          T_(bn, {});
        };
        X(en, (bn) => {
          e(be).name === "dimensions" && bn(an);
        });
      }
      var ln = h(en, 2);
      {
        var Ya = (bn) => {
          var da = gy(), La = f(da), lr = f(La), Hn = h(La, 2), ta = f(Hn);
          {
            var na = (aa) => {
              var Ja = fn("Already excluded.");
              b(aa, Ja);
            }, Na = (aa) => {
              var Ja = fn();
              N(
                (Vs, Js) => L(Ja, `Saves ${Vs ?? ""} exclude ${e(nt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Js ?? ""}`),
                [
                  () => gt(e(nt).length),
                  () => e(nt).length < e(_).size ? ` ${gt(e(_).size - e(nt).length)} already excluded.` : ""
                ]
              ), b(aa, Ja);
            };
            X(ta, (aa) => {
              e(nt).length ? aa(Na, -1) : aa(na);
            });
          }
          var Ga = h(Hn, 2), Xa = f(Ga), Va = h(Ga, 2);
          N(
            (aa, Ja) => {
              L(lr, `${aa ?? ""} ticked`), Ga.disabled = e(R) || !e(nt).length, L(Xa, Ja), Va.disabled = e(R);
            },
            [
              () => gt(e(_).size),
              () => e(R) ? "Saving…" : `Exclude ${gt(e(nt).length)}`
            ]
          ), Z("click", Ga, me), Z("click", Va, bt), b(bn, da);
        };
        X(ln, (bn) => {
          e(_).size && bn(Ya);
        });
      }
      var Ua = h(ln, 2);
      {
        let bn = /* @__PURE__ */ W(() => e(k) === e(d) ? e(m) : null);
        q_(Ua, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(be);
          },
          get saving() {
            return e(R);
          },
          get counts() {
            return e(bn);
          },
          get busy() {
            return e(S);
          },
          onedit: wt,
          onconfirm: Le,
          onclear: dt
        });
      }
      var Sn = h(Ua, 2);
      {
        var Bn = (bn) => {
          var da = py(), La = f(da), lr = f(La);
          {
            var Hn = (na) => {
              var Na = fn("No kept files match.");
              b(na, Na);
            }, ta = (na) => {
              var Na = fn();
              N((Ga) => L(Na, `${Ga ?? ""} files${e(D).loading ? " · loading…" : ""}`), [() => gt(e(D).total ?? e(D).count)]), b(na, Na);
            };
            X(lr, (na) => {
              e(D).exhausted && !e(D).count ? na(Hn) : na(ta, -1);
            });
          }
          b(bn, da);
        }, Ka = (bn) => {
          var da = by(), La = f(da);
          {
            var lr = (ta) => {
              var na = my();
              b(ta, na);
            }, Hn = (ta) => {
              var na = _y(), Na = Je(na), Ga = f(Na), Xa = h(Na, 2), Va = f(Xa);
              N(() => {
                L(Ga, `${e(be).prompt ?? ""} on the left`), L(Va, `Its files appear here${e(be).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), b(ta, na);
            };
            X(La, (ta) => {
              e(be).sheet === !1 ? ta(lr) : ta(Hn, -1);
            });
          }
          b(bn, da);
        };
        X(Sn, (bn) => {
          e(Ee) ? bn(Bn) : bn(Ka, -1);
        });
      }
      N(() => {
        L(vt, e(be).title), L(sn, e(be).blurb);
      }), b(P, he);
    };
    X(U, (P) => {
      e(o) === "triage" && P(re);
    });
  }
  var ye = h(U, 2);
  {
    var Te = (P) => {
      var he = Zn(), Pe = Je(he);
      vo(Pe, () => e(o), (vt) => {
        {
          let Lt = /* @__PURE__ */ W(() => e(o) === "grid" ? e(ge) : ""), sn = /* @__PURE__ */ W(() => e(o) === "grid" ? null : e(m)?.page_paths ?? null), $t = /* @__PURE__ */ W(() => e(o) === "triage"), en = /* @__PURE__ */ W(() => e(o) === "grid" && e(We)), an = /* @__PURE__ */ W(() => e(o) === "grid" ? e(At) : "plain"), ln = /* @__PURE__ */ W(() => e(o) === "grid" ? e(fe) : void 0), Ya = /* @__PURE__ */ W(() => !e(Q)), Ua = /* @__PURE__ */ W(() => e(o) === "grid" && e(H) ? e(K) : null), Sn = /* @__PURE__ */ W(() => e(o) === "grid" ? Qt : null);
          Un(
            lu(vt, {
              get key() {
                return e(Ae);
              },
              get grouped() {
                return e(Lt);
              },
              fetchPage: Pn,
              get total() {
                return e(sn);
              },
              get triage() {
                return e($t);
              },
              get excludedDirs() {
                return e(lt);
              },
              get selecting() {
                return e(en);
              },
              get selectedKeys() {
                return e(Ie);
              },
              get look() {
                return e(an);
              },
              get tall() {
                return e(ln);
              },
              get active() {
                return e(Ya);
              },
              get dated() {
                return e(Ua);
              },
              get dates() {
                return e(oe);
              },
              onDay: _n,
              get onMenu() {
                return e(Sn);
              },
              onActivate: oa,
              onOverride: ot,
              onExcludeFolder: Ve,
              onSweepStart: zn,
              onSweepMove: Ha,
              onSweepEnd: on,
              onState: (Bn) => g(D, { ...e(D), ...Oe(Bn) }, !0)
            }),
            (Bn) => g(G, Bn, !0),
            () => e(G)
          );
        }
      }), b(P, he);
    };
    X(ye, (P) => {
      (e(Ee) || e(o) === "grid") && P(Te);
    });
  }
  var Ke = h(ye, 2);
  {
    var at = (P) => {
      var he = My(), Pe = f(he);
      {
        var vt = (en) => {
          var an = yy(), ln = h(Je(an), 2);
          Z("click", ln, Yt), b(en, an);
        }, Lt = (en) => {
          var an = xy(), ln = h(Je(an), 2);
          Z("click", ln, () => g(I, {}, !0)), b(en, an);
        }, sn = /* @__PURE__ */ W(() => Object.values(e(I)).some((en) => en.length)), $t = (en) => {
          var an = Sy(), ln = h(Je(an), 2);
          {
            var Ya = (Ua) => {
              var Sn = ky();
              Z("click", Sn, () => location.assign("/add")), b(Ua, Sn);
            };
            X(ln, (Ua) => {
              xn || Ua(Ya);
            });
          }
          b(en, an);
        };
        X(Pe, (en) => {
          e(Q) ? en(vt) : e(sn) ? en(Lt, 1) : en($t, -1);
        });
      }
      b(P, he);
    };
    X(Ke, (P) => {
      e(o) === "grid" && e(de).total === 0 && !e(de).loading && P(at);
    });
  }
  var tt = h(Ke, 2);
  {
    var Ct = (P) => {
      {
        let he = /* @__PURE__ */ W(() => JSON.stringify(e(ct)));
        Un(
          lu(P, {
            get key() {
              return e(he);
            },
            get grouped() {
              return e(ge);
            },
            fetchPage: sr,
            get look() {
              return e(At);
            },
            get tall() {
              return e(fe);
            },
            onMenu: Qt,
            onActivate: oa,
            onState: (Pe) => g(pe, { ...e(pe), ...Oe(Pe) }, !0)
          }),
          (Pe) => g(Y, Pe, !0),
          () => e(Y)
        );
      }
    };
    X(tt, (P) => {
      e(Q) && P(Ct);
    });
  }
  var tn = h(Mr, 2);
  {
    var ma = (P) => {
      {
        let he = /* @__PURE__ */ W(() => xn ? null : e(q).name), Pe = /* @__PURE__ */ W(() => e(Q) ? null : (sn) => Mt({ photo: sn }, e(q).at)), vt = /* @__PURE__ */ W(() => xn ? null : xr), Lt = /* @__PURE__ */ W(() => go ? Wr : null);
        x_(P, {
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
            return e(ia);
          },
          onfix: ar,
          caption: Wa,
          get onsameday() {
            return e(Pe);
          },
          get back() {
            return e(la);
          },
          get forward() {
            return e(nr);
          },
          onstep: Dr,
          get onreveal() {
            return e(vt);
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
    X(tn, (P) => {
      e(q) && P(ma);
    });
  }
  var _a = h(tn, 2);
  {
    var nn = (P) => {
      {
        let he = /* @__PURE__ */ W(() => Jn(e(_e)));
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
          onclose: Ca
        });
      }
    };
    X(_a, (P) => {
      e(_e) && P(nn);
    });
  }
  var Fn = h(_a, 2);
  let Gs;
  var Xs = f(Fn);
  {
    var Vd = (P) => {
      {
        let he = /* @__PURE__ */ W(() => e(T)?.text), Pe = /* @__PURE__ */ W(() => e(T)?.retries.size ? { label: "Try again", run: ce } : null);
        uu(P, {
          error: !0,
          get text() {
            return e(he);
          },
          get action() {
            return e(Pe);
          },
          onclose: () => g(T, null)
        });
      }
    };
    X(Xs, (P) => {
      e(T) && P(Vd);
    });
  }
  var Jd = h(Xs, 2);
  {
    var Zd = (P) => {
      var he = Zn(), Pe = Je(he);
      vo(Pe, () => e(F), (vt) => {
        {
          let Lt = /* @__PURE__ */ W(() => e(F)?.text), sn = /* @__PURE__ */ W(() => e(F)?.undo ? { label: "Undo", run: e(F).undo } : null);
          uu(vt, {
            get text() {
              return e(Lt);
            },
            get action() {
              return e(sn);
            },
            onclose: () => g(F, null)
          });
        }
      }), b(P, he);
    };
    X(Jd, (P) => {
      e(F) && P(Zd);
    });
  }
  N(() => {
    ka = Ge(Mr, 1, "shell", null, ka, { bare: e(o) === "grid" }), Gs = Ge(Fn, 1, "status", null, Gs, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(q) || e(We) && !e(Q))
    });
  }), b(n, vn), Dt();
}
jt(["click"]);
const Co = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function du(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function Ay(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function fu({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function Ry(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const Py = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, hu = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var zy = /* @__PURE__ */ M('<span class="svelte-g686va"> </span>'), Oy = /* @__PURE__ */ M('<button class="svelte-g686va"> <!></button>'), Cy = /* @__PURE__ */ M('<button class="svelte-g686va">Select</button>'), Ly = /* @__PURE__ */ M('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), Ny = /* @__PURE__ */ M('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), Iy = /* @__PURE__ */ M('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), Dy = /* @__PURE__ */ M('<p class="failed svelte-g686va" role="alert"> </p>'), jy = /* @__PURE__ */ M('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), Fy = /* @__PURE__ */ M('<span class="told svelte-g686va">Hidden from Claude</span>'), By = /* @__PURE__ */ M('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), Hy = /* @__PURE__ */ M('<span class="none svelte-g686va"> </span>'), qy = /* @__PURE__ */ M('<span class="badge svelte-g686va"> </span>'), Wy = /* @__PURE__ */ M("<button><!> <!></button>"), Yy = /* @__PURE__ */ M('<p class="svelte-g686va">Loading…</p>'), Uy = /* @__PURE__ */ M('<p class="svelte-g686va"> </p>'), Ky = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong>'), Gy = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), Xy = /* @__PURE__ */ M('<div class="foot svelte-g686va" role="status"><!></div>'), Vy = /* @__PURE__ */ M('<img class="large svelte-g686va" alt=""/>'), Jy = /* @__PURE__ */ M('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function Zy(n, t) {
  It(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ J((() => {
    const ge = new URLSearchParams(location.search).get("list");
    return Co.find((xe) => xe.list === ge) ?? Co[0];
  })()), o = /* @__PURE__ */ J([]), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), u = /* @__PURE__ */ J(!1), c = /* @__PURE__ */ J(""), d = null, _ = /* @__PURE__ */ J(null), v = 0, m = /* @__PURE__ */ J(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, w = /* @__PURE__ */ J(!1), p = /* @__PURE__ */ J(!1), x = /* @__PURE__ */ J([]), S = /* @__PURE__ */ J(""), R = /* @__PURE__ */ J(
    null
    // `{x, y, s}`
  );
  const O = /* @__PURE__ */ W(() => e(p) || e(s).list === "rules");
  async function D(ge = !1) {
    if (ge && (e(u) || !e(l))) return;
    const xe = ge ? v : ++v;
    g(u, !0), g(c, "");
    try {
      const Ae = await Ht.out({ list: e(s).list, ...ge ? e(l) : {} });
      if (xe !== v) return;
      g(o, ge ? [...e(o), ...Ae.photos] : Ae.photos), g(l, Ae.next), Ae.counts && g(i, Ae.counts);
    } catch (Ae) {
      xe === v && g(c, Ae.message, !0);
    } finally {
      xe === v && g(u, !1);
    }
  }
  function T(ge) {
    history.replaceState(null, "", ge === Co[0] ? "/out" : `/out?list=${ge.list}`), g(s, ge), g(o, []), g(l, null), d = null, g(x, []), I(), scrollTo(0, 0), D();
  }
  async function z(ge, xe) {
    I();
    const Ae = ge.shiftKey ? d : null;
    if (e(O)) {
      g(x, Ay(e(x), du(e(o), xe, Ae))), d = xe;
      return;
    }
    const Be = Ae === null ? !e(o)[xe].hidden : e(o)[Ae].hidden, nt = du(e(o), xe, Ae);
    d = xe;
    try {
      const lt = await Ht.hide(nt, Be);
      g(o, Ry(e(o), lt.photos, lt.hidden)), g(i, { ...e(i), marked: lt.marked }), g(c, "");
    } catch (lt) {
      g(c, lt.message, !0);
    }
  }
  async function F(ge) {
    try {
      await navigator.clipboard.writeText(ge.join(`
`)), g(S, ge.length === 1 ? "ID copied" : `${gt(ge.length)} IDs copied`, !0), setTimeout(() => g(S, ""), 2e3);
    } catch (xe) {
      g(c, xe.message, !0);
    }
  }
  function j(ge) {
    g(p, ge, !0), g(x, []), d = null;
  }
  function E() {
    g(w, !1), I();
  }
  function C(ge, xe) {
    if (ge.pointerType !== "mouse" || xe.hidden && !e(w) || !xe.th) return;
    const Ae = ge.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const Be = Ae.right + 540 < document.documentElement.clientWidth;
        g(m, {
          src: fu(xe, { large: !0, show: e(w) }),
          x: Be ? Ae.right + 10 : Math.max(10, Ae.left - 530),
          y: Math.max(10, Math.min(Ae.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function I() {
    clearTimeout(k), g(m, null);
  }
  mn(() => (document.title = "Triaged out", D(), I)), zt(() => {
    if (e(o), !e(_) || !e(l)) return;
    const ge = new IntersectionObserver(([xe]) => xe.isIntersecting && D(!0), { rootMargin: "1200px" });
    return ge.observe(e(_)), () => ge.disconnect();
  });
  var K = Jy();
  Ot("scroll", pn, I), Ot("blur", pn, E), Ot("visibilitychange", qu, () => document.hidden && E());
  var H = Je(K);
  Mo(H, { title: "Triaged out" });
  var ee = h(H, 2), V = f(ee), oe = f(V);
  xt(oe, 17, () => Co, (ge) => ge.list, (ge, xe) => {
    var Ae = Oy(), Be = f(Ae), nt = h(Be);
    {
      var lt = (kt) => {
        var le = zy(), ce = f(le);
        N((Ce) => L(ce, Ce), [() => gt(e(i)[e(xe).list])]), b(kt, le);
      };
      X(nt, (kt) => {
        e(i) && kt(lt);
      });
    }
    N(() => {
      ve(Ae, "aria-pressed", e(xe) === e(s)), L(Be, e(xe).title);
    }), Z("click", Ae, () => T(e(xe))), b(ge, Ae);
  });
  var ne = h(oe, 2), fe = f(ne);
  {
    var q = (ge) => {
      var xe = Cy();
      N(() => ve(xe, "aria-pressed", e(p))), Z("click", xe, () => j(!e(p))), b(ge, xe);
    };
    X(fe, (ge) => {
      e(s).list !== "rules" && ge(q);
    });
  }
  var G = h(fe, 2), Q = f(G), Y = h(V, 2), pe = f(Y), Se = h(pe);
  {
    var de = (ge) => {
      var xe = fn();
      N((Ae) => L(xe, `Another ${Ae ?? ""} have no preview to show.`), [() => gt(e(i).no_preview)]), b(ge, xe);
    };
    X(Se, (ge) => {
      e(s).list === "rules" && e(i)?.no_preview && ge(de);
    });
  }
  var ue = h(Y, 2);
  {
    var _e = (ge) => {
      var xe = Ly();
      b(ge, xe);
    }, We = (ge) => {
      var xe = Ny();
      b(ge, xe);
    };
    X(ue, (ge) => {
      e(O) ? ge(_e) : e(s).list === "picked" && ge(We, 1);
    });
  }
  var te = h(ue, 2);
  {
    var we = (ge) => {
      var xe = Iy();
      b(ge, xe);
    };
    X(te, (ge) => {
      e(w) && ge(we);
    });
  }
  var ie = h(te, 2);
  {
    var be = (ge) => {
      var xe = Dy(), Ae = f(xe);
      N(() => L(Ae, `That did not work: ${e(c) ?? ""}`)), b(ge, xe);
    };
    X(ie, (ge) => {
      e(c) && ge(be);
    });
  }
  var Xe = h(ie, 2);
  xt(Xe, 23, () => e(o), (ge) => ge.s, (ge, xe, Ae) => {
    var Be = Wy();
    let nt, lt;
    var kt = f(Be);
    {
      var le = (He) => {
        var Oe = jy(), ut = h(f(Oe), 2);
        {
          var mt = (St) => {
            var _t = fn("Hidden from Claude");
            b(St, _t);
          };
          X(ut, (St) => {
            e(s).list !== "rules" && St(mt);
          });
        }
        b(He, Oe);
      }, ce = (He) => {
        var Oe = By(), ut = Je(Oe), mt = h(ut, 2);
        {
          var St = (_t) => {
            var $ = Fy();
            b(_t, $);
          };
          X(mt, (_t) => {
            e(xe).hidden && e(s).list !== "rules" && _t(St);
          });
        }
        N((_t) => ve(ut, "src", _t), [() => fu(e(xe), { show: e(w) })]), b(He, Oe);
      }, Ce = (He) => {
        var Oe = Hy(), ut = f(Oe);
        N(() => L(ut, e(xe).name ?? "No preview")), b(He, Oe);
      };
      X(kt, (He) => {
        e(xe).hidden && !e(w) ? He(le) : e(xe).th ? He(ce, 1) : He(Ce, -1);
      });
    }
    var De = h(kt, 2);
    {
      var pt = (He) => {
        var Oe = qy(), ut = f(Oe);
        N((mt) => L(ut, mt), [() => hu(e(xe))]), b(He, Oe);
      }, yt = /* @__PURE__ */ W(() => hu(e(xe)));
      X(De, (He) => {
        e(yt) && He(pt);
      });
    }
    N(
      (He, Oe, ut) => {
        nt = Ge(Be, 1, "photo svelte-g686va", null, nt, He), ve(Be, "aria-pressed", Oe), ve(Be, "aria-label", `${e(xe).name ?? "Unnamed" ?? ""}${e(xe).hidden ? ", hidden from Claude" : ""}`), ve(Be, "title", e(xe).name), lt = Ut(Be, "", lt, ut);
      },
      [
        () => ({
          hidden: e(xe).hidden,
          selected: e(x).includes(e(xe).s)
        }),
        () => e(O) ? e(x).includes(e(xe).s) : e(xe).hidden,
        () => ({
          "--shape": Py(e(xe)),
          "background-image": e(xe).hidden && !e(w) && e(xe).th ? `url(${Pi(e(xe).th)})` : null
        })
      ]
    ), Z("click", Be, (He) => z(He, e(Ae))), Ot("pointerenter", Be, (He) => C(He, e(xe))), Ot("pointerleave", Be, I), Z("contextmenu", Be, (He) => {
      He.preventDefault(), I(), g(R, { x: He.clientX, y: He.clientY, s: e(xe).s });
    }), b(ge, Be);
  });
  var rt = h(Xe, 2);
  {
    var Ee = (ge) => {
      var xe = Yy();
      b(ge, xe);
    }, Me = (ge) => {
      var xe = Uy(), Ae = f(xe);
      N(() => L(Ae, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), b(ge, xe);
    };
    X(rt, (ge) => {
      e(u) ? ge(Ee) : !e(o).length && !e(c) && ge(Me, 1);
    });
  }
  var Ye = h(rt, 2);
  Un(Ye, (ge) => g(_, ge), () => e(_));
  var Ue = h(ee, 2);
  {
    var ct = (ge) => {
      var xe = Zn(), Ae = Je(xe);
      vo(Ae, () => e(R), (Be) => {
        {
          let nt = /* @__PURE__ */ W(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((lt) => () => F([lt]))(e(R).s)
            }
          ]);
          Ri(Be, {
            get x() {
              return e(R).x;
            },
            get y() {
              return e(R).y;
            },
            get items() {
              return e(nt);
            },
            onclose: () => g(R, null)
          });
        }
      }), b(ge, xe);
    };
    X(Ue, (ge) => {
      e(R) && ge(ct);
    });
  }
  var st = h(Ue, 2);
  {
    var At = (ge) => {
      var xe = Xy(), Ae = f(xe);
      {
        var Be = (lt) => {
          var kt = Ky(), le = f(kt);
          N(() => L(le, e(S))), b(lt, kt);
        }, nt = (lt) => {
          var kt = Gy(), le = Je(kt), ce = f(le), Ce = h(le, 2), De = f(Ce), pt = h(Ce, 2);
          N(
            (yt) => {
              L(ce, `${yt ?? ""} selected`), L(De, `Copy ${e(x).length === 1 ? "ID" : "IDs"}`);
            },
            [() => gt(e(x).length)]
          ), Z("click", Ce, () => F(e(x))), Z("click", pt, () => g(x, [])), b(lt, kt);
        };
        X(Ae, (lt) => {
          e(S) ? lt(Be) : lt(nt, -1);
        });
      }
      b(ge, xe);
    };
    X(st, (ge) => {
      (e(x).length || e(S)) && ge(At);
    });
  }
  var Ie = h(st, 2);
  {
    var $e = (ge) => {
      var xe = Vy();
      let Ae;
      N(() => {
        ve(xe, "src", e(m).src), Ae = Ut(xe, "", Ae, {
          left: `${e(m).x ?? ""}px`,
          top: `${e(m).y ?? ""}px`
        });
      }), b(ge, xe);
    };
    X(Ie, (ge) => {
      e(m) && ge($e);
    });
  }
  N(() => {
    ve(G, "aria-pressed", e(w)), L(Q, e(w) ? "Blur hidden photos" : "Show hidden photos"), L(pe, `${e(s).about ?? ""} `);
  }), Z("click", G, () => e(w) ? E() : g(w, !0)), b(n, K), Dt();
}
jt(["click", "contextmenu"]);
var Qy = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), $y = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), e2 = /* @__PURE__ */ M("<div></div> <!>", 1);
function ii(n, t) {
  It(t, !0);
  let a = se(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = se(t, "onpress", 3, () => {
  }), s = se(t, "word", 3, "marked"), o = se(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ J(
    null
    // `{s, x, y}`
  ), u = 0;
  function c(p, x) {
    if (p.pointerType !== "mouse") return;
    const S = p.currentTarget.getBoundingClientRect();
    clearTimeout(u), u = setTimeout(
      () => {
        const R = S.right + 340 < document.documentElement.clientWidth;
        g(
          i,
          {
            s: x.s,
            x: R ? S.right + 10 : S.left - 330,
            y: Math.max(10, Math.min(S.top - 60, window.innerHeight - 340))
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
  var _ = e2();
  Ot("scroll", pn, d);
  var v = Je(_);
  let m;
  xt(v, 23, () => t.faces, (p) => p.id, (p, x, S) => {
    var R = Qy();
    let O;
    var D = f(R);
    N(
      (T, z, F) => {
        ve(R, "aria-pressed", T), ve(R, "aria-label", `Face ${e(S) + 1}${z ?? ""}`), O = Ge(R, 1, "svelte-1v0n1ex", null, O, F), ve(D, "src", `/f/${e(x).id ?? ""}`);
      },
      [
        () => a().has(e(x).id),
        () => a().has(e(x).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(x).id) })
      ]
    ), Z("click", R, () => r()(e(x))), Ot("pointerenter", R, (T) => c(T, e(x))), Ot("pointerleave", R, d), b(p, R);
  });
  var k = h(v, 2);
  {
    var w = (p) => {
      var x = $y();
      let S;
      N(
        (R) => {
          ve(x, "src", R), S = Ut(x, "", S, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => Ms(e(i).s)]
      ), b(p, x);
    };
    X(k, (p) => {
      e(i) && p(w);
    });
  }
  N(() => m = Ge(v, 1, "faces svelte-1v0n1ex", null, m, { good: o() })), b(n, _), Dt();
}
jt(["click"]);
var t2 = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), n2 = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), a2 = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function vu(n, t) {
  It(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ J(Ft(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      g(s, null), g(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      g(s, (await Ht.faces({ grp: t.group.grp })).faces, !0);
    } catch (T) {
      t.onfail(T);
    }
  }
  function i(T) {
    T.preventDefault(), Qa(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(Ov(e(r), t.group, e(s) ?? [], e(o)));
  }
  var u = a2(), c = f(u);
  xt(c, 20, () => t.group.faces.slice(0, 8), (T) => T, (T, z) => {
    var F = t2();
    N(() => ve(F, "src", `/f/${z ?? ""}`)), b(T, F);
  });
  var d = h(c, 2), _ = f(d), v = h(_, 2), m = h(d, 2), k = f(m), w = f(k), p = h(k, 2), x = f(p), S = h(p, 2), R = f(S), O = h(m, 2);
  {
    var D = (T) => {
      var z = n2(), F = f(z), j = f(F), E = h(F, 2);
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
        () => e(o).size ? `${gt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), b(T, z);
    };
    X(O, (T) => {
      e(s) && T(D);
    });
  }
  N(
    (T, z) => {
      ve(_, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ve(_, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), v.disabled = T, L(w, `${z ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ve(p, "aria-expanded", e(s) !== null), L(x, e(s) ? "Hide them" : "See them all"), S.disabled = a(), L(R, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !Qa(e(r)),
      () => gt(t.group.photos)
    ]
  ), Ot("submit", d, i), hs(_, () => e(r), (T) => g(r, T)), Z("click", p, l), Z("click", S, () => t.onanswer({ action: "nobody", grp: t.group.grp })), b(n, u), Dt();
}
jt(["click"]);
var r2 = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), s2 = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), o2 = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), l2 = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), gu = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), i2 = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), pu = /* @__PURE__ */ M("<button> </button>"), c2 = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), u2 = /* @__PURE__ */ M('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), d2 = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), f2 = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function h2(n, t) {
  It(t, !0);
  let a = se(t, "busy", 3, !1), r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ J(Ft(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ J(Ft(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ J(""), u = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J(!1);
  zt(() => {
    t.version;
    const H = t.person.id;
    let ee = !0;
    return Ht.faces({ person: H }).then(
      (V) => {
        ee && (g(r, V.faces), g(s, V.wrong), g(o, uc(e(o), e(r)), !0), g(l, uc(e(l), e(s)), !0));
      },
      (V) => ee && t.onfail(V)
    ), () => ee = !1;
  });
  const d = /* @__PURE__ */ W(() => Lv(e(r) ?? [])), _ = (H) => g(o, Ql(e(o), H.id), !0);
  async function v(H) {
    await t.onanswer(H) && (g(o, /* @__PURE__ */ new Set(), !0), g(i, ""));
  }
  async function m(H) {
    H.preventDefault();
    const ee = Qa(e(u));
    if (!ee || ee === t.person.name) return g(c, !1);
    const V = t.people.find((oe) => oe.id !== t.person.id && oe.name.toLowerCase() === ee.toLowerCase());
    V && !confirm(`${V.name} is already here. Make ${t.person.name} and ${V.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: ee }) && g(c, !1);
  }
  function k() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const w = (H) => t.onanswer({ action: "yes", person: t.person.id, faces: H });
  var p = f2(), x = Je(p), S = f(x);
  {
    var R = (H) => {
      var ee = r2(), V = f(ee);
      ll(V, !0);
      var oe = h(V, 2), ne = h(oe, 2);
      N(() => oe.disabled = a()), Ot("submit", ee, m), hs(V, () => e(u), (fe) => g(u, fe)), Z("click", ne, () => g(c, !1)), b(H, ee);
    }, O = (H) => {
      var ee = s2(), V = Je(ee), oe = f(V), ne = h(V, 2), fe = f(ne), q = h(ne, 2), G = h(q, 2);
      N(
        (Q) => {
          L(oe, t.person.name), L(fe, `See ${Q ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), G.disabled = a();
        },
        [() => gt(t.person.photos)]
      ), Z("click", ne, () => location.assign(`/?person=${t.person.id}`)), Z("click", q, () => (g(u, t.person.name, !0), g(c, !0))), Z("click", G, k), b(H, ee);
    };
    X(S, (H) => {
      e(c) ? H(R) : H(O, -1);
    });
  }
  var D = h(x, 2);
  {
    var T = (H) => {
      var ee = o2();
      b(H, ee);
    }, z = (H) => {
      var ee = l2(), V = f(ee);
      N(() => L(V, `No faces are ${t.person.name ?? ""}’s any more.`)), b(H, ee);
    }, F = (H) => {
      var ee = i2(), V = Je(ee), oe = f(V);
      xt(oe, 17, () => e(d), (Q) => Q.level, (Q, Y) => {
        var pe = gu(), Se = f(pe), de = h(Se), ue = f(de);
        N(
          (_e) => {
            L(Se, `${e(Y).title ?? ""} `), L(ue, _e);
          },
          [() => gt(e(Y).faces.length)]
        ), Z("click", pe, () => document.getElementById(e(Y).level)?.scrollIntoView({ behavior: "smooth" })), b(Q, pe);
      });
      var ne = h(oe, 2);
      {
        var fe = (Q) => {
          var Y = gu(), pe = f(Y), Se = h(pe), de = f(Se);
          N(
            (ue) => {
              L(pe, `Not ${t.person.name ?? ""} `), L(de, ue);
            },
            [() => gt(e(s).length)]
          ), Z("click", Y, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), b(Q, Y);
        };
        X(ne, (Q) => {
          e(s).length && Q(fe);
        });
      }
      var q = h(V, 2), G = f(q);
      N(() => L(G, `Press the ones that are not ${t.person.name ?? ""}.`)), b(H, ee);
    };
    X(D, (H) => {
      e(r) === null ? H(T) : e(d).length ? H(F, -1) : H(z, 1);
    });
  }
  var j = h(D, 2);
  xt(j, 17, () => e(d), (H) => H.level, (H, ee) => {
    const V = /* @__PURE__ */ W(() => e(ee).faces.filter((de) => !e(o).has(de.id)).map((de) => de.id));
    var oe = c2(), ne = f(oe), fe = f(ne), q = f(fe), G = h(fe, 2);
    {
      var Q = (de) => {
        var ue = pu(), _e = f(ue);
        N(() => {
          ue.disabled = a() || !e(V).length, L(_e, e(V).length < e(ee).faces.length ? "The unmarked ones are right" : "These are all right");
        }), Z("click", ue, () => w(e(V))), b(de, ue);
      };
      X(G, (de) => {
        e(ee).level !== "said" && de(Q);
      });
    }
    var Y = h(ne, 2), pe = f(Y), Se = h(Y, 2);
    ii(Se, {
      get faces() {
        return e(ee).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: _
    }), N(() => {
      ve(oe, "id", e(ee).level), L(q, e(ee).title), L(pe, e(ee).about);
    }), b(H, oe);
  });
  var E = h(j, 2);
  {
    var C = (H) => {
      var ee = u2(), V = f(ee), oe = f(V), ne = f(oe), fe = h(oe, 2);
      {
        var q = (pe) => {
          var Se = pu(), de = f(Se);
          N(
            (ue) => {
              Se.disabled = a(), L(de, `${ue ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${gt(e(l).size)} are`
            ]
          ), Z("click", Se, () => w([...e(l)])), b(pe, Se);
        };
        X(fe, (pe) => {
          e(l).size && pe(q);
        });
      }
      var G = h(V, 2), Q = f(G), Y = h(G, 2);
      ii(Y, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (pe) => g(l, Ql(e(l), pe.id), !0)
      }), N(() => {
        L(ne, `Not ${t.person.name ?? ""}`), L(Q, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), b(H, ee);
    };
    X(E, (H) => {
      e(s).length && H(C);
    });
  }
  var I = h(E, 2);
  {
    var K = (H) => {
      var ee = d2(), V = f(ee), oe = f(V), ne = h(V, 2), fe = f(ne), q = h(ne, 2), G = h(q, 2), Q = h(G, 2);
      N(
        (Y, pe) => {
          L(oe, Y), ne.disabled = a(), L(fe, `Not ${t.person.name ?? ""}`), G.disabled = pe;
        },
        [
          () => gt(e(o).size),
          () => a() || !Qa(e(i))
        ]
      ), Ot("submit", ee, (Y) => {
        Y.preventDefault(), Qa(e(i)) && v({
          action: "name",
          name: Qa(e(i)),
          faces: [...e(o)]
        });
      }), Z("click", ne, () => v({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), hs(q, () => e(i), (Y) => g(i, Y)), Z("click", Q, () => g(o, /* @__PURE__ */ new Set(), !0)), b(H, ee);
    };
    X(I, (H) => {
      e(o).size && H(K);
    });
  }
  b(n, p), Dt();
}
jt(["click"]);
var v2 = /* @__PURE__ */ M("<option></option>"), g2 = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), p2 = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), m2 = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), _2 = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), b2 = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), w2 = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), y2 = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), x2 = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), k2 = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), S2 = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), M2 = /* @__PURE__ */ M('<div class="end svelte-1rro77u"><button> </button></div>'), E2 = /* @__PURE__ */ M('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), T2 = /* @__PURE__ */ M("<button>Show more</button>"), A2 = /* @__PURE__ */ M("<button> </button>"), R2 = /* @__PURE__ */ M('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), P2 = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function z2(n, t) {
  It(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(""), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(Ft(Number(new URLSearchParams(location.search).get("who")) || null)), u = /* @__PURE__ */ J(Ft(cc)), c = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(!1);
  const _ = /* @__PURE__ */ W(() => e(r)?.people.find((V) => V.id === e(i)) ?? null), v = /* @__PURE__ */ W(() => zv(e(r)?.groups ?? [])), m = /* @__PURE__ */ W(() => e(c) ? [...e(v).likely, ...e(v).others] : e(v).likely), k = (V) => g(s, V.message, !0);
  let w = 0;
  async function p() {
    clearTimeout(w);
    try {
      g(r, await Ht.people()), gi(l);
    } catch (V) {
      k(V);
    }
    e(r)?.matching && (w = setTimeout(p, 1200));
  }
  async function x(V) {
    if (e(o)) return !1;
    g(o, !0), g(s, "");
    try {
      const { person: oe } = await Ht.name(V);
      return await p(), V.action === "rename" && S(oe, !0), !0;
    } catch (oe) {
      return k(oe), !1;
    } finally {
      g(o, !1);
    }
  }
  function S(V, oe = !1) {
    const ne = V ? `/people?who=${V}` : "/people";
    oe ? history.replaceState(null, "", ne) : history.pushState(null, "", ne), g(i, V, !0), scrollTo(0, 0);
  }
  mn(() => (p(), () => clearTimeout(w))), zt(() => {
    document.title = e(_) ? `${e(_).name} · People` : "People";
  });
  var R = P2();
  Ot("popstate", pn, () => g(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var O = Je(R);
  Mo(O, { title: "People" });
  var D = h(O, 2);
  xt(D, 21, () => e(r)?.people ?? [], (V) => V.id, (V, oe) => {
    var ne = v2(), fe = {};
    N(() => {
      fe !== (fe = e(oe).name) && (ne.value = (ne.__value = e(oe).name) ?? "");
    }), b(V, ne);
  });
  var T = h(D, 2), z = f(T);
  {
    var F = (V) => {
      var oe = g2(), ne = f(oe);
      N(() => L(ne, `That did not work: ${e(s) ?? ""}`)), b(V, oe);
    };
    X(z, (V) => {
      e(s) && V(F);
    });
  }
  var j = h(z, 2);
  {
    var E = (V) => {
      var oe = p2();
      b(V, oe);
    };
    X(j, (V) => {
      e(r)?.failed && V(E);
    });
  }
  var C = h(j, 2);
  {
    var I = (V) => {
      var oe = Zn(), ne = Je(oe);
      {
        var fe = (q) => {
          var G = m2();
          b(q, G);
        };
        X(ne, (q) => {
          e(s) || q(fe);
        });
      }
      b(V, oe);
    }, K = (V) => {
      var oe = _2();
      b(V, oe);
    }, H = (V) => {
      var oe = b2(), ne = Je(oe), fe = h(ne, 2);
      vo(fe, () => e(_).id, (q) => {
        h2(q, {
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
          onanswer: x,
          onfail: k
        });
      }), Z("click", ne, () => S(null)), b(V, oe);
    }, ee = (V) => {
      var oe = R2(), ne = Je(oe);
      {
        var fe = (Ee) => {
          var Me = S2();
          xt(Me, 21, () => e(r).people, (Ye) => Ye.id, (Ye, Ue) => {
            var ct = k2(), st = f(ct);
            {
              var At = (lt) => {
                var kt = w2();
                N(() => ve(kt, "src", `/f/${e(Ue).face ?? ""}`)), b(lt, kt);
              }, Ie = (lt) => {
                var kt = y2();
                b(lt, kt);
              };
              X(st, (lt) => {
                e(Ue).face ? lt(At) : lt(Ie, -1);
              });
            }
            var $e = h(st, 2), ge = f($e), xe = h($e, 2), Ae = f(xe), Be = h(xe, 2);
            {
              var nt = (lt) => {
                var kt = x2(), le = f(kt);
                N((ce) => L(le, `${ce ?? ""} to check`), [() => gt(e(Ue).unsure)]), b(lt, kt);
              };
              X(Be, (lt) => {
                e(Ue).unsure && lt(nt);
              });
            }
            N(
              (lt) => {
                L(ge, e(Ue).name), L(Ae, `${lt ?? ""} ${e(Ue).photos === 1 ? "photo" : "photos"}`);
              },
              [() => gt(e(Ue).photos)]
            ), Z("click", ct, () => S(e(Ue).id)), b(Ye, ct);
          }), b(Ee, Me);
        };
        X(ne, (Ee) => {
          e(r).people.length && Ee(fe);
        });
      }
      var q = h(ne, 2);
      {
        var G = (Ee) => {
          var Me = E2(), Ye = h(f(Me), 4);
          xt(Ye, 17, () => e(v).pets.slice(0, e(d) ? void 0 : a), (st) => st.grp, (st, At) => {
            vu(st, {
              get group() {
                return e(At);
              },
              get busy() {
                return e(o);
              },
              onanswer: x,
              onfail: k
            });
          });
          var Ue = h(Ye, 2);
          {
            var ct = (st) => {
              var At = M2(), Ie = f(At), $e = f(Ie);
              N((ge) => L($e, `Show all ${ge ?? ""}`), [() => gt(e(v).pets.length)]), Z("click", Ie, () => g(d, !0)), b(st, At);
            };
            X(Ue, (st) => {
              e(v).pets.length > a && !e(d) && st(ct);
            });
          }
          b(Ee, Me);
        };
        X(q, (Ee) => {
          e(v).pets.length && Ee(G);
        });
      }
      var Q = h(q, 2), Y = f(Q), pe = f(Y), Se = h(Y, 2), de = f(Se);
      {
        var ue = (Ee) => {
          var Me = fn("Finding more photos of the people you named…");
          b(Ee, Me);
        }, _e = (Ee) => {
          var Me = fn();
          N((Ye) => L(Me, `${Ye ?? ""} ${e(v).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => gt(e(v).likely.length)]), b(Ee, Me);
        }, We = (Ee) => {
          var Me = fn("Everybody you seem to know has a name.");
          b(Ee, Me);
        };
        X(de, (Ee) => {
          e(r).matching ? Ee(ue) : e(v).likely.length ? Ee(_e, 1) : Ee(We, -1);
        });
      }
      var te = h(Se, 2);
      xt(te, 17, () => e(m).slice(0, e(u)), (Ee) => Ee.grp, (Ee, Me) => {
        vu(Ee, {
          get group() {
            return e(Me);
          },
          get busy() {
            return e(o);
          },
          onanswer: x,
          onfail: k
        });
      });
      var we = h(te, 2), ie = f(we);
      {
        var be = (Ee) => {
          var Me = T2();
          Z("click", Me, () => g(u, e(u) + cc)), b(Ee, Me);
        };
        X(ie, (Ee) => {
          e(m).length > e(u) && Ee(be);
        });
      }
      var Xe = h(ie, 2);
      {
        var rt = (Ee) => {
          var Me = A2(), Ye = f(Me);
          N((Ue) => L(Ye, `Include ${Ue ?? ""} who look like strangers`), [() => gt(e(v).others.length)]), Z("click", Me, () => g(c, !0)), b(Ee, Me);
        };
        X(Xe, (Ee) => {
          e(v).others.length && !e(c) && Ee(rt);
        });
      }
      N(() => L(pe, e(r).people.length ? "Who else is here" : "Who is here")), b(V, oe);
    };
    X(C, (V) => {
      e(r) === null ? V(I) : e(r).ready ? e(_) ? V(H, 2) : V(ee, -1) : V(K, 1);
    });
  }
  b(n, R), Dt();
}
jt(["click"]);
cv();
yi();
const O2 = { "/accounts": Vv, "/add": Pp, "/people": z2, "/out": Zy };
wh(O2[location.pathname] ?? Ty, { target: document.getElementById("app") });
