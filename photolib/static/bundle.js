var vo = Array.isArray, Mu = Array.prototype.indexOf, Zs = Array.prototype.includes, go = Array.from, Eu = Object.defineProperty, Sa = Object.getOwnPropertyDescriptor, Tu = Object.getOwnPropertyDescriptors, $i = Object.prototype, Au = Array.prototype, pl = Object.getPrototypeOf, ql = Object.isExtensible;
function Ru(e) {
  return typeof e == "function";
}
const Mt = () => {
};
function Pu(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function ec() {
  var e, t, r = new Promise((a, s) => {
    e = a, t = s;
  });
  return { promise: r, resolve: e, reject: t };
}
function ml(e, t, r = !1) {
  return e === void 0 ? r ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : e;
}
function na(e, t) {
  if (Array.isArray(e))
    return e;
  if (t === void 0 || !(Symbol.iterator in e))
    return Array.from(e);
  const r = [];
  for (const a of e)
    if (r.push(a), r.length === t) break;
  return r;
}
const vn = 2, Ra = 4, po = 8, tc = 1 << 24, Hn = 16, Kn = 32, Er = 64, Wo = 128, Un = 512, rn = 1024, an = 2048, $n = 4096, Mn = 8192, Ln = 16384, ca = 32768, Go = 1 << 25, Tr = 65536, Js = 1 << 17, zu = 1 << 18, Ia = 1 << 19, Cu = 1 << 20, ir = 1 << 25, la = 65536, Qs = 1 << 21, Ma = 1 << 22, Fr = 1 << 23, ra = Symbol("$state"), Ou = Symbol("legacy props"), Lu = Symbol(""), nc = Symbol("attributes"), Xo = Symbol("class"), Vo = Symbol("style"), Zo = Symbol("text"), Hs = Symbol("form reset"), _s = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Nu = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function rc(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Iu() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Du(e, t, r) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Fu(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ju() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Bu(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function qu() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Hu(e) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Yu() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Uu() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ku() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Wu() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Gu = 1, Xu = 2, ac = 4, Vu = 8, Zu = 16, Ju = 1, Qu = 4, $u = 8, ed = 16, td = 1, nd = 2, rd = 4, sc = 1, ad = 2, nn = Symbol("uninitialized"), sd = "http://www.w3.org/1999/xhtml";
function od() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function ld() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function id() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function oc(e) {
  return e === this.v;
}
function cd(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function lc(e) {
  return !cd(e, this.v);
}
const ud = [];
function Hl(e, t = !1, r = !1) {
  return Ys(e, /* @__PURE__ */ new Map(), "", ud, null, r);
}
function Ys(e, t, r, a, s = null, o = !1) {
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
    if (vo(e)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(e.length)
      );
      t.set(e, i), s !== null && t.set(s, i);
      for (var c = 0; c < e.length; c += 1) {
        var d = e[c];
        c in e && (i[c] = Ys(d, t, r, a, null, o));
      }
      return i;
    }
    if (pl(e) === $i) {
      i = {}, t.set(e, i), s !== null && t.set(s, i);
      for (var u of Object.keys(e))
        i[u] = Ys(
          // @ts-expect-error
          e[u],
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
      return Ys(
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
let pn = null;
function Pa(e) {
  pn = e;
}
function Et(e, t = !1, r) {
  pn = {
    p: pn,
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
function Tt(e) {
  var t = (
    /** @type {ComponentContext} */
    pn
  ), r = t.e;
  if (r !== null) {
    t.e = null;
    for (var a of r)
      Tc(a);
  }
  return e !== void 0 && (t.x = e), t.i = !0, pn = t.p, e ?? /** @type {T} */
  {};
}
function ic() {
  return !0;
}
let ea = [];
function cc() {
  var e = ea;
  ea = [], Pu(e);
}
function Zn(e) {
  if (ea.length === 0 && !fs) {
    var t = ea;
    queueMicrotask(() => {
      t === ea && cc();
    });
  }
  ea.push(e);
}
function dd() {
  for (; ea.length > 0; )
    cc();
}
function uc(e) {
  var t = yt;
  if (t === null)
    return St.f |= Fr, e;
  if ((t.f & ca) === 0 && (t.f & Ra) === 0)
    throw e;
  Dr(e, t);
}
function Dr(e, t) {
  if (!(t !== null && (t.f & Ln) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Wo) !== 0) {
        if ((t.f & ca) === 0)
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
const fd = -7169;
function Zt(e, t) {
  e.f = e.f & fd | t;
}
function bl(e) {
  (e.f & Un) !== 0 || e.deps === null ? Zt(e, rn) : Zt(e, $n);
}
function dc(e) {
  if (e !== null)
    for (const t of e)
      (t.f & vn) === 0 || (t.f & la) === 0 || (t.f ^= la, dc(
        /** @type {Derived} */
        t.deps
      ));
}
function fc(e, t, r) {
  (e.f & an) !== 0 ? t.add(e) : (e.f & $n) !== 0 && r.add(e), dc(e.deps), Zt(e, rn);
}
let Ns = !1;
function hd(e) {
  var t = Ns;
  try {
    return Ns = !1, [e(), Ns];
  } finally {
    Ns = t;
  }
}
function hc(e, t) {
  {
    const r = document.body;
    e.autofocus = !0, Zn(() => {
      document.activeElement === r && e.focus();
    });
  }
}
let Yl = !1;
function vd() {
  Yl || (Yl = !0, document.addEventListener(
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[Hs]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function gd(e, t, r, a = !0) {
  a && r();
  for (var s of t)
    e.addEventListener(s, r);
  xs(() => {
    for (var o of t)
      e.removeEventListener(o, r);
  });
}
function dr(e) {
  var t = St, r = yt;
  Wn(null), ur(null);
  try {
    return e();
  } finally {
    Wn(t), ur(r);
  }
}
function pd(e, t, r, a = r) {
  e.addEventListener(t, () => dr(r));
  const s = (
    /** @type {any} */
    e[Hs]
  );
  s ? e[Hs] = () => {
    s(), a(!0);
  } : e[Hs] = () => a(!0), vd();
}
function vc(e) {
  let t = 0, r = ia(0), a;
  return () => {
    xl() && (n(r), mo(() => (t === 0 && (a = Qt(() => e(() => hs(r)))), t += 1, () => {
      Zn(() => {
        t -= 1, t === 0 && (a?.(), a = void 0, hs(r));
      });
    })));
  };
}
var md = Tr | Ia;
function bd(e, t, r, a) {
  new _d(e, t, r, a);
}
class _d {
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
  #b = vc(() => (this.#d = ia(this.#g), () => {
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
      l.b = this, l.f |= Wo, a(o);
    }, this.parent = /** @type {Effect} */
    yt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#a = Fa(() => {
      this.#h();
    }, md);
  }
  #m() {
    try {
      this.#o = Bn(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const r = this.#t.failed, { reset: a, invoke_onerror: s } = this.#_(t);
    Zn(s), r && (this.#i = Bn(() => {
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
  #_(t) {
    var r = !1, a = !1;
    const s = () => {
      if (r) {
        id();
        return;
      }
      r = !0, a && Wu(), this.#i !== null && sa(this.#i, () => {
        this.#i = null;
      }), this.#v(() => {
        this.#h();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        a = !0, this.#t.onerror?.(t, s), a = !1;
      } catch (l) {
        Dr(l, this.#a && this.#a.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#r = Bn(() => t(this.#e)), Zn(() => {
      var r = this.#s = document.createDocumentFragment(), a = kr();
      r.append(a), this.#o = this.#v(() => Bn(() => this.#l(a))), this.#c === 0 && (this.#e.before(r), this.#s = null, sa(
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
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Bn(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Sl(this.#o, t);
        const r = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#r = Bn(() => r(this.#e));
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
    fc(t, this.#f, this.#p);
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
    var r = yt, a = St, s = pn;
    ur(this.#a), Wn(this.#a), Pa(this.#a.ctx);
    try {
      return jr.ensure(), t();
    } catch (o) {
      return uc(o), null;
    } finally {
      ur(r), Wn(a), Pa(s);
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
    this.#c += t, this.#c === 0 && (this.#w(r), this.#r && sa(this.#r, () => {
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
    this.#k(t, r), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Zn(() => {
      this.#u = !1, this.#d && za(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#b(), n(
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
    this.#o && (Rn(this.#o), this.#o = null), this.#r && (Rn(this.#r), this.#r = null), this.#i && (Rn(this.#i), this.#i = null);
    let r = this.#t.failed;
    const a = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), r && (this.#i = this.#v(() => {
        try {
          return Bn(() => {
            var i = (
              /** @type {Effect} */
              yt
            );
            i.b = this, i.f |= Wo, r(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Dr(
            i,
            /** @type {Effect} */
            this.#a.parent
          ), null;
        }
      }));
    };
    Zn(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Dr(o, this.#a && this.#a.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        a,
        /** @param {unknown} e */
        (o) => Dr(o, this.#a && this.#a.parent)
      ) : a(s);
    });
  }
}
function wd(e, t, r, a) {
  const s = gs;
  var o = e.filter((v) => !v.settled), l = t.map(s);
  if (r.length === 0 && o.length === 0) {
    a(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    yt
  ), c = yd(), d = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((v) => v.promise)) : null;
  function u(v) {
    if ((i.f & Ln) === 0) {
      c();
      try {
        a([...l, ...v]);
      } catch (y) {
        Dr(y, i);
      }
      $s();
    }
  }
  var f = gc();
  if (r.length === 0) {
    d.then(() => u([])).finally(f);
    return;
  }
  function h() {
    Promise.all(r.map((v) => /* @__PURE__ */ xd(v))).then(u).catch((v) => Dr(v, i)).finally(f);
  }
  d ? d.then(() => {
    c(), h(), $s();
  }) : h();
}
function yd() {
  var e = (
    /** @type {Effect} */
    yt
  ), t = St, r = pn, a = (
    /** @type {Batch} */
    wt
  );
  return function(o = !0) {
    ur(e), Wn(t), Pa(r), o && (e.f & Ln) === 0 && (a?.activate(), a?.apply());
  };
}
function $s(e = !0) {
  ur(null), Wn(null), Pa(null), e && wt?.deactivate();
}
function gc() {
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
function gs(e) {
  var t = vn | an;
  return yt !== null && (yt.f |= Ia), {
    ctx: pn,
    deps: null,
    effects: null,
    equals: oc,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      nn
    ),
    wv: 0,
    parent: yt,
    ac: null
  };
}
const os = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function xd(e, t, r) {
  let a = (
    /** @type {Effect | null} */
    yt
  );
  a === null && Iu();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ia(
    /** @type {V} */
    nn
  ), l = !St, i = /* @__PURE__ */ new Set();
  return Fd(() => {
    var c = (
      /** @type {Effect} */
      yt
    ), d = ec();
    s = d.promise;
    try {
      Promise.resolve(e()).then(d.resolve, (v) => {
        v !== _s && d.reject(v);
      }).finally($s);
    } catch (v) {
      d.reject(v), $s();
    }
    var u = (
      /** @type {Batch} */
      wt
    );
    if (l) {
      if ((c.f & ca) !== 0)
        var f = gc();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        a.b?.is_rendered()
      )
        u.async_deriveds.get(c)?.reject(os);
      else
        for (const v of i.values())
          v.reject(os);
      i.add(d), u.async_deriveds.set(c, d);
    }
    const h = (v, y = void 0) => {
      f?.(), i.delete(d), y !== os && (u.activate(), y ? (o.f |= Fr, za(o, y)) : ((o.f & Fr) !== 0 && (o.f ^= Fr), za(o, v)), u.deactivate());
    };
    d.promise.then(h, (v) => h(null, v || "unknown"));
  }), xs(() => {
    for (const c of i)
      c.reject(os);
  }), new Promise((c) => {
    function d(u) {
      function f() {
        u === s ? c(o) : d(s);
      }
      u.then(f, f);
    }
    d(s);
  });
}
// @__NO_SIDE_EFFECTS__
function j(e) {
  const t = /* @__PURE__ */ gs(e);
  return Cc(t), t;
}
// @__NO_SIDE_EFFECTS__
function ws(e) {
  const t = /* @__PURE__ */ gs(e);
  return t.equals = lc, t;
}
function kd(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var r = 0; r < t.length; r += 1)
      Rn(
        /** @type {Effect} */
        t[r]
      );
  }
}
function _l(e) {
  var t, r = yt, a = e.parent;
  if (!Ar && a !== null && e.v !== nn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (a.f & (Ln | Mn)) !== 0)
    return od(), e.v;
  ur(a);
  try {
    e.f &= ~la, kd(e), t = Ic(e);
  } finally {
    ur(r);
  }
  return t;
}
function pc(e) {
  var t = _l(e);
  if (!e.equals(t) && (e.wv = Lc(), (!wt?.is_fork || e.deps === null) && (wt !== null ? (wt.capture(e, t, !0), Jo?.capture(e, t, !0)) : e.v = t, e.deps === null))) {
    Zt(e, rn);
    return;
  }
  Ar || (Jn !== null ? (xl() || wt?.is_fork) && Jn.set(e, t) : bl(e));
}
function Sd(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && dr(() => {
        t.ac.abort(_s), t.ac = null;
      }), t.fn !== null && (t.teardown = Mt), ps(t, 0), kl(t));
}
function mc(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Ca(t);
}
let Eo = null, ma = null, wt = null, Jo = null, Jn = null, Qo = null, fs = !1, To = !1, xa = null, Us = null;
var Ul = 0;
let Md = 1;
class jr {
  id = Md++;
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
    ma === null ? Eo = ma = this : (ma.#t = this, this.#n = ma), ma = this;
  }
  #b() {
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
        Zt(s, an), r(s);
      for (s of a.m)
        Zt(s, $n), r(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, Ul++ > 1e3 && (this.#v(), Td());
    for (const c of this.#c)
      this.#u.delete(c), Zt(c, an), this.schedule(c);
    for (const c of this.#u)
      Zt(c, $n), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var r = xa = [], a = [], s = Us = [];
    for (const c of t)
      try {
        this.#y(c, r, a);
      } catch (d) {
        throw wc(c), this.#b() || this.discard(), d;
      }
    if (wt = null, s.length > 0) {
      var o = jr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (xa = null, Us = null, this.#b()) {
      this.#h(a), this.#h(r);
      for (const [c, d] of this.#f)
        _c(c, d);
      s.length > 0 && /** @type {unknown} */
      wt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#h(a), this.#h(r), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Jo = this, Kl(a), Kl(r), Jo = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      wt
    );
    if (this.#o === 0 && (this.#s.length === 0 || i !== null) && this.#v(), this.#s.length > 0)
      if (i !== null) {
        const c = i;
        c.#s.push(...this.#s.filter((d) => !c.#s.includes(d)));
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
    t.f ^= rn;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Kn | Er)) !== 0, i = l && (o & rn) !== 0, c = i || (o & Mn) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= rn : (o & Ra) !== 0 ? r.push(s) : ks(s) && ((o & Hn) !== 0 && this.#u.add(s), Ca(s));
        var d = s.first;
        if (d !== null) {
          s = d;
          continue;
        }
      }
      for (; s !== null; ) {
        var u = s.next;
        if (u !== null) {
          s = u;
          break;
        }
        s = s.parent;
      }
    }
  }
  #_() {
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
      if (s !== null && !((a.f & vn) !== 0 && (a.f & (an | $n)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & vn) !== 0)
            r(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Ma | Hn) && !this.async_deriveds.has(l) && (this.#u.delete(l), Zt(l, an), this.schedule(l));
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
      fc(t[r], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, r, a = !1) {
    t.v !== nn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Fr) === 0 && (this.current.set(t, [r, a]), Jn?.set(t, r)), this.is_fork || (t.v = r);
  }
  activate() {
    wt = this;
  }
  deactivate() {
    wt = null, Jn = null;
  }
  flush() {
    try {
      To = !0, wt = this, this.#m();
    } finally {
      Ul = 0, Qo = null, xa = null, Us = null, To = !1, wt = null, Jn = null, aa.clear();
    }
  }
  discard() {
    for (const t of this.#a) t(this);
    this.#a.clear();
    for (const t of this.async_deriveds.values())
      t.reject(os);
    this.#v(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #w() {
    for (let f = Eo; f !== null; f = f.#t) {
      var t = f.id < this.id, r = [];
      for (const [h, [v, y]] of this.current) {
        if (f.current.has(h)) {
          var a = (
            /** @type {[any, boolean]} */
            f.current.get(h)[0]
          );
          if (t && v !== a)
            f.current.set(h, [v, y]);
          else
            continue;
        }
        r.push(h);
      }
      if (t)
        for (const [h, v] of this.async_deriveds) {
          const y = f.async_deriveds.get(h);
          y && v.promise.then(y.resolve).catch(y.reject);
        }
      var s = [...f.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        f.current.get(h)[1]
      );
      if (!(!f.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && f.discard();
        else if (r.length > 0) {
          if (t)
            for (const h of this.#p)
              f.unskip_effect(h, (v) => {
                (v.f & (Hn | Ma)) !== 0 ? f.schedule(v) : f.#h([v]);
              });
          f.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of r)
            bc(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var d = [...f.current].filter(([h, v]) => {
            const y = this.current.get(h);
            return y ? y[0] !== v[0] || y[1] !== v[1] : !0;
          }).map(([h]) => h);
          if (d.length > 0)
            for (const h of this.#g)
              (h.f & (Ln | Mn | Js)) === 0 && wl(h, d, i) && ((h.f & (Ma | Hn)) !== 0 ? (Zt(h, an), f.schedule(h)) : f.#c.add(h));
          if (f.#s.length > 0 && !f.#d) {
            f.apply();
            for (var u of f.#s)
              f.#y(u, [], []);
            f.#s = [];
          }
          f.deactivate();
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
    this.#d || (this.#d = !0, Zn(() => {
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
    return (this.#i ??= ec()).promise;
  }
  static ensure() {
    if (wt === null) {
      const t = wt = new jr();
      !To && !fs && Zn(() => {
        t.#e || t.flush();
      });
    }
    return wt;
  }
  apply() {
    {
      Jn = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Qo = t, t.b?.is_pending && (t.f & (Ra | po | tc)) !== 0 && (t.f & ca) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var r = t; r.parent !== null; ) {
      r = r.parent;
      var a = r.f;
      if (xa !== null && r === yt && (St === null || (St.f & vn) === 0))
        return;
      if ((a & (Er | Kn)) !== 0) {
        if ((a & rn) === 0)
          return;
        r.f ^= rn;
      }
    }
    this.#s.push(r);
  }
  #v() {
    if (this.linked) {
      var t = this.#n, r = this.#t;
      t === null ? Eo = r : t.#t = r, r === null ? ma = t : r.#n = t, this.linked = !1;
    }
  }
}
function Ed(e) {
  var t = fs;
  fs = !0;
  try {
    for (var r; ; ) {
      if (dd(), wt === null)
        return (
          /** @type {T} */
          r
        );
      wt.flush();
    }
  } finally {
    fs = t;
  }
}
function Td() {
  try {
    qu();
  } catch (e) {
    Dr(e, Qo);
  }
}
let mr = null;
function Kl(e) {
  var t = e.length;
  if (t !== 0) {
    for (var r = 0; r < t; ) {
      var a = e[r++];
      if ((a.f & (Ln | Mn)) === 0 && ks(a) && (mr = /* @__PURE__ */ new Set(), Ca(a), a.deps === null && a.first === null && a.nodes === null && a.teardown === null && a.ac === null && Rc(a), mr?.size > 0)) {
        aa.clear();
        for (const s of mr) {
          if ((s.f & (Ln | Mn)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            mr.has(l) && (mr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (Ln | Mn)) === 0 && Ca(c);
          }
        }
        mr.clear();
      }
    }
    mr = null;
  }
}
function bc(e, t, r, a) {
  if (!r.has(e) && (r.add(e), e.reactions !== null))
    for (const s of e.reactions) {
      const o = s.f;
      (o & vn) !== 0 ? bc(
        /** @type {Derived} */
        s,
        t,
        r,
        a
      ) : (o & (Ma | Hn)) !== 0 && (o & an) === 0 && wl(s, t, a) && (Zt(s, an), yl(
        /** @type {Effect} */
        s
      ));
    }
}
function wl(e, t, r) {
  const a = r.get(e);
  if (a !== void 0) return a;
  if (e.deps !== null)
    for (const s of e.deps) {
      if (Zs.call(t, s))
        return !0;
      if ((s.f & vn) !== 0 && wl(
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
function yl(e) {
  wt.schedule(e);
}
function _c(e, t) {
  if (!((e.f & Kn) !== 0 && (e.f & rn) !== 0)) {
    (e.f & an) !== 0 ? t.d.push(e) : (e.f & $n) !== 0 && t.m.push(e), Zt(e, rn);
    for (var r = e.first; r !== null; )
      _c(r, t), r = r.next;
  }
}
function wc(e) {
  Zt(e, rn);
  for (var t = e.first; t !== null; )
    wc(t), t = t.next;
}
let eo = /* @__PURE__ */ new Set();
const aa = /* @__PURE__ */ new Map();
let yc = !1;
function ia(e, t) {
  var r = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: e,
    reactions: null,
    equals: oc,
    rv: 0,
    wv: 0
  };
  return r;
}
// @__NO_SIDE_EFFECTS__
function le(e, t) {
  const r = ia(e);
  return Cc(r), r;
}
// @__NO_SIDE_EFFECTS__
function Ad(e, t = !1, r = !0) {
  const a = ia(e);
  return t || (a.equals = lc), a;
}
function x(e, t, r = !1) {
  St !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Qn || (St.f & Js) !== 0) && ic() && (St.f & (vn | Hn | Ma | Js)) !== 0 && (cr === null || !cr.has(e)) && Ku();
  let a = r ? Pt(t) : t;
  return za(e, a, Us);
}
function za(e, t, r = null) {
  if (!e.equals(t)) {
    aa.set(e, Ar ? t : e.v);
    var a = jr.ensure();
    if (a.capture(e, t), (e.f & vn) !== 0) {
      const s = (
        /** @type {Derived} */
        e
      );
      (e.f & an) !== 0 && _l(s), Jn === null && bl(s);
    }
    e.wv = Lc(), xc(e, an, r), yt !== null && (yt.f & rn) !== 0 && (yt.f & (Kn | Er)) === 0 && (Fn === null ? qd([e]) : Fn.push(e)), !a.is_fork && eo.size > 0 && !yc && Rd();
  }
  return t;
}
function Rd() {
  yc = !1;
  for (const e of eo) {
    (e.f & rn) !== 0 && Zt(e, $n);
    let t;
    try {
      t = ks(e);
    } catch {
      t = !0;
    }
    t && Ca(e);
  }
  eo.clear();
}
function Pd(e, t = 1) {
  var r = n(e), a = t === 1 ? r++ : r--;
  return x(e, r), a;
}
function hs(e) {
  x(e, e.v + 1);
}
function xc(e, t, r) {
  var a = e.reactions;
  if (a !== null)
    for (var s = a.length, o = 0; o < s; o++) {
      var l = a[o], i = l.f, c = (i & an) === 0;
      if (c && Zt(l, t), (i & Js) !== 0)
        eo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & vn) !== 0) {
        var d = (
          /** @type {Derived} */
          l
        );
        Jn?.delete(d), (i & la) === 0 && (i & Un && (yt === null || (yt.f & Qs) === 0) && (l.f |= la), xc(d, $n, r));
      } else if (c) {
        var u = (
          /** @type {Effect} */
          l
        );
        (i & Hn) !== 0 && mr !== null && mr.add(u), r !== null ? r.push(u) : yl(u);
      }
    }
}
function Pt(e) {
  if (typeof e != "object" || e === null || ra in e)
    return e;
  const t = pl(e);
  if (t !== $i && t !== Au)
    return e;
  var r = /* @__PURE__ */ new Map(), a = vo(e), s = /* @__PURE__ */ le(0), o = oa, l = (i) => {
    if (oa === o)
      return i();
    var c = St, d = oa;
    Wn(null), Xl(o);
    var u = i();
    return Wn(c), Xl(d), u;
  };
  return a && r.set("length", /* @__PURE__ */ le(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(i, c, d) {
        (!("value" in d) || d.configurable === !1 || d.enumerable === !1 || d.writable === !1) && Yu();
        var u = r.get(c);
        return u === void 0 ? l(() => {
          var f = /* @__PURE__ */ le(d.value);
          return r.set(c, f), f;
        }) : x(u, d.value, !0), !0;
      },
      deleteProperty(i, c) {
        var d = r.get(c);
        if (d === void 0) {
          if (c in i) {
            const u = l(() => /* @__PURE__ */ le(nn));
            r.set(c, u), hs(s);
          }
        } else
          x(d, nn), hs(s);
        return !0;
      },
      get(i, c, d) {
        if (c === ra)
          return e;
        var u = r.get(c), f = c in i;
        if (u === void 0 && (!f || Sa(i, c)?.writable) && (u = l(() => {
          var v = Pt(f ? i[c] : nn), y = /* @__PURE__ */ le(v);
          return y;
        }), r.set(c, u)), u !== void 0) {
          var h = n(u);
          return h === nn ? void 0 : h;
        }
        return Reflect.get(i, c, d);
      },
      getOwnPropertyDescriptor(i, c) {
        var d = Reflect.getOwnPropertyDescriptor(i, c);
        if (d && "value" in d) {
          var u = r.get(c);
          u && (d.value = n(u));
        } else if (d === void 0) {
          var f = r.get(c), h = f?.v;
          if (f !== void 0 && h !== nn)
            return {
              enumerable: !0,
              configurable: !0,
              value: h,
              writable: !0
            };
        }
        return d;
      },
      has(i, c) {
        if (c === ra)
          return !0;
        var d = r.get(c), u = d !== void 0 && d.v !== nn || Reflect.has(i, c);
        if (d !== void 0 || yt !== null && (!u || Sa(i, c)?.writable)) {
          d === void 0 && (d = l(() => {
            var h = u ? Pt(i[c]) : nn, v = /* @__PURE__ */ le(h);
            return v;
          }), r.set(c, d));
          var f = n(d);
          if (f === nn)
            return !1;
        }
        return u;
      },
      set(i, c, d, u) {
        var f = r.get(c), h = c in i;
        if (a && c === "length")
          for (var v = d; v < /** @type {Source<number>} */
          f.v; v += 1) {
            var y = r.get(v + "");
            y !== void 0 ? x(y, nn) : v in i && (y = l(() => /* @__PURE__ */ le(nn)), r.set(v + "", y));
          }
        if (f === void 0)
          (!h || Sa(i, c)?.writable) && (f = l(() => /* @__PURE__ */ le(void 0)), x(f, Pt(d)), r.set(c, f));
        else {
          h = f.v !== nn;
          var _ = l(() => Pt(d));
          x(f, _);
        }
        var b = Reflect.getOwnPropertyDescriptor(i, c);
        if (b?.set && b.set.call(u, d), !h) {
          if (a && typeof c == "string") {
            var k = (
              /** @type {Source<number>} */
              r.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= k.v && x(k, S + 1);
          }
          hs(s);
        }
        return !0;
      },
      ownKeys(i) {
        n(s);
        var c = Reflect.ownKeys(i).filter((f) => {
          var h = r.get(f);
          return h === void 0 || h.v !== nn;
        });
        for (var [d, u] of r)
          u.v !== nn && !(d in i) && c.push(d);
        return c;
      },
      setPrototypeOf() {
        Uu();
      }
    }
  );
}
function Wl(e) {
  try {
    if (e !== null && typeof e == "object" && ra in e)
      return e[ra];
  } catch {
  }
  return e;
}
function zd(e, t) {
  return Object.is(Wl(e), Wl(t));
}
var sn, kc, Sc, Mc;
function Cd() {
  if (sn === void 0) {
    sn = window, kc = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, r = Text.prototype;
    Sc = Sa(t, "firstChild").get, Mc = Sa(t, "nextSibling").get, ql(e) && (e[Xo] = void 0, e[nc] = null, e[Vo] = void 0, e.__e = void 0), ql(r) && (r[Zo] = void 0);
  }
}
function kr(e = "") {
  return document.createTextNode(e);
}
// @__NO_SIDE_EFFECTS__
function br(e) {
  return (
    /** @type {TemplateNode | null} */
    Sc.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function ys(e) {
  return (
    /** @type {TemplateNode | null} */
    Mc.call(e)
  );
}
function g(e, t) {
  return /* @__PURE__ */ br(e);
}
function Je(e, t = !1) {
  {
    var r = /* @__PURE__ */ br(e);
    return r instanceof Comment && r.data === "" ? /* @__PURE__ */ ys(r) : r;
  }
}
function w(e, t = 1, r = !1) {
  let a = e;
  for (; t--; )
    a = /** @type {TemplateNode} */
    /* @__PURE__ */ ys(a);
  return a;
}
function Od(e) {
  e.textContent = "";
}
function Ec() {
  return !1;
}
function Ld(e, t, r) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    r ? document.createElement(e, { is: r }) : document.createElement(e)
  );
}
function Nd(e) {
  yt === null && (St === null && Bu(), ju()), Ar && Fu();
}
function Id(e, t) {
  var r = t.last;
  r === null ? t.last = t.first = e : (r.next = e, e.prev = r, t.last = e);
}
function Rr(e, t) {
  var r = yt;
  r !== null && (r.f & Mn) !== 0 && (e |= Mn);
  var a = {
    ctx: pn,
    deps: null,
    nodes: null,
    f: e | an | Un,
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
    xa !== null ? xa.push(a) : jr.ensure().schedule(a);
  else if (t !== null) {
    try {
      Ca(a);
    } catch (l) {
      throw Rn(a), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ia) === 0 && (s = s.first, (e & Hn) !== 0 && (e & Tr) !== 0 && s !== null && (s.f |= Tr));
  }
  if (s !== null && (s.parent = r, r !== null && Id(s, r), St !== null && (St.f & vn) !== 0 && (e & Er) === 0)) {
    var o = (
      /** @type {Derived} */
      St
    );
    (o.effects ??= []).push(s);
  }
  return a;
}
function xl() {
  return St !== null && !Qn;
}
function xs(e) {
  const t = Rr(po, null);
  return Zt(t, rn), t.teardown = e, t;
}
function zt(e) {
  Nd();
  var t = (
    /** @type {Effect} */
    yt.f
  ), r = !St && (t & Kn) !== 0 && pn !== null && !pn.i;
  if (r) {
    var a = (
      /** @type {ComponentContext} */
      pn
    );
    (a.e ??= []).push(e);
  } else
    return Tc(e);
}
function Tc(e) {
  return Rr(Ra | Cu, e);
}
function Dd(e) {
  jr.ensure();
  const t = Rr(Er | Ia, e);
  return (r = {}) => new Promise((a) => {
    r.outro ? sa(t, () => {
      Rn(t), a(void 0);
    }) : (Rn(t), a(void 0));
  });
}
function Da(e) {
  return Rr(Ra, e);
}
function Fd(e) {
  return Rr(Ma | Ia, e);
}
function mo(e, t = 0) {
  return Rr(po | t, e);
}
function Y(e, t = [], r = [], a = []) {
  wd(a, t, r, (s) => {
    Rr(po, () => {
      e(...s.map(n));
    });
  });
}
function Fa(e, t = 0) {
  var r = Rr(Hn | t, e);
  return r;
}
function Bn(e) {
  return Rr(Kn | Ia, e);
}
function Ac(e) {
  var t = e.teardown;
  if (t !== null) {
    const r = Ar, a = St;
    Gl(!0), Wn(null);
    try {
      t.call(null);
    } finally {
      Gl(r), Wn(a);
    }
  }
}
function kl(e, t = !1) {
  var r = e.first;
  for (e.first = e.last = null; r !== null; ) {
    const s = r.ac;
    s !== null && dr(() => {
      s.abort(_s);
    });
    var a = r.next;
    (r.f & Er) !== 0 ? r.parent = null : Rn(r, t), r = a;
  }
}
function jd(e) {
  for (var t = e.first; t !== null; ) {
    var r = t.next;
    (t.f & Kn) === 0 && Rn(t), t = r;
  }
}
function Rn(e, t = !0) {
  var r = !1;
  (t || (e.f & zu) !== 0) && e.nodes !== null && e.nodes.end !== null && (Bd(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), r = !0), e.f |= Go, kl(e, t && !r), ps(e, 0);
  var a = e.nodes && e.nodes.t;
  if (a !== null)
    for (const o of a)
      o.stop();
  Ac(e), e.f ^= Go, e.f |= Ln;
  var s = e.parent;
  s !== null && s.first !== null && Rc(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.fn = e.nodes = e.ac = e.b = null;
}
function Bd(e, t) {
  for (; e !== null; ) {
    var r = e === t ? null : /* @__PURE__ */ ys(e);
    e.remove(), e = r;
  }
}
function Rc(e) {
  var t = e.parent, r = e.prev, a = e.next;
  r !== null && (r.next = a), a !== null && (a.prev = r), t !== null && (t.first === e && (t.first = a), t.last === e && (t.last = r));
}
function sa(e, t, r = !0) {
  var a = [];
  Pc(e, a, !0);
  var s = () => {
    r && Rn(e), t && t();
  }, o = a.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of a)
      i.out(l);
  } else
    s();
}
function Pc(e, t, r) {
  if ((e.f & Mn) === 0) {
    e.f ^= Mn;
    var a = e.nodes && e.nodes.t;
    if (a !== null)
      for (const i of a)
        (i.is_global || r) && t.push(i);
    for (var s = e.first; s !== null; ) {
      var o = s.next;
      if ((s.f & Er) === 0) {
        var l = (s.f & Tr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Kn) !== 0 && (e.f & Hn) !== 0;
        Pc(s, t, l ? r : !1);
      }
      s = o;
    }
  }
}
function to(e) {
  zc(e, !0);
}
function zc(e, t) {
  if ((e.f & Mn) !== 0) {
    e.f ^= Mn, (e.f & rn) === 0 && (Zt(e, an), jr.ensure().schedule(e));
    for (var r = e.first; r !== null; ) {
      var a = r.next, s = (r.f & Tr) !== 0 || (r.f & Kn) !== 0;
      zc(r, s ? t : !1), r = a;
    }
    var o = e.nodes && e.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Sl(e, t) {
  if (e.nodes)
    for (var r = e.nodes.start, a = e.nodes.end; r !== null; ) {
      var s = r === a ? null : /* @__PURE__ */ ys(r);
      t.append(r), r = s;
    }
}
let Ks = !1, Ar = !1;
function Gl(e) {
  Ar = e;
}
let St = null, Qn = !1;
function Wn(e) {
  St = e;
}
let yt = null;
function ur(e) {
  yt = e;
}
let cr = null;
function Cc(e) {
  St !== null && (cr ??= /* @__PURE__ */ new Set()).add(e);
}
let An = null, On = 0, Fn = null;
function qd(e) {
  Fn = e;
}
let Oc = 1, ta = 0, oa = ta;
function Xl(e) {
  oa = e;
}
function Lc() {
  return ++Oc;
}
function ks(e) {
  var t = e.f;
  if ((t & an) !== 0)
    return !0;
  if (t & vn && (e.f &= ~la), (t & $n) !== 0) {
    for (var r = (
      /** @type {Value[]} */
      e.deps
    ), a = r.length, s = 0; s < a; s++) {
      var o = r[s];
      if (ks(
        /** @type {Derived} */
        o
      ) && pc(
        /** @type {Derived} */
        o
      ), o.wv > e.wv)
        return !0;
    }
    (t & Un) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Jn === null && Zt(e, rn);
  }
  return !1;
}
function Nc(e, t, r = !0) {
  var a = e.reactions;
  if (a !== null && !(cr !== null && cr.has(e)))
    for (var s = 0; s < a.length; s++) {
      var o = a[s];
      (o.f & vn) !== 0 ? Nc(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (r ? Zt(o, an) : (o.f & rn) !== 0 && Zt(o, $n), yl(
        /** @type {Effect} */
        o
      ));
    }
}
function Ic(e) {
  var t = An, r = On, a = Fn, s = St, o = cr, l = pn, i = Qn, c = oa, d = e.f;
  An = /** @type {null | Value[]} */
  null, On = 0, Fn = null, St = (d & (Kn | Er)) === 0 ? e : null, cr = null, Pa(e.ctx), Qn = !1, oa = ++ta, e.ac !== null && (dr(() => {
    e.ac.abort(_s);
  }), e.ac = null);
  try {
    e.f |= Qs;
    var u = (
      /** @type {Function} */
      e.fn
    ), f = u();
    e.f |= ca;
    var h = e.deps, v = wt?.is_fork;
    if (An !== null) {
      var y;
      if (v || ps(e, On), h !== null && On > 0)
        for (h.length = On + An.length, y = 0; y < An.length; y++)
          h[On + y] = An[y];
      else
        e.deps = h = An;
      if (xl() && (e.f & Un) !== 0)
        for (y = On; y < h.length; y++)
          (h[y].reactions ??= []).push(e);
    } else !v && h !== null && On < h.length && (ps(e, On), h.length = On);
    if (ic() && Fn !== null && !Qn && h !== null && (e.f & (vn | $n | an)) === 0)
      for (y = 0; y < /** @type {Source[]} */
      Fn.length; y++)
        Nc(
          Fn[y],
          /** @type {Effect} */
          e
        );
    if (s !== null && s !== e) {
      if (ta++, s.deps !== null)
        for (let _ = 0; _ < r; _ += 1)
          s.deps[_].rv = ta;
      if (t !== null)
        for (const _ of t)
          _.rv = ta;
      Fn !== null && (a === null ? a = Fn : a.push(.../** @type {Source[]} */
      Fn));
    }
    return (e.f & Fr) !== 0 && (e.f ^= Fr), f;
  } catch (_) {
    return uc(_);
  } finally {
    e.f ^= Qs, An = t, On = r, Fn = a, St = s, cr = o, Pa(l), Qn = i, oa = c;
  }
}
function Hd(e, t) {
  let r = t.reactions;
  if (r !== null) {
    var a = Mu.call(r, e);
    if (a !== -1) {
      var s = r.length - 1;
      s === 0 ? r = t.reactions = null : (r[a] = r[s], r.pop());
    }
  }
  if (r === null && (t.f & vn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (An === null || !Zs.call(An, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Un) !== 0 && (o.f ^= Un, o.f &= ~la), o.v !== nn && bl(o), o.ac !== null && dr(() => {
      o.ac.abort(_s), o.ac = null, Zt(o, an);
    }), Sd(o), ps(o, 0);
  }
}
function ps(e, t) {
  var r = e.deps;
  if (r !== null)
    for (var a = t; a < r.length; a++)
      Hd(e, r[a]);
}
function Ca(e) {
  var t = e.f;
  if ((t & Ln) === 0) {
    Zt(e, rn);
    var r = yt, a = Ks;
    yt = e, Ks = (t & (Kn | Er)) === 0;
    try {
      (t & (Hn | tc)) !== 0 ? jd(e) : kl(e), Ac(e);
      var s = Ic(e);
      e.teardown = typeof s == "function" ? s : null, e.wv = Oc;
      var o;
    } finally {
      Ks = a, yt = r;
    }
  }
}
async function Br() {
  await Promise.resolve(), Ed();
}
function n(e) {
  var t = e.f, r = (t & vn) !== 0;
  if (St !== null && !Qn) {
    var a = yt !== null && (yt.f & Ln) !== 0;
    if (!a && (cr === null || !cr.has(e))) {
      var s = St.deps;
      if ((St.f & Qs) !== 0)
        e.rv < ta && (e.rv = ta, An === null && s !== null && s[On] === e ? On++ : An === null ? An = [e] : An.push(e));
      else {
        St.deps ??= [], Zs.call(St.deps, e) || St.deps.push(e);
        var o = e.reactions;
        o === null ? e.reactions = [St] : Zs.call(o, St) || o.push(St);
      }
    }
  }
  if (Ar && aa.has(e))
    return aa.get(e);
  if (r) {
    var l = (
      /** @type {Derived} */
      e
    );
    if (Ar) {
      var i = l.v;
      return ((l.f & rn) === 0 && l.reactions !== null || Fc(l)) && (i = _l(l)), aa.set(l, i), i;
    }
    var c = (l.f & Un) === 0 && !Qn && St !== null && (Ks || (St.f & Un) !== 0), d = (l.f & ca) === 0;
    ks(l) && (c && (l.f |= Un), pc(l)), c && !d && (mc(l), Dc(l));
  }
  if (Jn?.has(e))
    return Jn.get(e);
  if ((e.f & Fr) !== 0)
    throw e.v;
  return e.v;
}
function Dc(e) {
  if (e.f |= Un, e.deps !== null)
    for (const t of e.deps)
      (t.reactions ??= []).push(e), (t.f & vn) !== 0 && (t.f & Un) === 0 && (mc(
        /** @type {Derived} */
        t
      ), Dc(
        /** @type {Derived} */
        t
      ));
}
function Fc(e) {
  if (e.v === nn) return !0;
  if (e.deps === null) return !1;
  for (const t of e.deps)
    if (aa.has(t) || (t.f & vn) !== 0 && Fc(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function Qt(e) {
  var t = Qn;
  try {
    return Qn = !0, e();
  } finally {
    Qn = t;
  }
}
const Yd = ["touchstart", "touchmove"];
function Ud(e) {
  return Yd.includes(e);
}
const ls = Symbol("events"), jc = /* @__PURE__ */ new Set(), $o = /* @__PURE__ */ new Set();
function Bc(e, t, r, a = {}) {
  function s(o) {
    if (a.capture || el.call(t, o), !o.cancelBubble)
      return dr(() => r?.call(this, o));
  }
  return e.startsWith("pointer") || e.startsWith("touch") || e === "wheel" ? Zn(() => {
    t.addEventListener(e, s, a);
  }) : t.addEventListener(e, s, a), s;
}
function Kd(e, t, r, a = {}) {
  var s = Bc(t, e, r, a);
  return () => {
    e.removeEventListener(t, s, a);
  };
}
function Dt(e, t, r, a, s) {
  var o = { capture: a, passive: s }, l = Bc(e, t, r, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && xs(() => {
    t.removeEventListener(e, l, o);
  });
}
function te(e, t, r) {
  (t[ls] ??= {})[e] = r;
}
function Ot(e) {
  for (var t = 0; t < e.length; t++)
    jc.add(e[t]);
  for (var r of $o)
    r(e);
}
let Vl = null;
function el(e) {
  var t = this, r = (
    /** @type {Node} */
    t.ownerDocument
  ), a = e.type, s = e.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || e.target
  );
  Vl = e;
  var l = 0, i = Vl === e && e[ls];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      e[ls] = t;
      return;
    }
    var d = s.indexOf(t);
    if (d === -1)
      return;
    c <= d && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || e.target, o !== t) {
    Eu(e, "currentTarget", {
      configurable: !0,
      get() {
        return o || r;
      }
    });
    var u = St, f = yt;
    Wn(null), ur(null);
    try {
      for (var h, v = []; o !== null && o !== t; ) {
        try {
          var y = o[ls]?.[a];
          y != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          e.target === o) && y.call(o, e);
        } catch (_) {
          h ? v.push(_) : h = _;
        }
        if (e.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let _ of v)
          queueMicrotask(() => {
            throw _;
          });
        throw h;
      }
    } finally {
      e[ls] = t, delete e.currentTarget, Wn(u), ur(f);
    }
  }
}
const Wd = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function Gd(e) {
  return (
    /** @type {string} */
    Wd?.createHTML(e) ?? e
  );
}
function qc(e) {
  var t = Ld("template");
  return t.innerHTML = Gd(e.replaceAll("<!>", "<!---->")), t.content;
}
function Oa(e, t) {
  var r = (
    /** @type {Effect} */
    yt
  );
  r.nodes === null && (r.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function z(e, t) {
  var r = (t & sc) !== 0, a = (t & ad) !== 0, s, o = !e.startsWith("<!>");
  return () => {
    s === void 0 && (s = qc(o ? e : "<!>" + e), r || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ br(s)));
    var l = (
      /** @type {TemplateNode} */
      a || kc ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (r) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ br(l)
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
function Xd(e, t, r = "svg") {
  var a = !e.startsWith("<!>"), s = (t & sc) !== 0, o = `<${r}>${a ? e : "<!>" + e}</${r}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        qc(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ br(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ br(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ br(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ br(c);
    }
    var d = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var u = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ br(d)
      ), f = (
        /** @type {TemplateNode} */
        d.lastChild
      );
      Oa(u, f);
    } else
      Oa(d, d);
    return d;
  };
}
// @__NO_SIDE_EFFECTS__
function Pn(e, t) {
  return /* @__PURE__ */ Xd(e, t, "svg");
}
function on(e = "") {
  {
    var t = kr(e + "");
    return Oa(t, t), t;
  }
}
function Yn() {
  var e = document.createDocumentFragment(), t = document.createComment(""), r = kr();
  return e.append(t, r), Oa(t, r), e;
}
function M(e, t) {
  e !== null && e.before(
    /** @type {Node} */
    t
  );
}
let tl = !0;
function H(e, t) {
  var r = t == null ? "" : typeof t == "object" ? `${t}` : t;
  r !== /** @type {any} */
  (e[Zo] ??= e.nodeValue) && (e[Zo] = r, e.nodeValue = `${r}`);
}
function Vd(e, t) {
  return Zd(e, t);
}
const Is = /* @__PURE__ */ new Map();
function Zd(e, { target: t, anchor: r, props: a = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Cd();
  var c = void 0, d = Dd(() => {
    var u = r ?? t.appendChild(kr());
    bd(
      /** @type {TemplateNode} */
      u,
      {
        pending: () => {
        }
      },
      (v) => {
        Et({});
        var y = (
          /** @type {ComponentContext} */
          pn
        );
        o && (y.c = o), s && (a.$$events = s), tl = l, c = e(v, a) || {}, tl = !0, Tt();
      },
      i
    );
    var f = /* @__PURE__ */ new Set(), h = (v) => {
      for (var y = 0; y < v.length; y++) {
        var _ = v[y];
        if (!f.has(_)) {
          f.add(_);
          var b = Ud(_);
          for (const A of [t, document]) {
            var k = Is.get(A);
            k === void 0 && (k = /* @__PURE__ */ new Map(), Is.set(A, k));
            var S = k.get(_);
            S === void 0 ? (A.addEventListener(_, el, { passive: b }), k.set(_, 1)) : k.set(_, S + 1);
          }
        }
      }
    };
    return h(go(jc)), $o.add(h), () => {
      for (var v of f)
        for (const b of [t, document]) {
          var y = (
            /** @type {Map<string, number>} */
            Is.get(b)
          ), _ = (
            /** @type {number} */
            y.get(v)
          );
          --_ == 0 ? (b.removeEventListener(v, el), y.delete(v), y.size === 0 && Is.delete(b)) : y.set(v, _);
        }
      $o.delete(h), u !== r && u.parentNode?.removeChild(u);
    };
  });
  return Jd.set(c, d), c;
}
let Jd = /* @__PURE__ */ new WeakMap();
class bo {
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
        to(a), this.#l.delete(r);
      else {
        var s = this.#t.get(r);
        s && (to(s.effect), this.#n.set(r, s.effect), this.#t.delete(r), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), a = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (Rn(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === r || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var d = document.createDocumentFragment();
            Sl(l, d), d.append(kr()), this.#t.set(o, { effect: l, fragment: d });
          } else
            Rn(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#a || !a ? (this.#l.add(o), sa(l, i, !1)) : i();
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
      r.includes(a) || (Rn(s.effect), this.#t.delete(a));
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
    ), s = Ec();
    if (r && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = kr();
        o.append(l), this.#t.set(t, {
          effect: Bn(() => r(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Bn(() => r(this.anchor))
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
function ae(e, t, r = !1) {
  var a = new bo(e), s = r ? Tr : 0;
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
const Qd = Symbol("NaN");
function nl(e, t, r) {
  var a = new bo(e);
  Fa(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Qd), a.ensure(s, r);
  });
}
function Vn(e, t) {
  return t;
}
function $d(e, t, r) {
  for (var a = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let f = t[i];
    sa(
      f,
      () => {
        if (o) {
          if (o.pending.delete(f), o.done.add(f), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            rl(e, go(o.done)), h.delete(o), h.size === 0 && (e.outrogroups = null);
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
      var d = (
        /** @type {Element} */
        r
      ), u = (
        /** @type {Element} */
        d.parentNode
      );
      Od(u), u.append(d), e.items.clear();
    }
    rl(e, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (e.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function rl(e, t, r = !0) {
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
      o.f |= ir;
      const l = document.createDocumentFragment();
      Sl(o, l);
    } else
      Rn(t[s], r);
  }
}
var Zl;
function bt(e, t, r, a, s, o = null) {
  var l = e, i = /* @__PURE__ */ new Map(), c = (t & ac) !== 0;
  if (c) {
    var d = (
      /** @type {Element} */
      e
    );
    l = d.appendChild(kr());
  }
  var u = null, f = /* @__PURE__ */ ws(() => {
    var A = r();
    return (
      /** @type {V[]} */
      vo(A) ? A : A == null ? [] : go(A)
    );
  }), h, v = /* @__PURE__ */ new Map(), y = !0;
  function _(A) {
    (S.effect.f & Ln) === 0 && (S.pending.delete(A), S.fallback = u, ef(S, h, l, t, a), u !== null && (h.length === 0 ? (u.f & ir) === 0 ? to(u) : (u.f ^= ir, is(u, null, l)) : sa(u, () => {
      u = null;
    })));
  }
  function b(A) {
    S.pending.delete(A);
  }
  var k = Fa(() => {
    h = /** @type {V[]} */
    n(f);
    for (var A = h.length, C = /* @__PURE__ */ new Set(), I = (
      /** @type {Batch} */
      wt
    ), D = Ec(), U = 0; U < A; U += 1) {
      var O = h[U], L = a(O, U), T = y ? null : i.get(L);
      T ? (T.v && za(T.v, O), T.i && za(T.i, U), D && I.unskip_effect(T.e)) : (T = tf(
        i,
        y ? l : Zl ??= kr(),
        O,
        L,
        U,
        s,
        t,
        r
      ), y || (T.e.f |= ir), i.set(L, T)), C.add(L);
    }
    if (A === 0 && o && !u && (y ? u = Bn(() => o(l)) : (u = Bn(() => o(Zl ??= kr())), u.f |= ir)), A > C.size && Du(), !y)
      if (v.set(I, C), D) {
        for (const [q, B] of i)
          C.has(q) || I.skip_effect(B.e);
        I.oncommit(_), I.ondiscard(b);
      } else
        _(I);
    n(f);
  }), S = { effect: k, items: i, pending: v, outrogroups: null, fallback: u };
  y = !1;
}
function ns(e) {
  for (; e !== null && (e.f & Kn) === 0; )
    e = e.next;
  return e;
}
function ef(e, t, r, a, s) {
  var o = (a & Vu) !== 0, l = t.length, i = e.items, c = ns(e.effect.first), d, u = null, f, h = [], v = [], y, _, b, k;
  if (o)
    for (k = 0; k < l; k += 1)
      y = t[k], _ = s(y, k), b = /** @type {EachItem} */
      i.get(_).e, (b.f & ir) === 0 && (b.nodes?.a?.measure(), (f ??= /* @__PURE__ */ new Set()).add(b));
  for (k = 0; k < l; k += 1) {
    if (y = t[k], _ = s(y, k), b = /** @type {EachItem} */
    i.get(_).e, e.outrogroups !== null)
      for (const T of e.outrogroups)
        T.pending.delete(b), T.done.delete(b);
    if ((b.f & Mn) !== 0 && (to(b), o && (b.nodes?.a?.unfix(), (f ??= /* @__PURE__ */ new Set()).delete(b))), (b.f & ir) !== 0)
      if (b.f ^= ir, b === c)
        is(b, null, r);
      else {
        var S = u ? u.next : c;
        b === e.effect.last && (e.effect.last = b.prev), b.prev && (b.prev.next = b.next), b.next && (b.next.prev = b.prev), Lr(e, u, b), Lr(e, b, S), is(b, S, r), u = b, h = [], v = [], c = ns(u.next);
        continue;
      }
    if (b !== c) {
      if (d !== void 0 && d.has(b)) {
        if (h.length < v.length) {
          var A = v[0], C;
          u = A.prev;
          var I = h[0], D = h[h.length - 1];
          for (C = 0; C < h.length; C += 1)
            is(h[C], A, r);
          for (C = 0; C < v.length; C += 1)
            d.delete(v[C]);
          Lr(e, I.prev, D.next), Lr(e, u, I), Lr(e, D, A), c = A, u = D, k -= 1, h = [], v = [];
        } else
          d.delete(b), is(b, c, r), Lr(e, b.prev, b.next), Lr(e, b, u === null ? e.effect.first : u.next), Lr(e, u, b), u = b;
        continue;
      }
      for (h = [], v = []; c !== null && c !== b; )
        (d ??= /* @__PURE__ */ new Set()).add(c), v.push(c), c = ns(c.next);
      if (c === null)
        continue;
    }
    (b.f & ir) === 0 && h.push(b), u = b, c = ns(b.next);
  }
  if (e.outrogroups !== null) {
    for (const T of e.outrogroups)
      T.pending.size === 0 && (rl(e, go(T.done)), e.outrogroups?.delete(T));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (c !== null || d !== void 0) {
    var U = [];
    if (d !== void 0)
      for (b of d)
        (b.f & Mn) === 0 && U.push(b);
    for (; c !== null; )
      (c.f & Mn) === 0 && c !== e.fallback && U.push(c), c = ns(c.next);
    var O = U.length;
    if (O > 0) {
      var L = (a & ac) !== 0 && l === 0 ? r : null;
      if (o) {
        for (k = 0; k < O; k += 1)
          U[k].nodes?.a?.measure();
        for (k = 0; k < O; k += 1)
          U[k].nodes?.a?.fix();
      }
      $d(e, U, L);
    }
  }
  o && Zn(() => {
    if (f !== void 0)
      for (b of f)
        b.nodes?.a?.apply();
  });
}
function tf(e, t, r, a, s, o, l, i) {
  var c = (l & Gu) !== 0 ? (l & Zu) === 0 ? /* @__PURE__ */ Ad(r, !1, !1) : ia(r) : null, d = (l & Xu) !== 0 ? ia(s) : null;
  return {
    v: c,
    i: d,
    e: Bn(() => (o(t, c ?? r, d ?? s, i), () => {
      e.delete(a);
    }))
  };
}
function is(e, t, r) {
  if (e.nodes)
    for (var a = e.nodes.start, s = e.nodes.end, o = t && (t.f & ir) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : r; a !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ys(a)
      );
      if (o.before(a), a === s)
        return;
      a = l;
    }
}
function Lr(e, t, r) {
  t === null ? e.effect.first = r : t.next = r, r === null ? e.effect.last = t : r.prev = t;
}
function Ss(e, t, ...r) {
  var a = new bo(e);
  Fa(() => {
    const s = t() ?? null;
    a.ensure(s, s && ((o) => s(o, ...r)));
  }, Tr);
}
function nf(e, t, r) {
  var a = new bo(e);
  Fa(() => {
    var s = t() ?? null;
    a.ensure(s, s && ((o) => r(o, s)));
  }, Tr);
}
const rf = () => performance.now(), _r = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (e) => requestAnimationFrame(e)
  ),
  now: () => rf(),
  tasks: /* @__PURE__ */ new Set()
};
function Hc() {
  const e = _r.now();
  _r.tasks.forEach((t) => {
    t.c(e) || (_r.tasks.delete(t), t.f());
  }), _r.tasks.size !== 0 && _r.tick(Hc);
}
function af(e) {
  let t;
  return _r.tasks.size === 0 && _r.tick(Hc), {
    promise: new Promise((r) => {
      _r.tasks.add(t = { c: e, f: r });
    }),
    abort() {
      _r.tasks.delete(t);
    }
  };
}
function Ds(e, t) {
  dr(() => {
    e.dispatchEvent(new CustomEvent(t));
  });
}
function sf(e) {
  if (e === "float") return "cssFloat";
  if (e === "offset") return "cssOffset";
  if (e.startsWith("--")) return e;
  const t = e.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (r) => r[0].toUpperCase() + r.slice(1)
  ).join("");
}
function Jl(e) {
  const t = {}, r = e.split(";");
  for (const a of r) {
    const [s, o] = a.split(":");
    if (!s || o === void 0) break;
    const l = sf(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const of = (e) => e;
function lf(e, t, r) {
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
        const d = t()(this.element, { from: o, to: l }, r?.());
        i = no(
          this.element,
          d,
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
        var { position: d, width: u, height: f } = getComputedStyle(e);
        if (d !== "absolute" && d !== "fixed") {
          var h = (
            /** @type {HTMLElement | SVGElement} */
            e.style
          );
          c = {
            position: h.position,
            width: h.width,
            height: h.height,
            transform: h.transform
          }, h.position = "absolute", h.width = u, h.height = f;
          var v = e.getBoundingClientRect();
          if (o.left !== v.left || o.top !== v.top) {
            var y = `translate(${o.left - v.left}px, ${o.top - v.top}px)`;
            h.transform = h.transform ? `${h.transform} ${y}` : y;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var d = (
          /** @type {HTMLElement | SVGElement} */
          e.style
        );
        d.position = c.position, d.width = c.width, d.height = c.height, d.transform = c.transform;
      }
    }
  }, s.a.element = e;
}
function er(e, t, r, a) {
  var s = (e & td) !== 0, o = (e & nd) !== 0, l = s && o, i = (e & rd) !== 0, c = l ? "both" : s ? "in" : "out", d, u = t.inert, f = t.style.overflow, h, v;
  function y() {
    return dr(() => d ??= r()(t, a?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var _ = {
    is_global: i,
    in() {
      if (t.inert = u, !s) {
        v?.abort(), v?.reset?.();
        return;
      }
      o || h?.abort(), h = no(
        t,
        y(),
        v,
        1,
        () => {
          Ds(t, "introstart");
        },
        () => {
          Ds(t, "introend"), h?.abort(), h = d = void 0, t.style.overflow = f;
        }
      );
    },
    out(A) {
      if (!o) {
        A?.(), d = void 0;
        return;
      }
      t.inert = !0, v = no(
        t,
        y(),
        h,
        0,
        () => {
          Ds(t, "outrostart");
        },
        () => {
          Ds(t, "outroend"), A?.();
        }
      );
    },
    stop: () => {
      h?.abort(), v?.abort();
    }
  }, b = (
    /** @type {Effect & { nodes: EffectNodes }} */
    yt
  );
  if ((b.nodes.t ??= []).push(_), s && tl) {
    var k = i;
    if (!k) {
      for (var S = (
        /** @type {Effect | null} */
        b.parent
      ); S && (S.f & Tr) !== 0; )
        for (; (S = S.parent) && (S.f & Hn) === 0; )
          ;
      k = !S || (S.f & ca) !== 0;
    }
    k && Da(() => {
      Qt(() => _.in());
    });
  }
}
function no(e, t, r, a, s, o) {
  var l = a === 1;
  if (Ru(t)) {
    var i, c = !1;
    return Zn(() => {
      if (!c) {
        var k = t({ direction: l ? "in" : "out" });
        i = no(e, k, r, a, s, o);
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
      abort: Mt,
      deactivate: Mt,
      reset: Mt,
      t: () => a
    };
  const { delay: d = 0, css: u, tick: f, easing: h = of } = t;
  var v = [];
  if (l && r === void 0 && (f && f(0, 1), u)) {
    var y = Jl(u(0, 1));
    v.push(y, y);
  }
  var _ = () => 1 - a, b = e.animate(v, { duration: d, fill: "forwards" });
  return b.onfinish = () => {
    b.cancel(), s();
    var k = r?.t() ?? 1 - a;
    r?.abort();
    var S = a - k, A = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), C = [];
    if (A > 0) {
      var I = !1;
      if (u)
        for (var D = Math.ceil(A / 16.666666666666668), U = 0; U <= D; U += 1) {
          var O = k + S * h(U / D), L = Jl(u(O, 1 - O));
          C.push(L), I ||= L.overflow === "hidden";
        }
      I && (e.style.overflow = "hidden"), _ = () => {
        var T = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          b.currentTime
        );
        return k + S * h(T / A);
      }, f && af(() => {
        if (b.playState !== "running") return !1;
        var T = _();
        return f(T, 1 - T), !0;
      });
    }
    b = e.animate(C, { duration: A, fill: "forwards" }), b.onfinish = () => {
      _ = () => a, f?.(a, 1 - a), o();
    };
  }, {
    abort: () => {
      b && (b.cancel(), b.effect = null, b.onfinish = Mt);
    },
    deactivate: () => {
      o = Mt;
    },
    reset: () => {
      a === 0 && f?.(1, 0);
    },
    t: () => _()
  };
}
function en(e, t, r) {
  Da(() => {
    var a = Qt(() => t(e, r?.()) || {});
    if (a?.destroy)
      return () => (
        /** @type {Function} */
        a.destroy()
      );
  });
}
function Yc(e) {
  var t, r, a = "";
  if (typeof e == "string" || typeof e == "number") a += e;
  else if (typeof e == "object") if (Array.isArray(e)) {
    var s = e.length;
    for (t = 0; t < s; t++) e[t] && (r = Yc(e[t])) && (a && (a += " "), a += r);
  } else for (r in e) e[r] && (a && (a += " "), a += r);
  return a;
}
function cf() {
  for (var e, t, r = 0, a = "", s = arguments.length; r < s; r++) (e = arguments[r]) && (t = Yc(e)) && (a && (a += " "), a += t);
  return a;
}
function _o(e) {
  return typeof e == "object" ? cf(e) : e ?? "";
}
const Ql = [...` 	
\r\f \v\uFEFF`];
function uf(e, t, r) {
  var a = e == null ? "" : "" + e;
  if (t && (a = a ? a + " " + t : t), r) {
    for (var s of Object.keys(r))
      if (r[s])
        a = a ? a + " " + s : s;
      else if (a.length)
        for (var o = s.length, l = 0; (l = a.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || Ql.includes(a[l - 1])) && (i === a.length || Ql.includes(a[i])) ? a = (l === 0 ? "" : a.substring(0, l)) + a.substring(i + 1) : l = i;
        }
  }
  return a === "" ? null : a;
}
function $l(e, t = !1) {
  var r = t ? " !important;" : ";", a = "";
  for (var s of Object.keys(e)) {
    var o = e[s];
    o != null && o !== "" && (a += " " + s + ": " + o + r);
  }
  return a;
}
function df(e, t) {
  if (t) {
    var r = "", a, s;
    return Array.isArray(t) ? (a = t[0], s = t[1]) : a = t, a && (r += $l(a)), s && (r += $l(s, !0)), r = r.trim(), r === "" ? null : r;
  }
  return String(e);
}
function qe(e, t, r, a, s, o) {
  var l = (
    /** @type {any} */
    e[Xo]
  );
  if (l !== r || l === void 0) {
    var i = uf(r, a, o);
    i == null ? e.removeAttribute("class") : t ? e.className = i : e.setAttribute("class", i), e[Xo] = r;
  } else if (o && s !== o)
    for (var c in o) {
      var d = !!o[c];
      (s == null || d !== !!s[c]) && e.classList.toggle(c, d);
    }
  return o;
}
function Ao(e, t = {}, r, a) {
  for (var s in r) {
    var o = r[s];
    t[s] !== o && (r[s] == null ? e.style.removeProperty(s) : e.style.setProperty(s, o, a));
  }
}
function Nt(e, t, r, a) {
  var s = (
    /** @type {any} */
    e[Vo]
  );
  if (s !== t) {
    var o = df(t, a);
    o == null ? e.removeAttribute("style") : e.style.cssText = o, e[Vo] = t;
  } else a && (Array.isArray(a) ? (Ao(e, r?.[0], a[0]), Ao(e, r?.[1], a[1], "important")) : Ao(e, r, a));
  return a;
}
function cs(e, t, r = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!vo(t))
      return ld();
    for (var a of e.options)
      a.selected = t.includes(ei(a));
    return;
  }
  for (a of e.options) {
    var s = ei(a);
    if (zd(s, t)) {
      a.selected = !0;
      return;
    }
  }
  (!r || t !== void 0) && (e.selectedIndex = -1);
}
function Fs(e) {
  var t = new MutationObserver(() => {
    "__value" in e && cs(e, e.__value);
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
  }), xs(() => {
    t.disconnect();
  });
}
function ei(e) {
  return "__value" in e ? e.__value : e.value;
}
const ff = Symbol("is custom element"), hf = Symbol("is html"), vf = Nu ? "progress" : "PROGRESS";
function wr(e, t) {
  var r = Ml(e);
  r.value === (r.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  e.value === t && (t !== 0 || e.nodeName !== vf) || (e.value = t ?? "");
}
function gf(e, t) {
  var r = Ml(e);
  r.checked !== (r.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (e.checked = t);
}
function ce(e, t, r, a) {
  var s = Ml(e);
  s[t] !== (s[t] = r) && (t === "loading" && (e[Lu] = r), r == null ? e.removeAttribute(t) : typeof r != "string" && pf(e).includes(t) ? e[t] = r : e.setAttribute(t, r));
}
function Ml(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[nc] ??= {
      [ff]: e.nodeName.includes("-"),
      [hf]: e.namespaceURI === sd
    }
  );
}
var ti = /* @__PURE__ */ new Map();
function pf(e) {
  var t = e.getAttribute("is") || e.nodeName, r = ti.get(t);
  if (r) return r;
  ti.set(t, r = []);
  for (var a, s = e, o = Element.prototype; o !== s; ) {
    a = Tu(s);
    for (var l in a)
      a[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && r.push(l);
    s = pl(s);
  }
  return r;
}
function Uc(e, t, r = t) {
  var a = /* @__PURE__ */ new WeakSet();
  pd(e, "input", async (s) => {
    var o = s ? e.defaultValue : e.value;
    if (o = Ro(e) ? Po(o) : o, r(o), wt !== null && a.add(wt), await Br(), o !== (o = t())) {
      var l = e.selectionStart, i = e.selectionEnd, c = e.value.length;
      if (e.value = o ?? "", i !== null) {
        var d = e.value.length;
        l === i && i === c && d > c ? (e.selectionStart = d, e.selectionEnd = d) : (e.selectionStart = l, e.selectionEnd = Math.min(i, d));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  Qt(t) == null && e.value && (r(Ro(e) ? Po(e.value) : e.value), wt !== null && a.add(wt)), mo(() => {
    var s = t();
    if (e === document.activeElement) {
      var o = (
        /** @type {Batch} */
        wt
      );
      if (a.has(o))
        return;
    }
    Ro(e) && s === Po(e.value) || e.type === "date" && !s && !e.value || s !== e.value && (e.value = s ?? "");
  });
}
function Ro(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function Po(e) {
  return e === "" ? null : +e;
}
class El {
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
          El.entries.set(r.target, r);
          for (var a of this.#e.get(r.target) || [])
            a(r);
        }
      }
    ));
  }
}
var mf = /* @__PURE__ */ new El({
  box: "border-box"
});
function qr(e, t, r) {
  var a = mf.observe(e, () => r(e[t]));
  Da(() => (Qt(() => r(e[t])), a));
}
function zo(e, t) {
  return e === t || e?.[ra] === t;
}
function wn(e = {}, t, r, a) {
  var s = (
    /** @type {ComponentContext} */
    pn.r
  ), o = (
    /** @type {Effect} */
    yt
  );
  return Da(() => {
    var l, i;
    return mo(() => {
      l = i, i = [], Qt(() => {
        zo(r(...i), e) || (t(e, ...i), l && zo(r(...l), e) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Go; )
        c = c.parent;
      const d = () => {
        i && zo(r(...i), e) && t(null, ...i);
      }, u = c.teardown;
      c.teardown = () => {
        d(), u?.();
      };
    };
  }), e;
}
function bf(e, t, r = t) {
  var a = e === "x", s = () => dr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), r(window[a ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  mo(() => {
    var d = t();
    c ? c = !1 : !o && d != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, d), l = setTimeout(i, 100));
  }), Da(s), xs(() => {
    removeEventListener("scroll", s);
  });
}
function Kc(e, t) {
  gd(window, ["resize"], () => dr(() => t(window[e])));
}
function ne(e, t, r, a) {
  var s = !0, o = (r & $u) !== 0, l = (r & ed) !== 0, i = (
    /** @type {V} */
    a
  ), c = !0, d = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), u = () => l && s ? (d ??= /* @__PURE__ */ gs(
    /** @type {() => V} */
    a
  ), n(d)) : (c && (c = !1, i = l ? Qt(
    /** @type {() => V} */
    a
  ) : (
    /** @type {V} */
    a
  )), i);
  let f;
  if (o) {
    var h = ra in e || Ou in e;
    f = Sa(e, t)?.set ?? (h && t in e ? (C) => e[t] = C : void 0);
  }
  var v, y = !1;
  o ? [v, y] = hd(() => (
    /** @type {V} */
    e[t]
  )) : v = /** @type {V} */
  e[t], v === void 0 && a !== void 0 && (v = u(), f && (Hu(), f(v)));
  var _;
  if (_ = () => {
    var C = (
      /** @type {V} */
      e[t]
    );
    return C === void 0 ? u() : (c = !0, C);
  }, (r & Qu) === 0)
    return _;
  if (f) {
    var b = e.$$legacy;
    return (
      /** @type {() => V} */
      (function(C, I) {
        return arguments.length > 0 ? ((!I || b || y) && f(I ? _() : C), C) : _();
      })
    );
  }
  var k = !1, S = ((r & Ju) !== 0 ? gs : ws)(() => (k = !1, _()));
  o && n(S);
  var A = (
    /** @type {Effect} */
    yt
  );
  return (
    /** @type {() => V} */
    (function(C, I) {
      if (arguments.length > 0) {
        const D = I ? n(S) : o ? Pt(C) : C;
        return x(S, D), k = !0, i !== void 0 && (i = D), C;
      }
      return Ar && k || (A.f & Ln) !== 0 ? S.v : n(S);
    })
  );
}
function mn(e) {
  pn === null && rc(), zt(() => {
    const t = Qt(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function _f(e) {
  pn === null && rc(), mn(() => () => Qt(e));
}
const wf = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(wf);
function yf(e) {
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
async function lr(e, t = {}) {
  const r = await fetch(e + yf(t));
  if (r.status === 401 && location.replace("/login"), !r.ok) {
    const a = await r.json().catch(() => ({}));
    throw new Error(`${e} ${r.status}${a.error ? " (" + a.error + ")" : ""}`);
  }
  return r.json();
}
async function Gr(e, t) {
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
function ni(e) {
  return e ? {
    column: e.column,
    op: e.op,
    value: Array.isArray(e.value) ? e.value.join(",") : e.value,
    decision: e.decision
  } : {};
}
const Yt = {
  // --- reads
  photos: (e) => lr("/api/photos", e),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => lr("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (e) => lr("/api/day", e),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (e, t) => lr("/api/triage/counts", { ...ni(e), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => lr("/api/triage/files"),
  screen: (e, t = {}) => lr("/api/triage/screen", { name: e, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (e) => lr("/api/triage/tree", { path: e }),
  page: (e, t, r = 500) => lr("/api/triage/page", { ...ni(e), limit: r, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => lr("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (e, t) => Gr("/api/triage/rules/add", { ...e, at: t }),
  deleteRule: (e) => Gr("/api/triage/rules/delete", { id: e }),
  moveRule: (e, t) => Gr("/api/triage/rules/move", { id: e, at: t }),
  override: (e, t) => Gr("/api/triage/override", { sha256: e, decision: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (e) => Gr("/api/stack", e),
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
  revealPhoto: (e) => Gr("/api/reveal", { id: e }),
  revealOrigin: (e) => Gr("/api/reveal", { origin: e }),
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
  rebuildStatus: () => lr("/api/triage/rebuild")
};
function xf() {
  let e = 0, t = 0;
  return async function(a) {
    const s = ++e, o = await a();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Wc(e, t) {
  let r = 0;
  const a = (...s) => {
    clearTimeout(r), r = setTimeout(() => e(...s), t);
  };
  return a.cancel = () => clearTimeout(r), a.now = (...s) => {
    clearTimeout(r), e(...s);
  }, a;
}
const ri = ["B", "KB", "MB", "GB", "TB"];
function Nn(e) {
  let t = Number(e) || 0, r = 0;
  for (; t >= 1e3 && r < ri.length - 1; )
    t /= 1e3, r++;
  return `${t < 10 && r > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${ri[r]}`;
}
function _t(e) {
  return (Number(e) || 0).toLocaleString();
}
const [kf, Sf] = (
  /** @type {const} */
  ["long", "short"].map(
    (e) => new Intl.DateTimeFormat(void 0, { weekday: e, day: "numeric", month: e, year: "numeric" })
  )
);
function Sr(e, t = "long") {
  return (t === "long" ? kf : Sf).format(wo(e));
}
const Mf = new Intl.DateTimeFormat(void 0, { month: "long" }), Tl = new Intl.DateTimeFormat(void 0, { month: "short" }), Ef = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Gc = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function wo(e) {
  const [t, r, a] = e.split("-").map(Number);
  return new Date(t, r - 1, a);
}
function Tf(e) {
  return e ? { name: Tl.format(wo(e)), year: e.slice(0, 4) } : { name: "No date", year: "" };
}
function Af(e, t) {
  if (!e) return { month: "No date", year: "", date: "", weekday: "" };
  const r = wo(e);
  return {
    month: Tl.format(r),
    year: t ? e.slice(0, 4) : "",
    date: String(r.getDate()),
    weekday: Gc.format(r)
  };
}
function Rf(e, t, r) {
  if (!e) return [["No date", ""]];
  const a = wo(e), s = e.slice(0, 4), o = Ef.format(a), l = Gc.format(a);
  return t && r >= 164 ? [[(r >= 202 ? Mf : Tl).format(a), s], [String(a.getDate()), l]] : r < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Al = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Xc = "photos.days";
function Pf() {
  const e = localStorage.getItem(Xc);
  return Al.some(({ value: t }) => t === e) ? e : "above";
}
function zf(e) {
  return localStorage.setItem(Xc, e), e;
}
async function gr(e, t) {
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
const ai = 2e3, jn = {
  status: () => gr(""),
  drives: () => gr("/drives"),
  shots: () => gr("/shots"),
  pick: () => gr("/pick", {}),
  scan: (e) => gr("/scan", e === void 0 ? {} : { source: e }),
  add: () => gr("/add", {}),
  stop: () => gr("/stop", {}),
  drop: () => gr("/drop", {}),
  choose: async (e, t) => {
    for (let r = 0; r < t.length; r += ai)
      await gr("/choose", { [e]: t.slice(r, r + ai) });
  }
}, al = (e) => `/api/import/t/${e.s}.webp`, Cf = (e) => `/api/import/p/${e.s}.webp`, Of = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, ro = (e) => Of[e.hint], Vc = (e) => e.t && e.sure ? e.t.slice(0, 10) : "", sl = (e) => e ? Sr(e) : "No reliable date";
function Lf(e) {
  if (e == null) return "";
  if (e < 60) return "less than a minute left";
  const t = Math.round(e / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function yo(e, t = 46) {
  if (e.length <= t) return e;
  const r = e.split("\\");
  let a = r.pop();
  for (; r.length > 1 && `${r[0]}\\…\\${r.at(-1)}\\${a}`.length <= t; )
    a = `${r.pop()}\\${a}`;
  return `${r[0]}\\…\\${a}`;
}
const ol = (e, t, r = t + "s") => `${_t(e)} ${e === 1 ? t : r}`, ll = (e, t) => [e && ol(e, "photo"), t && ol(t, "video")].filter(Boolean).join(" and "), il = "http://www.w3.org/2000/svg", Jr = {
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
}, yr = {
  ...Jr,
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
}, Nf = [
  { dark: "tint", light: "tintLight", base: Jr },
  { dark: "sheet", light: "sheetLight", base: yr },
  { dark: "control", light: "controlLight", base: yr },
  { dark: "ink", light: "inkLight", base: yr },
  { dark: "tally", light: "tallyLight", base: yr },
  { dark: "tallyInk", light: "tallyInkLight", base: yr }
], cl = /* @__PURE__ */ new Set();
let qn = { ...yr };
function If() {
  return qn;
}
function Co(e) {
  qn = jf(e), Rl();
  for (const t of cl) t(qn);
  return qn;
}
function Df(e) {
  return cl.add(e), () => cl.delete(e);
}
function us(e, t) {
  const r = typeof e == "number" ? e : Number.parseFloat(e);
  return Number.isFinite(r) ? r : t;
}
function Ff(e, t) {
  return !e || typeof e != "object" ? { ...t } : {
    r: hn(us(e.r, t.r), 0, 255),
    g: hn(us(e.g, t.g), 0, 255),
    b: hn(us(e.b, t.b), 0, 255),
    a: hn(us(e.a, t.a), 0, 1)
  };
}
function jf(e) {
  const t = e && typeof e == "object" ? e : {}, r = {};
  for (const [a, s] of Object.entries(yr))
    typeof s == "boolean" ? r[a] = t[a] === void 0 ? s : !!t[a] : typeof s == "object" ? r[a] = Ff(t[a], s) : r[a] = us(t[a], s);
  return r;
}
function Dn({ r: e, g: t, b: r, a }) {
  return `rgba(${Math.round(e)}, ${Math.round(t)}, ${Math.round(r)}, ${Vt(a, 3)})`;
}
function Vt(e, t = 2) {
  const r = 10 ** t;
  return Math.round(e * r) / r;
}
function si(e, t) {
  const r = 0.4 + hn(e, 0, 100) / 100 * 5;
  return { width: r, blur: r * (1 - hn(t, 0, 100) / 100) };
}
function oi(e, t) {
  const r = (e - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (r > Math.PI * 1.5 && r < Math.PI * 3.5 || r < Math.PI * -0.5 ? hn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(r) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return hn(o ** (0.1 + hn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Bf = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function qf(e, t, r) {
  const a = hn(r.shapeRoundness, 2, 7), s = e / 2, o = t / 2, l = Math.min(r.shapeRadius, s, o), i = s - l, c = o - l, d = 8, u = [];
  for (let v = 0; v <= d; v++) {
    const y = v / d * (Math.PI / 2);
    u.push([l * Math.cos(y) ** (2 / a), l * Math.sin(y) ** (2 / a)]);
  }
  const f = [], h = (v, y, _, b) => {
    let k = Math.atan2(v, -y);
    k < 0 && (k += Math.PI * 2);
    let S = Math.atan2(b, _);
    S < 0 && (S += Math.PI * 2);
    const A = Vt(oi(S, r), 3);
    f.push(`rgba(255, 255, 255, ${A}) ${Vt(k / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [v, y, _] of Bf)
    for (let b = 0; b <= d; b++) {
      const [k, S] = u[_ ? d - b : b];
      h(v * (i + k), y * (c + S), v * k ** (a - 1), -y * S ** (a - 1));
    }
  return f.push(`rgba(255, 255, 255, ${Vt(oi(Math.PI / 2, r), 3)}) 100%`), `conic-gradient(${f.join(", ")})`;
}
function Rl() {
  const e = qn, t = document.documentElement.style, r = si(e.refFresnelRange, e.refFresnelHardness), a = si(e.glareRange, e.glareHardness);
  t.setProperty("--glass-blur", `${Vt(e.blurRadius)}px`), t.setProperty("--glass-saturate", `${Vt(Math.max(e.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Dn(e.tint)), t.setProperty("--glass-tint-light", Dn(e.tintLight)), t.setProperty("--glass-tint-sheet-dark", Dn(e.sheet)), t.setProperty("--glass-tint-sheet-light", Dn(e.sheetLight)), t.setProperty("--glass-ctl-dark", Dn(e.control)), t.setProperty("--glass-ctl-light", Dn(e.controlLight)), t.setProperty("--glass-text-dark", Dn(e.ink)), t.setProperty("--glass-text-light", Dn(e.inkLight)), t.setProperty("--glass-tint-tally-dark", Dn(e.tally)), t.setProperty("--glass-tint-tally-light", Dn(e.tallyLight)), t.setProperty("--glass-text-tally-dark", Dn(e.tallyInk)), t.setProperty("--glass-text-tally-light", Dn(e.tallyInkLight)), t.setProperty("--glass-tally-h", `${Vt(Math.max(e.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Vt(Math.max(e.headerTop, 0))}px`), t.setProperty("--header-side", `${Vt(Math.max(e.headerSide, 0))}px`), t.setProperty("--page-top", `${Vt(Math.max(e.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Vt(e.shadowX)}px ${Vt(-e.shadowY)}px ${Vt(e.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Vt(hn(e.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Vt(e.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Vt(Math.log2(hn(e.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Vt(r.width)}px`), t.setProperty("--glass-fresnel-blur", `${Vt(r.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Vt(hn(e.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Vt(a.width)}px`), t.setProperty("--glass-glare-blur", `${Vt(a.blur)}px`);
}
function hn(e, t, r) {
  return e < t ? t : e > r ? r : e;
}
function Hf(e, t, r, a, s, o) {
  const l = Math.abs(e) - r + s, i = Math.abs(t) - a + s, c = Math.max(l, 0), d = Math.max(i, 0), u = o === 2 ? Math.hypot(c, d) : (c ** o + d ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + u - s;
}
const Yf = 0.75;
function Uf(e, t, r) {
  const a = e / 2, s = t / 2, o = hn(r.shapeRoundness, 2, 7), l = Math.min(r.shapeRadius, Math.min(e, t) / 2), i = Math.max(1, Math.min(r.refThickness, Math.min(e, t) / 2.5)), c = Math.max(1.0001, r.refFactor), d = (h, v) => Hf(h - a, v - s, a, s, l, o), u = 256, f = new Float32Array(u + 1);
  for (let h = 0; h <= u; h++) {
    const v = 1 - h / u, y = Math.asin(hn(v * v, 0, 1)), _ = Math.asin(hn(Math.sin(y) / c, 0, 1));
    f[h] = Math.tan(y - _) * i;
  }
  return (h, v) => {
    const y = Math.max(-d(h, v), Yf);
    if (y >= i) return null;
    const _ = f[Math.round(y / i * u)];
    if (_ === 0) return null;
    const b = 0.75, k = d(h + b, v) - d(h - b, v), S = d(h, v + b) - d(h, v - b), A = Math.hypot(k, S);
    if (A === 0) return null;
    const C = -_ / A;
    return { dx: k * C, dy: S * C };
  };
}
function Kf(e, t, r, a) {
  const s = Math.round(e * r), o = Math.round(t * r), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), d = c.data, u = s * o, f = new Float32Array(u), h = new Float32Array(u);
  let v = 0;
  for (let _ = 0; _ < o; _++)
    for (let b = 0; b < s; b++) {
      const k = a((b + 0.5) / r, (_ + 0.5) / r);
      if (!k) continue;
      const S = _ * s + b;
      f[S] = k.dx, h[S] = k.dy;
      const A = Math.hypot(k.dx, k.dy);
      A > v && (v = A);
    }
  const y = v > 0 ? 127 / v : 0;
  for (let _ = 0; _ < u; _++) {
    const b = _ * 4;
    d[b] = 128 + hn(Math.round(f[_] * y), -127, 127), d[b + 1] = 128 + hn(Math.round(h[_] * y), -127, 127), d[b + 2] = 128, d[b + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: v * 2 };
}
const Oo = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Lo(e, t, r) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Vt(e, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${r}"/>`;
}
const Wf = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let ba = null, Gf = 0;
function Xf() {
  if (ba) return ba;
  const e = document.createElementNS(il, "svg");
  return e.setAttribute("aria-hidden", "true"), e.setAttribute("width", "0"), e.setAttribute("height", "0"), e.classList.add("glass-defs"), ba = document.createElementNS(il, "defs"), e.appendChild(ba), document.body.appendChild(e), ba.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Wf}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, ba;
}
function tn(e) {
  const t = `glass-refract-${++Gf}`, r = document.createElementNS(il, "filter");
  r.setAttribute("color-interpolation-filters", "sRGB"), r.setAttribute("filterUnits", "userSpaceOnUse"), Xf().appendChild(r);
  let a = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let d = null, u = "";
  const f = matchMedia("(pointer: coarse)").matches;
  function h() {
    e.style.setProperty("--glass-pre", qn.blurEdge ? "" : u), e.style.setProperty("--glass-post", qn.blurEdge ? u : "");
  }
  function v() {
    const I = getComputedStyle(e), D = I.borderTopLeftRadius, U = Number.parseFloat(I.getPropertyValue("--glass-roundness"));
    return {
      ...qn,
      shapeRadius: D.endsWith("px") ? Number.parseFloat(D) : qn.shapeRadius,
      shapeRoundness: U ? 2 ** U : qn.shapeRoundness
    };
  }
  function y() {
    a < 2 || s < 2 || e.style.setProperty("--glass-glare", qf(a, s, v()));
  }
  function _() {
    if (a < 2 || s < 2) return;
    const I = v(), D = Kf(a, s, o, Uf(a, s, I)), U = I.refDispersion * 2 / 100;
    r.setAttribute("x", "0"), r.setAttribute("y", "0"), r.setAttribute("width", String(a)), r.setAttribute("height", String(s)), r.innerHTML = `<feImage x="0" y="0" width="${a}" height="${s}" preserveAspectRatio="none" href="${D.url}" result="map"/>` + Lo(D.scale * (1 + U), Oo[0], "r") + Lo(D.scale, Oo[1], "g") + Lo(D.scale * (1 - U), Oo[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', r.id = `${t}-${++l}`, u = `url(#${r.id})`, h();
    const O = getComputedStyle(e).backdropFilter.includes("url(");
    O || (u = "", h()), e.classList.toggle("bends", O), d = c.map((L) => qn[L]).join(" ");
  }
  function b() {
    f || i || (i = requestAnimationFrame(() => {
      i = 0, _();
    }));
  }
  const k = new ResizeObserver(([I]) => {
    const D = I.borderBoxSize?.[0], U = D ? { w: Math.round(D.inlineSize), h: Math.round(D.blockSize) } : { w: Math.round(I.contentRect.width), h: Math.round(I.contentRect.height) };
    U.w === a && U.h === s || (a = U.w, s = U.h, y(), b());
  });
  k.observe(e);
  let S = null;
  function A() {
    S?.removeEventListener("change", A), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", A), b();
  }
  A();
  const C = Df(() => {
    y(), c.map((I) => qn[I]).join(" ") !== d ? b() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), C(), k.disconnect(), S.removeEventListener("change", A), r.remove(), e.classList.remove("bends"), e.style.removeProperty("--glass-pre"), e.style.removeProperty("--glass-post"), e.style.removeProperty("--glass-glare");
    }
  };
}
var Vf = /* @__PURE__ */ z('<h2 class="svelte-6fjrsh"> </h2>'), Zf = /* @__PURE__ */ z("<section><!> <!></section>");
function Pl(e, t) {
  let r = ne(t, "title", 3, ""), a = ne(t, "middle", 3, !1);
  var s = Zf();
  let o;
  var l = g(s);
  {
    var i = (d) => {
      var u = Vf(), f = g(u);
      Y(() => H(f, r())), M(d, u);
    };
    ae(l, (d) => {
      r() && d(i);
    });
  }
  var c = w(l, 2);
  Ss(c, () => t.children), en(s, (d) => tn?.(d)), Y(() => o = qe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: a() })), M(e, s);
}
var Jf = /* @__PURE__ */ z('<span class="where svelte-7wjaef"> </span>'), Qf = /* @__PURE__ */ Pn('<path d="m15 25 6.5 6.5L34 18"></path>'), $f = /* @__PURE__ */ Pn('<path d="M24 14v13M24 33.5v.1"></path>'), eh = /* @__PURE__ */ z(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), th = /* @__PURE__ */ z(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), nh = /* @__PURE__ */ z('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), rh = /* @__PURE__ */ z('<li class="dim svelte-7wjaef"> </li>'), ah = /* @__PURE__ */ z('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), sh = /* @__PURE__ */ z('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), oh = /* @__PURE__ */ z('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function lh(e, t) {
  Et(t, !0);
  const r = (i) => {
    var c = Jf(), d = g(c);
    Y(
      (u) => {
        ce(c, "title", t.batch.source), H(d, u);
      },
      [() => yo(t.batch.source)]
    ), M(i, c);
  }, a = /* @__PURE__ */ j(() => t.batch.summary), s = /* @__PURE__ */ j(() => Object.values(n(a).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ j(() => Object.keys(n(a).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ j(() => [
    [
      "Added",
      ll(n(a).photos, n(a).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      n(a).bytes && Nn(n(a).bytes)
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
  Pl(e, {
    middle: !0,
    children: (i, c) => {
      var d = oh(), u = Je(d);
      let f;
      var h = w(g(u));
      {
        var v = (O) => {
          var L = Qf();
          M(O, L);
        }, y = (O) => {
          var L = $f();
          M(O, L);
        };
        ae(h, (O) => {
          n(a).complete ? O(v) : O(y, -1);
        });
      }
      var _ = w(u, 2);
      {
        var b = (O) => {
          var L = eh(), T = w(Je(L), 2), q = w(g(T));
          r(q), M(O, L);
        }, k = (O) => {
          var L = th(), T = w(Je(L), 2), q = g(T);
          r(q), M(O, L);
        }, S = (O) => {
          var L = ah(), T = w(Je(L), 2), q = g(T), B = w(q);
          r(B);
          var Z = w(B), J = w(T, 2), we = g(J);
          bt(we, 17, () => n(a).problems, (oe) => oe.name + oe.why, (oe, he) => {
            var Ee = nh(), se = g(Ee), _e = g(se), Q = w(se, 2), ye = g(Q);
            Y(() => {
              H(_e, n(he).name), H(ye, n(he).why);
            }), M(oe, Ee);
          });
          var re = w(we, 2);
          {
            var ie = (oe) => {
              var he = rh(), Ee = g(he);
              Y((se) => H(Ee, `and ${se ?? ""} more`), [
                () => _t(n(a).problem_count - n(a).problems.length)
              ]), M(oe, he);
            };
            ae(re, (oe) => {
              n(a).problem_count > n(a).problems.length && oe(ie);
            });
          }
          Y(
            (oe) => {
              H(q, `${oe ?? ""} in `), H(Z, ` ${n(a).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ol(n(a).problem_count, "file")]
          ), M(O, L);
        };
        ae(_, (O) => {
          n(a).complete ? O(b) : n(a).checked ? O(S, -1) : O(k, 1);
        });
      }
      var A = w(_, 2);
      bt(A, 21, () => n(l), ([O, L]) => O, (O, L) => {
        var T = /* @__PURE__ */ j(() => na(n(L), 2));
        let q = () => n(T)[0], B = () => n(T)[1];
        var Z = sh(), J = g(Z), we = g(J), re = w(J), ie = g(re);
        Y(() => {
          H(we, q()), H(ie, B());
        }), M(O, Z);
      });
      var C = w(A, 2), I = g(C), D = w(I, 2), U = g(D);
      Y(() => {
        f = qe(u, 0, "mark svelte-7wjaef", null, f, { bad: !n(a).complete }), H(U, n(a).photos || n(a).videos ? "See them in the library" : "Go to the library");
      }), te("click", I, function(...O) {
        t.onread?.apply(this, O);
      }), te("click", D, () => {
        t.onread(), location.assign("/");
      }), M(i, d);
    },
    $$slots: { default: !0 }
  }), Tt();
}
Ot(["click"]);
const ih = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function zl(e) {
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
  const o = rs(s), l = o.indexOf(t);
  let i;
  if (e.key === "Home") i = o[0];
  else if (e.key === "End") i = o[o.length - 1];
  else {
    const [c, d] = ih[e.key] ?? [];
    if (!c) return;
    const u = t.closest("[data-row]");
    if (u && c === "x") i = rs(u)[rs(u).indexOf(t) + d];
    else if (u) {
      const f = rs(u);
      i = o[o.indexOf(d > 0 ? f[f.length - 1] : f[0]) + d];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + d];
    else {
      const f = [...r.querySelectorAll("[data-col]")], h = f[f.indexOf(s) + d], v = h ? rs(h) : [];
      i = v.find((y) => y.dataset.current === "true") ?? v[0];
    }
  }
  e.preventDefault(), i?.focus();
}
function rs(e) {
  return [...e.querySelectorAll("[data-item]:not(:disabled)")];
}
function ao(e, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => {
      const s = (1 - a) ** 3;
      return `opacity: ${a}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function so(e, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (a) => `opacity: ${a}; transform: translateY(${8 * (1 - a) ** 3}px)`
  };
}
var ch = /* @__PURE__ */ z('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), uh = /* @__PURE__ */ z('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Zc(e, t) {
  Et(t, !0);
  let r = ne(t, "items", 19, () => []), a = ne(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ le(null), o = /* @__PURE__ */ le(0), l = /* @__PURE__ */ le(0);
  zt(() => {
    x(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - n(s).offsetWidth - 8)), !0), x(l, Math.max(8, Math.min(t.y, window.innerHeight - n(s).offsetHeight - 8)), !0);
  }), mn(() => {
    const u = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return n(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      n(s)?.contains(document.activeElement) && u?.focus({ preventScroll: !0 });
    };
  });
  function i(u) {
    a()(), u.run();
  }
  var c = uh();
  Dt("pointerdown", sn, (u) => n(s) && !n(s).contains(u.target) && a()()), Dt("scroll", sn, () => a()()), Dt("blur", sn, () => a()()), Dt("keydown", sn, (u) => (u.key === "Escape" || u.key === "Tab") && a()());
  let d;
  bt(c, 21, r, (u) => u.label, (u, f) => {
    var h = ch(), v = g(h), y = g(v);
    Y(() => H(y, n(f).label)), te("click", h, () => i(n(f))), M(u, h);
  }), wn(c, (u) => x(s, u), () => n(s)), en(c, (u) => tn?.(u)), Y(() => d = Nt(c, "", d, { left: `${n(o) ?? ""}px`, top: `${n(l) ?? ""}px` })), te("keydown", c, function(...u) {
    zl?.apply(this, u);
  }), te("contextmenu", c, (u) => u.preventDefault()), er(1, c, () => ao, () => ({ duration: 140 })), er(2, c, () => ao, () => ({ duration: 90 })), M(e, c), Tt();
}
Ot(["keydown", "contextmenu", "click"]);
var dh = /* @__PURE__ */ z('<button class="menu svelte-boz1c"> </button>'), fh = /* @__PURE__ */ z('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function No(e, t) {
  Et(t, !0);
  let r = ne(t, "no", 3, "Keep reviewing"), a = ne(t, "lasting", 3, !1), s = /* @__PURE__ */ le(void 0);
  zt(() => {
    n(s).showModal(), n(s).querySelector(a() ? "footer button" : "footer button:last-child").focus();
  });
  var o = fh(), l = g(o), i = g(l), c = g(i), d = w(i, 2);
  Ss(d, () => t.children);
  var u = w(d, 2), f = g(u);
  {
    var h = (b) => {
      var k = dh(), S = g(k);
      Y(() => H(S, r())), te("click", k, function(...A) {
        t.onno?.apply(this, A);
      }), M(b, k);
    };
    ae(f, (b) => {
      r() && b(h);
    });
  }
  var v = w(f, 2);
  let y;
  var _ = g(v);
  en(o, (b) => tn?.(b)), wn(o, (b) => x(s, b), () => n(s)), Y(() => {
    ce(o, "aria-label", t.title), H(c, t.title), y = qe(v, 1, "menu svelte-boz1c", null, y, { go: !a(), lasting: a() }), H(_, t.yes);
  }), Dt("cancel", o, (b) => {
    b.preventDefault(), t.onno();
  }), te("click", o, (b) => b.target === n(s) && t.onno()), te("keydown", o, (b) => b.stopPropagation()), te("click", v, function(...b) {
    t.onyes?.apply(this, b);
  }), M(e, o), Tt();
}
Ot(["click", "keydown"]);
const Xr = 236, hh = 300, ka = 6, Ws = 8, ul = 12, vh = 42, li = 58, Jc = (e) => e.w && e.h ? Math.min(Math.max(e.w / e.h, 0.5), 2.4) : 1;
function Qc(e) {
  const t = /* @__PURE__ */ new Map();
  return e.forEach((r, a) => {
    t.has(r.g) || t.set(r.g, { g: r.g, day: Vc(r), items: [], twins: [] });
    const s = t.get(r.g);
    s.items.push({ index: a, w: r.w, h: r.h }), r.twin && !s.twins.some((o) => o.s === r.twin.s) && s.twins.push(r.twin);
  }), [...t.values()].map(({ twins: r, ...a }) => ({
    ...a,
    size: a.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...a.items, ...r.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function gh(e, t) {
  const r = [];
  let a = 0, s = [];
  const o = () => {
    s.length && (a = ii(r, s, a, t)), s = [];
  }, l = Qc(e);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((u) => u.day === i), d = c.flatMap((u) => u.items.flatMap((f) => f.index ?? []));
    r.push({ day: i, top: a, height: li, indices: d }), a += li;
    for (const u of c) {
      const f = { unit: u, items: u.items, first: !0, last: !0 };
      if (Vr([f], t) < Xr * 0.8) {
        o();
        const y = [[]];
        for (const b of u.items)
          Vr([{ unit: u, items: y.at(-1) }], t) <= Xr && y.push([]), y.at(-1).push(b);
        const _ = Vr([{ unit: u, items: y[0] }], t);
        y.forEach((b, k) => {
          const S = k === y.length - 1;
          a = ii(r, [{ unit: u, items: b, first: !k, last: S }], a, t, _);
        });
        continue;
      }
      const h = Vr(s, t), v = Vr([...s, f], t);
      s.length && v < Xr && Xr / v > h / Xr && o(), s.push(f), Vr(s, t) <= Xr && o();
    }
    o();
  }
  return { rows: r, height: a };
}
const Ea = (e) => e.unit.items.length > 1;
function $c(e, t) {
  return Ea(e) || Ea(t) ? ul : ka;
}
function Vr(e, t) {
  let r = t, a = 0;
  return e.forEach((s, o) => {
    r -= ka * (s.items.length - 1) + (Ea(s) ? Ws * 2 : 0), o && (r -= $c(e[o - 1], s));
    for (const l of s.items) a += Jc(l);
  }), a ? r / a : 1 / 0;
}
function ii(e, t, r, a, s = 0) {
  const o = Vr(t, a), l = s ? Math.min(o, s) : o <= hh ? o : Xr, i = Math.round(l), c = t.some(Ea), { first: d, last: u } = t[0], f = c && d ? vh : 0, h = u ? Ws : ka;
  c && e.at(-1)?.panels?.length === 0 && (r += ul - ka);
  const v = [], y = [];
  let _ = 0;
  t.forEach((k, S) => {
    S && (_ += $c(t[S - 1], k));
    const A = Math.round(_);
    if (Ea(k) && (_ += Ws), k.items.forEach((C, I) => {
      I && (_ += ka);
      const D = Math.round(_);
      _ += Jc(C) * l, v.push({ index: C.index, twin: C.twin, x: D, y: f, w: Math.round(_) - D, h: i });
    }), Ea(k)) {
      _ += Ws;
      const { g: C, size: I } = k.unit, D = s ? a : Math.round(_) - A;
      y.push({ g: C, size: I, x: A, w: D, h: f + i + h, label: d, last: u });
    }
  });
  const b = f + i + (c ? h : 0);
  return e.push({ top: r, height: b, tiles: v, panels: y }), r + b + (c ? u ? ul : 0 : ka);
}
function ph(e, t, r) {
  const a = e.filter((c) => c.tiles).map((c) => c.tiles.filter((d) => d.index !== void 0)).filter((c) => c.length), s = a.findIndex((c) => c.some((d) => d.index === t));
  if (s < 0) return a[0]?.[0].index ?? null;
  if (r === "ArrowLeft" || r === "ArrowRight") {
    const c = a.flat(), d = c.findIndex((u) => u.index === t) + (r === "ArrowRight" ? 1 : -1);
    return c[d]?.index ?? t;
  }
  const o = a[s + (r === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = a[s].find((c) => c.index === t), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, d) => Math.abs(i(d) - i(l)) < Math.abs(i(c) - i(l)) ? d : c
  ).index;
}
function mh(e, t, r) {
  let a = t;
  for (; e[a]?.g === e[t].g; ) a += r;
  if (!e[a]) return t;
  for (; r < 0 && e[a - 1]?.g === e[a].g; ) a -= 1;
  return a;
}
function Io(e) {
  return e.reduce((t, r) => (r.score ?? -1e9) > (t.score ?? -1e9) ? r : t);
}
const Gs = {
  all: { label: "All", has: (e) => !e.old },
  alike: { label: "Look-alikes", has: (e, t) => !e.old && (t.get(e.g).length > 1 || e.twin) },
  check: { label: "Worth a check", has: (e) => !e.old && e.hint },
  discarded: { label: "Discarded", has: (e, t, r) => !e.old && !r[e.s] },
  old: { label: "Turned down before", has: (e) => e.old }
};
function eu(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e)
    t.has(r.g) ? t.get(r.g).push(r) : t.set(r.g, [r]);
  return t;
}
const bh = (e) => e.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function ci(e, t, r, a = eu(t)) {
  const s = t.filter((l) => Gs[e].has(l, a, r)), o = Qc(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function _h(e) {
  try {
    const t = atob(e), r = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const a = (r & 63) / 63, s = (r >> 6 & 63) / 31.5 - 1, o = (r >> 12 & 63) / 31.5 - 1, l = a - 2 / 3 * s, i = (3 * a - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function tu(e) {
  try {
    const t = Uint8Array.from(atob(e), (B) => B.charCodeAt(0)), r = t[0] | t[1] << 8 | t[2] << 16, a = t[3] | t[4] << 8, s = (r & 63) / 63, o = (r >> 6 & 63) / 31.5 - 1, l = (r >> 12 & 63) / 31.5 - 1, i = (r >> 18 & 31) / 31, c = r >> 23, d = (a >> 3 & 63) / 63, u = (a >> 9 & 63) / 63, f = a >> 15, h = Math.max(3, f ? c ? 5 : 7 : a & 7), v = Math.max(3, f ? a & 7 : c ? 5 : 7);
    let y = c ? 6 : 5, _ = 0;
    const b = (B, Z, J) => {
      const we = [];
      for (let re = 0; re < Z; re++)
        for (let ie = re ? 0 : 1; ie * Z < B * (Z - re); ie++) {
          const oe = t[y + (_ >> 1)] >> ((_++ & 1) << 2) & 15;
          we.push((oe / 7.5 - 1) * J);
        }
      return we;
    }, k = b(h, v, i), S = b(3, 3, d * 1.25), A = b(3, 3, u * 1.25), C = h / v, I = Math.max(1, Math.round(C > 1 ? 32 : 32 * C)), D = Math.max(1, Math.round(C > 1 ? 32 / C : 32)), U = document.createElement("canvas");
    U.width = I, U.height = D;
    const O = U.getContext("2d", { willReadFrequently: !0 }), L = O.createImageData(I, D), T = [], q = [];
    for (let B = 0, Z = 0; B < D; B++)
      for (let J = 0; J < I; J++, Z += 4) {
        let we = s, re = o, ie = l;
        for (let se = 0; se < h; se++) T[se] = Math.cos(Math.PI / I * (J + 0.5) * se);
        for (let se = 0; se < v; se++) q[se] = Math.cos(Math.PI / D * (B + 0.5) * se);
        for (let se = 0, _e = 0; se < v; se++)
          for (let Q = se ? 0 : 1; Q * v < h * (v - se); Q++, _e++)
            we += k[_e] * T[Q] * q[se] * 2;
        for (let se = 0, _e = 0; se < 3; se++)
          for (let Q = se ? 0 : 1; Q < 3 - se; Q++, _e++) {
            const ye = T[Q] * q[se] * 2;
            re += S[_e] * ye, ie += A[_e] * ye;
          }
        const oe = we - 2 / 3 * re, he = (3 * we - oe + ie) / 2, Ee = he - ie;
        L.data[Z] = Math.max(0, Math.min(255, Math.round(255 * he))), L.data[Z + 1] = Math.max(0, Math.min(255, Math.round(255 * Ee))), L.data[Z + 2] = Math.max(0, Math.min(255, Math.round(255 * oe))), L.data[Z + 3] = 255;
      }
    return O.putImageData(L, 0, 0), U.toDataURL();
  } catch {
    return null;
  }
}
var wh = /* @__PURE__ */ z("<span> </span>"), yh = /* @__PURE__ */ z('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), xh = /* @__PURE__ */ z('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function kh(e, t) {
  Et(t, !0);
  const r = /* @__PURE__ */ j(() => [
    t.best && "Best",
    ro(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var a = xh();
  let s, o;
  var l = g(a), i = g(l), c = w(l, 2);
  bt(c, 20, () => n(r), (v) => v, (v, y) => {
    var _ = wh();
    let b;
    var k = g(_);
    Y(
      (S) => {
        b = qe(_, 1, "svelte-1q5l86f", null, b, S), H(k, y);
      },
      [
        () => ({ best: y === "Best", hint: y === ro(t.shot) })
      ]
    ), M(v, _);
  });
  var d = w(c, 2), u = g(d);
  {
    var f = (v) => {
      var y = on("Discard");
      M(v, y);
    }, h = (v) => {
      var y = yh(), _ = Je(y), b = g(_);
      Y(() => H(b, t.shot.old ? "Turned down before" : "Discarded")), M(v, y);
    };
    ae(u, (v) => {
      t.kept ? v(f) : v(h, -1);
    });
  }
  Y(
    (v, y) => {
      s = qe(a, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ce(a, "data-shot", t.shot.s), ce(a, "data-at", t.box.index), o = Nt(a, "", o, v), ce(l, "aria-label", t.shot.files[0]), ce(i, "src", y), ce(d, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${tu(t.shot.th)})` : null
      }),
      () => al(t.shot)
    ]
  ), te("contextmenu", a, function(...v) {
    t.onmenu?.apply(this, v);
  }), te("click", l, function(...v) {
    t.onopen?.apply(this, v);
  }), te("click", d, function(...v) {
    t.onflip?.apply(this, v);
  }), M(e, a), Tt();
}
Ot(["contextmenu", "click"]);
const nu = "photos.theme", ru = "dark";
function Cl() {
  return document.documentElement.dataset.theme === "light" ? "light" : ru;
}
function Sh() {
  const e = localStorage.getItem(nu), t = e === "dark" || e === "light" ? e : ru;
  return document.documentElement.dataset.theme = t, t;
}
function Ol(e) {
  return document.documentElement.dataset.theme = e, localStorage.setItem(nu, e), e;
}
var Mh = /* @__PURE__ */ Pn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Eh = /* @__PURE__ */ Pn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Th = /* @__PURE__ */ z('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function dl(e, t) {
  Et(t, !0);
  let r = /* @__PURE__ */ le(Pt(Cl()));
  const a = /* @__PURE__ */ j(() => n(r) === "dark" ? "White background" : "Black background");
  var s = Th(), o = g(s), l = g(o);
  {
    var i = (d) => {
      var u = Mh();
      M(d, u);
    }, c = (d) => {
      var u = Eh();
      M(d, u);
    };
    ae(l, (d) => {
      n(r) === "dark" ? d(i) : d(c, -1);
    });
  }
  Y(() => {
    ce(s, "title", n(a)), ce(s, "aria-label", n(a));
  }), te("click", s, () => x(r, Ol(n(r) === "dark" ? "light" : "dark"), !0)), M(e, s), Tt();
}
Ot(["click"]);
var Ah = /* @__PURE__ */ z('<h1 class="svelte-1i8pk67">Add photos</h1>'), Rh = /* @__PURE__ */ z('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function au(e, t) {
  Et(t, !0);
  let r = ne(t, "children", 3, void 0), a = ne(t, "wide", 3, !1), s = ne(t, "height", 15, 0);
  var o = Rh();
  let l;
  var i = g(o), c = g(i), d = g(c), u = w(c, 2), f = g(u);
  {
    var h = (b) => {
      var k = Yn(), S = Je(k);
      Ss(S, r), M(b, k);
    }, v = (b) => {
      var k = Ah();
      M(b, k);
    };
    ae(f, (b) => {
      r() ? b(h) : b(v, -1);
    });
  }
  var y = w(u, 2), _ = g(y);
  dl(_, {}), en(i, (b) => tn?.(b)), Da(() => qr(i, "clientHeight", s)), Y(() => l = qe(o, 1, "topbar svelte-1i8pk67", null, l, { wide: a() })), te("click", d, () => location.assign("/")), M(e, o), Tt();
}
Ot(["click"]);
var Ph = /* @__PURE__ */ z('<span class="hint svelte-nogjv9"> </span>'), zh = /* @__PURE__ */ z('<img alt="" decoding="sync" draggable="false"/>'), Ch = /* @__PURE__ */ z('<figcaption class="svelte-nogjv9">New</figcaption>'), Oh = /* @__PURE__ */ z('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), Lh = /* @__PURE__ */ z('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Nh = /* @__PURE__ */ z('<span class="best svelte-nogjv9">Best</span> ', 1), Ih = /* @__PURE__ */ z('<span class="which svelte-nogjv9"><!> alike</span>'), Dh = /* @__PURE__ */ z('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Fh = /* @__PURE__ */ z('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function jh(e, t) {
  Et(t, !0);
  const r = 15, a = /* @__PURE__ */ j(() => t.members[t.index]), s = /* @__PURE__ */ j(() => n(a).twin ?? t.group.find((W) => W.twin)?.twin), o = /* @__PURE__ */ j(() => {
    const W = t.members.findIndex((et) => et.g === n(a).g), ze = t.members.filter((et) => et.g === n(a).g).length, Ze = ze > r ? t.index : W + Math.floor((ze - 1) / 2), dt = Math.max(0, Math.min(Ze - Math.floor(r / 2), t.members.length - r));
    return t.members.slice(dt, dt + r).map((et, Ue) => ({ item: et, at: dt + Ue }));
  }), l = /* @__PURE__ */ j(() => t.members.map((W, ze) => ({ item: W, at: ze })).filter(({ item: W, at: ze }) => Math.abs(ze - t.index) < 2 || W.g === n(a).g && Math.abs(ze - t.index) < 12));
  let i = /* @__PURE__ */ le(0), c = /* @__PURE__ */ le(0);
  function d(W) {
    if (!W.w || !W.h) return { w: n(i), h: n(c) };
    const ze = Math.min(n(i) / W.w, n(c) / W.h);
    return { w: Math.round(W.w * ze), h: Math.round(W.h * ze) };
  }
  let u = /* @__PURE__ */ le(null);
  zt(() => {
    n(u).showModal(), n(u).focus();
  });
  let f = /* @__PURE__ */ le(null);
  zt(() => {
    t.index, n(f)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = Fh(), v = g(h), y = g(v), _ = g(y), b = w(y, 2), k = g(b), S = w(b, 2);
  {
    var A = (W) => {
      var ze = Ph(), Ze = g(ze);
      Y((dt) => H(Ze, dt), [() => ro(n(a))]), M(W, ze);
    }, C = /* @__PURE__ */ j(() => ro(n(a)));
    ae(S, (W) => {
      n(C) && W(A);
    });
  }
  var I = w(S, 4), D = g(I), U = w(I, 2);
  en(U, (W) => tn?.(W));
  var O = w(v, 2), L = g(O);
  en(L, (W) => tn?.(W));
  var T = w(L, 2);
  let q;
  var B = g(T);
  bt(B, 21, () => n(l), ({ item: W, at: ze }) => W.s, (W, ze) => {
    let Ze = () => n(ze).item, dt = () => n(ze).at;
    const et = /* @__PURE__ */ j(() => d(Ze()));
    var Ue = zh();
    let tt, ot;
    Y(
      (nt, ft) => {
        ce(Ue, "src", nt), tt = qe(Ue, 1, "svelte-nogjv9", null, tt, { now: dt() === t.index }), ot = Nt(Ue, "", ot, ft);
      },
      [
        () => Cf(Ze()),
        () => ({
          width: `${n(et).w ?? ""}px`,
          height: `${n(et).h ?? ""}px`,
          "background-image": `url(${al(Ze()) ?? ""})`
        })
      ]
    ), M(W, Ue);
  });
  var Z = w(B, 2);
  {
    var J = (W) => {
      var ze = Ch();
      M(W, ze);
    };
    ae(Z, (W) => {
      n(s) && W(J);
    });
  }
  var we = w(T, 2);
  {
    var re = (W) => {
      const ze = /* @__PURE__ */ j(() => d(n(s)));
      var Ze = Oh(), dt = g(Ze), et = g(dt);
      let Ue;
      var tt = w(dt, 2), ot = g(tt);
      Y(
        (nt) => {
          ce(et, "src", `/d/${n(s).s ?? ""}.webp`), Ue = Nt(et, "", Ue, {
            width: `${n(ze).w ?? ""}px`,
            height: `${n(ze).h ?? ""}px`
          }), H(ot, `Already in your library${nt ?? ""}`);
        },
        [
          () => n(s).t ? `, ${sl(n(s).t.slice(0, 10))}` : ""
        ]
      ), M(W, Ze);
    };
    ae(we, (W) => {
      n(s) && W(re);
    });
  }
  var ie = w(we, 2);
  en(ie, (W) => tn?.(W));
  var oe = w(O, 2), he = g(oe);
  bt(he, 21, () => n(o), ({ item: W, at: ze }) => W.s, (W, ze) => {
    let Ze = () => n(ze).item, dt = () => n(ze).at;
    var et = Lh();
    let Ue;
    var tt = g(et);
    Y(
      (ot) => {
        Ue = qe(et, 1, "small svelte-nogjv9", null, Ue, {
          now: dt() === t.index,
          out: !t.kept[Ze().s],
          linked: dt() > 0 && t.members[dt() - 1].g === Ze().g
        }), ce(et, "aria-label", Ze().files[0]), ce(tt, "src", ot);
      },
      [() => al(Ze())]
    ), te("click", et, () => t.ongo(dt() - t.index)), M(W, et);
  }), wn(he, (W) => x(f, W), () => n(f));
  var Ee = w(he, 2), se = g(Ee);
  {
    var _e = (W) => {
      var ze = Ih(), Ze = g(ze);
      {
        var dt = (Ue) => {
          var tt = Nh(), ot = w(Je(tt));
          Y(() => H(ot, ` of ${t.group.length ?? ""}`)), M(Ue, tt);
        }, et = (Ue) => {
          var tt = on();
          Y((ot) => H(tt, `${ot ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(n(a)) + 1]), M(Ue, tt);
        };
        ae(Ze, (Ue) => {
          t.best ? Ue(dt) : Ue(et, -1);
        });
      }
      M(W, ze);
    };
    ae(se, (W) => {
      t.group.length > 1 && W(_e);
    });
  }
  var Q = w(se, 2);
  let ye;
  var me = g(Q), Se = w(Q, 2), pe = g(Se), Oe = w(pe), Re = g(Oe), xe = w(Se, 2);
  {
    var Te = (W) => {
      var ze = Dh();
      te("click", ze, function(...Ze) {
        t.onbest?.apply(this, Ze);
      }), M(W, ze);
    };
    ae(xe, (W) => {
      t.group.length > 1 && W(Te);
    });
  }
  en(Ee, (W) => tn?.(W)), wn(h, (W) => x(u, W), () => n(u)), Y(
    (W, ze, Ze, dt) => {
      ce(h, "aria-label", n(a).files[0]), H(_, W), H(k, `${ze ?? ""}${Ze ?? ""} · ${dt ?? ""}`), H(D, `${t.index + 1} of ${t.members.length ?? ""}`), L.disabled = t.index === 0, q = qe(T, 1, "svelte-nogjv9", null, q, { out: !t.kept[n(a).s] }), ie.disabled = t.index === t.members.length - 1, ye = qe(Q, 1, "state svelte-nogjv9", null, ye, { gone: !t.kept[n(a).s] }), H(me, t.kept[n(a).s] ? "Keeping" : "Discarded"), H(pe, `${t.kept[n(a).s] ? "Discard" : "Keep"} `), H(Re, t.kept[n(a).s] ? "X" : "K");
    },
    [
      () => sl(Vc(n(a))),
      () => n(a).sure ? n(a).t.slice(11, 16) + " · " : "",
      () => n(a).files.join(" + "),
      () => Nn(n(a).bytes)
    ]
  ), Dt("cancel", h, (W) => {
    W.preventDefault(), t.onclose();
  }), Dt("wheel", h, (W) => W.preventDefault()), te("click", U, function(...W) {
    t.onclose?.apply(this, W);
  }), te("click", L, () => t.ongo(-1)), qr(B, "clientWidth", (W) => x(i, W)), qr(B, "clientHeight", (W) => x(c, W)), te("click", ie, () => t.ongo(1)), te("click", Se, function(...W) {
    t.onflip?.apply(this, W);
  }), M(e, h), Tt();
}
Ot(["click"]);
var Bh = /* @__PURE__ */ z('<button> <span class="size svelte-1bn1j5r"> </span></button>'), qh = /* @__PURE__ */ z('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Hh = /* @__PURE__ */ z('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Yh = /* @__PURE__ */ z("<div><!></div>"), Uh = /* @__PURE__ */ z('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Kh = /* @__PURE__ */ z('<div class="row svelte-1bn1j5r"><!> <!></div>'), Wh = /* @__PURE__ */ z('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Gh = /* @__PURE__ */ z('<p class="empty svelte-1bn1j5r"> </p>'), Xh = /* @__PURE__ */ z('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Vh = /* @__PURE__ */ z('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), ui = /* @__PURE__ */ z("<li> </li>"), Zh = /* @__PURE__ */ z('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Jh = /* @__PURE__ */ z("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Qh = /* @__PURE__ */ z('<kbd class="svelte-1bn1j5r"> </kbd>'), $h = /* @__PURE__ */ z('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), ev = /* @__PURE__ */ z('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), tv = /* @__PURE__ */ z('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function nv(e, t) {
  Et(t, !0);
  let r = ne(t, "error", 3, "");
  const a = 900;
  let s = /* @__PURE__ */ le([]), o = /* @__PURE__ */ le(Pt({})), l = /* @__PURE__ */ le(!1), i = /* @__PURE__ */ le(""), c = /* @__PURE__ */ le("all"), d = /* @__PURE__ */ le([]), u = /* @__PURE__ */ le(
    0
    // what a key acts on
  ), f = /* @__PURE__ */ le(
    !1
    // drawn round it once a key has been used
  ), h = !1, v = /* @__PURE__ */ le(!1), y = /* @__PURE__ */ le(
    ""
    // "add", "cancel" or "keys"
  ), _ = /* @__PURE__ */ le([]), b = /* @__PURE__ */ le(
    null
    // `{x, y, shot}` under a right click
  ), k = /* @__PURE__ */ le(0), S = /* @__PURE__ */ le(0), A = /* @__PURE__ */ le(800), C = /* @__PURE__ */ le(56);
  const I = /* @__PURE__ */ j(() => eu(n(s))), D = /* @__PURE__ */ j(() => new Set([...n(I).values()].filter((V) => V.length > 1).map((V) => Io(V).s))), U = /* @__PURE__ */ j(() => gh(n(d), n(k))), O = /* @__PURE__ */ j(() => n(U).rows.filter((V) => V.top + V.height > n(S) - a && V.top < n(S) + n(A) + a)), L = /* @__PURE__ */ j(() => {
    const V = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const $ of n(s))
      n(o)[$.s] ? (V.keeping += 1, V.bytes += $.bytes, $.k === "video" && (V.videos += 1)) : $.old || (V.discarding += 1);
    return V;
  }), T = /* @__PURE__ */ j(() => ll(n(L).keeping - n(L).videos, n(L).videos)), q = /* @__PURE__ */ j(() => Object.keys(Gs).map((V) => [
    V,
    n(s).reduce(($, ke) => $ + (Gs[V].has(ke, n(I), n(o)) ? 1 : 0), 0)
  ]));
  async function B() {
    try {
      x(s, bh((await jn.shots()).shots)), x(o, Object.fromEntries(n(s).map((V) => [V.s, V.keep])), !0), n(l) ? x(d, ci(n(c), n(s), n(o))) : await re(J.view ?? n(c)), x(l, !0);
    } catch (V) {
      x(i, V.message, !0);
    }
  }
  const Z = "photos.import.places";
  let J = {};
  const we = () => {
    n(l) && (J = {
      ...J,
      of: t.batch.created_at,
      view: n(c),
      [n(c)]: scrollY
    }, sessionStorage.setItem(Z, JSON.stringify(J)));
  };
  mn(() => {
    const V = JSON.parse(sessionStorage.getItem(Z) ?? "{}");
    V.of === t.batch.created_at && (J = V), B();
  });
  async function re(V) {
    we();
    const $ = V === n(c) && n(l) ? 0 : J[V] ?? 0;
    x(c, V, !0), x(d, ci(V, n(s), n(o), n(I))), x(u, 0), x(f, h = !1, !0), await Br(), scrollTo(0, $);
  }
  let ie = Promise.resolve();
  function oe(V) {
    for (const [$, ke] of V) n(o)[$] = ke;
    ie = ie.then(async () => {
      try {
        for (const $ of [!0, !1]) {
          const ke = V.filter((De) => De[1] === $).map((De) => De[0]);
          ke.length && await jn.choose($ ? "keep" : "discard", ke);
        }
        x(i, "");
      } catch ($) {
        await B(), x(i, `That was not saved. ${$.message}`);
      }
    });
  }
  function he(V) {
    const $ = V.filter(([ke, De]) => n(o)[ke.s] !== De).map(([ke, De]) => [ke.s, De]);
    return $.length ? (x(_, [
      ...n(_),
      $.map(([ke, De]) => [ke, !De])
    ]), oe($), !0) : !1;
  }
  function Ee() {
    const V = n(_).at(-1);
    if (!V) return;
    x(_, n(_).slice(0, -1)), oe(V);
    const $ = n(d).findIndex((ke) => ke.s === V[0][0]);
    $ >= 0 && me($);
  }
  const se = (V, $) => he(n(I).get(V).map((ke) => [ke, $]));
  function _e(V) {
    const $ = Io(n(I).get(V));
    he(n(I).get(V).map((ke) => [ke, ke === $])), n(v) && n(d).includes($) && me(n(d).indexOf($));
  }
  function Q(V) {
    x(u, V, !0), h = x(v, !0);
  }
  function ye(V) {
    const $ = [
      { label: "Open", run: () => Q(n(d).indexOf(V)) },
      {
        label: n(o)[V.s] ? "Discard" : "Keep",
        run: () => he([[V, !n(o)[V.s]]])
      }
    ];
    return n(I).get(V.g).length < 2 ? $ : [
      ...$,
      {
        label: "Keep only the best alike",
        run: () => _e(V.g)
      },
      { label: "Keep all alike", run: () => se(V.g, !0) },
      { label: "Discard all alike", run: () => se(V.g, !1) }
    ];
  }
  async function me(V) {
    x(u, Math.min(Math.max(V, 0), n(d).length - 1), !0), x(f, h = !0, !0), n(
      v
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Br();
    const $ = Se(n(u));
    if (!$) return;
    const ke = n(C) + 30;
    $.top < scrollY ? scrollTo({ top: $.top - 12 }) : $.top + $.height + ke > scrollY + innerHeight - 90 && scrollTo({ top: $.top + $.height + ke - innerHeight + 90 });
  }
  const Se = (V) => n(U).rows.find(($) => $.tiles?.some((ke) => ke.index === V));
  function pe() {
    const V = Se(n(u)), $ = V && V.top + n(C) + 30 - scrollY;
    return h && V && $ + V.height > n(C) && $ < innerHeight;
  }
  function Oe(V) {
    if (!V.movementX && !V.movementY) return;
    const $ = V.target.closest("[data-shot]");
    $ && (x(u, Number($.dataset.at), !0), h = !0, x(f, !1));
  }
  function Re(V) {
    if (n(y) || n(b) || !n(d).length || V.altKey || V.metaKey) return;
    const $ = V.key.length === 1 ? V.key.toLowerCase() : V.key, ke = n(d)[n(u)];
    if (V.ctrlKey) {
      if ($ !== "z") return;
      Ee();
    } else if ($ === "Escape") x(v, !1);
    else if ($ === "?") x(y, "keys");
    else if ($ === "u") Ee();
    else {
      if (($ === "Enter" || $ === " ") && V.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (xe.has($)) {
        if (!n(v) && !pe()) me(W());
        else if (n(v) && ($ === "ArrowUp" || $ === "ArrowDown"))
          me(mh(n(d), n(u), $ === "ArrowDown" ? 1 : -1));
        else if ($.startsWith("Arrow")) me(ph(n(U).rows, n(u), $));
        else if ($ === "Enter" || $ === " ")
          x(v, !n(v)), x(f, !0);
        else if ($ === "a") se(ke.g, !0);
        else if ($ === "b") _e(ke.g);
        else if ($ === "k") he([[ke, !0]]);
        else if (($ === "x" || $ === "Delete") && V.shiftKey) se(ke.g, !1);
        else if ($ === "x" || $ === "Delete") {
          const De = n(o)[ke.s];
          he([[ke, !De]]), De && n(v) && me(n(u) + 1);
        }
      } else return;
    }
    !n(v) && !V.ctrlKey && $.length === 1 && x(f, h, !0), V.preventDefault();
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
  function Te(V) {
    const $ = V.filter((ke) => n(d)[ke].k === "video").length;
    return ll(V.length - $, $);
  }
  function W() {
    return n(U).rows.find(($) => $.tiles?.some((ke) => ke.index !== void 0) && $.top >= scrollY)?.tiles.find(($) => $.index !== void 0).index ?? 0;
  }
  function ze(V) {
    const $ = n(I).get(V.g), ke = $.filter((Qe) => n(o)[Qe.s]), De = V.size < $.length ? `${V.size} of ${$.length} alike` : `${$.length} alike`;
    return {
      several: $.length > 1,
      says: $.length > 1 ? De : "Like one you have",
      twin: $.length > 1 && $.some((Qe) => Qe.twin) ? "and like one you have" : "",
      keeping: ke.length < $.length ? `keeping ${ke.length ? _t(ke.length) : "none"}` : "",
      best: ke.length === 1 && ke[0] === Io($),
      all: ke.length === $.length,
      none: !ke.length
    };
  }
  var Ze = tv();
  Dt("keydown", sn, Re), Dt("pagehide", sn, we);
  var dt = Je(Ze);
  au(dt, {
    wide: !0,
    get height() {
      return n(C);
    },
    set height(V) {
      x(C, V, !0);
    },
    children: (V, $) => {
      var ke = Yn(), De = Je(ke);
      bt(De, 17, () => n(q), ([Qe, at]) => Qe, (Qe, at) => {
        var We = /* @__PURE__ */ j(() => na(n(at), 2));
        let F = () => n(We)[0], ge = () => n(We)[1];
        var Ae = Yn(), ee = Je(Ae);
        {
          var ue = (ve) => {
            var K = Bh();
            let de;
            var Fe = g(K), Ve = w(Fe), Ge = g(Ve);
            Y(
              (Pe) => {
                de = qe(K, 1, "menu", null, de, { on: n(c) === F() }), ce(K, "aria-pressed", n(c) === F()), H(Fe, `${Gs[F()].label ?? ""} `), H(Ge, Pe);
              },
              [() => _t(ge())]
            ), te("click", K, () => re(F())), M(ve, K);
          };
          ae(ee, (ve) => {
            (ge() || F() === "all" || F() === n(c)) && ve(ue);
          });
        }
        M(Qe, Ae);
      }), M(V, ke);
    },
    $$slots: { default: !0 }
  });
  var et = w(dt, 2);
  let Ue;
  var tt = g(et);
  let ot;
  bt(tt, 21, () => n(O), (V) => V.top, (V, $) => {
    var ke = Yn(), De = Je(ke);
    {
      var Qe = (We) => {
        var F = Kh();
        let ge;
        var Ae = g(F);
        bt(Ae, 17, () => n($).panels, (ue) => ue.x, (ue, ve) => {
          var K = Yh();
          let de, Fe;
          var Ve = g(K);
          {
            var Ge = (Pe) => {
              const je = /* @__PURE__ */ j(() => ze(n(ve)));
              var He = Hh(), Be = Je(He), st = g(Be), gt = g(st), lt = w(st, 2);
              {
                var vt = (It) => {
                  var Wt = on();
                  Y((fe) => H(Wt, fe), [
                    () => [n(je).twin, n(je).keeping].filter(Boolean).join(", ")
                  ]), M(It, Wt);
                };
                ae(lt, (It) => {
                  n(ve).w > 480 && It(vt);
                });
              }
              var At = w(Be, 2);
              {
                var Rt = (It) => {
                  var Wt = qh(), fe = Je(Wt), Ie = w(fe, 2), Ye = w(Ie, 2);
                  Y(() => {
                    fe.disabled = n(je).best, Ie.disabled = n(je).all, Ye.disabled = n(je).none;
                  }), te("click", fe, () => _e(n(ve).g)), te("click", Ie, () => se(n(ve).g, !0)), te("click", Ye, () => se(n(ve).g, !1)), M(It, Wt);
                };
                ae(At, (It) => {
                  n(je).several && It(Rt);
                });
              }
              Y(() => H(gt, n(je).says)), M(Pe, He);
            };
            ae(Ve, (Pe) => {
              n(ve).label && Pe(Ge);
            });
          }
          Y(() => {
            de = qe(K, 1, "panel svelte-1bn1j5r", null, de, { first: n(ve).label, last: n(ve).last }), Fe = Nt(K, "", Fe, {
              left: `${n(ve).x ?? ""}px`,
              width: `${n(ve).w ?? ""}px`,
              height: `${n(ve).h ?? ""}px`
            });
          }), M(ue, K);
        });
        var ee = w(Ae, 2);
        bt(ee, 17, () => n($).tiles, (ue) => ue.twin ? `twin ${ue.x}` : n(d)[ue.index].s, (ue, ve) => {
          var K = Yn(), de = Je(K);
          {
            var Fe = (Ge) => {
              var Pe = Uh();
              let je;
              var He = g(Pe);
              Y(() => {
                je = Nt(Pe, "", je, {
                  left: `${n(ve).x ?? ""}px`,
                  top: `${n(ve).y ?? ""}px`,
                  width: `${n(ve).w ?? ""}px`,
                  height: `${n(ve).h ?? ""}px`
                }), ce(He, "src", `/t/${n(ve).twin.s ?? ""}.webp`);
              }), M(Ge, Pe);
            }, Ve = (Ge) => {
              const Pe = /* @__PURE__ */ j(() => n(d)[n(ve).index]);
              {
                let je = /* @__PURE__ */ j(() => n(D).has(n(Pe).s)), He = /* @__PURE__ */ j(() => n(f) && n(u) === n(ve).index);
                kh(Ge, {
                  get shot() {
                    return n(Pe);
                  },
                  get box() {
                    return n(ve);
                  },
                  get kept() {
                    return n(o)[n(Pe).s];
                  },
                  get best() {
                    return n(je);
                  },
                  get focused() {
                    return n(He);
                  },
                  onopen: () => Q(n(ve).index),
                  onflip: () => he([[n(Pe), !n(o)[n(Pe).s]]]),
                  onmenu: (Be) => {
                    Be.preventDefault(), x(u, n(ve).index, !0), x(b, { x: Be.clientX, y: Be.clientY, shot: n(Pe) });
                  }
                });
              }
            };
            ae(de, (Ge) => {
              n(ve).twin ? Ge(Fe) : Ge(Ve, -1);
            });
          }
          M(ue, K);
        }), Y(() => ge = Nt(F, "", ge, {
          top: `${n($).top ?? ""}px`,
          height: `${n($).height ?? ""}px`
        })), M(We, F);
      }, at = (We) => {
        var F = Wh();
        let ge;
        var Ae = g(F), ee = w(Ae), ue = g(ee);
        Y(
          (ve, K) => {
            ge = Nt(F, "", ge, { top: `${n($).top ?? ""}px` }), H(Ae, `${ve ?? ""} `), H(ue, K);
          },
          [
            () => sl(n($).day),
            () => Te(n($).indices)
          ]
        ), M(We, F);
      };
      ae(De, (We) => {
        n($).tiles ? We(Qe) : We(at, -1);
      });
    }
    M(V, ke);
  });
  var nt = w(tt, 2);
  {
    var ft = (V) => {
      var $ = Gh(), ke = g($);
      Y(() => H(ke, n(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), M(V, $);
    };
    ae(nt, (V) => {
      n(l) && !n(d).length && V(ft);
    });
  }
  var kt = w(et, 2);
  {
    var Le = (V) => {
      var $ = Vh(), ke = g($);
      {
        var De = (Ge) => {
          var Pe = Xh(), je = g(Pe);
          Y(() => H(je, n(i) || r())), M(Ge, Pe);
        };
        ae(ke, (Ge) => {
          (n(i) || r()) && Ge(De);
        });
      }
      var Qe = w(ke, 2), at = g(Qe);
      let We;
      var F = w(g(at)), ge = g(F), Ae = w(F, 4);
      let ee;
      var ue = g(Ae), ve = w(at, 2), K = w(ve, 2), de = w(K, 2), Fe = w(de, 2), Ve = g(Fe);
      en(Qe, (Ge) => tn?.(Ge)), Y(
        (Ge, Pe, je) => {
          We = Nt(at, "", We, Ge), H(ge, Pe), ee = qe(Ae, 1, "svelte-1bn1j5r", null, ee, { some: n(L).discarding }), H(ue, je), de.disabled = !n(_).length, Fe.disabled = !n(l), H(Ve, n(T) ? `Add ${n(T)}` : "Finish");
        },
        [
          () => ({ "--digits": `${_t(n(s).length).length ?? ""}ch` }),
          () => _t(n(L).keeping),
          () => _t(n(L).discarding)
        ]
      ), te("click", ve, () => x(y, "cancel")), te("click", K, () => x(y, "keys")), te("click", de, Ee), te("click", Fe, () => x(y, "add")), M(V, $);
    };
    ae(kt, (V) => {
      (n(l) || n(i)) && V(Le);
    });
  }
  var Ke = w(kt, 2);
  {
    var $e = (V) => {
      {
        let $ = /* @__PURE__ */ j(() => ye(n(b).shot));
        Zc(V, {
          get x() {
            return n(b).x;
          },
          get y() {
            return n(b).y;
          },
          get items() {
            return n($);
          },
          onclose: () => x(b, null)
        });
      }
    };
    ae(Ke, (V) => {
      n(b) && V($e);
    });
  }
  var ut = w(Ke, 2);
  {
    var Xe = (V) => {
      const $ = /* @__PURE__ */ j(() => n(I).get(n(d)[n(u)].g));
      {
        let ke = /* @__PURE__ */ j(() => n(D).has(n(d)[n(u)].s));
        jh(V, {
          get members() {
            return n(d);
          },
          get index() {
            return n(u);
          },
          get kept() {
            return n(o);
          },
          get best() {
            return n(ke);
          },
          get group() {
            return n($);
          },
          ongo: (De) => me(n(u) + De),
          onflip: () => he([
            [
              n(d)[n(u)],
              !n(o)[n(d)[n(u)].s]
            ]
          ]),
          onbest: () => _e(n(d)[n(u)].g),
          onclose: () => x(v, !1)
        });
      }
    };
    ae(ut, (V) => {
      n(v) && n(d)[n(u)] && V(Xe);
    });
  }
  var Ne = w(ut, 2);
  {
    var pt = (V) => {
      {
        let $ = /* @__PURE__ */ j(() => n(T) ? `Add ${n(T)}?` : "Finish without adding any?"), ke = /* @__PURE__ */ j(() => n(T) ? `Add ${n(T)}` : "Finish");
        No(V, {
          get title() {
            return n($);
          },
          get yes() {
            return n(ke);
          },
          onno: () => x(y, ""),
          onyes: async () => {
            x(y, ""), await ie, t.onadd();
          },
          children: (De, Qe) => {
            var at = Zh(), We = g(at);
            {
              var F = (K) => {
                var de = ui(), Fe = g(de);
                Y((Ve) => H(Fe, `${Ve ?? ""} will be copied into the library.`), [() => Nn(n(L).bytes)]), M(K, de);
              };
              ae(We, (K) => {
                n(T) && K(F);
              });
            }
            var ge = w(We, 2);
            {
              var Ae = (K) => {
                var de = ui(), Fe = g(de);
                Y((Ve) => H(Fe, `The ${Ve ?? ""} discarded will be remembered as turned down.`), [() => _t(n(L).discarding)]), M(K, de);
              };
              ae(ge, (K) => {
                n(L).discarding && K(Ae);
              });
            }
            var ee = w(ge, 2), ue = w(g(ee)), ve = g(ue);
            Y(
              (K) => {
                ce(ue, "title", t.batch.source), H(ve, K);
              },
              [() => yo(t.batch.source)]
            ), M(De, at);
          },
          $$slots: { default: !0 }
        });
      }
    }, Ct = (V) => {
      No(V, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => x(y, ""),
        get onyes() {
          return t.oncancel;
        },
        children: ($, ke) => {
          var De = Jh();
          M($, De);
        },
        $$slots: { default: !0 }
      });
    }, Bt = (V) => {
      No(V, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => x(y, ""),
        onyes: () => x(y, ""),
        children: ($, ke) => {
          var De = ev(), Qe = Je(De);
          bt(
            Qe,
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
            ([at, We]) => at,
            (at, We) => {
              var F = /* @__PURE__ */ j(() => na(We, 2));
              let ge = () => n(F)[0], Ae = () => n(F)[1];
              var ee = $h(), ue = Je(ee);
              bt(ue, 20, () => ge().split(" "), (de) => de, (de, Fe) => {
                var Ve = Qh(), Ge = g(Ve);
                Y(() => H(Ge, Fe)), M(de, Ve);
              });
              var ve = w(ue, 2), K = g(ve);
              Y(() => H(K, Ae())), M(at, ee);
            }
          ), M($, De);
        },
        $$slots: { default: !0 }
      });
    };
    ae(Ne, (V) => {
      n(y) === "add" ? V(pt) : n(y) === "cancel" ? V(Ct, 1) : n(y) === "keys" && V(Bt, 2);
    });
  }
  Y(() => {
    Ue = Nt(et, "", Ue, { "padding-top": `${n(C) + 30}px` }), ot = Nt(tt, "", ot, { height: `${n(U).height ?? ""}px` });
  }), bf("y", () => n(S), (V) => x(S, V, !0)), Kc("innerHeight", (V) => x(A, V, !0)), te("pointermove", tt, Oe), qr(tt, "clientWidth", (V) => x(k, V)), M(e, Ze), Tt();
}
Ot(["click", "pointermove"]);
var rv = /* @__PURE__ */ z('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), av = /* @__PURE__ */ z('<div class="drive none svelte-n43wxv"> </div>'), sv = /* @__PURE__ */ z('<p class="error svelte-n43wxv" role="alert"> </p>'), ov = /* @__PURE__ */ z(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function lv(e, t) {
  Et(t, !0);
  let r = ne(t, "error", 3, ""), a = /* @__PURE__ */ le(""), s = /* @__PURE__ */ le(
    null
    // until the first answer
  ), o = /* @__PURE__ */ le(!1), l = /* @__PURE__ */ le(""), i = /* @__PURE__ */ le(""), c = /* @__PURE__ */ le(void 0);
  async function d() {
    x(s, (await jn.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  mn(() => {
    d();
    const h = setInterval(d, 4e3);
    return () => clearInterval(h);
  });
  async function u() {
    x(o, !0), x(i, "");
    try {
      const h = (await jn.pick()).path;
      h && (x(a, h, !0), await Br(), n(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      x(i, h.message, !0);
    } finally {
      x(o, !1);
    }
  }
  async function f(h) {
    x(l, h, !0), x(i, ""), await t.onscan(h), x(l, "");
  }
  Pl(e, {
    title: "Where are the new photos?",
    children: (h, v) => {
      var y = ov(), _ = w(Je(y), 2);
      bt(
        _,
        17,
        () => n(s) ?? [],
        (T) => T.path,
        (T, q) => {
          var B = rv(), Z = w(g(B), 2), J = g(Z), we = g(J), re = w(J, 2), ie = g(re), oe = w(Z, 2), he = g(oe);
          Y(
            (Ee, se) => {
              B.disabled = !!n(l), ce(B, "title", n(q).path), H(we, n(q).label || "Card"), H(ie, `${Ee ?? ""} · ${se ?? ""} on it`), H(he, n(l) === n(q).path ? "Starting…" : "Find new photos");
            },
            [
              () => yo(n(q).path, 40),
              () => Nn(n(q).used)
            ]
          ), te("click", B, () => f(n(q).path)), M(T, B);
        },
        (T) => {
          var q = av(), B = g(q);
          Y(() => H(B, n(s) ? "Put a card in and it will show up here." : "")), M(T, q);
        }
      );
      var b = w(_, 2), k = w(g(b), 2), S = g(k);
      hc(S);
      var A = w(S, 2), C = g(A), I = w(A, 2);
      let D;
      var U = g(I);
      wn(I, (T) => x(c, T), () => n(c));
      var O = w(b, 2);
      {
        var L = (T) => {
          var q = sv(), B = g(q);
          Y(() => H(B, n(i) || r())), M(T, q);
        };
        ae(O, (T) => {
          (n(i) || r()) && T(L);
        });
      }
      Y(
        (T, q) => {
          ce(S, "title", n(a)), A.disabled = n(o), H(C, n(o) ? "Choosing…" : "Choose…"), D = qe(I, 1, "menu", null, D, T), I.disabled = q, H(U, n(l) && n(l) === n(a) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: n(a).trim() }),
          () => !n(a).trim() || !!n(l)
        ]
      ), Dt("submit", b, (T) => {
        T.preventDefault(), f(n(a));
      }), Uc(S, () => n(a), (T) => x(a, T)), te("click", A, u), M(h, y);
    },
    $$slots: { default: !0 }
  }), Tt();
}
Ot(["click"]);
var iv = /* @__PURE__ */ z('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), cv = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), uv = /* @__PURE__ */ z('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), dv = /* @__PURE__ */ z('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), fv = /* @__PURE__ */ z('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), hv = /* @__PURE__ */ z('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), vv = /* @__PURE__ */ z('<button class="menu">Cancel import</button>'), gv = /* @__PURE__ */ z('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), pv = /* @__PURE__ */ z('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), mv = /* @__PURE__ */ z('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function bv(e, t) {
  Et(t, !0);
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
  ], s = /* @__PURE__ */ j(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ j(() => n(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ j(() => n(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ j(() => n(l) ? n(o).indexOf(n(l).step) : 0), c = /* @__PURE__ */ j(() => n(l)?.step === "reading" || n(l)?.step === "copying"), d = (y) => n(c) ? Nn(y) : _t(y), u = /* @__PURE__ */ j(() => n(l)?.total ? Math.min(n(l).done / n(l).total, 1) : null), f = /* @__PURE__ */ j(() => n(u) > 0.05 ? Lf(n(l).left) : ""), h = /* @__PURE__ */ j(() => a.filter(([y]) => y === "new" || t.batch?.counts[y])), v = /* @__PURE__ */ j(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let y = /* @__PURE__ */ j(() => t.running === "drop" ? "Cancelling the import…" : n(s) ? "Adding your photos" : "Looking for new photos");
    Pl(e, {
      get title() {
        return n(y);
      },
      children: (_, b) => {
        var k = mv(), S = Je(k), A = g(S), C = w(S, 2);
        {
          var I = (D) => {
            var U = pv(), O = Je(U);
            nl(O, () => n(i), (Ee) => {
              var se = iv();
              let _e;
              var Q = g(se);
              let ye;
              Y(
                (me) => {
                  _e = qe(se, 1, "track svelte-1p70u5a", null, _e, { unknown: t.running && !n(u) }), ce(se, "aria-label", r[n(o)[n(i)]]), ce(se, "aria-valuenow", me), ye = Nt(Q, "", ye, {
                    width: `${(n(u) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => n(u) === null ? void 0 : Math.round(n(u) * 100)
                ]
              ), M(Ee, se);
            });
            var L = w(O, 2), T = g(L), q = g(T), B = w(T, 2), Z = g(B), J = w(L, 2);
            bt(J, 22, () => n(o), (Ee) => Ee, (Ee, se, _e) => {
              var Q = uv();
              let ye;
              var me = g(Q), Se = g(me);
              {
                var pe = (Re) => {
                  var xe = cv();
                  M(Re, xe);
                };
                ae(Se, (Re) => {
                  n(_e) < n(i) && Re(pe);
                });
              }
              var Oe = w(me);
              Y(() => {
                ce(Q, "aria-current", n(_e) === n(i) ? "step" : void 0), ye = qe(Q, 1, "svelte-1p70u5a", null, ye, {
                  done: n(_e) < n(i),
                  now: n(_e) === n(i),
                  still: !t.running
                }), H(Oe, ` ${r[se] ?? ""}`);
              }), M(Ee, Q);
            });
            var we = w(J, 2);
            {
              var re = (Ee) => {
                var se = fv(), _e = g(se), Q = g(_e), ye = g(Q), me = w(Q), Se = g(me), pe = w(_e, 2);
                bt(pe, 17, () => n(h), ([Oe, Re]) => Oe, (Oe, Re) => {
                  var xe = /* @__PURE__ */ j(() => na(n(Re), 2));
                  let Te = () => n(xe)[0], W = () => n(xe)[1];
                  var ze = dv(), Ze = g(ze), dt = g(Ze), et = w(Ze), Ue = g(et);
                  Y(
                    (tt) => {
                      qe(ze, 1, _o(Te()), "svelte-1p70u5a"), H(dt, tt), H(Ue, W());
                    },
                    [
                      () => t.batch?.files ? _t(t.batch.counts[Te()] ?? 0) : "–"
                    ]
                  ), M(Oe, ze);
                }), Y(
                  (Oe, Re) => {
                    H(ye, Oe), H(Se, `found${Re ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? _t(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${Nn(t.batch.bytes)}` : ""
                  ]
                ), M(Ee, se);
              };
              ae(we, (Ee) => {
                n(s) || Ee(re);
              });
            }
            var ie = w(we, 2);
            {
              var oe = (Ee) => {
                var se = hv(), _e = w(g(se), 2);
                te("click", _e, function(...Q) {
                  t.onstop?.apply(this, Q);
                }), M(Ee, se);
              }, he = (Ee) => {
                var se = gv(), _e = g(se);
                let Q;
                var ye = g(_e), me = w(_e, 2);
                {
                  var Se = (Oe) => {
                    var Re = vv();
                    te("click", Re, function(...xe) {
                      t.oncancel?.apply(this, xe);
                    }), M(Oe, Re);
                  };
                  ae(me, (Oe) => {
                    n(s) || Oe(Se);
                  });
                }
                var pe = w(me, 2);
                Y(
                  (Oe) => {
                    Q = qe(_e, 1, "svelte-1p70u5a", null, Q, Oe), H(ye, n(v));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(n(v)) })
                  ]
                ), te("click", pe, function(...Oe) {
                  t.oncontinue?.apply(this, Oe);
                }), M(Ee, se);
              };
              ae(ie, (Ee) => {
                t.running ? Ee(oe) : Ee(he, -1);
              });
            }
            Y(
              (Ee) => {
                H(q, `${Ee ?? ""} `), H(Z, t.running ? n(f) : "");
              },
              [
                () => n(l)?.total ? `${d(n(l).done)} of ${d(n(l).total)}` : ""
              ]
            ), M(D, U);
          };
          ae(C, (D) => {
            t.running !== "drop" && D(I);
          });
        }
        Y(
          (D) => {
            ce(S, "title", t.batch?.source), H(A, `${D ?? ""} `);
          },
          [
            () => t.batch ? yo(t.batch.source, 72) : ""
          ]
        ), M(_, k);
      },
      $$slots: { default: !0 }
    });
  }
  Tt();
}
Ot(["click"]);
var _v = /* @__PURE__ */ z('<p class="quiet svelte-1aecffl"> </p>'), wv = /* @__PURE__ */ z("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), yv = /* @__PURE__ */ z('<!> <main class="svelte-1aecffl"><!></main>', 1);
function xv(e, t) {
  Et(t, !0);
  let r = /* @__PURE__ */ le(null), a = /* @__PURE__ */ le("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ le(Pt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ j(() => n(r)?.batch ?? null), i = /* @__PURE__ */ j(() => !n(l) || n(l).phase === "done" && n(o) === n(l).created_at ? "start" : n(l).phase);
  async function c() {
    try {
      x(r, await jn.status(), !0), x(a, "");
    } catch (_) {
      x(a, _.message, !0);
    }
  }
  async function d(_) {
    try {
      await _(), await c();
    } catch (b) {
      await c(), x(a, b.message, !0);
    }
  }
  zt(() => {
    const _ = { scan: "Looking for photos", add: "Adding photos" }[n(r)?.running], b = { review: "Ready to review", done: "Photos added" }[n(i)];
    document.title = _ ? `${_}…` : b ?? "Add photos";
  }), mn(() => {
    let _ = 0;
    const b = async () => {
      (n(r) === null || n(r).running || !n(a)) && await c(), _ = setTimeout(b, n(r)?.running ? 600 : 5e3);
    };
    return b(), () => clearTimeout(_);
  });
  function u() {
    x(o, n(l).created_at, !0), localStorage.setItem(s, n(o));
  }
  var f = Yn(), h = Je(f);
  {
    var v = (_) => {
      {
        let b = /* @__PURE__ */ j(() => n(r).error || n(a));
        nv(_, {
          get batch() {
            return n(l);
          },
          onadd: () => d(jn.add),
          oncancel: () => d(jn.drop),
          get error() {
            return n(b);
          }
        });
      }
    }, y = (_) => {
      var b = yv(), k = Je(b);
      au(k, {});
      var S = w(k, 2), A = g(S);
      {
        var C = (L) => {
          var T = _v(), q = g(T);
          Y(() => H(q, n(a) || "Loading…")), M(L, T);
        }, I = (L) => {
          var T = wv();
          M(L, T);
        }, D = (L) => {
          {
            let T = /* @__PURE__ */ j(() => n(a) || n(r).error);
            lv(L, {
              onscan: (q) => d(() => jn.scan(q)),
              get error() {
                return n(T);
              }
            });
          }
        }, U = (L) => {
          lh(L, {
            get batch() {
              return n(l);
            },
            onread: u
          });
        }, O = (L) => {
          {
            let T = /* @__PURE__ */ j(() => n(i) === "start" ? null : n(l)), q = /* @__PURE__ */ j(() => n(a) || n(r).error);
            bv(L, {
              get batch() {
                return n(T);
              },
              get running() {
                return n(r).running;
              },
              get error() {
                return n(q);
              },
              onstop: () => d(jn.stop),
              oncontinue: () => d(() => n(i) === "adding" ? jn.add() : jn.scan()),
              oncancel: () => d(jn.drop)
            });
          }
        };
        ae(A, (L) => {
          n(r) === null ? L(C) : n(r).ready ? n(i) === "start" && n(r).running !== "scan" ? L(D, 2) : n(i) === "done" && !n(r).running ? L(U, 3) : L(O, -1) : L(I, 1);
        });
      }
      M(_, b);
    };
    ae(h, (_) => {
      n(i) === "review" && !n(r).running ? _(v) : _(y, -1);
    });
  }
  M(e, f), Tt();
}
class kv {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, r) {
    this.#e = t, this.#n = vc(r);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const Sv = /\(.+\)/, Mv = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class Ev extends kv {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, r) {
    let a = Sv.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => Mv.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(a);
    super(
      () => s.matches,
      (o) => Kd(s, "change", o)
    );
  }
}
const La = "G:\\photos", di = [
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
function su(e) {
  const t = Math.max(e.lastIndexOf("\\"), e.lastIndexOf("/"));
  if (t <= 0) return "";
  const r = e.slice(0, t), a = La.toLowerCase();
  return r.toLowerCase().startsWith(a + "\\") ? r : "";
}
function Ll(e, t) {
  const r = t.toLowerCase();
  return e.some((a) => r === a || r.startsWith(a + "\\"));
}
function Tv(e) {
  return e ? e.op === "is null" ? `${e.column} is null` : `${e.column} ${e.op} ${JSON.stringify(e.value)}` : "everything still kept";
}
const fi = { width: "wide", height: "tall", long_edge: "on the long side" };
function oo(e) {
  const { column: t, op: r, value: a } = e;
  if (t in fi)
    return r === "is null" ? "Files with no known size" : `Images ${r === "<=" ? `${a} px or less` : r === ">" ? `over ${a} px` : `${a} px`} ${fi[t]}`;
  if (r === "is null") return "Files of unknown kind";
  const s = Array.isArray(a) ? a.join(", ") : a;
  return t === "dir_segment" ? `Every folder named “${a}”` : t === "dir_under" ? `Everything in ${a}` : t === "ext" ? a === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${a}` : Number(a) ? "Files with camera info" : "Files without camera info";
}
function Av(e, t) {
  return typeof e == "string" && typeof t == "string" ? e.toLowerCase() === t.toLowerCase() : e === t;
}
function ou(e, t) {
  if (!t) return null;
  const r = e.find(
    (a) => a.term && a.term.column === t.column && a.term.op === t.op && Av(a.term.value, t.value)
  );
  return r ? r.decision : null;
}
const js = (e, t = Mt, r = Mt, a = Mt, s = Mt) => {
  var o = Rv(), l = g(o), i = g(l), c = w(l, 2), d = g(c), u = g(d), f = w(d, 2), h = g(f);
  Y(
    (v, y) => {
      qe(l, 1, _o(t()), "svelte-1vgp6n7"), H(i, r()), H(u, v), H(h, y);
    },
    [
      () => a() === void 0 ? "…" : _t(a()),
      () => a() === void 0 ? "" : Nn(s())
    ]
  ), M(e, o);
};
var Rv = /* @__PURE__ */ z('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), Pv = /* @__PURE__ */ z('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function zv(e, t) {
  Et(t, !0);
  let r = ne(t, "counts", 3, null), a = ne(t, "files", 3, null), s = ne(t, "filesAt", 3, null), o = ne(t, "stale", 3, !1), l = ne(t, "busy", 3, !1);
  const i = /* @__PURE__ */ j(() => a() === "loading");
  var c = Pv(), d = g(c);
  let u;
  var f = w(g(d), 2), h = g(f);
  js(h, () => "keep", () => "Kept", () => r()?.kept_paths, () => r()?.kept_bytes);
  var v = w(h, 2);
  js(v, () => "drop", () => "Excluded", () => r()?.excluded_paths, () => r()?.excluded_bytes);
  var y = w(d, 2), _ = w(g(y), 2), b = g(_);
  let k;
  var S = g(b);
  js(S, () => "keep", () => "Kept", () => a()?.kept_files, () => a()?.kept_bytes);
  var A = w(S, 2);
  js(A, () => "drop", () => "Excluded", () => a()?.excluded_files, () => a()?.excluded_bytes);
  var C = w(b, 2), I = g(C), D = w(_, 2);
  let U;
  var O = g(D);
  {
    var L = (Z) => {
      var J = on("This can take half a minute.");
      M(Z, J);
    }, T = (Z) => {
      var J = on("Rules changed since this count. Recounting can take half a minute.");
      M(Z, J);
    }, q = (Z) => {
      var J = on();
      Y(() => H(J, `Saved rules only, counted at ${s() ?? ""}.`)), M(Z, J);
    }, B = (Z) => {
      var J = on("Not counted yet.");
      M(Z, J);
    };
    ae(O, (Z) => {
      n(i) ? Z(L) : o() ? Z(T, 1) : a() ? Z(q, 2) : Z(B, -1);
    });
  }
  Y(() => {
    u = qe(d, 1, "svelte-1vgp6n7", null, u, { busy: l() }), k = qe(b, 1, "svelte-1vgp6n7", null, k, { outdated: o() || n(i) }), C.disabled = n(i), H(I, n(i) ? "Counting…" : "Recount"), U = qe(D, 1, "svelte-1vgp6n7", null, U, { stale: o() });
  }), te("click", C, function(...Z) {
    t.onfiles?.apply(this, Z);
  }), M(e, c), Tt();
}
Ot(["click"]);
function lu(e, t) {
  const r = ({ options: a }) => a.length > 1 || a.length === 1 && a[0].count < e.total;
  return (e?.dimensions ?? []).filter(
    (a) => r(a) || t[a.name]?.length
  );
}
function Cv(e, t, r) {
  const a = t[e.name] ?? [];
  return e.one && !a.length ? r === e.options[0]?.value : a.includes(r);
}
function Ov(e, t, r) {
  if (e.one) return r === e.options[0].value ? [] : [r];
  const a = t[e.name] ?? [];
  return a.includes(r) ? a.filter((s) => s !== r) : [...a, r];
}
function iu(e, t) {
  return e.flatMap(
    (r) => (t[r.name] ?? []).map((a) => ({
      dimension: r.name,
      value: a,
      title: r.title,
      label: r.options.find((s) => s.value === a)?.label ?? String(a)
    }))
  );
}
let hi = "";
var Lv = /* @__PURE__ */ z('<span class="badge"> </span>'), Nv = /* @__PURE__ */ z('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), Iv = /* @__PURE__ */ z('<button class="link">Clear</button>'), Dv = /* @__PURE__ */ z('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), Fv = /* @__PURE__ */ z('<span class="n"> </span>'), jv = /* @__PURE__ */ z('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), Bv = /* @__PURE__ */ z('<p class="quiet svelte-19tg5h7"> </p>'), qv = /* @__PURE__ */ z('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), Hv = /* @__PURE__ */ z('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function cu(e, t) {
  Et(t, !0);
  let r = ne(t, "dimensions", 19, () => []), a = ne(t, "filters", 19, () => ({})), s = ne(t, "onfilter", 3, () => {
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
  }, i = (C) => {
    const [I, D] = [
      l[r()[C - 1]?.name],
      l[r()[C].name]
    ];
    return I !== void 0 && D !== void 0 && I !== D;
  };
  let c = /* @__PURE__ */ le(Pt(hi)), d = /* @__PURE__ */ le("");
  const u = (C) => a()[C] ?? [], f = /* @__PURE__ */ j(() => r().find((C) => C.name === n(c)) ?? r().find((C) => u(C.name).length > 0) ?? r().find(({ one: C, options: I }) => !C && I.length > 3) ?? // a list worth a look
  r()[0]), h = /* @__PURE__ */ j(() => n(d).trim().toLowerCase().split(/\s+/)), v = /* @__PURE__ */ j(() => (n(f)?.options ?? []).filter((C) => n(h).every((I) => C.label.toLowerCase().includes(I))));
  function y(C) {
    x(c, hi = C, !0), x(d, "");
  }
  function _(C) {
    C.key !== "Escape" || !n(d) || (C.preventDefault(), C.stopPropagation(), x(d, ""));
  }
  var b = Hv(), k = g(b);
  bt(k, 23, r, (C) => C.name, (C, I, D, U) => {
    const O = /* @__PURE__ */ j(() => u(n(I).name).length);
    var L = Nv();
    let T;
    var q = g(L), B = g(q), Z = w(q, 2);
    {
      var J = (we) => {
        var re = Lv(), ie = g(re);
        Y(() => H(ie, n(O))), M(we, re);
      };
      ae(Z, (we) => {
        n(O) && we(J);
      });
    }
    Y(
      (we) => {
        T = qe(L, 1, "item kind svelte-19tg5h7", null, T, we), ce(L, "aria-selected", n(I) === n(f)), ce(L, "data-current", n(I) === n(f)), H(B, n(I).title);
      },
      [
        () => ({
          here: n(I) === n(f),
          starts: i(n(D))
        })
      ]
    ), te("click", L, () => y(n(I).name)), M(C, L);
  });
  var S = w(k, 2);
  {
    var A = (C) => {
      var I = qv(), D = g(I), U = g(D), O = g(U), L = w(U, 2);
      {
        var T = (we) => {
          var re = Iv();
          te("click", re, () => s()(n(f).name, [])), M(we, re);
        }, q = /* @__PURE__ */ j(() => u(n(f).name).length);
        ae(L, (we) => {
          n(q) && we(T);
        });
      }
      var B = w(D, 2);
      {
        var Z = (we) => {
          var re = Dv();
          Y(() => ce(re, "aria-label", `Search ${n(f).title ?? ""}`)), te("keydown", re, _), Uc(re, () => n(d), (ie) => x(d, ie)), M(we, re);
        };
        ae(B, (we) => {
          n(f).options.length > o && we(Z);
        });
      }
      var J = w(B, 2);
      bt(
        J,
        21,
        () => n(v),
        (we) => we.value,
        (we, re) => {
          const ie = /* @__PURE__ */ j(() => Cv(n(f), a(), n(re).value));
          var oe = jv();
          let he;
          var Ee = g(oe), se = w(Ee, 2), _e = g(se), Q = w(se, 2);
          {
            var ye = (me) => {
              var Se = Fv(), pe = g(Se);
              Y((Oe) => H(pe, Oe), [() => _t(n(re).count)]), M(me, Se);
            };
            ae(Q, (me) => {
              n(re).count !== null && me(ye);
            });
          }
          Y(() => {
            he = qe(oe, 1, "item", null, he, { on: n(ie) }), ce(oe, "role", n(f).one ? "radio" : "checkbox"), ce(oe, "aria-checked", n(ie)), ce(oe, "title", n(re).label), qe(Ee, 1, _o(n(f).one ? "tickmark" : "box")), H(_e, n(re).label);
          }), te("click", oe, () => s()(n(f).name, Ov(n(f), a(), n(re).value))), M(we, oe);
        },
        (we) => {
          var re = Bv(), ie = g(re);
          Y((oe) => H(ie, oe), [
            () => n(d) ? `Nothing matches “${n(d).trim()}”` : "Nothing here"
          ]), M(we, re);
        }
      ), Y(() => {
        ce(I, "aria-label", n(f).title), H(O, n(f).title), ce(J, "role", n(f).one ? "radiogroup" : null), ce(J, "aria-label", n(f).one ? n(f).title : null);
      }), M(C, I);
    };
    ae(S, (C) => {
      n(f) && C(A);
    });
  }
  M(e, b), Tt();
}
Ot(["click", "keydown"]);
const uu = "photolib.mix";
function Yv(e, t) {
  return e[t.name] ?? t.start;
}
function Uv(e, t, r) {
  const { [t.name]: a, ...s } = e;
  return r === t.start ? s : { ...s, [t.name]: r };
}
function du(e) {
  return Object.keys(e).length > 0;
}
function Kv(e, t) {
  const r = new Set(t.flatMap((a) => a.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(e).filter(([a]) => r.has(a)));
}
function Wv(e) {
  const t = Object.keys(e).sort().map((r) => `${r}:${e[r]}`);
  return t.length ? t.join(",") : void 0;
}
function Gv(e, t = Math.random) {
  const r = e.filter((s) => s.style), a = {};
  for (const s of e)
    s.name === "insta" && (a.insta = 0), s.name === "quality" && (a.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && r.length; s--) {
    const [o] = r.splice(Math.floor(t() * r.length), 1);
    a[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return a;
}
function Xv() {
  try {
    const e = JSON.parse(localStorage.getItem(uu) ?? "{}"), t = Object.entries(e ?? {}).filter(([, r]) => Number.isInteger(r));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function Vv(e) {
  try {
    localStorage.setItem(uu, JSON.stringify(e));
  } catch {
  }
  return e;
}
var Zv = /* @__PURE__ */ z('<button class="link">Reset</button>'), Jv = /* @__PURE__ */ z('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), Qv = /* @__PURE__ */ z('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), $v = /* @__PURE__ */ z('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function fu(e, t) {
  Et(t, !0);
  let r = ne(t, "groups", 19, () => []), a = ne(t, "mix", 19, () => ({})), s = ne(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ le(Pt({ ...a() }));
  const l = Wc((k) => s()(k), 220);
  _f(() => l.now(Hl(n(o))));
  const i = /* @__PURE__ */ j(() => r().flatMap((k) => k.sliders));
  function c(k, S) {
    x(o, Uv(n(o), k, S), !0), l(Hl(n(o)));
  }
  function d(k) {
    x(o, k, !0), l.now(k);
  }
  var u = $v(), f = g(u), h = w(g(f), 2), v = w(h, 2);
  {
    var y = (k) => {
      var S = Zv();
      te("click", S, () => d({})), M(k, S);
    }, _ = /* @__PURE__ */ j(() => du(n(o)));
    ae(v, (k) => {
      n(_) && k(y);
    });
  }
  var b = w(f, 2);
  bt(b, 21, r, (k) => k.title, (k, S) => {
    var A = Qv(), C = g(A), I = g(C), D = w(C, 2);
    bt(D, 17, () => n(S).sliders, (U) => U.name, (U, O) => {
      const L = /* @__PURE__ */ j(() => Yv(n(o), n(O)));
      var T = Jv();
      let q;
      var B = g(T), Z = g(B), J = w(B, 2);
      let we;
      var re = g(J);
      Y(
        (ie) => {
          ce(T, "title", n(O).about), q = qe(T, 1, "svelte-1t49skv", null, q, { moved: n(O).name in n(o) }), H(Z, n(O).label), we = Nt(J, "", we, { "--at": (n(L) + 100) / 200 }), wr(re, n(L)), ce(re, "aria-label", n(O).label), ce(re, "aria-valuetext", ie);
        },
        [
          () => n(L) === 0 ? "Not counted" : `${Math.abs(n(L))}% ${n(L) < 0 ? "less" : "more"}`
        ]
      ), te("input", re, (ie) => c(n(O), ie.currentTarget.valueAsNumber)), te("dblclick", re, () => c(n(O), n(O).start)), M(U, T);
    }), Y(() => H(I, n(S).title)), M(k, A);
  }), te("click", h, () => d(Gv(n(i)))), M(e, u), Tt();
}
Ot(["click", "input", "dblclick"]);
var eg = /* @__PURE__ */ z('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function as(e, t) {
  Et(t, !0);
  let r = ne(t, "left", 3, 0), a = /* @__PURE__ */ le(null);
  mn(() => {
    const i = n(a).querySelector('[data-item][data-current="true"]') ?? n(a).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = eg();
  let o;
  var l = g(s);
  Ss(l, () => t.children), wn(s, (i) => x(a, i), () => n(a)), en(s, (i) => tn?.(i)), Y(() => {
    ce(s, "aria-label", t.label), o = Nt(s, "", o, { left: `${r() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), te("keydown", s, function(...i) {
    zl?.apply(this, i);
  }), er(1, s, () => ao, () => ({ duration: 180 })), er(2, s, () => ao, () => ({ duration: 110 })), M(e, s), Tt();
}
Ot(["keydown"]);
var tg = /* @__PURE__ */ z('<button role="radio" data-item=""> </button>'), ng = /* @__PURE__ */ z('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), rg = /* @__PURE__ */ z('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), ag = /* @__PURE__ */ z("<!> <!>", 1), sg = /* @__PURE__ */ z('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), og = /* @__PURE__ */ z('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function hu(e, t) {
  Et(t, !0);
  let r = ne(t, "offered", 3, null), a = ne(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ne(t, "none", 3, !1), o = ne(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ j(() => r()?.levels ?? []), i = /* @__PURE__ */ j(() => t.stacking.level ?? r()?.default);
  let c = /* @__PURE__ */ le(null);
  function d(A) {
    const C = { ...t.stacking, ...A };
    a().photos > 0 ? x(c, C, !0) : o()(C);
  }
  function u(A) {
    A !== n(i) && d({ level: A === r().default ? null : A });
  }
  var f = og(), h = g(f), v = w(g(h), 2);
  let y;
  var _ = w(h, 2);
  {
    var b = (A) => {
      var C = ag(), I = Je(C);
      {
        var D = (L) => {
          var T = ng(), q = w(g(T), 2);
          bt(q, 21, () => n(l), (J) => J.value, (J, we) => {
            var re = tg();
            let ie;
            var oe = g(re);
            Y(() => {
              ie = qe(re, 1, "segment", null, ie, { on: n(we).value === n(i) }), ce(re, "aria-checked", n(we).value === n(i)), H(oe, n(we).label);
            }), te("click", re, () => u(n(we).value)), M(J, re);
          });
          var B = w(q, 2), Z = g(B);
          Y((J) => H(Z, J), [
            () => n(l).find((J) => J.value === n(i))?.hint ?? ""
          ]), M(L, T);
        };
        ae(I, (L) => {
          n(l).length && L(D);
        });
      }
      var U = w(I, 2);
      {
        var O = (L) => {
          var T = rg();
          M(L, T);
        };
        ae(U, (L) => {
          s() && L(O);
        });
      }
      M(A, C);
    };
    ae(_, (A) => {
      t.stacking.on && A(b);
    });
  }
  var k = w(_, 2);
  {
    var S = (A) => {
      var C = sg(), I = g(C), D = g(I), U = w(I, 2), O = g(U), L = w(O, 2);
      Y(
        (T) => H(D, `This clears your selection of ${T ?? ""}
        ${a().photos === 1 ? "photo" : "photos"}.`),
        [() => _t(a().photos)]
      ), te("click", O, () => x(c, null)), te("click", L, () => {
        const T = n(c);
        x(c, null), o()(T);
      }), M(A, C);
    };
    ae(k, (A) => {
      n(c) && A(S);
    });
  }
  Y(() => {
    ce(h, "aria-checked", t.stacking.on), y = qe(v, 1, "switch", null, y, { on: t.stacking.on });
  }), te("click", h, () => d({ on: !t.stacking.on })), M(e, f), Tt();
}
Ot(["click"]);
const $t = 4, ja = 220, vu = 380, lo = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, vi = 384, lg = 0.9;
function ig(e, t, r, a) {
  return e.w && e.h && Math.max(e.w, e.h) <= vi ? !1 : Math.max(t, r) * a >= vi * lg;
}
const cg = 3;
function gu(e, t) {
  const r = (t.m?.length ?? 1) - 1;
  return (lo[e]?.steps.slice(0, Math.max(0, r)) ?? []).reduce((s, o) => s + o, 0);
}
function xo(e) {
  return !e.w || !e.h || e.w <= 0 || e.h <= 0 ? 1 : Math.min(Math.max(e.w / e.h, 0.2), 5);
}
const Nl = 28, fl = 34, ug = 24, io = 28, pu = 14, gi = 6, dg = 2, fg = 0.375, hg = 0.95, vg = 2e-3, gg = 0.01, pg = 0.12, mg = 960, bg = 0.02, _g = 800, wg = 640, yg = 1.5, xg = 3, Il = 8;
function xr(e, t, r) {
  let a = e[t].d ?? "";
  for (let s = t + 1; r && s <= t + Il && s < e.length; s++) {
    const o = e[s].d ?? "";
    (r === "newest" ? o > a : o < a) && (a = o);
  }
  return a || null;
}
const pi = 2 ** 20;
function kg(e, t, r, a, s, o) {
  const l = new Float64Array(e.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length);
  let d = s && t > 0 ? xr(e, t - 1, s) : void 0;
  for (let f = t; f < e.length; f++) {
    const h = Math.round(xo(e[f]) * pi) / pi, v = s ? xr(e, f, s) : d;
    l[f - t + 1] = l[f - t] + h, i[f - t + 1] = i[f - t] + h * gu(a, e[f]), c[f - t + 1] = c[f - t] + (v === d ? 0 : 1), d = v;
  }
  const u = (f, h) => c[h - t] - c[f - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (f, h) => l[h - t] - l[f - t],
    /** How many days start from `a` up to `b`. */
    started: u,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (f) => u(f, f + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(f, h) {
      const v = u(f + 1, h), y = o ? (io + $t) * u(f, h) + pu * v : (Nl - $t) * v;
      return (r - $t * (h - f - 1) - y + i[h - t] - i[f - t]) / (l[h - t] - l[f - t]);
    }
  };
}
function Sg(e, t, r, a, s, { fill: o, starts: l, started: i }) {
  const c = t - e, d = new Uint8Array(c);
  for (let _ = e, b; _ < t; _ = b) {
    for (b = _ + 1; b < t && !l(b); ) b++;
    (s || !l(_) || o(_, b) < r * hg) && d.fill(1, _ - e, b - e);
  }
  const u = (_) => _ === e || _ === t || l(_) || d[_ - e] === 1, f = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), v = new Uint8Array(c + 1);
  f[0] = 0;
  for (let _ = e + 1; _ <= t; _++) {
    if (!u(_)) continue;
    const b = _ === t ? a : l(_), k = d[_ - 1 - e];
    for (let S = _ - 1; S >= e && !(d[S - e] !== k || k && !s && i(S + 1, _)); S--) {
      if (!u(S)) continue;
      const A = o(S, _);
      let C = Math.log(A / r) ** 2;
      if (A < r && C >= f[_ - e]) break;
      let I = 0;
      if (A > r) {
        const U = vg + (b ? gg : pg) * (1 - r / A);
        _ === t && !a ? C = 0 : !s && U < C && ([C, I] = [U, 1]);
      }
      s && !l(S) && i(S + 1, _) && (C += bg);
      const D = f[S - e] + C;
      D < f[_ - e] && (f[_ - e] = D, h[_ - e] = S, v[_ - e] = I);
    }
  }
  const y = [];
  for (let _ = t; _ > e; _ = y[0].from) {
    const b = h[_ - e];
    y.unshift({ from: b, to: _, height: o(b, _), short: v[_ - e] === 1 });
  }
  return y;
}
function Mg(e, t, r, a, s, o, l, i, c) {
  const d = a || !l ? e.length : e.length - Il, u = kg(e, t, r, o, l, i), f = r <= wg && c >= vu, h = f ? r * yg : c / (1 + fg * c / r), v = f ? r * xg : _g, y = r <= mg;
  let _ = t, b = t;
  for (; _ < d; ) {
    for (; b < d && u.wide(_, b) * h < r * gi; ) b++;
    const k = u.wide(_, b) * h < r * gi;
    if (k && !a) break;
    const S = Sg(_, b, h, k, y, u);
    k || (S.length = Math.max(1, S.length - dg));
    for (const A of S) {
      const C = A.short || A.height > v;
      s(A.from, A.to, Math.round(C ? h : A.height), C), _ = A.to;
    }
  }
  return _;
}
function Xs(e, t, r, a, s, o, l = null, i = !1, c = ja) {
  const d = e[e.length - 1];
  let u = d ? d.top + d.height + $t : 0;
  return Mg(t, r, a, s, (h, v, y, _ = !1) => {
    const b = [];
    for (let S = h; l && S < v; S++) {
      const A = xr(t, S, l), C = S > 0 ? xr(t, S - 1, l) : void 0;
      A !== C && b.push({ at: S, day: A, month: C === void 0 || A?.slice(0, 7) !== C?.slice(0, 7) });
    }
    const k = b.length && !i ? fl + (h > 0 ? ug : 0) : 0;
    e.push({ top: u + k, height: y, from: h, to: v, lead: k, loose: _, days: b, beside: i }), u += k + y + $t;
  }, o, l, i, c);
}
function Mr(e, t, r, a) {
  const s = [];
  let o = 0;
  for (let l = e.from; l < e.to; l++) {
    e.days?.some((u) => u.at === l) && (e.beside ? o += io + $t + (l > e.from ? pu : 0) : l > e.from && (o += Nl - $t));
    const i = gu(a, t[l]), c = Math.round(xo(t[l]) * (e.height - i)), d = l === e.to - 1 && !e.loose && o + c > r * 0.8 ? r - o : c;
    s.push({ index: l, x: o, w: d, dy: i }), o += d + $t;
  }
  return s;
}
function Do(e, t, r, a) {
  if (!e.days.length) return [];
  const s = Mr(e, t, r, a);
  return e.beside ? e.days.map((o, l) => {
    const i = s[o.at - e.from].x - $t - io;
    return { ...o, beside: !0, leads: l === 0, x: i, w: io, top: e.top, height: e.height };
  }) : e.days.map((o, l) => {
    const i = s[o.at - e.from], c = e.days[l + 1], d = c ? s[c.at - e.from].x - Nl / 2 : r;
    return { ...o, x: i.x, w: d - i.x, top: e.top - fl, height: fl };
  });
}
function Eg(e, t) {
  const r = (e.m ?? []).filter((a) => a.id !== e.id);
  return r.length <= t ? r : Array.from({ length: t }, (a, s) => r[Math.floor((s + 0.5) * r.length / t)]);
}
function hl(e, t) {
  return lo[e] ? Eg(t, lo[e].steps.length) : [];
}
function Dl(e, t, r, a) {
  const { steps: s, lean: o } = lo[e], l = Math.min(o, r * 0.1 / s.reduce((c, d) => c + d, 0));
  let i = 0;
  return s.slice(0, t).map((c, d) => {
    i += c;
    const u = 1 - 2 * i * l / r, f = (h) => ({ y: -h - a * (1 - u) / 2, s: u });
    return { rest: f(i), open: f(i + cg * (d + 1) / t) };
  });
}
function Fo(e, t, r, a, s) {
  const o = bn(e, a.top, a.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = e[i];
    if (!(c.top > a.bottom || c.top + c.height < a.top))
      for (const d of Mr(c, t, r, s))
        c.top + d.dy > a.bottom || d.x <= a.right && d.x + d.w >= a.left && l.push(d.index);
  }
  return l;
}
function bn(e, t, r) {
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
const Na = [95, 125, 165, ja, 290, vu], Fl = Na.flatMap((e, t) => t ? [Math.round(Math.sqrt(Na[t - 1] * e)), e] : [e]);
function Ta(e) {
  const t = (r) => Math.abs(Math.log(r / e));
  return Fl.reduce((r, a) => t(a) < t(r) ? a : r);
}
const ms = Na[0], jl = Na[Na.length - 1], mu = "photos.zoom";
function vs(e, t, r = Na) {
  const a = Ta(e);
  return (t > 0 ? r.find((s) => s > a) : r.filter((s) => s < a).at(-1)) ?? null;
}
function bu(e) {
  return 100 * Math.log(e / ms) / Math.log(jl / ms);
}
function _u(e) {
  return Math.round(ms * (jl / ms) ** (e / 100));
}
function Tg() {
  const e = Number(localStorage.getItem(mu));
  return e >= ms && e <= jl ? e : ja;
}
function Ag(e) {
  return localStorage.setItem(mu, String(e)), e;
}
var Rg = /* @__PURE__ */ z('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Pg = /* @__PURE__ */ z('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function mi(e, t) {
  Et(t, !0);
  const r = (f, h = Mt, v = Mt, y = Mt, _ = Mt, b = Mt, k = Mt, S = Mt, A = Mt) => {
    const C = /* @__PURE__ */ j(() => vs(t.size, h()));
    var I = Rg(), D = g(I), U = g(D);
    Y(() => {
      ce(I, "title", y()), ce(I, "aria-label", v()), ce(I, "aria-disabled", n(C) === null), ce(U, "x", _()), ce(U, "y", b()), ce(U, "width", k()), ce(U, "height", S()), ce(U, "rx", A());
    }), te("click", I, () => n(C) !== null && t.onzoom(n(C))), M(f, I);
  }, a = /* @__PURE__ */ j(() => bu(t.size));
  function s(f) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[f.key];
    if (!h) return;
    f.preventDefault();
    const v = vs(t.size, h, Fl);
    v !== null && t.onzoom(v);
  }
  var o = Pg(), l = g(o);
  r(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = w(l, 2);
  let c;
  var d = w(g(i), 6), u = w(i, 2);
  r(u, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), Y(
    (f) => {
      c = Nt(i, "", c, { "--at": n(a) / 100 }), ce(d, "aria-valuetext", `${f ?? ""} pixels tall`), wr(d, n(a));
    },
    [() => Ta(t.size)]
  ), te("keydown", d, s), te("input", d, (f) => t.onzoom(_u(f.currentTarget.valueAsNumber))), M(e, o), Tt();
}
Ot(["click", "keydown", "input"]);
var zg = /* @__PURE__ */ z('<span class="badge"> </span>'), Cg = /* @__PURE__ */ z("Filters<!>", 1), Og = /* @__PURE__ */ z('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Lg = /* @__PURE__ */ z('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Ng = /* @__PURE__ */ z('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Ig = /* @__PURE__ */ z('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Dg = /* @__PURE__ */ z('<button class="link svelte-zne36e">Clear all</button>'), Fg = /* @__PURE__ */ z("<div><!> <!></div>"), jg = /* @__PURE__ */ z('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Bg = /* @__PURE__ */ z('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), qg = /* @__PURE__ */ z('<button role="radio" data-item=""> </button>'), Hg = /* @__PURE__ */ z('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Yg = /* @__PURE__ */ z('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Ug = /* @__PURE__ */ z('<button class="item" data-item=""><span class="name">Sign out</span></button>'), Kg = /* @__PURE__ */ z('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">Triage</span></button>', 1), Wg = /* @__PURE__ */ z('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Gg = /* @__PURE__ */ z('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Xg = /* @__PURE__ */ z('<button class="menu go">Stack these</button>'), Vg = /* @__PURE__ */ z('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Zg = /* @__PURE__ */ z('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Jg = /* @__PURE__ */ z('<div class="glass foot lifts selected svelte-zne36e"><!></div>'), Qg = /* @__PURE__ */ z('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function $g(e, t) {
  Et(t, !0);
  const r = (K, de = Mt, Fe) => {
    let Ve = /* @__PURE__ */ ws(() => ml(Fe?.(), !1));
    var Ge = Og();
    let Pe;
    var je = g(Ge);
    {
      var He = (lt) => {
        var vt = on();
        Y(() => H(vt, n(me))), M(lt, vt);
      }, Be = (lt) => {
        var vt = on("Style");
        M(lt, vt);
      }, st = (lt) => {
        var vt = Cg(), At = w(Je(vt));
        {
          var Rt = (It) => {
            var Wt = zg(), fe = g(Wt);
            Y(() => H(fe, n(Se))), M(It, Wt);
          };
          ae(At, (It) => {
            n(Se) && It(Rt);
          });
        }
        M(lt, vt);
      }, gt = (lt) => {
        var vt = on();
        Y(() => H(vt, i().on ? "Stacks" : "Stacks off")), M(lt, vt);
      };
      ae(je, (lt) => {
        de() === "sort" ? lt(He) : de() === "mix" ? lt(Be, 1) : de() === "filters" ? lt(st, 2) : lt(gt, -1);
      });
    }
    Y(() => {
      Pe = qe(Ge, 1, "menu svelte-zne36e", null, Pe, { open: n(ie) === de(), on: n(Ve) }), ce(Ge, "aria-expanded", n(ie) === de());
    }), te("click", Ge, (lt) => Ze(de(), lt)), M(K, Ge);
  };
  let a = ne(t, "facets", 3, null), s = ne(t, "filters", 19, () => ({})), o = ne(t, "sort", 3, "newest"), l = ne(t, "dates", 3, null), i = ne(t, "stacking", 19, () => ({ on: !1, level: null })), c = ne(t, "total", 3, null), d = ne(t, "tiles", 3, null), u = ne(t, "stacked", 3, null), f = ne(t, "loading", 3, !1), h = ne(t, "day", 3, null), v = ne(t, "selecting", 3, !1), y = ne(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), _ = ne(t, "onfilter", 3, () => {
  }), b = ne(t, "onsort", 3, () => {
  }), k = ne(t, "mixes", 3, null), S = ne(t, "mix", 19, () => ({})), A = ne(t, "onmix", 3, () => {
  }), C = ne(t, "ondates", 3, () => {
  }), I = ne(t, "onstack", 3, () => {
  }), D = ne(t, "onzoom", 3, () => {
  }), U = ne(t, "onclear", 3, () => {
  }), O = ne(t, "onday", 3, () => {
  }), L = ne(t, "onleaveday", 3, () => {
  }), T = ne(t, "onselecting", 3, () => {
  }), q = ne(t, "oncopy", 3, () => {
  }), B = ne(t, "ondeselect", 3, () => {
  }), Z = ne(t, "onstackthese", 3, null), J = ne(t, "fixing", 3, !1), we = ne(t, "ontriage", 3, () => {
  }), re = ne(t, "onsignout", 3, null), ie = /* @__PURE__ */ le(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more"
  ), oe = /* @__PURE__ */ le(null), he = /* @__PURE__ */ le(0), Ee = /* @__PURE__ */ le(null);
  const se = /* @__PURE__ */ j(() => d() ?? c()), _e = /* @__PURE__ */ j(() => i().on ? u() ?? 0 : 0), Q = /* @__PURE__ */ j(() => lu(a(), s())), ye = /* @__PURE__ */ j(() => a()?.sorts ?? []), me = /* @__PURE__ */ j(() => n(ye).find((K) => K.value === o())?.label ?? o()), Se = /* @__PURE__ */ j(() => Object.values(s()).reduce((K, de) => K + de.length, 0)), pe = /* @__PURE__ */ j(() => iu(n(Q), s()));
  function Oe(K) {
    _()(K.dimension, s()[K.dimension].filter((de) => de !== K.value));
  }
  let Re = /* @__PURE__ */ le(!1);
  const xe = /* @__PURE__ */ j(() => n(ie) === "filters" ? n(Re) : n(pe).length > 0), Te = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, W = /* @__PURE__ */ j(() => Math.min(Te[n(ie)] ?? 0, n(he))), ze = /* @__PURE__ */ j(() => Math.max(0, Math.min((n(Ee)?.offsetLeft ?? 0) - 13, n(he) - n(W))));
  function Ze(K, de) {
    x(Ee, de.currentTarget, !0), x(Re, n(pe).length > 0), x(ie, n(ie) === K ? "" : K, !0);
  }
  function dt() {
    x(ie, ""), n(Ee)?.focus({ preventScroll: !0 });
  }
  function et(K) {
    K.key === "Escape" && n(ie) && dt();
  }
  function Ue(K) {
    n(ie) && !K.target.closest(".popover, [aria-haspopup]") && x(ie, "");
  }
  function tt(K) {
    n(ie) && !K.target.closest(".popover, [aria-haspopup]") && x(ie, "");
  }
  zt(() => {
    h()?.day, x(ie, "");
  }), mn(() => {
    const K = new ResizeObserver(([de]) => {
      const Fe = Math.round(de.borderBoxSize?.[0]?.blockSize ?? de.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Fe + "px");
    });
    return K.observe(n(oe)), () => {
      K.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var ot = Qg();
  Dt("keydown", sn, et), Dt("pointerdown", sn, Ue), Dt("focusin", sn, tt);
  var nt = Je(ot), ft = g(nt), kt = g(ft);
  let Le;
  var Ke = g(kt), $e = g(Ke), ut = g($e), Xe = w($e, 2), Ne = g(Xe), pt = w(Xe, 2);
  {
    var Ct = (K) => {
      var de = Lg(), Fe = w(Je(de), 2), Ve = g(Fe), Ge = w(Fe, 2), Pe = g(Ge);
      Y(
        (je) => {
          H(Ve, je), H(Pe, n(_e) === 1 ? "stack" : "stacks");
        },
        [() => _t(n(_e))]
      ), M(K, de);
    };
    ae(pt, (K) => {
      n(_e) && K(Ct);
    });
  }
  en(kt, (K) => tn?.(K));
  var Bt = w(ft, 2), V = g(Bt);
  let $;
  var ke = g(V);
  {
    var De = (K) => {
      var de = Ng(), Fe = Je(de), Ve = g(Fe), Ge = w(Fe, 2), Pe = g(Ge), je = w(Pe, 2), He = g(je), Be = w(je, 2), st = w(Ge, 2), gt = g(st);
      r(gt, () => "stacks", () => !i().on);
      var lt = w(gt, 2);
      mi(lt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return D();
        }
      });
      var vt = w(lt, 2);
      dl(vt, {}), Y(
        (At, Rt, It) => {
          ce(Pe, "title", At), Pe.disabled = !h().previous, H(He, Rt), ce(Be, "title", It), Be.disabled = !h().next;
        },
        [
          () => h().previous ? Sr(h().previous) : "No earlier photos",
          () => Sr(h().day),
          () => h().next ? Sr(h().next) : "No later photos"
        ]
      ), te("click", Ve, () => L()()), te("click", Pe, () => O()(h().previous)), te("click", Be, () => O()(h().next)), M(K, de);
    }, Qe = (K) => {
      var de = jg(), Fe = Je(de), Ve = g(Fe);
      r(Ve, () => "sort");
      var Ge = w(Ve, 2);
      {
        var Pe = (fe) => {
          {
            let Ie = /* @__PURE__ */ j(() => du(S()));
            r(fe, () => "mix", () => n(Ie));
          }
        };
        ae(Ge, (fe) => {
          k() && fe(Pe);
        });
      }
      var je = w(Ge, 2);
      r(je, () => "filters", () => n(Se) > 0);
      var He = w(je, 2);
      r(He, () => "stacks", () => !i().on);
      var Be = w(He, 2);
      let st;
      var gt = w(Be, 2);
      {
        var lt = (fe) => {
          var Ie = Fg();
          let Ye;
          var xt = g(Ie);
          bt(xt, 17, () => n(pe), (Lt) => Lt.dimension + " " + Lt.value, (Lt, qt) => {
            var zn = Ig(), tr = g(zn), fr = g(tr);
            Y(() => {
              ce(zn, "title", `${n(qt).title ?? ""}: ${n(qt).label ?? ""}`), ce(zn, "aria-label", `Remove ${n(qt).title ?? ""}: ${n(qt).label ?? ""}`), H(fr, n(qt).label);
            }), te("click", zn, () => Oe(n(qt))), M(Lt, zn);
          });
          var Ut = w(xt, 2);
          {
            var Gt = (Lt) => {
              var qt = Dg();
              te("click", qt, () => U()()), M(Lt, qt);
            };
            ae(Ut, (Lt) => {
              n(pe).length > 1 && Lt(Gt);
            });
          }
          Y(() => Ye = qe(Ie, 1, "chips svelte-zne36e", null, Ye, { waiting: !n(xe) })), M(fe, Ie);
        };
        ae(gt, (fe) => {
          (n(pe).length || n(xe)) && fe(lt);
        });
      }
      var vt = w(Fe, 2), At = g(vt);
      mi(At, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return D();
        }
      });
      var Rt = w(At, 2);
      dl(Rt, {});
      var It = w(Rt, 2);
      let Wt;
      Y(() => {
        st = qe(Be, 1, "menu svelte-zne36e", null, st, { on: v() }), ce(Be, "aria-checked", v()), Wt = qe(It, 1, "menu round svelte-zne36e", null, Wt, { open: n(ie) === "more" }), ce(It, "aria-expanded", n(ie) === "more");
      }), te("click", Be, () => T()(!v())), te("click", It, (fe) => Ze("more", fe)), M(K, de);
    };
    ae(ke, (K) => {
      h() ? K(De) : K(Qe, -1);
    });
  }
  en(V, (K) => tn?.(K));
  var at = w(V, 2);
  {
    var We = (K) => {
      as(K, {
        label: "Sort",
        get left() {
          return n(ze);
        },
        get width() {
          return n(W);
        },
        children: (de, Fe) => {
          var Ve = Yg(), Ge = Je(Ve);
          bt(Ge, 23, () => n(ye), (He) => He.value, (He, Be, st) => {
            var gt = Bg();
            let lt;
            var vt = g(gt), At = g(vt);
            Y(() => {
              lt = qe(gt, 1, "item svelte-zne36e", null, lt, {
                pair: n(st) > 0 && n(st) % 2 === 0,
                on: n(Be).value === o()
              }), ce(gt, "aria-checked", n(Be).value === o()), ce(gt, "data-current", n(Be).value === o()), H(At, n(Be).label);
            }), te("click", gt, () => {
              b()(n(Be).value), dt();
            }), M(He, gt);
          });
          var Pe = w(Ge, 2);
          {
            var je = (He) => {
              var Be = Hg(), st = w(g(Be), 2);
              bt(st, 21, () => Al, (gt) => gt.value, (gt, lt) => {
                var vt = qg();
                let At;
                var Rt = g(vt);
                Y(() => {
                  At = qe(vt, 1, "segment", null, At, { on: n(lt).value === l() }), ce(vt, "aria-checked", n(lt).value === l()), H(Rt, n(lt).label);
                }), te("click", vt, () => C()(n(lt).value)), M(gt, vt);
              }), M(He, Be);
            };
            ae(Pe, (He) => {
              l() !== null && He(je);
            });
          }
          M(de, Ve);
        },
        $$slots: { default: !0 }
      });
    }, F = (K) => {
      as(K, {
        label: "Style",
        get left() {
          return n(ze);
        },
        get width() {
          return n(W);
        },
        children: (de, Fe) => {
          fu(de, {
            get groups() {
              return k();
            },
            get mix() {
              return S();
            },
            get onmix() {
              return A();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, ge = (K) => {
      as(K, {
        label: "Filters",
        get left() {
          return n(ze);
        },
        get width() {
          return n(W);
        },
        children: (de, Fe) => {
          cu(de, {
            get dimensions() {
              return n(Q);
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
    }, Ae = (K) => {
      as(K, {
        label: "Stacks",
        get left() {
          return n(ze);
        },
        get width() {
          return n(W);
        },
        children: (de, Fe) => {
          {
            let Ve = /* @__PURE__ */ j(() => a()?.stacking), Ge = /* @__PURE__ */ j(() => !f() && c() !== null && c() === d());
            hu(de, {
              get stacking() {
                return i();
              },
              get offered() {
                return n(Ve);
              },
              get selected() {
                return y();
              },
              get none() {
                return n(Ge);
              },
              get onstack() {
                return I();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, ee = (K) => {
      as(K, {
        label: "More",
        get left() {
          return n(ze);
        },
        get width() {
          return n(W);
        },
        children: (de, Fe) => {
          var Ve = Wg(), Ge = g(Ve);
          {
            var Pe = (He) => {
              var Be = Ug();
              te("click", Be, () => re()()), M(He, Be);
            }, je = (He) => {
              var Be = Kg(), st = Je(Be), gt = w(st, 2);
              te("click", st, () => location.assign("/add")), te("click", gt, () => we()()), M(He, Be);
            };
            ae(Ge, (He) => {
              re() ? He(Pe) : He(je, -1);
            });
          }
          M(de, Ve);
        },
        $$slots: { default: !0 }
      });
    };
    ae(at, (K) => {
      n(ie) === "sort" ? K(We) : n(ie) === "mix" && k() ? K(F, 1) : n(ie) === "filters" ? K(ge, 2) : n(ie) === "stacks" ? K(Ae, 3) : n(ie) === "more" && K(ee, 4);
    });
  }
  wn(nt, (K) => x(oe, K), () => n(oe));
  var ue = w(nt, 2);
  {
    var ve = (K) => {
      var de = Jg(), Fe = g(de);
      {
        var Ve = (Pe) => {
          var je = Vg(), He = Je(je), Be = g(He), st = g(Be), gt = w(Be, 2), lt = g(gt), vt = w(gt, 2);
          {
            var At = (Ie) => {
              var Ye = Gg(), xt = w(Je(Ye), 2), Ut = g(xt), Gt = w(xt, 2), Lt = g(Gt);
              Y(
                (qt) => {
                  H(Ut, qt), H(Lt, y().stacks === 1 ? "stack" : "stacks");
                },
                [() => _t(y().stacks)]
              ), M(Ie, Ye);
            };
            ae(vt, (Ie) => {
              y().stacks && Ie(At);
            });
          }
          var Rt = w(He, 2);
          {
            var It = (Ie) => {
              var Ye = Xg();
              Y(() => Ye.disabled = J()), te("click", Ye, () => Z()()), M(Ie, Ye);
            };
            ae(Rt, (Ie) => {
              Z() && Ie(It);
            });
          }
          var Wt = w(Rt, 2), fe = w(Wt, 2);
          Y(
            (Ie) => {
              H(st, Ie), H(lt, y().photos === 1 ? "photo" : "photos");
            },
            [() => _t(y().photos)]
          ), te("click", Wt, () => q()()), te("click", fe, () => B()()), M(Pe, je);
        }, Ge = (Pe) => {
          var je = Zg(), He = w(Je(je), 2);
          te("click", He, () => T()(!1)), M(Pe, je);
        };
        ae(Fe, (Pe) => {
          y().photos ? Pe(Ve) : Pe(Ge, -1);
        });
      }
      en(de, (Pe) => tn?.(Pe)), er(1, de, () => so, () => ({ duration: 180 })), er(2, de, () => so, () => ({ duration: 120 })), M(K, de);
    };
    ae(ue, (K) => {
      v() && !h() && K(ve);
    });
  }
  Y(
    (K) => {
      Le = qe(kt, 1, "glass lifts tally svelte-zne36e", null, Le, { paired: i().on, loading: f() }), ce(kt, "aria-busy", f()), H(ut, K), H(Ne, n(se) === 1 ? "photo" : "photos"), $ = qe(V, 1, "glass lifts bar svelte-zne36e", null, $, { chipped: n(xe) });
    },
    [() => n(se) === null ? "…" : _t(n(se))]
  ), qr(Bt, "clientWidth", (K) => x(he, K)), M(e, ot), Tt();
}
Ot(["click"]);
function ep(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function tp(e, { delay: t = 0, duration: r = 400, easing: a = ep, axis: s = "y" } = {}) {
  const o = getComputedStyle(e), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), d = s === "y" ? ["top", "bottom"] : ["left", "right"], u = d.map(
    (k) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${k[0].toUpperCase()}${k.slice(1)}`
    )
  ), f = parseFloat(o[`padding${u[0]}`]), h = parseFloat(o[`padding${u[1]}`]), v = parseFloat(o[`margin${u[0]}`]), y = parseFloat(o[`margin${u[1]}`]), _ = parseFloat(
    o[`border${u[0]}Width`]
  ), b = parseFloat(
    o[`border${u[1]}Width`]
  );
  return {
    delay: t,
    duration: r,
    easing: a,
    css: (k) => `overflow: hidden;opacity: ${Math.min(k * 20, 1) * l};${i}: ${k * c}px;padding-${d[0]}: ${k * f}px;padding-${d[1]}: ${k * h}px;margin-${d[0]}: ${k * v}px;margin-${d[1]}: ${k * y}px;border-${d[0]}-width: ${k * _}px;border-${d[1]}-width: ${k * b}px;min-${i}: 0`
  };
}
var np = /* @__PURE__ */ Pn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function bs(e, t) {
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
  var a = np(), s = g(a);
  Y(() => ce(s, "d", r[t.name])), M(e, a);
}
var rp = /* @__PURE__ */ z('<div role="dialog" tabindex="-1"><!></div>');
function ss(e, t) {
  Et(t, !0);
  let r = ne(t, "slim", 3, !1), a = /* @__PURE__ */ le(null);
  mn(() => n(a).focus({ preventScroll: !0 }));
  function s(c, { duration: d }) {
    const u = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: u ? 0 : d,
      css: (f) => {
        const h = (1 - f) ** 3;
        return `opacity: ${Math.min(1, f * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = rp();
  let l;
  var i = g(o);
  Ss(i, () => t.children), wn(o, (c) => x(a, c), () => n(a)), en(o, (c) => tn?.(c)), Y(() => {
    l = qe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: r() }), ce(o, "aria-label", t.label);
  }), te("keydown", o, function(...c) {
    zl?.apply(this, c);
  }), er(1, o, () => s, () => ({ duration: 240 })), er(2, o, () => s, () => ({ duration: 120 })), M(e, o), Tt();
}
Ot(["keydown"]);
var ap = /* @__PURE__ */ z('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function sp(e, t) {
  Et(t, !0);
  let r = /* @__PURE__ */ le(!1);
  const a = /* @__PURE__ */ j(() => bu(t.size) / 100);
  function s(_) {
    const b = vs(t.size, _);
    b !== null && t.onzoom(b);
  }
  function o(_) {
    const b = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[_.key];
    b && (_.preventDefault(), _.stopPropagation(), s(b));
  }
  var l = ap();
  let i, c;
  var d = g(l), u = g(d);
  bs(u, { name: "smaller" });
  var f = w(d, 2), h = w(g(f), 4), v = w(f, 2), y = g(v);
  bs(y, { name: "larger" }), Y(
    (_, b) => {
      i = qe(l, 1, "zoom svelte-ta6yz", null, i, { held: n(r) }), c = Nt(l, "", c, { "--at": n(a) }), d.disabled = _, ce(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), wr(h, n(a) * 100), v.disabled = b;
    },
    [
      () => vs(t.size, -1) === null,
      () => vs(t.size, 1) === null
    ]
  ), te("click", d, () => s(-1)), te("input", h, (_) => t.onzoom(_u(_.currentTarget.valueAsNumber))), te("keydown", h, o), te("pointerdown", h, () => x(r, !0)), te("pointerup", h, () => x(r, !1)), Dt("pointercancel", h, () => x(r, !1)), te("change", h, () => x(r, !1)), te("click", v, () => s(1)), M(e, l), Tt();
}
Ot([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const _a = (e, t = Mt, r = Mt, a = Mt, s) => {
  let o = /* @__PURE__ */ ws(() => ml(s?.(), !1));
  var l = ip(), i = g(l);
  bs(i, {
    get name() {
      return t();
    }
  }), Y(() => {
    ce(l, "aria-label", r()), l.disabled = n(o);
  }), te("click", l, function(...c) {
    a()?.apply(this, c);
  }), M(e, l);
}, bi = (e, t = Mt, r = Mt, a = Mt, s = Mt) => {
  var o = dp();
  bt(o, 21, r, (l) => l.value, (l, i) => {
    var c = up();
    let d;
    var u = g(c);
    Y(() => {
      d = qe(c, 1, "segment svelte-cmxzsd", null, d, { on: n(i).value === a() }), ce(c, "aria-checked", n(i).value === a()), H(u, n(i).label);
    }), te("click", c, () => s()(n(i).value)), M(l, c);
  }), Y(() => ce(o, "aria-label", t())), M(e, o);
};
var op = /* @__PURE__ */ z('<span class="badge svelte-cmxzsd"> </span>'), lp = /* @__PURE__ */ z('<button aria-haspopup="dialog"><!> <!></button>'), ip = /* @__PURE__ */ z('<button class="tool svelte-cmxzsd"><!></button>'), cp = /* @__PURE__ */ z("<!> <!> <!>", 1), up = /* @__PURE__ */ z('<button role="radio" data-item=""> </button>'), dp = /* @__PURE__ */ z('<div class="segments" role="radiogroup" data-row=""></div>'), fp = /* @__PURE__ */ z('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), hp = /* @__PURE__ */ z('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), vp = /* @__PURE__ */ z('<div class="chips svelte-cmxzsd"></div>'), gp = /* @__PURE__ */ z('<small class="svelte-cmxzsd"> </small>'), pp = /* @__PURE__ */ z('<strong class="svelte-cmxzsd"> </strong> <!>', 1), mp = /* @__PURE__ */ z('<strong class="svelte-cmxzsd">Tap photos</strong>'), bp = /* @__PURE__ */ z('<button class="word go svelte-cmxzsd">Stack</button>'), _p = /* @__PURE__ */ z('<button class="word svelte-cmxzsd">Copy ids</button> <!>', 1), wp = /* @__PURE__ */ z('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), yp = /* @__PURE__ */ z("<!> <!> <!> <!>", 1), xp = /* @__PURE__ */ z("<!> <!> <!> <!> <!>", 1), kp = /* @__PURE__ */ z('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), Sp = /* @__PURE__ */ z('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), Mp = /* @__PURE__ */ z('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Ep = /* @__PURE__ */ z('<section class="svelte-cmxzsd"><!></section>'), Tp = /* @__PURE__ */ z('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Ap = /* @__PURE__ */ z('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), Rp = /* @__PURE__ */ z('<div class="styles svelte-cmxzsd"><!></div>'), Pp = /* @__PURE__ */ z('<div class="stacks svelte-cmxzsd"><!></div>'), zp = /* @__PURE__ */ z('<header class="title svelte-cmxzsd"><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Cp(e, t) {
  Et(t, !0);
  const r = (ee, ue = Mt, ve = Mt, K = Mt, de) => {
    let Fe = /* @__PURE__ */ ws(() => ml(de?.(), 0));
    var Ve = lp();
    let Ge;
    var Pe = g(Ve);
    bs(Pe, {
      get name() {
        return ve();
      }
    });
    var je = w(Pe, 2);
    {
      var He = (Be) => {
        var st = op(), gt = g(st);
        Y(() => H(gt, n(Fe))), M(Be, st);
      };
      ae(je, (Be) => {
        n(Fe) && Be(He);
      });
    }
    Y(() => {
      Ge = qe(Ve, 1, "tool svelte-cmxzsd", null, Ge, { on: n(re) === ue() }), ce(Ve, "aria-label", K()), ce(Ve, "aria-expanded", n(re) === ue());
    }), te("click", Ve, (Be) => Ze(ue(), Be)), M(ee, Ve);
  }, a = (ee) => {
    var ue = cp(), ve = Je(ue);
    r(ve, () => "stacks", () => "stacks", () => "Stacks");
    var K = w(ve, 2);
    r(K, () => "zoom", () => "zoom", () => "Zoom");
    var de = w(K, 2);
    _a(de, () => n(Ee) === "dark" ? "sun" : "moon", () => n(Ee) === "dark" ? "White background" : "Black background", () => () => x(Ee, Ol(n(Ee) === "dark" ? "light" : "dark"), !0)), M(ee, ue);
  };
  let s = ne(t, "facets", 3, null), o = ne(t, "filters", 19, () => ({})), l = ne(t, "sort", 3, "newest"), i = ne(t, "dates", 3, null), c = ne(t, "stacking", 19, () => ({ on: !1, level: null })), d = ne(t, "total", 3, null), u = ne(t, "tiles", 3, null), f = ne(t, "stacked", 3, null), h = ne(t, "loading", 3, !1), v = ne(t, "day", 3, null), y = ne(t, "selecting", 3, !1), _ = ne(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = ne(t, "onfilter", 3, () => {
  }), k = ne(t, "onsort", 3, () => {
  }), S = ne(t, "mixes", 3, null), A = ne(t, "mix", 19, () => ({})), C = ne(t, "onmix", 3, () => {
  }), I = ne(t, "ondates", 3, () => {
  }), D = ne(t, "onstack", 3, () => {
  }), U = ne(t, "onzoom", 3, () => {
  }), O = ne(t, "onclear", 3, () => {
  }), L = ne(t, "onday", 3, () => {
  }), T = ne(t, "onleaveday", 3, () => {
  }), q = ne(t, "onselecting", 3, () => {
  }), B = ne(t, "oncopy", 3, () => {
  }), Z = ne(t, "onstackthese", 3, null), J = ne(t, "fixing", 3, !1), we = ne(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), re = /* @__PURE__ */ le(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom"
  ), ie = /* @__PURE__ */ le(0), oe = null, he = /* @__PURE__ */ le(null), Ee = /* @__PURE__ */ le(Pt(Cl())), se = /* @__PURE__ */ le(
    !1
    // the corner's icon has opened into its words
  );
  const _e = /* @__PURE__ */ j(() => u() ?? d()), Q = /* @__PURE__ */ j(() => c().on ? f() ?? 0 : 0), ye = /* @__PURE__ */ j(() => lu(s(), o())), me = /* @__PURE__ */ j(() => iu(n(ye), o())), Se = /* @__PURE__ */ j(() => y() && !v()), pe = (ee, ue) => `${_t(ee)} ${ee === 1 ? ue : ue + "s"}`, Oe = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Re = /* @__PURE__ */ j(() => s()?.sorts ?? []), xe = /* @__PURE__ */ j(() => n(Re).flatMap((ee, ue) => ue % 2 ? [] : [
    {
      name: Oe[ee.value] ?? ee.label,
      ways: n(Re).slice(ue, ue + 2)
    }
  ])), Te = /* @__PURE__ */ j(() => n(xe).find(({ ways: ee }) => ee.some((ue) => ue.value === l()))), W = /* @__PURE__ */ j(() => n(Re).find((ee) => ee.value === l())?.label ?? "");
  function ze(ee) {
    b()(ee.dimension, o()[ee.dimension].filter((ue) => ue !== ee.value));
  }
  function Ze(ee, ue) {
    oe = ue.currentTarget;
    const { left: ve, width: K } = oe.getBoundingClientRect();
    x(ie, ve + K / 2), x(re, n(re) === ee ? "" : ee, !0);
  }
  function dt(ee) {
    ee.key !== "Escape" || !n(re) || (x(re, ""), oe?.focus({ preventScroll: !0 }));
  }
  function et() {
    n(se) && we()(), x(se, !n(se));
  }
  zt(() => {
    if (!n(se)) return;
    const ee = setTimeout(() => x(se, !1), 5e3);
    return () => clearTimeout(ee);
  });
  function Ue(ee) {
    ee.target.closest(".out") || x(se, !1), !(!n(re) || ee.target.closest(".popover, .pill")) && (ee.preventDefault(), ee.stopPropagation(), x(re, ""));
  }
  zt(() => {
    v()?.day, n(Se), x(re, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", n(re) ? "hidden" : "visible"));
  const tt = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  mn(() => {
    const ee = document.documentElement.style, ue = new ResizeObserver(() => ee.setProperty("--header-h", `calc(${n(he).offsetHeight}px - var(--header-top))`));
    ue.observe(n(he));
    for (const [ve, K] of Object.entries(tt)) ee.setProperty(ve, K);
    return () => {
      ue.disconnect();
      for (const ve in tt) ee.removeProperty(ve);
    };
  });
  var ot = zp();
  Dt("keydown", sn, dt), Dt("click", sn, Ue, !0);
  var nt = Je(ot), ft = g(nt);
  let kt;
  var Le = g(ft), Ke = w(ft, 2), $e = g(Ke), ut = w(Ke, 2);
  {
    var Xe = (ee) => {
      var ue = fp();
      let ve;
      var K = g(ue);
      bs(K, { name: "out" }), Y(() => {
        ve = qe(ue, 1, "out svelte-cmxzsd", null, ve, { open: n(se) }), ce(ue, "aria-expanded", n(se));
      }), te("click", ue, et), M(ee, ue);
    };
    ae(ut, (ee) => {
      we() && !v() && ee(Xe);
    });
  }
  var Ne = w(ut, 2);
  {
    var pt = (ee) => {
      var ue = vp();
      bt(ue, 21, () => n(me), (ve) => ve.dimension + " " + ve.value, (ve, K) => {
        var de = hp(), Fe = g(de), Ve = g(Fe);
        Y(() => {
          ce(de, "aria-label", `Remove ${n(K).title ?? ""}: ${n(K).label ?? ""}`), H(Ve, n(K).label);
        }), te("click", de, () => ze(n(K))), M(ve, de);
      }), M(ee, ue);
    };
    ae(Ne, (ee) => {
      n(me).length && !v() && ee(pt);
    });
  }
  wn(nt, (ee) => x(he, ee), () => n(he));
  var Ct = w(nt, 2);
  let Bt;
  var V = g(Ct);
  {
    var $ = (ee) => {
      var ue = wp(), ve = Je(ue);
      _a(ve, () => "close", () => "Stop selecting", () => () => q()(!1));
      var K = w(ve, 2), de = g(K);
      {
        var Fe = (je) => {
          var He = pp(), Be = Je(He), st = g(Be), gt = w(Be, 2);
          {
            var lt = (vt) => {
              var At = gp(), Rt = g(At);
              Y((It) => H(Rt, It), [() => pe(_().stacks, "stack")]), M(vt, At);
            };
            ae(gt, (vt) => {
              _().stacks && vt(lt);
            });
          }
          Y((vt) => H(st, vt), [() => pe(_().photos, "photo")]), M(je, He);
        }, Ve = (je) => {
          var He = mp();
          M(je, He);
        };
        ae(de, (je) => {
          _().photos ? je(Fe) : je(Ve, -1);
        });
      }
      var Ge = w(K, 2);
      {
        var Pe = (je) => {
          var He = _p(), Be = Je(He), st = w(Be, 2);
          {
            var gt = (lt) => {
              var vt = bp();
              Y(() => vt.disabled = J()), te("click", vt, () => Z()()), M(lt, vt);
            };
            ae(st, (lt) => {
              Z() && lt(gt);
            });
          }
          te("click", Be, () => B()()), M(je, He);
        };
        ae(Ge, (je) => {
          _().photos && je(Pe);
        });
      }
      M(ee, ue);
    }, ke = (ee) => {
      var ue = yp(), ve = Je(ue);
      _a(ve, () => "close", () => "Back to all photos", () => () => T()());
      var K = w(ve, 2);
      _a(K, () => "back", () => "Previous day", () => () => L()(v().previous), () => !v().previous);
      var de = w(K, 2);
      _a(de, () => "next", () => "Next day", () => () => L()(v().next), () => !v().next);
      var Fe = w(de, 2);
      a(Fe), M(ee, ue);
    }, De = (ee) => {
      var ue = xp(), ve = Je(ue);
      r(ve, () => "filters", () => "filter", () => "Filters", () => n(me).length);
      var K = w(ve, 2);
      r(K, () => "sort", () => "sort", () => "Sort");
      var de = w(K, 2);
      {
        var Fe = (Pe) => {
          r(Pe, () => "mix", () => "mix", () => "Style");
        };
        ae(de, (Pe) => {
          S() && Pe(Fe);
        });
      }
      var Ve = w(de, 2);
      a(Ve);
      var Ge = w(Ve, 2);
      _a(Ge, () => "select", () => "Select", () => () => q()(!0)), M(ee, ue);
    };
    ae(V, (ee) => {
      n(Se) ? ee($) : v() ? ee(ke, 1) : ee(De, -1);
    });
  }
  en(Ct, (ee) => tn?.(ee));
  var Qe = w(Ct, 2);
  {
    var at = (ee) => {
      ss(ee, {
        label: "Filters",
        get from() {
          return n(ie);
        },
        children: (ue, ve) => {
          var K = Sp(), de = Je(K), Fe = w(g(de), 2);
          {
            var Ve = (je) => {
              var He = kp(), Be = Je(He), st = g(Be), gt = w(Be, 2);
              Y((lt) => H(st, lt), [
                () => n(_e) === null ? "" : pe(n(_e), "photo")
              ]), te("click", gt, () => O()()), M(je, He);
            };
            ae(Fe, (je) => {
              n(me).length && je(Ve);
            });
          }
          var Ge = w(de, 2), Pe = g(Ge);
          cu(Pe, {
            get dimensions() {
              return n(ye);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return b();
            }
          }), M(ue, K);
        },
        $$slots: { default: !0 }
      });
    }, We = (ee) => {
      ss(ee, {
        label: "Sort",
        get from() {
          return n(ie);
        },
        children: (ue, ve) => {
          var K = Ap(), de = w(Je(K), 2), Fe = g(de);
          bt(Fe, 21, () => n(xe), (He) => He.name, (He, Be) => {
            var st = Mp();
            let gt;
            var lt = g(st), vt = g(lt);
            Y(() => {
              gt = qe(st, 1, "item svelte-cmxzsd", null, gt, { on: n(Be) === n(Te) }), ce(st, "aria-checked", n(Be) === n(Te)), H(vt, n(Be).name);
            }), te("click", st, () => n(Be) !== n(Te) && k()(n(Be).ways[0].value)), M(He, st);
          });
          var Ve = w(Fe, 2);
          {
            var Ge = (He) => {
              var Be = Ep(), st = g(Be);
              bi(st, () => "Order", () => n(Te).ways, l, k), M(He, Be);
            };
            ae(Ve, (He) => {
              n(Te) && He(Ge);
            });
          }
          var Pe = w(Ve, 2);
          {
            var je = (He) => {
              var Be = Tp(), st = w(g(Be), 2);
              bi(st, () => "Dates", () => Al, i, I), er(3, Be, () => tp, () => ({ duration: 200 })), M(He, Be);
            };
            ae(Pe, (He) => {
              i() !== null && He(je);
            });
          }
          M(ue, K);
        },
        $$slots: { default: !0 }
      });
    }, F = (ee) => {
      ss(ee, {
        label: "Style",
        get from() {
          return n(ie);
        },
        children: (ue, ve) => {
          var K = Rp(), de = g(K);
          fu(de, {
            get groups() {
              return S();
            },
            get mix() {
              return A();
            },
            get onmix() {
              return C();
            }
          }), M(ue, K);
        },
        $$slots: { default: !0 }
      });
    }, ge = (ee) => {
      ss(ee, {
        label: "Stacks",
        get from() {
          return n(ie);
        },
        children: (ue, ve) => {
          var K = Pp(), de = g(K);
          {
            let Fe = /* @__PURE__ */ j(() => s()?.stacking), Ve = /* @__PURE__ */ j(() => !h() && d() !== null && d() === u());
            hu(de, {
              get stacking() {
                return c();
              },
              get offered() {
                return n(Fe);
              },
              get selected() {
                return _();
              },
              get none() {
                return n(Ve);
              },
              get onstack() {
                return D();
              }
            });
          }
          M(ue, K);
        },
        $$slots: { default: !0 }
      });
    }, Ae = (ee) => {
      ss(ee, {
        label: "Zoom",
        get from() {
          return n(ie);
        },
        slim: !0,
        children: (ue, ve) => {
          sp(ue, {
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
    ae(Qe, (ee) => {
      n(re) === "filters" ? ee(at) : n(re) === "sort" ? ee(We, 1) : n(re) === "mix" && S() ? ee(F, 2) : n(re) === "stacks" ? ee(ge, 3) : n(re) === "zoom" && ee(Ae, 4);
    });
  }
  Y(
    (ee, ue) => {
      ce(ft, "aria-busy", h()), kt = qe(ft, 1, "svelte-cmxzsd", null, kt, { loading: h() }), H(Le, ee), H($e, ue), Bt = qe(Ct, 1, "glass pill svelte-cmxzsd", null, Bt, { picking: n(Se) });
    },
    [
      () => v() ? Sr(v().day, "short") : n(_e) === null ? "Photos" : pe(n(_e), "photo"),
      () => [
        v() ? n(_e) !== null && pe(n(_e), "photo") : n(W),
        n(Q) > 0 && pe(n(Q), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), M(e, ot), Tt();
}
Ot(["click"]);
const Op = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], _i = "That photo is no longer in the library.", wi = "The file for that photo is not where it should be.", Lp = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": _i,
  "/api/reveal 404": _i,
  "/api/reveal 403": wi,
  "/api/reveal 409": wi
};
function Np(e, t = !1) {
  const r = String(e), [, a, s] = r.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (a) {
    const o = Op.find(([i]) => a.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: Lp[`${a} ${s}`] ?? o, again: !1 };
    const l = t && r.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(r) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function Ip(e) {
  const t = e - 1;
  return t * t * t + 1;
}
function Dp(e, { from: t, to: r }, a = {}) {
  var { delay: s = 0, duration: o = (D) => Math.sqrt(D) * 120, easing: l = Ip } = a, i = getComputedStyle(e), c = i.transform === "none" ? "" : i.transform, [d, u] = i.transformOrigin.split(" ").map(parseFloat);
  d /= e.clientWidth, u /= e.clientHeight;
  var f = Fp(e), h = e.clientWidth / r.width / f, v = e.clientHeight / r.height / f, y = t.left + t.width * d, _ = t.top + t.height * u, b = r.left + r.width * d, k = r.top + r.height * u, S = (y - b) * h, A = (_ - k) * v, C = t.width / r.width, I = t.height / r.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + A * A)) : o,
    easing: l,
    css: (D, U) => {
      var O = U * S, L = U * A, T = D + U * C, q = D + U * I;
      return `transform: ${c} translate(${O}px, ${L}px) scale(${T}, ${q});`;
    }
  };
}
function Fp(e) {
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
function jp(e) {
  const t = e.reduce((r, a) => a.shas.length > r.shas.length ? a : r);
  return { action: "join", photos: e.flatMap((r) => r.shas), stack: t.key };
}
function Bp(e, t) {
  const r = e.filter((a) => a.id !== t.id).map((a) => a.s);
  return { action: "cover", photos: [t.s], over: r };
}
function qp(e) {
  return { action: "remove", photos: [e.s] };
}
function Hp(e, t = []) {
  return { action: "reset", photos: [...e.map((r) => r.s), ...t] };
}
function Yp(e) {
  return e?.endsWith("-alone") ?? !1;
}
const Up = 25;
function yi(e, t, r) {
  const a = [];
  let s = 1 / 0;
  for (const o of e) {
    const l = xo(o) * r;
    s + $t + l > t && (a.push([]), s = -$t), a.at(-1).push(l), s += $t + l;
  }
  return a;
}
function xi(e, t, r) {
  if (!e.length || t <= 0 || r <= 0)
    return e.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let a = 0, s = Math.min(r, t / Math.max(...e.map(xo)));
  const o = (u) => {
    const f = yi(e, t, u).length;
    return f * u + $t * (f - 1) <= r;
  };
  o(s) && (a = s);
  for (let u = 0; u < Up && a < s; u++) {
    const f = (a + s) / 2;
    o(f) ? a = f : s = f;
  }
  const l = yi(e, t, a), i = (u) => u.reduce((f, h) => f + h, 0) + $t * (u.length - 1), c = (t - Math.max(...l.map(i))) / 2, d = (r - l.length * a - $t * (l.length - 1)) / 2;
  return l.flatMap((u, f) => {
    let h = c;
    return u.map((v) => {
      const y = {
        x: Math.round(h),
        y: Math.round(d + f * (a + $t)),
        w: Math.round(v),
        h: Math.round(a)
      };
      return h += v + $t, y;
    });
  });
}
function ki(e, t) {
  if (!e || !t.w || !t.h) return null;
  const r = e.x + e.w / 2 - (t.x + t.w / 2), a = e.y + e.h / 2 - (t.y + t.h / 2);
  return `translate(${r}px, ${a}px) scale(${e.w / t.w}, ${e.h / t.h})`;
}
function Kp(e, t) {
  if (!t || e.length < 2) return -1;
  const r = e.findIndex((a) => a.id === t.id);
  return r >= 0 ? r : Math.min(t.at, e.length - 1);
}
const Vs = [768, 1536], Wp = 0.9, _n = globalThis.document?.documentElement.dataset.hosted !== void 0, ds = (e, t = _n) => t ? `/p/384/${e}` : `/t/${e}.webp`, Si = (e, t = _n) => t ? `/p/160/${e}` : `/t/${e}.webp`, Qr = (e) => Vs.find((t) => e * Wp <= t) ?? Vs[Vs.length - 1], co = (e, t = 1 / 0, r = _n) => r ? `/p/${Qr(t)}/${e}` : `/${Qr(t) === Vs[0] ? "m" : "d"}/${e}.webp`, jo = (e) => {
  var t = Gp();
  M(e, t);
};
var Gp = /* @__PURE__ */ Pn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Xp = /* @__PURE__ */ z('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/>', 1), Vp = /* @__PURE__ */ z('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Zp = /* @__PURE__ */ z('<div class="picture svelte-5g1i2z"><!></div>'), Jp = /* @__PURE__ */ z('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Qp = /* @__PURE__ */ z('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), $p = /* @__PURE__ */ z('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), e1 = /* @__PURE__ */ z("<div><!> <!></div>"), t1 = /* @__PURE__ */ z('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), n1 = /* @__PURE__ */ z('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), r1 = /* @__PURE__ */ z('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), a1 = /* @__PURE__ */ z('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), s1 = /* @__PURE__ */ z('<button class="reset svelte-5g1i2z" type="button"> </button>'), o1 = /* @__PURE__ */ z('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function l1(e, t) {
  Et(t, !0);
  const r = (fe, Ie = Mt, Ye = Mt, xt = Mt) => {
    var Ut = Xp(), Gt = Je(Ut), Lt = w(Gt, 2);
    let qt;
    Y(
      (zn, tr, fr) => {
        ce(Gt, "src", zn), ce(Gt, "decoding", _n && !xt() ? "async" : "sync"), ce(Lt, "src", tr), ce(Lt, "decoding", n(oe) >= 0 ? "sync" : "async"), qt = qe(Lt, 1, "svelte-5g1i2z", null, qt, fr);
      },
      [
        () => ds(Ie().s),
        () => co(Ie().s, Math.max(Ye().w, Ye().h) * devicePixelRatio),
        () => ({ loaded: n(Z).has(Ie().id) })
      ]
    ), Dt("load", Lt, () => x(Z, new Set(n(Z)).add(Ie().id), !0)), M(fe, Ut);
  };
  let a = ne(t, "frames", 19, () => []), s = ne(t, "cover", 3, null), o = ne(t, "origin", 3, null), l = ne(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = ne(t, "caption", 3, async () => null), c = ne(t, "onsameday", 3, null), d = ne(t, "name", 3, null), u = ne(t, "onfix", 3, () => {
  }), f = ne(t, "fixing", 3, !1), h = ne(t, "still", 3, !1), v = ne(t, "back", 3, !1), y = ne(t, "forward", 3, !1), _ = ne(t, "onstep", 3, () => {
  }), b = ne(t, "onreveal", 3, null), k = ne(t, "onclose", 3, () => {
  }), S = /* @__PURE__ */ le(Pt(document.documentElement.clientWidth)), A = /* @__PURE__ */ le(Pt(document.documentElement.clientHeight));
  const C = 84, I = 44, D = /* @__PURE__ */ j(() => n(S) < 640), U = /* @__PURE__ */ j(() => n(D) ? 64 : 28), O = /* @__PURE__ */ j(() => n(D) ? 12 : 72), L = /* @__PURE__ */ j(() => a().length > 1), T = /* @__PURE__ */ j(() => n(L) ? `${a().length} photos in this stack` : "One photo"), q = /* @__PURE__ */ j(() => a().findIndex((fe) => fe.id === s()));
  let B = /* @__PURE__ */ le(null), Z = /* @__PURE__ */ le(Pt(/* @__PURE__ */ new Set()));
  const J = /* @__PURE__ */ j(() => Math.max(0, n(S) - n(O) * 2)), we = /* @__PURE__ */ j(() => Math.max(0, n(A) - n(U) - C)), re = /* @__PURE__ */ j(() => xi(a(), n(J), n(we)));
  let ie = /* @__PURE__ */ le(null);
  const oe = /* @__PURE__ */ j(() => Kp(a(), n(ie))), he = /* @__PURE__ */ j(() => n(re).map((fe, Ie) => Ie === n(oe) ? xi([a()[Ie]], n(J), n(we))[0] : fe)), Ee = /* @__PURE__ */ j(() => n(oe) >= 0 ? `${n(oe) + 1} of ${a().length}` : `${a().length} photos`), se = /* @__PURE__ */ j(() => a()[n(oe) >= 0 ? n(oe) : Math.max(0, n(q))]);
  function _e(fe, Ie, Ye) {
    const xt = fe.id === s() || Ye === n(oe) ? o() : l().get(fe.id);
    return xt ? ki(
      {
        x: xt.left - n(O),
        y: xt.top - n(ye) - n(U),
        w: xt.width,
        h: xt.height
      },
      Ie
    ) : null;
  }
  let Q = window.scrollY, ye = /* @__PURE__ */ le(0);
  zt(() => {
    o(), Q = window.scrollY;
  });
  let me = /* @__PURE__ */ le(null);
  const Se = /* @__PURE__ */ j(() => n(se)?.id);
  zt(() => {
    const fe = n(Se);
    let Ie = !0;
    const Ye = setTimeout(
      async () => {
        const xt = await i()(fe);
        Ie && x(me, xt, !0);
      },
      90
    );
    return () => {
      Ie = !1, clearTimeout(Ye);
    };
  });
  const pe = 220, Oe = 110, Re = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let xe = /* @__PURE__ */ le(null), Te = null, W = 0;
  const ze = (fe) => n(B)?.querySelectorAll(".frame")[fe];
  function Ze() {
    Te?.cancel(), Te = null, x(xe, null);
  }
  async function dt(fe, Ie) {
    const Ye = n(B).querySelector(".frames").getBoundingClientRect(), xt = ze(fe).getBoundingClientRect();
    if (Ze(), x(ie, Ie, !0), Re() || (x(xe, a()[fe].id, !0), await Br(), !n(
      B
      // closed meanwhile
    ))) return;
    const Ut = {
      x: xt.left - Ye.left,
      y: xt.top - Ye.top,
      w: xt.width,
      h: xt.height
    }, Gt = ze(fe)?.animate({ transform: [ki(Ut, n(he)[fe]) ?? "none", "none"] }, {
      duration: pe,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Gt) return Ze();
    Te = Gt, Gt.onfinish = () => Te === Gt && Ze();
  }
  let et = !1;
  function Ue(fe, Ie) {
    n($e) || (et = Ie, dt(fe, { id: a()[fe].id, at: fe }), n(B).focus({ preventScroll: !0 }));
  }
  async function tt() {
    const fe = n(oe);
    await dt(fe, null), et && n(B) && ze(fe)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function ot(fe) {
    const Ie = n(oe) + fe;
    Ie < 0 || Ie >= a().length || (Ze(), x(ie, { id: a()[Ie].id, at: Ie }, !0));
  }
  zt(() => {
    n(oe), a().length < 2 && x(ie, null), Br().then(() => {
      document.activeElement === document.body && n(B)?.focus({ preventScroll: !0 });
    });
  });
  const nt = 1600;
  let ft = /* @__PURE__ */ le(!1), kt = 0;
  function Le() {
    x(ft, !1), clearTimeout(kt), kt = setTimeout(() => x(ft, !0), nt);
  }
  const Ke = 220;
  let $e = /* @__PURE__ */ le(!1), ut = 0;
  function Xe() {
    n($e) || (Ze(), x(ye, window.scrollY - Q), x($e, !0), ut = setTimeout(k(), Ke));
  }
  function Ne(fe, Ie = !1) {
    if (n($e)) return;
    if (n(oe) < 0) {
      _()(fe, Ie);
      return;
    }
    const Ye = performance.now();
    Ie && Ye - W < Oe || (W = Ye, ot(fe));
  }
  function pt(fe) {
    const Ie = [...n(B).querySelectorAll("button:not(:disabled)")].filter((Ut) => Ut.checkVisibility({ visibilityProperty: !0 })), Ye = Ie.indexOf(document.activeElement), xt = Ye >= 0 || document.activeElement === n(B);
    (fe.shiftKey ? Ye > 0 : xt && Ye < Ie.length - 1) || (fe.preventDefault(), Ie.at(fe.shiftKey ? -1 : 0)?.focus());
  }
  function Ct(fe) {
    if (!(fe.altKey || fe.ctrlKey || fe.metaKey)) {
      if (fe.key === "Tab") {
        pt(fe);
        return;
      }
      if (fe.key === "Escape") {
        n(oe) >= 0 && !n($e) ? tt() : Xe();
        return;
      }
      if ((fe.key === "Enter" || fe.key === " ") && fe.target === n(B)) {
        if (fe.preventDefault(), fe.repeat || !n(L)) return;
        n(oe) >= 0 ? tt() : Ue(Math.max(0, n(q)), !1);
        return;
      }
      fe.key !== "ArrowLeft" && fe.key !== "ArrowRight" || (fe.preventDefault(), Ne(fe.key === "ArrowLeft" ? -1 : 1, fe.repeat));
    }
  }
  function Bt(fe) {
    fe.button !== 0 || !n(B).contains(fe.target) || fe.target.closest(".frame, .lane, .actions") || Xe();
  }
  mn(() => (n(B)?.focus(), Le(), () => {
    Te?.cancel(), clearTimeout(kt), clearTimeout(ut);
  }));
  var V = o1();
  Dt("keydown", sn, Ct), Dt("pointerdown", sn, Bt), Dt("pointermove", sn, Le);
  let $;
  Nt(V, "", {}, { "--leave": "220ms" });
  var ke = g(V);
  let De, Qe;
  bt(ke, 31, a, (fe) => fe.id, (fe, Ie, Ye) => {
    var xt = e1();
    let Ut, Gt;
    var Lt = g(xt);
    {
      var qt = (ln) => {
        var cn = Vp(), un = g(cn);
        r(un, () => n(Ie), () => n(he)[n(Ye)], () => n(Ye) === n(q)), Y(() => ce(cn, "aria-label", n(Ye) === n(oe) ? "Back to the whole stack" : `Enlarge photo ${n(Ye) + 1} of ${a().length}${n(Ye) === n(q) ? ", the cover" : ""}`)), te("click", cn, (In) => n(Ye) === n(oe) ? tt() : Ue(n(Ye), In.detail === 0)), M(ln, cn);
      }, zn = (ln) => {
        var cn = Zp(), un = g(cn);
        r(un, () => n(Ie), () => n(he)[n(Ye)], () => !0), M(ln, cn);
      };
      ae(Lt, (ln) => {
        n(L) ? ln(qt) : ln(zn, -1);
      });
    }
    var tr = w(Lt, 2);
    {
      var fr = (ln) => {
        var cn = $p();
        let un;
        var In = g(cn);
        {
          var Hr = (yn) => {
            var En = Jp(), hr = g(En);
            jo(hr), M(yn, En);
          }, Pr = (yn) => {
            var En = Qp(), hr = g(En);
            jo(hr), te("click", En, () => u()("cover", n(Ie))), M(yn, En);
          };
          ae(In, (yn) => {
            n(Ye) === n(q) ? yn(Hr) : yn(Pr, -1);
          });
        }
        var Ce = w(In, 2);
        Y(() => un = qe(cn, 1, "tools svelte-5g1i2z", null, un, {
          small: n(he)[n(Ye)].w < 264,
          tiny: n(he)[n(Ye)].w < 130
        })), te("click", Ce, () => u()("remove", n(Ie))), M(ln, cn);
      };
      ae(tr, (ln) => {
        n(L) && d() && ln(fr);
      });
    }
    Y(
      (ln, cn) => {
        Ut = qe(xt, 1, "frame svelte-5g1i2z", null, Ut, ln), Gt = Nt(xt, "", Gt, cn);
      },
      [
        () => ({
          cover: n(Ye) === n(q),
          large: n(Ye) === n(oe),
          top: n(Ie).id === n(xe),
          flies: n(Ye) === n(q) || l().has(n(Ie).id) || n($e) && n(Ye) === n(oe)
        }),
        () => ({
          left: `${n(he)[n(Ye)].x ?? ""}px`,
          top: `${n(he)[n(Ye)].y ?? ""}px`,
          width: `${n(he)[n(Ye)].w ?? ""}px`,
          height: `${n(he)[n(Ye)].h ?? ""}px`,
          "--flight": _e(n(Ie), n(he)[n(Ye)], n(Ye))
        })
      ]
    ), lf(xt, () => Dp, () => ({ duration: n(oe) >= 0 || Re() ? 0 : 220 })), M(fe, xt);
  });
  var at = w(ke, 2);
  let We;
  var F = g(at);
  {
    var ge = (fe) => {
      var Ie = t1(), Ye = g(Ie);
      Y(() => H(Ye, n(Ee))), M(fe, Ie);
    };
    ae(F, (fe) => {
      n(L) && fe(ge);
    });
  }
  var Ae = w(F, 2), ee = g(Ae), ue = w(Ae, 2);
  {
    var ve = (fe) => {
      var Ie = n1(), Ye = Je(Ie);
      let xt;
      var Ut = g(Ye);
      jo(Ut);
      var Gt = w(Ut, 1, !0), Lt = w(Ye, 2), qt = g(Lt);
      Y(() => {
        xt = qe(Ye, 1, "crown svelte-5g1i2z", null, xt, { on: n(oe) === n(q) }), ce(Ye, "aria-disabled", n(oe) === n(q)), H(Gt, n(oe) === n(q) ? "Cover" : "Make cover"), H(qt, n(D) ? "Take out" : "Take out of stack");
      }), te("click", Ye, () => n(oe) !== n(q) && u()("cover", n(se))), te("click", Lt, () => u()("remove", n(se))), M(fe, Ie);
    }, K = (fe) => {
      var Ie = r1(), Ye = w(g(Ie)), xt = g(Ye);
      Y(
        (Ut) => {
          Ie.disabled = !n(me)?.day, H(xt, Ut);
        },
        [() => n(me)?.day ? _t(n(me).count) : ""]
      ), te("click", Ie, () => c()(s())), M(fe, Ie);
    };
    ae(ue, (fe) => {
      n(oe) >= 0 && d() ? fe(ve) : c() && fe(K, 1);
    });
  }
  var de = w(ue, 2);
  {
    var Fe = (fe) => {
      var Ie = a1();
      Y(() => ce(Ie, "title", n(L) && n(oe) < 0 ? "Show the cover in its folder" : null)), te("click", Ie, () => b()(n(se))), M(fe, Ie);
    };
    ae(de, (fe) => {
      b() && !(n(D) && n(oe) >= 0) && fe(Fe);
    });
  }
  var Ve = w(de, 2);
  {
    var Ge = (fe) => {
      var Ie = s1(), Ye = g(Ie);
      Y(() => H(Ye, n(L) ? "Reset stack" : "Put back in stack")), te("click", Ie, () => u()("reset")), M(fe, Ie);
    }, Pe = /* @__PURE__ */ j(() => n(oe) < 0 && d() && (n(L) || Yp(d())));
    ae(Ve, (fe) => {
      n(Pe) && fe(Ge);
    });
  }
  en(at, (fe) => tn?.(fe));
  var je = w(at, 2);
  let He, Be;
  var st = g(je);
  en(st, (fe) => tn?.(fe));
  var gt = w(je, 2);
  let lt, vt;
  var At = g(gt);
  en(At, (fe) => tn?.(fe));
  var Rt = w(gt, 2);
  let It;
  var Wt = g(Rt);
  en(Wt, (fe) => tn?.(fe)), wn(V, (fe) => x(B, fe), () => n(B)), Y(
    (fe) => {
      $ = qe(V, 1, "glass pane svelte-5g1i2z", null, $, {
        resting: n(ft),
        leaving: n($e),
        still: h(),
        fixing: f()
      }), ce(V, "aria-label", n(T)), De = qe(ke, 1, "frames svelte-5g1i2z", null, De, { one: n(oe) >= 0, moving: n(xe) !== null }), Qe = Nt(ke, "", Qe, { inset: `${n(U) ?? ""}px ${n(O) ?? ""}px 84px` }), We = qe(at, 1, "glass actions svelte-5g1i2z", null, We, { narrow: n(D) }), H(ee, fe), He = qe(je, 1, "lane svelte-5g1i2z", null, He, { narrow: n(D) }), Be = Nt(je, "", Be, {
        width: "44px",
        left: `${(n(D) ? n(O) : (n(O) - I) / 2) ?? ""}px`
      }), ce(st, "title", `${n(oe) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ce(st, "aria-label", n(oe) >= 0 ? "Previous in this stack" : "Previous"), st.disabled = n(oe) >= 0 ? n(oe) === 0 : !v(), lt = qe(gt, 1, "lane svelte-5g1i2z", null, lt, { narrow: n(D) }), vt = Nt(gt, "", vt, {
        width: "44px",
        right: `${(n(D) ? n(O) : (n(O) - I) / 2) ?? ""}px`
      }), ce(At, "title", `${n(oe) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ce(At, "aria-label", n(oe) >= 0 ? "Next in this stack" : "Next"), At.disabled = n(oe) >= 0 ? n(oe) === a().length - 1 : !y(), It = Nt(Rt, "", It, {
        width: "44px",
        right: `${(n(D) ? n(O) : (n(O) - I) / 2) ?? ""}px`
      }), ce(Wt, "title", n(oe) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => n(me)?.day ? Sr(n(me).day, n(D) ? "short" : "long") : ""
    ]
  ), te("click", st, () => Ne(-1)), te("click", At, () => Ne(1)), te("click", Wt, Xe), qr(V, "clientWidth", (fe) => x(S, fe)), qr(V, "clientHeight", (fe) => x(A, fe)), M(e, V), Tt();
}
Ot(["click"]);
var i1 = /* @__PURE__ */ z('<span class="err svelte-uzy12d"> </span>'), c1 = /* @__PURE__ */ z('<span class="muted svelte-uzy12d"> </span>'), u1 = /* @__PURE__ */ z(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), d1 = /* @__PURE__ */ z('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function f1(e, t) {
  Et(t, !0);
  let r = /* @__PURE__ */ le(null), a = /* @__PURE__ */ le(!1), s = /* @__PURE__ */ le(null);
  async function o() {
    x(a, !0), x(s, null);
    try {
      x(r, await Yt.probe(), !0);
    } catch (h) {
      x(s, String(h), !0);
    } finally {
      x(a, !1);
    }
  }
  var l = d1(), i = g(l), c = g(i), d = w(i, 2);
  {
    var u = (h) => {
      var v = i1(), y = g(v);
      Y(() => H(y, n(s))), M(h, v);
    }, f = (h) => {
      var v = Yn(), y = Je(v);
      {
        var _ = (k) => {
          var S = c1(), A = g(S);
          Y(
            (C) => H(A, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${C ?? ""}.`),
            [() => n(r).formats.join(" ")]
          ), M(k, S);
        }, b = (k) => {
          var S = u1(), A = g(S), C = g(A), I = w(A, 2), D = g(I);
          Y(
            (U) => {
              H(C, U), H(D, n(r).command);
            },
            [() => _t(n(r).worklist)]
          ), M(k, S);
        };
        ae(y, (k) => {
          n(r).worklist === 0 ? k(_) : k(b, -1);
        });
      }
      M(h, v);
    };
    ae(d, (h) => {
      n(s) ? h(u) : n(r) && h(f, 1);
    });
  }
  Y(() => {
    i.disabled = n(a), H(c, n(a) ? "Checking…" : "Check for unmeasured files");
  }), te("click", i, o), M(e, l), Tt();
}
Ot(["click"]);
var h1 = /* @__PURE__ */ z("<button> </button>"), v1 = /* @__PURE__ */ z('<p class="bad svelte-1xjbga"> </p>'), g1 = /* @__PURE__ */ z('<p class="muted svelte-1xjbga"> </p>'), p1 = /* @__PURE__ */ Pn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), m1 = /* @__PURE__ */ Pn('<path d="m4 4 8 8M12 4l-8 8"></path>'), b1 = /* @__PURE__ */ Pn('<circle cx="8" cy="8"></circle>'), _1 = /* @__PURE__ */ z('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), w1 = /* @__PURE__ */ z('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), y1 = /* @__PURE__ */ z(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), x1 = /* @__PURE__ */ z('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function k1(e, t) {
  Et(t, !0);
  const r = {
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let a = /* @__PURE__ */ le(null), s = /* @__PURE__ */ le(!1), o = /* @__PURE__ */ le(null), l = /* @__PURE__ */ le(null), i = /* @__PURE__ */ le(null);
  const c = /* @__PURE__ */ j(() => n(a)?.state === "running"), d = /* @__PURE__ */ j(() => n(a)?.snapshot ? n(a).snapshot.split(/[\\/]/).pop() : null), u = /* @__PURE__ */ j(() => n(a)?.steps.find((Q) => Q.state === "failed"));
  zt(() => {
    n(l) && (n(s) && !n(l).open ? n(l).showModal() : !n(s) && n(l).open && n(l).close());
  });
  async function f() {
    try {
      const Q = await Yt.rebuildStatus();
      x(a, Q, !0), x(o, null), Q.state === "done" && Q.started_at !== n(i) && (x(i, Q.started_at, !0), t.oncomplete?.());
    } catch (Q) {
      x(o, String(Q), !0);
    }
  }
  mn(() => {
    f();
  }), zt(() => {
    if (!n(c)) return;
    const Q = setInterval(f, 700);
    return () => clearInterval(Q);
  });
  async function h() {
    x(s, !0), x(o, null);
    try {
      x(a, await Yt.rebuild(), !0);
    } catch (Q) {
      x(o, String(Q), !0);
    }
  }
  var v = x1(), y = Je(v), _ = g(y), b = g(_), k = w(_, 2);
  {
    var S = (Q) => {
      var ye = h1();
      let me;
      var Se = g(ye);
      Y(() => {
        me = qe(ye, 1, "link svelte-1xjbga", null, me, { bad: n(a).state === "failed" }), H(Se, n(c) ? "Show progress" : n(a).state === "failed" ? "It failed. Details" : "Last run");
      }), te("click", ye, () => x(s, !0)), M(Q, ye);
    };
    ae(k, (Q) => {
      n(a) && n(a).state !== "idle" && Q(S);
    });
  }
  var A = w(y, 2), C = g(A), I = g(C), D = g(I), U = w(I, 2);
  {
    var O = (Q) => {
      var ye = v1(), me = g(ye);
      Y(() => H(me, n(o))), M(Q, ye);
    };
    ae(U, (Q) => {
      n(o) && Q(O);
    });
  }
  var L = w(U, 2), T = g(L);
  {
    var q = (Q) => {
      var ye = on();
      Y(() => H(ye, `${n(u) ? `Stopped at “${r[n(u).name] ?? n(u).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), M(Q, ye);
    }, B = (Q) => {
      var ye = on("The grid now matches your rules.");
      M(Q, ye);
    }, Z = (Q) => {
      var ye = on("This can take a few minutes. You can close this and it carries on.");
      M(Q, ye);
    };
    ae(T, (Q) => {
      n(a)?.state === "failed" ? Q(q) : n(a)?.state === "done" ? Q(B, 1) : n(c) && Q(Z, 2);
    });
  }
  var J = w(L, 2);
  {
    var we = (Q) => {
      var ye = g1(), me = g(ye);
      Y(() => H(me, n(a).error)), M(Q, ye);
    };
    ae(J, (Q) => {
      n(a)?.state === "failed" && Q(we);
    });
  }
  var re = w(J, 2);
  bt(re, 21, () => n(a)?.steps ?? [], Vn, (Q, ye) => {
    var me = w1(), Se = g(me), pe = g(Se), Oe = g(pe);
    {
      var Re = (nt) => {
        var ft = p1();
        M(nt, ft);
      }, xe = (nt) => {
        var ft = m1();
        M(nt, ft);
      }, Te = (nt) => {
        var ft = b1();
        Y(() => ce(ft, "r", n(ye).state === "running" ? 4 : 2)), M(nt, ft);
      };
      ae(Oe, (nt) => {
        n(ye).state === "done" ? nt(Re) : n(ye).state === "failed" ? nt(xe, 1) : nt(Te, -1);
      });
    }
    var W = w(Se, 2), ze = g(W), Ze = w(ze), dt = g(Ze), et = w(W, 2), Ue = g(et), tt = w(et, 2);
    {
      var ot = (nt) => {
        var ft = _1(), kt = w(g(ft), 2), Le = g(kt);
        Y(
          (Ke) => {
            ft.open = n(ye).state === "failed", H(Le, Ke);
          },
          [() => n(ye).log.join(`
`)]
        ), M(nt, ft);
      };
      ae(tt, (nt) => {
        n(ye).log.length && nt(ot);
      });
    }
    Y(() => {
      qe(me, 1, _o(n(ye).state), "svelte-1xjbga"), H(ze, r[n(ye).name] ?? n(ye).name), H(dt, `, ${n(ye).state ?? ""}`), H(Ue, n(ye).seconds === null ? "" : n(ye).seconds + " s");
    }), M(Q, me);
  });
  var ie = w(re, 2);
  {
    var oe = (Q) => {
      var ye = y1(), me = w(g(ye), 6), Se = g(me);
      Y(() => H(Se, `python -m photolib.restore_state ${n(d) ?? ""}`)), M(Q, ye);
    };
    ae(ie, (Q) => {
      n(d) && Q(oe);
    });
  }
  var he = w(ie, 2), Ee = g(he), se = g(Ee), _e = w(Ee, 2);
  hc(_e), wn(A, (Q) => x(l, Q), () => n(l)), Y(() => {
    _.disabled = n(c), H(b, n(c) ? "Applying…" : "Apply to grid"), H(D, n(a)?.state === "done" ? "Applied" : n(a)?.state === "failed" ? "Could not apply" : "Applying to the grid"), H(se, `${n(a)?.seconds ?? 0 ?? ""} s`);
  }), te("click", _, h), Dt("close", A, () => x(s, !1)), te("click", A, (Q) => Q.target === n(l) && x(s, !1)), te("click", _e, () => x(s, !1)), M(e, v), Tt();
}
Ot(["click"]);
var S1 = /* @__PURE__ */ z('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Mi = /* @__PURE__ */ z("<option> </option>"), M1 = /* @__PURE__ */ z('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), E1 = /* @__PURE__ */ z('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function T1(e, t) {
  Et(t, !0);
  let r = ne(t, "candidate", 3, null), a = ne(t, "saving", 3, !1), s = ne(t, "counts", 3, null), o = ne(t, "busy", 3, !1);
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
  }, d = {
    "=": "is",
    in: "is one of",
    "<=": "at most",
    ">": "over",
    "is null": "is unknown"
  }, u = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), f = /* @__PURE__ */ j(() => r() ? i[r().column] ?? ["="] : ["="]), h = /* @__PURE__ */ j(() => !!r() && r().op !== "is null"), v = /* @__PURE__ */ j(() => (r()?.decision ?? "exclude") === "exclude"), y = /* @__PURE__ */ j(() => {
    if (!s())
      return o() ? "Counting…" : n(v) ? "Excludes these files." : "Keeps these files.";
    const C = s().candidate_excluded_paths - s().excluded_paths, I = Nn(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!C) return "Changes nothing with your current rules.";
    const D = `${_t(Math.abs(C))} ${Math.abs(C) === 1 ? "file" : "files"} (${I})`;
    return C > 0 ? `Excludes ${D} more.` : `Brings back ${D}.`;
  });
  function _(C, I) {
    const D = { ...r(), [C]: I };
    if (C === "column") {
      const U = i[I] ?? ["="];
      U.includes(D.op) || (D.op = U[0]), D.value = u.has(I) ? 0 : "";
    }
    C === "op" && I === "is null" && (D.value = null), C === "value" && u.has(D.column) && (D.value = Number(I) || 0), t.onedit(D);
  }
  var b = Yn(), k = Je(b);
  {
    var S = (C) => {
      var I = S1(), D = g(I), U = g(D), O = w(D, 2);
      Y((L) => H(U, `Showing ${L ?? ""}.`), [() => oo(r()).toLowerCase()]), te("click", O, function(...L) {
        t.onclear?.apply(this, L);
      }), M(C, I);
    }, A = (C) => {
      var I = E1(), D = g(I), U = g(D), O = g(U);
      O.value = O.__value = "exclude";
      var L = w(O);
      L.value = L.__value = "include";
      var T;
      Fs(U);
      var q = w(U, 2);
      bt(q, 21, () => l, Vn, (xe, Te) => {
        var W = Mi(), ze = g(W), Ze = {};
        Y(() => {
          H(ze, c[n(Te)]), Ze !== (Ze = n(Te)) && (W.value = (W.__value = n(Te)) ?? "");
        }), M(xe, W);
      });
      var B;
      Fs(q);
      var Z = w(q, 2);
      bt(Z, 21, () => n(f), Vn, (xe, Te) => {
        var W = Mi(), ze = g(W), Ze = {};
        Y(() => {
          H(ze, d[n(Te)]), Ze !== (Ze = n(Te)) && (W.value = (W.__value = n(Te)) ?? "");
        }), M(xe, W);
      });
      var J;
      Fs(Z);
      var we = w(Z, 2);
      {
        var re = (xe) => {
          var Te = M1();
          Y(() => wr(Te, r().value ?? "")), te("input", Te, (W) => _("value", W.currentTarget.value)), M(xe, Te);
        };
        ae(we, (xe) => {
          n(h) && xe(re);
        });
      }
      var ie = w(we, 2), oe = g(ie);
      oe.value = oe.__value = "end";
      var he = w(oe);
      he.value = he.__value = "0";
      var Ee;
      Fs(ie);
      var se = w(D, 2), _e = g(se), Q = g(_e), ye = g(Q), me = w(Q, 2), Se = g(me), pe = w(_e, 2), Oe = g(pe), Re = w(pe, 2);
      Y(
        (xe, Te, W) => {
          T !== (T = r().decision ?? "exclude") && (U.value = (U.__value = r().decision ?? "exclude") ?? "", cs(U, r().decision ?? "exclude")), B !== (B = r().column) && (q.value = (q.__value = r().column) ?? "", cs(q, r().column)), J !== (J = r().op) && (Z.value = (Z.__value = r().op) ?? "", cs(Z, r().op)), Ee !== (Ee = xe) && (ie.value = (ie.__value = xe) ?? "", cs(ie, xe)), H(ye, n(y)), ce(me, "title", Te), H(Se, W), pe.disabled = a(), H(Oe, a() ? "Saving…" : n(v) ? "Exclude" : "Keep");
        },
        [
          () => String(r().at ?? "end"),
          () => Tv(r()),
          () => oo(r())
        ]
      ), te("change", U, (xe) => _("decision", xe.currentTarget.value)), te("change", q, (xe) => _("column", xe.currentTarget.value)), te("change", Z, (xe) => _("op", xe.currentTarget.value)), te("change", ie, (xe) => _("at", xe.currentTarget.value)), te("click", pe, function(...xe) {
        t.onconfirm?.apply(this, xe);
      }), te("click", Re, function(...xe) {
        t.onclear?.apply(this, xe);
      }), M(C, I);
    };
    ae(k, (C) => {
      r() && t.screen.rule === !1 ? C(S) : r() && C(A, 1);
    });
  }
  M(e, b), Tt();
}
Ot(["click", "change", "input"]);
var A1 = /* @__PURE__ */ z('<span class="svelte-aof9c2"> </span>'), R1 = /* @__PURE__ */ z('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), P1 = /* @__PURE__ */ z('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), z1 = /* @__PURE__ */ z('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function C1(e, t) {
  Et(t, !0);
  let r = ne(t, "rules", 19, () => []), a = ne(t, "unmatched", 3, null), s = ne(t, "busy", 3, !1);
  var o = z1(), l = g(o), i = w(g(l));
  {
    var c = (_) => {
      var b = A1(), k = g(b);
      Y(() => H(k, r().length)), M(_, b);
    };
    ae(i, (_) => {
      r().length && _(c);
    });
  }
  var d = w(l, 2), u = g(d), f = w(d, 2), h = g(f);
  bt(h, 19, r, (_) => _.id, (_, b, k) => {
    var S = R1(), A = g(S), C = g(A), I = w(A, 2), D = g(I), U = w(I, 2);
    let O;
    var L = g(U), T = w(U, 2), q = g(T), B = w(T, 2), Z = g(B), J = w(Z, 2), we = w(J, 2);
    Y(
      (re, ie, oe) => {
        H(C, n(k) + 1), ce(I, "title", n(b).predicate), H(D, re), O = qe(U, 1, "dec svelte-aof9c2", null, O, { exclude: n(b).decision === "exclude" }), H(L, n(b).decision === "exclude" ? "Exclude" : "Keep"), H(q, `${ie ?? ""} files · ${oe ?? ""}`), Z.disabled = s() || n(k) === 0, ce(Z, "aria-label", `Move rule ${n(k) + 1} up`), J.disabled = s() || n(k) === r().length - 1, ce(J, "aria-label", `Move rule ${n(k) + 1} down`), we.disabled = s(), ce(we, "aria-label", `Delete rule ${n(k) + 1}`);
      },
      [
        () => oo(n(b).term),
        () => _t(n(b).paths),
        () => Nn(n(b).bytes)
      ]
    ), te("click", Z, () => t.onmove(n(b), n(k) - 1)), te("click", J, () => t.onmove(n(b), n(k) + 1)), te("click", we, () => t.ondelete(n(b))), M(_, S);
  });
  var v = w(h, 2);
  {
    var y = (_) => {
      var b = P1(), k = w(g(b), 6), S = g(k);
      Y((A, C) => H(S, `${A ?? ""} files · ${C ?? ""}`), [
        () => _t(a().paths),
        () => Nn(a().bytes)
      ]), M(_, b);
    };
    ae(v, (_) => {
      a() && _(y);
    });
  }
  Y(() => H(u, r().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), M(e, o), Tt();
}
Ot(["click"]);
function uo(e) {
  return e.k ?? e.s;
}
function wa(e) {
  const t = e.m ?? [e];
  return {
    key: uo(e),
    ids: t.map((r) => r.id),
    shas: t.map((r) => r.s)
  };
}
function O1(e, t) {
  const r = new Map(t.map((o) => [o.key, o]));
  let a = !1;
  const s = e.map((o) => {
    const l = r.get(o.key);
    return l === void 0 || L1(o.ids, l.ids) ? o : (a = !0, l);
  });
  return a ? s : e;
}
function L1(e, t) {
  return e.length === t.length && e.every((r, a) => r === t[a]);
}
function Ei(e, t) {
  const r = e.filter((a) => a.key !== t.key);
  return r.length === e.length ? [...e, t] : r;
}
function Bo(e, t, r) {
  if (!r) {
    const s = new Set(t.map((o) => o.key));
    return e.filter((o) => !s.has(o.key));
  }
  const a = new Set(e.map((s) => s.key));
  return [...e, ...t.filter((s) => !a.has(s.key))];
}
function N1(e) {
  return {
    stacks: e.filter((t) => t.ids.length > 1).length,
    photos: e.reduce((t, r) => t + r.ids.length, 0)
  };
}
function I1(e) {
  const t = Object.entries(e.filters).filter(([, r]) => r.length > 0).sort(([r], [a]) => r < a ? -1 : r > a ? 1 : 0).map(([r, a]) => r + ":" + a.join("|"));
  return `stack=${wu(e.stacking)} sort=${e.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function wu(e) {
  return e.on ? e.level === null ? "on" : `on level=${e.level}` : "off";
}
function D1(e, t) {
  const r = t.map((a) => "[" + a.ids.join(",") + "]").join(",");
  return I1(e) + `
` + r;
}
function F1() {
  let e = [], t = [], r = 0, a = 0, s = "plain", o = null, l = !1, i = 0;
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(c, d, u, f, h = null, v = !1, y = ja) {
      (!(d === a && u === s && h === o && v === l && y === i) || c[0] !== e[0] || c.length < r) && (t = [], r = 0, a = d, s = u, o = h, l = v, i = y), e = c, !(a <= 0) && (r = Xs(t, e, r, a, f, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. */
    dayAt(c) {
      const d = bn(t, c, c);
      return d ? xr(e, t[d[0]].from, o) : void 0;
    },
    /** Every month there is and how far down it starts: `{day, top}`. */
    months: () => t.flatMap(
      (c) => (c.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: c.top - c.lead }))
    ),
    /** The row an item is in. */
    rowOf: (c) => t[yu(t, c)],
    /** The first item whose whole row is below `y`. */
    firstBelow(c) {
      const d = bn(t, c, c);
      if (!d) return -1;
      const u = t[d[0]];
      return (u.top < c ? t[d[0] + 1] ?? u : u).from;
    },
    step: (c, d, u, f) => j1({ rows: t, items: e, width: a, look: s }, c, d, u, f)
  };
}
function yu(e, t) {
  let r = 0, a = e.length - 1;
  for (; r < a; ) {
    const s = r + a >> 1;
    e[s].to <= t ? r = s + 1 : a = s;
  }
  return r;
}
function j1({ rows: e, items: t, width: r, look: a }, s, o, l, i = null) {
  const c = e[e.length - 1].to - 1, d = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (d !== void 0) return { at: Math.max(0, Math.min(c, d)), goal: null };
  const u = yu(e, s);
  let f;
  if (o === "ArrowUp") f = u - 1;
  else if (o === "ArrowDown") f = u + 1;
  else if (o === "PageUp") f = Math.min(u - 1, b(e[u].top - l));
  else if (o === "PageDown") f = Math.max(u + 1, b(e[u].top + l));
  else return null;
  const h = Mr(e[u], t, r, a)[s - e[u].from], v = i ?? h.x + h.w / 2;
  if (f < 0 || f >= e.length) return { at: s, goal: v };
  const y = (k) => Math.max(k.x - v, v - k.x - k.w, 0);
  return { at: Mr(e[f], t, r, a).reduce(
    (k, S) => y(S) < y(k) ? S : k
  ).index, goal: v };
  function b(k) {
    return bn(e, k, k)[0];
  }
}
function B1(e, t, r, a = null) {
  const s = [];
  if (e.forEach(({ day: _, top: b }, k) => {
    if (!_) return;
    const S = _.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: _, top: b, end: Math.max(b, Math.min(t, e[k + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((_) => _.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((r - i * 24) / 12))), d = Math.min(36, Math.floor((r - 12 * c) / i));
  const u = d >= 14;
  u || (c = 14, d = Math.min(36, r / i));
  const f = u ? s.find((_) => _.year === a) ?? s[0] : null, h = i * d + (u ? 12 * c : 0) - Math.max(0, d - c);
  let v = Math.max(0, Math.floor((r - h) / 2));
  return { rungs: s.map((_) => {
    const b = { year: _.year, y: v, tall: d + (_ === f ? 12 * c : 0), slots: Array(12).fill(null) }, k = _ === f ? c : Math.max(0, d - c) / 12;
    for (const S of _.held) {
      const A = Number(S.day.slice(5, 7)) - 1, C = l ? 11 - A : A;
      b.slots[C] = { ...S, y: v + c + C * k, tall: k };
    }
    return v += b.tall, b;
  }), pitch: c, named: u, newest: l };
}
function qo({ rungs: e }, t) {
  const a = (e.filter((l) => l.y <= t).at(-1) ?? e[0]).slots.filter(Boolean), s = a.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: a[0].day, top: a[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var q1 = /* @__PURE__ */ z("<b> </b>"), H1 = /* @__PURE__ */ z("<div><span> </span> <!></div>"), Y1 = /* @__PURE__ */ z('<div role="presentation" aria-hidden="true"></div>');
function U1(e, t) {
  Et(t, !0);
  let r = ne(t, "months", 19, () => []), a = ne(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ le(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ le(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ le(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ le(!1), d = /* @__PURE__ */ le(
    !1
    // the pointer is at the edge
  ), u = /* @__PURE__ */ le(
    null
    // the year that is open
  );
  const f = /* @__PURE__ */ j(() => r().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ j(() => B1(r(), n(f), n(l), n(u))), v = /* @__PURE__ */ j(() => n(h).rungs), y = /* @__PURE__ */ j(() => n(i) === null || !n(v).length ? null : qo(n(h), n(i))), _ = /* @__PURE__ */ j(() => {
    const q = Array.from({ length: 12 }, (B, Z) => Tf(`2001-${String(Z + 1).padStart(2, "0")}-01`).name[0]);
    return n(h).newest ? q.reverse() : q;
  });
  zt(() => {
    const q = n(o)?.slice(0, 4);
    if (n(c) || !q) return;
    const B = setTimeout(() => x(u, q, !0), s);
    return () => clearTimeout(B);
  });
  let b = null;
  zt(() => {
    a() || !r().length || (b = null, Qt(S));
  });
  function k({ day: q, top: B }) {
    window.scrollTo(0, B), b = { day: q, y: window.scrollY }, S();
  }
  function S() {
    b?.y !== window.scrollY && (b = null);
    const q = b ? b.day : t.dayAt(window.scrollY);
    q !== void 0 && q?.slice(0, 7) !== n(o)?.slice(0, 7) && x(o, q, !0), n(o) && x(u, n(u) ?? n(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !a()), () => document.documentElement.classList.remove("years"))), mn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const A = (q) => Math.max(0, Math.min(n(l), q.clientY - q.currentTarget.getBoundingClientRect().top));
  function C(q) {
    q.button !== 0 || !n(v).length || (q.preventDefault(), q.currentTarget.setPointerCapture(q.pointerId), x(c, !0), x(i, A(q), !0), k(qo(n(h), n(i))));
  }
  function I(q) {
    const B = n(i);
    x(i, A(q), !0), n(c) && n(i) !== B && k(qo(n(h), n(i)));
  }
  function D(q) {
    x(c, !1), x(i, null), q.pointerType !== "mouse" && x(d, !1);
  }
  function U() {
    n(c) || (x(d, !1), x(i, null));
  }
  var O = Y1();
  let L, T;
  bt(O, 21, () => r().length > 1 ? n(v) : [], (q) => q.year, (q, B) => {
    const Z = /* @__PURE__ */ j(() => n(o)?.startsWith(n(B).year));
    var J = H1();
    let we, re;
    var ie = g(J);
    let oe;
    var he = g(ie), Ee = w(ie, 2);
    bt(Ee, 17, () => n(B).slots, Vn, (se, _e, Q) => {
      var ye = q1();
      let me;
      Nt(ye, "", {}, { "--slot": Q + 1 });
      var Se = g(ye);
      Y(
        (pe) => {
          me = qe(ye, 1, "svelte-13u5rpl", null, me, pe), H(Se, n(_e) ? n(_)[Q] : "");
        },
        [
          () => ({
            none: !n(_e),
            here: n(Z) && n(_e)?.day.startsWith(n(o).slice(0, 7)),
            aim: n(_e) && n(_e).day === n(y)?.day
          })
        ]
      ), M(se, ye);
    }), Y(
      (se, _e) => {
        we = qe(J, 1, "rung svelte-13u5rpl", null, we, { open: n(h).named && n(B).year === n(u) }), re = Nt(J, "", re, { "--y": `${n(B).y ?? ""}px` }), oe = qe(ie, 1, "svelte-13u5rpl", null, oe, se), H(he, _e);
      },
      [
        () => ({
          here: n(Z),
          aim: n(y)?.day.startsWith(n(B).year)
        }),
        () => n(B).year.slice(2)
      ]
    ), M(q, J);
  }), Y(() => {
    L = qe(O, 1, "edge svelte-13u5rpl", null, L, { using: n(d) }), ce(O, "hidden", a()), T = Nt(O, "", T, { "--pitch": `${n(h).pitch ?? ""}px` });
  }), Dt("pointerenter", O, () => x(d, !0)), te("pointerdown", O, C), te("pointermove", O, I), te("pointerup", O, D), Dt("pointercancel", O, D), Dt("pointerleave", O, U), qr(O, "clientHeight", (q) => x(l, q)), M(e, O), Tt();
}
Ot(["pointerdown", "pointermove", "pointerup"]);
const $r = 640, K1 = $r * $r / 2, pr = 32, Ti = 24, Ai = 8, W1 = 3, G1 = 15e3, X1 = 2, V1 = 4, Z1 = 80;
function J1(e, t, r) {
  const a = e.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), d = [], u = [];
  let f = [], h = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new Set(), y = /* @__PURE__ */ new Set(), _ = 0, b = 0, k = 0, S = 0, A = !1, C = !1;
  function I(B) {
    if (!C) {
      f = B.slice(0, pr * (A ? s.length : Ti)), h = new Set(f);
      for (let Z = f.length - 1; Z >= 0; Z--) {
        const J = o.get(f[Z]);
        J !== void 0 && (o.delete(f[Z]), o.set(f[Z], J));
      }
      D();
    }
  }
  function D() {
    const B = performance.now();
    for (; !C && k < W1 && d.length < Ai * 2; ) {
      const Z = [];
      for (const J of f)
        if (!(o.has(J) || i.has(J) || B - (c.get(J) ?? -1 / 0) < G1) && Z.push(J) === Ai)
          break;
      if (!Z.length) return;
      for (const J of Z) i.add(J);
      U(Z);
    }
  }
  async function U(B) {
    k++;
    try {
      const Z = await fetch("/g?l=" + B.join("."));
      if (!Z.ok) throw new Error(String(Z.status));
      const J = new Uint8Array(await Z.arrayBuffer());
      let we = B.length;
      B.forEach((re, ie) => {
        if (J[ie] !== 1) {
          c.set(re, performance.now()), i.delete(re);
          return;
        }
        d.push({ hash: re, data: J.subarray(we, we += K1) });
      });
    } catch {
      for (const Z of B)
        c.set(Z, performance.now()), i.delete(Z);
    }
    k--, !C && (d.length && !S && (S = requestAnimationFrame(T)), D());
  }
  function O() {
    for (; !A; ) L();
    if (l.length) return l.pop();
    for (const [B, Z] of o)
      if (!(h.has(B) || v.has(B)))
        return o.delete(B), Z;
    return null;
  }
  function L() {
    const B = e.createTexture();
    if (e.bindTexture(a, B), e.texStorage3D(a, 1, t, $r, $r, pr), e.getError() !== e.NO_ERROR) {
      e.deleteTexture(B), A = !0;
      return;
    }
    e.texParameteri(a, e.TEXTURE_MIN_FILTER, e.LINEAR), e.texParameteri(a, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(a, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE);
    const Z = s.push(B) * pr - pr;
    for (let J = pr - 1; J >= 0; J--) l.push(Z + J);
    A = s.length === Ti;
  }
  function T() {
    if (S = 0, C) return;
    for (; u.length && e.getSyncParameter(u[0], e.SYNC_STATUS) === e.SIGNALED; )
      e.deleteSync(u.shift());
    const B = performance.now() + 2;
    for (; d.length && u.length < V1 && performance.now() < B; ) {
      for (let Z = 0; Z < X1 && d.length; ) {
        const { hash: J, data: we } = d.shift();
        if (i.delete(J), !h.has(J)) continue;
        const re = O();
        if (re === null) {
          c.set(J, performance.now());
          continue;
        }
        e.bindTexture(a, s[Math.floor(re / pr)]), e.compressedTexSubImage3D(a, 0, 0, 0, re % pr, $r, $r, 1, t, we), o.set(J, re), y.add(J), Z++;
      }
      u.push(e.fenceSync(e.SYNC_GPU_COMMANDS_COMPLETE, 0)), e.flush();
    }
    d.length && (S = requestAnimationFrame(T)), y.size && !b && (b = setTimeout(q, Math.max(0, _ + Z1 - performance.now()))), D();
  }
  function q() {
    b = 0, _ = performance.now();
    const B = y;
    y = /* @__PURE__ */ new Set(), r(B);
  }
  return {
    SIDE: $r,
    want: I,
    /** Where a photograph's is, or null. */
    find(B) {
      const Z = o.get(B);
      return Z === void 0 ? null : { texture: s[Math.floor(Z / pr)], layer: Z % pr };
    },
    /** These stay where they are until something else is pinned. */
    pin(B) {
      v = B;
    },
    stop() {
      C = !0, cancelAnimationFrame(S), clearTimeout(b), d.length = 0, o.clear();
    }
  };
}
const Ir = 256, Ri = Ir * Ir / 2, Q1 = 0.9, ya = 256, $1 = 128, em = 64, Pi = 2, tm = 2, nm = 5e3, rm = 8, am = 16, sm = 4, om = 5, zi = 1, Ci = [4, 4, 4, 4, 3, 2], Ho = 21, Bl = {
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
function vl(e, t, r) {
  if (!e.w || !e.h || e.w <= 0 || e.h <= 0) return [1, 1];
  const a = e.w / e.h, s = t / r;
  return s > a ? [1, a / s] : [s / a, 1];
}
function Oi(e, t, { x: r, y: a, w: s, h: o }) {
  return Dl(e, t, s, o).map(({ rest: l }) => {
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
const gl = (e) => e > Ir * Q1;
function um(e, t, r, a, s) {
  const o = s ? r - t * (1 + zi) : t * zi;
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
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = a.TEXTURE_2D_ARRAY, c = a.getParameter(a.MAX_TEXTURE_SIZE), d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ new Set(), h = [];
  let v = 0, y = !1, _ = !1;
  a.useProgram(o);
  const b = (Le) => a.getUniformLocation(o, Le), k = b("size"), S = b("from"), A = b("to"), C = b("turn"), I = b("spread"), D = b("side"), U = a.createBuffer();
  a.bindBuffer(a.ARRAY_BUFFER, U);
  for (const Le of Ci.keys())
    a.enableVertexAttribArray(Le), a.vertexAttribDivisor(Le, 1);
  a.enable(a.BLEND);
  const O = J1(a, l, (Le) => {
    for (const Ke of Le) Oe.has(Ke) && (xe = !0);
    xe && t.arrived();
  }), L = [];
  let T = 0, q = !1, B = 0, Z = 0;
  function J() {
    for (; !_ && !y && !q && T < Pi && T + L.length < Pi + tm; ) {
      const Le = t.next(em);
      if (!Le.length) break;
      for (const Ke of Le) u.add(Ke);
      re(Le);
    }
    _ || T || L.length || (f.size && !y && !Z && B < rm && (Z = setTimeout(we, nm * 2 ** Math.min(B++, 4))), t.idle());
  }
  function we() {
    clearTimeout(Z), Z = 0, q = !1;
    for (const Le of f) u.delete(Le);
    f.clear(), J();
  }
  async function re(Le) {
    T++;
    try {
      const Ke = await fetch("/g?s=" + Le.join("."));
      if (!Ke.ok) throw new Error(String(Ke.status));
      const $e = new Uint8Array(await Ke.arrayBuffer()), ut = Le.filter((Xe, Ne) => $e[Ne] === 1);
      ut.length && (L.push({ hashes: ut, data: $e.subarray(Le.length) }), B = 0), Le.forEach((Xe, Ne) => $e[Ne] === 1 || f.add(Xe));
    } catch {
      for (const Ke of Le) f.add(Ke);
      q = !0;
    }
    T--, !_ && (L.length && he(), J());
  }
  const ie = [];
  let oe = 0;
  function he() {
    !oe && !_ && (oe = requestAnimationFrame(Ee));
  }
  function Ee() {
    if (oe = 0, _) return;
    for (; ie.length && a.getSyncParameter(ie[0], a.SYNC_STATUS) === a.SIGNALED; )
      a.deleteSync(ie.shift());
    const Le = performance.now() + 2;
    let Ke = !1;
    for (; L.length && !y && ie.length < sm && performance.now() < Le; ) {
      const $e = L[0], ut = v % ya;
      if (ut === 0 && !se()) break;
      const Xe = Math.min(am, $e.hashes.length, ya - ut);
      a.bindTexture(i, h[Math.floor(v / ya)]), a.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        ut,
        Ir,
        Ir,
        Xe,
        l,
        $e.data.subarray(0, Xe * Ri)
      );
      for (const Ne of $e.hashes.splice(0, Xe))
        d.set(Ne, v++), pe.has(Ne) && (xe = !0);
      $e.data = $e.data.subarray(Xe * Ri), $e.hashes.length || L.shift(), ie.push(a.fenceSync(a.SYNC_GPU_COMMANDS_COMPLETE, 0)), a.flush(), Ke = !0;
    }
    y && (L.length = 0), Ke && t.arrived(), L.length && he(), J();
  }
  function se() {
    if (h.length >= $1)
      return y = !0, !1;
    const Le = a.createTexture();
    return a.bindTexture(i, Le), a.texStorage3D(i, 1, l, Ir, Ir, ya), a.getError() !== a.NO_ERROR ? (a.deleteTexture(Le), y = !0, !1) : (a.texParameteri(i, a.TEXTURE_MIN_FILTER, a.LINEAR), a.texParameteri(i, a.TEXTURE_WRAP_S, a.CLAMP_TO_EDGE), a.texParameteri(i, a.TEXTURE_WRAP_T, a.CLAMP_TO_EDGE), h.push(Le), !0);
  }
  let _e = 0, Q = 0, ye = 0, me = 0, Se = !0;
  const pe = /* @__PURE__ */ new Set(), Oe = /* @__PURE__ */ new Set();
  let Re = /* @__PURE__ */ new Set(), xe = !1, Te = "";
  function W() {
    const Le = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Le === Te && !Se) return !1;
    Te = Le;
    const { rim: Ke, ink: $e, drops: ut, shine: Xe, dim: Ne } = Bl[Te];
    return a.uniform1f(b("px"), me), a.uniform4fv(b("rim"), Ke), a.uniform3fv(b("shadow"), $e), a.uniform3fv(b("drops"), ut), a.uniform1f(b("shine"), Xe), a.uniform1f(b("dim"), Ne), !0;
  }
  function ze(Le, Ke, $e) {
    Ke === Q && Le === ye && $e === me || (Q = Ke, ye = Le, me = $e, r.width = Math.round(Le * $e), r.height = Math.round(Ke * $e), r.style.width = Le + "px", r.style.height = Ke + "px", a.viewport(0, 0, r.width, r.height), a.uniform2f(k, r.width, r.height), Se = !0);
  }
  function Ze({ rows: Le, items: Ke, width: $e, look: ut, top: Xe, upward: Ne, vh: pt, whole: Ct, between: Bt }) {
    if (_ || $e <= 0) return;
    const V = window.devicePixelRatio || 1, $ = Math.min(pt * om, Math.ceil(Ct), Math.floor(c / V));
    if (r.hidden = $ <= 0, r.hidden) return;
    ze($e, $, V), W() && (Se = !0);
    const ke = um(Xe, pt, Q, Ct, Ne), De = Xe - _e < pt * (Ne ? 2 : 0.25) && _e > 0 || _e + Q - Xe - pt < pt * (Ne ? 0.25 : 2) && _e + Q < Ct;
    if (!Se && (!De || ke === _e)) return;
    Se = !1, _e = ke, r.style.transform = "translateY(" + _e + "px)";
    const Qe = [], at = Bt(_e, _e + Q);
    for (let F = at ? at[0] : 0; at && F <= at[1]; F++) {
      const { top: ge, height: Ae } = Le[F];
      for (const { index: ee, x: ue, w: ve, dy: K } of Mr(Le[F], Ke, $e, ut)) {
        const de = { x: ue, y: ge + K, w: ve, h: Ae - K };
        Qe.push({ index: ee, a: de, b: de, fade: 0 });
      }
    }
    const We = dt(Qe, Ke, ut, _e, _e);
    a.clear(a.COLOR_BUFFER_BIT), a.bindBuffer(a.ARRAY_BUFFER, U), a.bufferData(a.ARRAY_BUFFER, We.data, a.STREAM_DRAW), et(We);
  }
  function dt(Le, Ke, $e, ut, Xe) {
    const Ne = me;
    pe.clear(), Oe.clear(), Re = /* @__PURE__ */ new Set(), xe = !1;
    const pt = [[], []];
    let Ct = 0;
    const Bt = (De, Qe, at, We, F, ge, Ae) => {
      let ee = d.get(De.s);
      ee === void 0 && (pe.add(De.s), ee = d.get(Qe.s), De = Qe);
      let ue = ee === void 0 ? null : h[Math.floor(ee / ya)], ve = ee === void 0 ? -1 : ee % ya;
      const K = gl(Math.max(We.w, We.h, F.w, F.h) * Ne);
      if (ge <= 0 && (K || ee === void 0)) {
        const He = O.find(De.s);
        He && ({ texture: ue, layer: ve } = He), K && (He ? Re : Oe).add(De.s);
      }
      const [de, Fe] = vl(De, We.w, We.h), [Ve, Ge] = We === F ? [de, Fe] : vl(De, F.w, F.h), Pe = pt[Ae ? 0 : 1][Math.max(0, ge)] ??= /* @__PURE__ */ new Map();
      let je = Pe.get(ue);
      je || Pe.set(ue, je = []), je.push(
        We.x * Ne,
        (We.y - ut) * Ne,
        We.w * Ne,
        We.h * Ne,
        F.x * Ne,
        (F.y - Xe) * Ne,
        F.w * Ne,
        F.h * Ne,
        de,
        Fe,
        Ve,
        Ge,
        ve,
        (ge < 0 ? 3 : 5) * Ne,
        ge,
        Ae,
        at[0],
        at[1],
        at[2],
        Math.min(We.shown ?? We.h, We.h) * Ne,
        Math.min(F.shown ?? F.h, F.h) * Ne
      ), Ct++;
    };
    for (const { index: De, a: Qe, b: at, fade: We } of Le) {
      const F = Ke[De], ge = d.has(F.s) ? [0, 0, 0] : t.colour(F);
      if (!ge) {
        pe.add(F.s);
        continue;
      }
      const Ae = hl($e, F);
      if (Bt(F, F, ge, Qe, at, Ae.length ? 0 : -1, We), !Ae.length) continue;
      const ee = Oi($e, Ae.length, Qe), ue = Qe === at ? ee : Oi($e, Ae.length, at);
      Ae.forEach((ve, K) => Bt(ve, F, ge, ee[K], ue[K], K + 1, We));
    }
    for (const De of pt) De.reverse();
    const V = new Float32Array(Ct * Ho);
    let $ = 0;
    for (const De of pt.flat())
      for (const Qe of De?.values() ?? [])
        V.set(Qe, $), $ += Qe.length;
    const ke = pt.map(
      (De) => De.filter(Boolean).map(
        (Qe) => [...Qe].map(([at, We]) => ({ texture: at, floats: We.length }))
      )
    );
    return { data: V, passes: ke };
  }
  function et({ passes: Le }) {
    let Ke = 0;
    for (const $e of Le)
      for (const ut of $e) {
        $e.length > 1 && (a.blendFunc(a.DST_ALPHA, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(I, lm * me), Ue(Ke, ut.reduce((Xe, { floats: Ne }) => Xe + Ne, 0))), a.blendFunc(a.ONE, a.ONE_MINUS_SRC_ALPHA), a.uniform1f(I, 0);
        for (const { texture: Xe, floats: Ne } of ut)
          a.bindTexture(i, Xe), a.uniform1f(D, h.includes(Xe) ? Ir : O.SIDE), Ue(Ke, Ne), Ke += Ne;
      }
  }
  function Ue(Le, Ke) {
    let $e = Le * 4;
    Ci.forEach((ut, Xe) => {
      a.vertexAttribPointer(Xe, ut, a.FLOAT, !1, Ho * 4, $e), $e += ut * 4;
    }), a.drawArraysInstanced(a.TRIANGLE_STRIP, 0, 4, Ke / Ho);
  }
  const tt = a.createBuffer();
  let ot = null;
  function nt(Le, Ke, $e, { width: ut, top: Xe, vh: Ne }) {
    if (_) return;
    const pt = window.devicePixelRatio || 1;
    r.hidden = !1, ze(ut, Math.max(Q, Ne), pt), (Xe < _e || Xe + Ne > _e + Q) && (_e = Xe < _e ? Xe : Xe + Ne - Q, r.style.transform = "translateY(" + _e + "px)"), W(), Se = !0, a.bindBuffer(a.ARRAY_BUFFER, tt), (ot?.near !== Le.near || xe) && (ot = { near: Le.near, set: dt(Le.near, Le.items, Le.look, ...Le.down) }, a.bufferData(a.ARRAY_BUFFER, ot.set.data, a.STATIC_DRAW), O.pin(Re)), a.uniform1f(S, (Ke[0] + Xe - _e) * pt), a.uniform1f(A, (Ke[1] + Xe - _e) * pt), a.uniform1f(C, $e), a.clear(a.COLOR_BUFFER_BIT), a.enable(a.SCISSOR_TEST), a.scissor(0, Math.floor((_e + Q - Xe - Ne) * pt), r.width, Math.ceil(Ne * pt) + 1), et(ot.set), a.disable(a.SCISSOR_TEST);
  }
  function ft() {
    ot = null, O.pin(/* @__PURE__ */ new Set()), a.uniform1f(S, 0), a.uniform1f(C, 0), Se = !0;
  }
  function kt() {
    _ = !0, clearTimeout(Z), cancelAnimationFrame(oe), L.length = 0, d.clear(), O.stop(), r.remove();
  }
  return r.addEventListener("webglcontextlost", () => {
    _ || (kt(), t.lost());
  }), e.prepend(r), {
    paint: Ze,
    glide: nt,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: ft,
    /** Whether a photograph's picture is here to draw. */
    has: (Le) => d.has(Le),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: O.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Le) => Re.has(Le),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Le) => u.has(Le),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      B = 0, q ? we() : J();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      Se = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return xe && (Se = !0), xe;
    },
    destroy() {
      kt(), a.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Jt = 8, Zr = 18, Nr = 5, fo = 24, hm = 1, vm = 400, gm = 380, Li = 50, pm = 16, xu = (e, t, r) => e + (t - e) * r;
function Yo(e, t, r, a, s = () => 0) {
  return Dl(e, t, r, a).map(({ rest: o, open: l }, i) => {
    const c = xu(o.y, l.y, s(i));
    return { x: r * (1 - o.s) / 2, y: c + a * (1 - o.s) / 2, w: r * o.s, h: a * o.s };
  });
}
const Aa = ([e, t, r], a = 1) => `rgb(${e * 255} ${t * 255} ${r * 255} / ${a})`, Ni = /* @__PURE__ */ new Map();
function mm(e, t) {
  const r = `${e} ${t}`;
  let a = Ni.get(r);
  if (a) return a;
  const { rim: s, ink: o, drops: l } = Bl[e];
  a = document.createElement("canvas"), a.width = Math.round((fo * 2 + 1) * t), a.height = Math.round((Jt * 2 + Zr + 24) * t);
  const i = a.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (d) => {
    i.beginPath(), i.roundRect(Jt - d, Jt - d, fo * 2 + 1 - (Jt - d) * 2, 200, Nr + d);
  };
  c(0), i.fillStyle = Aa(o);
  for (const [d, u, f] of [l.slice(3), l.slice(0, 3)])
    f && (i.shadowColor = Aa(o, f), i.shadowOffsetY = d * t, i.shadowBlur = u * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Aa(s, s[3]), i.fill(), Ni.set(r, a), a;
}
function bm(e) {
  const t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set();
  let l = 0;
  function i(u) {
    u && a.add(u), l ||= requestAnimationFrame((f) => {
      l = 0;
      for (const h of s) h.draw(f);
      for (const h of [...a].slice(0, hm))
        a.delete(h), h.draw(f);
      (a.size || s.size) && i();
    });
  }
  async function c(u, f) {
    const h = new AbortController();
    r.set(u, { halt: h, decks: f });
    let v = null;
    try {
      const y = await fetch(e(u), { priority: "low", signal: h.signal });
      y.ok && (v = await createImageBitmap(await y.blob()));
    } catch {
    }
    if (!h.signal.aborted) {
      r.delete(u), v && (t.set(u, v), t.size > vm && t.delete(t.keys().next().value));
      for (const y of f) y.came(u);
    }
  }
  function d() {
    const u = document.createElement("canvas");
    u.className = "deck", u.setAttribute("aria-hidden", "true"), u.hidden = !0;
    const f = u.getContext("2d", { willReadFrequently: !0 }), h = /* @__PURE__ */ new Set();
    let v = null, y = !1, _ = 0, b = 0, k = [], S = [];
    const A = { came: C, draw: I };
    function C(O) {
      h.delete(O), h.size || i(A);
    }
    function I(O, L = !1) {
      if (!v) return;
      const { frames: T, w: q, h: B, look: Z, tint: J } = v;
      let we = !1;
      S = T.map((me, Se) => {
        const pe = Math.min(1, Math.max(0, (O - b - Li - (Se + 1) * pm) / gm));
        return we ||= pe < 1 && k[Se] !== _, xu(k[Se] ?? 0, _, 1 - (1 - pe) ** 3);
      }), we ? s.add(A) : s.delete(A);
      const re = window.devicePixelRatio || 1, ie = Yo(Z, T.length, q, B, () => 1), oe = Math.ceil(Jt - ie[ie.length - 1].y), he = Math.round((q + Jt * 2) * re), Ee = Math.round((oe + Zr) * re);
      (u.width !== he || u.height !== Ee) && (u.width = he, u.height = Ee, u.style.width = q + Jt * 2 + "px", u.style.height = oe + Zr + "px", u.style.top = -oe + "px", u.style.left = -Jt + "px");
      const se = document.documentElement.dataset.theme === "light" ? "light" : "dark", _e = y ? getComputedStyle(u).getPropertyValue("--accent") : "";
      f.setTransform(1, 0, 0, 1, 0, 0), f.clearRect(0, 0, he, Ee), f.setTransform(re, 0, 0, re, Jt * re, oe * re);
      const Q = Yo(Z, T.length, q, B, (me) => S[me]);
      for (let me = Q.length - 1; me >= 0; me--)
        D(Q[me], T[me], J, me + 1, se, re, _e, L);
      if (L) return;
      const ye = f.createLinearGradient(0, Nr - 1, 0, Zr);
      ye.addColorStop(0, "rgb(0 0 0 / 0)"), ye.addColorStop(1, "rgb(0 0 0 / 1)"), f.globalCompositeOperation = "destination-out", f.fillStyle = ye, f.fillRect(-Jt, Nr - 1, q + Jt * 2, Zr), f.globalCompositeOperation = "source-over";
    }
    function D({ x: O, y: L, w: T, h: q }, B, Z, J, we, re, ie, oe) {
      const { shine: he, dim: Ee, rim: se } = Bl[we];
      if (oe) {
        const Oe = (Re, xe) => {
          f.beginPath(), f.roundRect(O - Re, L - Re, T + Re * 2, Zr - L + Nr * 2, Nr + Re), f.fillStyle = xe, f.fill();
        };
        Oe(1, Aa(se, se[3])), Oe(0, Aa(Z.map((Re) => Re * (1 - Ee * J))));
        return;
      }
      const _e = mm(we, re), Q = Math.min(fo, T / 2 + Jt) * re, ye = Math.min(q, Zr - L), me = (Oe, Re, xe, Te, W) => f.drawImage(_e, Oe, 0, Re, W * re, xe, L - Jt, Te, W);
      me(0, Q, O - Jt, Q / re, Jt + ye), me(fo * re, re, O - Jt + Q / re, T + Jt * 2 - Q * 2 / re, Jt + 1), me(_e.width - Q, Q, O + T + Jt - Q / re, Q / re, Jt + ye);
      const Se = (Oe = 0) => f.roundRect(O, L + Oe, T, ye + Nr, [Nr, Nr, 0, 0]);
      f.save(), f.beginPath(), Se(), f.fillStyle = Aa(Z), f.fill(), f.clip();
      const pe = t.get(B.s);
      if (pe) {
        const [Oe, Re] = vl({ w: pe.width, h: pe.height }, T, q), [xe, Te] = [pe.width * Oe, pe.height * Re], [W, ze] = [(pe.width - xe) / 2, (pe.height - Te) / 2];
        f.drawImage(pe, W, ze, xe, Te * ye / q, O, L, T, ye);
      }
      f.globalAlpha = ie ? 0.5 : Ee * J, f.fillStyle = ie || "#000", f.fillRect(O, L, T, ye), he && (f.beginPath(), Se(), Se(1), f.globalAlpha = he, f.fillStyle = "#fff", f.fill("evenodd")), f.restore();
    }
    function U() {
      for (const O of h) {
        const L = r.get(O);
        L && (L.decks.delete(A), !L.decks.size && (L.halt.abort(), r.delete(O)));
      }
      h.clear();
    }
    return {
      el: u,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. */
      show(O, L, T, q, B) {
        U(), v = { frames: O, w: L, h: T, look: q, tint: B ?? [0.12, 0.12, 0.14] }, u.hidden = !1, o.add(A), [_, b, k] = [0, 0, O.map(() => 0)];
        for (const { s: Z } of O) {
          const J = t.get(Z);
          if (J) {
            t.delete(Z), t.set(Z, J);
            continue;
          }
          h.add(Z), r.has(Z) ? r.get(Z).decks.add(A) : c(Z, /* @__PURE__ */ new Set([A]));
        }
        I(performance.now(), h.size > 0);
      },
      /** The cover is another size. */
      resize(O, L) {
        v && (Object.assign(v, { w: O, h: L }), I(performance.now()));
      },
      hide() {
        v && (U(), v = null, y = !1, u.hidden = !0, o.delete(A), a.delete(A), s.delete(A));
      },
      /** Pointed at, or not any more. */
      open(O) {
        !v || _ === Number(O) || ([k, _, b] = [S, Number(O), performance.now()], O || (b -= Li), s.add(A), i(A));
      },
      /** Selected, or not any more. */
      wash(O) {
        y !== O && (y = O, v && i(A));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!v) return /* @__PURE__ */ new Map();
        const O = Yo(v.look, v.frames.length, v.w, v.h, (L) => S[L]);
        return new Map(v.frames.map(({ id: L }, T) => [L, O[T]]));
      }
    };
  }
  return {
    create: d,
    /** The light on them has changed. */
    redraw() {
      for (const u of o) i(u);
    },
    destroy() {
      cancelAnimationFrame(l);
      for (const { halt: u } of r.values()) u.abort();
      r.clear(), t.clear();
    }
  };
}
const _m = 1.35, wm = 1.55, ym = 1.1, xm = 25, km = 15;
function Sm({ size: e, speed: t }, r, a, s = !1) {
  const o = s ? xm : km, l = a / 1e3, i = Math.log(e / r), c = (t + o * i) * l, d = Math.exp(-o * l), u = (i + c) * d, f = (t - o * c) * d;
  return Math.abs(u) < 4e-4 && Math.abs(f) < 0.01 ? { size: r, speed: 0 } : { size: r * Math.exp(u), speed: f };
}
function Ii(e, t, r = null) {
  const a = t > e, s = (i, c) => a ? i / c : c / i, o = Fl.filter((i) => s(i, e) > 1);
  a || o.reverse();
  const l = o.filter((i) => s(i, e) <= (r ? wm : _m));
  return r ? l.find((i) => s(r(i), r(e)) >= ym) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const Di = (e, t, r) => Math.log(e / t) / Math.log(r / t);
function Mm(e, t) {
  if (!e) return 1;
  const r = Math.min(1, Math.max(0, (e < 0 ? 1 - t : t) * 1.3 - 0.3));
  return r * r * (3 - 2 * r);
}
function Em({ middle: e, y: t, whole: r, head: a, foot: s, vh: o }) {
  return Math.min(a, Math.max(o - s - r, t - e));
}
function Tm(e, t, r, a) {
  const s = (_, b) => {
    const k = _.rows[b];
    return Mr(k, _.items, _.width, _.look).map(({ index: S, x: A, w: C, dy: I }) => ({
      index: S,
      x: A,
      y: k.top + I,
      w: C,
      h: k.height - I,
      top: k.top
    }));
  }, o = bn(e.rows, ...r), l = bn(t.rows, ...a);
  if (!o || !l) return [];
  const i = Math.min(e.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(e.rows[o[1]].to, t.rows[l[1]].to), { ofA: d, ofB: u } = Rm(e.rows, t.rows, i, c, e.middle, r[1] - r[0]), f = [], h = ({ x: _, w: b }) => _ + b <= 0 || _ >= e.width, v = (_, [b, k]) => _.top + _.height >= b && _.top <= k;
  for (const [_, b] of d) {
    if (!v(e.rows[_], r) && !v(t.rows[b], a)) continue;
    const k = s(e, _), S = s(t, b), A = Math.max(k[0].index, S[0].index), C = Math.min(k[k.length - 1].index, S[S.length - 1].index), I = (D, U) => D[U - D[0].index];
    for (const D of k) {
      const { index: U } = D, O = U >= A && U <= C, L = U < A ? A : C, T = O ? I(S, U) : Fi(D, I(k, L), I(S, L));
      f.push({ index: U, a: D, b: T, only: O ? 0 : -1, fade: O || h(T) ? 0 : -1 });
    }
    for (const D of S) {
      const { index: U } = D;
      if (U >= A && U <= C) continue;
      const O = U < A ? A : C, L = Fi(D, I(S, O), I(k, O));
      f.push({ index: U, a: L, b: D, only: 1, fade: h(L) ? 0 : 1 });
    }
  }
  const y = (_, b, k, S, A) => {
    const [C, I] = ho(_.rows, i, c);
    for (let D = C; D <= I; D++) {
      if (S.has(D) || !v(_.rows[D], k)) continue;
      const U = Pm(_, b, S, D);
      for (const O of s(_, D)) {
        const L = U(O);
        f.push({ index: O.index, a: A < 0 ? O : L, b: A < 0 ? L : O, only: A, fade: A });
      }
    }
  };
  return y(e, t, r, d, -1), y(t, e, a, u, 1), f;
}
function ho(e, t, r) {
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
function Am(e, t, r) {
  let [a] = ho(e, t, r), s = 0;
  for (; e[a] && e[a].from < r; a++)
    s += (Math.min(r, e[a].to) - Math.max(t, e[a].from)) * Math.log(e[a].height);
  return Math.exp(s / (r - t));
}
function Rm(e, t, r, a, s = 0, o = 1 / 0) {
  const [l, i] = ho(e, r, a), [c, d] = ho(t, r, a), u = [];
  for (let v = l, y = c; v <= i && y <= d; ) {
    const _ = Math.min(e[v].to, t[y].to) - Math.max(e[v].from, t[y].from), b = Math.abs(e[v].top + e[v].height / 2 - s);
    _ > 0 && u.push({ i: v, j: y, worth: _ / (1 + 2 * b / o) }), e[v].to < t[y].to ? v++ : y++;
  }
  u.sort((v, y) => y.worth - v.worth);
  const f = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: v, j: y } of u)
    f.has(v) || h.has(y) || (f.set(v, y), h.set(y, v));
  return { ofA: f, ofB: h };
}
function Fi(e, t, r) {
  const a = r.h / t.h, o = e.x > t.x ? r.x + r.w + (e.x - t.x - t.w) * a : r.x + (e.x - t.x) * a, l = r.top;
  return { x: o, y: l + (e.y - e.top) * a, w: e.w * a, h: e.h * a, top: l };
}
function Pm(e, t, r, a) {
  const s = t.size / e.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let v = a + h; e.rows[v] && Math.abs(v - a) < 12; v += h)
      if (r.has(v)) return { here: o(e.rows[v]), there: o(t.rows[r.get(v)]) };
    return null;
  }, i = o(e.rows[a]), c = l(-1), d = l(1), u = c ?? d ?? { here: e.middle, there: t.middle }, f = c && d ? c.there + (d.there - c.there) * (i - c.here) / (d.here - c.here) : u.there + (i - u.here) * s;
  return (h) => ({ ...h, y: h.y + f - i, top: h.top + f - i });
}
const ji = 2500, zm = 6e4, Cm = 1500, Bi = 2, Om = 200, qi = 0.5, Lm = 2, Nm = 2, Im = 3e3, Dm = 4, Hi = 1, Uo = 2, Yi = 4, Fm = 3e7, Bs = 1.2, qs = 110, jm = 40, Bm = 2200, Ui = 120, qm = 450, Hm = 4, Ym = 80, Ki = 150, Um = 900, Km = 4, Wm = 400, Wi = 4, Gi = 1, Gm = 200, Xt = /* @__PURE__ */ new WeakMap();
function Xm(e) {
  return Xt.get(e).photo.getBoundingClientRect();
}
function Vm(e) {
  const { cards: t, photo: r, deck: a } = Xt.get(e), s = /* @__PURE__ */ new Map(), o = r.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: d, h: u }] of a?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, d, u));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function Zm(e, t, r) {
  const a = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], d = [];
  let u = null;
  const f = bm(Si);
  let h = 0, v = r.look ?? "plain", y = v, _ = r.order ?? null, b = r.beside ?? !1, k = r.tall ?? ja, S = Ta(k), A = 0, C = null, I = null, D = null, U = null, O = !1, L = !1, T = 0, q = 0, B = 0, Z = r.onState || (() => {
  }), J = !0, we = 0, re = !1, ie = !1, oe = null, he = !1;
  function Ee(m) {
    if (T <= 0) return;
    const E = s.length, P = Ce ? Ce.began : S;
    if (h = Xs(s, a, h, T, m, v, _, b, P), s.length > E) {
      const N = s[s.length - 1];
      A = N.top + N.height + $t;
      for (const G of s.slice(E)) o.push(...Do(G, a, T, v));
    }
    _e();
  }
  function se() {
    if (I === null || O || T <= 0 || h >= I) return 0;
    const m = s.length ? h / s.length : Math.max(1, T / S), E = s.length ? A / s.length : S + $t, P = Math.round((I - h) / m * E);
    return Math.max(0, Math.min(P, Fm - A));
  }
  function _e() {
    e.style.height = A + se() + "px", t.style.top = Math.max(0, A - 1) + "px";
  }
  function Q() {
    return window.scrollY - e.offsetTop;
  }
  function ye(m) {
    for (const G of [c, i])
      for (let p = G.length - 1; p >= 0; p--)
        if (G[p].classList.contains("stacked") === m) return G.splice(p, 1)[0];
    const E = document.createElement("div");
    E.className = m ? "tile stacked" : "tile", E.tabIndex = -1;
    const P = document.createElement("div");
    P.className = "tile-photo";
    const N = document.createElement("img");
    return N.decoding = "async", N.draggable = !1, N.addEventListener("load", () => {
      Xt.get(E).thumbed = !0, ot(E);
    }), N.addEventListener("error", () => E.classList.add("missing")), P.appendChild(N), E.appendChild(P), Xt.set(E, { img: N, photo: P, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), r.extend && r.extend(E), E;
  }
  function me(m, E, P = !1) {
    const N = Xt.get(E);
    for (const G of [N.img, ...N.cards.map((p) => p.firstChild)])
      G.complete || G.removeAttribute("src");
    if (tt(N), N.deck?.hide(), N.asked = N.thumbed = !1, E.classList.remove("loaded", "missing", "error", "found"), N.photo.style.backgroundImage = "", l.delete(m), ve.delete(m), N.kept = P && !E.contains(document.activeElement), N.kept) {
      c.push(E);
      return;
    }
    E.remove(), i.push(E);
  }
  function Se(m) {
    const E = Xt.get(m);
    if (!E.asked) return;
    E.cards.slice(0, E.frames.length).every((N) => N.firstChild.complete) && m.classList.add("dealt");
  }
  function pe(m, E) {
    const P = Xt.get(m);
    for (!u && !P.deck && (P.deck = f.create(), m.insertBefore(P.deck.el, P.photo)); u && P.cards.length < E; ) {
      const N = document.createElement("div");
      N.className = "print", N.hidden = !0;
      const G = document.createElement("img");
      G.decoding = "async", G.draggable = !1, G.fetchPriority = "low", G.addEventListener("load", () => {
        N.classList.add("in"), Se(m);
      }), G.addEventListener("error", () => Se(m)), N.appendChild(G), m.insertBefore(N, m.firstChild), N.style.setProperty("--deep", String(P.cards.length + 1)), P.cards.push(N);
    }
    P.tally || (P.tally = document.createElement("span"), P.tally.className = "tally-chip", P.tally.textContent = "0", P.photo.appendChild(P.tally));
  }
  function Oe(m, E, P, N, G) {
    const p = Xt.get(m);
    P.length && pe(m, P.length), m.classList.remove("dealt"), p.frames = u ? P : [], p.w = N, p.h = G, !u && P.length && p.deck.show(P, N, G, v, $(E));
    for (const R of p.cards)
      R.hidden || (R.hidden = !0, R.className = "print");
    p.tally && (p.tally.firstChild.data = String(E.n));
  }
  function Re(m, E) {
    const P = Dl(v, m.frames.length, m.w, m.h);
    m.frames.forEach((N, G) => {
      const p = m.cards[G];
      p.dataset.id = String(N.id), p.className = E ? "print" : "print prompt", p.style.setProperty("--rest", Le(P[G].rest)), p.style.setProperty("--open", Le(P[G].open)), p.hidden = !1, p.firstChild.src = Si(N.s);
    });
  }
  const xe = /* @__PURE__ */ new Set(), Te = /* @__PURE__ */ new Map();
  let W = 0;
  const ze = (m, E) => r.sharp && !xe.has(m.s) && ig(m, E.w, E.h, devicePixelRatio);
  function Ze(m = Q(), E = window.innerHeight) {
    if (!r.sharp || !J || Ce || u && Ne >= Bs) return;
    const P = u ? 0 : Math.min(E, Ne * Ki) * (re ? -1 : 1), N = [];
    for (const [G, p] of l) {
      const R = Xt.get(p), X = a[G];
      if (!R.edge && !ze(X, R)) continue;
      const be = R.y + R.h / 2 - m - E / 2, Me = Math.abs(be - P) - R.h / 2, rt = Math.max(R.w, R.h) * devicePixelRatio;
      R.edge && Me > E * 2 ? (tt(R), ot(p)) : Qr(rt) > R.edge && Me < E && N.push({ el: p, item: X, away: Me, long: rt });
    }
    N.sort((G, p) => G.away - p.away);
    for (const { el: G, item: p, long: R } of N.slice(0, Hm - W)) dt(G, p.s, R);
  }
  async function dt(m, E, P) {
    const N = Xt.get(m), G = new Image();
    Ue(N), N.coming = G;
    const p = new Promise((R, X) => N.halt = X);
    N.edge = Qr(P), G.alt = "", G.draggable = !1, G.src = co(E, P), W++;
    try {
      const R = G.decode().catch((X) => {
        if (N.coming !== G || _n || N.edge === Qr(1 / 0)) throw X;
        return N.edge = Qr(1 / 0), G.src = co(E), G.decode();
      });
      await Promise.race([R, p]), N.coming === G && et(N, E, G);
    } catch {
      N.coming === G && (N.coming = null, N.sharp || (N.edge = 0, xe.add(E)));
    }
    ot(m), W--, Ze(pt.top, pt.vh);
  }
  function et(m, E, P) {
    m.sharp?.remove(), m.sharp = P, m.coming = null, m.img.after(P), Te.delete(E), Te.set(E, { img: P, edge: m.edge }), Te.size > Ym && Te.delete(Te.keys().next().value);
  }
  function Ue(m) {
    m.coming?.removeAttribute("src"), m.coming = null, m.halt?.();
  }
  function tt(m) {
    m.sharp?.remove(), Ue(m), m.sharp = null, m.edge = 0;
  }
  function ot(m) {
    const E = Xt.get(m), P = a[Number(m.dataset.index)];
    if (!P || !E.thumbed) return;
    const N = !E.sharp && m.classList.contains("backed") && u?.clear(P.s) && ze(P, E);
    m.classList.toggle("loaded", !N);
  }
  let nt = null, ft = 0;
  function kt(m, E) {
    if (!u) return;
    const P = Ne === 0;
    if (clearTimeout(ft), P || (ft = setTimeout(() => {
      !J || Ce || (Ne = 0, kt(Q(), window.innerHeight));
    }, qs)), nt && nt.tall === S && nt.still === P && nt.count === s.length && Math.abs(nt.top - m) < E / 4) return;
    nt = { top: m, tall: S, still: P, count: s.length };
    const G = re ? -1 : 1, p = m + E / 2 + Ne * Ki * G, [R, X] = re ? [Wi, Gi] : [Gi, Wi], be = bn(s, p - E * (0.5 + R), p + E * (0.5 + X));
    if (!be) return u.want([]);
    const Me = [];
    for (let it = be[0]; it <= be[1]; it++) {
      const mt = s[it], ct = (mt.top + mt.height / 2 - p) * G;
      Me.push({ row: mt, away: ct < 0 ? -ct * 2 : ct });
    }
    Me.sort((it, mt) => it.away - mt.away);
    const rt = [];
    for (const { row: it } of Me)
      for (const { index: mt, w: ct } of Mr(it, a, T, v))
        (gl(Math.max(ct, it.height) * devicePixelRatio) || P && rt.length < Gm) && rt.push(a[mt].s);
    u.want(rt);
  }
  const Le = ({ y: m, s: E }) => `translateY(${m.toFixed(2)}px) scale(${E.toFixed(4)})`;
  let Ke = 0;
  function $e(m = Q()) {
    if (clearTimeout(Ke), Ke = 0, v === "plain" || !J || !u) return;
    const E = window.innerHeight, P = m - E / 2, N = bn(s, P, P + E * 2);
    if (N)
      for (let G = s[N[0]].from; G < s[N[1]].to; G++) {
        const p = Xt.get(l.get(G));
        if (!p || p.asked || (p.asked = !0, !p.frames.length)) continue;
        const R = l.get(G).classList.contains("backed");
        Re(p, Ne === 0 && !p.kept && !R && K.has(G));
      }
  }
  let ut = 0, Xe = 0, Ne = 0, pt = { top: 0, vh: window.innerHeight };
  function Ct({ top: m, vh: E }) {
    Ne < Bs ? ($e(m), Ze(m, E)) : (u || Ze(m, E), clearTimeout(Ke), Ke = setTimeout(() => {
      Ne = 0, $e(), Ze();
    }, qs));
  }
  function Bt(m, E, P, N, G, p) {
    let R = l.get(m);
    const X = a[m];
    if (ve.delete(m)) {
      const be = Xt.get(R);
      be.w = N, be.h = G, be.deck?.resize(N, G), R.classList.contains("loaded") || d.push(m);
    }
    if (!R) {
      const be = hl(v, X);
      R = ye(be.length > 0), R.dataset.index = String(m);
      const Me = Xt.get(R).img;
      Oe(R, X, be, N, G), Me.fetchPriority = p ? "high" : "low", R.classList.remove("loaded", "missing"), Me.src = ds(X.s), Me.complete && Me.naturalWidth && (Xt.get(R).thumbed = !0, R.classList.add("loaded"));
      const rt = u?.has(X.s) ?? !1;
      R.classList.toggle("backed", rt);
      const it = ze(X, Xt.get(R)) ? Te.get(X.s) : null;
      it && !it.img.isConnected && it.edge >= Qr(Math.max(N, G) * devicePixelRatio) && (Xt.get(R).edge = it.edge, et(Xt.get(R), X.s, it.img)), rt || d.push(m), r.fill && r.fill(R, X), V(R), R.isConnected || e.appendChild(R), l.set(m, R);
    }
    Xt.get(R).y = P, R.style.width = N + "px", R.style.height = G + "px", R.style.transform = "translate(" + E + "px," + P + "px)";
  }
  function V(m) {
    Xt.get(m).deck?.wash(m.dataset.selected === "on" && e.classList.contains("selecting"));
  }
  function $(m) {
    return m.tint === void 0 && (m.tint = m.th ? r.average(m.th) : null), m.tint;
  }
  function ke(m, E) {
    E.th && (E.url === void 0 && (E.url = r.thumbHash(E.th)), E.url && (Xt.get(m).photo.style.backgroundImage = "url(" + E.url + ")"));
  }
  function De() {
    B = 0;
    const m = performance.now() + Dm, E = [];
    for (const N of d) {
      const G = l.get(N);
      G && !G.classList.contains("loaded") && E.push(N);
    }
    E.sort((N, G) => Number(K.has(G)) - Number(K.has(N)));
    let P = 0;
    for (; P < E.length && performance.now() < m; ) {
      const N = E[P++];
      ke(l.get(N), a[N]);
    }
    d.length = 0;
    for (const N of E.slice(P)) d.push(N);
    d.length && (B = requestAnimationFrame(De));
  }
  const Qe = /* @__PURE__ */ new Map(), at = [];
  let We = "";
  function F(m, E) {
    const P = o.length ? bn(o, m - E, m + E * 2) : null, N = P ? P.join() : "";
    if (N !== We) {
      We = N;
      for (const [G, p] of Qe)
        P && G >= P[0] && G <= P[1] || (Qe.delete(G), p.remove(), at.push(p));
      for (let G = P?.[0] ?? 0; P && G <= P[1]; G++) {
        if (Qe.has(G)) continue;
        const p = o[G], R = at.pop() ?? r.makeHead();
        R.dataset.head = String(G), ge(R, p), e.appendChild(R), Qe.set(G, R);
      }
    }
  }
  function ge(m, E) {
    m.style.width = E.w + "px", m.style.height = E.height + "px", m.style.transform = "translate(" + E.x + "px," + E.top + "px)", r.fillHead(m, E, ee(E.at));
  }
  function Ae() {
    for (const m of Qe.values())
      m.remove(), at.push(m);
    Qe.clear(), o.length = 0, We = "";
  }
  function ee(m) {
    const E = xr(a, m, _);
    let P = m + 1;
    for (; P < a.length && xr(a, P, _) === E; ) P++;
    return a.slice(m, P);
  }
  let ue = 0;
  const ve = /* @__PURE__ */ new Set(), K = /* @__PURE__ */ new Set();
  let de = 0, Fe = 0;
  function Ve(m, E, P) {
    cancelAnimationFrame(de), de = 0;
    const N = P ? 1 / 0 : performance.now() + Nm, G = s[m[0]].from, p = s[m[1]].to, R = [];
    for (const ht of l.keys()) (ht < G || ht >= p) && R.push(ht);
    const X = [];
    for (let ht = m[0]; ht <= m[1]; ht++) X.push(ht);
    const be = window.innerHeight, Me = (ht) => ht.top < E + be && ht.top + ht.height > E, rt = (ht) => Me(ht) ? 0 : ht.top < E === re ? 1 : 2;
    X.sort((ht, Ft) => rt(s[ht]) - rt(s[Ft]) || (re ? Ft - ht : ht - Ft)), K.clear();
    for (const ht of X) {
      if (!Me(s[ht])) break;
      for (let Ft = s[ht].from; Ft < s[ht].to; Ft++) K.add(Ft);
    }
    let it = !1, mt = 0;
    const ct = !Be(E, be);
    for (const ht of X) {
      const Ft = s[ht];
      if (!(!ve.size && l.has(Ft.from) && l.has(Ft.to - 1))) {
        if (!(ct && Me(Ft)) && N < 1 / 0 && (it = mt++ >= Lm || performance.now() > N))
          break;
        for (let gn = Ft.from; gn < Ft.to && R.length; gn++) {
          const Ht = R.pop();
          me(Ht, l.get(Ht), !0);
        }
        Ge(Ft, Me(Ft));
      }
    }
    for (const ht of c) ht.remove();
    for (i.push(...c.splice(0)); R.length && !(it ||= performance.now() > N); ) {
      const ht = R.pop();
      me(ht, l.get(ht));
    }
    it && (de = requestAnimationFrame(() => Pe())), d.length && !B && (B = requestAnimationFrame(De));
  }
  function Ge(m, E) {
    for (const P of Mr(m, a, T, v))
      Bt(P.index, P.x, m.top + P.dy, P.w, m.height - P.dy, E);
  }
  function Pe(m = !1) {
    if (!J || Ce) return;
    const E = window.innerHeight, P = window.scrollY, N = P - e.offsetTop, G = performance.now();
    if (pt = { top: N, vh: E }, P !== ut) {
      re = P > 0 && P < ut;
      const Me = Math.max(1, G - Xe);
      Ne += (Math.abs(P - ut) / Me - Ne) * (1 - Math.exp(-Me / jm)), ut = we = P, Xe = G;
    } else G - Xe >= qs && (Ne = 0);
    u?.paint({
      rows: s,
      items: a,
      width: T,
      look: v,
      top: N,
      upward: re,
      vh: E,
      whole: A,
      between: (Me, rt) => bn(s, Me, rt)
    }), kt(N, E), F(N, E);
    const p = Be(N, E), R = p ? qi : re ? Uo : Hi, X = p ? qi : re ? Hi : Uo, be = bn(s, N - E * R, N + E * (1 + X));
    if (be) {
      if (P !== ue && (ue = P, Lt = re ? Math.max(0, s[be[0]].from - Om) : s[be[0]].from), clearTimeout(Fe), !m && Ne >= Bs && p) {
        clearTimeout(Ke), Fe = setTimeout(Pe, qs);
        return;
      }
      Ve(be, N, m), He(be, E), Ct(pt);
    }
  }
  const je = /* @__PURE__ */ new Map();
  function He(m, E) {
    if (u || !r.readAhead || Ne < Bs) return;
    const P = re ? -1 : 1, N = Math.min(Ne * Um, E * Km), G = s[re ? m[0] : m[1]];
    for (let p = (re ? m[0] : m[1]) + P; s[p] && !(Math.abs(s[p].top - G.top) > N); p += P)
      for (let R = s[p].from; R < s[p].to; R++) {
        const { s: X } = a[R];
        if (je.has(X)) continue;
        const be = new Image();
        be.fetchPriority = "low", be.src = ds(X), je.set(X, be);
      }
    for (const [p, R] of je) {
      if (je.size <= Wm) break;
      R.complete || R.removeAttribute("src"), je.delete(p);
    }
  }
  function Be(m, E) {
    const P = u && bn(s, m, m + E);
    if (!P) return !1;
    const N = s[P[0]].from, G = s[P[1]].to;
    let p = 0;
    for (let R = N; R < G; R++) u.has(a[R].s) || p++;
    return p <= (G - N) * 0.1;
  }
  function st(m = Q()) {
    return T <= 0 || !J ? !1 : A - (m + window.innerHeight) < ji;
  }
  function gt() {
    return r.readAhead && J && T > 0 && !O && a.length < zm;
  }
  function lt() {
    gt() ? Rt(!0) : u ? u.load() : vt();
  }
  function vt() {
    for (let m = 0; m < Bi; m++) fr();
  }
  let At = Promise.resolve();
  function Rt(m = !1) {
    return L || O || he || (L = !0, At = xt(m)), At;
  }
  function It(m) {
    typeof m.stacks == "number" ? (I = m.stacks, D = typeof m.total == "number" ? m.total : null, U = m.stacked ?? null) : typeof m.total == "number" && (I = m.total);
  }
  function Wt(m, E) {
    for (const P of m.photos) a.push(P);
    C = m.next, O = C === null, It(m), Ee(O), u?.spoil(), Pe(), u?.load(), Z({ loading: !E, count: a.length, exhausted: O, total: I, tiles: D, stacked: U });
  }
  async function fe() {
    const m = q, E = oe;
    let P = !1;
    Z({ loading: !0, exhausted: !1 });
    try {
      const N = await r.fetchPage(null);
      if (m !== q) return;
      const G = [];
      Xs(G, N.photos, 0, T, N.next === null, v, E.order, E.beside, S);
      const p = G.findIndex((X) => X.top > window.innerHeight - e.offsetTop), R = N.photos.slice(0, G[p < 0 ? G.length - 1 : p]?.to ?? 0);
      if (await Ie(R, E.pictures), m !== q) return;
      Ye(E.order, E.beside), Wt(N, !1);
    } catch (N) {
      if (P = !0, m !== q) return;
      Ye(E.order, E.beside), Z({ error: String(N) });
    } finally {
      m === q && (L = !1, Z({ loading: !1, count: a.length, exhausted: O, total: I, tiles: D, stacked: U }), !P && !O && st() ? Rt() : P || lt());
    }
  }
  function Ie(m, E) {
    const P = m.filter(({ s: N }) => !u?.has(N)).map(({ s: N }) => {
      const G = new Image();
      return E.push(G), G.fetchPriority = "high", G.src = ds(N), G.decode().catch(() => {
      });
    });
    return Promise.race([Promise.all(P), new Promise((N) => setTimeout(N, Cm))]);
  }
  function Ye(m, E) {
    oe = null, zr(), _ = m, b = E;
    for (const [P, N] of Array.from(l)) me(P, N);
    a.length = 0, s.length = 0, Ae(), d.length = 0, h = 0, A = 0, un = yn = null, C = null, I = null, D = null, U = null, O = !1, e.style.height = "0px", u?.spoil(), we = 0, J && window.scrollTo(0, 0);
  }
  async function xt(m) {
    const E = q;
    let P = !1;
    Z({ loading: !m, count: a.length, exhausted: O, total: I, tiles: D, stacked: U });
    try {
      do {
        const N = await r.fetchPage(C);
        if (E !== q) return;
        Wt(N, m);
      } while (!O && st());
    } catch (N) {
      P = !0, E === q && Z({ error: String(N) });
    } finally {
      E === q && (L = !1, Z({ loading: !1, count: a.length, exhausted: O, total: I, tiles: D, stacked: U }), P || lt());
    }
  }
  const Ut = /* @__PURE__ */ new Set();
  let Gt = 0, Lt = 0;
  function qt(m) {
    for (let E = 0; E < a.length; E++) {
      Lt >= a.length && (Lt = 0);
      const P = m(a[Lt]);
      if (P) return P;
      Lt++;
    }
    return null;
  }
  const zn = () => qt(({ s: m }) => Ut.has(m) || u?.has(m) ? null : m);
  function tr(m) {
    const E = /* @__PURE__ */ new Set(), P = ({ s: p }) => !E.has(p) && !u.asked(p), N = (p) => P(p) ? p.s : null, G = (p) => hl(v, p).find(P)?.s;
    for (const p of [N, G])
      for (let R; E.size < m && (R = qt(p)); ) E.add(R);
    return [...E];
  }
  async function fr() {
    if (!r.readAhead || r.sparing || Gt >= Bi) return;
    Gt++;
    let m = 0;
    for (let E; J && !L && m < 3 && (E = zn()) !== null; ) {
      Ut.add(E);
      try {
        await (await fetch(ds(E), { priority: "low" })).arrayBuffer(), m = 0;
      } catch {
        m++, Ut.delete(E), await new Promise((P) => setTimeout(P, 1e3));
      }
    }
    Gt--;
  }
  let ln = 0;
  function cn() {
    J && (we = window.scrollY, !ln && (ln = requestAnimationFrame(() => {
      ln = 0;
      const m = Q();
      Pe(), jt && ga(), st(m) && Rt();
    })));
  }
  let un = null;
  function In() {
    const m = bn(s, Q(), Q() + window.innerHeight), E = [];
    if (m)
      for (const P of s.slice(m[0], m[1] + 1))
        for (let N = P.from; N < P.to; N++)
          E.push({ id: a[N].id, at: N, offset: P.top - Q() });
    return E;
  }
  function Hr() {
    if (un?.y === window.scrollY) return [un.anchor];
    const m = In(), E = m.filter((P) => P.offset >= e.offsetTop);
    return E.length ? E : m;
  }
  function Pr(m, E = null) {
    zr(), yn = nt = null;
    const P = E ?? In(), N = !u && !m && v === y;
    y = v;
    for (const [X, be] of Array.from(l))
      N && !be.classList.contains("backed") ? ve.add(X) : me(X, be);
    s.length = 0, Ae(), d.length = 0, h = 0, A = 0, u?.spoil();
    const G = P.find((X) => X.offset >= e.offsetTop) ?? P[0];
    let p = un && un.y === window.scrollY ? un.anchor : G;
    if (m) {
      m();
      const X = new Map(a.flatMap((Me, rt) => (Me.m ?? [Me]).map((it) => [it.id, rt]))), be = P.filter((Me) => X.has(Me.id)).map((Me) => ({ ...Me, at: X.get(Me.id), by: Math.abs(X.get(Me.id) - Me.at) }));
      p = be.reduce((Me, rt) => rt.by < Me.by ? rt : Me, be[0]);
    }
    Ee(O);
    const R = p && s.find((X) => X.to > p.at);
    R && window.scrollY > 0 ? (window.scrollTo(0, R.top + e.offsetTop - p.offset), un = { anchor: p, y: window.scrollY }) : un = null, Pe(!0);
    for (const X of ve) me(X, l.get(X));
    r.laid?.(), st() && Rt();
  }
  let Ce = null, yn = null;
  const En = () => J && u !== null && Be(Q(), window.innerHeight);
  function hr(m, E) {
    const P = m.rows.find((N) => N.to > E.at) ?? m.rows[m.rows.length - 1];
    return m.middle = E.at < 0 ? 0 : P.top + P.height / 2, m;
  }
  function Ba(m) {
    const E = -ua(m), P = bn(m.rows, E, E + window.innerHeight) ?? [0, 0], { from: N } = m.rows[P[0]], { to: G } = m.rows[P[1]];
    return (p) => Am(Yr(p).rows, N, G);
  }
  function Yr(m) {
    let E = Ce.views.get(m);
    if (E) return E;
    E = m === Ce.began ? { rows: s, packed: h } : { rows: [] }, E.packed ??= Xs(E.rows, a, 0, T, O, v, _, b, m);
    const P = E.rows[E.rows.length - 1];
    return Object.assign(E, { size: m, items: a, width: T, look: v, whole: P.top + P.height + $t }), Ce.views.set(m, hr(E, Ce.anchor)), E;
  }
  function Ms() {
    const m = window.scrollY;
    if (!Ce && yn?.y === m) return yn.anchor;
    if (m <= 0) return { at: -1, y: e.offsetTop };
    const E = (e.offsetTop + window.innerHeight) / 2, [P] = bn(s, Q() + E, Q() + E), N = (p) => Math.abs(p.x + p.w / 2 - T / 2), { index: G } = Mr(s[P], a, T, v).reduce((p, R) => N(R) < N(p) ? R : p);
    return { at: G, y: s[P].top + s[P].height / 2 - Q() };
  }
  function Es(m) {
    const E = performance.now();
    if (!Ce) {
      const P = Ms(), N = e.offsetTop;
      Ce = {
        began: S,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: P,
        size: S,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: E,
        head: N,
        foot: document.documentElement.scrollHeight - N - e.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Ts)
      }, Ce.a = Yr(S), clearTimeout(Fe), clearTimeout(Ke), cancelAnimationFrame(de);
    }
    Ce.dragged = E - Ce.since < Ui, Ce.since = E, k = m, S = Ta(m);
  }
  const ua = (m) => Em({
    middle: m.middle,
    y: Ce.anchor.y,
    whole: m.whole,
    head: Ce.head,
    foot: O ? Ce.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ko(m) {
    const E = Ce.dragged && m - Ce.since < Ui;
    let P = E ? k : S;
    if (Ce.b && !E) {
      const { a: { size: N }, b: { size: G } } = Ce;
      if (P > Math.min(N, G) && P < Math.max(N, G)) {
        const p = Ba(Ce.a);
        P = Di(p(S), p(N), p(G)) < 0.5 ? N : G;
      }
    }
    for (Object.assign(Ce, Sm(Ce, P, Math.min(40, m - Ce.then), E), { then: m }); ; ) {
      if (!Ce.b) {
        const { size: G, a: p } = Ce;
        if (G === p.size) return 0;
        const R = G > p.size ? Math.max(G, P) : Math.min(G, P), X = Ii(p.size, R, E ? Ba(p) : null);
        if (X === null) return 0;
        Ce.b = Yr(X);
      }
      const N = Di(Ce.size, Ce.a.size, Ce.b.size);
      if (N > 0 && N < 1) return N;
      N >= 1 && (Ce.a = Ce.b), Ce.b = null;
    }
  }
  function Ts() {
    const m = performance.now(), E = window.innerHeight, P = window.scrollY;
    if (Math.abs(P - Ce.y) > E) {
      Ce.anchor = Ms();
      for (const rt of Ce.views.values()) hr(rt, Ce.anchor);
      Ce.near = Ce.ahead = null;
    } else P !== Ce.y && (Ce.anchor = { ...Ce.anchor, y: Ce.anchor.y - (P - Ce.y) });
    Ce.y = P;
    const N = ko(m), { a: G } = Ce, p = Ce.b ?? G, R = [G, p].map(ua), X = (rt) => rt?.a === G && rt.b === p && rt.spans.every(([it, mt], ct) => -R[ct] >= it && E - R[ct] <= mt);
    X(Ce.near) ? Ce.b && fa(E) : (Ce.near = X(Ce.ahead) ? Ce.ahead : da(G, p, E), Ce.ahead = null, qa(Ce.near, E), ha());
    const { near: be } = Ce, Me = P - Ce.head;
    e.classList.add("zooming"), u.glide(be, R.map((rt, it) => rt + be.down[it]), N, { width: T, top: Me, vh: E }), Ya(R, N, Me), !Ce.b && Ce.size === S && m - Ce.since > qm ? va() : Ce.frame = requestAnimationFrame(Ts);
  }
  function da(m, E, P) {
    const N = P * 0.4, G = [m, E].map(ua).map((X) => [-X - N, P - X + N]), p = Tm(m, E, G[0], G[1]), R = Ha(E, 1, p);
    return m !== E && R.push(...Ha(m, 0, p)), { a: m, b: E, near: p, items: a, look: v, down: G.map(([X]) => X), spans: G, signs: R };
  }
  function qa(m, E) {
    const [{ down: P }, N] = [m, E / 2 + E * 0.4], G = [];
    for (const { index: p, a: R, b: X } of m.near)
      gl(Math.max(R.w, R.h, X.w, X.h) * devicePixelRatio) && G.push({ s: a[p].s, away: Math.abs(X.y + X.h / 2 - P[1] - N) });
    nt = null, u.want(G.sort((p, R) => p.away - R.away).map(({ s: p }) => p));
  }
  function fa(m) {
    if (Ce.ahead) return;
    const { a: E, b: P } = Ce, N = P.size > E.size ? 1 / 0 : 0;
    let G = !1;
    const p = Ba(P), R = Ii(P.size, N, (X) => Ce.views.has(X) ? p(X) : G ? N : (G = !0, p(X)));
    R !== null && !G && (Ce.ahead = da(P, Yr(R), m));
  }
  function ha() {
    for (const { el: m } of Ce.signs) m.remove();
    Ce.signs = Ce.near.signs, e.append(...Ce.signs.map(({ el: m }) => m));
  }
  function Ha(m, E, P) {
    const N = /* @__PURE__ */ new Map();
    for (const be of P)
      (E ? be.only >= 0 : be.only < 0) && N.set(be.index, be);
    const G = [];
    if (!N.size) return G;
    const p = Math.max(...N.keys()), R = Math.min(...N.keys()), X = m.rows.filter((be) => be.to > R && be.from <= p);
    for (const be of X.flatMap((Me) => Do(Me, a, T, v))) {
      const Me = N.get(be.at);
      if (!Me) continue;
      const rt = r.makeHead();
      rt.classList.add("adrift"), ge(rt, be);
      const it = E ? Me.b : Me.a;
      G.push({ el: rt, box: Me, right: be.x - it.x, down: be.top - it.top });
    }
    return G;
  }
  function Ya(m, E, P) {
    for (const { el: N, box: G, right: p, down: R } of Ce.signs) {
      const X = G.a.top + m[0], be = G.a.x + (G.b.x - G.a.x) * E + p, Me = X + (G.b.top + m[1] - X) * E + R + P;
      N.style.transform = "translate(" + be.toFixed(2) + "px," + Me.toFixed(2) + "px)", G.only && (N.style.opacity = Mm(G.only, E).toFixed(3));
    }
  }
  function zr() {
    if (Ce) {
      cancelAnimationFrame(Ce.frame);
      for (const { el: m } of Ce.signs) m.remove();
      Ce = null, e.classList.remove("zooming"), u?.rest();
    }
  }
  function va() {
    const { a: m, anchor: E } = Ce, P = Math.round(Ce.head - ua(m));
    if (zr(), m.rows !== s) {
      for (const [N, G] of Array.from(l)) me(N, G);
      Ae(), d.length = 0, s.length = 0;
      for (const N of m.rows) {
        s.push(N);
        for (const G of Do(N, a, T, v)) o.push(G);
      }
      h = m.packed, A = m.whole, Ee(O);
    }
    if (un = null, !J) {
      we = P;
      return;
    }
    window.scrollY !== P && window.scrollTo(0, P), ut = we = window.scrollY, Xe = performance.now(), Ne = 0, yn = { anchor: E, y: window.scrollY }, Pe(), r.laid?.(), st() && Rt();
  }
  function Ur() {
    Ce && (Ce.a = Yr(S), va());
  }
  async function So() {
    const m = ++q;
    L = !0, Z({ loading: !0 });
    const E = () => {
      if (!r.readAhead) return a.length;
      const X = bn(s, Q(), Q() + window.innerHeight * (1 + Uo));
      return X ? s[X[1]].to : 0;
    }, P = [], N = /* @__PURE__ */ new Map(), G = () => {
      if (!he || window.scrollY <= 0) return P.length >= E();
      const X = Hr(), be = X.filter((Me) => N.has(Me.id)).map((Me) => N.get(Me.id));
      return be.length * 2 > X.length && P.length >= Math.max(...be) + 2 * In().length;
    };
    let p = null, R = !1;
    try {
      do {
        const be = await r.fetchPage(p);
        if (m !== q) return;
        for (const Me of be.photos) {
          if (he) for (const rt of Me.m ?? [Me]) N.set(rt.id, P.length);
          P.push(Me);
        }
        p = be.next, It(be);
      } while (p !== null && !G());
      const X = he ? Hr() : null;
      he = !1, L = !1, C = p, O = p === null, Pr(() => {
        a.length = 0;
        for (const be of P) a.push(be);
      }, X);
    } catch (X) {
      R = !0, m === q && Z({ error: String(X) });
    } finally {
      m === q && (R && (L = !1), Z({ loading: !1, count: a.length, exhausted: O, total: I, tiles: D, stacked: U }), R || lt());
    }
  }
  function As() {
    if (!J) return;
    const m = e.clientWidth;
    m === T || m <= 0 || (T = m, Pr());
  }
  let Ua = !1, jt = null, Cr = 0, Cn = null, Kr = !1;
  function Ka(m, E) {
    const P = e.getBoundingClientRect();
    return { x: m - P.left, y: E - P.top };
  }
  function Wa(m) {
    Cn || (Cn = document.createElement("div"), Cn.className = "marquee", e.appendChild(Cn)), Cn.hidden = !1, Cn.style.width = m.right - m.left + "px", Cn.style.height = m.bottom - m.top + "px", Cn.style.transform = "translate(" + m.left + "px," + m.top + "px)";
  }
  function ga() {
    if (!jt) return;
    const { x: m, y: E } = Ka(jt.cx, jt.cy);
    if (!jt.live) {
      if (Math.abs(m - jt.ax) < Yi && Math.abs(E - jt.ay) < Yi) return;
      jt.live = !0, r.sweepStart(jt.index === null ? null : a[jt.index], jt.index);
    }
    const P = {
      left: Math.min(jt.ax, m),
      right: Math.max(jt.ax, m),
      top: Math.min(jt.ay, E),
      bottom: Math.max(jt.ay, E)
    };
    Wa(P), r.sweepMove(Fo(s, a, T, P, v).map((N) => a[N]));
  }
  function Ga(m) {
    if (Ur(), Kr = !1, !Ua || m.button !== 0 || m.shiftKey) return;
    const { x: E, y: P } = Ka(m.clientX, m.clientY), G = Fo(s, a, T, { left: E, top: P, right: E, bottom: P }, v);
    jt = {
      ax: E,
      ay: P,
      cx: m.clientX,
      cy: m.clientY,
      index: G.length ? G[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Xa), window.addEventListener("pointerup", Or), window.addEventListener("pointercancel", Or);
  }
  function Xa(m) {
    jt && (jt.cx = m.clientX, jt.cy = m.clientY, !Cr && (Cr = requestAnimationFrame(() => {
      Cr = 0, ga();
    })));
  }
  function Or(m) {
    if (!jt) return;
    window.removeEventListener("pointermove", Xa), window.removeEventListener("pointerup", Or), window.removeEventListener("pointercancel", Or), cancelAnimationFrame(Cr), Cr = 0, jt.cx = m.clientX, jt.cy = m.clientY, ga();
    const E = jt.live;
    jt = null, Cn && (Cn.hidden = !0), E && (Kr = !0, r.sweepEnd());
  }
  e.addEventListener("pointerdown", Ga);
  function Va(m) {
    const E = m.target.closest(".tile");
    if (E || !u) return E;
    const { x: P, y: N } = Ka(m.clientX, m.clientY), [G] = Fo(s, a, T, { left: P, top: N, right: P, bottom: N }, v);
    return G === void 0 ? null : (Pe(!0), l.get(G) ?? null);
  }
  function Rs(m) {
    if (Kr) {
      Kr = !1;
      return;
    }
    const E = m.target.closest(".day");
    if (E) {
      r.head(o[Number(E.dataset.head)], m);
      return;
    }
    const P = Va(m);
    if (!P || !e.contains(P)) return;
    const N = Number(P.dataset.index), G = a[N];
    G && r.activate && r.activate(G, m, P, N);
  }
  e.addEventListener("click", Rs);
  let pa = null;
  const Mo = matchMedia("(prefers-reduced-motion: reduce)");
  function Wr(m) {
    const E = Xt.get(m.target.closest(".tile"));
    for (const N of E?.cards ?? []) N.classList.remove("prompt");
    const P = m.type === "pointerover" && m.pointerType === "mouse" && !Mo.matches ? E?.deck : null;
    P !== pa && (pa?.open(!1), P?.open(!0), pa = P);
  }
  e.addEventListener("pointerover", Wr), e.addEventListener("pointerleave", Wr);
  const Ps = new MutationObserver(f.redraw);
  Ps.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function zs(m) {
    const E = r.menu && Va(m);
    if (!E) return;
    const P = Number(E.dataset.index);
    a[P] && r.menu(a[P], m, E, P);
  }
  e.addEventListener("contextmenu", zs), window.addEventListener("scroll", cn, { passive: !0 });
  let Za = 0;
  const Ja = new ResizeObserver(() => {
    clearTimeout(Za), Za = setTimeout(As, 100);
  });
  Ja.observe(e);
  const Cs = new IntersectionObserver(
    (m) => {
      J && m.some((E) => E.isIntersecting) && Rt();
    },
    { rootMargin: "0px 0px " + ji + "px 0px" }
  );
  Cs.observe(t);
  let Os = 3, Ls = 0;
  function Qa() {
    !r.readAhead || r.sparing || Os-- <= 0 || (nt = null, u = fm(e, {
      next: (m) => J ? tr(m) : [],
      colour: $,
      arrived: () => {
        u.freshen() && Pe();
      },
      idle: vt,
      lost: () => {
        u = null, zr(), Pr(), lt(), Ls = setTimeout(() => {
          Qa(), lt();
        }, Im);
      }
    }));
  }
  return T = e.clientWidth, Rt(), Qa(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(m = null, E = !1) {
      q++, he = !1;
      for (const P of oe?.pictures ?? []) P.complete || P.removeAttribute("src");
      if (r.readAhead && a.length) {
        oe = { order: m, beside: E, pictures: [] }, L = !0, At = fe();
        return;
      }
      L = !1, Ye(m, E), Pe(), Rt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(m) {
      const E = typeof m == "number" ? m : null;
      E !== I && (I = E, _e(), Z({ total: I }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [m, E] of Qe) r.fillHead(E, o[m], ee(o[m].at));
      if (r.fill)
        for (const [m, E] of l)
          r.fill(E, a[m]), V(E);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(m, E = k, P = _, N = b) {
      oe && (Object.assign(oe, { order: P, beside: N }), [P, N] = [_, b]);
      const G = m === v && P === _ && N === b;
      if (!(G && E === k)) {
        if (G && (Ce || En())) {
          Es(E);
          return;
        }
        v = m, k = E, S = Ta(E), _ = P, b = N, T = e.clientWidth, Pr(), lt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(m) {
      m !== J && (J = m, Ur(), clearTimeout(Ke), m && (window.scrollTo(0, we), As(), Pe(!0), ie ? this.refresh() : st() ? Rt() : lt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return ie = !J, ie ? Promise.resolve() : (oe ? this.reset(oe.order, oe.beside) : At = So(), At);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return he = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(m) {
      return { item: a[m], tile: l.get(m) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(m) {
      const E = (N) => N.id === m || N.m?.some((G) => G.id === m);
      let P = 0;
      for (; ; ) {
        for (; P < a.length; P++) if (E(a[P])) return P;
        if (O) return -1;
        const N = a.length;
        if (await Rt(), a.length === N) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(m) {
      Ce && (Ur(), Pe(!0));
      const E = l.get(m);
      E && (E.classList.add("found"), setTimeout(() => E.classList.remove("found"), Bm));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(m) {
      for (Ur(); m >= h && !O; ) {
        const G = h;
        if (await Rt(), h === G) break;
      }
      const E = s.find((G) => G.to > m);
      if (!E) return null;
      const P = Math.max(0, (window.innerHeight - E.height) / 2);
      window.scrollTo(0, Math.max(0, e.offsetTop + E.top - P)), Pe(!0);
      const N = l.get(m);
      return N ? { item: a[m], tile: N } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: Ur,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(m) {
      l.get(m)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(m) {
      Ua = m;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(m) {
      const E = q, P = xr(a, m, _);
      let N = m;
      for (; N > 0 && xr(a, N - 1, _) === P; ) N--;
      for (; ; ) {
        const G = ee(N), p = a.length;
        if (O || N + G.length < p - Il) return { from: N, day: P, items: G };
        if (await Rt(), E !== q || a.length === p) return { from: m, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(m, E) {
      return a.slice(Math.min(m, E), Math.max(m, E) + 1);
    },
    destroy() {
      q++, J = !1, e.removeEventListener("click", Rs), e.removeEventListener("pointerover", Wr), e.removeEventListener("pointerleave", Wr), Ps.disconnect(), f.destroy(), e.removeEventListener("contextmenu", zs), clearTimeout(Ke), e.removeEventListener("pointerdown", Ga), window.removeEventListener("pointermove", Xa), window.removeEventListener("pointerup", Or), window.removeEventListener("pointercancel", Or), window.removeEventListener("scroll", cn), Ja.disconnect(), Cs.disconnect(), clearTimeout(Za), clearTimeout(Fe), clearTimeout(Ls), cancelAnimationFrame(de), cancelAnimationFrame(B), zr(), u?.destroy(), cancelAnimationFrame(Cr), Cn?.remove();
    }
  };
}
var Jm = /* @__PURE__ */ z('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main>', 1);
function Xi(e, t) {
  Et(t, !0);
  let r = ne(t, "key", 3, ""), a = ne(t, "grouped", 3, ""), s = ne(t, "total", 3, null), o = ne(t, "triage", 3, !1), l = ne(t, "look", 3, "plain"), i = ne(t, "tall", 3, ja), c = ne(t, "active", 3, !0), d = ne(t, "dated", 3, null), u = ne(t, "dates", 3, "above"), f = ne(t, "excludedDirs", 19, () => []), h = ne(t, "selecting", 3, !1), v = ne(t, "selectedKeys", 19, () => []), y = ne(t, "onActivate", 3, () => {
  }), _ = ne(t, "onMenu", 3, null), b = ne(t, "onDay", 3, () => {
  }), k = ne(t, "onOverride", 3, async () => null), S = ne(t, "onExcludeFolder", 3, () => {
  }), A = ne(t, "onState", 3, () => {
  }), C = ne(t, "onSweepStart", 3, () => {
  }), I = ne(t, "onSweepMove", 3, () => {
  }), D = ne(t, "onSweepEnd", 3, () => {
  }), U = /* @__PURE__ */ le(null), O = /* @__PURE__ */ le(null), L = /* @__PURE__ */ le(null), T = null, q = "", B = "";
  const Z = /* @__PURE__ */ j(() => new Set(v())), J = { null: "exclude", exclude: "include", include: "clear" };
  function we(F) {
    const ge = F.toLowerCase().startsWith(La.toLowerCase()) ? F.slice(La.length + 1) : F;
    return ge.length > 64 ? "…" + ge.slice(-64) : ge;
  }
  function re(F) {
    const ge = document.createElement("div");
    ge.className = "tile-path", F.appendChild(ge);
    const Ae = document.createElement("button");
    Ae.className = "chip", Ae.type = "button", F.appendChild(Ae);
    const ee = document.createElement("button");
    ee.className = "dirchip", ee.type = "button", ee.textContent = "Exclude folder", F.appendChild(ee);
  }
  function ie(F, ge) {
    const Ae = F.querySelector(".tile-path");
    Ae && (Ae.textContent = ge.p ? we(ge.p) : "");
    const ee = F.querySelector(".dirchip");
    if (ee) {
      const ve = su(ge.p ?? ""), K = ve !== "" && Ll(f(), ve);
      ee.hidden = ve === "", ee.disabled = K, ee.dataset.state = K ? "exclude" : "none", ee.title = K ? `Already excluded: ${ve}` : `Exclude everything in ${ve}, subfolders too`;
    }
    const ue = F.querySelector(".chip");
    ue && (ue.dataset.state = ge.o || "none", ue.textContent = ge.o === "exclude" ? "Excluded" : ge.o === "include" ? "Kept" : "Exclude this file", ue.title = ge.o === "exclude" ? "You excluded this file. Click to keep it" : ge.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const oe = /* @__PURE__ */ j(() => u() === "off" ? null : d()), he = /* @__PURE__ */ j(() => u() === "beside"), Ee = F1();
  let se = !0, _e = !1;
  function Q() {
    if (se && n(U).clientWidth > 0) {
      const F = Ta(i());
      Ee.update(T.itemsBetween(0, 1 / 0), n(U).clientWidth, l(), _e, n(oe), n(he), F), se = !1;
    }
    return Ee;
  }
  const ye = (F) => c() ? Q().dayAt(F) : void 0;
  let me = /* @__PURE__ */ le(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function Se() {
    se = !0, n(oe) && requestIdleCallback(() => {
      n(U) && n(oe) && x(me, Q() && _e ? Ee.months() : []);
    });
  }
  let pe = null;
  function Oe(F) {
    const ge = F.target.closest(".tile");
    if (!ge || F.ctrlKey || F.altKey || F.metaKey) return;
    const Ae = Number(ge.dataset.index);
    if (F.key === "Tab" && F.shiftKey) {
      n(L).tabIndex = -1, setTimeout(() => n(L).tabIndex = 0);
      return;
    }
    if (F.key === "Enter" || F.key === " " && h()) {
      F.preventDefault(), F.repeat || y()(T.at(Ae).item, ge, Ae, F.shiftKey);
      return;
    }
    const ee = Q().step(Ae, F.key, window.innerHeight - n(U).offsetTop, pe);
    ee && (F.preventDefault(), pe = ee.goal, ee.at !== Ae && Re(ee.at));
  }
  async function Re(F) {
    xe(F), T.at(F).tile || await T.walkTo(F), T.focus(F);
  }
  function xe(F) {
    const { top: ge, height: Ae, lead: ee } = Ee.rowOf(F), ue = ge - ee, ve = Ae + ee, K = h() ? 78 : 14, de = ue + ve + n(U).offsetTop + K - window.innerHeight;
    window.scrollY > ue ? window.scrollTo(0, ue) : window.scrollY < de && window.scrollTo(0, de);
  }
  function Te() {
    T.finishZoom();
    const F = Q().firstBelow(window.scrollY);
    F >= 0 && Re(F);
  }
  function W(F) {
    const ge = F.target.closest(".tile"), Ae = ge && T.at(Number(ge.dataset.index)).item;
    if (!Ae) return;
    const ee = Ae.d ? Sr(Ae.d) : "No date";
    ge.setAttribute("role", "button"), ge.setAttribute("aria-label", Ae.n > 1 ? `${ee}, stack of ${Ae.n}` : ee);
  }
  function ze() {
    n(L).tabIndex = 0, n(L).addEventListener("focus", Te), n(U).addEventListener("keydown", Oe), n(U).addEventListener("pointerdown", () => pe = null), n(U).addEventListener("focusin", W);
  }
  function Ze(F) {
    const ge = document.createElement("span");
    ge.className = "tick", F.appendChild(ge);
  }
  function dt(F, ge) {
    F.dataset.selected = n(Z).has(uo(ge)) ? "on" : "off";
  }
  function et() {
    const F = document.createElement("div");
    F.className = "day", F.setAttribute("role", "heading"), F.setAttribute("aria-level", "2");
    const ge = document.createElement("button");
    ge.type = "button", ge.className = "day-name", ge.tabIndex = -1;
    const Ae = document.createElement("button");
    return Ae.type = "button", Ae.className = "day-all", Ae.tabIndex = -1, F.append(ge, Ae), F;
  }
  function Ue(F, ge, Ae, ee) {
    const ue = Af(ge, Ae);
    F.replaceChildren(...["date", "weekday", "month", "year"].map((ve) => {
      const K = document.createElement("span");
      return K.className = ve, K.textContent = ue[ve], K;
    })), F.classList.toggle("first", Ae), F.classList.toggle("leads", ee);
  }
  function tt(F, { day: ge, month: Ae, w: ee, beside: ue, leads: ve }, K) {
    F.classList.toggle("beside", ue === !0);
    const [de, Fe] = F.children;
    ue ? Ue(de, ge, Ae, ve) : de.replaceChildren(...Rf(ge, Ae, ee).flatMap(([je, He], Be) => {
      const st = document.createElement("strong");
      return st.textContent = je, [Be ? " · " : "", st, He && " " + He];
    }));
    const Ve = ge ? Sr(ge) : "No date";
    de.title = h() || !ge ? "" : `See only ${Ve}`;
    const Ge = h() ? K.filter((je) => n(Z).has(uo(je))).length : 0, Pe = Ge ? Ge === K.length ? "all" : "some" : "none";
    Fe.dataset.state = Pe, Fe.title = Pe === "all" ? "Deselect the whole day" : "Select the whole day", Fe.setAttribute("aria-label", `Select the whole day, ${Ve}`), Fe.setAttribute("aria-pressed", Pe === "some" ? "mixed" : String(Pe === "all"));
  }
  mn(() => (T = Zm(n(U), n(O), {
    fetchPage: (F) => t.fetchPage(F),
    thumbHash: tu,
    average: _h,
    readAhead: !o(),
    sparing: _n,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? re : Ze,
    fill: o() ? ie : dt,
    look: Qt(() => l()),
    tall: Qt(() => i()),
    order: Qt(() => n(oe)),
    beside: Qt(() => n(he)),
    makeHead: et,
    fillHead: tt,
    head: ({ day: F, at: ge }, Ae) => {
      Ae.target.closest(".day-all, .day-name") && b()(F, ge);
    },
    laid: Se,
    menu: _() ? (F, ge, Ae, ee) => {
      ge.preventDefault(), _()(F, Ae, ee, ge.clientX, ge.clientY);
    } : null,
    onState: (F) => {
      _e = F.exhausted ?? _e, Se(), A()(F);
    },
    sweepStart: (F, ge) => C()(F, ge),
    sweepMove: (F) => I()(F),
    sweepEnd: () => D()(),
    activate: async (F, ge, Ae, ee) => {
      if (ge.target.closest(".dirchip")) {
        S()(F);
        return;
      }
      if (!ge.target.closest(".chip")) {
        y()(F, Ae, ee, ge.shiftKey);
        return;
      }
      const ue = J[F.o ?? "null"];
      F.o = await k()(F, ue), ie(Ae, F);
    }
  }), q = r(), B = a(), T.setSweeping(h()), T.setActive(c()), o() || ze(), () => T?.destroy())), zt(() => {
    T?.setSweeping(h());
  }), zt(() => {
    const F = r(), ge = a(), Ae = s(), ee = c(), ue = l(), ve = i(), K = n(oe), de = n(he);
    T && (T.setActive(ee), ee && (se = !0, F !== q ? (q = F, x(me, []), T.setLook(ue, ve), T.reset(K, de)) : (T.setLook(ue, ve, K, de), ge !== B && T.regroup()), B = ge, Ae !== null && T.setTotal(Ae)));
  });
  function ot() {
    T?.finishZoom();
  }
  function nt(F) {
    return T?.walkTo(F);
  }
  function ft() {
    return T?.refresh();
  }
  function kt(F) {
    return T?.at(F);
  }
  function Le(F) {
    T?.focus(F);
  }
  async function Ke(F) {
    return await T?.indexOf(F) ?? -1;
  }
  function $e(F) {
    T?.flash(F);
  }
  function ut(F, ge) {
    return T?.itemsBetween(F, ge) ?? [];
  }
  async function Xe(F) {
    return await T?.dayAround(F) ?? { from: F, day: null, items: [] };
  }
  let Ne = "";
  zt(() => {
    const F = f().join(`
`);
    !T || F === Ne || (Ne = F, T.refill());
  });
  let pt = null, Ct = !1;
  zt(() => {
    const F = v(), ge = h();
    !T || F === pt && ge === Ct || (pt = F, Ct = ge, T.refill());
  });
  var Bt = {
    finishZoom: ot,
    walkTo: nt,
    refresh: ft,
    tileAt: kt,
    focusTile: Le,
    indexOf: Ke,
    flash: $e,
    itemsBetween: ut,
    dayAround: Xe
  }, V = Jm();
  Dt("resize", sn, () => se = !0);
  var $ = Je(V);
  {
    var ke = (F) => {
      {
        let ge = /* @__PURE__ */ j(() => !c());
        U1(F, {
          dayAt: ye,
          get months() {
            return n(me);
          },
          get hidden() {
            return n(ge);
          }
        });
      }
    };
    ae($, (F) => {
      n(oe) && F(ke);
    });
  }
  var De = w($, 2);
  wn(De, (F) => x(L, F), () => n(L));
  var Qe = w(De, 2);
  let at;
  var We = g(Qe);
  return wn(We, (F) => x(O, F), () => n(O)), wn(Qe, (F) => x(U, F), () => n(U)), Y(() => {
    ce(De, "hidden", !c()), at = qe(Qe, 1, "canvas", null, at, { selecting: h() }), ce(Qe, "hidden", !c());
  }), M(e, V), Tt(Bt);
}
const ku = "photos.stack", Vi = { on: !0, level: null };
function Qm(e) {
  let t = null;
  try {
    t = JSON.parse(e ?? "");
  } catch {
    return { ...Vi };
  }
  return t === null || typeof t != "object" ? { ...Vi } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function $m() {
  return Qm(localStorage.getItem(ku));
}
function Zi({ on: e, level: t }) {
  const r = { on: e, level: t };
  return localStorage.setItem(ku, JSON.stringify(r)), r;
}
function e0(e, t) {
  return e.level === null || t.some((r) => r.value === e.level) ? e : { ...e, level: null };
}
function Ji(e) {
  return e.on ? { stack: "on", ...e.level === null ? {} : { level: e.level } } : {};
}
var t0 = /* @__PURE__ */ z('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), n0 = /* @__PURE__ */ z('<th class="num svelte-1v3p82v"> </th>'), r0 = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), a0 = /* @__PURE__ */ z('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), s0 = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), o0 = /* @__PURE__ */ z('<button type="button" class="pick svelte-1v3p82v"> </button>'), l0 = /* @__PURE__ */ z('<td class="num svelte-1v3p82v"> </td>'), i0 = /* @__PURE__ */ z('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), c0 = /* @__PURE__ */ z('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function u0(e, t) {
  Et(t, !0);
  let r = ne(t, "rows", 19, () => []), a = ne(t, "rules", 19, () => []), s = ne(t, "root", 3, null), o = ne(t, "picked", 3, null), l = ne(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ j(() => t.screen.rule !== !1);
  function c(y) {
    const _ = t.screen.id === 0 && a().find((b) => b.predicate === y.key)?.term;
    return _ ? oo(_) : t.screen.label ? t.screen.label(y) : y.key;
  }
  const d = /* @__PURE__ */ j(() => new Map(r().map((y) => [
    y.key,
    t.screen.rule === !1 ? null : ou(a(), t.screen.toRule(y, s()))
  ]))), u = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var f = Yn(), h = Je(f);
  {
    var v = (y) => {
      var _ = c0(), b = g(_), k = g(b), S = g(k);
      {
        var A = (L) => {
          var T = t0();
          M(L, T);
        };
        ae(S, (L) => {
          n(i) && L(A);
        });
      }
      var C = w(S), I = g(C), D = w(C, 3);
      {
        var U = (L) => {
          var T = n0(), q = g(T);
          Y(() => H(q, t.screen.heading[1])), M(L, T);
        };
        ae(D, (L) => {
          t.screen.heading[1] && L(U);
        });
      }
      var O = w(b);
      bt(O, 21, r, Vn, (L, T, q) => {
        const B = /* @__PURE__ */ j(() => n(d).get(n(T).key));
        var Z = i0();
        let J;
        var we = g(Z);
        {
          var re = (xe) => {
            const Te = /* @__PURE__ */ j(() => l().has(n(T).key));
            var W = a0(), ze = g(W);
            let Ze;
            var dt = g(ze);
            {
              var et = (Ue) => {
                var tt = r0();
                M(Ue, tt);
              };
              ae(dt, (Ue) => {
                n(Te) && Ue(et);
              });
            }
            Y(
              (Ue) => {
                Ze = qe(ze, 1, "check svelte-1v3p82v", null, Ze, { on: n(Te) }), ce(ze, "aria-checked", n(Te)), ce(ze, "aria-label", `Tick ${Ue ?? ""}`);
              },
              [() => c(n(T))]
            ), te("click", ze, (Ue) => {
              Ue.stopPropagation(), t.oncheck(n(T), q, Ue.shiftKey);
            }), M(xe, W);
          };
          ae(we, (xe) => {
            n(i) && xe(re);
          });
        }
        var ie = w(we), oe = g(ie), he = g(oe);
        {
          var Ee = (xe) => {
            var Te = s0(), W = g(Te);
            Y(() => {
              ce(Te, "aria-label", u[n(B)]), ce(W, "d", n(B) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), M(xe, Te);
          };
          ae(he, (xe) => {
            n(B) && xe(Ee);
          });
        }
        var se = w(oe, 2);
        {
          var _e = (xe) => {
            var Te = o0(), W = g(Te);
            Y(
              (ze) => {
                ce(Te, "aria-pressed", o() === n(T).key), H(W, ze);
              },
              [() => c(n(T))]
            ), M(xe, Te);
          }, Q = (xe) => {
            var Te = on();
            Y((W) => H(Te, W), [() => c(n(T))]), M(xe, Te);
          };
          ae(se, (xe) => {
            t.screen.sheet !== !1 ? xe(_e) : xe(Q, -1);
          });
        }
        var ye = w(ie), me = g(ye), Se = w(ye), pe = g(Se), Oe = w(Se);
        {
          var Re = (xe) => {
            var Te = l0(), W = g(Te);
            Y(() => H(W, n(T).detail ?? "")), M(xe, Te);
          };
          ae(Oe, (xe) => {
            t.screen.heading[1] && xe(Re);
          });
        }
        Y(
          (xe, Te) => {
            J = qe(Z, 1, "svelte-1v3p82v", null, J, {
              picked: o() === n(T).key,
              clickable: t.screen.sheet !== !1
            }), qe(oe, 1, `mark ${n(B) ?? "" ?? ""}`, "svelte-1v3p82v"), ce(oe, "title", u[n(B)] ?? ""), H(me, xe), H(pe, Te);
          },
          [() => _t(n(T).paths), () => Nn(n(T).bytes)]
        ), te("click", Z, () => t.onpick(n(T))), M(L, Z);
      }), Y(() => H(I, t.screen.heading[0] ?? "")), M(y, _);
    };
    ae(h, (y) => {
      r().length && y(v);
    });
  }
  M(e, f), Tt();
}
Ot(["click"]);
var d0 = /* @__PURE__ */ Pn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), f0 = /* @__PURE__ */ z('<button class="menu svelte-1q6vvua"> </button>'), h0 = /* @__PURE__ */ z('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), v0 = /* @__PURE__ */ z('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Qi(e, t) {
  Et(t, !0);
  let r = ne(t, "error", 3, !1), a = ne(t, "action", 3, null), s = ne(t, "onclose", 3, () => {
  });
  const o = () => a() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), r() || (l = setTimeout(s(), o()));
  }
  mn(() => (c(), i));
  var d = v0();
  let u;
  var f = g(d);
  {
    var h = (A) => {
      var C = d0();
      M(A, C);
    };
    ae(f, (A) => {
      r() && A(h);
    });
  }
  var v = w(f, 2), y = g(v), _ = w(v, 2);
  {
    var b = (A) => {
      var C = f0(), I = g(C);
      Y(() => H(I, a().label)), te("click", C, () => {
        a().run(), s()();
      }), M(A, C);
    };
    ae(_, (A) => {
      a() && A(b);
    });
  }
  var k = w(_, 2);
  {
    var S = (A) => {
      var C = h0();
      te("click", C, () => s()()), M(A, C);
    };
    ae(k, (A) => {
      r() && A(S);
    });
  }
  en(d, (A) => tn?.(A)), Y(() => {
    u = qe(d, 1, "glass foot toast svelte-1q6vvua", null, u, { error: r() }), H(y, t.text);
  }), Dt("pointerenter", d, i), Dt("pointerleave", d, c), te("focusin", d, i), te("focusout", d, c), er(1, d, () => so, () => ({ duration: 180 })), er(2, d, () => so, () => ({ duration: 120 })), M(e, d), Tt();
}
Ot(["focusin", "focusout", "click"]);
var g0 = /* @__PURE__ */ Pn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), p0 = /* @__PURE__ */ z('<button class="twisty svelte-pucy57"><!></button>'), m0 = /* @__PURE__ */ z('<span class="twisty svelte-pucy57"></span>'), b0 = /* @__PURE__ */ z('<span class="name root svelte-pucy57"> </span>'), _0 = /* @__PURE__ */ z('<button class="name svelte-pucy57"> </button>'), w0 = /* @__PURE__ */ z('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), y0 = /* @__PURE__ */ z('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), x0 = /* @__PURE__ */ z('<div class="note svelte-pucy57"> </div>'), k0 = /* @__PURE__ */ z('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), S0 = /* @__PURE__ */ z('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), M0 = /* @__PURE__ */ z('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function E0(e, t) {
  Et(t, !0);
  let r = ne(t, "version", 3, 0), a = ne(t, "excludedDirs", 19, () => []), s = ne(t, "picked", 3, null), o = ne(t, "busy", 3, !1), l = /* @__PURE__ */ le(Pt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ le(Pt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ le(Pt(/* @__PURE__ */ new Set())), d = /* @__PURE__ */ le(Pt(/* @__PURE__ */ new Set()));
  async function u(k) {
    x(c, new Set(n(c)).add(k), !0);
    const S = await t.onload(k), A = new Map(n(l)), C = new Set(n(d));
    S ? (A.set(k, S), C.delete(k)) : C.add(k), x(l, A, !0), x(d, C, !0), x(c, new Set([...n(c)].filter((I) => I !== k)), !0);
  }
  function f(k) {
    if (n(i).has(k)) {
      x(i, new Set([...n(i)].filter((S) => S !== k)), !0);
      return;
    }
    x(i, new Set(n(i)).add(k), !0), n(l).has(k) || u(k);
  }
  let h = -1;
  zt(() => {
    const k = r();
    if (k !== h) {
      h = k, n(i).has(t.root) || x(i, new Set(n(i)).add(t.root), !0);
      for (const S of n(i)) u(S);
    }
  });
  const v = /* @__PURE__ */ j(() => {
    const k = [], S = (D, U, O, L, T, q) => {
      const B = n(l).get(D), Z = n(i).has(D);
      if (k.push({
        key: D,
        name: U,
        depth: O,
        paths: L,
        bytes: T,
        deeper: q,
        expanded: Z,
        here: B?.here ?? null,
        truncated: !!B?.truncated,
        loading: n(c).has(D),
        failed: n(d).has(D),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ll(a(), D)
      }), !(!Z || !B))
        for (const J of B.children)
          S(J.path, J.name, O + 1, J.paths, J.bytes, J.deeper);
    }, A = n(l).get(t.root), C = A ? A.children.reduce((D, U) => D + U.paths, 0) + A.here.paths : 0, I = A ? A.children.reduce((D, U) => D + U.bytes, 0) + A.here.bytes : 0;
    return S(t.root, t.root, 0, C, I, !0), k;
  }), y = 8;
  var _ = M0(), b = w(g(_), 2);
  bt(b, 17, () => n(v), (k) => k.key, (k, S) => {
    var A = S0(), C = Je(A);
    let I;
    var D = g(C);
    let U;
    var O = w(D, 2);
    {
      var L = (Se) => {
        var pe = p0(), Oe = g(pe);
        {
          var Re = (Te) => {
            var W = on("…");
            M(Te, W);
          }, xe = (Te) => {
            var W = g0(), ze = g(W);
            Y(() => ce(ze, "d", n(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), M(Te, W);
          };
          ae(Oe, (Te) => {
            n(S).loading ? Te(Re) : Te(xe, -1);
          });
        }
        Y(() => {
          ce(pe, "aria-expanded", n(S).expanded), ce(pe, "aria-label", `${n(S).expanded ? "Close" : "Open"} ${n(S).name ?? ""}`), ce(pe, "title", n(S).expanded ? "Close" : "Open");
        }), te("click", pe, () => f(n(S).key)), M(Se, pe);
      }, T = (Se) => {
        var pe = m0();
        M(Se, pe);
      };
      ae(O, (Se) => {
        n(S).deeper ? Se(L) : Se(T, -1);
      });
    }
    var q = w(O, 2);
    {
      var B = (Se) => {
        var pe = b0(), Oe = g(pe);
        Y(() => H(Oe, n(S).key)), M(Se, pe);
      }, Z = (Se) => {
        var pe = _0(), Oe = g(pe);
        Y(() => {
          ce(pe, "title", `Show the kept files in ${n(S).key ?? ""}`), H(Oe, n(S).name);
        }), te("click", pe, () => t.onpick(n(S))), M(Se, pe);
      };
      ae(q, (Se) => {
        n(S).depth === 0 ? Se(B) : Se(Z, -1);
      });
    }
    var J = w(q, 2), we = g(J), re = w(J, 2), ie = g(re), oe = w(re, 2), he = g(oe);
    {
      var Ee = (Se) => {
        var pe = w0();
        Y(() => {
          pe.disabled = o() || n(S).excluded, ce(pe, "aria-label", `Exclude ${n(S).name ?? ""}`), ce(pe, "title", n(S).excluded ? "Already excluded" : `Exclude everything in ${n(S).key}, subfolders included. Saved at once.`);
        }), te("click", pe, () => t.onexclude(n(S))), M(Se, pe);
      };
      ae(he, (Se) => {
        n(S).depth > 0 && Se(Ee);
      });
    }
    var se = w(C, 2);
    {
      var _e = (Se) => {
        var pe = y0();
        let Oe;
        Y((Re) => Oe = Nt(pe, "", Oe, Re), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, y) * 11 + 24}px`
          })
        ]), M(Se, pe);
      }, Q = (Se) => {
        var pe = x0();
        let Oe;
        var Re = g(pe);
        Y(
          (xe, Te, W) => {
            Oe = Nt(pe, "", Oe, xe), H(Re, `${Te ?? ""} files directly inside · ${W ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(n(S).depth, y) * 11 + 24}px`
            }),
            () => _t(n(S).here.paths),
            () => Nn(n(S).here.bytes)
          ]
        ), M(Se, pe);
      };
      ae(se, (Se) => {
        n(S).expanded && n(S).failed ? Se(_e) : n(S).expanded && n(S).here && n(S).here.paths > 0 && Se(Q, 1);
      });
    }
    var ye = w(se, 2);
    {
      var me = (Se) => {
        var pe = k0();
        let Oe;
        Y((Re) => Oe = Nt(pe, "", Oe, Re), [
          () => ({
            "padding-left": `${Math.min(n(S).depth, y) * 11 + 24}px`
          })
        ]), M(Se, pe);
      };
      ae(ye, (Se) => {
        n(S).truncated && Se(me);
      });
    }
    Y(
      (Se, pe, Oe) => {
        I = qe(C, 1, "row svelte-pucy57", null, I, {
          picked: s() === n(S).key,
          gone: n(S).excluded
        }), U = Nt(D, "", U, Se), H(we, pe), H(ie, Oe);
      },
      [
        () => ({ width: `${Math.min(n(S).depth, y) * 11}px` }),
        () => _t(n(S).paths),
        () => Nn(n(S).bytes)
      ]
    ), M(k, A);
  }), M(e, _), Tt();
}
Ot(["click"]);
var T0 = /* @__PURE__ */ z('<button title="Back to its default">↺</button>'), A0 = /* @__PURE__ */ z('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), R0 = /* @__PURE__ */ z('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), P0 = /* @__PURE__ */ z('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), z0 = /* @__PURE__ */ z('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), C0 = /* @__PURE__ */ z('<li><code class="svelte-1hh0fwb"> </code> </li>'), O0 = /* @__PURE__ */ z(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), L0 = /* @__PURE__ */ z('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function N0(e, t) {
  Et(t, !0);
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
        ["headerSide", "Sides", 0, (B) => Math.floor(B / 2), 1],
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
  let i = /* @__PURE__ */ le(Pt(If())), c = /* @__PURE__ */ le(!0), d = /* @__PURE__ */ le(!1), u = /* @__PURE__ */ le(Pt(Cl())), f = /* @__PURE__ */ le(Pt(window.innerWidth));
  const h = (B) => n(u) === "light" ? B.light : B.dark, v = (B) => B in Jr ? Jr : yr, y = (B) => `rgba(${B.r}, ${B.g}, ${B.b}, ${B.a})`, _ = /* @__PURE__ */ j(() => JSON.stringify(n(i), null, 2));
  mn(() => {
    const B = localStorage.getItem(r);
    if (B)
      try {
        x(i, Co(JSON.parse(B)), !0);
        return;
      } catch {
      }
    Rl();
  });
  function b(B) {
    x(i, Co({ ...n(i), ...B }), !0), localStorage.setItem(r, JSON.stringify(n(i))), x(d, !1);
  }
  function k(B) {
    x(i, Co(B), !0), localStorage.setItem(r, JSON.stringify(n(i))), x(d, !1);
  }
  function S(B) {
    b({ [B]: v(B)[B] });
  }
  function A() {
    x(u, Ol(n(u) === "dark" ? "light" : "dark"), !0);
  }
  async function C() {
    await navigator.clipboard.writeText(n(_)), x(d, !0);
  }
  var I = L0();
  let D;
  var U = g(I), O = w(g(U), 4), L = g(O), T = w(U, 2);
  {
    var q = (B) => {
      var Z = O0();
      {
        const Ze = (et, Ue = Mt, tt = Mt, ot = Mt) => {
          var nt = T0();
          let ft;
          Y(() => {
            ft = qe(nt, 1, "undo svelte-1hh0fwb", null, ft, { idle: !tt() }), ce(nt, "aria-label", `Reset ${Ue() ?? ""}`);
          }), te("click", nt, function(...kt) {
            ot()?.apply(this, kt);
          }), M(et, nt);
        };
        var J = w(g(Z), 2);
        bt(J, 17, () => a, Vn, (et, Ue) => {
          var tt = R0(), ot = g(tt), nt = g(ot), ft = w(ot, 2), kt = g(ft), Le = w(ft, 2);
          bt(Le, 17, () => n(Ue).rows, Vn, (Ke, $e) => {
            var ut = /* @__PURE__ */ j(() => na(n($e), 5));
            let Xe = () => n(ut)[0], Ne = () => n(ut)[1], pt = () => n(ut)[2], Ct = () => n(ut)[3], Bt = () => n(ut)[4];
            const V = /* @__PURE__ */ j(() => n(i)[Xe()] !== v(Xe())[Xe()]), $ = /* @__PURE__ */ j(() => typeof Ct() == "function" ? Ct()(n(f)) : Ct());
            var ke = A0();
            let De;
            var Qe = g(ke), at = g(Qe), We = w(Qe, 2), F = w(We, 2), ge = w(F, 2);
            Ze(ge, Ne, () => n(V), () => () => S(Xe())), Y(() => {
              De = qe(ke, 1, "row svelte-1hh0fwb", null, De, { moved: n(V) }), H(at, Ne()), ce(We, "min", pt()), ce(We, "max", n($)), ce(We, "step", Bt()), ce(We, "aria-label", Ne()), wr(We, n(i)[Xe()]), ce(F, "min", pt()), ce(F, "max", n($)), ce(F, "step", Bt()), ce(F, "aria-label", `${Ne() ?? ""} value`), wr(F, n(i)[Xe()]);
            }), te("input", We, (Ae) => b({ [Xe()]: Number(Ae.currentTarget.value) })), te("input", F, (Ae) => b({ [Xe()]: Number(Ae.currentTarget.value) })), M(Ke, ke);
          }), Y(() => {
            H(nt, n(Ue).title), H(kt, n(Ue).note);
          }), M(et, tt);
        });
        var we = w(J, 2), re = g(we), ie = w(we, 2), oe = g(ie), he = w(ie, 2);
        bt(he, 17, () => Nf, Vn, (et, Ue) => {
          const tt = /* @__PURE__ */ j(() => h(n(Ue))), ot = /* @__PURE__ */ j(() => n(i)[n(tt)]), nt = /* @__PURE__ */ j(() => n(Ue).base[n(tt)]);
          var ft = z0(), kt = g(ft), Le = g(kt), Ke = w(Le), $e = g(Ke), ut = w(kt, 2), Xe = g(ut), Ne = w(ut, 2);
          bt(Ne, 17, () => o, Vn, (V, $) => {
            var ke = /* @__PURE__ */ j(() => na(n($), 3));
            let De = () => n(ke)[0], Qe = () => n(ke)[1], at = () => n(ke)[2];
            const We = /* @__PURE__ */ j(() => n(ot)[De()] !== n(nt)[De()]);
            var F = P0();
            let ge;
            var Ae = g(F), ee = g(Ae), ue = w(Ae, 2), ve = w(ue, 2), K = w(ve, 2);
            Ze(K, Qe, () => n(We), () => () => b({
              [n(tt)]: { ...n(ot), [De()]: n(nt)[De()] }
            })), Y(() => {
              ge = qe(F, 1, "row svelte-1hh0fwb", null, ge, { moved: n(We) }), H(ee, Qe()), ce(ue, "max", at()), ce(ue, "step", at() === 1 ? 0.01 : 1), ce(ue, "aria-label", `${n(u) ?? ""} ${s[n(Ue).dark].title ?? ""} ${Qe() ?? ""}`), wr(ue, n(ot)[De()]), ce(ve, "max", at()), ce(ve, "step", at() === 1 ? 0.01 : 1), ce(ve, "aria-label", `${n(u) ?? ""} ${s[n(Ue).dark].title ?? ""} ${Qe() ?? ""} value`), wr(ve, n(ot)[De()]);
            }), te("input", ue, (de) => b({
              [n(tt)]: {
                ...n(ot),
                [De()]: Number(de.currentTarget.value)
              }
            })), te("input", ve, (de) => b({
              [n(tt)]: {
                ...n(ot),
                [De()]: Number(de.currentTarget.value)
              }
            })), M(V, F);
          });
          var pt = w(Ne, 2);
          let Ct;
          var Bt = g(pt);
          Y(
            (V, $) => {
              H(Le, `${s[n(Ue).dark].title ?? ""} `), H($e, n(u)), H(Xe, s[n(Ue).dark].note), Ct = Nt(pt, "", Ct, V), H(Bt, $);
            },
            [
              () => ({ background: y(n(ot)) }),
              () => y(n(ot))
            ]
          ), M(et, ft);
        });
        var Ee = w(he, 2), se = w(g(Ee), 4);
        let dt;
        var _e = g(se), Q = g(_e), ye = w(_e, 2);
        Ze(ye, () => "Blur at the edge", () => n(i).blurEdge !== Jr.blurEdge, () => () => S("blurEdge"));
        var me = w(Ee, 2), Se = w(g(me), 4);
        bt(Se, 21, () => l, Vn, (et, Ue) => {
          var tt = /* @__PURE__ */ j(() => na(n(Ue), 2));
          let ot = () => n(tt)[0], nt = () => n(tt)[1];
          var ft = C0(), kt = g(ft), Le = g(kt), Ke = w(kt);
          Y(() => {
            H(Le, ot()), H(Ke, ` — ${nt() ?? ""}`);
          }), M(et, ft);
        });
        var pe = w(me, 2), Oe = w(g(pe), 4), Re = g(Oe), xe = w(Re, 2), Te = w(xe, 2), W = g(Te), ze = w(Oe, 2);
        Y(() => {
          H(re, `The five colours below are per theme, and you are editing the ${n(u) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), H(oe, `Edit the ${n(u) === "dark" ? "light" : "dark"} colours`), dt = qe(se, 1, "row toggle svelte-1hh0fwb", null, dt, { moved: n(i).blurEdge !== Jr.blurEdge }), gf(Q, n(i).blurEdge), H(W, n(d) ? "Copied" : "Copy"), wr(ze, n(_));
        }), te("click", ie, A), te("change", Q, (et) => b({ blurEdge: et.currentTarget.checked })), te("click", Re, () => k(yr)), te("click", xe, () => k(Jr)), te("click", Te, C);
      }
      M(B, Z);
    };
    ae(T, (B) => {
      n(c) && B(q);
    });
  }
  Y(() => {
    D = qe(I, 1, "tuner svelte-1hh0fwb", null, D, { folded: !n(c) }), ce(O, "title", n(c) ? "Fold away" : "Open"), H(L, n(c) ? "–" : "+");
  }), Kc("innerWidth", (B) => x(f, B, !0)), te("click", O, () => x(c, !n(c))), M(e, I), Tt();
}
Ot(["click", "input", "change"]);
function Ko(e, t, r, a) {
  const s = e + t;
  return s < 0 || s >= r && a ? null : s;
}
var I0 = /* @__PURE__ */ z('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), D0 = /* @__PURE__ */ z('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), F0 = /* @__PURE__ */ z('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), j0 = /* @__PURE__ */ z('<button><span class="n svelte-1n46o8q"> </span> </button>'), B0 = /* @__PURE__ */ z("<h2> </h2>"), q0 = /* @__PURE__ */ z('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), H0 = /* @__PURE__ */ z('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Y0 = /* @__PURE__ */ z('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), U0 = /* @__PURE__ */ z('<div class="tablehead svelte-1n46o8q"><!></div>'), K0 = /* @__PURE__ */ z('<div class="muted pad svelte-1n46o8q">Loading…</div>'), W0 = /* @__PURE__ */ z("<!> <!> <!>", 1), G0 = /* @__PURE__ */ z('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), X0 = /* @__PURE__ */ z('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), V0 = /* @__PURE__ */ z(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), Z0 = /* @__PURE__ */ z('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), J0 = /* @__PURE__ */ z('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), Q0 = /* @__PURE__ */ z('<div class="empty svelte-1n46o8q"><!></div>'), $0 = /* @__PURE__ */ z('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), eb = /* @__PURE__ */ z('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), tb = /* @__PURE__ */ z('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), nb = /* @__PURE__ */ z('<button class="svelte-1n46o8q">Add photos</button>'), rb = /* @__PURE__ */ z('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), ab = /* @__PURE__ */ z('<div class="nothing svelte-1n46o8q"><!></div>'), sb = /* @__PURE__ */ z('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function ob(e, t) {
  Et(t, !0);
  const r = location.pathname === "/tune", a = new Ev("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ j(() => a.current ? Cp : $g);
  let o = /* @__PURE__ */ le("grid"), l = /* @__PURE__ */ le(0), i = /* @__PURE__ */ le(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ le(Pt([])), d = /* @__PURE__ */ le(null), u = /* @__PURE__ */ le(null), f = /* @__PURE__ */ le(Pt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ le(null), v = /* @__PURE__ */ le(null), y = /* @__PURE__ */ le(null), _ = /* @__PURE__ */ le(null), b = /* @__PURE__ */ le(null), k = /* @__PURE__ */ le(!1), S = /* @__PURE__ */ le(!1), A = /* @__PURE__ */ le(!1), C = /* @__PURE__ */ le(!1), I = /* @__PURE__ */ le(Pt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), D = /* @__PURE__ */ le(null), U = /* @__PURE__ */ le(null), O = /* @__PURE__ */ le(null), L = /* @__PURE__ */ le(0), T = /* @__PURE__ */ le(null), q = /* @__PURE__ */ le(Pt({})), B = /* @__PURE__ */ le("newest");
  const Z = /* @__PURE__ */ j(() => n(B) === "newest" || n(B) === "oldest");
  let J = /* @__PURE__ */ le(Pt(
    Xv()
    // how much each style counts in Best photos, remembered too
  ));
  const we = /* @__PURE__ */ j(() => n(T)?.mix?.sorts.includes(n(B)) ? n(T).mix.groups : null);
  let re = /* @__PURE__ */ le(Pt(
    Pf()
    // "above" their days, "beside" them, or "off"
  )), ie = /* @__PURE__ */ le(Pt($m())), oe = /* @__PURE__ */ le(Pt(
    Tg()
    // how large the photographs are drawn, remembered too
  )), he = /* @__PURE__ */ le(null), Ee = /* @__PURE__ */ le(null), se = /* @__PURE__ */ le(null), _e = /* @__PURE__ */ le(null), Q = /* @__PURE__ */ le(Pt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ye = /* @__PURE__ */ j(() => n(se) ? n(_e) : n(Ee)), me = /* @__PURE__ */ j(() => n(se) ? n(Q) : n(I)), Se = /* @__PURE__ */ j(() => n(o) === "grid" && !n(se) && n(I).total === null ? n(U) : null);
  let pe = /* @__PURE__ */ le(null), Oe = /* @__PURE__ */ le(!1), Re = /* @__PURE__ */ le(Pt([])), xe = /* @__PURE__ */ le(null), Te = null;
  const W = /* @__PURE__ */ j(() => di[n(l)]), ze = /* @__PURE__ */ j(() => n(W).table !== !1), Ze = /* @__PURE__ */ j(() => n(ze) || n(W).tree === !0), dt = /* @__PURE__ */ j(() => n(W).sheet !== !1 && (n(u) !== null || !n(Ze))), et = /* @__PURE__ */ j(() => ({
    sort: n(B),
    ...n(we) && { mix: Wv(Kv(n(J), n(we))) },
    ...Object.fromEntries(Object.entries(n(q)).filter(([, p]) => p.length > 0))
  })), Ue = /* @__PURE__ */ j(() => ({ ...n(et), ...Ji(n(ie)) })), tt = /* @__PURE__ */ j(() => n(q).kind?.length ? { kind: n(q).kind } : {}), ot = /* @__PURE__ */ j(() => ({ sort: "oldest", day: n(se)?.day, ...n(tt) })), nt = /* @__PURE__ */ j(() => ({ ...n(ot), ...Ji(n(ie)) })), ft = /* @__PURE__ */ j(() => n(ie).on ? "deck" : "plain"), kt = /* @__PURE__ */ j(() => n(Re).map((p) => p.key)), Le = /* @__PURE__ */ j(() => N1(n(Re))), Ke = /* @__PURE__ */ j(() => wu(n(ie)));
  zt(() => {
    n(Ke), Qt(() => {
      x(Re, [], !0), n(
        O
        // it would bring back stacks that are gone
      )?.undo && x(O, null);
    });
  }), zt(() => {
    n(Ue), Qt(() => {
      x(xe, null);
    });
  });
  const $e = (p) => n(o) === "grid" ? `grid:${JSON.stringify(p)}` : `triage:${n(l)}:${JSON.stringify(n(u))}`, ut = /* @__PURE__ */ j(() => $e(n(et))), Xe = /* @__PURE__ */ j(() => $e(n(Ue))), Ne = /* @__PURE__ */ j(() => n(W).rule === !1 || n(f).size === 0 ? [] : n(c).filter((p) => n(f).has(p.key)).map((p) => n(W).toRule(p, n(i))).filter((p) => p && ou(n(v)?.rules ?? [], p) !== "exclude")), pt = /* @__PURE__ */ j(() => (n(v)?.rules ?? []).filter((p) => p.decision === "exclude" && p.term?.column === "dir_under").map((p) => String(p.term.value).replace(/[\\/]+$/, "").toLowerCase())), Ct = xf();
  function Bt(p, R = null) {
    const { text: X, again: be, soon: Me } = Np(p, _n);
    if (_n && R && be && n(o) === "grid" && !n(se) && n(I).total === null) {
      const it = String(p).includes("/api/") ? "Your photos did not load" : X;
      x(
        U,
        {
          text: it,
          soon: Me,
          retries: new Set(n(U)?.retries).add(R)
        },
        !0
      );
      return;
    }
    const rt = new Set(n(D)?.retries);
    R && be && rt.add(R), x(D, { text: X, retries: rt }, !0);
  }
  function V() {
    const { retries: p } = n(D);
    x(D, null);
    for (const R of p) R();
  }
  function $() {
    for (const p of n(U).retries) p();
  }
  zt(() => {
    if (!n(Se)?.soon) return;
    const p = setInterval(() => document.hidden || $(), 2e4);
    return () => clearInterval(p);
  });
  async function ke(p, R = null) {
    try {
      return n(D)?.retries.size || x(D, null), await p();
    } catch (X) {
      return Bt(X, R), null;
    }
  }
  function De(p, { undo: R = null } = {}) {
    x(O, { text: p, undo: R }, !0);
  }
  const Qe = () => n(ye)?.refresh();
  async function at(p) {
    const R = await p;
    return n(D)?.retries.has(Qe) && x(D, null), R;
  }
  function We({ error: p, ...R }) {
    return p && Bt(p, Qe), R;
  }
  const F = Wc(
    () => {
      x(S, !0), ke(async () => {
        const p = n(u), R = p?.at === "end" || p?.at === void 0 ? void 0 : 0, { stale: X, value: be } = await Ct(() => Yt.counts(p, R));
        X || (x(v, be, !0), x(y, p, !0));
      }).finally(() => {
        x(S, !1);
      });
    },
    220
  );
  async function ge() {
    x(_, "loading");
    const p = await ke(() => Yt.files());
    x(_, p, !0), x(k, !1), x(b, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Ae(p = !1) {
    if (n(o) !== "triage" || !n(ze)) {
      x(c, [], !0);
      return;
    }
    x(C, !0);
    const R = n(W).name === "source_folder" && n(i) ? { root: n(i) } : {};
    p && (R.live = "1");
    const X = await ke(() => Yt.screen(n(W).name, R));
    x(c, X?.rows ?? [], !0), x(C, !1);
  }
  let ee = !1;
  zt(() => {
    n(l), n(o), Qt(() => {
      x(d, null), x(u, null), x(i, null), Fe(), n(o) === "triage" && (Ae(), F.now(), ee || (ee = !0, ge()));
    });
  }), zt(() => {
    n(i), Qt(() => {
      n(o) === "triage" && (Fe(), Ae());
    });
  });
  async function ue() {
    await ke(
      async () => {
        x(T, await Yt.facets(), !0);
      },
      ue
    );
  }
  mn(ue), zt(() => {
    if (!n(T)) return;
    const p = n(T).stacking?.levels ?? [];
    Qt(() => {
      const R = e0(n(ie), p);
      R !== n(ie) && x(ie, Zi(R), !0);
    });
  });
  function ve(p, R) {
    x(q, { ...n(q), [p]: R }, !0);
  }
  function K(p) {
    if (n(W).sheet !== !1) {
      if (n(W).drill && !n(i)) {
        x(d, p.key, !0), x(
          u,
          {
            ...n(W).toRule(p, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), x(i, p.key, !0), F();
        return;
      }
      x(d, p.key, !0), x(
        u,
        {
          ...n(W).toRule(p, n(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), F();
    }
  }
  function de(p, R, X) {
    const be = new Set(n(f)), Me = !be.has(p.key), rt = X && n(h) !== null ? n(c).findIndex((ct) => ct.key === n(h)) : -1, [it, mt] = rt < 0 ? [R, R] : rt < R ? [rt, R] : [R, rt];
    for (let ct = it; ct <= mt; ct++)
      Me ? be.add(n(c)[ct].key) : be.delete(n(c)[ct].key);
    x(f, be, !0), x(h, p.key, !0);
  }
  function Fe() {
    x(f, /* @__PURE__ */ new Set(), !0), x(h, null);
  }
  function Ve(p) {
    x(u, p, !0), x(
      d,
      null
      // it no longer corresponds to a row
    ), F();
  }
  function Ge(p = !1) {
    x(u, null), x(d, null), p && x(i, null), F.now();
  }
  async function Pe() {
    x(
      k,
      !0
      // the distinct-content number now says so on its face
    ), Pd(L), await Ae(), F.now();
  }
  async function je() {
    if (!n(u)) return;
    x(A, !0);
    const p = n(u).at === "end" ? void 0 : 0, R = await ke(() => Yt.addRule(
      {
        column: n(u).column,
        op: n(u).op,
        value: n(u).value,
        decision: n(u).decision ?? "exclude",
        note: `screen ${n(W).id} ${n(W).title}`
      },
      p
    ));
    x(A, !1), R && (x(u, null), x(d, null), await Pe());
  }
  async function He() {
    const p = n(Ne);
    if (!p.length) {
      Fe();
      return;
    }
    x(A, !0);
    for (const R of p)
      if (!await ke(() => Yt.addRule({
        column: R.column,
        op: R.op,
        value: R.value,
        decision: "exclude",
        note: `screen ${n(W).id} ${n(W).title}`
      }))) break;
    x(A, !1), Fe(), x(u, null), x(d, null), await Pe();
  }
  async function Be(p) {
    if (!p || Ll(n(pt), p)) return;
    x(A, !0);
    const R = await ke(() => Yt.addRule({
      column: "dir_under",
      op: "=",
      value: p,
      decision: "exclude",
      note: `screen ${n(W).id} ${n(W).title}`
    }));
    x(A, !1), R && await Pe();
  }
  const st = (p) => Be(su(p.p ?? "")), gt = (p) => Be(p.key);
  async function lt(p) {
    x(A, !0), await ke(() => Yt.deleteRule(p.id)), x(A, !1), await Pe();
  }
  async function vt(p, R) {
    x(A, !0), await ke(() => Yt.moveRule(p.id, R)), x(A, !1), await Pe();
  }
  async function At() {
    await ke(async () => {
      x(T, await Yt.facets(), !0);
    });
  }
  async function Rt(p, R) {
    const X = await ke(() => Yt.override(p.s, R));
    return X ? (x(k, !0), F(), X.decision) : p.o ?? null;
  }
  async function It(p) {
    if (n(o) !== "grid") return Yt.page(n(u), p);
    const R = n(Xe), X = p ? 1e3 : 200, be = await at(Yt.photos({ limit: X, ...n(Ue), ...p || {} }));
    return n(Re).length && R === n(Xe) && x(Re, O1(n(Re), be.photos.map(wa)), !0), be;
  }
  const Wt = (p) => p.m ?? [{ id: p.id, s: p.s, w: p.w, h: p.h }];
  function fe(p, R, X, be = !1) {
    if (n(o) === "grid") {
      if (n(Oe) && !n(se)) {
        if (be && n(xe) !== null) {
          const Me = n(Ee)?.itemsBetween(n(xe), X) ?? [];
          x(Re, Bo(n(Re), Me.map(wa), !Ye(p)), !0);
        } else
          x(Re, Ei(n(Re), wa(p)), !0);
        x(xe, X, !0);
        return;
      }
      Ie(p, R, X);
      return;
    }
    ke(() => Yt.revealOrigin(p.id));
  }
  function Ie(p, R, X) {
    x(
      he,
      {
        name: p.k ?? null,
        frames: Wt(p),
        cover: p.id,
        origin: R && Xm(R),
        prints: R ? Vm(R) : /* @__PURE__ */ new Map(),
        at: X,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Ye = (p) => n(Re).some((R) => R.key === uo(p));
  function xt(p, R) {
    Te = {
      from: n(Re),
      adding: p === null || !Ye(p)
    }, R !== null && x(xe, R, !0);
  }
  function Ut(p) {
    x(Re, Bo(Te.from, p.map(wa), Te.adding), !0);
  }
  function Gt() {
    Te = null;
  }
  function Lt() {
    x(Re, [], !0), x(xe, null);
  }
  function qt() {
    const p = n(Re);
    Lt(), !(p.length < 2) && De("Selection cleared", {
      undo: () => {
        x(Oe, !0), x(Re, p, !0);
      }
    });
  }
  function zn(p, R) {
    x(Oe, !0), x(Re, Ei(n(Re), wa(p)), !0), x(xe, R, !0);
  }
  async function tr(p, R = !1) {
    const X = n(Xe), { from: be, items: Me } = await n(Ee)?.dayAround(p) ?? { from: p, items: [] };
    !Me.length || X !== n(Xe) || (x(Oe, !0), x(Re, Bo(n(Re), Me.map(wa), R || !Me.every(Ye)), !0), x(xe, be, !0));
  }
  function fr(p, R) {
    n(Oe) ? tr(R) : p && ha({ day: p }, R);
  }
  const ln = /* @__PURE__ */ j(() => n(he) !== null && Ko(n(he).at, -1, n(me).count, n(me).exhausted) !== null), cn = /* @__PURE__ */ j(() => n(he) !== null && Ko(n(he).at, 1, n(me).count, n(me).exhausted) !== null), un = 120;
  let In = !1, Hr = 0;
  async function Pr(p, R = !1) {
    const X = performance.now();
    if (!n(he) || In || R && X - Hr < un) return;
    const be = Ko(n(he).at, p, n(me).count, n(me).exhausted);
    if (be !== null) {
      Hr = X, In = !0;
      try {
        const Me = await n(ye)?.walkTo(be);
        if (!Me || !n(he)) return;
        Ie(Me.item, Me.tile, be), n(he).still = !0;
      } finally {
        In = !1;
      }
    }
  }
  zt(() => {
    const p = n(he)?.at;
    if (p === void 0 || _n && !n(he).still) return;
    const R = setTimeout(
      () => {
        for (const X of [p + 1, p - 1]) {
          const be = X >= 0 && X < n(me).count ? n(ye)?.tileAt(X)?.item : null;
          be && !(_n && be.m) && (new Image().src = co(be.s));
        }
      },
      200
    );
    return () => clearTimeout(R);
  });
  async function Ce() {
    const p = n(he)?.at ?? null;
    x(he, null), await Br(), p !== null && n(ye)?.focusTile(p);
  }
  function yn(p) {
    ke(() => Yt.revealPhoto(p.id));
  }
  let En = /* @__PURE__ */ le(!1);
  async function hr(p) {
    if (n(En)) return !1;
    x(En, !0);
    try {
      return await ke(async () => (await Yt.fixStack(p), !0)) ? (n(
        se
        // hidden, so it waits until it is shown
      ) && n(Ee)?.refresh(), await n(ye)?.refresh(), !0) : !1;
    } finally {
      x(En, !1);
    }
  }
  async function Ba(p, R) {
    const { frames: X, cover: be, taken: Me } = n(he), rt = p === "cover" ? Bp(X, R) : p === "remove" ? qp(R) : Hp(X, Me);
    if (!await hr(rt) || (De(p === "reset" && X.length === 1 ? "Put back in its stack" : Yr[p]), !n(he))) return;
    const it = p === "remove" ? X.filter((gn) => gn.id !== R.id) : X, mt = p === "cover" ? R : it.find((gn) => gn.id === be) ?? it[0], ct = await n(ye)?.indexOf(mt.id) ?? -1;
    if (!n(he)) return;
    if (ct < 0) {
      x(he, null);
      return;
    }
    const { item: ht, tile: Ft } = n(ye).tileAt(ct);
    Ie(ht, Ft, ct), n(he).still = !0, n(he).taken = p === "remove" ? [...Me, R.s] : p === "reset" ? [] : Me;
  }
  const Yr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  };
  async function Ms() {
    const [p] = n(Re)[0].ids, { photos: R } = n(Le);
    if (!await hr(jp(n(Re)))) return;
    Lt(), De(`Stacked ${_t(R)} photos`);
    const X = await n(Ee)?.indexOf(p) ?? -1;
    X >= 0 && n(Ee).flash(X);
  }
  function Es(p, R, X, be, Me) {
    x(pe, { item: p, tile: R, at: X, x: be, y: Me }, !0);
  }
  function ua() {
    const p = n(pe)?.at ?? null;
    x(pe, null), p !== null && n(ye)?.focusTile(p);
  }
  function ko({ item: p, tile: R, at: X }) {
    return [
      {
        label: p.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ie(p, R, X)
      },
      ...n(se) ? [] : [
        {
          label: "Same day",
          run: () => ha({ photo: p.id }, X)
        }
      ],
      ..._n ? [] : [{ label: "Show in folder", run: () => yn(p) }],
      ...n(se) ? [] : [
        {
          label: Ye(p) ? "Deselect" : "Select",
          run: () => zn(p, X)
        }
      ],
      ...n(Oe) && !n(se) && n(Z) && n(re) !== "off" ? [{ label: "Select whole day", run: () => tr(X, !0) }] : []
    ];
  }
  const Ts = (p) => Yt.day({ photo: p, ...n(tt) }).catch(() => null), da = (p) => location.pathname + (p ? `?day=${p}` : "");
  async function qa(p, R) {
    const X = await ke(() => Yt.day({ ...p, ...n(tt) }), R);
    return X && !X.day && De("That photo has no date, so it is not in any day"), X?.day ? X : null;
  }
  let fa = null;
  async function ha(p, R) {
    const X = await qa(p, () => ha(p, R));
    if (!X || n(se)) return;
    const be = p.photo ?? null;
    x(he, null), fa = R, n(
      Ee
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: be, entered: !0 }, "", da(X.day)), x(se, { ...X, photo: be }, !0);
  }
  async function Ha(p) {
    const R = await qa({ day: p }, () => Ha(p));
    !R || !n(se) || (history.replaceState({ ...history.state, photo: null }, "", da(R.day)), x(se, { ...R, photo: null }, !0));
  }
  function Ya() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", da(null)), zr();
  }
  async function zr() {
    x(he, null), x(pe, null), n(se) && (x(se, null), await Br(), fa !== null && n(Ee)?.flash(fa), fa = null);
  }
  async function va() {
    const p = new URLSearchParams(location.search).get("day"), R = p ? await qa({ day: p }, va) : null;
    if (!R) {
      zr();
      return;
    }
    x(he, null), x(pe, null), x(se, { ...R, photo: history.state?.photo ?? null }, !0);
  }
  mn(va), zt(() => {
    const p = n(se)?.photo, R = n(_e);
    !p || !R || Qt(async () => {
      const X = await R.indexOf(p);
      X < 0 || n(se)?.photo !== p || (await R.walkTo(X), R.flash(X));
    });
  });
  const Ur = (p) => at(Yt.photos({ limit: 500, ...n(nt), ...p || {} }));
  async function So() {
    const { photos: p } = n(Le);
    try {
      await navigator.clipboard.writeText(D1(
        {
          stacking: n(ie),
          sort: n(B),
          filters: n(q)
        },
        n(Re)
      )), De(`Copied the ${p === 1 ? "id" : "ids"} of ${_t(p)} ${p === 1 ? "photo" : "photos"}`);
    } catch {
      x(
        D,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function As(p) {
    p.key !== "Escape" || n(o) !== "grid" || n(he) || n(pe) || document.querySelector(".popover") || (n(se) ? Ya() : n(Re).length ? qt() : x(Oe, !1));
  }
  zt(() => {
    document.title = n(se) ? `${Sr(n(se).day)} · Photos` : n(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Ua = sb();
  Dt("popstate", sn, va), Dt("keydown", sn, As, !0);
  var jt = Je(Ua);
  {
    var Cr = (p) => {
      var R = F0(), X = g(R);
      {
        var be = (it) => {
          var mt = I0();
          M(it, mt);
        }, Me = (it) => {
          var mt = D0(), ct = Je(mt), ht = g(ct), Ft = w(ct, 2);
          Y(() => H(ht, n(Se).text)), te("click", Ft, $), M(it, mt);
        };
        ae(X, (it) => {
          n(Se).soon ? it(be) : it(Me, -1);
        });
      }
      var rt = w(X, 2);
      te("click", rt, () => ke(Yt.signOut)), M(p, R);
    }, Cn = (p) => {
      var R = Yn(), X = Je(R);
      {
        let be = /* @__PURE__ */ j(() => n(Z) ? n(re) : null), Me = /* @__PURE__ */ j(() => !_n && n(ie).on && n(Re).length > 1 ? Ms : null), rt = /* @__PURE__ */ j(() => _n ? () => ke(Yt.signOut) : null);
        nf(X, () => n(s), (it, mt) => {
          mt(it, {
            get facets() {
              return n(T);
            },
            get filters() {
              return n(q);
            },
            get sort() {
              return n(B);
            },
            get dates() {
              return n(be);
            },
            get stacking() {
              return n(ie);
            },
            get total() {
              return n(me).total;
            },
            get tiles() {
              return n(me).tiles;
            },
            get stacked() {
              return n(me).stacked;
            },
            get loading() {
              return n(me).loading;
            },
            get day() {
              return n(se);
            },
            onday: Ha,
            onleaveday: Ya,
            get selecting() {
              return n(Oe);
            },
            get selectedTally() {
              return n(Le);
            },
            onfilter: ve,
            onsort: (ct) => x(B, ct, !0),
            get mixes() {
              return n(we);
            },
            get mix() {
              return n(J);
            },
            onmix: (ct) => x(J, Vv(ct), !0),
            ondates: (ct) => x(re, zf(ct), !0),
            onstack: (ct) => x(ie, Zi(ct), !0),
            get size() {
              return n(oe);
            },
            onzoom: (ct) => x(oe, Ag(ct), !0),
            onclear: () => x(q, {}, !0),
            onselecting: (ct) => {
              x(Oe, ct, !0), ct || qt();
            },
            oncopy: So,
            get onstackthese() {
              return n(Me);
            },
            get fixing() {
              return n(En);
            },
            ondeselect: qt,
            ontriage: () => x(o, "triage"),
            get onsignout() {
              return n(rt);
            }
          });
        });
      }
      M(p, R);
    };
    ae(jt, (p) => {
      n(Se) ? p(Cr) : n(o) === "grid" && p(Cn, 1);
    });
  }
  var Kr = w(jt, 2);
  {
    var Ka = (p) => {
      N0(p, {});
    };
    ae(Kr, (p) => {
      r && p(Ka);
    });
  }
  var Wa = w(Kr, 2);
  let ga;
  var Ga = g(Wa);
  {
    var Xa = (p) => {
      var R = G0(), X = g(R), be = w(X, 4);
      bt(be, 21, () => di, Vn, (Ht, dn, nr) => {
        var Kt = j0();
        let Tn;
        var Gn = g(Kt), vr = g(Gn), fn = w(Gn, 1, !0);
        Y(() => {
          Tn = qe(Kt, 1, "nav svelte-1n46o8q", null, Tn, { on: nr === n(l) }), ce(Kt, "aria-current", nr === n(l) ? "page" : void 0), H(vr, n(dn).id), H(fn, n(dn).title);
        }), te("click", Kt, () => x(l, nr, !0)), M(Ht, Kt);
      });
      var Me = w(be, 2);
      {
        var rt = (Ht) => {
          var dn = B0(), nr = g(dn);
          Y(() => H(nr, n(W).picker)), M(Ht, dn);
        };
        ae(Me, (Ht) => {
          n(W).picker && Ht(rt);
        });
      }
      var it = w(Me, 2);
      {
        var mt = (Ht) => {
          var dn = W0(), nr = Je(dn);
          {
            var Kt = (fn) => {
              var xn = U0(), kn = g(xn);
              {
                var Xn = (ar) => {
                  var sr = q0(), Sn = Je(sr), or = /* @__PURE__ */ j(() => Ge.bind(null, !0)), $a = w(Sn, 2), es = g($a);
                  Y(() => H(es, `in ${n(i) ?? ""}`)), te("click", Sn, function(...ts) {
                    n(or)?.apply(this, ts);
                  }), M(ar, sr);
                }, rr = (ar) => {
                  var sr = Y0(), Sn = Je(sr), or = g(Sn), $a = w(Sn, 2);
                  {
                    var es = (ts) => {
                      var Su = H0();
                      M(ts, Su);
                    };
                    ae($a, (ts) => {
                      n(c)[0]?.scope === "whole inventory" && ts(es);
                    });
                  }
                  Y(() => H(or, n(W).relive)), te("click", Sn, () => Ae(!0)), M(ar, sr);
                };
                ae(kn, (ar) => {
                  n(W).drill && n(i) ? ar(Xn) : ar(rr, -1);
                });
              }
              M(fn, xn);
            };
            ae(nr, (fn) => {
              (n(W).drill && n(i) || n(W).relive) && fn(Kt);
            });
          }
          var Tn = w(nr, 2);
          {
            var Gn = (fn) => {
              var xn = K0();
              M(fn, xn);
            };
            ae(Tn, (fn) => {
              n(C) && fn(Gn);
            });
          }
          var vr = w(Tn, 2);
          {
            let fn = /* @__PURE__ */ j(() => n(v)?.rules ?? []);
            u0(vr, {
              get rows() {
                return n(c);
              },
              get screen() {
                return n(W);
              },
              get root() {
                return n(i);
              },
              get checked() {
                return n(f);
              },
              get rules() {
                return n(fn);
              },
              get picked() {
                return n(d);
              },
              onpick: K,
              oncheck: de
            });
          }
          M(Ht, dn);
        };
        ae(it, (Ht) => {
          n(ze) && Ht(mt);
        });
      }
      var ct = w(it, 2);
      {
        var ht = (Ht) => {
          E0(Ht, {
            get root() {
              return La;
            },
            get version() {
              return n(L);
            },
            get excludedDirs() {
              return n(pt);
            },
            get picked() {
              return n(d);
            },
            get busy() {
              return n(A);
            },
            onload: (dn) => ke(() => Yt.tree(dn)),
            onpick: K,
            onexclude: gt
          });
        };
        ae(ct, (Ht) => {
          n(W).tree && Ht(ht);
        });
      }
      var Ft = w(ct, 2);
      {
        let Ht = /* @__PURE__ */ j(() => n(v)?.rules ?? []), dn = /* @__PURE__ */ j(() => n(v)?.unmatched ?? null);
        C1(Ft, {
          get rules() {
            return n(Ht);
          },
          get unmatched() {
            return n(dn);
          },
          get busy() {
            return n(A);
          },
          ondelete: lt,
          onmove: vt
        });
      }
      var gn = w(Ft, 2);
      k1(gn, { oncomplete: At }), te("click", X, () => x(o, "grid")), M(p, R);
    };
    ae(Ga, (p) => {
      n(o) === "triage" && p(Xa);
    });
  }
  var Or = w(Ga, 2), Va = g(Or);
  {
    var Rs = (p) => {
      var R = $0(), X = Je(R), be = g(X), Me = w(X, 2), rt = g(Me), it = w(Me, 2);
      zv(it, {
        get counts() {
          return n(v);
        },
        get files() {
          return n(_);
        },
        get filesAt() {
          return n(b);
        },
        get stale() {
          return n(k);
        },
        get busy() {
          return n(S);
        },
        onfiles: ge
      });
      var mt = w(it, 2);
      {
        var ct = (Kt) => {
          f1(Kt, {});
        };
        ae(mt, (Kt) => {
          n(W).name === "dimensions" && Kt(ct);
        });
      }
      var ht = w(mt, 2);
      {
        var Ft = (Kt) => {
          var Tn = X0(), Gn = g(Tn), vr = g(Gn), fn = w(Gn, 2), xn = g(fn);
          {
            var kn = (Sn) => {
              var or = on("Already excluded.");
              M(Sn, or);
            }, Xn = (Sn) => {
              var or = on();
              Y(
                ($a, es) => H(or, `Saves ${$a ?? ""} exclude ${n(Ne).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${es ?? ""}`),
                [
                  () => _t(n(Ne).length),
                  () => n(Ne).length < n(f).size ? ` ${_t(n(f).size - n(Ne).length)} already excluded.` : ""
                ]
              ), M(Sn, or);
            };
            ae(xn, (Sn) => {
              n(Ne).length ? Sn(Xn, -1) : Sn(kn);
            });
          }
          var rr = w(fn, 2), ar = g(rr), sr = w(rr, 2);
          Y(
            (Sn, or) => {
              H(vr, `${Sn ?? ""} ticked`), rr.disabled = n(A) || !n(Ne).length, H(ar, or), sr.disabled = n(A);
            },
            [
              () => _t(n(f).size),
              () => n(A) ? "Saving…" : `Exclude ${_t(n(Ne).length)}`
            ]
          ), te("click", rr, He), te("click", sr, Fe), M(Kt, Tn);
        };
        ae(ht, (Kt) => {
          n(f).size && Kt(Ft);
        });
      }
      var gn = w(ht, 2);
      {
        let Kt = /* @__PURE__ */ j(() => n(y) === n(u) ? n(v) : null);
        T1(gn, {
          get candidate() {
            return n(u);
          },
          get screen() {
            return n(W);
          },
          get saving() {
            return n(A);
          },
          get counts() {
            return n(Kt);
          },
          get busy() {
            return n(S);
          },
          onedit: Ve,
          onconfirm: je,
          onclear: Ge
        });
      }
      var Ht = w(gn, 2);
      {
        var dn = (Kt) => {
          var Tn = V0(), Gn = g(Tn), vr = g(Gn);
          {
            var fn = (kn) => {
              var Xn = on("No kept files match.");
              M(kn, Xn);
            }, xn = (kn) => {
              var Xn = on();
              Y((rr) => H(Xn, `${rr ?? ""} files${n(I).loading ? " · loading…" : ""}`), [() => _t(n(I).total ?? n(I).count)]), M(kn, Xn);
            };
            ae(vr, (kn) => {
              n(I).exhausted && !n(I).count ? kn(fn) : kn(xn, -1);
            });
          }
          M(Kt, Tn);
        }, nr = (Kt) => {
          var Tn = Q0(), Gn = g(Tn);
          {
            var vr = (xn) => {
              var kn = Z0();
              M(xn, kn);
            }, fn = (xn) => {
              var kn = J0(), Xn = Je(kn), rr = g(Xn), ar = w(Xn, 2), sr = g(ar);
              Y(() => {
                H(rr, `${n(W).prompt ?? ""} on the left`), H(sr, `Its files appear here${n(W).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), M(xn, kn);
            };
            ae(Gn, (xn) => {
              n(W).sheet === !1 ? xn(vr) : xn(fn, -1);
            });
          }
          M(Kt, Tn);
        };
        ae(Ht, (Kt) => {
          n(dt) ? Kt(dn) : Kt(nr, -1);
        });
      }
      Y(() => {
        H(be, n(W).title), H(rt, n(W).blurb);
      }), M(p, R);
    };
    ae(Va, (p) => {
      n(o) === "triage" && p(Rs);
    });
  }
  var pa = w(Va, 2);
  {
    var Mo = (p) => {
      var R = Yn(), X = Je(R);
      nl(X, () => n(o), (be) => {
        {
          let Me = /* @__PURE__ */ j(() => n(o) === "grid" ? n(Ke) : ""), rt = /* @__PURE__ */ j(() => n(o) === "grid" ? null : n(v)?.page_paths ?? null), it = /* @__PURE__ */ j(() => n(o) === "triage"), mt = /* @__PURE__ */ j(() => n(o) === "grid" && n(Oe)), ct = /* @__PURE__ */ j(() => n(o) === "grid" ? n(ft) : "plain"), ht = /* @__PURE__ */ j(() => n(o) === "grid" ? n(oe) : void 0), Ft = /* @__PURE__ */ j(() => !n(se)), gn = /* @__PURE__ */ j(() => n(o) === "grid" && n(Z) ? n(B) : null), Ht = /* @__PURE__ */ j(() => n(o) === "grid" ? Es : null);
          wn(
            Xi(be, {
              get key() {
                return n(ut);
              },
              get grouped() {
                return n(Me);
              },
              fetchPage: It,
              get total() {
                return n(rt);
              },
              get triage() {
                return n(it);
              },
              get excludedDirs() {
                return n(pt);
              },
              get selecting() {
                return n(mt);
              },
              get selectedKeys() {
                return n(kt);
              },
              get look() {
                return n(ct);
              },
              get tall() {
                return n(ht);
              },
              get active() {
                return n(Ft);
              },
              get dated() {
                return n(gn);
              },
              get dates() {
                return n(re);
              },
              onDay: fr,
              get onMenu() {
                return n(Ht);
              },
              onActivate: fe,
              onOverride: Rt,
              onExcludeFolder: st,
              onSweepStart: xt,
              onSweepMove: Ut,
              onSweepEnd: Gt,
              onState: (dn) => x(I, { ...n(I), ...We(dn) }, !0)
            }),
            (dn) => x(Ee, dn, !0),
            () => n(Ee)
          );
        }
      }), M(p, R);
    };
    ae(pa, (p) => {
      (n(dt) || n(o) === "grid") && p(Mo);
    });
  }
  var Wr = w(pa, 2);
  {
    var Ps = (p) => {
      var R = ab(), X = g(R);
      {
        var be = (mt) => {
          var ct = eb(), ht = w(Je(ct), 2);
          te("click", ht, Ya), M(mt, ct);
        }, Me = (mt) => {
          var ct = tb(), ht = w(Je(ct), 2);
          te("click", ht, () => x(q, {}, !0)), M(mt, ct);
        }, rt = /* @__PURE__ */ j(() => Object.values(n(q)).some((mt) => mt.length)), it = (mt) => {
          var ct = rb(), ht = w(Je(ct), 2);
          {
            var Ft = (gn) => {
              var Ht = nb();
              te("click", Ht, () => location.assign("/add")), M(gn, Ht);
            };
            ae(ht, (gn) => {
              _n || gn(Ft);
            });
          }
          M(mt, ct);
        };
        ae(X, (mt) => {
          n(se) ? mt(be) : n(rt) ? mt(Me, 1) : mt(it, -1);
        });
      }
      M(p, R);
    };
    ae(Wr, (p) => {
      n(o) === "grid" && n(me).total === 0 && !n(me).loading && p(Ps);
    });
  }
  var zs = w(Wr, 2);
  {
    var Za = (p) => {
      {
        let R = /* @__PURE__ */ j(() => JSON.stringify(n(ot)));
        wn(
          Xi(p, {
            get key() {
              return n(R);
            },
            get grouped() {
              return n(Ke);
            },
            fetchPage: Ur,
            get look() {
              return n(ft);
            },
            get tall() {
              return n(oe);
            },
            onMenu: Es,
            onActivate: fe,
            onState: (X) => x(Q, { ...n(Q), ...We(X) }, !0)
          }),
          (X) => x(_e, X, !0),
          () => n(_e)
        );
      }
    };
    ae(zs, (p) => {
      n(se) && p(Za);
    });
  }
  var Ja = w(Wa, 2);
  {
    var Cs = (p) => {
      {
        let R = /* @__PURE__ */ j(() => _n ? null : n(he).name), X = /* @__PURE__ */ j(() => n(se) ? null : (Me) => ha({ photo: Me }, n(he).at)), be = /* @__PURE__ */ j(() => _n ? null : yn);
        l1(p, {
          get frames() {
            return n(he).frames;
          },
          get cover() {
            return n(he).cover;
          },
          get origin() {
            return n(he).origin;
          },
          get prints() {
            return n(he).prints;
          },
          get name() {
            return n(R);
          },
          get still() {
            return n(he).still;
          },
          get fixing() {
            return n(En);
          },
          onfix: Ba,
          caption: Ts,
          get onsameday() {
            return n(X);
          },
          get back() {
            return n(ln);
          },
          get forward() {
            return n(cn);
          },
          onstep: Pr,
          get onreveal() {
            return n(be);
          },
          onclose: Ce
        });
      }
    };
    ae(Ja, (p) => {
      n(he) && p(Cs);
    });
  }
  var Os = w(Ja, 2);
  {
    var Ls = (p) => {
      {
        let R = /* @__PURE__ */ j(() => ko(n(pe)));
        Zc(p, {
          get x() {
            return n(pe).x;
          },
          get y() {
            return n(pe).y;
          },
          get items() {
            return n(R);
          },
          onclose: ua
        });
      }
    };
    ae(Os, (p) => {
      n(pe) && p(Ls);
    });
  }
  var Qa = w(Os, 2);
  let m;
  var E = g(Qa);
  {
    var P = (p) => {
      {
        let R = /* @__PURE__ */ j(() => n(D)?.text), X = /* @__PURE__ */ j(() => n(D)?.retries.size ? { label: "Try again", run: V } : null);
        Qi(p, {
          error: !0,
          get text() {
            return n(R);
          },
          get action() {
            return n(X);
          },
          onclose: () => x(D, null)
        });
      }
    };
    ae(E, (p) => {
      n(D) && p(P);
    });
  }
  var N = w(E, 2);
  {
    var G = (p) => {
      var R = Yn(), X = Je(R);
      nl(X, () => n(O), (be) => {
        {
          let Me = /* @__PURE__ */ j(() => n(O)?.text), rt = /* @__PURE__ */ j(() => n(O)?.undo ? { label: "Undo", run: n(O).undo } : null);
          Qi(be, {
            get text() {
              return n(Me);
            },
            get action() {
              return n(rt);
            },
            onclose: () => x(O, null)
          });
        }
      }), M(p, R);
    };
    ae(N, (p) => {
      n(O) && p(G);
    });
  }
  Y(() => {
    ga = qe(Wa, 1, "shell", null, ga, { bare: n(o) === "grid" }), m = qe(Qa, 1, "status", null, m, {
      beside: n(o) === "triage",
      above: n(o) === "grid" && (n(he) || n(Oe) && !n(se))
    });
  }), M(e, Ua), Tt();
}
Ot(["click"]);
Sh();
Rl();
Vd(location.pathname === "/add" ? xv : ob, { target: document.getElementById("app") });
