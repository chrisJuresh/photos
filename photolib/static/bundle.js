var no = Array.isArray, cu = Array.prototype.indexOf, js = Array.prototype.includes, ro = Array.from, uu = Object.defineProperty, Ta = Object.getOwnPropertyDescriptor, du = Object.getOwnPropertyDescriptors, Fi = Object.prototype, fu = Array.prototype, sl = Object.getPrototypeOf, Al = Object.isExtensible;
function hu(e) {
  return typeof e == "function";
}
const At = () => {
};
function vu(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function ji() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function ol(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function ia(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const pn = 2, za = 4, ao = 8, Bi = 1 << 24, Gn = 16, Zn = 32, Ir = 64, Lo = 128, Vn = 512, on = 1024, ln = 2048, or = 4096, Tn = 8192, Bn = 16384, ga = 32768, No = 1 << 25, Dr = 65536, Bs = 1 << 17, gu = 1 << 18, Fa = 1 << 19, pu = 1 << 20, mr = 1 << 25, ha = 65536, qs = 1 << 21, Aa = 1 << 22, Wr = 1 << 23, ca = Symbol("$state"), mu = Symbol("legacy props"), _u = Symbol(""), qi = Symbol("attributes"), Io = Symbol("class"), Do = Symbol("style"), Fo = Symbol("text"), Cs = Symbol("form reset"), vs = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), bu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Hi(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function wu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function yu(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function xu(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ku() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Su(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Mu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Eu(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Tu() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Au() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ru() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Pu() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const zu = 1, Cu = 2, Yi = 4, Ou = 8, Lu = 16, Nu = 1, Iu = 4, Du = 8, Fu = 16, ju = 1, Bu = 2, qu = 4, Ui = 1, Hu = 2, sn = Symbol("uninitialized"), Yu = "http://www.w3.org/1999/xhtml";
function Uu() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Ku() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Wu() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Ki(e) {
  return e === this.v;
}
function Gu(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Wi(e) {
  return !Gu(e, this.v);
}
const Xu = [];
function Rl(e, t = !1, r = !1) {
  return Os(e, /* @__PURE__ */ new Map(), "", Xu, null, r);
}
function Os(e, t, r, a, s = null, o = !1) {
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
    if (no(e)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(e.length)
      );
      t.set(e, i), s !== null && t.set(s, i);
      for (var c = 0; c < e.length; c += 1) {
        var u = e[c];
        c in e && (i[c] = Os(u, t, r, a, null, o));
      }
      return i;
    }
    if (sl(e) === Fi) {
      i = {}, t.set(e, i), s !== null && t.set(s, i);
      for (var d of Object.keys(e))
        i[d] = Os(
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
      return Os(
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
function Ca(e) {
  _n = e;
}
function Rt(e, t = !1, r) {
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
function Pt(e) {
  var t = (
    /** @type {ComponentContext} */
    _n
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      fc(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, _n = t.p, e ?? /** @type {T} */
  {};
}
function Gi() {
  return !0;
}
let oa = [];
function Xi() {
  var e = oa;
  oa = [], vu(e);
}
function rr(e) {
  if (oa.length === 0 && !is) {
    var t = oa;
    queueMicrotask(() => {
      t === oa && Xi();
    });
  }
  oa.push(e);
}
function Vu() {
  for (; oa.length > 0; )
    Xi();
}
function Vi(e) {
  var t = kt;
  if (t === null)
    return Et.f |= Wr, e;
  if ((t.f & ga) === 0 && (t.f & za) === 0)
    throw e;
  Kr(e, t);
}
function Kr(e, t) {
  if (!(t !== null && (t.f & Bn) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Lo) !== 0) {
        if ((t.f & ga) === 0)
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
const Zu = -7169;
function Jt(e, t) {
  e.f = e.f & Zu | t;
}
function ll(e) {
  (e.f & Vn) !== 0 || e.deps === null ? Jt(e, on) : Jt(e, or);
}
function Zi(e) {
  if (e !== null)
    for (const t of e)
      (t.f & pn) === 0 || (t.f & ha) === 0 || (t.f ^= ha, Zi(
        /** @type {Derived} */
        t.deps
      ));
}
function Ji(e, t, r) {
  (e.f & ln) !== 0 ? t.add(e) : (e.f & or) !== 0 && r.add(e), Zi(e.deps), Jt(e, on);
}
let Es = !1;
function Ju(e) {
  var t = Es;
  try {
    return Es = !1, [e(), Es];
  } finally {
    Es = t;
  }
}
function Qi(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, rr(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Pl = !1;
function Qu() {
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
            t[Cs]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function $u(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  ms(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function wr(e) {
  var t = Et, r = kt;
  Jn(null), br(null);
  try {
    return e();
  } finally {
    Jn(t), br(r);
  }
}
function ed(e, t, r, a = r) {
  e.addEventListener(t, () => wr(r));
  const s = (
    /** @type {any} */
    e[Cs]
  );
  s ? e[Cs] = () => {
    s(), a(!0);
  } : e[Cs] = () => a(!0), Qu();
}
function $i(e) {
  let t = 0, r = va(0), a;
  return () => {
    dl() && (n(r), so(() => (t === 0 && (a = en(() => e(() => cs(r)))), t += 1, () => {
      rr(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, cs(r));
      });
    })));
  };
}
var td = Dr | Fa;
function nd(e, t, r, a) {
  new rd(e, t, r, a);
}
class rd {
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
  #_ = $i(() => (this.#d = va(this.#g), () => {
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
      l.b = this, l.f |= Lo, a(o);
    }, this.parent = /** @type {Effect} */
    kt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Ba(() => {
      this.#h();
    }, td);
  }
  #m() {
    try {
      this.#o = Kn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#b(t);
    rr(s), r && (this.#i = Kn(() => {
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
        Wu();
        return;
      }
      r = !0, a && Pu(), this.#i !== null && da(this.#i, () => {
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
    t && (this.is_pending = !0, this.#r = Kn(() => t(this.#e)), rr(() => {
      var r = this.#s = document.createDocumentFragment(), a = Or();
      r.append(a), this.#o = this.#v(() => Kn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, da(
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
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Kn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        hl(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#r = Kn(() => r(this.#e));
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
    Ji(t, this.#f, this.#p);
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
    br(this.#a), Jn(this.#a), Ca(this.#a.ctx);
    try {
      return Gr.ensure(), t();
    } catch (o) {
      return Vi(o), null;
    } finally {
      br(r), Jn(a), Ca(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#r && da(this.#r, () => {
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
    this.#k(t, r), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, rr(() => {
      this.#u = !1, this.#d && Oa(this.#d, this.#g);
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
    this.#o && (Ln(this.#o), this.#o = null), this.#r && (Ln(this.#r), this.#r = null), this.#i && (Ln(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#b(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return Kn(() => {
            var i = (
              /** @type {Effect} */
              kt
            );
            i.b = this, i.f |= Lo, r(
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
    rr(() => {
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
function ad(e, t, r, a) {
  const s = ds;
  var o = e.filter((g) => !g.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    kt
  ), c = sd(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((g) => g.promise)) : null;
  function d(g) {
    if ((i.f & Bn) === 0) {
      c();
      try {
        a([...l, ...g]);
      } catch (w) {
        Kr(w, i);
      }
      Hs();
    }
  }
  var v = ec();
  if (r.length === 0) {
    u.then(() => d([])).finally(v);
    return;
  }
  function f() {
    Promise.all(r.map((g) => /* @__PURE__ */ od(g))).then(d).catch((g) => Kr(g, i)).finally(v);
  }
  u ? u.then(() => {
    c(), f(), Hs();
  }) : f();
}
function sd() {
  var e = (
    /** @type {Effect} */
    kt
  ), t = Et, r = _n, a = (
    /** @type {Batch} */
    xt
  );
  return function(o = !0) {
    br(e), Jn(t), Ca(r), o && (e.f & Bn) === 0 && (a?.activate(), a?.apply());
  };
}
function Hs(e = !0) {
  br(null), Jn(null), Ca(null), e && xt?.deactivate();
}
function ec() {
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
  var t = pn | ln;
  return kt !== null && (kt.f |= Fa), {
    ctx: _n,
    deps: null,
    effects: null,
    equals: Ki,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      sn
    ),
    wv: 0,
    parent: kt,
    ac: null
  };
}
const rs = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function od(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    kt
  );
  a === null && wu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = va(
    /** @type {V} */
    sn
  ), l = !Et, i = /* @__PURE__ */ new Set();
  return xd(() => {
    var c = (
      /** @type {Effect} */
      kt
    ), u = ji();
    s = u.promise;
    try {
      Promise.resolve(e()).then(u.resolve, (g) => {
        g !== vs && u.reject(g);
      }).finally(Hs);
    } catch (g) {
      u.reject(g), Hs();
    }
    var d = (
      /** @type {Batch} */
      xt
    );
    if (l) {
      if ((c.f & ga) !== 0)
        var v = ec();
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
      v?.(), i.delete(u), w !== rs && (d.activate(), w ? (o.f |= Wr, Oa(o, w)) : ((o.f & Wr) !== 0 && (o.f ^= Wr), Oa(o, g)), d.deactivate());
    };
    u.promise.then(f, (g) => f(null, g || "unknown"));
  }), ms(() => {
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
  return mc(t), t;
}
// @__NO_SIDE_EFFECTS__
function gs(e) {
  const t = /* @__PURE__ */ ds(e);
  return t.equals = Wi, t;
}
function ld(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Ln(
        /** @type {Effect} */
        t[r]
      );
  }
}
function il(e) {
  var t, r = kt, a = e.parent;
  if (!Fr && a !== null && e.v !== sn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Bn | Tn)) !== 0)
    return Uu(), e.v;
  br(a);
  try {
    e.f &= ~ha, ld(e), t = yc(e);
  } finally {
    br(r);
  }
  return t;
}
function tc(e) {
  var t = il(e);
  if (!e.equals(t) && (e.wv = bc(), (!xt?.is_fork || e.deps === null) && (xt !== null ? (xt.capture(e, t, !0), jo?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Jt(e, on);
    return;
  }
  Fr || (ar !== null ? (dl() || xt?.is_fork) && ar.set(e, t) : ll(e));
}
function id(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && wr(() => {
        t.ac.abort(vs), t.ac = null;
      }), t.fn !== null && (t.teardown = At), fs(t, 0), fl(t));
}
function nc(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && La(t);
}
let vo = null, wa = null, xt = null, jo = null, ar = null, Bo = null, is = !1, go = !1, Ma = null, Ls = null;
var zl = 0;
let cd = 1;
class Gr {
  id = cd++;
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
    wa === null ? vo = wa = this : (wa.#t = this, this.#n = wa), wa = this;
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
        Jt(s, ln), r(s);
      for (s of a.m)
        Jt(s, or), r(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, zl++ > 1e3 && (this.#v(), dd());
    for (const c of this.#c)
      this.#u.delete(c), Jt(c, ln), this.schedule(c);
    for (const c of this.#u)
      Jt(c, or), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = Ma = [], a = [], s = Ls = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (u) {
        throw sc(c), this.#_() || this.discard(), u;
      }
    if (xt = null, s.length > 0) {
      var o = Gr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Ma = null, Ls = null, this.#_()) {
      this.#h(a), this.#h(r);
      for (const [c, u] of this.#f)
        ac(c, u);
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
    this.#l.clear(), jo = this, Cl(a), Cl(r), jo = null, this.#i?.resolve();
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
    t.f ^= on;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Zn | Ir)) !== 0, i = l && (o & on) !== 0, c = i || (o & Tn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= on : (o & za) !== 0 ? r.push(s) : _s(s) && ((o & Gn) !== 0 && this.#u.add(s), La(s));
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
      if (s !== null && !((a.f & pn) !== 0 && (a.f & (ln | or)) === 0))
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
            o & (Aa | Gn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Jt(l, ln), this.schedule(l));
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
      Ji(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== sn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Wr) === 0 && (this.current.set(t, [r, a]), ar?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    xt = this;
  }
  deactivate() {
    xt = null, ar = null;
  }
  flush() {
    try {
      go = !0, xt = this, this.#m();
    } finally {
      zl = 0, Bo = null, Ma = null, Ls = null, go = !1, xt = null, ar = null, ua.clear();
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
    for (let v = vo; v !== null; v = v.#t) {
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
                (g.f & (Gn | Aa)) !== 0 ? v.schedule(g) : v.#h([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            rc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([f, g]) => {
            const w = this.current.get(f);
            return w ? w[0] !== g[0] || w[1] !== g[1] : !0;
          }).map(([f]) => f);
          if (u.length > 0)
            for (const f of this.#g)
              (f.f & (Bn | Tn | Bs)) === 0 && cl(f, u, i) && ((f.f & (Aa | Gn)) !== 0 ? (Jt(f, ln), v.schedule(f)) : v.#c.add(f));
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
    this.#d || (this.#d = !0, rr(() => {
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
    return (this.#i ??= ji()).promise;
  }
  static ensure() {
    if (xt === null) {
      const t = xt = new Gr();
      !go && !is && rr(() => {
        t.#e || t.flush();
      });
    }
    return xt;
  }
  apply() {
    {
      ar = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Bo = t, t.b?.is_pending && (t.f & (za | ao | Bi)) !== 0 && (t.f & ga) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Ma !== null && r === kt && (Et === null || (Et.f & pn) === 0))
        return;
      if ((a & (Ir | Zn)) !== 0) {
        if ((a & on) === 0)
          return;
        r.f ^= on;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var t = this.#n, r = this.#t;
      t === null ? vo = r : t.#t = r, r === null ? wa = t : r.#n = t, this.linked = !1;
    }
  }
}
function ud(e) {
  var t = is;
  is = !0;
  try {
    for (var r; ; ) {
      if (Vu(), xt === null)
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
function dd() {
  try {
    Mu();
  } catch (e) {
    Kr(e, Bo);
  }
}
let Tr = null;
function Cl(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Bn | Tn)) === 0 && _s(a) && (Tr = /* @__PURE__ */ new Set(), La(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && vc(a), Tr?.size > 0)) {
        ua.clear();
        for (const s of Tr) {
          if ((s.f & (Bn | Tn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Tr.has(l) && (Tr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Bn | Tn)) === 0 && La(c);
          }
        }
        Tr.clear();
      }
    }
    Tr = null;
  }
}
function rc(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & pn) !== 0 ? rc(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (Aa | Gn)) !== 0 && (o & ln) === 0 && cl(s, t, a) && (Jt(s, ln), ul(
        /** @type {Effect} */
        s
      ));
    }
}
function cl(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (js.call(t, s))
        return !0;
      if ((s.f & pn) !== 0 && cl(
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
function ul(e) {
  xt.schedule(e);
}
function ac(e, t) {
  if (!((e.f & Zn) !== 0 && (e.f & on) !== 0)) {
    (e.f & ln) !== 0 ? t.d.push(e) : (e.f & or) !== 0 && t.m.push(e), Jt(e, on);
    for (var r = e.first; r !== null; )
      ac(r, t), r = r.next;
  }
}
function sc(e) {
  Jt(e, on);
  for (var t = e.first; t !== null; )
    sc(t), t = t.next;
}
let Ys = /* @__PURE__ */ new Set();
const ua = /* @__PURE__ */ new Map();
let oc = !1;
function va(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: Ki,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function ne(e, t) {
  const r = va(e);
  return mc(r), r;
}
// @__NO_SIDE_EFFECTS__
function fd(e, t = !1, r = !0) {
  const a = va(e);
  return t || (a.equals = Wi), a;
}
function x(e, t, r = !1) {
  Et !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!sr || (Et.f & Bs) !== 0) && Gi() && (Et.f & (pn | Gn | Aa | Bs)) !== 0 && (_r === null || !_r.has(e)) && Ru();
  let a = r ? Ot(t) : t;
  return Oa(e, a, Ls);
}
function Oa(e, t, r = null) {
  if (!e.equals(t)) {
    ua.set(e, Fr ? t : e.v);
    var a = Gr.ensure();
    if (a.capture(e, t), (e.f & pn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & ln) !== 0 && il(s), ar === null && ll(s);
    }
    e.wv = bc(), lc(e, ln, r), kt !== null && (kt.f & on) !== 0 && (kt.f & (Zn | Ir)) === 0 && (Yn === null ? Md([e]) : Yn.push(e)), !a.is_fork && Ys.size > 0 && !oc && hd();
  }
  return t;
}
function hd() {
  oc = !1;
  for (const e of Ys) {
    (e.f & on) !== 0 && Jt(e, or);
    let t;
    try {
      t = _s(e);
    } catch {
      t = !0;
    }
    t && La(e);
  }
  Ys.clear();
}
function vd(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return x(e, r), a;
}
function cs(e) {
  x(e, e.v + 1);
}
function lc(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & ln) === 0;
      if (c && Jt(l, t), (i & Bs) !== 0)
        Ys.add(
          /** @type {Effect} */
          l
        );
      else if ((i & pn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        ar?.delete(u), (i & ha) === 0 && (i & Vn && (kt === null || (kt.f & qs) === 0) && (l.f |= ha), lc(u, or, r));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Gn) !== 0 && Tr !== null && Tr.add(d), r !== null ? r.push(d) : ul(d);
      }
    }
}
function Ot(e) {
  if (typeof e != "object" || e === null || ca in e)
    return e;
  const t = sl(e);
  if (t !== Fi && t !== fu)
    return e;
  var r = /* @__PURE__ */ new Map(), a = no(e), s = /* @__PURE__ */ ne(0), o = fa, l = (i) => {
    if (fa === o)
      return i();
    var c = Et, u = fa;
    Jn(null), Nl(o);
    var d = i();
    return Jn(c), Nl(u), d;
  };
  return a && r.set("length", /* @__PURE__ */ ne(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Tu();
        var d = r.get(c);
        return d === void 0 ? l(() => {
          var v = /* @__PURE__ */ ne(u.value);
          return r.set(c, v), v;
        }) : x(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = r.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ ne(sn));
            r.set(c, d), cs(s);
          }
        } else
          x(u, sn), cs(s);
        return !0;
      },
      get(i, c, u) {
        if (c === ca)
          return e;
        var d = r.get(c), v = c in i;
        if (d === void 0 && (!v || Ta(i, c)?.writable) && (d = l(() => {
          var g = Ot(v ? i[c] : sn), w = /* @__PURE__ */ ne(g);
          return w;
        }), r.set(c, d)), d !== void 0) {
          var f = n(d);
          return f === sn ? void 0 : f;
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
          if (v !== void 0 && f !== sn)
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
        if (c === ca)
          return !0;
        var u = r.get(c), d = u !== void 0 && u.v !== sn || Reflect.has(i, c);
        if (u !== void 0 || kt !== null && (!d || Ta(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var f = d ? Ot(i[c]) : sn, g = /* @__PURE__ */ ne(f);
            return g;
          }), r.set(c, u));
          var v = n(u);
          if (v === sn)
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
            w !== void 0 ? x(w, sn) : g in i && (w = l(() => /* @__PURE__ */ ne(sn)), r.set(g + "", w));
          }
        if (v === void 0)
          (!f || Ta(i, c)?.writable) && (v = l(() => /* @__PURE__ */ ne(void 0)), x(v, Ot(u)), r.set(c, v));
        else {
          f = v.v !== sn;
          var _ = l(() => Ot(u));
          x(v, _);
        }
        var p = Reflect.getOwnPropertyDescriptor(i, c);
        if (p?.set && p.set.call(d, u), !f) {
          if (a && typeof c == "string") {
            var y = (
              /** @type {Source<number>} */
              r.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= y.v && x(y, S + 1);
          }
          cs(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((v) => {
          var f = r.get(v);
          return f === void 0 || f.v !== sn;
        });
        for (var [u, d] of r)
          d.v !== sn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        Au();
      }
    }
  );
}
function Ol(e) {
  try {
    if (e !== null && typeof e == "object" && ca in e)
      return e[ca];
  } catch {
  }
  return e;
}
function gd(e, t) {
  return Object.is(Ol(e), Ol(t));
}
var cn, ic, cc, uc;
function pd() {
  if (cn === void 0) {
    cn = window, ic = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    cc = Ta(t, "firstChild").get, uc = Ta(t, "nextSibling").get, Al(e) && (e[Io] = void 0, e[qi] = null, e[Do] = void 0, e.__e = void 0), Al(r) && (r[Fo] = void 0);
  }
}
function Or(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function Ar(e) {
  return (
    /** @type {TemplateNode | null} */
    cc.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function ps(e) {
  return (
    /** @type {TemplateNode | null} */
    uc.call(e)
  );
}
function h(e, t) {
  return /* @__PURE__ */ Ar(e);
}
function Ze(e, t = !1) {
  {
    var r = /* @__PURE__ */ Ar(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ ps(r) : r;
  }
}
function m(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ ps(a);
  return a;
}
function md(e) {
  e.textContent = "";
}
function dc() {
  return !1;
}
function _d(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function bd(e) {
  kt === null && (Et === null && Su(), ku()), Fr && xu();
}
function wd(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function jr(e, t) {
  var r = kt;
  r !== null && (r.f & Tn) !== 0 && (e |= Tn);
  var a = {
    ctx: _n,
    deps: null,
    nodes: null,
    f: e | ln | Vn,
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
  if ((e & za) !== 0)
    Ma !== null ? Ma.push(a) : Gr.ensure().schedule(a);
  else if (t !== null) {
    try {
      La(a);
    } catch (l) {
      throw Ln(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Fa) === 0 && (s = s.first, (e & Gn) !== 0 && (e & Dr) !== 0 && s !== null && (s.f |= Dr));
  }
  if (s !== null && (s.parent = r, r !== null && wd(s, r), Et !== null && (Et.f & pn) !== 0 && (e & Ir) === 0)) {
    var o = (
      /** @type {Derived} */
      Et
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function dl() {
  return Et !== null && !sr;
}
function ms(e) {
  const t = jr(ao, null);
  return Jt(t, on), t.teardown = e, t;
}
function It(e) {
  bd();
  var t = (
    /** @type {Effect} */
    kt.f
  ), r = !Et && (t & Zn) !== 0 && _n !== null && !_n.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      _n
    );
    (a.e ??= []).push(e);
  } else
    return fc(e);
}
function fc(e) {
  return jr(za | pu, e);
}
function yd(e) {
  Gr.ensure();
  const t = jr(Ir | Fa, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? da(t, () => {
      Ln(t), a(void 0);
    }) : (Ln(t), a(void 0));
  });
}
function ja(e) {
  return jr(za, e);
}
function xd(e) {
  return jr(Aa | Fa, e);
}
function so(e, t = 0) {
  return jr(ao | t, e);
}
function H(e, t = [], r = [], a = []) {
  ad(a, t, r, (s) => {
    jr(ao, () => {
      e(...s.map(n));
    });
  });
}
function Ba(e, t = 0) {
  var r = jr(Gn | t, e);
  return r;
}
function Kn(e) {
  return jr(Zn | Fa, e);
}
function hc(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Fr, a = Et;
    Ll(!0), Jn(null);
    try {
      t.call(null);
    } finally {
      Ll(r), Jn(a);
    }
  }
}
function fl(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && wr(() => {
      s.abort(vs);
    });
    var a = r.next;
    (r.f & Ir) !== 0 ? r.parent = null : Ln(r, t), r = a;
  }
}
function kd(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Zn) === 0 && Ln(t), t = r;
  }
}
function Ln(e, t = !0) {
  var r = !1;
  (t || (e.f & gu) !== 0) && e.nodes !== null && e.nodes.end !== null && (Sd(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= No, fl(e, t && !r), fs(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  hc(e), e.f ^= No, e.f |= Bn;
  var s = e.parent;
  s !== null && s.first !== null && vc(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Sd(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ ps(e);
    e.remove(), e = r;
  }
}
function vc(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function da(e, t, r = !0) {
  var a = [];
  gc(e, a, !0);
  var s = () => {
    r && Ln(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function gc(e, t, r) {
  if ((e.f & Tn) === 0) {
    e.f ^= Tn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Ir) === 0) {
        var l = (s.f & Dr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Zn) !== 0 && (e.f & Gn) !== 0;
        gc(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function Us(e) {
  pc(e, !0);
}
function pc(e, t) {
  if ((e.f & Tn) !== 0) {
    e.f ^= Tn, (e.f & on) === 0 && (Jt(e, ln), Gr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Dr) !== 0 || (r.f & Zn) !== 0;
      pc(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function hl(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ ps(r);
      t.append(r), r = s;
    }
}
let Ns = !1, Fr = !1;
function Ll(e) {
  Fr = e;
}
let Et = null, sr = !1;
function Jn(e) {
  Et = e;
}
let kt = null;
function br(e) {
  kt = e;
}
let _r = null;
function mc(e) {
  Et !== null && (_r ??= /* @__PURE__ */ new Set()).add(e);
}
let On = null, Fn = 0, Yn = null;
function Md(e) {
  Yn = e;
}
let _c = 1, la = 0, fa = la;
function Nl(e) {
  fa = e;
}
function bc() {
  return ++_c;
}
function _s(e) {
  var t = e.f;
  if ((t & ln) !== 0)
    return !0;
  if (t & pn && (e.f &= ~ha), (t & or) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (_s(
        /** @type {Derived} */
        o
      ) && tc(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Vn) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    ar === null && Jt(e, on);
  }
  return !1;
}
function wc(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(_r !== null && _r.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & pn) !== 0 ? wc(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Jt(o, ln) : (o.f & on) !== 0 && Jt(o, or), ul(
        /** @type {Effect} */
        o
      ));
    }
}
function yc(e) {
  var t = On, r = Fn, a = Yn, s = Et, o = _r, l = _n, i = sr, c = fa, u = e.f;
  On = /** @type {null | Value[]} */
  null, Fn = 0, Yn = null, Et = (u & (Zn | Ir)) === 0 ? e : null, _r = null, Ca(e.ctx), sr = !1, fa = ++la, e.ac !== null && (wr(() => {
    e.ac.abort(vs);
  }), e.ac = null);
  try {
    e.f |= qs;
    var d = (
      /** @type {Function} */
      e.fn
    ), v = d();
    e.f |= ga;
    var f = e.deps, g = xt?.is_fork;
    if (On !== null) {
      var w;
      if (g || fs(e, Fn), f !== null && Fn > 0)
        for (f.length = Fn + On.length, w = 0; w < On.length; w++)
          f[Fn + w] = On[w];
      else
        e.deps = f = On;
      if (dl() && (e.f & Vn) !== 0)
        for (w = Fn; w < f.length; w++)
          (f[w].reactions ??= []).push(e);
    } else !g && f !== null && Fn < f.length && (fs(e, Fn), f.length = Fn);
    if (Gi() && Yn !== null && !sr && f !== null && (e.f & (pn | or | ln)) === 0)
      for (w = 0; w < /** @type {Source[]} */
      Yn.length; w++)
        wc(
          Yn[w],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (la++, s.deps !== null)
        for (let _ = 0; _ < r; _ += 1)
          s.deps[_].rv = la;
      if (t !== null)
        for (const _ of t)
          _.rv = la;
      Yn !== null && (a === null ? a = Yn : a.push(.../** @type {Source[]} */
      Yn));
    }
    return (e.f & Wr) !== 0 && (e.f ^= Wr), v;
  } catch (_) {
    return Vi(_);
  } finally {
    e.f ^= qs, On = t, Fn = r, Yn = a, Et = s, _r = o, Ca(l), sr = i, fa = c;
  }
}
function Ed(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = cu.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & pn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (On === null || !js.call(On, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Vn) !== 0 && (o.f ^= Vn, o.f &= ~ha), o.v !== sn && ll(o), o.ac !== null && wr(() => {
      o.ac.abort(vs), o.ac = null, Jt(o, ln);
    }), id(o), fs(o, 0);
  }
}
function fs(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      Ed(e, r[a]);
}
function La(e) {
  var t = e.f;
  if ((t & Bn) === 0) {
    Jt(e, on);
    var r = kt, a = Ns;
    kt = e, Ns = (t & (Zn | Ir)) === 0;
    try {
      (t & (Gn | Bi)) !== 0 ? kd(e) : fl(e), hc(e);
      var s = yc(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = _c;
      var o;
    } finally {
      Ns = a, kt = r;
    }
  }
}
async function Xr() {
  await Promise.resolve(), ud();
}
function n(e) {
  var t = e.f, r = (t & pn) !== 0;
  if (Et !== null && !sr) {
    var a = kt !== null && (kt.f & Bn) !== 0;
    if (!a && (_r === null || !_r.has(e))) {
      var s = Et.deps;
      if ((Et.f & qs) !== 0)
        e.rv < la && (e.rv = la, On === null && s !== null && s[Fn] === e ? Fn++ : On === null ? On = [e] : On.push(e));
      else {
        Et.deps ??= [], js.call(Et.deps, e) || Et.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [Et] : js.call(o, Et) || o.push(Et);
      }
    }
  }
  if (Fr && ua.has(e))
    return ua.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Fr) {
      var i = l.v;
      return ((l.f & on) === 0 && l.reactions !== null || kc(l)) && (i = il(l)), ua.set(l, i), i;
    }
    var c = (l.f & Vn) === 0 && !sr && Et !== null && (Ns || (Et.f & Vn) !== 0), u = (l.f & ga) === 0;
    _s(l) && (c && (l.f |= Vn), tc(l)), c && !u && (nc(l), xc(l));
  }
  if (ar?.has(e))
    return ar.get(e);
  if ((e.f & Wr) !== 0)
    throw e.v;
  return e.v;
}
function xc(e) {
  if (e.f |= Vn, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & pn) !== 0 && (t.f & Vn) === 0 && (nc(
        /** @type {Derived} */
        t
      ), xc(
        /** @type {Derived} */
        t
      ));
}
function kc(e) {
  if (e.v === sn) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (ua.has(t) || (t.f & pn) !== 0 && kc(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function en(e) {
  var t = sr;
  try {
    return sr = !0, e();
  } finally {
    sr = t;
  }
}
const Td = ["touchstart", "touchmove"];
function Ad(e) {
  return Td.includes(e);
}
const as = Symbol("events"), Sc = /* @__PURE__ */ new Set(), qo = /* @__PURE__ */ new Set();
function Mc(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || Ho.call(t, o), !o.cancelBubble)
      return wr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? rr(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Rd(e, t, r, a = {}) {
  var s = Mc(t, e, r, a);
  return () => {
    e.removeEventListener(t, s, a);
  };
}
function jt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Mc(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && ms(() => {
    t.removeEventListener(e, l, o);
  });
}
function Z(e, t, r) {
  (t[as] ??= {})[e] = r;
}
function Nt(e) {
  for (var t = 0; t < e.length; t++)
    Sc.add(e[t]);
  for (var r of qo)
    r(e);
}
let Il = null;
function Ho(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Il = e;
  var l = 0, i = Il === e && e[as];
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
    uu(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var d = Et, v = kt;
    Jn(null), br(null);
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
      e[as] = t, delete e.currentTarget, Jn(d), br(v);
    }
  }
}
const Pd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function zd(e) {
  return (
    /** @type {string} */
    Pd?.createHTML(e) ?? e
  );
}
function Ec(e) {
  var t = _d("template");
  return t.innerHTML = zd(e.replaceAll("<!>", "<!---->")), t.content;
}
function Na(e, t) {
  var r = (
    /** @type {Effect} */
    kt
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function A(e, t) {
  var r = (t & Ui) !== 0, a = (t & Hu) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = Ec(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ Ar(s)));
    var l = (
      /** @type {TemplateNode} */
      a || ic ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ar(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Na(i, c);
    } else
      Na(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Cd(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & Ui) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        Ec(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ Ar(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ Ar(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ Ar(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ Ar(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Ar(u)
      ), v = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Na(d, v);
    } else
      Na(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Nn(e, t) {
  return /* @__PURE__ */ Cd(e, t, "svg");
}
function un(e = "") {
  {
    var t = Or(e + "");
    return Na(t, t), t;
  }
}
function Xn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Or();
  return e.append(t, r), Na(t, r), e;
}
function k(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let Yo = !0;
function B(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Fo] ??= e.nodeValue) && (e[Fo] = r, e.nodeValue = `${r}`);
}
function Od(e, t) {
  return Ld(e, t);
}
const Ts = /* @__PURE__ */ new Map();
function Ld(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  pd();
  var c = void 0, u = yd(() => {
    var d = r ?? t.appendChild(Or());
    nd(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (g) => {
        Rt({});
        var w = (
          /** @type {ComponentContext} */
          _n
        );
        o && (w.c = o), s && (a.$$events = s), Yo = l, c = e(g, a) || {}, Yo = !0, Pt();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), f = (g) => {
      for (var w = 0; w < g.length; w++) {
        var _ = g[w];
        if (!v.has(_)) {
          v.add(_);
          var p = Ad(_);
          for (const R of [t, document]) {
            var y = Ts.get(R);
            y === void 0 && (y = /* @__PURE__ */ new Map(), Ts.set(R, y));
            var S = y.get(_);
            S === void 0 ? (R.addEventListener(_, Ho, { passive: p }), y.set(_, 1)) : y.set(_, S + 1);
          }
        }
      }
    };
    return f(ro(Sc)), qo.add(f), () => {
      for (var g of v)
        for (const p of [t, document]) {
          var w = (
            /** @type {Map<string, number>} */
            Ts.get(p)
          ), _ = (
            /** @type {number} */
            w.get(g)
          );
          --_ == 0 ? (p.removeEventListener(g, Ho), w.delete(g), w.size === 0 && Ts.delete(p)) : w.set(g, _);
        }
      qo.delete(f), d !== r && d.parentNode?.removeChild(d);
    };
  });
  return Nd.set(c, u), c;
}
let Nd = /* @__PURE__ */ new WeakMap();
class oo {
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
        Us(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (Us(s.effect), this.#n.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (Ln(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            hl(l, u), u.append(Or()), this.#t.set(o, { effect: l, fragment: u });
          } else
            Ln(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), da(l, i, !1)) : i();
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
      r.includes(a) || (Ln(s.effect), this.#t.delete(a));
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
    ), s = dc();
    if (r && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = Or();
        o.append(l), this.#t.set(t, {
          effect: Kn(() => r(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Kn(() => r(this.anchor))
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
  var a = new oo(e), s = r ? Dr : 0;
  function o(l, i) {
    a.ensure(l, i);
  }
  Ba(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Id = Symbol("NaN");
function Uo(e, t, r) {
  var a = new oo(e);
  Ba(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Id), a.ensure(s, r);
  });
}
function nr(e, t) {
  return t;
}
function Dd(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let v = t[i];
    da(
      v,
      () => {
        if (o) {
          if (o.pending.delete(v), o.done.add(v), o.pending.size === 0) {
            var f = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Ko(e, ro(o.done)), f.delete(o), f.size === 0 && (e.outrogroups = null);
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
      md(d), d.append(u), e.items.clear();
    }
    Ko(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function Ko(e, t, r = !0) {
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
      o.f |= mr;
      const l = document.createDocumentFragment();
      hl(o, l);
    } else
      Ln(t[s], r);
  }
}
var Dl;
function _t(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & Yi) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      e
    );
    l = u.appendChild(Or());
  }
  var d = null, v = /* @__PURE__ */ gs(() => {
    var R = r();
    return (
      /** @type {V[]} */
      no(R) ? R : R == null ? [] : ro(R)
    );
  }), f, g = /* @__PURE__ */ new Map(), w = !0;
  function _(R) {
    (S.effect.f & Bn) === 0 && (S.pending.delete(R), S.fallback = d, Fd(S, f, l, t, a), d !== null && (f.length === 0 ? (d.f & mr) === 0 ? Us(d) : (d.f ^= mr, ss(d, null, l)) : da(d, () => {
      d = null;
    })));
  }
  function p(R) {
    S.pending.delete(R);
  }
  var y = Ba(() => {
    f = /** @type {V[]} */
    n(v);
    for (var R = f.length, T = /* @__PURE__ */ new Set(), D = (
      /** @type {Batch} */
      xt
    ), C = dc(), Y = 0; Y < R; Y += 1) {
      var q = f[Y], O = a(q, Y), z = w ? null : i.get(O);
      z ? (z.v && Oa(z.v, q), z.i && Oa(z.i, Y), C && D.unskip_effect(z.e)) : (z = jd(
        i,
        w ? l : Dl ??= Or(),
        q,
        O,
        Y,
        s,
        t,
        r
      ), w || (z.e.f |= mr), i.set(O, z)), T.add(O);
    }
    if (R === 0 && o && !d && (w ? d = Kn(() => o(l)) : (d = Kn(() => o(Dl ??= Or())), d.f |= mr)), R > T.size && yu(), !w)
      if (g.set(D, T), C) {
        for (const [W, F] of i)
          T.has(W) || D.skip_effect(F.e);
        D.oncommit(_), D.ondiscard(p);
      } else
        _(D);
    n(v);
  }), S = { effect: y, items: i, pending: g, outrogroups: null, fallback: d };
  w = !1;
}
function $a(e) {
  for (; e !== null && (e.f & Zn) === 0; )
    e = e.next;
  return e;
}
function Fd(e, t, r, a, s) {
  var o = (a & Ou) !== 0, l = t.length, i = e.items, c = $a(e.effect.first), u, d = null, v, f = [], g = [], w, _, p, y;
  if (o)
    for (y = 0; y < l; y += 1)
      w = t[y], _ = s(w, y), p = /** @type {EachItem} */
      i.get(_).e, (p.f & mr) === 0 && (p.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(p));
  for (y = 0; y < l; y += 1) {
    if (w = t[y], _ = s(w, y), p = /** @type {EachItem} */
    i.get(_).e, e.outrogroups !== null)
      for (const z of e.outrogroups)
        z.pending.delete(p), z.done.delete(p);
    if ((p.f & Tn) !== 0 && (Us(p), o && (p.nodes?.a?.unfix(), (v ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & mr) !== 0)
      if (p.f ^= mr, p === c)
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
          var D = f[0], C = f[f.length - 1];
          for (T = 0; T < f.length; T += 1)
            ss(f[T], R, r);
          for (T = 0; T < g.length; T += 1)
            u.delete(g[T]);
          Yr(e, D.prev, C.next), Yr(e, d, D), Yr(e, C, R), c = R, d = C, y -= 1, f = [], g = [];
        } else
          u.delete(p), ss(p, c, r), Yr(e, p.prev, p.next), Yr(e, p, d === null ? e.effect.first : d.next), Yr(e, d, p), d = p;
        continue;
      }
      for (f = [], g = []; c !== null && c !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(c), g.push(c), c = $a(c.next);
      if (c === null)
        continue;
    }
    (p.f & mr) === 0 && f.push(p), d = p, c = $a(p.next);
  }
  if (e.outrogroups !== null) {
    for (const z of e.outrogroups)
      z.pending.size === 0 && (Ko(e, ro(z.done)), e.outrogroups?.delete(z));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var Y = [];
    if (u !== void 0)
      for (p of u)
        (p.f & Tn) === 0 && Y.push(p);
    for (; c !== null; )
      (c.f & Tn) === 0 && c !== e.fallback && Y.push(c), c = $a(c.next);
    var q = Y.length;
    if (q > 0) {
      var O = (a & Yi) !== 0 && l === 0 ? r : null;
      if (o) {
        for (y = 0; y < q; y += 1)
          Y[y].nodes?.a?.measure();
        for (y = 0; y < q; y += 1)
          Y[y].nodes?.a?.fix();
      }
      Dd(e, Y, O);
    }
  }
  o && rr(() => {
    if (v !== void 0)
      for (p of v)
        p.nodes?.a?.apply();
  });
}
function jd(e, t, r, a, s, o, l, i) {
  var c = (l & zu) !== 0 ? (l & Lu) === 0 ? /* @__PURE__ */ fd(r, !1, !1) : va(r) : null, u = (l & Cu) !== 0 ? va(s) : null;
  return {
    v: c,
    i: u,
    e: Kn(() => (o(t, c ?? r, u ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function ss(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & mr) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ps(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Yr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function bs(e, t, ...r) {
  var a = new oo(e);
  Ba(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Dr);
}
function Bd(e, t, r) {
  var a = new oo(e);
  Ba(() => {
    var s = t() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, Dr);
}
const qd = () => performance.now(), Rr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => qd(),
  tasks: /* @__PURE__ */ new Set()
};
function Tc() {
  const e = Rr.now();
  Rr.tasks.forEach((t) => {
    t.c(e) || (Rr.tasks.delete(t), t.f());
  }), Rr.tasks.size !== 0 && Rr.tick(Tc);
}
function Hd(e) {
  let t;
  return Rr.tasks.size === 0 && Rr.tick(Tc), {
    promise: new Promise((r) => {
      Rr.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      Rr.tasks.delete(t);
    }
  };
}
function As(e, t) {
  wr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function Yd(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Fl(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = Yd(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Ud = (e) => e;
function Kd(e, t, r) {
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
        i = Ks(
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
function lr(e, t, r, a) {
  var s = (e & ju) !== 0, o = (e & Bu) !== 0, l = s && o, i = (e & qu) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, v = t.style.overflow, f, g;
  function w() {
    return wr(() => u ??= r()(t, a?.() ?? /** @type {P} */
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
      o || f?.abort(), f = Ks(
        t,
        w(),
        g,
        1,
        () => {
          As(t, "introstart");
        },
        () => {
          As(t, "introend"), f?.abort(), f = u = void 0, t.style.overflow = v;
        }
      );
    },
    out(R) {
      if (!o) {
        R?.(), u = void 0;
        return;
      }
      t.inert = !0, g = Ks(
        t,
        w(),
        f,
        0,
        () => {
          As(t, "outrostart");
        },
        () => {
          As(t, "outroend"), R?.();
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
  if ((p.nodes.t ??= []).push(_), s && Yo) {
    var y = i;
    if (!y) {
      for (var S = (
        /** @type {Effect | null} */
        p.parent
      ); S && (S.f & Dr) !== 0; )
        for (; (S = S.parent) && (S.f & Gn) === 0; )
          ;
      y = !S || (S.f & ga) !== 0;
    }
    y && ja(() => {
      en(() => _.in());
    });
  }
}
function Ks(e, t, r, a, s, o) {
  var l = a === 1;
  if (hu(t)) {
    var i, c = !1;
    return rr(() => {
      if (!c) {
        var y = t({ direction: l ? "in" : "out" });
        i = Ks(e, y, r, a, s, o);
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
      abort: At,
      deactivate: At,
      reset: At,
      t: () => a
    };
  const { delay: u = 0, css: d, tick: v, easing: f = Ud } = t;
  var g = [];
  if (l && r === void 0 && (v && v(0, 1), d)) {
    var w = Fl(d(0, 1));
    g.push(w, w);
  }
  var _ = () => 1 - a, p = e.animate(g, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var y = r?.t() ?? 1 - a;
    r?.abort();
    var S = a - y, R = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), T = [];
    if (R > 0) {
      var D = !1;
      if (d)
        for (var C = Math.ceil(R / 16.666666666666668), Y = 0; Y <= C; Y += 1) {
          var q = y + S * f(Y / C), O = Fl(d(q, 1 - q));
          T.push(O), D ||= O.overflow === "hidden";
        }
      D && (e.style.overflow = "hidden"), _ = () => {
        var z = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return y + S * f(z / R);
      }, v && Hd(() => {
        if (p.playState !== "running") return !1;
        var z = _();
        return v(z, 1 - z), !0;
      });
    }
    p = e.animate(T, { duration: R, fill: "forwards" }), p.onfinish = () => {
      _ = () => a, v?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = At);
    },
    deactivate: () => {
      o = At;
    },
    reset: () => {
      a === 0 && v?.(1, 0);
    },
    t: () => _()
  };
}
function nn(e, t, r) {
  ja(() => {
    var a = en(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Ac(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Ac(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function Wd() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Ac(e)) && (a && (a += " "), a += t);
  return a;
}
function lo(e) {
  return typeof e == "object" ? Wd(e) : e ?? "";
}
const jl = [...` 	
\r\f \v\uFEFF`];
function Gd(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || jl.includes(a[l - 1])) && (i === a.length || jl.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function Bl(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function Xd(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += Bl(a)), s && (r += Bl(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function Fe(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[Io]
  );
  if (l !== r || l === void 0) {
    var i = Gd(r, a, o);
    i == null ? e.removeAttribute("class") : t ? e.className = i : e.setAttribute("class", i), e[Io] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && e.classList.toggle(c, u);
    }
  return o;
}
function po(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Dt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Do]
  );
  if (s !== t) {
    var o = Xd(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Do] = t;
  } else a && (Array.isArray(a) ? (po(e, r?.[0], a[0]), po(e, r?.[1], a[1], "important")) : po(e, r, a));
  return a;
}
function os(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!no(t))
      return Ku();
    for (var a of e.options)
      a.selected = t.includes(ql(a));
    return;
  }
  for (a of e.options) {
    var s = ql(a);
    if (gd(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Rs(e) {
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
  }), ms(() => {
    t.disconnect();
  });
}
function ql(e) {
  return "__value" in e ? e.__value : e.value;
}
const Vd = Symbol("is custom element"), Zd = Symbol("is html"), Jd = bu ? "progress" : "PROGRESS";
function Pr(e, t) {
  var r = vl(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== Jd) || (e.value = t ?? "");
}
function Qd(e, t) {
  var r = vl(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ce(e, t, r, a) {
  var s = vl(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[_u] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && $d(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function vl(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[qi] ??= {
      [Vd]: e.nodeName.includes("-"),
      [Zd]: e.namespaceURI === Yu
    }
  );
}
var Hl = /* @__PURE__ */ new Map();
function $d(e) {
  var t = e.getAttribute("is") || e.nodeName, r = Hl.get(t);
  if (r) return r;
  Hl.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = du(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = sl(s);
  }
  return r;
}
function Rc(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  ed(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = mo(e) ? _o(o) : o, r(o), xt !== null && a.add(xt), await Xr(), o !== (o = t())) {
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
  en(t) == null && e.value && (r(mo(e) ? _o(e.value) : e.value), xt !== null && a.add(xt)), so(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        xt
      );
      if (a.has(o))
        return;
    }
    mo(e) && s === _o(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function mo(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function _o(e) {
  return e === "" ? null : +e;
}
class gl {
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
          gl.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var ef = /* @__PURE__ */ new gl({
  box: "border-box"
});
function Vr(e, t, r) {
  var a = ef.observe(e, () => r(e[t]));
  ja(() => (en(() => r(e[t])), a));
}
function bo(e, t) {
  return e === t || e?.[ca] === t;
}
function xn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    _n.r
  ), o = (
    /** @type {Effect} */
    kt
  );
  return ja(() => {
    var l, i;
    return so(() => {
      l = i, i = [], en(() => {
        bo(r(...i), e) || (t(e, ...i), l && bo(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & No; )
        c = c.parent;
      const u = () => {
        i && bo(r(...i), e) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), e;
}
function tf(e, t, r = t) {
  var a = e === "x", s = () => wr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  so(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), ja(s), ms(() => {
    removeEventListener("scroll", s);
  });
}
function Pc(e, t) {
  $u(window, ["resize"], () => wr(() => t(window[e])));
}
function J(e, t, r, a) {
  var s = !0, o = (r & Du) !== 0, l = (r & Fu) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ ds(
    /** @type {() => V} */
    a
  ), n(u)) : (c && (c = !1, i = l ? en(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let v;
  if (o) {
    var f = ca in e || mu in e;
    v = Ta(e, t)?.set ?? (f && t in e ? (T) => e[t] = T : void 0);
  }
  var g, w = !1;
  o ? [g, w] = Ju(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), v && (Eu(), v(g)));
  var _;
  if (_ = () => {
    var T = (
      /** @type {V} */
      e[t]
    );
    return T === void 0 ? d() : (c = !0, T);
  }, (r & Iu) === 0)
    return _;
  if (v) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(T, D) {
        return arguments.length > 0 ? ((!D || p || w) && v(D ? _() : T), T) : _();
      })
    );
  }
  var y = !1, S = ((r & Nu) !== 0 ? ds : gs)(() => (y = !1, _()));
  o && n(S);
  var R = (
    /** @type {Effect} */
    kt
  );
  return (
    /** @type {() => V} */
    (function(T, D) {
      if (arguments.length > 0) {
        const C = D ? n(S) : o ? Ot(T) : T;
        return x(S, C), y = !0, i !== void 0 && (i = C), T;
      }
      return Fr && y || (R.f & Bn) !== 0 ? S.v : n(S);
    })
  );
}
function bn(e) {
  _n === null && Hi(), It(() => {
    const t = en(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function nf(e) {
  _n === null && Hi(), bn(() => () => en(e));
}
const rf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(rf);
function af(e) {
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
async function pr(e, t = {}) {
  const r = await fetch(e + af(t));
  if (r.status === 401 && location.replace("/login"), !r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function ea(e, t) {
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
function Yl(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Gt = {
  // --- reads
  photos: (e) => pr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => pr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => pr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => pr("/api/triage/counts", { ...Yl(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => pr("/api/triage/files"),
  screen: (e, t = {}) => pr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => pr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => pr("/api/triage/page", { ...Yl(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => pr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => ea("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => ea("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => ea("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => ea("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => ea("/api/stack", e),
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
  revealPhoto: (e) => ea("/api/reveal", { id: e }),
  revealOrigin: (e) => ea("/api/reveal", { origin: e }),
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
  rebuildStatus: () => pr("/api/triage/rebuild")
};
function sf() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function zc(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const Ul = ["B", "KB", "MB", "GB", "TB"];
function qn(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < Ul.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${Ul[r]}`;
}
function yt(e) {
  return (Number(e) || 0).toLocaleString();
}
const [of, lf] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Lr(e, t = "long") {
  return (t === "long" ? of : lf).format(io(e));
}
const cf = new Intl.DateTimeFormat(void 0, { month: "long" }), pl = new Intl.DateTimeFormat(void 0, { month: "short" }), uf = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Cc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function io(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function df(e) {
  return e ? { name: pl.format(io(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function ff(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = io(e);
  return {
    month: pl.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: Cc.format(r)
  };
}
function hf(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = io(e), s = e.slice(0, 4), o = uf.format(a), l = Cc.format(a);
  return t && r >= 164 ? [[(r >= 202 ? cf : pl).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const ml = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Oc = "photos.days";
function vf() {
  const e = localStorage.getItem(Oc);
  return ml.some(({ value: t }) => t === e) ? e : "above";
}
function gf(e) {
  return localStorage.setItem(Oc, e), e;
}
async function Mr(e, t) {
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
const Kl = 2e3, Un = {
  status: () => Mr(""),
  drives: () => Mr("/drives"),
  shots: () => Mr("/shots"),
  pick: () => Mr("/pick", {}),
  scan: (e) => Mr("/scan", e === void 0 ? {} : { source: e }),
  add: () => Mr("/add", {}),
  stop: () => Mr("/stop", {}),
  drop: () => Mr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += Kl)
      await Mr("/choose", { [e]: t.slice(r, r + Kl) });
  }
}, Wo = (e) => `/api/import/t/${e.s}.webp`, pf = (e) => `/api/import/p/${e.s}.webp`, mf = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, Ws = (e) => mf[e.hint], Lc = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", Go = (e) => e ? Lr(e) : "No reliable date";
function _f(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function co(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const Xo = (e, t, r = t + "s") => `${yt(e)} ${e === 1 ? t : r}`, Vo = (e, t) => [e && Xo(e, "photo"), t && Xo(t, "video")].filter(Boolean).join(" and "), Zo = "http://www.w3.org/2000/svg", ra = {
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
  ...ra,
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
}, bf = [
  { dark: "tint", light: "tintLight", base: ra },
  { dark: "sheet", light: "sheetLight", base: zr },
  { dark: "control", light: "controlLight", base: zr },
  { dark: "ink", light: "inkLight", base: zr },
  { dark: "tally", light: "tallyLight", base: zr },
  { dark: "tallyInk", light: "tallyInkLight", base: zr }
], Jo = /* @__PURE__ */ new Set();
let Wn = { ...zr };
function wf() {
  return Wn;
}
function wo(e) {
  Wn = kf(e), _l();
  for (const t of Jo) t(Wn);
  return Wn;
}
function yf(e) {
  return Jo.add(e), () => Jo.delete(e);
}
function ls(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function xf(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: gn(ls(e.r, t.r), 0, 255),
    g: gn(ls(e.g, t.g), 0, 255),
    b: gn(ls(e.b, t.b), 0, 255),
    a: gn(ls(e.a, t.a), 0, 1)
  };
}
function kf(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(zr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = xf(t[a], s) : r[a] = ls(t[a], s);
  return r;
}
function Hn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Zt(a, 3)})`;
}
function Zt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function Wl(e, t) {
  const r = 0.4 + gn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - gn(t, 0, 100) / 100) };
}
function Gl(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? gn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return gn(o ** (0.1 + gn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Sf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Mf(e, t, r) {
  const a = gn(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let g = 0; g <= u; g++) {
    const w = g / u * (Math.PI / 2);
    d.push([l * Math.cos(w) ** (2 / a), l * Math.sin(w) ** (2 / a)]);
  }
  const v = [], f = (g, w, _, p) => {
    let y = Math.atan2(g, -w);
    y < 0 && (y += Math.PI * 2);
    let S = Math.atan2(p, _);
    S < 0 && (S += Math.PI * 2);
    const R = Zt(Gl(S, r), 3);
    v.push(`rgba(255, 255, 255, ${R}) ${Zt(y / (Math.PI * 2) * 100, 2)}%`);
  };
  f(0, -o, 0, 1);
  for (const [g, w, _] of Sf)
    for (let p = 0; p <= u; p++) {
      const [y, S] = d[_ ? u - p : p];
      f(g * (i + y), w * (c + S), g * y ** (a - 1), -w * S ** (a - 1));
    }
  return v.push(`rgba(255, 255, 255, ${Zt(Gl(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${v.join(", ")})`;
}
function _l() {
  const e = Wn, t = document.documentElement.style, r = Wl(e.refFresnelRange, e.refFresnelHardness), a = Wl(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Zt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Zt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Hn(e.tint)), t.setProperty("--glass-tint-light", Hn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Hn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Hn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Hn(e.control)), t.setProperty("--glass-ctl-light", Hn(e.controlLight)), t.setProperty("--glass-text-dark", Hn(e.ink)), t.setProperty("--glass-text-light", Hn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Hn(e.tally)), t.setProperty("--glass-tint-tally-light", Hn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Hn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Hn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Zt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Zt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Zt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Zt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Zt(e.shadowX)}px ${Zt(-e.shadowY)}px ${Zt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Zt(gn(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Zt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Zt(Math.log2(gn(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Zt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Zt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Zt(gn(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Zt(a.width)}px`), t.setProperty("--glass-glare-blur", `${Zt(a.blur)}px`);
}
function gn(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function Ef(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Tf = 0.75;
function Af(e, t, r) {
  const a = e / 2, s = t / 2, o = gn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), u = (f, g) => Ef(f - a, g - s, a, s, l, o), d = 256, v = new Float32Array(d + 1);
  for (let f = 0; f <= d; f++) {
    const g = 1 - f / d, w = Math.asin(gn(g * g, 0, 1)), _ = Math.asin(gn(Math.sin(w) / c, 0, 1));
    v[f] = Math.tan(w - _) * i;
  }
  return (f, g) => {
    const w = Math.max(-u(f, g), Tf);
    if (w >= i) return null;
    const _ = v[Math.round(w / i * d)];
    if (_ === 0) return null;
    const p = 0.75, y = u(f + p, g) - u(f - p, g), S = u(f, g + p) - u(f, g - p), R = Math.hypot(y, S);
    if (R === 0) return null;
    const T = -_ / R;
    return { dx: y * T, dy: S * T };
  };
}
function Rf(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, v = new Float32Array(d), f = new Float32Array(d);
  let g = 0;
  for (let _ = 0; _ < o; _++)
    for (let p = 0; p < s; p++) {
      const y = a((p + 0.5) / r, (_ + 0.5) / r);
      if (!y) continue;
      const S = _ * s + p;
      v[S] = y.dx, f[S] = y.dy;
      const R = Math.hypot(y.dx, y.dy);
      R > g && (g = R);
    }
  const w = g > 0 ? 127 / g : 0;
  for (let _ = 0; _ < d; _++) {
    const p = _ * 4;
    u[p] = 128 + gn(Math.round(v[_] * w), -127, 127), u[p + 1] = 128 + gn(Math.round(f[_] * w), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: g * 2 };
}
const yo = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function xo(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Zt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const Pf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let ya = null, zf = 0;
function Cf() {
  if (ya) return ya;
  const e = document.createElementNS(Zo, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), ya = document.createElementNS(Zo, "defs"), e.appendChild(ya), document.body.appendChild(e), ya.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Pf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, ya;
}
function rn(e) {
  const t = `glass-refract-${++zf}`, r = document.createElementNS(Zo, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Cf().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", Wn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Wn.blurEdge ? d : "");
  }
  function f() {
    const T = getComputedStyle(e), D = T.borderTopLeftRadius, C = Number.parseFloat(T.getPropertyValue("--glass-roundness"));
    return {
      ...Wn,
      shapeRadius: D.endsWith("px") ? Number.parseFloat(D) : Wn.shapeRadius,
      shapeRoundness: C ? 2 ** C : Wn.shapeRoundness
    };
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", Mf(a, s, f()));
  }
  function w() {
    if (a < 2 || s < 2) return;
    const T = f(), D = Rf(a, s, o, Af(a, s, T)), C = T.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${D.url}" result="map"/>` + xo(D.scale * (1 + C), yo[0], "r") + xo(D.scale, yo[1], "g") + xo(D.scale * (1 - C), yo[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, v();
    const Y = getComputedStyle(e).backdropFilter.includes("url(");
    Y || (d = "", v()), e.classList.toggle("bends", Y), u = c.map((q) => Wn[q]).join(" ");
  }
  function _() {
    i || (i = requestAnimationFrame(() => {
      i = 0, w();
    }));
  }
  const p = new ResizeObserver(([T]) => {
    const D = T.borderBoxSize?.[0], C = D ? { w: Math.round(D.inlineSize), h: Math.round(D.blockSize) } : { w: Math.round(T.contentRect.width), h: Math.round(T.contentRect.height) };
    C.w === a && C.h === s || (a = C.w, s = C.h, g(), _());
  });
  p.observe(e);
  let y = null;
  function S() {
    y?.removeEventListener("change", S), o = devicePixelRatio, y = matchMedia(`(resolution: ${o}dppx)`), y.addEventListener("change", S), _();
  }
  S();
  const R = yf(() => {
    g(), c.map((T) => Wn[T]).join(" ") !== u ? _() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), R(), p.disconnect(), y.removeEventListener("change", S), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Of = /* @__PURE__ */ A('<h2 class="svelte-6fjrsh"> </h2>'), Lf = /* @__PURE__ */ A("<section><!> <!></section>");
function bl(e, t) {
  let r = J(t, "title", 3, ""), a = J(t, "middle", 3, !1);
  var s = Lf();
  let o;
  var l = h(s);
  {
    var i = (u) => {
      var d = Of(), v = h(d);
      H(() => B(v, r())), k(u, d);
    };
    Q(l, (u) => {
      r() && u(i);
    });
  }
  var c = m(l, 2);
  bs(c, () => t.children), nn(s, (u) => rn?.(u)), H(() => o = Fe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), k(e, s);
}
var Nf = /* @__PURE__ */ A('<span class="where svelte-7wjaef"> </span>'), If = /* @__PURE__ */ Nn('<path d="m15 25 6.5 6.5L34 18"></path>'), Df = /* @__PURE__ */ Nn('<path d="M24 14v13M24 33.5v.1"></path>'), Ff = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), jf = /* @__PURE__ */ A(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Bf = /* @__PURE__ */ A('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), qf = /* @__PURE__ */ A('<li class="dim svelte-7wjaef"> </li>'), Hf = /* @__PURE__ */ A('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Yf = /* @__PURE__ */ A('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Uf = /* @__PURE__ */ A('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Kf(e, t) {
  Rt(t, !0);
  const r = (i) => {
    var c = Nf(), u = h(c);
    H(
      (d) => {
        ce(c, "title", t.batch.source), B(u, d);
      },
      [() => co(t.batch.source)]
    ), k(i, c);
  }, a = /* @__PURE__ */ I(() => t.batch.summary), s = /* @__PURE__ */ I(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ I(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ I(() => [
    [
      "Added",
      Vo(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && qn(n(a).bytes)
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
  bl(e, {
    middle: !0,
    children: (i, c) => {
      var u = Uf(), d = Ze(u);
      let v;
      var f = m(h(d));
      {
        var g = (q) => {
          var O = If();
          k(q, O);
        }, w = (q) => {
          var O = Df();
          k(q, O);
        };
        Q(f, (q) => {
          n(a).complete ? q(g) : q(w, -1);
        });
      }
      var _ = m(d, 2);
      {
        var p = (q) => {
          var O = Ff(), z = m(Ze(O), 2), W = m(h(z));
          r(W), k(q, O);
        }, y = (q) => {
          var O = jf(), z = m(Ze(O), 2), W = h(z);
          r(W), k(q, O);
        }, S = (q) => {
          var O = Hf(), z = m(Ze(O), 2), W = h(z), F = m(W);
          r(F);
          var $ = m(F), ee = m(z, 2), Se = h(ee);
          _t(Se, 17, () => n(a).problems, (X) => X.name + X.why, (X, Re) => {
            var fe = Bf(), me = h(fe), ke = h(me), ae = m(me, 2), we = h(ae);
            H(() => {
              B(ke, n(Re).name), B(we, n(Re).why);
            }), k(X, fe);
          });
          var le = m(Se, 2);
          {
            var de = (X) => {
              var Re = qf(), fe = h(Re);
              H((me) => B(fe, `and ${me ?? ""} more`), [
                () => yt(n(a).problem_count - n(a).problems.length)
              ]), k(X, Re);
            };
            Q(le, (X) => {
              n(a).problem_count > n(a).problems.length && X(de);
            });
          }
          H(
            (X) => {
              B(W, `${X ?? ""} in `), B($, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => Xo(n(a).problem_count, "file")]
          ), k(q, O);
        };
        Q(_, (q) => {
          n(a).complete ? q(p) : n(a).checked ? q(S, -1) : q(y, 1);
        });
      }
      var R = m(_, 2);
      _t(R, 21, () => n(l), ([q, O]) => q, (q, O) => {
        var z = /* @__PURE__ */ I(() => ia(n(O), 2));
        let W = () => n(z)[0], F = () => n(z)[1];
        var $ = Yf(), ee = h($), Se = h(ee), le = m(ee), de = h(le);
        H(() => {
          B(Se, W()), B(de, F());
        }), k(q, $);
      });
      var T = m(R, 2), D = h(T), C = m(D, 2), Y = h(C);
      H(() => {
        v = Fe(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), B(Y, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), Z("click", D, function(...q) {
        t.onread?.apply(this, q);
      }), Z("click", C, () => {
        t.onread(), location.assign("/");
      }), k(i, u);
    },
    $$slots: { default: !0 }
  }), Pt();
}
Nt(["click"]);
const Wf = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function wl(e) {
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
    const [c, u] = Wf[e.key] ?? [];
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
function Gs(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Xs(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var Gf = /* @__PURE__ */ A('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Xf = /* @__PURE__ */ A('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Nc(e, t) {
  Rt(t, !0);
  let r = J(t, "items", 19, () => []), a = J(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ ne(null), o = /* @__PURE__ */ ne(0), l = /* @__PURE__ */ ne(0);
  It(() => {
    x(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), x(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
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
  var c = Xf();
  jt("pointerdown", cn, (d) => n(s) && !n(s).contains(d.target) && a()()), jt("scroll", cn, () => a()()), jt("blur", cn, () => a()()), jt("keydown", cn, (d) => (d.key === "Escape" || d.key === "Tab") && a()());
  let u;
  _t(c, 21, r, (d) => d.label, (d, v) => {
    var f = Gf(), g = h(f), w = h(g);
    H(() => B(w, n(v).label)), Z("click", f, () => i(n(v))), k(d, f);
  }), xn(c, (d) => x(s, d), () => n(s)), nn(c, (d) => rn?.(d)), H(() => u = Dt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), Z("keydown", c, function(...d) {
    wl?.apply(this, d);
  }), Z("contextmenu", c, (d) => d.preventDefault()), lr(1, c, () => Gs, () => ({ duration: 140 })), lr(2, c, () => Gs, () => ({ duration: 90 })), k(e, c), Pt();
}
Nt(["keydown", "contextmenu", "click"]);
var Vf = /* @__PURE__ */ A('<button class="menu svelte-boz1c"> </button>'), Zf = /* @__PURE__ */ A('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function ko(e, t) {
  Rt(t, !0);
  let r = J(t, "no", 3, "Keep reviewing"), a = J(t, "lasting", 3, !1), s = /* @__PURE__ */ ne(void 0);
  It(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = Zf(), l = h(o), i = h(l), c = h(i), u = m(i, 2);
  bs(u, () => t.children);
  var d = m(u, 2), v = h(d);
  {
    var f = (p) => {
      var y = Vf(), S = h(y);
      H(() => B(S, r())), Z("click", y, function(...R) {
        t.onno?.apply(this, R);
      }), k(p, y);
    };
    Q(v, (p) => {
      r() && p(f);
    });
  }
  var g = m(v, 2);
  let w;
  var _ = h(g);
  nn(o, (p) => rn?.(p)), xn(o, (p) => x(s, p), () => n(s)), H(() => {
    ce(o, "aria-label", t.title), B(c, t.title), w = Fe(g, 1, "menu svelte-boz1c", null, w, { go: !a(), lasting: a() }), B(_, t.yes);
  }), jt("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), Z("click", o, (p) => p.target === n(s) && t.onno()), Z("keydown", o, (p) => p.stopPropagation()), Z("click", g, function(...p) {
    t.onyes?.apply(this, p);
  }), k(e, o), Pt();
}
Nt(["click", "keydown"]);
const ta = 236, Jf = 300, Ea = 6, Is = 8, Qo = 12, Qf = 42, Xl = 58, Ic = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Dc(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: Lc(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function $f(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = Vl(r, s, a, t)), s = [];
  }, l = Dc(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((v) => v.index ?? []));
    r.push({ day: i, top: a, height: Xl, indices: u }), a += Xl;
    for (const d of c) {
      const v = { unit: d, items: d.items, first: !0, last: !0 };
      if (na([v], t) < ta * 0.8) {
        o();
        const w = [[]];
        for (const p of d.items)
          na([{ unit: d, items: w.at(-1) }], t) <= ta && w.push([]), w.at(-1).push(p);
        const _ = na([{ unit: d, items: w[0] }], t);
        w.forEach((p, y) => {
          const S = y === w.length - 1;
          a = Vl(r, [{ unit: d, items: p, first: !y, last: S }], a, t, _);
        });
        continue;
      }
      const f = na(s, t), g = na([...s, v], t);
      s.length && g < ta && ta / g > f / ta && o(), s.push(v), na(s, t) <= ta && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const Ra = (e) => e.unit.items.length > 1;
function Fc(e, t) {
  return Ra(e) || Ra(t) ? Qo : Ea;
}
function na(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Ea * (s.items.length - 1) + (Ra(s) ? Is * 2 : 0), o && (r -= Fc(e[o - 1], s));
    for (const l of s.items) a += Ic(l);
  }), a ? r / a : 1 / 0;
}
function Vl(e, t, r, a, s = 0) {
  const o = na(t, a), l = s ? Math.min(o, s) : o <= Jf ? o : ta, i = Math.round(l), c = t.some(Ra), { first: u, last: d } = t[0], v = c && u ? Qf : 0, f = d ? Is : Ea;
  c && e.at(-1)?.panels?.length === 0 && (r += Qo - Ea);
  const g = [], w = [];
  let _ = 0;
  t.forEach((y, S) => {
    S && (_ += Fc(t[S - 1], y));
    const R = Math.round(_);
    if (Ra(y) && (_ += Is), y.items.forEach((T, D) => {
      D && (_ += Ea);
      const C = Math.round(_);
      _ += Ic(T) * l, g.push({ index: T.index, twin: T.twin, x: C, y: v, w: Math.round(_) - C, h: i });
    }), Ra(y)) {
      _ += Is;
      const { g: T, size: D } = y.unit, C = s ? a : Math.round(_) - R;
      w.push({ g: T, size: D, x: R, w: C, h: v + i + f, label: u, last: d });
    }
  });
  const p = v + i + (c ? f : 0);
  return e.push({ top: r, height: p, tiles: g, panels: w }), r + p + (c ? d ? Qo : 0 : Ea);
}
function eh(e, t, r) {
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
function th(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function So(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Ds = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function jc(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const nh = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Zl(e, t, r, a = jc(t)) {
  const s = t.filter((l) => Ds[e].has(l, a, r)), o = Dc(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function rh(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Bc(e) {
  try {
    const t = Uint8Array.from(atob(e), (F) => F.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, u = (a >> 3 & 63) / 63, d = (a >> 9 & 63) / 63, v = a >> 15, f = Math.max(3, v ? c ? 5 : 7 : a & 7), g = Math.max(3, v ? a & 7 : c ? 5 : 7);
    let w = c ? 6 : 5, _ = 0;
    const p = (F, $, ee) => {
      const Se = [];
      for (let le = 0; le < $; le++)
        for (let de = le ? 0 : 1; de * $ < F * ($ - le); de++) {
          const X = t[w + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          Se.push((X / 7.5 - 1) * ee);
        }
      return Se;
    }, y = p(f, g, i), S = p(3, 3, u * 1.25), R = p(3, 3, d * 1.25), T = f / g, D = Math.max(1, Math.round(T > 1 ? 32 : 32 * T)), C = Math.max(1, Math.round(T > 1 ? 32 / T : 32)), Y = document.createElement("canvas");
    Y.width = D, Y.height = C;
    const q = Y.getContext("2d", { willReadFrequently: !0 }), O = q.createImageData(D, C), z = [], W = [];
    for (let F = 0, $ = 0; F < C; F++)
      for (let ee = 0; ee < D; ee++, $ += 4) {
        let Se = s, le = o, de = l;
        for (let me = 0; me < f; me++) z[me] = Math.cos(Math.PI / D * (ee + 0.5) * me);
        for (let me = 0; me < g; me++) W[me] = Math.cos(Math.PI / C * (F + 0.5) * me);
        for (let me = 0, ke = 0; me < g; me++)
          for (let ae = me ? 0 : 1; ae * g < f * (g - me); ae++, ke++)
            Se += y[ke] * z[ae] * W[me] * 2;
        for (let me = 0, ke = 0; me < 3; me++)
          for (let ae = me ? 0 : 1; ae < 3 - me; ae++, ke++) {
            const we = z[ae] * W[me] * 2;
            le += S[ke] * we, de += R[ke] * we;
          }
        const X = Se - 2 / 3 * le, Re = (3 * Se - X + de) / 2, fe = Re - de;
        O.data[$] = Math.max(0, Math.min(255, Math.round(255 * Re))), O.data[$ + 1] = Math.max(0, Math.min(255, Math.round(255 * fe))), O.data[$ + 2] = Math.max(0, Math.min(255, Math.round(255 * X))), O.data[$ + 3] = 255;
      }
    return q.putImageData(O, 0, 0), Y.toDataURL();
  } catch {
    return null;
  }
}
var ah = /* @__PURE__ */ A("<span> </span>"), sh = /* @__PURE__ */ A('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), oh = /* @__PURE__ */ A('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function lh(e, t) {
  Rt(t, !0);
  const r = /* @__PURE__ */ I(() => [
    t.best && "Best",
    Ws(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = oh();
  let s, o;
  var l = h(a), i = h(l), c = m(l, 2);
  _t(c, 20, () => n(r), (g) => g, (g, w) => {
    var _ = ah();
    let p;
    var y = h(_);
    H(
      (S) => {
        p = Fe(_, 1, "svelte-1q5l86f", null, p, S), B(y, w);
      },
      [
        () => ({ best: w === "Best", hint: w === Ws(t.shot) })
      ]
    ), k(g, _);
  });
  var u = m(c, 2), d = h(u);
  {
    var v = (g) => {
      var w = un("Discard");
      k(g, w);
    }, f = (g) => {
      var w = sh(), _ = Ze(w), p = h(_);
      H(() => B(p, t.shot.old ? "Turned down before" : "Discarded")), k(g, w);
    };
    Q(d, (g) => {
      t.kept ? g(v) : g(f, -1);
    });
  }
  H(
    (g, w) => {
      s = Fe(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ce(a, "data-shot", t.shot.s), ce(a, "data-at", t.box.index), o = Dt(a, "", o, g), ce(l, "aria-label", t.shot.files[0]), ce(i, "src", w), ce(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Bc(t.shot.th)})` : null
      }),
      () => Wo(t.shot)
    ]
  ), Z("contextmenu", a, function(...g) {
    t.onmenu?.apply(this, g);
  }), Z("click", l, function(...g) {
    t.onopen?.apply(this, g);
  }), Z("click", u, function(...g) {
    t.onflip?.apply(this, g);
  }), k(e, a), Pt();
}
Nt(["contextmenu", "click"]);
const qc = "photos.theme", Hc = "dark";
function yl() {
  return document.documentElement.dataset.theme === "light" ? "light" : Hc;
}
function ih() {
  const e = localStorage.getItem(qc), t = e === "dark" || e === "light" ? e : Hc;
  return document.documentElement.dataset.theme = t, t;
}
function xl(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(qc, e), e;
}
var ch = /* @__PURE__ */ Nn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), uh = /* @__PURE__ */ Nn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), dh = /* @__PURE__ */ A('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function $o(e, t) {
  Rt(t, !0);
  let r = /* @__PURE__ */ ne(Ot(yl()));
  const a = /* @__PURE__ */ I(() => n(r) === "dark" ? "White background" : "Black background");
  var s = dh(), o = h(s), l = h(o);
  {
    var i = (u) => {
      var d = ch();
      k(u, d);
    }, c = (u) => {
      var d = uh();
      k(u, d);
    };
    Q(l, (u) => {
      n(r) === "dark" ? u(i) : u(c, -1);
    });
  }
  H(() => {
    ce(s, "title", n(a)), ce(s, "aria-label", n(a));
  }), Z("click", s, () => x(r, xl(n(r) === "dark" ? "light" : "dark"), !0)), k(e, s), Pt();
}
Nt(["click"]);
var fh = /* @__PURE__ */ A('<h1 class="svelte-1i8pk67">Add photos</h1>'), hh = /* @__PURE__ */ A('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Yc(e, t) {
  Rt(t, !0);
  let r = J(t, "children", 3, void 0), a = J(t, "wide", 3, !1), s = J(t, "height", 15, 0);
  var o = hh();
  let l;
  var i = h(o), c = h(i), u = h(c), d = m(c, 2), v = h(d);
  {
    var f = (p) => {
      var y = Xn(), S = Ze(y);
      bs(S, r), k(p, y);
    }, g = (p) => {
      var y = fh();
      k(p, y);
    };
    Q(v, (p) => {
      r() ? p(f) : p(g, -1);
    });
  }
  var w = m(d, 2), _ = h(w);
  $o(_, {}), nn(i, (p) => rn?.(p)), ja(() => Vr(i, "clientHeight", s)), H(() => l = Fe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), Z("click", u, () => location.assign("/")), k(e, o), Pt();
}
Nt(["click"]);
var vh = /* @__PURE__ */ A('<span class="hint svelte-nogjv9"> </span>'), gh = /* @__PURE__ */ A('<img alt="" decoding="sync" draggable="false"/>'), ph = /* @__PURE__ */ A('<figcaption class="svelte-nogjv9">New</figcaption>'), mh = /* @__PURE__ */ A('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), _h = /* @__PURE__ */ A('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), bh = /* @__PURE__ */ A('<span class="best svelte-nogjv9">Best</span> ', 1), wh = /* @__PURE__ */ A('<span class="which svelte-nogjv9"><!> alike</span>'), yh = /* @__PURE__ */ A('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), xh = /* @__PURE__ */ A('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function kh(e, t) {
  Rt(t, !0);
  const r = 15, a = /* @__PURE__ */ I(() => t.members[t.index]), s = /* @__PURE__ */ I(() => n(a).twin ?? t.group.find((re) => re.twin)?.twin), o = /* @__PURE__ */ I(() => {
    const re = t.members.findIndex((Ye) => Ye.g === n(a).g), Pe = t.members.filter((Ye) => Ye.g === n(a).g).length, Ge = Pe > r ? t.index : re + Math.floor((Pe - 1) / 2), it = Math.max(0, Math.min(Ge - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(it, it + r).map((Ye, qe) => ({ item: Ye, at: it + qe }));
  }), l = /* @__PURE__ */ I(() => t.members.map((re, Pe) => ({ item: re, at: Pe })).filter(({ item: re, at: Pe }) => Math.abs(Pe - t.index) < 2 || re.g === n(a).g && Math.abs(Pe - t.index) < 12));
  let i = /* @__PURE__ */ ne(0), c = /* @__PURE__ */ ne(0);
  function u(re) {
    if (!re.w || !re.h) return { w: n(i), h: n(c) };
    const Pe = Math.min(n(i) / re.w, n(c) / re.h);
    return { w: Math.round(re.w * Pe), h: Math.round(re.h * Pe) };
  }
  let d = /* @__PURE__ */ ne(null);
  It(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ ne(null);
  It(() => {
    t.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var f = xh(), g = h(f), w = h(g), _ = h(w), p = m(w, 2), y = h(p), S = m(p, 2);
  {
    var R = (re) => {
      var Pe = vh(), Ge = h(Pe);
      H((it) => B(Ge, it), [() => Ws(n(a))]), k(re, Pe);
    }, T = /* @__PURE__ */ I(() => Ws(n(a)));
    Q(S, (re) => {
      n(T) && re(R);
    });
  }
  var D = m(S, 4), C = h(D), Y = m(D, 2);
  nn(Y, (re) => rn?.(re));
  var q = m(g, 2), O = h(q);
  nn(O, (re) => rn?.(re));
  var z = m(O, 2);
  let W;
  var F = h(z);
  _t(F, 21, () => n(l), ({ item: re, at: Pe }) => re.s, (re, Pe) => {
    let Ge = () => n(Pe).item, it = () => n(Pe).at;
    const Ye = /* @__PURE__ */ I(() => u(Ge()));
    var qe = gh();
    let nt, at;
    H(
      (st, dt) => {
        ce(qe, "src", st), nt = Fe(qe, 1, "svelte-nogjv9", null, nt, { now: it() === t.index }), at = Dt(qe, "", at, dt);
      },
      [
        () => pf(Ge()),
        () => ({
          width: `${n(Ye).w ?? ""}px`,
          height: `${n(Ye).h ?? ""}px`,
          "background-image": `url(${Wo(Ge()) ?? ""})`
        })
      ]
    ), k(re, qe);
  });
  var $ = m(F, 2);
  {
    var ee = (re) => {
      var Pe = ph();
      k(re, Pe);
    };
    Q($, (re) => {
      n(s) && re(ee);
    });
  }
  var Se = m(z, 2);
  {
    var le = (re) => {
      const Pe = /* @__PURE__ */ I(() => u(n(s)));
      var Ge = mh(), it = h(Ge), Ye = h(it);
      let qe;
      var nt = m(it, 2), at = h(nt);
      H(
        (st) => {
          ce(Ye, "src", `/d/${n(s).s ?? ""}.webp`), qe = Dt(Ye, "", qe, {
            width: `${n(Pe).w ?? ""}px`,
            height: `${n(Pe).h ?? ""}px`
          }), B(at, `Already in your library${st ?? ""}`);
        },
        [
          () => n(s).t ? `, ${Go(n(s).t.slice(0, 10))}` : ""
        ]
      ), k(re, Ge);
    };
    Q(Se, (re) => {
      n(s) && re(le);
    });
  }
  var de = m(Se, 2);
  nn(de, (re) => rn?.(re));
  var X = m(q, 2), Re = h(X);
  _t(Re, 21, () => n(o), ({ item: re, at: Pe }) => re.s, (re, Pe) => {
    let Ge = () => n(Pe).item, it = () => n(Pe).at;
    var Ye = _h();
    let qe;
    var nt = h(Ye);
    H(
      (at) => {
        qe = Fe(Ye, 1, "small svelte-nogjv9", null, qe, {
          now: it() === t.index,
          out: !t.kept[Ge().s],
          linked: it() > 0 && t.members[it() - 1].g === Ge().g
        }), ce(Ye, "aria-label", Ge().files[0]), ce(nt, "src", at);
      },
      [() => Wo(Ge())]
    ), Z("click", Ye, () => t.ongo(it() - t.index)), k(re, Ye);
  }), xn(Re, (re) => x(v, re), () => n(v));
  var fe = m(Re, 2), me = h(fe);
  {
    var ke = (re) => {
      var Pe = wh(), Ge = h(Pe);
      {
        var it = (qe) => {
          var nt = bh(), at = m(Ze(nt));
          H(() => B(at, ` of ${t.group.length ?? ""}`)), k(qe, nt);
        }, Ye = (qe) => {
          var nt = un();
          H((at) => B(nt, `${at ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), k(qe, nt);
        };
        Q(Ge, (qe) => {
          t.best ? qe(it) : qe(Ye, -1);
        });
      }
      k(re, Pe);
    };
    Q(me, (re) => {
      t.group.length > 1 && re(ke);
    });
  }
  var ae = m(me, 2);
  let we;
  var Te = h(ae), be = m(ae, 2), ge = h(be), Ne = m(ge), $e = h(Ne), se = m(be, 2);
  {
    var Le = (re) => {
      var Pe = yh();
      Z("click", Pe, function(...Ge) {
        t.onbest?.apply(this, Ge);
      }), k(re, Pe);
    };
    Q(se, (re) => {
      t.group.length > 1 && re(Le);
    });
  }
  nn(fe, (re) => rn?.(re)), xn(f, (re) => x(d, re), () => n(d)), H(
    (re, Pe, Ge, it) => {
      ce(f, "aria-label", n(a).files[0]), B(_, re), B(y, `${Pe ?? ""}${Ge ?? ""} · ${it ?? ""}`), B(C, `${t.index + 1} of ${t.members.length ?? ""}`), O.disabled = t.index === 0, W = Fe(z, 1, "svelte-nogjv9", null, W, { out: !t.kept[n(a).s] }), de.disabled = t.index === t.members.length - 1, we = Fe(ae, 1, "state svelte-nogjv9", null, we, { gone: !t.kept[n(a).s] }), B(Te, t.kept[n(a).s] ? "Keeping" : "Discarded"), B(ge, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), B($e, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Go(Lc(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => qn(n(a).bytes)
    ]
  ), jt("cancel", f, (re) => {
    re.preventDefault(), t.onclose();
  }), jt("wheel", f, (re) => re.preventDefault()), Z("click", Y, function(...re) {
    t.onclose?.apply(this, re);
  }), Z("click", O, () => t.ongo(-1)), Vr(F, "clientWidth", (re) => x(i, re)), Vr(F, "clientHeight", (re) => x(c, re)), Z("click", de, () => t.ongo(1)), Z("click", be, function(...re) {
    t.onflip?.apply(this, re);
  }), k(e, f), Pt();
}
Nt(["click"]);
var Sh = /* @__PURE__ */ A('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Mh = /* @__PURE__ */ A('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Eh = /* @__PURE__ */ A('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Th = /* @__PURE__ */ A("<div><!></div>"), Ah = /* @__PURE__ */ A('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Rh = /* @__PURE__ */ A('<div class="row svelte-1bn1j5r"><!> <!></div>'), Ph = /* @__PURE__ */ A('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), zh = /* @__PURE__ */ A('<p class="empty svelte-1bn1j5r"> </p>'), Ch = /* @__PURE__ */ A('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Oh = /* @__PURE__ */ A('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Jl = /* @__PURE__ */ A("<li> </li>"), Lh = /* @__PURE__ */ A('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Nh = /* @__PURE__ */ A("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Ih = /* @__PURE__ */ A('<kbd class="svelte-1bn1j5r"> </kbd>'), Dh = /* @__PURE__ */ A('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Fh = /* @__PURE__ */ A('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), jh = /* @__PURE__ */ A('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Bh(e, t) {
  Rt(t, !0);
  let r = J(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ ne([]), o = /* @__PURE__ */ ne(Ot({})), l = /* @__PURE__ */ ne(!1), i = /* @__PURE__ */ ne(""), c = /* @__PURE__ */ ne("all"), u = /* @__PURE__ */ ne([]), d = /* @__PURE__ */ ne(
    0
    // what a key acts on
  ), v = /* @__PURE__ */ ne(
    !1
    // drawn round it once a key has been used
  ), f = !1, g = /* @__PURE__ */ ne(!1), w = /* @__PURE__ */ ne(
    ""
    // "add", "cancel" or "keys"
  ), _ = /* @__PURE__ */ ne([]), p = /* @__PURE__ */ ne(
    null
    // `{x, y, shot}` under a right click
  ), y = /* @__PURE__ */ ne(0), S = /* @__PURE__ */ ne(0), R = /* @__PURE__ */ ne(800), T = /* @__PURE__ */ ne(56);
  const D = /* @__PURE__ */ I(() => jc(n(s))), C = /* @__PURE__ */ I(() => new Set([...n(D).values()].filter((U) => U.length > 1).map((U) => So(U).s))), Y = /* @__PURE__ */ I(() => $f(n(u), n(y))), q = /* @__PURE__ */ I(() => n(Y).rows.filter((U) => U.top + U.height > n(S) - a && U.top < n(S) + n(R) + a)), O = /* @__PURE__ */ I(() => {
    const U = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const V of n(s))
      n(o)[V.s] ? (U.keeping += 1, U.bytes += V.bytes, V.k === "video" && (U.videos += 1)) : V.old || (U.discarding += 1);
    return U;
  }), z = /* @__PURE__ */ I(() => Vo(n(O).keeping - n(O).videos, n(O).videos)), W = /* @__PURE__ */ I(() => Object.keys(Ds).map((U) => [
    U,
    n(s).reduce((V, Ee) => V + (Ds[U].has(Ee, n(D), n(o)) ? 1 : 0), 0)
  ]));
  async function F() {
    try {
      x(s, nh((await Un.shots()).shots)), x(o, Object.fromEntries(n(s).map((U) => [U.s, U.keep])), !0), n(l) ? x(u, Zl(n(c), n(s), n(o))) : await le(ee.view ?? n(c)), x(l, !0);
    } catch (U) {
      x(i, U.message, !0);
    }
  }
  const $ = "photos.import.places";
  let ee = {};
  const Se = () => {
    n(l) && (ee = {
      ...ee,
      of: t.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem($, JSON.stringify(ee)));
  };
  bn(() => {
    const U = JSON.parse(sessionStorage.getItem($) ?? "{}");
    U.of === t.batch.created_at && (ee = U), F();
  });
  async function le(U) {
    Se();
    const V = U === n(c) && n(l) ? 0 : ee[U] ?? 0;
    x(c, U, !0), x(u, Zl(U, n(s), n(o), n(D))), x(d, 0), x(v, f = !1, !0), await Xr(), scrollTo(0, V);
  }
  let de = Promise.resolve();
  function X(U) {
    for (const [V, Ee] of U) n(o)[V] = Ee;
    de = de.then(async () => {
      try {
        for (const V of [!0, !1]) {
          const Ee = U.filter((Ie) => Ie[1] === V).map((Ie) => Ie[0]);
          Ee.length && await Un.choose(V ? "keep" : "discard", Ee);
        }
        x(i, "");
      } catch (V) {
        await F(), x(i, `That was not saved. ${V.message}`);
      }
    });
  }
  function Re(U) {
    const V = U.filter(([Ee, Ie]) => n(o)[Ee.s] !== Ie).map(([Ee, Ie]) => [Ee.s, Ie]);
    return V.length ? (x(_, [
      ...n(_),
      V.map(([Ee, Ie]) => [Ee, !Ie])
    ]), X(V), !0) : !1;
  }
  function fe() {
    const U = n(_).at(-1);
    if (!U) return;
    x(_, n(_).slice(0, -1)), X(U);
    const V = n(u).findIndex((Ee) => Ee.s === U[0][0]);
    V >= 0 && Te(V);
  }
  const me = (U, V) => Re(n(D).get(U).map((Ee) => [Ee, V]));
  function ke(U) {
    const V = So(n(D).get(U));
    Re(n(D).get(U).map((Ee) => [Ee, Ee === V])), n(g) && n(u).includes(V) && Te(n(u).indexOf(V));
  }
  function ae(U) {
    x(d, U, !0), f = x(g, !0);
  }
  function we(U) {
    const V = [
      { label: "Open", run: () => ae(n(u).indexOf(U)) },
      {
        label: n(o)[U.s] ? "Discard" : "Keep",
        run: () => Re([[U, !n(o)[U.s]]])
      }
    ];
    return n(D).get(U.g).length < 2 ? V : [
      ...V,
      {
        label: "Keep only the best alike",
        run: () => ke(U.g)
      },
      { label: "Keep all alike", run: () => me(U.g, !0) },
      { label: "Discard all alike", run: () => me(U.g, !1) }
    ];
  }
  async function Te(U) {
    x(d, Math.min(Math.max(U, 0), n(u).length - 1), !0), x(v, f = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Xr();
    const V = be(n(d));
    if (!V) return;
    const Ee = n(T) + 30;
    V.top < scrollY ? scrollTo({ top: V.top - 12 }) : V.top + V.height + Ee > scrollY + innerHeight - 90 && scrollTo({ top: V.top + V.height + Ee - innerHeight + 90 });
  }
  const be = (U) => n(Y).rows.find((V) => V.tiles?.some((Ee) => Ee.index === U));
  function ge() {
    const U = be(n(d)), V = U && U.top + n(T) + 30 - scrollY;
    return f && U && V + U.height > n(T) && V < innerHeight;
  }
  function Ne(U) {
    if (!U.movementX && !U.movementY) return;
    const V = U.target.closest("[data-shot]");
    V && (x(d, Number(V.dataset.at), !0), f = !0, x(v, !1));
  }
  function $e(U) {
    if (n(w) || n(p) || !n(u).length || U.altKey || U.metaKey) return;
    const V = U.key.length === 1 ? U.key.toLowerCase() : U.key, Ee = n(u)[n(d)];
    if (U.ctrlKey) {
      if (V !== "z") return;
      fe();
    } else if (V === "Escape") x(g, !1);
    else if (V === "?") x(w, "keys");
    else if (V === "u") fe();
    else {
      if ((V === "Enter" || V === " ") && U.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (se.has(V)) {
        if (!n(g) && !ge()) Te(re());
        else if (n(g) && (V === "ArrowUp" || V === "ArrowDown"))
          Te(th(n(u), n(d), V === "ArrowDown" ? 1 : -1));
        else if (V.startsWith("Arrow")) Te(eh(n(Y).rows, n(d), V));
        else if (V === "Enter" || V === " ")
          x(g, !n(g)), x(v, !0);
        else if (V === "a") me(Ee.g, !0);
        else if (V === "b") ke(Ee.g);
        else if (V === "k") Re([[Ee, !0]]);
        else if ((V === "x" || V === "Delete") && U.shiftKey) me(Ee.g, !1);
        else if (V === "x" || V === "Delete") {
          const Ie = n(o)[Ee.s];
          Re([[Ee, !Ie]]), Ie && n(g) && Te(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !U.ctrlKey && V.length === 1 && x(v, f, !0), U.preventDefault();
  }
  const se = /* @__PURE__ */ new Set([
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
  function Le(U) {
    const V = U.filter((Ee) => n(u)[Ee].k === "video").length;
    return Vo(U.length - V, V);
  }
  function re() {
    return n(Y).rows.find((V) => V.tiles?.some((Ee) => Ee.index !== void 0) && V.top >= scrollY)?.tiles.find((V) => V.index !== void 0).index ?? 0;
  }
  function Pe(U) {
    const V = n(D).get(U.g), Ee = V.filter((Ve) => n(o)[Ve.s]), Ie = U.size < V.length ? `${U.size} of ${V.length} alike` : `${V.length} alike`;
    return {
      several: V.length > 1,
      says: V.length > 1 ? Ie : "Like one you have",
      twin: V.length > 1 && V.some((Ve) => Ve.twin) ? "and like one you have" : "",
      keeping: Ee.length < V.length ? `keeping ${Ee.length ? yt(Ee.length) : "none"}` : "",
      best: Ee.length === 1 && Ee[0] === So(V),
      all: Ee.length === V.length,
      none: !Ee.length
    };
  }
  var Ge = jh();
  jt("keydown", cn, $e), jt("pagehide", cn, Se);
  var it = Ze(Ge);
  Yc(it, {
    wide: !0,
    get height() {
      return n(T);
    },
    set height(U) {
      x(T, U, !0);
    },
    children: (U, V) => {
      var Ee = Xn(), Ie = Ze(Ee);
      _t(Ie, 17, () => n(W), ([Ve, ot]) => Ve, (Ve, ot) => {
        var Be = /* @__PURE__ */ I(() => ia(n(ot), 2));
        let L = () => n(Be)[0], j = () => n(Be)[1];
        var te = Xn(), ye = Ze(te);
        {
          var ve = (pe) => {
            var G = Sh();
            let he;
            var je = h(G), et = m(je), De = h(et);
            H(
              (Me) => {
                he = Fe(G, 1, "menu", null, he, { on: n(c) === L() }), ce(G, "aria-pressed", n(c) === L()), B(je, `${Ds[L()].label ?? ""} `), B(De, Me);
              },
              [() => yt(j())]
            ), Z("click", G, () => le(L())), k(pe, G);
          };
          Q(ye, (pe) => {
            (j() || L() === "all" || L() === n(c)) && pe(ve);
          });
        }
        k(Ve, te);
      }), k(U, Ee);
    },
    $$slots: { default: !0 }
  });
  var Ye = m(it, 2);
  let qe;
  var nt = h(Ye);
  let at;
  _t(nt, 21, () => n(q), (U) => U.top, (U, V) => {
    var Ee = Xn(), Ie = Ze(Ee);
    {
      var Ve = (Be) => {
        var L = Rh();
        let j;
        var te = h(L);
        _t(te, 17, () => n(V).panels, (ve) => ve.x, (ve, pe) => {
          var G = Th();
          let he, je;
          var et = h(G);
          {
            var De = (Me) => {
              const ze = /* @__PURE__ */ I(() => Pe(n(pe)));
              var Ke = Eh(), rt = Ze(Ke), ht = h(rt), ct = h(ht), gt = m(ht, 2);
              {
                var Mt = (Lt) => {
                  var Ht = un();
                  H((oe) => B(Ht, oe), [
                    () => [n(ze).twin, n(ze).keeping].filter(Boolean).join(", ")
                  ]), k(Lt, Ht);
                };
                Q(gt, (Lt) => {
                  n(pe).w > 480 && Lt(Mt);
                });
              }
              var qt = m(rt, 2);
              {
                var Qt = (Lt) => {
                  var Ht = Mh(), oe = Ze(Ht), Ce = m(oe, 2), Ue = m(Ce, 2);
                  H(() => {
                    oe.disabled = n(ze).best, Ce.disabled = n(ze).all, Ue.disabled = n(ze).none;
                  }), Z("click", oe, () => ke(n(pe).g)), Z("click", Ce, () => me(n(pe).g, !0)), Z("click", Ue, () => me(n(pe).g, !1)), k(Lt, Ht);
                };
                Q(qt, (Lt) => {
                  n(ze).several && Lt(Qt);
                });
              }
              H(() => B(ct, n(ze).says)), k(Me, Ke);
            };
            Q(et, (Me) => {
              n(pe).label && Me(De);
            });
          }
          H(() => {
            he = Fe(G, 1, "panel svelte-1bn1j5r", null, he, { first: n(pe).label, last: n(pe).last }), je = Dt(G, "", je, {
              left: `${n(pe).x ?? ""}px`,
              width: `${n(pe).w ?? ""}px`,
              height: `${n(pe).h ?? ""}px`
            });
          }), k(ve, G);
        });
        var ye = m(te, 2);
        _t(ye, 17, () => n(V).tiles, (ve) => ve.twin ? `twin ${ve.x}` : n(u)[ve.index].s, (ve, pe) => {
          var G = Xn(), he = Ze(G);
          {
            var je = (De) => {
              var Me = Ah();
              let ze;
              var Ke = h(Me);
              H(() => {
                ze = Dt(Me, "", ze, {
                  left: `${n(pe).x ?? ""}px`,
                  top: `${n(pe).y ?? ""}px`,
                  width: `${n(pe).w ?? ""}px`,
                  height: `${n(pe).h ?? ""}px`
                }), ce(Ke, "src", `/t/${n(pe).twin.s ?? ""}.webp`);
              }), k(De, Me);
            }, et = (De) => {
              const Me = /* @__PURE__ */ I(() => n(u)[n(pe).index]);
              {
                let ze = /* @__PURE__ */ I(() => n(C).has(n(Me).s)), Ke = /* @__PURE__ */ I(() => n(v) && n(d) === n(pe).index);
                lh(De, {
                  get shot() {
                    return n(Me);
                  },
                  get box() {
                    return n(pe);
                  },
                  get kept() {
                    return n(o)[n(Me).s];
                  },
                  get best() {
                    return n(ze);
                  },
                  get focused() {
                    return n(Ke);
                  },
                  onopen: () => ae(n(pe).index),
                  onflip: () => Re([[n(Me), !n(o)[n(Me).s]]]),
                  onmenu: (rt) => {
                    rt.preventDefault(), x(d, n(pe).index, !0), x(p, { x: rt.clientX, y: rt.clientY, shot: n(Me) });
                  }
                });
              }
            };
            Q(he, (De) => {
              n(pe).twin ? De(je) : De(et, -1);
            });
          }
          k(ve, G);
        }), H(() => j = Dt(L, "", j, {
          top: `${n(V).top ?? ""}px`,
          height: `${n(V).height ?? ""}px`
        })), k(Be, L);
      }, ot = (Be) => {
        var L = Ph();
        let j;
        var te = h(L), ye = m(te), ve = h(ye);
        H(
          (pe, G) => {
            j = Dt(L, "", j, { top: `${n(V).top ?? ""}px` }), B(te, `${pe ?? ""} `), B(ve, G);
          },
          [
            () => Go(n(V).day),
            () => Le(n(V).indices)
          ]
        ), k(Be, L);
      };
      Q(Ie, (Be) => {
        n(V).tiles ? Be(Ve) : Be(ot, -1);
      });
    }
    k(U, Ee);
  });
  var st = m(nt, 2);
  {
    var dt = (U) => {
      var V = zh(), Ee = h(V);
      H(() => B(Ee, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(U, V);
    };
    Q(st, (U) => {
      n(l) && !n(u).length && U(dt);
    });
  }
  var mt = m(Ye, 2);
  {
    var Ae = (U) => {
      var V = Oh(), Ee = h(V);
      {
        var Ie = (De) => {
          var Me = Ch(), ze = h(Me);
          H(() => B(ze, n(i) || r())), k(De, Me);
        };
        Q(Ee, (De) => {
          (n(i) || r()) && De(Ie);
        });
      }
      var Ve = m(Ee, 2), ot = h(Ve);
      let Be;
      var L = m(h(ot)), j = h(L), te = m(L, 4);
      let ye;
      var ve = h(te), pe = m(ot, 2), G = m(pe, 2), he = m(G, 2), je = m(he, 2), et = h(je);
      nn(Ve, (De) => rn?.(De)), H(
        (De, Me, ze) => {
          Be = Dt(ot, "", Be, De), B(j, Me), ye = Fe(te, 1, "svelte-1bn1j5r", null, ye, { some: n(O).discarding }), B(ve, ze), he.disabled = !n(_).length, je.disabled = !n(l), B(et, n(z) ? `Add ${n(z)}` : "Finish");
        },
        [
          () => ({ "--digits": `${yt(n(s).length).length ?? ""}ch` }),
          () => yt(n(O).keeping),
          () => yt(n(O).discarding)
        ]
      ), Z("click", pe, () => x(w, "cancel")), Z("click", G, () => x(w, "keys")), Z("click", he, fe), Z("click", je, () => x(w, "add")), k(U, V);
    };
    Q(mt, (U) => {
      (n(l) || n(i)) && U(Ae);
    });
  }
  var He = m(mt, 2);
  {
    var Je = (U) => {
      {
        let V = /* @__PURE__ */ I(() => we(n(p).shot));
        Nc(U, {
          get x() {
            return n(p).x;
          },
          get y() {
            return n(p).y;
          },
          get items() {
            return n(V);
          },
          onclose: () => x(p, null)
        });
      }
    };
    Q(He, (U) => {
      n(p) && U(Je);
    });
  }
  var lt = m(He, 2);
  {
    var Qe = (U) => {
      const V = /* @__PURE__ */ I(() => n(D).get(n(u)[n(d)].g));
      {
        let Ee = /* @__PURE__ */ I(() => n(C).has(n(u)[n(d)].s));
        kh(U, {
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
            return n(Ee);
          },
          get group() {
            return n(V);
          },
          ongo: (Ie) => Te(n(d) + Ie),
          onflip: () => Re([
            [
              n(u)[n(d)],
              !n(o)[n(u)[n(d)].s]
            ]
          ]),
          onbest: () => ke(n(u)[n(d)].g),
          onclose: () => x(g, !1)
        });
      }
    };
    Q(lt, (U) => {
      n(g) && n(u)[n(d)] && U(Qe);
    });
  }
  var We = m(lt, 2);
  {
    var bt = (U) => {
      {
        let V = /* @__PURE__ */ I(() => n(z) ? `Add ${n(z)}?` : "Finish without adding any?"), Ee = /* @__PURE__ */ I(() => n(z) ? `Add ${n(z)}` : "Finish");
        ko(U, {
          get title() {
            return n(V);
          },
          get yes() {
            return n(Ee);
          },
          onno: () => x(w, ""),
          onyes: async () => {
            x(w, ""), await de, t.onadd();
          },
          children: (Ie, Ve) => {
            var ot = Lh(), Be = h(ot);
            {
              var L = (G) => {
                var he = Jl(), je = h(he);
                H((et) => B(je, `${et ?? ""} will be copied into the library.`), [() => qn(n(O).bytes)]), k(G, he);
              };
              Q(Be, (G) => {
                n(z) && G(L);
              });
            }
            var j = m(Be, 2);
            {
              var te = (G) => {
                var he = Jl(), je = h(he);
                H((et) => B(je, `The ${et ?? ""} discarded will be remembered as turned down.`), [() => yt(n(O).discarding)]), k(G, he);
              };
              Q(j, (G) => {
                n(O).discarding && G(te);
              });
            }
            var ye = m(j, 2), ve = m(h(ye)), pe = h(ve);
            H(
              (G) => {
                ce(ve, "title", t.batch.source), B(pe, G);
              },
              [() => co(t.batch.source)]
            ), k(Ie, ot);
          },
          $$slots: { default: !0 }
        });
      }
    }, Tt = (U) => {
      ko(U, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => x(w, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (V, Ee) => {
          var Ie = Nh();
          k(V, Ie);
        },
        $$slots: { default: !0 }
      });
    }, vt = (U) => {
      ko(U, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => x(w, ""),
        onyes: () => x(w, ""),
        children: (V, Ee) => {
          var Ie = Fh(), Ve = Ze(Ie);
          _t(
            Ve,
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
            ([ot, Be]) => ot,
            (ot, Be) => {
              var L = /* @__PURE__ */ I(() => ia(Be, 2));
              let j = () => n(L)[0], te = () => n(L)[1];
              var ye = Dh(), ve = Ze(ye);
              _t(ve, 20, () => j().split(" "), (he) => he, (he, je) => {
                var et = Ih(), De = h(et);
                H(() => B(De, je)), k(he, et);
              });
              var pe = m(ve, 2), G = h(pe);
              H(() => B(G, te())), k(ot, ye);
            }
          ), k(V, Ie);
        },
        $$slots: { default: !0 }
      });
    };
    Q(We, (U) => {
      n(w) === "add" ? U(bt) : n(w) === "cancel" ? U(Tt, 1) : n(w) === "keys" && U(vt, 2);
    });
  }
  H(() => {
    qe = Dt(Ye, "", qe, { "padding-top": `${n(T) + 30}px` }), at = Dt(nt, "", at, { height: `${n(Y).height ?? ""}px` });
  }), tf("y", () => n(S), (U) => x(S, U, !0)), Pc("innerHeight", (U) => x(R, U, !0)), Z("pointermove", nt, Ne), Vr(nt, "clientWidth", (U) => x(y, U)), k(e, Ge), Pt();
}
Nt(["click", "pointermove"]);
var qh = /* @__PURE__ */ A('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Hh = /* @__PURE__ */ A('<div class="drive none svelte-n43wxv"> </div>'), Yh = /* @__PURE__ */ A('<p class="error svelte-n43wxv" role="alert"> </p>'), Uh = /* @__PURE__ */ A(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Kh(e, t) {
  Rt(t, !0);
  let r = J(t, "error", 3, ""), a = /* @__PURE__ */ ne(""), s = /* @__PURE__ */ ne(
    null
    // until the first answer
  ), o = /* @__PURE__ */ ne(!1), l = /* @__PURE__ */ ne(""), i = /* @__PURE__ */ ne(""), c = /* @__PURE__ */ ne(void 0);
  async function u() {
    x(s, (await Un.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  bn(() => {
    u();
    const f = setInterval(u, 4e3);
    return () => clearInterval(f);
  });
  async function d() {
    x(o, !0), x(i, "");
    try {
      const f = (await Un.pick()).path;
      f && (x(a, f, !0), await Xr(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (f) {
      x(i, f.message, !0);
    } finally {
      x(o, !1);
    }
  }
  async function v(f) {
    x(l, f, !0), x(i, ""), await t.onscan(f), x(l, "");
  }
  bl(e, {
    title: "Where are the new photos?",
    children: (f, g) => {
      var w = Uh(), _ = m(Ze(w), 2);
      _t(
        _,
        17,
        () => n(s) ?? [],
        (z) => z.path,
        (z, W) => {
          var F = qh(), $ = m(h(F), 2), ee = h($), Se = h(ee), le = m(ee, 2), de = h(le), X = m($, 2), Re = h(X);
          H(
            (fe, me) => {
              F.disabled = !!n(l), ce(F, "title", n(W).path), B(Se, n(W).label || "Card"), B(de, `${fe ?? ""} · ${me ?? ""} on it`), B(Re, n(l) === n(W).path ? "Starting…" : "Find new photos");
            },
            [
              () => co(n(W).path, 40),
              () => qn(n(W).used)
            ]
          ), Z("click", F, () => v(n(W).path)), k(z, F);
        },
        (z) => {
          var W = Hh(), F = h(W);
          H(() => B(F, n(s) ? "Put a card in and it will show up here." : "")), k(z, W);
        }
      );
      var p = m(_, 2), y = m(h(p), 2), S = h(y);
      Qi(S);
      var R = m(S, 2), T = h(R), D = m(R, 2);
      let C;
      var Y = h(D);
      xn(D, (z) => x(c, z), () => n(c));
      var q = m(p, 2);
      {
        var O = (z) => {
          var W = Yh(), F = h(W);
          H(() => B(F, n(i) || r())), k(z, W);
        };
        Q(q, (z) => {
          (n(i) || r()) && z(O);
        });
      }
      H(
        (z, W) => {
          ce(S, "title", n(a)), R.disabled = n(o), B(T, n(o) ? "Choosing…" : "Choose…"), C = Fe(D, 1, "menu", null, C, z), D.disabled = W, B(Y, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), jt("submit", p, (z) => {
        z.preventDefault(), v(n(a));
      }), Rc(S, () => n(a), (z) => x(a, z)), Z("click", R, d), k(f, w);
    },
    $$slots: { default: !0 }
  }), Pt();
}
Nt(["click"]);
var Wh = /* @__PURE__ */ A('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Gh = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Xh = /* @__PURE__ */ A('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Vh = /* @__PURE__ */ A('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Zh = /* @__PURE__ */ A('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Jh = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Qh = /* @__PURE__ */ A('<button class="menu">Cancel import</button>'), $h = /* @__PURE__ */ A('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), ev = /* @__PURE__ */ A('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), tv = /* @__PURE__ */ A('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function nv(e, t) {
  Rt(t, !0);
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
  ], s = /* @__PURE__ */ I(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ I(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ I(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ I(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ I(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (w) => n(c) ? qn(w) : yt(w), d = /* @__PURE__ */ I(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ I(() => n(d) > 0.05 ? _f(n(l).left) : ""), f = /* @__PURE__ */ I(() => a.filter(([w]) => w === "new" || t.batch?.counts[w])), g = /* @__PURE__ */ I(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let w = /* @__PURE__ */ I(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    bl(e, {
      get title() {
        return n(w);
      },
      children: (_, p) => {
        var y = tv(), S = Ze(y), R = h(S), T = m(S, 2);
        {
          var D = (C) => {
            var Y = ev(), q = Ze(Y);
            Uo(q, () => n(i), (fe) => {
              var me = Wh();
              let ke;
              var ae = h(me);
              let we;
              H(
                (Te) => {
                  ke = Fe(me, 1, "track svelte-1p70u5a", null, ke, { unknown: t.running && !n(d) }), ce(me, "aria-label", r[n(o)[n(i)]]), ce(me, "aria-valuenow", Te), we = Dt(ae, "", we, {
                    width: `${(n(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(d) === null ? void 0 : Math.round(n(d) * 100)
                ]
              ), k(fe, me);
            });
            var O = m(q, 2), z = h(O), W = h(z), F = m(z, 2), $ = h(F), ee = m(O, 2);
            _t(ee, 22, () => n(o), (fe) => fe, (fe, me, ke) => {
              var ae = Xh();
              let we;
              var Te = h(ae), be = h(Te);
              {
                var ge = ($e) => {
                  var se = Gh();
                  k($e, se);
                };
                Q(be, ($e) => {
                  n(ke) < n(i) && $e(ge);
                });
              }
              var Ne = m(Te);
              H(() => {
                ce(ae, "aria-current", n(ke) === n(i) ? "step" : void 0), we = Fe(ae, 1, "svelte-1p70u5a", null, we, {
                  done: n(ke) < n(i),
                  now: n(ke) === n(i),
                  still: !t.running
                }), B(Ne, ` ${r[me] ?? ""}`);
              }), k(fe, ae);
            });
            var Se = m(ee, 2);
            {
              var le = (fe) => {
                var me = Zh(), ke = h(me), ae = h(ke), we = h(ae), Te = m(ae), be = h(Te), ge = m(ke, 2);
                _t(ge, 17, () => n(f), ([Ne, $e]) => Ne, (Ne, $e) => {
                  var se = /* @__PURE__ */ I(() => ia(n($e), 2));
                  let Le = () => n(se)[0], re = () => n(se)[1];
                  var Pe = Vh(), Ge = h(Pe), it = h(Ge), Ye = m(Ge), qe = h(Ye);
                  H(
                    (nt) => {
                      Fe(Pe, 1, lo(Le()), "svelte-1p70u5a"), B(it, nt), B(qe, re());
                    },
                    [
                      () => t.batch?.files ? yt(t.batch.counts[Le()] ?? 0) : "–"
                    ]
                  ), k(Ne, Pe);
                }), H(
                  (Ne, $e) => {
                    B(we, Ne), B(be, `found${$e ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? yt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${qn(t.batch.bytes)}` : ""
                  ]
                ), k(fe, me);
              };
              Q(Se, (fe) => {
                n(s) || fe(le);
              });
            }
            var de = m(Se, 2);
            {
              var X = (fe) => {
                var me = Jh(), ke = m(h(me), 2);
                Z("click", ke, function(...ae) {
                  t.onstop?.apply(this, ae);
                }), k(fe, me);
              }, Re = (fe) => {
                var me = $h(), ke = h(me);
                let ae;
                var we = h(ke), Te = m(ke, 2);
                {
                  var be = (Ne) => {
                    var $e = Qh();
                    Z("click", $e, function(...se) {
                      t.oncancel?.apply(this, se);
                    }), k(Ne, $e);
                  };
                  Q(Te, (Ne) => {
                    n(s) || Ne(be);
                  });
                }
                var ge = m(Te, 2);
                H(
                  (Ne) => {
                    ae = Fe(ke, 1, "svelte-1p70u5a", null, ae, Ne), B(we, n(g));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(g)) })
                  ]
                ), Z("click", ge, function(...Ne) {
                  t.oncontinue?.apply(this, Ne);
                }), k(fe, me);
              };
              Q(de, (fe) => {
                t.running ? fe(X) : fe(Re, -1);
              });
            }
            H(
              (fe) => {
                B(W, `${fe ?? ""} `), B($, t.running ? n(v) : "");
              },
              [
                () => n(l)?.total ? `${u(n(l).done)} of ${u(n(l).total)}` : ""
              ]
            ), k(C, Y);
          };
          Q(T, (C) => {
            t.running !== "drop" && C(D);
          });
        }
        H(
          (C) => {
            ce(S, "title", t.batch?.source), B(R, `${C ?? ""} `);
          },
          [
            () => t.batch ? co(t.batch.source, 72) : ""
          ]
        ), k(_, y);
      },
      $$slots: { default: !0 }
    });
  }
  Pt();
}
Nt(["click"]);
var rv = /* @__PURE__ */ A('<p class="quiet svelte-1aecffl"> </p>'), av = /* @__PURE__ */ A("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), sv = /* @__PURE__ */ A('<!> <main class="svelte-1aecffl"><!></main>', 1);
function ov(e, t) {
  Rt(t, !0);
  let r = /* @__PURE__ */ ne(null), a = /* @__PURE__ */ ne("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ ne(Ot(localStorage.getItem(s)));
  const l = /* @__PURE__ */ I(() => n(r)?.batch ?? null), i = /* @__PURE__ */ I(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      x(r, await Un.status(), !0), x(a, "");
    } catch (_) {
      x(a, _.message, !0);
    }
  }
  async function u(_) {
    try {
      await _(), await c();
    } catch (p) {
      await c(), x(a, p.message, !0);
    }
  }
  It(() => {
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
    x(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = Xn(), f = Ze(v);
  {
    var g = (_) => {
      {
        let p = /* @__PURE__ */ I(() => n(r).error || n(a));
        Bh(_, {
          get batch() {
            return n(l);
          },
          onadd: () => u(Un.add),
          oncancel: () => u(Un.drop),
          get error() {
            return n(p);
          }
        });
      }
    }, w = (_) => {
      var p = sv(), y = Ze(p);
      Yc(y, {});
      var S = m(y, 2), R = h(S);
      {
        var T = (O) => {
          var z = rv(), W = h(z);
          H(() => B(W, n(a) || "Loading…")), k(O, z);
        }, D = (O) => {
          var z = av();
          k(O, z);
        }, C = (O) => {
          {
            let z = /* @__PURE__ */ I(() => n(a) || n(r).error);
            Kh(O, {
              onscan: (W) => u(() => Un.scan(W)),
              get error() {
                return n(z);
              }
            });
          }
        }, Y = (O) => {
          Kf(O, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, q = (O) => {
          {
            let z = /* @__PURE__ */ I(() => n(i) === "start" ? null : n(l)), W = /* @__PURE__ */ I(() => n(a) || n(r).error);
            nv(O, {
              get batch() {
                return n(z);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(W);
              },
              onstop: () => u(Un.stop),
              oncontinue: () => u(() => n(i) === "adding" ? Un.add() : Un.scan()),
              oncancel: () => u(Un.drop)
            });
          }
        };
        Q(R, (O) => {
          n(r) === null ? O(T) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? O(C, 2) : n(i) === "done" && !n(r).running ? O(Y, 3) : O(q, -1) : O(D, 1);
        });
      }
      k(_, p);
    };
    Q(f, (_) => {
      n(i) === "review" && !n(r).running ? _(g) : _(w, -1);
    });
  }
  k(e, v), Pt();
}
class lv {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, r) {
    this.#e = t, this.#n = $i(r);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const iv = /\(.+\)/, cv = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class uv extends lv {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, r) {
    let a = iv.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => cv.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(a);
    super(
      () => s.matches,
      (o) => Rd(s, "change", o)
    );
  }
}
const Ia = "G:\\photos", Ql = [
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
      value: t ? `${Ia}\\${t}\\${e.key}` : `${Ia}\\${e.key}`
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
function Uc(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = Ia.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function kl(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function dv(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const $l = { width: "wide", height: "tall", long_edge: "on the long side" };
function Vs(e) {
  const { column: t, op: r, value: a } = e;
  if (t in $l)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${$l[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function fv(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function Kc(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && fv(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const Ps = (e, t = At, r = At, a = At, s = At) => {
  var o = hv(), l = h(o), i = h(l), c = m(l, 2), u = h(c), d = h(u), v = m(u, 2), f = h(v);
  H(
    (g, w) => {
      Fe(l, 1, lo(t()), "svelte-1vgp6n7"), B(i, r()), B(d, g), B(f, w);
    },
    [
      () => a() === void 0 ? "…" : yt(a()),
      () => a() === void 0 ? "" : qn(s())
    ]
  ), k(e, o);
};
var hv = /* @__PURE__ */ A('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), vv = /* @__PURE__ */ A('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function gv(e, t) {
  Rt(t, !0);
  let r = J(t, "counts", 3, null), a = J(t, "files", 3, null), s = J(t, "filesAt", 3, null), o = J(t, "stale", 3, !1), l = J(t, "busy", 3, !1);
  const i = /* @__PURE__ */ I(() => a() === "loading");
  var c = vv(), u = h(c);
  let d;
  var v = m(h(u), 2), f = h(v);
  Ps(f, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = m(f, 2);
  Ps(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var w = m(u, 2), _ = m(h(w), 2), p = h(_);
  let y;
  var S = h(p);
  Ps(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = m(S, 2);
  Ps(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var T = m(p, 2), D = h(T), C = m(_, 2);
  let Y;
  var q = h(C);
  {
    var O = ($) => {
      var ee = un("This can take half a minute.");
      k($, ee);
    }, z = ($) => {
      var ee = un("Rules changed since this count. Recounting can take half a minute.");
      k($, ee);
    }, W = ($) => {
      var ee = un();
      H(() => B(ee, `Saved rules only, counted at ${s() ?? ""}.`)), k($, ee);
    }, F = ($) => {
      var ee = un("Not counted yet.");
      k($, ee);
    };
    Q(q, ($) => {
      n(i) ? $(O) : o() ? $(z, 1) : a() ? $(W, 2) : $(F, -1);
    });
  }
  H(() => {
    d = Fe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), y = Fe(p, 1, "svelte-1vgp6n7", null, y, { outdated: o() || n(i) }), T.disabled = n(i), B(D, n(i) ? "Counting…" : "Recount"), Y = Fe(C, 1, "svelte-1vgp6n7", null, Y, { stale: o() });
  }), Z("click", T, function(...$) {
    t.onfiles?.apply(this, $);
  }), k(e, c), Pt();
}
Nt(["click"]);
function Wc(e, t) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < e.total;
  return (e?.dimensions ?? []).filter(
    (a) => r(a) || t[a.name]?.length
  );
}
function pv(e, t, r) {
  const a = t[e.name] ?? [];
  return e.one && !a.length ? r === e.options[0]?.value : a.includes(r);
}
function mv(e, t, r) {
  if (e.one) return r === e.options[0].value ? [] : [r];
  const a = t[e.name] ?? [];
  return a.includes(r) ? a.filter((s) => s !== r) : [...a, r];
}
function Gc(e, t) {
  return e.flatMap(
    (r) => (t[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
let ei = "";
var _v = /* @__PURE__ */ A('<span class="badge"> </span>'), bv = /* @__PURE__ */ A('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), wv = /* @__PURE__ */ A('<button class="link">Clear</button>'), yv = /* @__PURE__ */ A('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), xv = /* @__PURE__ */ A('<span class="n"> </span>'), kv = /* @__PURE__ */ A('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Sv = /* @__PURE__ */ A('<p class="quiet svelte-19tg5h7"> </p>'), Mv = /* @__PURE__ */ A('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Ev = /* @__PURE__ */ A('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Xc(e, t) {
  Rt(t, !0);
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
    const [D, C] = [
      l[r()[T - 1]?.name],
      l[r()[T].name]
    ];
    return D !== void 0 && C !== void 0 && D !== C;
  };
  let c = /* @__PURE__ */ ne(Ot(ei)), u = /* @__PURE__ */ ne("");
  const d = (T) => a()[T] ?? [], v = /* @__PURE__ */ I(() => r().find((T) => T.name === n(c)) ?? r().find((T) => d(T.name).length > 0) ?? r().find(({ one: T, options: D }) => !T && D.length > 3) ?? // a list worth a look
  r()[0]), f = /* @__PURE__ */ I(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ I(() => (n(v)?.options ?? []).filter((T) => n(f).every((D) => T.label.toLowerCase().includes(D))));
  function w(T) {
    x(c, ei = T, !0), x(u, "");
  }
  function _(T) {
    T.key !== "Escape" || !n(u) || (T.preventDefault(), T.stopPropagation(), x(u, ""));
  }
  var p = Ev(), y = h(p);
  _t(y, 23, r, (T) => T.name, (T, D, C, Y) => {
    const q = /* @__PURE__ */ I(() => d(n(D).name).length);
    var O = bv();
    let z;
    var W = h(O), F = h(W), $ = m(W, 2);
    {
      var ee = (Se) => {
        var le = _v(), de = h(le);
        H(() => B(de, n(q))), k(Se, le);
      };
      Q($, (Se) => {
        n(q) && Se(ee);
      });
    }
    H(
      (Se) => {
        z = Fe(O, 1, "item kind svelte-19tg5h7", null, z, Se), ce(O, "aria-selected", n(D) === n(v)), ce(O, "data-current", n(D) === n(v)), B(F, n(D).title);
      },
      [
        () => ({
          here: n(D) === n(v),
          starts: i(n(C))
        })
      ]
    ), Z("click", O, () => w(n(D).name)), k(T, O);
  });
  var S = m(y, 2);
  {
    var R = (T) => {
      var D = Mv(), C = h(D), Y = h(C), q = h(Y), O = m(Y, 2);
      {
        var z = (Se) => {
          var le = wv();
          Z("click", le, () => s()(n(v).name, [])), k(Se, le);
        }, W = /* @__PURE__ */ I(() => d(n(v).name).length);
        Q(O, (Se) => {
          n(W) && Se(z);
        });
      }
      var F = m(C, 2);
      {
        var $ = (Se) => {
          var le = yv();
          H(() => ce(le, "aria-label", `Search ${n(v).title ?? ""}`)), Z("keydown", le, _), Rc(le, () => n(u), (de) => x(u, de)), k(Se, le);
        };
        Q(F, (Se) => {
          n(v).options.length > o && Se($);
        });
      }
      var ee = m(F, 2);
      _t(
        ee,
        21,
        () => n(g),
        (Se) => Se.value,
        (Se, le) => {
          const de = /* @__PURE__ */ I(() => pv(n(v), a(), n(le).value));
          var X = kv();
          let Re;
          var fe = h(X), me = m(fe, 2), ke = h(me), ae = m(me, 2);
          {
            var we = (Te) => {
              var be = xv(), ge = h(be);
              H((Ne) => B(ge, Ne), [() => yt(n(le).count)]), k(Te, be);
            };
            Q(ae, (Te) => {
              n(le).count !== null && Te(we);
            });
          }
          H(() => {
            Re = Fe(X, 1, "item", null, Re, { on: n(de) }), ce(X, "role", n(v).one ? "radio" : "checkbox"), ce(X, "aria-checked", n(de)), ce(X, "title", n(le).label), Fe(fe, 1, lo(n(v).one ? "tickmark" : "box")), B(ke, n(le).label);
          }), Z("click", X, () => s()(n(v).name, mv(n(v), a(), n(le).value))), k(Se, X);
        },
        (Se) => {
          var le = Sv(), de = h(le);
          H((X) => B(de, X), [
            () => n(u) ? `Nothing matches “${n(u).trim()}”` : "Nothing here"
          ]), k(Se, le);
        }
      ), H(() => {
        ce(D, "aria-label", n(v).title), B(q, n(v).title), ce(ee, "role", n(v).one ? "radiogroup" : null), ce(ee, "aria-label", n(v).one ? n(v).title : null);
      }), k(T, D);
    };
    Q(S, (T) => {
      n(v) && T(R);
    });
  }
  k(e, p), Pt();
}
Nt(["click", "keydown"]);
const Vc = "photolib.mix";
function Tv(e, t) {
  return e[t.name] ?? t.start;
}
function Av(e, t, r) {
  const { [t.name]: a, ...s } = e;
  return r === t.start ? s : { ...s, [t.name]: r };
}
function Zc(e) {
  return Object.keys(e).length > 0;
}
function Rv(e, t) {
  const r = new Set(t.flatMap((a) => a.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(e).filter(([a]) => r.has(a)));
}
function Pv(e) {
  const t = Object.keys(e).sort().map((r) => `${r}:${e[r]}`);
  return t.length ? t.join(",") : void 0;
}
function zv(e, t = Math.random) {
  const r = e.filter((s) => s.style), a = {};
  for (const s of e)
    s.name === "insta" && (a.insta = 0), s.name === "quality" && (a.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && r.length; s--) {
    const [o] = r.splice(Math.floor(t() * r.length), 1);
    a[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return a;
}
function Cv() {
  try {
    const e = JSON.parse(localStorage.getItem(Vc) ?? "{}"), t = Object.entries(e ?? {}).filter(([, r]) => Number.isInteger(r));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function Ov(e) {
  try {
    localStorage.setItem(Vc, JSON.stringify(e));
  } catch {
  }
  return e;
}
var Lv = /* @__PURE__ */ A('<button class="link">Reset</button>'), Nv = /* @__PURE__ */ A('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), Iv = /* @__PURE__ */ A('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), Dv = /* @__PURE__ */ A('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Jc(e, t) {
  Rt(t, !0);
  let r = J(t, "groups", 19, () => []), a = J(t, "mix", 19, () => ({})), s = J(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ ne(Ot({ ...a() }));
  const l = zc((y) => s()(y), 220);
  nf(() => l.now(Rl(n(o))));
  const i = /* @__PURE__ */ I(() => r().flatMap((y) => y.sliders));
  function c(y, S) {
    x(o, Av(n(o), y, S), !0), l(Rl(n(o)));
  }
  function u(y) {
    x(o, y, !0), l.now(y);
  }
  var d = Dv(), v = h(d), f = m(h(v), 2), g = m(f, 2);
  {
    var w = (y) => {
      var S = Lv();
      Z("click", S, () => u({})), k(y, S);
    }, _ = /* @__PURE__ */ I(() => Zc(n(o)));
    Q(g, (y) => {
      n(_) && y(w);
    });
  }
  var p = m(v, 2);
  _t(p, 21, r, (y) => y.title, (y, S) => {
    var R = Iv(), T = h(R), D = h(T), C = m(T, 2);
    _t(C, 17, () => n(S).sliders, (Y) => Y.name, (Y, q) => {
      const O = /* @__PURE__ */ I(() => Tv(n(o), n(q)));
      var z = Nv();
      let W;
      var F = h(z), $ = h(F), ee = m(F, 2);
      let Se;
      var le = h(ee);
      H(
        (de) => {
          ce(z, "title", n(q).about), W = Fe(z, 1, "svelte-1t49skv", null, W, { moved: n(q).name in n(o) }), B($, n(q).label), Se = Dt(ee, "", Se, { "--at": (n(O) + 100) / 200 }), Pr(le, n(O)), ce(le, "aria-label", n(q).label), ce(le, "aria-valuetext", de);
        },
        [
          () => n(O) === 0 ? "Not counted" : `${Math.abs(n(O))}% ${n(O) < 0 ? "less" : "more"}`
        ]
      ), Z("input", le, (de) => c(n(q), de.currentTarget.valueAsNumber)), Z("dblclick", le, () => c(n(q), n(q).start)), k(Y, z);
    }), H(() => B(D, n(S).title)), k(y, R);
  }), Z("click", f, () => u(zv(n(i)))), k(e, d), Pt();
}
Nt(["click", "input", "dblclick"]);
var Fv = /* @__PURE__ */ A('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ts(e, t) {
  Rt(t, !0);
  let r = J(t, "left", 3, 0), a = /* @__PURE__ */ ne(null);
  bn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = Fv();
  let o;
  var l = h(s);
  bs(l, () => t.children), xn(s, (i) => x(a, i), () => n(a)), nn(s, (i) => rn?.(i)), H(() => {
    ce(s, "aria-label", t.label), o = Dt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), Z("keydown", s, function(...i) {
    wl?.apply(this, i);
  }), lr(1, s, () => Gs, () => ({ duration: 180 })), lr(2, s, () => Gs, () => ({ duration: 110 })), k(e, s), Pt();
}
Nt(["keydown"]);
var jv = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Bv = /* @__PURE__ */ A('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), qv = /* @__PURE__ */ A('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Hv = /* @__PURE__ */ A("<!> <!>", 1), Yv = /* @__PURE__ */ A('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Uv = /* @__PURE__ */ A('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Qc(e, t) {
  Rt(t, !0);
  let r = J(t, "offered", 3, null), a = J(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = J(t, "none", 3, !1), o = J(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ I(() => r()?.levels ?? []), i = /* @__PURE__ */ I(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ ne(null);
  function u(R) {
    const T = { ...t.stacking, ...R };
    a().photos > 0 ? x(c, T, !0) : o()(T);
  }
  function d(R) {
    R !== n(i) && u({ level: R === r().default ? null : R });
  }
  var v = Uv(), f = h(v), g = m(h(f), 2);
  let w;
  var _ = m(f, 2);
  {
    var p = (R) => {
      var T = Hv(), D = Ze(T);
      {
        var C = (O) => {
          var z = Bv(), W = m(h(z), 2);
          _t(W, 21, () => n(l), (ee) => ee.value, (ee, Se) => {
            var le = jv();
            let de;
            var X = h(le);
            H(() => {
              de = Fe(le, 1, "segment", null, de, { on: n(Se).value === n(i) }), ce(le, "aria-checked", n(Se).value === n(i)), B(X, n(Se).label);
            }), Z("click", le, () => d(n(Se).value)), k(ee, le);
          });
          var F = m(W, 2), $ = h(F);
          H((ee) => B($, ee), [
            () => n(l).find((ee) => ee.value === n(i))?.hint ?? ""
          ]), k(O, z);
        };
        Q(D, (O) => {
          n(l).length && O(C);
        });
      }
      var Y = m(D, 2);
      {
        var q = (O) => {
          var z = qv();
          k(O, z);
        };
        Q(Y, (O) => {
          s() && O(q);
        });
      }
      k(R, T);
    };
    Q(_, (R) => {
      t.stacking.on && R(p);
    });
  }
  var y = m(_, 2);
  {
    var S = (R) => {
      var T = Yv(), D = h(T), C = h(D), Y = m(D, 2), q = h(Y), O = m(q, 2);
      H(
        (z) => B(C, `This clears your selection of ${z ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => yt(a().photos)]
      ), Z("click", q, () => x(c, null)), Z("click", O, () => {
        const z = n(c);
        x(c, null), o()(z);
      }), k(R, T);
    };
    Q(y, (R) => {
      n(c) && R(S);
    });
  }
  H(() => {
    ce(f, "aria-checked", t.stacking.on), w = Fe(g, 1, "switch", null, w, { on: t.stacking.on });
  }), Z("click", f, () => u({ on: !t.stacking.on })), k(e, v), Pt();
}
Nt(["click"]);
const tn = 4, qa = 220, Zs = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, ti = 384, Kv = 0.9;
function Wv(e, t, r, a) {
  return e.w && e.h && Math.max(e.w, e.h) <= ti ? !1 : Math.max(t, r) * a >= ti * Kv;
}
const Gv = 3;
function $c(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (Zs[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function uo(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
const Sl = 28, el = 34, Xv = 24, Js = 28, eu = 14, ni = 6, Vv = 2, Zv = 0.375, Jv = 0.95, Qv = 2e-3, $v = 0.01, eg = 0.12, tg = 960, ng = 0.02, rg = 800, Ml = 8;
function Cr(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + Ml && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const ri = 2 ** 20;
function ag(e, t, r, a, s, o) {
  const l = new Float64Array(e.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let u = s && t > 0 ? Cr(e, t - 1, s) : void 0;
  for (let v = t; v < e.length; v++) {
    const f = Math.round(uo(e[v]) * ri) / ri, g = s ? Cr(e, v, s) : u;
    l[v - t + 1] = l[v - t] + f, i[v - t + 1] = i[v - t] + f * $c(a, e[v]), c[v - t + 1] = c[v - t] + (g === u ? 0 : 1), u = g;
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
      const g = d(v + 1, f), w = o ? (Js + tn) * d(v, f) + eu * g : (Sl - tn) * g;
      return (r - tn * (f - v - 1) - w + i[f - t] - i[v - t]) / (l[f - t] - l[v - t]);
    }
  };
}
function sg(e, t, r, a, s, { fill: o, starts: l, started: i }) {
  const c = t - e, u = new Uint8Array(c);
  for (let _ = e, p; _ < t; _ = p) {
    for (p = _ + 1; p < t && !l(p); ) p++;
    (s || !l(_) || o(_, p) < r * Jv) && u.fill(1, _ - e, p - e);
  }
  const d = (_) => _ === e || _ === t || l(_) || u[_ - e] === 1, v = new Float64Array(c + 1).fill(1 / 0), f = new Int32Array(c + 1), g = new Uint8Array(c + 1);
  v[0] = 0;
  for (let _ = e + 1; _ <= t; _++) {
    if (!d(_)) continue;
    const p = _ === t ? a : l(_), y = u[_ - 1 - e];
    for (let S = _ - 1; S >= e && !(u[S - e] !== y || y && !s && i(S + 1, _)); S--) {
      if (!d(S)) continue;
      const R = o(S, _);
      let T = Math.log(R / r) ** 2;
      if (R < r && T >= v[_ - e]) break;
      let D = 0;
      if (R > r) {
        const Y = Qv + (p ? $v : eg) * (1 - r / R);
        _ === t && !a ? T = 0 : !s && Y < T && ([T, D] = [Y, 1]);
      }
      s && !l(S) && i(S + 1, _) && (T += ng);
      const C = v[S - e] + T;
      C < v[_ - e] && (v[_ - e] = C, f[_ - e] = S, g[_ - e] = D);
    }
  }
  const w = [];
  for (let _ = t; _ > e; _ = w[0].from) {
    const p = f[_ - e];
    w.unshift({ from: p, to: _, height: o(p, _), short: g[_ - e] === 1 });
  }
  return w;
}
function og(e, t, r, a, s, o, l, i, c) {
  const u = a || !l ? e.length : e.length - Ml, d = ag(e, t, r, o, l, i), v = c / (1 + Zv * c / r), f = r <= tg;
  let g = t, w = t;
  for (; g < u; ) {
    for (; w < u && d.wide(g, w) * v < r * ni; ) w++;
    const _ = d.wide(g, w) * v < r * ni;
    if (_ && !a) break;
    const p = sg(g, w, v, _, f, d);
    _ || (p.length = Math.max(1, p.length - Vv));
    for (const y of p) {
      const S = y.short || y.height > rg;
      s(y.from, y.to, Math.round(S ? v : y.height), S), g = y.to;
    }
  }
  return g;
}
function tl(e, t, r, a, s, o, l = null, i = !1, c = qa) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + tn : 0;
  return og(t, r, a, s, (f, g, w, _ = !1) => {
    const p = [];
    for (let S = f; l && S < g; S++) {
      const R = Cr(t, S, l), T = S > 0 ? Cr(t, S - 1, l) : void 0;
      R !== T && p.push({ at: S, day: R, month: T === void 0 || R?.slice(0, 7) !== T?.slice(0, 7) });
    }
    const y = p.length && !i ? el + (f > 0 ? Xv : 0) : 0;
    e.push({ top: d + y, height: w, from: f, to: g, lead: y, loose: _, days: p, beside: i }), d += y + w + tn;
  }, o, l, i, c);
}
function Nr(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((d) => d.at === l) && (e.beside ? o += Js + tn + (l > e.from ? eu : 0) : l > e.from && (o += Sl - tn));
    const i = $c(a, t[l]), c = Math.round(uo(t[l]) * (e.height - i)), u = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + tn;
  }
  return s;
}
function Mo(e, t, r, a) {
  if (!e.days.length) return [];
  const s = Nr(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const i = s[o.at - e.from].x - tn - Js;
    return { ...o, beside: !0, leads: l === 0, x: i, w: Js, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const i = s[o.at - e.from], c = e.days[l + 1], u = c ? s[c.at - e.from].x - Sl / 2 : r;
    return { ...o, x: i.x, w: u - i.x, top: e.top - el, height: el };
  });
}
function lg(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function nl(e, t) {
  return Zs[e] ? lg(t, Zs[e].steps.length) : [];
}
function tu(e, t, r, a) {
  const { steps: s, lean: o } = Zs[e], l = Math.min(o, r * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / r, v = (f) => ({ y: -f - a * (1 - d) / 2, s: d });
    return { rest: v(i), open: v(i + Gv * (u + 1) / t) };
  });
}
function Eo(e, t, r, a, s) {
  const o = yn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const u of Nr(c, t, r, s))
        c.top + u.dy > a.bottom || u.x <= a.right && u.x + u.w >= a.left && l.push(u.index);
  }
  return l;
}
function yn(e, t, r) {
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
const Da = [95, 125, 165, qa, 290, 380], El = Da.flatMap((e, t) => t ? [Math.round(Math.sqrt(Da[t - 1] * e)), e] : [e]);
function Pa(e) {
  const t = (r) => Math.abs(Math.log(r / e));
  return El.reduce((r, a) => t(a) < t(r) ? a : r);
}
const hs = Da[0], Tl = Da[Da.length - 1], nu = "photos.zoom";
function us(e, t, r = Da) {
  const a = Pa(e);
  return (t > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function ru(e) {
  return 100 * Math.log(e / hs) / Math.log(Tl / hs);
}
function au(e) {
  return Math.round(hs * (Tl / hs) ** (e / 100));
}
function ig() {
  const e = Number(localStorage.getItem(nu));
  return e >= hs && e <= Tl ? e : qa;
}
function cg(e) {
  return localStorage.setItem(nu, String(e)), e;
}
var ug = /* @__PURE__ */ A('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), dg = /* @__PURE__ */ A('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function ai(e, t) {
  Rt(t, !0);
  const r = (v, f = At, g = At, w = At, _ = At, p = At, y = At, S = At, R = At) => {
    const T = /* @__PURE__ */ I(() => us(t.size, f()));
    var D = ug(), C = h(D), Y = h(C);
    H(() => {
      ce(D, "title", w()), ce(D, "aria-label", g()), ce(D, "aria-disabled", n(T) === null), ce(Y, "x", _()), ce(Y, "y", p()), ce(Y, "width", y()), ce(Y, "height", S()), ce(Y, "rx", R());
    }), Z("click", D, () => n(T) !== null && t.onzoom(n(T))), k(v, D);
  }, a = /* @__PURE__ */ I(() => ru(t.size));
  function s(v) {
    const f = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key];
    if (!f) return;
    v.preventDefault();
    const g = us(t.size, f, El);
    g !== null && t.onzoom(g);
  }
  var o = dg(), l = h(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = m(l, 2);
  let c;
  var u = m(h(i), 6), d = m(i, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), H(
    (v) => {
      c = Dt(i, "", c, { "--at": n(a) / 100 }), ce(u, "aria-valuetext", `${v ?? ""} pixels tall`), Pr(u, n(a));
    },
    [() => Pa(t.size)]
  ), Z("keydown", u, s), Z("input", u, (v) => t.onzoom(au(v.currentTarget.valueAsNumber))), k(e, o), Pt();
}
Nt(["click", "keydown", "input"]);
var fg = /* @__PURE__ */ A('<span class="badge"> </span>'), hg = /* @__PURE__ */ A("Filters<!>", 1), vg = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), gg = /* @__PURE__ */ A('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), pg = /* @__PURE__ */ A('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), mg = /* @__PURE__ */ A('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), _g = /* @__PURE__ */ A('<button class="link svelte-zne36e">Clear all</button>'), bg = /* @__PURE__ */ A("<div><!> <!></div>"), wg = /* @__PURE__ */ A('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), yg = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), xg = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), kg = /* @__PURE__ */ A('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Sg = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Mg = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Eg = /* @__PURE__ */ A('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), Tg = /* @__PURE__ */ A('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Ag = /* @__PURE__ */ A('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Rg = /* @__PURE__ */ A('<button class="menu go">Stack these</button>'), Pg = /* @__PURE__ */ A('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), zg = /* @__PURE__ */ A('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Cg = /* @__PURE__ */ A('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Og = /* @__PURE__ */ A('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Lg(e, t) {
  Rt(t, !0);
  const r = (G, he = At, je) => {
    let et = /* @__PURE__ */ gs(() => ol(je?.(), !1));
    var De = vg();
    let Me;
    var ze = h(De);
    {
      var Ke = (gt) => {
        var Mt = un();
        H(() => B(Mt, n(Te))), k(gt, Mt);
      }, rt = (gt) => {
        var Mt = un("Style");
        k(gt, Mt);
      }, ht = (gt) => {
        var Mt = hg(), qt = m(Ze(Mt));
        {
          var Qt = (Lt) => {
            var Ht = fg(), oe = h(Ht);
            H(() => B(oe, n(be))), k(Lt, Ht);
          };
          Q(qt, (Lt) => {
            n(be) && Lt(Qt);
          });
        }
        k(gt, Mt);
      }, ct = (gt) => {
        var Mt = un();
        H(() => B(Mt, i().on ? "Stacks" : "Stacks off")), k(gt, Mt);
      };
      Q(ze, (gt) => {
        he() === "sort" ? gt(Ke) : he() === "mix" ? gt(rt, 1) : he() === "filters" ? gt(ht, 2) : gt(ct, -1);
      });
    }
    H(() => {
      Me = Fe(De, 1, "menu svelte-zne36e", null, Me, { open: n(de) === he(), on: n(et) }), ce(De, "aria-expanded", n(de) === he());
    }), Z("click", De, (gt) => Ge(he(), gt)), k(G, De);
  };
  let a = J(t, "facets", 3, null), s = J(t, "filters", 19, () => ({})), o = J(t, "sort", 3, "newest"), l = J(t, "dates", 3, null), i = J(t, "stacking", 19, () => ({ on: !1, level: null })), c = J(t, "total", 3, null), u = J(t, "tiles", 3, null), d = J(t, "stacked", 3, null), v = J(t, "loading", 3, !1), f = J(t, "day", 3, null), g = J(t, "selecting", 3, !1), w = J(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = J(t, "onfilter", 3, () => {
  }), p = J(t, "onsort", 3, () => {
  }), y = J(t, "mixes", 3, null), S = J(t, "mix", 19, () => ({})), R = J(t, "onmix", 3, () => {
  }), T = J(t, "ondates", 3, () => {
  }), D = J(t, "onstack", 3, () => {
  }), C = J(t, "onzoom", 3, () => {
  }), Y = J(t, "onclear", 3, () => {
  }), q = J(t, "onday", 3, () => {
  }), O = J(t, "onleaveday", 3, () => {
  }), z = J(t, "onselecting", 3, () => {
  }), W = J(t, "oncopy", 3, () => {
  }), F = J(t, "ondeselect", 3, () => {
  }), $ = J(t, "onstackthese", 3, null), ee = J(t, "fixing", 3, !1), Se = J(t, "ontriage", 3, () => {
  }), le = J(t, "onsignout", 3, null), de = /* @__PURE__ */ ne(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), X = /* @__PURE__ */ ne(null), Re = /* @__PURE__ */ ne(0), fe = /* @__PURE__ */ ne(null);
  const me = /* @__PURE__ */ I(() => u() ?? c()), ke = /* @__PURE__ */ I(() => i().on ? d() ?? 0 : 0), ae = /* @__PURE__ */ I(() => Wc(a(), s())), we = /* @__PURE__ */ I(() => a()?.sorts ?? []), Te = /* @__PURE__ */ I(() => n(we).find((G) => G.value === o())?.label ?? o()), be = /* @__PURE__ */ I(() => Object.values(s()).reduce((G, he) => G + he.length, 0)), ge = /* @__PURE__ */ I(() => Gc(n(ae), s()));
  function Ne(G) {
    _()(G.dimension, s()[G.dimension].filter((he) => he !== G.value));
  }
  let $e = /* @__PURE__ */ ne(!1);
  const se = /* @__PURE__ */ I(() => n(de) === "filters" ? n($e) : n(ge).length > 0), Le = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, re = /* @__PURE__ */ I(() => Math.min(Le[n(de)] ?? 0, n(Re))), Pe = /* @__PURE__ */ I(() => Math.max(0, Math.min((n(fe)?.offsetLeft ?? 0) - 13, n(Re) - n(re))));
  function Ge(G, he) {
    x(fe, he.currentTarget, !0), x($e, n(ge).length > 0), x(de, n(de) === G ? "" : G, !0);
  }
  function it() {
    x(de, ""), n(fe)?.focus({ preventScroll: !0 });
  }
  function Ye(G) {
    G.key === "Escape" && n(de) && it();
  }
  function qe(G) {
    n(de) && !G.target.closest(".popover, [aria-haspopup]") && x(de, "");
  }
  function nt(G) {
    n(de) && !G.target.closest(".popover, [aria-haspopup]") && x(de, "");
  }
  It(() => {
    f()?.day, x(de, "");
  }), bn(() => {
    const G = new ResizeObserver(([he]) => {
      const je = Math.round(he.borderBoxSize?.[0]?.blockSize ?? he.contentRect.height);
      document.documentElement.style.setProperty("--header-h", je + "px");
    });
    return G.observe(n(X)), () => {
      G.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var at = Og();
  jt("keydown", cn, Ye), jt("pointerdown", cn, qe), jt("focusin", cn, nt);
  var st = Ze(at), dt = h(st), mt = h(dt);
  let Ae;
  var He = h(mt), Je = h(He), lt = h(Je), Qe = m(Je, 2), We = h(Qe), bt = m(Qe, 2);
  {
    var Tt = (G) => {
      var he = gg(), je = m(Ze(he), 2), et = h(je), De = m(je, 2), Me = h(De);
      H(
        (ze) => {
          B(et, ze), B(Me, n(ke) === 1 ? "stack" : "stacks");
        },
        [() => yt(n(ke))]
      ), k(G, he);
    };
    Q(bt, (G) => {
      n(ke) && G(Tt);
    });
  }
  nn(mt, (G) => rn?.(G));
  var vt = m(dt, 2), U = h(vt);
  let V;
  var Ee = h(U);
  {
    var Ie = (G) => {
      var he = pg(), je = Ze(he), et = h(je), De = m(je, 2), Me = h(De), ze = m(Me, 2), Ke = h(ze), rt = m(ze, 2), ht = m(De, 2), ct = h(ht);
      r(ct, () => "stacks", () => !i().on);
      var gt = m(ct, 2);
      ai(gt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return C();
        }
      });
      var Mt = m(gt, 2);
      $o(Mt, {}), H(
        (qt, Qt, Lt) => {
          ce(Me, "title", qt), Me.disabled = !f().previous, B(Ke, Qt), ce(rt, "title", Lt), rt.disabled = !f().next;
        },
        [
          () => f().previous ? Lr(f().previous) : "No earlier photos",
          () => Lr(f().day),
          () => f().next ? Lr(f().next) : "No later photos"
        ]
      ), Z("click", et, () => O()()), Z("click", Me, () => q()(f().previous)), Z("click", rt, () => q()(f().next)), k(G, he);
    }, Ve = (G) => {
      var he = wg(), je = Ze(he), et = h(je);
      r(et, () => "sort");
      var De = m(et, 2);
      {
        var Me = (oe) => {
          {
            let Ce = /* @__PURE__ */ I(() => Zc(S()));
            r(oe, () => "mix", () => n(Ce));
          }
        };
        Q(De, (oe) => {
          y() && oe(Me);
        });
      }
      var ze = m(De, 2);
      r(ze, () => "filters", () => n(be) > 0);
      var Ke = m(ze, 2);
      r(Ke, () => "stacks", () => !i().on);
      var rt = m(Ke, 2);
      let ht;
      var ct = m(rt, 2);
      {
        var gt = (oe) => {
          var Ce = bg();
          let Ue;
          var pt = h(Ce);
          _t(pt, 17, () => n(ge), (Ut) => Ut.dimension + " " + Ut.value, (Ut, Xt) => {
            var kn = mg(), In = h(kn), Br = h(In);
            H(() => {
              ce(kn, "title", `${n(Xt).title ?? ""}: ${n(Xt).label ?? ""}`), ce(kn, "aria-label", `Remove ${n(Xt).title ?? ""}: ${n(Xt).label ?? ""}`), B(Br, n(Xt).label);
            }), Z("click", kn, () => Ne(n(Xt))), k(Ut, kn);
          });
          var _e = m(pt, 2);
          {
            var Yt = (Ut) => {
              var Xt = _g();
              Z("click", Xt, () => Y()()), k(Ut, Xt);
            };
            Q(_e, (Ut) => {
              n(ge).length > 1 && Ut(Yt);
            });
          }
          H(() => Ue = Fe(Ce, 1, "chips svelte-zne36e", null, Ue, { waiting: !n(se) })), k(oe, Ce);
        };
        Q(ct, (oe) => {
          (n(ge).length || n(se)) && oe(gt);
        });
      }
      var Mt = m(je, 2), qt = h(Mt);
      ai(qt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return C();
        }
      });
      var Qt = m(qt, 2);
      $o(Qt, {});
      var Lt = m(Qt, 2);
      let Ht;
      H(() => {
        ht = Fe(rt, 1, "menu svelte-zne36e", null, ht, { on: g() }), ce(rt, "aria-checked", g()), Ht = Fe(Lt, 1, "menu round svelte-zne36e", null, Ht, { open: n(de) === "more" }), ce(Lt, "aria-expanded", n(de) === "more");
      }), Z("click", rt, () => z()(!g())), Z("click", Lt, (oe) => Ge("more", oe)), k(G, he);
    };
    Q(Ee, (G) => {
      f() ? G(Ie) : G(Ve, -1);
    });
  }
  nn(U, (G) => rn?.(G));
  var ot = m(U, 2);
  {
    var Be = (G) => {
      ts(G, {
        label: "Sort",
        get left() {
          return n(Pe);
        },
        get width() {
          return n(re);
        },
        children: (he, je) => {
          var et = Sg(), De = Ze(et);
          _t(De, 23, () => n(we), (Ke) => Ke.value, (Ke, rt, ht) => {
            var ct = yg();
            let gt;
            var Mt = h(ct), qt = h(Mt);
            H(() => {
              gt = Fe(ct, 1, "item svelte-zne36e", null, gt, {
                pair: n(ht) > 0 && n(ht) % 2 === 0,
                on: n(rt).value === o()
              }), ce(ct, "aria-checked", n(rt).value === o()), ce(ct, "data-current", n(rt).value === o()), B(qt, n(rt).label);
            }), Z("click", ct, () => {
              p()(n(rt).value), it();
            }), k(Ke, ct);
          });
          var Me = m(De, 2);
          {
            var ze = (Ke) => {
              var rt = kg(), ht = m(h(rt), 2);
              _t(ht, 21, () => ml, (ct) => ct.value, (ct, gt) => {
                var Mt = xg();
                let qt;
                var Qt = h(Mt);
                H(() => {
                  qt = Fe(Mt, 1, "segment", null, qt, { on: n(gt).value === l() }), ce(Mt, "aria-checked", n(gt).value === l()), B(Qt, n(gt).label);
                }), Z("click", Mt, () => T()(n(gt).value)), k(ct, Mt);
              }), k(Ke, rt);
            };
            Q(Me, (Ke) => {
              l() !== null && Ke(ze);
            });
          }
          k(he, et);
        },
        $$slots: { default: !0 }
      });
    }, L = (G) => {
      ts(G, {
        label: "Style",
        get left() {
          return n(Pe);
        },
        get width() {
          return n(re);
        },
        children: (he, je) => {
          Jc(he, {
            get groups() {
              return y();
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
    }, j = (G) => {
      ts(G, {
        label: "Filters",
        get left() {
          return n(Pe);
        },
        get width() {
          return n(re);
        },
        children: (he, je) => {
          Xc(he, {
            get dimensions() {
              return n(ae);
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
    }, te = (G) => {
      ts(G, {
        label: "Stacks",
        get left() {
          return n(Pe);
        },
        get width() {
          return n(re);
        },
        children: (he, je) => {
          {
            let et = /* @__PURE__ */ I(() => a()?.stacking), De = /* @__PURE__ */ I(() => !v() && c() !== null && c() === u());
            Qc(he, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(et);
              },
              get selected() {
                return w();
              },
              get none() {
                return n(De);
              },
              get onstack() {
                return D();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ye = (G) => {
      ts(G, {
        label: "More",
        get left() {
          return n(Pe);
        },
        get width() {
          return n(re);
        },
        children: (he, je) => {
          var et = Tg(), De = h(et);
          {
            var Me = (Ke) => {
              var rt = Mg();
              Z("click", rt, () => le()()), k(Ke, rt);
            }, ze = (Ke) => {
              var rt = Eg(), ht = Ze(rt), ct = m(ht, 2);
              Z("click", ht, () => location.assign("/add")), Z("click", ct, () => Se()()), k(Ke, rt);
            };
            Q(De, (Ke) => {
              le() ? Ke(Me) : Ke(ze, -1);
            });
          }
          k(he, et);
        },
        $$slots: { default: !0 }
      });
    };
    Q(ot, (G) => {
      n(de) === "sort" ? G(Be) : n(de) === "mix" && y() ? G(L, 1) : n(de) === "filters" ? G(j, 2) : n(de) === "stacks" ? G(te, 3) : n(de) === "more" && G(ye, 4);
    });
  }
  xn(st, (G) => x(X, G), () => n(X));
  var ve = m(st, 2);
  {
    var pe = (G) => {
      var he = Cg(), je = h(he);
      {
        var et = (Me) => {
          var ze = Pg(), Ke = Ze(ze), rt = h(Ke), ht = h(rt), ct = m(rt, 2), gt = h(ct), Mt = m(ct, 2);
          {
            var qt = (Ce) => {
              var Ue = Ag(), pt = m(Ze(Ue), 2), _e = h(pt), Yt = m(pt, 2), Ut = h(Yt);
              H(
                (Xt) => {
                  B(_e, Xt), B(Ut, w().stacks === 1 ? "stack" : "stacks");
                },
                [() => yt(w().stacks)]
              ), k(Ce, Ue);
            };
            Q(Mt, (Ce) => {
              w().stacks && Ce(qt);
            });
          }
          var Qt = m(Ke, 2);
          {
            var Lt = (Ce) => {
              var Ue = Rg();
              H(() => Ue.disabled = ee()), Z("click", Ue, () => $()()), k(Ce, Ue);
            };
            Q(Qt, (Ce) => {
              $() && Ce(Lt);
            });
          }
          var Ht = m(Qt, 2), oe = m(Ht, 2);
          H(
            (Ce) => {
              B(ht, Ce), B(gt, w().photos === 1 ? "photo" : "photos");
            },
            [() => yt(w().photos)]
          ), Z("click", Ht, () => W()()), Z("click", oe, () => F()()), k(Me, ze);
        }, De = (Me) => {
          var ze = zg(), Ke = m(Ze(ze), 2);
          Z("click", Ke, () => z()(!1)), k(Me, ze);
        };
        Q(je, (Me) => {
          w().photos ? Me(et) : Me(De, -1);
        });
      }
      nn(he, (Me) => rn?.(Me)), lr(1, he, () => Xs, () => ({ duration: 180 })), lr(2, he, () => Xs, () => ({ duration: 120 })), k(G, he);
    };
    Q(ve, (G) => {
      g() && !f() && G(pe);
    });
  }
  H(
    (G) => {
      Ae = Fe(mt, 1, "glass lifts tally svelte-zne36e", null, Ae, { paired: i().on, loading: v() }), ce(mt, "aria-busy", v()), B(lt, G), B(We, n(me) === 1 ? "photo" : "photos"), V = Fe(U, 1, "glass lifts bar svelte-zne36e", null, V, { chipped: n(se) });
    },
    [() => n(me) === null ? "…" : yt(n(me))]
  ), Vr(vt, "clientWidth", (G) => x(Re, G)), k(e, at), Pt();
}
Nt(["click"]);
function Ng(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Ig(e, { delay: t = 0, duration: r = 400, easing: a = Ng, axis: s = "y" } = {}) {
  const o = getComputedStyle(e), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (y) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${y[0].toUpperCase()}${y.slice(1)}`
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
    css: (y) => `overflow: hidden;opacity: ${Math.min(y * 20, 1) * l};${i}: ${y * c}px;padding-${u[0]}: ${y * v}px;padding-${u[1]}: ${y * f}px;margin-${u[0]}: ${y * g}px;margin-${u[1]}: ${y * w}px;border-${u[0]}-width: ${y * _}px;border-${u[1]}-width: ${y * p}px;min-${i}: 0`
  };
}
var Dg = /* @__PURE__ */ Nn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function Qs(e, t) {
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
  var a = Dg(), s = h(a);
  H(() => ce(s, "d", r[t.name])), k(e, a);
}
var Fg = /* @__PURE__ */ A('<div role="dialog" tabindex="-1"><!></div>');
function ns(e, t) {
  Rt(t, !0);
  let r = J(t, "slim", 3, !1), a = /* @__PURE__ */ ne(null);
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
  var o = Fg();
  let l;
  var i = h(o);
  bs(i, () => t.children), xn(o, (c) => x(a, c), () => n(a)), nn(o, (c) => rn?.(c)), H(() => {
    l = Fe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), ce(o, "aria-label", t.label);
  }), Z("keydown", o, function(...c) {
    wl?.apply(this, c);
  }), lr(1, o, () => s, () => ({ duration: 240 })), lr(2, o, () => s, () => ({ duration: 120 })), k(e, o), Pt();
}
Nt(["keydown"]);
var jg = /* @__PURE__ */ A('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function Bg(e, t) {
  Rt(t, !0);
  let r = /* @__PURE__ */ ne(!1);
  const a = /* @__PURE__ */ I(() => ru(t.size) / 100);
  function s(_) {
    const p = us(t.size, _);
    p !== null && t.onzoom(p);
  }
  function o(_) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[_.key];
    p && (_.preventDefault(), _.stopPropagation(), s(p));
  }
  var l = jg();
  let i, c;
  var u = h(l), d = h(u);
  Qs(d, { name: "smaller" });
  var v = m(u, 2), f = m(h(v), 4), g = m(v, 2), w = h(g);
  Qs(w, { name: "larger" }), H(
    (_, p) => {
      i = Fe(l, 1, "zoom svelte-ta6yz", null, i, { held: n(r) }), c = Dt(l, "", c, { "--at": n(a) }), u.disabled = _, ce(f, "aria-valuetext", `${t.size ?? ""} pixels tall`), Pr(f, n(a) * 100), g.disabled = p;
    },
    [
      () => us(t.size, -1) === null,
      () => us(t.size, 1) === null
    ]
  ), Z("click", u, () => s(-1)), Z("input", f, (_) => t.onzoom(au(_.currentTarget.valueAsNumber))), Z("keydown", f, o), Z("pointerdown", f, () => x(r, !0)), Z("pointerup", f, () => x(r, !1)), jt("pointercancel", f, () => x(r, !1)), Z("change", f, () => x(r, !1)), Z("click", g, () => s(1)), k(e, l), Pt();
}
Nt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const xa = (e, t = At, r = At, a = At, s) => {
  let o = /* @__PURE__ */ gs(() => ol(s?.(), !1));
  var l = Yg(), i = h(l);
  Qs(i, {
    get name() {
      return t();
    }
  }), H(() => {
    ce(l, "aria-label", r()), l.disabled = n(o);
  }), Z("click", l, function(...c) {
    a()?.apply(this, c);
  }), k(e, l);
}, si = (e, t = At, r = At, a = At, s = At) => {
  var o = Wg();
  _t(o, 21, r, (l) => l.value, (l, i) => {
    var c = Kg();
    let u;
    var d = h(c);
    H(() => {
      u = Fe(c, 1, "segment svelte-cmxzsd", null, u, { on: n(i).value === a() }), ce(c, "aria-checked", n(i).value === a()), B(d, n(i).label);
    }), Z("click", c, () => s()(n(i).value)), k(l, c);
  }), H(() => ce(o, "aria-label", t())), k(e, o);
};
var qg = /* @__PURE__ */ A('<span class="badge svelte-cmxzsd"> </span>'), Hg = /* @__PURE__ */ A('<button aria-haspopup="dialog"><!> <!></button>'), Yg = /* @__PURE__ */ A('<button class="tool svelte-cmxzsd"><!></button>'), Ug = /* @__PURE__ */ A("<!> <!> <!>", 1), Kg = /* @__PURE__ */ A('<button role="radio" data-item=""> </button>'), Wg = /* @__PURE__ */ A('<div class="segments" role="radiogroup" data-row=""></div>'), Gg = /* @__PURE__ */ A('<button class="out svelte-cmxzsd">Sign out</button>'), Xg = /* @__PURE__ */ A('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Vg = /* @__PURE__ */ A('<div class="chips svelte-cmxzsd"></div>'), Zg = /* @__PURE__ */ A('<small class="svelte-cmxzsd"> </small>'), Jg = /* @__PURE__ */ A('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Qg = /* @__PURE__ */ A('<strong class="svelte-cmxzsd">Tap photos</strong>'), $g = /* @__PURE__ */ A('<button class="word go svelte-cmxzsd">Stack</button>'), ep = /* @__PURE__ */ A('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), tp = /* @__PURE__ */ A('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), np = /* @__PURE__ */ A("<!> <!> <!> <!>", 1), rp = /* @__PURE__ */ A("<!> <!> <!> <!> <!>", 1), ap = /* @__PURE__ */ A('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), sp = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), op = /* @__PURE__ */ A('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), lp = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><!></section>'), ip = /* @__PURE__ */ A('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), cp = /* @__PURE__ */ A('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), up = /* @__PURE__ */ A('<div class="styles svelte-cmxzsd"><!></div>'), dp = /* @__PURE__ */ A('<div class="stacks svelte-cmxzsd"><!></div>'), fp = /* @__PURE__ */ A('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function hp(e, t) {
  Rt(t, !0);
  const r = (j, te = At, ye = At, ve = At, pe) => {
    let G = /* @__PURE__ */ gs(() => ol(pe?.(), 0));
    var he = Hg();
    let je;
    var et = h(he);
    Qs(et, {
      get name() {
        return ye();
      }
    });
    var De = m(et, 2);
    {
      var Me = (ze) => {
        var Ke = qg(), rt = h(Ke);
        H(() => B(rt, n(G))), k(ze, Ke);
      };
      Q(De, (ze) => {
        n(G) && ze(Me);
      });
    }
    H(() => {
      je = Fe(he, 1, "tool svelte-cmxzsd", null, je, { on: n(le) === te() }), ce(he, "aria-label", ve()), ce(he, "aria-expanded", n(le) === te());
    }), Z("click", he, (ze) => Pe(te(), ze)), k(j, he);
  }, a = (j) => {
    var te = Ug(), ye = Ze(te);
    r(ye, () => "stacks", () => "stacks", () => "Stacks");
    var ve = m(ye, 2);
    r(ve, () => "zoom", () => "zoom", () => "Zoom");
    var pe = m(ve, 2);
    xa(pe, () => n(fe) === "dark" ? "sun" : "moon", () => n(fe) === "dark" ? "White background" : "Black background", () => () => x(fe, xl(n(fe) === "dark" ? "light" : "dark"), !0)), k(j, te);
  };
  let s = J(t, "facets", 3, null), o = J(t, "filters", 19, () => ({})), l = J(t, "sort", 3, "newest"), i = J(t, "dates", 3, null), c = J(t, "stacking", 19, () => ({ on: !1, level: null })), u = J(t, "total", 3, null), d = J(t, "tiles", 3, null), v = J(t, "stacked", 3, null), f = J(t, "loading", 3, !1), g = J(t, "day", 3, null), w = J(t, "selecting", 3, !1), _ = J(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = J(t, "onfilter", 3, () => {
  }), y = J(t, "onsort", 3, () => {
  }), S = J(t, "mixes", 3, null), R = J(t, "mix", 19, () => ({})), T = J(t, "onmix", 3, () => {
  }), D = J(t, "ondates", 3, () => {
  }), C = J(t, "onstack", 3, () => {
  }), Y = J(t, "onzoom", 3, () => {
  }), q = J(t, "onclear", 3, () => {
  }), O = J(t, "onday", 3, () => {
  }), z = J(t, "onleaveday", 3, () => {
  }), W = J(t, "onselecting", 3, () => {
  }), F = J(t, "oncopy", 3, () => {
  }), $ = J(t, "onstackthese", 3, null), ee = J(t, "fixing", 3, !1), Se = J(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), le = /* @__PURE__ */ ne(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), de = /* @__PURE__ */ ne(0), X = null, Re = /* @__PURE__ */ ne(null), fe = /* @__PURE__ */ ne(Ot(yl()));
  const me = /* @__PURE__ */ I(() => d() ?? u()), ke = /* @__PURE__ */ I(() => c().on ? v() ?? 0 : 0), ae = /* @__PURE__ */ I(() => Wc(s(), o())), we = /* @__PURE__ */ I(() => Gc(n(ae), o())), Te = /* @__PURE__ */ I(() => w() && !g()), be = (j, te) => `${yt(j)} ${j === 1 ? te : te + "s"}`, ge = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ne = /* @__PURE__ */ I(() => s()?.sorts ?? []), $e = /* @__PURE__ */ I(() => n(Ne).flatMap((j, te) => te % 2 ? [] : [
    {
      name: ge[j.value] ?? j.label,
      ways: n(Ne).slice(te, te + 2)
    }
  ])), se = /* @__PURE__ */ I(() => n($e).find(({ ways: j }) => j.some((te) => te.value === l()))), Le = /* @__PURE__ */ I(() => n(Ne).find((j) => j.value === l())?.label ?? "");
  function re(j) {
    p()(j.dimension, o()[j.dimension].filter((te) => te !== j.value));
  }
  function Pe(j, te) {
    X = te.currentTarget;
    const { left: ye, width: ve } = X.getBoundingClientRect();
    x(de, ye + ve / 2), x(le, n(le) === j ? "" : j, !0);
  }
  function Ge(j) {
    j.key !== "Escape" || !n(le) || (x(le, ""), X?.focus({ preventScroll: !0 }));
  }
  function it(j) {
    !n(le) || j.target.closest(".popover, .pill") || (j.preventDefault(), j.stopPropagation(), x(le, ""));
  }
  It(() => {
    g()?.day, n(Te), x(le, "");
  }), It(() => document.documentElement.style.setProperty("--rail", n(le) ? "hidden" : "visible"));
  const Ye = {
    "--header-h": "",
    "--foot-h": "68px",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  bn(() => {
    const j = document.documentElement.style, te = new ResizeObserver(() => j.setProperty("--header-h", `calc(${n(Re).offsetHeight}px - var(--header-top))`));
    te.observe(n(Re));
    for (const [ye, ve] of Object.entries(Ye)) j.setProperty(ye, ve);
    return () => {
      te.disconnect();
      for (const ye in Ye) j.removeProperty(ye);
    };
  });
  var qe = fp();
  jt("keydown", cn, Ge), jt("click", cn, it, !0);
  var nt = Ze(qe), at = h(nt);
  let st;
  var dt = h(at), mt = m(at, 2), Ae = h(mt), He = m(mt, 2);
  {
    var Je = (j) => {
      var te = Gg();
      Z("click", te, () => Se()()), k(j, te);
    };
    Q(He, (j) => {
      Se() && !g() && j(Je);
    });
  }
  var lt = m(He, 2);
  {
    var Qe = (j) => {
      var te = Vg();
      _t(te, 21, () => n(we), (ye) => ye.dimension + " " + ye.value, (ye, ve) => {
        var pe = Xg(), G = h(pe), he = h(G);
        H(() => {
          ce(pe, "aria-label", `Remove ${n(ve).title ?? ""}: ${n(ve).label ?? ""}`), B(he, n(ve).label);
        }), Z("click", pe, () => re(n(ve))), k(ye, pe);
      }), k(j, te);
    };
    Q(lt, (j) => {
      n(we).length && !g() && j(Qe);
    });
  }
  xn(nt, (j) => x(Re, j), () => n(Re));
  var We = m(nt, 2);
  let bt;
  var Tt = h(We);
  {
    var vt = (j) => {
      var te = tp(), ye = Ze(te);
      xa(ye, () => "close", () => "Stop selecting", () => () => W()(!1));
      var ve = m(ye, 2), pe = h(ve);
      {
        var G = (De) => {
          var Me = Jg(), ze = Ze(Me), Ke = h(ze), rt = m(ze, 2);
          {
            var ht = (ct) => {
              var gt = Zg(), Mt = h(gt);
              H((qt) => B(Mt, qt), [() => be(_().stacks, "stack")]), k(ct, gt);
            };
            Q(rt, (ct) => {
              _().stacks && ct(ht);
            });
          }
          H((ct) => B(Ke, ct), [() => be(_().photos, "photo")]), k(De, Me);
        }, he = (De) => {
          var Me = Qg();
          k(De, Me);
        };
        Q(pe, (De) => {
          _().photos ? De(G) : De(he, -1);
        });
      }
      var je = m(ve, 2);
      {
        var et = (De) => {
          var Me = ep(), ze = Ze(Me), Ke = m(ze, 2);
          {
            var rt = (ht) => {
              var ct = $g();
              H(() => ct.disabled = ee()), Z("click", ct, () => $()()), k(ht, ct);
            };
            Q(Ke, (ht) => {
              $() && ht(rt);
            });
          }
          Z("click", ze, () => F()()), k(De, Me);
        };
        Q(je, (De) => {
          _().photos && De(et);
        });
      }
      k(j, te);
    }, U = (j) => {
      var te = np(), ye = Ze(te);
      xa(ye, () => "close", () => "Back to all photos", () => () => z()());
      var ve = m(ye, 2);
      xa(ve, () => "back", () => "Previous day", () => () => O()(g().previous), () => !g().previous);
      var pe = m(ve, 2);
      xa(pe, () => "next", () => "Next day", () => () => O()(g().next), () => !g().next);
      var G = m(pe, 2);
      a(G), k(j, te);
    }, V = (j) => {
      var te = rp(), ye = Ze(te);
      r(ye, () => "filters", () => "filter", () => "Filters", () => n(we).length);
      var ve = m(ye, 2);
      r(ve, () => "sort", () => "sort", () => "Sort");
      var pe = m(ve, 2);
      {
        var G = (et) => {
          r(et, () => "mix", () => "mix", () => "Style");
        };
        Q(pe, (et) => {
          S() && et(G);
        });
      }
      var he = m(pe, 2);
      a(he);
      var je = m(he, 2);
      xa(je, () => "select", () => "Select", () => () => W()(!0)), k(j, te);
    };
    Q(Tt, (j) => {
      n(Te) ? j(vt) : g() ? j(U, 1) : j(V, -1);
    });
  }
  nn(We, (j) => rn?.(j));
  var Ee = m(We, 2);
  {
    var Ie = (j) => {
      ns(j, {
        label: "Filters",
        get from() {
          return n(de);
        },
        children: (te, ye) => {
          var ve = sp(), pe = Ze(ve), G = m(h(pe), 2);
          {
            var he = (De) => {
              var Me = ap(), ze = Ze(Me), Ke = h(ze), rt = m(ze, 2);
              H((ht) => B(Ke, ht), [
                () => n(me) === null ? "" : be(n(me), "photo")
              ]), Z("click", rt, () => q()()), k(De, Me);
            };
            Q(G, (De) => {
              n(we).length && De(he);
            });
          }
          var je = m(pe, 2), et = h(je);
          Xc(et, {
            get dimensions() {
              return n(ae);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), k(te, ve);
        },
        $$slots: { default: !0 }
      });
    }, Ve = (j) => {
      ns(j, {
        label: "Sort",
        get from() {
          return n(de);
        },
        children: (te, ye) => {
          var ve = cp(), pe = m(Ze(ve), 2), G = h(pe);
          _t(G, 21, () => n($e), (Me) => Me.name, (Me, ze) => {
            var Ke = op();
            let rt;
            var ht = h(Ke), ct = h(ht);
            H(() => {
              rt = Fe(Ke, 1, "item svelte-cmxzsd", null, rt, { on: n(ze) === n(se) }), ce(Ke, "aria-checked", n(ze) === n(se)), B(ct, n(ze).name);
            }), Z("click", Ke, () => n(ze) !== n(se) && y()(n(ze).ways[0].value)), k(Me, Ke);
          });
          var he = m(G, 2);
          {
            var je = (Me) => {
              var ze = lp(), Ke = h(ze);
              si(Ke, () => "Order", () => n(se).ways, l, y), k(Me, ze);
            };
            Q(he, (Me) => {
              n(se) && Me(je);
            });
          }
          var et = m(he, 2);
          {
            var De = (Me) => {
              var ze = ip(), Ke = m(h(ze), 2);
              si(Ke, () => "Dates", () => ml, i, D), lr(3, ze, () => Ig, () => ({ duration: 200 })), k(Me, ze);
            };
            Q(et, (Me) => {
              i() !== null && Me(De);
            });
          }
          k(te, ve);
        },
        $$slots: { default: !0 }
      });
    }, ot = (j) => {
      ns(j, {
        label: "Style",
        get from() {
          return n(de);
        },
        children: (te, ye) => {
          var ve = up(), pe = h(ve);
          Jc(pe, {
            get groups() {
              return S();
            },
            get mix() {
              return R();
            },
            get onmix() {
              return T();
            }
          }), k(te, ve);
        },
        $$slots: { default: !0 }
      });
    }, Be = (j) => {
      ns(j, {
        label: "Stacks",
        get from() {
          return n(de);
        },
        children: (te, ye) => {
          var ve = dp(), pe = h(ve);
          {
            let G = /* @__PURE__ */ I(() => s()?.stacking), he = /* @__PURE__ */ I(() => !f() && u() !== null && u() === d());
            Qc(pe, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(G);
              },
              get selected() {
                return _();
              },
              get none() {
                return n(he);
              },
              get onstack() {
                return C();
              }
            });
          }
          k(te, ve);
        },
        $$slots: { default: !0 }
      });
    }, L = (j) => {
      ns(j, {
        label: "Zoom",
        get from() {
          return n(de);
        },
        slim: !0,
        children: (te, ye) => {
          Bg(te, {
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
    Q(Ee, (j) => {
      n(le) === "filters" ? j(Ie) : n(le) === "sort" ? j(Ve, 1) : n(le) === "mix" && S() ? j(ot, 2) : n(le) === "stacks" ? j(Be, 3) : n(le) === "zoom" && j(L, 4);
    });
  }
  H(
    (j, te) => {
      ce(at, "aria-busy", f()), st = Fe(at, 1, "svelte-cmxzsd", null, st, { loading: f() }), B(dt, j), B(Ae, te), bt = Fe(We, 1, "glass pill svelte-cmxzsd", null, bt, { picking: n(Te) });
    },
    [
      () => g() ? Lr(g().day, "short") : n(me) === null ? "…" : be(n(me), "photo"),
      () => [
        g() ? n(me) !== null && be(n(me), "photo") : n(Le),
        n(ke) > 0 && be(n(ke), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), k(e, qe), Pt();
}
Nt(["click"]);
const vp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], oi = "That photo is no longer in the library.", li = "The file for that photo is not where it should be.", gp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": oi,
  "/api/reveal 404": oi,
  "/api/reveal 403": li,
  "/api/reveal 409": li
};
function pp(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = vp.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: gp[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function mp(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function _p(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (C) => Math.sqrt(C) * 120, easing: l = mp } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var v = bp(e), f = e.clientWidth / r.width / v, g = e.clientHeight / r.height / v, w = t.left + t.width * u, _ = t.top + t.height * d, p = r.left + r.width * u, y = r.top + r.height * d, S = (w - p) * f, R = (_ - y) * g, T = t.width / r.width, D = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (C, Y) => {
      var q = Y * S, O = Y * R, z = C + Y * T, W = C + Y * D;
      return `transform: ${c} translate(${q}px, ${O}px) scale(${z}, ${W});`;
    }
  };
}
function bp(e) {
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
function wp(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function yp(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function xp(e) {
  return { action: "remove", photos: [e.s] };
}
function kp(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Sp(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Mp = 25;
function ii(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = uo(o) * r;
    s + tn + l > t && (a.push([]), s = -tn), a.at(-1).push(l), s += tn + l;
  }
  return a;
}
function ci(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(uo)));
  const o = (d) => {
    const v = ii(e, t, d).length;
    return v * d + tn * (v - 1) <= r;
  };
  o(s) && (a = s);
  for (let d = 0; d < Mp && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = ii(e, t, a), i = (d) => d.reduce((v, f) => v + f, 0) + tn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (r - l.length * a - tn * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let f = c;
    return d.map((g) => {
      const w = {
        x: Math.round(f),
        y: Math.round(u + v * (a + tn)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return f += g + tn, w;
    });
  });
}
function ui(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function Ep(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const Fs = [768, 1536], Tp = 0.9, jn = globalThis.document?.documentElement.dataset.hosted !== void 0, rl = (e, t = jn) => t ? `/p/384/${e}` : `/t/${e}.webp`, Ap = (e, t = jn) => t ? `/p/160/${e}` : `/t/${e}.webp`, aa = (e) => Fs.find((t) => e * Tp <= t) ?? Fs[Fs.length - 1], $s = (e, t = 1 / 0, r = jn) => r ? `/p/${aa(t)}/${e}` : `/${aa(t) === Fs[0] ? "m" : "d"}/${e}.webp`, To = (e) => {
  var t = Rp();
  k(e, t);
};
var Rp = /* @__PURE__ */ Nn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Pp = /* @__PURE__ */ A('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), zp = /* @__PURE__ */ A('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Cp = /* @__PURE__ */ A('<div class="picture svelte-5g1i2z"><!></div>'), Op = /* @__PURE__ */ A('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Lp = /* @__PURE__ */ A('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Np = /* @__PURE__ */ A('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Ip = /* @__PURE__ */ A("<div><!> <!></div>"), Dp = /* @__PURE__ */ A('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Fp = /* @__PURE__ */ A('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), jp = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Bp = /* @__PURE__ */ A('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), qp = /* @__PURE__ */ A('<button class="reset svelte-5g1i2z" type="button"> </button>'), Hp = /* @__PURE__ */ A('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Yp(e, t) {
  Rt(t, !0);
  const r = (oe, Ce = At, Ue = At) => {
    var pt = Pp(), _e = Ze(pt), Yt = m(_e, 2);
    let Ut;
    H(
      (Xt, kn, In) => {
        ce(_e, "src", Xt), ce(Yt, "src", kn), ce(Yt, "decoding", n(X) >= 0 ? "sync" : "async"), Ut = Fe(Yt, 1, "svelte-5g1i2z", null, Ut, In);
      },
      [
        () => rl(Ce().s),
        () => $s(Ce().s, Math.max(Ue().w, Ue().h) * devicePixelRatio),
        () => ({ loaded: n($).has(Ce().id) })
      ]
    ), jt("load", Yt, () => x($, new Set(n($)).add(Ce().id), !0)), k(oe, pt);
  };
  let a = J(t, "frames", 19, () => []), s = J(t, "cover", 3, null), o = J(t, "origin", 3, null), l = J(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = J(t, "caption", 3, async () => null), c = J(t, "onsameday", 3, null), u = J(t, "name", 3, null), d = J(t, "onfix", 3, () => {
  }), v = J(t, "fixing", 3, !1), f = J(t, "still", 3, !1), g = J(t, "back", 3, !1), w = J(t, "forward", 3, !1), _ = J(t, "onstep", 3, () => {
  }), p = J(t, "onreveal", 3, null), y = J(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ ne(Ot(document.documentElement.clientWidth)), R = /* @__PURE__ */ ne(Ot(document.documentElement.clientHeight));
  const T = 84, D = 44, C = /* @__PURE__ */ I(() => n(S) < 640), Y = /* @__PURE__ */ I(() => n(C) ? 64 : 28), q = /* @__PURE__ */ I(() => n(C) ? 12 : 72), O = /* @__PURE__ */ I(() => a().length > 1), z = /* @__PURE__ */ I(() => n(O) ? `${a().length} photos in this stack` : "One photo"), W = /* @__PURE__ */ I(() => a().findIndex((oe) => oe.id === s()));
  let F = /* @__PURE__ */ ne(null), $ = /* @__PURE__ */ ne(Ot(/* @__PURE__ */ new Set()));
  const ee = /* @__PURE__ */ I(() => Math.max(0, n(S) - n(q) * 2)), Se = /* @__PURE__ */ I(() => Math.max(0, n(R) - n(Y) - T)), le = /* @__PURE__ */ I(() => ci(a(), n(ee), n(Se)));
  let de = /* @__PURE__ */ ne(null);
  const X = /* @__PURE__ */ I(() => Ep(a(), n(de))), Re = /* @__PURE__ */ I(() => n(le).map((oe, Ce) => Ce === n(X) ? ci([a()[Ce]], n(ee), n(Se))[0] : oe)), fe = /* @__PURE__ */ I(() => n(X) >= 0 ? `${n(X) + 1} of ${a().length}` : `${a().length} photos`), me = /* @__PURE__ */ I(() => a()[n(X) >= 0 ? n(X) : Math.max(0, n(W))]);
  function ke(oe, Ce, Ue) {
    const pt = oe.id === s() || Ue === n(X) ? o() : l().get(oe.id);
    return pt ? ui(
      {
        x: pt.left - n(q),
        y: pt.top - n(we) - n(Y),
        w: pt.width,
        h: pt.height
      },
      Ce
    ) : null;
  }
  let ae = window.scrollY, we = /* @__PURE__ */ ne(0);
  It(() => {
    o(), ae = window.scrollY;
  });
  let Te = /* @__PURE__ */ ne(null);
  const be = /* @__PURE__ */ I(() => n(me)?.id);
  It(() => {
    const oe = n(be);
    let Ce = !0;
    const Ue = setTimeout(
      async () => {
        const pt = await i()(oe);
        Ce && x(Te, pt, !0);
      },
      90
    );
    return () => {
      Ce = !1, clearTimeout(Ue);
    };
  });
  const ge = 220, Ne = 110, $e = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let se = /* @__PURE__ */ ne(null), Le = null, re = 0;
  const Pe = (oe) => n(F)?.querySelectorAll(".frame")[oe];
  function Ge() {
    Le?.cancel(), Le = null, x(se, null);
  }
  async function it(oe, Ce) {
    const Ue = n(F).querySelector(".frames").getBoundingClientRect(), pt = Pe(oe).getBoundingClientRect();
    if (Ge(), x(de, Ce, !0), $e() || (x(se, a()[oe].id, !0), await Xr(), !n(
      F
      // closed meanwhile
    ))) return;
    const _e = {
      x: pt.left - Ue.left,
      y: pt.top - Ue.top,
      w: pt.width,
      h: pt.height
    }, Yt = Pe(oe)?.animate({ transform: [ui(_e, n(Re)[oe]) ?? "none", "none"] }, {
      duration: ge,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Yt) return Ge();
    Le = Yt, Yt.onfinish = () => Le === Yt && Ge();
  }
  let Ye = !1;
  function qe(oe, Ce) {
    n(Je) || (Ye = Ce, it(oe, { id: a()[oe].id, at: oe }), n(F).focus({ preventScroll: !0 }));
  }
  async function nt() {
    const oe = n(X);
    await it(oe, null), Ye && n(F) && Pe(oe)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function at(oe) {
    const Ce = n(X) + oe;
    Ce < 0 || Ce >= a().length || (Ge(), x(de, { id: a()[Ce].id, at: Ce }, !0));
  }
  It(() => {
    n(X), a().length < 2 && x(de, null), Xr().then(() => {
      document.activeElement === document.body && n(F)?.focus({ preventScroll: !0 });
    });
  });
  const st = 1600;
  let dt = /* @__PURE__ */ ne(!1), mt = 0;
  function Ae() {
    x(dt, !1), clearTimeout(mt), mt = setTimeout(() => x(dt, !0), st);
  }
  const He = 220;
  let Je = /* @__PURE__ */ ne(!1), lt = 0;
  function Qe() {
    n(Je) || (Ge(), x(we, window.scrollY - ae), x(Je, !0), lt = setTimeout(y(), He));
  }
  function We(oe, Ce = !1) {
    if (n(Je)) return;
    if (n(X) < 0) {
      _()(oe, Ce);
      return;
    }
    const Ue = performance.now();
    Ce && Ue - re < Ne || (re = Ue, at(oe));
  }
  function bt(oe) {
    const Ce = [...n(F).querySelectorAll("button:not(:disabled)")].filter((_e) => _e.checkVisibility({ visibilityProperty: !0 })), Ue = Ce.indexOf(document.activeElement), pt = Ue >= 0 || document.activeElement === n(F);
    (oe.shiftKey ? Ue > 0 : pt && Ue < Ce.length - 1) || (oe.preventDefault(), Ce.at(oe.shiftKey ? -1 : 0)?.focus());
  }
  function Tt(oe) {
    if (!(oe.altKey || oe.ctrlKey || oe.metaKey)) {
      if (oe.key === "Tab") {
        bt(oe);
        return;
      }
      if (oe.key === "Escape") {
        n(X) >= 0 && !n(Je) ? nt() : Qe();
        return;
      }
      if ((oe.key === "Enter" || oe.key === " ") && oe.target === n(F)) {
        if (oe.preventDefault(), oe.repeat || !n(O)) return;
        n(X) >= 0 ? nt() : qe(Math.max(0, n(W)), !1);
        return;
      }
      oe.key !== "ArrowLeft" && oe.key !== "ArrowRight" || (oe.preventDefault(), We(oe.key === "ArrowLeft" ? -1 : 1, oe.repeat));
    }
  }
  function vt(oe) {
    oe.button !== 0 || !n(F).contains(oe.target) || oe.target.closest(".frame, .lane, .actions") || Qe();
  }
  bn(() => (n(F)?.focus(), Ae(), () => {
    Le?.cancel(), clearTimeout(mt), clearTimeout(lt);
  }));
  var U = Hp();
  jt("keydown", cn, Tt), jt("pointerdown", cn, vt), jt("pointermove", cn, Ae);
  let V;
  Dt(U, "", {}, { "--leave": "220ms" });
  var Ee = h(U);
  let Ie, Ve;
  _t(Ee, 31, a, (oe) => oe.id, (oe, Ce, Ue) => {
    var pt = Ip();
    let _e, Yt;
    var Ut = h(pt);
    {
      var Xt = (dn) => {
        var $t = zp(), ir = h($t);
        r(ir, () => n(Ce), () => n(Re)[n(Ue)]), H(() => ce($t, "aria-label", n(Ue) === n(X) ? "Back to the whole stack" : `Enlarge photo ${n(Ue) + 1} of ${a().length}${n(Ue) === n(W) ? ", the cover" : ""}`)), Z("click", $t, (yr) => n(Ue) === n(X) ? nt() : qe(n(Ue), yr.detail === 0)), k(dn, $t);
      }, kn = (dn) => {
        var $t = Cp(), ir = h($t);
        r(ir, () => n(Ce), () => n(Re)[n(Ue)]), k(dn, $t);
      };
      Q(Ut, (dn) => {
        n(O) ? dn(Xt) : dn(kn, -1);
      });
    }
    var In = m(Ut, 2);
    {
      var Br = (dn) => {
        var $t = Np();
        let ir;
        var yr = h($t);
        {
          var Zr = (cr) => {
            var Qn = Op(), Jr = h(Qn);
            To(Jr), k(cr, Qn);
          }, xr = (cr) => {
            var Qn = Lp(), Jr = h(Qn);
            To(Jr), Z("click", Qn, () => d()("cover", n(Ce))), k(cr, Qn);
          };
          Q(yr, (cr) => {
            n(Ue) === n(W) ? cr(Zr) : cr(xr, -1);
          });
        }
        var pa = m(yr, 2);
        H(() => ir = Fe($t, 1, "tools svelte-5g1i2z", null, ir, {
          small: n(Re)[n(Ue)].w < 264,
          tiny: n(Re)[n(Ue)].w < 130
        })), Z("click", pa, () => d()("remove", n(Ce))), k(dn, $t);
      };
      Q(In, (dn) => {
        n(O) && u() && dn(Br);
      });
    }
    H(
      (dn, $t) => {
        _e = Fe(pt, 1, "frame svelte-5g1i2z", null, _e, dn), Yt = Dt(pt, "", Yt, $t);
      },
      [
        () => ({
          cover: n(Ue) === n(W),
          large: n(Ue) === n(X),
          top: n(Ce).id === n(se),
          flies: n(Ue) === n(W) || l().has(n(Ce).id) || n(Je) && n(Ue) === n(X)
        }),
        () => ({
          left: `${n(Re)[n(Ue)].x ?? ""}px`,
          top: `${n(Re)[n(Ue)].y ?? ""}px`,
          width: `${n(Re)[n(Ue)].w ?? ""}px`,
          height: `${n(Re)[n(Ue)].h ?? ""}px`,
          "--flight": ke(n(Ce), n(Re)[n(Ue)], n(Ue))
        })
      ]
    ), Kd(pt, () => _p, () => ({ duration: n(X) >= 0 || $e() ? 0 : 220 })), k(oe, pt);
  });
  var ot = m(Ee, 2);
  let Be;
  var L = h(ot);
  {
    var j = (oe) => {
      var Ce = Dp(), Ue = h(Ce);
      H(() => B(Ue, n(fe))), k(oe, Ce);
    };
    Q(L, (oe) => {
      n(O) && oe(j);
    });
  }
  var te = m(L, 2), ye = h(te), ve = m(te, 2);
  {
    var pe = (oe) => {
      var Ce = Fp(), Ue = Ze(Ce);
      let pt;
      var _e = h(Ue);
      To(_e);
      var Yt = m(_e, 1, !0), Ut = m(Ue, 2), Xt = h(Ut);
      H(() => {
        pt = Fe(Ue, 1, "crown svelte-5g1i2z", null, pt, { on: n(X) === n(W) }), ce(Ue, "aria-disabled", n(X) === n(W)), B(Yt, n(X) === n(W) ? "Cover" : "Make cover"), B(Xt, n(C) ? "Take out" : "Take out of stack");
      }), Z("click", Ue, () => n(X) !== n(W) && d()("cover", n(me))), Z("click", Ut, () => d()("remove", n(me))), k(oe, Ce);
    }, G = (oe) => {
      var Ce = jp(), Ue = m(h(Ce)), pt = h(Ue);
      H(
        (_e) => {
          Ce.disabled = !n(Te)?.day, B(pt, _e);
        },
        [() => n(Te)?.day ? yt(n(Te).count) : ""]
      ), Z("click", Ce, () => c()(s())), k(oe, Ce);
    };
    Q(ve, (oe) => {
      n(X) >= 0 && u() ? oe(pe) : c() && oe(G, 1);
    });
  }
  var he = m(ve, 2);
  {
    var je = (oe) => {
      var Ce = Bp();
      H(() => ce(Ce, "title", n(O) && n(X) < 0 ? "Show the cover in its folder" : null)), Z("click", Ce, () => p()(n(me))), k(oe, Ce);
    };
    Q(he, (oe) => {
      p() && !(n(C) && n(X) >= 0) && oe(je);
    });
  }
  var et = m(he, 2);
  {
    var De = (oe) => {
      var Ce = qp(), Ue = h(Ce);
      H(() => B(Ue, n(O) ? "Reset stack" : "Put back in stack")), Z("click", Ce, () => d()("reset")), k(oe, Ce);
    }, Me = /* @__PURE__ */ I(() => n(X) < 0 && u() && (n(O) || Sp(u())));
    Q(et, (oe) => {
      n(Me) && oe(De);
    });
  }
  nn(ot, (oe) => rn?.(oe));
  var ze = m(ot, 2);
  let Ke, rt;
  var ht = h(ze);
  nn(ht, (oe) => rn?.(oe));
  var ct = m(ze, 2);
  let gt, Mt;
  var qt = h(ct);
  nn(qt, (oe) => rn?.(oe));
  var Qt = m(ct, 2);
  let Lt;
  var Ht = h(Qt);
  nn(Ht, (oe) => rn?.(oe)), xn(U, (oe) => x(F, oe), () => n(F)), H(
    (oe) => {
      V = Fe(U, 1, "glass pane svelte-5g1i2z", null, V, {
        resting: n(dt),
        leaving: n(Je),
        still: f(),
        fixing: v()
      }), ce(U, "aria-label", n(z)), Ie = Fe(Ee, 1, "frames svelte-5g1i2z", null, Ie, { one: n(X) >= 0, moving: n(se) !== null }), Ve = Dt(Ee, "", Ve, { inset: `${n(Y) ?? ""}px ${n(q) ?? ""}px 84px` }), Be = Fe(ot, 1, "glass actions svelte-5g1i2z", null, Be, { narrow: n(C) }), B(ye, oe), Ke = Fe(ze, 1, "lane svelte-5g1i2z", null, Ke, { narrow: n(C) }), rt = Dt(ze, "", rt, {
        width: "44px",
        left: `${(n(C) ? n(q) : (n(q) - D) / 2) ?? ""}px`
      }), ce(ht, "title", `${n(X) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ce(ht, "aria-label", n(X) >= 0 ? "Previous in this stack" : "Previous"), ht.disabled = n(X) >= 0 ? n(X) === 0 : !g(), gt = Fe(ct, 1, "lane svelte-5g1i2z", null, gt, { narrow: n(C) }), Mt = Dt(ct, "", Mt, {
        width: "44px",
        right: `${(n(C) ? n(q) : (n(q) - D) / 2) ?? ""}px`
      }), ce(qt, "title", `${n(X) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ce(qt, "aria-label", n(X) >= 0 ? "Next in this stack" : "Next"), qt.disabled = n(X) >= 0 ? n(X) === a().length - 1 : !w(), Lt = Dt(Qt, "", Lt, {
        width: "44px",
        right: `${(n(C) ? n(q) : (n(q) - D) / 2) ?? ""}px`
      }), ce(Ht, "title", n(X) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Te)?.day ? Lr(n(Te).day, n(C) ? "short" : "long") : ""
    ]
  ), Z("click", ht, () => We(-1)), Z("click", qt, () => We(1)), Z("click", Ht, Qe), Vr(U, "clientWidth", (oe) => x(S, oe)), Vr(U, "clientHeight", (oe) => x(R, oe)), k(e, U), Pt();
}
Nt(["click"]);
var Up = /* @__PURE__ */ A('<span class="err svelte-uzy12d"> </span>'), Kp = /* @__PURE__ */ A('<span class="muted svelte-uzy12d"> </span>'), Wp = /* @__PURE__ */ A(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Gp = /* @__PURE__ */ A('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Xp(e, t) {
  Rt(t, !0);
  let r = /* @__PURE__ */ ne(null), a = /* @__PURE__ */ ne(!1), s = /* @__PURE__ */ ne(null);
  async function o() {
    x(a, !0), x(s, null);
    try {
      x(r, await Gt.probe(), !0);
    } catch (f) {
      x(s, String(f), !0);
    } finally {
      x(a, !1);
    }
  }
  var l = Gp(), i = h(l), c = h(i), u = m(i, 2);
  {
    var d = (f) => {
      var g = Up(), w = h(g);
      H(() => B(w, n(s))), k(f, g);
    }, v = (f) => {
      var g = Xn(), w = Ze(g);
      {
        var _ = (y) => {
          var S = Kp(), R = h(S);
          H(
            (T) => B(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${T ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), k(y, S);
        }, p = (y) => {
          var S = Wp(), R = h(S), T = h(R), D = m(R, 2), C = h(D);
          H(
            (Y) => {
              B(T, Y), B(C, n(r).command);
            },
            [() => yt(n(r).worklist)]
          ), k(y, S);
        };
        Q(w, (y) => {
          n(r).worklist === 0 ? y(_) : y(p, -1);
        });
      }
      k(f, g);
    };
    Q(u, (f) => {
      n(s) ? f(d) : n(r) && f(v, 1);
    });
  }
  H(() => {
    i.disabled = n(a), B(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), Z("click", i, o), k(e, l), Pt();
}
Nt(["click"]);
var Vp = /* @__PURE__ */ A("<button> </button>"), Zp = /* @__PURE__ */ A('<p class="bad svelte-1xjbga"> </p>'), Jp = /* @__PURE__ */ A('<p class="muted svelte-1xjbga"> </p>'), Qp = /* @__PURE__ */ Nn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), $p = /* @__PURE__ */ Nn('<path d="m4 4 8 8M12 4l-8 8"></path>'), e1 = /* @__PURE__ */ Nn('<circle cx="8" cy="8"></circle>'), t1 = /* @__PURE__ */ A('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), n1 = /* @__PURE__ */ A('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), r1 = /* @__PURE__ */ A(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), a1 = /* @__PURE__ */ A('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function s1(e, t) {
  Rt(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ ne(null), s = /* @__PURE__ */ ne(!1), o = /* @__PURE__ */ ne(null), l = /* @__PURE__ */ ne(null), i = /* @__PURE__ */ ne(null);
  const c = /* @__PURE__ */ I(() => n(a)?.state === "running"), u = /* @__PURE__ */ I(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ I(() => n(a)?.steps.find((ae) => ae.state === "failed"));
  It(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function v() {
    try {
      const ae = await Gt.rebuildStatus();
      x(a, ae, !0), x(o, null), ae.state === "done" && ae.started_at !== n(i) && (x(i, ae.started_at, !0), t.oncomplete?.());
    } catch (ae) {
      x(o, String(ae), !0);
    }
  }
  bn(() => {
    v();
  }), It(() => {
    if (!n(c)) return;
    const ae = setInterval(v, 700);
    return () => clearInterval(ae);
  });
  async function f() {
    x(s, !0), x(o, null);
    try {
      x(a, await Gt.rebuild(), !0);
    } catch (ae) {
      x(o, String(ae), !0);
    }
  }
  var g = a1(), w = Ze(g), _ = h(w), p = h(_), y = m(_, 2);
  {
    var S = (ae) => {
      var we = Vp();
      let Te;
      var be = h(we);
      H(() => {
        Te = Fe(we, 1, "link svelte-1xjbga", null, Te, { bad: n(a).state === "failed" }), B(be, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), Z("click", we, () => x(s, !0)), k(ae, we);
    };
    Q(y, (ae) => {
      n(a) && n(a).state !== "idle" && ae(S);
    });
  }
  var R = m(w, 2), T = h(R), D = h(T), C = h(D), Y = m(D, 2);
  {
    var q = (ae) => {
      var we = Zp(), Te = h(we);
      H(() => B(Te, n(o))), k(ae, we);
    };
    Q(Y, (ae) => {
      n(o) && ae(q);
    });
  }
  var O = m(Y, 2), z = h(O);
  {
    var W = (ae) => {
      var we = un();
      H(() => B(we, `${n(d) ? `Stopped at “${r[n(d).name] ?? n(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), k(ae, we);
    }, F = (ae) => {
      var we = un("The grid now matches your rules.");
      k(ae, we);
    }, $ = (ae) => {
      var we = un("This can take a few minutes. You can close this and it carries on.");
      k(ae, we);
    };
    Q(z, (ae) => {
      n(a)?.state === "failed" ? ae(W) : n(a)?.state === "done" ? ae(F, 1) : n(c) && ae($, 2);
    });
  }
  var ee = m(O, 2);
  {
    var Se = (ae) => {
      var we = Jp(), Te = h(we);
      H(() => B(Te, n(a).error)), k(ae, we);
    };
    Q(ee, (ae) => {
      n(a)?.state === "failed" && ae(Se);
    });
  }
  var le = m(ee, 2);
  _t(le, 21, () => n(a)?.steps ?? [], nr, (ae, we) => {
    var Te = n1(), be = h(Te), ge = h(be), Ne = h(ge);
    {
      var $e = (st) => {
        var dt = Qp();
        k(st, dt);
      }, se = (st) => {
        var dt = $p();
        k(st, dt);
      }, Le = (st) => {
        var dt = e1();
        H(() => ce(dt, "r", n(we).state === "running" ? 4 : 2)), k(st, dt);
      };
      Q(Ne, (st) => {
        n(we).state === "done" ? st($e) : n(we).state === "failed" ? st(se, 1) : st(Le, -1);
      });
    }
    var re = m(be, 2), Pe = h(re), Ge = m(Pe), it = h(Ge), Ye = m(re, 2), qe = h(Ye), nt = m(Ye, 2);
    {
      var at = (st) => {
        var dt = t1(), mt = m(h(dt), 2), Ae = h(mt);
        H(
          (He) => {
            dt.open = n(we).state === "failed", B(Ae, He);
          },
          [() => n(we).log.join(`
`)]
        ), k(st, dt);
      };
      Q(nt, (st) => {
        n(we).log.length && st(at);
      });
    }
    H(() => {
      Fe(Te, 1, lo(n(we).state), "svelte-1xjbga"), B(Pe, r[n(we).name] ?? n(we).name), B(it, `, ${n(we).state ?? ""}`), B(qe, n(we).seconds === null ? "" : n(we).seconds + " s");
    }), k(ae, Te);
  });
  var de = m(le, 2);
  {
    var X = (ae) => {
      var we = r1(), Te = m(h(we), 6), be = h(Te);
      H(() => B(be, `python -m photolib.restore_state ${n(u) ?? ""}`)), k(ae, we);
    };
    Q(de, (ae) => {
      n(u) && ae(X);
    });
  }
  var Re = m(de, 2), fe = h(Re), me = h(fe), ke = m(fe, 2);
  Qi(ke), xn(R, (ae) => x(l, ae), () => n(l)), H(() => {
    _.disabled = n(c), B(p, n(c) ? "Applying…" : "Apply to grid"), B(C, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), B(me, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), Z("click", _, f), jt("close", R, () => x(s, !1)), Z("click", R, (ae) => ae.target === n(l) && x(s, !1)), Z("click", ke, () => x(s, !1)), k(e, g), Pt();
}
Nt(["click"]);
var o1 = /* @__PURE__ */ A('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), di = /* @__PURE__ */ A("<option> </option>"), l1 = /* @__PURE__ */ A('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), i1 = /* @__PURE__ */ A('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function c1(e, t) {
  Rt(t, !0);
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
    const T = s().candidate_excluded_paths - s().excluded_paths, D = qn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!T) return "Changes nothing with your current rules.";
    const C = `${yt(Math.abs(T))} ${Math.abs(T) === 1 ? "file" : "files"} (${D})`;
    return T > 0 ? `Excludes ${C} more.` : `Brings back ${C}.`;
  });
  function _(T, D) {
    const C = { ...r(), [T]: D };
    if (T === "column") {
      const Y = i[D] ?? ["="];
      Y.includes(C.op) || (C.op = Y[0]), C.value = d.has(D) ? 0 : "";
    }
    T === "op" && D === "is null" && (C.value = null), T === "value" && d.has(C.column) && (C.value = Number(D) || 0), t.onedit(C);
  }
  var p = Xn(), y = Ze(p);
  {
    var S = (T) => {
      var D = o1(), C = h(D), Y = h(C), q = m(C, 2);
      H((O) => B(Y, `Showing ${O ?? ""}.`), [() => Vs(r()).toLowerCase()]), Z("click", q, function(...O) {
        t.onclear?.apply(this, O);
      }), k(T, D);
    }, R = (T) => {
      var D = i1(), C = h(D), Y = h(C), q = h(Y);
      q.value = q.__value = "exclude";
      var O = m(q);
      O.value = O.__value = "include";
      var z;
      Rs(Y);
      var W = m(Y, 2);
      _t(W, 21, () => l, nr, (se, Le) => {
        var re = di(), Pe = h(re), Ge = {};
        H(() => {
          B(Pe, c[n(Le)]), Ge !== (Ge = n(Le)) && (re.value = (re.__value = n(Le)) ?? "");
        }), k(se, re);
      });
      var F;
      Rs(W);
      var $ = m(W, 2);
      _t($, 21, () => n(v), nr, (se, Le) => {
        var re = di(), Pe = h(re), Ge = {};
        H(() => {
          B(Pe, u[n(Le)]), Ge !== (Ge = n(Le)) && (re.value = (re.__value = n(Le)) ?? "");
        }), k(se, re);
      });
      var ee;
      Rs($);
      var Se = m($, 2);
      {
        var le = (se) => {
          var Le = l1();
          H(() => Pr(Le, r().value ?? "")), Z("input", Le, (re) => _("value", re.currentTarget.value)), k(se, Le);
        };
        Q(Se, (se) => {
          n(f) && se(le);
        });
      }
      var de = m(Se, 2), X = h(de);
      X.value = X.__value = "end";
      var Re = m(X);
      Re.value = Re.__value = "0";
      var fe;
      Rs(de);
      var me = m(C, 2), ke = h(me), ae = h(ke), we = h(ae), Te = m(ae, 2), be = h(Te), ge = m(ke, 2), Ne = h(ge), $e = m(ge, 2);
      H(
        (se, Le, re) => {
          z !== (z = r().decision ?? "exclude") && (Y.value = (Y.__value = r().decision ?? "exclude") ?? "", os(Y, r().decision ?? "exclude")), F !== (F = r().column) && (W.value = (W.__value = r().column) ?? "", os(W, r().column)), ee !== (ee = r().op) && ($.value = ($.__value = r().op) ?? "", os($, r().op)), fe !== (fe = se) && (de.value = (de.__value = se) ?? "", os(de, se)), B(we, n(w)), ce(Te, "title", Le), B(be, re), ge.disabled = a(), B(Ne, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => dv(r()),
          () => Vs(r())
        ]
      ), Z("change", Y, (se) => _("decision", se.currentTarget.value)), Z("change", W, (se) => _("column", se.currentTarget.value)), Z("change", $, (se) => _("op", se.currentTarget.value)), Z("change", de, (se) => _("at", se.currentTarget.value)), Z("click", ge, function(...se) {
        t.onconfirm?.apply(this, se);
      }), Z("click", $e, function(...se) {
        t.onclear?.apply(this, se);
      }), k(T, D);
    };
    Q(y, (T) => {
      r() && t.screen.rule === !1 ? T(S) : r() && T(R, 1);
    });
  }
  k(e, p), Pt();
}
Nt(["click", "change", "input"]);
var u1 = /* @__PURE__ */ A('<span class="svelte-aof9c2"> </span>'), d1 = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), f1 = /* @__PURE__ */ A('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), h1 = /* @__PURE__ */ A('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function v1(e, t) {
  Rt(t, !0);
  let r = J(t, "rules", 19, () => []), a = J(t, "unmatched", 3, null), s = J(t, "busy", 3, !1);
  var o = h1(), l = h(o), i = m(h(l));
  {
    var c = (_) => {
      var p = u1(), y = h(p);
      H(() => B(y, r().length)), k(_, p);
    };
    Q(i, (_) => {
      r().length && _(c);
    });
  }
  var u = m(l, 2), d = h(u), v = m(u, 2), f = h(v);
  _t(f, 19, r, (_) => _.id, (_, p, y) => {
    var S = d1(), R = h(S), T = h(R), D = m(R, 2), C = h(D), Y = m(D, 2);
    let q;
    var O = h(Y), z = m(Y, 2), W = h(z), F = m(z, 2), $ = h(F), ee = m($, 2), Se = m(ee, 2);
    H(
      (le, de, X) => {
        B(T, n(y) + 1), ce(D, "title", n(p).predicate), B(C, le), q = Fe(Y, 1, "dec svelte-aof9c2", null, q, { exclude: n(p).decision === "exclude" }), B(O, n(p).decision === "exclude" ? "Exclude" : "Keep"), B(W, `${de ?? ""} files · ${X ?? ""}`), $.disabled = s() || n(y) === 0, ce($, "aria-label", `Move rule ${n(y) + 1} up`), ee.disabled = s() || n(y) === r().length - 1, ce(ee, "aria-label", `Move rule ${n(y) + 1} down`), Se.disabled = s(), ce(Se, "aria-label", `Delete rule ${n(y) + 1}`);
      },
      [
        () => Vs(n(p).term),
        () => yt(n(p).paths),
        () => qn(n(p).bytes)
      ]
    ), Z("click", $, () => t.onmove(n(p), n(y) - 1)), Z("click", ee, () => t.onmove(n(p), n(y) + 1)), Z("click", Se, () => t.ondelete(n(p))), k(_, S);
  });
  var g = m(f, 2);
  {
    var w = (_) => {
      var p = f1(), y = m(h(p), 6), S = h(y);
      H((R, T) => B(S, `${R ?? ""} files · ${T ?? ""}`), [
        () => yt(a().paths),
        () => qn(a().bytes)
      ]), k(_, p);
    };
    Q(g, (_) => {
      a() && _(w);
    });
  }
  H(() => B(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), k(e, o), Pt();
}
Nt(["click"]);
function eo(e) {
  return e.k ?? e.s;
}
function ka(e) {
  const t = e.m ?? [e];
  return {
    key: eo(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function g1(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || p1(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function p1(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function fi(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function Ao(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function m1(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function _1(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${su(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function su(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function b1(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return _1(e) + `
` + r;
}
function w1() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, v, f = null, g = !1, w = qa) {
      (!(u === a && d === s && f === o && g === l && w === i) || c[0] !== e[0] || c.length < r) && (t = [], r = 0, a = u, s = d, o = f, l = g, i = w), e = c, !(a <= 0) && (r = tl(t, e, r, a, v, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const u = yn(t, c, c);
      return u ? Cr(e, t[u[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (c) => (c.days ?? []).filter((u) => u.month).map((u) => ({ day: u.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[ou(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const u = yn(t, c, c);
      if (!u) return -1;
      const d = t[u[0]];
      return (d.top < c ? t[u[0] + 1] ?? d : d).from;
    },
    step: (c, u, d, v) => y1({ rows: t, items: e, width: a, look: s }, c, u, d, v)
  };
}
function ou(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function y1({ rows: e, items: t, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = ou(e, s);
  let v;
  if (o === "ArrowUp") v = d - 1;
  else if (o === "ArrowDown") v = d + 1;
  else if (o === "PageUp") v = Math.min(d - 1, p(e[d].top - l));
  else if (o === "PageDown") v = Math.max(d + 1, p(e[d].top + l));
  else return null;
  const f = Nr(e[d], t, r, a)[s - e[d].from], g = i ?? f.x + f.w / 2;
  if (v < 0 || v >= e.length) return { at: s, goal: g };
  const w = (y) => Math.max(y.x - g, g - y.x - y.w, 0);
  return { at: Nr(e[v], t, r, a).reduce(
    (y, S) => w(S) < w(y) ? S : y
  ).index, goal: g };
  function p(y) {
    return yn(e, y, y)[0];
  }
}
function x1(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: _, top: p }, y) => {
    if (!_) return;
    const S = _.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: _, top: p, end: Math.max(p, Math.min(t, e[y + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((_) => _.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((r - i * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, r / i));
  const v = d ? s.find((_) => _.year === a) ?? s[0] : null, f = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((r - f) / 2));
  return { rungs: s.map((_) => {
    const p = { year: _.year, y: g, tall: u + (_ === v ? 12 * c : 0), slots: Array(12).fill(null) }, y = _ === v ? c : Math.max(0, u - c) / 12;
    for (const S of _.held) {
      const R = Number(S.day.slice(5, 7)) - 1, T = l ? 11 - R : R;
      p.slots[T] = { ...S, y: g + c + T * y, tall: y };
    }
    return g += p.tall, p;
  }), pitch: c, named: d, newest: l };
}
function Ro({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var k1 = /* @__PURE__ */ A("<b> </b>"), S1 = /* @__PURE__ */ A("<div><span> </span> <!></div>"), M1 = /* @__PURE__ */ A('<div role="presentation" aria-hidden="true"></div>');
function E1(e, t) {
  Rt(t, !0);
  let r = J(t, "months", 19, () => []), a = J(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ ne(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ ne(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ ne(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ ne(!1), u = /* @__PURE__ */ ne(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ ne(
    null
    // the year that is open
  );
  const v = /* @__PURE__ */ I(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), f = /* @__PURE__ */ I(() => x1(r(), n(v), n(l), n(d))), g = /* @__PURE__ */ I(() => n(f).rungs), w = /* @__PURE__ */ I(() => n(i) === null || !n(g).length ? null : Ro(n(f), n(i))), _ = /* @__PURE__ */ I(() => {
    const W = Array.from({ length: 12 }, (F, $) => df(`2001-${String($ + 1).padStart(2, "0")}-01`).name[0]);
    return n(f).newest ? W.reverse() : W;
  });
  It(() => {
    const W = n(o)?.slice(0, 4);
    if (n(c) || !W) return;
    const F = setTimeout(() => x(d, W, !0), s);
    return () => clearTimeout(F);
  });
  let p = null;
  It(() => {
    a() || !r().length || (p = null, en(S));
  });
  function y({ day: W, top: F }) {
    window.scrollTo(0, F), p = { day: W, y: window.scrollY }, S();
  }
  function S() {
    p?.y !== window.scrollY && (p = null);
    const W = p ? p.day : t.dayAt(window.scrollY);
    W !== void 0 && W?.slice(0, 7) !== n(o)?.slice(0, 7) && x(o, W, !0), n(o) && x(d, n(d) ?? n(o).slice(0, 4), !0);
  }
  It(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), bn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const R = (W) => Math.max(0, Math.min(n(l), W.clientY - W.currentTarget.getBoundingClientRect().top));
  function T(W) {
    W.button !== 0 || !n(g).length || (W.preventDefault(), W.currentTarget.setPointerCapture(W.pointerId), x(c, !0), x(i, R(W), !0), y(Ro(n(f), n(i))));
  }
  function D(W) {
    const F = n(i);
    x(i, R(W), !0), n(c) && n(i) !== F && y(Ro(n(f), n(i)));
  }
  function C(W) {
    x(c, !1), x(i, null), W.pointerType !== "mouse" && x(u, !1);
  }
  function Y() {
    n(c) || (x(u, !1), x(i, null));
  }
  var q = M1();
  let O, z;
  _t(q, 21, () => r().length > 1 ? n(g) : [], (W) => W.year, (W, F) => {
    const $ = /* @__PURE__ */ I(() => n(o)?.startsWith(n(F).year));
    var ee = S1();
    let Se, le;
    var de = h(ee);
    let X;
    var Re = h(de), fe = m(de, 2);
    _t(fe, 17, () => n(F).slots, nr, (me, ke, ae) => {
      var we = k1();
      let Te;
      Dt(we, "", {}, { "--slot": ae + 1 });
      var be = h(we);
      H(
        (ge) => {
          Te = Fe(we, 1, "svelte-13u5rpl", null, Te, ge), B(be, n(ke) ? n(_)[ae] : "");
        },
        [
          () => ({
            none: !n(ke),
            here: n($) && n(ke)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(ke) && n(ke).day === n(w)?.day
          })
        ]
      ), k(me, we);
    }), H(
      (me, ke) => {
        Se = Fe(ee, 1, "rung svelte-13u5rpl", null, Se, { open: n(f).named && n(F).year === n(d) }), le = Dt(ee, "", le, { "--y": `${n(F).y ?? ""}px` }), X = Fe(de, 1, "svelte-13u5rpl", null, X, me), B(Re, ke);
      },
      [
        () => ({
          here: n($),
          aim: n(w)?.day.startsWith(n(F).year)
        }),
        () => n(F).year.slice(2)
      ]
    ), k(W, ee);
  }), H(() => {
    O = Fe(q, 1, "edge svelte-13u5rpl", null, O, { using: n(u) }), ce(q, "hidden", a()), z = Dt(q, "", z, { "--pitch": `${n(f).pitch ?? ""}px` });
  }), jt("pointerenter", q, () => x(u, !0)), Z("pointerdown", q, T), Z("pointermove", q, D), Z("pointerup", q, C), jt("pointercancel", q, C), jt("pointerleave", q, Y), Vr(q, "clientHeight", (W) => x(l, W)), k(e, q), Pt();
}
Nt(["pointerdown", "pointermove", "pointerup"]);
const T1 = 1.35, A1 = 1.55, R1 = 1.1, P1 = 25, z1 = 15;
function C1({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? P1 : z1, l = a / 1e3, i = Math.log(e / r), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, v = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(v) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: v };
}
function hi(e, t, r = null) {
  const a = t > e, s = (i, c) => a ? i / c : c / i, o = El.filter((i) => s(i, e) > 1);
  a || o.reverse();
  const l = o.filter((i) => s(i, e) <= (r ? A1 : T1));
  return r ? l.find((i) => s(r(i), r(e)) >= R1) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const vi = (e, t, r) => Math.log(e / t) / Math.log(r / t);
function O1(e, t) {
  if (!e) return 1;
  const r = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function L1({ middle: e, y: t, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, t - e));
}
function N1(e, t, r, a) {
  const s = (_, p) => {
    const y = _.rows[p];
    return Nr(y, _.items, _.width, _.look).map(({ index: S, x: R, w: T, dy: D }) => ({
      index: S,
      x: R,
      y: y.top + D,
      w: T,
      h: y.height - D,
      top: y.top
    }));
  }, o = yn(e.rows, ...r), l = yn(t.rows, ...a);
  if (!o || !l) return [];
  const i = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = D1(e.rows, t.rows, i, c, e.middle, r[1] - r[0]), v = [], f = ({ x: _, w: p }) => _ + p <= 0 || _ >= e.width, g = (_, [p, y]) => _.top + _.height >= p && _.top <= y;
  for (const [_, p] of u) {
    if (!g(e.rows[_], r) && !g(t.rows[p], a)) continue;
    const y = s(e, _), S = s(t, p), R = Math.max(y[0].index, S[0].index), T = Math.min(y[y.length - 1].index, S[S.length - 1].index), D = (C, Y) => C[Y - C[0].index];
    for (const C of y) {
      const { index: Y } = C, q = Y >= R && Y <= T, O = Y < R ? R : T, z = q ? D(S, Y) : gi(C, D(y, O), D(S, O));
      v.push({ index: Y, a: C, b: z, only: q ? 0 : -1, fade: q || f(z) ? 0 : -1 });
    }
    for (const C of S) {
      const { index: Y } = C;
      if (Y >= R && Y <= T) continue;
      const q = Y < R ? R : T, O = gi(C, D(S, q), D(y, q));
      v.push({ index: Y, a: O, b: C, only: 1, fade: f(O) ? 0 : 1 });
    }
  }
  const w = (_, p, y, S, R) => {
    const [T, D] = to(_.rows, i, c);
    for (let C = T; C <= D; C++) {
      if (S.has(C) || !g(_.rows[C], y)) continue;
      const Y = F1(_, p, S, C);
      for (const q of s(_, C)) {
        const O = Y(q);
        v.push({ index: q.index, a: R < 0 ? q : O, b: R < 0 ? O : q, only: R, fade: R });
      }
    }
  };
  return w(e, t, r, u, -1), w(t, e, a, d, 1), v;
}
function to(e, t, r) {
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
function I1(e, t, r) {
  let [a] = to(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function D1(e, t, r, a, s = 0, o = 1 / 0) {
  const [l, i] = to(e, r, a), [c, u] = to(t, r, a), d = [];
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
function gi(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function F1(e, t, r, a) {
  const s = t.size / e.size, o = (f) => f.top + f.height / 2, l = (f) => {
    for (let g = a + f; e.rows[g] && Math.abs(g - a) < 12; g += f)
      if (r.has(g)) return { here: o(e.rows[g]), there: o(t.rows[r.get(g)]) };
    return null;
  }, i = o(e.rows[a]), c = l(-1), u = l(1), d = c ?? u ?? { here: e.middle, there: t.middle }, v = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (f) => ({ ...f, y: f.y + v - i, top: f.top + v - i });
}
const sa = 640, j1 = sa * sa / 2, Er = 32, pi = 24, mi = 8, B1 = 3, q1 = 15e3, H1 = 2, Y1 = 4, U1 = 80;
function K1(e, t, r) {
  const a = e.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let v = [], f = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), _ = 0, p = 0, y = 0, S = 0, R = !1, T = !1;
  function D(F) {
    if (!T) {
      v = F.slice(0, Er * (R ? s.length : pi)), f = new Set(v);
      for (let $ = v.length - 1; $ >= 0; $--) {
        const ee = o.get(v[$]);
        ee !== void 0 && (o.delete(v[$]), o.set(v[$], ee));
      }
      C();
    }
  }
  function C() {
    const F = performance.now();
    for (; !T && y < B1 && u.length < mi * 2; ) {
      const $ = [];
      for (const ee of v)
        if (!(o.has(ee) || i.has(ee) || F - (c.get(ee) ?? -1 / 0) < q1) && $.push(ee) === mi)
          break;
      if (!$.length) return;
      for (const ee of $) i.add(ee);
      Y($);
    }
  }
  async function Y(F) {
    y++;
    try {
      const $ = await fetch("/g?l=" + F.join("."));
      if (!$.ok) throw new Error(String($.status));
      const ee = new Uint8Array(await $.arrayBuffer());
      let Se = F.length;
      F.forEach((le, de) => {
        if (ee[de] !== 1) {
          c.set(le, performance.now()), i.delete(le);
          return;
        }
        u.push({ hash: le, data: ee.subarray(Se, Se += j1) });
      });
    } catch {
      for (const $ of F)
        c.set($, performance.now()), i.delete($);
    }
    y--, !T && (u.length && !S && (S = requestAnimationFrame(z)), C());
  }
  function q() {
    for (; !R; ) O();
    if (l.length) return l.pop();
    for (const [F, $] of o)
      if (!(f.has(F) || g.has(F)))
        return o.delete(F), $;
    return null;
  }
  function O() {
    const F = e.createTexture();
    if (e.bindTexture(a, F), e.texStorage3D(a, 1, t, sa, sa, Er), e.getError() !== e.NO_ERROR) {
      e.deleteTexture(F), R = !0;
      return;
    }
    e.texParameteri(a, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(a, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(a, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
    const $ = s.push(F) * Er - Er;
    for (let ee = Er - 1; ee >= 0; ee--) l.push($ + ee);
    R = s.length === pi;
  }
  function z() {
    if (S = 0, T) return;
    for (; d.length && e.getSyncParameter(d[0], e.SYNC_STATUS) === e.SIGNALED; )
      e.deleteSync(d.shift());
    const F = performance.now() + 2;
    for (; u.length && d.length < Y1 && performance.now() < F; ) {
      for (let $ = 0; $ < H1 && u.length; ) {
        const { hash: ee, data: Se } = u.shift();
        if (i.delete(ee), !f.has(ee)) continue;
        const le = q();
        if (le === null) {
          c.set(ee, performance.now());
          continue;
        }
        e.bindTexture(a, s[Math.floor(le / Er)]), e.compressedTexSubImage3D(a, 0, 0, 0, le % Er, sa, sa, 1, t, Se), o.set(ee, le), w.add(ee), $++;
      }
      d.push(e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE, 0)), e.flush();
    }
    u.length && (S = requestAnimationFrame(z)), w.size && !p && (p = setTimeout(W, Math.max(0, _ + U1 - performance.now()))), C();
  }
  function W() {
    p = 0, _ = performance.now();
    const F = w;
    w = /* @__PURE__ */ new Set(), r(F);
  }
  return {
    SIDE: sa,
    want: D,
    /** Where a photograph's is, or null. */
    find(F) {
      const $ = o.get(F);
      return $ === void 0 ? null : { texture: s[Math.floor($ / Er)], layer: $ % Er };
    },
    /** These stay where they are until something else is pinned. */
    pin(F) {
      g = F;
    },
    stop() {
      T = !0, cancelAnimationFrame(S), clearTimeout(p), u.length = 0, o.clear();
    }
  };
}
const Ur = 256, _i = Ur * Ur / 2, W1 = 0.9, Sa = 256, G1 = 128, X1 = 64, bi = 2, V1 = 2, Z1 = 5e3, J1 = 8, Q1 = 16, $1 = 4, em = 5, wi = 1, yi = [4, 4, 4, 4, 3, 2], Po = 21, tm = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, nm = 12, rm = `#version 300 es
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
}`, am = `#version 300 es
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
function xi(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function ki(e, t, { x: r, y: a, w: s, h: o }) {
  return tu(e, t, s, o).map(({ rest: l }) => {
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
const al = (e) => e > Ur * W1;
function sm(e, t, r, a, s) {
  const o = s ? r - t * (1 + wi) : t * wi;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function om(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, rm], [e.FRAGMENT_SHADER, am]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function lm(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? om(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), f = [];
  let g = 0, w = !1, _ = !1;
  a.useProgram(o);
  const p = (Ae) => a.getUniformLocation(o, Ae), y = p("size"), S = p("from"), R = p("to"), T = p("turn"), D = p("spread"), C = p("side"), Y = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, Y);
  for (const Ae of yi.keys())
    a.enableVertexAttribArray(Ae), a.vertexAttribDivisor(Ae, 1);
  a.enable(a.BLEND);
  const q = K1(a, l, (Ae) => {
    for (const He of Ae) Ne.has(He) && (se = !0);
    se && t.arrived();
  }), O = [];
  let z = 0, W = !1, F = 0, $ = 0;
  function ee() {
    for (; !_ && !w && !W && z < bi && z + O.length < bi + V1; ) {
      const Ae = t.next(X1);
      if (!Ae.length) break;
      for (const He of Ae) d.add(He);
      le(Ae);
    }
    _ || z || O.length || (v.size && !w && !$ && F < J1 && ($ = setTimeout(Se, Z1 * 2 ** Math.min(F++, 4))), t.idle());
  }
  function Se() {
    clearTimeout($), $ = 0, W = !1;
    for (const Ae of v) d.delete(Ae);
    v.clear(), ee();
  }
  async function le(Ae) {
    z++;
    try {
      const He = await fetch("/g?s=" + Ae.join("."));
      if (!He.ok) throw new Error(String(He.status));
      const Je = new Uint8Array(await He.arrayBuffer()), lt = Ae.filter((Qe, We) => Je[We] === 1);
      lt.length && (O.push({ hashes: lt, data: Je.subarray(Ae.length) }), F = 0), Ae.forEach((Qe, We) => Je[We] === 1 || v.add(Qe));
    } catch {
      for (const He of Ae) v.add(He);
      W = !0;
    }
    z--, !_ && (O.length && Re(), ee());
  }
  const de = [];
  let X = 0;
  function Re() {
    !X && !_ && (X = requestAnimationFrame(fe));
  }
  function fe() {
    if (X = 0, _) return;
    for (; de.length && a.getSyncParameter(de[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(de.shift());
    const Ae = performance.now() + 2;
    let He = !1;
    for (; O.length && !w && de.length < $1 && performance.now() < Ae; ) {
      const Je = O[0], lt = g % Sa;
      if (lt === 0 && !me()) break;
      const Qe = Math.min(Q1, Je.hashes.length, Sa - lt);
      a.bindTexture(i, f[Math.floor(g / Sa)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        lt,
        Ur,
        Ur,
        Qe,
        l,
        Je.data.subarray(0, Qe * _i)
      );
      for (const We of Je.hashes.splice(0, Qe))
        u.set(We, g++), ge.has(We) && (se = !0);
      Je.data = Je.data.subarray(Qe * _i), Je.hashes.length || O.shift(), de.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), He = !0;
    }
    w && (O.length = 0), He && t.arrived(), O.length && Re(), ee();
  }
  function me() {
    if (f.length >= G1)
      return w = !0, !1;
    const Ae = a.createTexture();
    return a.bindTexture(i, Ae), a.texStorage3D(i, 1, l, Ur, Ur, Sa), a.getError() !== a.NO_ERROR ? (a.deleteTexture(Ae), w = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), f.push(Ae), !0);
  }
  let ke = 0, ae = 0, we = 0, Te = 0, be = !0;
  const ge = /* @__PURE__ */ new Set(), Ne = /* @__PURE__ */ new Set();
  let $e = /* @__PURE__ */ new Set(), se = !1, Le = "";
  function re() {
    const Ae = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ae === Le && !be) return !1;
    Le = Ae;
    const { rim: He, ink: Je, drops: lt, shine: Qe, dim: We } = tm[Le];
    return a.uniform1f(p("px"), Te), a.uniform4fv(p("rim"), He), a.uniform3fv(p("shadow"), Je), a.uniform3fv(p("drops"), lt), a.uniform1f(p("shine"), Qe), a.uniform1f(p("dim"), We), !0;
  }
  function Pe(Ae, He, Je) {
    He === ae && Ae === we && Je === Te || (ae = He, we = Ae, Te = Je, r.width = Math.round(Ae * Je), r.height = Math.round(He * Je), r.style.width = Ae + "px", r.style.height = He + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(y, r.width, r.height), be = !0);
  }
  function Ge({ rows: Ae, items: He, width: Je, look: lt, top: Qe, upward: We, vh: bt, whole: Tt, between: vt }) {
    if (_ || Je <= 0) return;
    const U = window.devicePixelRatio || 1, V = Math.min(bt * em, Math.ceil(Tt), Math.floor(c / U));
    if (r.hidden = V <= 0, r.hidden) return;
    Pe(Je, V, U), re() && (be = !0);
    const Ee = sm(Qe, bt, ae, Tt, We), Ie = Qe - ke < bt * (We ? 2 : 0.25) && ke > 0 || ke + ae - Qe - bt < bt * (We ? 0.25 : 2) && ke + ae < Tt;
    if (!be && (!Ie || Ee === ke)) return;
    be = !1, ke = Ee, r.style.transform = "translateY(" + ke + "px)";
    const Ve = [], ot = vt(ke, ke + ae);
    for (let L = ot ? ot[0] : 0; ot && L <= ot[1]; L++) {
      const { top: j, height: te } = Ae[L];
      for (const { index: ye, x: ve, w: pe, dy: G } of Nr(Ae[L], He, Je, lt)) {
        const he = { x: ve, y: j + G, w: pe, h: te - G };
        Ve.push({ index: ye, a: he, b: he, fade: 0 });
      }
    }
    const Be = it(Ve, He, lt, ke, ke);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, Y), a.bufferData(a.ARRAY_BUFFER, Be.data, a.STREAM_DRAW), Ye(Be);
  }
  function it(Ae, He, Je, lt, Qe) {
    const We = Te;
    ge.clear(), Ne.clear(), $e = /* @__PURE__ */ new Set(), se = !1;
    const bt = [[], []];
    let Tt = 0;
    const vt = (Ie, Ve, ot, Be, L, j, te) => {
      let ye = u.get(Ie.s);
      ye === void 0 && (ge.add(Ie.s), ye = u.get(Ve.s), Ie = Ve);
      let ve = ye === void 0 ? null : f[Math.floor(ye / Sa)], pe = ye === void 0 ? -1 : ye % Sa;
      const G = al(Math.max(Be.w, Be.h, L.w, L.h) * We);
      if (j <= 0 && (G || ye === void 0)) {
        const Ke = q.find(Ie.s);
        Ke && ({ texture: ve, layer: pe } = Ke), G && (Ke ? $e : Ne).add(Ie.s);
      }
      const [he, je] = xi(Ie, Be.w, Be.h), [et, De] = Be === L ? [he, je] : xi(Ie, L.w, L.h), Me = bt[te ? 0 : 1][Math.max(0, j)] ??= /* @__PURE__ */ new Map();
      let ze = Me.get(ve);
      ze || Me.set(ve, ze = []), ze.push(
        Be.x * We,
        (Be.y - lt) * We,
        Be.w * We,
        Be.h * We,
        L.x * We,
        (L.y - Qe) * We,
        L.w * We,
        L.h * We,
        he,
        je,
        et,
        De,
        pe,
        (j < 0 ? 3 : 5) * We,
        j,
        te,
        ot[0],
        ot[1],
        ot[2],
        Math.min(Be.shown ?? Be.h, Be.h) * We,
        Math.min(L.shown ?? L.h, L.h) * We
      ), Tt++;
    };
    for (const { index: Ie, a: Ve, b: ot, fade: Be } of Ae) {
      const L = He[Ie], j = u.has(L.s) ? [0, 0, 0] : t.colour(L);
      if (!j) {
        ge.add(L.s);
        continue;
      }
      const te = nl(Je, L);
      if (vt(L, L, j, Ve, ot, te.length ? 0 : -1, Be), !te.length) continue;
      const ye = ki(Je, te.length, Ve), ve = Ve === ot ? ye : ki(Je, te.length, ot);
      te.forEach((pe, G) => vt(pe, L, j, ye[G], ve[G], G + 1, Be));
    }
    for (const Ie of bt) Ie.reverse();
    const U = new Float32Array(Tt * Po);
    let V = 0;
    for (const Ie of bt.flat())
      for (const Ve of Ie?.values() ?? [])
        U.set(Ve, V), V += Ve.length;
    const Ee = bt.map(
      (Ie) => Ie.filter(Boolean).map(
        (Ve) => [...Ve].map(([ot, Be]) => ({ texture: ot, floats: Be.length }))
      )
    );
    return { data: U, passes: Ee };
  }
  function Ye({ passes: Ae }) {
    let He = 0;
    for (const Je of Ae)
      for (const lt of Je) {
        Je.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(D, nm * Te), qe(He, lt.reduce((Qe, { floats: We }) => Qe + We, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(D, 0);
        for (const { texture: Qe, floats: We } of lt)
          a.bindTexture(i, Qe), a.uniform1f(C, f.includes(Qe) ? Ur : q.SIDE), qe(He, We), He += We;
      }
  }
  function qe(Ae, He) {
    let Je = Ae * 4;
    yi.forEach((lt, Qe) => {
      a.vertexAttribPointer(Qe, lt, a.FLOAT, !1, Po * 4, Je), Je += lt * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, He / Po);
  }
  const nt = a.createBuffer();
  let at = null;
  function st(Ae, He, Je, { width: lt, top: Qe, vh: We }) {
    if (_) return;
    const bt = window.devicePixelRatio || 1;
    r.hidden = !1, Pe(lt, Math.max(ae, We), bt), (Qe < ke || Qe + We > ke + ae) && (ke = Qe < ke ? Qe : Qe + We - ae, r.style.transform = "translateY(" + ke + "px)"), re(), be = !0, a.bindBuffer(a.ARRAY_BUFFER, nt), (at?.near !== Ae.near || se) && (at = { near: Ae.near, set: it(Ae.near, Ae.items, Ae.look, ...Ae.down) }, a.bufferData(a.ARRAY_BUFFER, at.set.data, a.STATIC_DRAW), q.pin($e)), a.uniform1f(S, (He[0] + Qe - ke) * bt), a.uniform1f(R, (He[1] + Qe - ke) * bt), a.uniform1f(T, Je), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((ke + ae - Qe - We) * bt), r.width, Math.ceil(We * bt) + 1), Ye(at.set), a.disable(a.SCISSOR_TEST);
  }
  function dt() {
    at = null, q.pin(/* @__PURE__ */ new Set()), a.uniform1f(S, 0), a.uniform1f(T, 0), be = !0;
  }
  function mt() {
    _ = !0, clearTimeout($), cancelAnimationFrame(X), O.length = 0, u.clear(), q.stop(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    _ || (mt(), t.lost());
  }), e.prepend(r), {
    paint: Ge,
    glide: st,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: dt,
    /** Whether a photograph's picture is here to draw. */
    has: (Ae) => u.has(Ae),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: q.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ae) => $e.has(Ae),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ae) => d.has(Ae),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      F = 0, W ? Se() : ee();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      be = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return se && (be = !0), se;
    },
    destroy() {
      mt(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Si = 2500, im = 6e4, Mi = 2, cm = 200, Ei = 0.5, um = 2, dm = 2, fm = 3e3, hm = 4, Ti = 1, zo = 2, Ai = 4, vm = 3e7, Co = 1.2, zs = 110, gm = 40, pm = 2200, Ri = 120, mm = 450, _m = 4, bm = 80, Pi = 150, zi = 4, Ci = 1, wm = 200, an = /* @__PURE__ */ new WeakMap();
function ym(e) {
  return an.get(e).photo.getBoundingClientRect();
}
function xm(e) {
  const { cards: t } = an.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function km(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, v = 0, f = r.look ?? "plain", g = r.order ?? null, w = r.beside ?? !1, _ = r.tall ?? qa, p = Pa(_), y = 0, S = null, R = null, T = null, D = null, C = !1, Y = !1, q = 0, O = 0, z = 0, W = r.onState || (() => {
  }), F = !0, $ = 0, ee = !1, Se = !1, le = !1;
  function de(b) {
    if (q <= 0) return;
    const M = s.length, P = _e ? _e.began : p;
    if (v = tl(s, a, v, q, b, f, g, w, P), s.length > M) {
      const N = s[s.length - 1];
      y = N.top + N.height + tn;
      for (const K of s.slice(M)) o.push(...Mo(K, a, q, f));
    }
    Re();
  }
  function X() {
    if (R === null || C || q <= 0 || v >= R) return 0;
    const b = s.length ? v / s.length : Math.max(1, q / p), M = s.length ? y / s.length : p + tn, P = Math.round((R - v) / b * M);
    return Math.max(0, Math.min(P, vm - y));
  }
  function Re() {
    e.style.height = y + X() + "px", t.style.top = Math.max(0, y - 1) + "px";
  }
  function fe() {
    return window.scrollY - e.offsetTop;
  }
  function me(b) {
    for (const K of [c, i])
      for (let ue = K.length - 1; ue >= 0; ue--)
        if (K[ue].classList.contains("stacked") === b) return K.splice(ue, 1)[0];
    const M = document.createElement("div");
    M.className = b ? "tile stacked" : "tile", M.tabIndex = -1;
    const P = document.createElement("div");
    P.className = "tile-photo";
    const N = document.createElement("img");
    return N.decoding = "async", N.draggable = !1, N.addEventListener("load", () => {
      an.get(M).thumbed = !0, it(M);
    }), N.addEventListener("error", () => M.classList.add("missing")), P.appendChild(N), M.appendChild(P), an.set(M, { img: N, photo: P, cards: [], frames: [], sharp: null, coming: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(M), M;
  }
  function ke(b, M, P = !1) {
    const N = an.get(M);
    for (const K of [N.img, ...N.cards.map((ue) => ue.firstChild)])
      K.complete || K.removeAttribute("src");
    if (Ge(N), N.asked = N.thumbed = !1, M.classList.remove("loaded", "missing", "error", "found"), N.photo.style.backgroundImage = "", l.delete(b), N.kept = P && !M.contains(document.activeElement), N.kept) {
      c.push(M);
      return;
    }
    M.remove(), i.push(M);
  }
  function ae(b) {
    const M = an.get(b);
    if (!M.asked) return;
    M.cards.slice(0, M.frames.length).every((N) => N.firstChild.complete) && b.classList.add("dealt");
  }
  function we(b, M) {
    const P = an.get(b);
    for (; P.cards.length < M; ) {
      const N = document.createElement("div");
      N.className = "print", N.hidden = !0;
      const K = document.createElement("img");
      K.decoding = "async", K.draggable = !1, K.fetchPriority = "low", K.addEventListener("load", () => {
        N.classList.add("in"), ae(b);
      }), K.addEventListener("error", () => ae(b)), N.appendChild(K), b.insertBefore(N, b.firstChild), N.style.setProperty("--deep", String(P.cards.length + 1)), P.cards.push(N);
    }
    P.tally || (P.tally = document.createElement("span"), P.tally.className = "tally-chip", P.tally.textContent = "0", P.photo.appendChild(P.tally));
  }
  function Te(b, M, P, N, K) {
    const ue = an.get(b);
    P.length && we(b, P.length), b.classList.remove("dealt"), ue.frames = P, ue.w = N, ue.h = K;
    for (const xe of ue.cards)
      xe.hidden || (xe.hidden = !0, xe.className = "print");
    ue.tally && (ue.tally.firstChild.data = String(M.n));
  }
  function be(b, M) {
    const P = tu(f, b.frames.length, b.w, b.h);
    b.frames.forEach((N, K) => {
      const ue = b.cards[K];
      ue.dataset.id = String(N.id), ue.className = M ? "print" : "print prompt", ue.style.setProperty("--rest", at(P[K].rest)), ue.style.setProperty("--open", at(P[K].open)), ue.hidden = !1, ue.firstChild.src = Ap(N.s);
    });
  }
  const ge = /* @__PURE__ */ new Set(), Ne = /* @__PURE__ */ new Map();
  let $e = 0;
  const se = (b, M) => r.sharp && !ge.has(b.s) && Wv(b, M.w, M.h, devicePixelRatio);
  function Le(b = fe()) {
    if (!r.sharp || !F || _e || d && He >= Co) return;
    const M = window.innerHeight, P = d ? 0 : Math.min(M, He * Pi) * (ee ? -1 : 1), N = [];
    for (const [K, ue] of l) {
      const xe = an.get(ue), Xe = a[K];
      if (!xe.edge && !se(Xe, xe)) continue;
      const tt = xe.y + xe.h / 2 - b - M / 2, ut = Math.abs(tt - P) - xe.h / 2, zt = Math.max(xe.w, xe.h) * devicePixelRatio;
      xe.edge && ut > M * 2 ? (Ge(xe), it(ue)) : aa(zt) > xe.edge && ut < M && N.push({ el: ue, item: Xe, away: ut, long: zt });
    }
    N.sort((K, ue) => K.away - ue.away);
    for (const { el: K, item: ue, long: xe } of N.slice(0, _m - $e)) re(K, ue.s, xe);
  }
  async function re(b, M, P) {
    const N = an.get(b), K = new Image();
    N.coming?.removeAttribute("src"), N.coming = K, N.edge = aa(P), K.alt = "", K.draggable = !1, K.src = $s(M, P), $e++;
    try {
      await K.decode().catch((ue) => {
        if (N.coming !== K || jn || N.edge === aa(1 / 0)) throw ue;
        return N.edge = aa(1 / 0), K.src = $s(M), K.decode();
      }), N.coming === K && Pe(N, M, K);
    } catch {
      N.coming === K && (N.coming = null, N.sharp || (N.edge = 0, ge.add(M)));
    }
    it(b), $e--, Le();
  }
  function Pe(b, M, P) {
    b.sharp?.remove(), b.sharp = P, b.coming = null, b.img.after(P), Ne.delete(M), Ne.set(M, { img: P, edge: b.edge }), Ne.size > bm && Ne.delete(Ne.keys().next().value);
  }
  function Ge(b) {
    b.sharp?.remove(), b.coming?.removeAttribute("src"), b.sharp = b.coming = null, b.edge = 0;
  }
  function it(b) {
    const M = an.get(b), P = a[Number(b.dataset.index)];
    if (!P || !M.thumbed) return;
    const N = !M.sharp && b.classList.contains("backed") && d?.clear(P.s) && se(P, M);
    b.classList.toggle("loaded", !N);
  }
  let Ye = null, qe = 0;
  function nt(b, M) {
    if (!d) return;
    const P = He === 0;
    if (clearTimeout(qe), P || (qe = setTimeout(() => {
      !F || _e || (He = 0, nt(fe(), window.innerHeight));
    }, zs)), Ye && Ye.tall === p && Ye.still === P && Ye.count === s.length && Math.abs(Ye.top - b) < M / 4) return;
    Ye = { top: b, tall: p, still: P, count: s.length };
    const K = ee ? -1 : 1, ue = b + M / 2 + He * Pi * K, [xe, Xe] = ee ? [zi, Ci] : [Ci, zi], tt = yn(s, ue - M * (0.5 + xe), ue + M * (0.5 + Xe));
    if (!tt) return d.want([]);
    const ut = [];
    for (let Bt = tt[0]; Bt <= tt[1]; Bt++) {
      const Rn = s[Bt], Dn = (Rn.top + Rn.height / 2 - ue) * K;
      ut.push({ row: Rn, away: Dn < 0 ? -Dn * 2 : Dn });
    }
    ut.sort((Bt, Rn) => Bt.away - Rn.away);
    const zt = [];
    for (const { row: Bt } of ut)
      for (const { index: Rn, w: Dn } of Nr(Bt, a, q, f))
        (al(Math.max(Dn, Bt.height) * devicePixelRatio) || P && zt.length < wm) && zt.push(a[Rn].s);
    d.want(zt);
  }
  const at = ({ y: b, s: M }) => `translateY(${b.toFixed(2)}px) scale(${M.toFixed(4)})`;
  let st = 0;
  function dt(b = fe()) {
    if (clearTimeout(st), st = 0, f === "plain" || !F) return;
    const M = window.innerHeight, P = b - M / 2, N = yn(s, P, P + M * 2);
    if (N)
      for (let K = s[N[0]].from; K < s[N[1]].to; K++) {
        const ue = an.get(l.get(K));
        if (!ue || ue.asked || (ue.asked = !0, !ue.frames.length)) continue;
        const xe = l.get(K).classList.contains("backed");
        be(ue, He === 0 && !ue.kept && !xe && Be.has(K));
      }
  }
  let mt = 0, Ae = 0, He = 0;
  function Je(b) {
    He < Co ? (dt(b), Le(b)) : (d || Le(b), clearTimeout(st), st = setTimeout(() => {
      He = 0, dt(), Le();
    }, zs));
  }
  function lt(b, M, P, N, K, ue) {
    let xe = l.get(b);
    const Xe = a[b];
    if (!xe) {
      const tt = nl(f, Xe);
      xe = me(tt.length > 0), xe.dataset.index = String(b);
      const ut = an.get(xe).img;
      Te(xe, Xe, tt, N, K), ut.fetchPriority = ue ? "high" : "low", xe.classList.remove("loaded", "missing"), ut.src = rl(Xe.s);
      const zt = d?.has(Xe.s) ?? !1;
      xe.classList.toggle("backed", zt);
      const Bt = se(Xe, an.get(xe)) ? Ne.get(Xe.s) : null;
      Bt && !Bt.img.isConnected && Bt.edge >= aa(Math.max(N, K) * devicePixelRatio) && (an.get(xe).edge = Bt.edge, Pe(an.get(xe), Xe.s, Bt.img)), zt || u.push(b), r.fill && r.fill(xe, Xe), xe.isConnected || e.appendChild(xe), l.set(b, xe);
    }
    an.get(xe).y = P, xe.style.width = N + "px", xe.style.height = K + "px", xe.style.transform = "translate(" + M + "px," + P + "px)";
  }
  function Qe(b) {
    return b.tint === void 0 && (b.tint = b.th ? r.average(b.th) : null), b.tint;
  }
  function We(b, M) {
    M.th && (M.url === void 0 && (M.url = r.thumbHash(M.th)), M.url && (an.get(b).photo.style.backgroundImage = "url(" + M.url + ")"));
  }
  function bt() {
    z = 0;
    const b = performance.now() + hm, M = [];
    for (const N of u) {
      const K = l.get(N);
      K && !K.classList.contains("loaded") && M.push(N);
    }
    M.sort((N, K) => Number(Be.has(K)) - Number(Be.has(N)));
    let P = 0;
    for (; P < M.length && performance.now() < b; ) {
      const N = M[P++];
      We(l.get(N), a[N]);
    }
    u.length = 0;
    for (const N of M.slice(P)) u.push(N);
    u.length && (z = requestAnimationFrame(bt));
  }
  const Tt = /* @__PURE__ */ new Map(), vt = [];
  let U = "";
  function V(b, M) {
    const P = o.length ? yn(o, b - M, b + M * 2) : null, N = P ? P.join() : "";
    if (N !== U) {
      U = N;
      for (const [K, ue] of Tt)
        P && K >= P[0] && K <= P[1] || (Tt.delete(K), ue.remove(), vt.push(ue));
      for (let K = P?.[0] ?? 0; P && K <= P[1]; K++) {
        if (Tt.has(K)) continue;
        const ue = o[K], xe = vt.pop() ?? r.makeHead();
        xe.dataset.head = String(K), Ee(xe, ue), e.appendChild(xe), Tt.set(K, xe);
      }
    }
  }
  function Ee(b, M) {
    b.style.width = M.w + "px", b.style.height = M.height + "px", b.style.transform = "translate(" + M.x + "px," + M.top + "px)", r.fillHead(b, M, Ve(M.at));
  }
  function Ie() {
    for (const b of Tt.values())
      b.remove(), vt.push(b);
    Tt.clear(), o.length = 0, U = "";
  }
  function Ve(b) {
    const M = Cr(a, b, g);
    let P = b + 1;
    for (; P < a.length && Cr(a, P, g) === M; ) P++;
    return a.slice(b, P);
  }
  let ot = 0;
  const Be = /* @__PURE__ */ new Set();
  let L = 0, j = 0;
  function te(b, M, P) {
    cancelAnimationFrame(L), L = 0;
    const N = P || !d ? 1 / 0 : performance.now() + dm, K = s[b[0]].from, ue = s[b[1]].to, xe = [];
    for (const Ct of l.keys()) (Ct < K || Ct >= ue) && xe.push(Ct);
    const Xe = [];
    for (let Ct = b[0]; Ct <= b[1]; Ct++) Xe.push(Ct);
    const tt = window.innerHeight, ut = (Ct) => Ct.top < M + tt && Ct.top + Ct.height > M, zt = (Ct) => ut(Ct) ? 0 : Ct.top < M === ee ? 1 : 2;
    Xe.sort((Ct, mn) => zt(s[Ct]) - zt(s[mn]) || (ee ? mn - Ct : Ct - mn)), Be.clear();
    for (const Ct of Xe) {
      if (!ut(s[Ct])) break;
      for (let mn = s[Ct].from; mn < s[Ct].to; mn++) Be.add(mn);
    }
    let Bt = !1, Rn = 0;
    const Dn = !pe(M, tt);
    for (const Ct of Xe) {
      const mn = s[Ct];
      if (!(l.has(mn.from) && l.has(mn.to - 1))) {
        if (!(Dn && ut(mn)) && N < 1 / 0 && (Bt = Rn++ >= um || performance.now() > N))
          break;
        for (let Ms = mn.from; Ms < mn.to && xe.length; Ms++) {
          const E = xe.pop();
          ke(E, l.get(E), !0);
        }
        ye(mn, ut(mn));
      }
    }
    for (const Ct of c) Ct.remove();
    for (i.push(...c.splice(0)); xe.length && !(Bt ||= performance.now() > N); ) {
      const Ct = xe.pop();
      ke(Ct, l.get(Ct));
    }
    Bt && (L = requestAnimationFrame(() => ve())), u.length && !z && (z = requestAnimationFrame(bt));
  }
  function ye(b, M) {
    for (const P of Nr(b, a, q, f))
      lt(P.index, P.x, b.top + P.dy, P.w, b.height - P.dy, M);
  }
  function ve(b = !1) {
    if (!F || _e) return;
    const M = window.innerHeight, P = window.scrollY, N = P - e.offsetTop, K = performance.now();
    if (P !== mt) {
      ee = P > 0 && P < mt;
      const ut = Math.max(1, K - Ae);
      He += (Math.abs(P - mt) / ut - He) * (1 - Math.exp(-ut / gm)), mt = $ = P, Ae = K;
    } else K - Ae >= zs && (He = 0);
    d?.paint({
      rows: s,
      items: a,
      width: q,
      look: f,
      top: N,
      upward: ee,
      vh: M,
      whole: y,
      between: (ut, zt) => yn(s, ut, zt)
    }), nt(N, M), V(N, M);
    const ue = pe(N, M), xe = ue ? Ei : ee ? zo : Ti, Xe = ue ? Ei : ee ? Ti : zo, tt = yn(s, N - M * xe, N + M * (1 + Xe));
    if (tt) {
      if (P !== ot && (ot = P, ct = ee ? Math.max(0, s[tt[0]].from - cm) : s[tt[0]].from), clearTimeout(j), !b && He >= Co && ue) {
        clearTimeout(st), j = setTimeout(ve, zs);
        return;
      }
      te(tt, N, b), Je(N);
    }
  }
  function pe(b, M) {
    const P = d && yn(s, b, b + M);
    if (!P) return !1;
    const N = s[P[0]].from, K = s[P[1]].to;
    let ue = 0;
    for (let xe = N; xe < K; xe++) d.has(a[xe].s) || ue++;
    return ue <= (K - N) * 0.1;
  }
  function G(b = fe()) {
    return q <= 0 || !F ? !1 : y - (b + window.innerHeight) < Si;
  }
  function he() {
    return r.readAhead && F && q > 0 && !C && a.length < im;
  }
  function je() {
    he() ? Me(!0) : d ? d.load() : et();
  }
  function et() {
    for (let b = 0; b < Mi; b++) Qt();
  }
  let De = Promise.resolve();
  function Me(b = !1) {
    return Y || C || le || (Y = !0, De = Ke(b)), De;
  }
  function ze(b) {
    typeof b.stacks == "number" ? (R = b.stacks, T = typeof b.total == "number" ? b.total : null, D = b.stacked ?? null) : typeof b.total == "number" && (R = b.total);
  }
  async function Ke(b) {
    const M = O;
    let P = !1;
    W({ loading: !b, count: a.length, exhausted: C, total: R, tiles: T, stacked: D });
    try {
      do {
        const N = await r.fetchPage(S);
        if (M !== O) return;
        for (const K of N.photos) a.push(K);
        S = N.next, C = S === null, ze(N), de(C), d?.spoil(), ve(), d?.load(), W({ loading: !b, count: a.length, exhausted: C, total: R, tiles: T, stacked: D });
      } while (!C && G());
    } catch (N) {
      P = !0, M === O && W({ error: String(N) });
    } finally {
      M === O && (Y = !1, W({ loading: !1, count: a.length, exhausted: C, total: R, tiles: T, stacked: D }), P || je());
    }
  }
  const rt = /* @__PURE__ */ new Set();
  let ht = 0, ct = 0;
  function gt(b) {
    for (let M = 0; M < a.length; M++) {
      ct >= a.length && (ct = 0);
      const P = b(a[ct]);
      if (P) return P;
      ct++;
    }
    return null;
  }
  const Mt = () => gt(({ s: b }) => rt.has(b) || d?.has(b) ? null : b);
  function qt(b) {
    const M = /* @__PURE__ */ new Set(), P = ({ s: ue }) => !M.has(ue) && !d.asked(ue), N = (ue) => P(ue) ? ue.s : null, K = (ue) => nl(f, ue).find(P)?.s;
    for (const ue of [N, K])
      for (let xe; M.size < b && (xe = gt(ue)); ) M.add(xe);
    return [...M];
  }
  async function Qt() {
    if (!r.readAhead || r.sparing || ht >= Mi) return;
    ht++;
    let b = 0;
    for (let M; F && !Y && b < 3 && (M = Mt()) !== null; ) {
      rt.add(M);
      try {
        await (await fetch(rl(M), { priority: "low" })).arrayBuffer(), b = 0;
      } catch {
        b++, rt.delete(M), await new Promise((P) => setTimeout(P, 1e3));
      }
    }
    ht--;
  }
  let Lt = 0;
  function Ht() {
    F && ($ = window.scrollY, !Lt && (Lt = requestAnimationFrame(() => {
      Lt = 0;
      const b = fe();
      ve(), Ft && Ya(), G(b) && Me();
    })));
  }
  let oe = null;
  function Ce() {
    const b = yn(s, fe(), fe() + window.innerHeight), M = [];
    if (b)
      for (const P of s.slice(b[0], b[1] + 1))
        for (let N = P.from; N < P.to; N++)
          M.push({ id: a[N].id, at: N, offset: P.top - fe() });
    return M;
  }
  function Ue() {
    if (oe?.y === window.scrollY) return [oe.anchor];
    const b = Ce(), M = b.filter((P) => P.offset >= e.offsetTop);
    return M.length ? M : b;
  }
  function pt(b, M = null) {
    qr(), Yt = Ye = null;
    const P = M ?? Ce();
    for (const [xe, Xe] of Array.from(l)) ke(xe, Xe);
    s.length = 0, Ie(), u.length = 0, v = 0, y = 0, d?.spoil();
    const N = P.find((xe) => xe.offset >= e.offsetTop) ?? P[0];
    let K = oe && oe.y === window.scrollY ? oe.anchor : N;
    if (b) {
      b();
      const xe = new Map(a.flatMap((tt, ut) => (tt.m ?? [tt]).map((zt) => [zt.id, ut]))), Xe = P.filter((tt) => xe.has(tt.id)).map((tt) => ({ ...tt, at: xe.get(tt.id), by: Math.abs(xe.get(tt.id) - tt.at) }));
      K = Xe.reduce((tt, ut) => ut.by < tt.by ? ut : tt, Xe[0]);
    }
    de(C);
    const ue = K && s.find((xe) => xe.to > K.at);
    ue && window.scrollY > 0 ? (window.scrollTo(0, ue.top + e.offsetTop - K.offset), oe = { anchor: K, y: window.scrollY }) : oe = null, ve(!0), r.laid?.(), G() && Me();
  }
  let _e = null, Yt = null;
  const Ut = () => F && d !== null && pe(fe(), window.innerHeight);
  function Xt(b, M) {
    const P = b.rows.find((N) => N.to > M.at) ?? b.rows[b.rows.length - 1];
    return b.middle = M.at < 0 ? 0 : P.top + P.height / 2, b;
  }
  function kn(b) {
    const M = -$t(b), P = yn(b.rows, M, M + window.innerHeight) ?? [0, 0], { from: N } = b.rows[P[0]], { to: K } = b.rows[P[1]];
    return (ue) => I1(In(ue).rows, N, K);
  }
  function In(b) {
    let M = _e.views.get(b);
    if (M) return M;
    M = b === _e.began ? { rows: s, packed: v } : { rows: [] }, M.packed ??= tl(M.rows, a, 0, q, C, f, g, w, b);
    const P = M.rows[M.rows.length - 1];
    return Object.assign(M, { size: b, items: a, width: q, look: f, whole: P.top + P.height + tn }), _e.views.set(b, Xt(M, _e.anchor)), M;
  }
  function Br() {
    const b = window.scrollY;
    if (!_e && Yt?.y === b) return Yt.anchor;
    if (b <= 0) return { at: -1, y: e.offsetTop };
    const M = (e.offsetTop + window.innerHeight) / 2, [P] = yn(s, fe() + M, fe() + M), N = (ue) => Math.abs(ue.x + ue.w / 2 - q / 2), { index: K } = Nr(s[P], a, q, f).reduce((ue, xe) => N(xe) < N(ue) ? xe : ue);
    return { at: K, y: s[P].top + s[P].height / 2 - fe() };
  }
  function dn(b) {
    const M = performance.now();
    if (!_e) {
      const P = Br(), N = e.offsetTop;
      _e = {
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
        head: N,
        foot: document.documentElement.scrollHeight - N - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(yr)
      }, _e.a = In(p), clearTimeout(j), clearTimeout(st), cancelAnimationFrame(L);
    }
    _e.dragged = M - _e.since < Ri, _e.since = M, _ = b, p = Pa(b);
  }
  const $t = (b) => L1({
    middle: b.middle,
    y: _e.anchor.y,
    whole: b.whole,
    head: _e.head,
    foot: C ? _e.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ir(b) {
    const M = _e.dragged && b - _e.since < Ri;
    let P = M ? _ : p;
    if (_e.b && !M) {
      const { a: { size: N }, b: { size: K } } = _e;
      if (P > Math.min(N, K) && P < Math.max(N, K)) {
        const ue = kn(_e.a);
        P = vi(ue(p), ue(N), ue(K)) < 0.5 ? N : K;
      }
    }
    for (Object.assign(_e, C1(_e, P, Math.min(40, b - _e.then), M), { then: b }); ; ) {
      if (!_e.b) {
        const { size: K, a: ue } = _e;
        if (K === ue.size) return 0;
        const xe = K > ue.size ? Math.max(K, P) : Math.min(K, P), Xe = hi(ue.size, xe, M ? kn(ue) : null);
        if (Xe === null) return 0;
        _e.b = In(Xe);
      }
      const N = vi(_e.size, _e.a.size, _e.b.size);
      if (N > 0 && N < 1) return N;
      N >= 1 && (_e.a = _e.b), _e.b = null;
    }
  }
  function yr() {
    const b = performance.now(), M = window.innerHeight, P = window.scrollY;
    if (Math.abs(P - _e.y) > M) {
      _e.anchor = Br();
      for (const zt of _e.views.values()) Xt(zt, _e.anchor);
      _e.near = _e.ahead = null;
    } else P !== _e.y && (_e.anchor = { ..._e.anchor, y: _e.anchor.y - (P - _e.y) });
    _e.y = P;
    const N = ir(b), { a: K } = _e, ue = _e.b ?? K, xe = [K, ue].map($t), Xe = (zt) => zt?.a === K && zt.b === ue && zt.spans.every(([Bt, Rn], Dn) => -xe[Dn] >= Bt && M - xe[Dn] <= Rn);
    Xe(_e.near) ? _e.b && pa(M) : (_e.near = Xe(_e.ahead) ? _e.ahead : Zr(K, ue, M), _e.ahead = null, xr(_e.near, M), cr());
    const { near: tt } = _e, ut = P - _e.head;
    e.classList.add("zooming"), d.glide(tt, xe.map((zt, Bt) => zt + tt.down[Bt]), N, { width: q, top: ut, vh: M }), Jr(xe, N, ut), !_e.b && _e.size === p && b - _e.since > mm ? ws() : _e.frame = requestAnimationFrame(yr);
  }
  function Zr(b, M, P) {
    const N = P * 0.4, K = [b, M].map($t).map((Xe) => [-Xe - N, P - Xe + N]), ue = N1(b, M, K[0], K[1]), xe = Qn(M, 1, ue);
    return b !== M && xe.push(...Qn(b, 0, ue)), { a: b, b: M, near: ue, items: a, look: f, down: K.map(([Xe]) => Xe), spans: K, signs: xe };
  }
  function xr(b, M) {
    const [{ down: P }, N] = [b, M / 2 + M * 0.4], K = [];
    for (const { index: ue, a: xe, b: Xe } of b.near)
      al(Math.max(xe.w, xe.h, Xe.w, Xe.h) * devicePixelRatio) && K.push({ s: a[ue].s, away: Math.abs(Xe.y + Xe.h / 2 - P[1] - N) });
    Ye = null, d.want(K.sort((ue, xe) => ue.away - xe.away).map(({ s: ue }) => ue));
  }
  function pa(b) {
    if (_e.ahead) return;
    const { a: M, b: P } = _e, N = P.size > M.size ? 1 / 0 : 0;
    let K = !1;
    const ue = kn(P), xe = hi(P.size, N, (Xe) => _e.views.has(Xe) ? ue(Xe) : K ? N : (K = !0, ue(Xe)));
    xe !== null && !K && (_e.ahead = Zr(P, In(xe), b));
  }
  function cr() {
    for (const { el: b } of _e.signs) b.remove();
    _e.signs = _e.near.signs, e.append(..._e.signs.map(({ el: b }) => b));
  }
  function Qn(b, M, P) {
    const N = /* @__PURE__ */ new Map();
    for (const tt of P)
      (M ? tt.only >= 0 : tt.only < 0) && N.set(tt.index, tt);
    const K = [];
    if (!N.size) return K;
    const ue = Math.max(...N.keys()), xe = Math.min(...N.keys()), Xe = b.rows.filter((tt) => tt.to > xe && tt.from <= ue);
    for (const tt of Xe.flatMap((ut) => Mo(ut, a, q, f))) {
      const ut = N.get(tt.at);
      if (!ut) continue;
      const zt = r.makeHead();
      zt.classList.add("adrift"), Ee(zt, tt);
      const Bt = M ? ut.b : ut.a;
      K.push({ el: zt, box: ut, right: tt.x - Bt.x, down: tt.top - Bt.top });
    }
    return K;
  }
  function Jr(b, M, P) {
    for (const { el: N, box: K, right: ue, down: xe } of _e.signs) {
      const Xe = K.a.top + b[0], tt = K.a.x + (K.b.x - K.a.x) * M + ue, ut = Xe + (K.b.top + b[1] - Xe) * M + xe + P;
      N.style.transform = "translate(" + tt.toFixed(2) + "px," + ut.toFixed(2) + "px)", K.only && (N.style.opacity = O1(K.only, M).toFixed(3));
    }
  }
  function qr() {
    if (_e) {
      cancelAnimationFrame(_e.frame);
      for (const { el: b } of _e.signs) b.remove();
      _e = null, e.classList.remove("zooming"), d?.rest();
    }
  }
  function ws() {
    const { a: b, anchor: M } = _e, P = Math.round(_e.head - $t(b));
    if (qr(), b.rows !== s) {
      for (const [N, K] of Array.from(l)) ke(N, K);
      Ie(), u.length = 0, s.length = 0;
      for (const N of b.rows) {
        s.push(N);
        for (const K of Mo(N, a, q, f)) o.push(K);
      }
      v = b.packed, y = b.whole, de(C);
    }
    if (oe = null, !F) {
      $ = P;
      return;
    }
    window.scrollY !== P && window.scrollTo(0, P), mt = $ = window.scrollY, Ae = performance.now(), He = 0, Yt = { anchor: M, y: window.scrollY }, ve(), r.laid?.(), G() && Me();
  }
  function Qr() {
    _e && (_e.a = In(p), ws());
  }
  async function fo() {
    const b = ++O;
    Y = !0, W({ loading: !0 });
    const M = () => {
      if (!r.readAhead) return a.length;
      const Xe = yn(s, fe(), fe() + window.innerHeight * (1 + zo));
      return Xe ? s[Xe[1]].to : 0;
    }, P = [], N = /* @__PURE__ */ new Map(), K = () => {
      if (!le || window.scrollY <= 0) return P.length >= M();
      const Xe = Ue(), tt = Xe.filter((ut) => N.has(ut.id)).map((ut) => N.get(ut.id));
      return tt.length * 2 > Xe.length && P.length >= Math.max(...tt) + 2 * Ce().length;
    };
    let ue = null, xe = !1;
    try {
      do {
        const tt = await r.fetchPage(ue);
        if (b !== O) return;
        for (const ut of tt.photos) {
          if (le) for (const zt of ut.m ?? [ut]) N.set(zt.id, P.length);
          P.push(ut);
        }
        ue = tt.next, ze(tt);
      } while (ue !== null && !K());
      const Xe = le ? Ue() : null;
      le = !1, Y = !1, S = ue, C = ue === null, pt(() => {
        a.length = 0;
        for (const tt of P) a.push(tt);
      }, Xe);
    } catch (Xe) {
      xe = !0, b === O && W({ error: String(Xe) });
    } finally {
      b === O && (xe && (Y = !1), W({ loading: !1, count: a.length, exhausted: C, total: R, tiles: T, stacked: D }), xe || je());
    }
  }
  function ma() {
    if (!F) return;
    const b = e.clientWidth;
    b === q || b <= 0 || (q = b, pt());
  }
  let _a = !1, Ft = null, $n = 0, An = null, Hr = !1;
  function ba(b, M) {
    const P = e.getBoundingClientRect();
    return { x: b - P.left, y: M - P.top };
  }
  function Ha(b) {
    An || (An = document.createElement("div"), An.className = "marquee", e.appendChild(An)), An.hidden = !1, An.style.width = b.right - b.left + "px", An.style.height = b.bottom - b.top + "px", An.style.transform = "translate(" + b.left + "px," + b.top + "px)";
  }
  function Ya() {
    if (!Ft) return;
    const { x: b, y: M } = ba(Ft.cx, Ft.cy);
    if (!Ft.live) {
      if (Math.abs(b - Ft.ax) < Ai && Math.abs(M - Ft.ay) < Ai) return;
      Ft.live = !0, r.sweepStart(Ft.index === null ? null : a[Ft.index], Ft.index);
    }
    const P = {
      left: Math.min(Ft.ax, b),
      right: Math.max(Ft.ax, b),
      top: Math.min(Ft.ay, M),
      bottom: Math.max(Ft.ay, M)
    };
    Ha(P), r.sweepMove(Eo(s, a, q, P, f).map((N) => a[N]));
  }
  function ys(b) {
    if (Qr(), Hr = !1, !_a || b.button !== 0 || b.shiftKey) return;
    const { x: M, y: P } = ba(b.clientX, b.clientY), K = Eo(s, a, q, { left: M, top: P, right: M, bottom: P }, f);
    Ft = {
      ax: M,
      ay: P,
      cx: b.clientX,
      cy: b.clientY,
      index: K.length ? K[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ua), window.addEventListener("pointerup", kr), window.addEventListener("pointercancel", kr);
  }
  function Ua(b) {
    Ft && (Ft.cx = b.clientX, Ft.cy = b.clientY, !$n && ($n = requestAnimationFrame(() => {
      $n = 0, Ya();
    })));
  }
  function kr(b) {
    if (!Ft) return;
    window.removeEventListener("pointermove", Ua), window.removeEventListener("pointerup", kr), window.removeEventListener("pointercancel", kr), cancelAnimationFrame($n), $n = 0, Ft.cx = b.clientX, Ft.cy = b.clientY, Ya();
    const M = Ft.live;
    Ft = null, An && (An.hidden = !0), M && (Hr = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", ys);
  function Ka(b) {
    const M = b.target.closest(".tile");
    if (M || !d) return M;
    const { x: P, y: N } = ba(b.clientX, b.clientY), [K] = Eo(s, a, q, { left: P, top: N, right: P, bottom: N }, f);
    return K === void 0 ? null : (ve(!0), l.get(K) ?? null);
  }
  function xs(b) {
    if (Hr) {
      Hr = !1;
      return;
    }
    const M = b.target.closest(".day");
    if (M) {
      r.head(o[Number(M.dataset.head)], b);
      return;
    }
    const P = Ka(b);
    if (!P || !e.contains(P)) return;
    const N = Number(P.dataset.index), K = a[N];
    K && r.activate && r.activate(K, b, P, N);
  }
  e.addEventListener("click", xs);
  function Wa(b) {
    const M = an.get(b.target.closest(".tile"));
    for (const P of M?.cards ?? []) P.classList.remove("prompt");
  }
  e.addEventListener("pointerover", Wa);
  function ks(b) {
    const M = r.menu && Ka(b);
    if (!M) return;
    const P = Number(M.dataset.index);
    a[P] && r.menu(a[P], b, M, P);
  }
  e.addEventListener("contextmenu", ks), window.addEventListener("scroll", Ht, { passive: !0 });
  let $r = 0;
  const Ga = new ResizeObserver(() => {
    clearTimeout($r), $r = setTimeout(ma, 100);
  });
  Ga.observe(e);
  const Xa = new IntersectionObserver(
    (b) => {
      F && b.some((M) => M.isIntersecting) && Me();
    },
    { rootMargin: "0px 0px " + Si + "px 0px" }
  );
  Xa.observe(t);
  let ho = 3, Ss = 0;
  function Va() {
    !r.readAhead || r.sparing || ho-- <= 0 || (Ye = null, d = lm(e, {
      next: (b) => F ? qt(b) : [],
      colour: Qe,
      arrived: () => {
        d.freshen() && ve();
      },
      idle: et,
      lost: () => {
        d = null, qr(), pt(), je(), Ss = setTimeout(() => {
          Va(), je();
        }, fm);
      }
    }));
  }
  return q = e.clientWidth, Me(), Va(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(b = null, M = !1) {
      O++, qr(), g = b, w = M, Y = !1, le = !1;
      for (const [P, N] of Array.from(l)) ke(P, N);
      a.length = 0, s.length = 0, Ie(), u.length = 0, v = 0, y = 0, oe = Yt = null, S = null, R = null, T = null, D = null, C = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), ve(), Me();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(b) {
      const M = typeof b == "number" ? b : null;
      M !== R && (R = M, Re(), W({ total: R }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [b, M] of Tt) r.fillHead(M, o[b], Ve(o[b].at));
      if (r.fill)
        for (const [b, M] of l) r.fill(M, a[b]);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(b, M = _, P = g, N = w) {
      const K = b === f && P === g && N === w;
      if (!(K && M === _)) {
        if (K && (_e || Ut())) {
          dn(M);
          return;
        }
        f = b, _ = M, p = Pa(M), g = P, w = N, q = e.clientWidth, pt(), je();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(b) {
      b !== F && (F = b, Qr(), clearTimeout(st), b && (window.scrollTo(0, $), ma(), ve(!0), Se ? this.refresh() : G() ? Me() : je()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return Se = !F, Se ? Promise.resolve() : (De = fo(), De);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return le = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(b) {
      return { item: a[b], tile: l.get(b) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(b) {
      const M = (N) => N.id === b || N.m?.some((K) => K.id === b);
      let P = 0;
      for (; ; ) {
        for (; P < a.length; P++) if (M(a[P])) return P;
        if (C) return -1;
        const N = a.length;
        if (await Me(), a.length === N) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(b) {
      _e && (Qr(), ve(!0));
      const M = l.get(b);
      M && (M.classList.add("found"), setTimeout(() => M.classList.remove("found"), pm));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(b) {
      for (Qr(); b >= v && !C; ) {
        const K = v;
        if (await Me(), v === K) break;
      }
      const M = s.find((K) => K.to > b);
      if (!M) return null;
      const P = Math.max(0, (window.innerHeight - M.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + M.top - P)), ve(!0);
      const N = l.get(b);
      return N ? { item: a[b], tile: N } : null;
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
      _a = b;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(b) {
      const M = O, P = Cr(a, b, g);
      let N = b;
      for (; N > 0 && Cr(a, N - 1, g) === P; ) N--;
      for (; ; ) {
        const K = Ve(N), ue = a.length;
        if (C || N + K.length < ue - Ml) return { from: N, day: P, items: K };
        if (await Me(), M !== O || a.length === ue) return { from: b, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(b, M) {
      return a.slice(Math.min(b, M), Math.max(b, M) + 1);
    },
    destroy() {
      O++, F = !1, e.removeEventListener("click", xs), e.removeEventListener("pointerover", Wa), e.removeEventListener("contextmenu", ks), clearTimeout(st), e.removeEventListener("pointerdown", ys), window.removeEventListener("pointermove", Ua), window.removeEventListener("pointerup", kr), window.removeEventListener("pointercancel", kr), window.removeEventListener("scroll", Ht), Ga.disconnect(), Xa.disconnect(), clearTimeout($r), clearTimeout(j), clearTimeout(Ss), cancelAnimationFrame(L), cancelAnimationFrame(z), qr(), d?.destroy(), cancelAnimationFrame($n), An?.remove();
    }
  };
}
var Sm = /* @__PURE__ */ A('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Oi(e, t) {
  Rt(t, !0);
  let r = J(t, "key", 3, ""), a = J(t, "grouped", 3, ""), s = J(t, "total", 3, null), o = J(t, "triage", 3, !1), l = J(t, "look", 3, "plain"), i = J(t, "tall", 3, qa), c = J(t, "active", 3, !0), u = J(t, "dated", 3, null), d = J(t, "dates", 3, "above"), v = J(t, "excludedDirs", 19, () => []), f = J(t, "selecting", 3, !1), g = J(t, "selectedKeys", 19, () => []), w = J(t, "onActivate", 3, () => {
  }), _ = J(t, "onMenu", 3, null), p = J(t, "onDay", 3, () => {
  }), y = J(t, "onOverride", 3, async () => null), S = J(t, "onExcludeFolder", 3, () => {
  }), R = J(t, "onState", 3, () => {
  }), T = J(t, "onSweepStart", 3, () => {
  }), D = J(t, "onSweepMove", 3, () => {
  }), C = J(t, "onSweepEnd", 3, () => {
  }), Y = /* @__PURE__ */ ne(null), q = /* @__PURE__ */ ne(null), O = /* @__PURE__ */ ne(null), z = null, W = "", F = "";
  const $ = /* @__PURE__ */ I(() => new Set(g())), ee = { null: "exclude", exclude: "include", include: "clear" };
  function Se(L) {
    const j = L.toLowerCase().startsWith(Ia.toLowerCase()) ? L.slice(Ia.length + 1) : L;
    return j.length > 64 ? "…" + j.slice(-64) : j;
  }
  function le(L) {
    const j = document.createElement("div");
    j.className = "tile-path", L.appendChild(j);
    const te = document.createElement("button");
    te.className = "chip", te.type = "button", L.appendChild(te);
    const ye = document.createElement("button");
    ye.className = "dirchip", ye.type = "button", ye.textContent = "Exclude folder", L.appendChild(ye);
  }
  function de(L, j) {
    const te = L.querySelector(".tile-path");
    te && (te.textContent = j.p ? Se(j.p) : "");
    const ye = L.querySelector(".dirchip");
    if (ye) {
      const pe = Uc(j.p ?? ""), G = pe !== "" && kl(v(), pe);
      ye.hidden = pe === "", ye.disabled = G, ye.dataset.state = G ? "exclude" : "none", ye.title = G ? `Already excluded: ${pe}` : `Exclude everything in ${pe}, subfolders too`;
    }
    const ve = L.querySelector(".chip");
    ve && (ve.dataset.state = j.o || "none", ve.textContent = j.o === "exclude" ? "Excluded" : j.o === "include" ? "Kept" : "Exclude this file", ve.title = j.o === "exclude" ? "You excluded this file. Click to keep it" : j.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const X = /* @__PURE__ */ I(() => d() === "off" ? null : u()), Re = /* @__PURE__ */ I(() => d() === "beside"), fe = w1();
  let me = !0, ke = !1;
  function ae() {
    if (me && n(Y).clientWidth > 0) {
      const L = Pa(i());
      fe.update(z.itemsBetween(0, 1 / 0), n(Y).clientWidth, l(), ke, n(X), n(Re), L), me = !1;
    }
    return fe;
  }
  const we = (L) => c() ? ae().dayAt(L) : void 0;
  let Te = /* @__PURE__ */ ne(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function be() {
    me = !0, n(X) && requestIdleCallback(() => {
      n(Y) && n(X) && x(Te, ae() && ke ? fe.months() : []);
    });
  }
  let ge = null;
  function Ne(L) {
    const j = L.target.closest(".tile");
    if (!j || L.ctrlKey || L.altKey || L.metaKey) return;
    const te = Number(j.dataset.index);
    if (L.key === "Tab" && L.shiftKey) {
      n(O).tabIndex = -1, setTimeout(() => n(O).tabIndex = 0);
      return;
    }
    if (L.key === "Enter" || L.key === " " && f()) {
      L.preventDefault(), L.repeat || w()(z.at(te).item, j, te, L.shiftKey);
      return;
    }
    const ye = ae().step(te, L.key, window.innerHeight - n(Y).offsetTop, ge);
    ye && (L.preventDefault(), ge = ye.goal, ye.at !== te && $e(ye.at));
  }
  async function $e(L) {
    se(L), z.at(L).tile || await z.walkTo(L), z.focus(L);
  }
  function se(L) {
    const { top: j, height: te, lead: ye } = fe.rowOf(L), ve = j - ye, pe = te + ye, G = f() ? 78 : 14, he = ve + pe + n(Y).offsetTop + G - window.innerHeight;
    window.scrollY > ve ? window.scrollTo(0, ve) : window.scrollY < he && window.scrollTo(0, he);
  }
  function Le() {
    z.finishZoom();
    const L = ae().firstBelow(window.scrollY);
    L >= 0 && $e(L);
  }
  function re(L) {
    const j = L.target.closest(".tile"), te = j && z.at(Number(j.dataset.index)).item;
    if (!te) return;
    const ye = te.d ? Lr(te.d) : "No date";
    j.setAttribute("role", "button"), j.setAttribute("aria-label", te.n > 1 ? `${ye}, stack of ${te.n}` : ye);
  }
  function Pe() {
    n(O).tabIndex = 0, n(O).addEventListener("focus", Le), n(Y).addEventListener("keydown", Ne), n(Y).addEventListener("pointerdown", () => ge = null), n(Y).addEventListener("focusin", re);
  }
  function Ge(L) {
    const j = document.createElement("span");
    j.className = "tick", L.appendChild(j);
  }
  function it(L, j) {
    L.dataset.selected = n($).has(eo(j)) ? "on" : "off";
  }
  function Ye() {
    const L = document.createElement("div");
    L.className = "day", L.setAttribute("role", "heading"), L.setAttribute("aria-level", "2");
    const j = document.createElement("button");
    j.type = "button", j.className = "day-name", j.tabIndex = -1;
    const te = document.createElement("button");
    return te.type = "button", te.className = "day-all", te.tabIndex = -1, L.append(j, te), L;
  }
  function qe(L, j, te, ye) {
    const ve = ff(j, te);
    L.replaceChildren(...["date", "weekday", "month", "year"].map((pe) => {
      const G = document.createElement("span");
      return G.className = pe, G.textContent = ve[pe], G;
    })), L.classList.toggle("first", te), L.classList.toggle("leads", ye);
  }
  function nt(L, { day: j, month: te, w: ye, beside: ve, leads: pe }, G) {
    L.classList.toggle("beside", ve === !0);
    const [he, je] = L.children;
    ve ? qe(he, j, te, pe) : he.replaceChildren(...hf(j, te, ye).flatMap(([ze, Ke], rt) => {
      const ht = document.createElement("strong");
      return ht.textContent = ze, [rt ? " · " : "", ht, Ke && " " + Ke];
    }));
    const et = j ? Lr(j) : "No date";
    he.title = f() || !j ? "" : `See only ${et}`;
    const De = f() ? G.filter((ze) => n($).has(eo(ze))).length : 0, Me = De ? De === G.length ? "all" : "some" : "none";
    je.dataset.state = Me, je.title = Me === "all" ? "Deselect the whole day" : "Select the whole day", je.setAttribute("aria-label", `Select the whole day, ${et}`), je.setAttribute("aria-pressed", Me === "some" ? "mixed" : String(Me === "all"));
  }
  bn(() => (z = km(n(Y), n(q), {
    fetchPage: (L) => t.fetchPage(L),
    thumbHash: Bc,
    average: rh,
    readAhead: !o(),
    sparing: jn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? le : Ge,
    fill: o() ? de : it,
    look: en(() => l()),
    tall: en(() => i()),
    order: en(() => n(X)),
    beside: en(() => n(Re)),
    makeHead: Ye,
    fillHead: nt,
    head: ({ day: L, at: j }, te) => {
      te.target.closest(".day-all, .day-name") && p()(L, j);
    },
    laid: be,
    menu: _() ? (L, j, te, ye) => {
      j.preventDefault(), _()(L, te, ye, j.clientX, j.clientY);
    } : null,
    onState: (L) => {
      ke = L.exhausted ?? ke, be(), R()(L);
    },
    sweepStart: (L, j) => T()(L, j),
    sweepMove: (L) => D()(L),
    sweepEnd: () => C()(),
    activate: async (L, j, te, ye) => {
      if (j.target.closest(".dirchip")) {
        S()(L);
        return;
      }
      if (!j.target.closest(".chip")) {
        w()(L, te, ye, j.shiftKey);
        return;
      }
      const ve = ee[L.o ?? "null"];
      L.o = await y()(L, ve), de(te, L);
    }
  }), W = r(), F = a(), z.setSweeping(f()), z.setActive(c()), o() || Pe(), () => z?.destroy())), It(() => {
    z?.setSweeping(f());
  }), It(() => {
    const L = r(), j = a(), te = s(), ye = c(), ve = l(), pe = i(), G = n(X), he = n(Re);
    z && (z.setActive(ye), ye && (me = !0, L !== W ? (W = L, x(Te, []), z.setLook(ve, pe), z.reset(G, he)) : (z.setLook(ve, pe, G, he), j !== F && z.regroup()), F = j, te !== null && z.setTotal(te)));
  });
  function at() {
    z?.finishZoom();
  }
  function st(L) {
    return z?.walkTo(L);
  }
  function dt() {
    return z?.refresh();
  }
  function mt(L) {
    return z?.at(L);
  }
  function Ae(L) {
    z?.focus(L);
  }
  async function He(L) {
    return await z?.indexOf(L) ?? -1;
  }
  function Je(L) {
    z?.flash(L);
  }
  function lt(L, j) {
    return z?.itemsBetween(L, j) ?? [];
  }
  async function Qe(L) {
    return await z?.dayAround(L) ?? { from: L, day: null, items: [] };
  }
  let We = "";
  It(() => {
    const L = v().join(`
`);
    !z || L === We || (We = L, z.refill());
  });
  let bt = null, Tt = !1;
  It(() => {
    const L = g(), j = f();
    !z || L === bt && j === Tt || (bt = L, Tt = j, z.refill());
  });
  var vt = {
    finishZoom: at,
    walkTo: st,
    refresh: dt,
    tileAt: mt,
    focusTile: Ae,
    indexOf: He,
    flash: Je,
    itemsBetween: lt,
    dayAround: Qe
  }, U = Sm();
  jt("resize", cn, () => me = !0);
  var V = Ze(U);
  {
    var Ee = (L) => {
      {
        let j = /* @__PURE__ */ I(() => !c());
        E1(L, {
          dayAt: we,
          get months() {
            return n(Te);
          },
          get hidden() {
            return n(j);
          }
        });
      }
    };
    Q(V, (L) => {
      n(X) && L(Ee);
    });
  }
  var Ie = m(V, 2);
  xn(Ie, (L) => x(O, L), () => n(O));
  var Ve = m(Ie, 2);
  let ot;
  var Be = h(Ve);
  return xn(Be, (L) => x(q, L), () => n(q)), xn(Ve, (L) => x(Y, L), () => n(Y)), H(() => {
    ce(Ie, "hidden", !c()), ot = Fe(Ve, 1, "canvas", null, ot, { selecting: f() }), ce(Ve, "hidden", !c());
  }), k(e, U), Pt(vt);
}
const lu = "photos.stack", Li = { on: !0, level: null };
function Mm(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Li };
  }
  return t === null || typeof t != "object" ? { ...Li } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function Em() {
  return Mm(localStorage.getItem(lu));
}
function Ni({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(lu, JSON.stringify(r)), r;
}
function Tm(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function Ii(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Am = /* @__PURE__ */ A('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Rm = /* @__PURE__ */ A('<th class="num svelte-1v3p82v"> </th>'), Pm = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), zm = /* @__PURE__ */ A('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Cm = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), Om = /* @__PURE__ */ A('<button type="button" class="pick svelte-1v3p82v"> </button>'), Lm = /* @__PURE__ */ A('<td class="num svelte-1v3p82v"> </td>'), Nm = /* @__PURE__ */ A('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Im = /* @__PURE__ */ A('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Dm(e, t) {
  Rt(t, !0);
  let r = J(t, "rows", 19, () => []), a = J(t, "rules", 19, () => []), s = J(t, "root", 3, null), o = J(t, "picked", 3, null), l = J(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ I(() => t.screen.rule !== !1);
  function c(w) {
    const _ = t.screen.id === 0 && a().find((p) => p.predicate === w.key)?.term;
    return _ ? Vs(_) : t.screen.label ? t.screen.label(w) : w.key;
  }
  const u = /* @__PURE__ */ I(() => new Map(r().map((w) => [
    w.key,
    t.screen.rule === !1 ? null : Kc(a(), t.screen.toRule(w, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Xn(), f = Ze(v);
  {
    var g = (w) => {
      var _ = Im(), p = h(_), y = h(p), S = h(y);
      {
        var R = (O) => {
          var z = Am();
          k(O, z);
        };
        Q(S, (O) => {
          n(i) && O(R);
        });
      }
      var T = m(S), D = h(T), C = m(T, 3);
      {
        var Y = (O) => {
          var z = Rm(), W = h(z);
          H(() => B(W, t.screen.heading[1])), k(O, z);
        };
        Q(C, (O) => {
          t.screen.heading[1] && O(Y);
        });
      }
      var q = m(p);
      _t(q, 21, r, nr, (O, z, W) => {
        const F = /* @__PURE__ */ I(() => n(u).get(n(z).key));
        var $ = Nm();
        let ee;
        var Se = h($);
        {
          var le = (se) => {
            const Le = /* @__PURE__ */ I(() => l().has(n(z).key));
            var re = zm(), Pe = h(re);
            let Ge;
            var it = h(Pe);
            {
              var Ye = (qe) => {
                var nt = Pm();
                k(qe, nt);
              };
              Q(it, (qe) => {
                n(Le) && qe(Ye);
              });
            }
            H(
              (qe) => {
                Ge = Fe(Pe, 1, "check svelte-1v3p82v", null, Ge, { on: n(Le) }), ce(Pe, "aria-checked", n(Le)), ce(Pe, "aria-label", `Tick ${qe ?? ""}`);
              },
              [() => c(n(z))]
            ), Z("click", Pe, (qe) => {
              qe.stopPropagation(), t.oncheck(n(z), W, qe.shiftKey);
            }), k(se, re);
          };
          Q(Se, (se) => {
            n(i) && se(le);
          });
        }
        var de = m(Se), X = h(de), Re = h(X);
        {
          var fe = (se) => {
            var Le = Cm(), re = h(Le);
            H(() => {
              ce(Le, "aria-label", d[n(F)]), ce(re, "d", n(F) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), k(se, Le);
          };
          Q(Re, (se) => {
            n(F) && se(fe);
          });
        }
        var me = m(X, 2);
        {
          var ke = (se) => {
            var Le = Om(), re = h(Le);
            H(
              (Pe) => {
                ce(Le, "aria-pressed", o() === n(z).key), B(re, Pe);
              },
              [() => c(n(z))]
            ), k(se, Le);
          }, ae = (se) => {
            var Le = un();
            H((re) => B(Le, re), [() => c(n(z))]), k(se, Le);
          };
          Q(me, (se) => {
            t.screen.sheet !== !1 ? se(ke) : se(ae, -1);
          });
        }
        var we = m(de), Te = h(we), be = m(we), ge = h(be), Ne = m(be);
        {
          var $e = (se) => {
            var Le = Lm(), re = h(Le);
            H(() => B(re, n(z).detail ?? "")), k(se, Le);
          };
          Q(Ne, (se) => {
            t.screen.heading[1] && se($e);
          });
        }
        H(
          (se, Le) => {
            ee = Fe($, 1, "svelte-1v3p82v", null, ee, {
              picked: o() === n(z).key,
              clickable: t.screen.sheet !== !1
            }), Fe(X, 1, `mark ${n(F) ?? "" ?? ""}`, "svelte-1v3p82v"), ce(X, "title", d[n(F)] ?? ""), B(Te, se), B(ge, Le);
          },
          [() => yt(n(z).paths), () => qn(n(z).bytes)]
        ), Z("click", $, () => t.onpick(n(z))), k(O, $);
      }), H(() => B(D, t.screen.heading[0] ?? "")), k(w, _);
    };
    Q(f, (w) => {
      r().length && w(g);
    });
  }
  k(e, v), Pt();
}
Nt(["click"]);
var Fm = /* @__PURE__ */ Nn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), jm = /* @__PURE__ */ A('<button class="menu svelte-1q6vvua"> </button>'), Bm = /* @__PURE__ */ A('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), qm = /* @__PURE__ */ A('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Di(e, t) {
  Rt(t, !0);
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
  var u = qm();
  let d;
  var v = h(u);
  {
    var f = (R) => {
      var T = Fm();
      k(R, T);
    };
    Q(v, (R) => {
      r() && R(f);
    });
  }
  var g = m(v, 2), w = h(g), _ = m(g, 2);
  {
    var p = (R) => {
      var T = jm(), D = h(T);
      H(() => B(D, a().label)), Z("click", T, () => {
        a().run(), s()();
      }), k(R, T);
    };
    Q(_, (R) => {
      a() && R(p);
    });
  }
  var y = m(_, 2);
  {
    var S = (R) => {
      var T = Bm();
      Z("click", T, () => s()()), k(R, T);
    };
    Q(y, (R) => {
      r() && R(S);
    });
  }
  nn(u, (R) => rn?.(R)), H(() => {
    d = Fe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), B(w, t.text);
  }), jt("pointerenter", u, i), jt("pointerleave", u, c), Z("focusin", u, i), Z("focusout", u, c), lr(1, u, () => Xs, () => ({ duration: 180 })), lr(2, u, () => Xs, () => ({ duration: 120 })), k(e, u), Pt();
}
Nt(["focusin", "focusout", "click"]);
var Hm = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Ym = /* @__PURE__ */ A('<button class="twisty svelte-pucy57"><!></button>'), Um = /* @__PURE__ */ A('<span class="twisty svelte-pucy57"></span>'), Km = /* @__PURE__ */ A('<span class="name root svelte-pucy57"> </span>'), Wm = /* @__PURE__ */ A('<button class="name svelte-pucy57"> </button>'), Gm = /* @__PURE__ */ A('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Xm = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Vm = /* @__PURE__ */ A('<div class="note svelte-pucy57"> </div>'), Zm = /* @__PURE__ */ A('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Jm = /* @__PURE__ */ A('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Qm = /* @__PURE__ */ A('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function $m(e, t) {
  Rt(t, !0);
  let r = J(t, "version", 3, 0), a = J(t, "excludedDirs", 19, () => []), s = J(t, "picked", 3, null), o = J(t, "busy", 3, !1), l = /* @__PURE__ */ ne(Ot(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ ne(Ot(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ ne(Ot(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ ne(Ot(/* @__PURE__ */ new Set()));
  async function d(y) {
    x(c, new Set(n(c)).add(y), !0);
    const S = await t.onload(y), R = new Map(n(l)), T = new Set(n(u));
    S ? (R.set(y, S), T.delete(y)) : T.add(y), x(l, R, !0), x(u, T, !0), x(c, new Set([...n(c)].filter((D) => D !== y)), !0);
  }
  function v(y) {
    if (n(i).has(y)) {
      x(i, new Set([...n(i)].filter((S) => S !== y)), !0);
      return;
    }
    x(i, new Set(n(i)).add(y), !0), n(l).has(y) || d(y);
  }
  let f = -1;
  It(() => {
    const y = r();
    if (y !== f) {
      f = y, n(i).has(t.root) || x(i, new Set(n(i)).add(t.root), !0);
      for (const S of n(i)) d(S);
    }
  });
  const g = /* @__PURE__ */ I(() => {
    const y = [], S = (C, Y, q, O, z, W) => {
      const F = n(l).get(C), $ = n(i).has(C);
      if (y.push({
        key: C,
        name: Y,
        depth: q,
        paths: O,
        bytes: z,
        deeper: W,
        expanded: $,
        here: F?.here ?? null,
        truncated: !!F?.truncated,
        loading: n(c).has(C),
        failed: n(u).has(C),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: kl(a(), C)
      }), !(!$ || !F))
        for (const ee of F.children)
          S(ee.path, ee.name, q + 1, ee.paths, ee.bytes, ee.deeper);
    }, R = n(l).get(t.root), T = R ? R.children.reduce((C, Y) => C + Y.paths, 0) + R.here.paths : 0, D = R ? R.children.reduce((C, Y) => C + Y.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, T, D, !0), y;
  }), w = 8;
  var _ = Qm(), p = m(h(_), 2);
  _t(p, 17, () => n(g), (y) => y.key, (y, S) => {
    var R = Jm(), T = Ze(R);
    let D;
    var C = h(T);
    let Y;
    var q = m(C, 2);
    {
      var O = (be) => {
        var ge = Ym(), Ne = h(ge);
        {
          var $e = (Le) => {
            var re = un("…");
            k(Le, re);
          }, se = (Le) => {
            var re = Hm(), Pe = h(re);
            H(() => ce(Pe, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(Le, re);
          };
          Q(Ne, (Le) => {
            n(S).loading ? Le($e) : Le(se, -1);
          });
        }
        H(() => {
          ce(ge, "aria-expanded", n(S).expanded), ce(ge, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), ce(ge, "title", n(S).expanded ? "Close" : "Open");
        }), Z("click", ge, () => v(n(S).key)), k(be, ge);
      }, z = (be) => {
        var ge = Um();
        k(be, ge);
      };
      Q(q, (be) => {
        n(S).deeper ? be(O) : be(z, -1);
      });
    }
    var W = m(q, 2);
    {
      var F = (be) => {
        var ge = Km(), Ne = h(ge);
        H(() => B(Ne, n(S).key)), k(be, ge);
      }, $ = (be) => {
        var ge = Wm(), Ne = h(ge);
        H(() => {
          ce(ge, "title", `Show the kept files in ${n(S).key ?? ""}`), B(Ne, n(S).name);
        }), Z("click", ge, () => t.onpick(n(S))), k(be, ge);
      };
      Q(W, (be) => {
        n(S).depth === 0 ? be(F) : be($, -1);
      });
    }
    var ee = m(W, 2), Se = h(ee), le = m(ee, 2), de = h(le), X = m(le, 2), Re = h(X);
    {
      var fe = (be) => {
        var ge = Gm();
        H(() => {
          ge.disabled = o() || n(S).excluded, ce(ge, "aria-label", `Exclude ${n(S).name ?? ""}`), ce(ge, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), Z("click", ge, () => t.onexclude(n(S))), k(be, ge);
      };
      Q(Re, (be) => {
        n(S).depth > 0 && be(fe);
      });
    }
    var me = m(T, 2);
    {
      var ke = (be) => {
        var ge = Xm();
        let Ne;
        H(($e) => Ne = Dt(ge, "", Ne, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
          })
        ]), k(be, ge);
      }, ae = (be) => {
        var ge = Vm();
        let Ne;
        var $e = h(ge);
        H(
          (se, Le, re) => {
            Ne = Dt(ge, "", Ne, se), B($e, `${Le ?? ""} files directly inside · ${re ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
            }),
            () => yt(n(S).here.paths),
            () => qn(n(S).here.bytes)
          ]
        ), k(be, ge);
      };
      Q(me, (be) => {
        n(S).expanded && n(S).failed ? be(ke) : n(S).expanded && n(S).here && n(S).here.paths > 0 && be(ae, 1);
      });
    }
    var we = m(me, 2);
    {
      var Te = (be) => {
        var ge = Zm();
        let Ne;
        H(($e) => Ne = Dt(ge, "", Ne, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, w) * 11 + 24}px`
          })
        ]), k(be, ge);
      };
      Q(we, (be) => {
        n(S).truncated && be(Te);
      });
    }
    H(
      (be, ge, Ne) => {
        D = Fe(T, 1, "row svelte-pucy57", null, D, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), Y = Dt(C, "", Y, be), B(Se, ge), B(de, Ne);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, w) * 11}px` }),
        () => yt(n(S).paths),
        () => qn(n(S).bytes)
      ]
    ), k(y, R);
  }), k(e, _), Pt();
}
Nt(["click"]);
var e0 = /* @__PURE__ */ A('<button title="Back to its default">↺</button>'), t0 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), n0 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), r0 = /* @__PURE__ */ A('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), a0 = /* @__PURE__ */ A('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), s0 = /* @__PURE__ */ A('<li><code class="svelte-1hh0fwb"> </code> </li>'), o0 = /* @__PURE__ */ A(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), l0 = /* @__PURE__ */ A('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function i0(e, t) {
  Rt(t, !0);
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
        ["headerSide", "Sides", 0, (F) => Math.floor(F / 2), 1],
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
  let i = /* @__PURE__ */ ne(Ot(wf())), c = /* @__PURE__ */ ne(!0), u = /* @__PURE__ */ ne(!1), d = /* @__PURE__ */ ne(Ot(yl())), v = /* @__PURE__ */ ne(Ot(window.innerWidth));
  const f = (F) => n(d) === "light" ? F.light : F.dark, g = (F) => F in ra ? ra : zr, w = (F) => `rgba(${F.r}, ${F.g}, ${F.b}, ${F.a})`, _ = /* @__PURE__ */ I(() => JSON.stringify(n(i), null, 2));
  bn(() => {
    const F = localStorage.getItem(r);
    if (F)
      try {
        x(i, wo(JSON.parse(F)), !0);
        return;
      } catch {
      }
    _l();
  });
  function p(F) {
    x(i, wo({ ...n(i), ...F }), !0), localStorage.setItem(r, JSON.stringify(n(i))), x(u, !1);
  }
  function y(F) {
    x(i, wo(F), !0), localStorage.setItem(r, JSON.stringify(n(i))), x(u, !1);
  }
  function S(F) {
    p({ [F]: g(F)[F] });
  }
  function R() {
    x(d, xl(n(d) === "dark" ? "light" : "dark"), !0);
  }
  async function T() {
    await navigator.clipboard.writeText(n(_)), x(u, !0);
  }
  var D = l0();
  let C;
  var Y = h(D), q = m(h(Y), 4), O = h(q), z = m(Y, 2);
  {
    var W = (F) => {
      var $ = o0();
      {
        const Ge = (Ye, qe = At, nt = At, at = At) => {
          var st = e0();
          let dt;
          H(() => {
            dt = Fe(st, 1, "undo svelte-1hh0fwb", null, dt, { idle: !nt() }), ce(st, "aria-label", `Reset ${qe() ?? ""}`);
          }), Z("click", st, function(...mt) {
            at()?.apply(this, mt);
          }), k(Ye, st);
        };
        var ee = m(h($), 2);
        _t(ee, 17, () => a, nr, (Ye, qe) => {
          var nt = n0(), at = h(nt), st = h(at), dt = m(at, 2), mt = h(dt), Ae = m(dt, 2);
          _t(Ae, 17, () => n(qe).rows, nr, (He, Je) => {
            var lt = /* @__PURE__ */ I(() => ia(n(Je), 5));
            let Qe = () => n(lt)[0], We = () => n(lt)[1], bt = () => n(lt)[2], Tt = () => n(lt)[3], vt = () => n(lt)[4];
            const U = /* @__PURE__ */ I(() => n(i)[Qe()] !== g(Qe())[Qe()]), V = /* @__PURE__ */ I(() => typeof Tt() == "function" ? Tt()(n(v)) : Tt());
            var Ee = t0();
            let Ie;
            var Ve = h(Ee), ot = h(Ve), Be = m(Ve, 2), L = m(Be, 2), j = m(L, 2);
            Ge(j, We, () => n(U), () => () => S(Qe())), H(() => {
              Ie = Fe(Ee, 1, "row svelte-1hh0fwb", null, Ie, { moved: n(U) }), B(ot, We()), ce(Be, "min", bt()), ce(Be, "max", n(V)), ce(Be, "step", vt()), ce(Be, "aria-label", We()), Pr(Be, n(i)[Qe()]), ce(L, "min", bt()), ce(L, "max", n(V)), ce(L, "step", vt()), ce(L, "aria-label", `${We() ?? ""} value`), Pr(L, n(i)[Qe()]);
            }), Z("input", Be, (te) => p({ [Qe()]: Number(te.currentTarget.value) })), Z("input", L, (te) => p({ [Qe()]: Number(te.currentTarget.value) })), k(He, Ee);
          }), H(() => {
            B(st, n(qe).title), B(mt, n(qe).note);
          }), k(Ye, nt);
        });
        var Se = m(ee, 2), le = h(Se), de = m(Se, 2), X = h(de), Re = m(de, 2);
        _t(Re, 17, () => bf, nr, (Ye, qe) => {
          const nt = /* @__PURE__ */ I(() => f(n(qe))), at = /* @__PURE__ */ I(() => n(i)[n(nt)]), st = /* @__PURE__ */ I(() => n(qe).base[n(nt)]);
          var dt = a0(), mt = h(dt), Ae = h(mt), He = m(Ae), Je = h(He), lt = m(mt, 2), Qe = h(lt), We = m(lt, 2);
          _t(We, 17, () => o, nr, (U, V) => {
            var Ee = /* @__PURE__ */ I(() => ia(n(V), 3));
            let Ie = () => n(Ee)[0], Ve = () => n(Ee)[1], ot = () => n(Ee)[2];
            const Be = /* @__PURE__ */ I(() => n(at)[Ie()] !== n(st)[Ie()]);
            var L = r0();
            let j;
            var te = h(L), ye = h(te), ve = m(te, 2), pe = m(ve, 2), G = m(pe, 2);
            Ge(G, Ve, () => n(Be), () => () => p({
              [n(nt)]: { ...n(at), [Ie()]: n(st)[Ie()] }
            })), H(() => {
              j = Fe(L, 1, "row svelte-1hh0fwb", null, j, { moved: n(Be) }), B(ye, Ve()), ce(ve, "max", ot()), ce(ve, "step", ot() === 1 ? 0.01 : 1), ce(ve, "aria-label", `${n(d) ?? ""} ${s[n(qe).dark].title ?? ""} ${Ve() ?? ""}`), Pr(ve, n(at)[Ie()]), ce(pe, "max", ot()), ce(pe, "step", ot() === 1 ? 0.01 : 1), ce(pe, "aria-label", `${n(d) ?? ""} ${s[n(qe).dark].title ?? ""} ${Ve() ?? ""} value`), Pr(pe, n(at)[Ie()]);
            }), Z("input", ve, (he) => p({
              [n(nt)]: {
                ...n(at),
                [Ie()]: Number(he.currentTarget.value)
              }
            })), Z("input", pe, (he) => p({
              [n(nt)]: {
                ...n(at),
                [Ie()]: Number(he.currentTarget.value)
              }
            })), k(U, L);
          });
          var bt = m(We, 2);
          let Tt;
          var vt = h(bt);
          H(
            (U, V) => {
              B(Ae, `${s[n(qe).dark].title ?? ""} `), B(Je, n(d)), B(Qe, s[n(qe).dark].note), Tt = Dt(bt, "", Tt, U), B(vt, V);
            },
            [
              () => ({ background: w(n(at)) }),
              () => w(n(at))
            ]
          ), k(Ye, dt);
        });
        var fe = m(Re, 2), me = m(h(fe), 4);
        let it;
        var ke = h(me), ae = h(ke), we = m(ke, 2);
        Ge(we, () => "Blur at the edge", () => n(i).blurEdge !== ra.blurEdge, () => () => S("blurEdge"));
        var Te = m(fe, 2), be = m(h(Te), 4);
        _t(be, 21, () => l, nr, (Ye, qe) => {
          var nt = /* @__PURE__ */ I(() => ia(n(qe), 2));
          let at = () => n(nt)[0], st = () => n(nt)[1];
          var dt = s0(), mt = h(dt), Ae = h(mt), He = m(mt);
          H(() => {
            B(Ae, at()), B(He, ` — ${st() ?? ""}`);
          }), k(Ye, dt);
        });
        var ge = m(Te, 2), Ne = m(h(ge), 4), $e = h(Ne), se = m($e, 2), Le = m(se, 2), re = h(Le), Pe = m(Ne, 2);
        H(() => {
          B(le, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), B(X, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), it = Fe(me, 1, "row toggle svelte-1hh0fwb", null, it, { moved: n(i).blurEdge !== ra.blurEdge }), Qd(ae, n(i).blurEdge), B(re, n(u) ? "Copied" : "Copy"), Pr(Pe, n(_));
        }), Z("click", de, R), Z("change", ae, (Ye) => p({ blurEdge: Ye.currentTarget.checked })), Z("click", $e, () => y(zr)), Z("click", se, () => y(ra)), Z("click", Le, T);
      }
      k(F, $);
    };
    Q(z, (F) => {
      n(c) && F(W);
    });
  }
  H(() => {
    C = Fe(D, 1, "tuner svelte-1hh0fwb", null, C, { folded: !n(c) }), ce(q, "title", n(c) ? "Fold away" : "Open"), B(O, n(c) ? "–" : "+");
  }), Pc("innerWidth", (F) => x(v, F, !0)), Z("click", q, () => x(c, !n(c))), k(e, D), Pt();
}
Nt(["click", "input", "change"]);
function Oo(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var c0 = /* @__PURE__ */ A('<button><span class="n svelte-1n46o8q"> </span> </button>'), u0 = /* @__PURE__ */ A("<h2> </h2>"), d0 = /* @__PURE__ */ A('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), f0 = /* @__PURE__ */ A('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), h0 = /* @__PURE__ */ A('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), v0 = /* @__PURE__ */ A('<div class="tablehead svelte-1n46o8q"><!></div>'), g0 = /* @__PURE__ */ A('<div class="muted pad svelte-1n46o8q">Loading…</div>'), p0 = /* @__PURE__ */ A("<!> <!> <!>", 1), m0 = /* @__PURE__ */ A('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), _0 = /* @__PURE__ */ A('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), b0 = /* @__PURE__ */ A(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), w0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), y0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), x0 = /* @__PURE__ */ A('<div class="empty svelte-1n46o8q"><!></div>'), k0 = /* @__PURE__ */ A('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), S0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), M0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), E0 = /* @__PURE__ */ A('<button class="svelte-1n46o8q">Add photos</button>'), T0 = /* @__PURE__ */ A('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), A0 = /* @__PURE__ */ A('<div class="nothing svelte-1n46o8q"><!></div>'), R0 = /* @__PURE__ */ A('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function P0(e, t) {
  Rt(t, !0);
  const r = location.pathname === "/tune", a = new uv("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ I(() => a.current ? hp : Lg);
  let o = /* @__PURE__ */ ne("grid"), l = /* @__PURE__ */ ne(0), i = /* @__PURE__ */ ne(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ ne(Ot([])), u = /* @__PURE__ */ ne(null), d = /* @__PURE__ */ ne(null), v = /* @__PURE__ */ ne(Ot(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ ne(null), g = /* @__PURE__ */ ne(null), w = /* @__PURE__ */ ne(null), _ = /* @__PURE__ */ ne(null), p = /* @__PURE__ */ ne(null), y = /* @__PURE__ */ ne(!1), S = /* @__PURE__ */ ne(!1), R = /* @__PURE__ */ ne(!1), T = /* @__PURE__ */ ne(!1), D = /* @__PURE__ */ ne(Ot({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), C = /* @__PURE__ */ ne(null), Y = /* @__PURE__ */ ne(null), q = /* @__PURE__ */ ne(0), O = /* @__PURE__ */ ne(null), z = /* @__PURE__ */ ne(Ot({})), W = /* @__PURE__ */ ne("newest");
  const F = /* @__PURE__ */ I(() => n(W) === "newest" || n(W) === "oldest");
  let $ = /* @__PURE__ */ ne(Ot(
    Cv()
    // how much each style counts in Best photos, remembered too
  ));
  const ee = /* @__PURE__ */ I(() => n(O)?.mix?.sorts.includes(n(W)) ? n(O).mix.groups : null);
  let Se = /* @__PURE__ */ ne(Ot(
    vf()
    // "above" their days, "beside" them, or "off"
  )), le = /* @__PURE__ */ ne(Ot(Em())), de = /* @__PURE__ */ ne(Ot(
    ig()
    // how large the photographs are drawn, remembered too
  )), X = /* @__PURE__ */ ne(null), Re = /* @__PURE__ */ ne(null), fe = /* @__PURE__ */ ne(null), me = /* @__PURE__ */ ne(null), ke = /* @__PURE__ */ ne(Ot({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ae = /* @__PURE__ */ I(() => n(fe) ? n(me) : n(Re)), we = /* @__PURE__ */ I(() => n(fe) ? n(ke) : n(D));
  let Te = /* @__PURE__ */ ne(null), be = /* @__PURE__ */ ne(!1), ge = /* @__PURE__ */ ne(Ot([])), Ne = /* @__PURE__ */ ne(null), $e = null;
  const se = /* @__PURE__ */ I(() => Ql[n(l)]), Le = /* @__PURE__ */ I(() => n(se).table !== !1), re = /* @__PURE__ */ I(() => n(Le) || n(se).tree === !0), Pe = /* @__PURE__ */ I(() => n(se).sheet !== !1 && (n(d) !== null || !n(re))), Ge = /* @__PURE__ */ I(() => ({
    sort: n(W),
    ...n(ee) && { mix: Pv(Rv(n($), n(ee))) },
    ...Object.fromEntries(Object.entries(n(z)).filter(([, E]) => E.length > 0))
  })), it = /* @__PURE__ */ I(() => ({ ...n(Ge), ...Ii(n(le)) })), Ye = /* @__PURE__ */ I(() => n(z).kind?.length ? { kind: n(z).kind } : {}), qe = /* @__PURE__ */ I(() => ({ sort: "oldest", day: n(fe)?.day, ...n(Ye) })), nt = /* @__PURE__ */ I(() => ({ ...n(qe), ...Ii(n(le)) })), at = /* @__PURE__ */ I(() => n(le).on ? "deck" : "plain"), st = /* @__PURE__ */ I(() => n(ge).map((E) => E.key)), dt = /* @__PURE__ */ I(() => m1(n(ge))), mt = /* @__PURE__ */ I(() => su(n(le)));
  It(() => {
    n(mt), en(() => {
      x(ge, [], !0), n(
        Y
        // it would bring back stacks that are gone
      )?.undo && x(Y, null);
    });
  }), It(() => {
    n(it), en(() => {
      x(Ne, null);
    });
  });
  const Ae = (E) => n(o) === "grid" ? `grid:${JSON.stringify(E)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, He = /* @__PURE__ */ I(() => Ae(n(Ge))), Je = /* @__PURE__ */ I(() => Ae(n(it))), lt = /* @__PURE__ */ I(() => n(se).rule === !1 || n(v).size === 0 ? [] : n(c).filter((E) => n(v).has(E.key)).map((E) => n(se).toRule(E, n(i))).filter((E) => E && Kc(n(g)?.rules ?? [], E) !== "exclude")), Qe = /* @__PURE__ */ I(() => (n(g)?.rules ?? []).filter((E) => E.decision === "exclude" && E.term?.column === "dir_under").map((E) => String(E.term.value).replace(/[\\/]+$/, "").toLowerCase())), We = sf();
  function bt(E, ie = null) {
    const { text: Oe, again: ft } = pp(E), St = new Set(n(C)?.retries);
    ie && ft && St.add(ie), x(C, { text: Oe, retries: St }, !0);
  }
  function Tt() {
    const { retries: E } = n(C);
    x(C, null);
    for (const ie of E) ie();
  }
  async function vt(E, ie = null) {
    try {
      return n(C)?.retries.size || x(C, null), await E();
    } catch (Oe) {
      return bt(Oe, ie), null;
    }
  }
  function U(E, { undo: ie = null } = {}) {
    x(Y, { text: E, undo: ie }, !0);
  }
  const V = () => n(ae)?.refresh();
  async function Ee(E) {
    const ie = await E;
    return n(C)?.retries.has(V) && x(C, null), ie;
  }
  function Ie({ error: E, ...ie }) {
    return E && bt(E, V), ie;
  }
  const Ve = zc(
    () => {
      x(S, !0), vt(async () => {
        const E = n(d), ie = E?.at === "end" || E?.at === void 0 ? void 0 : 0, { stale: Oe, value: ft } = await We(() => Gt.counts(E, ie));
        Oe || (x(g, ft, !0), x(w, E, !0));
      }).finally(() => {
        x(S, !1);
      });
    },
    220
  );
  async function ot() {
    x(_, "loading");
    const E = await vt(() => Gt.files());
    x(_, E, !0), x(y, !1), x(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Be(E = !1) {
    if (n(o) !== "triage" || !n(Le)) {
      x(c, [], !0);
      return;
    }
    x(T, !0);
    const ie = n(se).name === "source_folder" && n(i) ? { root: n(i) } : {};
    E && (ie.live = "1");
    const Oe = await vt(() => Gt.screen(n(se).name, ie));
    x(c, Oe?.rows ?? [], !0), x(T, !1);
  }
  let L = !1;
  It(() => {
    n(l), n(o), en(() => {
      x(u, null), x(d, null), x(i, null), pe(), n(o) === "triage" && (Be(), Ve.now(), L || (L = !0, ot()));
    });
  }), It(() => {
    n(i), en(() => {
      n(o) === "triage" && (pe(), Be());
    });
  });
  async function j() {
    await vt(
      async () => {
        x(O, await Gt.facets(), !0);
      },
      j
    );
  }
  bn(j), It(() => {
    if (!n(O)) return;
    const E = n(O).stacking?.levels ?? [];
    en(() => {
      const ie = Tm(n(le), E);
      ie !== n(le) && x(le, Ni(ie), !0);
    });
  });
  function te(E, ie) {
    x(z, { ...n(z), [E]: ie }, !0);
  }
  function ye(E) {
    if (n(se).sheet !== !1) {
      if (n(se).drill && !n(i)) {
        x(u, E.key, !0), x(
          d,
          {
            ...n(se).toRule(E, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), x(i, E.key, !0), Ve();
        return;
      }
      x(u, E.key, !0), x(
        d,
        {
          ...n(se).toRule(E, n(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), Ve();
    }
  }
  function ve(E, ie, Oe) {
    const ft = new Set(n(v)), St = !ft.has(E.key), fn = Oe && n(f) !== null ? n(c).findIndex((wt) => wt.key === n(f)) : -1, [wn, Kt] = fn < 0 ? [ie, ie] : fn < ie ? [fn, ie] : [ie, fn];
    for (let wt = wn; wt <= Kt; wt++)
      St ? ft.add(n(c)[wt].key) : ft.delete(n(c)[wt].key);
    x(v, ft, !0), x(f, E.key, !0);
  }
  function pe() {
    x(v, /* @__PURE__ */ new Set(), !0), x(f, null);
  }
  function G(E) {
    x(d, E, !0), x(
      u,
      null
      // it no longer corresponds to a row
    ), Ve();
  }
  function he(E = !1) {
    x(d, null), x(u, null), E && x(i, null), Ve.now();
  }
  async function je() {
    x(
      y,
      !0
      // the distinct-content number now says so on its face
    ), vd(q), await Be(), Ve.now();
  }
  async function et() {
    if (!n(d)) return;
    x(R, !0);
    const E = n(d).at === "end" ? void 0 : 0, ie = await vt(() => Gt.addRule(
      {
        column: n(d).column,
        op: n(d).op,
        value: n(d).value,
        decision: n(d).decision ?? "exclude",
        note: `screen ${n(se).id} ${n(se).title}`
      },
      E
    ));
    x(R, !1), ie && (x(d, null), x(u, null), await je());
  }
  async function De() {
    const E = n(lt);
    if (!E.length) {
      pe();
      return;
    }
    x(R, !0);
    for (const ie of E)
      if (!await vt(() => Gt.addRule({
        column: ie.column,
        op: ie.op,
        value: ie.value,
        decision: "exclude",
        note: `screen ${n(se).id} ${n(se).title}`
      }))) break;
    x(R, !1), pe(), x(d, null), x(u, null), await je();
  }
  async function Me(E) {
    if (!E || kl(n(Qe), E)) return;
    x(R, !0);
    const ie = await vt(() => Gt.addRule({
      column: "dir_under",
      op: "=",
      value: E,
      decision: "exclude",
      note: `screen ${n(se).id} ${n(se).title}`
    }));
    x(R, !1), ie && await je();
  }
  const ze = (E) => Me(Uc(E.p ?? "")), Ke = (E) => Me(E.key);
  async function rt(E) {
    x(R, !0), await vt(() => Gt.deleteRule(E.id)), x(R, !1), await je();
  }
  async function ht(E, ie) {
    x(R, !0), await vt(() => Gt.moveRule(E.id, ie)), x(R, !1), await je();
  }
  async function ct() {
    await vt(async () => {
      x(O, await Gt.facets(), !0);
    });
  }
  async function gt(E, ie) {
    const Oe = await vt(() => Gt.override(E.s, ie));
    return Oe ? (x(y, !0), Ve(), Oe.decision) : E.o ?? null;
  }
  async function Mt(E) {
    if (n(o) !== "grid") return Gt.page(n(d), E);
    const ie = n(Je), Oe = E ? 1e3 : 200, ft = await Ee(Gt.photos({ limit: Oe, ...n(it), ...E || {} }));
    return n(ge).length && ie === n(Je) && x(ge, g1(n(ge), ft.photos.map(ka)), !0), ft;
  }
  const qt = (E) => E.m ?? [{ id: E.id, s: E.s, w: E.w, h: E.h }];
  function Qt(E, ie, Oe, ft = !1) {
    if (n(o) === "grid") {
      if (n(be) && !n(fe)) {
        if (ft && n(Ne) !== null) {
          const St = n(Re)?.itemsBetween(n(Ne), Oe) ?? [];
          x(ge, Ao(n(ge), St.map(ka), !Ht(E)), !0);
        } else
          x(ge, fi(n(ge), ka(E)), !0);
        x(Ne, Oe, !0);
        return;
      }
      Lt(E, ie, Oe);
      return;
    }
    vt(() => Gt.revealOrigin(E.id));
  }
  function Lt(E, ie, Oe) {
    x(
      X,
      {
        name: E.k ?? null,
        frames: qt(E),
        cover: E.id,
        origin: ie && ym(ie),
        prints: ie ? xm(ie) : /* @__PURE__ */ new Map(),
        at: Oe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Ht = (E) => n(ge).some((ie) => ie.key === eo(E));
  function oe(E, ie) {
    $e = {
      from: n(ge),
      adding: E === null || !Ht(E)
    }, ie !== null && x(Ne, ie, !0);
  }
  function Ce(E) {
    x(ge, Ao($e.from, E.map(ka), $e.adding), !0);
  }
  function Ue() {
    $e = null;
  }
  function pt() {
    x(ge, [], !0), x(Ne, null);
  }
  function _e() {
    const E = n(ge);
    pt(), !(E.length < 2) && U("Selection cleared", {
      undo: () => {
        x(be, !0), x(ge, E, !0);
      }
    });
  }
  function Yt(E, ie) {
    x(be, !0), x(ge, fi(n(ge), ka(E)), !0), x(Ne, ie, !0);
  }
  async function Ut(E, ie = !1) {
    const Oe = n(Je), { from: ft, items: St } = await n(Re)?.dayAround(E) ?? { from: E, items: [] };
    !St.length || Oe !== n(Je) || (x(be, !0), x(ge, Ao(n(ge), St.map(ka), ie || !St.every(Ht)), !0), x(Ne, ft, !0));
  }
  function Xt(E, ie) {
    n(be) ? Ut(ie) : E && $n({ day: E }, ie);
  }
  const kn = /* @__PURE__ */ I(() => n(X) !== null && Oo(n(X).at, -1, n(we).count, n(we).exhausted) !== null), In = /* @__PURE__ */ I(() => n(X) !== null && Oo(n(X).at, 1, n(we).count, n(we).exhausted) !== null), Br = 120;
  let dn = !1, $t = 0;
  async function ir(E, ie = !1) {
    const Oe = performance.now();
    if (!n(X) || dn || ie && Oe - $t < Br) return;
    const ft = Oo(n(X).at, E, n(we).count, n(we).exhausted);
    if (ft !== null) {
      $t = Oe, dn = !0;
      try {
        const St = await n(ae)?.walkTo(ft);
        if (!St || !n(X)) return;
        Lt(St.item, St.tile, ft), n(X).still = !0;
      } finally {
        dn = !1;
      }
    }
  }
  It(() => {
    const E = n(X)?.at;
    if (E === void 0 || jn && !n(X).still) return;
    const ie = setTimeout(
      () => {
        for (const Oe of [E + 1, E - 1]) {
          const ft = Oe >= 0 && Oe < n(we).count ? n(ae)?.tileAt(Oe)?.item : null;
          ft && !(jn && ft.m) && (new Image().src = $s(ft.s));
        }
      },
      200
    );
    return () => clearTimeout(ie);
  });
  async function yr() {
    const E = n(X)?.at ?? null;
    x(X, null), await Xr(), E !== null && n(ae)?.focusTile(E);
  }
  function Zr(E) {
    vt(() => Gt.revealPhoto(E.id));
  }
  let xr = /* @__PURE__ */ ne(!1);
  async function pa(E) {
    if (n(xr)) return !1;
    x(xr, !0);
    try {
      return await vt(async () => (await Gt.fixStack(E), !0)) ? (n(
        fe
        // hidden, so it waits until it is shown
      ) && n(Re)?.refresh(), await n(ae)?.refresh(), !0) : !1;
    } finally {
      x(xr, !1);
    }
  }
  async function cr(E, ie) {
    const { frames: Oe, cover: ft, taken: St } = n(X), fn = E === "cover" ? yp(Oe, ie) : E === "remove" ? xp(ie) : kp(Oe, St);
    if (!await pa(fn) || (U(E === "reset" && Oe.length === 1 ? "Put back in its stack" : Qn[E]), !n(X))) return;
    const wn = E === "remove" ? Oe.filter((zn) => zn.id !== ie.id) : Oe, Kt = E === "cover" ? ie : wn.find((zn) => zn.id === ft) ?? wn[0], wt = await n(ae)?.indexOf(Kt.id) ?? -1;
    if (!n(X)) return;
    if (wt < 0) {
      x(X, null);
      return;
    }
    const { item: Pn, tile: ur } = n(ae).tileAt(wt);
    Lt(Pn, ur, wt), n(X).still = !0, n(X).taken = E === "remove" ? [...St, ie.s] : E === "reset" ? [] : St;
  }
  const Qn = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Jr() {
    const [E] = n(ge)[0].ids, { photos: ie } = n(dt);
    if (!await pa(wp(n(ge)))) return;
    pt(), U(`Stacked ${yt(ie)} photos`);
    const Oe = await n(Re)?.indexOf(E) ?? -1;
    Oe >= 0 && n(Re).flash(Oe);
  }
  function qr(E, ie, Oe, ft, St) {
    x(Te, { item: E, tile: ie, at: Oe, x: ft, y: St }, !0);
  }
  function ws() {
    const E = n(Te)?.at ?? null;
    x(Te, null), E !== null && n(ae)?.focusTile(E);
  }
  function Qr({ item: E, tile: ie, at: Oe }) {
    return [
      {
        label: E.m?.length > 1 ? "Open stack" : "Open",
        run: () => Lt(E, ie, Oe)
      },
      ...n(fe) ? [] : [
        {
          label: "Same day",
          run: () => $n({ photo: E.id }, Oe)
        }
      ],
      ...jn ? [] : [{ label: "Show in folder", run: () => Zr(E) }],
      ...n(fe) ? [] : [
        {
          label: Ht(E) ? "Deselect" : "Select",
          run: () => Yt(E, Oe)
        }
      ],
      ...n(be) && !n(fe) && n(F) && n(Se) !== "off" ? [{ label: "Select whole day", run: () => Ut(Oe, !0) }] : []
    ];
  }
  const fo = (E) => Gt.day({ photo: E, ...n(Ye) }).catch(() => null), ma = (E) => location.pathname + (E ? `?day=${E}` : "");
  async function _a(E, ie) {
    const Oe = await vt(() => Gt.day({ ...E, ...n(Ye) }), ie);
    return Oe && !Oe.day && U("That photo has no date, so it is not in any day"), Oe?.day ? Oe : null;
  }
  let Ft = null;
  async function $n(E, ie) {
    const Oe = await _a(E, () => $n(E, ie));
    if (!Oe || n(fe)) return;
    const ft = E.photo ?? null;
    x(X, null), Ft = ie, n(
      Re
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: ft, entered: !0 }, "", ma(Oe.day)), x(fe, { ...Oe, photo: ft }, !0);
  }
  async function An(E) {
    const ie = await _a({ day: E }, () => An(E));
    !ie || !n(fe) || (history.replaceState({ ...history.state, photo: null }, "", ma(ie.day)), x(fe, { ...ie, photo: null }, !0));
  }
  function Hr() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ma(null)), ba();
  }
  async function ba() {
    x(X, null), x(Te, null), n(fe) && (x(fe, null), await Xr(), Ft !== null && n(Re)?.flash(Ft), Ft = null);
  }
  async function Ha() {
    const E = new URLSearchParams(location.search).get("day"), ie = E ? await _a({ day: E }, Ha) : null;
    if (!ie) {
      ba();
      return;
    }
    x(X, null), x(Te, null), x(fe, { ...ie, photo: history.state?.photo ?? null }, !0);
  }
  bn(Ha), It(() => {
    const E = n(fe)?.photo, ie = n(me);
    !E || !ie || en(async () => {
      const Oe = await ie.indexOf(E);
      Oe < 0 || n(fe)?.photo !== E || (await ie.walkTo(Oe), ie.flash(Oe));
    });
  });
  const Ya = (E) => Ee(Gt.photos({ limit: 500, ...n(nt), ...E || {} }));
  async function ys() {
    const { photos: E } = n(dt);
    try {
      await navigator.clipboard.writeText(b1(
        {
          stacking: n(le),
          sort: n(W),
          filters: n(z)
        },
        n(ge)
      )), U(`Copied the ${E === 1 ? "id" : "ids"} of ${yt(E)} ${E === 1 ? "photo" : "photos"}`);
    } catch {
      x(
        C,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function Ua(E) {
    E.key !== "Escape" || n(o) !== "grid" || n(X) || n(Te) || document.querySelector(".popover") || (n(fe) ? Hr() : n(ge).length ? _e() : x(be, !1));
  }
  It(() => {
    document.title = n(fe) ? `${Lr(n(fe).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var kr = R0();
  jt("popstate", cn, Ha), jt("keydown", cn, Ua, !0);
  var Ka = Ze(kr);
  {
    var xs = (E) => {
      var ie = Xn(), Oe = Ze(ie);
      {
        let ft = /* @__PURE__ */ I(() => n(F) ? n(Se) : null), St = /* @__PURE__ */ I(() => !jn && n(le).on && n(ge).length > 1 ? Jr : null), fn = /* @__PURE__ */ I(() => jn ? () => vt(Gt.signOut) : null);
        Bd(Oe, () => n(s), (wn, Kt) => {
          Kt(wn, {
            get facets() {
              return n(O);
            },
            get filters() {
              return n(z);
            },
            get sort() {
              return n(W);
            },
            get dates() {
              return n(ft);
            },
            get stacking() {
              return n(le);
            },
            get total() {
              return n(we).total;
            },
            get tiles() {
              return n(we).tiles;
            },
            get stacked() {
              return n(we).stacked;
            },
            get loading() {
              return n(we).loading;
            },
            get day() {
              return n(fe);
            },
            onday: An,
            onleaveday: Hr,
            get selecting() {
              return n(be);
            },
            get selectedTally() {
              return n(dt);
            },
            onfilter: te,
            onsort: (wt) => x(W, wt, !0),
            get mixes() {
              return n(ee);
            },
            get mix() {
              return n($);
            },
            onmix: (wt) => x($, Ov(wt), !0),
            ondates: (wt) => x(Se, gf(wt), !0),
            onstack: (wt) => x(le, Ni(wt), !0),
            get size() {
              return n(de);
            },
            onzoom: (wt) => x(de, cg(wt), !0),
            onclear: () => x(z, {}, !0),
            onselecting: (wt) => {
              x(be, wt, !0), wt || _e();
            },
            oncopy: ys,
            get onstackthese() {
              return n(St);
            },
            get fixing() {
              return n(xr);
            },
            ondeselect: _e,
            ontriage: () => x(o, "triage"),
            get onsignout() {
              return n(fn);
            }
          });
        });
      }
      k(E, ie);
    };
    Q(Ka, (E) => {
      n(o) === "grid" && E(xs);
    });
  }
  var Wa = m(Ka, 2);
  {
    var ks = (E) => {
      i0(E, {});
    };
    Q(Wa, (E) => {
      r && E(ks);
    });
  }
  var $r = m(Wa, 2);
  let Ga;
  var Xa = h($r);
  {
    var ho = (E) => {
      var ie = m0(), Oe = h(ie), ft = m(Oe, 4);
      _t(ft, 21, () => Ql, nr, (Vt, hn, dr) => {
        var Wt = c0();
        let Cn;
        var er = h(Wt), Sr = h(er), vn = m(er, 1, !0);
        H(() => {
          Cn = Fe(Wt, 1, "nav svelte-1n46o8q", null, Cn, { on: dr === n(l) }), ce(Wt, "aria-current", dr === n(l) ? "page" : void 0), B(Sr, n(hn).id), B(vn, n(hn).title);
        }), Z("click", Wt, () => x(l, dr, !0)), k(Vt, Wt);
      });
      var St = m(ft, 2);
      {
        var fn = (Vt) => {
          var hn = u0(), dr = h(hn);
          H(() => B(dr, n(se).picker)), k(Vt, hn);
        };
        Q(St, (Vt) => {
          n(se).picker && Vt(fn);
        });
      }
      var wn = m(St, 2);
      {
        var Kt = (Vt) => {
          var hn = p0(), dr = Ze(hn);
          {
            var Wt = (vn) => {
              var Sn = v0(), Mn = h(Sn);
              {
                var tr = (hr) => {
                  var vr = d0(), En = Ze(vr), gr = /* @__PURE__ */ I(() => he.bind(null, !0)), Za = m(En, 2), Ja = h(Za);
                  H(() => B(Ja, `in ${n(i) ?? ""}`)), Z("click", En, function(...Qa) {
                    n(gr)?.apply(this, Qa);
                  }), k(hr, vr);
                }, fr = (hr) => {
                  var vr = h0(), En = Ze(vr), gr = h(En), Za = m(En, 2);
                  {
                    var Ja = (Qa) => {
                      var iu = f0();
                      k(Qa, iu);
                    };
                    Q(Za, (Qa) => {
                      n(c)[0]?.scope === "whole inventory" && Qa(Ja);
                    });
                  }
                  H(() => B(gr, n(se).relive)), Z("click", En, () => Be(!0)), k(hr, vr);
                };
                Q(Mn, (hr) => {
                  n(se).drill && n(i) ? hr(tr) : hr(fr, -1);
                });
              }
              k(vn, Sn);
            };
            Q(dr, (vn) => {
              (n(se).drill && n(i) || n(se).relive) && vn(Wt);
            });
          }
          var Cn = m(dr, 2);
          {
            var er = (vn) => {
              var Sn = g0();
              k(vn, Sn);
            };
            Q(Cn, (vn) => {
              n(T) && vn(er);
            });
          }
          var Sr = m(Cn, 2);
          {
            let vn = /* @__PURE__ */ I(() => n(g)?.rules ?? []);
            Dm(Sr, {
              get rows() {
                return n(c);
              },
              get screen() {
                return n(se);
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
              onpick: ye,
              oncheck: ve
            });
          }
          k(Vt, hn);
        };
        Q(wn, (Vt) => {
          n(Le) && Vt(Kt);
        });
      }
      var wt = m(wn, 2);
      {
        var Pn = (Vt) => {
          $m(Vt, {
            get root() {
              return Ia;
            },
            get version() {
              return n(q);
            },
            get excludedDirs() {
              return n(Qe);
            },
            get picked() {
              return n(u);
            },
            get busy() {
              return n(R);
            },
            onload: (hn) => vt(() => Gt.tree(hn)),
            onpick: ye,
            onexclude: Ke
          });
        };
        Q(wt, (Vt) => {
          n(se).tree && Vt(Pn);
        });
      }
      var ur = m(wt, 2);
      {
        let Vt = /* @__PURE__ */ I(() => n(g)?.rules ?? []), hn = /* @__PURE__ */ I(() => n(g)?.unmatched ?? null);
        v1(ur, {
          get rules() {
            return n(Vt);
          },
          get unmatched() {
            return n(hn);
          },
          get busy() {
            return n(R);
          },
          ondelete: rt,
          onmove: ht
        });
      }
      var zn = m(ur, 2);
      s1(zn, { oncomplete: ct }), Z("click", Oe, () => x(o, "grid")), k(E, ie);
    };
    Q(Xa, (E) => {
      n(o) === "triage" && E(ho);
    });
  }
  var Ss = m(Xa, 2), Va = h(Ss);
  {
    var b = (E) => {
      var ie = k0(), Oe = Ze(ie), ft = h(Oe), St = m(Oe, 2), fn = h(St), wn = m(St, 2);
      gv(wn, {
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
          return n(y);
        },
        get busy() {
          return n(S);
        },
        onfiles: ot
      });
      var Kt = m(wn, 2);
      {
        var wt = (Wt) => {
          Xp(Wt, {});
        };
        Q(Kt, (Wt) => {
          n(se).name === "dimensions" && Wt(wt);
        });
      }
      var Pn = m(Kt, 2);
      {
        var ur = (Wt) => {
          var Cn = _0(), er = h(Cn), Sr = h(er), vn = m(er, 2), Sn = h(vn);
          {
            var Mn = (En) => {
              var gr = un("Already excluded.");
              k(En, gr);
            }, tr = (En) => {
              var gr = un();
              H(
                (Za, Ja) => B(gr, `Saves ${Za ?? ""} exclude ${n(lt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Ja ?? ""}`),
                [
                  () => yt(n(lt).length),
                  () => n(lt).length < n(v).size ? ` ${yt(n(v).size - n(lt).length)} already excluded.` : ""
                ]
              ), k(En, gr);
            };
            Q(Sn, (En) => {
              n(lt).length ? En(tr, -1) : En(Mn);
            });
          }
          var fr = m(vn, 2), hr = h(fr), vr = m(fr, 2);
          H(
            (En, gr) => {
              B(Sr, `${En ?? ""} ticked`), fr.disabled = n(R) || !n(lt).length, B(hr, gr), vr.disabled = n(R);
            },
            [
              () => yt(n(v).size),
              () => n(R) ? "Saving…" : `Exclude ${yt(n(lt).length)}`
            ]
          ), Z("click", fr, De), Z("click", vr, pe), k(Wt, Cn);
        };
        Q(Pn, (Wt) => {
          n(v).size && Wt(ur);
        });
      }
      var zn = m(Pn, 2);
      {
        let Wt = /* @__PURE__ */ I(() => n(w) === n(d) ? n(g) : null);
        c1(zn, {
          get candidate() {
            return n(d);
          },
          get screen() {
            return n(se);
          },
          get saving() {
            return n(R);
          },
          get counts() {
            return n(Wt);
          },
          get busy() {
            return n(S);
          },
          onedit: G,
          onconfirm: et,
          onclear: he
        });
      }
      var Vt = m(zn, 2);
      {
        var hn = (Wt) => {
          var Cn = b0(), er = h(Cn), Sr = h(er);
          {
            var vn = (Mn) => {
              var tr = un("No kept files match.");
              k(Mn, tr);
            }, Sn = (Mn) => {
              var tr = un();
              H((fr) => B(tr, `${fr ?? ""} files${n(D).loading ? " · loading…" : ""}`), [() => yt(n(D).total ?? n(D).count)]), k(Mn, tr);
            };
            Q(Sr, (Mn) => {
              n(D).exhausted && !n(D).count ? Mn(vn) : Mn(Sn, -1);
            });
          }
          k(Wt, Cn);
        }, dr = (Wt) => {
          var Cn = x0(), er = h(Cn);
          {
            var Sr = (Sn) => {
              var Mn = w0();
              k(Sn, Mn);
            }, vn = (Sn) => {
              var Mn = y0(), tr = Ze(Mn), fr = h(tr), hr = m(tr, 2), vr = h(hr);
              H(() => {
                B(fr, `${n(se).prompt ?? ""} on the left`), B(vr, `Its files appear here${n(se).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), k(Sn, Mn);
            };
            Q(er, (Sn) => {
              n(se).sheet === !1 ? Sn(Sr) : Sn(vn, -1);
            });
          }
          k(Wt, Cn);
        };
        Q(Vt, (Wt) => {
          n(Pe) ? Wt(hn) : Wt(dr, -1);
        });
      }
      H(() => {
        B(ft, n(se).title), B(fn, n(se).blurb);
      }), k(E, ie);
    };
    Q(Va, (E) => {
      n(o) === "triage" && E(b);
    });
  }
  var M = m(Va, 2);
  {
    var P = (E) => {
      var ie = Xn(), Oe = Ze(ie);
      Uo(Oe, () => n(o), (ft) => {
        {
          let St = /* @__PURE__ */ I(() => n(o) === "grid" ? n(mt) : ""), fn = /* @__PURE__ */ I(() => n(o) === "grid" ? null : n(g)?.page_paths ?? null), wn = /* @__PURE__ */ I(() => n(o) === "triage"), Kt = /* @__PURE__ */ I(() => n(o) === "grid" && n(be)), wt = /* @__PURE__ */ I(() => n(o) === "grid" ? n(at) : "plain"), Pn = /* @__PURE__ */ I(() => n(o) === "grid" ? n(de) : void 0), ur = /* @__PURE__ */ I(() => !n(fe)), zn = /* @__PURE__ */ I(() => n(o) === "grid" && n(F) ? n(W) : null), Vt = /* @__PURE__ */ I(() => n(o) === "grid" ? qr : null);
          xn(
            Oi(ft, {
              get key() {
                return n(He);
              },
              get grouped() {
                return n(St);
              },
              fetchPage: Mt,
              get total() {
                return n(fn);
              },
              get triage() {
                return n(wn);
              },
              get excludedDirs() {
                return n(Qe);
              },
              get selecting() {
                return n(Kt);
              },
              get selectedKeys() {
                return n(st);
              },
              get look() {
                return n(wt);
              },
              get tall() {
                return n(Pn);
              },
              get active() {
                return n(ur);
              },
              get dated() {
                return n(zn);
              },
              get dates() {
                return n(Se);
              },
              onDay: Xt,
              get onMenu() {
                return n(Vt);
              },
              onActivate: Qt,
              onOverride: gt,
              onExcludeFolder: ze,
              onSweepStart: oe,
              onSweepMove: Ce,
              onSweepEnd: Ue,
              onState: (hn) => x(D, { ...n(D), ...Ie(hn) }, !0)
            }),
            (hn) => x(Re, hn, !0),
            () => n(Re)
          );
        }
      }), k(E, ie);
    };
    Q(M, (E) => {
      (n(Pe) || n(o) === "grid") && E(P);
    });
  }
  var N = m(M, 2);
  {
    var K = (E) => {
      var ie = A0(), Oe = h(ie);
      {
        var ft = (Kt) => {
          var wt = S0(), Pn = m(Ze(wt), 2);
          Z("click", Pn, Hr), k(Kt, wt);
        }, St = (Kt) => {
          var wt = M0(), Pn = m(Ze(wt), 2);
          Z("click", Pn, () => x(z, {}, !0)), k(Kt, wt);
        }, fn = /* @__PURE__ */ I(() => Object.values(n(z)).some((Kt) => Kt.length)), wn = (Kt) => {
          var wt = T0(), Pn = m(Ze(wt), 2);
          {
            var ur = (zn) => {
              var Vt = E0();
              Z("click", Vt, () => location.assign("/add")), k(zn, Vt);
            };
            Q(Pn, (zn) => {
              jn || zn(ur);
            });
          }
          k(Kt, wt);
        };
        Q(Oe, (Kt) => {
          n(fe) ? Kt(ft) : n(fn) ? Kt(St, 1) : Kt(wn, -1);
        });
      }
      k(E, ie);
    };
    Q(N, (E) => {
      n(o) === "grid" && n(we).total === 0 && !n(we).loading && E(K);
    });
  }
  var ue = m(N, 2);
  {
    var xe = (E) => {
      {
        let ie = /* @__PURE__ */ I(() => JSON.stringify(n(qe)));
        xn(
          Oi(E, {
            get key() {
              return n(ie);
            },
            get grouped() {
              return n(mt);
            },
            fetchPage: Ya,
            get look() {
              return n(at);
            },
            get tall() {
              return n(de);
            },
            onMenu: qr,
            onActivate: Qt,
            onState: (Oe) => x(ke, { ...n(ke), ...Ie(Oe) }, !0)
          }),
          (Oe) => x(me, Oe, !0),
          () => n(me)
        );
      }
    };
    Q(ue, (E) => {
      n(fe) && E(xe);
    });
  }
  var Xe = m($r, 2);
  {
    var tt = (E) => {
      {
        let ie = /* @__PURE__ */ I(() => jn ? null : n(X).name), Oe = /* @__PURE__ */ I(() => n(fe) ? null : (St) => $n({ photo: St }, n(X).at)), ft = /* @__PURE__ */ I(() => jn ? null : Zr);
        Yp(E, {
          get frames() {
            return n(X).frames;
          },
          get cover() {
            return n(X).cover;
          },
          get origin() {
            return n(X).origin;
          },
          get prints() {
            return n(X).prints;
          },
          get name() {
            return n(ie);
          },
          get still() {
            return n(X).still;
          },
          get fixing() {
            return n(xr);
          },
          onfix: cr,
          caption: fo,
          get onsameday() {
            return n(Oe);
          },
          get back() {
            return n(kn);
          },
          get forward() {
            return n(In);
          },
          onstep: ir,
          get onreveal() {
            return n(ft);
          },
          onclose: yr
        });
      }
    };
    Q(Xe, (E) => {
      n(X) && E(tt);
    });
  }
  var ut = m(Xe, 2);
  {
    var zt = (E) => {
      {
        let ie = /* @__PURE__ */ I(() => Qr(n(Te)));
        Nc(E, {
          get x() {
            return n(Te).x;
          },
          get y() {
            return n(Te).y;
          },
          get items() {
            return n(ie);
          },
          onclose: ws
        });
      }
    };
    Q(ut, (E) => {
      n(Te) && E(zt);
    });
  }
  var Bt = m(ut, 2);
  let Rn;
  var Dn = h(Bt);
  {
    var Ct = (E) => {
      {
        let ie = /* @__PURE__ */ I(() => n(C)?.text), Oe = /* @__PURE__ */ I(() => n(C)?.retries.size ? { label: "Try again", run: Tt } : null);
        Di(E, {
          error: !0,
          get text() {
            return n(ie);
          },
          get action() {
            return n(Oe);
          },
          onclose: () => x(C, null)
        });
      }
    };
    Q(Dn, (E) => {
      n(C) && E(Ct);
    });
  }
  var mn = m(Dn, 2);
  {
    var Ms = (E) => {
      var ie = Xn(), Oe = Ze(ie);
      Uo(Oe, () => n(Y), (ft) => {
        {
          let St = /* @__PURE__ */ I(() => n(Y)?.text), fn = /* @__PURE__ */ I(() => n(Y)?.undo ? { label: "Undo", run: n(Y).undo } : null);
          Di(ft, {
            get text() {
              return n(St);
            },
            get action() {
              return n(fn);
            },
            onclose: () => x(Y, null)
          });
        }
      }), k(E, ie);
    };
    Q(mn, (E) => {
      n(Y) && E(Ms);
    });
  }
  H(() => {
    Ga = Fe($r, 1, "shell", null, Ga, { bare: n(o) === "grid" }), Rn = Fe(Bt, 1, "status", null, Rn, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(X) || n(be) && !n(fe))
    });
  }), k(e, kr), Pt();
}
Nt(["click"]);
ih();
_l();
Od(location.pathname === "/add" ? ov : P0, { target: document.getElementById("app") });
