var ao = Array.isArray, vu = Array.prototype.indexOf, Hs = Array.prototype.includes, so = Array.from, gu = Object.defineProperty, Ma = Object.getOwnPropertyDescriptor, pu = Object.getOwnPropertyDescriptors, Bi = Object.prototype, mu = Array.prototype, ll = Object.getPrototypeOf, Pl = Object.isExtensible;
function _u(e) {
  return typeof e == "function";
}
const Et = () => {
};
function bu(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function qi() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function il(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function oa(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const pn = 2, Ra = 4, oo = 8, Hi = 1 << 24, Zn = 16, $n = 32, Dr = 64, Io = 128, Qn = 512, ln = 1024, cn = 2048, cr = 4096, Rn = 8192, Bn = 16384, ha = 32768, Do = 1 << 25, Fr = 65536, Ys = 1 << 17, wu = 1 << 18, Ia = 1 << 19, yu = 1 << 20, br = 1 << 25, da = 65536, Us = 1 << 21, Ea = 1 << 22, Wr = 1 << 23, la = Symbol("$state"), xu = Symbol("legacy props"), ku = Symbol(""), Yi = Symbol("attributes"), Fo = Symbol("class"), jo = Symbol("style"), Bo = Symbol("text"), Ns = Symbol("form reset"), ps = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Su = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Ui(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Mu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Eu(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Tu(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Au() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ru(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Pu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function zu(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Cu() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ou() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Lu() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Nu() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Iu = 1, Du = 2, Ki = 4, Fu = 8, ju = 16, Bu = 1, qu = 4, Hu = 8, Yu = 16, Uu = 1, Ku = 2, Wu = 4, Wi = 1, Gu = 2, on = Symbol("uninitialized"), Xu = "http://www.w3.org/1999/xhtml";
function Vu() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Zu() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Ju() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Gi(e) {
  return e === this.v;
}
function Qu(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Xi(e) {
  return !Qu(e, this.v);
}
const $u = [];
function zl(e, t = !1, r = !1) {
  return Is(e, /* @__PURE__ */ new Map(), "", $u, null, r);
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
    if (ll(e) === Bi) {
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
let bn = null;
function Pa(e) {
  bn = e;
}
function Tt(e, t = !1, r) {
  bn = {
    p: bn,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      xt
    ),
    l: null
  };
}
function At(e) {
  var t = (
    /** @type {ComponentContext} */
    bn
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      vc(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, bn = t.p, e ?? /** @type {T} */
  {};
}
function Vi() {
  return !0;
}
let aa = [];
function Zi() {
  var e = aa;
  aa = [], bu(e);
}
function or(e) {
  if (aa.length === 0 && !cs) {
    var t = aa;
    queueMicrotask(() => {
      t === aa && Zi();
    });
  }
  aa.push(e);
}
function ed() {
  for (; aa.length > 0; )
    Zi();
}
function Ji(e) {
  var t = xt;
  if (t === null)
    return Mt.f |= Wr, e;
  if ((t.f & ha) === 0 && (t.f & Ra) === 0)
    throw e;
  Kr(e, t);
}
function Kr(e, t) {
  if (!(t !== null && (t.f & Bn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Io) !== 0) {
        if ((t.f & ha) === 0)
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
const td = -7169;
function en(e, t) {
  e.f = e.f & td | t;
}
function cl(e) {
  (e.f & Qn) !== 0 || e.deps === null ? en(e, ln) : en(e, cr);
}
function Qi(e) {
  if (e !== null)
    for (const t of e)
      (t.f & pn) === 0 || (t.f & da) === 0 || (t.f ^= da, Qi(
        /** @type {Derived} */
        t.deps
      ));
}
function $i(e, t, r) {
  (e.f & cn) !== 0 ? t.add(e) : (e.f & cr) !== 0 && r.add(e), Qi(e.deps), en(e, ln);
}
let Rs = !1;
function nd(e) {
  var t = Rs;
  try {
    return Rs = !1, [e(), Rs];
  } finally {
    Rs = t;
  }
}
function ec(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, or(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Cl = !1;
function rd() {
  Cl || (Cl = !0, document.addEventListener(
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
function ad(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  bs(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function xr(e) {
  var t = Mt, r = xt;
  er(null), yr(null);
  try {
    return e();
  } finally {
    er(t), yr(r);
  }
}
function sd(e, t, r, a = r) {
  e.addEventListener(t, () => xr(r));
  const s = (
    /** @type {any} */
    e[Ns]
  );
  s ? e[Ns] = () => {
    s(), a(!0);
  } : e[Ns] = () => a(!0), rd();
}
function tc(e) {
  let t = 0, r = fa(0), a;
  return () => {
    hl() && (n(r), lo(() => (t === 0 && (a = tn(() => e(() => us(r)))), t += 1, () => {
      or(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, us(r));
      });
    })));
  };
}
var od = Fr | Ia;
function ld(e, t, r, a) {
  new id(e, t, r, a);
}
class id {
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
  #_ = tc(() => (this.#d = fa(this.#g), () => {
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
        xt
      );
      l.b = this, l.f |= Io, a(o);
    }, this.parent = /** @type {Effect} */
    xt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Fa(() => {
      this.#h();
    }, od);
  }
  #m() {
    try {
      this.#o = Xn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#b(t);
    or(s), r && (this.#i = Xn(() => {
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
        Ju();
        return;
      }
      r = !0, a && Nu(), this.#i !== null && ca(this.#i, () => {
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
    t && (this.is_pending = !0, this.#r = Xn(() => t(this.#e)), or(() => {
      var r = this.#s = document.createDocumentFragment(), a = Lr();
      r.append(a), this.#o = this.#v(() => Xn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, ca(
        /** @type {Effect} */
        this.#r,
        () => {
          this.#r = null;
        }
      ), this.#w(
        /** @type {Batch} */
        yt
      ));
    }));
  }
  #h() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Xn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        gl(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#r = Xn(() => r(this.#e));
      } else
        this.#w(
          /** @type {Batch} */
          yt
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
    $i(t, this.#f, this.#p);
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
    var r = xt, a = Mt, s = bn;
    yr(this.#a), er(this.#a), Pa(this.#a.ctx);
    try {
      return Gr.ensure(), t();
    } catch (o) {
      return Ji(o), null;
    } finally {
      yr(r), er(a), Pa(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#r && ca(this.#r, () => {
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
    this.#k(t, r), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, or(() => {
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
    yt?.is_fork ? (this.#o && yt.skip_effect(this.#o), this.#r && yt.skip_effect(this.#r), this.#i && yt.skip_effect(this.#i), yt.oncommit(() => {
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
          return Xn(() => {
            var i = (
              /** @type {Effect} */
              xt
            );
            i.b = this, i.f |= Io, r(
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
    or(() => {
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
function cd(e, t, r, a) {
  const s = fs;
  var o = e.filter((g) => !g.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    xt
  ), c = ud(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & Bn) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (w) {
        Kr(w, i);
      }
      Ks();
    }
  }
  var v = nc();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function f() {
    Promise.all(r.map((g) => /* @__PURE__ */ dd(g))).then(d).catch((g) => Kr(g, i)).finally(v);
  }
  u ? u.then(() => {
    c(), f(), Ks();
  }) : f();
}
function ud() {
  var e = (
    /** @type {Effect} */
    xt
  ), t = Mt, r = bn, a = (
    /** @type {Batch} */
    yt
  );
  return function(o = !0) {
    yr(e), er(t), Pa(r), o && (e.f & Bn) === 0 && (a?.activate(), a?.apply());
  };
}
function Ks(e = !0) {
  yr(null), er(null), Pa(null), e && yt?.deactivate();
}
function nc() {
  var e = (
    /** @type {Effect} */
    xt
  ), t = e.b, r = (
    /** @type {Batch} */
    yt
  ), a = !!t?.is_rendered();
  return t?.update_pending_count(1, r), r.increment(a, e), () => {
    t?.update_pending_count(-1, r), r.decrement(a, e);
  };
}
// @__NO_SIDE_EFFECTS__
function fs(e) {
  var t = pn | cn;
  return xt !== null && (xt.f |= Ia), {
    ctx: bn,
    deps: null,
    effects: null,
    equals: Gi,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      on
    ),
    wv: 0,
    parent: xt,
    ac: null
  };
}
const as = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function dd(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    xt
  );
  a === null && Mu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = fa(
    /** @type {V} */
    on
  ), l = !Mt, i = /* @__PURE__ */ new Set();
  return Td(() => {
    var c = (
      /** @type {Effect} */
      xt
    ), u = qi();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== ps && u.reject(g);
      }).finally(Ks);
    } catch (g) {
      u.reject(g), Ks();
    }
    var d = (
      /** @type {Batch} */
      yt
    );
    if (l) {
      if ((c.f & ha) !== 0)
        var v = nc();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(as);
      else
        for (const g of i.values())
          g.reject(as);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const f = (g, w = void 0) => {
      v?.(), i.delete(u), w !== as && (d.activate(), w ? (o.f |= Wr, za(o, w)) : ((o.f & Wr) !== 0 && (o.f ^= Wr), za(o, g)), d.deactivate());
    };
    u.promise.then(f, (g) => f(null, g || "unknown"));
  }), bs(() => {
    for (const c of i)
      c.reject(as);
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
  const t = /* @__PURE__ */ fs(e);
  return bc(t), t;
}
// @__NO_SIDE_EFFECTS__
function ms(e) {
  const t = /* @__PURE__ */ fs(e);
  return t.equals = Xi, t;
}
function fd(e) {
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
function ul(e) {
  var t, r = xt, a = e.parent;
  if (!jr && a !== null && e.v !== on && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Bn | Rn)) !== 0)
    return Vu(), e.v;
  yr(a);
  try {
    e.f &= ~da, fd(e), t = kc(e);
  } finally {
    yr(r);
  }
  return t;
}
function rc(e) {
  var t = ul(e);
  if (!e.equals(t) && (e.wv = yc(), (!yt?.is_fork || e.deps === null) && (yt !== null ? (yt.capture(e, t, !0), qo?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    en(e, ln);
    return;
  }
  jr || (lr !== null ? (hl() || yt?.is_fork) && lr.set(e, t) : cl(e));
}
function hd(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && xr(() => {
        t.ac.abort(ps), t.ac = null;
      }), t.fn !== null && (t.teardown = Et), hs(t, 0), vl(t));
}
function ac(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ca(t);
}
let po = null, _a = null, yt = null, qo = null, lr = null, Ho = null, cs = !1, mo = !1, ka = null, Ds = null;
var Ol = 0;
let vd = 1;
class Gr {
  id = vd++;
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
    _a === null ? po = _a = this : (_a.#t = this, this.#n = _a), _a = this;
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
        en(s, cn), r(s);
      for (s of a.m)
        en(s, cr), r(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Ol++ > 1e3 && (this.#v(), pd());
    for (const c of this.#c)
      this.#u.delete(c), en(c, cn), this.schedule(c);
    for (const c of this.#u)
      en(c, cr), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = ka = [], a = [], s = Ds = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw lc(c), this.#_() || this.discard(), u;
      }
    if (yt = null, s.length > 0) {
      var o = Gr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (ka = null, Ds = null, this.#_()) {
      this.#h(a), this.#h(r);
      for (const [c, u] of this.#f)
        oc(c, u);
      s.length > 0 && /** @type {unknown} */
      yt.#m();
      return;
    }
    const l = this.#b();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), qo = this, Ll(a), Ll(r), qo = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      yt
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
    t.f ^= ln;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & ($n | Dr)) !== 0, i = l && (o & ln) !== 0, c = i || (o & Rn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= ln : (o & Ra) !== 0 ? r.push(s) : ws(s) && ((o & Zn) !== 0 && this.#u.add(s), Ca(s));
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
      if (s !== null && !((a.f & pn) !== 0 && (a.f & (cn | cr)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & pn) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Ea | Zn) && !this.async_deriveds.has(l) && (this.#u.delete(l), en(l, cn), this.schedule(l));
          }
        }
    };
    for (const a of this.current.keys())
      r(a);
    this.oncommit(() => t.discard()), t.#v(), yt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #h(t) {
    for (var r = 0; r < t.length; r += 1)
      $i(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== on && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Wr) === 0 && (this.current.set(t, [r, a]), lr?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    yt = this;
  }
  deactivate() {
    yt = null, lr = null;
  }
  flush() {
    try {
      mo = !0, yt = this, this.#m();
    } finally {
      Ol = 0, Ho = null, ka = null, Ds = null, mo = !1, yt = null, lr = null, ia.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(as);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let v = po; v !== null; v = v.#t) {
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
                (g.f & (Zn | Ea)) !== 0 ? v.schedule(g) : v.#h([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            sc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([f, g]) => {
            const w = this.current.get(f);
            return w ? w[0] !== g[0] || w[1] !== g[1] : !0;
          }).map(([f]) => f);
          if (u.length > 0)
            for (const f of this.#g)
              (f.f & (Bn | Rn | Ys)) === 0 && dl(f, u, i) && ((f.f & (Ea | Zn)) !== 0 ? (en(f, cn), v.schedule(f)) : v.#c.add(f));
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
    this.#d || (this.#d = !0, or(() => {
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
    return (this.#i ??= qi()).promise;
  }
  static ensure() {
    if (yt === null) {
      const t = yt = new Gr();
      !mo && !cs && or(() => {
        t.#e || t.flush();
      });
    }
    return yt;
  }
  apply() {
    {
      lr = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Ho = t, t.b?.is_pending && (t.f & (Ra | oo | Hi)) !== 0 && (t.f & ha) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (ka !== null && r === xt && (Mt === null || (Mt.f & pn) === 0))
        return;
      if ((a & (Dr | $n)) !== 0) {
        if ((a & ln) === 0)
          return;
        r.f ^= ln;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var t = this.#n, r = this.#t;
      t === null ? po = r : t.#t = r, r === null ? _a = t : r.#n = t, this.linked = !1;
    }
  }
}
function gd(e) {
  var t = cs;
  cs = !0;
  try {
    for (var r; ; ) {
      if (ed(), yt === null)
        return (
          /** @type {T} */
          r
        );
      yt.flush();
    }
  } finally {
    cs = t;
  }
}
function pd() {
  try {
    Pu();
  } catch (e) {
    Kr(e, Ho);
  }
}
let Ar = null;
function Ll(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Bn | Rn)) === 0 && ws(a) && (Ar = /* @__PURE__ */ new Set(), Ca(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && pc(a), Ar?.size > 0)) {
        ia.clear();
        for (const s of Ar) {
          if ((s.f & (Bn | Rn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Ar.has(l) && (Ar.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Bn | Rn)) === 0 && Ca(c);
          }
        }
        Ar.clear();
      }
    }
    Ar = null;
  }
}
function sc(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & pn) !== 0 ? sc(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (Ea | Zn)) !== 0 && (o & cn) === 0 && dl(s, t, a) && (en(s, cn), fl(
        /** @type {Effect} */
        s
      ));
    }
}
function dl(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Hs.call(t, s))
        return !0;
      if ((s.f & pn) !== 0 && dl(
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
function fl(e) {
  yt.schedule(e);
}
function oc(e, t) {
  if (!((e.f & $n) !== 0 && (e.f & ln) !== 0)) {
    (e.f & cn) !== 0 ? t.d.push(e) : (e.f & cr) !== 0 && t.m.push(e), en(e, ln);
    for (var r = e.first; r !== null; )
      oc(r, t), r = r.next;
  }
}
function lc(e) {
  en(e, ln);
  for (var t = e.first; t !== null; )
    lc(t), t = t.next;
}
let Ws = /* @__PURE__ */ new Set();
const ia = /* @__PURE__ */ new Map();
let ic = !1;
function fa(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Gi,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function te(e, t) {
  const r = fa(e);
  return bc(r), r;
}
// @__NO_SIDE_EFFECTS__
function md(e, t = !1, r = !0) {
  const a = fa(e);
  return t || (a.equals = Xi), a;
}
function y(e, t, r = !1) {
  Mt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ir || (Mt.f & Ys) !== 0) && Vi() && (Mt.f & (pn | Zn | Ea | Ys)) !== 0 && (wr === null || !wr.has(e)) && Lu();
  let a = r ? Ot(t) : t;
  return za(e, a, Ds);
}
function za(e, t, r = null) {
  if (!e.equals(t)) {
    ia.set(e, jr ? t : e.v);
    var a = Gr.ensure();
    if (a.capture(e, t), (e.f & pn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & cn) !== 0 && ul(s), lr === null && cl(s);
    }
    e.wv = yc(), cc(e, cn, r), xt !== null && (xt.f & ln) !== 0 && (xt.f & ($n | Dr)) === 0 && (Wn === null ? Pd([e]) : Wn.push(e)), !a.is_fork && Ws.size > 0 && !ic && _d();
  }
  return t;
}
function _d() {
  ic = !1;
  for (const e of Ws) {
    (e.f & ln) !== 0 && en(e, cr);
    let t;
    try {
      t = ws(e);
    } catch {
      t = !0;
    }
    t && Ca(e);
  }
  Ws.clear();
}
function bd(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return y(e, r), a;
}
function us(e) {
  y(e, e.v + 1);
}
function cc(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & cn) === 0;
      if (c && en(l, t), (i & Ys) !== 0)
        Ws.add(
          /** @type {Effect} */
          l
        );
      else if ((i & pn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        lr?.delete(u), (i & da) === 0 && (i & Qn && (xt === null || (xt.f & Us) === 0) && (l.f |= da), cc(u, cr, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Zn) !== 0 && Ar !== null && Ar.add(d), r !== null ? r.push(d) : fl(d);
      }
    }
}
function Ot(e) {
  if (typeof e != "object" || e === null || la in e)
    return e;
  const t = ll(e);
  if (t !== Bi && t !== mu)
    return e;
  var r = /* @__PURE__ */ new Map(), a = ao(e), s = /* @__PURE__ */ te(0), o = ua, l = (i) => {
    if (ua === o)
      return i();
    var c = Mt, u = ua;
    er(null), Dl(o);
    var d = i();
    return er(c), Dl(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ te(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Cu();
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
            const d = l(() => /* @__PURE__ */ te(on));
            r.set(c, d), us(s);
          }
        } else
          y(u, on), us(s);
        return !0;
      },
      get(i, c, u) {
        if (c === la)
          return e;
        var d = r.get(c), v = c in i;
        if (d === void 0 && (!v || Ma(i, c)?.writable) && (d = l(() => {
          var g = Ot(v ? i[c] : on), w = /* @__PURE__ */ te(g);
          return w;
        }), r.set(c, d)), d !== void 0) {
          var f = n(d);
          return f === on ? void 0 : f;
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
          if (v !== void 0 && f !== on)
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
        if (c === la)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== on || Reflect.has(i, c);
        if (u !== void 0 || xt !== null && (!d || Ma(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var f = d ? Ot(i[c]) : on, g = /* @__PURE__ */ te(f);
            return g;
          }), r.set(c, u));
          var v = n(u);
          if (v === on)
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
            w !== void 0 ? y(w, on) : g in i && (w = l(() => /* @__PURE__ */ te(on)), r.set(g + "", w));
          }
        if (v === void 0)
          (!f || Ma(i, c)?.writable) && (v = l(() => /* @__PURE__ */ te(void 0)), y(v, Ot(u)), r.set(c, v));
        else {
          f = v.v !== on;
          var _ = l(() => Ot(u));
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
          us(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((v) => {
          var f = r.get(v);
          return f === void 0 || f.v !== on;
        });
        for (var [u, d] of r)
          d.v !== on && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Ou();
      }
    }
  );
}
function Nl(e) {
  try {
    if (e !== null && typeof e == "object" && la in e)
      return e[la];
  } catch {
  }
  return e;
}
function wd(e, t) {
  return Object.is(Nl(e), Nl(t));
}
var un, uc, dc, fc;
function yd() {
  if (un === void 0) {
    un = window, uc = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    dc = Ma(t, "firstChild").get, fc = Ma(t, "nextSibling").get, Pl(e) && (e[Fo] = void 0, e[Yi] = null, e[jo] = void 0, e.__e = void 0), Pl(r) && (r[Bo] = void 0);
  }
}
function Lr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Rr(e) {
  return (
    /** @type {TemplateNode | null} */
    dc.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function _s(e) {
  return (
    /** @type {TemplateNode | null} */
    fc.call(e)
  );
}
function h(e, t) {
  return /* @__PURE__ */ Rr(e);
}
function Ze(e, t = !1) {
  {
    var r = /* @__PURE__ */ Rr(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ _s(r) : r;
  }
}
function m(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ _s(a);
  return a;
}
function xd(e) {
  e.textContent = "";
}
function hc() {
  return !1;
}
function kd(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function Sd(e) {
  xt === null && (Mt === null && Ru(), Au()), jr && Tu();
}
function Md(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Br(e, t) {
  var r = xt;
  r !== null && (r.f & Rn) !== 0 && (e |= Rn);
  var a = {
    ctx: bn,
    deps: null,
    nodes: null,
    f: e | cn | Qn,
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
  yt?.register_created_effect(a);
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
    (s.f & Ia) === 0 && (s = s.first, (e & Zn) !== 0 && (e & Fr) !== 0 && s !== null && (s.f |= Fr));
  }
  if (s !== null && (s.parent = r, r !== null && Md(s, r), Mt !== null && (Mt.f & pn) !== 0 && (e & Dr) === 0)) {
    var o = (
      /** @type {Derived} */
      Mt
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function hl() {
  return Mt !== null && !ir;
}
function bs(e) {
  const t = Br(oo, null);
  return en(t, ln), t.teardown = e, t;
}
function Lt(e) {
  Sd();
  var t = (
    /** @type {Effect} */
    xt.f
  ), r = !Mt && (t & $n) !== 0 && bn !== null && !bn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      bn
    );
    (a.e ??= []).push(e);
  } else
    return vc(e);
}
function vc(e) {
  return Br(Ra | yu, e);
}
function Ed(e) {
  Gr.ensure();
  const t = Br(Dr | Ia, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? ca(t, () => {
      In(t), a(void 0);
    }) : (In(t), a(void 0));
  });
}
function Da(e) {
  return Br(Ra, e);
}
function Td(e) {
  return Br(Ea | Ia, e);
}
function lo(e, t = 0) {
  return Br(oo | t, e);
}
function q(e, t = [], r = [], a = []) {
  cd(a, t, r, (s) => {
    Br(oo, () => {
      e(...s.map(n));
    });
  });
}
function Fa(e, t = 0) {
  var r = Br(Zn | t, e);
  return r;
}
function Xn(e) {
  return Br($n | Ia, e);
}
function gc(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = jr, a = Mt;
    Il(!0), er(null);
    try {
      t.call(null);
    } finally {
      Il(r), er(a);
    }
  }
}
function vl(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && xr(() => {
      s.abort(ps);
    });
    var a = r.next;
    (r.f & Dr) !== 0 ? r.parent = null : In(r, t), r = a;
  }
}
function Ad(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & $n) === 0 && In(t), t = r;
  }
}
function In(e, t = !0) {
  var r = !1;
  (t || (e.f & wu) !== 0) && e.nodes !== null && e.nodes.end !== null && (Rd(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Do, vl(e, t && !r), hs(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  gc(e), e.f ^= Do, e.f |= Bn;
  var s = e.parent;
  s !== null && s.first !== null && pc(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Rd(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ _s(e);
    e.remove(), e = r;
  }
}
function pc(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function ca(e, t, r = !0) {
  var a = [];
  mc(e, a, !0);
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
function mc(e, t, r) {
  if ((e.f & Rn) === 0) {
    e.f ^= Rn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Dr) === 0) {
        var l = (s.f & Fr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & $n) !== 0 && (e.f & Zn) !== 0;
        mc(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Gs(e) {
  _c(e, !0);
}
function _c(e, t) {
  if ((e.f & Rn) !== 0) {
    e.f ^= Rn, (e.f & ln) === 0 && (en(e, cn), Gr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Fr) !== 0 || (r.f & $n) !== 0;
      _c(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function gl(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ _s(r);
      t.append(r), r = s;
    }
}
let Fs = !1, jr = !1;
function Il(e) {
  jr = e;
}
let Mt = null, ir = !1;
function er(e) {
  Mt = e;
}
let xt = null;
function yr(e) {
  xt = e;
}
let wr = null;
function bc(e) {
  Mt !== null && (wr ??= /* @__PURE__ */ new Set()).add(e);
}
let Nn = null, jn = 0, Wn = null;
function Pd(e) {
  Wn = e;
}
let wc = 1, sa = 0, ua = sa;
function Dl(e) {
  ua = e;
}
function yc() {
  return ++wc;
}
function ws(e) {
  var t = e.f;
  if ((t & cn) !== 0)
    return !0;
  if (t & pn && (e.f &= ~da), (t & cr) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (ws(
        /** @type {Derived} */
        o
      ) && rc(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Qn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    lr === null && en(e, ln);
  }
  return !1;
}
function xc(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(wr !== null && wr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & pn) !== 0 ? xc(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? en(o, cn) : (o.f & ln) !== 0 && en(o, cr), fl(
        /** @type {Effect} */
        o
      ));
    }
}
function kc(e) {
  var t = Nn, r = jn, a = Wn, s = Mt, o = wr, l = bn, i = ir, c = ua, u = e.f;
  Nn = /** @type {null | Value[]} */
  null, jn = 0, Wn = null, Mt = (u & ($n | Dr)) === 0 ? e : null, wr = null, Pa(e.ctx), ir = !1, ua = ++sa, e.ac !== null && (xr(() => {
    e.ac.abort(ps);
  }), e.ac = null);
  try {
    e.f |= Us;
    var d = (
      /** @type {Function} */
      e.fn
    ), v = d();
    e.f |= ha;
    var f = e.deps, g = yt?.is_fork;
    if (Nn !== null) {
      var w;
      if (g || hs(e, jn), f !== null && jn > 0)
        for (f.length = jn + Nn.length, w = 0; w < Nn.length; w++)
          f[jn + w] = Nn[w];
      else
        e.deps = f = Nn;
      if (hl() && (e.f & Qn) !== 0)
        for (w = jn; w < f.length; w++)
          (f[w].reactions ??= []).push(e);
    } else !g && f !== null && jn < f.length && (hs(e, jn), f.length = jn);
    if (Vi() && Wn !== null && !ir && f !== null && (e.f & (pn | cr | cn)) === 0)
      for (w = 0; w < /** @type {Source[]} */
      Wn.length; w++)
        xc(
          Wn[w],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (sa++, s.deps !== null)
        for (let _ = 0; _ < r; _ += 1)
          s.deps[_].rv = sa;
      if (t !== null)
        for (const _ of t)
          _.rv = sa;
      Wn !== null && (a === null ? a = Wn : a.push(.../** @type {Source[]} */
      Wn));
    }
    return (e.f & Wr) !== 0 && (e.f ^= Wr), v;
  } catch (_) {
    return Ji(_);
  } finally {
    e.f ^= Us, Nn = t, jn = r, Wn = a, Mt = s, wr = o, Pa(l), ir = i, ua = c;
  }
}
function zd(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = vu.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & pn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (Nn === null || !Hs.call(Nn, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Qn) !== 0 && (o.f ^= Qn, o.f &= ~da), o.v !== on && cl(o), o.ac !== null && xr(() => {
      o.ac.abort(ps), o.ac = null, en(o, cn);
    }), hd(o), hs(o, 0);
  }
}
function hs(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      zd(e, r[a]);
}
function Ca(e) {
  var t = e.f;
  if ((t & Bn) === 0) {
    en(e, ln);
    var r = xt, a = Fs;
    xt = e, Fs = (t & ($n | Dr)) === 0;
    try {
      (t & (Zn | Hi)) !== 0 ? Ad(e) : vl(e), gc(e);
      var s = kc(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = wc;
      var o;
    } finally {
      Fs = a, xt = r;
    }
  }
}
async function Xr() {
  await Promise.resolve(), gd();
}
function n(e) {
  var t = e.f, r = (t & pn) !== 0;
  if (Mt !== null && !ir) {
    var a = xt !== null && (xt.f & Bn) !== 0;
    if (!a && (wr === null || !wr.has(e))) {
      var s = Mt.deps;
      if ((Mt.f & Us) !== 0)
        e.rv < sa && (e.rv = sa, Nn === null && s !== null && s[jn] === e ? jn++ : Nn === null ? Nn = [e] : Nn.push(e));
      else {
        Mt.deps ??= [], Hs.call(Mt.deps, e) || Mt.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [Mt] : Hs.call(o, Mt) || o.push(Mt);
      }
    }
  }
  if (jr && ia.has(e))
    return ia.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (jr) {
      var i = l.v;
      return ((l.f & ln) === 0 && l.reactions !== null || Mc(l)) && (i = ul(l)), ia.set(l, i), i;
    }
    var c = (l.f & Qn) === 0 && !ir && Mt !== null && (Fs || (Mt.f & Qn) !== 0), u = (l.f & ha) === 0;
    ws(l) && (c && (l.f |= Qn), rc(l)), c && !u && (ac(l), Sc(l));
  }
  if (lr?.has(e))
    return lr.get(e);
  if ((e.f & Wr) !== 0)
    throw e.v;
  return e.v;
}
function Sc(e) {
  if (e.f |= Qn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & pn) !== 0 && (t.f & Qn) === 0 && (ac(
        /** @type {Derived} */
        t
      ), Sc(
        /** @type {Derived} */
        t
      ));
}
function Mc(e) {
  if (e.v === on) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (ia.has(t) || (t.f & pn) !== 0 && Mc(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function tn(e) {
  var t = ir;
  try {
    return ir = !0, e();
  } finally {
    ir = t;
  }
}
const Cd = ["touchstart", "touchmove"];
function Od(e) {
  return Cd.includes(e);
}
const ss = Symbol("events"), Ec = /* @__PURE__ */ new Set(), Yo = /* @__PURE__ */ new Set();
function Tc(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || Uo.call(t, o), !o.cancelBubble)
      return xr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? or(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Ld(e, t, r, a = {}) {
  var s = Tc(t, e, r, a);
  return () => {
    e.removeEventListener(t, s, a);
  };
}
function Ft(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Tc(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && bs(() => {
    t.removeEventListener(e, l, o);
  });
}
function V(e, t, r) {
  (t[ss] ??= {})[e] = r;
}
function Nt(e) {
  for (var t = 0; t < e.length; t++)
    Ec.add(e[t]);
  for (var r of Yo)
    r(e);
}
let Fl = null;
function Uo(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Fl = e;
  var l = 0, i = Fl === e && e[ss];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[ss] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    gu(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = Mt, v = xt;
    er(null), yr(null);
    try {
      for (var f, g = []; o !== null && o !== t; ) {
        try {
          var w = o[ss]?.[a];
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
      e[ss] = t, delete e.currentTarget, er(d), yr(v);
    }
  }
}
const Nd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Id(e) {
  return (
    /** @type {string} */
    Nd?.createHTML(e) ?? e
  );
}
function Ac(e) {
  var t = kd("template");
  return t.innerHTML = Id(e.replaceAll("<!>", "<!---->")), t.content;
}
function Oa(e, t) {
  var r = (
    /** @type {Effect} */
    xt
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(e, t) {
  var r = (t & Wi) !== 0, a = (t & Gu) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Ac(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Rr(s)));
    var l = (
      /** @type {TemplateNode} */
      a || uc ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Rr(l)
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
function Dd(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & Wi) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Ac(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ Rr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ Rr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Rr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ Rr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Rr(u)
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
  return /* @__PURE__ */ Dd(e, t, "svg");
}
function dn(e = "") {
  {
    var t = Lr(e + "");
    return Oa(t, t), t;
  }
}
function Jn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Lr();
  return e.append(t, r), Oa(t, r), e;
}
function k(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Ko = !0;
function B(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Bo] ??= e.nodeValue) && (e[Bo] = r, e.nodeValue = `${r}`);
}
function Fd(e, t) {
  return jd(e, t);
}
const Ps = /* @__PURE__ */ new Map();
function jd(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  yd();
  var c = void 0, u = Ed(() => {
    var d = r ?? t.appendChild(Lr());
    ld(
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
          bn
        );
        o && (w.c = o), s && (a.$$events = s), Ko = l, c = e(g, a) || {}, Ko = !0, At();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), f = (g) => {
      for (var w = 0; w < g.length; w++) {
        var _ = g[w];
        if (!v.has(_)) {
          v.add(_);
          var p = Od(_);
          for (const R of [t, document]) {
            var x = Ps.get(R);
            x === void 0 && (x = /* @__PURE__ */ new Map(), Ps.set(R, x));
            var S = x.get(_);
            S === void 0 ? (R.addEventListener(_, Uo, { passive: p }), x.set(_, 1)) : x.set(_, S + 1);
          }
        }
      }
    };
    return f(so(Ec)), Yo.add(f), () => {
      for (var g of v)
        for (const p of [t, document]) {
          var w = (
            /** @type {Map<string, number>} */
            Ps.get(p)
          ), _ = (
            /** @type {number} */
            w.get(g)
          );
          --_ == 0 ? (p.removeEventListener(g, Uo), w.delete(g), w.size === 0 && Ps.delete(p)) : w.set(g, _);
        }
      Yo.delete(f), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return Bd.set(c, u), c;
}
let Bd = /* @__PURE__ */ new WeakMap();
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
            gl(l, u), u.append(Lr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            In(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), ca(l, i, !1)) : i();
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
      yt
    ), s = hc();
    if (r && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = Lr();
        o.append(l), this.#t.set(t, {
          effect: Xn(() => r(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Xn(() => r(this.anchor))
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
  var a = new io(e), s = r ? Fr : 0;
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
const qd = Symbol("NaN");
function Wo(e, t, r) {
  var a = new io(e);
  Fa(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    qd), a.ensure(s, r);
  });
}
function sr(e, t) {
  return t;
}
function Hd(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let v = t[i];
    ca(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var f = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Go(e, so(o.done)), f.delete(o), f.size === 0 && (e.outrogroups = null);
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
      xd(d), d.append(u), e.items.clear();
    }
    Go(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Go(e, t, r = !0) {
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
      o.f |= br;
      const l = document.createDocumentFragment();
      gl(o, l);
    } else
      In(t[s], r);
  }
}
var jl;
function mt(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & Ki) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(Lr());
  }
  var d = null, v = /* @__PURE__ */ ms(() => {
    var R = r();
    return (
      /** @type {V[]} */
      ao(R) ? R : R == null ? [] : so(R)
    );
  }), f, g = /* @__PURE__ */ new Map(), w = !0;
  function _(R) {
    (S.effect.f & Bn) === 0 && (S.pending.delete(R), S.fallback = d, Yd(S, f, l, t, a), d !== null && (f.length === 0 ? (d.f & br) === 0 ? Gs(d) : (d.f ^= br, os(d, null, l)) : ca(d, () => {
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
      yt
    ), z = hc(), Y = 0; Y < R; Y += 1) {
      var j = f[Y], D = a(j, Y), C = w ? null : i.get(D);
      C ? (C.v && za(C.v, j), C.i && za(C.i, Y), z && N.unskip_effect(C.e)) : (C = Ud(
        i,
        w ? l : jl ??= Lr(),
        j,
        D,
        Y,
        s,
        t,
        r
      ), w || (C.e.f |= br), i.set(D, C)), T.add(D);
    }
    if (R === 0 && o && !d && (w ? d = Xn(() => o(l)) : (d = Xn(() => o(jl ??= Lr())), d.f |= br)), R > T.size && Eu(), !w)
      if (g.set(N, T), z) {
        for (const [G, L] of i)
          T.has(G) || N.skip_effect(L.e);
        N.oncommit(_), N.ondiscard(p);
      } else
        _(N);
    n(v);
  }), S = { effect: x, items: i, pending: g, outrogroups: null, fallback: d };
  w = !1;
}
function es(e) {
  for (; e !== null && (e.f & $n) === 0; )
    e = e.next;
  return e;
}
function Yd(e, t, r, a, s) {
  var o = (a & Fu) !== 0, l = t.length, i = e.items, c = es(e.effect.first), u, d = null, v, f = [], g = [], w, _, p, x;
  if (o)
    for (x = 0; x < l; x += 1)
      w = t[x], _ = s(w, x), p = /** @type {EachItem} */
      i.get(_).e, (p.f & br) === 0 && (p.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(p));
  for (x = 0; x < l; x += 1) {
    if (w = t[x], _ = s(w, x), p = /** @type {EachItem} */
    i.get(_).e, e.outrogroups !== null)
      for (const C of e.outrogroups)
        C.pending.delete(p), C.done.delete(p);
    if ((p.f & Rn) !== 0 && (Gs(p), o && (p.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & br) !== 0)
      if (p.f ^= br, p === c)
        os(p, null, r);
      else {
        var S = d ? d.next : c;
        p === e.effect.last && (e.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Yr(e, d, p), Yr(e, p, S), os(p, S, r), d = p, f = [], g = [], c = es(d.next);
        continue;
      }
    if (p !== c) {
      if (u !== void 0 && u.has(p)) {
        if (f.length < g.length) {
          var R = g[0], T;
          d = R.prev;
          var N = f[0], z = f[f.length - 1];
          for (T = 0; T < f.length; T += 1)
            os(f[T], R, r);
          for (T = 0; T < g.length; T += 1)
            u.delete(g[T]);
          Yr(e, N.prev, z.next), Yr(e, d, N), Yr(e, z, R), c = R, d = z, x -= 1, f = [], g = [];
        } else
          u.delete(p), os(p, c, r), Yr(e, p.prev, p.next), Yr(e, p, d === null ? e.effect.first : d.next), Yr(e, d, p), d = p;
        continue;
      }
      for (f = [], g = []; c !== null && c !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = es(c.next);
      if (c === null)
        continue;
    }
    (p.f & br) === 0 && f.push(p), d = p, c = es(p.next);
  }
  if (e.outrogroups !== null) {
    for (const C of e.outrogroups)
      C.pending.size === 0 && (Go(e, so(C.done)), e.outrogroups?.delete(C));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var Y = [];
    if (u !== void 0)
      for (p of u)
        (p.f & Rn) === 0 && Y.push(p);
    for (; c !== null; )
      (c.f & Rn) === 0 && c !== e.fallback && Y.push(c), c = es(c.next);
    var j = Y.length;
    if (j > 0) {
      var D = (a & Ki) !== 0 && l === 0 ? r : null;
      if (o) {
        for (x = 0; x < j; x += 1)
          Y[x].nodes?.a?.measure();
        for (x = 0; x < j; x += 1)
          Y[x].nodes?.a?.fix();
      }
      Hd(e, Y, D);
    }
  }
  o && or(() => {
    if (v !== void 0)
      for (p of v)
        p.nodes?.a?.apply();
  });
}
function Ud(e, t, r, a, s, o, l, i) {
  var c = (l & Iu) !== 0 ? (l & ju) === 0 ? /* @__PURE__ */ md(r, !1, !1) : fa(r) : null, u = (l & Du) !== 0 ? fa(s) : null;
  return {
    v: c,
    i: u,
    e: Xn(() => (o(t, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function os(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & br) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ _s(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Yr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function ys(e, t, ...r) {
  var a = new io(e);
  Fa(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Fr);
}
function Kd(e, t, r) {
  var a = new io(e);
  Fa(() => {
    var s = t() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, Fr);
}
const Wd = () => performance.now(), Pr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => Wd(),
  tasks: /* @__PURE__ */ new Set()
};
function Rc() {
  const e = Pr.now();
  Pr.tasks.forEach((t) => {
    t.c(e) || (Pr.tasks.delete(t), t.f());
  }), Pr.tasks.size !== 0 && Pr.tick(Rc);
}
function Gd(e) {
  let t;
  return Pr.tasks.size === 0 && Pr.tick(Rc), {
    promise: new Promise((r) => {
      Pr.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      Pr.tasks.delete(t);
    }
  };
}
function zs(e, t) {
  xr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Xd(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Bl(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = Xd(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Vd = (e) => e;
function Zd(e, t, r) {
  var a = (
    /** @type {Effect} */
    xt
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
function ur(e, t, r, a) {
  var s = (e & Uu) !== 0, o = (e & Ku) !== 0, l = s && o, i = (e & Wu) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, v = t.style.overflow, f, g;
  function w() {
    return xr(() => u ??= r()(t, a?.() ?? /** @type {P} */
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
          zs(t, "introstart");
        },
        () => {
          zs(t, "introend"), f?.abort(), f = u = void 0, t.style.overflow = v;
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
          zs(t, "outrostart");
        },
        () => {
          zs(t, "outroend"), R?.();
        }
      );
    },
    stop: () => {
      f?.abort(), g?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    xt
  );
  if ((p.nodes.t ??= []).push(_), s && Ko) {
    var x = i;
    if (!x) {
      for (var S = (
        /** @type {Effect | null} */
        p.parent
      ); S && (S.f & Fr) !== 0; )
        for (; (S = S.parent) && (S.f & Zn) === 0; )
          ;
      x = !S || (S.f & ha) !== 0;
    }
    x && Da(() => {
      tn(() => _.in());
    });
  }
}
function Xs(e, t, r, a, s, o) {
  var l = a === 1;
  if (_u(t)) {
    var i, c = !1;
    return or(() => {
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
      abort: Et,
      deactivate: Et,
      reset: Et,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: f = Vd } = t;
  var g = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var w = Bl(d(0, 1));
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
        for (var z = Math.ceil(R / 16.666666666666668), Y = 0; Y <= z; Y += 1) {
          var j = x + S * f(Y / z), D = Bl(d(j, 1 - j));
          T.push(D), N ||= D.overflow === "hidden";
        }
      N && (e.style.overflow = "hidden"), _ = () => {
        var C = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return x + S * f(C / R);
      }, v && Gd(() => {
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
function rn(e, t, r) {
  Da(() => {
    var a = tn(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Pc(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Pc(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Jd() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Pc(e)) && (a && (a += " "), a += t);
  return a;
}
function co(e) {
  return typeof e == "object" ? Jd(e) : e ?? "";
}
const ql = [...` 	
\r\f \v\uFEFF`];
function Qd(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || ql.includes(a[l - 1])) && (i === a.length || ql.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function Hl(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function $d(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Hl(a)), s && (r += Hl(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function je(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[Fo]
  );
  if (l !== r || l === void 0) {
    var i = Qd(r, a, o);
    i == null ? e.removeAttribute("class") : t ? e.className = i : e.setAttribute("class", i), e[Fo] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function _o(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function It(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[jo]
  );
  if (s !== t) {
    var o = $d(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[jo] = t;
  } else a && (Array.isArray(a) ? (_o(e, r?.[0], a[0]), _o(e, r?.[1], a[1], "important")) : _o(e, r, a));
  return a;
}
function ls(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!ao(t))
      return Zu();
    for (var a of e.options)
      a.selected = t.includes(Yl(a));
    return;
  }
  for (a of e.options) {
    var s = Yl(a);
    if (wd(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Cs(e) {
  var t = new MutationObserver(() => {
    "__value" in e && ls(e, e.__value);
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
  }), bs(() => {
    t.disconnect();
  });
}
function Yl(e) {
  return "__value" in e ? e.__value : e.value;
}
const ef = Symbol("is custom element"), tf = Symbol("is html"), nf = Su ? "progress" : "PROGRESS";
function zr(e, t) {
  var r = pl(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== nf) || (e.value = t ?? "");
}
function rf(e, t) {
  var r = pl(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function oe(e, t, r, a) {
  var s = pl(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[ku] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && af(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function pl(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Yi] ??= {
      [ef]: e.nodeName.includes("-"),
      [tf]: e.namespaceURI === Xu
    }
  );
}
var Ul = /* @__PURE__ */ new Map();
function af(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Ul.get(t);
  if (r) return r;
  Ul.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = pu(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = ll(s);
  }
  return r;
}
function zc(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  sd(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = bo(e) ? wo(o) : o, r(o), yt !== null && a.add(yt), await Xr(), o !== (o = t())) {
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
  tn(t) == null && e.value && (r(bo(e) ? wo(e.value) : e.value), yt !== null && a.add(yt)), lo(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        yt
      );
      if (a.has(o))
        return;
    }
    bo(e) && s === wo(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function bo(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function wo(e) {
  return e === "" ? null : +e;
}
class ml {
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
          ml.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var sf = /* @__PURE__ */ new ml({
  box: "border-box"
});
function Vr(e, t, r) {
  var a = sf.observe(e, () => r(e[t]));
  Da(() => (tn(() => r(e[t])), a));
}
function yo(e, t) {
  return e === t || e?.[la] === t;
}
function Sn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    bn.r
  ), o = (
    /** @type {Effect} */
    xt
  );
  return Da(() => {
    var l, i;
    return lo(() => {
      l = i, i = [], tn(() => {
        yo(r(...i), e) || (t(e, ...i), l && yo(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Do; )
        c = c.parent;
      const u = () => {
        i && yo(r(...i), e) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function of(e, t, r = t) {
  var a = e === "x", s = () => xr(() => {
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
  }), Da(s), bs(() => {
    removeEventListener("scroll", s);
  });
}
function Cc(e, t) {
  ad(window, ["resize"], () => xr(() => t(window[e])));
}
function J(e, t, r, a) {
  var s = !0, o = (r & Hu) !== 0, l = (r & Yu) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ fs(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? tn(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let v;
  if (o) {
    var f = la in e || xu in e;
    v = Ma(e, t)?.set ?? (f && t in e ? (T) => e[t] = T : void 0);
  }
  var g, w = !1;
  o ? [g, w] = nd(() => (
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
  }, (r & qu) === 0)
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
  var x = !1, S = ((r & Bu) !== 0 ? fs : ms)(() => (x = !1, _()));
  o && n(S);
  var R = (
    /** @type {Effect} */
    xt
  );
  return (
    /** @type {() => V} */
    (function(T, N) {
      if (arguments.length > 0) {
        const z = N ? n(S) : o ? Ot(T) : T;
        return y(S, z), x = !0, i !== void 0 && (i = z), T;
      }
      return jr && x || (R.f & Bn) !== 0 ? S.v : n(S);
    })
  );
}
function wn(e) {
  bn === null && Ui(), Lt(() => {
    const t = tn(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function lf(e) {
  bn === null && Ui(), wn(() => () => tn(e));
}
const cf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(cf);
function uf(e) {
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
async function _r(e, t = {}) {
  const r = await fetch(e + uf(t));
  if (r.status === 401 && location.replace("/login"), !r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Qr(e, t) {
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
function Kl(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Wt = {
  // --- reads
  photos: (e) => _r("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => _r("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => _r("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => _r("/api/triage/counts", { ...Kl(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => _r("/api/triage/files"),
  screen: (e, t = {}) => _r("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => _r("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => _r("/api/triage/page", { ...Kl(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => _r("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Qr("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Qr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Qr("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Qr("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Qr("/api/stack", e),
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
  revealPhoto: (e) => Qr("/api/reveal", { id: e }),
  revealOrigin: (e) => Qr("/api/reveal", { origin: e }),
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
  rebuildStatus: () => _r("/api/triage/rebuild")
};
function df() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Oc(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Wl = ["B", "KB", "MB", "GB", "TB"];
function qn(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Wl.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Wl[r]}`;
}
function wt(e) {
  return (Number(e) || 0).toLocaleString();
}
const [ff, hf] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Nr(e, t = "long") {
  return (t === "long" ? ff : hf).format(uo(e));
}
const vf = new Intl.DateTimeFormat(void 0, { month: "long" }), _l = new Intl.DateTimeFormat(void 0, { month: "short" }), gf = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Lc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function uo(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function pf(e) {
  return e ? { name: _l.format(uo(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function mf(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = uo(e);
  return {
    month: _l.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: Lc.format(r)
  };
}
function _f(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = uo(e), s = e.slice(0, 4), o = gf.format(a), l = Lc.format(a);
  return t && r >= 164 ? [[(r >= 202 ? vf : _l).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const bl = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Nc = "photos.days";
function bf() {
  const e = localStorage.getItem(Nc);
  return bl.some(({ value: t }) => t === e) ? e : "above";
}
function wf(e) {
  return localStorage.setItem(Nc, e), e;
}
async function Er(e, t) {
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
const Gl = 2e3, Gn = {
  status: () => Er(""),
  drives: () => Er("/drives"),
  shots: () => Er("/shots"),
  pick: () => Er("/pick", {}),
  scan: (e) => Er("/scan", e === void 0 ? {} : { source: e }),
  add: () => Er("/add", {}),
  stop: () => Er("/stop", {}),
  drop: () => Er("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += Gl)
      await Er("/choose", { [e]: t.slice(r, r + Gl) });
  }
}, Xo = (e) => `/api/import/t/${e.s}.webp`, yf = (e) => `/api/import/p/${e.s}.webp`, xf = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Vs = (e) => xf[e.hint], Ic = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Vo = (e) => e ? Nr(e) : "No reliable date";
function kf(e) {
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
const Zo = (e, t, r = t + "s") => `${wt(e)} ${e === 1 ? t : r}`, Jo = (e, t) => [e && Zo(e, "photo"), t && Zo(t, "video")].filter(Boolean).join(" and "), Qo = "http://www.w3.org/2000/svg", ta = {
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
}, Cr = {
  ...ta,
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
}, Sf = [
  { dark: "tint", light: "tintLight", base: ta },
  { dark: "sheet", light: "sheetLight", base: Cr },
  { dark: "control", light: "controlLight", base: Cr },
  { dark: "ink", light: "inkLight", base: Cr },
  { dark: "tally", light: "tallyLight", base: Cr },
  { dark: "tallyInk", light: "tallyInkLight", base: Cr }
], $o = /* @__PURE__ */ new Set();
let Vn = { ...Cr };
function Mf() {
  return Vn;
}
function xo(e) {
  Vn = Af(e), wl();
  for (const t of $o) t(Vn);
  return Vn;
}
function Ef(e) {
  return $o.add(e), () => $o.delete(e);
}
function is(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function Tf(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: gn(is(e.r, t.r), 0, 255),
    g: gn(is(e.g, t.g), 0, 255),
    b: gn(is(e.b, t.b), 0, 255),
    a: gn(is(e.a, t.a), 0, 1)
  };
}
function Af(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(Cr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = Tf(t[a], s) : r[a] = is(t[a], s);
  return r;
}
function Kn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${$t(a, 3)})`;
}
function $t(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Xl(e, t) {
  const r = 0.4 + gn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - gn(t, 0, 100) / 100) };
}
function Vl(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? gn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return gn(o ** (0.1 + gn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Rf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Pf(e, t, r) {
  const a = gn(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const w = g / u * (Math.PI / 2);
    d.push([l * Math.cos(w) ** (2 / a), l * Math.sin(w) ** (2 / a)]);
  }
  const v = [], f = (g, w, _, p) => {
    let x = Math.atan2(g, -w);
    x < 0 && (x += Math.PI * 2);
    let S = Math.atan2(p, _);
    S < 0 && (S += Math.PI * 2);
    const R = $t(Vl(S, r), 3);
    v.push(`rgba(255, 255, 255, ${R}) ${$t(x / (Math.PI * 2) * 100, 2)}%`);
  };
  f(0, -o, 0, 1);
  for (const [g, w, _] of Rf)
    for (let p = 0; p <= u; p++) {
      const [x, S] = d[_ ? u - p : p];
      f(g * (i + x), w * (c + S), g * x ** (a - 1), -w * S ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${$t(Vl(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function wl() {
  const e = Vn, t = document.documentElement.style, r = Xl(e.refFresnelRange, e.refFresnelHardness), a = Xl(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${$t(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${$t(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Kn(e.tint)), t.setProperty("--glass-tint-light", Kn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Kn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Kn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Kn(e.control)), t.setProperty("--glass-ctl-light", Kn(e.controlLight)), t.setProperty("--glass-text-dark", Kn(e.ink)), t.setProperty("--glass-text-light", Kn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Kn(e.tally)), t.setProperty("--glass-tint-tally-light", Kn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Kn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Kn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${$t(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${$t(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${$t(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${$t(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${$t(e.shadowX)}px ${$t(-e.shadowY)}px ${$t(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String($t(gn(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${$t(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String($t(Math.log2(gn(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${$t(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${$t(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${$t(gn(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${$t(a.width)}px`), t.setProperty("--glass-glare-blur", `${$t(a.blur)}px`);
}
function gn(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function zf(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Cf = 0.75;
function Of(e, t, r) {
  const a = e / 2, s = t / 2, o = gn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (f, g) => zf(f - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let f = 0; f <= d; f++) {
    const g = 1 - f / d, w = Math.asin(gn(g * g, 0, 1)), _ = Math.asin(gn(Math.sin(w) / c, 0, 1));
    v[f] = Math.tan(w - _) * i;
  }
  return (f, g) => {
    const w = Math.max(-u(f, g), Cf);
    if (w >= i) return null;
    const _ = v[Math.round(w / i * d)];
    if (_ === 0) return null;
    const p = 0.75, x = u(f + p, g) - u(f - p, g), S = u(f, g + p) - u(f, g - p), R = Math.hypot(x, S);
    if (R === 0) return null;
    const T = -_ / R;
    return { dx: x * T, dy: S * T };
  };
}
function Lf(e, t, r, a) {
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
    u[p] = 128 + gn(Math.round(v[_] * w), -127, 127), u[p + 1] = 128 + gn(Math.round(f[_] * w), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const ko = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function So(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${$t(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const Nf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let ba = null, If = 0;
function Df() {
  if (ba) return ba;
  const e = document.createElementNS(Qo, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), ba = document.createElementNS(Qo, "defs"), e.appendChild(ba), document.body.appendChild(e), ba.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Nf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, ba;
}
function an(e) {
  const t = `glass-refract-${++If}`, r = document.createElementNS(Qo, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Df().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", Vn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Vn.blurEdge ? d : "");
  }
  function f() {
    const T = getComputedStyle(e), N = T.borderTopLeftRadius, z = Number.parseFloat(T.getPropertyValue("--glass-roundness"));
    return {
      ...Vn,
      shapeRadius: N.endsWith("px") ? Number.parseFloat(N) : Vn.shapeRadius,
      shapeRoundness: z ? 2 ** z : Vn.shapeRoundness
    };
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", Pf(a, s, f()));
  }
  function w() {
    if (a < 2 || s < 2) return;
    const T = f(), N = Lf(a, s, o, Of(a, s, T)), z = T.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${N.url}" result="map"/>` + So(N.scale * (1 + z), ko[0], "r") + So(N.scale, ko[1], "g") + So(N.scale * (1 - z), ko[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, v();
    const Y = getComputedStyle(e).backdropFilter.includes("url(");
    Y || (d = "", v()), e.classList.toggle("bends", Y), u = c.map((j) => Vn[j]).join(" ");
  }
  function _() {
    i || (i = requestAnimationFrame(() => {
      i = 0, w();
    }));
  }
  const p = new ResizeObserver(([T]) => {
    const N = T.borderBoxSize?.[0], z = N ? { w: Math.round(N.inlineSize), h: Math.round(N.blockSize) } : { w: Math.round(T.contentRect.width), h: Math.round(T.contentRect.height) };
    z.w === a && z.h === s || (a = z.w, s = z.h, g(), _());
  });
  p.observe(e);
  let x = null;
  function S() {
    x?.removeEventListener("change", S), o = devicePixelRatio, x = matchMedia(`(resolution: ${o}dppx)`), x.addEventListener("change", S), _();
  }
  S();
  const R = Ef(() => {
    g(), c.map((T) => Vn[T]).join(" ") !== u ? _() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), R(), p.disconnect(), x.removeEventListener("change", S), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Ff = /* @__PURE__ */ A('<h2 class="svelte-6fjrsh"> </h2>'), jf = /* @__PURE__ */ A("<section><!> <!></section>");
function yl(e, t) {
  let r = J(t, "title", 3, ""), a = J(t, "middle", 3, !1);
  var s = jf();
  let o;
  var l = h(s);
  {
    var i = (u) => {
      var d = Ff(), v = h(d);
      q(() => B(v, r())), k(u, d);
    };
    Q(l, (u) => {
      r() && u(i);
    });
  }
  var c = m(l, 2);
  ys(c, () => t.children), rn(s, (u) => an?.(u)), q(() => o = je(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), k(e, s);
}
var Bf = /* @__PURE__ */ A('<span class="where svelte-7wjaef"> </span>'), qf = /* @__PURE__ */ Dn('<path d="m15 25 6.5 6.5L34 18"></path>'), Hf = /* @__PURE__ */ Dn('<path d="M24 14v13M24 33.5v.1"></path>'), Yf = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Uf = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Kf = /* @__PURE__ */ A('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Wf = /* @__PURE__ */ A('<li class="dim svelte-7wjaef"> </li>'), Gf = /* @__PURE__ */ A('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Xf = /* @__PURE__ */ A('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Vf = /* @__PURE__ */ A('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Zf(e, t) {
  Tt(t, !0);
  const r = (i) => {
    var c = Bf(), u = h(c);
    q(
      (d) => {
        oe(c, "title", t.batch.source), B(u, d);
      },
      [() => fo(t.batch.source)]
    ), k(i, c);
  }, a = /* @__PURE__ */ I(() => t.batch.summary), s = /* @__PURE__ */ I(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ I(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ I(() => [
    [
      "Added",
      Jo(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && qn(n(a).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      n(a).discarded && wt(n(a).discarded)
    ],
    [
      "Already in the library",
      n(a).library && wt(n(a).library)
    ],
    [
      "Turned down before",
      n(a).turned_down && wt(n(a).turned_down)
    ],
    [
      "Repeats of another here",
      n(a).repeats && wt(n(a).repeats)
    ],
    [
      `Not photos or videos (${n(o)})`,
      n(s) && wt(n(s))
    ]
  ].filter((i) => i[1]));
  yl(e, {
    middle: !0,
    children: (i, c) => {
      var u = Vf(), d = Ze(u);
      let v;
      var f = m(h(d));
      {
        var g = (j) => {
          var D = qf();
          k(j, D);
        }, w = (j) => {
          var D = Hf();
          k(j, D);
        };
        Q(f, (j) => {
          n(a).complete ? j(g) : j(w, -1);
        });
      }
      var _ = m(d, 2);
      {
        var p = (j) => {
          var D = Yf(), C = m(Ze(D), 2), G = m(h(C));
          r(G), k(j, D);
        }, x = (j) => {
          var D = Uf(), C = m(Ze(D), 2), G = h(C);
          r(G), k(j, D);
        }, S = (j) => {
          var D = Gf(), C = m(Ze(D), 2), G = h(C), L = m(G);
          r(L);
          var $ = m(L), ee = m(C, 2), xe = h(ee);
          mt(xe, 17, () => n(a).problems, (le) => le.name + le.why, (le, pe) => {
            var ke = Kf(), ne = h(ke), me = h(ne), se = m(ne, 2), Se = h(se);
            q(() => {
              B(me, n(pe).name), B(Se, n(pe).why);
            }), k(le, ke);
          });
          var he = m(xe, 2);
          {
            var ae = (le) => {
              var pe = Wf(), ke = h(pe);
              q((ne) => B(ke, `and ${ne ?? ""} more`), [
                () => wt(n(a).problem_count - n(a).problems.length)
              ]), k(le, pe);
            };
            Q(he, (le) => {
              n(a).problem_count > n(a).problems.length && le(ae);
            });
          }
          q(
            (le) => {
              B(G, `${le ?? ""} in `), B($, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Zo(n(a).problem_count, "file")]
          ), k(j, D);
        };
        Q(_, (j) => {
          n(a).complete ? j(p) : n(a).checked ? j(S, -1) : j(x, 1);
        });
      }
      var R = m(_, 2);
      mt(R, 21, () => n(l), ([j, D]) => j, (j, D) => {
        var C = /* @__PURE__ */ I(() => oa(n(D), 2));
        let G = () => n(C)[0], L = () => n(C)[1];
        var $ = Xf(), ee = h($), xe = h(ee), he = m(ee), ae = h(he);
        q(() => {
          B(xe, G()), B(ae, L());
        }), k(j, $);
      });
      var T = m(R, 2), N = h(T), z = m(N, 2), Y = h(z);
      q(() => {
        v = je(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), B(Y, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), V("click", N, function(...j) {
        t.onread?.apply(this, j);
      }), V("click", z, () => {
        t.onread(), location.assign("/");
      }), k(i, u);
    },
    $$slots: { default: !0 }
  }), At();
}
Nt(["click"]);
const Jf = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function xl(e) {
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
  const o = ts(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Jf[e.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = ts(d)[ts(d).indexOf(t) + u];
    else if (d) {
      const v = ts(d);
      i = o[o.indexOf(u > 0 ? v[v.length - 1] : v[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const v = [...r.querySelectorAll("[data-col]")], f = v[v.indexOf(s) + u], g = f ? ts(f) : [];
      i = g.find((w) => w.dataset.current === "true") ?? g[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function ts(e) {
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
var Qf = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), $f = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Dc(e, t) {
  Tt(t, !0);
  let r = J(t, "items", 19, () => []), a = J(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ te(null), o = /* @__PURE__ */ te(0), l = /* @__PURE__ */ te(0);
  Lt(() => {
    y(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), y(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), wn(() => {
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
  var c = $f();
  Ft("pointerdown", un, (d) => n(s) && !n(s).contains(d.target) && a()()), Ft("scroll", un, () => a()()), Ft("blur", un, () => a()()), Ft("keydown", un, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  mt(c, 21, r, (d) => d.label, (d, v) => {
    var f = Qf(), g = h(f), w = h(g);
    q(() => B(w, n(v).label)), V("click", f, () => i(n(v))), k(d, f);
  }), Sn(c, (d) => y(s, d), () => n(s)), rn(c, (d) => an?.(d)), q(() => u = It(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), V("keydown", c, function(...d) {
    xl?.apply(this, d);
  }), V("contextmenu", c, (d) => d.preventDefault()), ur(1, c, () => Zs, () => ({ duration: 140 })), ur(2, c, () => Zs, () => ({ duration: 90 })), k(e, c), At();
}
Nt(["keydown", "contextmenu", "click"]);
var eh = /* @__PURE__ */ A('<button class="menu svelte-boz1c"> </button>'), th = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Mo(e, t) {
  Tt(t, !0);
  let r = J(t, "no", 3, "Keep reviewing"), a = J(t, "lasting", 3, !1), s = /* @__PURE__ */ te(void 0);
  Lt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = th(), l = h(o), i = h(l), c = h(i), u = m(i, 2);
  ys(u, () => t.children);
  var d = m(u, 2), v = h(d);
  {
    var f = (p) => {
      var x = eh(), S = h(x);
      q(() => B(S, r())), V("click", x, function(...R) {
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
  rn(o, (p) => an?.(p)), Sn(o, (p) => y(s, p), () => n(s)), q(() => {
    oe(o, "aria-label", t.title), B(c, t.title), w = je(g, 1, "menu svelte-boz1c", null, w, { go: !a(), lasting: a() }), B(_, t.yes);
  }), Ft("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), V("click", o, (p) => p.target === n(s) && t.onno()), V("keydown", o, (p) => p.stopPropagation()), V("click", g, function(...p) {
    t.onyes?.apply(this, p);
  }), k(e, o), At();
}
Nt(["click", "keydown"]);
const $r = 236, nh = 300, Sa = 6, js = 8, el = 12, rh = 42, Zl = 58, Fc = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function jc(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: Ic(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function ah(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Jl(r, s, a, t)), s = [];
  }, l = jc(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: i, top: a, height: Zl, indices: u }), a += Zl;
    for (const d of c) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (ea([v], t) < $r * 0.8) {
        o();
        const w = [[]];
        for (const p of d.items)
          ea([{ unit: d, items: w.at(-1) }], t) <= $r && w.push([]), w.at(-1).push(p);
        const _ = ea([{ unit: d, items: w[0] }], t);
        w.forEach((p, x) => {
          const S = x === w.length - 1;
          a = Jl(r, [{ unit: d, items: p, first: !x, last: S }], a, t, _);
        });
        continue;
      }
      const f = ea(s, t), g = ea([...s, v], t);
      s.length && g < $r && $r / g > f / $r && o(), s.push(v), ea(s, t) <= $r && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const Ta = (e) => e.unit.items.length > 1;
function Bc(e, t) {
  return Ta(e) || Ta(t) ? el : Sa;
}
function ea(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Sa * (s.items.length - 1) + (Ta(s) ? js * 2 : 0), o && (r -= Bc(e[o - 1], s));
    for (const l of s.items) a += Fc(l);
  }), a ? r / a : 1 / 0;
}
function Jl(e, t, r, a, s = 0) {
  const o = ea(t, a), l = s ? Math.min(o, s) : o <= nh ? o : $r, i = Math.round(l), c = t.some(Ta), { first: u, last: d } = t[0], v = c && u ? rh : 0, f = d ? js : Sa;
  c && e.at(-1)?.panels?.length === 0 && (r += el - Sa);
  const g = [], w = [];
  let _ = 0;
  t.forEach((x, S) => {
    S && (_ += Bc(t[S - 1], x));
    const R = Math.round(_);
    if (Ta(x) && (_ += js), x.items.forEach((T, N) => {
      N && (_ += Sa);
      const z = Math.round(_);
      _ += Fc(T) * l, g.push({ index: T.index, twin: T.twin, x: z, y: v, w: Math.round(_) - z, h: i });
    }), Ta(x)) {
      _ += js;
      const { g: T, size: N } = x.unit, z = s ? a : Math.round(_) - R;
      w.push({ g: T, size: N, x: R, w: z, h: v + i + f, label: u, last: d });
    }
  });
  const p = v + i + (c ? f : 0);
  return e.push({ top: r, height: p, tiles: g, panels: w }), r + p + (c ? d ? el : 0 : Sa);
}
function sh(e, t, r) {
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
function oh(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function Eo(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Bs = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function qc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const lh = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Ql(e, t, r, a = qc(t)) {
  const s = t.filter((l) => Bs[e].has(l, a, r)), o = jc(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function ih(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Hc(e) {
  try {
    const t = Uint8Array.from(atob(e), (L) => L.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, f = Math.max(3, v ? c ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : c ? 5 : 7);
    let w = c ? 6 : 5, _ = 0;
    const p = (L, $, ee) => {
      const xe = [];
      for (let he = 0; he < $; he++)
        for (let ae = he ? 0 : 1; ae * $ < L * ($ - he); ae++) {
          const le = t[w + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          xe.push((le / 7.5 - 1) * ee);
        }
      return xe;
    }, x = p(f, g, i), S = p(3, 3, u * 1.25), R = p(3, 3, d * 1.25), T = f / g, N = Math.max(1, Math.round(T > 1 ? 32 : 32 * T)), z = Math.max(1, Math.round(T > 1 ? 32 / T : 32)), Y = document.createElement("canvas");
    Y.width = N, Y.height = z;
    const j = Y.getContext("2d", { willReadFrequently: !0 }), D = j.createImageData(N, z), C = [], G = [];
    for (let L = 0, $ = 0; L < z; L++)
      for (let ee = 0; ee < N; ee++, $ += 4) {
        let xe = s, he = o, ae = l;
        for (let ne = 0; ne < f; ne++) C[ne] = Math.cos(Math.PI / N * (ee + 0.5) * ne);
        for (let ne = 0; ne < g; ne++) G[ne] = Math.cos(Math.PI / z * (L + 0.5) * ne);
        for (let ne = 0, me = 0; ne < g; ne++)
          for (let se = ne ? 0 : 1; se * g < f * (g - ne); se++, me++)
            xe += x[me] * C[se] * G[ne] * 2;
        for (let ne = 0, me = 0; ne < 3; ne++)
          for (let se = ne ? 0 : 1; se < 3 - ne; se++, me++) {
            const Se = C[se] * G[ne] * 2;
            he += S[me] * Se, ae += R[me] * Se;
          }
        const le = xe - 2 / 3 * he, pe = (3 * xe - le + ae) / 2, ke = pe - ae;
        D.data[$] = Math.max(0, Math.min(255, Math.round(255 * pe))), D.data[$ + 1] = Math.max(0, Math.min(255, Math.round(255 * ke))), D.data[$ + 2] = Math.max(0, Math.min(255, Math.round(255 * le))), D.data[$ + 3] = 255;
      }
    return j.putImageData(D, 0, 0), Y.toDataURL();
  } catch {
    return null;
  }
}
var ch = /* @__PURE__ */ A("<span> </span>"), uh = /* @__PURE__ */ A('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), dh = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function fh(e, t) {
  Tt(t, !0);
  const r = /* @__PURE__ */ I(() => [
    t.best && "Best",
    Vs(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = dh();
  let s, o;
  var l = h(a), i = h(l), c = m(l, 2);
  mt(c, 20, () => n(r), (g) => g, (g, w) => {
    var _ = ch();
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
      var w = dn("Discard");
      k(g, w);
    }, f = (g) => {
      var w = uh(), _ = Ze(w), p = h(_);
      q(() => B(p, t.shot.old ? "Turned down before" : "Discarded")), k(g, w);
    };
    Q(d, (g) => {
      t.kept ? g(v) : g(f, -1);
    });
  }
  q(
    (g, w) => {
      s = je(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), oe(a, "data-shot", t.shot.s), oe(a, "data-at", t.box.index), o = It(a, "", o, g), oe(l, "aria-label", t.shot.files[0]), oe(i, "src", w), oe(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Hc(t.shot.th)})` : null
      }),
      () => Xo(t.shot)
    ]
  ), V("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), V("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), V("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), k(e, a), At();
}
Nt(["contextmenu", "click"]);
const Yc = "photos.theme", Uc = "dark";
function kl() {
  return document.documentElement.dataset.theme === "light" ? "light" : Uc;
}
function hh() {
  const e = localStorage.getItem(Yc), t = e === "dark" || e === "light" ? e : Uc;
  return document.documentElement.dataset.theme = t, t;
}
function Sl(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(Yc, e), e;
}
var vh = /* @__PURE__ */ Dn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), gh = /* @__PURE__ */ Dn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), ph = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function tl(e, t) {
  Tt(t, !0);
  let r = /* @__PURE__ */ te(Ot(kl()));
  const a = /* @__PURE__ */ I(() => n(r) === "dark" ? "White background" : "Black background");
  var s = ph(), o = h(s), l = h(o);
  {
    var i = (u) => {
      var d = vh();
      k(u, d);
    }, c = (u) => {
      var d = gh();
      k(u, d);
    };
    Q(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  q(() => {
    oe(s, "title", n(a)), oe(s, "aria-label", n(a));
  }), V("click", s, () => y(r, Sl(n(r) === "dark" ? "light" : "dark"), !0)), k(e, s), At();
}
Nt(["click"]);
var mh = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), _h = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Kc(e, t) {
  Tt(t, !0);
  let r = J(t, "children", 3, void 0), a = J(t, "wide", 3, !1), s = J(t, "height", 15, 0);
  var o = _h();
  let l;
  var i = h(o), c = h(i), u = h(c), d = m(c, 2), v = h(d);
  {
    var f = (p) => {
      var x = Jn(), S = Ze(x);
      ys(S, r), k(p, x);
    }, g = (p) => {
      var x = mh();
      k(p, x);
    };
    Q(v, (p) => {
      r() ? p(f) : p(g, -1);
    });
  }
  var w = m(d, 2), _ = h(w);
  tl(_, {}), rn(i, (p) => an?.(p)), Da(() => Vr(i, "clientHeight", s)), q(() => l = je(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), V("click", u, () => location.assign("/")), k(e, o), At();
}
Nt(["click"]);
var bh = /* @__PURE__ */ A('<span class="hint svelte-nogjv9"> </span>'), wh = /* @__PURE__ */ A('<img alt="" decoding="sync" draggable="false"/>'), yh = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), xh = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), kh = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Sh = /* @__PURE__ */ A('<span class="best svelte-nogjv9">Best</span> ', 1), Mh = /* @__PURE__ */ A('<span class="which svelte-nogjv9"><!> alike</span>'), Eh = /* @__PURE__ */ A('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Th = /* @__PURE__ */ A('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Ah(e, t) {
  Tt(t, !0);
  const r = 15, a = /* @__PURE__ */ I(() => t.members[t.index]), s = /* @__PURE__ */ I(() => n(a).twin ?? t.group.find((K) => K.twin)?.twin), o = /* @__PURE__ */ I(() => {
    const K = t.members.findIndex((et) => et.g === n(a).g), Ce = t.members.filter((et) => et.g === n(a).g).length, Je = Ce > r ? t.index : K + Math.floor((Ce - 1) / 2), ct = Math.max(0, Math.min(Je - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(ct, ct + r).map((et, Fe) => ({ item: et, at: ct + Fe }));
  }), l = /* @__PURE__ */ I(() => t.members.map((K, Ce) => ({ item: K, at: Ce })).filter(({ item: K, at: Ce }) => Math.abs(Ce - t.index) < 2 || K.g === n(a).g && Math.abs(Ce - t.index) < 12));
  let i = /* @__PURE__ */ te(0), c = /* @__PURE__ */ te(0);
  function u(K) {
    if (!K.w || !K.h) return { w: n(i), h: n(c) };
    const Ce = Math.min(n(i) / K.w, n(c) / K.h);
    return { w: Math.round(K.w * Ce), h: Math.round(K.h * Ce) };
  }
  let d = /* @__PURE__ */ te(null);
  Lt(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ te(null);
  Lt(() => {
    t.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var f = Th(), g = h(f), w = h(g), _ = h(w), p = m(w, 2), x = h(p), S = m(p, 2);
  {
    var R = (K) => {
      var Ce = bh(), Je = h(Ce);
      q((ct) => B(Je, ct), [() => Vs(n(a))]), k(K, Ce);
    }, T = /* @__PURE__ */ I(() => Vs(n(a)));
    Q(S, (K) => {
      n(T) && K(R);
    });
  }
  var N = m(S, 4), z = h(N), Y = m(N, 2);
  rn(Y, (K) => an?.(K));
  var j = m(g, 2), D = h(j);
  rn(D, (K) => an?.(K));
  var C = m(D, 2);
  let G;
  var L = h(C);
  mt(L, 21, () => n(l), ({ item: K, at: Ce }) => K.s, (K, Ce) => {
    let Je = () => n(Ce).item, ct = () => n(Ce).at;
    const et = /* @__PURE__ */ I(() => u(Je()));
    var Fe = wh();
    let tt, ot;
    q(
      (ut, st) => {
        oe(Fe, "src", ut), tt = je(Fe, 1, "svelte-nogjv9", null, tt, { now: ct() === t.index }), ot = It(Fe, "", ot, st);
      },
      [
        () => yf(Je()),
        () => ({
          width: `${n(et).w ?? ""}px`,
          height: `${n(et).h ?? ""}px`,
          "background-image": `url(${Xo(Je()) ?? ""})`
        })
      ]
    ), k(K, Fe);
  });
  var $ = m(L, 2);
  {
    var ee = (K) => {
      var Ce = yh();
      k(K, Ce);
    };
    Q($, (K) => {
      n(s) && K(ee);
    });
  }
  var xe = m(C, 2);
  {
    var he = (K) => {
      const Ce = /* @__PURE__ */ I(() => u(n(s)));
      var Je = xh(), ct = h(Je), et = h(ct);
      let Fe;
      var tt = m(ct, 2), ot = h(tt);
      q(
        (ut) => {
          oe(et, "src", `/d/${n(s).s ?? ""}.webp`), Fe = It(et, "", Fe, {
            width: `${n(Ce).w ?? ""}px`,
            height: `${n(Ce).h ?? ""}px`
          }), B(ot, `Already in your library${ut ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Vo(n(s).t.slice(0, 10))}` : ""
        ]
      ), k(K, Je);
    };
    Q(xe, (K) => {
      n(s) && K(he);
    });
  }
  var ae = m(xe, 2);
  rn(ae, (K) => an?.(K));
  var le = m(j, 2), pe = h(le);
  mt(pe, 21, () => n(o), ({ item: K, at: Ce }) => K.s, (K, Ce) => {
    let Je = () => n(Ce).item, ct = () => n(Ce).at;
    var et = kh();
    let Fe;
    var tt = h(et);
    q(
      (ot) => {
        Fe = je(et, 1, "small svelte-nogjv9", null, Fe, {
          now: ct() === t.index,
          out: !t.kept[Je().s],
          linked: ct() > 0 && t.members[ct() - 1].g === Je().g
        }), oe(et, "aria-label", Je().files[0]), oe(tt, "src", ot);
      },
      [() => Xo(Je())]
    ), V("click", et, () => t.ongo(ct() - t.index)), k(K, et);
  }), Sn(pe, (K) => y(v, K), () => n(v));
  var ke = m(pe, 2), ne = h(ke);
  {
    var me = (K) => {
      var Ce = Mh(), Je = h(Ce);
      {
        var ct = (Fe) => {
          var tt = Sh(), ot = m(Ze(tt));
          q(() => B(ot, ` of ${t.group.length ?? ""}`)), k(Fe, tt);
        }, et = (Fe) => {
          var tt = dn();
          q((ot) => B(tt, `${ot ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), k(Fe, tt);
        };
        Q(Je, (Fe) => {
          t.best ? Fe(ct) : Fe(et, -1);
        });
      }
      k(K, Ce);
    };
    Q(ne, (K) => {
      t.group.length > 1 && K(me);
    });
  }
  var se = m(ne, 2);
  let Se;
  var Ae = h(se), Me = m(se, 2), ye = h(Me), De = m(ye), Ne = h(De), we = m(Me, 2);
  {
    var ze = (K) => {
      var Ce = Eh();
      V("click", Ce, function(...Je) {
        t.onbest?.apply(this, Je);
      }), k(K, Ce);
    };
    Q(we, (K) => {
      t.group.length > 1 && K(ze);
    });
  }
  rn(ke, (K) => an?.(K)), Sn(f, (K) => y(d, K), () => n(d)), q(
    (K, Ce, Je, ct) => {
      oe(f, "aria-label", n(a).files[0]), B(_, K), B(x, `${Ce ?? ""}${Je ?? ""} · ${ct ?? ""}`), B(z, `${t.index + 1} of ${t.members.length ?? ""}`), D.disabled = t.index === 0, G = je(C, 1, "svelte-nogjv9", null, G, { out: !t.kept[n(a).s] }), ae.disabled = t.index === t.members.length - 1, Se = je(se, 1, "state svelte-nogjv9", null, Se, { gone: !t.kept[n(a).s] }), B(Ae, t.kept[n(a).s] ? "Keeping" : "Discarded"), B(ye, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), B(Ne, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Vo(Ic(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => qn(n(a).bytes)
    ]
  ), Ft("cancel", f, (K) => {
    K.preventDefault(), t.onclose();
  }), Ft("wheel", f, (K) => K.preventDefault()), V("click", Y, function(...K) {
    t.onclose?.apply(this, K);
  }), V("click", D, () => t.ongo(-1)), Vr(L, "clientWidth", (K) => y(i, K)), Vr(L, "clientHeight", (K) => y(c, K)), V("click", ae, () => t.ongo(1)), V("click", Me, function(...K) {
    t.onflip?.apply(this, K);
  }), k(e, f), At();
}
Nt(["click"]);
var Rh = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Ph = /* @__PURE__ */ A('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), zh = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Ch = /* @__PURE__ */ A("<div><!></div>"), Oh = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Lh = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), Nh = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Ih = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), Dh = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Fh = /* @__PURE__ */ A('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), $l = /* @__PURE__ */ A("<li> </li>"), jh = /* @__PURE__ */ A('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Bh = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), qh = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), Hh = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Yh = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Uh = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Kh(e, t) {
  Tt(t, !0);
  let r = J(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ te([]), o = /* @__PURE__ */ te(Ot({})), l = /* @__PURE__ */ te(!1), i = /* @__PURE__ */ te(""), c = /* @__PURE__ */ te("all"), u = /* @__PURE__ */ te([]), d = /* @__PURE__ */ te(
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
  const N = /* @__PURE__ */ I(() => qc(n(s))), z = /* @__PURE__ */ I(() => new Set([...n(N).values()].filter((U) => U.length > 1).map((U) => Eo(U).s))), Y = /* @__PURE__ */ I(() => ah(n(u), n(x))), j = /* @__PURE__ */ I(() => n(Y).rows.filter((U) => U.top + U.height > n(S) - a && U.top < n(S) + n(R) + a)), D = /* @__PURE__ */ I(() => {
    const U = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const X of n(s))
      n(o)[X.s] ? (U.keeping += 1, U.bytes += X.bytes, X.k === "video" && (U.videos += 1)) : X.old || (U.discarding += 1);
    return U;
  }), C = /* @__PURE__ */ I(() => Jo(n(D).keeping - n(D).videos, n(D).videos)), G = /* @__PURE__ */ I(() => Object.keys(Bs).map((U) => [
    U,
    n(s).reduce((X, ge) => X + (Bs[U].has(ge, n(N), n(o)) ? 1 : 0), 0)
  ]));
  async function L() {
    try {
      y(s, lh((await Gn.shots()).shots)), y(o, Object.fromEntries(n(s).map((U) => [U.s, U.keep])), !0), n(l) ? y(u, Ql(n(c), n(s), n(o))) : await he(ee.view ?? n(c)), y(l, !0);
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
  wn(() => {
    const U = JSON.parse(sessionStorage.getItem($) ?? "{}");
    U.of === t.batch.created_at && (ee = U), L();
  });
  async function he(U) {
    xe();
    const X = U === n(c) && n(l) ? 0 : ee[U] ?? 0;
    y(c, U, !0), y(u, Ql(U, n(s), n(o), n(N))), y(d, 0), y(v, f = !1, !0), await Xr(), scrollTo(0, X);
  }
  let ae = Promise.resolve();
  function le(U) {
    for (const [X, ge] of U) n(o)[X] = ge;
    ae = ae.then(async () => {
      try {
        for (const X of [!0, !1]) {
          const ge = U.filter((Ie) => Ie[1] === X).map((Ie) => Ie[0]);
          ge.length && await Gn.choose(X ? "keep" : "discard", ge);
        }
        y(i, "");
      } catch (X) {
        await L(), y(i, `That was not saved. ${X.message}`);
      }
    });
  }
  function pe(U) {
    const X = U.filter(([ge, Ie]) => n(o)[ge.s] !== Ie).map(([ge, Ie]) => [ge.s, Ie]);
    return X.length ? (y(_, [
      ...n(_),
      X.map(([ge, Ie]) => [ge, !Ie])
    ]), le(X), !0) : !1;
  }
  function ke() {
    const U = n(_).at(-1);
    if (!U) return;
    y(_, n(_).slice(0, -1)), le(U);
    const X = n(u).findIndex((ge) => ge.s === U[0][0]);
    X >= 0 && Ae(X);
  }
  const ne = (U, X) => pe(n(N).get(U).map((ge) => [ge, X]));
  function me(U) {
    const X = Eo(n(N).get(U));
    pe(n(N).get(U).map((ge) => [ge, ge === X])), n(g) && n(u).includes(X) && Ae(n(u).indexOf(X));
  }
  function se(U) {
    y(d, U, !0), f = y(g, !0);
  }
  function Se(U) {
    const X = [
      { label: "Open", run: () => se(n(u).indexOf(U)) },
      {
        label: n(o)[U.s] ? "Discard" : "Keep",
        run: () => pe([[U, !n(o)[U.s]]])
      }
    ];
    return n(N).get(U.g).length < 2 ? X : [
      ...X,
      {
        label: "Keep only the best alike",
        run: () => me(U.g)
      },
      { label: "Keep all alike", run: () => ne(U.g, !0) },
      { label: "Discard all alike", run: () => ne(U.g, !1) }
    ];
  }
  async function Ae(U) {
    y(d, Math.min(Math.max(U, 0), n(u).length - 1), !0), y(v, f = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Xr();
    const X = Me(n(d));
    if (!X) return;
    const ge = n(T) + 30;
    X.top < scrollY ? scrollTo({ top: X.top - 12 }) : X.top + X.height + ge > scrollY + innerHeight - 90 && scrollTo({ top: X.top + X.height + ge - innerHeight + 90 });
  }
  const Me = (U) => n(Y).rows.find((X) => X.tiles?.some((ge) => ge.index === U));
  function ye() {
    const U = Me(n(d)), X = U && U.top + n(T) + 30 - scrollY;
    return f && U && X + U.height > n(T) && X < innerHeight;
  }
  function De(U) {
    if (!U.movementX && !U.movementY) return;
    const X = U.target.closest("[data-shot]");
    X && (y(d, Number(X.dataset.at), !0), f = !0, y(v, !1));
  }
  function Ne(U) {
    if (n(w) || n(p) || !n(u).length || U.altKey || U.metaKey) return;
    const X = U.key.length === 1 ? U.key.toLowerCase() : U.key, ge = n(u)[n(d)];
    if (U.ctrlKey) {
      if (X !== "z") return;
      ke();
    } else if (X === "Escape") y(g, !1);
    else if (X === "?") y(w, "keys");
    else if (X === "u") ke();
    else {
      if ((X === "Enter" || X === " ") && U.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (we.has(X)) {
        if (!n(g) && !ye()) Ae(K());
        else if (n(g) && (X === "ArrowUp" || X === "ArrowDown"))
          Ae(oh(n(u), n(d), X === "ArrowDown" ? 1 : -1));
        else if (X.startsWith("Arrow")) Ae(sh(n(Y).rows, n(d), X));
        else if (X === "Enter" || X === " ")
          y(g, !n(g)), y(v, !0);
        else if (X === "a") ne(ge.g, !0);
        else if (X === "b") me(ge.g);
        else if (X === "k") pe([[ge, !0]]);
        else if ((X === "x" || X === "Delete") && U.shiftKey) ne(ge.g, !1);
        else if (X === "x" || X === "Delete") {
          const Ie = n(o)[ge.s];
          pe([[ge, !Ie]]), Ie && n(g) && Ae(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !U.ctrlKey && X.length === 1 && y(v, f, !0), U.preventDefault();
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
    const X = U.filter((ge) => n(u)[ge].k === "video").length;
    return Jo(U.length - X, X);
  }
  function K() {
    return n(Y).rows.find((X) => X.tiles?.some((ge) => ge.index !== void 0) && X.top >= scrollY)?.tiles.find((X) => X.index !== void 0).index ?? 0;
  }
  function Ce(U) {
    const X = n(N).get(U.g), ge = X.filter((rt) => n(o)[rt.s]), Ie = U.size < X.length ? `${U.size} of ${X.length} alike` : `${X.length} alike`;
    return {
      several: X.length > 1,
      says: X.length > 1 ? Ie : "Like one you have",
      twin: X.length > 1 && X.some((rt) => rt.twin) ? "and like one you have" : "",
      keeping: ge.length < X.length ? `keeping ${ge.length ? wt(ge.length) : "none"}` : "",
      best: ge.length === 1 && ge[0] === Eo(X),
      all: ge.length === X.length,
      none: !ge.length
    };
  }
  var Je = Uh();
  Ft("keydown", un, Ne), Ft("pagehide", un, xe);
  var ct = Ze(Je);
  Kc(ct, {
    wide: !0,
    get height() {
      return n(T);
    },
    set height(U) {
      y(T, U, !0);
    },
    children: (U, X) => {
      var ge = Jn(), Ie = Ze(ge);
      mt(Ie, 17, () => n(G), ([rt, at]) => rt, (rt, at) => {
        var Ve = /* @__PURE__ */ I(() => oa(n(at), 2));
        let O = () => n(Ve)[0], ve = () => n(Ve)[1];
        var Ee = Jn(), Z = Ze(Ee);
        {
          var de = (fe) => {
            var H = Rh();
            let ie;
            var Be = h(H), Ke = m(Be), Ge = h(Ke);
            q(
              (Le) => {
                ie = je(H, 1, "menu", null, ie, { on: n(c) === O() }), oe(H, "aria-pressed", n(c) === O()), B(Be, `${Bs[O()].label ?? ""} `), B(Ge, Le);
              },
              [() => wt(ve())]
            ), V("click", H, () => he(O())), k(fe, H);
          };
          Q(Z, (fe) => {
            (ve() || O() === "all" || O() === n(c)) && fe(de);
          });
        }
        k(rt, Ee);
      }), k(U, ge);
    },
    $$slots: { default: !0 }
  });
  var et = m(ct, 2);
  let Fe;
  var tt = h(et);
  let ot;
  mt(tt, 21, () => n(j), (U) => U.top, (U, X) => {
    var ge = Jn(), Ie = Ze(ge);
    {
      var rt = (Ve) => {
        var O = Lh();
        let ve;
        var Ee = h(O);
        mt(Ee, 17, () => n(X).panels, (de) => de.x, (de, fe) => {
          var H = Ch();
          let ie, Be;
          var Ke = h(H);
          {
            var Ge = (Le) => {
              const Oe = /* @__PURE__ */ I(() => Ce(n(fe)));
              var qe = zh(), He = Ze(qe), lt = h(He), vt = h(lt), it = m(lt, 2);
              {
                var gt = (Bt) => {
                  var Gt = dn();
                  q((ce) => B(Gt, ce), [
                    () => [n(Oe).twin, n(Oe).keeping].filter(Boolean).join(", ")
                  ]), k(Bt, Gt);
                };
                Q(it, (Bt) => {
                  n(fe).w > 480 && Bt(gt);
                });
              }
              var jt = m(He, 2);
              {
                var Jt = (Bt) => {
                  var Gt = Ph(), ce = Ze(Gt), Te = m(ce, 2), Ue = m(Te, 2);
                  q(() => {
                    ce.disabled = n(Oe).best, Te.disabled = n(Oe).all, Ue.disabled = n(Oe).none;
                  }), V("click", ce, () => me(n(fe).g)), V("click", Te, () => ne(n(fe).g, !0)), V("click", Ue, () => ne(n(fe).g, !1)), k(Bt, Gt);
                };
                Q(jt, (Bt) => {
                  n(Oe).several && Bt(Jt);
                });
              }
              q(() => B(vt, n(Oe).says)), k(Le, qe);
            };
            Q(Ke, (Le) => {
              n(fe).label && Le(Ge);
            });
          }
          q(() => {
            ie = je(H, 1, "panel svelte-1bn1j5r", null, ie, { first: n(fe).label, last: n(fe).last }), Be = It(H, "", Be, {
              left: `${n(fe).x ?? ""}px`,
              width: `${n(fe).w ?? ""}px`,
              height: `${n(fe).h ?? ""}px`
            });
          }), k(de, H);
        });
        var Z = m(Ee, 2);
        mt(Z, 17, () => n(X).tiles, (de) => de.twin ? `twin ${de.x}` : n(u)[de.index].s, (de, fe) => {
          var H = Jn(), ie = Ze(H);
          {
            var Be = (Ge) => {
              var Le = Oh();
              let Oe;
              var qe = h(Le);
              q(() => {
                Oe = It(Le, "", Oe, {
                  left: `${n(fe).x ?? ""}px`,
                  top: `${n(fe).y ?? ""}px`,
                  width: `${n(fe).w ?? ""}px`,
                  height: `${n(fe).h ?? ""}px`
                }), oe(qe, "src", `/t/${n(fe).twin.s ?? ""}.webp`);
              }), k(Ge, Le);
            }, Ke = (Ge) => {
              const Le = /* @__PURE__ */ I(() => n(u)[n(fe).index]);
              {
                let Oe = /* @__PURE__ */ I(() => n(z).has(n(Le).s)), qe = /* @__PURE__ */ I(() => n(v) && n(d) === n(fe).index);
                fh(Ge, {
                  get shot() {
                    return n(Le);
                  },
                  get box() {
                    return n(fe);
                  },
                  get kept() {
                    return n(o)[n(Le).s];
                  },
                  get best() {
                    return n(Oe);
                  },
                  get focused() {
                    return n(qe);
                  },
                  onopen: () => se(n(fe).index),
                  onflip: () => pe([[n(Le), !n(o)[n(Le).s]]]),
                  onmenu: (He) => {
                    He.preventDefault(), y(d, n(fe).index, !0), y(p, { x: He.clientX, y: He.clientY, shot: n(Le) });
                  }
                });
              }
            };
            Q(ie, (Ge) => {
              n(fe).twin ? Ge(Be) : Ge(Ke, -1);
            });
          }
          k(de, H);
        }), q(() => ve = It(O, "", ve, {
          top: `${n(X).top ?? ""}px`,
          height: `${n(X).height ?? ""}px`
        })), k(Ve, O);
      }, at = (Ve) => {
        var O = Nh();
        let ve;
        var Ee = h(O), Z = m(Ee), de = h(Z);
        q(
          (fe, H) => {
            ve = It(O, "", ve, { top: `${n(X).top ?? ""}px` }), B(Ee, `${fe ?? ""} `), B(de, H);
          },
          [
            () => Vo(n(X).day),
            () => ze(n(X).indices)
          ]
        ), k(Ve, O);
      };
      Q(Ie, (Ve) => {
        n(X).tiles ? Ve(rt) : Ve(at, -1);
      });
    }
    k(U, ge);
  });
  var ut = m(tt, 2);
  {
    var st = (U) => {
      var X = Ih(), ge = h(X);
      q(() => B(ge, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(U, X);
    };
    Q(ut, (U) => {
      n(l) && !n(u).length && U(st);
    });
  }
  var St = m(et, 2);
  {
    var Re = (U) => {
      var X = Fh(), ge = h(X);
      {
        var Ie = (Ge) => {
          var Le = Dh(), Oe = h(Le);
          q(() => B(Oe, n(i) || r())), k(Ge, Le);
        };
        Q(ge, (Ge) => {
          (n(i) || r()) && Ge(Ie);
        });
      }
      var rt = m(ge, 2), at = h(rt);
      let Ve;
      var O = m(h(at)), ve = h(O), Ee = m(O, 4);
      let Z;
      var de = h(Ee), fe = m(at, 2), H = m(fe, 2), ie = m(H, 2), Be = m(ie, 2), Ke = h(Be);
      rn(rt, (Ge) => an?.(Ge)), q(
        (Ge, Le, Oe) => {
          Ve = It(at, "", Ve, Ge), B(ve, Le), Z = je(Ee, 1, "svelte-1bn1j5r", null, Z, { some: n(D).discarding }), B(de, Oe), ie.disabled = !n(_).length, Be.disabled = !n(l), B(Ke, n(C) ? `Add ${n(C)}` : "Finish");
        },
        [
          () => ({ "--digits": `${wt(n(s).length).length ?? ""}ch` }),
          () => wt(n(D).keeping),
          () => wt(n(D).discarding)
        ]
      ), V("click", fe, () => y(w, "cancel")), V("click", H, () => y(w, "keys")), V("click", ie, ke), V("click", Be, () => y(w, "add")), k(U, X);
    };
    Q(St, (U) => {
      (n(l) || n(i)) && U(Re);
    });
  }
  var Qe = m(St, 2);
  {
    var Ye = (U) => {
      {
        let X = /* @__PURE__ */ I(() => Se(n(p).shot));
        Dc(U, {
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
    Q(Qe, (U) => {
      n(p) && U(Ye);
    });
  }
  var ft = m(Qe, 2);
  {
    var $e = (U) => {
      const X = /* @__PURE__ */ I(() => n(N).get(n(u)[n(d)].g));
      {
        let ge = /* @__PURE__ */ I(() => n(z).has(n(u)[n(d)].s));
        Ah(U, {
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
            return n(X);
          },
          ongo: (Ie) => Ae(n(d) + Ie),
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
    Q(ft, (U) => {
      n(g) && n(u)[n(d)] && U($e);
    });
  }
  var We = m(ft, 2);
  {
    var _t = (U) => {
      {
        let X = /* @__PURE__ */ I(() => n(C) ? `Add ${n(C)}?` : "Finish without adding any?"), ge = /* @__PURE__ */ I(() => n(C) ? `Add ${n(C)}` : "Finish");
        Mo(U, {
          get title() {
            return n(X);
          },
          get yes() {
            return n(ge);
          },
          onno: () => y(w, ""),
          onyes: async () => {
            y(w, ""), await ae, t.onadd();
          },
          children: (Ie, rt) => {
            var at = jh(), Ve = h(at);
            {
              var O = (H) => {
                var ie = $l(), Be = h(ie);
                q((Ke) => B(Be, `${Ke ?? ""} will be copied into the library.`), [() => qn(n(D).bytes)]), k(H, ie);
              };
              Q(Ve, (H) => {
                n(C) && H(O);
              });
            }
            var ve = m(Ve, 2);
            {
              var Ee = (H) => {
                var ie = $l(), Be = h(ie);
                q((Ke) => B(Be, `The ${Ke ?? ""} discarded will be remembered as turned down.`), [() => wt(n(D).discarding)]), k(H, ie);
              };
              Q(ve, (H) => {
                n(D).discarding && H(Ee);
              });
            }
            var Z = m(ve, 2), de = m(h(Z)), fe = h(de);
            q(
              (H) => {
                oe(de, "title", t.batch.source), B(fe, H);
              },
              [() => fo(t.batch.source)]
            ), k(Ie, at);
          },
          $$slots: { default: !0 }
        });
      }
    }, zt = (U) => {
      Mo(U, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => y(w, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (X, ge) => {
          var Ie = Bh();
          k(X, Ie);
        },
        $$slots: { default: !0 }
      });
    }, Ct = (U) => {
      Mo(U, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => y(w, ""),
        onyes: () => y(w, ""),
        children: (X, ge) => {
          var Ie = Yh(), rt = Ze(Ie);
          mt(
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
            ([at, Ve]) => at,
            (at, Ve) => {
              var O = /* @__PURE__ */ I(() => oa(Ve, 2));
              let ve = () => n(O)[0], Ee = () => n(O)[1];
              var Z = Hh(), de = Ze(Z);
              mt(de, 20, () => ve().split(" "), (ie) => ie, (ie, Be) => {
                var Ke = qh(), Ge = h(Ke);
                q(() => B(Ge, Be)), k(ie, Ke);
              });
              var fe = m(de, 2), H = h(fe);
              q(() => B(H, Ee())), k(at, Z);
            }
          ), k(X, Ie);
        },
        $$slots: { default: !0 }
      });
    };
    Q(We, (U) => {
      n(w) === "add" ? U(_t) : n(w) === "cancel" ? U(zt, 1) : n(w) === "keys" && U(Ct, 2);
    });
  }
  q(() => {
    Fe = It(et, "", Fe, { "padding-top": `${n(T) + 30}px` }), ot = It(tt, "", ot, { height: `${n(Y).height ?? ""}px` });
  }), of("y", () => n(S), (U) => y(S, U, !0)), Cc("innerHeight", (U) => y(R, U, !0)), V("pointermove", tt, De), Vr(tt, "clientWidth", (U) => y(x, U)), k(e, Je), At();
}
Nt(["click", "pointermove"]);
var Wh = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Gh = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv"> </div>'), Xh = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), Vh = /* @__PURE__ */ A(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Zh(e, t) {
  Tt(t, !0);
  let r = J(t, "error", 3, ""), a = /* @__PURE__ */ te(""), s = /* @__PURE__ */ te(
    null
    // until the first answer
  ), o = /* @__PURE__ */ te(!1), l = /* @__PURE__ */ te(""), i = /* @__PURE__ */ te(""), c = /* @__PURE__ */ te(void 0);
  async function u() {
    y(s, (await Gn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  wn(() => {
    u();
    const f = setInterval(u, 4e3);
    return () => clearInterval(f);
  });
  async function d() {
    y(o, !0), y(i, "");
    try {
      const f = (await Gn.pick()).path;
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
  yl(e, {
    title: "Where are the new photos?",
    children: (f, g) => {
      var w = Vh(), _ = m(Ze(w), 2);
      mt(
        _,
        17,
        () => n(s) ?? [],
        (C) => C.path,
        (C, G) => {
          var L = Wh(), $ = m(h(L), 2), ee = h($), xe = h(ee), he = m(ee, 2), ae = h(he), le = m($, 2), pe = h(le);
          q(
            (ke, ne) => {
              L.disabled = !!n(l), oe(L, "title", n(G).path), B(xe, n(G).label || "Card"), B(ae, `${ke ?? ""} · ${ne ?? ""} on it`), B(pe, n(l) === n(G).path ? "Starting…" : "Find new photos");
            },
            [
              () => fo(n(G).path, 40),
              () => qn(n(G).used)
            ]
          ), V("click", L, () => v(n(G).path)), k(C, L);
        },
        (C) => {
          var G = Gh(), L = h(G);
          q(() => B(L, n(s) ? "Put a card in and it will show up here." : "")), k(C, G);
        }
      );
      var p = m(_, 2), x = m(h(p), 2), S = h(x);
      ec(S);
      var R = m(S, 2), T = h(R), N = m(R, 2);
      let z;
      var Y = h(N);
      Sn(N, (C) => y(c, C), () => n(c));
      var j = m(p, 2);
      {
        var D = (C) => {
          var G = Xh(), L = h(G);
          q(() => B(L, n(i) || r())), k(C, G);
        };
        Q(j, (C) => {
          (n(i) || r()) && C(D);
        });
      }
      q(
        (C, G) => {
          oe(S, "title", n(a)), R.disabled = n(o), B(T, n(o) ? "Choosing…" : "Choose…"), z = je(N, 1, "menu", null, z, C), N.disabled = G, B(Y, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Ft("submit", p, (C) => {
        C.preventDefault(), v(n(a));
      }), zc(S, () => n(a), (C) => y(a, C)), V("click", R, d), k(f, w);
    },
    $$slots: { default: !0 }
  }), At();
}
Nt(["click"]);
var Jh = /* @__PURE__ */ A('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Qh = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), $h = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), ev = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), tv = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), nv = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), rv = /* @__PURE__ */ A('<button class="menu">Cancel import</button>'), av = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), sv = /* @__PURE__ */ A('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), ov = /* @__PURE__ */ A('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function lv(e, t) {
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
  ], s = /* @__PURE__ */ I(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ I(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ I(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ I(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ I(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (w) => n(c) ? qn(w) : wt(w), d = /* @__PURE__ */ I(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ I(() => n(d) > 0.05 ? kf(n(l).left) : ""), f = /* @__PURE__ */ I(() => a.filter(([w]) => w === "new" || t.batch?.counts[w])), g = /* @__PURE__ */ I(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let w = /* @__PURE__ */ I(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    yl(e, {
      get title() {
        return n(w);
      },
      children: (_, p) => {
        var x = ov(), S = Ze(x), R = h(S), T = m(S, 2);
        {
          var N = (z) => {
            var Y = sv(), j = Ze(Y);
            Wo(j, () => n(i), (ke) => {
              var ne = Jh();
              let me;
              var se = h(ne);
              let Se;
              q(
                (Ae) => {
                  me = je(ne, 1, "track svelte-1p70u5a", null, me, { unknown: t.running && !n(d) }), oe(ne, "aria-label", r[n(o)[n(i)]]), oe(ne, "aria-valuenow", Ae), Se = It(se, "", Se, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), k(ke, ne);
            });
            var D = m(j, 2), C = h(D), G = h(C), L = m(C, 2), $ = h(L), ee = m(D, 2);
            mt(ee, 22, () => n(o), (ke) => ke, (ke, ne, me) => {
              var se = $h();
              let Se;
              var Ae = h(se), Me = h(Ae);
              {
                var ye = (Ne) => {
                  var we = Qh();
                  k(Ne, we);
                };
                Q(Me, (Ne) => {
                  n(me) < n(i) && Ne(ye);
                });
              }
              var De = m(Ae);
              q(() => {
                oe(se, "aria-current", n(me) === n(i) ? "step" : void 0), Se = je(se, 1, "svelte-1p70u5a", null, Se, {
                  done: n(me) < n(i),
                  now: n(me) === n(i),
                  still: !t.running
                }), B(De, ` ${r[ne] ?? ""}`);
              }), k(ke, se);
            });
            var xe = m(ee, 2);
            {
              var he = (ke) => {
                var ne = tv(), me = h(ne), se = h(me), Se = h(se), Ae = m(se), Me = h(Ae), ye = m(me, 2);
                mt(ye, 17, () => n(f), ([De, Ne]) => De, (De, Ne) => {
                  var we = /* @__PURE__ */ I(() => oa(n(Ne), 2));
                  let ze = () => n(we)[0], K = () => n(we)[1];
                  var Ce = ev(), Je = h(Ce), ct = h(Je), et = m(Je), Fe = h(et);
                  q(
                    (tt) => {
                      je(Ce, 1, co(ze()), "svelte-1p70u5a"), B(ct, tt), B(Fe, K());
                    },
                    [
                      () => t.batch?.files ? wt(t.batch.counts[ze()] ?? 0) : "–"
                    ]
                  ), k(De, Ce);
                }), q(
                  (De, Ne) => {
                    B(Se, De), B(Me, `found${Ne ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? wt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${qn(t.batch.bytes)}` : ""
                  ]
                ), k(ke, ne);
              };
              Q(xe, (ke) => {
                n(s) || ke(he);
              });
            }
            var ae = m(xe, 2);
            {
              var le = (ke) => {
                var ne = nv(), me = m(h(ne), 2);
                V("click", me, function(...se) {
                  t.onstop?.apply(this, se);
                }), k(ke, ne);
              }, pe = (ke) => {
                var ne = av(), me = h(ne);
                let se;
                var Se = h(me), Ae = m(me, 2);
                {
                  var Me = (De) => {
                    var Ne = rv();
                    V("click", Ne, function(...we) {
                      t.oncancel?.apply(this, we);
                    }), k(De, Ne);
                  };
                  Q(Ae, (De) => {
                    n(s) || De(Me);
                  });
                }
                var ye = m(Ae, 2);
                q(
                  (De) => {
                    se = je(me, 1, "svelte-1p70u5a", null, se, De), B(Se, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), V("click", ye, function(...De) {
                  t.oncontinue?.apply(this, De);
                }), k(ke, ne);
              };
              Q(ae, (ke) => {
                t.running ? ke(le) : ke(pe, -1);
              });
            }
            q(
              (ke) => {
                B(G, `${ke ?? ""} `), B($, t.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), k(z, Y);
          };
          Q(T, (z) => {
            t.running !== "drop" && z(N);
          });
        }
        q(
          (z) => {
            oe(S, "title", t.batch?.source), B(R, `${z ?? ""} `);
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
Nt(["click"]);
var iv = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), cv = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), uv = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function dv(e, t) {
  Tt(t, !0);
  let r = /* @__PURE__ */ te(null), a = /* @__PURE__ */ te("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ te(Ot(localStorage.getItem(s)));
  const l = /* @__PURE__ */ I(() => n(r)?.batch ?? null), i = /* @__PURE__ */ I(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      y(r, await Gn.status(), !0), y(a, "");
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
  Lt(() => {
    const _ = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], p = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = _ ? `${_}…` : p ?? "Add photos";
  }), wn(() => {
    let _ = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), _ = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(_);
  });
  function d() {
    y(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = Jn(), f = Ze(v);
  {
    var g = (_) => {
      {
        let p = /* @__PURE__ */ I(() => n(r).error || n(a));
        Kh(_, {
          get batch() {
            return n(l);
          },
          onadd: () => u(Gn.add),
          oncancel: () => u(Gn.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, w = (_) => {
      var p = uv(), x = Ze(p);
      Kc(x, {});
      var S = m(x, 2), R = h(S);
      {
        var T = (D) => {
          var C = iv(), G = h(C);
          q(() => B(G, n(a) || "Loading…")), k(D, C);
        }, N = (D) => {
          var C = cv();
          k(D, C);
        }, z = (D) => {
          {
            let C = /* @__PURE__ */ I(() => n(a) || n(r).error);
            Zh(D, {
              onscan: (G) => u(() => Gn.scan(G)),
              get error() {
                return n(C);
              }
            });
          }
        }, Y = (D) => {
          Zf(D, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, j = (D) => {
          {
            let C = /* @__PURE__ */ I(() => n(i) === "start" ? null : n(l)), G = /* @__PURE__ */ I(() => n(a) || n(r).error);
            lv(D, {
              get batch() {
                return n(C);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(G);
              },
              onstop: () => u(Gn.stop),
              oncontinue: () => u(() => n(i) === "adding" ? Gn.add() : Gn.scan()),
              oncancel: () => u(Gn.drop)
            });
          }
        };
        Q(R, (D) => {
          n(r) === null ? D(T) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? D(z, 2) : n(i) === "done" && !n(r).running ? D(Y, 3) : D(j, -1) : D(N, 1);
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
class fv {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, r) {
    this.#e = t, this.#n = tc(r);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const hv = /\(.+\)/, vv = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class gv extends fv {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, r) {
    let a = hv.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => vv.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(a);
    super(
      () => s.matches,
      (o) => Ld(s, "change", o)
    );
  }
}
const La = "G:\\photos", ei = [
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
function Wc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = La.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Ml(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function pv(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const ti = { width: "wide", height: "tall", long_edge: "on the long side" };
function Qs(e) {
  const { column: t, op: r, value: a } = e;
  if (t in ti)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${ti[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function mv(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Gc(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && mv(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const Os = (e, t = Et, r = Et, a = Et, s = Et) => {
  var o = _v(), l = h(o), i = h(l), c = m(l, 2), u = h(c), d = h(u), v = m(u, 2), f = h(v);
  q(
    (g, w) => {
      je(l, 1, co(t()), "svelte-1vgp6n7"), B(i, r()), B(d, g), B(f, w);
    },
    [
      () => a() === void 0 ? "…" : wt(a()),
      () => a() === void 0 ? "" : qn(s())
    ]
  ), k(e, o);
};
var _v = /* @__PURE__ */ A('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), bv = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function wv(e, t) {
  Tt(t, !0);
  let r = J(t, "counts", 3, null), a = J(t, "files", 3, null), s = J(t, "filesAt", 3, null), o = J(t, "stale", 3, !1), l = J(t, "busy", 3, !1);
  const i = /* @__PURE__ */ I(() => a() === "loading");
  var c = bv(), u = h(c);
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
  var T = m(p, 2), N = h(T), z = m(_, 2);
  let Y;
  var j = h(z);
  {
    var D = ($) => {
      var ee = dn("This can take half a minute.");
      k($, ee);
    }, C = ($) => {
      var ee = dn("Rules changed since this count. Recounting can take half a minute.");
      k($, ee);
    }, G = ($) => {
      var ee = dn();
      q(() => B(ee, `Saved rules only, counted at ${s() ?? ""}.`)), k($, ee);
    }, L = ($) => {
      var ee = dn("Not counted yet.");
      k($, ee);
    };
    Q(j, ($) => {
      n(i) ? $(D) : o() ? $(C, 1) : a() ? $(G, 2) : $(L, -1);
    });
  }
  q(() => {
    d = je(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), x = je(p, 1, "svelte-1vgp6n7", null, x, { outdated: o() || n(i) }), T.disabled = n(i), B(N, n(i) ? "Counting…" : "Recount"), Y = je(z, 1, "svelte-1vgp6n7", null, Y, { stale: o() });
  }), V("click", T, function(...$) {
    t.onfiles?.apply(this, $);
  }), k(e, c), At();
}
Nt(["click"]);
function Xc(e, t) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < e.total;
  return (e?.dimensions ?? []).filter(
    (a) => r(a) || t[a.name]?.length
  );
}
function yv(e, t, r) {
  const a = t[e.name] ?? [];
  return e.one && !a.length ? r === e.options[0]?.value : a.includes(r);
}
function xv(e, t, r) {
  if (e.one) return r === e.options[0].value ? [] : [r];
  const a = t[e.name] ?? [];
  return a.includes(r) ? a.filter((s) => s !== r) : [...a, r];
}
function Vc(e, t) {
  return e.flatMap(
    (r) => (t[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
let ni = "";
var kv = /* @__PURE__ */ A('<span class="badge"> </span>'), Sv = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Mv = /* @__PURE__ */ A('<button class="link">Clear</button>'), Ev = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Tv = /* @__PURE__ */ A('<span class="n"> </span>'), Av = /* @__PURE__ */ A('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Rv = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), Pv = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), zv = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Zc(e, t) {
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
    const [N, z] = [
      l[r()[T - 1]?.name],
      l[r()[T].name]
    ];
    return N !== void 0 && z !== void 0 && N !== z;
  };
  let c = /* @__PURE__ */ te(Ot(ni)), u = /* @__PURE__ */ te("");
  const d = (T) => a()[T] ?? [], v = /* @__PURE__ */ I(() => r().find((T) => T.name === n(c)) ?? r().find((T) => d(T.name).length > 0) ?? r().find(({ one: T, options: N }) => !T && N.length > 3) ?? // a list worth a look
  r()[0]), f = /* @__PURE__ */ I(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ I(() => (n(v)?.options ?? []).filter((T) => n(f).every((N) => T.label.toLowerCase().includes(N))));
  function w(T) {
    y(c, ni = T, !0), y(u, "");
  }
  function _(T) {
    T.key !== "Escape" || !n(u) || (T.preventDefault(), T.stopPropagation(), y(u, ""));
  }
  var p = zv(), x = h(p);
  mt(x, 23, r, (T) => T.name, (T, N, z, Y) => {
    const j = /* @__PURE__ */ I(() => d(n(N).name).length);
    var D = Sv();
    let C;
    var G = h(D), L = h(G), $ = m(G, 2);
    {
      var ee = (xe) => {
        var he = kv(), ae = h(he);
        q(() => B(ae, n(j))), k(xe, he);
      };
      Q($, (xe) => {
        n(j) && xe(ee);
      });
    }
    q(
      (xe) => {
        C = je(D, 1, "item kind svelte-19tg5h7", null, C, xe), oe(D, "aria-selected", n(N) === n(v)), oe(D, "data-current", n(N) === n(v)), B(L, n(N).title);
      },
      [
        () => ({
          here: n(N) === n(v),
          starts: i(n(z))
        })
      ]
    ), V("click", D, () => w(n(N).name)), k(T, D);
  });
  var S = m(x, 2);
  {
    var R = (T) => {
      var N = Pv(), z = h(N), Y = h(z), j = h(Y), D = m(Y, 2);
      {
        var C = (xe) => {
          var he = Mv();
          V("click", he, () => s()(n(v).name, [])), k(xe, he);
        }, G = /* @__PURE__ */ I(() => d(n(v).name).length);
        Q(D, (xe) => {
          n(G) && xe(C);
        });
      }
      var L = m(z, 2);
      {
        var $ = (xe) => {
          var he = Ev();
          q(() => oe(he, "aria-label", `Search ${n(v).title ?? ""}`)), V("keydown", he, _), zc(he, () => n(u), (ae) => y(u, ae)), k(xe, he);
        };
        Q(L, (xe) => {
          n(v).options.length > o && xe($);
        });
      }
      var ee = m(L, 2);
      mt(
        ee,
        21,
        () => n(g),
        (xe) => xe.value,
        (xe, he) => {
          const ae = /* @__PURE__ */ I(() => yv(n(v), a(), n(he).value));
          var le = Av();
          let pe;
          var ke = h(le), ne = m(ke, 2), me = h(ne), se = m(ne, 2);
          {
            var Se = (Ae) => {
              var Me = Tv(), ye = h(Me);
              q((De) => B(ye, De), [() => wt(n(he).count)]), k(Ae, Me);
            };
            Q(se, (Ae) => {
              n(he).count !== null && Ae(Se);
            });
          }
          q(() => {
            pe = je(le, 1, "item", null, pe, { on: n(ae) }), oe(le, "role", n(v).one ? "radio" : "checkbox"), oe(le, "aria-checked", n(ae)), oe(le, "title", n(he).label), je(ke, 1, co(n(v).one ? "tickmark" : "box")), B(me, n(he).label);
          }), V("click", le, () => s()(n(v).name, xv(n(v), a(), n(he).value))), k(xe, le);
        },
        (xe) => {
          var he = Rv(), ae = h(he);
          q((le) => B(ae, le), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), k(xe, he);
        }
      ), q(() => {
        oe(N, "aria-label", n(v).title), B(j, n(v).title), oe(ee, "role", n(v).one ? "radiogroup" : null), oe(ee, "aria-label", n(v).one ? n(v).title : null);
      }), k(T, N);
    };
    Q(S, (T) => {
      n(v) && T(R);
    });
  }
  k(e, p), At();
}
Nt(["click", "keydown"]);
const Jc = "photolib.mix";
function Cv(e, t) {
  return e[t.name] ?? t.start;
}
function Ov(e, t, r) {
  const { [t.name]: a, ...s } = e;
  return r === t.start ? s : { ...s, [t.name]: r };
}
function Qc(e) {
  return Object.keys(e).length > 0;
}
function Lv(e, t) {
  const r = new Set(t.flatMap((a) => a.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(e).filter(([a]) => r.has(a)));
}
function Nv(e) {
  const t = Object.keys(e).sort().map((r) => `${r}:${e[r]}`);
  return t.length ? t.join(",") : void 0;
}
function Iv(e, t = Math.random) {
  const r = e.filter((s) => s.style), a = {};
  for (const s of e)
    s.name === "insta" && (a.insta = 0), s.name === "quality" && (a.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && r.length; s--) {
    const [o] = r.splice(Math.floor(t() * r.length), 1);
    a[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return a;
}
function Dv() {
  try {
    const e = JSON.parse(localStorage.getItem(Jc) ?? "{}"), t = Object.entries(e ?? {}).filter(([, r]) => Number.isInteger(r));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function Fv(e) {
  try {
    localStorage.setItem(Jc, JSON.stringify(e));
  } catch {
  }
  return e;
}
var jv = /* @__PURE__ */ A('<button class="link">Reset</button>'), Bv = /* @__PURE__ */ A('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), qv = /* @__PURE__ */ A('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), Hv = /* @__PURE__ */ A('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function $c(e, t) {
  Tt(t, !0);
  let r = J(t, "groups", 19, () => []), a = J(t, "mix", 19, () => ({})), s = J(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ te(Ot({ ...a() }));
  const l = Oc((x) => s()(x), 220);
  lf(() => l.now(zl(n(o))));
  const i = /* @__PURE__ */ I(() => r().flatMap((x) => x.sliders));
  function c(x, S) {
    y(o, Ov(n(o), x, S), !0), l(zl(n(o)));
  }
  function u(x) {
    y(o, x, !0), l.now(x);
  }
  var d = Hv(), v = h(d), f = m(h(v), 2), g = m(f, 2);
  {
    var w = (x) => {
      var S = jv();
      V("click", S, () => u({})), k(x, S);
    }, _ = /* @__PURE__ */ I(() => Qc(n(o)));
    Q(g, (x) => {
      n(_) && x(w);
    });
  }
  var p = m(v, 2);
  mt(p, 21, r, (x) => x.title, (x, S) => {
    var R = qv(), T = h(R), N = h(T), z = m(T, 2);
    mt(z, 17, () => n(S).sliders, (Y) => Y.name, (Y, j) => {
      const D = /* @__PURE__ */ I(() => Cv(n(o), n(j)));
      var C = Bv();
      let G;
      var L = h(C), $ = h(L), ee = m(L, 2);
      let xe;
      var he = h(ee);
      q(
        (ae) => {
          oe(C, "title", n(j).about), G = je(C, 1, "svelte-1t49skv", null, G, { moved: n(j).name in n(o) }), B($, n(j).label), xe = It(ee, "", xe, { "--at": (n(D) + 100) / 200 }), zr(he, n(D)), oe(he, "aria-label", n(j).label), oe(he, "aria-valuetext", ae);
        },
        [
          () => n(D) === 0 ? "Not counted" : `${Math.abs(n(D))}% ${n(D) < 0 ? "less" : "more"}`
        ]
      ), V("input", he, (ae) => c(n(j), ae.currentTarget.valueAsNumber)), V("dblclick", he, () => c(n(j), n(j).start)), k(Y, C);
    }), q(() => B(N, n(S).title)), k(x, R);
  }), V("click", f, () => u(Iv(n(i)))), k(e, d), At();
}
Nt(["click", "input", "dblclick"]);
var Yv = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ns(e, t) {
  Tt(t, !0);
  let r = J(t, "left", 3, 0), a = /* @__PURE__ */ te(null);
  wn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Yv();
  let o;
  var l = h(s);
  ys(l, () => t.children), Sn(s, (i) => y(a, i), () => n(a)), rn(s, (i) => an?.(i)), q(() => {
    oe(s, "aria-label", t.label), o = It(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), V("keydown", s, function(...i) {
    xl?.apply(this, i);
  }), ur(1, s, () => Zs, () => ({ duration: 180 })), ur(2, s, () => Zs, () => ({ duration: 110 })), k(e, s), At();
}
Nt(["keydown"]);
var Uv = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Kv = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), Wv = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Gv = /* @__PURE__ */ A("<!> <!>", 1), Xv = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Vv = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function eu(e, t) {
  Tt(t, !0);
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
  var v = Vv(), f = h(v), g = m(h(f), 2);
  let w;
  var _ = m(f, 2);
  {
    var p = (R) => {
      var T = Gv(), N = Ze(T);
      {
        var z = (D) => {
          var C = Kv(), G = m(h(C), 2);
          mt(G, 21, () => n(l), (ee) => ee.value, (ee, xe) => {
            var he = Uv();
            let ae;
            var le = h(he);
            q(() => {
              ae = je(he, 1, "segment", null, ae, { on: n(xe).value === n(i) }), oe(he, "aria-checked", n(xe).value === n(i)), B(le, n(xe).label);
            }), V("click", he, () => d(n(xe).value)), k(ee, he);
          });
          var L = m(G, 2), $ = h(L);
          q((ee) => B($, ee), [
            () => n(l).find((ee) => ee.value === n(i))?.hint ?? ""
          ]), k(D, C);
        };
        Q(N, (D) => {
          n(l).length && D(z);
        });
      }
      var Y = m(N, 2);
      {
        var j = (D) => {
          var C = Wv();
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
      var T = Xv(), N = h(T), z = h(N), Y = m(N, 2), j = h(Y), D = m(j, 2);
      q(
        (C) => B(z, `This clears your selection of ${C ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => wt(a().photos)]
      ), V("click", j, () => y(c, null)), V("click", D, () => {
        const C = n(c);
        y(c, null), o()(C);
      }), k(R, T);
    };
    Q(x, (R) => {
      n(c) && R(S);
    });
  }
  q(() => {
    oe(f, "aria-checked", t.stacking.on), w = je(g, 1, "switch", null, w, { on: t.stacking.on });
  }), V("click", f, () => u({ on: !t.stacking.on })), k(e, v), At();
}
Nt(["click"]);
const nn = 4, ja = 220, tu = 380, $s = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, ri = 384, Zv = 0.9;
function Jv(e, t, r, a) {
  return e.w && e.h && Math.max(e.w, e.h) <= ri ? !1 : Math.max(t, r) * a >= ri * Zv;
}
const Qv = 3;
function nu(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return ($s[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function ho(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
const El = 28, nl = 34, $v = 24, eo = 28, ru = 14, ai = 6, eg = 2, tg = 0.375, ng = 0.95, rg = 2e-3, ag = 0.01, sg = 0.12, og = 960, lg = 0.02, ig = 800, cg = 640, ug = 1.5, dg = 3, Tl = 8;
function Or(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + Tl && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const si = 2 ** 20;
function fg(e, t, r, a, s, o) {
  const l = new Float64Array(e.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && t > 0 ? Or(e, t - 1, s) : void 0;
  for (let v = t; v < e.length; v++) {
    const f = Math.round(ho(e[v]) * si) / si, g = s ? Or(e, v, s) : u;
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
      const g = d(v + 1, f), w = o ? (eo + nn) * d(v, f) + ru * g : (El - nn) * g;
      return (r - nn * (f - v - 1) - w + i[f - t] - i[v - t]) / (l[f - t] - l[v - t]);
    }
  };
}
function hg(e, t, r, a, s, { fill: o, starts: l, started: i }) {
  const c = t - e, u = new Uint8Array(c);
  for (let _ = e, p; _ < t; _ = p) {
    for (p = _ + 1; p < t && !l(p); ) p++;
    (s || !l(_) || o(_, p) < r * ng) && u.fill(1, _ - e, p - e);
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
        const Y = rg + (p ? ag : sg) * (1 - r / R);
        _ === t && !a ? T = 0 : !s && Y < T && ([T, N] = [Y, 1]);
      }
      s && !l(S) && i(S + 1, _) && (T += lg);
      const z = v[S - e] + T;
      z < v[_ - e] && (v[_ - e] = z, f[_ - e] = S, g[_ - e] = N);
    }
  }
  const w = [];
  for (let _ = t; _ > e; _ = w[0].from) {
    const p = f[_ - e];
    w.unshift({ from: p, to: _, height: o(p, _), short: g[_ - e] === 1 });
  }
  return w;
}
function vg(e, t, r, a, s, o, l, i, c) {
  const u = a || !l ? e.length : e.length - Tl, d = fg(e, t, r, o, l, i), v = r <= cg && c >= tu, f = v ? r * ug : c / (1 + tg * c / r), g = v ? r * dg : ig, w = r <= og;
  let _ = t, p = t;
  for (; _ < u; ) {
    for (; p < u && d.wide(_, p) * f < r * ai; ) p++;
    const x = d.wide(_, p) * f < r * ai;
    if (x && !a) break;
    const S = hg(_, p, f, x, w, d);
    x || (S.length = Math.max(1, S.length - eg));
    for (const R of S) {
      const T = R.short || R.height > g;
      s(R.from, R.to, Math.round(T ? f : R.height), T), _ = R.to;
    }
  }
  return _;
}
function rl(e, t, r, a, s, o, l = null, i = !1, c = ja) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + nn : 0;
  return vg(t, r, a, s, (f, g, w, _ = !1) => {
    const p = [];
    for (let S = f; l && S < g; S++) {
      const R = Or(t, S, l), T = S > 0 ? Or(t, S - 1, l) : void 0;
      R !== T && p.push({ at: S, day: R, month: T === void 0 || R?.slice(0, 7) !== T?.slice(0, 7) });
    }
    const x = p.length && !i ? nl + (f > 0 ? $v : 0) : 0;
    e.push({ top: d + x, height: w, from: f, to: g, lead: x, loose: _, days: p, beside: i }), d += x + w + nn;
  }, o, l, i, c);
}
function Ir(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += eo + nn + (l > e.from ? ru : 0) : l > e.from && (o += El - nn));
    const i = nu(a, t[l]), c = Math.round(ho(t[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + nn;
  }
  return s;
}
function To(e, t, r, a) {
  if (!e.days.length) return [];
  const s = Ir(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const i = s[o.at - e.from].x - nn - eo;
    return { ...o, beside: !0, leads: l === 0, x: i, w: eo, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const i = s[o.at - e.from], c = e.days[l + 1], u = c ? s[c.at - e.from].x - El / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: e.top - nl, height: nl };
  });
}
function gg(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function al(e, t) {
  return $s[e] ? gg(t, $s[e].steps.length) : [];
}
function au(e, t, r, a) {
  const { steps: s, lean: o } = $s[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, v = (f) => ({ y: -f - a * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + Qv * (u + 1) / t) };
  });
}
function Ao(e, t, r, a, s) {
  const o = kn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of Ir(c, t, r, s))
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
const Na = [95, 125, 165, ja, 290, tu], Al = Na.flatMap((e, t) => t ? [Math.round(Math.sqrt(Na[t - 1] * e)), e] : [e]);
function Aa(e) {
  const t = (r) => Math.abs(Math.log(r / e));
  return Al.reduce((r, a) => t(a) < t(r) ? a : r);
}
const vs = Na[0], Rl = Na[Na.length - 1], su = "photos.zoom";
function ds(e, t, r = Na) {
  const a = Aa(e);
  return (t > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function ou(e) {
  return 100 * Math.log(e / vs) / Math.log(Rl / vs);
}
function lu(e) {
  return Math.round(vs * (Rl / vs) ** (e / 100));
}
function pg() {
  const e = Number(localStorage.getItem(su));
  return e >= vs && e <= Rl ? e : ja;
}
function mg(e) {
  return localStorage.setItem(su, String(e)), e;
}
var _g = /* @__PURE__ */ A('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), bg = /* @__PURE__ */ A('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function oi(e, t) {
  Tt(t, !0);
  const r = (v, f = Et, g = Et, w = Et, _ = Et, p = Et, x = Et, S = Et, R = Et) => {
    const T = /* @__PURE__ */ I(() => ds(t.size, f()));
    var N = _g(), z = h(N), Y = h(z);
    q(() => {
      oe(N, "title", w()), oe(N, "aria-label", g()), oe(N, "aria-disabled", n(T) === null), oe(Y, "x", _()), oe(Y, "y", p()), oe(Y, "width", x()), oe(Y, "height", S()), oe(Y, "rx", R());
    }), V("click", N, () => n(T) !== null && t.onzoom(n(T))), k(v, N);
  }, a = /* @__PURE__ */ I(() => ou(t.size));
  function s(v) {
    const f = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key];
    if (!f) return;
    v.preventDefault();
    const g = ds(t.size, f, Al);
    g !== null && t.onzoom(g);
  }
  var o = bg(), l = h(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = m(l, 2);
  let c;
  var u = m(h(i), 6), d = m(i, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), q(
    (v) => {
      c = It(i, "", c, { "--at": n(a) / 100 }), oe(u, "aria-valuetext", `${v ?? ""} pixels tall`), zr(u, n(a));
    },
    [() => Aa(t.size)]
  ), V("keydown", u, s), V("input", u, (v) => t.onzoom(lu(v.currentTarget.valueAsNumber))), k(e, o), At();
}
Nt(["click", "keydown", "input"]);
var wg = /* @__PURE__ */ A('<span class="badge"> </span>'), yg = /* @__PURE__ */ A("Filters<!>", 1), xg = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), kg = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Sg = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Mg = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Eg = /* @__PURE__ */ A('<button class="link svelte-zne36e">Clear all</button>'), Tg = /* @__PURE__ */ A("<div><!> <!></div>"), Ag = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Rg = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Pg = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), zg = /* @__PURE__ */ A('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Cg = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Og = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Lg = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), Ng = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Ig = /* @__PURE__ */ A('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Dg = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), Fg = /* @__PURE__ */ A('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), jg = /* @__PURE__ */ A('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Bg = /* @__PURE__ */ A('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), qg = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Hg(e, t) {
  Tt(t, !0);
  const r = (H, ie = Et, Be) => {
    let Ke = /* @__PURE__ */ ms(() => il(Be?.(), !1));
    var Ge = xg();
    let Le;
    var Oe = h(Ge);
    {
      var qe = (it) => {
        var gt = dn();
        q(() => B(gt, n(Ae))), k(it, gt);
      }, He = (it) => {
        var gt = dn("Style");
        k(it, gt);
      }, lt = (it) => {
        var gt = yg(), jt = m(Ze(gt));
        {
          var Jt = (Bt) => {
            var Gt = wg(), ce = h(Gt);
            q(() => B(ce, n(Me))), k(Bt, Gt);
          };
          Q(jt, (Bt) => {
            n(Me) && Bt(Jt);
          });
        }
        k(it, gt);
      }, vt = (it) => {
        var gt = dn();
        q(() => B(gt, i().on ? "Stacks" : "Stacks off")), k(it, gt);
      };
      Q(Oe, (it) => {
        ie() === "sort" ? it(qe) : ie() === "mix" ? it(He, 1) : ie() === "filters" ? it(lt, 2) : it(vt, -1);
      });
    }
    q(() => {
      Le = je(Ge, 1, "menu svelte-zne36e", null, Le, { open: n(ae) === ie(), on: n(Ke) }), oe(Ge, "aria-expanded", n(ae) === ie());
    }), V("click", Ge, (it) => Je(ie(), it)), k(H, Ge);
  };
  let a = J(t, "facets", 3, null), s = J(t, "filters", 19, () => ({})), o = J(t, "sort", 3, "newest"), l = J(t, "dates", 3, null), i = J(t, "stacking", 19, () => ({ on: !1, level: null })), c = J(t, "total", 3, null), u = J(t, "tiles", 3, null), d = J(t, "stacked", 3, null), v = J(t, "loading", 3, !1), f = J(t, "day", 3, null), g = J(t, "selecting", 3, !1), w = J(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = J(t, "onfilter", 3, () => {
  }), p = J(t, "onsort", 3, () => {
  }), x = J(t, "mixes", 3, null), S = J(t, "mix", 19, () => ({})), R = J(t, "onmix", 3, () => {
  }), T = J(t, "ondates", 3, () => {
  }), N = J(t, "onstack", 3, () => {
  }), z = J(t, "onzoom", 3, () => {
  }), Y = J(t, "onclear", 3, () => {
  }), j = J(t, "onday", 3, () => {
  }), D = J(t, "onleaveday", 3, () => {
  }), C = J(t, "onselecting", 3, () => {
  }), G = J(t, "oncopy", 3, () => {
  }), L = J(t, "ondeselect", 3, () => {
  }), $ = J(t, "onstackthese", 3, null), ee = J(t, "fixing", 3, !1), xe = J(t, "ontriage", 3, () => {
  }), he = J(t, "onsignout", 3, null), ae = /* @__PURE__ */ te(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), le = /* @__PURE__ */ te(null), pe = /* @__PURE__ */ te(0), ke = /* @__PURE__ */ te(null);
  const ne = /* @__PURE__ */ I(() => u() ?? c()), me = /* @__PURE__ */ I(() => i().on ? d() ?? 0 : 0), se = /* @__PURE__ */ I(() => Xc(a(), s())), Se = /* @__PURE__ */ I(() => a()?.sorts ?? []), Ae = /* @__PURE__ */ I(() => n(Se).find((H) => H.value === o())?.label ?? o()), Me = /* @__PURE__ */ I(() => Object.values(s()).reduce((H, ie) => H + ie.length, 0)), ye = /* @__PURE__ */ I(() => Vc(n(se), s()));
  function De(H) {
    _()(H.dimension, s()[H.dimension].filter((ie) => ie !== H.value));
  }
  let Ne = /* @__PURE__ */ te(!1);
  const we = /* @__PURE__ */ I(() => n(ae) === "filters" ? n(Ne) : n(ye).length > 0), ze = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, K = /* @__PURE__ */ I(() => Math.min(ze[n(ae)] ?? 0, n(pe))), Ce = /* @__PURE__ */ I(() => Math.max(0, Math.min((n(ke)?.offsetLeft ?? 0) - 13, n(pe) - n(K))));
  function Je(H, ie) {
    y(ke, ie.currentTarget, !0), y(Ne, n(ye).length > 0), y(ae, n(ae) === H ? "" : H, !0);
  }
  function ct() {
    y(ae, ""), n(ke)?.focus({ preventScroll: !0 });
  }
  function et(H) {
    H.key === "Escape" && n(ae) && ct();
  }
  function Fe(H) {
    n(ae) && !H.target.closest(".popover, [aria-haspopup]") && y(ae, "");
  }
  function tt(H) {
    n(ae) && !H.target.closest(".popover, [aria-haspopup]") && y(ae, "");
  }
  Lt(() => {
    f()?.day, y(ae, "");
  }), wn(() => {
    const H = new ResizeObserver(([ie]) => {
      const Be = Math.round(ie.borderBoxSize?.[0]?.blockSize ?? ie.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Be + "px");
    });
    return H.observe(n(le)), () => {
      H.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ot = qg();
  Ft("keydown", un, et), Ft("pointerdown", un, Fe), Ft("focusin", un, tt);
  var ut = Ze(ot), st = h(ut), St = h(st);
  let Re;
  var Qe = h(St), Ye = h(Qe), ft = h(Ye), $e = m(Ye, 2), We = h($e), _t = m($e, 2);
  {
    var zt = (H) => {
      var ie = kg(), Be = m(Ze(ie), 2), Ke = h(Be), Ge = m(Be, 2), Le = h(Ge);
      q(
        (Oe) => {
          B(Ke, Oe), B(Le, n(me) === 1 ? "stack" : "stacks");
        },
        [() => wt(n(me))]
      ), k(H, ie);
    };
    Q(_t, (H) => {
      n(me) && H(zt);
    });
  }
  rn(St, (H) => an?.(H));
  var Ct = m(st, 2), U = h(Ct);
  let X;
  var ge = h(U);
  {
    var Ie = (H) => {
      var ie = Sg(), Be = Ze(ie), Ke = h(Be), Ge = m(Be, 2), Le = h(Ge), Oe = m(Le, 2), qe = h(Oe), He = m(Oe, 2), lt = m(Ge, 2), vt = h(lt);
      r(vt, () => "stacks", () => !i().on);
      var it = m(vt, 2);
      oi(it, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return z();
        }
      });
      var gt = m(it, 2);
      tl(gt, {}), q(
        (jt, Jt, Bt) => {
          oe(Le, "title", jt), Le.disabled = !f().previous, B(qe, Jt), oe(He, "title", Bt), He.disabled = !f().next;
        },
        [
          () => f().previous ? Nr(f().previous) : "No earlier photos",
          () => Nr(f().day),
          () => f().next ? Nr(f().next) : "No later photos"
        ]
      ), V("click", Ke, () => D()()), V("click", Le, () => j()(f().previous)), V("click", He, () => j()(f().next)), k(H, ie);
    }, rt = (H) => {
      var ie = Ag(), Be = Ze(ie), Ke = h(Be);
      r(Ke, () => "sort");
      var Ge = m(Ke, 2);
      {
        var Le = (ce) => {
          {
            let Te = /* @__PURE__ */ I(() => Qc(S()));
            r(ce, () => "mix", () => n(Te));
          }
        };
        Q(Ge, (ce) => {
          x() && ce(Le);
        });
      }
      var Oe = m(Ge, 2);
      r(Oe, () => "filters", () => n(Me) > 0);
      var qe = m(Oe, 2);
      r(qe, () => "stacks", () => !i().on);
      var He = m(qe, 2);
      let lt;
      var vt = m(He, 2);
      {
        var it = (ce) => {
          var Te = Tg();
          let Ue;
          var bt = h(Te);
          mt(bt, 17, () => n(ye), (qt) => qt.dimension + " " + qt.value, (qt, Vt) => {
            var Pn = Mg(), Hn = h(Pn), tr = h(Hn);
            q(() => {
              oe(Pn, "title", `${n(Vt).title ?? ""}: ${n(Vt).label ?? ""}`), oe(Pn, "aria-label", `Remove ${n(Vt).title ?? ""}: ${n(Vt).label ?? ""}`), B(tr, n(Vt).label);
            }), V("click", Pn, () => De(n(Vt))), k(qt, Pn);
          });
          var Ut = m(bt, 2);
          {
            var be = (qt) => {
              var Vt = Eg();
              V("click", Vt, () => Y()()), k(qt, Vt);
            };
            Q(Ut, (qt) => {
              n(ye).length > 1 && qt(be);
            });
          }
          q(() => Ue = je(Te, 1, "chips svelte-zne36e", null, Ue, { waiting: !n(we) })), k(ce, Te);
        };
        Q(vt, (ce) => {
          (n(ye).length || n(we)) && ce(it);
        });
      }
      var gt = m(Be, 2), jt = h(gt);
      oi(jt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return z();
        }
      });
      var Jt = m(jt, 2);
      tl(Jt, {});
      var Bt = m(Jt, 2);
      let Gt;
      q(() => {
        lt = je(He, 1, "menu svelte-zne36e", null, lt, { on: g() }), oe(He, "aria-checked", g()), Gt = je(Bt, 1, "menu round svelte-zne36e", null, Gt, { open: n(ae) === "more" }), oe(Bt, "aria-expanded", n(ae) === "more");
      }), V("click", He, () => C()(!g())), V("click", Bt, (ce) => Je("more", ce)), k(H, ie);
    };
    Q(ge, (H) => {
      f() ? H(Ie) : H(rt, -1);
    });
  }
  rn(U, (H) => an?.(H));
  var at = m(U, 2);
  {
    var Ve = (H) => {
      ns(H, {
        label: "Sort",
        get left() {
          return n(Ce);
        },
        get width() {
          return n(K);
        },
        children: (ie, Be) => {
          var Ke = Cg(), Ge = Ze(Ke);
          mt(Ge, 23, () => n(Se), (qe) => qe.value, (qe, He, lt) => {
            var vt = Rg();
            let it;
            var gt = h(vt), jt = h(gt);
            q(() => {
              it = je(vt, 1, "item svelte-zne36e", null, it, {
                pair: n(lt) > 0 && n(lt) % 2 === 0,
                on: n(He).value === o()
              }), oe(vt, "aria-checked", n(He).value === o()), oe(vt, "data-current", n(He).value === o()), B(jt, n(He).label);
            }), V("click", vt, () => {
              p()(n(He).value), ct();
            }), k(qe, vt);
          });
          var Le = m(Ge, 2);
          {
            var Oe = (qe) => {
              var He = zg(), lt = m(h(He), 2);
              mt(lt, 21, () => bl, (vt) => vt.value, (vt, it) => {
                var gt = Pg();
                let jt;
                var Jt = h(gt);
                q(() => {
                  jt = je(gt, 1, "segment", null, jt, { on: n(it).value === l() }), oe(gt, "aria-checked", n(it).value === l()), B(Jt, n(it).label);
                }), V("click", gt, () => T()(n(it).value)), k(vt, gt);
              }), k(qe, He);
            };
            Q(Le, (qe) => {
              l() !== null && qe(Oe);
            });
          }
          k(ie, Ke);
        },
        $$slots: { default: !0 }
      });
    }, O = (H) => {
      ns(H, {
        label: "Style",
        get left() {
          return n(Ce);
        },
        get width() {
          return n(K);
        },
        children: (ie, Be) => {
          $c(ie, {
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
    }, ve = (H) => {
      ns(H, {
        label: "Filters",
        get left() {
          return n(Ce);
        },
        get width() {
          return n(K);
        },
        children: (ie, Be) => {
          Zc(ie, {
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
    }, Ee = (H) => {
      ns(H, {
        label: "Stacks",
        get left() {
          return n(Ce);
        },
        get width() {
          return n(K);
        },
        children: (ie, Be) => {
          {
            let Ke = /* @__PURE__ */ I(() => a()?.stacking), Ge = /* @__PURE__ */ I(() => !v() && c() !== null && c() === u());
            eu(ie, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(Ke);
              },
              get selected() {
                return w();
              },
              get none() {
                return n(Ge);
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
      ns(H, {
        label: "More",
        get left() {
          return n(Ce);
        },
        get width() {
          return n(K);
        },
        children: (ie, Be) => {
          var Ke = Ng(), Ge = h(Ke);
          {
            var Le = (qe) => {
              var He = Og();
              V("click", He, () => he()()), k(qe, He);
            }, Oe = (qe) => {
              var He = Lg(), lt = Ze(He), vt = m(lt, 2);
              V("click", lt, () => location.assign("/add")), V("click", vt, () => xe()()), k(qe, He);
            };
            Q(Ge, (qe) => {
              he() ? qe(Le) : qe(Oe, -1);
            });
          }
          k(ie, Ke);
        },
        $$slots: { default: !0 }
      });
    };
    Q(at, (H) => {
      n(ae) === "sort" ? H(Ve) : n(ae) === "mix" && x() ? H(O, 1) : n(ae) === "filters" ? H(ve, 2) : n(ae) === "stacks" ? H(Ee, 3) : n(ae) === "more" && H(Z, 4);
    });
  }
  Sn(ut, (H) => y(le, H), () => n(le));
  var de = m(ut, 2);
  {
    var fe = (H) => {
      var ie = Bg(), Be = h(ie);
      {
        var Ke = (Le) => {
          var Oe = Fg(), qe = Ze(Oe), He = h(qe), lt = h(He), vt = m(He, 2), it = h(vt), gt = m(vt, 2);
          {
            var jt = (Te) => {
              var Ue = Ig(), bt = m(Ze(Ue), 2), Ut = h(bt), be = m(bt, 2), qt = h(be);
              q(
                (Vt) => {
                  B(Ut, Vt), B(qt, w().stacks === 1 ? "stack" : "stacks");
                },
                [() => wt(w().stacks)]
              ), k(Te, Ue);
            };
            Q(gt, (Te) => {
              w().stacks && Te(jt);
            });
          }
          var Jt = m(qe, 2);
          {
            var Bt = (Te) => {
              var Ue = Dg();
              q(() => Ue.disabled = ee()), V("click", Ue, () => $()()), k(Te, Ue);
            };
            Q(Jt, (Te) => {
              $() && Te(Bt);
            });
          }
          var Gt = m(Jt, 2), ce = m(Gt, 2);
          q(
            (Te) => {
              B(lt, Te), B(it, w().photos === 1 ? "photo" : "photos");
            },
            [() => wt(w().photos)]
          ), V("click", Gt, () => G()()), V("click", ce, () => L()()), k(Le, Oe);
        }, Ge = (Le) => {
          var Oe = jg(), qe = m(Ze(Oe), 2);
          V("click", qe, () => C()(!1)), k(Le, Oe);
        };
        Q(Be, (Le) => {
          w().photos ? Le(Ke) : Le(Ge, -1);
        });
      }
      rn(ie, (Le) => an?.(Le)), ur(1, ie, () => Js, () => ({ duration: 180 })), ur(2, ie, () => Js, () => ({ duration: 120 })), k(H, ie);
    };
    Q(de, (H) => {
      g() && !f() && H(fe);
    });
  }
  q(
    (H) => {
      Re = je(St, 1, "glass lifts tally svelte-zne36e", null, Re, { paired: i().on, loading: v() }), oe(St, "aria-busy", v()), B(ft, H), B(We, n(ne) === 1 ? "photo" : "photos"), X = je(U, 1, "glass lifts bar svelte-zne36e", null, X, { chipped: n(we) });
    },
    [() => n(ne) === null ? "…" : wt(n(ne))]
  ), Vr(Ct, "clientWidth", (H) => y(pe, H)), k(e, ot), At();
}
Nt(["click"]);
function Yg(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Ug(e, { delay: t = 0, duration: r = 400, easing: a = Yg, axis: s = "y" } = {}) {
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
var Kg = /* @__PURE__ */ Dn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function gs(e, t) {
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
  var a = Kg(), s = h(a);
  q(() => oe(s, "d", r[t.name])), k(e, a);
}
var Wg = /* @__PURE__ */ A('<div role="dialog" tabindex="-1"><!></div>');
function rs(e, t) {
  Tt(t, !0);
  let r = J(t, "slim", 3, !1), a = /* @__PURE__ */ te(null);
  wn(() => n(a).focus({ preventScroll: !0 }));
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
  var o = Wg();
  let l;
  var i = h(o);
  ys(i, () => t.children), Sn(o, (c) => y(a, c), () => n(a)), rn(o, (c) => an?.(c)), q(() => {
    l = je(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), oe(o, "aria-label", t.label);
  }), V("keydown", o, function(...c) {
    xl?.apply(this, c);
  }), ur(1, o, () => s, () => ({ duration: 240 })), ur(2, o, () => s, () => ({ duration: 120 })), k(e, o), At();
}
Nt(["keydown"]);
var Gg = /* @__PURE__ */ A('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function Xg(e, t) {
  Tt(t, !0);
  let r = /* @__PURE__ */ te(!1);
  const a = /* @__PURE__ */ I(() => ou(t.size) / 100);
  function s(_) {
    const p = ds(t.size, _);
    p !== null && t.onzoom(p);
  }
  function o(_) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[_.key];
    p && (_.preventDefault(), _.stopPropagation(), s(p));
  }
  var l = Gg();
  let i, c;
  var u = h(l), d = h(u);
  gs(d, { name: "smaller" });
  var v = m(u, 2), f = m(h(v), 4), g = m(v, 2), w = h(g);
  gs(w, { name: "larger" }), q(
    (_, p) => {
      i = je(l, 1, "zoom svelte-ta6yz", null, i, { held: n(r) }), c = It(l, "", c, { "--at": n(a) }), u.disabled = _, oe(f, "aria-valuetext", `${t.size ?? ""} pixels tall`), zr(f, n(a) * 100), g.disabled = p;
    },
    [
      () => ds(t.size, -1) === null,
      () => ds(t.size, 1) === null
    ]
  ), V("click", u, () => s(-1)), V("input", f, (_) => t.onzoom(lu(_.currentTarget.valueAsNumber))), V("keydown", f, o), V("pointerdown", f, () => y(r, !0)), V("pointerup", f, () => y(r, !1)), Ft("pointercancel", f, () => y(r, !1)), V("change", f, () => y(r, !1)), V("click", g, () => s(1)), k(e, l), At();
}
Nt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const wa = (e, t = Et, r = Et, a = Et, s) => {
  let o = /* @__PURE__ */ ms(() => il(s?.(), !1));
  var l = Jg(), i = h(l);
  gs(i, {
    get name() {
      return t();
    }
  }), q(() => {
    oe(l, "aria-label", r()), l.disabled = n(o);
  }), V("click", l, function(...c) {
    a()?.apply(this, c);
  }), k(e, l);
}, li = (e, t = Et, r = Et, a = Et, s = Et) => {
  var o = ep();
  mt(o, 21, r, (l) => l.value, (l, i) => {
    var c = $g();
    let u;
    var d = h(c);
    q(() => {
      u = je(c, 1, "segment svelte-cmxzsd", null, u, { on: n(i).value === a() }), oe(c, "aria-checked", n(i).value === a()), B(d, n(i).label);
    }), V("click", c, () => s()(n(i).value)), k(l, c);
  }), q(() => oe(o, "aria-label", t())), k(e, o);
};
var Vg = /* @__PURE__ */ A('<span class="badge svelte-cmxzsd"> </span>'), Zg = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <!></button>'), Jg = /* @__PURE__ */ A('<button class="tool svelte-cmxzsd"><!></button>'), Qg = /* @__PURE__ */ A("<!> <!> <!>", 1), $g = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), ep = /* @__PURE__ */ A('<div class="segments" role="radiogroup" data-row=""></div>'), tp = /* @__PURE__ */ A('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), np = /* @__PURE__ */ A('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), rp = /* @__PURE__ */ A('<div class="chips svelte-cmxzsd"></div>'), ap = /* @__PURE__ */ A('<small class="svelte-cmxzsd"> </small>'), sp = /* @__PURE__ */ A('<strong class="svelte-cmxzsd"> </strong> <!>', 1), op = /* @__PURE__ */ A('<strong class="svelte-cmxzsd">Tap photos</strong>'), lp = /* @__PURE__ */ A('<button class="word go svelte-cmxzsd">Stack</button>'), ip = /* @__PURE__ */ A('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), cp = /* @__PURE__ */ A('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), up = /* @__PURE__ */ A("<!> <!> <!> <!>", 1), dp = /* @__PURE__ */ A("<!> <!> <!> <!> <!>", 1), fp = /* @__PURE__ */ A('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), hp = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), vp = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), gp = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><!></section>'), pp = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), mp = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), _p = /* @__PURE__ */ A('<div class="styles svelte-cmxzsd"><!></div>'), bp = /* @__PURE__ */ A('<div class="stacks svelte-cmxzsd"><!></div>'), wp = /* @__PURE__ */ A('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function yp(e, t) {
  Tt(t, !0);
  const r = (Z, de = Et, fe = Et, H = Et, ie) => {
    let Be = /* @__PURE__ */ ms(() => il(ie?.(), 0));
    var Ke = Zg();
    let Ge;
    var Le = h(Ke);
    gs(Le, {
      get name() {
        return fe();
      }
    });
    var Oe = m(Le, 2);
    {
      var qe = (He) => {
        var lt = Vg(), vt = h(lt);
        q(() => B(vt, n(Be))), k(He, lt);
      };
      Q(Oe, (He) => {
        n(Be) && He(qe);
      });
    }
    q(() => {
      Ge = je(Ke, 1, "tool svelte-cmxzsd", null, Ge, { on: n(he) === de() }), oe(Ke, "aria-label", H()), oe(Ke, "aria-expanded", n(he) === de());
    }), V("click", Ke, (He) => Je(de(), He)), k(Z, Ke);
  }, a = (Z) => {
    var de = Qg(), fe = Ze(de);
    r(fe, () => "stacks", () => "stacks", () => "Stacks");
    var H = m(fe, 2);
    r(H, () => "zoom", () => "zoom", () => "Zoom");
    var ie = m(H, 2);
    wa(ie, () => n(ke) === "dark" ? "sun" : "moon", () => n(ke) === "dark" ? "White background" : "Black background", () => () => y(ke, Sl(n(ke) === "dark" ? "light" : "dark"), !0)), k(Z, de);
  };
  let s = J(t, "facets", 3, null), o = J(t, "filters", 19, () => ({})), l = J(t, "sort", 3, "newest"), i = J(t, "dates", 3, null), c = J(t, "stacking", 19, () => ({ on: !1, level: null })), u = J(t, "total", 3, null), d = J(t, "tiles", 3, null), v = J(t, "stacked", 3, null), f = J(t, "loading", 3, !1), g = J(t, "day", 3, null), w = J(t, "selecting", 3, !1), _ = J(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = J(t, "onfilter", 3, () => {
  }), x = J(t, "onsort", 3, () => {
  }), S = J(t, "mixes", 3, null), R = J(t, "mix", 19, () => ({})), T = J(t, "onmix", 3, () => {
  }), N = J(t, "ondates", 3, () => {
  }), z = J(t, "onstack", 3, () => {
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
  ), he = /* @__PURE__ */ te(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), ae = /* @__PURE__ */ te(0), le = null, pe = /* @__PURE__ */ te(null), ke = /* @__PURE__ */ te(Ot(kl())), ne = /* @__PURE__ */ te(
    !1
    // the corner's icon has opened into its words
  );
  const me = /* @__PURE__ */ I(() => d() ?? u()), se = /* @__PURE__ */ I(() => c().on ? v() ?? 0 : 0), Se = /* @__PURE__ */ I(() => Xc(s(), o())), Ae = /* @__PURE__ */ I(() => Vc(n(Se), o())), Me = /* @__PURE__ */ I(() => w() && !g()), ye = (Z, de) => `${wt(Z)} ${Z === 1 ? de : de + "s"}`, De = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ne = /* @__PURE__ */ I(() => s()?.sorts ?? []), we = /* @__PURE__ */ I(() => n(Ne).flatMap((Z, de) => de % 2 ? [] : [
    {
      name: De[Z.value] ?? Z.label,
      ways: n(Ne).slice(de, de + 2)
    }
  ])), ze = /* @__PURE__ */ I(() => n(we).find(({ ways: Z }) => Z.some((de) => de.value === l()))), K = /* @__PURE__ */ I(() => n(Ne).find((Z) => Z.value === l())?.label ?? "");
  function Ce(Z) {
    p()(Z.dimension, o()[Z.dimension].filter((de) => de !== Z.value));
  }
  function Je(Z, de) {
    le = de.currentTarget;
    const { left: fe, width: H } = le.getBoundingClientRect();
    y(ae, fe + H / 2), y(he, n(he) === Z ? "" : Z, !0);
  }
  function ct(Z) {
    Z.key !== "Escape" || !n(he) || (y(he, ""), le?.focus({ preventScroll: !0 }));
  }
  function et() {
    n(ne) && xe()(), y(ne, !n(ne));
  }
  Lt(() => {
    if (!n(ne)) return;
    const Z = setTimeout(() => y(ne, !1), 5e3);
    return () => clearTimeout(Z);
  });
  function Fe(Z) {
    Z.target.closest(".out") || y(ne, !1), !(!n(he) || Z.target.closest(".popover, .pill")) && (Z.preventDefault(), Z.stopPropagation(), y(he, ""));
  }
  Lt(() => {
    g()?.day, n(Me), y(he, "");
  }), Lt(() => document.documentElement.style.setProperty("--rail", n(he) ? "hidden" : "visible"));
  const tt = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  wn(() => {
    const Z = document.documentElement.style, de = new ResizeObserver(() => Z.setProperty("--header-h", `calc(${n(pe).offsetHeight}px - var(--header-top))`));
    de.observe(n(pe));
    for (const [fe, H] of Object.entries(tt)) Z.setProperty(fe, H);
    return () => {
      de.disconnect();
      for (const fe in tt) Z.removeProperty(fe);
    };
  });
  var ot = wp();
  Ft("keydown", un, ct), Ft("click", un, Fe, !0);
  var ut = Ze(ot), st = h(ut);
  let St;
  var Re = h(st), Qe = m(st, 2), Ye = h(Qe), ft = m(Qe, 2);
  {
    var $e = (Z) => {
      var de = tp();
      let fe;
      var H = h(de);
      gs(H, { name: "out" }), q(() => {
        fe = je(de, 1, "out svelte-cmxzsd", null, fe, { open: n(ne) }), oe(de, "aria-expanded", n(ne));
      }), V("click", de, et), k(Z, de);
    };
    Q(ft, (Z) => {
      xe() && !g() && Z($e);
    });
  }
  var We = m(ft, 2);
  {
    var _t = (Z) => {
      var de = rp();
      mt(de, 21, () => n(Ae), (fe) => fe.dimension + " " + fe.value, (fe, H) => {
        var ie = np(), Be = h(ie), Ke = h(Be);
        q(() => {
          oe(ie, "aria-label", `Remove ${n(H).title ?? ""}: ${n(H).label ?? ""}`), B(Ke, n(H).label);
        }), V("click", ie, () => Ce(n(H))), k(fe, ie);
      }), k(Z, de);
    };
    Q(We, (Z) => {
      n(Ae).length && !g() && Z(_t);
    });
  }
  Sn(ut, (Z) => y(pe, Z), () => n(pe));
  var zt = m(ut, 2);
  let Ct;
  var U = h(zt);
  {
    var X = (Z) => {
      var de = cp(), fe = Ze(de);
      wa(fe, () => "close", () => "Stop selecting", () => () => G()(!1));
      var H = m(fe, 2), ie = h(H);
      {
        var Be = (Oe) => {
          var qe = sp(), He = Ze(qe), lt = h(He), vt = m(He, 2);
          {
            var it = (gt) => {
              var jt = ap(), Jt = h(jt);
              q((Bt) => B(Jt, Bt), [() => ye(_().stacks, "stack")]), k(gt, jt);
            };
            Q(vt, (gt) => {
              _().stacks && gt(it);
            });
          }
          q((gt) => B(lt, gt), [() => ye(_().photos, "photo")]), k(Oe, qe);
        }, Ke = (Oe) => {
          var qe = op();
          k(Oe, qe);
        };
        Q(ie, (Oe) => {
          _().photos ? Oe(Be) : Oe(Ke, -1);
        });
      }
      var Ge = m(H, 2);
      {
        var Le = (Oe) => {
          var qe = ip(), He = Ze(qe), lt = m(He, 2);
          {
            var vt = (it) => {
              var gt = lp();
              q(() => gt.disabled = ee()), V("click", gt, () => $()()), k(it, gt);
            };
            Q(lt, (it) => {
              $() && it(vt);
            });
          }
          V("click", He, () => L()()), k(Oe, qe);
        };
        Q(Ge, (Oe) => {
          _().photos && Oe(Le);
        });
      }
      k(Z, de);
    }, ge = (Z) => {
      var de = up(), fe = Ze(de);
      wa(fe, () => "close", () => "Back to all photos", () => () => C()());
      var H = m(fe, 2);
      wa(H, () => "back", () => "Previous day", () => () => D()(g().previous), () => !g().previous);
      var ie = m(H, 2);
      wa(ie, () => "next", () => "Next day", () => () => D()(g().next), () => !g().next);
      var Be = m(ie, 2);
      a(Be), k(Z, de);
    }, Ie = (Z) => {
      var de = dp(), fe = Ze(de);
      r(fe, () => "filters", () => "filter", () => "Filters", () => n(Ae).length);
      var H = m(fe, 2);
      r(H, () => "sort", () => "sort", () => "Sort");
      var ie = m(H, 2);
      {
        var Be = (Le) => {
          r(Le, () => "mix", () => "mix", () => "Style");
        };
        Q(ie, (Le) => {
          S() && Le(Be);
        });
      }
      var Ke = m(ie, 2);
      a(Ke);
      var Ge = m(Ke, 2);
      wa(Ge, () => "select", () => "Select", () => () => G()(!0)), k(Z, de);
    };
    Q(U, (Z) => {
      n(Me) ? Z(X) : g() ? Z(ge, 1) : Z(Ie, -1);
    });
  }
  rn(zt, (Z) => an?.(Z));
  var rt = m(zt, 2);
  {
    var at = (Z) => {
      rs(Z, {
        label: "Filters",
        get from() {
          return n(ae);
        },
        children: (de, fe) => {
          var H = hp(), ie = Ze(H), Be = m(h(ie), 2);
          {
            var Ke = (Oe) => {
              var qe = fp(), He = Ze(qe), lt = h(He), vt = m(He, 2);
              q((it) => B(lt, it), [
                () => n(me) === null ? "" : ye(n(me), "photo")
              ]), V("click", vt, () => j()()), k(Oe, qe);
            };
            Q(Be, (Oe) => {
              n(Ae).length && Oe(Ke);
            });
          }
          var Ge = m(ie, 2), Le = h(Ge);
          Zc(Le, {
            get dimensions() {
              return n(Se);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), k(de, H);
        },
        $$slots: { default: !0 }
      });
    }, Ve = (Z) => {
      rs(Z, {
        label: "Sort",
        get from() {
          return n(ae);
        },
        children: (de, fe) => {
          var H = mp(), ie = m(Ze(H), 2), Be = h(ie);
          mt(Be, 21, () => n(we), (qe) => qe.name, (qe, He) => {
            var lt = vp();
            let vt;
            var it = h(lt), gt = h(it);
            q(() => {
              vt = je(lt, 1, "item svelte-cmxzsd", null, vt, { on: n(He) === n(ze) }), oe(lt, "aria-checked", n(He) === n(ze)), B(gt, n(He).name);
            }), V("click", lt, () => n(He) !== n(ze) && x()(n(He).ways[0].value)), k(qe, lt);
          });
          var Ke = m(Be, 2);
          {
            var Ge = (qe) => {
              var He = gp(), lt = h(He);
              li(lt, () => "Order", () => n(ze).ways, l, x), k(qe, He);
            };
            Q(Ke, (qe) => {
              n(ze) && qe(Ge);
            });
          }
          var Le = m(Ke, 2);
          {
            var Oe = (qe) => {
              var He = pp(), lt = m(h(He), 2);
              li(lt, () => "Dates", () => bl, i, N), ur(3, He, () => Ug, () => ({ duration: 200 })), k(qe, He);
            };
            Q(Le, (qe) => {
              i() !== null && qe(Oe);
            });
          }
          k(de, H);
        },
        $$slots: { default: !0 }
      });
    }, O = (Z) => {
      rs(Z, {
        label: "Style",
        get from() {
          return n(ae);
        },
        children: (de, fe) => {
          var H = _p(), ie = h(H);
          $c(ie, {
            get groups() {
              return S();
            },
            get mix() {
              return R();
            },
            get onmix() {
              return T();
            }
          }), k(de, H);
        },
        $$slots: { default: !0 }
      });
    }, ve = (Z) => {
      rs(Z, {
        label: "Stacks",
        get from() {
          return n(ae);
        },
        children: (de, fe) => {
          var H = bp(), ie = h(H);
          {
            let Be = /* @__PURE__ */ I(() => s()?.stacking), Ke = /* @__PURE__ */ I(() => !f() && u() !== null && u() === d());
            eu(ie, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(Be);
              },
              get selected() {
                return _();
              },
              get none() {
                return n(Ke);
              },
              get onstack() {
                return z();
              }
            });
          }
          k(de, H);
        },
        $$slots: { default: !0 }
      });
    }, Ee = (Z) => {
      rs(Z, {
        label: "Zoom",
        get from() {
          return n(ae);
        },
        slim: !0,
        children: (de, fe) => {
          Xg(de, {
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
      n(he) === "filters" ? Z(at) : n(he) === "sort" ? Z(Ve, 1) : n(he) === "mix" && S() ? Z(O, 2) : n(he) === "stacks" ? Z(ve, 3) : n(he) === "zoom" && Z(Ee, 4);
    });
  }
  q(
    (Z, de) => {
      oe(st, "aria-busy", f()), St = je(st, 1, "svelte-cmxzsd", null, St, { loading: f() }), B(Re, Z), B(Ye, de), Ct = je(zt, 1, "glass pill svelte-cmxzsd", null, Ct, { picking: n(Me) });
    },
    [
      () => g() ? Nr(g().day, "short") : n(me) === null ? "Photos" : ye(n(me), "photo"),
      () => [
        g() ? n(me) !== null && ye(n(me), "photo") : n(K),
        n(se) > 0 && ye(n(se), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), k(e, ot), At();
}
Nt(["click"]);
const xp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], ii = "That photo is no longer in the library.", ci = "The file for that photo is not where it should be.", kp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": ii,
  "/api/reveal 404": ii,
  "/api/reveal 403": ci,
  "/api/reveal 409": ci
};
function Sp(e, t = !1) {
  const r = String(e), [, a, s] = r.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (a) {
    const o = xp.find(([i]) => a.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: kp[`${a} ${s}`] ?? o, again: !1 };
    const l = t && r.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(r) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Mp(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Ep(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (z) => Math.sqrt(z) * 120, easing: l = Mp } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var v = Tp(e), f = e.clientWidth / r.width / v, g = e.clientHeight / r.height / v, w = t.left + t.width * u, _ = t.top + t.height * d, p = r.left + r.width * u, x = r.top + r.height * d, S = (w - p) * f, R = (_ - x) * g, T = t.width / r.width, N = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (z, Y) => {
      var j = Y * S, D = Y * R, C = z + Y * T, G = z + Y * N;
      return `transform: ${c} translate(${j}px, ${D}px) scale(${C}, ${G});`;
    }
  };
}
function Tp(e) {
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
function Ap(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Rp(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function Pp(e) {
  return { action: "remove", photos: [e.s] };
}
function zp(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Cp(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Op = 25;
function ui(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = ho(o) * r;
    s + nn + l > t && (a.push([]), s = -nn), a.at(-1).push(l), s += nn + l;
  }
  return a;
}
function di(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(ho)));
  const o = (d) => {
    const v = ui(e, t, d).length;
    return v * d + nn * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Op && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = ui(e, t, a), i = (d) => d.reduce((v, f) => v + f, 0) + nn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (r - l.length * a - nn * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let f = c;
    return d.map((g) => {
      const w = {
        x: Math.round(f),
        y: Math.round(u + v * (a + nn)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return f += g + nn, w;
    });
  });
}
function fi(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function Lp(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const qs = [768, 1536], Np = 0.9, An = globalThis.document?.documentElement.dataset.hosted !== void 0, sl = (e, t = An) => t ? `/p/384/${e}` : `/t/${e}.webp`, Ip = (e, t = An) => t ? `/p/160/${e}` : `/t/${e}.webp`, na = (e) => qs.find((t) => e * Np <= t) ?? qs[qs.length - 1], to = (e, t = 1 / 0, r = An) => r ? `/p/${na(t)}/${e}` : `/${na(t) === qs[0] ? "m" : "d"}/${e}.webp`, Ro = (e) => {
  var t = Dp();
  k(e, t);
};
var Dp = /* @__PURE__ */ Dn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Fp = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), jp = /* @__PURE__ */ A('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Bp = /* @__PURE__ */ A('<div class="picture svelte-5g1i2z"><!></div>'), qp = /* @__PURE__ */ A('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Hp = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Yp = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Up = /* @__PURE__ */ A("<div><!> <!></div>"), Kp = /* @__PURE__ */ A('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Wp = /* @__PURE__ */ A('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Gp = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Xp = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Vp = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), Zp = /* @__PURE__ */ A('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Jp(e, t) {
  Tt(t, !0);
  const r = (ce, Te = Et, Ue = Et) => {
    var bt = Fp(), Ut = Ze(bt), be = m(Ut, 2);
    let qt;
    q(
      (Vt, Pn, Hn) => {
        oe(Ut, "src", Vt), oe(be, "src", Pn), oe(be, "decoding", n(le) >= 0 ? "sync" : "async"), qt = je(be, 1, "svelte-5g1i2z", null, qt, Hn);
      },
      [
        () => sl(Te().s),
        () => to(Te().s, Math.max(Ue().w, Ue().h) * devicePixelRatio),
        () => ({ loaded: n($).has(Te().id) })
      ]
    ), Ft("load", be, () => y($, new Set(n($)).add(Te().id), !0)), k(ce, bt);
  };
  let a = J(t, "frames", 19, () => []), s = J(t, "cover", 3, null), o = J(t, "origin", 3, null), l = J(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = J(t, "caption", 3, async () => null), c = J(t, "onsameday", 3, null), u = J(t, "name", 3, null), d = J(t, "onfix", 3, () => {
  }), v = J(t, "fixing", 3, !1), f = J(t, "still", 3, !1), g = J(t, "back", 3, !1), w = J(t, "forward", 3, !1), _ = J(t, "onstep", 3, () => {
  }), p = J(t, "onreveal", 3, null), x = J(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ te(Ot(document.documentElement.clientWidth)), R = /* @__PURE__ */ te(Ot(document.documentElement.clientHeight));
  const T = 84, N = 44, z = /* @__PURE__ */ I(() => n(S) < 640), Y = /* @__PURE__ */ I(() => n(z) ? 64 : 28), j = /* @__PURE__ */ I(() => n(z) ? 12 : 72), D = /* @__PURE__ */ I(() => a().length > 1), C = /* @__PURE__ */ I(() => n(D) ? `${a().length} photos in this stack` : "One photo"), G = /* @__PURE__ */ I(() => a().findIndex((ce) => ce.id === s()));
  let L = /* @__PURE__ */ te(null), $ = /* @__PURE__ */ te(Ot(/* @__PURE__ */ new Set()));
  const ee = /* @__PURE__ */ I(() => Math.max(0, n(S) - n(j) * 2)), xe = /* @__PURE__ */ I(() => Math.max(0, n(R) - n(Y) - T)), he = /* @__PURE__ */ I(() => di(a(), n(ee), n(xe)));
  let ae = /* @__PURE__ */ te(null);
  const le = /* @__PURE__ */ I(() => Lp(a(), n(ae))), pe = /* @__PURE__ */ I(() => n(he).map((ce, Te) => Te === n(le) ? di([a()[Te]], n(ee), n(xe))[0] : ce)), ke = /* @__PURE__ */ I(() => n(le) >= 0 ? `${n(le) + 1} of ${a().length}` : `${a().length} photos`), ne = /* @__PURE__ */ I(() => a()[n(le) >= 0 ? n(le) : Math.max(0, n(G))]);
  function me(ce, Te, Ue) {
    const bt = ce.id === s() || Ue === n(le) ? o() : l().get(ce.id);
    return bt ? fi(
      {
        x: bt.left - n(j),
        y: bt.top - n(Se) - n(Y),
        w: bt.width,
        h: bt.height
      },
      Te
    ) : null;
  }
  let se = window.scrollY, Se = /* @__PURE__ */ te(0);
  Lt(() => {
    o(), se = window.scrollY;
  });
  let Ae = /* @__PURE__ */ te(null);
  const Me = /* @__PURE__ */ I(() => n(ne)?.id);
  Lt(() => {
    const ce = n(Me);
    let Te = !0;
    const Ue = setTimeout(
      async () => {
        const bt = await i()(ce);
        Te && y(Ae, bt, !0);
      },
      90
    );
    return () => {
      Te = !1, clearTimeout(Ue);
    };
  });
  const ye = 220, De = 110, Ne = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let we = /* @__PURE__ */ te(null), ze = null, K = 0;
  const Ce = (ce) => n(L)?.querySelectorAll(".frame")[ce];
  function Je() {
    ze?.cancel(), ze = null, y(we, null);
  }
  async function ct(ce, Te) {
    const Ue = n(L).querySelector(".frames").getBoundingClientRect(), bt = Ce(ce).getBoundingClientRect();
    if (Je(), y(ae, Te, !0), Ne() || (y(we, a()[ce].id, !0), await Xr(), !n(
      L
      // closed meanwhile
    ))) return;
    const Ut = {
      x: bt.left - Ue.left,
      y: bt.top - Ue.top,
      w: bt.width,
      h: bt.height
    }, be = Ce(ce)?.animate({ transform: [fi(Ut, n(pe)[ce]) ?? "none", "none"] }, {
      duration: ye,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!be) return Je();
    ze = be, be.onfinish = () => ze === be && Je();
  }
  let et = !1;
  function Fe(ce, Te) {
    n(Ye) || (et = Te, ct(ce, { id: a()[ce].id, at: ce }), n(L).focus({ preventScroll: !0 }));
  }
  async function tt() {
    const ce = n(le);
    await ct(ce, null), et && n(L) && Ce(ce)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function ot(ce) {
    const Te = n(le) + ce;
    Te < 0 || Te >= a().length || (Je(), y(ae, { id: a()[Te].id, at: Te }, !0));
  }
  Lt(() => {
    n(le), a().length < 2 && y(ae, null), Xr().then(() => {
      document.activeElement === document.body && n(L)?.focus({ preventScroll: !0 });
    });
  });
  const ut = 1600;
  let st = /* @__PURE__ */ te(!1), St = 0;
  function Re() {
    y(st, !1), clearTimeout(St), St = setTimeout(() => y(st, !0), ut);
  }
  const Qe = 220;
  let Ye = /* @__PURE__ */ te(!1), ft = 0;
  function $e() {
    n(Ye) || (Je(), y(Se, window.scrollY - se), y(Ye, !0), ft = setTimeout(x(), Qe));
  }
  function We(ce, Te = !1) {
    if (n(Ye)) return;
    if (n(le) < 0) {
      _()(ce, Te);
      return;
    }
    const Ue = performance.now();
    Te && Ue - K < De || (K = Ue, ot(ce));
  }
  function _t(ce) {
    const Te = [...n(L).querySelectorAll("button:not(:disabled)")].filter((Ut) => Ut.checkVisibility({ visibilityProperty: !0 })), Ue = Te.indexOf(document.activeElement), bt = Ue >= 0 || document.activeElement === n(L);
    (ce.shiftKey ? Ue > 0 : bt && Ue < Te.length - 1) || (ce.preventDefault(), Te.at(ce.shiftKey ? -1 : 0)?.focus());
  }
  function zt(ce) {
    if (!(ce.altKey || ce.ctrlKey || ce.metaKey)) {
      if (ce.key === "Tab") {
        _t(ce);
        return;
      }
      if (ce.key === "Escape") {
        n(le) >= 0 && !n(Ye) ? tt() : $e();
        return;
      }
      if ((ce.key === "Enter" || ce.key === " ") && ce.target === n(L)) {
        if (ce.preventDefault(), ce.repeat || !n(D)) return;
        n(le) >= 0 ? tt() : Fe(Math.max(0, n(G)), !1);
        return;
      }
      ce.key !== "ArrowLeft" && ce.key !== "ArrowRight" || (ce.preventDefault(), We(ce.key === "ArrowLeft" ? -1 : 1, ce.repeat));
    }
  }
  function Ct(ce) {
    ce.button !== 0 || !n(L).contains(ce.target) || ce.target.closest(".frame, .lane, .actions") || $e();
  }
  wn(() => (n(L)?.focus(), Re(), () => {
    ze?.cancel(), clearTimeout(St), clearTimeout(ft);
  }));
  var U = Zp();
  Ft("keydown", un, zt), Ft("pointerdown", un, Ct), Ft("pointermove", un, Re);
  let X;
  It(U, "", {}, { "--leave": "220ms" });
  var ge = h(U);
  let Ie, rt;
  mt(ge, 31, a, (ce) => ce.id, (ce, Te, Ue) => {
    var bt = Up();
    let Ut, be;
    var qt = h(bt);
    {
      var Vt = (mn) => {
        var _n = jp(), Fn = h(_n);
        r(Fn, () => n(Te), () => n(pe)[n(Ue)]), q(() => oe(_n, "aria-label", n(Ue) === n(le) ? "Back to the whole stack" : `Enlarge photo ${n(Ue) + 1} of ${a().length}${n(Ue) === n(G) ? ", the cover" : ""}`)), V("click", _n, (dr) => n(Ue) === n(le) ? tt() : Fe(n(Ue), dr.detail === 0)), k(mn, _n);
      }, Pn = (mn) => {
        var _n = Bp(), Fn = h(_n);
        r(Fn, () => n(Te), () => n(pe)[n(Ue)]), k(mn, _n);
      };
      Q(qt, (mn) => {
        n(D) ? mn(Vt) : mn(Pn, -1);
      });
    }
    var Hn = m(qt, 2);
    {
      var tr = (mn) => {
        var _n = Yp();
        let Fn;
        var dr = h(_n);
        {
          var Zr = (nr) => {
            var zn = qp(), kr = h(zn);
            Ro(kr), k(nr, zn);
          }, va = (nr) => {
            var zn = Hp(), kr = h(zn);
            Ro(kr), V("click", zn, () => d()("cover", n(Te))), k(nr, zn);
          };
          Q(dr, (nr) => {
            n(Ue) === n(G) ? nr(Zr) : nr(va, -1);
          });
        }
        var Ba = m(dr, 2);
        q(() => Fn = je(_n, 1, "tools svelte-5g1i2z", null, Fn, {
          small: n(pe)[n(Ue)].w < 264,
          tiny: n(pe)[n(Ue)].w < 130
        })), V("click", Ba, () => d()("remove", n(Te))), k(mn, _n);
      };
      Q(Hn, (mn) => {
        n(D) && u() && mn(tr);
      });
    }
    q(
      (mn, _n) => {
        Ut = je(bt, 1, "frame svelte-5g1i2z", null, Ut, mn), be = It(bt, "", be, _n);
      },
      [
        () => ({
          cover: n(Ue) === n(G),
          large: n(Ue) === n(le),
          top: n(Te).id === n(we),
          flies: n(Ue) === n(G) || l().has(n(Te).id) || n(Ye) && n(Ue) === n(le)
        }),
        () => ({
          left: `${n(pe)[n(Ue)].x ?? ""}px`,
          top: `${n(pe)[n(Ue)].y ?? ""}px`,
          width: `${n(pe)[n(Ue)].w ?? ""}px`,
          height: `${n(pe)[n(Ue)].h ?? ""}px`,
          "--flight": me(n(Te), n(pe)[n(Ue)], n(Ue))
        })
      ]
    ), Zd(bt, () => Ep, () => ({ duration: n(le) >= 0 || Ne() ? 0 : 220 })), k(ce, bt);
  });
  var at = m(ge, 2);
  let Ve;
  var O = h(at);
  {
    var ve = (ce) => {
      var Te = Kp(), Ue = h(Te);
      q(() => B(Ue, n(ke))), k(ce, Te);
    };
    Q(O, (ce) => {
      n(D) && ce(ve);
    });
  }
  var Ee = m(O, 2), Z = h(Ee), de = m(Ee, 2);
  {
    var fe = (ce) => {
      var Te = Wp(), Ue = Ze(Te);
      let bt;
      var Ut = h(Ue);
      Ro(Ut);
      var be = m(Ut, 1, !0), qt = m(Ue, 2), Vt = h(qt);
      q(() => {
        bt = je(Ue, 1, "crown svelte-5g1i2z", null, bt, { on: n(le) === n(G) }), oe(Ue, "aria-disabled", n(le) === n(G)), B(be, n(le) === n(G) ? "Cover" : "Make cover"), B(Vt, n(z) ? "Take out" : "Take out of stack");
      }), V("click", Ue, () => n(le) !== n(G) && d()("cover", n(ne))), V("click", qt, () => d()("remove", n(ne))), k(ce, Te);
    }, H = (ce) => {
      var Te = Gp(), Ue = m(h(Te)), bt = h(Ue);
      q(
        (Ut) => {
          Te.disabled = !n(Ae)?.day, B(bt, Ut);
        },
        [() => n(Ae)?.day ? wt(n(Ae).count) : ""]
      ), V("click", Te, () => c()(s())), k(ce, Te);
    };
    Q(de, (ce) => {
      n(le) >= 0 && u() ? ce(fe) : c() && ce(H, 1);
    });
  }
  var ie = m(de, 2);
  {
    var Be = (ce) => {
      var Te = Xp();
      q(() => oe(Te, "title", n(D) && n(le) < 0 ? "Show the cover in its folder" : null)), V("click", Te, () => p()(n(ne))), k(ce, Te);
    };
    Q(ie, (ce) => {
      p() && !(n(z) && n(le) >= 0) && ce(Be);
    });
  }
  var Ke = m(ie, 2);
  {
    var Ge = (ce) => {
      var Te = Vp(), Ue = h(Te);
      q(() => B(Ue, n(D) ? "Reset stack" : "Put back in stack")), V("click", Te, () => d()("reset")), k(ce, Te);
    }, Le = /* @__PURE__ */ I(() => n(le) < 0 && u() && (n(D) || Cp(u())));
    Q(Ke, (ce) => {
      n(Le) && ce(Ge);
    });
  }
  rn(at, (ce) => an?.(ce));
  var Oe = m(at, 2);
  let qe, He;
  var lt = h(Oe);
  rn(lt, (ce) => an?.(ce));
  var vt = m(Oe, 2);
  let it, gt;
  var jt = h(vt);
  rn(jt, (ce) => an?.(ce));
  var Jt = m(vt, 2);
  let Bt;
  var Gt = h(Jt);
  rn(Gt, (ce) => an?.(ce)), Sn(U, (ce) => y(L, ce), () => n(L)), q(
    (ce) => {
      X = je(U, 1, "glass pane svelte-5g1i2z", null, X, {
        resting: n(st),
        leaving: n(Ye),
        still: f(),
        fixing: v()
      }), oe(U, "aria-label", n(C)), Ie = je(ge, 1, "frames svelte-5g1i2z", null, Ie, { one: n(le) >= 0, moving: n(we) !== null }), rt = It(ge, "", rt, { inset: `${n(Y) ?? ""}px ${n(j) ?? ""}px 84px` }), Ve = je(at, 1, "glass actions svelte-5g1i2z", null, Ve, { narrow: n(z) }), B(Z, ce), qe = je(Oe, 1, "lane svelte-5g1i2z", null, qe, { narrow: n(z) }), He = It(Oe, "", He, {
        width: "44px",
        left: `${(n(z) ? n(j) : (n(j) - N) / 2) ?? ""}px`
      }), oe(lt, "title", `${n(le) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), oe(lt, "aria-label", n(le) >= 0 ? "Previous in this stack" : "Previous"), lt.disabled = n(le) >= 0 ? n(le) === 0 : !g(), it = je(vt, 1, "lane svelte-5g1i2z", null, it, { narrow: n(z) }), gt = It(vt, "", gt, {
        width: "44px",
        right: `${(n(z) ? n(j) : (n(j) - N) / 2) ?? ""}px`
      }), oe(jt, "title", `${n(le) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), oe(jt, "aria-label", n(le) >= 0 ? "Next in this stack" : "Next"), jt.disabled = n(le) >= 0 ? n(le) === a().length - 1 : !w(), Bt = It(Jt, "", Bt, {
        width: "44px",
        right: `${(n(z) ? n(j) : (n(j) - N) / 2) ?? ""}px`
      }), oe(Gt, "title", n(le) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Ae)?.day ? Nr(n(Ae).day, n(z) ? "short" : "long") : ""
    ]
  ), V("click", lt, () => We(-1)), V("click", jt, () => We(1)), V("click", Gt, $e), Vr(U, "clientWidth", (ce) => y(S, ce)), Vr(U, "clientHeight", (ce) => y(R, ce)), k(e, U), At();
}
Nt(["click"]);
var Qp = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), $p = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), e1 = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), t1 = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function n1(e, t) {
  Tt(t, !0);
  let r = /* @__PURE__ */ te(null), a = /* @__PURE__ */ te(!1), s = /* @__PURE__ */ te(null);
  async function o() {
    y(a, !0), y(s, null);
    try {
      y(r, await Wt.probe(), !0);
    } catch (f) {
      y(s, String(f), !0);
    } finally {
      y(a, !1);
    }
  }
  var l = t1(), i = h(l), c = h(i), u = m(i, 2);
  {
    var d = (f) => {
      var g = Qp(), w = h(g);
      q(() => B(w, n(s))), k(f, g);
    }, v = (f) => {
      var g = Jn(), w = Ze(g);
      {
        var _ = (x) => {
          var S = $p(), R = h(S);
          q(
            (T) => B(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${T ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), k(x, S);
        }, p = (x) => {
          var S = e1(), R = h(S), T = h(R), N = m(R, 2), z = h(N);
          q(
            (Y) => {
              B(T, Y), B(z, n(r).command);
            },
            [() => wt(n(r).worklist)]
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
  }), V("click", i, o), k(e, l), At();
}
Nt(["click"]);
var r1 = /* @__PURE__ */ A("<button> </button>"), a1 = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), s1 = /* @__PURE__ */ A('<p class="muted svelte-1xjbga"> </p>'), o1 = /* @__PURE__ */ Dn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), l1 = /* @__PURE__ */ Dn('<path d="m4 4 8 8M12 4l-8 8"></path>'), i1 = /* @__PURE__ */ Dn('<circle cx="8" cy="8"></circle>'), c1 = /* @__PURE__ */ A('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), u1 = /* @__PURE__ */ A('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), d1 = /* @__PURE__ */ A(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), f1 = /* @__PURE__ */ A('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function h1(e, t) {
  Tt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ te(null), s = /* @__PURE__ */ te(!1), o = /* @__PURE__ */ te(null), l = /* @__PURE__ */ te(null), i = /* @__PURE__ */ te(null);
  const c = /* @__PURE__ */ I(() => n(a)?.state === "running"), u = /* @__PURE__ */ I(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ I(() => n(a)?.steps.find((se) => se.state === "failed"));
  Lt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const se = await Wt.rebuildStatus();
      y(a, se, !0), y(o, null), se.state === "done" && se.started_at !== n(i) && (y(i, se.started_at, !0), t.oncomplete?.());
    } catch (se) {
      y(o, String(se), !0);
    }
  }
  wn(() => {
    v();
  }), Lt(() => {
    if (!n(c)) return;
    const se = setInterval(v, 700);
    return () => clearInterval(se);
  });
  async function f() {
    y(s, !0), y(o, null);
    try {
      y(a, await Wt.rebuild(), !0);
    } catch (se) {
      y(o, String(se), !0);
    }
  }
  var g = f1(), w = Ze(g), _ = h(w), p = h(_), x = m(_, 2);
  {
    var S = (se) => {
      var Se = r1();
      let Ae;
      var Me = h(Se);
      q(() => {
        Ae = je(Se, 1, "link svelte-1xjbga", null, Ae, { bad: n(a).state === "failed" }), B(Me, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), V("click", Se, () => y(s, !0)), k(se, Se);
    };
    Q(x, (se) => {
      n(a) && n(a).state !== "idle" && se(S);
    });
  }
  var R = m(w, 2), T = h(R), N = h(T), z = h(N), Y = m(N, 2);
  {
    var j = (se) => {
      var Se = a1(), Ae = h(Se);
      q(() => B(Ae, n(o))), k(se, Se);
    };
    Q(Y, (se) => {
      n(o) && se(j);
    });
  }
  var D = m(Y, 2), C = h(D);
  {
    var G = (se) => {
      var Se = dn();
      q(() => B(Se, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), k(se, Se);
    }, L = (se) => {
      var Se = dn("The grid now matches your rules.");
      k(se, Se);
    }, $ = (se) => {
      var Se = dn("This can take a few minutes. You can close this and it carries on.");
      k(se, Se);
    };
    Q(C, (se) => {
      n(a)?.state === "failed" ? se(G) : n(a)?.state === "done" ? se(L, 1) : n(c) && se($, 2);
    });
  }
  var ee = m(D, 2);
  {
    var xe = (se) => {
      var Se = s1(), Ae = h(Se);
      q(() => B(Ae, n(a).error)), k(se, Se);
    };
    Q(ee, (se) => {
      n(a)?.state === "failed" && se(xe);
    });
  }
  var he = m(ee, 2);
  mt(he, 21, () => n(a)?.steps ?? [], sr, (se, Se) => {
    var Ae = u1(), Me = h(Ae), ye = h(Me), De = h(ye);
    {
      var Ne = (ut) => {
        var st = o1();
        k(ut, st);
      }, we = (ut) => {
        var st = l1();
        k(ut, st);
      }, ze = (ut) => {
        var st = i1();
        q(() => oe(st, "r", n(Se).state === "running" ? 4 : 2)), k(ut, st);
      };
      Q(De, (ut) => {
        n(Se).state === "done" ? ut(Ne) : n(Se).state === "failed" ? ut(we, 1) : ut(ze, -1);
      });
    }
    var K = m(Me, 2), Ce = h(K), Je = m(Ce), ct = h(Je), et = m(K, 2), Fe = h(et), tt = m(et, 2);
    {
      var ot = (ut) => {
        var st = c1(), St = m(h(st), 2), Re = h(St);
        q(
          (Qe) => {
            st.open = n(Se).state === "failed", B(Re, Qe);
          },
          [() => n(Se).log.join(`
`)]
        ), k(ut, st);
      };
      Q(tt, (ut) => {
        n(Se).log.length && ut(ot);
      });
    }
    q(() => {
      je(Ae, 1, co(n(Se).state), "svelte-1xjbga"), B(Ce, r[n(Se).name] ?? n(Se).name), B(ct, `, ${n(Se).state ?? ""}`), B(Fe, n(Se).seconds === null ? "" : n(Se).seconds + " s");
    }), k(se, Ae);
  });
  var ae = m(he, 2);
  {
    var le = (se) => {
      var Se = d1(), Ae = m(h(Se), 6), Me = h(Ae);
      q(() => B(Me, `python -m photolib.restore_state ${n(u) ?? ""}`)), k(se, Se);
    };
    Q(ae, (se) => {
      n(u) && se(le);
    });
  }
  var pe = m(ae, 2), ke = h(pe), ne = h(ke), me = m(ke, 2);
  ec(me), Sn(R, (se) => y(l, se), () => n(l)), q(() => {
    _.disabled = n(c), B(p, n(c) ? "Applying…" : "Apply to grid"), B(z, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), B(ne, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), V("click", _, f), Ft("close", R, () => y(s, !1)), V("click", R, (se) => se.target === n(l) && y(s, !1)), V("click", me, () => y(s, !1)), k(e, g), At();
}
Nt(["click"]);
var v1 = /* @__PURE__ */ A('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), hi = /* @__PURE__ */ A("<option> </option>"), g1 = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), p1 = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function m1(e, t) {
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
    const T = s().candidate_excluded_paths - s().excluded_paths, N = qn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!T) return "Changes nothing with your current rules.";
    const z = `${wt(Math.abs(T))} ${Math.abs(T) === 1 ? "file" : "files"} (${N})`;
    return T > 0 ? `Excludes ${z} more.` : `Brings back ${z}.`;
  });
  function _(T, N) {
    const z = { ...r(), [T]: N };
    if (T === "column") {
      const Y = i[N] ?? ["="];
      Y.includes(z.op) || (z.op = Y[0]), z.value = d.has(N) ? 0 : "";
    }
    T === "op" && N === "is null" && (z.value = null), T === "value" && d.has(z.column) && (z.value = Number(N) || 0), t.onedit(z);
  }
  var p = Jn(), x = Ze(p);
  {
    var S = (T) => {
      var N = v1(), z = h(N), Y = h(z), j = m(z, 2);
      q((D) => B(Y, `Showing ${D ?? ""}.`), [() => Qs(r()).toLowerCase()]), V("click", j, function(...D) {
        t.onclear?.apply(this, D);
      }), k(T, N);
    }, R = (T) => {
      var N = p1(), z = h(N), Y = h(z), j = h(Y);
      j.value = j.__value = "exclude";
      var D = m(j);
      D.value = D.__value = "include";
      var C;
      Cs(Y);
      var G = m(Y, 2);
      mt(G, 21, () => l, sr, (we, ze) => {
        var K = hi(), Ce = h(K), Je = {};
        q(() => {
          B(Ce, c[n(ze)]), Je !== (Je = n(ze)) && (K.value = (K.__value = n(ze)) ?? "");
        }), k(we, K);
      });
      var L;
      Cs(G);
      var $ = m(G, 2);
      mt($, 21, () => n(v), sr, (we, ze) => {
        var K = hi(), Ce = h(K), Je = {};
        q(() => {
          B(Ce, u[n(ze)]), Je !== (Je = n(ze)) && (K.value = (K.__value = n(ze)) ?? "");
        }), k(we, K);
      });
      var ee;
      Cs($);
      var xe = m($, 2);
      {
        var he = (we) => {
          var ze = g1();
          q(() => zr(ze, r().value ?? "")), V("input", ze, (K) => _("value", K.currentTarget.value)), k(we, ze);
        };
        Q(xe, (we) => {
          n(f) && we(he);
        });
      }
      var ae = m(xe, 2), le = h(ae);
      le.value = le.__value = "end";
      var pe = m(le);
      pe.value = pe.__value = "0";
      var ke;
      Cs(ae);
      var ne = m(z, 2), me = h(ne), se = h(me), Se = h(se), Ae = m(se, 2), Me = h(Ae), ye = m(me, 2), De = h(ye), Ne = m(ye, 2);
      q(
        (we, ze, K) => {
          C !== (C = r().decision ?? "exclude") && (Y.value = (Y.__value = r().decision ?? "exclude") ?? "", ls(Y, r().decision ?? "exclude")), L !== (L = r().column) && (G.value = (G.__value = r().column) ?? "", ls(G, r().column)), ee !== (ee = r().op) && ($.value = ($.__value = r().op) ?? "", ls($, r().op)), ke !== (ke = we) && (ae.value = (ae.__value = we) ?? "", ls(ae, we)), B(Se, n(w)), oe(Ae, "title", ze), B(Me, K), ye.disabled = a(), B(De, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => pv(r()),
          () => Qs(r())
        ]
      ), V("change", Y, (we) => _("decision", we.currentTarget.value)), V("change", G, (we) => _("column", we.currentTarget.value)), V("change", $, (we) => _("op", we.currentTarget.value)), V("change", ae, (we) => _("at", we.currentTarget.value)), V("click", ye, function(...we) {
        t.onconfirm?.apply(this, we);
      }), V("click", Ne, function(...we) {
        t.onclear?.apply(this, we);
      }), k(T, N);
    };
    Q(x, (T) => {
      r() && t.screen.rule === !1 ? T(S) : r() && T(R, 1);
    });
  }
  k(e, p), At();
}
Nt(["click", "change", "input"]);
var _1 = /* @__PURE__ */ A('<span class="svelte-aof9c2"> </span>'), b1 = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), w1 = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), y1 = /* @__PURE__ */ A('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function x1(e, t) {
  Tt(t, !0);
  let r = J(t, "rules", 19, () => []), a = J(t, "unmatched", 3, null), s = J(t, "busy", 3, !1);
  var o = y1(), l = h(o), i = m(h(l));
  {
    var c = (_) => {
      var p = _1(), x = h(p);
      q(() => B(x, r().length)), k(_, p);
    };
    Q(i, (_) => {
      r().length && _(c);
    });
  }
  var u = m(l, 2), d = h(u), v = m(u, 2), f = h(v);
  mt(f, 19, r, (_) => _.id, (_, p, x) => {
    var S = b1(), R = h(S), T = h(R), N = m(R, 2), z = h(N), Y = m(N, 2);
    let j;
    var D = h(Y), C = m(Y, 2), G = h(C), L = m(C, 2), $ = h(L), ee = m($, 2), xe = m(ee, 2);
    q(
      (he, ae, le) => {
        B(T, n(x) + 1), oe(N, "title", n(p).predicate), B(z, he), j = je(Y, 1, "dec svelte-aof9c2", null, j, { exclude: n(p).decision === "exclude" }), B(D, n(p).decision === "exclude" ? "Exclude" : "Keep"), B(G, `${ae ?? ""} files · ${le ?? ""}`), $.disabled = s() || n(x) === 0, oe($, "aria-label", `Move rule ${n(x) + 1} up`), ee.disabled = s() || n(x) === r().length - 1, oe(ee, "aria-label", `Move rule ${n(x) + 1} down`), xe.disabled = s(), oe(xe, "aria-label", `Delete rule ${n(x) + 1}`);
      },
      [
        () => Qs(n(p).term),
        () => wt(n(p).paths),
        () => qn(n(p).bytes)
      ]
    ), V("click", $, () => t.onmove(n(p), n(x) - 1)), V("click", ee, () => t.onmove(n(p), n(x) + 1)), V("click", xe, () => t.ondelete(n(p))), k(_, S);
  });
  var g = m(f, 2);
  {
    var w = (_) => {
      var p = w1(), x = m(h(p), 6), S = h(x);
      q((R, T) => B(S, `${R ?? ""} files · ${T ?? ""}`), [
        () => wt(a().paths),
        () => qn(a().bytes)
      ]), k(_, p);
    };
    Q(g, (_) => {
      a() && _(w);
    });
  }
  q(() => B(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), k(e, o), At();
}
Nt(["click"]);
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
function k1(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || S1(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function S1(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function vi(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function Po(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function M1(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function E1(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${iu(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function iu(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function T1(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return E1(e) + `
` + r;
}
function A1() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, v, f = null, g = !1, w = ja) {
      (!(u === a && d === s && f === o && g === l && w === i) || c[0] !== e[0] || c.length < r) && (t = [], r = 0, a = u, s = d, o = f, l = g, i = w), e = c, !(a <= 0) && (r = rl(t, e, r, a, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = kn(t, c, c);
      return u ? Or(e, t[u[0]].from, o) : void 0;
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
    step: (c, u, d, v) => R1({ rows: t, items: e, width: a, look: s }, c, u, d, v)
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
function R1({ rows: e, items: t, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = cu(e, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, p(e[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, p(e[d].top + l));
  else return null;
  const f = Ir(e[d], t, r, a)[s - e[d].from], g = i ?? f.x + f.w / 2;
  if (v < 0 || v >= e.length) return { at: s, goal: g };
  const w = (x) => Math.max(x.x - g, g - x.x - x.w, 0);
  return { at: Ir(e[v], t, r, a).reduce(
    (x, S) => w(S) < w(x) ? S : x
  ).index, goal: g };
  function p(x) {
    return kn(e, x, x)[0];
  }
}
function P1(e, t, r, a = null) {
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
var z1 = /* @__PURE__ */ A("<b> </b>"), C1 = /* @__PURE__ */ A("<div><span> </span> <!></div>"), O1 = /* @__PURE__ */ A('<div role="presentation" aria-hidden="true"></div>');
function L1(e, t) {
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
  const v = /* @__PURE__ */ I(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), f = /* @__PURE__ */ I(() => P1(r(), n(v), n(l), n(d))), g = /* @__PURE__ */ I(() => n(f).rungs), w = /* @__PURE__ */ I(() => n(i) === null || !n(g).length ? null : zo(n(f), n(i))), _ = /* @__PURE__ */ I(() => {
    const G = Array.from({ length: 12 }, (L, $) => pf(`2001-${String($ + 1).padStart(2, "0")}-01`).name[0]);
    return n(f).newest ? G.reverse() : G;
  });
  Lt(() => {
    const G = n(o)?.slice(0, 4);
    if (n(c) || !G) return;
    const L = setTimeout(() => y(d, G, !0), s);
    return () => clearTimeout(L);
  });
  let p = null;
  Lt(() => {
    a() || !r().length || (p = null, tn(S));
  });
  function x({ day: G, top: L }) {
    window.scrollTo(0, L), p = { day: G, y: window.scrollY }, S();
  }
  function S() {
    p?.y !== window.scrollY && (p = null);
    const G = p ? p.day : t.dayAt(window.scrollY);
    G !== void 0 && G?.slice(0, 7) !== n(o)?.slice(0, 7) && y(o, G, !0), n(o) && y(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  Lt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), wn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (G) => Math.max(0, Math.min(n(l), G.clientY - G.currentTarget.getBoundingClientRect().top));
  function T(G) {
    G.button !== 0 || !n(g).length || (G.preventDefault(), G.currentTarget.setPointerCapture(G.pointerId), y(c, !0), y(i, R(G), !0), x(zo(n(f), n(i))));
  }
  function N(G) {
    const L = n(i);
    y(i, R(G), !0), n(c) && n(i) !== L && x(zo(n(f), n(i)));
  }
  function z(G) {
    y(c, !1), y(i, null), G.pointerType !== "mouse" && y(u, !1);
  }
  function Y() {
    n(c) || (y(u, !1), y(i, null));
  }
  var j = O1();
  let D, C;
  mt(j, 21, () => r().length > 1 ? n(g) : [], (G) => G.year, (G, L) => {
    const $ = /* @__PURE__ */ I(() => n(o)?.startsWith(n(L).year));
    var ee = C1();
    let xe, he;
    var ae = h(ee);
    let le;
    var pe = h(ae), ke = m(ae, 2);
    mt(ke, 17, () => n(L).slots, sr, (ne, me, se) => {
      var Se = z1();
      let Ae;
      It(Se, "", {}, { "--slot": se + 1 });
      var Me = h(Se);
      q(
        (ye) => {
          Ae = je(Se, 1, "svelte-13u5rpl", null, Ae, ye), B(Me, n(me) ? n(_)[se] : "");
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
        xe = je(ee, 1, "rung svelte-13u5rpl", null, xe, { open: n(f).named && n(L).year === n(d) }), he = It(ee, "", he, { "--y": `${n(L).y ?? ""}px` }), le = je(ae, 1, "svelte-13u5rpl", null, le, ne), B(pe, me);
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
    D = je(j, 1, "edge svelte-13u5rpl", null, D, { using: n(u) }), oe(j, "hidden", a()), C = It(j, "", C, { "--pitch": `${n(f).pitch ?? ""}px` });
  }), Ft("pointerenter", j, () => y(u, !0)), V("pointerdown", j, T), V("pointermove", j, N), V("pointerup", j, z), Ft("pointercancel", j, z), Ft("pointerleave", j, Y), Vr(j, "clientHeight", (G) => y(l, G)), k(e, j), At();
}
Nt(["pointerdown", "pointermove", "pointerup"]);
const N1 = 1.35, I1 = 1.55, D1 = 1.1, F1 = 25, j1 = 15;
function B1({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? F1 : j1, l = a / 1e3, i = Math.log(e / r), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, v = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(v) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: v };
}
function gi(e, t, r = null) {
  const a = t > e, s = (i, c) => a ? i / c : c / i, o = Al.filter((i) => s(i, e) > 1);
  a || o.reverse();
  const l = o.filter((i) => s(i, e) <= (r ? I1 : N1));
  return r ? l.find((i) => s(r(i), r(e)) >= D1) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const pi = (e, t, r) => Math.log(e / t) / Math.log(r / t);
function q1(e, t) {
  if (!e) return 1;
  const r = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function H1({ middle: e, y: t, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, t - e));
}
function Y1(e, t, r, a) {
  const s = (_, p) => {
    const x = _.rows[p];
    return Ir(x, _.items, _.width, _.look).map(({ index: S, x: R, w: T, dy: N }) => ({
      index: S,
      x: R,
      y: x.top + N,
      w: T,
      h: x.height - N,
      top: x.top
    }));
  }, o = kn(e.rows, ...r), l = kn(t.rows, ...a);
  if (!o || !l) return [];
  const i = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = K1(e.rows, t.rows, i, c, e.middle, r[1] - r[0]), v = [], f = ({ x: _, w: p }) => _ + p <= 0 || _ >= e.width, g = (_, [p, x]) => _.top + _.height >= p && _.top <= x;
  for (const [_, p] of u) {
    if (!g(e.rows[_], r) && !g(t.rows[p], a)) continue;
    const x = s(e, _), S = s(t, p), R = Math.max(x[0].index, S[0].index), T = Math.min(x[x.length - 1].index, S[S.length - 1].index), N = (z, Y) => z[Y - z[0].index];
    for (const z of x) {
      const { index: Y } = z, j = Y >= R && Y <= T, D = Y < R ? R : T, C = j ? N(S, Y) : mi(z, N(x, D), N(S, D));
      v.push({ index: Y, a: z, b: C, only: j ? 0 : -1, fade: j || f(C) ? 0 : -1 });
    }
    for (const z of S) {
      const { index: Y } = z;
      if (Y >= R && Y <= T) continue;
      const j = Y < R ? R : T, D = mi(z, N(S, j), N(x, j));
      v.push({ index: Y, a: D, b: z, only: 1, fade: f(D) ? 0 : 1 });
    }
  }
  const w = (_, p, x, S, R) => {
    const [T, N] = ro(_.rows, i, c);
    for (let z = T; z <= N; z++) {
      if (S.has(z) || !g(_.rows[z], x)) continue;
      const Y = W1(_, p, S, z);
      for (const j of s(_, z)) {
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
function U1(e, t, r) {
  let [a] = ro(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function K1(e, t, r, a, s = 0, o = 1 / 0) {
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
function mi(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function W1(e, t, r, a) {
  const s = t.size / e.size, o = (f) => f.top + f.height / 2, l = (f) => {
    for (let g = a + f; e.rows[g] && Math.abs(g - a) < 12; g += f)
      if (r.has(g)) return { here: o(e.rows[g]), there: o(t.rows[r.get(g)]) };
    return null;
  }, i = o(e.rows[a]), c = l(-1), u = l(1), d = c ?? u ?? { here: e.middle, there: t.middle }, v = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (f) => ({ ...f, y: f.y + v - i, top: f.top + v - i });
}
const ra = 640, G1 = ra * ra / 2, Tr = 32, _i = 24, bi = 8, X1 = 3, V1 = 15e3, Z1 = 2, J1 = 4, Q1 = 80;
function $1(e, t, r) {
  const a = e.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let v = [], f = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), _ = 0, p = 0, x = 0, S = 0, R = !1, T = !1;
  function N(L) {
    if (!T) {
      v = L.slice(0, Tr * (R ? s.length : _i)), f = new Set(v);
      for (let $ = v.length - 1; $ >= 0; $--) {
        const ee = o.get(v[$]);
        ee !== void 0 && (o.delete(v[$]), o.set(v[$], ee));
      }
      z();
    }
  }
  function z() {
    const L = performance.now();
    for (; !T && x < X1 && u.length < bi * 2; ) {
      const $ = [];
      for (const ee of v)
        if (!(o.has(ee) || i.has(ee) || L - (c.get(ee) ?? -1 / 0) < V1) && $.push(ee) === bi)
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
      L.forEach((he, ae) => {
        if (ee[ae] !== 1) {
          c.set(he, performance.now()), i.delete(he);
          return;
        }
        u.push({ hash: he, data: ee.subarray(xe, xe += G1) });
      });
    } catch {
      for (const $ of L)
        c.set($, performance.now()), i.delete($);
    }
    x--, !T && (u.length && !S && (S = requestAnimationFrame(C)), z());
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
    if (e.bindTexture(a, L), e.texStorage3D(a, 1, t, ra, ra, Tr), e.getError() !== e.NO_ERROR) {
      e.deleteTexture(L), R = !0;
      return;
    }
    e.texParameteri(a, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(a, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(a, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
    const $ = s.push(L) * Tr - Tr;
    for (let ee = Tr - 1; ee >= 0; ee--) l.push($ + ee);
    R = s.length === _i;
  }
  function C() {
    if (S = 0, T) return;
    for (; d.length && e.getSyncParameter(d[0], e.SYNC_STATUS) === e.SIGNALED; )
      e.deleteSync(d.shift());
    const L = performance.now() + 2;
    for (; u.length && d.length < J1 && performance.now() < L; ) {
      for (let $ = 0; $ < Z1 && u.length; ) {
        const { hash: ee, data: xe } = u.shift();
        if (i.delete(ee), !f.has(ee)) continue;
        const he = j();
        if (he === null) {
          c.set(ee, performance.now());
          continue;
        }
        e.bindTexture(a, s[Math.floor(he / Tr)]), e.compressedTexSubImage3D(a, 0, 0, 0, he % Tr, ra, ra, 1, t, xe), o.set(ee, he), w.add(ee), $++;
      }
      d.push(e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE, 0)), e.flush();
    }
    u.length && (S = requestAnimationFrame(C)), w.size && !p && (p = setTimeout(G, Math.max(0, _ + Q1 - performance.now()))), z();
  }
  function G() {
    p = 0, _ = performance.now();
    const L = w;
    w = /* @__PURE__ */ new Set(), r(L);
  }
  return {
    SIDE: ra,
    want: N,
    /** Where a photograph's is, or null. */
    find(L) {
      const $ = o.get(L);
      return $ === void 0 ? null : { texture: s[Math.floor($ / Tr)], layer: $ % Tr };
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
const Ur = 256, wi = Ur * Ur / 2, em = 0.9, xa = 256, tm = 128, nm = 64, yi = 2, rm = 2, am = 5e3, sm = 8, om = 16, lm = 4, im = 5, xi = 1, ki = [4, 4, 4, 4, 3, 2], Co = 21, cm = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, um = 12, dm = `#version 300 es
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
}`, fm = `#version 300 es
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
function Si(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Mi(e, t, { x: r, y: a, w: s, h: o }) {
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
const ol = (e) => e > Ur * em;
function hm(e, t, r, a, s) {
  const o = s ? r - t * (1 + xi) : t * xi;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function vm(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, dm], [e.FRAGMENT_SHADER, fm]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function gm(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? vm(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), f = [];
  let g = 0, w = !1, _ = !1;
  a.useProgram(o);
  const p = (Re) => a.getUniformLocation(o, Re), x = p("size"), S = p("from"), R = p("to"), T = p("turn"), N = p("spread"), z = p("side"), Y = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, Y);
  for (const Re of ki.keys())
    a.enableVertexAttribArray(Re), a.vertexAttribDivisor(Re, 1);
  a.enable(a.BLEND);
  const j = $1(a, l, (Re) => {
    for (const Qe of Re) De.has(Qe) && (we = !0);
    we && t.arrived();
  }), D = [];
  let C = 0, G = !1, L = 0, $ = 0;
  function ee() {
    for (; !_ && !w && !G && C < yi && C + D.length < yi + rm; ) {
      const Re = t.next(nm);
      if (!Re.length) break;
      for (const Qe of Re) d.add(Qe);
      he(Re);
    }
    _ || C || D.length || (v.size && !w && !$ && L < sm && ($ = setTimeout(xe, am * 2 ** Math.min(L++, 4))), t.idle());
  }
  function xe() {
    clearTimeout($), $ = 0, G = !1;
    for (const Re of v) d.delete(Re);
    v.clear(), ee();
  }
  async function he(Re) {
    C++;
    try {
      const Qe = await fetch("/g?s=" + Re.join("."));
      if (!Qe.ok) throw new Error(String(Qe.status));
      const Ye = new Uint8Array(await Qe.arrayBuffer()), ft = Re.filter(($e, We) => Ye[We] === 1);
      ft.length && (D.push({ hashes: ft, data: Ye.subarray(Re.length) }), L = 0), Re.forEach(($e, We) => Ye[We] === 1 || v.add($e));
    } catch {
      for (const Qe of Re) v.add(Qe);
      G = !0;
    }
    C--, !_ && (D.length && pe(), ee());
  }
  const ae = [];
  let le = 0;
  function pe() {
    !le && !_ && (le = requestAnimationFrame(ke));
  }
  function ke() {
    if (le = 0, _) return;
    for (; ae.length && a.getSyncParameter(ae[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(ae.shift());
    const Re = performance.now() + 2;
    let Qe = !1;
    for (; D.length && !w && ae.length < lm && performance.now() < Re; ) {
      const Ye = D[0], ft = g % xa;
      if (ft === 0 && !ne()) break;
      const $e = Math.min(om, Ye.hashes.length, xa - ft);
      a.bindTexture(i, f[Math.floor(g / xa)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ft,
        Ur,
        Ur,
        $e,
        l,
        Ye.data.subarray(0, $e * wi)
      );
      for (const We of Ye.hashes.splice(0, $e))
        u.set(We, g++), ye.has(We) && (we = !0);
      Ye.data = Ye.data.subarray($e * wi), Ye.hashes.length || D.shift(), ae.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Qe = !0;
    }
    w && (D.length = 0), Qe && t.arrived(), D.length && pe(), ee();
  }
  function ne() {
    if (f.length >= tm)
      return w = !0, !1;
    const Re = a.createTexture();
    return a.bindTexture(i, Re), a.texStorage3D(i, 1, l, Ur, Ur, xa), a.getError() !== a.NO_ERROR ? (a.deleteTexture(Re), w = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), f.push(Re), !0);
  }
  let me = 0, se = 0, Se = 0, Ae = 0, Me = !0;
  const ye = /* @__PURE__ */ new Set(), De = /* @__PURE__ */ new Set();
  let Ne = /* @__PURE__ */ new Set(), we = !1, ze = "";
  function K() {
    const Re = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Re === ze && !Me) return !1;
    ze = Re;
    const { rim: Qe, ink: Ye, drops: ft, shine: $e, dim: We } = cm[ze];
    return a.uniform1f(p("px"), Ae), a.uniform4fv(p("rim"), Qe), a.uniform3fv(p("shadow"), Ye), a.uniform3fv(p("drops"), ft), a.uniform1f(p("shine"), $e), a.uniform1f(p("dim"), We), !0;
  }
  function Ce(Re, Qe, Ye) {
    Qe === se && Re === Se && Ye === Ae || (se = Qe, Se = Re, Ae = Ye, r.width = Math.round(Re * Ye), r.height = Math.round(Qe * Ye), r.style.width = Re + "px", r.style.height = Qe + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(x, r.width, r.height), Me = !0);
  }
  function Je({ rows: Re, items: Qe, width: Ye, look: ft, top: $e, upward: We, vh: _t, whole: zt, between: Ct }) {
    if (_ || Ye <= 0) return;
    const U = window.devicePixelRatio || 1, X = Math.min(_t * im, Math.ceil(zt), Math.floor(c / U));
    if (r.hidden = X <= 0, r.hidden) return;
    Ce(Ye, X, U), K() && (Me = !0);
    const ge = hm($e, _t, se, zt, We), Ie = $e - me < _t * (We ? 2 : 0.25) && me > 0 || me + se - $e - _t < _t * (We ? 0.25 : 2) && me + se < zt;
    if (!Me && (!Ie || ge === me)) return;
    Me = !1, me = ge, r.style.transform = "translateY(" + me + "px)";
    const rt = [], at = Ct(me, me + se);
    for (let O = at ? at[0] : 0; at && O <= at[1]; O++) {
      const { top: ve, height: Ee } = Re[O];
      for (const { index: Z, x: de, w: fe, dy: H } of Ir(Re[O], Qe, Ye, ft)) {
        const ie = { x: de, y: ve + H, w: fe, h: Ee - H };
        rt.push({ index: Z, a: ie, b: ie, fade: 0 });
      }
    }
    const Ve = ct(rt, Qe, ft, me, me);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, Y), a.bufferData(a.ARRAY_BUFFER, Ve.data, a.STREAM_DRAW), et(Ve);
  }
  function ct(Re, Qe, Ye, ft, $e) {
    const We = Ae;
    ye.clear(), De.clear(), Ne = /* @__PURE__ */ new Set(), we = !1;
    const _t = [[], []];
    let zt = 0;
    const Ct = (Ie, rt, at, Ve, O, ve, Ee) => {
      let Z = u.get(Ie.s);
      Z === void 0 && (ye.add(Ie.s), Z = u.get(rt.s), Ie = rt);
      let de = Z === void 0 ? null : f[Math.floor(Z / xa)], fe = Z === void 0 ? -1 : Z % xa;
      const H = ol(Math.max(Ve.w, Ve.h, O.w, O.h) * We);
      if (ve <= 0 && (H || Z === void 0)) {
        const qe = j.find(Ie.s);
        qe && ({ texture: de, layer: fe } = qe), H && (qe ? Ne : De).add(Ie.s);
      }
      const [ie, Be] = Si(Ie, Ve.w, Ve.h), [Ke, Ge] = Ve === O ? [ie, Be] : Si(Ie, O.w, O.h), Le = _t[Ee ? 0 : 1][Math.max(0, ve)] ??= /* @__PURE__ */ new Map();
      let Oe = Le.get(de);
      Oe || Le.set(de, Oe = []), Oe.push(
        Ve.x * We,
        (Ve.y - ft) * We,
        Ve.w * We,
        Ve.h * We,
        O.x * We,
        (O.y - $e) * We,
        O.w * We,
        O.h * We,
        ie,
        Be,
        Ke,
        Ge,
        fe,
        (ve < 0 ? 3 : 5) * We,
        ve,
        Ee,
        at[0],
        at[1],
        at[2],
        Math.min(Ve.shown ?? Ve.h, Ve.h) * We,
        Math.min(O.shown ?? O.h, O.h) * We
      ), zt++;
    };
    for (const { index: Ie, a: rt, b: at, fade: Ve } of Re) {
      const O = Qe[Ie], ve = u.has(O.s) ? [0, 0, 0] : t.colour(O);
      if (!ve) {
        ye.add(O.s);
        continue;
      }
      const Ee = al(Ye, O);
      if (Ct(O, O, ve, rt, at, Ee.length ? 0 : -1, Ve), !Ee.length) continue;
      const Z = Mi(Ye, Ee.length, rt), de = rt === at ? Z : Mi(Ye, Ee.length, at);
      Ee.forEach((fe, H) => Ct(fe, O, ve, Z[H], de[H], H + 1, Ve));
    }
    for (const Ie of _t) Ie.reverse();
    const U = new Float32Array(zt * Co);
    let X = 0;
    for (const Ie of _t.flat())
      for (const rt of Ie?.values() ?? [])
        U.set(rt, X), X += rt.length;
    const ge = _t.map(
      (Ie) => Ie.filter(Boolean).map(
        (rt) => [...rt].map(([at, Ve]) => ({ texture: at, floats: Ve.length }))
      )
    );
    return { data: U, passes: ge };
  }
  function et({ passes: Re }) {
    let Qe = 0;
    for (const Ye of Re)
      for (const ft of Ye) {
        Ye.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(N, um * Ae), Fe(Qe, ft.reduce(($e, { floats: We }) => $e + We, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(N, 0);
        for (const { texture: $e, floats: We } of ft)
          a.bindTexture(i, $e), a.uniform1f(z, f.includes($e) ? Ur : j.SIDE), Fe(Qe, We), Qe += We;
      }
  }
  function Fe(Re, Qe) {
    let Ye = Re * 4;
    ki.forEach((ft, $e) => {
      a.vertexAttribPointer($e, ft, a.FLOAT, !1, Co * 4, Ye), Ye += ft * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Qe / Co);
  }
  const tt = a.createBuffer();
  let ot = null;
  function ut(Re, Qe, Ye, { width: ft, top: $e, vh: We }) {
    if (_) return;
    const _t = window.devicePixelRatio || 1;
    r.hidden = !1, Ce(ft, Math.max(se, We), _t), ($e < me || $e + We > me + se) && (me = $e < me ? $e : $e + We - se, r.style.transform = "translateY(" + me + "px)"), K(), Me = !0, a.bindBuffer(a.ARRAY_BUFFER, tt), (ot?.near !== Re.near || we) && (ot = { near: Re.near, set: ct(Re.near, Re.items, Re.look, ...Re.down) }, a.bufferData(a.ARRAY_BUFFER, ot.set.data, a.STATIC_DRAW), j.pin(Ne)), a.uniform1f(S, (Qe[0] + $e - me) * _t), a.uniform1f(R, (Qe[1] + $e - me) * _t), a.uniform1f(T, Ye), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((me + se - $e - We) * _t), r.width, Math.ceil(We * _t) + 1), et(ot.set), a.disable(a.SCISSOR_TEST);
  }
  function st() {
    ot = null, j.pin(/* @__PURE__ */ new Set()), a.uniform1f(S, 0), a.uniform1f(T, 0), Me = !0;
  }
  function St() {
    _ = !0, clearTimeout($), cancelAnimationFrame(le), D.length = 0, u.clear(), j.stop(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    _ || (St(), t.lost());
  }), e.prepend(r), {
    paint: Je,
    glide: ut,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: st,
    /** Whether a photograph's picture is here to draw. */
    has: (Re) => u.has(Re),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: j.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Re) => Ne.has(Re),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Re) => d.has(Re),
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
      St(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Ei = 2500, pm = 6e4, Ti = 2, mm = 200, Ai = 0.5, _m = 2, bm = 2, wm = 3e3, ym = 4, Ri = 1, Oo = 2, Pi = 4, xm = 3e7, Lo = 1.2, Ls = 110, km = 40, Sm = 2200, zi = 120, Mm = 450, Em = 4, Tm = 80, Ci = 150, Oi = 4, Li = 1, Am = 200, sn = /* @__PURE__ */ new WeakMap();
function Rm(e) {
  return sn.get(e).photo.getBoundingClientRect();
}
function Pm(e) {
  const { cards: t } = sn.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function zm(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, v = 0, f = r.look ?? "plain", g = r.order ?? null, w = r.beside ?? !1, _ = r.tall ?? ja, p = Aa(_), x = 0, S = null, R = null, T = null, N = null, z = !1, Y = !1, j = 0, D = 0, C = 0, G = r.onState || (() => {
  }), L = !0, $ = 0, ee = !1, xe = !1, he = !1;
  function ae(b) {
    if (j <= 0) return;
    const M = s.length, P = be ? be.began : p;
    if (v = rl(s, a, v, j, b, f, g, w, P), s.length > M) {
      const F = s[s.length - 1];
      x = F.top + F.height + nn;
      for (const W of s.slice(M)) o.push(...To(W, a, j, f));
    }
    pe();
  }
  function le() {
    if (R === null || z || j <= 0 || v >= R) return 0;
    const b = s.length ? v / s.length : Math.max(1, j / p), M = s.length ? x / s.length : p + nn, P = Math.round((R - v) / b * M);
    return Math.max(0, Math.min(P, xm - x));
  }
  function pe() {
    e.style.height = x + le() + "px", t.style.top = Math.max(0, x - 1) + "px";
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
    const P = document.createElement("div");
    P.className = "tile-photo";
    const F = document.createElement("img");
    return F.decoding = "async", F.draggable = !1, F.addEventListener("load", () => {
      sn.get(M).thumbed = !0, et(M);
    }), F.addEventListener("error", () => M.classList.add("missing")), P.appendChild(F), M.appendChild(P), sn.set(M, { img: F, photo: P, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(M), M;
  }
  function me(b, M, P = !1) {
    const F = sn.get(M);
    for (const W of [F.img, ...F.cards.map((ue) => ue.firstChild)])
      W.complete || W.removeAttribute("src");
    if (ct(F), F.asked = F.thumbed = !1, M.classList.remove("loaded", "missing", "error", "found"), F.photo.style.backgroundImage = "", l.delete(b), F.kept = P && !M.contains(document.activeElement), F.kept) {
      c.push(M);
      return;
    }
    M.remove(), i.push(M);
  }
  function se(b) {
    const M = sn.get(b);
    if (!M.asked) return;
    M.cards.slice(0, M.frames.length).every((F) => F.firstChild.complete) && b.classList.add("dealt");
  }
  function Se(b, M) {
    const P = sn.get(b);
    for (; P.cards.length < M; ) {
      const F = document.createElement("div");
      F.className = "print", F.hidden = !0;
      const W = document.createElement("img");
      W.decoding = "async", W.draggable = !1, W.fetchPriority = "low", W.addEventListener("load", () => {
        F.classList.add("in"), se(b);
      }), W.addEventListener("error", () => se(b)), F.appendChild(W), b.insertBefore(F, b.firstChild), F.style.setProperty("--deep", String(P.cards.length + 1)), P.cards.push(F);
    }
    P.tally || (P.tally = document.createElement("span"), P.tally.className = "tally-chip", P.tally.textContent = "0", P.photo.appendChild(P.tally));
  }
  function Ae(b, M, P, F, W) {
    const ue = sn.get(b);
    P.length && Se(b, P.length), b.classList.remove("dealt"), ue.frames = P, ue.w = F, ue.h = W;
    for (const _e of ue.cards)
      _e.hidden || (_e.hidden = !0, _e.className = "print");
    ue.tally && (ue.tally.firstChild.data = String(M.n));
  }
  function Me(b, M) {
    const P = au(f, b.frames.length, b.w, b.h);
    b.frames.forEach((F, W) => {
      const ue = b.cards[W];
      ue.dataset.id = String(F.id), ue.className = M ? "print" : "print prompt", ue.style.setProperty("--rest", ut(P[W].rest)), ue.style.setProperty("--open", ut(P[W].open)), ue.hidden = !1, ue.firstChild.src = Ip(F.s);
    });
  }
  const ye = /* @__PURE__ */ new Set(), De = /* @__PURE__ */ new Map();
  let Ne = 0;
  const we = (b, M) => r.sharp && !ye.has(b.s) && Jv(b, M.w, M.h, devicePixelRatio);
  function ze(b = ke()) {
    if (!r.sharp || !L || be || d && Ye >= Lo) return;
    const M = window.innerHeight, P = d ? 0 : Math.min(M, Ye * Ci) * (ee ? -1 : 1), F = [];
    for (const [W, ue] of l) {
      const _e = sn.get(ue), Xe = a[W];
      if (!_e.edge && !we(Xe, _e)) continue;
      const nt = _e.y + _e.h / 2 - b - M / 2, ht = Math.abs(nt - P) - _e.h / 2, Rt = Math.max(_e.w, _e.h) * devicePixelRatio;
      _e.edge && ht > M * 2 ? (ct(_e), et(ue)) : na(Rt) > _e.edge && ht < M && F.push({ el: ue, item: Xe, away: ht, long: Rt });
    }
    F.sort((W, ue) => W.away - ue.away);
    for (const { el: W, item: ue, long: _e } of F.slice(0, Em - Ne)) K(W, ue.s, _e);
  }
  async function K(b, M, P) {
    const F = sn.get(b), W = new Image();
    Je(F), F.coming = W;
    const ue = new Promise((_e, Xe) => F.halt = Xe);
    F.edge = na(P), W.alt = "", W.draggable = !1, W.src = to(M, P), Ne++;
    try {
      const _e = W.decode().catch((Xe) => {
        if (F.coming !== W || An || F.edge === na(1 / 0)) throw Xe;
        return F.edge = na(1 / 0), W.src = to(M), W.decode();
      });
      await Promise.race([_e, ue]), F.coming === W && Ce(F, M, W);
    } catch {
      F.coming === W && (F.coming = null, F.sharp || (F.edge = 0, ye.add(M)));
    }
    et(b), Ne--, ze();
  }
  function Ce(b, M, P) {
    b.sharp?.remove(), b.sharp = P, b.coming = null, b.img.after(P), De.delete(M), De.set(M, { img: P, edge: b.edge }), De.size > Tm && De.delete(De.keys().next().value);
  }
  function Je(b) {
    b.coming?.removeAttribute("src"), b.coming = null, b.halt?.();
  }
  function ct(b) {
    b.sharp?.remove(), Je(b), b.sharp = null, b.edge = 0;
  }
  function et(b) {
    const M = sn.get(b), P = a[Number(b.dataset.index)];
    if (!P || !M.thumbed) return;
    const F = !M.sharp && b.classList.contains("backed") && d?.clear(P.s) && we(P, M);
    b.classList.toggle("loaded", !F);
  }
  let Fe = null, tt = 0;
  function ot(b, M) {
    if (!d) return;
    const P = Ye === 0;
    if (clearTimeout(tt), P || (tt = setTimeout(() => {
      !L || be || (Ye = 0, ot(ke(), window.innerHeight));
    }, Ls)), Fe && Fe.tall === p && Fe.still === P && Fe.count === s.length && Math.abs(Fe.top - b) < M / 4) return;
    Fe = { top: b, tall: p, still: P, count: s.length };
    const W = ee ? -1 : 1, ue = b + M / 2 + Ye * Ci * W, [_e, Xe] = ee ? [Oi, Li] : [Li, Oi], nt = kn(s, ue - M * (0.5 + _e), ue + M * (0.5 + Xe));
    if (!nt) return d.want([]);
    const ht = [];
    for (let Yt = nt[0]; Yt <= nt[1]; Yt++) {
      const Cn = s[Yt], Yn = (Cn.top + Cn.height / 2 - ue) * W;
      ht.push({ row: Cn, away: Yn < 0 ? -Yn * 2 : Yn });
    }
    ht.sort((Yt, Cn) => Yt.away - Cn.away);
    const Rt = [];
    for (const { row: Yt } of ht)
      for (const { index: Cn, w: Yn } of Ir(Yt, a, j, f))
        (ol(Math.max(Yn, Yt.height) * devicePixelRatio) || P && Rt.length < Am) && Rt.push(a[Cn].s);
    d.want(Rt);
  }
  const ut = ({ y: b, s: M }) => `translateY(${b.toFixed(2)}px) scale(${M.toFixed(4)})`;
  let st = 0;
  function St(b = ke()) {
    if (clearTimeout(st), st = 0, f === "plain" || !L) return;
    const M = window.innerHeight, P = b - M / 2, F = kn(s, P, P + M * 2);
    if (F)
      for (let W = s[F[0]].from; W < s[F[1]].to; W++) {
        const ue = sn.get(l.get(W));
        if (!ue || ue.asked || (ue.asked = !0, !ue.frames.length)) continue;
        const _e = l.get(W).classList.contains("backed");
        Me(ue, Ye === 0 && !ue.kept && !_e && O.has(W));
      }
  }
  let Re = 0, Qe = 0, Ye = 0;
  function ft(b) {
    Ye < Lo ? (St(b), ze(b)) : (d || ze(b), clearTimeout(st), st = setTimeout(() => {
      Ye = 0, St(), ze();
    }, Ls));
  }
  function $e(b, M, P, F, W, ue) {
    let _e = l.get(b);
    const Xe = a[b];
    if (!_e) {
      const nt = al(f, Xe);
      _e = ne(nt.length > 0), _e.dataset.index = String(b);
      const ht = sn.get(_e).img;
      Ae(_e, Xe, nt, F, W), ht.fetchPriority = ue ? "high" : "low", _e.classList.remove("loaded", "missing"), ht.src = sl(Xe.s);
      const Rt = d?.has(Xe.s) ?? !1;
      _e.classList.toggle("backed", Rt);
      const Yt = we(Xe, sn.get(_e)) ? De.get(Xe.s) : null;
      Yt && !Yt.img.isConnected && Yt.edge >= na(Math.max(F, W) * devicePixelRatio) && (sn.get(_e).edge = Yt.edge, Ce(sn.get(_e), Xe.s, Yt.img)), Rt || u.push(b), r.fill && r.fill(_e, Xe), _e.isConnected || e.appendChild(_e), l.set(b, _e);
    }
    sn.get(_e).y = P, _e.style.width = F + "px", _e.style.height = W + "px", _e.style.transform = "translate(" + M + "px," + P + "px)";
  }
  function We(b) {
    return b.tint === void 0 && (b.tint = b.th ? r.average(b.th) : null), b.tint;
  }
  function _t(b, M) {
    M.th && (M.url === void 0 && (M.url = r.thumbHash(M.th)), M.url && (sn.get(b).photo.style.backgroundImage = "url(" + M.url + ")"));
  }
  function zt() {
    C = 0;
    const b = performance.now() + ym, M = [];
    for (const F of u) {
      const W = l.get(F);
      W && !W.classList.contains("loaded") && M.push(F);
    }
    M.sort((F, W) => Number(O.has(W)) - Number(O.has(F)));
    let P = 0;
    for (; P < M.length && performance.now() < b; ) {
      const F = M[P++];
      _t(l.get(F), a[F]);
    }
    u.length = 0;
    for (const F of M.slice(P)) u.push(F);
    u.length && (C = requestAnimationFrame(zt));
  }
  const Ct = /* @__PURE__ */ new Map(), U = [];
  let X = "";
  function ge(b, M) {
    const P = o.length ? kn(o, b - M, b + M * 2) : null, F = P ? P.join() : "";
    if (F !== X) {
      X = F;
      for (const [W, ue] of Ct)
        P && W >= P[0] && W <= P[1] || (Ct.delete(W), ue.remove(), U.push(ue));
      for (let W = P?.[0] ?? 0; P && W <= P[1]; W++) {
        if (Ct.has(W)) continue;
        const ue = o[W], _e = U.pop() ?? r.makeHead();
        _e.dataset.head = String(W), Ie(_e, ue), e.appendChild(_e), Ct.set(W, _e);
      }
    }
  }
  function Ie(b, M) {
    b.style.width = M.w + "px", b.style.height = M.height + "px", b.style.transform = "translate(" + M.x + "px," + M.top + "px)", r.fillHead(b, M, at(M.at));
  }
  function rt() {
    for (const b of Ct.values())
      b.remove(), U.push(b);
    Ct.clear(), o.length = 0, X = "";
  }
  function at(b) {
    const M = Or(a, b, g);
    let P = b + 1;
    for (; P < a.length && Or(a, P, g) === M; ) P++;
    return a.slice(b, P);
  }
  let Ve = 0;
  const O = /* @__PURE__ */ new Set();
  let ve = 0, Ee = 0;
  function Z(b, M, P) {
    cancelAnimationFrame(ve), ve = 0;
    const F = P || !d ? 1 / 0 : performance.now() + bm, W = s[b[0]].from, ue = s[b[1]].to, _e = [];
    for (const Pt of l.keys()) (Pt < W || Pt >= ue) && _e.push(Pt);
    const Xe = [];
    for (let Pt = b[0]; Pt <= b[1]; Pt++) Xe.push(Pt);
    const nt = window.innerHeight, ht = (Pt) => Pt.top < M + nt && Pt.top + Pt.height > M, Rt = (Pt) => ht(Pt) ? 0 : Pt.top < M === ee ? 1 : 2;
    Xe.sort((Pt, fn) => Rt(s[Pt]) - Rt(s[fn]) || (ee ? fn - Pt : Pt - fn)), O.clear();
    for (const Pt of Xe) {
      if (!ht(s[Pt])) break;
      for (let fn = s[Pt].from; fn < s[Pt].to; fn++) O.add(fn);
    }
    let Yt = !1, Cn = 0;
    const Yn = !H(M, nt);
    for (const Pt of Xe) {
      const fn = s[Pt];
      if (!(l.has(fn.from) && l.has(fn.to - 1))) {
        if (!(Yn && ht(fn)) && F < 1 / 0 && (Yt = Cn++ >= _m || performance.now() > F))
          break;
        for (let Za = fn.from; Za < fn.to && _e.length; Za++) {
          const As = _e.pop();
          me(As, l.get(As), !0);
        }
        de(fn, ht(fn));
      }
    }
    for (const Pt of c) Pt.remove();
    for (i.push(...c.splice(0)); _e.length && !(Yt ||= performance.now() > F); ) {
      const Pt = _e.pop();
      me(Pt, l.get(Pt));
    }
    Yt && (ve = requestAnimationFrame(() => fe())), u.length && !C && (C = requestAnimationFrame(zt));
  }
  function de(b, M) {
    for (const P of Ir(b, a, j, f))
      $e(P.index, P.x, b.top + P.dy, P.w, b.height - P.dy, M);
  }
  function fe(b = !1) {
    if (!L || be) return;
    const M = window.innerHeight, P = window.scrollY, F = P - e.offsetTop, W = performance.now();
    if (P !== Re) {
      ee = P > 0 && P < Re;
      const ht = Math.max(1, W - Qe);
      Ye += (Math.abs(P - Re) / ht - Ye) * (1 - Math.exp(-ht / km)), Re = $ = P, Qe = W;
    } else W - Qe >= Ls && (Ye = 0);
    d?.paint({
      rows: s,
      items: a,
      width: j,
      look: f,
      top: F,
      upward: ee,
      vh: M,
      whole: x,
      between: (ht, Rt) => kn(s, ht, Rt)
    }), ot(F, M), ge(F, M);
    const ue = H(F, M), _e = ue ? Ai : ee ? Oo : Ri, Xe = ue ? Ai : ee ? Ri : Oo, nt = kn(s, F - M * _e, F + M * (1 + Xe));
    if (nt) {
      if (P !== Ve && (Ve = P, it = ee ? Math.max(0, s[nt[0]].from - mm) : s[nt[0]].from), clearTimeout(Ee), !b && Ye >= Lo && ue) {
        clearTimeout(st), Ee = setTimeout(fe, Ls);
        return;
      }
      Z(nt, F, b), ft(F);
    }
  }
  function H(b, M) {
    const P = d && kn(s, b, b + M);
    if (!P) return !1;
    const F = s[P[0]].from, W = s[P[1]].to;
    let ue = 0;
    for (let _e = F; _e < W; _e++) d.has(a[_e].s) || ue++;
    return ue <= (W - F) * 0.1;
  }
  function ie(b = ke()) {
    return j <= 0 || !L ? !1 : x - (b + window.innerHeight) < Ei;
  }
  function Be() {
    return r.readAhead && L && j > 0 && !z && a.length < pm;
  }
  function Ke() {
    Be() ? Oe(!0) : d ? d.load() : Ge();
  }
  function Ge() {
    for (let b = 0; b < Ti; b++) Bt();
  }
  let Le = Promise.resolve();
  function Oe(b = !1) {
    return Y || z || he || (Y = !0, Le = He(b)), Le;
  }
  function qe(b) {
    typeof b.stacks == "number" ? (R = b.stacks, T = typeof b.total == "number" ? b.total : null, N = b.stacked ?? null) : typeof b.total == "number" && (R = b.total);
  }
  async function He(b) {
    const M = D;
    let P = !1;
    G({ loading: !b, count: a.length, exhausted: z, total: R, tiles: T, stacked: N });
    try {
      do {
        const F = await r.fetchPage(S);
        if (M !== D) return;
        for (const W of F.photos) a.push(W);
        S = F.next, z = S === null, qe(F), ae(z), d?.spoil(), fe(), d?.load(), G({ loading: !b, count: a.length, exhausted: z, total: R, tiles: T, stacked: N });
      } while (!z && ie());
    } catch (F) {
      P = !0, M === D && G({ error: String(F) });
    } finally {
      M === D && (Y = !1, G({ loading: !1, count: a.length, exhausted: z, total: R, tiles: T, stacked: N }), P || Ke());
    }
  }
  const lt = /* @__PURE__ */ new Set();
  let vt = 0, it = 0;
  function gt(b) {
    for (let M = 0; M < a.length; M++) {
      it >= a.length && (it = 0);
      const P = b(a[it]);
      if (P) return P;
      it++;
    }
    return null;
  }
  const jt = () => gt(({ s: b }) => lt.has(b) || d?.has(b) ? null : b);
  function Jt(b) {
    const M = /* @__PURE__ */ new Set(), P = ({ s: ue }) => !M.has(ue) && !d.asked(ue), F = (ue) => P(ue) ? ue.s : null, W = (ue) => al(f, ue).find(P)?.s;
    for (const ue of [F, W])
      for (let _e; M.size < b && (_e = gt(ue)); ) M.add(_e);
    return [...M];
  }
  async function Bt() {
    if (!r.readAhead || r.sparing || vt >= Ti) return;
    vt++;
    let b = 0;
    for (let M; L && !Y && b < 3 && (M = jt()) !== null; ) {
      lt.add(M);
      try {
        await (await fetch(sl(M), { priority: "low" })).arrayBuffer(), b = 0;
      } catch {
        b++, lt.delete(M), await new Promise((P) => setTimeout(P, 1e3));
      }
    }
    vt--;
  }
  let Gt = 0;
  function ce() {
    L && ($ = window.scrollY, !Gt && (Gt = requestAnimationFrame(() => {
      Gt = 0;
      const b = ke();
      fe(), Ht && pa(), ie(b) && Oe();
    })));
  }
  let Te = null;
  function Ue() {
    const b = kn(s, ke(), ke() + window.innerHeight), M = [];
    if (b)
      for (const P of s.slice(b[0], b[1] + 1))
        for (let F = P.from; F < P.to; F++)
          M.push({ id: a[F].id, at: F, offset: P.top - ke() });
    return M;
  }
  function bt() {
    if (Te?.y === window.scrollY) return [Te.anchor];
    const b = Ue(), M = b.filter((P) => P.offset >= e.offsetTop);
    return M.length ? M : b;
  }
  function Ut(b, M = null) {
    Jr(), qt = Fe = null;
    const P = M ?? Ue();
    for (const [_e, Xe] of Array.from(l)) me(_e, Xe);
    s.length = 0, rt(), u.length = 0, v = 0, x = 0, d?.spoil();
    const F = P.find((_e) => _e.offset >= e.offsetTop) ?? P[0];
    let W = Te && Te.y === window.scrollY ? Te.anchor : F;
    if (b) {
      b();
      const _e = new Map(a.flatMap((nt, ht) => (nt.m ?? [nt]).map((Rt) => [Rt.id, ht]))), Xe = P.filter((nt) => _e.has(nt.id)).map((nt) => ({ ...nt, at: _e.get(nt.id), by: Math.abs(_e.get(nt.id) - nt.at) }));
      W = Xe.reduce((nt, ht) => ht.by < nt.by ? ht : nt, Xe[0]);
    }
    ae(z);
    const ue = W && s.find((_e) => _e.to > W.at);
    ue && window.scrollY > 0 ? (window.scrollTo(0, ue.top + e.offsetTop - W.offset), Te = { anchor: W, y: window.scrollY }) : Te = null, fe(!0), r.laid?.(), ie() && Oe();
  }
  let be = null, qt = null;
  const Vt = () => L && d !== null && H(ke(), window.innerHeight);
  function Pn(b, M) {
    const P = b.rows.find((F) => F.to > M.at) ?? b.rows[b.rows.length - 1];
    return b.middle = M.at < 0 ? 0 : P.top + P.height / 2, b;
  }
  function Hn(b) {
    const M = -Fn(b), P = kn(b.rows, M, M + window.innerHeight) ?? [0, 0], { from: F } = b.rows[P[0]], { to: W } = b.rows[P[1]];
    return (ue) => U1(tr(ue).rows, F, W);
  }
  function tr(b) {
    let M = be.views.get(b);
    if (M) return M;
    M = b === be.began ? { rows: s, packed: v } : { rows: [] }, M.packed ??= rl(M.rows, a, 0, j, z, f, g, w, b);
    const P = M.rows[M.rows.length - 1];
    return Object.assign(M, { size: b, items: a, width: j, look: f, whole: P.top + P.height + nn }), be.views.set(b, Pn(M, be.anchor)), M;
  }
  function mn() {
    const b = window.scrollY;
    if (!be && qt?.y === b) return qt.anchor;
    if (b <= 0) return { at: -1, y: e.offsetTop };
    const M = (e.offsetTop + window.innerHeight) / 2, [P] = kn(s, ke() + M, ke() + M), F = (ue) => Math.abs(ue.x + ue.w / 2 - j / 2), { index: W } = Ir(s[P], a, j, f).reduce((ue, _e) => F(_e) < F(ue) ? _e : ue);
    return { at: W, y: s[P].top + s[P].height / 2 - ke() };
  }
  function _n(b) {
    const M = performance.now();
    if (!be) {
      const P = mn(), F = e.offsetTop;
      be = {
        began: p,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: P,
        size: p,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: M,
        head: F,
        foot: document.documentElement.scrollHeight - F - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Zr)
      }, be.a = tr(p), clearTimeout(Ee), clearTimeout(st), cancelAnimationFrame(ve);
    }
    be.dragged = M - be.since < zi, be.since = M, _ = b, p = Aa(b);
  }
  const Fn = (b) => H1({
    middle: b.middle,
    y: be.anchor.y,
    whole: b.whole,
    head: be.head,
    foot: z ? be.foot : 1 / 0,
    vh: window.innerHeight
  });
  function dr(b) {
    const M = be.dragged && b - be.since < zi;
    let P = M ? _ : p;
    if (be.b && !M) {
      const { a: { size: F }, b: { size: W } } = be;
      if (P > Math.min(F, W) && P < Math.max(F, W)) {
        const ue = Hn(be.a);
        P = pi(ue(p), ue(F), ue(W)) < 0.5 ? F : W;
      }
    }
    for (Object.assign(be, B1(be, P, Math.min(40, b - be.then), M), { then: b }); ; ) {
      if (!be.b) {
        const { size: W, a: ue } = be;
        if (W === ue.size) return 0;
        const _e = W > ue.size ? Math.max(W, P) : Math.min(W, P), Xe = gi(ue.size, _e, M ? Hn(ue) : null);
        if (Xe === null) return 0;
        be.b = tr(Xe);
      }
      const F = pi(be.size, be.a.size, be.b.size);
      if (F > 0 && F < 1) return F;
      F >= 1 && (be.a = be.b), be.b = null;
    }
  }
  function Zr() {
    const b = performance.now(), M = window.innerHeight, P = window.scrollY;
    if (Math.abs(P - be.y) > M) {
      be.anchor = mn();
      for (const Rt of be.views.values()) Pn(Rt, be.anchor);
      be.near = be.ahead = null;
    } else P !== be.y && (be.anchor = { ...be.anchor, y: be.anchor.y - (P - be.y) });
    be.y = P;
    const F = dr(b), { a: W } = be, ue = be.b ?? W, _e = [W, ue].map(Fn), Xe = (Rt) => Rt?.a === W && Rt.b === ue && Rt.spans.every(([Yt, Cn], Yn) => -_e[Yn] >= Yt && M - _e[Yn] <= Cn);
    Xe(be.near) ? be.b && nr(M) : (be.near = Xe(be.ahead) ? be.ahead : va(W, ue, M), be.ahead = null, Ba(be.near, M), zn());
    const { near: nt } = be, ht = P - be.head;
    e.classList.add("zooming"), d.glide(nt, _e.map((Rt, Yt) => Rt + nt.down[Yt]), F, { width: j, top: ht, vh: M }), vo(_e, F, ht), !be.b && be.size === p && b - be.since > Mm ? xs() : be.frame = requestAnimationFrame(Zr);
  }
  function va(b, M, P) {
    const F = P * 0.4, W = [b, M].map(Fn).map((Xe) => [-Xe - F, P - Xe + F]), ue = Y1(b, M, W[0], W[1]), _e = kr(M, 1, ue);
    return b !== M && _e.push(...kr(b, 0, ue)), { a: b, b: M, near: ue, items: a, look: f, down: W.map(([Xe]) => Xe), spans: W, signs: _e };
  }
  function Ba(b, M) {
    const [{ down: P }, F] = [b, M / 2 + M * 0.4], W = [];
    for (const { index: ue, a: _e, b: Xe } of b.near)
      ol(Math.max(_e.w, _e.h, Xe.w, Xe.h) * devicePixelRatio) && W.push({ s: a[ue].s, away: Math.abs(Xe.y + Xe.h / 2 - P[1] - F) });
    Fe = null, d.want(W.sort((ue, _e) => ue.away - _e.away).map(({ s: ue }) => ue));
  }
  function nr(b) {
    if (be.ahead) return;
    const { a: M, b: P } = be, F = P.size > M.size ? 1 / 0 : 0;
    let W = !1;
    const ue = Hn(P), _e = gi(P.size, F, (Xe) => be.views.has(Xe) ? ue(Xe) : W ? F : (W = !0, ue(Xe)));
    _e !== null && !W && (be.ahead = va(P, tr(_e), b));
  }
  function zn() {
    for (const { el: b } of be.signs) b.remove();
    be.signs = be.near.signs, e.append(...be.signs.map(({ el: b }) => b));
  }
  function kr(b, M, P) {
    const F = /* @__PURE__ */ new Map();
    for (const nt of P)
      (M ? nt.only >= 0 : nt.only < 0) && F.set(nt.index, nt);
    const W = [];
    if (!F.size) return W;
    const ue = Math.max(...F.keys()), _e = Math.min(...F.keys()), Xe = b.rows.filter((nt) => nt.to > _e && nt.from <= ue);
    for (const nt of Xe.flatMap((ht) => To(ht, a, j, f))) {
      const ht = F.get(nt.at);
      if (!ht) continue;
      const Rt = r.makeHead();
      Rt.classList.add("adrift"), Ie(Rt, nt);
      const Yt = M ? ht.b : ht.a;
      W.push({ el: Rt, box: ht, right: nt.x - Yt.x, down: nt.top - Yt.top });
    }
    return W;
  }
  function vo(b, M, P) {
    for (const { el: F, box: W, right: ue, down: _e } of be.signs) {
      const Xe = W.a.top + b[0], nt = W.a.x + (W.b.x - W.a.x) * M + ue, ht = Xe + (W.b.top + b[1] - Xe) * M + _e + P;
      F.style.transform = "translate(" + nt.toFixed(2) + "px," + ht.toFixed(2) + "px)", W.only && (F.style.opacity = q1(W.only, M).toFixed(3));
    }
  }
  function Jr() {
    if (be) {
      cancelAnimationFrame(be.frame);
      for (const { el: b } of be.signs) b.remove();
      be = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function xs() {
    const { a: b, anchor: M } = be, P = Math.round(be.head - Fn(b));
    if (Jr(), b.rows !== s) {
      for (const [F, W] of Array.from(l)) me(F, W);
      rt(), u.length = 0, s.length = 0;
      for (const F of b.rows) {
        s.push(F);
        for (const W of To(F, a, j, f)) o.push(W);
      }
      v = b.packed, x = b.whole, ae(z);
    }
    if (Te = null, !L) {
      $ = P;
      return;
    }
    window.scrollY !== P && window.scrollTo(0, P), Re = $ = window.scrollY, Qe = performance.now(), Ye = 0, qt = { anchor: M, y: window.scrollY }, fe(), r.laid?.(), ie() && Oe();
  }
  function qr() {
    be && (be.a = tr(p), xs());
  }
  async function go() {
    const b = ++D;
    Y = !0, G({ loading: !0 });
    const M = () => {
      if (!r.readAhead) return a.length;
      const Xe = kn(s, ke(), ke() + window.innerHeight * (1 + Oo));
      return Xe ? s[Xe[1]].to : 0;
    }, P = [], F = /* @__PURE__ */ new Map(), W = () => {
      if (!he || window.scrollY <= 0) return P.length >= M();
      const Xe = bt(), nt = Xe.filter((ht) => F.has(ht.id)).map((ht) => F.get(ht.id));
      return nt.length * 2 > Xe.length && P.length >= Math.max(...nt) + 2 * Ue().length;
    };
    let ue = null, _e = !1;
    try {
      do {
        const nt = await r.fetchPage(ue);
        if (b !== D) return;
        for (const ht of nt.photos) {
          if (he) for (const Rt of ht.m ?? [ht]) F.set(Rt.id, P.length);
          P.push(ht);
        }
        ue = nt.next, qe(nt);
      } while (ue !== null && !W());
      const Xe = he ? bt() : null;
      he = !1, Y = !1, S = ue, z = ue === null, Ut(() => {
        a.length = 0;
        for (const nt of P) a.push(nt);
      }, Xe);
    } catch (Xe) {
      _e = !0, b === D && G({ error: String(Xe) });
    } finally {
      b === D && (_e && (Y = !1), G({ loading: !1, count: a.length, exhausted: z, total: R, tiles: T, stacked: N }), _e || Ke());
    }
  }
  function ks() {
    if (!L) return;
    const b = e.clientWidth;
    b === j || b <= 0 || (j = b, Ut());
  }
  let Ss = !1, Ht = null, fr = 0, yn = null, Sr = !1;
  function ga(b, M) {
    const P = e.getBoundingClientRect();
    return { x: b - P.left, y: M - P.top };
  }
  function qa(b) {
    yn || (yn = document.createElement("div"), yn.className = "marquee", e.appendChild(yn)), yn.hidden = !1, yn.style.width = b.right - b.left + "px", yn.style.height = b.bottom - b.top + "px", yn.style.transform = "translate(" + b.left + "px," + b.top + "px)";
  }
  function pa() {
    if (!Ht) return;
    const { x: b, y: M } = ga(Ht.cx, Ht.cy);
    if (!Ht.live) {
      if (Math.abs(b - Ht.ax) < Pi && Math.abs(M - Ht.ay) < Pi) return;
      Ht.live = !0, r.sweepStart(Ht.index === null ? null : a[Ht.index], Ht.index);
    }
    const P = {
      left: Math.min(Ht.ax, b),
      right: Math.max(Ht.ax, b),
      top: Math.min(Ht.ay, M),
      bottom: Math.max(Ht.ay, M)
    };
    qa(P), r.sweepMove(Ao(s, a, j, P, f).map((F) => a[F]));
  }
  function ma(b) {
    if (qr(), Sr = !1, !Ss || b.button !== 0 || b.shiftKey) return;
    const { x: M, y: P } = ga(b.clientX, b.clientY), W = Ao(s, a, j, { left: M, top: P, right: M, bottom: P }, f);
    Ht = {
      ax: M,
      ay: P,
      cx: b.clientX,
      cy: b.clientY,
      index: W.length ? W[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ha), window.addEventListener("pointerup", Hr), window.addEventListener("pointercancel", Hr);
  }
  function Ha(b) {
    Ht && (Ht.cx = b.clientX, Ht.cy = b.clientY, !fr && (fr = requestAnimationFrame(() => {
      fr = 0, pa();
    })));
  }
  function Hr(b) {
    if (!Ht) return;
    window.removeEventListener("pointermove", Ha), window.removeEventListener("pointerup", Hr), window.removeEventListener("pointercancel", Hr), cancelAnimationFrame(fr), fr = 0, Ht.cx = b.clientX, Ht.cy = b.clientY, pa();
    const M = Ht.live;
    Ht = null, yn && (yn.hidden = !0), M && (Sr = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", ma);
  function Ms(b) {
    const M = b.target.closest(".tile");
    if (M || !d) return M;
    const { x: P, y: F } = ga(b.clientX, b.clientY), [W] = Ao(s, a, j, { left: P, top: F, right: P, bottom: F }, f);
    return W === void 0 ? null : (fe(!0), l.get(W) ?? null);
  }
  function Ya(b) {
    if (Sr) {
      Sr = !1;
      return;
    }
    const M = b.target.closest(".day");
    if (M) {
      r.head(o[Number(M.dataset.head)], b);
      return;
    }
    const P = Ms(b);
    if (!P || !e.contains(P)) return;
    const F = Number(P.dataset.index), W = a[F];
    W && r.activate && r.activate(W, b, P, F);
  }
  e.addEventListener("click", Ya);
  function Ua(b) {
    const M = sn.get(b.target.closest(".tile"));
    for (const P of M?.cards ?? []) P.classList.remove("prompt");
  }
  e.addEventListener("pointerover", Ua);
  function Es(b) {
    const M = r.menu && Ms(b);
    if (!M) return;
    const P = Number(M.dataset.index);
    a[P] && r.menu(a[P], b, M, P);
  }
  e.addEventListener("contextmenu", Es), window.addEventListener("scroll", ce, { passive: !0 });
  let Ka = 0;
  const Wa = new ResizeObserver(() => {
    clearTimeout(Ka), Ka = setTimeout(ks, 100);
  });
  Wa.observe(e);
  const Ts = new IntersectionObserver(
    (b) => {
      L && b.some((M) => M.isIntersecting) && Oe();
    },
    { rootMargin: "0px 0px " + Ei + "px 0px" }
  );
  Ts.observe(t);
  let Ga = 3, Xa = 0;
  function Va() {
    !r.readAhead || r.sparing || Ga-- <= 0 || (Fe = null, d = gm(e, {
      next: (b) => L ? Jt(b) : [],
      colour: We,
      arrived: () => {
        d.freshen() && fe();
      },
      idle: Ge,
      lost: () => {
        d = null, Jr(), Ut(), Ke(), Xa = setTimeout(() => {
          Va(), Ke();
        }, wm);
      }
    }));
  }
  return j = e.clientWidth, Oe(), Va(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(b = null, M = !1) {
      D++, Jr(), g = b, w = M, Y = !1, he = !1;
      for (const [P, F] of Array.from(l)) me(P, F);
      a.length = 0, s.length = 0, rt(), u.length = 0, v = 0, x = 0, Te = qt = null, S = null, R = null, T = null, N = null, z = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), fe(), Oe();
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
      for (const [b, M] of Ct) r.fillHead(M, o[b], at(o[b].at));
      if (r.fill)
        for (const [b, M] of l) r.fill(M, a[b]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(b, M = _, P = g, F = w) {
      const W = b === f && P === g && F === w;
      if (!(W && M === _)) {
        if (W && (be || Vt())) {
          _n(M);
          return;
        }
        f = b, _ = M, p = Aa(M), g = P, w = F, j = e.clientWidth, Ut(), Ke();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(b) {
      b !== L && (L = b, qr(), clearTimeout(st), b && (window.scrollTo(0, $), ks(), fe(!0), xe ? this.refresh() : ie() ? Oe() : Ke()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return xe = !L, xe ? Promise.resolve() : (Le = go(), Le);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return he = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(b) {
      return { item: a[b], tile: l.get(b) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(b) {
      const M = (F) => F.id === b || F.m?.some((W) => W.id === b);
      let P = 0;
      for (; ; ) {
        for (; P < a.length; P++) if (M(a[P])) return P;
        if (z) return -1;
        const F = a.length;
        if (await Oe(), a.length === F) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(b) {
      be && (qr(), fe(!0));
      const M = l.get(b);
      M && (M.classList.add("found"), setTimeout(() => M.classList.remove("found"), Sm));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(b) {
      for (qr(); b >= v && !z; ) {
        const W = v;
        if (await Oe(), v === W) break;
      }
      const M = s.find((W) => W.to > b);
      if (!M) return null;
      const P = Math.max(0, (window.innerHeight - M.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + M.top - P)), fe(!0);
      const F = l.get(b);
      return F ? { item: a[b], tile: F } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: qr,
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
      const M = D, P = Or(a, b, g);
      let F = b;
      for (; F > 0 && Or(a, F - 1, g) === P; ) F--;
      for (; ; ) {
        const W = at(F), ue = a.length;
        if (z || F + W.length < ue - Tl) return { from: F, day: P, items: W };
        if (await Oe(), M !== D || a.length === ue) return { from: b, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(b, M) {
      return a.slice(Math.min(b, M), Math.max(b, M) + 1);
    },
    destroy() {
      D++, L = !1, e.removeEventListener("click", Ya), e.removeEventListener("pointerover", Ua), e.removeEventListener("contextmenu", Es), clearTimeout(st), e.removeEventListener("pointerdown", ma), window.removeEventListener("pointermove", Ha), window.removeEventListener("pointerup", Hr), window.removeEventListener("pointercancel", Hr), window.removeEventListener("scroll", ce), Wa.disconnect(), Ts.disconnect(), clearTimeout(Ka), clearTimeout(Ee), clearTimeout(Xa), cancelAnimationFrame(ve), cancelAnimationFrame(C), Jr(), d?.destroy(), cancelAnimationFrame(fr), yn?.remove();
    }
  };
}
var Cm = /* @__PURE__ */ A('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Ni(e, t) {
  Tt(t, !0);
  let r = J(t, "key", 3, ""), a = J(t, "grouped", 3, ""), s = J(t, "total", 3, null), o = J(t, "triage", 3, !1), l = J(t, "look", 3, "plain"), i = J(t, "tall", 3, ja), c = J(t, "active", 3, !0), u = J(t, "dated", 3, null), d = J(t, "dates", 3, "above"), v = J(t, "excludedDirs", 19, () => []), f = J(t, "selecting", 3, !1), g = J(t, "selectedKeys", 19, () => []), w = J(t, "onActivate", 3, () => {
  }), _ = J(t, "onMenu", 3, null), p = J(t, "onDay", 3, () => {
  }), x = J(t, "onOverride", 3, async () => null), S = J(t, "onExcludeFolder", 3, () => {
  }), R = J(t, "onState", 3, () => {
  }), T = J(t, "onSweepStart", 3, () => {
  }), N = J(t, "onSweepMove", 3, () => {
  }), z = J(t, "onSweepEnd", 3, () => {
  }), Y = /* @__PURE__ */ te(null), j = /* @__PURE__ */ te(null), D = /* @__PURE__ */ te(null), C = null, G = "", L = "";
  const $ = /* @__PURE__ */ I(() => new Set(g())), ee = { null: "exclude", exclude: "include", include: "clear" };
  function xe(O) {
    const ve = O.toLowerCase().startsWith(La.toLowerCase()) ? O.slice(La.length + 1) : O;
    return ve.length > 64 ? "…" + ve.slice(-64) : ve;
  }
  function he(O) {
    const ve = document.createElement("div");
    ve.className = "tile-path", O.appendChild(ve);
    const Ee = document.createElement("button");
    Ee.className = "chip", Ee.type = "button", O.appendChild(Ee);
    const Z = document.createElement("button");
    Z.className = "dirchip", Z.type = "button", Z.textContent = "Exclude folder", O.appendChild(Z);
  }
  function ae(O, ve) {
    const Ee = O.querySelector(".tile-path");
    Ee && (Ee.textContent = ve.p ? xe(ve.p) : "");
    const Z = O.querySelector(".dirchip");
    if (Z) {
      const fe = Wc(ve.p ?? ""), H = fe !== "" && Ml(v(), fe);
      Z.hidden = fe === "", Z.disabled = H, Z.dataset.state = H ? "exclude" : "none", Z.title = H ? `Already excluded: ${fe}` : `Exclude everything in ${fe}, subfolders too`;
    }
    const de = O.querySelector(".chip");
    de && (de.dataset.state = ve.o || "none", de.textContent = ve.o === "exclude" ? "Excluded" : ve.o === "include" ? "Kept" : "Exclude this file", de.title = ve.o === "exclude" ? "You excluded this file. Click to keep it" : ve.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const le = /* @__PURE__ */ I(() => d() === "off" ? null : u()), pe = /* @__PURE__ */ I(() => d() === "beside"), ke = A1();
  let ne = !0, me = !1;
  function se() {
    if (ne && n(Y).clientWidth > 0) {
      const O = Aa(i());
      ke.update(C.itemsBetween(0, 1 / 0), n(Y).clientWidth, l(), me, n(le), n(pe), O), ne = !1;
    }
    return ke;
  }
  const Se = (O) => c() ? se().dayAt(O) : void 0;
  let Ae = /* @__PURE__ */ te(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function Me() {
    ne = !0, n(le) && requestIdleCallback(() => {
      n(Y) && n(le) && y(Ae, se() && me ? ke.months() : []);
    });
  }
  let ye = null;
  function De(O) {
    const ve = O.target.closest(".tile");
    if (!ve || O.ctrlKey || O.altKey || O.metaKey) return;
    const Ee = Number(ve.dataset.index);
    if (O.key === "Tab" && O.shiftKey) {
      n(D).tabIndex = -1, setTimeout(() => n(D).tabIndex = 0);
      return;
    }
    if (O.key === "Enter" || O.key === " " && f()) {
      O.preventDefault(), O.repeat || w()(C.at(Ee).item, ve, Ee, O.shiftKey);
      return;
    }
    const Z = se().step(Ee, O.key, window.innerHeight - n(Y).offsetTop, ye);
    Z && (O.preventDefault(), ye = Z.goal, Z.at !== Ee && Ne(Z.at));
  }
  async function Ne(O) {
    we(O), C.at(O).tile || await C.walkTo(O), C.focus(O);
  }
  function we(O) {
    const { top: ve, height: Ee, lead: Z } = ke.rowOf(O), de = ve - Z, fe = Ee + Z, H = f() ? 78 : 14, ie = de + fe + n(Y).offsetTop + H - window.innerHeight;
    window.scrollY > de ? window.scrollTo(0, de) : window.scrollY < ie && window.scrollTo(0, ie);
  }
  function ze() {
    C.finishZoom();
    const O = se().firstBelow(window.scrollY);
    O >= 0 && Ne(O);
  }
  function K(O) {
    const ve = O.target.closest(".tile"), Ee = ve && C.at(Number(ve.dataset.index)).item;
    if (!Ee) return;
    const Z = Ee.d ? Nr(Ee.d) : "No date";
    ve.setAttribute("role", "button"), ve.setAttribute("aria-label", Ee.n > 1 ? `${Z}, stack of ${Ee.n}` : Z);
  }
  function Ce() {
    n(D).tabIndex = 0, n(D).addEventListener("focus", ze), n(Y).addEventListener("keydown", De), n(Y).addEventListener("pointerdown", () => ye = null), n(Y).addEventListener("focusin", K);
  }
  function Je(O) {
    const ve = document.createElement("span");
    ve.className = "tick", O.appendChild(ve);
  }
  function ct(O, ve) {
    O.dataset.selected = n($).has(no(ve)) ? "on" : "off";
  }
  function et() {
    const O = document.createElement("div");
    O.className = "day", O.setAttribute("role", "heading"), O.setAttribute("aria-level", "2");
    const ve = document.createElement("button");
    ve.type = "button", ve.className = "day-name", ve.tabIndex = -1;
    const Ee = document.createElement("button");
    return Ee.type = "button", Ee.className = "day-all", Ee.tabIndex = -1, O.append(ve, Ee), O;
  }
  function Fe(O, ve, Ee, Z) {
    const de = mf(ve, Ee);
    O.replaceChildren(...["date", "weekday", "month", "year"].map((fe) => {
      const H = document.createElement("span");
      return H.className = fe, H.textContent = de[fe], H;
    })), O.classList.toggle("first", Ee), O.classList.toggle("leads", Z);
  }
  function tt(O, { day: ve, month: Ee, w: Z, beside: de, leads: fe }, H) {
    O.classList.toggle("beside", de === !0);
    const [ie, Be] = O.children;
    de ? Fe(ie, ve, Ee, fe) : ie.replaceChildren(..._f(ve, Ee, Z).flatMap(([Oe, qe], He) => {
      const lt = document.createElement("strong");
      return lt.textContent = Oe, [He ? " · " : "", lt, qe && " " + qe];
    }));
    const Ke = ve ? Nr(ve) : "No date";
    ie.title = f() || !ve ? "" : `See only ${Ke}`;
    const Ge = f() ? H.filter((Oe) => n($).has(no(Oe))).length : 0, Le = Ge ? Ge === H.length ? "all" : "some" : "none";
    Be.dataset.state = Le, Be.title = Le === "all" ? "Deselect the whole day" : "Select the whole day", Be.setAttribute("aria-label", `Select the whole day, ${Ke}`), Be.setAttribute("aria-pressed", Le === "some" ? "mixed" : String(Le === "all"));
  }
  wn(() => (C = zm(n(Y), n(j), {
    fetchPage: (O) => t.fetchPage(O),
    thumbHash: Hc,
    average: ih,
    readAhead: !o(),
    sparing: An,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? he : Je,
    fill: o() ? ae : ct,
    look: tn(() => l()),
    tall: tn(() => i()),
    order: tn(() => n(le)),
    beside: tn(() => n(pe)),
    makeHead: et,
    fillHead: tt,
    head: ({ day: O, at: ve }, Ee) => {
      Ee.target.closest(".day-all, .day-name") && p()(O, ve);
    },
    laid: Me,
    menu: _() ? (O, ve, Ee, Z) => {
      ve.preventDefault(), _()(O, Ee, Z, ve.clientX, ve.clientY);
    } : null,
    onState: (O) => {
      me = O.exhausted ?? me, Me(), R()(O);
    },
    sweepStart: (O, ve) => T()(O, ve),
    sweepMove: (O) => N()(O),
    sweepEnd: () => z()(),
    activate: async (O, ve, Ee, Z) => {
      if (ve.target.closest(".dirchip")) {
        S()(O);
        return;
      }
      if (!ve.target.closest(".chip")) {
        w()(O, Ee, Z, ve.shiftKey);
        return;
      }
      const de = ee[O.o ?? "null"];
      O.o = await x()(O, de), ae(Ee, O);
    }
  }), G = r(), L = a(), C.setSweeping(f()), C.setActive(c()), o() || Ce(), () => C?.destroy())), Lt(() => {
    C?.setSweeping(f());
  }), Lt(() => {
    const O = r(), ve = a(), Ee = s(), Z = c(), de = l(), fe = i(), H = n(le), ie = n(pe);
    C && (C.setActive(Z), Z && (ne = !0, O !== G ? (G = O, y(Ae, []), C.setLook(de, fe), C.reset(H, ie)) : (C.setLook(de, fe, H, ie), ve !== L && C.regroup()), L = ve, Ee !== null && C.setTotal(Ee)));
  });
  function ot() {
    C?.finishZoom();
  }
  function ut(O) {
    return C?.walkTo(O);
  }
  function st() {
    return C?.refresh();
  }
  function St(O) {
    return C?.at(O);
  }
  function Re(O) {
    C?.focus(O);
  }
  async function Qe(O) {
    return await C?.indexOf(O) ?? -1;
  }
  function Ye(O) {
    C?.flash(O);
  }
  function ft(O, ve) {
    return C?.itemsBetween(O, ve) ?? [];
  }
  async function $e(O) {
    return await C?.dayAround(O) ?? { from: O, day: null, items: [] };
  }
  let We = "";
  Lt(() => {
    const O = v().join(`
`);
    !C || O === We || (We = O, C.refill());
  });
  let _t = null, zt = !1;
  Lt(() => {
    const O = g(), ve = f();
    !C || O === _t && ve === zt || (_t = O, zt = ve, C.refill());
  });
  var Ct = {
    finishZoom: ot,
    walkTo: ut,
    refresh: st,
    tileAt: St,
    focusTile: Re,
    indexOf: Qe,
    flash: Ye,
    itemsBetween: ft,
    dayAround: $e
  }, U = Cm();
  Ft("resize", un, () => ne = !0);
  var X = Ze(U);
  {
    var ge = (O) => {
      {
        let ve = /* @__PURE__ */ I(() => !c());
        L1(O, {
          dayAt: Se,
          get months() {
            return n(Ae);
          },
          get hidden() {
            return n(ve);
          }
        });
      }
    };
    Q(X, (O) => {
      n(le) && O(ge);
    });
  }
  var Ie = m(X, 2);
  Sn(Ie, (O) => y(D, O), () => n(D));
  var rt = m(Ie, 2);
  let at;
  var Ve = h(rt);
  return Sn(Ve, (O) => y(j, O), () => n(j)), Sn(rt, (O) => y(Y, O), () => n(Y)), q(() => {
    oe(Ie, "hidden", !c()), at = je(rt, 1, "canvas", null, at, { selecting: f() }), oe(rt, "hidden", !c());
  }), k(e, U), At(Ct);
}
const uu = "photos.stack", Ii = { on: !0, level: null };
function Om(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Ii };
  }
  return t === null || typeof t != "object" ? { ...Ii } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Lm() {
  return Om(localStorage.getItem(uu));
}
function Di({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(uu, JSON.stringify(r)), r;
}
function Nm(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function Fi(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Im = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Dm = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), Fm = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), jm = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Bm = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), qm = /* @__PURE__ */ A('<button type="button" class="pick svelte-1v3p82v"> </button>'), Hm = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), Ym = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Um = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Km(e, t) {
  Tt(t, !0);
  let r = J(t, "rows", 19, () => []), a = J(t, "rules", 19, () => []), s = J(t, "root", 3, null), o = J(t, "picked", 3, null), l = J(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ I(() => t.screen.rule !== !1);
  function c(w) {
    const _ = t.screen.id === 0 && a().find((p) => p.predicate === w.key)?.term;
    return _ ? Qs(_) : t.screen.label ? t.screen.label(w) : w.key;
  }
  const u = /* @__PURE__ */ I(() => new Map(r().map((w) => [
    w.key,
    t.screen.rule === !1 ? null : Gc(a(), t.screen.toRule(w, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Jn(), f = Ze(v);
  {
    var g = (w) => {
      var _ = Um(), p = h(_), x = h(p), S = h(x);
      {
        var R = (D) => {
          var C = Im();
          k(D, C);
        };
        Q(S, (D) => {
          n(i) && D(R);
        });
      }
      var T = m(S), N = h(T), z = m(T, 3);
      {
        var Y = (D) => {
          var C = Dm(), G = h(C);
          q(() => B(G, t.screen.heading[1])), k(D, C);
        };
        Q(z, (D) => {
          t.screen.heading[1] && D(Y);
        });
      }
      var j = m(p);
      mt(j, 21, r, sr, (D, C, G) => {
        const L = /* @__PURE__ */ I(() => n(u).get(n(C).key));
        var $ = Ym();
        let ee;
        var xe = h($);
        {
          var he = (we) => {
            const ze = /* @__PURE__ */ I(() => l().has(n(C).key));
            var K = jm(), Ce = h(K);
            let Je;
            var ct = h(Ce);
            {
              var et = (Fe) => {
                var tt = Fm();
                k(Fe, tt);
              };
              Q(ct, (Fe) => {
                n(ze) && Fe(et);
              });
            }
            q(
              (Fe) => {
                Je = je(Ce, 1, "check svelte-1v3p82v", null, Je, { on: n(ze) }), oe(Ce, "aria-checked", n(ze)), oe(Ce, "aria-label", `Tick ${Fe ?? ""}`);
              },
              [() => c(n(C))]
            ), V("click", Ce, (Fe) => {
              Fe.stopPropagation(), t.oncheck(n(C), G, Fe.shiftKey);
            }), k(we, K);
          };
          Q(xe, (we) => {
            n(i) && we(he);
          });
        }
        var ae = m(xe), le = h(ae), pe = h(le);
        {
          var ke = (we) => {
            var ze = Bm(), K = h(ze);
            q(() => {
              oe(ze, "aria-label", d[n(L)]), oe(K, "d", n(L) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), k(we, ze);
          };
          Q(pe, (we) => {
            n(L) && we(ke);
          });
        }
        var ne = m(le, 2);
        {
          var me = (we) => {
            var ze = qm(), K = h(ze);
            q(
              (Ce) => {
                oe(ze, "aria-pressed", o() === n(C).key), B(K, Ce);
              },
              [() => c(n(C))]
            ), k(we, ze);
          }, se = (we) => {
            var ze = dn();
            q((K) => B(ze, K), [() => c(n(C))]), k(we, ze);
          };
          Q(ne, (we) => {
            t.screen.sheet !== !1 ? we(me) : we(se, -1);
          });
        }
        var Se = m(ae), Ae = h(Se), Me = m(Se), ye = h(Me), De = m(Me);
        {
          var Ne = (we) => {
            var ze = Hm(), K = h(ze);
            q(() => B(K, n(C).detail ?? "")), k(we, ze);
          };
          Q(De, (we) => {
            t.screen.heading[1] && we(Ne);
          });
        }
        q(
          (we, ze) => {
            ee = je($, 1, "svelte-1v3p82v", null, ee, {
              picked: o() === n(C).key,
              clickable: t.screen.sheet !== !1
            }), je(le, 1, `mark ${n(L) ?? "" ?? ""}`, "svelte-1v3p82v"), oe(le, "title", d[n(L)] ?? ""), B(Ae, we), B(ye, ze);
          },
          [() => wt(n(C).paths), () => qn(n(C).bytes)]
        ), V("click", $, () => t.onpick(n(C))), k(D, $);
      }), q(() => B(N, t.screen.heading[0] ?? "")), k(w, _);
    };
    Q(f, (w) => {
      r().length && w(g);
    });
  }
  k(e, v), At();
}
Nt(["click"]);
var Wm = /* @__PURE__ */ Dn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Gm = /* @__PURE__ */ A('<button class="menu svelte-1q6vvua"> </button>'), Xm = /* @__PURE__ */ A('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Vm = /* @__PURE__ */ A('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function ji(e, t) {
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
  wn(() => (c(), i));
  var u = Vm();
  let d;
  var v = h(u);
  {
    var f = (R) => {
      var T = Wm();
      k(R, T);
    };
    Q(v, (R) => {
      r() && R(f);
    });
  }
  var g = m(v, 2), w = h(g), _ = m(g, 2);
  {
    var p = (R) => {
      var T = Gm(), N = h(T);
      q(() => B(N, a().label)), V("click", T, () => {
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
      var T = Xm();
      V("click", T, () => s()()), k(R, T);
    };
    Q(x, (R) => {
      r() && R(S);
    });
  }
  rn(u, (R) => an?.(R)), q(() => {
    d = je(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), B(w, t.text);
  }), Ft("pointerenter", u, i), Ft("pointerleave", u, c), V("focusin", u, i), V("focusout", u, c), ur(1, u, () => Js, () => ({ duration: 180 })), ur(2, u, () => Js, () => ({ duration: 120 })), k(e, u), At();
}
Nt(["focusin", "focusout", "click"]);
var Zm = /* @__PURE__ */ Dn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Jm = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"><!></button>'), Qm = /* @__PURE__ */ A('<span class="twisty svelte-pucy57"></span>'), $m = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), e0 = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), t0 = /* @__PURE__ */ A('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), n0 = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), r0 = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), a0 = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), s0 = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), o0 = /* @__PURE__ */ A('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function l0(e, t) {
  Tt(t, !0);
  let r = J(t, "version", 3, 0), a = J(t, "excludedDirs", 19, () => []), s = J(t, "picked", 3, null), o = J(t, "busy", 3, !1), l = /* @__PURE__ */ te(Ot(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ te(Ot(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ te(Ot(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ te(Ot(/* @__PURE__ */ new Set()));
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
  Lt(() => {
    const x = r();
    if (x !== f) {
      f = x, n(i).has(t.root) || y(i, new Set(n(i)).add(t.root), !0);
      for (const S of n(i)) d(S);
    }
  });
  const g = /* @__PURE__ */ I(() => {
    const x = [], S = (z, Y, j, D, C, G) => {
      const L = n(l).get(z), $ = n(i).has(z);
      if (x.push({
        key: z,
        name: Y,
        depth: j,
        paths: D,
        bytes: C,
        deeper: G,
        expanded: $,
        here: L?.here ?? null,
        truncated: !!L?.truncated,
        loading: n(c).has(z),
        failed: n(u).has(z),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ml(a(), z)
      }), !(!$ || !L))
        for (const ee of L.children)
          S(ee.path, ee.name, j + 1, ee.paths, ee.bytes, ee.deeper);
    }, R = n(l).get(t.root), T = R ? R.children.reduce((z, Y) => z + Y.paths, 0) + R.here.paths : 0, N = R ? R.children.reduce((z, Y) => z + Y.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, T, N, !0), x;
  }), w = 8;
  var _ = o0(), p = m(h(_), 2);
  mt(p, 17, () => n(g), (x) => x.key, (x, S) => {
    var R = s0(), T = Ze(R);
    let N;
    var z = h(T);
    let Y;
    var j = m(z, 2);
    {
      var D = (Me) => {
        var ye = Jm(), De = h(ye);
        {
          var Ne = (ze) => {
            var K = dn("…");
            k(ze, K);
          }, we = (ze) => {
            var K = Zm(), Ce = h(K);
            q(() => oe(Ce, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(ze, K);
          };
          Q(De, (ze) => {
            n(S).loading ? ze(Ne) : ze(we, -1);
          });
        }
        q(() => {
          oe(ye, "aria-expanded", n(S).expanded), oe(ye, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), oe(ye, "title", n(S).expanded ? "Close" : "Open");
        }), V("click", ye, () => v(n(S).key)), k(Me, ye);
      }, C = (Me) => {
        var ye = Qm();
        k(Me, ye);
      };
      Q(j, (Me) => {
        n(S).deeper ? Me(D) : Me(C, -1);
      });
    }
    var G = m(j, 2);
    {
      var L = (Me) => {
        var ye = $m(), De = h(ye);
        q(() => B(De, n(S).key)), k(Me, ye);
      }, $ = (Me) => {
        var ye = e0(), De = h(ye);
        q(() => {
          oe(ye, "title", `Show the kept files in ${n(S).key ?? ""}`), B(De, n(S).name);
        }), V("click", ye, () => t.onpick(n(S))), k(Me, ye);
      };
      Q(G, (Me) => {
        n(S).depth === 0 ? Me(L) : Me($, -1);
      });
    }
    var ee = m(G, 2), xe = h(ee), he = m(ee, 2), ae = h(he), le = m(he, 2), pe = h(le);
    {
      var ke = (Me) => {
        var ye = t0();
        q(() => {
          ye.disabled = o() || n(S).excluded, oe(ye, "aria-label", `Exclude ${n(S).name ?? ""}`), oe(ye, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), V("click", ye, () => t.onexclude(n(S))), k(Me, ye);
      };
      Q(pe, (Me) => {
        n(S).depth > 0 && Me(ke);
      });
    }
    var ne = m(T, 2);
    {
      var me = (Me) => {
        var ye = n0();
        let De;
        q((Ne) => De = It(ye, "", De, Ne), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
          })
        ]), k(Me, ye);
      }, se = (Me) => {
        var ye = r0();
        let De;
        var Ne = h(ye);
        q(
          (we, ze, K) => {
            De = It(ye, "", De, we), B(Ne, `${ze ?? ""} files directly inside · ${K ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
            }),
            () => wt(n(S).here.paths),
            () => qn(n(S).here.bytes)
          ]
        ), k(Me, ye);
      };
      Q(ne, (Me) => {
        n(S).expanded && n(S).failed ? Me(me) : n(S).expanded && n(S).here && n(S).here.paths > 0 && Me(se, 1);
      });
    }
    var Se = m(ne, 2);
    {
      var Ae = (Me) => {
        var ye = a0();
        let De;
        q((Ne) => De = It(ye, "", De, Ne), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
          })
        ]), k(Me, ye);
      };
      Q(Se, (Me) => {
        n(S).truncated && Me(Ae);
      });
    }
    q(
      (Me, ye, De) => {
        N = je(T, 1, "row svelte-pucy57", null, N, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), Y = It(z, "", Y, Me), B(xe, ye), B(ae, De);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, w) * 11}px` }),
        () => wt(n(S).paths),
        () => qn(n(S).bytes)
      ]
    ), k(x, R);
  }), k(e, _), At();
}
Nt(["click"]);
var i0 = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), c0 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), u0 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), d0 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), f0 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), h0 = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), v0 = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), g0 = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function p0(e, t) {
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
  let i = /* @__PURE__ */ te(Ot(Mf())), c = /* @__PURE__ */ te(!0), u = /* @__PURE__ */ te(!1), d = /* @__PURE__ */ te(Ot(kl())), v = /* @__PURE__ */ te(Ot(window.innerWidth));
  const f = (L) => n(d) === "light" ? L.light : L.dark, g = (L) => L in ta ? ta : Cr, w = (L) => `rgba(${L.r}, ${L.g}, ${L.b}, ${L.a})`, _ = /* @__PURE__ */ I(() => JSON.stringify(n(i), null, 2));
  wn(() => {
    const L = localStorage.getItem(r);
    if (L)
      try {
        y(i, xo(JSON.parse(L)), !0);
        return;
      } catch {
      }
    wl();
  });
  function p(L) {
    y(i, xo({ ...n(i), ...L }), !0), localStorage.setItem(r, JSON.stringify(n(i))), y(u, !1);
  }
  function x(L) {
    y(i, xo(L), !0), localStorage.setItem(r, JSON.stringify(n(i))), y(u, !1);
  }
  function S(L) {
    p({ [L]: g(L)[L] });
  }
  function R() {
    y(d, Sl(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function T() {
    await navigator.clipboard.writeText(n(_)), y(u, !0);
  }
  var N = g0();
  let z;
  var Y = h(N), j = m(h(Y), 4), D = h(j), C = m(Y, 2);
  {
    var G = (L) => {
      var $ = v0();
      {
        const Je = (et, Fe = Et, tt = Et, ot = Et) => {
          var ut = i0();
          let st;
          q(() => {
            st = je(ut, 1, "undo svelte-1hh0fwb", null, st, { idle: !tt() }), oe(ut, "aria-label", `Reset ${Fe() ?? ""}`);
          }), V("click", ut, function(...St) {
            ot()?.apply(this, St);
          }), k(et, ut);
        };
        var ee = m(h($), 2);
        mt(ee, 17, () => a, sr, (et, Fe) => {
          var tt = u0(), ot = h(tt), ut = h(ot), st = m(ot, 2), St = h(st), Re = m(st, 2);
          mt(Re, 17, () => n(Fe).rows, sr, (Qe, Ye) => {
            var ft = /* @__PURE__ */ I(() => oa(n(Ye), 5));
            let $e = () => n(ft)[0], We = () => n(ft)[1], _t = () => n(ft)[2], zt = () => n(ft)[3], Ct = () => n(ft)[4];
            const U = /* @__PURE__ */ I(() => n(i)[$e()] !== g($e())[$e()]), X = /* @__PURE__ */ I(() => typeof zt() == "function" ? zt()(n(v)) : zt());
            var ge = c0();
            let Ie;
            var rt = h(ge), at = h(rt), Ve = m(rt, 2), O = m(Ve, 2), ve = m(O, 2);
            Je(ve, We, () => n(U), () => () => S($e())), q(() => {
              Ie = je(ge, 1, "row svelte-1hh0fwb", null, Ie, { moved: n(U) }), B(at, We()), oe(Ve, "min", _t()), oe(Ve, "max", n(X)), oe(Ve, "step", Ct()), oe(Ve, "aria-label", We()), zr(Ve, n(i)[$e()]), oe(O, "min", _t()), oe(O, "max", n(X)), oe(O, "step", Ct()), oe(O, "aria-label", `${We() ?? ""} value`), zr(O, n(i)[$e()]);
            }), V("input", Ve, (Ee) => p({ [$e()]: Number(Ee.currentTarget.value) })), V("input", O, (Ee) => p({ [$e()]: Number(Ee.currentTarget.value) })), k(Qe, ge);
          }), q(() => {
            B(ut, n(Fe).title), B(St, n(Fe).note);
          }), k(et, tt);
        });
        var xe = m(ee, 2), he = h(xe), ae = m(xe, 2), le = h(ae), pe = m(ae, 2);
        mt(pe, 17, () => Sf, sr, (et, Fe) => {
          const tt = /* @__PURE__ */ I(() => f(n(Fe))), ot = /* @__PURE__ */ I(() => n(i)[n(tt)]), ut = /* @__PURE__ */ I(() => n(Fe).base[n(tt)]);
          var st = f0(), St = h(st), Re = h(St), Qe = m(Re), Ye = h(Qe), ft = m(St, 2), $e = h(ft), We = m(ft, 2);
          mt(We, 17, () => o, sr, (U, X) => {
            var ge = /* @__PURE__ */ I(() => oa(n(X), 3));
            let Ie = () => n(ge)[0], rt = () => n(ge)[1], at = () => n(ge)[2];
            const Ve = /* @__PURE__ */ I(() => n(ot)[Ie()] !== n(ut)[Ie()]);
            var O = d0();
            let ve;
            var Ee = h(O), Z = h(Ee), de = m(Ee, 2), fe = m(de, 2), H = m(fe, 2);
            Je(H, rt, () => n(Ve), () => () => p({
              [n(tt)]: { ...n(ot), [Ie()]: n(ut)[Ie()] }
            })), q(() => {
              ve = je(O, 1, "row svelte-1hh0fwb", null, ve, { moved: n(Ve) }), B(Z, rt()), oe(de, "max", at()), oe(de, "step", at() === 1 ? 0.01 : 1), oe(de, "aria-label", `${n(d) ?? ""} ${s[n(Fe).dark].title ?? ""} ${rt() ?? ""}`), zr(de, n(ot)[Ie()]), oe(fe, "max", at()), oe(fe, "step", at() === 1 ? 0.01 : 1), oe(fe, "aria-label", `${n(d) ?? ""} ${s[n(Fe).dark].title ?? ""} ${rt() ?? ""} value`), zr(fe, n(ot)[Ie()]);
            }), V("input", de, (ie) => p({
              [n(tt)]: {
                ...n(ot),
                [Ie()]: Number(ie.currentTarget.value)
              }
            })), V("input", fe, (ie) => p({
              [n(tt)]: {
                ...n(ot),
                [Ie()]: Number(ie.currentTarget.value)
              }
            })), k(U, O);
          });
          var _t = m(We, 2);
          let zt;
          var Ct = h(_t);
          q(
            (U, X) => {
              B(Re, `${s[n(Fe).dark].title ?? ""} `), B(Ye, n(d)), B($e, s[n(Fe).dark].note), zt = It(_t, "", zt, U), B(Ct, X);
            },
            [
              () => ({ background: w(n(ot)) }),
              () => w(n(ot))
            ]
          ), k(et, st);
        });
        var ke = m(pe, 2), ne = m(h(ke), 4);
        let ct;
        var me = h(ne), se = h(me), Se = m(me, 2);
        Je(Se, () => "Blur at the edge", () => n(i).blurEdge !== ta.blurEdge, () => () => S("blurEdge"));
        var Ae = m(ke, 2), Me = m(h(Ae), 4);
        mt(Me, 21, () => l, sr, (et, Fe) => {
          var tt = /* @__PURE__ */ I(() => oa(n(Fe), 2));
          let ot = () => n(tt)[0], ut = () => n(tt)[1];
          var st = h0(), St = h(st), Re = h(St), Qe = m(St);
          q(() => {
            B(Re, ot()), B(Qe, ` — ${ut() ?? ""}`);
          }), k(et, st);
        });
        var ye = m(Ae, 2), De = m(h(ye), 4), Ne = h(De), we = m(Ne, 2), ze = m(we, 2), K = h(ze), Ce = m(De, 2);
        q(() => {
          B(he, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), B(le, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), ct = je(ne, 1, "row toggle svelte-1hh0fwb", null, ct, { moved: n(i).blurEdge !== ta.blurEdge }), rf(se, n(i).blurEdge), B(K, n(u) ? "Copied" : "Copy"), zr(Ce, n(_));
        }), V("click", ae, R), V("change", se, (et) => p({ blurEdge: et.currentTarget.checked })), V("click", Ne, () => x(Cr)), V("click", we, () => x(ta)), V("click", ze, T);
      }
      k(L, $);
    };
    Q(C, (L) => {
      n(c) && L(G);
    });
  }
  q(() => {
    z = je(N, 1, "tuner svelte-1hh0fwb", null, z, { folded: !n(c) }), oe(j, "title", n(c) ? "Fold away" : "Open"), B(D, n(c) ? "–" : "+");
  }), Cc("innerWidth", (L) => y(v, L, !0)), V("click", j, () => y(c, !n(c))), k(e, N), At();
}
Nt(["click", "input", "change"]);
function No(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var m0 = /* @__PURE__ */ A('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), _0 = /* @__PURE__ */ A('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), b0 = /* @__PURE__ */ A('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), w0 = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), y0 = /* @__PURE__ */ A("<h2> </h2>"), x0 = /* @__PURE__ */ A('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), k0 = /* @__PURE__ */ A('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), S0 = /* @__PURE__ */ A('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), M0 = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div>'), E0 = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">Loading…</div>'), T0 = /* @__PURE__ */ A("<!> <!> <!>", 1), A0 = /* @__PURE__ */ A('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), R0 = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), P0 = /* @__PURE__ */ A(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), z0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), C0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), O0 = /* @__PURE__ */ A('<div class="empty svelte-1n46o8q"><!></div>'), L0 = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), N0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), I0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), D0 = /* @__PURE__ */ A('<button class="svelte-1n46o8q">Add photos</button>'), F0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), j0 = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), B0 = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function q0(e, t) {
  Tt(t, !0);
  const r = location.pathname === "/tune", a = new gv("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ I(() => a.current ? yp : Hg);
  let o = /* @__PURE__ */ te("grid"), l = /* @__PURE__ */ te(0), i = /* @__PURE__ */ te(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ te(Ot([])), u = /* @__PURE__ */ te(null), d = /* @__PURE__ */ te(null), v = /* @__PURE__ */ te(Ot(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ te(null), g = /* @__PURE__ */ te(null), w = /* @__PURE__ */ te(null), _ = /* @__PURE__ */ te(null), p = /* @__PURE__ */ te(null), x = /* @__PURE__ */ te(!1), S = /* @__PURE__ */ te(!1), R = /* @__PURE__ */ te(!1), T = /* @__PURE__ */ te(!1), N = /* @__PURE__ */ te(Ot({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), z = /* @__PURE__ */ te(null), Y = /* @__PURE__ */ te(null), j = /* @__PURE__ */ te(null), D = /* @__PURE__ */ te(0), C = /* @__PURE__ */ te(null), G = /* @__PURE__ */ te(Ot({})), L = /* @__PURE__ */ te("newest");
  const $ = /* @__PURE__ */ I(() => n(L) === "newest" || n(L) === "oldest");
  let ee = /* @__PURE__ */ te(Ot(
    Dv()
    // how much each style counts in Best photos, remembered too
  ));
  const xe = /* @__PURE__ */ I(() => n(C)?.mix?.sorts.includes(n(L)) ? n(C).mix.groups : null);
  let he = /* @__PURE__ */ te(Ot(
    bf()
    // "above" their days, "beside" them, or "off"
  )), ae = /* @__PURE__ */ te(Ot(Lm())), le = /* @__PURE__ */ te(Ot(
    pg()
    // how large the photographs are drawn, remembered too
  )), pe = /* @__PURE__ */ te(null), ke = /* @__PURE__ */ te(null), ne = /* @__PURE__ */ te(null), me = /* @__PURE__ */ te(null), se = /* @__PURE__ */ te(Ot({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Se = /* @__PURE__ */ I(() => n(ne) ? n(me) : n(ke)), Ae = /* @__PURE__ */ I(() => n(ne) ? n(se) : n(N)), Me = /* @__PURE__ */ I(() => n(o) === "grid" && !n(ne) && n(N).total === null ? n(Y) : null);
  let ye = /* @__PURE__ */ te(null), De = /* @__PURE__ */ te(!1), Ne = /* @__PURE__ */ te(Ot([])), we = /* @__PURE__ */ te(null), ze = null;
  const K = /* @__PURE__ */ I(() => ei[n(l)]), Ce = /* @__PURE__ */ I(() => n(K).table !== !1), Je = /* @__PURE__ */ I(() => n(Ce) || n(K).tree === !0), ct = /* @__PURE__ */ I(() => n(K).sheet !== !1 && (n(d) !== null || !n(Je))), et = /* @__PURE__ */ I(() => ({
    sort: n(L),
    ...n(xe) && { mix: Nv(Lv(n(ee), n(xe))) },
    ...Object.fromEntries(Object.entries(n(G)).filter(([, E]) => E.length > 0))
  })), Fe = /* @__PURE__ */ I(() => ({ ...n(et), ...Fi(n(ae)) })), tt = /* @__PURE__ */ I(() => n(G).kind?.length ? { kind: n(G).kind } : {}), ot = /* @__PURE__ */ I(() => ({ sort: "oldest", day: n(ne)?.day, ...n(tt) })), ut = /* @__PURE__ */ I(() => ({ ...n(ot), ...Fi(n(ae)) })), st = /* @__PURE__ */ I(() => n(ae).on ? "deck" : "plain"), St = /* @__PURE__ */ I(() => n(Ne).map((E) => E.key)), Re = /* @__PURE__ */ I(() => M1(n(Ne))), Qe = /* @__PURE__ */ I(() => iu(n(ae)));
  Lt(() => {
    n(Qe), tn(() => {
      y(Ne, [], !0), n(
        j
        // it would bring back stacks that are gone
      )?.undo && y(j, null);
    });
  }), Lt(() => {
    n(Fe), tn(() => {
      y(we, null);
    });
  });
  const Ye = (E) => n(o) === "grid" ? `grid:${JSON.stringify(E)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, ft = /* @__PURE__ */ I(() => Ye(n(et))), $e = /* @__PURE__ */ I(() => Ye(n(Fe))), We = /* @__PURE__ */ I(() => n(K).rule === !1 || n(v).size === 0 ? [] : n(c).filter((E) => n(v).has(E.key)).map((E) => n(K).toRule(E, n(i))).filter((E) => E && Gc(n(g)?.rules ?? [], E) !== "exclude")), _t = /* @__PURE__ */ I(() => (n(g)?.rules ?? []).filter((E) => E.decision === "exclude" && E.term?.column === "dir_under").map((E) => String(E.term.value).replace(/[\\/]+$/, "").toLowerCase())), zt = df();
  function Ct(E, re = null) {
    const { text: Pe, again: dt, soon: kt } = Sp(E, An);
    if (An && re && dt && n(o) === "grid" && !n(ne) && n(N).total === null) {
      const Kt = String(E).includes("/api/") ? "Your photos did not load" : Pe;
      y(
        Y,
        {
          text: Kt,
          soon: kt,
          retries: new Set(n(Y)?.retries).add(re)
        },
        !0
      );
      return;
    }
    const Zt = new Set(n(z)?.retries);
    re && dt && Zt.add(re), y(z, { text: Pe, retries: Zt }, !0);
  }
  function U() {
    const { retries: E } = n(z);
    y(z, null);
    for (const re of E) re();
  }
  function X() {
    for (const E of n(Y).retries) E();
  }
  Lt(() => {
    if (!n(Me)?.soon) return;
    const E = setInterval(() => document.hidden || X(), 2e4);
    return () => clearInterval(E);
  });
  async function ge(E, re = null) {
    try {
      return n(z)?.retries.size || y(z, null), await E();
    } catch (Pe) {
      return Ct(Pe, re), null;
    }
  }
  function Ie(E, { undo: re = null } = {}) {
    y(j, { text: E, undo: re }, !0);
  }
  const rt = () => n(Se)?.refresh();
  async function at(E) {
    const re = await E;
    return n(z)?.retries.has(rt) && y(z, null), re;
  }
  function Ve({ error: E, ...re }) {
    return E && Ct(E, rt), re;
  }
  const O = Oc(
    () => {
      y(S, !0), ge(async () => {
        const E = n(d), re = E?.at === "end" || E?.at === void 0 ? void 0 : 0, { stale: Pe, value: dt } = await zt(() => Wt.counts(E, re));
        Pe || (y(g, dt, !0), y(w, E, !0));
      }).finally(() => {
        y(S, !1);
      });
    },
    220
  );
  async function ve() {
    y(_, "loading");
    const E = await ge(() => Wt.files());
    y(_, E, !0), y(x, !1), y(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Ee(E = !1) {
    if (n(o) !== "triage" || !n(Ce)) {
      y(c, [], !0);
      return;
    }
    y(T, !0);
    const re = n(K).name === "source_folder" && n(i) ? { root: n(i) } : {};
    E && (re.live = "1");
    const Pe = await ge(() => Wt.screen(n(K).name, re));
    y(c, Pe?.rows ?? [], !0), y(T, !1);
  }
  let Z = !1;
  Lt(() => {
    n(l), n(o), tn(() => {
      y(u, null), y(d, null), y(i, null), Be(), n(o) === "triage" && (Ee(), O.now(), Z || (Z = !0, ve()));
    });
  }), Lt(() => {
    n(i), tn(() => {
      n(o) === "triage" && (Be(), Ee());
    });
  });
  async function de() {
    await ge(
      async () => {
        y(C, await Wt.facets(), !0);
      },
      de
    );
  }
  wn(de), Lt(() => {
    if (!n(C)) return;
    const E = n(C).stacking?.levels ?? [];
    tn(() => {
      const re = Nm(n(ae), E);
      re !== n(ae) && y(ae, Di(re), !0);
    });
  });
  function fe(E, re) {
    y(G, { ...n(G), [E]: re }, !0);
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
  function ie(E, re, Pe) {
    const dt = new Set(n(v)), kt = !dt.has(E.key), Zt = Pe && n(f) !== null ? n(c).findIndex((pt) => pt.key === n(f)) : -1, [Kt, Dt] = Zt < 0 ? [re, re] : Zt < re ? [Zt, re] : [re, Zt];
    for (let pt = Kt; pt <= Dt; pt++)
      kt ? dt.add(n(c)[pt].key) : dt.delete(n(c)[pt].key);
    y(v, dt, !0), y(f, E.key, !0);
  }
  function Be() {
    y(v, /* @__PURE__ */ new Set(), !0), y(f, null);
  }
  function Ke(E) {
    y(d, E, !0), y(
      u,
      null
      // it no longer corresponds to a row
    ), O();
  }
  function Ge(E = !1) {
    y(d, null), y(u, null), E && y(i, null), O.now();
  }
  async function Le() {
    y(
      x,
      !0
      // the distinct-content number now says so on its face
    ), bd(D), await Ee(), O.now();
  }
  async function Oe() {
    if (!n(d)) return;
    y(R, !0);
    const E = n(d).at === "end" ? void 0 : 0, re = await ge(() => Wt.addRule(
      {
        column: n(d).column,
        op: n(d).op,
        value: n(d).value,
        decision: n(d).decision ?? "exclude",
        note: `screen ${n(K).id} ${n(K).title}`
      },
      E
    ));
    y(R, !1), re && (y(d, null), y(u, null), await Le());
  }
  async function qe() {
    const E = n(We);
    if (!E.length) {
      Be();
      return;
    }
    y(R, !0);
    for (const re of E)
      if (!await ge(() => Wt.addRule({
        column: re.column,
        op: re.op,
        value: re.value,
        decision: "exclude",
        note: `screen ${n(K).id} ${n(K).title}`
      }))) break;
    y(R, !1), Be(), y(d, null), y(u, null), await Le();
  }
  async function He(E) {
    if (!E || Ml(n(_t), E)) return;
    y(R, !0);
    const re = await ge(() => Wt.addRule({
      column: "dir_under",
      op: "=",
      value: E,
      decision: "exclude",
      note: `screen ${n(K).id} ${n(K).title}`
    }));
    y(R, !1), re && await Le();
  }
  const lt = (E) => He(Wc(E.p ?? "")), vt = (E) => He(E.key);
  async function it(E) {
    y(R, !0), await ge(() => Wt.deleteRule(E.id)), y(R, !1), await Le();
  }
  async function gt(E, re) {
    y(R, !0), await ge(() => Wt.moveRule(E.id, re)), y(R, !1), await Le();
  }
  async function jt() {
    await ge(async () => {
      y(C, await Wt.facets(), !0);
    });
  }
  async function Jt(E, re) {
    const Pe = await ge(() => Wt.override(E.s, re));
    return Pe ? (y(x, !0), O(), Pe.decision) : E.o ?? null;
  }
  async function Bt(E) {
    if (n(o) !== "grid") return Wt.page(n(d), E);
    const re = n($e), Pe = E ? 1e3 : 200, dt = await at(Wt.photos({ limit: Pe, ...n(Fe), ...E || {} }));
    return n(Ne).length && re === n($e) && y(Ne, k1(n(Ne), dt.photos.map(ya)), !0), dt;
  }
  const Gt = (E) => E.m ?? [{ id: E.id, s: E.s, w: E.w, h: E.h }];
  function ce(E, re, Pe, dt = !1) {
    if (n(o) === "grid") {
      if (n(De) && !n(ne)) {
        if (dt && n(we) !== null) {
          const kt = n(ke)?.itemsBetween(n(we), Pe) ?? [];
          y(Ne, Po(n(Ne), kt.map(ya), !Ue(E)), !0);
        } else
          y(Ne, vi(n(Ne), ya(E)), !0);
        y(we, Pe, !0);
        return;
      }
      Te(E, re, Pe);
      return;
    }
    ge(() => Wt.revealOrigin(E.id));
  }
  function Te(E, re, Pe) {
    y(
      pe,
      {
        name: E.k ?? null,
        frames: Gt(E),
        cover: E.id,
        origin: re && Rm(re),
        prints: re ? Pm(re) : /* @__PURE__ */ new Map(),
        at: Pe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Ue = (E) => n(Ne).some((re) => re.key === no(E));
  function bt(E, re) {
    ze = {
      from: n(Ne),
      adding: E === null || !Ue(E)
    }, re !== null && y(we, re, !0);
  }
  function Ut(E) {
    y(Ne, Po(ze.from, E.map(ya), ze.adding), !0);
  }
  function be() {
    ze = null;
  }
  function qt() {
    y(Ne, [], !0), y(we, null);
  }
  function Vt() {
    const E = n(Ne);
    qt(), !(E.length < 2) && Ie("Selection cleared", {
      undo: () => {
        y(De, !0), y(Ne, E, !0);
      }
    });
  }
  function Pn(E, re) {
    y(De, !0), y(Ne, vi(n(Ne), ya(E)), !0), y(we, re, !0);
  }
  async function Hn(E, re = !1) {
    const Pe = n($e), { from: dt, items: kt } = await n(ke)?.dayAround(E) ?? { from: E, items: [] };
    !kt.length || Pe !== n($e) || (y(De, !0), y(Ne, Po(n(Ne), kt.map(ya), re || !kt.every(Ue)), !0), y(we, dt, !0));
  }
  function tr(E, re) {
    n(De) ? Hn(re) : E && Sr({ day: E }, re);
  }
  const mn = /* @__PURE__ */ I(() => n(pe) !== null && No(n(pe).at, -1, n(Ae).count, n(Ae).exhausted) !== null), _n = /* @__PURE__ */ I(() => n(pe) !== null && No(n(pe).at, 1, n(Ae).count, n(Ae).exhausted) !== null), Fn = 120;
  let dr = !1, Zr = 0;
  async function va(E, re = !1) {
    const Pe = performance.now();
    if (!n(pe) || dr || re && Pe - Zr < Fn) return;
    const dt = No(n(pe).at, E, n(Ae).count, n(Ae).exhausted);
    if (dt !== null) {
      Zr = Pe, dr = !0;
      try {
        const kt = await n(Se)?.walkTo(dt);
        if (!kt || !n(pe)) return;
        Te(kt.item, kt.tile, dt), n(pe).still = !0;
      } finally {
        dr = !1;
      }
    }
  }
  Lt(() => {
    const E = n(pe)?.at;
    if (E === void 0 || An && !n(pe).still) return;
    const re = setTimeout(
      () => {
        for (const Pe of [E + 1, E - 1]) {
          const dt = Pe >= 0 && Pe < n(Ae).count ? n(Se)?.tileAt(Pe)?.item : null;
          dt && !(An && dt.m) && (new Image().src = to(dt.s));
        }
      },
      200
    );
    return () => clearTimeout(re);
  });
  async function Ba() {
    const E = n(pe)?.at ?? null;
    y(pe, null), await Xr(), E !== null && n(Se)?.focusTile(E);
  }
  function nr(E) {
    ge(() => Wt.revealPhoto(E.id));
  }
  let zn = /* @__PURE__ */ te(!1);
  async function kr(E) {
    if (n(zn)) return !1;
    y(zn, !0);
    try {
      return await ge(async () => (await Wt.fixStack(E), !0)) ? (n(
        ne
        // hidden, so it waits until it is shown
      ) && n(ke)?.refresh(), await n(Se)?.refresh(), !0) : !1;
    } finally {
      y(zn, !1);
    }
  }
  async function vo(E, re) {
    const { frames: Pe, cover: dt, taken: kt } = n(pe), Zt = E === "cover" ? Rp(Pe, re) : E === "remove" ? Pp(re) : zp(Pe, kt);
    if (!await kr(Zt) || (Ie(E === "reset" && Pe.length === 1 ? "Put back in its stack" : Jr[E]), !n(pe))) return;
    const Kt = E === "remove" ? Pe.filter((On) => On.id !== re.id) : Pe, Dt = E === "cover" ? re : Kt.find((On) => On.id === dt) ?? Kt[0], pt = await n(Se)?.indexOf(Dt.id) ?? -1;
    if (!n(pe)) return;
    if (pt < 0) {
      y(pe, null);
      return;
    }
    const { item: xn, tile: Un } = n(Se).tileAt(pt);
    Te(xn, Un, pt), n(pe).still = !0, n(pe).taken = E === "remove" ? [...kt, re.s] : E === "reset" ? [] : kt;
  }
  const Jr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function xs() {
    const [E] = n(Ne)[0].ids, { photos: re } = n(Re);
    if (!await kr(Ap(n(Ne)))) return;
    qt(), Ie(`Stacked ${wt(re)} photos`);
    const Pe = await n(ke)?.indexOf(E) ?? -1;
    Pe >= 0 && n(ke).flash(Pe);
  }
  function qr(E, re, Pe, dt, kt) {
    y(ye, { item: E, tile: re, at: Pe, x: dt, y: kt }, !0);
  }
  function go() {
    const E = n(ye)?.at ?? null;
    y(ye, null), E !== null && n(Se)?.focusTile(E);
  }
  function ks({ item: E, tile: re, at: Pe }) {
    return [
      {
        label: E.m?.length > 1 ? "Open stack" : "Open",
        run: () => Te(E, re, Pe)
      },
      ...n(ne) ? [] : [
        {
          label: "Same day",
          run: () => Sr({ photo: E.id }, Pe)
        }
      ],
      ...An ? [] : [{ label: "Show in folder", run: () => nr(E) }],
      ...n(ne) ? [] : [
        {
          label: Ue(E) ? "Deselect" : "Select",
          run: () => Pn(E, Pe)
        }
      ],
      ...n(De) && !n(ne) && n($) && n(he) !== "off" ? [{ label: "Select whole day", run: () => Hn(Pe, !0) }] : []
    ];
  }
  const Ss = (E) => Wt.day({ photo: E, ...n(tt) }).catch(() => null), Ht = (E) => location.pathname + (E ? `?day=${E}` : "");
  async function fr(E, re) {
    const Pe = await ge(() => Wt.day({ ...E, ...n(tt) }), re);
    return Pe && !Pe.day && Ie("That photo has no date, so it is not in any day"), Pe?.day ? Pe : null;
  }
  let yn = null;
  async function Sr(E, re) {
    const Pe = await fr(E, () => Sr(E, re));
    if (!Pe || n(ne)) return;
    const dt = E.photo ?? null;
    y(pe, null), yn = re, n(
      ke
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: dt, entered: !0 }, "", Ht(Pe.day)), y(ne, { ...Pe, photo: dt }, !0);
  }
  async function ga(E) {
    const re = await fr({ day: E }, () => ga(E));
    !re || !n(ne) || (history.replaceState({ ...history.state, photo: null }, "", Ht(re.day)), y(ne, { ...re, photo: null }, !0));
  }
  function qa() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Ht(null)), pa();
  }
  async function pa() {
    y(pe, null), y(ye, null), n(ne) && (y(ne, null), await Xr(), yn !== null && n(ke)?.flash(yn), yn = null);
  }
  async function ma() {
    const E = new URLSearchParams(location.search).get("day"), re = E ? await fr({ day: E }, ma) : null;
    if (!re) {
      pa();
      return;
    }
    y(pe, null), y(ye, null), y(ne, { ...re, photo: history.state?.photo ?? null }, !0);
  }
  wn(ma), Lt(() => {
    const E = n(ne)?.photo, re = n(me);
    !E || !re || tn(async () => {
      const Pe = await re.indexOf(E);
      Pe < 0 || n(ne)?.photo !== E || (await re.walkTo(Pe), re.flash(Pe));
    });
  });
  const Ha = (E) => at(Wt.photos({ limit: 500, ...n(ut), ...E || {} }));
  async function Hr() {
    const { photos: E } = n(Re);
    try {
      await navigator.clipboard.writeText(T1(
        {
          stacking: n(ae),
          sort: n(L),
          filters: n(G)
        },
        n(Ne)
      )), Ie(`Copied the ${E === 1 ? "id" : "ids"} of ${wt(E)} ${E === 1 ? "photo" : "photos"}`);
    } catch {
      y(
        z,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Ms(E) {
    E.key !== "Escape" || n(o) !== "grid" || n(pe) || n(ye) || document.querySelector(".popover") || (n(ne) ? qa() : n(Ne).length ? Vt() : y(De, !1));
  }
  Lt(() => {
    document.title = n(ne) ? `${Nr(n(ne).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Ya = B0();
  Ft("popstate", un, ma), Ft("keydown", un, Ms, !0);
  var Ua = Ze(Ya);
  {
    var Es = (E) => {
      var re = b0(), Pe = h(re);
      {
        var dt = (Kt) => {
          var Dt = m0();
          k(Kt, Dt);
        }, kt = (Kt) => {
          var Dt = _0(), pt = Ze(Dt), xn = h(pt), Un = m(pt, 2);
          q(() => B(xn, n(Me).text)), V("click", Un, X), k(Kt, Dt);
        };
        Q(Pe, (Kt) => {
          n(Me).soon ? Kt(dt) : Kt(kt, -1);
        });
      }
      var Zt = m(Pe, 2);
      V("click", Zt, () => ge(Wt.signOut)), k(E, re);
    }, Ka = (E) => {
      var re = Jn(), Pe = Ze(re);
      {
        let dt = /* @__PURE__ */ I(() => n($) ? n(he) : null), kt = /* @__PURE__ */ I(() => !An && n(ae).on && n(Ne).length > 1 ? xs : null), Zt = /* @__PURE__ */ I(() => An ? () => ge(Wt.signOut) : null);
        Kd(Pe, () => n(s), (Kt, Dt) => {
          Dt(Kt, {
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
              return n(dt);
            },
            get stacking() {
              return n(ae);
            },
            get total() {
              return n(Ae).total;
            },
            get tiles() {
              return n(Ae).tiles;
            },
            get stacked() {
              return n(Ae).stacked;
            },
            get loading() {
              return n(Ae).loading;
            },
            get day() {
              return n(ne);
            },
            onday: ga,
            onleaveday: qa,
            get selecting() {
              return n(De);
            },
            get selectedTally() {
              return n(Re);
            },
            onfilter: fe,
            onsort: (pt) => y(L, pt, !0),
            get mixes() {
              return n(xe);
            },
            get mix() {
              return n(ee);
            },
            onmix: (pt) => y(ee, Fv(pt), !0),
            ondates: (pt) => y(he, wf(pt), !0),
            onstack: (pt) => y(ae, Di(pt), !0),
            get size() {
              return n(le);
            },
            onzoom: (pt) => y(le, mg(pt), !0),
            onclear: () => y(G, {}, !0),
            onselecting: (pt) => {
              y(De, pt, !0), pt || Vt();
            },
            oncopy: Hr,
            get onstackthese() {
              return n(kt);
            },
            get fixing() {
              return n(zn);
            },
            ondeselect: Vt,
            ontriage: () => y(o, "triage"),
            get onsignout() {
              return n(Zt);
            }
          });
        });
      }
      k(E, re);
    };
    Q(Ua, (E) => {
      n(Me) ? E(Es) : n(o) === "grid" && E(Ka, 1);
    });
  }
  var Wa = m(Ua, 2);
  {
    var Ts = (E) => {
      p0(E, {});
    };
    Q(Wa, (E) => {
      r && E(Ts);
    });
  }
  var Ga = m(Wa, 2);
  let Xa;
  var Va = h(Ga);
  {
    var b = (E) => {
      var re = A0(), Pe = h(re), dt = m(Pe, 4);
      mt(dt, 21, () => ei, sr, (Qt, hn, hr) => {
        var Xt = w0();
        let Ln;
        var rr = h(Xt), Mr = h(rr), vn = m(rr, 1, !0);
        q(() => {
          Ln = je(Xt, 1, "nav svelte-1n46o8q", null, Ln, { on: hr === n(l) }), oe(Xt, "aria-current", hr === n(l) ? "page" : void 0), B(Mr, n(hn).id), B(vn, n(hn).title);
        }), V("click", Xt, () => y(l, hr, !0)), k(Qt, Xt);
      });
      var kt = m(dt, 2);
      {
        var Zt = (Qt) => {
          var hn = y0(), hr = h(hn);
          q(() => B(hr, n(K).picker)), k(Qt, hn);
        };
        Q(kt, (Qt) => {
          n(K).picker && Qt(Zt);
        });
      }
      var Kt = m(kt, 2);
      {
        var Dt = (Qt) => {
          var hn = T0(), hr = Ze(hn);
          {
            var Xt = (vn) => {
              var Mn = M0(), En = h(Mn);
              {
                var ar = (gr) => {
                  var pr = x0(), Tn = Ze(pr), mr = /* @__PURE__ */ I(() => Ge.bind(null, !0)), Ja = m(Tn, 2), Qa = h(Ja);
                  q(() => B(Qa, `in ${n(i) ?? ""}`)), V("click", Tn, function(...$a) {
                    n(mr)?.apply(this, $a);
                  }), k(gr, pr);
                }, vr = (gr) => {
                  var pr = S0(), Tn = Ze(pr), mr = h(Tn), Ja = m(Tn, 2);
                  {
                    var Qa = ($a) => {
                      var hu = k0();
                      k($a, hu);
                    };
                    Q(Ja, ($a) => {
                      n(c)[0]?.scope === "whole inventory" && $a(Qa);
                    });
                  }
                  q(() => B(mr, n(K).relive)), V("click", Tn, () => Ee(!0)), k(gr, pr);
                };
                Q(En, (gr) => {
                  n(K).drill && n(i) ? gr(ar) : gr(vr, -1);
                });
              }
              k(vn, Mn);
            };
            Q(hr, (vn) => {
              (n(K).drill && n(i) || n(K).relive) && vn(Xt);
            });
          }
          var Ln = m(hr, 2);
          {
            var rr = (vn) => {
              var Mn = E0();
              k(vn, Mn);
            };
            Q(Ln, (vn) => {
              n(T) && vn(rr);
            });
          }
          var Mr = m(Ln, 2);
          {
            let vn = /* @__PURE__ */ I(() => n(g)?.rules ?? []);
            Km(Mr, {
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
                return n(vn);
              },
              get picked() {
                return n(u);
              },
              onpick: H,
              oncheck: ie
            });
          }
          k(Qt, hn);
        };
        Q(Kt, (Qt) => {
          n(Ce) && Qt(Dt);
        });
      }
      var pt = m(Kt, 2);
      {
        var xn = (Qt) => {
          l0(Qt, {
            get root() {
              return La;
            },
            get version() {
              return n(D);
            },
            get excludedDirs() {
              return n(_t);
            },
            get picked() {
              return n(u);
            },
            get busy() {
              return n(R);
            },
            onload: (hn) => ge(() => Wt.tree(hn)),
            onpick: H,
            onexclude: vt
          });
        };
        Q(pt, (Qt) => {
          n(K).tree && Qt(xn);
        });
      }
      var Un = m(pt, 2);
      {
        let Qt = /* @__PURE__ */ I(() => n(g)?.rules ?? []), hn = /* @__PURE__ */ I(() => n(g)?.unmatched ?? null);
        x1(Un, {
          get rules() {
            return n(Qt);
          },
          get unmatched() {
            return n(hn);
          },
          get busy() {
            return n(R);
          },
          ondelete: it,
          onmove: gt
        });
      }
      var On = m(Un, 2);
      h1(On, { oncomplete: jt }), V("click", Pe, () => y(o, "grid")), k(E, re);
    };
    Q(Va, (E) => {
      n(o) === "triage" && E(b);
    });
  }
  var M = m(Va, 2), P = h(M);
  {
    var F = (E) => {
      var re = L0(), Pe = Ze(re), dt = h(Pe), kt = m(Pe, 2), Zt = h(kt), Kt = m(kt, 2);
      wv(Kt, {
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
        onfiles: ve
      });
      var Dt = m(Kt, 2);
      {
        var pt = (Xt) => {
          n1(Xt, {});
        };
        Q(Dt, (Xt) => {
          n(K).name === "dimensions" && Xt(pt);
        });
      }
      var xn = m(Dt, 2);
      {
        var Un = (Xt) => {
          var Ln = R0(), rr = h(Ln), Mr = h(rr), vn = m(rr, 2), Mn = h(vn);
          {
            var En = (Tn) => {
              var mr = dn("Already excluded.");
              k(Tn, mr);
            }, ar = (Tn) => {
              var mr = dn();
              q(
                (Ja, Qa) => B(mr, `Saves ${Ja ?? ""} exclude ${n(We).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Qa ?? ""}`),
                [
                  () => wt(n(We).length),
                  () => n(We).length < n(v).size ? ` ${wt(n(v).size - n(We).length)} already excluded.` : ""
                ]
              ), k(Tn, mr);
            };
            Q(Mn, (Tn) => {
              n(We).length ? Tn(ar, -1) : Tn(En);
            });
          }
          var vr = m(vn, 2), gr = h(vr), pr = m(vr, 2);
          q(
            (Tn, mr) => {
              B(Mr, `${Tn ?? ""} ticked`), vr.disabled = n(R) || !n(We).length, B(gr, mr), pr.disabled = n(R);
            },
            [
              () => wt(n(v).size),
              () => n(R) ? "Saving…" : `Exclude ${wt(n(We).length)}`
            ]
          ), V("click", vr, qe), V("click", pr, Be), k(Xt, Ln);
        };
        Q(xn, (Xt) => {
          n(v).size && Xt(Un);
        });
      }
      var On = m(xn, 2);
      {
        let Xt = /* @__PURE__ */ I(() => n(w) === n(d) ? n(g) : null);
        m1(On, {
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
          onedit: Ke,
          onconfirm: Oe,
          onclear: Ge
        });
      }
      var Qt = m(On, 2);
      {
        var hn = (Xt) => {
          var Ln = P0(), rr = h(Ln), Mr = h(rr);
          {
            var vn = (En) => {
              var ar = dn("No kept files match.");
              k(En, ar);
            }, Mn = (En) => {
              var ar = dn();
              q((vr) => B(ar, `${vr ?? ""} files${n(N).loading ? " · loading…" : ""}`), [() => wt(n(N).total ?? n(N).count)]), k(En, ar);
            };
            Q(Mr, (En) => {
              n(N).exhausted && !n(N).count ? En(vn) : En(Mn, -1);
            });
          }
          k(Xt, Ln);
        }, hr = (Xt) => {
          var Ln = O0(), rr = h(Ln);
          {
            var Mr = (Mn) => {
              var En = z0();
              k(Mn, En);
            }, vn = (Mn) => {
              var En = C0(), ar = Ze(En), vr = h(ar), gr = m(ar, 2), pr = h(gr);
              q(() => {
                B(vr, `${n(K).prompt ?? ""} on the left`), B(pr, `Its files appear here${n(K).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), k(Mn, En);
            };
            Q(rr, (Mn) => {
              n(K).sheet === !1 ? Mn(Mr) : Mn(vn, -1);
            });
          }
          k(Xt, Ln);
        };
        Q(Qt, (Xt) => {
          n(ct) ? Xt(hn) : Xt(hr, -1);
        });
      }
      q(() => {
        B(dt, n(K).title), B(Zt, n(K).blurb);
      }), k(E, re);
    };
    Q(P, (E) => {
      n(o) === "triage" && E(F);
    });
  }
  var W = m(P, 2);
  {
    var ue = (E) => {
      var re = Jn(), Pe = Ze(re);
      Wo(Pe, () => n(o), (dt) => {
        {
          let kt = /* @__PURE__ */ I(() => n(o) === "grid" ? n(Qe) : ""), Zt = /* @__PURE__ */ I(() => n(o) === "grid" ? null : n(g)?.page_paths ?? null), Kt = /* @__PURE__ */ I(() => n(o) === "triage"), Dt = /* @__PURE__ */ I(() => n(o) === "grid" && n(De)), pt = /* @__PURE__ */ I(() => n(o) === "grid" ? n(st) : "plain"), xn = /* @__PURE__ */ I(() => n(o) === "grid" ? n(le) : void 0), Un = /* @__PURE__ */ I(() => !n(ne)), On = /* @__PURE__ */ I(() => n(o) === "grid" && n($) ? n(L) : null), Qt = /* @__PURE__ */ I(() => n(o) === "grid" ? qr : null);
          Sn(
            Ni(dt, {
              get key() {
                return n(ft);
              },
              get grouped() {
                return n(kt);
              },
              fetchPage: Bt,
              get total() {
                return n(Zt);
              },
              get triage() {
                return n(Kt);
              },
              get excludedDirs() {
                return n(_t);
              },
              get selecting() {
                return n(Dt);
              },
              get selectedKeys() {
                return n(St);
              },
              get look() {
                return n(pt);
              },
              get tall() {
                return n(xn);
              },
              get active() {
                return n(Un);
              },
              get dated() {
                return n(On);
              },
              get dates() {
                return n(he);
              },
              onDay: tr,
              get onMenu() {
                return n(Qt);
              },
              onActivate: ce,
              onOverride: Jt,
              onExcludeFolder: lt,
              onSweepStart: bt,
              onSweepMove: Ut,
              onSweepEnd: be,
              onState: (hn) => y(N, { ...n(N), ...Ve(hn) }, !0)
            }),
            (hn) => y(ke, hn, !0),
            () => n(ke)
          );
        }
      }), k(E, re);
    };
    Q(W, (E) => {
      (n(ct) || n(o) === "grid") && E(ue);
    });
  }
  var _e = m(W, 2);
  {
    var Xe = (E) => {
      var re = j0(), Pe = h(re);
      {
        var dt = (Dt) => {
          var pt = N0(), xn = m(Ze(pt), 2);
          V("click", xn, qa), k(Dt, pt);
        }, kt = (Dt) => {
          var pt = I0(), xn = m(Ze(pt), 2);
          V("click", xn, () => y(G, {}, !0)), k(Dt, pt);
        }, Zt = /* @__PURE__ */ I(() => Object.values(n(G)).some((Dt) => Dt.length)), Kt = (Dt) => {
          var pt = F0(), xn = m(Ze(pt), 2);
          {
            var Un = (On) => {
              var Qt = D0();
              V("click", Qt, () => location.assign("/add")), k(On, Qt);
            };
            Q(xn, (On) => {
              An || On(Un);
            });
          }
          k(Dt, pt);
        };
        Q(Pe, (Dt) => {
          n(ne) ? Dt(dt) : n(Zt) ? Dt(kt, 1) : Dt(Kt, -1);
        });
      }
      k(E, re);
    };
    Q(_e, (E) => {
      n(o) === "grid" && n(Ae).total === 0 && !n(Ae).loading && E(Xe);
    });
  }
  var nt = m(_e, 2);
  {
    var ht = (E) => {
      {
        let re = /* @__PURE__ */ I(() => JSON.stringify(n(ot)));
        Sn(
          Ni(E, {
            get key() {
              return n(re);
            },
            get grouped() {
              return n(Qe);
            },
            fetchPage: Ha,
            get look() {
              return n(st);
            },
            get tall() {
              return n(le);
            },
            onMenu: qr,
            onActivate: ce,
            onState: (Pe) => y(se, { ...n(se), ...Ve(Pe) }, !0)
          }),
          (Pe) => y(me, Pe, !0),
          () => n(me)
        );
      }
    };
    Q(nt, (E) => {
      n(ne) && E(ht);
    });
  }
  var Rt = m(Ga, 2);
  {
    var Yt = (E) => {
      {
        let re = /* @__PURE__ */ I(() => An ? null : n(pe).name), Pe = /* @__PURE__ */ I(() => n(ne) ? null : (kt) => Sr({ photo: kt }, n(pe).at)), dt = /* @__PURE__ */ I(() => An ? null : nr);
        Jp(E, {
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
            return n(re);
          },
          get still() {
            return n(pe).still;
          },
          get fixing() {
            return n(zn);
          },
          onfix: vo,
          caption: Ss,
          get onsameday() {
            return n(Pe);
          },
          get back() {
            return n(mn);
          },
          get forward() {
            return n(_n);
          },
          onstep: va,
          get onreveal() {
            return n(dt);
          },
          onclose: Ba
        });
      }
    };
    Q(Rt, (E) => {
      n(pe) && E(Yt);
    });
  }
  var Cn = m(Rt, 2);
  {
    var Yn = (E) => {
      {
        let re = /* @__PURE__ */ I(() => ks(n(ye)));
        Dc(E, {
          get x() {
            return n(ye).x;
          },
          get y() {
            return n(ye).y;
          },
          get items() {
            return n(re);
          },
          onclose: go
        });
      }
    };
    Q(Cn, (E) => {
      n(ye) && E(Yn);
    });
  }
  var Pt = m(Cn, 2);
  let fn;
  var Za = h(Pt);
  {
    var As = (E) => {
      {
        let re = /* @__PURE__ */ I(() => n(z)?.text), Pe = /* @__PURE__ */ I(() => n(z)?.retries.size ? { label: "Try again", run: U } : null);
        ji(E, {
          error: !0,
          get text() {
            return n(re);
          },
          get action() {
            return n(Pe);
          },
          onclose: () => y(z, null)
        });
      }
    };
    Q(Za, (E) => {
      n(z) && E(As);
    });
  }
  var du = m(Za, 2);
  {
    var fu = (E) => {
      var re = Jn(), Pe = Ze(re);
      Wo(Pe, () => n(j), (dt) => {
        {
          let kt = /* @__PURE__ */ I(() => n(j)?.text), Zt = /* @__PURE__ */ I(() => n(j)?.undo ? { label: "Undo", run: n(j).undo } : null);
          ji(dt, {
            get text() {
              return n(kt);
            },
            get action() {
              return n(Zt);
            },
            onclose: () => y(j, null)
          });
        }
      }), k(E, re);
    };
    Q(du, (E) => {
      n(j) && E(fu);
    });
  }
  q(() => {
    Xa = je(Ga, 1, "shell", null, Xa, { bare: n(o) === "grid" }), fn = je(Pt, 1, "status", null, fn, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(pe) || n(De) && !n(ne))
    });
  }), k(e, Ya), At();
}
Nt(["click"]);
hh();
wl();
Fd(location.pathname === "/add" ? dv : q0, { target: document.getElementById("app") });
