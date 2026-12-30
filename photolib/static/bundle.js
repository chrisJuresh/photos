var al = Array.isArray, tf = Array.prototype.indexOf, Ho = Array.prototype.includes, rl = Array.from, nf = Object.defineProperty, zr = Object.getOwnPropertyDescriptor, af = Object.getOwnPropertyDescriptors, pu = Object.prototype, rf = Array.prototype, di = Object.getPrototypeOf, qi = Object.isExtensible;
function Ss(n) {
  return typeof n == "function";
}
const $t = () => {
};
function sf(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function mu() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function fi(n, t, a = !1) {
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
const Yn = 2, Cs = 4, sl = 8, _u = 1 << 24, za = 16, Ca = 32, br = 64, jl = 128, Oa = 512, Ln = 1024, Nn = 2048, qa = 4096, la = 8192, xa = 16384, ps = 32768, Fl = 1 << 25, wr = 65536, qo = 1 << 17, of = 1 << 18, Hs = 1 << 19, lf = 1 << 20, Qa = 1 << 25, vs = 65536, Wo = 1 << 21, As = 1 << 22, Or = 1 << 23, Cr = Symbol("$state"), bu = Symbol("legacy props"), cf = Symbol(""), wu = Symbol("attributes"), Bl = Symbol("class"), Hl = Symbol("style"), ql = Symbol("text"), Lo = Symbol("form reset"), mo = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), uf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function yu(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function df() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function ff(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function vf(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function hf() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function gf(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function pf() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function mf(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function _f() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function bf() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function wf() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function yf() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const xf = 1, kf = 2, xu = 4, Sf = 8, Mf = 16, Ef = 1, Tf = 4, Af = 8, Rf = 16, Pf = 1, zf = 2, Of = 4, ku = 1, Cf = 2, Cn = Symbol("uninitialized"), Lf = "http://www.w3.org/1999/xhtml";
function Nf() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function If() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Df() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Su(n) {
  return n === this.v;
}
function jf(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function Mu(n) {
  return !jf(n, this.v);
}
const Ff = [];
function Wi(n, t = !1, a = !1) {
  return No(n, /* @__PURE__ */ new Map(), "", Ff, null, a);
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
    if (al(n)) {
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
    if (di(n) === pu) {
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
function Dt(n, t = !1, a) {
  Xn = {
    p: Xn,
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
    Xn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      Ku(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Xn = t.p, n ?? /** @type {T} */
  {};
}
function Eu() {
  return !0;
}
let ss = [];
function Tu() {
  var n = ss;
  ss = [], sf(n);
}
function Fa(n) {
  if (ss.length === 0 && !io) {
    var t = ss;
    queueMicrotask(() => {
      t === ss && Tu();
    });
  }
  ss.push(n);
}
function Bf() {
  for (; ss.length > 0; )
    Tu();
}
function Au(n) {
  var t = Gt;
  if (t === null)
    return Qt.f |= Or, n;
  if ((t.f & ps) === 0 && (t.f & Cs) === 0)
    throw n;
  Pr(n, t);
}
function Pr(n, t) {
  if (!(t !== null && (t.f & xa) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & jl) !== 0) {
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
const Hf = -7169;
function An(n, t) {
  n.f = n.f & Hf | t;
}
function vi(n) {
  (n.f & Oa) !== 0 || n.deps === null ? An(n, Ln) : An(n, qa);
}
function Ru(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Yn) === 0 || (t.f & vs) === 0 || (t.f ^= vs, Ru(
        /** @type {Derived} */
        t.deps
      ));
}
function Pu(n, t, a) {
  (n.f & Nn) !== 0 ? t.add(n) : (n.f & qa) !== 0 && a.add(n), Ru(n.deps), An(n, Ln);
}
let Mo = !1;
function qf(n) {
  var t = Mo;
  try {
    return Mo = !1, [n(), Mo];
  } finally {
    Mo = t;
  }
}
function ol(n, t) {
  if (t) {
    const a = document.body;
    n.autofocus = !0, Fa(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let Yi = !1;
function Wf() {
  Yi || (Yi = !0, document.addEventListener(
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
function Yf(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  wo(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function nr(n) {
  var t = Qt, a = Gt;
  La(null), tr(null);
  try {
    return n();
  } finally {
    La(t), tr(a);
  }
}
function zu(n, t, a, r = a) {
  n.addEventListener(t, () => nr(a));
  const s = (
    /** @type {any} */
    n[Lo]
  );
  s ? n[Lo] = () => {
    s(), r(!0);
  } : n[Lo] = () => r(!0), Wf();
}
function Ou(n) {
  let t = 0, a = hs(0), r;
  return () => {
    _i() && (e(a), yo(() => (t === 0 && (r = pn(() => n(() => co(a)))), t += 1, () => {
      Fa(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, co(a));
      });
    })));
  };
}
var Uf = wr | Hs;
function Kf(n, t, a, r) {
  new Gf(n, t, a, r);
}
class Gf {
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
  #_ = Ou(() => (this.#d = hs(this.#g), () => {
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
      l.b = this, l.f |= jl, r(o);
    }, this.parent = /** @type {Effect} */
    Gt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Ws(() => {
      this.#v();
    }, Uf);
  }
  #m() {
    try {
      this.#o = Ra(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#b(t);
    Fa(s), a && (this.#i = Ra(() => {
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
        Df();
        return;
      }
      a = !0, r && yf(), this.#i !== null && ds(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Pr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = Ra(() => t(this.#e)), Fa(() => {
      var a = this.#s = document.createDocumentFragment(), r = pr();
      a.append(r), this.#o = this.#h(() => Ra(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, ds(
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
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Ra(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        wi(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Ra(() => a(this.#e));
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
    Pu(t, this.#f, this.#p);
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
    var a = Gt, r = Qt, s = Xn;
    tr(this.#r), La(this.#r), Ls(this.#r.ctx);
    try {
      return Lr.ensure(), t();
    } catch (o) {
      return Au(o), null;
    } finally {
      tr(a), La(r), Ls(s);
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
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Fa(() => {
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
    Kt?.is_fork ? (this.#o && Kt.skip_effect(this.#o), this.#a && Kt.skip_effect(this.#a), this.#i && Kt.skip_effect(this.#i), Kt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (ma(this.#o), this.#o = null), this.#a && (ma(this.#a), this.#a = null), this.#i && (ma(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), a && (this.#i = this.#h(() => {
        try {
          return Ra(() => {
            var i = (
              /** @type {Effect} */
              Gt
            );
            i.b = this, i.f |= jl, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Pr(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    Fa(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Pr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Pr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function Xf(n, t, a, r) {
  const s = fo;
  var o = n.filter((m) => !m.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Gt
  ), u = Vf(), c = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((m) => m.promise)) : null;
  function d(m) {
    if ((i.f & xa) === 0) {
      u();
      try {
        r([...l, ...m]);
      } catch (k) {
        Pr(k, i);
      }
      Yo();
    }
  }
  var b = Cu();
  if (a.length === 0) {
    c.then(() => d([])).finally(b);
    return;
  }
  function h() {
    Promise.all(a.map((m) => /* @__PURE__ */ Jf(m))).then(d).catch((m) => Pr(m, i)).finally(b);
  }
  c ? c.then(() => {
    u(), h(), Yo();
  }) : h();
}
function Vf() {
  var n = (
    /** @type {Effect} */
    Gt
  ), t = Qt, a = Xn, r = (
    /** @type {Batch} */
    Kt
  );
  return function(o = !0) {
    tr(n), La(t), Ls(a), o && (n.f & xa) === 0 && (r?.activate(), r?.apply());
  };
}
function Yo(n = !0) {
  tr(null), La(null), Ls(null), n && Kt?.deactivate();
}
function Cu() {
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
function fo(n) {
  var t = Yn | Nn;
  return Gt !== null && (Gt.f |= Hs), {
    ctx: Xn,
    deps: null,
    effects: null,
    equals: Su,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Cn
    ),
    wv: 0,
    parent: Gt,
    ac: null
  };
}
const to = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function Jf(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Gt
  );
  r === null && df();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = hs(
    /** @type {V} */
    Cn
  ), l = !Qt, i = /* @__PURE__ */ new Set();
  return dv(() => {
    var u = (
      /** @type {Effect} */
      Gt
    ), c = mu();
    s = c.promise;
    try {
      Promise.resolve(n()).then(c.resolve, (m) => {
        m !== mo && c.reject(m);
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
        var b = Cu();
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
    const h = (m, k = void 0) => {
      b?.(), i.delete(c), k !== to && (d.activate(), k ? (o.f |= Or, Ns(o, k)) : ((o.f & Or) !== 0 && (o.f ^= Or), Ns(o, m)), d.deactivate());
    };
    c.promise.then(h, (m) => h(null, m || "unknown"));
  }), wo(() => {
    for (const u of i)
      u.reject(to);
  }), new Promise((u) => {
    function c(d) {
      function b() {
        d === s ? u(o) : c(s);
      }
      d.then(b, b);
    }
    c(s);
  });
}
// @__NO_SIDE_EFFECTS__
function B(n) {
  const t = /* @__PURE__ */ fo(n);
  return Zu(t), t;
}
// @__NO_SIDE_EFFECTS__
function _o(n) {
  const t = /* @__PURE__ */ fo(n);
  return t.equals = Mu, t;
}
function Zf(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      ma(
        /** @type {Effect} */
        t[a]
      );
  }
}
function hi(n) {
  var t, a = Gt, r = n.parent;
  if (!yr && r !== null && n.v !== Cn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (xa | la)) !== 0)
    return Nf(), n.v;
  tr(r);
  try {
    n.f &= ~vs, Zf(n), t = td(n);
  } finally {
    tr(a);
  }
  return t;
}
function Lu(n) {
  var t = hi(n);
  if (!n.equals(t) && (n.wv = $u(), (!Kt?.is_fork || n.deps === null) && (Kt !== null ? (Kt.capture(n, t, !0), Wl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    An(n, Ln);
    return;
  }
  yr || (Ba !== null ? (_i() || Kt?.is_fork) && Ba.set(n, t) : vi(n));
}
function Qf(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && nr(() => {
        t.ac.abort(mo), t.ac = null;
      }), t.fn !== null && (t.teardown = $t), vo(t, 0), bi(t));
}
function Nu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Is(t);
}
let gl = null, _s = null, Kt = null, Wl = null, Ba = null, Yl = null, io = !1, pl = !1, Ms = null, Io = null;
var Ui = 0;
let $f = 1;
class Lr {
  id = $f++;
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
        An(s, Nn), a(s);
      for (s of r.m)
        An(s, qa), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Ui++ > 1e3 && (this.#h(), tv());
    for (const u of this.#c)
      this.#u.delete(u), An(u, Nn), this.schedule(u);
    for (const u of this.#u)
      An(u, qa), this.schedule(u);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = Ms = [], r = [], s = Io = [];
    for (const u of t)
      try {
        this.#y(u, a, r);
      } catch (c) {
        throw ju(u), this.#_() || this.discard(), c;
      }
    if (Kt = null, s.length > 0) {
      var o = Lr.ensure();
      for (const u of s)
        o.schedule(u);
    }
    if (Ms = null, Io = null, this.#_()) {
      this.#v(r), this.#v(a);
      for (const [u, c] of this.#f)
        Du(u, c);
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
    this.#l.clear(), Wl = this, Ki(r), Ki(a), Wl = null, this.#i?.resolve();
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
    t.f ^= Ln;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Ca | br)) !== 0, i = l && (o & Ln) !== 0, u = i || (o & la) !== 0 || this.#f.has(s);
      if (!u && s.fn !== null) {
        l ? s.f ^= Ln : (o & Cs) !== 0 ? a.push(s) : xo(s) && ((o & za) !== 0 && this.#u.add(s), Is(s));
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
      if (s !== null && !((r.f & Yn) !== 0 && (r.f & (Nn | qa)) === 0))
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
            o & (As | za) && !this.async_deriveds.has(l) && (this.#u.delete(l), An(l, Nn), this.schedule(l));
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
      Pu(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== Cn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Or) === 0 && (this.current.set(t, [a, r]), Ba?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Kt = this;
  }
  deactivate() {
    Kt = null, Ba = null;
  }
  flush() {
    try {
      pl = !0, Kt = this, this.#m();
    } finally {
      Ui = 0, Yl = null, Ms = null, Io = null, pl = !1, Kt = null, Ba = null, us.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(to);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let b = gl; b !== null; b = b.#t) {
      var t = b.id < this.id, a = [];
      for (const [h, [m, k]] of this.current) {
        if (b.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            b.current.get(h)[0]
          );
          if (t && m !== r)
            b.current.set(h, [m, k]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, m] of this.async_deriveds) {
          const k = b.async_deriveds.get(h);
          k && m.promise.then(k.resolve).catch(k.reject);
        }
      var s = [...b.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        b.current.get(h)[1]
      );
      if (!(!b.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && b.discard();
        else if (a.length > 0) {
          if (t)
            for (const h of this.#p)
              b.unskip_effect(h, (m) => {
                (m.f & (za | As)) !== 0 ? b.schedule(m) : b.#v([m]);
              });
          b.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var u of a)
            Iu(u, o, l, i);
          i = /* @__PURE__ */ new Map();
          var c = [...b.current].filter(([h, m]) => {
            const k = this.current.get(h);
            return k ? k[0] !== m[0] || k[1] !== m[1] : !0;
          }).map(([h]) => h);
          if (c.length > 0)
            for (const h of this.#g)
              (h.f & (xa | la | qo)) === 0 && gi(h, c, i) && ((h.f & (As | za)) !== 0 ? (An(h, Nn), b.schedule(h)) : b.#c.add(h));
          if (b.#s.length > 0 && !b.#d) {
            b.apply();
            for (var d of b.#s)
              b.#y(d, [], []);
            b.#s = [];
          }
          b.deactivate();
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
    this.#d || (this.#d = !0, Fa(() => {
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
    return (this.#i ??= mu()).promise;
  }
  static ensure() {
    if (Kt === null) {
      const t = Kt = new Lr();
      !pl && !io && Fa(() => {
        t.#e || t.flush();
      });
    }
    return Kt;
  }
  apply() {
    {
      Ba = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Yl = t, t.b?.is_pending && (t.f & (Cs | sl | _u)) !== 0 && (t.f & ps) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Ms !== null && a === Gt && (Qt === null || (Qt.f & Yn) === 0))
        return;
      if ((r & (br | Ca)) !== 0) {
        if ((r & Ln) === 0)
          return;
        a.f ^= Ln;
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
function ev(n) {
  var t = io;
  io = !0;
  try {
    for (var a; ; ) {
      if (Bf(), Kt === null)
        return (
          /** @type {T} */
          a
        );
      Kt.flush();
    }
  } finally {
    io = t;
  }
}
function tv() {
  try {
    pf();
  } catch (n) {
    Pr(n, Yl);
  }
}
let dr = null;
function Ki(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (xa | la)) === 0 && xo(r) && (dr = /* @__PURE__ */ new Set(), Is(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && Xu(r), dr?.size > 0)) {
        us.clear();
        for (const s of dr) {
          if ((s.f & (xa | la)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            dr.has(l) && (dr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const u = o[i];
            (u.f & (xa | la)) === 0 && Is(u);
          }
        }
        dr.clear();
      }
    }
    dr = null;
  }
}
function Iu(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Yn) !== 0 ? Iu(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (As | za)) !== 0 && (o & Nn) === 0 && gi(s, t, r) && (An(s, Nn), pi(
        /** @type {Effect} */
        s
      ));
    }
}
function gi(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Ho.call(t, s))
        return !0;
      if ((s.f & Yn) !== 0 && gi(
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
function pi(n) {
  Kt.schedule(n);
}
function Du(n, t) {
  if (!((n.f & Ca) !== 0 && (n.f & Ln) !== 0)) {
    (n.f & Nn) !== 0 ? t.d.push(n) : (n.f & qa) !== 0 && t.m.push(n), An(n, Ln);
    for (var a = n.first; a !== null; )
      Du(a, t), a = a.next;
  }
}
function ju(n) {
  An(n, Ln);
  for (var t = n.first; t !== null; )
    ju(t), t = t.next;
}
let Uo = /* @__PURE__ */ new Set();
const us = /* @__PURE__ */ new Map();
let Fu = !1;
function hs(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: Su,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function X(n, t) {
  const a = hs(n);
  return Zu(a), a;
}
// @__NO_SIDE_EFFECTS__
function nv(n, t = !1, a = !0) {
  const r = hs(n);
  return t || (r.equals = Mu), r;
}
function p(n, t, a = !1) {
  Qt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ha || (Qt.f & qo) !== 0) && Eu() && (Qt.f & (Yn | za | As | qo)) !== 0 && (er === null || !er.has(n)) && wf();
  let r = a ? Yt(t) : t;
  return Ns(n, r, Io);
}
function Ns(n, t, a = null) {
  if (!n.equals(t)) {
    us.set(n, yr ? t : n.v);
    var r = Lr.ensure();
    if (r.capture(n, t), (n.f & Yn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & Nn) !== 0 && hi(s), Ba === null && vi(s);
    }
    n.wv = $u(), Bu(n, Nn, a), Gt !== null && (Gt.f & Ln) !== 0 && (Gt.f & (Ca | br)) === 0 && (Ta === null ? hv([n]) : Ta.push(n)), !r.is_fork && Uo.size > 0 && !Fu && av();
  }
  return t;
}
function av() {
  Fu = !1;
  for (const n of Uo) {
    (n.f & Ln) !== 0 && An(n, qa);
    let t;
    try {
      t = xo(n);
    } catch {
      t = !0;
    }
    t && Is(n);
  }
  Uo.clear();
}
function mi(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return p(n, a), r;
}
function co(n) {
  p(n, n.v + 1);
}
function Bu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, u = (i & Nn) === 0;
      if (u && An(l, t), (i & qo) !== 0)
        Uo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Yn) !== 0) {
        var c = (
          /** @type {Derived} */
          l
        );
        Ba?.delete(c), (i & vs) === 0 && (i & Oa && (Gt === null || (Gt.f & Wo) === 0) && (l.f |= vs), Bu(c, qa, a));
      } else if (u) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & za) !== 0 && dr !== null && dr.add(d), a !== null ? a.push(d) : pi(d);
      }
    }
}
function Yt(n) {
  if (typeof n != "object" || n === null || Cr in n)
    return n;
  const t = di(n);
  if (t !== pu && t !== rf)
    return n;
  var a = /* @__PURE__ */ new Map(), r = al(n), s = /* @__PURE__ */ X(0), o = fs, l = (i) => {
    if (fs === o)
      return i();
    var u = Qt, c = fs;
    La(null), Vi(o);
    var d = i();
    return La(u), Vi(c), d;
  };
  return r && a.set("length", /* @__PURE__ */ X(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, u, c) {
        (!("value" in c) || c.configurable === !1 || c.enumerable === !1 || c.writable === !1) && _f();
        var d = a.get(u);
        return d === void 0 ? l(() => {
          var b = /* @__PURE__ */ X(c.value);
          return a.set(u, b), b;
        }) : p(d, c.value, !0), !0;
      },
      deleteProperty(i, u) {
        var c = a.get(u);
        if (c === void 0) {
          if (u in i) {
            const d = l(() => /* @__PURE__ */ X(Cn));
            a.set(u, d), co(s);
          }
        } else
          p(c, Cn), co(s);
        return !0;
      },
      get(i, u, c) {
        if (u === Cr)
          return n;
        var d = a.get(u), b = u in i;
        if (d === void 0 && (!b || zr(i, u)?.writable) && (d = l(() => {
          var m = Yt(b ? i[u] : Cn), k = /* @__PURE__ */ X(m);
          return k;
        }), a.set(u, d)), d !== void 0) {
          var h = e(d);
          return h === Cn ? void 0 : h;
        }
        return Reflect.get(i, u, c);
      },
      getOwnPropertyDescriptor(i, u) {
        var c = Reflect.getOwnPropertyDescriptor(i, u);
        if (c && "value" in c) {
          var d = a.get(u);
          d && (c.value = e(d));
        } else if (c === void 0) {
          var b = a.get(u), h = b?.v;
          if (b !== void 0 && h !== Cn)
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
        if (u === Cr)
          return !0;
        var c = a.get(u), d = c !== void 0 && c.v !== Cn || Reflect.has(i, u);
        if (c !== void 0 || Gt !== null && (!d || zr(i, u)?.writable)) {
          c === void 0 && (c = l(() => {
            var h = d ? Yt(i[u]) : Cn, m = /* @__PURE__ */ X(h);
            return m;
          }), a.set(u, c));
          var b = e(c);
          if (b === Cn)
            return !1;
        }
        return d;
      },
      set(i, u, c, d) {
        var b = a.get(u), h = u in i;
        if (r && u === "length")
          for (var m = c; m < /** @type {Source<number>} */
          b.v; m += 1) {
            var k = a.get(m + "");
            k !== void 0 ? p(k, Cn) : m in i && (k = l(() => /* @__PURE__ */ X(Cn)), a.set(m + "", k));
          }
        if (b === void 0)
          (!h || zr(i, u)?.writable) && (b = l(() => /* @__PURE__ */ X(void 0)), p(b, Yt(c)), a.set(u, b));
        else {
          h = b.v !== Cn;
          var _ = l(() => Yt(c));
          p(b, _);
        }
        var g = Reflect.getOwnPropertyDescriptor(i, u);
        if (g?.set && g.set.call(d, c), !h) {
          if (r && typeof u == "string") {
            var x = (
              /** @type {Source<number>} */
              a.get("length")
            ), M = Number(u);
            Number.isInteger(M) && M >= x.v && p(x, M + 1);
          }
          co(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var u = Reflect.ownKeys(i).filter((b) => {
          var h = a.get(b);
          return h === void 0 || h.v !== Cn;
        });
        for (var [c, d] of a)
          d.v !== Cn && !(c in i) && u.push(c);
        return u;
      },
      setPrototypeOf() {
        bf();
      }
    }
  );
}
function Gi(n) {
  try {
    if (n !== null && typeof n == "object" && Cr in n)
      return n[Cr];
  } catch {
  }
  return n;
}
function rv(n, t) {
  return Object.is(Gi(n), Gi(t));
}
var mn, Hu, qu, Wu, Yu;
function sv() {
  if (mn === void 0) {
    mn = window, Hu = document, qu = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    Wu = zr(t, "firstChild").get, Yu = zr(t, "nextSibling").get, qi(n) && (n[Bl] = void 0, n[wu] = null, n[Hl] = void 0, n.__e = void 0), qi(a) && (a[ql] = void 0);
  }
}
function pr(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function fr(n) {
  return (
    /** @type {TemplateNode | null} */
    Wu.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function bo(n) {
  return (
    /** @type {TemplateNode | null} */
    Yu.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ fr(n);
}
function Xe(n, t = !1) {
  {
    var a = /* @__PURE__ */ fr(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ bo(a) : a;
  }
}
function v(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ bo(r);
  return r;
}
function ov(n) {
  n.textContent = "";
}
function Uu() {
  return !1;
}
function lv(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function iv(n) {
  Gt === null && (Qt === null && gf(), hf()), yr && vf();
}
function cv(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function xr(n, t) {
  var a = Gt;
  a !== null && (a.f & la) !== 0 && (n |= la);
  var r = {
    ctx: Xn,
    deps: null,
    nodes: null,
    f: n | Nn | Oa,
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
  if ((n & Cs) !== 0)
    Ms !== null ? Ms.push(r) : Lr.ensure().schedule(r);
  else if (t !== null) {
    try {
      Is(r);
    } catch (l) {
      throw ma(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Hs) === 0 && (s = s.first, (n & za) !== 0 && (n & wr) !== 0 && s !== null && (s.f |= wr));
  }
  if (s !== null && (s.parent = a, a !== null && cv(s, a), Qt !== null && (Qt.f & Yn) !== 0 && (n & br) === 0)) {
    var o = (
      /** @type {Derived} */
      Qt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function _i() {
  return Qt !== null && !Ha;
}
function wo(n) {
  const t = xr(sl, null);
  return An(t, Ln), t.teardown = n, t;
}
function zt(n) {
  iv();
  var t = (
    /** @type {Effect} */
    Gt.f
  ), a = !Qt && (t & Ca) !== 0 && Xn !== null && !Xn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Xn
    );
    (r.e ??= []).push(n);
  } else
    return Ku(n);
}
function Ku(n) {
  return xr(Cs | lf, n);
}
function uv(n) {
  Lr.ensure();
  const t = xr(br | Hs, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? ds(t, () => {
      ma(t), r(void 0);
    }) : (ma(t), r(void 0));
  });
}
function qs(n) {
  return xr(Cs, n);
}
function dv(n) {
  return xr(As | Hs, n);
}
function yo(n, t = 0) {
  return xr(sl | t, n);
}
function N(n, t = [], a = [], r = []) {
  Xf(r, t, a, (s) => {
    xr(sl, () => {
      n(...s.map(e));
    });
  });
}
function Ws(n, t = 0) {
  var a = xr(za | t, n);
  return a;
}
function Ra(n) {
  return xr(Ca | Hs, n);
}
function Gu(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = yr, r = Qt;
    Xi(!0), La(null);
    try {
      t.call(null);
    } finally {
      Xi(a), La(r);
    }
  }
}
function bi(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && nr(() => {
      s.abort(mo);
    });
    var r = a.next;
    (a.f & br) !== 0 ? a.parent = null : ma(a, t), a = r;
  }
}
function fv(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & Ca) === 0 && ma(t), t = a;
  }
}
function ma(n, t = !0) {
  var a = !1;
  (t || (n.f & of) !== 0) && n.nodes !== null && n.nodes.end !== null && (vv(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Fl, bi(n, t && !a), vo(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  Gu(n), n.f ^= Fl, n.f |= xa;
  var s = n.parent;
  s !== null && s.first !== null && Xu(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function vv(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ bo(n);
    n.remove(), n = a;
  }
}
function Xu(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function ds(n, t, a = !0) {
  var r = [];
  Vu(n, r, !0);
  var s = () => {
    a && ma(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function Vu(n, t, a) {
  if ((n.f & la) === 0) {
    n.f ^= la;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & br) === 0) {
        var l = (s.f & wr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Ca) !== 0 && (n.f & za) !== 0;
        Vu(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function Ko(n) {
  Ju(n, !0);
}
function Ju(n, t) {
  if ((n.f & la) !== 0) {
    n.f ^= la, (n.f & Ln) === 0 && (An(n, Nn), Lr.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & wr) !== 0 || (a.f & Ca) !== 0;
      Ju(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function wi(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ bo(a);
      t.append(a), a = s;
    }
}
let Do = !1, yr = !1;
function Xi(n) {
  yr = n;
}
let Qt = null, Ha = !1;
function La(n) {
  Qt = n;
}
let Gt = null;
function tr(n) {
  Gt = n;
}
let er = null;
function Zu(n) {
  Qt !== null && (er ??= /* @__PURE__ */ new Set()).add(n);
}
let ga = null, ya = 0, Ta = null;
function hv(n) {
  Ta = n;
}
let Qu = 1, os = 0, fs = os;
function Vi(n) {
  fs = n;
}
function $u() {
  return ++Qu;
}
function xo(n) {
  var t = n.f;
  if ((t & Nn) !== 0)
    return !0;
  if (t & Yn && (n.f &= ~vs), (t & qa) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (xo(
        /** @type {Derived} */
        o
      ) && Lu(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & Oa) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Ba === null && An(n, Ln);
  }
  return !1;
}
function ed(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(er !== null && er.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Yn) !== 0 ? ed(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? An(o, Nn) : (o.f & Ln) !== 0 && An(o, qa), pi(
        /** @type {Effect} */
        o
      ));
    }
}
function td(n) {
  var t = ga, a = ya, r = Ta, s = Qt, o = er, l = Xn, i = Ha, u = fs, c = n.f;
  ga = /** @type {null | Value[]} */
  null, ya = 0, Ta = null, Qt = (c & (Ca | br)) === 0 ? n : null, er = null, Ls(n.ctx), Ha = !1, fs = ++os, n.ac !== null && (nr(() => {
    n.ac.abort(mo);
  }), n.ac = null);
  try {
    n.f |= Wo;
    var d = (
      /** @type {Function} */
      n.fn
    ), b = d();
    n.f |= ps;
    var h = n.deps, m = Kt?.is_fork;
    if (ga !== null) {
      var k;
      if (m || vo(n, ya), h !== null && ya > 0)
        for (h.length = ya + ga.length, k = 0; k < ga.length; k++)
          h[ya + k] = ga[k];
      else
        n.deps = h = ga;
      if (_i() && (n.f & Oa) !== 0)
        for (k = ya; k < h.length; k++)
          (h[k].reactions ??= []).push(n);
    } else !m && h !== null && ya < h.length && (vo(n, ya), h.length = ya);
    if (Eu() && Ta !== null && !Ha && h !== null && (n.f & (Yn | qa | Nn)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Ta.length; k++)
        ed(
          Ta[k],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (os++, s.deps !== null)
        for (let _ = 0; _ < a; _ += 1)
          s.deps[_].rv = os;
      if (t !== null)
        for (const _ of t)
          _.rv = os;
      Ta !== null && (r === null ? r = Ta : r.push(.../** @type {Source[]} */
      Ta));
    }
    return (n.f & Or) !== 0 && (n.f ^= Or), b;
  } catch (_) {
    return Au(_);
  } finally {
    n.f ^= Wo, ga = t, ya = a, Ta = r, Qt = s, er = o, Ls(l), Ha = i, fs = u;
  }
}
function gv(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = tf.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Yn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ga === null || !Ho.call(ga, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Oa) !== 0 && (o.f ^= Oa, o.f &= ~vs), o.v !== Cn && vi(o), o.ac !== null && nr(() => {
      o.ac.abort(mo), o.ac = null, An(o, Nn);
    }), Qf(o), vo(o, 0);
  }
}
function vo(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      gv(n, a[r]);
}
function Is(n) {
  var t = n.f;
  if ((t & xa) === 0) {
    An(n, Ln);
    var a = Gt, r = Do;
    Gt = n, Do = (t & (Ca | br)) === 0;
    try {
      (t & (za | _u)) !== 0 ? fv(n) : bi(n), Gu(n);
      var s = td(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = Qu;
      var o;
    } finally {
      Do = r, Gt = a;
    }
  }
}
async function Nr() {
  await Promise.resolve(), ev();
}
function e(n) {
  var t = n.f, a = (t & Yn) !== 0;
  if (Qt !== null && !Ha) {
    var r = Gt !== null && (Gt.f & xa) !== 0;
    if (!r && (er === null || !er.has(n))) {
      var s = Qt.deps;
      if ((Qt.f & Wo) !== 0)
        n.rv < os && (n.rv = os, ga === null && s !== null && s[ya] === n ? ya++ : ga === null ? ga = [n] : ga.push(n));
      else {
        Qt.deps ??= [], Ho.call(Qt.deps, n) || Qt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Qt] : Ho.call(o, Qt) || o.push(Qt);
      }
    }
  }
  if (yr && us.has(n))
    return us.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (yr) {
      var i = l.v;
      return ((l.f & Ln) === 0 && l.reactions !== null || ad(l)) && (i = hi(l)), us.set(l, i), i;
    }
    var u = (l.f & Oa) === 0 && !Ha && Qt !== null && (Do || (Qt.f & Oa) !== 0), c = (l.f & ps) === 0;
    xo(l) && (u && (l.f |= Oa), Lu(l)), u && !c && (Nu(l), nd(l));
  }
  if (Ba?.has(n))
    return Ba.get(n);
  if ((n.f & Or) !== 0)
    throw n.v;
  return n.v;
}
function nd(n) {
  if (n.f |= Oa, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Yn) !== 0 && (t.f & Oa) === 0 && (Nu(
        /** @type {Derived} */
        t
      ), nd(
        /** @type {Derived} */
        t
      ));
}
function ad(n) {
  if (n.v === Cn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (us.has(t) || (t.f & Yn) !== 0 && ad(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function pn(n) {
  var t = Ha;
  try {
    return Ha = !0, n();
  } finally {
    Ha = t;
  }
}
const pv = ["touchstart", "touchmove"];
function mv(n) {
  return pv.includes(n);
}
const no = Symbol("events"), rd = /* @__PURE__ */ new Set(), Ul = /* @__PURE__ */ new Set();
function sd(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Kl.call(t, o), !o.cancelBubble)
      return nr(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Fa(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function _v(n, t, a, r = {}) {
  var s = sd(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Ot(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = sd(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && wo(() => {
    t.removeEventListener(n, l, o);
  });
}
function G(n, t, a) {
  (t[no] ??= {})[n] = a;
}
function qt(n) {
  for (var t = 0; t < n.length; t++)
    rd.add(n[t]);
  for (var a of Ul)
    a(n);
}
let Ji = null;
function Kl(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  Ji = n;
  var l = 0, i = Ji === n && n[no];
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
    nf(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Qt, b = Gt;
    La(null), tr(null);
    try {
      for (var h, m = []; o !== null && o !== t; ) {
        try {
          var k = o[no]?.[r];
          k != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && k.call(o, n);
        } catch (_) {
          h ? m.push(_) : h = _;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let _ of m)
          queueMicrotask(() => {
            throw _;
          });
        throw h;
      }
    } finally {
      n[no] = t, delete n.currentTarget, La(d), tr(b);
    }
  }
}
const bv = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function wv(n) {
  return (
    /** @type {string} */
    bv?.createHTML(n) ?? n
  );
}
function od(n) {
  var t = lv("template");
  return t.innerHTML = wv(n.replaceAll("<!>", "<!---->")), t.content;
}
function Ds(n, t) {
  var a = (
    /** @type {Effect} */
    Gt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function S(n, t) {
  var a = (t & ku) !== 0, r = (t & Cf) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = od(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ fr(s)));
    var l = (
      /** @type {TemplateNode} */
      r || qu ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ fr(l)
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
function yv(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & ku) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        od(o)
      ), u = (
        /** @type {Element} */
        /* @__PURE__ */ fr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ fr(u); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ fr(u)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ fr(u);
    }
    var c = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ fr(c)
      ), b = (
        /** @type {TemplateNode} */
        c.lastChild
      );
      Ds(d, b);
    } else
      Ds(c, c);
    return c;
  };
}
// @__NO_SIDE_EFFECTS__
function Vn(n, t) {
  return /* @__PURE__ */ yv(n, t, "svg");
}
function fn(n = "") {
  {
    var t = pr(n + "");
    return Ds(t, t), t;
  }
}
function $n() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = pr();
  return n.append(t, a), Ds(t, a), n;
}
function w(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let Gl = !0;
function L(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[ql] ??= n.nodeValue) && (n[ql] = a, n.nodeValue = `${a}`);
}
function xv(n, t) {
  return kv(n, t);
}
const Eo = /* @__PURE__ */ new Map();
function kv(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  sv();
  var u = void 0, c = uv(() => {
    var d = a ?? t.appendChild(pr());
    Kf(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (m) => {
        Dt({});
        var k = (
          /** @type {ComponentContext} */
          Xn
        );
        o && (k.c = o), s && (r.$$events = s), Gl = l, u = n(m, r) || {}, Gl = !0, jt();
      },
      i
    );
    var b = /* @__PURE__ */ new Set(), h = (m) => {
      for (var k = 0; k < m.length; k++) {
        var _ = m[k];
        if (!b.has(_)) {
          b.add(_);
          var g = mv(_);
          for (const A of [t, document]) {
            var x = Eo.get(A);
            x === void 0 && (x = /* @__PURE__ */ new Map(), Eo.set(A, x));
            var M = x.get(_);
            M === void 0 ? (A.addEventListener(_, Kl, { passive: g }), x.set(_, 1)) : x.set(_, M + 1);
          }
        }
      }
    };
    return h(rl(rd)), Ul.add(h), () => {
      for (var m of b)
        for (const g of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            Eo.get(g)
          ), _ = (
            /** @type {number} */
            k.get(m)
          );
          --_ == 0 ? (g.removeEventListener(m, Kl), k.delete(m), k.size === 0 && Eo.delete(g)) : k.set(m, _);
        }
      Ul.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return Sv.set(u, c), u;
}
let Sv = /* @__PURE__ */ new WeakMap();
class ll {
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
        i && (ma(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var c = document.createDocumentFragment();
            wi(l, c), c.append(pr()), this.#t.set(o, { effect: l, fragment: c });
          } else
            ma(l);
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
      a.includes(r) || (ma(s.effect), this.#t.delete(r));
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
    ), s = Uu();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = pr();
        o.append(l), this.#t.set(t, {
          effect: Ra(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Ra(() => a(this.anchor))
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
function U(n, t, a = !1) {
  var r = new ll(n), s = a ? wr : 0;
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
const Mv = Symbol("NaN");
function ho(n, t, a) {
  var r = new ll(n);
  Ws(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Mv), r.ensure(s, a);
  });
}
function ja(n, t) {
  return t;
}
function Ev(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let b = t[i];
    ds(
      b,
      () => {
        if (o) {
          if (o.pending.delete(b), o.done.add(b), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            Xl(n, rl(o.done)), h.delete(o), h.size === 0 && (n.outrogroups = null);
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
      ov(d), d.append(c), n.items.clear();
    }
    Xl(n, t, !u);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Xl(n, t, a = !0) {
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
      o.f |= Qa;
      const l = document.createDocumentFragment();
      wi(o, l);
    } else
      ma(t[s], a);
  }
}
var Zi;
function St(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), u = (t & xu) !== 0;
  if (u) {
    var c = (
      /** @type {Element} */
      n
    );
    l = c.appendChild(pr());
  }
  var d = null, b = /* @__PURE__ */ _o(() => {
    var A = a();
    return (
      /** @type {V[]} */
      al(A) ? A : A == null ? [] : rl(A)
    );
  }), h, m = /* @__PURE__ */ new Map(), k = !0;
  function _(A) {
    (M.effect.f & xa) === 0 && (M.pending.delete(A), M.fallback = d, Tv(M, h, l, t, r), d !== null && (h.length === 0 ? (d.f & Qa) === 0 ? Ko(d) : (d.f ^= Qa, ao(d, null, l)) : ds(d, () => {
      d = null;
    })));
  }
  function g(A) {
    M.pending.delete(A);
  }
  var x = Ws(() => {
    h = /** @type {V[]} */
    e(b);
    for (var A = h.length, O = /* @__PURE__ */ new Set(), D = (
      /** @type {Batch} */
      Kt
    ), R = Uu(), T = 0; T < A; T += 1) {
      var C = h[T], I = r(C, T), E = k ? null : i.get(I);
      E ? (E.v && Ns(E.v, C), E.i && Ns(E.i, T), R && D.unskip_effect(E.e)) : (E = Av(
        i,
        k ? l : Zi ??= pr(),
        C,
        I,
        T,
        s,
        t,
        a
      ), k || (E.e.f |= Qa), i.set(I, E)), O.add(I);
    }
    if (A === 0 && o && !d && (k ? d = Ra(() => o(l)) : (d = Ra(() => o(Zi ??= pr())), d.f |= Qa)), A > O.size && ff(), !k)
      if (m.set(D, O), R) {
        for (const [F, K] of i)
          O.has(F) || D.skip_effect(K.e);
        D.oncommit(_), D.ondiscard(g);
      } else
        _(D);
    e(b);
  }), M = { effect: x, items: i, pending: m, outrogroups: null, fallback: d };
  k = !1;
}
function Qs(n) {
  for (; n !== null && (n.f & Ca) === 0; )
    n = n.next;
  return n;
}
function Tv(n, t, a, r, s) {
  var o = (r & Sf) !== 0, l = t.length, i = n.items, u = Qs(n.effect.first), c, d = null, b, h = [], m = [], k, _, g, x;
  if (o)
    for (x = 0; x < l; x += 1)
      k = t[x], _ = s(k, x), g = /** @type {EachItem} */
      i.get(_).e, (g.f & Qa) === 0 && (g.nodes?.a?.measure(), (b ??= /* @__PURE__ */ new Set()).add(g));
  for (x = 0; x < l; x += 1) {
    if (k = t[x], _ = s(k, x), g = /** @type {EachItem} */
    i.get(_).e, n.outrogroups !== null)
      for (const E of n.outrogroups)
        E.pending.delete(g), E.done.delete(g);
    if ((g.f & la) !== 0 && (Ko(g), o && (g.nodes?.a?.unfix(), (b ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & Qa) !== 0)
      if (g.f ^= Qa, g === u)
        ao(g, null, a);
      else {
        var M = d ? d.next : u;
        g === n.effect.last && (n.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), Tr(n, d, g), Tr(n, g, M), ao(g, M, a), d = g, h = [], m = [], u = Qs(d.next);
        continue;
      }
    if (g !== u) {
      if (c !== void 0 && c.has(g)) {
        if (h.length < m.length) {
          var A = m[0], O;
          d = A.prev;
          var D = h[0], R = h[h.length - 1];
          for (O = 0; O < h.length; O += 1)
            ao(h[O], A, a);
          for (O = 0; O < m.length; O += 1)
            c.delete(m[O]);
          Tr(n, D.prev, R.next), Tr(n, d, D), Tr(n, R, A), u = A, d = R, x -= 1, h = [], m = [];
        } else
          c.delete(g), ao(g, u, a), Tr(n, g.prev, g.next), Tr(n, g, d === null ? n.effect.first : d.next), Tr(n, d, g), d = g;
        continue;
      }
      for (h = [], m = []; u !== null && u !== g; )
        (c ??= /* @__PURE__ */ new Set()).add(u), m.push(u), u = Qs(u.next);
      if (u === null)
        continue;
    }
    (g.f & Qa) === 0 && h.push(g), d = g, u = Qs(g.next);
  }
  if (n.outrogroups !== null) {
    for (const E of n.outrogroups)
      E.pending.size === 0 && (Xl(n, rl(E.done)), n.outrogroups?.delete(E));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (u !== null || c !== void 0) {
    var T = [];
    if (c !== void 0)
      for (g of c)
        (g.f & la) === 0 && T.push(g);
    for (; u !== null; )
      (u.f & la) === 0 && u !== n.fallback && T.push(u), u = Qs(u.next);
    var C = T.length;
    if (C > 0) {
      var I = (r & xu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (x = 0; x < C; x += 1)
          T[x].nodes?.a?.measure();
        for (x = 0; x < C; x += 1)
          T[x].nodes?.a?.fix();
      }
      Ev(n, T, I);
    }
  }
  o && Fa(() => {
    if (b !== void 0)
      for (g of b)
        g.nodes?.a?.apply();
  });
}
function Av(n, t, a, r, s, o, l, i) {
  var u = (l & xf) !== 0 ? (l & Mf) === 0 ? /* @__PURE__ */ nv(a, !1, !1) : hs(a) : null, c = (l & kf) !== 0 ? hs(s) : null;
  return {
    v: u,
    i: c,
    e: Ra(() => (o(t, u ?? a, c ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function ao(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & Qa) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ bo(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Tr(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function ko(n, t, ...a) {
  var r = new ll(n);
  Ws(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, wr);
}
function Rv(n, t, a) {
  var r = new ll(n);
  Ws(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, wr);
}
const Pv = () => performance.now(), vr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Pv(),
  tasks: /* @__PURE__ */ new Set()
};
function ld() {
  const n = vr.now();
  vr.tasks.forEach((t) => {
    t.c(n) || (vr.tasks.delete(t), t.f());
  }), vr.tasks.size !== 0 && vr.tick(ld);
}
function zv(n) {
  let t;
  return vr.tasks.size === 0 && vr.tick(ld), {
    promise: new Promise((a) => {
      vr.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      vr.tasks.delete(t);
    }
  };
}
function To(n, t) {
  nr(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function Ov(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function Qi(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = Ov(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Cv = (n) => n;
function Lv(n, t, a) {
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
        var { position: c, width: d, height: b } = getComputedStyle(n);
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
          }, h.position = "absolute", h.width = d, h.height = b;
          var m = n.getBoundingClientRect();
          if (o.left !== m.left || o.top !== m.top) {
            var k = `translate(${o.left - m.left}px, ${o.top - m.top}px)`;
            h.transform = h.transform ? `${h.transform} ${k}` : k;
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
function ka(n, t, a, r) {
  var s = (n & Pf) !== 0, o = (n & zf) !== 0, l = s && o, i = (n & Of) !== 0, u = l ? "both" : s ? "in" : "out", c, d = t.inert, b = t.style.overflow, h, m;
  function k() {
    return nr(() => c ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: u
    }));
  }
  var _ = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        m?.abort(), m?.reset?.();
        return;
      }
      o || h?.abort(), h = Go(
        t,
        k(),
        m,
        1,
        () => {
          To(t, "introstart");
        },
        () => {
          To(t, "introend"), h?.abort(), h = c = void 0, t.style.overflow = b;
        }
      );
    },
    out(A) {
      if (!o) {
        A?.(), c = void 0;
        return;
      }
      t.inert = !0, m = Go(
        t,
        k(),
        h,
        0,
        () => {
          To(t, "outrostart");
        },
        () => {
          To(t, "outroend"), A?.();
        }
      );
    },
    stop: () => {
      h?.abort(), m?.abort();
    }
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Gt
  );
  if ((g.nodes.t ??= []).push(_), s && Gl) {
    var x = i;
    if (!x) {
      for (var M = (
        /** @type {Effect | null} */
        g.parent
      ); M && (M.f & wr) !== 0; )
        for (; (M = M.parent) && (M.f & za) === 0; )
          ;
      x = !M || (M.f & ps) !== 0;
    }
    x && qs(() => {
      pn(() => _.in());
    });
  }
}
function Go(n, t, a, r, s, o) {
  var l = r === 1;
  if (Ss(t)) {
    var i, u = !1;
    return Fa(() => {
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
      abort: $t,
      deactivate: $t,
      reset: $t,
      t: () => r
    };
  const { delay: c = 0, css: d, tick: b, easing: h = Cv } = t;
  var m = [];
  if (l && a === void 0 && (b && b(0, 1), d)) {
    var k = Qi(d(0, 1));
    m.push(k, k);
  }
  var _ = () => 1 - r, g = n.animate(m, { duration: c, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var x = a?.t() ?? 1 - r;
    a?.abort();
    var M = r - x, A = (
      /** @type {number} */
      t.duration * Math.abs(M)
    ), O = [];
    if (A > 0) {
      var D = !1;
      if (d)
        for (var R = Math.ceil(A / 16.666666666666668), T = 0; T <= R; T += 1) {
          var C = x + M * h(T / R), I = Qi(d(C, 1 - C));
          O.push(I), D ||= I.overflow === "hidden";
        }
      D && (n.style.overflow = "hidden"), _ = () => {
        var E = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return x + M * h(E / A);
      }, b && zv(() => {
        if (g.playState !== "running") return !1;
        var E = _();
        return b(E, 1 - E), !0;
      });
    }
    g = n.animate(O, { duration: A, fill: "forwards" }), g.onfinish = () => {
      _ = () => r, b?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = $t);
    },
    deactivate: () => {
      o = $t;
    },
    reset: () => {
      r === 0 && b?.(1, 0);
    },
    t: () => _()
  };
}
function Rn(n, t, a) {
  qs(() => {
    var r = pn(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function id(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = id(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function Nv() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = id(n)) && (r && (r += " "), r += t);
  return r;
}
function il(n) {
  return typeof n == "object" ? Nv(n) : n ?? "";
}
const $i = [...` 	
\r\f \v\uFEFF`];
function Iv(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || $i.includes(r[l - 1])) && (i === r.length || $i.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function ec(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function Dv(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += ec(r)), s && (a += ec(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ue(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Bl]
  );
  if (l !== a || l === void 0) {
    var i = Iv(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Bl] = a;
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
    n[Hl]
  );
  if (s !== t) {
    var o = Dv(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Hl] = t;
  } else r && (Array.isArray(r) ? (ml(n, a?.[0], r[0]), ml(n, a?.[1], r[1], "important")) : ml(n, a, r));
  return r;
}
function ro(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!al(t))
      return If();
    for (var r of n.options)
      r.selected = t.includes(tc(r));
    return;
  }
  for (r of n.options) {
    var s = tc(r);
    if (rv(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function Ao(n) {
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
  }), wo(() => {
    t.disconnect();
  });
}
function tc(n) {
  return "__value" in n ? n.__value : n.value;
}
const jv = Symbol("is custom element"), Fv = Symbol("is html"), Bv = uf ? "progress" : "PROGRESS";
function hr(n, t) {
  var a = yi(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== Bv) || (n.value = t ?? "");
}
function Hv(n, t) {
  var a = yi(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ge(n, t, a, r) {
  var s = yi(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[cf] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && qv(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function yi(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[wu] ??= {
      [jv]: n.nodeName.includes("-"),
      [Fv]: n.namespaceURI === Lf
    }
  );
}
var nc = /* @__PURE__ */ new Map();
function qv(n) {
  var t = n.getAttribute("is") || n.nodeName, a = nc.get(t);
  if (a) return a;
  nc.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = af(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = di(s);
  }
  return a;
}
function gs(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  zu(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = _l(n) ? bl(o) : o, a(o), Kt !== null && r.add(Kt), await Nr(), o !== (o = t())) {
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
  pn(t) == null && n.value && (a(_l(n) ? bl(n.value) : n.value), Kt !== null && r.add(Kt)), yo(() => {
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
function Wv(n, t, a = t) {
  zu(n, "change", (r) => {
    var s = r ? n.defaultChecked : n.checked;
    a(s);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  pn(t) == null && a(n.checked), yo(() => {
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
class xi {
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
          xi.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var Yv = /* @__PURE__ */ new xi({
  box: "border-box"
});
function Ir(n, t, a) {
  var r = Yv.observe(n, () => a(n[t]));
  qs(() => (pn(() => a(n[t])), r));
}
function wl(n, t) {
  return n === t || n?.[Cr] === t;
}
function Un(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Xn.r
  ), o = (
    /** @type {Effect} */
    Gt
  );
  return qs(() => {
    var l, i;
    return yo(() => {
      l = i, i = [], pn(() => {
        wl(a(...i), n) || (t(n, ...i), l && wl(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let u = o;
      for (; u !== s && u.parent !== null && u.parent.f & Fl; )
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
function Uv(n, t, a = t) {
  var r = n === "x", s = () => nr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, u = !0;
  yo(() => {
    var c = t();
    u ? u = !1 : !o && c != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, c), l = setTimeout(i, 100));
  }), qs(s), wo(() => {
    removeEventListener("scroll", s);
  });
}
function cd(n, t) {
  Yf(window, ["resize"], () => nr(() => t(window[n])));
}
const Kv = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ss(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      Ss(s) && (s = s());
      const o = zr(s, t);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ss(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = zr(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Cr || t === bu) return !1;
    for (let a of n.props)
      if (Ss(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (Ss(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function Gv(...n) {
  return new Proxy({ props: n }, Kv);
}
function re(n, t, a, r) {
  var s = !0, o = (a & Af) !== 0, l = (a & Rf) !== 0, i = (
    /** @type {V} */
    r
  ), u = !0, c = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (c ??= /* @__PURE__ */ fo(
    /** @type {() => V} */
    r
  ), e(c)) : (u && (u = !1, i = l ? pn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let b;
  if (o) {
    var h = Cr in n || bu in n;
    b = zr(n, t)?.set ?? (h && t in n ? (O) => n[t] = O : void 0);
  }
  var m, k = !1;
  o ? [m, k] = qf(() => (
    /** @type {V} */
    n[t]
  )) : m = /** @type {V} */
  n[t], m === void 0 && r !== void 0 && (m = d(), b && (mf(), b(m)));
  var _;
  if (_ = () => {
    var O = (
      /** @type {V} */
      n[t]
    );
    return O === void 0 ? d() : (u = !0, O);
  }, (a & Tf) === 0)
    return _;
  if (b) {
    var g = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(O, D) {
        return arguments.length > 0 ? ((!D || g || k) && b(D ? _() : O), O) : _();
      })
    );
  }
  var x = !1, M = ((a & Ef) !== 0 ? fo : _o)(() => (x = !1, _()));
  o && e(M);
  var A = (
    /** @type {Effect} */
    Gt
  );
  return (
    /** @type {() => V} */
    (function(O, D) {
      if (arguments.length > 0) {
        const R = D ? e(M) : o ? Yt(O) : O;
        return p(M, R), x = !0, i !== void 0 && (i = R), O;
      }
      return yr && x || (A.f & xa) !== 0 ? M.v : e(M);
    })
  );
}
function _n(n) {
  Xn === null && yu(), zt(() => {
    const t = pn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function Xv(n) {
  Xn === null && yu(), _n(() => () => pn(n));
}
const Vv = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(Vv);
const Vl = "http://www.w3.org/2000/svg", ts = {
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
}, gr = {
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
}, Jv = [
  { dark: "tint", light: "tintLight", base: ts },
  { dark: "sheet", light: "sheetLight", base: gr },
  { dark: "control", light: "controlLight", base: gr },
  { dark: "ink", light: "inkLight", base: gr },
  { dark: "tally", light: "tallyLight", base: gr },
  { dark: "tallyInk", light: "tallyInkLight", base: gr }
], Jl = /* @__PURE__ */ new Set();
let Pa = { ...gr };
function Zv() {
  return Pa;
}
function yl(n) {
  Pa = eh(n), ki();
  for (const t of Jl) t(Pa);
  return Pa;
}
function Qv(n) {
  return Jl.add(n), () => Jl.delete(n);
}
function so(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function $v(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: qn(so(n.r, t.r), 0, 255),
    g: qn(so(n.g, t.g), 0, 255),
    b: qn(so(n.b, t.b), 0, 255),
    a: qn(so(n.a, t.a), 0, 1)
  };
}
function eh(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(gr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = $v(t[r], s) : a[r] = so(t[r], s);
  return a;
}
function Ea({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Tn(r, 3)})`;
}
function Tn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function ac(n, t) {
  const a = 0.4 + qn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - qn(t, 0, 100) / 100) };
}
function rc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? qn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return qn(o ** (0.1 + qn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const th = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function nh(n, t, a) {
  const r = qn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, u = o - l, c = 8, d = [];
  for (let m = 0; m <= c; m++) {
    const k = m / c * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const b = [], h = (m, k, _, g) => {
    let x = Math.atan2(m, -k);
    x < 0 && (x += Math.PI * 2);
    let M = Math.atan2(g, _);
    M < 0 && (M += Math.PI * 2);
    const A = Tn(rc(M, a), 3);
    b.push(`rgba(255, 255, 255, ${A}) ${Tn(x / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [m, k, _] of th)
    for (let g = 0; g <= c; g++) {
      const [x, M] = d[_ ? c - g : g];
      h(m * (i + x), k * (u + M), m * x ** (r - 1), -k * M ** (r - 1));
    }
  return b.push(`rgba(255, 255, 255, ${Tn(rc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${b.join(", ")})`;
}
function ki() {
  const n = Pa, t = document.documentElement.style, a = ac(n.refFresnelRange, n.refFresnelHardness), r = ac(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${Tn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${Tn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Ea(n.tint)), t.setProperty("--glass-tint-light", Ea(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Ea(n.sheet)), t.setProperty("--glass-tint-sheet-light", Ea(n.sheetLight)), t.setProperty("--glass-ctl-dark", Ea(n.control)), t.setProperty("--glass-ctl-light", Ea(n.controlLight)), t.setProperty("--glass-text-dark", Ea(n.ink)), t.setProperty("--glass-text-light", Ea(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Ea(n.tally)), t.setProperty("--glass-tint-tally-light", Ea(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Ea(n.tallyInk)), t.setProperty("--glass-text-tally-light", Ea(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${Tn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Tn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${Tn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${Tn(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Tn(n.shadowX)}px ${Tn(-n.shadowY)}px ${Tn(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Tn(qn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Tn(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Tn(Math.log2(qn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Tn(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${Tn(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Tn(qn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Tn(r.width)}px`), t.setProperty("--glass-glare-blur", `${Tn(r.blur)}px`);
}
function qn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function ah(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, u = Math.max(l, 0), c = Math.max(i, 0), d = o === 2 ? Math.hypot(u, c) : (u ** o + c ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const rh = 0.75;
function sh(n, t, a) {
  const r = n / 2, s = t / 2, o = qn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), u = Math.max(1.0001, a.refFactor), c = (h, m) => ah(h - r, m - s, r, s, l, o), d = 256, b = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const m = 1 - h / d, k = Math.asin(qn(m * m, 0, 1)), _ = Math.asin(qn(Math.sin(k) / u, 0, 1));
    b[h] = Math.tan(k - _) * i;
  }
  return (h, m) => {
    const k = Math.max(-c(h, m), rh);
    if (k >= i) return null;
    const _ = b[Math.round(k / i * d)];
    if (_ === 0) return null;
    const g = 0.75, x = c(h + g, m) - c(h - g, m), M = c(h, m + g) - c(h, m - g), A = Math.hypot(x, M);
    if (A === 0) return null;
    const O = -_ / A;
    return { dx: x * O, dy: M * O };
  };
}
function oh(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), u = i.createImageData(s, o), c = u.data, d = s * o, b = new Float32Array(d), h = new Float32Array(d);
  let m = 0;
  for (let _ = 0; _ < o; _++)
    for (let g = 0; g < s; g++) {
      const x = r((g + 0.5) / a, (_ + 0.5) / a);
      if (!x) continue;
      const M = _ * s + g;
      b[M] = x.dx, h[M] = x.dy;
      const A = Math.hypot(x.dx, x.dy);
      A > m && (m = A);
    }
  const k = m > 0 ? 127 / m : 0;
  for (let _ = 0; _ < d; _++) {
    const g = _ * 4;
    c[g] = 128 + qn(Math.round(b[_] * k), -127, 127), c[g + 1] = 128 + qn(Math.round(h[_] * k), -127, 127), c[g + 2] = 128, c[g + 3] = 255;
  }
  return i.putImageData(u, 0, 0), { url: l.toDataURL(), scale: m * 2 };
}
const xl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function kl(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Tn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const lh = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let bs = null, ih = 0;
function ch() {
  if (bs) return bs;
  const n = document.createElementNS(Vl, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), bs = document.createElementNS(Vl, "defs"), n.appendChild(bs), document.body.appendChild(n), bs.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${lh}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, bs;
}
function Pn(n) {
  const t = `glass-refract-${++ih}`, a = document.createElementNS(Vl, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), ch().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const u = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let c = null, d = "";
  const b = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", Pa.blurEdge ? "" : d), n.style.setProperty("--glass-post", Pa.blurEdge ? d : "");
  }
  function m() {
    const D = getComputedStyle(n), R = D.borderTopLeftRadius, T = Number.parseFloat(D.getPropertyValue("--glass-roundness"));
    return {
      ...Pa,
      shapeRadius: R.endsWith("px") ? Number.parseFloat(R) : Pa.shapeRadius,
      shapeRoundness: T ? 2 ** T : Pa.shapeRoundness
    };
  }
  function k() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", nh(r, s, m()));
  }
  function _() {
    if (r < 2 || s < 2) return;
    const D = m(), R = oh(r, s, o, sh(r, s, D)), T = D.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${R.url}" result="map"/>` + kl(R.scale * (1 + T), xl[0], "r") + kl(R.scale, xl[1], "g") + kl(R.scale * (1 - T), xl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const C = getComputedStyle(n).backdropFilter.includes("url(");
    C || (d = "", h()), n.classList.toggle("bends", C), c = u.map((I) => Pa[I]).join(" ");
  }
  function g() {
    b || i || (i = requestAnimationFrame(() => {
      i = 0, _();
    }));
  }
  const x = new ResizeObserver(([D]) => {
    const R = D.borderBoxSize?.[0], T = R ? { w: Math.round(R.inlineSize), h: Math.round(R.blockSize) } : { w: Math.round(D.contentRect.width), h: Math.round(D.contentRect.height) };
    T.w === r && T.h === s || (r = T.w, s = T.h, k(), g());
  });
  x.observe(n);
  let M = null;
  function A() {
    M?.removeEventListener("change", A), o = devicePixelRatio, M = matchMedia(`(resolution: ${o}dppx)`), M.addEventListener("change", A), g();
  }
  A();
  const O = Qv(() => {
    k(), u.map((D) => Pa[D]).join(" ") !== c ? g() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), O(), x.disconnect(), M.removeEventListener("change", A), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
const ud = "photos.theme", dd = "dark", uh = { dark: "#000000", light: "#ffffff" };
function fd(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", uh[n]), n;
}
function Si() {
  return document.documentElement.dataset.theme === "light" ? "light" : dd;
}
function dh() {
  const n = localStorage.getItem(ud);
  return fd(n === "dark" || n === "light" ? n : dd);
}
function Mi(n) {
  return localStorage.setItem(ud, n), fd(n);
}
var fh = /* @__PURE__ */ Vn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), vh = /* @__PURE__ */ Vn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), hh = /* @__PURE__ */ S('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function Zl(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ X(Yt(Si()));
  const r = /* @__PURE__ */ B(() => e(a) === "dark" ? "White background" : "Black background");
  var s = hh(), o = f(s), l = f(o);
  {
    var i = (c) => {
      var d = fh();
      w(c, d);
    }, u = (c) => {
      var d = vh();
      w(c, d);
    };
    U(l, (c) => {
      e(a) === "dark" ? c(i) : c(u, -1);
    });
  }
  N(() => {
    ge(s, "title", e(r)), ge(s, "aria-label", e(r));
  }), G("click", s, () => p(a, Mi(e(a) === "dark" ? "light" : "dark"), !0)), w(n, s), jt();
}
qt(["click"]);
var gh = /* @__PURE__ */ S('<h1 class="svelte-1i8pk67"> </h1>'), ph = /* @__PURE__ */ S('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function So(n, t) {
  Dt(t, !0);
  let a = re(t, "title", 3, "Add photos"), r = re(t, "children", 3, void 0), s = re(t, "wide", 3, !1), o = re(t, "height", 15, 0);
  var l = ph();
  let i;
  var u = f(l), c = f(u), d = f(c), b = v(c, 2), h = f(b);
  {
    var m = (x) => {
      var M = $n(), A = Xe(M);
      ko(A, r), w(x, M);
    }, k = (x) => {
      var M = gh(), A = f(M);
      N(() => L(A, a())), w(x, M);
    };
    U(h, (x) => {
      r() ? x(m) : x(k, -1);
    });
  }
  var _ = v(b, 2), g = f(_);
  Zl(g, {}), Rn(u, (x) => Pn?.(x)), qs(() => Ir(u, "clientHeight", o)), N(() => i = Ue(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), G("click", d, () => location.assign("/")), w(n, l), jt();
}
qt(["click"]);
const mh = (n) => `lists-${n}`, _h = "X-Keep", bh = "X-Stay", cl = 1 / 0, ul = (n) => n === cl ? "full" : String(n), vd = (n) => n === "full" ? cl : Number(n), wh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function yh(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function xh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function kh({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: cl, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Sh(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const Rs = [768, 1536], hd = 0.9, gn = globalThis.document?.documentElement.dataset.hosted !== void 0, ls = globalThis.document?.documentElement.dataset.hosted === "out", Ei = /* @__PURE__ */ new Set();
function Mh(n = []) {
  for (const t of n) Ei.add(t);
}
const Ti = (n, t) => `/${n}/${t}.webp${Ei.has(t) ? "?hidden" : ""}`, Es = (n, t = gn) => t ? `/p/384/${n}` : Ti("t", n), sc = (n, t = gn) => t ? `/p/160/${n}` : Ti("t", n), ns = (n) => Rs.find((t) => n * hd <= t) ?? Rs[Rs.length - 1], Xo = (n, t = 1 / 0, a = gn) => a ? `/p/${ns(t)}/${n}` : Ti(ns(t) === Rs[0] ? "m" : "d", n), gd = Rs[Rs.length - 1], Eh = (n) => n * hd > gd, Th = (n, t = gn) => t ? `/p/full/${n}` : `/x/${n}.avif${Ei.has(n) ? "?hidden" : ""}`;
function Ah(n) {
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
const Ql = (n, t = {}) => n + Ah(t);
async function oa(n, t = {}) {
  const a = await fetch(Ql(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Mh(r.hidden), r;
}
async function va(n, t) {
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
function oc(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Ut = {
  // --- reads
  photos: (n) => oa("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => oa("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => oa("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => oa("/api/triage/counts", { ...oc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => oa("/api/triage/files"),
  screen: (n, t = {}) => oa("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => oa("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => oa("/api/triage/page", { ...oc(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => oa("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => va("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => va("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => va("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => va("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => oa("/api/people"),
  faces: (n) => oa("/api/people/faces", n),
  name: (n) => va("/api/people", n),
  // The grid's, on both sites: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => va("/api/people/in", { photos: n }),
  notIn: (n, t) => va("/api/people/photos", { action: "not", person: n, photos: t }),
  undoNotIn: (n) => va("/api/people/photos", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => oa("/api/out", n),
  hide: (n, t) => va("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => va("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => va("/api/take-out", { photos: n, out: t }),
  // The hosted site's: who else may see some of it, how many photographs some people are in, and a change.
  accounts: () => oa("/api/accounts"),
  accountPhotos: (n) => oa("/api/accounts/count", { person: n }),
  account: (n) => va("/api/accounts", n),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (n) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: n ? { [bh]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw t.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => va("/api/reveal", { id: n }),
  revealOrigin: (n) => va("/api/reveal", { origin: n }),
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
  rebuildStatus: () => oa("/api/triage/rebuild")
};
function Rh() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function pd(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const lc = ["B", "KB", "MB", "GB", "TB"];
function ea(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < lc.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${lc[a]}`;
}
function ft(n) {
  return (Number(n) || 0).toLocaleString();
}
const Ph = "bdfghjkmnprstvwz", zh = "aeiou", ic = 5;
function cc(n = (t) => crypto.getRandomValues(new Uint32Array(t))) {
  const t = (r) => Ph[r % 16] + zh[Math.floor(r / 16) % 5], a = Array.from(n(ic * 2), t);
  return Array.from({ length: ic }, (r, s) => a[2 * s] + a[2 * s + 1]).join("-");
}
function Oh(n, t) {
  const a = t.filter((r) => n.includes(r.id)).map((r) => r.name);
  return a.length < 2 ? a[0] ?? "" : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;
}
const Ch = (n, t) => `${n}
Password: ${t}`;
function uc({ message: n }, t) {
  return / 409 \(password\)/.test(n) ? "That password is already used here. Choose another one." : / 409 \(full\)/.test(n) ? "There is no room for more accounts. Remove one first." : / 400 \(password\)/.test(n) ? `A password has at least ${t} characters, and not the same few over and over.` : / 400 \(name\)/.test(n) ? "Give the account a name of up to 60 characters." : / 400 \(people\)/.test(n) ? "Somebody you chose is no longer named. Load the page again." : / 400 \(id\)/.test(n) ? "That account is no longer there. Load the page again." : / 503 /.test(n) ? "The site is busy. Try again in a moment." : `That did not work: ${n}`;
}
const dc = 40;
function Lh(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const $a = (n) => n.trim().split(/\s+/).join(" ");
function Nh(n, t, a, r) {
  return r.size ? { action: "name", name: $a(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: $a(n), grp: t.grp };
}
const Ih = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function Dh(n) {
  return Ih.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function fc(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function $l(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var jh = /* @__PURE__ */ S('<button type="button"> <span class="svelte-1wjmhws"> </span></button>'), Fh = /* @__PURE__ */ S(' <a target="_blank" rel="noopener" class="svelte-1wjmhws">Look through them</a>', 1), Bh = /* @__PURE__ */ S('<p class="failed svelte-1wjmhws" role="alert"> </p>'), Hh = /* @__PURE__ */ S('<form autocomplete="off" class="svelte-1wjmhws"><label class="field svelte-1wjmhws"><span class="svelte-1wjmhws">Name</span> <input placeholder="Who it is for" maxlength="60" autocomplete="off" class="svelte-1wjmhws"/></label> <fieldset class="svelte-1wjmhws"><legend class="svelte-1wjmhws">Photos of</legend> <div class="people svelte-1wjmhws"></div> <label class="check svelte-1wjmhws"><input type="checkbox" class="svelte-1wjmhws"/> <span> <small class="svelte-1wjmhws">Some of these can be photos of somebody else.</small></span></label> <p aria-live="polite" class="svelte-1wjmhws"><!></p></fieldset> <label class="field svelte-1wjmhws"><span class="svelte-1wjmhws"> </span> <span class="with svelte-1wjmhws"><input class="mono svelte-1wjmhws" name="account-password" maxlength="1024" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="long"/> <button type="button" class="svelte-1wjmhws">Suggest</button></span></label> <p id="long"> </p> <!> <div class="row svelte-1wjmhws"><button class="go svelte-1wjmhws"> </button> <button type="button" class="svelte-1wjmhws">Cancel</button></div></form>');
function vc(n, t) {
  Dt(t, !0);
  let a = re(t, "account", 3, null), r = re(t, "busy", 3, !1), s = re(t, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ X(Yt(o?.name ?? "")), i = /* @__PURE__ */ X(Yt(o?.people.filter((Q) => t.people.some((be) => be.id === Q)) ?? [])), u = /* @__PURE__ */ X(Yt(o?.unsure ?? !1)), c = /* @__PURE__ */ X(Yt(o ? "" : cc())), d = /* @__PURE__ */ X(
    null
    // how many photographs that is: `{sure, all}`
  );
  const b = /* @__PURE__ */ B(() => e(i).join(",")), h = /* @__PURE__ */ B(() => e(c) !== "" && e(c).length < t.shortest), m = /* @__PURE__ */ B(() => $a(e(l)) && e(i).length && !e(h) && (o || e(c))), k = (Q) => `${ft(Q)} ${Q === 1 ? "photo" : "photos"}`;
  zt(() => {
    const Q = e(b);
    if (p(d, null), !Q) return;
    let be = !0;
    return Ut.accountPhotos(Q).then(
      (ie) => be && p(d, ie),
      () => {
      }
      // the number is only not shown
    ), () => be = !1;
  });
  const _ = (Q) => p(
    i,
    e(i).includes(Q) ? e(i).filter((be) => be !== Q) : [...e(i), Q],
    !0
  );
  function g(Q) {
    Q.preventDefault(), !(!e(m) || r()) && t.onsave({
      ...o && { id: o.id },
      name: $a(e(l)),
      people: e(i),
      unsure: e(u),
      ...e(c) && { password: e(c) }
    });
  }
  var x = Hh(), M = f(x), A = v(f(M), 2);
  ol(A, !o);
  var O = v(M, 2), D = v(f(O), 2);
  St(D, 21, () => t.people, (Q) => Q.id, (Q, be) => {
    const ie = /* @__PURE__ */ B(() => e(i).includes(e(be).id));
    var me = jh();
    let Ve;
    var $e = f(me), Ke = v($e), Ce = f(Ke);
    N(
      (Qe) => {
        ge(me, "aria-pressed", e(ie)), Ve = Ue(me, 1, "svelte-1wjmhws", null, Ve, { on: e(ie) }), L($e, e(be).name), L(Ce, Qe);
      },
      [
        () => ft(e(u) ? e(be).all : e(be).sure)
      ]
    ), G("click", me, () => _(e(be).id)), w(Q, me);
  });
  var R = v(D, 2), T = f(R), C = v(T, 2), I = f(C), E = v(R, 2), F = f(E);
  {
    var K = (Q) => {
      var be = fn("Choose one or more people. A photo is shown if any of them is in it.");
      w(Q, be);
    }, V = (Q) => {
      var be = Fh(), ie = Xe(be), me = v(ie);
      N(
        (Ve) => {
          L(ie, `They will see ${Ve ?? ""}. `), ge(me, "href", `/?person=${e(b) ?? ""}`);
        },
        [
          () => k(e(u) ? e(d).all : e(d).sure)
        ]
      ), w(Q, be);
    }, W = (Q) => {
      var be = fn(" ");
      w(Q, be);
    };
    U(F, (Q) => {
      e(i).length ? e(d) ? Q(V, 1) : Q(W, -1) : Q(K);
    });
  }
  var oe = v(O, 2), ce = f(oe), $ = f(ce), ee = v(ce, 2), ue = f(ee), q = v(ue, 2), Y = v(oe, 2);
  let ne;
  var Z = f(Y), fe = v(Y, 2);
  {
    var Se = (Q) => {
      var be = Bh(), ie = f(be);
      N(() => L(ie, s())), w(Q, be);
    };
    U(fe, (Q) => {
      s() && Q(Se);
    });
  }
  var ve = v(fe, 2), he = f(ve), ye = f(he), We = v(he, 2);
  N(
    (Q) => {
      L(I, `Include matches that are less sure${Q ?? ""} `), L($, o ? "New password" : "Password"), ge(ue, "placeholder", o ? "Unchanged" : ""), ne = Ue(Y, 1, "svelte-1wjmhws", null, ne, { failed: e(h) }), L(Z, `At least ${t.shortest ?? ""} characters${o && e(c) ? ". It signs them out everywhere, until they use the new one" : ""}.`), he.disabled = !e(m) || r(), L(ye, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${ft(e(d).all - e(d).sure)} more` : ""
    ]
  ), Ot("submit", x, g), gs(A, () => e(l), (Q) => p(l, Q)), Wv(T, () => e(u), (Q) => p(u, Q)), gs(ue, () => e(c), (Q) => p(c, Q)), G("click", q, () => p(c, cc(), !0)), G("click", We, function(...Q) {
    t.oncancel?.apply(this, Q);
  }), w(n, x), jt();
}
qt(["click"]);
var qh = /* @__PURE__ */ S('<p class="failed svelte-9lrgvc" role="alert"> </p>'), Wh = /* @__PURE__ */ S('<section class="made svelte-9lrgvc" role="status"><h2 class="svelte-9lrgvc"> </h2> <p class="svelte-9lrgvc">Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p> <dl class="svelte-9lrgvc"><dt class="svelte-9lrgvc">Address</dt> <dd class="svelte-9lrgvc"> </dd> <dt class="svelte-9lrgvc">Password</dt> <dd class="mono svelte-9lrgvc"> </dd></dl> <div class="row svelte-9lrgvc"><button class="go svelte-9lrgvc"> </button> <button>Done</button></div> <p class="quiet svelte-9lrgvc">To try it yourself, use a private window. Signing in as them here removes the photos kept on this device.</p></section>'), Yh = /* @__PURE__ */ S('<p class="svelte-9lrgvc">Loading…</p>'), Uh = /* @__PURE__ */ S('<h1 class="svelte-9lrgvc">Nobody has a name yet</h1> <p class="svelte-9lrgvc">Name the people in your photos on your computer, under People. They are here after the next backup.</p>', 1), Kh = /* @__PURE__ */ S("<button>New account</button>"), Gh = /* @__PURE__ */ S('<div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc"> </strong> <span class="svelte-9lrgvc"> </span></div> <button>Change</button> <button>Remove</button></div>'), Xh = /* @__PURE__ */ S('<li class="svelte-9lrgvc"><!></li>'), Vh = /* @__PURE__ */ S('<li class="none svelte-9lrgvc">Only you, so far.</li>'), Jh = /* @__PURE__ */ S('<header class="svelte-9lrgvc"><h1 class="svelte-9lrgvc">Who can see your photos</h1> <!></header> <p class="svelte-9lrgvc">Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p> <!> <ul class="svelte-9lrgvc"></ul>', 1), Zh = /* @__PURE__ */ S('<!> <main class="svelte-9lrgvc"><!> <!> <!></main>', 1);
function Qh(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ X(null), r = /* @__PURE__ */ X(""), s = /* @__PURE__ */ X(!1), o = /* @__PURE__ */ X(
    null
    // an account's id, or "new"
  ), l = /* @__PURE__ */ X(
    null
    // `{name, password}`, just now: it is not to be had again
  ), i = /* @__PURE__ */ X(!1);
  const u = (E) => `${ft(E)} ${E === 1 ? "photo" : "photos"}`, c = location.origin;
  _n(async () => {
    try {
      p(a, await Ut.accounts());
    } catch (E) {
      p(r, uc(E, 0), !0);
    }
  });
  async function d(E) {
    if (e(s)) return !1;
    p(s, !0), p(r, "");
    try {
      return p(a, await Ut.account(E)), !0;
    } catch (F) {
      return p(r, uc(F, e(a).shortest), !0), !1;
    } finally {
      p(s, !1);
    }
  }
  async function b(E) {
    await d({ action: "save", ...E }) && (p(o, null), p(i, !1), p(l, E.password ? { name: E.name, password: E.password } : null), scrollTo(0, 0));
  }
  function h(E) {
    p(r, ""), p(l, null), p(o, E, !0);
  }
  async function m(E) {
    confirm(`Remove ${E.name}? They are signed out and their password stops working.`) && (p(l, null), await d({ action: "remove", id: E.id }));
  }
  async function k() {
    try {
      await navigator.clipboard.writeText(Ch(c, e(l).password)), p(i, !0);
    } catch {
      p(r, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var _ = Zh(), g = Xe(_);
  So(g, { title: "Accounts" });
  var x = v(g, 2), M = f(x);
  {
    var A = (E) => {
      var F = qh(), K = f(F);
      N(() => L(K, e(r))), w(E, F);
    };
    U(M, (E) => {
      e(r) && !e(o) && E(A);
    });
  }
  var O = v(M, 2);
  {
    var D = (E) => {
      var F = Wh(), K = f(F), V = f(K), W = v(K, 4), oe = v(f(W), 2), ce = f(oe), $ = v(oe, 4), ee = f($), ue = v(W, 2), q = f(ue), Y = f(q), ne = v(q, 2);
      N(() => {
        L(V, `${e(l).name ?? ""} can sign in now`), L(ce, c), L(ee, e(l).password), L(Y, e(i) ? "Copied" : "Copy both");
      }), G("click", q, k), G("click", ne, () => p(l, null)), w(E, F);
    };
    U(O, (E) => {
      e(l) && E(D);
    });
  }
  var R = v(O, 2);
  {
    var T = (E) => {
      var F = $n(), K = Xe(F);
      {
        var V = (W) => {
          var oe = Yh();
          w(W, oe);
        };
        U(K, (W) => {
          e(r) || W(V);
        });
      }
      w(E, F);
    }, C = (E) => {
      var F = Uh();
      w(E, F);
    }, I = (E) => {
      var F = Jh(), K = Xe(F), V = v(f(K), 2);
      {
        var W = (ee) => {
          var ue = Kh();
          G("click", ue, () => h("new")), w(ee, ue);
        };
        U(V, (ee) => {
          e(o) !== "new" && ee(W);
        });
      }
      var oe = v(K, 4);
      {
        var ce = (ee) => {
          vc(ee, {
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
            onsave: b,
            oncancel: () => p(o, null)
          });
        };
        U(oe, (ee) => {
          e(o) === "new" && ee(ce);
        });
      }
      var $ = v(oe, 2);
      St(
        $,
        21,
        () => e(a).accounts,
        (ee) => ee.id,
        (ee, ue) => {
          var q = Xh(), Y = f(q);
          {
            var ne = (fe) => {
              vc(fe, {
                get account() {
                  return e(ue);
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
                onsave: b,
                oncancel: () => p(o, null)
              });
            }, Z = (fe) => {
              var Se = Gh(), ve = f(Se), he = f(ve), ye = f(he), We = v(he, 2), Q = f(We), be = v(ve, 2), ie = v(be, 2);
              N(
                (me, Ve) => {
                  L(ye, e(ue).name), L(Q, `${me ?? ""} · ${Ve ?? ""}`), be.disabled = e(s), ie.disabled = e(s);
                },
                [
                  () => Oh(e(ue).people, e(a).people) || "Nobody who is still named",
                  () => u(e(ue).photos)
                ]
              ), G("click", be, () => h(e(ue).id)), G("click", ie, () => m(e(ue))), w(fe, Se);
            };
            U(Y, (fe) => {
              e(o) === e(ue).id ? fe(ne) : fe(Z, -1);
            });
          }
          w(ee, q);
        },
        (ee) => {
          var ue = $n(), q = Xe(ue);
          {
            var Y = (ne) => {
              var Z = Vh();
              w(ne, Z);
            };
            U(q, (ne) => {
              e(o) !== "new" && ne(Y);
            });
          }
          w(ee, ue);
        }
      ), w(E, F);
    };
    U(R, (E) => {
      e(a) === null ? E(T) : e(a).people.length ? E(I, -1) : E(C, 1);
    });
  }
  w(n, _), jt();
}
qt(["click"]);
const [$h, eg] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function mr(n, t = "long") {
  return (t === "long" ? $h : eg).format(dl(n));
}
const tg = new Intl.DateTimeFormat(void 0, { month: "long" }), Ai = new Intl.DateTimeFormat(void 0, { month: "short" }), ng = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), md = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function dl(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function ag(n) {
  return n ? { name: Ai.format(dl(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function rg(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = dl(n);
  return {
    month: Ai.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: md.format(a)
  };
}
function sg(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = dl(n), s = n.slice(0, 4), o = ng.format(r), l = md.format(r);
  return t && a >= 164 ? [[(a >= 202 ? tg : Ai).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Ri = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], _d = "photos.days";
function og() {
  const n = localStorage.getItem(_d);
  return Ri.some(({ value: t }) => t === n) ? n : "above";
}
function lg(n) {
  return localStorage.setItem(_d, n), n;
}
async function cr(n, t) {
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
const hc = 2e3, Aa = {
  status: () => cr(""),
  drives: () => cr("/drives"),
  shots: () => cr("/shots"),
  pick: () => cr("/pick", {}),
  scan: (n) => cr("/scan", n === void 0 ? {} : { source: n }),
  add: () => cr("/add", {}),
  stop: () => cr("/stop", {}),
  drop: () => cr("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += hc)
      await cr("/choose", { [n]: t.slice(a, a + hc) });
  }
}, ei = (n) => `/api/import/t/${n.s}.webp`, ig = (n) => `/api/import/p/${n.s}.webp`, cg = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Vo = (n) => cg[n.hint], bd = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", ti = (n) => n ? mr(n) : "No reliable date";
function ug(n) {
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
const ni = (n, t, a = t + "s") => `${ft(n)} ${n === 1 ? t : a}`, ai = (n, t) => [n && ni(n, "photo"), t && ni(t, "video")].filter(Boolean).join(" and ");
var dg = /* @__PURE__ */ S('<h2 class="svelte-6fjrsh"> </h2>'), fg = /* @__PURE__ */ S("<section><!> <!></section>");
function Pi(n, t) {
  let a = re(t, "title", 3, ""), r = re(t, "middle", 3, !1);
  var s = fg();
  let o;
  var l = f(s);
  {
    var i = (c) => {
      var d = dg(), b = f(d);
      N(() => L(b, a())), w(c, d);
    };
    U(l, (c) => {
      a() && c(i);
    });
  }
  var u = v(l, 2);
  ko(u, () => t.children), Rn(s, (c) => Pn?.(c)), N(() => o = Ue(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), w(n, s);
}
var vg = /* @__PURE__ */ S('<span class="where svelte-7wjaef"> </span>'), hg = /* @__PURE__ */ Vn('<path d="m15 25 6.5 6.5L34 18"></path>'), gg = /* @__PURE__ */ Vn('<path d="M24 14v13M24 33.5v.1"></path>'), pg = /* @__PURE__ */ S(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), mg = /* @__PURE__ */ S(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), _g = /* @__PURE__ */ S('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), bg = /* @__PURE__ */ S('<li class="dim svelte-7wjaef"> </li>'), wg = /* @__PURE__ */ S('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), yg = /* @__PURE__ */ S('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), xg = /* @__PURE__ */ S('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function kg(n, t) {
  Dt(t, !0);
  const a = (i) => {
    var u = vg(), c = f(u);
    N(
      (d) => {
        ge(u, "title", t.batch.source), L(c, d);
      },
      [() => fl(t.batch.source)]
    ), w(i, u);
  }, r = /* @__PURE__ */ B(() => t.batch.summary), s = /* @__PURE__ */ B(() => Object.values(e(r).other).reduce((i, u) => i + u, 0)), o = /* @__PURE__ */ B(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ B(() => [
    [
      "Added",
      ai(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && ea(e(r).bytes)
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
  Pi(n, {
    middle: !0,
    children: (i, u) => {
      var c = xg(), d = Xe(c);
      let b;
      var h = v(f(d));
      {
        var m = (C) => {
          var I = hg();
          w(C, I);
        }, k = (C) => {
          var I = gg();
          w(C, I);
        };
        U(h, (C) => {
          e(r).complete ? C(m) : C(k, -1);
        });
      }
      var _ = v(d, 2);
      {
        var g = (C) => {
          var I = pg(), E = v(Xe(I), 2), F = v(f(E));
          a(F), w(C, I);
        }, x = (C) => {
          var I = mg(), E = v(Xe(I), 2), F = f(E);
          a(F), w(C, I);
        }, M = (C) => {
          var I = wg(), E = v(Xe(I), 2), F = f(E), K = v(F);
          a(K);
          var V = v(K), W = v(E, 2), oe = f(W);
          St(oe, 17, () => e(r).problems, (ee) => ee.name + ee.why, (ee, ue) => {
            var q = _g(), Y = f(q), ne = f(Y), Z = v(Y, 2), fe = f(Z);
            N(() => {
              L(ne, e(ue).name), L(fe, e(ue).why);
            }), w(ee, q);
          });
          var ce = v(oe, 2);
          {
            var $ = (ee) => {
              var ue = bg(), q = f(ue);
              N((Y) => L(q, `and ${Y ?? ""} more`), [
                () => ft(e(r).problem_count - e(r).problems.length)
              ]), w(ee, ue);
            };
            U(ce, (ee) => {
              e(r).problem_count > e(r).problems.length && ee($);
            });
          }
          N(
            (ee) => {
              L(F, `${ee ?? ""} in `), L(V, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ni(e(r).problem_count, "file")]
          ), w(C, I);
        };
        U(_, (C) => {
          e(r).complete ? C(g) : e(r).checked ? C(M, -1) : C(x, 1);
        });
      }
      var A = v(_, 2);
      St(A, 21, () => e(l), ([C, I]) => C, (C, I) => {
        var E = /* @__PURE__ */ B(() => cs(e(I), 2));
        let F = () => e(E)[0], K = () => e(E)[1];
        var V = yg(), W = f(V), oe = f(W), ce = v(W), $ = f(ce);
        N(() => {
          L(oe, F()), L($, K());
        }), w(C, V);
      });
      var O = v(A, 2), D = f(O), R = v(D, 2), T = f(R);
      N(() => {
        b = Ue(d, 0, "mark svelte-7wjaef", null, b, { bad: !e(r).complete }), L(T, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), G("click", D, function(...C) {
        t.onread?.apply(this, C);
      }), G("click", R, () => {
        t.onread(), location.assign("/");
      }), w(i, c);
    },
    $$slots: { default: !0 }
  }), jt();
}
qt(["click"]);
const pa = (
  /** @type {any} */
  globalThis.photosApp ?? null
), as = [];
pa && addEventListener("photosback", () => {
  const n = as.pop();
  pa.over(as.length), n?.();
});
function Sg(n) {
  const t = () => n();
  return as.push(t), pa.over(as.length), () => {
    const a = as.indexOf(t);
    a < 0 || (as.splice(a, 1), pa.over(as.length));
  };
}
function go(n) {
  if (pa) return Sg(n);
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const Mg = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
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
  const o = $s(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [u, c] = Mg[n.key] ?? [];
    if (!u) return;
    const d = t.closest("[data-row]");
    if (d && u === "x") i = $s(d)[$s(d).indexOf(t) + c];
    else if (d) {
      const b = $s(d);
      i = o[o.indexOf(c > 0 ? b[b.length - 1] : b[0]) + c];
    } else if (u === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + c];
    else {
      const b = [...a.querySelectorAll("[data-col]")], h = b[b.indexOf(s) + c], m = h ? $s(h) : [];
      i = m.find((k) => k.dataset.current === "true") ?? m[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function $s(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function Jo(n, { duration: t = 170 } = {}) {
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
var Eg = /* @__PURE__ */ S('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Tg = /* @__PURE__ */ S('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function zi(n, t) {
  Dt(t, !0);
  let a = re(t, "items", 19, () => []), r = re(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ X(null), o = /* @__PURE__ */ X(0), l = /* @__PURE__ */ X(0);
  zt(() => {
    p(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), p(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), _n(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), _n(() => go(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var u = Tg();
  Ot("pointerdown", mn, (d) => e(s) && !e(s).contains(d.target) && r()()), Ot("scroll", mn, () => r()()), Ot("blur", mn, () => r()()), Ot("keydown", mn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let c;
  St(u, 21, a, (d) => d.label, (d, b) => {
    var h = Eg(), m = f(h), k = f(m);
    N(() => L(k, e(b).label)), G("click", h, () => i(e(b))), w(d, h);
  }), Un(u, (d) => p(s, d), () => e(s)), Rn(u, (d) => Pn?.(d)), N(() => c = Vt(u, "", c, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), G("keydown", u, function(...d) {
    vl?.apply(this, d);
  }), G("contextmenu", u, (d) => d.preventDefault()), ka(1, u, () => Jo, () => ({ duration: 140 })), ka(2, u, () => Jo, () => ({ duration: 90 })), w(n, u), jt();
}
qt(["keydown", "contextmenu", "click"]);
var Ag = /* @__PURE__ */ S('<button class="menu svelte-boz1c"> </button>'), Rg = /* @__PURE__ */ S('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Sl(n, t) {
  Dt(t, !0);
  let a = re(t, "no", 3, "Keep reviewing"), r = re(t, "lasting", 3, !1), s = /* @__PURE__ */ X(void 0);
  zt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Rg(), l = f(o), i = f(l), u = f(i), c = v(i, 2);
  ko(c, () => t.children);
  var d = v(c, 2), b = f(d);
  {
    var h = (g) => {
      var x = Ag(), M = f(x);
      N(() => L(M, a())), G("click", x, function(...A) {
        t.onno?.apply(this, A);
      }), w(g, x);
    };
    U(b, (g) => {
      a() && g(h);
    });
  }
  var m = v(b, 2);
  let k;
  var _ = f(m);
  Rn(o, (g) => Pn?.(g)), Un(o, (g) => p(s, g), () => e(s)), N(() => {
    ge(o, "aria-label", t.title), L(u, t.title), k = Ue(m, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), L(_, t.yes);
  }), Ot("cancel", o, (g) => {
    g.preventDefault(), t.onno();
  }), G("click", o, (g) => g.target === e(s) && t.onno()), G("keydown", o, (g) => g.stopPropagation()), G("click", m, function(...g) {
    t.onyes?.apply(this, g);
  }), w(n, o), jt();
}
qt(["click", "keydown"]);
const Zr = 236, Pg = 300, Ts = 6, jo = 8, ri = 12, zg = 42, gc = 58, wd = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function yd(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: bd(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function Og(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = pc(a, s, r, t)), s = [];
  }, l = yd(n);
  for (const i of new Set(l.map((u) => u.day))) {
    const u = l.filter((d) => d.day === i), c = u.flatMap((d) => d.items.flatMap((b) => b.index ?? []));
    a.push({ day: i, top: r, height: gc, indices: c }), r += gc;
    for (const d of u) {
      const b = { unit: d, items: d.items, first: !0, last: !0 };
      if (Qr([b], t) < Zr * 0.8) {
        o();
        const k = [[]];
        for (const g of d.items)
          Qr([{ unit: d, items: k.at(-1) }], t) <= Zr && k.push([]), k.at(-1).push(g);
        const _ = Qr([{ unit: d, items: k[0] }], t);
        k.forEach((g, x) => {
          const M = x === k.length - 1;
          r = pc(a, [{ unit: d, items: g, first: !x, last: M }], r, t, _);
        });
        continue;
      }
      const h = Qr(s, t), m = Qr([...s, b], t);
      s.length && m < Zr && Zr / m > h / Zr && o(), s.push(b), Qr(s, t) <= Zr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Ps = (n) => n.unit.items.length > 1;
function xd(n, t) {
  return Ps(n) || Ps(t) ? ri : Ts;
}
function Qr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Ts * (s.items.length - 1) + (Ps(s) ? jo * 2 : 0), o && (a -= xd(n[o - 1], s));
    for (const l of s.items) r += wd(l);
  }), r ? a / r : 1 / 0;
}
function pc(n, t, a, r, s = 0) {
  const o = Qr(t, r), l = s ? Math.min(o, s) : o <= Pg ? o : Zr, i = Math.round(l), u = t.some(Ps), { first: c, last: d } = t[0], b = u && c ? zg : 0, h = d ? jo : Ts;
  u && n.at(-1)?.panels?.length === 0 && (a += ri - Ts);
  const m = [], k = [];
  let _ = 0;
  t.forEach((x, M) => {
    M && (_ += xd(t[M - 1], x));
    const A = Math.round(_);
    if (Ps(x) && (_ += jo), x.items.forEach((O, D) => {
      D && (_ += Ts);
      const R = Math.round(_);
      _ += wd(O) * l, m.push({ index: O.index, twin: O.twin, x: R, y: b, w: Math.round(_) - R, h: i });
    }), Ps(x)) {
      _ += jo;
      const { g: O, size: D } = x.unit, R = s ? r : Math.round(_) - A;
      k.push({ g: O, size: D, x: A, w: R, h: b + i + h, label: c, last: d });
    }
  });
  const g = b + i + (u ? h : 0);
  return n.push({ top: a, height: g, tiles: m, panels: k }), a + g + (u ? d ? ri : 0 : Ts);
}
function Cg(n, t, a) {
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
function Lg(n, t, a) {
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
function kd(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const Ng = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function mc(n, t, a, r = kd(t)) {
  const s = t.filter((l) => Fo[n].has(l, r, a)), o = yd(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((u) => s[u.index] ?? []))
  );
}
function Ig(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((u) => Math.min(1, Math.max(0, u)));
  } catch {
    return null;
  }
}
function Oi(n) {
  try {
    const t = Uint8Array.from(atob(n), (K) => K.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, u = a >> 23, c = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, b = r >> 15, h = Math.max(3, b ? u ? 5 : 7 : r & 7), m = Math.max(3, b ? r & 7 : u ? 5 : 7);
    let k = u ? 6 : 5, _ = 0;
    const g = (K, V, W) => {
      const oe = [];
      for (let ce = 0; ce < V; ce++)
        for (let $ = ce ? 0 : 1; $ * V < K * (V - ce); $++) {
          const ee = t[k + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          oe.push((ee / 7.5 - 1) * W);
        }
      return oe;
    }, x = g(h, m, i), M = g(3, 3, c * 1.25), A = g(3, 3, d * 1.25), O = h / m, D = Math.max(1, Math.round(O > 1 ? 32 : 32 * O)), R = Math.max(1, Math.round(O > 1 ? 32 / O : 32)), T = document.createElement("canvas");
    T.width = D, T.height = R;
    const C = T.getContext("2d", { willReadFrequently: !0 }), I = C.createImageData(D, R), E = [], F = [];
    for (let K = 0, V = 0; K < R; K++)
      for (let W = 0; W < D; W++, V += 4) {
        let oe = s, ce = o, $ = l;
        for (let Y = 0; Y < h; Y++) E[Y] = Math.cos(Math.PI / D * (W + 0.5) * Y);
        for (let Y = 0; Y < m; Y++) F[Y] = Math.cos(Math.PI / R * (K + 0.5) * Y);
        for (let Y = 0, ne = 0; Y < m; Y++)
          for (let Z = Y ? 0 : 1; Z * m < h * (m - Y); Z++, ne++)
            oe += x[ne] * E[Z] * F[Y] * 2;
        for (let Y = 0, ne = 0; Y < 3; Y++)
          for (let Z = Y ? 0 : 1; Z < 3 - Y; Z++, ne++) {
            const fe = E[Z] * F[Y] * 2;
            ce += M[ne] * fe, $ += A[ne] * fe;
          }
        const ee = oe - 2 / 3 * ce, ue = (3 * oe - ee + $) / 2, q = ue - $;
        I.data[V] = Math.max(0, Math.min(255, Math.round(255 * ue))), I.data[V + 1] = Math.max(0, Math.min(255, Math.round(255 * q))), I.data[V + 2] = Math.max(0, Math.min(255, Math.round(255 * ee))), I.data[V + 3] = 255;
      }
    return C.putImageData(I, 0, 0), T.toDataURL();
  } catch {
    return null;
  }
}
var Dg = /* @__PURE__ */ S("<span> </span>"), jg = /* @__PURE__ */ S('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), Fg = /* @__PURE__ */ S('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function Bg(n, t) {
  Dt(t, !0);
  const a = /* @__PURE__ */ B(() => [
    t.best && "Best",
    Vo(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = Fg();
  let s, o;
  var l = f(r), i = f(l), u = v(l, 2);
  St(u, 20, () => e(a), (m) => m, (m, k) => {
    var _ = Dg();
    let g;
    var x = f(_);
    N(
      (M) => {
        g = Ue(_, 1, "svelte-1q5l86f", null, g, M), L(x, k);
      },
      [
        () => ({ best: k === "Best", hint: k === Vo(t.shot) })
      ]
    ), w(m, _);
  });
  var c = v(u, 2), d = f(c);
  {
    var b = (m) => {
      var k = fn("Discard");
      w(m, k);
    }, h = (m) => {
      var k = jg(), _ = Xe(k), g = f(_);
      N(() => L(g, t.shot.old ? "Turned down before" : "Discarded")), w(m, k);
    };
    U(d, (m) => {
      t.kept ? m(b) : m(h, -1);
    });
  }
  N(
    (m, k) => {
      s = Ue(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ge(r, "data-shot", t.shot.s), ge(r, "data-at", t.box.index), o = Vt(r, "", o, m), ge(l, "aria-label", t.shot.files[0]), ge(i, "src", k), ge(c, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Oi(t.shot.th)})` : null
      }),
      () => ei(t.shot)
    ]
  ), G("contextmenu", r, function(...m) {
    t.onmenu?.apply(this, m);
  }), G("click", l, function(...m) {
    t.onopen?.apply(this, m);
  }), G("click", c, function(...m) {
    t.onflip?.apply(this, m);
  }), w(n, r), jt();
}
qt(["contextmenu", "click"]);
var Hg = /* @__PURE__ */ S('<span class="hint svelte-nogjv9"> </span>'), qg = /* @__PURE__ */ S('<img alt="" decoding="sync" draggable="false"/>'), Wg = /* @__PURE__ */ S('<figcaption class="svelte-nogjv9">New</figcaption>'), Yg = /* @__PURE__ */ S('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Ug = /* @__PURE__ */ S('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Kg = /* @__PURE__ */ S('<span class="best svelte-nogjv9">Best</span> ', 1), Gg = /* @__PURE__ */ S('<span class="which svelte-nogjv9"><!> alike</span>'), Xg = /* @__PURE__ */ S('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Vg = /* @__PURE__ */ S('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Jg(n, t) {
  Dt(t, !0);
  const a = 15, r = /* @__PURE__ */ B(() => t.members[t.index]), s = /* @__PURE__ */ B(() => e(r).twin ?? t.group.find((ie) => ie.twin)?.twin), o = /* @__PURE__ */ B(() => {
    const ie = t.members.findIndex((Ke) => Ke.g === e(r).g), me = t.members.filter((Ke) => Ke.g === e(r).g).length, Ve = me > a ? t.index : ie + Math.floor((me - 1) / 2), $e = Math.max(0, Math.min(Ve - Math.floor(a / 2), t.members.length - a));
    return t.members.slice($e, $e + a).map((Ke, Ce) => ({ item: Ke, at: $e + Ce }));
  }), l = /* @__PURE__ */ B(() => t.members.map((ie, me) => ({ item: ie, at: me })).filter(({ item: ie, at: me }) => Math.abs(me - t.index) < 2 || ie.g === e(r).g && Math.abs(me - t.index) < 12));
  let i = /* @__PURE__ */ X(0), u = /* @__PURE__ */ X(0);
  function c(ie) {
    if (!ie.w || !ie.h) return { w: e(i), h: e(u) };
    const me = Math.min(e(i) / ie.w, e(u) / ie.h);
    return { w: Math.round(ie.w * me), h: Math.round(ie.h * me) };
  }
  let d = /* @__PURE__ */ X(null);
  zt(() => {
    e(d).showModal(), e(d).focus();
  });
  let b = /* @__PURE__ */ X(null);
  zt(() => {
    t.index, e(b)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = Vg(), m = f(h), k = f(m), _ = f(k), g = v(k, 2), x = f(g), M = v(g, 2);
  {
    var A = (ie) => {
      var me = Hg(), Ve = f(me);
      N(($e) => L(Ve, $e), [() => Vo(e(r))]), w(ie, me);
    }, O = /* @__PURE__ */ B(() => Vo(e(r)));
    U(M, (ie) => {
      e(O) && ie(A);
    });
  }
  var D = v(M, 4), R = f(D), T = v(D, 2);
  Rn(T, (ie) => Pn?.(ie));
  var C = v(m, 2), I = f(C);
  Rn(I, (ie) => Pn?.(ie));
  var E = v(I, 2);
  let F;
  var K = f(E);
  St(K, 21, () => e(l), ({ item: ie, at: me }) => ie.s, (ie, me) => {
    let Ve = () => e(me).item, $e = () => e(me).at;
    const Ke = /* @__PURE__ */ B(() => c(Ve()));
    var Ce = qg();
    let Qe, Ee;
    N(
      (Je, ot) => {
        ge(Ce, "src", Je), Qe = Ue(Ce, 1, "svelte-nogjv9", null, Qe, { now: $e() === t.index }), Ee = Vt(Ce, "", Ee, ot);
      },
      [
        () => ig(Ve()),
        () => ({
          width: `${e(Ke).w ?? ""}px`,
          height: `${e(Ke).h ?? ""}px`,
          "background-image": `url(${ei(Ve()) ?? ""})`
        })
      ]
    ), w(ie, Ce);
  });
  var V = v(K, 2);
  {
    var W = (ie) => {
      var me = Wg();
      w(ie, me);
    };
    U(V, (ie) => {
      e(s) && ie(W);
    });
  }
  var oe = v(E, 2);
  {
    var ce = (ie) => {
      const me = /* @__PURE__ */ B(() => c(e(s)));
      var Ve = Yg(), $e = f(Ve), Ke = f($e);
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
          () => e(s).t ? `, ${ti(e(s).t.slice(0, 10))}` : ""
        ]
      ), w(ie, Ve);
    };
    U(oe, (ie) => {
      e(s) && ie(ce);
    });
  }
  var $ = v(oe, 2);
  Rn($, (ie) => Pn?.(ie));
  var ee = v(C, 2), ue = f(ee);
  St(ue, 21, () => e(o), ({ item: ie, at: me }) => ie.s, (ie, me) => {
    let Ve = () => e(me).item, $e = () => e(me).at;
    var Ke = Ug();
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
      [() => ei(Ve())]
    ), G("click", Ke, () => t.ongo($e() - t.index)), w(ie, Ke);
  }), Un(ue, (ie) => p(b, ie), () => e(b));
  var q = v(ue, 2), Y = f(q);
  {
    var ne = (ie) => {
      var me = Gg(), Ve = f(me);
      {
        var $e = (Ce) => {
          var Qe = Kg(), Ee = v(Xe(Qe));
          N(() => L(Ee, ` of ${t.group.length ?? ""}`)), w(Ce, Qe);
        }, Ke = (Ce) => {
          var Qe = fn();
          N((Ee) => L(Qe, `${Ee ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), w(Ce, Qe);
        };
        U(Ve, (Ce) => {
          t.best ? Ce($e) : Ce(Ke, -1);
        });
      }
      w(ie, me);
    };
    U(Y, (ie) => {
      t.group.length > 1 && ie(ne);
    });
  }
  var Z = v(Y, 2);
  let fe;
  var Se = f(Z), ve = v(Z, 2), he = f(ve), ye = v(he), We = f(ye), Q = v(ve, 2);
  {
    var be = (ie) => {
      var me = Xg();
      G("click", me, function(...Ve) {
        t.onbest?.apply(this, Ve);
      }), w(ie, me);
    };
    U(Q, (ie) => {
      t.group.length > 1 && ie(be);
    });
  }
  Rn(q, (ie) => Pn?.(ie)), Un(h, (ie) => p(d, ie), () => e(d)), N(
    (ie, me, Ve, $e) => {
      ge(h, "aria-label", e(r).files[0]), L(_, ie), L(x, `${me ?? ""}${Ve ?? ""} · ${$e ?? ""}`), L(R, `${t.index + 1} of ${t.members.length ?? ""}`), I.disabled = t.index === 0, F = Ue(E, 1, "svelte-nogjv9", null, F, { out: !t.kept[e(r).s] }), $.disabled = t.index === t.members.length - 1, fe = Ue(Z, 1, "state svelte-nogjv9", null, fe, { gone: !t.kept[e(r).s] }), L(Se, t.kept[e(r).s] ? "Keeping" : "Discarded"), L(he, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), L(We, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => ti(bd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => ea(e(r).bytes)
    ]
  ), Ot("cancel", h, (ie) => {
    ie.preventDefault(), t.onclose();
  }), Ot("wheel", h, (ie) => ie.preventDefault()), G("click", T, function(...ie) {
    t.onclose?.apply(this, ie);
  }), G("click", I, () => t.ongo(-1)), Ir(K, "clientWidth", (ie) => p(i, ie)), Ir(K, "clientHeight", (ie) => p(u, ie)), G("click", $, () => t.ongo(1)), G("click", ve, function(...ie) {
    t.onflip?.apply(this, ie);
  }), w(n, h), jt();
}
qt(["click"]);
var Zg = /* @__PURE__ */ S('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Qg = /* @__PURE__ */ S('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), $g = /* @__PURE__ */ S('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), ep = /* @__PURE__ */ S("<div><!></div>"), tp = /* @__PURE__ */ S('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), np = /* @__PURE__ */ S('<div class="row svelte-1bn1j5r"><!> <!></div>'), ap = /* @__PURE__ */ S('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), rp = /* @__PURE__ */ S('<p class="empty svelte-1bn1j5r"> </p>'), sp = /* @__PURE__ */ S('<p class="error svelte-1bn1j5r" role="alert"> </p>'), op = /* @__PURE__ */ S('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), _c = /* @__PURE__ */ S("<li> </li>"), lp = /* @__PURE__ */ S('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), ip = /* @__PURE__ */ S("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), cp = /* @__PURE__ */ S('<kbd class="svelte-1bn1j5r"> </kbd>'), up = /* @__PURE__ */ S('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), dp = /* @__PURE__ */ S('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), fp = /* @__PURE__ */ S('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function vp(n, t) {
  Dt(t, !0);
  let a = re(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ X([]), o = /* @__PURE__ */ X(Yt({})), l = /* @__PURE__ */ X(!1), i = /* @__PURE__ */ X(""), u = /* @__PURE__ */ X("all"), c = /* @__PURE__ */ X([]), d = /* @__PURE__ */ X(
    0
    // what a key acts on
  ), b = /* @__PURE__ */ X(
    !1
    // drawn round it once a key has been used
  ), h = !1, m = /* @__PURE__ */ X(!1), k = /* @__PURE__ */ X(
    ""
    // "add", "cancel" or "keys"
  ), _ = /* @__PURE__ */ X([]), g = /* @__PURE__ */ X(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ X(0), M = /* @__PURE__ */ X(0), A = /* @__PURE__ */ X(800), O = /* @__PURE__ */ X(56);
  const D = /* @__PURE__ */ B(() => kd(e(s))), R = /* @__PURE__ */ B(() => new Set([...e(D).values()].filter((le) => le.length > 1).map((le) => Ml(le).s))), T = /* @__PURE__ */ B(() => Og(e(c), e(x))), C = /* @__PURE__ */ B(() => e(T).rows.filter((le) => le.top + le.height > e(M) - r && le.top < e(M) + e(A) + r)), I = /* @__PURE__ */ B(() => {
    const le = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const te of e(s))
      e(o)[te.s] ? (le.keeping += 1, le.bytes += te.bytes, te.k === "video" && (le.videos += 1)) : te.old || (le.discarding += 1);
    return le;
  }), E = /* @__PURE__ */ B(() => ai(e(I).keeping - e(I).videos, e(I).videos)), F = /* @__PURE__ */ B(() => Object.keys(Fo).map((le) => [
    le,
    e(s).reduce((te, Ae) => te + (Fo[le].has(Ae, e(D), e(o)) ? 1 : 0), 0)
  ]));
  async function K() {
    try {
      p(s, Ng((await Aa.shots()).shots)), p(o, Object.fromEntries(e(s).map((le) => [le.s, le.keep])), !0), e(l) ? p(c, mc(e(u), e(s), e(o))) : await ce(W.view ?? e(u)), p(l, !0);
    } catch (le) {
      p(i, le.message, !0);
    }
  }
  const V = "photos.import.places";
  let W = {};
  const oe = () => {
    e(l) && (W = {
      ...W,
      of: t.batch.created_at,
      view: e(u),
      [e(u)]: scrollY
    }, sessionStorage.setItem(V, JSON.stringify(W)));
  };
  _n(() => {
    const le = JSON.parse(sessionStorage.getItem(V) ?? "{}");
    le.of === t.batch.created_at && (W = le), K();
  });
  async function ce(le) {
    oe();
    const te = le === e(u) && e(l) ? 0 : W[le] ?? 0;
    p(u, le, !0), p(c, mc(le, e(s), e(o), e(D))), p(d, 0), p(b, h = !1, !0), await Nr(), scrollTo(0, te);
  }
  let $ = Promise.resolve();
  function ee(le) {
    for (const [te, Ae] of le) e(o)[te] = Ae;
    $ = $.then(async () => {
      try {
        for (const te of [!0, !1]) {
          const Ae = le.filter((De) => De[1] === te).map((De) => De[0]);
          Ae.length && await Aa.choose(te ? "keep" : "discard", Ae);
        }
        p(i, "");
      } catch (te) {
        await K(), p(i, `That was not saved. ${te.message}`);
      }
    });
  }
  function ue(le) {
    const te = le.filter(([Ae, De]) => e(o)[Ae.s] !== De).map(([Ae, De]) => [Ae.s, De]);
    return te.length ? (p(_, [
      ...e(_),
      te.map(([Ae, De]) => [Ae, !De])
    ]), ee(te), !0) : !1;
  }
  function q() {
    const le = e(_).at(-1);
    if (!le) return;
    p(_, e(_).slice(0, -1)), ee(le);
    const te = e(c).findIndex((Ae) => Ae.s === le[0][0]);
    te >= 0 && Se(te);
  }
  const Y = (le, te) => ue(e(D).get(le).map((Ae) => [Ae, te]));
  function ne(le) {
    const te = Ml(e(D).get(le));
    ue(e(D).get(le).map((Ae) => [Ae, Ae === te])), e(m) && e(c).includes(te) && Se(e(c).indexOf(te));
  }
  function Z(le) {
    p(d, le, !0), h = p(m, !0);
  }
  function fe(le) {
    const te = [
      { label: "Open", run: () => Z(e(c).indexOf(le)) },
      {
        label: e(o)[le.s] ? "Discard" : "Keep",
        run: () => ue([[le, !e(o)[le.s]]])
      }
    ];
    return e(D).get(le.g).length < 2 ? te : [
      ...te,
      {
        label: "Keep only the best alike",
        run: () => ne(le.g)
      },
      { label: "Keep all alike", run: () => Y(le.g, !0) },
      { label: "Discard all alike", run: () => Y(le.g, !1) }
    ];
  }
  async function Se(le) {
    p(d, Math.min(Math.max(le, 0), e(c).length - 1), !0), p(b, h = !0, !0), e(
      m
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Nr();
    const te = ve(e(d));
    if (!te) return;
    const Ae = e(O) + 30;
    te.top < scrollY ? scrollTo({ top: te.top - 12 }) : te.top + te.height + Ae > scrollY + innerHeight - 90 && scrollTo({ top: te.top + te.height + Ae - innerHeight + 90 });
  }
  const ve = (le) => e(T).rows.find((te) => te.tiles?.some((Ae) => Ae.index === le));
  function he() {
    const le = ve(e(d)), te = le && le.top + e(O) + 30 - scrollY;
    return h && le && te + le.height > e(O) && te < innerHeight;
  }
  function ye(le) {
    if (!le.movementX && !le.movementY) return;
    const te = le.target.closest("[data-shot]");
    te && (p(d, Number(te.dataset.at), !0), h = !0, p(b, !1));
  }
  function We(le) {
    if (e(k) || e(g) || !e(c).length || le.altKey || le.metaKey) return;
    const te = le.key.length === 1 ? le.key.toLowerCase() : le.key, Ae = e(c)[e(d)];
    if (le.ctrlKey) {
      if (te !== "z") return;
      q();
    } else if (te === "Escape") p(m, !1);
    else if (te === "?") p(k, "keys");
    else if (te === "u") q();
    else {
      if ((te === "Enter" || te === " ") && le.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Q.has(te)) {
        if (!e(m) && !he()) Se(ie());
        else if (e(m) && (te === "ArrowUp" || te === "ArrowDown"))
          Se(Lg(e(c), e(d), te === "ArrowDown" ? 1 : -1));
        else if (te.startsWith("Arrow")) Se(Cg(e(T).rows, e(d), te));
        else if (te === "Enter" || te === " ")
          p(m, !e(m)), p(b, !0);
        else if (te === "a") Y(Ae.g, !0);
        else if (te === "b") ne(Ae.g);
        else if (te === "k") ue([[Ae, !0]]);
        else if ((te === "x" || te === "Delete") && le.shiftKey) Y(Ae.g, !1);
        else if (te === "x" || te === "Delete") {
          const De = e(o)[Ae.s];
          ue([[Ae, !De]]), De && e(m) && Se(e(d) + 1);
        }
      } else return;
    }
    !e(m) && !le.ctrlKey && te.length === 1 && p(b, h, !0), le.preventDefault();
  }
  const Q = /* @__PURE__ */ new Set([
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
  function be(le) {
    const te = le.filter((Ae) => e(c)[Ae].k === "video").length;
    return ai(le.length - te, te);
  }
  function ie() {
    return e(T).rows.find((te) => te.tiles?.some((Ae) => Ae.index !== void 0) && te.top >= scrollY)?.tiles.find((te) => te.index !== void 0).index ?? 0;
  }
  function me(le) {
    const te = e(D).get(le.g), Ae = te.filter((ct) => e(o)[ct.s]), De = le.size < te.length ? `${le.size} of ${te.length} alike` : `${te.length} alike`;
    return {
      several: te.length > 1,
      says: te.length > 1 ? De : "Like one you have",
      twin: te.length > 1 && te.some((ct) => ct.twin) ? "and like one you have" : "",
      keeping: Ae.length < te.length ? `keeping ${Ae.length ? ft(Ae.length) : "none"}` : "",
      best: Ae.length === 1 && Ae[0] === Ml(te),
      all: Ae.length === te.length,
      none: !Ae.length
    };
  }
  var Ve = fp();
  Ot("keydown", mn, We), Ot("pagehide", mn, oe);
  var $e = Xe(Ve);
  So($e, {
    wide: !0,
    get height() {
      return e(O);
    },
    set height(le) {
      p(O, le, !0);
    },
    children: (le, te) => {
      var Ae = $n(), De = Xe(Ae);
      St(De, 17, () => e(F), ([ct, xt]) => ct, (ct, xt) => {
        var He = /* @__PURE__ */ B(() => cs(e(xt), 2));
        let Le = () => e(He)[0], ut = () => e(He)[1];
        var mt = $n(), Mt = Xe(mt);
        {
          var vt = (J) => {
            var xe = Zg();
            let Be;
            var et = f(xe), _t = v(et), bt = f(_t);
            N(
              (lt) => {
                Be = Ue(xe, 1, "menu", null, Be, { on: e(u) === Le() }), ge(xe, "aria-pressed", e(u) === Le()), L(et, `${Fo[Le()].label ?? ""} `), L(bt, lt);
              },
              [() => ft(ut())]
            ), G("click", xe, () => ce(Le())), w(J, xe);
          };
          U(Mt, (J) => {
            (ut() || Le() === "all" || Le() === e(u)) && J(vt);
          });
        }
        w(ct, mt);
      }), w(le, Ae);
    },
    $$slots: { default: !0 }
  });
  var Ke = v($e, 2);
  let Ce;
  var Qe = f(Ke);
  let Ee;
  St(Qe, 21, () => e(C), (le) => le.top, (le, te) => {
    var Ae = $n(), De = Xe(Ae);
    {
      var ct = (He) => {
        var Le = np();
        let ut;
        var mt = f(Le);
        St(mt, 17, () => e(te).panels, (vt) => vt.x, (vt, J) => {
          var xe = ep();
          let Be, et;
          var _t = f(xe);
          {
            var bt = (lt) => {
              const Tt = /* @__PURE__ */ B(() => me(e(J)));
              var Ne = $g(), gt = Xe(Ne), Nt = f(gt), Pt = f(Nt), kt = v(Nt, 2);
              {
                var ke = (Pe) => {
                  var rt = fn();
                  N((it) => L(rt, it), [
                    () => [e(Tt).twin, e(Tt).keeping].filter(Boolean).join(", ")
                  ]), w(Pe, rt);
                };
                U(kt, (Pe) => {
                  e(J).w > 480 && Pe(ke);
                });
              }
              var Oe = v(gt, 2);
              {
                var Ge = (Pe) => {
                  var rt = Qg(), it = Xe(rt), tt = v(it, 2), wt = v(tt, 2);
                  N(() => {
                    it.disabled = e(Tt).best, tt.disabled = e(Tt).all, wt.disabled = e(Tt).none;
                  }), G("click", it, () => ne(e(J).g)), G("click", tt, () => Y(e(J).g, !0)), G("click", wt, () => Y(e(J).g, !1)), w(Pe, rt);
                };
                U(Oe, (Pe) => {
                  e(Tt).several && Pe(Ge);
                });
              }
              N(() => L(Pt, e(Tt).says)), w(lt, Ne);
            };
            U(_t, (lt) => {
              e(J).label && lt(bt);
            });
          }
          N(() => {
            Be = Ue(xe, 1, "panel svelte-1bn1j5r", null, Be, { first: e(J).label, last: e(J).last }), et = Vt(xe, "", et, {
              left: `${e(J).x ?? ""}px`,
              width: `${e(J).w ?? ""}px`,
              height: `${e(J).h ?? ""}px`
            });
          }), w(vt, xe);
        });
        var Mt = v(mt, 2);
        St(Mt, 17, () => e(te).tiles, (vt) => vt.twin ? `twin ${vt.x}` : e(c)[vt.index].s, (vt, J) => {
          var xe = $n(), Be = Xe(xe);
          {
            var et = (bt) => {
              var lt = tp();
              let Tt;
              var Ne = f(lt);
              N(() => {
                Tt = Vt(lt, "", Tt, {
                  left: `${e(J).x ?? ""}px`,
                  top: `${e(J).y ?? ""}px`,
                  width: `${e(J).w ?? ""}px`,
                  height: `${e(J).h ?? ""}px`
                }), ge(Ne, "src", `/t/${e(J).twin.s ?? ""}.webp?now`);
              }), w(bt, lt);
            }, _t = (bt) => {
              const lt = /* @__PURE__ */ B(() => e(c)[e(J).index]);
              {
                let Tt = /* @__PURE__ */ B(() => e(R).has(e(lt).s)), Ne = /* @__PURE__ */ B(() => e(b) && e(d) === e(J).index);
                Bg(bt, {
                  get shot() {
                    return e(lt);
                  },
                  get box() {
                    return e(J);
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
                  onopen: () => Z(e(J).index),
                  onflip: () => ue([[e(lt), !e(o)[e(lt).s]]]),
                  onmenu: (gt) => {
                    gt.preventDefault(), p(d, e(J).index, !0), p(g, { x: gt.clientX, y: gt.clientY, shot: e(lt) });
                  }
                });
              }
            };
            U(Be, (bt) => {
              e(J).twin ? bt(et) : bt(_t, -1);
            });
          }
          w(vt, xe);
        }), N(() => ut = Vt(Le, "", ut, {
          top: `${e(te).top ?? ""}px`,
          height: `${e(te).height ?? ""}px`
        })), w(He, Le);
      }, xt = (He) => {
        var Le = ap();
        let ut;
        var mt = f(Le), Mt = v(mt), vt = f(Mt);
        N(
          (J, xe) => {
            ut = Vt(Le, "", ut, { top: `${e(te).top ?? ""}px` }), L(mt, `${J ?? ""} `), L(vt, xe);
          },
          [
            () => ti(e(te).day),
            () => be(e(te).indices)
          ]
        ), w(He, Le);
      };
      U(De, (He) => {
        e(te).tiles ? He(ct) : He(xt, -1);
      });
    }
    w(le, Ae);
  });
  var Je = v(Qe, 2);
  {
    var ot = (le) => {
      var te = rp(), Ae = f(te);
      N(() => L(Ae, e(u) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), w(le, te);
    };
    U(Je, (le) => {
      e(l) && !e(c).length && le(ot);
    });
  }
  var yt = v(Ke, 2);
  {
    var Ie = (le) => {
      var te = op(), Ae = f(te);
      {
        var De = (bt) => {
          var lt = sp(), Tt = f(lt);
          N(() => L(Tt, e(i) || a())), w(bt, lt);
        };
        U(Ae, (bt) => {
          (e(i) || a()) && bt(De);
        });
      }
      var ct = v(Ae, 2), xt = f(ct);
      let He;
      var Le = v(f(xt)), ut = f(Le), mt = v(Le, 4);
      let Mt;
      var vt = f(mt), J = v(xt, 2), xe = v(J, 2), Be = v(xe, 2), et = v(Be, 2), _t = f(et);
      Rn(ct, (bt) => Pn?.(bt)), N(
        (bt, lt, Tt) => {
          He = Vt(xt, "", He, bt), L(ut, lt), Mt = Ue(mt, 1, "svelte-1bn1j5r", null, Mt, { some: e(I).discarding }), L(vt, Tt), Be.disabled = !e(_).length, et.disabled = !e(l), L(_t, e(E) ? `Add ${e(E)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ft(e(s).length).length ?? ""}ch` }),
          () => ft(e(I).keeping),
          () => ft(e(I).discarding)
        ]
      ), G("click", J, () => p(k, "cancel")), G("click", xe, () => p(k, "keys")), G("click", Be, q), G("click", et, () => p(k, "add")), w(le, te);
    };
    U(yt, (le) => {
      (e(l) || e(i)) && le(Ie);
    });
  }
  var Ze = v(yt, 2);
  {
    var pe = (le) => {
      {
        let te = /* @__PURE__ */ B(() => fe(e(g).shot));
        zi(le, {
          get x() {
            return e(g).x;
          },
          get y() {
            return e(g).y;
          },
          get items() {
            return e(te);
          },
          onclose: () => p(g, null)
        });
      }
    };
    U(Ze, (le) => {
      e(g) && le(pe);
    });
  }
  var we = v(Ze, 2);
  {
    var Te = (le) => {
      const te = /* @__PURE__ */ B(() => e(D).get(e(c)[e(d)].g));
      {
        let Ae = /* @__PURE__ */ B(() => e(R).has(e(c)[e(d)].s));
        Jg(le, {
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
            return e(te);
          },
          ongo: (De) => Se(e(d) + De),
          onflip: () => ue([
            [
              e(c)[e(d)],
              !e(o)[e(c)[e(d)].s]
            ]
          ]),
          onbest: () => ne(e(c)[e(d)].g),
          onclose: () => p(m, !1)
        });
      }
    };
    U(we, (le) => {
      e(m) && e(c)[e(d)] && le(Te);
    });
  }
  var je = v(we, 2);
  {
    var at = (le) => {
      {
        let te = /* @__PURE__ */ B(() => e(E) ? `Add ${e(E)}?` : "Finish without adding any?"), Ae = /* @__PURE__ */ B(() => e(E) ? `Add ${e(E)}` : "Finish");
        Sl(le, {
          get title() {
            return e(te);
          },
          get yes() {
            return e(Ae);
          },
          onno: () => p(k, ""),
          onyes: async () => {
            p(k, ""), await $, t.onadd();
          },
          children: (De, ct) => {
            var xt = lp(), He = f(xt);
            {
              var Le = (xe) => {
                var Be = _c(), et = f(Be);
                N((_t) => L(et, `${_t ?? ""} will be copied into the library.`), [() => ea(e(I).bytes)]), w(xe, Be);
              };
              U(He, (xe) => {
                e(E) && xe(Le);
              });
            }
            var ut = v(He, 2);
            {
              var mt = (xe) => {
                var Be = _c(), et = f(Be);
                N((_t) => L(et, `The ${_t ?? ""} discarded will be remembered as turned down.`), [() => ft(e(I).discarding)]), w(xe, Be);
              };
              U(ut, (xe) => {
                e(I).discarding && xe(mt);
              });
            }
            var Mt = v(ut, 2), vt = v(f(Mt)), J = f(vt);
            N(
              (xe) => {
                ge(vt, "title", t.batch.source), L(J, xe);
              },
              [() => fl(t.batch.source)]
            ), w(De, xt);
          },
          $$slots: { default: !0 }
        });
      }
    }, pt = (le) => {
      Sl(le, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => p(k, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (te, Ae) => {
          var De = ip();
          w(te, De);
        },
        $$slots: { default: !0 }
      });
    }, Rt = (le) => {
      Sl(le, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => p(k, ""),
        onyes: () => p(k, ""),
        children: (te, Ae) => {
          var De = dp(), ct = Xe(De);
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
            ([xt, He]) => xt,
            (xt, He) => {
              var Le = /* @__PURE__ */ B(() => cs(He, 2));
              let ut = () => e(Le)[0], mt = () => e(Le)[1];
              var Mt = up(), vt = Xe(Mt);
              St(vt, 20, () => ut().split(" "), (Be) => Be, (Be, et) => {
                var _t = cp(), bt = f(_t);
                N(() => L(bt, et)), w(Be, _t);
              });
              var J = v(vt, 2), xe = f(J);
              N(() => L(xe, mt())), w(xt, Mt);
            }
          ), w(te, De);
        },
        $$slots: { default: !0 }
      });
    };
    U(je, (le) => {
      e(k) === "add" ? le(at) : e(k) === "cancel" ? le(pt, 1) : e(k) === "keys" && le(Rt, 2);
    });
  }
  N(() => {
    Ce = Vt(Ke, "", Ce, { "padding-top": `${e(O) + 30}px` }), Ee = Vt(Qe, "", Ee, { height: `${e(T).height ?? ""}px` });
  }), Uv("y", () => e(M), (le) => p(M, le, !0)), cd("innerHeight", (le) => p(A, le, !0)), G("pointermove", Qe, ye), Ir(Qe, "clientWidth", (le) => p(x, le)), w(n, Ve), jt();
}
qt(["click", "pointermove"]);
var hp = /* @__PURE__ */ S('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), gp = /* @__PURE__ */ S('<div class="drive none svelte-n43wxv"> </div>'), pp = /* @__PURE__ */ S('<p class="error svelte-n43wxv" role="alert"> </p>'), mp = /* @__PURE__ */ S(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function _p(n, t) {
  Dt(t, !0);
  let a = re(t, "error", 3, ""), r = /* @__PURE__ */ X(""), s = /* @__PURE__ */ X(
    null
    // until the first answer
  ), o = /* @__PURE__ */ X(!1), l = /* @__PURE__ */ X(""), i = /* @__PURE__ */ X(""), u = /* @__PURE__ */ X(void 0);
  async function c() {
    p(s, (await Aa.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  _n(() => {
    c();
    const h = setInterval(c, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    p(o, !0), p(i, "");
    try {
      const h = (await Aa.pick()).path;
      h && (p(r, h, !0), await Nr(), e(
        u
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      p(i, h.message, !0);
    } finally {
      p(o, !1);
    }
  }
  async function b(h) {
    p(l, h, !0), p(i, ""), await t.onscan(h), p(l, "");
  }
  Pi(n, {
    title: "Where are the new photos?",
    children: (h, m) => {
      var k = mp(), _ = v(Xe(k), 2);
      St(
        _,
        17,
        () => e(s) ?? [],
        (E) => E.path,
        (E, F) => {
          var K = hp(), V = v(f(K), 2), W = f(V), oe = f(W), ce = v(W, 2), $ = f(ce), ee = v(V, 2), ue = f(ee);
          N(
            (q, Y) => {
              K.disabled = !!e(l), ge(K, "title", e(F).path), L(oe, e(F).label || "Card"), L($, `${q ?? ""} · ${Y ?? ""} on it`), L(ue, e(l) === e(F).path ? "Starting…" : "Find new photos");
            },
            [
              () => fl(e(F).path, 40),
              () => ea(e(F).used)
            ]
          ), G("click", K, () => b(e(F).path)), w(E, K);
        },
        (E) => {
          var F = gp(), K = f(F);
          N(() => L(K, e(s) ? "Put a card in and it will show up here." : "")), w(E, F);
        }
      );
      var g = v(_, 2), x = v(f(g), 2), M = f(x);
      ol(M, !0);
      var A = v(M, 2), O = f(A), D = v(A, 2);
      let R;
      var T = f(D);
      Un(D, (E) => p(u, E), () => e(u));
      var C = v(g, 2);
      {
        var I = (E) => {
          var F = pp(), K = f(F);
          N(() => L(K, e(i) || a())), w(E, F);
        };
        U(C, (E) => {
          (e(i) || a()) && E(I);
        });
      }
      N(
        (E, F) => {
          ge(M, "title", e(r)), A.disabled = e(o), L(O, e(o) ? "Choosing…" : "Choose…"), R = Ue(D, 1, "menu", null, R, E), D.disabled = F, L(T, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Ot("submit", g, (E) => {
        E.preventDefault(), b(e(r));
      }), gs(M, () => e(r), (E) => p(r, E)), G("click", A, d), w(h, k);
    },
    $$slots: { default: !0 }
  }), jt();
}
qt(["click"]);
var bp = /* @__PURE__ */ S('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), wp = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), yp = /* @__PURE__ */ S('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), xp = /* @__PURE__ */ S('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), kp = /* @__PURE__ */ S('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Sp = /* @__PURE__ */ S('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Mp = /* @__PURE__ */ S('<button class="menu">Cancel import</button>'), Ep = /* @__PURE__ */ S('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Tp = /* @__PURE__ */ S('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), Ap = /* @__PURE__ */ S('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function Rp(n, t) {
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
  ], s = /* @__PURE__ */ B(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ B(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ B(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ B(() => e(l) ? e(o).indexOf(e(l).step) : 0), u = /* @__PURE__ */ B(() => e(l)?.step === "reading" || e(l)?.step === "copying"), c = (k) => e(u) ? ea(k) : ft(k), d = /* @__PURE__ */ B(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), b = /* @__PURE__ */ B(() => e(d) > 0.05 ? ug(e(l).left) : ""), h = /* @__PURE__ */ B(() => r.filter(([k]) => k === "new" || t.batch?.counts[k])), m = /* @__PURE__ */ B(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ B(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Pi(n, {
      get title() {
        return e(k);
      },
      children: (_, g) => {
        var x = Ap(), M = Xe(x), A = f(M), O = v(M, 2);
        {
          var D = (R) => {
            var T = Tp(), C = Xe(T);
            ho(C, () => e(i), (q) => {
              var Y = bp();
              let ne;
              var Z = f(Y);
              let fe;
              N(
                (Se) => {
                  ne = Ue(Y, 1, "track svelte-1p70u5a", null, ne, { unknown: t.running && !e(d) }), ge(Y, "aria-label", a[e(o)[e(i)]]), ge(Y, "aria-valuenow", Se), fe = Vt(Z, "", fe, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), w(q, Y);
            });
            var I = v(C, 2), E = f(I), F = f(E), K = v(E, 2), V = f(K), W = v(I, 2);
            St(W, 22, () => e(o), (q) => q, (q, Y, ne) => {
              var Z = yp();
              let fe;
              var Se = f(Z), ve = f(Se);
              {
                var he = (We) => {
                  var Q = wp();
                  w(We, Q);
                };
                U(ve, (We) => {
                  e(ne) < e(i) && We(he);
                });
              }
              var ye = v(Se);
              N(() => {
                ge(Z, "aria-current", e(ne) === e(i) ? "step" : void 0), fe = Ue(Z, 1, "svelte-1p70u5a", null, fe, {
                  done: e(ne) < e(i),
                  now: e(ne) === e(i),
                  still: !t.running
                }), L(ye, ` ${a[Y] ?? ""}`);
              }), w(q, Z);
            });
            var oe = v(W, 2);
            {
              var ce = (q) => {
                var Y = kp(), ne = f(Y), Z = f(ne), fe = f(Z), Se = v(Z), ve = f(Se), he = v(ne, 2);
                St(he, 17, () => e(h), ([ye, We]) => ye, (ye, We) => {
                  var Q = /* @__PURE__ */ B(() => cs(e(We), 2));
                  let be = () => e(Q)[0], ie = () => e(Q)[1];
                  var me = xp(), Ve = f(me), $e = f(Ve), Ke = v(Ve), Ce = f(Ke);
                  N(
                    (Qe) => {
                      Ue(me, 1, il(be()), "svelte-1p70u5a"), L($e, Qe), L(Ce, ie());
                    },
                    [
                      () => t.batch?.files ? ft(t.batch.counts[be()] ?? 0) : "–"
                    ]
                  ), w(ye, me);
                }), N(
                  (ye, We) => {
                    L(fe, ye), L(ve, `found${We ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? ft(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${ea(t.batch.bytes)}` : ""
                  ]
                ), w(q, Y);
              };
              U(oe, (q) => {
                e(s) || q(ce);
              });
            }
            var $ = v(oe, 2);
            {
              var ee = (q) => {
                var Y = Sp(), ne = v(f(Y), 2);
                G("click", ne, function(...Z) {
                  t.onstop?.apply(this, Z);
                }), w(q, Y);
              }, ue = (q) => {
                var Y = Ep(), ne = f(Y);
                let Z;
                var fe = f(ne), Se = v(ne, 2);
                {
                  var ve = (ye) => {
                    var We = Mp();
                    G("click", We, function(...Q) {
                      t.oncancel?.apply(this, Q);
                    }), w(ye, We);
                  };
                  U(Se, (ye) => {
                    e(s) || ye(ve);
                  });
                }
                var he = v(Se, 2);
                N(
                  (ye) => {
                    Z = Ue(ne, 1, "svelte-1p70u5a", null, Z, ye), L(fe, e(m));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(m)) })
                  ]
                ), G("click", he, function(...ye) {
                  t.oncontinue?.apply(this, ye);
                }), w(q, Y);
              };
              U($, (q) => {
                t.running ? q(ee) : q(ue, -1);
              });
            }
            N(
              (q) => {
                L(F, `${q ?? ""} `), L(V, t.running ? e(b) : "");
              },
              [
                () => e(l)?.total ? `${c(e(l).done)} of ${c(e(l).total)}` : ""
              ]
            ), w(R, T);
          };
          U(O, (R) => {
            t.running !== "drop" && R(D);
          });
        }
        N(
          (R) => {
            ge(M, "title", t.batch?.source), L(A, `${R ?? ""} `);
          },
          [
            () => t.batch ? fl(t.batch.source, 72) : ""
          ]
        ), w(_, x);
      },
      $$slots: { default: !0 }
    });
  }
  jt();
}
qt(["click"]);
var Pp = /* @__PURE__ */ S('<p class="quiet svelte-1aecffl"> </p>'), zp = /* @__PURE__ */ S("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), Op = /* @__PURE__ */ S('<!> <main class="svelte-1aecffl"><!></main>', 1);
function Cp(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ X(null), r = /* @__PURE__ */ X("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ X(Yt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ B(() => e(a)?.batch ?? null), i = /* @__PURE__ */ B(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function u() {
    try {
      p(a, await Aa.status(), !0), p(r, "");
    } catch (_) {
      p(r, _.message, !0);
    }
  }
  async function c(_) {
    try {
      await _(), await u();
    } catch (g) {
      await u(), p(r, g.message, !0);
    }
  }
  zt(() => {
    const _ = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], g = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = _ ? `${_}…` : g ?? "Add photos";
  }), _n(() => {
    let _ = 0;
    const g = async () => {
      (e(a) === null || e(a).running || !e(r)) && await u(), _ = setTimeout(g, e(a)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(_);
  });
  function d() {
    p(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var b = $n(), h = Xe(b);
  {
    var m = (_) => {
      {
        let g = /* @__PURE__ */ B(() => e(a).error || e(r));
        vp(_, {
          get batch() {
            return e(l);
          },
          onadd: () => c(Aa.add),
          oncancel: () => c(Aa.drop),
          get error() {
            return e(g);
          }
        });
      }
    }, k = (_) => {
      var g = Op(), x = Xe(g);
      So(x, {});
      var M = v(x, 2), A = f(M);
      {
        var O = (I) => {
          var E = Pp(), F = f(E);
          N(() => L(F, e(r) || "Loading…")), w(I, E);
        }, D = (I) => {
          var E = zp();
          w(I, E);
        }, R = (I) => {
          {
            let E = /* @__PURE__ */ B(() => e(r) || e(a).error);
            _p(I, {
              onscan: (F) => c(() => Aa.scan(F)),
              get error() {
                return e(E);
              }
            });
          }
        }, T = (I) => {
          kg(I, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, C = (I) => {
          {
            let E = /* @__PURE__ */ B(() => e(i) === "start" ? null : e(l)), F = /* @__PURE__ */ B(() => e(r) || e(a).error);
            Rp(I, {
              get batch() {
                return e(E);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(F);
              },
              onstop: () => c(Aa.stop),
              oncontinue: () => c(() => e(i) === "adding" ? Aa.add() : Aa.scan()),
              oncancel: () => c(Aa.drop)
            });
          }
        };
        U(A, (I) => {
          e(a) === null ? I(O) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? I(R, 2) : e(i) === "done" && !e(a).running ? I(T, 3) : I(C, -1) : I(D, 1);
        });
      }
      w(_, g);
    };
    U(h, (_) => {
      e(i) === "review" && !e(a).running ? _(m) : _(k, -1);
    });
  }
  w(n, b), jt();
}
class Lp {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Ou(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Np = /\(.+\)/, Ip = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Dp extends Lp {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = Np.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Ip.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => _v(s, "change", o)
    );
  }
}
const Fs = "G:\\photos", bc = [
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
function Sd(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Fs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Ci(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function jp(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const wc = { width: "wide", height: "tall", long_edge: "on the long side" };
function Zo(n) {
  const { column: t, op: a, value: r } = n;
  if (t in wc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${wc[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function Fp(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function Md(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && Fp(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const Ro = (n, t = $t, a = $t, r = $t, s = $t) => {
  var o = Bp(), l = f(o), i = f(l), u = v(l, 2), c = f(u), d = f(c), b = v(c, 2), h = f(b);
  N(
    (m, k) => {
      Ue(l, 1, il(t()), "svelte-1vgp6n7"), L(i, a()), L(d, m), L(h, k);
    },
    [
      () => r() === void 0 ? "…" : ft(r()),
      () => r() === void 0 ? "" : ea(s())
    ]
  ), w(n, o);
};
var Bp = /* @__PURE__ */ S('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Hp = /* @__PURE__ */ S('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function qp(n, t) {
  Dt(t, !0);
  let a = re(t, "counts", 3, null), r = re(t, "files", 3, null), s = re(t, "filesAt", 3, null), o = re(t, "stale", 3, !1), l = re(t, "busy", 3, !1);
  const i = /* @__PURE__ */ B(() => r() === "loading");
  var u = Hp(), c = f(u);
  let d;
  var b = v(f(c), 2), h = f(b);
  Ro(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var m = v(h, 2);
  Ro(m, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = v(c, 2), _ = v(f(k), 2), g = f(_);
  let x;
  var M = f(g);
  Ro(M, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var A = v(M, 2);
  Ro(A, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var O = v(g, 2), D = f(O), R = v(_, 2);
  let T;
  var C = f(R);
  {
    var I = (V) => {
      var W = fn("This can take half a minute.");
      w(V, W);
    }, E = (V) => {
      var W = fn("Rules changed since this count. Recounting can take half a minute.");
      w(V, W);
    }, F = (V) => {
      var W = fn();
      N(() => L(W, `Saved rules only, counted at ${s() ?? ""}.`)), w(V, W);
    }, K = (V) => {
      var W = fn("Not counted yet.");
      w(V, W);
    };
    U(C, (V) => {
      e(i) ? V(I) : o() ? V(E, 1) : r() ? V(F, 2) : V(K, -1);
    });
  }
  N(() => {
    d = Ue(c, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = Ue(g, 1, "svelte-1vgp6n7", null, x, { outdated: o() || e(i) }), O.disabled = e(i), L(D, e(i) ? "Counting…" : "Recount"), T = Ue(R, 1, "svelte-1vgp6n7", null, T, { stale: o() });
  }), G("click", O, function(...V) {
    t.onfiles?.apply(this, V);
  }), w(n, u), jt();
}
qt(["click"]);
function Ed(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function Wp(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function Yp(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Td(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let yc = "";
var Up = /* @__PURE__ */ S('<span class="badge"> </span>'), Kp = /* @__PURE__ */ S('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Gp = /* @__PURE__ */ S('<button class="link">Name people</button>'), Xp = /* @__PURE__ */ S('<button class="link">Share</button>'), Vp = /* @__PURE__ */ S('<button class="link">Clear</button>'), Jp = /* @__PURE__ */ S('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Zp = /* @__PURE__ */ S('<span class="n"> </span>'), Qp = /* @__PURE__ */ S('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), $p = /* @__PURE__ */ S('<p class="quiet svelte-19tg5h7"> </p>'), e1 = /* @__PURE__ */ S('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), t1 = /* @__PURE__ */ S('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Ad(n, t) {
  Dt(t, !0);
  let a = re(t, "dimensions", 19, () => []), r = re(t, "filters", 19, () => ({})), s = re(t, "onfilter", 3, () => {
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
    const [D, R] = [
      l[a()[O - 1]?.name],
      l[a()[O].name]
    ];
    return D !== void 0 && R !== void 0 && D !== R;
  };
  let u = /* @__PURE__ */ X(Yt(yc)), c = /* @__PURE__ */ X("");
  const d = (O) => r()[O] ?? [], b = /* @__PURE__ */ B(() => a().find((O) => O.name === e(u)) ?? a().find((O) => d(O.name).length > 0) ?? a().find(({ one: O, options: D }) => !O && D.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ B(() => e(c).trim().toLowerCase().split(/\s+/)), m = /* @__PURE__ */ B(() => (e(b)?.options ?? []).filter((O) => e(h).every((D) => O.label.toLowerCase().includes(D))));
  function k(O) {
    p(u, yc = O, !0), p(c, "");
  }
  function _(O) {
    O.key !== "Escape" || !e(c) || (O.preventDefault(), O.stopPropagation(), p(c, ""));
  }
  var g = t1(), x = f(g);
  St(x, 23, a, (O) => O.name, (O, D, R, T) => {
    const C = /* @__PURE__ */ B(() => d(e(D).name).length);
    var I = Kp();
    let E;
    var F = f(I), K = f(F), V = v(F, 2);
    {
      var W = (oe) => {
        var ce = Up(), $ = f(ce);
        N(() => L($, e(C))), w(oe, ce);
      };
      U(V, (oe) => {
        e(C) && oe(W);
      });
    }
    N(
      (oe) => {
        E = Ue(I, 1, "item kind svelte-19tg5h7", null, E, oe), ge(I, "aria-selected", e(D) === e(b)), ge(I, "data-current", e(D) === e(b)), L(K, e(D).title);
      },
      [
        () => ({
          here: e(D) === e(b),
          starts: i(e(R))
        })
      ]
    ), G("click", I, () => k(e(D).name)), w(O, I);
  });
  var M = v(x, 2);
  {
    var A = (O) => {
      var D = e1(), R = f(D), T = f(R), C = f(T), I = v(T, 2);
      {
        var E = (ee) => {
          var ue = Gp();
          G("click", ue, () => location.assign("/people")), w(ee, ue);
        }, F = (ee) => {
          var ue = Xp();
          G("click", ue, () => location.assign("/accounts")), w(ee, ue);
        };
        U(I, (ee) => {
          e(b).name === "person" && !gn ? ee(E) : e(b).name === "person" && ls && ee(F, 1);
        });
      }
      var K = v(I, 2);
      {
        var V = (ee) => {
          var ue = Vp();
          G("click", ue, () => s()(e(b).name, [])), w(ee, ue);
        }, W = /* @__PURE__ */ B(() => d(e(b).name).length);
        U(K, (ee) => {
          e(W) && ee(V);
        });
      }
      var oe = v(R, 2);
      {
        var ce = (ee) => {
          var ue = Jp();
          N(() => ge(ue, "aria-label", `Search ${e(b).title ?? ""}`)), G("keydown", ue, _), gs(ue, () => e(c), (q) => p(c, q)), w(ee, ue);
        };
        U(oe, (ee) => {
          e(b).options.length > o && ee(ce);
        });
      }
      var $ = v(oe, 2);
      St(
        $,
        21,
        () => e(m),
        (ee) => ee.value,
        (ee, ue) => {
          const q = /* @__PURE__ */ B(() => Wp(e(b), r(), e(ue).value));
          var Y = Qp();
          let ne;
          var Z = f(Y), fe = v(Z, 2), Se = f(fe), ve = v(fe, 2);
          {
            var he = (ye) => {
              var We = Zp(), Q = f(We);
              N((be) => L(Q, be), [() => ft(e(ue).count)]), w(ye, We);
            };
            U(ve, (ye) => {
              e(ue).count !== null && ye(he);
            });
          }
          N(() => {
            ne = Ue(Y, 1, "item", null, ne, { on: e(q) }), ge(Y, "role", e(b).one ? "radio" : "checkbox"), ge(Y, "aria-checked", e(q)), ge(Y, "title", e(ue).label), Ue(Z, 1, il(e(b).one ? "tickmark" : "box")), L(Se, e(ue).label);
          }), G("click", Y, () => s()(e(b).name, Yp(e(b), r(), e(ue).value))), w(ee, Y);
        },
        (ee) => {
          var ue = $p(), q = f(ue);
          N((Y) => L(q, Y), [
            () => e(c) ? `Nothing matches “${e(c).trim()}”` : "Nothing here"
          ]), w(ee, ue);
        }
      ), N(() => {
        ge(D, "aria-label", e(b).title), L(C, e(b).title), ge($, "role", e(b).one ? "radiogroup" : null), ge($, "aria-label", e(b).one ? e(b).title : null);
      }), w(O, D);
    };
    U(M, (O) => {
      e(b) && O(A);
    });
  }
  w(n, g), jt();
}
qt(["click", "keydown"]);
const Rd = "photolib.mix";
function n1(n, t) {
  return n[t.name] ?? t.start;
}
function a1(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function Pd(n) {
  return Object.keys(n).length > 0;
}
function xc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function kc(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function r1(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function s1() {
  try {
    const n = JSON.parse(localStorage.getItem(Rd) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function o1(n) {
  try {
    localStorage.setItem(Rd, JSON.stringify(n));
  } catch {
  }
  return n;
}
var l1 = /* @__PURE__ */ S('<button class="link">Reset</button>'), i1 = /* @__PURE__ */ S('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), c1 = /* @__PURE__ */ S('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), u1 = /* @__PURE__ */ S('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function zd(n, t) {
  Dt(t, !0);
  let a = re(t, "groups", 19, () => []), r = re(t, "mix", 19, () => ({})), s = re(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ X(Yt({ ...r() }));
  const l = pd((x) => s()(x), 220);
  Xv(() => l.now(Wi(e(o))));
  const i = /* @__PURE__ */ B(() => a().flatMap((x) => x.sliders));
  function u(x, M) {
    p(o, a1(e(o), x, M), !0), l(Wi(e(o)));
  }
  function c(x) {
    p(o, x, !0), l.now(x);
  }
  var d = u1(), b = f(d), h = v(f(b), 2), m = v(h, 2);
  {
    var k = (x) => {
      var M = l1();
      G("click", M, () => c({})), w(x, M);
    }, _ = /* @__PURE__ */ B(() => Pd(e(o)));
    U(m, (x) => {
      e(_) && x(k);
    });
  }
  var g = v(b, 2);
  St(g, 21, a, (x) => x.title, (x, M) => {
    var A = c1(), O = f(A), D = f(O), R = v(O, 2);
    St(R, 17, () => e(M).sliders, (T) => T.name, (T, C) => {
      const I = /* @__PURE__ */ B(() => n1(e(o), e(C)));
      var E = i1();
      let F;
      var K = f(E), V = f(K), W = v(K, 2);
      let oe;
      var ce = f(W);
      N(
        ($) => {
          ge(E, "title", e(C).about), F = Ue(E, 1, "svelte-1t49skv", null, F, { moved: e(C).name in e(o) }), L(V, e(C).label), oe = Vt(W, "", oe, { "--at": (e(I) + 100) / 200 }), hr(ce, e(I)), ge(ce, "aria-label", e(C).label), ge(ce, "aria-valuetext", $);
        },
        [
          () => e(I) === 0 ? "Not counted" : `${Math.abs(e(I))}% ${e(I) < 0 ? "less" : "more"}`
        ]
      ), G("input", ce, ($) => u(e(C), $.currentTarget.valueAsNumber)), G("dblclick", ce, () => u(e(C), e(C).start)), w(T, E);
    }), N(() => L(D, e(M).title)), w(x, A);
  }), G("click", h, () => c(r1(e(i)))), w(n, d), jt();
}
qt(["click", "input", "dblclick"]);
var d1 = /* @__PURE__ */ S('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function eo(n, t) {
  Dt(t, !0);
  let a = re(t, "left", 3, 0), r = /* @__PURE__ */ X(null);
  _n(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = d1();
  let o;
  var l = f(s);
  ko(l, () => t.children), Un(s, (i) => p(r, i), () => e(r)), Rn(s, (i) => Pn?.(i)), N(() => {
    ge(s, "aria-label", t.label), o = Vt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), G("keydown", s, function(...i) {
    vl?.apply(this, i);
  }), ka(1, s, () => Jo, () => ({ duration: 180 })), ka(2, s, () => Jo, () => ({ duration: 110 })), w(n, s), jt();
}
qt(["keydown"]);
var f1 = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), v1 = /* @__PURE__ */ S('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), h1 = /* @__PURE__ */ S('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), g1 = /* @__PURE__ */ S("<!> <!>", 1), p1 = /* @__PURE__ */ S('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), m1 = /* @__PURE__ */ S('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Od(n, t) {
  Dt(t, !0);
  let a = re(t, "offered", 3, null), r = re(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = re(t, "none", 3, !1), o = re(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ B(() => a()?.levels ?? []), i = /* @__PURE__ */ B(() => t.stacking.level ?? a()?.default);
  let u = /* @__PURE__ */ X(null);
  function c(A) {
    const O = { ...t.stacking, ...A };
    r().photos > 0 ? p(u, O, !0) : o()(O);
  }
  function d(A) {
    A !== e(i) && c({ level: A === a().default ? null : A });
  }
  var b = m1(), h = f(b), m = v(f(h), 2);
  let k;
  var _ = v(h, 2);
  {
    var g = (A) => {
      var O = g1(), D = Xe(O);
      {
        var R = (I) => {
          var E = v1(), F = v(f(E), 2);
          St(F, 21, () => e(l), (W) => W.value, (W, oe) => {
            var ce = f1();
            let $;
            var ee = f(ce);
            N(() => {
              $ = Ue(ce, 1, "segment", null, $, { on: e(oe).value === e(i) }), ge(ce, "aria-checked", e(oe).value === e(i)), L(ee, e(oe).label);
            }), G("click", ce, () => d(e(oe).value)), w(W, ce);
          });
          var K = v(F, 2), V = f(K);
          N((W) => L(V, W), [
            () => e(l).find((W) => W.value === e(i))?.hint ?? ""
          ]), w(I, E);
        };
        U(D, (I) => {
          e(l).length && I(R);
        });
      }
      var T = v(D, 2);
      {
        var C = (I) => {
          var E = h1();
          w(I, E);
        };
        U(T, (I) => {
          s() && I(C);
        });
      }
      w(A, O);
    };
    U(_, (A) => {
      t.stacking.on && A(g);
    });
  }
  var x = v(_, 2);
  {
    var M = (A) => {
      var O = p1(), D = f(O), R = f(D), T = v(D, 2), C = f(T), I = v(C, 2);
      N(
        (E) => L(R, `This clears your selection of ${E ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => ft(r().photos)]
      ), G("click", C, () => p(u, null)), G("click", I, () => {
        const E = e(u);
        p(u, null), o()(E);
      }), w(A, O);
    };
    U(x, (A) => {
      e(u) && A(M);
    });
  }
  N(() => {
    ge(h, "aria-checked", t.stacking.on), k = Ue(m, 1, "switch", null, k, { on: t.stacking.on });
  }), G("click", h, () => c({ on: !t.stacking.on })), w(n, b), jt();
}
qt(["click"]);
var _1 = /* @__PURE__ */ S('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), b1 = /* @__PURE__ */ S('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), w1 = /* @__PURE__ */ S('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function Cd(n, t) {
  Dt(t, !0);
  let a = re(t, "disabled", 3, !1);
  var r = w1(), s = v(f(r), 2);
  St(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = b1(), u = f(i);
    {
      var c = (k) => {
        var _ = _1();
        N(() => ge(_, "src", `/f/${e(l).face ?? ""}`)), w(k, _);
      };
      U(u, (k) => {
        e(l).face && k(c);
      });
    }
    var d = v(u, 2), b = f(d), h = v(d, 2), m = f(h);
    N(
      (k) => {
        i.disabled = a(), L(b, `Not ${e(l).name ?? ""}`), L(m, `${k ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => ft(e(l).photos)]
    ), G("click", i, () => t.onnot(e(l))), w(o, i);
  }), w(n, r), jt();
}
qt(["click"]);
var y1 = /* @__PURE__ */ S('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function x1(n, t) {
  Dt(t, !0);
  let a = re(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ X(null);
  const o = /* @__PURE__ */ B(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  _n(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = y1();
  let i;
  var u = f(l);
  Cd(u, {
    get people() {
      return t.people;
    },
    get disabled() {
      return a();
    },
    get onnot() {
      return t.onnot;
    }
  }), Un(l, (c) => p(s, c), () => e(s)), Rn(l, (c) => Pn?.(c)), N(() => i = Vt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), G("keydown", l, function(...c) {
    vl?.apply(this, c);
  }), ka(1, l, () => js, () => ({ duration: 160 })), ka(2, l, () => js, () => ({ duration: 100 })), w(n, l), jt();
}
qt(["keydown"]);
const On = 4, Ys = 220, Ld = 380, Qo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Sc = 384, k1 = 0.9;
function S1(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= Sc ? !1 : Math.max(t, a) * r >= Sc * k1;
}
const M1 = 3;
function Nd(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (Qo[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function hl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Li = 28, si = 34, E1 = 24, $o = 28, Id = 14, Mc = 6, T1 = 2, A1 = 0.375, R1 = 0.95, P1 = 2e-3, z1 = 0.01, O1 = 0.12, C1 = 960, L1 = 0.02, N1 = 800, I1 = 640, D1 = 1.5, j1 = 3, F1 = [1, 0.9, 0.8, 0.7], Dd = 76, Ec = 48, Wn = (n) => n.t ?? 0;
function oi(n, t, a) {
  return t === 0 || Wn(n[t]) !== Wn(n[t - 1]) ? !0 : Dr(n, t, a) !== Dr(n, t - 1, a);
}
const Ni = 8;
function Dr(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Ni && s < n.length && Wn(n[s]) === Wn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Tc = 2 ** 20;
function B1(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), u = new Int32Array(l.length), c = t > 0 && t < n.length && Wn(n[t]) !== Wn(n[t - 1]);
  let d = s && t > 0 && !c ? Dr(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const m = Math.round(hl(n[h]) * Tc) / Tc, k = s ? Dr(n, h, s) : d;
    l[h - t + 1] = l[h - t] + m, i[h - t + 1] = i[h - t] + m * Nd(r, n[h]), u[h - t + 1] = u[h - t] + (k === d ? 0 : 1), d = k;
  }
  const b = (h, m) => u[m - t] - u[h - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, m) => l[m - t] - l[h - t],
    /** How many days start from `a` up to `b`. */
    started: b,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => b(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, m) {
      const k = b(h + 1, m), _ = o ? ($o + On) * b(h, m) + Id * k : (Li - On) * k;
      return (a - On * (m - h - 1) - _ + i[m - t] - i[h - t]) / (l[m - t] - l[h - t]);
    }
  };
}
function H1(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const u = t - n, c = new Uint8Array(u);
  for (let _ = n, g; _ < t; _ = g) {
    for (g = _ + 1; g < t && !l(g); ) g++;
    (s || !l(_) || o(_, g) < a * R1) && c.fill(1, _ - n, g - n);
  }
  const d = (_) => _ === n || _ === t || l(_) || c[_ - n] === 1, b = new Float64Array(u + 1).fill(1 / 0), h = new Int32Array(u + 1), m = new Uint8Array(u + 1);
  b[0] = 0;
  for (let _ = n + 1; _ <= t; _++) {
    if (!d(_)) continue;
    const g = _ === t ? r : l(_), x = c[_ - 1 - n];
    for (let M = _ - 1; M >= n && !(c[M - n] !== x || x && !s && i(M + 1, _)); M--) {
      if (!d(M)) continue;
      const A = o(M, _);
      let O = Math.log(A / a) ** 2;
      if (A < a && O >= b[_ - n]) break;
      let D = 0;
      if (A > a) {
        const T = P1 + (g ? z1 : O1) * (1 - a / A);
        _ === t && !r ? O = 0 : !s && T < O && ([O, D] = [T, 1]);
      }
      s && !l(M) && i(M + 1, _) && (O += L1);
      const R = b[M - n] + O;
      R < b[_ - n] && (b[_ - n] = R, h[_ - n] = M, m[_ - n] = D);
    }
  }
  const k = [];
  for (let _ = t; _ > n; _ = k[0].from) {
    const g = h[_ - n];
    k.unshift({ from: g, to: _, height: o(g, _), short: m[_ - n] === 1 });
  }
  return k;
}
function q1(n, t, a, r, s, o, l, i, u) {
  const c = r || !l ? n.length : n.length - Ni, d = B1(n, t, a, o, l, i), b = a <= I1 && u >= Ld, h = b ? a * D1 : u / (1 + A1 * u / a), m = b ? a * j1 : N1, k = a <= C1;
  let _ = t, g = t;
  for (; _ < c; ) {
    for (; g < c && d.wide(_, g) * h < a * Mc; ) g++;
    const x = d.wide(_, g) * h < a * Mc;
    if (x && !r) break;
    const M = H1(_, g, h, x, k, d);
    x || (M.length = Math.max(1, M.length - T1));
    for (const A of M) {
      const O = A.short || A.height > m;
      s(A.from, A.to, Math.round(O ? h : A.height), O), _ = A.to;
    }
  }
  return _;
}
function Bo(n, t, a, r, s, o, l = null, i = !1, u = Ys) {
  for (; ; ) {
    const c = a < t.length ? Wn(t[a]) : 0;
    let d = a;
    for (; d < t.length && Wn(t[d]) === c; ) d++;
    const b = d < t.length, h = b ? t.slice(0, d) : t;
    if (a = W1(n, h, a, r, b || s, o, l, i, u * F1[c]), !b) return a;
  }
}
function W1(n, t, a, r, s, o, l, i, u) {
  const c = n[n.length - 1];
  let d = c ? c.top + c.height + On : 0;
  return q1(t, a, r, s, (h, m, k, _ = !1) => {
    const g = [];
    for (let O = h; l && O < m; O++) {
      if (!oi(t, O, l)) continue;
      const D = Dr(t, O, l), T = O === 0 || Wn(t[O]) !== Wn(t[O - 1]) ? void 0 : Dr(t, O - 1, l);
      g.push({ at: O, day: D, month: T === void 0 || D?.slice(0, 7) !== T?.slice(0, 7) });
    }
    const x = Wn(t[h]), M = x > 0 && (h === 0 || Wn(t[h - 1]) !== x), A = (g.length && !i ? si + (h > 0 && !M ? E1 : 0) : 0) + (M ? Dd : 0);
    n.push({ top: d + A, height: k, from: h, to: m, lead: A, loose: _, days: g, beside: i, part: M ? x : 0 }), d += A + k + On;
  }, o, l, i, u);
}
function _r(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += $o + On + (l > n.from ? Id : 0) : l > n.from && (o += Li - On));
    const i = Nd(r, t[l]), u = Math.round(hl(t[l]) * (n.height - i)), c = l === n.to - 1 && !n.loose && o + u > a * 0.8 ? a - o : u;
    s.push({ index: l, x: o, w: c, dy: i }), o += c + On;
  }
  return s;
}
function El(n, t, a, r) {
  const s = Y1(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + Dd - Ec;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: Ec }, ...s];
}
function Y1(n, t, a, r) {
  if (!n.days.length) return [];
  const s = _r(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - On - $o;
    return { ...o, beside: !0, leads: l === 0, x: i, w: $o, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], u = n.days[l + 1], c = u ? s[u.at - n.from].x - Li / 2 : a;
    return { ...o, x: i.x, w: c - i.x, top: n.top - si, height: si };
  });
}
function U1(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function oo(n, t) {
  return Qo[n] ? U1(t, Qo[n].steps.length) : [];
}
function Ii(n, t, a, r) {
  const { steps: s, lean: o } = Qo[n], l = Math.min(o, a * 0.1 / s.reduce((u, c) => u + c, 0));
  let i = 0;
  return s.slice(0, t).map((u, c) => {
    i += u;
    const d = 1 - 2 * i * l / a, b = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: b(i), open: b(i + M1 * (c + 1) / t) };
  });
}
function Tl(n, t, a, r, s) {
  const o = Gn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const u = n[i];
    if (!(u.top > r.bottom || u.top + u.height < r.top))
      for (const c of _r(u, t, a, s))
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
const Bs = [95, 125, 165, Ys, 290, Ld], Di = Bs.flatMap((n, t) => t ? [Math.round(Math.sqrt(Bs[t - 1] * n)), n] : [n]);
function zs(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Di.reduce((a, r) => t(r) < t(a) ? r : a);
}
const po = Bs[0], ji = Bs[Bs.length - 1], jd = "photos.zoom";
function uo(n, t, a = Bs) {
  const r = zs(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Fd(n) {
  return 100 * Math.log(n / po) / Math.log(ji / po);
}
function Bd(n) {
  return Math.round(po * (ji / po) ** (n / 100));
}
function K1() {
  const n = Number(localStorage.getItem(jd));
  return n >= po && n <= ji ? n : Ys;
}
function G1(n) {
  return localStorage.setItem(jd, String(n)), n;
}
var X1 = /* @__PURE__ */ S('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), V1 = /* @__PURE__ */ S('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Ac(n, t) {
  Dt(t, !0);
  const a = (b, h = $t, m = $t, k = $t, _ = $t, g = $t, x = $t, M = $t, A = $t) => {
    const O = /* @__PURE__ */ B(() => uo(t.size, h()));
    var D = X1(), R = f(D), T = f(R);
    N(() => {
      ge(D, "title", k()), ge(D, "aria-label", m()), ge(D, "aria-disabled", e(O) === null), ge(T, "x", _()), ge(T, "y", g()), ge(T, "width", x()), ge(T, "height", M()), ge(T, "rx", A());
    }), G("click", D, () => e(O) !== null && t.onzoom(e(O))), w(b, D);
  }, r = /* @__PURE__ */ B(() => Fd(t.size));
  function s(b) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[b.key];
    if (!h) return;
    b.preventDefault();
    const m = uo(t.size, h, Di);
    m !== null && t.onzoom(m);
  }
  var o = V1(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let u;
  var c = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), N(
    (b) => {
      u = Vt(i, "", u, { "--at": e(r) / 100 }), ge(c, "aria-valuetext", `${b ?? ""} pixels tall`), hr(c, e(r));
    },
    [() => zs(t.size)]
  ), G("keydown", c, s), G("input", c, (b) => t.onzoom(Bd(b.currentTarget.valueAsNumber))), w(n, o), jt();
}
qt(["click", "keydown", "input"]);
var J1 = /* @__PURE__ */ S('<span class="badge"> </span>'), Z1 = /* @__PURE__ */ S("Filters<!>", 1), Q1 = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), $1 = /* @__PURE__ */ S('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), em = /* @__PURE__ */ S('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), tm = /* @__PURE__ */ S('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), nm = /* @__PURE__ */ S('<button class="link svelte-zne36e">Clear all</button>'), am = /* @__PURE__ */ S("<div><!> <!></div>"), rm = /* @__PURE__ */ S('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), sm = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), om = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), lm = /* @__PURE__ */ S('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), im = /* @__PURE__ */ S('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), cm = /* @__PURE__ */ S('<button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Accounts</span></button>', 1), um = /* @__PURE__ */ S('<!> <button class="item" data-item=""><span class="name">Sign out</span></button>', 1), dm = /* @__PURE__ */ S('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), fm = /* @__PURE__ */ S('<div class="sorts svelte-zne36e" data-col=""><!></div>'), vm = /* @__PURE__ */ S('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), hm = /* @__PURE__ */ S("<button>Stack these</button>"), gm = /* @__PURE__ */ S('<button class="menu go"> </button>'), pm = /* @__PURE__ */ S('<span class="in svelte-zne36e"> </span>'), mm = /* @__PURE__ */ S('<button><span class="name svelte-zne36e"> </span> <!></button>'), _m = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), bm = /* @__PURE__ */ S('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), wm = /* @__PURE__ */ S('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), ym = /* @__PURE__ */ S('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), xm = /* @__PURE__ */ S('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function km(n, t) {
  Dt(t, !0);
  const a = (Ne, gt = $t, Nt) => {
    let Pt = /* @__PURE__ */ _o(() => fi(Nt?.(), !1));
    var kt = Q1();
    let ke;
    var Oe = f(kt);
    {
      var Ge = (tt) => {
        var wt = fn();
        N(() => L(wt, e(We))), w(tt, wt);
      }, Pe = (tt) => {
        var wt = fn("Style");
        w(tt, wt);
      }, rt = (tt) => {
        var wt = Z1(), Bt = v(Xe(wt));
        {
          var Ft = (ht) => {
            var At = J1(), Ht = f(At);
            N(() => L(Ht, e(Q))), w(ht, At);
          };
          U(Bt, (ht) => {
            e(Q) && ht(Ft);
          });
        }
        w(tt, wt);
      }, it = (tt) => {
        var wt = fn();
        N(() => L(wt, i().on ? "Stacks" : "Stacks off")), w(tt, wt);
      };
      U(Oe, (tt) => {
        gt() === "sort" ? tt(Ge) : gt() === "mix" ? tt(Pe, 1) : gt() === "filters" ? tt(rt, 2) : tt(it, -1);
      });
    }
    N(() => {
      ke = Ue(kt, 1, "menu svelte-zne36e", null, ke, { open: e(Y) === gt(), on: e(Pt) }), ge(kt, "aria-expanded", e(Y) === gt());
    }), G("click", kt, (tt) => Qe(gt(), tt)), w(Ne, kt);
  };
  let r = re(t, "facets", 3, null), s = re(t, "filters", 19, () => ({})), o = re(t, "sort", 3, "newest"), l = re(t, "dates", 3, null), i = re(t, "stacking", 19, () => ({ on: !1, level: null })), u = re(t, "total", 3, null), c = re(t, "tiles", 3, null), d = re(t, "stacked", 3, null), b = re(t, "loading", 3, !1), h = re(t, "day", 3, null), m = re(t, "selecting", 3, !1), k = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = re(t, "onfilter", 3, () => {
  }), g = re(t, "onsort", 3, () => {
  }), x = re(t, "mixes", 3, null), M = re(t, "mix", 19, () => ({})), A = re(t, "onmix", 3, () => {
  }), O = re(t, "ondates", 3, () => {
  }), D = re(t, "onstack", 3, () => {
  }), R = re(t, "onzoom", 3, () => {
  }), T = re(t, "onclear", 3, () => {
  }), C = re(t, "onday", 3, () => {
  }), I = re(t, "onleaveday", 3, () => {
  }), E = re(t, "onselecting", 3, () => {
  }), F = re(t, "oncopy", 3, () => {
  }), K = re(t, "ondeselect", 3, () => {
  }), V = re(t, "onstackthese", 3, null), W = re(t, "ontakeout", 3, null), oe = re(t, "seeingOut", 3, !1), ce = re(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = re(t, "onnot", 3, () => {
  }), ee = re(t, "fixing", 3, !1), ue = re(t, "ontriage", 3, () => {
  }), q = re(t, "onsignout", 3, null), Y = /* @__PURE__ */ X(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), ne = /* @__PURE__ */ X(null), Z = /* @__PURE__ */ X(0), fe = /* @__PURE__ */ X(null);
  const Se = /* @__PURE__ */ B(() => c() ?? u()), ve = /* @__PURE__ */ B(() => i().on ? d() ?? 0 : 0), he = /* @__PURE__ */ B(() => Ed(r(), s())), ye = /* @__PURE__ */ B(() => r()?.sorts ?? []), We = /* @__PURE__ */ B(() => e(ye).find((Ne) => Ne.value === o())?.label ?? o()), Q = /* @__PURE__ */ B(() => Object.values(s()).reduce((Ne, gt) => Ne + gt.length, 0)), be = /* @__PURE__ */ B(() => Td(e(he), s()));
  function ie(Ne) {
    _()(Ne.dimension, s()[Ne.dimension].filter((gt) => gt !== Ne.value));
  }
  let me = /* @__PURE__ */ X(!1);
  const Ve = /* @__PURE__ */ B(() => e(Y) === "filters" ? e(me) : e(be).length > 0), $e = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Ke = /* @__PURE__ */ B(() => Math.min($e[e(Y)] ?? 0, e(Z))), Ce = /* @__PURE__ */ B(() => Math.max(0, Math.min((e(fe)?.offsetLeft ?? 0) - 13, e(Z) - e(Ke))));
  function Qe(Ne, gt) {
    p(fe, gt.currentTarget, !0), p(me, e(be).length > 0), p(Y, e(Y) === Ne ? "" : Ne, !0);
  }
  function Ee() {
    p(Y, ""), e(fe)?.focus({ preventScroll: !0 });
  }
  function Je(Ne) {
    Ne.key === "Escape" && e(Y) && Ee();
  }
  let ot = /* @__PURE__ */ X(
    0
    // of the button the list of who is selected stands over
  );
  function yt(Ne) {
    const { left: gt, width: Nt } = Ne.currentTarget.getBoundingClientRect();
    p(ot, gt + Nt / 2), Qe("who", Ne);
  }
  function Ie(Ne) {
    p(Y, ""), $()(Ne);
  }
  function Ze(Ne) {
    e(Y) && !Ne.target.closest(".popover, [aria-haspopup]") && p(Y, "");
  }
  function pe(Ne) {
    e(Y) && !Ne.target.closest(".popover, [aria-haspopup]") && p(Y, "");
  }
  zt(() => {
    h()?.day, p(Y, "");
  }), _n(() => {
    const Ne = new ResizeObserver(([gt]) => {
      const Nt = Math.round(gt.borderBoxSize?.[0]?.blockSize ?? gt.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Nt + "px");
    });
    return Ne.observe(e(ne)), () => {
      Ne.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var we = xm();
  Ot("keydown", mn, Je), Ot("pointerdown", mn, Ze), Ot("focusin", mn, pe);
  var Te = Xe(we), je = f(Te), at = f(je);
  let pt;
  var Rt = f(at), le = f(Rt), te = f(le), Ae = v(le, 2), De = f(Ae), ct = v(Ae, 2);
  {
    var xt = (Ne) => {
      var gt = $1(), Nt = v(Xe(gt), 2), Pt = f(Nt), kt = v(Nt, 2), ke = f(kt);
      N(
        (Oe) => {
          L(Pt, Oe), L(ke, e(ve) === 1 ? "stack" : "stacks");
        },
        [() => ft(e(ve))]
      ), w(Ne, gt);
    };
    U(ct, (Ne) => {
      e(ve) && Ne(xt);
    });
  }
  Rn(at, (Ne) => Pn?.(Ne));
  var He = v(je, 2), Le = f(He);
  let ut;
  var mt = f(Le);
  {
    var Mt = (Ne) => {
      var gt = em(), Nt = Xe(gt), Pt = f(Nt), kt = v(Nt, 2), ke = f(kt), Oe = v(ke, 2), Ge = f(Oe), Pe = v(Oe, 2), rt = v(kt, 2), it = f(rt);
      a(it, () => "stacks", () => !i().on);
      var tt = v(it, 2);
      Ac(tt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var wt = v(tt, 2);
      Zl(wt, {}), N(
        (Bt, Ft, ht) => {
          ge(ke, "title", Bt), ke.disabled = !h().previous, L(Ge, Ft), ge(Pe, "title", ht), Pe.disabled = !h().next;
        },
        [
          () => h().previous ? mr(h().previous) : "No earlier photos",
          () => mr(h().day),
          () => h().next ? mr(h().next) : "No later photos"
        ]
      ), G("click", Pt, () => I()()), G("click", ke, () => C()(h().previous)), G("click", Pe, () => C()(h().next)), w(Ne, gt);
    }, vt = (Ne) => {
      var gt = rm(), Nt = Xe(gt), Pt = f(Nt);
      a(Pt, () => "sort");
      var kt = v(Pt, 2);
      {
        var ke = (Ht) => {
          {
            let Wt = /* @__PURE__ */ B(() => Pd(M()));
            a(Ht, () => "mix", () => e(Wt));
          }
        };
        U(kt, (Ht) => {
          x() && Ht(ke);
        });
      }
      var Oe = v(kt, 2);
      a(Oe, () => "filters", () => e(Q) > 0);
      var Ge = v(Oe, 2);
      a(Ge, () => "stacks", () => !i().on);
      var Pe = v(Ge, 2);
      let rt;
      var it = v(Pe, 2);
      {
        var tt = (Ht) => {
          var Wt = am();
          let kn;
          var bn = f(Wt);
          St(bn, 17, () => e(be), (Jt) => Jt.dimension + " " + Jt.value, (Jt, Zt) => {
            var Sn = tm(), Wa = f(Sn), un = f(Wa);
            N(() => {
              ge(Sn, "title", `${e(Zt).title ?? ""}: ${e(Zt).label ?? ""}`), ge(Sn, "aria-label", `Remove ${e(Zt).title ?? ""}: ${e(Zt).label ?? ""}`), L(un, e(Zt).label);
            }), G("click", Sn, () => ie(e(Zt))), w(Jt, Sn);
          });
          var Jn = v(bn, 2);
          {
            var In = (Jt) => {
              var Zt = nm();
              G("click", Zt, () => T()()), w(Jt, Zt);
            };
            U(Jn, (Jt) => {
              e(be).length > 1 && Jt(In);
            });
          }
          N(() => kn = Ue(Wt, 1, "chips svelte-zne36e", null, kn, { waiting: !e(Ve) })), w(Ht, Wt);
        };
        U(it, (Ht) => {
          (e(be).length || e(Ve)) && Ht(tt);
        });
      }
      var wt = v(Nt, 2), Bt = f(wt);
      Ac(Bt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return R();
        }
      });
      var Ft = v(Bt, 2);
      Zl(Ft, {});
      var ht = v(Ft, 2);
      let At;
      N(() => {
        rt = Ue(Pe, 1, "menu svelte-zne36e", null, rt, { on: m() }), ge(Pe, "aria-checked", m()), At = Ue(ht, 1, "menu round svelte-zne36e", null, At, { open: e(Y) === "more" }), ge(ht, "aria-expanded", e(Y) === "more");
      }), G("click", Pe, () => E()(!m())), G("click", ht, (Ht) => Qe("more", Ht)), w(Ne, gt);
    };
    U(mt, (Ne) => {
      h() ? Ne(Mt) : Ne(vt, -1);
    });
  }
  Rn(Le, (Ne) => Pn?.(Ne));
  var J = v(Le, 2);
  {
    var xe = (Ne) => {
      eo(Ne, {
        label: "Sort",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (gt, Nt) => {
          var Pt = im(), kt = Xe(Pt);
          St(kt, 23, () => e(ye), (Ge) => Ge.value, (Ge, Pe, rt) => {
            var it = sm();
            let tt;
            var wt = f(it), Bt = f(wt);
            N(() => {
              tt = Ue(it, 1, "item svelte-zne36e", null, tt, {
                pair: e(rt) > 0 && e(rt) % 2 === 0,
                on: e(Pe).value === o()
              }), ge(it, "aria-checked", e(Pe).value === o()), ge(it, "data-current", e(Pe).value === o()), L(Bt, e(Pe).label);
            }), G("click", it, () => {
              g()(e(Pe).value), Ee();
            }), w(Ge, it);
          });
          var ke = v(kt, 2);
          {
            var Oe = (Ge) => {
              var Pe = lm(), rt = v(f(Pe), 2);
              St(rt, 21, () => Ri, (it) => it.value, (it, tt) => {
                var wt = om();
                let Bt;
                var Ft = f(wt);
                N(() => {
                  Bt = Ue(wt, 1, "segment", null, Bt, { on: e(tt).value === l() }), ge(wt, "aria-checked", e(tt).value === l()), L(Ft, e(tt).label);
                }), G("click", wt, () => O()(e(tt).value)), w(it, wt);
              }), w(Ge, Pe);
            };
            U(ke, (Ge) => {
              l() !== null && Ge(Oe);
            });
          }
          w(gt, Pt);
        },
        $$slots: { default: !0 }
      });
    }, Be = (Ne) => {
      eo(Ne, {
        label: "Style",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (gt, Nt) => {
          zd(gt, {
            get groups() {
              return x();
            },
            get mix() {
              return M();
            },
            get onmix() {
              return A();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, et = (Ne) => {
      eo(Ne, {
        label: "Filters",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (gt, Nt) => {
          Ad(gt, {
            get dimensions() {
              return e(he);
            },
            get filters() {
              return s();
            },
            get onfilter() {
              return _();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, _t = (Ne) => {
      eo(Ne, {
        label: "Stacks",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (gt, Nt) => {
          {
            let Pt = /* @__PURE__ */ B(() => r()?.stacking), kt = /* @__PURE__ */ B(() => !b() && u() !== null && u() === c());
            Od(gt, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Pt);
              },
              get selected() {
                return k();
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
      eo(Ne, {
        label: "More",
        get left() {
          return e(Ce);
        },
        get width() {
          return e(Ke);
        },
        children: (gt, Nt) => {
          var Pt = fm(), kt = f(Pt);
          {
            var ke = (Ge) => {
              var Pe = um(), rt = Xe(Pe);
              {
                var it = (wt) => {
                  var Bt = cm(), Ft = Xe(Bt), ht = v(Ft, 2);
                  G("click", Ft, () => location.assign("/people")), G("click", ht, () => location.assign("/accounts")), w(wt, Bt);
                };
                U(rt, (wt) => {
                  ls && wt(it);
                });
              }
              var tt = v(rt, 2);
              G("click", tt, () => q()()), w(Ge, Pe);
            }, Oe = (Ge) => {
              var Pe = dm(), rt = Xe(Pe), it = v(rt, 2), tt = v(it, 2), wt = v(tt, 2);
              G("click", rt, () => location.assign("/add")), G("click", it, () => location.assign("/people")), G("click", tt, () => ue()()), G("click", wt, () => location.assign("/out")), w(Ge, Pe);
            };
            U(kt, (Ge) => {
              q() ? Ge(ke) : Ge(Oe, -1);
            });
          }
          w(gt, Pt);
        },
        $$slots: { default: !0 }
      });
    };
    U(J, (Ne) => {
      e(Y) === "sort" ? Ne(xe) : e(Y) === "mix" && x() ? Ne(Be, 1) : e(Y) === "filters" ? Ne(et, 2) : e(Y) === "stacks" ? Ne(_t, 3) : e(Y) === "more" && Ne(bt, 4);
    });
  }
  Un(Te, (Ne) => p(ne, Ne), () => e(ne));
  var lt = v(Te, 2);
  {
    var Tt = (Ne) => {
      var gt = ym(), Nt = Xe(gt), Pt = f(Nt);
      {
        var kt = (Pe) => {
          var rt = bm(), it = Xe(rt), tt = f(it), wt = f(tt), Bt = v(tt, 2), Ft = f(Bt), ht = v(Bt, 2);
          {
            var At = (un) => {
              var en = vm(), tn = v(Xe(en), 2), ta = f(tn), na = v(tn, 2), wn = f(na);
              N(
                (ia) => {
                  L(ta, ia), L(wn, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => ft(k().stacks)]
              ), w(un, en);
            };
            U(ht, (un) => {
              k().stacks && un(At);
            });
          }
          var Ht = v(it, 2);
          {
            var Wt = (un) => {
              var en = hm();
              let tn;
              N(() => {
                tn = Ue(en, 1, "menu", null, tn, { go: !ce().theirs }), en.disabled = ee();
              }), G("click", en, () => V()()), w(un, en);
            };
            U(Ht, (un) => {
              V() && un(Wt);
            });
          }
          var kn = v(Ht, 2);
          {
            var bn = (un) => {
              var en = gm(), tn = f(en);
              N(() => {
                en.disabled = ee(), L(tn, oe() ? "Put back" : "Take out");
              }), G("click", en, () => W()()), w(un, en);
            };
            U(kn, (un) => {
              W() && un(bn);
            });
          }
          var Jn = v(kn, 2);
          {
            var In = (un) => {
              const en = /* @__PURE__ */ B(() => {
                const { name: Kn, photos: Fe } = ce().one;
                return { name: Kn, photos: Fe };
              });
              var tn = mm();
              let ta;
              var na = f(tn), wn = f(na), ia = v(na, 2);
              {
                var ar = (Kn) => {
                  var Fe = pm(), _a = f(Fe);
                  N((jr) => L(_a, `in ${jr ?? ""}`), [() => ft(e(en).photos)]), w(Kn, Fe);
                };
                U(ia, (Kn) => {
                  e(en).photos < k().photos && Kn(ar);
                });
              }
              N(() => {
                ta = Ue(tn, 1, "menu not svelte-zne36e", null, ta, { go: ce().theirs }), tn.disabled = ee(), ge(tn, "title", `${e(en).name ?? ""} is in none of the selected photos`), L(wn, `Not ${e(en).name ?? ""}`);
              }), G("click", tn, () => Ie(ce().one)), w(un, tn);
            };
            U(Jn, (un) => {
              ce().one && un(In);
            });
          }
          var Jt = v(Jn, 2);
          {
            var Zt = (un) => {
              var en = _m();
              let tn;
              var ta = f(en);
              {
                var na = (wn) => {
                  var ia = fn("Wrong person");
                  w(wn, ia);
                };
                U(ta, (wn) => {
                  ce().one || wn(na);
                });
              }
              N(() => {
                tn = Ue(en, 1, "menu svelte-zne36e", null, tn, { round: ce().one, open: e(Y) === "who" }), en.disabled = ee(), ge(en, "aria-label", ce().one ? "Somebody else who is not in these" : null), ge(en, "aria-expanded", e(Y) === "who");
              }), G("click", en, yt), w(un, en);
            };
            U(Jt, (un) => {
              ce().all.length > 1 && un(Zt);
            });
          }
          var Sn = v(Jt, 2), Wa = v(Sn, 2);
          N(
            (un) => {
              L(wt, un), L(Ft, k().photos === 1 ? "photo" : "photos");
            },
            [() => ft(k().photos)]
          ), G("click", Sn, () => F()()), G("click", Wa, () => K()()), w(Pe, rt);
        }, ke = (Pe) => {
          var rt = wm(), it = v(Xe(rt), 2);
          G("click", it, () => E()(!1)), w(Pe, rt);
        };
        U(Pt, (Pe) => {
          k().photos ? Pe(kt) : Pe(ke, -1);
        });
      }
      Rn(Nt, (Pe) => Pn?.(Pe));
      var Oe = v(Nt, 2);
      {
        var Ge = (Pe) => {
          x1(Pe, {
            get x() {
              return e(ot);
            },
            get people() {
              return ce().all;
            },
            get disabled() {
              return ee();
            },
            onnot: Ie
          });
        };
        U(Oe, (Pe) => {
          e(Y) === "who" && ce().all.length && Pe(Ge);
        });
      }
      ka(1, Nt, () => js, () => ({ duration: 180 })), ka(2, Nt, () => js, () => ({ duration: 120 })), w(Ne, gt);
    };
    U(lt, (Ne) => {
      m() && !h() && Ne(Tt);
    });
  }
  N(
    (Ne) => {
      pt = Ue(at, 1, "glass lifts tally svelte-zne36e", null, pt, { paired: i().on, loading: b() }), ge(at, "aria-busy", b()), L(te, Ne), L(De, e(Se) === 1 ? "photo" : "photos"), ut = Ue(Le, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: e(Ve) });
    },
    [() => e(Se) === null ? "…" : ft(e(Se))]
  ), Ir(He, "clientWidth", (Ne) => p(Z, Ne)), w(n, we), jt();
}
qt(["click"]);
function Sm(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Mm(n, { delay: t = 0, duration: a = 400, easing: r = Sm, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", u = parseFloat(o[i]), c = s === "y" ? ["top", "bottom"] : ["left", "right"], d = c.map(
    (x) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${x[0].toUpperCase()}${x.slice(1)}`
    )
  ), b = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), m = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), _ = parseFloat(
    o[`border${d[0]}Width`]
  ), g = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (x) => `overflow: hidden;opacity: ${Math.min(x * 20, 1) * l};${i}: ${x * u}px;padding-${c[0]}: ${x * b}px;padding-${c[1]}: ${x * h}px;margin-${c[0]}: ${x * m}px;margin-${c[1]}: ${x * k}px;border-${c[0]}-width: ${x * _}px;border-${c[1]}-width: ${x * g}px;min-${i}: 0`
  };
}
var Em = /* @__PURE__ */ Vn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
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
  var r = Em(), s = f(r);
  N(() => ge(s, "d", a[t.name])), w(n, r);
}
var Tm = /* @__PURE__ */ S('<span class="n"> </span>'), Am = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), Rm = /* @__PURE__ */ S('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), Pm = /* @__PURE__ */ S('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), zm = /* @__PURE__ */ S('<p class="quiet svelte-1rx2grp">There is a newer version of this app. Open this site in Chrome to get it, and install it over this one.</p>'), Om = /* @__PURE__ */ S('<a class="item svelte-1rx2grp" href="/app" download="" data-item=""><span class="name">Get the Android app<small class="svelte-1rx2grp">It brings photos in with the app closed</small></span></a>'), Cm = /* @__PURE__ */ S('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <!> <p class="quiet svelte-1rx2grp">Kept photos open without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.</p></div>');
function Lm(n, t) {
  Dt(t, !0), _n(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [cl]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ B(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((_) => {
      const [g, x] = a[_.edge] ?? [`Up to ${_.edge} pixels`, "To zoom in further"];
      return { ..._, name: g, hint: x };
    })
  ]), s = /* @__PURE__ */ B(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ B(() => `${ea(t.keeping.done)} of ${ea(t.keeping.total)}`), l = /* @__PURE__ */ B(() => t.keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done."), i = /* @__PURE__ */ B(() => ({
    working: t.keeping.total ? `${e(o)}. ${e(l)}` : "Starting…",
    wifi: `${t.keeping.total ? `${e(o)}. ` : ""}Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: t.keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var u = Cm(), c = f(u);
  St(c, 21, () => e(r), (_) => _.edge, (_, g) => {
    var x = Am();
    let M;
    var A = f(x), O = f(A), D = v(O), R = f(D), T = v(A, 2);
    {
      var C = (I) => {
        var E = Tm(), F = f(E);
        N((K) => L(F, K), [() => ea(e(g).bytes)]), w(I, E);
      };
      U(T, (I) => {
        e(g).bytes && I(C);
      });
    }
    N(() => {
      M = Ue(x, 1, "item svelte-1rx2grp", null, M, { on: e(g).edge === t.keeping.level }), ge(x, "aria-checked", e(g).edge === t.keeping.level), L(O, e(g).name), L(R, e(g).hint);
    }), G("click", x, () => e(g).edge !== t.keeping.level && t.onkeep(e(g).edge)), w(_, x);
  });
  var d = v(c, 2);
  {
    var b = (_) => {
      var g = Pm(), x = f(g);
      {
        var M = (D) => {
          var R = Rm(), T = f(R);
          let C;
          N(() => C = Vt(T, "", C, { width: `${e(s) * 100}%` })), w(D, R);
        };
        U(x, (D) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && D(M);
        });
      }
      var A = v(x, 2), O = f(A);
      N(() => L(O, e(i))), w(_, g);
    };
    U(d, (_) => {
      t.keeping.level && e(i) && _(b);
    });
  }
  var h = v(d, 2);
  {
    var m = (_) => {
      var g = zm();
      w(_, g);
    }, k = (_) => {
      var g = Om();
      w(_, g);
    };
    U(h, (_) => {
      t.keeping.app && t.keeping.closed ? _(m) : t.keeping.app && _(k, 1);
    });
  }
  w(n, u), jt();
}
qt(["click"]);
var Nm = /* @__PURE__ */ S('<div role="dialog" tabindex="-1"><!></div>');
function Jr(n, t) {
  Dt(t, !0);
  let a = re(t, "slim", 3, !1), r = /* @__PURE__ */ X(null);
  _n(() => e(r).focus({ preventScroll: !0 }));
  function s(u, { duration: c }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return u.style.transformOrigin = `${t.from - u.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : c,
      css: (b) => {
        const h = (1 - b) ** 3;
        return `opacity: ${Math.min(1, b * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = Nm();
  let l;
  var i = f(o);
  ko(i, () => t.children), Un(o, (u) => p(r, u), () => e(r)), Rn(o, (u) => Pn?.(u)), N(() => {
    l = Ue(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ge(o, "aria-label", t.label);
  }), G("keydown", o, function(...u) {
    vl?.apply(this, u);
  }), ka(1, o, () => s, () => ({ duration: 240 })), ka(2, o, () => s, () => ({ duration: 120 })), w(n, o), jt();
}
qt(["keydown"]);
var Im = /* @__PURE__ */ S('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function Dm(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ X(!1);
  const r = /* @__PURE__ */ B(() => Fd(t.size) / 100);
  function s(_) {
    const g = uo(t.size, _);
    g !== null && t.onzoom(g);
  }
  function o(_) {
    const g = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[_.key];
    g && (_.preventDefault(), _.stopPropagation(), s(g));
  }
  var l = Im();
  let i, u;
  var c = f(l), d = f(c);
  is(d, { name: "smaller" });
  var b = v(c, 2), h = v(f(b), 4), m = v(b, 2), k = f(m);
  is(k, { name: "larger" }), N(
    (_, g) => {
      i = Ue(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), u = Vt(l, "", u, { "--at": e(r) }), c.disabled = _, ge(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), hr(h, e(r) * 100), m.disabled = g;
    },
    [
      () => uo(t.size, -1) === null,
      () => uo(t.size, 1) === null
    ]
  ), G("click", c, () => s(-1)), G("input", h, (_) => t.onzoom(Bd(_.currentTarget.valueAsNumber))), G("keydown", h, o), G("pointerdown", h, () => p(a, !0)), G("pointerup", h, () => p(a, !1)), Ot("pointercancel", h, () => p(a, !1)), G("change", h, () => p(a, !1)), G("click", m, () => s(1)), w(n, l), jt();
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
  let o = /* @__PURE__ */ _o(() => fi(s?.(), !1));
  var l = Bm(), i = f(l);
  is(i, {
    get name() {
      return t();
    }
  }), N(() => {
    ge(l, "aria-label", a()), l.disabled = e(o);
  }), G("click", l, function(...u) {
    r()?.apply(this, u);
  }), w(n, l);
}, Rc = (n, t = $t, a = $t, r = $t, s = $t) => {
  var o = Wm();
  St(o, 21, a, (l) => l.value, (l, i) => {
    var u = qm();
    let c;
    var d = f(u);
    N(() => {
      c = Ue(u, 1, "segment svelte-cmxzsd", null, c, { on: e(i).value === r() }), ge(u, "aria-checked", e(i).value === r()), L(d, e(i).label);
    }), G("click", u, () => s()(e(i).value)), w(l, u);
  }), N(() => ge(o, "aria-label", t())), w(n, o);
};
var jm = /* @__PURE__ */ S('<span class="badge svelte-cmxzsd"> </span>'), Fm = /* @__PURE__ */ S('<button aria-haspopup="dialog"><!> <!></button>'), Bm = /* @__PURE__ */ S('<button class="tool svelte-cmxzsd"><!></button>'), Hm = /* @__PURE__ */ S("<!> <!> <!>", 1), qm = /* @__PURE__ */ S('<button role="radio" data-item=""> </button>'), Wm = /* @__PURE__ */ S('<div class="segments" role="radiogroup" data-row=""></div>'), Ym = /* @__PURE__ */ S('<button aria-label="People"><!></button>'), Um = /* @__PURE__ */ S('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), Km = /* @__PURE__ */ S('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), Gm = /* @__PURE__ */ S('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Xm = /* @__PURE__ */ S('<div class="chips svelte-cmxzsd"></div>'), Vm = /* @__PURE__ */ S('<small class="svelte-cmxzsd"> </small>'), Jm = /* @__PURE__ */ S('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Zm = /* @__PURE__ */ S('<strong class="svelte-cmxzsd">Tap photos</strong>'), Qm = /* @__PURE__ */ S('<button class="word go svelte-cmxzsd">Stack</button>'), $m = /* @__PURE__ */ S('<button class="word go svelte-cmxzsd"> </button>'), e0 = /* @__PURE__ */ S('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), t0 = /* @__PURE__ */ S('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), n0 = /* @__PURE__ */ S("<!> <!> <!> <!>", 1), a0 = /* @__PURE__ */ S("<!> <!> <!> <!> <!>", 1), r0 = /* @__PURE__ */ S('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), s0 = /* @__PURE__ */ S('<button class="clear svelte-cmxzsd">Accounts</button>'), o0 = /* @__PURE__ */ S('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), l0 = /* @__PURE__ */ S('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), i0 = /* @__PURE__ */ S('<section class="svelte-cmxzsd"><!></section>'), c0 = /* @__PURE__ */ S('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), u0 = /* @__PURE__ */ S('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), d0 = /* @__PURE__ */ S('<div class="styles svelte-cmxzsd"><!></div>'), f0 = /* @__PURE__ */ S('<div class="stacks svelte-cmxzsd"><!></div>'), v0 = /* @__PURE__ */ S('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), h0 = /* @__PURE__ */ S('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function g0(n, t) {
  Dt(t, !0);
  const a = (ke, Oe = $t, Ge = $t, Pe = $t, rt) => {
    let it = /* @__PURE__ */ _o(() => fi(rt?.(), 0));
    var tt = Fm();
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
        var Ht = jm(), Wt = f(Ht);
        N(() => L(Wt, e(it))), w(At, Ht);
      };
      U(Ft, (At) => {
        e(it) && At(ht);
      });
    }
    N(() => {
      wt = Ue(tt, 1, "tool svelte-cmxzsd", null, wt, { on: e(fe) === Oe() }), ge(tt, "aria-label", Pe()), ge(tt, "aria-expanded", e(fe) === Oe());
    }), G("click", tt, (At) => yt(Oe(), At)), w(ke, tt);
  }, r = (ke) => {
    var Oe = Hm(), Ge = Xe(Oe);
    a(Ge, () => "stacks", () => "stacks", () => "Stacks");
    var Pe = v(Ge, 2);
    a(Pe, () => "zoom", () => "zoom", () => "Zoom");
    var rt = v(Pe, 2);
    ws(rt, () => e(ye) === "dark" ? "sun" : "moon", () => e(ye) === "dark" ? "White background" : "Black background", () => () => p(ye, Mi(e(ye) === "dark" ? "light" : "dark"), !0)), w(ke, Oe);
  };
  let s = re(t, "facets", 3, null), o = re(t, "filters", 19, () => ({})), l = re(t, "sort", 3, "newest"), i = re(t, "dates", 3, null), u = re(t, "stacking", 19, () => ({ on: !1, level: null })), c = re(t, "total", 3, null), d = re(t, "tiles", 3, null), b = re(t, "stacked", 3, null), h = re(t, "loading", 3, !1), m = re(t, "day", 3, null), k = re(t, "selecting", 3, !1), _ = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), g = re(t, "onfilter", 3, () => {
  }), x = re(t, "onsort", 3, () => {
  }), M = re(t, "mixes", 3, null), A = re(t, "mix", 19, () => ({})), O = re(t, "onmix", 3, () => {
  }), D = re(t, "ondates", 3, () => {
  }), R = re(t, "onstack", 3, () => {
  }), T = re(t, "onzoom", 3, () => {
  }), C = re(t, "onclear", 3, () => {
  }), I = re(t, "onday", 3, () => {
  }), E = re(t, "onleaveday", 3, () => {
  }), F = re(t, "onselecting", 3, () => {
  }), K = re(t, "oncopy", 3, () => {
  }), V = re(t, "onstackthese", 3, null), W = re(t, "ontakeout", 3, null), oe = re(t, "seeingOut", 3, !1), ce = re(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = re(t, "onnot", 3, () => {
  }), ee = re(t, "fixing", 3, !1), ue = re(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), q = re(
    t,
    "onpeople",
    3,
    null
    // the same
  ), Y = re(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), ne = re(t, "onkeep", 3, () => {
  }), Z = re(t, "onlookkeep", 3, () => {
  }), fe = /* @__PURE__ */ X(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), Se = /* @__PURE__ */ X(0), ve = null, he = /* @__PURE__ */ X(null), ye = /* @__PURE__ */ X(Yt(Si())), We = /* @__PURE__ */ X(
    !1
    // the corner's icon has opened into its words
  );
  const Q = /* @__PURE__ */ B(() => d() ?? c()), be = /* @__PURE__ */ B(() => u().on ? b() ?? 0 : 0), ie = /* @__PURE__ */ B(() => Ed(s(), o())), me = /* @__PURE__ */ B(() => Td(e(ie), o())), Ve = /* @__PURE__ */ B(() => k() && !m()), $e = (ke, Oe) => `${ft(ke)} ${ke === 1 ? Oe : Oe + "s"}`, Ke = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ce = /* @__PURE__ */ B(() => s()?.sorts ?? []), Qe = /* @__PURE__ */ B(() => e(Ce).flatMap((ke, Oe) => Oe % 2 ? [] : [
    {
      name: Ke[ke.value] ?? ke.label,
      ways: e(Ce).slice(Oe, Oe + 2)
    }
  ])), Ee = /* @__PURE__ */ B(() => e(Qe).find(({ ways: ke }) => ke.some((Oe) => Oe.value === l()))), Je = /* @__PURE__ */ B(() => e(Ce).find((ke) => ke.value === l())?.label ?? "");
  function ot(ke) {
    g()(ke.dimension, o()[ke.dimension].filter((Oe) => Oe !== ke.value));
  }
  function yt(ke, Oe) {
    ve = Oe.currentTarget;
    const { left: Ge, width: Pe } = ve.getBoundingClientRect();
    p(Se, Ge + Pe / 2), p(fe, e(fe) === ke ? "" : ke, !0);
  }
  zt(() => e(fe) ? go(() => p(fe, "")) : void 0), zt(() => e(Ve) && !e(fe) ? go(() => F()(!1)) : void 0);
  function Ie(ke) {
    ke.key !== "Escape" || !e(fe) || (p(fe, ""), ve?.focus({ preventScroll: !0 }));
  }
  function Ze() {
    e(We) && ue()(), p(We, !e(We));
  }
  zt(() => {
    if (!e(We)) return;
    const ke = setTimeout(() => p(We, !1), 5e3);
    return () => clearTimeout(ke);
  });
  function pe(ke) {
    ke.target.closest(".out") || p(We, !1), !(!e(fe) || ke.target.closest(".popover, .pill, .corner")) && (ke.preventDefault(), ke.stopPropagation(), p(fe, ""));
  }
  zt(() => {
    m()?.day, e(Ve), p(fe, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", e(fe) || e(We) ? "hidden" : "visible"));
  const we = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  _n(() => {
    const ke = document.documentElement.style, Oe = new ResizeObserver(() => ke.setProperty("--header-h", `calc(${e(he).offsetHeight}px - var(--header-top))`));
    Oe.observe(e(he));
    for (const [Ge, Pe] of Object.entries(we)) ke.setProperty(Ge, Pe);
    return () => {
      Oe.disconnect();
      for (const Ge in we) ke.removeProperty(Ge);
    };
  });
  var Te = h0();
  Ot("keydown", mn, Ie), Ot("click", mn, pe, !0);
  var je = Xe(Te);
  let at;
  var pt = f(je);
  let Rt;
  var le = f(pt), te = v(pt, 2), Ae = f(te), De = v(te, 2);
  {
    var ct = (ke) => {
      var Oe = Ym();
      let Ge;
      var Pe = f(Oe);
      is(Pe, { name: "person" }), N(() => Ge = Ue(Oe, 1, "corner svelte-cmxzsd", null, Ge, { away: e(We), beside: Y() })), G("click", Oe, () => q()()), w(ke, Oe);
    };
    U(De, (ke) => {
      q() && !m() && ke(ct);
    });
  }
  var xt = v(De, 2);
  {
    var He = (ke) => {
      var Oe = Um();
      let Ge;
      var Pe = f(Oe);
      is(Pe, { name: "keep" }), N(() => {
        Ge = Ue(Oe, 1, "corner svelte-cmxzsd", null, Ge, { away: e(We) }), ge(Oe, "aria-expanded", e(fe) === "keep");
      }), G("click", Oe, (rt) => yt("keep", rt)), w(ke, Oe);
    };
    U(xt, (ke) => {
      Y() && !m() && ke(He);
    });
  }
  var Le = v(xt, 2);
  {
    var ut = (ke) => {
      var Oe = Km();
      let Ge;
      var Pe = f(Oe);
      is(Pe, { name: "out" }), N(() => {
        Ge = Ue(Oe, 1, "out svelte-cmxzsd", null, Ge, { open: e(We) }), ge(Oe, "aria-expanded", e(We));
      }), G("click", Oe, Ze), w(ke, Oe);
    };
    U(Le, (ke) => {
      ue() && !m() && ke(ut);
    });
  }
  var mt = v(Le, 2);
  {
    var Mt = (ke) => {
      var Oe = Xm();
      St(Oe, 21, () => e(me), (Ge) => Ge.dimension + " " + Ge.value, (Ge, Pe) => {
        var rt = Gm(), it = f(rt), tt = f(it);
        N(() => {
          ge(rt, "aria-label", `Remove ${e(Pe).title ?? ""}: ${e(Pe).label ?? ""}`), L(tt, e(Pe).label);
        }), G("click", rt, () => ot(e(Pe))), w(Ge, rt);
      }), w(ke, Oe);
    };
    U(mt, (ke) => {
      e(me).length && !m() && ke(Mt);
    });
  }
  Un(je, (ke) => p(he, ke), () => e(he));
  var vt = v(je, 2);
  let J;
  var xe = f(vt);
  {
    var Be = (ke) => {
      var Oe = t0(), Ge = Xe(Oe);
      ws(Ge, () => "close", () => "Stop selecting", () => () => F()(!1));
      var Pe = v(Ge, 2), rt = f(Pe);
      {
        var it = (Ft) => {
          var ht = Jm(), At = Xe(ht), Ht = f(At), Wt = v(At, 2);
          {
            var kn = (bn) => {
              var Jn = Vm(), In = f(Jn);
              N((Jt) => L(In, Jt), [() => $e(_().stacks, "stack")]), w(bn, Jn);
            };
            U(Wt, (bn) => {
              _().stacks && bn(kn);
            });
          }
          N((bn) => L(Ht, bn), [() => $e(_().photos, "photo")]), w(Ft, ht);
        }, tt = (Ft) => {
          var ht = Zm();
          w(Ft, ht);
        };
        U(rt, (Ft) => {
          _().photos ? Ft(it) : Ft(tt, -1);
        });
      }
      var wt = v(Pe, 2);
      {
        var Bt = (Ft) => {
          var ht = e0(), At = Xe(ht);
          {
            var Ht = (Jt) => {
              a(Jt, () => "who", () => "person", () => "Who is not in these photos");
            };
            U(At, (Jt) => {
              ce().all.length && Jt(Ht);
            });
          }
          var Wt = v(At, 2), kn = v(Wt, 2);
          {
            var bn = (Jt) => {
              var Zt = Qm();
              N(() => Zt.disabled = ee()), G("click", Zt, () => V()()), w(Jt, Zt);
            };
            U(kn, (Jt) => {
              V() && Jt(bn);
            });
          }
          var Jn = v(kn, 2);
          {
            var In = (Jt) => {
              var Zt = $m(), Sn = f(Zt);
              N(() => {
                Zt.disabled = ee(), L(Sn, oe() ? "Put back" : "Take out");
              }), G("click", Zt, () => W()()), w(Jt, Zt);
            };
            U(Jn, (Jt) => {
              W() && Jt(In);
            });
          }
          G("click", Wt, () => K()()), w(Ft, ht);
        };
        U(wt, (Ft) => {
          _().photos && Ft(Bt);
        });
      }
      w(ke, Oe);
    }, et = (ke) => {
      var Oe = n0(), Ge = Xe(Oe);
      ws(Ge, () => "close", () => "Back to all photos", () => () => E()());
      var Pe = v(Ge, 2);
      ws(Pe, () => "back", () => "Previous day", () => () => I()(m().previous), () => !m().previous);
      var rt = v(Pe, 2);
      ws(rt, () => "next", () => "Next day", () => () => I()(m().next), () => !m().next);
      var it = v(rt, 2);
      r(it), w(ke, Oe);
    }, _t = (ke) => {
      var Oe = a0(), Ge = Xe(Oe);
      a(Ge, () => "filters", () => "filter", () => "Filters", () => e(me).length);
      var Pe = v(Ge, 2);
      a(Pe, () => "sort", () => "sort", () => "Sort");
      var rt = v(Pe, 2);
      {
        var it = (Bt) => {
          a(Bt, () => "mix", () => "mix", () => "Style");
        };
        U(rt, (Bt) => {
          M() && Bt(it);
        });
      }
      var tt = v(rt, 2);
      r(tt);
      var wt = v(tt, 2);
      ws(wt, () => "select", () => "Select", () => () => F()(!0)), w(ke, Oe);
    };
    U(xe, (ke) => {
      e(Ve) ? ke(Be) : m() ? ke(et, 1) : ke(_t, -1);
    });
  }
  Rn(vt, (ke) => Pn?.(ke));
  var bt = v(vt, 2);
  {
    var lt = (ke) => {
      Jr(ke, {
        label: "Filters",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          var Pe = o0(), rt = Xe(Pe), it = v(f(rt), 2);
          {
            var tt = (ht) => {
              var At = r0(), Ht = Xe(At), Wt = f(Ht), kn = v(Ht, 2);
              N((bn) => L(Wt, bn), [
                () => e(Q) === null ? "" : $e(e(Q), "photo")
              ]), G("click", kn, () => C()()), w(ht, At);
            }, wt = (ht) => {
              var At = s0();
              G("click", At, () => location.assign("/accounts")), w(ht, At);
            };
            U(it, (ht) => {
              e(me).length ? ht(tt) : ls && ht(wt, 1);
            });
          }
          var Bt = v(rt, 2), Ft = f(Bt);
          Ad(Ft, {
            get dimensions() {
              return e(ie);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return g();
            }
          }), w(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Tt = (ke) => {
      Jr(ke, {
        label: "Sort",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          var Pe = u0(), rt = v(Xe(Pe), 2), it = f(rt);
          St(it, 21, () => e(Qe), (ht) => ht.name, (ht, At) => {
            var Ht = l0();
            let Wt;
            var kn = f(Ht), bn = f(kn);
            N(() => {
              Wt = Ue(Ht, 1, "item svelte-cmxzsd", null, Wt, { on: e(At) === e(Ee) }), ge(Ht, "aria-checked", e(At) === e(Ee)), L(bn, e(At).name);
            }), G("click", Ht, () => e(At) !== e(Ee) && x()(e(At).ways[0].value)), w(ht, Ht);
          });
          var tt = v(it, 2);
          {
            var wt = (ht) => {
              var At = i0(), Ht = f(At);
              Rc(Ht, () => "Order", () => e(Ee).ways, l, x), w(ht, At);
            };
            U(tt, (ht) => {
              e(Ee) && ht(wt);
            });
          }
          var Bt = v(tt, 2);
          {
            var Ft = (ht) => {
              var At = c0(), Ht = v(f(At), 2);
              Rc(Ht, () => "Dates", () => Ri, i, D), ka(3, At, () => Mm, () => ({ duration: 200 })), w(ht, At);
            };
            U(Bt, (ht) => {
              i() !== null && ht(Ft);
            });
          }
          w(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Ne = (ke) => {
      Jr(ke, {
        label: "Style",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          var Pe = d0(), rt = f(Pe);
          zd(rt, {
            get groups() {
              return M();
            },
            get mix() {
              return A();
            },
            get onmix() {
              return O();
            }
          }), w(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, gt = (ke) => {
      Jr(ke, {
        label: "Stacks",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          var Pe = f0(), rt = f(Pe);
          {
            let it = /* @__PURE__ */ B(() => s()?.stacking), tt = /* @__PURE__ */ B(() => !h() && c() !== null && c() === d());
            Od(rt, {
              get stacking() {
                return u();
              },
              get offered() {
                return e(it);
              },
              get selected() {
                return _();
              },
              get none() {
                return e(tt);
              },
              get onstack() {
                return R();
              }
            });
          }
          w(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Nt = (ke) => {
      Jr(ke, {
        label: "Keep on this phone",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          var Pe = v0(), rt = v(Xe(Pe), 2);
          Lm(rt, {
            get keeping() {
              return Y();
            },
            get onkeep() {
              return ne();
            },
            get onlook() {
              return Z();
            }
          }), w(Oe, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Pt = (ke) => {
      Jr(ke, {
        label: "Who is not in these photos",
        get from() {
          return e(Se);
        },
        children: (Oe, Ge) => {
          Cd(Oe, {
            get people() {
              return ce().all;
            },
            get disabled() {
              return ee();
            },
            onnot: (Pe) => {
              p(fe, ""), $()(Pe);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, kt = (ke) => {
      Jr(ke, {
        label: "Zoom",
        get from() {
          return e(Se);
        },
        slim: !0,
        children: (Oe, Ge) => {
          Dm(Oe, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return T();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    U(bt, (ke) => {
      e(fe) === "filters" ? ke(lt) : e(fe) === "sort" ? ke(Tt, 1) : e(fe) === "mix" && M() ? ke(Ne, 2) : e(fe) === "stacks" ? ke(gt, 3) : e(fe) === "keep" && Y() ? ke(Nt, 4) : e(fe) === "who" && ce().all.length ? ke(Pt, 5) : e(fe) === "zoom" && ke(kt, 6);
    });
  }
  N(
    (ke, Oe) => {
      at = Ue(je, 1, "title svelte-cmxzsd", null, at, { three: q() && Y() && !m() }), ge(pt, "aria-busy", h()), Rt = Ue(pt, 1, "svelte-cmxzsd", null, Rt, { loading: h() }), L(le, ke), L(Ae, Oe), J = Ue(vt, 1, "glass pill svelte-cmxzsd", null, J, { picking: e(Ve) });
    },
    [
      () => m() ? mr(m().day, "short") : e(Q) === null ? "Photos" : $e(e(Q), "photo"),
      () => [
        m() ? e(Q) !== null && $e(e(Q), "photo") : e(Je),
        e(be) > 0 && $e(e(be), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), w(n, Te), jt();
}
qt(["click"]);
const Fi = "index.json", p0 = /^pictures-(\d+|full)$/, Bi = () => navigator.storage.getDirectory();
async function Hd() {
  const n = [];
  for await (
    const t of
    /** @type {any} */
    (await Bi()).keys()
  ) {
    const a = p0.exec(t)?.[1];
    a && n.push(vd(a));
  }
  return n;
}
async function m0(n, { create: t = !1 } = {}) {
  const a = await (await Bi()).getDirectoryHandle(`pictures-${ul(n)}`, { create: t });
  let r = [];
  try {
    r = JSON.parse(await (await (await a.getFileHandle(Fi)).getFile()).text());
  } catch {
  }
  return { folder: a, packs: r };
}
const qd = async (n) => (await Bi()).removeEntry(`pictures-${ul(n)}`, { recursive: !0 });
class Wd extends Error {
}
async function Yd(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new Wd("could not be written", { cause: r });
  }
}
const _0 = Yd, Ud = (n, t) => Yd(n, Fi, JSON.stringify(t));
async function b0(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Fi && t.add(a);
  return t;
}
async function w0(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const y0 = {
  goesOn: !0,
  can: () => !0,
  app: () => pa.version?.() ?? 1,
  // which the first does not say
  level: () => vd(pa.level()),
  choose: (n) => pa.keep(ul(n)),
  lock: () => pa.lock(),
  /** A later one sees to this itself. The first shows what it kept for the owner to whoever is signed in. */
  signedIn(n) {
    !pa.version && n && this.level() && pa.keep("0");
  },
  /** It says how far it is with `photosapp`, as `{state, done, total}`. */
  follow(n) {
    window.addEventListener("photosapp", (t) => n(
      /** @type {CustomEvent} */
      t.detail
    )), n(JSON.parse(pa.told()));
  },
  async settle() {
    pa.sync();
    for (const n of await Hd()) await qd(n);
    return null;
  }
};
function x0(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const Kd = "photos.keep", k0 = 4, S0 = 3e3, M0 = 3e7, Al = () => Math.max(0, Number(localStorage.getItem(Kd)) || 0), li = () => navigator.serviceWorker.controller?.postMessage({ kept: !0 });
async function Pc({ folder: n, packs: t }) {
  await Ud(n, t), li();
}
let E0 = 0;
async function T0({ edge: n, size: t, list: a }, r) {
  const s = await fetch(`/many/${ul(n)}/${a.join(",")}`, { signal: r });
  if (!s.ok) throw new Error(`/many ${s.status}`);
  const o = new Uint8Array(await s.arrayBuffer()), l = x0(o);
  if (l.length !== a.length) throw new Error("/many was cut short");
  const i = l.flatMap((c, d) => c ? [{ s: a[d], bytes: o.subarray(...c) }] : []);
  if (!i.length || r.aborted) return;
  const u = `${Date.now().toString(36)}-${E0++}`;
  await _0(t.folder, u, new Blob(i.map(({ bytes: c }) => c))), t.packs.push({ name: u, ids: i.map(({ s: c }) => c), sizes: i.map(({ bytes: c }) => c.length) });
}
async function A0() {
  try {
    return await navigator.wakeLock?.request("screen");
  } catch {
    return null;
  }
}
const R0 = {
  goesOn: !1,
  can: () => "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}),
  level: Al,
  app: () => /Android/.test(navigator.userAgent) ? 0 : 1 / 0,
  choose(n) {
    localStorage.setItem(Kd, String(n)), n && navigator.storage?.persist?.();
  },
  async settle({ signal: n, read: t, show: a, again: r, wifi: s }) {
    const o = Al();
    for (const d of await Hd()) d > o && await qd(d);
    if (li(), !o)
      return a({ state: "", done: 0, total: 0 }), null;
    const l = await t(n), i = [];
    let u = 0, c = 0;
    for (const { edge: d, bytes: b, photos: h } of l) {
      if (d > o || !h.length) continue;
      const { folder: m, packs: k } = await m0(d, { create: !0 }), _ = await b0(m), { good: g, missing: x } = xh(h, k.filter(({ name: O }) => _.has(O)));
      for (const { name: O } of g) _.delete(O);
      await w0(m, _), g.length < k.length && await Ud(m, g);
      const M = { folder: m, packs: g }, A = b / h.length;
      c += b, u += A * (h.length - x.length);
      for (const O of yh(x, wh(d))) i.push({ size: M, edge: d, list: O, each: A });
    }
    return li(), n.aborted || (a({ done: u, total: c, state: i.length ? "working" : "kept" }), !i.length) ? null : async (d) => {
      const b = new Set(i.map(({ size: m }) => m)), h = c - u > M0 ? await A0() : null;
      try {
        await d();
        let m = performance.now();
        const k = new AbortController(), _ = AbortSignal.any([n, k.signal]), g = async () => {
          for (let A; !_.aborted && (A = i.shift()); ) {
            if (s(), Al() !== o) return void r();
            await T0(A, _), u += A.each * A.list.length, _.aborted || a({ done: u }), !(performance.now() - m < S0) && (m = performance.now(), await Pc(A.size));
          }
        };
        let x = null;
        const M = (A) => {
          x ??= A, k.abort();
        };
        await Promise.all(Array.from({ length: k0 }, () => g().catch(M)));
        for (const A of b) await Pc(A).catch(() => {
        });
        if (x) throw x;
      } finally {
        h?.release().catch(() => {
        });
      }
      n.aborted || a({ state: "kept", done: c });
    };
  }
}, ha = pa ? y0 : R0, Po = "photos.keep.views", P0 = 3e4, z0 = 5 * 6e4, O0 = () => "serviceWorker" in navigator && "caches" in window && ha.can();
class Rl extends Error {
}
function C0({ onState: n, onSaid: t, views: a }) {
  const r = { level: ha.level(), offers: null, app: 0, state: "", done: 0, total: 0, closed: ha.goesOn };
  let s = new AbortController(), o = Promise.resolve(), l = 0, i = 0, u = !1;
  const c = (T) => {
    Object.assign(r, T), n({ ...r });
  }, d = ha.follow ? () => {
  } : c, b = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), h = () => {
    if (b()) throw new Rl();
  }, m = () => navigator.serviceWorker.controller;
  function k() {
    return new Promise((T) => {
      const { port1: C, port2: I } = new MessageChannel();
      C.onmessage = ({ data: E }) => T(E), m().postMessage({ ask: "check" }, [I]);
    });
  }
  async function _() {
    if (!m()) return;
    l = Date.now();
    const T = await k();
    if (t(T), !T.signedOut) {
      if (ha.signedIn?.(T.who), !T.offline) return x(T.mark);
      l = 0, ha.level() && r.state !== "kept" && d({ state: "offline" });
    }
  }
  async function g(T) {
    const C = await fetch("/api/pictures", { signal: T });
    if (!C.ok) throw new Error(`/api/pictures ${C.status}`);
    const I = await C.json(), E = kh(I), F = I.app?.version ?? 0;
    return c({ offers: Sh(E), app: F > ha.app() ? F : 0 }), E;
  }
  function x(T = null) {
    s.abort(), s = new AbortController(), clearTimeout(i);
    const { signal: C } = s;
    u = !1;
    const I = () => navigator.locks.request("keep", { signal: C }, () => M(C, T));
    return o = o.then(I).catch((E) => {
      if (C.aborted) return;
      const F = E instanceof Wd;
      u = E instanceof Rl, d({ state: F ? "full" : u ? "wifi" : "offline" }), !F && !u && (i = setTimeout(() => x(T), P0));
    }), o;
  }
  async function M(T, C) {
    if (T.aborted) return;
    const I = ha.level();
    c({ level: I });
    const E = await ha.settle({ signal: T, read: g, show: d, again: () => x(), wifi: h });
    if (!I || T.aborted) return;
    if (b()) {
      if (E) throw new Rl();
      u = await O(C);
      return;
    }
    const F = () => D(T, C);
    await (E ? E(F) : F());
  }
  const A = (T) => `${T} ${JSON.stringify(a().map((C) => C(null)))}`, O = async (T) => !!T && (localStorage.getItem(Po) !== A(T) || !await caches.has(mh(T)));
  async function D(T, C) {
    if (!await O(C)) return;
    localStorage.removeItem(Po);
    const I = A(C);
    for (const E of a())
      for (let F = null; ; ) {
        h();
        const K = await fetch(E(F), { signal: T, priority: "low", headers: { [_h]: "1" } });
        if (!K.ok) throw new Error(`the lists ${K.status}`);
        if (F = (await K.json()).next, !F) break;
      }
    localStorage.setItem(Po, I);
  }
  const R = () => {
    document.hidden || !navigator.onLine || (u || r.state === "offline" || r.state === "wifi" || Date.now() - l > z0) && _();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(T) {
      ha.follow ? ha.follow(c) : c({}), navigator.serviceWorker.addEventListener("message", ({ data: C }) => C.news ? _() : t(C)), document.addEventListener("visibilitychange", R), window.addEventListener("online", R), navigator.connection?.addEventListener?.("change", R), T && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, m() || await new Promise((C) => navigator.serviceWorker.addEventListener("controllerchange", C, { once: !0 })), await _();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : g().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(T) {
      return ha.choose(T), localStorage.removeItem(Po), c({ level: T }), d({ state: T ? "working" : "" }), m() && T ? _() : x();
    },
    /** After a sign-out that did not go through. */
    resume: _,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), navigator.onLine && ha.lock?.(), ha.level() > 0 && !!m();
    }
  };
}
const L0 = [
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
], zc = "That photo is no longer in the library.", Oc = "The file for that photo is not where it should be.", N0 = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": zc,
  "/api/reveal 404": zc,
  "/api/reveal 403": Oc,
  "/api/reveal 409": Oc
};
function I0(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = L0.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: N0[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function D0(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function j0(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (R) => Math.sqrt(R) * 120, easing: l = D0 } = r, i = getComputedStyle(n), u = i.transform === "none" ? "" : i.transform, [c, d] = i.transformOrigin.split(" ").map(parseFloat);
  c /= n.clientWidth, d /= n.clientHeight;
  var b = F0(n), h = n.clientWidth / a.width / b, m = n.clientHeight / a.height / b, k = t.left + t.width * c, _ = t.top + t.height * d, g = a.left + a.width * c, x = a.top + a.height * d, M = (k - g) * h, A = (_ - x) * m, O = t.width / a.width, D = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(M * M + A * A)) : o,
    easing: l,
    css: (R, T) => {
      var C = T * M, I = T * A, E = R + T * O, F = R + T * D;
      return `transform: ${u} translate(${C}px, ${I}px) scale(${E}, ${F});`;
    }
  };
}
function F0(n) {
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
const B0 = 0.92;
async function H0(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: u, value: c } = await i.read();
    if (u) break;
    o.push(c), l += c.length, t(s ? Math.min(1, l / s) * B0 : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const q0 = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, W0 = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, Y0 = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var U0 = /* @__PURE__ */ Vn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), K0 = /* @__PURE__ */ Vn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), G0 = /* @__PURE__ */ Vn('<path d="M9 5.6v4M9 12.1v.1"></path>'), X0 = /* @__PURE__ */ S('<span class="n svelte-90l7ri"> </span>'), V0 = /* @__PURE__ */ S('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), J0 = /* @__PURE__ */ S('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function Z0(n, t) {
  Dt(t, !0);
  let a = re(t, "state", 3, null), r = re(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = re(t, "pixels", 3, 0), o = re(t, "shown", 3, !1), l = re(t, "corner", 19, () => ({ x: 0, y: 0 })), i = re(t, "pinch", 3, 1);
  const u = 2 * Math.PI * 7, c = /* @__PURE__ */ B(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ B(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var b = J0();
  let h;
  var m = f(b);
  let k;
  var _ = f(m);
  {
    var g = (x) => {
      var M = V0(), A = Xe(M);
      let O;
      var D = v(f(A));
      {
        var R = (oe) => {
          var ce = U0();
          ge(ce, "stroke-dasharray", u);
          let $;
          N(() => $ = Vt(ce, "", $, {
            "stroke-dashoffset": u * (1 - (e(c) ? 1 : r() ?? 0.25))
          })), w(oe, ce);
        };
        U(D, (oe) => {
          a() !== "failed" && oe(R);
        });
      }
      var T = v(D);
      {
        var C = (oe) => {
          var ce = K0();
          w(oe, ce);
        };
        U(T, (oe) => {
          e(c) && oe(C);
        });
      }
      var I = v(T);
      {
        var E = (oe) => {
          var ce = G0();
          w(oe, ce);
        };
        U(I, (oe) => {
          a() === "failed" && oe(E);
        });
      }
      var F = v(A, 2), K = f(F), V = v(F, 2);
      {
        var W = (oe) => {
          var ce = X0(), $ = f(ce);
          N((ee) => L($, ee), [() => W0(s())]), w(oe, ce);
        };
        U(V, (oe) => {
          a() === "full" && oe(W);
        });
      }
      N(() => {
        O = Ue(A, 0, "svelte-90l7ri", null, O, { spins: a() === "loading" && r() === null }), L(K, e(d));
      }), w(x, M);
    };
    U(_, (x) => {
      o() && x(g);
    });
  }
  Rn(m, (x) => Pn?.(x)), N(() => {
    h = Vt(b, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), k = Ue(m, 1, "glass detail svelte-90l7ri", null, k, { shown: o(), here: e(c) });
  }), w(n, b), jt();
}
function Q0(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function $0(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function e_(n) {
  return { action: "remove", photos: [n.s] };
}
function t_(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function n_(n) {
  return n?.endsWith("-alone") ?? !1;
}
const a_ = 25;
function Cc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = hl(o) * a;
    s + On + l > t && (r.push([]), s = -On), r.at(-1).push(l), s += On + l;
  }
  return r;
}
function Lc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(hl)));
  const o = (d) => {
    const b = Cc(n, t, d).length;
    return b * d + On * (b - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < a_ && r < s; d++) {
    const b = (r + s) / 2;
    o(b) ? r = b : s = b;
  }
  const l = Cc(n, t, r), i = (d) => d.reduce((b, h) => b + h, 0) + On * (d.length - 1), u = (t - Math.max(...l.map(i))) / 2, c = (a - l.length * r - On * (l.length - 1)) / 2;
  return l.flatMap((d, b) => {
    let h = u;
    return d.map((m) => {
      const k = {
        x: Math.round(h),
        y: Math.round(c + b * (r + On)),
        w: Math.round(m),
        h: Math.round(r)
      };
      return h += m + On, k;
    });
  });
}
function Nc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function r_(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const $r = { scale: 1, x: 0, y: 0 }, s_ = 8, o_ = 2, l_ = 2e-3, i_ = 0.01, c_ = 33, u_ = (n, t, a) => Math.max(s_, o_ * t / (Math.max(n.w, n.h, 1) * a)), d_ = 2.5, f_ = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? c_ : 1) * (a && Math.abs(n) < 50 ? i_ : l_));
function Ic(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function lo(n, t, a, r, s) {
  return n.scale <= 1 ? $r : {
    scale: n.scale,
    x: Ic(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Ic(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function v_(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, u = a.x - (r.x + r.w / 2), c = a.y - (r.y + r.h / 2);
  return lo({ ...n, scale: l }, (u - n.x) * (1 - i), (c - n.y) * (1 - i), r, s);
}
const h_ = 8, g_ = 300, p_ = 40, m_ = 60;
function __({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, u = { x: 0, y: 0, at: 0 }, c = null;
  function d() {
    const [_, g] = [...s.values()];
    return g ? { x: (_.x + g.x) / 2, y: (_.y + g.y) / 2, gap: Math.max(1, Math.hypot(_.x - g.x, _.y - g.y)) } : _ && { ..._, gap: 0 };
  }
  function b({ pointerId: _, clientX: g, clientY: x, timeStamp: M }) {
    s.set(_, { x: g, y: x }), i = s.size > 1, l = { x: g, y: x }, u = { x: 0, y: 0, at: M }, o = d();
  }
  function h({ pointerId: _, clientX: g, clientY: x, timeStamp: M }) {
    if (!s.has(_)) return;
    if (s.set(_, { x: g, y: x }), !i) {
      if (Math.hypot(g - l.x, x - l.y) < h_) return;
      i = !0, o = d(), u.at = M;
      return;
    }
    const A = d(), [O, D] = [A.x - o.x, A.y - o.y];
    if (s.size > 1) n(A.gap / o.gap, o, O, D);
    else {
      const R = Math.max(1, M - u.at);
      u = { x: u.x * 0.3 + O / R * 0.7, y: u.y * 0.3 + D / R * 0.7, at: M }, t(O, D);
    }
    o = A;
  }
  function m({ pointerId: _, clientX: g, clientY: x, timeStamp: M }) {
    if (!s.delete(_)) return;
    if (o = d(), s.size) {
      u = { x: 0, y: 0, at: M };
      return;
    }
    if (i) {
      M - u.at < m_ && (u.x || u.y) && a(u.x, u.y);
      return;
    }
    const A = c !== null && M - c.at < g_ && Math.hypot(g - c.x, x - c.y) < p_;
    c = A ? null : { x: g, y: x, at: M }, r({ x: g, y: x }, A);
  }
  function k({ pointerId: _ }) {
    s.delete(_), i = !0, o = d();
  }
  return { down: b, move: h, up: m, cancel: k, moved: () => i };
}
const Pl = (n) => {
  var t = b_();
  w(n, t);
};
var b_ = /* @__PURE__ */ Vn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), w_ = /* @__PURE__ */ S('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), y_ = /* @__PURE__ */ S('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), x_ = /* @__PURE__ */ S('<button class="picture svelte-5g1i2z" type="button"><!></button>'), k_ = /* @__PURE__ */ S('<div class="picture svelte-5g1i2z"><!></div>'), S_ = /* @__PURE__ */ S('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), M_ = /* @__PURE__ */ S('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), E_ = /* @__PURE__ */ S('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), T_ = /* @__PURE__ */ S("<div><!> <!></div>"), A_ = /* @__PURE__ */ S('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), R_ = /* @__PURE__ */ S('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), P_ = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), z_ = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), O_ = /* @__PURE__ */ S('<button type="button" class="svelte-5g1i2z"> </button>'), C_ = /* @__PURE__ */ S('<button class="reset svelte-5g1i2z" type="button"> </button>'), L_ = /* @__PURE__ */ S('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function N_(n, t) {
  Dt(t, !0);
  const a = (ae, ze = $t, qe = $t, Et = $t) => {
    var It = y_(), Xt = Xe(It), dn = v(Xt, 2);
    let Dn;
    var or = v(dn, 2);
    {
      var Xr = (da) => {
        var vn = w_();
        N(() => ge(vn, "src", e(Ve))), Ot("load", vn, (xn) => {
          const jn = (
            /** @type {HTMLImageElement} */
            xn.currentTarget
          );
          jn.classList.add("loaded"), p(Q, Math.max(jn.naturalWidth, jn.naturalHeight), !0), p(me, q0(jn.naturalWidth, jn.naturalHeight, gd));
        }), Ot("error", vn, Be), w(da, vn);
      };
      U(or, (da) => {
        ze().id === e(ie) && e(Ve) && e($e) === e(ie) && da(Xr);
      });
    }
    N(
      (da, vn, xn) => {
        ge(Xt, "src", da), ge(Xt, "decoding", gn && !Et() ? "async" : "sync"), ge(dn, "src", vn), ge(dn, "decoding", e(q) >= 0 ? "sync" : "async"), Dn = Ue(dn, 1, "svelte-5g1i2z", null, Dn, xn);
      },
      [
        () => Es(ze().s),
        () => Xo(ze().s, Math.max(qe().w, qe().h) * devicePixelRatio),
        () => ({ loaded: e(oe).has(ze().id) })
      ]
    ), Ot("load", dn, () => p(oe, new Set(e(oe)).add(ze().id), !0)), w(ae, It);
  };
  let r = re(t, "frames", 19, () => []), s = re(t, "cover", 3, null), o = re(t, "origin", 3, null), l = re(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = re(t, "caption", 3, async () => null), u = re(t, "onsameday", 3, null), c = re(t, "name", 3, null), d = re(t, "onfix", 3, () => {
  }), b = re(t, "fixing", 3, !1), h = re(t, "still", 3, !1), m = re(t, "back", 3, !1), k = re(t, "forward", 3, !1), _ = re(t, "onstep", 3, () => {
  }), g = re(t, "onreveal", 3, null), x = re(t, "ontakeout", 3, null), M = re(t, "seeingOut", 3, !1), A = re(t, "onclose", 3, () => {
  }), O = /* @__PURE__ */ X(Yt(document.documentElement.clientWidth)), D = /* @__PURE__ */ X(Yt(document.documentElement.clientHeight));
  const R = 84, T = 44, C = /* @__PURE__ */ B(() => e(O) < 640), I = /* @__PURE__ */ B(() => e(C) ? 64 : 28), E = /* @__PURE__ */ B(() => e(C) ? 12 : 72), F = /* @__PURE__ */ B(() => r().length > 1), K = /* @__PURE__ */ B(() => e(F) ? `${r().length} photos in this stack` : "One photo"), V = /* @__PURE__ */ B(() => r().findIndex((ae) => ae.id === s()));
  let W = /* @__PURE__ */ X(null), oe = /* @__PURE__ */ X(Yt(/* @__PURE__ */ new Set()));
  const ce = /* @__PURE__ */ B(() => Math.max(0, e(O) - e(E) * 2)), $ = /* @__PURE__ */ B(() => Math.max(0, e(D) - e(I) - R)), ee = /* @__PURE__ */ B(() => Lc(r(), e(ce), e($)));
  let ue = /* @__PURE__ */ X(null);
  const q = /* @__PURE__ */ B(() => r_(r(), e(ue))), Y = /* @__PURE__ */ B(() => e(ee).map((ae, ze) => ze === e(q) ? Lc([r()[ze]], e(ce), e($))[0] : ae)), ne = /* @__PURE__ */ B(() => e(q) >= 0 ? `${e(q) + 1} of ${r().length}` : `${r().length} photos`), Z = /* @__PURE__ */ B(() => r()[e(q) >= 0 ? e(q) : Math.max(0, e(V))]), fe = 200, Se = 500, ve = /* @__PURE__ */ B(() => e(F) ? e(q) : 0);
  let he = /* @__PURE__ */ X($r), ye = /* @__PURE__ */ X(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), We = /* @__PURE__ */ X(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), Q = /* @__PURE__ */ X(
    0
    // the longer side of the photograph at its own size, once it is here
  ), be = /* @__PURE__ */ X(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ie = /* @__PURE__ */ X(null), me = /* @__PURE__ */ X(
    { state: null }
    // what has become of that one, for `Detail`
  ), Ve = /* @__PURE__ */ X(null), $e = /* @__PURE__ */ X(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Ke = /* @__PURE__ */ B(() => ({ w: e(O), h: e(D) })), Ce = (ae) => ({
    ...e(Y)[ae],
    x: e(Y)[ae].x + e(E),
    y: e(Y)[ae].y + e(I)
  });
  function Qe(ae) {
    e(ve) < 0 || e(Wt) || (ae.preventDefault(), !e(be) && (Ge(), At(), Ee(f_(ae), { x: ae.clientX, y: ae.clientY })));
  }
  function Ee(ae, ze) {
    const qe = Ce(e(ve)), Et = u_(qe, e(Le) === e(ie) ? e(Q) : 0, devicePixelRatio);
    p(he, v_(e(he), ae, ze, qe, e(Ke), Et)), e(Le) === e(ie) && e(me).state === "failed" && performance.now() - xe > vt && mi(J);
  }
  const Je = 300, ot = 300;
  let yt = 1, Ie = null, Ze = !1, pe = 0, we = 0, Te = 0, je = !1, at = !1, pt = /* @__PURE__ */ X(
    !1
    // a double tap's change of size is seen to happen
  );
  const Rt = __({
    onpinch(ae, ze, qe, Et) {
      if (e(Wt) || e(ye) > 1.01) return;
      if (e(ve) >= 0) {
        const dn = Ce(e(ve)), Dn = Ie && {
          x: dn.x + dn.w / 2 + e(he).x + Ie.x * dn.w * e(he).scale,
          y: dn.y + dn.h / 2 + e(he).y + Ie.y * dn.h * e(he).scale
        };
        Ee(ae, Dn ?? ze), p(he, lo(e(he), qe, Et, dn, e(Ke)));
        return;
      }
      if (yt *= ae, yt < 1.06) return;
      const It = ut(ze), Xt = Ce(It);
      Ie = {
        x: (ze.x - Xt.x) / Xt.w - 0.5,
        y: (ze.y - Xt.y) / Xt.h - 0.5
      }, it(It, !1);
    },
    onpan(ae, ze) {
      e(ve) >= 0 && e(ye) <= 1.01 && p(he, lo(e(he), ae, ze, Ce(e(ve)), e(Ke)));
    },
    onthrow(ae, ze) {
      if (e(ve) < 0 || e(he).scale <= 1 || Nt()) return;
      let qe = performance.now();
      const Et = (It) => {
        const Xt = Math.min(Math.max(It - qe, 0), 32);
        if (qe = It, Te = 0, e(ve) < 0 || e(Wt)) return;
        const dn = e(he);
        if (p(he, lo(e(he), ae * Xt, ze * Xt, Ce(e(ve)), e(Ke))), Xt && e(
          he
          // at its edge
        ).x === dn.x && e(he).y === dn.y) return;
        const Dn = Math.exp(-Xt / ot);
        [ae, ze] = [ae * Dn, ze * Dn], Math.hypot(ae, ze) > 0.03 && (Te = requestAnimationFrame(Et));
      };
      Te = requestAnimationFrame(Et);
    },
    ontap(ae, ze) {
      if (Ze) return Zt();
      !ze || e(ve) < 0 || e(Wt) || e(ye) > 1.01 || (pe = performance.now() + Je, Ge(), p(pt, !Nt()), e(he).scale > 1 ? p(he, $r) : Ee(d_, ae));
    }
  });
  function le() {
    cancelAnimationFrame(Te), Te = 0, clearTimeout(we);
  }
  function te(ae) {
    ae.target.closest(".lane, .actions, .tools") || (je = Te !== 0, le(), p(pt, !1), yt = 1, Ie = null, Ze = !ae.target.closest(".frame"), Rt.down(ae));
  }
  function Ae(ae) {
    if (ae.pointerType !== "touch") return He();
    Rt.up(ae), (Rt.moved() || je) && (pe = performance.now() + Je);
  }
  function De(ae, ze) {
    performance.now() < pe || (ae !== e(q) ? it(ae, ze.detail === 0) : at && ze.detail !== 0 ? (clearTimeout(we), we = setTimeout(() => e(q) >= 0 && !e(Wt) && tt(), Je)) : tt());
  }
  function ct(ae) {
    e(he).scale <= 1 || p(be, { x: ae.clientX, y: ae.clientY, gone: !1 }, !0);
  }
  function xt(ae) {
    if (!e(be)) return;
    const [ze, qe] = [ae.clientX - e(be).x, ae.clientY - e(be).y];
    !e(be).gone && Math.hypot(ze, qe) < 4 || (p(he, lo(e(he), ze, qe, Ce(e(ve)), e(Ke))), p(be, { x: ae.clientX, y: ae.clientY, gone: !0 }, !0));
  }
  function He() {
    if (e(be)?.gone) {
      const ae = (ze) => ze.stopPropagation();
      window.addEventListener("click", ae, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", ae, { capture: !0 }));
    }
    p(be, null);
  }
  const Le = /* @__PURE__ */ B(() => r()[e(ve)]?.id);
  zt(() => {
    e(Le), p(he, $r), p(be, null), p(pt, !1), le(), pn(() => e(me).state) === "loading" && p(ie, null);
  });
  function ut({ x: ae, y: ze }) {
    const qe = (Et) => {
      const It = Ce(Et);
      return Math.hypot(It.x + It.w / 2 - ae, It.y + It.h / 2 - ze);
    };
    return r().reduce((Et, It, Xt) => qe(Xt) < qe(Et) ? Xt : Et, 0);
  }
  const mt = () => !gn || Y0(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), Mt = /* @__PURE__ */ B(() => {
    const ae = e(he).scale * e(ye);
    if (e(Wt) || ae <= 1.01 && (e(ve) < 0 || !mt())) return null;
    const { x: ze, y: qe } = e(We), Et = window.visualViewport, It = e(ve) < 0 ? ut({ x: ze + Et.width / 2, y: qe + Et.height / 2 }) : e(ve);
    return e(Y)[It] && Eh(Math.max(e(Y)[It].w, e(Y)[It].h) * devicePixelRatio * ae) ? r()[It].id : null;
  });
  zt(() => {
    const ae = e(Mt) ?? (e(ve) >= 0 && !e(Wt) && mt() ? e(Le) : null);
    if (!ae) return;
    const ze = setTimeout(() => p(ie, ae, !0), e(Mt) ? fe : Se);
    return () => clearTimeout(ze);
  }), zt(() => {
    e(Mt) && p($e, e(Mt), !0);
  });
  const vt = 1e3;
  let J = /* @__PURE__ */ X(0), xe = 0;
  function Be() {
    xe = performance.now(), p(me, { state: "failed" });
  }
  zt(() => {
    e(J);
    const ae = e(ie), ze = pn(() => r().find((It) => It.id === ae)?.s);
    if (p(Q, 0), p(me, { state: null }), !ze) return;
    const qe = new AbortController();
    let Et = null;
    return p(me, { state: "loading", share: null }), H0(Th(ze), (It) => !qe.signal.aborted && p(me, { state: "loading", share: It }), qe.signal).then((It) => {
      qe.signal.aborted || (It ? p(Ve, Et = URL.createObjectURL(It), !0) : p(me, { state: "most" }));
    }).catch(() => qe.signal.aborted || Be()), () => {
      qe.abort(), p(Ve, null), Et && URL.revokeObjectURL(Et);
    };
  }), _n(() => {
    const ae = window.visualViewport, ze = () => {
      e(ye) !== ae.scale && At(), p(ye, ae.scale, !0), p(We, { x: ae.offsetLeft, y: ae.offsetTop });
    };
    ze();
    for (const qe of ["resize", "scroll"]) ae.addEventListener(qe, ze);
    return () => {
      for (const qe of ["resize", "scroll"]) ae.removeEventListener(qe, ze);
    };
  });
  function et(ae, ze, qe) {
    const Et = ae.id === s() || qe === e(q) ? o() : l().get(ae.id);
    return Et ? Nc(
      {
        x: Et.left - e(E),
        y: Et.top - e(bt) - e(I),
        w: Et.width,
        h: Et.height
      },
      ze
    ) : null;
  }
  let _t = window.scrollY, bt = /* @__PURE__ */ X(0);
  zt(() => {
    o(), _t = window.scrollY;
  });
  let lt = /* @__PURE__ */ X(null);
  const Tt = /* @__PURE__ */ B(() => e(Z)?.id);
  zt(() => {
    const ae = e(Tt);
    let ze = !0;
    const qe = setTimeout(
      async () => {
        const Et = await i()(ae);
        ze && p(lt, Et, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(qe);
    };
  });
  const Ne = 220, gt = 110, Nt = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Pt = /* @__PURE__ */ X(null), kt = null, ke = 0;
  const Oe = (ae) => e(W)?.querySelectorAll(".frame")[ae];
  function Ge() {
    kt?.cancel(), kt = null, p(Pt, null);
  }
  async function Pe(ae, ze) {
    const qe = e(W).querySelector(".frames").getBoundingClientRect(), Et = Oe(ae).getBoundingClientRect();
    if (Ge(), p(ue, ze, !0), Nt() || (p(Pt, r()[ae].id, !0), await Nr(), !e(
      W
      // closed meanwhile
    ))) return;
    const It = {
      x: Et.left - qe.left,
      y: Et.top - qe.top,
      w: Et.width,
      h: Et.height
    }, Xt = Oe(ae)?.animate({ transform: [Nc(It, e(Y)[ae]) ?? "none", "none"] }, {
      duration: Ne,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Xt) return Ge();
    kt = Xt, Xt.onfinish = () => kt === Xt && Ge();
  }
  let rt = !1;
  function it(ae, ze) {
    e(Wt) || (rt = ze, Pe(ae, { id: r()[ae].id, at: ae }), e(W).focus({ preventScroll: !0 }));
  }
  async function tt() {
    const ae = e(q);
    p(he, $r), await Pe(ae, null), rt && e(W) && Oe(ae)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function wt(ae) {
    const ze = e(q) + ae;
    ze < 0 || ze >= r().length || (Ge(), p(ue, { id: r()[ze].id, at: ze }, !0));
  }
  zt(() => {
    e(q), r().length < 2 && p(ue, null), Nr().then(() => {
      document.activeElement === document.body && e(W)?.focus({ preventScroll: !0 });
    });
  });
  const Bt = 1600;
  let Ft = /* @__PURE__ */ X(!1), ht = 0;
  function At() {
    p(Ft, !1), clearTimeout(ht), ht = setTimeout(() => p(Ft, !0), Bt);
  }
  const Ht = 220;
  let Wt = /* @__PURE__ */ X(!1), kn = 0;
  const bn = 2400, Jn = /* @__PURE__ */ B(() => e(me).state !== null && e(me).state !== "loading");
  let In = /* @__PURE__ */ X(!1);
  zt(() => {
    if (!e(Jn)) return;
    p(In, !0);
    const ae = setTimeout(() => p(In, !1), bn);
    return () => {
      clearTimeout(ae), p(In, !1);
    };
  });
  const Jt = /* @__PURE__ */ B(() => e(me).state !== null && e(he).scale * e(ye) > 1.01 && !e(Wt) && (e(ve) < 0 || e(Le) === e(ie)) && (!e(Jn) || e(In) || !e(Ft)));
  function Zt() {
    e(Wt) || (Ge(), p(he, $r), p(bt, window.scrollY - _t), p(Wt, !0), kn = setTimeout(A(), Ht));
  }
  function Sn(ae, ze = !1) {
    if (e(Wt)) return;
    if (e(q) < 0) {
      _()(ae, ze);
      return;
    }
    const qe = performance.now();
    ze && qe - ke < gt || (ke = qe, wt(ae));
  }
  function Wa(ae) {
    const ze = [...e(W).querySelectorAll("button:not(:disabled)")].filter((It) => It.checkVisibility({ visibilityProperty: !0 })), qe = ze.indexOf(document.activeElement), Et = qe >= 0 || document.activeElement === e(W);
    (ae.shiftKey ? qe > 0 : Et && qe < ze.length - 1) || (ae.preventDefault(), ze.at(ae.shiftKey ? -1 : 0)?.focus());
  }
  function un(ae) {
    if (!(ae.altKey || ae.ctrlKey || ae.metaKey)) {
      if (ae.key === "Tab") {
        Wa(ae);
        return;
      }
      if (ae.key === "Escape") {
        e(he).scale > 1 ? p(he, $r) : e(q) >= 0 && !e(Wt) ? tt() : Zt();
        return;
      }
      if ((ae.key === "Enter" || ae.key === " ") && ae.target === e(W)) {
        if (ae.preventDefault(), ae.repeat || !e(F)) return;
        e(q) >= 0 ? tt() : it(Math.max(0, e(V)), !1);
        return;
      }
      ae.key !== "ArrowLeft" && ae.key !== "ArrowRight" || (ae.preventDefault(), Sn(ae.key === "ArrowLeft" ? -1 : 1, ae.repeat));
    }
  }
  function en(ae) {
    if (!(ae.button !== 0 || !e(W).contains(ae.target))) {
      if (at = ae.pointerType === "touch", at) return te(ae);
      ae.target.closest(".frame.near") && ct(ae), ae.target.closest(".frame, .lane, .actions") || Zt();
    }
  }
  _n(() => go(Zt)), zt(() => e(q) >= 0 ? go(() => !e(Wt) && tt()) : void 0), _n(() => (e(W)?.focus(), At(), () => {
    kt?.cancel(), le(), clearTimeout(ht), clearTimeout(kn);
  }));
  var tn = L_();
  Ot("keydown", mn, un), Ot("pointerdown", mn, en), Ot("pointermove", mn, (ae) => (At(), ae.pointerType === "touch" ? Rt.move(ae) : xt(ae))), Ot("pointerup", mn, Ae), Ot("pointercancel", mn, (ae) => (Rt.cancel(ae), He()));
  let ta, na;
  var wn = f(tn);
  let ia, ar;
  St(wn, 31, r, (ae) => ae.id, (ae, ze, qe) => {
    var Et = T_();
    let It, Xt;
    var dn = f(Et);
    {
      var Dn = (vn) => {
        var xn = x_(), jn = f(xn);
        a(jn, () => e(ze), () => e(Y)[e(qe)], () => e(qe) === e(V)), N(() => ge(xn, "aria-label", e(qe) === e(q) ? "Back to the whole stack" : `Enlarge photo ${e(qe) + 1} of ${r().length}${e(qe) === e(V) ? ", the cover" : ""}`)), G("click", xn, (lr) => De(e(qe), lr)), w(vn, xn);
      }, or = (vn) => {
        var xn = k_(), jn = f(xn);
        a(jn, () => e(ze), () => e(Y)[e(qe)], () => !0), w(vn, xn);
      };
      U(dn, (vn) => {
        e(F) ? vn(Dn) : vn(or, -1);
      });
    }
    var Xr = v(dn, 2);
    {
      var da = (vn) => {
        var xn = E_();
        let jn;
        var lr = f(xn);
        {
          var Vr = (Ma) => {
            var y = S_(), P = f(y);
            Pl(P), w(Ma, y);
          }, Ks = (Ma) => {
            var y = M_(), P = f(y);
            Pl(P), G("click", y, () => d()("cover", e(ze))), w(Ma, y);
          };
          U(lr, (Ma) => {
            e(qe) === e(V) ? Ma(Vr) : Ma(Ks, -1);
          });
        }
        var Er = v(lr, 2);
        N(() => jn = Ue(xn, 1, "tools svelte-5g1i2z", null, jn, {
          small: e(Y)[e(qe)].w < 264,
          tiny: e(Y)[e(qe)].w < 130
        })), G("click", Er, () => d()("remove", e(ze))), w(vn, xn);
      };
      U(Xr, (vn) => {
        e(F) && c() && vn(da);
      });
    }
    N(
      (vn, xn) => {
        It = Ue(Et, 1, "frame svelte-5g1i2z", null, It, vn), Xt = Vt(Et, "", Xt, xn);
      },
      [
        () => ({
          cover: e(qe) === e(V),
          large: e(qe) === e(q),
          top: e(ze).id === e(Pt),
          near: e(qe) === e(ve) && e(he).scale > 1,
          eased: e(qe) === e(ve) && e(pt),
          held: e(qe) === e(ve) && e(be) !== null,
          flies: e(qe) === e(V) || l().has(e(ze).id) || e(Wt) && e(qe) === e(q)
        }),
        () => ({
          left: `${e(Y)[e(qe)].x ?? ""}px`,
          top: `${e(Y)[e(qe)].y ?? ""}px`,
          width: `${e(Y)[e(qe)].w ?? ""}px`,
          height: `${e(Y)[e(qe)].h ?? ""}px`,
          "--flight": et(e(ze), e(Y)[e(qe)], e(qe)),
          scale: e(qe) === e(ve) && e(he).scale > 1 ? e(he).scale : null,
          translate: e(qe) === e(ve) && e(he).scale > 1 ? `${e(he).x}px ${e(he).y}px` : null
        })
      ]
    ), Lv(Et, () => j0, () => ({ duration: e(q) >= 0 || Nt() ? 0 : 220 })), w(ae, Et);
  });
  var Kn = v(wn, 2);
  let Fe;
  var _a = f(Kn);
  {
    var jr = (ae) => {
      var ze = A_(), qe = f(ze);
      N(() => L(qe, e(ne))), w(ae, ze);
    };
    U(_a, (ae) => {
      e(F) && ae(jr);
    });
  }
  var Fr = v(_a, 2), kr = f(Fr), ca = v(Fr, 2);
  {
    var Br = (ae) => {
      var ze = R_(), qe = Xe(ze);
      let Et;
      var It = f(qe);
      Pl(It);
      var Xt = v(It, 1, !0), dn = v(qe, 2), Dn = f(dn);
      N(() => {
        Et = Ue(qe, 1, "crown svelte-5g1i2z", null, Et, { on: e(q) === e(V) }), ge(qe, "aria-disabled", e(q) === e(V)), L(Xt, e(q) === e(V) ? "Cover" : "Make cover"), L(Dn, e(C) ? "Take out" : "Take out of stack");
      }), G("click", qe, () => e(q) !== e(V) && d()("cover", e(Z))), G("click", dn, () => d()("remove", e(Z))), w(ae, ze);
    }, Sr = (ae) => {
      var ze = P_(), qe = v(f(ze)), Et = f(qe);
      N(
        (It) => {
          ze.disabled = !e(lt)?.day, L(Et, It);
        },
        [() => e(lt)?.day ? ft(e(lt).count) : ""]
      ), G("click", ze, () => u()(s())), w(ae, ze);
    };
    U(ca, (ae) => {
      e(q) >= 0 && c() ? ae(Br) : u() && ae(Sr, 1);
    });
  }
  var rr = v(ca, 2);
  {
    var ms = (ae) => {
      var ze = z_();
      N(() => ge(ze, "title", e(F) && e(q) < 0 ? "Show the cover in its folder" : null)), G("click", ze, () => g()(e(Z))), w(ae, ze);
    };
    U(rr, (ae) => {
      g() && !(e(C) && e(q) >= 0) && ae(ms);
    });
  }
  var Hr = v(rr, 2);
  {
    var qr = (ae) => {
      var ze = O_(), qe = f(ze);
      N(() => L(qe, M() ? "Put back" : "Take out")), G("click", ze, () => x()(e(Z))), w(ae, ze);
    };
    U(Hr, (ae) => {
      x() && (!e(F) || e(q) >= 0) && ae(qr);
    });
  }
  var sr = v(Hr, 2);
  {
    var Wr = (ae) => {
      var ze = C_(), qe = f(ze);
      N(() => L(qe, e(F) ? "Reset stack" : "Put back in stack")), G("click", ze, () => d()("reset")), w(ae, ze);
    }, Us = /* @__PURE__ */ B(() => e(q) < 0 && c() && (e(F) || n_(c())));
    U(sr, (ae) => {
      e(Us) && ae(Wr);
    });
  }
  Rn(Kn, (ae) => Pn?.(ae));
  var Yr = v(Kn, 2);
  Z0(Yr, Gv(() => e(me), {
    get shown() {
      return e(Jt);
    },
    get corner() {
      return e(We);
    },
    get pinch() {
      return e(ye);
    }
  }));
  var Ya = v(Yr, 2);
  let Sa, Ur;
  var ua = f(Ya);
  Rn(ua, (ae) => Pn?.(ae));
  var Mr = v(Ya, 2);
  let Kr, Gr;
  var nn = f(Mr);
  Rn(nn, (ae) => Pn?.(ae));
  var Na = v(Mr, 2);
  let Zn;
  var Ua = f(Na);
  Rn(Ua, (ae) => Pn?.(ae)), Un(tn, (ae) => p(W, ae), () => e(W)), N(
    (ae) => {
      ta = Ue(tn, 1, "glass pane svelte-5g1i2z", null, ta, {
        resting: e(Ft),
        leaving: e(Wt),
        still: h(),
        fixing: b()
      }), ge(tn, "aria-label", e(K)), na = Vt(tn, "", na, {
        "--leave": "220ms",
        "touch-action": e(ye) > 1.01 ? "auto" : "none"
      }), ia = Ue(wn, 1, "frames svelte-5g1i2z", null, ia, { one: e(q) >= 0, moving: e(Pt) !== null }), ar = Vt(wn, "", ar, { inset: `${e(I) ?? ""}px ${e(E) ?? ""}px 84px` }), Fe = Ue(Kn, 1, "glass actions svelte-5g1i2z", null, Fe, { narrow: e(C) }), L(kr, ae), Sa = Ue(Ya, 1, "lane svelte-5g1i2z", null, Sa, { narrow: e(C) }), Ur = Vt(Ya, "", Ur, {
        width: "44px",
        left: `${(e(C) ? e(E) : (e(E) - T) / 2) ?? ""}px`
      }), ge(ua, "title", `${e(q) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ge(ua, "aria-label", e(q) >= 0 ? "Previous in this stack" : "Previous"), ua.disabled = e(q) >= 0 ? e(q) === 0 : !m(), Kr = Ue(Mr, 1, "lane svelte-5g1i2z", null, Kr, { narrow: e(C) }), Gr = Vt(Mr, "", Gr, {
        width: "44px",
        right: `${(e(C) ? e(E) : (e(E) - T) / 2) ?? ""}px`
      }), ge(nn, "title", `${e(q) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ge(nn, "aria-label", e(q) >= 0 ? "Next in this stack" : "Next"), nn.disabled = e(q) >= 0 ? e(q) === r().length - 1 : !k(), Zn = Vt(Na, "", Zn, {
        width: "44px",
        right: `${(e(C) ? e(E) : (e(E) - T) / 2) ?? ""}px`
      }), ge(Ua, "title", e(q) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(lt)?.day ? mr(e(lt).day, e(C) ? "short" : "long") : ""
    ]
  ), Ot("wheel", tn, Qe), G("click", ua, () => Sn(-1)), G("click", nn, () => Sn(1)), G("click", Ua, Zt), Ir(tn, "clientWidth", (ae) => p(O, ae)), Ir(tn, "clientHeight", (ae) => p(D, ae)), w(n, tn), jt();
}
qt(["click"]);
var I_ = /* @__PURE__ */ S('<span class="err svelte-uzy12d"> </span>'), D_ = /* @__PURE__ */ S('<span class="muted svelte-uzy12d"> </span>'), j_ = /* @__PURE__ */ S(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), F_ = /* @__PURE__ */ S('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function B_(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ X(null), r = /* @__PURE__ */ X(!1), s = /* @__PURE__ */ X(null);
  async function o() {
    p(r, !0), p(s, null);
    try {
      p(a, await Ut.probe(), !0);
    } catch (h) {
      p(s, String(h), !0);
    } finally {
      p(r, !1);
    }
  }
  var l = F_(), i = f(l), u = f(i), c = v(i, 2);
  {
    var d = (h) => {
      var m = I_(), k = f(m);
      N(() => L(k, e(s))), w(h, m);
    }, b = (h) => {
      var m = $n(), k = Xe(m);
      {
        var _ = (x) => {
          var M = D_(), A = f(M);
          N(
            (O) => L(A, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${O ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), w(x, M);
        }, g = (x) => {
          var M = j_(), A = f(M), O = f(A), D = v(A, 2), R = f(D);
          N(
            (T) => {
              L(O, T), L(R, e(a).command);
            },
            [() => ft(e(a).worklist)]
          ), w(x, M);
        };
        U(k, (x) => {
          e(a).worklist === 0 ? x(_) : x(g, -1);
        });
      }
      w(h, m);
    };
    U(c, (h) => {
      e(s) ? h(d) : e(a) && h(b, 1);
    });
  }
  N(() => {
    i.disabled = e(r), L(u, e(r) ? "Checking…" : "Check for unmeasured files");
  }), G("click", i, o), w(n, l), jt();
}
qt(["click"]);
var H_ = /* @__PURE__ */ S("<button> </button>"), q_ = /* @__PURE__ */ S('<p class="bad svelte-1xjbga"> </p>'), W_ = /* @__PURE__ */ S('<p class="muted svelte-1xjbga"> </p>'), Y_ = /* @__PURE__ */ Vn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), U_ = /* @__PURE__ */ Vn('<path d="m4 4 8 8M12 4l-8 8"></path>'), K_ = /* @__PURE__ */ Vn('<circle cx="8" cy="8"></circle>'), G_ = /* @__PURE__ */ S('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), X_ = /* @__PURE__ */ S('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), V_ = /* @__PURE__ */ S(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), J_ = /* @__PURE__ */ S('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function Z_(n, t) {
  Dt(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ X(null), s = /* @__PURE__ */ X(!1), o = /* @__PURE__ */ X(null), l = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(null);
  const u = /* @__PURE__ */ B(() => e(r)?.state === "running"), c = /* @__PURE__ */ B(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ B(() => e(r)?.steps.find((Z) => Z.state === "failed"));
  zt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function b() {
    try {
      const Z = await Ut.rebuildStatus();
      p(r, Z, !0), p(o, null), Z.state === "done" && Z.started_at !== e(i) && (p(i, Z.started_at, !0), t.oncomplete?.());
    } catch (Z) {
      p(o, String(Z), !0);
    }
  }
  _n(() => {
    b();
  }), zt(() => {
    if (!e(u)) return;
    const Z = setInterval(b, 700);
    return () => clearInterval(Z);
  });
  async function h() {
    p(s, !0), p(o, null);
    try {
      p(r, await Ut.rebuild(), !0);
    } catch (Z) {
      p(o, String(Z), !0);
    }
  }
  var m = J_(), k = Xe(m), _ = f(k), g = f(_), x = v(_, 2);
  {
    var M = (Z) => {
      var fe = H_();
      let Se;
      var ve = f(fe);
      N(() => {
        Se = Ue(fe, 1, "link svelte-1xjbga", null, Se, { bad: e(r).state === "failed" }), L(ve, e(u) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), G("click", fe, () => p(s, !0)), w(Z, fe);
    };
    U(x, (Z) => {
      e(r) && e(r).state !== "idle" && Z(M);
    });
  }
  var A = v(k, 2), O = f(A), D = f(O), R = f(D), T = v(D, 2);
  {
    var C = (Z) => {
      var fe = q_(), Se = f(fe);
      N(() => L(Se, e(o))), w(Z, fe);
    };
    U(T, (Z) => {
      e(o) && Z(C);
    });
  }
  var I = v(T, 2), E = f(I);
  {
    var F = (Z) => {
      var fe = fn();
      N(() => L(fe, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), w(Z, fe);
    }, K = (Z) => {
      var fe = fn("The grid now matches your rules.");
      w(Z, fe);
    }, V = (Z) => {
      var fe = fn("This can take a few minutes. You can close this and it carries on.");
      w(Z, fe);
    };
    U(E, (Z) => {
      e(r)?.state === "failed" ? Z(F) : e(r)?.state === "done" ? Z(K, 1) : e(u) && Z(V, 2);
    });
  }
  var W = v(I, 2);
  {
    var oe = (Z) => {
      var fe = W_(), Se = f(fe);
      N(() => L(Se, e(r).error)), w(Z, fe);
    };
    U(W, (Z) => {
      e(r)?.state === "failed" && Z(oe);
    });
  }
  var ce = v(W, 2);
  St(ce, 21, () => e(r)?.steps ?? [], ja, (Z, fe) => {
    var Se = X_(), ve = f(Se), he = f(ve), ye = f(he);
    {
      var We = (Je) => {
        var ot = Y_();
        w(Je, ot);
      }, Q = (Je) => {
        var ot = U_();
        w(Je, ot);
      }, be = (Je) => {
        var ot = K_();
        N(() => ge(ot, "r", e(fe).state === "running" ? 4 : 2)), w(Je, ot);
      };
      U(ye, (Je) => {
        e(fe).state === "done" ? Je(We) : e(fe).state === "failed" ? Je(Q, 1) : Je(be, -1);
      });
    }
    var ie = v(ve, 2), me = f(ie), Ve = v(me), $e = f(Ve), Ke = v(ie, 2), Ce = f(Ke), Qe = v(Ke, 2);
    {
      var Ee = (Je) => {
        var ot = G_(), yt = v(f(ot), 2), Ie = f(yt);
        N(
          (Ze) => {
            ot.open = e(fe).state === "failed", L(Ie, Ze);
          },
          [() => e(fe).log.join(`
`)]
        ), w(Je, ot);
      };
      U(Qe, (Je) => {
        e(fe).log.length && Je(Ee);
      });
    }
    N(() => {
      Ue(Se, 1, il(e(fe).state), "svelte-1xjbga"), L(me, a[e(fe).name] ?? e(fe).name), L($e, `, ${e(fe).state ?? ""}`), L(Ce, e(fe).seconds === null ? "" : e(fe).seconds + " s");
    }), w(Z, Se);
  });
  var $ = v(ce, 2);
  {
    var ee = (Z) => {
      var fe = V_(), Se = v(f(fe), 6), ve = f(Se);
      N(() => L(ve, `python -m photolib.restore_state ${e(c) ?? ""}`)), w(Z, fe);
    };
    U($, (Z) => {
      e(c) && Z(ee);
    });
  }
  var ue = v($, 2), q = f(ue), Y = f(q), ne = v(q, 2);
  ol(ne, !0), Un(A, (Z) => p(l, Z), () => e(l)), N(() => {
    _.disabled = e(u), L(g, e(u) ? "Applying…" : "Apply to grid"), L(R, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), L(Y, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), G("click", _, h), Ot("close", A, () => p(s, !1)), G("click", A, (Z) => Z.target === e(l) && p(s, !1)), G("click", ne, () => p(s, !1)), w(n, m), jt();
}
qt(["click"]);
var Q_ = /* @__PURE__ */ S('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Dc = /* @__PURE__ */ S("<option> </option>"), $_ = /* @__PURE__ */ S('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), eb = /* @__PURE__ */ S('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function tb(n, t) {
  Dt(t, !0);
  let a = re(t, "candidate", 3, null), r = re(t, "saving", 3, !1), s = re(t, "counts", 3, null), o = re(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), b = /* @__PURE__ */ B(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ B(() => !!a() && a().op !== "is null"), m = /* @__PURE__ */ B(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ B(() => {
    if (!s())
      return o() ? "Counting…" : e(m) ? "Excludes these files." : "Keeps these files.";
    const O = s().candidate_excluded_paths - s().excluded_paths, D = ea(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!O) return "Changes nothing with your current rules.";
    const R = `${ft(Math.abs(O))} ${Math.abs(O) === 1 ? "file" : "files"} (${D})`;
    return O > 0 ? `Excludes ${R} more.` : `Brings back ${R}.`;
  });
  function _(O, D) {
    const R = { ...a(), [O]: D };
    if (O === "column") {
      const T = i[D] ?? ["="];
      T.includes(R.op) || (R.op = T[0]), R.value = d.has(D) ? 0 : "";
    }
    O === "op" && D === "is null" && (R.value = null), O === "value" && d.has(R.column) && (R.value = Number(D) || 0), t.onedit(R);
  }
  var g = $n(), x = Xe(g);
  {
    var M = (O) => {
      var D = Q_(), R = f(D), T = f(R), C = v(R, 2);
      N((I) => L(T, `Showing ${I ?? ""}.`), [() => Zo(a()).toLowerCase()]), G("click", C, function(...I) {
        t.onclear?.apply(this, I);
      }), w(O, D);
    }, A = (O) => {
      var D = eb(), R = f(D), T = f(R), C = f(T);
      C.value = C.__value = "exclude";
      var I = v(C);
      I.value = I.__value = "include";
      var E;
      Ao(T);
      var F = v(T, 2);
      St(F, 21, () => l, ja, (Q, be) => {
        var ie = Dc(), me = f(ie), Ve = {};
        N(() => {
          L(me, u[e(be)]), Ve !== (Ve = e(be)) && (ie.value = (ie.__value = e(be)) ?? "");
        }), w(Q, ie);
      });
      var K;
      Ao(F);
      var V = v(F, 2);
      St(V, 21, () => e(b), ja, (Q, be) => {
        var ie = Dc(), me = f(ie), Ve = {};
        N(() => {
          L(me, c[e(be)]), Ve !== (Ve = e(be)) && (ie.value = (ie.__value = e(be)) ?? "");
        }), w(Q, ie);
      });
      var W;
      Ao(V);
      var oe = v(V, 2);
      {
        var ce = (Q) => {
          var be = $_();
          N(() => hr(be, a().value ?? "")), G("input", be, (ie) => _("value", ie.currentTarget.value)), w(Q, be);
        };
        U(oe, (Q) => {
          e(h) && Q(ce);
        });
      }
      var $ = v(oe, 2), ee = f($);
      ee.value = ee.__value = "end";
      var ue = v(ee);
      ue.value = ue.__value = "0";
      var q;
      Ao($);
      var Y = v(R, 2), ne = f(Y), Z = f(ne), fe = f(Z), Se = v(Z, 2), ve = f(Se), he = v(ne, 2), ye = f(he), We = v(he, 2);
      N(
        (Q, be, ie) => {
          E !== (E = a().decision ?? "exclude") && (T.value = (T.__value = a().decision ?? "exclude") ?? "", ro(T, a().decision ?? "exclude")), K !== (K = a().column) && (F.value = (F.__value = a().column) ?? "", ro(F, a().column)), W !== (W = a().op) && (V.value = (V.__value = a().op) ?? "", ro(V, a().op)), q !== (q = Q) && ($.value = ($.__value = Q) ?? "", ro($, Q)), L(fe, e(k)), ge(Se, "title", be), L(ve, ie), he.disabled = r(), L(ye, r() ? "Saving…" : e(m) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => jp(a()),
          () => Zo(a())
        ]
      ), G("change", T, (Q) => _("decision", Q.currentTarget.value)), G("change", F, (Q) => _("column", Q.currentTarget.value)), G("change", V, (Q) => _("op", Q.currentTarget.value)), G("change", $, (Q) => _("at", Q.currentTarget.value)), G("click", he, function(...Q) {
        t.onconfirm?.apply(this, Q);
      }), G("click", We, function(...Q) {
        t.onclear?.apply(this, Q);
      }), w(O, D);
    };
    U(x, (O) => {
      a() && t.screen.rule === !1 ? O(M) : a() && O(A, 1);
    });
  }
  w(n, g), jt();
}
qt(["click", "change", "input"]);
var nb = /* @__PURE__ */ S('<span class="svelte-aof9c2"> </span>'), ab = /* @__PURE__ */ S('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), rb = /* @__PURE__ */ S('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), sb = /* @__PURE__ */ S('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function ob(n, t) {
  Dt(t, !0);
  let a = re(t, "rules", 19, () => []), r = re(t, "unmatched", 3, null), s = re(t, "busy", 3, !1);
  var o = sb(), l = f(o), i = v(f(l));
  {
    var u = (_) => {
      var g = nb(), x = f(g);
      N(() => L(x, a().length)), w(_, g);
    };
    U(i, (_) => {
      a().length && _(u);
    });
  }
  var c = v(l, 2), d = f(c), b = v(c, 2), h = f(b);
  St(h, 19, a, (_) => _.id, (_, g, x) => {
    var M = ab(), A = f(M), O = f(A), D = v(A, 2), R = f(D), T = v(D, 2);
    let C;
    var I = f(T), E = v(T, 2), F = f(E), K = v(E, 2), V = f(K), W = v(V, 2), oe = v(W, 2);
    N(
      (ce, $, ee) => {
        L(O, e(x) + 1), ge(D, "title", e(g).predicate), L(R, ce), C = Ue(T, 1, "dec svelte-aof9c2", null, C, { exclude: e(g).decision === "exclude" }), L(I, e(g).decision === "exclude" ? "Exclude" : "Keep"), L(F, `${$ ?? ""} files · ${ee ?? ""}`), V.disabled = s() || e(x) === 0, ge(V, "aria-label", `Move rule ${e(x) + 1} up`), W.disabled = s() || e(x) === a().length - 1, ge(W, "aria-label", `Move rule ${e(x) + 1} down`), oe.disabled = s(), ge(oe, "aria-label", `Delete rule ${e(x) + 1}`);
      },
      [
        () => Zo(e(g).term),
        () => ft(e(g).paths),
        () => ea(e(g).bytes)
      ]
    ), G("click", V, () => t.onmove(e(g), e(x) - 1)), G("click", W, () => t.onmove(e(g), e(x) + 1)), G("click", oe, () => t.ondelete(e(g))), w(_, M);
  });
  var m = v(h, 2);
  {
    var k = (_) => {
      var g = rb(), x = v(f(g), 6), M = f(x);
      N((A, O) => L(M, `${A ?? ""} files · ${O ?? ""}`), [
        () => ft(r().paths),
        () => ea(r().bytes)
      ]), w(_, g);
    };
    U(m, (_) => {
      r() && _(k);
    });
  }
  N(() => L(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), w(n, o), jt();
}
qt(["click"]);
function el(n) {
  return n.k ?? n.s;
}
function ys(n) {
  const t = n.m ?? [n];
  return {
    key: el(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function lb(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || ib(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function ib(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function jc(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function zl(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function cb(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function ub(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${Gd(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function Gd(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function db(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return ub(n) + `
` + a;
}
function fb() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const u = (c) => Wn(n[c.from]) !== Wn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, d, b, h, m = null, k = !1, _ = Ys) {
      (!(d === r && b === s && m === o && k === l && _ === i) || c[0] !== n[0] || c.length < a) && (t = [], a = 0, r = d, s = b, o = m, l = k, i = _), n = c, !(r <= 0) && (a = Bo(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(c) {
      const d = Gn(t, c, c);
      if (!d) return;
      const b = t[d[0]];
      return u(b) ? null : Dr(n, b.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((c) => !u(c)).flatMap(
      (c) => (c.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[Xd(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const d = Gn(t, c, c);
      if (!d) return -1;
      const b = t[d[0]];
      return (b.top < c ? t[d[0] + 1] ?? b : b).from;
    },
    step: (c, d, b, h) => vb({ rows: t, items: n, width: r, look: s }, c, d, b, h)
  };
}
function Xd(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function vb({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const u = n[n.length - 1].to - 1, c = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: u }[o];
  if (c !== void 0) return { at: Math.max(0, Math.min(u, c)), goal: null };
  const d = Xd(n, s);
  let b;
  if (o === "ArrowUp") b = d - 1;
  else if (o === "ArrowDown") b = d + 1;
  else if (o === "PageUp") b = Math.min(d - 1, g(n[d].top - l));
  else if (o === "PageDown") b = Math.max(d + 1, g(n[d].top + l));
  else return null;
  const h = _r(n[d], t, a, r)[s - n[d].from], m = i ?? h.x + h.w / 2;
  if (b < 0 || b >= n.length) return { at: s, goal: m };
  const k = (x) => Math.max(x.x - m, m - x.x - x.w, 0);
  return { at: _r(n[b], t, a, r).reduce(
    (x, M) => k(M) < k(x) ? M : x
  ).index, goal: m };
  function g(x) {
    return Gn(n, x, x)[0];
  }
}
function hb(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: _, top: g }, x) => {
    if (!_) return;
    const M = _.slice(0, 4);
    s.at(-1)?.year !== M && s.push({ year: M, held: [] }), s.at(-1).held.push({ day: _, top: g, end: Math.max(g, Math.min(t, n[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((_) => _.held), l = o[0].day > o.at(-1).day, i = s.length;
  let u = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), c = Math.min(36, Math.floor((a - 12 * u) / i));
  const d = c >= 14;
  d || (u = 14, c = Math.min(36, a / i));
  const b = d ? s.find((_) => _.year === r) ?? s[0] : null, h = i * c + (d ? 12 * u : 0) - Math.max(0, c - u);
  let m = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((_) => {
    const g = { year: _.year, y: m, tall: c + (_ === b ? 12 * u : 0), slots: Array(12).fill(null) }, x = _ === b ? u : Math.max(0, c - u) / 12;
    for (const M of _.held) {
      const A = Number(M.day.slice(5, 7)) - 1, O = l ? 11 - A : A;
      g.slots[O] = { ...M, y: m + u + O * x, tall: x };
    }
    return m += g.tall, g;
  }), pitch: u, named: d, newest: l };
}
function Ol({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var gb = /* @__PURE__ */ S("<b> </b>"), pb = /* @__PURE__ */ S("<div><span> </span> <!></div>"), mb = /* @__PURE__ */ S('<div role="presentation" aria-hidden="true"></div>');
function _b(n, t) {
  Dt(t, !0);
  let a = re(t, "months", 19, () => []), r = re(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ X(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ X(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ X(
    null
    // the pointer, down the edge
  ), u = /* @__PURE__ */ X(!1), c = /* @__PURE__ */ X(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ X(
    null
    // the year that is open
  );
  const b = /* @__PURE__ */ B(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ B(() => hb(a(), e(b), e(l), e(d))), m = /* @__PURE__ */ B(() => e(h).rungs), k = /* @__PURE__ */ B(() => e(i) === null || !e(m).length ? null : Ol(e(h), e(i))), _ = /* @__PURE__ */ B(() => {
    const F = Array.from({ length: 12 }, (K, V) => ag(`2001-${String(V + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? F.reverse() : F;
  });
  zt(() => {
    const F = e(o)?.slice(0, 4);
    if (e(u) || !F) return;
    const K = setTimeout(() => p(d, F, !0), s);
    return () => clearTimeout(K);
  });
  let g = null;
  zt(() => {
    r() || !a().length || (g = null, pn(M));
  });
  function x({ day: F, top: K }) {
    window.scrollTo(0, K), g = { day: F, y: window.scrollY }, M();
  }
  function M() {
    g?.y !== window.scrollY && (g = null);
    const F = g ? g.day : t.dayAt(window.scrollY);
    F !== void 0 && F?.slice(0, 7) !== e(o)?.slice(0, 7) && p(o, F, !0), e(o) && p(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), _n(() => (window.addEventListener("scroll", M, { passive: !0 }), () => window.removeEventListener("scroll", M)));
  const A = (F) => Math.max(0, Math.min(e(l), F.clientY - F.currentTarget.getBoundingClientRect().top));
  function O(F) {
    F.button !== 0 || !e(m).length || (F.preventDefault(), F.currentTarget.setPointerCapture(F.pointerId), p(u, !0), p(i, A(F), !0), x(Ol(e(h), e(i))));
  }
  function D(F) {
    const K = e(i);
    p(i, A(F), !0), e(u) && e(i) !== K && x(Ol(e(h), e(i)));
  }
  function R(F) {
    p(u, !1), p(i, null), F.pointerType !== "mouse" && p(c, !1);
  }
  function T() {
    e(u) || (p(c, !1), p(i, null));
  }
  var C = mb();
  let I, E;
  St(C, 21, () => a().length > 1 ? e(m) : [], (F) => F.year, (F, K) => {
    const V = /* @__PURE__ */ B(() => e(o)?.startsWith(e(K).year));
    var W = pb();
    let oe, ce;
    var $ = f(W);
    let ee;
    var ue = f($), q = v($, 2);
    St(q, 17, () => e(K).slots, ja, (Y, ne, Z) => {
      var fe = gb();
      let Se;
      Vt(fe, "", {}, { "--slot": Z + 1 });
      var ve = f(fe);
      N(
        (he) => {
          Se = Ue(fe, 1, "svelte-13u5rpl", null, Se, he), L(ve, e(ne) ? e(_)[Z] : "");
        },
        [
          () => ({
            none: !e(ne),
            here: e(V) && e(ne)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ne) && e(ne).day === e(k)?.day
          })
        ]
      ), w(Y, fe);
    }), N(
      (Y, ne) => {
        oe = Ue(W, 1, "rung svelte-13u5rpl", null, oe, { open: e(h).named && e(K).year === e(d) }), ce = Vt(W, "", ce, { "--y": `${e(K).y ?? ""}px` }), ee = Ue($, 1, "svelte-13u5rpl", null, ee, Y), L(ue, ne);
      },
      [
        () => ({
          here: e(V),
          aim: e(k)?.day.startsWith(e(K).year)
        }),
        () => e(K).year.slice(2)
      ]
    ), w(F, W);
  }), N(() => {
    I = Ue(C, 1, "edge svelte-13u5rpl", null, I, { using: e(c) }), ge(C, "hidden", r()), E = Vt(C, "", E, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Ot("pointerenter", C, () => p(c, !0)), G("pointerdown", C, O), G("pointermove", C, D), G("pointerup", C, R), Ot("pointercancel", C, R), Ot("pointerleave", C, T), Ir(C, "clientHeight", (F) => p(l, F)), w(n, C), jt();
}
qt(["pointerdown", "pointermove", "pointerup"]);
const rs = 640, bb = rs * rs / 2, ur = 32, Fc = 24, Bc = 8, wb = 3, yb = 15e3, xb = 2, kb = 4, Sb = 80;
function Mb(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), c = [], d = [];
  let b = [], h = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), _ = 0, g = 0, x = 0, M = 0, A = !1, O = !1;
  function D(K) {
    if (!O) {
      b = K.slice(0, ur * (A ? s.length : Fc)), h = new Set(b);
      for (let V = b.length - 1; V >= 0; V--) {
        const W = o.get(b[V]);
        W !== void 0 && (o.delete(b[V]), o.set(b[V], W));
      }
      R();
    }
  }
  function R() {
    const K = performance.now();
    for (; !O && x < wb && c.length < Bc * 2; ) {
      const V = [];
      for (const W of b)
        if (!(o.has(W) || i.has(W) || K - (u.get(W) ?? -1 / 0) < yb) && V.push(W) === Bc)
          break;
      if (!V.length) return;
      for (const W of V) i.add(W);
      T(V);
    }
  }
  async function T(K) {
    x++;
    try {
      const V = await fetch("/g?l=" + K.join("."));
      if (!V.ok) throw new Error(String(V.status));
      const W = new Uint8Array(await V.arrayBuffer());
      let oe = K.length;
      K.forEach((ce, $) => {
        if (W[$] !== 1) {
          u.set(ce, performance.now()), i.delete(ce);
          return;
        }
        c.push({ hash: ce, data: W.subarray(oe, oe += bb) });
      });
    } catch {
      for (const V of K)
        u.set(V, performance.now()), i.delete(V);
    }
    x--, !O && (c.length && !M && (M = requestAnimationFrame(E)), R());
  }
  function C() {
    for (; !A; ) I();
    if (l.length) return l.pop();
    for (const [K, V] of o)
      if (!(h.has(K) || m.has(K)))
        return o.delete(K), V;
    return null;
  }
  function I() {
    const K = n.createTexture();
    if (n.bindTexture(r, K), n.texStorage3D(r, 1, t, rs, rs, ur), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(K), A = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const V = s.push(K) * ur - ur;
    for (let W = ur - 1; W >= 0; W--) l.push(V + W);
    A = s.length === Fc;
  }
  function E() {
    if (M = 0, O) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const K = performance.now() + 2;
    for (; c.length && d.length < kb && performance.now() < K; ) {
      for (let V = 0; V < xb && c.length; ) {
        const { hash: W, data: oe } = c.shift();
        if (i.delete(W), !h.has(W)) continue;
        const ce = C();
        if (ce === null) {
          u.set(W, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(ce / ur)]), n.compressedTexSubImage3D(r, 0, 0, 0, ce % ur, rs, rs, 1, t, oe), o.set(W, ce), k.add(W), V++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    c.length && (M = requestAnimationFrame(E)), k.size && !g && (g = setTimeout(F, Math.max(0, _ + Sb - performance.now()))), R();
  }
  function F() {
    g = 0, _ = performance.now();
    const K = k;
    k = /* @__PURE__ */ new Set(), a(K);
  }
  return {
    SIDE: rs,
    want: D,
    /** Where a photograph's is, or null. */
    find(K) {
      const V = o.get(K);
      return V === void 0 ? null : { texture: s[Math.floor(V / ur)], layer: V % ur };
    },
    /** These stay where they are until something else is pinned. */
    pin(K) {
      m = K;
    },
    stop() {
      O = !0, cancelAnimationFrame(M), clearTimeout(g), c.length = 0, o.clear();
    }
  };
}
const Rr = 256, Hc = Rr * Rr / 2, Eb = 0.9, xs = 256, Tb = 128, Ab = 64, qc = 2, Rb = 2, Pb = 5e3, zb = 8, Ob = 16, Cb = 4, Lb = 5, Wc = 1, Yc = [4, 4, 4, 4, 3, 2], Cl = 21, Hi = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, Nb = 12, Ib = `#version 300 es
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
}`, Db = `#version 300 es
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
function ii(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function Uc(n, t, { x: a, y: r, w: s, h: o }) {
  return Ii(n, t, s, o).map(({ rest: l }) => {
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
const ci = (n) => n > Rr * Eb;
function jb(n, t, a, r, s) {
  const o = s ? a - t * (1 + Wc) : t * Wc;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function Fb(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, Ib], [n.FRAGMENT_SHADER, Db]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function Bb(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? Fb(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, u = r.getParameter(r.MAX_TEXTURE_SIZE), c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set(), h = [];
  let m = 0, k = !1, _ = !1;
  r.useProgram(o);
  const g = (Ie) => r.getUniformLocation(o, Ie), x = g("size"), M = g("from"), A = g("to"), O = g("turn"), D = g("spread"), R = g("side"), T = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, T);
  for (const Ie of Yc.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const C = Mb(r, l, (Ie) => {
    for (const Ze of Ie) ye.has(Ze) && (Q = !0);
    Q && t.arrived();
  }), I = [];
  let E = 0, F = !1, K = 0, V = 0;
  function W() {
    for (; !_ && !k && !F && E < qc && E + I.length < qc + Rb; ) {
      const Ie = t.next(Ab);
      if (!Ie.length) break;
      for (const Ze of Ie) d.add(Ze);
      ce(Ie);
    }
    _ || E || I.length || (b.size && !k && !V && K < zb && (V = setTimeout(oe, Pb * 2 ** Math.min(K++, 4))), t.idle());
  }
  function oe() {
    clearTimeout(V), V = 0, F = !1;
    for (const Ie of b) d.delete(Ie);
    b.clear(), W();
  }
  async function ce(Ie) {
    E++;
    try {
      const Ze = await fetch("/g?s=" + Ie.join("."));
      if (!Ze.ok) throw new Error(String(Ze.status));
      const pe = new Uint8Array(await Ze.arrayBuffer()), we = Ie.filter((Te, je) => pe[je] === 1);
      we.length && (I.push({ hashes: we, data: pe.subarray(Ie.length) }), K = 0), Ie.forEach((Te, je) => pe[je] === 1 || b.add(Te));
    } catch {
      for (const Ze of Ie) b.add(Ze);
      F = !0;
    }
    E--, !_ && (I.length && ue(), W());
  }
  const $ = [];
  let ee = 0;
  function ue() {
    !ee && !_ && (ee = requestAnimationFrame(q));
  }
  function q() {
    if (ee = 0, _) return;
    for (; $.length && r.getSyncParameter($[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync($.shift());
    const Ie = performance.now() + 2;
    let Ze = !1;
    for (; I.length && !k && $.length < Cb && performance.now() < Ie; ) {
      const pe = I[0], we = m % xs;
      if (we === 0 && !Y()) break;
      const Te = Math.min(Ob, pe.hashes.length, xs - we);
      r.bindTexture(i, h[Math.floor(m / xs)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        we,
        Rr,
        Rr,
        Te,
        l,
        pe.data.subarray(0, Te * Hc)
      );
      for (const je of pe.hashes.splice(0, Te))
        c.set(je, m++), he.has(je) && (Q = !0);
      pe.data = pe.data.subarray(Te * Hc), pe.hashes.length || I.shift(), $.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Ze = !0;
    }
    k && (I.length = 0), Ze && t.arrived(), I.length && ue(), W();
  }
  function Y() {
    if (h.length >= Tb)
      return k = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Rr, Rr, xs), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ie), !0);
  }
  let ne = 0, Z = 0, fe = 0, Se = 0, ve = !0;
  const he = /* @__PURE__ */ new Set(), ye = /* @__PURE__ */ new Set();
  let We = /* @__PURE__ */ new Set(), Q = !1, be = "";
  function ie() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === be && !ve) return !1;
    be = Ie;
    const { rim: Ze, ink: pe, drops: we, shine: Te, dim: je } = Hi[be];
    return r.uniform1f(g("px"), Se), r.uniform4fv(g("rim"), Ze), r.uniform3fv(g("shadow"), pe), r.uniform3fv(g("drops"), we), r.uniform1f(g("shine"), Te), r.uniform1f(g("dim"), je), !0;
  }
  function me(Ie, Ze, pe) {
    Ze === Z && Ie === fe && pe === Se || (Z = Ze, fe = Ie, Se = pe, a.width = Math.round(Ie * pe), a.height = Math.round(Ze * pe), a.style.width = Ie + "px", a.style.height = Ze + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(x, a.width, a.height), ve = !0);
  }
  function Ve({ rows: Ie, items: Ze, width: pe, look: we, top: Te, upward: je, vh: at, whole: pt, between: Rt }) {
    if (_ || pe <= 0) return;
    const le = window.devicePixelRatio || 1, te = Math.min(at * Lb, Math.ceil(pt), Math.floor(u / le));
    if (a.hidden = te <= 0, a.hidden) return;
    me(pe, te, le), ie() && (ve = !0);
    const Ae = jb(Te, at, Z, pt, je), De = Te - ne < at * (je ? 2 : 0.25) && ne > 0 || ne + Z - Te - at < at * (je ? 0.25 : 2) && ne + Z < pt;
    if (!ve && (!De || Ae === ne)) return;
    ve = !1, ne = Ae, a.style.transform = "translateY(" + ne + "px)";
    const ct = [], xt = Rt(ne, ne + Z);
    for (let Le = xt ? xt[0] : 0; xt && Le <= xt[1]; Le++) {
      const { top: ut, height: mt } = Ie[Le];
      for (const { index: Mt, x: vt, w: J, dy: xe } of _r(Ie[Le], Ze, pe, we)) {
        const Be = { x: vt, y: ut + xe, w: J, h: mt - xe };
        ct.push({ index: Mt, a: Be, b: Be, fade: 0 });
      }
    }
    const He = $e(ct, Ze, we, ne, ne);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, T), r.bufferData(r.ARRAY_BUFFER, He.data, r.STREAM_DRAW), Ke(He);
  }
  function $e(Ie, Ze, pe, we, Te) {
    const je = Se;
    he.clear(), ye.clear(), We = /* @__PURE__ */ new Set(), Q = !1;
    const at = [[], []];
    let pt = 0;
    const Rt = (De, ct, xt, He, Le, ut, mt) => {
      let Mt = c.get(De.s);
      Mt === void 0 && (he.add(De.s), Mt = c.get(ct.s), De = ct);
      let vt = Mt === void 0 ? null : h[Math.floor(Mt / xs)], J = Mt === void 0 ? -1 : Mt % xs;
      const xe = ci(Math.max(He.w, He.h, Le.w, Le.h) * je);
      if (ut <= 0 && (xe || Mt === void 0)) {
        const Ne = C.find(De.s);
        Ne && ({ texture: vt, layer: J } = Ne), xe && (Ne ? We : ye).add(De.s);
      }
      const [Be, et] = ii(De, He.w, He.h), [_t, bt] = He === Le ? [Be, et] : ii(De, Le.w, Le.h), lt = at[mt ? 0 : 1][Math.max(0, ut)] ??= /* @__PURE__ */ new Map();
      let Tt = lt.get(vt);
      Tt || lt.set(vt, Tt = []), Tt.push(
        He.x * je,
        (He.y - we) * je,
        He.w * je,
        He.h * je,
        Le.x * je,
        (Le.y - Te) * je,
        Le.w * je,
        Le.h * je,
        Be,
        et,
        _t,
        bt,
        J,
        (ut < 0 ? 3 : 5) * je,
        ut,
        mt,
        xt[0],
        xt[1],
        xt[2],
        Math.min(He.shown ?? He.h, He.h) * je,
        Math.min(Le.shown ?? Le.h, Le.h) * je
      ), pt++;
    };
    for (const { index: De, a: ct, b: xt, fade: He } of Ie) {
      const Le = Ze[De], ut = c.has(Le.s) ? [0, 0, 0] : t.colour(Le);
      if (!ut) {
        he.add(Le.s);
        continue;
      }
      const mt = oo(pe, Le);
      if (Rt(Le, Le, ut, ct, xt, mt.length ? 0 : -1, He), !mt.length) continue;
      const Mt = Uc(pe, mt.length, ct), vt = ct === xt ? Mt : Uc(pe, mt.length, xt);
      mt.forEach((J, xe) => Rt(J, Le, ut, Mt[xe], vt[xe], xe + 1, He));
    }
    for (const De of at) De.reverse();
    const le = new Float32Array(pt * Cl);
    let te = 0;
    for (const De of at.flat())
      for (const ct of De?.values() ?? [])
        le.set(ct, te), te += ct.length;
    const Ae = at.map(
      (De) => De.filter(Boolean).map(
        (ct) => [...ct].map(([xt, He]) => ({ texture: xt, floats: He.length }))
      )
    );
    return { data: le, passes: Ae };
  }
  function Ke({ passes: Ie }) {
    let Ze = 0;
    for (const pe of Ie)
      for (const we of pe) {
        pe.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(D, Nb * Se), Ce(Ze, we.reduce((Te, { floats: je }) => Te + je, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(D, 0);
        for (const { texture: Te, floats: je } of we)
          r.bindTexture(i, Te), r.uniform1f(R, h.includes(Te) ? Rr : C.SIDE), Ce(Ze, je), Ze += je;
      }
  }
  function Ce(Ie, Ze) {
    let pe = Ie * 4;
    Yc.forEach((we, Te) => {
      r.vertexAttribPointer(Te, we, r.FLOAT, !1, Cl * 4, pe), pe += we * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Ze / Cl);
  }
  const Qe = r.createBuffer();
  let Ee = null;
  function Je(Ie, Ze, pe, { width: we, top: Te, vh: je }) {
    if (_) return;
    const at = window.devicePixelRatio || 1;
    a.hidden = !1, me(we, Math.max(Z, je), at), (Te < ne || Te + je > ne + Z) && (ne = Te < ne ? Te : Te + je - Z, a.style.transform = "translateY(" + ne + "px)"), ie(), ve = !0, r.bindBuffer(r.ARRAY_BUFFER, Qe), (Ee?.near !== Ie.near || Q) && (Ee = { near: Ie.near, set: $e(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Ee.set.data, r.STATIC_DRAW), C.pin(We)), r.uniform1f(M, (Ze[0] + Te - ne) * at), r.uniform1f(A, (Ze[1] + Te - ne) * at), r.uniform1f(O, pe), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ne + Z - Te - je) * at), a.width, Math.ceil(je * at) + 1), Ke(Ee.set), r.disable(r.SCISSOR_TEST);
  }
  function ot() {
    Ee = null, C.pin(/* @__PURE__ */ new Set()), r.uniform1f(M, 0), r.uniform1f(O, 0), ve = !0;
  }
  function yt() {
    _ = !0, clearTimeout(V), cancelAnimationFrame(ee), I.length = 0, c.clear(), C.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    _ || (yt(), t.lost());
  }), n.prepend(a), {
    paint: Ve,
    glide: Je,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ot,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => c.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: C.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => We.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      K = 0, F ? oe() : W();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ve = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return Q && (ve = !0), Q;
    },
    destroy() {
      yt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const zn = 8, es = 18, Ar = 5, tl = 24, Hb = 3, qb = 380, Kc = 50, Wb = 16, Vd = (n, t, a) => n + (t - n) * a;
function Ll(n, t, a, r, s = () => 0) {
  return Ii(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const u = Vd(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: u + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Os = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, Gc = /* @__PURE__ */ new Map();
function Yb(n, t) {
  const a = `${n} ${t}`;
  let r = Gc.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Hi[n];
  r = document.createElement("canvas"), r.width = Math.round((tl * 2 + 1) * t), r.height = Math.round((zn * 2 + es + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const u = (c) => {
    i.beginPath(), i.roundRect(zn - c, zn - c, tl * 2 + 1 - (zn - c) * 2, 200, Ar + c);
  };
  u(0), i.fillStyle = Os(o);
  for (const [c, d, b] of [l.slice(3), l.slice(0, 3)])
    b && (i.shadowColor = Os(o, b), i.shadowOffsetY = c * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", u(1), i.fillStyle = Os(s, s[3]), i.fill(), Gc.set(a, r), r;
}
function Ub({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, u = !1;
  const c = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set();
  let h = 0;
  function m(R) {
    R && c.add(R), h ||= requestAnimationFrame((T) => {
      h = 0;
      for (const E of d) E.draw(T);
      const C = performance.now() + Hb, I = [...c].map((E) => ({ one: E, near: a(E.el) }));
      I.sort((E, F) => Number(F.near) - Number(E.near));
      for (const { one: E, near: F } of I) {
        if (!F && performance.now() > C) break;
        c.delete(E), E.draw(T);
      }
      (c.size || d.size) && m();
    });
  }
  function k(R, T) {
    s.set(R, T), s.size > r && s.delete(s.keys().next().value);
  }
  function _(R) {
    const T = o.get(R);
    o.delete(R);
    for (const C of T ?? []) C.came(R);
  }
  function g() {
    if (i || u || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return u = !0, null;
    }
    return i.onmessage = ({ data: R }) => {
      for (const [T, C] of R)
        C ? k(T, C) : o.has(T) && x(T), s.has(T) && _(T);
    }, i.onerror = () => {
      u = !0, i = null;
      for (const R of [...o.keys()])
        x(R), s.has(R) && _(R);
    }, i;
  }
  function x(R) {
    if (l.has(R)) return;
    const T = new Image();
    if (T.fetchPriority = "low", T.src = n(R), T.complete && T.naturalWidth) {
      k(R, T);
      return;
    }
    l.set(R, T);
    const C = (I) => {
      l.get(R) === T && (l.delete(R), I && k(R, T), _(R));
    };
    T.decode().then(() => C(!0), () => C(!1));
  }
  function M(R) {
    const T = s.get(R);
    return T ? (s.delete(R), s.set(R, T), !0) : !1;
  }
  function A(R, T, C = null) {
    let I = R.filter((F) => !M(F));
    const E = I.length && C ? g() : null;
    E || I.forEach(x), I = I.filter((F) => !s.has(F));
    for (const F of I)
      o.has(F) || o.set(F, /* @__PURE__ */ new Set()), o.get(F).add(T);
    return E && E.postMessage({ need: I, list: C() }), I;
  }
  function O(R, T) {
    const C = o.get(R);
    C?.delete(T), !(!C || C.size) && (o.delete(R), l.get(R)?.removeAttribute("src"), l.delete(R));
  }
  function D() {
    const R = document.createElement("canvas");
    R.className = "deck", R.setAttribute("aria-hidden", "true"), R.hidden = !0;
    const T = R.getContext("2d", { willReadFrequently: !0 }), C = /* @__PURE__ */ new Set();
    let I = null, E = !1, F = 0, K = 0, V = [], W = [];
    const oe = { el: R, came: ce, draw: $ };
    function ce(q) {
      C.delete(q), C.size || m(oe);
    }
    function $(q, Y = !1) {
      if (!I) return;
      const { frames: ne, w: Z, h: fe, look: Se, tint: ve } = I;
      let he = !1;
      W = ne.map((Ce, Qe) => {
        const Ee = Math.min(1, Math.max(0, (q - K - Kc - (Qe + 1) * Wb) / qb));
        return he ||= Ee < 1 && V[Qe] !== F, Vd(V[Qe] ?? 0, F, 1 - (1 - Ee) ** 3);
      }), he ? d.add(oe) : d.delete(oe);
      const ye = window.devicePixelRatio || 1, We = Ll(Se, ne.length, Z, fe, () => 1), Q = Math.ceil(zn - We[We.length - 1].y), be = Math.round((Z + zn * 2) * ye), ie = Math.round((Q + es) * ye);
      (R.width !== be || R.height !== ie) && (R.width = be, R.height = ie, R.style.width = Z + zn * 2 + "px", R.style.height = Q + es + "px", R.style.top = -Q + "px", R.style.left = -zn + "px");
      const me = document.documentElement.dataset.theme === "light" ? "light" : "dark", Ve = E ? getComputedStyle(R).getPropertyValue("--accent") : "";
      T.setTransform(1, 0, 0, 1, 0, 0), T.clearRect(0, 0, be, ie), T.setTransform(ye, 0, 0, ye, zn * ye, Q * ye);
      const $e = Ll(Se, ne.length, Z, fe, (Ce) => W[Ce]);
      for (let Ce = $e.length - 1; Ce >= 0; Ce--)
        ee($e[Ce], ne[Ce], ve, Ce + 1, me, ye, Ve, Y);
      if (Y) return;
      const Ke = T.createLinearGradient(0, Ar - 1, 0, es);
      Ke.addColorStop(0, "rgb(0 0 0 / 0)"), Ke.addColorStop(1, "rgb(0 0 0 / 1)"), T.globalCompositeOperation = "destination-out", T.fillStyle = Ke, T.fillRect(-zn, Ar - 1, Z + zn * 2, es), T.globalCompositeOperation = "source-over";
    }
    function ee({ x: q, y: Y, w: ne, h: Z }, fe, Se, ve, he, ye, We, Q) {
      const { shine: be, dim: ie, rim: me } = Hi[he];
      if (Q) {
        const Je = (ot, yt) => {
          T.beginPath(), T.roundRect(q - ot, Y - ot, ne + ot * 2, es - Y + Ar * 2, Ar + ot), T.fillStyle = yt, T.fill();
        };
        Je(1, Os(me, me[3])), Je(0, Os(Se.map((ot) => ot * (1 - ie * ve))));
        return;
      }
      const Ve = Yb(he, ye), $e = Math.min(tl, ne / 2 + zn) * ye, Ke = Math.min(Z, es - Y), Ce = (Je, ot, yt, Ie, Ze) => T.drawImage(Ve, Je, 0, ot, Ze * ye, yt, Y - zn, Ie, Ze);
      Ce(0, $e, q - zn, $e / ye, zn + Ke), Ce(tl * ye, ye, q - zn + $e / ye, ne + zn * 2 - $e * 2 / ye, zn + 1), Ce(Ve.width - $e, $e, q + ne + zn - $e / ye, $e / ye, zn + Ke);
      const Qe = (Je = 0) => T.roundRect(q, Y + Je, ne, Ke + Ar, [Ar, Ar, 0, 0]);
      T.save(), T.beginPath(), Qe(), T.fillStyle = Os(Se), T.fill(), T.clip();
      const Ee = s.get(fe.s);
      if (Ee) {
        const [Je, ot] = ii({ w: Ee.width, h: Ee.height }, ne, Z), [yt, Ie] = [Ee.width * Je, Ee.height * ot], [Ze, pe] = [(Ee.width - yt) / 2, (Ee.height - Ie) / 2];
        T.drawImage(Ee, Ze, pe, yt, Ie * Ke / Z, q, Y, ne, Ke);
      }
      T.globalAlpha = We ? 0.5 : ie * ve, T.fillStyle = We || "#000", T.fillRect(q, Y, ne, Ke), be && (T.beginPath(), Qe(), Qe(1), T.globalAlpha = be, T.fillStyle = "#fff", T.fill("evenodd")), T.restore();
    }
    function ue() {
      for (const q of C) O(q, oe);
      C.clear();
    }
    return {
      el: R,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(q, Y, ne, Z, fe, Se = null) {
        ue(), I = { frames: q, w: Y, h: ne, look: Z, tint: fe ?? [0.12, 0.12, 0.14] }, R.hidden = !1, b.add(oe), [F, K, V] = [0, 0, q.map(() => 0)];
        for (const ve of A(q.map(({ s: he }) => he), oe, Se)) C.add(ve);
        $(performance.now(), C.size > 0);
      },
      /** The cover is another size. */
      resize(q, Y) {
        I && (Object.assign(I, { w: q, h: Y }), $(performance.now()));
      },
      hide() {
        I && (ue(), I = null, E = !1, R.hidden = !0, b.delete(oe), c.delete(oe), d.delete(oe));
      },
      /** Pointed at, or not any more. */
      open(q) {
        !I || F === Number(q) || ([V, F, K] = [W, Number(q), performance.now()], q || (K -= Kc), d.add(oe), m(oe));
      },
      /** Selected, or not any more. */
      wash(q) {
        E !== q && (E = q, I && m(oe));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!I) return /* @__PURE__ */ new Map();
        const q = Ll(I.look, I.frames.length, I.w, I.h, (Y) => W[Y]);
        return new Map(I.frames.map(({ id: Y }, ne) => [Y, q[ne]]));
      }
    };
  }
  return {
    create: D,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(R, T = !1) {
      if (!R.length && !i) return;
      const I = R.flatMap((E) => E.close ? E.list : []).slice(0, r / 2).reverse().filter((E) => !M(E)).reverse();
      g()?.postMessage({ lists: R.map(({ list: E }) => E), needs: I, waiting: [...o.keys()], first: T });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(R) {
      return new Promise((T) => {
        const C = /* @__PURE__ */ new Set(), I = {
          came(E) {
            C.delete(E), C.size || T();
          }
        };
        for (const E of A(R, I)) C.add(E);
        C.size || T();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const R of b) m(R);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const Kb = 1.35, Gb = 1.55, Xb = 1.1, Vb = 25, Jb = 15;
function Zb({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? Vb : Jb, l = r / 1e3, i = Math.log(n / a), u = (t + o * i) * l, c = Math.exp(-o * l), d = (i + u) * c, b = (t - o * u) * c;
  return Math.abs(d) < 4e-4 && Math.abs(b) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: b };
}
function Xc(n, t, a = null) {
  const r = t > n, s = (i, u) => r ? i / u : u / i, o = Di.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? Gb : Kb));
  return a ? l.find((i) => s(a(i), a(n)) >= Xb) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Vc = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function Qb(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function $b({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function ew(n, t, a, r) {
  const s = (_, g) => {
    const x = _.rows[g];
    return _r(x, _.items, _.width, _.look).map(({ index: M, x: A, w: O, dy: D }) => ({
      index: M,
      x: A,
      y: x.top + D,
      w: O,
      h: x.height - D,
      top: x.top
    }));
  }, o = Gn(n.rows, ...a), l = Gn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), u = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: c, ofB: d } = nw(n.rows, t.rows, i, u, n.middle, a[1] - a[0]), b = [], h = ({ x: _, w: g }) => _ + g <= 0 || _ >= n.width, m = (_, [g, x]) => _.top + _.height >= g && _.top <= x;
  for (const [_, g] of c) {
    if (!m(n.rows[_], a) && !m(t.rows[g], r)) continue;
    const x = s(n, _), M = s(t, g), A = Math.max(x[0].index, M[0].index), O = Math.min(x[x.length - 1].index, M[M.length - 1].index), D = (R, T) => R[T - R[0].index];
    for (const R of x) {
      const { index: T } = R, C = T >= A && T <= O, I = T < A ? A : O, E = C ? D(M, T) : Jc(R, D(x, I), D(M, I));
      b.push({ index: T, a: R, b: E, only: C ? 0 : -1, fade: C || h(E) ? 0 : -1 });
    }
    for (const R of M) {
      const { index: T } = R;
      if (T >= A && T <= O) continue;
      const C = T < A ? A : O, I = Jc(R, D(M, C), D(x, C));
      b.push({ index: T, a: I, b: R, only: 1, fade: h(I) ? 0 : 1 });
    }
  }
  const k = (_, g, x, M, A) => {
    const [O, D] = nl(_.rows, i, u);
    for (let R = O; R <= D; R++) {
      if (M.has(R) || !m(_.rows[R], x)) continue;
      const T = aw(_, g, M, R);
      for (const C of s(_, R)) {
        const I = T(C);
        b.push({ index: C.index, a: A < 0 ? C : I, b: A < 0 ? I : C, only: A, fade: A });
      }
    }
  };
  return k(n, t, a, c, -1), k(t, n, r, d, 1), b;
}
function nl(n, t, a) {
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
function tw(n, t, a) {
  let [r] = nl(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function nw(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = nl(n, a, r), [u, c] = nl(t, a, r), d = [];
  for (let m = l, k = u; m <= i && k <= c; ) {
    const _ = Math.min(n[m].to, t[k].to) - Math.max(n[m].from, t[k].from), g = Math.abs(n[m].top + n[m].height / 2 - s);
    _ > 0 && d.push({ i: m, j: k, worth: _ / (1 + 2 * g / o) }), n[m].to < t[k].to ? m++ : k++;
  }
  d.sort((m, k) => k.worth - m.worth);
  const b = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: m, j: k } of d)
    b.has(m) || h.has(k) || (b.set(m, k), h.set(k, m));
  return { ofA: b, ofB: h };
}
function Jc(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function aw(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let m = r + h; n.rows[m] && Math.abs(m - r) < 12; m += h)
      if (a.has(m)) return { here: o(n.rows[m]), there: o(t.rows[a.get(m)]) };
    return null;
  }, i = o(n.rows[r]), u = l(-1), c = l(1), d = u ?? c ?? { here: n.middle, there: t.middle }, b = u && c ? u.there + (c.there - u.there) * (i - u.here) / (c.here - u.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + b - i, top: h.top + b - i });
}
const Zc = 2500, rw = 6e4, sw = 1500, Qc = 2, ow = 200, $c = 0.5, lw = 2, iw = 2, cw = 3e3, uw = 4, eu = 1, Nl = 2, tu = 4, dw = 3e7, zo = 1.2, Oo = 110, fw = 40, vw = 2200, nu = 120, hw = 450, gw = 4, pw = 80, au = 150, mw = 900, _w = 4, bw = 400, ks = 8, ww = 12, yw = 4, xw = 48, ru = 4, su = 1, kw = 200, En = /* @__PURE__ */ new WeakMap();
function Sw(n) {
  return En.get(n).photo.getBoundingClientRect();
}
function Mw(n) {
  const { cards: t, photo: a, deck: r } = En.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: u, w: c, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + u, c, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function Ew(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], u = [], c = [];
  let d = null;
  const b = Ub({
    address: sc,
    online: gn,
    seen: (y) => lt.has(Number(y.parentElement?.dataset.index)),
    most: gn ? 1200 : 400
  });
  let h = 0;
  const m = [];
  let k = 0, _ = null, g = a.look ?? "plain", x = g, M = a.order ?? null, A = a.beside ?? !1, O = a.tall ?? Ys, D = zs(O), R = 0, T = null, C = null, I = null, E = null, F = !1, K = !1, V = 0, W = 0, oe = 0, ce = a.onState || (() => {
  }), $ = !0, ee = 0, ue = !1, q = !1, Y = null, ne = !1;
  const Z = () => F || m.length > 0;
  function fe(y) {
    y.length && !r.length && (k = Math.max(k, Wn(y[0])));
    for (const P of y) (Wn(P) <= k ? r : m).push(P);
    a.folded?.(m.length ? Wn(m[0]) : null, _);
  }
  function Se(y) {
    if (V <= 0) return;
    const P = s.length, j = Fe ? Fe.began : D;
    if (h = Bo(s, r, h, V, y, g, M, A, j), s.length > P) {
      const H = s[s.length - 1];
      R = H.top + H.height + On;
      for (const se of s.slice(P)) o.push(...El(se, r, V, g));
    }
    he();
  }
  function ve() {
    const y = _ ? _.reduce((se, _e) => se + (_e.t <= k ? _e.tiles : 0), 0) : C;
    if (y === null || Z() || V <= 0 || h >= y) return 0;
    const P = s.length ? h / s.length : Math.max(1, V / D), j = s.length ? R / s.length : D + On, H = Math.round((y - h) / P * j);
    return Math.max(0, Math.min(H, dw - R));
  }
  function he() {
    n.style.height = R + ve() + "px", t.style.top = Math.max(0, R - 1) + "px";
  }
  function ye() {
    return window.scrollY - n.offsetTop;
  }
  function We(y) {
    for (const se of [u, i])
      for (let _e = se.length - 1; _e >= 0; _e--)
        if (se[_e].classList.contains("stacked") === y) return se.splice(_e, 1)[0];
    const P = document.createElement("div");
    P.className = y ? "tile stacked" : "tile", P.tabIndex = -1;
    const j = document.createElement("div");
    j.className = "tile-photo";
    const H = document.createElement("img");
    return H.decoding = "async", H.draggable = !1, H.addEventListener("load", () => {
      En.get(P).thumbed = !0, Ze(P);
    }), H.addEventListener("error", () => P.classList.add("missing")), j.appendChild(H), P.appendChild(j), En.set(P, { img: H, photo: j, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(P), P;
  }
  function Q(y, P, j = !1) {
    const H = En.get(P);
    for (const se of [H.img, ...H.cards.map((_e) => _e.firstChild)])
      se.complete || se.removeAttribute("src");
    if (Ie(H), H.deck?.hide(), H.asked = H.thumbed = !1, P.classList.remove("loaded", "missing", "error", "found"), H.photo.style.backgroundImage = "", l.delete(y), bt.delete(y), H.kept = j && !P.contains(document.activeElement), H.kept) {
      u.push(P);
      return;
    }
    P.remove(), i.push(P);
  }
  function be(y) {
    const P = En.get(y);
    if (!P.asked) return;
    P.cards.slice(0, P.frames.length).every((H) => H.firstChild.complete) && y.classList.add("dealt");
  }
  function ie(y, P) {
    const j = En.get(y);
    for (!d && !j.deck && (j.deck = b.create(), y.insertBefore(j.deck.el, j.photo)); d && j.cards.length < P; ) {
      const H = document.createElement("div");
      H.className = "print", H.hidden = !0;
      const se = document.createElement("img");
      se.decoding = "async", se.draggable = !1, se.fetchPriority = "low", se.addEventListener("load", () => {
        H.classList.add("in"), be(y);
      }), se.addEventListener("error", () => be(y)), H.appendChild(se), y.insertBefore(H, y.firstChild), H.style.setProperty("--deep", String(j.cards.length + 1)), j.cards.push(H);
    }
    j.tally || (j.tally = document.createElement("span"), j.tally.className = "tally-chip", j.tally.textContent = "0", j.photo.appendChild(j.tally));
  }
  function me(y, P, j, H, se, _e) {
    const Me = En.get(y);
    j.length && ie(y, j.length), y.classList.remove("dealt"), Me.frames = d ? j : [], Me.w = H, Me.h = se, !d && j.length && Me.deck.show(j, H, se, g, He(P), _e && !te ? null : () => Ge(Number(y.dataset.index)));
    for (const Ye of Me.cards)
      Ye.hidden || (Ye.hidden = !0, Ye.className = "print");
    Me.tally && (Me.tally.firstChild.data = String(P.n));
  }
  function Ve(y, P) {
    const j = Ii(g, y.frames.length, y.w, y.h);
    y.frames.forEach((H, se) => {
      const _e = y.cards[se];
      _e.dataset.id = String(H.id), _e.className = P ? "print" : "print prompt", _e.style.setProperty("--rest", je(j[se].rest)), _e.style.setProperty("--open", je(j[se].open)), _e.hidden = !1, _e.firstChild.src = sc(H.s);
    });
  }
  const $e = /* @__PURE__ */ new Set(), Ke = /* @__PURE__ */ new Map();
  let Ce = 0;
  const Qe = (y, P) => a.sharp && !$e.has(y.s) && S1(y, P.w, P.h, devicePixelRatio);
  function Ee(y = ye(), P = window.innerHeight) {
    if (!a.sharp || !$ || Fe || d && te >= zo) return;
    const j = d ? 0 : Math.min(P, te * au) * (ue ? -1 : 1), H = [];
    for (const [se, _e] of l) {
      const Me = En.get(_e), Ye = r[se];
      if (!Me.edge && !Qe(Ye, Me)) continue;
      const st = Me.y + Me.h / 2 - y - P / 2, nt = Math.abs(st - j) - Me.h / 2, Ct = Math.max(Me.w, Me.h) * devicePixelRatio;
      Me.edge && nt > P * 2 ? (Ie(Me), Ze(_e)) : ns(Ct) > Me.edge && nt < P && H.push({ el: _e, item: Ye, away: nt, long: Ct });
    }
    H.sort((se, _e) => se.away - _e.away);
    for (const { el: se, item: _e, long: Me } of H.slice(0, gw - Ce)) Je(se, _e.s, Me);
  }
  async function Je(y, P, j) {
    const H = En.get(y), se = new Image();
    yt(H), H.coming = se;
    const _e = new Promise((Me, Ye) => H.halt = Ye);
    H.edge = ns(j), se.alt = "", se.draggable = !1, se.src = Xo(P, j), Ce++;
    try {
      const Me = se.decode().catch((Ye) => {
        if (H.coming !== se || gn || H.edge === ns(1 / 0)) throw Ye;
        return H.edge = ns(1 / 0), se.src = Xo(P), se.decode();
      });
      await Promise.race([Me, _e]), H.coming === se && ot(H, P, se);
    } catch {
      H.coming === se && (H.coming = null, H.sharp || (H.edge = 0, $e.add(P)));
    }
    Ze(y), Ce--, Ee(Ae.top, Ae.vh);
  }
  function ot(y, P, j) {
    y.sharp?.remove(), y.sharp = j, y.coming = null, y.img.after(j), Ke.delete(P), Ke.set(P, { img: j, edge: y.edge }), Ke.size > pw && Ke.delete(Ke.keys().next().value);
  }
  function yt(y) {
    y.coming?.removeAttribute("src"), y.coming = null, y.halt?.();
  }
  function Ie(y) {
    y.sharp?.remove(), yt(y), y.sharp = null, y.edge = 0;
  }
  function Ze(y) {
    const P = En.get(y), j = r[Number(y.dataset.index)];
    if (!j || !P.thumbed) return;
    const H = !P.sharp && y.classList.contains("backed") && d?.clear(j.s) && Qe(j, P);
    y.classList.toggle("loaded", !H);
  }
  let pe = null, we = 0;
  function Te(y, P) {
    if (!d) return;
    const j = te === 0;
    if (clearTimeout(we), j || (we = setTimeout(() => {
      !$ || Fe || (te = 0, Te(ye(), window.innerHeight));
    }, Oo)), pe && pe.tall === D && pe.still === j && pe.count === s.length && Math.abs(pe.top - y) < P / 4) return;
    pe = { top: y, tall: D, still: j, count: s.length };
    const se = ue ? -1 : 1, _e = y + P / 2 + te * au * se, [Me, Ye] = ue ? [ru, su] : [su, ru], st = Gn(s, _e - P * (0.5 + Me), _e + P * (0.5 + Ye));
    if (!st) return d.want([]);
    const nt = [];
    for (let sn = st[0]; sn <= st[1]; sn++) {
      const ba = s[sn], wa = (ba.top + ba.height / 2 - _e) * se;
      nt.push({ row: ba, away: wa < 0 ? -wa * 2 : wa });
    }
    nt.sort((sn, ba) => sn.away - ba.away);
    const Ct = [];
    for (const { row: sn } of nt)
      for (const { index: ba, w: wa } of _r(sn, r, V, g))
        (ci(Math.max(wa, sn.height) * devicePixelRatio) || j && Ct.length < kw) && Ct.push(r[ba].s);
    d.want(Ct);
  }
  const je = ({ y, s: P }) => `translateY(${y.toFixed(2)}px) scale(${P.toFixed(4)})`;
  let at = 0;
  function pt(y = ye()) {
    if (clearTimeout(at), at = 0, g === "plain" || !$ || !d) return;
    const P = window.innerHeight, j = y - P / 2, H = Gn(s, j, j + P * 2);
    if (H)
      for (let se = s[H[0]].from; se < s[H[1]].to; se++) {
        const _e = En.get(l.get(se));
        if (!_e || _e.asked || (_e.asked = !0, !_e.frames.length)) continue;
        const Me = l.get(se).classList.contains("backed");
        Ve(_e, te === 0 && !_e.kept && !Me && lt.has(se));
      }
  }
  let Rt = 0, le = 0, te = 0, Ae = { top: 0, vh: window.innerHeight };
  function De({ top: y, vh: P }) {
    te < zo ? (pt(y), Ee(y, P)) : (d || Ee(y, P), clearTimeout(at), at = setTimeout(() => {
      te = 0, pt(), Ee();
    }, Oo));
  }
  function ct(y, P, j, H, se, _e) {
    let Me = l.get(y);
    const Ye = r[y];
    if (bt.delete(y)) {
      const st = En.get(Me);
      st.w = H, st.h = se, st.deck?.resize(H, se), Me.classList.contains("loaded") || c.push(y);
    }
    if (!Me) {
      const st = oo(g, Ye);
      Me = We(st.length > 0), Me.dataset.index = String(y);
      const nt = En.get(Me).img;
      me(Me, Ye, st, H, se, _e), nt.fetchPriority = _e ? "high" : "low", Me.classList.remove("loaded", "missing"), nt.src = Es(Ye.s), nt.complete && nt.naturalWidth && (En.get(Me).thumbed = !0, Me.classList.add("loaded"));
      const Ct = d?.has(Ye.s) ?? !1;
      Me.classList.toggle("backed", Ct);
      const sn = Qe(Ye, En.get(Me)) ? Ke.get(Ye.s) : null;
      sn && !sn.img.isConnected && sn.edge >= ns(Math.max(H, se) * devicePixelRatio) && (En.get(Me).edge = sn.edge, ot(En.get(Me), Ye.s, sn.img)), Ct || c.push(y), a.fill && a.fill(Me, Ye), xt(Me), Me.isConnected || n.appendChild(Me), l.set(y, Me);
    }
    En.get(Me).y = j, Me.style.width = H + "px", Me.style.height = se + "px", Me.style.transform = "translate(" + P + "px," + j + "px)";
  }
  function xt(y) {
    En.get(y).deck?.wash(y.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function He(y) {
    return y.tint === void 0 && (y.tint = y.th ? a.average(y.th) : null), y.tint;
  }
  function Le(y, P) {
    P.th && (P.url === void 0 && (P.url = a.thumbHash(P.th)), P.url && (En.get(y).photo.style.backgroundImage = "url(" + P.url + ")"));
  }
  function ut() {
    oe = 0;
    const y = performance.now() + uw, P = [];
    for (const H of c) {
      const se = l.get(H);
      se && !se.classList.contains("loaded") && P.push(H);
    }
    P.sort((H, se) => Number(lt.has(se)) - Number(lt.has(H)));
    let j = 0;
    for (; j < P.length && performance.now() < y; ) {
      const H = P[j++];
      Le(l.get(H), r[H]);
    }
    c.length = 0;
    for (const H of P.slice(j)) c.push(H);
    c.length && (oe = requestAnimationFrame(ut));
  }
  const mt = /* @__PURE__ */ new Map(), Mt = [];
  let vt = "";
  function J(y, P) {
    const j = o.length ? Gn(o, y - P, y + P * 2) : null, H = j ? j.join() : "";
    if (H !== vt) {
      vt = H;
      for (const [se, _e] of mt)
        j && se >= j[0] && se <= j[1] || (mt.delete(se), _e.remove(), Mt.push(_e));
      for (let se = j?.[0] ?? 0; j && se <= j[1]; se++) {
        if (mt.has(se)) continue;
        const _e = o[se], Me = Mt.pop() ?? a.makeHead();
        Me.dataset.head = String(se), xe(Me, _e), n.appendChild(Me), mt.set(se, Me);
      }
    }
  }
  function xe(y, P) {
    y.style.width = P.w + "px", y.style.height = P.height + "px", y.style.transform = "translate(" + P.x + "px," + P.top + "px)", a.fillHead(y, P, P.part ? [] : et(P.at));
  }
  function Be() {
    for (const y of mt.values())
      y.remove(), Mt.push(y);
    mt.clear(), o.length = 0, vt = "";
  }
  function et(y) {
    let P = y + 1;
    for (; P < r.length && !oi(r, P, M); ) P++;
    return r.slice(y, P);
  }
  let _t = 0;
  const bt = /* @__PURE__ */ new Set(), lt = /* @__PURE__ */ new Set();
  let Tt = 0, Ne = 0;
  function gt(y, P, j) {
    cancelAnimationFrame(Tt), Tt = 0;
    const H = j ? 1 / 0 : performance.now() + iw, se = s[y[0]].from, _e = s[y[1]].to, Me = [];
    for (const on of l.keys()) (on < se || on >= _e) && Me.push(on);
    const Ye = [];
    for (let on = y[0]; on <= y[1]; on++) Ye.push(on);
    const st = window.innerHeight, nt = (on) => on.top < P + st && on.top + on.height > P, Ct = (on) => nt(on) ? 0 : on.top < P === ue ? 1 : 2;
    Ye.sort((on, Fn) => Ct(s[on]) - Ct(s[Fn]) || (ue ? Fn - on : on - Fn)), lt.clear();
    for (const on of Ye) {
      if (!nt(s[on])) break;
      for (let Fn = s[on].from; Fn < s[on].to; Fn++) lt.add(Fn);
    }
    let sn = !1, ba = 0;
    const wa = !rt(P, st);
    for (const on of Ye) {
      const Fn = s[on];
      if (!(!bt.size && l.has(Fn.from) && l.has(Fn.to - 1))) {
        if (!(wa && nt(Fn)) && H < 1 / 0 && (sn = ba++ >= lw || performance.now() > H))
          break;
        for (let Gs = Fn.from; Gs < Fn.to && Me.length; Gs++) {
          const Xs = Me.pop();
          Q(Xs, l.get(Xs), !0);
        }
        Nt(Fn, nt(Fn));
      }
    }
    for (const on of u) on.remove();
    for (i.push(...u.splice(0)); Me.length && !(sn ||= performance.now() > H); ) {
      const on = Me.pop();
      Q(on, l.get(on));
    }
    sn && (Tt = requestAnimationFrame(() => Pt())), c.length && !oe && (oe = requestAnimationFrame(ut));
  }
  function Nt(y, P) {
    for (const j of _r(y, r, V, g))
      ct(j.index, j.x, y.top + j.dy, j.w, y.height - j.dy, P);
  }
  function Pt(y = !1) {
    if (!$ || Fe) return;
    const P = window.innerHeight, j = window.scrollY, H = j - n.offsetTop, se = performance.now();
    if (Ae = { top: H, vh: P }, j !== Rt) {
      ue = j > 0 && j < Rt;
      const nt = Math.max(1, se - le);
      te += (Math.abs(j - Rt) / nt - te) * (1 - Math.exp(-nt / fw)), Rt = ee = j, le = se;
    } else se - le >= Oo && (te = 0);
    d?.paint({
      rows: s,
      items: r,
      width: V,
      look: g,
      top: H,
      upward: ue,
      vh: P,
      whole: R,
      between: (nt, Ct) => Gn(s, nt, Ct)
    }), Te(H, P), J(H, P);
    const _e = rt(H, P), Me = _e ? $c : ue ? Nl : eu, Ye = _e ? $c : ue ? eu : Nl, st = Gn(s, H - P * Me, H + P * (1 + Ye));
    if (st) {
      if (j !== _t && (_t = j, Sn = ue ? Math.max(0, s[st[0]].from - ow) : s[st[0]].from), clearTimeout(Ne), !y && te >= zo && _e) {
        clearTimeout(at), Ne = setTimeout(Pt, Oo);
        return;
      }
      te && Pe(st, P), gt(st, H, y), ke(st, P), te || Pe(st, P), De(Ae);
    }
  }
  const kt = /* @__PURE__ */ new Map();
  function ke(y, P) {
    if (d || !a.readAhead || te < zo) return;
    const j = ue ? -1 : 1, H = Math.min(te * mw, P * _w), se = s[ue ? y[0] : y[1]];
    for (let _e = (ue ? y[0] : y[1]) + j; s[_e] && !(Math.abs(s[_e].top - se.top) > H); _e += j)
      for (let Me = s[_e].from; Me < s[_e].to; Me++) {
        const { s: Ye } = r[Me];
        if (kt.has(Ye)) continue;
        const st = new Image();
        st.fetchPriority = "low", st.src = Es(Ye), kt.set(Ye, st);
      }
    for (const [_e, Me] of kt) {
      if (kt.size <= bw) break;
      Me.complete || Me.removeAttribute("src"), kt.delete(_e);
    }
  }
  let Oe = -1;
  function Ge(y) {
    const P = y - y % ks;
    return r.slice(P, P + ks).flatMap((j) => oo(g, j).map(({ s: H }) => H));
  }
  function Pe(y, P) {
    if (d || !a.readAhead || g === "plain") return;
    const j = ue ? y[0] : y[1];
    if (j === Oe) return;
    Oe = j;
    const H = (nt) => {
      const [Ct, sn] = Gn(s, Ae.top - P * nt, Ae.top + P * (1 + nt)) ?? y;
      return [Math.floor(s[Ct].from / ks), Math.ceil(s[sn].to / ks)];
    }, [se, _e] = H(ww), Me = H(yw), Ye = Math.floor(s[j].from / ks), st = [];
    for (let nt = se; nt < _e; nt++) {
      const Ct = (nt - Ye) * (ue ? -1 : 1);
      st.push({ k: nt, away: Ct < 0 ? -Ct * 2 : Ct, close: nt >= Me[0] && nt < Me[1] });
    }
    st.sort((nt, Ct) => nt.away - Ct.away), st.length = Math.min(st.length, xw), b.ahead(st.map(({ k: nt, close: Ct }) => ({ list: Ge(nt * ks), close: Ct })), te > 0);
  }
  function rt(y, P) {
    const j = d && Gn(s, y, y + P);
    if (!j) return !1;
    const H = s[j[0]].from, se = s[j[1]].to;
    let _e = 0;
    for (let Me = H; Me < se; Me++) d.has(r[Me].s) || _e++;
    return _e <= (se - H) * 0.1;
  }
  function it(y = ye()) {
    return V <= 0 || !$ ? !1 : R - (y + window.innerHeight) < Zc;
  }
  function tt() {
    return a.readAhead && $ && V > 0 && !Z() && r.length < rw;
  }
  function wt() {
    tt() ? ht(!0) : d ? d.load() : Bt();
  }
  function Bt() {
    for (let y = 0; y < Qc; y++) tn();
  }
  let Ft = Promise.resolve();
  function ht(y = !1) {
    return K || Z() || ne || (K = !0, Ft = Jn(y)), Ft;
  }
  function At(y) {
    typeof y.stacks == "number" ? (C = y.stacks, I = typeof y.total == "number" ? y.total : null, E = y.stacked ?? null) : typeof y.total == "number" && (C = y.total);
  }
  function Ht(y, P) {
    T === null && (_ = y.parts ?? null), fe(y.photos), T = y.next, F = T === null, At(y), Se(Z()), d?.spoil(), Pt(), d?.load(), ce({ loading: !P, count: r.length, exhausted: Z(), total: C, tiles: I, stacked: E });
  }
  async function Wt() {
    const y = W, P = Y;
    let j = !1;
    ce({ loading: !0, exhausted: !1 });
    try {
      const H = await a.fetchPage(null);
      if (y !== W) return;
      const se = [];
      Bo(se, H.photos, 0, V, H.next === null, g, P.order, P.beside, D);
      const _e = se.findIndex((Ye) => Ye.top > window.innerHeight - n.offsetTop), Me = H.photos.slice(0, se[_e < 0 ? se.length - 1 : _e]?.to ?? 0);
      if (await kn(Me, P.pictures), y !== W) return;
      bn(P.order, P.beside), Ht(H, !1);
    } catch (H) {
      if (j = !0, y !== W) return;
      bn(P.order, P.beside), ce({ error: String(H) });
    } finally {
      y === W && (K = !1, ce({ loading: !1, count: r.length, exhausted: Z(), total: C, tiles: I, stacked: E }), !j && !Z() && it() ? ht() : j || wt());
    }
  }
  function kn(y, P) {
    const j = y.filter(({ s: H }) => !d?.has(H)).map(({ s: H }) => {
      const se = new Image();
      return P.push(se), se.fetchPriority = "high", se.src = Es(H), se.decode().catch(() => {
      });
    });
    return d || j.push(b.ready(y.flatMap((H) => oo(g, H).map(({ s: se }) => se)))), Promise.race([Promise.all(j), new Promise((H) => setTimeout(H, sw))]);
  }
  function bn(y, P) {
    Y = null, Sa(), M = y, A = P;
    for (const [j, H] of Array.from(l)) Q(j, H);
    b.ahead([]), Oe = -1, r.length = 0, m.length = 0, k = 0, _ = null, a.folded?.(null, null), s.length = 0, Be(), c.length = 0, h = 0, R = 0, wn = _a = null, T = null, C = null, I = null, E = null, F = !1, n.style.height = "0px", d?.spoil(), ee = 0, $ && window.scrollTo(0, 0);
  }
  async function Jn(y) {
    const P = W;
    let j = !1;
    ce({ loading: !y, count: r.length, exhausted: Z(), total: C, tiles: I, stacked: E });
    try {
      do {
        const H = await a.fetchPage(T);
        if (P !== W) return;
        Ht(H, y);
      } while (!Z() && it());
    } catch (H) {
      j = !0, P === W && ce({ error: String(H) });
    } finally {
      P === W && (K = !1, ce({ loading: !1, count: r.length, exhausted: Z(), total: C, tiles: I, stacked: E }), j || wt());
    }
  }
  function In() {
    m.length && (ua(), k = Wn(m[0]), fe(m.splice(0)), Se(Z()), d?.spoil(), Pt(), ce({ count: r.length, exhausted: Z() }), it() ? ht() : wt());
  }
  const Jt = /* @__PURE__ */ new Set();
  let Zt = 0, Sn = 0;
  function Wa(y) {
    for (let P = 0; P < r.length; P++) {
      Sn >= r.length && (Sn = 0);
      const j = y(r[Sn]);
      if (j) return j;
      Sn++;
    }
    return null;
  }
  const un = () => Wa(({ s: y }) => Jt.has(y) || d?.has(y) ? null : y);
  function en(y) {
    const P = /* @__PURE__ */ new Set(), j = ({ s: _e }) => !P.has(_e) && !d.asked(_e), H = (_e) => j(_e) ? _e.s : null, se = (_e) => oo(g, _e).find(j)?.s;
    for (const _e of [H, se])
      for (let Me; P.size < y && (Me = Wa(_e)); ) P.add(Me);
    return [...P];
  }
  async function tn() {
    if (!a.readAhead || a.sparing || Zt >= Qc) return;
    Zt++;
    let y = 0;
    for (let P; $ && !K && y < 3 && (P = un()) !== null; ) {
      Jt.add(P);
      try {
        await (await fetch(Es(P), { priority: "low" })).arrayBuffer(), y = 0;
      } catch {
        y++, Jt.delete(P), await new Promise((j) => setTimeout(j, 1e3));
      }
    }
    Zt--;
  }
  let ta = 0;
  function na() {
    $ && (ee = window.scrollY, !ta && (ta = requestAnimationFrame(() => {
      ta = 0;
      const y = ye();
      Pt(), nn && qe(), it(y) && ht();
    })));
  }
  let wn = null;
  function ia() {
    const y = Gn(s, ye(), ye() + window.innerHeight), P = [];
    if (y)
      for (const j of s.slice(y[0], y[1] + 1))
        for (let H = j.from; H < j.to; H++)
          P.push({ id: r[H].id, at: H, offset: j.top - ye() });
    return P;
  }
  function ar() {
    if (wn?.y === window.scrollY) return [wn.anchor];
    const y = ia(), P = y.filter((j) => j.offset >= n.offsetTop);
    return P.length ? P : y;
  }
  function Kn(y, P = null) {
    Sa(), _a = pe = null;
    const j = P ?? ia(), H = !d && !y && g === x;
    x = g;
    for (const [Ye, st] of Array.from(l))
      H && !st.classList.contains("backed") ? bt.add(Ye) : Q(Ye, st);
    s.length = 0, Be(), c.length = 0, h = 0, R = 0, d?.spoil();
    const se = j.find((Ye) => Ye.offset >= n.offsetTop) ?? j[0];
    let _e = wn && wn.y === window.scrollY ? wn.anchor : se;
    if (y) {
      y();
      const Ye = new Map(r.flatMap((nt, Ct) => (nt.m ?? [nt]).map((sn) => [sn.id, Ct]))), st = j.filter((nt) => Ye.has(nt.id)).map((nt) => ({ ...nt, at: Ye.get(nt.id), by: Math.abs(Ye.get(nt.id) - nt.at) }));
      _e = st.reduce((nt, Ct) => Ct.by < nt.by ? Ct : nt, st[0]);
    }
    Se(Z());
    const Me = _e && s.find((Ye) => Ye.to > _e.at);
    Me && window.scrollY > 0 ? (window.scrollTo(0, Me.top + n.offsetTop - _e.offset), wn = { anchor: _e, y: window.scrollY }) : wn = null, Pt(!0);
    for (const Ye of bt) Q(Ye, l.get(Ye));
    a.laid?.(), it() && ht();
  }
  let Fe = null, _a = null;
  const jr = () => $ && d !== null && rt(ye(), window.innerHeight);
  function Fr(y, P) {
    const j = y.rows.find((H) => H.to > P.at) ?? y.rows[y.rows.length - 1];
    return y.middle = P.at < 0 ? 0 : j.top + j.height / 2, y;
  }
  function kr(y) {
    const P = -rr(y), j = Gn(y.rows, P, P + window.innerHeight) ?? [0, 0], { from: H } = y.rows[j[0]], { to: se } = y.rows[j[1]];
    return (_e) => tw(ca(_e).rows, H, se);
  }
  function ca(y) {
    let P = Fe.views.get(y);
    if (P) return P;
    P = y === Fe.began ? { rows: s, packed: h } : { rows: [] }, P.packed ??= Bo(P.rows, r, 0, V, Z(), g, M, A, y);
    const j = P.rows[P.rows.length - 1];
    return Object.assign(P, { size: y, items: r, width: V, look: g, whole: j.top + j.height + On }), Fe.views.set(y, Fr(P, Fe.anchor)), P;
  }
  function Br() {
    const y = window.scrollY;
    if (!Fe && _a?.y === y) return _a.anchor;
    if (y <= 0) return { at: -1, y: n.offsetTop };
    const P = (n.offsetTop + window.innerHeight) / 2, [j] = Gn(s, ye() + P, ye() + P), H = (_e) => Math.abs(_e.x + _e.w / 2 - V / 2), { index: se } = _r(s[j], r, V, g).reduce((_e, Me) => H(Me) < H(_e) ? Me : _e);
    return { at: se, y: s[j].top + s[j].height / 2 - ye() };
  }
  function Sr(y) {
    const P = performance.now();
    if (!Fe) {
      const j = Br(), H = n.offsetTop;
      Fe = {
        began: D,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: j,
        size: D,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: P,
        head: H,
        foot: document.documentElement.scrollHeight - H - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Hr)
      }, Fe.a = ca(D), clearTimeout(Ne), clearTimeout(at), cancelAnimationFrame(Tt);
    }
    Fe.dragged = P - Fe.since < nu, Fe.since = P, O = y, D = zs(y);
  }
  const rr = (y) => $b({
    middle: y.middle,
    y: Fe.anchor.y,
    whole: y.whole,
    head: Fe.head,
    foot: Z() ? Fe.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ms(y) {
    const P = Fe.dragged && y - Fe.since < nu;
    let j = P ? O : D;
    if (Fe.b && !P) {
      const { a: { size: H }, b: { size: se } } = Fe;
      if (j > Math.min(H, se) && j < Math.max(H, se)) {
        const _e = kr(Fe.a);
        j = Vc(_e(D), _e(H), _e(se)) < 0.5 ? H : se;
      }
    }
    for (Object.assign(Fe, Zb(Fe, j, Math.min(40, y - Fe.then), P), { then: y }); ; ) {
      if (!Fe.b) {
        const { size: se, a: _e } = Fe;
        if (se === _e.size) return 0;
        const Me = se > _e.size ? Math.max(se, j) : Math.min(se, j), Ye = Xc(_e.size, Me, P ? kr(_e) : null);
        if (Ye === null) return 0;
        Fe.b = ca(Ye);
      }
      const H = Vc(Fe.size, Fe.a.size, Fe.b.size);
      if (H > 0 && H < 1) return H;
      H >= 1 && (Fe.a = Fe.b), Fe.b = null;
    }
  }
  function Hr() {
    const y = performance.now(), P = window.innerHeight, j = window.scrollY;
    if (Math.abs(j - Fe.y) > P) {
      Fe.anchor = Br();
      for (const Ct of Fe.views.values()) Fr(Ct, Fe.anchor);
      Fe.near = Fe.ahead = null;
    } else j !== Fe.y && (Fe.anchor = { ...Fe.anchor, y: Fe.anchor.y - (j - Fe.y) });
    Fe.y = j;
    const H = ms(y), { a: se } = Fe, _e = Fe.b ?? se, Me = [se, _e].map(rr), Ye = (Ct) => Ct?.a === se && Ct.b === _e && Ct.spans.every(([sn, ba], wa) => -Me[wa] >= sn && P - Me[wa] <= ba);
    Ye(Fe.near) ? Fe.b && Wr(P) : (Fe.near = Ye(Fe.ahead) ? Fe.ahead : qr(se, _e, P), Fe.ahead = null, sr(Fe.near, P), Us());
    const { near: st } = Fe, nt = j - Fe.head;
    n.classList.add("zooming"), d.glide(st, Me.map((Ct, sn) => Ct + st.down[sn]), H, { width: V, top: nt, vh: P }), Ya(Me, H, nt), !Fe.b && Fe.size === D && y - Fe.since > hw ? Ur() : Fe.frame = requestAnimationFrame(Hr);
  }
  function qr(y, P, j) {
    const H = j * 0.4, se = [y, P].map(rr).map((Ye) => [-Ye - H, j - Ye + H]), _e = ew(y, P, se[0], se[1]), Me = Yr(P, 1, _e);
    return y !== P && Me.push(...Yr(y, 0, _e)), { a: y, b: P, near: _e, items: r, look: g, down: se.map(([Ye]) => Ye), spans: se, signs: Me };
  }
  function sr(y, P) {
    const [{ down: j }, H] = [y, P / 2 + P * 0.4], se = [];
    for (const { index: _e, a: Me, b: Ye } of y.near)
      ci(Math.max(Me.w, Me.h, Ye.w, Ye.h) * devicePixelRatio) && se.push({ s: r[_e].s, away: Math.abs(Ye.y + Ye.h / 2 - j[1] - H) });
    pe = null, d.want(se.sort((_e, Me) => _e.away - Me.away).map(({ s: _e }) => _e));
  }
  function Wr(y) {
    if (Fe.ahead) return;
    const { a: P, b: j } = Fe, H = j.size > P.size ? 1 / 0 : 0;
    let se = !1;
    const _e = kr(j), Me = Xc(j.size, H, (Ye) => Fe.views.has(Ye) ? _e(Ye) : se ? H : (se = !0, _e(Ye)));
    Me !== null && !se && (Fe.ahead = qr(j, ca(Me), y));
  }
  function Us() {
    for (const { el: y } of Fe.signs) y.remove();
    Fe.signs = Fe.near.signs, n.append(...Fe.signs.map(({ el: y }) => y));
  }
  function Yr(y, P, j) {
    const H = /* @__PURE__ */ new Map();
    for (const st of j)
      (P ? st.only >= 0 : st.only < 0) && H.set(st.index, st);
    const se = [];
    if (!H.size) return se;
    const _e = Math.max(...H.keys()), Me = Math.min(...H.keys()), Ye = y.rows.filter((st) => st.to > Me && st.from <= _e);
    for (const st of Ye.flatMap((nt) => El(nt, r, V, g))) {
      const nt = H.get(st.at);
      if (!nt) continue;
      const Ct = a.makeHead();
      Ct.classList.add("adrift"), xe(Ct, st);
      const sn = P ? nt.b : nt.a;
      st.part && (Ct.style.width = st.w + "px"), se.push({ el: Ct, box: nt, right: st.x - sn.x, down: st.top - sn.top });
    }
    return se;
  }
  function Ya(y, P, j) {
    for (const { el: H, box: se, right: _e, down: Me } of Fe.signs) {
      const Ye = se.a.top + y[0], st = se.a.x + (se.b.x - se.a.x) * P + _e, nt = Ye + (se.b.top + y[1] - Ye) * P + Me + j;
      H.style.transform = "translate(" + st.toFixed(2) + "px," + nt.toFixed(2) + "px)", se.only && (H.style.opacity = Qb(se.only, P).toFixed(3));
    }
  }
  function Sa() {
    if (Fe) {
      cancelAnimationFrame(Fe.frame);
      for (const { el: y } of Fe.signs) y.remove();
      Fe = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Ur() {
    const { a: y, anchor: P } = Fe, j = Math.round(Fe.head - rr(y));
    if (Sa(), y.rows !== s) {
      for (const [H, se] of Array.from(l)) Q(H, se);
      Be(), c.length = 0, s.length = 0;
      for (const H of y.rows) {
        s.push(H);
        for (const se of El(H, r, V, g)) o.push(se);
      }
      h = y.packed, R = y.whole, Se(Z());
    }
    if (wn = null, !$) {
      ee = j;
      return;
    }
    window.scrollY !== j && window.scrollTo(0, j), Rt = ee = window.scrollY, le = performance.now(), te = 0, _a = { anchor: P, y: window.scrollY }, Pt(), a.laid?.(), it() && ht();
  }
  function ua() {
    Fe && (Fe.a = ca(D), Ur());
  }
  async function Mr() {
    const y = ++W;
    K = !0, ce({ loading: !0 });
    const P = () => {
      if (!a.readAhead) return r.length;
      const Ye = Gn(s, ye(), ye() + window.innerHeight * (1 + Nl));
      return Ye ? s[Ye[1]].to : 0;
    }, j = [], H = /* @__PURE__ */ new Map(), se = () => {
      if (!ne || window.scrollY <= 0) return j.length >= P();
      const Ye = ar(), st = Ye.filter((nt) => H.has(nt.id)).map((nt) => H.get(nt.id));
      return st.length * 2 > Ye.length && j.length >= Math.max(...st) + 2 * ia().length;
    };
    let _e = null, Me = !1;
    try {
      do {
        const st = await a.fetchPage(_e);
        if (y !== W) return;
        _e === null && (_ = st.parts ?? null);
        for (const nt of st.photos) {
          if (ne) for (const Ct of nt.m ?? [nt]) H.set(Ct.id, j.length);
          j.push(nt);
        }
        _e = st.next, At(st);
      } while (_e !== null && !se());
      const Ye = ne ? ar() : null;
      ne = !1, K = !1, T = _e, F = _e === null, Kn(() => {
        r.length = 0, m.length = 0, fe(j);
      }, Ye);
    } catch (Ye) {
      Me = !0, y === W && ce({ error: String(Ye) });
    } finally {
      y === W && (Me && (K = !1), ce({ loading: !1, count: r.length, exhausted: Z(), total: C, tiles: I, stacked: E }), Me || wt());
    }
  }
  function Kr() {
    if (!$) return;
    const y = n.clientWidth;
    y === V || y <= 0 || (V = y, Kn());
  }
  let Gr = !1, nn = null, Na = 0, Zn = null, Ua = !1;
  function ae(y, P) {
    const j = n.getBoundingClientRect();
    return { x: y - j.left, y: P - j.top };
  }
  function ze(y) {
    Zn || (Zn = document.createElement("div"), Zn.className = "marquee", n.appendChild(Zn)), Zn.hidden = !1, Zn.style.width = y.right - y.left + "px", Zn.style.height = y.bottom - y.top + "px", Zn.style.transform = "translate(" + y.left + "px," + y.top + "px)";
  }
  function qe() {
    if (!nn) return;
    const { x: y, y: P } = ae(nn.cx, nn.cy);
    if (!nn.live) {
      if (Math.abs(y - nn.ax) < tu && Math.abs(P - nn.ay) < tu) return;
      nn.live = !0, a.sweepStart(nn.index === null ? null : r[nn.index], nn.index);
    }
    const j = {
      left: Math.min(nn.ax, y),
      right: Math.max(nn.ax, y),
      top: Math.min(nn.ay, P),
      bottom: Math.max(nn.ay, P)
    };
    ze(j), a.sweepMove(Tl(s, r, V, j, g).map((H) => r[H]));
  }
  function Et(y) {
    if (ua(), Ua = !1, !Gr || y.button !== 0 || y.shiftKey) return;
    const { x: P, y: j } = ae(y.clientX, y.clientY), se = Tl(s, r, V, { left: P, top: j, right: P, bottom: j }, g);
    nn = {
      ax: P,
      ay: j,
      cx: y.clientX,
      cy: y.clientY,
      index: se.length ? se[0] : null,
      live: !1
    }, window.addEventListener("pointermove", It), window.addEventListener("pointerup", Xt), window.addEventListener("pointercancel", Xt);
  }
  function It(y) {
    nn && (nn.cx = y.clientX, nn.cy = y.clientY, !Na && (Na = requestAnimationFrame(() => {
      Na = 0, qe();
    })));
  }
  function Xt(y) {
    if (!nn) return;
    window.removeEventListener("pointermove", It), window.removeEventListener("pointerup", Xt), window.removeEventListener("pointercancel", Xt), cancelAnimationFrame(Na), Na = 0, nn.cx = y.clientX, nn.cy = y.clientY, qe();
    const P = nn.live;
    nn = null, Zn && (Zn.hidden = !0), P && (Ua = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Et);
  function dn(y) {
    const P = y.target.closest(".tile");
    if (P || !d) return P;
    const { x: j, y: H } = ae(y.clientX, y.clientY), [se] = Tl(s, r, V, { left: j, top: H, right: j, bottom: H }, g);
    return se === void 0 ? null : (Pt(!0), l.get(se) ?? null);
  }
  function Dn(y) {
    if (Ua) {
      Ua = !1;
      return;
    }
    const P = y.target.closest(".day");
    if (P) {
      a.head(o[Number(P.dataset.head)], y);
      return;
    }
    const j = dn(y);
    if (!j || !n.contains(j)) return;
    const H = Number(j.dataset.index), se = r[H];
    se && a.activate && a.activate(se, y, j, H);
  }
  n.addEventListener("click", Dn);
  let or = null;
  const Xr = matchMedia("(prefers-reduced-motion: reduce)");
  function da(y) {
    const P = En.get(y.target.closest(".tile"));
    for (const H of P?.cards ?? []) H.classList.remove("prompt");
    const j = y.type === "pointerover" && y.pointerType === "mouse" && !Xr.matches ? P?.deck : null;
    j !== or && (or?.open(!1), j?.open(!0), or = j);
  }
  n.addEventListener("pointerover", da), n.addEventListener("pointerleave", da);
  const vn = new MutationObserver(b.redraw);
  vn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function xn(y) {
    const P = a.menu && dn(y);
    if (!P) return;
    const j = Number(P.dataset.index);
    r[j] && a.menu(r[j], y, P, j);
  }
  n.addEventListener("contextmenu", xn), window.addEventListener("scroll", na, { passive: !0 });
  let jn = 0;
  const lr = new ResizeObserver(() => {
    clearTimeout(jn), jn = setTimeout(Kr, 100);
  });
  lr.observe(n);
  const Vr = new IntersectionObserver(
    (y) => {
      $ && y.some((P) => P.isIntersecting) && ht();
    },
    { rootMargin: "0px 0px " + Zc + "px 0px" }
  );
  Vr.observe(t);
  let Ks = 3, Er = 0;
  function Ma() {
    !a.readAhead || a.sparing || Ks-- <= 0 || (pe = null, d = Bb(n, {
      next: (y) => $ ? en(y) : [],
      colour: He,
      arrived: () => {
        d.freshen() && Pt();
      },
      idle: Bt,
      lost: () => {
        d = null, Sa(), Kn(), wt(), Er = setTimeout(() => {
          Ma(), wt();
        }, cw);
      }
    }));
  }
  return V = n.clientWidth, ht(), Ma(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(y = null, P = !1) {
      W++, ne = !1;
      for (const j of Y?.pictures ?? []) j.complete || j.removeAttribute("src");
      if (a.readAhead && r.length) {
        Y = { order: y, beside: P, pictures: [] }, K = !0, Ft = Wt();
        return;
      }
      K = !1, bn(y, P), Pt(), ht();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(y) {
      const P = typeof y == "number" ? y : null;
      P !== C && (C = P, he(), ce({ total: C }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [y, P] of mt) a.fillHead(P, o[y], et(o[y].at));
      if (a.fill)
        for (const [y, P] of l)
          a.fill(P, r[y]), xt(P);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(y, P = O, j = M, H = A) {
      Y && (Object.assign(Y, { order: j, beside: H }), [j, H] = [M, A]);
      const se = y === g && j === M && H === A;
      if (!(se && P === O)) {
        if (se && (Fe || jr())) {
          Sr(P);
          return;
        }
        g = y, O = P, D = zs(P), M = j, A = H, V = n.clientWidth, Kn(), wt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(y) {
      y !== $ && ($ = y, ua(), clearTimeout(at), y && (window.scrollTo(0, ee), Kr(), Pt(!0), q ? this.refresh() : it() ? ht() : wt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return q = !$, q ? Promise.resolve() : (Y ? this.reset(Y.order, Y.beside) : Ft = Mr(), Ft);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ne = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(y) {
      return { item: r[y], tile: l.get(y) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(y) {
      const P = (H) => H.id === y || H.m?.some((se) => se.id === y);
      let j = 0;
      for (; ; ) {
        for (; j < r.length; j++) if (P(r[j])) return j;
        if (m.length) {
          In();
          continue;
        }
        if (F) return -1;
        const H = r.length;
        if (await ht(), r.length === H) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(y) {
      Fe && (ua(), Pt(!0));
      const P = l.get(y);
      P && (P.classList.add("found"), setTimeout(() => P.classList.remove("found"), vw));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(y) {
      for (ua(); y >= h && !Z(); ) {
        const se = h;
        if (await ht(), h === se) break;
      }
      const P = s.find((se) => se.to > y);
      if (!P) return null;
      const j = Math.max(0, (window.innerHeight - P.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + P.top - j)), Pt(!0);
      const H = l.get(y);
      return H ? { item: r[y], tile: H } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: ua,
    unfold: In,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(y) {
      l.get(y)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(y) {
      Gr = y;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(y) {
      const P = W, j = Dr(r, y, M);
      let H = y;
      for (; !oi(r, H, M); ) H--;
      for (; ; ) {
        const se = et(H), _e = r.length;
        if (Z() || H + se.length < _e - Ni) return { from: H, day: j, items: se };
        if (await ht(), P !== W || r.length === _e) return { from: y, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(y, P) {
      return r.slice(Math.min(y, P), Math.max(y, P) + 1);
    },
    destroy() {
      W++, $ = !1, n.removeEventListener("click", Dn), n.removeEventListener("pointerover", da), n.removeEventListener("pointerleave", da), vn.disconnect(), b.destroy(), n.removeEventListener("contextmenu", xn), clearTimeout(at), n.removeEventListener("pointerdown", Et), window.removeEventListener("pointermove", It), window.removeEventListener("pointerup", Xt), window.removeEventListener("pointercancel", Xt), window.removeEventListener("scroll", na), lr.disconnect(), Vr.disconnect(), clearTimeout(jn), clearTimeout(Ne), clearTimeout(Er), cancelAnimationFrame(Tt), cancelAnimationFrame(oe), Sa(), d?.destroy(), cancelAnimationFrame(Na), Zn?.remove();
    }
  };
}
var Tw = /* @__PURE__ */ S("<small> </small>"), Aw = /* @__PURE__ */ S('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), Rw = /* @__PURE__ */ S('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function ou(n, t) {
  Dt(t, !0);
  let a = re(t, "key", 3, ""), r = re(t, "grouped", 3, ""), s = re(t, "total", 3, null), o = re(t, "triage", 3, !1), l = re(t, "look", 3, "plain"), i = re(t, "tall", 3, Ys), u = re(t, "active", 3, !0), c = re(t, "dated", 3, null), d = re(t, "dates", 3, "above"), b = re(t, "excludedDirs", 19, () => []), h = re(t, "selecting", 3, !1), m = re(t, "selectedKeys", 19, () => []), k = re(t, "onActivate", 3, () => {
  }), _ = re(t, "onMenu", 3, null), g = re(t, "onDay", 3, () => {
  }), x = re(t, "onOverride", 3, async () => null), M = re(t, "onExcludeFolder", 3, () => {
  }), A = re(t, "onState", 3, () => {
  }), O = re(t, "onSweepStart", 3, () => {
  }), D = re(t, "onSweepMove", 3, () => {
  }), R = re(t, "onSweepEnd", 3, () => {
  }), T = /* @__PURE__ */ X(null), C = /* @__PURE__ */ X(null), I = /* @__PURE__ */ X(null), E = null, F = "", K = "";
  const V = /* @__PURE__ */ B(() => new Set(m())), W = { null: "exclude", exclude: "include", include: "clear" };
  function oe(J) {
    const xe = J.toLowerCase().startsWith(Fs.toLowerCase()) ? J.slice(Fs.length + 1) : J;
    return xe.length > 64 ? "…" + xe.slice(-64) : xe;
  }
  function ce(J) {
    const xe = document.createElement("div");
    xe.className = "tile-path", J.appendChild(xe);
    const Be = document.createElement("button");
    Be.className = "chip", Be.type = "button", J.appendChild(Be);
    const et = document.createElement("button");
    et.className = "dirchip", et.type = "button", et.textContent = "Exclude folder", J.appendChild(et);
  }
  function $(J, xe) {
    const Be = J.querySelector(".tile-path");
    Be && (Be.textContent = xe.p ? oe(xe.p) : "");
    const et = J.querySelector(".dirchip");
    if (et) {
      const bt = Sd(xe.p ?? ""), lt = bt !== "" && Ci(b(), bt);
      et.hidden = bt === "", et.disabled = lt, et.dataset.state = lt ? "exclude" : "none", et.title = lt ? `Already excluded: ${bt}` : `Exclude everything in ${bt}, subfolders too`;
    }
    const _t = J.querySelector(".chip");
    _t && (_t.dataset.state = xe.o || "none", _t.textContent = xe.o === "exclude" ? "Excluded" : xe.o === "include" ? "Kept" : "Exclude this file", _t.title = xe.o === "exclude" ? "You excluded this file. Click to keep it" : xe.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ee = /* @__PURE__ */ B(() => d() === "off" ? null : c()), ue = /* @__PURE__ */ B(() => d() === "beside"), q = fb();
  let Y = !0, ne = !1;
  function Z() {
    if (Y && e(T).clientWidth > 0) {
      const J = zs(i());
      q.update(E.itemsBetween(0, 1 / 0), e(T).clientWidth, l(), ne, e(ee), e(ue), J), Y = !1;
    }
    return q;
  }
  const fe = (J) => u() ? Z().dayAt(J) : void 0;
  let Se = /* @__PURE__ */ X(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ve() {
    Y = !0, e(ee) && requestIdleCallback(() => {
      e(T) && e(ee) && p(Se, Z() && ne ? q.months() : []);
    });
  }
  let he = null;
  function ye(J) {
    const xe = J.target.closest(".tile");
    if (!xe || J.ctrlKey || J.altKey || J.metaKey) return;
    const Be = Number(xe.dataset.index);
    if (J.key === "Tab" && J.shiftKey) {
      e(I).tabIndex = -1, setTimeout(() => e(I).tabIndex = 0);
      return;
    }
    if (J.key === "Enter" || J.key === " " && h()) {
      J.preventDefault(), J.repeat || k()(E.at(Be).item, xe, Be, J.shiftKey);
      return;
    }
    const et = Z().step(Be, J.key, window.innerHeight - e(T).offsetTop, he);
    et && (J.preventDefault(), he = et.goal, et.at !== Be && We(et.at));
  }
  async function We(J) {
    Q(J), E.at(J).tile || await E.walkTo(J), E.focus(J);
  }
  function Q(J) {
    const { top: xe, height: Be, lead: et } = q.rowOf(J), _t = xe - et, bt = Be + et, lt = h() ? 78 : 14, Tt = _t + bt + e(T).offsetTop + lt - window.innerHeight;
    window.scrollY > _t ? window.scrollTo(0, _t) : window.scrollY < Tt && window.scrollTo(0, Tt);
  }
  function be() {
    E.finishZoom();
    const J = Z().firstBelow(window.scrollY);
    J >= 0 && We(J);
  }
  function ie(J) {
    const xe = J.target.closest(".tile"), Be = xe && E.at(Number(xe.dataset.index)).item;
    if (!Be) return;
    const et = Be.d ? mr(Be.d) : "No date";
    xe.setAttribute("role", "button"), xe.setAttribute("aria-label", Be.n > 1 ? `${et}, stack of ${Be.n}` : et);
  }
  function me() {
    e(I).tabIndex = 0, e(I).addEventListener("focus", be), e(T).addEventListener("keydown", ye), e(T).addEventListener("pointerdown", () => he = null), e(T).addEventListener("focusin", ie);
  }
  function Ve(J) {
    const xe = document.createElement("span");
    xe.className = "tick", J.appendChild(xe);
  }
  function $e(J, xe) {
    J.dataset.selected = e(V).has(el(xe)) ? "on" : "off";
  }
  function Ke() {
    const J = document.createElement("div");
    J.className = "day", J.setAttribute("role", "heading"), J.setAttribute("aria-level", "2");
    const xe = document.createElement("button");
    xe.type = "button", xe.className = "day-name", xe.tabIndex = -1;
    const Be = document.createElement("button");
    return Be.type = "button", Be.className = "day-all", Be.tabIndex = -1, J.append(xe, Be), J;
  }
  function Ce(J, xe, Be, et) {
    const _t = rg(xe, Be);
    J.replaceChildren(...["date", "weekday", "month", "year"].map((bt) => {
      const lt = document.createElement("span");
      return lt.className = bt, lt.textContent = _t[bt], lt;
    })), J.classList.toggle("first", Be), J.classList.toggle("leads", et);
  }
  let Qe = /* @__PURE__ */ X(
    null
    // the next part that is folded away
  ), Ee = /* @__PURE__ */ X(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function Je(J, xe) {
    const Be = e(Ee).find((bt) => bt.t === xe), et = document.createElement("strong");
    et.textContent = Be?.title ?? "";
    const _t = document.createElement("span");
    _t.textContent = Be?.about ?? "", J.replaceChildren(et, ` ${Be?.photos.toLocaleString() ?? ""}`, _t), J.title = "";
  }
  function ot(J, { day: xe, month: Be, w: et, beside: _t, leads: bt, part: lt = 0 }, Tt) {
    J.classList.toggle("beside", _t === !0), J.classList.toggle("part", lt > 0);
    const [Ne, gt] = J.children;
    if (Ne.disabled = lt > 0, lt) return Je(Ne, lt);
    _t ? Ce(Ne, xe, Be, bt) : Ne.replaceChildren(...sg(xe, Be, et).flatMap(([ke, Oe], Ge) => {
      const Pe = document.createElement("strong");
      return Pe.textContent = ke, [Ge ? " · " : "", Pe, Oe && " " + Oe];
    }));
    const Nt = xe ? mr(xe) : "No date";
    Ne.title = h() || !xe ? "" : `See only ${Nt}`;
    const Pt = h() ? Tt.filter((ke) => e(V).has(el(ke))).length : 0, kt = Pt ? Pt === Tt.length ? "all" : "some" : "none";
    gt.dataset.state = kt, gt.title = kt === "all" ? "Deselect the whole day" : "Select the whole day", gt.setAttribute("aria-label", `Select the whole day, ${Nt}`), gt.setAttribute("aria-pressed", kt === "some" ? "mixed" : String(kt === "all"));
  }
  _n(() => (E = Ew(e(T), e(C), {
    fetchPage: (J) => t.fetchPage(J),
    thumbHash: Oi,
    average: Ig,
    readAhead: !o(),
    sparing: gn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ce : Ve,
    fill: o() ? $ : $e,
    look: pn(() => l()),
    tall: pn(() => i()),
    order: pn(() => e(ee)),
    beside: pn(() => e(ue)),
    folded: (J, xe) => {
      p(Qe, J, !0), p(Ee, xe ?? []);
    },
    makeHead: Ke,
    fillHead: ot,
    head: ({ day: J, at: xe, part: Be }, et) => {
      !Be && et.target.closest(".day-all, .day-name") && g()(J, xe);
    },
    laid: ve,
    menu: _() ? (J, xe, Be, et) => {
      xe.preventDefault(), _()(J, Be, et, xe.clientX, xe.clientY);
    } : null,
    onState: (J) => {
      ne = J.exhausted ?? ne, ve(), A()(J);
    },
    sweepStart: (J, xe) => O()(J, xe),
    sweepMove: (J) => D()(J),
    sweepEnd: () => R()(),
    activate: async (J, xe, Be, et) => {
      if (xe.target.closest(".dirchip")) {
        M()(J);
        return;
      }
      if (!xe.target.closest(".chip")) {
        k()(J, Be, et, xe.shiftKey);
        return;
      }
      const _t = W[J.o ?? "null"];
      J.o = await x()(J, _t), $(Be, J);
    }
  }), F = a(), K = r(), E.setSweeping(h()), E.setActive(u()), o() || me(), () => E?.destroy())), zt(() => {
    E?.setSweeping(h());
  }), zt(() => {
    const J = a(), xe = r(), Be = s(), et = u(), _t = l(), bt = i(), lt = e(ee), Tt = e(ue);
    E && (E.setActive(et), et && (Y = !0, J !== F ? (F = J, p(Se, []), E.setLook(_t, bt), E.reset(lt, Tt)) : (E.setLook(_t, bt, lt, Tt), xe !== K && E.regroup()), K = xe, Be !== null && E.setTotal(Be)));
  });
  function yt() {
    E?.finishZoom();
  }
  function Ie(J) {
    return E?.walkTo(J);
  }
  function Ze() {
    return E?.refresh();
  }
  function pe(J) {
    return E?.at(J);
  }
  function we(J) {
    E?.focus(J);
  }
  async function Te(J) {
    return await E?.indexOf(J) ?? -1;
  }
  function je(J) {
    E?.flash(J);
  }
  function at(J, xe) {
    return E?.itemsBetween(J, xe) ?? [];
  }
  async function pt(J) {
    return await E?.dayAround(J) ?? { from: J, day: null, items: [] };
  }
  let Rt = "";
  zt(() => {
    const J = b().join(`
`);
    !E || J === Rt || (Rt = J, E.refill());
  });
  let le = null, te = !1;
  zt(() => {
    const J = m(), xe = h();
    !E || J === le && xe === te || (le = J, te = xe, E.refill());
  });
  var Ae = {
    finishZoom: yt,
    walkTo: Ie,
    refresh: Ze,
    tileAt: pe,
    focusTile: we,
    indexOf: Te,
    flash: je,
    itemsBetween: at,
    dayAround: pt
  }, De = Rw();
  Ot("resize", mn, () => Y = !0);
  var ct = Xe(De);
  {
    var xt = (J) => {
      {
        let xe = /* @__PURE__ */ B(() => !u());
        _b(J, {
          dayAt: fe,
          get months() {
            return e(Se);
          },
          get hidden() {
            return e(xe);
          }
        });
      }
    };
    U(ct, (J) => {
      e(ee) && J(xt);
    });
  }
  var He = v(ct, 2);
  Un(He, (J) => p(I, J), () => e(I));
  var Le = v(He, 2);
  let ut;
  var mt = f(Le);
  Un(mt, (J) => p(C, J), () => e(C)), Un(Le, (J) => p(T, J), () => e(T));
  var Mt = v(Le, 2);
  {
    var vt = (J) => {
      const xe = /* @__PURE__ */ B(() => e(Ee).find((kt) => kt.t === e(Qe))), Be = /* @__PURE__ */ B(() => e(Ee).filter((kt) => kt.t > e(Qe)));
      var et = Aw(), _t = f(et), bt = f(_t), lt = v(bt), Tt = f(lt), Ne = v(_t, 2), gt = f(Ne), Nt = v(Ne, 2);
      {
        var Pt = (kt) => {
          var ke = Tw(), Oe = f(ke);
          N((Ge) => L(Oe, `Then ${Ge ?? ""}`), [
            () => e(Be).map((Ge) => `${Ge.photos.toLocaleString()} ${Ge.title.toLowerCase()}`).join(", ")
          ]), w(kt, ke);
        };
        U(Nt, (kt) => {
          e(Be).length && kt(Pt);
        });
      }
      N(
        (kt, ke) => {
          L(bt, `Show ${kt ?? ""} more: `), L(Tt, ke), L(gt, e(xe)?.about);
        },
        [
          () => e(xe)?.photos.toLocaleString(),
          () => e(xe)?.title.toLowerCase()
        ]
      ), G("click", _t, () => E.unfold()), w(J, et);
    };
    U(Mt, (J) => {
      e(Qe) !== null && u() && J(vt);
    });
  }
  return N(() => {
    ge(He, "hidden", !u()), ut = Ue(Le, 1, "canvas", null, ut, { selecting: h() }), ge(Le, "hidden", !u());
  }), w(n, De), jt(Ae);
}
qt(["click"]);
const Jd = "photos.stack", lu = { on: !0, level: null };
function Pw(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...lu };
  }
  return t === null || typeof t != "object" ? { ...lu } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function zw() {
  return Pw(localStorage.getItem(Jd));
}
function iu({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(Jd, JSON.stringify(a)), a;
}
function Ow(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function Il(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var Cw = /* @__PURE__ */ S('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Lw = /* @__PURE__ */ S('<th class="num svelte-1v3p82v"> </th>'), Nw = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Iw = /* @__PURE__ */ S('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Dw = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), jw = /* @__PURE__ */ S('<button type="button" class="pick svelte-1v3p82v"> </button>'), Fw = /* @__PURE__ */ S('<td class="num svelte-1v3p82v"> </td>'), Bw = /* @__PURE__ */ S('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Hw = /* @__PURE__ */ S('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function qw(n, t) {
  Dt(t, !0);
  let a = re(t, "rows", 19, () => []), r = re(t, "rules", 19, () => []), s = re(t, "root", 3, null), o = re(t, "picked", 3, null), l = re(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ B(() => t.screen.rule !== !1);
  function u(k) {
    const _ = t.screen.id === 0 && r().find((g) => g.predicate === k.key)?.term;
    return _ ? Zo(_) : t.screen.label ? t.screen.label(k) : k.key;
  }
  const c = /* @__PURE__ */ B(() => new Map(a().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : Md(r(), t.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var b = $n(), h = Xe(b);
  {
    var m = (k) => {
      var _ = Hw(), g = f(_), x = f(g), M = f(x);
      {
        var A = (I) => {
          var E = Cw();
          w(I, E);
        };
        U(M, (I) => {
          e(i) && I(A);
        });
      }
      var O = v(M), D = f(O), R = v(O, 3);
      {
        var T = (I) => {
          var E = Lw(), F = f(E);
          N(() => L(F, t.screen.heading[1])), w(I, E);
        };
        U(R, (I) => {
          t.screen.heading[1] && I(T);
        });
      }
      var C = v(g);
      St(C, 21, a, ja, (I, E, F) => {
        const K = /* @__PURE__ */ B(() => e(c).get(e(E).key));
        var V = Bw();
        let W;
        var oe = f(V);
        {
          var ce = (Q) => {
            const be = /* @__PURE__ */ B(() => l().has(e(E).key));
            var ie = Iw(), me = f(ie);
            let Ve;
            var $e = f(me);
            {
              var Ke = (Ce) => {
                var Qe = Nw();
                w(Ce, Qe);
              };
              U($e, (Ce) => {
                e(be) && Ce(Ke);
              });
            }
            N(
              (Ce) => {
                Ve = Ue(me, 1, "check svelte-1v3p82v", null, Ve, { on: e(be) }), ge(me, "aria-checked", e(be)), ge(me, "aria-label", `Tick ${Ce ?? ""}`);
              },
              [() => u(e(E))]
            ), G("click", me, (Ce) => {
              Ce.stopPropagation(), t.oncheck(e(E), F, Ce.shiftKey);
            }), w(Q, ie);
          };
          U(oe, (Q) => {
            e(i) && Q(ce);
          });
        }
        var $ = v(oe), ee = f($), ue = f(ee);
        {
          var q = (Q) => {
            var be = Dw(), ie = f(be);
            N(() => {
              ge(be, "aria-label", d[e(K)]), ge(ie, "d", e(K) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), w(Q, be);
          };
          U(ue, (Q) => {
            e(K) && Q(q);
          });
        }
        var Y = v(ee, 2);
        {
          var ne = (Q) => {
            var be = jw(), ie = f(be);
            N(
              (me) => {
                ge(be, "aria-pressed", o() === e(E).key), L(ie, me);
              },
              [() => u(e(E))]
            ), w(Q, be);
          }, Z = (Q) => {
            var be = fn();
            N((ie) => L(be, ie), [() => u(e(E))]), w(Q, be);
          };
          U(Y, (Q) => {
            t.screen.sheet !== !1 ? Q(ne) : Q(Z, -1);
          });
        }
        var fe = v($), Se = f(fe), ve = v(fe), he = f(ve), ye = v(ve);
        {
          var We = (Q) => {
            var be = Fw(), ie = f(be);
            N(() => L(ie, e(E).detail ?? "")), w(Q, be);
          };
          U(ye, (Q) => {
            t.screen.heading[1] && Q(We);
          });
        }
        N(
          (Q, be) => {
            W = Ue(V, 1, "svelte-1v3p82v", null, W, {
              picked: o() === e(E).key,
              clickable: t.screen.sheet !== !1
            }), Ue(ee, 1, `mark ${e(K) ?? "" ?? ""}`, "svelte-1v3p82v"), ge(ee, "title", d[e(K)] ?? ""), L(Se, Q), L(he, be);
          },
          [() => ft(e(E).paths), () => ea(e(E).bytes)]
        ), G("click", V, () => t.onpick(e(E))), w(I, V);
      }), N(() => L(D, t.screen.heading[0] ?? "")), w(k, _);
    };
    U(h, (k) => {
      a().length && k(m);
    });
  }
  w(n, b), jt();
}
qt(["click"]);
var Ww = /* @__PURE__ */ Vn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Yw = /* @__PURE__ */ S('<button class="menu svelte-1q6vvua"> </button>'), Uw = /* @__PURE__ */ S('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Kw = /* @__PURE__ */ S('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function cu(n, t) {
  Dt(t, !0);
  let a = re(t, "error", 3, !1), r = re(t, "action", 3, null), s = re(t, "onclose", 3, () => {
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
  var c = Kw();
  let d;
  var b = f(c);
  {
    var h = (A) => {
      var O = Ww();
      w(A, O);
    };
    U(b, (A) => {
      a() && A(h);
    });
  }
  var m = v(b, 2), k = f(m), _ = v(m, 2);
  {
    var g = (A) => {
      var O = Yw(), D = f(O);
      N(() => L(D, r().label)), G("click", O, () => {
        r().run(), s()();
      }), w(A, O);
    };
    U(_, (A) => {
      r() && A(g);
    });
  }
  var x = v(_, 2);
  {
    var M = (A) => {
      var O = Uw();
      G("click", O, () => s()()), w(A, O);
    };
    U(x, (A) => {
      a() && A(M);
    });
  }
  Rn(c, (A) => Pn?.(A)), N(() => {
    d = Ue(c, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), L(k, t.text);
  }), Ot("pointerenter", c, i), Ot("pointerleave", c, u), G("focusin", c, i), G("focusout", c, u), ka(1, c, () => js, () => ({ duration: 180 })), ka(2, c, () => js, () => ({ duration: 120 })), w(n, c), jt();
}
qt(["focusin", "focusout", "click"]);
var Gw = /* @__PURE__ */ Vn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Xw = /* @__PURE__ */ S('<button class="twisty svelte-pucy57"><!></button>'), Vw = /* @__PURE__ */ S('<span class="twisty svelte-pucy57"></span>'), Jw = /* @__PURE__ */ S('<span class="name root svelte-pucy57"> </span>'), Zw = /* @__PURE__ */ S('<button class="name svelte-pucy57"> </button>'), Qw = /* @__PURE__ */ S('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), $w = /* @__PURE__ */ S('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), ey = /* @__PURE__ */ S('<div class="note svelte-pucy57"> </div>'), ty = /* @__PURE__ */ S('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), ny = /* @__PURE__ */ S('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), ay = /* @__PURE__ */ S('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function ry(n, t) {
  Dt(t, !0);
  let a = re(t, "version", 3, 0), r = re(t, "excludedDirs", 19, () => []), s = re(t, "picked", 3, null), o = re(t, "busy", 3, !1), l = /* @__PURE__ */ X(Yt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ X(Yt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ X(Yt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ X(Yt(/* @__PURE__ */ new Set()));
  async function d(x) {
    p(u, new Set(e(u)).add(x), !0);
    const M = await t.onload(x), A = new Map(e(l)), O = new Set(e(c));
    M ? (A.set(x, M), O.delete(x)) : O.add(x), p(l, A, !0), p(c, O, !0), p(u, new Set([...e(u)].filter((D) => D !== x)), !0);
  }
  function b(x) {
    if (e(i).has(x)) {
      p(i, new Set([...e(i)].filter((M) => M !== x)), !0);
      return;
    }
    p(i, new Set(e(i)).add(x), !0), e(l).has(x) || d(x);
  }
  let h = -1;
  zt(() => {
    const x = a();
    if (x !== h) {
      h = x, e(i).has(t.root) || p(i, new Set(e(i)).add(t.root), !0);
      for (const M of e(i)) d(M);
    }
  });
  const m = /* @__PURE__ */ B(() => {
    const x = [], M = (R, T, C, I, E, F) => {
      const K = e(l).get(R), V = e(i).has(R);
      if (x.push({
        key: R,
        name: T,
        depth: C,
        paths: I,
        bytes: E,
        deeper: F,
        expanded: V,
        here: K?.here ?? null,
        truncated: !!K?.truncated,
        loading: e(u).has(R),
        failed: e(c).has(R),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ci(r(), R)
      }), !(!V || !K))
        for (const W of K.children)
          M(W.path, W.name, C + 1, W.paths, W.bytes, W.deeper);
    }, A = e(l).get(t.root), O = A ? A.children.reduce((R, T) => R + T.paths, 0) + A.here.paths : 0, D = A ? A.children.reduce((R, T) => R + T.bytes, 0) + A.here.bytes : 0;
    return M(t.root, t.root, 0, O, D, !0), x;
  }), k = 8;
  var _ = ay(), g = v(f(_), 2);
  St(g, 17, () => e(m), (x) => x.key, (x, M) => {
    var A = ny(), O = Xe(A);
    let D;
    var R = f(O);
    let T;
    var C = v(R, 2);
    {
      var I = (ve) => {
        var he = Xw(), ye = f(he);
        {
          var We = (be) => {
            var ie = fn("…");
            w(be, ie);
          }, Q = (be) => {
            var ie = Gw(), me = f(ie);
            N(() => ge(me, "d", e(M).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), w(be, ie);
          };
          U(ye, (be) => {
            e(M).loading ? be(We) : be(Q, -1);
          });
        }
        N(() => {
          ge(he, "aria-expanded", e(M).expanded), ge(he, "aria-label", `${e(M).expanded ? "Close" : "Open"} ${e(M).name ?? ""}`), ge(he, "title", e(M).expanded ? "Close" : "Open");
        }), G("click", he, () => b(e(M).key)), w(ve, he);
      }, E = (ve) => {
        var he = Vw();
        w(ve, he);
      };
      U(C, (ve) => {
        e(M).deeper ? ve(I) : ve(E, -1);
      });
    }
    var F = v(C, 2);
    {
      var K = (ve) => {
        var he = Jw(), ye = f(he);
        N(() => L(ye, e(M).key)), w(ve, he);
      }, V = (ve) => {
        var he = Zw(), ye = f(he);
        N(() => {
          ge(he, "title", `Show the kept files in ${e(M).key ?? ""}`), L(ye, e(M).name);
        }), G("click", he, () => t.onpick(e(M))), w(ve, he);
      };
      U(F, (ve) => {
        e(M).depth === 0 ? ve(K) : ve(V, -1);
      });
    }
    var W = v(F, 2), oe = f(W), ce = v(W, 2), $ = f(ce), ee = v(ce, 2), ue = f(ee);
    {
      var q = (ve) => {
        var he = Qw();
        N(() => {
          he.disabled = o() || e(M).excluded, ge(he, "aria-label", `Exclude ${e(M).name ?? ""}`), ge(he, "title", e(M).excluded ? "Already excluded" : `Exclude everything in ${e(M).key}, subfolders included. Saved at once.`);
        }), G("click", he, () => t.onexclude(e(M))), w(ve, he);
      };
      U(ue, (ve) => {
        e(M).depth > 0 && ve(q);
      });
    }
    var Y = v(O, 2);
    {
      var ne = (ve) => {
        var he = $w();
        let ye;
        N((We) => ye = Vt(he, "", ye, We), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
          })
        ]), w(ve, he);
      }, Z = (ve) => {
        var he = ey();
        let ye;
        var We = f(he);
        N(
          (Q, be, ie) => {
            ye = Vt(he, "", ye, Q), L(We, `${be ?? ""} files directly inside · ${ie ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
            }),
            () => ft(e(M).here.paths),
            () => ea(e(M).here.bytes)
          ]
        ), w(ve, he);
      };
      U(Y, (ve) => {
        e(M).expanded && e(M).failed ? ve(ne) : e(M).expanded && e(M).here && e(M).here.paths > 0 && ve(Z, 1);
      });
    }
    var fe = v(Y, 2);
    {
      var Se = (ve) => {
        var he = ty();
        let ye;
        N((We) => ye = Vt(he, "", ye, We), [
          () => ({
            "padding-left": `${Math.min(e(M).depth, k) * 11 + 24}px`
          })
        ]), w(ve, he);
      };
      U(fe, (ve) => {
        e(M).truncated && ve(Se);
      });
    }
    N(
      (ve, he, ye) => {
        D = Ue(O, 1, "row svelte-pucy57", null, D, {
          picked: s() === e(M).key,
          gone: e(M).excluded
        }), T = Vt(R, "", T, ve), L(oe, he), L($, ye);
      },
      [
        () => ({ width: `${Math.min(e(M).depth, k) * 11}px` }),
        () => ft(e(M).paths),
        () => ea(e(M).bytes)
      ]
    ), w(x, A);
  }), w(n, _), jt();
}
qt(["click"]);
var sy = /* @__PURE__ */ S('<button title="Back to its default">↺</button>'), oy = /* @__PURE__ */ S('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), ly = /* @__PURE__ */ S('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), iy = /* @__PURE__ */ S('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), cy = /* @__PURE__ */ S('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), uy = /* @__PURE__ */ S('<li><code class="svelte-1hh0fwb"> </code> </li>'), dy = /* @__PURE__ */ S(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), fy = /* @__PURE__ */ S('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function vy(n, t) {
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
        ["headerSide", "Sides", 0, (K) => Math.floor(K / 2), 1],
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
  let i = /* @__PURE__ */ X(Yt(Zv())), u = /* @__PURE__ */ X(!0), c = /* @__PURE__ */ X(!1), d = /* @__PURE__ */ X(Yt(Si())), b = /* @__PURE__ */ X(Yt(window.innerWidth));
  const h = (K) => e(d) === "light" ? K.light : K.dark, m = (K) => K in ts ? ts : gr, k = (K) => `rgba(${K.r}, ${K.g}, ${K.b}, ${K.a})`, _ = /* @__PURE__ */ B(() => JSON.stringify(e(i), null, 2));
  _n(() => {
    const K = localStorage.getItem(a);
    if (K)
      try {
        p(i, yl(JSON.parse(K)), !0);
        return;
      } catch {
      }
    ki();
  });
  function g(K) {
    p(i, yl({ ...e(i), ...K }), !0), localStorage.setItem(a, JSON.stringify(e(i))), p(c, !1);
  }
  function x(K) {
    p(i, yl(K), !0), localStorage.setItem(a, JSON.stringify(e(i))), p(c, !1);
  }
  function M(K) {
    g({ [K]: m(K)[K] });
  }
  function A() {
    p(d, Mi(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function O() {
    await navigator.clipboard.writeText(e(_)), p(c, !0);
  }
  var D = fy();
  let R;
  var T = f(D), C = v(f(T), 4), I = f(C), E = v(T, 2);
  {
    var F = (K) => {
      var V = dy();
      {
        const Ve = (Ke, Ce = $t, Qe = $t, Ee = $t) => {
          var Je = sy();
          let ot;
          N(() => {
            ot = Ue(Je, 1, "undo svelte-1hh0fwb", null, ot, { idle: !Qe() }), ge(Je, "aria-label", `Reset ${Ce() ?? ""}`);
          }), G("click", Je, function(...yt) {
            Ee()?.apply(this, yt);
          }), w(Ke, Je);
        };
        var W = v(f(V), 2);
        St(W, 17, () => r, ja, (Ke, Ce) => {
          var Qe = ly(), Ee = f(Qe), Je = f(Ee), ot = v(Ee, 2), yt = f(ot), Ie = v(ot, 2);
          St(Ie, 17, () => e(Ce).rows, ja, (Ze, pe) => {
            var we = /* @__PURE__ */ B(() => cs(e(pe), 5));
            let Te = () => e(we)[0], je = () => e(we)[1], at = () => e(we)[2], pt = () => e(we)[3], Rt = () => e(we)[4];
            const le = /* @__PURE__ */ B(() => e(i)[Te()] !== m(Te())[Te()]), te = /* @__PURE__ */ B(() => typeof pt() == "function" ? pt()(e(b)) : pt());
            var Ae = oy();
            let De;
            var ct = f(Ae), xt = f(ct), He = v(ct, 2), Le = v(He, 2), ut = v(Le, 2);
            Ve(ut, je, () => e(le), () => () => M(Te())), N(() => {
              De = Ue(Ae, 1, "row svelte-1hh0fwb", null, De, { moved: e(le) }), L(xt, je()), ge(He, "min", at()), ge(He, "max", e(te)), ge(He, "step", Rt()), ge(He, "aria-label", je()), hr(He, e(i)[Te()]), ge(Le, "min", at()), ge(Le, "max", e(te)), ge(Le, "step", Rt()), ge(Le, "aria-label", `${je() ?? ""} value`), hr(Le, e(i)[Te()]);
            }), G("input", He, (mt) => g({ [Te()]: Number(mt.currentTarget.value) })), G("input", Le, (mt) => g({ [Te()]: Number(mt.currentTarget.value) })), w(Ze, Ae);
          }), N(() => {
            L(Je, e(Ce).title), L(yt, e(Ce).note);
          }), w(Ke, Qe);
        });
        var oe = v(W, 2), ce = f(oe), $ = v(oe, 2), ee = f($), ue = v($, 2);
        St(ue, 17, () => Jv, ja, (Ke, Ce) => {
          const Qe = /* @__PURE__ */ B(() => h(e(Ce))), Ee = /* @__PURE__ */ B(() => e(i)[e(Qe)]), Je = /* @__PURE__ */ B(() => e(Ce).base[e(Qe)]);
          var ot = cy(), yt = f(ot), Ie = f(yt), Ze = v(Ie), pe = f(Ze), we = v(yt, 2), Te = f(we), je = v(we, 2);
          St(je, 17, () => o, ja, (le, te) => {
            var Ae = /* @__PURE__ */ B(() => cs(e(te), 3));
            let De = () => e(Ae)[0], ct = () => e(Ae)[1], xt = () => e(Ae)[2];
            const He = /* @__PURE__ */ B(() => e(Ee)[De()] !== e(Je)[De()]);
            var Le = iy();
            let ut;
            var mt = f(Le), Mt = f(mt), vt = v(mt, 2), J = v(vt, 2), xe = v(J, 2);
            Ve(xe, ct, () => e(He), () => () => g({
              [e(Qe)]: { ...e(Ee), [De()]: e(Je)[De()] }
            })), N(() => {
              ut = Ue(Le, 1, "row svelte-1hh0fwb", null, ut, { moved: e(He) }), L(Mt, ct()), ge(vt, "max", xt()), ge(vt, "step", xt() === 1 ? 0.01 : 1), ge(vt, "aria-label", `${e(d) ?? ""} ${s[e(Ce).dark].title ?? ""} ${ct() ?? ""}`), hr(vt, e(Ee)[De()]), ge(J, "max", xt()), ge(J, "step", xt() === 1 ? 0.01 : 1), ge(J, "aria-label", `${e(d) ?? ""} ${s[e(Ce).dark].title ?? ""} ${ct() ?? ""} value`), hr(J, e(Ee)[De()]);
            }), G("input", vt, (Be) => g({
              [e(Qe)]: {
                ...e(Ee),
                [De()]: Number(Be.currentTarget.value)
              }
            })), G("input", J, (Be) => g({
              [e(Qe)]: {
                ...e(Ee),
                [De()]: Number(Be.currentTarget.value)
              }
            })), w(le, Le);
          });
          var at = v(je, 2);
          let pt;
          var Rt = f(at);
          N(
            (le, te) => {
              L(Ie, `${s[e(Ce).dark].title ?? ""} `), L(pe, e(d)), L(Te, s[e(Ce).dark].note), pt = Vt(at, "", pt, le), L(Rt, te);
            },
            [
              () => ({ background: k(e(Ee)) }),
              () => k(e(Ee))
            ]
          ), w(Ke, ot);
        });
        var q = v(ue, 2), Y = v(f(q), 4);
        let $e;
        var ne = f(Y), Z = f(ne), fe = v(ne, 2);
        Ve(fe, () => "Blur at the edge", () => e(i).blurEdge !== ts.blurEdge, () => () => M("blurEdge"));
        var Se = v(q, 2), ve = v(f(Se), 4);
        St(ve, 21, () => l, ja, (Ke, Ce) => {
          var Qe = /* @__PURE__ */ B(() => cs(e(Ce), 2));
          let Ee = () => e(Qe)[0], Je = () => e(Qe)[1];
          var ot = uy(), yt = f(ot), Ie = f(yt), Ze = v(yt);
          N(() => {
            L(Ie, Ee()), L(Ze, ` — ${Je() ?? ""}`);
          }), w(Ke, ot);
        });
        var he = v(Se, 2), ye = v(f(he), 4), We = f(ye), Q = v(We, 2), be = v(Q, 2), ie = f(be), me = v(ye, 2);
        N(() => {
          L(ce, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), L(ee, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), $e = Ue(Y, 1, "row toggle svelte-1hh0fwb", null, $e, { moved: e(i).blurEdge !== ts.blurEdge }), Hv(Z, e(i).blurEdge), L(ie, e(c) ? "Copied" : "Copy"), hr(me, e(_));
        }), G("click", $, A), G("change", Z, (Ke) => g({ blurEdge: Ke.currentTarget.checked })), G("click", We, () => x(gr)), G("click", Q, () => x(ts)), G("click", be, O);
      }
      w(K, V);
    };
    U(E, (K) => {
      e(u) && K(F);
    });
  }
  N(() => {
    R = Ue(D, 1, "tuner svelte-1hh0fwb", null, R, { folded: !e(u) }), ge(C, "title", e(u) ? "Fold away" : "Open"), L(I, e(u) ? "–" : "+");
  }), cd("innerWidth", (K) => p(b, K, !0)), G("click", C, () => p(u, !e(u))), w(n, D), jt();
}
qt(["click", "input", "change"]);
function Dl(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function hy(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function gy(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var py = /* @__PURE__ */ S('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), my = /* @__PURE__ */ S('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), _y = /* @__PURE__ */ S('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), by = /* @__PURE__ */ S('<button><span class="n svelte-1n46o8q"> </span> </button>'), wy = /* @__PURE__ */ S("<h2> </h2>"), yy = /* @__PURE__ */ S('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), xy = /* @__PURE__ */ S('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), ky = /* @__PURE__ */ S('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Sy = /* @__PURE__ */ S('<div class="tablehead svelte-1n46o8q"><!></div>'), My = /* @__PURE__ */ S('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Ey = /* @__PURE__ */ S("<!> <!> <!>", 1), Ty = /* @__PURE__ */ S('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Ay = /* @__PURE__ */ S('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Ry = /* @__PURE__ */ S(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Py = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), zy = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Oy = /* @__PURE__ */ S('<div class="empty svelte-1n46o8q"><!></div>'), Cy = /* @__PURE__ */ S('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), Ly = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), Ny = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), Iy = /* @__PURE__ */ S('<button class="svelte-1n46o8q">Add photos</button>'), Dy = /* @__PURE__ */ S('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), jy = /* @__PURE__ */ S('<div class="nothing svelte-1n46o8q"><!></div>'), Fy = /* @__PURE__ */ S('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function By(n, t) {
  Dt(t, !0);
  const a = location.pathname === "/tune", r = new Dp("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ B(() => r.current ? g0 : km);
  let o = /* @__PURE__ */ X("grid"), l = /* @__PURE__ */ X(0), i = /* @__PURE__ */ X(
    null
    // screen 6's drill-down
  ), u = /* @__PURE__ */ X(Yt([])), c = /* @__PURE__ */ X(null), d = /* @__PURE__ */ X(null), b = /* @__PURE__ */ X(Yt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ X(null), m = /* @__PURE__ */ X(null), k = /* @__PURE__ */ X(null), _ = /* @__PURE__ */ X(null), g = /* @__PURE__ */ X(null), x = /* @__PURE__ */ X(!1), M = /* @__PURE__ */ X(!1), A = /* @__PURE__ */ X(!1), O = /* @__PURE__ */ X(!1), D = /* @__PURE__ */ X(Yt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), R = /* @__PURE__ */ X(null), T = /* @__PURE__ */ X(null), C = /* @__PURE__ */ X(null), I = /* @__PURE__ */ X(0);
  function E() {
    const z = new URLSearchParams(location.search).get("person");
    return !z || !/^[1-9][0-9]*$/.test(z) ? {} : (history.replaceState(null, "", location.pathname), { person: [z] });
  }
  let F = /* @__PURE__ */ X(null), K = /* @__PURE__ */ X(Yt(E())), V = /* @__PURE__ */ X("newest");
  const W = /* @__PURE__ */ B(() => e(V) === "newest" || e(V) === "oldest");
  let oe = /* @__PURE__ */ X(Yt(
    s1()
    // how much each style counts in Best photos, remembered too
  ));
  const ce = /* @__PURE__ */ B(() => e(F)?.mix?.sorts.includes(e(V)) ? e(F).mix.groups : null);
  let $ = /* @__PURE__ */ X(Yt(
    og()
    // "above" their days, "beside" them, or "off"
  )), ee = /* @__PURE__ */ X(Yt(zw())), ue = /* @__PURE__ */ X(Yt(
    K1()
    // how large the photographs are drawn, remembered too
  )), q = /* @__PURE__ */ X(null), Y = /* @__PURE__ */ X(null), ne = /* @__PURE__ */ X(null), Z = /* @__PURE__ */ X(null), fe = /* @__PURE__ */ X(Yt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Se = /* @__PURE__ */ B(() => e(ne) ? e(Z) : e(Y)), ve = /* @__PURE__ */ B(() => e(ne) ? e(fe) : e(D)), he = /* @__PURE__ */ B(() => e(o) === "grid" && !e(ne) && e(D).total === null ? e(T) : null);
  let ye = /* @__PURE__ */ X(null), We = /* @__PURE__ */ X(!1), Q = /* @__PURE__ */ X(Yt([])), be = /* @__PURE__ */ X(null), ie = null;
  const me = /* @__PURE__ */ B(() => bc[e(l)]), Ve = /* @__PURE__ */ B(() => e(me).table !== !1), $e = /* @__PURE__ */ B(() => e(Ve) || e(me).tree === !0), Ke = /* @__PURE__ */ B(() => e(me).sheet !== !1 && (e(d) !== null || !e($e))), Ce = /* @__PURE__ */ B(() => ({
    sort: e(V),
    ...e(ce) && { mix: kc(xc(e(oe), e(ce))) },
    ...Object.fromEntries(Object.entries(e(K)).filter(([, z]) => z.length > 0))
  })), Qe = /* @__PURE__ */ B(() => ({ ...e(Ce), ...Il(e(ee)) })), Ee = /* @__PURE__ */ B(() => e(K).kind?.length ? { kind: e(K).kind } : {}), Je = /* @__PURE__ */ B(() => ({ sort: "oldest", day: e(ne)?.day, ...e(Ee) })), ot = /* @__PURE__ */ B(() => ({ ...e(Je), ...Il(e(ee)) })), yt = /* @__PURE__ */ B(() => e(ee).on ? "deck" : "plain"), Ie = /* @__PURE__ */ B(() => e(Q).map((z) => z.key)), Ze = /* @__PURE__ */ B(() => cb(e(Q))), pe = /* @__PURE__ */ B(() => Gd(e(ee)));
  zt(() => {
    e(pe), pn(() => {
      p(Q, [], !0), e(
        C
        // it would bring back stacks that are gone
      )?.undo && p(C, null);
    });
  }), zt(() => {
    e(Qe), pn(() => {
      p(be, null);
    });
  });
  const we = (z) => e(o) === "grid" ? `grid:${JSON.stringify(z)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Te = /* @__PURE__ */ B(() => we(e(Ce))), je = /* @__PURE__ */ B(() => we(e(Qe))), at = /* @__PURE__ */ B(() => e(me).rule === !1 || e(b).size === 0 ? [] : e(u).filter((z) => e(b).has(z.key)).map((z) => e(me).toRule(z, e(i))).filter((z) => z && Md(e(m)?.rules ?? [], z) !== "exclude")), pt = /* @__PURE__ */ B(() => (e(m)?.rules ?? []).filter((z) => z.decision === "exclude" && z.term?.column === "dir_under").map((z) => String(z.term.value).replace(/[\\/]+$/, "").toLowerCase())), Rt = Rh();
  function le(z, de = null) {
    const { text: Re, again: dt, soon: Lt } = I0(z, gn);
    if (gn && de && dt && e(o) === "grid" && !e(ne) && e(D).total === null) {
      const an = String(z).includes("/api/") ? "Your photos did not load" : Re;
      p(
        T,
        {
          text: an,
          soon: Lt,
          retries: new Set(e(T)?.retries).add(de)
        },
        !0
      );
      return;
    }
    const cn = new Set(e(R)?.retries);
    de && dt && cn.add(de), p(R, { text: Re, retries: cn }, !0);
  }
  function te() {
    const { retries: z } = e(R);
    p(R, null);
    for (const de of z) de();
  }
  function Ae() {
    for (const z of e(T).retries) z();
  }
  zt(() => {
    if (!e(he)?.soon) return;
    const z = setInterval(() => document.hidden || Ae(), 2e4);
    return () => clearInterval(z);
  });
  async function De(z, de = null) {
    try {
      return e(R)?.retries.size || p(R, null), await z();
    } catch (Re) {
      return le(Re, de), null;
    }
  }
  function ct(z, { undo: de = null } = {}) {
    p(C, { text: z, undo: de }, !0);
  }
  const xt = () => e(Se)?.refresh();
  async function He(z) {
    const de = await z;
    return e(R)?.retries.has(xt) && p(R, null), de;
  }
  function Le({ error: z, ...de }) {
    return z && le(z, xt), de;
  }
  const ut = pd(
    () => {
      p(M, !0), De(async () => {
        const z = e(d), de = z?.at === "end" || z?.at === void 0 ? void 0 : 0, { stale: Re, value: dt } = await Rt(() => Ut.counts(z, de));
        Re || (p(m, dt, !0), p(k, z, !0));
      }).finally(() => {
        p(M, !1);
      });
    },
    220
  );
  async function mt() {
    p(_, "loading");
    const z = await De(() => Ut.files());
    p(_, z, !0), p(x, !1), p(g, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Mt(z = !1) {
    if (e(o) !== "triage" || !e(Ve)) {
      p(u, [], !0);
      return;
    }
    p(O, !0);
    const de = e(me).name === "source_folder" && e(i) ? { root: e(i) } : {};
    z && (de.live = "1");
    const Re = await De(() => Ut.screen(e(me).name, de));
    p(u, Re?.rows ?? [], !0), p(O, !1);
  }
  let vt = !1;
  zt(() => {
    e(l), e(o), pn(() => {
      p(c, null), p(d, null), p(i, null), _t(), e(o) === "triage" && (Mt(), ut.now(), vt || (vt = !0, mt()));
    });
  }), zt(() => {
    e(i), pn(() => {
      e(o) === "triage" && (_t(), Mt());
    });
  });
  async function J() {
    await De(
      async () => {
        p(F, await Ut.facets(), !0);
      },
      J
    );
  }
  _n(J), zt(() => {
    if (!e(F)) return;
    const z = e(F).stacking?.levels ?? [];
    pn(() => {
      const de = Ow(e(ee), z);
      de !== e(ee) && p(ee, iu(de), !0);
    });
  });
  function xe(z, de) {
    p(K, { ...e(K), [z]: de }, !0);
  }
  function Be(z) {
    if (e(me).sheet !== !1) {
      if (e(me).drill && !e(i)) {
        p(c, z.key, !0), p(
          d,
          {
            ...e(me).toRule(z, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), p(i, z.key, !0), ut();
        return;
      }
      p(c, z.key, !0), p(
        d,
        {
          ...e(me).toRule(z, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ut();
    }
  }
  function et(z, de, Re) {
    const dt = new Set(e(b)), Lt = !dt.has(z.key), cn = Re && e(h) !== null ? e(u).findIndex((ln) => ln.key === e(h)) : -1, [an, rn] = cn < 0 ? [de, de] : cn < de ? [cn, de] : [de, cn];
    for (let ln = an; ln <= rn; ln++)
      Lt ? dt.add(e(u)[ln].key) : dt.delete(e(u)[ln].key);
    p(b, dt, !0), p(h, z.key, !0);
  }
  function _t() {
    p(b, /* @__PURE__ */ new Set(), !0), p(h, null);
  }
  function bt(z) {
    p(d, z, !0), p(
      c,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function lt(z = !1) {
    p(d, null), p(c, null), z && p(i, null), ut.now();
  }
  async function Tt() {
    p(
      x,
      !0
      // the distinct-content number now says so on its face
    ), mi(I), await Mt(), ut.now();
  }
  async function Ne() {
    if (!e(d)) return;
    p(A, !0);
    const z = e(d).at === "end" ? void 0 : 0, de = await De(() => Ut.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      },
      z
    ));
    p(A, !1), de && (p(d, null), p(c, null), await Tt());
  }
  async function gt() {
    const z = e(at);
    if (!z.length) {
      _t();
      return;
    }
    p(A, !0);
    for (const de of z)
      if (!await De(() => Ut.addRule({
        column: de.column,
        op: de.op,
        value: de.value,
        decision: "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      }))) break;
    p(A, !1), _t(), p(d, null), p(c, null), await Tt();
  }
  async function Nt(z) {
    if (!z || Ci(e(pt), z)) return;
    p(A, !0);
    const de = await De(() => Ut.addRule({
      column: "dir_under",
      op: "=",
      value: z,
      decision: "exclude",
      note: `screen ${e(me).id} ${e(me).title}`
    }));
    p(A, !1), de && await Tt();
  }
  const Pt = (z) => Nt(Sd(z.p ?? "")), kt = (z) => Nt(z.key);
  async function ke(z) {
    p(A, !0), await De(() => Ut.deleteRule(z.id)), p(A, !1), await Tt();
  }
  async function Oe(z, de) {
    p(A, !0), await De(() => Ut.moveRule(z.id, de)), p(A, !1), await Tt();
  }
  async function Ge() {
    await De(async () => {
      p(F, await Ut.facets(), !0);
    });
  }
  async function Pe(z, de) {
    const Re = await De(() => Ut.override(z.s, de));
    return Re ? (p(x, !0), ut(), Re.decision) : z.o ?? null;
  }
  let rt = /* @__PURE__ */ X(null);
  const it = 15e3;
  let tt = !1;
  const wt = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Bt = gn && O0() && (wt || navigator.serviceWorker.controller) ? C0({
    onState: (z) => p(rt, z, !0),
    onSaid: ht,
    views: Ft
  }) : null;
  function Ft() {
    const z = Il(e(ee)), de = (Re) => ({
      sort: Re,
      ...e(F)?.mix?.sorts.includes(Re) && { mix: kc(xc(e(oe), e(F).mix.groups)) }
    });
    return [
      () => Ql("/api/facets"),
      ...[
        { ...de("newest"), ...z },
        { ...de("oldest"), ...z },
        { ...de("best"), ...z },
        ...e(ee).on ? [de("newest")] : []
      ].map((Re) => (dt) => Ql("/api/photos", kn(Re, dt)))
    ];
  }
  function ht({ signedOut: z, released: de, changed: Re }) {
    z ? location.replace("/login") : de && performance.now() < it && !e(q) && !e(ye) && !e(We) && !e(ne) && !window.scrollY ? location.reload() : Re && (tt = !0, At());
  }
  async function At() {
    !tt || e(q) || (tt = !1, e(ne) && e(Y)?.refresh(), e(Se)?.refresh(), p(F, await Ut.facets().catch(() => null) ?? e(F), !0));
  }
  zt(() => {
    e(q) || pn(At);
  });
  let Ht = !1;
  zt(() => {
    Ht || !Bt || !e(F) || e(D).total === null || (Ht = !0, Bt.start(wt).catch(() => {
    }));
  });
  async function Wt() {
    const z = !!Bt?.halt();
    await De(() => Ut.signOut(z)) === null && Bt?.resume();
  }
  const kn = (z, de) => ({ limit: de ? 1e3 : 200, ...z, ...de || {} });
  async function bn(z) {
    if (e(o) !== "grid") return Ut.page(e(d), z);
    const de = e(je), Re = await He(Ut.photos(kn(e(Qe), z)));
    return e(Q).length && de === e(je) && p(Q, lb(e(Q), Re.photos.map(ys)), !0), Re;
  }
  const Jn = (z) => z.m ?? [{ id: z.id, s: z.s, w: z.w, h: z.h }];
  function In(z, de, Re, dt = !1) {
    if (e(o) === "grid") {
      if (e(We) && !e(ne)) {
        if (dt && e(be) !== null) {
          const Lt = e(Y)?.itemsBetween(e(be), Re) ?? [];
          p(Q, zl(e(Q), Lt.map(ys), !Zt(z)), !0);
        } else
          p(Q, jc(e(Q), ys(z)), !0);
        p(be, Re, !0);
        return;
      }
      Jt(z, de, Re);
      return;
    }
    De(() => Ut.revealOrigin(z.id));
  }
  function Jt(z, de, Re) {
    p(
      q,
      {
        name: z.k ?? null,
        frames: Jn(z),
        cover: z.id,
        origin: de && Sw(de),
        prints: de ? Mw(de) : /* @__PURE__ */ new Map(),
        at: Re,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Zt = (z) => e(Q).some((de) => de.key === el(z));
  function Sn(z, de) {
    ie = {
      from: e(Q),
      adding: z === null || !Zt(z)
    }, de !== null && p(be, de, !0);
  }
  function Wa(z) {
    p(Q, zl(ie.from, z.map(ys), ie.adding), !0);
  }
  function un() {
    ie = null;
  }
  function en() {
    p(Q, [], !0), p(be, null);
  }
  function tn() {
    const z = e(Q);
    en(), !(z.length < 2) && ct("Selection cleared", {
      undo: () => {
        p(We, !0), p(Q, z, !0);
      }
    });
  }
  function ta(z, de) {
    p(We, !0), p(Q, jc(e(Q), ys(z)), !0), p(be, de, !0);
  }
  async function na(z, de = !1) {
    const Re = e(je), { from: dt, items: Lt } = await e(Y)?.dayAround(z) ?? { from: z, items: [] };
    !Lt.length || Re !== e(je) || (p(We, !0), p(Q, zl(e(Q), Lt.map(ys), de || !Lt.every(Zt)), !0), p(be, dt, !0));
  }
  function wn(z, de) {
    e(We) ? na(de) : z && Et({ day: z }, de);
  }
  const ia = /* @__PURE__ */ B(() => e(q) !== null && Dl(e(q).at, -1, e(ve).count, e(ve).exhausted) !== null), ar = /* @__PURE__ */ B(() => e(q) !== null && Dl(e(q).at, 1, e(ve).count, e(ve).exhausted) !== null), Kn = 120;
  let Fe = !1, _a = 0;
  async function jr(z, de = !1) {
    const Re = performance.now();
    if (!e(q) || Fe || de && Re - _a < Kn) return;
    const dt = Dl(e(q).at, z, e(ve).count, e(ve).exhausted);
    if (dt !== null) {
      _a = Re, Fe = !0;
      try {
        const Lt = await e(Se)?.walkTo(dt);
        if (!Lt || !e(q)) return;
        Jt(Lt.item, Lt.tile, dt), e(q).still = !0;
      } finally {
        Fe = !1;
      }
    }
  }
  zt(() => {
    const z = e(q)?.at;
    if (z === void 0 || gn && !e(q).still) return;
    const de = setTimeout(
      () => {
        for (const Re of [z + 1, z - 1]) {
          const dt = Re >= 0 && Re < e(ve).count ? e(Se)?.tileAt(Re)?.item : null;
          dt && !(gn && dt.m) && (new Image().src = Xo(dt.s));
        }
      },
      200
    );
    return () => clearTimeout(de);
  });
  async function Fr() {
    const z = e(q)?.at ?? null;
    p(q, null), await Nr(), z !== null && e(Se)?.focusTile(z);
  }
  function kr(z) {
    De(() => Ut.revealPhoto(z.id));
  }
  let ca = /* @__PURE__ */ X(!1);
  const Br = (z) => Sr(() => Ut.fixStack(z));
  async function Sr(z) {
    if (e(ca)) return !1;
    p(ca, !0);
    try {
      return await De(async () => (await z(), !0)) ? (e(
        ne
        // hidden, so it waits until it is shown
      ) && e(Y)?.refresh(), await e(Se)?.refresh(), !0) : !1;
    } finally {
      p(ca, !1);
    }
  }
  async function rr(z, de) {
    const { frames: Re, cover: dt, taken: Lt } = e(q), cn = z === "cover" ? $0(Re, de) : z === "remove" ? e_(de) : t_(Re, Lt);
    if (!await Br(cn)) return;
    ct(z === "reset" && Re.length === 1 ? "Put back in its stack" : Hr[z]);
    const an = z === "remove" ? Re.filter((ln) => ln.id !== de.id) : Re, rn = z === "cover" ? de : an.find((ln) => ln.id === dt) ?? an[0];
    await ms(rn) && (e(q).taken = z === "remove" ? [...Lt, de.s] : z === "reset" ? [] : Lt);
  }
  async function ms(z) {
    if (!e(q)) return !1;
    const de = z ? await e(Se)?.indexOf(z.id) ?? -1 : -1;
    if (!e(q)) return !1;
    if (de < 0)
      return p(q, null), !1;
    const { item: Re, tile: dt } = e(Se).tileAt(de);
    return Jt(Re, dt, de), e(q).still = !0, !0;
  }
  const Hr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, qr = "out", sr = /* @__PURE__ */ B(() => e(K).kind?.includes(qr) ?? !1);
  async function Wr(z, de) {
    if (!await Sr(() => Ut.takeOut(z, de))) return !1;
    ct(`${ft(z.length)} ${z.length === 1 ? "photo" : "photos"} ${de ? "taken out" : "put back"}`, { undo: () => Wr(z, !de) }), await J();
    const Re = e(F)?.dimensions.find((dt) => dt.name === "kind")?.options ?? [];
    return e(sr) && !Re.some((dt) => dt.value === qr) && xe("kind", []), !0;
  }
  async function Us() {
    await Wr(e(Q).flatMap((z) => z.shas), !e(sr)) && en();
  }
  async function Yr(z) {
    const { frames: de, cover: Re } = e(q);
    if (!await Wr([z.s], !e(sr))) return;
    const dt = de.filter((Lt) => Lt.id !== z.id);
    await ms(dt.find((Lt) => Lt.id === Re) ?? dt[0]);
  }
  let Ya = /* @__PURE__ */ X([]), Sa = !1;
  const Ur = /* @__PURE__ */ B(() => hy(e(Q).length ? e(Ya) : [], e(K)));
  zt(() => {
    e(Q), (!gn || ls) && pn(ua);
  });
  async function ua() {
    if (Sa) return;
    Sa = !0;
    let z = null;
    try {
      for (; z !== e(Q); )
        z = e(Q), p(Ya, z.length ? (await Ut.whoIn(z.flatMap((de) => de.shas))).people : []);
    } catch {
      p(Ya, []);
    } finally {
      Sa = !1;
    }
  }
  async function Mr({ id: z, name: de }) {
    const Re = e(Q).flatMap((an) => an.shas);
    let dt;
    if (!await Sr(async () => dt = await Ut.notIn(z, Re))) return;
    en(), ct(`${de} taken off ${ft(dt.photos)} ${dt.photos === 1 ? "photo" : "photos"}`, { undo: () => Kr(z, de, Re, dt) }), await J();
    const Lt = e(F)?.dimensions.find((an) => an.name === "person")?.options ?? [], cn = gy(e(K), Lt.map((an) => an.value));
    cn && xe("person", cn);
  }
  async function Kr(z, de, Re, dt) {
    await Sr(() => Ut.undoNotIn(dt.undo)) && (ct(`${de} put back`), await De(async () => {
      let Lt = !1;
      for (; ; ) {
        const { people: cn, matching: an } = await Ut.whoIn(Re);
        if (!an || cn.find((rn) => rn.id === z)?.photos >= dt.photos) break;
        Lt = !0, await new Promise((rn) => setTimeout(rn, 1e3));
      }
      Lt && await e(Se)?.refresh();
    }), await J());
  }
  async function Gr() {
    const [z] = e(Q)[0].ids, { photos: de } = e(Ze);
    if (!await Br(Q0(e(Q)))) return;
    en(), ct(`Stacked ${ft(de)} photos`);
    const Re = await e(Y)?.indexOf(z) ?? -1;
    Re >= 0 && e(Y).flash(Re);
  }
  function nn(z, de, Re, dt, Lt) {
    p(ye, { item: z, tile: de, at: Re, x: dt, y: Lt }, !0);
  }
  function Na() {
    const z = e(ye)?.at ?? null;
    p(ye, null), z !== null && e(Se)?.focusTile(z);
  }
  function Zn({ item: z, tile: de, at: Re }) {
    return [
      {
        label: z.m?.length > 1 ? "Open stack" : "Open",
        run: () => Jt(z, de, Re)
      },
      ...e(ne) ? [] : [
        {
          label: "Same day",
          run: () => Et({ photo: z.id }, Re)
        }
      ],
      ...gn ? [] : [{ label: "Show in folder", run: () => kr(z) }],
      ...e(ne) ? [] : [
        {
          label: Zt(z) ? "Deselect" : "Select",
          run: () => ta(z, Re)
        }
      ],
      ...e(We) && !e(ne) && e(W) && e($) !== "off" ? [{ label: "Select whole day", run: () => na(Re, !0) }] : []
    ];
  }
  const Ua = (z) => Ut.day({ photo: z, ...e(Ee) }).catch(() => null), ae = (z) => location.pathname + (z ? `?day=${z}` : "");
  async function ze(z, de) {
    const Re = await De(() => Ut.day({ ...z, ...e(Ee) }), de);
    return Re && !Re.day && ct("That photo has no date, so it is not in any day"), Re?.day ? Re : null;
  }
  let qe = null;
  async function Et(z, de) {
    const Re = await ze(z, () => Et(z, de));
    if (!Re || e(ne)) return;
    const dt = z.photo ?? null;
    p(q, null), qe = de, e(
      Y
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: dt, entered: !0 }, "", ae(Re.day)), p(ne, { ...Re, photo: dt }, !0);
  }
  async function It(z) {
    const de = await ze({ day: z }, () => It(z));
    !de || !e(ne) || (history.replaceState({ ...history.state, photo: null }, "", ae(de.day)), p(ne, { ...de, photo: null }, !0));
  }
  function Xt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ae(null)), dn();
  }
  async function dn() {
    p(q, null), p(ye, null), e(ne) && (p(ne, null), await Nr(), qe !== null && e(Y)?.flash(qe), qe = null);
  }
  async function Dn() {
    const z = new URLSearchParams(location.search).get("day"), de = z ? await ze({ day: z }, Dn) : null;
    if (!de) {
      dn();
      return;
    }
    p(q, null), p(ye, null), p(ne, { ...de, photo: history.state?.photo ?? null }, !0);
  }
  _n(Dn), zt(() => {
    const z = e(ne)?.photo, de = e(Z);
    !z || !de || pn(async () => {
      const Re = await de.indexOf(z);
      Re < 0 || e(ne)?.photo !== z || (await de.walkTo(Re), de.flash(Re));
    });
  });
  const or = (z) => He(Ut.photos({ limit: 500, ...e(ot), ...z || {} }));
  async function Xr() {
    const { photos: z } = e(Ze);
    try {
      await navigator.clipboard.writeText(db(
        {
          stacking: e(ee),
          sort: e(V),
          filters: e(K)
        },
        e(Q)
      )), ct(`Copied the ${z === 1 ? "id" : "ids"} of ${ft(z)} ${z === 1 ? "photo" : "photos"}`);
    } catch {
      p(
        R,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function da(z) {
    z.key !== "Escape" || e(o) !== "grid" || e(q) || e(ye) || document.querySelector(".popover") || (e(ne) ? Xt() : e(Q).length ? tn() : p(We, !1));
  }
  zt(() => {
    document.title = e(ne) ? `${mr(e(ne).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var vn = Fy();
  Ot("popstate", mn, Dn), Ot("keydown", mn, da, !0);
  var xn = Xe(vn);
  {
    var jn = (z) => {
      var de = _y(), Re = f(de);
      {
        var dt = (an) => {
          var rn = py();
          w(an, rn);
        }, Lt = (an) => {
          var rn = my(), ln = Xe(rn), Qn = f(ln), hn = v(ln, 2);
          N(() => L(Qn, e(he).text)), G("click", hn, Ae), w(an, rn);
        };
        U(Re, (an) => {
          e(he).soon ? an(dt) : an(Lt, -1);
        });
      }
      var cn = v(Re, 2);
      G("click", cn, Wt), w(z, de);
    }, lr = (z) => {
      var de = $n(), Re = Xe(de);
      {
        let dt = /* @__PURE__ */ B(() => e(W) ? e($) : null), Lt = /* @__PURE__ */ B(() => !gn && e(ee).on && e(Q).length > 1 ? Gr : null), cn = /* @__PURE__ */ B(() => ls ? Us : null), an = /* @__PURE__ */ B(() => gn ? Wt : null), rn = /* @__PURE__ */ B(() => ls ? () => location.assign("/people") : null);
        Rv(Re, () => e(s), (ln, Qn) => {
          Qn(ln, {
            get facets() {
              return e(F);
            },
            get filters() {
              return e(K);
            },
            get sort() {
              return e(V);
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
              return e(ne);
            },
            onday: It,
            onleaveday: Xt,
            get selecting() {
              return e(We);
            },
            get selectedTally() {
              return e(Ze);
            },
            onfilter: xe,
            onsort: (hn) => p(V, hn, !0),
            get mixes() {
              return e(ce);
            },
            get mix() {
              return e(oe);
            },
            onmix: (hn) => p(oe, o1(hn), !0),
            ondates: (hn) => p($, lg(hn), !0),
            onstack: (hn) => p(ee, iu(hn), !0),
            get size() {
              return e(ue);
            },
            onzoom: (hn) => p(ue, G1(hn), !0),
            onclear: () => p(K, {}, !0),
            onselecting: (hn) => {
              p(We, hn, !0), hn || tn();
            },
            oncopy: Xr,
            get onstackthese() {
              return e(Lt);
            },
            get ontakeout() {
              return e(cn);
            },
            get seeingOut() {
              return e(sr);
            },
            get who() {
              return e(Ur);
            },
            onnot: Mr,
            get fixing() {
              return e(ca);
            },
            ondeselect: tn,
            ontriage: () => p(o, "triage"),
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
      w(z, de);
    };
    U(xn, (z) => {
      e(he) ? z(jn) : e(o) === "grid" && z(lr, 1);
    });
  }
  var Vr = v(xn, 2);
  {
    var Ks = (z) => {
      vy(z, {});
    };
    U(Vr, (z) => {
      a && z(Ks);
    });
  }
  var Er = v(Vr, 2);
  let Ma;
  var y = f(Er);
  {
    var P = (z) => {
      var de = Ty(), Re = f(de), dt = v(Re, 4);
      St(dt, 21, () => bc, ja, (Mn, Bn, Ga) => {
        var yn = by();
        let fa;
        var Ia = f(yn), ir = f(Ia), Hn = v(Ia, 1, !0);
        N(() => {
          fa = Ue(yn, 1, "nav svelte-1n46o8q", null, fa, { on: Ga === e(l) }), ge(yn, "aria-current", Ga === e(l) ? "page" : void 0), L(ir, e(Bn).id), L(Hn, e(Bn).title);
        }), G("click", yn, () => p(l, Ga, !0)), w(Mn, yn);
      });
      var Lt = v(dt, 2);
      {
        var cn = (Mn) => {
          var Bn = wy(), Ga = f(Bn);
          N(() => L(Ga, e(me).picker)), w(Mn, Bn);
        };
        U(Lt, (Mn) => {
          e(me).picker && Mn(cn);
        });
      }
      var an = v(Lt, 2);
      {
        var rn = (Mn) => {
          var Bn = Ey(), Ga = Xe(Bn);
          {
            var yn = (Hn) => {
              var aa = Sy(), ra = f(aa);
              {
                var Da = (Va) => {
                  var Ja = yy(), sa = Xe(Ja), Za = /* @__PURE__ */ B(() => lt.bind(null, !0)), Vs = v(sa, 2), Js = f(Vs);
                  N(() => L(Js, `in ${e(i) ?? ""}`)), G("click", sa, function(...Zs) {
                    e(Za)?.apply(this, Zs);
                  }), w(Va, Ja);
                }, Xa = (Va) => {
                  var Ja = ky(), sa = Xe(Ja), Za = f(sa), Vs = v(sa, 2);
                  {
                    var Js = (Zs) => {
                      var ef = xy();
                      w(Zs, ef);
                    };
                    U(Vs, (Zs) => {
                      e(u)[0]?.scope === "whole inventory" && Zs(Js);
                    });
                  }
                  N(() => L(Za, e(me).relive)), G("click", sa, () => Mt(!0)), w(Va, Ja);
                };
                U(ra, (Va) => {
                  e(me).drill && e(i) ? Va(Da) : Va(Xa, -1);
                });
              }
              w(Hn, aa);
            };
            U(Ga, (Hn) => {
              (e(me).drill && e(i) || e(me).relive) && Hn(yn);
            });
          }
          var fa = v(Ga, 2);
          {
            var Ia = (Hn) => {
              var aa = My();
              w(Hn, aa);
            };
            U(fa, (Hn) => {
              e(O) && Hn(Ia);
            });
          }
          var ir = v(fa, 2);
          {
            let Hn = /* @__PURE__ */ B(() => e(m)?.rules ?? []);
            qw(ir, {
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
                return e(b);
              },
              get rules() {
                return e(Hn);
              },
              get picked() {
                return e(c);
              },
              onpick: Be,
              oncheck: et
            });
          }
          w(Mn, Bn);
        };
        U(an, (Mn) => {
          e(Ve) && Mn(rn);
        });
      }
      var ln = v(an, 2);
      {
        var Qn = (Mn) => {
          ry(Mn, {
            get root() {
              return Fs;
            },
            get version() {
              return e(I);
            },
            get excludedDirs() {
              return e(pt);
            },
            get picked() {
              return e(c);
            },
            get busy() {
              return e(A);
            },
            onload: (Bn) => De(() => Ut.tree(Bn)),
            onpick: Be,
            onexclude: kt
          });
        };
        U(ln, (Mn) => {
          e(me).tree && Mn(Qn);
        });
      }
      var hn = v(ln, 2);
      {
        let Mn = /* @__PURE__ */ B(() => e(m)?.rules ?? []), Bn = /* @__PURE__ */ B(() => e(m)?.unmatched ?? null);
        ob(hn, {
          get rules() {
            return e(Mn);
          },
          get unmatched() {
            return e(Bn);
          },
          get busy() {
            return e(A);
          },
          ondelete: ke,
          onmove: Oe
        });
      }
      var Ka = v(hn, 2);
      Z_(Ka, { oncomplete: Ge }), G("click", Re, () => p(o, "grid")), w(z, de);
    };
    U(y, (z) => {
      e(o) === "triage" && z(P);
    });
  }
  var j = v(y, 2), H = f(j);
  {
    var se = (z) => {
      var de = Cy(), Re = Xe(de), dt = f(Re), Lt = v(Re, 2), cn = f(Lt), an = v(Lt, 2);
      qp(an, {
        get counts() {
          return e(m);
        },
        get files() {
          return e(_);
        },
        get filesAt() {
          return e(g);
        },
        get stale() {
          return e(x);
        },
        get busy() {
          return e(M);
        },
        onfiles: mt
      });
      var rn = v(an, 2);
      {
        var ln = (yn) => {
          B_(yn, {});
        };
        U(rn, (yn) => {
          e(me).name === "dimensions" && yn(ln);
        });
      }
      var Qn = v(rn, 2);
      {
        var hn = (yn) => {
          var fa = Ay(), Ia = f(fa), ir = f(Ia), Hn = v(Ia, 2), aa = f(Hn);
          {
            var ra = (sa) => {
              var Za = fn("Already excluded.");
              w(sa, Za);
            }, Da = (sa) => {
              var Za = fn();
              N(
                (Vs, Js) => L(Za, `Saves ${Vs ?? ""} exclude ${e(at).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Js ?? ""}`),
                [
                  () => ft(e(at).length),
                  () => e(at).length < e(b).size ? ` ${ft(e(b).size - e(at).length)} already excluded.` : ""
                ]
              ), w(sa, Za);
            };
            U(aa, (sa) => {
              e(at).length ? sa(Da, -1) : sa(ra);
            });
          }
          var Xa = v(Hn, 2), Va = f(Xa), Ja = v(Xa, 2);
          N(
            (sa, Za) => {
              L(ir, `${sa ?? ""} ticked`), Xa.disabled = e(A) || !e(at).length, L(Va, Za), Ja.disabled = e(A);
            },
            [
              () => ft(e(b).size),
              () => e(A) ? "Saving…" : `Exclude ${ft(e(at).length)}`
            ]
          ), G("click", Xa, gt), G("click", Ja, _t), w(yn, fa);
        };
        U(Qn, (yn) => {
          e(b).size && yn(hn);
        });
      }
      var Ka = v(Qn, 2);
      {
        let yn = /* @__PURE__ */ B(() => e(k) === e(d) ? e(m) : null);
        tb(Ka, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(me);
          },
          get saving() {
            return e(A);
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
      var Mn = v(Ka, 2);
      {
        var Bn = (yn) => {
          var fa = Ry(), Ia = f(fa), ir = f(Ia);
          {
            var Hn = (ra) => {
              var Da = fn("No kept files match.");
              w(ra, Da);
            }, aa = (ra) => {
              var Da = fn();
              N((Xa) => L(Da, `${Xa ?? ""} files${e(D).loading ? " · loading…" : ""}`), [() => ft(e(D).total ?? e(D).count)]), w(ra, Da);
            };
            U(ir, (ra) => {
              e(D).exhausted && !e(D).count ? ra(Hn) : ra(aa, -1);
            });
          }
          w(yn, fa);
        }, Ga = (yn) => {
          var fa = Oy(), Ia = f(fa);
          {
            var ir = (aa) => {
              var ra = Py();
              w(aa, ra);
            }, Hn = (aa) => {
              var ra = zy(), Da = Xe(ra), Xa = f(Da), Va = v(Da, 2), Ja = f(Va);
              N(() => {
                L(Xa, `${e(me).prompt ?? ""} on the left`), L(Ja, `Its files appear here${e(me).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), w(aa, ra);
            };
            U(Ia, (aa) => {
              e(me).sheet === !1 ? aa(ir) : aa(Hn, -1);
            });
          }
          w(yn, fa);
        };
        U(Mn, (yn) => {
          e(Ke) ? yn(Bn) : yn(Ga, -1);
        });
      }
      N(() => {
        L(dt, e(me).title), L(cn, e(me).blurb);
      }), w(z, de);
    };
    U(H, (z) => {
      e(o) === "triage" && z(se);
    });
  }
  var _e = v(H, 2);
  {
    var Me = (z) => {
      var de = $n(), Re = Xe(de);
      ho(Re, () => e(o), (dt) => {
        {
          let Lt = /* @__PURE__ */ B(() => e(o) === "grid" ? e(pe) : ""), cn = /* @__PURE__ */ B(() => e(o) === "grid" ? null : e(m)?.page_paths ?? null), an = /* @__PURE__ */ B(() => e(o) === "triage"), rn = /* @__PURE__ */ B(() => e(o) === "grid" && e(We)), ln = /* @__PURE__ */ B(() => e(o) === "grid" ? e(yt) : "plain"), Qn = /* @__PURE__ */ B(() => e(o) === "grid" ? e(ue) : void 0), hn = /* @__PURE__ */ B(() => !e(ne)), Ka = /* @__PURE__ */ B(() => e(o) === "grid" && e(W) ? e(V) : null), Mn = /* @__PURE__ */ B(() => e(o) === "grid" ? nn : null);
          Un(
            ou(dt, {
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
                return e(Qn);
              },
              get active() {
                return e(hn);
              },
              get dated() {
                return e(Ka);
              },
              get dates() {
                return e($);
              },
              onDay: wn,
              get onMenu() {
                return e(Mn);
              },
              onActivate: In,
              onOverride: Pe,
              onExcludeFolder: Pt,
              onSweepStart: Sn,
              onSweepMove: Wa,
              onSweepEnd: un,
              onState: (Bn) => p(D, { ...e(D), ...Le(Bn) }, !0)
            }),
            (Bn) => p(Y, Bn, !0),
            () => e(Y)
          );
        }
      }), w(z, de);
    };
    U(_e, (z) => {
      (e(Ke) || e(o) === "grid") && z(Me);
    });
  }
  var Ye = v(_e, 2);
  {
    var st = (z) => {
      var de = jy(), Re = f(de);
      {
        var dt = (rn) => {
          var ln = Ly(), Qn = v(Xe(ln), 2);
          G("click", Qn, Xt), w(rn, ln);
        }, Lt = (rn) => {
          var ln = Ny(), Qn = v(Xe(ln), 2);
          G("click", Qn, () => p(K, {}, !0)), w(rn, ln);
        }, cn = /* @__PURE__ */ B(() => Object.values(e(K)).some((rn) => rn.length)), an = (rn) => {
          var ln = Dy(), Qn = v(Xe(ln), 2);
          {
            var hn = (Ka) => {
              var Mn = Iy();
              G("click", Mn, () => location.assign("/add")), w(Ka, Mn);
            };
            U(Qn, (Ka) => {
              gn || Ka(hn);
            });
          }
          w(rn, ln);
        };
        U(Re, (rn) => {
          e(ne) ? rn(dt) : e(cn) ? rn(Lt, 1) : rn(an, -1);
        });
      }
      w(z, de);
    };
    U(Ye, (z) => {
      e(o) === "grid" && e(ve).total === 0 && !e(ve).loading && z(st);
    });
  }
  var nt = v(Ye, 2);
  {
    var Ct = (z) => {
      {
        let de = /* @__PURE__ */ B(() => JSON.stringify(e(Je)));
        Un(
          ou(z, {
            get key() {
              return e(de);
            },
            get grouped() {
              return e(pe);
            },
            fetchPage: or,
            get look() {
              return e(yt);
            },
            get tall() {
              return e(ue);
            },
            onMenu: nn,
            onActivate: In,
            onState: (Re) => p(fe, { ...e(fe), ...Le(Re) }, !0)
          }),
          (Re) => p(Z, Re, !0),
          () => e(Z)
        );
      }
    };
    U(nt, (z) => {
      e(ne) && z(Ct);
    });
  }
  var sn = v(Er, 2);
  {
    var ba = (z) => {
      {
        let de = /* @__PURE__ */ B(() => gn ? null : e(q).name), Re = /* @__PURE__ */ B(() => e(ne) ? null : (cn) => Et({ photo: cn }, e(q).at)), dt = /* @__PURE__ */ B(() => gn ? null : kr), Lt = /* @__PURE__ */ B(() => ls ? Yr : null);
        N_(z, {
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
            return e(de);
          },
          get still() {
            return e(q).still;
          },
          get fixing() {
            return e(ca);
          },
          onfix: rr,
          caption: Ua,
          get onsameday() {
            return e(Re);
          },
          get back() {
            return e(ia);
          },
          get forward() {
            return e(ar);
          },
          onstep: jr,
          get onreveal() {
            return e(dt);
          },
          get ontakeout() {
            return e(Lt);
          },
          get seeingOut() {
            return e(sr);
          },
          onclose: Fr
        });
      }
    };
    U(sn, (z) => {
      e(q) && z(ba);
    });
  }
  var wa = v(sn, 2);
  {
    var on = (z) => {
      {
        let de = /* @__PURE__ */ B(() => Zn(e(ye)));
        zi(z, {
          get x() {
            return e(ye).x;
          },
          get y() {
            return e(ye).y;
          },
          get items() {
            return e(de);
          },
          onclose: Na
        });
      }
    };
    U(wa, (z) => {
      e(ye) && z(on);
    });
  }
  var Fn = v(wa, 2);
  let Gs;
  var Xs = f(Fn);
  {
    var Zd = (z) => {
      {
        let de = /* @__PURE__ */ B(() => e(R)?.text), Re = /* @__PURE__ */ B(() => e(R)?.retries.size ? { label: "Try again", run: te } : null);
        cu(z, {
          error: !0,
          get text() {
            return e(de);
          },
          get action() {
            return e(Re);
          },
          onclose: () => p(R, null)
        });
      }
    };
    U(Xs, (z) => {
      e(R) && z(Zd);
    });
  }
  var Qd = v(Xs, 2);
  {
    var $d = (z) => {
      var de = $n(), Re = Xe(de);
      ho(Re, () => e(C), (dt) => {
        {
          let Lt = /* @__PURE__ */ B(() => e(C)?.text), cn = /* @__PURE__ */ B(() => e(C)?.undo ? { label: "Undo", run: e(C).undo } : null);
          cu(dt, {
            get text() {
              return e(Lt);
            },
            get action() {
              return e(cn);
            },
            onclose: () => p(C, null)
          });
        }
      }), w(z, de);
    };
    U(Qd, (z) => {
      e(C) && z($d);
    });
  }
  N(() => {
    Ma = Ue(Er, 1, "shell", null, Ma, { bare: e(o) === "grid" }), Gs = Ue(Fn, 1, "status", null, Gs, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(q) || e(We) && !e(ne))
    });
  }), w(n, vn), jt();
}
qt(["click"]);
const Co = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function uu(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function Hy(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function du({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function qy(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const Wy = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, fu = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var Yy = /* @__PURE__ */ S('<span class="svelte-g686va"> </span>'), Uy = /* @__PURE__ */ S('<button class="svelte-g686va"> <!></button>'), Ky = /* @__PURE__ */ S('<button class="svelte-g686va">Select</button>'), Gy = /* @__PURE__ */ S('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), Xy = /* @__PURE__ */ S('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), Vy = /* @__PURE__ */ S('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), Jy = /* @__PURE__ */ S('<p class="failed svelte-g686va" role="alert"> </p>'), Zy = /* @__PURE__ */ S('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), Qy = /* @__PURE__ */ S('<span class="told svelte-g686va">Hidden from Claude</span>'), $y = /* @__PURE__ */ S('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), e2 = /* @__PURE__ */ S('<span class="none svelte-g686va"> </span>'), t2 = /* @__PURE__ */ S('<span class="badge svelte-g686va"> </span>'), n2 = /* @__PURE__ */ S("<button><!> <!></button>"), a2 = /* @__PURE__ */ S('<p class="svelte-g686va">Loading…</p>'), r2 = /* @__PURE__ */ S('<p class="svelte-g686va"> </p>'), s2 = /* @__PURE__ */ S('<strong class="svelte-g686va"> </strong>'), o2 = /* @__PURE__ */ S('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), l2 = /* @__PURE__ */ S('<div class="foot svelte-g686va" role="status"><!></div>'), i2 = /* @__PURE__ */ S('<img class="large svelte-g686va" alt=""/>'), c2 = /* @__PURE__ */ S('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function u2(n, t) {
  Dt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ X((() => {
    const pe = new URLSearchParams(location.search).get("list");
    return Co.find((we) => we.list === pe) ?? Co[0];
  })()), o = /* @__PURE__ */ X([]), l = /* @__PURE__ */ X(null), i = /* @__PURE__ */ X(null), u = /* @__PURE__ */ X(!1), c = /* @__PURE__ */ X(""), d = null, b = /* @__PURE__ */ X(null), h = 0, m = /* @__PURE__ */ X(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, _ = /* @__PURE__ */ X(!1), g = /* @__PURE__ */ X(!1), x = /* @__PURE__ */ X([]), M = /* @__PURE__ */ X(""), A = /* @__PURE__ */ X(
    null
    // `{x, y, s}`
  );
  const O = /* @__PURE__ */ B(() => e(g) || e(s).list === "rules");
  async function D(pe = !1) {
    if (pe && (e(u) || !e(l))) return;
    const we = pe ? h : ++h;
    p(u, !0), p(c, "");
    try {
      const Te = await Ut.out({ list: e(s).list, ...pe ? e(l) : {} });
      if (we !== h) return;
      p(o, pe ? [...e(o), ...Te.photos] : Te.photos), p(l, Te.next), Te.counts && p(i, Te.counts);
    } catch (Te) {
      we === h && p(c, Te.message, !0);
    } finally {
      we === h && p(u, !1);
    }
  }
  function R(pe) {
    history.replaceState(null, "", pe === Co[0] ? "/out" : `/out?list=${pe.list}`), p(s, pe), p(o, []), p(l, null), d = null, p(x, []), K(), scrollTo(0, 0), D();
  }
  async function T(pe, we) {
    K();
    const Te = pe.shiftKey ? d : null;
    if (e(O)) {
      p(x, Hy(e(x), uu(e(o), we, Te))), d = we;
      return;
    }
    const je = Te === null ? !e(o)[we].hidden : e(o)[Te].hidden, at = uu(e(o), we, Te);
    d = we;
    try {
      const pt = await Ut.hide(at, je);
      p(o, qy(e(o), pt.photos, pt.hidden)), p(i, { ...e(i), marked: pt.marked }), p(c, "");
    } catch (pt) {
      p(c, pt.message, !0);
    }
  }
  async function C(pe) {
    try {
      await navigator.clipboard.writeText(pe.join(`
`)), p(M, pe.length === 1 ? "ID copied" : `${ft(pe.length)} IDs copied`, !0), setTimeout(() => p(M, ""), 2e3);
    } catch (we) {
      p(c, we.message, !0);
    }
  }
  function I(pe) {
    p(g, pe, !0), p(x, []), d = null;
  }
  function E() {
    p(_, !1), K();
  }
  function F(pe, we) {
    if (pe.pointerType !== "mouse" || we.hidden && !e(_) || !we.th) return;
    const Te = pe.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const je = Te.right + 540 < document.documentElement.clientWidth;
        p(m, {
          src: du(we, { large: !0, show: e(_) }),
          x: je ? Te.right + 10 : Math.max(10, Te.left - 530),
          y: Math.max(10, Math.min(Te.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function K() {
    clearTimeout(k), p(m, null);
  }
  _n(() => (document.title = "Triaged out", D(), K)), zt(() => {
    if (e(o), !e(b) || !e(l)) return;
    const pe = new IntersectionObserver(([we]) => we.isIntersecting && D(!0), { rootMargin: "1200px" });
    return pe.observe(e(b)), () => pe.disconnect();
  });
  var V = c2();
  Ot("scroll", mn, K), Ot("blur", mn, E), Ot("visibilitychange", Hu, () => document.hidden && E());
  var W = Xe(V);
  So(W, { title: "Triaged out" });
  var oe = v(W, 2), ce = f(oe), $ = f(ce);
  St($, 17, () => Co, (pe) => pe.list, (pe, we) => {
    var Te = Uy(), je = f(Te), at = v(je);
    {
      var pt = (Rt) => {
        var le = Yy(), te = f(le);
        N((Ae) => L(te, Ae), [() => ft(e(i)[e(we).list])]), w(Rt, le);
      };
      U(at, (Rt) => {
        e(i) && Rt(pt);
      });
    }
    N(() => {
      ge(Te, "aria-pressed", e(we) === e(s)), L(je, e(we).title);
    }), G("click", Te, () => R(e(we))), w(pe, Te);
  });
  var ee = v($, 2), ue = f(ee);
  {
    var q = (pe) => {
      var we = Ky();
      N(() => ge(we, "aria-pressed", e(g))), G("click", we, () => I(!e(g))), w(pe, we);
    };
    U(ue, (pe) => {
      e(s).list !== "rules" && pe(q);
    });
  }
  var Y = v(ue, 2), ne = f(Y), Z = v(ce, 2), fe = f(Z), Se = v(fe);
  {
    var ve = (pe) => {
      var we = fn();
      N((Te) => L(we, `Another ${Te ?? ""} have no preview to show.`), [() => ft(e(i).no_preview)]), w(pe, we);
    };
    U(Se, (pe) => {
      e(s).list === "rules" && e(i)?.no_preview && pe(ve);
    });
  }
  var he = v(Z, 2);
  {
    var ye = (pe) => {
      var we = Gy();
      w(pe, we);
    }, We = (pe) => {
      var we = Xy();
      w(pe, we);
    };
    U(he, (pe) => {
      e(O) ? pe(ye) : e(s).list === "picked" && pe(We, 1);
    });
  }
  var Q = v(he, 2);
  {
    var be = (pe) => {
      var we = Vy();
      w(pe, we);
    };
    U(Q, (pe) => {
      e(_) && pe(be);
    });
  }
  var ie = v(Q, 2);
  {
    var me = (pe) => {
      var we = Jy(), Te = f(we);
      N(() => L(Te, `That did not work: ${e(c) ?? ""}`)), w(pe, we);
    };
    U(ie, (pe) => {
      e(c) && pe(me);
    });
  }
  var Ve = v(ie, 2);
  St(Ve, 23, () => e(o), (pe) => pe.s, (pe, we, Te) => {
    var je = n2();
    let at, pt;
    var Rt = f(je);
    {
      var le = (He) => {
        var Le = Zy(), ut = v(f(Le), 2);
        {
          var mt = (Mt) => {
            var vt = fn("Hidden from Claude");
            w(Mt, vt);
          };
          U(ut, (Mt) => {
            e(s).list !== "rules" && Mt(mt);
          });
        }
        w(He, Le);
      }, te = (He) => {
        var Le = $y(), ut = Xe(Le), mt = v(ut, 2);
        {
          var Mt = (vt) => {
            var J = Qy();
            w(vt, J);
          };
          U(mt, (vt) => {
            e(we).hidden && e(s).list !== "rules" && vt(Mt);
          });
        }
        N((vt) => ge(ut, "src", vt), [() => du(e(we), { show: e(_) })]), w(He, Le);
      }, Ae = (He) => {
        var Le = e2(), ut = f(Le);
        N(() => L(ut, e(we).name ?? "No preview")), w(He, Le);
      };
      U(Rt, (He) => {
        e(we).hidden && !e(_) ? He(le) : e(we).th ? He(te, 1) : He(Ae, -1);
      });
    }
    var De = v(Rt, 2);
    {
      var ct = (He) => {
        var Le = t2(), ut = f(Le);
        N((mt) => L(ut, mt), [() => fu(e(we))]), w(He, Le);
      }, xt = /* @__PURE__ */ B(() => fu(e(we)));
      U(De, (He) => {
        e(xt) && He(ct);
      });
    }
    N(
      (He, Le, ut) => {
        at = Ue(je, 1, "photo svelte-g686va", null, at, He), ge(je, "aria-pressed", Le), ge(je, "aria-label", `${e(we).name ?? "Unnamed" ?? ""}${e(we).hidden ? ", hidden from Claude" : ""}`), ge(je, "title", e(we).name), pt = Vt(je, "", pt, ut);
      },
      [
        () => ({
          hidden: e(we).hidden,
          selected: e(x).includes(e(we).s)
        }),
        () => e(O) ? e(x).includes(e(we).s) : e(we).hidden,
        () => ({
          "--shape": Wy(e(we)),
          "background-image": e(we).hidden && !e(_) && e(we).th ? `url(${Oi(e(we).th)})` : null
        })
      ]
    ), G("click", je, (He) => T(He, e(Te))), Ot("pointerenter", je, (He) => F(He, e(we))), Ot("pointerleave", je, K), G("contextmenu", je, (He) => {
      He.preventDefault(), K(), p(A, { x: He.clientX, y: He.clientY, s: e(we).s });
    }), w(pe, je);
  });
  var $e = v(Ve, 2);
  {
    var Ke = (pe) => {
      var we = a2();
      w(pe, we);
    }, Ce = (pe) => {
      var we = r2(), Te = f(we);
      N(() => L(Te, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), w(pe, we);
    };
    U($e, (pe) => {
      e(u) ? pe(Ke) : !e(o).length && !e(c) && pe(Ce, 1);
    });
  }
  var Qe = v($e, 2);
  Un(Qe, (pe) => p(b, pe), () => e(b));
  var Ee = v(oe, 2);
  {
    var Je = (pe) => {
      var we = $n(), Te = Xe(we);
      ho(Te, () => e(A), (je) => {
        {
          let at = /* @__PURE__ */ B(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((pt) => () => C([pt]))(e(A).s)
            }
          ]);
          zi(je, {
            get x() {
              return e(A).x;
            },
            get y() {
              return e(A).y;
            },
            get items() {
              return e(at);
            },
            onclose: () => p(A, null)
          });
        }
      }), w(pe, we);
    };
    U(Ee, (pe) => {
      e(A) && pe(Je);
    });
  }
  var ot = v(Ee, 2);
  {
    var yt = (pe) => {
      var we = l2(), Te = f(we);
      {
        var je = (pt) => {
          var Rt = s2(), le = f(Rt);
          N(() => L(le, e(M))), w(pt, Rt);
        }, at = (pt) => {
          var Rt = o2(), le = Xe(Rt), te = f(le), Ae = v(le, 2), De = f(Ae), ct = v(Ae, 2);
          N(
            (xt) => {
              L(te, `${xt ?? ""} selected`), L(De, `Copy ${e(x).length === 1 ? "ID" : "IDs"}`);
            },
            [() => ft(e(x).length)]
          ), G("click", Ae, () => C(e(x))), G("click", ct, () => p(x, [])), w(pt, Rt);
        };
        U(Te, (pt) => {
          e(M) ? pt(je) : pt(at, -1);
        });
      }
      w(pe, we);
    };
    U(ot, (pe) => {
      (e(x).length || e(M)) && pe(yt);
    });
  }
  var Ie = v(ot, 2);
  {
    var Ze = (pe) => {
      var we = i2();
      let Te;
      N(() => {
        ge(we, "src", e(m).src), Te = Vt(we, "", Te, {
          left: `${e(m).x ?? ""}px`,
          top: `${e(m).y ?? ""}px`
        });
      }), w(pe, we);
    };
    U(Ie, (pe) => {
      e(m) && pe(Ze);
    });
  }
  N(() => {
    ge(Y, "aria-pressed", e(_)), L(ne, e(_) ? "Blur hidden photos" : "Show hidden photos"), L(fe, `${e(s).about ?? ""} `);
  }), G("click", Y, () => e(_) ? E() : p(_, !0)), w(n, V), jt();
}
qt(["click", "contextmenu"]);
var d2 = /* @__PURE__ */ S('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), f2 = /* @__PURE__ */ S('<img class="whole svelte-1v0n1ex" alt=""/>'), v2 = /* @__PURE__ */ S("<div></div> <!>", 1);
function ui(n, t) {
  Dt(t, !0);
  let a = re(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = re(t, "onpress", 3, () => {
  }), s = re(t, "word", 3, "marked"), o = re(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ X(
    null
    // `{s, x, y}`
  ), u = 0;
  function c(g, x) {
    if (g.pointerType !== "mouse") return;
    const M = g.currentTarget.getBoundingClientRect();
    clearTimeout(u), u = setTimeout(
      () => {
        const A = M.right + 340 < document.documentElement.clientWidth;
        p(
          i,
          {
            s: x.s,
            x: A ? M.right + 10 : M.left - 330,
            y: Math.max(10, Math.min(M.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      l
    );
  }
  function d() {
    clearTimeout(u), p(i, null);
  }
  zt(() => () => clearTimeout(u));
  var b = v2();
  Ot("scroll", mn, d);
  var h = Xe(b);
  let m;
  St(h, 23, () => t.faces, (g) => g.id, (g, x, M) => {
    var A = d2();
    let O;
    var D = f(A);
    N(
      (R, T, C) => {
        ge(A, "aria-pressed", R), ge(A, "aria-label", `Face ${e(M) + 1}${T ?? ""}`), O = Ue(A, 1, "svelte-1v0n1ex", null, O, C), ge(D, "src", `/f/${e(x).id ?? ""}`);
      },
      [
        () => a().has(e(x).id),
        () => a().has(e(x).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(x).id) })
      ]
    ), G("click", A, () => r()(e(x))), Ot("pointerenter", A, (R) => c(R, e(x))), Ot("pointerleave", A, d), w(g, A);
  });
  var k = v(h, 2);
  {
    var _ = (g) => {
      var x = f2();
      let M;
      N(
        (A) => {
          ge(x, "src", A), M = Vt(x, "", M, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => Es(e(i).s)]
      ), w(g, x);
    };
    U(k, (g) => {
      e(i) && g(_);
    });
  }
  N(() => m = Ue(h, 1, "faces svelte-1v0n1ex", null, m, { good: o() })), w(n, b), jt();
}
qt(["click"]);
var h2 = /* @__PURE__ */ S('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), g2 = /* @__PURE__ */ S('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), p2 = /* @__PURE__ */ S('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function vu(n, t) {
  Dt(t, !0);
  let a = re(t, "busy", 3, !1), r = /* @__PURE__ */ X(""), s = /* @__PURE__ */ X(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ X(Yt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      p(s, null), p(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      p(s, (await Ut.faces({ grp: t.group.grp })).faces, !0);
    } catch (R) {
      t.onfail(R);
    }
  }
  function i(R) {
    R.preventDefault(), $a(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(Nh(e(r), t.group, e(s) ?? [], e(o)));
  }
  var u = p2(), c = f(u);
  St(c, 20, () => t.group.faces.slice(0, 8), (R) => R, (R, T) => {
    var C = h2();
    N(() => ge(C, "src", `/f/${T ?? ""}`)), w(R, C);
  });
  var d = v(c, 2), b = f(d), h = v(b, 2), m = v(d, 2), k = f(m), _ = f(k), g = v(k, 2), x = f(g), M = v(g, 2), A = f(M), O = v(m, 2);
  {
    var D = (R) => {
      var T = g2(), C = f(T), I = f(C), E = v(C, 2);
      ui(E, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (F) => p(o, $l(e(o), F.id), !0)
      }), N((F) => L(I, F), [
        () => e(o).size ? `${ft(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), w(R, T);
    };
    U(O, (R) => {
      e(s) && R(D);
    });
  }
  N(
    (R, T) => {
      ge(b, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ge(b, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = R, L(_, `${T ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ge(g, "aria-expanded", e(s) !== null), L(x, e(s) ? "Hide them" : "See them all"), M.disabled = a(), L(A, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !$a(e(r)),
      () => ft(t.group.photos)
    ]
  ), Ot("submit", d, i), gs(b, () => e(r), (R) => p(r, R)), G("click", g, l), G("click", M, () => t.onanswer({ action: "nobody", grp: t.group.grp })), w(n, u), jt();
}
qt(["click"]);
var m2 = /* @__PURE__ */ S('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), _2 = /* @__PURE__ */ S('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), b2 = /* @__PURE__ */ S('<p class="svelte-16n09hc">Loading…</p>'), w2 = /* @__PURE__ */ S('<p class="svelte-16n09hc"> </p>'), hu = /* @__PURE__ */ S('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), y2 = /* @__PURE__ */ S('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), gu = /* @__PURE__ */ S("<button> </button>"), x2 = /* @__PURE__ */ S('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), k2 = /* @__PURE__ */ S('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), S2 = /* @__PURE__ */ S('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), M2 = /* @__PURE__ */ S('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function E2(n, t) {
  Dt(t, !0);
  let a = re(t, "busy", 3, !1), r = /* @__PURE__ */ X(null), s = /* @__PURE__ */ X(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ X(Yt(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ X(Yt(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ X(""), u = /* @__PURE__ */ X(""), c = /* @__PURE__ */ X(!1);
  zt(() => {
    t.version;
    const W = t.person.id;
    let oe = !0;
    return Ut.faces({ person: W }).then(
      (ce) => {
        oe && (p(r, ce.faces), p(s, ce.wrong), p(o, fc(e(o), e(r)), !0), p(l, fc(e(l), e(s)), !0));
      },
      (ce) => oe && t.onfail(ce)
    ), () => oe = !1;
  });
  const d = /* @__PURE__ */ B(() => Dh(e(r) ?? [])), b = (W) => p(o, $l(e(o), W.id), !0);
  async function h(W) {
    await t.onanswer(W) && (p(o, /* @__PURE__ */ new Set(), !0), p(i, ""));
  }
  async function m(W) {
    W.preventDefault();
    const oe = $a(e(u));
    if (!oe || oe === t.person.name) return p(c, !1);
    const ce = t.people.find(($) => $.id !== t.person.id && $.name.toLowerCase() === oe.toLowerCase());
    ce && !confirm(`${ce.name} is already here. Make ${t.person.name} and ${ce.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: oe }) && p(c, !1);
  }
  function k() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const _ = (W) => t.onanswer({ action: "yes", person: t.person.id, faces: W });
  var g = M2(), x = Xe(g), M = f(x);
  {
    var A = (W) => {
      var oe = m2(), ce = f(oe);
      ol(ce, !0);
      var $ = v(ce, 2), ee = v($, 2);
      N(() => $.disabled = a()), Ot("submit", oe, m), gs(ce, () => e(u), (ue) => p(u, ue)), G("click", ee, () => p(c, !1)), w(W, oe);
    }, O = (W) => {
      var oe = _2(), ce = Xe(oe), $ = f(ce), ee = v(ce, 2), ue = f(ee), q = v(ee, 2), Y = v(q, 2);
      N(
        (ne) => {
          L($, t.person.name), L(ue, `See ${ne ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), Y.disabled = a();
        },
        [() => ft(t.person.photos)]
      ), G("click", ee, () => location.assign(`/?person=${t.person.id}`)), G("click", q, () => (p(u, t.person.name, !0), p(c, !0))), G("click", Y, k), w(W, oe);
    };
    U(M, (W) => {
      e(c) ? W(A) : W(O, -1);
    });
  }
  var D = v(x, 2);
  {
    var R = (W) => {
      var oe = b2();
      w(W, oe);
    }, T = (W) => {
      var oe = w2(), ce = f(oe);
      N(() => L(ce, `No faces are ${t.person.name ?? ""}’s any more.`)), w(W, oe);
    }, C = (W) => {
      var oe = y2(), ce = Xe(oe), $ = f(ce);
      St($, 17, () => e(d), (ne) => ne.level, (ne, Z) => {
        var fe = hu(), Se = f(fe), ve = v(Se), he = f(ve);
        N(
          (ye) => {
            L(Se, `${e(Z).title ?? ""} `), L(he, ye);
          },
          [() => ft(e(Z).faces.length)]
        ), G("click", fe, () => document.getElementById(e(Z).level)?.scrollIntoView({ behavior: "smooth" })), w(ne, fe);
      });
      var ee = v($, 2);
      {
        var ue = (ne) => {
          var Z = hu(), fe = f(Z), Se = v(fe), ve = f(Se);
          N(
            (he) => {
              L(fe, `Not ${t.person.name ?? ""} `), L(ve, he);
            },
            [() => ft(e(s).length)]
          ), G("click", Z, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), w(ne, Z);
        };
        U(ee, (ne) => {
          e(s).length && ne(ue);
        });
      }
      var q = v(ce, 2), Y = f(q);
      N(() => L(Y, `Press the ones that are not ${t.person.name ?? ""}.`)), w(W, oe);
    };
    U(D, (W) => {
      e(r) === null ? W(R) : e(d).length ? W(C, -1) : W(T, 1);
    });
  }
  var I = v(D, 2);
  St(I, 17, () => e(d), (W) => W.level, (W, oe) => {
    const ce = /* @__PURE__ */ B(() => e(oe).faces.filter((ve) => !e(o).has(ve.id)).map((ve) => ve.id));
    var $ = x2(), ee = f($), ue = f(ee), q = f(ue), Y = v(ue, 2);
    {
      var ne = (ve) => {
        var he = gu(), ye = f(he);
        N(() => {
          he.disabled = a() || !e(ce).length, L(ye, e(ce).length < e(oe).faces.length ? "The unmarked ones are right" : "These are all right");
        }), G("click", he, () => _(e(ce))), w(ve, he);
      };
      U(Y, (ve) => {
        e(oe).level !== "said" && ve(ne);
      });
    }
    var Z = v(ee, 2), fe = f(Z), Se = v(Z, 2);
    ui(Se, {
      get faces() {
        return e(oe).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: b
    }), N(() => {
      ge($, "id", e(oe).level), L(q, e(oe).title), L(fe, e(oe).about);
    }), w(W, $);
  });
  var E = v(I, 2);
  {
    var F = (W) => {
      var oe = k2(), ce = f(oe), $ = f(ce), ee = f($), ue = v($, 2);
      {
        var q = (fe) => {
          var Se = gu(), ve = f(Se);
          N(
            (he) => {
              Se.disabled = a(), L(ve, `${he ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${ft(e(l).size)} are`
            ]
          ), G("click", Se, () => _([...e(l)])), w(fe, Se);
        };
        U(ue, (fe) => {
          e(l).size && fe(q);
        });
      }
      var Y = v(ce, 2), ne = f(Y), Z = v(Y, 2);
      ui(Z, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (fe) => p(l, $l(e(l), fe.id), !0)
      }), N(() => {
        L(ee, `Not ${t.person.name ?? ""}`), L(ne, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), w(W, oe);
    };
    U(E, (W) => {
      e(s).length && W(F);
    });
  }
  var K = v(E, 2);
  {
    var V = (W) => {
      var oe = S2(), ce = f(oe), $ = f(ce), ee = v(ce, 2), ue = f(ee), q = v(ee, 2), Y = v(q, 2), ne = v(Y, 2);
      N(
        (Z, fe) => {
          L($, Z), ee.disabled = a(), L(ue, `Not ${t.person.name ?? ""}`), Y.disabled = fe;
        },
        [
          () => ft(e(o).size),
          () => a() || !$a(e(i))
        ]
      ), Ot("submit", oe, (Z) => {
        Z.preventDefault(), $a(e(i)) && h({
          action: "name",
          name: $a(e(i)),
          faces: [...e(o)]
        });
      }), G("click", ee, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), gs(q, () => e(i), (Z) => p(i, Z)), G("click", ne, () => p(o, /* @__PURE__ */ new Set(), !0)), w(W, oe);
    };
    U(K, (W) => {
      e(o).size && W(V);
    });
  }
  w(n, g), jt();
}
qt(["click"]);
var T2 = /* @__PURE__ */ S("<option></option>"), A2 = /* @__PURE__ */ S('<p class="failed svelte-1rro77u" role="alert"> </p>'), R2 = /* @__PURE__ */ S('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), P2 = /* @__PURE__ */ S('<p class="svelte-1rro77u">Loading…</p>'), z2 = /* @__PURE__ */ S('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), O2 = /* @__PURE__ */ S('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), C2 = /* @__PURE__ */ S('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), L2 = /* @__PURE__ */ S('<img alt="" draggable="false" class="svelte-1rro77u"/>'), N2 = /* @__PURE__ */ S('<span class="blank svelte-1rro77u"></span>'), I2 = /* @__PURE__ */ S('<span class="unsure svelte-1rro77u"> </span>'), D2 = /* @__PURE__ */ S('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), j2 = /* @__PURE__ */ S('<section class="named svelte-1rro77u" aria-label="Named"></section>'), F2 = /* @__PURE__ */ S('<div class="end svelte-1rro77u"><button> </button></div>'), B2 = /* @__PURE__ */ S('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), H2 = /* @__PURE__ */ S("<button>Show more</button>"), q2 = /* @__PURE__ */ S("<button> </button>"), W2 = /* @__PURE__ */ S('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Y2 = /* @__PURE__ */ S('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function U2(n, t) {
  Dt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ X(null), s = /* @__PURE__ */ X(""), o = /* @__PURE__ */ X(!1), l = /* @__PURE__ */ X(0), i = /* @__PURE__ */ X(Yt(Number(new URLSearchParams(location.search).get("who")) || null)), u = /* @__PURE__ */ X(Yt(dc)), c = /* @__PURE__ */ X(!1), d = /* @__PURE__ */ X(!1);
  const b = /* @__PURE__ */ B(() => e(r)?.people.find(($) => $.id === e(i)) ?? null), h = /* @__PURE__ */ B(() => Lh(e(r)?.groups ?? [])), m = /* @__PURE__ */ B(() => e(c) ? [...e(h).likely, ...e(h).others] : e(h).likely), k = ($) => p(s, $.message, !0);
  let _ = 0;
  async function g() {
    clearTimeout(_);
    try {
      p(r, await Ut.people()), mi(l);
    } catch ($) {
      k($);
    }
    e(r)?.matching && (_ = setTimeout(g, 1200));
  }
  async function x($) {
    if (e(o)) return !1;
    p(o, !0), p(s, "");
    try {
      const { person: ee } = await Ut.name($);
      return await g(), $.action === "rename" && M(ee, !0), !0;
    } catch (ee) {
      return k(ee), !1;
    } finally {
      p(o, !1);
    }
  }
  function M($, ee = !1) {
    const ue = $ ? `/people?who=${$}` : "/people";
    ee ? history.replaceState(null, "", ue) : history.pushState(null, "", ue), p(i, $, !0), scrollTo(0, 0);
  }
  _n(() => {
    g();
    const $ = ({ data: ee }) => ee.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", $), () => {
      clearTimeout(_), navigator.serviceWorker?.removeEventListener("message", $);
    };
  }), zt(() => {
    document.title = e(b) ? `${e(b).name} · People` : "People";
  });
  var A = Y2();
  Ot("popstate", mn, () => p(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var O = Xe(A);
  So(O, { title: "People" });
  var D = v(O, 2);
  St(D, 21, () => e(r)?.people ?? [], ($) => $.id, ($, ee) => {
    var ue = T2(), q = {};
    N(() => {
      q !== (q = e(ee).name) && (ue.value = (ue.__value = e(ee).name) ?? "");
    }), w($, ue);
  });
  var R = v(D, 2), T = f(R);
  {
    var C = ($) => {
      var ee = A2(), ue = f(ee);
      N(() => L(ue, `That did not work: ${e(s) ?? ""}`)), w($, ee);
    };
    U(T, ($) => {
      e(s) && $(C);
    });
  }
  var I = v(T, 2);
  {
    var E = ($) => {
      var ee = R2();
      w($, ee);
    };
    U(I, ($) => {
      e(r)?.failed && $(E);
    });
  }
  var F = v(I, 2);
  {
    var K = ($) => {
      var ee = $n(), ue = Xe(ee);
      {
        var q = (Y) => {
          var ne = P2();
          w(Y, ne);
        };
        U(ue, (Y) => {
          e(s) || Y(q);
        });
      }
      w($, ee);
    }, V = ($) => {
      var ee = z2();
      w($, ee);
    }, W = ($) => {
      var ee = O2();
      w($, ee);
    }, oe = ($) => {
      var ee = C2(), ue = Xe(ee), q = v(ue, 2);
      ho(q, () => e(b).id, (Y) => {
        E2(Y, {
          get person() {
            return e(b);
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
      }), G("click", ue, () => M(null)), w($, ee);
    }, ce = ($) => {
      var ee = W2(), ue = Xe(ee);
      {
        var q = (Ee) => {
          var Je = j2();
          St(Je, 21, () => e(r).people, (ot) => ot.id, (ot, yt) => {
            var Ie = D2(), Ze = f(Ie);
            {
              var pe = (te) => {
                var Ae = L2();
                N(() => ge(Ae, "src", `/f/${e(yt).face ?? ""}`)), w(te, Ae);
              }, we = (te) => {
                var Ae = N2();
                w(te, Ae);
              };
              U(Ze, (te) => {
                e(yt).face ? te(pe) : te(we, -1);
              });
            }
            var Te = v(Ze, 2), je = f(Te), at = v(Te, 2), pt = f(at), Rt = v(at, 2);
            {
              var le = (te) => {
                var Ae = I2(), De = f(Ae);
                N((ct) => L(De, `${ct ?? ""} to check`), [() => ft(e(yt).unsure)]), w(te, Ae);
              };
              U(Rt, (te) => {
                e(yt).unsure && te(le);
              });
            }
            N(
              (te) => {
                L(je, e(yt).name), L(pt, `${te ?? ""} ${e(yt).photos === 1 ? "photo" : "photos"}`);
              },
              [() => ft(e(yt).photos)]
            ), G("click", Ie, () => M(e(yt).id)), w(ot, Ie);
          }), w(Ee, Je);
        };
        U(ue, (Ee) => {
          e(r).people.length && Ee(q);
        });
      }
      var Y = v(ue, 2);
      {
        var ne = (Ee) => {
          var Je = B2(), ot = v(f(Je), 4);
          St(ot, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (Ze) => Ze.grp, (Ze, pe) => {
            vu(Ze, {
              get group() {
                return e(pe);
              },
              get busy() {
                return e(o);
              },
              onanswer: x,
              onfail: k
            });
          });
          var yt = v(ot, 2);
          {
            var Ie = (Ze) => {
              var pe = F2(), we = f(pe), Te = f(we);
              N((je) => L(Te, `Show all ${je ?? ""}`), [() => ft(e(h).pets.length)]), G("click", we, () => p(d, !0)), w(Ze, pe);
            };
            U(yt, (Ze) => {
              e(h).pets.length > a && !e(d) && Ze(Ie);
            });
          }
          w(Ee, Je);
        };
        U(Y, (Ee) => {
          e(h).pets.length && Ee(ne);
        });
      }
      var Z = v(Y, 2), fe = f(Z), Se = f(fe), ve = v(fe, 2), he = f(ve);
      {
        var ye = (Ee) => {
          var Je = fn("Finding more photos of the people you named…");
          w(Ee, Je);
        }, We = (Ee) => {
          var Je = fn();
          N((ot) => L(Je, `${ot ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => ft(e(h).likely.length)]), w(Ee, Je);
        }, Q = (Ee) => {
          var Je = fn("Everybody you seem to know has a name.");
          w(Ee, Je);
        };
        U(he, (Ee) => {
          e(r).matching ? Ee(ye) : e(h).likely.length ? Ee(We, 1) : Ee(Q, -1);
        });
      }
      var be = v(he, 2);
      {
        var ie = (Ee) => {
          var Je = fn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          w(Ee, Je);
        };
        U(be, (Ee) => {
          gn && Ee(ie);
        });
      }
      var me = v(ve, 2);
      St(me, 17, () => e(m).slice(0, e(u)), (Ee) => Ee.grp, (Ee, Je) => {
        vu(Ee, {
          get group() {
            return e(Je);
          },
          get busy() {
            return e(o);
          },
          onanswer: x,
          onfail: k
        });
      });
      var Ve = v(me, 2), $e = f(Ve);
      {
        var Ke = (Ee) => {
          var Je = H2();
          G("click", Je, () => p(u, e(u) + dc)), w(Ee, Je);
        };
        U($e, (Ee) => {
          e(m).length > e(u) && Ee(Ke);
        });
      }
      var Ce = v($e, 2);
      {
        var Qe = (Ee) => {
          var Je = q2(), ot = f(Je);
          N((yt) => L(ot, `Include ${yt ?? ""} who look like strangers`), [() => ft(e(h).others.length)]), G("click", Je, () => p(c, !0)), w(Ee, Je);
        };
        U(Ce, (Ee) => {
          e(h).others.length && !e(c) && Ee(Qe);
        });
      }
      N(() => L(Se, e(r).people.length ? "Who else is here" : "Who is here")), w($, ee);
    };
    U(F, ($) => {
      e(r) === null ? $(K) : !e(r).ready && gn ? $(V, 1) : e(r).ready ? e(b) ? $(oe, 3) : $(ce, -1) : $(W, 2);
    });
  }
  w(n, A), jt();
}
qt(["click"]);
dh();
ki();
const K2 = { "/accounts": Qh, "/add": Cp, "/people": U2, "/out": u2 };
xv(K2[location.pathname] ?? By, { target: document.getElementById("app") });
