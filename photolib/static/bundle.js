var no = Array.isArray, cu = Array.prototype.indexOf, js = Array.prototype.includes, ro = Array.from, uu = Object.defineProperty, Aa = Object.getOwnPropertyDescriptor, du = Object.getOwnPropertyDescriptors, Fi = Object.prototype, fu = Array.prototype, sl = Object.getPrototypeOf, Al = Object.isExtensible;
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
const pn = 2, Ca = 4, ao = 8, Bi = 1 << 24, Gn = 16, Zn = 32, Ir = 64, Lo = 128, Vn = 512, on = 1024, ln = 2048, or = 4096, Tn = 8192, Bn = 16384, ga = 32768, No = 1 << 25, Dr = 65536, Bs = 1 << 17, gu = 1 << 18, ja = 1 << 19, pu = 1 << 20, mr = 1 << 25, ha = 65536, qs = 1 << 21, Ra = 1 << 22, Wr = 1 << 23, ca = Symbol("$state"), mu = Symbol("legacy props"), _u = Symbol(""), qi = Symbol("attributes"), Io = Symbol("class"), Do = Symbol("style"), Fo = Symbol("text"), Cs = Symbol("form reset"), vs = new class extends Error {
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
function zu() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Pu = 1, Cu = 2, Yi = 4, Ou = 8, Lu = 16, Nu = 1, Iu = 4, Du = 8, Fu = 16, ju = 1, Bu = 2, qu = 4, Ui = 1, Hu = 2, sn = Symbol("uninitialized"), Yu = "http://www.w3.org/1999/xhtml";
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
function Oa(e) {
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
function zt(e) {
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
  if ((t.f & ga) === 0 && (t.f & Ca) === 0)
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
let zl = !1;
function Qu() {
  zl || (zl = !0, document.addEventListener(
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
var td = Dr | ja;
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
    kt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = qa(() => {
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
      r = !0, a && zu(), this.#i !== null && da(this.#i, () => {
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
    br(this.#a), Jn(this.#a), Oa(this.#a.ctx);
    try {
      return Gr.ensure(), t();
    } catch (o) {
      return Vi(o), null;
    } finally {
      br(r), Jn(a), Oa(s);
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
      this.#u = !1, this.#d && La(this.#d, this.#g);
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
      } catch (_) {
        Kr(_, i);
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
    br(e), Jn(t), Oa(r), o && (e.f & Bn) === 0 && (a?.activate(), a?.apply());
  };
}
function Hs(e = !0) {
  br(null), Jn(null), Oa(null), e && xt?.deactivate();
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
  return kt !== null && (kt.f |= ja), {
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
    const f = (g, _ = void 0) => {
      v?.(), i.delete(u), _ !== rs && (d.activate(), _ ? (o.f |= Wr, La(o, _)) : ((o.f & Wr) !== 0 && (o.f ^= Wr), La(o, g)), d.deactivate());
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
      t.teardown && t.fn !== null && Na(t);
}
let vo = null, ya = null, xt = null, jo = null, ar = null, Bo = null, is = !1, go = !1, Ea = null, Ls = null;
var Pl = 0;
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
    ya === null ? vo = ya = this : (ya.#t = this, this.#n = ya), ya = this;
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
    this.#e = !0, Pl++ > 1e3 && (this.#v(), dd());
    for (const c of this.#c)
      this.#u.delete(c), Jt(c, ln), this.schedule(c);
    for (const c of this.#u)
      Jt(c, or), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = Ea = [], a = [], s = Ls = [];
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
    if (Ea = null, Ls = null, this.#_()) {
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
        l ? s.f ^= on : (o & Ca) !== 0 ? r.push(s) : _s(s) && ((o & Gn) !== 0 && this.#u.add(s), Na(s));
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
            o & (Ra | Gn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Jt(l, ln), this.schedule(l));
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
      Pl = 0, Bo = null, Ea = null, Ls = null, go = !1, xt = null, ar = null, ua.clear();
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
      for (const [f, [g, _]] of this.current) {
        if (v.current.has(f)) {
          var a = (
            /** @type {[any, boolean]} */
            v.current.get(f)[0]
          );
          if (t && g !== a)
            v.current.set(f, [g, _]);
          else
            continue;
        }
        r.push(f);
      }
      if (t)
        for (const [f, g] of this.async_deriveds) {
          const _ = v.async_deriveds.get(f);
          _ && g.promise.then(_.resolve).catch(_.reject);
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
                (g.f & (Gn | Ra)) !== 0 ? v.schedule(g) : v.#h([g]);
              });
          v.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            rc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...v.current].filter(([f, g]) => {
            const _ = this.current.get(f);
            return _ ? _[0] !== g[0] || _[1] !== g[1] : !0;
          }).map(([f]) => f);
          if (u.length > 0)
            for (const f of this.#g)
              (f.f & (Bn | Tn | Bs)) === 0 && cl(f, u, i) && ((f.f & (Ra | Gn)) !== 0 ? (Jt(f, ln), v.schedule(f)) : v.#c.add(f));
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
    if (Bo = t, t.b?.is_pending && (t.f & (Ca | ao | Bi)) !== 0 && (t.f & ga) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (Ea !== null && r === kt && (Et === null || (Et.f & pn) === 0))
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
      t === null ? vo = r : t.#t = r, r === null ? ya = t : r.#n = t, this.linked = !1;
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
      if ((a.f & (Bn | Tn)) === 0 && _s(a) && (Tr = /* @__PURE__ */ new Set(), Na(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && vc(a), Tr?.size > 0)) {
        ua.clear();
        for (const s of Tr) {
          if ((s.f & (Bn | Tn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            Tr.has(l) && (Tr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Bn | Tn)) === 0 && Na(c);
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
      ) : (o & (Ra | Gn)) !== 0 && (o & ln) === 0 && cl(s, t, a) && (Jt(s, ln), ul(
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
  (!sr || (Et.f & Bs) !== 0) && Gi() && (Et.f & (pn | Gn | Ra | Bs)) !== 0 && (_r === null || !_r.has(e)) && Ru();
  let a = r ? Ot(t) : t;
  return La(e, a, Ls);
}
function La(e, t, r = null) {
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
    t && Na(e);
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
        if (d === void 0 && (!v || Aa(i, c)?.writable) && (d = l(() => {
          var g = Ot(v ? i[c] : sn), _ = /* @__PURE__ */ ne(g);
          return _;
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
        if (u !== void 0 || kt !== null && (!d || Aa(i, c)?.writable)) {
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
            var _ = r.get(g + "");
            _ !== void 0 ? x(_, sn) : g in i && (_ = l(() => /* @__PURE__ */ ne(sn)), r.set(g + "", _));
          }
        if (v === void 0)
          (!f || Aa(i, c)?.writable) && (v = l(() => /* @__PURE__ */ ne(void 0)), x(v, Ot(u)), r.set(c, v));
        else {
          f = v.v !== sn;
          var w = l(() => Ot(u));
          x(v, w);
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
    cc = Aa(t, "firstChild").get, uc = Aa(t, "nextSibling").get, Al(e) && (e[Io] = void 0, e[qi] = null, e[Do] = void 0, e.__e = void 0), Al(r) && (r[Fo] = void 0);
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
  if ((e & Ca) !== 0)
    Ea !== null ? Ea.push(a) : Gr.ensure().schedule(a);
  else if (t !== null) {
    try {
      Na(a);
    } catch (l) {
      throw Ln(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & ja) === 0 && (s = s.first, (e & Gn) !== 0 && (e & Dr) !== 0 && s !== null && (s.f |= Dr));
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
  return jr(Ca | pu, e);
}
function yd(e) {
  Gr.ensure();
  const t = jr(Ir | ja, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? da(t, () => {
      Ln(t), a(void 0);
    }) : (Ln(t), a(void 0));
  });
}
function Ba(e) {
  return jr(Ca, e);
}
function xd(e) {
  return jr(Ra | ja, e);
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
function qa(e, t = 0) {
  var r = jr(Gn | t, e);
  return r;
}
function Kn(e) {
  return jr(Zn | ja, e);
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
  null, Fn = 0, Yn = null, Et = (u & (Zn | Ir)) === 0 ? e : null, _r = null, Oa(e.ctx), sr = !1, fa = ++la, e.ac !== null && (wr(() => {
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
      var _;
      if (g || fs(e, Fn), f !== null && Fn > 0)
        for (f.length = Fn + On.length, _ = 0; _ < On.length; _++)
          f[Fn + _] = On[_];
      else
        e.deps = f = On;
      if (dl() && (e.f & Vn) !== 0)
        for (_ = Fn; _ < f.length; _++)
          (f[_].reactions ??= []).push(e);
    } else !g && f !== null && Fn < f.length && (fs(e, Fn), f.length = Fn);
    if (Gi() && Yn !== null && !sr && f !== null && (e.f & (pn | or | ln)) === 0)
      for (_ = 0; _ < /** @type {Source[]} */
      Yn.length; _++)
        wc(
          Yn[_],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (la++, s.deps !== null)
        for (let w = 0; w < r; w += 1)
          s.deps[w].rv = la;
      if (t !== null)
        for (const w of t)
          w.rv = la;
      Yn !== null && (a === null ? a = Yn : a.push(.../** @type {Source[]} */
      Yn));
    }
    return (e.f & Wr) !== 0 && (e.f ^= Wr), v;
  } catch (w) {
    return Vi(w);
  } finally {
    e.f ^= qs, On = t, Fn = r, Yn = a, Et = s, _r = o, Oa(l), sr = i, fa = c;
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
function Na(e) {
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
          var _ = o[as]?.[a];
          _ != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && _.call(o, e);
        } catch (w) {
          f ? g.push(w) : f = w;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (f) {
        for (let w of g)
          queueMicrotask(() => {
            throw w;
          });
        throw f;
      }
    } finally {
      e[as] = t, delete e.currentTarget, Jn(d), br(v);
    }
  }
}
const zd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Pd(e) {
  return (
    /** @type {string} */
    zd?.createHTML(e) ?? e
  );
}
function Ec(e) {
  var t = _d("template");
  return t.innerHTML = Pd(e.replaceAll("<!>", "<!---->")), t.content;
}
function Ia(e, t) {
  var r = (
    /** @type {Effect} */
    kt
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function T(e, t) {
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
      Ia(i, c);
    } else
      Ia(l, l);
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
      Ia(d, v);
    } else
      Ia(u, u);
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
    return Ia(t, t), t;
  }
}
function Xn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = Or();
  return e.append(t, r), Ia(t, r), e;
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
        var _ = (
          /** @type {ComponentContext} */
          _n
        );
        o && (_.c = o), s && (a.$$events = s), Yo = l, c = e(g, a) || {}, Yo = !0, zt();
      },
      i
    );
    var v = /* @__PURE__ */ new Set(), f = (g) => {
      for (var _ = 0; _ < g.length; _++) {
        var w = g[_];
        if (!v.has(w)) {
          v.add(w);
          var p = Ad(w);
          for (const R of [t, document]) {
            var y = Ts.get(R);
            y === void 0 && (y = /* @__PURE__ */ new Map(), Ts.set(R, y));
            var S = y.get(w);
            S === void 0 ? (R.addEventListener(w, Ho, { passive: p }), y.set(w, 1)) : y.set(w, S + 1);
          }
        }
      }
    };
    return f(ro(Sc)), qo.add(f), () => {
      for (var g of v)
        for (const p of [t, document]) {
          var _ = (
            /** @type {Map<string, number>} */
            Ts.get(p)
          ), w = (
            /** @type {number} */
            _.get(g)
          );
          --w == 0 ? (p.removeEventListener(g, Ho), _.delete(g), _.size === 0 && Ts.delete(p)) : _.set(g, w);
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
  qa(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Id = Symbol("NaN");
function Uo(e, t, r) {
  var a = new oo(e);
  qa(() => {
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
  }), f, g = /* @__PURE__ */ new Map(), _ = !0;
  function w(R) {
    (S.effect.f & Bn) === 0 && (S.pending.delete(R), S.fallback = d, Fd(S, f, l, t, a), d !== null && (f.length === 0 ? (d.f & mr) === 0 ? Us(d) : (d.f ^= mr, ss(d, null, l)) : da(d, () => {
      d = null;
    })));
  }
  function p(R) {
    S.pending.delete(R);
  }
  var y = qa(() => {
    f = /** @type {V[]} */
    n(v);
    for (var R = f.length, A = /* @__PURE__ */ new Set(), D = (
      /** @type {Batch} */
      xt
    ), C = dc(), U = 0; U < R; U += 1) {
      var q = f[U], O = a(q, U), P = _ ? null : i.get(O);
      P ? (P.v && La(P.v, q), P.i && La(P.i, U), C && D.unskip_effect(P.e)) : (P = jd(
        i,
        _ ? l : Dl ??= Or(),
        q,
        O,
        U,
        s,
        t,
        r
      ), _ || (P.e.f |= mr), i.set(O, P)), A.add(O);
    }
    if (R === 0 && o && !d && (_ ? d = Kn(() => o(l)) : (d = Kn(() => o(Dl ??= Or())), d.f |= mr)), R > A.size && yu(), !_)
      if (g.set(D, A), C) {
        for (const [W, F] of i)
          A.has(W) || D.skip_effect(F.e);
        D.oncommit(w), D.ondiscard(p);
      } else
        w(D);
    n(v);
  }), S = { effect: y, items: i, pending: g, outrogroups: null, fallback: d };
  _ = !1;
}
function $a(e) {
  for (; e !== null && (e.f & Zn) === 0; )
    e = e.next;
  return e;
}
function Fd(e, t, r, a, s) {
  var o = (a & Ou) !== 0, l = t.length, i = e.items, c = $a(e.effect.first), u, d = null, v, f = [], g = [], _, w, p, y;
  if (o)
    for (y = 0; y < l; y += 1)
      _ = t[y], w = s(_, y), p = /** @type {EachItem} */
      i.get(w).e, (p.f & mr) === 0 && (p.nodes?.a?.measure(), (v ??= /* @__PURE__ */ new Set()).add(p));
  for (y = 0; y < l; y += 1) {
    if (_ = t[y], w = s(_, y), p = /** @type {EachItem} */
    i.get(w).e, e.outrogroups !== null)
      for (const P of e.outrogroups)
        P.pending.delete(p), P.done.delete(p);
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
          var R = g[0], A;
          d = R.prev;
          var D = f[0], C = f[f.length - 1];
          for (A = 0; A < f.length; A += 1)
            ss(f[A], R, r);
          for (A = 0; A < g.length; A += 1)
            u.delete(g[A]);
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
    for (const P of e.outrogroups)
      P.pending.size === 0 && (Ko(e, ro(P.done)), e.outrogroups?.delete(P));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var U = [];
    if (u !== void 0)
      for (p of u)
        (p.f & Tn) === 0 && U.push(p);
    for (; c !== null; )
      (c.f & Tn) === 0 && c !== e.fallback && U.push(c), c = $a(c.next);
    var q = U.length;
    if (q > 0) {
      var O = (a & Yi) !== 0 && l === 0 ? r : null;
      if (o) {
        for (y = 0; y < q; y += 1)
          U[y].nodes?.a?.measure();
        for (y = 0; y < q; y += 1)
          U[y].nodes?.a?.fix();
      }
      Dd(e, U, O);
    }
  }
  o && rr(() => {
    if (v !== void 0)
      for (p of v)
        p.nodes?.a?.apply();
  });
}
function jd(e, t, r, a, s, o, l, i) {
  var c = (l & Pu) !== 0 ? (l & Lu) === 0 ? /* @__PURE__ */ fd(r, !1, !1) : va(r) : null, u = (l & Cu) !== 0 ? va(s) : null;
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
  qa(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Dr);
}
function Bd(e, t, r) {
  var a = new oo(e);
  qa(() => {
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
            var _ = `translate(${o.left - g.left}px, ${o.top - g.top}px)`;
            f.transform = f.transform ? `${f.transform} ${_}` : _;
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
  function _() {
    return wr(() => u ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var w = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        g?.abort(), g?.reset?.();
        return;
      }
      o || f?.abort(), f = Ks(
        t,
        _(),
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
        _(),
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
  if ((p.nodes.t ??= []).push(w), s && Yo) {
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
    y && Ba(() => {
      en(() => w.in());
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
    var _ = Fl(d(0, 1));
    g.push(_, _);
  }
  var w = () => 1 - a, p = e.animate(g, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var y = r?.t() ?? 1 - a;
    r?.abort();
    var S = a - y, R = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), A = [];
    if (R > 0) {
      var D = !1;
      if (d)
        for (var C = Math.ceil(R / 16.666666666666668), U = 0; U <= C; U += 1) {
          var q = y + S * f(U / C), O = Fl(d(q, 1 - q));
          A.push(O), D ||= O.overflow === "hidden";
        }
      D && (e.style.overflow = "hidden"), w = () => {
        var P = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return y + S * f(P / R);
      }, v && Hd(() => {
        if (p.playState !== "running") return !1;
        var P = w();
        return v(P, 1 - P), !0;
      });
    }
    p = e.animate(A, { duration: R, fill: "forwards" }), p.onfinish = () => {
      w = () => a, v?.(a, 1 - a), o();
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
    t: () => w()
  };
}
function nn(e, t, r) {
  Ba(() => {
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
function zr(e, t) {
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
  Ba(() => (en(() => r(e[t])), a));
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
  return Ba(() => {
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
  }), Ba(s), ms(() => {
    removeEventListener("scroll", s);
  });
}
function zc(e, t) {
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
    v = Aa(e, t)?.set ?? (f && t in e ? (A) => e[t] = A : void 0);
  }
  var g, _ = !1;
  o ? [g, _] = Ju(() => (
    /** @type {V} */
    e[t]
  )) : g = /** @type {V} */
  e[t], g === void 0 && a !== void 0 && (g = d(), v && (Eu(), v(g)));
  var w;
  if (w = () => {
    var A = (
      /** @type {V} */
      e[t]
    );
    return A === void 0 ? d() : (c = !0, A);
  }, (r & Iu) === 0)
    return w;
  if (v) {
    var p = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(A, D) {
        return arguments.length > 0 ? ((!D || p || _) && v(D ? w() : A), A) : w();
      })
    );
  }
  var y = !1, S = ((r & Nu) !== 0 ? ds : gs)(() => (y = !1, w()));
  o && n(S);
  var R = (
    /** @type {Effect} */
    kt
  );
  return (
    /** @type {() => V} */
    (function(A, D) {
      if (arguments.length > 0) {
        const C = D ? n(S) : o ? Ot(A) : A;
        return x(S, C), y = !0, i !== void 0 && (i = C), A;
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
function Pc(e, t) {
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
}, Pr = {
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
  { dark: "sheet", light: "sheetLight", base: Pr },
  { dark: "control", light: "controlLight", base: Pr },
  { dark: "ink", light: "inkLight", base: Pr },
  { dark: "tally", light: "tallyLight", base: Pr },
  { dark: "tallyInk", light: "tallyInkLight", base: Pr }
], Jo = /* @__PURE__ */ new Set();
let Wn = { ...Pr };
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
  for (const [a, s] of Object.entries(Pr))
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
    const _ = g / u * (Math.PI / 2);
    d.push([l * Math.cos(_) ** (2 / a), l * Math.sin(_) ** (2 / a)]);
  }
  const v = [], f = (g, _, w, p) => {
    let y = Math.atan2(g, -_);
    y < 0 && (y += Math.PI * 2);
    let S = Math.atan2(p, w);
    S < 0 && (S += Math.PI * 2);
    const R = Zt(Gl(S, r), 3);
    v.push(`rgba(255, 255, 255, ${R}) ${Zt(y / (Math.PI * 2) * 100, 2)}%`);
  };
  f(0, -o, 0, 1);
  for (const [g, _, w] of Sf)
    for (let p = 0; p <= u; p++) {
      const [y, S] = d[w ? u - p : p];
      f(g * (i + y), _ * (c + S), g * y ** (a - 1), -_ * S ** (a - 1));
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
    const g = 1 - f / d, _ = Math.asin(gn(g * g, 0, 1)), w = Math.asin(gn(Math.sin(_) / c, 0, 1));
    v[f] = Math.tan(_ - w) * i;
  }
  return (f, g) => {
    const _ = Math.max(-u(f, g), Tf);
    if (_ >= i) return null;
    const w = v[Math.round(_ / i * d)];
    if (w === 0) return null;
    const p = 0.75, y = u(f + p, g) - u(f - p, g), S = u(f, g + p) - u(f, g - p), R = Math.hypot(y, S);
    if (R === 0) return null;
    const A = -w / R;
    return { dx: y * A, dy: S * A };
  };
}
function Rf(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, v = new Float32Array(d), f = new Float32Array(d);
  let g = 0;
  for (let w = 0; w < o; w++)
    for (let p = 0; p < s; p++) {
      const y = a((p + 0.5) / r, (w + 0.5) / r);
      if (!y) continue;
      const S = w * s + p;
      v[S] = y.dx, f[S] = y.dy;
      const R = Math.hypot(y.dx, y.dy);
      R > g && (g = R);
    }
  const _ = g > 0 ? 127 / g : 0;
  for (let w = 0; w < d; w++) {
    const p = w * 4;
    u[p] = 128 + gn(Math.round(v[w] * _), -127, 127), u[p + 1] = 128 + gn(Math.round(f[w] * _), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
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
const zf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let xa = null, Pf = 0;
function Cf() {
  if (xa) return xa;
  const e = document.createElementNS(Zo, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), xa = document.createElementNS(Zo, "defs"), e.appendChild(xa), document.body.appendChild(e), xa.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${zf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, xa;
}
function rn(e) {
  const t = `glass-refract-${++Pf}`, r = document.createElementNS(Zo, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Cf().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  function v() {
    e.style.setProperty("--glass-pre", Wn.blurEdge ? "" : d), e.style.setProperty("--glass-post", Wn.blurEdge ? d : "");
  }
  function f() {
    const A = getComputedStyle(e), D = A.borderTopLeftRadius, C = Number.parseFloat(A.getPropertyValue("--glass-roundness"));
    return {
      ...Wn,
      shapeRadius: D.endsWith("px") ? Number.parseFloat(D) : Wn.shapeRadius,
      shapeRoundness: C ? 2 ** C : Wn.shapeRoundness
    };
  }
  function g() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", Mf(a, s, f()));
  }
  function _() {
    if (a < 2 || s < 2) return;
    const A = f(), D = Rf(a, s, o, Af(a, s, A)), C = A.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${D.url}" result="map"/>` + xo(D.scale * (1 + C), yo[0], "r") + xo(D.scale, yo[1], "g") + xo(D.scale * (1 - C), yo[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, d = `url(#${r.id})`, v();
    const U = getComputedStyle(e).backdropFilter.includes("url(");
    U || (d = "", v()), e.classList.toggle("bends", U), u = c.map((q) => Wn[q]).join(" ");
  }
  function w() {
    i || (i = requestAnimationFrame(() => {
      i = 0, _();
    }));
  }
  const p = new ResizeObserver(([A]) => {
    const D = A.borderBoxSize?.[0], C = D ? { w: Math.round(D.inlineSize), h: Math.round(D.blockSize) } : { w: Math.round(A.contentRect.width), h: Math.round(A.contentRect.height) };
    C.w === a && C.h === s || (a = C.w, s = C.h, g(), w());
  });
  p.observe(e);
  let y = null;
  function S() {
    y?.removeEventListener("change", S), o = devicePixelRatio, y = matchMedia(`(resolution: ${o}dppx)`), y.addEventListener("change", S), w();
  }
  S();
  const R = yf(() => {
    g(), c.map((A) => Wn[A]).join(" ") !== u ? w() : v();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), R(), p.disconnect(), y.removeEventListener("change", S), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Of = /* @__PURE__ */ T('<h2 class="svelte-6fjrsh"> </h2>'), Lf = /* @__PURE__ */ T("<section><!> <!></section>");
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
var Nf = /* @__PURE__ */ T('<span class="where svelte-7wjaef"> </span>'), If = /* @__PURE__ */ Nn('<path d="m15 25 6.5 6.5L34 18"></path>'), Df = /* @__PURE__ */ Nn('<path d="M24 14v13M24 33.5v.1"></path>'), Ff = /* @__PURE__ */ T(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), jf = /* @__PURE__ */ T(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Bf = /* @__PURE__ */ T('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), qf = /* @__PURE__ */ T('<li class="dim svelte-7wjaef"> </li>'), Hf = /* @__PURE__ */ T('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Yf = /* @__PURE__ */ T('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Uf = /* @__PURE__ */ T('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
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
        }, _ = (q) => {
          var O = Df();
          k(q, O);
        };
        Q(f, (q) => {
          n(a).complete ? q(g) : q(_, -1);
        });
      }
      var w = m(d, 2);
      {
        var p = (q) => {
          var O = Ff(), P = m(Ze(O), 2), W = m(h(P));
          r(W), k(q, O);
        }, y = (q) => {
          var O = jf(), P = m(Ze(O), 2), W = h(P);
          r(W), k(q, O);
        }, S = (q) => {
          var O = Hf(), P = m(Ze(O), 2), W = h(P), F = m(W);
          r(F);
          var $ = m(F), ee = m(P, 2), Se = h(ee);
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
        Q(w, (q) => {
          n(a).complete ? q(p) : n(a).checked ? q(S, -1) : q(y, 1);
        });
      }
      var R = m(w, 2);
      _t(R, 21, () => n(l), ([q, O]) => q, (q, O) => {
        var P = /* @__PURE__ */ I(() => ia(n(O), 2));
        let W = () => n(P)[0], F = () => n(P)[1];
        var $ = Yf(), ee = h($), Se = h(ee), le = m(ee), de = h(le);
        H(() => {
          B(Se, W()), B(de, F());
        }), k(q, $);
      });
      var A = m(R, 2), D = h(A), C = m(D, 2), U = h(C);
      H(() => {
        v = Fe(d, 0, "mark svelte-7wjaef", null, v, { bad: !n(a).complete }), B(U, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), Z("click", D, function(...q) {
        t.onread?.apply(this, q);
      }), Z("click", C, () => {
        t.onread(), location.assign("/");
      }), k(i, u);
    },
    $$slots: { default: !0 }
  }), zt();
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
      i = g.find((_) => _.dataset.current === "true") ?? g[0];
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
var Gf = /* @__PURE__ */ T('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Xf = /* @__PURE__ */ T('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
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
    var f = Gf(), g = h(f), _ = h(g);
    H(() => B(_, n(v).label)), Z("click", f, () => i(n(v))), k(d, f);
  }), xn(c, (d) => x(s, d), () => n(s)), nn(c, (d) => rn?.(d)), H(() => u = Dt(c, "", u, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), Z("keydown", c, function(...d) {
    wl?.apply(this, d);
  }), Z("contextmenu", c, (d) => d.preventDefault()), lr(1, c, () => Gs, () => ({ duration: 140 })), lr(2, c, () => Gs, () => ({ duration: 90 })), k(e, c), zt();
}
Nt(["keydown", "contextmenu", "click"]);
var Vf = /* @__PURE__ */ T('<button class="menu svelte-boz1c"> </button>'), Zf = /* @__PURE__ */ T('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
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
  let _;
  var w = h(g);
  nn(o, (p) => rn?.(p)), xn(o, (p) => x(s, p), () => n(s)), H(() => {
    ce(o, "aria-label", t.title), B(c, t.title), _ = Fe(g, 1, "menu svelte-boz1c", null, _, { go: !a(), lasting: a() }), B(w, t.yes);
  }), jt("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), Z("click", o, (p) => p.target === n(s) && t.onno()), Z("keydown", o, (p) => p.stopPropagation()), Z("click", g, function(...p) {
    t.onyes?.apply(this, p);
  }), k(e, o), zt();
}
Nt(["click", "keydown"]);
const ta = 236, Jf = 300, Ta = 6, Is = 8, Qo = 12, Qf = 42, Xl = 58, Ic = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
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
        const _ = [[]];
        for (const p of d.items)
          na([{ unit: d, items: _.at(-1) }], t) <= ta && _.push([]), _.at(-1).push(p);
        const w = na([{ unit: d, items: _[0] }], t);
        _.forEach((p, y) => {
          const S = y === _.length - 1;
          a = Vl(r, [{ unit: d, items: p, first: !y, last: S }], a, t, w);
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
const za = (e) => e.unit.items.length > 1;
function Fc(e, t) {
  return za(e) || za(t) ? Qo : Ta;
}
function na(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= Ta * (s.items.length - 1) + (za(s) ? Is * 2 : 0), o && (r -= Fc(e[o - 1], s));
    for (const l of s.items) a += Ic(l);
  }), a ? r / a : 1 / 0;
}
function Vl(e, t, r, a, s = 0) {
  const o = na(t, a), l = s ? Math.min(o, s) : o <= Jf ? o : ta, i = Math.round(l), c = t.some(za), { first: u, last: d } = t[0], v = c && u ? Qf : 0, f = d ? Is : Ta;
  c && e.at(-1)?.panels?.length === 0 && (r += Qo - Ta);
  const g = [], _ = [];
  let w = 0;
  t.forEach((y, S) => {
    S && (w += Fc(t[S - 1], y));
    const R = Math.round(w);
    if (za(y) && (w += Is), y.items.forEach((A, D) => {
      D && (w += Ta);
      const C = Math.round(w);
      w += Ic(A) * l, g.push({ index: A.index, twin: A.twin, x: C, y: v, w: Math.round(w) - C, h: i });
    }), za(y)) {
      w += Is;
      const { g: A, size: D } = y.unit, C = s ? a : Math.round(w) - R;
      _.push({ g: A, size: D, x: R, w: C, h: v + i + f, label: u, last: d });
    }
  });
  const p = v + i + (c ? f : 0);
  return e.push({ top: r, height: p, tiles: g, panels: _ }), r + p + (c ? d ? Qo : 0 : Ta);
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
    let _ = c ? 6 : 5, w = 0;
    const p = (F, $, ee) => {
      const Se = [];
      for (let le = 0; le < $; le++)
        for (let de = le ? 0 : 1; de * $ < F * ($ - le); de++) {
          const X = t[_ + (w >> 1)] >> ((w++ & 1) << 2) & 15;
          Se.push((X / 7.5 - 1) * ee);
        }
      return Se;
    }, y = p(f, g, i), S = p(3, 3, u * 1.25), R = p(3, 3, d * 1.25), A = f / g, D = Math.max(1, Math.round(A > 1 ? 32 : 32 * A)), C = Math.max(1, Math.round(A > 1 ? 32 / A : 32)), U = document.createElement("canvas");
    U.width = D, U.height = C;
    const q = U.getContext("2d", { willReadFrequently: !0 }), O = q.createImageData(D, C), P = [], W = [];
    for (let F = 0, $ = 0; F < C; F++)
      for (let ee = 0; ee < D; ee++, $ += 4) {
        let Se = s, le = o, de = l;
        for (let me = 0; me < f; me++) P[me] = Math.cos(Math.PI / D * (ee + 0.5) * me);
        for (let me = 0; me < g; me++) W[me] = Math.cos(Math.PI / C * (F + 0.5) * me);
        for (let me = 0, ke = 0; me < g; me++)
          for (let ae = me ? 0 : 1; ae * g < f * (g - me); ae++, ke++)
            Se += y[ke] * P[ae] * W[me] * 2;
        for (let me = 0, ke = 0; me < 3; me++)
          for (let ae = me ? 0 : 1; ae < 3 - me; ae++, ke++) {
            const we = P[ae] * W[me] * 2;
            le += S[ke] * we, de += R[ke] * we;
          }
        const X = Se - 2 / 3 * le, Re = (3 * Se - X + de) / 2, fe = Re - de;
        O.data[$] = Math.max(0, Math.min(255, Math.round(255 * Re))), O.data[$ + 1] = Math.max(0, Math.min(255, Math.round(255 * fe))), O.data[$ + 2] = Math.max(0, Math.min(255, Math.round(255 * X))), O.data[$ + 3] = 255;
      }
    return q.putImageData(O, 0, 0), U.toDataURL();
  } catch {
    return null;
  }
}
var ah = /* @__PURE__ */ T("<span> </span>"), sh = /* @__PURE__ */ T('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), oh = /* @__PURE__ */ T('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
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
  _t(c, 20, () => n(r), (g) => g, (g, _) => {
    var w = ah();
    let p;
    var y = h(w);
    H(
      (S) => {
        p = Fe(w, 1, "svelte-1q5l86f", null, p, S), B(y, _);
      },
      [
        () => ({ best: _ === "Best", hint: _ === Ws(t.shot) })
      ]
    ), k(g, w);
  });
  var u = m(c, 2), d = h(u);
  {
    var v = (g) => {
      var _ = un("Discard");
      k(g, _);
    }, f = (g) => {
      var _ = sh(), w = Ze(_), p = h(w);
      H(() => B(p, t.shot.old ? "Turned down before" : "Discarded")), k(g, _);
    };
    Q(d, (g) => {
      t.kept ? g(v) : g(f, -1);
    });
  }
  H(
    (g, _) => {
      s = Fe(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ce(a, "data-shot", t.shot.s), ce(a, "data-at", t.box.index), o = Dt(a, "", o, g), ce(l, "aria-label", t.shot.files[0]), ce(i, "src", _), ce(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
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
  }), k(e, a), zt();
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
var ch = /* @__PURE__ */ Nn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), uh = /* @__PURE__ */ Nn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), dh = /* @__PURE__ */ T('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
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
  }), Z("click", s, () => x(r, xl(n(r) === "dark" ? "light" : "dark"), !0)), k(e, s), zt();
}
Nt(["click"]);
var fh = /* @__PURE__ */ T('<h1 class="svelte-1i8pk67">Add photos</h1>'), hh = /* @__PURE__ */ T('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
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
  var _ = m(d, 2), w = h(_);
  $o(w, {}), nn(i, (p) => rn?.(p)), Ba(() => Vr(i, "clientHeight", s)), H(() => l = Fe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), Z("click", u, () => location.assign("/")), k(e, o), zt();
}
Nt(["click"]);
var vh = /* @__PURE__ */ T('<span class="hint svelte-nogjv9"> </span>'), gh = /* @__PURE__ */ T('<img alt="" decoding="sync" draggable="false"/>'), ph = /* @__PURE__ */ T('<figcaption class="svelte-nogjv9">New</figcaption>'), mh = /* @__PURE__ */ T('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), _h = /* @__PURE__ */ T('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), bh = /* @__PURE__ */ T('<span class="best svelte-nogjv9">Best</span> ', 1), wh = /* @__PURE__ */ T('<span class="which svelte-nogjv9"><!> alike</span>'), yh = /* @__PURE__ */ T('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), xh = /* @__PURE__ */ T('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function kh(e, t) {
  Rt(t, !0);
  const r = 15, a = /* @__PURE__ */ I(() => t.members[t.index]), s = /* @__PURE__ */ I(() => n(a).twin ?? t.group.find((re) => re.twin)?.twin), o = /* @__PURE__ */ I(() => {
    const re = t.members.findIndex((Ye) => Ye.g === n(a).g), ze = t.members.filter((Ye) => Ye.g === n(a).g).length, Ge = ze > r ? t.index : re + Math.floor((ze - 1) / 2), it = Math.max(0, Math.min(Ge - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(it, it + r).map((Ye, qe) => ({ item: Ye, at: it + qe }));
  }), l = /* @__PURE__ */ I(() => t.members.map((re, ze) => ({ item: re, at: ze })).filter(({ item: re, at: ze }) => Math.abs(ze - t.index) < 2 || re.g === n(a).g && Math.abs(ze - t.index) < 12));
  let i = /* @__PURE__ */ ne(0), c = /* @__PURE__ */ ne(0);
  function u(re) {
    if (!re.w || !re.h) return { w: n(i), h: n(c) };
    const ze = Math.min(n(i) / re.w, n(c) / re.h);
    return { w: Math.round(re.w * ze), h: Math.round(re.h * ze) };
  }
  let d = /* @__PURE__ */ ne(null);
  It(() => {
    n(d).showModal(), n(d).focus();
  });
  let v = /* @__PURE__ */ ne(null);
  It(() => {
    t.index, n(v)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var f = xh(), g = h(f), _ = h(g), w = h(_), p = m(_, 2), y = h(p), S = m(p, 2);
  {
    var R = (re) => {
      var ze = vh(), Ge = h(ze);
      H((it) => B(Ge, it), [() => Ws(n(a))]), k(re, ze);
    }, A = /* @__PURE__ */ I(() => Ws(n(a)));
    Q(S, (re) => {
      n(A) && re(R);
    });
  }
  var D = m(S, 4), C = h(D), U = m(D, 2);
  nn(U, (re) => rn?.(re));
  var q = m(g, 2), O = h(q);
  nn(O, (re) => rn?.(re));
  var P = m(O, 2);
  let W;
  var F = h(P);
  _t(F, 21, () => n(l), ({ item: re, at: ze }) => re.s, (re, ze) => {
    let Ge = () => n(ze).item, it = () => n(ze).at;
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
      var ze = ph();
      k(re, ze);
    };
    Q($, (re) => {
      n(s) && re(ee);
    });
  }
  var Se = m(P, 2);
  {
    var le = (re) => {
      const ze = /* @__PURE__ */ I(() => u(n(s)));
      var Ge = mh(), it = h(Ge), Ye = h(it);
      let qe;
      var nt = m(it, 2), at = h(nt);
      H(
        (st) => {
          ce(Ye, "src", `/d/${n(s).s ?? ""}.webp`), qe = Dt(Ye, "", qe, {
            width: `${n(ze).w ?? ""}px`,
            height: `${n(ze).h ?? ""}px`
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
  _t(Re, 21, () => n(o), ({ item: re, at: ze }) => re.s, (re, ze) => {
    let Ge = () => n(ze).item, it = () => n(ze).at;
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
      var ze = wh(), Ge = h(ze);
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
      k(re, ze);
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
      var ze = yh();
      Z("click", ze, function(...Ge) {
        t.onbest?.apply(this, Ge);
      }), k(re, ze);
    };
    Q(se, (re) => {
      t.group.length > 1 && re(Le);
    });
  }
  nn(fe, (re) => rn?.(re)), xn(f, (re) => x(d, re), () => n(d)), H(
    (re, ze, Ge, it) => {
      ce(f, "aria-label", n(a).files[0]), B(w, re), B(y, `${ze ?? ""}${Ge ?? ""} · ${it ?? ""}`), B(C, `${t.index + 1} of ${t.members.length ?? ""}`), O.disabled = t.index === 0, W = Fe(P, 1, "svelte-nogjv9", null, W, { out: !t.kept[n(a).s] }), de.disabled = t.index === t.members.length - 1, we = Fe(ae, 1, "state svelte-nogjv9", null, we, { gone: !t.kept[n(a).s] }), B(Te, t.kept[n(a).s] ? "Keeping" : "Discarded"), B(ge, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), B($e, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => Go(Lc(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => qn(n(a).bytes)
    ]
  ), jt("cancel", f, (re) => {
    re.preventDefault(), t.onclose();
  }), jt("wheel", f, (re) => re.preventDefault()), Z("click", U, function(...re) {
    t.onclose?.apply(this, re);
  }), Z("click", O, () => t.ongo(-1)), Vr(F, "clientWidth", (re) => x(i, re)), Vr(F, "clientHeight", (re) => x(c, re)), Z("click", de, () => t.ongo(1)), Z("click", be, function(...re) {
    t.onflip?.apply(this, re);
  }), k(e, f), zt();
}
Nt(["click"]);
var Sh = /* @__PURE__ */ T('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Mh = /* @__PURE__ */ T('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Eh = /* @__PURE__ */ T('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Th = /* @__PURE__ */ T("<div><!></div>"), Ah = /* @__PURE__ */ T('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Rh = /* @__PURE__ */ T('<div class="row svelte-1bn1j5r"><!> <!></div>'), zh = /* @__PURE__ */ T('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Ph = /* @__PURE__ */ T('<p class="empty svelte-1bn1j5r"> </p>'), Ch = /* @__PURE__ */ T('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Oh = /* @__PURE__ */ T('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Jl = /* @__PURE__ */ T("<li> </li>"), Lh = /* @__PURE__ */ T('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Nh = /* @__PURE__ */ T("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Ih = /* @__PURE__ */ T('<kbd class="svelte-1bn1j5r"> </kbd>'), Dh = /* @__PURE__ */ T('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Fh = /* @__PURE__ */ T('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), jh = /* @__PURE__ */ T('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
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
  ), f = !1, g = /* @__PURE__ */ ne(!1), _ = /* @__PURE__ */ ne(
    ""
    // "add", "cancel" or "keys"
  ), w = /* @__PURE__ */ ne([]), p = /* @__PURE__ */ ne(
    null
    // `{x, y, shot}` under a right click
  ), y = /* @__PURE__ */ ne(0), S = /* @__PURE__ */ ne(0), R = /* @__PURE__ */ ne(800), A = /* @__PURE__ */ ne(56);
  const D = /* @__PURE__ */ I(() => jc(n(s))), C = /* @__PURE__ */ I(() => new Set([...n(D).values()].filter((Y) => Y.length > 1).map((Y) => So(Y).s))), U = /* @__PURE__ */ I(() => $f(n(u), n(y))), q = /* @__PURE__ */ I(() => n(U).rows.filter((Y) => Y.top + Y.height > n(S) - a && Y.top < n(S) + n(R) + a)), O = /* @__PURE__ */ I(() => {
    const Y = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const V of n(s))
      n(o)[V.s] ? (Y.keeping += 1, Y.bytes += V.bytes, V.k === "video" && (Y.videos += 1)) : V.old || (Y.discarding += 1);
    return Y;
  }), P = /* @__PURE__ */ I(() => Vo(n(O).keeping - n(O).videos, n(O).videos)), W = /* @__PURE__ */ I(() => Object.keys(Ds).map((Y) => [
    Y,
    n(s).reduce((V, Ee) => V + (Ds[Y].has(Ee, n(D), n(o)) ? 1 : 0), 0)
  ]));
  async function F() {
    try {
      x(s, nh((await Un.shots()).shots)), x(o, Object.fromEntries(n(s).map((Y) => [Y.s, Y.keep])), !0), n(l) ? x(u, Zl(n(c), n(s), n(o))) : await le(ee.view ?? n(c)), x(l, !0);
    } catch (Y) {
      x(i, Y.message, !0);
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
    const Y = JSON.parse(sessionStorage.getItem($) ?? "{}");
    Y.of === t.batch.created_at && (ee = Y), F();
  });
  async function le(Y) {
    Se();
    const V = Y === n(c) && n(l) ? 0 : ee[Y] ?? 0;
    x(c, Y, !0), x(u, Zl(Y, n(s), n(o), n(D))), x(d, 0), x(v, f = !1, !0), await Xr(), scrollTo(0, V);
  }
  let de = Promise.resolve();
  function X(Y) {
    for (const [V, Ee] of Y) n(o)[V] = Ee;
    de = de.then(async () => {
      try {
        for (const V of [!0, !1]) {
          const Ee = Y.filter((Ie) => Ie[1] === V).map((Ie) => Ie[0]);
          Ee.length && await Un.choose(V ? "keep" : "discard", Ee);
        }
        x(i, "");
      } catch (V) {
        await F(), x(i, `That was not saved. ${V.message}`);
      }
    });
  }
  function Re(Y) {
    const V = Y.filter(([Ee, Ie]) => n(o)[Ee.s] !== Ie).map(([Ee, Ie]) => [Ee.s, Ie]);
    return V.length ? (x(w, [
      ...n(w),
      V.map(([Ee, Ie]) => [Ee, !Ie])
    ]), X(V), !0) : !1;
  }
  function fe() {
    const Y = n(w).at(-1);
    if (!Y) return;
    x(w, n(w).slice(0, -1)), X(Y);
    const V = n(u).findIndex((Ee) => Ee.s === Y[0][0]);
    V >= 0 && Te(V);
  }
  const me = (Y, V) => Re(n(D).get(Y).map((Ee) => [Ee, V]));
  function ke(Y) {
    const V = So(n(D).get(Y));
    Re(n(D).get(Y).map((Ee) => [Ee, Ee === V])), n(g) && n(u).includes(V) && Te(n(u).indexOf(V));
  }
  function ae(Y) {
    x(d, Y, !0), f = x(g, !0);
  }
  function we(Y) {
    const V = [
      { label: "Open", run: () => ae(n(u).indexOf(Y)) },
      {
        label: n(o)[Y.s] ? "Discard" : "Keep",
        run: () => Re([[Y, !n(o)[Y.s]]])
      }
    ];
    return n(D).get(Y.g).length < 2 ? V : [
      ...V,
      {
        label: "Keep only the best alike",
        run: () => ke(Y.g)
      },
      { label: "Keep all alike", run: () => me(Y.g, !0) },
      { label: "Discard all alike", run: () => me(Y.g, !1) }
    ];
  }
  async function Te(Y) {
    x(d, Math.min(Math.max(Y, 0), n(u).length - 1), !0), x(v, f = !0, !0), n(
      g
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Xr();
    const V = be(n(d));
    if (!V) return;
    const Ee = n(A) + 30;
    V.top < scrollY ? scrollTo({ top: V.top - 12 }) : V.top + V.height + Ee > scrollY + innerHeight - 90 && scrollTo({ top: V.top + V.height + Ee - innerHeight + 90 });
  }
  const be = (Y) => n(U).rows.find((V) => V.tiles?.some((Ee) => Ee.index === Y));
  function ge() {
    const Y = be(n(d)), V = Y && Y.top + n(A) + 30 - scrollY;
    return f && Y && V + Y.height > n(A) && V < innerHeight;
  }
  function Ne(Y) {
    if (!Y.movementX && !Y.movementY) return;
    const V = Y.target.closest("[data-shot]");
    V && (x(d, Number(V.dataset.at), !0), f = !0, x(v, !1));
  }
  function $e(Y) {
    if (n(_) || n(p) || !n(u).length || Y.altKey || Y.metaKey) return;
    const V = Y.key.length === 1 ? Y.key.toLowerCase() : Y.key, Ee = n(u)[n(d)];
    if (Y.ctrlKey) {
      if (V !== "z") return;
      fe();
    } else if (V === "Escape") x(g, !1);
    else if (V === "?") x(_, "keys");
    else if (V === "u") fe();
    else {
      if ((V === "Enter" || V === " ") && Y.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (se.has(V)) {
        if (!n(g) && !ge()) Te(re());
        else if (n(g) && (V === "ArrowUp" || V === "ArrowDown"))
          Te(th(n(u), n(d), V === "ArrowDown" ? 1 : -1));
        else if (V.startsWith("Arrow")) Te(eh(n(U).rows, n(d), V));
        else if (V === "Enter" || V === " ")
          x(g, !n(g)), x(v, !0);
        else if (V === "a") me(Ee.g, !0);
        else if (V === "b") ke(Ee.g);
        else if (V === "k") Re([[Ee, !0]]);
        else if ((V === "x" || V === "Delete") && Y.shiftKey) me(Ee.g, !1);
        else if (V === "x" || V === "Delete") {
          const Ie = n(o)[Ee.s];
          Re([[Ee, !Ie]]), Ie && n(g) && Te(n(d) + 1);
        }
      } else return;
    }
    !n(g) && !Y.ctrlKey && V.length === 1 && x(v, f, !0), Y.preventDefault();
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
  function Le(Y) {
    const V = Y.filter((Ee) => n(u)[Ee].k === "video").length;
    return Vo(Y.length - V, V);
  }
  function re() {
    return n(U).rows.find((V) => V.tiles?.some((Ee) => Ee.index !== void 0) && V.top >= scrollY)?.tiles.find((V) => V.index !== void 0).index ?? 0;
  }
  function ze(Y) {
    const V = n(D).get(Y.g), Ee = V.filter((Ve) => n(o)[Ve.s]), Ie = Y.size < V.length ? `${Y.size} of ${V.length} alike` : `${V.length} alike`;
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
      return n(A);
    },
    set height(Y) {
      x(A, Y, !0);
    },
    children: (Y, V) => {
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
      }), k(Y, Ee);
    },
    $$slots: { default: !0 }
  });
  var Ye = m(it, 2);
  let qe;
  var nt = h(Ye);
  let at;
  _t(nt, 21, () => n(q), (Y) => Y.top, (Y, V) => {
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
              const Pe = /* @__PURE__ */ I(() => ze(n(pe)));
              var Ke = Eh(), rt = Ze(Ke), ht = h(rt), ct = h(ht), gt = m(ht, 2);
              {
                var Mt = (Lt) => {
                  var Ht = un();
                  H((oe) => B(Ht, oe), [
                    () => [n(Pe).twin, n(Pe).keeping].filter(Boolean).join(", ")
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
                    oe.disabled = n(Pe).best, Ce.disabled = n(Pe).all, Ue.disabled = n(Pe).none;
                  }), Z("click", oe, () => ke(n(pe).g)), Z("click", Ce, () => me(n(pe).g, !0)), Z("click", Ue, () => me(n(pe).g, !1)), k(Lt, Ht);
                };
                Q(qt, (Lt) => {
                  n(Pe).several && Lt(Qt);
                });
              }
              H(() => B(ct, n(Pe).says)), k(Me, Ke);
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
              let Pe;
              var Ke = h(Me);
              H(() => {
                Pe = Dt(Me, "", Pe, {
                  left: `${n(pe).x ?? ""}px`,
                  top: `${n(pe).y ?? ""}px`,
                  width: `${n(pe).w ?? ""}px`,
                  height: `${n(pe).h ?? ""}px`
                }), ce(Ke, "src", `/t/${n(pe).twin.s ?? ""}.webp`);
              }), k(De, Me);
            }, et = (De) => {
              const Me = /* @__PURE__ */ I(() => n(u)[n(pe).index]);
              {
                let Pe = /* @__PURE__ */ I(() => n(C).has(n(Me).s)), Ke = /* @__PURE__ */ I(() => n(v) && n(d) === n(pe).index);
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
                    return n(Pe);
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
        var L = zh();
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
    k(Y, Ee);
  });
  var st = m(nt, 2);
  {
    var dt = (Y) => {
      var V = Ph(), Ee = h(V);
      H(() => B(Ee, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), k(Y, V);
    };
    Q(st, (Y) => {
      n(l) && !n(u).length && Y(dt);
    });
  }
  var mt = m(Ye, 2);
  {
    var Ae = (Y) => {
      var V = Oh(), Ee = h(V);
      {
        var Ie = (De) => {
          var Me = Ch(), Pe = h(Me);
          H(() => B(Pe, n(i) || r())), k(De, Me);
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
        (De, Me, Pe) => {
          Be = Dt(ot, "", Be, De), B(j, Me), ye = Fe(te, 1, "svelte-1bn1j5r", null, ye, { some: n(O).discarding }), B(ve, Pe), he.disabled = !n(w).length, je.disabled = !n(l), B(et, n(P) ? `Add ${n(P)}` : "Finish");
        },
        [
          () => ({ "--digits": `${yt(n(s).length).length ?? ""}ch` }),
          () => yt(n(O).keeping),
          () => yt(n(O).discarding)
        ]
      ), Z("click", pe, () => x(_, "cancel")), Z("click", G, () => x(_, "keys")), Z("click", he, fe), Z("click", je, () => x(_, "add")), k(Y, V);
    };
    Q(mt, (Y) => {
      (n(l) || n(i)) && Y(Ae);
    });
  }
  var He = m(mt, 2);
  {
    var Je = (Y) => {
      {
        let V = /* @__PURE__ */ I(() => we(n(p).shot));
        Nc(Y, {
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
    Q(He, (Y) => {
      n(p) && Y(Je);
    });
  }
  var lt = m(He, 2);
  {
    var Qe = (Y) => {
      const V = /* @__PURE__ */ I(() => n(D).get(n(u)[n(d)].g));
      {
        let Ee = /* @__PURE__ */ I(() => n(C).has(n(u)[n(d)].s));
        kh(Y, {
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
    Q(lt, (Y) => {
      n(g) && n(u)[n(d)] && Y(Qe);
    });
  }
  var We = m(lt, 2);
  {
    var bt = (Y) => {
      {
        let V = /* @__PURE__ */ I(() => n(P) ? `Add ${n(P)}?` : "Finish without adding any?"), Ee = /* @__PURE__ */ I(() => n(P) ? `Add ${n(P)}` : "Finish");
        ko(Y, {
          get title() {
            return n(V);
          },
          get yes() {
            return n(Ee);
          },
          onno: () => x(_, ""),
          onyes: async () => {
            x(_, ""), await de, t.onadd();
          },
          children: (Ie, Ve) => {
            var ot = Lh(), Be = h(ot);
            {
              var L = (G) => {
                var he = Jl(), je = h(he);
                H((et) => B(je, `${et ?? ""} will be copied into the library.`), [() => qn(n(O).bytes)]), k(G, he);
              };
              Q(Be, (G) => {
                n(P) && G(L);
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
    }, Tt = (Y) => {
      ko(Y, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => x(_, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (V, Ee) => {
          var Ie = Nh();
          k(V, Ie);
        },
        $$slots: { default: !0 }
      });
    }, vt = (Y) => {
      ko(Y, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => x(_, ""),
        onyes: () => x(_, ""),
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
    Q(We, (Y) => {
      n(_) === "add" ? Y(bt) : n(_) === "cancel" ? Y(Tt, 1) : n(_) === "keys" && Y(vt, 2);
    });
  }
  H(() => {
    qe = Dt(Ye, "", qe, { "padding-top": `${n(A) + 30}px` }), at = Dt(nt, "", at, { height: `${n(U).height ?? ""}px` });
  }), tf("y", () => n(S), (Y) => x(S, Y, !0)), zc("innerHeight", (Y) => x(R, Y, !0)), Z("pointermove", nt, Ne), Vr(nt, "clientWidth", (Y) => x(y, Y)), k(e, Ge), zt();
}
Nt(["click", "pointermove"]);
var qh = /* @__PURE__ */ T('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Hh = /* @__PURE__ */ T('<div class="drive none svelte-n43wxv"> </div>'), Yh = /* @__PURE__ */ T('<p class="error svelte-n43wxv" role="alert"> </p>'), Uh = /* @__PURE__ */ T(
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
      var _ = Uh(), w = m(Ze(_), 2);
      _t(
        w,
        17,
        () => n(s) ?? [],
        (P) => P.path,
        (P, W) => {
          var F = qh(), $ = m(h(F), 2), ee = h($), Se = h(ee), le = m(ee, 2), de = h(le), X = m($, 2), Re = h(X);
          H(
            (fe, me) => {
              F.disabled = !!n(l), ce(F, "title", n(W).path), B(Se, n(W).label || "Card"), B(de, `${fe ?? ""} · ${me ?? ""} on it`), B(Re, n(l) === n(W).path ? "Starting…" : "Find new photos");
            },
            [
              () => co(n(W).path, 40),
              () => qn(n(W).used)
            ]
          ), Z("click", F, () => v(n(W).path)), k(P, F);
        },
        (P) => {
          var W = Hh(), F = h(W);
          H(() => B(F, n(s) ? "Put a card in and it will show up here." : "")), k(P, W);
        }
      );
      var p = m(w, 2), y = m(h(p), 2), S = h(y);
      Qi(S);
      var R = m(S, 2), A = h(R), D = m(R, 2);
      let C;
      var U = h(D);
      xn(D, (P) => x(c, P), () => n(c));
      var q = m(p, 2);
      {
        var O = (P) => {
          var W = Yh(), F = h(W);
          H(() => B(F, n(i) || r())), k(P, W);
        };
        Q(q, (P) => {
          (n(i) || r()) && P(O);
        });
      }
      H(
        (P, W) => {
          ce(S, "title", n(a)), R.disabled = n(o), B(A, n(o) ? "Choosing…" : "Choose…"), C = Fe(D, 1, "menu", null, C, P), D.disabled = W, B(U, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), jt("submit", p, (P) => {
        P.preventDefault(), v(n(a));
      }), Rc(S, () => n(a), (P) => x(a, P)), Z("click", R, d), k(f, _);
    },
    $$slots: { default: !0 }
  }), zt();
}
Nt(["click"]);
var Wh = /* @__PURE__ */ T('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Gh = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Xh = /* @__PURE__ */ T('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Vh = /* @__PURE__ */ T('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Zh = /* @__PURE__ */ T('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Jh = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Qh = /* @__PURE__ */ T('<button class="menu">Cancel import</button>'), $h = /* @__PURE__ */ T('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), ev = /* @__PURE__ */ T('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), tv = /* @__PURE__ */ T('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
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
  ], s = /* @__PURE__ */ I(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ I(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ I(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ I(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ I(() => n(l)?.step === "reading" || n(l)?.step === "copying"), u = (_) => n(c) ? qn(_) : yt(_), d = /* @__PURE__ */ I(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), v = /* @__PURE__ */ I(() => n(d) > 0.05 ? _f(n(l).left) : ""), f = /* @__PURE__ */ I(() => a.filter(([_]) => _ === "new" || t.batch?.counts[_])), g = /* @__PURE__ */ I(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let _ = /* @__PURE__ */ I(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    bl(e, {
      get title() {
        return n(_);
      },
      children: (w, p) => {
        var y = tv(), S = Ze(y), R = h(S), A = m(S, 2);
        {
          var D = (C) => {
            var U = ev(), q = Ze(U);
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
            var O = m(q, 2), P = h(O), W = h(P), F = m(P, 2), $ = h(F), ee = m(O, 2);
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
                  var ze = Vh(), Ge = h(ze), it = h(Ge), Ye = m(Ge), qe = h(Ye);
                  H(
                    (nt) => {
                      Fe(ze, 1, lo(Le()), "svelte-1p70u5a"), B(it, nt), B(qe, re());
                    },
                    [
                      () => t.batch?.files ? yt(t.batch.counts[Le()] ?? 0) : "–"
                    ]
                  ), k(Ne, ze);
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
            ), k(C, U);
          };
          Q(A, (C) => {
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
        ), k(w, y);
      },
      $$slots: { default: !0 }
    });
  }
  zt();
}
Nt(["click"]);
var rv = /* @__PURE__ */ T('<p class="quiet svelte-1aecffl"> </p>'), av = /* @__PURE__ */ T("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), sv = /* @__PURE__ */ T('<!> <main class="svelte-1aecffl"><!></main>', 1);
function ov(e, t) {
  Rt(t, !0);
  let r = /* @__PURE__ */ ne(null), a = /* @__PURE__ */ ne("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ ne(Ot(localStorage.getItem(s)));
  const l = /* @__PURE__ */ I(() => n(r)?.batch ?? null), i = /* @__PURE__ */ I(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      x(r, await Un.status(), !0), x(a, "");
    } catch (w) {
      x(a, w.message, !0);
    }
  }
  async function u(w) {
    try {
      await w(), await c();
    } catch (p) {
      await c(), x(a, p.message, !0);
    }
  }
  It(() => {
    const w = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], p = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = w ? `${w}…` : p ?? "Add photos";
  }), bn(() => {
    let w = 0;
    const p = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), w = setTimeout(p, n(r)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(w);
  });
  function d() {
    x(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var v = Xn(), f = Ze(v);
  {
    var g = (w) => {
      {
        let p = /* @__PURE__ */ I(() => n(r).error || n(a));
        Bh(w, {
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
    }, _ = (w) => {
      var p = sv(), y = Ze(p);
      Yc(y, {});
      var S = m(y, 2), R = h(S);
      {
        var A = (O) => {
          var P = rv(), W = h(P);
          H(() => B(W, n(a) || "Loading…")), k(O, P);
        }, D = (O) => {
          var P = av();
          k(O, P);
        }, C = (O) => {
          {
            let P = /* @__PURE__ */ I(() => n(a) || n(r).error);
            Kh(O, {
              onscan: (W) => u(() => Un.scan(W)),
              get error() {
                return n(P);
              }
            });
          }
        }, U = (O) => {
          Kf(O, {
            get batch() {
              return n(l);
            },
            onread: d
          });
        }, q = (O) => {
          {
            let P = /* @__PURE__ */ I(() => n(i) === "start" ? null : n(l)), W = /* @__PURE__ */ I(() => n(a) || n(r).error);
            nv(O, {
              get batch() {
                return n(P);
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
          n(r) === null ? O(A) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? O(C, 2) : n(i) === "done" && !n(r).running ? O(U, 3) : O(q, -1) : O(D, 1);
        });
      }
      k(w, p);
    };
    Q(f, (w) => {
      n(i) === "review" && !n(r).running ? w(g) : w(_, -1);
    });
  }
  k(e, v), zt();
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
const Da = "G:\\photos", Ql = [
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
      value: t ? `${Da}\\${t}\\${e.key}` : `${Da}\\${e.key}`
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
  const r = e.slice(0, t), a = Da.toLowerCase();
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
const zs = (e, t = At, r = At, a = At, s = At) => {
  var o = hv(), l = h(o), i = h(l), c = m(l, 2), u = h(c), d = h(u), v = m(u, 2), f = h(v);
  H(
    (g, _) => {
      Fe(l, 1, lo(t()), "svelte-1vgp6n7"), B(i, r()), B(d, g), B(f, _);
    },
    [
      () => a() === void 0 ? "…" : yt(a()),
      () => a() === void 0 ? "" : qn(s())
    ]
  ), k(e, o);
};
var hv = /* @__PURE__ */ T('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), vv = /* @__PURE__ */ T('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function gv(e, t) {
  Rt(t, !0);
  let r = J(t, "counts", 3, null), a = J(t, "files", 3, null), s = J(t, "filesAt", 3, null), o = J(t, "stale", 3, !1), l = J(t, "busy", 3, !1);
  const i = /* @__PURE__ */ I(() => a() === "loading");
  var c = vv(), u = h(c);
  let d;
  var v = m(h(u), 2), f = h(v);
  zs(f, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var g = m(f, 2);
  zs(g, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var _ = m(u, 2), w = m(h(_), 2), p = h(w);
  let y;
  var S = h(p);
  zs(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var R = m(S, 2);
  zs(R, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var A = m(p, 2), D = h(A), C = m(w, 2);
  let U;
  var q = h(C);
  {
    var O = ($) => {
      var ee = un("This can take half a minute.");
      k($, ee);
    }, P = ($) => {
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
      n(i) ? $(O) : o() ? $(P, 1) : a() ? $(W, 2) : $(F, -1);
    });
  }
  H(() => {
    d = Fe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), y = Fe(p, 1, "svelte-1vgp6n7", null, y, { outdated: o() || n(i) }), A.disabled = n(i), B(D, n(i) ? "Counting…" : "Recount"), U = Fe(C, 1, "svelte-1vgp6n7", null, U, { stale: o() });
  }), Z("click", A, function(...$) {
    t.onfiles?.apply(this, $);
  }), k(e, c), zt();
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
var _v = /* @__PURE__ */ T('<span class="badge"> </span>'), bv = /* @__PURE__ */ T('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), wv = /* @__PURE__ */ T('<button class="link">Clear</button>'), yv = /* @__PURE__ */ T('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), xv = /* @__PURE__ */ T('<span class="n"> </span>'), kv = /* @__PURE__ */ T('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Sv = /* @__PURE__ */ T('<p class="quiet svelte-19tg5h7"> </p>'), Mv = /* @__PURE__ */ T('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Ev = /* @__PURE__ */ T('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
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
  }, i = (A) => {
    const [D, C] = [
      l[r()[A - 1]?.name],
      l[r()[A].name]
    ];
    return D !== void 0 && C !== void 0 && D !== C;
  };
  let c = /* @__PURE__ */ ne(Ot(ei)), u = /* @__PURE__ */ ne("");
  const d = (A) => a()[A] ?? [], v = /* @__PURE__ */ I(() => r().find((A) => A.name === n(c)) ?? r().find((A) => d(A.name).length > 0) ?? r().find(({ one: A, options: D }) => !A && D.length > 3) ?? // a list worth a look
  r()[0]), f = /* @__PURE__ */ I(() => n(u).trim().toLowerCase().split(/\s+/)), g = /* @__PURE__ */ I(() => (n(v)?.options ?? []).filter((A) => n(f).every((D) => A.label.toLowerCase().includes(D))));
  function _(A) {
    x(c, ei = A, !0), x(u, "");
  }
  function w(A) {
    A.key !== "Escape" || !n(u) || (A.preventDefault(), A.stopPropagation(), x(u, ""));
  }
  var p = Ev(), y = h(p);
  _t(y, 23, r, (A) => A.name, (A, D, C, U) => {
    const q = /* @__PURE__ */ I(() => d(n(D).name).length);
    var O = bv();
    let P;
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
        P = Fe(O, 1, "item kind svelte-19tg5h7", null, P, Se), ce(O, "aria-selected", n(D) === n(v)), ce(O, "data-current", n(D) === n(v)), B(F, n(D).title);
      },
      [
        () => ({
          here: n(D) === n(v),
          starts: i(n(C))
        })
      ]
    ), Z("click", O, () => _(n(D).name)), k(A, O);
  });
  var S = m(y, 2);
  {
    var R = (A) => {
      var D = Mv(), C = h(D), U = h(C), q = h(U), O = m(U, 2);
      {
        var P = (Se) => {
          var le = wv();
          Z("click", le, () => s()(n(v).name, [])), k(Se, le);
        }, W = /* @__PURE__ */ I(() => d(n(v).name).length);
        Q(O, (Se) => {
          n(W) && Se(P);
        });
      }
      var F = m(C, 2);
      {
        var $ = (Se) => {
          var le = yv();
          H(() => ce(le, "aria-label", `Search ${n(v).title ?? ""}`)), Z("keydown", le, w), Rc(le, () => n(u), (de) => x(u, de)), k(Se, le);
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
      }), k(A, D);
    };
    Q(S, (A) => {
      n(v) && A(R);
    });
  }
  k(e, p), zt();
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
function zv(e) {
  const t = Object.keys(e).sort().map((r) => `${r}:${e[r]}`);
  return t.length ? t.join(",") : void 0;
}
function Pv(e, t = Math.random) {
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
var Lv = /* @__PURE__ */ T('<button class="link">Reset</button>'), Nv = /* @__PURE__ */ T('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), Iv = /* @__PURE__ */ T('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), Dv = /* @__PURE__ */ T('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Jc(e, t) {
  Rt(t, !0);
  let r = J(t, "groups", 19, () => []), a = J(t, "mix", 19, () => ({})), s = J(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ ne(Ot({ ...a() }));
  const l = Pc((y) => s()(y), 220);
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
    var _ = (y) => {
      var S = Lv();
      Z("click", S, () => u({})), k(y, S);
    }, w = /* @__PURE__ */ I(() => Zc(n(o)));
    Q(g, (y) => {
      n(w) && y(_);
    });
  }
  var p = m(v, 2);
  _t(p, 21, r, (y) => y.title, (y, S) => {
    var R = Iv(), A = h(R), D = h(A), C = m(A, 2);
    _t(C, 17, () => n(S).sliders, (U) => U.name, (U, q) => {
      const O = /* @__PURE__ */ I(() => Tv(n(o), n(q)));
      var P = Nv();
      let W;
      var F = h(P), $ = h(F), ee = m(F, 2);
      let Se;
      var le = h(ee);
      H(
        (de) => {
          ce(P, "title", n(q).about), W = Fe(P, 1, "svelte-1t49skv", null, W, { moved: n(q).name in n(o) }), B($, n(q).label), Se = Dt(ee, "", Se, { "--at": (n(O) + 100) / 200 }), zr(le, n(O)), ce(le, "aria-label", n(q).label), ce(le, "aria-valuetext", de);
        },
        [
          () => n(O) === 0 ? "Not counted" : `${Math.abs(n(O))}% ${n(O) < 0 ? "less" : "more"}`
        ]
      ), Z("input", le, (de) => c(n(q), de.currentTarget.valueAsNumber)), Z("dblclick", le, () => c(n(q), n(q).start)), k(U, P);
    }), H(() => B(D, n(S).title)), k(y, R);
  }), Z("click", f, () => u(Pv(n(i)))), k(e, d), zt();
}
Nt(["click", "input", "dblclick"]);
var Fv = /* @__PURE__ */ T('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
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
  }), lr(1, s, () => Gs, () => ({ duration: 180 })), lr(2, s, () => Gs, () => ({ duration: 110 })), k(e, s), zt();
}
Nt(["keydown"]);
var jv = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), Bv = /* @__PURE__ */ T('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), qv = /* @__PURE__ */ T('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), Hv = /* @__PURE__ */ T("<!> <!>", 1), Yv = /* @__PURE__ */ T('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Uv = /* @__PURE__ */ T('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Qc(e, t) {
  Rt(t, !0);
  let r = J(t, "offered", 3, null), a = J(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = J(t, "none", 3, !1), o = J(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ I(() => r()?.levels ?? []), i = /* @__PURE__ */ I(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ ne(null);
  function u(R) {
    const A = { ...t.stacking, ...R };
    a().photos > 0 ? x(c, A, !0) : o()(A);
  }
  function d(R) {
    R !== n(i) && u({ level: R === r().default ? null : R });
  }
  var v = Uv(), f = h(v), g = m(h(f), 2);
  let _;
  var w = m(f, 2);
  {
    var p = (R) => {
      var A = Hv(), D = Ze(A);
      {
        var C = (O) => {
          var P = Bv(), W = m(h(P), 2);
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
          ]), k(O, P);
        };
        Q(D, (O) => {
          n(l).length && O(C);
        });
      }
      var U = m(D, 2);
      {
        var q = (O) => {
          var P = qv();
          k(O, P);
        };
        Q(U, (O) => {
          s() && O(q);
        });
      }
      k(R, A);
    };
    Q(w, (R) => {
      t.stacking.on && R(p);
    });
  }
  var y = m(w, 2);
  {
    var S = (R) => {
      var A = Yv(), D = h(A), C = h(D), U = m(D, 2), q = h(U), O = m(q, 2);
      H(
        (P) => B(C, `This clears your selection of ${P ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => yt(a().photos)]
      ), Z("click", q, () => x(c, null)), Z("click", O, () => {
        const P = n(c);
        x(c, null), o()(P);
      }), k(R, A);
    };
    Q(y, (R) => {
      n(c) && R(S);
    });
  }
  H(() => {
    ce(f, "aria-checked", t.stacking.on), _ = Fe(g, 1, "switch", null, _, { on: t.stacking.on });
  }), Z("click", f, () => u({ on: !t.stacking.on })), k(e, v), zt();
}
Nt(["click"]);
const tn = 4, pa = 220, Zs = {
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
const Sl = 28, el = 34, Xv = 24, Js = 28, eu = 14, ni = 6, Vv = 2, Zv = 300 / pa, Jv = 0.375, Qv = 0.95, $v = 2e-3, eg = 0.01, Ml = 8;
function Cr(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + Ml && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const ri = 2 ** 20;
function tg(e, t, r, a, s, o) {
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
      const g = d(v + 1, f), _ = o ? (Js + tn) * d(v, f) + eu * g : (Sl - tn) * g;
      return (r - tn * (f - v - 1) - _ + i[f - t] - i[v - t]) / (l[f - t] - l[v - t]);
    }
  };
}
function ng(e, t, r, a, { fill: s, starts: o, started: l }) {
  const i = t - e, c = new Uint8Array(i);
  for (let _ = e, w; _ < t; _ = w) {
    for (w = _ + 1; w < t && !o(w); ) w++;
    (!o(_) || s(_, w) < r * Qv) && c.fill(1, _ - e, w - e);
  }
  const u = (_) => _ === e || _ === t || o(_) || c[_ - e] === 1, d = new Float64Array(i + 1).fill(1 / 0), v = new Int32Array(i + 1), f = new Uint8Array(i + 1);
  d[0] = 0;
  for (let _ = e + 1; _ <= t; _++) {
    if (!u(_)) continue;
    const w = _ === t ? a : o(_), p = c[_ - 1 - e];
    for (let y = _ - 1; y >= e && !(c[y - e] !== p || p && l(y + 1, _)); y--) {
      if (!u(y)) continue;
      const S = s(y, _);
      let R = Math.log(S / r) ** 2;
      if (S < r && R >= d[_ - e]) break;
      let A = 0;
      if (S > r) {
        const C = $v + eg * (1 - r / S);
        _ === t && !a ? R = 0 : w && C < R && ([R, A] = [C, 1]);
      }
      const D = d[y - e] + R;
      D < d[_ - e] && (d[_ - e] = D, v[_ - e] = y, f[_ - e] = A);
    }
  }
  const g = [];
  for (let _ = t; _ > e; _ = g[0].from) {
    const w = v[_ - e];
    g.unshift({ from: w, to: _, height: s(w, _), short: f[_ - e] === 1 });
  }
  return g;
}
function rg(e, t, r, a, s, o, l, i, c) {
  const u = a || !l ? e.length : e.length - Ml, d = tg(e, t, r, o, l, i), v = c / (1 + Jv * c / r);
  let f = t, g = t;
  for (; f < u; ) {
    for (; g < u && d.wide(f, g) * v < r * ni; ) g++;
    const _ = d.wide(f, g) * v < r * ni;
    if (_ && !a) break;
    const w = ng(f, g, v, _, d);
    _ || (w.length = Math.max(1, w.length - Vv));
    for (const p of w) {
      const y = p.short || p.height > c * Zv;
      s(p.from, p.to, Math.round(y ? v : p.height), y), f = p.to;
    }
  }
  return f;
}
function tl(e, t, r, a, s, o, l = null, i = !1, c = pa) {
  const u = e[e.length - 1];
  let d = u ? u.top + u.height + tn : 0;
  return rg(t, r, a, s, (f, g, _, w = !1) => {
    const p = [];
    for (let S = f; l && S < g; S++) {
      const R = Cr(t, S, l), A = S > 0 ? Cr(t, S - 1, l) : void 0;
      R !== A && p.push({ at: S, day: R, month: A === void 0 || R?.slice(0, 7) !== A?.slice(0, 7) });
    }
    const y = p.length && !i ? el + (f > 0 ? Xv : 0) : 0;
    e.push({ top: d + y, height: _, from: f, to: g, lead: y, loose: w, days: p, beside: i }), d += y + _ + tn;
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
function ag(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function nl(e, t) {
  return Zs[e] ? ag(t, Zs[e].steps.length) : [];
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
const Fa = [95, 125, 165, pa, 290, 380], El = Fa.flatMap((e, t) => t ? [Math.round(Math.sqrt(Fa[t - 1] * e)), e] : [e]);
function Pa(e) {
  const t = (r) => Math.abs(Math.log(r / e));
  return El.reduce((r, a) => t(a) < t(r) ? a : r);
}
const hs = Fa[0], Tl = Fa[Fa.length - 1], nu = "photos.zoom";
function us(e, t, r = Fa) {
  const a = Pa(e);
  return (t > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function ru(e) {
  return 100 * Math.log(e / hs) / Math.log(Tl / hs);
}
function au(e) {
  return Math.round(hs * (Tl / hs) ** (e / 100));
}
function sg() {
  const e = Number(localStorage.getItem(nu));
  return e >= hs && e <= Tl ? e : pa;
}
function og(e) {
  return localStorage.setItem(nu, String(e)), e;
}
var lg = /* @__PURE__ */ T('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), ig = /* @__PURE__ */ T('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function ai(e, t) {
  Rt(t, !0);
  const r = (v, f = At, g = At, _ = At, w = At, p = At, y = At, S = At, R = At) => {
    const A = /* @__PURE__ */ I(() => us(t.size, f()));
    var D = lg(), C = h(D), U = h(C);
    H(() => {
      ce(D, "title", _()), ce(D, "aria-label", g()), ce(D, "aria-disabled", n(A) === null), ce(U, "x", w()), ce(U, "y", p()), ce(U, "width", y()), ce(U, "height", S()), ce(U, "rx", R());
    }), Z("click", D, () => n(A) !== null && t.onzoom(n(A))), k(v, D);
  }, a = /* @__PURE__ */ I(() => ru(t.size));
  function s(v) {
    const f = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[v.key];
    if (!f) return;
    v.preventDefault();
    const g = us(t.size, f, El);
    g !== null && t.onzoom(g);
  }
  var o = ig(), l = h(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = m(l, 2);
  let c;
  var u = m(h(i), 6), d = m(i, 2);
  r(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), H(
    (v) => {
      c = Dt(i, "", c, { "--at": n(a) / 100 }), ce(u, "aria-valuetext", `${v ?? ""} pixels tall`), zr(u, n(a));
    },
    [() => Pa(t.size)]
  ), Z("keydown", u, s), Z("input", u, (v) => t.onzoom(au(v.currentTarget.valueAsNumber))), k(e, o), zt();
}
Nt(["click", "keydown", "input"]);
var cg = /* @__PURE__ */ T('<span class="badge"> </span>'), ug = /* @__PURE__ */ T("Filters<!>", 1), dg = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), fg = /* @__PURE__ */ T('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), hg = /* @__PURE__ */ T('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), vg = /* @__PURE__ */ T('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), gg = /* @__PURE__ */ T('<button class="link svelte-zne36e">Clear all</button>'), pg = /* @__PURE__ */ T("<div><!> <!></div>"), mg = /* @__PURE__ */ T('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), _g = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), bg = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), wg = /* @__PURE__ */ T('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), yg = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), xg = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Sign out</span></button>'), kg = /* @__PURE__ */ T('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), Sg = /* @__PURE__ */ T('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Mg = /* @__PURE__ */ T('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Eg = /* @__PURE__ */ T('<button class="menu go">Stack these</button>'), Tg = /* @__PURE__ */ T('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Ag = /* @__PURE__ */ T('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Rg = /* @__PURE__ */ T('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), zg = /* @__PURE__ */ T('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Pg(e, t) {
  Rt(t, !0);
  const r = (G, he = At, je) => {
    let et = /* @__PURE__ */ gs(() => ol(je?.(), !1));
    var De = dg();
    let Me;
    var Pe = h(De);
    {
      var Ke = (gt) => {
        var Mt = un();
        H(() => B(Mt, n(Te))), k(gt, Mt);
      }, rt = (gt) => {
        var Mt = un("Style");
        k(gt, Mt);
      }, ht = (gt) => {
        var Mt = ug(), qt = m(Ze(Mt));
        {
          var Qt = (Lt) => {
            var Ht = cg(), oe = h(Ht);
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
      Q(Pe, (gt) => {
        he() === "sort" ? gt(Ke) : he() === "mix" ? gt(rt, 1) : he() === "filters" ? gt(ht, 2) : gt(ct, -1);
      });
    }
    H(() => {
      Me = Fe(De, 1, "menu svelte-zne36e", null, Me, { open: n(de) === he(), on: n(et) }), ce(De, "aria-expanded", n(de) === he());
    }), Z("click", De, (gt) => Ge(he(), gt)), k(G, De);
  };
  let a = J(t, "facets", 3, null), s = J(t, "filters", 19, () => ({})), o = J(t, "sort", 3, "newest"), l = J(t, "dates", 3, null), i = J(t, "stacking", 19, () => ({ on: !1, level: null })), c = J(t, "total", 3, null), u = J(t, "tiles", 3, null), d = J(t, "stacked", 3, null), v = J(t, "loading", 3, !1), f = J(t, "day", 3, null), g = J(t, "selecting", 3, !1), _ = J(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), w = J(t, "onfilter", 3, () => {
  }), p = J(t, "onsort", 3, () => {
  }), y = J(t, "mixes", 3, null), S = J(t, "mix", 19, () => ({})), R = J(t, "onmix", 3, () => {
  }), A = J(t, "ondates", 3, () => {
  }), D = J(t, "onstack", 3, () => {
  }), C = J(t, "onzoom", 3, () => {
  }), U = J(t, "onclear", 3, () => {
  }), q = J(t, "onday", 3, () => {
  }), O = J(t, "onleaveday", 3, () => {
  }), P = J(t, "onselecting", 3, () => {
  }), W = J(t, "oncopy", 3, () => {
  }), F = J(t, "ondeselect", 3, () => {
  }), $ = J(t, "onstackthese", 3, null), ee = J(t, "fixing", 3, !1), Se = J(t, "ontriage", 3, () => {
  }), le = J(t, "onsignout", 3, null), de = /* @__PURE__ */ ne(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), X = /* @__PURE__ */ ne(null), Re = /* @__PURE__ */ ne(0), fe = /* @__PURE__ */ ne(null);
  const me = /* @__PURE__ */ I(() => u() ?? c()), ke = /* @__PURE__ */ I(() => i().on ? d() ?? 0 : 0), ae = /* @__PURE__ */ I(() => Wc(a(), s())), we = /* @__PURE__ */ I(() => a()?.sorts ?? []), Te = /* @__PURE__ */ I(() => n(we).find((G) => G.value === o())?.label ?? o()), be = /* @__PURE__ */ I(() => Object.values(s()).reduce((G, he) => G + he.length, 0)), ge = /* @__PURE__ */ I(() => Gc(n(ae), s()));
  function Ne(G) {
    w()(G.dimension, s()[G.dimension].filter((he) => he !== G.value));
  }
  let $e = /* @__PURE__ */ ne(!1);
  const se = /* @__PURE__ */ I(() => n(de) === "filters" ? n($e) : n(ge).length > 0), Le = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, re = /* @__PURE__ */ I(() => Math.min(Le[n(de)] ?? 0, n(Re))), ze = /* @__PURE__ */ I(() => Math.max(0, Math.min((n(fe)?.offsetLeft ?? 0) - 13, n(Re) - n(re))));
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
  var at = zg();
  jt("keydown", cn, Ye), jt("pointerdown", cn, qe), jt("focusin", cn, nt);
  var st = Ze(at), dt = h(st), mt = h(dt);
  let Ae;
  var He = h(mt), Je = h(He), lt = h(Je), Qe = m(Je, 2), We = h(Qe), bt = m(Qe, 2);
  {
    var Tt = (G) => {
      var he = fg(), je = m(Ze(he), 2), et = h(je), De = m(je, 2), Me = h(De);
      H(
        (Pe) => {
          B(et, Pe), B(Me, n(ke) === 1 ? "stack" : "stacks");
        },
        [() => yt(n(ke))]
      ), k(G, he);
    };
    Q(bt, (G) => {
      n(ke) && G(Tt);
    });
  }
  nn(mt, (G) => rn?.(G));
  var vt = m(dt, 2), Y = h(vt);
  let V;
  var Ee = h(Y);
  {
    var Ie = (G) => {
      var he = hg(), je = Ze(he), et = h(je), De = m(je, 2), Me = h(De), Pe = m(Me, 2), Ke = h(Pe), rt = m(Pe, 2), ht = m(De, 2), ct = h(ht);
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
      var he = mg(), je = Ze(he), et = h(je);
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
      var Pe = m(De, 2);
      r(Pe, () => "filters", () => n(be) > 0);
      var Ke = m(Pe, 2);
      r(Ke, () => "stacks", () => !i().on);
      var rt = m(Ke, 2);
      let ht;
      var ct = m(rt, 2);
      {
        var gt = (oe) => {
          var Ce = pg();
          let Ue;
          var pt = h(Ce);
          _t(pt, 17, () => n(ge), (Ut) => Ut.dimension + " " + Ut.value, (Ut, Xt) => {
            var kn = vg(), In = h(kn), Br = h(In);
            H(() => {
              ce(kn, "title", `${n(Xt).title ?? ""}: ${n(Xt).label ?? ""}`), ce(kn, "aria-label", `Remove ${n(Xt).title ?? ""}: ${n(Xt).label ?? ""}`), B(Br, n(Xt).label);
            }), Z("click", kn, () => Ne(n(Xt))), k(Ut, kn);
          });
          var _e = m(pt, 2);
          {
            var Yt = (Ut) => {
              var Xt = gg();
              Z("click", Xt, () => U()()), k(Ut, Xt);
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
      }), Z("click", rt, () => P()(!g())), Z("click", Lt, (oe) => Ge("more", oe)), k(G, he);
    };
    Q(Ee, (G) => {
      f() ? G(Ie) : G(Ve, -1);
    });
  }
  nn(Y, (G) => rn?.(G));
  var ot = m(Y, 2);
  {
    var Be = (G) => {
      ts(G, {
        label: "Sort",
        get left() {
          return n(ze);
        },
        get width() {
          return n(re);
        },
        children: (he, je) => {
          var et = yg(), De = Ze(et);
          _t(De, 23, () => n(we), (Ke) => Ke.value, (Ke, rt, ht) => {
            var ct = _g();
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
            var Pe = (Ke) => {
              var rt = wg(), ht = m(h(rt), 2);
              _t(ht, 21, () => ml, (ct) => ct.value, (ct, gt) => {
                var Mt = bg();
                let qt;
                var Qt = h(Mt);
                H(() => {
                  qt = Fe(Mt, 1, "segment", null, qt, { on: n(gt).value === l() }), ce(Mt, "aria-checked", n(gt).value === l()), B(Qt, n(gt).label);
                }), Z("click", Mt, () => A()(n(gt).value)), k(ct, Mt);
              }), k(Ke, rt);
            };
            Q(Me, (Ke) => {
              l() !== null && Ke(Pe);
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
          return n(ze);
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
          return n(ze);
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
              return w();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, te = (G) => {
      ts(G, {
        label: "Stacks",
        get left() {
          return n(ze);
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
                return _();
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
          return n(ze);
        },
        get width() {
          return n(re);
        },
        children: (he, je) => {
          var et = Sg(), De = h(et);
          {
            var Me = (Ke) => {
              var rt = xg();
              Z("click", rt, () => le()()), k(Ke, rt);
            }, Pe = (Ke) => {
              var rt = kg(), ht = Ze(rt), ct = m(ht, 2);
              Z("click", ht, () => location.assign("/add")), Z("click", ct, () => Se()()), k(Ke, rt);
            };
            Q(De, (Ke) => {
              le() ? Ke(Me) : Ke(Pe, -1);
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
      var he = Rg(), je = h(he);
      {
        var et = (Me) => {
          var Pe = Tg(), Ke = Ze(Pe), rt = h(Ke), ht = h(rt), ct = m(rt, 2), gt = h(ct), Mt = m(ct, 2);
          {
            var qt = (Ce) => {
              var Ue = Mg(), pt = m(Ze(Ue), 2), _e = h(pt), Yt = m(pt, 2), Ut = h(Yt);
              H(
                (Xt) => {
                  B(_e, Xt), B(Ut, _().stacks === 1 ? "stack" : "stacks");
                },
                [() => yt(_().stacks)]
              ), k(Ce, Ue);
            };
            Q(Mt, (Ce) => {
              _().stacks && Ce(qt);
            });
          }
          var Qt = m(Ke, 2);
          {
            var Lt = (Ce) => {
              var Ue = Eg();
              H(() => Ue.disabled = ee()), Z("click", Ue, () => $()()), k(Ce, Ue);
            };
            Q(Qt, (Ce) => {
              $() && Ce(Lt);
            });
          }
          var Ht = m(Qt, 2), oe = m(Ht, 2);
          H(
            (Ce) => {
              B(ht, Ce), B(gt, _().photos === 1 ? "photo" : "photos");
            },
            [() => yt(_().photos)]
          ), Z("click", Ht, () => W()()), Z("click", oe, () => F()()), k(Me, Pe);
        }, De = (Me) => {
          var Pe = Ag(), Ke = m(Ze(Pe), 2);
          Z("click", Ke, () => P()(!1)), k(Me, Pe);
        };
        Q(je, (Me) => {
          _().photos ? Me(et) : Me(De, -1);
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
      Ae = Fe(mt, 1, "glass lifts tally svelte-zne36e", null, Ae, { paired: i().on, loading: v() }), ce(mt, "aria-busy", v()), B(lt, G), B(We, n(me) === 1 ? "photo" : "photos"), V = Fe(Y, 1, "glass lifts bar svelte-zne36e", null, V, { chipped: n(se) });
    },
    [() => n(me) === null ? "…" : yt(n(me))]
  ), Vr(vt, "clientWidth", (G) => x(Re, G)), k(e, at), zt();
}
Nt(["click"]);
function Cg(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Og(e, { delay: t = 0, duration: r = 400, easing: a = Cg, axis: s = "y" } = {}) {
  const o = getComputedStyle(e), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (y) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${y[0].toUpperCase()}${y.slice(1)}`
    )
  ), v = parseFloat(o[`padding${d[0]}`]), f = parseFloat(o[`padding${d[1]}`]), g = parseFloat(o[`margin${d[0]}`]), _ = parseFloat(o[`margin${d[1]}`]), w = parseFloat(
    o[`border${d[0]}Width`]
  ), p = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: r,
    easing: a,
    css: (y) => `overflow: hidden;opacity: ${Math.min(y * 20, 1) * l};${i}: ${y * c}px;padding-${u[0]}: ${y * v}px;padding-${u[1]}: ${y * f}px;margin-${u[0]}: ${y * g}px;margin-${u[1]}: ${y * _}px;border-${u[0]}-width: ${y * w}px;border-${u[1]}-width: ${y * p}px;min-${i}: 0`
  };
}
var Lg = /* @__PURE__ */ Nn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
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
  var a = Lg(), s = h(a);
  H(() => ce(s, "d", r[t.name])), k(e, a);
}
var Ng = /* @__PURE__ */ T('<div role="dialog" tabindex="-1"><!></div>');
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
  var o = Ng();
  let l;
  var i = h(o);
  bs(i, () => t.children), xn(o, (c) => x(a, c), () => n(a)), nn(o, (c) => rn?.(c)), H(() => {
    l = Fe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), ce(o, "aria-label", t.label);
  }), Z("keydown", o, function(...c) {
    wl?.apply(this, c);
  }), lr(1, o, () => s, () => ({ duration: 240 })), lr(2, o, () => s, () => ({ duration: 120 })), k(e, o), zt();
}
Nt(["keydown"]);
var Ig = /* @__PURE__ */ T('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function Dg(e, t) {
  Rt(t, !0);
  let r = /* @__PURE__ */ ne(!1);
  const a = /* @__PURE__ */ I(() => ru(t.size) / 100);
  function s(w) {
    const p = us(t.size, w);
    p !== null && t.onzoom(p);
  }
  function o(w) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[w.key];
    p && (w.preventDefault(), w.stopPropagation(), s(p));
  }
  var l = Ig();
  let i, c;
  var u = h(l), d = h(u);
  Qs(d, { name: "smaller" });
  var v = m(u, 2), f = m(h(v), 4), g = m(v, 2), _ = h(g);
  Qs(_, { name: "larger" }), H(
    (w, p) => {
      i = Fe(l, 1, "zoom svelte-ta6yz", null, i, { held: n(r) }), c = Dt(l, "", c, { "--at": n(a) }), u.disabled = w, ce(f, "aria-valuetext", `${t.size ?? ""} pixels tall`), zr(f, n(a) * 100), g.disabled = p;
    },
    [
      () => us(t.size, -1) === null,
      () => us(t.size, 1) === null
    ]
  ), Z("click", u, () => s(-1)), Z("input", f, (w) => t.onzoom(au(w.currentTarget.valueAsNumber))), Z("keydown", f, o), Z("pointerdown", f, () => x(r, !0)), Z("pointerup", f, () => x(r, !1)), jt("pointercancel", f, () => x(r, !1)), Z("change", f, () => x(r, !1)), Z("click", g, () => s(1)), k(e, l), zt();
}
Nt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const ka = (e, t = At, r = At, a = At, s) => {
  let o = /* @__PURE__ */ gs(() => ol(s?.(), !1));
  var l = Bg(), i = h(l);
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
  var o = Yg();
  _t(o, 21, r, (l) => l.value, (l, i) => {
    var c = Hg();
    let u;
    var d = h(c);
    H(() => {
      u = Fe(c, 1, "segment svelte-cmxzsd", null, u, { on: n(i).value === a() }), ce(c, "aria-checked", n(i).value === a()), B(d, n(i).label);
    }), Z("click", c, () => s()(n(i).value)), k(l, c);
  }), H(() => ce(o, "aria-label", t())), k(e, o);
};
var Fg = /* @__PURE__ */ T('<span class="badge svelte-cmxzsd"> </span>'), jg = /* @__PURE__ */ T('<button aria-haspopup="dialog"><!> <!></button>'), Bg = /* @__PURE__ */ T('<button class="tool svelte-cmxzsd"><!></button>'), qg = /* @__PURE__ */ T("<!> <!> <!>", 1), Hg = /* @__PURE__ */ T('<button role="radio" data-item=""> </button>'), Yg = /* @__PURE__ */ T('<div class="segments" role="radiogroup" data-row=""></div>'), Ug = /* @__PURE__ */ T('<button class="out svelte-cmxzsd">Sign out</button>'), Kg = /* @__PURE__ */ T('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Wg = /* @__PURE__ */ T('<div class="chips svelte-cmxzsd"></div>'), Gg = /* @__PURE__ */ T('<small class="svelte-cmxzsd"> </small>'), Xg = /* @__PURE__ */ T('<strong class="svelte-cmxzsd"> </strong> <!>', 1), Vg = /* @__PURE__ */ T('<strong class="svelte-cmxzsd">Tap photos</strong>'), Zg = /* @__PURE__ */ T('<button class="word go svelte-cmxzsd">Stack</button>'), Jg = /* @__PURE__ */ T('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), Qg = /* @__PURE__ */ T('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), $g = /* @__PURE__ */ T("<!> <!> <!> <!>", 1), ep = /* @__PURE__ */ T("<!> <!> <!> <!> <!>", 1), tp = /* @__PURE__ */ T('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), np = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), rp = /* @__PURE__ */ T('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), ap = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><!></section>'), sp = /* @__PURE__ */ T('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), op = /* @__PURE__ */ T('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), lp = /* @__PURE__ */ T('<div class="styles svelte-cmxzsd"><!></div>'), ip = /* @__PURE__ */ T('<div class="stacks svelte-cmxzsd"><!></div>'), cp = /* @__PURE__ */ T('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function up(e, t) {
  Rt(t, !0);
  const r = (j, te = At, ye = At, ve = At, pe) => {
    let G = /* @__PURE__ */ gs(() => ol(pe?.(), 0));
    var he = jg();
    let je;
    var et = h(he);
    Qs(et, {
      get name() {
        return ye();
      }
    });
    var De = m(et, 2);
    {
      var Me = (Pe) => {
        var Ke = Fg(), rt = h(Ke);
        H(() => B(rt, n(G))), k(Pe, Ke);
      };
      Q(De, (Pe) => {
        n(G) && Pe(Me);
      });
    }
    H(() => {
      je = Fe(he, 1, "tool svelte-cmxzsd", null, je, { on: n(le) === te() }), ce(he, "aria-label", ve()), ce(he, "aria-expanded", n(le) === te());
    }), Z("click", he, (Pe) => ze(te(), Pe)), k(j, he);
  }, a = (j) => {
    var te = qg(), ye = Ze(te);
    r(ye, () => "stacks", () => "stacks", () => "Stacks");
    var ve = m(ye, 2);
    r(ve, () => "zoom", () => "zoom", () => "Zoom");
    var pe = m(ve, 2);
    ka(pe, () => n(fe) === "dark" ? "sun" : "moon", () => n(fe) === "dark" ? "White background" : "Black background", () => () => x(fe, xl(n(fe) === "dark" ? "light" : "dark"), !0)), k(j, te);
  };
  let s = J(t, "facets", 3, null), o = J(t, "filters", 19, () => ({})), l = J(t, "sort", 3, "newest"), i = J(t, "dates", 3, null), c = J(t, "stacking", 19, () => ({ on: !1, level: null })), u = J(t, "total", 3, null), d = J(t, "tiles", 3, null), v = J(t, "stacked", 3, null), f = J(t, "loading", 3, !1), g = J(t, "day", 3, null), _ = J(t, "selecting", 3, !1), w = J(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = J(t, "onfilter", 3, () => {
  }), y = J(t, "onsort", 3, () => {
  }), S = J(t, "mixes", 3, null), R = J(t, "mix", 19, () => ({})), A = J(t, "onmix", 3, () => {
  }), D = J(t, "ondates", 3, () => {
  }), C = J(t, "onstack", 3, () => {
  }), U = J(t, "onzoom", 3, () => {
  }), q = J(t, "onclear", 3, () => {
  }), O = J(t, "onday", 3, () => {
  }), P = J(t, "onleaveday", 3, () => {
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
  const me = /* @__PURE__ */ I(() => d() ?? u()), ke = /* @__PURE__ */ I(() => c().on ? v() ?? 0 : 0), ae = /* @__PURE__ */ I(() => Wc(s(), o())), we = /* @__PURE__ */ I(() => Gc(n(ae), o())), Te = /* @__PURE__ */ I(() => _() && !g()), be = (j, te) => `${yt(j)} ${j === 1 ? te : te + "s"}`, ge = {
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
  function ze(j, te) {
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
  var qe = cp();
  jt("keydown", cn, Ge), jt("click", cn, it, !0);
  var nt = Ze(qe), at = h(nt);
  let st;
  var dt = h(at), mt = m(at, 2), Ae = h(mt), He = m(mt, 2);
  {
    var Je = (j) => {
      var te = Ug();
      Z("click", te, () => Se()()), k(j, te);
    };
    Q(He, (j) => {
      Se() && !g() && j(Je);
    });
  }
  var lt = m(He, 2);
  {
    var Qe = (j) => {
      var te = Wg();
      _t(te, 21, () => n(we), (ye) => ye.dimension + " " + ye.value, (ye, ve) => {
        var pe = Kg(), G = h(pe), he = h(G);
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
      var te = Qg(), ye = Ze(te);
      ka(ye, () => "close", () => "Stop selecting", () => () => W()(!1));
      var ve = m(ye, 2), pe = h(ve);
      {
        var G = (De) => {
          var Me = Xg(), Pe = Ze(Me), Ke = h(Pe), rt = m(Pe, 2);
          {
            var ht = (ct) => {
              var gt = Gg(), Mt = h(gt);
              H((qt) => B(Mt, qt), [() => be(w().stacks, "stack")]), k(ct, gt);
            };
            Q(rt, (ct) => {
              w().stacks && ct(ht);
            });
          }
          H((ct) => B(Ke, ct), [() => be(w().photos, "photo")]), k(De, Me);
        }, he = (De) => {
          var Me = Vg();
          k(De, Me);
        };
        Q(pe, (De) => {
          w().photos ? De(G) : De(he, -1);
        });
      }
      var je = m(ve, 2);
      {
        var et = (De) => {
          var Me = Jg(), Pe = Ze(Me), Ke = m(Pe, 2);
          {
            var rt = (ht) => {
              var ct = Zg();
              H(() => ct.disabled = ee()), Z("click", ct, () => $()()), k(ht, ct);
            };
            Q(Ke, (ht) => {
              $() && ht(rt);
            });
          }
          Z("click", Pe, () => F()()), k(De, Me);
        };
        Q(je, (De) => {
          w().photos && De(et);
        });
      }
      k(j, te);
    }, Y = (j) => {
      var te = $g(), ye = Ze(te);
      ka(ye, () => "close", () => "Back to all photos", () => () => P()());
      var ve = m(ye, 2);
      ka(ve, () => "back", () => "Previous day", () => () => O()(g().previous), () => !g().previous);
      var pe = m(ve, 2);
      ka(pe, () => "next", () => "Next day", () => () => O()(g().next), () => !g().next);
      var G = m(pe, 2);
      a(G), k(j, te);
    }, V = (j) => {
      var te = ep(), ye = Ze(te);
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
      ka(je, () => "select", () => "Select", () => () => W()(!0)), k(j, te);
    };
    Q(Tt, (j) => {
      n(Te) ? j(vt) : g() ? j(Y, 1) : j(V, -1);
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
          var ve = np(), pe = Ze(ve), G = m(h(pe), 2);
          {
            var he = (De) => {
              var Me = tp(), Pe = Ze(Me), Ke = h(Pe), rt = m(Pe, 2);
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
          var ve = op(), pe = m(Ze(ve), 2), G = h(pe);
          _t(G, 21, () => n($e), (Me) => Me.name, (Me, Pe) => {
            var Ke = rp();
            let rt;
            var ht = h(Ke), ct = h(ht);
            H(() => {
              rt = Fe(Ke, 1, "item svelte-cmxzsd", null, rt, { on: n(Pe) === n(se) }), ce(Ke, "aria-checked", n(Pe) === n(se)), B(ct, n(Pe).name);
            }), Z("click", Ke, () => n(Pe) !== n(se) && y()(n(Pe).ways[0].value)), k(Me, Ke);
          });
          var he = m(G, 2);
          {
            var je = (Me) => {
              var Pe = ap(), Ke = h(Pe);
              si(Ke, () => "Order", () => n(se).ways, l, y), k(Me, Pe);
            };
            Q(he, (Me) => {
              n(se) && Me(je);
            });
          }
          var et = m(he, 2);
          {
            var De = (Me) => {
              var Pe = sp(), Ke = m(h(Pe), 2);
              si(Ke, () => "Dates", () => ml, i, D), lr(3, Pe, () => Og, () => ({ duration: 200 })), k(Me, Pe);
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
          var ve = lp(), pe = h(ve);
          Jc(pe, {
            get groups() {
              return S();
            },
            get mix() {
              return R();
            },
            get onmix() {
              return A();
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
          var ve = ip(), pe = h(ve);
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
                return w();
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
          Dg(te, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return U();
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
  ), k(e, qe), zt();
}
Nt(["click"]);
const dp = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], oi = "That photo is no longer in the library.", li = "The file for that photo is not where it should be.", fp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": oi,
  "/api/reveal 404": oi,
  "/api/reveal 403": li,
  "/api/reveal 409": li
};
function hp(e) {
  const t = String(e), [, r, a] = t.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const s = dp.find(([o]) => r.startsWith(o))?.[1] ?? "That did not work.";
    return Number(a) < 500 ? { text: fp[`${r} ${a}`] ?? s, again: !1 } : { text: `${s} If it keeps happening, restart Photos.`, again: !0 };
  }
  return /failed to fetch|networkerror|load failed/i.test(t) ? { text: "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function vp(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function gp(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (C) => Math.sqrt(C) * 120, easing: l = vp } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= e.clientWidth, d /= e.clientHeight;
  var v = pp(e), f = e.clientWidth / r.width / v, g = e.clientHeight / r.height / v, _ = t.left + t.width * u, w = t.top + t.height * d, p = r.left + r.width * u, y = r.top + r.height * d, S = (_ - p) * f, R = (w - y) * g, A = t.width / r.width, D = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + R * R)) : o,
    easing: l,
    css: (C, U) => {
      var q = U * S, O = U * R, P = C + U * A, W = C + U * D;
      return `transform: ${c} translate(${q}px, ${O}px) scale(${P}, ${W});`;
    }
  };
}
function pp(e) {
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
function mp(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function _p(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function bp(e) {
  return { action: "remove", photos: [e.s] };
}
function wp(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function yp(e) {
  return e?.endsWith("-alone") ?? !1;
}
const xp = 25;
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
  for (let d = 0; d < xp && a < s; d++) {
    const v = (a + s) / 2;
    o(v) ? a = v : s = v;
  }
  const l = ii(e, t, a), i = (d) => d.reduce((v, f) => v + f, 0) + tn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (r - l.length * a - tn * (l.length - 1)) / 2;
  return l.flatMap((d, v) => {
    let f = c;
    return d.map((g) => {
      const _ = {
        x: Math.round(f),
        y: Math.round(u + v * (a + tn)),
        w: Math.round(g),
        h: Math.round(a)
      };
      return f += g + tn, _;
    });
  });
}
function ui(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function kp(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const Fs = [768, 1536], Sp = 0.9, jn = globalThis.document?.documentElement.dataset.hosted !== void 0, rl = (e, t = jn) => t ? `/p/384/${e}` : `/t/${e}.webp`, Mp = (e, t = jn) => t ? `/p/160/${e}` : `/t/${e}.webp`, aa = (e) => Fs.find((t) => e * Sp <= t) ?? Fs[Fs.length - 1], $s = (e, t = 1 / 0, r = jn) => r ? `/p/${aa(t)}/${e}` : `/${aa(t) === Fs[0] ? "m" : "d"}/${e}.webp`, To = (e) => {
  var t = Ep();
  k(e, t);
};
var Ep = /* @__PURE__ */ Nn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Tp = /* @__PURE__ */ T('<img class="thumb svelte-5g1i2z" alt="" draggable="false" decoding="sync" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Ap = /* @__PURE__ */ T('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Rp = /* @__PURE__ */ T('<div class="picture svelte-5g1i2z"><!></div>'), zp = /* @__PURE__ */ T('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Pp = /* @__PURE__ */ T('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Cp = /* @__PURE__ */ T('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Op = /* @__PURE__ */ T("<div><!> <!></div>"), Lp = /* @__PURE__ */ T('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Np = /* @__PURE__ */ T('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), Ip = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), Dp = /* @__PURE__ */ T('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), Fp = /* @__PURE__ */ T('<button class="reset svelte-5g1i2z" type="button"> </button>'), jp = /* @__PURE__ */ T('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function Bp(e, t) {
  Rt(t, !0);
  const r = (oe, Ce = At, Ue = At) => {
    var pt = Tp(), _e = Ze(pt), Yt = m(_e, 2);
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
  }), v = J(t, "fixing", 3, !1), f = J(t, "still", 3, !1), g = J(t, "back", 3, !1), _ = J(t, "forward", 3, !1), w = J(t, "onstep", 3, () => {
  }), p = J(t, "onreveal", 3, null), y = J(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ ne(Ot(document.documentElement.clientWidth)), R = /* @__PURE__ */ ne(Ot(document.documentElement.clientHeight));
  const A = 84, D = 44, C = /* @__PURE__ */ I(() => n(S) < 640), U = /* @__PURE__ */ I(() => n(C) ? 64 : 28), q = /* @__PURE__ */ I(() => n(C) ? 12 : 72), O = /* @__PURE__ */ I(() => a().length > 1), P = /* @__PURE__ */ I(() => n(O) ? `${a().length} photos in this stack` : "One photo"), W = /* @__PURE__ */ I(() => a().findIndex((oe) => oe.id === s()));
  let F = /* @__PURE__ */ ne(null), $ = /* @__PURE__ */ ne(Ot(/* @__PURE__ */ new Set()));
  const ee = /* @__PURE__ */ I(() => Math.max(0, n(S) - n(q) * 2)), Se = /* @__PURE__ */ I(() => Math.max(0, n(R) - n(U) - A)), le = /* @__PURE__ */ I(() => ci(a(), n(ee), n(Se)));
  let de = /* @__PURE__ */ ne(null);
  const X = /* @__PURE__ */ I(() => kp(a(), n(de))), Re = /* @__PURE__ */ I(() => n(le).map((oe, Ce) => Ce === n(X) ? ci([a()[Ce]], n(ee), n(Se))[0] : oe)), fe = /* @__PURE__ */ I(() => n(X) >= 0 ? `${n(X) + 1} of ${a().length}` : `${a().length} photos`), me = /* @__PURE__ */ I(() => a()[n(X) >= 0 ? n(X) : Math.max(0, n(W))]);
  function ke(oe, Ce, Ue) {
    const pt = oe.id === s() || Ue === n(X) ? o() : l().get(oe.id);
    return pt ? ui(
      {
        x: pt.left - n(q),
        y: pt.top - n(we) - n(U),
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
  const ze = (oe) => n(F)?.querySelectorAll(".frame")[oe];
  function Ge() {
    Le?.cancel(), Le = null, x(se, null);
  }
  async function it(oe, Ce) {
    const Ue = n(F).querySelector(".frames").getBoundingClientRect(), pt = ze(oe).getBoundingClientRect();
    if (Ge(), x(de, Ce, !0), $e() || (x(se, a()[oe].id, !0), await Xr(), !n(
      F
      // closed meanwhile
    ))) return;
    const _e = {
      x: pt.left - Ue.left,
      y: pt.top - Ue.top,
      w: pt.width,
      h: pt.height
    }, Yt = ze(oe)?.animate({ transform: [ui(_e, n(Re)[oe]) ?? "none", "none"] }, {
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
    await it(oe, null), Ye && n(F) && ze(oe)?.querySelector(".picture")?.focus({ preventScroll: !0 });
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
      w()(oe, Ce);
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
  var Y = jp();
  jt("keydown", cn, Tt), jt("pointerdown", cn, vt), jt("pointermove", cn, Ae);
  let V;
  Dt(Y, "", {}, { "--leave": "220ms" });
  var Ee = h(Y);
  let Ie, Ve;
  _t(Ee, 31, a, (oe) => oe.id, (oe, Ce, Ue) => {
    var pt = Op();
    let _e, Yt;
    var Ut = h(pt);
    {
      var Xt = (dn) => {
        var $t = Ap(), ir = h($t);
        r(ir, () => n(Ce), () => n(Re)[n(Ue)]), H(() => ce($t, "aria-label", n(Ue) === n(X) ? "Back to the whole stack" : `Enlarge photo ${n(Ue) + 1} of ${a().length}${n(Ue) === n(W) ? ", the cover" : ""}`)), Z("click", $t, (yr) => n(Ue) === n(X) ? nt() : qe(n(Ue), yr.detail === 0)), k(dn, $t);
      }, kn = (dn) => {
        var $t = Rp(), ir = h($t);
        r(ir, () => n(Ce), () => n(Re)[n(Ue)]), k(dn, $t);
      };
      Q(Ut, (dn) => {
        n(O) ? dn(Xt) : dn(kn, -1);
      });
    }
    var In = m(Ut, 2);
    {
      var Br = (dn) => {
        var $t = Cp();
        let ir;
        var yr = h($t);
        {
          var Zr = (cr) => {
            var Qn = zp(), Jr = h(Qn);
            To(Jr), k(cr, Qn);
          }, xr = (cr) => {
            var Qn = Pp(), Jr = h(Qn);
            To(Jr), Z("click", Qn, () => d()("cover", n(Ce))), k(cr, Qn);
          };
          Q(yr, (cr) => {
            n(Ue) === n(W) ? cr(Zr) : cr(xr, -1);
          });
        }
        var ma = m(yr, 2);
        H(() => ir = Fe($t, 1, "tools svelte-5g1i2z", null, ir, {
          small: n(Re)[n(Ue)].w < 264,
          tiny: n(Re)[n(Ue)].w < 130
        })), Z("click", ma, () => d()("remove", n(Ce))), k(dn, $t);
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
    ), Kd(pt, () => gp, () => ({ duration: n(X) >= 0 || $e() ? 0 : 220 })), k(oe, pt);
  });
  var ot = m(Ee, 2);
  let Be;
  var L = h(ot);
  {
    var j = (oe) => {
      var Ce = Lp(), Ue = h(Ce);
      H(() => B(Ue, n(fe))), k(oe, Ce);
    };
    Q(L, (oe) => {
      n(O) && oe(j);
    });
  }
  var te = m(L, 2), ye = h(te), ve = m(te, 2);
  {
    var pe = (oe) => {
      var Ce = Np(), Ue = Ze(Ce);
      let pt;
      var _e = h(Ue);
      To(_e);
      var Yt = m(_e, 1, !0), Ut = m(Ue, 2), Xt = h(Ut);
      H(() => {
        pt = Fe(Ue, 1, "crown svelte-5g1i2z", null, pt, { on: n(X) === n(W) }), ce(Ue, "aria-disabled", n(X) === n(W)), B(Yt, n(X) === n(W) ? "Cover" : "Make cover"), B(Xt, n(C) ? "Take out" : "Take out of stack");
      }), Z("click", Ue, () => n(X) !== n(W) && d()("cover", n(me))), Z("click", Ut, () => d()("remove", n(me))), k(oe, Ce);
    }, G = (oe) => {
      var Ce = Ip(), Ue = m(h(Ce)), pt = h(Ue);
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
      var Ce = Dp();
      H(() => ce(Ce, "title", n(O) && n(X) < 0 ? "Show the cover in its folder" : null)), Z("click", Ce, () => p()(n(me))), k(oe, Ce);
    };
    Q(he, (oe) => {
      p() && !(n(C) && n(X) >= 0) && oe(je);
    });
  }
  var et = m(he, 2);
  {
    var De = (oe) => {
      var Ce = Fp(), Ue = h(Ce);
      H(() => B(Ue, n(O) ? "Reset stack" : "Put back in stack")), Z("click", Ce, () => d()("reset")), k(oe, Ce);
    }, Me = /* @__PURE__ */ I(() => n(X) < 0 && u() && (n(O) || yp(u())));
    Q(et, (oe) => {
      n(Me) && oe(De);
    });
  }
  nn(ot, (oe) => rn?.(oe));
  var Pe = m(ot, 2);
  let Ke, rt;
  var ht = h(Pe);
  nn(ht, (oe) => rn?.(oe));
  var ct = m(Pe, 2);
  let gt, Mt;
  var qt = h(ct);
  nn(qt, (oe) => rn?.(oe));
  var Qt = m(ct, 2);
  let Lt;
  var Ht = h(Qt);
  nn(Ht, (oe) => rn?.(oe)), xn(Y, (oe) => x(F, oe), () => n(F)), H(
    (oe) => {
      V = Fe(Y, 1, "glass pane svelte-5g1i2z", null, V, {
        resting: n(dt),
        leaving: n(Je),
        still: f(),
        fixing: v()
      }), ce(Y, "aria-label", n(P)), Ie = Fe(Ee, 1, "frames svelte-5g1i2z", null, Ie, { one: n(X) >= 0, moving: n(se) !== null }), Ve = Dt(Ee, "", Ve, { inset: `${n(U) ?? ""}px ${n(q) ?? ""}px 84px` }), Be = Fe(ot, 1, "glass actions svelte-5g1i2z", null, Be, { narrow: n(C) }), B(ye, oe), Ke = Fe(Pe, 1, "lane svelte-5g1i2z", null, Ke, { narrow: n(C) }), rt = Dt(Pe, "", rt, {
        width: "44px",
        left: `${(n(C) ? n(q) : (n(q) - D) / 2) ?? ""}px`
      }), ce(ht, "title", `${n(X) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ce(ht, "aria-label", n(X) >= 0 ? "Previous in this stack" : "Previous"), ht.disabled = n(X) >= 0 ? n(X) === 0 : !g(), gt = Fe(ct, 1, "lane svelte-5g1i2z", null, gt, { narrow: n(C) }), Mt = Dt(ct, "", Mt, {
        width: "44px",
        right: `${(n(C) ? n(q) : (n(q) - D) / 2) ?? ""}px`
      }), ce(qt, "title", `${n(X) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ce(qt, "aria-label", n(X) >= 0 ? "Next in this stack" : "Next"), qt.disabled = n(X) >= 0 ? n(X) === a().length - 1 : !_(), Lt = Dt(Qt, "", Lt, {
        width: "44px",
        right: `${(n(C) ? n(q) : (n(q) - D) / 2) ?? ""}px`
      }), ce(Ht, "title", n(X) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(Te)?.day ? Lr(n(Te).day, n(C) ? "short" : "long") : ""
    ]
  ), Z("click", ht, () => We(-1)), Z("click", qt, () => We(1)), Z("click", Ht, Qe), Vr(Y, "clientWidth", (oe) => x(S, oe)), Vr(Y, "clientHeight", (oe) => x(R, oe)), k(e, Y), zt();
}
Nt(["click"]);
var qp = /* @__PURE__ */ T('<span class="err svelte-uzy12d"> </span>'), Hp = /* @__PURE__ */ T('<span class="muted svelte-uzy12d"> </span>'), Yp = /* @__PURE__ */ T(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), Up = /* @__PURE__ */ T('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function Kp(e, t) {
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
  var l = Up(), i = h(l), c = h(i), u = m(i, 2);
  {
    var d = (f) => {
      var g = qp(), _ = h(g);
      H(() => B(_, n(s))), k(f, g);
    }, v = (f) => {
      var g = Xn(), _ = Ze(g);
      {
        var w = (y) => {
          var S = Hp(), R = h(S);
          H(
            (A) => B(R, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${A ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), k(y, S);
        }, p = (y) => {
          var S = Yp(), R = h(S), A = h(R), D = m(R, 2), C = h(D);
          H(
            (U) => {
              B(A, U), B(C, n(r).command);
            },
            [() => yt(n(r).worklist)]
          ), k(y, S);
        };
        Q(_, (y) => {
          n(r).worklist === 0 ? y(w) : y(p, -1);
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
  }), Z("click", i, o), k(e, l), zt();
}
Nt(["click"]);
var Wp = /* @__PURE__ */ T("<button> </button>"), Gp = /* @__PURE__ */ T('<p class="bad svelte-1xjbga"> </p>'), Xp = /* @__PURE__ */ T('<p class="muted svelte-1xjbga"> </p>'), Vp = /* @__PURE__ */ Nn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), Zp = /* @__PURE__ */ Nn('<path d="m4 4 8 8M12 4l-8 8"></path>'), Jp = /* @__PURE__ */ Nn('<circle cx="8" cy="8"></circle>'), Qp = /* @__PURE__ */ T('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), $p = /* @__PURE__ */ T('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), e1 = /* @__PURE__ */ T(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), t1 = /* @__PURE__ */ T('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function n1(e, t) {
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
  var g = t1(), _ = Ze(g), w = h(_), p = h(w), y = m(w, 2);
  {
    var S = (ae) => {
      var we = Wp();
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
  var R = m(_, 2), A = h(R), D = h(A), C = h(D), U = m(D, 2);
  {
    var q = (ae) => {
      var we = Gp(), Te = h(we);
      H(() => B(Te, n(o))), k(ae, we);
    };
    Q(U, (ae) => {
      n(o) && ae(q);
    });
  }
  var O = m(U, 2), P = h(O);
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
    Q(P, (ae) => {
      n(a)?.state === "failed" ? ae(W) : n(a)?.state === "done" ? ae(F, 1) : n(c) && ae($, 2);
    });
  }
  var ee = m(O, 2);
  {
    var Se = (ae) => {
      var we = Xp(), Te = h(we);
      H(() => B(Te, n(a).error)), k(ae, we);
    };
    Q(ee, (ae) => {
      n(a)?.state === "failed" && ae(Se);
    });
  }
  var le = m(ee, 2);
  _t(le, 21, () => n(a)?.steps ?? [], nr, (ae, we) => {
    var Te = $p(), be = h(Te), ge = h(be), Ne = h(ge);
    {
      var $e = (st) => {
        var dt = Vp();
        k(st, dt);
      }, se = (st) => {
        var dt = Zp();
        k(st, dt);
      }, Le = (st) => {
        var dt = Jp();
        H(() => ce(dt, "r", n(we).state === "running" ? 4 : 2)), k(st, dt);
      };
      Q(Ne, (st) => {
        n(we).state === "done" ? st($e) : n(we).state === "failed" ? st(se, 1) : st(Le, -1);
      });
    }
    var re = m(be, 2), ze = h(re), Ge = m(ze), it = h(Ge), Ye = m(re, 2), qe = h(Ye), nt = m(Ye, 2);
    {
      var at = (st) => {
        var dt = Qp(), mt = m(h(dt), 2), Ae = h(mt);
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
      Fe(Te, 1, lo(n(we).state), "svelte-1xjbga"), B(ze, r[n(we).name] ?? n(we).name), B(it, `, ${n(we).state ?? ""}`), B(qe, n(we).seconds === null ? "" : n(we).seconds + " s");
    }), k(ae, Te);
  });
  var de = m(le, 2);
  {
    var X = (ae) => {
      var we = e1(), Te = m(h(we), 6), be = h(Te);
      H(() => B(be, `python -m photolib.restore_state ${n(u) ?? ""}`)), k(ae, we);
    };
    Q(de, (ae) => {
      n(u) && ae(X);
    });
  }
  var Re = m(de, 2), fe = h(Re), me = h(fe), ke = m(fe, 2);
  Qi(ke), xn(R, (ae) => x(l, ae), () => n(l)), H(() => {
    w.disabled = n(c), B(p, n(c) ? "Applying…" : "Apply to grid"), B(C, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), B(me, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), Z("click", w, f), jt("close", R, () => x(s, !1)), Z("click", R, (ae) => ae.target === n(l) && x(s, !1)), Z("click", ke, () => x(s, !1)), k(e, g), zt();
}
Nt(["click"]);
var r1 = /* @__PURE__ */ T('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), di = /* @__PURE__ */ T("<option> </option>"), a1 = /* @__PURE__ */ T('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), s1 = /* @__PURE__ */ T('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function o1(e, t) {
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), v = /* @__PURE__ */ I(() => r() ? i[r().column] ?? ["="] : ["="]), f = /* @__PURE__ */ I(() => !!r() && r().op !== "is null"), g = /* @__PURE__ */ I(() => (r()?.decision ?? "exclude") === "exclude"), _ = /* @__PURE__ */ I(() => {
    if (!s())
      return o() ? "Counting…" : n(g) ? "Excludes these files." : "Keeps these files.";
    const A = s().candidate_excluded_paths - s().excluded_paths, D = qn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!A) return "Changes nothing with your current rules.";
    const C = `${yt(Math.abs(A))} ${Math.abs(A) === 1 ? "file" : "files"} (${D})`;
    return A > 0 ? `Excludes ${C} more.` : `Brings back ${C}.`;
  });
  function w(A, D) {
    const C = { ...r(), [A]: D };
    if (A === "column") {
      const U = i[D] ?? ["="];
      U.includes(C.op) || (C.op = U[0]), C.value = d.has(D) ? 0 : "";
    }
    A === "op" && D === "is null" && (C.value = null), A === "value" && d.has(C.column) && (C.value = Number(D) || 0), t.onedit(C);
  }
  var p = Xn(), y = Ze(p);
  {
    var S = (A) => {
      var D = r1(), C = h(D), U = h(C), q = m(C, 2);
      H((O) => B(U, `Showing ${O ?? ""}.`), [() => Vs(r()).toLowerCase()]), Z("click", q, function(...O) {
        t.onclear?.apply(this, O);
      }), k(A, D);
    }, R = (A) => {
      var D = s1(), C = h(D), U = h(C), q = h(U);
      q.value = q.__value = "exclude";
      var O = m(q);
      O.value = O.__value = "include";
      var P;
      Rs(U);
      var W = m(U, 2);
      _t(W, 21, () => l, nr, (se, Le) => {
        var re = di(), ze = h(re), Ge = {};
        H(() => {
          B(ze, c[n(Le)]), Ge !== (Ge = n(Le)) && (re.value = (re.__value = n(Le)) ?? "");
        }), k(se, re);
      });
      var F;
      Rs(W);
      var $ = m(W, 2);
      _t($, 21, () => n(v), nr, (se, Le) => {
        var re = di(), ze = h(re), Ge = {};
        H(() => {
          B(ze, u[n(Le)]), Ge !== (Ge = n(Le)) && (re.value = (re.__value = n(Le)) ?? "");
        }), k(se, re);
      });
      var ee;
      Rs($);
      var Se = m($, 2);
      {
        var le = (se) => {
          var Le = a1();
          H(() => zr(Le, r().value ?? "")), Z("input", Le, (re) => w("value", re.currentTarget.value)), k(se, Le);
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
          P !== (P = r().decision ?? "exclude") && (U.value = (U.__value = r().decision ?? "exclude") ?? "", os(U, r().decision ?? "exclude")), F !== (F = r().column) && (W.value = (W.__value = r().column) ?? "", os(W, r().column)), ee !== (ee = r().op) && ($.value = ($.__value = r().op) ?? "", os($, r().op)), fe !== (fe = se) && (de.value = (de.__value = se) ?? "", os(de, se)), B(we, n(_)), ce(Te, "title", Le), B(be, re), ge.disabled = a(), B(Ne, a() ? "Saving…" : n(g) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => dv(r()),
          () => Vs(r())
        ]
      ), Z("change", U, (se) => w("decision", se.currentTarget.value)), Z("change", W, (se) => w("column", se.currentTarget.value)), Z("change", $, (se) => w("op", se.currentTarget.value)), Z("change", de, (se) => w("at", se.currentTarget.value)), Z("click", ge, function(...se) {
        t.onconfirm?.apply(this, se);
      }), Z("click", $e, function(...se) {
        t.onclear?.apply(this, se);
      }), k(A, D);
    };
    Q(y, (A) => {
      r() && t.screen.rule === !1 ? A(S) : r() && A(R, 1);
    });
  }
  k(e, p), zt();
}
Nt(["click", "change", "input"]);
var l1 = /* @__PURE__ */ T('<span class="svelte-aof9c2"> </span>'), i1 = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), c1 = /* @__PURE__ */ T('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), u1 = /* @__PURE__ */ T('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function d1(e, t) {
  Rt(t, !0);
  let r = J(t, "rules", 19, () => []), a = J(t, "unmatched", 3, null), s = J(t, "busy", 3, !1);
  var o = u1(), l = h(o), i = m(h(l));
  {
    var c = (w) => {
      var p = l1(), y = h(p);
      H(() => B(y, r().length)), k(w, p);
    };
    Q(i, (w) => {
      r().length && w(c);
    });
  }
  var u = m(l, 2), d = h(u), v = m(u, 2), f = h(v);
  _t(f, 19, r, (w) => w.id, (w, p, y) => {
    var S = i1(), R = h(S), A = h(R), D = m(R, 2), C = h(D), U = m(D, 2);
    let q;
    var O = h(U), P = m(U, 2), W = h(P), F = m(P, 2), $ = h(F), ee = m($, 2), Se = m(ee, 2);
    H(
      (le, de, X) => {
        B(A, n(y) + 1), ce(D, "title", n(p).predicate), B(C, le), q = Fe(U, 1, "dec svelte-aof9c2", null, q, { exclude: n(p).decision === "exclude" }), B(O, n(p).decision === "exclude" ? "Exclude" : "Keep"), B(W, `${de ?? ""} files · ${X ?? ""}`), $.disabled = s() || n(y) === 0, ce($, "aria-label", `Move rule ${n(y) + 1} up`), ee.disabled = s() || n(y) === r().length - 1, ce(ee, "aria-label", `Move rule ${n(y) + 1} down`), Se.disabled = s(), ce(Se, "aria-label", `Delete rule ${n(y) + 1}`);
      },
      [
        () => Vs(n(p).term),
        () => yt(n(p).paths),
        () => qn(n(p).bytes)
      ]
    ), Z("click", $, () => t.onmove(n(p), n(y) - 1)), Z("click", ee, () => t.onmove(n(p), n(y) + 1)), Z("click", Se, () => t.ondelete(n(p))), k(w, S);
  });
  var g = m(f, 2);
  {
    var _ = (w) => {
      var p = c1(), y = m(h(p), 6), S = h(y);
      H((R, A) => B(S, `${R ?? ""} files · ${A ?? ""}`), [
        () => yt(a().paths),
        () => qn(a().bytes)
      ]), k(w, p);
    };
    Q(g, (w) => {
      a() && w(_);
    });
  }
  H(() => B(d, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), k(e, o), zt();
}
Nt(["click"]);
function eo(e) {
  return e.k ?? e.s;
}
function Sa(e) {
  const t = e.m ?? [e];
  return {
    key: eo(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function f1(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || h1(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function h1(e, t) {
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
function v1(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function g1(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${su(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function su(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function p1(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return g1(e) + `
` + r;
}
function m1() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, u, d, v, f = null, g = !1, _ = pa) {
      (!(u === a && d === s && f === o && g === l && _ === i) || c[0] !== e[0] || c.length < r) && (t = [], r = 0, a = u, s = d, o = f, l = g, i = _), e = c, !(a <= 0) && (r = tl(t, e, r, a, v, s, o, l, i));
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
    step: (c, u, d, v) => _1({ rows: t, items: e, width: a, look: s }, c, u, d, v)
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
function _1({ rows: e, items: t, width: r, look: a }, s, o, l, i = null) {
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
  const _ = (y) => Math.max(y.x - g, g - y.x - y.w, 0);
  return { at: Nr(e[v], t, r, a).reduce(
    (y, S) => _(S) < _(y) ? S : y
  ).index, goal: g };
  function p(y) {
    return yn(e, y, y)[0];
  }
}
function b1(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: w, top: p }, y) => {
    if (!w) return;
    const S = w.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: w, top: p, end: Math.max(p, Math.min(t, e[y + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((w) => w.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((r - i * 24) / 12))), u = Math.min(36, Math.floor((r - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, r / i));
  const v = d ? s.find((w) => w.year === a) ?? s[0] : null, f = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let g = Math.max(0, Math.floor((r - f) / 2));
  return { rungs: s.map((w) => {
    const p = { year: w.year, y: g, tall: u + (w === v ? 12 * c : 0), slots: Array(12).fill(null) }, y = w === v ? c : Math.max(0, u - c) / 12;
    for (const S of w.held) {
      const R = Number(S.day.slice(5, 7)) - 1, A = l ? 11 - R : R;
      p.slots[A] = { ...S, y: g + c + A * y, tall: y };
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
var w1 = /* @__PURE__ */ T("<b> </b>"), y1 = /* @__PURE__ */ T("<div><span> </span> <!></div>"), x1 = /* @__PURE__ */ T('<div role="presentation" aria-hidden="true"></div>');
function k1(e, t) {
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
  const v = /* @__PURE__ */ I(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), f = /* @__PURE__ */ I(() => b1(r(), n(v), n(l), n(d))), g = /* @__PURE__ */ I(() => n(f).rungs), _ = /* @__PURE__ */ I(() => n(i) === null || !n(g).length ? null : Ro(n(f), n(i))), w = /* @__PURE__ */ I(() => {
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
  function A(W) {
    W.button !== 0 || !n(g).length || (W.preventDefault(), W.currentTarget.setPointerCapture(W.pointerId), x(c, !0), x(i, R(W), !0), y(Ro(n(f), n(i))));
  }
  function D(W) {
    const F = n(i);
    x(i, R(W), !0), n(c) && n(i) !== F && y(Ro(n(f), n(i)));
  }
  function C(W) {
    x(c, !1), x(i, null), W.pointerType !== "mouse" && x(u, !1);
  }
  function U() {
    n(c) || (x(u, !1), x(i, null));
  }
  var q = x1();
  let O, P;
  _t(q, 21, () => r().length > 1 ? n(g) : [], (W) => W.year, (W, F) => {
    const $ = /* @__PURE__ */ I(() => n(o)?.startsWith(n(F).year));
    var ee = y1();
    let Se, le;
    var de = h(ee);
    let X;
    var Re = h(de), fe = m(de, 2);
    _t(fe, 17, () => n(F).slots, nr, (me, ke, ae) => {
      var we = w1();
      let Te;
      Dt(we, "", {}, { "--slot": ae + 1 });
      var be = h(we);
      H(
        (ge) => {
          Te = Fe(we, 1, "svelte-13u5rpl", null, Te, ge), B(be, n(ke) ? n(w)[ae] : "");
        },
        [
          () => ({
            none: !n(ke),
            here: n($) && n(ke)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(ke) && n(ke).day === n(_)?.day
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
          aim: n(_)?.day.startsWith(n(F).year)
        }),
        () => n(F).year.slice(2)
      ]
    ), k(W, ee);
  }), H(() => {
    O = Fe(q, 1, "edge svelte-13u5rpl", null, O, { using: n(u) }), ce(q, "hidden", a()), P = Dt(q, "", P, { "--pitch": `${n(f).pitch ?? ""}px` });
  }), jt("pointerenter", q, () => x(u, !0)), Z("pointerdown", q, A), Z("pointermove", q, D), Z("pointerup", q, C), jt("pointercancel", q, C), jt("pointerleave", q, U), Vr(q, "clientHeight", (W) => x(l, W)), k(e, q), zt();
}
Nt(["pointerdown", "pointermove", "pointerup"]);
const S1 = 1.35, M1 = 1.55, E1 = 1.1, T1 = 25, A1 = 15;
function R1({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? T1 : A1, l = a / 1e3, i = Math.log(e / r), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, v = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(v) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(d), speed: v };
}
function hi(e, t, r = null) {
  const a = t > e, s = (i, c) => a ? i / c : c / i, o = El.filter((i) => s(i, e) > 1);
  a || o.reverse();
  const l = o.filter((i) => s(i, e) <= (r ? M1 : S1));
  return r ? l.find((i) => s(r(i), r(e)) >= E1) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const vi = (e, t, r) => Math.log(e / t) / Math.log(r / t);
function z1(e, t) {
  if (!e) return 1;
  const r = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function P1({ middle: e, y: t, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, t - e));
}
function C1(e, t, r, a) {
  const s = (w, p) => {
    const y = w.rows[p];
    return Nr(y, w.items, w.width, w.look).map(({ index: S, x: R, w: A, dy: D }) => ({
      index: S,
      x: R,
      y: y.top + D,
      w: A,
      h: y.height - D,
      top: y.top
    }));
  }, o = yn(e.rows, ...r), l = yn(t.rows, ...a);
  if (!o || !l) return [];
  const i = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = L1(e.rows, t.rows, i, c, e.middle, r[1] - r[0]), v = [], f = ({ x: w, w: p }) => w + p <= 0 || w >= e.width, g = (w, [p, y]) => w.top + w.height >= p && w.top <= y;
  for (const [w, p] of u) {
    if (!g(e.rows[w], r) && !g(t.rows[p], a)) continue;
    const y = s(e, w), S = s(t, p), R = Math.max(y[0].index, S[0].index), A = Math.min(y[y.length - 1].index, S[S.length - 1].index), D = (C, U) => C[U - C[0].index];
    for (const C of y) {
      const { index: U } = C, q = U >= R && U <= A, O = U < R ? R : A, P = q ? D(S, U) : gi(C, D(y, O), D(S, O));
      v.push({ index: U, a: C, b: P, only: q ? 0 : -1, fade: q || f(P) ? 0 : -1 });
    }
    for (const C of S) {
      const { index: U } = C;
      if (U >= R && U <= A) continue;
      const q = U < R ? R : A, O = gi(C, D(S, q), D(y, q));
      v.push({ index: U, a: O, b: C, only: 1, fade: f(O) ? 0 : 1 });
    }
  }
  const _ = (w, p, y, S, R) => {
    const [A, D] = to(w.rows, i, c);
    for (let C = A; C <= D; C++) {
      if (S.has(C) || !g(w.rows[C], y)) continue;
      const U = N1(w, p, S, C);
      for (const q of s(w, C)) {
        const O = U(q);
        v.push({ index: q.index, a: R < 0 ? q : O, b: R < 0 ? O : q, only: R, fade: R });
      }
    }
  };
  return _(e, t, r, u, -1), _(t, e, a, d, 1), v;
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
function O1(e, t, r) {
  let [a] = to(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function L1(e, t, r, a, s = 0, o = 1 / 0) {
  const [l, i] = to(e, r, a), [c, u] = to(t, r, a), d = [];
  for (let g = l, _ = c; g <= i && _ <= u; ) {
    const w = Math.min(e[g].to, t[_].to) - Math.max(e[g].from, t[_].from), p = Math.abs(e[g].top + e[g].height / 2 - s);
    w > 0 && d.push({ i: g, j: _, worth: w / (1 + 2 * p / o) }), e[g].to < t[_].to ? g++ : _++;
  }
  d.sort((g, _) => _.worth - g.worth);
  const v = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map();
  for (const { i: g, j: _ } of d)
    v.has(g) || f.has(_) || (v.set(g, _), f.set(_, g));
  return { ofA: v, ofB: f };
}
function gi(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function N1(e, t, r, a) {
  const s = t.size / e.size, o = (f) => f.top + f.height / 2, l = (f) => {
    for (let g = a + f; e.rows[g] && Math.abs(g - a) < 12; g += f)
      if (r.has(g)) return { here: o(e.rows[g]), there: o(t.rows[r.get(g)]) };
    return null;
  }, i = o(e.rows[a]), c = l(-1), u = l(1), d = c ?? u ?? { here: e.middle, there: t.middle }, v = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (f) => ({ ...f, y: f.y + v - i, top: f.top + v - i });
}
const sa = 640, I1 = sa * sa / 2, Er = 32, pi = 24, mi = 8, D1 = 3, F1 = 15e3, j1 = 2, B1 = 4, q1 = 80;
function H1(e, t, r) {
  const a = e.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let v = [], f = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), _ = /* @__PURE__ */ new Set(), w = 0, p = 0, y = 0, S = 0, R = !1, A = !1;
  function D(F) {
    if (!A) {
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
    for (; !A && y < D1 && u.length < mi * 2; ) {
      const $ = [];
      for (const ee of v)
        if (!(o.has(ee) || i.has(ee) || F - (c.get(ee) ?? -1 / 0) < F1) && $.push(ee) === mi)
          break;
      if (!$.length) return;
      for (const ee of $) i.add(ee);
      U($);
    }
  }
  async function U(F) {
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
        u.push({ hash: le, data: ee.subarray(Se, Se += I1) });
      });
    } catch {
      for (const $ of F)
        c.set($, performance.now()), i.delete($);
    }
    y--, !A && (u.length && !S && (S = requestAnimationFrame(P)), C());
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
  function P() {
    if (S = 0, A) return;
    for (; d.length && e.getSyncParameter(d[0], e.SYNC_STATUS) === e.SIGNALED; )
      e.deleteSync(d.shift());
    const F = performance.now() + 2;
    for (; u.length && d.length < B1 && performance.now() < F; ) {
      for (let $ = 0; $ < j1 && u.length; ) {
        const { hash: ee, data: Se } = u.shift();
        if (i.delete(ee), !f.has(ee)) continue;
        const le = q();
        if (le === null) {
          c.set(ee, performance.now());
          continue;
        }
        e.bindTexture(a, s[Math.floor(le / Er)]), e.compressedTexSubImage3D(a, 0, 0, 0, le % Er, sa, sa, 1, t, Se), o.set(ee, le), _.add(ee), $++;
      }
      d.push(e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE, 0)), e.flush();
    }
    u.length && (S = requestAnimationFrame(P)), _.size && !p && (p = setTimeout(W, Math.max(0, w + q1 - performance.now()))), C();
  }
  function W() {
    p = 0, w = performance.now();
    const F = _;
    _ = /* @__PURE__ */ new Set(), r(F);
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
      A = !0, cancelAnimationFrame(S), clearTimeout(p), u.length = 0, o.clear();
    }
  };
}
const Ur = 256, _i = Ur * Ur / 2, Y1 = 0.9, Ma = 256, U1 = 128, K1 = 64, bi = 2, W1 = 2, G1 = 5e3, X1 = 8, V1 = 16, Z1 = 4, J1 = 5, wi = 1, yi = [4, 4, 4, 4, 3, 2], zo = 21, Q1 = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, $1 = 12, em = `#version 300 es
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
}`, tm = `#version 300 es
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
const al = (e) => e > Ur * Y1;
function nm(e, t, r, a, s) {
  const o = s ? r - t * (1 + wi) : t * wi;
  return Math.round(Math.max(0, Math.min(e - o, a - r)));
}
function rm(e) {
  const t = e.createProgram();
  for (const [r, a] of [[e.VERTEX_SHADER, em], [e.FRAGMENT_SHADER, tm]]) {
    const s = e.createShader(r);
    e.shaderSource(s, a), e.compileShader(s), e.attachShader(t, s);
  }
  return e.linkProgram(t), e.getProgramParameter(t, e.LINK_STATUS) ? t : null;
}
function am(e, t) {
  const r = document.createElement("canvas");
  r.className = "painted", r.setAttribute("aria-hidden", "true");
  const a = r.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = a?.getExtension("WEBGL_compressed_texture_s3tc"), o = a && s ? rm(a) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), f = [];
  let g = 0, _ = !1, w = !1;
  a.useProgram(o);
  const p = (Ae) => a.getUniformLocation(o, Ae), y = p("size"), S = p("from"), R = p("to"), A = p("turn"), D = p("spread"), C = p("side"), U = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, U);
  for (const Ae of yi.keys())
    a.enableVertexAttribArray(Ae), a.vertexAttribDivisor(Ae, 1);
  a.enable(a.BLEND);
  const q = H1(a, l, (Ae) => {
    for (const He of Ae) Ne.has(He) && (se = !0);
    se && t.arrived();
  }), O = [];
  let P = 0, W = !1, F = 0, $ = 0;
  function ee() {
    for (; !w && !_ && !W && P < bi && P + O.length < bi + W1; ) {
      const Ae = t.next(K1);
      if (!Ae.length) break;
      for (const He of Ae) d.add(He);
      le(Ae);
    }
    w || P || O.length || (v.size && !_ && !$ && F < X1 && ($ = setTimeout(Se, G1 * 2 ** Math.min(F++, 4))), t.idle());
  }
  function Se() {
    clearTimeout($), $ = 0, W = !1;
    for (const Ae of v) d.delete(Ae);
    v.clear(), ee();
  }
  async function le(Ae) {
    P++;
    try {
      const He = await fetch("/g?s=" + Ae.join("."));
      if (!He.ok) throw new Error(String(He.status));
      const Je = new Uint8Array(await He.arrayBuffer()), lt = Ae.filter((Qe, We) => Je[We] === 1);
      lt.length && (O.push({ hashes: lt, data: Je.subarray(Ae.length) }), F = 0), Ae.forEach((Qe, We) => Je[We] === 1 || v.add(Qe));
    } catch {
      for (const He of Ae) v.add(He);
      W = !0;
    }
    P--, !w && (O.length && Re(), ee());
  }
  const de = [];
  let X = 0;
  function Re() {
    !X && !w && (X = requestAnimationFrame(fe));
  }
  function fe() {
    if (X = 0, w) return;
    for (; de.length && a.getSyncParameter(de[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(de.shift());
    const Ae = performance.now() + 2;
    let He = !1;
    for (; O.length && !_ && de.length < Z1 && performance.now() < Ae; ) {
      const Je = O[0], lt = g % Ma;
      if (lt === 0 && !me()) break;
      const Qe = Math.min(V1, Je.hashes.length, Ma - lt);
      a.bindTexture(i, f[Math.floor(g / Ma)]), a.compressedTexSubImage3D(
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
    _ && (O.length = 0), He && t.arrived(), O.length && Re(), ee();
  }
  function me() {
    if (f.length >= U1)
      return _ = !0, !1;
    const Ae = a.createTexture();
    return a.bindTexture(i, Ae), a.texStorage3D(i, 1, l, Ur, Ur, Ma), a.getError() !== a.NO_ERROR ? (a.deleteTexture(Ae), _ = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), f.push(Ae), !0);
  }
  let ke = 0, ae = 0, we = 0, Te = 0, be = !0;
  const ge = /* @__PURE__ */ new Set(), Ne = /* @__PURE__ */ new Set();
  let $e = /* @__PURE__ */ new Set(), se = !1, Le = "";
  function re() {
    const Ae = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ae === Le && !be) return !1;
    Le = Ae;
    const { rim: He, ink: Je, drops: lt, shine: Qe, dim: We } = Q1[Le];
    return a.uniform1f(p("px"), Te), a.uniform4fv(p("rim"), He), a.uniform3fv(p("shadow"), Je), a.uniform3fv(p("drops"), lt), a.uniform1f(p("shine"), Qe), a.uniform1f(p("dim"), We), !0;
  }
  function ze(Ae, He, Je) {
    He === ae && Ae === we && Je === Te || (ae = He, we = Ae, Te = Je, r.width = Math.round(Ae * Je), r.height = Math.round(He * Je), r.style.width = Ae + "px", r.style.height = He + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(y, r.width, r.height), be = !0);
  }
  function Ge({ rows: Ae, items: He, width: Je, look: lt, top: Qe, upward: We, vh: bt, whole: Tt, between: vt }) {
    if (w || Je <= 0) return;
    const Y = window.devicePixelRatio || 1, V = Math.min(bt * J1, Math.ceil(Tt), Math.floor(c / Y));
    if (r.hidden = V <= 0, r.hidden) return;
    ze(Je, V, Y), re() && (be = !0);
    const Ee = nm(Qe, bt, ae, Tt, We), Ie = Qe - ke < bt * (We ? 2 : 0.25) && ke > 0 || ke + ae - Qe - bt < bt * (We ? 0.25 : 2) && ke + ae < Tt;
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
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, U), a.bufferData(a.ARRAY_BUFFER, Be.data, a.STREAM_DRAW), Ye(Be);
  }
  function it(Ae, He, Je, lt, Qe) {
    const We = Te;
    ge.clear(), Ne.clear(), $e = /* @__PURE__ */ new Set(), se = !1;
    const bt = [[], []];
    let Tt = 0;
    const vt = (Ie, Ve, ot, Be, L, j, te) => {
      let ye = u.get(Ie.s);
      ye === void 0 && (ge.add(Ie.s), ye = u.get(Ve.s), Ie = Ve);
      let ve = ye === void 0 ? null : f[Math.floor(ye / Ma)], pe = ye === void 0 ? -1 : ye % Ma;
      const G = al(Math.max(Be.w, Be.h, L.w, L.h) * We);
      if (j <= 0 && (G || ye === void 0)) {
        const Ke = q.find(Ie.s);
        Ke && ({ texture: ve, layer: pe } = Ke), G && (Ke ? $e : Ne).add(Ie.s);
      }
      const [he, je] = xi(Ie, Be.w, Be.h), [et, De] = Be === L ? [he, je] : xi(Ie, L.w, L.h), Me = bt[te ? 0 : 1][Math.max(0, j)] ??= /* @__PURE__ */ new Map();
      let Pe = Me.get(ve);
      Pe || Me.set(ve, Pe = []), Pe.push(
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
    const Y = new Float32Array(Tt * zo);
    let V = 0;
    for (const Ie of bt.flat())
      for (const Ve of Ie?.values() ?? [])
        Y.set(Ve, V), V += Ve.length;
    const Ee = bt.map(
      (Ie) => Ie.filter(Boolean).map(
        (Ve) => [...Ve].map(([ot, Be]) => ({ texture: ot, floats: Be.length }))
      )
    );
    return { data: Y, passes: Ee };
  }
  function Ye({ passes: Ae }) {
    let He = 0;
    for (const Je of Ae)
      for (const lt of Je) {
        Je.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(D, $1 * Te), qe(He, lt.reduce((Qe, { floats: We }) => Qe + We, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(D, 0);
        for (const { texture: Qe, floats: We } of lt)
          a.bindTexture(i, Qe), a.uniform1f(C, f.includes(Qe) ? Ur : q.SIDE), qe(He, We), He += We;
      }
  }
  function qe(Ae, He) {
    let Je = Ae * 4;
    yi.forEach((lt, Qe) => {
      a.vertexAttribPointer(Qe, lt, a.FLOAT, !1, zo * 4, Je), Je += lt * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, He / zo);
  }
  const nt = a.createBuffer();
  let at = null;
  function st(Ae, He, Je, { width: lt, top: Qe, vh: We }) {
    if (w) return;
    const bt = window.devicePixelRatio || 1;
    r.hidden = !1, ze(lt, Math.max(ae, We), bt), (Qe < ke || Qe + We > ke + ae) && (ke = Qe < ke ? Qe : Qe + We - ae, r.style.transform = "translateY(" + ke + "px)"), re(), be = !0, a.bindBuffer(a.ARRAY_BUFFER, nt), (at?.near !== Ae.near || se) && (at = { near: Ae.near, set: it(Ae.near, Ae.items, Ae.look, ...Ae.down) }, a.bufferData(a.ARRAY_BUFFER, at.set.data, a.STATIC_DRAW), q.pin($e)), a.uniform1f(S, (He[0] + Qe - ke) * bt), a.uniform1f(R, (He[1] + Qe - ke) * bt), a.uniform1f(A, Je), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((ke + ae - Qe - We) * bt), r.width, Math.ceil(We * bt) + 1), Ye(at.set), a.disable(a.SCISSOR_TEST);
  }
  function dt() {
    at = null, q.pin(/* @__PURE__ */ new Set()), a.uniform1f(S, 0), a.uniform1f(A, 0), be = !0;
  }
  function mt() {
    w = !0, clearTimeout($), cancelAnimationFrame(X), O.length = 0, u.clear(), q.stop(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    w || (mt(), t.lost());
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
const Si = 2500, sm = 6e4, Mi = 2, om = 200, Ei = 0.5, lm = 2, im = 2, cm = 3e3, um = 4, Ti = 1, Po = 2, Ai = 4, dm = 3e7, Co = 1.2, Ps = 110, fm = 40, hm = 2200, Ri = 120, vm = 450, gm = 4, pm = 80, zi = 150, Pi = 4, Ci = 1, mm = 200, an = /* @__PURE__ */ new WeakMap();
function _m(e) {
  return an.get(e).photo.getBoundingClientRect();
}
function bm(e) {
  const { cards: t } = an.get(e), r = /* @__PURE__ */ new Map();
  for (const a of t)
    a.hidden || r.set(Number(a.dataset.id), a.getBoundingClientRect());
  return r;
}
function wm(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null, v = 0, f = r.look ?? "plain", g = r.order ?? null, _ = r.beside ?? !1, w = r.tall ?? pa, p = Pa(w), y = 0, S = null, R = null, A = null, D = null, C = !1, U = !1, q = 0, O = 0, P = 0, W = r.onState || (() => {
  }), F = !0, $ = 0, ee = !1, Se = !1, le = !1;
  function de(b) {
    if (q <= 0) return;
    const M = s.length, z = _e ? _e.began : p;
    if (v = tl(s, a, v, q, b, f, g, _, z), s.length > M) {
      const N = s[s.length - 1];
      y = N.top + N.height + tn;
      for (const K of s.slice(M)) o.push(...Mo(K, a, q, f));
    }
    Re();
  }
  function X() {
    if (R === null || C || q <= 0 || v >= R) return 0;
    const b = s.length ? v / s.length : Math.max(1, q / p), M = s.length ? y / s.length : p + tn, z = Math.round((R - v) / b * M);
    return Math.max(0, Math.min(z, dm - y));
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
    const z = document.createElement("div");
    z.className = "tile-photo";
    const N = document.createElement("img");
    return N.decoding = "async", N.draggable = !1, N.addEventListener("load", () => {
      an.get(M).thumbed = !0, it(M);
    }), N.addEventListener("error", () => M.classList.add("missing")), z.appendChild(N), M.appendChild(z), an.set(M, { img: N, photo: z, cards: [], frames: [], sharp: null, coming: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1 }), r.extend && r.extend(M), M;
  }
  function ke(b, M, z = !1) {
    const N = an.get(M);
    for (const K of [N.img, ...N.cards.map((ue) => ue.firstChild)])
      K.complete || K.removeAttribute("src");
    if (Ge(N), N.asked = N.thumbed = !1, M.classList.remove("loaded", "missing", "error", "found"), N.photo.style.backgroundImage = "", l.delete(b), N.kept = z && !M.contains(document.activeElement), N.kept) {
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
    const z = an.get(b);
    for (; z.cards.length < M; ) {
      const N = document.createElement("div");
      N.className = "print", N.hidden = !0;
      const K = document.createElement("img");
      K.decoding = "async", K.draggable = !1, K.fetchPriority = "low", K.addEventListener("load", () => {
        N.classList.add("in"), ae(b);
      }), K.addEventListener("error", () => ae(b)), N.appendChild(K), b.insertBefore(N, b.firstChild), N.style.setProperty("--deep", String(z.cards.length + 1)), z.cards.push(N);
    }
    z.tally || (z.tally = document.createElement("span"), z.tally.className = "tally-chip", z.tally.textContent = "0", z.photo.appendChild(z.tally));
  }
  function Te(b, M, z, N, K) {
    const ue = an.get(b);
    z.length && we(b, z.length), b.classList.remove("dealt"), ue.frames = z, ue.w = N, ue.h = K;
    for (const xe of ue.cards)
      xe.hidden || (xe.hidden = !0, xe.className = "print");
    ue.tally && (ue.tally.firstChild.data = String(M.n));
  }
  function be(b, M) {
    const z = tu(f, b.frames.length, b.w, b.h);
    b.frames.forEach((N, K) => {
      const ue = b.cards[K];
      ue.dataset.id = String(N.id), ue.className = M ? "print" : "print prompt", ue.style.setProperty("--rest", at(z[K].rest)), ue.style.setProperty("--open", at(z[K].open)), ue.hidden = !1, ue.firstChild.src = Mp(N.s);
    });
  }
  const ge = /* @__PURE__ */ new Set(), Ne = /* @__PURE__ */ new Map();
  let $e = 0;
  const se = (b, M) => r.sharp && !ge.has(b.s) && Wv(b, M.w, M.h, devicePixelRatio);
  function Le(b = fe()) {
    if (!r.sharp || !F || _e || d && He >= Co) return;
    const M = window.innerHeight, z = d ? 0 : Math.min(M, He * zi) * (ee ? -1 : 1), N = [];
    for (const [K, ue] of l) {
      const xe = an.get(ue), Xe = a[K];
      if (!xe.edge && !se(Xe, xe)) continue;
      const tt = xe.y + xe.h / 2 - b - M / 2, ut = Math.abs(tt - z) - xe.h / 2, Pt = Math.max(xe.w, xe.h) * devicePixelRatio;
      xe.edge && ut > M * 2 ? (Ge(xe), it(ue)) : aa(Pt) > xe.edge && ut < M && N.push({ el: ue, item: Xe, away: ut, long: Pt });
    }
    N.sort((K, ue) => K.away - ue.away);
    for (const { el: K, item: ue, long: xe } of N.slice(0, gm - $e)) re(K, ue.s, xe);
  }
  async function re(b, M, z) {
    const N = an.get(b), K = new Image();
    N.coming?.removeAttribute("src"), N.coming = K, N.edge = aa(z), K.alt = "", K.draggable = !1, K.src = $s(M, z), $e++;
    try {
      await K.decode().catch((ue) => {
        if (N.coming !== K || jn || N.edge === aa(1 / 0)) throw ue;
        return N.edge = aa(1 / 0), K.src = $s(M), K.decode();
      }), N.coming === K && ze(N, M, K);
    } catch {
      N.coming === K && (N.coming = null, N.sharp || (N.edge = 0, ge.add(M)));
    }
    it(b), $e--, Le();
  }
  function ze(b, M, z) {
    b.sharp?.remove(), b.sharp = z, b.coming = null, b.img.after(z), Ne.delete(M), Ne.set(M, { img: z, edge: b.edge }), Ne.size > pm && Ne.delete(Ne.keys().next().value);
  }
  function Ge(b) {
    b.sharp?.remove(), b.coming?.removeAttribute("src"), b.sharp = b.coming = null, b.edge = 0;
  }
  function it(b) {
    const M = an.get(b), z = a[Number(b.dataset.index)];
    if (!z || !M.thumbed) return;
    const N = !M.sharp && b.classList.contains("backed") && d?.clear(z.s) && se(z, M);
    b.classList.toggle("loaded", !N);
  }
  let Ye = null, qe = 0;
  function nt(b, M) {
    if (!d) return;
    const z = He === 0;
    if (clearTimeout(qe), z || (qe = setTimeout(() => {
      !F || _e || (He = 0, nt(fe(), window.innerHeight));
    }, Ps)), Ye && Ye.tall === p && Ye.still === z && Ye.count === s.length && Math.abs(Ye.top - b) < M / 4) return;
    Ye = { top: b, tall: p, still: z, count: s.length };
    const K = ee ? -1 : 1, ue = b + M / 2 + He * zi * K, [xe, Xe] = ee ? [Pi, Ci] : [Ci, Pi], tt = yn(s, ue - M * (0.5 + xe), ue + M * (0.5 + Xe));
    if (!tt) return d.want([]);
    const ut = [];
    for (let Bt = tt[0]; Bt <= tt[1]; Bt++) {
      const Rn = s[Bt], Dn = (Rn.top + Rn.height / 2 - ue) * K;
      ut.push({ row: Rn, away: Dn < 0 ? -Dn * 2 : Dn });
    }
    ut.sort((Bt, Rn) => Bt.away - Rn.away);
    const Pt = [];
    for (const { row: Bt } of ut)
      for (const { index: Rn, w: Dn } of Nr(Bt, a, q, f))
        (al(Math.max(Dn, Bt.height) * devicePixelRatio) || z && Pt.length < mm) && Pt.push(a[Rn].s);
    d.want(Pt);
  }
  const at = ({ y: b, s: M }) => `translateY(${b.toFixed(2)}px) scale(${M.toFixed(4)})`;
  let st = 0;
  function dt(b = fe()) {
    if (clearTimeout(st), st = 0, f === "plain" || !F) return;
    const M = window.innerHeight, z = b - M / 2, N = yn(s, z, z + M * 2);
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
    }, Ps));
  }
  function lt(b, M, z, N, K, ue) {
    let xe = l.get(b);
    const Xe = a[b];
    if (!xe) {
      const tt = nl(f, Xe);
      xe = me(tt.length > 0), xe.dataset.index = String(b);
      const ut = an.get(xe).img;
      Te(xe, Xe, tt, N, K), ut.fetchPriority = ue ? "high" : "low", xe.classList.remove("loaded", "missing"), ut.src = rl(Xe.s);
      const Pt = d?.has(Xe.s) ?? !1;
      xe.classList.toggle("backed", Pt);
      const Bt = se(Xe, an.get(xe)) ? Ne.get(Xe.s) : null;
      Bt && !Bt.img.isConnected && Bt.edge >= aa(Math.max(N, K) * devicePixelRatio) && (an.get(xe).edge = Bt.edge, ze(an.get(xe), Xe.s, Bt.img)), Pt || u.push(b), r.fill && r.fill(xe, Xe), xe.isConnected || e.appendChild(xe), l.set(b, xe);
    }
    an.get(xe).y = z, xe.style.width = N + "px", xe.style.height = K + "px", xe.style.transform = "translate(" + M + "px," + z + "px)";
  }
  function Qe(b) {
    return b.tint === void 0 && (b.tint = b.th ? r.average(b.th) : null), b.tint;
  }
  function We(b, M) {
    M.th && (M.url === void 0 && (M.url = r.thumbHash(M.th)), M.url && (an.get(b).photo.style.backgroundImage = "url(" + M.url + ")"));
  }
  function bt() {
    P = 0;
    const b = performance.now() + um, M = [];
    for (const N of u) {
      const K = l.get(N);
      K && !K.classList.contains("loaded") && M.push(N);
    }
    M.sort((N, K) => Number(Be.has(K)) - Number(Be.has(N)));
    let z = 0;
    for (; z < M.length && performance.now() < b; ) {
      const N = M[z++];
      We(l.get(N), a[N]);
    }
    u.length = 0;
    for (const N of M.slice(z)) u.push(N);
    u.length && (P = requestAnimationFrame(bt));
  }
  const Tt = /* @__PURE__ */ new Map(), vt = [];
  let Y = "";
  function V(b, M) {
    const z = o.length ? yn(o, b - M, b + M * 2) : null, N = z ? z.join() : "";
    if (N !== Y) {
      Y = N;
      for (const [K, ue] of Tt)
        z && K >= z[0] && K <= z[1] || (Tt.delete(K), ue.remove(), vt.push(ue));
      for (let K = z?.[0] ?? 0; z && K <= z[1]; K++) {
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
    Tt.clear(), o.length = 0, Y = "";
  }
  function Ve(b) {
    const M = Cr(a, b, g);
    let z = b + 1;
    for (; z < a.length && Cr(a, z, g) === M; ) z++;
    return a.slice(b, z);
  }
  let ot = 0;
  const Be = /* @__PURE__ */ new Set();
  let L = 0, j = 0;
  function te(b, M, z) {
    cancelAnimationFrame(L), L = 0;
    const N = z || !d ? 1 / 0 : performance.now() + im, K = s[b[0]].from, ue = s[b[1]].to, xe = [];
    for (const Ct of l.keys()) (Ct < K || Ct >= ue) && xe.push(Ct);
    const Xe = [];
    for (let Ct = b[0]; Ct <= b[1]; Ct++) Xe.push(Ct);
    const tt = window.innerHeight, ut = (Ct) => Ct.top < M + tt && Ct.top + Ct.height > M, Pt = (Ct) => ut(Ct) ? 0 : Ct.top < M === ee ? 1 : 2;
    Xe.sort((Ct, mn) => Pt(s[Ct]) - Pt(s[mn]) || (ee ? mn - Ct : Ct - mn)), Be.clear();
    for (const Ct of Xe) {
      if (!ut(s[Ct])) break;
      for (let mn = s[Ct].from; mn < s[Ct].to; mn++) Be.add(mn);
    }
    let Bt = !1, Rn = 0;
    const Dn = !pe(M, tt);
    for (const Ct of Xe) {
      const mn = s[Ct];
      if (!(l.has(mn.from) && l.has(mn.to - 1))) {
        if (!(Dn && ut(mn)) && N < 1 / 0 && (Bt = Rn++ >= lm || performance.now() > N))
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
    Bt && (L = requestAnimationFrame(() => ve())), u.length && !P && (P = requestAnimationFrame(bt));
  }
  function ye(b, M) {
    for (const z of Nr(b, a, q, f))
      lt(z.index, z.x, b.top + z.dy, z.w, b.height - z.dy, M);
  }
  function ve(b = !1) {
    if (!F || _e) return;
    const M = window.innerHeight, z = window.scrollY, N = z - e.offsetTop, K = performance.now();
    if (z !== mt) {
      ee = z > 0 && z < mt;
      const ut = Math.max(1, K - Ae);
      He += (Math.abs(z - mt) / ut - He) * (1 - Math.exp(-ut / fm)), mt = $ = z, Ae = K;
    } else K - Ae >= Ps && (He = 0);
    d?.paint({
      rows: s,
      items: a,
      width: q,
      look: f,
      top: N,
      upward: ee,
      vh: M,
      whole: y,
      between: (ut, Pt) => yn(s, ut, Pt)
    }), nt(N, M), V(N, M);
    const ue = pe(N, M), xe = ue ? Ei : ee ? Po : Ti, Xe = ue ? Ei : ee ? Ti : Po, tt = yn(s, N - M * xe, N + M * (1 + Xe));
    if (tt) {
      if (z !== ot && (ot = z, ct = ee ? Math.max(0, s[tt[0]].from - om) : s[tt[0]].from), clearTimeout(j), !b && He >= Co && ue) {
        clearTimeout(st), j = setTimeout(ve, Ps);
        return;
      }
      te(tt, N, b), Je(N);
    }
  }
  function pe(b, M) {
    const z = d && yn(s, b, b + M);
    if (!z) return !1;
    const N = s[z[0]].from, K = s[z[1]].to;
    let ue = 0;
    for (let xe = N; xe < K; xe++) d.has(a[xe].s) || ue++;
    return ue <= (K - N) * 0.1;
  }
  function G(b = fe()) {
    return q <= 0 || !F ? !1 : y - (b + window.innerHeight) < Si;
  }
  function he() {
    return r.readAhead && F && q > 0 && !C && a.length < sm;
  }
  function je() {
    he() ? Me(!0) : d ? d.load() : et();
  }
  function et() {
    for (let b = 0; b < Mi; b++) Qt();
  }
  let De = Promise.resolve();
  function Me(b = !1) {
    return U || C || le || (U = !0, De = Ke(b)), De;
  }
  function Pe(b) {
    typeof b.stacks == "number" ? (R = b.stacks, A = typeof b.total == "number" ? b.total : null, D = b.stacked ?? null) : typeof b.total == "number" && (R = b.total);
  }
  async function Ke(b) {
    const M = O;
    let z = !1;
    W({ loading: !b, count: a.length, exhausted: C, total: R, tiles: A, stacked: D });
    try {
      do {
        const N = await r.fetchPage(S);
        if (M !== O) return;
        for (const K of N.photos) a.push(K);
        S = N.next, C = S === null, Pe(N), de(C), d?.spoil(), ve(), d?.load(), W({ loading: !b, count: a.length, exhausted: C, total: R, tiles: A, stacked: D });
      } while (!C && G());
    } catch (N) {
      z = !0, M === O && W({ error: String(N) });
    } finally {
      M === O && (U = !1, W({ loading: !1, count: a.length, exhausted: C, total: R, tiles: A, stacked: D }), z || je());
    }
  }
  const rt = /* @__PURE__ */ new Set();
  let ht = 0, ct = 0;
  function gt(b) {
    for (let M = 0; M < a.length; M++) {
      ct >= a.length && (ct = 0);
      const z = b(a[ct]);
      if (z) return z;
      ct++;
    }
    return null;
  }
  const Mt = () => gt(({ s: b }) => rt.has(b) || d?.has(b) ? null : b);
  function qt(b) {
    const M = /* @__PURE__ */ new Set(), z = ({ s: ue }) => !M.has(ue) && !d.asked(ue), N = (ue) => z(ue) ? ue.s : null, K = (ue) => nl(f, ue).find(z)?.s;
    for (const ue of [N, K])
      for (let xe; M.size < b && (xe = gt(ue)); ) M.add(xe);
    return [...M];
  }
  async function Qt() {
    if (!r.readAhead || r.sparing || ht >= Mi) return;
    ht++;
    let b = 0;
    for (let M; F && !U && b < 3 && (M = Mt()) !== null; ) {
      rt.add(M);
      try {
        await (await fetch(rl(M), { priority: "low" })).arrayBuffer(), b = 0;
      } catch {
        b++, rt.delete(M), await new Promise((z) => setTimeout(z, 1e3));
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
      for (const z of s.slice(b[0], b[1] + 1))
        for (let N = z.from; N < z.to; N++)
          M.push({ id: a[N].id, at: N, offset: z.top - fe() });
    return M;
  }
  function Ue() {
    if (oe?.y === window.scrollY) return [oe.anchor];
    const b = Ce(), M = b.filter((z) => z.offset >= e.offsetTop);
    return M.length ? M : b;
  }
  function pt(b, M = null) {
    qr(), Yt = Ye = null;
    const z = M ?? Ce();
    for (const [xe, Xe] of Array.from(l)) ke(xe, Xe);
    s.length = 0, Ie(), u.length = 0, v = 0, y = 0, d?.spoil();
    const N = z.find((xe) => xe.offset >= e.offsetTop) ?? z[0];
    let K = oe && oe.y === window.scrollY ? oe.anchor : N;
    if (b) {
      b();
      const xe = new Map(a.flatMap((tt, ut) => (tt.m ?? [tt]).map((Pt) => [Pt.id, ut]))), Xe = z.filter((tt) => xe.has(tt.id)).map((tt) => ({ ...tt, at: xe.get(tt.id), by: Math.abs(xe.get(tt.id) - tt.at) }));
      K = Xe.reduce((tt, ut) => ut.by < tt.by ? ut : tt, Xe[0]);
    }
    de(C);
    const ue = K && s.find((xe) => xe.to > K.at);
    ue && window.scrollY > 0 ? (window.scrollTo(0, ue.top + e.offsetTop - K.offset), oe = { anchor: K, y: window.scrollY }) : oe = null, ve(!0), r.laid?.(), G() && Me();
  }
  let _e = null, Yt = null;
  const Ut = () => F && d !== null && pe(fe(), window.innerHeight);
  function Xt(b, M) {
    const z = b.rows.find((N) => N.to > M.at) ?? b.rows[b.rows.length - 1];
    return b.middle = M.at < 0 ? 0 : z.top + z.height / 2, b;
  }
  function kn(b) {
    const M = -$t(b), z = yn(b.rows, M, M + window.innerHeight) ?? [0, 0], { from: N } = b.rows[z[0]], { to: K } = b.rows[z[1]];
    return (ue) => O1(In(ue).rows, N, K);
  }
  function In(b) {
    let M = _e.views.get(b);
    if (M) return M;
    M = b === _e.began ? { rows: s, packed: v } : { rows: [] }, M.packed ??= tl(M.rows, a, 0, q, C, f, g, _, b);
    const z = M.rows[M.rows.length - 1];
    return Object.assign(M, { size: b, items: a, width: q, look: f, whole: z.top + z.height + tn }), _e.views.set(b, Xt(M, _e.anchor)), M;
  }
  function Br() {
    const b = window.scrollY;
    if (!_e && Yt?.y === b) return Yt.anchor;
    if (b <= 0) return { at: -1, y: e.offsetTop };
    const M = (e.offsetTop + window.innerHeight) / 2, [z] = yn(s, fe() + M, fe() + M), N = (ue) => Math.abs(ue.x + ue.w / 2 - q / 2), { index: K } = Nr(s[z], a, q, f).reduce((ue, xe) => N(xe) < N(ue) ? xe : ue);
    return { at: K, y: s[z].top + s[z].height / 2 - fe() };
  }
  function dn(b) {
    const M = performance.now();
    if (!_e) {
      const z = Br(), N = e.offsetTop;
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
        head: N,
        foot: document.documentElement.scrollHeight - N - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(yr)
      }, _e.a = In(p), clearTimeout(j), clearTimeout(st), cancelAnimationFrame(L);
    }
    _e.dragged = M - _e.since < Ri, _e.since = M, w = b, p = Pa(b);
  }
  const $t = (b) => P1({
    middle: b.middle,
    y: _e.anchor.y,
    whole: b.whole,
    head: _e.head,
    foot: C ? _e.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ir(b) {
    const M = _e.dragged && b - _e.since < Ri;
    let z = M ? w : p;
    if (_e.b && !M) {
      const { a: { size: N }, b: { size: K } } = _e;
      if (z > Math.min(N, K) && z < Math.max(N, K)) {
        const ue = kn(_e.a);
        z = vi(ue(p), ue(N), ue(K)) < 0.5 ? N : K;
      }
    }
    for (Object.assign(_e, R1(_e, z, Math.min(40, b - _e.then), M), { then: b }); ; ) {
      if (!_e.b) {
        const { size: K, a: ue } = _e;
        if (K === ue.size) return 0;
        const xe = K > ue.size ? Math.max(K, z) : Math.min(K, z), Xe = hi(ue.size, xe, M ? kn(ue) : null);
        if (Xe === null) return 0;
        _e.b = In(Xe);
      }
      const N = vi(_e.size, _e.a.size, _e.b.size);
      if (N > 0 && N < 1) return N;
      N >= 1 && (_e.a = _e.b), _e.b = null;
    }
  }
  function yr() {
    const b = performance.now(), M = window.innerHeight, z = window.scrollY;
    if (Math.abs(z - _e.y) > M) {
      _e.anchor = Br();
      for (const Pt of _e.views.values()) Xt(Pt, _e.anchor);
      _e.near = _e.ahead = null;
    } else z !== _e.y && (_e.anchor = { ..._e.anchor, y: _e.anchor.y - (z - _e.y) });
    _e.y = z;
    const N = ir(b), { a: K } = _e, ue = _e.b ?? K, xe = [K, ue].map($t), Xe = (Pt) => Pt?.a === K && Pt.b === ue && Pt.spans.every(([Bt, Rn], Dn) => -xe[Dn] >= Bt && M - xe[Dn] <= Rn);
    Xe(_e.near) ? _e.b && ma(M) : (_e.near = Xe(_e.ahead) ? _e.ahead : Zr(K, ue, M), _e.ahead = null, xr(_e.near, M), cr());
    const { near: tt } = _e, ut = z - _e.head;
    e.classList.add("zooming"), d.glide(tt, xe.map((Pt, Bt) => Pt + tt.down[Bt]), N, { width: q, top: ut, vh: M }), Jr(xe, N, ut), !_e.b && _e.size === p && b - _e.since > vm ? ws() : _e.frame = requestAnimationFrame(yr);
  }
  function Zr(b, M, z) {
    const N = z * 0.4, K = [b, M].map($t).map((Xe) => [-Xe - N, z - Xe + N]), ue = C1(b, M, K[0], K[1]), xe = Qn(M, 1, ue);
    return b !== M && xe.push(...Qn(b, 0, ue)), { a: b, b: M, near: ue, items: a, look: f, down: K.map(([Xe]) => Xe), spans: K, signs: xe };
  }
  function xr(b, M) {
    const [{ down: z }, N] = [b, M / 2 + M * 0.4], K = [];
    for (const { index: ue, a: xe, b: Xe } of b.near)
      al(Math.max(xe.w, xe.h, Xe.w, Xe.h) * devicePixelRatio) && K.push({ s: a[ue].s, away: Math.abs(Xe.y + Xe.h / 2 - z[1] - N) });
    Ye = null, d.want(K.sort((ue, xe) => ue.away - xe.away).map(({ s: ue }) => ue));
  }
  function ma(b) {
    if (_e.ahead) return;
    const { a: M, b: z } = _e, N = z.size > M.size ? 1 / 0 : 0;
    let K = !1;
    const ue = kn(z), xe = hi(z.size, N, (Xe) => _e.views.has(Xe) ? ue(Xe) : K ? N : (K = !0, ue(Xe)));
    xe !== null && !K && (_e.ahead = Zr(z, In(xe), b));
  }
  function cr() {
    for (const { el: b } of _e.signs) b.remove();
    _e.signs = _e.near.signs, e.append(..._e.signs.map(({ el: b }) => b));
  }
  function Qn(b, M, z) {
    const N = /* @__PURE__ */ new Map();
    for (const tt of z)
      (M ? tt.only >= 0 : tt.only < 0) && N.set(tt.index, tt);
    const K = [];
    if (!N.size) return K;
    const ue = Math.max(...N.keys()), xe = Math.min(...N.keys()), Xe = b.rows.filter((tt) => tt.to > xe && tt.from <= ue);
    for (const tt of Xe.flatMap((ut) => Mo(ut, a, q, f))) {
      const ut = N.get(tt.at);
      if (!ut) continue;
      const Pt = r.makeHead();
      Pt.classList.add("adrift"), Ee(Pt, tt);
      const Bt = M ? ut.b : ut.a;
      K.push({ el: Pt, box: ut, right: tt.x - Bt.x, down: tt.top - Bt.top });
    }
    return K;
  }
  function Jr(b, M, z) {
    for (const { el: N, box: K, right: ue, down: xe } of _e.signs) {
      const Xe = K.a.top + b[0], tt = K.a.x + (K.b.x - K.a.x) * M + ue, ut = Xe + (K.b.top + b[1] - Xe) * M + xe + z;
      N.style.transform = "translate(" + tt.toFixed(2) + "px," + ut.toFixed(2) + "px)", K.only && (N.style.opacity = z1(K.only, M).toFixed(3));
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
    const { a: b, anchor: M } = _e, z = Math.round(_e.head - $t(b));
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
      $ = z;
      return;
    }
    window.scrollY !== z && window.scrollTo(0, z), mt = $ = window.scrollY, Ae = performance.now(), He = 0, Yt = { anchor: M, y: window.scrollY }, ve(), r.laid?.(), G() && Me();
  }
  function Qr() {
    _e && (_e.a = In(p), ws());
  }
  async function fo() {
    const b = ++O;
    U = !0, W({ loading: !0 });
    const M = () => {
      if (!r.readAhead) return a.length;
      const Xe = yn(s, fe(), fe() + window.innerHeight * (1 + Po));
      return Xe ? s[Xe[1]].to : 0;
    }, z = [], N = /* @__PURE__ */ new Map(), K = () => {
      if (!le || window.scrollY <= 0) return z.length >= M();
      const Xe = Ue(), tt = Xe.filter((ut) => N.has(ut.id)).map((ut) => N.get(ut.id));
      return tt.length * 2 > Xe.length && z.length >= Math.max(...tt) + 2 * Ce().length;
    };
    let ue = null, xe = !1;
    try {
      do {
        const tt = await r.fetchPage(ue);
        if (b !== O) return;
        for (const ut of tt.photos) {
          if (le) for (const Pt of ut.m ?? [ut]) N.set(Pt.id, z.length);
          z.push(ut);
        }
        ue = tt.next, Pe(tt);
      } while (ue !== null && !K());
      const Xe = le ? Ue() : null;
      le = !1, U = !1, S = ue, C = ue === null, pt(() => {
        a.length = 0;
        for (const tt of z) a.push(tt);
      }, Xe);
    } catch (Xe) {
      xe = !0, b === O && W({ error: String(Xe) });
    } finally {
      b === O && (xe && (U = !1), W({ loading: !1, count: a.length, exhausted: C, total: R, tiles: A, stacked: D }), xe || je());
    }
  }
  function _a() {
    if (!F) return;
    const b = e.clientWidth;
    b === q || b <= 0 || (q = b, pt());
  }
  let ba = !1, Ft = null, $n = 0, An = null, Hr = !1;
  function wa(b, M) {
    const z = e.getBoundingClientRect();
    return { x: b - z.left, y: M - z.top };
  }
  function Ha(b) {
    An || (An = document.createElement("div"), An.className = "marquee", e.appendChild(An)), An.hidden = !1, An.style.width = b.right - b.left + "px", An.style.height = b.bottom - b.top + "px", An.style.transform = "translate(" + b.left + "px," + b.top + "px)";
  }
  function Ya() {
    if (!Ft) return;
    const { x: b, y: M } = wa(Ft.cx, Ft.cy);
    if (!Ft.live) {
      if (Math.abs(b - Ft.ax) < Ai && Math.abs(M - Ft.ay) < Ai) return;
      Ft.live = !0, r.sweepStart(Ft.index === null ? null : a[Ft.index], Ft.index);
    }
    const z = {
      left: Math.min(Ft.ax, b),
      right: Math.max(Ft.ax, b),
      top: Math.min(Ft.ay, M),
      bottom: Math.max(Ft.ay, M)
    };
    Ha(z), r.sweepMove(Eo(s, a, q, z, f).map((N) => a[N]));
  }
  function ys(b) {
    if (Qr(), Hr = !1, !ba || b.button !== 0 || b.shiftKey) return;
    const { x: M, y: z } = wa(b.clientX, b.clientY), K = Eo(s, a, q, { left: M, top: z, right: M, bottom: z }, f);
    Ft = {
      ax: M,
      ay: z,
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
    const { x: z, y: N } = wa(b.clientX, b.clientY), [K] = Eo(s, a, q, { left: z, top: N, right: z, bottom: N }, f);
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
    const z = Ka(b);
    if (!z || !e.contains(z)) return;
    const N = Number(z.dataset.index), K = a[N];
    K && r.activate && r.activate(K, b, z, N);
  }
  e.addEventListener("click", xs);
  function Wa(b) {
    const M = an.get(b.target.closest(".tile"));
    for (const z of M?.cards ?? []) z.classList.remove("prompt");
  }
  e.addEventListener("pointerover", Wa);
  function ks(b) {
    const M = r.menu && Ka(b);
    if (!M) return;
    const z = Number(M.dataset.index);
    a[z] && r.menu(a[z], b, M, z);
  }
  e.addEventListener("contextmenu", ks), window.addEventListener("scroll", Ht, { passive: !0 });
  let $r = 0;
  const Ga = new ResizeObserver(() => {
    clearTimeout($r), $r = setTimeout(_a, 100);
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
    !r.readAhead || r.sparing || ho-- <= 0 || (Ye = null, d = am(e, {
      next: (b) => F ? qt(b) : [],
      colour: Qe,
      arrived: () => {
        d.freshen() && ve();
      },
      idle: et,
      lost: () => {
        d = null, qr(), pt(), je(), Ss = setTimeout(() => {
          Va(), je();
        }, cm);
      }
    }));
  }
  return q = e.clientWidth, Me(), Va(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(b = null, M = !1) {
      O++, qr(), g = b, _ = M, U = !1, le = !1;
      for (const [z, N] of Array.from(l)) ke(z, N);
      a.length = 0, s.length = 0, Ie(), u.length = 0, v = 0, y = 0, oe = Yt = null, S = null, R = null, A = null, D = null, C = !1, e.style.height = "0px", d?.spoil(), window.scrollTo(0, 0), ve(), Me();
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
    setLook(b, M = w, z = g, N = _) {
      const K = b === f && z === g && N === _;
      if (!(K && M === w)) {
        if (K && (_e || Ut())) {
          dn(M);
          return;
        }
        f = b, w = M, p = Pa(M), g = z, _ = N, q = e.clientWidth, pt(), je();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(b) {
      b !== F && (F = b, Qr(), clearTimeout(st), b && (window.scrollTo(0, $), _a(), ve(!0), Se ? this.refresh() : G() ? Me() : je()));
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
      let z = 0;
      for (; ; ) {
        for (; z < a.length; z++) if (M(a[z])) return z;
        if (C) return -1;
        const N = a.length;
        if (await Me(), a.length === N) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(b) {
      _e && (Qr(), ve(!0));
      const M = l.get(b);
      M && (M.classList.add("found"), setTimeout(() => M.classList.remove("found"), hm));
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
      const z = Math.max(0, (window.innerHeight - M.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + M.top - z)), ve(!0);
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
      ba = b;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(b) {
      const M = O, z = Cr(a, b, g);
      let N = b;
      for (; N > 0 && Cr(a, N - 1, g) === z; ) N--;
      for (; ; ) {
        const K = Ve(N), ue = a.length;
        if (C || N + K.length < ue - Ml) return { from: N, day: z, items: K };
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
      O++, F = !1, e.removeEventListener("click", xs), e.removeEventListener("pointerover", Wa), e.removeEventListener("contextmenu", ks), clearTimeout(st), e.removeEventListener("pointerdown", ys), window.removeEventListener("pointermove", Ua), window.removeEventListener("pointerup", kr), window.removeEventListener("pointercancel", kr), window.removeEventListener("scroll", Ht), Ga.disconnect(), Xa.disconnect(), clearTimeout($r), clearTimeout(j), clearTimeout(Ss), cancelAnimationFrame(L), cancelAnimationFrame(P), qr(), d?.destroy(), cancelAnimationFrame($n), An?.remove();
    }
  };
}
var ym = /* @__PURE__ */ T('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Oi(e, t) {
  Rt(t, !0);
  let r = J(t, "key", 3, ""), a = J(t, "grouped", 3, ""), s = J(t, "total", 3, null), o = J(t, "triage", 3, !1), l = J(t, "look", 3, "plain"), i = J(t, "tall", 3, pa), c = J(t, "active", 3, !0), u = J(t, "dated", 3, null), d = J(t, "dates", 3, "above"), v = J(t, "excludedDirs", 19, () => []), f = J(t, "selecting", 3, !1), g = J(t, "selectedKeys", 19, () => []), _ = J(t, "onActivate", 3, () => {
  }), w = J(t, "onMenu", 3, null), p = J(t, "onDay", 3, () => {
  }), y = J(t, "onOverride", 3, async () => null), S = J(t, "onExcludeFolder", 3, () => {
  }), R = J(t, "onState", 3, () => {
  }), A = J(t, "onSweepStart", 3, () => {
  }), D = J(t, "onSweepMove", 3, () => {
  }), C = J(t, "onSweepEnd", 3, () => {
  }), U = /* @__PURE__ */ ne(null), q = /* @__PURE__ */ ne(null), O = /* @__PURE__ */ ne(null), P = null, W = "", F = "";
  const $ = /* @__PURE__ */ I(() => new Set(g())), ee = { null: "exclude", exclude: "include", include: "clear" };
  function Se(L) {
    const j = L.toLowerCase().startsWith(Da.toLowerCase()) ? L.slice(Da.length + 1) : L;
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
  const X = /* @__PURE__ */ I(() => d() === "off" ? null : u()), Re = /* @__PURE__ */ I(() => d() === "beside"), fe = m1();
  let me = !0, ke = !1;
  function ae() {
    if (me && n(U).clientWidth > 0) {
      const L = Pa(i());
      fe.update(P.itemsBetween(0, 1 / 0), n(U).clientWidth, l(), ke, n(X), n(Re), L), me = !1;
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
      n(U) && n(X) && x(Te, ae() && ke ? fe.months() : []);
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
      L.preventDefault(), L.repeat || _()(P.at(te).item, j, te, L.shiftKey);
      return;
    }
    const ye = ae().step(te, L.key, window.innerHeight - n(U).offsetTop, ge);
    ye && (L.preventDefault(), ge = ye.goal, ye.at !== te && $e(ye.at));
  }
  async function $e(L) {
    se(L), P.at(L).tile || await P.walkTo(L), P.focus(L);
  }
  function se(L) {
    const { top: j, height: te, lead: ye } = fe.rowOf(L), ve = j - ye, pe = te + ye, G = f() ? 78 : 14, he = ve + pe + n(U).offsetTop + G - window.innerHeight;
    window.scrollY > ve ? window.scrollTo(0, ve) : window.scrollY < he && window.scrollTo(0, he);
  }
  function Le() {
    P.finishZoom();
    const L = ae().firstBelow(window.scrollY);
    L >= 0 && $e(L);
  }
  function re(L) {
    const j = L.target.closest(".tile"), te = j && P.at(Number(j.dataset.index)).item;
    if (!te) return;
    const ye = te.d ? Lr(te.d) : "No date";
    j.setAttribute("role", "button"), j.setAttribute("aria-label", te.n > 1 ? `${ye}, stack of ${te.n}` : ye);
  }
  function ze() {
    n(O).tabIndex = 0, n(O).addEventListener("focus", Le), n(U).addEventListener("keydown", Ne), n(U).addEventListener("pointerdown", () => ge = null), n(U).addEventListener("focusin", re);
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
    ve ? qe(he, j, te, pe) : he.replaceChildren(...hf(j, te, ye).flatMap(([Pe, Ke], rt) => {
      const ht = document.createElement("strong");
      return ht.textContent = Pe, [rt ? " · " : "", ht, Ke && " " + Ke];
    }));
    const et = j ? Lr(j) : "No date";
    he.title = f() || !j ? "" : `See only ${et}`;
    const De = f() ? G.filter((Pe) => n($).has(eo(Pe))).length : 0, Me = De ? De === G.length ? "all" : "some" : "none";
    je.dataset.state = Me, je.title = Me === "all" ? "Deselect the whole day" : "Select the whole day", je.setAttribute("aria-label", `Select the whole day, ${et}`), je.setAttribute("aria-pressed", Me === "some" ? "mixed" : String(Me === "all"));
  }
  bn(() => (P = wm(n(U), n(q), {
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
    menu: w() ? (L, j, te, ye) => {
      j.preventDefault(), w()(L, te, ye, j.clientX, j.clientY);
    } : null,
    onState: (L) => {
      ke = L.exhausted ?? ke, be(), R()(L);
    },
    sweepStart: (L, j) => A()(L, j),
    sweepMove: (L) => D()(L),
    sweepEnd: () => C()(),
    activate: async (L, j, te, ye) => {
      if (j.target.closest(".dirchip")) {
        S()(L);
        return;
      }
      if (!j.target.closest(".chip")) {
        _()(L, te, ye, j.shiftKey);
        return;
      }
      const ve = ee[L.o ?? "null"];
      L.o = await y()(L, ve), de(te, L);
    }
  }), W = r(), F = a(), P.setSweeping(f()), P.setActive(c()), o() || ze(), () => P?.destroy())), It(() => {
    P?.setSweeping(f());
  }), It(() => {
    const L = r(), j = a(), te = s(), ye = c(), ve = l(), pe = i(), G = n(X), he = n(Re);
    P && (P.setActive(ye), ye && (me = !0, L !== W ? (W = L, x(Te, []), P.setLook(ve, pe), P.reset(G, he)) : (P.setLook(ve, pe, G, he), j !== F && P.regroup()), F = j, te !== null && P.setTotal(te)));
  });
  function at() {
    P?.finishZoom();
  }
  function st(L) {
    return P?.walkTo(L);
  }
  function dt() {
    return P?.refresh();
  }
  function mt(L) {
    return P?.at(L);
  }
  function Ae(L) {
    P?.focus(L);
  }
  async function He(L) {
    return await P?.indexOf(L) ?? -1;
  }
  function Je(L) {
    P?.flash(L);
  }
  function lt(L, j) {
    return P?.itemsBetween(L, j) ?? [];
  }
  async function Qe(L) {
    return await P?.dayAround(L) ?? { from: L, day: null, items: [] };
  }
  let We = "";
  It(() => {
    const L = v().join(`
`);
    !P || L === We || (We = L, P.refill());
  });
  let bt = null, Tt = !1;
  It(() => {
    const L = g(), j = f();
    !P || L === bt && j === Tt || (bt = L, Tt = j, P.refill());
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
  }, Y = ym();
  jt("resize", cn, () => me = !0);
  var V = Ze(Y);
  {
    var Ee = (L) => {
      {
        let j = /* @__PURE__ */ I(() => !c());
        k1(L, {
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
  return xn(Be, (L) => x(q, L), () => n(q)), xn(Ve, (L) => x(U, L), () => n(U)), H(() => {
    ce(Ie, "hidden", !c()), ot = Fe(Ve, 1, "canvas", null, ot, { selecting: f() }), ce(Ve, "hidden", !c());
  }), k(e, Y), zt(vt);
}
const lu = "photos.stack", Li = { on: !0, level: null };
function xm(e) {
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
function km() {
  return xm(localStorage.getItem(lu));
}
function Ni({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(lu, JSON.stringify(r)), r;
}
function Sm(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function Ii(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var Mm = /* @__PURE__ */ T('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), Em = /* @__PURE__ */ T('<th class="num svelte-1v3p82v"> </th>'), Tm = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), Am = /* @__PURE__ */ T('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), Rm = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), zm = /* @__PURE__ */ T('<button type="button" class="pick svelte-1v3p82v"> </button>'), Pm = /* @__PURE__ */ T('<td class="num svelte-1v3p82v"> </td>'), Cm = /* @__PURE__ */ T('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), Om = /* @__PURE__ */ T('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function Lm(e, t) {
  Rt(t, !0);
  let r = J(t, "rows", 19, () => []), a = J(t, "rules", 19, () => []), s = J(t, "root", 3, null), o = J(t, "picked", 3, null), l = J(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ I(() => t.screen.rule !== !1);
  function c(_) {
    const w = t.screen.id === 0 && a().find((p) => p.predicate === _.key)?.term;
    return w ? Vs(w) : t.screen.label ? t.screen.label(_) : _.key;
  }
  const u = /* @__PURE__ */ I(() => new Map(r().map((_) => [
    _.key,
    t.screen.rule === !1 ? null : Kc(a(), t.screen.toRule(_, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var v = Xn(), f = Ze(v);
  {
    var g = (_) => {
      var w = Om(), p = h(w), y = h(p), S = h(y);
      {
        var R = (O) => {
          var P = Mm();
          k(O, P);
        };
        Q(S, (O) => {
          n(i) && O(R);
        });
      }
      var A = m(S), D = h(A), C = m(A, 3);
      {
        var U = (O) => {
          var P = Em(), W = h(P);
          H(() => B(W, t.screen.heading[1])), k(O, P);
        };
        Q(C, (O) => {
          t.screen.heading[1] && O(U);
        });
      }
      var q = m(p);
      _t(q, 21, r, nr, (O, P, W) => {
        const F = /* @__PURE__ */ I(() => n(u).get(n(P).key));
        var $ = Cm();
        let ee;
        var Se = h($);
        {
          var le = (se) => {
            const Le = /* @__PURE__ */ I(() => l().has(n(P).key));
            var re = Am(), ze = h(re);
            let Ge;
            var it = h(ze);
            {
              var Ye = (qe) => {
                var nt = Tm();
                k(qe, nt);
              };
              Q(it, (qe) => {
                n(Le) && qe(Ye);
              });
            }
            H(
              (qe) => {
                Ge = Fe(ze, 1, "check svelte-1v3p82v", null, Ge, { on: n(Le) }), ce(ze, "aria-checked", n(Le)), ce(ze, "aria-label", `Tick ${qe ?? ""}`);
              },
              [() => c(n(P))]
            ), Z("click", ze, (qe) => {
              qe.stopPropagation(), t.oncheck(n(P), W, qe.shiftKey);
            }), k(se, re);
          };
          Q(Se, (se) => {
            n(i) && se(le);
          });
        }
        var de = m(Se), X = h(de), Re = h(X);
        {
          var fe = (se) => {
            var Le = Rm(), re = h(Le);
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
            var Le = zm(), re = h(Le);
            H(
              (ze) => {
                ce(Le, "aria-pressed", o() === n(P).key), B(re, ze);
              },
              [() => c(n(P))]
            ), k(se, Le);
          }, ae = (se) => {
            var Le = un();
            H((re) => B(Le, re), [() => c(n(P))]), k(se, Le);
          };
          Q(me, (se) => {
            t.screen.sheet !== !1 ? se(ke) : se(ae, -1);
          });
        }
        var we = m(de), Te = h(we), be = m(we), ge = h(be), Ne = m(be);
        {
          var $e = (se) => {
            var Le = Pm(), re = h(Le);
            H(() => B(re, n(P).detail ?? "")), k(se, Le);
          };
          Q(Ne, (se) => {
            t.screen.heading[1] && se($e);
          });
        }
        H(
          (se, Le) => {
            ee = Fe($, 1, "svelte-1v3p82v", null, ee, {
              picked: o() === n(P).key,
              clickable: t.screen.sheet !== !1
            }), Fe(X, 1, `mark ${n(F) ?? "" ?? ""}`, "svelte-1v3p82v"), ce(X, "title", d[n(F)] ?? ""), B(Te, se), B(ge, Le);
          },
          [() => yt(n(P).paths), () => qn(n(P).bytes)]
        ), Z("click", $, () => t.onpick(n(P))), k(O, $);
      }), H(() => B(D, t.screen.heading[0] ?? "")), k(_, w);
    };
    Q(f, (_) => {
      r().length && _(g);
    });
  }
  k(e, v), zt();
}
Nt(["click"]);
var Nm = /* @__PURE__ */ Nn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), Im = /* @__PURE__ */ T('<button class="menu svelte-1q6vvua"> </button>'), Dm = /* @__PURE__ */ T('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), Fm = /* @__PURE__ */ T('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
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
  var u = Fm();
  let d;
  var v = h(u);
  {
    var f = (R) => {
      var A = Nm();
      k(R, A);
    };
    Q(v, (R) => {
      r() && R(f);
    });
  }
  var g = m(v, 2), _ = h(g), w = m(g, 2);
  {
    var p = (R) => {
      var A = Im(), D = h(A);
      H(() => B(D, a().label)), Z("click", A, () => {
        a().run(), s()();
      }), k(R, A);
    };
    Q(w, (R) => {
      a() && R(p);
    });
  }
  var y = m(w, 2);
  {
    var S = (R) => {
      var A = Dm();
      Z("click", A, () => s()()), k(R, A);
    };
    Q(y, (R) => {
      r() && R(S);
    });
  }
  nn(u, (R) => rn?.(R)), H(() => {
    d = Fe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: r() }), B(_, t.text);
  }), jt("pointerenter", u, i), jt("pointerleave", u, c), Z("focusin", u, i), Z("focusout", u, c), lr(1, u, () => Xs, () => ({ duration: 180 })), lr(2, u, () => Xs, () => ({ duration: 120 })), k(e, u), zt();
}
Nt(["focusin", "focusout", "click"]);
var jm = /* @__PURE__ */ Nn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Bm = /* @__PURE__ */ T('<button class="twisty svelte-pucy57"><!></button>'), qm = /* @__PURE__ */ T('<span class="twisty svelte-pucy57"></span>'), Hm = /* @__PURE__ */ T('<span class="name root svelte-pucy57"> </span>'), Ym = /* @__PURE__ */ T('<button class="name svelte-pucy57"> </button>'), Um = /* @__PURE__ */ T('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Km = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Wm = /* @__PURE__ */ T('<div class="note svelte-pucy57"> </div>'), Gm = /* @__PURE__ */ T('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Xm = /* @__PURE__ */ T('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Vm = /* @__PURE__ */ T('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Zm(e, t) {
  Rt(t, !0);
  let r = J(t, "version", 3, 0), a = J(t, "excludedDirs", 19, () => []), s = J(t, "picked", 3, null), o = J(t, "busy", 3, !1), l = /* @__PURE__ */ ne(Ot(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ ne(Ot(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ ne(Ot(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ ne(Ot(/* @__PURE__ */ new Set()));
  async function d(y) {
    x(c, new Set(n(c)).add(y), !0);
    const S = await t.onload(y), R = new Map(n(l)), A = new Set(n(u));
    S ? (R.set(y, S), A.delete(y)) : A.add(y), x(l, R, !0), x(u, A, !0), x(c, new Set([...n(c)].filter((D) => D !== y)), !0);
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
    const y = [], S = (C, U, q, O, P, W) => {
      const F = n(l).get(C), $ = n(i).has(C);
      if (y.push({
        key: C,
        name: U,
        depth: q,
        paths: O,
        bytes: P,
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
    }, R = n(l).get(t.root), A = R ? R.children.reduce((C, U) => C + U.paths, 0) + R.here.paths : 0, D = R ? R.children.reduce((C, U) => C + U.bytes, 0) + R.here.bytes : 0;
    return S(t.root, t.root, 0, A, D, !0), y;
  }), _ = 8;
  var w = Vm(), p = m(h(w), 2);
  _t(p, 17, () => n(g), (y) => y.key, (y, S) => {
    var R = Xm(), A = Ze(R);
    let D;
    var C = h(A);
    let U;
    var q = m(C, 2);
    {
      var O = (be) => {
        var ge = Bm(), Ne = h(ge);
        {
          var $e = (Le) => {
            var re = un("…");
            k(Le, re);
          }, se = (Le) => {
            var re = jm(), ze = h(re);
            H(() => ce(ze, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), k(Le, re);
          };
          Q(Ne, (Le) => {
            n(S).loading ? Le($e) : Le(se, -1);
          });
        }
        H(() => {
          ce(ge, "aria-expanded", n(S).expanded), ce(ge, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), ce(ge, "title", n(S).expanded ? "Close" : "Open");
        }), Z("click", ge, () => v(n(S).key)), k(be, ge);
      }, P = (be) => {
        var ge = qm();
        k(be, ge);
      };
      Q(q, (be) => {
        n(S).deeper ? be(O) : be(P, -1);
      });
    }
    var W = m(q, 2);
    {
      var F = (be) => {
        var ge = Hm(), Ne = h(ge);
        H(() => B(Ne, n(S).key)), k(be, ge);
      }, $ = (be) => {
        var ge = Ym(), Ne = h(ge);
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
        var ge = Um();
        H(() => {
          ge.disabled = o() || n(S).excluded, ce(ge, "aria-label", `Exclude ${n(S).name ?? ""}`), ce(ge, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), Z("click", ge, () => t.onexclude(n(S))), k(be, ge);
      };
      Q(Re, (be) => {
        n(S).depth > 0 && be(fe);
      });
    }
    var me = m(A, 2);
    {
      var ke = (be) => {
        var ge = Km();
        let Ne;
        H(($e) => Ne = Dt(ge, "", Ne, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
          })
        ]), k(be, ge);
      }, ae = (be) => {
        var ge = Wm();
        let Ne;
        var $e = h(ge);
        H(
          (se, Le, re) => {
            Ne = Dt(ge, "", Ne, se), B($e, `${Le ?? ""} files directly inside · ${re ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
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
        var ge = Gm();
        let Ne;
        H(($e) => Ne = Dt(ge, "", Ne, $e), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, _) * 11 + 24}px`
          })
        ]), k(be, ge);
      };
      Q(we, (be) => {
        n(S).truncated && be(Te);
      });
    }
    H(
      (be, ge, Ne) => {
        D = Fe(A, 1, "row svelte-pucy57", null, D, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), U = Dt(C, "", U, be), B(Se, ge), B(de, Ne);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, _) * 11}px` }),
        () => yt(n(S).paths),
        () => qn(n(S).bytes)
      ]
    ), k(y, R);
  }), k(e, w), zt();
}
Nt(["click"]);
var Jm = /* @__PURE__ */ T('<button title="Back to its default">↺</button>'), Qm = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), $m = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), e0 = /* @__PURE__ */ T('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), t0 = /* @__PURE__ */ T('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), n0 = /* @__PURE__ */ T('<li><code class="svelte-1hh0fwb"> </code> </li>'), r0 = /* @__PURE__ */ T(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), a0 = /* @__PURE__ */ T('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function s0(e, t) {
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
  const f = (F) => n(d) === "light" ? F.light : F.dark, g = (F) => F in ra ? ra : Pr, _ = (F) => `rgba(${F.r}, ${F.g}, ${F.b}, ${F.a})`, w = /* @__PURE__ */ I(() => JSON.stringify(n(i), null, 2));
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
  async function A() {
    await navigator.clipboard.writeText(n(w)), x(u, !0);
  }
  var D = a0();
  let C;
  var U = h(D), q = m(h(U), 4), O = h(q), P = m(U, 2);
  {
    var W = (F) => {
      var $ = r0();
      {
        const Ge = (Ye, qe = At, nt = At, at = At) => {
          var st = Jm();
          let dt;
          H(() => {
            dt = Fe(st, 1, "undo svelte-1hh0fwb", null, dt, { idle: !nt() }), ce(st, "aria-label", `Reset ${qe() ?? ""}`);
          }), Z("click", st, function(...mt) {
            at()?.apply(this, mt);
          }), k(Ye, st);
        };
        var ee = m(h($), 2);
        _t(ee, 17, () => a, nr, (Ye, qe) => {
          var nt = $m(), at = h(nt), st = h(at), dt = m(at, 2), mt = h(dt), Ae = m(dt, 2);
          _t(Ae, 17, () => n(qe).rows, nr, (He, Je) => {
            var lt = /* @__PURE__ */ I(() => ia(n(Je), 5));
            let Qe = () => n(lt)[0], We = () => n(lt)[1], bt = () => n(lt)[2], Tt = () => n(lt)[3], vt = () => n(lt)[4];
            const Y = /* @__PURE__ */ I(() => n(i)[Qe()] !== g(Qe())[Qe()]), V = /* @__PURE__ */ I(() => typeof Tt() == "function" ? Tt()(n(v)) : Tt());
            var Ee = Qm();
            let Ie;
            var Ve = h(Ee), ot = h(Ve), Be = m(Ve, 2), L = m(Be, 2), j = m(L, 2);
            Ge(j, We, () => n(Y), () => () => S(Qe())), H(() => {
              Ie = Fe(Ee, 1, "row svelte-1hh0fwb", null, Ie, { moved: n(Y) }), B(ot, We()), ce(Be, "min", bt()), ce(Be, "max", n(V)), ce(Be, "step", vt()), ce(Be, "aria-label", We()), zr(Be, n(i)[Qe()]), ce(L, "min", bt()), ce(L, "max", n(V)), ce(L, "step", vt()), ce(L, "aria-label", `${We() ?? ""} value`), zr(L, n(i)[Qe()]);
            }), Z("input", Be, (te) => p({ [Qe()]: Number(te.currentTarget.value) })), Z("input", L, (te) => p({ [Qe()]: Number(te.currentTarget.value) })), k(He, Ee);
          }), H(() => {
            B(st, n(qe).title), B(mt, n(qe).note);
          }), k(Ye, nt);
        });
        var Se = m(ee, 2), le = h(Se), de = m(Se, 2), X = h(de), Re = m(de, 2);
        _t(Re, 17, () => bf, nr, (Ye, qe) => {
          const nt = /* @__PURE__ */ I(() => f(n(qe))), at = /* @__PURE__ */ I(() => n(i)[n(nt)]), st = /* @__PURE__ */ I(() => n(qe).base[n(nt)]);
          var dt = t0(), mt = h(dt), Ae = h(mt), He = m(Ae), Je = h(He), lt = m(mt, 2), Qe = h(lt), We = m(lt, 2);
          _t(We, 17, () => o, nr, (Y, V) => {
            var Ee = /* @__PURE__ */ I(() => ia(n(V), 3));
            let Ie = () => n(Ee)[0], Ve = () => n(Ee)[1], ot = () => n(Ee)[2];
            const Be = /* @__PURE__ */ I(() => n(at)[Ie()] !== n(st)[Ie()]);
            var L = e0();
            let j;
            var te = h(L), ye = h(te), ve = m(te, 2), pe = m(ve, 2), G = m(pe, 2);
            Ge(G, Ve, () => n(Be), () => () => p({
              [n(nt)]: { ...n(at), [Ie()]: n(st)[Ie()] }
            })), H(() => {
              j = Fe(L, 1, "row svelte-1hh0fwb", null, j, { moved: n(Be) }), B(ye, Ve()), ce(ve, "max", ot()), ce(ve, "step", ot() === 1 ? 0.01 : 1), ce(ve, "aria-label", `${n(d) ?? ""} ${s[n(qe).dark].title ?? ""} ${Ve() ?? ""}`), zr(ve, n(at)[Ie()]), ce(pe, "max", ot()), ce(pe, "step", ot() === 1 ? 0.01 : 1), ce(pe, "aria-label", `${n(d) ?? ""} ${s[n(qe).dark].title ?? ""} ${Ve() ?? ""} value`), zr(pe, n(at)[Ie()]);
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
            })), k(Y, L);
          });
          var bt = m(We, 2);
          let Tt;
          var vt = h(bt);
          H(
            (Y, V) => {
              B(Ae, `${s[n(qe).dark].title ?? ""} `), B(Je, n(d)), B(Qe, s[n(qe).dark].note), Tt = Dt(bt, "", Tt, Y), B(vt, V);
            },
            [
              () => ({ background: _(n(at)) }),
              () => _(n(at))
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
          var dt = n0(), mt = h(dt), Ae = h(mt), He = m(mt);
          H(() => {
            B(Ae, at()), B(He, ` — ${st() ?? ""}`);
          }), k(Ye, dt);
        });
        var ge = m(Te, 2), Ne = m(h(ge), 4), $e = h(Ne), se = m($e, 2), Le = m(se, 2), re = h(Le), ze = m(Ne, 2);
        H(() => {
          B(le, `The five colours below are per theme, and you are editing the ${n(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), B(X, `Edit the ${n(d) === "dark" ? "light" : "dark"} colours`), it = Fe(me, 1, "row toggle svelte-1hh0fwb", null, it, { moved: n(i).blurEdge !== ra.blurEdge }), Qd(ae, n(i).blurEdge), B(re, n(u) ? "Copied" : "Copy"), zr(ze, n(w));
        }), Z("click", de, R), Z("change", ae, (Ye) => p({ blurEdge: Ye.currentTarget.checked })), Z("click", $e, () => y(Pr)), Z("click", se, () => y(ra)), Z("click", Le, A);
      }
      k(F, $);
    };
    Q(P, (F) => {
      n(c) && F(W);
    });
  }
  H(() => {
    C = Fe(D, 1, "tuner svelte-1hh0fwb", null, C, { folded: !n(c) }), ce(q, "title", n(c) ? "Fold away" : "Open"), B(O, n(c) ? "–" : "+");
  }), zc("innerWidth", (F) => x(v, F, !0)), Z("click", q, () => x(c, !n(c))), k(e, D), zt();
}
Nt(["click", "input", "change"]);
function Oo(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var o0 = /* @__PURE__ */ T('<button><span class="n svelte-1n46o8q"> </span> </button>'), l0 = /* @__PURE__ */ T("<h2> </h2>"), i0 = /* @__PURE__ */ T('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), c0 = /* @__PURE__ */ T('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), u0 = /* @__PURE__ */ T('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), d0 = /* @__PURE__ */ T('<div class="tablehead svelte-1n46o8q"><!></div>'), f0 = /* @__PURE__ */ T('<div class="muted pad svelte-1n46o8q">Loading…</div>'), h0 = /* @__PURE__ */ T("<!> <!> <!>", 1), v0 = /* @__PURE__ */ T('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), g0 = /* @__PURE__ */ T('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), p0 = /* @__PURE__ */ T(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), m0 = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), _0 = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), b0 = /* @__PURE__ */ T('<div class="empty svelte-1n46o8q"><!></div>'), w0 = /* @__PURE__ */ T('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), y0 = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), x0 = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), k0 = /* @__PURE__ */ T('<button class="svelte-1n46o8q">Add photos</button>'), S0 = /* @__PURE__ */ T('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), M0 = /* @__PURE__ */ T('<div class="nothing svelte-1n46o8q"><!></div>'), E0 = /* @__PURE__ */ T('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function T0(e, t) {
  Rt(t, !0);
  const r = location.pathname === "/tune", a = new uv("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ I(() => a.current ? up : Pg);
  let o = /* @__PURE__ */ ne("grid"), l = /* @__PURE__ */ ne(0), i = /* @__PURE__ */ ne(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ ne(Ot([])), u = /* @__PURE__ */ ne(null), d = /* @__PURE__ */ ne(null), v = /* @__PURE__ */ ne(Ot(/* @__PURE__ */ new Set())), f = /* @__PURE__ */ ne(null), g = /* @__PURE__ */ ne(null), _ = /* @__PURE__ */ ne(null), w = /* @__PURE__ */ ne(null), p = /* @__PURE__ */ ne(null), y = /* @__PURE__ */ ne(!1), S = /* @__PURE__ */ ne(!1), R = /* @__PURE__ */ ne(!1), A = /* @__PURE__ */ ne(!1), D = /* @__PURE__ */ ne(Ot({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), C = /* @__PURE__ */ ne(null), U = /* @__PURE__ */ ne(null), q = /* @__PURE__ */ ne(0), O = /* @__PURE__ */ ne(null), P = /* @__PURE__ */ ne(Ot({})), W = /* @__PURE__ */ ne("newest");
  const F = /* @__PURE__ */ I(() => n(W) === "newest" || n(W) === "oldest");
  let $ = /* @__PURE__ */ ne(Ot(
    Cv()
    // how much each style counts in Best photos, remembered too
  ));
  const ee = /* @__PURE__ */ I(() => n(O)?.mix?.sorts.includes(n(W)) ? n(O).mix.groups : null);
  let Se = /* @__PURE__ */ ne(Ot(
    vf()
    // "above" their days, "beside" them, or "off"
  )), le = /* @__PURE__ */ ne(Ot(km())), de = /* @__PURE__ */ ne(Ot(
    sg()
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
  const se = /* @__PURE__ */ I(() => Ql[n(l)]), Le = /* @__PURE__ */ I(() => n(se).table !== !1), re = /* @__PURE__ */ I(() => n(Le) || n(se).tree === !0), ze = /* @__PURE__ */ I(() => n(se).sheet !== !1 && (n(d) !== null || !n(re))), Ge = /* @__PURE__ */ I(() => ({
    sort: n(W),
    ...n(ee) && { mix: zv(Rv(n($), n(ee))) },
    ...Object.fromEntries(Object.entries(n(P)).filter(([, E]) => E.length > 0))
  })), it = /* @__PURE__ */ I(() => ({ ...n(Ge), ...Ii(n(le)) })), Ye = /* @__PURE__ */ I(() => n(P).kind?.length ? { kind: n(P).kind } : {}), qe = /* @__PURE__ */ I(() => ({ sort: "oldest", day: n(fe)?.day, ...n(Ye) })), nt = /* @__PURE__ */ I(() => ({ ...n(qe), ...Ii(n(le)) })), at = /* @__PURE__ */ I(() => n(le).on ? "deck" : "plain"), st = /* @__PURE__ */ I(() => n(ge).map((E) => E.key)), dt = /* @__PURE__ */ I(() => v1(n(ge))), mt = /* @__PURE__ */ I(() => su(n(le)));
  It(() => {
    n(mt), en(() => {
      x(ge, [], !0), n(
        U
        // it would bring back stacks that are gone
      )?.undo && x(U, null);
    });
  }), It(() => {
    n(it), en(() => {
      x(Ne, null);
    });
  });
  const Ae = (E) => n(o) === "grid" ? `grid:${JSON.stringify(E)}` : `triage:${n(l)}:${JSON.stringify(n(d))}`, He = /* @__PURE__ */ I(() => Ae(n(Ge))), Je = /* @__PURE__ */ I(() => Ae(n(it))), lt = /* @__PURE__ */ I(() => n(se).rule === !1 || n(v).size === 0 ? [] : n(c).filter((E) => n(v).has(E.key)).map((E) => n(se).toRule(E, n(i))).filter((E) => E && Kc(n(g)?.rules ?? [], E) !== "exclude")), Qe = /* @__PURE__ */ I(() => (n(g)?.rules ?? []).filter((E) => E.decision === "exclude" && E.term?.column === "dir_under").map((E) => String(E.term.value).replace(/[\\/]+$/, "").toLowerCase())), We = sf();
  function bt(E, ie = null) {
    const { text: Oe, again: ft } = hp(E), St = new Set(n(C)?.retries);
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
  function Y(E, { undo: ie = null } = {}) {
    x(U, { text: E, undo: ie }, !0);
  }
  const V = () => n(ae)?.refresh();
  async function Ee(E) {
    const ie = await E;
    return n(C)?.retries.has(V) && x(C, null), ie;
  }
  function Ie({ error: E, ...ie }) {
    return E && bt(E, V), ie;
  }
  const Ve = Pc(
    () => {
      x(S, !0), vt(async () => {
        const E = n(d), ie = E?.at === "end" || E?.at === void 0 ? void 0 : 0, { stale: Oe, value: ft } = await We(() => Gt.counts(E, ie));
        Oe || (x(g, ft, !0), x(_, E, !0));
      }).finally(() => {
        x(S, !1);
      });
    },
    220
  );
  async function ot() {
    x(w, "loading");
    const E = await vt(() => Gt.files());
    x(w, E, !0), x(y, !1), x(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Be(E = !1) {
    if (n(o) !== "triage" || !n(Le)) {
      x(c, [], !0);
      return;
    }
    x(A, !0);
    const ie = n(se).name === "source_folder" && n(i) ? { root: n(i) } : {};
    E && (ie.live = "1");
    const Oe = await vt(() => Gt.screen(n(se).name, ie));
    x(c, Oe?.rows ?? [], !0), x(A, !1);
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
      const ie = Sm(n(le), E);
      ie !== n(le) && x(le, Ni(ie), !0);
    });
  });
  function te(E, ie) {
    x(P, { ...n(P), [E]: ie }, !0);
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
  const Pe = (E) => Me(Uc(E.p ?? "")), Ke = (E) => Me(E.key);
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
    return n(ge).length && ie === n(Je) && x(ge, f1(n(ge), ft.photos.map(Sa)), !0), ft;
  }
  const qt = (E) => E.m ?? [{ id: E.id, s: E.s, w: E.w, h: E.h }];
  function Qt(E, ie, Oe, ft = !1) {
    if (n(o) === "grid") {
      if (n(be) && !n(fe)) {
        if (ft && n(Ne) !== null) {
          const St = n(Re)?.itemsBetween(n(Ne), Oe) ?? [];
          x(ge, Ao(n(ge), St.map(Sa), !Ht(E)), !0);
        } else
          x(ge, fi(n(ge), Sa(E)), !0);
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
        origin: ie && _m(ie),
        prints: ie ? bm(ie) : /* @__PURE__ */ new Map(),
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
    x(ge, Ao($e.from, E.map(Sa), $e.adding), !0);
  }
  function Ue() {
    $e = null;
  }
  function pt() {
    x(ge, [], !0), x(Ne, null);
  }
  function _e() {
    const E = n(ge);
    pt(), !(E.length < 2) && Y("Selection cleared", {
      undo: () => {
        x(be, !0), x(ge, E, !0);
      }
    });
  }
  function Yt(E, ie) {
    x(be, !0), x(ge, fi(n(ge), Sa(E)), !0), x(Ne, ie, !0);
  }
  async function Ut(E, ie = !1) {
    const Oe = n(Je), { from: ft, items: St } = await n(Re)?.dayAround(E) ?? { from: E, items: [] };
    !St.length || Oe !== n(Je) || (x(be, !0), x(ge, Ao(n(ge), St.map(Sa), ie || !St.every(Ht)), !0), x(Ne, ft, !0));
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
  async function ma(E) {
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
    const { frames: Oe, cover: ft, taken: St } = n(X), fn = E === "cover" ? _p(Oe, ie) : E === "remove" ? bp(ie) : wp(Oe, St);
    if (!await ma(fn) || (Y(E === "reset" && Oe.length === 1 ? "Put back in its stack" : Qn[E]), !n(X))) return;
    const wn = E === "remove" ? Oe.filter((Pn) => Pn.id !== ie.id) : Oe, Kt = E === "cover" ? ie : wn.find((Pn) => Pn.id === ft) ?? wn[0], wt = await n(ae)?.indexOf(Kt.id) ?? -1;
    if (!n(X)) return;
    if (wt < 0) {
      x(X, null);
      return;
    }
    const { item: zn, tile: ur } = n(ae).tileAt(wt);
    Lt(zn, ur, wt), n(X).still = !0, n(X).taken = E === "remove" ? [...St, ie.s] : E === "reset" ? [] : St;
  }
  const Qn = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Jr() {
    const [E] = n(ge)[0].ids, { photos: ie } = n(dt);
    if (!await ma(mp(n(ge)))) return;
    pt(), Y(`Stacked ${yt(ie)} photos`);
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
  const fo = (E) => Gt.day({ photo: E, ...n(Ye) }).catch(() => null), _a = (E) => location.pathname + (E ? `?day=${E}` : "");
  async function ba(E, ie) {
    const Oe = await vt(() => Gt.day({ ...E, ...n(Ye) }), ie);
    return Oe && !Oe.day && Y("That photo has no date, so it is not in any day"), Oe?.day ? Oe : null;
  }
  let Ft = null;
  async function $n(E, ie) {
    const Oe = await ba(E, () => $n(E, ie));
    if (!Oe || n(fe)) return;
    const ft = E.photo ?? null;
    x(X, null), Ft = ie, n(
      Re
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: ft, entered: !0 }, "", _a(Oe.day)), x(fe, { ...Oe, photo: ft }, !0);
  }
  async function An(E) {
    const ie = await ba({ day: E }, () => An(E));
    !ie || !n(fe) || (history.replaceState({ ...history.state, photo: null }, "", _a(ie.day)), x(fe, { ...ie, photo: null }, !0));
  }
  function Hr() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", _a(null)), wa();
  }
  async function wa() {
    x(X, null), x(Te, null), n(fe) && (x(fe, null), await Xr(), Ft !== null && n(Re)?.flash(Ft), Ft = null);
  }
  async function Ha() {
    const E = new URLSearchParams(location.search).get("day"), ie = E ? await ba({ day: E }, Ha) : null;
    if (!ie) {
      wa();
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
      await navigator.clipboard.writeText(p1(
        {
          stacking: n(le),
          sort: n(W),
          filters: n(P)
        },
        n(ge)
      )), Y(`Copied the ${E === 1 ? "id" : "ids"} of ${yt(E)} ${E === 1 ? "photo" : "photos"}`);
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
  var kr = E0();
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
              return n(P);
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
            onzoom: (wt) => x(de, og(wt), !0),
            onclear: () => x(P, {}, !0),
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
      s0(E, {});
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
      var ie = v0(), Oe = h(ie), ft = m(Oe, 4);
      _t(ft, 21, () => Ql, nr, (Vt, hn, dr) => {
        var Wt = o0();
        let Cn;
        var er = h(Wt), Sr = h(er), vn = m(er, 1, !0);
        H(() => {
          Cn = Fe(Wt, 1, "nav svelte-1n46o8q", null, Cn, { on: dr === n(l) }), ce(Wt, "aria-current", dr === n(l) ? "page" : void 0), B(Sr, n(hn).id), B(vn, n(hn).title);
        }), Z("click", Wt, () => x(l, dr, !0)), k(Vt, Wt);
      });
      var St = m(ft, 2);
      {
        var fn = (Vt) => {
          var hn = l0(), dr = h(hn);
          H(() => B(dr, n(se).picker)), k(Vt, hn);
        };
        Q(St, (Vt) => {
          n(se).picker && Vt(fn);
        });
      }
      var wn = m(St, 2);
      {
        var Kt = (Vt) => {
          var hn = h0(), dr = Ze(hn);
          {
            var Wt = (vn) => {
              var Sn = d0(), Mn = h(Sn);
              {
                var tr = (hr) => {
                  var vr = i0(), En = Ze(vr), gr = /* @__PURE__ */ I(() => he.bind(null, !0)), Za = m(En, 2), Ja = h(Za);
                  H(() => B(Ja, `in ${n(i) ?? ""}`)), Z("click", En, function(...Qa) {
                    n(gr)?.apply(this, Qa);
                  }), k(hr, vr);
                }, fr = (hr) => {
                  var vr = u0(), En = Ze(vr), gr = h(En), Za = m(En, 2);
                  {
                    var Ja = (Qa) => {
                      var iu = c0();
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
              var Sn = f0();
              k(vn, Sn);
            };
            Q(Cn, (vn) => {
              n(A) && vn(er);
            });
          }
          var Sr = m(Cn, 2);
          {
            let vn = /* @__PURE__ */ I(() => n(g)?.rules ?? []);
            Lm(Sr, {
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
        var zn = (Vt) => {
          Zm(Vt, {
            get root() {
              return Da;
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
          n(se).tree && Vt(zn);
        });
      }
      var ur = m(wt, 2);
      {
        let Vt = /* @__PURE__ */ I(() => n(g)?.rules ?? []), hn = /* @__PURE__ */ I(() => n(g)?.unmatched ?? null);
        d1(ur, {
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
      var Pn = m(ur, 2);
      n1(Pn, { oncomplete: ct }), Z("click", Oe, () => x(o, "grid")), k(E, ie);
    };
    Q(Xa, (E) => {
      n(o) === "triage" && E(ho);
    });
  }
  var Ss = m(Xa, 2), Va = h(Ss);
  {
    var b = (E) => {
      var ie = w0(), Oe = Ze(ie), ft = h(Oe), St = m(Oe, 2), fn = h(St), wn = m(St, 2);
      gv(wn, {
        get counts() {
          return n(g);
        },
        get files() {
          return n(w);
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
          Kp(Wt, {});
        };
        Q(Kt, (Wt) => {
          n(se).name === "dimensions" && Wt(wt);
        });
      }
      var zn = m(Kt, 2);
      {
        var ur = (Wt) => {
          var Cn = g0(), er = h(Cn), Sr = h(er), vn = m(er, 2), Sn = h(vn);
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
        Q(zn, (Wt) => {
          n(v).size && Wt(ur);
        });
      }
      var Pn = m(zn, 2);
      {
        let Wt = /* @__PURE__ */ I(() => n(_) === n(d) ? n(g) : null);
        o1(Pn, {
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
      var Vt = m(Pn, 2);
      {
        var hn = (Wt) => {
          var Cn = p0(), er = h(Cn), Sr = h(er);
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
          var Cn = b0(), er = h(Cn);
          {
            var Sr = (Sn) => {
              var Mn = m0();
              k(Sn, Mn);
            }, vn = (Sn) => {
              var Mn = _0(), tr = Ze(Mn), fr = h(tr), hr = m(tr, 2), vr = h(hr);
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
          n(ze) ? Wt(hn) : Wt(dr, -1);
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
    var z = (E) => {
      var ie = Xn(), Oe = Ze(ie);
      Uo(Oe, () => n(o), (ft) => {
        {
          let St = /* @__PURE__ */ I(() => n(o) === "grid" ? n(mt) : ""), fn = /* @__PURE__ */ I(() => n(o) === "grid" ? null : n(g)?.page_paths ?? null), wn = /* @__PURE__ */ I(() => n(o) === "triage"), Kt = /* @__PURE__ */ I(() => n(o) === "grid" && n(be)), wt = /* @__PURE__ */ I(() => n(o) === "grid" ? n(at) : "plain"), zn = /* @__PURE__ */ I(() => n(o) === "grid" ? n(de) : void 0), ur = /* @__PURE__ */ I(() => !n(fe)), Pn = /* @__PURE__ */ I(() => n(o) === "grid" && n(F) ? n(W) : null), Vt = /* @__PURE__ */ I(() => n(o) === "grid" ? qr : null);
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
                return n(zn);
              },
              get active() {
                return n(ur);
              },
              get dated() {
                return n(Pn);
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
              onExcludeFolder: Pe,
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
      (n(ze) || n(o) === "grid") && E(z);
    });
  }
  var N = m(M, 2);
  {
    var K = (E) => {
      var ie = M0(), Oe = h(ie);
      {
        var ft = (Kt) => {
          var wt = y0(), zn = m(Ze(wt), 2);
          Z("click", zn, Hr), k(Kt, wt);
        }, St = (Kt) => {
          var wt = x0(), zn = m(Ze(wt), 2);
          Z("click", zn, () => x(P, {}, !0)), k(Kt, wt);
        }, fn = /* @__PURE__ */ I(() => Object.values(n(P)).some((Kt) => Kt.length)), wn = (Kt) => {
          var wt = S0(), zn = m(Ze(wt), 2);
          {
            var ur = (Pn) => {
              var Vt = k0();
              Z("click", Vt, () => location.assign("/add")), k(Pn, Vt);
            };
            Q(zn, (Pn) => {
              jn || Pn(ur);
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
        Bp(E, {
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
    var Pt = (E) => {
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
      n(Te) && E(Pt);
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
      Uo(Oe, () => n(U), (ft) => {
        {
          let St = /* @__PURE__ */ I(() => n(U)?.text), fn = /* @__PURE__ */ I(() => n(U)?.undo ? { label: "Undo", run: n(U).undo } : null);
          Di(ft, {
            get text() {
              return n(St);
            },
            get action() {
              return n(fn);
            },
            onclose: () => x(U, null)
          });
        }
      }), k(E, ie);
    };
    Q(mn, (E) => {
      n(U) && E(Ms);
    });
  }
  H(() => {
    Ga = Fe($r, 1, "shell", null, Ga, { bare: n(o) === "grid" }), Rn = Fe(Bt, 1, "status", null, Rn, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(X) || n(be) && !n(fe))
    });
  }), k(e, kr), zt();
}
Nt(["click"]);
ih();
_l();
Od(location.pathname === "/add" ? ov : T0, { target: document.getElementById("app") });
