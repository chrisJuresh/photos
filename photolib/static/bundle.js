var ao = Array.isArray, hu = Array.prototype.indexOf, Hs = Array.prototype.includes, so = Array.from, vu = Object.defineProperty, Ma = Object.getOwnPropertyDescriptor, gu = Object.getOwnPropertyDescriptors, ji = Object.prototype, pu = Array.prototype, ol = Object.getPrototypeOf, Rl = Object.isExtensible;
function mu(e) {
  return typeof e == "function";
}
const Tt = () => {
};
function _u(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Bi() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function ll(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function ca(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const mn = 2, Ra = 4, oo = 8, qi = 1 << 24, Vn = 16, Qn = 32, Nr = 64, No = 128, Jn = 512, cn = 1024, un = 2048, ir = 4096, Pn = 8192, qn = 16384, pa = 32768, Io = 1 << 25, Ir = 65536, Ys = 1 << 17, bu = 1 << 18, Ia = 1 << 19, wu = 1 << 20, _r = 1 << 25, va = 65536, Us = 1 << 21, Ea = 1 << 22, Wr = 1 << 23, ua = Symbol("$state"), yu = Symbol("legacy props"), xu = Symbol(""), Hi = Symbol("attributes"), Do = Symbol("class"), Fo = Symbol("style"), jo = Symbol("text"), Ns = Symbol("form reset"), gs = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), ku = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Yi(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Su() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Mu(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Eu(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Tu() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Au(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Ru() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function zu(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Pu() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Cu() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ou() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Lu() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Nu = 1, Iu = 2, Ui = 4, Du = 8, Fu = 16, ju = 1, Bu = 4, qu = 8, Hu = 16, Yu = 1, Uu = 2, Ku = 4, Ki = 1, Wu = 2, ln = Symbol("uninitialized"), Gu = "http://www.w3.org/1999/xhtml";
function Xu() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Vu() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Zu() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Wi(e) {
  return e === this.v;
}
function Ju(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Gi(e) {
  return !Ju(e, this.v);
}
const Qu = [];
function zl(e, t = !1, r = !1) {
  return Is(e, /* @__PURE__ */ new Map(), "", Qu, null, r);
}
function Is(e, t, r, a, s = null, o = !1) {
  if (typeof e == "object" && e !== null) {
    var l = t.get(e);
    if (l !== void 0) return l;
    if (e instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(e)
    );
    if (e instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(e)
    );
    if (ao(e)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(e.length)
      );
      t.set(e, i), s !== null && t.set(s, i);
      for (var c = 0; c < e.length; c += 1) {
        var u = e[c];
        c in e && (i[c] = Is(u, t, r, a, null, o));
      }
      return i;
    }
    if (ol(e) === ji) {
      i = {}, t.set(e, i), s !== null && t.set(s, i);
      for (var d of Object.keys(e))
        i[d] = Is(
          // @ts-expect-error
          e[d],
          t,
          r,
          a,
          null,
          o
        );
      return i;
    }
    if (e instanceof Date)
      return (
        /** @type {Snapshot<T>} */
        structuredClone(e)
      );
    if (typeof /** @type {T & { toJSON?: any } } */
    e.toJSON == "function" && !o)
      return Is(
        /** @type {T & { toJSON(): any } } */
        e.toJSON(),
        t,
        r,
        a,
        // Associate the instance with the toJSON clone
        e
      );
  }
  if (e instanceof EventTarget)
    return (
      /** @type {Snapshot<T>} */
      e
    );
  try {
    return (
      /** @type {Snapshot<T>} */
      structuredClone(e)
    );
  } catch {
    return (
      /** @type {Snapshot<T>} */
      e
    );
  }
}
let _n = null;
function za(e) {
  _n = e;
}
function At(e, t = !1, r) {
  _n = {
    p: _n,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      kt
    ),
    l: null
  };
}
function Rt(e) {
  var t = (
    /** @type {ComponentContext} */
    _n
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      hc(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, _n = t.p, e ?? /** @type {T} */
  {};
}
function Xi() {
  return !0;
}
let la = [];
function Vi() {
  var e = la;
  la = [], _u(e);
}
function sr(e) {
  if (la.length === 0 && !is) {
    var t = la;
    queueMicrotask(() => {
      t === la && Vi();
    });
  }
  la.push(e);
}
function $u() {
  for (; la.length > 0; )
    Vi();
}
function Zi(e) {
  var t = kt;
  if (t === null)
    return Et.f |= Wr, e;
  if ((t.f & pa) === 0 && (t.f & Ra) === 0)
    throw e;
  Kr(e, t);
}
function Kr(e, t) {
  if (!(t !== null && (t.f & qn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & No) !== 0) {
        if ((t.f & pa) === 0)
          throw e;
        try {
          t.b.error(e);
          return;
        } catch (r) {
          e = r;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
const ed = -7169;
function en(e, t) {
  e.f = e.f & ed | t;
}
function il(e) {
  (e.f & Jn) !== 0 || e.deps === null ? en(e, cn) : en(e, ir);
}
function Ji(e) {
  if (e !== null)
    for (const t of e)
      (t.f & mn) === 0 || (t.f & va) === 0 || (t.f ^= va, Ji(
        /** @type {Derived} */
        t.deps
      ));
}
function Qi(e, t, r) {
  (e.f & un) !== 0 ? t.add(e) : (e.f & ir) !== 0 && r.add(e), Ji(e.deps), en(e, cn);
}
let Rs = !1;
function td(e) {
  var t = Rs;
  try {
    return Rs = !1, [e(), Rs];
  } finally {
    Rs = t;
  }
}
function $i(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, sr(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Pl = !1;
function nd() {
  Pl || (Pl = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[Ns]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function rd(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  _s(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function yr(e) {
  var t = Et, r = kt;
  $n(null), wr(null);
  try {
    return e();
  } finally {
    $n(t), wr(r);
  }
}
function ad(e, t, r, a = r) {
  e.addEventListener(t, () => yr(r));
  const s = (
    /** @type {any} */
    e[Ns]
  );
  s ? e[Ns] = () => {
    s(), a(!0);
  } : e[Ns] = () => a(!0), nd();
}
function ec(e) {
  let t = 0, r = ga(0), a;
  return () => {
    fl() && (n(r), lo(() => (t === 0 && (a = nn(() => e(() => cs(r)))), t += 1, () => {
      sr(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, cs(r));
      });
    })));
  };
}
var sd = Ir | Ia;
function od(e, t, r, a) {
  new ld(e, t, r, a);
}
class ld {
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
  #a;
  /** @type {Effect | null} */
  #o = null;
  /** @type {Effect | null} */
  #r = null;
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
  #_ = ec(() => (this.#d = ga(this.#g), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, r, a, s) {
    this.#e = t, this.#t = r, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        kt
      );
      l.b = this, l.f |= No, a(o);
    }, this.parent = /** @type {Effect} */
    kt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Fa(() => {
      this.#h();
    }, sd);
  }
  #m() {
    try {
      this.#o = Gn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#b(t);
    sr(s), r && (this.#i = Gn(() => {
      r(
        this.#e,
        () => t,
        () => a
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
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        Zu();
        return;
      }
      r = !0, a && Lu(), this.#i !== null && fa(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        Kr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#r = Gn(() => t(this.#e)), sr(() => {
      var r = this.#s = document.createDocumentFragment(), a = Cr();
      r.append(a), this.#o = this.#v(() => Gn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, fa(
        /** @type {Effect} */
        this.#r,
        () => {
          this.#r = null;
        }
      ), this.#w(
        /** @type {Batch} */
        xt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Gn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        vl(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#r = Gn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          xt
        );
    } catch (r) {
      this.error(r);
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
    Qi(t, this.#f, this.#p);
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
    var r = kt, a = Et, s = _n;
    wr(this.#a), $n(this.#a), za(this.#a.ctx);
    try {
      return Gr.ensure(), t();
    } catch (o) {
      return Zi(o), null;
    } finally {
      wr(r), $n(a), za(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(t, r) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(t, r);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#w(r), this.#r && fa(this.#r, () => {
      this.#r = null;
    }), this.#s && (this.#e.before(this.#s), this.#s = null));
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  update_pending_count(t, r) {
    this.#k(t, r), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, sr(() => {
      this.#u = !1, this.#d && Pa(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#_(), n(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    xt?.is_fork ? (this.#o && xt.skip_effect(this.#o), this.#r && xt.skip_effect(this.#r), this.#i && xt.skip_effect(this.#i), xt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (In(this.#o), this.#o = null), this.#r && (In(this.#r), this.#r = null), this.#i && (In(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return Gn(() => {
            var i = (
              /** @type {Effect} */
              kt
            );
            i.b = this, i.f |= No, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Kr(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    sr(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Kr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => Kr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function id(e, t, r, a) {
  const s = ds;
  var o = e.filter((g) => !g.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    kt
  ), c = cd(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & qn) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (w) {
        Kr(w, i);
      }
      Ks();
    }
  }
  var v = tc();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function f() {
    Promise.all(r.map((g) => /* @__PURE__ */ ud(g))).then(d).catch((g) => Kr(g, i)).finally(v);
  }
  u ? u.then(() => {
    c(), f(), Ks();
  }) : f();
}
function cd() {
  var e = (
    /** @type {Effect} */
    kt
  ), t = Et, r = _n, a = (
    /** @type {Batch} */
    xt
  );
  return function(o = !0) {
    wr(e), $n(t), za(r), o && (e.f & qn) === 0 && (a?.activate(), a?.apply());
  };
}
function Ks(e = !0) {
  wr(null), $n(null), za(null), e && xt?.deactivate();
}
function tc() {
  var e = (
    /** @type {Effect} */
    kt
  ), t = e.b, r = (
    /** @type {Batch} */
    xt
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function ds(e) {
  var t = mn | un;
  return kt !== null && (kt.f |= Ia), {
    ctx: _n,
    deps: null,
    effects: null,
    equals: Wi,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      ln
    ),
    wv: 0,
    parent: kt,
    ac: null
  };
}
const rs = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function ud(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    kt
  );
  a === null && Su();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ga(
    /** @type {V} */
    ln
  ), l = !Et, i = /* @__PURE__ */ new Set();
  return Ed(() => {
    var c = (
      /** @type {Effect} */
      kt
    ), u = Bi();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== gs && u.reject(g);
      }).finally(Ks);
    } catch (g) {
      u.reject(g), Ks();
    }
    var d = (
      /** @type {Batch} */
      xt
    );
    if (l) {
      if ((c.f & pa) !== 0)
        var v = tc();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(rs);
      else
        for (const g of i.values())
          g.reject(rs);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const f = (g, w = void 0) => {
      v?.(), i.delete(u), w !== rs && (d.activate(), w ? (o.f |= Wr, Pa(o, w)) : ((o.f & Wr) !== 0 && (o.f ^= Wr), Pa(o, g)), d.deactivate());
    };
    u.promise.then(f, (g) => f(null, g || "unknown"));
  }), _s(() => {
    for (const c of i)
      c.reject(rs);
  }), new Promise((c) => {
    function u(d) {
      function v() {
        d === s ? c(o) : u(s);
      }
      d.then(v, v);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function I(e) {
  const t = /* @__PURE__ */ ds(e);
  return _c(t), t;
}
// @__NO_SIDE_EFFECTS__
function ps(e) {
  const t = /* @__PURE__ */ ds(e);
  return t.equals = Gi, t;
}
function dd(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      In(
        /** @type {Effect} */
        t[r]
      );
  }
}
function cl(e) {
  var t, r = kt, a = e.parent;
  if (!Dr && a !== null && e.v !== ln && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (qn | Pn)) !== 0)
    return Xu(), e.v;
  wr(a);
  try {
    e.f &= ~va, dd(e), t = xc(e);
  } finally {
    wr(r);
  }
  return t;
}
function nc(e) {
  var t = cl(e);
  if (!e.equals(t) && (e.wv = wc(), (!xt?.is_fork || e.deps === null) && (xt !== null ? (xt.capture(e, t, !0), Bo?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    en(e, cn);
    return;
  }
  Dr || (or !== null ? (fl() || xt?.is_fork) && or.set(e, t) : il(e));
}
function fd(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && yr(() => {
        t.ac.abort(gs), t.ac = null;
      }), t.fn !== null && (t.teardown = Tt), fs(t, 0), hl(t));
}
function rc(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ca(t);
}
let go = null, _a = null, xt = null, Bo = null, or = null, qo = null, is = !1, po = !1, ka = null, Ds = null;
var Cl = 0;
let hd = 1;
class Gr {
  id = hd++;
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
  #a = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #o = 0;
  /**
   * Async effects that are currently in flight, _not_ inside a pending boundary
   * @type {Map<Effect, number>}
   */
  #r = /* @__PURE__ */ new Map();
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
    _a === null ? go = _a = this : (_a.#t = this, this.#n = _a), _a = this;
  }
  #_() {
    if (this.is_fork) return !0;
    for (const a of this.#r.keys()) {
      for (var t = a, r = !1; t.parent !== null; ) {
        if (this.#f.has(t)) {
          r = !0;
          break;
        }
        t = t.parent;
      }
      if (!r)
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
  unskip_effect(t, r = (a) => this.schedule(a)) {
    var a = this.#f.get(t);
    if (a) {
      this.#f.delete(t);
      for (var s of a.d)
        en(s, un), r(s);
      for (s of a.m)
        en(s, ir), r(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Cl++ > 1e3 && (this.#v(), gd());
    for (const c of this.#c)
      this.#u.delete(c), en(c, un), this.schedule(c);
    for (const c of this.#u)
      en(c, ir), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = ka = [], a = [], s = Ds = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw oc(c), this.#_() || this.discard(), u;
      }
    if (xt = null, s.length > 0) {
      var o = Gr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (ka = null, Ds = null, this.#_()) {
      this.#h(a), this.#h(r);
      for (const [c, u] of this.#f)
        sc(c, u);
      s.length > 0 && /** @type {unknown} */
      xt.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Bo = this, Ol(a), Ol(r), Bo = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      xt
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#v(), this.#s.length > 0)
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
  #y(t, r, a) {
    t.f ^= cn;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Qn | Nr)) !== 0, i = l && (o & cn) !== 0, c = i || (o & Pn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= cn : (o & Ra) !== 0 ? r.push(s) : bs(s) && ((o & Vn) !== 0 && this.#u.add(s), Ca(s));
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
        for (const [r, [, a]] of this.current)
          if (t.current.has(r) && !a)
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
    for (const [a, s] of t.current)
      !this.previous.has(a) && t.previous.has(a) && this.previous.set(a, t.previous.get(a)), this.current.set(a, s);
    for (const [a, s] of t.async_deriveds) {
      const o = this.async_deriveds.get(a);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const r = (a) => {
      var s = a.reactions;
      if (s !== null && !((a.f & mn) !== 0 && (a.f & (un | ir)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & mn) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Ea | Vn) && !this.async_deriveds.has(l) && (this.#u.delete(l), en(l, un), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#v(), xt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var r = 0; r < t.length; r += 1)
      Qi(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== ln && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Wr) === 0 && (this.current.set(t, [r, a]), or?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    xt = this;
  }
  deactivate() {
    xt = null, or = null;
  }
  flush() {
    try {
      po = !0, xt = this, this.#m();
    } finally {
      Cl = 0, qo = null, ka = null, Ds = null, po = !1, xt = null, or = null, da.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(rs);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let v = go; v !== null; v = v.#t) {
      var t = v.id < this.id, r = [];
      for (const [f, [g, w]] of this.current) {
        if (v.current.has(f)) {
          var a = (
            /** @type {[any, boolean]} */
            v.current.get(f)[0]
          );
          if (t && g !== a)
            v.current.set(f, [g, w]);
          else
            continue;
        }
        r.push(f);
      }
      if (t)
        for (const [f, g] of this.async_deriveds) {
          const w = v.async_deriveds.get(f);
          w && g.promise.then(w.resolve).catch(w.reject);
        }
      var s = [...v.current.keys()].filter(
        (f) => !/** @type {[any, boolean]} */
        v.current.get(f)[1]
      );
      if (!(!v.#e || s.length === 0)) {
        var o = s.filter((f) => !this.current.has(f));
        if (o.length === 0)
          t && v.discard();
        else if (r.length > 0) {
          if (t)
            for (const f of this.#p)
              v.unskip_effect(f, (g) => {
                (g.f & (Vn | Ea)) !== 0 ? v.schedule(g) : v.#h([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            ac(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([f, g]) => {
            const w = this.current.get(f);
            return w ? w[0] !== g[0] || w[1] !== g[1] : !0;
          }).map(([f]) => f);
          if (u.length > 0)
            for (const f of this.#g)
              (f.f & (qn | Pn | Ys)) === 0 && ul(f, u, i) && ((f.f & (Ea | Vn)) !== 0 ? (en(f, un), v.schedule(f)) : v.#c.add(f));
          if (v.#s.length > 0 && !v.#d) {
            v.apply();
            for (var d of v.#s)
              v.#y(d, [], []);
            v.#s = [];
          }
          v.deactivate();
        }
      }
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  increment(t, r) {
    if (this.#o += 1, t) {
      let a = this.#r.get(r) ?? 0;
      this.#r.set(r, a + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, r) {
    if (this.#o -= 1, t) {
      let a = this.#r.get(r) ?? 0;
      a === 1 ? this.#r.delete(r) : this.#r.set(r, a - 1);
    }
    this.#d || (this.#d = !0, sr(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(t, r) {
    for (const a of t)
      this.#c.add(a);
    for (const a of r)
      this.#u.add(a);
    t.clear(), r.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    this.#l.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#a.add(t);
  }
  settled() {
    return (this.#i ??= Bi()).promise;
  }
  static ensure() {
    if (xt === null) {
      const t = xt = new Gr();
      !po && !is && sr(() => {
        t.#e || t.flush();
      });
    }
    return xt;
  }
  apply() {
    {
      or = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (qo = t, t.b?.is_pending && (t.f & (Ra | oo | qi)) !== 0 && (t.f & pa) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (ka !== null && r === kt && (Et === null || (Et.f & mn) === 0))
        return;
      if ((a & (Nr | Qn)) !== 0) {
        if ((a & cn) === 0)
          return;
        r.f ^= cn;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var t = this.#n, r = this.#t;
      t === null ? go = r : t.#t = r, r === null ? _a = t : r.#n = t, this.linked = !1;
    }
  }
}
function vd(e) {
  var t = is;
  is = !0;
  try {
    for (var r; ; ) {
      if ($u(), xt === null)
        return (
          /** @type {T} */
          r
        );
      xt.flush();
    }
  } finally {
    is = t;
  }
}
function gd() {
  try {
    Ru();
  } catch (e) {
    Kr(e, qo);
  }
}
let Er = null;
function Ol(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (qn | Pn)) === 0 && bs(a) && (Er = /* @__PURE__ */ new Set(), Ca(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && gc(a), Er?.size > 0)) {
        da.clear();
        for (const s of Er) {
          if ((s.f & (qn | Pn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Er.has(l) && (Er.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (qn | Pn)) === 0 && Ca(c);
          }
        }
        Er.clear();
      }
    }
    Er = null;
  }
}
function ac(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & mn) !== 0 ? ac(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (Ea | Vn)) !== 0 && (o & un) === 0 && ul(s, t, a) && (en(s, un), dl(
        /** @type {Effect} */
        s
      ));
    }
}
function ul(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Hs.call(t, s))
        return !0;
      if ((s.f & mn) !== 0 && ul(
        /** @type {Derived} */
        s,
        t,
        r
      ))
        return r.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return r.set(e, !1), !1;
}
function dl(e) {
  xt.schedule(e);
}
function sc(e, t) {
  if (!((e.f & Qn) !== 0 && (e.f & cn) !== 0)) {
    (e.f & un) !== 0 ? t.d.push(e) : (e.f & ir) !== 0 && t.m.push(e), en(e, cn);
    for (var r = e.first; r !== null; )
      sc(r, t), r = r.next;
  }
}
function oc(e) {
  en(e, cn);
  for (var t = e.first; t !== null; )
    oc(t), t = t.next;
}
let Ws = /* @__PURE__ */ new Set();
const da = /* @__PURE__ */ new Map();
let lc = !1;
function ga(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Wi,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function te(e, t) {
  const r = ga(e);
  return _c(r), r;
}
// @__NO_SIDE_EFFECTS__
function pd(e, t = !1, r = !0) {
  const a = ga(e);
  return t || (a.equals = Gi), a;
}
function y(e, t, r = !1) {
  Et !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!lr || (Et.f & Ys) !== 0) && Xi() && (Et.f & (mn | Vn | Ea | Ys)) !== 0 && (br === null || !br.has(e)) && Ou();
  let a = r ? Ct(t) : t;
  return Pa(e, a, Ds);
}
function Pa(e, t, r = null) {
  if (!e.equals(t)) {
    da.set(e, Dr ? t : e.v);
    var a = Gr.ensure();
    if (a.capture(e, t), (e.f & mn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & un) !== 0 && cl(s), or === null && il(s);
    }
    e.wv = wc(), ic(e, un, r), kt !== null && (kt.f & cn) !== 0 && (kt.f & (Qn | Nr)) === 0 && (Kn === null ? Rd([e]) : Kn.push(e)), !a.is_fork && Ws.size > 0 && !lc && md();
  }
  return t;
}
function md() {
  lc = !1;
  for (const e of Ws) {
    (e.f & cn) !== 0 && en(e, ir);
    let t;
    try {
      t = bs(e);
    } catch {
      t = !0;
    }
    t && Ca(e);
  }
  Ws.clear();
}
function _d(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return y(e, r), a;
}
function cs(e) {
  y(e, e.v + 1);
}
function ic(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & un) === 0;
      if (c && en(l, t), (i & Ys) !== 0)
        Ws.add(
          /** @type {Effect} */
          l
        );
      else if ((i & mn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        or?.delete(u), (i & va) === 0 && (i & Jn && (kt === null || (kt.f & Us) === 0) && (l.f |= va), ic(u, ir, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Vn) !== 0 && Er !== null && Er.add(d), r !== null ? r.push(d) : dl(d);
      }
    }
}
function Ct(e) {
  if (typeof e != "object" || e === null || ua in e)
    return e;
  const t = ol(e);
  if (t !== ji && t !== pu)
    return e;
  var r = /* @__PURE__ */ new Map(), a = ao(e), s = /* @__PURE__ */ te(0), o = ha, l = (i) => {
    if (ha === o)
      return i();
    var c = Et, u = ha;
    $n(null), Il(o);
    var d = i();
    return $n(c), Il(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ te(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Pu();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ te(u.value);
          return r.set(c, v), v;
        }) : y(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ te(ln));
            r.set(c, d), cs(s);
          }
        } else
          y(u, ln), cs(s);
        return !0;
      },
      get(i, c, u) {
        if (c === ua)
          return e;
        var d = r.get(c), v = c in i;
        if (d === void 0 && (!v || Ma(i, c)?.writable) && (d = l(() => {
          var g = Ct(v ? i[c] : ln), w = /* @__PURE__ */ te(g);
          return w;
        }), r.set(c, d)), d !== void 0) {
          var f = n(d);
          return f === ln ? void 0 : f;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = r.get(c);
          d && (u.value = n(d));
        } else if (u === void 0) {
          var v = r.get(c), f = v?.v;
          if (v !== void 0 && f !== ln)
            return {
              enumerable: !0,
              configurable: !0,
              value: f,
              writable: !0
            };
        }
        return u;
      },
      has(i, c) {
        if (c === ua)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== ln || Reflect.has(i, c);
        if (u !== void 0 || kt !== null && (!d || Ma(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var f = d ? Ct(i[c]) : ln, g = /* @__PURE__ */ te(f);
            return g;
          }), r.set(c, u));
          var v = n(u);
          if (v === ln)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var v = r.get(c), f = c in i;
        if (a && c === "length")
          for (var g = u; g < /** @type {Source<number>} */
          v.v; g += 1) {
            var w = r.get(g + "");
            w !== void 0 ? y(w, ln) : g in i && (w = l(() => /* @__PURE__ */ te(ln)), r.set(g + "", w));
          }
        if (v === void 0)
          (!f || Ma(i, c)?.writable) && (v = l(() => /* @__PURE__ */ te(void 0)), y(v, Ct(u)), r.set(c, v));
        else {
          f = v.v !== ln;
          var _ = l(() => Ct(u));
          y(v, _);
        }
        var p = Reflect.getOwnPropertyDescriptor(i, c);
        if (p?.set && p.set.call(d, u), !f) {
          if (a && typeof c == "string") {
            var x = (
              /** @type {Source<number>} */
              r.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= x.v && y(x, S + 1);
          }
          cs(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((v) => {
          var f = r.get(v);
          return f === void 0 || f.v !== ln;
        });
        for (var [u, d] of r)
          d.v !== ln && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Cu();
      }
    }
  );
}
function Ll(e) {
  try {
    if (e !== null && typeof e == "object" && ua in e)
      return e[ua];
  } catch {
  }
  return e;
}
function bd(e, t) {
  return Object.is(Ll(e), Ll(t));
}
var dn, cc, uc, dc;
function wd() {
  if (dn === void 0) {
    dn = window, cc = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    uc = Ma(t, "firstChild").get, dc = Ma(t, "nextSibling").get, Rl(e) && (e[Do] = void 0, e[Hi] = null, e[Fo] = void 0, e.__e = void 0), Rl(r) && (r[jo] = void 0);
  }
}
function Cr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Tr(e) {
  return (
    /** @type {TemplateNode | null} */
    uc.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function ms(e) {
  return (
    /** @type {TemplateNode | null} */
    dc.call(e)
  );
}
function h(e, t) {
  return /* @__PURE__ */ Tr(e);
}
function Je(e, t = !1) {
  {
    var r = /* @__PURE__ */ Tr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ ms(r) : r;
  }
}
function m(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ ms(a);
  return a;
}
function yd(e) {
  e.textContent = "";
}
function fc() {
  return !1;
}
function xd(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function kd(e) {
  kt === null && (Et === null && Au(), Tu()), Dr && Eu();
}
function Sd(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Fr(e, t) {
  var r = kt;
  r !== null && (r.f & Pn) !== 0 && (e |= Pn);
  var a = {
    ctx: _n,
    deps: null,
    nodes: null,
    f: e | un | Jn,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: r,
    b: r && r.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  xt?.register_created_effect(a);
  var s = a;
  if ((e & Ra) !== 0)
    ka !== null ? ka.push(a) : Gr.ensure().schedule(a);
  else if (t !== null) {
    try {
      Ca(a);
    } catch (l) {
      throw In(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ia) === 0 && (s = s.first, (e & Vn) !== 0 && (e & Ir) !== 0 && s !== null && (s.f |= Ir));
  }
  if (s !== null && (s.parent = r, r !== null && Sd(s, r), Et !== null && (Et.f & mn) !== 0 && (e & Nr) === 0)) {
    var o = (
      /** @type {Derived} */
      Et
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function fl() {
  return Et !== null && !lr;
}
function _s(e) {
  const t = Fr(oo, null);
  return en(t, cn), t.teardown = e, t;
}
function Ot(e) {
  kd();
  var t = (
    /** @type {Effect} */
    kt.f
  ), r = !Et && (t & Qn) !== 0 && _n !== null && !_n.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      _n
    );
    (a.e ??= []).push(e);
  } else
    return hc(e);
}
function hc(e) {
  return Fr(Ra | wu, e);
}
function Md(e) {
  Gr.ensure();
  const t = Fr(Nr | Ia, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? fa(t, () => {
      In(t), a(void 0);
    }) : (In(t), a(void 0));
  });
}
function Da(e) {
  return Fr(Ra, e);
}
function Ed(e) {
  return Fr(Ea | Ia, e);
}
function lo(e, t = 0) {
  return Fr(oo | t, e);
}
function q(e, t = [], r = [], a = []) {
  id(a, t, r, (s) => {
    Fr(oo, () => {
      e(...s.map(n));
    });
  });
}
function Fa(e, t = 0) {
  var r = Fr(Vn | t, e);
  return r;
}
function Gn(e) {
  return Fr(Qn | Ia, e);
}
function vc(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Dr, a = Et;
    Nl(!0), $n(null);
    try {
      t.call(null);
    } finally {
      Nl(r), $n(a);
    }
  }
}
function hl(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && yr(() => {
      s.abort(gs);
    });
    var a = r.next;
    (r.f & Nr) !== 0 ? r.parent = null : In(r, t), r = a;
  }
}
function Td(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Qn) === 0 && In(t), t = r;
  }
}
function In(e, t = !0) {
  var r = !1;
  (t || (e.f & bu) !== 0) && e.nodes !== null && e.nodes.end !== null && (Ad(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Io, hl(e, t && !r), fs(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  vc(e), e.f ^= Io, e.f |= qn;
  var s = e.parent;
  s !== null && s.first !== null && gc(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Ad(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ ms(e);
    e.remove(), e = r;
  }
}
function gc(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function fa(e, t, r = !0) {
  var a = [];
  pc(e, a, !0);
  var s = () => {
    r && In(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function pc(e, t, r) {
  if ((e.f & Pn) === 0) {
    e.f ^= Pn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Nr) === 0) {
        var l = (s.f & Ir) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Qn) !== 0 && (e.f & Vn) !== 0;
        pc(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Gs(e) {
  mc(e, !0);
}
function mc(e, t) {
  if ((e.f & Pn) !== 0) {
    e.f ^= Pn, (e.f & cn) === 0 && (en(e, un), Gr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Ir) !== 0 || (r.f & Qn) !== 0;
      mc(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function vl(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ ms(r);
      t.append(r), r = s;
    }
}
let Fs = !1, Dr = !1;
function Nl(e) {
  Dr = e;
}
let Et = null, lr = !1;
function $n(e) {
  Et = e;
}
let kt = null;
function wr(e) {
  kt = e;
}
let br = null;
function _c(e) {
  Et !== null && (br ??= /* @__PURE__ */ new Set()).add(e);
}
let Nn = null, Bn = 0, Kn = null;
function Rd(e) {
  Kn = e;
}
let bc = 1, ia = 0, ha = ia;
function Il(e) {
  ha = e;
}
function wc() {
  return ++bc;
}
function bs(e) {
  var t = e.f;
  if ((t & un) !== 0)
    return !0;
  if (t & mn && (e.f &= ~va), (t & ir) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (bs(
        /** @type {Derived} */
        o
      ) && nc(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Jn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    or === null && en(e, cn);
  }
  return !1;
}
function yc(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(br !== null && br.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & mn) !== 0 ? yc(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? en(o, un) : (o.f & cn) !== 0 && en(o, ir), dl(
        /** @type {Effect} */
        o
      ));
    }
}
function xc(e) {
  var t = Nn, r = Bn, a = Kn, s = Et, o = br, l = _n, i = lr, c = ha, u = e.f;
  Nn = /** @type {null | Value[]} */
  null, Bn = 0, Kn = null, Et = (u & (Qn | Nr)) === 0 ? e : null, br = null, za(e.ctx), lr = !1, ha = ++ia, e.ac !== null && (yr(() => {
    e.ac.abort(gs);
  }), e.ac = null);
  try {
    e.f |= Us;
    var d = (
      /** @type {Function} */
      e.fn
    ), v = d();
    e.f |= pa;
    var f = e.deps, g = xt?.is_fork;
    if (Nn !== null) {
      var w;
      if (g || fs(e, Bn), f !== null && Bn > 0)
        for (f.length = Bn + Nn.length, w = 0; w < Nn.length; w++)
          f[Bn + w] = Nn[w];
      else
        e.deps = f = Nn;
      if (fl() && (e.f & Jn) !== 0)
        for (w = Bn; w < f.length; w++)
          (f[w].reactions ??= []).push(e);
    } else !g && f !== null && Bn < f.length && (fs(e, Bn), f.length = Bn);
    if (Xi() && Kn !== null && !lr && f !== null && (e.f & (mn | ir | un)) === 0)
      for (w = 0; w < /** @type {Source[]} */
      Kn.length; w++)
        yc(
          Kn[w],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (ia++, s.deps !== null)
        for (let _ = 0; _ < r; _ += 1)
          s.deps[_].rv = ia;
      if (t !== null)
        for (const _ of t)
          _.rv = ia;
      Kn !== null && (a === null ? a = Kn : a.push(.../** @type {Source[]} */
      Kn));
    }
    return (e.f & Wr) !== 0 && (e.f ^= Wr), v;
  } catch (_) {
    return Zi(_);
  } finally {
    e.f ^= Us, Nn = t, Bn = r, Kn = a, Et = s, br = o, za(l), lr = i, ha = c;
  }
}
function zd(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = hu.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & mn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Nn === null || !Hs.call(Nn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Jn) !== 0 && (o.f ^= Jn, o.f &= ~va), o.v !== ln && il(o), o.ac !== null && yr(() => {
      o.ac.abort(gs), o.ac = null, en(o, un);
    }), fd(o), fs(o, 0);
  }
}
function fs(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      zd(e, r[a]);
}
function Ca(e) {
  var t = e.f;
  if ((t & qn) === 0) {
    en(e, cn);
    var r = kt, a = Fs;
    kt = e, Fs = (t & (Qn | Nr)) === 0;
    try {
      (t & (Vn | qi)) !== 0 ? Td(e) : hl(e), vc(e);
      var s = xc(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = bc;
      var o;
    } finally {
      Fs = a, kt = r;
    }
  }
}
async function Xr() {
  await Promise.resolve(), vd();
}
function n(e) {
  var t = e.f, r = (t & mn) !== 0;
  if (Et !== null && !lr) {
    var a = kt !== null && (kt.f & qn) !== 0;
    if (!a && (br === null || !br.has(e))) {
      var s = Et.deps;
      if ((Et.f & Us) !== 0)
        e.rv < ia && (e.rv = ia, Nn === null && s !== null && s[Bn] === e ? Bn++ : Nn === null ? Nn = [e] : Nn.push(e));
      else {
        Et.deps ??= [], Hs.call(Et.deps, e) || Et.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [Et] : Hs.call(o, Et) || o.push(Et);
      }
    }
  }
  if (Dr && da.has(e))
    return da.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Dr) {
      var i = l.v;
      return ((l.f & cn) === 0 && l.reactions !== null || Sc(l)) && (i = cl(l)), da.set(l, i), i;
    }
    var c = (l.f & Jn) === 0 && !lr && Et !== null && (Fs || (Et.f & Jn) !== 0), u = (l.f & pa) === 0;
    bs(l) && (c && (l.f |= Jn), nc(l)), c && !u && (rc(l), kc(l));
  }
  if (or?.has(e))
    return or.get(e);
  if ((e.f & Wr) !== 0)
    throw e.v;
  return e.v;
}
function kc(e) {
  if (e.f |= Jn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & mn) !== 0 && (t.f & Jn) === 0 && (rc(
        /** @type {Derived} */
        t
      ), kc(
        /** @type {Derived} */
        t
      ));
}
function Sc(e) {
  if (e.v === ln) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (da.has(t) || (t.f & mn) !== 0 && Sc(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function nn(e) {
  var t = lr;
  try {
    return lr = !0, e();
  } finally {
    lr = t;
  }
}
const Pd = ["touchstart", "touchmove"];
function Cd(e) {
  return Pd.includes(e);
}
const as = Symbol("events"), Mc = /* @__PURE__ */ new Set(), Ho = /* @__PURE__ */ new Set();
function Ec(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || Yo.call(t, o), !o.cancelBubble)
      return yr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? sr(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Od(e, t, r, a = {}) {
  var s = Ec(t, e, r, a);
  return () => {
    e.removeEventListener(t, s, a);
  };
}
function Ft(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Ec(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && _s(() => {
    t.removeEventListener(e, l, o);
  });
}
function X(e, t, r) {
  (t[as] ??= {})[e] = r;
}
function Lt(e) {
  for (var t = 0; t < e.length; t++)
    Mc.add(e[t]);
  for (var r of Ho)
    r(e);
}
let Dl = null;
function Yo(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Dl = e;
  var l = 0, i = Dl === e && e[as];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[as] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    vu(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = Et, v = kt;
    $n(null), wr(null);
    try {
      for (var f, g = []; o !== null && o !== t; ) {
        try {
          var w = o[as]?.[a];
          w != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && w.call(o, e);
        } catch (_) {
          f ? g.push(_) : f = _;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (f) {
        for (let _ of g)
          queueMicrotask(() => {
            throw _;
          });
        throw f;
      }
    } finally {
      e[as] = t, delete e.currentTarget, $n(d), wr(v);
    }
  }
}
const Ld = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Nd(e) {
  return (
    /** @type {string} */
    Ld?.createHTML(e) ?? e
  );
}
function Tc(e) {
  var t = xd("template");
  return t.innerHTML = Nd(e.replaceAll("<!>", "<!---->")), t.content;
}
function Oa(e, t) {
  var r = (
    /** @type {Effect} */
    kt
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(e, t) {
  var r = (t & Ki) !== 0, a = (t & Wu) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Tc(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Tr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || cc ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Tr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Oa(i, c);
    } else
      Oa(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Id(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & Ki) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Tc(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ Tr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ Tr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Tr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ Tr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Tr(u)
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Oa(d, v);
    } else
      Oa(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Dn(e, t) {
  return /* @__PURE__ */ Id(e, t, "svg");
}
function fn(e = "") {
  {
    var t = Cr(e + "");
    return Oa(t, t), t;
  }
}
function Zn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Cr();
  return e.append(t, r), Oa(t, r), e;
}
function k(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Uo = !0;
function B(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[jo] ??= e.nodeValue) && (e[jo] = r, e.nodeValue = `${r}`);
}
function Dd(e, t) {
  return Fd(e, t);
}
const zs = /* @__PURE__ */ new Map();
function Fd(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  wd();
  var c = void 0, u = Md(() => {
    var d = r ?? t.appendChild(Cr());
    od(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        At({});
        var w = (
          /** @type {ComponentContext} */
          _n
        );
        o && (w.c = o), s && (a.$$events = s), Uo = l, c = e(g, a) || {}, Uo = !0, Rt();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), f = (g) => {
      for (var w = 0; w < g.length; w++) {
        var _ = g[w];
        if (!v.has(_)) {
          v.add(_);
          var p = Cd(_);
          for (const R of [t, document]) {
            var x = zs.get(R);
            x === void 0 && (x = /* @__PURE__ */ new Map(), zs.set(R, x));
            var S = x.get(_);
            S === void 0 ? (R.addEventListener(_, Yo, { passive: p }), x.set(_, 1)) : x.set(_, S + 1);
          }
        }
      }
    };
    return f(so(Mc)), Ho.add(f), () => {
      for (var g of v)
        for (const p of [t, document]) {
          var w = (
            /** @type {Map<string, number>} */
            zs.get(p)
          ), _ = (
            /** @type {number} */
            w.get(g)
          );
          --_ == 0 ? (p.removeEventListener(g, Yo), w.delete(g), w.size === 0 && zs.delete(p)) : w.set(g, _);
        }
      Ho.delete(f), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return jd.set(c, u), c;
}
let jd = /* @__PURE__ */ new WeakMap();
class io {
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
  #a = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, r = !0) {
    this.anchor = t, this.#a = r;
  }
  /**
   * @param {Batch} batch
   */
  #o = (t) => {
    if (this.#e.has(t)) {
      var r = (
        /** @type {Key} */
        this.#e.get(t)
      ), a = this.#n.get(r);
      if (a)
        Gs(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Gs(s.effect), this.#n.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (In(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            vl(l, u), u.append(Cr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            In(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), fa(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #r = (t) => {
    this.#e.delete(t);
    const r = Array.from(this.#e.values());
    for (const [a, s] of this.#t)
      r.includes(a) || (In(s.effect), this.#t.delete(a));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, r) {
    var a = (
      /** @type {Batch} */
      xt
    ), s = fc();
    if (r && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = Cr();
        o.append(l), this.#t.set(t, {
          effect: Gn(() => r(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Gn(() => r(this.anchor))
        );
    if (this.#e.set(a, t), s) {
      for (const [i, c] of this.#n)
        i === t ? a.unskip_effect(c) : a.skip_effect(c);
      for (const [i, c] of this.#t)
        i === t ? a.unskip_effect(c.effect) : a.skip_effect(c.effect);
      a.oncommit(this.#o), a.ondiscard(this.#r);
    } else
      this.#o(a);
  }
}
function Q(e, t, r = !1) {
  var a = new io(e), s = r ? Ir : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  Fa(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Bd = Symbol("NaN");
function Ko(e, t, r) {
  var a = new io(e);
  Fa(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Bd), a.ensure(s, r);
  });
}
function ar(e, t) {
  return t;
}
function qd(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let v = t[i];
    fa(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var f = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Wo(e, so(o.done)), f.delete(o), f.size === 0 && (e.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var c = a.length === 0 && r !== null;
    if (c) {
      var u = (
        /** @type {Element} */
        r
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      yd(d), d.append(u), e.items.clear();
    }
    Wo(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Wo(e, t, r = !0) {
  var a;
  if (e.pending.size > 0) {
    a = /* @__PURE__ */ new Set();
    for (const l of e.pending.values())
      for (const i of l)
        a.add(
          /** @type {EachItem} */
          e.items.get(i).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var o = t[s];
    if (a?.has(o)) {
      o.f |= _r;
      const l = document.createDocumentFragment();
      vl(o, l);
    } else
      In(t[s], r);
  }
}
var Fl;
function _t(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & Ui) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(Cr());
  }
  var d = null, v = /* @__PURE__ */ ps(() => {
    var R = r();
    return (
      /** @type {V[]} */
      ao(R) ? R : R == null ? [] : so(R)
    );
  }), f, g = /* @__PURE__ */ new Map(), w = !0;
  function _(R) {
    (S.effect.f & qn) === 0 && (S.pending.delete(R), S.fallback = d, Hd(S, f, l, t, a), d !== null && (f.length === 0 ? (d.f & _r) === 0 ? Gs(d) : (d.f ^= _r, ss(d, null, l)) : fa(d, () => {
      d = null;
    })));
  }
  function p(R) {
    S.pending.delete(R);
  }
  var x = Fa(() => {
    f = /** @type {V[]} */
    n(v);
    for (var R = f.length, T = /* @__PURE__ */ new Set(), N = (
      /** @type {Batch} */
      xt
    ), P = fc(), Y = 0; Y < R; Y += 1) {
      var j = f[Y], D = a(j, Y), C = w ? null : i.get(D);
      C ? (C.v && Pa(C.v, j), C.i && Pa(C.i, Y), P && N.unskip_effect(C.e)) : (C = Yd(
        i,
        w ? l : Fl ??= Cr(),
        j,
        D,
        Y,
        s,
        t,
        r
      ), w || (C.e.f |= _r), i.set(D, C)), T.add(D);
    }
    if (R === 0 && o && !d && (w ? d = Gn(() => o(l)) : (d = Gn(() => o(Fl ??= Cr())), d.f |= _r)), R > T.size && Mu(), !w)
      if (g.set(N, T), P) {
        for (const [G, L] of i)
          T.has(G) || N.skip_effect(L.e);
        N.oncommit(_), N.ondiscard(p);
      } else
        _(N);
    n(v);
  }), S = { effect: x, items: i, pending: g, outrogroups: null, fallback: d };
  w = !1;
}
function $a(e) {
  for (; e !== null && (e.f & Qn) === 0; )
    e = e.next;
  return e;
}
function Hd(e, t, r, a, s) {
  var o = (a & Du) !== 0, l = t.length, i = e.items, c = $a(e.effect.first), u, d = null, v, f = [], g = [], w, _, p, x;
  if (o)
    for (x = 0; x < l; x += 1)
      w = t[x], _ = s(w, x), p = /** @type {EachItem} */
      i.get(_).e, (p.f & _r) === 0 && (p.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(p));
  for (x = 0; x < l; x += 1) {
    if (w = t[x], _ = s(w, x), p = /** @type {EachItem} */
    i.get(_).e, e.outrogroups !== null)
      for (const C of e.outrogroups)
        C.pending.delete(p), C.done.delete(p);
    if ((p.f & Pn) !== 0 && (Gs(p), o && (p.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & _r) !== 0)
      if (p.f ^= _r, p === c)
        ss(p, null, r);
      else {
        var S = d ? d.next : c;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Yr(e, d, p), Yr(e, p, S), ss(p, S, r), d = p, f = [], g = [], c = $a(d.next);
        continue;
      }
    if (p !== c) {
      if (u !== void 0 && u.has(p)) {
        if (f.length < g.length) {
          var R = g[0], T;
          d = R.prev;
          var N = f[0], P = f[f.length - 1];
          for (T = 0; T < f.length; T += 1)
            ss(f[T], R, r);
          for (T = 0; T < g.length; T += 1)
            u.delete(g[T]);
          Yr(e, N.prev, P.next), Yr(e, d, N), Yr(e, P, R), c = R, d = P, x -= 1, f = [], g = [];
        } else
          u.delete(p), ss(p, c, r), Yr(e, p.prev, p.next), Yr(e, p, d === null ? e.effect.first : d.next), Yr(e, d, p), d = p;
        continue;
      }
      for (f = [], g = []; c !== null && c !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = $a(c.next);
      if (c === null)
        continue;
    }
    (p.f & _r) === 0 && f.push(p), d = p, c = $a(p.next);
  }
  if (e.outrogroups !== null) {
    for (const C of e.outrogroups)
      C.pending.size === 0 && (Wo(e, so(C.done)), e.outrogroups?.delete(C));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var Y = [];
    if (u !== void 0)
      for (p of u)
        (p.f & Pn) === 0 && Y.push(p);
    for (; c !== null; )
      (c.f & Pn) === 0 && c !== e.fallback && Y.push(c), c = $a(c.next);
    var j = Y.length;
    if (j > 0) {
      var D = (a & Ui) !== 0 && l === 0 ? r : null;
      if (o) {
        for (x = 0; x < j; x += 1)
          Y[x].nodes?.a?.measure();
        for (x = 0; x < j; x += 1)
          Y[x].nodes?.a?.fix();
      }
      qd(e, Y, D);
    }
  }
  o && sr(() => {
    if (v !== void 0)
      for (p of v)
        p.nodes?.a?.apply();
  });
}
function Yd(e, t, r, a, s, o, l, i) {
  var c = (l & Nu) !== 0 ? (l & Fu) === 0 ? /* @__PURE__ */ pd(r, !1, !1) : ga(r) : null, u = (l & Iu) !== 0 ? ga(s) : null;
  return {
    v: c,
    i: u,
    e: Gn(() => (o(t, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function ss(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & _r) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ms(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Yr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function ws(e, t, ...r) {
  var a = new io(e);
  Fa(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Ir);
}
function Ud(e, t, r) {
  var a = new io(e);
  Fa(() => {
    var s = t() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, Ir);
}
const Kd = () => performance.now(), Ar = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Kd(),
  tasks: /* @__PURE__ */ new Set()
};
function Ac() {
  const e = Ar.now();
  Ar.tasks.forEach((t) => {
    t.c(e) || (Ar.tasks.delete(t), t.f());
  }), Ar.tasks.size !== 0 && Ar.tick(Ac);
}
function Wd(e) {
  let t;
  return Ar.tasks.size === 0 && Ar.tick(Ac), {
    promise: new Promise((r) => {
      Ar.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      Ar.tasks.delete(t);
    }
  };
}
function Ps(e, t) {
  yr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Gd(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function jl(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = Gd(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Xd = (e) => e;
function Vd(e, t, r) {
  var a = (
    /** @type {Effect} */
    kt
  ), s = (
    /** @type {EffectNodes} */
    a.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: e,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, r?.());
        i = Xs(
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
      if (!e.getAnimations().length) {
        var { position: u, width: d, height: v } = getComputedStyle(e);
        if (u !== "absolute" && u !== "fixed") {
          var f = (
            /** @type {HTMLElement | SVGElement} */
            e.style
          );
          c = {
            position: f.position,
            width: f.width,
            height: f.height,
            transform: f.transform
          }, f.position = "absolute", f.width = d, f.height = v;
          var g = e.getBoundingClientRect();
          if (o.left !== g.left || o.top !== g.top) {
            var w = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            f.transform = f.transform ? `${f.transform} ${w}` : w;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          e.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = e;
}
function cr(e, t, r, a) {
  var s = (e & Yu) !== 0, o = (e & Uu) !== 0, l = s && o, i = (e & Ku) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, v = t.style.overflow, f, g;
  function w() {
    return yr(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var _ = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || f?.abort(), f = Xs(
        t,
        w(),
        g,
        1,
        () => {
          Ps(t, "introstart");
        },
        () => {
          Ps(t, "introend"), f?.abort(), f = u = void 0, t.style.overflow = v;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      t.inert = !0, g = Xs(
        t,
        w(),
        f,
        0,
        () => {
          Ps(t, "outrostart");
        },
        () => {
          Ps(t, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      f?.abort(), g?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    kt
  );
  if ((p.nodes.t ??= []).push(_), s && Uo) {
    var x = i;
    if (!x) {
      for (var S = (
        /** @type {Effect | null} */
        p.parent
      ); S && (S.f & Ir) !== 0; )
        for (; (S = S.parent) && (S.f & Vn) === 0; )
          ;
      x = !S || (S.f & pa) !== 0;
    }
    x && Da(() => {
      nn(() => _.in());
    });
  }
}
function Xs(e, t, r, a, s, o) {
  var l = a === 1;
  if (mu(t)) {
    var i, c = !1;
    return sr(() => {
      if (!c) {
        var x = t({ direction: l ? "in" : "out" });
        i = Xs(e, x, r, a, s, o);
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
  if (r?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: Tt,
      deactivate: Tt,
      reset: Tt,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: f = Xd } = t;
  var g = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var w = jl(d(0, 1));
    g.push(w, w);
  }
  var _ = () => 1 - a, p = e.animate(g, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var x = r?.t() ?? 1 - a;
    r?.abort();
    var S = a - x, R = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), T = [];
    if (R > 0) {
      var N = !1;
      if (d)
        for (var P = Math.ceil(R / 16.666666666666668), Y = 0; Y <= P; Y += 1) {
          var j = x + S * f(Y / P), D = jl(d(j, 1 - j));
          T.push(D), N ||= D.overflow === "hidden";
        }
      N && (e.style.overflow = "hidden"), _ = () => {
        var C = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return x + S * f(C / R);
      }, v && Wd(() => {
        if (p.playState !== "running") return !1;
        var C = _();
        return v(C, 1 - C), !0;
      });
    }
    p = e.animate(T, { duration: R, fill: "forwards" }), p.onfinish = () => {
      _ = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = Tt);
    },
    deactivate: () => {
      o = Tt;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => _()
  };
}
function an(e, t, r) {
  Da(() => {
    var a = nn(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Rc(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Rc(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Zd() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Rc(e)) && (a && (a += " "), a += t);
  return a;
}
function co(e) {
  return typeof e == "object" ? Zd(e) : e ?? "";
}
const Bl = [...` 	
\r\f \v\uFEFF`];
function Jd(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Bl.includes(a[l - 1])) && (i === a.length || Bl.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function ql(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Qd(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += ql(a)), s && (r += ql(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function je(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[Do]
  );
  if (l !== r || l === void 0) {
    var i = Jd(r, a, o);
    i == null ? e.removeAttribute("class") : t ? e.className = i : e.setAttribute("class", i), e[Do] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function mo(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function It(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Fo]
  );
  if (s !== t) {
    var o = Qd(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Fo] = t;
  } else a && (Array.isArray(a) ? (mo(e, r?.[0], a[0]), mo(e, r?.[1], a[1], "important")) : mo(e, r, a));
  return a;
}
function os(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!ao(t))
      return Vu();
    for (var a of e.options)
      a.selected = t.includes(Hl(a));
    return;
  }
  for (a of e.options) {
    var s = Hl(a);
    if (bd(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Cs(e) {
  var t = new MutationObserver(() => {
    "__value" in e && os(e, e.__value);
  });
  t.observe(e, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), _s(() => {
    t.disconnect();
  });
}
function Hl(e) {
  return "__value" in e ? e.__value : e.value;
}
const $d = Symbol("is custom element"), ef = Symbol("is html"), tf = ku ? "progress" : "PROGRESS";
function Rr(e, t) {
  var r = gl(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== tf) || (e.value = t ?? "");
}
function nf(e, t) {
  var r = gl(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ie(e, t, r, a) {
  var s = gl(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[xu] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && rf(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function gl(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Hi] ??= {
      [$d]: e.nodeName.includes("-"),
      [ef]: e.namespaceURI === Gu
    }
  );
}
var Yl = /* @__PURE__ */ new Map();
function rf(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Yl.get(t);
  if (r) return r;
  Yl.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = gu(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = ol(s);
  }
  return r;
}
function zc(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  ad(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = _o(e) ? bo(o) : o, r(o), xt !== null && a.add(xt), await Xr(), o !== (o = t())) {
      var l = e.selectionStart, i = e.selectionEnd, c = e.value.length;
      if (e.value = o ?? "", i !== null) {
        var u = e.value.length;
        l === i && i === c && u > c ? (e.selectionStart = u, e.selectionEnd = u) : (e.selectionStart = l, e.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  nn(t) == null && e.value && (r(_o(e) ? bo(e.value) : e.value), xt !== null && a.add(xt)), lo(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        xt
      );
      if (a.has(o))
        return;
    }
    _o(e) && s === bo(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function _o(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function bo(e) {
  return e === "" ? null : +e;
}
class pl {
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
  observe(t, r) {
    var a = this.#e.get(t) || /* @__PURE__ */ new Set();
    return a.add(r), this.#e.set(t, a), this.#l().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(r), s.size === 0 && (this.#e.delete(t), this.#n.unobserve(t));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var r of t) {
          pl.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var af = /* @__PURE__ */ new pl({
  box: "border-box"
});
function Vr(e, t, r) {
  var a = af.observe(e, () => r(e[t]));
  Da(() => (nn(() => r(e[t])), a));
}
function wo(e, t) {
  return e === t || e?.[ua] === t;
}
function kn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    _n.r
  ), o = (
    /** @type {Effect} */
    kt
  );
  return Da(() => {
    var l, i;
    return lo(() => {
      l = i, i = [], nn(() => {
        wo(r(...i), e) || (t(e, ...i), l && wo(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Io; )
        c = c.parent;
      const u = () => {
        i && wo(r(...i), e) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function sf(e, t, r = t) {
  var a = e === "x", s = () => yr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  lo(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Da(s), _s(() => {
    removeEventListener("scroll", s);
  });
}
function Pc(e, t) {
  rd(window, ["resize"], () => yr(() => t(window[e])));
}
function J(e, t, r, a) {
  var s = !0, o = (r & qu) !== 0, l = (r & Hu) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ ds(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? nn(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let v;
  if (o) {
    var f = ua in e || yu in e;
    v = Ma(e, t)?.set ?? (f && t in e ? (T) => e[t] = T : void 0);
  }
  var g, w = !1;
  o ? [g, w] = td(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), v && (zu(), v(g)));
  var _;
  if (_ = () => {
    var T = (
      /** @type {V} */
      e[t]
    );
    return T === void 0 ? d() : (c = !0, T);
  }, (r & Bu) === 0)
    return _;
  if (v) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(T, N) {
        return arguments.length > 0 ? ((!N || p || w) && v(N ? _() : T), T) : _();
      })
    );
  }
  var x = !1, S = ((r & ju) !== 0 ? ds : ps)(() => (x = !1, _()));
  o && n(S);
  var R = (
    /** @type {Effect} */
    kt
  );
  return (
    /** @type {() => V} */
    (function(T, N) {
      if (arguments.length > 0) {
        const P = N ? n(S) : o ? Ct(T) : T;
        return y(S, P), x = !0, i !== void 0 && (i = P), T;
      }
      return Dr && x || (R.f & qn) !== 0 ? S.v : n(S);
    })
  );
}
function bn(e) {
  _n === null && Yi(), Ot(() => {
    const t = nn(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function of(e) {
  _n === null && Yi(), bn(() => () => nn(e));
}
const lf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(lf);
function cf(e) {
  const t = new URLSearchParams();
  for (const [a, s] of Object.entries(e))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) t.append(a, String(o));
      else
        t.set(a, String(s));
  const r = t.toString();
  return r ? "?" + r : "";
}
async function mr(e, t = {}) {
  const r = await fetch(e + cf(t));
  if (r.status === 401 && location.replace("/login"), !r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function ta(e, t) {
  const r = await fetch(e, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (r.status === 204) return null;
  const a = await r.json().catch(() => ({}));
  if (!r.ok)
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  return a;
}
function Ul(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Kt = {
  // --- reads
  photos: (e) => mr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => mr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => mr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => mr("/api/triage/counts", { ...Ul(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => mr("/api/triage/files"),
  screen: (e, t = {}) => mr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => mr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => mr("/api/triage/page", { ...Ul(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => mr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => ta("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => ta("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => ta("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => ta("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => ta("/api/stack", e),
  // The hosted site's. Its answer has the browser drop every picture it kept.
  signOut: async () => {
    const e = document.documentElement;
    e.classList.add("leaving");
    try {
      const t = await fetch("/logout", { method: "POST" });
      if (!t.ok) throw new Error(`/logout ${t.status}`);
      location.replace("/login");
    } catch (t) {
      throw e.classList.remove("leaving"), t;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (e) => ta("/api/reveal", { id: e }),
  revealOrigin: (e) => ta("/api/reveal", { origin: e }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const e = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), t = await e.json().catch(() => ({}));
    if (e.status !== 202 && e.status !== 409)
      throw new Error(`/api/triage/rebuild ${e.status}`);
    return t;
  },
  rebuildStatus: () => mr("/api/triage/rebuild")
};
function uf() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Cc(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Kl = ["B", "KB", "MB", "GB", "TB"];
function Hn(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Kl.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Kl[r]}`;
}
function yt(e) {
  return (Number(e) || 0).toLocaleString();
}
const [df, ff] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Or(e, t = "long") {
  return (t === "long" ? df : ff).format(uo(e));
}
const hf = new Intl.DateTimeFormat(void 0, { month: "long" }), ml = new Intl.DateTimeFormat(void 0, { month: "short" }), vf = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Oc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function uo(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function gf(e) {
  return e ? { name: ml.format(uo(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function pf(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = uo(e);
  return {
    month: ml.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: Oc.format(r)
  };
}
function mf(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = uo(e), s = e.slice(0, 4), o = vf.format(a), l = Oc.format(a);
  return t && r >= 164 ? [[(r >= 202 ? hf : ml).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const _l = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Lc = "photos.days";
function _f() {
  const e = localStorage.getItem(Lc);
  return _l.some(({ value: t }) => t === e) ? e : "above";
}
function bf(e) {
  return localStorage.setItem(Lc, e), e;
}
async function Sr(e, t) {
  let r;
  try {
    r = await fetch(`/api/import${e}`, t === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(t)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const a = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(a.error ?? `Something went wrong (${r.status}).`);
  return a;
}
const Wl = 2e3, Wn = {
  status: () => Sr(""),
  drives: () => Sr("/drives"),
  shots: () => Sr("/shots"),
  pick: () => Sr("/pick", {}),
  scan: (e) => Sr("/scan", e === void 0 ? {} : { source: e }),
  add: () => Sr("/add", {}),
  stop: () => Sr("/stop", {}),
  drop: () => Sr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += Wl)
      await Sr("/choose", { [e]: t.slice(r, r + Wl) });
  }
}, Go = (e) => `/api/import/t/${e.s}.webp`, wf = (e) => `/api/import/p/${e.s}.webp`, yf = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Vs = (e) => yf[e.hint], Nc = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Xo = (e) => e ? Or(e) : "No reliable date";
function xf(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function fo(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Vo = (e, t, r = t + "s") => `${yt(e)} ${e === 1 ? t : r}`, Zo = (e, t) => [e && Vo(e, "photo"), t && Vo(t, "video")].filter(Boolean).join(" and "), Jo = "http://www.w3.org/2000/svg", aa = {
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
}, zr = {
  ...aa,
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
}, kf = [
  { dark: "tint", light: "tintLight", base: aa },
  { dark: "sheet", light: "sheetLight", base: zr },
  { dark: "control", light: "controlLight", base: zr },
  { dark: "ink", light: "inkLight", base: zr },
  { dark: "tally", light: "tallyLight", base: zr },
  { dark: "tallyInk", light: "tallyInkLight", base: zr }
], Qo = /* @__PURE__ */ new Set();
let Xn = { ...zr };
function Sf() {
  return Xn;
}
function yo(e) {
  Xn = Tf(e), bl();
  for (const t of Qo) t(Xn);
  return Xn;
}
function Mf(e) {
  return Qo.add(e), () => Qo.delete(e);
}
function ls(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function Ef(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: pn(ls(e.r, t.r), 0, 255),
    g: pn(ls(e.g, t.g), 0, 255),
    b: pn(ls(e.b, t.b), 0, 255),
    a: pn(ls(e.a, t.a), 0, 1)
  };
}
function Tf(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(zr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = Ef(t[a], s) : r[a] = ls(t[a], s);
  return r;
}
function Un({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${$t(a, 3)})`;
}
function $t(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Gl(e, t) {
  const r = 0.4 + pn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - pn(t, 0, 100) / 100) };
}
function Xl(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? pn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return pn(o ** (0.1 + pn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Af = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Rf(e, t, r) {
  const a = pn(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const w = g / u * (Math.PI / 2);
    d.push([l * Math.cos(w) ** (2 / a), l * Math.sin(w) ** (2 / a)]);
  }
  const v = [], f = (g, w, _, p) => {
    let x = Math.atan2(g, -w);
    x < 0 && (x += Math.PI * 2);
    let S = Math.atan2(p, _);
    S < 0 && (S += Math.PI * 2);
    const R = $t(Xl(S, r), 3);
    v.push(`rgba(255, 255, 255, ${R}) ${$t(x / (Math.PI * 2) * 100, 2)}%`);
  };
  f(0, -o, 0, 1);
  for (const [g, w, _] of Af)
    for (let p = 0; p <= u; p++) {
      const [x, S] = d[_ ? u - p : p];
      f(g * (i + x), w * (c + S), g * x ** (a - 1), -w * S ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${$t(Xl(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function bl() {
  const e = Xn, t = document.documentElement.style, r = Gl(e.refFresnelRange, e.refFresnelHardness), a = Gl(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${$t(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${$t(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Un(e.tint)), t.setProperty("--glass-tint-light", Un(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Un(e.sheet)), t.setProperty("--glass-tint-sheet-light", Un(e.sheetLight)), t.setProperty("--glass-ctl-dark", Un(e.control)), t.setProperty("--glass-ctl-light", Un(e.controlLight)), t.setProperty("--glass-text-dark", Un(e.ink)), t.setProperty("--glass-text-light", Un(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Un(e.tally)), t.setProperty("--glass-tint-tally-light", Un(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Un(e.tallyInk)), t.setProperty("--glass-text-tally-light", Un(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${$t(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${$t(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${$t(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${$t(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${$t(e.shadowX)}px ${$t(-e.shadowY)}px ${$t(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String($t(pn(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${$t(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String($t(Math.log2(pn(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${$t(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${$t(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${$t(pn(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${$t(a.width)}px`), t.setProperty("--glass-glare-blur", `${$t(a.blur)}px`);
}
function pn(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function zf(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Pf = 0.75;
function Cf(e, t, r) {
  const a = e / 2, s = t / 2, o = pn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (f, g) => zf(f - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let f = 0; f <= d; f++) {
    const g = 1 - f / d, w = Math.asin(pn(g * g, 0, 1)), _ = Math.asin(pn(Math.sin(w) / c, 0, 1));
    v[f] = Math.tan(w - _) * i;
  }
  return (f, g) => {
    const w = Math.max(-u(f, g), Pf);
    if (w >= i) return null;
    const _ = v[Math.round(w / i * d)];
    if (_ === 0) return null;
    const p = 0.75, x = u(f + p, g) - u(f - p, g), S = u(f, g + p) - u(f, g - p), R = Math.hypot(x, S);
    if (R === 0) return null;
    const T = -_ / R;
    return { dx: x * T, dy: S * T };
  };
}
function Of(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, v = new Float32Array(d), f = new Float32Array(d);
  let g = 0;
  for (let _ = 0; _ < o; _++)
    for (let p = 0; p < s; p++) {
      const x = a((p + 0.5) / r, (_ + 0.5) / r);
      if (!x) continue;
      const S = _ * s + p;
      v[S] = x.dx, f[S] = x.dy;
      const R = Math.hypot(x.dx, x.dy);
      R > g && (g = R);
    }
  const w = g > 0 ? 127 / g : 0;
  for (let _ = 0; _ < d; _++) {
    const p = _ * 4;
    u[p] = 128 + pn(Math.round(v[_] * w), -127, 127), u[p + 1] = 128 + pn(Math.round(f[_] * w), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const xo = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function ko(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${$t(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const Lf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let ba = null, Nf = 0;
function If() {
  if (ba) return ba;
  const e = document.createElementNS(Jo, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), ba = document.createElementNS(Jo, "defs"), e.appendChild(ba), document.body.appendChild(e), ba.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Lf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, ba;
}
function sn(e) {
  const t = `glass-refract-${++Nf}`, r = document.createElementNS(Jo, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), If().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", Xn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Xn.blurEdge ? d : "");
  }
  function f() {
    const T = getComputedStyle(e), N = T.borderTopLeftRadius, P = Number.parseFloat(T.getPropertyValue("--glass-roundness"));
    return {
      ...Xn,
      shapeRadius: N.endsWith("px") ? Number.parseFloat(N) : Xn.shapeRadius,
      shapeRoundness: P ? 2 ** P : Xn.shapeRoundness
    };
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", Rf(a, s, f()));
  }
  function w() {
    if (a < 2 || s < 2) return;
    const T = f(), N = Of(a, s, o, Cf(a, s, T)), P = T.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${N.url}" result="map"/>` + ko(N.scale * (1 + P), xo[0], "r") + ko(N.scale, xo[1], "g") + ko(N.scale * (1 - P), xo[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, v();
    const Y = getComputedStyle(e).backdropFilter.includes("url(");
    Y || (d = "", v()), e.classList.toggle("bends", Y), u = c.map((j) => Xn[j]).join(" ");
  }
  function _() {
    i || (i = requestAnimationFrame(() => {
      i = 0, w();
    }));
  }
  const p = new ResizeObserver(([T]) => {
    const N = T.borderBoxSize?.[0], P = N ? { w: Math.round(N.inlineSize), h: Math.round(N.blockSize) } : { w: Math.round(T.contentRect.width), h: Math.round(T.contentRect.height) };
    P.w === a && P.h === s || (a = P.w, s = P.h, g(), _());
  });
  p.observe(e);
  let x = null;
  function S() {
    x?.removeEventListener("change", S), o = devicePixelRatio, x = matchMedia(`(resolution: ${o}dppx)`), x.addEventListener("change", S), _();
  }
  S();
  const R = Mf(() => {
    g(), c.map((T) => Xn[T]).join(" ") !== u ? _() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), R(), p.disconnect(), x.removeEventListener("change", S), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Df = /* @__PURE__ */ A('<h2 class="svelte-6fjrsh"> </h2>'), Ff = /* @__PURE__ */ A("<section><!> <!></section>");
function wl(e, t) {
  let r = J(t, "title", 3, ""), a = J(t, "middle", 3, !1);
  var s = Ff();
  let o;
  var l = h(s);
  {
    var i = (u) => {
      var d = Df(), v = h(d);
      q(() => B(v, r())), k(u, d);
    };
    Q(l, (u) => {
      r() && u(i);
    });
  }
  var c = m(l, 2);
  ws(c, () => t.children), an(s, (u) => sn?.(u)), q(() => o = je(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), k(e, s);
}
var jf = /* @__PURE__ */ A('<span class="where svelte-7wjaef"> </span>'), Bf = /* @__PURE__ */ Dn('<path d="m15 25 6.5 6.5L34 18"></path>'), qf = /* @__PURE__ */ Dn('<path d="M24 14v13M24 33.5v.1"></path>'), Hf = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Yf = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Uf = /* @__PURE__ */ A('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Kf = /* @__PURE__ */ A('<li class="dim svelte-7wjaef"> </li>'), Wf = /* @__PURE__ */ A('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Gf = /* @__PURE__ */ A('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Xf = /* @__PURE__ */ A('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Vf(e, t) {
  At(t, !0);
  const r = (i) => {
    var c = jf(), u = h(c);
    q(
      (d) => {
        ie(c, "title", t.batch.source), B(u, d);
      },
      [() => fo(t.batch.source)]
    ), k(i, c);
  }, a = /* @__PURE__ */ I(() => t.batch.summary), s = /* @__PURE__ */ I(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ I(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ I(() => [
    [
      "Added",
      Zo(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && Hn(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && yt(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && yt(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && yt(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && yt(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && yt(n(s))
    ]
  ].filter((i) => i[1]));
  wl(e, {
    middle: !0,
    children: (i, c) => {
      var u = Xf(), d = Je(u);
      let v;
      var f = m(h(d));
      {
        var g = (j) => {
          var D = Bf();
          k(j, D);
        }, w = (j) => {
          var D = qf();
          k(j, D);
        };
        Q(f, (j) => {
          n(a).complete ? j(g) : j(w, -1);
        });
      }
      var _ = m(d, 2);
      {
        var p = (j) => {
          var D = Hf(), C = m(Je(D), 2), G = m(h(C));
          r(G), k(j, D);
        }, x = (j) => {
          var D = Yf(), C = m(Je(D), 2), G = h(C);
          r(G), k(j, D);
        }, S = (j) => {
          var D = Wf(), C = m(Je(D), 2), G = h(C), L = m(G);
          r(L);
          var $ = m(L), ee = m(C, 2), xe = h(ee);
          _t(xe, 17, () => n(a).problems, (ce) => ce.name + ce.why, (ce, pe) => {
            var ke = Uf(), ne = h(ke), me = h(ne), le = m(ne, 2), Se = h(le);
            q(() => {
              B(me, n(pe).name), B(Se, n(pe).why);
            }), k(ce, ke);
          });
          var de = m(xe, 2);
          {
            var oe = (ce) => {
              var pe = Kf(), ke = h(pe);
              q((ne) => B(ke, `and ${ne ?? ""} more`), [
                () => yt(n(a).problem_count - n(a).problems.length)
              ]), k(ce, pe);
            };
            Q(de, (ce) => {
              n(a).problem_count > n(a).problems.length && ce(oe);
            });
          }
          q(
            (ce) => {
              B(G, `${ce ?? ""} in `), B($, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Vo(n(a).problem_count, "file")]
          ), k(j, D);
        };
        Q(_, (j) => {
          n(a).complete ? j(p) : n(a).checked ? j(S, -1) : j(x, 1);
        });
      }
      var R = m(_, 2);
      _t(R, 21, () => n(l), ([j, D]) => j, (j, D) => {
        var C = /* @__PURE__ */ I(() => ca(n(D), 2));
        let G = () => n(C)[0], L = () => n(C)[1];
        var $ = Gf(), ee = h($), xe = h(ee), de = m(ee), oe = h(de);
        q(() => {
          B(xe, G()), B(oe, L());
        }), k(j, $);
      });
      var T = m(R, 2), N = h(T), P = m(N, 2), Y = h(P);
      q(() => {
        v = je(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), B(Y, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), X("click", N, function(...j) {
        t.onread?.apply(this, j);
      }), X("click", P, () => {
        t.onread(), location.assign("/");
      }), k(i, u);
    },
    $$slots: { default: !0 }
  }), Rt();
}
Lt(["click"]);
const Zf = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function yl(e) {
  const t = (
    /** @type {HTMLElement} */
    e.target
  ), r = (
    /** @type {HTMLElement} */
    e.currentTarget
  );
  if (t instanceof HTMLInputElement && e.key !== "ArrowDown") return;
  const s = t.closest("[data-col]") ?? r.querySelector("[data-col]");
  if (!s) return;
  const o = es(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Zf[e.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = es(d)[es(d).indexOf(t) + u];
    else if (d) {
      const v = es(d);
      i = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], f = v[v.indexOf(s) + u], g = f ? es(f) : [];
      i = g.find((w) => w.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function es(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function Zs(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Js(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Jf = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Qf = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Ic(e, t) {
  At(t, !0);
  let r = J(t, "items", 19, () => []), a = J(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ te(null), o = /* @__PURE__ */ te(0), l = /* @__PURE__ */ te(0);
  Ot(() => {
    y(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), y(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), bn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  });
  function i(d) {
    a()(), d.run();
  }
  var c = Qf();
  Ft("pointerdown", dn, (d) => n(s) && !n(s).contains(d.target) && a()()), Ft("scroll", dn, () => a()()), Ft("blur", dn, () => a()()), Ft("keydown", dn, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  _t(c, 21, r, (d) => d.label, (d, v) => {
    var f = Jf(), g = h(f), w = h(g);
    q(() => B(w, n(v).label)), X("click", f, () => i(n(v))), k(d, f);
  }), kn(c, (d) => y(s, d), () => n(s)), an(c, (d) => sn?.(d)), q(() => u = It(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), X("keydown", c, function(...d) {
    yl?.apply(this, d);
  }), X("contextmenu", c, (d) => d.preventDefault()), cr(1, c, () => Zs, () => ({ duration: 140 })), cr(2, c, () => Zs, () => ({ duration: 90 })), k(e, c), Rt();
}
Lt(["keydown", "contextmenu", "click"]);
var $f = /* @__PURE__ */ A('<button class="menu svelte-boz1c"> </button>'), eh = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function So(e, t) {
  At(t, !0);
  let r = J(t, "no", 3, "Keep reviewing"), a = J(t, "lasting", 3, !1), s = /* @__PURE__ */ te(void 0);
  Ot(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = eh(), l = h(o), i = h(l), c = h(i), u = m(i, 2);
  ws(u, () => t.children);
  var d = m(u, 2), v = h(d);
  {
    var f = (p) => {
      var x = $f(), S = h(x);
      q(() => B(S, r())), X("click", x, function(...R) {
        t.onno?.apply(this, R);
      }), k(p, x);
    };
    Q(v, (p) => {
      r() && p(f);
    });
  }
  var g = m(v, 2);
  let w;
  var _ = h(g);
  an(o, (p) => sn?.(p)), kn(o, (p) => y(s, p), () => n(s)), q(() => {
    ie(o, "aria-label", t.title), B(c, t.title), w = je(g, 1, "menu svelte-boz1c", null, w, { go: !a(), lasting: a() }), B(_, t.yes);
  }), Ft("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), X("click", o, (p) => p.target === n(s) && t.onno()), X("keydown", o, (p) => p.stopPropagation()), X("click", g, function(...p) {
    t.onyes?.apply(this, p);
  }), k(e, o), Rt();
}
Lt(["click", "keydown"]);
const na = 236, th = 300, Sa = 6, js = 8, $o = 12, nh = 42, Vl = 58, Dc = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Fc(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: Nc(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function rh(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Zl(r, s, a, t)), s = [];
  }, l = Fc(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: i, top: a, height: Vl, indices: u }), a += Vl;
    for (const d of c) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (ra([v], t) < na * 0.8) {
        o();
        const w = [[]];
        for (const p of d.items)
          ra([{ unit: d, items: w.at(-1) }], t) <= na && w.push([]), w.at(-1).push(p);
        const _ = ra([{ unit: d, items: w[0] }], t);
        w.forEach((p, x) => {
          const S = x === w.length - 1;
          a = Zl(r, [{ unit: d, items: p, first: !x, last: S }], a, t, _);
        });
        continue;
      }
      const f = ra(s, t), g = ra([...s, v], t);
      s.length && g < na && na / g > f / na && o(), s.push(v), ra(s, t) <= na && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const Ta = (e) => e.unit.items.length > 1;
function jc(e, t) {
  return Ta(e) || Ta(t) ? $o : Sa;
}
function ra(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Sa * (s.items.length - 1) + (Ta(s) ? js * 2 : 0), o && (r -= jc(e[o - 1], s));
    for (const l of s.items) a += Dc(l);
  }), a ? r / a : 1 / 0;
}
function Zl(e, t, r, a, s = 0) {
  const o = ra(t, a), l = s ? Math.min(o, s) : o <= th ? o : na, i = Math.round(l), c = t.some(Ta), { first: u, last: d } = t[0], v = c && u ? nh : 0, f = d ? js : Sa;
  c && e.at(-1)?.panels?.length === 0 && (r += $o - Sa);
  const g = [], w = [];
  let _ = 0;
  t.forEach((x, S) => {
    S && (_ += jc(t[S - 1], x));
    const R = Math.round(_);
    if (Ta(x) && (_ += js), x.items.forEach((T, N) => {
      N && (_ += Sa);
      const P = Math.round(_);
      _ += Dc(T) * l, g.push({ index: T.index, twin: T.twin, x: P, y: v, w: Math.round(_) - P, h: i });
    }), Ta(x)) {
      _ += js;
      const { g: T, size: N } = x.unit, P = s ? a : Math.round(_) - R;
      w.push({ g: T, size: N, x: R, w: P, h: v + i + f, label: u, last: d });
    }
  });
  const p = v + i + (c ? f : 0);
  return e.push({ top: r, height: p, tiles: g, panels: w }), r + p + (c ? d ? $o : 0 : Sa);
}
function ah(e, t, r) {
  const a = e.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((u) => u.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), u = c.findIndex((d) => d.index === t) + (r === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? t;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = a[s].find((c) => c.index === t), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function sh(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function Mo(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Bs = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function Bc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const oh = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Jl(e, t, r, a = Bc(t)) {
  const s = t.filter((l) => Bs[e].has(l, a, r)), o = Fc(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function lh(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function qc(e) {
  try {
    const t = Uint8Array.from(atob(e), (L) => L.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, f = Math.max(3, v ? c ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : c ? 5 : 7);
    let w = c ? 6 : 5, _ = 0;
    const p = (L, $, ee) => {
      const xe = [];
      for (let de = 0; de < $; de++)
        for (let oe = de ? 0 : 1; oe * $ < L * ($ - de); oe++) {
          const ce = t[w + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          xe.push((ce / 7.5 - 1) * ee);
        }
      return xe;
    }, x = p(f, g, i), S = p(3, 3, u * 1.25), R = p(3, 3, d * 1.25), T = f / g, N = Math.max(1, Math.round(T > 1 ? 32 : 32 * T)), P = Math.max(1, Math.round(T > 1 ? 32 / T : 32)), Y = document.createElement("canvas");
    Y.width = N, Y.height = P;
    const j = Y.getContext("2d", { willReadFrequently: !0 }), D = j.createImageData(N, P), C = [], G = [];
    for (let L = 0, $ = 0; L < P; L++)
      for (let ee = 0; ee < N; ee++, $ += 4) {
        let xe = s, de = o, oe = l;
        for (let ne = 0; ne < f; ne++) C[ne] = Math.cos(Math.PI / N * (ee + 0.5) * ne);
        for (let ne = 0; ne < g; ne++) G[ne] = Math.cos(Math.PI / P * (L + 0.5) * ne);
        for (let ne = 0, me = 0; ne < g; ne++)
          for (let le = ne ? 0 : 1; le * g < f * (g - ne); le++, me++)
            xe += x[me] * C[le] * G[ne] * 2;
        for (let ne = 0, me = 0; ne < 3; ne++)
          for (let le = ne ? 0 : 1; le < 3 - ne; le++, me++) {
            const Se = C[le] * G[ne] * 2;
            de += S[me] * Se, oe += R[me] * Se;
          }
        const ce = xe - 2 / 3 * de, pe = (3 * xe - ce + oe) / 2, ke = pe - oe;
        D.data[$] = Math.max(0, Math.min(255, Math.round(255 * pe))), D.data[$ + 1] = Math.max(0, Math.min(255, Math.round(255 * ke))), D.data[$ + 2] = Math.max(0, Math.min(255, Math.round(255 * ce))), D.data[$ + 3] = 255;
      }
    return j.putImageData(D, 0, 0), Y.toDataURL();
  } catch {
    return null;
  }
}
var ih = /* @__PURE__ */ A("<span> </span>"), ch = /* @__PURE__ */ A('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), uh = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function dh(e, t) {
  At(t, !0);
  const r = /* @__PURE__ */ I(() => [
    t.best && "Best",
    Vs(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = uh();
  let s, o;
  var l = h(a), i = h(l), c = m(l, 2);
  _t(c, 20, () => n(r), (g) => g, (g, w) => {
    var _ = ih();
    let p;
    var x = h(_);
    q(
      (S) => {
        p = je(_, 1, "svelte-1q5l86f", null, p, S), B(x, w);
      },
      [
        () => ({ best: w === "Best", hint: w === Vs(t.shot) })
      ]
    ), k(g, _);
  });
  var u = m(c, 2), d = h(u);
  {
    var v = (g) => {
      var w = fn("Discard");
      k(g, w);
    }, f = (g) => {
      var w = ch(), _ = Je(w), p = h(_);
      q(() => B(p, t.shot.old ? "Turned down before" : "Discarded")), k(g, w);
    };
    Q(d, (g) => {
      t.kept ? g(v) : g(f, -1);
    });
  }
  q(
    (g, w) => {
      s = je(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ie(a, "data-shot", t.shot.s), ie(a, "data-at", t.box.index), o = It(a, "", o, g), ie(l, "aria-label", t.shot.files[0]), ie(i, "src", w), ie(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${qc(t.shot.th)})` : null
      }),
      () => Go(t.shot)
    ]
  ), X("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), X("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), X("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), k(e, a), Rt();
}
Lt(["contextmenu", "click"]);
const Hc = "photos.theme", Yc = "dark";
function xl() {
  return document.documentElement.dataset.theme === "light" ? "light" : Yc;
}
function fh() {
  const e = localStorage.getItem(Hc), t = e === "dark" || e === "light" ? e : Yc;
  return document.documentElement.dataset.theme = t, t;
}
function kl(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Hc, e), e;
}
var hh = /* @__PURE__ */ Dn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), vh = /* @__PURE__ */ Dn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), gh = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function el(e, t) {
  At(t, !0);
  let r = /* @__PURE__ */ te(Ct(xl()));
  const a = /* @__PURE__ */ I(() => n(r) === "dark" ? "White background" : "Black background");
  var s = gh(), o = h(s), l = h(o);
  {
    var i = (u) => {
      var d = hh();
      k(u, d);
    }, c = (u) => {
      var d = vh();
      k(u, d);
    };
    Q(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  q(() => {
    ie(s, "title", n(a)), ie(s, "aria-label", n(a));
  }), X("click", s, () => y(r, kl(n(r) === "dark" ? "light" : "dark"), !0)), k(e, s), Rt();
}
Lt(["click"]);
var ph = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), mh = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Uc(e, t) {
  At(t, !0);
  let r = J(t, "children", 3, void 0), a = J(t, "wide", 3, !1), s = J(t, "height", 15, 0);
  var o = mh();
  let l;
  var i = h(o), c = h(i), u = h(c), d = m(c, 2), v = h(d);
  {
    var f = (p) => {
      var x = Zn(), S = Je(x);
      ws(S, r), k(p, x);
    }, g = (p) => {
      var x = ph();
      k(p, x);
    };
    Q(v, (p) => {
      r() ? p(f) : p(g, -1);
    });
  }
  var w = m(d, 2), _ = h(w);
  el(_, {}), an(i, (p) => sn?.(p)), Da(() => Vr(i, "clientHeight", s)), q(() => l = je(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), X("click", u, () => location.assign("/")), k(e, o), Rt();
}
Lt(["click"]);
var _h = /* @__PURE__ */ A('<span class="hint svelte-nogjv9"> </span>'), bh = /* @__PURE__ */ A('<img alt="" decoding="sync" draggable="false"/>'), wh = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), yh = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), xh = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), kh = /* @__PURE__ */ A('<span class="best svelte-nogjv9">Best</span> ', 1), Sh = /* @__PURE__ */ A('<span class="which svelte-nogjv9"><!> alike</span>'), Mh = /* @__PURE__ */ A('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Eh = /* @__PURE__ */ A('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Th(e, t) {
  At(t, !0);
  const r = 15, a = /* @__PURE__ */ I(() => t.members[t.index]), s = /* @__PURE__ */ I(() => n(a).twin ?? t.group.find((K) => K.twin)?.twin), o = /* @__PURE__ */ I(() => {
    const K = t.members.findIndex((Ve) => Ve.g === n(a).g), Oe = t.members.filter((Ve) => Ve.g === n(a).g).length, Qe = Oe > r ? t.index : K + Math.floor((Oe - 1) / 2), it = Math.max(0, Math.min(Qe - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(it, it + r).map((Ve, Ke) => ({ item: Ve, at: it + Ke }));
  }), l = /* @__PURE__ */ I(() => t.members.map((K, Oe) => ({ item: K, at: Oe })).filter(({ item: K, at: Oe }) => Math.abs(Oe - t.index) < 2 || K.g === n(a).g && Math.abs(Oe - t.index) < 12));
  let i = /* @__PURE__ */ te(0), c = /* @__PURE__ */ te(0);
  function u(K) {
    if (!K.w || !K.h) return { w: n(i), h: n(c) };
    const Oe = Math.min(n(i) / K.w, n(c) / K.h);
    return { w: Math.round(K.w * Oe), h: Math.round(K.h * Oe) };
  }
  let d = /* @__PURE__ */ te(null);
  Ot(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ te(null);
  Ot(() => {
    t.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var f = Eh(), g = h(f), w = h(g), _ = h(w), p = m(w, 2), x = h(p), S = m(p, 2);
  {
    var R = (K) => {
      var Oe = _h(), Qe = h(Oe);
      q((it) => B(Qe, it), [() => Vs(n(a))]), k(K, Oe);
    }, T = /* @__PURE__ */ I(() => Vs(n(a)));
    Q(S, (K) => {
      n(T) && K(R);
    });
  }
  var N = m(S, 4), P = h(N), Y = m(N, 2);
  an(Y, (K) => sn?.(K));
  var j = m(g, 2), D = h(j);
  an(D, (K) => sn?.(K));
  var C = m(D, 2);
  let G;
  var L = h(C);
  _t(L, 21, () => n(l), ({ item: K, at: Oe }) => K.s, (K, Oe) => {
    let Qe = () => n(Oe).item, it = () => n(Oe).at;
    const Ve = /* @__PURE__ */ I(() => u(Qe()));
    var Ke = bh();
    let tt, ot;
    q(
      (at, ut) => {
        ie(Ke, "src", at), tt = je(Ke, 1, "svelte-nogjv9", null, tt, { now: it() === t.index }), ot = It(Ke, "", ot, ut);
      },
      [
        () => wf(Qe()),
        () => ({
          width: `${n(Ve).w ?? ""}px`,
          height: `${n(Ve).h ?? ""}px`,
          "background-image": `url(${Go(Qe()) ?? ""})`
        })
      ]
    ), k(K, Ke);
  });
  var $ = m(L, 2);
  {
    var ee = (K) => {
      var Oe = wh();
      k(K, Oe);
    };
    Q($, (K) => {
      n(s) && K(ee);
    });
  }
  var xe = m(C, 2);
  {
    var de = (K) => {
      const Oe = /* @__PURE__ */ I(() => u(n(s)));
      var Qe = yh(), it = h(Qe), Ve = h(it);
      let Ke;
      var tt = m(it, 2), ot = h(tt);
      q(
        (at) => {
          ie(Ve, "src", `/d/${n(s).s ?? ""}.webp`), Ke = It(Ve, "", Ke, {
            width: `${n(Oe).w ?? ""}px`,
            height: `${n(Oe).h ?? ""}px`
          }), B(ot, `Already in your library${at ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Xo(n(s).t.slice(0, 10))}` : ""
        ]
      ), k(K, Qe);
    };
    Q(xe, (K) => {
      n(s) && K(de);
    });
  }
  var oe = m(xe, 2);
  an(oe, (K) => sn?.(K));
  var ce = m(j, 2), pe = h(ce);
  _t(pe, 21, () => n(o), ({ item: K, at: Oe }) => K.s, (K, Oe) => {
    let Qe = () => n(Oe).item, it = () => n(Oe).at;
    var Ve = xh();
    let Ke;
    var tt = h(Ve);
    q(
      (ot) => {
        Ke = je(Ve, 1, "small svelte-nogjv9", null, Ke, {
          now: it() === t.index,
          out: !t.kept[Qe().s],
          linked: it() > 0 && t.members[it() - 1].g === Qe().g
        }), ie(Ve, "aria-label", Qe().files[0]), ie(tt, "src", ot);
      },
      [() => Go(Qe())]
    ), X("click", Ve, () => t.ongo(it() - t.index)), k(K, Ve);
  }), kn(pe, (K) => y(v, K), () => n(v));
  var ke = m(pe, 2), ne = h(ke);
  {
    var me = (K) => {
      var Oe = Sh(), Qe = h(Oe);
      {
        var it = (Ke) => {
          var tt = kh(), ot = m(Je(tt));
          q(() => B(ot, ` of ${t.group.length ?? ""}`)), k(Ke, tt);
        }, Ve = (Ke) => {
          var tt = fn();
          q((ot) => B(tt, `${ot ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), k(Ke, tt);
        };
        Q(Qe, (Ke) => {
          t.best ? Ke(it) : Ke(Ve, -1);
        });
      }
      k(K, Oe);
    };
    Q(ne, (K) => {
      t.group.length > 1 && K(me);
    });
  }
  var le = m(ne, 2);
  let Se;
  var Ee = h(le), Me = m(le, 2), ye = h(Me), Ie = m(ye), Le = h(Ie), we = m(Me, 2);
  {
    var ze = (K) => {
      var Oe = Mh();
      X("click", Oe, function(...Qe) {
        t.onbest?.apply(this, Qe);
      }), k(K, Oe);
    };
    Q(we, (K) => {
      t.group.length > 1 && K(ze);
    });
  }
  an(ke, (K) => sn?.(K)), kn(f, (K) => y(d, K), () => n(d)), q(
    (K, Oe, Qe, it) => {
      ie(f, "aria-label", n(a).files[0]), B(_, K), B(x, `${Oe ?? ""}${Qe ?? ""} · ${it ?? ""}`), B(P, `${t.index + 1} of ${t.members.length ?? ""}`), D.disabled = t.index === 0, G = je(C, 1, "svelte-nogjv9", null, G, { out: !t.kept[n(a).s] }), oe.disabled = t.index === t.members.length - 1, Se = je(le, 1, "state svelte-nogjv9", null, Se, { gone: !t.kept[n(a).s] }), B(Ee, t.kept[n(a).s] ? "Keeping" : "Discarded"), B(ye, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), B(Le, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Xo(Nc(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Hn(n(a).bytes)
    ]
  ), Ft("cancel", f, (K) => {
    K.preventDefault(), t.onclose();
  }), Ft("wheel", f, (K) => K.preventDefault()), X("click", Y, function(...K) {
    t.onclose?.apply(this, K);
  }), X("click", D, () => t.ongo(-1)), Vr(L, "clientWidth", (K) => y(i, K)), Vr(L, "clientHeight", (K) => y(c, K)), X("click", oe, () => t.ongo(1)), X("click", Me, function(...K) {
    t.onflip?.apply(this, K);
  }), k(e, f), Rt();
}
Lt(["click"]);
var Ah = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Rh = /* @__PURE__ */ A('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), zh = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Ph = /* @__PURE__ */ A("<div><!></div>"), Ch = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Oh = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), Lh = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Nh = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), Ih = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Dh = /* @__PURE__ */ A('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Ql = /* @__PURE__ */ A("<li> </li>"), Fh = /* @__PURE__ */ A('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), jh = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Bh = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), qh = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Hh = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Yh = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Uh(e, t) {
  At(t, !0);
  let r = J(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ te([]), o = /* @__PURE__ */ te(Ct({})), l = /* @__PURE__ */ te(!1), i = /* @__PURE__ */ te(""), c = /* @__PURE__ */ te("all"), u = /* @__PURE__ */ te([]), d = /* @__PURE__ */ te(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ te(
    !1
    // drawn round it once a key has been used
  ), f = !1, g = /* @__PURE__ */ te(!1), w = /* @__PURE__ */ te(
    ""
    // "add", "cancel" or "keys"
  ), _ = /* @__PURE__ */ te([]), p = /* @__PURE__ */ te(
    null
    // `{x, y, shot}` under a right click
  ), x = /* @__PURE__ */ te(0), S = /* @__PURE__ */ te(0), R = /* @__PURE__ */ te(800), T = /* @__PURE__ */ te(56);
  const N = /* @__PURE__ */ I(() => Bc(n(s))), P = /* @__PURE__ */ I(() => new Set([...n(N).values()].filter((U) => U.length > 1).map((U) => Mo(U).s))), Y = /* @__PURE__ */ I(() => rh(n(u), n(x))), j = /* @__PURE__ */ I(() => n(Y).rows.filter((U) => U.top + U.height > n(S) - a && U.top < n(S) + n(R) + a)), D = /* @__PURE__ */ I(() => {
    const U = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const V of n(s))
      n(o)[V.s] ? (U.keeping += 1, U.bytes += V.bytes, V.k === "video" && (U.videos += 1)) : V.old || (U.discarding += 1);
    return U;
  }), C = /* @__PURE__ */ I(() => Zo(n(D).keeping - n(D).videos, n(D).videos)), G = /* @__PURE__ */ I(() => Object.keys(Bs).map((U) => [
    U,
    n(s).reduce((V, ge) => V + (Bs[U].has(ge, n(N), n(o)) ? 1 : 0), 0)
  ]));
  async function L() {
    try {
      y(s, oh((await Wn.shots()).shots)), y(o, Object.fromEntries(n(s).map((U) => [U.s, U.keep])), !0), n(l) ? y(u, Jl(n(c), n(s), n(o))) : await de(ee.view ?? n(c)), y(l, !0);
    } catch (U) {
      y(i, U.message, !0);
    }
  }
  const $ = "photos.import.places";
  let ee = {};
  const xe = () => {
    n(l) && (ee = {
      ...ee,
      of: t.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem($, JSON.stringify(ee)));
  };
  bn(() => {
    const U = JSON.parse(sessionStorage.getItem($) ?? "{}");
    U.of === t.batch.created_at && (ee = U), L();
  });
  async function de(U) {
    xe();
    const V = U === n(c) && n(l) ? 0 : ee[U] ?? 0;
    y(c, U, !0), y(u, Jl(U, n(s), n(o), n(N))), y(d, 0), y(v, f = !1, !0), await Xr(), scrollTo(0, V);
  }
  let oe = Promise.resolve();
  function ce(U) {
    for (const [V, ge] of U) n(o)[V] = ge;
    oe = oe.then(async () => {
      try {
        for (const V of [!0, !1]) {
          const ge = U.filter((Ne) => Ne[1] === V).map((Ne) => Ne[0]);
          ge.length && await Wn.choose(V ? "keep" : "discard", ge);
        }
        y(i, "");
      } catch (V) {
        await L(), y(i, `That was not saved. ${V.message}`);
      }
    });
  }
  function pe(U) {
    const V = U.filter(([ge, Ne]) => n(o)[ge.s] !== Ne).map(([ge, Ne]) => [ge.s, Ne]);
    return V.length ? (y(_, [
      ...n(_),
      V.map(([ge, Ne]) => [ge, !Ne])
    ]), ce(V), !0) : !1;
  }
  function ke() {
    const U = n(_).at(-1);
    if (!U) return;
    y(_, n(_).slice(0, -1)), ce(U);
    const V = n(u).findIndex((ge) => ge.s === U[0][0]);
    V >= 0 && Ee(V);
  }
  const ne = (U, V) => pe(n(N).get(U).map((ge) => [ge, V]));
  function me(U) {
    const V = Mo(n(N).get(U));
    pe(n(N).get(U).map((ge) => [ge, ge === V])), n(g) && n(u).includes(V) && Ee(n(u).indexOf(V));
  }
  function le(U) {
    y(d, U, !0), f = y(g, !0);
  }
  function Se(U) {
    const V = [
      { label: "Open", run: () => le(n(u).indexOf(U)) },
      {
        label: n(o)[U.s] ? "Discard" : "Keep",
        run: () => pe([[U, !n(o)[U.s]]])
      }
    ];
    return n(N).get(U.g).length < 2 ? V : [
      ...V,
      {
        label: "Keep only the best alike",
        run: () => me(U.g)
      },
      { label: "Keep all alike", run: () => ne(U.g, !0) },
      { label: "Discard all alike", run: () => ne(U.g, !1) }
    ];
  }
  async function Ee(U) {
    y(d, Math.min(Math.max(U, 0), n(u).length - 1), !0), y(v, f = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Xr();
    const V = Me(n(d));
    if (!V) return;
    const ge = n(T) + 30;
    V.top < scrollY ? scrollTo({ top: V.top - 12 }) : V.top + V.height + ge > scrollY + innerHeight - 90 && scrollTo({ top: V.top + V.height + ge - innerHeight + 90 });
  }
  const Me = (U) => n(Y).rows.find((V) => V.tiles?.some((ge) => ge.index === U));
  function ye() {
    const U = Me(n(d)), V = U && U.top + n(T) + 30 - scrollY;
    return f && U && V + U.height > n(T) && V < innerHeight;
  }
  function Ie(U) {
    if (!U.movementX && !U.movementY) return;
    const V = U.target.closest("[data-shot]");
    V && (y(d, Number(V.dataset.at), !0), f = !0, y(v, !1));
  }
  function Le(U) {
    if (n(w) || n(p) || !n(u).length || U.altKey || U.metaKey) return;
    const V = U.key.length === 1 ? U.key.toLowerCase() : U.key, ge = n(u)[n(d)];
    if (U.ctrlKey) {
      if (V !== "z") return;
      ke();
    } else if (V === "Escape") y(g, !1);
    else if (V === "?") y(w, "keys");
    else if (V === "u") ke();
    else {
      if ((V === "Enter" || V === " ") && U.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (we.has(V)) {
        if (!n(g) && !ye()) Ee(K());
        else if (n(g) && (V === "ArrowUp" || V === "ArrowDown"))
          Ee(sh(n(u), n(d), V === "ArrowDown" ? 1 : -1));
        else if (V.startsWith("Arrow")) Ee(ah(n(Y).rows, n(d), V));
        else if (V === "Enter" || V === " ")
          y(g, !n(g)), y(v, !0);
        else if (V === "a") ne(ge.g, !0);
        else if (V === "b") me(ge.g);
        else if (V === "k") pe([[ge, !0]]);
        else if ((V === "x" || V === "Delete") && U.shiftKey) ne(ge.g, !1);
        else if (V === "x" || V === "Delete") {
          const Ne = n(o)[ge.s];
          pe([[ge, !Ne]]), Ne && n(g) && Ee(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !U.ctrlKey && V.length === 1 && y(v, f, !0), U.preventDefault();
  }
  const we = /* @__PURE__ */ new Set([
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
  function ze(U) {
    const V = U.filter((ge) => n(u)[ge].k === "video").length;
    return Zo(U.length - V, V);
  }
  function K() {
    return n(Y).rows.find((V) => V.tiles?.some((ge) => ge.index !== void 0) && V.top >= scrollY)?.tiles.find((V) => V.index !== void 0).index ?? 0;
  }
  function Oe(U) {
    const V = n(N).get(U.g), ge = V.filter((rt) => n(o)[rt.s]), Ne = U.size < V.length ? `${U.size} of ${V.length} alike` : `${V.length} alike`;
    return {
      several: V.length > 1,
      says: V.length > 1 ? Ne : "Like one you have",
      twin: V.length > 1 && V.some((rt) => rt.twin) ? "and like one you have" : "",
      keeping: ge.length < V.length ? `keeping ${ge.length ? yt(ge.length) : "none"}` : "",
      best: ge.length === 1 && ge[0] === Mo(V),
      all: ge.length === V.length,
      none: !ge.length
    };
  }
  var Qe = Yh();
  Ft("keydown", dn, Le), Ft("pagehide", dn, xe);
  var it = Je(Qe);
  Uc(it, {
    wide: !0,
    get height() {
      return n(T);
    },
    set height(U) {
      y(T, U, !0);
    },
    children: (U, V) => {
      var ge = Zn(), Ne = Je(ge);
      _t(Ne, 17, () => n(G), ([rt, st]) => rt, (rt, st) => {
        var Ge = /* @__PURE__ */ I(() => ca(n(st), 2));
        let O = () => n(Ge)[0], he = () => n(Ge)[1];
        var Te = Zn(), Z = Je(Te);
        {
          var re = (ve) => {
            var H = Ah();
            let fe;
            var De = h(H), Xe = m(De), Ye = h(Xe);
            q(
              (Ae) => {
                fe = je(H, 1, "menu", null, fe, { on: n(c) === O() }), ie(H, "aria-pressed", n(c) === O()), B(De, `${Bs[O()].label ?? ""} `), B(Ye, Ae);
              },
              [() => yt(he())]
            ), X("click", H, () => de(O())), k(ve, H);
          };
          Q(Z, (ve) => {
            (he() || O() === "all" || O() === n(c)) && ve(re);
          });
        }
        k(rt, Te);
      }), k(U, ge);
    },
    $$slots: { default: !0 }
  });
  var Ve = m(it, 2);
  let Ke;
  var tt = h(Ve);
  let ot;
  _t(tt, 21, () => n(j), (U) => U.top, (U, V) => {
    var ge = Zn(), Ne = Je(ge);
    {
      var rt = (Ge) => {
        var O = Oh();
        let he;
        var Te = h(O);
        _t(Te, 17, () => n(V).panels, (re) => re.x, (re, ve) => {
          var H = Ph();
          let fe, De;
          var Xe = h(H);
          {
            var Ye = (Ae) => {
              const Be = /* @__PURE__ */ I(() => Oe(n(ve)));
              var qe = zh(), Fe = Je(qe), lt = h(Fe), dt = h(lt), ct = m(lt, 2);
              {
                var gt = (Nt) => {
                  var Vt = fn();
                  q((ae) => B(Vt, ae), [
                    () => [n(Be).twin, n(Be).keeping].filter(Boolean).join(", ")
                  ]), k(Nt, Vt);
                };
                Q(ct, (Nt) => {
                  n(ve).w > 480 && Nt(gt);
                });
              }
              var Bt = m(Fe, 2);
              {
                var Jt = (Nt) => {
                  var Vt = Rh(), ae = Je(Vt), Ce = m(ae, 2), Ue = m(Ce, 2);
                  q(() => {
                    ae.disabled = n(Be).best, Ce.disabled = n(Be).all, Ue.disabled = n(Be).none;
                  }), X("click", ae, () => me(n(ve).g)), X("click", Ce, () => ne(n(ve).g, !0)), X("click", Ue, () => ne(n(ve).g, !1)), k(Nt, Vt);
                };
                Q(Bt, (Nt) => {
                  n(Be).several && Nt(Jt);
                });
              }
              q(() => B(dt, n(Be).says)), k(Ae, qe);
            };
            Q(Xe, (Ae) => {
              n(ve).label && Ae(Ye);
            });
          }
          q(() => {
            fe = je(H, 1, "panel svelte-1bn1j5r", null, fe, { first: n(ve).label, last: n(ve).last }), De = It(H, "", De, {
              left: `${n(ve).x ?? ""}px`,
              width: `${n(ve).w ?? ""}px`,
              height: `${n(ve).h ?? ""}px`
            });
          }), k(re, H);
        });
        var Z = m(Te, 2);
        _t(Z, 17, () => n(V).tiles, (re) => re.twin ? `twin ${re.x}` : n(u)[re.index].s, (re, ve) => {
          var H = Zn(), fe = Je(H);
          {
            var De = (Ye) => {
              var Ae = Ch();
              let Be;
              var qe = h(Ae);
              q(() => {
                Be = It(Ae, "", Be, {
                  left: `${n(ve).x ?? ""}px`,
                  top: `${n(ve).y ?? ""}px`,
                  width: `${n(ve).w ?? ""}px`,
                  height: `${n(ve).h ?? ""}px`
                }), ie(qe, "src", `/t/${n(ve).twin.s ?? ""}.webp`);
              }), k(Ye, Ae);
            }, Xe = (Ye) => {
              const Ae = /* @__PURE__ */ I(() => n(u)[n(ve).index]);
              {
                let Be = /* @__PURE__ */ I(() => n(P).has(n(Ae).s)), qe = /* @__PURE__ */ I(() => n(v) && n(d) === n(ve).index);
                dh(Ye, {
                  get shot() {
                    return n(Ae);
                  },
                  get box() {
                    return n(ve);
                  },
                  get kept() {
                    return n(o)[n(Ae).s];
                  },
                  get best() {
                    return n(Be);
                  },
                  get focused() {
                    return n(qe);
                  },
                  onopen: () => le(n(ve).index),
                  onflip: () => pe([[n(Ae), !n(o)[n(Ae).s]]]),
                  onmenu: (Fe) => {
                    Fe.preventDefault(), y(d, n(ve).index, !0), y(p, { x: Fe.clientX, y: Fe.clientY, shot: n(Ae) });
                  }
                });
              }
            };
            Q(fe, (Ye) => {
              n(ve).twin ? Ye(De) : Ye(Xe, -1);
            });
          }
          k(re, H);
        }), q(() => he = It(O, "", he, {
          top: `${n(V).top ?? ""}px`,
          height: `${n(V).height ?? ""}px`
        })), k(Ge, O);
      }, st = (Ge) => {
        var O = Lh();
        let he;
        var Te = h(O), Z = m(Te), re = h(Z);
        q(
          (ve, H) => {
            he = It(O, "", he, { top: `${n(V).top ?? ""}px` }), B(Te, `${ve ?? ""} `), B(re, H);
          },
          [
            () => Xo(n(V).day),
            () => ze(n(V).indices)
          ]
        ), k(Ge, O);
      };
      Q(Ne, (Ge) => {
        n(V).tiles ? Ge(rt) : Ge(st, -1);
      });
    }
    k(U, ge);
  });
  var at = m(tt, 2);
  {
    var ut = (U) => {
      var V = Nh(), ge = h(V);
      q(() => B(ge, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(U, V);
    };
    Q(at, (U) => {
      n(l) && !n(u).length && U(ut);
    });
  }
  var wt = m(Ve, 2);
  {
    var Pe = (U) => {
      var V = Dh(), ge = h(V);
      {
        var Ne = (Ye) => {
          var Ae = Ih(), Be = h(Ae);
          q(() => B(Be, n(i) || r())), k(Ye, Ae);
        };
        Q(ge, (Ye) => {
          (n(i) || r()) && Ye(Ne);
        });
      }
      var rt = m(ge, 2), st = h(rt);
      let Ge;
      var O = m(h(st)), he = h(O), Te = m(O, 4);
      let Z;
      var re = h(Te), ve = m(st, 2), H = m(ve, 2), fe = m(H, 2), De = m(fe, 2), Xe = h(De);
      an(rt, (Ye) => sn?.(Ye)), q(
        (Ye, Ae, Be) => {
          Ge = It(st, "", Ge, Ye), B(he, Ae), Z = je(Te, 1, "svelte-1bn1j5r", null, Z, { some: n(D).discarding }), B(re, Be), fe.disabled = !n(_).length, De.disabled = !n(l), B(Xe, n(C) ? `Add ${n(C)}` : "Finish");
        },
        [
          () => ({ "--digits": `${yt(n(s).length).length ?? ""}ch` }),
          () => yt(n(D).keeping),
          () => yt(n(D).discarding)
        ]
      ), X("click", ve, () => y(w, "cancel")), X("click", H, () => y(w, "keys")), X("click", fe, ke), X("click", De, () => y(w, "add")), k(U, V);
    };
    Q(wt, (U) => {
      (n(l) || n(i)) && U(Pe);
    });
  }
  var He = m(wt, 2);
  {
    var et = (U) => {
      {
        let V = /* @__PURE__ */ I(() => Se(n(p).shot));
        Ic(U, {
          get x() {
            return n(p).x;
          },
          get y() {
            return n(p).y;
          },
          get items() {
            return n(V);
          },
          onclose: () => y(p, null)
        });
      }
    };
    Q(He, (U) => {
      n(p) && U(et);
    });
  }
  var ht = m(He, 2);
  {
    var $e = (U) => {
      const V = /* @__PURE__ */ I(() => n(N).get(n(u)[n(d)].g));
      {
        let ge = /* @__PURE__ */ I(() => n(P).has(n(u)[n(d)].s));
        Th(U, {
          get members() {
            return n(u);
          },
          get index() {
            return n(d);
          },
          get kept() {
            return n(o);
          },
          get best() {
            return n(ge);
          },
          get group() {
            return n(V);
          },
          ongo: (Ne) => Ee(n(d) + Ne),
          onflip: () => pe([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => me(n(u)[n(d)].g),
          onclose: () => y(g, !1)
        });
      }
    };
    Q(ht, (U) => {
      n(g) && n(u)[n(d)] && U($e);
    });
  }
  var We = m(ht, 2);
  {
    var bt = (U) => {
      {
        let V = /* @__PURE__ */ I(() => n(C) ? `Add ${n(C)}?` : "Finish without adding any?"), ge = /* @__PURE__ */ I(() => n(C) ? `Add ${n(C)}` : "Finish");
        So(U, {
          get title() {
            return n(V);
          },
          get yes() {
            return n(ge);
          },
          onno: () => y(w, ""),
          onyes: async () => {
            y(w, ""), await oe, t.onadd();
          },
          children: (Ne, rt) => {
            var st = Fh(), Ge = h(st);
            {
              var O = (H) => {
                var fe = Ql(), De = h(fe);
                q((Xe) => B(De, `${Xe ?? ""} will be copied into the library.`), [() => Hn(n(D).bytes)]), k(H, fe);
              };
              Q(Ge, (H) => {
                n(C) && H(O);
              });
            }
            var he = m(Ge, 2);
            {
              var Te = (H) => {
                var fe = Ql(), De = h(fe);
                q((Xe) => B(De, `The ${Xe ?? ""} discarded will be remembered as turned down.`), [() => yt(n(D).discarding)]), k(H, fe);
              };
              Q(he, (H) => {
                n(D).discarding && H(Te);
              });
            }
            var Z = m(he, 2), re = m(h(Z)), ve = h(re);
            q(
              (H) => {
                ie(re, "title", t.batch.source), B(ve, H);
              },
              [() => fo(t.batch.source)]
            ), k(Ne, st);
          },
          $$slots: { default: !0 }
        });
      }
    }, St = (U) => {
      So(U, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => y(w, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (V, ge) => {
          var Ne = jh();
          k(V, Ne);
        },
        $$slots: { default: !0 }
      });
    }, jt = (U) => {
      So(U, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => y(w, ""),
        onyes: () => y(w, ""),
        children: (V, ge) => {
          var Ne = Hh(), rt = Je(Ne);
          _t(
            rt,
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
            ([st, Ge]) => st,
            (st, Ge) => {
              var O = /* @__PURE__ */ I(() => ca(Ge, 2));
              let he = () => n(O)[0], Te = () => n(O)[1];
              var Z = qh(), re = Je(Z);
              _t(re, 20, () => he().split(" "), (fe) => fe, (fe, De) => {
                var Xe = Bh(), Ye = h(Xe);
                q(() => B(Ye, De)), k(fe, Xe);
              });
              var ve = m(re, 2), H = h(ve);
              q(() => B(H, Te())), k(st, Z);
            }
          ), k(V, Ne);
        },
        $$slots: { default: !0 }
      });
    };
    Q(We, (U) => {
      n(w) === "add" ? U(bt) : n(w) === "cancel" ? U(St, 1) : n(w) === "keys" && U(jt, 2);
    });
  }
  q(() => {
    Ke = It(Ve, "", Ke, { "padding-top": `${n(T) + 30}px` }), ot = It(tt, "", ot, { height: `${n(Y).height ?? ""}px` });
  }), sf("y", () => n(S), (U) => y(S, U, !0)), Pc("innerHeight", (U) => y(R, U, !0)), X("pointermove", tt, Ie), Vr(tt, "clientWidth", (U) => y(x, U)), k(e, Qe), Rt();
}
Lt(["click", "pointermove"]);
var Kh = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Wh = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv"> </div>'), Gh = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), Xh = /* @__PURE__ */ A(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Vh(e, t) {
  At(t, !0);
  let r = J(t, "error", 3, ""), a = /* @__PURE__ */ te(""), s = /* @__PURE__ */ te(
    null
    // until the first answer
  ), o = /* @__PURE__ */ te(!1), l = /* @__PURE__ */ te(""), i = /* @__PURE__ */ te(""), c = /* @__PURE__ */ te(void 0);
  async function u() {
    y(s, (await Wn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  bn(() => {
    u();
    const f = setInterval(u, 4e3);
    return () => clearInterval(f);
  });
  async function d() {
    y(o, !0), y(i, "");
    try {
      const f = (await Wn.pick()).path;
      f && (y(a, f, !0), await Xr(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (f) {
      y(i, f.message, !0);
    } finally {
      y(o, !1);
    }
  }
  async function v(f) {
    y(l, f, !0), y(i, ""), await t.onscan(f), y(l, "");
  }
  wl(e, {
    title: "Where are the new photos?",
    children: (f, g) => {
      var w = Xh(), _ = m(Je(w), 2);
      _t(
        _,
        17,
        () => n(s) ?? [],
        (C) => C.path,
        (C, G) => {
          var L = Kh(), $ = m(h(L), 2), ee = h($), xe = h(ee), de = m(ee, 2), oe = h(de), ce = m($, 2), pe = h(ce);
          q(
            (ke, ne) => {
              L.disabled = !!n(l), ie(L, "title", n(G).path), B(xe, n(G).label || "Card"), B(oe, `${ke ?? ""} · ${ne ?? ""} on it`), B(pe, n(l) === n(G).path ? "Starting…" : "Find new photos");
            },
            [
              () => fo(n(G).path, 40),
              () => Hn(n(G).used)
            ]
          ), X("click", L, () => v(n(G).path)), k(C, L);
        },
        (C) => {
          var G = Wh(), L = h(G);
          q(() => B(L, n(s) ? "Put a card in and it will show up here." : "")), k(C, G);
        }
      );
      var p = m(_, 2), x = m(h(p), 2), S = h(x);
      $i(S);
      var R = m(S, 2), T = h(R), N = m(R, 2);
      let P;
      var Y = h(N);
      kn(N, (C) => y(c, C), () => n(c));
      var j = m(p, 2);
      {
        var D = (C) => {
          var G = Gh(), L = h(G);
          q(() => B(L, n(i) || r())), k(C, G);
        };
        Q(j, (C) => {
          (n(i) || r()) && C(D);
        });
      }
      q(
        (C, G) => {
          ie(S, "title", n(a)), R.disabled = n(o), B(T, n(o) ? "Choosing…" : "Choose…"), P = je(N, 1, "menu", null, P, C), N.disabled = G, B(Y, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Ft("submit", p, (C) => {
        C.preventDefault(), v(n(a));
      }), zc(S, () => n(a), (C) => y(a, C)), X("click", R, d), k(f, w);
    },
    $$slots: { default: !0 }
  }), Rt();
}
Lt(["click"]);
var Zh = /* @__PURE__ */ A('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Jh = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Qh = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), $h = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), ev = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), tv = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), nv = /* @__PURE__ */ A('<button class="menu">Cancel import</button>'), rv = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), av = /* @__PURE__ */ A('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), sv = /* @__PURE__ */ A('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function ov(e, t) {
  At(t, !0);
  const r = {
    finding: "Finding the photos",
    reading: "Checking them against your library",
    dates: "Reading when they were taken",
    previews: "Making previews",
    comparing: "Finding look-alikes",
    copying: "Copying into the library",
    arranging: "Arranging them in the grid",
    checking: "Checking everything arrived"
  }, a = [
    ["new", "new"],
    ["library", "already in the library"],
    ["turned_down", "turned down before"],
    ["repeat", "repeats of another"],
    ["unreadable", "could not be opened"]
  ], s = /* @__PURE__ */ I(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ I(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ I(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ I(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ I(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (w) => n(c) ? Hn(w) : yt(w), d = /* @__PURE__ */ I(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ I(() => n(d) > 0.05 ? xf(n(l).left) : ""), f = /* @__PURE__ */ I(() => a.filter(([w]) => w === "new" || t.batch?.counts[w])), g = /* @__PURE__ */ I(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let w = /* @__PURE__ */ I(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    wl(e, {
      get title() {
        return n(w);
      },
      children: (_, p) => {
        var x = sv(), S = Je(x), R = h(S), T = m(S, 2);
        {
          var N = (P) => {
            var Y = av(), j = Je(Y);
            Ko(j, () => n(i), (ke) => {
              var ne = Zh();
              let me;
              var le = h(ne);
              let Se;
              q(
                (Ee) => {
                  me = je(ne, 1, "track svelte-1p70u5a", null, me, { unknown: t.running && !n(d) }), ie(ne, "aria-label", r[n(o)[n(i)]]), ie(ne, "aria-valuenow", Ee), Se = It(le, "", Se, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), k(ke, ne);
            });
            var D = m(j, 2), C = h(D), G = h(C), L = m(C, 2), $ = h(L), ee = m(D, 2);
            _t(ee, 22, () => n(o), (ke) => ke, (ke, ne, me) => {
              var le = Qh();
              let Se;
              var Ee = h(le), Me = h(Ee);
              {
                var ye = (Le) => {
                  var we = Jh();
                  k(Le, we);
                };
                Q(Me, (Le) => {
                  n(me) < n(i) && Le(ye);
                });
              }
              var Ie = m(Ee);
              q(() => {
                ie(le, "aria-current", n(me) === n(i) ? "step" : void 0), Se = je(le, 1, "svelte-1p70u5a", null, Se, {
                  done: n(me) < n(i),
                  now: n(me) === n(i),
                  still: !t.running
                }), B(Ie, ` ${r[ne] ?? ""}`);
              }), k(ke, le);
            });
            var xe = m(ee, 2);
            {
              var de = (ke) => {
                var ne = ev(), me = h(ne), le = h(me), Se = h(le), Ee = m(le), Me = h(Ee), ye = m(me, 2);
                _t(ye, 17, () => n(f), ([Ie, Le]) => Ie, (Ie, Le) => {
                  var we = /* @__PURE__ */ I(() => ca(n(Le), 2));
                  let ze = () => n(we)[0], K = () => n(we)[1];
                  var Oe = $h(), Qe = h(Oe), it = h(Qe), Ve = m(Qe), Ke = h(Ve);
                  q(
                    (tt) => {
                      je(Oe, 1, co(ze()), "svelte-1p70u5a"), B(it, tt), B(Ke, K());
                    },
                    [
                      () => t.batch?.files ? yt(t.batch.counts[ze()] ?? 0) : "–"
                    ]
                  ), k(Ie, Oe);
                }), q(
                  (Ie, Le) => {
                    B(Se, Ie), B(Me, `found${Le ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? yt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Hn(t.batch.bytes)}` : ""
                  ]
                ), k(ke, ne);
              };
              Q(xe, (ke) => {
                n(s) || ke(de);
              });
            }
            var oe = m(xe, 2);
            {
              var ce = (ke) => {
                var ne = tv(), me = m(h(ne), 2);
                X("click", me, function(...le) {
                  t.onstop?.apply(this, le);
                }), k(ke, ne);
              }, pe = (ke) => {
                var ne = rv(), me = h(ne);
                let le;
                var Se = h(me), Ee = m(me, 2);
                {
                  var Me = (Ie) => {
                    var Le = nv();
                    X("click", Le, function(...we) {
                      t.oncancel?.apply(this, we);
                    }), k(Ie, Le);
                  };
                  Q(Ee, (Ie) => {
                    n(s) || Ie(Me);
                  });
                }
                var ye = m(Ee, 2);
                q(
                  (Ie) => {
                    le = je(me, 1, "svelte-1p70u5a", null, le, Ie), B(Se, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), X("click", ye, function(...Ie) {
                  t.oncontinue?.apply(this, Ie);
                }), k(ke, ne);
              };
              Q(oe, (ke) => {
                t.running ? ke(ce) : ke(pe, -1);
              });
            }
            q(
              (ke) => {
                B(G, `${ke ?? ""} `), B($, t.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), k(P, Y);
          };
          Q(T, (P) => {
            t.running !== "drop" && P(N);
          });
        }
        q(
          (P) => {
            ie(S, "title", t.batch?.source), B(R, `${P ?? ""} `);
          },
          [
            () => t.batch ? fo(t.batch.source, 72) : ""
          ]
        ), k(_, x);
      },
      $$slots: { default: !0 }
    });
  }
  Rt();
}
Lt(["click"]);
var lv = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), iv = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), cv = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function uv(e, t) {
  At(t, !0);
  let r = /* @__PURE__ */ te(null), a = /* @__PURE__ */ te("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ te(Ct(localStorage.getItem(s)));
  const l = /* @__PURE__ */ I(() => n(r)?.batch ?? null), i = /* @__PURE__ */ I(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      y(r, await Wn.status(), !0), y(a, "");
    } catch (_) {
      y(a, _.message, !0);
    }
  }
  async function u(_) {
    try {
      await _(), await c();
    } catch (p) {
      await c(), y(a, p.message, !0);
    }
  }
  Ot(() => {
    const _ = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], p = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = _ ? `${_}…` : p ?? "Add photos";
  }), bn(() => {
    let _ = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), _ = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(_);
  });
  function d() {
    y(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = Zn(), f = Je(v);
  {
    var g = (_) => {
      {
        let p = /* @__PURE__ */ I(() => n(r).error || n(a));
        Uh(_, {
          get batch() {
            return n(l);
          },
          onadd: () => u(Wn.add),
          oncancel: () => u(Wn.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, w = (_) => {
      var p = cv(), x = Je(p);
      Uc(x, {});
      var S = m(x, 2), R = h(S);
      {
        var T = (D) => {
          var C = lv(), G = h(C);
          q(() => B(G, n(a) || "Loading…")), k(D, C);
        }, N = (D) => {
          var C = iv();
          k(D, C);
        }, P = (D) => {
          {
            let C = /* @__PURE__ */ I(() => n(a) || n(r).error);
            Vh(D, {
              onscan: (G) => u(() => Wn.scan(G)),
              get error() {
                return n(C);
              }
            });
          }
        }, Y = (D) => {
          Vf(D, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, j = (D) => {
          {
            let C = /* @__PURE__ */ I(() => n(i) === "start" ? null : n(l)), G = /* @__PURE__ */ I(() => n(a) || n(r).error);
            ov(D, {
              get batch() {
                return n(C);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(G);
              },
              onstop: () => u(Wn.stop),
              oncontinue: () => u(() => n(i) === "adding" ? Wn.add() : Wn.scan()),
              oncancel: () => u(Wn.drop)
            });
          }
        };
        Q(R, (D) => {
          n(r) === null ? D(T) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? D(P, 2) : n(i) === "done" && !n(r).running ? D(Y, 3) : D(j, -1) : D(N, 1);
        });
      }
      k(_, p);
    };
    Q(f, (_) => {
      n(i) === "review" && !n(r).running ? _(g) : _(w, -1);
    });
  }
  k(e, v), Rt();
}
class dv {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, r) {
    this.#e = t, this.#n = ec(r);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const fv = /\(.+\)/, hv = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class vv extends dv {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, r) {
    let a = fv.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => hv.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(a);
    super(
      () => s.matches,
      (o) => Od(s, "change", o)
    );
  }
}
const La = "G:\\photos", $l = [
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
    toRule: (e) => ({ column: "dir_segment", op: "=", value: e.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (e) => e.key === "" ? "(no extension)" : e.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (e) => ({ column: "ext", op: "=", value: e.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (e) => e.key === "unknown" ? "unknown" : e.key.startsWith(">") ? `over ${e.key.slice(1)} px` : `${e.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (e) => e.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : e.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(e.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (e) => ({ column: "dims", op: "=", value: e.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (e) => e.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
    toRule: (e) => ({
      column: "camera",
      op: "=",
      value: e.key === "exif camera" ? 1 : 0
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
    toRule: (e, t) => ({
      column: "dir_under",
      op: "=",
      value: t ? `${La}\\${t}\\${e.key}` : `${La}\\${e.key}`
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
    toRule: (e) => ({ column: "dir_under", op: "=", value: e.key })
  }
];
function Kc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = La.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Sl(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function gv(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const ei = { width: "wide", height: "tall", long_edge: "on the long side" };
function Qs(e) {
  const { column: t, op: r, value: a } = e;
  if (t in ei)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${ei[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function pv(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Wc(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && pv(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const Os = (e, t = Tt, r = Tt, a = Tt, s = Tt) => {
  var o = mv(), l = h(o), i = h(l), c = m(l, 2), u = h(c), d = h(u), v = m(u, 2), f = h(v);
  q(
    (g, w) => {
      je(l, 1, co(t()), "svelte-1vgp6n7"), B(i, r()), B(d, g), B(f, w);
    },
    [
      () => a() === void 0 ? "…" : yt(a()),
      () => a() === void 0 ? "" : Hn(s())
    ]
  ), k(e, o);
};
var mv = /* @__PURE__ */ A('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), _v = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function bv(e, t) {
  At(t, !0);
  let r = J(t, "counts", 3, null), a = J(t, "files", 3, null), s = J(t, "filesAt", 3, null), o = J(t, "stale", 3, !1), l = J(t, "busy", 3, !1);
  const i = /* @__PURE__ */ I(() => a() === "loading");
  var c = _v(), u = h(c);
  let d;
  var v = m(h(u), 2), f = h(v);
  Os(f, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = m(f, 2);
  Os(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var w = m(u, 2), _ = m(h(w), 2), p = h(_);
  let x;
  var S = h(p);
  Os(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = m(S, 2);
  Os(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var T = m(p, 2), N = h(T), P = m(_, 2);
  let Y;
  var j = h(P);
  {
    var D = ($) => {
      var ee = fn("This can take half a minute.");
      k($, ee);
    }, C = ($) => {
      var ee = fn("Rules changed since this count. Recounting can take half a minute.");
      k($, ee);
    }, G = ($) => {
      var ee = fn();
      q(() => B(ee, `Saved rules only, counted at ${s() ?? ""}.`)), k($, ee);
    }, L = ($) => {
      var ee = fn("Not counted yet.");
      k($, ee);
    };
    Q(j, ($) => {
      n(i) ? $(D) : o() ? $(C, 1) : a() ? $(G, 2) : $(L, -1);
    });
  }
  q(() => {
    d = je(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = je(p, 1, "svelte-1vgp6n7", null, x, { outdated: o() || n(i) }), T.disabled = n(i), B(N, n(i) ? "Counting…" : "Recount"), Y = je(P, 1, "svelte-1vgp6n7", null, Y, { stale: o() });
  }), X("click", T, function(...$) {
    t.onfiles?.apply(this, $);
  }), k(e, c), Rt();
}
Lt(["click"]);
function Gc(e, t) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < e.total;
  return (e?.dimensions ?? []).filter(
    (a) => r(a) || t[a.name]?.length
  );
}
function wv(e, t, r) {
  const a = t[e.name] ?? [];
  return e.one && !a.length ? r === e.options[0]?.value : a.includes(r);
}
function yv(e, t, r) {
  if (e.one) return r === e.options[0].value ? [] : [r];
  const a = t[e.name] ?? [];
  return a.includes(r) ? a.filter((s) => s !== r) : [...a, r];
}
function Xc(e, t) {
  return e.flatMap(
    (r) => (t[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
let ti = "";
var xv = /* @__PURE__ */ A('<span class="badge"> </span>'), kv = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Sv = /* @__PURE__ */ A('<button class="link">Clear</button>'), Mv = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Ev = /* @__PURE__ */ A('<span class="n"> </span>'), Tv = /* @__PURE__ */ A('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Av = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), Rv = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), zv = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Vc(e, t) {
  At(t, !0);
  let r = J(t, "dimensions", 19, () => []), a = J(t, "filters", 19, () => ({})), s = J(t, "onfilter", 3, () => {
  });
  const o = 20, l = {
    kind: 0,
    year: 1,
    month: 1,
    taste: 2,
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
  }, i = (T) => {
    const [N, P] = [
      l[r()[T - 1]?.name],
      l[r()[T].name]
    ];
    return N !== void 0 && P !== void 0 && N !== P;
  };
  let c = /* @__PURE__ */ te(Ct(ti)), u = /* @__PURE__ */ te("");
  const d = (T) => a()[T] ?? [], v = /* @__PURE__ */ I(() => r().find((T) => T.name === n(c)) ?? r().find((T) => d(T.name).length > 0) ?? r().find(({ one: T, options: N }) => !T && N.length > 3) ?? // a list worth a look
  r()[0]), f = /* @__PURE__ */ I(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ I(() => (n(v)?.options ?? []).filter((T) => n(f).every((N) => T.label.toLowerCase().includes(N))));
  function w(T) {
    y(c, ti = T, !0), y(u, "");
  }
  function _(T) {
    T.key !== "Escape" || !n(u) || (T.preventDefault(), T.stopPropagation(), y(u, ""));
  }
  var p = zv(), x = h(p);
  _t(x, 23, r, (T) => T.name, (T, N, P, Y) => {
    const j = /* @__PURE__ */ I(() => d(n(N).name).length);
    var D = kv();
    let C;
    var G = h(D), L = h(G), $ = m(G, 2);
    {
      var ee = (xe) => {
        var de = xv(), oe = h(de);
        q(() => B(oe, n(j))), k(xe, de);
      };
      Q($, (xe) => {
        n(j) && xe(ee);
      });
    }
    q(
      (xe) => {
        C = je(D, 1, "item kind svelte-19tg5h7", null, C, xe), ie(D, "aria-selected", n(N) === n(v)), ie(D, "data-current", n(N) === n(v)), B(L, n(N).title);
      },
      [
        () => ({
          here: n(N) === n(v),
          starts: i(n(P))
        })
      ]
    ), X("click", D, () => w(n(N).name)), k(T, D);
  });
  var S = m(x, 2);
  {
    var R = (T) => {
      var N = Rv(), P = h(N), Y = h(P), j = h(Y), D = m(Y, 2);
      {
        var C = (xe) => {
          var de = Sv();
          X("click", de, () => s()(n(v).name, [])), k(xe, de);
        }, G = /* @__PURE__ */ I(() => d(n(v).name).length);
        Q(D, (xe) => {
          n(G) && xe(C);
        });
      }
      var L = m(P, 2);
      {
        var $ = (xe) => {
          var de = Mv();
          q(() => ie(de, "aria-label", `Search ${n(v).title ?? ""}`)), X("keydown", de, _), zc(de, () => n(u), (oe) => y(u, oe)), k(xe, de);
        };
        Q(L, (xe) => {
          n(v).options.length > o && xe($);
        });
      }
      var ee = m(L, 2);
      _t(
        ee,
        21,
        () => n(g),
        (xe) => xe.value,
        (xe, de) => {
          const oe = /* @__PURE__ */ I(() => wv(n(v), a(), n(de).value));
          var ce = Tv();
          let pe;
          var ke = h(ce), ne = m(ke, 2), me = h(ne), le = m(ne, 2);
          {
            var Se = (Ee) => {
              var Me = Ev(), ye = h(Me);
              q((Ie) => B(ye, Ie), [() => yt(n(de).count)]), k(Ee, Me);
            };
            Q(le, (Ee) => {
              n(de).count !== null && Ee(Se);
            });
          }
          q(() => {
            pe = je(ce, 1, "item", null, pe, { on: n(oe) }), ie(ce, "role", n(v).one ? "radio" : "checkbox"), ie(ce, "aria-checked", n(oe)), ie(ce, "title", n(de).label), je(ke, 1, co(n(v).one ? "tickmark" : "box")), B(me, n(de).label);
          }), X("click", ce, () => s()(n(v).name, yv(n(v), a(), n(de).value))), k(xe, ce);
        },
        (xe) => {
          var de = Av(), oe = h(de);
          q((ce) => B(oe, ce), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), k(xe, de);
        }
      ), q(() => {
        ie(N, "aria-label", n(v).title), B(j, n(v).title), ie(ee, "role", n(v).one ? "radiogroup" : null), ie(ee, "aria-label", n(v).one ? n(v).title : null);
      }), k(T, N);
    };
    Q(S, (T) => {
      n(v) && T(R);
    });
  }
  k(e, p), Rt();
}
Lt(["click", "keydown"]);
const Zc = "photolib.mix";
function Pv(e, t) {
  return e[t.name] ?? t.start;
}
function Cv(e, t, r) {
  const { [t.name]: a, ...s } = e;
  return r === t.start ? s : { ...s, [t.name]: r };
}
function Jc(e) {
  return Object.keys(e).length > 0;
}
function Ov(e, t) {
  const r = new Set(t.flatMap((a) => a.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(e).filter(([a]) => r.has(a)));
}
function Lv(e) {
  const t = Object.keys(e).sort().map((r) => `${r}:${e[r]}`);
  return t.length ? t.join(",") : void 0;
}
function Nv(e, t = Math.random) {
  const r = e.filter((s) => s.style), a = {};
  for (const s of e)
    s.name === "insta" && (a.insta = 0), s.name === "quality" && (a.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && r.length; s--) {
    const [o] = r.splice(Math.floor(t() * r.length), 1);
    a[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return a;
}
function Iv() {
  try {
    const e = JSON.parse(localStorage.getItem(Zc) ?? "{}"), t = Object.entries(e ?? {}).filter(([, r]) => Number.isInteger(r));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function Dv(e) {
  try {
    localStorage.setItem(Zc, JSON.stringify(e));
  } catch {
  }
  return e;
}
var Fv = /* @__PURE__ */ A('<button class="link">Reset</button>'), jv = /* @__PURE__ */ A('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), Bv = /* @__PURE__ */ A('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), qv = /* @__PURE__ */ A('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Qc(e, t) {
  At(t, !0);
  let r = J(t, "groups", 19, () => []), a = J(t, "mix", 19, () => ({})), s = J(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ te(Ct({ ...a() }));
  const l = Cc((x) => s()(x), 220);
  of(() => l.now(zl(n(o))));
  const i = /* @__PURE__ */ I(() => r().flatMap((x) => x.sliders));
  function c(x, S) {
    y(o, Cv(n(o), x, S), !0), l(zl(n(o)));
  }
  function u(x) {
    y(o, x, !0), l.now(x);
  }
  var d = qv(), v = h(d), f = m(h(v), 2), g = m(f, 2);
  {
    var w = (x) => {
      var S = Fv();
      X("click", S, () => u({})), k(x, S);
    }, _ = /* @__PURE__ */ I(() => Jc(n(o)));
    Q(g, (x) => {
      n(_) && x(w);
    });
  }
  var p = m(v, 2);
  _t(p, 21, r, (x) => x.title, (x, S) => {
    var R = Bv(), T = h(R), N = h(T), P = m(T, 2);
    _t(P, 17, () => n(S).sliders, (Y) => Y.name, (Y, j) => {
      const D = /* @__PURE__ */ I(() => Pv(n(o), n(j)));
      var C = jv();
      let G;
      var L = h(C), $ = h(L), ee = m(L, 2);
      let xe;
      var de = h(ee);
      q(
        (oe) => {
          ie(C, "title", n(j).about), G = je(C, 1, "svelte-1t49skv", null, G, { moved: n(j).name in n(o) }), B($, n(j).label), xe = It(ee, "", xe, { "--at": (n(D) + 100) / 200 }), Rr(de, n(D)), ie(de, "aria-label", n(j).label), ie(de, "aria-valuetext", oe);
        },
        [
          () => n(D) === 0 ? "Not counted" : `${Math.abs(n(D))}% ${n(D) < 0 ? "less" : "more"}`
        ]
      ), X("input", de, (oe) => c(n(j), oe.currentTarget.valueAsNumber)), X("dblclick", de, () => c(n(j), n(j).start)), k(Y, C);
    }), q(() => B(N, n(S).title)), k(x, R);
  }), X("click", f, () => u(Nv(n(i)))), k(e, d), Rt();
}
Lt(["click", "input", "dblclick"]);
var Hv = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ts(e, t) {
  At(t, !0);
  let r = J(t, "left", 3, 0), a = /* @__PURE__ */ te(null);
  bn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Hv();
  let o;
  var l = h(s);
  ws(l, () => t.children), kn(s, (i) => y(a, i), () => n(a)), an(s, (i) => sn?.(i)), q(() => {
    ie(s, "aria-label", t.label), o = It(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), X("keydown", s, function(...i) {
    yl?.apply(this, i);
  }), cr(1, s, () => Zs, () => ({ duration: 180 })), cr(2, s, () => Zs, () => ({ duration: 110 })), k(e, s), Rt();
}
Lt(["keydown"]);
var Yv = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Uv = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), Kv = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Wv = /* @__PURE__ */ A("<!> <!>", 1), Gv = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Xv = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function $c(e, t) {
  At(t, !0);
  let r = J(t, "offered", 3, null), a = J(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = J(t, "none", 3, !1), o = J(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ I(() => r()?.levels ?? []), i = /* @__PURE__ */ I(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ te(null);
  function u(R) {
    const T = { ...t.stacking, ...R };
    a().photos > 0 ? y(c, T, !0) : o()(T);
  }
  function d(R) {
    R !== n(i) && u({ level: R === r().default ? null : R });
  }
  var v = Xv(), f = h(v), g = m(h(f), 2);
  let w;
  var _ = m(f, 2);
  {
    var p = (R) => {
      var T = Wv(), N = Je(T);
      {
        var P = (D) => {
          var C = Uv(), G = m(h(C), 2);
          _t(G, 21, () => n(l), (ee) => ee.value, (ee, xe) => {
            var de = Yv();
            let oe;
            var ce = h(de);
            q(() => {
              oe = je(de, 1, "segment", null, oe, { on: n(xe).value === n(i) }), ie(de, "aria-checked", n(xe).value === n(i)), B(ce, n(xe).label);
            }), X("click", de, () => d(n(xe).value)), k(ee, de);
          });
          var L = m(G, 2), $ = h(L);
          q((ee) => B($, ee), [
            () => n(l).find((ee) => ee.value === n(i))?.hint ?? ""
          ]), k(D, C);
        };
        Q(N, (D) => {
          n(l).length && D(P);
        });
      }
      var Y = m(N, 2);
      {
        var j = (D) => {
          var C = Kv();
          k(D, C);
        };
        Q(Y, (D) => {
          s() && D(j);
        });
      }
      k(R, T);
    };
    Q(_, (R) => {
      t.stacking.on && R(p);
    });
  }
  var x = m(_, 2);
  {
    var S = (R) => {
      var T = Gv(), N = h(T), P = h(N), Y = m(N, 2), j = h(Y), D = m(j, 2);
      q(
        (C) => B(P, `This clears your selection of ${C ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => yt(a().photos)]
      ), X("click", j, () => y(c, null)), X("click", D, () => {
        const C = n(c);
        y(c, null), o()(C);
      }), k(R, T);
    };
    Q(x, (R) => {
      n(c) && R(S);
    });
  }
  q(() => {
    ie(f, "aria-checked", t.stacking.on), w = je(g, 1, "switch", null, w, { on: t.stacking.on });
  }), X("click", f, () => u({ on: !t.stacking.on })), k(e, v), Rt();
}
Lt(["click"]);
const rn = 4, ja = 220, $s = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, ni = 384, Vv = 0.9;
function Zv(e, t, r, a) {
  return e.w && e.h && Math.max(e.w, e.h) <= ni ? !1 : Math.max(t, r) * a >= ni * Vv;
}
const Jv = 3;
function eu(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return ($s[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function ho(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
const Ml = 28, tl = 34, Qv = 24, eo = 28, tu = 14, ri = 6, $v = 2, eg = 0.375, tg = 0.95, ng = 2e-3, rg = 0.01, ag = 0.12, sg = 960, og = 0.02, lg = 800, El = 8;
function Pr(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + El && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const ai = 2 ** 20;
function ig(e, t, r, a, s, o) {
  const l = new Float64Array(e.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && t > 0 ? Pr(e, t - 1, s) : void 0;
  for (let v = t; v < e.length; v++) {
    const f = Math.round(ho(e[v]) * ai) / ai, g = s ? Pr(e, v, s) : u;
    l[v - t + 1] = l[v - t] + f, i[v - t + 1] = i[v - t] + f * eu(a, e[v]), c[v - t + 1] = c[v - t] + (g === u ? 0 : 1), u = g;
  }
  const d = (v, f) => c[f - t] - c[v - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (v, f) => l[f - t] - l[v - t],
    /** How many days start from `a` up to `b`. */
    started: d,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (v) => d(v, v + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(v, f) {
      const g = d(v + 1, f), w = o ? (eo + rn) * d(v, f) + tu * g : (Ml - rn) * g;
      return (r - rn * (f - v - 1) - w + i[f - t] - i[v - t]) / (l[f - t] - l[v - t]);
    }
  };
}
function cg(e, t, r, a, s, { fill: o, starts: l, started: i }) {
  const c = t - e, u = new Uint8Array(c);
  for (let _ = e, p; _ < t; _ = p) {
    for (p = _ + 1; p < t && !l(p); ) p++;
    (s || !l(_) || o(_, p) < r * tg) && u.fill(1, _ - e, p - e);
  }
  const d = (_) => _ === e || _ === t || l(_) || u[_ - e] === 1, v = new Float64Array(c + 1).fill(1 / 0), f = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  v[0] = 0;
  for (let _ = e + 1; _ <= t; _++) {
    if (!d(_)) continue;
    const p = _ === t ? a : l(_), x = u[_ - 1 - e];
    for (let S = _ - 1; S >= e && !(u[S - e] !== x || x && !s && i(S + 1, _)); S--) {
      if (!d(S)) continue;
      const R = o(S, _);
      let T = Math.log(R / r) ** 2;
      if (R < r && T >= v[_ - e]) break;
      let N = 0;
      if (R > r) {
        const Y = ng + (p ? rg : ag) * (1 - r / R);
        _ === t && !a ? T = 0 : !s && Y < T && ([T, N] = [Y, 1]);
      }
      s && !l(S) && i(S + 1, _) && (T += og);
      const P = v[S - e] + T;
      P < v[_ - e] && (v[_ - e] = P, f[_ - e] = S, g[_ - e] = N);
    }
  }
  const w = [];
  for (let _ = t; _ > e; _ = w[0].from) {
    const p = f[_ - e];
    w.unshift({ from: p, to: _, height: o(p, _), short: g[_ - e] === 1 });
  }
  return w;
}
function ug(e, t, r, a, s, o, l, i, c) {
  const u = a || !l ? e.length : e.length - El, d = ig(e, t, r, o, l, i), v = c / (1 + eg * c / r), f = r <= sg;
  let g = t, w = t;
  for (; g < u; ) {
    for (; w < u && d.wide(g, w) * v < r * ri; ) w++;
    const _ = d.wide(g, w) * v < r * ri;
    if (_ && !a) break;
    const p = cg(g, w, v, _, f, d);
    _ || (p.length = Math.max(1, p.length - $v));
    for (const x of p) {
      const S = x.short || x.height > lg;
      s(x.from, x.to, Math.round(S ? v : x.height), S), g = x.to;
    }
  }
  return g;
}
function nl(e, t, r, a, s, o, l = null, i = !1, c = ja) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + rn : 0;
  return ug(t, r, a, s, (f, g, w, _ = !1) => {
    const p = [];
    for (let S = f; l && S < g; S++) {
      const R = Pr(t, S, l), T = S > 0 ? Pr(t, S - 1, l) : void 0;
      R !== T && p.push({ at: S, day: R, month: T === void 0 || R?.slice(0, 7) !== T?.slice(0, 7) });
    }
    const x = p.length && !i ? tl + (f > 0 ? Qv : 0) : 0;
    e.push({ top: d + x, height: w, from: f, to: g, lead: x, loose: _, days: p, beside: i }), d += x + w + rn;
  }, o, l, i, c);
}
function Lr(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += eo + rn + (l > e.from ? tu : 0) : l > e.from && (o += Ml - rn));
    const i = eu(a, t[l]), c = Math.round(ho(t[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + rn;
  }
  return s;
}
function Eo(e, t, r, a) {
  if (!e.days.length) return [];
  const s = Lr(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const i = s[o.at - e.from].x - rn - eo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: eo, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const i = s[o.at - e.from], c = e.days[l + 1], u = c ? s[c.at - e.from].x - Ml / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: e.top - tl, height: tl };
  });
}
function dg(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function rl(e, t) {
  return $s[e] ? dg(t, $s[e].steps.length) : [];
}
function nu(e, t, r, a) {
  const { steps: s, lean: o } = $s[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, v = (f) => ({ y: -f - a * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + Jv * (u + 1) / t) };
  });
}
function To(e, t, r, a, s) {
  const o = xn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of Lr(c, t, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function xn(e, t, r) {
  if (!e.length) return null;
  let a = 0, s = e.length - 1;
  for (; a < s; ) {
    const l = a + s >> 1;
    e[l].top + e[l].height < t ? a = l + 1 : s = l;
  }
  const o = a;
  for (s = e.length - 1; a < s; ) {
    const l = a + s + 1 >> 1;
    e[l].top <= r ? a = l : s = l - 1;
  }
  return [o, Math.max(o, a)];
}
const Na = [95, 125, 165, ja, 290, 380], Tl = Na.flatMap((e, t) => t ? [Math.round(Math.sqrt(Na[t - 1] * e)), e] : [e]);
function Aa(e) {
  const t = (r) => Math.abs(Math.log(r / e));
  return Tl.reduce((r, a) => t(a) < t(r) ? a : r);
}
const hs = Na[0], Al = Na[Na.length - 1], ru = "photos.zoom";
function us(e, t, r = Na) {
  const a = Aa(e);
  return (t > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function au(e) {
  return 100 * Math.log(e / hs) / Math.log(Al / hs);
}
function su(e) {
  return Math.round(hs * (Al / hs) ** (e / 100));
}
function fg() {
  const e = Number(localStorage.getItem(ru));
  return e >= hs && e <= Al ? e : ja;
}
function hg(e) {
  return localStorage.setItem(ru, String(e)), e;
}
var vg = /* @__PURE__ */ A('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), gg = /* @__PURE__ */ A('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function si(e, t) {
  At(t, !0);
  const r = (v, f = Tt, g = Tt, w = Tt, _ = Tt, p = Tt, x = Tt, S = Tt, R = Tt) => {
    const T = /* @__PURE__ */ I(() => us(t.size, f()));
    var N = vg(), P = h(N), Y = h(P);
    q(() => {
      ie(N, "title", w()), ie(N, "aria-label", g()), ie(N, "aria-disabled", n(T) === null), ie(Y, "x", _()), ie(Y, "y", p()), ie(Y, "width", x()), ie(Y, "height", S()), ie(Y, "rx", R());
    }), X("click", N, () => n(T) !== null && t.onzoom(n(T))), k(v, N);
  }, a = /* @__PURE__ */ I(() => au(t.size));
  function s(v) {
    const f = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key];
    if (!f) return;
    v.preventDefault();
    const g = us(t.size, f, Tl);
    g !== null && t.onzoom(g);
  }
  var o = gg(), l = h(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = m(l, 2);
  let c;
  var u = m(h(i), 6), d = m(i, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), q(
    (v) => {
      c = It(i, "", c, { "--at": n(a) / 100 }), ie(u, "aria-valuetext", `${v ?? ""} pixels tall`), Rr(u, n(a));
    },
    [() => Aa(t.size)]
  ), X("keydown", u, s), X("input", u, (v) => t.onzoom(su(v.currentTarget.valueAsNumber))), k(e, o), Rt();
}
Lt(["click", "keydown", "input"]);
var pg = /* @__PURE__ */ A('<span class="badge"> </span>'), mg = /* @__PURE__ */ A("Filters<!>", 1), _g = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), bg = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), wg = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), yg = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), xg = /* @__PURE__ */ A('<button class="link svelte-zne36e">Clear all</button>'), kg = /* @__PURE__ */ A("<div><!> <!></div>"), Sg = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Mg = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Eg = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Tg = /* @__PURE__ */ A('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Ag = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Rg = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Sign out</span></button>'), zg = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), Pg = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Cg = /* @__PURE__ */ A('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Og = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), Lg = /* @__PURE__ */ A('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Ng = /* @__PURE__ */ A('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Ig = /* @__PURE__ */ A('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Dg = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Fg(e, t) {
  At(t, !0);
  const r = (H, fe = Tt, De) => {
    let Xe = /* @__PURE__ */ ps(() => ll(De?.(), !1));
    var Ye = _g();
    let Ae;
    var Be = h(Ye);
    {
      var qe = (ct) => {
        var gt = fn();
        q(() => B(gt, n(Ee))), k(ct, gt);
      }, Fe = (ct) => {
        var gt = fn("Style");
        k(ct, gt);
      }, lt = (ct) => {
        var gt = mg(), Bt = m(Je(gt));
        {
          var Jt = (Nt) => {
            var Vt = pg(), ae = h(Vt);
            q(() => B(ae, n(Me))), k(Nt, Vt);
          };
          Q(Bt, (Nt) => {
            n(Me) && Nt(Jt);
          });
        }
        k(ct, gt);
      }, dt = (ct) => {
        var gt = fn();
        q(() => B(gt, i().on ? "Stacks" : "Stacks off")), k(ct, gt);
      };
      Q(Be, (ct) => {
        fe() === "sort" ? ct(qe) : fe() === "mix" ? ct(Fe, 1) : fe() === "filters" ? ct(lt, 2) : ct(dt, -1);
      });
    }
    q(() => {
      Ae = je(Ye, 1, "menu svelte-zne36e", null, Ae, { open: n(oe) === fe(), on: n(Xe) }), ie(Ye, "aria-expanded", n(oe) === fe());
    }), X("click", Ye, (ct) => Qe(fe(), ct)), k(H, Ye);
  };
  let a = J(t, "facets", 3, null), s = J(t, "filters", 19, () => ({})), o = J(t, "sort", 3, "newest"), l = J(t, "dates", 3, null), i = J(t, "stacking", 19, () => ({ on: !1, level: null })), c = J(t, "total", 3, null), u = J(t, "tiles", 3, null), d = J(t, "stacked", 3, null), v = J(t, "loading", 3, !1), f = J(t, "day", 3, null), g = J(t, "selecting", 3, !1), w = J(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = J(t, "onfilter", 3, () => {
  }), p = J(t, "onsort", 3, () => {
  }), x = J(t, "mixes", 3, null), S = J(t, "mix", 19, () => ({})), R = J(t, "onmix", 3, () => {
  }), T = J(t, "ondates", 3, () => {
  }), N = J(t, "onstack", 3, () => {
  }), P = J(t, "onzoom", 3, () => {
  }), Y = J(t, "onclear", 3, () => {
  }), j = J(t, "onday", 3, () => {
  }), D = J(t, "onleaveday", 3, () => {
  }), C = J(t, "onselecting", 3, () => {
  }), G = J(t, "oncopy", 3, () => {
  }), L = J(t, "ondeselect", 3, () => {
  }), $ = J(t, "onstackthese", 3, null), ee = J(t, "fixing", 3, !1), xe = J(t, "ontriage", 3, () => {
  }), de = J(t, "onsignout", 3, null), oe = /* @__PURE__ */ te(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), ce = /* @__PURE__ */ te(null), pe = /* @__PURE__ */ te(0), ke = /* @__PURE__ */ te(null);
  const ne = /* @__PURE__ */ I(() => u() ?? c()), me = /* @__PURE__ */ I(() => i().on ? d() ?? 0 : 0), le = /* @__PURE__ */ I(() => Gc(a(), s())), Se = /* @__PURE__ */ I(() => a()?.sorts ?? []), Ee = /* @__PURE__ */ I(() => n(Se).find((H) => H.value === o())?.label ?? o()), Me = /* @__PURE__ */ I(() => Object.values(s()).reduce((H, fe) => H + fe.length, 0)), ye = /* @__PURE__ */ I(() => Xc(n(le), s()));
  function Ie(H) {
    _()(H.dimension, s()[H.dimension].filter((fe) => fe !== H.value));
  }
  let Le = /* @__PURE__ */ te(!1);
  const we = /* @__PURE__ */ I(() => n(oe) === "filters" ? n(Le) : n(ye).length > 0), ze = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, K = /* @__PURE__ */ I(() => Math.min(ze[n(oe)] ?? 0, n(pe))), Oe = /* @__PURE__ */ I(() => Math.max(0, Math.min((n(ke)?.offsetLeft ?? 0) - 13, n(pe) - n(K))));
  function Qe(H, fe) {
    y(ke, fe.currentTarget, !0), y(Le, n(ye).length > 0), y(oe, n(oe) === H ? "" : H, !0);
  }
  function it() {
    y(oe, ""), n(ke)?.focus({ preventScroll: !0 });
  }
  function Ve(H) {
    H.key === "Escape" && n(oe) && it();
  }
  function Ke(H) {
    n(oe) && !H.target.closest(".popover, [aria-haspopup]") && y(oe, "");
  }
  function tt(H) {
    n(oe) && !H.target.closest(".popover, [aria-haspopup]") && y(oe, "");
  }
  Ot(() => {
    f()?.day, y(oe, "");
  }), bn(() => {
    const H = new ResizeObserver(([fe]) => {
      const De = Math.round(fe.borderBoxSize?.[0]?.blockSize ?? fe.contentRect.height);
      document.documentElement.style.setProperty("--header-h", De + "px");
    });
    return H.observe(n(ce)), () => {
      H.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ot = Dg();
  Ft("keydown", dn, Ve), Ft("pointerdown", dn, Ke), Ft("focusin", dn, tt);
  var at = Je(ot), ut = h(at), wt = h(ut);
  let Pe;
  var He = h(wt), et = h(He), ht = h(et), $e = m(et, 2), We = h($e), bt = m($e, 2);
  {
    var St = (H) => {
      var fe = bg(), De = m(Je(fe), 2), Xe = h(De), Ye = m(De, 2), Ae = h(Ye);
      q(
        (Be) => {
          B(Xe, Be), B(Ae, n(me) === 1 ? "stack" : "stacks");
        },
        [() => yt(n(me))]
      ), k(H, fe);
    };
    Q(bt, (H) => {
      n(me) && H(St);
    });
  }
  an(wt, (H) => sn?.(H));
  var jt = m(ut, 2), U = h(jt);
  let V;
  var ge = h(U);
  {
    var Ne = (H) => {
      var fe = wg(), De = Je(fe), Xe = h(De), Ye = m(De, 2), Ae = h(Ye), Be = m(Ae, 2), qe = h(Be), Fe = m(Be, 2), lt = m(Ye, 2), dt = h(lt);
      r(dt, () => "stacks", () => !i().on);
      var ct = m(dt, 2);
      si(ct, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return P();
        }
      });
      var gt = m(ct, 2);
      el(gt, {}), q(
        (Bt, Jt, Nt) => {
          ie(Ae, "title", Bt), Ae.disabled = !f().previous, B(qe, Jt), ie(Fe, "title", Nt), Fe.disabled = !f().next;
        },
        [
          () => f().previous ? Or(f().previous) : "No earlier photos",
          () => Or(f().day),
          () => f().next ? Or(f().next) : "No later photos"
        ]
      ), X("click", Xe, () => D()()), X("click", Ae, () => j()(f().previous)), X("click", Fe, () => j()(f().next)), k(H, fe);
    }, rt = (H) => {
      var fe = Sg(), De = Je(fe), Xe = h(De);
      r(Xe, () => "sort");
      var Ye = m(Xe, 2);
      {
        var Ae = (ae) => {
          {
            let Ce = /* @__PURE__ */ I(() => Jc(S()));
            r(ae, () => "mix", () => n(Ce));
          }
        };
        Q(Ye, (ae) => {
          x() && ae(Ae);
        });
      }
      var Be = m(Ye, 2);
      r(Be, () => "filters", () => n(Me) > 0);
      var qe = m(Be, 2);
      r(qe, () => "stacks", () => !i().on);
      var Fe = m(qe, 2);
      let lt;
      var dt = m(Fe, 2);
      {
        var ct = (ae) => {
          var Ce = kg();
          let Ue;
          var mt = h(Ce);
          _t(mt, 17, () => n(ye), (Wt) => Wt.dimension + " " + Wt.value, (Wt, Gt) => {
            var Sn = yg(), Cn = h(Sn), jr = h(Cn);
            q(() => {
              ie(Sn, "title", `${n(Gt).title ?? ""}: ${n(Gt).label ?? ""}`), ie(Sn, "aria-label", `Remove ${n(Gt).title ?? ""}: ${n(Gt).label ?? ""}`), B(jr, n(Gt).label);
            }), X("click", Sn, () => Ie(n(Gt))), k(Wt, Sn);
          });
          var _e = m(mt, 2);
          {
            var Ht = (Wt) => {
              var Gt = xg();
              X("click", Gt, () => Y()()), k(Wt, Gt);
            };
            Q(_e, (Wt) => {
              n(ye).length > 1 && Wt(Ht);
            });
          }
          q(() => Ue = je(Ce, 1, "chips svelte-zne36e", null, Ue, { waiting: !n(we) })), k(ae, Ce);
        };
        Q(dt, (ae) => {
          (n(ye).length || n(we)) && ae(ct);
        });
      }
      var gt = m(De, 2), Bt = h(gt);
      si(Bt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return P();
        }
      });
      var Jt = m(Bt, 2);
      el(Jt, {});
      var Nt = m(Jt, 2);
      let Vt;
      q(() => {
        lt = je(Fe, 1, "menu svelte-zne36e", null, lt, { on: g() }), ie(Fe, "aria-checked", g()), Vt = je(Nt, 1, "menu round svelte-zne36e", null, Vt, { open: n(oe) === "more" }), ie(Nt, "aria-expanded", n(oe) === "more");
      }), X("click", Fe, () => C()(!g())), X("click", Nt, (ae) => Qe("more", ae)), k(H, fe);
    };
    Q(ge, (H) => {
      f() ? H(Ne) : H(rt, -1);
    });
  }
  an(U, (H) => sn?.(H));
  var st = m(U, 2);
  {
    var Ge = (H) => {
      ts(H, {
        label: "Sort",
        get left() {
          return n(Oe);
        },
        get width() {
          return n(K);
        },
        children: (fe, De) => {
          var Xe = Ag(), Ye = Je(Xe);
          _t(Ye, 23, () => n(Se), (qe) => qe.value, (qe, Fe, lt) => {
            var dt = Mg();
            let ct;
            var gt = h(dt), Bt = h(gt);
            q(() => {
              ct = je(dt, 1, "item svelte-zne36e", null, ct, {
                pair: n(lt) > 0 && n(lt) % 2 === 0,
                on: n(Fe).value === o()
              }), ie(dt, "aria-checked", n(Fe).value === o()), ie(dt, "data-current", n(Fe).value === o()), B(Bt, n(Fe).label);
            }), X("click", dt, () => {
              p()(n(Fe).value), it();
            }), k(qe, dt);
          });
          var Ae = m(Ye, 2);
          {
            var Be = (qe) => {
              var Fe = Tg(), lt = m(h(Fe), 2);
              _t(lt, 21, () => _l, (dt) => dt.value, (dt, ct) => {
                var gt = Eg();
                let Bt;
                var Jt = h(gt);
                q(() => {
                  Bt = je(gt, 1, "segment", null, Bt, { on: n(ct).value === l() }), ie(gt, "aria-checked", n(ct).value === l()), B(Jt, n(ct).label);
                }), X("click", gt, () => T()(n(ct).value)), k(dt, gt);
              }), k(qe, Fe);
            };
            Q(Ae, (qe) => {
              l() !== null && qe(Be);
            });
          }
          k(fe, Xe);
        },
        $$slots: { default: !0 }
      });
    }, O = (H) => {
      ts(H, {
        label: "Style",
        get left() {
          return n(Oe);
        },
        get width() {
          return n(K);
        },
        children: (fe, De) => {
          Qc(fe, {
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
    }, he = (H) => {
      ts(H, {
        label: "Filters",
        get left() {
          return n(Oe);
        },
        get width() {
          return n(K);
        },
        children: (fe, De) => {
          Vc(fe, {
            get dimensions() {
              return n(le);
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
    }, Te = (H) => {
      ts(H, {
        label: "Stacks",
        get left() {
          return n(Oe);
        },
        get width() {
          return n(K);
        },
        children: (fe, De) => {
          {
            let Xe = /* @__PURE__ */ I(() => a()?.stacking), Ye = /* @__PURE__ */ I(() => !v() && c() !== null && c() === u());
            $c(fe, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(Xe);
              },
              get selected() {
                return w();
              },
              get none() {
                return n(Ye);
              },
              get onstack() {
                return N();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, Z = (H) => {
      ts(H, {
        label: "More",
        get left() {
          return n(Oe);
        },
        get width() {
          return n(K);
        },
        children: (fe, De) => {
          var Xe = Pg(), Ye = h(Xe);
          {
            var Ae = (qe) => {
              var Fe = Rg();
              X("click", Fe, () => de()()), k(qe, Fe);
            }, Be = (qe) => {
              var Fe = zg(), lt = Je(Fe), dt = m(lt, 2);
              X("click", lt, () => location.assign("/add")), X("click", dt, () => xe()()), k(qe, Fe);
            };
            Q(Ye, (qe) => {
              de() ? qe(Ae) : qe(Be, -1);
            });
          }
          k(fe, Xe);
        },
        $$slots: { default: !0 }
      });
    };
    Q(st, (H) => {
      n(oe) === "sort" ? H(Ge) : n(oe) === "mix" && x() ? H(O, 1) : n(oe) === "filters" ? H(he, 2) : n(oe) === "stacks" ? H(Te, 3) : n(oe) === "more" && H(Z, 4);
    });
  }
  kn(at, (H) => y(ce, H), () => n(ce));
  var re = m(at, 2);
  {
    var ve = (H) => {
      var fe = Ig(), De = h(fe);
      {
        var Xe = (Ae) => {
          var Be = Lg(), qe = Je(Be), Fe = h(qe), lt = h(Fe), dt = m(Fe, 2), ct = h(dt), gt = m(dt, 2);
          {
            var Bt = (Ce) => {
              var Ue = Cg(), mt = m(Je(Ue), 2), _e = h(mt), Ht = m(mt, 2), Wt = h(Ht);
              q(
                (Gt) => {
                  B(_e, Gt), B(Wt, w().stacks === 1 ? "stack" : "stacks");
                },
                [() => yt(w().stacks)]
              ), k(Ce, Ue);
            };
            Q(gt, (Ce) => {
              w().stacks && Ce(Bt);
            });
          }
          var Jt = m(qe, 2);
          {
            var Nt = (Ce) => {
              var Ue = Og();
              q(() => Ue.disabled = ee()), X("click", Ue, () => $()()), k(Ce, Ue);
            };
            Q(Jt, (Ce) => {
              $() && Ce(Nt);
            });
          }
          var Vt = m(Jt, 2), ae = m(Vt, 2);
          q(
            (Ce) => {
              B(lt, Ce), B(ct, w().photos === 1 ? "photo" : "photos");
            },
            [() => yt(w().photos)]
          ), X("click", Vt, () => G()()), X("click", ae, () => L()()), k(Ae, Be);
        }, Ye = (Ae) => {
          var Be = Ng(), qe = m(Je(Be), 2);
          X("click", qe, () => C()(!1)), k(Ae, Be);
        };
        Q(De, (Ae) => {
          w().photos ? Ae(Xe) : Ae(Ye, -1);
        });
      }
      an(fe, (Ae) => sn?.(Ae)), cr(1, fe, () => Js, () => ({ duration: 180 })), cr(2, fe, () => Js, () => ({ duration: 120 })), k(H, fe);
    };
    Q(re, (H) => {
      g() && !f() && H(ve);
    });
  }
  q(
    (H) => {
      Pe = je(wt, 1, "glass lifts tally svelte-zne36e", null, Pe, { paired: i().on, loading: v() }), ie(wt, "aria-busy", v()), B(ht, H), B(We, n(ne) === 1 ? "photo" : "photos"), V = je(U, 1, "glass lifts bar svelte-zne36e", null, V, { chipped: n(we) });
    },
    [() => n(ne) === null ? "…" : yt(n(ne))]
  ), Vr(jt, "clientWidth", (H) => y(pe, H)), k(e, ot), Rt();
}
Lt(["click"]);
function jg(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Bg(e, { delay: t = 0, duration: r = 400, easing: a = jg, axis: s = "y" } = {}) {
  const o = getComputedStyle(e), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (x) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${x[0].toUpperCase()}${x.slice(1)}`
    )
  ), v = parseFloat(o[`padding${d[0]}`]), f = parseFloat(o[`padding${d[1]}`]), g = parseFloat(o[`margin${d[0]}`]), w = parseFloat(o[`margin${d[1]}`]), _ = parseFloat(
    o[`border${d[0]}Width`]
  ), p = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: r,
    easing: a,
    css: (x) => `overflow: hidden;opacity: ${Math.min(x * 20, 1) * l};${i}: ${x * c}px;padding-${u[0]}: ${x * v}px;padding-${u[1]}: ${x * f}px;margin-${u[0]}: ${x * g}px;margin-${u[1]}: ${x * w}px;border-${u[0]}-width: ${x * _}px;border-${u[1]}-width: ${x * p}px;min-${i}: 0`
  };
}
var qg = /* @__PURE__ */ Dn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function vs(e, t) {
  const r = {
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
  var a = qg(), s = h(a);
  q(() => ie(s, "d", r[t.name])), k(e, a);
}
var Hg = /* @__PURE__ */ A('<div role="dialog" tabindex="-1"><!></div>');
function ns(e, t) {
  At(t, !0);
  let r = J(t, "slim", 3, !1), a = /* @__PURE__ */ te(null);
  bn(() => n(a).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (v) => {
        const f = (1 - v) ** 3;
        return `opacity: ${Math.min(1, v * 1.6)}; transform: translateY(${10 * f}px) scale(${1 - 0.1 * f})`;
      }
    };
  }
  var o = Hg();
  let l;
  var i = h(o);
  ws(i, () => t.children), kn(o, (c) => y(a, c), () => n(a)), an(o, (c) => sn?.(c)), q(() => {
    l = je(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), ie(o, "aria-label", t.label);
  }), X("keydown", o, function(...c) {
    yl?.apply(this, c);
  }), cr(1, o, () => s, () => ({ duration: 240 })), cr(2, o, () => s, () => ({ duration: 120 })), k(e, o), Rt();
}
Lt(["keydown"]);
var Yg = /* @__PURE__ */ A('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function Ug(e, t) {
  At(t, !0);
  let r = /* @__PURE__ */ te(!1);
  const a = /* @__PURE__ */ I(() => au(t.size) / 100);
  function s(_) {
    const p = us(t.size, _);
    p !== null && t.onzoom(p);
  }
  function o(_) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[_.key];
    p && (_.preventDefault(), _.stopPropagation(), s(p));
  }
  var l = Yg();
  let i, c;
  var u = h(l), d = h(u);
  vs(d, { name: "smaller" });
  var v = m(u, 2), f = m(h(v), 4), g = m(v, 2), w = h(g);
  vs(w, { name: "larger" }), q(
    (_, p) => {
      i = je(l, 1, "zoom svelte-ta6yz", null, i, { held: n(r) }), c = It(l, "", c, { "--at": n(a) }), u.disabled = _, ie(f, "aria-valuetext", `${t.size ?? ""} pixels tall`), Rr(f, n(a) * 100), g.disabled = p;
    },
    [
      () => us(t.size, -1) === null,
      () => us(t.size, 1) === null
    ]
  ), X("click", u, () => s(-1)), X("input", f, (_) => t.onzoom(su(_.currentTarget.valueAsNumber))), X("keydown", f, o), X("pointerdown", f, () => y(r, !0)), X("pointerup", f, () => y(r, !1)), Ft("pointercancel", f, () => y(r, !1)), X("change", f, () => y(r, !1)), X("click", g, () => s(1)), k(e, l), Rt();
}
Lt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const wa = (e, t = Tt, r = Tt, a = Tt, s) => {
  let o = /* @__PURE__ */ ps(() => ll(s?.(), !1));
  var l = Gg(), i = h(l);
  vs(i, {
    get name() {
      return t();
    }
  }), q(() => {
    ie(l, "aria-label", r()), l.disabled = n(o);
  }), X("click", l, function(...c) {
    a()?.apply(this, c);
  }), k(e, l);
}, oi = (e, t = Tt, r = Tt, a = Tt, s = Tt) => {
  var o = Zg();
  _t(o, 21, r, (l) => l.value, (l, i) => {
    var c = Vg();
    let u;
    var d = h(c);
    q(() => {
      u = je(c, 1, "segment svelte-cmxzsd", null, u, { on: n(i).value === a() }), ie(c, "aria-checked", n(i).value === a()), B(d, n(i).label);
    }), X("click", c, () => s()(n(i).value)), k(l, c);
  }), q(() => ie(o, "aria-label", t())), k(e, o);
};
var Kg = /* @__PURE__ */ A('<span class="badge svelte-cmxzsd"> </span>'), Wg = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <!></button>'), Gg = /* @__PURE__ */ A('<button class="tool svelte-cmxzsd"><!></button>'), Xg = /* @__PURE__ */ A("<!> <!> <!>", 1), Vg = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Zg = /* @__PURE__ */ A('<div class="segments" role="radiogroup" data-row=""></div>'), Jg = /* @__PURE__ */ A('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), Qg = /* @__PURE__ */ A('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), $g = /* @__PURE__ */ A('<div class="chips svelte-cmxzsd"></div>'), ep = /* @__PURE__ */ A('<small class="svelte-cmxzsd"> </small>'), tp = /* @__PURE__ */ A('<strong class="svelte-cmxzsd"> </strong> <!>', 1), np = /* @__PURE__ */ A('<strong class="svelte-cmxzsd">Tap photos</strong>'), rp = /* @__PURE__ */ A('<button class="word go svelte-cmxzsd">Stack</button>'), ap = /* @__PURE__ */ A('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), sp = /* @__PURE__ */ A('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), op = /* @__PURE__ */ A("<!> <!> <!> <!>", 1), lp = /* @__PURE__ */ A("<!> <!> <!> <!> <!>", 1), ip = /* @__PURE__ */ A('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), cp = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), up = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), dp = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><!></section>'), fp = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), hp = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), vp = /* @__PURE__ */ A('<div class="styles svelte-cmxzsd"><!></div>'), gp = /* @__PURE__ */ A('<div class="stacks svelte-cmxzsd"><!></div>'), pp = /* @__PURE__ */ A('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function mp(e, t) {
  At(t, !0);
  const r = (Z, re = Tt, ve = Tt, H = Tt, fe) => {
    let De = /* @__PURE__ */ ps(() => ll(fe?.(), 0));
    var Xe = Wg();
    let Ye;
    var Ae = h(Xe);
    vs(Ae, {
      get name() {
        return ve();
      }
    });
    var Be = m(Ae, 2);
    {
      var qe = (Fe) => {
        var lt = Kg(), dt = h(lt);
        q(() => B(dt, n(De))), k(Fe, lt);
      };
      Q(Be, (Fe) => {
        n(De) && Fe(qe);
      });
    }
    q(() => {
      Ye = je(Xe, 1, "tool svelte-cmxzsd", null, Ye, { on: n(de) === re() }), ie(Xe, "aria-label", H()), ie(Xe, "aria-expanded", n(de) === re());
    }), X("click", Xe, (Fe) => Qe(re(), Fe)), k(Z, Xe);
  }, a = (Z) => {
    var re = Xg(), ve = Je(re);
    r(ve, () => "stacks", () => "stacks", () => "Stacks");
    var H = m(ve, 2);
    r(H, () => "zoom", () => "zoom", () => "Zoom");
    var fe = m(H, 2);
    wa(fe, () => n(ke) === "dark" ? "sun" : "moon", () => n(ke) === "dark" ? "White background" : "Black background", () => () => y(ke, kl(n(ke) === "dark" ? "light" : "dark"), !0)), k(Z, re);
  };
  let s = J(t, "facets", 3, null), o = J(t, "filters", 19, () => ({})), l = J(t, "sort", 3, "newest"), i = J(t, "dates", 3, null), c = J(t, "stacking", 19, () => ({ on: !1, level: null })), u = J(t, "total", 3, null), d = J(t, "tiles", 3, null), v = J(t, "stacked", 3, null), f = J(t, "loading", 3, !1), g = J(t, "day", 3, null), w = J(t, "selecting", 3, !1), _ = J(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = J(t, "onfilter", 3, () => {
  }), x = J(t, "onsort", 3, () => {
  }), S = J(t, "mixes", 3, null), R = J(t, "mix", 19, () => ({})), T = J(t, "onmix", 3, () => {
  }), N = J(t, "ondates", 3, () => {
  }), P = J(t, "onstack", 3, () => {
  }), Y = J(t, "onzoom", 3, () => {
  }), j = J(t, "onclear", 3, () => {
  }), D = J(t, "onday", 3, () => {
  }), C = J(t, "onleaveday", 3, () => {
  }), G = J(t, "onselecting", 3, () => {
  }), L = J(t, "oncopy", 3, () => {
  }), $ = J(t, "onstackthese", 3, null), ee = J(t, "fixing", 3, !1), xe = J(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), de = /* @__PURE__ */ te(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), oe = /* @__PURE__ */ te(0), ce = null, pe = /* @__PURE__ */ te(null), ke = /* @__PURE__ */ te(Ct(xl())), ne = /* @__PURE__ */ te(
    !1
    // the corner's icon has opened into its words
  );
  const me = /* @__PURE__ */ I(() => d() ?? u()), le = /* @__PURE__ */ I(() => c().on ? v() ?? 0 : 0), Se = /* @__PURE__ */ I(() => Gc(s(), o())), Ee = /* @__PURE__ */ I(() => Xc(n(Se), o())), Me = /* @__PURE__ */ I(() => w() && !g()), ye = (Z, re) => `${yt(Z)} ${Z === 1 ? re : re + "s"}`, Ie = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Le = /* @__PURE__ */ I(() => s()?.sorts ?? []), we = /* @__PURE__ */ I(() => n(Le).flatMap((Z, re) => re % 2 ? [] : [
    {
      name: Ie[Z.value] ?? Z.label,
      ways: n(Le).slice(re, re + 2)
    }
  ])), ze = /* @__PURE__ */ I(() => n(we).find(({ ways: Z }) => Z.some((re) => re.value === l()))), K = /* @__PURE__ */ I(() => n(Le).find((Z) => Z.value === l())?.label ?? "");
  function Oe(Z) {
    p()(Z.dimension, o()[Z.dimension].filter((re) => re !== Z.value));
  }
  function Qe(Z, re) {
    ce = re.currentTarget;
    const { left: ve, width: H } = ce.getBoundingClientRect();
    y(oe, ve + H / 2), y(de, n(de) === Z ? "" : Z, !0);
  }
  function it(Z) {
    Z.key !== "Escape" || !n(de) || (y(de, ""), ce?.focus({ preventScroll: !0 }));
  }
  function Ve() {
    n(ne) && xe()(), y(ne, !n(ne));
  }
  Ot(() => {
    if (!n(ne)) return;
    const Z = setTimeout(() => y(ne, !1), 5e3);
    return () => clearTimeout(Z);
  });
  function Ke(Z) {
    Z.target.closest(".out") || y(ne, !1), !(!n(de) || Z.target.closest(".popover, .pill")) && (Z.preventDefault(), Z.stopPropagation(), y(de, ""));
  }
  Ot(() => {
    g()?.day, n(Me), y(de, "");
  }), Ot(() => document.documentElement.style.setProperty("--rail", n(de) ? "hidden" : "visible"));
  const tt = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  bn(() => {
    const Z = document.documentElement.style, re = new ResizeObserver(() => Z.setProperty("--header-h", `calc(${n(pe).offsetHeight}px - var(--header-top))`));
    re.observe(n(pe));
    for (const [ve, H] of Object.entries(tt)) Z.setProperty(ve, H);
    return () => {
      re.disconnect();
      for (const ve in tt) Z.removeProperty(ve);
    };
  });
  var ot = pp();
  Ft("keydown", dn, it), Ft("click", dn, Ke, !0);
  var at = Je(ot), ut = h(at);
  let wt;
  var Pe = h(ut), He = m(ut, 2), et = h(He), ht = m(He, 2);
  {
    var $e = (Z) => {
      var re = Jg();
      let ve;
      var H = h(re);
      vs(H, { name: "out" }), q(() => {
        ve = je(re, 1, "out svelte-cmxzsd", null, ve, { open: n(ne) }), ie(re, "aria-expanded", n(ne));
      }), X("click", re, Ve), k(Z, re);
    };
    Q(ht, (Z) => {
      xe() && !g() && Z($e);
    });
  }
  var We = m(ht, 2);
  {
    var bt = (Z) => {
      var re = $g();
      _t(re, 21, () => n(Ee), (ve) => ve.dimension + " " + ve.value, (ve, H) => {
        var fe = Qg(), De = h(fe), Xe = h(De);
        q(() => {
          ie(fe, "aria-label", `Remove ${n(H).title ?? ""}: ${n(H).label ?? ""}`), B(Xe, n(H).label);
        }), X("click", fe, () => Oe(n(H))), k(ve, fe);
      }), k(Z, re);
    };
    Q(We, (Z) => {
      n(Ee).length && !g() && Z(bt);
    });
  }
  kn(at, (Z) => y(pe, Z), () => n(pe));
  var St = m(at, 2);
  let jt;
  var U = h(St);
  {
    var V = (Z) => {
      var re = sp(), ve = Je(re);
      wa(ve, () => "close", () => "Stop selecting", () => () => G()(!1));
      var H = m(ve, 2), fe = h(H);
      {
        var De = (Be) => {
          var qe = tp(), Fe = Je(qe), lt = h(Fe), dt = m(Fe, 2);
          {
            var ct = (gt) => {
              var Bt = ep(), Jt = h(Bt);
              q((Nt) => B(Jt, Nt), [() => ye(_().stacks, "stack")]), k(gt, Bt);
            };
            Q(dt, (gt) => {
              _().stacks && gt(ct);
            });
          }
          q((gt) => B(lt, gt), [() => ye(_().photos, "photo")]), k(Be, qe);
        }, Xe = (Be) => {
          var qe = np();
          k(Be, qe);
        };
        Q(fe, (Be) => {
          _().photos ? Be(De) : Be(Xe, -1);
        });
      }
      var Ye = m(H, 2);
      {
        var Ae = (Be) => {
          var qe = ap(), Fe = Je(qe), lt = m(Fe, 2);
          {
            var dt = (ct) => {
              var gt = rp();
              q(() => gt.disabled = ee()), X("click", gt, () => $()()), k(ct, gt);
            };
            Q(lt, (ct) => {
              $() && ct(dt);
            });
          }
          X("click", Fe, () => L()()), k(Be, qe);
        };
        Q(Ye, (Be) => {
          _().photos && Be(Ae);
        });
      }
      k(Z, re);
    }, ge = (Z) => {
      var re = op(), ve = Je(re);
      wa(ve, () => "close", () => "Back to all photos", () => () => C()());
      var H = m(ve, 2);
      wa(H, () => "back", () => "Previous day", () => () => D()(g().previous), () => !g().previous);
      var fe = m(H, 2);
      wa(fe, () => "next", () => "Next day", () => () => D()(g().next), () => !g().next);
      var De = m(fe, 2);
      a(De), k(Z, re);
    }, Ne = (Z) => {
      var re = lp(), ve = Je(re);
      r(ve, () => "filters", () => "filter", () => "Filters", () => n(Ee).length);
      var H = m(ve, 2);
      r(H, () => "sort", () => "sort", () => "Sort");
      var fe = m(H, 2);
      {
        var De = (Ae) => {
          r(Ae, () => "mix", () => "mix", () => "Style");
        };
        Q(fe, (Ae) => {
          S() && Ae(De);
        });
      }
      var Xe = m(fe, 2);
      a(Xe);
      var Ye = m(Xe, 2);
      wa(Ye, () => "select", () => "Select", () => () => G()(!0)), k(Z, re);
    };
    Q(U, (Z) => {
      n(Me) ? Z(V) : g() ? Z(ge, 1) : Z(Ne, -1);
    });
  }
  an(St, (Z) => sn?.(Z));
  var rt = m(St, 2);
  {
    var st = (Z) => {
      ns(Z, {
        label: "Filters",
        get from() {
          return n(oe);
        },
        children: (re, ve) => {
          var H = cp(), fe = Je(H), De = m(h(fe), 2);
          {
            var Xe = (Be) => {
              var qe = ip(), Fe = Je(qe), lt = h(Fe), dt = m(Fe, 2);
              q((ct) => B(lt, ct), [
                () => n(me) === null ? "" : ye(n(me), "photo")
              ]), X("click", dt, () => j()()), k(Be, qe);
            };
            Q(De, (Be) => {
              n(Ee).length && Be(Xe);
            });
          }
          var Ye = m(fe, 2), Ae = h(Ye);
          Vc(Ae, {
            get dimensions() {
              return n(Se);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), k(re, H);
        },
        $$slots: { default: !0 }
      });
    }, Ge = (Z) => {
      ns(Z, {
        label: "Sort",
        get from() {
          return n(oe);
        },
        children: (re, ve) => {
          var H = hp(), fe = m(Je(H), 2), De = h(fe);
          _t(De, 21, () => n(we), (qe) => qe.name, (qe, Fe) => {
            var lt = up();
            let dt;
            var ct = h(lt), gt = h(ct);
            q(() => {
              dt = je(lt, 1, "item svelte-cmxzsd", null, dt, { on: n(Fe) === n(ze) }), ie(lt, "aria-checked", n(Fe) === n(ze)), B(gt, n(Fe).name);
            }), X("click", lt, () => n(Fe) !== n(ze) && x()(n(Fe).ways[0].value)), k(qe, lt);
          });
          var Xe = m(De, 2);
          {
            var Ye = (qe) => {
              var Fe = dp(), lt = h(Fe);
              oi(lt, () => "Order", () => n(ze).ways, l, x), k(qe, Fe);
            };
            Q(Xe, (qe) => {
              n(ze) && qe(Ye);
            });
          }
          var Ae = m(Xe, 2);
          {
            var Be = (qe) => {
              var Fe = fp(), lt = m(h(Fe), 2);
              oi(lt, () => "Dates", () => _l, i, N), cr(3, Fe, () => Bg, () => ({ duration: 200 })), k(qe, Fe);
            };
            Q(Ae, (qe) => {
              i() !== null && qe(Be);
            });
          }
          k(re, H);
        },
        $$slots: { default: !0 }
      });
    }, O = (Z) => {
      ns(Z, {
        label: "Style",
        get from() {
          return n(oe);
        },
        children: (re, ve) => {
          var H = vp(), fe = h(H);
          Qc(fe, {
            get groups() {
              return S();
            },
            get mix() {
              return R();
            },
            get onmix() {
              return T();
            }
          }), k(re, H);
        },
        $$slots: { default: !0 }
      });
    }, he = (Z) => {
      ns(Z, {
        label: "Stacks",
        get from() {
          return n(oe);
        },
        children: (re, ve) => {
          var H = gp(), fe = h(H);
          {
            let De = /* @__PURE__ */ I(() => s()?.stacking), Xe = /* @__PURE__ */ I(() => !f() && u() !== null && u() === d());
            $c(fe, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(De);
              },
              get selected() {
                return _();
              },
              get none() {
                return n(Xe);
              },
              get onstack() {
                return P();
              }
            });
          }
          k(re, H);
        },
        $$slots: { default: !0 }
      });
    }, Te = (Z) => {
      ns(Z, {
        label: "Zoom",
        get from() {
          return n(oe);
        },
        slim: !0,
        children: (re, ve) => {
          Ug(re, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return Y();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    Q(rt, (Z) => {
      n(de) === "filters" ? Z(st) : n(de) === "sort" ? Z(Ge, 1) : n(de) === "mix" && S() ? Z(O, 2) : n(de) === "stacks" ? Z(he, 3) : n(de) === "zoom" && Z(Te, 4);
    });
  }
  q(
    (Z, re) => {
      ie(ut, "aria-busy", f()), wt = je(ut, 1, "svelte-cmxzsd", null, wt, { loading: f() }), B(Pe, Z), B(et, re), jt = je(St, 1, "glass pill svelte-cmxzsd", null, jt, { picking: n(Me) });
    },
    [
      () => g() ? Or(g().day, "short") : n(me) === null ? "Photos" : ye(n(me), "photo"),
      () => [
        g() ? n(me) !== null && ye(n(me), "photo") : n(K),
        n(le) > 0 && ye(n(le), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), k(e, ot), Rt();
}
Lt(["click"]);
const _p = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], li = "That photo is no longer in the library.", ii = "The file for that photo is not where it should be.", bp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": li,
  "/api/reveal 404": li,
  "/api/reveal 403": ii,
  "/api/reveal 409": ii
};
function wp(e, t = !1) {
  const r = String(e), [, a, s] = r.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (a) {
    const o = _p.find(([i]) => a.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: bp[`${a} ${s}`] ?? o, again: !1 };
    const l = t && r.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(r) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function yp(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function xp(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (P) => Math.sqrt(P) * 120, easing: l = yp } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var v = kp(e), f = e.clientWidth / r.width / v, g = e.clientHeight / r.height / v, w = t.left + t.width * u, _ = t.top + t.height * d, p = r.left + r.width * u, x = r.top + r.height * d, S = (w - p) * f, R = (_ - x) * g, T = t.width / r.width, N = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (P, Y) => {
      var j = Y * S, D = Y * R, C = P + Y * T, G = P + Y * N;
      return `transform: ${c} translate(${j}px, ${D}px) scale(${C}, ${G});`;
    }
  };
}
function kp(e) {
  if ("currentCSSZoom" in e)
    return (
      /** @type {number} */
      e.currentCSSZoom
    );
  for (var t = e, r = 1; t !== null; )
    r *= +getComputedStyle(t).zoom, t = /** @type {Element | null} */
    t.parentElement;
  return r;
}
function Sp(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Mp(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Ep(e) {
  return { action: "remove", photos: [e.s] };
}
function Tp(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Ap(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Rp = 25;
function ci(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = ho(o) * r;
    s + rn + l > t && (a.push([]), s = -rn), a.at(-1).push(l), s += rn + l;
  }
  return a;
}
function ui(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(ho)));
  const o = (d) => {
    const v = ci(e, t, d).length;
    return v * d + rn * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Rp && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = ci(e, t, a), i = (d) => d.reduce((v, f) => v + f, 0) + rn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (r - l.length * a - rn * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let f = c;
    return d.map((g) => {
      const w = {
        x: Math.round(f),
        y: Math.round(u + v * (a + rn)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return f += g + rn, w;
    });
  });
}
function di(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function zp(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const qs = [768, 1536], Pp = 0.9, zn = globalThis.document?.documentElement.dataset.hosted !== void 0, al = (e, t = zn) => t ? `/p/384/${e}` : `/t/${e}.webp`, Cp = (e, t = zn) => t ? `/p/160/${e}` : `/t/${e}.webp`, sa = (e) => qs.find((t) => e * Pp <= t) ?? qs[qs.length - 1], to = (e, t = 1 / 0, r = zn) => r ? `/p/${sa(t)}/${e}` : `/${sa(t) === qs[0] ? "m" : "d"}/${e}.webp`, Ao = (e) => {
  var t = Op();
  k(e, t);
};
var Op = /* @__PURE__ */ Dn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Lp = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Np = /* @__PURE__ */ A('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Ip = /* @__PURE__ */ A('<div class="picture svelte-5g1i2z"><!></div>'), Dp = /* @__PURE__ */ A('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Fp = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), jp = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Bp = /* @__PURE__ */ A("<div><!> <!></div>"), qp = /* @__PURE__ */ A('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Hp = /* @__PURE__ */ A('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Yp = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Up = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Kp = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), Wp = /* @__PURE__ */ A('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Gp(e, t) {
  At(t, !0);
  const r = (ae, Ce = Tt, Ue = Tt) => {
    var mt = Lp(), _e = Je(mt), Ht = m(_e, 2);
    let Wt;
    q(
      (Gt, Sn, Cn) => {
        ie(_e, "src", Gt), ie(Ht, "src", Sn), ie(Ht, "decoding", n(ce) >= 0 ? "sync" : "async"), Wt = je(Ht, 1, "svelte-5g1i2z", null, Wt, Cn);
      },
      [
        () => al(Ce().s),
        () => to(Ce().s, Math.max(Ue().w, Ue().h) * devicePixelRatio),
        () => ({ loaded: n($).has(Ce().id) })
      ]
    ), Ft("load", Ht, () => y($, new Set(n($)).add(Ce().id), !0)), k(ae, mt);
  };
  let a = J(t, "frames", 19, () => []), s = J(t, "cover", 3, null), o = J(t, "origin", 3, null), l = J(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = J(t, "caption", 3, async () => null), c = J(t, "onsameday", 3, null), u = J(t, "name", 3, null), d = J(t, "onfix", 3, () => {
  }), v = J(t, "fixing", 3, !1), f = J(t, "still", 3, !1), g = J(t, "back", 3, !1), w = J(t, "forward", 3, !1), _ = J(t, "onstep", 3, () => {
  }), p = J(t, "onreveal", 3, null), x = J(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ te(Ct(document.documentElement.clientWidth)), R = /* @__PURE__ */ te(Ct(document.documentElement.clientHeight));
  const T = 84, N = 44, P = /* @__PURE__ */ I(() => n(S) < 640), Y = /* @__PURE__ */ I(() => n(P) ? 64 : 28), j = /* @__PURE__ */ I(() => n(P) ? 12 : 72), D = /* @__PURE__ */ I(() => a().length > 1), C = /* @__PURE__ */ I(() => n(D) ? `${a().length} photos in this stack` : "One photo"), G = /* @__PURE__ */ I(() => a().findIndex((ae) => ae.id === s()));
  let L = /* @__PURE__ */ te(null), $ = /* @__PURE__ */ te(Ct(/* @__PURE__ */ new Set()));
  const ee = /* @__PURE__ */ I(() => Math.max(0, n(S) - n(j) * 2)), xe = /* @__PURE__ */ I(() => Math.max(0, n(R) - n(Y) - T)), de = /* @__PURE__ */ I(() => ui(a(), n(ee), n(xe)));
  let oe = /* @__PURE__ */ te(null);
  const ce = /* @__PURE__ */ I(() => zp(a(), n(oe))), pe = /* @__PURE__ */ I(() => n(de).map((ae, Ce) => Ce === n(ce) ? ui([a()[Ce]], n(ee), n(xe))[0] : ae)), ke = /* @__PURE__ */ I(() => n(ce) >= 0 ? `${n(ce) + 1} of ${a().length}` : `${a().length} photos`), ne = /* @__PURE__ */ I(() => a()[n(ce) >= 0 ? n(ce) : Math.max(0, n(G))]);
  function me(ae, Ce, Ue) {
    const mt = ae.id === s() || Ue === n(ce) ? o() : l().get(ae.id);
    return mt ? di(
      {
        x: mt.left - n(j),
        y: mt.top - n(Se) - n(Y),
        w: mt.width,
        h: mt.height
      },
      Ce
    ) : null;
  }
  let le = window.scrollY, Se = /* @__PURE__ */ te(0);
  Ot(() => {
    o(), le = window.scrollY;
  });
  let Ee = /* @__PURE__ */ te(null);
  const Me = /* @__PURE__ */ I(() => n(ne)?.id);
  Ot(() => {
    const ae = n(Me);
    let Ce = !0;
    const Ue = setTimeout(
      async () => {
        const mt = await i()(ae);
        Ce && y(Ee, mt, !0);
      },
      90
    );
    return () => {
      Ce = !1, clearTimeout(Ue);
    };
  });
  const ye = 220, Ie = 110, Le = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let we = /* @__PURE__ */ te(null), ze = null, K = 0;
  const Oe = (ae) => n(L)?.querySelectorAll(".frame")[ae];
  function Qe() {
    ze?.cancel(), ze = null, y(we, null);
  }
  async function it(ae, Ce) {
    const Ue = n(L).querySelector(".frames").getBoundingClientRect(), mt = Oe(ae).getBoundingClientRect();
    if (Qe(), y(oe, Ce, !0), Le() || (y(we, a()[ae].id, !0), await Xr(), !n(
      L
      // closed meanwhile
    ))) return;
    const _e = {
      x: mt.left - Ue.left,
      y: mt.top - Ue.top,
      w: mt.width,
      h: mt.height
    }, Ht = Oe(ae)?.animate({ transform: [di(_e, n(pe)[ae]) ?? "none", "none"] }, {
      duration: ye,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Ht) return Qe();
    ze = Ht, Ht.onfinish = () => ze === Ht && Qe();
  }
  let Ve = !1;
  function Ke(ae, Ce) {
    n(et) || (Ve = Ce, it(ae, { id: a()[ae].id, at: ae }), n(L).focus({ preventScroll: !0 }));
  }
  async function tt() {
    const ae = n(ce);
    await it(ae, null), Ve && n(L) && Oe(ae)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function ot(ae) {
    const Ce = n(ce) + ae;
    Ce < 0 || Ce >= a().length || (Qe(), y(oe, { id: a()[Ce].id, at: Ce }, !0));
  }
  Ot(() => {
    n(ce), a().length < 2 && y(oe, null), Xr().then(() => {
      document.activeElement === document.body && n(L)?.focus({ preventScroll: !0 });
    });
  });
  const at = 1600;
  let ut = /* @__PURE__ */ te(!1), wt = 0;
  function Pe() {
    y(ut, !1), clearTimeout(wt), wt = setTimeout(() => y(ut, !0), at);
  }
  const He = 220;
  let et = /* @__PURE__ */ te(!1), ht = 0;
  function $e() {
    n(et) || (Qe(), y(Se, window.scrollY - le), y(et, !0), ht = setTimeout(x(), He));
  }
  function We(ae, Ce = !1) {
    if (n(et)) return;
    if (n(ce) < 0) {
      _()(ae, Ce);
      return;
    }
    const Ue = performance.now();
    Ce && Ue - K < Ie || (K = Ue, ot(ae));
  }
  function bt(ae) {
    const Ce = [...n(L).querySelectorAll("button:not(:disabled)")].filter((_e) => _e.checkVisibility({ visibilityProperty: !0 })), Ue = Ce.indexOf(document.activeElement), mt = Ue >= 0 || document.activeElement === n(L);
    (ae.shiftKey ? Ue > 0 : mt && Ue < Ce.length - 1) || (ae.preventDefault(), Ce.at(ae.shiftKey ? -1 : 0)?.focus());
  }
  function St(ae) {
    if (!(ae.altKey || ae.ctrlKey || ae.metaKey)) {
      if (ae.key === "Tab") {
        bt(ae);
        return;
      }
      if (ae.key === "Escape") {
        n(ce) >= 0 && !n(et) ? tt() : $e();
        return;
      }
      if ((ae.key === "Enter" || ae.key === " ") && ae.target === n(L)) {
        if (ae.preventDefault(), ae.repeat || !n(D)) return;
        n(ce) >= 0 ? tt() : Ke(Math.max(0, n(G)), !1);
        return;
      }
      ae.key !== "ArrowLeft" && ae.key !== "ArrowRight" || (ae.preventDefault(), We(ae.key === "ArrowLeft" ? -1 : 1, ae.repeat));
    }
  }
  function jt(ae) {
    ae.button !== 0 || !n(L).contains(ae.target) || ae.target.closest(".frame, .lane, .actions") || $e();
  }
  bn(() => (n(L)?.focus(), Pe(), () => {
    ze?.cancel(), clearTimeout(wt), clearTimeout(ht);
  }));
  var U = Wp();
  Ft("keydown", dn, St), Ft("pointerdown", dn, jt), Ft("pointermove", dn, Pe);
  let V;
  It(U, "", {}, { "--leave": "220ms" });
  var ge = h(U);
  let Ne, rt;
  _t(ge, 31, a, (ae) => ae.id, (ae, Ce, Ue) => {
    var mt = Bp();
    let _e, Ht;
    var Wt = h(mt);
    {
      var Gt = (wn) => {
        var tn = Np(), ur = h(tn);
        r(ur, () => n(Ce), () => n(pe)[n(Ue)]), q(() => ie(tn, "aria-label", n(Ue) === n(ce) ? "Back to the whole stack" : `Enlarge photo ${n(Ue) + 1} of ${a().length}${n(Ue) === n(G) ? ", the cover" : ""}`)), X("click", tn, (er) => n(Ue) === n(ce) ? tt() : Ke(n(Ue), er.detail === 0)), k(wn, tn);
      }, Sn = (wn) => {
        var tn = Ip(), ur = h(tn);
        r(ur, () => n(Ce), () => n(pe)[n(Ue)]), k(wn, tn);
      };
      Q(Wt, (wn) => {
        n(D) ? wn(Gt) : wn(Sn, -1);
      });
    }
    var Cn = m(Wt, 2);
    {
      var jr = (wn) => {
        var tn = jp();
        let ur;
        var er = h(tn);
        {
          var Zr = (tr) => {
            var Mn = Dp(), Br = h(Mn);
            Ao(Br), k(tr, Mn);
          }, Ba = (tr) => {
            var Mn = Fp(), Br = h(Mn);
            Ao(Br), X("click", Mn, () => d()("cover", n(Ce))), k(tr, Mn);
          };
          Q(er, (tr) => {
            n(Ue) === n(G) ? tr(Zr) : tr(Ba, -1);
          });
        }
        var qa = m(er, 2);
        q(() => ur = je(tn, 1, "tools svelte-5g1i2z", null, ur, {
          small: n(pe)[n(Ue)].w < 264,
          tiny: n(pe)[n(Ue)].w < 130
        })), X("click", qa, () => d()("remove", n(Ce))), k(wn, tn);
      };
      Q(Cn, (wn) => {
        n(D) && u() && wn(jr);
      });
    }
    q(
      (wn, tn) => {
        _e = je(mt, 1, "frame svelte-5g1i2z", null, _e, wn), Ht = It(mt, "", Ht, tn);
      },
      [
        () => ({
          cover: n(Ue) === n(G),
          large: n(Ue) === n(ce),
          top: n(Ce).id === n(we),
          flies: n(Ue) === n(G) || l().has(n(Ce).id) || n(et) && n(Ue) === n(ce)
        }),
        () => ({
          left: `${n(pe)[n(Ue)].x ?? ""}px`,
          top: `${n(pe)[n(Ue)].y ?? ""}px`,
          width: `${n(pe)[n(Ue)].w ?? ""}px`,
          height: `${n(pe)[n(Ue)].h ?? ""}px`,
          "--flight": me(n(Ce), n(pe)[n(Ue)], n(Ue))
        })
      ]
    ), Vd(mt, () => xp, () => ({ duration: n(ce) >= 0 || Le() ? 0 : 220 })), k(ae, mt);
  });
  var st = m(ge, 2);
  let Ge;
  var O = h(st);
  {
    var he = (ae) => {
      var Ce = qp(), Ue = h(Ce);
      q(() => B(Ue, n(ke))), k(ae, Ce);
    };
    Q(O, (ae) => {
      n(D) && ae(he);
    });
  }
  var Te = m(O, 2), Z = h(Te), re = m(Te, 2);
  {
    var ve = (ae) => {
      var Ce = Hp(), Ue = Je(Ce);
      let mt;
      var _e = h(Ue);
      Ao(_e);
      var Ht = m(_e, 1, !0), Wt = m(Ue, 2), Gt = h(Wt);
      q(() => {
        mt = je(Ue, 1, "crown svelte-5g1i2z", null, mt, { on: n(ce) === n(G) }), ie(Ue, "aria-disabled", n(ce) === n(G)), B(Ht, n(ce) === n(G) ? "Cover" : "Make cover"), B(Gt, n(P) ? "Take out" : "Take out of stack");
      }), X("click", Ue, () => n(ce) !== n(G) && d()("cover", n(ne))), X("click", Wt, () => d()("remove", n(ne))), k(ae, Ce);
    }, H = (ae) => {
      var Ce = Yp(), Ue = m(h(Ce)), mt = h(Ue);
      q(
        (_e) => {
          Ce.disabled = !n(Ee)?.day, B(mt, _e);
        },
        [() => n(Ee)?.day ? yt(n(Ee).count) : ""]
      ), X("click", Ce, () => c()(s())), k(ae, Ce);
    };
    Q(re, (ae) => {
      n(ce) >= 0 && u() ? ae(ve) : c() && ae(H, 1);
    });
  }
  var fe = m(re, 2);
  {
    var De = (ae) => {
      var Ce = Up();
      q(() => ie(Ce, "title", n(D) && n(ce) < 0 ? "Show the cover in its folder" : null)), X("click", Ce, () => p()(n(ne))), k(ae, Ce);
    };
    Q(fe, (ae) => {
      p() && !(n(P) && n(ce) >= 0) && ae(De);
    });
  }
  var Xe = m(fe, 2);
  {
    var Ye = (ae) => {
      var Ce = Kp(), Ue = h(Ce);
      q(() => B(Ue, n(D) ? "Reset stack" : "Put back in stack")), X("click", Ce, () => d()("reset")), k(ae, Ce);
    }, Ae = /* @__PURE__ */ I(() => n(ce) < 0 && u() && (n(D) || Ap(u())));
    Q(Xe, (ae) => {
      n(Ae) && ae(Ye);
    });
  }
  an(st, (ae) => sn?.(ae));
  var Be = m(st, 2);
  let qe, Fe;
  var lt = h(Be);
  an(lt, (ae) => sn?.(ae));
  var dt = m(Be, 2);
  let ct, gt;
  var Bt = h(dt);
  an(Bt, (ae) => sn?.(ae));
  var Jt = m(dt, 2);
  let Nt;
  var Vt = h(Jt);
  an(Vt, (ae) => sn?.(ae)), kn(U, (ae) => y(L, ae), () => n(L)), q(
    (ae) => {
      V = je(U, 1, "glass pane svelte-5g1i2z", null, V, {
        resting: n(ut),
        leaving: n(et),
        still: f(),
        fixing: v()
      }), ie(U, "aria-label", n(C)), Ne = je(ge, 1, "frames svelte-5g1i2z", null, Ne, { one: n(ce) >= 0, moving: n(we) !== null }), rt = It(ge, "", rt, { inset: `${n(Y) ?? ""}px ${n(j) ?? ""}px 84px` }), Ge = je(st, 1, "glass actions svelte-5g1i2z", null, Ge, { narrow: n(P) }), B(Z, ae), qe = je(Be, 1, "lane svelte-5g1i2z", null, qe, { narrow: n(P) }), Fe = It(Be, "", Fe, {
        width: "44px",
        left: `${(n(P) ? n(j) : (n(j) - N) / 2) ?? ""}px`
      }), ie(lt, "title", `${n(ce) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ie(lt, "aria-label", n(ce) >= 0 ? "Previous in this stack" : "Previous"), lt.disabled = n(ce) >= 0 ? n(ce) === 0 : !g(), ct = je(dt, 1, "lane svelte-5g1i2z", null, ct, { narrow: n(P) }), gt = It(dt, "", gt, {
        width: "44px",
        right: `${(n(P) ? n(j) : (n(j) - N) / 2) ?? ""}px`
      }), ie(Bt, "title", `${n(ce) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ie(Bt, "aria-label", n(ce) >= 0 ? "Next in this stack" : "Next"), Bt.disabled = n(ce) >= 0 ? n(ce) === a().length - 1 : !w(), Nt = It(Jt, "", Nt, {
        width: "44px",
        right: `${(n(P) ? n(j) : (n(j) - N) / 2) ?? ""}px`
      }), ie(Vt, "title", n(ce) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Ee)?.day ? Or(n(Ee).day, n(P) ? "short" : "long") : ""
    ]
  ), X("click", lt, () => We(-1)), X("click", Bt, () => We(1)), X("click", Vt, $e), Vr(U, "clientWidth", (ae) => y(S, ae)), Vr(U, "clientHeight", (ae) => y(R, ae)), k(e, U), Rt();
}
Lt(["click"]);
var Xp = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), Vp = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), Zp = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Jp = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Qp(e, t) {
  At(t, !0);
  let r = /* @__PURE__ */ te(null), a = /* @__PURE__ */ te(!1), s = /* @__PURE__ */ te(null);
  async function o() {
    y(a, !0), y(s, null);
    try {
      y(r, await Kt.probe(), !0);
    } catch (f) {
      y(s, String(f), !0);
    } finally {
      y(a, !1);
    }
  }
  var l = Jp(), i = h(l), c = h(i), u = m(i, 2);
  {
    var d = (f) => {
      var g = Xp(), w = h(g);
      q(() => B(w, n(s))), k(f, g);
    }, v = (f) => {
      var g = Zn(), w = Je(g);
      {
        var _ = (x) => {
          var S = Vp(), R = h(S);
          q(
            (T) => B(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${T ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), k(x, S);
        }, p = (x) => {
          var S = Zp(), R = h(S), T = h(R), N = m(R, 2), P = h(N);
          q(
            (Y) => {
              B(T, Y), B(P, n(r).command);
            },
            [() => yt(n(r).worklist)]
          ), k(x, S);
        };
        Q(w, (x) => {
          n(r).worklist === 0 ? x(_) : x(p, -1);
        });
      }
      k(f, g);
    };
    Q(u, (f) => {
      n(s) ? f(d) : n(r) && f(v, 1);
    });
  }
  q(() => {
    i.disabled = n(a), B(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), X("click", i, o), k(e, l), Rt();
}
Lt(["click"]);
var $p = /* @__PURE__ */ A("<button> </button>"), e1 = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), t1 = /* @__PURE__ */ A('<p class="muted svelte-1xjbga"> </p>'), n1 = /* @__PURE__ */ Dn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), r1 = /* @__PURE__ */ Dn('<path d="m4 4 8 8M12 4l-8 8"></path>'), a1 = /* @__PURE__ */ Dn('<circle cx="8" cy="8"></circle>'), s1 = /* @__PURE__ */ A('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), o1 = /* @__PURE__ */ A('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), l1 = /* @__PURE__ */ A(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), i1 = /* @__PURE__ */ A('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function c1(e, t) {
  At(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ te(null), s = /* @__PURE__ */ te(!1), o = /* @__PURE__ */ te(null), l = /* @__PURE__ */ te(null), i = /* @__PURE__ */ te(null);
  const c = /* @__PURE__ */ I(() => n(a)?.state === "running"), u = /* @__PURE__ */ I(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ I(() => n(a)?.steps.find((le) => le.state === "failed"));
  Ot(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const le = await Kt.rebuildStatus();
      y(a, le, !0), y(o, null), le.state === "done" && le.started_at !== n(i) && (y(i, le.started_at, !0), t.oncomplete?.());
    } catch (le) {
      y(o, String(le), !0);
    }
  }
  bn(() => {
    v();
  }), Ot(() => {
    if (!n(c)) return;
    const le = setInterval(v, 700);
    return () => clearInterval(le);
  });
  async function f() {
    y(s, !0), y(o, null);
    try {
      y(a, await Kt.rebuild(), !0);
    } catch (le) {
      y(o, String(le), !0);
    }
  }
  var g = i1(), w = Je(g), _ = h(w), p = h(_), x = m(_, 2);
  {
    var S = (le) => {
      var Se = $p();
      let Ee;
      var Me = h(Se);
      q(() => {
        Ee = je(Se, 1, "link svelte-1xjbga", null, Ee, { bad: n(a).state === "failed" }), B(Me, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", Se, () => y(s, !0)), k(le, Se);
    };
    Q(x, (le) => {
      n(a) && n(a).state !== "idle" && le(S);
    });
  }
  var R = m(w, 2), T = h(R), N = h(T), P = h(N), Y = m(N, 2);
  {
    var j = (le) => {
      var Se = e1(), Ee = h(Se);
      q(() => B(Ee, n(o))), k(le, Se);
    };
    Q(Y, (le) => {
      n(o) && le(j);
    });
  }
  var D = m(Y, 2), C = h(D);
  {
    var G = (le) => {
      var Se = fn();
      q(() => B(Se, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), k(le, Se);
    }, L = (le) => {
      var Se = fn("The grid now matches your rules.");
      k(le, Se);
    }, $ = (le) => {
      var Se = fn("This can take a few minutes. You can close this and it carries on.");
      k(le, Se);
    };
    Q(C, (le) => {
      n(a)?.state === "failed" ? le(G) : n(a)?.state === "done" ? le(L, 1) : n(c) && le($, 2);
    });
  }
  var ee = m(D, 2);
  {
    var xe = (le) => {
      var Se = t1(), Ee = h(Se);
      q(() => B(Ee, n(a).error)), k(le, Se);
    };
    Q(ee, (le) => {
      n(a)?.state === "failed" && le(xe);
    });
  }
  var de = m(ee, 2);
  _t(de, 21, () => n(a)?.steps ?? [], ar, (le, Se) => {
    var Ee = o1(), Me = h(Ee), ye = h(Me), Ie = h(ye);
    {
      var Le = (at) => {
        var ut = n1();
        k(at, ut);
      }, we = (at) => {
        var ut = r1();
        k(at, ut);
      }, ze = (at) => {
        var ut = a1();
        q(() => ie(ut, "r", n(Se).state === "running" ? 4 : 2)), k(at, ut);
      };
      Q(Ie, (at) => {
        n(Se).state === "done" ? at(Le) : n(Se).state === "failed" ? at(we, 1) : at(ze, -1);
      });
    }
    var K = m(Me, 2), Oe = h(K), Qe = m(Oe), it = h(Qe), Ve = m(K, 2), Ke = h(Ve), tt = m(Ve, 2);
    {
      var ot = (at) => {
        var ut = s1(), wt = m(h(ut), 2), Pe = h(wt);
        q(
          (He) => {
            ut.open = n(Se).state === "failed", B(Pe, He);
          },
          [() => n(Se).log.join(`
`)]
        ), k(at, ut);
      };
      Q(tt, (at) => {
        n(Se).log.length && at(ot);
      });
    }
    q(() => {
      je(Ee, 1, co(n(Se).state), "svelte-1xjbga"), B(Oe, r[n(Se).name] ?? n(Se).name), B(it, `, ${n(Se).state ?? ""}`), B(Ke, n(Se).seconds === null ? "" : n(Se).seconds + " s");
    }), k(le, Ee);
  });
  var oe = m(de, 2);
  {
    var ce = (le) => {
      var Se = l1(), Ee = m(h(Se), 6), Me = h(Ee);
      q(() => B(Me, `python -m photolib.restore_state ${n(u) ?? ""}`)), k(le, Se);
    };
    Q(oe, (le) => {
      n(u) && le(ce);
    });
  }
  var pe = m(oe, 2), ke = h(pe), ne = h(ke), me = m(ke, 2);
  $i(me), kn(R, (le) => y(l, le), () => n(l)), q(() => {
    _.disabled = n(c), B(p, n(c) ? "Applying…" : "Apply to grid"), B(P, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), B(ne, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), X("click", _, f), Ft("close", R, () => y(s, !1)), X("click", R, (le) => le.target === n(l) && y(s, !1)), X("click", me, () => y(s, !1)), k(e, g), Rt();
}
Lt(["click"]);
var u1 = /* @__PURE__ */ A('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), fi = /* @__PURE__ */ A("<option> </option>"), d1 = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), f1 = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function h1(e, t) {
  At(t, !0);
  let r = J(t, "candidate", 3, null), a = J(t, "saving", 3, !1), s = J(t, "counts", 3, null), o = J(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ I(() => r() ? i[r().column] ?? ["="] : ["="]), f = /* @__PURE__ */ I(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ I(() => (r()?.decision ?? "exclude") === "exclude"), w = /* @__PURE__ */ I(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const T = s().candidate_excluded_paths - s().excluded_paths, N = Hn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!T) return "Changes nothing with your current rules.";
    const P = `${yt(Math.abs(T))} ${Math.abs(T) === 1 ? "file" : "files"} (${N})`;
    return T > 0 ? `Excludes ${P} more.` : `Brings back ${P}.`;
  });
  function _(T, N) {
    const P = { ...r(), [T]: N };
    if (T === "column") {
      const Y = i[N] ?? ["="];
      Y.includes(P.op) || (P.op = Y[0]), P.value = d.has(N) ? 0 : "";
    }
    T === "op" && N === "is null" && (P.value = null), T === "value" && d.has(P.column) && (P.value = Number(N) || 0), t.onedit(P);
  }
  var p = Zn(), x = Je(p);
  {
    var S = (T) => {
      var N = u1(), P = h(N), Y = h(P), j = m(P, 2);
      q((D) => B(Y, `Showing ${D ?? ""}.`), [() => Qs(r()).toLowerCase()]), X("click", j, function(...D) {
        t.onclear?.apply(this, D);
      }), k(T, N);
    }, R = (T) => {
      var N = f1(), P = h(N), Y = h(P), j = h(Y);
      j.value = j.__value = "exclude";
      var D = m(j);
      D.value = D.__value = "include";
      var C;
      Cs(Y);
      var G = m(Y, 2);
      _t(G, 21, () => l, ar, (we, ze) => {
        var K = fi(), Oe = h(K), Qe = {};
        q(() => {
          B(Oe, c[n(ze)]), Qe !== (Qe = n(ze)) && (K.value = (K.__value = n(ze)) ?? "");
        }), k(we, K);
      });
      var L;
      Cs(G);
      var $ = m(G, 2);
      _t($, 21, () => n(v), ar, (we, ze) => {
        var K = fi(), Oe = h(K), Qe = {};
        q(() => {
          B(Oe, u[n(ze)]), Qe !== (Qe = n(ze)) && (K.value = (K.__value = n(ze)) ?? "");
        }), k(we, K);
      });
      var ee;
      Cs($);
      var xe = m($, 2);
      {
        var de = (we) => {
          var ze = d1();
          q(() => Rr(ze, r().value ?? "")), X("input", ze, (K) => _("value", K.currentTarget.value)), k(we, ze);
        };
        Q(xe, (we) => {
          n(f) && we(de);
        });
      }
      var oe = m(xe, 2), ce = h(oe);
      ce.value = ce.__value = "end";
      var pe = m(ce);
      pe.value = pe.__value = "0";
      var ke;
      Cs(oe);
      var ne = m(P, 2), me = h(ne), le = h(me), Se = h(le), Ee = m(le, 2), Me = h(Ee), ye = m(me, 2), Ie = h(ye), Le = m(ye, 2);
      q(
        (we, ze, K) => {
          C !== (C = r().decision ?? "exclude") && (Y.value = (Y.__value = r().decision ?? "exclude") ?? "", os(Y, r().decision ?? "exclude")), L !== (L = r().column) && (G.value = (G.__value = r().column) ?? "", os(G, r().column)), ee !== (ee = r().op) && ($.value = ($.__value = r().op) ?? "", os($, r().op)), ke !== (ke = we) && (oe.value = (oe.__value = we) ?? "", os(oe, we)), B(Se, n(w)), ie(Ee, "title", ze), B(Me, K), ye.disabled = a(), B(Ie, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => gv(r()),
          () => Qs(r())
        ]
      ), X("change", Y, (we) => _("decision", we.currentTarget.value)), X("change", G, (we) => _("column", we.currentTarget.value)), X("change", $, (we) => _("op", we.currentTarget.value)), X("change", oe, (we) => _("at", we.currentTarget.value)), X("click", ye, function(...we) {
        t.onconfirm?.apply(this, we);
      }), X("click", Le, function(...we) {
        t.onclear?.apply(this, we);
      }), k(T, N);
    };
    Q(x, (T) => {
      r() && t.screen.rule === !1 ? T(S) : r() && T(R, 1);
    });
  }
  k(e, p), Rt();
}
Lt(["click", "change", "input"]);
var v1 = /* @__PURE__ */ A('<span class="svelte-aof9c2"> </span>'), g1 = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), p1 = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), m1 = /* @__PURE__ */ A('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function _1(e, t) {
  At(t, !0);
  let r = J(t, "rules", 19, () => []), a = J(t, "unmatched", 3, null), s = J(t, "busy", 3, !1);
  var o = m1(), l = h(o), i = m(h(l));
  {
    var c = (_) => {
      var p = v1(), x = h(p);
      q(() => B(x, r().length)), k(_, p);
    };
    Q(i, (_) => {
      r().length && _(c);
    });
  }
  var u = m(l, 2), d = h(u), v = m(u, 2), f = h(v);
  _t(f, 19, r, (_) => _.id, (_, p, x) => {
    var S = g1(), R = h(S), T = h(R), N = m(R, 2), P = h(N), Y = m(N, 2);
    let j;
    var D = h(Y), C = m(Y, 2), G = h(C), L = m(C, 2), $ = h(L), ee = m($, 2), xe = m(ee, 2);
    q(
      (de, oe, ce) => {
        B(T, n(x) + 1), ie(N, "title", n(p).predicate), B(P, de), j = je(Y, 1, "dec svelte-aof9c2", null, j, { exclude: n(p).decision === "exclude" }), B(D, n(p).decision === "exclude" ? "Exclude" : "Keep"), B(G, `${oe ?? ""} files · ${ce ?? ""}`), $.disabled = s() || n(x) === 0, ie($, "aria-label", `Move rule ${n(x) + 1} up`), ee.disabled = s() || n(x) === r().length - 1, ie(ee, "aria-label", `Move rule ${n(x) + 1} down`), xe.disabled = s(), ie(xe, "aria-label", `Delete rule ${n(x) + 1}`);
      },
      [
        () => Qs(n(p).term),
        () => yt(n(p).paths),
        () => Hn(n(p).bytes)
      ]
    ), X("click", $, () => t.onmove(n(p), n(x) - 1)), X("click", ee, () => t.onmove(n(p), n(x) + 1)), X("click", xe, () => t.ondelete(n(p))), k(_, S);
  });
  var g = m(f, 2);
  {
    var w = (_) => {
      var p = p1(), x = m(h(p), 6), S = h(x);
      q((R, T) => B(S, `${R ?? ""} files · ${T ?? ""}`), [
        () => yt(a().paths),
        () => Hn(a().bytes)
      ]), k(_, p);
    };
    Q(g, (_) => {
      a() && _(w);
    });
  }
  q(() => B(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), k(e, o), Rt();
}
Lt(["click"]);
function no(e) {
  return e.k ?? e.s;
}
function ya(e) {
  const t = e.m ?? [e];
  return {
    key: no(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function b1(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || w1(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function w1(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function hi(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function Ro(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function y1(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function x1(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${ou(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function ou(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function k1(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return x1(e) + `
` + r;
}
function S1() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, v, f = null, g = !1, w = ja) {
      (!(u === a && d === s && f === o && g === l && w === i) || c[0] !== e[0] || c.length < r) && (t = [], r = 0, a = u, s = d, o = f, l = g, i = w), e = c, !(a <= 0) && (r = nl(t, e, r, a, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = xn(t, c, c);
      return u ? Pr(e, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[lu(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = xn(t, c, c);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < c ? t[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, v) => M1({ rows: t, items: e, width: a, look: s }, c, u, d, v)
  };
}
function lu(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function M1({ rows: e, items: t, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = lu(e, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, p(e[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, p(e[d].top + l));
  else return null;
  const f = Lr(e[d], t, r, a)[s - e[d].from], g = i ?? f.x + f.w / 2;
  if (v < 0 || v >= e.length) return { at: s, goal: g };
  const w = (x) => Math.max(x.x - g, g - x.x - x.w, 0);
  return { at: Lr(e[v], t, r, a).reduce(
    (x, S) => w(S) < w(x) ? S : x
  ).index, goal: g };
  function p(x) {
    return xn(e, x, x)[0];
  }
}
function E1(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: _, top: p }, x) => {
    if (!_) return;
    const S = _.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: _, top: p, end: Math.max(p, Math.min(t, e[x + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((_) => _.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((r - i * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, r / i));
  const v = d ? s.find((_) => _.year === a) ?? s[0] : null, f = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((r - f) / 2));
  return { rungs: s.map((_) => {
    const p = { year: _.year, y: g, tall: u + (_ === v ? 12 * c : 0), slots: Array(12).fill(null) }, x = _ === v ? c : Math.max(0, u - c) / 12;
    for (const S of _.held) {
      const R = Number(S.day.slice(5, 7)) - 1, T = l ? 11 - R : R;
      p.slots[T] = { ...S, y: g + c + T * x, tall: x };
    }
    return g += p.tall, p;
  }), pitch: c, named: d, newest: l };
}
function zo({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var T1 = /* @__PURE__ */ A("<b> </b>"), A1 = /* @__PURE__ */ A("<div><span> </span> <!></div>"), R1 = /* @__PURE__ */ A('<div role="presentation" aria-hidden="true"></div>');
function z1(e, t) {
  At(t, !0);
  let r = J(t, "months", 19, () => []), a = J(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ te(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ te(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ te(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ te(!1), u = /* @__PURE__ */ te(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ te(
    null
    // the year that is open
  );
  const v = /* @__PURE__ */ I(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), f = /* @__PURE__ */ I(() => E1(r(), n(v), n(l), n(d))), g = /* @__PURE__ */ I(() => n(f).rungs), w = /* @__PURE__ */ I(() => n(i) === null || !n(g).length ? null : zo(n(f), n(i))), _ = /* @__PURE__ */ I(() => {
    const G = Array.from({ length: 12 }, (L, $) => gf(`2001-${String($ + 1).padStart(2, "0")}-01`).name[0]);
    return n(f).newest ? G.reverse() : G;
  });
  Ot(() => {
    const G = n(o)?.slice(0, 4);
    if (n(c) || !G) return;
    const L = setTimeout(() => y(d, G, !0), s);
    return () => clearTimeout(L);
  });
  let p = null;
  Ot(() => {
    a() || !r().length || (p = null, nn(S));
  });
  function x({ day: G, top: L }) {
    window.scrollTo(0, L), p = { day: G, y: window.scrollY }, S();
  }
  function S() {
    p?.y !== window.scrollY && (p = null);
    const G = p ? p.day : t.dayAt(window.scrollY);
    G !== void 0 && G?.slice(0, 7) !== n(o)?.slice(0, 7) && y(o, G, !0), n(o) && y(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Ot(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), bn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (G) => Math.max(0, Math.min(n(l), G.clientY - G.currentTarget.getBoundingClientRect().top));
  function T(G) {
    G.button !== 0 || !n(g).length || (G.preventDefault(), G.currentTarget.setPointerCapture(G.pointerId), y(c, !0), y(i, R(G), !0), x(zo(n(f), n(i))));
  }
  function N(G) {
    const L = n(i);
    y(i, R(G), !0), n(c) && n(i) !== L && x(zo(n(f), n(i)));
  }
  function P(G) {
    y(c, !1), y(i, null), G.pointerType !== "mouse" && y(u, !1);
  }
  function Y() {
    n(c) || (y(u, !1), y(i, null));
  }
  var j = R1();
  let D, C;
  _t(j, 21, () => r().length > 1 ? n(g) : [], (G) => G.year, (G, L) => {
    const $ = /* @__PURE__ */ I(() => n(o)?.startsWith(n(L).year));
    var ee = A1();
    let xe, de;
    var oe = h(ee);
    let ce;
    var pe = h(oe), ke = m(oe, 2);
    _t(ke, 17, () => n(L).slots, ar, (ne, me, le) => {
      var Se = T1();
      let Ee;
      It(Se, "", {}, { "--slot": le + 1 });
      var Me = h(Se);
      q(
        (ye) => {
          Ee = je(Se, 1, "svelte-13u5rpl", null, Ee, ye), B(Me, n(me) ? n(_)[le] : "");
        },
        [
          () => ({
            none: !n(me),
            here: n($) && n(me)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(me) && n(me).day === n(w)?.day
          })
        ]
      ), k(ne, Se);
    }), q(
      (ne, me) => {
        xe = je(ee, 1, "rung svelte-13u5rpl", null, xe, { open: n(f).named && n(L).year === n(d) }), de = It(ee, "", de, { "--y": `${n(L).y ?? ""}px` }), ce = je(oe, 1, "svelte-13u5rpl", null, ce, ne), B(pe, me);
      },
      [
        () => ({
          here: n($),
          aim: n(w)?.day.startsWith(n(L).year)
        }),
        () => n(L).year.slice(2)
      ]
    ), k(G, ee);
  }), q(() => {
    D = je(j, 1, "edge svelte-13u5rpl", null, D, { using: n(u) }), ie(j, "hidden", a()), C = It(j, "", C, { "--pitch": `${n(f).pitch ?? ""}px` });
  }), Ft("pointerenter", j, () => y(u, !0)), X("pointerdown", j, T), X("pointermove", j, N), X("pointerup", j, P), Ft("pointercancel", j, P), Ft("pointerleave", j, Y), Vr(j, "clientHeight", (G) => y(l, G)), k(e, j), Rt();
}
Lt(["pointerdown", "pointermove", "pointerup"]);
const P1 = 1.35, C1 = 1.55, O1 = 1.1, L1 = 25, N1 = 15;
function I1({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? L1 : N1, l = a / 1e3, i = Math.log(e / r), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, v = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(v) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: v };
}
function vi(e, t, r = null) {
  const a = t > e, s = (i, c) => a ? i / c : c / i, o = Tl.filter((i) => s(i, e) > 1);
  a || o.reverse();
  const l = o.filter((i) => s(i, e) <= (r ? C1 : P1));
  return r ? l.find((i) => s(r(i), r(e)) >= O1) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const gi = (e, t, r) => Math.log(e / t) / Math.log(r / t);
function D1(e, t) {
  if (!e) return 1;
  const r = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function F1({ middle: e, y: t, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, t - e));
}
function j1(e, t, r, a) {
  const s = (_, p) => {
    const x = _.rows[p];
    return Lr(x, _.items, _.width, _.look).map(({ index: S, x: R, w: T, dy: N }) => ({
      index: S,
      x: R,
      y: x.top + N,
      w: T,
      h: x.height - N,
      top: x.top
    }));
  }, o = xn(e.rows, ...r), l = xn(t.rows, ...a);
  if (!o || !l) return [];
  const i = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = q1(e.rows, t.rows, i, c, e.middle, r[1] - r[0]), v = [], f = ({ x: _, w: p }) => _ + p <= 0 || _ >= e.width, g = (_, [p, x]) => _.top + _.height >= p && _.top <= x;
  for (const [_, p] of u) {
    if (!g(e.rows[_], r) && !g(t.rows[p], a)) continue;
    const x = s(e, _), S = s(t, p), R = Math.max(x[0].index, S[0].index), T = Math.min(x[x.length - 1].index, S[S.length - 1].index), N = (P, Y) => P[Y - P[0].index];
    for (const P of x) {
      const { index: Y } = P, j = Y >= R && Y <= T, D = Y < R ? R : T, C = j ? N(S, Y) : pi(P, N(x, D), N(S, D));
      v.push({ index: Y, a: P, b: C, only: j ? 0 : -1, fade: j || f(C) ? 0 : -1 });
    }
    for (const P of S) {
      const { index: Y } = P;
      if (Y >= R && Y <= T) continue;
      const j = Y < R ? R : T, D = pi(P, N(S, j), N(x, j));
      v.push({ index: Y, a: D, b: P, only: 1, fade: f(D) ? 0 : 1 });
    }
  }
  const w = (_, p, x, S, R) => {
    const [T, N] = ro(_.rows, i, c);
    for (let P = T; P <= N; P++) {
      if (S.has(P) || !g(_.rows[P], x)) continue;
      const Y = H1(_, p, S, P);
      for (const j of s(_, P)) {
        const D = Y(j);
        v.push({ index: j.index, a: R < 0 ? j : D, b: R < 0 ? D : j, only: R, fade: R });
      }
    }
  };
  return w(e, t, r, u, -1), w(t, e, a, d, 1), v;
}
function ro(e, t, r) {
  const a = (s) => {
    let o = 0, l = e.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      e[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [a(t), a(r - 1)];
}
function B1(e, t, r) {
  let [a] = ro(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function q1(e, t, r, a, s = 0, o = 1 / 0) {
  const [l, i] = ro(e, r, a), [c, u] = ro(t, r, a), d = [];
  for (let g = l, w = c; g <= i && w <= u; ) {
    const _ = Math.min(e[g].to, t[w].to) - Math.max(e[g].from, t[w].from), p = Math.abs(e[g].top + e[g].height / 2 - s);
    _ > 0 && d.push({ i: g, j: w, worth: _ / (1 + 2 * p / o) }), e[g].to < t[w].to ? g++ : w++;
  }
  d.sort((g, w) => w.worth - g.worth);
  const v = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  for (const { i: g, j: w } of d)
    v.has(g) || f.has(w) || (v.set(g, w), f.set(w, g));
  return { ofA: v, ofB: f };
}
function pi(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function H1(e, t, r, a) {
  const s = t.size / e.size, o = (f) => f.top + f.height / 2, l = (f) => {
    for (let g = a + f; e.rows[g] && Math.abs(g - a) < 12; g += f)
      if (r.has(g)) return { here: o(e.rows[g]), there: o(t.rows[r.get(g)]) };
    return null;
  }, i = o(e.rows[a]), c = l(-1), u = l(1), d = c ?? u ?? { here: e.middle, there: t.middle }, v = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (f) => ({ ...f, y: f.y + v - i, top: f.top + v - i });
}
const oa = 640, Y1 = oa * oa / 2, Mr = 32, mi = 24, _i = 8, U1 = 3, K1 = 15e3, W1 = 2, G1 = 4, X1 = 80;
function V1(e, t, r) {
  const a = e.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let v = [], f = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), _ = 0, p = 0, x = 0, S = 0, R = !1, T = !1;
  function N(L) {
    if (!T) {
      v = L.slice(0, Mr * (R ? s.length : mi)), f = new Set(v);
      for (let $ = v.length - 1; $ >= 0; $--) {
        const ee = o.get(v[$]);
        ee !== void 0 && (o.delete(v[$]), o.set(v[$], ee));
      }
      P();
    }
  }
  function P() {
    const L = performance.now();
    for (; !T && x < U1 && u.length < _i * 2; ) {
      const $ = [];
      for (const ee of v)
        if (!(o.has(ee) || i.has(ee) || L - (c.get(ee) ?? -1 / 0) < K1) && $.push(ee) === _i)
          break;
      if (!$.length) return;
      for (const ee of $) i.add(ee);
      Y($);
    }
  }
  async function Y(L) {
    x++;
    try {
      const $ = await fetch("/g?l=" + L.join("."));
      if (!$.ok) throw new Error(String($.status));
      const ee = new Uint8Array(await $.arrayBuffer());
      let xe = L.length;
      L.forEach((de, oe) => {
        if (ee[oe] !== 1) {
          c.set(de, performance.now()), i.delete(de);
          return;
        }
        u.push({ hash: de, data: ee.subarray(xe, xe += Y1) });
      });
    } catch {
      for (const $ of L)
        c.set($, performance.now()), i.delete($);
    }
    x--, !T && (u.length && !S && (S = requestAnimationFrame(C)), P());
  }
  function j() {
    for (; !R; ) D();
    if (l.length) return l.pop();
    for (const [L, $] of o)
      if (!(f.has(L) || g.has(L)))
        return o.delete(L), $;
    return null;
  }
  function D() {
    const L = e.createTexture();
    if (e.bindTexture(a, L), e.texStorage3D(a, 1, t, oa, oa, Mr), e.getError() !== e.NO_ERROR) {
      e.deleteTexture(L), R = !0;
      return;
    }
    e.texParameteri(a, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(a, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(a, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
    const $ = s.push(L) * Mr - Mr;
    for (let ee = Mr - 1; ee >= 0; ee--) l.push($ + ee);
    R = s.length === mi;
  }
  function C() {
    if (S = 0, T) return;
    for (; d.length && e.getSyncParameter(d[0], e.SYNC_STATUS) === e.SIGNALED; )
      e.deleteSync(d.shift());
    const L = performance.now() + 2;
    for (; u.length && d.length < G1 && performance.now() < L; ) {
      for (let $ = 0; $ < W1 && u.length; ) {
        const { hash: ee, data: xe } = u.shift();
        if (i.delete(ee), !f.has(ee)) continue;
        const de = j();
        if (de === null) {
          c.set(ee, performance.now());
          continue;
        }
        e.bindTexture(a, s[Math.floor(de / Mr)]), e.compressedTexSubImage3D(a, 0, 0, 0, de % Mr, oa, oa, 1, t, xe), o.set(ee, de), w.add(ee), $++;
      }
      d.push(e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE, 0)), e.flush();
    }
    u.length && (S = requestAnimationFrame(C)), w.size && !p && (p = setTimeout(G, Math.max(0, _ + X1 - performance.now()))), P();
  }
  function G() {
    p = 0, _ = performance.now();
    const L = w;
    w = /* @__PURE__ */ new Set(), r(L);
  }
  return {
    SIDE: oa,
    want: N,
    /** Where a photograph's is, or null. */
    find(L) {
      const $ = o.get(L);
      return $ === void 0 ? null : { texture: s[Math.floor($ / Mr)], layer: $ % Mr };
    },
    /** These stay where they are until something else is pinned. */
    pin(L) {
      g = L;
    },
    stop() {
      T = !0, cancelAnimationFrame(S), clearTimeout(p), u.length = 0, o.clear();
    }
  };
}
const Ur = 256, bi = Ur * Ur / 2, Z1 = 0.9, xa = 256, J1 = 128, Q1 = 64, wi = 2, $1 = 2, em = 5e3, tm = 8, nm = 16, rm = 4, am = 5, yi = 1, xi = [4, 4, 4, 4, 3, 2], Po = 21, sm = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, om = 12, lm = `#version 300 es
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
}`, im = `#version 300 es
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
function ki(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Si(e, t, { x: r, y: a, w: s, h: o }) {
  return nu(e, t, s, o).map(({ rest: l }) => {
    const i = -l.y - o * (1 - l.s) / 2;
    return {
      x: r + s * (1 - l.s) / 2,
      y: a - i,
      w: s * l.s,
      h: o * l.s,
      shown: i + 6
    };
  });
}
const sl = (e) => e > Ur * Z1;
function cm(e, t, r, a, s) {
  const o = s ? r - t * (1 + yi) : t * yi;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function um(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, lm], [e.FRAGMENT_SHADER, im]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function dm(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? um(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), f = [];
  let g = 0, w = !1, _ = !1;
  a.useProgram(o);
  const p = (Pe) => a.getUniformLocation(o, Pe), x = p("size"), S = p("from"), R = p("to"), T = p("turn"), N = p("spread"), P = p("side"), Y = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, Y);
  for (const Pe of xi.keys())
    a.enableVertexAttribArray(Pe), a.vertexAttribDivisor(Pe, 1);
  a.enable(a.BLEND);
  const j = V1(a, l, (Pe) => {
    for (const He of Pe) Ie.has(He) && (we = !0);
    we && t.arrived();
  }), D = [];
  let C = 0, G = !1, L = 0, $ = 0;
  function ee() {
    for (; !_ && !w && !G && C < wi && C + D.length < wi + $1; ) {
      const Pe = t.next(Q1);
      if (!Pe.length) break;
      for (const He of Pe) d.add(He);
      de(Pe);
    }
    _ || C || D.length || (v.size && !w && !$ && L < tm && ($ = setTimeout(xe, em * 2 ** Math.min(L++, 4))), t.idle());
  }
  function xe() {
    clearTimeout($), $ = 0, G = !1;
    for (const Pe of v) d.delete(Pe);
    v.clear(), ee();
  }
  async function de(Pe) {
    C++;
    try {
      const He = await fetch("/g?s=" + Pe.join("."));
      if (!He.ok) throw new Error(String(He.status));
      const et = new Uint8Array(await He.arrayBuffer()), ht = Pe.filter(($e, We) => et[We] === 1);
      ht.length && (D.push({ hashes: ht, data: et.subarray(Pe.length) }), L = 0), Pe.forEach(($e, We) => et[We] === 1 || v.add($e));
    } catch {
      for (const He of Pe) v.add(He);
      G = !0;
    }
    C--, !_ && (D.length && pe(), ee());
  }
  const oe = [];
  let ce = 0;
  function pe() {
    !ce && !_ && (ce = requestAnimationFrame(ke));
  }
  function ke() {
    if (ce = 0, _) return;
    for (; oe.length && a.getSyncParameter(oe[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(oe.shift());
    const Pe = performance.now() + 2;
    let He = !1;
    for (; D.length && !w && oe.length < rm && performance.now() < Pe; ) {
      const et = D[0], ht = g % xa;
      if (ht === 0 && !ne()) break;
      const $e = Math.min(nm, et.hashes.length, xa - ht);
      a.bindTexture(i, f[Math.floor(g / xa)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ht,
        Ur,
        Ur,
        $e,
        l,
        et.data.subarray(0, $e * bi)
      );
      for (const We of et.hashes.splice(0, $e))
        u.set(We, g++), ye.has(We) && (we = !0);
      et.data = et.data.subarray($e * bi), et.hashes.length || D.shift(), oe.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), He = !0;
    }
    w && (D.length = 0), He && t.arrived(), D.length && pe(), ee();
  }
  function ne() {
    if (f.length >= J1)
      return w = !0, !1;
    const Pe = a.createTexture();
    return a.bindTexture(i, Pe), a.texStorage3D(i, 1, l, Ur, Ur, xa), a.getError() !== a.NO_ERROR ? (a.deleteTexture(Pe), w = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), f.push(Pe), !0);
  }
  let me = 0, le = 0, Se = 0, Ee = 0, Me = !0;
  const ye = /* @__PURE__ */ new Set(), Ie = /* @__PURE__ */ new Set();
  let Le = /* @__PURE__ */ new Set(), we = !1, ze = "";
  function K() {
    const Pe = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Pe === ze && !Me) return !1;
    ze = Pe;
    const { rim: He, ink: et, drops: ht, shine: $e, dim: We } = sm[ze];
    return a.uniform1f(p("px"), Ee), a.uniform4fv(p("rim"), He), a.uniform3fv(p("shadow"), et), a.uniform3fv(p("drops"), ht), a.uniform1f(p("shine"), $e), a.uniform1f(p("dim"), We), !0;
  }
  function Oe(Pe, He, et) {
    He === le && Pe === Se && et === Ee || (le = He, Se = Pe, Ee = et, r.width = Math.round(Pe * et), r.height = Math.round(He * et), r.style.width = Pe + "px", r.style.height = He + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(x, r.width, r.height), Me = !0);
  }
  function Qe({ rows: Pe, items: He, width: et, look: ht, top: $e, upward: We, vh: bt, whole: St, between: jt }) {
    if (_ || et <= 0) return;
    const U = window.devicePixelRatio || 1, V = Math.min(bt * am, Math.ceil(St), Math.floor(c / U));
    if (r.hidden = V <= 0, r.hidden) return;
    Oe(et, V, U), K() && (Me = !0);
    const ge = cm($e, bt, le, St, We), Ne = $e - me < bt * (We ? 2 : 0.25) && me > 0 || me + le - $e - bt < bt * (We ? 0.25 : 2) && me + le < St;
    if (!Me && (!Ne || ge === me)) return;
    Me = !1, me = ge, r.style.transform = "translateY(" + me + "px)";
    const rt = [], st = jt(me, me + le);
    for (let O = st ? st[0] : 0; st && O <= st[1]; O++) {
      const { top: he, height: Te } = Pe[O];
      for (const { index: Z, x: re, w: ve, dy: H } of Lr(Pe[O], He, et, ht)) {
        const fe = { x: re, y: he + H, w: ve, h: Te - H };
        rt.push({ index: Z, a: fe, b: fe, fade: 0 });
      }
    }
    const Ge = it(rt, He, ht, me, me);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, Y), a.bufferData(a.ARRAY_BUFFER, Ge.data, a.STREAM_DRAW), Ve(Ge);
  }
  function it(Pe, He, et, ht, $e) {
    const We = Ee;
    ye.clear(), Ie.clear(), Le = /* @__PURE__ */ new Set(), we = !1;
    const bt = [[], []];
    let St = 0;
    const jt = (Ne, rt, st, Ge, O, he, Te) => {
      let Z = u.get(Ne.s);
      Z === void 0 && (ye.add(Ne.s), Z = u.get(rt.s), Ne = rt);
      let re = Z === void 0 ? null : f[Math.floor(Z / xa)], ve = Z === void 0 ? -1 : Z % xa;
      const H = sl(Math.max(Ge.w, Ge.h, O.w, O.h) * We);
      if (he <= 0 && (H || Z === void 0)) {
        const qe = j.find(Ne.s);
        qe && ({ texture: re, layer: ve } = qe), H && (qe ? Le : Ie).add(Ne.s);
      }
      const [fe, De] = ki(Ne, Ge.w, Ge.h), [Xe, Ye] = Ge === O ? [fe, De] : ki(Ne, O.w, O.h), Ae = bt[Te ? 0 : 1][Math.max(0, he)] ??= /* @__PURE__ */ new Map();
      let Be = Ae.get(re);
      Be || Ae.set(re, Be = []), Be.push(
        Ge.x * We,
        (Ge.y - ht) * We,
        Ge.w * We,
        Ge.h * We,
        O.x * We,
        (O.y - $e) * We,
        O.w * We,
        O.h * We,
        fe,
        De,
        Xe,
        Ye,
        ve,
        (he < 0 ? 3 : 5) * We,
        he,
        Te,
        st[0],
        st[1],
        st[2],
        Math.min(Ge.shown ?? Ge.h, Ge.h) * We,
        Math.min(O.shown ?? O.h, O.h) * We
      ), St++;
    };
    for (const { index: Ne, a: rt, b: st, fade: Ge } of Pe) {
      const O = He[Ne], he = u.has(O.s) ? [0, 0, 0] : t.colour(O);
      if (!he) {
        ye.add(O.s);
        continue;
      }
      const Te = rl(et, O);
      if (jt(O, O, he, rt, st, Te.length ? 0 : -1, Ge), !Te.length) continue;
      const Z = Si(et, Te.length, rt), re = rt === st ? Z : Si(et, Te.length, st);
      Te.forEach((ve, H) => jt(ve, O, he, Z[H], re[H], H + 1, Ge));
    }
    for (const Ne of bt) Ne.reverse();
    const U = new Float32Array(St * Po);
    let V = 0;
    for (const Ne of bt.flat())
      for (const rt of Ne?.values() ?? [])
        U.set(rt, V), V += rt.length;
    const ge = bt.map(
      (Ne) => Ne.filter(Boolean).map(
        (rt) => [...rt].map(([st, Ge]) => ({ texture: st, floats: Ge.length }))
      )
    );
    return { data: U, passes: ge };
  }
  function Ve({ passes: Pe }) {
    let He = 0;
    for (const et of Pe)
      for (const ht of et) {
        et.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(N, om * Ee), Ke(He, ht.reduce(($e, { floats: We }) => $e + We, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(N, 0);
        for (const { texture: $e, floats: We } of ht)
          a.bindTexture(i, $e), a.uniform1f(P, f.includes($e) ? Ur : j.SIDE), Ke(He, We), He += We;
      }
  }
  function Ke(Pe, He) {
    let et = Pe * 4;
    xi.forEach((ht, $e) => {
      a.vertexAttribPointer($e, ht, a.FLOAT, !1, Po * 4, et), et += ht * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, He / Po);
  }
  const tt = a.createBuffer();
  let ot = null;
  function at(Pe, He, et, { width: ht, top: $e, vh: We }) {
    if (_) return;
    const bt = window.devicePixelRatio || 1;
    r.hidden = !1, Oe(ht, Math.max(le, We), bt), ($e < me || $e + We > me + le) && (me = $e < me ? $e : $e + We - le, r.style.transform = "translateY(" + me + "px)"), K(), Me = !0, a.bindBuffer(a.ARRAY_BUFFER, tt), (ot?.near !== Pe.near || we) && (ot = { near: Pe.near, set: it(Pe.near, Pe.items, Pe.look, ...Pe.down) }, a.bufferData(a.ARRAY_BUFFER, ot.set.data, a.STATIC_DRAW), j.pin(Le)), a.uniform1f(S, (He[0] + $e - me) * bt), a.uniform1f(R, (He[1] + $e - me) * bt), a.uniform1f(T, et), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((me + le - $e - We) * bt), r.width, Math.ceil(We * bt) + 1), Ve(ot.set), a.disable(a.SCISSOR_TEST);
  }
  function ut() {
    ot = null, j.pin(/* @__PURE__ */ new Set()), a.uniform1f(S, 0), a.uniform1f(T, 0), Me = !0;
  }
  function wt() {
    _ = !0, clearTimeout($), cancelAnimationFrame(ce), D.length = 0, u.clear(), j.stop(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    _ || (wt(), t.lost());
  }), e.prepend(r), {
    paint: Qe,
    glide: at,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ut,
    /** Whether a photograph's picture is here to draw. */
    has: (Pe) => u.has(Pe),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: j.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Pe) => Le.has(Pe),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Pe) => d.has(Pe),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      L = 0, G ? xe() : ee();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      Me = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return we && (Me = !0), we;
    },
    destroy() {
      wt(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Mi = 2500, fm = 6e4, Ei = 2, hm = 200, Ti = 0.5, vm = 2, gm = 2, pm = 3e3, mm = 4, Ai = 1, Co = 2, Ri = 4, _m = 3e7, Oo = 1.2, Ls = 110, bm = 40, wm = 2200, zi = 120, ym = 450, xm = 4, km = 80, Pi = 150, Ci = 4, Oi = 1, Sm = 200, on = /* @__PURE__ */ new WeakMap();
function Mm(e) {
  return on.get(e).photo.getBoundingClientRect();
}
function Em(e) {
  const { cards: t } = on.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Tm(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, v = 0, f = r.look ?? "plain", g = r.order ?? null, w = r.beside ?? !1, _ = r.tall ?? ja, p = Aa(_), x = 0, S = null, R = null, T = null, N = null, P = !1, Y = !1, j = 0, D = 0, C = 0, G = r.onState || (() => {
  }), L = !0, $ = 0, ee = !1, xe = !1, de = !1;
  function oe(b) {
    if (j <= 0) return;
    const M = s.length, z = _e ? _e.began : p;
    if (v = nl(s, a, v, j, b, f, g, w, z), s.length > M) {
      const F = s[s.length - 1];
      x = F.top + F.height + rn;
      for (const W of s.slice(M)) o.push(...Eo(W, a, j, f));
    }
    pe();
  }
  function ce() {
    if (R === null || P || j <= 0 || v >= R) return 0;
    const b = s.length ? v / s.length : Math.max(1, j / p), M = s.length ? x / s.length : p + rn, z = Math.round((R - v) / b * M);
    return Math.max(0, Math.min(z, _m - x));
  }
  function pe() {
    e.style.height = x + ce() + "px", t.style.top = Math.max(0, x - 1) + "px";
  }
  function ke() {
    return window.scrollY - e.offsetTop;
  }
  function ne(b) {
    for (const W of [c, i])
      for (let ue = W.length - 1; ue >= 0; ue--)
        if (W[ue].classList.contains("stacked") === b) return W.splice(ue, 1)[0];
    const M = document.createElement("div");
    M.className = b ? "tile stacked" : "tile", M.tabIndex = -1;
    const z = document.createElement("div");
    z.className = "tile-photo";
    const F = document.createElement("img");
    return F.decoding = "async", F.draggable = !1, F.addEventListener("load", () => {
      on.get(M).thumbed = !0, it(M);
    }), F.addEventListener("error", () => M.classList.add("missing")), z.appendChild(F), M.appendChild(z), on.set(M, { img: F, photo: z, cards: [], frames: [], sharp: null, coming: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(M), M;
  }
  function me(b, M, z = !1) {
    const F = on.get(M);
    for (const W of [F.img, ...F.cards.map((ue) => ue.firstChild)])
      W.complete || W.removeAttribute("src");
    if (Qe(F), F.asked = F.thumbed = !1, M.classList.remove("loaded", "missing", "error", "found"), F.photo.style.backgroundImage = "", l.delete(b), F.kept = z && !M.contains(document.activeElement), F.kept) {
      c.push(M);
      return;
    }
    M.remove(), i.push(M);
  }
  function le(b) {
    const M = on.get(b);
    if (!M.asked) return;
    M.cards.slice(0, M.frames.length).every((F) => F.firstChild.complete) && b.classList.add("dealt");
  }
  function Se(b, M) {
    const z = on.get(b);
    for (; z.cards.length < M; ) {
      const F = document.createElement("div");
      F.className = "print", F.hidden = !0;
      const W = document.createElement("img");
      W.decoding = "async", W.draggable = !1, W.fetchPriority = "low", W.addEventListener("load", () => {
        F.classList.add("in"), le(b);
      }), W.addEventListener("error", () => le(b)), F.appendChild(W), b.insertBefore(F, b.firstChild), F.style.setProperty("--deep", String(z.cards.length + 1)), z.cards.push(F);
    }
    z.tally || (z.tally = document.createElement("span"), z.tally.className = "tally-chip", z.tally.textContent = "0", z.photo.appendChild(z.tally));
  }
  function Ee(b, M, z, F, W) {
    const ue = on.get(b);
    z.length && Se(b, z.length), b.classList.remove("dealt"), ue.frames = z, ue.w = F, ue.h = W;
    for (const be of ue.cards)
      be.hidden || (be.hidden = !0, be.className = "print");
    ue.tally && (ue.tally.firstChild.data = String(M.n));
  }
  function Me(b, M) {
    const z = nu(f, b.frames.length, b.w, b.h);
    b.frames.forEach((F, W) => {
      const ue = b.cards[W];
      ue.dataset.id = String(F.id), ue.className = M ? "print" : "print prompt", ue.style.setProperty("--rest", ot(z[W].rest)), ue.style.setProperty("--open", ot(z[W].open)), ue.hidden = !1, ue.firstChild.src = Cp(F.s);
    });
  }
  const ye = /* @__PURE__ */ new Set(), Ie = /* @__PURE__ */ new Map();
  let Le = 0;
  const we = (b, M) => r.sharp && !ye.has(b.s) && Zv(b, M.w, M.h, devicePixelRatio);
  function ze(b = ke()) {
    if (!r.sharp || !L || _e || d && He >= Oo) return;
    const M = window.innerHeight, z = d ? 0 : Math.min(M, He * Pi) * (ee ? -1 : 1), F = [];
    for (const [W, ue] of l) {
      const be = on.get(ue), Ze = a[W];
      if (!be.edge && !we(Ze, be)) continue;
      const nt = be.y + be.h / 2 - b - M / 2, vt = Math.abs(nt - z) - be.h / 2, zt = Math.max(be.w, be.h) * devicePixelRatio;
      be.edge && vt > M * 2 ? (Qe(be), it(ue)) : sa(zt) > be.edge && vt < M && F.push({ el: ue, item: Ze, away: vt, long: zt });
    }
    F.sort((W, ue) => W.away - ue.away);
    for (const { el: W, item: ue, long: be } of F.slice(0, xm - Le)) K(W, ue.s, be);
  }
  async function K(b, M, z) {
    const F = on.get(b), W = new Image();
    F.coming?.removeAttribute("src"), F.coming = W, F.edge = sa(z), W.alt = "", W.draggable = !1, W.src = to(M, z), Le++;
    try {
      await W.decode().catch((ue) => {
        if (F.coming !== W || zn || F.edge === sa(1 / 0)) throw ue;
        return F.edge = sa(1 / 0), W.src = to(M), W.decode();
      }), F.coming === W && Oe(F, M, W);
    } catch {
      F.coming === W && (F.coming = null, F.sharp || (F.edge = 0, ye.add(M)));
    }
    it(b), Le--, ze();
  }
  function Oe(b, M, z) {
    b.sharp?.remove(), b.sharp = z, b.coming = null, b.img.after(z), Ie.delete(M), Ie.set(M, { img: z, edge: b.edge }), Ie.size > km && Ie.delete(Ie.keys().next().value);
  }
  function Qe(b) {
    b.sharp?.remove(), b.coming?.removeAttribute("src"), b.sharp = b.coming = null, b.edge = 0;
  }
  function it(b) {
    const M = on.get(b), z = a[Number(b.dataset.index)];
    if (!z || !M.thumbed) return;
    const F = !M.sharp && b.classList.contains("backed") && d?.clear(z.s) && we(z, M);
    b.classList.toggle("loaded", !F);
  }
  let Ve = null, Ke = 0;
  function tt(b, M) {
    if (!d) return;
    const z = He === 0;
    if (clearTimeout(Ke), z || (Ke = setTimeout(() => {
      !L || _e || (He = 0, tt(ke(), window.innerHeight));
    }, Ls)), Ve && Ve.tall === p && Ve.still === z && Ve.count === s.length && Math.abs(Ve.top - b) < M / 4) return;
    Ve = { top: b, tall: p, still: z, count: s.length };
    const W = ee ? -1 : 1, ue = b + M / 2 + He * Pi * W, [be, Ze] = ee ? [Ci, Oi] : [Oi, Ci], nt = xn(s, ue - M * (0.5 + be), ue + M * (0.5 + Ze));
    if (!nt) return d.want([]);
    const vt = [];
    for (let qt = nt[0]; qt <= nt[1]; qt++) {
      const Fn = s[qt], jn = (Fn.top + Fn.height / 2 - ue) * W;
      vt.push({ row: Fn, away: jn < 0 ? -jn * 2 : jn });
    }
    vt.sort((qt, Fn) => qt.away - Fn.away);
    const zt = [];
    for (const { row: qt } of vt)
      for (const { index: Fn, w: jn } of Lr(qt, a, j, f))
        (sl(Math.max(jn, qt.height) * devicePixelRatio) || z && zt.length < Sm) && zt.push(a[Fn].s);
    d.want(zt);
  }
  const ot = ({ y: b, s: M }) => `translateY(${b.toFixed(2)}px) scale(${M.toFixed(4)})`;
  let at = 0;
  function ut(b = ke()) {
    if (clearTimeout(at), at = 0, f === "plain" || !L) return;
    const M = window.innerHeight, z = b - M / 2, F = xn(s, z, z + M * 2);
    if (F)
      for (let W = s[F[0]].from; W < s[F[1]].to; W++) {
        const ue = on.get(l.get(W));
        if (!ue || ue.asked || (ue.asked = !0, !ue.frames.length)) continue;
        const be = l.get(W).classList.contains("backed");
        Me(ue, He === 0 && !ue.kept && !be && Ge.has(W));
      }
  }
  let wt = 0, Pe = 0, He = 0;
  function et(b) {
    He < Oo ? (ut(b), ze(b)) : (d || ze(b), clearTimeout(at), at = setTimeout(() => {
      He = 0, ut(), ze();
    }, Ls));
  }
  function ht(b, M, z, F, W, ue) {
    let be = l.get(b);
    const Ze = a[b];
    if (!be) {
      const nt = rl(f, Ze);
      be = ne(nt.length > 0), be.dataset.index = String(b);
      const vt = on.get(be).img;
      Ee(be, Ze, nt, F, W), vt.fetchPriority = ue ? "high" : "low", be.classList.remove("loaded", "missing"), vt.src = al(Ze.s);
      const zt = d?.has(Ze.s) ?? !1;
      be.classList.toggle("backed", zt);
      const qt = we(Ze, on.get(be)) ? Ie.get(Ze.s) : null;
      qt && !qt.img.isConnected && qt.edge >= sa(Math.max(F, W) * devicePixelRatio) && (on.get(be).edge = qt.edge, Oe(on.get(be), Ze.s, qt.img)), zt || u.push(b), r.fill && r.fill(be, Ze), be.isConnected || e.appendChild(be), l.set(b, be);
    }
    on.get(be).y = z, be.style.width = F + "px", be.style.height = W + "px", be.style.transform = "translate(" + M + "px," + z + "px)";
  }
  function $e(b) {
    return b.tint === void 0 && (b.tint = b.th ? r.average(b.th) : null), b.tint;
  }
  function We(b, M) {
    M.th && (M.url === void 0 && (M.url = r.thumbHash(M.th)), M.url && (on.get(b).photo.style.backgroundImage = "url(" + M.url + ")"));
  }
  function bt() {
    C = 0;
    const b = performance.now() + mm, M = [];
    for (const F of u) {
      const W = l.get(F);
      W && !W.classList.contains("loaded") && M.push(F);
    }
    M.sort((F, W) => Number(Ge.has(W)) - Number(Ge.has(F)));
    let z = 0;
    for (; z < M.length && performance.now() < b; ) {
      const F = M[z++];
      We(l.get(F), a[F]);
    }
    u.length = 0;
    for (const F of M.slice(z)) u.push(F);
    u.length && (C = requestAnimationFrame(bt));
  }
  const St = /* @__PURE__ */ new Map(), jt = [];
  let U = "";
  function V(b, M) {
    const z = o.length ? xn(o, b - M, b + M * 2) : null, F = z ? z.join() : "";
    if (F !== U) {
      U = F;
      for (const [W, ue] of St)
        z && W >= z[0] && W <= z[1] || (St.delete(W), ue.remove(), jt.push(ue));
      for (let W = z?.[0] ?? 0; z && W <= z[1]; W++) {
        if (St.has(W)) continue;
        const ue = o[W], be = jt.pop() ?? r.makeHead();
        be.dataset.head = String(W), ge(be, ue), e.appendChild(be), St.set(W, be);
      }
    }
  }
  function ge(b, M) {
    b.style.width = M.w + "px", b.style.height = M.height + "px", b.style.transform = "translate(" + M.x + "px," + M.top + "px)", r.fillHead(b, M, rt(M.at));
  }
  function Ne() {
    for (const b of St.values())
      b.remove(), jt.push(b);
    St.clear(), o.length = 0, U = "";
  }
  function rt(b) {
    const M = Pr(a, b, g);
    let z = b + 1;
    for (; z < a.length && Pr(a, z, g) === M; ) z++;
    return a.slice(b, z);
  }
  let st = 0;
  const Ge = /* @__PURE__ */ new Set();
  let O = 0, he = 0;
  function Te(b, M, z) {
    cancelAnimationFrame(O), O = 0;
    const F = z || !d ? 1 / 0 : performance.now() + gm, W = s[b[0]].from, ue = s[b[1]].to, be = [];
    for (const Pt of l.keys()) (Pt < W || Pt >= ue) && be.push(Pt);
    const Ze = [];
    for (let Pt = b[0]; Pt <= b[1]; Pt++) Ze.push(Pt);
    const nt = window.innerHeight, vt = (Pt) => Pt.top < M + nt && Pt.top + Pt.height > M, zt = (Pt) => vt(Pt) ? 0 : Pt.top < M === ee ? 1 : 2;
    Ze.sort((Pt, hn) => zt(s[Pt]) - zt(s[hn]) || (ee ? hn - Pt : Pt - hn)), Ge.clear();
    for (const Pt of Ze) {
      if (!vt(s[Pt])) break;
      for (let hn = s[Pt].from; hn < s[Pt].to; hn++) Ge.add(hn);
    }
    let qt = !1, Fn = 0;
    const jn = !ve(M, nt);
    for (const Pt of Ze) {
      const hn = s[Pt];
      if (!(l.has(hn.from) && l.has(hn.to - 1))) {
        if (!(jn && vt(hn)) && F < 1 / 0 && (qt = Fn++ >= vm || performance.now() > F))
          break;
        for (let Xa = hn.from; Xa < hn.to && be.length; Xa++) {
          const Va = be.pop();
          me(Va, l.get(Va), !0);
        }
        Z(hn, vt(hn));
      }
    }
    for (const Pt of c) Pt.remove();
    for (i.push(...c.splice(0)); be.length && !(qt ||= performance.now() > F); ) {
      const Pt = be.pop();
      me(Pt, l.get(Pt));
    }
    qt && (O = requestAnimationFrame(() => re())), u.length && !C && (C = requestAnimationFrame(bt));
  }
  function Z(b, M) {
    for (const z of Lr(b, a, j, f))
      ht(z.index, z.x, b.top + z.dy, z.w, b.height - z.dy, M);
  }
  function re(b = !1) {
    if (!L || _e) return;
    const M = window.innerHeight, z = window.scrollY, F = z - e.offsetTop, W = performance.now();
    if (z !== wt) {
      ee = z > 0 && z < wt;
      const vt = Math.max(1, W - Pe);
      He += (Math.abs(z - wt) / vt - He) * (1 - Math.exp(-vt / bm)), wt = $ = z, Pe = W;
    } else W - Pe >= Ls && (He = 0);
    d?.paint({
      rows: s,
      items: a,
      width: j,
      look: f,
      top: F,
      upward: ee,
      vh: M,
      whole: x,
      between: (vt, zt) => xn(s, vt, zt)
    }), tt(F, M), V(F, M);
    const ue = ve(F, M), be = ue ? Ti : ee ? Co : Ai, Ze = ue ? Ti : ee ? Ai : Co, nt = xn(s, F - M * be, F + M * (1 + Ze));
    if (nt) {
      if (z !== st && (st = z, dt = ee ? Math.max(0, s[nt[0]].from - hm) : s[nt[0]].from), clearTimeout(he), !b && He >= Oo && ue) {
        clearTimeout(at), he = setTimeout(re, Ls);
        return;
      }
      Te(nt, F, b), et(F);
    }
  }
  function ve(b, M) {
    const z = d && xn(s, b, b + M);
    if (!z) return !1;
    const F = s[z[0]].from, W = s[z[1]].to;
    let ue = 0;
    for (let be = F; be < W; be++) d.has(a[be].s) || ue++;
    return ue <= (W - F) * 0.1;
  }
  function H(b = ke()) {
    return j <= 0 || !L ? !1 : x - (b + window.innerHeight) < Mi;
  }
  function fe() {
    return r.readAhead && L && j > 0 && !P && a.length < fm;
  }
  function De() {
    fe() ? Ae(!0) : d ? d.load() : Xe();
  }
  function Xe() {
    for (let b = 0; b < Ei; b++) Jt();
  }
  let Ye = Promise.resolve();
  function Ae(b = !1) {
    return Y || P || de || (Y = !0, Ye = qe(b)), Ye;
  }
  function Be(b) {
    typeof b.stacks == "number" ? (R = b.stacks, T = typeof b.total == "number" ? b.total : null, N = b.stacked ?? null) : typeof b.total == "number" && (R = b.total);
  }
  async function qe(b) {
    const M = D;
    let z = !1;
    G({ loading: !b, count: a.length, exhausted: P, total: R, tiles: T, stacked: N });
    try {
      do {
        const F = await r.fetchPage(S);
        if (M !== D) return;
        for (const W of F.photos) a.push(W);
        S = F.next, P = S === null, Be(F), oe(P), d?.spoil(), re(), d?.load(), G({ loading: !b, count: a.length, exhausted: P, total: R, tiles: T, stacked: N });
      } while (!P && H());
    } catch (F) {
      z = !0, M === D && G({ error: String(F) });
    } finally {
      M === D && (Y = !1, G({ loading: !1, count: a.length, exhausted: P, total: R, tiles: T, stacked: N }), z || De());
    }
  }
  const Fe = /* @__PURE__ */ new Set();
  let lt = 0, dt = 0;
  function ct(b) {
    for (let M = 0; M < a.length; M++) {
      dt >= a.length && (dt = 0);
      const z = b(a[dt]);
      if (z) return z;
      dt++;
    }
    return null;
  }
  const gt = () => ct(({ s: b }) => Fe.has(b) || d?.has(b) ? null : b);
  function Bt(b) {
    const M = /* @__PURE__ */ new Set(), z = ({ s: ue }) => !M.has(ue) && !d.asked(ue), F = (ue) => z(ue) ? ue.s : null, W = (ue) => rl(f, ue).find(z)?.s;
    for (const ue of [F, W])
      for (let be; M.size < b && (be = ct(ue)); ) M.add(be);
    return [...M];
  }
  async function Jt() {
    if (!r.readAhead || r.sparing || lt >= Ei) return;
    lt++;
    let b = 0;
    for (let M; L && !Y && b < 3 && (M = gt()) !== null; ) {
      Fe.add(M);
      try {
        await (await fetch(al(M), { priority: "low" })).arrayBuffer(), b = 0;
      } catch {
        b++, Fe.delete(M), await new Promise((z) => setTimeout(z, 1e3));
      }
    }
    lt--;
  }
  let Nt = 0;
  function Vt() {
    L && ($ = window.scrollY, !Nt && (Nt = requestAnimationFrame(() => {
      Nt = 0;
      const b = ke();
      re(), Yt && $r(), H(b) && Ae();
    })));
  }
  let ae = null;
  function Ce() {
    const b = xn(s, ke(), ke() + window.innerHeight), M = [];
    if (b)
      for (const z of s.slice(b[0], b[1] + 1))
        for (let F = z.from; F < z.to; F++)
          M.push({ id: a[F].id, at: F, offset: z.top - ke() });
    return M;
  }
  function Ue() {
    if (ae?.y === window.scrollY) return [ae.anchor];
    const b = Ce(), M = b.filter((z) => z.offset >= e.offsetTop);
    return M.length ? M : b;
  }
  function mt(b, M = null) {
    Jr(), Ht = Ve = null;
    const z = M ?? Ce();
    for (const [be, Ze] of Array.from(l)) me(be, Ze);
    s.length = 0, Ne(), u.length = 0, v = 0, x = 0, d?.spoil();
    const F = z.find((be) => be.offset >= e.offsetTop) ?? z[0];
    let W = ae && ae.y === window.scrollY ? ae.anchor : F;
    if (b) {
      b();
      const be = new Map(a.flatMap((nt, vt) => (nt.m ?? [nt]).map((zt) => [zt.id, vt]))), Ze = z.filter((nt) => be.has(nt.id)).map((nt) => ({ ...nt, at: be.get(nt.id), by: Math.abs(be.get(nt.id) - nt.at) }));
      W = Ze.reduce((nt, vt) => vt.by < nt.by ? vt : nt, Ze[0]);
    }
    oe(P);
    const ue = W && s.find((be) => be.to > W.at);
    ue && window.scrollY > 0 ? (window.scrollTo(0, ue.top + e.offsetTop - W.offset), ae = { anchor: W, y: window.scrollY }) : ae = null, re(!0), r.laid?.(), H() && Ae();
  }
  let _e = null, Ht = null;
  const Wt = () => L && d !== null && ve(ke(), window.innerHeight);
  function Gt(b, M) {
    const z = b.rows.find((F) => F.to > M.at) ?? b.rows[b.rows.length - 1];
    return b.middle = M.at < 0 ? 0 : z.top + z.height / 2, b;
  }
  function Sn(b) {
    const M = -tn(b), z = xn(b.rows, M, M + window.innerHeight) ?? [0, 0], { from: F } = b.rows[z[0]], { to: W } = b.rows[z[1]];
    return (ue) => B1(Cn(ue).rows, F, W);
  }
  function Cn(b) {
    let M = _e.views.get(b);
    if (M) return M;
    M = b === _e.began ? { rows: s, packed: v } : { rows: [] }, M.packed ??= nl(M.rows, a, 0, j, P, f, g, w, b);
    const z = M.rows[M.rows.length - 1];
    return Object.assign(M, { size: b, items: a, width: j, look: f, whole: z.top + z.height + rn }), _e.views.set(b, Gt(M, _e.anchor)), M;
  }
  function jr() {
    const b = window.scrollY;
    if (!_e && Ht?.y === b) return Ht.anchor;
    if (b <= 0) return { at: -1, y: e.offsetTop };
    const M = (e.offsetTop + window.innerHeight) / 2, [z] = xn(s, ke() + M, ke() + M), F = (ue) => Math.abs(ue.x + ue.w / 2 - j / 2), { index: W } = Lr(s[z], a, j, f).reduce((ue, be) => F(be) < F(ue) ? be : ue);
    return { at: W, y: s[z].top + s[z].height / 2 - ke() };
  }
  function wn(b) {
    const M = performance.now();
    if (!_e) {
      const z = jr(), F = e.offsetTop;
      _e = {
        began: p,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: z,
        size: p,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: M,
        head: F,
        foot: document.documentElement.scrollHeight - F - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(er)
      }, _e.a = Cn(p), clearTimeout(he), clearTimeout(at), cancelAnimationFrame(O);
    }
    _e.dragged = M - _e.since < zi, _e.since = M, _ = b, p = Aa(b);
  }
  const tn = (b) => F1({
    middle: b.middle,
    y: _e.anchor.y,
    whole: b.whole,
    head: _e.head,
    foot: P ? _e.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ur(b) {
    const M = _e.dragged && b - _e.since < zi;
    let z = M ? _ : p;
    if (_e.b && !M) {
      const { a: { size: F }, b: { size: W } } = _e;
      if (z > Math.min(F, W) && z < Math.max(F, W)) {
        const ue = Sn(_e.a);
        z = gi(ue(p), ue(F), ue(W)) < 0.5 ? F : W;
      }
    }
    for (Object.assign(_e, I1(_e, z, Math.min(40, b - _e.then), M), { then: b }); ; ) {
      if (!_e.b) {
        const { size: W, a: ue } = _e;
        if (W === ue.size) return 0;
        const be = W > ue.size ? Math.max(W, z) : Math.min(W, z), Ze = vi(ue.size, be, M ? Sn(ue) : null);
        if (Ze === null) return 0;
        _e.b = Cn(Ze);
      }
      const F = gi(_e.size, _e.a.size, _e.b.size);
      if (F > 0 && F < 1) return F;
      F >= 1 && (_e.a = _e.b), _e.b = null;
    }
  }
  function er() {
    const b = performance.now(), M = window.innerHeight, z = window.scrollY;
    if (Math.abs(z - _e.y) > M) {
      _e.anchor = jr();
      for (const zt of _e.views.values()) Gt(zt, _e.anchor);
      _e.near = _e.ahead = null;
    } else z !== _e.y && (_e.anchor = { ..._e.anchor, y: _e.anchor.y - (z - _e.y) });
    _e.y = z;
    const F = ur(b), { a: W } = _e, ue = _e.b ?? W, be = [W, ue].map(tn), Ze = (zt) => zt?.a === W && zt.b === ue && zt.spans.every(([qt, Fn], jn) => -be[jn] >= qt && M - be[jn] <= Fn);
    Ze(_e.near) ? _e.b && qa(M) : (_e.near = Ze(_e.ahead) ? _e.ahead : Zr(W, ue, M), _e.ahead = null, Ba(_e.near, M), tr());
    const { near: nt } = _e, vt = z - _e.head;
    e.classList.add("zooming"), d.glide(nt, be.map((zt, qt) => zt + nt.down[qt]), F, { width: j, top: vt, vh: M }), Br(be, F, vt), !_e.b && _e.size === p && b - _e.since > ym ? ys() : _e.frame = requestAnimationFrame(er);
  }
  function Zr(b, M, z) {
    const F = z * 0.4, W = [b, M].map(tn).map((Ze) => [-Ze - F, z - Ze + F]), ue = j1(b, M, W[0], W[1]), be = Mn(M, 1, ue);
    return b !== M && be.push(...Mn(b, 0, ue)), { a: b, b: M, near: ue, items: a, look: f, down: W.map(([Ze]) => Ze), spans: W, signs: be };
  }
  function Ba(b, M) {
    const [{ down: z }, F] = [b, M / 2 + M * 0.4], W = [];
    for (const { index: ue, a: be, b: Ze } of b.near)
      sl(Math.max(be.w, be.h, Ze.w, Ze.h) * devicePixelRatio) && W.push({ s: a[ue].s, away: Math.abs(Ze.y + Ze.h / 2 - z[1] - F) });
    Ve = null, d.want(W.sort((ue, be) => ue.away - be.away).map(({ s: ue }) => ue));
  }
  function qa(b) {
    if (_e.ahead) return;
    const { a: M, b: z } = _e, F = z.size > M.size ? 1 / 0 : 0;
    let W = !1;
    const ue = Sn(z), be = vi(z.size, F, (Ze) => _e.views.has(Ze) ? ue(Ze) : W ? F : (W = !0, ue(Ze)));
    be !== null && !W && (_e.ahead = Zr(z, Cn(be), b));
  }
  function tr() {
    for (const { el: b } of _e.signs) b.remove();
    _e.signs = _e.near.signs, e.append(..._e.signs.map(({ el: b }) => b));
  }
  function Mn(b, M, z) {
    const F = /* @__PURE__ */ new Map();
    for (const nt of z)
      (M ? nt.only >= 0 : nt.only < 0) && F.set(nt.index, nt);
    const W = [];
    if (!F.size) return W;
    const ue = Math.max(...F.keys()), be = Math.min(...F.keys()), Ze = b.rows.filter((nt) => nt.to > be && nt.from <= ue);
    for (const nt of Ze.flatMap((vt) => Eo(vt, a, j, f))) {
      const vt = F.get(nt.at);
      if (!vt) continue;
      const zt = r.makeHead();
      zt.classList.add("adrift"), ge(zt, nt);
      const qt = M ? vt.b : vt.a;
      W.push({ el: zt, box: vt, right: nt.x - qt.x, down: nt.top - qt.top });
    }
    return W;
  }
  function Br(b, M, z) {
    for (const { el: F, box: W, right: ue, down: be } of _e.signs) {
      const Ze = W.a.top + b[0], nt = W.a.x + (W.b.x - W.a.x) * M + ue, vt = Ze + (W.b.top + b[1] - Ze) * M + be + z;
      F.style.transform = "translate(" + nt.toFixed(2) + "px," + vt.toFixed(2) + "px)", W.only && (F.style.opacity = D1(W.only, M).toFixed(3));
    }
  }
  function Jr() {
    if (_e) {
      cancelAnimationFrame(_e.frame);
      for (const { el: b } of _e.signs) b.remove();
      _e = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function ys() {
    const { a: b, anchor: M } = _e, z = Math.round(_e.head - tn(b));
    if (Jr(), b.rows !== s) {
      for (const [F, W] of Array.from(l)) me(F, W);
      Ne(), u.length = 0, s.length = 0;
      for (const F of b.rows) {
        s.push(F);
        for (const W of Eo(F, a, j, f)) o.push(W);
      }
      v = b.packed, x = b.whole, oe(P);
    }
    if (ae = null, !L) {
      $ = z;
      return;
    }
    window.scrollY !== z && window.scrollTo(0, z), wt = $ = window.scrollY, Pe = performance.now(), He = 0, Ht = { anchor: M, y: window.scrollY }, re(), r.laid?.(), H() && Ae();
  }
  function Qr() {
    _e && (_e.a = Cn(p), ys());
  }
  async function xs() {
    const b = ++D;
    Y = !0, G({ loading: !0 });
    const M = () => {
      if (!r.readAhead) return a.length;
      const Ze = xn(s, ke(), ke() + window.innerHeight * (1 + Co));
      return Ze ? s[Ze[1]].to : 0;
    }, z = [], F = /* @__PURE__ */ new Map(), W = () => {
      if (!de || window.scrollY <= 0) return z.length >= M();
      const Ze = Ue(), nt = Ze.filter((vt) => F.has(vt.id)).map((vt) => F.get(vt.id));
      return nt.length * 2 > Ze.length && z.length >= Math.max(...nt) + 2 * Ce().length;
    };
    let ue = null, be = !1;
    try {
      do {
        const nt = await r.fetchPage(ue);
        if (b !== D) return;
        for (const vt of nt.photos) {
          if (de) for (const zt of vt.m ?? [vt]) F.set(zt.id, z.length);
          z.push(vt);
        }
        ue = nt.next, Be(nt);
      } while (ue !== null && !W());
      const Ze = de ? Ue() : null;
      de = !1, Y = !1, S = ue, P = ue === null, mt(() => {
        a.length = 0;
        for (const nt of z) a.push(nt);
      }, Ze);
    } catch (Ze) {
      be = !0, b === D && G({ error: String(Ze) });
    } finally {
      b === D && (be && (Y = !1), G({ loading: !1, count: a.length, exhausted: P, total: R, tiles: T, stacked: N }), be || De());
    }
  }
  function ks() {
    if (!L) return;
    const b = e.clientWidth;
    b === j || b <= 0 || (j = b, mt());
  }
  let Ss = !1, Yt = null, dr = 0, En = null, xr = !1;
  function qr(b, M) {
    const z = e.getBoundingClientRect();
    return { x: b - z.left, y: M - z.top };
  }
  function Ms(b) {
    En || (En = document.createElement("div"), En.className = "marquee", e.appendChild(En)), En.hidden = !1, En.style.width = b.right - b.left + "px", En.style.height = b.bottom - b.top + "px", En.style.transform = "translate(" + b.left + "px," + b.top + "px)";
  }
  function $r() {
    if (!Yt) return;
    const { x: b, y: M } = qr(Yt.cx, Yt.cy);
    if (!Yt.live) {
      if (Math.abs(b - Yt.ax) < Ri && Math.abs(M - Yt.ay) < Ri) return;
      Yt.live = !0, r.sweepStart(Yt.index === null ? null : a[Yt.index], Yt.index);
    }
    const z = {
      left: Math.min(Yt.ax, b),
      right: Math.max(Yt.ax, b),
      top: Math.min(Yt.ay, M),
      bottom: Math.max(Yt.ay, M)
    };
    Ms(z), r.sweepMove(To(s, a, j, z, f).map((F) => a[F]));
  }
  function Ha(b) {
    if (Qr(), xr = !1, !Ss || b.button !== 0 || b.shiftKey) return;
    const { x: M, y: z } = qr(b.clientX, b.clientY), W = To(s, a, j, { left: M, top: z, right: M, bottom: z }, f);
    Yt = {
      ax: M,
      ay: z,
      cx: b.clientX,
      cy: b.clientY,
      index: W.length ? W[0] : null,
      live: !1
    }, window.addEventListener("pointermove", ea), window.addEventListener("pointerup", Hr), window.addEventListener("pointercancel", Hr);
  }
  function ea(b) {
    Yt && (Yt.cx = b.clientX, Yt.cy = b.clientY, !dr && (dr = requestAnimationFrame(() => {
      dr = 0, $r();
    })));
  }
  function Hr(b) {
    if (!Yt) return;
    window.removeEventListener("pointermove", ea), window.removeEventListener("pointerup", Hr), window.removeEventListener("pointercancel", Hr), cancelAnimationFrame(dr), dr = 0, Yt.cx = b.clientX, Yt.cy = b.clientY, $r();
    const M = Yt.live;
    Yt = null, En && (En.hidden = !0), M && (xr = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Ha);
  function Es(b) {
    const M = b.target.closest(".tile");
    if (M || !d) return M;
    const { x: z, y: F } = qr(b.clientX, b.clientY), [W] = To(s, a, j, { left: z, top: F, right: z, bottom: F }, f);
    return W === void 0 ? null : (re(!0), l.get(W) ?? null);
  }
  function Ts(b) {
    if (xr) {
      xr = !1;
      return;
    }
    const M = b.target.closest(".day");
    if (M) {
      r.head(o[Number(M.dataset.head)], b);
      return;
    }
    const z = Es(b);
    if (!z || !e.contains(z)) return;
    const F = Number(z.dataset.index), W = a[F];
    W && r.activate && r.activate(W, b, z, F);
  }
  e.addEventListener("click", Ts);
  function Ya(b) {
    const M = on.get(b.target.closest(".tile"));
    for (const z of M?.cards ?? []) z.classList.remove("prompt");
  }
  e.addEventListener("pointerover", Ya);
  function Ua(b) {
    const M = r.menu && Es(b);
    if (!M) return;
    const z = Number(M.dataset.index);
    a[z] && r.menu(a[z], b, M, z);
  }
  e.addEventListener("contextmenu", Ua), window.addEventListener("scroll", Vt, { passive: !0 });
  let Ka = 0;
  const As = new ResizeObserver(() => {
    clearTimeout(Ka), Ka = setTimeout(ks, 100);
  });
  As.observe(e);
  const Wa = new IntersectionObserver(
    (b) => {
      L && b.some((M) => M.isIntersecting) && Ae();
    },
    { rootMargin: "0px 0px " + Mi + "px 0px" }
  );
  Wa.observe(t);
  let vo = 3, ma = 0;
  function Ga() {
    !r.readAhead || r.sparing || vo-- <= 0 || (Ve = null, d = dm(e, {
      next: (b) => L ? Bt(b) : [],
      colour: $e,
      arrived: () => {
        d.freshen() && re();
      },
      idle: Xe,
      lost: () => {
        d = null, Jr(), mt(), De(), ma = setTimeout(() => {
          Ga(), De();
        }, pm);
      }
    }));
  }
  return j = e.clientWidth, Ae(), Ga(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(b = null, M = !1) {
      D++, Jr(), g = b, w = M, Y = !1, de = !1;
      for (const [z, F] of Array.from(l)) me(z, F);
      a.length = 0, s.length = 0, Ne(), u.length = 0, v = 0, x = 0, ae = Ht = null, S = null, R = null, T = null, N = null, P = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), re(), Ae();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(b) {
      const M = typeof b == "number" ? b : null;
      M !== R && (R = M, pe(), G({ total: R }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [b, M] of St) r.fillHead(M, o[b], rt(o[b].at));
      if (r.fill)
        for (const [b, M] of l) r.fill(M, a[b]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(b, M = _, z = g, F = w) {
      const W = b === f && z === g && F === w;
      if (!(W && M === _)) {
        if (W && (_e || Wt())) {
          wn(M);
          return;
        }
        f = b, _ = M, p = Aa(M), g = z, w = F, j = e.clientWidth, mt(), De();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(b) {
      b !== L && (L = b, Qr(), clearTimeout(at), b && (window.scrollTo(0, $), ks(), re(!0), xe ? this.refresh() : H() ? Ae() : De()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return xe = !L, xe ? Promise.resolve() : (Ye = xs(), Ye);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return de = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(b) {
      return { item: a[b], tile: l.get(b) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(b) {
      const M = (F) => F.id === b || F.m?.some((W) => W.id === b);
      let z = 0;
      for (; ; ) {
        for (; z < a.length; z++) if (M(a[z])) return z;
        if (P) return -1;
        const F = a.length;
        if (await Ae(), a.length === F) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(b) {
      _e && (Qr(), re(!0));
      const M = l.get(b);
      M && (M.classList.add("found"), setTimeout(() => M.classList.remove("found"), wm));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(b) {
      for (Qr(); b >= v && !P; ) {
        const W = v;
        if (await Ae(), v === W) break;
      }
      const M = s.find((W) => W.to > b);
      if (!M) return null;
      const z = Math.max(0, (window.innerHeight - M.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + M.top - z)), re(!0);
      const F = l.get(b);
      return F ? { item: a[b], tile: F } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: Qr,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(b) {
      l.get(b)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(b) {
      Ss = b;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(b) {
      const M = D, z = Pr(a, b, g);
      let F = b;
      for (; F > 0 && Pr(a, F - 1, g) === z; ) F--;
      for (; ; ) {
        const W = rt(F), ue = a.length;
        if (P || F + W.length < ue - El) return { from: F, day: z, items: W };
        if (await Ae(), M !== D || a.length === ue) return { from: b, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(b, M) {
      return a.slice(Math.min(b, M), Math.max(b, M) + 1);
    },
    destroy() {
      D++, L = !1, e.removeEventListener("click", Ts), e.removeEventListener("pointerover", Ya), e.removeEventListener("contextmenu", Ua), clearTimeout(at), e.removeEventListener("pointerdown", Ha), window.removeEventListener("pointermove", ea), window.removeEventListener("pointerup", Hr), window.removeEventListener("pointercancel", Hr), window.removeEventListener("scroll", Vt), As.disconnect(), Wa.disconnect(), clearTimeout(Ka), clearTimeout(he), clearTimeout(ma), cancelAnimationFrame(O), cancelAnimationFrame(C), Jr(), d?.destroy(), cancelAnimationFrame(dr), En?.remove();
    }
  };
}
var Am = /* @__PURE__ */ A('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Li(e, t) {
  At(t, !0);
  let r = J(t, "key", 3, ""), a = J(t, "grouped", 3, ""), s = J(t, "total", 3, null), o = J(t, "triage", 3, !1), l = J(t, "look", 3, "plain"), i = J(t, "tall", 3, ja), c = J(t, "active", 3, !0), u = J(t, "dated", 3, null), d = J(t, "dates", 3, "above"), v = J(t, "excludedDirs", 19, () => []), f = J(t, "selecting", 3, !1), g = J(t, "selectedKeys", 19, () => []), w = J(t, "onActivate", 3, () => {
  }), _ = J(t, "onMenu", 3, null), p = J(t, "onDay", 3, () => {
  }), x = J(t, "onOverride", 3, async () => null), S = J(t, "onExcludeFolder", 3, () => {
  }), R = J(t, "onState", 3, () => {
  }), T = J(t, "onSweepStart", 3, () => {
  }), N = J(t, "onSweepMove", 3, () => {
  }), P = J(t, "onSweepEnd", 3, () => {
  }), Y = /* @__PURE__ */ te(null), j = /* @__PURE__ */ te(null), D = /* @__PURE__ */ te(null), C = null, G = "", L = "";
  const $ = /* @__PURE__ */ I(() => new Set(g())), ee = { null: "exclude", exclude: "include", include: "clear" };
  function xe(O) {
    const he = O.toLowerCase().startsWith(La.toLowerCase()) ? O.slice(La.length + 1) : O;
    return he.length > 64 ? "…" + he.slice(-64) : he;
  }
  function de(O) {
    const he = document.createElement("div");
    he.className = "tile-path", O.appendChild(he);
    const Te = document.createElement("button");
    Te.className = "chip", Te.type = "button", O.appendChild(Te);
    const Z = document.createElement("button");
    Z.className = "dirchip", Z.type = "button", Z.textContent = "Exclude folder", O.appendChild(Z);
  }
  function oe(O, he) {
    const Te = O.querySelector(".tile-path");
    Te && (Te.textContent = he.p ? xe(he.p) : "");
    const Z = O.querySelector(".dirchip");
    if (Z) {
      const ve = Kc(he.p ?? ""), H = ve !== "" && Sl(v(), ve);
      Z.hidden = ve === "", Z.disabled = H, Z.dataset.state = H ? "exclude" : "none", Z.title = H ? `Already excluded: ${ve}` : `Exclude everything in ${ve}, subfolders too`;
    }
    const re = O.querySelector(".chip");
    re && (re.dataset.state = he.o || "none", re.textContent = he.o === "exclude" ? "Excluded" : he.o === "include" ? "Kept" : "Exclude this file", re.title = he.o === "exclude" ? "You excluded this file. Click to keep it" : he.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const ce = /* @__PURE__ */ I(() => d() === "off" ? null : u()), pe = /* @__PURE__ */ I(() => d() === "beside"), ke = S1();
  let ne = !0, me = !1;
  function le() {
    if (ne && n(Y).clientWidth > 0) {
      const O = Aa(i());
      ke.update(C.itemsBetween(0, 1 / 0), n(Y).clientWidth, l(), me, n(ce), n(pe), O), ne = !1;
    }
    return ke;
  }
  const Se = (O) => c() ? le().dayAt(O) : void 0;
  let Ee = /* @__PURE__ */ te(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function Me() {
    ne = !0, n(ce) && requestIdleCallback(() => {
      n(Y) && n(ce) && y(Ee, le() && me ? ke.months() : []);
    });
  }
  let ye = null;
  function Ie(O) {
    const he = O.target.closest(".tile");
    if (!he || O.ctrlKey || O.altKey || O.metaKey) return;
    const Te = Number(he.dataset.index);
    if (O.key === "Tab" && O.shiftKey) {
      n(D).tabIndex = -1, setTimeout(() => n(D).tabIndex = 0);
      return;
    }
    if (O.key === "Enter" || O.key === " " && f()) {
      O.preventDefault(), O.repeat || w()(C.at(Te).item, he, Te, O.shiftKey);
      return;
    }
    const Z = le().step(Te, O.key, window.innerHeight - n(Y).offsetTop, ye);
    Z && (O.preventDefault(), ye = Z.goal, Z.at !== Te && Le(Z.at));
  }
  async function Le(O) {
    we(O), C.at(O).tile || await C.walkTo(O), C.focus(O);
  }
  function we(O) {
    const { top: he, height: Te, lead: Z } = ke.rowOf(O), re = he - Z, ve = Te + Z, H = f() ? 78 : 14, fe = re + ve + n(Y).offsetTop + H - window.innerHeight;
    window.scrollY > re ? window.scrollTo(0, re) : window.scrollY < fe && window.scrollTo(0, fe);
  }
  function ze() {
    C.finishZoom();
    const O = le().firstBelow(window.scrollY);
    O >= 0 && Le(O);
  }
  function K(O) {
    const he = O.target.closest(".tile"), Te = he && C.at(Number(he.dataset.index)).item;
    if (!Te) return;
    const Z = Te.d ? Or(Te.d) : "No date";
    he.setAttribute("role", "button"), he.setAttribute("aria-label", Te.n > 1 ? `${Z}, stack of ${Te.n}` : Z);
  }
  function Oe() {
    n(D).tabIndex = 0, n(D).addEventListener("focus", ze), n(Y).addEventListener("keydown", Ie), n(Y).addEventListener("pointerdown", () => ye = null), n(Y).addEventListener("focusin", K);
  }
  function Qe(O) {
    const he = document.createElement("span");
    he.className = "tick", O.appendChild(he);
  }
  function it(O, he) {
    O.dataset.selected = n($).has(no(he)) ? "on" : "off";
  }
  function Ve() {
    const O = document.createElement("div");
    O.className = "day", O.setAttribute("role", "heading"), O.setAttribute("aria-level", "2");
    const he = document.createElement("button");
    he.type = "button", he.className = "day-name", he.tabIndex = -1;
    const Te = document.createElement("button");
    return Te.type = "button", Te.className = "day-all", Te.tabIndex = -1, O.append(he, Te), O;
  }
  function Ke(O, he, Te, Z) {
    const re = pf(he, Te);
    O.replaceChildren(...["date", "weekday", "month", "year"].map((ve) => {
      const H = document.createElement("span");
      return H.className = ve, H.textContent = re[ve], H;
    })), O.classList.toggle("first", Te), O.classList.toggle("leads", Z);
  }
  function tt(O, { day: he, month: Te, w: Z, beside: re, leads: ve }, H) {
    O.classList.toggle("beside", re === !0);
    const [fe, De] = O.children;
    re ? Ke(fe, he, Te, ve) : fe.replaceChildren(...mf(he, Te, Z).flatMap(([Be, qe], Fe) => {
      const lt = document.createElement("strong");
      return lt.textContent = Be, [Fe ? " · " : "", lt, qe && " " + qe];
    }));
    const Xe = he ? Or(he) : "No date";
    fe.title = f() || !he ? "" : `See only ${Xe}`;
    const Ye = f() ? H.filter((Be) => n($).has(no(Be))).length : 0, Ae = Ye ? Ye === H.length ? "all" : "some" : "none";
    De.dataset.state = Ae, De.title = Ae === "all" ? "Deselect the whole day" : "Select the whole day", De.setAttribute("aria-label", `Select the whole day, ${Xe}`), De.setAttribute("aria-pressed", Ae === "some" ? "mixed" : String(Ae === "all"));
  }
  bn(() => (C = Tm(n(Y), n(j), {
    fetchPage: (O) => t.fetchPage(O),
    thumbHash: qc,
    average: lh,
    readAhead: !o(),
    sparing: zn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? de : Qe,
    fill: o() ? oe : it,
    look: nn(() => l()),
    tall: nn(() => i()),
    order: nn(() => n(ce)),
    beside: nn(() => n(pe)),
    makeHead: Ve,
    fillHead: tt,
    head: ({ day: O, at: he }, Te) => {
      Te.target.closest(".day-all, .day-name") && p()(O, he);
    },
    laid: Me,
    menu: _() ? (O, he, Te, Z) => {
      he.preventDefault(), _()(O, Te, Z, he.clientX, he.clientY);
    } : null,
    onState: (O) => {
      me = O.exhausted ?? me, Me(), R()(O);
    },
    sweepStart: (O, he) => T()(O, he),
    sweepMove: (O) => N()(O),
    sweepEnd: () => P()(),
    activate: async (O, he, Te, Z) => {
      if (he.target.closest(".dirchip")) {
        S()(O);
        return;
      }
      if (!he.target.closest(".chip")) {
        w()(O, Te, Z, he.shiftKey);
        return;
      }
      const re = ee[O.o ?? "null"];
      O.o = await x()(O, re), oe(Te, O);
    }
  }), G = r(), L = a(), C.setSweeping(f()), C.setActive(c()), o() || Oe(), () => C?.destroy())), Ot(() => {
    C?.setSweeping(f());
  }), Ot(() => {
    const O = r(), he = a(), Te = s(), Z = c(), re = l(), ve = i(), H = n(ce), fe = n(pe);
    C && (C.setActive(Z), Z && (ne = !0, O !== G ? (G = O, y(Ee, []), C.setLook(re, ve), C.reset(H, fe)) : (C.setLook(re, ve, H, fe), he !== L && C.regroup()), L = he, Te !== null && C.setTotal(Te)));
  });
  function ot() {
    C?.finishZoom();
  }
  function at(O) {
    return C?.walkTo(O);
  }
  function ut() {
    return C?.refresh();
  }
  function wt(O) {
    return C?.at(O);
  }
  function Pe(O) {
    C?.focus(O);
  }
  async function He(O) {
    return await C?.indexOf(O) ?? -1;
  }
  function et(O) {
    C?.flash(O);
  }
  function ht(O, he) {
    return C?.itemsBetween(O, he) ?? [];
  }
  async function $e(O) {
    return await C?.dayAround(O) ?? { from: O, day: null, items: [] };
  }
  let We = "";
  Ot(() => {
    const O = v().join(`
`);
    !C || O === We || (We = O, C.refill());
  });
  let bt = null, St = !1;
  Ot(() => {
    const O = g(), he = f();
    !C || O === bt && he === St || (bt = O, St = he, C.refill());
  });
  var jt = {
    finishZoom: ot,
    walkTo: at,
    refresh: ut,
    tileAt: wt,
    focusTile: Pe,
    indexOf: He,
    flash: et,
    itemsBetween: ht,
    dayAround: $e
  }, U = Am();
  Ft("resize", dn, () => ne = !0);
  var V = Je(U);
  {
    var ge = (O) => {
      {
        let he = /* @__PURE__ */ I(() => !c());
        z1(O, {
          dayAt: Se,
          get months() {
            return n(Ee);
          },
          get hidden() {
            return n(he);
          }
        });
      }
    };
    Q(V, (O) => {
      n(ce) && O(ge);
    });
  }
  var Ne = m(V, 2);
  kn(Ne, (O) => y(D, O), () => n(D));
  var rt = m(Ne, 2);
  let st;
  var Ge = h(rt);
  return kn(Ge, (O) => y(j, O), () => n(j)), kn(rt, (O) => y(Y, O), () => n(Y)), q(() => {
    ie(Ne, "hidden", !c()), st = je(rt, 1, "canvas", null, st, { selecting: f() }), ie(rt, "hidden", !c());
  }), k(e, U), Rt(jt);
}
const iu = "photos.stack", Ni = { on: !0, level: null };
function Rm(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Ni };
  }
  return t === null || typeof t != "object" ? { ...Ni } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function zm() {
  return Rm(localStorage.getItem(iu));
}
function Ii({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(iu, JSON.stringify(r)), r;
}
function Pm(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function Di(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Cm = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Om = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), Lm = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Nm = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Im = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Dm = /* @__PURE__ */ A('<button type="button" class="pick svelte-1v3p82v"> </button>'), Fm = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), jm = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Bm = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function qm(e, t) {
  At(t, !0);
  let r = J(t, "rows", 19, () => []), a = J(t, "rules", 19, () => []), s = J(t, "root", 3, null), o = J(t, "picked", 3, null), l = J(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ I(() => t.screen.rule !== !1);
  function c(w) {
    const _ = t.screen.id === 0 && a().find((p) => p.predicate === w.key)?.term;
    return _ ? Qs(_) : t.screen.label ? t.screen.label(w) : w.key;
  }
  const u = /* @__PURE__ */ I(() => new Map(r().map((w) => [
    w.key,
    t.screen.rule === !1 ? null : Wc(a(), t.screen.toRule(w, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Zn(), f = Je(v);
  {
    var g = (w) => {
      var _ = Bm(), p = h(_), x = h(p), S = h(x);
      {
        var R = (D) => {
          var C = Cm();
          k(D, C);
        };
        Q(S, (D) => {
          n(i) && D(R);
        });
      }
      var T = m(S), N = h(T), P = m(T, 3);
      {
        var Y = (D) => {
          var C = Om(), G = h(C);
          q(() => B(G, t.screen.heading[1])), k(D, C);
        };
        Q(P, (D) => {
          t.screen.heading[1] && D(Y);
        });
      }
      var j = m(p);
      _t(j, 21, r, ar, (D, C, G) => {
        const L = /* @__PURE__ */ I(() => n(u).get(n(C).key));
        var $ = jm();
        let ee;
        var xe = h($);
        {
          var de = (we) => {
            const ze = /* @__PURE__ */ I(() => l().has(n(C).key));
            var K = Nm(), Oe = h(K);
            let Qe;
            var it = h(Oe);
            {
              var Ve = (Ke) => {
                var tt = Lm();
                k(Ke, tt);
              };
              Q(it, (Ke) => {
                n(ze) && Ke(Ve);
              });
            }
            q(
              (Ke) => {
                Qe = je(Oe, 1, "check svelte-1v3p82v", null, Qe, { on: n(ze) }), ie(Oe, "aria-checked", n(ze)), ie(Oe, "aria-label", `Tick ${Ke ?? ""}`);
              },
              [() => c(n(C))]
            ), X("click", Oe, (Ke) => {
              Ke.stopPropagation(), t.oncheck(n(C), G, Ke.shiftKey);
            }), k(we, K);
          };
          Q(xe, (we) => {
            n(i) && we(de);
          });
        }
        var oe = m(xe), ce = h(oe), pe = h(ce);
        {
          var ke = (we) => {
            var ze = Im(), K = h(ze);
            q(() => {
              ie(ze, "aria-label", d[n(L)]), ie(K, "d", n(L) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), k(we, ze);
          };
          Q(pe, (we) => {
            n(L) && we(ke);
          });
        }
        var ne = m(ce, 2);
        {
          var me = (we) => {
            var ze = Dm(), K = h(ze);
            q(
              (Oe) => {
                ie(ze, "aria-pressed", o() === n(C).key), B(K, Oe);
              },
              [() => c(n(C))]
            ), k(we, ze);
          }, le = (we) => {
            var ze = fn();
            q((K) => B(ze, K), [() => c(n(C))]), k(we, ze);
          };
          Q(ne, (we) => {
            t.screen.sheet !== !1 ? we(me) : we(le, -1);
          });
        }
        var Se = m(oe), Ee = h(Se), Me = m(Se), ye = h(Me), Ie = m(Me);
        {
          var Le = (we) => {
            var ze = Fm(), K = h(ze);
            q(() => B(K, n(C).detail ?? "")), k(we, ze);
          };
          Q(Ie, (we) => {
            t.screen.heading[1] && we(Le);
          });
        }
        q(
          (we, ze) => {
            ee = je($, 1, "svelte-1v3p82v", null, ee, {
              picked: o() === n(C).key,
              clickable: t.screen.sheet !== !1
            }), je(ce, 1, `mark ${n(L) ?? "" ?? ""}`, "svelte-1v3p82v"), ie(ce, "title", d[n(L)] ?? ""), B(Ee, we), B(ye, ze);
          },
          [() => yt(n(C).paths), () => Hn(n(C).bytes)]
        ), X("click", $, () => t.onpick(n(C))), k(D, $);
      }), q(() => B(N, t.screen.heading[0] ?? "")), k(w, _);
    };
    Q(f, (w) => {
      r().length && w(g);
    });
  }
  k(e, v), Rt();
}
Lt(["click"]);
var Hm = /* @__PURE__ */ Dn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Ym = /* @__PURE__ */ A('<button class="menu svelte-1q6vvua"> </button>'), Um = /* @__PURE__ */ A('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Km = /* @__PURE__ */ A('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Fi(e, t) {
  At(t, !0);
  let r = J(t, "error", 3, !1), a = J(t, "action", 3, null), s = J(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  bn(() => (c(), i));
  var u = Km();
  let d;
  var v = h(u);
  {
    var f = (R) => {
      var T = Hm();
      k(R, T);
    };
    Q(v, (R) => {
      r() && R(f);
    });
  }
  var g = m(v, 2), w = h(g), _ = m(g, 2);
  {
    var p = (R) => {
      var T = Ym(), N = h(T);
      q(() => B(N, a().label)), X("click", T, () => {
        a().run(), s()();
      }), k(R, T);
    };
    Q(_, (R) => {
      a() && R(p);
    });
  }
  var x = m(_, 2);
  {
    var S = (R) => {
      var T = Um();
      X("click", T, () => s()()), k(R, T);
    };
    Q(x, (R) => {
      r() && R(S);
    });
  }
  an(u, (R) => sn?.(R)), q(() => {
    d = je(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), B(w, t.text);
  }), Ft("pointerenter", u, i), Ft("pointerleave", u, c), X("focusin", u, i), X("focusout", u, c), cr(1, u, () => Js, () => ({ duration: 180 })), cr(2, u, () => Js, () => ({ duration: 120 })), k(e, u), Rt();
}
Lt(["focusin", "focusout", "click"]);
var Wm = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Gm = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"><!></button>'), Xm = /* @__PURE__ */ A('<span class="twisty svelte-pucy57"></span>'), Vm = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), Zm = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), Jm = /* @__PURE__ */ A('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Qm = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), $m = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), e0 = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), t0 = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), n0 = /* @__PURE__ */ A('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function r0(e, t) {
  At(t, !0);
  let r = J(t, "version", 3, 0), a = J(t, "excludedDirs", 19, () => []), s = J(t, "picked", 3, null), o = J(t, "busy", 3, !1), l = /* @__PURE__ */ te(Ct(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ te(Ct(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ te(Ct(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ te(Ct(/* @__PURE__ */ new Set()));
  async function d(x) {
    y(c, new Set(n(c)).add(x), !0);
    const S = await t.onload(x), R = new Map(n(l)), T = new Set(n(u));
    S ? (R.set(x, S), T.delete(x)) : T.add(x), y(l, R, !0), y(u, T, !0), y(c, new Set([...n(c)].filter((N) => N !== x)), !0);
  }
  function v(x) {
    if (n(i).has(x)) {
      y(i, new Set([...n(i)].filter((S) => S !== x)), !0);
      return;
    }
    y(i, new Set(n(i)).add(x), !0), n(l).has(x) || d(x);
  }
  let f = -1;
  Ot(() => {
    const x = r();
    if (x !== f) {
      f = x, n(i).has(t.root) || y(i, new Set(n(i)).add(t.root), !0);
      for (const S of n(i)) d(S);
    }
  });
  const g = /* @__PURE__ */ I(() => {
    const x = [], S = (P, Y, j, D, C, G) => {
      const L = n(l).get(P), $ = n(i).has(P);
      if (x.push({
        key: P,
        name: Y,
        depth: j,
        paths: D,
        bytes: C,
        deeper: G,
        expanded: $,
        here: L?.here ?? null,
        truncated: !!L?.truncated,
        loading: n(c).has(P),
        failed: n(u).has(P),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Sl(a(), P)
      }), !(!$ || !L))
        for (const ee of L.children)
          S(ee.path, ee.name, j + 1, ee.paths, ee.bytes, ee.deeper);
    }, R = n(l).get(t.root), T = R ? R.children.reduce((P, Y) => P + Y.paths, 0) + R.here.paths : 0, N = R ? R.children.reduce((P, Y) => P + Y.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, T, N, !0), x;
  }), w = 8;
  var _ = n0(), p = m(h(_), 2);
  _t(p, 17, () => n(g), (x) => x.key, (x, S) => {
    var R = t0(), T = Je(R);
    let N;
    var P = h(T);
    let Y;
    var j = m(P, 2);
    {
      var D = (Me) => {
        var ye = Gm(), Ie = h(ye);
        {
          var Le = (ze) => {
            var K = fn("…");
            k(ze, K);
          }, we = (ze) => {
            var K = Wm(), Oe = h(K);
            q(() => ie(Oe, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(ze, K);
          };
          Q(Ie, (ze) => {
            n(S).loading ? ze(Le) : ze(we, -1);
          });
        }
        q(() => {
          ie(ye, "aria-expanded", n(S).expanded), ie(ye, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), ie(ye, "title", n(S).expanded ? "Close" : "Open");
        }), X("click", ye, () => v(n(S).key)), k(Me, ye);
      }, C = (Me) => {
        var ye = Xm();
        k(Me, ye);
      };
      Q(j, (Me) => {
        n(S).deeper ? Me(D) : Me(C, -1);
      });
    }
    var G = m(j, 2);
    {
      var L = (Me) => {
        var ye = Vm(), Ie = h(ye);
        q(() => B(Ie, n(S).key)), k(Me, ye);
      }, $ = (Me) => {
        var ye = Zm(), Ie = h(ye);
        q(() => {
          ie(ye, "title", `Show the kept files in ${n(S).key ?? ""}`), B(Ie, n(S).name);
        }), X("click", ye, () => t.onpick(n(S))), k(Me, ye);
      };
      Q(G, (Me) => {
        n(S).depth === 0 ? Me(L) : Me($, -1);
      });
    }
    var ee = m(G, 2), xe = h(ee), de = m(ee, 2), oe = h(de), ce = m(de, 2), pe = h(ce);
    {
      var ke = (Me) => {
        var ye = Jm();
        q(() => {
          ye.disabled = o() || n(S).excluded, ie(ye, "aria-label", `Exclude ${n(S).name ?? ""}`), ie(ye, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), X("click", ye, () => t.onexclude(n(S))), k(Me, ye);
      };
      Q(pe, (Me) => {
        n(S).depth > 0 && Me(ke);
      });
    }
    var ne = m(T, 2);
    {
      var me = (Me) => {
        var ye = Qm();
        let Ie;
        q((Le) => Ie = It(ye, "", Ie, Le), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
          })
        ]), k(Me, ye);
      }, le = (Me) => {
        var ye = $m();
        let Ie;
        var Le = h(ye);
        q(
          (we, ze, K) => {
            Ie = It(ye, "", Ie, we), B(Le, `${ze ?? ""} files directly inside · ${K ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
            }),
            () => yt(n(S).here.paths),
            () => Hn(n(S).here.bytes)
          ]
        ), k(Me, ye);
      };
      Q(ne, (Me) => {
        n(S).expanded && n(S).failed ? Me(me) : n(S).expanded && n(S).here && n(S).here.paths > 0 && Me(le, 1);
      });
    }
    var Se = m(ne, 2);
    {
      var Ee = (Me) => {
        var ye = e0();
        let Ie;
        q((Le) => Ie = It(ye, "", Ie, Le), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
          })
        ]), k(Me, ye);
      };
      Q(Se, (Me) => {
        n(S).truncated && Me(Ee);
      });
    }
    q(
      (Me, ye, Ie) => {
        N = je(T, 1, "row svelte-pucy57", null, N, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), Y = It(P, "", Y, Me), B(xe, ye), B(oe, Ie);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, w) * 11}px` }),
        () => yt(n(S).paths),
        () => Hn(n(S).bytes)
      ]
    ), k(x, R);
  }), k(e, _), Rt();
}
Lt(["click"]);
var a0 = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), s0 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), o0 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), l0 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), i0 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), c0 = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), u0 = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), d0 = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function f0(e, t) {
  At(t, !0);
  const r = "photos.glass", a = [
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
        ["headerSide", "Sides", 0, (L) => Math.floor(L / 2), 1],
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
  let i = /* @__PURE__ */ te(Ct(Sf())), c = /* @__PURE__ */ te(!0), u = /* @__PURE__ */ te(!1), d = /* @__PURE__ */ te(Ct(xl())), v = /* @__PURE__ */ te(Ct(window.innerWidth));
  const f = (L) => n(d) === "light" ? L.light : L.dark, g = (L) => L in aa ? aa : zr, w = (L) => `rgba(${L.r}, ${L.g}, ${L.b}, ${L.a})`, _ = /* @__PURE__ */ I(() => JSON.stringify(n(i), null, 2));
  bn(() => {
    const L = localStorage.getItem(r);
    if (L)
      try {
        y(i, yo(JSON.parse(L)), !0);
        return;
      } catch {
      }
    bl();
  });
  function p(L) {
    y(i, yo({ ...n(i), ...L }), !0), localStorage.setItem(r, JSON.stringify(n(i))), y(u, !1);
  }
  function x(L) {
    y(i, yo(L), !0), localStorage.setItem(r, JSON.stringify(n(i))), y(u, !1);
  }
  function S(L) {
    p({ [L]: g(L)[L] });
  }
  function R() {
    y(d, kl(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function T() {
    await navigator.clipboard.writeText(n(_)), y(u, !0);
  }
  var N = d0();
  let P;
  var Y = h(N), j = m(h(Y), 4), D = h(j), C = m(Y, 2);
  {
    var G = (L) => {
      var $ = u0();
      {
        const Qe = (Ve, Ke = Tt, tt = Tt, ot = Tt) => {
          var at = a0();
          let ut;
          q(() => {
            ut = je(at, 1, "undo svelte-1hh0fwb", null, ut, { idle: !tt() }), ie(at, "aria-label", `Reset ${Ke() ?? ""}`);
          }), X("click", at, function(...wt) {
            ot()?.apply(this, wt);
          }), k(Ve, at);
        };
        var ee = m(h($), 2);
        _t(ee, 17, () => a, ar, (Ve, Ke) => {
          var tt = o0(), ot = h(tt), at = h(ot), ut = m(ot, 2), wt = h(ut), Pe = m(ut, 2);
          _t(Pe, 17, () => n(Ke).rows, ar, (He, et) => {
            var ht = /* @__PURE__ */ I(() => ca(n(et), 5));
            let $e = () => n(ht)[0], We = () => n(ht)[1], bt = () => n(ht)[2], St = () => n(ht)[3], jt = () => n(ht)[4];
            const U = /* @__PURE__ */ I(() => n(i)[$e()] !== g($e())[$e()]), V = /* @__PURE__ */ I(() => typeof St() == "function" ? St()(n(v)) : St());
            var ge = s0();
            let Ne;
            var rt = h(ge), st = h(rt), Ge = m(rt, 2), O = m(Ge, 2), he = m(O, 2);
            Qe(he, We, () => n(U), () => () => S($e())), q(() => {
              Ne = je(ge, 1, "row svelte-1hh0fwb", null, Ne, { moved: n(U) }), B(st, We()), ie(Ge, "min", bt()), ie(Ge, "max", n(V)), ie(Ge, "step", jt()), ie(Ge, "aria-label", We()), Rr(Ge, n(i)[$e()]), ie(O, "min", bt()), ie(O, "max", n(V)), ie(O, "step", jt()), ie(O, "aria-label", `${We() ?? ""} value`), Rr(O, n(i)[$e()]);
            }), X("input", Ge, (Te) => p({ [$e()]: Number(Te.currentTarget.value) })), X("input", O, (Te) => p({ [$e()]: Number(Te.currentTarget.value) })), k(He, ge);
          }), q(() => {
            B(at, n(Ke).title), B(wt, n(Ke).note);
          }), k(Ve, tt);
        });
        var xe = m(ee, 2), de = h(xe), oe = m(xe, 2), ce = h(oe), pe = m(oe, 2);
        _t(pe, 17, () => kf, ar, (Ve, Ke) => {
          const tt = /* @__PURE__ */ I(() => f(n(Ke))), ot = /* @__PURE__ */ I(() => n(i)[n(tt)]), at = /* @__PURE__ */ I(() => n(Ke).base[n(tt)]);
          var ut = i0(), wt = h(ut), Pe = h(wt), He = m(Pe), et = h(He), ht = m(wt, 2), $e = h(ht), We = m(ht, 2);
          _t(We, 17, () => o, ar, (U, V) => {
            var ge = /* @__PURE__ */ I(() => ca(n(V), 3));
            let Ne = () => n(ge)[0], rt = () => n(ge)[1], st = () => n(ge)[2];
            const Ge = /* @__PURE__ */ I(() => n(ot)[Ne()] !== n(at)[Ne()]);
            var O = l0();
            let he;
            var Te = h(O), Z = h(Te), re = m(Te, 2), ve = m(re, 2), H = m(ve, 2);
            Qe(H, rt, () => n(Ge), () => () => p({
              [n(tt)]: { ...n(ot), [Ne()]: n(at)[Ne()] }
            })), q(() => {
              he = je(O, 1, "row svelte-1hh0fwb", null, he, { moved: n(Ge) }), B(Z, rt()), ie(re, "max", st()), ie(re, "step", st() === 1 ? 0.01 : 1), ie(re, "aria-label", `${n(d) ?? ""} ${s[n(Ke).dark].title ?? ""} ${rt() ?? ""}`), Rr(re, n(ot)[Ne()]), ie(ve, "max", st()), ie(ve, "step", st() === 1 ? 0.01 : 1), ie(ve, "aria-label", `${n(d) ?? ""} ${s[n(Ke).dark].title ?? ""} ${rt() ?? ""} value`), Rr(ve, n(ot)[Ne()]);
            }), X("input", re, (fe) => p({
              [n(tt)]: {
                ...n(ot),
                [Ne()]: Number(fe.currentTarget.value)
              }
            })), X("input", ve, (fe) => p({
              [n(tt)]: {
                ...n(ot),
                [Ne()]: Number(fe.currentTarget.value)
              }
            })), k(U, O);
          });
          var bt = m(We, 2);
          let St;
          var jt = h(bt);
          q(
            (U, V) => {
              B(Pe, `${s[n(Ke).dark].title ?? ""} `), B(et, n(d)), B($e, s[n(Ke).dark].note), St = It(bt, "", St, U), B(jt, V);
            },
            [
              () => ({ background: w(n(ot)) }),
              () => w(n(ot))
            ]
          ), k(Ve, ut);
        });
        var ke = m(pe, 2), ne = m(h(ke), 4);
        let it;
        var me = h(ne), le = h(me), Se = m(me, 2);
        Qe(Se, () => "Blur at the edge", () => n(i).blurEdge !== aa.blurEdge, () => () => S("blurEdge"));
        var Ee = m(ke, 2), Me = m(h(Ee), 4);
        _t(Me, 21, () => l, ar, (Ve, Ke) => {
          var tt = /* @__PURE__ */ I(() => ca(n(Ke), 2));
          let ot = () => n(tt)[0], at = () => n(tt)[1];
          var ut = c0(), wt = h(ut), Pe = h(wt), He = m(wt);
          q(() => {
            B(Pe, ot()), B(He, ` — ${at() ?? ""}`);
          }), k(Ve, ut);
        });
        var ye = m(Ee, 2), Ie = m(h(ye), 4), Le = h(Ie), we = m(Le, 2), ze = m(we, 2), K = h(ze), Oe = m(Ie, 2);
        q(() => {
          B(de, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), B(ce, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), it = je(ne, 1, "row toggle svelte-1hh0fwb", null, it, { moved: n(i).blurEdge !== aa.blurEdge }), nf(le, n(i).blurEdge), B(K, n(u) ? "Copied" : "Copy"), Rr(Oe, n(_));
        }), X("click", oe, R), X("change", le, (Ve) => p({ blurEdge: Ve.currentTarget.checked })), X("click", Le, () => x(zr)), X("click", we, () => x(aa)), X("click", ze, T);
      }
      k(L, $);
    };
    Q(C, (L) => {
      n(c) && L(G);
    });
  }
  q(() => {
    P = je(N, 1, "tuner svelte-1hh0fwb", null, P, { folded: !n(c) }), ie(j, "title", n(c) ? "Fold away" : "Open"), B(D, n(c) ? "–" : "+");
  }), Pc("innerWidth", (L) => y(v, L, !0)), X("click", j, () => y(c, !n(c))), k(e, N), Rt();
}
Lt(["click", "input", "change"]);
function Lo(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var h0 = /* @__PURE__ */ A('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), v0 = /* @__PURE__ */ A('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), g0 = /* @__PURE__ */ A('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), p0 = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), m0 = /* @__PURE__ */ A("<h2> </h2>"), _0 = /* @__PURE__ */ A('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), b0 = /* @__PURE__ */ A('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), w0 = /* @__PURE__ */ A('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), y0 = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div>'), x0 = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">Loading…</div>'), k0 = /* @__PURE__ */ A("<!> <!> <!>", 1), S0 = /* @__PURE__ */ A('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), M0 = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), E0 = /* @__PURE__ */ A(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), T0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), A0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), R0 = /* @__PURE__ */ A('<div class="empty svelte-1n46o8q"><!></div>'), z0 = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), P0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), C0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), O0 = /* @__PURE__ */ A('<button class="svelte-1n46o8q">Add photos</button>'), L0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), N0 = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), I0 = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function D0(e, t) {
  At(t, !0);
  const r = location.pathname === "/tune", a = new vv("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ I(() => a.current ? mp : Fg);
  let o = /* @__PURE__ */ te("grid"), l = /* @__PURE__ */ te(0), i = /* @__PURE__ */ te(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ te(Ct([])), u = /* @__PURE__ */ te(null), d = /* @__PURE__ */ te(null), v = /* @__PURE__ */ te(Ct(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ te(null), g = /* @__PURE__ */ te(null), w = /* @__PURE__ */ te(null), _ = /* @__PURE__ */ te(null), p = /* @__PURE__ */ te(null), x = /* @__PURE__ */ te(!1), S = /* @__PURE__ */ te(!1), R = /* @__PURE__ */ te(!1), T = /* @__PURE__ */ te(!1), N = /* @__PURE__ */ te(Ct({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), P = /* @__PURE__ */ te(null), Y = /* @__PURE__ */ te(null), j = /* @__PURE__ */ te(null), D = /* @__PURE__ */ te(0), C = /* @__PURE__ */ te(null), G = /* @__PURE__ */ te(Ct({})), L = /* @__PURE__ */ te("newest");
  const $ = /* @__PURE__ */ I(() => n(L) === "newest" || n(L) === "oldest");
  let ee = /* @__PURE__ */ te(Ct(
    Iv()
    // how much each style counts in Best photos, remembered too
  ));
  const xe = /* @__PURE__ */ I(() => n(C)?.mix?.sorts.includes(n(L)) ? n(C).mix.groups : null);
  let de = /* @__PURE__ */ te(Ct(
    _f()
    // "above" their days, "beside" them, or "off"
  )), oe = /* @__PURE__ */ te(Ct(zm())), ce = /* @__PURE__ */ te(Ct(
    fg()
    // how large the photographs are drawn, remembered too
  )), pe = /* @__PURE__ */ te(null), ke = /* @__PURE__ */ te(null), ne = /* @__PURE__ */ te(null), me = /* @__PURE__ */ te(null), le = /* @__PURE__ */ te(Ct({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Se = /* @__PURE__ */ I(() => n(ne) ? n(me) : n(ke)), Ee = /* @__PURE__ */ I(() => n(ne) ? n(le) : n(N)), Me = /* @__PURE__ */ I(() => n(o) === "grid" && !n(ne) && n(N).total === null ? n(Y) : null);
  let ye = /* @__PURE__ */ te(null), Ie = /* @__PURE__ */ te(!1), Le = /* @__PURE__ */ te(Ct([])), we = /* @__PURE__ */ te(null), ze = null;
  const K = /* @__PURE__ */ I(() => $l[n(l)]), Oe = /* @__PURE__ */ I(() => n(K).table !== !1), Qe = /* @__PURE__ */ I(() => n(Oe) || n(K).tree === !0), it = /* @__PURE__ */ I(() => n(K).sheet !== !1 && (n(d) !== null || !n(Qe))), Ve = /* @__PURE__ */ I(() => ({
    sort: n(L),
    ...n(xe) && { mix: Lv(Ov(n(ee), n(xe))) },
    ...Object.fromEntries(Object.entries(n(G)).filter(([, E]) => E.length > 0))
  })), Ke = /* @__PURE__ */ I(() => ({ ...n(Ve), ...Di(n(oe)) })), tt = /* @__PURE__ */ I(() => n(G).kind?.length ? { kind: n(G).kind } : {}), ot = /* @__PURE__ */ I(() => ({ sort: "oldest", day: n(ne)?.day, ...n(tt) })), at = /* @__PURE__ */ I(() => ({ ...n(ot), ...Di(n(oe)) })), ut = /* @__PURE__ */ I(() => n(oe).on ? "deck" : "plain"), wt = /* @__PURE__ */ I(() => n(Le).map((E) => E.key)), Pe = /* @__PURE__ */ I(() => y1(n(Le))), He = /* @__PURE__ */ I(() => ou(n(oe)));
  Ot(() => {
    n(He), nn(() => {
      y(Le, [], !0), n(
        j
        // it would bring back stacks that are gone
      )?.undo && y(j, null);
    });
  }), Ot(() => {
    n(Ke), nn(() => {
      y(we, null);
    });
  });
  const et = (E) => n(o) === "grid" ? `grid:${JSON.stringify(E)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, ht = /* @__PURE__ */ I(() => et(n(Ve))), $e = /* @__PURE__ */ I(() => et(n(Ke))), We = /* @__PURE__ */ I(() => n(K).rule === !1 || n(v).size === 0 ? [] : n(c).filter((E) => n(v).has(E.key)).map((E) => n(K).toRule(E, n(i))).filter((E) => E && Wc(n(g)?.rules ?? [], E) !== "exclude")), bt = /* @__PURE__ */ I(() => (n(g)?.rules ?? []).filter((E) => E.decision === "exclude" && E.term?.column === "dir_under").map((E) => String(E.term.value).replace(/[\\/]+$/, "").toLowerCase())), St = uf();
  function jt(E, se = null) {
    const { text: Re, again: ft, soon: Mt } = wp(E, zn);
    if (zn && se && ft && n(o) === "grid" && !n(ne) && n(N).total === null) {
      const Ut = String(E).includes("/api/") ? "Your photos did not load" : Re;
      y(
        Y,
        {
          text: Ut,
          soon: Mt,
          retries: new Set(n(Y)?.retries).add(se)
        },
        !0
      );
      return;
    }
    const Zt = new Set(n(P)?.retries);
    se && ft && Zt.add(se), y(P, { text: Re, retries: Zt }, !0);
  }
  function U() {
    const { retries: E } = n(P);
    y(P, null);
    for (const se of E) se();
  }
  function V() {
    for (const E of n(Y).retries) E();
  }
  Ot(() => {
    if (!n(Me)?.soon) return;
    const E = setInterval(() => document.hidden || V(), 2e4);
    return () => clearInterval(E);
  });
  async function ge(E, se = null) {
    try {
      return n(P)?.retries.size || y(P, null), await E();
    } catch (Re) {
      return jt(Re, se), null;
    }
  }
  function Ne(E, { undo: se = null } = {}) {
    y(j, { text: E, undo: se }, !0);
  }
  const rt = () => n(Se)?.refresh();
  async function st(E) {
    const se = await E;
    return n(P)?.retries.has(rt) && y(P, null), se;
  }
  function Ge({ error: E, ...se }) {
    return E && jt(E, rt), se;
  }
  const O = Cc(
    () => {
      y(S, !0), ge(async () => {
        const E = n(d), se = E?.at === "end" || E?.at === void 0 ? void 0 : 0, { stale: Re, value: ft } = await St(() => Kt.counts(E, se));
        Re || (y(g, ft, !0), y(w, E, !0));
      }).finally(() => {
        y(S, !1);
      });
    },
    220
  );
  async function he() {
    y(_, "loading");
    const E = await ge(() => Kt.files());
    y(_, E, !0), y(x, !1), y(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Te(E = !1) {
    if (n(o) !== "triage" || !n(Oe)) {
      y(c, [], !0);
      return;
    }
    y(T, !0);
    const se = n(K).name === "source_folder" && n(i) ? { root: n(i) } : {};
    E && (se.live = "1");
    const Re = await ge(() => Kt.screen(n(K).name, se));
    y(c, Re?.rows ?? [], !0), y(T, !1);
  }
  let Z = !1;
  Ot(() => {
    n(l), n(o), nn(() => {
      y(u, null), y(d, null), y(i, null), De(), n(o) === "triage" && (Te(), O.now(), Z || (Z = !0, he()));
    });
  }), Ot(() => {
    n(i), nn(() => {
      n(o) === "triage" && (De(), Te());
    });
  });
  async function re() {
    await ge(
      async () => {
        y(C, await Kt.facets(), !0);
      },
      re
    );
  }
  bn(re), Ot(() => {
    if (!n(C)) return;
    const E = n(C).stacking?.levels ?? [];
    nn(() => {
      const se = Pm(n(oe), E);
      se !== n(oe) && y(oe, Ii(se), !0);
    });
  });
  function ve(E, se) {
    y(G, { ...n(G), [E]: se }, !0);
  }
  function H(E) {
    if (n(K).sheet !== !1) {
      if (n(K).drill && !n(i)) {
        y(u, E.key, !0), y(
          d,
          {
            ...n(K).toRule(E, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), y(i, E.key, !0), O();
        return;
      }
      y(u, E.key, !0), y(
        d,
        {
          ...n(K).toRule(E, n(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), O();
    }
  }
  function fe(E, se, Re) {
    const ft = new Set(n(v)), Mt = !ft.has(E.key), Zt = Re && n(f) !== null ? n(c).findIndex((pt) => pt.key === n(f)) : -1, [Ut, Dt] = Zt < 0 ? [se, se] : Zt < se ? [Zt, se] : [se, Zt];
    for (let pt = Ut; pt <= Dt; pt++)
      Mt ? ft.add(n(c)[pt].key) : ft.delete(n(c)[pt].key);
    y(v, ft, !0), y(f, E.key, !0);
  }
  function De() {
    y(v, /* @__PURE__ */ new Set(), !0), y(f, null);
  }
  function Xe(E) {
    y(d, E, !0), y(
      u,
      null
      // it no longer corresponds to a row
    ), O();
  }
  function Ye(E = !1) {
    y(d, null), y(u, null), E && y(i, null), O.now();
  }
  async function Ae() {
    y(
      x,
      !0
      // the distinct-content number now says so on its face
    ), _d(D), await Te(), O.now();
  }
  async function Be() {
    if (!n(d)) return;
    y(R, !0);
    const E = n(d).at === "end" ? void 0 : 0, se = await ge(() => Kt.addRule(
      {
        column: n(d).column,
        op: n(d).op,
        value: n(d).value,
        decision: n(d).decision ?? "exclude",
        note: `screen ${n(K).id} ${n(K).title}`
      },
      E
    ));
    y(R, !1), se && (y(d, null), y(u, null), await Ae());
  }
  async function qe() {
    const E = n(We);
    if (!E.length) {
      De();
      return;
    }
    y(R, !0);
    for (const se of E)
      if (!await ge(() => Kt.addRule({
        column: se.column,
        op: se.op,
        value: se.value,
        decision: "exclude",
        note: `screen ${n(K).id} ${n(K).title}`
      }))) break;
    y(R, !1), De(), y(d, null), y(u, null), await Ae();
  }
  async function Fe(E) {
    if (!E || Sl(n(bt), E)) return;
    y(R, !0);
    const se = await ge(() => Kt.addRule({
      column: "dir_under",
      op: "=",
      value: E,
      decision: "exclude",
      note: `screen ${n(K).id} ${n(K).title}`
    }));
    y(R, !1), se && await Ae();
  }
  const lt = (E) => Fe(Kc(E.p ?? "")), dt = (E) => Fe(E.key);
  async function ct(E) {
    y(R, !0), await ge(() => Kt.deleteRule(E.id)), y(R, !1), await Ae();
  }
  async function gt(E, se) {
    y(R, !0), await ge(() => Kt.moveRule(E.id, se)), y(R, !1), await Ae();
  }
  async function Bt() {
    await ge(async () => {
      y(C, await Kt.facets(), !0);
    });
  }
  async function Jt(E, se) {
    const Re = await ge(() => Kt.override(E.s, se));
    return Re ? (y(x, !0), O(), Re.decision) : E.o ?? null;
  }
  async function Nt(E) {
    if (n(o) !== "grid") return Kt.page(n(d), E);
    const se = n($e), Re = E ? 1e3 : 200, ft = await st(Kt.photos({ limit: Re, ...n(Ke), ...E || {} }));
    return n(Le).length && se === n($e) && y(Le, b1(n(Le), ft.photos.map(ya)), !0), ft;
  }
  const Vt = (E) => E.m ?? [{ id: E.id, s: E.s, w: E.w, h: E.h }];
  function ae(E, se, Re, ft = !1) {
    if (n(o) === "grid") {
      if (n(Ie) && !n(ne)) {
        if (ft && n(we) !== null) {
          const Mt = n(ke)?.itemsBetween(n(we), Re) ?? [];
          y(Le, Ro(n(Le), Mt.map(ya), !Ue(E)), !0);
        } else
          y(Le, hi(n(Le), ya(E)), !0);
        y(we, Re, !0);
        return;
      }
      Ce(E, se, Re);
      return;
    }
    ge(() => Kt.revealOrigin(E.id));
  }
  function Ce(E, se, Re) {
    y(
      pe,
      {
        name: E.k ?? null,
        frames: Vt(E),
        cover: E.id,
        origin: se && Mm(se),
        prints: se ? Em(se) : /* @__PURE__ */ new Map(),
        at: Re,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Ue = (E) => n(Le).some((se) => se.key === no(E));
  function mt(E, se) {
    ze = {
      from: n(Le),
      adding: E === null || !Ue(E)
    }, se !== null && y(we, se, !0);
  }
  function _e(E) {
    y(Le, Ro(ze.from, E.map(ya), ze.adding), !0);
  }
  function Ht() {
    ze = null;
  }
  function Wt() {
    y(Le, [], !0), y(we, null);
  }
  function Gt() {
    const E = n(Le);
    Wt(), !(E.length < 2) && Ne("Selection cleared", {
      undo: () => {
        y(Ie, !0), y(Le, E, !0);
      }
    });
  }
  function Sn(E, se) {
    y(Ie, !0), y(Le, hi(n(Le), ya(E)), !0), y(we, se, !0);
  }
  async function Cn(E, se = !1) {
    const Re = n($e), { from: ft, items: Mt } = await n(ke)?.dayAround(E) ?? { from: E, items: [] };
    !Mt.length || Re !== n($e) || (y(Ie, !0), y(Le, Ro(n(Le), Mt.map(ya), se || !Mt.every(Ue)), !0), y(we, ft, !0));
  }
  function jr(E, se) {
    n(Ie) ? Cn(se) : E && qr({ day: E }, se);
  }
  const wn = /* @__PURE__ */ I(() => n(pe) !== null && Lo(n(pe).at, -1, n(Ee).count, n(Ee).exhausted) !== null), tn = /* @__PURE__ */ I(() => n(pe) !== null && Lo(n(pe).at, 1, n(Ee).count, n(Ee).exhausted) !== null), ur = 120;
  let er = !1, Zr = 0;
  async function Ba(E, se = !1) {
    const Re = performance.now();
    if (!n(pe) || er || se && Re - Zr < ur) return;
    const ft = Lo(n(pe).at, E, n(Ee).count, n(Ee).exhausted);
    if (ft !== null) {
      Zr = Re, er = !0;
      try {
        const Mt = await n(Se)?.walkTo(ft);
        if (!Mt || !n(pe)) return;
        Ce(Mt.item, Mt.tile, ft), n(pe).still = !0;
      } finally {
        er = !1;
      }
    }
  }
  Ot(() => {
    const E = n(pe)?.at;
    if (E === void 0 || zn && !n(pe).still) return;
    const se = setTimeout(
      () => {
        for (const Re of [E + 1, E - 1]) {
          const ft = Re >= 0 && Re < n(Ee).count ? n(Se)?.tileAt(Re)?.item : null;
          ft && !(zn && ft.m) && (new Image().src = to(ft.s));
        }
      },
      200
    );
    return () => clearTimeout(se);
  });
  async function qa() {
    const E = n(pe)?.at ?? null;
    y(pe, null), await Xr(), E !== null && n(Se)?.focusTile(E);
  }
  function tr(E) {
    ge(() => Kt.revealPhoto(E.id));
  }
  let Mn = /* @__PURE__ */ te(!1);
  async function Br(E) {
    if (n(Mn)) return !1;
    y(Mn, !0);
    try {
      return await ge(async () => (await Kt.fixStack(E), !0)) ? (n(
        ne
        // hidden, so it waits until it is shown
      ) && n(ke)?.refresh(), await n(Se)?.refresh(), !0) : !1;
    } finally {
      y(Mn, !1);
    }
  }
  async function Jr(E, se) {
    const { frames: Re, cover: ft, taken: Mt } = n(pe), Zt = E === "cover" ? Mp(Re, se) : E === "remove" ? Ep(se) : Tp(Re, Mt);
    if (!await Br(Zt) || (Ne(E === "reset" && Re.length === 1 ? "Put back in its stack" : ys[E]), !n(pe))) return;
    const Ut = E === "remove" ? Re.filter((On) => On.id !== se.id) : Re, Dt = E === "cover" ? se : Ut.find((On) => On.id === ft) ?? Ut[0], pt = await n(Se)?.indexOf(Dt.id) ?? -1;
    if (!n(pe)) return;
    if (pt < 0) {
      y(pe, null);
      return;
    }
    const { item: yn, tile: Yn } = n(Se).tileAt(pt);
    Ce(yn, Yn, pt), n(pe).still = !0, n(pe).taken = E === "remove" ? [...Mt, se.s] : E === "reset" ? [] : Mt;
  }
  const ys = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Qr() {
    const [E] = n(Le)[0].ids, { photos: se } = n(Pe);
    if (!await Br(Sp(n(Le)))) return;
    Wt(), Ne(`Stacked ${yt(se)} photos`);
    const Re = await n(ke)?.indexOf(E) ?? -1;
    Re >= 0 && n(ke).flash(Re);
  }
  function xs(E, se, Re, ft, Mt) {
    y(ye, { item: E, tile: se, at: Re, x: ft, y: Mt }, !0);
  }
  function ks() {
    const E = n(ye)?.at ?? null;
    y(ye, null), E !== null && n(Se)?.focusTile(E);
  }
  function Ss({ item: E, tile: se, at: Re }) {
    return [
      {
        label: E.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ce(E, se, Re)
      },
      ...n(ne) ? [] : [
        {
          label: "Same day",
          run: () => qr({ photo: E.id }, Re)
        }
      ],
      ...zn ? [] : [{ label: "Show in folder", run: () => tr(E) }],
      ...n(ne) ? [] : [
        {
          label: Ue(E) ? "Deselect" : "Select",
          run: () => Sn(E, Re)
        }
      ],
      ...n(Ie) && !n(ne) && n($) && n(de) !== "off" ? [{ label: "Select whole day", run: () => Cn(Re, !0) }] : []
    ];
  }
  const Yt = (E) => Kt.day({ photo: E, ...n(tt) }).catch(() => null), dr = (E) => location.pathname + (E ? `?day=${E}` : "");
  async function En(E, se) {
    const Re = await ge(() => Kt.day({ ...E, ...n(tt) }), se);
    return Re && !Re.day && Ne("That photo has no date, so it is not in any day"), Re?.day ? Re : null;
  }
  let xr = null;
  async function qr(E, se) {
    const Re = await En(E, () => qr(E, se));
    if (!Re || n(ne)) return;
    const ft = E.photo ?? null;
    y(pe, null), xr = se, n(
      ke
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: ft, entered: !0 }, "", dr(Re.day)), y(ne, { ...Re, photo: ft }, !0);
  }
  async function Ms(E) {
    const se = await En({ day: E }, () => Ms(E));
    !se || !n(ne) || (history.replaceState({ ...history.state, photo: null }, "", dr(se.day)), y(ne, { ...se, photo: null }, !0));
  }
  function $r() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", dr(null)), Ha();
  }
  async function Ha() {
    y(pe, null), y(ye, null), n(ne) && (y(ne, null), await Xr(), xr !== null && n(ke)?.flash(xr), xr = null);
  }
  async function ea() {
    const E = new URLSearchParams(location.search).get("day"), se = E ? await En({ day: E }, ea) : null;
    if (!se) {
      Ha();
      return;
    }
    y(pe, null), y(ye, null), y(ne, { ...se, photo: history.state?.photo ?? null }, !0);
  }
  bn(ea), Ot(() => {
    const E = n(ne)?.photo, se = n(me);
    !E || !se || nn(async () => {
      const Re = await se.indexOf(E);
      Re < 0 || n(ne)?.photo !== E || (await se.walkTo(Re), se.flash(Re));
    });
  });
  const Hr = (E) => st(Kt.photos({ limit: 500, ...n(at), ...E || {} }));
  async function Es() {
    const { photos: E } = n(Pe);
    try {
      await navigator.clipboard.writeText(k1(
        {
          stacking: n(oe),
          sort: n(L),
          filters: n(G)
        },
        n(Le)
      )), Ne(`Copied the ${E === 1 ? "id" : "ids"} of ${yt(E)} ${E === 1 ? "photo" : "photos"}`);
    } catch {
      y(
        P,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Ts(E) {
    E.key !== "Escape" || n(o) !== "grid" || n(pe) || n(ye) || document.querySelector(".popover") || (n(ne) ? $r() : n(Le).length ? Gt() : y(Ie, !1));
  }
  Ot(() => {
    document.title = n(ne) ? `${Or(n(ne).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Ya = I0();
  Ft("popstate", dn, ea), Ft("keydown", dn, Ts, !0);
  var Ua = Je(Ya);
  {
    var Ka = (E) => {
      var se = g0(), Re = h(se);
      {
        var ft = (Ut) => {
          var Dt = h0();
          k(Ut, Dt);
        }, Mt = (Ut) => {
          var Dt = v0(), pt = Je(Dt), yn = h(pt), Yn = m(pt, 2);
          q(() => B(yn, n(Me).text)), X("click", Yn, V), k(Ut, Dt);
        };
        Q(Re, (Ut) => {
          n(Me).soon ? Ut(ft) : Ut(Mt, -1);
        });
      }
      var Zt = m(Re, 2);
      X("click", Zt, () => ge(Kt.signOut)), k(E, se);
    }, As = (E) => {
      var se = Zn(), Re = Je(se);
      {
        let ft = /* @__PURE__ */ I(() => n($) ? n(de) : null), Mt = /* @__PURE__ */ I(() => !zn && n(oe).on && n(Le).length > 1 ? Qr : null), Zt = /* @__PURE__ */ I(() => zn ? () => ge(Kt.signOut) : null);
        Ud(Re, () => n(s), (Ut, Dt) => {
          Dt(Ut, {
            get facets() {
              return n(C);
            },
            get filters() {
              return n(G);
            },
            get sort() {
              return n(L);
            },
            get dates() {
              return n(ft);
            },
            get stacking() {
              return n(oe);
            },
            get total() {
              return n(Ee).total;
            },
            get tiles() {
              return n(Ee).tiles;
            },
            get stacked() {
              return n(Ee).stacked;
            },
            get loading() {
              return n(Ee).loading;
            },
            get day() {
              return n(ne);
            },
            onday: Ms,
            onleaveday: $r,
            get selecting() {
              return n(Ie);
            },
            get selectedTally() {
              return n(Pe);
            },
            onfilter: ve,
            onsort: (pt) => y(L, pt, !0),
            get mixes() {
              return n(xe);
            },
            get mix() {
              return n(ee);
            },
            onmix: (pt) => y(ee, Dv(pt), !0),
            ondates: (pt) => y(de, bf(pt), !0),
            onstack: (pt) => y(oe, Ii(pt), !0),
            get size() {
              return n(ce);
            },
            onzoom: (pt) => y(ce, hg(pt), !0),
            onclear: () => y(G, {}, !0),
            onselecting: (pt) => {
              y(Ie, pt, !0), pt || Gt();
            },
            oncopy: Es,
            get onstackthese() {
              return n(Mt);
            },
            get fixing() {
              return n(Mn);
            },
            ondeselect: Gt,
            ontriage: () => y(o, "triage"),
            get onsignout() {
              return n(Zt);
            }
          });
        });
      }
      k(E, se);
    };
    Q(Ua, (E) => {
      n(Me) ? E(Ka) : n(o) === "grid" && E(As, 1);
    });
  }
  var Wa = m(Ua, 2);
  {
    var vo = (E) => {
      f0(E, {});
    };
    Q(Wa, (E) => {
      r && E(vo);
    });
  }
  var ma = m(Wa, 2);
  let Ga;
  var b = h(ma);
  {
    var M = (E) => {
      var se = S0(), Re = h(se), ft = m(Re, 4);
      _t(ft, 21, () => $l, ar, (Qt, vn, fr) => {
        var Xt = p0();
        let Ln;
        var nr = h(Xt), kr = h(nr), gn = m(nr, 1, !0);
        q(() => {
          Ln = je(Xt, 1, "nav svelte-1n46o8q", null, Ln, { on: fr === n(l) }), ie(Xt, "aria-current", fr === n(l) ? "page" : void 0), B(kr, n(vn).id), B(gn, n(vn).title);
        }), X("click", Xt, () => y(l, fr, !0)), k(Qt, Xt);
      });
      var Mt = m(ft, 2);
      {
        var Zt = (Qt) => {
          var vn = m0(), fr = h(vn);
          q(() => B(fr, n(K).picker)), k(Qt, vn);
        };
        Q(Mt, (Qt) => {
          n(K).picker && Qt(Zt);
        });
      }
      var Ut = m(Mt, 2);
      {
        var Dt = (Qt) => {
          var vn = k0(), fr = Je(vn);
          {
            var Xt = (gn) => {
              var Tn = y0(), An = h(Tn);
              {
                var rr = (vr) => {
                  var gr = _0(), Rn = Je(gr), pr = /* @__PURE__ */ I(() => Ye.bind(null, !0)), Za = m(Rn, 2), Ja = h(Za);
                  q(() => B(Ja, `in ${n(i) ?? ""}`)), X("click", Rn, function(...Qa) {
                    n(pr)?.apply(this, Qa);
                  }), k(vr, gr);
                }, hr = (vr) => {
                  var gr = w0(), Rn = Je(gr), pr = h(Rn), Za = m(Rn, 2);
                  {
                    var Ja = (Qa) => {
                      var fu = b0();
                      k(Qa, fu);
                    };
                    Q(Za, (Qa) => {
                      n(c)[0]?.scope === "whole inventory" && Qa(Ja);
                    });
                  }
                  q(() => B(pr, n(K).relive)), X("click", Rn, () => Te(!0)), k(vr, gr);
                };
                Q(An, (vr) => {
                  n(K).drill && n(i) ? vr(rr) : vr(hr, -1);
                });
              }
              k(gn, Tn);
            };
            Q(fr, (gn) => {
              (n(K).drill && n(i) || n(K).relive) && gn(Xt);
            });
          }
          var Ln = m(fr, 2);
          {
            var nr = (gn) => {
              var Tn = x0();
              k(gn, Tn);
            };
            Q(Ln, (gn) => {
              n(T) && gn(nr);
            });
          }
          var kr = m(Ln, 2);
          {
            let gn = /* @__PURE__ */ I(() => n(g)?.rules ?? []);
            qm(kr, {
              get rows() {
                return n(c);
              },
              get screen() {
                return n(K);
              },
              get root() {
                return n(i);
              },
              get checked() {
                return n(v);
              },
              get rules() {
                return n(gn);
              },
              get picked() {
                return n(u);
              },
              onpick: H,
              oncheck: fe
            });
          }
          k(Qt, vn);
        };
        Q(Ut, (Qt) => {
          n(Oe) && Qt(Dt);
        });
      }
      var pt = m(Ut, 2);
      {
        var yn = (Qt) => {
          r0(Qt, {
            get root() {
              return La;
            },
            get version() {
              return n(D);
            },
            get excludedDirs() {
              return n(bt);
            },
            get picked() {
              return n(u);
            },
            get busy() {
              return n(R);
            },
            onload: (vn) => ge(() => Kt.tree(vn)),
            onpick: H,
            onexclude: dt
          });
        };
        Q(pt, (Qt) => {
          n(K).tree && Qt(yn);
        });
      }
      var Yn = m(pt, 2);
      {
        let Qt = /* @__PURE__ */ I(() => n(g)?.rules ?? []), vn = /* @__PURE__ */ I(() => n(g)?.unmatched ?? null);
        _1(Yn, {
          get rules() {
            return n(Qt);
          },
          get unmatched() {
            return n(vn);
          },
          get busy() {
            return n(R);
          },
          ondelete: ct,
          onmove: gt
        });
      }
      var On = m(Yn, 2);
      c1(On, { oncomplete: Bt }), X("click", Re, () => y(o, "grid")), k(E, se);
    };
    Q(b, (E) => {
      n(o) === "triage" && E(M);
    });
  }
  var z = m(b, 2), F = h(z);
  {
    var W = (E) => {
      var se = z0(), Re = Je(se), ft = h(Re), Mt = m(Re, 2), Zt = h(Mt), Ut = m(Mt, 2);
      bv(Ut, {
        get counts() {
          return n(g);
        },
        get files() {
          return n(_);
        },
        get filesAt() {
          return n(p);
        },
        get stale() {
          return n(x);
        },
        get busy() {
          return n(S);
        },
        onfiles: he
      });
      var Dt = m(Ut, 2);
      {
        var pt = (Xt) => {
          Qp(Xt, {});
        };
        Q(Dt, (Xt) => {
          n(K).name === "dimensions" && Xt(pt);
        });
      }
      var yn = m(Dt, 2);
      {
        var Yn = (Xt) => {
          var Ln = M0(), nr = h(Ln), kr = h(nr), gn = m(nr, 2), Tn = h(gn);
          {
            var An = (Rn) => {
              var pr = fn("Already excluded.");
              k(Rn, pr);
            }, rr = (Rn) => {
              var pr = fn();
              q(
                (Za, Ja) => B(pr, `Saves ${Za ?? ""} exclude ${n(We).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Ja ?? ""}`),
                [
                  () => yt(n(We).length),
                  () => n(We).length < n(v).size ? ` ${yt(n(v).size - n(We).length)} already excluded.` : ""
                ]
              ), k(Rn, pr);
            };
            Q(Tn, (Rn) => {
              n(We).length ? Rn(rr, -1) : Rn(An);
            });
          }
          var hr = m(gn, 2), vr = h(hr), gr = m(hr, 2);
          q(
            (Rn, pr) => {
              B(kr, `${Rn ?? ""} ticked`), hr.disabled = n(R) || !n(We).length, B(vr, pr), gr.disabled = n(R);
            },
            [
              () => yt(n(v).size),
              () => n(R) ? "Saving…" : `Exclude ${yt(n(We).length)}`
            ]
          ), X("click", hr, qe), X("click", gr, De), k(Xt, Ln);
        };
        Q(yn, (Xt) => {
          n(v).size && Xt(Yn);
        });
      }
      var On = m(yn, 2);
      {
        let Xt = /* @__PURE__ */ I(() => n(w) === n(d) ? n(g) : null);
        h1(On, {
          get candidate() {
            return n(d);
          },
          get screen() {
            return n(K);
          },
          get saving() {
            return n(R);
          },
          get counts() {
            return n(Xt);
          },
          get busy() {
            return n(S);
          },
          onedit: Xe,
          onconfirm: Be,
          onclear: Ye
        });
      }
      var Qt = m(On, 2);
      {
        var vn = (Xt) => {
          var Ln = E0(), nr = h(Ln), kr = h(nr);
          {
            var gn = (An) => {
              var rr = fn("No kept files match.");
              k(An, rr);
            }, Tn = (An) => {
              var rr = fn();
              q((hr) => B(rr, `${hr ?? ""} files${n(N).loading ? " · loading…" : ""}`), [() => yt(n(N).total ?? n(N).count)]), k(An, rr);
            };
            Q(kr, (An) => {
              n(N).exhausted && !n(N).count ? An(gn) : An(Tn, -1);
            });
          }
          k(Xt, Ln);
        }, fr = (Xt) => {
          var Ln = R0(), nr = h(Ln);
          {
            var kr = (Tn) => {
              var An = T0();
              k(Tn, An);
            }, gn = (Tn) => {
              var An = A0(), rr = Je(An), hr = h(rr), vr = m(rr, 2), gr = h(vr);
              q(() => {
                B(hr, `${n(K).prompt ?? ""} on the left`), B(gr, `Its files appear here${n(K).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), k(Tn, An);
            };
            Q(nr, (Tn) => {
              n(K).sheet === !1 ? Tn(kr) : Tn(gn, -1);
            });
          }
          k(Xt, Ln);
        };
        Q(Qt, (Xt) => {
          n(it) ? Xt(vn) : Xt(fr, -1);
        });
      }
      q(() => {
        B(ft, n(K).title), B(Zt, n(K).blurb);
      }), k(E, se);
    };
    Q(F, (E) => {
      n(o) === "triage" && E(W);
    });
  }
  var ue = m(F, 2);
  {
    var be = (E) => {
      var se = Zn(), Re = Je(se);
      Ko(Re, () => n(o), (ft) => {
        {
          let Mt = /* @__PURE__ */ I(() => n(o) === "grid" ? n(He) : ""), Zt = /* @__PURE__ */ I(() => n(o) === "grid" ? null : n(g)?.page_paths ?? null), Ut = /* @__PURE__ */ I(() => n(o) === "triage"), Dt = /* @__PURE__ */ I(() => n(o) === "grid" && n(Ie)), pt = /* @__PURE__ */ I(() => n(o) === "grid" ? n(ut) : "plain"), yn = /* @__PURE__ */ I(() => n(o) === "grid" ? n(ce) : void 0), Yn = /* @__PURE__ */ I(() => !n(ne)), On = /* @__PURE__ */ I(() => n(o) === "grid" && n($) ? n(L) : null), Qt = /* @__PURE__ */ I(() => n(o) === "grid" ? xs : null);
          kn(
            Li(ft, {
              get key() {
                return n(ht);
              },
              get grouped() {
                return n(Mt);
              },
              fetchPage: Nt,
              get total() {
                return n(Zt);
              },
              get triage() {
                return n(Ut);
              },
              get excludedDirs() {
                return n(bt);
              },
              get selecting() {
                return n(Dt);
              },
              get selectedKeys() {
                return n(wt);
              },
              get look() {
                return n(pt);
              },
              get tall() {
                return n(yn);
              },
              get active() {
                return n(Yn);
              },
              get dated() {
                return n(On);
              },
              get dates() {
                return n(de);
              },
              onDay: jr,
              get onMenu() {
                return n(Qt);
              },
              onActivate: ae,
              onOverride: Jt,
              onExcludeFolder: lt,
              onSweepStart: mt,
              onSweepMove: _e,
              onSweepEnd: Ht,
              onState: (vn) => y(N, { ...n(N), ...Ge(vn) }, !0)
            }),
            (vn) => y(ke, vn, !0),
            () => n(ke)
          );
        }
      }), k(E, se);
    };
    Q(ue, (E) => {
      (n(it) || n(o) === "grid") && E(be);
    });
  }
  var Ze = m(ue, 2);
  {
    var nt = (E) => {
      var se = N0(), Re = h(se);
      {
        var ft = (Dt) => {
          var pt = P0(), yn = m(Je(pt), 2);
          X("click", yn, $r), k(Dt, pt);
        }, Mt = (Dt) => {
          var pt = C0(), yn = m(Je(pt), 2);
          X("click", yn, () => y(G, {}, !0)), k(Dt, pt);
        }, Zt = /* @__PURE__ */ I(() => Object.values(n(G)).some((Dt) => Dt.length)), Ut = (Dt) => {
          var pt = L0(), yn = m(Je(pt), 2);
          {
            var Yn = (On) => {
              var Qt = O0();
              X("click", Qt, () => location.assign("/add")), k(On, Qt);
            };
            Q(yn, (On) => {
              zn || On(Yn);
            });
          }
          k(Dt, pt);
        };
        Q(Re, (Dt) => {
          n(ne) ? Dt(ft) : n(Zt) ? Dt(Mt, 1) : Dt(Ut, -1);
        });
      }
      k(E, se);
    };
    Q(Ze, (E) => {
      n(o) === "grid" && n(Ee).total === 0 && !n(Ee).loading && E(nt);
    });
  }
  var vt = m(Ze, 2);
  {
    var zt = (E) => {
      {
        let se = /* @__PURE__ */ I(() => JSON.stringify(n(ot)));
        kn(
          Li(E, {
            get key() {
              return n(se);
            },
            get grouped() {
              return n(He);
            },
            fetchPage: Hr,
            get look() {
              return n(ut);
            },
            get tall() {
              return n(ce);
            },
            onMenu: xs,
            onActivate: ae,
            onState: (Re) => y(le, { ...n(le), ...Ge(Re) }, !0)
          }),
          (Re) => y(me, Re, !0),
          () => n(me)
        );
      }
    };
    Q(vt, (E) => {
      n(ne) && E(zt);
    });
  }
  var qt = m(ma, 2);
  {
    var Fn = (E) => {
      {
        let se = /* @__PURE__ */ I(() => zn ? null : n(pe).name), Re = /* @__PURE__ */ I(() => n(ne) ? null : (Mt) => qr({ photo: Mt }, n(pe).at)), ft = /* @__PURE__ */ I(() => zn ? null : tr);
        Gp(E, {
          get frames() {
            return n(pe).frames;
          },
          get cover() {
            return n(pe).cover;
          },
          get origin() {
            return n(pe).origin;
          },
          get prints() {
            return n(pe).prints;
          },
          get name() {
            return n(se);
          },
          get still() {
            return n(pe).still;
          },
          get fixing() {
            return n(Mn);
          },
          onfix: Jr,
          caption: Yt,
          get onsameday() {
            return n(Re);
          },
          get back() {
            return n(wn);
          },
          get forward() {
            return n(tn);
          },
          onstep: Ba,
          get onreveal() {
            return n(ft);
          },
          onclose: qa
        });
      }
    };
    Q(qt, (E) => {
      n(pe) && E(Fn);
    });
  }
  var jn = m(qt, 2);
  {
    var Pt = (E) => {
      {
        let se = /* @__PURE__ */ I(() => Ss(n(ye)));
        Ic(E, {
          get x() {
            return n(ye).x;
          },
          get y() {
            return n(ye).y;
          },
          get items() {
            return n(se);
          },
          onclose: ks
        });
      }
    };
    Q(jn, (E) => {
      n(ye) && E(Pt);
    });
  }
  var hn = m(jn, 2);
  let Xa;
  var Va = h(hn);
  {
    var cu = (E) => {
      {
        let se = /* @__PURE__ */ I(() => n(P)?.text), Re = /* @__PURE__ */ I(() => n(P)?.retries.size ? { label: "Try again", run: U } : null);
        Fi(E, {
          error: !0,
          get text() {
            return n(se);
          },
          get action() {
            return n(Re);
          },
          onclose: () => y(P, null)
        });
      }
    };
    Q(Va, (E) => {
      n(P) && E(cu);
    });
  }
  var uu = m(Va, 2);
  {
    var du = (E) => {
      var se = Zn(), Re = Je(se);
      Ko(Re, () => n(j), (ft) => {
        {
          let Mt = /* @__PURE__ */ I(() => n(j)?.text), Zt = /* @__PURE__ */ I(() => n(j)?.undo ? { label: "Undo", run: n(j).undo } : null);
          Fi(ft, {
            get text() {
              return n(Mt);
            },
            get action() {
              return n(Zt);
            },
            onclose: () => y(j, null)
          });
        }
      }), k(E, se);
    };
    Q(uu, (E) => {
      n(j) && E(du);
    });
  }
  q(() => {
    Ga = je(ma, 1, "shell", null, Ga, { bare: n(o) === "grid" }), Xa = je(hn, 1, "status", null, Xa, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(pe) || n(Ie) && !n(ne))
    });
  }), k(e, Ya), Rt();
}
Lt(["click"]);
fh();
bl();
Dd(location.pathname === "/add" ? uv : D0, { target: document.getElementById("app") });
