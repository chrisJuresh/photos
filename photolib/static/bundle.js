var ao = Array.isArray, gu = Array.prototype.indexOf, qs = Array.prototype.includes, so = Array.from, pu = Object.defineProperty, Ma = Object.getOwnPropertyDescriptor, mu = Object.getOwnPropertyDescriptors, qi = Object.prototype, _u = Array.prototype, ol = Object.getPrototypeOf, zl = Object.isExtensible;
function bu(e) {
  return typeof e == "function";
}
const Et = () => {
};
function wu(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function Hi() {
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
const mn = 2, Ra = 4, oo = 8, Yi = 1 << 24, Vn = 16, Qn = 32, Nr = 64, No = 128, Jn = 512, cn = 1024, un = 2048, ir = 4096, zn = 8192, qn = 16384, pa = 32768, Io = 1 << 25, Ir = 65536, Hs = 1 << 17, yu = 1 << 18, Ia = 1 << 19, xu = 1 << 20, _r = 1 << 25, va = 65536, Ys = 1 << 21, Ea = 1 << 22, Wr = 1 << 23, ua = Symbol("$state"), ku = Symbol("legacy props"), Su = Symbol(""), Ui = Symbol("attributes"), Do = Symbol("class"), Fo = Symbol("style"), jo = Symbol("text"), Ls = Symbol("form reset"), hs = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Mu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Ki(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Eu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Tu(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Au(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Ru() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Pu(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function zu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Cu(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Ou() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Lu() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Nu() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Iu() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Du = 1, Fu = 2, Wi = 4, ju = 8, Bu = 16, qu = 1, Hu = 4, Yu = 8, Uu = 16, Ku = 1, Wu = 2, Gu = 4, Gi = 1, Xu = 2, ln = Symbol("uninitialized"), Vu = "http://www.w3.org/1999/xhtml";
function Zu() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Ju() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Qu() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Xi(e) {
  return e === this.v;
}
function $u(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Vi(e) {
  return !$u(e, this.v);
}
const ed = [];
function Cl(e, t = !1, r = !1) {
  return Ns(e, /* @__PURE__ */ new Map(), "", ed, null, r);
}
function Ns(e, t, r, a, s = null, o = !1) {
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
        c in e && (i[c] = Ns(u, t, r, a, null, o));
      }
      return i;
    }
    if (ol(e) === qi) {
      i = {}, t.set(e, i), s !== null && t.set(s, i);
      for (var d of Object.keys(e))
        i[d] = Ns(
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
      return Ns(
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
function Pa(e) {
  _n = e;
}
function Tt(e, t = !1, r) {
  _n = {
    p: _n,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      yt
    ),
    l: null
  };
}
function At(e) {
  var t = (
    /** @type {ComponentContext} */
    _n
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      gc(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, _n = t.p, e ?? /** @type {T} */
  {};
}
function Zi() {
  return !0;
}
let la = [];
function Ji() {
  var e = la;
  la = [], wu(e);
}
function sr(e) {
  if (la.length === 0 && !ls) {
    var t = la;
    queueMicrotask(() => {
      t === la && Ji();
    });
  }
  la.push(e);
}
function td() {
  for (; la.length > 0; )
    Ji();
}
function Qi(e) {
  var t = yt;
  if (t === null)
    return St.f |= Wr, e;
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
const nd = -7169;
function $t(e, t) {
  e.f = e.f & nd | t;
}
function il(e) {
  (e.f & Jn) !== 0 || e.deps === null ? $t(e, cn) : $t(e, ir);
}
function $i(e) {
  if (e !== null)
    for (const t of e)
      (t.f & mn) === 0 || (t.f & va) === 0 || (t.f ^= va, $i(
        /** @type {Derived} */
        t.deps
      ));
}
function ec(e, t, r) {
  (e.f & un) !== 0 ? t.add(e) : (e.f & ir) !== 0 && r.add(e), $i(e.deps), $t(e, cn);
}
let As = !1;
function rd(e) {
  var t = As;
  try {
    return As = !1, [e(), As];
  } finally {
    As = t;
  }
}
function tc(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, sr(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Ol = !1;
function ad() {
  Ol || (Ol = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[Ls]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function sd(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  ps(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function yr(e) {
  var t = St, r = yt;
  $n(null), wr(null);
  try {
    return e();
  } finally {
    $n(t), wr(r);
  }
}
function od(e, t, r, a = r) {
  e.addEventListener(t, () => yr(r));
  const s = (
    /** @type {any} */
    e[Ls]
  );
  s ? e[Ls] = () => {
    s(), a(!0);
  } : e[Ls] = () => a(!0), ad();
}
function nc(e) {
  let t = 0, r = ga(0), a;
  return () => {
    fl() && (n(r), lo(() => (t === 0 && (a = nn(() => e(() => is(r)))), t += 1, () => {
      sr(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, is(r));
      });
    })));
  };
}
var ld = Ir | Ia;
function id(e, t, r, a) {
  new cd(e, t, r, a);
}
class cd {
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
  #_ = nc(() => (this.#d = ga(this.#g), () => {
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
        yt
      );
      l.b = this, l.f |= No, a(o);
    }, this.parent = /** @type {Effect} */
    yt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Fa(() => {
      this.#h();
    }, ld);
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
        Qu();
        return;
      }
      r = !0, a && Iu(), this.#i !== null && fa(this.#i, () => {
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
        wt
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
          wt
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
    ec(t, this.#f, this.#p);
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
    var r = yt, a = St, s = _n;
    wr(this.#a), $n(this.#a), Pa(this.#a.ctx);
    try {
      return Gr.ensure(), t();
    } catch (o) {
      return Qi(o), null;
    } finally {
      wr(r), $n(a), Pa(s);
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
      this.#u = !1, this.#d && za(this.#d, this.#g);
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
    wt?.is_fork ? (this.#o && wt.skip_effect(this.#o), this.#r && wt.skip_effect(this.#r), this.#i && wt.skip_effect(this.#i), wt.oncommit(() => {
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
              yt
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
function ud(e, t, r, a) {
  const s = us;
  var o = e.filter((g) => !g.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    yt
  ), c = dd(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & qn) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (w) {
        Kr(w, i);
      }
      Us();
    }
  }
  var v = rc();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function f() {
    Promise.all(r.map((g) => /* @__PURE__ */ fd(g))).then(d).catch((g) => Kr(g, i)).finally(v);
  }
  u ? u.then(() => {
    c(), f(), Us();
  }) : f();
}
function dd() {
  var e = (
    /** @type {Effect} */
    yt
  ), t = St, r = _n, a = (
    /** @type {Batch} */
    wt
  );
  return function(o = !0) {
    wr(e), $n(t), Pa(r), o && (e.f & qn) === 0 && (a?.activate(), a?.apply());
  };
}
function Us(e = !0) {
  wr(null), $n(null), Pa(null), e && wt?.deactivate();
}
function rc() {
  var e = (
    /** @type {Effect} */
    yt
  ), t = e.b, r = (
    /** @type {Batch} */
    wt
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function us(e) {
  var t = mn | un;
  return yt !== null && (yt.f |= Ia), {
    ctx: _n,
    deps: null,
    effects: null,
    equals: Xi,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      ln
    ),
    wv: 0,
    parent: yt,
    ac: null
  };
}
const ns = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function fd(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    yt
  );
  a === null && Eu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ga(
    /** @type {V} */
    ln
  ), l = !St, i = /* @__PURE__ */ new Set();
  return Ad(() => {
    var c = (
      /** @type {Effect} */
      yt
    ), u = Hi();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== hs && u.reject(g);
      }).finally(Us);
    } catch (g) {
      u.reject(g), Us();
    }
    var d = (
      /** @type {Batch} */
      wt
    );
    if (l) {
      if ((c.f & pa) !== 0)
        var v = rc();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(ns);
      else
        for (const g of i.values())
          g.reject(ns);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const f = (g, w = void 0) => {
      v?.(), i.delete(u), w !== ns && (d.activate(), w ? (o.f |= Wr, za(o, w)) : ((o.f & Wr) !== 0 && (o.f ^= Wr), za(o, g)), d.deactivate());
    };
    u.promise.then(f, (g) => f(null, g || "unknown"));
  }), ps(() => {
    for (const c of i)
      c.reject(ns);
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
  const t = /* @__PURE__ */ us(e);
  return wc(t), t;
}
// @__NO_SIDE_EFFECTS__
function vs(e) {
  const t = /* @__PURE__ */ us(e);
  return t.equals = Vi, t;
}
function hd(e) {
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
  var t, r = yt, a = e.parent;
  if (!Dr && a !== null && e.v !== ln && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (qn | zn)) !== 0)
    return Zu(), e.v;
  wr(a);
  try {
    e.f &= ~va, hd(e), t = Sc(e);
  } finally {
    wr(r);
  }
  return t;
}
function ac(e) {
  var t = cl(e);
  if (!e.equals(t) && (e.wv = xc(), (!wt?.is_fork || e.deps === null) && (wt !== null ? (wt.capture(e, t, !0), Bo?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    $t(e, cn);
    return;
  }
  Dr || (or !== null ? (fl() || wt?.is_fork) && or.set(e, t) : il(e));
}
function vd(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && yr(() => {
        t.ac.abort(hs), t.ac = null;
      }), t.fn !== null && (t.teardown = Et), ds(t, 0), hl(t));
}
function sc(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ca(t);
}
let go = null, _a = null, wt = null, Bo = null, or = null, qo = null, ls = !1, po = !1, ka = null, Is = null;
var Ll = 0;
let gd = 1;
class Gr {
  id = gd++;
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
        $t(s, un), r(s);
      for (s of a.m)
        $t(s, ir), r(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Ll++ > 1e3 && (this.#v(), md());
    for (const c of this.#c)
      this.#u.delete(c), $t(c, un), this.schedule(c);
    for (const c of this.#u)
      $t(c, ir), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = ka = [], a = [], s = Is = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw ic(c), this.#_() || this.discard(), u;
      }
    if (wt = null, s.length > 0) {
      var o = Gr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (ka = null, Is = null, this.#_()) {
      this.#h(a), this.#h(r);
      for (const [c, u] of this.#f)
        lc(c, u);
      s.length > 0 && /** @type {unknown} */
      wt.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Bo = this, Nl(a), Nl(r), Bo = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      wt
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
      var o = s.f, l = (o & (Qn | Nr)) !== 0, i = l && (o & cn) !== 0, c = i || (o & zn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= cn : (o & Ra) !== 0 ? r.push(s) : ms(s) && ((o & Vn) !== 0 && this.#u.add(s), Ca(s));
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
            o & (Ea | Vn) && !this.async_deriveds.has(l) && (this.#u.delete(l), $t(l, un), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#v(), wt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var r = 0; r < t.length; r += 1)
      ec(t[r], this.#c, this.#u);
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
    wt = this;
  }
  deactivate() {
    wt = null, or = null;
  }
  flush() {
    try {
      po = !0, wt = this, this.#m();
    } finally {
      Ll = 0, qo = null, ka = null, Is = null, po = !1, wt = null, or = null, da.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(ns);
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
            oc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([f, g]) => {
            const w = this.current.get(f);
            return w ? w[0] !== g[0] || w[1] !== g[1] : !0;
          }).map(([f]) => f);
          if (u.length > 0)
            for (const f of this.#g)
              (f.f & (qn | zn | Hs)) === 0 && ul(f, u, i) && ((f.f & (Ea | Vn)) !== 0 ? ($t(f, un), v.schedule(f)) : v.#c.add(f));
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
    return (this.#i ??= Hi()).promise;
  }
  static ensure() {
    if (wt === null) {
      const t = wt = new Gr();
      !po && !ls && sr(() => {
        t.#e || t.flush();
      });
    }
    return wt;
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
    if (qo = t, t.b?.is_pending && (t.f & (Ra | oo | Yi)) !== 0 && (t.f & pa) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (ka !== null && r === yt && (St === null || (St.f & mn) === 0))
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
function pd(e) {
  var t = ls;
  ls = !0;
  try {
    for (var r; ; ) {
      if (td(), wt === null)
        return (
          /** @type {T} */
          r
        );
      wt.flush();
    }
  } finally {
    ls = t;
  }
}
function md() {
  try {
    zu();
  } catch (e) {
    Kr(e, qo);
  }
}
let Er = null;
function Nl(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (qn | zn)) === 0 && ms(a) && (Er = /* @__PURE__ */ new Set(), Ca(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && mc(a), Er?.size > 0)) {
        da.clear();
        for (const s of Er) {
          if ((s.f & (qn | zn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Er.has(l) && (Er.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (qn | zn)) === 0 && Ca(c);
          }
        }
        Er.clear();
      }
    }
    Er = null;
  }
}
function oc(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & mn) !== 0 ? oc(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (Ea | Vn)) !== 0 && (o & un) === 0 && ul(s, t, a) && ($t(s, un), dl(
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
      if (qs.call(t, s))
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
  wt.schedule(e);
}
function lc(e, t) {
  if (!((e.f & Qn) !== 0 && (e.f & cn) !== 0)) {
    (e.f & un) !== 0 ? t.d.push(e) : (e.f & ir) !== 0 && t.m.push(e), $t(e, cn);
    for (var r = e.first; r !== null; )
      lc(r, t), r = r.next;
  }
}
function ic(e) {
  $t(e, cn);
  for (var t = e.first; t !== null; )
    ic(t), t = t.next;
}
let Ks = /* @__PURE__ */ new Set();
const da = /* @__PURE__ */ new Map();
let cc = !1;
function ga(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Xi,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function te(e, t) {
  const r = ga(e);
  return wc(r), r;
}
// @__NO_SIDE_EFFECTS__
function _d(e, t = !1, r = !0) {
  const a = ga(e);
  return t || (a.equals = Vi), a;
}
function y(e, t, r = !1) {
  St !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!lr || (St.f & Hs) !== 0) && Zi() && (St.f & (mn | Vn | Ea | Hs)) !== 0 && (br === null || !br.has(e)) && Nu();
  let a = r ? Ct(t) : t;
  return za(e, a, Is);
}
function za(e, t, r = null) {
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
    e.wv = xc(), uc(e, un, r), yt !== null && (yt.f & cn) !== 0 && (yt.f & (Qn | Nr)) === 0 && (Kn === null ? zd([e]) : Kn.push(e)), !a.is_fork && Ks.size > 0 && !cc && bd();
  }
  return t;
}
function bd() {
  cc = !1;
  for (const e of Ks) {
    (e.f & cn) !== 0 && $t(e, ir);
    let t;
    try {
      t = ms(e);
    } catch {
      t = !0;
    }
    t && Ca(e);
  }
  Ks.clear();
}
function wd(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return y(e, r), a;
}
function is(e) {
  y(e, e.v + 1);
}
function uc(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & un) === 0;
      if (c && $t(l, t), (i & Hs) !== 0)
        Ks.add(
          /** @type {Effect} */
          l
        );
      else if ((i & mn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        or?.delete(u), (i & va) === 0 && (i & Jn && (yt === null || (yt.f & Ys) === 0) && (l.f |= va), uc(u, ir, r));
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
  if (t !== qi && t !== _u)
    return e;
  var r = /* @__PURE__ */ new Map(), a = ao(e), s = /* @__PURE__ */ te(0), o = ha, l = (i) => {
    if (ha === o)
      return i();
    var c = St, u = ha;
    $n(null), Fl(o);
    var d = i();
    return $n(c), Fl(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ te(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Ou();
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
            r.set(c, d), is(s);
          }
        } else
          y(u, ln), is(s);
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
        if (u !== void 0 || yt !== null && (!d || Ma(i, c)?.writable)) {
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
          is(s);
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
        Lu();
      }
    }
  );
}
function Il(e) {
  try {
    if (e !== null && typeof e == "object" && ua in e)
      return e[ua];
  } catch {
  }
  return e;
}
function yd(e, t) {
  return Object.is(Il(e), Il(t));
}
var dn, dc, fc, hc;
function xd() {
  if (dn === void 0) {
    dn = window, dc = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    fc = Ma(t, "firstChild").get, hc = Ma(t, "nextSibling").get, zl(e) && (e[Do] = void 0, e[Ui] = null, e[Fo] = void 0, e.__e = void 0), zl(r) && (r[jo] = void 0);
  }
}
function Cr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Tr(e) {
  return (
    /** @type {TemplateNode | null} */
    fc.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function gs(e) {
  return (
    /** @type {TemplateNode | null} */
    hc.call(e)
  );
}
function h(e, t) {
  return /* @__PURE__ */ Tr(e);
}
function Ze(e, t = !1) {
  {
    var r = /* @__PURE__ */ Tr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ gs(r) : r;
  }
}
function m(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ gs(a);
  return a;
}
function kd(e) {
  e.textContent = "";
}
function vc() {
  return !1;
}
function Sd(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function Md(e) {
  yt === null && (St === null && Pu(), Ru()), Dr && Au();
}
function Ed(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Fr(e, t) {
  var r = yt;
  r !== null && (r.f & zn) !== 0 && (e |= zn);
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
  wt?.register_created_effect(a);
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
  if (s !== null && (s.parent = r, r !== null && Ed(s, r), St !== null && (St.f & mn) !== 0 && (e & Nr) === 0)) {
    var o = (
      /** @type {Derived} */
      St
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function fl() {
  return St !== null && !lr;
}
function ps(e) {
  const t = Fr(oo, null);
  return $t(t, cn), t.teardown = e, t;
}
function Ot(e) {
  Md();
  var t = (
    /** @type {Effect} */
    yt.f
  ), r = !St && (t & Qn) !== 0 && _n !== null && !_n.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      _n
    );
    (a.e ??= []).push(e);
  } else
    return gc(e);
}
function gc(e) {
  return Fr(Ra | xu, e);
}
function Td(e) {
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
function Ad(e) {
  return Fr(Ea | Ia, e);
}
function lo(e, t = 0) {
  return Fr(oo | t, e);
}
function q(e, t = [], r = [], a = []) {
  ud(a, t, r, (s) => {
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
function pc(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Dr, a = St;
    Dl(!0), $n(null);
    try {
      t.call(null);
    } finally {
      Dl(r), $n(a);
    }
  }
}
function hl(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && yr(() => {
      s.abort(hs);
    });
    var a = r.next;
    (r.f & Nr) !== 0 ? r.parent = null : In(r, t), r = a;
  }
}
function Rd(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Qn) === 0 && In(t), t = r;
  }
}
function In(e, t = !0) {
  var r = !1;
  (t || (e.f & yu) !== 0) && e.nodes !== null && e.nodes.end !== null && (Pd(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Io, hl(e, t && !r), ds(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  pc(e), e.f ^= Io, e.f |= qn;
  var s = e.parent;
  s !== null && s.first !== null && mc(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Pd(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ gs(e);
    e.remove(), e = r;
  }
}
function mc(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function fa(e, t, r = !0) {
  var a = [];
  _c(e, a, !0);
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
function _c(e, t, r) {
  if ((e.f & zn) === 0) {
    e.f ^= zn;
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
        _c(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Ws(e) {
  bc(e, !0);
}
function bc(e, t) {
  if ((e.f & zn) !== 0) {
    e.f ^= zn, (e.f & cn) === 0 && ($t(e, un), Gr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Ir) !== 0 || (r.f & Qn) !== 0;
      bc(r, s ? t : !1), r = a;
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
      var s = r === a ? null : /* @__PURE__ */ gs(r);
      t.append(r), r = s;
    }
}
let Ds = !1, Dr = !1;
function Dl(e) {
  Dr = e;
}
let St = null, lr = !1;
function $n(e) {
  St = e;
}
let yt = null;
function wr(e) {
  yt = e;
}
let br = null;
function wc(e) {
  St !== null && (br ??= /* @__PURE__ */ new Set()).add(e);
}
let Nn = null, Bn = 0, Kn = null;
function zd(e) {
  Kn = e;
}
let yc = 1, ia = 0, ha = ia;
function Fl(e) {
  ha = e;
}
function xc() {
  return ++yc;
}
function ms(e) {
  var t = e.f;
  if ((t & un) !== 0)
    return !0;
  if (t & mn && (e.f &= ~va), (t & ir) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (ms(
        /** @type {Derived} */
        o
      ) && ac(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Jn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    or === null && $t(e, cn);
  }
  return !1;
}
function kc(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(br !== null && br.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & mn) !== 0 ? kc(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? $t(o, un) : (o.f & cn) !== 0 && $t(o, ir), dl(
        /** @type {Effect} */
        o
      ));
    }
}
function Sc(e) {
  var t = Nn, r = Bn, a = Kn, s = St, o = br, l = _n, i = lr, c = ha, u = e.f;
  Nn = /** @type {null | Value[]} */
  null, Bn = 0, Kn = null, St = (u & (Qn | Nr)) === 0 ? e : null, br = null, Pa(e.ctx), lr = !1, ha = ++ia, e.ac !== null && (yr(() => {
    e.ac.abort(hs);
  }), e.ac = null);
  try {
    e.f |= Ys;
    var d = (
      /** @type {Function} */
      e.fn
    ), v = d();
    e.f |= pa;
    var f = e.deps, g = wt?.is_fork;
    if (Nn !== null) {
      var w;
      if (g || ds(e, Bn), f !== null && Bn > 0)
        for (f.length = Bn + Nn.length, w = 0; w < Nn.length; w++)
          f[Bn + w] = Nn[w];
      else
        e.deps = f = Nn;
      if (fl() && (e.f & Jn) !== 0)
        for (w = Bn; w < f.length; w++)
          (f[w].reactions ??= []).push(e);
    } else !g && f !== null && Bn < f.length && (ds(e, Bn), f.length = Bn);
    if (Zi() && Kn !== null && !lr && f !== null && (e.f & (mn | ir | un)) === 0)
      for (w = 0; w < /** @type {Source[]} */
      Kn.length; w++)
        kc(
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
    return Qi(_);
  } finally {
    e.f ^= Ys, Nn = t, Bn = r, Kn = a, St = s, br = o, Pa(l), lr = i, ha = c;
  }
}
function Cd(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = gu.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & mn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Nn === null || !qs.call(Nn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Jn) !== 0 && (o.f ^= Jn, o.f &= ~va), o.v !== ln && il(o), o.ac !== null && yr(() => {
      o.ac.abort(hs), o.ac = null, $t(o, un);
    }), vd(o), ds(o, 0);
  }
}
function ds(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      Cd(e, r[a]);
}
function Ca(e) {
  var t = e.f;
  if ((t & qn) === 0) {
    $t(e, cn);
    var r = yt, a = Ds;
    yt = e, Ds = (t & (Qn | Nr)) === 0;
    try {
      (t & (Vn | Yi)) !== 0 ? Rd(e) : hl(e), pc(e);
      var s = Sc(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = yc;
      var o;
    } finally {
      Ds = a, yt = r;
    }
  }
}
async function Xr() {
  await Promise.resolve(), pd();
}
function n(e) {
  var t = e.f, r = (t & mn) !== 0;
  if (St !== null && !lr) {
    var a = yt !== null && (yt.f & qn) !== 0;
    if (!a && (br === null || !br.has(e))) {
      var s = St.deps;
      if ((St.f & Ys) !== 0)
        e.rv < ia && (e.rv = ia, Nn === null && s !== null && s[Bn] === e ? Bn++ : Nn === null ? Nn = [e] : Nn.push(e));
      else {
        St.deps ??= [], qs.call(St.deps, e) || St.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [St] : qs.call(o, St) || o.push(St);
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
      return ((l.f & cn) === 0 && l.reactions !== null || Ec(l)) && (i = cl(l)), da.set(l, i), i;
    }
    var c = (l.f & Jn) === 0 && !lr && St !== null && (Ds || (St.f & Jn) !== 0), u = (l.f & pa) === 0;
    ms(l) && (c && (l.f |= Jn), ac(l)), c && !u && (sc(l), Mc(l));
  }
  if (or?.has(e))
    return or.get(e);
  if ((e.f & Wr) !== 0)
    throw e.v;
  return e.v;
}
function Mc(e) {
  if (e.f |= Jn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & mn) !== 0 && (t.f & Jn) === 0 && (sc(
        /** @type {Derived} */
        t
      ), Mc(
        /** @type {Derived} */
        t
      ));
}
function Ec(e) {
  if (e.v === ln) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (da.has(t) || (t.f & mn) !== 0 && Ec(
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
const Od = ["touchstart", "touchmove"];
function Ld(e) {
  return Od.includes(e);
}
const rs = Symbol("events"), Tc = /* @__PURE__ */ new Set(), Ho = /* @__PURE__ */ new Set();
function Ac(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || Yo.call(t, o), !o.cancelBubble)
      return yr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? sr(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Nd(e, t, r, a = {}) {
  var s = Ac(t, e, r, a);
  return () => {
    e.removeEventListener(t, s, a);
  };
}
function Dt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Ac(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && ps(() => {
    t.removeEventListener(e, l, o);
  });
}
function G(e, t, r) {
  (t[rs] ??= {})[e] = r;
}
function Lt(e) {
  for (var t = 0; t < e.length; t++)
    Tc.add(e[t]);
  for (var r of Ho)
    r(e);
}
let jl = null;
function Yo(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  jl = e;
  var l = 0, i = jl === e && e[rs];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[rs] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    pu(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = St, v = yt;
    $n(null), wr(null);
    try {
      for (var f, g = []; o !== null && o !== t; ) {
        try {
          var w = o[rs]?.[a];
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
      e[rs] = t, delete e.currentTarget, $n(d), wr(v);
    }
  }
}
const Id = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Dd(e) {
  return (
    /** @type {string} */
    Id?.createHTML(e) ?? e
  );
}
function Rc(e) {
  var t = Sd("template");
  return t.innerHTML = Dd(e.replaceAll("<!>", "<!---->")), t.content;
}
function Oa(e, t) {
  var r = (
    /** @type {Effect} */
    yt
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(e, t) {
  var r = (t & Gi) !== 0, a = (t & Xu) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Rc(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Tr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || dc ? document.importNode(s, !0) : s.cloneNode(!0)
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
function Fd(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & Gi) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Rc(o)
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
  return /* @__PURE__ */ Fd(e, t, "svg");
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
function jd(e, t) {
  return Bd(e, t);
}
const Rs = /* @__PURE__ */ new Map();
function Bd(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  xd();
  var c = void 0, u = Td(() => {
    var d = r ?? t.appendChild(Cr());
    id(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        Tt({});
        var w = (
          /** @type {ComponentContext} */
          _n
        );
        o && (w.c = o), s && (a.$$events = s), Uo = l, c = e(g, a) || {}, Uo = !0, At();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), f = (g) => {
      for (var w = 0; w < g.length; w++) {
        var _ = g[w];
        if (!v.has(_)) {
          v.add(_);
          var p = Ld(_);
          for (const P of [t, document]) {
            var x = Rs.get(P);
            x === void 0 && (x = /* @__PURE__ */ new Map(), Rs.set(P, x));
            var S = x.get(_);
            S === void 0 ? (P.addEventListener(_, Yo, { passive: p }), x.set(_, 1)) : x.set(_, S + 1);
          }
        }
      }
    };
    return f(so(Tc)), Ho.add(f), () => {
      for (var g of v)
        for (const p of [t, document]) {
          var w = (
            /** @type {Map<string, number>} */
            Rs.get(p)
          ), _ = (
            /** @type {number} */
            w.get(g)
          );
          --_ == 0 ? (p.removeEventListener(g, Yo), w.delete(g), w.size === 0 && Rs.delete(p)) : w.set(g, _);
        }
      Ho.delete(f), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return qd.set(c, u), c;
}
let qd = /* @__PURE__ */ new WeakMap();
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
        Ws(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Ws(s.effect), this.#n.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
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
      wt
    ), s = vc();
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
const Hd = Symbol("NaN");
function Ko(e, t, r) {
  var a = new io(e);
  Fa(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Hd), a.ensure(s, r);
  });
}
function ar(e, t) {
  return t;
}
function Yd(e, t, r) {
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
      kd(d), d.append(u), e.items.clear();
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
var Bl;
function vt(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & Wi) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(Cr());
  }
  var d = null, v = /* @__PURE__ */ vs(() => {
    var P = r();
    return (
      /** @type {V[]} */
      ao(P) ? P : P == null ? [] : so(P)
    );
  }), f, g = /* @__PURE__ */ new Map(), w = !0;
  function _(P) {
    (S.effect.f & qn) === 0 && (S.pending.delete(P), S.fallback = d, Ud(S, f, l, t, a), d !== null && (f.length === 0 ? (d.f & _r) === 0 ? Ws(d) : (d.f ^= _r, as(d, null, l)) : fa(d, () => {
      d = null;
    })));
  }
  function p(P) {
    S.pending.delete(P);
  }
  var x = Fa(() => {
    f = /** @type {V[]} */
    n(v);
    for (var P = f.length, T = /* @__PURE__ */ new Set(), L = (
      /** @type {Batch} */
      wt
    ), C = vc(), H = 0; H < P; H += 1) {
      var j = f[H], D = a(j, H), O = w ? null : i.get(D);
      O ? (O.v && za(O.v, j), O.i && za(O.i, H), C && L.unskip_effect(O.e)) : (O = Kd(
        i,
        w ? l : Bl ??= Cr(),
        j,
        D,
        H,
        s,
        t,
        r
      ), w || (O.e.f |= _r), i.set(D, O)), T.add(D);
    }
    if (P === 0 && o && !d && (w ? d = Gn(() => o(l)) : (d = Gn(() => o(Bl ??= Cr())), d.f |= _r)), P > T.size && Tu(), !w)
      if (g.set(L, T), C) {
        for (const [W, N] of i)
          T.has(W) || L.skip_effect(N.e);
        L.oncommit(_), L.ondiscard(p);
      } else
        _(L);
    n(v);
  }), S = { effect: x, items: i, pending: g, outrogroups: null, fallback: d };
  w = !1;
}
function Qa(e) {
  for (; e !== null && (e.f & Qn) === 0; )
    e = e.next;
  return e;
}
function Ud(e, t, r, a, s) {
  var o = (a & ju) !== 0, l = t.length, i = e.items, c = Qa(e.effect.first), u, d = null, v, f = [], g = [], w, _, p, x;
  if (o)
    for (x = 0; x < l; x += 1)
      w = t[x], _ = s(w, x), p = /** @type {EachItem} */
      i.get(_).e, (p.f & _r) === 0 && (p.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(p));
  for (x = 0; x < l; x += 1) {
    if (w = t[x], _ = s(w, x), p = /** @type {EachItem} */
    i.get(_).e, e.outrogroups !== null)
      for (const O of e.outrogroups)
        O.pending.delete(p), O.done.delete(p);
    if ((p.f & zn) !== 0 && (Ws(p), o && (p.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & _r) !== 0)
      if (p.f ^= _r, p === c)
        as(p, null, r);
      else {
        var S = d ? d.next : c;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Yr(e, d, p), Yr(e, p, S), as(p, S, r), d = p, f = [], g = [], c = Qa(d.next);
        continue;
      }
    if (p !== c) {
      if (u !== void 0 && u.has(p)) {
        if (f.length < g.length) {
          var P = g[0], T;
          d = P.prev;
          var L = f[0], C = f[f.length - 1];
          for (T = 0; T < f.length; T += 1)
            as(f[T], P, r);
          for (T = 0; T < g.length; T += 1)
            u.delete(g[T]);
          Yr(e, L.prev, C.next), Yr(e, d, L), Yr(e, C, P), c = P, d = C, x -= 1, f = [], g = [];
        } else
          u.delete(p), as(p, c, r), Yr(e, p.prev, p.next), Yr(e, p, d === null ? e.effect.first : d.next), Yr(e, d, p), d = p;
        continue;
      }
      for (f = [], g = []; c !== null && c !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = Qa(c.next);
      if (c === null)
        continue;
    }
    (p.f & _r) === 0 && f.push(p), d = p, c = Qa(p.next);
  }
  if (e.outrogroups !== null) {
    for (const O of e.outrogroups)
      O.pending.size === 0 && (Wo(e, so(O.done)), e.outrogroups?.delete(O));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var H = [];
    if (u !== void 0)
      for (p of u)
        (p.f & zn) === 0 && H.push(p);
    for (; c !== null; )
      (c.f & zn) === 0 && c !== e.fallback && H.push(c), c = Qa(c.next);
    var j = H.length;
    if (j > 0) {
      var D = (a & Wi) !== 0 && l === 0 ? r : null;
      if (o) {
        for (x = 0; x < j; x += 1)
          H[x].nodes?.a?.measure();
        for (x = 0; x < j; x += 1)
          H[x].nodes?.a?.fix();
      }
      Yd(e, H, D);
    }
  }
  o && sr(() => {
    if (v !== void 0)
      for (p of v)
        p.nodes?.a?.apply();
  });
}
function Kd(e, t, r, a, s, o, l, i) {
  var c = (l & Du) !== 0 ? (l & Bu) === 0 ? /* @__PURE__ */ _d(r, !1, !1) : ga(r) : null, u = (l & Fu) !== 0 ? ga(s) : null;
  return {
    v: c,
    i: u,
    e: Gn(() => (o(t, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function as(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & _r) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ gs(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Yr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function _s(e, t, ...r) {
  var a = new io(e);
  Fa(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Ir);
}
function Wd(e, t, r) {
  var a = new io(e);
  Fa(() => {
    var s = t() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, Ir);
}
const Gd = () => performance.now(), Ar = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Gd(),
  tasks: /* @__PURE__ */ new Set()
};
function Pc() {
  const e = Ar.now();
  Ar.tasks.forEach((t) => {
    t.c(e) || (Ar.tasks.delete(t), t.f());
  }), Ar.tasks.size !== 0 && Ar.tick(Pc);
}
function Xd(e) {
  let t;
  return Ar.tasks.size === 0 && Ar.tick(Pc), {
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
function Vd(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function ql(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = Vd(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Zd = (e) => e;
function Jd(e, t, r) {
  var a = (
    /** @type {Effect} */
    yt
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
        i = Gs(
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
  var s = (e & Ku) !== 0, o = (e & Wu) !== 0, l = s && o, i = (e & Gu) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, v = t.style.overflow, f, g;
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
      o || f?.abort(), f = Gs(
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
    out(P) {
      if (!o) {
        P?.(), u = void 0;
        return;
      }
      t.inert = !0, g = Gs(
        t,
        w(),
        f,
        0,
        () => {
          Ps(t, "outrostart");
        },
        () => {
          Ps(t, "outroend"), P?.();
        }
      );
    },
    stop: () => {
      f?.abort(), g?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    yt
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
function Gs(e, t, r, a, s, o) {
  var l = a === 1;
  if (bu(t)) {
    var i, c = !1;
    return sr(() => {
      if (!c) {
        var x = t({ direction: l ? "in" : "out" });
        i = Gs(e, x, r, a, s, o);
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
      abort: Et,
      deactivate: Et,
      reset: Et,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: f = Zd } = t;
  var g = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var w = ql(d(0, 1));
    g.push(w, w);
  }
  var _ = () => 1 - a, p = e.animate(g, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var x = r?.t() ?? 1 - a;
    r?.abort();
    var S = a - x, P = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), T = [];
    if (P > 0) {
      var L = !1;
      if (d)
        for (var C = Math.ceil(P / 16.666666666666668), H = 0; H <= C; H += 1) {
          var j = x + S * f(H / C), D = ql(d(j, 1 - j));
          T.push(D), L ||= D.overflow === "hidden";
        }
      L && (e.style.overflow = "hidden"), _ = () => {
        var O = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return x + S * f(O / P);
      }, v && Xd(() => {
        if (p.playState !== "running") return !1;
        var O = _();
        return v(O, 1 - O), !0;
      });
    }
    p = e.animate(T, { duration: P, fill: "forwards" }), p.onfinish = () => {
      _ = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = Et);
    },
    deactivate: () => {
      o = Et;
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
function zc(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = zc(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Qd() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = zc(e)) && (a && (a += " "), a += t);
  return a;
}
function co(e) {
  return typeof e == "object" ? Qd(e) : e ?? "";
}
const Hl = [...` 	
\r\f \v\uFEFF`];
function $d(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Hl.includes(a[l - 1])) && (i === a.length || Hl.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function Yl(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function ef(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Yl(a)), s && (r += Yl(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function He(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[Do]
  );
  if (l !== r || l === void 0) {
    var i = $d(r, a, o);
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
function Nt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Fo]
  );
  if (s !== t) {
    var o = ef(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Fo] = t;
  } else a && (Array.isArray(a) ? (mo(e, r?.[0], a[0]), mo(e, r?.[1], a[1], "important")) : mo(e, r, a));
  return a;
}
function ss(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!ao(t))
      return Ju();
    for (var a of e.options)
      a.selected = t.includes(Ul(a));
    return;
  }
  for (a of e.options) {
    var s = Ul(a);
    if (yd(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function zs(e) {
  var t = new MutationObserver(() => {
    "__value" in e && ss(e, e.__value);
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
  }), ps(() => {
    t.disconnect();
  });
}
function Ul(e) {
  return "__value" in e ? e.__value : e.value;
}
const tf = Symbol("is custom element"), nf = Symbol("is html"), rf = Mu ? "progress" : "PROGRESS";
function Rr(e, t) {
  var r = gl(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== rf) || (e.value = t ?? "");
}
function af(e, t) {
  var r = gl(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ue(e, t, r, a) {
  var s = gl(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[Su] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && sf(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function gl(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Ui] ??= {
      [tf]: e.nodeName.includes("-"),
      [nf]: e.namespaceURI === Vu
    }
  );
}
var Kl = /* @__PURE__ */ new Map();
function sf(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Kl.get(t);
  if (r) return r;
  Kl.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = mu(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = ol(s);
  }
  return r;
}
function Cc(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  od(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = _o(e) ? bo(o) : o, r(o), wt !== null && a.add(wt), await Xr(), o !== (o = t())) {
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
  nn(t) == null && e.value && (r(_o(e) ? bo(e.value) : e.value), wt !== null && a.add(wt)), lo(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        wt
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
var of = /* @__PURE__ */ new pl({
  box: "border-box"
});
function Vr(e, t, r) {
  var a = of.observe(e, () => r(e[t]));
  Da(() => (nn(() => r(e[t])), a));
}
function wo(e, t) {
  return e === t || e?.[ua] === t;
}
function Sn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    _n.r
  ), o = (
    /** @type {Effect} */
    yt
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
function lf(e, t, r = t) {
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
  }), Da(s), ps(() => {
    removeEventListener("scroll", s);
  });
}
function Oc(e, t) {
  sd(window, ["resize"], () => yr(() => t(window[e])));
}
function J(e, t, r, a) {
  var s = !0, o = (r & Yu) !== 0, l = (r & Uu) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ us(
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
    var f = ua in e || ku in e;
    v = Ma(e, t)?.set ?? (f && t in e ? (T) => e[t] = T : void 0);
  }
  var g, w = !1;
  o ? [g, w] = rd(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), v && (Cu(), v(g)));
  var _;
  if (_ = () => {
    var T = (
      /** @type {V} */
      e[t]
    );
    return T === void 0 ? d() : (c = !0, T);
  }, (r & Hu) === 0)
    return _;
  if (v) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(T, L) {
        return arguments.length > 0 ? ((!L || p || w) && v(L ? _() : T), T) : _();
      })
    );
  }
  var x = !1, S = ((r & qu) !== 0 ? us : vs)(() => (x = !1, _()));
  o && n(S);
  var P = (
    /** @type {Effect} */
    yt
  );
  return (
    /** @type {() => V} */
    (function(T, L) {
      if (arguments.length > 0) {
        const C = L ? n(S) : o ? Ct(T) : T;
        return y(S, C), x = !0, i !== void 0 && (i = C), T;
      }
      return Dr && x || (P.f & qn) !== 0 ? S.v : n(S);
    })
  );
}
function bn(e) {
  _n === null && Ki(), Ot(() => {
    const t = nn(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function cf(e) {
  _n === null && Ki(), bn(() => () => nn(e));
}
const uf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(uf);
function df(e) {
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
  const r = await fetch(e + df(t));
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
function Wl(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Yt = {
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
  counts: (e, t) => mr("/api/triage/counts", { ...Wl(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => mr("/api/triage/files"),
  screen: (e, t = {}) => mr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => mr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => mr("/api/triage/page", { ...Wl(e), limit: r, ...t || {} }),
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
function ff() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Lc(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Gl = ["B", "KB", "MB", "GB", "TB"];
function Hn(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Gl.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Gl[r]}`;
}
function _t(e) {
  return (Number(e) || 0).toLocaleString();
}
const [hf, vf] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Or(e, t = "long") {
  return (t === "long" ? hf : vf).format(uo(e));
}
const gf = new Intl.DateTimeFormat(void 0, { month: "long" }), ml = new Intl.DateTimeFormat(void 0, { month: "short" }), pf = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Nc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function uo(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function mf(e) {
  return e ? { name: ml.format(uo(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function _f(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = uo(e);
  return {
    month: ml.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: Nc.format(r)
  };
}
function bf(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = uo(e), s = e.slice(0, 4), o = pf.format(a), l = Nc.format(a);
  return t && r >= 164 ? [[(r >= 202 ? gf : ml).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const _l = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Ic = "photos.days";
function wf() {
  const e = localStorage.getItem(Ic);
  return _l.some(({ value: t }) => t === e) ? e : "above";
}
function yf(e) {
  return localStorage.setItem(Ic, e), e;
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
const Xl = 2e3, Wn = {
  status: () => Sr(""),
  drives: () => Sr("/drives"),
  shots: () => Sr("/shots"),
  pick: () => Sr("/pick", {}),
  scan: (e) => Sr("/scan", e === void 0 ? {} : { source: e }),
  add: () => Sr("/add", {}),
  stop: () => Sr("/stop", {}),
  drop: () => Sr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += Xl)
      await Sr("/choose", { [e]: t.slice(r, r + Xl) });
  }
}, Go = (e) => `/api/import/t/${e.s}.webp`, xf = (e) => `/api/import/p/${e.s}.webp`, kf = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Xs = (e) => kf[e.hint], Dc = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Xo = (e) => e ? Or(e) : "No reliable date";
function Sf(e) {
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
const Vo = (e, t, r = t + "s") => `${_t(e)} ${e === 1 ? t : r}`, Zo = (e, t) => [e && Vo(e, "photo"), t && Vo(t, "video")].filter(Boolean).join(" and "), Jo = "http://www.w3.org/2000/svg", aa = {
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
}, Pr = {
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
}, Mf = [
  { dark: "tint", light: "tintLight", base: aa },
  { dark: "sheet", light: "sheetLight", base: Pr },
  { dark: "control", light: "controlLight", base: Pr },
  { dark: "ink", light: "inkLight", base: Pr },
  { dark: "tally", light: "tallyLight", base: Pr },
  { dark: "tallyInk", light: "tallyInkLight", base: Pr }
], Qo = /* @__PURE__ */ new Set();
let Xn = { ...Pr };
function Ef() {
  return Xn;
}
function yo(e) {
  Xn = Rf(e), bl();
  for (const t of Qo) t(Xn);
  return Xn;
}
function Tf(e) {
  return Qo.add(e), () => Qo.delete(e);
}
function os(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function Af(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: pn(os(e.r, t.r), 0, 255),
    g: pn(os(e.g, t.g), 0, 255),
    b: pn(os(e.b, t.b), 0, 255),
    a: pn(os(e.a, t.a), 0, 1)
  };
}
function Rf(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Pr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = Af(t[a], s) : r[a] = os(t[a], s);
  return r;
}
function Un({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Qt(a, 3)})`;
}
function Qt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Vl(e, t) {
  const r = 0.4 + pn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - pn(t, 0, 100) / 100) };
}
function Zl(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? pn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return pn(o ** (0.1 + pn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Pf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function zf(e, t, r) {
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
    const P = Qt(Zl(S, r), 3);
    v.push(`rgba(255, 255, 255, ${P}) ${Qt(x / (Math.PI * 2) * 100, 2)}%`);
  };
  f(0, -o, 0, 1);
  for (const [g, w, _] of Pf)
    for (let p = 0; p <= u; p++) {
      const [x, S] = d[_ ? u - p : p];
      f(g * (i + x), w * (c + S), g * x ** (a - 1), -w * S ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Qt(Zl(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function bl() {
  const e = Xn, t = document.documentElement.style, r = Vl(e.refFresnelRange, e.refFresnelHardness), a = Vl(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Qt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Qt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Un(e.tint)), t.setProperty("--glass-tint-light", Un(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Un(e.sheet)), t.setProperty("--glass-tint-sheet-light", Un(e.sheetLight)), t.setProperty("--glass-ctl-dark", Un(e.control)), t.setProperty("--glass-ctl-light", Un(e.controlLight)), t.setProperty("--glass-text-dark", Un(e.ink)), t.setProperty("--glass-text-light", Un(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Un(e.tally)), t.setProperty("--glass-tint-tally-light", Un(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Un(e.tallyInk)), t.setProperty("--glass-text-tally-light", Un(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Qt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Qt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Qt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Qt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Qt(e.shadowX)}px ${Qt(-e.shadowY)}px ${Qt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Qt(pn(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Qt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Qt(Math.log2(pn(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Qt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Qt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Qt(pn(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Qt(a.width)}px`), t.setProperty("--glass-glare-blur", `${Qt(a.blur)}px`);
}
function pn(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function Cf(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Of = 0.75;
function Lf(e, t, r) {
  const a = e / 2, s = t / 2, o = pn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (f, g) => Cf(f - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let f = 0; f <= d; f++) {
    const g = 1 - f / d, w = Math.asin(pn(g * g, 0, 1)), _ = Math.asin(pn(Math.sin(w) / c, 0, 1));
    v[f] = Math.tan(w - _) * i;
  }
  return (f, g) => {
    const w = Math.max(-u(f, g), Of);
    if (w >= i) return null;
    const _ = v[Math.round(w / i * d)];
    if (_ === 0) return null;
    const p = 0.75, x = u(f + p, g) - u(f - p, g), S = u(f, g + p) - u(f, g - p), P = Math.hypot(x, S);
    if (P === 0) return null;
    const T = -_ / P;
    return { dx: x * T, dy: S * T };
  };
}
function Nf(e, t, r, a) {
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
      const P = Math.hypot(x.dx, x.dy);
      P > g && (g = P);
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
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Qt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const If = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let ba = null, Df = 0;
function Ff() {
  if (ba) return ba;
  const e = document.createElementNS(Jo, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), ba = document.createElementNS(Jo, "defs"), e.appendChild(ba), document.body.appendChild(e), ba.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${If}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, ba;
}
function sn(e) {
  const t = `glass-refract-${++Df}`, r = document.createElementNS(Jo, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Ff().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", Xn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Xn.blurEdge ? d : "");
  }
  function f() {
    const T = getComputedStyle(e), L = T.borderTopLeftRadius, C = Number.parseFloat(T.getPropertyValue("--glass-roundness"));
    return {
      ...Xn,
      shapeRadius: L.endsWith("px") ? Number.parseFloat(L) : Xn.shapeRadius,
      shapeRoundness: C ? 2 ** C : Xn.shapeRoundness
    };
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", zf(a, s, f()));
  }
  function w() {
    if (a < 2 || s < 2) return;
    const T = f(), L = Nf(a, s, o, Lf(a, s, T)), C = T.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${L.url}" result="map"/>` + ko(L.scale * (1 + C), xo[0], "r") + ko(L.scale, xo[1], "g") + ko(L.scale * (1 - C), xo[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, v();
    const H = getComputedStyle(e).backdropFilter.includes("url(");
    H || (d = "", v()), e.classList.toggle("bends", H), u = c.map((j) => Xn[j]).join(" ");
  }
  function _() {
    i || (i = requestAnimationFrame(() => {
      i = 0, w();
    }));
  }
  const p = new ResizeObserver(([T]) => {
    const L = T.borderBoxSize?.[0], C = L ? { w: Math.round(L.inlineSize), h: Math.round(L.blockSize) } : { w: Math.round(T.contentRect.width), h: Math.round(T.contentRect.height) };
    C.w === a && C.h === s || (a = C.w, s = C.h, g(), _());
  });
  p.observe(e);
  let x = null;
  function S() {
    x?.removeEventListener("change", S), o = devicePixelRatio, x = matchMedia(`(resolution: ${o}dppx)`), x.addEventListener("change", S), _();
  }
  S();
  const P = Tf(() => {
    g(), c.map((T) => Xn[T]).join(" ") !== u ? _() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), P(), p.disconnect(), x.removeEventListener("change", S), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var jf = /* @__PURE__ */ A('<h2 class="svelte-6fjrsh"> </h2>'), Bf = /* @__PURE__ */ A("<section><!> <!></section>");
function wl(e, t) {
  let r = J(t, "title", 3, ""), a = J(t, "middle", 3, !1);
  var s = Bf();
  let o;
  var l = h(s);
  {
    var i = (u) => {
      var d = jf(), v = h(d);
      q(() => B(v, r())), k(u, d);
    };
    Q(l, (u) => {
      r() && u(i);
    });
  }
  var c = m(l, 2);
  _s(c, () => t.children), an(s, (u) => sn?.(u)), q(() => o = He(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), k(e, s);
}
var qf = /* @__PURE__ */ A('<span class="where svelte-7wjaef"> </span>'), Hf = /* @__PURE__ */ Dn('<path d="m15 25 6.5 6.5L34 18"></path>'), Yf = /* @__PURE__ */ Dn('<path d="M24 14v13M24 33.5v.1"></path>'), Uf = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Kf = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Wf = /* @__PURE__ */ A('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Gf = /* @__PURE__ */ A('<li class="dim svelte-7wjaef"> </li>'), Xf = /* @__PURE__ */ A('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Vf = /* @__PURE__ */ A('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Zf = /* @__PURE__ */ A('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Jf(e, t) {
  Tt(t, !0);
  const r = (i) => {
    var c = qf(), u = h(c);
    q(
      (d) => {
        ue(c, "title", t.batch.source), B(u, d);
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
      n(a).discarded && _t(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && _t(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && _t(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && _t(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && _t(n(s))
    ]
  ].filter((i) => i[1]));
  wl(e, {
    middle: !0,
    children: (i, c) => {
      var u = Zf(), d = Ze(u);
      let v;
      var f = m(h(d));
      {
        var g = (j) => {
          var D = Hf();
          k(j, D);
        }, w = (j) => {
          var D = Yf();
          k(j, D);
        };
        Q(f, (j) => {
          n(a).complete ? j(g) : j(w, -1);
        });
      }
      var _ = m(d, 2);
      {
        var p = (j) => {
          var D = Uf(), O = m(Ze(D), 2), W = m(h(O));
          r(W), k(j, D);
        }, x = (j) => {
          var D = Kf(), O = m(Ze(D), 2), W = h(O);
          r(W), k(j, D);
        }, S = (j) => {
          var D = Xf(), O = m(Ze(D), 2), W = h(O), N = m(W);
          r(N);
          var $ = m(N), ee = m(O, 2), he = h(ee);
          vt(he, 17, () => n(a).problems, (oe) => oe.name + oe.why, (oe, me) => {
            var ye = Wf(), re = h(ye), be = h(re), se = m(re, 2), Se = h(se);
            q(() => {
              B(be, n(me).name), B(Se, n(me).why);
            }), k(oe, ye);
          });
          var ve = m(he, 2);
          {
            var le = (oe) => {
              var me = Gf(), ye = h(me);
              q((re) => B(ye, `and ${re ?? ""} more`), [
                () => _t(n(a).problem_count - n(a).problems.length)
              ]), k(oe, me);
            };
            Q(ve, (oe) => {
              n(a).problem_count > n(a).problems.length && oe(le);
            });
          }
          q(
            (oe) => {
              B(W, `${oe ?? ""} in `), B($, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Vo(n(a).problem_count, "file")]
          ), k(j, D);
        };
        Q(_, (j) => {
          n(a).complete ? j(p) : n(a).checked ? j(S, -1) : j(x, 1);
        });
      }
      var P = m(_, 2);
      vt(P, 21, () => n(l), ([j, D]) => j, (j, D) => {
        var O = /* @__PURE__ */ I(() => ca(n(D), 2));
        let W = () => n(O)[0], N = () => n(O)[1];
        var $ = Vf(), ee = h($), he = h(ee), ve = m(ee), le = h(ve);
        q(() => {
          B(he, W()), B(le, N());
        }), k(j, $);
      });
      var T = m(P, 2), L = h(T), C = m(L, 2), H = h(C);
      q(() => {
        v = He(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), B(H, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), G("click", L, function(...j) {
        t.onread?.apply(this, j);
      }), G("click", C, () => {
        t.onread(), location.assign("/");
      }), k(i, u);
    },
    $$slots: { default: !0 }
  }), At();
}
Lt(["click"]);
const Qf = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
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
  const o = $a(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Qf[e.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = $a(d)[$a(d).indexOf(t) + u];
    else if (d) {
      const v = $a(d);
      i = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], f = v[v.indexOf(s) + u], g = f ? $a(f) : [];
      i = g.find((w) => w.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function $a(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function Vs(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Zs(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var $f = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), eh = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Fc(e, t) {
  Tt(t, !0);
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
  var c = eh();
  Dt("pointerdown", dn, (d) => n(s) && !n(s).contains(d.target) && a()()), Dt("scroll", dn, () => a()()), Dt("blur", dn, () => a()()), Dt("keydown", dn, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  vt(c, 21, r, (d) => d.label, (d, v) => {
    var f = $f(), g = h(f), w = h(g);
    q(() => B(w, n(v).label)), G("click", f, () => i(n(v))), k(d, f);
  }), Sn(c, (d) => y(s, d), () => n(s)), an(c, (d) => sn?.(d)), q(() => u = Nt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), G("keydown", c, function(...d) {
    yl?.apply(this, d);
  }), G("contextmenu", c, (d) => d.preventDefault()), cr(1, c, () => Vs, () => ({ duration: 140 })), cr(2, c, () => Vs, () => ({ duration: 90 })), k(e, c), At();
}
Lt(["keydown", "contextmenu", "click"]);
var th = /* @__PURE__ */ A('<button class="menu svelte-boz1c"> </button>'), nh = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function So(e, t) {
  Tt(t, !0);
  let r = J(t, "no", 3, "Keep reviewing"), a = J(t, "lasting", 3, !1), s = /* @__PURE__ */ te(void 0);
  Ot(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = nh(), l = h(o), i = h(l), c = h(i), u = m(i, 2);
  _s(u, () => t.children);
  var d = m(u, 2), v = h(d);
  {
    var f = (p) => {
      var x = th(), S = h(x);
      q(() => B(S, r())), G("click", x, function(...P) {
        t.onno?.apply(this, P);
      }), k(p, x);
    };
    Q(v, (p) => {
      r() && p(f);
    });
  }
  var g = m(v, 2);
  let w;
  var _ = h(g);
  an(o, (p) => sn?.(p)), Sn(o, (p) => y(s, p), () => n(s)), q(() => {
    ue(o, "aria-label", t.title), B(c, t.title), w = He(g, 1, "menu svelte-boz1c", null, w, { go: !a(), lasting: a() }), B(_, t.yes);
  }), Dt("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), G("click", o, (p) => p.target === n(s) && t.onno()), G("keydown", o, (p) => p.stopPropagation()), G("click", g, function(...p) {
    t.onyes?.apply(this, p);
  }), k(e, o), At();
}
Lt(["click", "keydown"]);
const na = 236, rh = 300, Sa = 6, Fs = 8, $o = 12, ah = 42, Jl = 58, jc = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Bc(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: Dc(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function sh(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Ql(r, s, a, t)), s = [];
  }, l = Bc(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: i, top: a, height: Jl, indices: u }), a += Jl;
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
          a = Ql(r, [{ unit: d, items: p, first: !x, last: S }], a, t, _);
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
function qc(e, t) {
  return Ta(e) || Ta(t) ? $o : Sa;
}
function ra(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Sa * (s.items.length - 1) + (Ta(s) ? Fs * 2 : 0), o && (r -= qc(e[o - 1], s));
    for (const l of s.items) a += jc(l);
  }), a ? r / a : 1 / 0;
}
function Ql(e, t, r, a, s = 0) {
  const o = ra(t, a), l = s ? Math.min(o, s) : o <= rh ? o : na, i = Math.round(l), c = t.some(Ta), { first: u, last: d } = t[0], v = c && u ? ah : 0, f = d ? Fs : Sa;
  c && e.at(-1)?.panels?.length === 0 && (r += $o - Sa);
  const g = [], w = [];
  let _ = 0;
  t.forEach((x, S) => {
    S && (_ += qc(t[S - 1], x));
    const P = Math.round(_);
    if (Ta(x) && (_ += Fs), x.items.forEach((T, L) => {
      L && (_ += Sa);
      const C = Math.round(_);
      _ += jc(T) * l, g.push({ index: T.index, twin: T.twin, x: C, y: v, w: Math.round(_) - C, h: i });
    }), Ta(x)) {
      _ += Fs;
      const { g: T, size: L } = x.unit, C = s ? a : Math.round(_) - P;
      w.push({ g: T, size: L, x: P, w: C, h: v + i + f, label: u, last: d });
    }
  });
  const p = v + i + (c ? f : 0);
  return e.push({ top: r, height: p, tiles: g, panels: w }), r + p + (c ? d ? $o : 0 : Sa);
}
function oh(e, t, r) {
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
function lh(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function Mo(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const js = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function Hc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const ih = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function $l(e, t, r, a = Hc(t)) {
  const s = t.filter((l) => js[e].has(l, a, r)), o = Bc(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function ch(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Yc(e) {
  try {
    const t = Uint8Array.from(atob(e), (N) => N.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, f = Math.max(3, v ? c ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : c ? 5 : 7);
    let w = c ? 6 : 5, _ = 0;
    const p = (N, $, ee) => {
      const he = [];
      for (let ve = 0; ve < $; ve++)
        for (let le = ve ? 0 : 1; le * $ < N * ($ - ve); le++) {
          const oe = t[w + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          he.push((oe / 7.5 - 1) * ee);
        }
      return he;
    }, x = p(f, g, i), S = p(3, 3, u * 1.25), P = p(3, 3, d * 1.25), T = f / g, L = Math.max(1, Math.round(T > 1 ? 32 : 32 * T)), C = Math.max(1, Math.round(T > 1 ? 32 / T : 32)), H = document.createElement("canvas");
    H.width = L, H.height = C;
    const j = H.getContext("2d", { willReadFrequently: !0 }), D = j.createImageData(L, C), O = [], W = [];
    for (let N = 0, $ = 0; N < C; N++)
      for (let ee = 0; ee < L; ee++, $ += 4) {
        let he = s, ve = o, le = l;
        for (let re = 0; re < f; re++) O[re] = Math.cos(Math.PI / L * (ee + 0.5) * re);
        for (let re = 0; re < g; re++) W[re] = Math.cos(Math.PI / C * (N + 0.5) * re);
        for (let re = 0, be = 0; re < g; re++)
          for (let se = re ? 0 : 1; se * g < f * (g - re); se++, be++)
            he += x[be] * O[se] * W[re] * 2;
        for (let re = 0, be = 0; re < 3; re++)
          for (let se = re ? 0 : 1; se < 3 - re; se++, be++) {
            const Se = O[se] * W[re] * 2;
            ve += S[be] * Se, le += P[be] * Se;
          }
        const oe = he - 2 / 3 * ve, me = (3 * he - oe + le) / 2, ye = me - le;
        D.data[$] = Math.max(0, Math.min(255, Math.round(255 * me))), D.data[$ + 1] = Math.max(0, Math.min(255, Math.round(255 * ye))), D.data[$ + 2] = Math.max(0, Math.min(255, Math.round(255 * oe))), D.data[$ + 3] = 255;
      }
    return j.putImageData(D, 0, 0), H.toDataURL();
  } catch {
    return null;
  }
}
var uh = /* @__PURE__ */ A("<span> </span>"), dh = /* @__PURE__ */ A('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), fh = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function hh(e, t) {
  Tt(t, !0);
  const r = /* @__PURE__ */ I(() => [
    t.best && "Best",
    Xs(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = fh();
  let s, o;
  var l = h(a), i = h(l), c = m(l, 2);
  vt(c, 20, () => n(r), (g) => g, (g, w) => {
    var _ = uh();
    let p;
    var x = h(_);
    q(
      (S) => {
        p = He(_, 1, "svelte-1q5l86f", null, p, S), B(x, w);
      },
      [
        () => ({ best: w === "Best", hint: w === Xs(t.shot) })
      ]
    ), k(g, _);
  });
  var u = m(c, 2), d = h(u);
  {
    var v = (g) => {
      var w = fn("Discard");
      k(g, w);
    }, f = (g) => {
      var w = dh(), _ = Ze(w), p = h(_);
      q(() => B(p, t.shot.old ? "Turned down before" : "Discarded")), k(g, w);
    };
    Q(d, (g) => {
      t.kept ? g(v) : g(f, -1);
    });
  }
  q(
    (g, w) => {
      s = He(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ue(a, "data-shot", t.shot.s), ue(a, "data-at", t.box.index), o = Nt(a, "", o, g), ue(l, "aria-label", t.shot.files[0]), ue(i, "src", w), ue(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Yc(t.shot.th)})` : null
      }),
      () => Go(t.shot)
    ]
  ), G("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), G("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), G("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), k(e, a), At();
}
Lt(["contextmenu", "click"]);
const Uc = "photos.theme", Kc = "dark";
function xl() {
  return document.documentElement.dataset.theme === "light" ? "light" : Kc;
}
function vh() {
  const e = localStorage.getItem(Uc), t = e === "dark" || e === "light" ? e : Kc;
  return document.documentElement.dataset.theme = t, t;
}
function kl(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Uc, e), e;
}
var gh = /* @__PURE__ */ Dn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), ph = /* @__PURE__ */ Dn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), mh = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function el(e, t) {
  Tt(t, !0);
  let r = /* @__PURE__ */ te(Ct(xl()));
  const a = /* @__PURE__ */ I(() => n(r) === "dark" ? "White background" : "Black background");
  var s = mh(), o = h(s), l = h(o);
  {
    var i = (u) => {
      var d = gh();
      k(u, d);
    }, c = (u) => {
      var d = ph();
      k(u, d);
    };
    Q(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  q(() => {
    ue(s, "title", n(a)), ue(s, "aria-label", n(a));
  }), G("click", s, () => y(r, kl(n(r) === "dark" ? "light" : "dark"), !0)), k(e, s), At();
}
Lt(["click"]);
var _h = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), bh = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Wc(e, t) {
  Tt(t, !0);
  let r = J(t, "children", 3, void 0), a = J(t, "wide", 3, !1), s = J(t, "height", 15, 0);
  var o = bh();
  let l;
  var i = h(o), c = h(i), u = h(c), d = m(c, 2), v = h(d);
  {
    var f = (p) => {
      var x = Zn(), S = Ze(x);
      _s(S, r), k(p, x);
    }, g = (p) => {
      var x = _h();
      k(p, x);
    };
    Q(v, (p) => {
      r() ? p(f) : p(g, -1);
    });
  }
  var w = m(d, 2), _ = h(w);
  el(_, {}), an(i, (p) => sn?.(p)), Da(() => Vr(i, "clientHeight", s)), q(() => l = He(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), G("click", u, () => location.assign("/")), k(e, o), At();
}
Lt(["click"]);
var wh = /* @__PURE__ */ A('<span class="hint svelte-nogjv9"> </span>'), yh = /* @__PURE__ */ A('<img alt="" decoding="sync" draggable="false"/>'), xh = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), kh = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Sh = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Mh = /* @__PURE__ */ A('<span class="best svelte-nogjv9">Best</span> ', 1), Eh = /* @__PURE__ */ A('<span class="which svelte-nogjv9"><!> alike</span>'), Th = /* @__PURE__ */ A('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Ah = /* @__PURE__ */ A('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Rh(e, t) {
  Tt(t, !0);
  const r = 15, a = /* @__PURE__ */ I(() => t.members[t.index]), s = /* @__PURE__ */ I(() => n(a).twin ?? t.group.find((U) => U.twin)?.twin), o = /* @__PURE__ */ I(() => {
    const U = t.members.findIndex((Ge) => Ge.g === n(a).g), Ne = t.members.filter((Ge) => Ge.g === n(a).g).length, Je = Ne > r ? t.index : U + Math.floor((Ne - 1) / 2), ot = Math.max(0, Math.min(Je - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(ot, ot + r).map((Ge, Ye) => ({ item: Ge, at: ot + Ye }));
  }), l = /* @__PURE__ */ I(() => t.members.map((U, Ne) => ({ item: U, at: Ne })).filter(({ item: U, at: Ne }) => Math.abs(Ne - t.index) < 2 || U.g === n(a).g && Math.abs(Ne - t.index) < 12));
  let i = /* @__PURE__ */ te(0), c = /* @__PURE__ */ te(0);
  function u(U) {
    if (!U.w || !U.h) return { w: n(i), h: n(c) };
    const Ne = Math.min(n(i) / U.w, n(c) / U.h);
    return { w: Math.round(U.w * Ne), h: Math.round(U.h * Ne) };
  }
  let d = /* @__PURE__ */ te(null);
  Ot(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ te(null);
  Ot(() => {
    t.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var f = Ah(), g = h(f), w = h(g), _ = h(w), p = m(w, 2), x = h(p), S = m(p, 2);
  {
    var P = (U) => {
      var Ne = wh(), Je = h(Ne);
      q((ot) => B(Je, ot), [() => Xs(n(a))]), k(U, Ne);
    }, T = /* @__PURE__ */ I(() => Xs(n(a)));
    Q(S, (U) => {
      n(T) && U(P);
    });
  }
  var L = m(S, 4), C = h(L), H = m(L, 2);
  an(H, (U) => sn?.(U));
  var j = m(g, 2), D = h(j);
  an(D, (U) => sn?.(U));
  var O = m(D, 2);
  let W;
  var N = h(O);
  vt(N, 21, () => n(l), ({ item: U, at: Ne }) => U.s, (U, Ne) => {
    let Je = () => n(Ne).item, ot = () => n(Ne).at;
    const Ge = /* @__PURE__ */ I(() => u(Je()));
    var Ye = yh();
    let et, st;
    q(
      (at, dt) => {
        ue(Ye, "src", at), et = He(Ye, 1, "svelte-nogjv9", null, et, { now: ot() === t.index }), st = Nt(Ye, "", st, dt);
      },
      [
        () => xf(Je()),
        () => ({
          width: `${n(Ge).w ?? ""}px`,
          height: `${n(Ge).h ?? ""}px`,
          "background-image": `url(${Go(Je()) ?? ""})`
        })
      ]
    ), k(U, Ye);
  });
  var $ = m(N, 2);
  {
    var ee = (U) => {
      var Ne = xh();
      k(U, Ne);
    };
    Q($, (U) => {
      n(s) && U(ee);
    });
  }
  var he = m(O, 2);
  {
    var ve = (U) => {
      const Ne = /* @__PURE__ */ I(() => u(n(s)));
      var Je = kh(), ot = h(Je), Ge = h(ot);
      let Ye;
      var et = m(ot, 2), st = h(et);
      q(
        (at) => {
          ue(Ge, "src", `/d/${n(s).s ?? ""}.webp`), Ye = Nt(Ge, "", Ye, {
            width: `${n(Ne).w ?? ""}px`,
            height: `${n(Ne).h ?? ""}px`
          }), B(st, `Already in your library${at ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Xo(n(s).t.slice(0, 10))}` : ""
        ]
      ), k(U, Je);
    };
    Q(he, (U) => {
      n(s) && U(ve);
    });
  }
  var le = m(he, 2);
  an(le, (U) => sn?.(U));
  var oe = m(j, 2), me = h(oe);
  vt(me, 21, () => n(o), ({ item: U, at: Ne }) => U.s, (U, Ne) => {
    let Je = () => n(Ne).item, ot = () => n(Ne).at;
    var Ge = Sh();
    let Ye;
    var et = h(Ge);
    q(
      (st) => {
        Ye = He(Ge, 1, "small svelte-nogjv9", null, Ye, {
          now: ot() === t.index,
          out: !t.kept[Je().s],
          linked: ot() > 0 && t.members[ot() - 1].g === Je().g
        }), ue(Ge, "aria-label", Je().files[0]), ue(et, "src", st);
      },
      [() => Go(Je())]
    ), G("click", Ge, () => t.ongo(ot() - t.index)), k(U, Ge);
  }), Sn(me, (U) => y(v, U), () => n(v));
  var ye = m(me, 2), re = h(ye);
  {
    var be = (U) => {
      var Ne = Eh(), Je = h(Ne);
      {
        var ot = (Ye) => {
          var et = Mh(), st = m(Ze(et));
          q(() => B(st, ` of ${t.group.length ?? ""}`)), k(Ye, et);
        }, Ge = (Ye) => {
          var et = fn();
          q((st) => B(et, `${st ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), k(Ye, et);
        };
        Q(Je, (Ye) => {
          t.best ? Ye(ot) : Ye(Ge, -1);
        });
      }
      k(U, Ne);
    };
    Q(re, (U) => {
      t.group.length > 1 && U(be);
    });
  }
  var se = m(re, 2);
  let Se;
  var Ee = h(se), Te = m(se, 2), Me = h(Te), je = m(Me), Ie = h(je), xe = m(Te, 2);
  {
    var De = (U) => {
      var Ne = Th();
      G("click", Ne, function(...Je) {
        t.onbest?.apply(this, Je);
      }), k(U, Ne);
    };
    Q(xe, (U) => {
      t.group.length > 1 && U(De);
    });
  }
  an(ye, (U) => sn?.(U)), Sn(f, (U) => y(d, U), () => n(d)), q(
    (U, Ne, Je, ot) => {
      ue(f, "aria-label", n(a).files[0]), B(_, U), B(x, `${Ne ?? ""}${Je ?? ""} · ${ot ?? ""}`), B(C, `${t.index + 1} of ${t.members.length ?? ""}`), D.disabled = t.index === 0, W = He(O, 1, "svelte-nogjv9", null, W, { out: !t.kept[n(a).s] }), le.disabled = t.index === t.members.length - 1, Se = He(se, 1, "state svelte-nogjv9", null, Se, { gone: !t.kept[n(a).s] }), B(Ee, t.kept[n(a).s] ? "Keeping" : "Discarded"), B(Me, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), B(Ie, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Xo(Dc(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Hn(n(a).bytes)
    ]
  ), Dt("cancel", f, (U) => {
    U.preventDefault(), t.onclose();
  }), Dt("wheel", f, (U) => U.preventDefault()), G("click", H, function(...U) {
    t.onclose?.apply(this, U);
  }), G("click", D, () => t.ongo(-1)), Vr(N, "clientWidth", (U) => y(i, U)), Vr(N, "clientHeight", (U) => y(c, U)), G("click", le, () => t.ongo(1)), G("click", Te, function(...U) {
    t.onflip?.apply(this, U);
  }), k(e, f), At();
}
Lt(["click"]);
var Ph = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), zh = /* @__PURE__ */ A('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Ch = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Oh = /* @__PURE__ */ A("<div><!></div>"), Lh = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Nh = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), Ih = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Dh = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), Fh = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), jh = /* @__PURE__ */ A('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), ei = /* @__PURE__ */ A("<li> </li>"), Bh = /* @__PURE__ */ A('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), qh = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Hh = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), Yh = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Uh = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Kh = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Wh(e, t) {
  Tt(t, !0);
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
  ), x = /* @__PURE__ */ te(0), S = /* @__PURE__ */ te(0), P = /* @__PURE__ */ te(800), T = /* @__PURE__ */ te(56);
  const L = /* @__PURE__ */ I(() => Hc(n(s))), C = /* @__PURE__ */ I(() => new Set([...n(L).values()].filter((Y) => Y.length > 1).map((Y) => Mo(Y).s))), H = /* @__PURE__ */ I(() => sh(n(u), n(x))), j = /* @__PURE__ */ I(() => n(H).rows.filter((Y) => Y.top + Y.height > n(S) - a && Y.top < n(S) + n(P) + a)), D = /* @__PURE__ */ I(() => {
    const Y = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const X of n(s))
      n(o)[X.s] ? (Y.keeping += 1, Y.bytes += X.bytes, X.k === "video" && (Y.videos += 1)) : X.old || (Y.discarding += 1);
    return Y;
  }), O = /* @__PURE__ */ I(() => Zo(n(D).keeping - n(D).videos, n(D).videos)), W = /* @__PURE__ */ I(() => Object.keys(js).map((Y) => [
    Y,
    n(s).reduce((X, pe) => X + (js[Y].has(pe, n(L), n(o)) ? 1 : 0), 0)
  ]));
  async function N() {
    try {
      y(s, ih((await Wn.shots()).shots)), y(o, Object.fromEntries(n(s).map((Y) => [Y.s, Y.keep])), !0), n(l) ? y(u, $l(n(c), n(s), n(o))) : await ve(ee.view ?? n(c)), y(l, !0);
    } catch (Y) {
      y(i, Y.message, !0);
    }
  }
  const $ = "photos.import.places";
  let ee = {};
  const he = () => {
    n(l) && (ee = {
      ...ee,
      of: t.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem($, JSON.stringify(ee)));
  };
  bn(() => {
    const Y = JSON.parse(sessionStorage.getItem($) ?? "{}");
    Y.of === t.batch.created_at && (ee = Y), N();
  });
  async function ve(Y) {
    he();
    const X = Y === n(c) && n(l) ? 0 : ee[Y] ?? 0;
    y(c, Y, !0), y(u, $l(Y, n(s), n(o), n(L))), y(d, 0), y(v, f = !1, !0), await Xr(), scrollTo(0, X);
  }
  let le = Promise.resolve();
  function oe(Y) {
    for (const [X, pe] of Y) n(o)[X] = pe;
    le = le.then(async () => {
      try {
        for (const X of [!0, !1]) {
          const pe = Y.filter((Fe) => Fe[1] === X).map((Fe) => Fe[0]);
          pe.length && await Wn.choose(X ? "keep" : "discard", pe);
        }
        y(i, "");
      } catch (X) {
        await N(), y(i, `That was not saved. ${X.message}`);
      }
    });
  }
  function me(Y) {
    const X = Y.filter(([pe, Fe]) => n(o)[pe.s] !== Fe).map(([pe, Fe]) => [pe.s, Fe]);
    return X.length ? (y(_, [
      ...n(_),
      X.map(([pe, Fe]) => [pe, !Fe])
    ]), oe(X), !0) : !1;
  }
  function ye() {
    const Y = n(_).at(-1);
    if (!Y) return;
    y(_, n(_).slice(0, -1)), oe(Y);
    const X = n(u).findIndex((pe) => pe.s === Y[0][0]);
    X >= 0 && Ee(X);
  }
  const re = (Y, X) => me(n(L).get(Y).map((pe) => [pe, X]));
  function be(Y) {
    const X = Mo(n(L).get(Y));
    me(n(L).get(Y).map((pe) => [pe, pe === X])), n(g) && n(u).includes(X) && Ee(n(u).indexOf(X));
  }
  function se(Y) {
    y(d, Y, !0), f = y(g, !0);
  }
  function Se(Y) {
    const X = [
      { label: "Open", run: () => se(n(u).indexOf(Y)) },
      {
        label: n(o)[Y.s] ? "Discard" : "Keep",
        run: () => me([[Y, !n(o)[Y.s]]])
      }
    ];
    return n(L).get(Y.g).length < 2 ? X : [
      ...X,
      {
        label: "Keep only the best alike",
        run: () => be(Y.g)
      },
      { label: "Keep all alike", run: () => re(Y.g, !0) },
      { label: "Discard all alike", run: () => re(Y.g, !1) }
    ];
  }
  async function Ee(Y) {
    y(d, Math.min(Math.max(Y, 0), n(u).length - 1), !0), y(v, f = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Xr();
    const X = Te(n(d));
    if (!X) return;
    const pe = n(T) + 30;
    X.top < scrollY ? scrollTo({ top: X.top - 12 }) : X.top + X.height + pe > scrollY + innerHeight - 90 && scrollTo({ top: X.top + X.height + pe - innerHeight + 90 });
  }
  const Te = (Y) => n(H).rows.find((X) => X.tiles?.some((pe) => pe.index === Y));
  function Me() {
    const Y = Te(n(d)), X = Y && Y.top + n(T) + 30 - scrollY;
    return f && Y && X + Y.height > n(T) && X < innerHeight;
  }
  function je(Y) {
    if (!Y.movementX && !Y.movementY) return;
    const X = Y.target.closest("[data-shot]");
    X && (y(d, Number(X.dataset.at), !0), f = !0, y(v, !1));
  }
  function Ie(Y) {
    if (n(w) || n(p) || !n(u).length || Y.altKey || Y.metaKey) return;
    const X = Y.key.length === 1 ? Y.key.toLowerCase() : Y.key, pe = n(u)[n(d)];
    if (Y.ctrlKey) {
      if (X !== "z") return;
      ye();
    } else if (X === "Escape") y(g, !1);
    else if (X === "?") y(w, "keys");
    else if (X === "u") ye();
    else {
      if ((X === "Enter" || X === " ") && Y.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (xe.has(X)) {
        if (!n(g) && !Me()) Ee(U());
        else if (n(g) && (X === "ArrowUp" || X === "ArrowDown"))
          Ee(lh(n(u), n(d), X === "ArrowDown" ? 1 : -1));
        else if (X.startsWith("Arrow")) Ee(oh(n(H).rows, n(d), X));
        else if (X === "Enter" || X === " ")
          y(g, !n(g)), y(v, !0);
        else if (X === "a") re(pe.g, !0);
        else if (X === "b") be(pe.g);
        else if (X === "k") me([[pe, !0]]);
        else if ((X === "x" || X === "Delete") && Y.shiftKey) re(pe.g, !1);
        else if (X === "x" || X === "Delete") {
          const Fe = n(o)[pe.s];
          me([[pe, !Fe]]), Fe && n(g) && Ee(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !Y.ctrlKey && X.length === 1 && y(v, f, !0), Y.preventDefault();
  }
  const xe = /* @__PURE__ */ new Set([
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
  function De(Y) {
    const X = Y.filter((pe) => n(u)[pe].k === "video").length;
    return Zo(Y.length - X, X);
  }
  function U() {
    return n(H).rows.find((X) => X.tiles?.some((pe) => pe.index !== void 0) && X.top >= scrollY)?.tiles.find((X) => X.index !== void 0).index ?? 0;
  }
  function Ne(Y) {
    const X = n(L).get(Y.g), pe = X.filter((rt) => n(o)[rt.s]), Fe = Y.size < X.length ? `${Y.size} of ${X.length} alike` : `${X.length} alike`;
    return {
      several: X.length > 1,
      says: X.length > 1 ? Fe : "Like one you have",
      twin: X.length > 1 && X.some((rt) => rt.twin) ? "and like one you have" : "",
      keeping: pe.length < X.length ? `keeping ${pe.length ? _t(pe.length) : "none"}` : "",
      best: pe.length === 1 && pe[0] === Mo(X),
      all: pe.length === X.length,
      none: !pe.length
    };
  }
  var Je = Kh();
  Dt("keydown", dn, Ie), Dt("pagehide", dn, he);
  var ot = Ze(Je);
  Wc(ot, {
    wide: !0,
    get height() {
      return n(T);
    },
    set height(Y) {
      y(T, Y, !0);
    },
    children: (Y, X) => {
      var pe = Zn(), Fe = Ze(pe);
      vt(Fe, 17, () => n(W), ([rt, ie]) => rt, (rt, ie) => {
        var de = /* @__PURE__ */ I(() => ca(n(ie), 2));
        let R = () => n(de)[0], V = () => n(de)[1];
        var fe = Zn(), Ae = Ze(fe);
        {
          var ke = (Re) => {
            var Z = Ph();
            let ge;
            var Pe = h(Z), qe = m(Pe), Be = h(qe);
            q(
              (ze) => {
                ge = He(Z, 1, "menu", null, ge, { on: n(c) === R() }), ue(Z, "aria-pressed", n(c) === R()), B(Pe, `${js[R()].label ?? ""} `), B(Be, ze);
              },
              [() => _t(V())]
            ), G("click", Z, () => ve(R())), k(Re, Z);
          };
          Q(Ae, (Re) => {
            (V() || R() === "all" || R() === n(c)) && Re(ke);
          });
        }
        k(rt, fe);
      }), k(Y, pe);
    },
    $$slots: { default: !0 }
  });
  var Ge = m(ot, 2);
  let Ye;
  var et = h(Ge);
  let st;
  vt(et, 21, () => n(j), (Y) => Y.top, (Y, X) => {
    var pe = Zn(), Fe = Ze(pe);
    {
      var rt = (de) => {
        var R = Nh();
        let V;
        var fe = h(R);
        vt(fe, 17, () => n(X).panels, (ke) => ke.x, (ke, Re) => {
          var Z = Oh();
          let ge, Pe;
          var qe = h(Z);
          {
            var Be = (ze) => {
              const Xe = /* @__PURE__ */ I(() => Ne(n(Re)));
              var tt = Ch(), lt = Ze(tt), kt = h(lt), pt = h(kt), mt = m(kt, 2);
              {
                var Rt = (Ft) => {
                  var Vt = fn();
                  q((ae) => B(Vt, ae), [
                    () => [n(Xe).twin, n(Xe).keeping].filter(Boolean).join(", ")
                  ]), k(Ft, Vt);
                };
                Q(mt, (Ft) => {
                  n(Re).w > 480 && Ft(Rt);
                });
              }
              var Ut = m(lt, 2);
              {
                var en = (Ft) => {
                  var Vt = zh(), ae = Ze(Vt), Le = m(ae, 2), Ke = m(Le, 2);
                  q(() => {
                    ae.disabled = n(Xe).best, Le.disabled = n(Xe).all, Ke.disabled = n(Xe).none;
                  }), G("click", ae, () => be(n(Re).g)), G("click", Le, () => re(n(Re).g, !0)), G("click", Ke, () => re(n(Re).g, !1)), k(Ft, Vt);
                };
                Q(Ut, (Ft) => {
                  n(Xe).several && Ft(en);
                });
              }
              q(() => B(pt, n(Xe).says)), k(ze, tt);
            };
            Q(qe, (ze) => {
              n(Re).label && ze(Be);
            });
          }
          q(() => {
            ge = He(Z, 1, "panel svelte-1bn1j5r", null, ge, { first: n(Re).label, last: n(Re).last }), Pe = Nt(Z, "", Pe, {
              left: `${n(Re).x ?? ""}px`,
              width: `${n(Re).w ?? ""}px`,
              height: `${n(Re).h ?? ""}px`
            });
          }), k(ke, Z);
        });
        var Ae = m(fe, 2);
        vt(Ae, 17, () => n(X).tiles, (ke) => ke.twin ? `twin ${ke.x}` : n(u)[ke.index].s, (ke, Re) => {
          var Z = Zn(), ge = Ze(Z);
          {
            var Pe = (Be) => {
              var ze = Lh();
              let Xe;
              var tt = h(ze);
              q(() => {
                Xe = Nt(ze, "", Xe, {
                  left: `${n(Re).x ?? ""}px`,
                  top: `${n(Re).y ?? ""}px`,
                  width: `${n(Re).w ?? ""}px`,
                  height: `${n(Re).h ?? ""}px`
                }), ue(tt, "src", `/t/${n(Re).twin.s ?? ""}.webp`);
              }), k(Be, ze);
            }, qe = (Be) => {
              const ze = /* @__PURE__ */ I(() => n(u)[n(Re).index]);
              {
                let Xe = /* @__PURE__ */ I(() => n(C).has(n(ze).s)), tt = /* @__PURE__ */ I(() => n(v) && n(d) === n(Re).index);
                hh(Be, {
                  get shot() {
                    return n(ze);
                  },
                  get box() {
                    return n(Re);
                  },
                  get kept() {
                    return n(o)[n(ze).s];
                  },
                  get best() {
                    return n(Xe);
                  },
                  get focused() {
                    return n(tt);
                  },
                  onopen: () => se(n(Re).index),
                  onflip: () => me([[n(ze), !n(o)[n(ze).s]]]),
                  onmenu: (lt) => {
                    lt.preventDefault(), y(d, n(Re).index, !0), y(p, { x: lt.clientX, y: lt.clientY, shot: n(ze) });
                  }
                });
              }
            };
            Q(ge, (Be) => {
              n(Re).twin ? Be(Pe) : Be(qe, -1);
            });
          }
          k(ke, Z);
        }), q(() => V = Nt(R, "", V, {
          top: `${n(X).top ?? ""}px`,
          height: `${n(X).height ?? ""}px`
        })), k(de, R);
      }, ie = (de) => {
        var R = Ih();
        let V;
        var fe = h(R), Ae = m(fe), ke = h(Ae);
        q(
          (Re, Z) => {
            V = Nt(R, "", V, { top: `${n(X).top ?? ""}px` }), B(fe, `${Re ?? ""} `), B(ke, Z);
          },
          [
            () => Xo(n(X).day),
            () => De(n(X).indices)
          ]
        ), k(de, R);
      };
      Q(Fe, (de) => {
        n(X).tiles ? de(rt) : de(ie, -1);
      });
    }
    k(Y, pe);
  });
  var at = m(et, 2);
  {
    var dt = (Y) => {
      var X = Dh(), pe = h(X);
      q(() => B(pe, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(Y, X);
    };
    Q(at, (Y) => {
      n(l) && !n(u).length && Y(dt);
    });
  }
  var bt = m(Ge, 2);
  {
    var Oe = (Y) => {
      var X = jh(), pe = h(X);
      {
        var Fe = (Be) => {
          var ze = Fh(), Xe = h(ze);
          q(() => B(Xe, n(i) || r())), k(Be, ze);
        };
        Q(pe, (Be) => {
          (n(i) || r()) && Be(Fe);
        });
      }
      var rt = m(pe, 2), ie = h(rt);
      let de;
      var R = m(h(ie)), V = h(R), fe = m(R, 4);
      let Ae;
      var ke = h(fe), Re = m(ie, 2), Z = m(Re, 2), ge = m(Z, 2), Pe = m(ge, 2), qe = h(Pe);
      an(rt, (Be) => sn?.(Be)), q(
        (Be, ze, Xe) => {
          de = Nt(ie, "", de, Be), B(V, ze), Ae = He(fe, 1, "svelte-1bn1j5r", null, Ae, { some: n(D).discarding }), B(ke, Xe), ge.disabled = !n(_).length, Pe.disabled = !n(l), B(qe, n(O) ? `Add ${n(O)}` : "Finish");
        },
        [
          () => ({ "--digits": `${_t(n(s).length).length ?? ""}ch` }),
          () => _t(n(D).keeping),
          () => _t(n(D).discarding)
        ]
      ), G("click", Re, () => y(w, "cancel")), G("click", Z, () => y(w, "keys")), G("click", ge, ye), G("click", Pe, () => y(w, "add")), k(Y, X);
    };
    Q(bt, (Y) => {
      (n(l) || n(i)) && Y(Oe);
    });
  }
  var Ue = m(bt, 2);
  {
    var Qe = (Y) => {
      {
        let X = /* @__PURE__ */ I(() => Se(n(p).shot));
        Fc(Y, {
          get x() {
            return n(p).x;
          },
          get y() {
            return n(p).y;
          },
          get items() {
            return n(X);
          },
          onclose: () => y(p, null)
        });
      }
    };
    Q(Ue, (Y) => {
      n(p) && Y(Qe);
    });
  }
  var ut = m(Ue, 2);
  {
    var $e = (Y) => {
      const X = /* @__PURE__ */ I(() => n(L).get(n(u)[n(d)].g));
      {
        let pe = /* @__PURE__ */ I(() => n(C).has(n(u)[n(d)].s));
        Rh(Y, {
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
            return n(pe);
          },
          get group() {
            return n(X);
          },
          ongo: (Fe) => Ee(n(d) + Fe),
          onflip: () => me([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => be(n(u)[n(d)].g),
          onclose: () => y(g, !1)
        });
      }
    };
    Q(ut, (Y) => {
      n(g) && n(u)[n(d)] && Y($e);
    });
  }
  var We = m(ut, 2);
  {
    var gt = (Y) => {
      {
        let X = /* @__PURE__ */ I(() => n(O) ? `Add ${n(O)}?` : "Finish without adding any?"), pe = /* @__PURE__ */ I(() => n(O) ? `Add ${n(O)}` : "Finish");
        So(Y, {
          get title() {
            return n(X);
          },
          get yes() {
            return n(pe);
          },
          onno: () => y(w, ""),
          onyes: async () => {
            y(w, ""), await le, t.onadd();
          },
          children: (Fe, rt) => {
            var ie = Bh(), de = h(ie);
            {
              var R = (Z) => {
                var ge = ei(), Pe = h(ge);
                q((qe) => B(Pe, `${qe ?? ""} will be copied into the library.`), [() => Hn(n(D).bytes)]), k(Z, ge);
              };
              Q(de, (Z) => {
                n(O) && Z(R);
              });
            }
            var V = m(de, 2);
            {
              var fe = (Z) => {
                var ge = ei(), Pe = h(ge);
                q((qe) => B(Pe, `The ${qe ?? ""} discarded will be remembered as turned down.`), [() => _t(n(D).discarding)]), k(Z, ge);
              };
              Q(V, (Z) => {
                n(D).discarding && Z(fe);
              });
            }
            var Ae = m(V, 2), ke = m(h(Ae)), Re = h(ke);
            q(
              (Z) => {
                ue(ke, "title", t.batch.source), B(Re, Z);
              },
              [() => fo(t.batch.source)]
            ), k(Fe, ie);
          },
          $$slots: { default: !0 }
        });
      }
    }, Mt = (Y) => {
      So(Y, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => y(w, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (X, pe) => {
          var Fe = qh();
          k(X, Fe);
        },
        $$slots: { default: !0 }
      });
    }, jt = (Y) => {
      So(Y, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => y(w, ""),
        onyes: () => y(w, ""),
        children: (X, pe) => {
          var Fe = Uh(), rt = Ze(Fe);
          vt(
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
            ([ie, de]) => ie,
            (ie, de) => {
              var R = /* @__PURE__ */ I(() => ca(de, 2));
              let V = () => n(R)[0], fe = () => n(R)[1];
              var Ae = Yh(), ke = Ze(Ae);
              vt(ke, 20, () => V().split(" "), (ge) => ge, (ge, Pe) => {
                var qe = Hh(), Be = h(qe);
                q(() => B(Be, Pe)), k(ge, qe);
              });
              var Re = m(ke, 2), Z = h(Re);
              q(() => B(Z, fe())), k(ie, Ae);
            }
          ), k(X, Fe);
        },
        $$slots: { default: !0 }
      });
    };
    Q(We, (Y) => {
      n(w) === "add" ? Y(gt) : n(w) === "cancel" ? Y(Mt, 1) : n(w) === "keys" && Y(jt, 2);
    });
  }
  q(() => {
    Ye = Nt(Ge, "", Ye, { "padding-top": `${n(T) + 30}px` }), st = Nt(et, "", st, { height: `${n(H).height ?? ""}px` });
  }), lf("y", () => n(S), (Y) => y(S, Y, !0)), Oc("innerHeight", (Y) => y(P, Y, !0)), G("pointermove", et, je), Vr(et, "clientWidth", (Y) => y(x, Y)), k(e, Je), At();
}
Lt(["click", "pointermove"]);
var Gh = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Xh = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv"> </div>'), Vh = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), Zh = /* @__PURE__ */ A(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Jh(e, t) {
  Tt(t, !0);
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
      var w = Zh(), _ = m(Ze(w), 2);
      vt(
        _,
        17,
        () => n(s) ?? [],
        (O) => O.path,
        (O, W) => {
          var N = Gh(), $ = m(h(N), 2), ee = h($), he = h(ee), ve = m(ee, 2), le = h(ve), oe = m($, 2), me = h(oe);
          q(
            (ye, re) => {
              N.disabled = !!n(l), ue(N, "title", n(W).path), B(he, n(W).label || "Card"), B(le, `${ye ?? ""} · ${re ?? ""} on it`), B(me, n(l) === n(W).path ? "Starting…" : "Find new photos");
            },
            [
              () => fo(n(W).path, 40),
              () => Hn(n(W).used)
            ]
          ), G("click", N, () => v(n(W).path)), k(O, N);
        },
        (O) => {
          var W = Xh(), N = h(W);
          q(() => B(N, n(s) ? "Put a card in and it will show up here." : "")), k(O, W);
        }
      );
      var p = m(_, 2), x = m(h(p), 2), S = h(x);
      tc(S);
      var P = m(S, 2), T = h(P), L = m(P, 2);
      let C;
      var H = h(L);
      Sn(L, (O) => y(c, O), () => n(c));
      var j = m(p, 2);
      {
        var D = (O) => {
          var W = Vh(), N = h(W);
          q(() => B(N, n(i) || r())), k(O, W);
        };
        Q(j, (O) => {
          (n(i) || r()) && O(D);
        });
      }
      q(
        (O, W) => {
          ue(S, "title", n(a)), P.disabled = n(o), B(T, n(o) ? "Choosing…" : "Choose…"), C = He(L, 1, "menu", null, C, O), L.disabled = W, B(H, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Dt("submit", p, (O) => {
        O.preventDefault(), v(n(a));
      }), Cc(S, () => n(a), (O) => y(a, O)), G("click", P, d), k(f, w);
    },
    $$slots: { default: !0 }
  }), At();
}
Lt(["click"]);
var Qh = /* @__PURE__ */ A('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), $h = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), ev = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), tv = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), nv = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), rv = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), av = /* @__PURE__ */ A('<button class="menu">Cancel import</button>'), sv = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), ov = /* @__PURE__ */ A('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), lv = /* @__PURE__ */ A('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function iv(e, t) {
  Tt(t, !0);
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
  ], s = /* @__PURE__ */ I(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ I(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ I(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ I(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ I(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (w) => n(c) ? Hn(w) : _t(w), d = /* @__PURE__ */ I(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ I(() => n(d) > 0.05 ? Sf(n(l).left) : ""), f = /* @__PURE__ */ I(() => a.filter(([w]) => w === "new" || t.batch?.counts[w])), g = /* @__PURE__ */ I(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let w = /* @__PURE__ */ I(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    wl(e, {
      get title() {
        return n(w);
      },
      children: (_, p) => {
        var x = lv(), S = Ze(x), P = h(S), T = m(S, 2);
        {
          var L = (C) => {
            var H = ov(), j = Ze(H);
            Ko(j, () => n(i), (ye) => {
              var re = Qh();
              let be;
              var se = h(re);
              let Se;
              q(
                (Ee) => {
                  be = He(re, 1, "track svelte-1p70u5a", null, be, { unknown: t.running && !n(d) }), ue(re, "aria-label", r[n(o)[n(i)]]), ue(re, "aria-valuenow", Ee), Se = Nt(se, "", Se, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), k(ye, re);
            });
            var D = m(j, 2), O = h(D), W = h(O), N = m(O, 2), $ = h(N), ee = m(D, 2);
            vt(ee, 22, () => n(o), (ye) => ye, (ye, re, be) => {
              var se = ev();
              let Se;
              var Ee = h(se), Te = h(Ee);
              {
                var Me = (Ie) => {
                  var xe = $h();
                  k(Ie, xe);
                };
                Q(Te, (Ie) => {
                  n(be) < n(i) && Ie(Me);
                });
              }
              var je = m(Ee);
              q(() => {
                ue(se, "aria-current", n(be) === n(i) ? "step" : void 0), Se = He(se, 1, "svelte-1p70u5a", null, Se, {
                  done: n(be) < n(i),
                  now: n(be) === n(i),
                  still: !t.running
                }), B(je, ` ${r[re] ?? ""}`);
              }), k(ye, se);
            });
            var he = m(ee, 2);
            {
              var ve = (ye) => {
                var re = nv(), be = h(re), se = h(be), Se = h(se), Ee = m(se), Te = h(Ee), Me = m(be, 2);
                vt(Me, 17, () => n(f), ([je, Ie]) => je, (je, Ie) => {
                  var xe = /* @__PURE__ */ I(() => ca(n(Ie), 2));
                  let De = () => n(xe)[0], U = () => n(xe)[1];
                  var Ne = tv(), Je = h(Ne), ot = h(Je), Ge = m(Je), Ye = h(Ge);
                  q(
                    (et) => {
                      He(Ne, 1, co(De()), "svelte-1p70u5a"), B(ot, et), B(Ye, U());
                    },
                    [
                      () => t.batch?.files ? _t(t.batch.counts[De()] ?? 0) : "–"
                    ]
                  ), k(je, Ne);
                }), q(
                  (je, Ie) => {
                    B(Se, je), B(Te, `found${Ie ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? _t(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Hn(t.batch.bytes)}` : ""
                  ]
                ), k(ye, re);
              };
              Q(he, (ye) => {
                n(s) || ye(ve);
              });
            }
            var le = m(he, 2);
            {
              var oe = (ye) => {
                var re = rv(), be = m(h(re), 2);
                G("click", be, function(...se) {
                  t.onstop?.apply(this, se);
                }), k(ye, re);
              }, me = (ye) => {
                var re = sv(), be = h(re);
                let se;
                var Se = h(be), Ee = m(be, 2);
                {
                  var Te = (je) => {
                    var Ie = av();
                    G("click", Ie, function(...xe) {
                      t.oncancel?.apply(this, xe);
                    }), k(je, Ie);
                  };
                  Q(Ee, (je) => {
                    n(s) || je(Te);
                  });
                }
                var Me = m(Ee, 2);
                q(
                  (je) => {
                    se = He(be, 1, "svelte-1p70u5a", null, se, je), B(Se, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), G("click", Me, function(...je) {
                  t.oncontinue?.apply(this, je);
                }), k(ye, re);
              };
              Q(le, (ye) => {
                t.running ? ye(oe) : ye(me, -1);
              });
            }
            q(
              (ye) => {
                B(W, `${ye ?? ""} `), B($, t.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), k(C, H);
          };
          Q(T, (C) => {
            t.running !== "drop" && C(L);
          });
        }
        q(
          (C) => {
            ue(S, "title", t.batch?.source), B(P, `${C ?? ""} `);
          },
          [
            () => t.batch ? fo(t.batch.source, 72) : ""
          ]
        ), k(_, x);
      },
      $$slots: { default: !0 }
    });
  }
  At();
}
Lt(["click"]);
var cv = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), uv = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), dv = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function fv(e, t) {
  Tt(t, !0);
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
  var v = Zn(), f = Ze(v);
  {
    var g = (_) => {
      {
        let p = /* @__PURE__ */ I(() => n(r).error || n(a));
        Wh(_, {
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
      var p = dv(), x = Ze(p);
      Wc(x, {});
      var S = m(x, 2), P = h(S);
      {
        var T = (D) => {
          var O = cv(), W = h(O);
          q(() => B(W, n(a) || "Loading…")), k(D, O);
        }, L = (D) => {
          var O = uv();
          k(D, O);
        }, C = (D) => {
          {
            let O = /* @__PURE__ */ I(() => n(a) || n(r).error);
            Jh(D, {
              onscan: (W) => u(() => Wn.scan(W)),
              get error() {
                return n(O);
              }
            });
          }
        }, H = (D) => {
          Jf(D, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, j = (D) => {
          {
            let O = /* @__PURE__ */ I(() => n(i) === "start" ? null : n(l)), W = /* @__PURE__ */ I(() => n(a) || n(r).error);
            iv(D, {
              get batch() {
                return n(O);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(W);
              },
              onstop: () => u(Wn.stop),
              oncontinue: () => u(() => n(i) === "adding" ? Wn.add() : Wn.scan()),
              oncancel: () => u(Wn.drop)
            });
          }
        };
        Q(P, (D) => {
          n(r) === null ? D(T) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? D(C, 2) : n(i) === "done" && !n(r).running ? D(H, 3) : D(j, -1) : D(L, 1);
        });
      }
      k(_, p);
    };
    Q(f, (_) => {
      n(i) === "review" && !n(r).running ? _(g) : _(w, -1);
    });
  }
  k(e, v), At();
}
class hv {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, r) {
    this.#e = t, this.#n = nc(r);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const vv = /\(.+\)/, gv = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class pv extends hv {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, r) {
    let a = vv.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => gv.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(a);
    super(
      () => s.matches,
      (o) => Nd(s, "change", o)
    );
  }
}
const La = "G:\\photos", ti = [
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
function Gc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = La.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Sl(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function mv(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const ni = { width: "wide", height: "tall", long_edge: "on the long side" };
function Js(e) {
  const { column: t, op: r, value: a } = e;
  if (t in ni)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${ni[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function _v(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Xc(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && _v(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const Cs = (e, t = Et, r = Et, a = Et, s = Et) => {
  var o = bv(), l = h(o), i = h(l), c = m(l, 2), u = h(c), d = h(u), v = m(u, 2), f = h(v);
  q(
    (g, w) => {
      He(l, 1, co(t()), "svelte-1vgp6n7"), B(i, r()), B(d, g), B(f, w);
    },
    [
      () => a() === void 0 ? "…" : _t(a()),
      () => a() === void 0 ? "" : Hn(s())
    ]
  ), k(e, o);
};
var bv = /* @__PURE__ */ A('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), wv = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function yv(e, t) {
  Tt(t, !0);
  let r = J(t, "counts", 3, null), a = J(t, "files", 3, null), s = J(t, "filesAt", 3, null), o = J(t, "stale", 3, !1), l = J(t, "busy", 3, !1);
  const i = /* @__PURE__ */ I(() => a() === "loading");
  var c = wv(), u = h(c);
  let d;
  var v = m(h(u), 2), f = h(v);
  Cs(f, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = m(f, 2);
  Cs(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var w = m(u, 2), _ = m(h(w), 2), p = h(_);
  let x;
  var S = h(p);
  Cs(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var P = m(S, 2);
  Cs(P, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var T = m(p, 2), L = h(T), C = m(_, 2);
  let H;
  var j = h(C);
  {
    var D = ($) => {
      var ee = fn("This can take half a minute.");
      k($, ee);
    }, O = ($) => {
      var ee = fn("Rules changed since this count. Recounting can take half a minute.");
      k($, ee);
    }, W = ($) => {
      var ee = fn();
      q(() => B(ee, `Saved rules only, counted at ${s() ?? ""}.`)), k($, ee);
    }, N = ($) => {
      var ee = fn("Not counted yet.");
      k($, ee);
    };
    Q(j, ($) => {
      n(i) ? $(D) : o() ? $(O, 1) : a() ? $(W, 2) : $(N, -1);
    });
  }
  q(() => {
    d = He(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = He(p, 1, "svelte-1vgp6n7", null, x, { outdated: o() || n(i) }), T.disabled = n(i), B(L, n(i) ? "Counting…" : "Recount"), H = He(C, 1, "svelte-1vgp6n7", null, H, { stale: o() });
  }), G("click", T, function(...$) {
    t.onfiles?.apply(this, $);
  }), k(e, c), At();
}
Lt(["click"]);
function Vc(e, t) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < e.total;
  return (e?.dimensions ?? []).filter(
    (a) => r(a) || t[a.name]?.length
  );
}
function xv(e, t, r) {
  const a = t[e.name] ?? [];
  return e.one && !a.length ? r === e.options[0]?.value : a.includes(r);
}
function kv(e, t, r) {
  if (e.one) return r === e.options[0].value ? [] : [r];
  const a = t[e.name] ?? [];
  return a.includes(r) ? a.filter((s) => s !== r) : [...a, r];
}
function Zc(e, t) {
  return e.flatMap(
    (r) => (t[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
let ri = "";
var Sv = /* @__PURE__ */ A('<span class="badge"> </span>'), Mv = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Ev = /* @__PURE__ */ A('<button class="link">Clear</button>'), Tv = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Av = /* @__PURE__ */ A('<span class="n"> </span>'), Rv = /* @__PURE__ */ A('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Pv = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), zv = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Cv = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Jc(e, t) {
  Tt(t, !0);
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
    const [L, C] = [
      l[r()[T - 1]?.name],
      l[r()[T].name]
    ];
    return L !== void 0 && C !== void 0 && L !== C;
  };
  let c = /* @__PURE__ */ te(Ct(ri)), u = /* @__PURE__ */ te("");
  const d = (T) => a()[T] ?? [], v = /* @__PURE__ */ I(() => r().find((T) => T.name === n(c)) ?? r().find((T) => d(T.name).length > 0) ?? r().find(({ one: T, options: L }) => !T && L.length > 3) ?? // a list worth a look
  r()[0]), f = /* @__PURE__ */ I(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ I(() => (n(v)?.options ?? []).filter((T) => n(f).every((L) => T.label.toLowerCase().includes(L))));
  function w(T) {
    y(c, ri = T, !0), y(u, "");
  }
  function _(T) {
    T.key !== "Escape" || !n(u) || (T.preventDefault(), T.stopPropagation(), y(u, ""));
  }
  var p = Cv(), x = h(p);
  vt(x, 23, r, (T) => T.name, (T, L, C, H) => {
    const j = /* @__PURE__ */ I(() => d(n(L).name).length);
    var D = Mv();
    let O;
    var W = h(D), N = h(W), $ = m(W, 2);
    {
      var ee = (he) => {
        var ve = Sv(), le = h(ve);
        q(() => B(le, n(j))), k(he, ve);
      };
      Q($, (he) => {
        n(j) && he(ee);
      });
    }
    q(
      (he) => {
        O = He(D, 1, "item kind svelte-19tg5h7", null, O, he), ue(D, "aria-selected", n(L) === n(v)), ue(D, "data-current", n(L) === n(v)), B(N, n(L).title);
      },
      [
        () => ({
          here: n(L) === n(v),
          starts: i(n(C))
        })
      ]
    ), G("click", D, () => w(n(L).name)), k(T, D);
  });
  var S = m(x, 2);
  {
    var P = (T) => {
      var L = zv(), C = h(L), H = h(C), j = h(H), D = m(H, 2);
      {
        var O = (he) => {
          var ve = Ev();
          G("click", ve, () => s()(n(v).name, [])), k(he, ve);
        }, W = /* @__PURE__ */ I(() => d(n(v).name).length);
        Q(D, (he) => {
          n(W) && he(O);
        });
      }
      var N = m(C, 2);
      {
        var $ = (he) => {
          var ve = Tv();
          q(() => ue(ve, "aria-label", `Search ${n(v).title ?? ""}`)), G("keydown", ve, _), Cc(ve, () => n(u), (le) => y(u, le)), k(he, ve);
        };
        Q(N, (he) => {
          n(v).options.length > o && he($);
        });
      }
      var ee = m(N, 2);
      vt(
        ee,
        21,
        () => n(g),
        (he) => he.value,
        (he, ve) => {
          const le = /* @__PURE__ */ I(() => xv(n(v), a(), n(ve).value));
          var oe = Rv();
          let me;
          var ye = h(oe), re = m(ye, 2), be = h(re), se = m(re, 2);
          {
            var Se = (Ee) => {
              var Te = Av(), Me = h(Te);
              q((je) => B(Me, je), [() => _t(n(ve).count)]), k(Ee, Te);
            };
            Q(se, (Ee) => {
              n(ve).count !== null && Ee(Se);
            });
          }
          q(() => {
            me = He(oe, 1, "item", null, me, { on: n(le) }), ue(oe, "role", n(v).one ? "radio" : "checkbox"), ue(oe, "aria-checked", n(le)), ue(oe, "title", n(ve).label), He(ye, 1, co(n(v).one ? "tickmark" : "box")), B(be, n(ve).label);
          }), G("click", oe, () => s()(n(v).name, kv(n(v), a(), n(ve).value))), k(he, oe);
        },
        (he) => {
          var ve = Pv(), le = h(ve);
          q((oe) => B(le, oe), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), k(he, ve);
        }
      ), q(() => {
        ue(L, "aria-label", n(v).title), B(j, n(v).title), ue(ee, "role", n(v).one ? "radiogroup" : null), ue(ee, "aria-label", n(v).one ? n(v).title : null);
      }), k(T, L);
    };
    Q(S, (T) => {
      n(v) && T(P);
    });
  }
  k(e, p), At();
}
Lt(["click", "keydown"]);
const Qc = "photolib.mix";
function Ov(e, t) {
  return e[t.name] ?? t.start;
}
function Lv(e, t, r) {
  const { [t.name]: a, ...s } = e;
  return r === t.start ? s : { ...s, [t.name]: r };
}
function $c(e) {
  return Object.keys(e).length > 0;
}
function Nv(e, t) {
  const r = new Set(t.flatMap((a) => a.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(e).filter(([a]) => r.has(a)));
}
function Iv(e) {
  const t = Object.keys(e).sort().map((r) => `${r}:${e[r]}`);
  return t.length ? t.join(",") : void 0;
}
function Dv(e, t = Math.random) {
  const r = e.filter((s) => s.style), a = {};
  for (const s of e)
    s.name === "insta" && (a.insta = 0), s.name === "quality" && (a.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && r.length; s--) {
    const [o] = r.splice(Math.floor(t() * r.length), 1);
    a[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return a;
}
function Fv() {
  try {
    const e = JSON.parse(localStorage.getItem(Qc) ?? "{}"), t = Object.entries(e ?? {}).filter(([, r]) => Number.isInteger(r));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function jv(e) {
  try {
    localStorage.setItem(Qc, JSON.stringify(e));
  } catch {
  }
  return e;
}
var Bv = /* @__PURE__ */ A('<button class="link">Reset</button>'), qv = /* @__PURE__ */ A('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), Hv = /* @__PURE__ */ A('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), Yv = /* @__PURE__ */ A('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function eu(e, t) {
  Tt(t, !0);
  let r = J(t, "groups", 19, () => []), a = J(t, "mix", 19, () => ({})), s = J(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ te(Ct({ ...a() }));
  const l = Lc((x) => s()(x), 220);
  cf(() => l.now(Cl(n(o))));
  const i = /* @__PURE__ */ I(() => r().flatMap((x) => x.sliders));
  function c(x, S) {
    y(o, Lv(n(o), x, S), !0), l(Cl(n(o)));
  }
  function u(x) {
    y(o, x, !0), l.now(x);
  }
  var d = Yv(), v = h(d), f = m(h(v), 2), g = m(f, 2);
  {
    var w = (x) => {
      var S = Bv();
      G("click", S, () => u({})), k(x, S);
    }, _ = /* @__PURE__ */ I(() => $c(n(o)));
    Q(g, (x) => {
      n(_) && x(w);
    });
  }
  var p = m(v, 2);
  vt(p, 21, r, (x) => x.title, (x, S) => {
    var P = Hv(), T = h(P), L = h(T), C = m(T, 2);
    vt(C, 17, () => n(S).sliders, (H) => H.name, (H, j) => {
      const D = /* @__PURE__ */ I(() => Ov(n(o), n(j)));
      var O = qv();
      let W;
      var N = h(O), $ = h(N), ee = m(N, 2);
      let he;
      var ve = h(ee);
      q(
        (le) => {
          ue(O, "title", n(j).about), W = He(O, 1, "svelte-1t49skv", null, W, { moved: n(j).name in n(o) }), B($, n(j).label), he = Nt(ee, "", he, { "--at": (n(D) + 100) / 200 }), Rr(ve, n(D)), ue(ve, "aria-label", n(j).label), ue(ve, "aria-valuetext", le);
        },
        [
          () => n(D) === 0 ? "Not counted" : `${Math.abs(n(D))}% ${n(D) < 0 ? "less" : "more"}`
        ]
      ), G("input", ve, (le) => c(n(j), le.currentTarget.valueAsNumber)), G("dblclick", ve, () => c(n(j), n(j).start)), k(H, O);
    }), q(() => B(L, n(S).title)), k(x, P);
  }), G("click", f, () => u(Dv(n(i)))), k(e, d), At();
}
Lt(["click", "input", "dblclick"]);
var Uv = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function es(e, t) {
  Tt(t, !0);
  let r = J(t, "left", 3, 0), a = /* @__PURE__ */ te(null);
  bn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Uv();
  let o;
  var l = h(s);
  _s(l, () => t.children), Sn(s, (i) => y(a, i), () => n(a)), an(s, (i) => sn?.(i)), q(() => {
    ue(s, "aria-label", t.label), o = Nt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), G("keydown", s, function(...i) {
    yl?.apply(this, i);
  }), cr(1, s, () => Vs, () => ({ duration: 180 })), cr(2, s, () => Vs, () => ({ duration: 110 })), k(e, s), At();
}
Lt(["keydown"]);
var Kv = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Wv = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), Gv = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Xv = /* @__PURE__ */ A("<!> <!>", 1), Vv = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Zv = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function tu(e, t) {
  Tt(t, !0);
  let r = J(t, "offered", 3, null), a = J(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = J(t, "none", 3, !1), o = J(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ I(() => r()?.levels ?? []), i = /* @__PURE__ */ I(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ te(null);
  function u(P) {
    const T = { ...t.stacking, ...P };
    a().photos > 0 ? y(c, T, !0) : o()(T);
  }
  function d(P) {
    P !== n(i) && u({ level: P === r().default ? null : P });
  }
  var v = Zv(), f = h(v), g = m(h(f), 2);
  let w;
  var _ = m(f, 2);
  {
    var p = (P) => {
      var T = Xv(), L = Ze(T);
      {
        var C = (D) => {
          var O = Wv(), W = m(h(O), 2);
          vt(W, 21, () => n(l), (ee) => ee.value, (ee, he) => {
            var ve = Kv();
            let le;
            var oe = h(ve);
            q(() => {
              le = He(ve, 1, "segment", null, le, { on: n(he).value === n(i) }), ue(ve, "aria-checked", n(he).value === n(i)), B(oe, n(he).label);
            }), G("click", ve, () => d(n(he).value)), k(ee, ve);
          });
          var N = m(W, 2), $ = h(N);
          q((ee) => B($, ee), [
            () => n(l).find((ee) => ee.value === n(i))?.hint ?? ""
          ]), k(D, O);
        };
        Q(L, (D) => {
          n(l).length && D(C);
        });
      }
      var H = m(L, 2);
      {
        var j = (D) => {
          var O = Gv();
          k(D, O);
        };
        Q(H, (D) => {
          s() && D(j);
        });
      }
      k(P, T);
    };
    Q(_, (P) => {
      t.stacking.on && P(p);
    });
  }
  var x = m(_, 2);
  {
    var S = (P) => {
      var T = Vv(), L = h(T), C = h(L), H = m(L, 2), j = h(H), D = m(j, 2);
      q(
        (O) => B(C, `This clears your selection of ${O ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => _t(a().photos)]
      ), G("click", j, () => y(c, null)), G("click", D, () => {
        const O = n(c);
        y(c, null), o()(O);
      }), k(P, T);
    };
    Q(x, (P) => {
      n(c) && P(S);
    });
  }
  q(() => {
    ue(f, "aria-checked", t.stacking.on), w = He(g, 1, "switch", null, w, { on: t.stacking.on });
  }), G("click", f, () => u({ on: !t.stacking.on })), k(e, v), At();
}
Lt(["click"]);
const rn = 4, ja = 220, Qs = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, ai = 384, Jv = 0.9;
function Qv(e, t, r, a) {
  return e.w && e.h && Math.max(e.w, e.h) <= ai ? !1 : Math.max(t, r) * a >= ai * Jv;
}
const $v = 3;
function nu(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (Qs[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function ho(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
const Ml = 28, tl = 34, eg = 24, $s = 28, ru = 14, si = 6, tg = 2, ng = 0.375, rg = 0.95, ag = 2e-3, sg = 0.01, og = 0.12, lg = 960, ig = 0.02, cg = 800, El = 8;
function zr(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + El && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const oi = 2 ** 20;
function ug(e, t, r, a, s, o) {
  const l = new Float64Array(e.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && t > 0 ? zr(e, t - 1, s) : void 0;
  for (let v = t; v < e.length; v++) {
    const f = Math.round(ho(e[v]) * oi) / oi, g = s ? zr(e, v, s) : u;
    l[v - t + 1] = l[v - t] + f, i[v - t + 1] = i[v - t] + f * nu(a, e[v]), c[v - t + 1] = c[v - t] + (g === u ? 0 : 1), u = g;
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
      const g = d(v + 1, f), w = o ? ($s + rn) * d(v, f) + ru * g : (Ml - rn) * g;
      return (r - rn * (f - v - 1) - w + i[f - t] - i[v - t]) / (l[f - t] - l[v - t]);
    }
  };
}
function dg(e, t, r, a, s, { fill: o, starts: l, started: i }) {
  const c = t - e, u = new Uint8Array(c);
  for (let _ = e, p; _ < t; _ = p) {
    for (p = _ + 1; p < t && !l(p); ) p++;
    (s || !l(_) || o(_, p) < r * rg) && u.fill(1, _ - e, p - e);
  }
  const d = (_) => _ === e || _ === t || l(_) || u[_ - e] === 1, v = new Float64Array(c + 1).fill(1 / 0), f = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  v[0] = 0;
  for (let _ = e + 1; _ <= t; _++) {
    if (!d(_)) continue;
    const p = _ === t ? a : l(_), x = u[_ - 1 - e];
    for (let S = _ - 1; S >= e && !(u[S - e] !== x || x && !s && i(S + 1, _)); S--) {
      if (!d(S)) continue;
      const P = o(S, _);
      let T = Math.log(P / r) ** 2;
      if (P < r && T >= v[_ - e]) break;
      let L = 0;
      if (P > r) {
        const H = ag + (p ? sg : og) * (1 - r / P);
        _ === t && !a ? T = 0 : !s && H < T && ([T, L] = [H, 1]);
      }
      s && !l(S) && i(S + 1, _) && (T += ig);
      const C = v[S - e] + T;
      C < v[_ - e] && (v[_ - e] = C, f[_ - e] = S, g[_ - e] = L);
    }
  }
  const w = [];
  for (let _ = t; _ > e; _ = w[0].from) {
    const p = f[_ - e];
    w.unshift({ from: p, to: _, height: o(p, _), short: g[_ - e] === 1 });
  }
  return w;
}
function fg(e, t, r, a, s, o, l, i, c) {
  const u = a || !l ? e.length : e.length - El, d = ug(e, t, r, o, l, i), v = c / (1 + ng * c / r), f = r <= lg;
  let g = t, w = t;
  for (; g < u; ) {
    for (; w < u && d.wide(g, w) * v < r * si; ) w++;
    const _ = d.wide(g, w) * v < r * si;
    if (_ && !a) break;
    const p = dg(g, w, v, _, f, d);
    _ || (p.length = Math.max(1, p.length - tg));
    for (const x of p) {
      const S = x.short || x.height > cg;
      s(x.from, x.to, Math.round(S ? v : x.height), S), g = x.to;
    }
  }
  return g;
}
function nl(e, t, r, a, s, o, l = null, i = !1, c = ja) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + rn : 0;
  return fg(t, r, a, s, (f, g, w, _ = !1) => {
    const p = [];
    for (let S = f; l && S < g; S++) {
      const P = zr(t, S, l), T = S > 0 ? zr(t, S - 1, l) : void 0;
      P !== T && p.push({ at: S, day: P, month: T === void 0 || P?.slice(0, 7) !== T?.slice(0, 7) });
    }
    const x = p.length && !i ? tl + (f > 0 ? eg : 0) : 0;
    e.push({ top: d + x, height: w, from: f, to: g, lead: x, loose: _, days: p, beside: i }), d += x + w + rn;
  }, o, l, i, c);
}
function Lr(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += $s + rn + (l > e.from ? ru : 0) : l > e.from && (o += Ml - rn));
    const i = nu(a, t[l]), c = Math.round(ho(t[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + rn;
  }
  return s;
}
function Eo(e, t, r, a) {
  if (!e.days.length) return [];
  const s = Lr(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const i = s[o.at - e.from].x - rn - $s;
    return { ...o, beside: !0, leads: l === 0, x: i, w: $s, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const i = s[o.at - e.from], c = e.days[l + 1], u = c ? s[c.at - e.from].x - Ml / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: e.top - tl, height: tl };
  });
}
function hg(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function rl(e, t) {
  return Qs[e] ? hg(t, Qs[e].steps.length) : [];
}
function au(e, t, r, a) {
  const { steps: s, lean: o } = Qs[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, v = (f) => ({ y: -f - a * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + $v * (u + 1) / t) };
  });
}
function To(e, t, r, a, s) {
  const o = kn(e, a.top, a.bottom);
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
function kn(e, t, r) {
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
const fs = Na[0], Al = Na[Na.length - 1], su = "photos.zoom";
function cs(e, t, r = Na) {
  const a = Aa(e);
  return (t > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function ou(e) {
  return 100 * Math.log(e / fs) / Math.log(Al / fs);
}
function lu(e) {
  return Math.round(fs * (Al / fs) ** (e / 100));
}
function vg() {
  const e = Number(localStorage.getItem(su));
  return e >= fs && e <= Al ? e : ja;
}
function gg(e) {
  return localStorage.setItem(su, String(e)), e;
}
var pg = /* @__PURE__ */ A('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), mg = /* @__PURE__ */ A('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function li(e, t) {
  Tt(t, !0);
  const r = (v, f = Et, g = Et, w = Et, _ = Et, p = Et, x = Et, S = Et, P = Et) => {
    const T = /* @__PURE__ */ I(() => cs(t.size, f()));
    var L = pg(), C = h(L), H = h(C);
    q(() => {
      ue(L, "title", w()), ue(L, "aria-label", g()), ue(L, "aria-disabled", n(T) === null), ue(H, "x", _()), ue(H, "y", p()), ue(H, "width", x()), ue(H, "height", S()), ue(H, "rx", P());
    }), G("click", L, () => n(T) !== null && t.onzoom(n(T))), k(v, L);
  }, a = /* @__PURE__ */ I(() => ou(t.size));
  function s(v) {
    const f = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key];
    if (!f) return;
    v.preventDefault();
    const g = cs(t.size, f, Tl);
    g !== null && t.onzoom(g);
  }
  var o = mg(), l = h(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = m(l, 2);
  let c;
  var u = m(h(i), 6), d = m(i, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), q(
    (v) => {
      c = Nt(i, "", c, { "--at": n(a) / 100 }), ue(u, "aria-valuetext", `${v ?? ""} pixels tall`), Rr(u, n(a));
    },
    [() => Aa(t.size)]
  ), G("keydown", u, s), G("input", u, (v) => t.onzoom(lu(v.currentTarget.valueAsNumber))), k(e, o), At();
}
Lt(["click", "keydown", "input"]);
var _g = /* @__PURE__ */ A('<span class="badge"> </span>'), bg = /* @__PURE__ */ A("Filters<!>", 1), wg = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), yg = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), xg = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), kg = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Sg = /* @__PURE__ */ A('<button class="link svelte-zne36e">Clear all</button>'), Mg = /* @__PURE__ */ A("<div><!> <!></div>"), Eg = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Tg = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Ag = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Rg = /* @__PURE__ */ A('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Pg = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), zg = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Cg = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), Og = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Lg = /* @__PURE__ */ A('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Ng = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), Ig = /* @__PURE__ */ A('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Dg = /* @__PURE__ */ A('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Fg = /* @__PURE__ */ A('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), jg = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Bg(e, t) {
  Tt(t, !0);
  const r = (Z, ge = Et, Pe) => {
    let qe = /* @__PURE__ */ vs(() => ll(Pe?.(), !1));
    var Be = wg();
    let ze;
    var Xe = h(Be);
    {
      var tt = (mt) => {
        var Rt = fn();
        q(() => B(Rt, n(Ee))), k(mt, Rt);
      }, lt = (mt) => {
        var Rt = fn("Style");
        k(mt, Rt);
      }, kt = (mt) => {
        var Rt = bg(), Ut = m(Ze(Rt));
        {
          var en = (Ft) => {
            var Vt = _g(), ae = h(Vt);
            q(() => B(ae, n(Te))), k(Ft, Vt);
          };
          Q(Ut, (Ft) => {
            n(Te) && Ft(en);
          });
        }
        k(mt, Rt);
      }, pt = (mt) => {
        var Rt = fn();
        q(() => B(Rt, i().on ? "Stacks" : "Stacks off")), k(mt, Rt);
      };
      Q(Xe, (mt) => {
        ge() === "sort" ? mt(tt) : ge() === "mix" ? mt(lt, 1) : ge() === "filters" ? mt(kt, 2) : mt(pt, -1);
      });
    }
    q(() => {
      ze = He(Be, 1, "menu svelte-zne36e", null, ze, { open: n(le) === ge(), on: n(qe) }), ue(Be, "aria-expanded", n(le) === ge());
    }), G("click", Be, (mt) => Je(ge(), mt)), k(Z, Be);
  };
  let a = J(t, "facets", 3, null), s = J(t, "filters", 19, () => ({})), o = J(t, "sort", 3, "newest"), l = J(t, "dates", 3, null), i = J(t, "stacking", 19, () => ({ on: !1, level: null })), c = J(t, "total", 3, null), u = J(t, "tiles", 3, null), d = J(t, "stacked", 3, null), v = J(t, "loading", 3, !1), f = J(t, "day", 3, null), g = J(t, "selecting", 3, !1), w = J(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = J(t, "onfilter", 3, () => {
  }), p = J(t, "onsort", 3, () => {
  }), x = J(t, "mixes", 3, null), S = J(t, "mix", 19, () => ({})), P = J(t, "onmix", 3, () => {
  }), T = J(t, "ondates", 3, () => {
  }), L = J(t, "onstack", 3, () => {
  }), C = J(t, "onzoom", 3, () => {
  }), H = J(t, "onclear", 3, () => {
  }), j = J(t, "onday", 3, () => {
  }), D = J(t, "onleaveday", 3, () => {
  }), O = J(t, "onselecting", 3, () => {
  }), W = J(t, "oncopy", 3, () => {
  }), N = J(t, "ondeselect", 3, () => {
  }), $ = J(t, "onstackthese", 3, null), ee = J(t, "fixing", 3, !1), he = J(t, "ontriage", 3, () => {
  }), ve = J(t, "onsignout", 3, null), le = /* @__PURE__ */ te(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), oe = /* @__PURE__ */ te(null), me = /* @__PURE__ */ te(0), ye = /* @__PURE__ */ te(null);
  const re = /* @__PURE__ */ I(() => u() ?? c()), be = /* @__PURE__ */ I(() => i().on ? d() ?? 0 : 0), se = /* @__PURE__ */ I(() => Vc(a(), s())), Se = /* @__PURE__ */ I(() => a()?.sorts ?? []), Ee = /* @__PURE__ */ I(() => n(Se).find((Z) => Z.value === o())?.label ?? o()), Te = /* @__PURE__ */ I(() => Object.values(s()).reduce((Z, ge) => Z + ge.length, 0)), Me = /* @__PURE__ */ I(() => Zc(n(se), s()));
  function je(Z) {
    _()(Z.dimension, s()[Z.dimension].filter((ge) => ge !== Z.value));
  }
  let Ie = /* @__PURE__ */ te(!1);
  const xe = /* @__PURE__ */ I(() => n(le) === "filters" ? n(Ie) : n(Me).length > 0), De = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, U = /* @__PURE__ */ I(() => Math.min(De[n(le)] ?? 0, n(me))), Ne = /* @__PURE__ */ I(() => Math.max(0, Math.min((n(ye)?.offsetLeft ?? 0) - 13, n(me) - n(U))));
  function Je(Z, ge) {
    y(ye, ge.currentTarget, !0), y(Ie, n(Me).length > 0), y(le, n(le) === Z ? "" : Z, !0);
  }
  function ot() {
    y(le, ""), n(ye)?.focus({ preventScroll: !0 });
  }
  function Ge(Z) {
    Z.key === "Escape" && n(le) && ot();
  }
  function Ye(Z) {
    n(le) && !Z.target.closest(".popover, [aria-haspopup]") && y(le, "");
  }
  function et(Z) {
    n(le) && !Z.target.closest(".popover, [aria-haspopup]") && y(le, "");
  }
  Ot(() => {
    f()?.day, y(le, "");
  }), bn(() => {
    const Z = new ResizeObserver(([ge]) => {
      const Pe = Math.round(ge.borderBoxSize?.[0]?.blockSize ?? ge.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Pe + "px");
    });
    return Z.observe(n(oe)), () => {
      Z.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var st = jg();
  Dt("keydown", dn, Ge), Dt("pointerdown", dn, Ye), Dt("focusin", dn, et);
  var at = Ze(st), dt = h(at), bt = h(dt);
  let Oe;
  var Ue = h(bt), Qe = h(Ue), ut = h(Qe), $e = m(Qe, 2), We = h($e), gt = m($e, 2);
  {
    var Mt = (Z) => {
      var ge = yg(), Pe = m(Ze(ge), 2), qe = h(Pe), Be = m(Pe, 2), ze = h(Be);
      q(
        (Xe) => {
          B(qe, Xe), B(ze, n(be) === 1 ? "stack" : "stacks");
        },
        [() => _t(n(be))]
      ), k(Z, ge);
    };
    Q(gt, (Z) => {
      n(be) && Z(Mt);
    });
  }
  an(bt, (Z) => sn?.(Z));
  var jt = m(dt, 2), Y = h(jt);
  let X;
  var pe = h(Y);
  {
    var Fe = (Z) => {
      var ge = xg(), Pe = Ze(ge), qe = h(Pe), Be = m(Pe, 2), ze = h(Be), Xe = m(ze, 2), tt = h(Xe), lt = m(Xe, 2), kt = m(Be, 2), pt = h(kt);
      r(pt, () => "stacks", () => !i().on);
      var mt = m(pt, 2);
      li(mt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return C();
        }
      });
      var Rt = m(mt, 2);
      el(Rt, {}), q(
        (Ut, en, Ft) => {
          ue(ze, "title", Ut), ze.disabled = !f().previous, B(tt, en), ue(lt, "title", Ft), lt.disabled = !f().next;
        },
        [
          () => f().previous ? Or(f().previous) : "No earlier photos",
          () => Or(f().day),
          () => f().next ? Or(f().next) : "No later photos"
        ]
      ), G("click", qe, () => D()()), G("click", ze, () => j()(f().previous)), G("click", lt, () => j()(f().next)), k(Z, ge);
    }, rt = (Z) => {
      var ge = Eg(), Pe = Ze(ge), qe = h(Pe);
      r(qe, () => "sort");
      var Be = m(qe, 2);
      {
        var ze = (ae) => {
          {
            let Le = /* @__PURE__ */ I(() => $c(S()));
            r(ae, () => "mix", () => n(Le));
          }
        };
        Q(Be, (ae) => {
          x() && ae(ze);
        });
      }
      var Xe = m(Be, 2);
      r(Xe, () => "filters", () => n(Te) > 0);
      var tt = m(Xe, 2);
      r(tt, () => "stacks", () => !i().on);
      var lt = m(tt, 2);
      let kt;
      var pt = m(lt, 2);
      {
        var mt = (ae) => {
          var Le = Mg();
          let Ke;
          var ht = h(Le);
          vt(ht, 17, () => n(Me), (Wt) => Wt.dimension + " " + Wt.value, (Wt, Gt) => {
            var Mn = kg(), Cn = h(Mn), jr = h(Cn);
            q(() => {
              ue(Mn, "title", `${n(Gt).title ?? ""}: ${n(Gt).label ?? ""}`), ue(Mn, "aria-label", `Remove ${n(Gt).title ?? ""}: ${n(Gt).label ?? ""}`), B(jr, n(Gt).label);
            }), G("click", Mn, () => je(n(Gt))), k(Wt, Mn);
          });
          var _e = m(ht, 2);
          {
            var qt = (Wt) => {
              var Gt = Sg();
              G("click", Gt, () => H()()), k(Wt, Gt);
            };
            Q(_e, (Wt) => {
              n(Me).length > 1 && Wt(qt);
            });
          }
          q(() => Ke = He(Le, 1, "chips svelte-zne36e", null, Ke, { waiting: !n(xe) })), k(ae, Le);
        };
        Q(pt, (ae) => {
          (n(Me).length || n(xe)) && ae(mt);
        });
      }
      var Rt = m(Pe, 2), Ut = h(Rt);
      li(Ut, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return C();
        }
      });
      var en = m(Ut, 2);
      el(en, {});
      var Ft = m(en, 2);
      let Vt;
      q(() => {
        kt = He(lt, 1, "menu svelte-zne36e", null, kt, { on: g() }), ue(lt, "aria-checked", g()), Vt = He(Ft, 1, "menu round svelte-zne36e", null, Vt, { open: n(le) === "more" }), ue(Ft, "aria-expanded", n(le) === "more");
      }), G("click", lt, () => O()(!g())), G("click", Ft, (ae) => Je("more", ae)), k(Z, ge);
    };
    Q(pe, (Z) => {
      f() ? Z(Fe) : Z(rt, -1);
    });
  }
  an(Y, (Z) => sn?.(Z));
  var ie = m(Y, 2);
  {
    var de = (Z) => {
      es(Z, {
        label: "Sort",
        get left() {
          return n(Ne);
        },
        get width() {
          return n(U);
        },
        children: (ge, Pe) => {
          var qe = Pg(), Be = Ze(qe);
          vt(Be, 23, () => n(Se), (tt) => tt.value, (tt, lt, kt) => {
            var pt = Tg();
            let mt;
            var Rt = h(pt), Ut = h(Rt);
            q(() => {
              mt = He(pt, 1, "item svelte-zne36e", null, mt, {
                pair: n(kt) > 0 && n(kt) % 2 === 0,
                on: n(lt).value === o()
              }), ue(pt, "aria-checked", n(lt).value === o()), ue(pt, "data-current", n(lt).value === o()), B(Ut, n(lt).label);
            }), G("click", pt, () => {
              p()(n(lt).value), ot();
            }), k(tt, pt);
          });
          var ze = m(Be, 2);
          {
            var Xe = (tt) => {
              var lt = Rg(), kt = m(h(lt), 2);
              vt(kt, 21, () => _l, (pt) => pt.value, (pt, mt) => {
                var Rt = Ag();
                let Ut;
                var en = h(Rt);
                q(() => {
                  Ut = He(Rt, 1, "segment", null, Ut, { on: n(mt).value === l() }), ue(Rt, "aria-checked", n(mt).value === l()), B(en, n(mt).label);
                }), G("click", Rt, () => T()(n(mt).value)), k(pt, Rt);
              }), k(tt, lt);
            };
            Q(ze, (tt) => {
              l() !== null && tt(Xe);
            });
          }
          k(ge, qe);
        },
        $$slots: { default: !0 }
      });
    }, R = (Z) => {
      es(Z, {
        label: "Style",
        get left() {
          return n(Ne);
        },
        get width() {
          return n(U);
        },
        children: (ge, Pe) => {
          eu(ge, {
            get groups() {
              return x();
            },
            get mix() {
              return S();
            },
            get onmix() {
              return P();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, V = (Z) => {
      es(Z, {
        label: "Filters",
        get left() {
          return n(Ne);
        },
        get width() {
          return n(U);
        },
        children: (ge, Pe) => {
          Jc(ge, {
            get dimensions() {
              return n(se);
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
    }, fe = (Z) => {
      es(Z, {
        label: "Stacks",
        get left() {
          return n(Ne);
        },
        get width() {
          return n(U);
        },
        children: (ge, Pe) => {
          {
            let qe = /* @__PURE__ */ I(() => a()?.stacking), Be = /* @__PURE__ */ I(() => !v() && c() !== null && c() === u());
            tu(ge, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(qe);
              },
              get selected() {
                return w();
              },
              get none() {
                return n(Be);
              },
              get onstack() {
                return L();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, Ae = (Z) => {
      es(Z, {
        label: "More",
        get left() {
          return n(Ne);
        },
        get width() {
          return n(U);
        },
        children: (ge, Pe) => {
          var qe = Og(), Be = h(qe);
          {
            var ze = (tt) => {
              var lt = zg();
              G("click", lt, () => ve()()), k(tt, lt);
            }, Xe = (tt) => {
              var lt = Cg(), kt = Ze(lt), pt = m(kt, 2);
              G("click", kt, () => location.assign("/add")), G("click", pt, () => he()()), k(tt, lt);
            };
            Q(Be, (tt) => {
              ve() ? tt(ze) : tt(Xe, -1);
            });
          }
          k(ge, qe);
        },
        $$slots: { default: !0 }
      });
    };
    Q(ie, (Z) => {
      n(le) === "sort" ? Z(de) : n(le) === "mix" && x() ? Z(R, 1) : n(le) === "filters" ? Z(V, 2) : n(le) === "stacks" ? Z(fe, 3) : n(le) === "more" && Z(Ae, 4);
    });
  }
  Sn(at, (Z) => y(oe, Z), () => n(oe));
  var ke = m(at, 2);
  {
    var Re = (Z) => {
      var ge = Fg(), Pe = h(ge);
      {
        var qe = (ze) => {
          var Xe = Ig(), tt = Ze(Xe), lt = h(tt), kt = h(lt), pt = m(lt, 2), mt = h(pt), Rt = m(pt, 2);
          {
            var Ut = (Le) => {
              var Ke = Lg(), ht = m(Ze(Ke), 2), _e = h(ht), qt = m(ht, 2), Wt = h(qt);
              q(
                (Gt) => {
                  B(_e, Gt), B(Wt, w().stacks === 1 ? "stack" : "stacks");
                },
                [() => _t(w().stacks)]
              ), k(Le, Ke);
            };
            Q(Rt, (Le) => {
              w().stacks && Le(Ut);
            });
          }
          var en = m(tt, 2);
          {
            var Ft = (Le) => {
              var Ke = Ng();
              q(() => Ke.disabled = ee()), G("click", Ke, () => $()()), k(Le, Ke);
            };
            Q(en, (Le) => {
              $() && Le(Ft);
            });
          }
          var Vt = m(en, 2), ae = m(Vt, 2);
          q(
            (Le) => {
              B(kt, Le), B(mt, w().photos === 1 ? "photo" : "photos");
            },
            [() => _t(w().photos)]
          ), G("click", Vt, () => W()()), G("click", ae, () => N()()), k(ze, Xe);
        }, Be = (ze) => {
          var Xe = Dg(), tt = m(Ze(Xe), 2);
          G("click", tt, () => O()(!1)), k(ze, Xe);
        };
        Q(Pe, (ze) => {
          w().photos ? ze(qe) : ze(Be, -1);
        });
      }
      an(ge, (ze) => sn?.(ze)), cr(1, ge, () => Zs, () => ({ duration: 180 })), cr(2, ge, () => Zs, () => ({ duration: 120 })), k(Z, ge);
    };
    Q(ke, (Z) => {
      g() && !f() && Z(Re);
    });
  }
  q(
    (Z) => {
      Oe = He(bt, 1, "glass lifts tally svelte-zne36e", null, Oe, { paired: i().on, loading: v() }), ue(bt, "aria-busy", v()), B(ut, Z), B(We, n(re) === 1 ? "photo" : "photos"), X = He(Y, 1, "glass lifts bar svelte-zne36e", null, X, { chipped: n(xe) });
    },
    [() => n(re) === null ? "…" : _t(n(re))]
  ), Vr(jt, "clientWidth", (Z) => y(me, Z)), k(e, st), At();
}
Lt(["click"]);
function qg(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Hg(e, { delay: t = 0, duration: r = 400, easing: a = qg, axis: s = "y" } = {}) {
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
var Yg = /* @__PURE__ */ Dn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function eo(e, t) {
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
    zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.3 15.3 20 20M10.5 7.9v5.2M7.9 10.5h5.2",
    smaller: "M9.1 8.9h5.8a1.6 1.6 0 0 1 1.6 1.6v3a1.6 1.6 0 0 1-1.6 1.6H9.1a1.6 1.6 0 0 1-1.6-1.6v-3a1.6 1.6 0 0 1 1.6-1.6z",
    larger: "M5.6 5.9h12.8a2.6 2.6 0 0 1 2.6 2.6v7a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 15.5v-7a2.6 2.6 0 0 1 2.6-2.6z"
  };
  var a = Yg(), s = h(a);
  q(() => ue(s, "d", r[t.name])), k(e, a);
}
var Ug = /* @__PURE__ */ A('<div role="dialog" tabindex="-1"><!></div>');
function ts(e, t) {
  Tt(t, !0);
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
  var o = Ug();
  let l;
  var i = h(o);
  _s(i, () => t.children), Sn(o, (c) => y(a, c), () => n(a)), an(o, (c) => sn?.(c)), q(() => {
    l = He(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), ue(o, "aria-label", t.label);
  }), G("keydown", o, function(...c) {
    yl?.apply(this, c);
  }), cr(1, o, () => s, () => ({ duration: 240 })), cr(2, o, () => s, () => ({ duration: 120 })), k(e, o), At();
}
Lt(["keydown"]);
var Kg = /* @__PURE__ */ A('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function Wg(e, t) {
  Tt(t, !0);
  let r = /* @__PURE__ */ te(!1);
  const a = /* @__PURE__ */ I(() => ou(t.size) / 100);
  function s(_) {
    const p = cs(t.size, _);
    p !== null && t.onzoom(p);
  }
  function o(_) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[_.key];
    p && (_.preventDefault(), _.stopPropagation(), s(p));
  }
  var l = Kg();
  let i, c;
  var u = h(l), d = h(u);
  eo(d, { name: "smaller" });
  var v = m(u, 2), f = m(h(v), 4), g = m(v, 2), w = h(g);
  eo(w, { name: "larger" }), q(
    (_, p) => {
      i = He(l, 1, "zoom svelte-ta6yz", null, i, { held: n(r) }), c = Nt(l, "", c, { "--at": n(a) }), u.disabled = _, ue(f, "aria-valuetext", `${t.size ?? ""} pixels tall`), Rr(f, n(a) * 100), g.disabled = p;
    },
    [
      () => cs(t.size, -1) === null,
      () => cs(t.size, 1) === null
    ]
  ), G("click", u, () => s(-1)), G("input", f, (_) => t.onzoom(lu(_.currentTarget.valueAsNumber))), G("keydown", f, o), G("pointerdown", f, () => y(r, !0)), G("pointerup", f, () => y(r, !1)), Dt("pointercancel", f, () => y(r, !1)), G("change", f, () => y(r, !1)), G("click", g, () => s(1)), k(e, l), At();
}
Lt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const wa = (e, t = Et, r = Et, a = Et, s) => {
  let o = /* @__PURE__ */ vs(() => ll(s?.(), !1));
  var l = Vg(), i = h(l);
  eo(i, {
    get name() {
      return t();
    }
  }), q(() => {
    ue(l, "aria-label", r()), l.disabled = n(o);
  }), G("click", l, function(...c) {
    a()?.apply(this, c);
  }), k(e, l);
}, ii = (e, t = Et, r = Et, a = Et, s = Et) => {
  var o = Qg();
  vt(o, 21, r, (l) => l.value, (l, i) => {
    var c = Jg();
    let u;
    var d = h(c);
    q(() => {
      u = He(c, 1, "segment svelte-cmxzsd", null, u, { on: n(i).value === a() }), ue(c, "aria-checked", n(i).value === a()), B(d, n(i).label);
    }), G("click", c, () => s()(n(i).value)), k(l, c);
  }), q(() => ue(o, "aria-label", t())), k(e, o);
};
var Gg = /* @__PURE__ */ A('<span class="badge svelte-cmxzsd"> </span>'), Xg = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <!></button>'), Vg = /* @__PURE__ */ A('<button class="tool svelte-cmxzsd"><!></button>'), Zg = /* @__PURE__ */ A("<!> <!> <!>", 1), Jg = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Qg = /* @__PURE__ */ A('<div class="segments" role="radiogroup" data-row=""></div>'), $g = /* @__PURE__ */ A('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), ep = /* @__PURE__ */ A('<div class="chips svelte-cmxzsd"></div>'), tp = /* @__PURE__ */ A('<small class="svelte-cmxzsd"> </small>'), np = /* @__PURE__ */ A('<strong class="svelte-cmxzsd"> </strong> <!>', 1), rp = /* @__PURE__ */ A('<strong class="svelte-cmxzsd">Tap photos</strong>'), ap = /* @__PURE__ */ A('<button class="word go svelte-cmxzsd">Stack</button>'), sp = /* @__PURE__ */ A('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), op = /* @__PURE__ */ A('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), lp = /* @__PURE__ */ A("<!> <!> <!> <!>", 1), ip = /* @__PURE__ */ A("<!> <!> <!> <!> <!>", 1), cp = /* @__PURE__ */ A('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), up = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), dp = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), fp = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><!></section>'), hp = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), vp = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), gp = /* @__PURE__ */ A('<div class="styles svelte-cmxzsd"><!></div>'), pp = /* @__PURE__ */ A('<div class="stacks svelte-cmxzsd"><!></div>'), mp = /* @__PURE__ */ A('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function _p(e, t) {
  Tt(t, !0);
  const r = (ie, de = Et, R = Et, V = Et, fe) => {
    let Ae = /* @__PURE__ */ vs(() => ll(fe?.(), 0));
    var ke = Xg();
    let Re;
    var Z = h(ke);
    eo(Z, {
      get name() {
        return R();
      }
    });
    var ge = m(Z, 2);
    {
      var Pe = (qe) => {
        var Be = Gg(), ze = h(Be);
        q(() => B(ze, n(Ae))), k(qe, Be);
      };
      Q(ge, (qe) => {
        n(Ae) && qe(Pe);
      });
    }
    q(() => {
      Re = He(ke, 1, "tool svelte-cmxzsd", null, Re, { on: n(he) === de() }), ue(ke, "aria-label", V()), ue(ke, "aria-expanded", n(he) === de());
    }), G("click", ke, (qe) => U(de(), qe)), k(ie, ke);
  }, a = (ie) => {
    var de = Zg(), R = Ze(de);
    r(R, () => "stacks", () => "stacks", () => "Stacks");
    var V = m(R, 2);
    r(V, () => "zoom", () => "zoom", () => "Zoom");
    var fe = m(V, 2);
    wa(fe, () => n(me) === "dark" ? "sun" : "moon", () => n(me) === "dark" ? "White background" : "Black background", () => () => y(me, kl(n(me) === "dark" ? "light" : "dark"), !0)), k(ie, de);
  };
  let s = J(t, "facets", 3, null), o = J(t, "filters", 19, () => ({})), l = J(t, "sort", 3, "newest"), i = J(t, "dates", 3, null), c = J(t, "stacking", 19, () => ({ on: !1, level: null })), u = J(t, "total", 3, null), d = J(t, "tiles", 3, null), v = J(t, "stacked", 3, null), f = J(t, "loading", 3, !1), g = J(t, "day", 3, null), w = J(t, "selecting", 3, !1), _ = J(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = J(t, "onfilter", 3, () => {
  }), x = J(t, "onsort", 3, () => {
  }), S = J(t, "mixes", 3, null), P = J(t, "mix", 19, () => ({})), T = J(t, "onmix", 3, () => {
  }), L = J(t, "ondates", 3, () => {
  }), C = J(t, "onstack", 3, () => {
  }), H = J(t, "onzoom", 3, () => {
  }), j = J(t, "onclear", 3, () => {
  }), D = J(t, "onday", 3, () => {
  }), O = J(t, "onleaveday", 3, () => {
  }), W = J(t, "onselecting", 3, () => {
  }), N = J(t, "oncopy", 3, () => {
  }), $ = J(t, "onstackthese", 3, null), ee = J(t, "fixing", 3, !1), he = /* @__PURE__ */ te(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), ve = /* @__PURE__ */ te(0), le = null, oe = /* @__PURE__ */ te(null), me = /* @__PURE__ */ te(Ct(xl()));
  const ye = /* @__PURE__ */ I(() => d() ?? u()), re = /* @__PURE__ */ I(() => c().on ? v() ?? 0 : 0), be = /* @__PURE__ */ I(() => Vc(s(), o())), se = /* @__PURE__ */ I(() => Zc(n(be), o())), Se = /* @__PURE__ */ I(() => w() && !g()), Ee = (ie, de) => `${_t(ie)} ${ie === 1 ? de : de + "s"}`, Te = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Me = /* @__PURE__ */ I(() => s()?.sorts ?? []), je = /* @__PURE__ */ I(() => n(Me).flatMap((ie, de) => de % 2 ? [] : [
    {
      name: Te[ie.value] ?? ie.label,
      ways: n(Me).slice(de, de + 2)
    }
  ])), Ie = /* @__PURE__ */ I(() => n(je).find(({ ways: ie }) => ie.some((de) => de.value === l()))), xe = /* @__PURE__ */ I(() => n(Me).find((ie) => ie.value === l())?.label ?? "");
  function De(ie) {
    p()(ie.dimension, o()[ie.dimension].filter((de) => de !== ie.value));
  }
  function U(ie, de) {
    le = de.currentTarget;
    const { left: R, width: V } = le.getBoundingClientRect();
    y(ve, R + V / 2), y(he, n(he) === ie ? "" : ie, !0);
  }
  function Ne(ie) {
    ie.key !== "Escape" || !n(he) || (y(he, ""), le?.focus({ preventScroll: !0 }));
  }
  function Je(ie) {
    !n(he) || ie.target.closest(".popover, .pill") || (ie.preventDefault(), ie.stopPropagation(), y(he, ""));
  }
  Ot(() => {
    g()?.day, n(Se), y(he, "");
  }), Ot(() => document.documentElement.style.setProperty("--rail", n(he) ? "hidden" : "visible"));
  const ot = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  bn(() => {
    const ie = document.documentElement.style, de = new ResizeObserver(() => ie.setProperty("--header-h", `calc(${n(oe).offsetHeight}px - var(--header-top))`));
    de.observe(n(oe));
    for (const [R, V] of Object.entries(ot)) ie.setProperty(R, V);
    return () => {
      de.disconnect();
      for (const R in ot) ie.removeProperty(R);
    };
  });
  var Ge = mp();
  Dt("keydown", dn, Ne), Dt("click", dn, Je, !0);
  var Ye = Ze(Ge), et = h(Ye);
  let st;
  var at = h(et), dt = m(et, 2), bt = h(dt), Oe = m(dt, 2);
  {
    var Ue = (ie) => {
      var de = ep();
      vt(de, 21, () => n(se), (R) => R.dimension + " " + R.value, (R, V) => {
        var fe = $g(), Ae = h(fe), ke = h(Ae);
        q(() => {
          ue(fe, "aria-label", `Remove ${n(V).title ?? ""}: ${n(V).label ?? ""}`), B(ke, n(V).label);
        }), G("click", fe, () => De(n(V))), k(R, fe);
      }), k(ie, de);
    };
    Q(Oe, (ie) => {
      n(se).length && !g() && ie(Ue);
    });
  }
  Sn(Ye, (ie) => y(oe, ie), () => n(oe));
  var Qe = m(Ye, 2);
  let ut;
  var $e = h(Qe);
  {
    var We = (ie) => {
      var de = op(), R = Ze(de);
      wa(R, () => "close", () => "Stop selecting", () => () => W()(!1));
      var V = m(R, 2), fe = h(V);
      {
        var Ae = (ge) => {
          var Pe = np(), qe = Ze(Pe), Be = h(qe), ze = m(qe, 2);
          {
            var Xe = (tt) => {
              var lt = tp(), kt = h(lt);
              q((pt) => B(kt, pt), [() => Ee(_().stacks, "stack")]), k(tt, lt);
            };
            Q(ze, (tt) => {
              _().stacks && tt(Xe);
            });
          }
          q((tt) => B(Be, tt), [() => Ee(_().photos, "photo")]), k(ge, Pe);
        }, ke = (ge) => {
          var Pe = rp();
          k(ge, Pe);
        };
        Q(fe, (ge) => {
          _().photos ? ge(Ae) : ge(ke, -1);
        });
      }
      var Re = m(V, 2);
      {
        var Z = (ge) => {
          var Pe = sp(), qe = Ze(Pe), Be = m(qe, 2);
          {
            var ze = (Xe) => {
              var tt = ap();
              q(() => tt.disabled = ee()), G("click", tt, () => $()()), k(Xe, tt);
            };
            Q(Be, (Xe) => {
              $() && Xe(ze);
            });
          }
          G("click", qe, () => N()()), k(ge, Pe);
        };
        Q(Re, (ge) => {
          _().photos && ge(Z);
        });
      }
      k(ie, de);
    }, gt = (ie) => {
      var de = lp(), R = Ze(de);
      wa(R, () => "close", () => "Back to all photos", () => () => O()());
      var V = m(R, 2);
      wa(V, () => "back", () => "Previous day", () => () => D()(g().previous), () => !g().previous);
      var fe = m(V, 2);
      wa(fe, () => "next", () => "Next day", () => () => D()(g().next), () => !g().next);
      var Ae = m(fe, 2);
      a(Ae), k(ie, de);
    }, Mt = (ie) => {
      var de = ip(), R = Ze(de);
      r(R, () => "filters", () => "filter", () => "Filters", () => n(se).length);
      var V = m(R, 2);
      r(V, () => "sort", () => "sort", () => "Sort");
      var fe = m(V, 2);
      {
        var Ae = (Z) => {
          r(Z, () => "mix", () => "mix", () => "Style");
        };
        Q(fe, (Z) => {
          S() && Z(Ae);
        });
      }
      var ke = m(fe, 2);
      a(ke);
      var Re = m(ke, 2);
      wa(Re, () => "select", () => "Select", () => () => W()(!0)), k(ie, de);
    };
    Q($e, (ie) => {
      n(Se) ? ie(We) : g() ? ie(gt, 1) : ie(Mt, -1);
    });
  }
  an(Qe, (ie) => sn?.(ie));
  var jt = m(Qe, 2);
  {
    var Y = (ie) => {
      ts(ie, {
        label: "Filters",
        get from() {
          return n(ve);
        },
        children: (de, R) => {
          var V = up(), fe = Ze(V), Ae = m(h(fe), 2);
          {
            var ke = (ge) => {
              var Pe = cp(), qe = Ze(Pe), Be = h(qe), ze = m(qe, 2);
              q((Xe) => B(Be, Xe), [
                () => n(ye) === null ? "" : Ee(n(ye), "photo")
              ]), G("click", ze, () => j()()), k(ge, Pe);
            };
            Q(Ae, (ge) => {
              n(se).length && ge(ke);
            });
          }
          var Re = m(fe, 2), Z = h(Re);
          Jc(Z, {
            get dimensions() {
              return n(be);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), k(de, V);
        },
        $$slots: { default: !0 }
      });
    }, X = (ie) => {
      ts(ie, {
        label: "Sort",
        get from() {
          return n(ve);
        },
        children: (de, R) => {
          var V = vp(), fe = m(Ze(V), 2), Ae = h(fe);
          vt(Ae, 21, () => n(je), (Pe) => Pe.name, (Pe, qe) => {
            var Be = dp();
            let ze;
            var Xe = h(Be), tt = h(Xe);
            q(() => {
              ze = He(Be, 1, "item svelte-cmxzsd", null, ze, { on: n(qe) === n(Ie) }), ue(Be, "aria-checked", n(qe) === n(Ie)), B(tt, n(qe).name);
            }), G("click", Be, () => n(qe) !== n(Ie) && x()(n(qe).ways[0].value)), k(Pe, Be);
          });
          var ke = m(Ae, 2);
          {
            var Re = (Pe) => {
              var qe = fp(), Be = h(qe);
              ii(Be, () => "Order", () => n(Ie).ways, l, x), k(Pe, qe);
            };
            Q(ke, (Pe) => {
              n(Ie) && Pe(Re);
            });
          }
          var Z = m(ke, 2);
          {
            var ge = (Pe) => {
              var qe = hp(), Be = m(h(qe), 2);
              ii(Be, () => "Dates", () => _l, i, L), cr(3, qe, () => Hg, () => ({ duration: 200 })), k(Pe, qe);
            };
            Q(Z, (Pe) => {
              i() !== null && Pe(ge);
            });
          }
          k(de, V);
        },
        $$slots: { default: !0 }
      });
    }, pe = (ie) => {
      ts(ie, {
        label: "Style",
        get from() {
          return n(ve);
        },
        children: (de, R) => {
          var V = gp(), fe = h(V);
          eu(fe, {
            get groups() {
              return S();
            },
            get mix() {
              return P();
            },
            get onmix() {
              return T();
            }
          }), k(de, V);
        },
        $$slots: { default: !0 }
      });
    }, Fe = (ie) => {
      ts(ie, {
        label: "Stacks",
        get from() {
          return n(ve);
        },
        children: (de, R) => {
          var V = pp(), fe = h(V);
          {
            let Ae = /* @__PURE__ */ I(() => s()?.stacking), ke = /* @__PURE__ */ I(() => !f() && u() !== null && u() === d());
            tu(fe, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(Ae);
              },
              get selected() {
                return _();
              },
              get none() {
                return n(ke);
              },
              get onstack() {
                return C();
              }
            });
          }
          k(de, V);
        },
        $$slots: { default: !0 }
      });
    }, rt = (ie) => {
      ts(ie, {
        label: "Zoom",
        get from() {
          return n(ve);
        },
        slim: !0,
        children: (de, R) => {
          Wg(de, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return H();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    Q(jt, (ie) => {
      n(he) === "filters" ? ie(Y) : n(he) === "sort" ? ie(X, 1) : n(he) === "mix" && S() ? ie(pe, 2) : n(he) === "stacks" ? ie(Fe, 3) : n(he) === "zoom" && ie(rt, 4);
    });
  }
  q(
    (ie, de) => {
      ue(et, "aria-busy", f()), st = He(et, 1, "svelte-cmxzsd", null, st, { loading: f() }), B(at, ie), B(bt, de), ut = He(Qe, 1, "glass pill svelte-cmxzsd", null, ut, { picking: n(Se) });
    },
    [
      () => g() ? Or(g().day, "short") : n(ye) === null ? "Photos" : Ee(n(ye), "photo"),
      () => [
        g() ? n(ye) !== null && Ee(n(ye), "photo") : n(xe),
        n(re) > 0 && Ee(n(re), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), k(e, Ge), At();
}
Lt(["click"]);
const bp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], ci = "That photo is no longer in the library.", ui = "The file for that photo is not where it should be.", wp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": ci,
  "/api/reveal 404": ci,
  "/api/reveal 403": ui,
  "/api/reveal 409": ui
};
function yp(e, t = !1) {
  const r = String(e), [, a, s] = r.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (a) {
    const o = bp.find(([i]) => a.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: wp[`${a} ${s}`] ?? o, again: !1 };
    const l = t && r.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(r) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function xp(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function kp(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (C) => Math.sqrt(C) * 120, easing: l = xp } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var v = Sp(e), f = e.clientWidth / r.width / v, g = e.clientHeight / r.height / v, w = t.left + t.width * u, _ = t.top + t.height * d, p = r.left + r.width * u, x = r.top + r.height * d, S = (w - p) * f, P = (_ - x) * g, T = t.width / r.width, L = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + P * P)) : o,
    easing: l,
    css: (C, H) => {
      var j = H * S, D = H * P, O = C + H * T, W = C + H * L;
      return `transform: ${c} translate(${j}px, ${D}px) scale(${O}, ${W});`;
    }
  };
}
function Sp(e) {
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
function Mp(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Ep(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Tp(e) {
  return { action: "remove", photos: [e.s] };
}
function Ap(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Rp(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Pp = 25;
function di(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = ho(o) * r;
    s + rn + l > t && (a.push([]), s = -rn), a.at(-1).push(l), s += rn + l;
  }
  return a;
}
function fi(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(ho)));
  const o = (d) => {
    const v = di(e, t, d).length;
    return v * d + rn * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Pp && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = di(e, t, a), i = (d) => d.reduce((v, f) => v + f, 0) + rn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (r - l.length * a - rn * (l.length - 1)) / 2;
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
function hi(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function zp(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const Bs = [768, 1536], Cp = 0.9, xn = globalThis.document?.documentElement.dataset.hosted !== void 0, al = (e, t = xn) => t ? `/p/384/${e}` : `/t/${e}.webp`, Op = (e, t = xn) => t ? `/p/160/${e}` : `/t/${e}.webp`, sa = (e) => Bs.find((t) => e * Cp <= t) ?? Bs[Bs.length - 1], to = (e, t = 1 / 0, r = xn) => r ? `/p/${sa(t)}/${e}` : `/${sa(t) === Bs[0] ? "m" : "d"}/${e}.webp`, Ao = (e) => {
  var t = Lp();
  k(e, t);
};
var Lp = /* @__PURE__ */ Dn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Np = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Ip = /* @__PURE__ */ A('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Dp = /* @__PURE__ */ A('<div class="picture svelte-5g1i2z"><!></div>'), Fp = /* @__PURE__ */ A('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), jp = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Bp = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), qp = /* @__PURE__ */ A("<div><!> <!></div>"), Hp = /* @__PURE__ */ A('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Yp = /* @__PURE__ */ A('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Up = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Kp = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Wp = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), Gp = /* @__PURE__ */ A('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Xp(e, t) {
  Tt(t, !0);
  const r = (ae, Le = Et, Ke = Et) => {
    var ht = Np(), _e = Ze(ht), qt = m(_e, 2);
    let Wt;
    q(
      (Gt, Mn, Cn) => {
        ue(_e, "src", Gt), ue(qt, "src", Mn), ue(qt, "decoding", n(oe) >= 0 ? "sync" : "async"), Wt = He(qt, 1, "svelte-5g1i2z", null, Wt, Cn);
      },
      [
        () => al(Le().s),
        () => to(Le().s, Math.max(Ke().w, Ke().h) * devicePixelRatio),
        () => ({ loaded: n($).has(Le().id) })
      ]
    ), Dt("load", qt, () => y($, new Set(n($)).add(Le().id), !0)), k(ae, ht);
  };
  let a = J(t, "frames", 19, () => []), s = J(t, "cover", 3, null), o = J(t, "origin", 3, null), l = J(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = J(t, "caption", 3, async () => null), c = J(t, "onsameday", 3, null), u = J(t, "name", 3, null), d = J(t, "onfix", 3, () => {
  }), v = J(t, "fixing", 3, !1), f = J(t, "still", 3, !1), g = J(t, "back", 3, !1), w = J(t, "forward", 3, !1), _ = J(t, "onstep", 3, () => {
  }), p = J(t, "onreveal", 3, null), x = J(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ te(Ct(document.documentElement.clientWidth)), P = /* @__PURE__ */ te(Ct(document.documentElement.clientHeight));
  const T = 84, L = 44, C = /* @__PURE__ */ I(() => n(S) < 640), H = /* @__PURE__ */ I(() => n(C) ? 64 : 28), j = /* @__PURE__ */ I(() => n(C) ? 12 : 72), D = /* @__PURE__ */ I(() => a().length > 1), O = /* @__PURE__ */ I(() => n(D) ? `${a().length} photos in this stack` : "One photo"), W = /* @__PURE__ */ I(() => a().findIndex((ae) => ae.id === s()));
  let N = /* @__PURE__ */ te(null), $ = /* @__PURE__ */ te(Ct(/* @__PURE__ */ new Set()));
  const ee = /* @__PURE__ */ I(() => Math.max(0, n(S) - n(j) * 2)), he = /* @__PURE__ */ I(() => Math.max(0, n(P) - n(H) - T)), ve = /* @__PURE__ */ I(() => fi(a(), n(ee), n(he)));
  let le = /* @__PURE__ */ te(null);
  const oe = /* @__PURE__ */ I(() => zp(a(), n(le))), me = /* @__PURE__ */ I(() => n(ve).map((ae, Le) => Le === n(oe) ? fi([a()[Le]], n(ee), n(he))[0] : ae)), ye = /* @__PURE__ */ I(() => n(oe) >= 0 ? `${n(oe) + 1} of ${a().length}` : `${a().length} photos`), re = /* @__PURE__ */ I(() => a()[n(oe) >= 0 ? n(oe) : Math.max(0, n(W))]);
  function be(ae, Le, Ke) {
    const ht = ae.id === s() || Ke === n(oe) ? o() : l().get(ae.id);
    return ht ? hi(
      {
        x: ht.left - n(j),
        y: ht.top - n(Se) - n(H),
        w: ht.width,
        h: ht.height
      },
      Le
    ) : null;
  }
  let se = window.scrollY, Se = /* @__PURE__ */ te(0);
  Ot(() => {
    o(), se = window.scrollY;
  });
  let Ee = /* @__PURE__ */ te(null);
  const Te = /* @__PURE__ */ I(() => n(re)?.id);
  Ot(() => {
    const ae = n(Te);
    let Le = !0;
    const Ke = setTimeout(
      async () => {
        const ht = await i()(ae);
        Le && y(Ee, ht, !0);
      },
      90
    );
    return () => {
      Le = !1, clearTimeout(Ke);
    };
  });
  const Me = 220, je = 110, Ie = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let xe = /* @__PURE__ */ te(null), De = null, U = 0;
  const Ne = (ae) => n(N)?.querySelectorAll(".frame")[ae];
  function Je() {
    De?.cancel(), De = null, y(xe, null);
  }
  async function ot(ae, Le) {
    const Ke = n(N).querySelector(".frames").getBoundingClientRect(), ht = Ne(ae).getBoundingClientRect();
    if (Je(), y(le, Le, !0), Ie() || (y(xe, a()[ae].id, !0), await Xr(), !n(
      N
      // closed meanwhile
    ))) return;
    const _e = {
      x: ht.left - Ke.left,
      y: ht.top - Ke.top,
      w: ht.width,
      h: ht.height
    }, qt = Ne(ae)?.animate({ transform: [hi(_e, n(me)[ae]) ?? "none", "none"] }, {
      duration: Me,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!qt) return Je();
    De = qt, qt.onfinish = () => De === qt && Je();
  }
  let Ge = !1;
  function Ye(ae, Le) {
    n(Qe) || (Ge = Le, ot(ae, { id: a()[ae].id, at: ae }), n(N).focus({ preventScroll: !0 }));
  }
  async function et() {
    const ae = n(oe);
    await ot(ae, null), Ge && n(N) && Ne(ae)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function st(ae) {
    const Le = n(oe) + ae;
    Le < 0 || Le >= a().length || (Je(), y(le, { id: a()[Le].id, at: Le }, !0));
  }
  Ot(() => {
    n(oe), a().length < 2 && y(le, null), Xr().then(() => {
      document.activeElement === document.body && n(N)?.focus({ preventScroll: !0 });
    });
  });
  const at = 1600;
  let dt = /* @__PURE__ */ te(!1), bt = 0;
  function Oe() {
    y(dt, !1), clearTimeout(bt), bt = setTimeout(() => y(dt, !0), at);
  }
  const Ue = 220;
  let Qe = /* @__PURE__ */ te(!1), ut = 0;
  function $e() {
    n(Qe) || (Je(), y(Se, window.scrollY - se), y(Qe, !0), ut = setTimeout(x(), Ue));
  }
  function We(ae, Le = !1) {
    if (n(Qe)) return;
    if (n(oe) < 0) {
      _()(ae, Le);
      return;
    }
    const Ke = performance.now();
    Le && Ke - U < je || (U = Ke, st(ae));
  }
  function gt(ae) {
    const Le = [...n(N).querySelectorAll("button:not(:disabled)")].filter((_e) => _e.checkVisibility({ visibilityProperty: !0 })), Ke = Le.indexOf(document.activeElement), ht = Ke >= 0 || document.activeElement === n(N);
    (ae.shiftKey ? Ke > 0 : ht && Ke < Le.length - 1) || (ae.preventDefault(), Le.at(ae.shiftKey ? -1 : 0)?.focus());
  }
  function Mt(ae) {
    if (!(ae.altKey || ae.ctrlKey || ae.metaKey)) {
      if (ae.key === "Tab") {
        gt(ae);
        return;
      }
      if (ae.key === "Escape") {
        n(oe) >= 0 && !n(Qe) ? et() : $e();
        return;
      }
      if ((ae.key === "Enter" || ae.key === " ") && ae.target === n(N)) {
        if (ae.preventDefault(), ae.repeat || !n(D)) return;
        n(oe) >= 0 ? et() : Ye(Math.max(0, n(W)), !1);
        return;
      }
      ae.key !== "ArrowLeft" && ae.key !== "ArrowRight" || (ae.preventDefault(), We(ae.key === "ArrowLeft" ? -1 : 1, ae.repeat));
    }
  }
  function jt(ae) {
    ae.button !== 0 || !n(N).contains(ae.target) || ae.target.closest(".frame, .lane, .actions") || $e();
  }
  bn(() => (n(N)?.focus(), Oe(), () => {
    De?.cancel(), clearTimeout(bt), clearTimeout(ut);
  }));
  var Y = Gp();
  Dt("keydown", dn, Mt), Dt("pointerdown", dn, jt), Dt("pointermove", dn, Oe);
  let X;
  Nt(Y, "", {}, { "--leave": "220ms" });
  var pe = h(Y);
  let Fe, rt;
  vt(pe, 31, a, (ae) => ae.id, (ae, Le, Ke) => {
    var ht = qp();
    let _e, qt;
    var Wt = h(ht);
    {
      var Gt = (wn) => {
        var tn = Ip(), ur = h(tn);
        r(ur, () => n(Le), () => n(me)[n(Ke)]), q(() => ue(tn, "aria-label", n(Ke) === n(oe) ? "Back to the whole stack" : `Enlarge photo ${n(Ke) + 1} of ${a().length}${n(Ke) === n(W) ? ", the cover" : ""}`)), G("click", tn, (er) => n(Ke) === n(oe) ? et() : Ye(n(Ke), er.detail === 0)), k(wn, tn);
      }, Mn = (wn) => {
        var tn = Dp(), ur = h(tn);
        r(ur, () => n(Le), () => n(me)[n(Ke)]), k(wn, tn);
      };
      Q(Wt, (wn) => {
        n(D) ? wn(Gt) : wn(Mn, -1);
      });
    }
    var Cn = m(Wt, 2);
    {
      var jr = (wn) => {
        var tn = Bp();
        let ur;
        var er = h(tn);
        {
          var Zr = (tr) => {
            var En = Fp(), Br = h(En);
            Ao(Br), k(tr, En);
          }, Ba = (tr) => {
            var En = jp(), Br = h(En);
            Ao(Br), G("click", En, () => d()("cover", n(Le))), k(tr, En);
          };
          Q(er, (tr) => {
            n(Ke) === n(W) ? tr(Zr) : tr(Ba, -1);
          });
        }
        var qa = m(er, 2);
        q(() => ur = He(tn, 1, "tools svelte-5g1i2z", null, ur, {
          small: n(me)[n(Ke)].w < 264,
          tiny: n(me)[n(Ke)].w < 130
        })), G("click", qa, () => d()("remove", n(Le))), k(wn, tn);
      };
      Q(Cn, (wn) => {
        n(D) && u() && wn(jr);
      });
    }
    q(
      (wn, tn) => {
        _e = He(ht, 1, "frame svelte-5g1i2z", null, _e, wn), qt = Nt(ht, "", qt, tn);
      },
      [
        () => ({
          cover: n(Ke) === n(W),
          large: n(Ke) === n(oe),
          top: n(Le).id === n(xe),
          flies: n(Ke) === n(W) || l().has(n(Le).id) || n(Qe) && n(Ke) === n(oe)
        }),
        () => ({
          left: `${n(me)[n(Ke)].x ?? ""}px`,
          top: `${n(me)[n(Ke)].y ?? ""}px`,
          width: `${n(me)[n(Ke)].w ?? ""}px`,
          height: `${n(me)[n(Ke)].h ?? ""}px`,
          "--flight": be(n(Le), n(me)[n(Ke)], n(Ke))
        })
      ]
    ), Jd(ht, () => kp, () => ({ duration: n(oe) >= 0 || Ie() ? 0 : 220 })), k(ae, ht);
  });
  var ie = m(pe, 2);
  let de;
  var R = h(ie);
  {
    var V = (ae) => {
      var Le = Hp(), Ke = h(Le);
      q(() => B(Ke, n(ye))), k(ae, Le);
    };
    Q(R, (ae) => {
      n(D) && ae(V);
    });
  }
  var fe = m(R, 2), Ae = h(fe), ke = m(fe, 2);
  {
    var Re = (ae) => {
      var Le = Yp(), Ke = Ze(Le);
      let ht;
      var _e = h(Ke);
      Ao(_e);
      var qt = m(_e, 1, !0), Wt = m(Ke, 2), Gt = h(Wt);
      q(() => {
        ht = He(Ke, 1, "crown svelte-5g1i2z", null, ht, { on: n(oe) === n(W) }), ue(Ke, "aria-disabled", n(oe) === n(W)), B(qt, n(oe) === n(W) ? "Cover" : "Make cover"), B(Gt, n(C) ? "Take out" : "Take out of stack");
      }), G("click", Ke, () => n(oe) !== n(W) && d()("cover", n(re))), G("click", Wt, () => d()("remove", n(re))), k(ae, Le);
    }, Z = (ae) => {
      var Le = Up(), Ke = m(h(Le)), ht = h(Ke);
      q(
        (_e) => {
          Le.disabled = !n(Ee)?.day, B(ht, _e);
        },
        [() => n(Ee)?.day ? _t(n(Ee).count) : ""]
      ), G("click", Le, () => c()(s())), k(ae, Le);
    };
    Q(ke, (ae) => {
      n(oe) >= 0 && u() ? ae(Re) : c() && ae(Z, 1);
    });
  }
  var ge = m(ke, 2);
  {
    var Pe = (ae) => {
      var Le = Kp();
      q(() => ue(Le, "title", n(D) && n(oe) < 0 ? "Show the cover in its folder" : null)), G("click", Le, () => p()(n(re))), k(ae, Le);
    };
    Q(ge, (ae) => {
      p() && !(n(C) && n(oe) >= 0) && ae(Pe);
    });
  }
  var qe = m(ge, 2);
  {
    var Be = (ae) => {
      var Le = Wp(), Ke = h(Le);
      q(() => B(Ke, n(D) ? "Reset stack" : "Put back in stack")), G("click", Le, () => d()("reset")), k(ae, Le);
    }, ze = /* @__PURE__ */ I(() => n(oe) < 0 && u() && (n(D) || Rp(u())));
    Q(qe, (ae) => {
      n(ze) && ae(Be);
    });
  }
  an(ie, (ae) => sn?.(ae));
  var Xe = m(ie, 2);
  let tt, lt;
  var kt = h(Xe);
  an(kt, (ae) => sn?.(ae));
  var pt = m(Xe, 2);
  let mt, Rt;
  var Ut = h(pt);
  an(Ut, (ae) => sn?.(ae));
  var en = m(pt, 2);
  let Ft;
  var Vt = h(en);
  an(Vt, (ae) => sn?.(ae)), Sn(Y, (ae) => y(N, ae), () => n(N)), q(
    (ae) => {
      X = He(Y, 1, "glass pane svelte-5g1i2z", null, X, {
        resting: n(dt),
        leaving: n(Qe),
        still: f(),
        fixing: v()
      }), ue(Y, "aria-label", n(O)), Fe = He(pe, 1, "frames svelte-5g1i2z", null, Fe, { one: n(oe) >= 0, moving: n(xe) !== null }), rt = Nt(pe, "", rt, { inset: `${n(H) ?? ""}px ${n(j) ?? ""}px 84px` }), de = He(ie, 1, "glass actions svelte-5g1i2z", null, de, { narrow: n(C) }), B(Ae, ae), tt = He(Xe, 1, "lane svelte-5g1i2z", null, tt, { narrow: n(C) }), lt = Nt(Xe, "", lt, {
        width: "44px",
        left: `${(n(C) ? n(j) : (n(j) - L) / 2) ?? ""}px`
      }), ue(kt, "title", `${n(oe) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ue(kt, "aria-label", n(oe) >= 0 ? "Previous in this stack" : "Previous"), kt.disabled = n(oe) >= 0 ? n(oe) === 0 : !g(), mt = He(pt, 1, "lane svelte-5g1i2z", null, mt, { narrow: n(C) }), Rt = Nt(pt, "", Rt, {
        width: "44px",
        right: `${(n(C) ? n(j) : (n(j) - L) / 2) ?? ""}px`
      }), ue(Ut, "title", `${n(oe) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ue(Ut, "aria-label", n(oe) >= 0 ? "Next in this stack" : "Next"), Ut.disabled = n(oe) >= 0 ? n(oe) === a().length - 1 : !w(), Ft = Nt(en, "", Ft, {
        width: "44px",
        right: `${(n(C) ? n(j) : (n(j) - L) / 2) ?? ""}px`
      }), ue(Vt, "title", n(oe) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Ee)?.day ? Or(n(Ee).day, n(C) ? "short" : "long") : ""
    ]
  ), G("click", kt, () => We(-1)), G("click", Ut, () => We(1)), G("click", Vt, $e), Vr(Y, "clientWidth", (ae) => y(S, ae)), Vr(Y, "clientHeight", (ae) => y(P, ae)), k(e, Y), At();
}
Lt(["click"]);
var Vp = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), Zp = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), Jp = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Qp = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function $p(e, t) {
  Tt(t, !0);
  let r = /* @__PURE__ */ te(null), a = /* @__PURE__ */ te(!1), s = /* @__PURE__ */ te(null);
  async function o() {
    y(a, !0), y(s, null);
    try {
      y(r, await Yt.probe(), !0);
    } catch (f) {
      y(s, String(f), !0);
    } finally {
      y(a, !1);
    }
  }
  var l = Qp(), i = h(l), c = h(i), u = m(i, 2);
  {
    var d = (f) => {
      var g = Vp(), w = h(g);
      q(() => B(w, n(s))), k(f, g);
    }, v = (f) => {
      var g = Zn(), w = Ze(g);
      {
        var _ = (x) => {
          var S = Zp(), P = h(S);
          q(
            (T) => B(P, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${T ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), k(x, S);
        }, p = (x) => {
          var S = Jp(), P = h(S), T = h(P), L = m(P, 2), C = h(L);
          q(
            (H) => {
              B(T, H), B(C, n(r).command);
            },
            [() => _t(n(r).worklist)]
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
  }), G("click", i, o), k(e, l), At();
}
Lt(["click"]);
var e1 = /* @__PURE__ */ A("<button> </button>"), t1 = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), n1 = /* @__PURE__ */ A('<p class="muted svelte-1xjbga"> </p>'), r1 = /* @__PURE__ */ Dn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), a1 = /* @__PURE__ */ Dn('<path d="m4 4 8 8M12 4l-8 8"></path>'), s1 = /* @__PURE__ */ Dn('<circle cx="8" cy="8"></circle>'), o1 = /* @__PURE__ */ A('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), l1 = /* @__PURE__ */ A('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), i1 = /* @__PURE__ */ A(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), c1 = /* @__PURE__ */ A('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function u1(e, t) {
  Tt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ te(null), s = /* @__PURE__ */ te(!1), o = /* @__PURE__ */ te(null), l = /* @__PURE__ */ te(null), i = /* @__PURE__ */ te(null);
  const c = /* @__PURE__ */ I(() => n(a)?.state === "running"), u = /* @__PURE__ */ I(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ I(() => n(a)?.steps.find((se) => se.state === "failed"));
  Ot(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const se = await Yt.rebuildStatus();
      y(a, se, !0), y(o, null), se.state === "done" && se.started_at !== n(i) && (y(i, se.started_at, !0), t.oncomplete?.());
    } catch (se) {
      y(o, String(se), !0);
    }
  }
  bn(() => {
    v();
  }), Ot(() => {
    if (!n(c)) return;
    const se = setInterval(v, 700);
    return () => clearInterval(se);
  });
  async function f() {
    y(s, !0), y(o, null);
    try {
      y(a, await Yt.rebuild(), !0);
    } catch (se) {
      y(o, String(se), !0);
    }
  }
  var g = c1(), w = Ze(g), _ = h(w), p = h(_), x = m(_, 2);
  {
    var S = (se) => {
      var Se = e1();
      let Ee;
      var Te = h(Se);
      q(() => {
        Ee = He(Se, 1, "link svelte-1xjbga", null, Ee, { bad: n(a).state === "failed" }), B(Te, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), G("click", Se, () => y(s, !0)), k(se, Se);
    };
    Q(x, (se) => {
      n(a) && n(a).state !== "idle" && se(S);
    });
  }
  var P = m(w, 2), T = h(P), L = h(T), C = h(L), H = m(L, 2);
  {
    var j = (se) => {
      var Se = t1(), Ee = h(Se);
      q(() => B(Ee, n(o))), k(se, Se);
    };
    Q(H, (se) => {
      n(o) && se(j);
    });
  }
  var D = m(H, 2), O = h(D);
  {
    var W = (se) => {
      var Se = fn();
      q(() => B(Se, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), k(se, Se);
    }, N = (se) => {
      var Se = fn("The grid now matches your rules.");
      k(se, Se);
    }, $ = (se) => {
      var Se = fn("This can take a few minutes. You can close this and it carries on.");
      k(se, Se);
    };
    Q(O, (se) => {
      n(a)?.state === "failed" ? se(W) : n(a)?.state === "done" ? se(N, 1) : n(c) && se($, 2);
    });
  }
  var ee = m(D, 2);
  {
    var he = (se) => {
      var Se = n1(), Ee = h(Se);
      q(() => B(Ee, n(a).error)), k(se, Se);
    };
    Q(ee, (se) => {
      n(a)?.state === "failed" && se(he);
    });
  }
  var ve = m(ee, 2);
  vt(ve, 21, () => n(a)?.steps ?? [], ar, (se, Se) => {
    var Ee = l1(), Te = h(Ee), Me = h(Te), je = h(Me);
    {
      var Ie = (at) => {
        var dt = r1();
        k(at, dt);
      }, xe = (at) => {
        var dt = a1();
        k(at, dt);
      }, De = (at) => {
        var dt = s1();
        q(() => ue(dt, "r", n(Se).state === "running" ? 4 : 2)), k(at, dt);
      };
      Q(je, (at) => {
        n(Se).state === "done" ? at(Ie) : n(Se).state === "failed" ? at(xe, 1) : at(De, -1);
      });
    }
    var U = m(Te, 2), Ne = h(U), Je = m(Ne), ot = h(Je), Ge = m(U, 2), Ye = h(Ge), et = m(Ge, 2);
    {
      var st = (at) => {
        var dt = o1(), bt = m(h(dt), 2), Oe = h(bt);
        q(
          (Ue) => {
            dt.open = n(Se).state === "failed", B(Oe, Ue);
          },
          [() => n(Se).log.join(`
`)]
        ), k(at, dt);
      };
      Q(et, (at) => {
        n(Se).log.length && at(st);
      });
    }
    q(() => {
      He(Ee, 1, co(n(Se).state), "svelte-1xjbga"), B(Ne, r[n(Se).name] ?? n(Se).name), B(ot, `, ${n(Se).state ?? ""}`), B(Ye, n(Se).seconds === null ? "" : n(Se).seconds + " s");
    }), k(se, Ee);
  });
  var le = m(ve, 2);
  {
    var oe = (se) => {
      var Se = i1(), Ee = m(h(Se), 6), Te = h(Ee);
      q(() => B(Te, `python -m photolib.restore_state ${n(u) ?? ""}`)), k(se, Se);
    };
    Q(le, (se) => {
      n(u) && se(oe);
    });
  }
  var me = m(le, 2), ye = h(me), re = h(ye), be = m(ye, 2);
  tc(be), Sn(P, (se) => y(l, se), () => n(l)), q(() => {
    _.disabled = n(c), B(p, n(c) ? "Applying…" : "Apply to grid"), B(C, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), B(re, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), G("click", _, f), Dt("close", P, () => y(s, !1)), G("click", P, (se) => se.target === n(l) && y(s, !1)), G("click", be, () => y(s, !1)), k(e, g), At();
}
Lt(["click"]);
var d1 = /* @__PURE__ */ A('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), vi = /* @__PURE__ */ A("<option> </option>"), f1 = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), h1 = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function v1(e, t) {
  Tt(t, !0);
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
    const T = s().candidate_excluded_paths - s().excluded_paths, L = Hn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!T) return "Changes nothing with your current rules.";
    const C = `${_t(Math.abs(T))} ${Math.abs(T) === 1 ? "file" : "files"} (${L})`;
    return T > 0 ? `Excludes ${C} more.` : `Brings back ${C}.`;
  });
  function _(T, L) {
    const C = { ...r(), [T]: L };
    if (T === "column") {
      const H = i[L] ?? ["="];
      H.includes(C.op) || (C.op = H[0]), C.value = d.has(L) ? 0 : "";
    }
    T === "op" && L === "is null" && (C.value = null), T === "value" && d.has(C.column) && (C.value = Number(L) || 0), t.onedit(C);
  }
  var p = Zn(), x = Ze(p);
  {
    var S = (T) => {
      var L = d1(), C = h(L), H = h(C), j = m(C, 2);
      q((D) => B(H, `Showing ${D ?? ""}.`), [() => Js(r()).toLowerCase()]), G("click", j, function(...D) {
        t.onclear?.apply(this, D);
      }), k(T, L);
    }, P = (T) => {
      var L = h1(), C = h(L), H = h(C), j = h(H);
      j.value = j.__value = "exclude";
      var D = m(j);
      D.value = D.__value = "include";
      var O;
      zs(H);
      var W = m(H, 2);
      vt(W, 21, () => l, ar, (xe, De) => {
        var U = vi(), Ne = h(U), Je = {};
        q(() => {
          B(Ne, c[n(De)]), Je !== (Je = n(De)) && (U.value = (U.__value = n(De)) ?? "");
        }), k(xe, U);
      });
      var N;
      zs(W);
      var $ = m(W, 2);
      vt($, 21, () => n(v), ar, (xe, De) => {
        var U = vi(), Ne = h(U), Je = {};
        q(() => {
          B(Ne, u[n(De)]), Je !== (Je = n(De)) && (U.value = (U.__value = n(De)) ?? "");
        }), k(xe, U);
      });
      var ee;
      zs($);
      var he = m($, 2);
      {
        var ve = (xe) => {
          var De = f1();
          q(() => Rr(De, r().value ?? "")), G("input", De, (U) => _("value", U.currentTarget.value)), k(xe, De);
        };
        Q(he, (xe) => {
          n(f) && xe(ve);
        });
      }
      var le = m(he, 2), oe = h(le);
      oe.value = oe.__value = "end";
      var me = m(oe);
      me.value = me.__value = "0";
      var ye;
      zs(le);
      var re = m(C, 2), be = h(re), se = h(be), Se = h(se), Ee = m(se, 2), Te = h(Ee), Me = m(be, 2), je = h(Me), Ie = m(Me, 2);
      q(
        (xe, De, U) => {
          O !== (O = r().decision ?? "exclude") && (H.value = (H.__value = r().decision ?? "exclude") ?? "", ss(H, r().decision ?? "exclude")), N !== (N = r().column) && (W.value = (W.__value = r().column) ?? "", ss(W, r().column)), ee !== (ee = r().op) && ($.value = ($.__value = r().op) ?? "", ss($, r().op)), ye !== (ye = xe) && (le.value = (le.__value = xe) ?? "", ss(le, xe)), B(Se, n(w)), ue(Ee, "title", De), B(Te, U), Me.disabled = a(), B(je, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => mv(r()),
          () => Js(r())
        ]
      ), G("change", H, (xe) => _("decision", xe.currentTarget.value)), G("change", W, (xe) => _("column", xe.currentTarget.value)), G("change", $, (xe) => _("op", xe.currentTarget.value)), G("change", le, (xe) => _("at", xe.currentTarget.value)), G("click", Me, function(...xe) {
        t.onconfirm?.apply(this, xe);
      }), G("click", Ie, function(...xe) {
        t.onclear?.apply(this, xe);
      }), k(T, L);
    };
    Q(x, (T) => {
      r() && t.screen.rule === !1 ? T(S) : r() && T(P, 1);
    });
  }
  k(e, p), At();
}
Lt(["click", "change", "input"]);
var g1 = /* @__PURE__ */ A('<span class="svelte-aof9c2"> </span>'), p1 = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), m1 = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), _1 = /* @__PURE__ */ A('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function b1(e, t) {
  Tt(t, !0);
  let r = J(t, "rules", 19, () => []), a = J(t, "unmatched", 3, null), s = J(t, "busy", 3, !1);
  var o = _1(), l = h(o), i = m(h(l));
  {
    var c = (_) => {
      var p = g1(), x = h(p);
      q(() => B(x, r().length)), k(_, p);
    };
    Q(i, (_) => {
      r().length && _(c);
    });
  }
  var u = m(l, 2), d = h(u), v = m(u, 2), f = h(v);
  vt(f, 19, r, (_) => _.id, (_, p, x) => {
    var S = p1(), P = h(S), T = h(P), L = m(P, 2), C = h(L), H = m(L, 2);
    let j;
    var D = h(H), O = m(H, 2), W = h(O), N = m(O, 2), $ = h(N), ee = m($, 2), he = m(ee, 2);
    q(
      (ve, le, oe) => {
        B(T, n(x) + 1), ue(L, "title", n(p).predicate), B(C, ve), j = He(H, 1, "dec svelte-aof9c2", null, j, { exclude: n(p).decision === "exclude" }), B(D, n(p).decision === "exclude" ? "Exclude" : "Keep"), B(W, `${le ?? ""} files · ${oe ?? ""}`), $.disabled = s() || n(x) === 0, ue($, "aria-label", `Move rule ${n(x) + 1} up`), ee.disabled = s() || n(x) === r().length - 1, ue(ee, "aria-label", `Move rule ${n(x) + 1} down`), he.disabled = s(), ue(he, "aria-label", `Delete rule ${n(x) + 1}`);
      },
      [
        () => Js(n(p).term),
        () => _t(n(p).paths),
        () => Hn(n(p).bytes)
      ]
    ), G("click", $, () => t.onmove(n(p), n(x) - 1)), G("click", ee, () => t.onmove(n(p), n(x) + 1)), G("click", he, () => t.ondelete(n(p))), k(_, S);
  });
  var g = m(f, 2);
  {
    var w = (_) => {
      var p = m1(), x = m(h(p), 6), S = h(x);
      q((P, T) => B(S, `${P ?? ""} files · ${T ?? ""}`), [
        () => _t(a().paths),
        () => Hn(a().bytes)
      ]), k(_, p);
    };
    Q(g, (_) => {
      a() && _(w);
    });
  }
  q(() => B(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), k(e, o), At();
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
function w1(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || y1(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function y1(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function gi(e, t) {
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
function x1(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function k1(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${iu(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function iu(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function S1(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return k1(e) + `
` + r;
}
function M1() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, v, f = null, g = !1, w = ja) {
      (!(u === a && d === s && f === o && g === l && w === i) || c[0] !== e[0] || c.length < r) && (t = [], r = 0, a = u, s = d, o = f, l = g, i = w), e = c, !(a <= 0) && (r = nl(t, e, r, a, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = kn(t, c, c);
      return u ? zr(e, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[cu(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = kn(t, c, c);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < c ? t[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, v) => E1({ rows: t, items: e, width: a, look: s }, c, u, d, v)
  };
}
function cu(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function E1({ rows: e, items: t, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = cu(e, s);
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
    return kn(e, x, x)[0];
  }
}
function T1(e, t, r, a = null) {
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
      const P = Number(S.day.slice(5, 7)) - 1, T = l ? 11 - P : P;
      p.slots[T] = { ...S, y: g + c + T * x, tall: x };
    }
    return g += p.tall, p;
  }), pitch: c, named: d, newest: l };
}
function Po({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var A1 = /* @__PURE__ */ A("<b> </b>"), R1 = /* @__PURE__ */ A("<div><span> </span> <!></div>"), P1 = /* @__PURE__ */ A('<div role="presentation" aria-hidden="true"></div>');
function z1(e, t) {
  Tt(t, !0);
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
  const v = /* @__PURE__ */ I(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), f = /* @__PURE__ */ I(() => T1(r(), n(v), n(l), n(d))), g = /* @__PURE__ */ I(() => n(f).rungs), w = /* @__PURE__ */ I(() => n(i) === null || !n(g).length ? null : Po(n(f), n(i))), _ = /* @__PURE__ */ I(() => {
    const W = Array.from({ length: 12 }, (N, $) => mf(`2001-${String($ + 1).padStart(2, "0")}-01`).name[0]);
    return n(f).newest ? W.reverse() : W;
  });
  Ot(() => {
    const W = n(o)?.slice(0, 4);
    if (n(c) || !W) return;
    const N = setTimeout(() => y(d, W, !0), s);
    return () => clearTimeout(N);
  });
  let p = null;
  Ot(() => {
    a() || !r().length || (p = null, nn(S));
  });
  function x({ day: W, top: N }) {
    window.scrollTo(0, N), p = { day: W, y: window.scrollY }, S();
  }
  function S() {
    p?.y !== window.scrollY && (p = null);
    const W = p ? p.day : t.dayAt(window.scrollY);
    W !== void 0 && W?.slice(0, 7) !== n(o)?.slice(0, 7) && y(o, W, !0), n(o) && y(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Ot(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), bn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const P = (W) => Math.max(0, Math.min(n(l), W.clientY - W.currentTarget.getBoundingClientRect().top));
  function T(W) {
    W.button !== 0 || !n(g).length || (W.preventDefault(), W.currentTarget.setPointerCapture(W.pointerId), y(c, !0), y(i, P(W), !0), x(Po(n(f), n(i))));
  }
  function L(W) {
    const N = n(i);
    y(i, P(W), !0), n(c) && n(i) !== N && x(Po(n(f), n(i)));
  }
  function C(W) {
    y(c, !1), y(i, null), W.pointerType !== "mouse" && y(u, !1);
  }
  function H() {
    n(c) || (y(u, !1), y(i, null));
  }
  var j = P1();
  let D, O;
  vt(j, 21, () => r().length > 1 ? n(g) : [], (W) => W.year, (W, N) => {
    const $ = /* @__PURE__ */ I(() => n(o)?.startsWith(n(N).year));
    var ee = R1();
    let he, ve;
    var le = h(ee);
    let oe;
    var me = h(le), ye = m(le, 2);
    vt(ye, 17, () => n(N).slots, ar, (re, be, se) => {
      var Se = A1();
      let Ee;
      Nt(Se, "", {}, { "--slot": se + 1 });
      var Te = h(Se);
      q(
        (Me) => {
          Ee = He(Se, 1, "svelte-13u5rpl", null, Ee, Me), B(Te, n(be) ? n(_)[se] : "");
        },
        [
          () => ({
            none: !n(be),
            here: n($) && n(be)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(be) && n(be).day === n(w)?.day
          })
        ]
      ), k(re, Se);
    }), q(
      (re, be) => {
        he = He(ee, 1, "rung svelte-13u5rpl", null, he, { open: n(f).named && n(N).year === n(d) }), ve = Nt(ee, "", ve, { "--y": `${n(N).y ?? ""}px` }), oe = He(le, 1, "svelte-13u5rpl", null, oe, re), B(me, be);
      },
      [
        () => ({
          here: n($),
          aim: n(w)?.day.startsWith(n(N).year)
        }),
        () => n(N).year.slice(2)
      ]
    ), k(W, ee);
  }), q(() => {
    D = He(j, 1, "edge svelte-13u5rpl", null, D, { using: n(u) }), ue(j, "hidden", a()), O = Nt(j, "", O, { "--pitch": `${n(f).pitch ?? ""}px` });
  }), Dt("pointerenter", j, () => y(u, !0)), G("pointerdown", j, T), G("pointermove", j, L), G("pointerup", j, C), Dt("pointercancel", j, C), Dt("pointerleave", j, H), Vr(j, "clientHeight", (W) => y(l, W)), k(e, j), At();
}
Lt(["pointerdown", "pointermove", "pointerup"]);
const C1 = 1.35, O1 = 1.55, L1 = 1.1, N1 = 25, I1 = 15;
function D1({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? N1 : I1, l = a / 1e3, i = Math.log(e / r), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, v = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(v) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: v };
}
function pi(e, t, r = null) {
  const a = t > e, s = (i, c) => a ? i / c : c / i, o = Tl.filter((i) => s(i, e) > 1);
  a || o.reverse();
  const l = o.filter((i) => s(i, e) <= (r ? O1 : C1));
  return r ? l.find((i) => s(r(i), r(e)) >= L1) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const mi = (e, t, r) => Math.log(e / t) / Math.log(r / t);
function F1(e, t) {
  if (!e) return 1;
  const r = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function j1({ middle: e, y: t, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, t - e));
}
function B1(e, t, r, a) {
  const s = (_, p) => {
    const x = _.rows[p];
    return Lr(x, _.items, _.width, _.look).map(({ index: S, x: P, w: T, dy: L }) => ({
      index: S,
      x: P,
      y: x.top + L,
      w: T,
      h: x.height - L,
      top: x.top
    }));
  }, o = kn(e.rows, ...r), l = kn(t.rows, ...a);
  if (!o || !l) return [];
  const i = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = H1(e.rows, t.rows, i, c, e.middle, r[1] - r[0]), v = [], f = ({ x: _, w: p }) => _ + p <= 0 || _ >= e.width, g = (_, [p, x]) => _.top + _.height >= p && _.top <= x;
  for (const [_, p] of u) {
    if (!g(e.rows[_], r) && !g(t.rows[p], a)) continue;
    const x = s(e, _), S = s(t, p), P = Math.max(x[0].index, S[0].index), T = Math.min(x[x.length - 1].index, S[S.length - 1].index), L = (C, H) => C[H - C[0].index];
    for (const C of x) {
      const { index: H } = C, j = H >= P && H <= T, D = H < P ? P : T, O = j ? L(S, H) : _i(C, L(x, D), L(S, D));
      v.push({ index: H, a: C, b: O, only: j ? 0 : -1, fade: j || f(O) ? 0 : -1 });
    }
    for (const C of S) {
      const { index: H } = C;
      if (H >= P && H <= T) continue;
      const j = H < P ? P : T, D = _i(C, L(S, j), L(x, j));
      v.push({ index: H, a: D, b: C, only: 1, fade: f(D) ? 0 : 1 });
    }
  }
  const w = (_, p, x, S, P) => {
    const [T, L] = ro(_.rows, i, c);
    for (let C = T; C <= L; C++) {
      if (S.has(C) || !g(_.rows[C], x)) continue;
      const H = Y1(_, p, S, C);
      for (const j of s(_, C)) {
        const D = H(j);
        v.push({ index: j.index, a: P < 0 ? j : D, b: P < 0 ? D : j, only: P, fade: P });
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
function q1(e, t, r) {
  let [a] = ro(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function H1(e, t, r, a, s = 0, o = 1 / 0) {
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
function _i(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function Y1(e, t, r, a) {
  const s = t.size / e.size, o = (f) => f.top + f.height / 2, l = (f) => {
    for (let g = a + f; e.rows[g] && Math.abs(g - a) < 12; g += f)
      if (r.has(g)) return { here: o(e.rows[g]), there: o(t.rows[r.get(g)]) };
    return null;
  }, i = o(e.rows[a]), c = l(-1), u = l(1), d = c ?? u ?? { here: e.middle, there: t.middle }, v = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (f) => ({ ...f, y: f.y + v - i, top: f.top + v - i });
}
const oa = 640, U1 = oa * oa / 2, Mr = 32, bi = 24, wi = 8, K1 = 3, W1 = 15e3, G1 = 2, X1 = 4, V1 = 80;
function Z1(e, t, r) {
  const a = e.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let v = [], f = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), _ = 0, p = 0, x = 0, S = 0, P = !1, T = !1;
  function L(N) {
    if (!T) {
      v = N.slice(0, Mr * (P ? s.length : bi)), f = new Set(v);
      for (let $ = v.length - 1; $ >= 0; $--) {
        const ee = o.get(v[$]);
        ee !== void 0 && (o.delete(v[$]), o.set(v[$], ee));
      }
      C();
    }
  }
  function C() {
    const N = performance.now();
    for (; !T && x < K1 && u.length < wi * 2; ) {
      const $ = [];
      for (const ee of v)
        if (!(o.has(ee) || i.has(ee) || N - (c.get(ee) ?? -1 / 0) < W1) && $.push(ee) === wi)
          break;
      if (!$.length) return;
      for (const ee of $) i.add(ee);
      H($);
    }
  }
  async function H(N) {
    x++;
    try {
      const $ = await fetch("/g?l=" + N.join("."));
      if (!$.ok) throw new Error(String($.status));
      const ee = new Uint8Array(await $.arrayBuffer());
      let he = N.length;
      N.forEach((ve, le) => {
        if (ee[le] !== 1) {
          c.set(ve, performance.now()), i.delete(ve);
          return;
        }
        u.push({ hash: ve, data: ee.subarray(he, he += U1) });
      });
    } catch {
      for (const $ of N)
        c.set($, performance.now()), i.delete($);
    }
    x--, !T && (u.length && !S && (S = requestAnimationFrame(O)), C());
  }
  function j() {
    for (; !P; ) D();
    if (l.length) return l.pop();
    for (const [N, $] of o)
      if (!(f.has(N) || g.has(N)))
        return o.delete(N), $;
    return null;
  }
  function D() {
    const N = e.createTexture();
    if (e.bindTexture(a, N), e.texStorage3D(a, 1, t, oa, oa, Mr), e.getError() !== e.NO_ERROR) {
      e.deleteTexture(N), P = !0;
      return;
    }
    e.texParameteri(a, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(a, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(a, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
    const $ = s.push(N) * Mr - Mr;
    for (let ee = Mr - 1; ee >= 0; ee--) l.push($ + ee);
    P = s.length === bi;
  }
  function O() {
    if (S = 0, T) return;
    for (; d.length && e.getSyncParameter(d[0], e.SYNC_STATUS) === e.SIGNALED; )
      e.deleteSync(d.shift());
    const N = performance.now() + 2;
    for (; u.length && d.length < X1 && performance.now() < N; ) {
      for (let $ = 0; $ < G1 && u.length; ) {
        const { hash: ee, data: he } = u.shift();
        if (i.delete(ee), !f.has(ee)) continue;
        const ve = j();
        if (ve === null) {
          c.set(ee, performance.now());
          continue;
        }
        e.bindTexture(a, s[Math.floor(ve / Mr)]), e.compressedTexSubImage3D(a, 0, 0, 0, ve % Mr, oa, oa, 1, t, he), o.set(ee, ve), w.add(ee), $++;
      }
      d.push(e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE, 0)), e.flush();
    }
    u.length && (S = requestAnimationFrame(O)), w.size && !p && (p = setTimeout(W, Math.max(0, _ + V1 - performance.now()))), C();
  }
  function W() {
    p = 0, _ = performance.now();
    const N = w;
    w = /* @__PURE__ */ new Set(), r(N);
  }
  return {
    SIDE: oa,
    want: L,
    /** Where a photograph's is, or null. */
    find(N) {
      const $ = o.get(N);
      return $ === void 0 ? null : { texture: s[Math.floor($ / Mr)], layer: $ % Mr };
    },
    /** These stay where they are until something else is pinned. */
    pin(N) {
      g = N;
    },
    stop() {
      T = !0, cancelAnimationFrame(S), clearTimeout(p), u.length = 0, o.clear();
    }
  };
}
const Ur = 256, yi = Ur * Ur / 2, J1 = 0.9, xa = 256, Q1 = 128, $1 = 64, xi = 2, em = 2, tm = 5e3, nm = 8, rm = 16, am = 4, sm = 5, ki = 1, Si = [4, 4, 4, 4, 3, 2], zo = 21, om = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, lm = 12, im = `#version 300 es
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
}`, cm = `#version 300 es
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
function Mi(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Ei(e, t, { x: r, y: a, w: s, h: o }) {
  return au(e, t, s, o).map(({ rest: l }) => {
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
const sl = (e) => e > Ur * J1;
function um(e, t, r, a, s) {
  const o = s ? r - t * (1 + ki) : t * ki;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function dm(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, im], [e.FRAGMENT_SHADER, cm]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function fm(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? dm(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), f = [];
  let g = 0, w = !1, _ = !1;
  a.useProgram(o);
  const p = (Oe) => a.getUniformLocation(o, Oe), x = p("size"), S = p("from"), P = p("to"), T = p("turn"), L = p("spread"), C = p("side"), H = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, H);
  for (const Oe of Si.keys())
    a.enableVertexAttribArray(Oe), a.vertexAttribDivisor(Oe, 1);
  a.enable(a.BLEND);
  const j = Z1(a, l, (Oe) => {
    for (const Ue of Oe) je.has(Ue) && (xe = !0);
    xe && t.arrived();
  }), D = [];
  let O = 0, W = !1, N = 0, $ = 0;
  function ee() {
    for (; !_ && !w && !W && O < xi && O + D.length < xi + em; ) {
      const Oe = t.next($1);
      if (!Oe.length) break;
      for (const Ue of Oe) d.add(Ue);
      ve(Oe);
    }
    _ || O || D.length || (v.size && !w && !$ && N < nm && ($ = setTimeout(he, tm * 2 ** Math.min(N++, 4))), t.idle());
  }
  function he() {
    clearTimeout($), $ = 0, W = !1;
    for (const Oe of v) d.delete(Oe);
    v.clear(), ee();
  }
  async function ve(Oe) {
    O++;
    try {
      const Ue = await fetch("/g?s=" + Oe.join("."));
      if (!Ue.ok) throw new Error(String(Ue.status));
      const Qe = new Uint8Array(await Ue.arrayBuffer()), ut = Oe.filter(($e, We) => Qe[We] === 1);
      ut.length && (D.push({ hashes: ut, data: Qe.subarray(Oe.length) }), N = 0), Oe.forEach(($e, We) => Qe[We] === 1 || v.add($e));
    } catch {
      for (const Ue of Oe) v.add(Ue);
      W = !0;
    }
    O--, !_ && (D.length && me(), ee());
  }
  const le = [];
  let oe = 0;
  function me() {
    !oe && !_ && (oe = requestAnimationFrame(ye));
  }
  function ye() {
    if (oe = 0, _) return;
    for (; le.length && a.getSyncParameter(le[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(le.shift());
    const Oe = performance.now() + 2;
    let Ue = !1;
    for (; D.length && !w && le.length < am && performance.now() < Oe; ) {
      const Qe = D[0], ut = g % xa;
      if (ut === 0 && !re()) break;
      const $e = Math.min(rm, Qe.hashes.length, xa - ut);
      a.bindTexture(i, f[Math.floor(g / xa)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ut,
        Ur,
        Ur,
        $e,
        l,
        Qe.data.subarray(0, $e * yi)
      );
      for (const We of Qe.hashes.splice(0, $e))
        u.set(We, g++), Me.has(We) && (xe = !0);
      Qe.data = Qe.data.subarray($e * yi), Qe.hashes.length || D.shift(), le.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Ue = !0;
    }
    w && (D.length = 0), Ue && t.arrived(), D.length && me(), ee();
  }
  function re() {
    if (f.length >= Q1)
      return w = !0, !1;
    const Oe = a.createTexture();
    return a.bindTexture(i, Oe), a.texStorage3D(i, 1, l, Ur, Ur, xa), a.getError() !== a.NO_ERROR ? (a.deleteTexture(Oe), w = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), f.push(Oe), !0);
  }
  let be = 0, se = 0, Se = 0, Ee = 0, Te = !0;
  const Me = /* @__PURE__ */ new Set(), je = /* @__PURE__ */ new Set();
  let Ie = /* @__PURE__ */ new Set(), xe = !1, De = "";
  function U() {
    const Oe = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Oe === De && !Te) return !1;
    De = Oe;
    const { rim: Ue, ink: Qe, drops: ut, shine: $e, dim: We } = om[De];
    return a.uniform1f(p("px"), Ee), a.uniform4fv(p("rim"), Ue), a.uniform3fv(p("shadow"), Qe), a.uniform3fv(p("drops"), ut), a.uniform1f(p("shine"), $e), a.uniform1f(p("dim"), We), !0;
  }
  function Ne(Oe, Ue, Qe) {
    Ue === se && Oe === Se && Qe === Ee || (se = Ue, Se = Oe, Ee = Qe, r.width = Math.round(Oe * Qe), r.height = Math.round(Ue * Qe), r.style.width = Oe + "px", r.style.height = Ue + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(x, r.width, r.height), Te = !0);
  }
  function Je({ rows: Oe, items: Ue, width: Qe, look: ut, top: $e, upward: We, vh: gt, whole: Mt, between: jt }) {
    if (_ || Qe <= 0) return;
    const Y = window.devicePixelRatio || 1, X = Math.min(gt * sm, Math.ceil(Mt), Math.floor(c / Y));
    if (r.hidden = X <= 0, r.hidden) return;
    Ne(Qe, X, Y), U() && (Te = !0);
    const pe = um($e, gt, se, Mt, We), Fe = $e - be < gt * (We ? 2 : 0.25) && be > 0 || be + se - $e - gt < gt * (We ? 0.25 : 2) && be + se < Mt;
    if (!Te && (!Fe || pe === be)) return;
    Te = !1, be = pe, r.style.transform = "translateY(" + be + "px)";
    const rt = [], ie = jt(be, be + se);
    for (let R = ie ? ie[0] : 0; ie && R <= ie[1]; R++) {
      const { top: V, height: fe } = Oe[R];
      for (const { index: Ae, x: ke, w: Re, dy: Z } of Lr(Oe[R], Ue, Qe, ut)) {
        const ge = { x: ke, y: V + Z, w: Re, h: fe - Z };
        rt.push({ index: Ae, a: ge, b: ge, fade: 0 });
      }
    }
    const de = ot(rt, Ue, ut, be, be);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, H), a.bufferData(a.ARRAY_BUFFER, de.data, a.STREAM_DRAW), Ge(de);
  }
  function ot(Oe, Ue, Qe, ut, $e) {
    const We = Ee;
    Me.clear(), je.clear(), Ie = /* @__PURE__ */ new Set(), xe = !1;
    const gt = [[], []];
    let Mt = 0;
    const jt = (Fe, rt, ie, de, R, V, fe) => {
      let Ae = u.get(Fe.s);
      Ae === void 0 && (Me.add(Fe.s), Ae = u.get(rt.s), Fe = rt);
      let ke = Ae === void 0 ? null : f[Math.floor(Ae / xa)], Re = Ae === void 0 ? -1 : Ae % xa;
      const Z = sl(Math.max(de.w, de.h, R.w, R.h) * We);
      if (V <= 0 && (Z || Ae === void 0)) {
        const tt = j.find(Fe.s);
        tt && ({ texture: ke, layer: Re } = tt), Z && (tt ? Ie : je).add(Fe.s);
      }
      const [ge, Pe] = Mi(Fe, de.w, de.h), [qe, Be] = de === R ? [ge, Pe] : Mi(Fe, R.w, R.h), ze = gt[fe ? 0 : 1][Math.max(0, V)] ??= /* @__PURE__ */ new Map();
      let Xe = ze.get(ke);
      Xe || ze.set(ke, Xe = []), Xe.push(
        de.x * We,
        (de.y - ut) * We,
        de.w * We,
        de.h * We,
        R.x * We,
        (R.y - $e) * We,
        R.w * We,
        R.h * We,
        ge,
        Pe,
        qe,
        Be,
        Re,
        (V < 0 ? 3 : 5) * We,
        V,
        fe,
        ie[0],
        ie[1],
        ie[2],
        Math.min(de.shown ?? de.h, de.h) * We,
        Math.min(R.shown ?? R.h, R.h) * We
      ), Mt++;
    };
    for (const { index: Fe, a: rt, b: ie, fade: de } of Oe) {
      const R = Ue[Fe], V = u.has(R.s) ? [0, 0, 0] : t.colour(R);
      if (!V) {
        Me.add(R.s);
        continue;
      }
      const fe = rl(Qe, R);
      if (jt(R, R, V, rt, ie, fe.length ? 0 : -1, de), !fe.length) continue;
      const Ae = Ei(Qe, fe.length, rt), ke = rt === ie ? Ae : Ei(Qe, fe.length, ie);
      fe.forEach((Re, Z) => jt(Re, R, V, Ae[Z], ke[Z], Z + 1, de));
    }
    for (const Fe of gt) Fe.reverse();
    const Y = new Float32Array(Mt * zo);
    let X = 0;
    for (const Fe of gt.flat())
      for (const rt of Fe?.values() ?? [])
        Y.set(rt, X), X += rt.length;
    const pe = gt.map(
      (Fe) => Fe.filter(Boolean).map(
        (rt) => [...rt].map(([ie, de]) => ({ texture: ie, floats: de.length }))
      )
    );
    return { data: Y, passes: pe };
  }
  function Ge({ passes: Oe }) {
    let Ue = 0;
    for (const Qe of Oe)
      for (const ut of Qe) {
        Qe.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(L, lm * Ee), Ye(Ue, ut.reduce(($e, { floats: We }) => $e + We, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(L, 0);
        for (const { texture: $e, floats: We } of ut)
          a.bindTexture(i, $e), a.uniform1f(C, f.includes($e) ? Ur : j.SIDE), Ye(Ue, We), Ue += We;
      }
  }
  function Ye(Oe, Ue) {
    let Qe = Oe * 4;
    Si.forEach((ut, $e) => {
      a.vertexAttribPointer($e, ut, a.FLOAT, !1, zo * 4, Qe), Qe += ut * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Ue / zo);
  }
  const et = a.createBuffer();
  let st = null;
  function at(Oe, Ue, Qe, { width: ut, top: $e, vh: We }) {
    if (_) return;
    const gt = window.devicePixelRatio || 1;
    r.hidden = !1, Ne(ut, Math.max(se, We), gt), ($e < be || $e + We > be + se) && (be = $e < be ? $e : $e + We - se, r.style.transform = "translateY(" + be + "px)"), U(), Te = !0, a.bindBuffer(a.ARRAY_BUFFER, et), (st?.near !== Oe.near || xe) && (st = { near: Oe.near, set: ot(Oe.near, Oe.items, Oe.look, ...Oe.down) }, a.bufferData(a.ARRAY_BUFFER, st.set.data, a.STATIC_DRAW), j.pin(Ie)), a.uniform1f(S, (Ue[0] + $e - be) * gt), a.uniform1f(P, (Ue[1] + $e - be) * gt), a.uniform1f(T, Qe), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((be + se - $e - We) * gt), r.width, Math.ceil(We * gt) + 1), Ge(st.set), a.disable(a.SCISSOR_TEST);
  }
  function dt() {
    st = null, j.pin(/* @__PURE__ */ new Set()), a.uniform1f(S, 0), a.uniform1f(T, 0), Te = !0;
  }
  function bt() {
    _ = !0, clearTimeout($), cancelAnimationFrame(oe), D.length = 0, u.clear(), j.stop(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    _ || (bt(), t.lost());
  }), e.prepend(r), {
    paint: Je,
    glide: at,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: dt,
    /** Whether a photograph's picture is here to draw. */
    has: (Oe) => u.has(Oe),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: j.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Oe) => Ie.has(Oe),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Oe) => d.has(Oe),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      N = 0, W ? he() : ee();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      Te = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return xe && (Te = !0), xe;
    },
    destroy() {
      bt(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Ti = 2500, hm = 6e4, Ai = 2, vm = 200, Ri = 0.5, gm = 2, pm = 2, mm = 3e3, _m = 4, Pi = 1, Co = 2, zi = 4, bm = 3e7, Oo = 1.2, Os = 110, wm = 40, ym = 2200, Ci = 120, xm = 450, km = 4, Sm = 80, Oi = 150, Li = 4, Ni = 1, Mm = 200, on = /* @__PURE__ */ new WeakMap();
function Em(e) {
  return on.get(e).photo.getBoundingClientRect();
}
function Tm(e) {
  const { cards: t } = on.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function Am(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, v = 0, f = r.look ?? "plain", g = r.order ?? null, w = r.beside ?? !1, _ = r.tall ?? ja, p = Aa(_), x = 0, S = null, P = null, T = null, L = null, C = !1, H = !1, j = 0, D = 0, O = 0, W = r.onState || (() => {
  }), N = !0, $ = 0, ee = !1, he = !1, ve = !1;
  function le(b) {
    if (j <= 0) return;
    const M = s.length, z = _e ? _e.began : p;
    if (v = nl(s, a, v, j, b, f, g, w, z), s.length > M) {
      const F = s[s.length - 1];
      x = F.top + F.height + rn;
      for (const K of s.slice(M)) o.push(...Eo(K, a, j, f));
    }
    me();
  }
  function oe() {
    if (P === null || C || j <= 0 || v >= P) return 0;
    const b = s.length ? v / s.length : Math.max(1, j / p), M = s.length ? x / s.length : p + rn, z = Math.round((P - v) / b * M);
    return Math.max(0, Math.min(z, bm - x));
  }
  function me() {
    e.style.height = x + oe() + "px", t.style.top = Math.max(0, x - 1) + "px";
  }
  function ye() {
    return window.scrollY - e.offsetTop;
  }
  function re(b) {
    for (const K of [c, i])
      for (let ce = K.length - 1; ce >= 0; ce--)
        if (K[ce].classList.contains("stacked") === b) return K.splice(ce, 1)[0];
    const M = document.createElement("div");
    M.className = b ? "tile stacked" : "tile", M.tabIndex = -1;
    const z = document.createElement("div");
    z.className = "tile-photo";
    const F = document.createElement("img");
    return F.decoding = "async", F.draggable = !1, F.addEventListener("load", () => {
      on.get(M).thumbed = !0, ot(M);
    }), F.addEventListener("error", () => M.classList.add("missing")), z.appendChild(F), M.appendChild(z), on.set(M, { img: F, photo: z, cards: [], frames: [], sharp: null, coming: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(M), M;
  }
  function be(b, M, z = !1) {
    const F = on.get(M);
    for (const K of [F.img, ...F.cards.map((ce) => ce.firstChild)])
      K.complete || K.removeAttribute("src");
    if (Je(F), F.asked = F.thumbed = !1, M.classList.remove("loaded", "missing", "error", "found"), F.photo.style.backgroundImage = "", l.delete(b), F.kept = z && !M.contains(document.activeElement), F.kept) {
      c.push(M);
      return;
    }
    M.remove(), i.push(M);
  }
  function se(b) {
    const M = on.get(b);
    if (!M.asked) return;
    M.cards.slice(0, M.frames.length).every((F) => F.firstChild.complete) && b.classList.add("dealt");
  }
  function Se(b, M) {
    const z = on.get(b);
    for (; z.cards.length < M; ) {
      const F = document.createElement("div");
      F.className = "print", F.hidden = !0;
      const K = document.createElement("img");
      K.decoding = "async", K.draggable = !1, K.fetchPriority = "low", K.addEventListener("load", () => {
        F.classList.add("in"), se(b);
      }), K.addEventListener("error", () => se(b)), F.appendChild(K), b.insertBefore(F, b.firstChild), F.style.setProperty("--deep", String(z.cards.length + 1)), z.cards.push(F);
    }
    z.tally || (z.tally = document.createElement("span"), z.tally.className = "tally-chip", z.tally.textContent = "0", z.photo.appendChild(z.tally));
  }
  function Ee(b, M, z, F, K) {
    const ce = on.get(b);
    z.length && Se(b, z.length), b.classList.remove("dealt"), ce.frames = z, ce.w = F, ce.h = K;
    for (const we of ce.cards)
      we.hidden || (we.hidden = !0, we.className = "print");
    ce.tally && (ce.tally.firstChild.data = String(M.n));
  }
  function Te(b, M) {
    const z = au(f, b.frames.length, b.w, b.h);
    b.frames.forEach((F, K) => {
      const ce = b.cards[K];
      ce.dataset.id = String(F.id), ce.className = M ? "print" : "print prompt", ce.style.setProperty("--rest", st(z[K].rest)), ce.style.setProperty("--open", st(z[K].open)), ce.hidden = !1, ce.firstChild.src = Op(F.s);
    });
  }
  const Me = /* @__PURE__ */ new Set(), je = /* @__PURE__ */ new Map();
  let Ie = 0;
  const xe = (b, M) => r.sharp && !Me.has(b.s) && Qv(b, M.w, M.h, devicePixelRatio);
  function De(b = ye()) {
    if (!r.sharp || !N || _e || d && Ue >= Oo) return;
    const M = window.innerHeight, z = d ? 0 : Math.min(M, Ue * Oi) * (ee ? -1 : 1), F = [];
    for (const [K, ce] of l) {
      const we = on.get(ce), Ve = a[K];
      if (!we.edge && !xe(Ve, we)) continue;
      const nt = we.y + we.h / 2 - b - M / 2, it = Math.abs(nt - z) - we.h / 2, Pt = Math.max(we.w, we.h) * devicePixelRatio;
      we.edge && it > M * 2 ? (Je(we), ot(ce)) : sa(Pt) > we.edge && it < M && F.push({ el: ce, item: Ve, away: it, long: Pt });
    }
    F.sort((K, ce) => K.away - ce.away);
    for (const { el: K, item: ce, long: we } of F.slice(0, km - Ie)) U(K, ce.s, we);
  }
  async function U(b, M, z) {
    const F = on.get(b), K = new Image();
    F.coming?.removeAttribute("src"), F.coming = K, F.edge = sa(z), K.alt = "", K.draggable = !1, K.src = to(M, z), Ie++;
    try {
      await K.decode().catch((ce) => {
        if (F.coming !== K || xn || F.edge === sa(1 / 0)) throw ce;
        return F.edge = sa(1 / 0), K.src = to(M), K.decode();
      }), F.coming === K && Ne(F, M, K);
    } catch {
      F.coming === K && (F.coming = null, F.sharp || (F.edge = 0, Me.add(M)));
    }
    ot(b), Ie--, De();
  }
  function Ne(b, M, z) {
    b.sharp?.remove(), b.sharp = z, b.coming = null, b.img.after(z), je.delete(M), je.set(M, { img: z, edge: b.edge }), je.size > Sm && je.delete(je.keys().next().value);
  }
  function Je(b) {
    b.sharp?.remove(), b.coming?.removeAttribute("src"), b.sharp = b.coming = null, b.edge = 0;
  }
  function ot(b) {
    const M = on.get(b), z = a[Number(b.dataset.index)];
    if (!z || !M.thumbed) return;
    const F = !M.sharp && b.classList.contains("backed") && d?.clear(z.s) && xe(z, M);
    b.classList.toggle("loaded", !F);
  }
  let Ge = null, Ye = 0;
  function et(b, M) {
    if (!d) return;
    const z = Ue === 0;
    if (clearTimeout(Ye), z || (Ye = setTimeout(() => {
      !N || _e || (Ue = 0, et(ye(), window.innerHeight));
    }, Os)), Ge && Ge.tall === p && Ge.still === z && Ge.count === s.length && Math.abs(Ge.top - b) < M / 4) return;
    Ge = { top: b, tall: p, still: z, count: s.length };
    const K = ee ? -1 : 1, ce = b + M / 2 + Ue * Oi * K, [we, Ve] = ee ? [Li, Ni] : [Ni, Li], nt = kn(s, ce - M * (0.5 + we), ce + M * (0.5 + Ve));
    if (!nt) return d.want([]);
    const it = [];
    for (let Bt = nt[0]; Bt <= nt[1]; Bt++) {
      const Fn = s[Bt], jn = (Fn.top + Fn.height / 2 - ce) * K;
      it.push({ row: Fn, away: jn < 0 ? -jn * 2 : jn });
    }
    it.sort((Bt, Fn) => Bt.away - Fn.away);
    const Pt = [];
    for (const { row: Bt } of it)
      for (const { index: Fn, w: jn } of Lr(Bt, a, j, f))
        (sl(Math.max(jn, Bt.height) * devicePixelRatio) || z && Pt.length < Mm) && Pt.push(a[Fn].s);
    d.want(Pt);
  }
  const st = ({ y: b, s: M }) => `translateY(${b.toFixed(2)}px) scale(${M.toFixed(4)})`;
  let at = 0;
  function dt(b = ye()) {
    if (clearTimeout(at), at = 0, f === "plain" || !N) return;
    const M = window.innerHeight, z = b - M / 2, F = kn(s, z, z + M * 2);
    if (F)
      for (let K = s[F[0]].from; K < s[F[1]].to; K++) {
        const ce = on.get(l.get(K));
        if (!ce || ce.asked || (ce.asked = !0, !ce.frames.length)) continue;
        const we = l.get(K).classList.contains("backed");
        Te(ce, Ue === 0 && !ce.kept && !we && de.has(K));
      }
  }
  let bt = 0, Oe = 0, Ue = 0;
  function Qe(b) {
    Ue < Oo ? (dt(b), De(b)) : (d || De(b), clearTimeout(at), at = setTimeout(() => {
      Ue = 0, dt(), De();
    }, Os));
  }
  function ut(b, M, z, F, K, ce) {
    let we = l.get(b);
    const Ve = a[b];
    if (!we) {
      const nt = rl(f, Ve);
      we = re(nt.length > 0), we.dataset.index = String(b);
      const it = on.get(we).img;
      Ee(we, Ve, nt, F, K), it.fetchPriority = ce ? "high" : "low", we.classList.remove("loaded", "missing"), it.src = al(Ve.s);
      const Pt = d?.has(Ve.s) ?? !1;
      we.classList.toggle("backed", Pt);
      const Bt = xe(Ve, on.get(we)) ? je.get(Ve.s) : null;
      Bt && !Bt.img.isConnected && Bt.edge >= sa(Math.max(F, K) * devicePixelRatio) && (on.get(we).edge = Bt.edge, Ne(on.get(we), Ve.s, Bt.img)), Pt || u.push(b), r.fill && r.fill(we, Ve), we.isConnected || e.appendChild(we), l.set(b, we);
    }
    on.get(we).y = z, we.style.width = F + "px", we.style.height = K + "px", we.style.transform = "translate(" + M + "px," + z + "px)";
  }
  function $e(b) {
    return b.tint === void 0 && (b.tint = b.th ? r.average(b.th) : null), b.tint;
  }
  function We(b, M) {
    M.th && (M.url === void 0 && (M.url = r.thumbHash(M.th)), M.url && (on.get(b).photo.style.backgroundImage = "url(" + M.url + ")"));
  }
  function gt() {
    O = 0;
    const b = performance.now() + _m, M = [];
    for (const F of u) {
      const K = l.get(F);
      K && !K.classList.contains("loaded") && M.push(F);
    }
    M.sort((F, K) => Number(de.has(K)) - Number(de.has(F)));
    let z = 0;
    for (; z < M.length && performance.now() < b; ) {
      const F = M[z++];
      We(l.get(F), a[F]);
    }
    u.length = 0;
    for (const F of M.slice(z)) u.push(F);
    u.length && (O = requestAnimationFrame(gt));
  }
  const Mt = /* @__PURE__ */ new Map(), jt = [];
  let Y = "";
  function X(b, M) {
    const z = o.length ? kn(o, b - M, b + M * 2) : null, F = z ? z.join() : "";
    if (F !== Y) {
      Y = F;
      for (const [K, ce] of Mt)
        z && K >= z[0] && K <= z[1] || (Mt.delete(K), ce.remove(), jt.push(ce));
      for (let K = z?.[0] ?? 0; z && K <= z[1]; K++) {
        if (Mt.has(K)) continue;
        const ce = o[K], we = jt.pop() ?? r.makeHead();
        we.dataset.head = String(K), pe(we, ce), e.appendChild(we), Mt.set(K, we);
      }
    }
  }
  function pe(b, M) {
    b.style.width = M.w + "px", b.style.height = M.height + "px", b.style.transform = "translate(" + M.x + "px," + M.top + "px)", r.fillHead(b, M, rt(M.at));
  }
  function Fe() {
    for (const b of Mt.values())
      b.remove(), jt.push(b);
    Mt.clear(), o.length = 0, Y = "";
  }
  function rt(b) {
    const M = zr(a, b, g);
    let z = b + 1;
    for (; z < a.length && zr(a, z, g) === M; ) z++;
    return a.slice(b, z);
  }
  let ie = 0;
  const de = /* @__PURE__ */ new Set();
  let R = 0, V = 0;
  function fe(b, M, z) {
    cancelAnimationFrame(R), R = 0;
    const F = z || !d ? 1 / 0 : performance.now() + pm, K = s[b[0]].from, ce = s[b[1]].to, we = [];
    for (const zt of l.keys()) (zt < K || zt >= ce) && we.push(zt);
    const Ve = [];
    for (let zt = b[0]; zt <= b[1]; zt++) Ve.push(zt);
    const nt = window.innerHeight, it = (zt) => zt.top < M + nt && zt.top + zt.height > M, Pt = (zt) => it(zt) ? 0 : zt.top < M === ee ? 1 : 2;
    Ve.sort((zt, hn) => Pt(s[zt]) - Pt(s[hn]) || (ee ? hn - zt : zt - hn)), de.clear();
    for (const zt of Ve) {
      if (!it(s[zt])) break;
      for (let hn = s[zt].from; hn < s[zt].to; hn++) de.add(hn);
    }
    let Bt = !1, Fn = 0;
    const jn = !Re(M, nt);
    for (const zt of Ve) {
      const hn = s[zt];
      if (!(l.has(hn.from) && l.has(hn.to - 1))) {
        if (!(jn && it(hn)) && F < 1 / 0 && (Bt = Fn++ >= gm || performance.now() > F))
          break;
        for (let Ts = hn.from; Ts < hn.to && we.length; Ts++) {
          const Xa = we.pop();
          be(Xa, l.get(Xa), !0);
        }
        Ae(hn, it(hn));
      }
    }
    for (const zt of c) zt.remove();
    for (i.push(...c.splice(0)); we.length && !(Bt ||= performance.now() > F); ) {
      const zt = we.pop();
      be(zt, l.get(zt));
    }
    Bt && (R = requestAnimationFrame(() => ke())), u.length && !O && (O = requestAnimationFrame(gt));
  }
  function Ae(b, M) {
    for (const z of Lr(b, a, j, f))
      ut(z.index, z.x, b.top + z.dy, z.w, b.height - z.dy, M);
  }
  function ke(b = !1) {
    if (!N || _e) return;
    const M = window.innerHeight, z = window.scrollY, F = z - e.offsetTop, K = performance.now();
    if (z !== bt) {
      ee = z > 0 && z < bt;
      const it = Math.max(1, K - Oe);
      Ue += (Math.abs(z - bt) / it - Ue) * (1 - Math.exp(-it / wm)), bt = $ = z, Oe = K;
    } else K - Oe >= Os && (Ue = 0);
    d?.paint({
      rows: s,
      items: a,
      width: j,
      look: f,
      top: F,
      upward: ee,
      vh: M,
      whole: x,
      between: (it, Pt) => kn(s, it, Pt)
    }), et(F, M), X(F, M);
    const ce = Re(F, M), we = ce ? Ri : ee ? Co : Pi, Ve = ce ? Ri : ee ? Pi : Co, nt = kn(s, F - M * we, F + M * (1 + Ve));
    if (nt) {
      if (z !== ie && (ie = z, pt = ee ? Math.max(0, s[nt[0]].from - vm) : s[nt[0]].from), clearTimeout(V), !b && Ue >= Oo && ce) {
        clearTimeout(at), V = setTimeout(ke, Os);
        return;
      }
      fe(nt, F, b), Qe(F);
    }
  }
  function Re(b, M) {
    const z = d && kn(s, b, b + M);
    if (!z) return !1;
    const F = s[z[0]].from, K = s[z[1]].to;
    let ce = 0;
    for (let we = F; we < K; we++) d.has(a[we].s) || ce++;
    return ce <= (K - F) * 0.1;
  }
  function Z(b = ye()) {
    return j <= 0 || !N ? !1 : x - (b + window.innerHeight) < Ti;
  }
  function ge() {
    return r.readAhead && N && j > 0 && !C && a.length < hm;
  }
  function Pe() {
    ge() ? ze(!0) : d ? d.load() : qe();
  }
  function qe() {
    for (let b = 0; b < Ai; b++) en();
  }
  let Be = Promise.resolve();
  function ze(b = !1) {
    return H || C || ve || (H = !0, Be = tt(b)), Be;
  }
  function Xe(b) {
    typeof b.stacks == "number" ? (P = b.stacks, T = typeof b.total == "number" ? b.total : null, L = b.stacked ?? null) : typeof b.total == "number" && (P = b.total);
  }
  async function tt(b) {
    const M = D;
    let z = !1;
    W({ loading: !b, count: a.length, exhausted: C, total: P, tiles: T, stacked: L });
    try {
      do {
        const F = await r.fetchPage(S);
        if (M !== D) return;
        for (const K of F.photos) a.push(K);
        S = F.next, C = S === null, Xe(F), le(C), d?.spoil(), ke(), d?.load(), W({ loading: !b, count: a.length, exhausted: C, total: P, tiles: T, stacked: L });
      } while (!C && Z());
    } catch (F) {
      z = !0, M === D && W({ error: String(F) });
    } finally {
      M === D && (H = !1, W({ loading: !1, count: a.length, exhausted: C, total: P, tiles: T, stacked: L }), z || Pe());
    }
  }
  const lt = /* @__PURE__ */ new Set();
  let kt = 0, pt = 0;
  function mt(b) {
    for (let M = 0; M < a.length; M++) {
      pt >= a.length && (pt = 0);
      const z = b(a[pt]);
      if (z) return z;
      pt++;
    }
    return null;
  }
  const Rt = () => mt(({ s: b }) => lt.has(b) || d?.has(b) ? null : b);
  function Ut(b) {
    const M = /* @__PURE__ */ new Set(), z = ({ s: ce }) => !M.has(ce) && !d.asked(ce), F = (ce) => z(ce) ? ce.s : null, K = (ce) => rl(f, ce).find(z)?.s;
    for (const ce of [F, K])
      for (let we; M.size < b && (we = mt(ce)); ) M.add(we);
    return [...M];
  }
  async function en() {
    if (!r.readAhead || r.sparing || kt >= Ai) return;
    kt++;
    let b = 0;
    for (let M; N && !H && b < 3 && (M = Rt()) !== null; ) {
      lt.add(M);
      try {
        await (await fetch(al(M), { priority: "low" })).arrayBuffer(), b = 0;
      } catch {
        b++, lt.delete(M), await new Promise((z) => setTimeout(z, 1e3));
      }
    }
    kt--;
  }
  let Ft = 0;
  function Vt() {
    N && ($ = window.scrollY, !Ft && (Ft = requestAnimationFrame(() => {
      Ft = 0;
      const b = ye();
      ke(), Ht && $r(), Z(b) && ze();
    })));
  }
  let ae = null;
  function Le() {
    const b = kn(s, ye(), ye() + window.innerHeight), M = [];
    if (b)
      for (const z of s.slice(b[0], b[1] + 1))
        for (let F = z.from; F < z.to; F++)
          M.push({ id: a[F].id, at: F, offset: z.top - ye() });
    return M;
  }
  function Ke() {
    if (ae?.y === window.scrollY) return [ae.anchor];
    const b = Le(), M = b.filter((z) => z.offset >= e.offsetTop);
    return M.length ? M : b;
  }
  function ht(b, M = null) {
    Jr(), qt = Ge = null;
    const z = M ?? Le();
    for (const [we, Ve] of Array.from(l)) be(we, Ve);
    s.length = 0, Fe(), u.length = 0, v = 0, x = 0, d?.spoil();
    const F = z.find((we) => we.offset >= e.offsetTop) ?? z[0];
    let K = ae && ae.y === window.scrollY ? ae.anchor : F;
    if (b) {
      b();
      const we = new Map(a.flatMap((nt, it) => (nt.m ?? [nt]).map((Pt) => [Pt.id, it]))), Ve = z.filter((nt) => we.has(nt.id)).map((nt) => ({ ...nt, at: we.get(nt.id), by: Math.abs(we.get(nt.id) - nt.at) }));
      K = Ve.reduce((nt, it) => it.by < nt.by ? it : nt, Ve[0]);
    }
    le(C);
    const ce = K && s.find((we) => we.to > K.at);
    ce && window.scrollY > 0 ? (window.scrollTo(0, ce.top + e.offsetTop - K.offset), ae = { anchor: K, y: window.scrollY }) : ae = null, ke(!0), r.laid?.(), Z() && ze();
  }
  let _e = null, qt = null;
  const Wt = () => N && d !== null && Re(ye(), window.innerHeight);
  function Gt(b, M) {
    const z = b.rows.find((F) => F.to > M.at) ?? b.rows[b.rows.length - 1];
    return b.middle = M.at < 0 ? 0 : z.top + z.height / 2, b;
  }
  function Mn(b) {
    const M = -tn(b), z = kn(b.rows, M, M + window.innerHeight) ?? [0, 0], { from: F } = b.rows[z[0]], { to: K } = b.rows[z[1]];
    return (ce) => q1(Cn(ce).rows, F, K);
  }
  function Cn(b) {
    let M = _e.views.get(b);
    if (M) return M;
    M = b === _e.began ? { rows: s, packed: v } : { rows: [] }, M.packed ??= nl(M.rows, a, 0, j, C, f, g, w, b);
    const z = M.rows[M.rows.length - 1];
    return Object.assign(M, { size: b, items: a, width: j, look: f, whole: z.top + z.height + rn }), _e.views.set(b, Gt(M, _e.anchor)), M;
  }
  function jr() {
    const b = window.scrollY;
    if (!_e && qt?.y === b) return qt.anchor;
    if (b <= 0) return { at: -1, y: e.offsetTop };
    const M = (e.offsetTop + window.innerHeight) / 2, [z] = kn(s, ye() + M, ye() + M), F = (ce) => Math.abs(ce.x + ce.w / 2 - j / 2), { index: K } = Lr(s[z], a, j, f).reduce((ce, we) => F(we) < F(ce) ? we : ce);
    return { at: K, y: s[z].top + s[z].height / 2 - ye() };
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
      }, _e.a = Cn(p), clearTimeout(V), clearTimeout(at), cancelAnimationFrame(R);
    }
    _e.dragged = M - _e.since < Ci, _e.since = M, _ = b, p = Aa(b);
  }
  const tn = (b) => j1({
    middle: b.middle,
    y: _e.anchor.y,
    whole: b.whole,
    head: _e.head,
    foot: C ? _e.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ur(b) {
    const M = _e.dragged && b - _e.since < Ci;
    let z = M ? _ : p;
    if (_e.b && !M) {
      const { a: { size: F }, b: { size: K } } = _e;
      if (z > Math.min(F, K) && z < Math.max(F, K)) {
        const ce = Mn(_e.a);
        z = mi(ce(p), ce(F), ce(K)) < 0.5 ? F : K;
      }
    }
    for (Object.assign(_e, D1(_e, z, Math.min(40, b - _e.then), M), { then: b }); ; ) {
      if (!_e.b) {
        const { size: K, a: ce } = _e;
        if (K === ce.size) return 0;
        const we = K > ce.size ? Math.max(K, z) : Math.min(K, z), Ve = pi(ce.size, we, M ? Mn(ce) : null);
        if (Ve === null) return 0;
        _e.b = Cn(Ve);
      }
      const F = mi(_e.size, _e.a.size, _e.b.size);
      if (F > 0 && F < 1) return F;
      F >= 1 && (_e.a = _e.b), _e.b = null;
    }
  }
  function er() {
    const b = performance.now(), M = window.innerHeight, z = window.scrollY;
    if (Math.abs(z - _e.y) > M) {
      _e.anchor = jr();
      for (const Pt of _e.views.values()) Gt(Pt, _e.anchor);
      _e.near = _e.ahead = null;
    } else z !== _e.y && (_e.anchor = { ..._e.anchor, y: _e.anchor.y - (z - _e.y) });
    _e.y = z;
    const F = ur(b), { a: K } = _e, ce = _e.b ?? K, we = [K, ce].map(tn), Ve = (Pt) => Pt?.a === K && Pt.b === ce && Pt.spans.every(([Bt, Fn], jn) => -we[jn] >= Bt && M - we[jn] <= Fn);
    Ve(_e.near) ? _e.b && qa(M) : (_e.near = Ve(_e.ahead) ? _e.ahead : Zr(K, ce, M), _e.ahead = null, Ba(_e.near, M), tr());
    const { near: nt } = _e, it = z - _e.head;
    e.classList.add("zooming"), d.glide(nt, we.map((Pt, Bt) => Pt + nt.down[Bt]), F, { width: j, top: it, vh: M }), Br(we, F, it), !_e.b && _e.size === p && b - _e.since > xm ? bs() : _e.frame = requestAnimationFrame(er);
  }
  function Zr(b, M, z) {
    const F = z * 0.4, K = [b, M].map(tn).map((Ve) => [-Ve - F, z - Ve + F]), ce = B1(b, M, K[0], K[1]), we = En(M, 1, ce);
    return b !== M && we.push(...En(b, 0, ce)), { a: b, b: M, near: ce, items: a, look: f, down: K.map(([Ve]) => Ve), spans: K, signs: we };
  }
  function Ba(b, M) {
    const [{ down: z }, F] = [b, M / 2 + M * 0.4], K = [];
    for (const { index: ce, a: we, b: Ve } of b.near)
      sl(Math.max(we.w, we.h, Ve.w, Ve.h) * devicePixelRatio) && K.push({ s: a[ce].s, away: Math.abs(Ve.y + Ve.h / 2 - z[1] - F) });
    Ge = null, d.want(K.sort((ce, we) => ce.away - we.away).map(({ s: ce }) => ce));
  }
  function qa(b) {
    if (_e.ahead) return;
    const { a: M, b: z } = _e, F = z.size > M.size ? 1 / 0 : 0;
    let K = !1;
    const ce = Mn(z), we = pi(z.size, F, (Ve) => _e.views.has(Ve) ? ce(Ve) : K ? F : (K = !0, ce(Ve)));
    we !== null && !K && (_e.ahead = Zr(z, Cn(we), b));
  }
  function tr() {
    for (const { el: b } of _e.signs) b.remove();
    _e.signs = _e.near.signs, e.append(..._e.signs.map(({ el: b }) => b));
  }
  function En(b, M, z) {
    const F = /* @__PURE__ */ new Map();
    for (const nt of z)
      (M ? nt.only >= 0 : nt.only < 0) && F.set(nt.index, nt);
    const K = [];
    if (!F.size) return K;
    const ce = Math.max(...F.keys()), we = Math.min(...F.keys()), Ve = b.rows.filter((nt) => nt.to > we && nt.from <= ce);
    for (const nt of Ve.flatMap((it) => Eo(it, a, j, f))) {
      const it = F.get(nt.at);
      if (!it) continue;
      const Pt = r.makeHead();
      Pt.classList.add("adrift"), pe(Pt, nt);
      const Bt = M ? it.b : it.a;
      K.push({ el: Pt, box: it, right: nt.x - Bt.x, down: nt.top - Bt.top });
    }
    return K;
  }
  function Br(b, M, z) {
    for (const { el: F, box: K, right: ce, down: we } of _e.signs) {
      const Ve = K.a.top + b[0], nt = K.a.x + (K.b.x - K.a.x) * M + ce, it = Ve + (K.b.top + b[1] - Ve) * M + we + z;
      F.style.transform = "translate(" + nt.toFixed(2) + "px," + it.toFixed(2) + "px)", K.only && (F.style.opacity = F1(K.only, M).toFixed(3));
    }
  }
  function Jr() {
    if (_e) {
      cancelAnimationFrame(_e.frame);
      for (const { el: b } of _e.signs) b.remove();
      _e = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function bs() {
    const { a: b, anchor: M } = _e, z = Math.round(_e.head - tn(b));
    if (Jr(), b.rows !== s) {
      for (const [F, K] of Array.from(l)) be(F, K);
      Fe(), u.length = 0, s.length = 0;
      for (const F of b.rows) {
        s.push(F);
        for (const K of Eo(F, a, j, f)) o.push(K);
      }
      v = b.packed, x = b.whole, le(C);
    }
    if (ae = null, !N) {
      $ = z;
      return;
    }
    window.scrollY !== z && window.scrollTo(0, z), bt = $ = window.scrollY, Oe = performance.now(), Ue = 0, qt = { anchor: M, y: window.scrollY }, ke(), r.laid?.(), Z() && ze();
  }
  function Qr() {
    _e && (_e.a = Cn(p), bs());
  }
  async function ws() {
    const b = ++D;
    H = !0, W({ loading: !0 });
    const M = () => {
      if (!r.readAhead) return a.length;
      const Ve = kn(s, ye(), ye() + window.innerHeight * (1 + Co));
      return Ve ? s[Ve[1]].to : 0;
    }, z = [], F = /* @__PURE__ */ new Map(), K = () => {
      if (!ve || window.scrollY <= 0) return z.length >= M();
      const Ve = Ke(), nt = Ve.filter((it) => F.has(it.id)).map((it) => F.get(it.id));
      return nt.length * 2 > Ve.length && z.length >= Math.max(...nt) + 2 * Le().length;
    };
    let ce = null, we = !1;
    try {
      do {
        const nt = await r.fetchPage(ce);
        if (b !== D) return;
        for (const it of nt.photos) {
          if (ve) for (const Pt of it.m ?? [it]) F.set(Pt.id, z.length);
          z.push(it);
        }
        ce = nt.next, Xe(nt);
      } while (ce !== null && !K());
      const Ve = ve ? Ke() : null;
      ve = !1, H = !1, S = ce, C = ce === null, ht(() => {
        a.length = 0;
        for (const nt of z) a.push(nt);
      }, Ve);
    } catch (Ve) {
      we = !0, b === D && W({ error: String(Ve) });
    } finally {
      b === D && (we && (H = !1), W({ loading: !1, count: a.length, exhausted: C, total: P, tiles: T, stacked: L }), we || Pe());
    }
  }
  function ys() {
    if (!N) return;
    const b = e.clientWidth;
    b === j || b <= 0 || (j = b, ht());
  }
  let xs = !1, Ht = null, dr = 0, Tn = null, xr = !1;
  function qr(b, M) {
    const z = e.getBoundingClientRect();
    return { x: b - z.left, y: M - z.top };
  }
  function ks(b) {
    Tn || (Tn = document.createElement("div"), Tn.className = "marquee", e.appendChild(Tn)), Tn.hidden = !1, Tn.style.width = b.right - b.left + "px", Tn.style.height = b.bottom - b.top + "px", Tn.style.transform = "translate(" + b.left + "px," + b.top + "px)";
  }
  function $r() {
    if (!Ht) return;
    const { x: b, y: M } = qr(Ht.cx, Ht.cy);
    if (!Ht.live) {
      if (Math.abs(b - Ht.ax) < zi && Math.abs(M - Ht.ay) < zi) return;
      Ht.live = !0, r.sweepStart(Ht.index === null ? null : a[Ht.index], Ht.index);
    }
    const z = {
      left: Math.min(Ht.ax, b),
      right: Math.max(Ht.ax, b),
      top: Math.min(Ht.ay, M),
      bottom: Math.max(Ht.ay, M)
    };
    ks(z), r.sweepMove(To(s, a, j, z, f).map((F) => a[F]));
  }
  function Ha(b) {
    if (Qr(), xr = !1, !xs || b.button !== 0 || b.shiftKey) return;
    const { x: M, y: z } = qr(b.clientX, b.clientY), K = To(s, a, j, { left: M, top: z, right: M, bottom: z }, f);
    Ht = {
      ax: M,
      ay: z,
      cx: b.clientX,
      cy: b.clientY,
      index: K.length ? K[0] : null,
      live: !1
    }, window.addEventListener("pointermove", ea), window.addEventListener("pointerup", Hr), window.addEventListener("pointercancel", Hr);
  }
  function ea(b) {
    Ht && (Ht.cx = b.clientX, Ht.cy = b.clientY, !dr && (dr = requestAnimationFrame(() => {
      dr = 0, $r();
    })));
  }
  function Hr(b) {
    if (!Ht) return;
    window.removeEventListener("pointermove", ea), window.removeEventListener("pointerup", Hr), window.removeEventListener("pointercancel", Hr), cancelAnimationFrame(dr), dr = 0, Ht.cx = b.clientX, Ht.cy = b.clientY, $r();
    const M = Ht.live;
    Ht = null, Tn && (Tn.hidden = !0), M && (xr = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Ha);
  function Ss(b) {
    const M = b.target.closest(".tile");
    if (M || !d) return M;
    const { x: z, y: F } = qr(b.clientX, b.clientY), [K] = To(s, a, j, { left: z, top: F, right: z, bottom: F }, f);
    return K === void 0 ? null : (ke(!0), l.get(K) ?? null);
  }
  function Ms(b) {
    if (xr) {
      xr = !1;
      return;
    }
    const M = b.target.closest(".day");
    if (M) {
      r.head(o[Number(M.dataset.head)], b);
      return;
    }
    const z = Ss(b);
    if (!z || !e.contains(z)) return;
    const F = Number(z.dataset.index), K = a[F];
    K && r.activate && r.activate(K, b, z, F);
  }
  e.addEventListener("click", Ms);
  function Ya(b) {
    const M = on.get(b.target.closest(".tile"));
    for (const z of M?.cards ?? []) z.classList.remove("prompt");
  }
  e.addEventListener("pointerover", Ya);
  function Ua(b) {
    const M = r.menu && Ss(b);
    if (!M) return;
    const z = Number(M.dataset.index);
    a[z] && r.menu(a[z], b, M, z);
  }
  e.addEventListener("contextmenu", Ua), window.addEventListener("scroll", Vt, { passive: !0 });
  let Ka = 0;
  const Es = new ResizeObserver(() => {
    clearTimeout(Ka), Ka = setTimeout(ys, 100);
  });
  Es.observe(e);
  const Wa = new IntersectionObserver(
    (b) => {
      N && b.some((M) => M.isIntersecting) && ze();
    },
    { rootMargin: "0px 0px " + Ti + "px 0px" }
  );
  Wa.observe(t);
  let vo = 3, ma = 0;
  function Ga() {
    !r.readAhead || r.sparing || vo-- <= 0 || (Ge = null, d = fm(e, {
      next: (b) => N ? Ut(b) : [],
      colour: $e,
      arrived: () => {
        d.freshen() && ke();
      },
      idle: qe,
      lost: () => {
        d = null, Jr(), ht(), Pe(), ma = setTimeout(() => {
          Ga(), Pe();
        }, mm);
      }
    }));
  }
  return j = e.clientWidth, ze(), Ga(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(b = null, M = !1) {
      D++, Jr(), g = b, w = M, H = !1, ve = !1;
      for (const [z, F] of Array.from(l)) be(z, F);
      a.length = 0, s.length = 0, Fe(), u.length = 0, v = 0, x = 0, ae = qt = null, S = null, P = null, T = null, L = null, C = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), ke(), ze();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(b) {
      const M = typeof b == "number" ? b : null;
      M !== P && (P = M, me(), W({ total: P }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [b, M] of Mt) r.fillHead(M, o[b], rt(o[b].at));
      if (r.fill)
        for (const [b, M] of l) r.fill(M, a[b]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(b, M = _, z = g, F = w) {
      const K = b === f && z === g && F === w;
      if (!(K && M === _)) {
        if (K && (_e || Wt())) {
          wn(M);
          return;
        }
        f = b, _ = M, p = Aa(M), g = z, w = F, j = e.clientWidth, ht(), Pe();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(b) {
      b !== N && (N = b, Qr(), clearTimeout(at), b && (window.scrollTo(0, $), ys(), ke(!0), he ? this.refresh() : Z() ? ze() : Pe()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return he = !N, he ? Promise.resolve() : (Be = ws(), Be);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ve = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(b) {
      return { item: a[b], tile: l.get(b) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(b) {
      const M = (F) => F.id === b || F.m?.some((K) => K.id === b);
      let z = 0;
      for (; ; ) {
        for (; z < a.length; z++) if (M(a[z])) return z;
        if (C) return -1;
        const F = a.length;
        if (await ze(), a.length === F) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(b) {
      _e && (Qr(), ke(!0));
      const M = l.get(b);
      M && (M.classList.add("found"), setTimeout(() => M.classList.remove("found"), ym));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(b) {
      for (Qr(); b >= v && !C; ) {
        const K = v;
        if (await ze(), v === K) break;
      }
      const M = s.find((K) => K.to > b);
      if (!M) return null;
      const z = Math.max(0, (window.innerHeight - M.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + M.top - z)), ke(!0);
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
      xs = b;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(b) {
      const M = D, z = zr(a, b, g);
      let F = b;
      for (; F > 0 && zr(a, F - 1, g) === z; ) F--;
      for (; ; ) {
        const K = rt(F), ce = a.length;
        if (C || F + K.length < ce - El) return { from: F, day: z, items: K };
        if (await ze(), M !== D || a.length === ce) return { from: b, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(b, M) {
      return a.slice(Math.min(b, M), Math.max(b, M) + 1);
    },
    destroy() {
      D++, N = !1, e.removeEventListener("click", Ms), e.removeEventListener("pointerover", Ya), e.removeEventListener("contextmenu", Ua), clearTimeout(at), e.removeEventListener("pointerdown", Ha), window.removeEventListener("pointermove", ea), window.removeEventListener("pointerup", Hr), window.removeEventListener("pointercancel", Hr), window.removeEventListener("scroll", Vt), Es.disconnect(), Wa.disconnect(), clearTimeout(Ka), clearTimeout(V), clearTimeout(ma), cancelAnimationFrame(R), cancelAnimationFrame(O), Jr(), d?.destroy(), cancelAnimationFrame(dr), Tn?.remove();
    }
  };
}
var Rm = /* @__PURE__ */ A('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Ii(e, t) {
  Tt(t, !0);
  let r = J(t, "key", 3, ""), a = J(t, "grouped", 3, ""), s = J(t, "total", 3, null), o = J(t, "triage", 3, !1), l = J(t, "look", 3, "plain"), i = J(t, "tall", 3, ja), c = J(t, "active", 3, !0), u = J(t, "dated", 3, null), d = J(t, "dates", 3, "above"), v = J(t, "excludedDirs", 19, () => []), f = J(t, "selecting", 3, !1), g = J(t, "selectedKeys", 19, () => []), w = J(t, "onActivate", 3, () => {
  }), _ = J(t, "onMenu", 3, null), p = J(t, "onDay", 3, () => {
  }), x = J(t, "onOverride", 3, async () => null), S = J(t, "onExcludeFolder", 3, () => {
  }), P = J(t, "onState", 3, () => {
  }), T = J(t, "onSweepStart", 3, () => {
  }), L = J(t, "onSweepMove", 3, () => {
  }), C = J(t, "onSweepEnd", 3, () => {
  }), H = /* @__PURE__ */ te(null), j = /* @__PURE__ */ te(null), D = /* @__PURE__ */ te(null), O = null, W = "", N = "";
  const $ = /* @__PURE__ */ I(() => new Set(g())), ee = { null: "exclude", exclude: "include", include: "clear" };
  function he(R) {
    const V = R.toLowerCase().startsWith(La.toLowerCase()) ? R.slice(La.length + 1) : R;
    return V.length > 64 ? "…" + V.slice(-64) : V;
  }
  function ve(R) {
    const V = document.createElement("div");
    V.className = "tile-path", R.appendChild(V);
    const fe = document.createElement("button");
    fe.className = "chip", fe.type = "button", R.appendChild(fe);
    const Ae = document.createElement("button");
    Ae.className = "dirchip", Ae.type = "button", Ae.textContent = "Exclude folder", R.appendChild(Ae);
  }
  function le(R, V) {
    const fe = R.querySelector(".tile-path");
    fe && (fe.textContent = V.p ? he(V.p) : "");
    const Ae = R.querySelector(".dirchip");
    if (Ae) {
      const Re = Gc(V.p ?? ""), Z = Re !== "" && Sl(v(), Re);
      Ae.hidden = Re === "", Ae.disabled = Z, Ae.dataset.state = Z ? "exclude" : "none", Ae.title = Z ? `Already excluded: ${Re}` : `Exclude everything in ${Re}, subfolders too`;
    }
    const ke = R.querySelector(".chip");
    ke && (ke.dataset.state = V.o || "none", ke.textContent = V.o === "exclude" ? "Excluded" : V.o === "include" ? "Kept" : "Exclude this file", ke.title = V.o === "exclude" ? "You excluded this file. Click to keep it" : V.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const oe = /* @__PURE__ */ I(() => d() === "off" ? null : u()), me = /* @__PURE__ */ I(() => d() === "beside"), ye = M1();
  let re = !0, be = !1;
  function se() {
    if (re && n(H).clientWidth > 0) {
      const R = Aa(i());
      ye.update(O.itemsBetween(0, 1 / 0), n(H).clientWidth, l(), be, n(oe), n(me), R), re = !1;
    }
    return ye;
  }
  const Se = (R) => c() ? se().dayAt(R) : void 0;
  let Ee = /* @__PURE__ */ te(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function Te() {
    re = !0, n(oe) && requestIdleCallback(() => {
      n(H) && n(oe) && y(Ee, se() && be ? ye.months() : []);
    });
  }
  let Me = null;
  function je(R) {
    const V = R.target.closest(".tile");
    if (!V || R.ctrlKey || R.altKey || R.metaKey) return;
    const fe = Number(V.dataset.index);
    if (R.key === "Tab" && R.shiftKey) {
      n(D).tabIndex = -1, setTimeout(() => n(D).tabIndex = 0);
      return;
    }
    if (R.key === "Enter" || R.key === " " && f()) {
      R.preventDefault(), R.repeat || w()(O.at(fe).item, V, fe, R.shiftKey);
      return;
    }
    const Ae = se().step(fe, R.key, window.innerHeight - n(H).offsetTop, Me);
    Ae && (R.preventDefault(), Me = Ae.goal, Ae.at !== fe && Ie(Ae.at));
  }
  async function Ie(R) {
    xe(R), O.at(R).tile || await O.walkTo(R), O.focus(R);
  }
  function xe(R) {
    const { top: V, height: fe, lead: Ae } = ye.rowOf(R), ke = V - Ae, Re = fe + Ae, Z = f() ? 78 : 14, ge = ke + Re + n(H).offsetTop + Z - window.innerHeight;
    window.scrollY > ke ? window.scrollTo(0, ke) : window.scrollY < ge && window.scrollTo(0, ge);
  }
  function De() {
    O.finishZoom();
    const R = se().firstBelow(window.scrollY);
    R >= 0 && Ie(R);
  }
  function U(R) {
    const V = R.target.closest(".tile"), fe = V && O.at(Number(V.dataset.index)).item;
    if (!fe) return;
    const Ae = fe.d ? Or(fe.d) : "No date";
    V.setAttribute("role", "button"), V.setAttribute("aria-label", fe.n > 1 ? `${Ae}, stack of ${fe.n}` : Ae);
  }
  function Ne() {
    n(D).tabIndex = 0, n(D).addEventListener("focus", De), n(H).addEventListener("keydown", je), n(H).addEventListener("pointerdown", () => Me = null), n(H).addEventListener("focusin", U);
  }
  function Je(R) {
    const V = document.createElement("span");
    V.className = "tick", R.appendChild(V);
  }
  function ot(R, V) {
    R.dataset.selected = n($).has(no(V)) ? "on" : "off";
  }
  function Ge() {
    const R = document.createElement("div");
    R.className = "day", R.setAttribute("role", "heading"), R.setAttribute("aria-level", "2");
    const V = document.createElement("button");
    V.type = "button", V.className = "day-name", V.tabIndex = -1;
    const fe = document.createElement("button");
    return fe.type = "button", fe.className = "day-all", fe.tabIndex = -1, R.append(V, fe), R;
  }
  function Ye(R, V, fe, Ae) {
    const ke = _f(V, fe);
    R.replaceChildren(...["date", "weekday", "month", "year"].map((Re) => {
      const Z = document.createElement("span");
      return Z.className = Re, Z.textContent = ke[Re], Z;
    })), R.classList.toggle("first", fe), R.classList.toggle("leads", Ae);
  }
  function et(R, { day: V, month: fe, w: Ae, beside: ke, leads: Re }, Z) {
    R.classList.toggle("beside", ke === !0);
    const [ge, Pe] = R.children;
    ke ? Ye(ge, V, fe, Re) : ge.replaceChildren(...bf(V, fe, Ae).flatMap(([Xe, tt], lt) => {
      const kt = document.createElement("strong");
      return kt.textContent = Xe, [lt ? " · " : "", kt, tt && " " + tt];
    }));
    const qe = V ? Or(V) : "No date";
    ge.title = f() || !V ? "" : `See only ${qe}`;
    const Be = f() ? Z.filter((Xe) => n($).has(no(Xe))).length : 0, ze = Be ? Be === Z.length ? "all" : "some" : "none";
    Pe.dataset.state = ze, Pe.title = ze === "all" ? "Deselect the whole day" : "Select the whole day", Pe.setAttribute("aria-label", `Select the whole day, ${qe}`), Pe.setAttribute("aria-pressed", ze === "some" ? "mixed" : String(ze === "all"));
  }
  bn(() => (O = Am(n(H), n(j), {
    fetchPage: (R) => t.fetchPage(R),
    thumbHash: Yc,
    average: ch,
    readAhead: !o(),
    sparing: xn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ve : Je,
    fill: o() ? le : ot,
    look: nn(() => l()),
    tall: nn(() => i()),
    order: nn(() => n(oe)),
    beside: nn(() => n(me)),
    makeHead: Ge,
    fillHead: et,
    head: ({ day: R, at: V }, fe) => {
      fe.target.closest(".day-all, .day-name") && p()(R, V);
    },
    laid: Te,
    menu: _() ? (R, V, fe, Ae) => {
      V.preventDefault(), _()(R, fe, Ae, V.clientX, V.clientY);
    } : null,
    onState: (R) => {
      be = R.exhausted ?? be, Te(), P()(R);
    },
    sweepStart: (R, V) => T()(R, V),
    sweepMove: (R) => L()(R),
    sweepEnd: () => C()(),
    activate: async (R, V, fe, Ae) => {
      if (V.target.closest(".dirchip")) {
        S()(R);
        return;
      }
      if (!V.target.closest(".chip")) {
        w()(R, fe, Ae, V.shiftKey);
        return;
      }
      const ke = ee[R.o ?? "null"];
      R.o = await x()(R, ke), le(fe, R);
    }
  }), W = r(), N = a(), O.setSweeping(f()), O.setActive(c()), o() || Ne(), () => O?.destroy())), Ot(() => {
    O?.setSweeping(f());
  }), Ot(() => {
    const R = r(), V = a(), fe = s(), Ae = c(), ke = l(), Re = i(), Z = n(oe), ge = n(me);
    O && (O.setActive(Ae), Ae && (re = !0, R !== W ? (W = R, y(Ee, []), O.setLook(ke, Re), O.reset(Z, ge)) : (O.setLook(ke, Re, Z, ge), V !== N && O.regroup()), N = V, fe !== null && O.setTotal(fe)));
  });
  function st() {
    O?.finishZoom();
  }
  function at(R) {
    return O?.walkTo(R);
  }
  function dt() {
    return O?.refresh();
  }
  function bt(R) {
    return O?.at(R);
  }
  function Oe(R) {
    O?.focus(R);
  }
  async function Ue(R) {
    return await O?.indexOf(R) ?? -1;
  }
  function Qe(R) {
    O?.flash(R);
  }
  function ut(R, V) {
    return O?.itemsBetween(R, V) ?? [];
  }
  async function $e(R) {
    return await O?.dayAround(R) ?? { from: R, day: null, items: [] };
  }
  let We = "";
  Ot(() => {
    const R = v().join(`
`);
    !O || R === We || (We = R, O.refill());
  });
  let gt = null, Mt = !1;
  Ot(() => {
    const R = g(), V = f();
    !O || R === gt && V === Mt || (gt = R, Mt = V, O.refill());
  });
  var jt = {
    finishZoom: st,
    walkTo: at,
    refresh: dt,
    tileAt: bt,
    focusTile: Oe,
    indexOf: Ue,
    flash: Qe,
    itemsBetween: ut,
    dayAround: $e
  }, Y = Rm();
  Dt("resize", dn, () => re = !0);
  var X = Ze(Y);
  {
    var pe = (R) => {
      {
        let V = /* @__PURE__ */ I(() => !c());
        z1(R, {
          dayAt: Se,
          get months() {
            return n(Ee);
          },
          get hidden() {
            return n(V);
          }
        });
      }
    };
    Q(X, (R) => {
      n(oe) && R(pe);
    });
  }
  var Fe = m(X, 2);
  Sn(Fe, (R) => y(D, R), () => n(D));
  var rt = m(Fe, 2);
  let ie;
  var de = h(rt);
  return Sn(de, (R) => y(j, R), () => n(j)), Sn(rt, (R) => y(H, R), () => n(H)), q(() => {
    ue(Fe, "hidden", !c()), ie = He(rt, 1, "canvas", null, ie, { selecting: f() }), ue(rt, "hidden", !c());
  }), k(e, Y), At(jt);
}
const uu = "photos.stack", Di = { on: !0, level: null };
function Pm(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Di };
  }
  return t === null || typeof t != "object" ? { ...Di } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function zm() {
  return Pm(localStorage.getItem(uu));
}
function Fi({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(uu, JSON.stringify(r)), r;
}
function Cm(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function ji(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Om = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Lm = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), Nm = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Im = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Dm = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Fm = /* @__PURE__ */ A('<button type="button" class="pick svelte-1v3p82v"> </button>'), jm = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), Bm = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), qm = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Hm(e, t) {
  Tt(t, !0);
  let r = J(t, "rows", 19, () => []), a = J(t, "rules", 19, () => []), s = J(t, "root", 3, null), o = J(t, "picked", 3, null), l = J(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ I(() => t.screen.rule !== !1);
  function c(w) {
    const _ = t.screen.id === 0 && a().find((p) => p.predicate === w.key)?.term;
    return _ ? Js(_) : t.screen.label ? t.screen.label(w) : w.key;
  }
  const u = /* @__PURE__ */ I(() => new Map(r().map((w) => [
    w.key,
    t.screen.rule === !1 ? null : Xc(a(), t.screen.toRule(w, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Zn(), f = Ze(v);
  {
    var g = (w) => {
      var _ = qm(), p = h(_), x = h(p), S = h(x);
      {
        var P = (D) => {
          var O = Om();
          k(D, O);
        };
        Q(S, (D) => {
          n(i) && D(P);
        });
      }
      var T = m(S), L = h(T), C = m(T, 3);
      {
        var H = (D) => {
          var O = Lm(), W = h(O);
          q(() => B(W, t.screen.heading[1])), k(D, O);
        };
        Q(C, (D) => {
          t.screen.heading[1] && D(H);
        });
      }
      var j = m(p);
      vt(j, 21, r, ar, (D, O, W) => {
        const N = /* @__PURE__ */ I(() => n(u).get(n(O).key));
        var $ = Bm();
        let ee;
        var he = h($);
        {
          var ve = (xe) => {
            const De = /* @__PURE__ */ I(() => l().has(n(O).key));
            var U = Im(), Ne = h(U);
            let Je;
            var ot = h(Ne);
            {
              var Ge = (Ye) => {
                var et = Nm();
                k(Ye, et);
              };
              Q(ot, (Ye) => {
                n(De) && Ye(Ge);
              });
            }
            q(
              (Ye) => {
                Je = He(Ne, 1, "check svelte-1v3p82v", null, Je, { on: n(De) }), ue(Ne, "aria-checked", n(De)), ue(Ne, "aria-label", `Tick ${Ye ?? ""}`);
              },
              [() => c(n(O))]
            ), G("click", Ne, (Ye) => {
              Ye.stopPropagation(), t.oncheck(n(O), W, Ye.shiftKey);
            }), k(xe, U);
          };
          Q(he, (xe) => {
            n(i) && xe(ve);
          });
        }
        var le = m(he), oe = h(le), me = h(oe);
        {
          var ye = (xe) => {
            var De = Dm(), U = h(De);
            q(() => {
              ue(De, "aria-label", d[n(N)]), ue(U, "d", n(N) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), k(xe, De);
          };
          Q(me, (xe) => {
            n(N) && xe(ye);
          });
        }
        var re = m(oe, 2);
        {
          var be = (xe) => {
            var De = Fm(), U = h(De);
            q(
              (Ne) => {
                ue(De, "aria-pressed", o() === n(O).key), B(U, Ne);
              },
              [() => c(n(O))]
            ), k(xe, De);
          }, se = (xe) => {
            var De = fn();
            q((U) => B(De, U), [() => c(n(O))]), k(xe, De);
          };
          Q(re, (xe) => {
            t.screen.sheet !== !1 ? xe(be) : xe(se, -1);
          });
        }
        var Se = m(le), Ee = h(Se), Te = m(Se), Me = h(Te), je = m(Te);
        {
          var Ie = (xe) => {
            var De = jm(), U = h(De);
            q(() => B(U, n(O).detail ?? "")), k(xe, De);
          };
          Q(je, (xe) => {
            t.screen.heading[1] && xe(Ie);
          });
        }
        q(
          (xe, De) => {
            ee = He($, 1, "svelte-1v3p82v", null, ee, {
              picked: o() === n(O).key,
              clickable: t.screen.sheet !== !1
            }), He(oe, 1, `mark ${n(N) ?? "" ?? ""}`, "svelte-1v3p82v"), ue(oe, "title", d[n(N)] ?? ""), B(Ee, xe), B(Me, De);
          },
          [() => _t(n(O).paths), () => Hn(n(O).bytes)]
        ), G("click", $, () => t.onpick(n(O))), k(D, $);
      }), q(() => B(L, t.screen.heading[0] ?? "")), k(w, _);
    };
    Q(f, (w) => {
      r().length && w(g);
    });
  }
  k(e, v), At();
}
Lt(["click"]);
var Ym = /* @__PURE__ */ Dn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Um = /* @__PURE__ */ A('<button class="menu svelte-1q6vvua"> </button>'), Km = /* @__PURE__ */ A('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Wm = /* @__PURE__ */ A('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Bi(e, t) {
  Tt(t, !0);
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
  var u = Wm();
  let d;
  var v = h(u);
  {
    var f = (P) => {
      var T = Ym();
      k(P, T);
    };
    Q(v, (P) => {
      r() && P(f);
    });
  }
  var g = m(v, 2), w = h(g), _ = m(g, 2);
  {
    var p = (P) => {
      var T = Um(), L = h(T);
      q(() => B(L, a().label)), G("click", T, () => {
        a().run(), s()();
      }), k(P, T);
    };
    Q(_, (P) => {
      a() && P(p);
    });
  }
  var x = m(_, 2);
  {
    var S = (P) => {
      var T = Km();
      G("click", T, () => s()()), k(P, T);
    };
    Q(x, (P) => {
      r() && P(S);
    });
  }
  an(u, (P) => sn?.(P)), q(() => {
    d = He(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), B(w, t.text);
  }), Dt("pointerenter", u, i), Dt("pointerleave", u, c), G("focusin", u, i), G("focusout", u, c), cr(1, u, () => Zs, () => ({ duration: 180 })), cr(2, u, () => Zs, () => ({ duration: 120 })), k(e, u), At();
}
Lt(["focusin", "focusout", "click"]);
var Gm = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Xm = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"><!></button>'), Vm = /* @__PURE__ */ A('<span class="twisty svelte-pucy57"></span>'), Zm = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), Jm = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), Qm = /* @__PURE__ */ A('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), $m = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), e0 = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), t0 = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), n0 = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), r0 = /* @__PURE__ */ A('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function a0(e, t) {
  Tt(t, !0);
  let r = J(t, "version", 3, 0), a = J(t, "excludedDirs", 19, () => []), s = J(t, "picked", 3, null), o = J(t, "busy", 3, !1), l = /* @__PURE__ */ te(Ct(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ te(Ct(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ te(Ct(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ te(Ct(/* @__PURE__ */ new Set()));
  async function d(x) {
    y(c, new Set(n(c)).add(x), !0);
    const S = await t.onload(x), P = new Map(n(l)), T = new Set(n(u));
    S ? (P.set(x, S), T.delete(x)) : T.add(x), y(l, P, !0), y(u, T, !0), y(c, new Set([...n(c)].filter((L) => L !== x)), !0);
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
    const x = [], S = (C, H, j, D, O, W) => {
      const N = n(l).get(C), $ = n(i).has(C);
      if (x.push({
        key: C,
        name: H,
        depth: j,
        paths: D,
        bytes: O,
        deeper: W,
        expanded: $,
        here: N?.here ?? null,
        truncated: !!N?.truncated,
        loading: n(c).has(C),
        failed: n(u).has(C),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Sl(a(), C)
      }), !(!$ || !N))
        for (const ee of N.children)
          S(ee.path, ee.name, j + 1, ee.paths, ee.bytes, ee.deeper);
    }, P = n(l).get(t.root), T = P ? P.children.reduce((C, H) => C + H.paths, 0) + P.here.paths : 0, L = P ? P.children.reduce((C, H) => C + H.bytes, 0) + P.here.bytes : 0;
    return S(t.root, t.root, 0, T, L, !0), x;
  }), w = 8;
  var _ = r0(), p = m(h(_), 2);
  vt(p, 17, () => n(g), (x) => x.key, (x, S) => {
    var P = n0(), T = Ze(P);
    let L;
    var C = h(T);
    let H;
    var j = m(C, 2);
    {
      var D = (Te) => {
        var Me = Xm(), je = h(Me);
        {
          var Ie = (De) => {
            var U = fn("…");
            k(De, U);
          }, xe = (De) => {
            var U = Gm(), Ne = h(U);
            q(() => ue(Ne, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(De, U);
          };
          Q(je, (De) => {
            n(S).loading ? De(Ie) : De(xe, -1);
          });
        }
        q(() => {
          ue(Me, "aria-expanded", n(S).expanded), ue(Me, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), ue(Me, "title", n(S).expanded ? "Close" : "Open");
        }), G("click", Me, () => v(n(S).key)), k(Te, Me);
      }, O = (Te) => {
        var Me = Vm();
        k(Te, Me);
      };
      Q(j, (Te) => {
        n(S).deeper ? Te(D) : Te(O, -1);
      });
    }
    var W = m(j, 2);
    {
      var N = (Te) => {
        var Me = Zm(), je = h(Me);
        q(() => B(je, n(S).key)), k(Te, Me);
      }, $ = (Te) => {
        var Me = Jm(), je = h(Me);
        q(() => {
          ue(Me, "title", `Show the kept files in ${n(S).key ?? ""}`), B(je, n(S).name);
        }), G("click", Me, () => t.onpick(n(S))), k(Te, Me);
      };
      Q(W, (Te) => {
        n(S).depth === 0 ? Te(N) : Te($, -1);
      });
    }
    var ee = m(W, 2), he = h(ee), ve = m(ee, 2), le = h(ve), oe = m(ve, 2), me = h(oe);
    {
      var ye = (Te) => {
        var Me = Qm();
        q(() => {
          Me.disabled = o() || n(S).excluded, ue(Me, "aria-label", `Exclude ${n(S).name ?? ""}`), ue(Me, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), G("click", Me, () => t.onexclude(n(S))), k(Te, Me);
      };
      Q(me, (Te) => {
        n(S).depth > 0 && Te(ye);
      });
    }
    var re = m(T, 2);
    {
      var be = (Te) => {
        var Me = $m();
        let je;
        q((Ie) => je = Nt(Me, "", je, Ie), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
          })
        ]), k(Te, Me);
      }, se = (Te) => {
        var Me = e0();
        let je;
        var Ie = h(Me);
        q(
          (xe, De, U) => {
            je = Nt(Me, "", je, xe), B(Ie, `${De ?? ""} files directly inside · ${U ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
            }),
            () => _t(n(S).here.paths),
            () => Hn(n(S).here.bytes)
          ]
        ), k(Te, Me);
      };
      Q(re, (Te) => {
        n(S).expanded && n(S).failed ? Te(be) : n(S).expanded && n(S).here && n(S).here.paths > 0 && Te(se, 1);
      });
    }
    var Se = m(re, 2);
    {
      var Ee = (Te) => {
        var Me = t0();
        let je;
        q((Ie) => je = Nt(Me, "", je, Ie), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
          })
        ]), k(Te, Me);
      };
      Q(Se, (Te) => {
        n(S).truncated && Te(Ee);
      });
    }
    q(
      (Te, Me, je) => {
        L = He(T, 1, "row svelte-pucy57", null, L, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), H = Nt(C, "", H, Te), B(he, Me), B(le, je);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, w) * 11}px` }),
        () => _t(n(S).paths),
        () => Hn(n(S).bytes)
      ]
    ), k(x, P);
  }), k(e, _), At();
}
Lt(["click"]);
var s0 = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), o0 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), l0 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), i0 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), c0 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), u0 = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), d0 = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), f0 = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function h0(e, t) {
  Tt(t, !0);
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
        ["headerSide", "Sides", 0, (N) => Math.floor(N / 2), 1],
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
  let i = /* @__PURE__ */ te(Ct(Ef())), c = /* @__PURE__ */ te(!0), u = /* @__PURE__ */ te(!1), d = /* @__PURE__ */ te(Ct(xl())), v = /* @__PURE__ */ te(Ct(window.innerWidth));
  const f = (N) => n(d) === "light" ? N.light : N.dark, g = (N) => N in aa ? aa : Pr, w = (N) => `rgba(${N.r}, ${N.g}, ${N.b}, ${N.a})`, _ = /* @__PURE__ */ I(() => JSON.stringify(n(i), null, 2));
  bn(() => {
    const N = localStorage.getItem(r);
    if (N)
      try {
        y(i, yo(JSON.parse(N)), !0);
        return;
      } catch {
      }
    bl();
  });
  function p(N) {
    y(i, yo({ ...n(i), ...N }), !0), localStorage.setItem(r, JSON.stringify(n(i))), y(u, !1);
  }
  function x(N) {
    y(i, yo(N), !0), localStorage.setItem(r, JSON.stringify(n(i))), y(u, !1);
  }
  function S(N) {
    p({ [N]: g(N)[N] });
  }
  function P() {
    y(d, kl(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function T() {
    await navigator.clipboard.writeText(n(_)), y(u, !0);
  }
  var L = f0();
  let C;
  var H = h(L), j = m(h(H), 4), D = h(j), O = m(H, 2);
  {
    var W = (N) => {
      var $ = d0();
      {
        const Je = (Ge, Ye = Et, et = Et, st = Et) => {
          var at = s0();
          let dt;
          q(() => {
            dt = He(at, 1, "undo svelte-1hh0fwb", null, dt, { idle: !et() }), ue(at, "aria-label", `Reset ${Ye() ?? ""}`);
          }), G("click", at, function(...bt) {
            st()?.apply(this, bt);
          }), k(Ge, at);
        };
        var ee = m(h($), 2);
        vt(ee, 17, () => a, ar, (Ge, Ye) => {
          var et = l0(), st = h(et), at = h(st), dt = m(st, 2), bt = h(dt), Oe = m(dt, 2);
          vt(Oe, 17, () => n(Ye).rows, ar, (Ue, Qe) => {
            var ut = /* @__PURE__ */ I(() => ca(n(Qe), 5));
            let $e = () => n(ut)[0], We = () => n(ut)[1], gt = () => n(ut)[2], Mt = () => n(ut)[3], jt = () => n(ut)[4];
            const Y = /* @__PURE__ */ I(() => n(i)[$e()] !== g($e())[$e()]), X = /* @__PURE__ */ I(() => typeof Mt() == "function" ? Mt()(n(v)) : Mt());
            var pe = o0();
            let Fe;
            var rt = h(pe), ie = h(rt), de = m(rt, 2), R = m(de, 2), V = m(R, 2);
            Je(V, We, () => n(Y), () => () => S($e())), q(() => {
              Fe = He(pe, 1, "row svelte-1hh0fwb", null, Fe, { moved: n(Y) }), B(ie, We()), ue(de, "min", gt()), ue(de, "max", n(X)), ue(de, "step", jt()), ue(de, "aria-label", We()), Rr(de, n(i)[$e()]), ue(R, "min", gt()), ue(R, "max", n(X)), ue(R, "step", jt()), ue(R, "aria-label", `${We() ?? ""} value`), Rr(R, n(i)[$e()]);
            }), G("input", de, (fe) => p({ [$e()]: Number(fe.currentTarget.value) })), G("input", R, (fe) => p({ [$e()]: Number(fe.currentTarget.value) })), k(Ue, pe);
          }), q(() => {
            B(at, n(Ye).title), B(bt, n(Ye).note);
          }), k(Ge, et);
        });
        var he = m(ee, 2), ve = h(he), le = m(he, 2), oe = h(le), me = m(le, 2);
        vt(me, 17, () => Mf, ar, (Ge, Ye) => {
          const et = /* @__PURE__ */ I(() => f(n(Ye))), st = /* @__PURE__ */ I(() => n(i)[n(et)]), at = /* @__PURE__ */ I(() => n(Ye).base[n(et)]);
          var dt = c0(), bt = h(dt), Oe = h(bt), Ue = m(Oe), Qe = h(Ue), ut = m(bt, 2), $e = h(ut), We = m(ut, 2);
          vt(We, 17, () => o, ar, (Y, X) => {
            var pe = /* @__PURE__ */ I(() => ca(n(X), 3));
            let Fe = () => n(pe)[0], rt = () => n(pe)[1], ie = () => n(pe)[2];
            const de = /* @__PURE__ */ I(() => n(st)[Fe()] !== n(at)[Fe()]);
            var R = i0();
            let V;
            var fe = h(R), Ae = h(fe), ke = m(fe, 2), Re = m(ke, 2), Z = m(Re, 2);
            Je(Z, rt, () => n(de), () => () => p({
              [n(et)]: { ...n(st), [Fe()]: n(at)[Fe()] }
            })), q(() => {
              V = He(R, 1, "row svelte-1hh0fwb", null, V, { moved: n(de) }), B(Ae, rt()), ue(ke, "max", ie()), ue(ke, "step", ie() === 1 ? 0.01 : 1), ue(ke, "aria-label", `${n(d) ?? ""} ${s[n(Ye).dark].title ?? ""} ${rt() ?? ""}`), Rr(ke, n(st)[Fe()]), ue(Re, "max", ie()), ue(Re, "step", ie() === 1 ? 0.01 : 1), ue(Re, "aria-label", `${n(d) ?? ""} ${s[n(Ye).dark].title ?? ""} ${rt() ?? ""} value`), Rr(Re, n(st)[Fe()]);
            }), G("input", ke, (ge) => p({
              [n(et)]: {
                ...n(st),
                [Fe()]: Number(ge.currentTarget.value)
              }
            })), G("input", Re, (ge) => p({
              [n(et)]: {
                ...n(st),
                [Fe()]: Number(ge.currentTarget.value)
              }
            })), k(Y, R);
          });
          var gt = m(We, 2);
          let Mt;
          var jt = h(gt);
          q(
            (Y, X) => {
              B(Oe, `${s[n(Ye).dark].title ?? ""} `), B(Qe, n(d)), B($e, s[n(Ye).dark].note), Mt = Nt(gt, "", Mt, Y), B(jt, X);
            },
            [
              () => ({ background: w(n(st)) }),
              () => w(n(st))
            ]
          ), k(Ge, dt);
        });
        var ye = m(me, 2), re = m(h(ye), 4);
        let ot;
        var be = h(re), se = h(be), Se = m(be, 2);
        Je(Se, () => "Blur at the edge", () => n(i).blurEdge !== aa.blurEdge, () => () => S("blurEdge"));
        var Ee = m(ye, 2), Te = m(h(Ee), 4);
        vt(Te, 21, () => l, ar, (Ge, Ye) => {
          var et = /* @__PURE__ */ I(() => ca(n(Ye), 2));
          let st = () => n(et)[0], at = () => n(et)[1];
          var dt = u0(), bt = h(dt), Oe = h(bt), Ue = m(bt);
          q(() => {
            B(Oe, st()), B(Ue, ` — ${at() ?? ""}`);
          }), k(Ge, dt);
        });
        var Me = m(Ee, 2), je = m(h(Me), 4), Ie = h(je), xe = m(Ie, 2), De = m(xe, 2), U = h(De), Ne = m(je, 2);
        q(() => {
          B(ve, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), B(oe, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), ot = He(re, 1, "row toggle svelte-1hh0fwb", null, ot, { moved: n(i).blurEdge !== aa.blurEdge }), af(se, n(i).blurEdge), B(U, n(u) ? "Copied" : "Copy"), Rr(Ne, n(_));
        }), G("click", le, P), G("change", se, (Ge) => p({ blurEdge: Ge.currentTarget.checked })), G("click", Ie, () => x(Pr)), G("click", xe, () => x(aa)), G("click", De, T);
      }
      k(N, $);
    };
    Q(O, (N) => {
      n(c) && N(W);
    });
  }
  q(() => {
    C = He(L, 1, "tuner svelte-1hh0fwb", null, C, { folded: !n(c) }), ue(j, "title", n(c) ? "Fold away" : "Open"), B(D, n(c) ? "–" : "+");
  }), Oc("innerWidth", (N) => y(v, N, !0)), G("click", j, () => y(c, !n(c))), k(e, L), At();
}
Lt(["click", "input", "change"]);
function Lo(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var v0 = /* @__PURE__ */ A('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), g0 = /* @__PURE__ */ A('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), p0 = /* @__PURE__ */ A('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), m0 = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), _0 = /* @__PURE__ */ A("<h2> </h2>"), b0 = /* @__PURE__ */ A('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), w0 = /* @__PURE__ */ A('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), y0 = /* @__PURE__ */ A('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), x0 = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div>'), k0 = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">Loading…</div>'), S0 = /* @__PURE__ */ A("<!> <!> <!>", 1), M0 = /* @__PURE__ */ A('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), E0 = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), T0 = /* @__PURE__ */ A(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), A0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), R0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), P0 = /* @__PURE__ */ A('<div class="empty svelte-1n46o8q"><!></div>'), z0 = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), C0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), O0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), L0 = /* @__PURE__ */ A('<button class="svelte-1n46o8q">Add photos</button>'), N0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), I0 = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), D0 = /* @__PURE__ */ A('<button class="signout svelte-1n46o8q">Sign out</button>'), F0 = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function j0(e, t) {
  Tt(t, !0);
  const r = location.pathname === "/tune", a = new pv("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ I(() => a.current ? _p : Bg);
  let o = /* @__PURE__ */ te("grid"), l = /* @__PURE__ */ te(0), i = /* @__PURE__ */ te(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ te(Ct([])), u = /* @__PURE__ */ te(null), d = /* @__PURE__ */ te(null), v = /* @__PURE__ */ te(Ct(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ te(null), g = /* @__PURE__ */ te(null), w = /* @__PURE__ */ te(null), _ = /* @__PURE__ */ te(null), p = /* @__PURE__ */ te(null), x = /* @__PURE__ */ te(!1), S = /* @__PURE__ */ te(!1), P = /* @__PURE__ */ te(!1), T = /* @__PURE__ */ te(!1), L = /* @__PURE__ */ te(Ct({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), C = /* @__PURE__ */ te(null), H = /* @__PURE__ */ te(null), j = /* @__PURE__ */ te(null), D = /* @__PURE__ */ te(0), O = /* @__PURE__ */ te(null), W = /* @__PURE__ */ te(Ct({})), N = /* @__PURE__ */ te("newest");
  const $ = /* @__PURE__ */ I(() => n(N) === "newest" || n(N) === "oldest");
  let ee = /* @__PURE__ */ te(Ct(
    Fv()
    // how much each style counts in Best photos, remembered too
  ));
  const he = /* @__PURE__ */ I(() => n(O)?.mix?.sorts.includes(n(N)) ? n(O).mix.groups : null);
  let ve = /* @__PURE__ */ te(Ct(
    wf()
    // "above" their days, "beside" them, or "off"
  )), le = /* @__PURE__ */ te(Ct(zm())), oe = /* @__PURE__ */ te(Ct(
    vg()
    // how large the photographs are drawn, remembered too
  )), me = /* @__PURE__ */ te(null), ye = /* @__PURE__ */ te(null), re = /* @__PURE__ */ te(null), be = /* @__PURE__ */ te(null), se = /* @__PURE__ */ te(Ct({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Se = /* @__PURE__ */ I(() => n(re) ? n(be) : n(ye)), Ee = /* @__PURE__ */ I(() => n(re) ? n(se) : n(L)), Te = /* @__PURE__ */ I(() => n(o) === "grid" && !n(re) && n(L).total === null ? n(H) : null);
  let Me = /* @__PURE__ */ te(null), je = /* @__PURE__ */ te(!1), Ie = /* @__PURE__ */ te(Ct([])), xe = /* @__PURE__ */ te(null), De = null;
  const U = /* @__PURE__ */ I(() => ti[n(l)]), Ne = /* @__PURE__ */ I(() => n(U).table !== !1), Je = /* @__PURE__ */ I(() => n(Ne) || n(U).tree === !0), ot = /* @__PURE__ */ I(() => n(U).sheet !== !1 && (n(d) !== null || !n(Je))), Ge = /* @__PURE__ */ I(() => ({
    sort: n(N),
    ...n(he) && { mix: Iv(Nv(n(ee), n(he))) },
    ...Object.fromEntries(Object.entries(n(W)).filter(([, E]) => E.length > 0))
  })), Ye = /* @__PURE__ */ I(() => ({ ...n(Ge), ...ji(n(le)) })), et = /* @__PURE__ */ I(() => n(W).kind?.length ? { kind: n(W).kind } : {}), st = /* @__PURE__ */ I(() => ({ sort: "oldest", day: n(re)?.day, ...n(et) })), at = /* @__PURE__ */ I(() => ({ ...n(st), ...ji(n(le)) })), dt = /* @__PURE__ */ I(() => n(le).on ? "deck" : "plain"), bt = /* @__PURE__ */ I(() => n(Ie).map((E) => E.key)), Oe = /* @__PURE__ */ I(() => x1(n(Ie))), Ue = /* @__PURE__ */ I(() => iu(n(le)));
  Ot(() => {
    n(Ue), nn(() => {
      y(Ie, [], !0), n(
        j
        // it would bring back stacks that are gone
      )?.undo && y(j, null);
    });
  }), Ot(() => {
    n(Ye), nn(() => {
      y(xe, null);
    });
  });
  const Qe = (E) => n(o) === "grid" ? `grid:${JSON.stringify(E)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, ut = /* @__PURE__ */ I(() => Qe(n(Ge))), $e = /* @__PURE__ */ I(() => Qe(n(Ye))), We = /* @__PURE__ */ I(() => n(U).rule === !1 || n(v).size === 0 ? [] : n(c).filter((E) => n(v).has(E.key)).map((E) => n(U).toRule(E, n(i))).filter((E) => E && Xc(n(g)?.rules ?? [], E) !== "exclude")), gt = /* @__PURE__ */ I(() => (n(g)?.rules ?? []).filter((E) => E.decision === "exclude" && E.term?.column === "dir_under").map((E) => String(E.term.value).replace(/[\\/]+$/, "").toLowerCase())), Mt = ff();
  function jt(E, ne = null) {
    const { text: Ce, again: ct, soon: xt } = yp(E, xn);
    if (xn && ne && ct && n(o) === "grid" && !n(re) && n(L).total === null) {
      const Kt = String(E).includes("/api/") ? "Your photos did not load" : Ce;
      y(
        H,
        {
          text: Kt,
          soon: xt,
          retries: new Set(n(H)?.retries).add(ne)
        },
        !0
      );
      return;
    }
    const Zt = new Set(n(C)?.retries);
    ne && ct && Zt.add(ne), y(C, { text: Ce, retries: Zt }, !0);
  }
  function Y() {
    const { retries: E } = n(C);
    y(C, null);
    for (const ne of E) ne();
  }
  function X() {
    for (const E of n(H).retries) E();
  }
  Ot(() => {
    if (!n(Te)?.soon) return;
    const E = setInterval(() => document.hidden || X(), 2e4);
    return () => clearInterval(E);
  });
  async function pe(E, ne = null) {
    try {
      return n(C)?.retries.size || y(C, null), await E();
    } catch (Ce) {
      return jt(Ce, ne), null;
    }
  }
  function Fe(E, { undo: ne = null } = {}) {
    y(j, { text: E, undo: ne }, !0);
  }
  const rt = () => n(Se)?.refresh();
  async function ie(E) {
    const ne = await E;
    return n(C)?.retries.has(rt) && y(C, null), ne;
  }
  function de({ error: E, ...ne }) {
    return E && jt(E, rt), ne;
  }
  const R = Lc(
    () => {
      y(S, !0), pe(async () => {
        const E = n(d), ne = E?.at === "end" || E?.at === void 0 ? void 0 : 0, { stale: Ce, value: ct } = await Mt(() => Yt.counts(E, ne));
        Ce || (y(g, ct, !0), y(w, E, !0));
      }).finally(() => {
        y(S, !1);
      });
    },
    220
  );
  async function V() {
    y(_, "loading");
    const E = await pe(() => Yt.files());
    y(_, E, !0), y(x, !1), y(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function fe(E = !1) {
    if (n(o) !== "triage" || !n(Ne)) {
      y(c, [], !0);
      return;
    }
    y(T, !0);
    const ne = n(U).name === "source_folder" && n(i) ? { root: n(i) } : {};
    E && (ne.live = "1");
    const Ce = await pe(() => Yt.screen(n(U).name, ne));
    y(c, Ce?.rows ?? [], !0), y(T, !1);
  }
  let Ae = !1;
  Ot(() => {
    n(l), n(o), nn(() => {
      y(u, null), y(d, null), y(i, null), Pe(), n(o) === "triage" && (fe(), R.now(), Ae || (Ae = !0, V()));
    });
  }), Ot(() => {
    n(i), nn(() => {
      n(o) === "triage" && (Pe(), fe());
    });
  });
  async function ke() {
    await pe(
      async () => {
        y(O, await Yt.facets(), !0);
      },
      ke
    );
  }
  bn(ke), Ot(() => {
    if (!n(O)) return;
    const E = n(O).stacking?.levels ?? [];
    nn(() => {
      const ne = Cm(n(le), E);
      ne !== n(le) && y(le, Fi(ne), !0);
    });
  });
  function Re(E, ne) {
    y(W, { ...n(W), [E]: ne }, !0);
  }
  function Z(E) {
    if (n(U).sheet !== !1) {
      if (n(U).drill && !n(i)) {
        y(u, E.key, !0), y(
          d,
          {
            ...n(U).toRule(E, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), y(i, E.key, !0), R();
        return;
      }
      y(u, E.key, !0), y(
        d,
        {
          ...n(U).toRule(E, n(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), R();
    }
  }
  function ge(E, ne, Ce) {
    const ct = new Set(n(v)), xt = !ct.has(E.key), Zt = Ce && n(f) !== null ? n(c).findIndex((ft) => ft.key === n(f)) : -1, [Kt, It] = Zt < 0 ? [ne, ne] : Zt < ne ? [Zt, ne] : [ne, Zt];
    for (let ft = Kt; ft <= It; ft++)
      xt ? ct.add(n(c)[ft].key) : ct.delete(n(c)[ft].key);
    y(v, ct, !0), y(f, E.key, !0);
  }
  function Pe() {
    y(v, /* @__PURE__ */ new Set(), !0), y(f, null);
  }
  function qe(E) {
    y(d, E, !0), y(
      u,
      null
      // it no longer corresponds to a row
    ), R();
  }
  function Be(E = !1) {
    y(d, null), y(u, null), E && y(i, null), R.now();
  }
  async function ze() {
    y(
      x,
      !0
      // the distinct-content number now says so on its face
    ), wd(D), await fe(), R.now();
  }
  async function Xe() {
    if (!n(d)) return;
    y(P, !0);
    const E = n(d).at === "end" ? void 0 : 0, ne = await pe(() => Yt.addRule(
      {
        column: n(d).column,
        op: n(d).op,
        value: n(d).value,
        decision: n(d).decision ?? "exclude",
        note: `screen ${n(U).id} ${n(U).title}`
      },
      E
    ));
    y(P, !1), ne && (y(d, null), y(u, null), await ze());
  }
  async function tt() {
    const E = n(We);
    if (!E.length) {
      Pe();
      return;
    }
    y(P, !0);
    for (const ne of E)
      if (!await pe(() => Yt.addRule({
        column: ne.column,
        op: ne.op,
        value: ne.value,
        decision: "exclude",
        note: `screen ${n(U).id} ${n(U).title}`
      }))) break;
    y(P, !1), Pe(), y(d, null), y(u, null), await ze();
  }
  async function lt(E) {
    if (!E || Sl(n(gt), E)) return;
    y(P, !0);
    const ne = await pe(() => Yt.addRule({
      column: "dir_under",
      op: "=",
      value: E,
      decision: "exclude",
      note: `screen ${n(U).id} ${n(U).title}`
    }));
    y(P, !1), ne && await ze();
  }
  const kt = (E) => lt(Gc(E.p ?? "")), pt = (E) => lt(E.key);
  async function mt(E) {
    y(P, !0), await pe(() => Yt.deleteRule(E.id)), y(P, !1), await ze();
  }
  async function Rt(E, ne) {
    y(P, !0), await pe(() => Yt.moveRule(E.id, ne)), y(P, !1), await ze();
  }
  async function Ut() {
    await pe(async () => {
      y(O, await Yt.facets(), !0);
    });
  }
  async function en(E, ne) {
    const Ce = await pe(() => Yt.override(E.s, ne));
    return Ce ? (y(x, !0), R(), Ce.decision) : E.o ?? null;
  }
  async function Ft(E) {
    if (n(o) !== "grid") return Yt.page(n(d), E);
    const ne = n($e), Ce = E ? 1e3 : 200, ct = await ie(Yt.photos({ limit: Ce, ...n(Ye), ...E || {} }));
    return n(Ie).length && ne === n($e) && y(Ie, w1(n(Ie), ct.photos.map(ya)), !0), ct;
  }
  const Vt = (E) => E.m ?? [{ id: E.id, s: E.s, w: E.w, h: E.h }];
  function ae(E, ne, Ce, ct = !1) {
    if (n(o) === "grid") {
      if (n(je) && !n(re)) {
        if (ct && n(xe) !== null) {
          const xt = n(ye)?.itemsBetween(n(xe), Ce) ?? [];
          y(Ie, Ro(n(Ie), xt.map(ya), !Ke(E)), !0);
        } else
          y(Ie, gi(n(Ie), ya(E)), !0);
        y(xe, Ce, !0);
        return;
      }
      Le(E, ne, Ce);
      return;
    }
    pe(() => Yt.revealOrigin(E.id));
  }
  function Le(E, ne, Ce) {
    y(
      me,
      {
        name: E.k ?? null,
        frames: Vt(E),
        cover: E.id,
        origin: ne && Em(ne),
        prints: ne ? Tm(ne) : /* @__PURE__ */ new Map(),
        at: Ce,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Ke = (E) => n(Ie).some((ne) => ne.key === no(E));
  function ht(E, ne) {
    De = {
      from: n(Ie),
      adding: E === null || !Ke(E)
    }, ne !== null && y(xe, ne, !0);
  }
  function _e(E) {
    y(Ie, Ro(De.from, E.map(ya), De.adding), !0);
  }
  function qt() {
    De = null;
  }
  function Wt() {
    y(Ie, [], !0), y(xe, null);
  }
  function Gt() {
    const E = n(Ie);
    Wt(), !(E.length < 2) && Fe("Selection cleared", {
      undo: () => {
        y(je, !0), y(Ie, E, !0);
      }
    });
  }
  function Mn(E, ne) {
    y(je, !0), y(Ie, gi(n(Ie), ya(E)), !0), y(xe, ne, !0);
  }
  async function Cn(E, ne = !1) {
    const Ce = n($e), { from: ct, items: xt } = await n(ye)?.dayAround(E) ?? { from: E, items: [] };
    !xt.length || Ce !== n($e) || (y(je, !0), y(Ie, Ro(n(Ie), xt.map(ya), ne || !xt.every(Ke)), !0), y(xe, ct, !0));
  }
  function jr(E, ne) {
    n(je) ? Cn(ne) : E && qr({ day: E }, ne);
  }
  const wn = /* @__PURE__ */ I(() => n(me) !== null && Lo(n(me).at, -1, n(Ee).count, n(Ee).exhausted) !== null), tn = /* @__PURE__ */ I(() => n(me) !== null && Lo(n(me).at, 1, n(Ee).count, n(Ee).exhausted) !== null), ur = 120;
  let er = !1, Zr = 0;
  async function Ba(E, ne = !1) {
    const Ce = performance.now();
    if (!n(me) || er || ne && Ce - Zr < ur) return;
    const ct = Lo(n(me).at, E, n(Ee).count, n(Ee).exhausted);
    if (ct !== null) {
      Zr = Ce, er = !0;
      try {
        const xt = await n(Se)?.walkTo(ct);
        if (!xt || !n(me)) return;
        Le(xt.item, xt.tile, ct), n(me).still = !0;
      } finally {
        er = !1;
      }
    }
  }
  Ot(() => {
    const E = n(me)?.at;
    if (E === void 0 || xn && !n(me).still) return;
    const ne = setTimeout(
      () => {
        for (const Ce of [E + 1, E - 1]) {
          const ct = Ce >= 0 && Ce < n(Ee).count ? n(Se)?.tileAt(Ce)?.item : null;
          ct && !(xn && ct.m) && (new Image().src = to(ct.s));
        }
      },
      200
    );
    return () => clearTimeout(ne);
  });
  async function qa() {
    const E = n(me)?.at ?? null;
    y(me, null), await Xr(), E !== null && n(Se)?.focusTile(E);
  }
  function tr(E) {
    pe(() => Yt.revealPhoto(E.id));
  }
  let En = /* @__PURE__ */ te(!1);
  async function Br(E) {
    if (n(En)) return !1;
    y(En, !0);
    try {
      return await pe(async () => (await Yt.fixStack(E), !0)) ? (n(
        re
        // hidden, so it waits until it is shown
      ) && n(ye)?.refresh(), await n(Se)?.refresh(), !0) : !1;
    } finally {
      y(En, !1);
    }
  }
  async function Jr(E, ne) {
    const { frames: Ce, cover: ct, taken: xt } = n(me), Zt = E === "cover" ? Ep(Ce, ne) : E === "remove" ? Tp(ne) : Ap(Ce, xt);
    if (!await Br(Zt) || (Fe(E === "reset" && Ce.length === 1 ? "Put back in its stack" : bs[E]), !n(me))) return;
    const Kt = E === "remove" ? Ce.filter((On) => On.id !== ne.id) : Ce, It = E === "cover" ? ne : Kt.find((On) => On.id === ct) ?? Kt[0], ft = await n(Se)?.indexOf(It.id) ?? -1;
    if (!n(me)) return;
    if (ft < 0) {
      y(me, null);
      return;
    }
    const { item: yn, tile: Yn } = n(Se).tileAt(ft);
    Le(yn, Yn, ft), n(me).still = !0, n(me).taken = E === "remove" ? [...xt, ne.s] : E === "reset" ? [] : xt;
  }
  const bs = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Qr() {
    const [E] = n(Ie)[0].ids, { photos: ne } = n(Oe);
    if (!await Br(Mp(n(Ie)))) return;
    Wt(), Fe(`Stacked ${_t(ne)} photos`);
    const Ce = await n(ye)?.indexOf(E) ?? -1;
    Ce >= 0 && n(ye).flash(Ce);
  }
  function ws(E, ne, Ce, ct, xt) {
    y(Me, { item: E, tile: ne, at: Ce, x: ct, y: xt }, !0);
  }
  function ys() {
    const E = n(Me)?.at ?? null;
    y(Me, null), E !== null && n(Se)?.focusTile(E);
  }
  function xs({ item: E, tile: ne, at: Ce }) {
    return [
      {
        label: E.m?.length > 1 ? "Open stack" : "Open",
        run: () => Le(E, ne, Ce)
      },
      ...n(re) ? [] : [
        {
          label: "Same day",
          run: () => qr({ photo: E.id }, Ce)
        }
      ],
      ...xn ? [] : [{ label: "Show in folder", run: () => tr(E) }],
      ...n(re) ? [] : [
        {
          label: Ke(E) ? "Deselect" : "Select",
          run: () => Mn(E, Ce)
        }
      ],
      ...n(je) && !n(re) && n($) && n(ve) !== "off" ? [{ label: "Select whole day", run: () => Cn(Ce, !0) }] : []
    ];
  }
  const Ht = (E) => Yt.day({ photo: E, ...n(et) }).catch(() => null), dr = (E) => location.pathname + (E ? `?day=${E}` : "");
  async function Tn(E, ne) {
    const Ce = await pe(() => Yt.day({ ...E, ...n(et) }), ne);
    return Ce && !Ce.day && Fe("That photo has no date, so it is not in any day"), Ce?.day ? Ce : null;
  }
  let xr = null;
  async function qr(E, ne) {
    const Ce = await Tn(E, () => qr(E, ne));
    if (!Ce || n(re)) return;
    const ct = E.photo ?? null;
    y(me, null), xr = ne, n(
      ye
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: ct, entered: !0 }, "", dr(Ce.day)), y(re, { ...Ce, photo: ct }, !0);
  }
  async function ks(E) {
    const ne = await Tn({ day: E }, () => ks(E));
    !ne || !n(re) || (history.replaceState({ ...history.state, photo: null }, "", dr(ne.day)), y(re, { ...ne, photo: null }, !0));
  }
  function $r() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", dr(null)), Ha();
  }
  async function Ha() {
    y(me, null), y(Me, null), n(re) && (y(re, null), await Xr(), xr !== null && n(ye)?.flash(xr), xr = null);
  }
  async function ea() {
    const E = new URLSearchParams(location.search).get("day"), ne = E ? await Tn({ day: E }, ea) : null;
    if (!ne) {
      Ha();
      return;
    }
    y(me, null), y(Me, null), y(re, { ...ne, photo: history.state?.photo ?? null }, !0);
  }
  bn(ea), Ot(() => {
    const E = n(re)?.photo, ne = n(be);
    !E || !ne || nn(async () => {
      const Ce = await ne.indexOf(E);
      Ce < 0 || n(re)?.photo !== E || (await ne.walkTo(Ce), ne.flash(Ce));
    });
  });
  const Hr = (E) => ie(Yt.photos({ limit: 500, ...n(at), ...E || {} }));
  async function Ss() {
    const { photos: E } = n(Oe);
    try {
      await navigator.clipboard.writeText(S1(
        {
          stacking: n(le),
          sort: n(N),
          filters: n(W)
        },
        n(Ie)
      )), Fe(`Copied the ${E === 1 ? "id" : "ids"} of ${_t(E)} ${E === 1 ? "photo" : "photos"}`);
    } catch {
      y(
        C,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Ms(E) {
    E.key !== "Escape" || n(o) !== "grid" || n(me) || n(Me) || document.querySelector(".popover") || (n(re) ? $r() : n(Ie).length ? Gt() : y(je, !1));
  }
  Ot(() => {
    document.title = n(re) ? `${Or(n(re).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Ya = F0();
  Dt("popstate", dn, ea), Dt("keydown", dn, Ms, !0);
  var Ua = Ze(Ya);
  {
    var Ka = (E) => {
      var ne = p0(), Ce = h(ne);
      {
        var ct = (Kt) => {
          var It = v0();
          k(Kt, It);
        }, xt = (Kt) => {
          var It = g0(), ft = Ze(It), yn = h(ft), Yn = m(ft, 2);
          q(() => B(yn, n(Te).text)), G("click", Yn, X), k(Kt, It);
        };
        Q(Ce, (Kt) => {
          n(Te).soon ? Kt(ct) : Kt(xt, -1);
        });
      }
      var Zt = m(Ce, 2);
      G("click", Zt, () => pe(Yt.signOut)), k(E, ne);
    }, Es = (E) => {
      var ne = Zn(), Ce = Ze(ne);
      {
        let ct = /* @__PURE__ */ I(() => n($) ? n(ve) : null), xt = /* @__PURE__ */ I(() => !xn && n(le).on && n(Ie).length > 1 ? Qr : null), Zt = /* @__PURE__ */ I(() => xn ? () => pe(Yt.signOut) : null);
        Wd(Ce, () => n(s), (Kt, It) => {
          It(Kt, {
            get facets() {
              return n(O);
            },
            get filters() {
              return n(W);
            },
            get sort() {
              return n(N);
            },
            get dates() {
              return n(ct);
            },
            get stacking() {
              return n(le);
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
              return n(re);
            },
            onday: ks,
            onleaveday: $r,
            get selecting() {
              return n(je);
            },
            get selectedTally() {
              return n(Oe);
            },
            onfilter: Re,
            onsort: (ft) => y(N, ft, !0),
            get mixes() {
              return n(he);
            },
            get mix() {
              return n(ee);
            },
            onmix: (ft) => y(ee, jv(ft), !0),
            ondates: (ft) => y(ve, yf(ft), !0),
            onstack: (ft) => y(le, Fi(ft), !0),
            get size() {
              return n(oe);
            },
            onzoom: (ft) => y(oe, gg(ft), !0),
            onclear: () => y(W, {}, !0),
            onselecting: (ft) => {
              y(je, ft, !0), ft || Gt();
            },
            oncopy: Ss,
            get onstackthese() {
              return n(xt);
            },
            get fixing() {
              return n(En);
            },
            ondeselect: Gt,
            ontriage: () => y(o, "triage"),
            get onsignout() {
              return n(Zt);
            }
          });
        });
      }
      k(E, ne);
    };
    Q(Ua, (E) => {
      n(Te) ? E(Ka) : n(o) === "grid" && E(Es, 1);
    });
  }
  var Wa = m(Ua, 2);
  {
    var vo = (E) => {
      h0(E, {});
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
      var ne = M0(), Ce = h(ne), ct = m(Ce, 4);
      vt(ct, 21, () => ti, ar, (Jt, vn, fr) => {
        var Xt = m0();
        let Ln;
        var nr = h(Xt), kr = h(nr), gn = m(nr, 1, !0);
        q(() => {
          Ln = He(Xt, 1, "nav svelte-1n46o8q", null, Ln, { on: fr === n(l) }), ue(Xt, "aria-current", fr === n(l) ? "page" : void 0), B(kr, n(vn).id), B(gn, n(vn).title);
        }), G("click", Xt, () => y(l, fr, !0)), k(Jt, Xt);
      });
      var xt = m(ct, 2);
      {
        var Zt = (Jt) => {
          var vn = _0(), fr = h(vn);
          q(() => B(fr, n(U).picker)), k(Jt, vn);
        };
        Q(xt, (Jt) => {
          n(U).picker && Jt(Zt);
        });
      }
      var Kt = m(xt, 2);
      {
        var It = (Jt) => {
          var vn = S0(), fr = Ze(vn);
          {
            var Xt = (gn) => {
              var An = x0(), Rn = h(An);
              {
                var rr = (vr) => {
                  var gr = b0(), Pn = Ze(gr), pr = /* @__PURE__ */ I(() => Be.bind(null, !0)), Va = m(Pn, 2), Za = h(Va);
                  q(() => B(Za, `in ${n(i) ?? ""}`)), G("click", Pn, function(...Ja) {
                    n(pr)?.apply(this, Ja);
                  }), k(vr, gr);
                }, hr = (vr) => {
                  var gr = y0(), Pn = Ze(gr), pr = h(Pn), Va = m(Pn, 2);
                  {
                    var Za = (Ja) => {
                      var vu = w0();
                      k(Ja, vu);
                    };
                    Q(Va, (Ja) => {
                      n(c)[0]?.scope === "whole inventory" && Ja(Za);
                    });
                  }
                  q(() => B(pr, n(U).relive)), G("click", Pn, () => fe(!0)), k(vr, gr);
                };
                Q(Rn, (vr) => {
                  n(U).drill && n(i) ? vr(rr) : vr(hr, -1);
                });
              }
              k(gn, An);
            };
            Q(fr, (gn) => {
              (n(U).drill && n(i) || n(U).relive) && gn(Xt);
            });
          }
          var Ln = m(fr, 2);
          {
            var nr = (gn) => {
              var An = k0();
              k(gn, An);
            };
            Q(Ln, (gn) => {
              n(T) && gn(nr);
            });
          }
          var kr = m(Ln, 2);
          {
            let gn = /* @__PURE__ */ I(() => n(g)?.rules ?? []);
            Hm(kr, {
              get rows() {
                return n(c);
              },
              get screen() {
                return n(U);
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
              onpick: Z,
              oncheck: ge
            });
          }
          k(Jt, vn);
        };
        Q(Kt, (Jt) => {
          n(Ne) && Jt(It);
        });
      }
      var ft = m(Kt, 2);
      {
        var yn = (Jt) => {
          a0(Jt, {
            get root() {
              return La;
            },
            get version() {
              return n(D);
            },
            get excludedDirs() {
              return n(gt);
            },
            get picked() {
              return n(u);
            },
            get busy() {
              return n(P);
            },
            onload: (vn) => pe(() => Yt.tree(vn)),
            onpick: Z,
            onexclude: pt
          });
        };
        Q(ft, (Jt) => {
          n(U).tree && Jt(yn);
        });
      }
      var Yn = m(ft, 2);
      {
        let Jt = /* @__PURE__ */ I(() => n(g)?.rules ?? []), vn = /* @__PURE__ */ I(() => n(g)?.unmatched ?? null);
        b1(Yn, {
          get rules() {
            return n(Jt);
          },
          get unmatched() {
            return n(vn);
          },
          get busy() {
            return n(P);
          },
          ondelete: mt,
          onmove: Rt
        });
      }
      var On = m(Yn, 2);
      u1(On, { oncomplete: Ut }), G("click", Ce, () => y(o, "grid")), k(E, ne);
    };
    Q(b, (E) => {
      n(o) === "triage" && E(M);
    });
  }
  var z = m(b, 2), F = h(z);
  {
    var K = (E) => {
      var ne = z0(), Ce = Ze(ne), ct = h(Ce), xt = m(Ce, 2), Zt = h(xt), Kt = m(xt, 2);
      yv(Kt, {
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
        onfiles: V
      });
      var It = m(Kt, 2);
      {
        var ft = (Xt) => {
          $p(Xt, {});
        };
        Q(It, (Xt) => {
          n(U).name === "dimensions" && Xt(ft);
        });
      }
      var yn = m(It, 2);
      {
        var Yn = (Xt) => {
          var Ln = E0(), nr = h(Ln), kr = h(nr), gn = m(nr, 2), An = h(gn);
          {
            var Rn = (Pn) => {
              var pr = fn("Already excluded.");
              k(Pn, pr);
            }, rr = (Pn) => {
              var pr = fn();
              q(
                (Va, Za) => B(pr, `Saves ${Va ?? ""} exclude ${n(We).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Za ?? ""}`),
                [
                  () => _t(n(We).length),
                  () => n(We).length < n(v).size ? ` ${_t(n(v).size - n(We).length)} already excluded.` : ""
                ]
              ), k(Pn, pr);
            };
            Q(An, (Pn) => {
              n(We).length ? Pn(rr, -1) : Pn(Rn);
            });
          }
          var hr = m(gn, 2), vr = h(hr), gr = m(hr, 2);
          q(
            (Pn, pr) => {
              B(kr, `${Pn ?? ""} ticked`), hr.disabled = n(P) || !n(We).length, B(vr, pr), gr.disabled = n(P);
            },
            [
              () => _t(n(v).size),
              () => n(P) ? "Saving…" : `Exclude ${_t(n(We).length)}`
            ]
          ), G("click", hr, tt), G("click", gr, Pe), k(Xt, Ln);
        };
        Q(yn, (Xt) => {
          n(v).size && Xt(Yn);
        });
      }
      var On = m(yn, 2);
      {
        let Xt = /* @__PURE__ */ I(() => n(w) === n(d) ? n(g) : null);
        v1(On, {
          get candidate() {
            return n(d);
          },
          get screen() {
            return n(U);
          },
          get saving() {
            return n(P);
          },
          get counts() {
            return n(Xt);
          },
          get busy() {
            return n(S);
          },
          onedit: qe,
          onconfirm: Xe,
          onclear: Be
        });
      }
      var Jt = m(On, 2);
      {
        var vn = (Xt) => {
          var Ln = T0(), nr = h(Ln), kr = h(nr);
          {
            var gn = (Rn) => {
              var rr = fn("No kept files match.");
              k(Rn, rr);
            }, An = (Rn) => {
              var rr = fn();
              q((hr) => B(rr, `${hr ?? ""} files${n(L).loading ? " · loading…" : ""}`), [() => _t(n(L).total ?? n(L).count)]), k(Rn, rr);
            };
            Q(kr, (Rn) => {
              n(L).exhausted && !n(L).count ? Rn(gn) : Rn(An, -1);
            });
          }
          k(Xt, Ln);
        }, fr = (Xt) => {
          var Ln = P0(), nr = h(Ln);
          {
            var kr = (An) => {
              var Rn = A0();
              k(An, Rn);
            }, gn = (An) => {
              var Rn = R0(), rr = Ze(Rn), hr = h(rr), vr = m(rr, 2), gr = h(vr);
              q(() => {
                B(hr, `${n(U).prompt ?? ""} on the left`), B(gr, `Its files appear here${n(U).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), k(An, Rn);
            };
            Q(nr, (An) => {
              n(U).sheet === !1 ? An(kr) : An(gn, -1);
            });
          }
          k(Xt, Ln);
        };
        Q(Jt, (Xt) => {
          n(ot) ? Xt(vn) : Xt(fr, -1);
        });
      }
      q(() => {
        B(ct, n(U).title), B(Zt, n(U).blurb);
      }), k(E, ne);
    };
    Q(F, (E) => {
      n(o) === "triage" && E(K);
    });
  }
  var ce = m(F, 2);
  {
    var we = (E) => {
      var ne = Zn(), Ce = Ze(ne);
      Ko(Ce, () => n(o), (ct) => {
        {
          let xt = /* @__PURE__ */ I(() => n(o) === "grid" ? n(Ue) : ""), Zt = /* @__PURE__ */ I(() => n(o) === "grid" ? null : n(g)?.page_paths ?? null), Kt = /* @__PURE__ */ I(() => n(o) === "triage"), It = /* @__PURE__ */ I(() => n(o) === "grid" && n(je)), ft = /* @__PURE__ */ I(() => n(o) === "grid" ? n(dt) : "plain"), yn = /* @__PURE__ */ I(() => n(o) === "grid" ? n(oe) : void 0), Yn = /* @__PURE__ */ I(() => !n(re)), On = /* @__PURE__ */ I(() => n(o) === "grid" && n($) ? n(N) : null), Jt = /* @__PURE__ */ I(() => n(o) === "grid" ? ws : null);
          Sn(
            Ii(ct, {
              get key() {
                return n(ut);
              },
              get grouped() {
                return n(xt);
              },
              fetchPage: Ft,
              get total() {
                return n(Zt);
              },
              get triage() {
                return n(Kt);
              },
              get excludedDirs() {
                return n(gt);
              },
              get selecting() {
                return n(It);
              },
              get selectedKeys() {
                return n(bt);
              },
              get look() {
                return n(ft);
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
                return n(ve);
              },
              onDay: jr,
              get onMenu() {
                return n(Jt);
              },
              onActivate: ae,
              onOverride: en,
              onExcludeFolder: kt,
              onSweepStart: ht,
              onSweepMove: _e,
              onSweepEnd: qt,
              onState: (vn) => y(L, { ...n(L), ...de(vn) }, !0)
            }),
            (vn) => y(ye, vn, !0),
            () => n(ye)
          );
        }
      }), k(E, ne);
    };
    Q(ce, (E) => {
      (n(ot) || n(o) === "grid") && E(we);
    });
  }
  var Ve = m(ce, 2);
  {
    var nt = (E) => {
      var ne = I0(), Ce = h(ne);
      {
        var ct = (It) => {
          var ft = C0(), yn = m(Ze(ft), 2);
          G("click", yn, $r), k(It, ft);
        }, xt = (It) => {
          var ft = O0(), yn = m(Ze(ft), 2);
          G("click", yn, () => y(W, {}, !0)), k(It, ft);
        }, Zt = /* @__PURE__ */ I(() => Object.values(n(W)).some((It) => It.length)), Kt = (It) => {
          var ft = N0(), yn = m(Ze(ft), 2);
          {
            var Yn = (On) => {
              var Jt = L0();
              G("click", Jt, () => location.assign("/add")), k(On, Jt);
            };
            Q(yn, (On) => {
              xn || On(Yn);
            });
          }
          k(It, ft);
        };
        Q(Ce, (It) => {
          n(re) ? It(ct) : n(Zt) ? It(xt, 1) : It(Kt, -1);
        });
      }
      k(E, ne);
    };
    Q(Ve, (E) => {
      n(o) === "grid" && n(Ee).total === 0 && !n(Ee).loading && E(nt);
    });
  }
  var it = m(Ve, 2);
  {
    var Pt = (E) => {
      var ne = D0();
      G("click", ne, () => pe(Yt.signOut)), k(E, ne);
    };
    Q(it, (E) => {
      xn && a.current && n(o) === "grid" && !n(re) && n(L).total !== null && E(Pt);
    });
  }
  var Bt = m(it, 2);
  {
    var Fn = (E) => {
      {
        let ne = /* @__PURE__ */ I(() => JSON.stringify(n(st)));
        Sn(
          Ii(E, {
            get key() {
              return n(ne);
            },
            get grouped() {
              return n(Ue);
            },
            fetchPage: Hr,
            get look() {
              return n(dt);
            },
            get tall() {
              return n(oe);
            },
            onMenu: ws,
            onActivate: ae,
            onState: (Ce) => y(se, { ...n(se), ...de(Ce) }, !0)
          }),
          (Ce) => y(be, Ce, !0),
          () => n(be)
        );
      }
    };
    Q(Bt, (E) => {
      n(re) && E(Fn);
    });
  }
  var jn = m(ma, 2);
  {
    var zt = (E) => {
      {
        let ne = /* @__PURE__ */ I(() => xn ? null : n(me).name), Ce = /* @__PURE__ */ I(() => n(re) ? null : (xt) => qr({ photo: xt }, n(me).at)), ct = /* @__PURE__ */ I(() => xn ? null : tr);
        Xp(E, {
          get frames() {
            return n(me).frames;
          },
          get cover() {
            return n(me).cover;
          },
          get origin() {
            return n(me).origin;
          },
          get prints() {
            return n(me).prints;
          },
          get name() {
            return n(ne);
          },
          get still() {
            return n(me).still;
          },
          get fixing() {
            return n(En);
          },
          onfix: Jr,
          caption: Ht,
          get onsameday() {
            return n(Ce);
          },
          get back() {
            return n(wn);
          },
          get forward() {
            return n(tn);
          },
          onstep: Ba,
          get onreveal() {
            return n(ct);
          },
          onclose: qa
        });
      }
    };
    Q(jn, (E) => {
      n(me) && E(zt);
    });
  }
  var hn = m(jn, 2);
  {
    var Ts = (E) => {
      {
        let ne = /* @__PURE__ */ I(() => xs(n(Me)));
        Fc(E, {
          get x() {
            return n(Me).x;
          },
          get y() {
            return n(Me).y;
          },
          get items() {
            return n(ne);
          },
          onclose: ys
        });
      }
    };
    Q(hn, (E) => {
      n(Me) && E(Ts);
    });
  }
  var Xa = m(hn, 2);
  let Rl;
  var Pl = h(Xa);
  {
    var du = (E) => {
      {
        let ne = /* @__PURE__ */ I(() => n(C)?.text), Ce = /* @__PURE__ */ I(() => n(C)?.retries.size ? { label: "Try again", run: Y } : null);
        Bi(E, {
          error: !0,
          get text() {
            return n(ne);
          },
          get action() {
            return n(Ce);
          },
          onclose: () => y(C, null)
        });
      }
    };
    Q(Pl, (E) => {
      n(C) && E(du);
    });
  }
  var fu = m(Pl, 2);
  {
    var hu = (E) => {
      var ne = Zn(), Ce = Ze(ne);
      Ko(Ce, () => n(j), (ct) => {
        {
          let xt = /* @__PURE__ */ I(() => n(j)?.text), Zt = /* @__PURE__ */ I(() => n(j)?.undo ? { label: "Undo", run: n(j).undo } : null);
          Bi(ct, {
            get text() {
              return n(xt);
            },
            get action() {
              return n(Zt);
            },
            onclose: () => y(j, null)
          });
        }
      }), k(E, ne);
    };
    Q(fu, (E) => {
      n(j) && E(hu);
    });
  }
  q(() => {
    Ga = He(ma, 1, "shell", null, Ga, { bare: n(o) === "grid" }), Rl = He(Xa, 1, "status", null, Rl, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(me) || n(je) && !n(re))
    });
  }), k(e, Ya), At();
}
Lt(["click"]);
vh();
bl();
jd(location.pathname === "/add" ? fv : j0, { target: document.getElementById("app") });
